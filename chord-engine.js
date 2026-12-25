/* Chord Progression Studio — chord-scale data + full-fretboard SVG renderer (browser & Node) */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ChordEngine = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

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
  const LETTERS = ["C","D","E","F","G","A","B"];
  const LETTER_PC = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };

  /* ---------------- scales ---------------- */
  // letters = letter offset from the root letter for each scale degree
  const SCALES = {
    ionian: {
      name: "Ionian", zh: "伊奥尼亚（自然大调）", group: "七个调式", bright: 1,
      intervals: [0,2,4,5,7,9,11],
      deg: ["1","2","3","4","5","6","7"],
      syl: ["do","re","mi","fa","sol","la","ti"],
      letters: [0,1,2,3,4,5,6],
      char: "♮7", charIdx: [6],
      hint: "自然大调；Imaj7 的基础音阶。4 音是避免音：经过可以，不要长停。"
    },
    dorian: {
      name: "Dorian", zh: "多里安", group: "七个调式", bright: 3,
      intervals: [0,2,3,5,7,9,10],
      deg: ["1","2","♭3","4","5","6","♭7"],
      syl: ["do","re","me","fa","sol","la","te"],
      letters: [0,1,2,3,4,5,6],
      char: "♮6", charIdx: [5],
      hint: "小调但带还原 6 级；m7 和弦的首选（例：Dm7 → D Dorian）。"
    },
    phrygian: {
      name: "Phrygian", zh: "弗里几亚", group: "七个调式", bright: 5,
      intervals: [0,1,3,5,7,8,10],
      deg: ["1","♭2","♭3","4","5","♭6","♭7"],
      syl: ["do","ra","me","fa","sol","le","te"],
      letters: [0,1,2,3,4,5,6],
      char: "♭2", charIdx: [1],
      hint: "带 ♭2 的暗色彩，m7 可以用；注意和声背景是否合适。"
    },
    lydian: {
      name: "Lydian", zh: "利底亚", group: "七个调式", bright: 0,
      intervals: [0,2,4,6,7,9,11],
      deg: ["1","2","3","♯4","5","6","7"],
      syl: ["do","re","mi","fi","sol","la","ti"],
      letters: [0,1,2,3,4,5,6],
      char: "♯4", charIdx: [3],
      hint: "Ionian 升 4 级（♯11）：Imaj7 / IVmaj7 的明亮选择，没有避免音。"
    },
    mixolydian: {
      name: "Mixolydian", zh: "混合利底亚", group: "七个调式", bright: 2,
      intervals: [0,2,4,5,7,9,10],
      deg: ["1","2","3","4","5","6","♭7"],
      syl: ["do","re","mi","fa","sol","la","te"],
      letters: [0,1,2,3,4,5,6],
      char: "♭7", charIdx: [6],
      hint: "大调降 7 级；属七 G7 的基础音阶。4 音（C over G7）不要长停。"
    },
    aeolian: {
      name: "Aeolian", zh: "伊奥利亚（自然小调）", group: "七个调式", bright: 4,
      intervals: [0,2,3,5,7,8,10],
      deg: ["1","2","♭3","4","5","♭6","♭7"],
      syl: ["do","re","me","fa","sol","le","te"],
      letters: [0,1,2,3,4,5,6],
      char: "♭6", charIdx: [5],
      hint: "自然小调；小调主和弦（Cm7）与 vi m7 的常用音阶。"
    },
    locrian: {
      name: "Locrian", zh: "洛克里亚", group: "七个调式", bright: 6,
      intervals: [0,1,3,5,6,8,10],
      deg: ["1","♭2","♭3","4","♭5","♭6","♭7"],
      syl: ["do","ra","me","fa","se","le","te"],
      letters: [0,1,2,3,4,5,6],
      char: "♭2 / ♭5", charIdx: [1,4],
      hint: "半减七和弦（m7♭5）对应的调式：♭5 是它的特征。"
    },
    lydianDominant: {
      name: "Lydian Dominant", zh: "利底亚属（7♯11）", group: "属七色彩",
      intervals: [0,2,4,6,7,9,10],
      deg: ["1","2","3","♯4","5","6","♭7"],
      syl: ["do","re","mi","fi","sol","la","te"],
      letters: [0,1,2,3,4,5,6],
      char: "♯4", charIdx: [3],
      hint: "Mixolydian 升 4 级：属七的明亮选择，适合 7♯11 或不想立刻解决的属七。"
    },
    altered: {
      name: "Altered", zh: "变化音阶（7alt）", group: "属七色彩",
      intervals: [0,1,3,4,6,8,10],
      deg: ["1","♭9","♯9","3","♭5/♯11","♭13","♭7"],
      syl: ["do","ra","me","mi","fi","le","te"],
      letters: [0,1,2,2,4,5,6],
      char: "♭9 / ♯9 / ♭13", charIdx: [1,2,5],
      hint: "旋律小调第 7 模式：属七上带 ♭9、♯9、♭5、♭13，解决到小调时张力最强。"
    },
    halfWhole: {
      name: "Half-Whole Diminished", zh: "半全减音阶（7♭9）", group: "属七色彩",
      intervals: [0,1,3,4,6,7,9,10],
      deg: ["1","♭9","♯9","3","♯11","5","13","♭7"],
      syl: ["do","ra","me","mi","fi","sol","la","te"],
      letters: [0,1,2,2,3,4,5,6],
      char: "♭9 / ♯9 / 13", charIdx: [1,2,6],
      hint: "半音—全音交替的对称音阶：属七♭9 的常用色彩，保留自然 5 与 13。"
    },
    phrygianDominant: {
      name: "Phrygian Dominant", zh: "弗里几亚属（属七♭9→小调）", group: "属七色彩",
      intervals: [0,1,4,5,7,8,10],
      deg: ["1","♭2","3","4","5","♭6","♭7"],
      syl: ["do","ra","mi","fa","sol","le","te"],
      letters: [0,1,2,3,4,5,6],
      char: "♭2 / ♭6", charIdx: [1,5],
      hint: "和声小调第 5 模式：G7♭9 解决到 Cm 最直接的选择之一（G Ab B C D Eb F）。"
    },
    locrianNat2: {
      name: "Locrian ♮2", zh: "洛克里亚还原 2 级", group: "半减七色彩",
      intervals: [0,2,3,5,6,8,10],
      deg: ["1","2","♭3","4","♭5","♭6","♭7"],
      syl: ["do","re","me","fa","se","le","te"],
      letters: [0,1,2,3,4,5,6],
      char: "♮2", charIdx: [1],
      hint: "Locrian 的 2 级还原（♮9）：半减七更开放、现代的色彩。"
    }
  };

  const SEVEN_MODES = ["lydian","ionian","mixolydian","dorian","aeolian","phrygian","locrian"];
  const SCALE_ORDER = ["ionian","dorian","phrygian","lydian","mixolydian","aeolian","locrian","lydianDominant","altered","halfWhole","phrygianDominant","locrianNat2"];

  /* ---------------- chord qualities ---------------- */
  const QUALITIES = {
    maj7: {
      suffix: "maj7", tones: [0,4,7,11], guide: [4,11], guideLabels: ["3","7"],
      allowed: ["ionian","lydian"], defaultScale: "ionian"
    },
    m7: {
      suffix: "m7", tones: [0,3,7,10], guide: [3,10], guideLabels: ["♭3","♭7"],
      allowed: ["dorian","aeolian","phrygian"], defaultScale: "dorian"
    },
    dom7: {
      suffix: "7", tones: [0,4,7,10], guide: [4,10], guideLabels: ["3","♭7"],
      allowed: ["mixolydian","lydianDominant","altered","halfWhole"], defaultScale: "mixolydian"
    },
    m7b5: {
      suffix: "m7♭5", tones: [0,3,6,10], guide: [3,10], guideLabels: ["♭3","♭7"],
      allowed: ["locrian","locrianNat2"], defaultScale: "locrian"
    },
    dom7b9: {
      suffix: "7♭9", tones: [0,4,7,10], extraTones: [1], guide: [4,10], guideLabels: ["3","♭7"],
      allowed: ["phrygianDominant","altered","halfWhole"], defaultScale: "phrygianDominant"
    }
  };

  /* ---------------- progressions ---------------- */
  // deg = 0-based degree of the key's major scale for the chord root; scale = recommended chord-scale
  const PROGRESSIONS = [
    {
      id: "I-IV-V-I", category: "基础班衔接", level: 1, name: "I–IV–V–I（入门）", shortName: "I–IV–V–I",
      desc: "最基础的大调进行：主 → 下属 → 属 → 主。先听熟每个和弦的“家”在哪里。",
      bars: [
        { roman: "Imaj7",   deg: 0, quality: "maj7", scale: "ionian" },
        { roman: "IVmaj7",  deg: 3, quality: "maj7", scale: "lydian" },
        { roman: "V7",      deg: 4, quality: "dom7", scale: "mixolydian" },
        { roman: "Imaj7",   deg: 0, quality: "maj7", scale: "ionian" }
      ]
    },
    {
      id: "ii-V-I", category: "进阶班核心", level: 2, name: "大调 ii–V–I", shortName: "ii–V–I",
      desc: "爵士最核心的进行：Dm7 → G7 → Cmaj7。默认 Dorian → Mixolydian → Ionian；三个调式共用同一组音，但主音和目标音不同。",
      bars: [
        { roman: "ii7",     deg: 1, quality: "m7",   scale: "dorian" },
        { roman: "V7",      deg: 4, quality: "dom7", scale: "mixolydian" },
        { roman: "Imaj7",   deg: 0, quality: "maj7", scale: "ionian" },
        { roman: "Imaj7",   deg: 0, quality: "maj7", scale: "ionian" }
      ]
    },
    {
      id: "minor-ii-V-i", category: "进阶班核心", level: 3, name: "小调 ii–V–i", shortName: "iiø–V7♭9–im7",
      desc: "小调版本：Dm7♭5 → G7♭9 → Cm7。半减七 → 属七♭9 → 小调主和弦；G7♭9 也可以换成 Altered 或 Half-Whole。",
      bars: [
        { roman: "iiø7",    deg: 1, quality: "m7b5",  scale: "locrian" },
        { roman: "V7♭9",    deg: 4, quality: "dom7b9", scale: "phrygianDominant" },
        { roman: "im7",     deg: 0, quality: "m7",    scale: "aeolian" },
        { roman: "im7",     deg: 0, quality: "m7",    scale: "aeolian" }
      ]
    },
    {
      id: "turnaround-I-vi-ii-V", category: "进阶班核心", level: 2, name: "Turnaround：I–vi–ii–V", shortName: "I–vi–ii–V",
      desc: "四小节回转：Cmaj7 → Am7 → Dm7 → G7，然后回到开头。默认 Ionian → Aeolian → Dorian → Mixolydian。",
      bars: [
        { roman: "Imaj7",   deg: 0, quality: "maj7", scale: "ionian" },
        { roman: "vim7",    deg: 5, quality: "m7",   scale: "aeolian" },
        { roman: "iim7",    deg: 1, quality: "m7",   scale: "dorian" },
        { roman: "V7",      deg: 4, quality: "dom7", scale: "mixolydian" }
      ]
    },
    {
      id: "I-vi-IV-V", category: "基础班衔接", level: 2, name: "50 年代进行：I–vi–IV–V", shortName: "I–vi–IV–V",
      desc: "老歌/流行常见的四小节循环：Cmaj7 → Am7 → Fmaj7 → G7。Fmaj7 默认 Lydian（♯11 色彩），也可改成 Ionian。",
      bars: [
        { roman: "Imaj7",   deg: 0, quality: "maj7", scale: "ionian" },
        { roman: "vim7",    deg: 5, quality: "m7",   scale: "aeolian" },
        { roman: "IVmaj7",  deg: 3, quality: "maj7", scale: "lydian" },
        { roman: "V7",      deg: 4, quality: "dom7", scale: "mixolydian" }
      ]
    },
    {
      id: "I-V-vi-IV", category: "基础班衔接", level: 2, name: "流行进行：I–V–vi–IV", shortName: "I–V–vi–IV",
      desc: "流行歌最常见的四和弦：Cmaj7 → G7 → Am7 → Fmaj7。注意 V7 是属七，不是 G 大三和弦。",
      bars: [
        { roman: "Imaj7",   deg: 0, quality: "maj7", scale: "ionian" },
        { roman: "V7",      deg: 4, quality: "dom7", scale: "mixolydian" },
        { roman: "vim7",    deg: 5, quality: "m7",   scale: "aeolian" },
        { roman: "IVmaj7",  deg: 3, quality: "maj7", scale: "lydian" }
      ]
    },
    {
      id: "ii-V-I-vi", category: "进阶班核心", level: 3, name: "ii–V–I–vi", shortName: "ii–V–I–vi",
      desc: "ii–V–I 之后不落在主和弦停留，而是走到 vi m7 再循环：Dm7 → G7 → Cmaj7 → Am7。",
      bars: [
        { roman: "iim7",    deg: 1, quality: "m7",   scale: "dorian" },
        { roman: "V7",      deg: 4, quality: "dom7", scale: "mixolydian" },
        { roman: "Imaj7",   deg: 0, quality: "maj7", scale: "ionian" },
        { roman: "vim7",    deg: 5, quality: "m7",   scale: "aeolian" }
      ]
    },
    {
      id: "dorian-vamp", category: "调式色彩", level: 2, name: "Dorian 调式循环：iim7–V7", shortName: "Dm7–G7 vamp",
      desc: "两小节一循环：Dm7（D Dorian）→ G7（G Mixolydian）。两组音列相同（C 大调），适合体会“换主音/换目标音”而不是换音阶。",
      bars: [
        { roman: "iim7",    deg: 1, quality: "m7",   scale: "dorian" },
        { roman: "V7",      deg: 4, quality: "dom7", scale: "mixolydian" },
        { roman: "iim7",    deg: 1, quality: "m7",   scale: "dorian" },
        { roman: "V7",      deg: 4, quality: "dom7", scale: "mixolydian" }
      ]
    },
    {
      id: "blues-12", category: "布鲁斯", level: 3, name: "12 小节布鲁斯（属七）", shortName: "12-bar blues",
      desc: "I7 × 4 → IV7 × 2 → I7 × 2 → V7 → IV7 → I7 → V7。每个和弦都是属七，默认 Mixolydian；也可以把和弦音（3、♭7）当目标音。",
      bars: [
        { roman: "I7",  deg: 0, quality: "dom7", scale: "mixolydian" },
        { roman: "I7",  deg: 0, quality: "dom7", scale: "mixolydian" },
        { roman: "I7",  deg: 0, quality: "dom7", scale: "mixolydian" },
        { roman: "I7",  deg: 0, quality: "dom7", scale: "mixolydian" },
        { roman: "IV7", deg: 3, quality: "dom7", scale: "mixolydian" },
        { roman: "IV7", deg: 3, quality: "dom7", scale: "mixolydian" },
        { roman: "I7",  deg: 0, quality: "dom7", scale: "mixolydian" },
        { roman: "I7",  deg: 0, quality: "dom7", scale: "mixolydian" },
        { roman: "V7",  deg: 4, quality: "dom7", scale: "mixolydian" },
        { roman: "IV7", deg: 3, quality: "dom7", scale: "mixolydian" },
        { roman: "I7",  deg: 0, quality: "dom7", scale: "mixolydian" },
        { roman: "V7",  deg: 4, quality: "dom7", scale: "mixolydian" }
      ]
    }
  ];

  /* ---------------- helpers ---------------- */
  function pretty(name) { return String(name).replace(/b/g, "♭").replace(/#/g, "♯"); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  }
  function pcOf(name) {
    const base = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };
    let v = base[name[0]];
    for (let i = 1; i < name.length; i++) { if (name[i] === "#") v++; else if (name[i] === "b") v--; }
    return ((v % 12) + 12) % 12;
  }
  function accidentalStr(acc) {
    if (acc === 0) return "";
    if (acc > 0) return "#".repeat(acc);
    return "b".repeat(-acc);
  }
  function spellNote(rootName, letterOffset, targetPc) {
    const rootLetterIdx = LETTERS.indexOf(rootName[0]);
    const letterIdx = (rootLetterIdx + letterOffset) % 7;
    const letter = LETTERS[letterIdx];
    const natPc = LETTER_PC[letter];
    let diff = ((targetPc - natPc) % 12 + 12) % 12;
    if (diff > 6) diff -= 12; // -5..6; musically normally -2..2
    return letter + accidentalStr(diff);
  }

  function scaleListForQuality(quality) {
    const q = QUALITIES[quality];
    return q ? q.allowed.slice() : [];
  }

  function buildBars(keyName, progId, overrides) {
    const names = KEYS[keyName];
    const prog = PROGRESSIONS.find(p => p.id === progId) || PROGRESSIONS[0];
    overrides = overrides || {};

    return prog.bars.map((def, i) => {
      const q = QUALITIES[def.quality];
      const rootName = names[def.deg];
      const rootPc = pcOf(rootName);
      const rootLetterIdx = LETTERS.indexOf(rootName[0]);
      const chordSymbol = pretty(rootName) + q.suffix;
      let scaleId = overrides[i] || def.scale || q.defaultScale;
      if (!q.allowed.includes(scaleId)) scaleId = q.defaultScale;
      const scale = SCALES[scaleId];

      const notes = scale.intervals.map((iv, k) => {
        const pc = (rootPc + iv) % 12;
        const name = spellNote(rootName, scale.letters[k], pc);
        return {
          interval: iv, pc,
          name, pretty: pretty(name),
          deg: scale.deg[k], syl: scale.syl[k]
        };
      });
      const pcMap = new Map();
      notes.forEach(n => pcMap.set(n.pc, n));

      const chordIntervals = q.tones.concat(q.extraTones || []);
      const chordPcs = new Set(chordIntervals.map(iv => (rootPc + iv) % 12));
      const guideIntervals = new Set(q.guide);
      const guideNotes = q.guide.map((g, gi) => {
        const n = notes.find(x => x.interval === g);
        return n ? { label: q.guideLabels[gi], note: n } : null;
      }).filter(Boolean);
      const charNotes = (scale.charIdx || []).map(k => notes[k]).filter(Boolean);

      return {
        index: i, roman: def.roman, deg: def.deg,
        rootName, rootPc, rootPretty: pretty(rootName),
        quality: def.quality, qualityDef: q,
        chordSymbol, scaleId, scale,
        recommendedScaleId: def.scale || q.defaultScale,
        notes, pcMap,
        chordIntervals, chordPcs, guideIntervals, guideNotes, charNotes,
        allowedScales: q.allowed
      };
    });
  }

  /* ---------------- fretboard SVG (0–11 frets, 6 strings, high e on top) ---------------- */
  const FB_W = 900, FB_H = 308;
  const FB_LEFT = 62, FB_COL_W = 68, FB_TOP = 50, FB_ROW_H = 42; // string 1 row at y=50
  const OPEN_MIDI = [64, 59, 55, 50, 45, 40]; // strings 1..6
  const STRING_LABELS = ["1 e", "2 B", "3 G", "4 D", "5 A", "6 E"];

  function fretXY(stringIdx, fret) {
    // stringIdx: 0 = string 1 (top) .. 5 = string 6 (bottom); fret 0 = open column, 1..11
    const col = fret; // 0 = open, 1..11 = fret 1..11
    return { x: FB_LEFT + FB_COL_W * (col + 0.5), y: FB_TOP + FB_ROW_H * stringIdx };
  }

  function fretboardSVG(bar, opts) {
    opts = opts || {};
    const big = !!opts.big;
    const w = opts.width || FB_W, h = opts.height || FB_H;
    const x0 = FB_LEFT, x1 = FB_LEFT + FB_COL_W * 12;
    const yTop = FB_TOP, yBottom = FB_TOP + FB_ROW_H * 5; // board boundary = strings 1 and 6
    const nutX = x0 + FB_COL_W;

    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${FB_W} ${FB_H}" width="${w}" height="${h}" role="img" aria-label="${esc(bar.chordSymbol + ' ' + bar.scale.name + ' fretboard')}">`;

    // board background + nut/open area
    s += `<rect x="${x0}" y="${yTop}" width="${x1 - x0}" height="${yBottom - yTop}" rx="14" fill="#faf5ec"/>`;
    s += `<rect x="${x0}" y="${yTop}" width="${nutX - x0}" height="${yBottom - yTop}" rx="14" fill="#f1e8d9"/>`;
    s += `<rect x="${x0}" y="${yTop}" width="${nutX - x0 - 12}" height="${yBottom - yTop}" fill="#f1e8d9"/>`;

    // inlay dots at 3,5,7,9 (between strings 3 and 4)
    const inlayY = FB_TOP + FB_ROW_H * 2 + FB_ROW_H / 2;
    for (const f of [3, 5, 7, 9]) {
      const x = FB_LEFT + FB_COL_W * (f + 0.5);
      s += `<circle cx="${x}" cy="${inlayY}" r="5" fill="#d6c9b5" opacity="0.75"/>`;
    }

    // fret wires (right boundary at x1, wires after each fret 1..10)
    for (let f = 1; f <= 11; f++) {
      const x = x0 + FB_COL_W * (f + 1);
      if (x > x1 + 0.1) break;
      if (f === 11) break; // right edge drawn separately
      s += `<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBottom}" stroke="#cdbfab" stroke-width="2"/>`;
    }
    s += `<line x1="${x1}" y1="${yTop}" x2="${x1}" y2="${yBottom}" stroke="#cdbfab" stroke-width="2"/>`;
    // nut
    s += `<line x1="${nutX}" y1="${yTop}" x2="${nutX}" y2="${yBottom}" stroke="#4a4036" stroke-width="5" stroke-linecap="round"/>`;

    // strings
    for (let si = 0; si < 6; si++) {
      const y = FB_TOP + FB_ROW_H * si;
      s += `<line x1="${x0 + 6}" y1="${y}" x2="${x1 - 4}" y2="${y}" stroke="#8b7e6e" stroke-width="${(1.15 + si * 0.2).toFixed(2)}"/>`;
      s += `<text x="8" y="${y + 5}" font-size="13" font-family="'SF Mono', Menlo, Consolas, monospace" fill="#6e6255">${STRING_LABELS[si]}</text>`;
    }

    // fret numbers 1..11 (and 0 under open)
    s += `<text x="${x0 + FB_COL_W * 0.5}" y="${yBottom + 24}" text-anchor="middle" font-size="13" font-family="'SF Mono', Menlo, Consolas, monospace" fill="#948776">0</text>`;
    for (let f = 1; f <= 11; f++) {
      const x = FB_LEFT + FB_COL_W * (f + 0.5);
      const marked = [3,5,7,9].includes(f);
      s += `<text x="${x}" y="${yBottom + 24}" text-anchor="middle" font-size="13" font-weight="${marked ? 700 : 400}" font-family="'SF Mono', Menlo, Consolas, monospace" fill="${marked ? '#6b5e50' : '#9a8d7c'}">${f}</text>`;
    }

    // dots: iterate strings & frets 0..11
    const dr = big ? 1.6 : 0;
    const marker = (n) => {
      if (n.interval === 0) return { fill: "#1f6a56", stroke: "#fffdf8", text: "#ffffff", r: 17.2 + dr, cls: "root" };
      if (bar.guideIntervals.has(n.interval)) return { fill: "#c2410c", stroke: "#fffdf8", text: "#ffffff", r: 16.6 + dr, cls: "guide" };
      if (bar.chordPcs.has(n.pc)) return { fill: "#2f6fb0", stroke: "#fffdf8", text: "#ffffff", r: 15.8 + dr, cls: "tone" };
      return { fill: "#fffdf8", stroke: "#c9bca8", text: "#2a2622", r: 14.8 + dr, cls: "scale" };
    };

    for (let si = 0; si < 6; si++) {
      for (let fret = 0; fret <= 11; fret++) {
        const pc = (OPEN_MIDI[si] + fret) % 12;
        const n = bar.pcMap.get(pc);
        if (!n) continue;
        const { x, y } = fretXY(si, fret);
        const m = marker(n);
        const isScale = m.cls === "scale";
        const nameFs = (n.pretty.length > 1 ? 10.2 : 12.2) + (big ? 1.9 : 0);
        const sylFs = (big ? 10.6 : 9.2);
        s += `<g class="fb-dot fb-${m.cls}" data-note="${esc(n.name)}" data-deg="${esc(n.deg)}">`;
        s += `<circle cx="${x}" cy="${y}" r="${m.r}" fill="${m.fill}" stroke="${m.stroke}" stroke-width="${isScale ? 1.6 : 1.8}"/>`;
        s += `<text x="${x}" y="${y - (big ? 2.4 : 2)}" text-anchor="middle" font-size="${nameFs}" font-weight="800" fill="${m.text}" font-family="'PingFang SC', 'Helvetica Neue', Arial, sans-serif">${esc(n.pretty)}</text>`;
        s += `<text x="${x}" y="${y + (big ? 10.8 : 9.5)}" text-anchor="middle" font-size="${sylFs}" font-style="italic" font-weight="700" fill="${isScale ? '#7c6f60' : '#fffdf8'}" font-family="Georgia, serif">${esc(n.syl)}</text>`;
        s += `</g>`;
      }
    }

    s += `</svg>`;
    return s;
  }

  /* vertical fretboard for phones / narrow panels: strings 6→1 left→right, frets 0→11 top→bottom */
  const FBV_W = 380, FBV_H = 448;
  function fretboardVerticalSVG(bar, opts) {
    opts = opts || {};
    const big = !!opts.big;
    const w = opts.width || FBV_W, h = opts.height || FBV_H;
    const x0 = 30, colW = 57;
    const bL = x0 + colW * 0.5, bR = x0 + colW * 5.5; // board boundary = strings 6 and 1
    const topY = 24, nutY = 54, rowH = 34, openY = 39;
    const yBottom = nutY + 11 * rowH; // 428
    const strings = [6,5,4,3,2,1];
    const labels = ["6 E","5 A","4 D","3 G","2 B","1 e"];
    const opens = [40,45,50,55,59,64];

    const dr = big ? 1.7 : 0;
    const marker = (n) => {
      if (n.interval === 0) return { fill: "#1f6a56", stroke: "#fffdf8", text: "#ffffff", r: 14.2 + dr, cls: "root" };
      if (bar.guideIntervals.has(n.interval)) return { fill: "#c2410c", stroke: "#fffdf8", text: "#ffffff", r: 13.6 + dr, cls: "guide" };
      if (bar.chordPcs.has(n.pc)) return { fill: "#2f6fb0", stroke: "#fffdf8", text: "#ffffff", r: 13.0 + dr, cls: "tone" };
      return { fill: "#fffdf8", stroke: "#c9bca8", text: "#2a2622", r: 12.2 + dr, cls: "scale" };
    };

    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${FBV_W} ${FBV_H}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(bar.chordSymbol + ' ' + bar.scale.name + ' vertical fretboard')}">`;
    s += `<rect x="${bL}" y="${topY}" width="${bR - bL}" height="${yBottom - topY}" rx="8" fill="#faf5ec"/>`;
    s += `<rect x="${bL}" y="${topY}" width="${bR - bL}" height="${nutY - topY}" rx="8" fill="#f1e8d9"/>`;
    s += `<rect x="${bL}" y="${nutY - 12}" width="${bR - bL}" height="12" fill="#f1e8d9"/>`;

    // fret wires (nut is thick; rows for frets 1..11)
    for (let f = 1; f <= 10; f++) {
      const y = nutY + rowH * f;
      s += `<line x1="${bL}" y1="${y}" x2="${bR}" y2="${y}" stroke="#cdbfab" stroke-width="1.8"/>`;
    }
    s += `<line x1="${bL}" y1="${yBottom}" x2="${bR}" y2="${yBottom}" stroke="#cdbfab" stroke-width="1.8"/>`;
    s += `<line x1="${bL}" y1="${nutY}" x2="${bR}" y2="${nutY}" stroke="#4a4036" stroke-width="4.4" stroke-linecap="round"/>`;

    // strings
    for (let c = 0; c < 6; c++) {
      const x = x0 + colW * (c + 0.5);
      s += `<line x1="${x}" y1="${topY + 2}" x2="${x}" y2="${yBottom}" stroke="#8b7e6e" stroke-width="${(1.35 - c * 0.08).toFixed(2)}"/>`;
      s += `<text x="${x}" y="16" text-anchor="middle" font-size="10.5" font-family="'SF Mono', Menlo, Consolas, monospace" fill="#6e6255">${labels[c]}</text>`;
    }

    // fret numbers on the left
    s += `<text x="14" y="${openY + 3.5}" text-anchor="middle" font-size="10.5" font-family="'SF Mono', Menlo, Consolas, monospace" fill="#8a7d6d">0</text>`;
    for (let f = 1; f <= 11; f++) {
      const y = nutY + rowH * (f - 0.5) + 3.5;
      const marked = [3,5,7,9].includes(f);
      s += `<text x="14" y="${y}" text-anchor="middle" font-size="10.5" font-weight="${marked ? 700 : 400}" font-family="'SF Mono', Menlo, Consolas, monospace" fill="${marked ? '#6b5e50' : '#9a8d7c'}">${f}</text>`;
    }

    // dots
    for (let c = 0; c < 6; c++) {
      const x = x0 + colW * (c + 0.5);
      for (let fret = 0; fret <= 11; fret++) {
        const pc = (opens[c] + fret) % 12;
        const n = bar.pcMap.get(pc);
        if (!n) continue;
        const y = fret === 0 ? openY : nutY + rowH * (fret - 0.5);
        const m = marker(n);
        const isScale = m.cls === "scale";
        const nameFs = (n.pretty.length > 1 ? 9.0 : 10.8) + (big ? 2.6 : 0);
        const sylFs = (big ? 10.6 : 8.2);
        s += `<g class="fb-dot fb-${m.cls}" data-note="${esc(n.name)}" data-deg="${esc(n.deg)}">`;
        s += `<circle cx="${x}" cy="${y}" r="${m.r}" fill="${m.fill}" stroke="${m.stroke}" stroke-width="${isScale ? 1.4 : 1.6}"/>`;
        s += `<text x="${x}" y="${y - (big ? 2.2 : 1.6)}" text-anchor="middle" font-size="${nameFs}" font-weight="800" fill="${m.text}" font-family="'PingFang SC', 'Helvetica Neue', Arial, sans-serif">${esc(n.pretty)}</text>`;
        s += `<text x="${x}" y="${y + (big ? 10.8 : 8.4)}" text-anchor="middle" font-size="${sylFs}" font-style="italic" font-weight="700" fill="${isScale ? '#7c6f60' : '#fffdf8'}" font-family="Georgia, serif">${esc(n.syl)}</text>`;
        s += `</g>`;
      }
    }
    return s + `</svg>`;
  }

  /* chord MIDI notes for audio (root in C3..B3 register) */
  function chordAudioNotes(bar) {
    const rootMidi = 48 + (bar.rootPc % 12);
    const q = bar.qualityDef;
    const upper = q.tones.map(iv => rootMidi + iv); // root, 3rd, 5th, 7th
    return { bass: rootMidi - 12, upper };
  }

  function validate() {
    const errs = [];
    for (const k of KEY_ORDER) {
      for (const p of PROGRESSIONS) {
        const bars = buildBars(k, p.id);
        for (const b of bars) {
          if (!b.scale) errs.push(`${k} ${p.id} bar${b.index}: no scale`);
          // every chord tone & guide must exist in the scale
          for (const iv of b.chordIntervals) {
            const pc = (b.rootPc + iv) % 12;
            if (!b.pcMap.has(pc)) errs.push(`${k} ${p.id} bar${b.index} ${b.chordSymbol}: chord tone interval ${iv} missing from ${b.scaleId}`);
          }
          for (const g of b.qualityDef.guide) {
            const n = b.notes.find(x => x.interval === g);
            if (!n) errs.push(`${k} ${p.id} bar${b.index} ${b.chordSymbol}: guide tone ${g} missing from ${b.scaleId}`);
          }
          if (b.notes.some(n => !n.name || /undefined/.test(n.name))) errs.push(`${k} ${p.id} bar${b.index}: bad note spelling`);
        }
      }
    }
    return { ok: errs.length === 0, errs: errs.slice(0, 20), totalBars: PROGRESSIONS.reduce((a,p)=>a+p.bars.length,0) };
  }

  return {
    KEYS, KEY_ORDER, SCALES, SCALE_ORDER, SEVEN_MODES, QUALITIES, PROGRESSIONS,
    pretty, pcOf, buildBars, scaleListForQuality, fretboardSVG, fretboardVerticalSVG, chordAudioNotes,
    validate, FB_W, FB_H, FBV_W, FBV_H
  };
});
