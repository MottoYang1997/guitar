/* Left-Hand Mode Cards — data + card SVG renderer (works in browser & Node) */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.LeftHandCards = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const CARD_W = 750, CARD_H = 1050;

  const KEYS = {
    "C":  ["C","D","E","F","G","A","B"],
    "Db": ["Db","Eb","F","Gb","Ab","Bb","C"],
    "D":  ["D","E","F#","G","A","B","C#"],
    "Eb": ["Eb","F","G","Ab","Bb","C","D"],
    "E":  ["E","F#","G#","A","B","C#","D#"],
    "F":  ["F","G","A","Bb","C","D","E"],
    "F#": ["F#","G#","A#","B","C#","D#","E#"],
    "G":  ["G","A","B","C","D","E","F#"],
    "Ab": ["Ab","Bb","C","Db","Eb","F","G"],
    "A":  ["A","B","C#","D","E","F#","G#"],
    "Bb": ["Bb","C","D","Eb","F","G","A"],
    "B":  ["B","C#","D#","E","F#","G#","A#"]
  };
  const KEY_ORDER = ["C","Db","D","Eb","E","F","F#","G","Ab","A","Bb","B"];

  // bright = rank in the common bright → dark order (0 = brightest)
  const MODES = [
    {
      name:"Ionian", zh:"伊奥尼亚（自然大调）", short:"ION", bright:1,
      deg:["1","2","3","4","5","6","7"],
      syl:["do","re","mi","fa","sol","la","ti"],
      char:"♮7", charIdx:[6], chord:"maj7", accent:"#c0392b"
    },
    {
      name:"Dorian", zh:"多里安", short:"DOR", bright:3,
      deg:["1","2","♭3","4","5","6","♭7"],
      syl:["do","re","me","fa","sol","la","te"],
      char:"♮6", charIdx:[5], chord:"m7", accent:"#d97706"
    },
    {
      name:"Phrygian", zh:"弗里几亚", short:"PHR", bright:5,
      deg:["1","♭2","♭3","4","5","♭6","♭7"],
      syl:["do","ra","me","fa","sol","le","te"],
      char:"♭2", charIdx:[1], chord:"m7", accent:"#b58908"
    },
    {
      name:"Lydian", zh:"利底亚", short:"LYD", bright:0,
      deg:["1","2","3","♯4","5","6","7"],
      syl:["do","re","mi","fi","sol","la","ti"],
      char:"♯4", charIdx:[3], chord:"maj7", accent:"#2a9d8f"
    },
    {
      name:"Mixolydian", zh:"混合利底亚", short:"MIX", bright:2,
      deg:["1","2","3","4","5","6","♭7"],
      syl:["do","re","mi","fa","sol","la","te"],
      char:"♭7", charIdx:[6], chord:"7", accent:"#2f6fb0"
    },
    {
      name:"Aeolian", zh:"伊奥利亚（自然小调）", short:"AEO", bright:4,
      deg:["1","2","♭3","4","5","♭6","♭7"],
      syl:["do","re","me","fa","sol","le","te"],
      char:"♭6", charIdx:[5], chord:"m7", accent:"#6c5ce7"
    },
    {
      name:"Locrian", zh:"洛克里亚", short:"LOC", bright:6,
      deg:["1","♭2","♭3","4","♭5","♭6","♭7"],
      syl:["do","ra","me","fa","se","le","te"],
      char:"♭2 / ♭5", charIdx:[1,4], chord:"m7♭5", accent:"#8e5ea2"
    }
  ];
  const BRIGHT_ORDER = MODES.slice().sort((a, b) => a.bright - b.bright);
  // Corner harmony labels per mode: degree in relative natural major / natural minor + chord quality + 7/9 extension.
  // Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian
  const MODE_HARMONY = [
    { major: { roman: "I",   chord: "maj7",  ext: "9" },      minor: { roman: "III", chord: "maj7",  ext: "9" } },
    { major: { roman: "ii",  chord: "m7",    ext: "9" },      minor: { roman: "iv",  chord: "m7",    ext: "9" } },
    { major: { roman: "iii", chord: "m7",    ext: "♭9" },     minor: { roman: "v",   chord: "m7",    ext: "♭9" } },
    { major: { roman: "IV",  chord: "maj7",  ext: "9 · ♯11" }, minor: { roman: "VI",  chord: "maj7",  ext: "9 · ♯11" } },
    { major: { roman: "V",   chord: "7",     ext: "9" },      minor: { roman: "VII", chord: "7",     ext: "9" } },
    { major: { roman: "vi",  chord: "m7",    ext: "9" },      minor: { roman: "i",   chord: "m7",    ext: "9" } },
    { major: { roman: "vii", chord: "m7♭5", ext: "♭9" },     minor: { roman: "ii",  chord: "m7♭5", ext: "♭9" } }
  ];
  MODES.forEach((m, i) => { m.major = MODE_HARMONY[i].major; m.minor = MODE_HARMONY[i].minor; });
  const BRIGHT_NOTE = {
    Lydian:"♯4", Ionian:"自然大调", Mixolydian:"♭7", Dorian:"♮6 + ♭3/♭7",
    Aeolian:"♭6（自然小调）", Phrygian:"♭2", Locrian:"♭5"
  };

  const STRING_BASE = { 6:40, 5:45, 4:50, 3:55, 2:59, 1:64 };
  const FIXED_DO = { C:"do", D:"re", E:"mi", F:"fa", G:"sol", A:"la", B:"ti" };
  const LETTERS = ["C","D","E","F","G","A","B"];
  const LETTER_PC = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };
  const MAJOR_STEPS = [0,2,4,5,7,9,11];
  // Four adjacent three-string groups (6·5·4, 5·4·3, 4·3·2, 3·2·1) + full 6→1 position card
  const GROUPS = [
    { kind:"low",    base:0, strings:[6,6,6,5,5,5,4,4,4],         rootShift:0, activeIdx:[0,1,2],       label:"LOW 6·5·4",  code:"6",  suit:"#1d6fb8", light:"#e7f0fa", count:9 },
    { kind:"mid543", base:3, strings:[5,5,5,4,4,4,3,3,3],         rootShift:3, activeIdx:[1,2,3],       label:"MID 5·4·3",  code:"5",  suit:"#0f8a7a", light:"#e2f4f0", count:9 },
    { kind:"mid432", base:6, strings:[4,4,4,3,3,3,2,2,2],         rootShift:6, activeIdx:[2,3,4],       label:"MID 4·3·2",  code:"4",  suit:"#7a5bb5", light:"#f0eaf9", count:9 },
    { kind:"high",   base:9, strings:[3,3,3,2,2,2,1,1,1],         rootShift:2, activeIdx:[3,4,5],       label:"HIGH 3·2·1", code:"3",  suit:"#c2410c", light:"#fcebe3", count:9 }
  ];
  const FULL_GROUP = { kind:"full", base:0, strings:[6,6,6,5,5,5,4,4,4,3,3,3,2,2,2,1,1,1], rootShift:0, activeIdx:[0,1,2,3,4,5], label:"FULL 6→1", code:"全", suit:"#3e4c5e", light:"#edf0f4", count:18 };
  const KIND_ORDER = ["low", "mid543", "mid432", "high", "full"];
  const SUIT = { low:"#1d6fb8", mid543:"#0f8a7a", mid432:"#7a5bb5", high:"#c2410c", full:"#3e4c5e" };
  const SUIT_LIGHT = { low:"#e7f0fa", mid543:"#e2f4f0", mid432:"#f0eaf9", high:"#fcebe3", full:"#edf0f4" };

  function pc(name) {
    const base = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };
    let v = base[name[0]];
    for (let i = 1; i < name.length; i++) {
      if (name[i] === "#") v++; else if (name[i] === "b") v--;
    }
    return ((v % 12) + 12) % 12;
  }
  function pretty(name) { return name.replace(/b/g, "♭").replace(/#/g, "♯"); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  }

  /* ================= build cards ================= */
  function spellSeven(rootName, steps) {
    const rootLetterIdx = LETTERS.indexOf(rootName[0]);
    const rootPc = pc(rootName);
    return steps.map((step, k) => {
      const letter = LETTERS[(rootLetterIdx + k) % 7];
      const targetPc = (rootPc + step) % 12;
      let diff = ((targetPc - LETTER_PC[letter]) % 12 + 12) % 12;
      if (diff > 6) diff -= 12;
      return letter + (diff > 0 ? "#".repeat(diff) : diff < 0 ? "b".repeat(-diff) : "");
    });
  }

  // Build all 35 cards of a major-scale collection from its 7 spelled note names.
  function buildCardsFromScale(collectionName, names) {
    const scalePcs = names.map(pc);
    const scaleSet = new Set(scalePcs);
    const cards = [];

    for (let d = 0; d < 7; d++) {
      const anchorFret = (scalePcs[d] - 4 + 12) % 12;
      const startMidi = 40 + anchorFret;
      const seq = [startMidi];
      let cur = startMidi;
      while (seq.length < 18) { cur++; if (scaleSet.has(cur % 12)) seq.push(cur); }

      for (const grp of [...GROUPS, FULL_GROUP]) {
        const modeIdx = (d + grp.rootShift) % 7;
        const mode = MODES[modeIdx];
        const seqIdx = Array.from({ length: grp.count }, (_, j) => grp.base + j);

        const notes = seqIdx.map((ix, j) => {
          const midi = seq[ix];
          const string = grp.strings[j];
          const scaleDeg = (d + ix) % 7;
          const noteName = names[scaleDeg];
          return {
            string,
            fret: midi - STRING_BASE[string],
            note: noteName,
            pretty: pretty(noteName),
            fixed: FIXED_DO[noteName[0]],
            syl: mode.syl[j % 7],
            deg: mode.deg[j % 7]
          };
        });

        cards.push({
          key: collectionName,
          kind: grp.kind,
          group: grp,
          groupLabel: grp.label,
          code: grp.code,
          suit: grp.suit,
          bandLight: grp.light,
          activeIdx: grp.activeIdx,
          noteCount: grp.count,
          isFull: grp.kind === "full",
          modeIdx,
          mode,
          tonic: names[modeIdx],
          anchorDeg: d,
          anchorFret,
          anchorNote: names[d],
          startString: notes[0].string,
          startFret: notes[0].fret,
          notes,
          frets: notes.map(n => n.fret),
          movable: notes.map(n => n.syl),
          fixedSeq: notes.map(n => n.fixed)
        });
      }
    }
    return cards;
  }

  // Deck for one tonic (do = C): 7 parallel modes rooted on that tonic × 5 card kinds = 35 cards.
  function buildCards(tonicName) {
    const cards = [];
    for (const m of MODES) cards.push(...buildCardsForTonicMode(tonicName, m.name));
    return cards;
  }

  // Parallel-mode lookup: select a tonic (e.g. "C") and a mode (e.g. "Lydian") → cards rooted on that tonic.
  // C Lydian uses the G-major collection notes (C D E F# G A B); C Dorian uses Bb major, etc.
  function buildCardsForTonicMode(tonicName, modeName) {
    const modeIdx = MODES.findIndex(m => m.name === modeName);
    if (modeIdx < 0) return [];
    const tonicPc = pc(tonicName);
    const tonicLetterIdx = LETTERS.indexOf(tonicName[0]);
    const parentLetterIdx = (tonicLetterIdx - modeIdx + 7) % 7;
    const parentLetter = LETTERS[parentLetterIdx];
    const parentPc = ((tonicPc - MAJOR_STEPS[modeIdx]) % 12 + 12) % 12;
    let diff = ((parentPc - LETTER_PC[parentLetter]) % 12 + 12) % 12;
    if (diff > 6) diff -= 12;
    const parentName = parentLetter + (diff > 0 ? "#".repeat(diff) : diff < 0 ? "b".repeat(-diff) : "");
    const collectionNames = spellSeven(parentName, MAJOR_STEPS);
    return buildCardsFromScale(parentName, collectionNames).filter(c => c.mode.name === modeName);
  }

  function sortCards(cards, order) {
    const list = cards.slice();
    const kOrder = k => { const i = KIND_ORDER.indexOf(k); return i < 0 ? 99 : i; };
    if (order === "position") {
      list.sort((a, b) => a.anchorFret - b.anchorFret || kOrder(a.kind) - kOrder(b.kind));
    } else {
      list.sort((a, b) => a.mode.bright - b.mode.bright || kOrder(a.kind) - kOrder(b.kind));
    }
    return list;
  }

  /* ================= SVG pieces ================= */
  const FONT_SERIF = "Georgia, 'Times New Roman', serif";
  const FONT_SANS = "'PingFang SC', 'Hiragino Sans GB', 'Helvetica Neue', Arial, sans-serif";
  const FONT_MONO = "'SF Mono', Menlo, Consolas, monospace";
  const INK = "#2a2622", MUTED = "#7a6e60", SOFT = "#9a8d7d", LINE = "#d8cbb8";

  function tx(x, y, str, o) {
    o = o || {};
    const attrs = [
      `x="${x}"`, `y="${y}"`,
      `font-family="${o.mono ? FONT_MONO : o.serif ? FONT_SERIF : FONT_SANS}"`,
      `font-size="${o.size || 24}"`,
      `font-weight="${o.weight || 400}"`,
      `fill="${o.fill || INK}"`,
      `text-anchor="${o.anchor || "middle"}"`
    ];
    if (o.spacing) attrs.push(`letter-spacing="${o.spacing}"`);
    if (o.style) attrs.push(`font-style="${o.style}"`);
    if (o.opacity != null) attrs.push(`opacity="${o.opacity}"`);
    if (o.transform) attrs.push(`transform="${o.transform}"`);
    return `<text ${attrs.join(" ")}>${esc(str)}</text>`;
  }
  function rect(x, y, w, h, r, fill, stroke, sw, extra) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 0}" fill="${fill || "none"}"${stroke ? ` stroke="${stroke}" stroke-width="${sw || 1}"` : ""}${extra ? " " + extra : ""}/>`;
  }
  function line(x1, y1, x2, y2, stroke, sw) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw || 1}" stroke-linecap="round"/>`;
  }

  /* fretboard group: default geometry for the printable card, {big:true} for the screen-reading card */
  function boardGroup(card, opts) {
    opts = opts || {};
    const big = !!opts.big;
    const W = big ? 750 : 430;
    const xs = big ? [116, 220, 324, 428, 532, 636] : [96, 154, 212, 270, 328, 386]; // strings 6,5,4,3,2,1 left → right
    const allLabels = ["6 E","5 A","4 D","3 G","2 B","1 e"];
    const stringOrder = [6, 5, 4, 3, 2, 1];
    const activeIdx = card.activeIdx; // [0,1,2]=6·5·4, [1,2,3]=5·4·3, [2,3,4]=4·3·2, [3,4,5]=3·2·1, [0..5]=full
    const activeSet = new Set(activeIdx);
    const color = card.suit;
    const bandLight = card.bandLight;
    const frets = card.frets;
    const hasOpen = frets.includes(0);
    const minF = Math.max(1, Math.min(...frets));
    const maxF = Math.max(...frets);
    const rows = maxF - minF + 1;
    const topY = big ? 30 : 20, openH = hasOpen ? (big ? 50 : 34) : 0, rowH = big ? 68 : 34;
    const boardTop = topY + openH;
    const boardBottom = boardTop + rows * rowH;
    const H = boardBottom + (big ? 12 : 9);
    const openCenterY = topY + openH / 2;
    const X0 = xs[0], X1 = xs[5]; // fretboard boundary = outer strings (6 and 1); no extra board beyond them
    let s = "";

    // full 6-string board background
    s += `<rect x="${X0}" y="${boardTop}" width="${X1 - X0}" height="${rows * rowH}" rx="${big ? 8 : 5}" fill="#f6f0e4"/>`;
    // soft highlight behind the active strings (all 6 strings are active on a FULL position card)
    if (activeIdx.length < 6) {
      const pad = big ? 42 : 24;
      const bandX0 = Math.max(X0, xs[activeIdx[0]] - pad), bandX1 = Math.min(X1, xs[activeIdx[activeIdx.length - 1]] + pad);
      s += `<rect x="${bandX0}" y="${boardTop}" width="${bandX1 - bandX0}" height="${rows * rowH}" rx="${big ? 9 : 6}" fill="${bandLight}" opacity="0.72"/>`;
    }

    // fret lines across all six strings
    for (let r = 0; r <= rows; r++) {
      const y = boardTop + r * rowH;
      if (r === 0 && hasOpen) s += line(X0, y, X1, y, "#4a4036", big ? 5.4 : 3.6);
      else s += line(X0, y, X1, y, "#c7baa6", big ? 1.6 : 1.1);
    }
    // all six string lines: active strings darker, inactive strings lighter (orientation only)
    xs.forEach((x, i) => {
      if (activeSet.has(i)) s += line(x, topY - 2, x, boardBottom, "#8d8070", big ? 2.4 : 1.6);
      else s += line(x, topY - 2, x, boardBottom, "#c9bcaa", big ? 1.8 : 1.2);
    });
    // all six string labels; active labels colored & bold, inactive muted
    xs.forEach((x, i) => {
      const on = activeSet.has(i);
      const fs = big ? (on ? 24 : 21) : (on ? 10 : 9.4);
      s += `<text x="${x}" y="${big ? 23 : 13}" text-anchor="middle" font-size="${fs}" font-weight="${on ? 800 : 400}" font-family="${FONT_MONO}" fill="${on ? color : '#aa9d8c'}">${allLabels[i]}</text>`;
    });
    // fret numbers
    const fX = big ? 56 : 37;
    const openY = openCenterY + (big ? 8 : 3.8);
    if (hasOpen) {
      s += `<text x="${fX}" y="${openY}" text-anchor="middle" font-size="${big ? 24 : 10.5}" font-weight="${big ? 700 : 400}" font-family="${FONT_MONO}" fill="${big ? '#75695b' : '#8a7d6d'}">0</text>`;
    }
    for (let r = 0; r < rows; r++) {
      const f = minF + r;
      const y = boardTop + r * rowH + rowH / 2 + (big ? 8 : 3.8);
      const marked = [3,5,7,9,12,15,17,19,21,24].includes(f);
      s += `<text x="${fX}" y="${y}" text-anchor="middle" font-size="${big ? 24 : 10.5}" font-weight="${marked ? (big ? 800 : 700) : 400}" font-family="${FONT_MONO}" fill="${big ? (marked ? '#4f4438' : '#7d7163') : (marked ? '#5f5346' : '#9a8d7c')}">${f}</text>`;
    }
    // note dots only on the active strings
    card.notes.forEach((n, j) => {
      const col = stringOrder.indexOf(Number(n.string));
      const x = xs[col];
      const y = n.fret === 0 ? openCenterY : boardTop + (n.fret - minF) * rowH + rowH / 2;
      if (big) {
        const fs = n.pretty.length > 1 ? 22 : 25.5;
        s += `<circle cx="${x}" cy="${y}" r="26" fill="${color}" stroke="#fffdf8" stroke-width="2.2"/>`;
        s += `<text x="${x}" y="${y + 8.5}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#ffffff" font-family="${FONT_SANS}">${esc(n.pretty)}</text>`;
        s += `<text x="${x + 31}" y="${y + 8}" font-size="24" font-style="italic" font-weight="700" fill="#4f453b" font-family="${FONT_SERIF}">${esc(n.syl)}</text>`;
      } else {
        const fs = n.pretty.length > 1 ? 9.2 : 10.8;
        s += `<circle cx="${x}" cy="${y}" r="13.2" fill="${color}" stroke="#fffdf8" stroke-width="1.4"/>`;
        s += `<text x="${x}" y="${y + 3.5}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#ffffff" font-family="${FONT_SANS}">${esc(n.pretty)}</text>`;
        s += `<text x="${x + 18}" y="${y + 3.5}" font-size="10.6" font-style="italic" font-weight="700" fill="#5b5044" font-family="${FONT_SERIF}">${esc(n.syl)}</text>`;
      }
    });
    return { svg: s, W, H };
  }

  /* screen-reading version: same information, but much larger type/dots and far less whitespace.
     Used by practice-studio.html on phones/tablets; the printable card keeps its fixed 5:7 geometry. */
  function screenCardSVG(card, opts) {
    opts = opts || {};
    const W = 750;
    const m = card.mode, suitColor = card.suit, accent = m.accent;
    const uid = `scr_${card.key}_${m.name}_${card.kind}`.replace(/[^a-zA-Z0-9_]/g, "_");
    const gid = `lbg_${uid}`;
    const suitName = card.groupLabel;
    const tonicNotes = m.charIdx.map(k => card.notes[k].pretty).join(" / ");
    const refChord = pretty(card.tonic) + m.chord;
    const groupLabel = card.groupLabel;

    const brd = boardGroup(card, { big: true });
    const HEAD_H = 200; // board's own coordinates start here
    const boardBottom = HEAD_H + brd.H;
    const dashY = boardBottom + 22;
    const pillY = dashY + 22;
    const pillH = 58;
    const H = boardBottom + 300; // footer: pill + 4 text rows + bottom padding

    const corners = (() => {
      const harmonyLine = (h, y) => {
        const romanFs = h.roman.length >= 3 ? 29 : 33;
        const chordFs = h.chord.length >= 4 ? 20 : 24;
        return `<text x="0" y="${y}" text-anchor="middle" font-family="${FONT_SERIF}" fill="${suitColor}">` +
          `<tspan font-size="${romanFs}" font-weight="800">${esc(h.roman)}</tspan>` +
          `<tspan font-size="${chordFs}" font-weight="800" dx="3"> ${esc(h.chord)}</tspan></text>`;
      };
      let block = "";
      block += tx(0, 44, "大调", { size: 18, weight: 800, fill: MUTED, spacing: 1.8 });
      block += harmonyLine(m.major, 79);
      block += tx(0, 102, m.major.ext, { size: 21, weight: 700, fill: MUTED, spacing: .4 });
      block += tx(0, 132, "小调", { size: 18, weight: 800, fill: MUTED, spacing: 1.8 });
      block += harmonyLine(m.minor, 167);
      block += tx(0, 190, m.minor.ext, { size: 21, weight: 700, fill: MUTED, spacing: .4 });
      return `<g transform="translate(72,0)">${block}</g>`;
    })();

    const pillText = card.isFull ? "FULL 6→1 · 每弦 3 音 · 18 音" : card.movable.join(" · ");
    const meta1 = `特性音 ${m.char}（${tonicNotes}）· 参照 ${refChord}`;
    const meta2 = card.isFull ? "固定唱名与首调唱名均标在圆点旁" : `固定唱名 ${card.fixedSeq.join(" ")}`;
    const meta3 = `把位锚点 6 弦 ${card.anchorFret} 品起（食指）· ${groupLabel}`;
    const meta4 = card.isFull ? `${m.name.toUpperCase()} · FULL POSITION · 18 NOTES` : `${m.name.toUpperCase()} · LEFT-HAND MODE CARD`;

    const inner = `
  ${corners}
  ${tx(375, 50, `${opts.headerLabel || ("do = " + pretty(card.tonic))} · ${suitName}`, { size: 19.5, weight: 700, fill: MUTED, spacing: 1.6 })}
  <text x="375" y="113" text-anchor="middle" font-family="${FONT_SERIF}" font-size="58" font-weight="800" fill="${INK}"><tspan fill="${accent}">${esc(pretty(card.tonic))}</tspan> ${esc(m.name)}</text>
  ${tx(375, 149, `${m.zh} · ${m.deg.join(" ")}${card.isFull ? " · 全把位 18 音" : ""}`, { size: 22.5, weight: 700, fill: "#554b41" })}
  <g transform="translate(0,${HEAD_H})">${brd.svg}</g>
  <line x1="42" y1="${dashY}" x2="708" y2="${dashY}" stroke="${LINE}" stroke-width="2.4" stroke-dasharray="7 8"/>
  ${rect(54, pillY, 642, pillH, 29, card.bandLight, suitColor, 2.2, 'stroke-opacity="0.4"')}
  ${tx(375, pillY + 39, pillText, { size: card.isFull ? 26 : 27, weight: 800, fill: suitColor })}
  ${tx(375, pillY + pillH + 46, meta1, { size: 25.5, weight: 700, fill: INK })}
  ${tx(375, pillY + pillH + 84, meta2, { size: 23, weight: 600, fill: "#685d50" })}
  ${tx(375, pillY + pillH + 121, meta3, { size: 22.5, weight: 700, fill: "#685d50" })}
  ${tx(375, pillY + pillH + 153, meta4, { size: 16.5, weight: 700, fill: SOFT, spacing: 1.3 })}`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="width:100%;height:auto;display:block" role="img" aria-label="${esc(pretty(card.tonic) + " " + m.name + " " + groupLabel)}">
  <defs>
    <linearGradient id="${gid}" x1="0" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="#fffefb"/>
      <stop offset="0.62" stop-color="#fbf6ec"/>
      <stop offset="1" stop-color="#f2e9d9"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${gid})"/>
  <rect x="0" y="0" width="${W}" height="14" fill="${accent}"/>
  <rect x="0" y="14" width="${W}" height="4" fill="${accent}" opacity="0.35"/>
  <rect x="16" y="24" width="${W - 32}" height="${H - 40}" rx="28" fill="none" stroke="${accent}" stroke-opacity="0.42" stroke-width="2.8"/>
  ${inner}
