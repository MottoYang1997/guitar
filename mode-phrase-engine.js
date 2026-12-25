/* Mode Phrase Cards — music theory, chord transposition, auto-fingering, notation & chord-diagram renderer.
 * Works in the browser (window.ModePhraseEngine) and in Node (module.exports) — no dependencies.
 *
 * All phrase pitches in mode-phrase-data.js are semitone offsets (s) above the mode tonic, with C4 = 0.
 * Everything here is rendered/transposed at display time so one dataset covers all 12 tonics.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ModePhraseEngine = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  /* ================= constants ================= */
  // Key order shared with the other Practice Loop tools: do = C, Db, D … B
  const KEYS = [
    { name: "C",  pc: 0,  letter: 0 },
    { name: "Db", pc: 1,  letter: 1 },
    { name: "D",  pc: 2,  letter: 1 },
    { name: "Eb", pc: 3,  letter: 2 },
    { name: "E",  pc: 4,  letter: 2 },
    { name: "F",  pc: 5,  letter: 3 },
    { name: "F#", pc: 6,  letter: 3 },
    { name: "G",  pc: 7,  letter: 4 },
    { name: "Ab", pc: 8,  letter: 4 },
    { name: "A",  pc: 9,  letter: 5 },
    { name: "Bb", pc: 10, letter: 6 },
    { name: "B",  pc: 11, letter: 6 }
  ];
  const KEY_ORDER = KEYS.map(k => k.name);
  const KEYS_BY_NAME = {};
  KEYS.forEach(k => { KEYS_BY_NAME[k.name] = k; });

  const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
  const LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const MAJOR_STEPS = [0, 2, 4, 5, 7, 9, 11];

  // Moveable-do chromatic syllables relative to the tonic (0 = do, 1 = di, 2 = re, 3 = me …)
  const SOLFEGE = ["do", "di", "re", "me", "mi", "fa", "fi", "sol", "le", "la", "te", "ti"];

  // Standard tuning, MIDI numbers: string 1 = high e … string 6 = low E
  const OPEN_MIDI = { 1: 64, 2: 59, 3: 55, 4: 50, 5: 45, 6: 40 };
  const STRING_LABELS = ["e", "B", "G", "D", "A", "E"]; // index 0 = string 1
  const MAX_FRET = 15;

  // Drum-tight register window for melody notation: C3-ish (50) … G5 (79), always playable within frets 0–15.
  const MELODY_MIN_MIDI = 50;
  const MELODY_MAX_MIDI = 79;

  /* ================= tiny helpers ================= */
  function mod(n, m) { return ((n % m) + m) % m; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function pretty(name) {
    return String(name == null ? "" : name).replace(/#/g, "♯").replace(/b/g, "♭");
  }
  // pretty() only makes sense for note/chord spellings; keep letters in prose untouched.
  function prettyChordSuffix(s) {
    return String(s == null ? "" : s).replace(/#/g, "♯").replace(/b/g, "♭");
  }
  function pcOf(name) {
    const m = /^([A-Ga-g])([#b♯♭]*)$/.exec(String(name || "").trim());
    if (!m) return null;
    let v = LETTER_PC[m[1].toUpperCase()];
    for (const ch of m[2]) v += (ch === "#" || ch === "♯") ? 1 : -1;
    return mod(v, 12);
  }
  function keyInfo(keyName) {
    if (keyName && typeof keyName === "object" && typeof keyName.pc === "number") return keyName;
    const raw = String(keyName == null ? "C" : keyName).trim();
    if (KEYS_BY_NAME[raw]) return KEYS_BY_NAME[raw];
    // tolerate "Db" / "C#" / "d♭" style input
    const norm = raw.replace("♯", "#").replace("♭", "b");
    const pc = pcOf(norm);
    if (pc != null) {
      if (/^[A-G]b$/.test(norm) && KEYS[pc]) { const k = KEYS.find(x => x.name === norm); if (k) return k; }
      return KEYS[pc]; // sharp-side default for enharmonic spellings not in the list (e.g. C# → Db slot)
    }
    return KEYS[0];
  }
  function displayKey(keyName) { return pretty(keyInfo(keyName).name); }
  function midiToHz(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }

  /* ================= spelling =================
   * Spell a semitone offset above the tonic using the key's letter names.
   * Picks the spelling with the fewest accidentals; ties resolve toward the conventional
   * modal spelling (flats for ♭2/♭3/♭6/♭7, sharps for ♯4).
   */
  function spellRelative(keyName, semi) {
    const key = keyInfo(keyName);
    const semiMod = mod(semi, 12);
    const targetPc = mod(key.pc + semi, 12);
    let best = null;
    for (let k = 0; k < 7; k++) {
      const li = (key.letter + k) % 7;
      const letter = LETTERS[li];
      // signed accidental needed on this letter to reach targetPc (−6 … +5)
      const diff = mod(targetPc - LETTER_PC[letter] + 6, 12) - 6;
      const degDist = Math.abs(semiMod - MAJOR_STEPS[k]);
      let score = Math.abs(diff) * 10 + degDist;
      if (diff < 0 && semiMod !== 6) score -= 0.02;       // prefer flats on ties (♭7 → B♭, ♭2 → D♭)
      if (diff > 0 && semiMod === 6) score -= 0.02;       // ♯4 is conventionally a sharp (F♯, not G♭)
      if (!best || score < best.score - 1e-9) best = { li, letter, diff, score };
    }
    let li = best.li, letter = best.letter, diff = best.diff;
    if (Math.abs(diff) > 1) {
      // double accidentals (e.g. F♯♯ in B Lydian) → respell enharmonically with a simpler name
      const flats = semiMod !== 6;
      const simple = flats
        ? ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"]
        : ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
      const nm = simple[targetPc];
      li = LETTERS.indexOf(nm[0]);
      letter = nm[0];
      diff = nm.length > 1 ? (nm[1] === "#" ? 1 : -1) : 0;
    }
    const name = letter + (diff > 0 ? "#".repeat(diff) : diff < 0 ? "b".repeat(-diff) : "");
    return { letterIdx: li, letter, acc: diff, name, pretty: pretty(name), semiMod };
  }

  // Full melodic spelling: name + octave for a concrete MIDI note.
  function spellMidi(keyName, semi, midi) {
    const sp = spellRelative(keyName, semi);
    const octave = Math.floor((midi - sp.acc) / 12) - 1;
    return Object.assign({}, sp, { octave, step: octave * 7 + sp.letterIdx - 30 }); // step 0 = bottom staff line E4
  }

  /* ================= characteristic note ================= */
  // "♯4" → 6, "♭7" → 10, "♭2 / ♭5" → [1, 6], "♮6" → 9. Returns semitone offsets (0–11) above tonic.
  function parseCharacteristic(text) {
    const out = [];
    const re = /([♯#♭b♮n]?)\s*([1-7])/g;
    let m;
    const src = String(text == null ? "" : text);
    while ((m = re.exec(src))) {
      const acc = m[1];
      const deg = Number(m[2]) - 1;
      let semi = MAJOR_STEPS[deg];
      if (acc === "♯" || acc === "#") semi += 1;
      else if (acc === "♭" || acc === "b") semi -= 1;
      semi = mod(semi, 12);
      if (out.indexOf(semi) < 0) out.push(semi);
    }
    return out;
  }

  // e.g. C Lydian ("♯4") → "F♯"; Locrian ("♭2 / ♭5") → "D♭ / G♭"
  // Mode-aware spelling: spell each scale tone on the mode's own degree letter when that needs at most one accidental
  // (C Lydian ♯4 → F♯, C Phrygian ♭2 → D♭, C Locrian ♭5 → G♭); fall back to enharmonic-simple spelling if it would need a double accidental.
  function spellRelativeInMode(mode, keyName, semi) {
    const key = keyInfo(keyName);
    const targetPc = mod(key.pc + semi, 12);
    const scale = mode && Array.isArray(mode.scale) ? mode.scale : null;
    if (scale && scale.length === 7) {
      const stepIdx = scale.findIndex(x => mod(x, 12) === mod(semi, 12));
      if (stepIdx >= 0) {
        const tonicSp = spellRelative(keyName, 0);
        const letterIdx = (tonicSp.letterIdx + stepIdx) % 7;
        const letter = LETTERS[letterIdx];
        const diff = mod(targetPc - LETTER_PC[letter] + 6, 12) - 6;
        if (Math.abs(diff) <= 1) {
          const sign = diff === 1 ? "♯" : diff === -1 ? "♭" : "";
          return { letterIdx, letter, acc: diff, name: pretty(letter + (diff === 1 ? "#" : diff === -1 ? "b" : "")), pretty: letter + sign, semiMod: mod(semi, 12) };
        }
      }
    }
    return spellRelative(keyName, semi);
  }
  function spellMidiInMode(mode, keyName, semi, midi) {
    const sp = spellRelativeInMode(mode, keyName, semi);
    const octave = Math.floor((midi - sp.acc) / 12) - 1;
    return Object.assign({}, sp, { octave, step: octave * 7 + sp.letterIdx - 30 });
  }
  function characteristicNames(mode, keyName) {
    const pcs = parseCharacteristic(mode && mode.characteristic);
    return pcs.map(semi => pretty(spellRelativeInMode(mode, keyName, semi).name));
  }

  /* ================= chord transposition ================= */
  // data gives a C-key symbol (e.g. "Cmaj7(9,♯11)") + rootSemi; transpose the root with the selected tonic
  // and keep the quality / extension suffix verbatim.
  function transposeChord(keyName, bar) {
    bar = bar || {};
    const rootSemi = Number(bar.rootSemi) || 0;
    const spelled = spellRelative(keyName, rootSemi);
    let raw = bar.symbol != null ? String(bar.symbol) : "";
    let suffixRaw = raw ? raw.replace(/^[A-G][#b♯♭]?/, "") : "";
    if (!suffixRaw) {
      // no usable symbol → build from quality + ext
      const q = bar.quality != null ? String(bar.quality) : "";
      const ext = bar.ext != null ? String(bar.ext) : "";
      suffixRaw = q + (ext ? "(" + ext + ")" : "");
    }
    const suffix = prettyChordSuffix(suffixRaw);
    const p = suffix.indexOf("(");
    const base = p >= 0 ? suffix.slice(0, p) : suffix;
    const ext = p >= 0 ? suffix.slice(p) : "";
    return {
      root: spelled.pretty, rootAscii: spelled.name, base, ext, suffix,
      full: spelled.pretty + suffix,
      tonePcs: mod(rootSemi, 12)
    };
  }

  /* ================= guitar chord diagrams ================= */
  // voicing = 6 entries, low E → high e; "x" = muted, numbers = frets. Transposes by shifting frets with the key
  // (open strings become a barre at fret = keyPc, i.e. the standard moveable-shape trick).
  // Moveable fallback shapes (core 7th / triad, root + 3rd + 5th + 7th) used when a data voicing cannot be
  // shifted into the 0–15 fret window in this key (e.g. a mid-neck shape with open strings transposed to B).
  function synthVoicing(bar, rootPc) {
    const q = String((bar && (bar.quality || bar.symbol)) || "").toLowerCase();
    let kind = "maj";
    if (/m7b5|m7♭5|ø/.test(q)) kind = "m7b5";
    else if (/maj7|maj9|maj|Δ/.test(q)) kind = "maj7";
    else if (/m7|min7|-7/.test(q)) kind = "m7";
    else if (/^m(?!aj)|min/.test(q)) kind = "m";
    else if (/7/.test(q)) kind = "7";
    if (kind === "m7b5") {
      const r5 = mod(rootPc - 9, 12);
      return r5 === 0 ? ["x", 0, 1, 0, 1, "x"] : ["x", r5, r5 + 1, r5, r5 + 1, "x"];
    }
    const r6 = mod(rootPc - 4, 12);      // E-shape root fret on string 6
    if (r6 <= 9) {
      switch (kind) {
        case "maj7": return r6 === 0 ? [0, 2, 1, 1, 0, 0] : [r6, r6 + 2, r6 + 1, r6 + 1, r6, r6];
        case "7":    return r6 === 0 ? [0, 2, 0, 1, 0, 0] : [r6, r6 + 2, r6, r6 + 1, r6, r6];
        case "m7":   return r6 === 0 ? [0, 2, 0, 0, 0, 0] : [r6, r6 + 2, r6, r6, r6, r6];
        case "m":    return r6 === 0 ? [0, 2, 2, 0, 0, 0] : [r6, r6 + 2, r6 + 2, r6, r6, r6];
        default:     return r6 === 0 ? [0, 2, 2, 1, 0, 0] : [r6, r6 + 2, r6 + 2, r6 + 1, r6, r6];
      }
    }
    const r5 = mod(rootPc - 9, 12);      // A-shape root fret on string 5
    switch (kind) {
      case "maj7": return r5 === 0 ? ["x", 0, 2, 1, 2, 0] : ["x", r5, r5 + 2, r5 + 1, r5 + 2, r5];
      case "7":    return r5 === 0 ? ["x", 0, 2, 0, 2, 0] : ["x", r5, r5 + 2, r5, r5 + 2, r5];
      case "m7":   return r5 === 0 ? ["x", 0, 2, 0, 1, 0] : ["x", r5, r5 + 2, r5, r5 + 1, r5];
      case "m":    return r5 === 0 ? ["x", 0, 2, 2, 1, 0] : ["x", r5, r5 + 2, r5 + 2, r5 + 1, r5];
      default:     return r5 === 0 ? ["x", 0, 2, 2, 2, 0] : ["x", r5, r5 + 2, r5 + 2, r5 + 2, r5];
    }
  }

  function transposeVoicing(voicing, keyName, bar) {
    const key = keyInfo(keyName);
    if (!Array.isArray(voicing) || voicing.length !== 6) {
      if (bar) return buildVoicingInfo(synthVoicing(bar, mod(key.pc + (Number(bar.rootSemi) || 0), 12)), 0, null, false);
      return null;
    }
    const norm = voicing.map(v => {
      if (v === "x" || v === "X" || v === null || v === "") return "x";
      const n = Number(v);
      return isFinite(n) ? n : "x";
    });
    const hasOpen = norm.indexOf(0) >= 0;
    const nums = norm.filter(v => typeof v === "number");
    const maxOrig = nums.length ? Math.max.apply(null, nums) : 0;
    // candidates: shift up by keyPc, or (for closed moveable shapes without open strings) the same shape an
    // octave lower so mid-neck voicings stay inside frets 1–15. Pick the playable one with the lowest max fret.
    const winRows = fr => {
      const pos = fr.filter(v => typeof v === "number" && v > 0);
      if (!pos.length) return 99;
      const mn = Math.min.apply(null, pos), mx = Math.max.apply(null, pos);
      if (mx <= 5) return Math.max(4, mx);
      const base = Math.max(1, Math.min(mn, mx - 4));
      return Math.max(4, mx - base + 1);
    };
    const cands = [key.pc];
    if (!hasOpen) cands.push(key.pc - 12);
    let bestFrets = null, bestShift = 0, bestKey = null;
    for (const sh of cands) {
      const fr = norm.map(v => (v === "x" ? "x" : v + sh));
      const pos = fr.filter(v => typeof v === "number" && v > 0);
      const mx = pos.length ? Math.max.apply(null, pos) : 99;
      const rows = winRows(fr);
      // must stay in 0–15 frets AND draw as a compact 4–5 fret window (e.g. an open-string shape shifted to Db
      // would need frets 1–10, so it falls through to a synthesized moveable shape instead)
      if (!(pos.length > 0 && fr.every(v => typeof v !== "number" || v >= 0) && mx <= 15 && rows <= 5)) continue;
      if (!bestKey || rows < bestKey.rows || (rows === bestKey.rows && mx < bestKey.mx)) {
        bestKey = { rows, mx }; bestFrets = fr; bestShift = sh;
      }
    }
    if (!bestFrets) {
      if (bar) {
        const rootPc = mod(key.pc + (Number(bar.rootSemi) || 0), 12);
        return buildVoicingInfo(synthVoicing(bar, rootPc), 0, null, false, true);
      }
      // last resort: clamp into the 0–15 window
      bestFrets = norm.map(v => (v === "x" ? "x" : clamp(v + key.pc, 0, 15)));
      bestShift = key.pc;
    }
    return buildVoicingInfo(bestFrets, bestShift, maxOrig, hasOpen);
  }

  function buildVoicingInfo(frets, shift, maxOrig, hasOpen, synthesized) {
    const fretted = frets.filter(v => typeof v === "number" && v > 0);
    const minF = fretted.length ? Math.min.apply(null, fretted) : 0;
    const maxF = fretted.length ? Math.max.apply(null, fretted) : 0;
    let base = 1, rows = 4, barre = null;
    if (maxF <= 5) { base = 1; rows = Math.max(4, maxF); }
    else { base = Math.max(1, Math.min(minF, maxF - 4)); rows = Math.max(4, maxF - base + 1); }
    if (fretted.length) {
      const atMin = [];
      frets.forEach((v, i) => { if (v === minF) atMin.push(i); });
      if (atMin.length >= 2) barre = { from: atMin[0], to: atMin[atMin.length - 1], fret: minF };
    }
    return { frets, shift, base, rows, minF, maxF, barre, hasOpen, synthesized: !!synthesized };
  }

  // Compact 6-string chord diagram (left = low E, right = high e). Width 60, height depends on rows.
  function chordDiagramSVG(voicing, keyName, accent, title, bar) {
    const vt = transposeVoicing(voicing, keyName, bar);
    if (!vt) return "";
    const W = 60, x0 = 7, dx = 9.2, top = 22, rh = 12.4;
    const rows = vt.rows;
    const H = top + rows * rh + 4;
    const ink = "#3a322a", accentCol = accent || "#2f6f5e";
    const xs = i => x0 + i * dx;
    let s = `<svg class="chord-dia" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title || "chord diagram")}">`;
    // strings
    for (let i = 0; i < 6; i++) {
      s += `<line x1="${xs(i).toFixed(1)}" y1="${top}" x2="${xs(i).toFixed(1)}" y2="${top + rows * rh}" stroke="#b9ad9b" stroke-width="${i === 0 ? 1.8 : 1.15}"/>`;
    }
    // frets: nut (thick) when the window starts at fret 1, thin lines otherwise
    for (let r = 0; r <= rows; r++) {
      const y = top + r * rh;
      s += `<line x1="${xs(0)}" y1="${y}" x2="${xs(5)}" y2="${y}" stroke="${r === 0 && vt.base === 1 ? ink : "#a99c8a"}" stroke-width="${r === 0 && vt.base === 1 ? 3 : 1.1}"/>`;
    }
    // barre capsule
    if (vt.barre) {
      const r = vt.barre.fret - vt.base;
      if (r >= 0 && r < rows) {
        const y = top + r * rh + rh / 2;
        const xa = xs(vt.barre.from) - 4.4, xb = xs(vt.barre.to) + 4.4;
        s += `<rect x="${xa.toFixed(1)}" y="${(y - 3.9).toFixed(1)}" width="${(xb - xa).toFixed(1)}" height="7.8" rx="3.9" fill="${ink}" opacity=".88"/>`;
      }
    }
    // markers & dots
    vt.frets.forEach((v, i) => {
      const x = xs(i);
      if (v === "x") {
        s += `<text x="${x}" y="${top - 7}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#8a7d6c" font-family="-apple-system,Segoe UI,sans-serif">×</text>`;
      } else if (v === 0) {
        s += `<circle cx="${x}" cy="${top - 10.5}" r="3.3" fill="none" stroke="${ink}" stroke-width="1.5"/>`;
      } else {
        const r = v - vt.base;
        if (r >= 0 && r < rows) {
          const y = top + r * rh + rh / 2;
          s += `<circle cx="${x}" cy="${y.toFixed(1)}" r="4.5" fill="${accentCol}"/>`;
        }
      }
    });
    s += `</svg>`;
    return s;
  }

  /* ================= TAB auto-fingering ================= */
  // DP over (string, fret) candidates. Costs: hand travel along the neck, stretches, avoiding strings 6/1,
  // open-string bonus, high-fret penalty. Deterministic → same phrase + key always gives the same TAB.
  function fingerCandidates(midi) {
    const out = [];
    for (let str = 2; str <= 5; str++) {           // preferred middle strings first (stable tie-break)
      const f = midi - OPEN_MIDI[str];
      if (f >= 0 && f <= MAX_FRET) out.push({ string: str, fret: f });
    }
    for (const str of [1, 6]) {
      const f = midi - OPEN_MIDI[str];
      if (f >= 0 && f <= MAX_FRET) out.push({ string: str, fret: f });
    }
    return out;
  }
  function moveCost(f1, f2) {
    if (f1 === f2) return 0;
    if (f2 === 0) return f1 <= 5 ? 0.35 : 2.2;                       // reach an open string
    if (f1 === 0) return 0.35 + Math.max(0, f2 - 1) * 0.95;         // leave an open string
    const d = Math.abs(f2 - f1);
    return d + Math.max(0, d - 4) * 1.6;                            // stretches > 4 frets get expensive
  }
  function autoFinger(midis) {
    const n = midis.length;
    if (!n) return [];
    const layers = midis.map(m => {
      const c = fingerCandidates(m);
      if (c.length) return c;
      return [{ string: 1, fret: clamp(m - OPEN_MIDI[1], 0, MAX_FRET), outOfRange: true }];
    });
    const nodeCost = (cand) => {
      let cost = 0;
      if (cand.string === 1 || cand.string === 6) cost += 1.6;
      if (cand.fret === 0) cost -= 0.7;                             // open strings are cheap & ring nicely
      if (cand.fret > 5) cost += (cand.fret - 5) * 0.1;
      if (cand.fret > 12) cost += (cand.fret - 12) * 0.9;
      return cost;
    };
    const dp = [layers[0].map(c => nodeCost(c) + Math.abs(c.fret - 3) * 0.14 + (c.fret === 0 ? 0.3 : 0))];
    const from = [layers[0].map(() => -1)];
    for (let i = 1; i < n; i++) {
      const prev = layers[i - 1], cur = layers[i];
      const row = [], par = [];
      for (let j = 0; j < cur.length; j++) {
        let bestCost = Infinity, bestK = 0;
        for (let k = 0; k < prev.length; k++) {
          const c = dp[i - 1][k] + moveCost(prev[k].fret, cur[j].fret) +
            Math.abs(cur[j].string - prev[k].string) * 0.22;
          if (c < bestCost - 1e-9) { bestCost = c; bestK = k; }
        }
        row.push(bestCost + nodeCost(cur[j]));
        par.push(bestK);
      }
      dp.push(row); from.push(par);
    }
    // backtrack
    let last = 0;
    for (let j = 1; j < layers[n - 1].length; j++) if (dp[n - 1][j] < dp[n - 1][last] - 1e-9) last = j;
    const picks = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
      const cand = layers[i][last];
      picks[i] = { string: cand.string, fret: cand.fret };
      last = from[i][last];
    }
    return picks;
  }

  /* ================= notation layout ================= */
  // All geometry is in a 800 × 244 viewBox; the SVG scales fluidly from phone (≈350 px) to desktop cards (≈600 px).
  const N = {
    W: 800, H: 252,
    xL: 8, xR: 792,
    barStart: [58, 241.5, 425, 608.5, 792],  // 4 equal bars (+ end); bar 1 shares its start with the clef + time signature
    staffTop: 46, lineGap: 8.5,              // lines at 46, 54.5, 63, 71.5, 80
    staffBottom: 80,
    tabTop: 142, tabGap: 12.4,               // strings 1..6 at 142 … 204 (room below staff for low ledger notes)
    tabX0: 46, tabLabelX: 32,
    solY: 236,
    clefLeft: 10, clefTop: 32.5, clefH: 62, clefAspect: 0.35288,
    ink: "#2a2622", muted: "#8a7d6c", tabBg: "#fbf8f1"
  };
  const STAFF_TOP = N.staffTop;
  const STAFF_BOTTOM = N.staffBottom;
  const HALF_GAP = N.lineGap / 2;            // 4.25 units per diatonic step
  const stepY = step => STAFF_BOTTOM - step * HALF_GAP;
  const tabY = string => N.tabTop + (string - 1) * N.tabGap;

  // Treble-clef outline (normalised to 1000 units tall) — clean path so no music font is required offline.
  const CLEF_PATH = "M200.7 551.6 C185.7 555.8 172.2 565.2 159.6 579.4 C147.1 593.9 140.9 609.9 140.9 627.2 C140.9 638.0 144.6 650.3 151.7 663.3 C158.9 676.6 169.7 686.2 183.7 692.3 C188.4 693.3 190.6 695.8 190.6 699.2 C190.6 700.4 188.9 701.7 184.7 702.7 C162.3 697.0 143.9 684.9 129.6 667.0 C115.3 648.8 108.0 628.1 107.5 604.5 C108.2 579.2 115.8 555.6 130.3 533.9 C145.1 512.1 164.0 496.6 187.2 487.5 L170.2 400.1 C132.3 431.6 101.6 464.3 77.7 498.8 C53.9 533.0 41.6 570.1 40.6 610.2 C41.1 628.1 44.8 645.6 51.6 662.3 C58.5 679.3 68.9 694.5 82.6 708.6 C110.4 736.4 146.6 750.9 190.6 752.3 C205.6 751.4 221.6 748.6 238.8 744.2 L200.7 551.6 z M218.4 549.2 L256.8 738.3 C294.6 723.1 313.6 689.9 313.6 639.2 C311.4 622.2 306.4 607.0 298.1 593.5 C290.0 579.7 279.1 568.9 265.4 561.0 C251.6 553.1 236.1 549.2 218.4 549.2 z M168.0 293.4 C176.1 288.5 185.4 279.9 195.5 267.8 C205.6 256.0 215.4 242.0 224.8 226.3 C234.4 210.3 242.0 194.0 247.7 177.6 C253.3 161.3 256.0 145.8 256.0 131.6 C256.0 125.4 255.5 119.3 254.3 113.9 C253.3 105.0 250.6 98.1 245.9 93.5 C241.3 89.0 235.4 86.6 228.0 86.6 C213.2 86.6 200.0 95.7 188.1 113.9 C179.0 129.6 171.4 148.3 166.0 169.5 C160.4 190.9 157.2 212.0 156.7 233.4 C157.9 257.7 161.8 277.7 168.0 293.4 z M152.5 307.7 C141.4 267.8 135.3 227.3 134.0 185.9 C134.3 159.4 137.0 134.5 142.2 111.4 C147.1 88.3 154.2 68.4 163.6 51.2 C172.7 33.9 183.2 20.9 195.0 12.1 C205.6 4.2 213.2 0.0 217.4 0.0 C220.6 0.0 223.3 1.2 225.8 3.4 C228.2 5.7 231.4 9.3 235.4 14.3 C264.6 55.8 279.4 106.0 279.4 164.5 C279.4 192.3 275.7 219.4 268.3 246.4 C261.2 273.2 250.6 298.8 236.6 322.7 C222.3 346.8 205.6 367.7 186.2 385.6 L206.1 482.5 C216.9 481.3 224.3 480.3 228.5 480.3 C247.2 480.3 263.9 484.3 279.4 492.1 C294.9 500.0 308.2 510.6 319.0 524.1 C329.8 537.4 338.2 552.6 344.1 569.8 C349.7 587.1 352.9 605.0 352.9 623.7 C352.9 652.7 345.3 679.3 330.1 703.1 C314.8 727.0 291.9 744.5 261.2 755.8 C263.2 767.8 266.6 785.3 271.8 807.7 C276.7 830.3 280.4 848.3 282.8 861.5 C285.3 874.8 286.3 887.6 286.3 900.1 C286.3 919.6 281.6 936.8 272.3 952.0 C262.7 967.3 249.9 979.1 233.6 987.5 C217.7 995.8 200.0 1000.0 180.8 1000.0 C153.7 1000.0 130.1 992.4 109.9 977.4 C89.8 962.1 78.9 941.7 78.0 915.6 C78.7 904.1 81.4 893.3 86.3 882.9 C91.2 872.6 97.9 864.2 106.5 857.8 C114.9 851.2 124.9 847.8 136.5 847.0 C146.1 847.0 155.2 849.7 163.8 854.9 C172.2 860.3 179.0 867.4 184.2 876.5 C189.1 885.6 191.8 895.7 191.8 906.5 C191.8 921.1 186.9 933.3 177.1 943.4 C167.2 953.5 154.7 958.7 139.7 958.7 L134.0 958.7 C143.6 973.4 159.4 981.1 181.3 981.1 C192.3 981.1 203.6 978.6 215.0 974.2 C226.5 969.5 236.1 963.4 244.2 955.5 C252.3 947.6 257.7 939.3 260.0 930.4 C264.1 920.3 266.1 906.3 266.1 888.8 C266.1 877.0 264.9 865.2 262.7 853.4 C260.5 841.9 257.0 826.4 252.3 807.2 C247.7 788.2 244.2 773.5 242.3 763.4 C227.5 767.1 212.2 769.1 196.3 769.1 C169.5 769.1 144.1 763.6 120.3 752.6 C96.4 741.5 75.5 726.3 57.3 706.6 C39.4 686.9 25.3 664.8 15.2 639.7 C5.4 614.9 0.2 588.8 0.0 561.7 C1.0 536.6 5.7 512.5 14.5 489.9 C23.4 467.0 34.7 445.4 48.7 425.2 C62.7 405.1 77.2 386.6 92.2 370.1 C107.5 353.9 127.4 333.0 152.5 307.7 z";

  // Split a silent span into standard, beat-aligned rest values per bar.
  function decomposeRests(notes) {
    const rests = [];
    const gaps = [];
    let cursor = 0;
    const sorted = notes.slice().sort((a, b) => a.t - b.t);
    for (const n of sorted) {
      if (n.t > cursor + 0.01) gaps.push({ from: cursor, to: n.t });
      cursor = Math.max(cursor, n.t + n.d);
    }
    if (cursor < 16 - 0.01) gaps.push({ from: cursor, to: 16 });
    for (const g of gaps) {
      for (let b = 0; b < 4; b++) {
        const bs = b * 4, be = bs + 4;
        let t = Math.max(g.from, bs);
        const end = Math.min(g.to, be);
        while (t < end - 1e-6) {
          const rel = t - bs;
          const rem = end - t;
          let pick = 0.25;
          for (const dur of [4, 2, 1, 0.5, 0.25]) {
            if (dur > rem + 1e-6) continue;
            let aligned;
            if (dur >= 2) aligned = Math.abs(rel / dur - Math.round(rel / dur)) < 1e-6;
            else if (dur === 1) aligned = Math.abs(rel * 2 - Math.round(rel * 2)) < 1e-6;
            else aligned = true;
            if (aligned) { pick = dur; break; }
          }
          rests.push({ bar: b, rel, d: pick });
          t += pick;
        }
      }
    }
    return rests;
  }

  // Build the full notation model (positions, fingering, rests, beams) for a phrase of a mode in a key.
  // `phraseOverride` lets one mode carry many phrases (data v2: mode.phrases[i]); omitted → legacy mode.phrase.
  function buildScore(mode, keyName, phraseOverride) {
    const key = keyInfo(keyName);
    const phrase = (phraseOverride && typeof phraseOverride === "object") ? phraseOverride : ((mode && mode.phrase) || {});
    const raw = (Array.isArray(phrase.notes) ? phrase.notes : [])
      .filter(n => n && isFinite(n.s) && isFinite(n.t) && isFinite(n.d) && n.d > 0 && n.t >= 0 && n.t < 16)
      .map(n => ({ s: Number(n.s), t: Number(n.t), d: Number(n.d) }))
      .sort((a, b) => a.t - b.t);
    // monophonic guard: clip overlapping durations at the next onset
    for (let i = 0; i < raw.length - 1; i++) {
      const maxD = raw[i + 1].t - raw[i].t;
      if (maxD > 0 && raw[i].d > maxD + 1e-6) raw[i].d = maxD;
    }
    // Choose the octave so every note stays inside the staff/TAB window. Never exceed G5 (MIDI 79 = fret 15 on
    // the high e string); dipping a little below C3 is allowed (still playable, ledger lines fit above the TAB).
    let minM = Infinity, maxM = -Infinity;
    raw.forEach(n => { const m = 60 + key.pc + n.s; if (m < minM) minM = m; if (m > maxM) maxM = m; });
    let shift = 0;
    if (raw.length) {
      let bestScore = Infinity;
      for (let k = -3; k <= 2; k++) {
        const lo = minM + 12 * k, hi = maxM + 12 * k;
        const hiViol = Math.max(0, hi - MELODY_MAX_MIDI);       // hard: unplayable above fret 15
        const loViol = Math.max(0, MELODY_MIN_MIDI - lo);       // soft: low ledger notes are OK
        const center = (lo + hi) / 2;
        const score = hiViol * 1000 + loViol * 4 + Math.abs(center - 66.5) * 0.5 + Math.abs(k) * 0.05;
        if (score < bestScore - 1e-9) { bestScore = score; shift = 12 * k; }
      }
    }
    const charPcs = parseCharacteristic(mode && mode.characteristic);
    const notes = raw.map((n, i) => {
      const midi = 60 + key.pc + n.s + shift;
      const sp = spellMidiInMode(mode, keyName, n.s, midi);
      const bar = Math.floor(n.t / 4 + 1e-9);
      return {
        idx: i, s: n.s, t: n.t, d: n.d, midi,
        name: sp.name, pretty: sp.pretty, acc: sp.acc, step: sp.step, octave: sp.octave,
        sol: SOLFEGE[mod(n.s, 12)],
        char: charPcs.indexOf(mod(n.s, 12)) >= 0,
        bar, rel: n.t - bar * 4, y: stepY(sp.step),
        x: 0, string: 0, fret: 0, beamed: false, beamDir: "up"
      };
    });
    const finger = autoFinger(notes.map(n => n.midi));
    notes.forEach((n, i) => { n.string = finger[i].string; n.fret = finger[i].fret; });

    // horizontal placement per bar: time-proportional; when a bar gets busy push notes apart just enough that
    // noteheads and (1- or 2-digit) TAB fret numbers never collide. If even that does not fit, fall back to
    // pure proportional spacing and the TAB font shrinks per note.
    const beamGroups = [];
    const halfW = n => (n.fret > 9 ? 14.4 : 8.8);
    for (let b = 0; b < 4; b++) {
      const bn = notes.filter(n => n.bar === b);
      const x0 = N.barStart[b] + 19, x1 = N.barStart[b + 1] - 9;
      const prop = bn.map(n => x0 + (n.rel / 4) * (x1 - x0));
      const xs = prop.slice();
      for (let i = 1; i < xs.length; i++) xs[i] = Math.max(xs[i], xs[i - 1] + halfW(bn[i - 1]) + halfW(bn[i]) + 3.2);
      const fits = !xs.length || xs[xs.length - 1] <= x1 - 1;
      bn.forEach((n, i) => { n.x = fits ? xs[i] : prop[i]; });
      // beaming: consecutive sub-beat notes inside one beat, no rests between them
      let i = 0;
      while (i < bn.length) {
        const beat = Math.floor(bn[i].rel + 1e-6);
        let j = i;
        while (j + 1 < bn.length && bn[j].d < 0.99 && bn[j + 1].d < 0.99 &&
               Math.floor(bn[j + 1].rel + 1e-6) === beat &&
               Math.abs(bn[j + 1].t - (bn[j].t + bn[j].d)) < 0.011) j++;
        if (j > i && bn[i].d < 0.99) {
          const run = bn.slice(i, j + 1);
          const avg = run.reduce((a, n) => a + n.step, 0) / run.length;
          const dir = avg >= 4 ? "down" : "up";
          run.forEach(n => { n.beamed = true; n.beamDir = dir; });
          beamGroups.push({ bar: b, notes: run, dir });
        }
        i = j + 1;
      }
    }

    // rests → x positions
    const rests = decomposeRests(raw).map(r => {
      const x0 = N.barStart[r.bar] + 19, x1 = N.barStart[r.bar + 1] - 9;
      return Object.assign(r, { x: x0 + (r.rel / 4) * (x1 - x0) });
    });
    return { notes, rests, beamGroups, key, shift, width: N.W, height: N.H, charPcs };
  }

  /* ---------- SVG primitives ---------- */
  const f2 = v => Math.round(v * 100) / 100;

  function ledgerLines(x, step, color) {
    let s = "";
    if (step > 8) { for (let k = 10; k <= step; k += 2) s += `<line x1="${f2(x - 11)}" y1="${f2(stepY(k))}" x2="${f2(x + 11)}" y2="${f2(stepY(k))}" stroke="${color}" stroke-width="1.5"/>`; }
    if (step < 0) { for (let k = -2; k >= step; k -= 2) s += `<line x1="${f2(x - 11)}" y1="${f2(stepY(k))}" x2="${f2(x + 11)}" y2="${f2(stepY(k))}" stroke="${color}" stroke-width="1.5"/>`; }
    return s;
  }

  function flagPath(sx, tipY, dir, color) {
    if (dir === "up") {
      return `<path d="M${f2(sx)} ${f2(tipY)} C${f2(sx + 11)} ${f2(tipY + 4.5)} ${f2(sx + 11.5)} ${f2(tipY + 12)} ${f2(sx + 4)} ${f2(tipY + 21)} C${f2(sx + 7.5)} ${f2(tipY + 13)} ${f2(sx + 5)} ${f2(tipY + 7)} ${f2(sx)} ${f2(tipY + 5)} Z" fill="${color}"/>`;
    }
    return `<path d="M${f2(sx)} ${f2(tipY)} C${f2(sx + 11)} ${f2(tipY - 4.5)} ${f2(sx + 11.5)} ${f2(tipY - 12)} ${f2(sx + 4)} ${f2(tipY - 21)} C${f2(sx + 7.5)} ${f2(tipY - 13)} ${f2(sx + 5)} ${f2(tipY - 7)} ${f2(sx)} ${f2(tipY - 5)} Z" fill="${color}"/>`;
  }

  function restGlyph(x, d, color) {
    const y = 63; // middle line
    if (d >= 3.99) { // whole rest: hangs under the 2nd line from the top
      return `<rect x="${f2(x - 7.5)}" y="${f2(y - 8.5)}" width="15" height="5.2" fill="${color}"/>`;
    }
    if (d >= 1.99) { // half rest: sits on the middle line
      return `<rect x="${f2(x - 7.5)}" y="${f2(y - 5.2)}" width="15" height="5.2" fill="${color}"/>`;
    }
    if (d >= 0.99) { // quarter rest
      return `<path d="M${f2(x + 3.5)} ${f2(y - 13)} L${f2(x - 3.5)} ${f2(y - 5)} L${f2(x + 4)} ${f2(y + 2)} L${f2(x - 3.5)} ${f2(y + 8)} C${f2(x + 2.5)} ${f2(y + 10)} ${f2(x + 1)} ${f2(y + 13.5)} ${f2(x - 3)} ${f2(y + 16)}" fill="none" stroke="${color}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (d >= 0.49) { // eighth rest
      return `<circle cx="${f2(x - 3)}" cy="${f2(y - 8)}" r="2.7" fill="${color}"/><path d="M${f2(x + 4.5)} ${f2(y - 13.5)} C${f2(x + 1.5)} ${f2(y - 9.5)} ${f2(x + 1)} ${f2(y - 5)} ${f2(x - 3.5)} ${f2(y + 4)}" fill="none" stroke="${color}" stroke-width="2.9" stroke-linecap="round"/>`;
    }
    // sixteenth rest: two dots + slash
    return `<circle cx="${f2(x - 4)}" cy="${f2(y - 10.5)}" r="2.5" fill="${color}"/><circle cx="${f2(x - 2.5)}" cy="${f2(y - 4.5)}" r="2.5" fill="${color}"/><path d="M${f2(x + 5)} ${f2(y - 13.5)} C${f2(x + 2)} ${f2(y - 9.5)} ${f2(x + 0.5)} ${f2(y - 4)} ${f2(x - 4.5)} ${f2(y + 4.5)}" fill="none" stroke="${color}" stroke-width="2.9" stroke-linecap="round"/>`;
  }

  // Render the complete staff + TAB + solfège SVG from buildScore()'s model.
  function scoreSVG(model, accent, ariaLabel) {
    accent = accent || "#1d6fb8";
    const ink = N.ink, muted = N.muted;
    const { notes, rests, beamGroups } = model;
    let s = `<svg class="score-svg" viewBox="0 0 ${N.W} ${N.H}" role="img" aria-label="${esc(ariaLabel || "4-bar notation")}" xmlns="http://www.w3.org/2000/svg">`;
    s += `<rect x="0.5" y="0.5" width="${N.W - 1}" height="${N.H - 1}" rx="12" fill="#fcf9f3" stroke="#e6dccb"/>`;

    // bar highlight bands (toggled during playback) + playhead cursor
    for (let b = 0; b < 4; b++) {
      const bx = N.barStart[b] + 2, bw = N.barStart[b + 1] - N.barStart[b] - 4.5;
      s += `<rect class="bar-hi" data-bar="${b}" x="${f2(bx)}" y="35" width="${f2(bw)}" height="180" rx="8" fill="${accent}" opacity="0"/>`;
    }

    // ---- staff ----
    s += `<g class="staff" fill="none" stroke="#6f6559" stroke-width="1.25">`;
    for (let i = 0; i < 5; i++) {
      const y = N.staffTop + i * N.lineGap;
      s += `<line x1="${N.xL}" y1="${y}" x2="${N.xR}" y2="${y}"/>`;
    }
    s += `</g>`;
    // clef (G-clef spiral centred on the 2nd line from the bottom, G4)
    const cs = N.clefH / 1000;
    const gLineY = stepY(2); // G4 line = 71.5
    const clefY = gLineY - 0.625 * N.clefH;
    s += `<path d="${CLEF_PATH}" transform="translate(${f2(N.clefLeft)} ${f2(clefY)}) scale(${cs.toFixed(5)})" fill="${ink}"/>`;
    // time signature 4/4
    s += `<g font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="25" fill="${ink}" text-anchor="middle">`;
    s += `<text x="46.5" y="63">4</text><text x="46.5" y="80">4</text></g>`;

    // bar lines: staff + TAB
    for (let b = 1; b < 4; b++) {
      const x = N.barStart[b];
      s += `<line x1="${x}" y1="${STAFF_TOP}" x2="${x}" y2="${STAFF_BOTTOM}" stroke="${ink}" stroke-width="2"/>`;
      s += `<line x1="${x}" y1="${N.tabTop - 4}" x2="${x}" y2="${tabY(6) + 4}" stroke="${ink}" stroke-width="2"/>`;
    }
    s += `<line x1="${N.xL}" y1="${STAFF_TOP}" x2="${N.xL}" y2="${STAFF_BOTTOM}" stroke="${ink}" stroke-width="2.2"/>`;
    // final double bar
    s += `<line x1="${N.xR - 5}" y1="${STAFF_TOP}" x2="${N.xR - 5}" y2="${STAFF_BOTTOM}" stroke="${ink}" stroke-width="1.8"/>`;
    s += `<line x1="${N.xR}" y1="${STAFF_TOP}" x2="${N.xR}" y2="${STAFF_BOTTOM}" stroke="${ink}" stroke-width="5"/>`;
    s += `<line x1="${N.xR - 5}" y1="${N.tabTop - 4}" x2="${N.xR - 5}" y2="${tabY(6) + 4}" stroke="${ink}" stroke-width="1.8"/>`;
    s += `<line x1="${N.xR}" y1="${N.tabTop - 4}" x2="${N.xR}" y2="${tabY(6) + 4}" stroke="${ink}" stroke-width="5"/>`;

    // bar numbers 1–4
    s += `<g font-family="-apple-system,'Segoe UI',sans-serif" font-size="14" font-weight="800" fill="#9a8c7c" text-anchor="start">`;
    for (let b = 0; b < 4; b++) s += `<text x="${f2(N.barStart[b] + 5)}" y="26">${b + 1}</text>`;
    s += `</g>`;

    // ---- TAB lines + string labels ----
    s += `<g stroke="#b3a692" stroke-width="1.2">`;
    for (let st = 1; st <= 6; st++) s += `<line x1="${N.tabX0}" y1="${tabY(st)}" x2="${N.xR}" y2="${tabY(st)}"/>`;
    s += `</g>`;
    s += `<g font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="15.5" font-weight="700" fill="#8a7d6c" text-anchor="middle">`;
    for (let st = 1; st <= 6; st++) s += `<text x="${N.tabLabelX}" y="${f2(tabY(st) + 5.3)}">${STRING_LABELS[st - 1]}</text>`;
    s += `</g>`;

    // ---- rests ----
    rests.forEach(r => { s += `<g class="rest">${restGlyph(r.x, r.d, "#6f6559")}</g>`; });

    // ---- notes: ledger lines, accidentals, noteheads, unbeamed stems/flags ----
    const noteColor = n => (n.char ? accent : ink);
    notes.forEach(n => {
      const col = noteColor(n), x = n.x, y = n.y;
      s += `<g class="note${n.char ? " is-char" : ""}" data-idx="${n.idx}" data-bar="${n.bar}" data-t="${n.t}">`;
      s += ledgerLines(x, n.step, col);
      if (n.acc !== 0) {
        const gl = n.acc > 0 ? "♯".repeat(n.acc) : "♭".repeat(-n.acc);
        s += `<text x="${f2(x - 10.5)}" y="${f2(y + 7.4)}" text-anchor="end" font-size="22" font-weight="700" font-family="Georgia,'Times New Roman',serif" fill="${col}">${gl}</text>`;
      }
      const whole = n.d >= 3.99;
      const open = n.d >= 1.99 && n.d < 3.99;
      if (whole) {
        s += `<ellipse cx="${f2(x)}" cy="${f2(y)}" rx="8.2" ry="5.7" transform="rotate(-18 ${f2(x)} ${f2(y)})" fill="#fcf9f3" stroke="${col}" stroke-width="3.2"/>`;
      } else if (open) {
        s += `<ellipse cx="${f2(x)}" cy="${f2(y)}" rx="7.4" ry="5.3" transform="rotate(-20 ${f2(x)} ${f2(y)})" fill="#fcf9f3" stroke="${col}" stroke-width="3"/>`;
      } else {
        s += `<ellipse cx="${f2(x)}" cy="${f2(y)}" rx="7.4" ry="5.3" transform="rotate(-20 ${f2(x)} ${f2(y)})" fill="${col}"/>`;
      }
      // augmentation dot (dotted quarter / dotted half / dotted eighth …)
      const dotted = (n.d >= 1.25 && n.d < 1.75) || (n.d >= 2.75 && n.d < 3.5) || (n.d >= 0.62 && n.d < 0.9) || (n.d >= 0.31 && n.d < 0.45);
      if (dotted) s += `<circle cx="${f2(x + 13.5)}" cy="${f2(y)}" r="2.7" fill="${col}"/>`;

      if (!whole && !n.beamed) {
        const dir = n.step >= 4 ? "down" : "up";
        const sx = x + (dir === "up" ? 6.4 : -6.4);
        if (dir === "up") {
          const tip = y - 27;
          s += `<line x1="${f2(sx)}" y1="${f2(y - 0.5)}" x2="${f2(sx)}" y2="${f2(tip)}" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`;
          if (n.d < 0.99) {
            s += flagPath(sx, tip, "up", col);
            if (n.d <= 0.26) s += flagPath(sx, tip + 8, "up", col);
          }
        } else {
          const tip = y + 27;
          s += `<line x1="${f2(sx)}" y1="${f2(y + 0.5)}" x2="${f2(sx)}" y2="${f2(tip)}" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`;
          if (n.d < 0.99) {
            s += flagPath(sx, tip, "down", col);
            if (n.d <= 0.26) s += flagPath(sx, tip - 8, "down", col);
          }
        }
      }
      s += `</g>`;
    });

    // ---- beams ----
    beamGroups.forEach(g => {
      const col = g.notes.some(n => n.char) ? ink : ink; // beams stay ink; noteheads carry the accent
      const xs = g.notes.map(n => n.x + (g.dir === "up" ? 6.4 : -6.4));
      const tips = g.notes.map(n => (g.dir === "up" ? n.y - 27 : n.y + 27));
      const outer = g.dir === "up" ? Math.min.apply(null, tips) : Math.max.apply(null, tips);
      const BH = 4.4, OFF = 7.6;
      const beamY = g.dir === "up" ? outer : outer - BH;
      s += `<g class="beam">`;
      g.notes.forEach((n, i) => {
        const sx = xs[i];
        const y1 = g.dir === "up" ? n.y - 0.5 : n.y + 0.5;
        const y2 = g.dir === "up" ? beamY + BH - 0.6 : beamY + 0.6;
        s += `<line x1="${f2(sx)}" y1="${f2(y1)}" x2="${f2(sx)}" y2="${f2(y2)}" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`;
      });
      const xa = Math.min.apply(null, xs), xb = Math.max.apply(null, xs);
      s += `<rect x="${f2(xa - 1)}" y="${f2(beamY)}" width="${f2(xb - xa + 2)}" height="${BH}" rx="0.8" fill="${col}"/>`;
      // secondary beams for sixteenths
      const secY = g.dir === "up" ? beamY + OFF : beamY - OFF;
      let k = 0;
      while (k < g.notes.length) {
        if (g.notes[k].d <= 0.26) {
          let m = k;
          while (m + 1 < g.notes.length && g.notes[m + 1].d <= 0.26) m++;
          let bxa = xs[k], bxb = xs[m];
          if (m === k) { if (k === g.notes.length - 1) bxa = xs[k] - 11; else bxb = xs[k] + 11; }
          s += `<rect x="${f2(bxa - 1)}" y="${f2(secY)}" width="${f2(bxb - bxa + 2)}" height="${BH}" rx="0.8" fill="${col}"/>`;
          k = m + 1;
        } else k++;
      }
      s += `</g>`;
    });

    // ---- TAB fret numbers (font shrinks per note when neighbours sit close together) ----
    notes.forEach((n, i) => {
      const x = n.x, y = tabY(n.string), col = noteColor(n);
      const label = String(n.fret);
      const prev = i > 0 && notes[i - 1].bar === n.bar ? notes[i - 1].x : -9999;
      const next = i < notes.length - 1 && notes[i + 1].bar === n.bar ? notes[i + 1].x : 9999;
      const gap = Math.min(n.x - prev, next - n.x, 80);
      const fs = clamp((gap - 2.4) / (0.62 * label.length), 14.5, 23.5);
      const bw = 0.62 * fs * label.length + 5, bh = fs + 0.8;
      s += `<g class="tab-note${n.char ? " is-char" : ""}" data-idx="${n.idx}">`;
      s += `<rect x="${f2(x - bw / 2)}" y="${f2(y - bh / 2)}" width="${f2(bw)}" height="${f2(bh)}" rx="4" fill="${N.tabBg}"/>`;
      s += `<text x="${f2(x)}" y="${f2(y + fs * 0.335)}" text-anchor="middle" font-size="${f2(fs)}" font-weight="800" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" fill="${col}">${label}</text>`;
      s += `</g>`;
    });

    // ---- movable-do solfège line (fits each syllable to its slot; dense runs stagger up/down) ----
    notes.forEach((n, i) => {
      const prev = i > 0 && notes[i - 1].bar === n.bar ? notes[i - 1].x : -9999;
      const next = i < notes.length - 1 && notes[i + 1].bar === n.bar ? notes[i + 1].x : 9999;
      const slot = Math.min(next - n.x, n.x - prev, 80);
      const len = n.sol.length;
      let fs, dy = 0;
      if (slot >= len * 11) fs = Math.min(19.5, (slot - 2.5) / (len * 0.54));
      else { fs = clamp(slot * 0.8 + 3, 13.5, 17); dy = (i % 2 ? 8 : -8); }
      const col = n.char ? accent : "#5a4f44";
      s += `<text class="solfege" data-idx="${i}" x="${f2(n.x)}" y="${f2(N.solY + dy)}" text-anchor="middle" font-size="${f2(fs)}" font-weight="${n.char ? 800 : 600}" font-style="italic" font-family="Georgia,'Times New Roman',serif" fill="${col}">${n.sol}</text>`;
    });

    // playhead cursor (moved by the page during playback)
    s += `<line class="note-cursor" x1="0" y1="40" x2="0" y2="218" stroke="${accent}" stroke-width="2.2" stroke-dasharray="3 4.5" stroke-linecap="round" opacity="0"/>`;
    s += `</svg>`;
    return s;
  }

  function renderScore(mode, keyName, accent, phraseOverride) {
    const model = buildScore(mode, keyName, phraseOverride);
    const key = model.key.name;
    const phrase = (phraseOverride && typeof phraseOverride === "object") ? phraseOverride : ((mode && mode.phrase) || {});
    const title = phrase.title ? `《${phrase.title}》` : "";
    const aria = `${pretty(key)} ${mode && mode.name ? mode.name : ""} ${title} 四小节乐句：五线谱、六线谱与首调唱名`;
    model.svg = scoreSVG(model, accent || (mode && mode.color) || "#1d6fb8", aria);
    return model;
  }
  function renderNotationSVG(mode, keyName, accent, phraseOverride) { return renderScore(mode, keyName, accent, phraseOverride).svg; }

  /* ================= data normalization (v2 multi-phrase + v1 legacy fallback) =================
   * v2: each mode has `phrases: [phraseObj, …]`; every phraseObj carries its own `progression` + `why`/`harmonyTip`.
   * v1: each mode has a single `phrase` and a mode-level `progression` (+ mode-level why/harmonyTip).
   * Returns flat, ordered card view-models: brightness order (mode.order) → phrase order (array order).
   */
  function normalizeData(data) {
    const out = { version: 1, defaultKey: "C", defaultBpm: null, modes: [], cards: [], warnings: [] };
    if (!data || !Array.isArray(data.modes)) return out;
    out.version = Number(data.version) || 1;
    out.defaultKey = data.defaultKey != null ? String(data.defaultKey) : "C";
    const db = Number(data.defaultBpm);
    if (isFinite(db) && db > 0) out.defaultBpm = db;
    const rawModes = data.modes.filter(m => m && m.id != null && String(m.id).trim()).slice().sort((a, b) => {
      const ao = Number(a.order), bo = Number(b.order);
      return (isFinite(ao) ? ao : 1e6) - (isFinite(bo) ? bo : 1e6);
    });
    const usedModeIds = new Set();
    rawModes.forEach(m => {
      const modeId = String(m.id).trim();
      if (!modeId || usedModeIds.has(modeId)) return;
      const legacy = !(Array.isArray(m.phrases) && m.phrases.length);
      let phrases = [];
      if (!legacy) {
        phrases = m.phrases.slice();
        // a partially migrated v2 mode may still carry the old single `mode.phrase`: keep it only if it is not
        // already present in `phrases` (same id, or same notes when it has no id)
        const legacyP = m.phrase && Array.isArray(m.phrase.notes) ? m.phrase : null;
        if (legacyP) {
          const dup = phrases.some(p => {
            if (!p || !Array.isArray(p.notes)) return false;
            if (p === legacyP) return true;
            if (p.id != null && legacyP.id != null && String(p.id) === String(legacyP.id)) return true;
            return p.notes.length === legacyP.notes.length && p.notes.every((n, i) => n && legacyP.notes[i] && Number(n.t) === Number(legacyP.notes[i].t) && Number(n.s) === Number(legacyP.notes[i].s));
          });
          if (!dup) { phrases.unshift(legacyP); out.warnings.push(modeId + ": legacy mode.phrase kept as an extra phrase"); }
        }
      } else if (m.phrase && Array.isArray(m.phrase.notes)) {
        phrases = [m.phrase];
      }
      phrases = phrases.filter(p => p && Array.isArray(p.notes));
      if (!phrases.length) { out.warnings.push(modeId + ": no usable phrase (phrase.notes missing) — mode skipped"); return; }
      usedModeIds.add(modeId);
      const order = isFinite(Number(m.order)) ? Number(m.order) : out.modes.length + 1;
      const vm = {
        id: modeId, name: m.name || modeId, zh: m.zh || "", order, color: m.color || "#2f6f5e",
        characteristic: m.characteristic || "", characteristicText: m.characteristicText || "",
        scale: Array.isArray(m.scale) ? m.scale : [], badge: m.badge || {}, raw: m,
        phraseCount: phrases.length, legacy
      };
      if (phrases.length < 5 && !legacy) out.warnings.push(modeId + ": " + phrases.length + " phrase(s) (< 5)");
      const modeIndex = out.modes.length + 1;
      out.modes.push(vm);
      const usedPhraseIds = new Set();
      // the legacy v1 phrase (mode.phrase) keeps using mode-level why / harmonyTip when partially migrated to v2
      const legacyP = (m.phrase && Array.isArray(m.phrase.notes)) ? m.phrase : null;
      const notesEqual = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length &&
        a.every((n, i) => n && b[i] && Number(n.t) === Number(b[i].t) && Number(n.s) === Number(b[i].s) && Number(n.d) === Number(b[i].d));
      phrases.forEach((p, i) => {
        let pid = (p.id != null && String(p.id).trim()) ? String(p.id).trim() : (modeId + "-" + (i + 1));
        if (usedPhraseIds.has(pid)) {
          const base = pid; let n = 2;
          while (usedPhraseIds.has(pid)) pid = base + "-" + (n++);
          out.warnings.push(modeId + ": duplicate phrase id " + base + " → renamed " + pid);
        }
        usedPhraseIds.add(pid);
        let prog, progSource;
        if (Array.isArray(p.progression) && p.progression.length) { prog = p.progression; progSource = "phrase"; }
        else if (legacy && Array.isArray(m.progression) && m.progression.length) { prog = m.progression; progSource = "mode"; }
        else { prog = Array.isArray(m.progression) ? m.progression : []; progSource = "mode-fallback"; out.warnings.push(modeId + "/" + pid + ": phrase.progression missing — mode.progression used as fallback"); }
        const legacyPhrase = legacy || (!!legacyP && (p === legacyP || notesEqual(p.notes, legacyP.notes)));
        out.cards.push({
          key: modeId + "::" + pid, modeId, phraseId: pid, mode: vm, rawMode: m, phrase: p, progression: prog, progressionSource: progSource,
          legacyPhrase,
          indexInMode: i, phraseNo: i + 1, totalInMode: phrases.length, modeIndex, modeOrder: order, modeTotal: 0
        });
      });
    });
    const modeTotal = out.modes.length;
    out.cards.forEach(c => { c.modeTotal = modeTotal; });
    return out;
  }

  /* ================= audio helper: chord tones ================= */
  // Returns MIDI notes for soft backing: bass root (C2..B2), pad tones (C3..B3) and comp tones.
  // `tones` in the data are semitone offsets (tonic-relative per the contract); if a dataset stores
  // them chord-root-relative (no root class present) we add rootSemi automatically.
  function chordBacking(bar, keyName) {
    const key = keyInfo(keyName);
    bar = bar || {};
    const rs = mod(Number(bar.rootSemi) || 0, 12);
    const rootPc = mod(key.pc + rs, 12);
    const rawTones = Array.isArray(bar.tones) && bar.tones.length ? bar.tones : [0, 4, 7];
    const pcs = rawTones.map(t => mod(Number(t) || 0, 12));
    const tonicRelative = pcs.indexOf(rs) >= 0;
    const abs = [];
    const seen = new Set();
    pcs.forEach(p => {
      const a = tonicRelative ? mod(key.pc + p, 12) : mod(rootPc + p, 12);
      if (!seen.has(a)) { seen.add(a); abs.push(a); }
    });
    if (!seen.has(rootPc)) { abs.unshift(rootPc); seen.add(rootPc); }
    // order upper voices from the root upward in pitch-class space
    abs.sort((a, b) => mod(a - rootPc, 12) - mod(b - rootPc, 12));
    const pad = abs.map(p => 48 + p); // C3..B3
    return { bass: 36 + rootPc, pad, comp: pad };
  }

  return {
    VERSION: 1,
    KEYS, KEY_ORDER, OPEN_MIDI, STRING_LABELS, SOLFEGE, MAX_FRET,
    N, mod, clamp, esc, pretty, pcOf, keyInfo, displayKey, midiToHz,
    spellRelative, spellMidi, spellRelativeInMode, spellMidiInMode, parseCharacteristic, characteristicNames,
    transposeChord, transposeVoicing, chordDiagramSVG,
    autoFinger, buildScore, scoreSVG, renderScore, renderNotationSVG,
    normalizeData, chordBacking
  };
});
