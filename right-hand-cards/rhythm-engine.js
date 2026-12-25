/* Right-Hand Rhythm Cards — deck data + SVG renderer (works in browser & Node) */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.RhythmCards = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const CARD_W = 750, CARD_H = 1050; // 5:7 = 2.5in x 3.5in

  const SUITS = {
    spades:   { sym: "♠", cn: "八分",     en: "Straight 8ths", label: "八分直拍", color: "#2f6f5e", light: "#e4f0ea" },
    hearts:   { sym: "♥", cn: "十六分",   en: "16ths",         label: "十六分",   color: "#c0392b", light: "#fbe8e4" },
    diamonds: { sym: "♦", cn: "三连音",   en: "Triplets",      label: "三连音",   color: "#b7791f", light: "#f9efda" },
    clubs:    { sym: "♣", cn: "混合",     en: "Mixed",         label: "混合拍型", color: "#3b5bd5", light: "#e8ecfb" },
    jokerBlack: { sym: "★", cn: "JOKER",  en: "Rest Bar",      label: "空拍",     color: "#2a2622", light: "#ece6dc" },
    jokerRed:   { sym: "★", cn: "JOKER",  en: "Free Bar",      label: "自由",     color: "#c0392b", light: "#fbe8e4" },
    layouts:    { sym: "◆", cn: "布局",   en: "Layout",        label: "节拍布局", color: "#3e4c5e", light: "#edf0f4" }
  };

  /*
    Beat encoding: one string per quarter-note beat.
      length 1 : quarter         "X" = note, "." = quarter rest
      length 2 : two 8ths        "XX" "X." ".X" ".."
      length 3 : three triplet 8ths  "XXX" "X.." ...
      length 4 : four 16ths      "XXXX" "X.X." ...
    A bar is 4 beat strings.
  */
  const RAW = {
    spades: [
      { rank: "A",  name: "连续八分",     beats: ["XX","XX","XX","XX"] },
      { rank: "2",  name: "八分收尾",     beats: ["XX","XX","XX","X."] },
      { rank: "3",  name: "末拍反拍",     beats: ["XX","XX","XX",".X"] },
      { rank: "4",  name: "第三拍后半空", beats: ["XX","XX","X.","XX"] },
      { rank: "5",  name: "正拍八分",     beats: ["X.","X.","X.","X."] },
      { rank: "6",  name: "反拍八分",     beats: [".X",".X",".X",".X"] },
      { rank: "7",  name: "八分切分一",   beats: ["XX",".X","XX",".X"] },
      { rank: "8",  name: "八分切分二",   beats: ["XX","X.","XX","X."] },
      { rank: "9",  name: "八分切分三",   beats: ["X.","XX",".X","XX"] },
      { rank: "10", name: "两拍一句",     beats: ["XX","..","XX",".."] },
      { rank: "J",  name: "跨拍切分",     beats: ["X.",".X","X.",".X"] },
      { rank: "Q",  name: "3+3+2（八分）", beats: ["X.",".X","..","X."] },
      { rank: "K",  name: "繁忙八分切分", beats: ["XX",".X","X.",".X"] }
    ],
    hearts: [
      { rank: "A",  name: "连续十六分",   beats: ["XXXX","XXXX","XXXX","XXXX"] },
      { rank: "2",  name: "末拍长停",     beats: ["XXXX","XXXX","XXXX","X..."] },
      { rank: "3",  name: "末拍 1 与 &",  beats: ["XXXX","XXXX","XXXX","X.X."] },
      { rank: "4",  name: "基础十六切分", beats: ["X.X.","X.X.","X.X.","X.X."] },
      { rank: "5",  name: "空 16 分反切", beats: ["X.XX","X.XX","X.XX","X.XX"] },
      { rank: "6",  name: "前二后一",     beats: ["XX.X","XX.X","XX.X","XX.X"] },
      { rank: "7",  name: "交替切分",     beats: ["X.X.",".X.X","X.X.",".X.X"] },
      { rank: "8",  name: "成对十六分",   beats: ["XX..","XX..","XX..","XX.."] },
      { rank: "9",  name: "两拍十六 + 休", beats: ["XXXX","....","XXXX","...."] },
      { rank: "10", name: "拍尾十六分",   beats: ["XXXX","..XX","XXXX","..XX"] },
      { rank: "J",  name: "三音切分",     beats: ["XXX.","X.XX","XXX.","X.XX"] },
      { rank: "Q",  name: "3+3+2（十六分）", beats: ["X..X","..X.","X..X","..X."] },
      { rank: "K",  name: "繁忙十六切分", beats: ["X.XX",".X.X","X.XX",".X.X"] }
    ],
    diamonds: [
      { rank: "A",  name: "连续三连音",   beats: ["XXX","XXX","XXX","XXX"] },
      { rank: "2",  name: "末拍第一个",   beats: ["XXX","XXX","XXX","X.."] },
      { rank: "3",  name: "末拍前两个",   beats: ["XXX","XXX","XXX","XX."] },
      { rank: "4",  name: "末拍中间",     beats: ["XXX","XXX","XXX",".X."] },
      { rank: "5",  name: "每拍第一个",   beats: ["X..","X..","X..","X.."] },
      { rank: "6",  name: "每拍第二个",   beats: [".X.",".X.",".X.",".X."] },
      { rank: "7",  name: "每拍第三个",   beats: ["..X","..X","..X","..X"] },
      { rank: "8",  name: "三连群 + 单音", beats: ["XXX","X..","XXX","X.."] },
      { rank: "9",  name: "每拍前两个",   beats: ["XX.","XX.","XX.","XX."] },
      { rank: "10", name: "每拍 1、3",    beats: ["X.X","X.X","X.X","X.X"] },
      { rank: "J",  name: "三连群 + 反拍", beats: ["XXX",".X.","XXX",".X."] },
      { rank: "Q",  name: "移位三连音",   beats: ["X..",".X.","..X","X.."] },
      { rank: "K",  name: "切分三连音",   beats: ["XX.",".X.","XX.","..X"] }
    ],
    clubs: [
      { rank: "A",  name: "四种基本拍型", beats: ["X","XX","XXXX","XXX"] },
      { rank: "2",  name: "八分转十六",   beats: ["XX","XX","XXXX","XXXX"] },
      { rank: "3",  name: "十六转八分",   beats: ["XXXX","XXXX","XX","XX"] },
      { rank: "4",  name: "八分十六交替", beats: ["XX","XXXX","XX","XXXX"] },
      { rank: "5",  name: "十六→休→三连→八", beats: ["XXXX","..","XXX","XX"] },
      { rank: "6",  name: "三连音转八分", beats: ["XXX","XXX","XX","XX"] },
      { rank: "7",  name: "四分转十六",   beats: ["X","X","XXXX","XXXX"] },
      { rank: "8",  name: "切分过渡",     beats: ["X.",".X","XXXX","XXX"] },
      { rank: "9",  name: "十六切→八→三连", beats: ["X.X.","XX","XXX","X"] },
      { rank: "10", name: "三连切→八→四分", beats: ["XX.","XX.","XX","X"] },
      { rank: "J",  name: "阶梯加密",     beats: ["XX","X.X.","XXX","XXXX"] },
      { rank: "Q",  name: "拍内换挡",     beats: ["XXXX",".X.",".X","X."] },
      { rank: "K",  name: "高级混合",     beats: ["XXX","X.XX","XX","..XX"] }
    ]
  };

  const SUIT_ORDER = ["spades", "hearts", "diamonds", "clubs"];
  const RANK_ORDER = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

  const DECK = [];
  for (const suit of SUIT_ORDER) {
    for (const item of RAW[suit]) {
      const beats = item.beats;
      DECK.push({
        id: `${suit}_${item.rank}`,
        suit, rank: item.rank, kind: "rhythm",
        name: item.name, beats,
        pattern: beats.join(" | "),
        totalOnsets: beats.join("").split("").filter(c => c === "X").length
      });
    }
  }
  DECK.push({
    id: "joker_black", suit: "jokerBlack", rank: "JOKER", kind: "rest",
    name: "空拍留白", beats: ["....","....","....","...."], pattern: "全休止 · 4 beats rest", totalOnsets: 0
  });
  DECK.push({
    id: "joker_red", suit: "jokerRed", rank: "JOKER", kind: "wild",
    name: "自由拍", beats: ["?","?","?","?"], pattern: "WILD CARD", totalOnsets: 0
  });

  const CURATED_DECK = DECK.slice();

  /*
    Systematic layout deck: every beat is one of 5 whole-beat cells
      X = quarter, XX = two 8ths, XXX = triplet 8ths, XXXX = four 16ths, . = quarter rest
    → 5^4 = 625 bars. No rests inside a subdivision (those live in the curated deck and
      in the web studio's full 27^4 = 531,441-bar random universe).
  */
  const LAYOUT_BEATS = ["X", "XX", "XXX", "XXXX", "."];
  const LAYOUT_DECK = [];
  for (let n = 0; n < 625; n++) {
    let x = n;
    const beats = ["", "", "", ""];
    for (let i = 0; i < 4; i++) { beats[i] = LAYOUT_BEATS[x % 5]; x = Math.floor(x / 5); }
    const serial = String(n + 1).padStart(3, "0");
    LAYOUT_DECK.push({
      id: `layout_${serial}`, suit: "layouts", rank: serial, serial: n + 1, series: "layouts",
      kind: "rhythm", name: `布局 ${serial}`, beats,
      pattern: beats.join(" | "),
      totalOnsets: beats.join("").split("").filter(c => c === "X").length
    });
  }

  const ALL_DECK = CURATED_DECK.concat(LAYOUT_DECK);

  /* All 27 canonical one-beat cells (empty beats collapse to "."): the studio draws from these. */
  const BEAT_STATES = (() => {
    const out = ["X", "."];
    for (let len = 2; len <= 4; len++) {
      for (let m = 1; m < (1 << len); m++) {
        let s = "";
        for (let j = len - 1; j >= 0; j--) s += ((m >> j) & 1) ? "X" : ".";
        out.push(s);
      }
    }
    return out; // 2 + 3 + 7 + 15 = 27
  })();

  /* State helper for the full universe 27^4 = 531,441 bars */
  const UNIVERSE_SIZE = Math.pow(BEAT_STATES.length, 4);
  function barFromIndex(idx) {
    let x = ((idx % UNIVERSE_SIZE) + UNIVERSE_SIZE) % UNIVERSE_SIZE;
    const beats = [];
    for (let i = 0; i < 4; i++) { beats.push(BEAT_STATES[x % BEAT_STATES.length]); x = Math.floor(x / BEAT_STATES.length); }
    return beats;
  }
  function randomBar(rng) {
    rng = rng || Math.random;
    const beats = [];
    for (let i = 0; i < 4; i++) beats.push(BEAT_STATES[Math.floor(rng() * BEAT_STATES.length)]);
    return beats;
  }
  function suitForBeats(beats) {
    const lens = beats.map(b => b.length);
    if (lens.includes(4)) return "hearts";
    if (lens.includes(3)) return "diamonds";
    if (lens.includes(2)) return "spades";
    return "clubs";
  }

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  }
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
  function line(x1, y1, x2, y2, stroke, sw, extra) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw || 1}" stroke-linecap="round"${extra ? " " + extra : ""}/>`;
  }

  /* ---------------- notation drawing ---------------- */
  const STAFF_Y = 490, STEM_TOP = 426, STEM_LEN_X = 13.5;
  const BEAM1_Y = 426, BEAM2_Y = 443, BEAM_H = 10;
  const GEO_FULL = { staffY: 490, stemTop: 426, beam1Y: 426, beam2Y: 443 };
  const GEO_COMPACT = { staffY: 196, stemTop: 130, beam1Y: 130, beam2Y: 147 };

  function flagPath(x, y, doubleFlag) {
    // stem-up flag curving to the right
    const one = `<path d="M 0 0 C 16 5 27 17 23 36 C 22 22 12 14 0 9 Z" fill="${INK}"/>`;
    let out = `<g transform="translate(${x},${y})">${one}`;
    if (doubleFlag) out += `<g transform="translate(0,17)">${one}</g>`;
    out += `</g>`;
    return out;
  }

  function restGlyph(cx, div, staffY) {
    staffY = staffY == null ? STAFF_Y : staffY;
    // all drawn around the staff line
    if (div === 1) {
      // quarter rest: stylised zig-zag
      const d = "M -2 -40 L 10 -21 L -8 -4 L 10 13 L -5 23 C 1 31 10 32 15 27";
      return `<path d="${d}" transform="translate(${cx},${staffY})" fill="none" stroke="${INK}" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (div === 2 || div === 3) {
      // eighth rest
      let s = `<g transform="translate(${cx},${staffY})">`;
      s += line(6, -38, -7, 11, INK, 5.4);
      s += `<circle cx="-1" cy="-25" r="6" fill="${INK}"/>`;
      s += `</g>`;
      return s;
    }
    // sixteenth rest
    let s = `<g transform="translate(${cx},${staffY})">`;
    s += line(9, -38, -9, 15, INK, 5.4);
    s += `<circle cx="0" cy="-26" r="6" fill="${INK}"/>`;
    s += `<circle cx="-4" cy="-12" r="6" fill="${INK}"/>`;
    s += `</g>`;
    return s;
  }

  function renderBeat(bx, beatW, pat, accent, geo) {
    geo = geo || GEO_FULL;
    const staffY = geo.staffY, stemTop = geo.stemTop, beam1Y = geo.beam1Y, beam2Y = geo.beam2Y;
    const div = pat.length;
    const on = [...pat].map(c => c === "X");
    const slotW = beatW / div;
    const sx = j => bx + (j + 0.5) * slotW;
    const stemX = j => sx(j) + STEM_LEN_X;

    let s = "";

    // triplet bracket
    if (div === 3) {
      const y = staffY - 124;
      s += line(bx + 10, y, bx + beatW - 10, y, accent, 2.4, 'opacity="0.75"');
      s += line(bx + 10, y, bx + 10, y + 9, accent, 2.4, 'opacity="0.75"');
      s += line(bx + beatW - 10, y, bx + beatW - 10, y + 9, accent, 2.4, 'opacity="0.75"');
      s += tx(bx + beatW / 2, y - 10, "3", { size: 24, weight: 800, fill: accent, serif: true, style: "italic" });
    }

    // notes / rests
    for (let j = 0; j < div; j++) {
      const cx = sx(j);
      if (!on[j]) {
        s += restGlyph(cx, div, staffY);
        continue;
      }
      // notehead
      s += `<ellipse cx="${cx}" cy="${staffY}" rx="15.5" ry="11.2" transform="rotate(-20 ${cx} ${staffY})" fill="${INK}"/>`;
      // stem
      s += line(stemX(j), staffY - 1, stemX(j), stemTop - 2, INK, 4.4);
    }

    // beams / flags
    if (div > 1) {
      let j = 0;
      while (j < div) {
        if (!on[j]) { j++; continue; }
        let k = j;
        while (k + 1 < div && on[k + 1]) k++;
        const run = k - j + 1;
        if (run >= 2) {
          const x1 = stemX(j) - 2.2;
          const x2 = stemX(k) + 2.2;
          s += rect(x1, beam1Y, x2 - x1, BEAM_H, 1.5, INK);
          if (div === 4) s += rect(x1, beam2Y, x2 - x1, BEAM_H, 1.5, INK);
        } else {
          s += flagPath(stemX(j), stemTop - 1, div === 4);
        }
        j = k + 1;
      }
    }
    return s;
  }

  function beatLabel(pat) {
    const div = pat.length;
    const hasNote = pat.includes("X");
    if (div === 1) return hasNote ? "♩ 四分" : "休止";
    if (div === 2) return "♪♪ 八分";
    if (div === 3) return "♪♪♪ 三连音";
    return "♬ 十六分";
  }
  function beatLabelShort(pat) {
    const div = pat.length;
    if (div === 1) return pat.includes("X") ? "四分" : "休止";
    if (div === 2) return "八分";
    if (div === 3) return "三连音";
    return "十六分";
  }

  function beatGridCell(cellX, y, w, pat, accent, light, beatNo) {
    const div = pat.length;
    const on = [...pat].map(c => c === "X");
    let s = rect(cellX, y, w, 92, 14, light, accent, 1.8, 'stroke-opacity="0.3"');
    s += tx(cellX + 15, y + 26, "拍 " + (beatNo || ""), { size: 15, fill: accent, weight: 700, anchor: "start", opacity: 0.75 });
    s += tx(cellX + w - 13, y + 26, beatLabelShort(pat), { size: 15.5, fill: MUTED, weight: 600, anchor: "end" });
    for (let j = 0; j < div; j++) {
      const cx = cellX + w * (j + 0.5) / div;
      if (on[j]) {
        s += `<circle cx="${cx}" cy="${y + 60}" r="8.4" fill="${accent}"/>`;
      } else {
        s += `<circle cx="${cx}" cy="${y + 60}" r="6.5" fill="#fffdf9" stroke="#b8aa96" stroke-width="2.2"/>`;
      }
    }
    return s;
  }

  /* ---------------- card shell ---------------- */
  function cornerIndices(card, suit) {
    const isJoker = card.kind !== "rhythm";
    const rank = isJoker ? "★" : card.rank;
    const sub = isJoker ? "JOKER" : suit.sym;
    const rlen = String(rank).length;
    const rankSize = isJoker ? 52 : (rlen > 2 ? 42 : rlen > 1 ? 50 : 60);
    const subSize = isJoker ? 15 : (card.series === "layouts" ? 36 : 44);
    let s = "";
    // top-left
    s += tx(72, 102, rank, { size: rankSize, weight: 800, fill: suit.color, serif: true });
    s += tx(72, isJoker ? 124 : 154, sub, { size: subSize, weight: 800, fill: suit.color, spacing: isJoker ? 2 : 0 });
    // bottom-right (rotated)
    s += `<g transform="translate(${CARD_W - 72},${CARD_H - 72}) rotate(180)">`;
    s += tx(0, 30, rank, { size: rankSize, weight: 800, fill: suit.color, serif: true });
    s += tx(0, isJoker ? 52 : 82, sub, { size: subSize, weight: 800, fill: suit.color, spacing: isJoker ? 2 : 0 });
    s += `</g>`;
    return s;
  }

  function baseSVG(card, inner, opts) {
    const suit = SUITS[card.suit];
    const accent = suit.color;
    const w = (opts && opts.width) || CARD_W;
    const h = (opts && opts.height) || CARD_H;
    const gid = `bg_${card.id}_${w}`;
    const kicker = card.kind === "rhythm"
      ? "RIGHT-HAND RHYTHM · 4/4 · ONE BAR"
      : "JOKER · RIGHT-HAND RHYTHM";
    const subtitle = card.kind === "rhythm"
      ? (card.series === "layouts"
          ? `${suit.sym}  LAYOUT · 625 种节拍布局`
          : `${suit.sym}  ${suit.en.toUpperCase()} · ${suit.label}`)
      : `${suit.sym}  JOKER · ${suit.en.toUpperCase()}`;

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
  ${tx(375, 108, kicker, { size: 17, weight: 700, fill: MUTED, spacing: 2.2 })}
  ${tx(375, 166, card.name, { size: 48, weight: 800, fill: INK })}
  ${tx(375, 202, subtitle, { size: 21, weight: 800, fill: accent, spacing: 1.2 })}
  ${cornerIndices(card, suit)}
  ${inner}
</svg>`;
  }

  function rhythmCardSVG(card, opts) {
    const suit = SUITS[card.suit];
    const accent = suit.color, light = suit.light;
    const beats = card.beats;

    // panel
    let inner = rect(54, 226, 642, 448, 26, "#fffdf9", accent, 2.4, 'stroke-opacity="0.26"');

    const START_X = 88, BEAT_W = 142;
    for (let i = 0; i < 4; i++) {
      const bx = START_X + i * BEAT_W;
      const pat = beats[i];
      inner += tx(bx + BEAT_W / 2, 282, String(i + 1), { size: 28, weight: 800, fill: accent });
      inner += renderBeat(bx, BEAT_W, pat, accent, GEO_FULL);
      inner += beatGridCell(bx + 3, 544, BEAT_W - 6, pat, accent, light, i + 1);
    }
    // staff line
    inner += line(76, STAFF_Y, 674, STAFF_Y, "#6f6355", 2.4);
    // beat labels above staff (drawn after staff so resting on line is fine)
    for (let i = 0; i < 4; i++) {
      const bx = START_X + i * BEAT_W;
      inner += tx(bx + BEAT_W / 2, 316, beatLabel(beats[i]), { size: 16.5, weight: 600, fill: MUTED });
    }

    // footer: pattern strip
    inner += rect(150, 704, 450, 52, 26, light, accent, 1.8, 'stroke-opacity="0.35"');
    inner += tx(375, 739, card.pattern, { size: card.pattern.length > 23 ? 21 : 24, weight: 800, fill: accent, mono: true, spacing: 0.6 });

    inner += tx(375, 812, "抽 4 张 = 4 小节律动 · 搭配 1 张左手调式卡片", { size: 22, weight: 700, fill: INK });
    inner += tx(375, 850, "每拍细分：♩ ｜ ♪♪ 八分 ｜ ♬ 十六分 ｜ ♪♪♪ 三连音 ｜ ○ = 休止", { size: 16.5, weight: 600, fill: MUTED });
    const footTag = card.series === "layouts"
      ? `LAYOUT ${card.rank} / 625 · RHYTHM DECK`
      : `${suit.en.toUpperCase()} · ${card.rank} · CURATED 54`;
    inner += tx(375, 884, footTag, { size: 14.5, weight: 700, fill: SOFT, spacing: 1.6 });

    return baseSVG(card, inner, opts);
  }

  function restJokerSVG(card, opts) {
    const suit = SUITS[card.suit];
    const accent = suit.color, light = suit.light;
    let inner = rect(54, 226, 642, 448, 26, "#fffdf9", accent, 2.4, 'stroke-opacity="0.26"');
    // whole-bar rest symbol
    inner += line(310, 456, 440, 456, "#6f6355", 2.6);
    inner += rect(330, 458, 90, 18, 2, INK);
    inner += tx(375, 520, "整小节休止", { size: 24, weight: 700, fill: MUTED });

    // four empty beat cells
    const START_X = 88, BEAT_W = 142;
    for (let i = 0; i < 4; i++) {
      const cellX = START_X + i * BEAT_W + 3;
      inner += rect(cellX, 544, BEAT_W - 6, 92, 14, light, accent, 1.8, 'stroke-opacity="0.3"');
      inner += tx(cellX + 15, 570, String(i + 1), { size: 18, weight: 800, fill: accent, anchor: "start" });
      inner += tx(cellX + BEAT_W - 16, 570, "休止", { size: 15.5, weight: 600, fill: MUTED, anchor: "end" });
      inner += `<circle cx="${cellX + (BEAT_W - 6) / 2}" cy="604" r="9" fill="none" stroke="#b8aa96" stroke-width="2.6"/>`;
    }

    inner += rect(150, 704, 450, 52, 26, light, accent, 1.8, 'stroke-opacity="0.35"');
    inner += tx(375, 739, "全休止 · 4 BEATS REST", { size: 23, weight: 800, fill: accent, mono: true, spacing: 0.6 });
    inner += tx(375, 812, "整小节休止，节拍器继续走", { size: 23, weight: 700, fill: INK });
    inner += tx(375, 850, "可当作 4 小节律动中的呼吸 / 留白拍", { size: 18, weight: 600, fill: MUTED });
    inner += tx(375, 884, "JOKER · REST BAR · 54-CARD RHYTHM DECK", { size: 14.5, weight: 700, fill: SOFT, spacing: 1.6 });
    return baseSVG(card, inner, opts);
  }

  function wildJokerSVG(card, opts) {
    const suit = SUITS[card.suit];
    const accent = suit.color, light = suit.light;
    let inner = rect(54, 226, 642, 448, 26, "#fffdf9", accent, 2.4, 'stroke-opacity="0.26"');
    inner += tx(375, 442, "?", { size: 190, weight: 800, fill: accent, serif: true, opacity: 0.9 });
    inner += tx(375, 500, "重抽一张 / 即兴一小节 fill", { size: 23, weight: 700, fill: INK });

    const START_X = 88, BEAT_W = 142;
    for (let i = 0; i < 4; i++) {
      const cellX = START_X + i * BEAT_W + 3;
      inner += rect(cellX, 544, BEAT_W - 6, 92, 14, light, accent, 1.8, 'stroke-opacity="0.3"');
      inner += tx(cellX + 15, 570, String(i + 1), { size: 18, weight: 800, fill: accent, anchor: "start" });
      inner += tx(cellX + BEAT_W - 16, 570, "自由", { size: 15.5, weight: 600, fill: MUTED, anchor: "end" });
      inner += tx(cellX + (BEAT_W - 6) / 2, 614, "?", { size: 34, weight: 800, fill: accent, serif: true, opacity: 0.85 });
    }

    inner += rect(150, 704, 450, 52, 26, light, accent, 1.8, 'stroke-opacity="0.35"');
    inner += tx(375, 739, "WILD CARD", { size: 25, weight: 800, fill: accent, mono: true, spacing: 4 });
    inner += tx(375, 812, "当作任意节奏型，或重抽一张", { size: 23, weight: 700, fill: INK });
    inner += tx(375, 850, "也可以用来即兴一句 fill 或停顿", { size: 18, weight: 600, fill: MUTED });
    inner += tx(375, 884, "JOKER · FREE BAR · 54-CARD RHYTHM DECK", { size: 14.5, weight: 700, fill: SOFT, spacing: 1.6 });
    return baseSVG(card, inner, opts);
  }

  function cardSVG(card, opts) {
    if (card.kind === "rest") return restJokerSVG(card, opts);
    if (card.kind === "wild") return wildJokerSVG(card, opts);
    return rhythmCardSVG(card, opts);
  }

  /* ---------------- compact bar strip for the web studio ---------------- */
  function compactCell(cellX, y, w, pat, accent, light, beatNo) {
    const div = pat.length;
    const on = [...pat].map(c => c === "X");
    let s = rect(cellX, y, w, 64, 12, light, accent, 1.6, 'stroke-opacity="0.3"');
    s += tx(cellX + 12, y + 21, "拍 " + beatNo, { size: 13, fill: accent, weight: 700, anchor: "start", opacity: 0.85 });
    s += tx(cellX + w - 10, y + 21, beatLabelShort(pat), { size: 13, fill: MUTED, weight: 600, anchor: "end" });
    for (let j = 0; j < div; j++) {
      const cx = cellX + w * (j + 0.5) / div;
      if (on[j]) s += `<circle cx="${cx}" cy="${y + 44}" r="6.6" fill="${accent}"/>`;
      else s += `<circle cx="${cx}" cy="${y + 44}" r="5.1" fill="#fffdf9" stroke="#b8aa96" stroke-width="2"/>`;
    }
    return s;
  }

  function barStripSVG(beats, opts) {
    opts = opts || {};
    const suitKey = opts.suit || suitForBeats(beats);
    const suit = SUITS[suitKey];
    const accent = suit.color, light = suit.light;
    const W = 620, H = 302;
    const w = opts.width || W;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${Math.round(w * H / W)}" style="width:100%;height:auto;display:block" role="img" aria-label="${esc(beats.join(" | "))}">`;
    s += rect(2, 2, 616, 298, 22, "#fffdf9", accent, 2.6, 'stroke-opacity="0.28"');
    s += line(14, 196, 606, 196, "#6f6355", 2.2);

    const START_X = 22, BEAT_W = 144;
    for (let i = 0; i < 4; i++) {
      const bx = START_X + i * BEAT_W;
      const pat = beats[i];
      s += tx(bx + BEAT_W / 2, 27, String(i + 1), { size: 23, weight: 800, fill: accent });
      s += renderBeat(bx, BEAT_W, pat, accent, GEO_COMPACT);
      s += compactCell(bx + 2, 230, BEAT_W - 4, pat, accent, light, i + 1);
    }
    s += `</svg>`;
    return s;
  }

  /* ---------------- validation helpers ---------------- */
  function validateDeck() {
    const errs = [];
    const ids = new Set();
    for (const c of ALL_DECK) {
      if (ids.has(c.id)) errs.push(`duplicate id ${c.id}`);
      ids.add(c.id);
      if (c.kind !== "rhythm") continue;
      if (c.beats.length !== 4) errs.push(`${c.id}: not 4 beats`);
      for (const b of c.beats) {
        if (!/^[X.]+$/.test(b) || b.length < 1 || b.length > 4) errs.push(`${c.id}: bad beat ${b}`);
      }
    }
    // duplicate patterns allowed between curated and layouts; only flag within each series
    for (const [label, list] of [["curated", CURATED_DECK], ["layouts", LAYOUT_DECK]]) {
      const seen = new Map();
      for (const c of list) {
        if (c.kind !== "rhythm") continue;
        const key = c.beats.join("|");
        if (seen.has(key)) errs.push(`${label}: duplicate pattern ${key} (${seen.get(key)} & ${c.id})`);
        seen.set(key, c.id);
      }
    }
    const counts = {};
    for (const c of DECK) counts[c.suit] = (counts[c.suit] || 0) + 1;
    return { ok: errs.length === 0, errs, counts, curated: CURATED_DECK.length, layouts: LAYOUT_DECK.length, total: ALL_DECK.length };
  }

  return {
    CARD_W, CARD_H, SUITS, DECK, CURATED_DECK, LAYOUT_DECK, ALL_DECK, SUIT_ORDER, RANK_ORDER,
    BEAT_STATES, UNIVERSE_SIZE, barFromIndex, randomBar, suitForBeats,
    cardSVG, barStripSVG, validateDeck, validate: validateDeck, beatLabel
  };
});