</svg>`;
  }

  /* full card SVG */
  function cardSVG(card, opts) {
    opts = opts || {};
    if (opts.screen) return screenCardSVG(card, opts);
    const w = opts.width || CARD_W, h = opts.height || CARD_H;
    const m = card.mode, suitColor = card.suit, accent = m.accent;
    const uid = `${card.key}_${m.name}_${card.kind}_${w}`.replace(/[^a-zA-Z0-9_]/g, "_");
    const gid = `lbg_${uid}`;
    const suitLetter = card.code;
    const suitName = card.groupLabel;
    const tonicNotes = m.charIdx.map(k => card.notes[k].pretty).join(" / ");
    const refChord = pretty(card.tonic) + m.chord;
    const groupLabel = card.groupLabel;

    const brd = boardGroup(card);
    let scale = 680 / brd.W; // fit all 6 strings nicely across the card
    if (brd.H * scale > 452) scale = 452 / brd.H; // tall FULL-position boards shrink to fit
    const bw = brd.W * scale, bh = brd.H * scale;
    const bx = (CARD_W - bw) / 2;
    const by = 242 + (458 - bh) / 2; // center board in header→footer zone

    const corners = (() => {
      // corner: relative natural major / natural minor function + chord quality + 7/9 extension
      const harmonyLine = (h, y) => {
        const romanFs = h.roman.length >= 3 ? 23 : 26;
        const chordFs = h.chord.length >= 4 ? 14 : 15;
        return `<text x="0" y="${y}" text-anchor="middle" font-family="${FONT_SERIF}" fill="${suitColor}">` +
          `<tspan font-size="${romanFs}" font-weight="800">${esc(h.roman)}</tspan>` +
          `<tspan font-size="${chordFs}" font-weight="800" dx="2"> ${esc(h.chord)}</tspan></text>`;
      };
      let block = "";
      block += tx(0, 62, "大调", { size: 11.5, weight: 800, fill: MUTED, spacing: 1.6 });
      block += harmonyLine(m.major, 91);
      block += tx(0, 109, m.major.ext, { size: 12, weight: 700, fill: MUTED, spacing: .4 });
      block += tx(0, 136, "小调", { size: 11.5, weight: 800, fill: MUTED, spacing: 1.6 });
      block += harmonyLine(m.minor, 165);
      block += tx(0, 183, m.minor.ext, { size: 12, weight: 700, fill: MUTED, spacing: .4 });
      return `<g transform="translate(72,0)">${block}</g>`;
    })();

    const inner = `
  ${corners}
  ${tx(375, 108, `${opts.headerLabel || ("do = " + pretty(card.tonic))} · ${suitName}`, { size: 17, weight: 700, fill: MUTED, spacing: 1.8 })}
  <text x="375" y="168" text-anchor="middle" font-family="${FONT_SERIF}" font-size="52" font-weight="800" fill="${INK}"><tspan fill="${accent}">${esc(pretty(card.tonic))}</tspan> ${esc(m.name)}</text>
  ${tx(375, 204, `${m.zh} · ${m.deg.join(" ")}${card.isFull ? " · 全把位 18 音" : ""}`, { size: 20, weight: 700, fill: "#5b5044" })}
  <g transform="translate(${bx},${by}) scale(${scale})">${brd.svg}</g>
  <line x1="92" y1="724" x2="658" y2="724" stroke="${LINE}" stroke-width="2" stroke-dasharray="6 7"/>
  ${card.isFull ? `
  ${rect(88, 742, 574, 52, 26, card.bandLight, suitColor, 1.8, 'stroke-opacity="0.35"')}
  ${tx(375, 777, "FULL 6→1 · 每弦 3 音 · 18 音", { size: 22, weight: 800, fill: suitColor })}
  ${tx(375, 838, `特性音 ${m.char}（${tonicNotes}）· 参照 ${refChord}`, { size: 21, weight: 700, fill: INK })}
  ${tx(375, 874, "固定唱名与首调唱名均标在圆点旁", { size: 17.5, weight: 600, fill: MUTED })}
  ${tx(375, 912, `把位锚点 6 弦 ${card.anchorFret} 品起（食指）· ${groupLabel}`, { size: 17, weight: 700, fill: MUTED })}
  ${tx(375, 944, `${m.name.toUpperCase()} · FULL POSITION · 18 NOTES`, { size: 13.5, weight: 700, fill: SOFT, spacing: 1.2 })}` : `
  ${rect(88, 742, 574, 52, 26, card.bandLight, suitColor, 1.8, 'stroke-opacity="0.35"')}
  ${tx(375, 777, card.movable.join(" · "), { size: 21.5, weight: 800, fill: suitColor })}
  ${tx(375, 838, `特性音 ${m.char}（${tonicNotes}）· 参照 ${refChord}`, { size: 21, weight: 700, fill: INK })}
  ${tx(375, 874, `固定唱名 ${card.fixedSeq.join(" ")}`, { size: 17.5, weight: 600, fill: MUTED })}
  ${tx(375, 912, `把位锚点 6 弦 ${card.anchorFret} 品起（食指）· ${groupLabel}`, { size: 17, weight: 700, fill: MUTED })}
  ${tx(375, 944, `${m.name.toUpperCase()} · LEFT-HAND MODE CARD`, { size: 13.5, weight: 700, fill: SOFT, spacing: 1.4 })}`}`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CARD_W} ${CARD_H}" width="${w}" height="${h}">
  <defs>
    <linearGradient id="${gid}" x1="0" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="#fffefb"/>
      <stop offset="0.62" stop-color="#fbf6ec"/>
      <stop offset="1" stop-color="#f2e9d9"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="${CARD_W}" height="${CARD_H}" fill="url(#${gid})"/>
  <rect x="0" y="0" width="${CARD_W}" height="22" fill="${accent}"/>
  <rect x="0" y="22" width="${CARD_W}" height="5" fill="${accent}" opacity="0.35"/>
  <rect x="26" y="42" width="${CARD_W - 52}" height="${CARD_H - 68}" rx="34" fill="none" stroke="${accent}" stroke-opacity="0.38" stroke-width="2.6"/>
  <rect x="36" y="52" width="${CARD_W - 72}" height="${CARD_H - 88}" rx="27" fill="none" stroke="${LINE}" stroke-width="1.2"/>
  ${inner}
</svg>`;
  }

  /* compact fretboard-only SVG for embedding in the studio */
  function boardSVG(card, opts) {
    opts = opts || {};
    const brd = boardGroup(card);
    const w = opts.width || 600;
    const h = Math.round(w * brd.H / brd.W);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${brd.W} ${brd.H}" width="${w}" height="${h}" style="width:100%;height:auto;display:block">${brd.svg}</svg>`;
  }

  function validate() {
    const errs = [];
    for (const k of KEY_ORDER) {
      const cards = buildCards(k);
      if (cards.length !== 35) errs.push(`${k}: ${cards.length} cards`);
      const counts = {};
      for (const c of cards) {
        counts[c.mode.name] = (counts[c.mode.name] || 0) + 1;
        if (c.tonic !== k) errs.push(`${k} ${c.mode.name} ${c.kind}: tonic ${c.tonic} ≠ ${k}`);
        if (c.notes[0].note !== k) errs.push(`${k} ${c.mode.name} ${c.kind}: first note ${c.notes[0].note} ≠ ${k}`);
        if (c.frets.some(f => f < 0 || f > 24)) errs.push(`${k} ${c.mode.name} ${c.kind}: bad frets`);
        const expected = c.isFull ? 18 : 9;
        if (c.notes.length !== expected) errs.push(`${k} ${c.mode.name} ${c.kind}: expected ${expected} notes, got ${c.notes.length}`);
        if (c.notes[7].syl !== "do") errs.push(`${k} ${c.mode.name} ${c.kind}: octave note (index 7) not do`);
        // every string that carries notes must have exactly 3 of them
        const perString = {};
        c.notes.forEach(n => { perString[n.string] = (perString[n.string] || 0) + 1; });
        const wantStrings = c.isFull ? [6,5,4,3,2,1] : c.group.strings.filter((s, i, a) => a.indexOf(s) === i);
        for (const s of wantStrings) if (perString[s] !== 3) errs.push(`${k} ${c.mode.name} ${c.kind}: string ${s} has ${perString[s]} notes`);
        if (Object.keys(perString).length !== wantStrings.length) errs.push(`${k} ${c.mode.name} ${c.kind}: dot on inactive string`);
      }
      for (const m of MODES) if (counts[m.name] !== 5) errs.push(`${k} ${m.name}: count ${counts[m.name]}`);
    }
    // parallel tonic+mode lookup: every tonic × mode should return 5 cards, all rooted on the tonic
    for (const k of KEY_ORDER) {
      for (const m of MODES) {
        const cs = buildCardsForTonicMode(k, m.name);
        if (cs.length !== 5) errs.push(`tonic-mode ${k} ${m.name}: expected 5 cards, got ${cs.length}`);
        for (const c of cs) {
          if (c.tonic !== k) errs.push(`tonic-mode ${k} ${m.name} ${c.kind}: tonic ${c.tonic}`);
          if (c.notes[0].note !== k) errs.push(`tonic-mode ${k} ${m.name} ${c.kind}: first note ${c.notes[0].note}`);
        }
      }
    }
    return { ok: errs.length === 0, errs };
  }

  return { CARD_W, CARD_H, KEYS, KEY_ORDER, MODES, BRIGHT_ORDER, BRIGHT_NOTE, GROUPS, FULL_GROUP, KIND_ORDER, buildCards, buildCardsForTonicMode, sortCards, cardSVG, screenCardSVG, boardSVG, validate, pretty };
});
