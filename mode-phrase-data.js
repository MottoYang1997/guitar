/* Mode Phrase Cards — shared static data v2 (plain browser global, no modules, offline).
 *
 * window.MODE_PHRASE_DATA = { version, defaultKey, defaultBpm, modes[7] }  (bright → dark)
 * Each mode has `phrases[]` with at least 5 reference melodies (4 bars / 16 beats each) and its own 4-bar progression.
 *
 * Conventions (all pitches relative to the mode tonic; in C the tonic = C):
 *   - scale:         7 semitone offsets above the tonic.
 *   - phrase.notes:  monophonic 4 bars / 16 beats. s = semitones above tonic (C4 = 0), t = start beat 0..16, d = duration in beats.
 *       origin: touhou | acg | original; kind: 原曲动机摘录 | 改编 | 原创示范; research holds sources/verification/caveats.
 *   - phrase.progression: exactly 4 bars of 4/4 (one chord per bar).
 *       roman     relative to the MODE tonic (Imaj7, ii7, ♭IImaj7, i7♭5 ...)
 *       quality   "maj7" | "m7" | "7" | "m7b5" (same vocabulary as chord-engine.js QUALITIES)
 *       ext       extensions written into tones ("9", "9·♯11", "♭9", "9·13" ...)
 *       rootSemi  semitone offset of the chord root above the mode tonic (0..11)
 *       tones     C-relative pitch classes (mod 12), all inside the mode scale
 *       symbol    chord name in C key, e.g. "Cmaj7(9,♯11)", "D7(9)", "D♭maj7(9)"
 *       voicing   six strings low E → high E, fret 0–15 or "x"; every sounding pitch class is in `tones`
 *       note      short Chinese harmonic comment shown under the chord diagram
 *   - badge:         same mapping as left-hand-engine.js MODE_HARMONY (大调 / 小调 corner).
 *
 * Melody provenance: Touhou / ACG phrases transcribed & cross-checked against MIDI/scores by research agents; original model phrases are labelled 原创示范.
 * Progressions & voicings verified programmatically (see dev/tests/verify_mode_phrases.js).
 */
window.MODE_PHRASE_DATA = {
  "version": 2,
  "defaultKey": "C",
  "defaultBpm": 96,
  "updated": "2026-12-25",
  "minPhrasesPerMode": 5,
  "modes": [
    {
      "id": "lydian",
      "name": "Lydian",
      "zh": "利底亚",
      "order": 1,
      "color": "#b07a10",
      "characteristic": "♯4",
      "characteristicText": "升四度（♯4）",
      "scale": [
        0,
        2,
        4,
        6,
        7,
        9,
        11
      ],
      "badge": {
        "major": "IVmaj7",
        "majorExt": "9 · ♯11",
        "minor": "VImaj7",
        "minorExt": "9 · ♯11"
      },
      "phrases": [
        {
          "title": "女仆与血之怀表",
          "titleOrig": "メイドと血の懐中時計",
          "work": "东方Project · 东方红魔乡 ～ the Embodiment of Scarlet Devil.（5面道中主题曲）",
          "composer": "ZUN",
          "origin": "touhou",
          "kind": "原曲动机摘录",
          "section": "1:12 起 副歌（サビ）开头 4 小节（D Lydian 段落；4/4，约 165 BPM）",
          "sourceUrl": "https://w.atwiki.jp/tohomusicdb/pages/250.html",
          "confidence": "high",
          "notes": [
            {
              "s": 4,
              "t": 0,
              "d": 2
            },
            {
              "s": 7,
              "t": 2,
              "d": 2
            },
            {
              "s": 6,
              "t": 4,
              "d": 1
            },
            {
              "s": 2,
              "t": 5,
              "d": 1
            },
            {
              "s": -1,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 6.5,
              "d": 1
            },
            {
              "s": 4,
              "t": 7.5,
              "d": 2.5
            },
            {
              "s": 7,
              "t": 10,
              "d": 2
            },
            {
              "s": 6,
              "t": 12,
              "d": 1
            },
            {
              "s": 7,
              "t": 13,
              "d": 1
            },
            {
              "s": 9,
              "t": 14,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 14.5,
              "d": 1
            },
            {
              "s": 4,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "tempoHint": 165,
          "adaptationNote": "原调 D Lydian，摘录《女仆与血之怀表》（东方红魔乡 5 面道中）副歌开头 4 小节并移调到 C Lydian。原曲末音跨小节延音 2.5 拍，为收进 16 拍截为 0.5 拍；双音与和声垫已单声部化，切分节奏保留。",
          "id": "lydian-1",
          "progression": [
            {
              "roman": "Imaj7(♯11)",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "Cmaj7(9,♯11)",
              "tones": [
                0,
                4,
                7,
                11,
                2,
                6
              ],
              "voicing": [
                8,
                9,
                0,
                0,
                0,
                0
              ],
              "note": "主和弦 Cmaj7(9,♯11) 自带 ♯11（F♯）与 9（D）；第 1 小节旋律 E–G 落在三音与五音上"
            },
            {
              "roman": "II7",
              "rootSemi": 2,
              "quality": "7",
              "ext": "9",
              "symbol": "D7(9)",
              "tones": [
                2,
                6,
                9,
                0,
                4
              ],
              "voicing": [
                "x",
                5,
                4,
                5,
                5,
                5
              ],
              "note": "二级上的属九 D7(9)（D F♯ A C E）含 ♯4 与主音 C；第 2 小节旋律 F♯–D–B–D–E 正落在它的和弦音上，不解决到 G"
            },
            {
              "roman": "iii7(9)",
              "rootSemi": 4,
              "quality": "m7",
              "ext": "9",
              "symbol": "Em7(9)",
              "tones": [
                4,
                7,
                11,
                2,
                6
              ],
              "voicing": [
                "x",
                7,
                5,
                7,
                7,
                7
              ],
              "note": "落到 iii 级 Em7(9)：第 3 小节旋律 E（延续）–G 是根音与 ♭3，F♯（9）留在和弦里"
            },
            {
              "roman": "iii11",
              "rootSemi": 4,
              "quality": "m7",
              "ext": "9·11",
              "symbol": "Em11",
              "tones": [
                4,
                7,
                11,
                2,
                6,
                9
              ],
              "voicing": [
                0,
                0,
                0,
                0,
                0,
                2
              ],
              "note": "iii11（Em11）铺开 9/11 音；第 4 小节旋律 F♯–G–A–B–E 全部落在它的和弦/延伸音上"
            }
          ],
          "why": "C 利底亚（♯4=F♯）：全句只用 C D E F♯ G A B，没有还原 F。第 1 小节 Cmaj7(9,♯11) 上 E–G 先立住主和弦；第 2 小节 D7(9)（II）的三音正是 F♯，旋律 F♯–D–B–D–E 在第 1 拍就点出 ♯4；第 3–4 小节落到 Em7(9)–Em11，G｜F♯–G–A–B–E 落在 Em 的 ♭3、9 音与 11 音上。四个和弦都含 F♯，把它弹成还原 F 就退回 C 大调。",
          "harmonyTip": "按 Cmaj7(9,♯11)（8-9-0-0-0-0）→ D7(9)（x-5-4-5-5-5）→ Em7(9)（x-7-5-7-7-7）→ Em11（0-0-0-0-0-2，空弦开放把位）一小节一换，低音走 C→D→E→E。即兴时把 F♯ 当目标音（E→F♯→G、F♯→E→D），第 2、4 小节第 1 拍都落在 F♯ 上，别弹还原 F。",
          "research": {
            "sources": [
              "https://w.atwiki.jp/tohomusicdb/pages/250.html",
              "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued",
              "https://github.com/AyHa1810/touhou-midi-collection"
            ],
            "midiFiles": [
              "1 - Shooter Games/06 - The Embodiment of Scarlet Devil/10. The Maid and the Pocket Watch of Blood (Fujirobert).mid — 旋律 T9 Violin / T6 Strings，D Lydian，副歌起于 beat 212（≈1:12，tempo 165）",
              "1 - Shooter Games/06 - The Embodiment of Scarlet Devil/10. The Maid and the Pocket Watch of Blood (Kosato - XG MU2000).mid — T8 saw lead，A Lydian（高五度记谱，同一旋律低八度：C#4 E4 D#4 B3 G#3 B3 C#4…），副歌 beat 216",
              "1 - Shooter Games/06 - The Embodiment of Scarlet Devil/10. The Maid and the Pocket Watch of Blood (sagittarius shikoku - GM).mid — T5，A Lydian，beat 209",
              "1 - Shooter Games/06 - The Embodiment of Scarlet Devil/10. The Maid and the Pocket Watch of Blood (SimTheNep - SD90).mid — T7/T8/T9，A Lydian，beat 224",
              "1 - Shooter Games/06 - The Embodiment of Scarlet Devil/10. The Maid and the Pocket Watch of Blood (KR.Palto47 - XG MU2000EX).mid — T7/T8/T9，降B Lydian（D4 F4 E4 C4 A3 C4 D4…），beat 213.92"
            ],
            "verification": "1) 用自写 MIDI 解析器（mido）逐音符导出 4 份独立制谱（D/A/降B/A Lydian 四种移调记谱）的副歌开头：音高与节奏（2, 2, 1, 1, 0.5, 1, 2.5, 2, 1, 1, 0.5, 1, 2.5 拍）逐音一致，仅八度与移调不同。2) 与 ZUN 氏作曲音楽データベース Wiki 页面（pages/250.html）对照：调性标注 Dm/C#m，副歌和弦进行 D E | F#m E | D E | F#m E（D Lydian 的 I–II–iii–II），与 Fujirobert 低音轨（副歌 212–244 拍：D D | F#m F#m | D E | F#m…，见 beat 212/216/220/224/228/232/236 的根音）一致。3) 旋律音集 {D E F# G# A B C#} 相对主音 D 为 Lydian，♯4=G# 出现 2 次（t=4、t=12），无还原 G / 还原 C 等调外音；主音 D 由持续低音与 F#–A–D 骨架确认。",
            "caveats": [
              "原曲红魔乡整体音高相对 A4=440Hz 略有偏移（DB 记为 D/C#m 两可），本条目按 DB 的 D 记谱（=Fujirobert 版本），相对音级不变。",
              "原曲副歌 8 小节一循环（前 4 小节 D Lydian 主题 + 变奏，第 5–8 小节为高八度重复后接 D#m–C#–B 的转调句）；此处只取前 4 小节。",
              "副歌终止和弦（第 4 小节）Fujirobert 低音为 F#（F#m），Kosato 谱记为 G#（A Lydian 的 vii→D Lydian 的 C#m）；旋律 G#–A–B–C# 同时兼容 F#m11 与 E/F#，建议 F#m11。",
              "原曲有钢琴/吉他双音与和声内声部，卡片为单声部旋律摘录，已去除同时发声的第二音。"
            ]
          }
        },
        {
          "id": "lydian-2",
          "title": "迷途森林 / 萨莉亚之歌",
          "titleOrig": "Lost Woods / Saria's Song（Saria's Theme）",
          "work": "塞尔达传说：时之笛（The Legend of Zelda: Ocarina of Time，N64，1998，Nintendo）· 迷途森林 BGM（森の迷い道）",
          "composer": "近藤浩治（Koji Kondo）",
          "origin": "acg",
          "kind": "原曲动机摘录",
          "section": "主段（Section 1，F Lydian）开头 4 小节：原谱常记作 2/4 共 8 小节（8 个两拍动机），本卡等价写成 4/4 四小节 = 16 拍，未改动任何时值",
          "sourceUrl": "https://thinkspace.ac.uk/blog/a-lesson-in-modes-from-the-legend-of-zelda",
          "confidence": "high",
          "tempoHint": 140,
          "notes": [
            {
              "s": 0,
              "t": 0,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 1,
              "d": 1
            },
            {
              "s": 0,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 3,
              "d": 1
            },
            {
              "s": 0,
              "t": 4,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 9,
              "t": 6,
              "d": 1
            },
            {
              "s": 6,
              "t": 7,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 8,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 8.5,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 9,
              "d": 2
            },
            {
              "s": 9,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 12,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 12.5,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 13,
              "d": 2.5
            }
          ],
          "adaptationNote": "原调 F Lydian，摘录《时之笛》迷途森林主段 4 小节并移调到 C。原谱常记作 2/4 八小节，本卡摊成 4/4 四小节，时值不变；末音延长为 2.5 拍并留半拍呼吸，下一句弱起提前到第 3 小节第 4 拍后半。旋律原本是单声部（电子钢琴），无去声部改动。",
          "progression": [
            {
              "roman": "Imaj7(♯11)",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "Cmaj7(9,♯11)",
              "tones": [
                0,
                4,
                7,
                11,
                2,
                6
              ],
              "voicing": [
                8,
                9,
                0,
                0,
                0,
                0
              ],
              "note": "♯11 色彩主和弦：1-3-5-7-9-♯11 六音齐全，开放把位（沿用定稿）"
            },
            {
              "roman": "II7",
              "rootSemi": 2,
              "quality": "7",
              "ext": "9",
              "symbol": "D7(9)",
              "tones": [
                2,
                6,
                9,
                0,
                4
              ],
              "voicing": [
                "x",
                5,
                4,
                5,
                5,
                5
              ],
              "note": "二级属九 D7(9)：三音 F♯ 就是 ♯4，不解决到 G，是 Lydian 的招牌 II（沿用定稿）"
            },
            {
              "roman": "Vmaj7",
              "rootSemi": 7,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Gmaj7(9)",
              "tones": [
                7,
                11,
                2,
                6,
                9
              ],
              "voicing": [
                3,
                0,
                0,
                0,
                0,
                2
              ],
              "note": "五级大九 Gmaj9（3-0-0-0-0-2）：含 ♯4 F♯ 与 9 音 A，两指开放把位"
            },
            {
              "roman": "Vmaj7",
              "rootSemi": 7,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Gmaj7(9)",
              "tones": [
                7,
                11,
                2,
                6,
                9
              ],
              "voicing": [
                3,
                0,
                0,
                0,
                0,
                2
              ],
              "note": "五级大九 Gmaj9（3-0-0-0-0-2）：含 ♯4 F♯ 与 9 音 A，两指开放把位"
            }
          ],
          "why": "C 利底亚（♯4=F♯）：旋律只用 C D E F♯ G A B，没有还原 F，♯4（F♯）共出现 5 次。第 1 小节两遍 C–E–F♯ 都停在 F♯ 上，第 2 小节 F♯–B–A 冲向高音区，第 3 小节直接从 F♯ 起句。和声 I–II–V：Cmaj7(9,♯11) 里 C、E、F♯ 是根音、三音与 ♯11，D7(9) 把 F♯ 收作三音，Gmaj7(9) 把 F♯ 变成大七度、把 B 收作大三度，正好接住第 3–4 小节的 F♯–D–B–A｜B–D–B。把 F♯ 弹成 F 就退回 C 大调。",
          "harmonyTip": "按 Cmaj7(9,♯11)（8-9-0-0-0-0）→ D7(9)（x-5-4-5-5-5）→ Gmaj7(9)（3-0-0-0-0-2）→ Gmaj7(9) 走。前两小节让 F♯ 在低音 C 与低音 D 的和弦里都发声，第 3–4 小节换 G 低音，旋律的 B 是大三度、F♯ 是大七度。即兴时把 F♯ 当目标音（C→E→F♯、F♯→G→A），别弹还原 F。",
          "research": {
            "sources": [
              "https://thinkspace.ac.uk/blog/a-lesson-in-modes-from-the-legend-of-zelda （ThinkSpace Education《A Lesson in Modes from The Legend of Zelda》：Saria's Song 属 Lydian，旋律从主音 F 进行到增四度 B）",
              "https://www.youtube.com/watch?v=ayBYqpeOAvQ （Ben Levin《Zelda Modes with Fake Dr. Levin: Lost Woods/Saria's Song in Lydian》：F Lydian，强调第 4 音 B）",
              "https://www.youtube.com/watch?v=m-Orh5jxQGE （In-Depth Analysis: Lost Woods/Saria's Song：F Lydian，旋律用 B♮ 而非 B♭）",
              "https://www.youtube.com/watch?v=NWVtb1DFYO0 （Ocarina of Time OST 曲目分析：Time Signature 2/4，Tempo 140，Section 1 = F Lydian）",
              "https://www.vgmusic.com/music/console/nintendo/n64/ （用户制谱：Lost Woods (7)=OoT-Lost_Woods.mid、Lost Woods (3) (v1.1)=lzsaria.mid、Lost Woods (4)=ZOOT64LostWood.mid）"
            ],
            "midiFiles": [
              "OoT-Lost_Woods.mid（vgmusic N64 区，Electro Piano 主旋律 T2 + Bass T4 + Strings T6 + Harp T5；4/4，tempo 413793µs≈145 BPM，tpb 960）：T2 自 beat 4.00 起：F5(.5) A5(.5) B5(.75) F5(.5) A5(.5) B5(.75) | F5(.5) A5(.5) B5(.5) E6(.5) D6(.75) B5(.5) C6(.5) | B5(.5) G5(.5) E5(2.0) D5(.5) E5(.5) G5(.5) E5(2.0)，下一句自 beat 20.00 起（正好 16 拍）。T6 Strings 在 beat 4–12 持续 C4–F4–A4（F 大三），beat 12–20 持续 C4–E4–G4（C 大三）；T4 低音 F3（beat 4–12）→ C3/E3（beat 12–20）",
              "ZOOT64LostWood.mid（vgmusic N64 区，Lost Woods (v2.0)；4/4，tempo 428571µs=140 BPM，tpb 480）：T1 自 beat 4.00 起音高/节奏与上者逐音一致（F5(.485) A5(.25) B5(1.0) F5(.5) A5(.5) B5(1.0) | F5(.5) A5(.5) B5(.5) E6(.5) D6(1.0) B5(.5) C6(.5) | B5(.5) G5(.5) E5(2.485) D5(.5) E5(.5) G5(.5) E5(2.485)）",
              "lzsaria.mid（vgmusic N64 区，Lost Woods (3) (v1.1)；2/2，tempo 214285µs，tpb 480）：T1 为慢速记谱，每个动机写作 F5(1) A5(1) B5(2)（1:1:2），音序与上两者完全一致（F A B F A B F A B E D B C B G E D E G E）"
            ],
            "verification": "1) 用自写 mido 解析器逐音导出 3 份独立 MIDI：OoT-Lost_Woods.mid 与 ZOOT64LostWood.mid 两种 4/4 记谱的音高与节奏（八分+八分+四分｜八分+八分+四分｜八分×4｜四分+八分+八分｜八分+八分+二分……）逐音一致；lzsaria.mid 是同一旋律的放大时值记谱（1:1:2），音序一致。2) 以原曲伴奏轨核对调式中心：Strings 轨在 16 拍里先 8 拍 F 大三（C–F–A）、后 8 拍 C 大三（C–E–G），低音 F3→C3/E3，主音 F 明确；旋律音集 {F,G,A,B,C,D,E} 相对 F 为 Lydian（♯4=B，无 B♭）。3) 与三篇独立乐理分析/曲目分析互证（ThinkSpace、Ben Levin、OoT OST 曲目分析均明确写 F Lydian，且都指出 B♮ 是识别关键；OST 分析另给出 2/4、140 BPM）。4) 自检：20 个音全部落在 F Lydian，♯4=B（s=6）出现 5 次（t=1、3、5、7、8，即第 1–3 小节每次 F–A–B 的 B 与第 2 小节 D–B–C 的 B），s 范围 0…+11，四小节均被使用，单声部无重叠。",
            "caveats": [
              "3 份 MIDI 均为 vgmusic.com 用户制谱（非官方谱），仅用于核对音高/时值，不随 Practice_Loop 分发。",
              "拍号记法在资料间不统一：OoT OST 曲目分析写 2/4、两份 4/4 MIDI 把 8 个两拍动机摊成 4 小节 4/4、lzsaria.mid 用 2/2。本卡采用 4/4 四小节记谱（时值等价，未改编旋律）；若卡片模板坚持严格 2/4 原谱，可把它读成 8 小节 2/4，音符 s/t/d 不变。",
              "最后一个 E5 的时值：OoT-Lost_Woods.mid 写 2.0 拍、ZOOT64LostWood.mid 与 lzsaria.mid 写约 2.49 拍（紧接下一句弱起 D5）；本卡取 2.5 拍并在 t=15.5 留 0.5 拍空隙，已把原曲下一句的弱起 D5 提前到 t=11.5 以保持四小节完整。",
              "旋律原本在 Ocarina of Time 中由 Electro Piano 声部演奏（F5–E6）；卡片相对音级 s 以 F=0 记谱，音区由主 agent 的合成器决定。",
              "网络分析中也有把它称作“Saria's Song”或“Lost Woods”的，两者在 OoT 原声里是同一段旋律（Lost Woods / Sacred Forest Meadow 共用）。"
            ]
          }
        },
        {
          "id": "lydian-3",
          "title": "试炼之山",
          "titleOrig": "Mt. Ordeals（試練の山 / Shiren no Yama）",
          "work": "最终幻想 IV（Final Fantasy IV，SFC/SNES，1991，Square）· 第 19 首原声「試練の山」；游戏中用于塞西尔登试炼之山（及霍布斯山 Mt. Hobs）",
          "composer": "植松伸夫（Nobuo Uematsu）",
          "origin": "acg",
          "kind": "原曲动机摘录",
          "section": "Verse 主段开头 4 小节（4/4，约 180 BPM；MIDI 中为第 16–32 拍，前 16 拍是 G♭ Lydian 的引子）",
          "sourceUrl": "https://www.hooktheory.com/theorytab/view/nobuo-uematsu/final-fantasy-iv---mount-ordeals",
          "confidence": "high",
          "tempoHint": 180,
          "notes": [
            {
              "s": 7,
              "t": 0,
              "d": 1
            },
            {
              "s": 7,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 3,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 4,
              "d": 1
            },
            {
              "s": 12,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 6,
              "d": 1
            },
            {
              "s": 9,
              "t": 7,
              "d": 1
            },
            {
              "s": 7,
              "t": 8,
              "d": 1
            },
            {
              "s": 6,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 10,
              "d": 4
            },
            {
              "s": 7,
              "t": 14,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 14.5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 15,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "adaptationNote": "原调 D Lydian，摘录《最终幻想 IV》试炼之山主段（Verse）开头 4 小节并移调到 C Lydian。原 MIDI 旋律记为断奏，本卡按相邻音的起点补齐为连奏时值（起拍与音高不变）；第 3–4 小节跨小节长音 G 规整为 4 拍，去掉了伴奏轨，旋律轨本身单音。",
          "progression": [
            {
              "roman": "Imaj7(♯11)",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "Cmaj7(9,♯11)",
              "tones": [
                0,
                4,
                7,
                11,
                2,
                6
              ],
              "voicing": [
                8,
                9,
                0,
                0,
                0,
                0
              ],
              "note": "♯11 色彩主和弦：1-3-5-7-9-♯11 六音齐全，开放把位（沿用定稿）"
            },
            {
              "roman": "II7",
              "rootSemi": 2,
              "quality": "7",
              "ext": "9",
              "symbol": "D7(9)",
              "tones": [
                2,
                6,
                9,
                0,
                4
              ],
              "voicing": [
                "x",
                5,
                4,
                5,
                5,
                5
              ],
              "note": "二级属九 D7(9)：三音 F♯ 就是 ♯4，不解决到 G，是 Lydian 的招牌 II（沿用定稿）"
            },
            {
              "roman": "Imaj7(♯11)",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "Cmaj7(9,♯11)",
              "tones": [
                0,
                4,
                7,
                11,
                2,
                6
              ],
              "voicing": [
                8,
                9,
                0,
                0,
                0,
                0
              ],
              "note": "♯11 色彩主和弦：1-3-5-7-9-♯11 六音齐全，开放把位（沿用定稿）"
            },
            {
              "roman": "II7",
              "rootSemi": 2,
              "quality": "7",
              "ext": "9",
              "symbol": "D7(9)",
              "tones": [
                2,
                6,
                9,
                0,
                4
              ],
              "voicing": [
                "x",
                5,
                4,
                5,
                5,
                5
              ],
              "note": "二级属九 D7(9)：三音 F♯ 就是 ♯4，不解决到 G，是 Lydian 的招牌 II（沿用定稿）"
            }
          ],
          "why": "C 利底亚（♯4=F♯）：全句只用 C E F♯ G A B 六个音。第 1 小节 G–G–G–G–F♯–E–F♯ 是“上邻音绕行”：F♯ 从上方半音包住 G，再落到大三度 E；第 3 小节 G 长延 4 拍后，第 4 小节 G–F♯–E–F♯ 再交代一次。和声 I–II 利底亚循环：Cmaj7(9,♯11) 把 F♯ 作 ♯11，第 1、3 小节的 G、F♯、E 都是和弦音；D7(9) 把 F♯ 收作三音，第 2 小节的 C、A 是它的和弦音（G 为 11 音、B 为 13 音），第 4 小节后半 F♯–E–F♯ 也是和弦音。把 F♯ 换成还原 F，绕行动机就退回 C 大调，Lydian 色彩随之消失。",
          "harmonyTip": "I–II 一小节一换：Cmaj7(9,♯11)（8-9-0-0-0-0）→ D7(9)（x-5-4-5-5-5）→ Cmaj7(9,♯11) → D7(9)。第 2 小节的 G、B 是 D7 的 11 音与 13 音，带过，让 C、A 落稳；即兴把 G–F♯–E–F♯ 当核心动机，F♯ 是 G 的上邻音，别弹还原 F。",
          "research": {
            "sources": [
              "https://www.hooktheory.com/theorytab/view/nobuo-uematsu/final-fantasy-iv---mount-ordeals （Hooktheory TheoryTab：Intro = G♭ Lydian 4/4 187 BPM [I64–II65]×2；Verse = D Lydian 4/4 182 BPM [I64–II65]×8，即每小节 D/A→E7/G♯；Chorus 转 F♯ Dorian）",
              "https://en.wikipedia.org/wiki/Music_of_Final_Fantasy_IV （原声曲目表第 19 首：試練の山 / Mt. Ordeals，作曲植松伸夫，1991）",
              "https://www.vgmusic.com/music/console/nintendo/snes/ （用户制谱 mounthob.mid，SNES 区标题 Mt. Ordeals）",
              "http://thefinalfantasy.net/ff4/music/ff4mountordeals.mid （另一站点下载的同数据 MIDI，经 md5/轨统计核对与 mounthob.mid 为同一文件：6 轨、T1 180 音、T2 1010 音、T3 822 音）",
              "https://finalfantasy.fandom.com/wiki/Mount_Ordeals （曲目说明：进行曲式打击乐 + 弦乐主题，并引用 FFIV 主旋律动机）"
            ],
            "midiFiles": [
              "mounthob.mid（vgmusic SNES 区，4/4，tempo 337078µs≈178 BPM，tpb 96）：T0 4/4；T2 E.Piano（prog 1）自 beat 0 起 16 拍为 G♭ Lydian 引子（F♯–A♯–C♯ 与 A♭–C–E♭ 分解和弦，对应 Hooktheory 的 G♭/D♭→A♭7/C），自 beat 16 起为 D 大三（F♯3 A3 D4 + D3）与 E–G–B–E 交替；T1 Strings（prog 48）自 beat 16 起给出旋律：16:A4(.67) 17:A4 17.5:A4 18:A4 18.5:G♯4 19:F♯4 19.5:G♯4 | 20:A4 21:D5 21.5:D5 22:C♯5 23:B4 | 24:A4 25.5:G♯4 26:A4（延至 30.3）| 30:A4 30.5:G♯4 31:F♯4 31.5:G♯4 32:A4（长音，下一句）；T3 为同旋律另一音色叠加"
            ],
            "verification": "1) 自写 mido 解析器导出 mounthob.mid：4/4，T1 与 T3 两条轨同奏同一旋律（E4–E5），自 beat 16 起 16 拍 = 主段第 1 句；音名 A4 A4 A4 A4 G♯4 F♯4 G♯4 | A4 D5 D5 C♯5 B4 | A4 G♯4 A4—— | A4 G♯4 F♯4 G♯4。音级集合 {A,B,C♯,D,F♯,G♯}（相对主音 D 为 s=7,9,11,12,4,6），无还原 G、无其他外音；♯4=G♯（s=6）出现 5 次（t=2.5、3.5、9.5、14.5、15.5）。摘录内没有出现 E 音（第 2 音），属正常省略，不影响调式判定。2) 与 Hooktheory TheoryTab 互证：Verse 明确标 D Lydian、4/4、182 BPM，和弦 [D/A – E7/G♯]（I64–II65）共 8 次，每小节一组；前 16 拍引子标 G♭ Lydian 187 BPM [G♭/D♭ – A♭7/C]，与 MIDI 引子和弦（F♯–A♯–C♯／A♭–C–E♭）逐音一致。3) 原声曲目与作曲信息经 Wikipedia《Music of Final Fantasy IV》曲目表核对（第 19 首「試練の山 / Mt. Ordeals」，植松伸夫，1991）。4) 自检：19 个音全部落在 D Lydian，s 范围 +4…+12（F♯4–D5），总发声 15.5/16 拍，四小节均被使用，单声部无重叠。",
            "caveats": [
              "现存的 mounthob.mid 与 thefinalfantasy.net 的 ff4mountordeals.mid 是同一份数据（不是两份独立制谱）；因此伴奏细节只有单一来源。",
              "伴奏和弦存在一处来源冲突：MIDI T2 把每小节的 II 级写成 E–G–B–E（E 小三和弦）、低音 D3→E3；Hooktheory 的 Verse 和弦写 E7/G♯（E–G♯–B–D，G♯ 在低音）。旋律本身毫无争议地使用 G♯（无还原 G），本卡以 Hooktheory 的 D Lydian 和声为准，并在 suggestedChords 用 E7(9)／E7(9)/A；若原曲和声其实是 Em，则本曲应描述为“D 大调 + 半音上邻音 G♯”，卡片按 Lydian 教学示例收录，置信度仍标 high（针对旋律/调式音集），并在此如实披露和声争议。",
              "MIDI 中旋律以断奏记谱（0.33–0.67 拍），本卡按起拍间隔规整为连奏四分/八分；起拍位置与原谱一致。",
              "原曲 Verse 是 8 小节循环（[D/A–E7/G♯]×8，Hooktheory 记 8 次）；本卡只摘前 4 小节，第 4 小节末停在属和弦 E7/A 的挂留感上、A4 旋律音被下一句第一拍的 A4 接走（摘录窗口内以休止补齐）。",
              "原曲第 3–4 小节的长 A4 在 MIDI 里从 26.0 延续到 30.3 拍（4.3 拍），本卡规整为 4.0 拍。"
            ]
          }
        },
        {
          "id": "lydian-4",
          "title": "恶棍镇",
          "titleOrig": "Rogueport（日：ゴロツキタウン）",
          "work": "纸片马里奥 RPG / 千年之门（Paper Mario: The Thousand-Year Door / ペーパーマリオRPG，GameCube，2004，Nintendo）· 枢纽镇 Rogueport 主题曲（Nintendo Switch 2024 重制版沿用）",
          "composer": "Yuka Tsujiyoko（辻横由佳）、Yoshito Hirano〔Hooktheory 署名；Super Mario Wiki 曲目信息栏写 Composed by: Unknown〕",
          "origin": "acg",
          "kind": "改编",
          "section": "主题主段（Intro and Verse，A Lydian）第 1 句 4 小节（4/4，约 145 BPM；对应 fan 钢琴 MIDI 第 16–32 拍）",
          "sourceUrl": "https://www.mariowiki.com/Rogueport_(theme)",
          "confidence": "medium",
          "tempoHint": 145,
          "notes": [
            {
              "s": 7,
              "t": 0,
              "d": 0.5
            },
            {
              "s": 9,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 2.5,
              "d": 0.125
            },
            {
              "s": 2,
              "t": 2.625,
              "d": 0.125
            },
            {
              "s": 0,
              "t": 2.75,
              "d": 0.25
            },
            {
              "s": 11,
              "t": 3,
              "d": 0.5
            },
            {
              "s": 9,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 4,
              "d": 2
            },
            {
              "s": 9,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 7,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 8,
              "d": 3.5
            },
            {
              "s": 9,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 12,
              "d": 1.5
            },
            {
              "s": 9,
              "t": 13.5,
              "d": 0.25
            },
            {
              "s": 11,
              "t": 13.75,
              "d": 0.25
            },
            {
              "s": 9,
              "t": 14,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 14.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 15,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "adaptationNote": "原调 A Lydian，改编自 bitmidi 用户《Rogueport》钢琴缩编第 16–32 拍的右手上声部：去掉左手琶音、平行三/六度下声部与八度叠奏，整理为单声部并移调到 C Lydian。旋律节奏与第 1 小节 C–D–C 装饰音保留；旋律取自非官方 fan 缩编。",
          "progression": [
            {
              "roman": "Imaj7(♯11)",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "Cmaj7(9,♯11)",
              "tones": [
                0,
                4,
                7,
                11,
                2,
                6
              ],
              "voicing": [
                8,
                9,
                0,
                0,
                0,
                0
              ],
              "note": "♯11 色彩主和弦：1-3-5-7-9-♯11 六音齐全，开放把位（沿用定稿）"
            },
            {
              "roman": "II7",
              "rootSemi": 2,
              "quality": "7",
              "ext": "9",
              "symbol": "D7(9)",
              "tones": [
                2,
                6,
                9,
                0,
                4
              ],
              "voicing": [
                "x",
                5,
                4,
                5,
                5,
                5
              ],
              "note": "二级属九 D7(9)：三音 F♯ 就是 ♯4，不解决到 G，是 Lydian 的招牌 II（沿用定稿）"
            },
            {
              "roman": "Imaj7(♯11)",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "Cmaj7(9,♯11)",
              "tones": [
                0,
                4,
                7,
                11,
                2,
                6
              ],
              "voicing": [
                8,
                9,
                0,
                0,
                0,
                0
              ],
              "note": "♯11 色彩主和弦：1-3-5-7-9-♯11 六音齐全，开放把位（沿用定稿）"
            },
            {
              "roman": "II7(13)",
              "rootSemi": 2,
              "quality": "7",
              "ext": "9·13",
              "symbol": "D7(9,13)",
              "tones": [
                2,
                6,
                9,
                0,
                4,
                11
              ],
              "voicing": [
                10,
                12,
                10,
                11,
                0,
                0
              ],
              "note": "D9 再加 13 音 B（Lydian 大七度），比 D7(9) 更亮更饱满；10–12 品按点 + 空弦 B/e（食指 10 品横按 E-A-D，G 弦 11、A 弦 12）"
            }
          ],
          "why": "C 利底亚（♯4=F♯）：旋律用齐 C D E F♯ G A B，但 F♯ 只出现两次、共 1 拍。第 1 小节 G–A–B–C–D 上行后回落，第 3 小节 G 停 3.5 拍；两处 F♯ 都在 D7 上：第 2 小节末 E–F♯ 上行，第 4 小节 G–F♯–G 围绕 ♯4 回转。和声 I–II 利底亚循环：Cmaj7(9,♯11)（第 1、3 小节）把 F♯ 作 ♯11，D7(9) 与 D7(9,13)（第 2、4 小节）都把 F♯ 作三音，后者的 B 是 13 音；第 2 小节的 G 在 D7 上停 2 拍，是 11 音色彩。把 F♯ 换成还原 F 就退回 C 大调。",
          "harmonyTip": "I–II 利底亚循环：Cmaj7(9,♯11)（8-9-0-0-0-0）→ D7(9)（x-5-4-5-5-5）→ Cmaj7(9,♯11) → D7(9,13)（10-12-10-11-0-0，空弦带出 13 音与 9 音）。G 在 D7 上当作 11 音带过，第 4 小节 B、A、F♯ 分别是 13、5、3 音；即兴抓 E–F♯ 与 G–F♯–G，别弹还原 F。",
          "research": {
            "sources": [
              "https://www.mariowiki.com/Rogueport_(theme) （Super Mario Wiki 曲目条目：Key = A Lydian, E Ukrainian Dorian, B Dorian；BPM 145；Time signature 4/4；Composed by: Unknown；首次登场 Paper Mario: The Thousand-Year Door 2004）",
              "https://www.hooktheory.com/theorytab/view/yuka-tsujiyoko-and-yoshito-hirano/rogueport （Hooktheory TheoryTab：Intro and Verse = A Lydian，4/4，144 BPM；开头 I9sus4(add13) – V，随后 [I – II42(no5)]×4 → V → [I – II42(no5)]×2 → [I – iv°64]×2 …，即 [A – B7/A] 循环；Pre-Chorus 转 E Dorian，Chorus E Dorian，Instrumental 回 A Lydian）",
              "https://www.mariowiki.com/Rogueport （地名多语言表：日文 ゴロツキタウン，简体中文 恶棍镇）",
              "https://www.ninsheetmusic.org/browse/series/PaperMario （NinSheetMusic 有 Rogueport 官方曲目改编谱条目，仅作存在性佐证，未下载）",
              "https://bitmidi.com/paper-mario-the-thousandyear-door-rogueport-mid （bitmidi 用户上传 Rogueport.mid，uploads/83832.mid，用于提取旋律音高/节奏）"
            ],
            "midiFiles": [
              "bitmidi uploads/83832.mid（Paper Mario The ThousandYear Door - Rogueport.mid，tpb 1024，单轨钢琴缩编 + 1 空轨，n=2020 音符，0–484 拍）：第 1–4 小节（0–16 拍）为 A 持续琶音引子（A1 低音 + A/C♯/E 分解，含 D♯ 经过音）；第 5–8 小节（16–32 拍）右手上声部：16:E4(.5) 16.5:F♯4 17:G♯4 17.5:A4 18:B4 18.5:A4(.12) 18.64:B4(.12) 18.76:A4(.25) 19:G♯4 19.5:F♯4 | 20:E4（下垫琶音 C♯3 G♯3 C♯4 F♯4）22:F♯4 22.5:B4 23:C♯5 23.5:D♯5 | 24:G♯4+E5(3.5) 27.5:A4+F♯5 | 28:B4+G♯5(1.5) 29.5:F♯5(.25) 29.75:G♯5(.25) 30:F♯5 30.5:E5 31:D♯5 31.5:E5；第 9–12 小节（32–48 拍）为三度平行上行的 A Lydian 音阶模进（D♯5→E6→C♯5），第 13 小节起重复"
            ],
            "verification": "1) 调式与曲目信息：Super Mario Wiki「Rogueport (theme)」明确把 Key 标为 A Lydian（并列 E Ukrainian Dorian / B Dorian），BPM 145，4/4；Hooktheory TheoryTab 把 Intro and Verse 标为 A Lydian 4/4 144 BPM，核心进行为 [I – II42(no5)] 循环 = A – B7/A。两条独立来源一致。2) 音高核对：解析 bitmidi 钢琴缩编，取第 16–32 拍右手上声部，得 24 个音：E4 F♯4 G♯4 A4 B4 (A B A) G♯4 F♯4 | E4 F♯4 B4 C♯5 D♯5 | E5 F♯5 | G♯5 F♯5 G♯5 F♯5 E5 D♯5 E5。相对主音 A：{0,2,4,6,7,9,11} 全部出现，♯4=D♯（s=6）恰在 t=7.5、15.0；无还原 D、无 F♮。s 范围 0…+11，四小节均被使用，单声部无重叠、总发声 16.0 拍。3) 同缩编第 9–12 小节（32–48 拍）的上声部为 D♯5–D♯5–E5–E5–F♯5–F♯5–G♯5–G♯5–A5–A5–B5–C♯6–D♯6–E6→D6–D6–C♯6… 的 A Lydian 音阶模进，与 A Lydian 判定一致。",
            "caveats": [
              "置信度 medium：调式（A Lydian）由 MarioWiki + Hooktheory 两条独立来源确认，但本卡旋律来自 bitmidi 用户钢琴缩编（非官方谱）的右手上声部；该缩编把旋律与伴奏、平行三/六度双音、八度叠加混写在一轨里，我按上声部拆成单声部并去掉了左手琶音与平行下声部（见 adaptationNote）。",
              "缩编第 1–8 拍引子含有 G4（还原 G）与 A7 色彩和声，但第 16–32 拍选段内没有任何调外音；MarioWiki 也注明同一主题含 E Ukrainian Dorian、B Dorian 段落，本卡只取 A Lydian 主段。",
              "作曲者署名不一致：Hooktheory 记 Yuka Tsujiyoko & Yoshito Hirano；Super Mario Wiki 曲目信息栏写 Composed by: Unknown（MarioWiki 的角色/地点页与部分资料把 PMTTD 音乐归于辻横由佳）。",
              "t=2.5–2.75 的 A–B–A 装饰音在缩编中记作 0.12+0.12+0.24 拍（十六分三连音感），本卡按 0.125+0.125+0.25 记谱；如卡片合成器不做 1/8 拍以下分辨率，可把它简化成 A–B–A 三个十六分或直接删去装饰、只保留 A4 八分音符（旋律骨架 E F♯ G♯ A B … 不变）。",
              "BPM：MarioWiki 145、Hooktheory 144，tempoHint 取 145。"
            ]
          }
        },
        {
          "id": "lydian-5",
          "title": "星尘原野",
          "titleOrig": "Stardust Fields（Stardust Fields Area 64）",
          "work": "马里奥与路易吉 RPG：超级明星传奇（Mario & Luigi: Superstar Saga，GBA，2003，AlphaDream / Nintendo）· 星尘原野（Beanbean 王国边境）区域 BGM",
          "composer": "下村阳子（Yoko Shimomura）",
          "origin": "acg",
          "kind": "原曲动机摘录",
          "section": "主段（Clarinet 单簧管主旋律）第 3–6 小节，即 MIDI 中单簧管轨 beat 16–32（4/4，约 108 BPM 的 4 小节 = 16 拍；跳过 beat 8–15 含半音经过音的首句）",
          "sourceUrl": "https://www.hooktheory.com/theorytab/view/yoko-shimomura/superstar-saga---stardust-fields",
          "confidence": "medium",
          "tempoHint": 108,
          "notes": [
            {
              "s": 7,
              "t": 0,
              "d": 0.25
            },
            {
              "s": 9,
              "t": 0.25,
              "d": 0.25
            },
            {
              "s": 7,
              "t": 0.5,
              "d": 0.25
            },
            {
              "s": 6,
              "t": 0.75,
              "d": 0.25
            },
            {
              "s": 4,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 1.5,
              "d": 0.25
            },
            {
              "s": 9,
              "t": 1.75,
              "d": 0.25
            },
            {
              "s": 7,
              "t": 2,
              "d": 0.25
            },
            {
              "s": 6,
              "t": 2.25,
              "d": 0.25
            },
            {
              "s": 4,
              "t": 2.5,
              "d": 2
            },
            {
              "s": 4,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 7,
              "d": 0.25
            },
            {
              "s": 9,
              "t": 7.25,
              "d": 0.25
            },
            {
              "s": 11,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 8,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 8.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 9,
              "d": 1
            },
            {
              "s": 7,
              "t": 10,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 10.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 11,
              "d": 1.5
            },
            {
              "s": 12,
              "t": 12.5,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 13,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 9,
              "t": 14,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 14.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 15,
              "d": 0.75
            }
          ],
          "adaptationNote": "原调 D♭ Lydian，摘录《星尘原野》单簧管主旋律第 3–6 小节（跳过含半音经过音的首句）并移调到 C。原轨断奏按起拍补齐为连奏、删去两处装饰倚音，末音保留 0.75 拍；原曲的合成主奏叠加、马林巴和弦与 Tuba 低音已去，单声部化。",
          "progression": [
            {
              "roman": "Imaj7(♯11)",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "Cmaj7(9,♯11)",
              "tones": [
                0,
                4,
                7,
                11,
                2,
                6
              ],
              "voicing": [
                8,
                9,
                0,
                0,
                0,
                0
              ],
              "note": "♯11 色彩主和弦：1-3-5-7-9-♯11 六音齐全，开放把位（沿用定稿）"
            },
            {
              "roman": "Imaj7(♯11)",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "Cmaj7(9,♯11)",
              "tones": [
                0,
                4,
                7,
                11,
                2,
                6
              ],
              "voicing": [
                8,
                9,
                0,
                0,
                0,
                0
              ],
              "note": "♯11 色彩主和弦：1-3-5-7-9-♯11 六音齐全，开放把位（沿用定稿）"
            },
            {
              "roman": "iii11",
              "rootSemi": 4,
              "quality": "m7",
              "ext": "9·11",
              "symbol": "Em11",
              "tones": [
                4,
                7,
                11,
                2,
                6,
                9
              ],
              "voicing": [
                0,
                0,
                0,
                0,
                0,
                2
              ],
              "note": "Em11 六音齐全的开放把位版本（0-0-0-0-0-2，仅按 1 弦 2 品）；定稿旧指型 x-7-5-7-7-5 缺五音 B，未收录"
            },
            {
              "roman": "Imaj7(♯11)",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "Cmaj7(9,♯11)",
              "tones": [
                0,
                4,
                7,
                11,
                2,
                6
              ],
              "voicing": [
                8,
                9,
                0,
                0,
                0,
                0
              ],
              "note": "♯11 色彩主和弦：1-3-5-7-9-♯11 六音齐全，开放把位（沿用定稿）"
            }
          ],
          "why": "C 利底亚（♯4=F♯）：全句走遍 C D E F♯ G A B 七音，没有还原 F，♯4（F♯）共出现 7 次、约 4.75 拍，是 G 之外最醒目的音。第 1 小节两次 G–A–G–F♯–E 把 F♯ 当下行经过音落到大三度 E 上；第 2 小节 E–F♯–D–E–F♯–G–A–B 先落后升，把 9 音 D 到大七度 B 一一亮出；第 3 小节两度停在 F♯ 上（1 拍与 1.5 拍），第 4 小节 C–B–G–A–G–F♯ 最终收在 ♯4。和声以 Cmaj7(9,♯11)（I）为主、第 3 小节换 Em11（iii），两者都把 F♯ 收作 ♯11 或 9 音；把 F♯ 弹成还原 F 就退回 C 大调。",
          "harmonyTip": "整段主要踩 Cmaj7(9,♯11)（8-9-0-0-0-0），第 3 小节换 Em11（0-0-0-0-0-2）再回来，让 F♯ 一直留在和声里。第 1–2 小节八分/十六分音符要轻，第 3 小节的长音 F♯ 与第 4 小节末的 F♯ 是目标音；即兴时抓 G–F♯–E 三音列，始终弹 F♯、不要弹还原 F。",
          "research": {
            "sources": [
              "https://www.hooktheory.com/theorytab/view/yoko-shimomura/superstar-saga---stardust-fields （Hooktheory TheoryTab：Chorus = D♭ Lydian，4/4，108 BPM；和弦 [I – I64]×11 → I – II → [I – I64]×12 → I，即 [D♭ – D♭/A♭] 持续后接 D♭–E♭）",
              "https://www.mariowiki.com/Stardust_Fields_Area_64 （Super Mario Wiki 曲目条目：Composed by Yoko Shimomura；Key D♭ major；首次登场 Mario & Luigi: Superstar Saga 2003）",
              "https://themushroomkingdom.net/media/mlss/mid （The Mushroom Kingdom：Mario & Luigi Superstar Saga MIDI 列表，含 Stardust Fields）",
              "https://www.vgmusic.com/music/console/nintendo/gba/ （vgmusic GBA 区 StardustFields.mid，与 TMK 的 mlss_stardust_fields.mid 经轨统计比对为同一数据：tpb 960、len 76.3s、T2 Clarinet 236 音、T5 Tuba 116 音）"
            ],
            "midiFiles": [
              "StardustFields.mid（vgmusic GBA 区，sequenced with Anvil Studio；tempo 560748µs≈107 BPM，tpb 960，无拍号 meta、按 4/4 记）：T2 Clarinet（prog 71，range A♭3–D♭5，236 音，首音 beat 8）为主旋律，T3/T4 Square Lead 与 T6–T9 Marimba 为叠奏/和弦，T5 Tuba（prog 58，range E♭1–D♭2）自 beat 8 起 D♭2/A♭1 每拍交替——D♭ 持续低音。Clarinet 逐小节：beat 8–12（首句，含 A/B 半音经过）G4 A♭4 A4 A♭4—D♭5 B4 B♭4；beat 12–16 A♭4 G4 A♭4 B♭4 (G4) A♭4 F4 G4；beat 16–20 A♭4 B♭4 A♭4 G4 F4 A♭4 B♭4 A♭4 G4 F4；beat 20–24 F4 G4 E♭4 F4 G4 A♭4 B♭4 C5；beat 24–28 A♭4 F4 G4 (G4) A♭4 F4 G4；beat 28–32 D♭5 C5 A♭4 B♭4 A♭4 G4；beat 40–44 起首句变奏重现（A4/B4 再次出现）"
            ],
            "verification": "1) 用 mido 解析 StardustFields.mid：4/4（按 8 拍/2 小节一循环核对），tempo 107 BPM ≈ Hooktheory 108 BPM；Tuba 低音轨 beat 8 起为 D♭2、A♭1 每拍交替（I–I64 持续），主音 D♭ 明确。2) 选段 beat 16–32（Clarinet 第 3–6 小节）逐音落在 {D♭, E♭, F, G, A♭, B♭, C} = 相对 D♭ 的 Lydian [0,2,4,6,7,9,11]；♯4=G（s=6）出现 7 次（t=0.75、2.25、5、6.5、9、11、15），无 G♭（还原 G 才是本曲音阶音）。3) 与 Hooktheory 互证：D♭ Lydian、4/4、108 BPM、和弦 [D♭ – D♭/A♭] 反复并在末尾出现 D♭–E♭（大 II 级，与 Lydian 的 II=E♭ 大三一致）。4) 与 Super Mario Wiki「Stardust Fields Area 64」核对作曲者（Yoko Shimomura）与出处（Superstar Saga, 2003）；MarioWiki 的 Key 栏写 “D♭ major”，而实际旋律与 Hooktheory 分析都显示为带 ♯4（G♮）的 D♭ Lydian（详见 caveats）。5) 自检：30 个音全部调内、单声部无重叠、四小节均被使用、s 范围 +2…+12（E♭4–D♭5），总发声 15.75/16 拍。",
            "caveats": [
              "置信度 medium：调式判定（D♭ Lydian）依据 Hooktheory 分析 + 自己解析的唯一一份 MIDI（vgmusic 与 TMK 为同一文件，非两份独立制谱）；没有找到第二份独立 MIDI 互证。Super Mario Wiki 的 Key 栏写作 “D♭ major”（很可能按调号/主音记），若按 D♭ 大调理解则旋律里的 G♮（♯4）无法解释——本卡按 D♭ Lydian 收录并在 why 中说明。",
              "选段为 Clarinet 轨 beat 16–32（第 3–6 小节）；该曲主段首句（beat 8–16）含 A♮、B♮ 等半音经过音，不在严格 Lydian 内，故未选。选段内全部音均为调内音。",
              "MIDI 中无拍号 meta，4/4 依据每小节 4 拍循环、Tuba 每拍交替与 Hooktheory 的 4/4 判定；原轨所有音符记作断奏（0.25–0.75 拍），本卡按起拍间隔补齐为连奏（唯一例外是最后一音 G4 保留原记谱 0.75 拍，留 0.25 拍空隙），并删去 2 处 1/12 拍装饰倚音（见 adaptationNote）。",
              "第 3 小节 suggestedChords 的 Fm7(9,11) 是吉他和声替代建议，原曲该处仍为 D♭ 持续低音；主 agent 如只想要原曲和声，四小节全用 D♭maj7(9,♯11) 亦成立（第 4 小节末可加 E♭7(9) 对应原曲的 D♭→E♭）。",
              "BPM：MIDI 107、Hooktheory 108，tempoHint 取 108。"
            ]
          }
        }
      ]
    },
    {
      "id": "ionian",
      "name": "Ionian",
      "zh": "伊奥尼亚（自然大调）",
      "order": 2,
      "color": "#c2410c",
      "characteristic": "♮7",
      "characteristicText": "还原七度（♮7，导音）",
      "scale": [
        0,
        2,
        4,
        5,
        7,
        9,
        11
      ],
      "badge": {
        "major": "Imaj7",
        "majorExt": "9",
        "minor": "IIImaj7",
        "minorExt": "9"
      },
      "phrases": [
        {
          "title": "Green Greens（绿绿草原）",
          "titleOrig": "グリーングリーンズ（Green Greens）",
          "work": "星のカービィ（Kirby's Dream Land，1992，Game Boy）· 第一关 Green Greens 主题曲；后收录于《星之卡比 超级豪华版》《任天堂明星大乱斗》系列等",
          "composer": "Jun Ishikawa（石川淳）",
          "origin": "acg",
          "kind": "原曲动机摘录",
          "section": "开头 C 大调主段（A 段）第 1–4 小节（4/4，弱起 1 拍 + 3 小节，含回到主音的完全终止）",
          "sourceUrl": "https://www.vgmusic.com/music/console/nintendo/gameboy/KirbyDreamLand-GreenGreens.mid",
          "confidence": "high",
          "notes": [
            {
              "s": -5,
              "t": 0,
              "d": 0.75
            },
            {
              "s": -5,
              "t": 0.75,
              "d": 0.25
            },
            {
              "s": 0,
              "t": 1,
              "d": 3
            },
            {
              "s": 0,
              "t": 4,
              "d": 0.75
            },
            {
              "s": 4,
              "t": 4.75,
              "d": 0.25
            },
            {
              "s": 7,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 9,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 7,
              "d": 1
            },
            {
              "s": 4,
              "t": 8,
              "d": 0.75
            },
            {
              "s": 7,
              "t": 8.75,
              "d": 0.25
            },
            {
              "s": 5,
              "t": 9,
              "d": 1
            },
            {
              "s": 2,
              "t": 10,
              "d": 0.75
            },
            {
              "s": 4,
              "t": 10.75,
              "d": 0.25
            },
            {
              "s": 2,
              "t": 11,
              "d": 1
            },
            {
              "s": 4,
              "t": 12,
              "d": 0.75
            },
            {
              "s": 2,
              "t": 12.75,
              "d": 0.25
            },
            {
              "s": 0,
              "t": 13,
              "d": 3
            }
          ],
          "tempoHint": 174,
          "adaptationNote": "原调即 C 大调《Green Greens》（星之卡比，1992，石川淳）；摘开头主段 1 拍弱起 + 3 小节共 16 拍，整体下移八度记谱，附点八分 + 十六分切分与长音原样保留，音级不变。",
          "id": "ionian-1",
          "progression": [
            {
              "roman": "Imaj7",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Cmaj7(9)",
              "tones": [
                0,
                4,
                7,
                11,
                2
              ],
              "voicing": [
                "x",
                3,
                0,
                0,
                0,
                0
              ],
              "note": "主和弦 Cmaj9：1–3–5–7–9 全在自然大调内；第 1 小节弱起 G–G 后落在主音 C 长音上"
            },
            {
              "roman": "vi7",
              "rootSemi": 9,
              "quality": "m7",
              "ext": "9",
              "symbol": "Am7(9)",
              "tones": [
                9,
                0,
                4,
                7,
                11
              ],
              "voicing": [
                "x",
                0,
                5,
                5,
                0,
                0
              ],
              "note": "关系小和弦 Am9；第 2 小节 C–E–G–C–B–A–G 全部落在 Am9 的和弦音 / 9 音上"
            },
            {
              "roman": "ii7",
              "rootSemi": 2,
              "quality": "m7",
              "ext": "9",
              "symbol": "Dm7(9)",
              "tones": [
                2,
                5,
                9,
                0,
                4
              ],
              "voicing": [
                "x",
                5,
                3,
                5,
                5,
                5
              ],
              "note": "ii 级 Dm9：第 3 小节 E–G–F–D–E–D 里 F 是 ♭3、D 是根音、E 是 9 音，G 是经过的 11 音（区别于 Lydian 的 ♯4 F♯）"
            },
            {
              "roman": "Imaj7(13)",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9·13",
              "symbol": "Cmaj7(9,13)",
              "tones": [
                0,
                4,
                7,
                11,
                2,
                9
              ],
              "voicing": [
                8,
                5,
                7,
                0,
                0,
                0
              ],
              "note": "I 级 Cmaj7(9,13)：末小节 E–D–C 正好是 3–9–1，稳稳落回主音 C；导音 B 已在第 2 小节经过"
            }
          ],
          "why": "整句 C D E F G A B 七个自然音一个不少，没有变化音。第 1 小节弱起 G–G 上行到主音 C 并长延 3 拍；第 2 小节 C–E–G–C 分解主和弦后以 C–B–A–G 回落，B 正是 Am7(9) 的九音；第 3 小节在 Dm7(9) 上 E–G–F–D–E–D，把 ♮4（F，和弦 ♭3）夹在 G 与 D 之间；第 4 小节 E–D–C 在 Cmaj7(9,13) 上落回主音。把 F 升成 F♯ 就偏 Lydian，把 B 降成 B♭ 就偏 Mixolydian。",
          "harmonyTip": "伴奏用开放把位走 I–vi–ii–I：Cmaj7(9)（x-3-0-0-0-0）→ Am7(9)（x-0-5-5-0-0）→ Dm7(9)（x-5-3-5-5-5）→ Cmaj7(9,13)（8-5-7-0-0-0）。重拍压在第 1、4 小节的 C 长音上；即兴先抓五声 C D E G A，再刻意点出 B→C（7→1）与 F→E（4→3）两处半音解决，别把 F 弹成 F♯、B 弹成 B♭。",
          "research": {
            "sources": [
              "https://www.vgmusic.com/music/console/nintendo/gameboy/KirbyDreamLand-GreenGreens.mid",
              "https://www.vgmusic.com/music/console/nintendo/gameboy/kirbyadventure-greengreens.mid",
              "https://www.vgmusic.com/music/console/nintendo/snes/Kss_Green_Greens.mid",
              "https://wikirby.com/wiki/Green_Greens_(theme)",
              "https://en.wikipedia.org/wiki/Kirby%27s_Dream_Land"
            ],
            "midiFiles": [
              "acg/KirbyDreamLand-GreenGreens.mid（vgmusic Game Boy 区，用户制谱，Kirby's Dream Land 版；tempo 174，4/4）— T11 'PAN FLUTE'（另有 T12 Echo、T13 Crystal、T1 Recorder 高八度重复）自 beat 19.00 起：G5(.75) G5(.25) C6(3.0) | C6(.75) E6(.25) G6(.5) C7(.5) B6(.5) A6(.5) G6(1.0) | E6(.75) G6(.25) F6(1.0) D6(.75) E6(.25) D6(1.0) | E6(.75) D6(.25) C6(3.0)，下一句自 beat 35.00 起（正好 16 拍）；伴奏 T3/T4 吉他分解与 T8 贝斯：G7(18–20) → C(20–28) → Dm7(28–30，D/A 低音 + A/C + 旋律 F) → G/D(30–32，D G B + 旋律 D–E–D) → C(32–36)",
              "acg/Kss_Green_Greens.mid（vgmusic SNES 区，NoteWorthy Composer 用户制谱，Kirby Super Star 版；tempo 180）— T8 自 beat 19.00 起为同一旋律：G5(.74) G5(.24) C6(2.75) | C6(.74) E6(.24) G6(.49) C7(.49) B6(.49) A6(.49) G6(.83) | E6(.74) G6(.24) F6(.83) D6(.74) E6(.24) D6(.83) | E6(.74) D6(.24) C6(2.75)，音高与节奏型逐音一致",
              "acg/kirbyadventure-greengreens.mid（vgmusic Game Boy 区，Kirby's Adventure 版；tempo 180，format 0）— ch2 自 beat 23.00 起为同一旋律整体低半音（原曲该版本比 C 大调低半音，记作 B 大调）：F#5(.49) F#5(.24) B5(1.99) | F#5(.49) B5(.24) D#6(.24) F#6(.24) B6(.24) A#6(.24) G#6(.24) F#6(.99) | D#6(.74) F#6(.24) E6(.99) C#6(.74) D#6(.24) C#6(.99) | D#6(.74) C#6(.24) B5(2.49) —— 音级关系（5 5 1 | 1 5 1 3 5 1 7 6 5 | 3 5 4 2 3 2 | 3 2 1）与 GB/SNES 版完全相同"
            ],
            "verification": "1) 用 mido 自写脚本对三份独立 MIDI（Kirby's Dream Land GB、Kirby Super Star SNES、Kirby's Adventure NES）逐音符导出：GB 版与 SNES 版的音高、节奏型（附点八分+十六分、八分、四分、长音）与 16 拍长度逐音一致；NES 版整体低半音、音级关系完全一致（第三份独立佐证）。2) WiKirby『Green Greens (theme)』条目 Composition 段明确写：『Green Greens is a very upbeat theme that starts in the key of C major』，并注明原版作曲 Jun Ishikawa（Kirby's Dream Land, 1992）。3) 按 C 大调检验本乐句：19 个音的相对音级 s ∈ {−5,0,2,4,5,7,9,11,12} → 音级 C D E F G A B 全部 7 个自然音都出现（C×3、D×3、E×4、F×1、G×4、A×1、B×1），无任何调外音；主音 C 在 t=1（3 拍）与 t=13（3 拍）长延；♮4=F（t=9，Dm7 三音）与 ♮7=B（t=6，级进经过 C→B→A→G）都出现。4) 伴奏轨给出的 G7→C→Dm7→G→C 进行全部由 C 大调自然音构成，逐音对照旋律无冲突音。",
            "caveats": [
              "origin='acg' 为游戏曲（任天堂 HAL 研究所《星之卡比》系列）；非 Touhou。原曲后半段会转入 C 小调，但本卡片只摘录开头 C 大调主段的 4 小节完整终止句。",
              "本轮重新复核了多首 Touhou 候选（见 report.md §3）：信仰は儚き人間の為に 等 14 份制谱一致的『E 大调音集』实为 C# 和声小调的关系大调（DB 定调 C#m），不能作 Ionian；蓬莱伝説 为 A 大调但主段含导和弦经过音 E♯（且两句中一句缺 4 级音）；妖精大戦争 ～ Fairy Wars 的 C# 大调段在 3 份制谱中含 ♭3/♭7 蓝调经过音。均不如 Green Greens 干净、可核对。",
              "所用 3 份 MIDI 为 vgmusic.com 用户投稿制谱（匿名/未注册用户），非官方谱；仅作核对，不随 Practice_Loop 分发。",
              "旋律在 GB 版中由 PAN FLUTE 担任，记谱为 G5–C7（高音区）；卡片整体下移一个八度（G4–C6，s=−5…+12，主音记作 C5=0 或 C4=0 均可行），音级与节奏不变。"
            ]
          }
        },
        {
          "id": "ionian-2",
          "title": "宁静的日子（Peaceful Days）",
          "titleOrig": "やすらぎの日々（Peaceful Days）",
          "work": "超时空之轮（Chrono Trigger，SFC/SNES，1995，Square）· A.D.1000 千年祭的城镇 BGM（游戏内曲名『やすらぎの日々』，英文圈常称 Peaceful Days）",
          "composer": "光田康典（Yasunori Mitsuda）",
          "origin": "acg",
          "kind": "原曲动机摘录",
          "section": "主旋律开头第 1–4 小节（= fan MIDI 中 Flute 主奏轨自 beat 12.0 起 16 拍；前 12 拍为引子）",
          "sourceUrl": "https://www.vgmusic.com/music/console/nintendo/snes/04_Peaceful_Days_v1.1.mid",
          "confidence": "high",
          "tempoHint": 86,
          "notes": [
            {
              "s": -5,
              "t": 0,
              "d": 1
            },
            {
              "s": 4,
              "t": 1,
              "d": 1
            },
            {
              "s": 5,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 3,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 4,
              "d": 1.5
            },
            {
              "s": 2,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 6,
              "d": 2
            },
            {
              "s": -5,
              "t": 8,
              "d": 1
            },
            {
              "s": 4,
              "t": 9,
              "d": 1
            },
            {
              "s": 5,
              "t": 10,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 10.5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 11,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 12,
              "d": 3
            },
            {
              "s": 9,
              "t": 15,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "adaptationNote": "原调 B 大调；取主奏长笛开头 4 小节（16 拍），整体下移八度记谱，C 调记谱比原调高半音；音高、时值、起拍原样保留，只做单声部化（去伴奏与对位）。",
          "progression": [
            {
              "roman": "Imaj7",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Cmaj7(9)",
              "tones": [
                0,
                4,
                7,
                11,
                2
              ],
              "voicing": [
                "x",
                3,
                0,
                0,
                0,
                0
              ],
              "note": "主和弦 Cmaj9（x-3-0-0-0-0）：开放把位五音齐全，最稳的 I（沿用定稿）"
            },
            {
              "roman": "V7",
              "rootSemi": 7,
              "quality": "7",
              "ext": "9",
              "symbol": "G7(9)",
              "tones": [
                7,
                11,
                2,
                5,
                9
              ],
              "voicing": [
                3,
                0,
                0,
                0,
                0,
                1
              ],
              "note": "属九 G9（3-0-0-0-0-1）：开放把位，导音 B→C 半音解决（沿用定稿）"
            },
            {
              "roman": "Imaj7",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Cmaj7(9)",
              "tones": [
                0,
                4,
                7,
                11,
                2
              ],
              "voicing": [
                "x",
                3,
                0,
                0,
                0,
                0
              ],
              "note": "主和弦 Cmaj9（x-3-0-0-0-0）：开放把位五音齐全，最稳的 I（沿用定稿）"
            },
            {
              "roman": "iii7(11)",
              "rootSemi": 4,
              "quality": "m7",
              "ext": "11",
              "symbol": "Em7(11)",
              "tones": [
                4,
                7,
                11,
                2,
                9
              ],
              "voicing": [
                0,
                0,
                0,
                2,
                0,
                3
              ],
              "note": "三级小七加 11 音 A：E G B D A（0-0-0-2-0-3，两指）；9 音为 F（♭9）偏紧张，故用 11"
            }
          ],
          "why": "原调 B 大调，C 调记谱：18 个音恰好用满 C D E F G A B 七个自然音，没有变化音。第 1、3 小节完全重复：G–E–F–E–D–C 从属音 G 起句下行，F→E 是 4→3 的半音解决；第 2 小节在 V7（G7(9)）上 G–D–D 停在五音 D 两拍；第 4 小节换 iii7(11)（Em7(11)），G 长延 3 拍后以 A–B 上行顶到导音 B（♮7）收尾，把解决留给下一句第 1 拍的主音 C。把 F 升成 F♯ 即偏 Lydian，把 B 降成 B♭ 即偏 Mixolydian。",
          "harmonyTip": "按卡片走 I–V7–I–iii7：Cmaj7(9)（x-3-0-0-0-0）→ G7(9)（3-0-0-0-0-1）→ Cmaj7(9) → Em7(11)（0-0-0-2-0-3）。第 4 小节的 A–B 是 6→7 上行，即兴时把 B 当导音咬住，下一句第 1 拍（或循环回到第 1 小节时）解决到 C，同时点出 F→E（4→3）与 B→C（7→1）。",
          "research": {
            "sources": [
              "https://www.vgmusic.com/music/console/nintendo/snes/04_Peaceful_Days_v1.1.mid（vgmusic SNES 区用户制谱，tempo 86；含 Flute 主奏 T3、Choir/Pad T2、Strings T4、Acoustic Bass T5 等；本卡片逐音来源）",
              "https://www.hooktheory.com/theorytab/view/yasunori-mitsuda/peaceful-days（Hooktheory：Key B Major、4/4、Tempo 85 BPM、Melody Range F#4–B5、98% Diatonic）",
              "https://musescore.com/starsoarer/scores/2901416（MuseScore 钢琴谱信息：Key B major / G♯ minor、30 小节；该页对 curl 返回 403，内容取自搜索结果摘要）"
            ],
            "midiFiles": [
              "midi/chrono_peaceful_days.mid = vgmusic 04_Peaceful_Days_v1.1.mid（tpb 240，tempo 86，4/4）— T3「Flute」beat 12.00 起：F#5(1.0) D#6(1.0) E6(.5) D#6(.5) C#6(.5) B5(.5) | F#6(1.5) C#6(.5) C#6(2.0) | F#5(1.0) D#6(1.0) E6(.5) D#6(.5) C#6(.5) B5(.5) | F#6(3.0) G#6(.5) A#6(.5)；同一时刻 T5 贝斯：B1(2) G#1(2) | C#2(2) F#1(2) | B1(2) G#1(2) | D#2(2) A#1(2)；T4 弦乐/钢琴给出 B–G#m–C#m–F#–B–G#m–D#m 的分解"
            ],
            "verification": "1) 用 mido 把 vgmusic 的 04_Peaceful_Days_v1.1.mid 逐轨导出：主奏 Flute（T3）在 beat 12–60 奏出完整主旋律（48 拍），本卡片取 beat 12.0–28.0（16 拍）下移八度记谱，s = −5,+4,+5,+4,+2,0 | +7,+2,+2 | −5,+4,+5,+4,+2,0 | +7,+9,+11。2) 同曲 T5 贝斯在这 16 拍为 B(2) G#(2) | C#(2) F#(2) | B(2) G#(2) | D#(2) A#(2)，T4 内声部为 B 大三/D#m 等自然和弦，据此定出建议和弦。3) 调式自检：18 个音的相对音级集合 {0,2,4,5,7,9,11} 七音齐全、零调外音；主音 B（s=0）在第 1 小节末（t=3.5）与第 3 小节末（t=11.5）各出现；节拍合计 16.0。4) Hooktheory 独立给出 B Major、4/4、85 BPM、旋律音域 F#4–B5——与本 MIDI 主旋律下移一个八度后的音域（F#4 起、A#5 收，下一句峰值 B5）吻合；MuseScore 谱也标 B major / G♯ minor。",
            "caveats": [
              "来源为 vgmusic 用户制谱 MIDI（非官方谱）；Hooktheory / MuseScore 只用于核对调性、速度与音域，未逐音对照官方乐谱（该曲无公开官方五线谱）。",
              "本卡片用的是主旋律的「前句」第 1–4 小节，句尾停在导音 A#（♮7）而不是主音 B；主音 B 由第 1、3 小节的 Bmaj7 与低音 B 确立。想要落到主音 B 的收束句可改用第 9–12 小节（G#–F#–G#–F#–C#–E | … | B 长延 4 拍），但那一句没有 A#（导音），七音不全。",
              "原曲主奏为高音长笛音区（F#5–A#6），卡片整体下移一个八度到 F#4–A#5；节奏为四分/附点四分/二分与八分，未做简化。",
              "建议和弦是「每小节一个和弦」的简化：原曲第 1、3 小节是 B→G#m（各 2 拍一换）、第 2 小节是 C#m→F#（各 2 拍）、第 4 小节是 D#m（后半低音转 A#）；逐拍原和声见 midiFiles 说明。"
            ]
          }
        },
        {
          "id": "ionian-3",
          "title": "真新镇（Pallet Town）",
          "titleOrig": "マサラタウンのテーマ（Pallet Town Theme）",
          "work": "宝可梦 红·绿·蓝·皮卡丘（Pokémon Red/Green/Blue/Yellow，Game Boy，1996，Game Freak）· 真新镇（マサラタウン）BGM；后重编于火红·叶绿、Let's Go! 皮卡丘/伊布及动画/电影",
          "composer": "増田順一（Junichi Masuda）",
          "origin": "acg",
          "kind": "原曲动机摘录",
          "section": "主旋律 8 小节主题（原曲 ch2 主奏声道）的后半句第 5–8 小节，16 拍，完整终止于主音 G（对应 nayuki 逐通道转写 MIDI 的 beat 16–32）",
          "sourceUrl": "https://www.nayuki.io/res/transcription-of-pokemon-game-boy-music/pokemon-rgby-pallet-town-music.mid",
          "confidence": "high",
          "tempoHint": 121,
          "notes": [
            {
              "s": 7,
              "t": 0,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": 11,
              "t": 3,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 9,
              "t": 4,
              "d": 1.5
            },
            {
              "s": 7,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 6,
              "d": 2
            },
            {
              "s": 5,
              "t": 8,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 8.5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 9,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 10,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 10.5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 11,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 12,
              "d": 2
            },
            {
              "s": 0,
              "t": 14.5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 15,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "adaptationNote": "原调 G 大调；取 8 小节主题后半句（第 5–8 小节），整体下移八度记谱，C 调记谱比原调高纯四度；只留主旋律声道（去对位与低音），第 8 小节长音 C 记 2 拍加半拍休止，再接 C–D–E 弱起。",
          "progression": [
            {
              "roman": "Imaj7",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Cmaj7(9)",
              "tones": [
                0,
                4,
                7,
                11,
                2
              ],
              "voicing": [
                "x",
                3,
                0,
                0,
                0,
                0
              ],
              "note": "主和弦 Cmaj9（x-3-0-0-0-0）：开放把位五音齐全，最稳的 I（沿用定稿）"
            },
            {
              "roman": "vi7",
              "rootSemi": 9,
              "quality": "m7",
              "ext": "9",
              "symbol": "Am7(9)",
              "tones": [
                9,
                0,
                4,
                7,
                11
              ],
              "voicing": [
                "x",
                0,
                5,
                5,
                0,
                0
              ],
              "note": "关系小和弦 Am9（x-0-5-5-0-0）：I 的最佳替代，可做 I–vi（沿用定稿）"
            },
            {
              "roman": "IVmaj7",
              "rootSemi": 5,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Fmaj7(9)",
              "tones": [
                5,
                9,
                0,
                4,
                7
              ],
              "voicing": [
                1,
                0,
                2,
                0,
                1,
                0
              ],
              "note": "下属 Fmaj9（1-0-2-0-1-0）：开放把位，含自然四度 F 与 9 音 G（沿用定稿）"
            },
            {
              "roman": "Imaj7",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Cmaj7(9)",
              "tones": [
                0,
                4,
                7,
                11,
                2
              ],
              "voicing": [
                "x",
                3,
                0,
                0,
                0,
                0
              ],
              "note": "主和弦 Cmaj9（x-3-0-0-0-0）：开放把位五音齐全，最稳的 I（沿用定稿）"
            }
          ],
          "why": "原调 G 大调，C 调记谱：全句 23 个音用满 C D E F G A B 七个自然音，最后长延 2 拍落回主音 C。第 1 小节在 Cmaj7(9) 上 G–F–E–D–C–B–B–C，B 是大七度（♮7）并紧接回 C；第 2 小节落到 vi7（Am7(9)）的 A 长音再回 G；第 3 小节在 IVmaj7（Fmaj7(9)）上 F–E–D–C 与 G–F–E–D 双下行，把 ♮4（F，和弦根音）夹在 E 与 G 之间；第 4 小节 C 长音后 C–D–E 弱起接回开头。F 升成 F♯ 即偏 Lydian，把 B 换成 B♭ 即偏 Mixolydian。",
          "harmonyTip": "伴奏照卡片走 I–vi–IV–I：Cmaj7(9)（x-3-0-0-0-0）→ Am7(9)（x-0-5-5-0-0）→ Fmaj7(9)（1-0-2-0-1-0）→ Cmaj7(9)（x-3-0-0-0-0）。即兴先用五声 C D E G A 打底，再刻意补 B→C（7→1）与 F→E（4→3）两处半音解决；第 4 小节末两拍弹薄托住 C–D–E 弱起，或把 C 和弦按满整小节自然循环。",
          "research": {
            "sources": [
              "https://www.nayuki.io/page/transcription-of-pokemon-game-boy-music（nayuki『Transcription of Pokémon Game Boy music』；本曲 MIDI：https://www.nayuki.io/res/transcription-of-pokemon-game-boy-music/pokemon-rgby-pallet-town-music.mid；PDF 谱：同上目录 pokemon-rgby-pallet-town-music.pdf；按 GB 三声道逐通道转写，标注 tempo 121、调 G、4/4）",
              "https://www.everyonepiano.cn/Number-15961.html（人人钢琴网『マサラタウンのテーマ-真新镇之歌』双手简谱，1=G，4/4，♩=96，Arranged by Michael Tai，共 2 页；右手旋律与 nayuki Channel 2 逐音对应）",
              "https://www.hooktheory.com/theorytab/view/nintendo/pokemon-red-and-blue---pallet-town（Hooktheory：Key G Major、4/4、Tempo 118–119 BPM、100% Diatonic）",
              "https://www.vgmusic.com/music/console/nintendo/gameboy/PkmRB-Pallet.mid 与 https://www.vgmusic.com/music/console/nintendo/gameboy/pallettown.mid（vgmusic Game Boy 区两份同人 MIDI：前者 4 轨，T1 为对位声部、T2 为主旋律高八度；后者把主旋律单独记在 T1）"
            ],
            "midiFiles": [
              "midi/nayuki_rgby-pallet-town-music.mid（nayuki 转写；tpb 192，tempo 121，key G，4/4）— T2「Channel 2」beat 16.00 起：D6(.5) C6(.5) B5(.5) D6(.5) G6(.5) F#6(.5) F#6(.5) G6(.5) | E6(1.5→1.24 断奏) D6(.5) D6(2.0→1.24 断奏) | C6 B5 A5 G5 D6 C6 B5 A5（均 .5）| G5(1.5→1.24) 休止 G5(.5) A5(.5) B5(.5)",
              "midi/pkm_pallet_rb.mid（= vgmusic PkmRB-Pallet.mid；T2 为主旋律高八度，音序与 nayuki 相同，第 8 小节长音记为 2.5 拍后接 G–A–B 弱起）",
              "midi/pkm_pallet_2.mid（= vgmusic pallettown.mid；T1 单独记主旋律低八度，第 5–7 小节与 nayuki 一致，第 8 小节把 G 记为整小节 3.75 拍、无弱起）"
            ],
            "verification": "1) nayuki MIDI 逐通道导出：Channel 2 在 beat 16–32 为 D6 C6 B5 D6 G6 F#6 F#6 G6 | E6(1.5) D6(.5) D6(2) | C6 B5 A5 G5 D6 C6 B5 A5 | G5(1.5) 休止 G5(.5) A5(.5) B5(.5)（第 8 小节长音 nayuki 记附点四分 1.5 拍 + 休止，EOP 简谱记二分 2.0 拍 + 八分休止）。2) EOP 简谱第 5–8 小节右手：5 4 3 5 1̇ 7 7 1̇ | 6· 5 5 – | 4 3 2 1 5 4 3 2 | 1̇ – 0 1 2 3（1=G），与 nayuki 逐音一致（仅第 8 小节长音记 2 拍）。3) vgmusic PkmRB-Pallet.mid 的 T2 与 pallettown.mid 的 T1 给出同一音序（第 8 小节弱起起拍同为 2.5/3.0/3.5）。4) Hooktheory 标 G Major、100% Diatonic。5) 调式自检：下移八度后 23 个音的 s ∈ {0,2,4,5,7,9,11} 七音齐全、零调外音，主音 G（s=0）在 t=0 与 t=12.0–14.0 长延；实响 15.5 拍（含 0.5 拍原谱休止）。",
            "caveats": [
              "来源均为用户制谱（nayuki 逐通道转写、EOP 网友钢琴改编、vgmusic 网友 MIDI）而非任天堂官方谱；三者音高一致，仅第 8 小节长音时值记法略有出入（见 adaptationNote）。",
              "原曲 G 大调、实机速度约 121 BPM（Hooktheory 118–119）；EOP 钢琴谱为教学改编、速度降到 ♩=96，卡片 tempoHint 取 121，可按编曲需要调整。",
              "只取 8 小节主题的后半句（第 5–8 小节）；前半句（第 1–4 小节：D–C–B–A–G–E–F#–E | D–B–G–G–A–B | C–F#–G–A | B–C–B–A）同样全自然音且连续 16 拍，但句尾停在 2 级 A（半终止），故未选作主卡片。",
              "主旋律在 Game Boy 原声里是 ch2 高音区（D6–G6），ch1 另有一条对位声部（本卡片未收）；nayuki MIDI 与 vgmusic 的 PkmRB-Pallet.mid 保留了两条，EOP 钢琴谱右手取的是 ch2。"
            ]
          }
        },
        {
          "id": "ionian-4",
          "title": "宝可梦中心（Pokémon Center）",
          "titleOrig": "ポケモンセンター（Pokémon Center）",
          "work": "宝可梦 金·银·水晶（Pokémon Gold/Silver/Crystal，Game Boy Color，1999–2000，Game Freak）· 宝可梦中心（回复点）BGM；该旋律与红·绿·蓝·皮卡丘版同源，后于心金·魂银、ORAS 等历代重编",
          "composer": "増田順一（Junichi Masuda）",
          "origin": "acg",
          "kind": "原曲动机摘录",
          "section": "B 段（副歌）前半 4 小节：nayuki 16 小节转写编号第 9–12 小节（MIDI beat 32–48，原音区 C#5–A5），即「F#–A | G–A–G–F#–E | C#–E | F#–G–F#–E–D」的完全终止句（结尾在 V7 上把导音 C# 保持 2 拍后落回主音 D）",
          "sourceUrl": "https://www.nayuki.io/res/transcription-of-pokemon-game-boy-music/pokemon-gsc-pokemon-center-music.mid",
          "confidence": "high",
          "tempoHint": 127,
          "notes": [
            {
              "s": 4,
              "t": 0,
              "d": 2
            },
            {
              "s": 7,
              "t": 2,
              "d": 2
            },
            {
              "s": 5,
              "t": 4,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 6,
              "d": 2
            },
            {
              "s": 11,
              "t": 8,
              "d": 2
            },
            {
              "s": 2,
              "t": 10,
              "d": 2
            },
            {
              "s": 4,
              "t": 12,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 12.5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 13,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 14,
              "d": 2
            }
          ],
          "adaptationNote": "原调 D 大调；取 B 段前半 4 小节（第 9–12 小节）主旋律，整体下移八度记谱，C 调记谱比原调低全音；按谱面拍点补足 GB 断奏空隙，只留单声部（去对位琶音与低音），不增删音符。",
          "progression": [
            {
              "roman": "Imaj7",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Cmaj7(9)",
              "tones": [
                0,
                4,
                7,
                11,
                2
              ],
              "voicing": [
                "x",
                3,
                0,
                0,
                0,
                0
              ],
              "note": "主和弦 Cmaj9（x-3-0-0-0-0）：开放把位五音齐全，最稳的 I（沿用定稿）"
            },
            {
              "roman": "IVmaj7",
              "rootSemi": 5,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Fmaj7(9)",
              "tones": [
                5,
                9,
                0,
                4,
                7
              ],
              "voicing": [
                1,
                0,
                2,
                0,
                1,
                0
              ],
              "note": "下属 Fmaj9（1-0-2-0-1-0）：开放把位，含自然四度 F 与 9 音 G（沿用定稿）"
            },
            {
              "roman": "V7",
              "rootSemi": 7,
              "quality": "7",
              "ext": "9",
              "symbol": "G7(9)",
              "tones": [
                7,
                11,
                2,
                5,
                9
              ],
              "voicing": [
                3,
                0,
                0,
                0,
                0,
                1
              ],
              "note": "属九 G9（3-0-0-0-0-1）：开放把位，导音 B→C 半音解决（沿用定稿）"
            },
            {
              "roman": "Imaj7",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Cmaj7(9)",
              "tones": [
                0,
                4,
                7,
                11,
                2
              ],
              "voicing": [
                "x",
                3,
                0,
                0,
                0,
                0
              ],
              "note": "主和弦 Cmaj9（x-3-0-0-0-0）：开放把位五音齐全，最稳的 I（沿用定稿）"
            }
          ],
          "why": "原调 D 大调，C 调记谱：14 个音用到 C D E F G B 六个自然音，缺 6 音 A，没有变化音。第 1 小节在 Imaj7（Cmaj7(9)）上 E–G 长音亮出主和弦三音与五音；第 2 小节在 IVmaj7（Fmaj7(9)）上 F–G–F–E–D，把 ♮4（F，和弦根音）与 9 音 G 摆出来，长音 D 是 13 音色彩；第 3 小节换 V7（G7(9)），B 长音 2 拍正是导音 B（♮7）落在和弦三音上，随后经 D 下行；第 4 小节回到 Imaj7，E–F–E–D–C（3–4–3–2–1）长延 2 拍落回主音 C。F 升成 F♯ 即偏 Lydian，B 换成 B♭ 即偏 Mixolydian。",
          "harmonyTip": "伴奏走 I–IV–V7–I：Cmaj7(9)（x-3-0-0-0-0）→ Fmaj7(9)（1-0-2-0-1-0）→ G7(9)（3-0-0-0-0-1）→ Cmaj7(9)（x-3-0-0-0-0）。第 2 小节长音 D 当 F 和弦的 13 音来听；第 3 小节 B 长音是 G7 的三音，即兴时咬住导音 B→C（7→1）与 F→E（4→3）两处半音解决，别把 F 弹成 F♯。",
          "research": {
            "sources": [
              "https://www.nayuki.io/page/transcription-of-pokemon-game-boy-music（nayuki 逐通道转写；GSC Pokémon Center MIDI：https://www.nayuki.io/res/transcription-of-pokemon-game-boy-music/pokemon-gsc-pokemon-center-music.mid；PDF 谱：同目录 pokemon-gsc-pokemon-center-music.pdf；标注 tempo 127、调 D、4/4、16 小节循环）",
              "https://www.flutenotes.ph/2016/01/pokemon-center-theme.html（FluteNotes 字母谱：『F# // A // G A G F#E C# // E // F# G F# E D』，与本卡片 B 段前半逐音一致）",
              "https://www.kalimbatabs.net/kalimba-tabs-tutorials/pokemon-center-pokemon-gold-silver/（KalimbaTabs『Pokemon Center (Pokémon Gold & Silver)』：Easy 版与 Hard 版都含同一 B 段旋律）",
              "https://www.roovemusic.com/scoreflip/scores/pokemon-center（ScoreFlip D 大调版：『opens D A D A G F# E C# … finishes on D』；E 大调版：『opens E B E B A G# F# D# … finishes on E』，均 4/4、19 小节、115 BPM）"
            ],
            "midiFiles": [
              "midi/nayuki_gsc-pokemon-center-music.mid（nayuki 转写；tpb 192，tempo 127，key D，4/4）— T2「Channel 2」beat 32.00 起：F#5(1.75→写 2.0) A5(1.75→2.0) | G5(.49) A5(.49) G5(.49) F#5(.49) E5(1.75→2.0) | C#5(1.75→2.0) E5(1.75→2.0) | F#5(.49) G5(.49) F#5(.49) E5(.49) D5(1.75→2.0)；同曲 T3「Channel 3」低音 beat 32–48：F#3–A3 | G3–B3 | E3–G3 | F#3–A3（即 D/F# | G | A7/E | D/F#）",
              "完整 16 小节旋律（Channel 2，nayuki 编号）：1–8 小节 D–A–D–A–G–F# | E–C#…A–E | C#–A–C#–F#–E–C# | D–F#…A–E（×2，第二遍第 8 小节 D→D–E）；9–16 小节 F#–A | G–A–G–F#–E | C#–E | F#–G–F#–E–D | F#–A | G–F#–G–A–B | A–G–F#–G | F#–G–F#–E–D（本卡片取 9–12 小节）"
            ],
            "verification": "1) nayuki GSC MIDI 逐通道导出：Channel 2（主旋律）在 beat 32–48 为 F#5(2.0) A5(2.0) | G5(.5) A5(.5) G5(.5) F#5(.5) E5(2.0) | C#5(2.0) E5(2.0) | F#5(.5) G5(.5) F#5(.5) E5(.5) D5(2.0)（含 GB 断奏缩短，已按拍点补足）；把同一 PDF 五线谱转成 PNG 目视核对 Channel 2 第 9–12 小节（以及全 16 小节），与 MIDI 一致。2) FluteNotes 字母谱与 KalimbaTabs（Easy/Hard 两版）独立给出同一条 B 段旋律：F# A | G A G F# E | C# E | F# G F# E D。3) roovemusic ScoreFlip 的 D 大调 / E 大调两份谱都注明 4/4、以 D A D A G F# E C# 开头并收于主音，确认同曲同调（D 大调）且开头音序与 nayuki Channel 2 一致。4) 调式自检：下移八度后 14 个音的 s ∈ {0,2,4,5,7,11} ⊂ D 大调，零调外音；导音 C#（s=11）在 t=8.0 起保持 2 拍；主音 D（s=0）在 t=14.0 起长延 2 拍；全句 16.0 拍、四小节连续。",
            "caveats": [
              "本句只用到六声音阶（D E F# G A C#），缺 6 级 B；这是原曲 B 段前半的真实写法（B 在 B 段后半「G–F#–G–A–B」的长音上才出现），并非漏记。同一 B 段后半（第 13–16 小节：F#–A | G–F#–G–A–B | A–G–F#–G | F#–G–F#–E–D）七音中只缺导音 C#——两半各缺一个音，所以卡片选含 ♮7（C#，导音）且落回主音 D 的前半。",
              "来源为 nayuki 逐通道转写（含 PDF 与 MIDI）及数个网友简谱/卡林巴谱，非官方谱；各来源对断奏/连奏的记法略有差异，音高与起拍一致。",
              "金·银版 BGM 与红·绿·蓝·皮卡丘版『ポケモンセンター』同源（nayuki 注明 GSC 的 ch1/ch2 与 RGBY 版音高节奏相同，仅音量/声像不同）；金·银版音乐由増田順一与一之瀬剛共同担当，部分资料把 GSC 版一并署名两人，旋律本身出自増田順一的红·绿版。",
              "建议和弦是「每小节一个和弦」的写法：原曲低音/和声依次为 D/F#（F#–A）→ G（G–B）→ A7/E（E–G，配旋律 C#–E）→ D/F#（F#–A，末拍 G→E 导向下一段），单和弦卡片写成 Imaj7(9)–IVmaj7(9)–V7–Imaj7(9)；第 2 小节的 E 长音是 G 和弦上的 6/13 音（覆盖率 50%），若想提高和弦音覆盖可换 Em7（ii7，75%）。",
              "原 MIDI 速度 127 BPM（GSC 实机）；部分重编/改编谱为 115–128 BPM。"
            ]
          }
        },
        {
          "id": "ionian-5",
          "title": "哆啦A梦之歌（小叮当）",
          "titleOrig": "ドラえもんのうた（Doraemon no Uta）",
          "work": "TV 动画《哆啦A梦》（ドラえもん，朝日电视台版，1979–2005）初代片头曲（1979 年发行，大杉久美子原唱）；中文翻唱版《小叮当》（范晓萱）沿用同一旋律",
          "composer": "菊池俊輔（Shunsuke Kikuchi）· 作词：楠部工／ばばすすむ",
          "origin": "acg",
          "kind": "原曲动机摘录",
          "section": "结尾段（B 段/副歌）第 13–16 小节：「アン アン アン とっても だいすき ドラえもん」（中文翻唱版对应「Ang Ang Ang 小叮当帮我实现所有的愿望」）；EOP 简谱第 13–16 小节，1=C、4/4、♩=108",
          "sourceUrl": "https://www.everyonepiano.cn/Number-6044.html",
          "confidence": "medium",
          "tempoHint": 108,
          "notes": [
            {
              "s": 9,
              "t": 0,
              "d": 1
            },
            {
              "s": 7,
              "t": 1,
              "d": 1
            },
            {
              "s": 5,
              "t": 2,
              "d": 2
            },
            {
              "s": 2,
              "t": 4,
              "d": 1
            },
            {
              "s": 11,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 9,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 9,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 7,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 8,
              "d": 1
            },
            {
              "s": 7,
              "t": 9,
              "d": 0.5
            },
            {
              "s": 9,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 10,
              "d": 1.5
            },
            {
              "s": 2,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 12,
              "d": 4
            }
          ],
          "adaptationNote": "原调 D 大调；据网友钢琴改编简谱（1=C）第 13–16 小节转写，C 调记谱比原调低全音；只留单声部旋律（去左手伴奏），第 2 小节取 6 个直八分的写法。",
          "progression": [
            {
              "roman": "IVmaj7",
              "rootSemi": 5,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Fmaj7(9)",
              "tones": [
                5,
                9,
                0,
                4,
                7
              ],
              "voicing": [
                1,
                0,
                2,
                0,
                1,
                0
              ],
              "note": "下属 Fmaj9（1-0-2-0-1-0）：开放把位，含自然四度 F 与 9 音 G（沿用定稿）"
            },
            {
              "roman": "V7",
              "rootSemi": 7,
              "quality": "7",
              "ext": "9",
              "symbol": "G7(9)",
              "tones": [
                7,
                11,
                2,
                5,
                9
              ],
              "voicing": [
                3,
                0,
                0,
                0,
                0,
                1
              ],
              "note": "属九 G9（3-0-0-0-0-1）：开放把位，导音 B→C 半音解决（沿用定稿）"
            },
            {
              "roman": "V7",
              "rootSemi": 7,
              "quality": "7",
              "ext": "9",
              "symbol": "G7(9)",
              "tones": [
                7,
                11,
                2,
                5,
                9
              ],
              "voicing": [
                3,
                0,
                0,
                0,
                0,
                1
              ],
              "note": "属九 G9（3-0-0-0-0-1）：开放把位，导音 B→C 半音解决（沿用定稿）"
            },
            {
              "roman": "Imaj7",
              "rootSemi": 0,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Cmaj7(9)",
              "tones": [
                0,
                4,
                7,
                11,
                2
              ],
              "voicing": [
                "x",
                3,
                0,
                0,
                0,
                0
              ],
              "note": "主和弦 Cmaj9（x-3-0-0-0-0）：开放把位五音齐全，最稳的 I（沿用定稿）"
            }
          ],
          "why": "原调 D 大调，C 调记谱：全句 16 个音恰好用满 C D E F G A B 七个自然音，最后 F–G–A–E–D–C（4–5–6–3–2–1）落回主音 C 并保持 4 拍。第 1 小节在 IVmaj7（Fmaj7(9)）上 A–G–F，F 长延 2 拍（♮4，和弦根音）；第 2 小节 D→B 大六度上跳把 B 推到全句最高音，B 是 V7（G7(9)）的三音，也是 ♮7 导音；第 3 小节仍在 G7(9) 上走过 F–G–A–E–D，接到第 4 小节 Cmaj7(9) 的 C 长音。F 升成 F♯ 即偏 Lydian，B 换成 B♭ 即偏 Mixolydian。",
          "harmonyTip": "伴奏就走 | Fmaj7(9)（1-0-2-0-1-0）| G7(9)（3-0-0-0-0-1）| G7(9) | Cmaj7(9)（x-3-0-0-0-0）| 的 IV–V7–V7–I。即兴时咬住第 2 小节的 B（G7 的三音），顺 A–G–F–E–D 下行回到 C；结尾 C 长音上可弹 F–G–C 分解收尾。",
          "research": {
            "sources": [
              "https://www.everyonepiano.cn/Number-6044.html（人人钢琴网『Doraemons Theme Song / 小叮当』双手简谱，1=C，4/4，♩=108，Arranged by 撸猫大侠，1 页；本卡片第 13–16 小节的直接来源）",
              "https://www.everyonepiano.cn/Number-572.html（人人钢琴网『ドラえもんのうた / Doraemon no Uta』双手简谱，1=C，4/4，♩=96，2 页；其第 16–18 小节（=本卡片第 14–16 小节）给出同音序 2 7·6 5·6 5 4 | 0 5·6 3· 2 | 1 – – –）",
              "https://www.everyonepiano.cn/Number-7827.html（人人钢琴网『小叮当 / Doraemon no Uta』简谱，1=D，4/4，♩=96，附中文歌词；第 13–16 小节与 1=C 版首调唱名逐音一致：6 5 4 – | 2 76 56 54 | (4) 56 3· 2 | 1 – – –）",
              "https://www.nonstop2k.com/midi-files/29309-yamano-satoko-doraemon-no-uta-doraemon-ost-midi.html（非官方 MIDI 目录页：标注 Yamano Satoko 版 ドラえもんのうた Key D Major、Tempo 121；该页对 curl 返回 403，信息取自搜索结果摘要）"
            ],
            "verification": "1) 三份 EOP 简谱（1=C 两份、1=D 一份）的第 13–16 小节首调唱名逐音一致：6 5 4 – | 2 76 56 54（4 延音至下一小节）| 4 56 3· 2 | 1 – – –，转成相对级数（1=C）：A G F | D B A G A G F | F G A E D | C；三个版本只是八度/装饰记法不同（1=D 版与 1=C 版首调唱名相同）。2) 1=C、♩=96 版第 16–18 小节写作 2 7·6 5·6 5 4 | 0 5·6 3· 2 | 1 – – –，与 1=C、♩=108 版 2 76 56 54 | (4) 56 3· 2 | 1 – – – 对比：音序与起拍完全一致，差别只在附点节奏记法与第 15 小节第 1 拍用休止还是延音线。3) 目视读取 EOP 预览简谱 PNG（放大后逐音核对数字、音区点、减时线、延音线）。4) 调式自检：16 个音的 s ∈ {0,2,4,5,7,9,11}，七音齐全、零调外音；主音 C（s=0）在 t=12.0 起长延 4 拍；全句 16.0 拍连续。",
            "caveats": [
              "来源是网友钢琴改编简谱（含伴奏配置与八度选择），非官方乐谱；《ドラえもんのうた》1979 年原曲为 D 大调（本卡片按 1=C 简谱记级数，是移调记谱而非原调）。",
              "歌曲并非全曲严格自然音：B 段前半（EOP 第 12 小节）出现 ♯4（2 3 ♯4 2 5 –）作副属和弦色彩，前 4 小节（「いっぱいあるけど」）在三份简谱间音高也有出入；本卡片只取三版一致的、零调外音的结尾 4 小节。",
              "第 14 小节有两种节奏写法（6 个直八分 vs 附点八分 + 十六分）、第 15 小节第 1 拍有延音/休止两种写法，在各简谱间有出入；卡片取较干净且占多数的直八分 + 延音线写法（见 adaptationNote）。",
              "本曲是动画歌曲而非游戏/Touhou 曲；B 段前半带 ♯4 的副属色彩说明整首歌属于「带离调的 Ionian 歌曲」，但所选 4 小节本身是纯自然音 Ionian，且 IV–V7–I 终止清楚。"
            ]
          }
        }
      ]
    },
    {
      "id": "mixolydian",
      "name": "Mixolydian",
      "zh": "混合利底亚",
      "order": 3,
      "color": "#b03a48",
      "characteristic": "♭7",
      "characteristicText": "降七度（♭7）",
      "scale": [
        0,
        2,
        4,
        5,
        7,
        9,
        10
      ],
      "badge": {
        "major": "V7",
        "majorExt": "9",
        "minor": "VII7",
        "minorExt": "9"
      },
      "phrases": [
        {
          "title": "陆行鸟主题曲",
          "titleOrig": "チョコボのテーマ",
          "work": "Final Fantasy III（最终幻想 III，1990）· 旋律初出 Final Fantasy II（1988）",
          "composer": "植松伸夫（Nobuo Uematsu）",
          "origin": "acg",
          "kind": "原曲动机摘录",
          "section": "A 段第 1 句：官方谱第 1–4 小节（原曲开头 4 小节主题，16 拍）",
          "sourceUrl": "https://x.com/sem_sep/status/1256040645426216965",
          "confidence": "high",
          "tempoHint": 154,
          "notes": [
            {
              "s": 7,
              "t": 0,
              "d": 1
            },
            {
              "s": 4,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": -3,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 3,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 4,
              "d": 1
            },
            {
              "s": 0,
              "t": 5,
              "d": 1
            },
            {
              "s": 4,
              "t": 6,
              "d": 1.5
            },
            {
              "s": 2,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 8,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 8.5,
              "d": 0.25
            },
            {
              "s": 2,
              "t": 8.75,
              "d": 0.25
            },
            {
              "s": 0,
              "t": 9,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 10,
              "d": 1.5
            },
            {
              "s": -2,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 12,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 12.5,
              "d": 0.25
            },
            {
              "s": 4,
              "t": 12.75,
              "d": 0.25
            },
            {
              "s": 7,
              "t": 13,
              "d": 0.5
            },
            {
              "s": 9,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 14,
              "d": 2
            }
          ],
          "adaptationNote": "原调 G Mixolydian；摘取 FF3 版 A 段第 1 句 4 小节（官方免费谱与 FF3 OSV 钢琴 MIDI 逐音一致），音高与节奏原样保留；C 调记谱比原调低纯五度，和声第 3–4 小节改配 B♭maj7(9)–Gm7(9)。",
          "noteNamesInC": [
            "G4",
            "E4",
            "C4",
            "A3",
            "G4",
            "E4",
            "C4",
            "E4",
            "C4",
            "E4",
            "D4",
            "C4",
            "C4",
            "D4",
            "C4",
            "B♭3",
            "C4",
            "B♭3",
            "C4",
            "C4",
            "E4",
            "G4",
            "A4",
            "B♭4"
          ],
          "originalKey": "G Mixolydian",
          "originalNotes": [
            "D5",
            "B4",
            "G4",
            "E4",
            "D5",
            "B4",
            "G4",
            "B4",
            "G4",
            "B4",
            "A4",
            "G4",
            "G4",
            "A4",
            "G4",
            "F4",
            "G4",
            "F4",
            "G4",
            "G4",
            "B4",
            "D5",
            "E5",
            "F5"
          ],
          "originalNotesText": "D5 B4 G4 E4 D5 B4 G4 | B4 G4 B4 A4 | G4 G4 A4 G4 F4 G4 F4 | G4 G4 B4 D5 E5 F5",
          "rangeInC": "A3–B♭4（13 个半音，主音 C4 下方 3 到上方 10）",
          "rhythmInC": "♪=154；第 1 小节：四分+六个八分；第 2 小节：四分+四分+附点四分+八分；第 3 小节：八分+两个十六分+八分+八分+附点四分+八分（末音落在第 4 拍后半）；第 4 小节：八分+两个十六分+八分+八分+二分",
          "id": "mixolydian-1",
          "progression": [
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "主和弦就是属九 C9：♭7（B♭）把大调蓝调化，大三度 E 仍在；第 1 小节旋律 G–E–C–A | G–E–C 全部落在和弦音上"
            },
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "继续停在 C9；后两拍切到 B♭ 大三和弦就能还原原曲每小节 G→F 的两拍一换律动"
            },
            {
              "roman": "♭VIImaj7",
              "rootSemi": 10,
              "quality": "maj7",
              "ext": "9",
              "symbol": "B♭maj7(9)",
              "tones": [
                10,
                2,
                5,
                9,
                0
              ],
              "voicing": [
                "x",
                1,
                0,
                2,
                1,
                1
              ],
              "note": "降七级 B♭maj9 全在 C Mixolydian 内；第 3 小节旋律 C–D–C–B♭ 把 ♭7 放进长音，返回 I7 的 backdoor ♭VII–I"
            },
            {
              "roman": "v7",
              "rootSemi": 7,
              "quality": "m7",
              "ext": "9",
              "symbol": "Gm7(9)",
              "tones": [
                7,
                10,
                2,
                5,
                9
              ],
              "voicing": [
                3,
                0,
                0,
                3,
                3,
                1
              ],
              "note": "小属 Gm9（G B♭ D F A）为回到 I7 蓄力；全曲不出现 F 大三和弦，避免听成关系大调 F 大调"
            }
          ],
          "why": "原调 G Mixolydian，C 调记谱：第 1–2 小节围绕 I7（C7(9)）展开，G–E–C–A｜G–E–C 与 E–C–E–D 亮出大三度 E；第 3 小节换 ♭VIImaj7（B♭maj7(9)），C–C–D–C–B♭–C–B♭ 把 ♭7（B♭）放进两个落点；第 4 小节在 v7（Gm7(9)）上 C–C–E–G–A–B♭ 上行，把 B♭ 推到高音停 2 拍。全句只用 C D E G A B♭ 六音，导音 B♮ 一次都没有出现——把 B♭ 升回 B♮ 就变回 C 大调 Ionian。",
          "harmonyTip": "把 C7(9)（x-3-2-3-3-3）当主和弦，第 3 小节换 B♭maj7(9)（x-1-0-2-1-1）作 ♭VII→I 回归，第 4 小节落 Gm7(9)（3-0-0-3-3-1）托住 B♭。即兴让 ♭7（B♭）落长音，用 A 滑向 B♭，别弹 B♮。",
          "research": {
            "verdict": "东方Project 原曲中未找到有可信出处的 4 小节纯 Mixolydian 旋律（详见 touhouCheck），遂按任务允许的 ACG/游戏范围选用《最终幻想》系列《チョコボのテーマ》（陆行鸟主题曲）A 段第 1 句：官方谱、OSV 钢琴 MIDI 与多篇独立调式分析三证一致，是流行游戏音乐中最常被引用的 Mixolydian 范例。",
            "touhouCheck": "① ZUN氏作曲音楽データベースWiki《教会旋法の考察》(pages/506) 只讨论 Dorian 及其六度借用，未提 Mixolydian；《七音音階及び特殊な音階を用いた楽曲の考察》(pages/507) 与《東方で用いられる音階について》(pages/574) 亦无 Mixolydian；② 《調性ソート》(pages/176) 的“長調 (Major Scale)”只列 妖精大戦争～Fairy Wars（C♯）、蓬莱伝説（A/C）、車椅子の未来宇宙（C♯）三例，无 Mixolydian 标注；③ Hooktheory 的 ZUN 艺人页（221 首社区扒谱）中标为 Modal 的仅 Magus Night（E Dorian），其余为 Major/Minor，无 Mixolydian；④ 日文检索“東方 ミクソリディアン”只得到同人编曲（如 Z_A 把 Letty 主题改编成 Mixolydian）与一般调式科普，没有原曲实例。结论：属“有据可查的缺席”，非穷尽全曲库扫描。",
            "acgCheck": "游戏音乐中 Mixolydian 例子众多且被多个独立来源点名：チョコボのテーマ（FF 系列，G Mixolydian，I–♭VII = G–F）、ゴロンシティ（Zelda 时之笛，C Mixolydian，C–B♭）、ハイラル平原（Zelda 时之笛，G Mixolydian，G–F）、ポケモン赤・緑 タイトル（G Mixolydian，G–F）、ソニック1 タイトル（A Mixolydian，A–G）、ペーパーマリオRPG バトル（D Mixolydian）、クロノクロス「マブーレ ホーム」（G Mixolydian）、MOTHER2「カオスシアター」、FF6「エピタフ」等（来源见 sources 中的 mizonote 前后篇与 note.com 文章）。其中只有《チョコボのテーマ》同时拿到“官方发行的乐谱 + 可核对节奏的 OSV 钢琴 MIDI + 多篇独立 Mixolydian 分析”，故选它。动漫歌曲方向未找到同样三证齐全的 Mixolydian 例子（检索到的多为流行/摇滚，如 Coldplay《Clocks》、BTS《Butter》等），故未采用。",
            "chosen": {
              "title": "チョコボのテーマ（Chocobo Theme / 陆行鸟主题曲）",
              "composer": "植松伸夫",
              "firstAppearance": "Final Fantasy II（1988，FC；当时为 4 小节循环），Final Fantasy III（1990）扩为 16 小节（含本卡所用的 A 段 8 小节）",
              "originalMode": "G Mixolydian（A 段第 1–8 小节，音阶 G A B C D E F，无 F♯）",
              "excerpt": "官方谱第 1–4 小节 = A 段第 1 句（原谱 A 段 8 小节由它重复两遍构成）",
              "whyMixolydian": "G 为持续主音（每小节前半 G 大三和弦），F♮（= ♭7）在旋律第 3 小节 F4、第 4 小节 F5 长音上出现，全句无 F♯（还原七度 B♮ 在 G 调记谱下不存在）；B 段才出现 F♯（转回 G 大调/Ionian）"
            },
            "candidatesConsidered": [
              {
                "name": "东方Project 原曲（整体检索）",
                "result": "未找到可信 Mixolydian 实例（见 touhouCheck）",
                "decision": "rejected"
              },
              {
                "name": "チョコボのテーマ（FF 系列，植松伸夫）",
                "result": "官方谱 + OSV MIDI + 多篇独立分析均标 G Mixolydian，A 段 4 小节 ♭7 突出",
                "decision": "chosen"
              },
              {
                "name": "ゴロンシティ / ハイラル平原（Zelda 时之笛）",
                "result": "mizonote 转述 8-bit Music Theory：C Mixolydian（C–B♭）/ G Mixolydian（G–F），清晰但未进一步核谱",
                "decision": "backup"
              },
              {
                "name": "ポケモン赤・緑 タイトル / ソニック1 タイトル",
                "result": "同为 I–♭VII 型 Mixolydian（mizonote 前后篇），未核谱",
                "decision": "backup"
              },
              {
                "name": "Chrono Cross「マブーレ ホーム」、MOTHER2「カオスシアター」、FF6「エピタフ」",
                "result": "mizonote 后篇列为 Mixolydian 用法示例，未核谱",
                "decision": "backup"
              }
            ],
            "sources": [
              "https://x.com/sem_sep/status/1256040645426216965 （SQEX MUSIC 官方“おうちdeチョコボ”免费谱，2020-05-01；谱面图片 https://pbs.twimg.com/media/EW2p0o1UEAA56Fs.jpg?name=orig ，本地副本 chocobo_sheet_full.jpg）",
              "https://pbs.twimg.com/media/EW2py8fVcAAtkIK.png?name=orig （同推文背景图）",
              "https://jp.finalfantasyxiv.com/lodestone/character/29962474/blog/4449572 （玩家 Andrei Angstrom 按官方谱逐小节抄下的音名表，英/日文两版；本卡逐音比对一致）",
              "https://jp.finalfantasyxiv.com/lodestone/character/7934236/blog/3640178 （另一位玩家 Marie Ronan 的同一官方谱ドレミ表，独立比对音名一致）",
              "https://ftp.modland.com/incoming/vault/MIDI/Final%20Fantasy%203%20OSV%20%28Piano%20MIDI%29/17-chocobos%21.mid （FF3 OSV Piano MIDI，本地 midi/chocobo/chocobos_osv.mid；三轨，0–2 小节为前奏，第 3–6 小节=主题第 1–4 小节，右手旋律与官方谱逐音一致，左手每小节 G→F）",
              "https://shunkies.com/3531/ （わかるコードセオリー Ex-33：「チョコボのテーマ」の Aメロは Mixolydian：1–4 小节 A 段为 Mixolydian，和弦 C–B♭；B 段出现 B♮ 转为 C 大调）",
              "https://guitarblog.net/chocobo-theme/ （ゲーム音楽ソロギター：Aメロ｜G F｜×8，分析为 G Mixolydian 的 I–♭VII，并说明 B 段转向 C 音）",
              "https://www.mizonote-m.com/the-mixolydian-mode-is-really-kind-of-goofy-8bitmusictheory-1/ （转述 8-bit Music Theory：チョコボのテーマ为 G Mixolydian，前半和弦 G→F 重复）",
              "https://blog.celtnofue.com/archives/11058 （ケルトの笛ブログ：A 段 G Mixolydian、B 段 G Ionian；FF2 为 4 小节循环，FF3 扩成 16 小节基本旋律）",
              "https://note.com/natsuo__san/n/na0c5438938b5 （なつお：チョコボのテーマ前半为 G Mixolydian，后半为 G Ionian）",
              "https://www.siliconera.com/square-enixs-home-de-chocobo-theme-sheet-music-shared/ 与 https://www.4gamer.net/games/999/G999905/20200501029/ （官方免费谱的新闻报道）"
            ],
            "howVerified": "① 逐音：SQEX 官方谱图片（chocobo_sheet_full.jpg）第 1–4 小节五线谱逐个读出音高与时值；与 FFXIV Lodestone 两份玩家音名表一致；与 FF3 OSV 钢琴 MIDI（mido 解析，tpb=480；bar 3–6 = 主题 1–4 小节，右手起音 8.0/9.0/9.5/10.0/10.5/11.0/11.5、12.0/13.0/14.0/15.5、16.0/16.5/16.75/17.0/17.5/18.0/19.5、20.0/20.5/20.75/21.0/21.5/22.0，按名义时值 1,½,½,½,½,½,½ | 1,1,1½,½ | ½,¼,¼,½,½,1½,½ | ½,¼,¼,½,½,2 全部吻合；MIDI 音长略短于名义值是断奏处理，节奏以官方谱为准，两者一致）。② 调式：音级 {G,E,C,A,B,D,F} 全部属于 G Mixolydian，全句 0 拍 F♯/B♮（G 调记谱下不存在），♭7=F 出现 3 次共 3 拍（F4、F5 长音 2 拍），末音停在 ♭7；主音 G 由 G 大三和弦与 V–I 感和弦（原文 G–F 交替）锁定。③ 和声适配：脚本 verify_phrases.py 逐音计算，见 melodyFit。",
            "confidence": "high",
            "confidenceNote": "音高/节奏：官方谱 + 两份独立音名表 + OSV MIDI 四重一致（high）；调式判定：多篇独立分析一致（high）。",
            "melodyFit": {
              "sa6FinalProgression": "C7(9) | B♭maj7(9) | C7(9) | Gm7(9)（app/site/mode-phrase-data.js 定稿）",
              "sa6FinalChordToneCoverage": "12/16 拍 = 75.0%；问题在第 2 小节：B♭maj7(9) 上旋律 E♮ 持续 2.5 拍（B♭–E 三全音/#11），仅 C、D 为和弦音",
              "recommendedProgression": "C7(9) | C7(9) | B♭maj7(9) | Gm7(9)（把定稿的第 2、3 小节和弦对调；四个指型全部沿用 SA6 已校验指型）",
              "recommendedChordToneCoverage": "14.5/16 拍 = 90.6%；非和弦音仅 A3（第 1 小节）与 A4（第 4 小节）各半拍，均为 13 音经过并解决到 G / B♭",
              "note": "若必须保留 SA6 定稿进行，E♮ 仍是 C Mixolydian 音阶内音（对 B♭ 为 #11，B♭ lydian 与 C Mixolydian 同属 F 大调音集），理论上不算错音，但听感上第 2 小节第 1 拍低音 B♭ 与旋律 E♮ 的三全音较刺激；建议对调。"
            },
            "caveats": [
              "tempoHint 取 FF3 OSV 钢琴 MIDI 的 154 BPM；原曲是欢快的进行曲风（约 150–160 BPM），官方谱未标速度。",
              "旋律只取官方谱第 1–4 小节（A 段 8 小节中的第 1 句）；第 5–8 小节是同一旋律重复，第 9 小节起为 B 段（出现 F♯，转 G Ionian），不在本卡范围。",
              "原曲为 G Mixolydian；卡片以相对主音半音偏移记录，页面默认 C Mixolydian 下实际音高为 G4 E4 C4 A3 … B♭4（与原曲等音程移调，低 7 个半音）。",
              "FF2 原版主题仅是 4 小节循环，FF3 才扩成 16 小节；本卡采用 FF3 起沿用至今的 16 小节标准版（官方谱亦即此版）。",
              "官方谱为竖笛/任意乐器单旋律+和弦标记编配（非总谱），断奏、连线与重音未写入数据；同推文提到初版谱第 2 行和弦有笔误（C→G），修正的是和弦标记，不影响旋律音。",
              "不采用 SA6 定稿 Mixolydian 进行直接配本旋律时，第 2 小节 B♭maj7(9) 与 E♮ 有 2.5 拍 #11 张力；请按 melodyFit 建议对调第 2、3 小节和弦，或改为每小节前半 I7、后半 ♭VII 的原曲式切分。"
            ]
          }
        },
        {
          "id": "mixo-goron-city",
          "title": "鼓隆城",
          "titleOrig": "ゴロンシティ（Goron City）",
          "work": "《塞尔达传说：时之笛》（The Legend of Zelda: Ocarina of Time，N64，1998）",
          "composer": "近藤浩治（Koji Kondo）",
          "origin": "acg",
          "kind": "改编",
          "section": "BGM 循环主题（马林巴律动前奏之后的 A 段 2 小节动机 + B 段 2 小节答句；原曲 A、B 各自重复一次成 8 小节）",
          "sourceUrl": "https://www.vgmusic.com/music/console/nintendo/n64/goron.mid",
          "confidence": "high",
          "tempoHint": 115,
          "notes": [
            {
              "s": 4,
              "t": 0.5,
              "d": 1.5
            },
            {
              "s": 2,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 9,
              "t": 10,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 10.5,
              "d": 0.5
            },
            {
              "s": 9,
              "t": 11,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 12,
              "d": 1
            },
            {
              "s": 10,
              "t": 13,
              "d": 1
            },
            {
              "s": 9,
              "t": 14,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 14.5,
              "d": 1.5
            }
          ],
          "adaptationNote": "原调 C Mixolydian；取扒谱主旋律顶声部，把 A 段 2 小节（E–D–C｜E–E–E–D–C）与 B 段 2 小节（G–A–G–A–G–B♭｜B♭–B♭–A–G）拼成 4 小节；去平行三/六度下声部，马林巴断奏补成连奏（末小节时值取自吉他编曲版）；和声为按旋律重配的 I7–I7–I7–♭VIImaj7。",
          "progression": [
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "属九主和弦 C9（x-3-2-3-3-3）：♭7 B♭ 是 Mixolydian 的底色（沿用定稿）"
            },
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "属九主和弦 C9（x-3-2-3-3-3）：♭7 B♭ 是 Mixolydian 的底色（沿用定稿）"
            },
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "属九主和弦 C9（x-3-2-3-3-3）：♭7 B♭ 是 Mixolydian 的底色（沿用定稿）"
            },
            {
              "roman": "♭VIImaj7",
              "rootSemi": 10,
              "quality": "maj7",
              "ext": "9",
              "symbol": "B♭maj7(9)",
              "tones": [
                10,
                2,
                5,
                9,
                0
              ],
              "voicing": [
                "x",
                1,
                0,
                2,
                1,
                1
              ],
              "note": "降七级大九 B♭maj9（x-1-0-2-1-1）：backdoor ♭VII–I 的关键（沿用定稿）"
            }
          ],
          "why": "原调即 C Mixolydian（不移调）：第 1–3 小节踩住 I7（C7(9)），E–D–C 与 E–E–E–D–C 以大三度 E 立住大调色彩，G–A–G–A–G 在属七和弦上摆动；第 4 小节换 ♭VIImaj7（B♭maj7(9)），B♭–B♭–A–G 把 ♭7（B♭）放在两个长音上，A 是 B♭maj7(9) 的大七度。全句只用 C D E G A B♭ 六音，没有导音 B♮——把 B♭ 升成 B 就变回 Ionian。",
          "harmonyTip": "前 3 小节踩住 I7（C7(9)，x-3-2-3-3-3）打底，第 4 小节换 ♭VIImaj7（B♭maj7(9)，x-1-0-2-1-1）作 ♭VII→I 的 backdoor 回归、再接回第 1 小节。把高音 B♭ 当目标音，即兴围绕 B♭–A–G 收句，别弹 B♮。",
          "research": {
            "sources": [
              "https://www.vgmusic.com/music/console/nintendo/n64/goron.mid （VGMusic『Goron City』多轨扒谱，页面链接名 goron.mid；本地 midi/oot_goron_city_a.mid，tpb=120，114 BPM；trk4『Melody』主旋律、trk3『Vibraphone』马林巴低音、trk2 taiko 在第 4 拍滚奏标出小节线）",
              "https://www.vgmusic.com/music/console/nintendo/n64/GORON_CITY.mid （VGMusic 吉他编曲版，109 BPM；trk6『orig. Koji Kondo』为原旋律引用轨，trk7 为 C–G–B♭–G 低音固定音型；本地 midi/oot_goron_city_b.mid）",
              "https://www.mizonote-m.com/the-mixolydian-mode-is-really-kind-of-goofy-8bitmusictheory-1/ （mizonote 编译 8-bit Music Theory：『ゴロンシティ』是 C Mixolydian 的完璧な例，马林巴低音总是 B♭→C 解决，和弦为 ♭7→5）",
              "https://pianoletternotes.blogspot.com/2022/09/goron-city-legend-of-zelda-ocarina-of.html （Piano Letter Notes 字母谱：RH 顶声 E–D–C、E–E–E–D–C，B 段 g a g a g A(=B♭) … A a g，A 大写=升号=B♭）",
              "https://www.ninsheetmusic.org/browse/series/TheLegendofZelda （NinSheetMusic『Goron City』Sekter77 钢琴谱，编号 1476；站点被 Cloudflare 拦截未能下载，仅作存在性参考）",
              "https://musescore.com/user/44094/scores/64539 与 https://musescore.com/erinic04/goron-city-ocarina-of-time （MuseScore 哥隆城谱面：调号标『F major, D minor』即一降号，与 C Mixolydian 的调号一致）"
            ],
            "verification": "① VGMusic goron.mid trk4 顶声线（逐拍取最高音）：拍 48.5 E4(1.5)→50.0 D4→50.5 C4；52.5/53.0/53.5 E4、54.0 D4、54.5 C4；56.5–62.5 重复 A 单元；65.5 G4、66.0 A4、66.5 G4、67.0 A4、67.5 G4、68.0 B♭4、69.0 B♭4、70.0 A4、70.5 G4。② GORON_CITY.mid trk6『orig. Koji Kondo』（相对拍 112）：0.5 E5、2 D5、2.5 C5｜4.5/5/5.5 E5、6 D5、6.5 C5｜…｜16.5 E5、17.5 G5、18 A5、18.5 G5、19 A5、19.5 G5、20 B♭5(1)、21 B♭5(1)、22 A5(0.5)、22.5 G5(1.5) —— 与 ① 的起音位置逐音一致（该版另在 B 段前加了一个 E5 弱起，未采用）。③ 低音：goron.mid trk3 每 4 拍重复 E3–C3–G2–G2–B♭2–C3；GORON_CITY.mid trk7 每 4 拍 C2–G2–G2–B♭2–G2 —— 主音 C 与 ♭7 B♭ 均由低音确认。④ 字母谱顶声 g a g a g B♭ … B♭ a g 与 ② 一致；MuseScore 谱面一降号调号与 C Mixolydian 相符；8-bit Music Theory 明言 C Mixolydian。",
            "caveats": [
              "卡片是『A 段 2 小节 + B 段 2 小节』的合并句：原循环里 A 单元和 B 单元各自重复一次（A×2 成 4 小节，B×2 成 4 小节，共 8 小节）。不合并的话，纯 A 段没有 ♭7（B♭），纯 B 段顶声部只有 G–A–B♭、没有大三度 E，都不满足『♭7 与 major 3rd 同时出现』。",
              "原曲主旋律轨是平行三度/六度双声部，卡片只留顶声部（主旋律）；下声部（G3/F3/E3 等）是和声，不是第二条旋律。",
              "时值是改编：马林巴原音为 0.5 拍断奏，A 段首音 E 延长为 1.5 拍；B 段末小节 B♭–B♭–A–G 的连奏时值（1/1/0.5/1.5 拍）取自吉他编曲版 orig. Koji Kondo 轨，goron.mid 本身四个音都记 0.5 拍。",
              "MidI 速度 114–115 BPM（两份扒谱 114 / 109 BPM），tempoHint 取 115。"
            ]
          }
        },
        {
          "id": "mixo-pokemon-rb-title",
          "title": "宝可梦 红／绿 标题主题曲",
          "titleOrig": "ポケットモンスター 赤・緑 オープニング（Pokémon Red/Green Title Screen Theme）",
          "work": "《宝可梦 红／绿》（Pokémon Red/Green，Game Boy，1996）",
          "composer": "増田順一（Junichi Masuda）",
          "origin": "acg",
          "kind": "改编",
          "section": "标题画面 BGM 开头第 1 个 4 小节循环（低音 G–F–G–G；VGMusic 版第 2 次陈述，拍 80–96）",
          "sourceUrl": "https://splice.com/blog/pokemon-most-important-chord-progression",
          "confidence": "high",
          "tempoHint": 134,
          "notes": [
            {
              "s": 0,
              "t": 0,
              "d": 1.5
            },
            {
              "s": 4,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 2,
              "d": 2
            },
            {
              "s": 10,
              "t": 6,
              "d": 1.5
            },
            {
              "s": 9,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 8,
              "d": 2
            },
            {
              "s": 5,
              "t": 14,
              "d": 0.6667
            },
            {
              "s": 4,
              "t": 14.6667,
              "d": 0.6667
            },
            {
              "s": 5,
              "t": 15.3333,
              "d": 0.6667
            }
          ],
          "adaptationNote": "原调 G Mixolydian，C 调记谱比原调低纯五度；取扒谱第 2 次陈述开头 4 小节摊进 16 拍（第 2、4 小节前半与第 3 小节后半留休止），删去第 2 小节末调外的 A♭ 并把 A 延为 8 分；第 4 小节和声改配 Fmaj7(9)，让 F–E–F 全落在和弦音上。",
          "progression": [
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "属九主和弦 C9（x-3-2-3-3-3）：♭7 B♭ 是 Mixolydian 的底色（沿用定稿）"
            },
            {
              "roman": "♭VIImaj7",
              "rootSemi": 10,
              "quality": "maj7",
              "ext": "9",
              "symbol": "B♭maj7(9)",
              "tones": [
                10,
                2,
                5,
                9,
                0
              ],
              "voicing": [
                "x",
                1,
                0,
                2,
                1,
                1
              ],
              "note": "降七级大九 B♭maj9（x-1-0-2-1-1）：backdoor ♭VII–I 的关键（沿用定稿）"
            },
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "属九主和弦 C9（x-3-2-3-3-3）：♭7 B♭ 是 Mixolydian 的底色（沿用定稿）"
            },
            {
              "roman": "IVmaj7",
              "rootSemi": 5,
              "quality": "maj7",
              "ext": "9",
              "symbol": "Fmaj7(9)",
              "tones": [
                5,
                9,
                0,
                4,
                7
              ],
              "voicing": [
                1,
                0,
                2,
                0,
                1,
                0
              ],
              "note": "Fmaj9（1-0-2-0-1-0）：F A C E G 全在 Mixolydian，是相对大调的主和弦（沿用定稿）"
            }
          ],
          "why": "原调 G Mixolydian，C 调记谱：第 1 小节 I7（C7(9)）上 C–E–G 分解主和弦；第 2 小节 ♭VIImaj7（B♭maj7(9)）后半 B♭ 长音 1.5 拍，经 A 落到第 3 小节 I7 上的 G 长音——B♭ 正是 ♭7；第 4 小节末 F–E–F 三连音以 4 绕 3，落回 IVmaj7（Fmaj7(9)）。全句无导音 B♮，把 B♭ 升成 B 就变 Ionian。",
          "harmonyTip": "按卡片弹 I–♭VII–I–IV：C7(9)（x-3-2-3-3-3）→ B♭maj7(9)（x-1-0-2-1-1）→ C7(9) → Fmaj7(9)（1-0-2-0-1-0）。第 2 小节等 B♭ 长音进来再换 ♭VIImaj7，根音 B♭ 与 ♭7 重合，最能听出 Mixolydian 的“没解决”感；即兴围绕 B♭–A–G 落句，别弹 B♮。",
          "research": {
            "sources": [
              "https://splice.com/blog/pokemon-most-important-chord-progression （Splice Blog『The most important chord progression in Pokémon』：给出 Red/Blue 标题曲的旋律+低音五线谱，说明『分解 I 级琶音后旋律直接跳到降七度』）",
              "https://splice.com/blog/wp-content/uploads/2019/11/The-most-important-chord-progression-in-Pokemon-MIDI-1.zip （该文 MIDI 包：Title Screen/Pokemon Title Screen - Melody.mid 与 - Bassline.mid；本地 midi/pkmn_title_splice_melody.mid、midi/pkmn_title_splice_bass.mid；132 BPM）",
              "https://www.vgmusic.com/music/console/nintendo/gameboy/PkmRB-Title.mid （VGMusic『Title Screen』，João Buaes 扒谱；本地 midi/pokemon_rb_title_a.mid；135 BPM；trk3 低音：G(4 拍) F(4 拍) G(4 拍) G(4 拍) 循环）",
              "https://www.vgmusic.com/music/console/nintendo/gameboy/Poketheme.mid （VGMusic『Opening』，Will Seegers 扒谱；本地 midi/pokemon_poketheme.mid；trk4『Trumpet 2』拍 80–96 与 Splice 的 16 拍逐音一致）",
              "https://www.mizonote-m.com/the-mixolydian-mode-is-really-kind-of-goofy-8bitmusictheory-1/ （mizonote 编译 8-bit Music Theory：ポケモン赤・緑 タイトル画面テーマ为 G Mixolydian，G→F 重复）",
              "https://ocarinatabs.com/songs/pokemon-main-theme-red-and-blue （陶笛谱，移高到 D Mixolydian：『D F# A C B A# A…』，并注明旋律取自 VGMusic Poketheme.mid 与 PkmRB-Title.mid 一致）"
            ],
            "verification": "三份独立 MIDI + 两篇文字分析：① Splice 旋律轨（G 记谱）：0.0 G4(1.5)、1.5 B4(0.5)、2.0 D5(2.0)、6.0 F5(1.5)、7.5 E5(0.25)、7.75 E♭5(0.25)、8.0 D5(2.0)、14.0 C5(0.67)、14.67 B4(0.67)、15.33 C5(0.67)，下一拍 16.0 回到 G4；低音轨：G 4 拍、F 4 拍、G 4 拍、G 4 拍（G–D 与 F–C 8 分分解）。② VGMusic Poketheme.mid trk4（G 记谱）拍 80–96：80.0 G4(1.5)→80.5 B4(0.5)→82.0 D5(2.0)；86.0 F5(1.5)→86.5 E5(0.25)→86.75 E♭5(0.25)→88.0 D5(2.0)；94–96 C–B–C 后 96.0 回到 G–B–D。与 ① 逐音一致。③ VGMusic PkmRB-Title.mid：拍 41–49 为 G4(1.5) B4(0.5) D5(2.0) 接 F5(1.5) E5(0.25) E♭5(0.25) D5(2.0)，拍 31.0/31.67/32.33 为 C5–B4–C5 三连音，trk3 低音 G→F 交替，与 ① ② 一致（该文件把素材分散在相邻循环）。④ 陶笛谱 D Mixolydian 对照：D F# A C B A# A = 1 3 5 ♭7 6 ♭6 5，与 E♭ 经过音吻合。⑤ 调式核验（脚本）：全句 9 个音（含三连音）s∈{0,4,5,7,9,10} 全在 Mixolydian 内，♭7 s=10 占 1.5 拍，大三度 s=4 占 1.17 拍，主音 s=0 起句，无 s=11。",
            "caveats": [
              "改编一处：删去调外经过音 E♭（16 分），E♮ 由 16 分延为 8 分（Splice 与两份 VGMusic 扒谱都写有 E–E♭–D 半音下行；若想保留原味，可在 s=9 的 A 后加一个 s=8 的 A♭ 16 分，但那超出 Mixolydian 音阶）。",
              "原曲低音循环是 G–F–G–G（I–♭VII–I–I）；建议和弦第 4 小节用 IVmaj7(9)（Fmaj9）而不是原曲的 I 持续，是为了让四小节成为 I–♭VII–I–IV 的完整进行，且 F–E–F 全部是和弦音（根音–大七–根音）。",
              "开头动机在三份扒谱里有繁简差异：VGMusic 第 1 循环是 6 个重复 G 再 F–F–F–F♯（花奏），Splice 与 VGMusic 第 2 循环起才是 G–B–D｜F–E–E♭–D 的简洁主题；卡片用后者。",
              "原曲标题画面速度偏快（MIDI 132–135 BPM），tempoHint 取 134。"
            ]
          }
        },
        {
          "id": "mixo-chrono-cross-mabuure",
          "title": "马布雷之家",
          "titleOrig": "マブーレ ホーム（Home Mabuure）",
          "work": "《穿越时空》（Chrono Cross，PS1，1999）",
          "composer": "光田康典（Yasunori Mitsuda）",
          "origin": "acg",
          "kind": "改编",
          "section": "主角故乡 BGM：沙奈管（Shanai）主奏的第 1 个 16 拍主题（MIDI 第 4–7 小节，拍 12.0–28.0；该乐句在拍 107.5 再以高八度出现一次）",
          "sourceUrl": "https://www.vgmusic.com/music/console/sony/ps1/ccross_Home_Mabuure.mid",
          "confidence": "high",
          "tempoHint": 92,
          "notes": [
            {
              "s": -5,
              "t": 0,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 2,
              "d": 0.25
            },
            {
              "s": -2,
              "t": 2.25,
              "d": 0.25
            },
            {
              "s": -3,
              "t": 2.5,
              "d": 0.25
            },
            {
              "s": -2,
              "t": 2.75,
              "d": 0.25
            },
            {
              "s": -5,
              "t": 3,
              "d": 0.5
            },
            {
              "s": -7,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": -5,
              "t": 4,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 5,
              "d": 0.5
            },
            {
              "s": -3,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": -5,
              "t": 6,
              "d": 0.25
            },
            {
              "s": -7,
              "t": 6.25,
              "d": 0.25
            },
            {
              "s": -5,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": -5,
              "t": 7,
              "d": 0.5
            },
            {
              "s": -7,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": -5,
              "t": 8,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 8.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 9,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 10,
              "d": 0.25
            },
            {
              "s": -2,
              "t": 10.25,
              "d": 0.25
            },
            {
              "s": -3,
              "t": 10.5,
              "d": 0.25
            },
            {
              "s": -2,
              "t": 10.75,
              "d": 0.25
            },
            {
              "s": -5,
              "t": 11,
              "d": 0.5
            },
            {
              "s": -7,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": -5,
              "t": 12,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 12.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 13,
              "d": 0.5
            },
            {
              "s": 4,
              "t": 13.5,
              "d": 0.25
            },
            {
              "s": 2,
              "t": 13.75,
              "d": 0.25
            },
            {
              "s": 0,
              "t": 14,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 14.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 15,
              "d": 1
            }
          ],
          "adaptationNote": "原调 G Mixolydian，C 调记谱比原调低纯五度；据一份爱好者扒谱取主奏 16 拍，仅留单声部，删去 32 分倚音与颤音、断奏补成干净时值，起音与音高未改；第 2 小节和声改配 v7（Gm7(9)）。",
          "progression": [
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "属九主和弦 C9（x-3-2-3-3-3）：♭7 B♭ 是 Mixolydian 的底色（沿用定稿）"
            },
            {
              "roman": "v7",
              "rootSemi": 7,
              "quality": "m7",
              "ext": "9",
              "symbol": "Gm7(9)",
              "tones": [
                7,
                10,
                2,
                5,
                9
              ],
              "voicing": [
                3,
                0,
                0,
                3,
                3,
                1
              ],
              "note": "小属 Gm9（3-0-0-3-3-1）：不含导音 B，回到 I7 不转调（沿用定稿）"
            },
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "属九主和弦 C9（x-3-2-3-3-3）：♭7 B♭ 是 Mixolydian 的底色（沿用定稿）"
            },
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "属九主和弦 C9（x-3-2-3-3-3）：♭7 B♭ 是 Mixolydian 的底色（沿用定稿）"
            }
          ],
          "why": "原调 G Mixolydian，C 调记谱：七音 C D E F G A B♭ 全出现，无导音 B♮。第 1、3 小节在 I7（C7(9)）上 G–C–C–D–C–B♭–A–B♭–G–F 绕主音与 ♭7（B♭）摆动；第 2 小节换 v7（Gm7(9)），G–B♭–B♭–A–G–F–G 全是和弦音；第 4 小节上跳后收在主音 C。大三度 E 只作一次 16 分经过音，大调色彩主要靠 C7(9) 撑住；把 B♭ 升成 B 就变 Ionian。",
          "harmonyTip": "这是半个单和弦 vamp：全曲基本踩住 I7（C7(9)，x-3-2-3-3-3），只在第 2 小节换 v7（Gm7(9)，3-0-0-3-3-1）接住 B♭–A–G–F 的回落，第 3、4 小节回 C7(9) 让旋律收在主音。即兴时把 ♭7（B♭）和 4 音 F 当绕行邻音，用 B♭→A→G→F 或 B♭→C 收句，别把 B♭ 当导音解决。",
          "research": {
            "sources": [
              "https://www.vgmusic.com/music/console/sony/ps1/ccross_Home_Mabuure.mid （VGMusic『Home Mabuure』多轨扒谱；本地 midi/cc_home_mabuure.mid；tpb=384、92 BPM；轨：trk1 Main Harp、trk2 Shanai、trk3 Harp 2、trk4 Flute、trk5 Basoon、trk6 Guitar）",
              "https://www.mizonote-m.com/the-mixolydian-mode-is-really-kind-of-goofy-8bitmusictheory-2 （mizonote 编译 8-bit Music Theory 后篇：『クロノクロス「マブーレ ホーム」…メロディーはミクソリディアン（♭7th）を使いながら、コードは常にGメジャーコードを使い』）"
            ],
            "verification": "① trk2『Shanai』拍 12.0–28.0 逐 tick 解析（见 evidence.txt）：12.0 D4(0.5) 12.5 G4(0.5，原 0.167 断奏) 13.0 G4(0.5) 13.5 A4(0.5) 14.0 G4(0.25) 14.25 F4(0.25) 14.5 E4(0.25) 14.75 F4(0.25) 15.0 D4 15.5 C4(0.5)｜16.0 D4(0.5) 16.5 F4 17.0 F4 17.5 E4(0.5) 18.0 D4(0.25) 18.25 C4(0.25) 18.5 D4(0.25) [18.75–19.0 颤音 E4-D4-E4] 19.0 D4(0.5) 19.5 C4(0.5)｜20.0–24.0 与 12.0–16.0 同｜24.0 D4(0.5) 24.5 C5 25.0 C5 25.5 B4(0.25) 25.75 A4(0.25) 26.0 G4 26.5 F4 27.0 G4(1.0)。② 同一轨拍 108.0–124.0 把该 16 拍高八度原样再奏一次（唯一区别是句前多一个 C5 弱起），逐音对应，交叉确认音高与节奏。③ 和声：trk1 Main Harp 每拍 G3+D5→G4→A4→G4→D4→G4→A4→G4（G 大三和弦分解），trk5 Basoon 拍 28 起每 2 拍 G2–D3–D3 持续音；trk4 Flute 在 28–44 的答句（D E F E D C | D E F E D C | D E F G F E D C | D）同样只用 G Mixolydian 音。④ 调式核验（validate_new.py）：37 个音 s mod 12 ∈ {0,2,4,5,7,9,10} 全在音阶内；♭7（pc 10，原调 F）7 音共 2.5 拍；大三度（pc 4，原调 B）1 音 0.25 拍（第 4 小节 B4，落在主音长音前的最高点）；主音（pc 0）8 音共 4.0 拍并以 1 拍长音收尾；导音（pc 11）0 拍。",
            "caveats": [
              "逐音节奏来自唯一一份爱好者扒谱（VGMusic cc_home_mabuure.mid，上传者未署名），没有官方谱；但同一乐句在 MIDI 里高八度再现一次且音高/起音完全一致，主旋律与 G 持续和声都清晰，故仍给 high。",
              "节奏改编：沙奈管是装饰性很强的簧管，原轨有大量 32 分倚音/颤音；卡片已删去（见 adaptationNote），只保留骨干音，故 kind=改编。",
              "第 2 小节 6.5 拍起在扒谱中是 D4（带 E–D–E 颤音）再接 7.0 拍的 D4：卡片写成两个相邻的 D（0.5+0.5 拍），弹奏时可把 6.5 拍的 D 轻微颤音或直接连成 1 拍。",
              "MIDI 速度 92 BPM（实际 OST 听感略快），tempoHint 取 MIDI 的 92。",
              "游戏原声带曲名为『マブーレ ホーム』（Home World 的マブーレ村，即主角故乡）；中文译名『马布雷之家』为音译。"
            ]
          }
        },
        {
          "id": "mixo-sonic1-title",
          "title": "《刺猬索尼克》标题主题曲",
          "titleOrig": "ソニック・ザ・ヘッジホッグ タイトル画面BGM（Sonic the Hedgehog - Title Theme）",
          "work": "《刺猬索尼克》（Sonic the Hedgehog，Mega Drive / Genesis，1991）",
          "composer": "中村正人（Masato Nakamura，Dreams Come True）",
          "origin": "acg",
          "kind": "改编",
          "section": "标题画面 BGM（约 9 秒短循环）主旋律全段：A–G–A–G–A–A♭–A 和声上的 4 小节铜管主题（主奏轨拍 2.0–16.0）",
          "sourceUrl": "https://www.vgmusic.com/music/console/sega/genesis/Sonic_1_-_Title.mid",
          "confidence": "medium",
          "tempoHint": 120,
          "notes": [
            {
              "s": 4,
              "t": 0.5,
              "d": 1
            },
            {
              "s": 4,
              "t": 1.5,
              "d": 0.25
            },
            {
              "s": 5,
              "t": 2,
              "d": 0.75
            },
            {
              "s": 2,
              "t": 2.75,
              "d": 1.25
            },
            {
              "s": 4,
              "t": 4,
              "d": 0.25
            },
            {
              "s": 4,
              "t": 4.5,
              "d": 0.25
            },
            {
              "s": 4,
              "t": 5,
              "d": 0.25
            },
            {
              "s": 0,
              "t": 5.5,
              "d": 0.25
            },
            {
              "s": -2,
              "t": 6,
              "d": 0.75
            },
            {
              "s": 2,
              "t": 6.75,
              "d": 0.75
            },
            {
              "s": 0,
              "t": 8,
              "d": 0.25
            },
            {
              "s": 7,
              "t": 8.5,
              "d": 0.25
            },
            {
              "s": 12,
              "t": 9,
              "d": 0.25
            },
            {
              "s": 7,
              "t": 9.5,
              "d": 0.75
            },
            {
              "s": 10,
              "t": 10.25,
              "d": 0.75
            },
            {
              "s": 12,
              "t": 11,
              "d": 1
            },
            {
              "s": 12,
              "t": 12,
              "d": 4
            }
          ],
          "adaptationNote": "原调 A Mixolydian，C 调记谱比原调低大三度；取分轨扒谱主奏 16 拍，三份扒谱逐音一致。改编两处：第 3 小节末原曲的导音经过音改低半音为 ♭7（B♭），跨小节的主音长音拆成 1+4 拍；和声按原曲 2 拍一换重配为 I7 持续 3 小节再接 I(add9)。",
          "progression": [
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "属九主和弦 C9（x-3-2-3-3-3）：♭7 B♭ 是 Mixolydian 的底色（沿用定稿）"
            },
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "属九主和弦 C9（x-3-2-3-3-3）：♭7 B♭ 是 Mixolydian 的底色（沿用定稿）"
            },
            {
              "roman": "I7",
              "rootSemi": 0,
              "quality": "7",
              "ext": "9",
              "symbol": "C7(9)",
              "tones": [
                0,
                4,
                7,
                10,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                3,
                3,
                3
              ],
              "note": "属九主和弦 C9（x-3-2-3-3-3）：♭7 B♭ 是 Mixolydian 的底色（沿用定稿）"
            },
            {
              "roman": "I(add9)",
              "rootSemi": 0,
              "quality": "maj",
              "ext": "9",
              "symbol": "C(add9)",
              "tones": [
                0,
                4,
                7,
                2
              ],
              "voicing": [
                "x",
                3,
                2,
                0,
                3,
                3
              ],
              "note": "主和弦大三和弦加 9 音 C(add9)（C E G D）：回到明亮的主和弦，旋律 ♭7→1（G→A）落回根音"
            }
          ],
          "why": "原调 A Mixolydian，C 调记谱：第 1–3 小节踩住 I7（C7(9)）：E–E–F–D 与 E–E–E–C–B♭–D 亮出大三度 E 与 9 音 D，再下行到 ♭7（B♭）；第 3 小节 C–G–C–G–B♭–C 分解主和弦后经 B♭ 回到第 4 小节 I(add9)（C(add9)）的主音 C 长音 4 拍。♭7→1 的收束正是“差半步回家”的 Mixolydian 味，全句无导音 B♮；第 3 小节末 B♭ 是把原曲导音改低半音而来，升回 B♮ 即偏 Ionian。",
          "harmonyTip": "伴奏前 3 小节踩住 I7（C7(9)，x-3-2-3-3-3），第 4 小节换 I(add9)（C(add9)，x-3-2-0-3-3）落回明亮的主三和弦长音。即兴时把 ♭7→1（B♭→C）当“假导音”回归，在第 3 小节把 C、G、B♭ 弹响，别用导音 B♮。",
          "research": {
            "sources": [
              "https://www.vgmusic.com/music/console/sega/genesis/Sonic_1_-_Title.mid （VGMusic『Title』分轨扒谱：trk2 Bass & Lead、trk3 Synth Brass、trk4 Slap Bass、trk5 Drums；本地 midi/sonic1_title_b.mid；120 BPM）",
              "https://www.vgmusic.com/music/console/sega/genesis/sonic1-title.mid （VGMusic『Title』单轨多通道扒谱，按通道拆出 ch0 主奏；本地 midi/sonic1_title_a.mid；115 BPM）",
              "https://www.vgmusic.com/music/console/sega/genesis/Sonic_The_Hedghog_-_Game_theme.mid （VGMusic『Title』第三份扒谱，240 BPM 双倍记谱；本地 midi/sonic1_title_c.mid）",
              "https://www.mizonote-m.com/the-mixolydian-mode-is-really-kind-of-goofy-8bitmusictheory-1/ （mizonote 编译 8-bit Music Theory：ソニック1 タイトルソング为 A Mixolydian、和弦 A→G 重复）",
              "https://musescore.com/song/sonic_the_hedgehog_title_screen-2880225 （MuseScore 曲目页：Masato Nakamura『Sonic The Hedgehog: Title Screen』多份社区谱面）",
              "https://sonichq.net/track/title-screen （Sonic HQ：Title Screen 时长 0:09，与短循环相符）"
            ],
            "verification": "三份 VGMusic 扒谱逐音核对（见 evidence.txt）：① Sonic_1_-_Title.mid（归一到和声第 1 拍 t=0、120 BPM）主奏：0.5 C♯5(1.0) 1.5 C♯5(0.25) 2.0 D5(0.75) 2.75 B4(1.25)｜4.0 C♯5 4.5 C♯5 5.0 C♯5 5.5 A4｜6.0 G4(0.75) 6.75 B4(0.5–0.75)｜8.0 A4 8.5 E5 9.0 A5 9.5 E5(0.75) 10.25 G♯5(0.75) 11.0 A5。和弦（trk3 Synth Brass）：A 2 拍、G/B 2 拍、A 2 拍、G/D 2 拍、A、A、A♭、A；低音（trk4 Slap Bass）：A A E E｜G F♯ G F♯｜A A E E｜D C♯ D C♯｜A…A♭…A。② sonic1-title.mid ch0（115 BPM）：与 ① 同序同起音（0.5 C♯5、1.5 C♯5、2.0 D5、2.75 B4、4.0/4.5/5.0 C♯5、5.5 A4、6.0 G4、6.75 B4、8.0 A4、8.5 E5、9.0 A5、9.5 E5、10.25 G♯5、11.0 A5）。③ Sonic_The_Hedghog_-_Game_theme.mid ch5 最高声部按 240→120 BPM 折算：0 C♯5(1.0) 1 C♯5(0.25) 1.5 D5(0.75) 2.25 B4(1.25) 3.5–5.5 C♯5×3、A4、G4(0.75)、B4(0.75)、A4… 9.75 G♯5(0.75) 10.5 A5(0.25)，一致（只有 8.5 拍处它写 C♯6，是叠加的高八度声部，主奏轨为 E5）。④ 三条 VGMusic 轨一致写有 G♯5/A♭5 与 A♭ 经过和弦，所以原曲并非纯 Mixolydian。⑤ 调式核验（写入卡片后）：17 个音 s mod 12 ∈ {0,2,4,5,7,10} 全在音阶内；♭7（pc 10）出现 2 次共 1.5 拍（第 2 小节 G4=s−2 与第 3 小节 G5=s+10，即原曲的 G4 与 G5）；大三度（pc 4）出现 5 次共 2.0 拍；主音（pc 0，含 s=0 与 s=12）5 音共 5.75 拍并收尾。",
            "caveats": [
              "改编一处、置信度 medium：原曲第 3 小节末的 G♯5（A♭ 经过和弦上方）是调外导音，卡片改成 G♮5（♭7）以保持纯 A Mixolydian；原版更接近『A 大调 + G 自然音借用 + A♭ 经过和弦』，不是教科书式纯 Mixolydian，故 confidence 给 medium。",
              "第 3 小节 8.5 拍处三份扒谱有分歧：主奏铜管（Bass & Lead）与 115 BPM 单轨版写 E5，240 BPM 版最高声部写 C♯6；卡片取主奏轨 E5（A–E–A–E 分解）。",
              "原曲和声是 2 拍一换（A–G｜A–G｜A–A♭–A｜A 持续），做成一拍一和弦时前两小节只能选一个和弦（选 I7(9)）：第 2 小节五音全为和弦音（100%），第 1 小节的 D5 是 9 音上方经过（覆盖率 77%）。",
              "标题曲只有约 9 秒（0:09）的短循环；tempoHint 取 120（两份扒谱 115 / 120 BPM）。"
            ]
          }
        }
      ]
    },
    {
      "id": "dorian",
      "name": "Dorian",
      "zh": "多里安",
      "order": 4,
      "color": "#2f6f5e",
      "characteristic": "♮6",
      "characteristicText": "还原六度（♮6）",
      "scale": [
        0,
        2,
        3,
        5,
        7,
        9,
        10
      ],
      "badge": {
        "major": "iim7",
        "majorExt": "9",
        "minor": "ivm7",
        "minorExt": "9"
      },
      "phrases": [
        {
          "title": "雾之湖",
          "titleOrig": "ミストレイク",
          "work": "东方Project · 东方辉针城（Double Dealing Character，2013）1 面道中主题",
          "composer": "ZUN",
          "origin": "touhou",
          "kind": "改编",
          "section": "约 0:15–0:22 A 段主题（MIDI 第 10–13 小节；原曲 4 小节 flute 主奏乐句）",
          "sourceUrl": "https://w.atwiki.jp/tohomusicdb/pages/516.html",
          "confidence": "medium",
          "tempoHint": 144,
          "notes": [
            {
              "s": 0,
              "t": 0,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 2,
              "d": 1
            },
            {
              "s": 0,
              "t": 3,
              "d": 1
            },
            {
              "s": 7,
              "t": 4,
              "d": 1
            },
            {
              "s": 10,
              "t": 5,
              "d": 1
            },
            {
              "s": 9,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 7,
              "d": 1
            },
            {
              "s": 3,
              "t": 8,
              "d": 1
            },
            {
              "s": 7,
              "t": 9,
              "d": 1
            },
            {
              "s": 5,
              "t": 10,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 10.5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 11,
              "d": 1
            },
            {
              "s": 0,
              "t": 12,
              "d": 2
            },
            {
              "s": -5,
              "t": 14,
              "d": 1
            }
          ],
          "adaptationNote": "原调 E♭ Dorian，取《雾之湖》A 段主题 4 小节并移调到 C。两处简化：省略 1 拍弱起；省略第 4 小节不属 Dorian 的半音经过音（卡面记作 B），主音延长为 2 拍。其余 18 个音的音高与时值按爱好者扒谱 MIDI 保留。",
          "noteNamesInC": [
            "C4",
            "D4",
            "E♭4",
            "F4",
            "G4",
            "C4",
            "G4",
            "B♭4",
            "A4",
            "G4",
            "F4",
            "E♭4",
            "G4",
            "F4",
            "E♭4",
            "D4",
            "C4",
            "G3"
          ],
          "originalKey": "E♭ Dorian（记谱同 D♯ Dorian）",
          "originalNotes": [
            "E♭5",
            "F5",
            "G♭5",
            "A♭5",
            "B♭5",
            "E♭5",
            "B♭5",
            "D♭6",
            "C6",
            "B♭5",
            "A♭5",
            "G♭5",
            "B♭5",
            "A♭5",
            "G♭5",
            "F5",
            "E♭5",
            "B♭4"
          ],
          "originalNotesText": "(弱起 B♭4) E♭5 F5 G♭5 A♭5 B♭5 E♭5 | B♭5 D♭6 C6 B♭5 A♭5 | G♭5 B♭5 A♭5 G♭5 F5 | E♭5 [D5 经过音] B♭4 — 最后 B♭4 在弱起位置另有重复",
          "rangeInC": "G3–B♭4（15 个半音，主音 C4 下方 5 到上方 10）",
          "rhythmInC": "♩≈144；第 1 小节：四个八分+四分+四分；第 2 小节：四分+四分+八分+八分+四分；第 3 小节：四分+四分+八分+八分+四分；第 4 小节：主音二分+四分+四分休止",
          "id": "dorian-1",
          "progression": [
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9：♭3（E♭）定下小调底色；第 1 小节旋律 C–D–E♭–F–G–C 是上行音阶句"
            },
            {
              "roman": "IV7",
              "rootSemi": 5,
              "quality": "7",
              "ext": "9",
              "symbol": "F7(9)",
              "tones": [
                5,
                9,
                0,
                3,
                7
              ],
              "voicing": [
                "x",
                8,
                7,
                8,
                8,
                8
              ],
              "note": "大三 IV 上的属九 F9：三音 A 正是 Dorian 的 ♮6；第 2 小节旋律 G–B♭–A–G–F 把 A 夹在 ♭7 与 5 之间"
            },
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "回到 Cm9 稳住中心；第 3 小节旋律 E♭–G–F–E♭ 围绕主和弦音展开"
            },
            {
              "roman": "IV7",
              "rootSemi": 5,
              "quality": "7",
              "ext": "9",
              "symbol": "F7(9)",
              "tones": [
                5,
                9,
                0,
                3,
                7
              ],
              "voicing": [
                "x",
                8,
                7,
                8,
                8,
                8
              ],
              "note": "IV7 再起；第 4 小节旋律 D→C 回到主音并停两拍，A（♮6）与 E♭（♭3）持续对置"
            }
          ],
          "why": "C 多里安（♮6=A）：全句只用 C D E♭ F G A B♭ 七音。开头 C–D–E♭–F–G–C 上行亮出小调底色 ♭3（E♭）；第 2 小节 G–B♭–A–G–F 把 ♮6（A）夹在 ♭7（B♭）与 5（G）之间，第 3–4 小节 E♭–G–F–E♭–D→C 落回主音。和声 i7–IV7（Cm7(9)–F7(9) 交替）：F7(9) 的大三度正是 A，第 2 小节的 A 就落在 F9 的三音上，第 4 小节停在它的九音 G 上再循环回 Cm7(9)。A 只占半拍，却是最关键的音；把它降成 A♭ 就变成 C 自然小调。",
          "harmonyTip": "Cm7(9)（8-10-8-8-8-10）与 F7(9)（x-8-7-8-8-8）都在 7–10 品，一小节一换。F9 指型里的 A 正是 ♮6；即兴时围着 G–A–B♭ 与 A–B♭–C 转，别降成 A♭，也少用 B♮ 导音去“解决”。",
          "research": {
            "verdict": "东方Project 原曲确实会出现“ドリアの六度”，但 wiki 列出的四首（妖怪の山、神さびた古戦場、メイガスナイト、ゴーストリード）都只在个别小节/个别音上借用；改用同样有明确出处的《ミストレイク》（东方辉针城 1 面道中，ZUN）：独立分析博客 nitorism 把它列为“ドリア旋法の利用【Ⅰm→♭Ⅲ→Ⅳ…】”的范例，atwiki 曲页有“地味にドリアンスケールが使われてる”的评论与含 Ab/大三度的和弦表，Hooktheory 亦记录其主歌为 D♯m–G♯/D♯–B–C♯（i–IV–VI–VII）。其 A 段 flute 主题的 4 小节乐句音集恰好是完整的 D♯/E♭ Dorian 七个音，故选它。",
            "touhouCheck": "ZUN氏作曲音楽データベースWiki《教会旋法の考察》(pages/506) 明言“完全にドリア旋法のみで作曲された楽曲は存在せず”，并把借用分为四类；第 1 类（最具教会旋法味）为：妖怪の山～Mysterious Mountain（Aメロ 6 小節目）、神さびた古戦場～Suwa Foughten Field（A部 7 小節目）、メイガスナイト（A部 3 小節目）、ゴーストリード（イントロ 4 小節目）。另《七音音階…》(pages/507) 把 妖怪の山、信仰は儚き人間の為に、少女さとり、妖精大戦争、リジッドパラダイス 等列为七音音阶曲；nitorism《ZUN進行とその亜種》在“ドリア旋法の利用”一节直接点名 ミストレイク（Ⅰm→♭Ⅲ→Ⅳ）与 廃獄ララバイ；atwiki《ミストレイク》曲页(pages/516) 评论亦写“地味にドリアンスケールが使われてるよね、この曲”。",
            "candidatesConsidered": [
              {
                "name": "妖怪の山 ～ Mysterious Mountain（东方风神录 4 面，A 小调）",
                "evidence": "wiki 仅列 Aメロ第 6 小节；对 TouhouMIDICreator 版 MIDI 扫描：A 段 8 拍动机内 F♯（A Dorian 六度）只在个别乐句作经过（如 E5 A4 C5 E5 G5 F♯5 D5 D5 E5 C5），其余为 A 自然小调/五声",
                "decision": "rejected：非 4 小节持续 Dorian"
              },
              {
                "name": "神さびた古戦場 ～ Suwa Foughten Field（东方风神录 6 面，G 小调）",
                "evidence": "wiki 仅列 A部第 7 小节；各 MIDI 扒谱调性/移调不一致（Gm 原调、Dm、C♯m 等），未进一步逐音核验",
                "decision": "rejected：单小节借用，证据不足"
              },
              {
                "name": "メイガスナイト（妖精大戦争 EX，E）",
                "evidence": "Hooktheory 标为 E Dorian；wiki 仅列 A部第 3 小节。gondayu 版 MIDI“メロディ主”第 10–13 小节为 E4 G4 B4 A♯4 F♯4 G4 | A4 D♯4 E4 G4 F♯4 E4 B3 | E4 G4 B4 C♯5 D5 C♯5 B4 A4 | F♯4 B4 D♯5：含 A♯（Edim）与 D♯（B 大三和弦）等 E Dorian 外音，C♯ 仅第 3 小节一小段跑动",
                "decision": "rejected：只有 1 小节 Dorian 跑动，整体为和声/自然小调混合"
              },
              {
                "name": "ゴーストリード（东方神灵庙 1 面，D 小调）",
                "evidence": "wiki 仅列イントロ第 4 小节；Amiya GM 版 MIDI 引子主旋律以 D 小调音阶+G♯（导音）+B♭ 为主，B♮（D Dorian 六度）只在第 16 拍 B4/E4 出现一次",
                "decision": "rejected：单音借用"
              },
              {
                "name": "廃獄ララバイ（东方地灵殿 4 面，旧地狱）",
                "evidence": "nitorism 与 wiki(pages/506) 均提到 Dorian 六度，但 wiki 将其归为“F♯m→C♯m 临时转调”、nitorism 亦说“理論的に正確かどうかは怪しい”；未逐音核验",
                "decision": "rejected：更可能是转调而非调式"
              },
              {
                "name": "ミストレイク（东方辉针城 1 面道中，E♭/D♯）",
                "evidence": "nitorism 明列“ドリア旋法の利用【Ⅰm→♭Ⅲ→Ⅳ…】”；atwiki 曲页列 Aメロ和弦 Ebm｜Ebm・・Abm｜B Db｜Ebm … 并有 Dorian 评论；Hooktheory 主歌和弦 D♯m–G♯/D♯–B–C♯；MIDI 第 10–13 小节上声部 flute 旋律音集 = {D♯,E♯(F),F♯,G♯,A♯,B♯(C),C♯} 正好 7 个 Dorian 音（另仅 1 个半音经过音 D♮）",
                "decision": "chosen"
              }
            ],
            "chosen": {
              "title": "ミストレイク（Mist Lake / 雾之湖）",
              "composer": "ZUN",
              "work": "東方輝針城 ～ Double Dealing Character（2013）1 面道中テーマ（全长 1:30）",
              "originalMode": "E♭（D♯）Dorian：E♭ F G♭ A♭ B♭ C D♭；A 段主题含 C♮（♮6，D♯ 拼写为 B♯）与 F♮（Dorian 大二度 E♯），无 C♭/B♮",
              "excerpt": "MIDI 第 10–13 小节（拍 36.0–52.0）上声部 Flute vib（trk 3，GM Flute program 73，A♯4–A♯6）；原曲在第 14–17 小节原样重复该 4 小节乐句，第 18 小节起第三次重复",
              "originalHarmonyFromMidi": "第 1 小节 D♯m（i，第 4 拍转 F♯/C♯ 即 ♭III）；第 2 小节 D♯m → Fm（ii，含 B♯=C♮，Dorian 六度作和弦三音）；第 3 小节 B 大三和弦（♭VI）→ C♯ 大三和弦（♭VII，三音 E♯=F♮）；第 4 小节 D♯m（i），D♮ 为半音经过音。全部和弦都在 D♯ Dorian 内",
              "whyDorian": "该 4 小节乐句上声部音集 = 完整 D♯ Dorian 七音；C♮（Dorian 六度）在第 2 小节第 3 拍以 C♯→C♮→A♯→G♯ 的半音下行出现，F♮（Dorian 大二度）在第 1 小节上行跑动与第 3 小节末 F♯→F♮ 出现；无导音 D♯ 以外的增六度/无降六度 B（C♭）"
            },
            "sources": [
              "https://flier8000.xsrv.jp/music-theory/html/zun-chord-progression.html （nitorism《ZUN進行とその亜種》：「ドリア旋法の利用【Ⅰm→♭Ⅲ→Ⅳ…】東方輝針城 ～ Double Dealing Character.『ミストレイク』」；本地副本 nitorism.html）",
              "https://w.atwiki.jp/tohomusicdb/pages/516.html （ZUN氏作曲音楽データベースWiki ミストレイク：東方輝針城 1面道中、4/4、調性 E♭m、【Aメロ】Ebm｜Ebm・・Abm｜B Db｜Ebm｜Ebm｜Ebm Ab｜B Dm｜Ebm Ebm… 及评论“地味にドリアンスケールが使われてるよね、この曲。”）",
              "https://w.atwiki.jp/tohomusicdb/pages/176.html （調性ソート：ミストレイク 0:00～ 列在 変ホ短調/嬰ニ短調 Ebm/D#m 下）",
              "https://w.atwiki.jp/tohomusicdb/pages/506.html （教会旋法の考察：Touhou 的 Dorian 六度借用列表与“不存在纯 Dorian 曲”的说明；用于候选筛选）",
              "https://www.hooktheory.com/theorytab/view/zun/mist-lake （Hooktheory：Mist Lake，Key D♯ Minor，Tempo 144/140 BPM，4/4；Verse chords “D♯m – G♯/D♯ – B – C♯ (i – IV64 – VI – VII) 2 times, then i”；Note: 其和弦分段与 MIDI 的逐小节低音不完全一一对齐，但同样确认 IV 大三（G♯）、VI、VII 的 Dorian 和声）",
              "https://www.hooktheory.com/theorytab/artist/zun （ZUN 曲目表：Mist Lake D♯ Minor 140；Magus Night E Dorian 168——用于候选比较）",
              "https://www.midishow.com/en/midi/27686.html （MidiShow：「东方辉针城-ミストレイク」上传于 2014-03-08，MIDI type 1、14 tracks（其中 12 轨有音符）/12 channels：Rockabilly Acoustic Bass、Flute vib 227 notes、SteelStr.Gt2、Xylophone、Fingered Bs2、St.Strings、3D TB-303、Bright Star、St.Piano1、Flute vib 188 notes 等，与本次解析的 MIDI 轨道名/音符数逐项吻合；简介称还原度不错）",
              "https://github.com/AyHa1810/touhou-midi-collection （来源仓库：1 - Shooter Games/14 - Double Dealing Character/2. Mist Lake (unknown).mid，MD5 56ae37dce7c89ce1327fe7f5cdcbcff8）",
              "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued （另一仓库：1 - Shooter Games/14 - Double Dealing Character/02. Mist Lake (Unknown - SD).mid，MD5 与上完全相同，属同一份扒谱的转载而非独立第二来源）",
              "https://touhoudb.com/S/930 （Touhou Music Database：ミストレイク / Mist Lake，2013 東方輝針城，1 面，1:30）"
            ],
            "howVerified": "① 用 mido 解析 MIDI（tpb=480，4/4，144→140 BPM），trk 3 “Flute vib”（GM 73，音域 A♯4–A♯6，227 音）在拍 35.0 有 1 拍弱起 A♯4，拍 36.0–52.0 的四小节音符（起音拍/时值/音高）为：36.0 D♯5 ½、36.5 F5 ½、37.0 F♯5 ½、37.5 G♯5 ½、38.0 A♯5 1、39.0 D♯5 1 | 40.0 A♯5 1、41.0 C♯6 1、42.0 C6 ½、42.5 A♯5 ½、43.0 G♯5 1 | 44.0 F♯5 1、45.0 A♯5 1、46.0 G♯5 ½、46.5 F♯5 ½、47.0 F5 1 | 48.0 D♯5 1½、49.5 D5 ½、50.0 A♯4 1，随后 51.0–52.0 休止；拍 52.0 起同型乐句原样重复（52–68、68–76 两次），可交叉核对。② 下声部 trk 13 “Flute vib”（D4–D6，188 音）以平行三/四度同时演奏，如第 2 小节 42.0 G♯5、42.5 F♯5、43.0 F5，与上声部 C6–A♯5–G♯5 互为印证；trk 6 / trk 2 低音与 trk 7 St.Strings、trk 9 Bright Star 给出每小节和弦根音/三音（D♯m、D♯m→Fm、B→C♯、D♯m）。③ 逐音换算为相对 D♯ 的半音偏移（并整体移低八度），模 12 全部落在 Dorian 音阶 [0,2,3,5,7,9,10]；仅 D5 经过音（偏移 −1）不在音阶内，已省略并在 adaptationNote 说明。④ 调式/出处由 nitorism、atwiki 曲页、Hooktheory 三处独立文字来源确认。脚本 verify_phrases.py 复算见 melodyFit。",
            "confidence": "medium",
            "confidenceNote": "调式判定与出处：high（nitorism 明列为 Dorian 范例、atwiki 曲页与评论、Hooktheory 和弦均一致）；逐音音高/节奏：medium（无官方谱或官方 MIDI，依据一份广泛流传的爱好者全轨扒谱 MIDI——MidiShow 同款、两仓库同 MD5；已用其上下两条 flute 声部与和弦轨交叉核对，但未能取得独立的第二份逐音扒谱）。",
            "melodyFit": {
              "sa6FinalProgression": "Cm7(9) | F7(9) | Cm7(9) | F7(9)（app/site/mode-phrase-data.js 定稿；本建议与之一致，无需改动）",
              "chordToneCoverage": "13/15 拍 = 86.7%（第 4 小节休止 1 拍不计）；非和弦音共 3 处：F4（第 1 小节第 2 拍后半，Cm9 的 11 音）、B♭4（第 2 小节第 2 拍，F9 的 11/sus4 音，下行解决到三音 A）、F4（第 3 小节第 3 拍前半，11 音下行经过）——全部为调内音且时值 ≤1 拍",
              "note": "第 2 小节第 3 拍的 A4（s=9，♮6）正落在 F9 的三音上；第 4 小节停在 F9 的九音 G3 上，为开放的 Dorian 半终止，循环回 Cm9 自然衔接"
            },
            "caveats": [
              "原曲并非整首纯 Dorian：B 段/副歌出现 B♭ 大三、D♭ 大三、A♭m 等自然小调/和声小调色彩（atwiki 和弦表）；本卡只取 A 段主题的 4 小节 Dorian 乐句。",
              "逐音依据是爱好者扒谱 MIDI（“unknown” 上传，已被 MidiShow 转载并称还原度不错），不是官方谱；同仓库两份文件 MD5 相同，不构成独立第二来源，故 confidence=medium。",
              "为适配卡片做了两处改编：① 去掉 1 拍弱起（属音），让乐句从主音正拍开始；② 省略第 4 小节第 2 拍后半的半音经过音 D5（C 调记谱 B3）并把主音延长为 2 拍。因此 kind 标为“改编”而非“原曲动机摘录”；原曲弱起与经过音写法已完整记录在 adaptationNote。",
              "原曲主旋律所在八度为 E♭5–D♭6（含弱起 B♭4）；卡片整体移低八度记谱（主音 E♭4 / C 调 C4），页面移调到 C Dorian 后音域 G3–B♭4。",
              "主旋律中 ♮6 只出现 1 次共 0.5 拍（第 2 小节第 3 拍），但它处在 B♭→A→G→F 下行四音列与 F9 三音上，是全句唯一的“Dorian vs Aeolian”分水岭；Dorian 色彩另有很大一部分由和声（IV 大三/F9 的 A）承担。",
              "Hooktheory 记 Verse 和弦为 D♯m–G♯/D♯–B–C♯ 两遍后回 D♯m，与 MIDI 逐拍低音（第 2 小节后半为 Fm 而非 G♯）在分段/低音上略有出入；两者都只含 Dorian 音，不影响旋律与调式结论。"
            ]
          }
        },
        {
          "id": "dorian-2",
          "title": "妖怪之山 ～ Mysterious Mountain",
          "titleOrig": "妖怪の山　～ Mysterious Mountain",
          "work": "东方Project · 东方风神录（Mountain of Faith，2007，Windows）4 面道中主题",
          "composer": "ZUN（太田顺也）",
          "origin": "touhou",
          "kind": "改编",
          "section": "A 段主题开头（約 0:17–0:23；TouhouMIDICreator / BUN / Dekyo 版 MIDI 拍 48–64 = 第 13–16 小节：♮6 长音小节 + 6 小节主题的前 3 小节）",
          "sourceUrl": "https://w.atwiki.jp/tohomusicdb/pages/35.html",
          "confidence": "high",
          "tempoHint": 168,
          "notes": [
            {
              "s": 9,
              "t": 1,
              "d": 3
            },
            {
              "s": 7,
              "t": 4,
              "d": 1
            },
            {
              "s": 0,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 6.5,
              "d": 0.25
            },
            {
              "s": 5,
              "t": 7,
              "d": 1
            },
            {
              "s": 10,
              "t": 8,
              "d": 1
            },
            {
              "s": 5,
              "t": 9,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 10,
              "d": 1
            },
            {
              "s": 2,
              "t": 11,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 12,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 12.5,
              "d": 0.25
            },
            {
              "s": -5,
              "t": 13,
              "d": 1
            },
            {
              "s": 0,
              "t": 14,
              "d": 0.75
            },
            {
              "s": 0,
              "t": 15,
              "d": 0.5
            }
          ],
          "adaptationNote": "原调 A Dorian，摘录《妖怪之山》A 段开头：♮6 长音小节加主题前 3 小节，并移调到 C。原曲由 Bottle Blow 以八度叠奏，本卡只留上声部单线；开头 A 原记 2.75 拍取整为 3 拍，其余音符按三份扒谱一致的写法保留。",
          "progression": [
            {
              "roman": "i7(13)",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9·13",
              "symbol": "Cm7(9,13)",
              "tones": [
                0,
                3,
                7,
                10,
                2,
                9
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                10,
                10
              ],
              "note": "Cm9(13)（8-10-8-8-10-10）：把 ♮6 音 A 直接放进主和弦，最有 Dorian 味"
            },
            {
              "roman": "♭VIImaj7(13)",
              "rootSemi": 10,
              "quality": "maj7",
              "ext": "9·13",
              "symbol": "B♭maj7(9,13)",
              "tones": [
                10,
                2,
                5,
                9,
                0,
                7
              ],
              "voicing": [
                6,
                5,
                5,
                5,
                6,
                5
              ],
              "note": "B♭maj9(13)（6-5-5-5-6-5）：5 品横按三指，含 13 音 G 的 ♭VII"
            },
            {
              "roman": "♭IIImaj7",
              "rootSemi": 3,
              "quality": "maj7",
              "ext": "9",
              "symbol": "E♭maj7(9)",
              "tones": [
                3,
                7,
                10,
                2,
                5
              ],
              "voicing": [
                "x",
                6,
                5,
                7,
                6,
                6
              ],
              "note": "降三级大九 E♭maj9（x-6-5-7-6-6）：标准 maj9 把位，是 i 的关系大调"
            },
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9（8-10-8-8-8-10）：六弦齐全，♭3 E♭ 定下小调底色（沿用定稿）"
            }
          ],
          "why": "C 多里安（♮6=A）：第 1 小节第 2 拍起 A 长延 3 拍，是全句最醒目的音；随后 G–C–D–E♭–G–F、B♭–F–E♭–D–E♭、D–B♭–G–C 全部落在 C D E♭ F G A B♭ 七音内，没有一次 A♭。和声 i7(13)–♭VIImaj7(13)–♭IIImaj7–i7：Cm7(9,13) 直接含 A（13 音），把 ♮6 放在最前面，B♭maj7(9,13)、E♭maj7(9) 与 Cm7(9) 也全在调内；末小节 B♭–G–C 回到主音 C。若把 A 降成 A♭，这句就变成 C 自然小调。",
          "harmonyTip": "Cm7(9,13)（8-10-8-8-10-10）→ B♭maj7(9,13)（6-5-5-5-6-5）→ E♭maj7(9)（x-6-5-7-6-6）→ Cm7(9)（8-10-8-8-8-10）。第 1 小节的 Cm13 指型最高两弦正好是 A 与 D，把 3 拍 A 抱在 13 音里。即兴时先让 A 停满再下行到 G，或用 A–B♭–C 回绕主音，别弹 A♭。",
          "research": {
            "sources": [
              "https://w.atwiki.jp/tohomusicdb/pages/35.html （ZUN氏作曲音楽データベースWiki 曲页：妖怪の山 ～ Mysterious Mountain，東方風神録 4面道中）",
              "https://w.atwiki.jp/tohomusicdb/pages/176.html （調性ソート：本曲列于 イ短調 0:00～0:51 与 嬰ヘ短調 0:51～1:22；本卡片段属 0:00–0:51 的 A 小调段）",
              "https://w.atwiki.jp/tohomusicdb/pages/506.html （教会旋法の考察：第 1 类「教会旋法らしい雰囲気」首位即本曲，点名“Aメロの6小節目”的ドリアの六度；同页亦称 ZUN 曲无整首纯 Dorian）",
              "https://github.com/AyHa1810/touhou-midi-collection （ay/1 - Shooter Games/10 - Mountain of Faith/9. The Youkai Mountain ~ Mysterious Mountain (TouhouMIDICreator).mid、…(LeastLPZ).mid）",
              "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued （ev/1 - Shooter Games/10 - Mountain of Faith/09. … (BUN - SD90).mid、…(Dekyo ongen).mid）"
            ],
            "verification": "① 用 mido 抽取 4 份独立扒谱的主奏轨：TouhouMIDICreator T5（prog 76 Blown Bottle，八度叠奏）、BUN T3（prog 76）、Dekyo ongen T3/T4（去叠奏后的上声部）、LeastLPZ T1（prog 76）。前 3 份在拍 48–64（Dekyo 为 44.25–60.25，同型移 0.25 拍）的音符与时值逐项一致：F# 2.75（49.0 起）| E 1、A .5、B .5、C .5、E .25、D 1 | G 1、D .5、C 1、B .5、C .5 | B .5、G .25、E 1、A .75、A .5；LeastLPZ 为简化变体（第 2 小节无经过音 B：E A C D E D；G .5、A .5+1.0）。② 相对 A 的半音偏移模 12 全部落在 [0,2,3,5,7,9,10]，音集 = 完整 7 音 A Dorian，无 F♮（=♭6）。③ 和声由 LeastLPZ 弦乐 T8 / 贝斯 T7 核对：第 1 小节 Am 3 拍→G 1 拍，第 2 小节 G 2 拍→F 2 拍，第 3 小节 F 1 拍→G 3 拍，第 4 小节 Am 3 拍→Bm 1 拍。④ 自写扫描器（scan_dorian2.py，2782 个东方 MIDI）以 A Dorian 7 音窗口在 6 份文件中命中本曲同一段。⑤ 4/4、BPM 168（TMC 的 set_tempo；BUN/Dekyo 同）。",
            "caveats": [
              "原曲 A 段 6 小节主体乐句（TMC 记法）为：E A B C E D | G D C B C | B G E A A | E A C E G F# | D D E C B G | B A(3)，前面另有一个 F# 长音小节（拍 48–52）。本卡取“F# 长音小节 + 主题前 3 小节”（拍 48–64）；另一合法切法是主题后 4 小节（拍 60–76：B G E A A | E A C E G F# | D D E C B G | B A(3)，♮6 只占第 2 小节第 4 拍 1 拍、但末音主音 A 停 3 拍）。两种都 100% 在 A Dorian 内；本卡选了 ♮6 更醒目的前者（3 拍），代价是末小节只在最后一拍半停在 A。",
              "开头 F# 原记 2.75 拍并带 0.25 拍空隙，本卡取整为 3.0 拍；原曲为八度叠奏的 Bottle Blow 声部，本卡只保留上声部：因此 kind 为“改编”。",
              "原曲和声并非全部在 A Dorian 内：第 2 小节后半–第 3 小节开头用 F 大三（F2–C3–F3，♭VI = A 自然小调借色）。suggestedChords 按契约改为全调内的 ♭VIImaj7(13) 与 ♭IIImaj7（G6/9→Cmaj9），故与原曲伴奏不逐小节一致；原曲琶音中 G–D–C–B–C 句在 F 和弦上只形成 F 的 9/6 色彩。",
              "wiki 的原话是“ドリアの六度が一時的に借用されている”，本曲 0:51 之后转 F# 小调，全曲并非纯 Dorian；本卡只摘取 A 小调段中旋律恰为全 Dorian 音集的 4 小节。"
            ]
          }
        },
        {
          "id": "dorian-3",
          "title": "废狱摇篮曲",
          "titleOrig": "廃獄ララバイ",
          "work": "东方Project · 东方地灵殿（Subterranean Animism，2008，Windows）5 面道中主题",
          "composer": "ZUN（太田顺也）",
          "origin": "touhou",
          "kind": "改编",
          "section": "A 段主旋律（长笛）第二句，4 小节（F# Dorian；BUN / sagittarius shikoku / akira 版 MIDI 拍 56–72 ≈ 原曲 0:21–0:28，属 wiki 标 F#m 的 0:15–1:05 段；Fujirobert 版因前奏较长记在拍 144–160）",
          "sourceUrl": "https://w.atwiki.jp/tohomusicdb/pages/322.html",
          "confidence": "high",
          "tempoHint": 156,
          "notes": [
            {
              "s": 7,
              "t": 0,
              "d": 1
            },
            {
              "s": 10,
              "t": 1,
              "d": 1
            },
            {
              "s": 12,
              "t": 2,
              "d": 1.5
            },
            {
              "s": 14,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 4,
              "d": 1
            },
            {
              "s": 9,
              "t": 5,
              "d": 1.5
            },
            {
              "s": 7,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 7,
              "d": 1
            },
            {
              "s": 7,
              "t": 8,
              "d": 1.5
            },
            {
              "s": 0,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 10,
              "d": 1
            },
            {
              "s": 5,
              "t": 11,
              "d": 1
            },
            {
              "s": 3,
              "t": 12,
              "d": 1
            },
            {
              "s": 2,
              "t": 13,
              "d": 1
            },
            {
              "s": 0,
              "t": 14,
              "d": 2
            }
          ],
          "adaptationNote": "原调 F♯ Dorian，取《废狱摇篮曲》A 段主旋律第二句 4 小节并移调到 C。原曲为单声部长笛，15 个音的音高与时值顺序全保留，只把第 3 小节开头的 G（1.375→1.5 拍）与末音 C（1.875→2 拍）量化取整，故标改编。",
          "progression": [
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9（8-10-8-8-8-10）：六弦齐全，♭3 E♭ 定下小调底色（沿用定稿）"
            },
            {
              "roman": "IV7",
              "rootSemi": 5,
              "quality": "7",
              "ext": "9",
              "symbol": "F7(9)",
              "tones": [
                5,
                9,
                0,
                3,
                7
              ],
              "voicing": [
                "x",
                8,
                7,
                8,
                8,
                8
              ],
              "note": "IV 级属九 F9（x-8-7-8-8-8）：三音 A 就是 Dorian 的 ♮6，招牌和弦（沿用定稿）"
            },
            {
              "roman": "i11",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9·11",
              "symbol": "Cm11",
              "tones": [
                0,
                3,
                7,
                10,
                2,
                5
              ],
              "voicing": [
                8,
                8,
                8,
                8,
                8,
                10
              ],
              "note": "Cm11（8-8-8-8-8-10）：食指 8 品横按 + 小指 10 品，加 11 音 F 更空旷"
            },
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9（8-10-8-8-8-10）：六弦齐全，♭3 E♭ 定下小调底色（沿用定稿）"
            }
          ],
          "why": "C 多里安（♮6=A）：全句 15 个音恰好用满 C D E♭ F G A B♭ 七音，没有 A♭ 或 B♮。♮6（A）在第 2 小节以 1.5 拍长音出现，夹在 B♭ 与 G 之间形成 B♭–A–G–F 的下行，是全句最醒目的多里安瞬间；随后第 3–4 小节 G–C–G–F｜E♭–D–C 级进回落到主音 C。和声 i7–IV7–i11–i7：F7(9) 的大三度 A 正好托住长音 A，Cm7(9) 与 Cm11 把主音钉稳；若把 A 降成 A♭，就变成 C 自然小调。",
          "harmonyTip": "第 2 小节务必弹 F7(9)（x-8-7-8-8-8），指型里的 A 正是 ♮6，别换成 Fm7；其余三小节用 Cm7(9)（8-10-8-8-8-10）与 Cm11（8-8-8-8-8-10）托住主音。即兴时把 B♭→A→G→F 当核心动机，让 A 在 F9 上停住再落到 G，避免弹 A♭。",
          "research": {
            "sources": [
              "https://w.atwiki.jp/tohomusicdb/pages/322.html （ZUN氏作曲音楽データベースWiki 曲页：廃獄ララバイ，東方地霊殿 5面道中）",
              "https://w.atwiki.jp/tohomusicdb/pages/176.html （調性ソート：本曲列于 嬰ヘ短調 0:15～1:05 / 2:06～2:57、イ短調 1:06～1:24、変ロ短調 1:24～2:06、ト短調 他）",
              "https://flier8000.xsrv.jp/music-theory/html/zun-chord-progression.html （nitorism《ZUN進行とその亜種》「ドリア旋法の利用【Ⅰm→♭Ⅲ→Ⅳ…】」一节点名『廃獄ララバイ』，解释其 ♭Ⅲ→Ⅳ 的 Dorian 用法；本地副本 /tmp/mode_swarm/mixo_dorian/nitorism.html）",
              "https://github.com/AyHa1810/touhou-midi-collection （ay/…/11 - Subterranean Animism/10. Lullaby of Deserted Hell (akira).mid、(Bessem).mid 等 6 份不同作者扒谱）",
              "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued （ev/…/11 - Subterranean Animism/10. Lullaby of Deserted Hell (Fujirobert).mid、(BUN - SD90).mid、(sagittarius shikoku - GM).mid 等 5 份）"
            ],
            "verification": "① 用 mido 解析 11 份不同作者的东方 MIDI：Fujirobert T5（Flute，拍 144–160，F#）与 akira T3（拍 52–68，F#）在音高、时值上逐音相同：C#5 1、E5 1、F#5 1.5、G#5 .5 | E5 1、D#5 1.5、C#5 .5、B4 1 | C#5 1.375、F#4 .5、C#5 1、B4 1 | A4 1、G#4 1、F#4 1.875；BUN T3（拍 56–72，F#）与 sagittarius shikoku T2（拍 52–68，F#）音高完全相同，时值略短（E .75、C# 1.25、F# 1.75）；Bessem 版记在 C#（移调 +7 半音）但相对音程完全一致。② 相对 F# 的半音偏移模 12 = {0,2,3,5,7,9,10} 七音齐全（D#=+9 占 1.5 拍）。③ 自写扫描器 scan_dorian2.py 对 11 份本曲 MIDI 扫描，其中 Fujirobert、akira（ay/ev 同文件）、sagittarius shikoku（ay/ev 同文件）、BUN、Bessem 5 位扒谱者的文件均以同一 4 小节句命中（F#、移高 4 个半音的 B♭、移高 7 个半音的 C# 三种记谱，相对音程一致）。④ 4/4（BUN 文件开头 time_signature 4/4，主体 4 拍小节；akira 的 3/4 标记在曲末段），BPM 156（BUN/akira set_tempo）。",
            "caveats": [
              "和声：Fujirobert 的伴奏轨（Nylon Gt T12 / 贝斯 T14）在这 4 小节里写得较花且含调外音（出现过 F♮、D♮、D# 大三、C# 大三、A 大三、B 大三、F#m 等，接近半音下行/爵士化配置），不能当作原曲和弦的可靠依据；suggestedChords 是按旋律与 Dorian 语法重建的全调内进行（i7–IV7–i11–i7），不是原曲伴奏的逐小节转写。",
              "Fujirobert 的 Flute 与 Organ1 轨在此段音高完全相同（同一旋律叠奏），Trumpet/Strings 轨未在此段出现；本卡只取 Flute 单线。",
              "节奏取整两处：1.375→1.5、1.875→2.0（不同扒谱记为 1.25 / 1.75），因此 kind 标“改编”。",
              "nitorism 同时提醒：把 廃獄ララバイ 的 ♭Ⅲ→Ⅳ 理解为“临时转属调”也说得通（“理論的に正確かどうかは怪しい”）；但本卡摘取的这句旋律本身是完整 F# Dorian 七音、无导音 E#，作为 Dorian 旋律教材没有疑义。"
            ]
          }
        },
        {
          "id": "dorian-4",
          "title": "西恩主题曲",
          "titleOrig": "Cyan's Theme（FFVI 原声轨名「Cyan」）",
          "work": "最终幻想 VI（Final Fantasy VI，Super Famicom / SNES，1994，Square；作曲：植松伸夫）——角色 Cyan Garamonde（西恩·加拉蒙德）主题",
          "composer": "植松伸夫（Nobuo Uematsu）",
          "origin": "acg",
          "kind": "改编",
          "section": "开场 A 段主题第 1 句（0:00–0:12 的 4 小节；vgmusic「Cyan.mid」记于拍 2–18，「cyan2.mid」等记于拍 0–16.5）",
          "sourceUrl": "https://www.vgmusic.com/music/console/nintendo/snes/Cyan.mid",
          "confidence": "high",
          "tempoHint": 75,
          "notes": [
            {
              "s": 7,
              "t": 0,
              "d": 1
            },
            {
              "s": 12,
              "t": 1,
              "d": 1
            },
            {
              "s": 10,
              "t": 2,
              "d": 2
            },
            {
              "s": 9,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 6,
              "d": 2.5
            },
            {
              "s": 7,
              "t": 9,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 14,
              "t": 10,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 10.5,
              "d": 2.5
            },
            {
              "s": 9,
              "t": 13,
              "d": 0.25
            },
            {
              "s": 7,
              "t": 13.25,
              "d": 0.25
            },
            {
              "s": 5,
              "t": 13.5,
              "d": 0.25
            },
            {
              "s": 9,
              "t": 13.75,
              "d": 0.25
            },
            {
              "s": 7,
              "t": 14,
              "d": 2
            }
          ],
          "adaptationNote": "原调 C Dorian（各扒谱均按 C 记谱，无移调）。改编自独奏长笛/竖笛主题：省略全部倚音，按小节线整理连音线时值（开头 B♭ 取 2 拍、第 2 小节 G 取 2.5 拍、末音 G 取 2 拍）；第 4 小节十六分回音 A–G–F–A 取自该句第二次陈述。",
          "progression": [
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9（8-10-8-8-8-10）：六弦齐全，♭3 E♭ 定下小调底色（沿用定稿）"
            },
            {
              "roman": "IV7",
              "rootSemi": 5,
              "quality": "7",
              "ext": "9",
              "symbol": "F7(9)",
              "tones": [
                5,
                9,
                0,
                3,
                7
              ],
              "voicing": [
                "x",
                8,
                7,
                8,
                8,
                8
              ],
              "note": "IV 级属九 F9（x-8-7-8-8-8）：三音 A 就是 Dorian 的 ♮6，招牌和弦（沿用定稿）"
            },
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9（8-10-8-8-8-10）：六弦齐全，♭3 E♭ 定下小调底色（沿用定稿）"
            },
            {
              "roman": "IV7",
              "rootSemi": 5,
              "quality": "7",
              "ext": "9",
              "symbol": "F7(9)",
              "tones": [
                5,
                9,
                0,
                3,
                7
              ],
              "voicing": [
                "x",
                8,
                7,
                8,
                8,
                8
              ],
              "note": "IV 级属九 F9（x-8-7-8-8-8）：三音 A 就是 Dorian 的 ♮6，招牌和弦（沿用定稿）"
            }
          ],
          "why": "C 多里安（♮6=A）：全句只用 C D F G A B♭ 六个音，缺 ♭3 的 E♭（E♭ 只由 Cm7(9)、F7(9) 和弦补出），也没有 A♭。第 2 小节的 A–F–G 与第 4 小节的十六分回音 A–G–F–A–G 反复点出 ♮6（A），而且正好踩在 F7(9) 的三音、根音与九音上。和声 i7–IV7（Cm7(9)–F7(9) 交替）用大三 IV 级 F9 托住 A，并由 Cm9、F9 里的 E♭ 补上旋律缺的 ♭3，立住 C 小调主音；若把 A 降成 A♭ 或把 F9 换成 Fm7，就变成 C 自然小调。",
          "harmonyTip": "Cm7(9)（8-10-8-8-8-10）与 F7(9)（x-8-7-8-8-8）一小节一换：第 2、4 小节的 A 落在 F9 的三音上，G 落在九音上，手指不必大动。即兴时把 A–G–F–A 的回音放慢成目标音型（A→F→G），让 A 停住再落入 G，别弹 A♭，也别把 F9 换成 Fm7。",
          "research": {
            "sources": [
              "https://www.vgmusic.com/music/console/nintendo/snes/Cyan.mid （VGMusic「Cyan (4)」，prog 73 Flute 主旋律 + 铜管/弦乐，4/4，BPM 75）",
              "https://www.vgmusic.com/music/console/nintendo/snes/cyan2.mid （VGMusic「Cyan's Theme」，Gwendhal 扒谱，4/4，BPM 75，Flute 轨 80 音）",
              "https://www.vgmusic.com/music/console/nintendo/snes/CyansTheme.mid （VGMusic「Cyan's Theme」另一版，4/4，Flute + Recorder 轨）",
              "https://www.vgmusic.com/music/console/nintendo/snes/FF6-_Cyan%27s_Theme.mid （VGMusic「Cyan (3)」，Staff 分轨谱面版，BPM 78，Staff-9 低音/Staff-11 定音鼓为 C3 持续音，Staff-6/7/8 弦乐为 E♭+G+B♭）",
              "https://www.vgmusic.com/music/console/nintendo/snes/FF3_Cyan.mid （VGMusic「Cyan (XG)」，Teck 扒谱，BPM 75，弦乐整段 C3–E♭3–G3–B♭3 = Cm7）",
              "https://www.vgmusic.com/music/console/nintendo/snes/ （VGMusic.com Super Nintendo 分区，FF6「Cyan / Cyan's Theme」条目列表）"
            ],
            "verification": "① 从 VGMusic 下载 6 份 FF6 Cyan 主题 MIDI，用 mido 逐音对齐主旋律：Cyan.mid T1 Flute（拍 2–18）、cyan2.mid T1（拍 0–16.5）、CyansTheme.mid T1、FF6-_Cyan's_Theme.mid Staff-2（prog 74 主奏，去 0.06 拍倚音）、FF3_Cyan.mid T3（Apache Flute）五份主旋律的音高序列一致：G C B♭ | (B♭) A F G | G C D B♭ | (B♭) A G F [A] G，相对 C 全部属于 C Dorian 音集 [0,2,3,5,7,9,10]（无 E♮、无 E♭、无 D♭）。② 调性核对：FF6 staff 版 Staff-9 低音与 Staff-11 定音鼓在拍 0–40 全程 C3 持续音，Staff-6/7/8 弦乐同时只有 E♭、G、B♭（合起来 Cm7）；FF3_Cyan.mid T5 弦乐为 C3–E♭3–G3–B♭3 的 Cm7 十六分音型；Cyan.mid 低音为 C3 持续 + 第 8 小节 B♭2–F3（♭VII→C）。故主音 = C、和弦 = Cm7（C Dorian 的 i7），♮6 = A。③ 速度取 Cyan.mid / cyan2.mid / FF3_Cyan.mid 的 75 BPM（staff 版 78）。",
            "caveats": [
              "本卡是“去倚音 + 连音线取整 + 取第二次陈述的完整十六分回音”的改编（见 adaptationNote）：末音 G 在新旧扒谱里为 2–3.5 拍不等，本卡取 2.0 拍；开头 B♭ 取 2.0 拍（原 2.5–2.94）。旋律音高本身未改。",
              "旋律只用 C D F G A B♭ 六音，不含 ♭3（E♭）：E♭ 只出现在和声与低音（Cm7 的 ♭3），这是原曲写法，不是漏音；因此单看旋律是“六声 Dorian”，需要低音 C 与大三 IV（F9）才能听出小调主和弦。",
              "原曲 FF6 的和声是 Cm7/C 持续音上的静态铺底（FF3 XG 版弦乐整段 Cm7；staff 版弦乐只有 E♭–G–B♭ 三音，靠低音 C 补全），并非 i7–IV7 交替；suggestedChords 的 F9（IV7）是为贴合旋律 A–F–G / A–G–F–A 而做的 Dorian 化重配，属建议和声而非原曲逐小节和弦。",
              "原曲为 SFC 音源，实际音高与 A=440 可能有细微偏差；所有扒谱均按 C 记谱，本卡沿用 C。"
            ]
          }
        },
        {
          "id": "dorian-5",
          "title": "幽灵乐团 ～ Phantom Ensemble",
          "titleOrig": "幽霊楽団　～ Phantom Ensemble",
          "work": "东方Project · 东方妖妖梦（Perfect Cherry Blossom，2003，Windows）4 面道中主题（普莉兹姆利巴三姐妹 theme）",
          "composer": "ZUN（太田顺也）",
          "origin": "touhou",
          "kind": "改编",
          "section": "A 段开头主题的 4 小节收束句（约 0:08–0:14；Fujirobert 版 MIDI 拍 20–36 = 第 6–9 小节；ryoya1295 版对应拍 44–66 一带；该 4 小节句在曲首与后续段落反复出现）",
          "sourceUrl": "https://w.atwiki.jp/tohomusicdb/pages/262.html",
          "confidence": "medium",
          "tempoHint": 156,
          "notes": [
            {
              "s": -2,
              "t": 0,
              "d": 0.5
            },
            {
              "s": -5,
              "t": 0.5,
              "d": 1.5
            },
            {
              "s": 3,
              "t": 2,
              "d": 1
            },
            {
              "s": 2,
              "t": 3,
              "d": 1
            },
            {
              "s": 0,
              "t": 4,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 4.5,
              "d": 1.5
            },
            {
              "s": 5,
              "t": 6,
              "d": 1
            },
            {
              "s": 3,
              "t": 7,
              "d": 1
            },
            {
              "s": 2,
              "t": 8,
              "d": 0.5
            },
            {
              "s": -3,
              "t": 8.5,
              "d": 1.5
            },
            {
              "s": 7,
              "t": 10,
              "d": 1
            },
            {
              "s": 5,
              "t": 11,
              "d": 1
            },
            {
              "s": 10,
              "t": 12,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 12.5,
              "d": 3.5
            }
          ],
          "adaptationNote": "原调 C♯ Dorian，取《幽灵乐团》A 段开头主题的 4 小节收束句并移调到 C。原曲钢琴右手为高、低八度叠奏，本卡只取上声部单线并省略长音下方的回声声部；附点节奏按其中一份扒谱保留，另一份为等时值简化记谱。",
          "progression": [
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9（8-10-8-8-8-10）：六弦齐全，♭3 E♭ 定下小调底色（沿用定稿）"
            },
            {
              "roman": "♭IIImaj7",
              "rootSemi": 3,
              "quality": "maj7",
              "ext": "9",
              "symbol": "E♭maj7(9)",
              "tones": [
                3,
                7,
                10,
                2,
                5
              ],
              "voicing": [
                "x",
                6,
                5,
                7,
                6,
                6
              ],
              "note": "降三级大九 E♭maj9（x-6-5-7-6-6）：标准 maj9 把位，是 i 的关系大调"
            },
            {
              "roman": "IV7",
              "rootSemi": 5,
              "quality": "7",
              "ext": "9",
              "symbol": "F7(9)",
              "tones": [
                5,
                9,
                0,
                3,
                7
              ],
              "voicing": [
                "x",
                8,
                7,
                8,
                8,
                8
              ],
              "note": "IV 级属九 F9（x-8-7-8-8-8）：三音 A 就是 Dorian 的 ♮6，招牌和弦（沿用定稿）"
            },
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9（8-10-8-8-8-10）：六弦齐全，♭3 E♭ 定下小调底色（沿用定稿）"
            }
          ],
          "why": "C 多里安（♮6=A）：这句走 i7–♭IIImaj7–IV7–i7。第 1 小节 B♭–G–E♭–D 全是 Cm7(9) 的和弦音，第 2 小节 C–B♭–F–E♭ 落到 ♭III 级 E♭maj7(9)；第 3 小节 D–A–G–F 里 ♮6（A）以 1.5 拍长音出现，正是 F7(9) 的大三度；最后 B♭→C 回到 Cm7(9) 并停 3.5 拍。全句 14 个音用满 C D E♭ F G A B♭ 七音，若把 A 降成 A♭（或把 F9 换成 Fm7），就变成 C 自然小调。",
          "harmonyTip": "按 Cm7(9)（8-10-8-8-8-10）→ E♭maj7(9)（x-6-5-7-6-6）→ F7(9)（x-8-7-8-8-8）→ Cm7(9) 走。第 3 小节 D→A 的 D 是 13 音、A 是 F9 的三音（=♮6），让 A 停满 1.5 拍再落到 G；即兴时把 A–G–F 或 A→B♭→C 当目标，别弹 A♭，也别把 E♭maj7 弹成 E♭m。",
          "research": {
            "sources": [
              "https://w.atwiki.jp/tohomusicdb/pages/262.html （ZUN氏作曲音楽データベースWiki 曲页：幽霊楽団 ～ Phantom Ensemble，東方妖々夢 4面道中）",
              "https://w.atwiki.jp/tohomusicdb/pages/176.html （調性ソート：本曲列于 嬰ハ短調 0:00～0:51，另在 ロ短調 0:00～0:51 处也出现一次（该行标 東方花映塚）；以及 ニ短調・ホ短調 0:51～1:17、変ホ短調・ヘ短調 1:17～1:41 等转调段）",
              "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued （ev/1 - Shooter Games/07 - Perfect Cherry Blossom/09. Phantom Band ~ Phantom Ensemble (Fujirobert).mid：T1 prog 0 钢琴高八度主旋律、T6 prog 0 低八度同型，拍 20–36）",
              "https://github.com/AyHa1810/touhou-midi-collection （ay/1 - Shooter Games/9 - Phantasmagoria of Flower View/8. Phantom Band ~ Phantom Ensemble (ryoya1295).mid：T2 prog 0 钢琴主旋律，拍 39–65，同音高序列的简化节奏版）"
            ],
            "verification": "① 用 mido 解析 Fujirobert 版：T1（高八度）与 T6（低八度）两条钢琴轨拍 20–36 完全同型：B 0.5、G# 1.5、E 1、D# 1 | C# 0.5、B 1.5、F# 1、E 1 | D# 0.5、A# 1.5、G# 1、F# 1 | B 0.5、C# 3.5（T6 低八度同音名）；ryoya1295 版 T2（拍 39–65）给出同一旋律的音高骨架 G# E D# C# B F# E D# A# G# F# B C#，但节奏简化（如 E 2、D# 2、A# 3、C# 2 拍）。② 相对 C# 的半音偏移模 12 全部落在 [0,2,3,5,7,9,10]：−2→10(♭7)、−5→7(5)、3(♭3)、2(2)、0(1)、5(4)、−3→9(♮6)、7(5)、10(♭7)、12→0(1)，七音齐全，♮6 的 A# 占 1.5 拍。③ 和声核对：Fujirobert T7（prog 49，拍 20–36）与 T2 低音：拍 20–23 低音 G#/C#（C#m 系）、拍 24–27 低音 E 且和弦 E–B（T7）/E–D#–B（T2）→ E 大三、拍 28–31 低音 F# 且 T7 同时奏 F#–A# → F# 大三含 A#（♮6 作三音）、拍 32–35 T7 低音 A→B 而旋律 C# 长音 3.5 拍（原曲 ♭VI 借色，本卡改 C#m9）。④ 吉他/钢琴轨 T12（prog 23，370 音）在拍 8–36 重复该主题的分解和弦织体，未含额外旋律音。⑤ 4/4，BPM 156（Fujirobert set_tempo）。",
            "caveats": [
              "两份独立扒谱对音高骨架一致，但节奏细节不同：本卡采用 Fujirobert 版的附点节奏（0.5+1.5 / 1+1 / 3.5），ryoya1295 版为等时值简化记谱（2/2/1/3、末音 2 拍），未能取得第三份逐音扒谱或官方谱，故 confidence 定 medium。",
              "原曲第 4 小节长音 C#6 下方有回声/分解和弦声部（G#4–E5–F#5–D#5–F#4–E4–D#4…），本卡把该声部省略、只保留主旋律长音；这是多声部→单声部的删减，不改变主旋律。",
              "原曲这段收束句前面的 4 小节（G#–E–D#–C#–B–F#–E…，ryoya1295 拍 39–44 起）同样全在 C# Dorian 内，但其最高声部与低八度叠奏、拍 9 的 B–C# 属于句尾；本卡取的拍 20–36 是包含完整“♭7–5–♭3–9”起句与长音主音收束的 4 小节。",
              "原曲伴奏第 4 小节用 A 大三（♭VI，含 A♮）+B 低音，不属于 C# Dorian；suggestedChords 按契约换成全调内的 C#m9，因此第 4 小节和弦与原曲伴奏不同。另：atwiki 在 0:00–0:51 处同时列了 C#m（PCB）与 Bm（标 東方花映塚）两种调，可能是游戏音高略偏 A=440 或两版本编曲不同；本卡按 PCB 系 C#m 扒谱（C# Dorian）记写，相对音程不受影响。"
            ]
          }
        }
      ]
    },
    {
      "id": "aeolian",
      "name": "Aeolian",
      "zh": "伊奥利亚（自然小调）",
      "order": 5,
      "color": "#1d6fb8",
      "characteristic": "♭6",
      "characteristicText": "降六度（♭6）",
      "scale": [
        0,
        2,
        3,
        5,
        7,
        8,
        10
      ],
      "badge": {
        "major": "vim7",
        "majorExt": "9",
        "minor": "im7",
        "minorExt": "9"
      },
      "phrases": [
        {
          "title": "信仰是为了虚幻之人",
          "titleOrig": "信仰は儚き人間の為に",
          "work": "东方Project · 东方风神录 ～ Mountain of Faith · 5面Boss 东风谷早苗主题曲",
          "composer": "ZUN",
          "origin": "touhou",
          "kind": "改编",
          "section": "主旋律 8 小节循环的后 4 小节（B 句，约 0:21–0:27；原调 C♯ 小调）",
          "sourceUrl": "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/10%20-%20Mountain%20of%20Faith/11.%20Faith%20Is%20for%20the%20Transient%20People%20%28KR.Palto47%20-%20GS%2088Pro%29.mid",
          "confidence": "high",
          "notes": [
            {
              "s": -4,
              "t": 0,
              "d": 2
            },
            {
              "s": -4,
              "t": 2,
              "d": 0.75
            },
            {
              "s": -2,
              "t": 2.75,
              "d": 0.75
            },
            {
              "s": 0,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 4,
              "d": 2
            },
            {
              "s": 0,
              "t": 6,
              "d": 0.75
            },
            {
              "s": 2,
              "t": 6.75,
              "d": 0.75
            },
            {
              "s": 3,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 8,
              "d": 1
            },
            {
              "s": 0,
              "t": 9,
              "d": 1
            },
            {
              "s": 2,
              "t": 10,
              "d": 0.75
            },
            {
              "s": 3,
              "t": 10.75,
              "d": 0.75
            },
            {
              "s": 5,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 12,
              "d": 4
            }
          ],
          "tempoHint": 165,
          "adaptationNote": "原调 C♯ 小调，C 调记谱比原调低半音；取 8 小节主循环第 5–8 小节，把第 3 小节第 1 拍原曲的导音（C 调记谱 B♮）改为调内 ♭7（B♭），其余音符原样；伴奏改为全调内的 ♭VImaj7(9)（A♭maj7(9)）–Cm7(9)–B♭7(9)–Cm7(9)。",
          "id": "aeolian-1",
          "progression": [
            {
              "roman": "♭VImaj7",
              "rootSemi": 8,
              "quality": "maj7",
              "ext": "9",
              "symbol": "A♭maj7(9)",
              "tones": [
                8,
                0,
                3,
                7,
                10
              ],
              "voicing": [
                4,
                3,
                5,
                3,
                4,
                "x"
              ],
              "note": "♭VI A♭maj9：把自然小调独有的 ♭6（A♭）放进和弦；第 1 小节旋律 A♭–A♭–B♭–C 正是根音–9–3"
            },
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "自然小调主和弦 Cm9：第 2 小节旋律 C–C–D–E♭ 正好是根音–9–♭3"
            },
            {
              "roman": "♭VII7",
              "rootSemi": 10,
              "quality": "7",
              "ext": "9",
              "symbol": "B♭7(9)",
              "tones": [
                10,
                2,
                5,
                8,
                0
              ],
              "voicing": [
                "x",
                1,
                0,
                1,
                1,
                1
              ],
              "note": "♭VII7 B♭9（B♭ D F A♭ C）全在自然小调内；第 3 小节旋律 B♭–C–D–E♭–F 从 ♭7 上行到 4"
            },
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "回到 i；第 4 小节长音 D 是 Cm9 的 9 音，回环到 ♭VI 形成自然小调的 ♭VI–i–♭VII–i 循环"
            }
          ],
          "why": "原调 C♯ 小调，C 调记谱：第 1 小节在 ♭VImaj7（A♭maj7(9)）上以 ♭6（A♭）长音 2 拍起句，再 A♭–B♭–C 上行到主音；第 2 小节换 i7（Cm7(9)），C 长音后 C–D–E♭ 带出 2 音与 ♭3；第 3 小节在 ♭VII7（B♭7(9)）上自 ♭7（B♭）起句，B♭–C–D–E♭–F 级进上行；第 4 小节回到 Cm7(9)，停在 9 音 D 上长延 4 拍。全句没有导音 B♮，把 B♭ 升成 B 就滑向和声小调。",
          "harmonyTip": "伴奏走 ♭VI–i7–♭VII7–i7：A♭maj7(9)（4-3-5-3-4-x）→ Cm7(9)（8-10-8-8-8-10）→ B♭7(9)（x-1-0-1-1-1）→ Cm7(9)（8-10-8-8-8-10）。即兴抓住 ♭6（A♭）与 ♭7（B♭）两个“泪点音”，长停 A♭ 或 E♭，别把 B♭ 升成 B♮。",
          "research": {
            "sources": [
              {
                "type": "midi",
                "label": "AyHa1810/touhou-midi-collection — Faith is for the Transient People (sweetmusic).mid",
                "url": "https://github.com/AyHa1810/touhou-midi-collection/blob/main/1%20-%20Shooter%20Games/10%20-%20Mountain%20of%20Faith/11.%20Faith%20is%20for%20the%20Transient%20People%20%28sweetmusic%29.mid"
              },
              {
                "type": "midi",
                "label": "EVDA-Nitori/Touhou-MIDI-Collection-Reissued — Faith Is for the Transient People (KR.Palto47 - GS 88Pro).mid",
                "url": "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/10%20-%20Mountain%20of%20Faith/11.%20Faith%20Is%20for%20the%20Transient%20People%20%28KR.Palto47%20-%20GS%2088Pro%29.mid"
              },
              {
                "type": "midi",
                "label": "EVDA-Nitori/Touhou-MIDI-Collection-Reissued — Faith is for the Transient People (Fujirobert).mid",
                "url": "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/10%20-%20Mountain%20of%20Faith/11.%20Faith%20is%20for%20the%20Transient%20People%20%28Fujirobert%29.mid"
              },
              {
                "type": "midi",
                "label": "AyHa1810/touhou-midi-collection — Faith is for the Transient People (rongns_2).mid",
                "url": "https://github.com/AyHa1810/touhou-midi-collection/blob/main/1%20-%20Shooter%20Games/10%20-%20Mountain%20of%20Faith/11.%20Faith%20is%20for%20the%20Transient%20People%20%28rongns_2%29.mid"
              },
              {
                "type": "midi",
                "label": "EVDA-Nitori/Touhou-MIDI-Collection-Reissued — Faith is for the Transient People (icebhm23230 - GM).mid",
                "url": "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/10%20-%20Mountain%20of%20Faith/11.%20Faith%20is%20for%20the%20Transient%20People%20%28icebhm23230%20-%20GM%29.mid"
              },
              {
                "type": "wiki",
                "label": "ZUN氏作曲音楽データベースWiki「信仰は儚き人間の為に」(BPM 165, 4/4, 調性 嬰ハ短調 C#m)",
                "url": "https://w.atwiki.jp/tohomusicdb/pages/304.html"
              },
              {
                "type": "wiki",
                "label": "ZUN氏作曲音楽データベースWiki「七音音階及び特殊な音階を用いた楽曲の考察」(本曲列为使用完整七声音阶的旋律例)",
                "url": "https://w.atwiki.jp/tohomusicdb/pages/507.html"
              }
            ],
            "verification": "用自写的 SMF 解析器（work/midi_tool.py）解析 5 份互相独立的第三方扒谱 MIDI：sweetmusic、KR.Palto47、Fujirobert、rongns_2、icebhm23230 的 lead 声部在对应 4 小节给出完全一致的音高与时值（A4 二分 | A4.75 B4.75 C#5.5 | C#5 二分 | C#5.75 D#5.75 E5.5 | C5 C#5 | D#5.75 E5.75 F#5.5 | D#5 全音符），其中 4 份明确写出第 3 小节的 C 自然音；KR.Palto47 的贝斯与钢琴琶音轨（trk5 ch4 / trk7 ch6）给出该段和声 A–D#m7b5(≈F#m6 或 D#ø7)–G#–G#。曲名、BPM 165、4/4、C# 小调与“完整七声旋律”定位另由 atwiki 数据库页面交叉确认。",
            "confidence": "high",
            "caveats": [
              "调外音：第 3 小节第 1 拍 C5（s=−1，导音 B♯/C），不是 Aeolian 音阶音；它来自原曲旋律（已由多份扒谱确认），配 G#7 的 B♯ 正好吻合，属于半音下邻装饰而非和声小调主导。",
              "原曲是 OGG 音频、无官方 MIDI，所有扒谱均为听写；5 份独立听写在音高与节奏上完全一致，故音高置信度高。",
              "时间戳 0:21–0:27 由 sweetmusic 扒谱的速度图（163 BPM）推算，原曲 BPM 165，实际位置约在 0:20–0:26，仅作约数。",
              "原曲扒谱该段和声为 VI–(F#m/D#m7b5)–V–V（A–D#m7b5–G#–G#），和声上带半终止与导音色彩；若页面要求“和弦绝不含调外音”，第 3 小节的 C 自然音（导音 B#）无法被任何纯 Aeolian 三和弦接住，只能像建议那样用 V7 并把它标注为与旋律一致的借用导音。",
              "页面适配：原曲第 3 小节第 1 拍的导音 B♯ 已改为调内 ♭7（B♭），伴奏由原曲 VI–iv7–V7–V 改为全调内 ♭VImaj7(9)–i7(9)–♭VII7(9)–i7(9)。"
            ]
          }
        },
        {
          "id": "aeolian-2",
          "title": "灵知的太阳信仰 ～ Nuclear Fusion",
          "titleOrig": "霊知の太陽信仰　～ Nuclear Fusion",
          "work": "东方Project · 东方地灵殿 ～ Subterranean Animism（2008，Windows）· 6面Boss 灵乌路空主题曲",
          "composer": "ZUN（太田顺也）",
          "origin": "touhou",
          "kind": "原曲动机摘录",
          "section": "0:00–0:59 的 C 小调主段（小提琴主旋律）4 小节；AuraDj 版 MIDI 拍 120–136 = 第 31–34 小节（约 0:41–0:46）",
          "sourceUrl": "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/11%20-%20Subterranean%20Animism/13.%20Solar%20Sect%20of%20Mystic%20Wisdom%20~%20Nuclear%20Fusion%20%28AuraDj%29.mid",
          "confidence": "high",
          "tempoHint": 175,
          "notes": [
            {
              "s": 0,
              "t": 0,
              "d": 1
            },
            {
              "s": 0,
              "t": 1,
              "d": 1
            },
            {
              "s": 0,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 3,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 3.5,
              "d": 0.25
            },
            {
              "s": 2,
              "t": 3.75,
              "d": 0.25
            },
            {
              "s": 3,
              "t": 4,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 7,
              "d": 1
            },
            {
              "s": 8,
              "t": 8,
              "d": 1
            },
            {
              "s": 8,
              "t": 9,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 10,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 10.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 11,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 11.5,
              "d": 0.25
            },
            {
              "s": 3,
              "t": 11.75,
              "d": 0.25
            },
            {
              "s": 5,
              "t": 12,
              "d": 1
            },
            {
              "s": 0,
              "t": 13,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 14,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 14.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 15,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "adaptationNote": "原调即 C 小调，不移调；据 AuraDj 版小提琴主旋律（第 31–34 小节）转写，并把 0.498/0.248 拍取整为 0.5/0.25 拍，音高与起拍未改；仅保留单声部，不取部分扒谱里第 1 小节的 B♮ 倚音。",
          "progression": [
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9（8-10-8-8-8-10）：六弦齐全（沿用定稿）"
            },
            {
              "roman": "♭IIImaj7(13)",
              "rootSemi": 3,
              "quality": "maj7",
              "ext": "9·13",
              "symbol": "E♭maj7(9,13)",
              "tones": [
                3,
                7,
                10,
                2,
                5,
                0
              ],
              "voicing": [
                11,
                10,
                10,
                10,
                11,
                10
              ],
              "note": "E♭maj9(13)（11-10-10-10-11-10）：10 品横按 A 型 + 两指，含 13 音 C"
            },
            {
              "roman": "♭VImaj7(♯11)",
              "rootSemi": 8,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "A♭maj7(9,♯11)",
              "tones": [
                8,
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                4,
                3,
                0,
                0,
                4,
                6
              ],
              "note": "A♭maj9(♯11)：A♭ C E♭ G B♭ D（4-3-0-0-4-6），D 是自然小调 2 级（对 A♭ 为 ♯11），空弦 D/G 开放把位"
            },
            {
              "roman": "i11",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9·11",
              "symbol": "Cm11",
              "tones": [
                0,
                3,
                7,
                10,
                2,
                5
              ],
              "voicing": [
                8,
                8,
                8,
                8,
                8,
                10
              ],
              "note": "Cm11（8-8-8-8-8-10）：食指 8 品横按 + 小指 10 品，更开阔"
            }
          ],
          "why": "原调即 C 小调，不移调：全句 29 个音全在 C D E♭ F G A♭ B♭ 七音内，无导音 B♮。第 1–2 小节在 i7（Cm7(9)）与 ♭IIImaj7(13)（E♭maj7(9,13)）上反复 C、D、E♭ 与高音 ♭7（B♭）；第 3 小节 ♭VImaj7(♯11)（A♭maj7(9,♯11)）接住 ♭6（A♭）长音 1.5 拍，D 正是和弦的 ♯11；第 4 小节回 i11（Cm11）。♭6 与 ♭7 都真实参与旋律，升 B♭ 为 B 即滑向和声小调。",
          "harmonyTip": "伴奏按 i7–♭III–♭VI–i11 走：Cm7(9)（8-10-8-8-8-10）→ E♭maj7(9,13)（11-10-10-10-11-10）→ A♭maj7(9,♯11)（4-3-0-0-4-6）→ Cm11（8-8-8-8-8-10）。即兴把 A♭（♭6）与 B♭（♭7）当色彩音，第 3 小节压住长音 A♭，别弹 B♮。",
          "research": {
            "sources": [
              "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/11%20-%20Subterranean%20Animism/13.%20Solar%20Sect%20of%20Mystic%20Wisdom%20~%20Nuclear%20Fusion%20%28AuraDj%29.mid",
              "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/11%20-%20Subterranean%20Animism/13.%20Solar%20Sect%20of%20Mystic%20Wisdom%20~%20Nuclear%20Fusion%20%28KR.Palto47%20-%20GS%2088Pro%29.mid",
              "https://w.atwiki.jp/tohomusicdb/pages/325.html （ZUN氏作曲音楽データベースWiki「霊知の太陽信仰 ～ Nuclear Fusion」：BPM 175、4/4、0:00–0:59 ハ短調 Cm、0:59 Fm、1:33 Gm、2:28 Cm）",
              "https://w.atwiki.jp/tohomusicdb/pages/176.html （調性ソート：本曲列于 Cm 0:00–0:59 与 2:28–）"
            ],
            "verification": "① 用自写 SMF 解析器（work/midi_tool.py，参考 work/windows.py / scan_tracks.py）解析本地 EVDA-Nitori 仓库副本：AuraDj 版 trk0「Violine」在拍 120–136 为 29 音、覆盖 C–D–E♭–F–G–A♭–B♭ 七个音，无调外音，♭6 A♭ 1.5 拍、♭7 B♭ 2.0 拍，首尾均为 C。② KR.Palto47 GS 88Pro 版 trk13「SQ St.Concert」在拍 118–134 与 120–136 也各自给出纯 C 自然小调 29 音窗口；与 AuraDj 版在调性、骨架音与和声上一致，仅第 1、4 小节经过音写法不同（见 caveats）。③ 另扫 Sweet medicine、Fujirobert 版：主旋律同为 C 小调 29 音、骨架相同，但第 1 小节含 1 个 0.25 拍 B♮/C♯ 倚音，因此未取。④ 4/4、175 BPM、C 小调及 0:00–0:59 段落定位由 atwiki 325 页面交叉确认。",
            "caveats": [
              "无 ZUN 官方 MIDI；本卡是第三方听写。AuraDj 与 KR 在纯 C 自然小调的骨架一致，但第 1 小节装饰音与第 4 小节收尾经过音存在版本差异；本卡采用 AuraDj 版的具体写法。",
              "Sweet medicine / Fujirobert 的版本在第 1 小节带 1 个短倚音 B♮ 或 C♯（不是 Aeolian 音阶音，0.25 拍）；本卡不取该倚音，因此选用 AuraDj / KR 的纯自然小调读法。",
              "“0:41–0:46”由 AuraDj 版 175 BPM、拍 120–136 推算，原曲实际约为 0:41–0:46（仅作约数）。",
              "“♭6 A♭ 1.5 拍、♭7 B♭ 2.0 拍”按本卡 0.5/0.25 拍取整后的时值统计。"
            ]
          }
        },
        {
          "id": "aeolian-3",
          "title": "神圣庄严的古战场 ～ Suwa Foughten Field",
          "titleOrig": "神さびた古戦場　～ Suwa Foughten Field",
          "work": "东方Project · 东方风神录 ～ Mountain of Faith（2007，Windows）· 6面Boss 八坂神奈子主题曲",
          "composer": "ZUN（太田顺也）",
          "origin": "touhou",
          "kind": "原曲动机摘录",
          "section": "原曲 1:52–2:14 的 G 小调中段（4/4，BPM 166）；W.D Kuroze 版 MIDI 拍 324–340 = 第 82–85 小节（约 2:06–2:12）",
          "sourceUrl": "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/10%20-%20Mountain%20of%20Faith/13.%20The%20Venerable%20Ancient%20Battlefield%20~%20Suwa%20Foughten%20Field%20%28W.D%20Kuroze%29.mid",
          "confidence": "high",
          "tempoHint": 166,
          "notes": [
            {
              "s": 0,
              "t": 0,
              "d": 3
            },
            {
              "s": 10,
              "t": 3,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 4,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 7,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 8,
              "d": 1.5
            },
            {
              "s": 7,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 10,
              "d": 2
            },
            {
              "s": 7,
              "t": 12,
              "d": 4
            }
          ],
          "adaptationNote": "原调 G 小调，C 调记谱比原调低纯五度；据两份第三方 MIDI 一致的铜管/弦乐上声部（第 82–85 小节）转写，只留单线；末音 G 的跨小节长音拆成 2+4 拍取整到 16 拍；第 3 小节原曲为主小和弦，卡片改配 ♭VImaj7(9)（A♭maj7(9)）接住旋律的 A♭ 与 G。",
          "progression": [
            {
              "roman": "♭VImaj7",
              "rootSemi": 8,
              "quality": "maj7",
              "ext": "9",
              "symbol": "A♭maj7(9)",
              "tones": [
                8,
                0,
                3,
                7,
                10
              ],
              "voicing": [
                4,
                3,
                5,
                3,
                4,
                "x"
              ],
              "note": "降六级大九 A♭maj9（4-3-5-3-4-x）：♭VI–♭VII–i 经典进行（沿用定稿）"
            },
            {
              "roman": "♭VII7",
              "rootSemi": 10,
              "quality": "7",
              "ext": "9",
              "symbol": "B♭7(9)",
              "tones": [
                10,
                2,
                5,
                8,
                0
              ],
              "voicing": [
                "x",
                1,
                0,
                1,
                1,
                1
              ],
              "note": "降七级属九 B♭9（x-1-0-1-1-1）：开放把位，♭VII7–i 的 backdoor 终止（沿用定稿）"
            },
            {
              "roman": "♭VImaj7",
              "rootSemi": 8,
              "quality": "maj7",
              "ext": "9",
              "symbol": "A♭maj7(9)",
              "tones": [
                8,
                0,
                3,
                7,
                10
              ],
              "voicing": [
                4,
                3,
                5,
                3,
                4,
                "x"
              ],
              "note": "降六级大九 A♭maj9（4-3-5-3-4-x）：♭VI–♭VII–i 经典进行（沿用定稿）"
            },
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9（8-10-8-8-8-10）：六弦齐全（沿用定稿）"
            }
          ],
          "why": "原调 G 小调，C 调记谱：15 个音全在 C D E♭ F G A♭ B♭ 内，无导音 B♮。第 1 小节 ♭VImaj7（A♭maj7(9)）上 C 长音 3 拍起句，B♭–C 点出 ♭7；第 2 小节换 ♭VII7（B♭7(9)），B♭–F–E♭–D–E♭–D–A♭–B♭ 带出 ♭6（A♭）与 ♭7；第 3 小节回 ♭VImaj7，A♭ 长音 1.5 拍后落 G；第 4 小节 i7（Cm7(9)）上 G 停满 4 拍。♭6 共 2 拍、♭7 共 1.5 拍，把 B♭ 升成 B 即滑向和声小调。",
          "harmonyTip": "伴奏走 ♭VI–♭VII7–♭VI–i7：A♭maj7(9)（4-3-5-3-4-x）→ B♭7(9)（x-1-0-1-1-1）→ A♭maj7(9) → Cm7(9)（8-10-8-8-8-10）。即兴时把 A♭（♭6）与 B♭（♭7）拉长，最后停在 G（5 音）上留半终止张力；别把 B♭ 弹成导音 B♮。",
          "research": {
            "sources": [
              "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/10%20-%20Mountain%20of%20Faith/13.%20The%20Venerable%20Ancient%20Battlefield%20~%20Suwa%20Foughten%20Field%20%28W.D%20Kuroze%29.mid",
              "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/10%20-%20Mountain%20of%20Faith/13.%20The%20Venerable%20Ancient%20Battlefield%20~%20Suwa%20Foughten%20Field%20%28Hisaraito%29.mid",
              "https://w.atwiki.jp/tohomusicdb/pages/306.html （ZUN氏作曲音楽データベースWiki「神さびた古戦場 ～ Suwa Foughten Field」：BPM 168/164/168/164/166/168，4/4，0:34–0:51 3/4，1:52–2:14 ト短調 Gm）",
              "https://w.atwiki.jp/tohomusicdb/pages/176.html （調性ソート：本曲列于 C#m 0:00–1:27、F#m 1:27–1:52、Gm 1:52–2:14）"
            ],
            "verification": "① W.D Kuroze 版 MIDI（本地 EV 仓库副本）拍 324–340：Trumpet（trk10）、Brass（trk11）、Violins（trk12）、Choirs（trk14）四轨同奏同一 14 音旋律：G 3.0 | F .5 G .5 F .5 C .5 B♭ .5 A .5 B♭ .5 A .5 E♭ .5 F .5 E♭ 1.5 D .5 D 5.75（原调 G 小调）；相对 G 半音全部落在 [0,2,3,5,7,8,10]，无导音 F♯/F#，♭6 E♭ 与 ♭7 F 齐全。② Hisaraito GS 版 MIDI 小号轨（trk8，拍 324.5–340.5）是同一旋律的平行五度双音写法：上声部 G G | F G F C B♭ A B♭ A E♭ F E♭ D D 与 W.D 版逐音一致（时值同为 2+1 / .5… / 1.5/.5/5.75）。③ 和声核对：W.D 版 Fingered Bass（trk4）拍 324–340 为 E♭1–E♭1、F1–F1、G1–G1（各 4 拍，即 E♭ | F | Gm | Gm），Piano（trk6）在 324 奏 E♭ 大三、328 奏 F 大三、332 与 340 奏 G 小三；与 atwiki 1:52–2:14 Gm 段相符。④ 4/4、BPM 166（1:27–2:14 段）与 Gm 定位由 atwiki 306 / 176 交叉确认。",
            "caveats": [
              "无官方 MIDI/官方谱；本卡依据两份独立第三方 MIDI（W.D Kuroze 与 Hisaraito，不同文件结构/速度）一致的上声部旋律。",
              "W.D Kuroze 版末音 D（原调，C 调记谱为 G）在 MIDI 中为 5.75 拍跨小节长音；为填满 4 小节，本卡在第 12 拍处拆成 2 拍 + 4 拍（合计 6 拍），并取整到 16.0 拍。",
              "改编为单线后，原曲的三/四轨齐奏与平行五度双音（G+D 等）被省去；和声上第 3 小节原曲为 Gm，本卡改配 ♭VImaj7(9)（A♭maj9）以完全覆盖 E♭–D 两个长音。",
              "“约 2:06–2:12”由 W.D Kuroze 版 166 BPM、拍 324–340 推算，为约数。"
            ]
          }
        },
        {
          "id": "aeolian-4",
          "title": "Last Remote（最后的远程）",
          "titleOrig": "ラストリモート",
          "work": "东方Project · 东方地灵殿 ～ Subterranean Animism（2008，Windows）· Extra面道中主题曲",
          "composer": "ZUN（太田顺也）",
          "origin": "touhou",
          "kind": "原曲动机摘录",
          "section": "原曲 4/4 中段（0:33–1:32，F 小调）主旋律 4 小节；Akira GM 版 MIDI 拍 152–168 = 第 39–42 小节（约 0:51–0:57），rongns_2 版在拍 224–240 同型",
          "sourceUrl": "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/11%20-%20Subterranean%20Animism/14.%20Last%20Remote%20%28Akira%20-%20GM%29.mid",
          "confidence": "high",
          "tempoHint": 178,
          "notes": [
            {
              "s": 0,
              "t": 0,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 1,
              "d": 2
            },
            {
              "s": 3,
              "t": 3,
              "d": 0.75
            },
            {
              "s": 5,
              "t": 3.75,
              "d": 0.75
            },
            {
              "s": 2,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 5,
              "d": 3
            },
            {
              "s": 7,
              "t": 8,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 8.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 9,
              "d": 1.5
            },
            {
              "s": 10,
              "t": 10.5,
              "d": 1.5
            },
            {
              "s": 8,
              "t": 12,
              "d": 1
            },
            {
              "s": 10,
              "t": 13,
              "d": 1
            },
            {
              "s": 3,
              "t": 14,
              "d": 1
            },
            {
              "s": 2,
              "t": 15,
              "d": 1
            }
          ],
          "adaptationNote": "原调 F 小调，C 调记谱比原调低纯四度；取 4/4 中段 4 小节，据两份独立第三方扒谱逐音一致的主旋律转写，只留单线（去八度叠加与装饰音），时值未简化；和弦为按旋律重配的全调内 Aeolian 进行，非原曲逐小节和声。",
          "progression": [
            {
              "roman": "♭IIImaj7(13)",
              "rootSemi": 3,
              "quality": "maj7",
              "ext": "9·13",
              "symbol": "E♭maj7(9,13)",
              "tones": [
                3,
                7,
                10,
                2,
                5,
                0
              ],
              "voicing": [
                11,
                10,
                10,
                10,
                11,
                10
              ],
              "note": "E♭maj9(13)（11-10-10-10-11-10）：10 品横按 A 型 + 两指，含 13 音 C"
            },
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9（8-10-8-8-8-10）：六弦齐全（沿用定稿）"
            },
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9（8-10-8-8-8-10）：六弦齐全（沿用定稿）"
            },
            {
              "roman": "♭VImaj7(♯11)",
              "rootSemi": 8,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "A♭maj7(9,♯11)",
              "tones": [
                8,
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                4,
                3,
                0,
                0,
                4,
                6
              ],
              "note": "A♭maj9(♯11)：A♭ C E♭ G B♭ D（4-3-0-0-4-6），D 是自然小调 2 级（对 A♭ 为 ♯11），空弦 D/G 开放把位"
            }
          ],
          "why": "原调 F 小调，C 调记谱：15 个音都在 C D E♭ F G A♭ B♭ 内，无导音 B♮。第 1 小节在 ♭IIImaj7(13)（E♭maj7(9,13)）上 C–D–E♭ 上行停在 ♭3 长音 E♭，C 是 13 音、D 大七度；第 2–3 小节换 i7（Cm7(9)），E♭–F–D–E♭ 与 G–B♭–C–B♭ 亮出 ♭7（B♭，共 3 拍）；第 4 小节在 ♭VImaj7(♯11)（A♭maj7(9,♯11)）上 A♭–B♭–E♭–D，A♭ 是 ♭6（仅 1 拍）、D 是和弦 ♯11，停在 2 音 D 上开放收束、回环到 ♭III；把 ♭6（A♭）升成 A 就偏 Dorian。",
          "harmonyTip": "伴奏按卡片走 ♭III–i7–i7–♭VI：E♭maj7(9,13)（11-10-10-10-11-10）→ Cm7(9)（8-10-8-8-8-10）→ Cm7(9) → A♭maj7(9,♯11)（4-3-0-0-4-6），再回环到 E♭maj7(9,13)。即兴时先让 E♭–D 的 ♭3/9 色彩亮出来，再用 A♭（♭6）与 B♭（♭7）推回主音 C；末音 D 是开放收束，别停在导音上。",
          "research": {
            "sources": [
              "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/11%20-%20Subterranean%20Animism/14.%20Last%20Remote%20%28Akira%20-%20GM%29.mid",
              "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/11%20-%20Subterranean%20Animism/14.%20Last%20Remote%20%28rongns_2%20-%20GS%29.mid",
              "https://w.atwiki.jp/tohomusicdb/pages/326.html （ZUN氏作曲音楽データベースWiki「ラストリモート」：BPM 178、0:00–0:33 3/4、0:33–1:32 4/4、1:32–1:48 3/4、1:48– 4/4；調性 Fm、2:23– Gm）",
              "https://w.atwiki.jp/tohomusicdb/pages/176.html （調性ソート：Fm 0:00–2:23）"
            ],
            "verification": "① 用 work/midi_tool.py 解析 Akira GM 版 trk4：拍 152–168 = 15 音，C 调记谱（原调 F 小调移调 +7 半音）为 C .5 D .5 E♭ 2 | E♭ .75 F .75 D .5 E♭ 3 | G .5 B♭ .5 C 1.5 B♭ 1.5 | A♭ 1 B♭ 1 E♭ 1 D 1；相对半音全部在 [0,2,3,5,7,8,10]，♭6 A♭ 1 拍、♭7 B♭ 3 拍。② rongns_2 GS 版 trk14 与钢琴轨 trk2 在拍 224–240 / 216–244 给出同一 15 音（音高/时值逐音一致；trk2 多一个 E♭–D–E♭ 装饰）；两份不同作者、不同文件结构（GM 版 vs GS 版、不同小节号）的扒谱完全吻合。③ rongns_2 的贝斯 trk9 给出低音 A♭ | A♭–F | F | E♭（拍 224–228 / 228–230 / 230–232 / 232–236 / 236–240），支持第 1 小节 ♭III、第 2–3 小节 i、第 4 小节 ♭VI 的色彩重配。④ atwiki 326 / 176 确认 0:33–1:32 为 4/4、F 小调，故本句属原曲 F 小调 4/4 段。",
            "caveats": [
              "无官方 MIDI/官方谱，证据为两份独立第三方 MIDI（Akira GM 与 rongns_2 GS）逐音一致 + atwiki 调性/拍号资料。",
              "旋律末音为 2 度 D（C 调记谱；原调 G），是开放式收束；原曲下一小节接 E♭–C 长音（C 调记谱 B♭–G）解决到主和弦。",
              "和弦为按旋律重新配置的全调内 Aeolian 进行，并非原曲逐小节和声；原曲该段低音为 A♭ | A♭–F | F | E♭（C 调记谱 E♭ | E♭–C | C | B♭）。",
              "“约 0:51–0:57”由 Akira 版 178 BPM、拍 152–168 推算，为约数。"
            ]
          }
        },
        {
          "id": "aeolian-5",
          "title": "魔法少女们的百年祭",
          "titleOrig": "魔法少女達の百年祭",
          "work": "东方Project · 东方红魔乡 ～ the Embodiment of Scarlet Devil（2002，Windows）· Extra面道中主题曲",
          "composer": "ZUN（太田顺也）",
          "origin": "touhou",
          "kind": "改编",
          "section": "原曲 1:33 起的 G 小调段（4/4，约 1:49–1:56）主旋律（Romantic Tp）第 3–6 小节；ZUN 原版 MIDI 拍 248–264",
          "sourceUrl": "https://github.com/AyHa1810/touhou-midi-collection/blob/main/1%20-%20Shooter%20Games/6%20-%20The%20Embodiment%20of%20Scarlet%20Devil/14.%20The%20Centennial%20Festival%20for%20Magical%20Girls%20%28ZUN%29.mid",
          "confidence": "high",
          "tempoHint": 142,
          "notes": [
            {
              "s": 3,
              "t": 0,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 2,
              "d": 1.5
            },
            {
              "s": 10,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 4,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 5.5,
              "d": 2
            },
            {
              "s": 0,
              "t": 8,
              "d": 1
            },
            {
              "s": 10,
              "t": 9,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 10.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 11,
              "d": 0.5
            },
            {
              "s": 2,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 12,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 12.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 13,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 14,
              "d": 2
            }
          ],
          "adaptationNote": "原调 G 小调，C 调记谱比原调低纯五度；据 ZUN 原版 MIDI 小号轨（Gm 段主题第 3–6 小节）转写，另一份低八度小号轨核对音高一致。改动：第 2 小节导音（C 调记谱 B♮，2 拍）改为 ♭7（B♭）；摇摆八分按拍点取整为直八分/十六分；第 2 小节和声改配 iv7(11)（Fm7(11)）。",
          "progression": [
            {
              "roman": "♭IIImaj7(13)",
              "rootSemi": 3,
              "quality": "maj7",
              "ext": "9·13",
              "symbol": "E♭maj7(9,13)",
              "tones": [
                3,
                7,
                10,
                2,
                5,
                0
              ],
              "voicing": [
                11,
                10,
                10,
                10,
                11,
                10
              ],
              "note": "E♭maj9(13)（11-10-10-10-11-10）：10 品横按 A 型 + 两指，含 13 音 C"
            },
            {
              "roman": "iv7(11)",
              "rootSemi": 5,
              "quality": "m7",
              "ext": "11",
              "symbol": "Fm7(11)",
              "tones": [
                5,
                8,
                0,
                3,
                10
              ],
              "voicing": [
                1,
                1,
                1,
                1,
                1,
                1
              ],
              "note": "四级小十一 Fm11（1-1-1-1-1-1）：一指 1 品全横按，含 11 音 B♭ 与 ♭6 A♭"
            },
            {
              "roman": "i7",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9",
              "symbol": "Cm7(9)",
              "tones": [
                0,
                3,
                7,
                10,
                2
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                10
              ],
              "note": "小主和弦 Cm9（8-10-8-8-8-10）：六弦齐全（沿用定稿）"
            },
            {
              "roman": "i11",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "9·11",
              "symbol": "Cm11",
              "tones": [
                0,
                3,
                7,
                10,
                2,
                5
              ],
              "voicing": [
                8,
                8,
                8,
                8,
                8,
                10
              ],
              "note": "Cm11（8-8-8-8-8-10）：食指 8 品横按 + 小指 10 品，更开阔"
            }
          ],
          "why": "原调 G 小调，C 调记谱：21 个音只用 C D E♭ F G A♭ B♭ 七音，无导音 B♮。第 1 小节在 ♭IIImaj7(13)（E♭maj7(9,13)）上 E♭–D–B♭–D–B♭ 亮出 ♭3（E♭）与 ♭7；第 2 小节在 iv7(11)（Fm7(11)）上 A♭–F–A♭–B♭ 托住 ♭6（A♭）与 ♭7（B♭ 长音 2 拍）；第 3–4 小节回 i7/i11（Cm7(9)/Cm11），C–B♭–C–B♭–C–D 与 E♭–C–F–C–G 立稳主音与五音 G。改编把原曲导音 B♮ 换成 ♭7（B♭），升回 B♮ 即变回和声小调。",
          "harmonyTip": "伴奏走 ♭III–iv7–i7–i11：E♭maj7(9,13)（11-10-10-10-11-10）→ Fm7(11)（1-1-1-1-1-1）→ Cm7(9)（8-10-8-8-8-10）→ Cm11（8-8-8-8-8-10）。即兴时先弹 E♭–D–B♭ 的 ♭III 色彩，第 2 小节把 A♭（♭6）与 B♭（♭7）拉长再回 Cm7(9)；别把第 2 小节的 B♭ 升成导音 B♮。",
          "research": {
            "sources": [
              "https://github.com/AyHa1810/touhou-midi-collection/blob/main/1%20-%20Shooter%20Games/6%20-%20The%20Embodiment%20of%20Scarlet%20Devil/14.%20The%20Centennial%20Festival%20for%20Magical%20Girls%20%28ZUN%29.mid",
              "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/06%20-%20The%20Embodiment%20of%20Scarlet%20Devil/14.%20The%20Centennial%20Festival%20for%20Magical%20Girls%20%28KR.Palto47%20-%20XG%20MU2000EX%29.mid",
              "https://w.atwiki.jp/tohomusicdb/pages/253.html （ZUN氏作曲音楽データベースWiki「魔法少女達の百年祭」：BPM 142/149/142/144…，4/4，0:00–0:31 E♭m、0:31–0:58 Gm、0:58–1:33 E♭m、1:33– Gm；サビ進行 E♭ F | Gm F | …）",
              "https://w.atwiki.jp/tohomusicdb/pages/176.html （調性ソート：本曲列于 E♭m 与 Gm 段）"
            ],
            "verification": "① 用 work/midi_tool.py 解析 ZUN 原版 MIDI 的 ch11（Romantic Tp 主旋律）：拍 248–264（原调 G 小调；本卡按相对半音移到 C 调记谱）为 B♭ .5 A .5 F .5 A .5 F 1.5 F .5 | E♭ .5 C .5 E♭ .5 F♯ 2.0（休止 .5）| G 1 F .5 G .5（休止 .5）F .5 G .5 A .5 | B♭ .5 G .5 C .5 G .5 D 2.0；共 21 音，其中仅第 2 小节 F♯（2 拍）是调外导音。② KR.Palto47 XG 版 trk12（低八度 Romantic Tp，拍 1939.9–1955.9，摇摆八分）给出同一 4 小节音高序列（B♭ A F A F F E♭ C E♭ F♯ | G F G F G A（休止 0.5）| B♭ G C G D），与 ZUN 原版逐音一致。③ 将唯一导音 F♯→F（C 调记谱 B♮→B♭）后，21 音全部落在 [0,2,3,5,7,8,10]；♭6 A♭ 1 拍、♭7 B♭ 5.5 拍，主音 C 在 i7/i11 两小节反复出现。④ atwiki 253 确认 1:33 起为 Gm 段、4/4、BPM 142–149，本句 ZUN 原版拍 248–264 对应约 1:49–1:56。",
            "caveats": [
              "本卡为改编：原曲第 2 小节有 1 个导音 F♯（G 小调，持续 2 拍，解决到下一小节 G）；为符合 Aeolian 音阶，本卡把它改为调内 ♭7 F（C 调记谱 B♭，原调 F）。这是全句唯一的音高改动（1 个音级、2 拍）。",
              "节奏为改编：原曲是摇摆八分/十六分（KR 版记谱 0.667/0.375/0.479/0.917 等），本卡按 ZUN 原版拍点取整为直八分/十六分，并保留 2 处 0.5 拍休止；不增删音高。",
              "原曲（G 调）该 4 小节之后还继续 2 小节并出现 D–C–B♭–D–G–A–F–D–B♭ 的收束；本卡只取 Gm 主题第 3–6 小节，所以末音停在 5 音 D（C 调记谱 G）上，是开放式半终止。",
              "无官方 MIDI；ZUN 原版 MIDI 的拍点带摇摆偏移（-0.083 拍），本卡按小节线对齐取整。"
            ]
          }
        }
      ]
    },
    {
      "id": "phrygian",
      "name": "Phrygian",
      "zh": "弗里几亚",
      "order": 6,
      "color": "#5b4b9e",
      "characteristic": "♭2",
      "characteristicText": "降二度（♭2）",
      "scale": [
        0,
        1,
        3,
        5,
        7,
        8,
        10
      ],
      "badge": {
        "major": "iiim7",
        "majorExt": "♭9",
        "minor": "vm7",
        "minorExt": "♭9"
      },
      "phrases": [
        {
          "title": "千年幻想乡 ～ History of the Moon",
          "titleOrig": "千年幻想郷 ～ History of the Moon",
          "work": "东方Project · 东方永夜抄（Imperishable Night，2004）6A 面 Boss 八意永琳主题曲",
          "composer": "ZUN",
          "origin": "touhou",
          "kind": "改编",
          "section": "开头 4 小节 riff（原曲 E♭ Phrygian：E♭–E–F♯–E）",
          "sourceUrl": "https://github.com/AyHa1810/touhou-midi-collection/blob/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/14.%20Gensokyo%20Millennium%20~%20History%20of%20the%20Moon%20%28ZUN%29.mid",
          "confidence": "high",
          "notes": [
            {
              "s": 0,
              "t": 0,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 3,
              "d": 0.5
            },
            {
              "s": 7,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 4,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 7,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 8,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 8.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 9,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 10,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 10.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 11,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 12,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 12.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 13,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 14,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 14.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 15,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "tempoHint": 150,
          "adaptationNote": "原调 E♭ Phrygian，取《千年幻想乡》开场 4 小节 riff（E♭–E–F♯–E）并移调到 C。原曲为五度和弦齐奏，本卡把每个五度拆成“根音↔五度”交替的单音线条并统一为均匀八分音符；4 小节长度、根音顺序与所有音级不变，属于 riff 单音化改编，并非逐音照抄的旋律。",
          "id": "phrygian-1",
          "progression": [
            {
              "roman": "i7(♭9)",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "♭9",
              "symbol": "Cm7(♭9)",
              "tones": [
                0,
                3,
                7,
                10,
                1
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                9
              ],
              "note": "主和弦 Cm7(♭9) 把 ♭2（D♭）写进 ♭9；第 1 小节旋律 C↔G 是根音↔五度"
            },
            {
              "roman": "♭IImaj7",
              "rootSemi": 1,
              "quality": "maj7",
              "ext": "9",
              "symbol": "D♭maj7(9)",
              "tones": [
                1,
                5,
                8,
                0,
                3
              ],
              "voicing": [
                9,
                8,
                10,
                8,
                9,
                "x"
              ],
              "note": "那不勒斯和弦 D♭maj9（♭II）全在调内；第 2 小节旋律 D♭↔A♭ 是根音↔五度，♭2 被和声正面托住"
            },
            {
              "roman": "♭III7",
              "rootSemi": 3,
              "quality": "7",
              "ext": "9",
              "symbol": "E♭7(9)",
              "tones": [
                3,
                7,
                10,
                1,
                5
              ],
              "voicing": [
                "x",
                6,
                5,
                6,
                6,
                6
              ],
              "note": "♭III 上的属九 E♭9（E♭ G B♭ D♭ F）：全在 C Phrygian 内；第 3 小节旋律 E♭↔B♭ 正是根音↔五度"
            },
            {
              "roman": "♭IImaj7",
              "rootSemi": 1,
              "quality": "maj7",
              "ext": "9",
              "symbol": "D♭maj7(9)",
              "tones": [
                1,
                5,
                8,
                0,
                3
              ],
              "voicing": [
                9,
                8,
                10,
                8,
                9,
                "x"
              ],
              "note": "♭II D♭maj9 再悬一下，回环到 i 时 D♭→C 的半音下行就是 Phrygian 的招牌终止"
            }
          ],
          "why": "C 弗里吉亚（♭2=D♭）：这句把和弦拆成根音↔五度的八分音符：第 1 小节 C↔G，第 2 小节 D♭↔A♭（♭II，D♭ 即比 C 高半音的 ♭2），第 3 小节 E♭↔B♭，第 4 小节回到 D♭↔A♭。和声 i–♭II–♭III–♭II 依次用 Cm7(♭9)、D♭maj7(9)、E♭7(9)、D♭maj7(9)，每小节两音都是该和弦的根音或五度，没有 D♮、E♮；D♭ 换成 D♮ 就偏回 C 自然小调。",
          "harmonyTip": "照原曲 riff 一小节一换：Cm7(♭9)（8-10-8-8-8-9）→ D♭maj7(9)（9-8-10-8-9-x）→ E♭7(9)（x-6-5-6-6-6）→ D♭maj7(9)，扫弦或分解时让低音走出 C→D♭→E♭→D♭ 的台阶。第 4 小节 ♭II→i 回环就是最经典的弗里吉亚终止；即兴时把 D♭ 当“回家音”，用 D♭→C 半音下行收句，别弹 D♮。",
          "research": {
            "sources": [
              {
                "type": "midi",
                "label": "AyHa1810/touhou-midi-collection — Gensokyo Millennium ~ History of the Moon (ZUN).mid（ZUN 原 MIDI）",
                "url": "https://github.com/AyHa1810/touhou-midi-collection/blob/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/14.%20Gensokyo%20Millennium%20~%20History%20of%20the%20Moon%20%28ZUN%29.mid"
              },
              {
                "type": "midi",
                "label": "AyHa1810/touhou-midi-collection — Gensokyo Millennium ~ History of the Moon (rongns_2).mid",
                "url": "https://github.com/AyHa1810/touhou-midi-collection/blob/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/14.%20Gensokyo%20Millennium%20~%20History%20of%20the%20Moon%20%28rongns_2%29.mid"
              },
              {
                "type": "midi",
                "label": "EVDA-Nitori/Touhou-MIDI-Collection-Reissued — Gensokyo Millennium ~ History of the Moon (koncha9137).mid",
                "url": "https://github.com/EVDA-Nitori/Touhou-MIDI-Collection-Reissued/blob/main/1%20-%20Shooter%20Games/08%20-%20Imperishable%20Night/14.%20Gensokyo%20Millennium%20~%20History%20of%20the%20Moon%20%28koncha9137%29.mid"
              },
              {
                "type": "midi",
                "label": "AyHa1810/touhou-midi-collection — Gensokyo Millennium ~ History of the Moon (yoimutu).mid",
                "url": "https://github.com/AyHa1810/touhou-midi-collection/blob/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/14.%20Gensokyo%20Millennium%20~%20History%20of%20the%20Moon%20%28yoimutu%29.mid"
              },
              {
                "type": "midi",
                "label": "AyHa1810/touhou-midi-collection — Gensokyo Millennium ~ History of the Moon (icebhm23230).mid",
                "url": "https://github.com/AyHa1810/touhou-midi-collection/blob/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/14.%20Gensokyo%20Millennium%20~%20History%20of%20the%20Moon%20%28icebhm23230%29.mid"
              },
              {
                "type": "analysis",
                "label": "Hooktheory TheoryTab — ZUN, Gensokyo Millenium - History of the Moon（Intro: Key D♯ Phrygian, 4/4, 150 BPM, Most Used Chord II）",
                "url": "https://www.hooktheory.com/theorytab/view/zun/gensokyo-millenium---history-of-the-moon"
              }
            ],
            "verification": "直接解析 ZUN 原 MIDI（format 0，480ppq）：ch0 在 4/4 下逐小节奏出五度音组 E♭4+B♭4、E4+B4、F♯4+C♯5、E4+B4（2:1 的强力和弦格式），根音轨同步走 E♭→E→F♯→E 长音，4 小节循环一次后再现；4 份独立第三方扒谱（rongns_2、koncha9137、yoimutu、icebhm23230）在前 4 小节给出相同的 E♭–E–F♯–E 结构与音高，其中 koncha9137 / yoimutu / rongns_2 直接把 riff 写成 E♭–B♭ / E–B / F♯–C♯ 的单音琶音（与本卡片的单音化写法同构）。Hooktheory 人工分析把该 Intro 段明确标为 D♯ Phrygian、4/4、Most Used Chord ♭II。",
            "confidence": "high",
            "caveats": [
              "本卡片是“riff 单音化”改编（根音↔五度交替 + 均匀八分音符），不是逐音照抄的旋律；原曲是五度和弦齐奏 + 切分节奏（每小节 7–9 次击奏）。",
              "Hooktheory 标注的速度为 150 BPM；各扒谱 MIDI 用 152–160 BPM（ZUN 原 MIDI 速度图：前 40 拍 120，之后 152），练习建议 110–150 BPM。",
              "ZUN 原 MIDI 开头有 8 拍（120 BPM 下 4 秒）的空白前奏，原曲实际开场即出现此 riff；Hooktheory 标注 Intro 旋律音域 A♯4–D♯5（即五度叠置的上声部 B♭–B–C♯–B），本卡片取根音+五度的琶音化写法。",
              "同曲 0:20 之后进入的主旋律（E♭ 小调/多利亚色彩，含 F 与 F♯ 交替、且不用 ♭2=F♭）不是纯弗里吉亚，因此只取开场 riff；若想看“旋律型”的弗里吉亚，见 report.md 的备选《夢消失 ～ Lost Dream》。",
              "页面校正：曲名规范为《千年幻想郷 ～ History of the Moon》（东方永夜抄 6A 面 Boss 八意永琳主题曲）；和弦进行按原曲 riff 的 i–♭II–♭III–♭II 改为 Cm7(♭9)–D♭maj7(9)–E♭7(9)–D♭maj7(9)。"
            ]
          }
        },
        {
          "id": "phrygian-2",
          "title": "梦消失 ～ Lost Dream",
          "titleOrig": "夢消失　～ Lost Dream",
          "work": "东方Project · 东方梦时空 ～ Phantasmagoria of Dim.Dream.（TH03，1997，PC-98）卡娜·安娜贝拉尔主题曲",
          "composer": "ZUN",
          "origin": "touhou",
          "kind": "原曲动机摘录",
          "section": "A 段主旋律 4 小节乐句：ZUN 自编 SC-88Pro MIDI（th3_08，东方幻想的音乐）第 78–94 拍（ch7 合成主奏的平行六度双音之「上声部」，同一乐句在第 130 拍起高八度再现）",
          "sourceUrl": "https://w.atwiki.jp/tohomusicdb/pages/233.html",
          "confidence": "high",
          "tempoHint": 152,
          "notes": [
            {
              "s": 10,
              "t": 0,
              "d": 0.75
            },
            {
              "s": 12,
              "t": 0.75,
              "d": 0.75
            },
            {
              "s": 13,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 2,
              "d": 0.75
            },
            {
              "s": 13,
              "t": 2.75,
              "d": 0.75
            },
            {
              "s": 15,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 13,
              "t": 4,
              "d": 1.5
            },
            {
              "s": 10,
              "t": 5.5,
              "d": 1.5
            },
            {
              "s": 13,
              "t": 7,
              "d": 1
            },
            {
              "s": 12,
              "t": 8,
              "d": 1.5
            },
            {
              "s": 8,
              "t": 9.5,
              "d": 1.5
            },
            {
              "s": 3,
              "t": 11,
              "d": 1
            },
            {
              "s": 7,
              "t": 12,
              "d": 1.5
            },
            {
              "s": 12,
              "t": 13.5,
              "d": 1.5
            },
            {
              "s": 15,
              "t": 15,
              "d": 1
            }
          ],
          "adaptationNote": "原调 G Phrygian，摘录《梦消失》A 段主旋律 4 小节并移调到 C。原曲由合成主奏以平行六度双音奏出，本卡只取上声部单声部；音高与时值按 ZUN 自编 SC-88Pro MIDI 保留，附点八分/八分切分按 tick 量化为 0.75/0.75/0.5 拍。",
          "progression": [
            {
              "roman": "i7(♭9)",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "♭9",
              "symbol": "Cm7(♭9)",
              "tones": [
                0,
                3,
                7,
                10,
                1
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                9
              ],
              "note": "小主和弦加 ♭9（D♭）：把 ♭2 直接放进主和弦 C E♭ G B♭ D♭（沿用定稿）"
            },
            {
              "roman": "♭IImaj7",
              "rootSemi": 1,
              "quality": "maj7",
              "ext": "9",
              "symbol": "D♭maj7(9)",
              "tones": [
                1,
                5,
                8,
                0,
                3
              ],
              "voicing": [
                9,
                8,
                10,
                8,
                9,
                "x"
              ],
              "note": "降二级大九 D♭maj9（9-8-10-8-9-x）：♭II–i 是 Phrygian 的招牌进行（沿用定稿）"
            },
            {
              "roman": "♭VImaj7",
              "rootSemi": 8,
              "quality": "maj7",
              "ext": "9",
              "symbol": "A♭maj7(9)",
              "tones": [
                8,
                0,
                3,
                7,
                10
              ],
              "voicing": [
                4,
                3,
                5,
                3,
                4,
                "x"
              ],
              "note": "降六级大九 A♭maj9（4-3-5-3-4-x）：♭VI–♭II–i 进行的中段（沿用定稿）"
            },
            {
              "roman": "i7(♭9)",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "♭9",
              "symbol": "Cm7(♭9)",
              "tones": [
                0,
                3,
                7,
                10,
                1
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                9
              ],
              "note": "小主和弦加 ♭9（D♭）：把 ♭2 直接放进主和弦 C E♭ G B♭ D♭（沿用定稿）"
            }
          ],
          "why": "C 弗里吉亚（♭2=D♭）：第 1 小节 B♭–C–D♭–C–D♭–E♭ 是“♭7–1–♭2–1–♭2–♭3”的典型弗里吉亚回转；第 2 小节一上来就在 D♭ 上停 1.5 拍，D♭–B♭–D♭ 由 ♭II 级 D♭maj7(9) 承托；第 3 小节 C–A♭–E♭ 是 ♭VI 级 A♭maj7(9) 的分解；第 4 小节 G–C–E♭ 落在 i 级 Cm7(♭9) 上。全句 15 个音都在 C D♭ E♭ F G A♭ B♭ 内（用了六级，缺 F），♭2 共占 3.75/16 拍；把 D♭ 改成 D♮ 并换 Dm7 就滑回 C 自然小调，♭2→1 的半音回落才是这句的弗里吉亚标记。",
          "harmonyTip": "一小节一换：Cm7(♭9)（8-10-8-8-8-9）→ D♭maj7(9)（9-8-10-8-9-x）→ A♭maj7(9)（4-3-5-3-4-x）→ Cm7(♭9)。第 2 小节的 D♭maj9 是全句的“那不勒斯”色彩点；即兴时先走 C–D♭–C 与 D♭–E♭–C 两个动机，尽量别弹 D♮。",
          "research": {
            "sources": [
              "ZUN 自编 SC-88Pro MIDI：EVDA-Nitori/Touhou-MIDI-Collection-Reissued → 1 - Shooter Games/03 - Phantasmagoria of Dim. Dream/08. Vanishing Dream ~ Lost Dream (ZUN - GS 88Pro).mid（文件名内嵌 'for sc-88Pro Comp.ZUN'）",
              "https://w.atwiki.jp/tohomusicdb/pages/233.html （夢消失 ～ Lost Dream：BPM 152，4/4，Gm→Cm→Bm，A メロ和弦 G#|A#|Cm…）",
              "前序调研 /tmp/mode_swarm/aeo_phry/report.md §3.2：夢消失作为 Phrygian runner-up（G Phrygian，20 音，7 音全用，♭2 占 23%）",
              "Fan transcriptions in the same repo (Blargzargo / Fujirobert / rongns_2 等) 仅用于旁证该曲存在 G 中心主题"
            ],
            "verification": "直接解析 ZUN 原版 MIDI（format 0，ppq 480）：ch7（prog 5/80 合成主奏）在 beat 78.00–94.00 的上声部逐 tick 读出 15 个音 F5 G5 A♭5 G5 A♭5 B♭5 | A♭5 F5 A♭5 | G5 E♭5 B♭4 | D5 G5 B♭5，时值 356/356/237 tick 等；同一乐句在 beat 130 起高八度再现（F5 G5 A♭5 G5…）。音级集合 {G,A♭,B♭,D,E♭,F}⊂G Phrygian，G=6.0/16 拍、A♭=4.0/16 拍。",
            "caveats": [
              "原曲伴奏与本乐句并不同调：ch1 低音区为 D♭–E♭–F–Cm–B♭ 循环（F 小调化和声，含 D♭），与旋律里的 D 自然音相抵；atwiki 也把全曲记为 Gm→Cm→Bm，未按弗里吉亚分析。卡片的 suggestedChords 是为突出旋律调式重新配的调内进行，不是原曲和弦。",
              "本卡是「平行六度双音→单声部」的摘录（去掉下方六度声部）；3+3+2 节奏为量化自 MIDI tick 的附点八分切分，并非原谱面。",
              "PC-98 时期作品，知名度低于 Windows 期曲目；旋律为六声（缺 C/4 度），若用 D 小调视角也可读成 D 自然小调片段，但 ♭2（A♭→G 的半音回落）与 G 的落点支持 G 弗里吉亚读法。"
            ]
          }
        },
        {
          "id": "phrygian-3",
          "title": "星之器 ～ Casket of Star",
          "titleOrig": "星の器　～ Casket of Star",
          "work": "东方Project · 东方幻想乡 ～ Lotus Land Story.（TH04，1998，PC-98）4 面 BOSS 雾雨魔理沙主题曲",
          "composer": "ZUN",
          "origin": "touhou",
          "kind": "原曲动机摘录",
          "section": "ZUN 自编 SC-88Pro MIDI（th4_11，东方幻想的音乐）第 58–74 拍：钢琴声部（ch7，prog 0 Acoustic Grand Piano）的 8 分音符固定音型 4 小节（27 音；该音型在第 58/130/… 拍循环出现）",
          "sourceUrl": "https://touhoudb.com/S/293",
          "confidence": "medium",
          "tempoHint": 162,
          "notes": [
            {
              "s": 0,
              "t": 0,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 3,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 4,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 5.5,
              "d": 1
            },
            {
              "s": 0,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 7,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 8,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 8.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 9,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 17,
              "t": 10,
              "d": 1
            },
            {
              "s": 24,
              "t": 11,
              "d": 1
            },
            {
              "s": 22,
              "t": 12,
              "d": 0.75
            },
            {
              "s": 20,
              "t": 12.75,
              "d": 0.75
            },
            {
              "s": 19,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 17,
              "t": 14,
              "d": 0.75
            },
            {
              "s": 15,
              "t": 14.75,
              "d": 0.75
            },
            {
              "s": 12,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "adaptationNote": "原调 E♭ 弗里吉亚（PC-98 原版为 A 小调，ZUN 自编 SC-88Pro MIDI 整体高 6 个半音）；卡面移调到 C 弗里吉亚。取该 MIDI（th4_11）钢琴声部的八分音符固定音型 4 小节，声部本身单声部，音高与时值逐音量化，未改音程。",
          "progression": [
            {
              "roman": "♭IImaj7",
              "rootSemi": 1,
              "quality": "maj7",
              "ext": "9",
              "symbol": "D♭maj7(9)",
              "tones": [
                1,
                5,
                8,
                0,
                3
              ],
              "voicing": [
                9,
                8,
                10,
                8,
                9,
                "x"
              ],
              "note": "降二级大九 D♭maj9（9-8-10-8-9-x）：♭II–i 是 Phrygian 的招牌进行（沿用定稿）"
            },
            {
              "roman": "iv7",
              "rootSemi": 5,
              "quality": "m7",
              "ext": "9",
              "symbol": "Fm7(9)",
              "tones": [
                5,
                8,
                0,
                3,
                7
              ],
              "voicing": [
                1,
                3,
                1,
                1,
                1,
                3
              ],
              "note": "四级小九 Fm9（1-3-1-1-1-3）：1 品全横按 + A 弦/e 弦 3 品，含 ♭6 A♭"
            },
            {
              "roman": "iv7",
              "rootSemi": 5,
              "quality": "m7",
              "ext": "9",
              "symbol": "Fm7(9)",
              "tones": [
                5,
                8,
                0,
                3,
                7
              ],
              "voicing": [
                1,
                3,
                1,
                1,
                1,
                3
              ],
              "note": "四级小九 Fm9（1-3-1-1-1-3）：1 品全横按 + A 弦/e 弦 3 品，含 ♭6 A♭"
            },
            {
              "roman": "i7(♭9)",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "♭9",
              "symbol": "Cm7(♭9)",
              "tones": [
                0,
                3,
                7,
                10,
                1
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                9
              ],
              "note": "小主和弦加 ♭9（D♭）：把 ♭2 直接放进主和弦 C E♭ G B♭ D♭（沿用定稿）"
            }
          ],
          "why": "C 弗里吉亚（♭2=D♭）：这是钢琴固定音型：第 1 小节 C–F–C–C 以主音与 4 度跳进开场，后半连敲三个 ♭2（D♭–D♭–D♭）再上 ♭3（E♭）。D♭ 整句只占 1.5 拍，却靠同音反复和 ♭II 级 D♭maj7(9) 成为最亮的一笔；第 2–3 小节的 E♭–E♭–E♭–F–C… 与 C–F–C–F–F–C 全是 Fm7(9)（iv7）的和弦音，第 4 小节 B♭–A♭–G–F–E♭–C 下行回到 Cm7(♭9) 的主音 C。全 27 音都在 C D♭ E♭ F G A♭ B♭ 七音内；若把 D♭ 换成 D♮ 并改配 Dm7，就会滑回 C 自然小调。",
          "harmonyTip": "一小节一换：D♭maj7(9)（9-8-10-8-9-x）→ Fm7(9)（1-3-1-1-1-3）→ Fm7(9) → Cm7(♭9)（8-10-8-8-8-9）。第 1 小节后半三个 D♭ 压在 D♭maj9 上，是整句最亮的色彩；第 2–3 小节可照旋律弹 Fm9 分解，第 4 小节回 Cm7(♭9)。即兴把 D♭–D♭–D♭–E♭ 当目标动机，别弹 D♮。",
          "research": {
            "sources": [
              "ZUN 自编 SC-88Pro MIDI（th4_11）：reissued/1 - Shooter Games/04 - Lotus Land Story/11. Vessel of Stars ~ Casket of Star (ZUN - GS 88Pro).mid（文件名内嵌 'for sc-88Pro Comp.ZUN'）",
              "https://w.atwiki.jp/tohomusicdb/pages/176.html （調性ソート：東方幻想郷 星の器 ～ Casket of Star 主调 A 小调 0:00–0:46、F♯m 0:46–0:59、Gm 1:00–）",
              "https://touhoudb.com/S/293 （曲目信息：TH04 4 面 BOSS 魔理沙主题曲，BPM 161–167）",
              "Fan transcriptions: Fujirobert / Bessem / Ezequiel-TM / liisnoob（东方绯想天 arrange 等）在同一 riff 处给出一致的按关系调移调记号"
            ],
            "verification": "解析 ZUN MIDI（format 0，ppq 480）ch7 在 beat 58.00–74.00 的 top line：E♭4 A♭4 E♭5 E♭4 | E4 E4 E4 F♯4 | F♯4 F♯4 F♯4 A♭4 | E♭4 A♭4 E♭4 A♭4 | E♭4 A♭4 E♭4 A♭5 | E♭6 D♭6 C♭6 B♭5 | A♭5 G♭5 E♭5（27 音，逐音时值 0.49/0.74/0.99 拍）；音级集合 {E♭,E,F♯,A♭,B♭,B,D♭} 恰为 E♭ 弗里吉亚七音。与 Fujirobert 等 fan 转谱在关系调上的同一段落互证（例如 Fujirobert 第 58 拍起 window 亦为 27 音、7 音级全用）。",
            "caveats": [
              "这是钢琴固定音型（riff），不是全曲 top-line 主奏旋律（主奏在 ch1/ch6，走 A♭ 大调/E♭ 小调六声）；选它是因为全曲只有这条线在 4 小节里系统使用 ♭2（F♭=E 自然音）。",
              "♭2 只占 1.5/16 拍（9.4%），比重不高，靠「×3 同音反复」和 ♭II 和弦补强；调式中心靠 riff 起点/落点与 E♭ 低音（ch9 为 A♭ 持续低音，偶插入 B♭/D）确立。",
              "原版（PC-98）调性为 A 小调，本卡依据的是 ZUN 自编 SC-88Pro 版（+6 半音到 E♭）；两者音程关系相同，s 记谱不受影响。"
            ]
          }
        },
        {
          "id": "phrygian-4",
          "title": "风神少女 ～ Wind God Girl",
          "titleOrig": "風神少女",
          "work": "东方Project · 东方文花帖 ～ Shoot the Bullet.（TH09.5，2005，PC）射命丸文主题曲（同曲亦收录于东方花映塚 TH09，2005）",
          "composer": "ZUN",
          "origin": "touhou",
          "kind": "原曲动机摘录",
          "section": "开场/主段 8 分音符主奏（合成主奏与贝斯齐奏）固定音型 A 型的 4 小节循环（28 音）；fan 转谱 rongns_2 第 16–32 拍（同谱 24–32、32–44 拍再现），SuperTengu 长版转谱第 708–724 拍逐音一致",
          "sourceUrl": "https://w.atwiki.jp/tohomusicdb/pages/174.html",
          "confidence": "medium",
          "tempoHint": 160,
          "notes": [
            {
              "s": 0,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": -9,
              "t": 1,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": -11,
              "t": 2,
              "d": 0.5
            },
            {
              "s": -4,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": -12,
              "t": 3,
              "d": 0.5
            },
            {
              "s": -5,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": -9,
              "t": 5,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": -11,
              "t": 6,
              "d": 0.5
            },
            {
              "s": -4,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": -12,
              "t": 7,
              "d": 0.5
            },
            {
              "s": -5,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 8.5,
              "d": 0.5
            },
            {
              "s": -9,
              "t": 9,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": -11,
              "t": 10,
              "d": 0.5
            },
            {
              "s": -4,
              "t": 10.5,
              "d": 0.5
            },
            {
              "s": -12,
              "t": 11,
              "d": 0.5
            },
            {
              "s": -5,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 12.5,
              "d": 0.5
            },
            {
              "s": -9,
              "t": 13,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": -11,
              "t": 14,
              "d": 0.5
            },
            {
              "s": -4,
              "t": 14.5,
              "d": 0.5
            },
            {
              "s": -12,
              "t": 15,
              "d": 0.5
            },
            {
              "s": -5,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "adaptationNote": "原调 F 弗里吉亚（转谱移低 5 个半音记谱），卡面按 C 弗里吉亚呈现。取《风神少女》开场固定音型 A 型 4 小节：原曲由主奏与贝斯八度齐奏，本卡取单声部最高线，音高、节奏与八度跳进按两份一致的 fan 转谱保留，并剔除小节线处 0.02–0.04 拍的量化伪影短音。",
          "progression": [
            {
              "roman": "i7(♭9)",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "♭9",
              "symbol": "Cm7(♭9)",
              "tones": [
                0,
                3,
                7,
                10,
                1
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                9
              ],
              "note": "小主和弦加 ♭9（D♭）：把 ♭2 直接放进主和弦 C E♭ G B♭ D♭（沿用定稿）"
            },
            {
              "roman": "♭VImaj7",
              "rootSemi": 8,
              "quality": "maj7",
              "ext": "9",
              "symbol": "A♭maj7(9)",
              "tones": [
                8,
                0,
                3,
                7,
                10
              ],
              "voicing": [
                4,
                3,
                5,
                3,
                4,
                "x"
              ],
              "note": "降六级大九 A♭maj9（4-3-5-3-4-x）：♭VI–♭II–i 进行的中段（沿用定稿）"
            },
            {
              "roman": "♭IImaj7(♯11)",
              "rootSemi": 1,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "D♭maj7(9,♯11)",
              "tones": [
                1,
                5,
                8,
                0,
                3,
                7
              ],
              "voicing": [
                9,
                10,
                10,
                10,
                9,
                11
              ],
              "note": "D♭maj9(♯11)：D♭ F A♭ C E♭ G，♭II 具 Lydian 性质（= Lydian 主和弦升半音）"
            },
            {
              "roman": "i7(♭9)",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "♭9",
              "symbol": "Cm7(♭9)",
              "tones": [
                0,
                3,
                7,
                10,
                1
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                9
              ],
              "note": "小主和弦加 ♭9（D♭）：把 ♭2 直接放进主和弦 C E♭ G B♭ D♭（沿用定稿）"
            }
          ],
          "why": "C 弗里吉亚（♭2=D♭）：固定音型每小节 7 个八分音符 C–E♭–B♭–D♭–A♭–C–G（开头空半拍），四小节完全相同。C 每小节出现两次，开头 C–E♭（1–♭3）与末尾 C–G（1–5）把 C 钉成中心；♭2（D♭）每小节落在第 3 拍正拍、占 0.5 拍，随后上行到 ♭6（A♭）再经 C 回到主音，配合 i7(♭9)–♭VImaj7–♭IImaj7(♯11)–i7(♭9) 里的 D♭maj7(9,♯11) 呈现弗里吉亚色彩。全 28 个音都在 C D♭ E♭ F G A♭ B♭ 内（缺 F），但 D♭ 是经过性色彩音、不直接半音落回 C，所以调式感不如带 ♭2→1 的乐句强。",
          "harmonyTip": "一小节一换：Cm7(♭9)（8-10-8-8-8-9）→ A♭maj7(9)（4-3-5-3-4-x）→ D♭maj7(9,♯11)（9-10-10-10-9-11）→ Cm7(♭9)。也可整段只踩 Cm7 长音，让 riff 里的 D♭ 与 A♭ 自造 ♭9、♭6 张力；想更醒目就在每小节第 3 拍 D♭ 落点切一下 D♭→Cm。即兴时保留 C–E♭–B♭–D♭–A♭–C–G 的八度跳进动机，咬住 D♭→A♭ 与 A♭→C，别弹 D♮。",
          "research": {
            "sources": [
              "Fan MIDI 转谱 A：reissued/1 - Shooter Games/09 - Phantasmagoria of Flower View/11. Wind God Girl (rongns_2 - GS).mid（ch2，第 16–32 拍 A 型 ×4；24–32、32–44 拍再现）",
              "Fan MIDI 转谱 B（独立）：reissued/4 - Music CDs/Bonus CDs in Fanbooks and Manga/Bohemian Archive in Japanese Red/01. Wind God Girl ~ long ver. (SuperTengu).mid（ch5，第 708–724 拍 A 型 ×4，与 A 逐音一致）",
              "https://w.atwiki.jp/tohomusicdb/pages/174.html （風神少女）与 https://w.atwiki.jp/tohomusicdb/pages/176.html （調性ソート：風神少女 Short Version Fm 0:00–2:12 → F♯m 2:12–2:50）",
              "https://w.atwiki.jp/tohomusicdb/pages/160.html （神主進行辞典：風神少女列于「四段流し Am-G-F-E」与「昇竜拳」例子）",
              "旁证转谱：11. Wind God Girl (Octavio Furtado).mid / (Kanade_KND34 - GS).mid 给出同曲 C 小调–E♭/D/C/D♭ 和声骨架"
            ],
            "verification": "东方文花帖（StB）无官方 ZUN MIDI 发行，故用两份独立 fan 转谱对读：在 16 拍窗口内 28 个音的音级序列完全相同（0,-9,-2,-11,-4,-12,-5，×4），仅装饰伪影 tick 长度略异（0.04 vs 0.08 拍）。音级 mod 12 = {0,1,3,7,8,10}（缺 4 度 F）。",
            "caveats": [
              "本条是 riff/固定音型（原曲由主奏与贝斯八度齐奏）而非抒情长旋律，4 小节是同一小节的重复（原曲即如此循环）；卡片把它压成单声部并保留低八度音（s 到 −12），主代理若嫌音域过低可整体上移八度（s+12），音程结构不变。",
              "riff 后半的 B 型变体（原调 B♭/A♭ 起句、♭2 更密）确实存在，但两份转谱给出的起始小节不一致（rongns_2 在 32/36 拍交界处为 A→B，SuperTengu 为 B→B），故只取两者完全一致的前 4 小节 A 型；无官方谱可仲裁。",
              "无官方谱/ZUN MIDI 可核；两份转谱可能同源，且 fan 转谱把原曲移低 5 个半音（F→C）记谱、速度轨被统一写成 120 BPM，卡片 tempoHint 取原曲约 160（SongBPM 对花映塚版给 170）。",
              "原曲和声含 D 大三和弦等离调色彩（fan 转谱 bass 有 E♭–D–C–D♭ 进行），本卡 suggestedChords 只保留调内的 i7。"
            ]
          }
        },
        {
          "id": "phrygian-5",
          "title": "Reincarnation（轮回）",
          "titleOrig": "Reincarnation",
          "work": "东方Project · 东方梦时空 ～ Phantasmagoria of Dim.Dream.（TH03，1997，PC-98）魅魔主题曲",
          "composer": "ZUN",
          "origin": "touhou",
          "kind": "原曲动机摘录",
          "section": "主段（ZUN 自称「サビ」的简单旋律）4 小节乐句：ZUN 自编 SC-88Pro MIDI（th3_05，东方幻想的音乐）第 214–230 拍（ch4/ch5 主奏，ch6 为叠加声部，A 弗里吉亚）；4 份独立 fan 转谱在 F 弗里吉亚第 142–158 拍给出同一旋律",
          "sourceUrl": "https://w.atwiki.jp/tohomusicdb/pages/166.html",
          "confidence": "medium",
          "tempoHint": 160,
          "notes": [
            {
              "s": 1,
              "t": 0,
              "d": 1
            },
            {
              "s": 3,
              "t": 1,
              "d": 1
            },
            {
              "s": 5,
              "t": 2,
              "d": 1.5
            },
            {
              "s": 1,
              "t": 3.5,
              "d": 0.25
            },
            {
              "s": 3,
              "t": 3.75,
              "d": 0.25
            },
            {
              "s": 5,
              "t": 4,
              "d": 0.75
            },
            {
              "s": 3,
              "t": 4.75,
              "d": 0.75
            },
            {
              "s": 1,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 6,
              "d": 1.5
            },
            {
              "s": 8,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 8,
              "d": 1
            },
            {
              "s": 0,
              "t": 9,
              "d": 1
            },
            {
              "s": 1,
              "t": 10,
              "d": 1.5
            },
            {
              "s": 10,
              "t": 11.5,
              "d": 0.25
            },
            {
              "s": 0,
              "t": 11.75,
              "d": 0.25
            },
            {
              "s": 1,
              "t": 12,
              "d": 0.75
            },
            {
              "s": 0,
              "t": 12.75,
              "d": 0.75
            },
            {
              "s": 10,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 14,
              "d": 1.5
            },
            {
              "s": 5,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "adaptationNote": "原调 A 弗里吉亚，摘录《Reincarnation》主段（ZUN 自称“サビ”）4 小节乐句并移调到 C。原曲 ch4/ch5 主奏取单声部；两处句末短音按 4 份 fan 转谱的一致写法各取 0.5 拍（第 2 小节末的 ♭6 音与第 4 小节末的 4 度音），使每小节恰为 4 拍。",
          "progression": [
            {
              "roman": "♭IImaj7",
              "rootSemi": 1,
              "quality": "maj7",
              "ext": "9",
              "symbol": "D♭maj7(9)",
              "tones": [
                1,
                5,
                8,
                0,
                3
              ],
              "voicing": [
                9,
                8,
                10,
                8,
                9,
                "x"
              ],
              "note": "降二级大九 D♭maj9（9-8-10-8-9-x）：♭II–i 是 Phrygian 的招牌进行（沿用定稿）"
            },
            {
              "roman": "iv7",
              "rootSemi": 5,
              "quality": "m7",
              "ext": "9",
              "symbol": "Fm7(9)",
              "tones": [
                5,
                8,
                0,
                3,
                7
              ],
              "voicing": [
                1,
                3,
                1,
                1,
                1,
                3
              ],
              "note": "四级小九 Fm9（1-3-1-1-1-3）：1 品全横按 + A 弦/e 弦 3 品，含 ♭6 A♭"
            },
            {
              "roman": "i7(♭9)",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "♭9",
              "symbol": "Cm7(♭9)",
              "tones": [
                0,
                3,
                7,
                10,
                1
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                9
              ],
              "note": "小主和弦加 ♭9（D♭）：把 ♭2 直接放进主和弦 C E♭ G B♭ D♭（沿用定稿）"
            },
            {
              "roman": "i7(♭9)",
              "rootSemi": 0,
              "quality": "m7",
              "ext": "♭9",
              "symbol": "Cm7(♭9)",
              "tones": [
                0,
                3,
                7,
                10,
                1
              ],
              "voicing": [
                8,
                10,
                8,
                8,
                8,
                9
              ],
              "note": "小主和弦加 ♭9（D♭）：把 ♭2 直接放进主和弦 C E♭ G B♭ D♭（沿用定稿）"
            }
          ],
          "why": "C 弗里吉亚（♭2=D♭）：第 1 小节 D♭–E♭–F–D♭–E♭ 一上来就围绕 ♭2 回转，第 2 小节 F–E♭–D♭–E♭–A♭ 与第 3 小节 E♭–C–D♭–B♭–C 继续回转（第 3 小节 D♭ 拉长到 1.5 拍，正落在 Cm7(♭9) 的 ♭9 上），第 4 小节 D♭→C 半音解决后主音 C 再停 1.5 拍。全 20 音都在 C D♭ E♭ F G A♭ B♭ 内（六声，缺 G），♭2 共 4 拍、比主音的 3.5 拍还多，是“♭2 主导型”的弗里吉亚旋律。和声 ♭IImaj7–iv7–i7(♭9)–i7(♭9)：D♭maj7(9) 托住起唱的 D♭–E♭–F，Fm7(9) 接住 F–A♭；把 D♭ 换成 D♮ 就滑回 C 自然小调。",
          "harmonyTip": "一小节一换：D♭maj7(9)（9-8-10-8-9-x）→ Fm7(9)（1-3-1-1-1-3）→ Cm7(♭9)（8-10-8-8-8-9）→ Cm7(♭9)。第 1 小节 D♭maj9 直接托住起唱的 ♭2（D♭–E♭–F 全是和弦音），第 3 小节 1.5 拍的 D♭ 长音正落在 Cm7(♭9) 的 ♭9 上，不换和弦就能听到弗里吉亚味。即兴时抓住 D♭–E♭–F–D♭ 的回转与 D♭→C 半音收句，尽量别弹 D♮。",
          "research": {
            "sources": [
              "ZUN 自编 SC-88Pro MIDI（th3_05）：reissued/1 - Shooter Games/03 - Phantasmagoria of Dim. Dream/04. Reincarnation (ZUN - GS 88Pro).mid（ch4/ch5/ch6 第 213–232 拍）",
              "4 份独立 fan 转谱（同 repo）：04. Reincarnation (Blargzargo).mid / (TheDUBSpeedArts).mid / (Lacren Monoto).mid / (TouhouMIDICreator).mid —— ch0/ch3 主奏在 142–158 拍给出完全相同的 20 音（F 弗里吉亚记谱）",
              "https://w.atwiki.jp/tohomusicdb/pages/166.html （Reincarnation，魅魔のテーマ；BPM/调性栏为空；ZUN 评论称「さびのメロディは単純だけどいい感じ」）",
              "https://www.hooktheory.com/theorytab/view/zun/reincarnation （Hooktheory：D♯ Minor，159 BPM，4/4）",
              "https://lesbophilia.blogspot.com/2021/01/chromatically-moving-bassline-progression.html （指出 Reincarnation 第 5 小节起的 6 半音下行贝斯）"
            ],
            "verification": "ZUN MIDI 逐 tick 解析：ch4 与 ch5 两条主奏在第 214–230 拍同奏（ch6 叠加，但第 1 小节改奏 A–F♯–D–F♯ 八分分解音型、从第 2 小节起与 ch4/ch5 同度），A 弗里吉亚音名 B♭4 C5 D5 B♭4 C5 | D5 C5 B♭4 C5 F5 | C5 A4 B♭4 G4 A4 | B♭4 A4 G4 A4 D5；与 Blargzargo/TheDUBSpeedArts/Lacren Monoto/TouhouMIDICreator 四份 fan 转谱（F 弗里吉亚）的 20 个音做移调比对：fan s 序列 = ZUN s 序列（逐音一致，含 0.25 拍装饰音位置）。",
            "caveats": [
              "调式中心有歧义：旋律是六声（只用 A,B♭,C,D,F,G，缺 E），既可读作 A 弗里吉亚，也可读作 D 自然小调（D–F–G–A–B♭–C）片段；Hooktheory 更把全曲标成 D♯ minor。本卡按 4 份 fan 转谱的记谱调（F/A 为主音，♭2→1 半音回落最频繁）取 Phrygian 读法，故 confidence 定为 medium。",
              "ZUN 原曲伴奏（ch3 弦乐根音 F–C–D–A、ch9 贝斯 B♭/D♭/G♭ 交替）并非调内 i–♭II 进行，suggestedChords 是按旋律重配的调内进行。",
              "第 2 小节末 F5、第 4 小节末 D5 的时值在 ZUN MIDI 与 fan 转谱间有 1/8–1/4 拍差异，已按 fan 一致写法取整（见 adaptationNote）。"
            ]
          }
        }
      ]
    },
    {
      "id": "locrian",
      "name": "Locrian",
      "zh": "洛克里亚",
      "order": 7,
      "color": "#6b4467",
      "characteristic": "♭5",
      "characteristicText": "降五度（♭5）",
      "scale": [
        0,
        1,
        3,
        5,
        6,
        8,
        10
      ],
      "badge": {
        "major": "viim7♭5",
        "majorExt": "♭9",
        "minor": "iim7♭5",
        "minorExt": "♭9"
      },
      "phrases": [
        {
          "title": "暗门",
          "titleOrig": "暗門（オリジナル模範フレーズ）",
          "work": "原创示范 · 非原曲",
          "composer": "Practice Loop（原创）",
          "origin": "original",
          "kind": "原创示范",
          "section": "完整 4 小节乐句（第 1–4 小节，4/4，共 16 拍）",
          "sourceUrl": "",
          "confidence": "high",
          "notes": [
            {
              "s": 6,
              "t": 0,
              "d": 1
            },
            {
              "s": 5,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 2,
              "d": 1
            },
            {
              "s": 0,
              "t": 3,
              "d": 1
            },
            {
              "s": 1,
              "t": 4,
              "d": 1.5
            },
            {
              "s": 5,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 6,
              "d": 1
            },
            {
              "s": 6,
              "t": 7,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 8,
              "d": 1.5
            },
            {
              "s": 5,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 10,
              "d": 1
            },
            {
              "s": 0,
              "t": 11,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 12,
              "d": 1
            },
            {
              "s": 1,
              "t": 13,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 14,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 14.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 15,
              "d": 1
            }
          ],
          "tempoHint": 88,
          "adaptationNote": "原创示范，非原曲摘录或改编：检索东方 Project 与 ACG 后未找到可核验的纯洛克里亚单线 4 小节旋律，本句按 C 洛克里亚（C D♭ E♭ F G♭ A♭ B♭）新写：♭5（G♭）起句、♭2（D♭）在第 2 小节强拍长停、末音落回主音 C。",
          "noteNamesInC": [
            "G♭4",
            "F4",
            "E♭4",
            "D♭4",
            "C4",
            "D♭4",
            "F4",
            "A♭4",
            "G♭4",
            "F4",
            "G♭4",
            "F4",
            "D♭4",
            "C4",
            "B♭3",
            "C4",
            "D♭4",
            "C4",
            "E♭4",
            "D♭4",
            "C4"
          ],
          "semitonesPattern": "H-W-W-H-W-W-W (1-2-2-1-2-2-2)",
          "id": "locrian-1",
          "progression": [
            {
              "roman": "iø7(♭9)",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9",
              "symbol": "Cm7♭5(♭9)",
              "tones": [
                0,
                3,
                6,
                10,
                1
              ],
              "voicing": [
                8,
                6,
                8,
                6,
                7,
                6
              ],
              "note": "小半减主和弦加 ♭9（D♭）：C E♭ G♭ B♭ D♭ 五音齐全（8-6-8-6-7-6）；定稿两个旧指型 x-3-4-3-4-x 与 x-3-4-5-4-6 都缺 D♭，未收录"
            },
            {
              "roman": "♭IImaj7",
              "rootSemi": 1,
              "quality": "maj7",
              "ext": "9",
              "symbol": "D♭maj7(9)",
              "tones": [
                1,
                5,
                8,
                0,
                3
              ],
              "voicing": [
                9,
                8,
                10,
                8,
                9,
                "x"
              ],
              "note": "降二级大九 D♭maj9（9-8-10-8-9-x，与 Phrygian 定稿共用；定稿 Locrian 的 x-4-3-1-1-x 缺 9 音 E♭）：Locrian 唯一的大和弦"
            },
            {
              "roman": "♭Vmaj7(♯11)",
              "rootSemi": 6,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "G♭maj7(9,♯11)",
              "tones": [
                6,
                10,
                1,
                5,
                8,
                0
              ],
              "voicing": [
                2,
                3,
                3,
                3,
                2,
                4
              ],
              "note": "G♭maj9(♯11)：G♭ B♭ D♭ F A♭ C，♯11 音 C 就是主音，Locrian 最亮和弦（2-3-3-3-2-4）；定稿 2-x-4-3-2-1 缺 9/♯11，未收录"
            },
            {
              "roman": "iø7(♭9)",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9",
              "symbol": "Cm7♭5(♭9)",
              "tones": [
                0,
                3,
                6,
                10,
                1
              ],
              "voicing": [
                8,
                6,
                8,
                6,
                7,
                6
              ],
              "note": "小半减主和弦加 ♭9（D♭）：C E♭ G♭ B♭ D♭ 五音齐全（8-6-8-6-7-6）；定稿两个旧指型 x-3-4-3-4-x 与 x-3-4-5-4-6 都缺 D♭，未收录"
            }
          ],
          "why": "C 洛克里亚（♭5=G♭，♭2=D♭）：这是原创示范。第 1 小节 G♭–F–E♭–D♭–C 级进下行，亮出 ♭5、♭3、♭2 并落到 C；第 2 小节 ♭2（D♭）在 ♭II 级 D♭maj7(9) 上停 1.5 拍，第 3 小节 ♭V 级 G♭maj7(9,♯11) 托住 ♭5（G♭）长音。音阶里没有纯五度 G，主音感靠反复落点与 ♭IImaj7→♭Vmaj7 的“伪解决”立住；把 G♭ 换成 G♮ 就滑回 C 小调。",
          "harmonyTip": "按 Cm7♭5(♭9)（8-6-8-6-7-6）→ D♭maj7(9)（9-8-10-8-9-x）→ G♭maj7(9,♯11)（2-3-3-3-2-4）→ Cm7♭5(♭9) 一小节一换，让 C 根音一直垫在最低声部：这个 Cm7♭5(♭9) 指型五音齐全（C–E♭–G♭–B♭–D♭，B♭ 重复），第 3 小节 G♭maj9(♯11) 只是三全音上的“假到家”，别当成真正终止。即兴时在 C 上叠 D♭ 与 G♭，把 D♭→C 与 G♭→F→E♭ 当目标动机，刻意避开 G♮ 与 D♮。",
          "research": {
            "verdict": "未找到可信的东方Project 洛克里亚曲目，也未找到旋律线清晰、可独立哼唱且音符可核验的 ACG/动漫洛克里亚 4 小节乐句；游戏音乐里有洛克里亚实例（FF6、Zelda 时空之章、Doom），但为踏板/分解和弦织体且仅有二手博客或爱好者 MIDI 佐证。因此本卡片为明确标注的原创示范（origin: original, kind: 原创示范）。",
            "touhouCheck": "ZUN氏作曲音楽データベースWiki（tohomusicdb）的《教会旋法の考察》(pages/506) 只讨论多里亚旋法及“ドリアの六度”，未提及洛克里亚；《七音音階及び特殊な音階を用いた楽曲の考察》(pages/507) 列出的七音音阶/布鲁斯/半音阶/旋律小调/和声小调/微分音类目中没有洛克里亚；《東方で用いられる音階について》(pages/574) 总结东方旋律以二ロ抜き短音階与自然小调为主。同人分析博客（桂透 pixivFANBOX、Klavier note）也未见洛克里亚实例。结论：东方原曲无公开可查的洛克里亚乐句（属“有据可查的缺席”，非穷尽全曲库扫描）。",
            "acgCheck": "ACG/动漫方向检索（日文/中文/英文）没有任何广泛引用的动漫洛克里亚旋律；游戏方向有实例但均为织体或 riff：Doom E1M1《At Doom's Gate》(1993) E 洛克里亚金属 riff（mizonote 转述 8-bit Music Theory）；FF6《The Mines of Narshe / 仲間を求めて》B 洛克里亚（B 踏板 + Bø7 分解和弦，旋律仅 C→B、E→D 等长音点缀）；Zelda 时空之章《サマサ砂漠のテーマ》E 洛克里亚（1 与 ♭7 每 2 小节交替，♭2 在强拍）；Final Fantasy VII《One-Winged Angel》前奏被 Hooktheory 社区标注为 E 洛克里亚（和弦性引子，非单线旋律，社区来源）；Among Us《space》、Plague Inc. 被 TV Tropes 列为洛克里亚例子（未核验音符）。",
            "nonAcgReferences": [
              {
                "piece": "Army of Me",
                "artist": "Björk",
                "year": 1995,
                "mode": "C Locrian（主歌/贝斯 riff；与 B♭ Aeolian 听感有争议）",
                "note": "最常被引用的流行洛克里亚例子：贝斯 riff 含 ♭5（G♭），人声进唱后出现 ♭2（D♭）与 ♭3（E♭），但人声避开 ♭5；副歌离开洛克里亚。",
                "url": "https://www.ethanhein.com/wp/2015/musical-simples-army-of-me/"
              },
              {
                "piece": "Constant Motion",
                "artist": "Dream Theater",
                "year": 2007,
                "mode": "E Locrian（前奏/尾奏 riff）",
                "note": "前奏与尾奏 riff 为 E 洛克里亚，主歌/吉他 solo 以弗里几亚为主。",
                "url": "https://khufrudamonotes.com/mode"
              },
              {
                "piece": "Dust to Dust",
                "artist": "John Kirkpatrick",
                "mode": "B Locrian（全曲）",
                "note": "英国民谣手风琴/concertina 歌曲，David Bennett 与 becomeaprocomposer 均作为“完整洛克里亚”例子；旋律刻意避开 G（纯五度）。",
                "url": "https://www.becomeaprocomposer.com/music-theory/the-locrian-mode"
              },
              {
                "piece": "Gliese 710",
                "artist": "King Gizzard & The Lizard Wizard",
                "year": 2022,
                "mode": "Locrian",
                "note": "整张专辑每曲一个调式，此曲以洛克里亚为出发点。",
                "url": "https://www.cmuse.org/songs-in-locrian-mode/"
              },
              {
                "piece": "Juicebox",
                "artist": "The Strokes",
                "year": 2005,
                "mode": "E Locrian 贝斯 riff（上方 E 小调叠加）",
                "note": "仅贝斯 vamp 是洛克里亚，吉他与主唱用自然五度/二度，属双调式叠置。",
                "url": "https://www.cmuse.org/songs-in-locrian-mode/"
              }
            ],
            "gameExamples": [
              {
                "piece": "The Mines of Narshe（仲間を求めて）",
                "work": "Final Fantasy VI (1994, Square, 植松伸夫)",
                "mode": "B Locrian",
                "passage": "前 8 小节：B 踏板 + Bø7 分解和弦；顶层旋律 C5→B4、E5→D5",
                "evidence": "vgmusic 爱好者 MIDI（zenispagetti, 2019）实测：第 1–64 拍全部音级 = {B,C,D,E,F,G,A}，第 17 小节起才出现 A♯/D♯ 离调；becomeaprocomposer、mizonote 独立描述一致。NinSheetMusic 有 .musx 完整扒谱。",
                "confidence": "medium（爱好者 MIDI/第三方扒谱，非官方谱）",
                "url": "https://vgmusic.com/file/ee3a5fe0264623ad2dad0863c10acee7.html"
              },
              {
                "piece": "サマサ砂漠のテーマ (Samasa Desert)",
                "work": "The Legend of Zelda: Oracle of Seasons (2001, Capcom/Nintendo)",
                "mode": "E Locrian",
                "passage": "8 小节前奏：E 与 D（1 与 ♭7）每 2 小节交替，♭2 在强拍，主和弦 Eø7(sus4♭9)",
                "evidence": "mizonote 转述 8-bit Music Theory 视频；becomeaprocomposer 文字描述一致；未取得可核验 MIDI/谱。",
                "confidence": "medium-low（二手文字分析，未核验音符）",
                "url": "https://www.mizonote-m.com/locrian-doesnt-have-to-be-s-p-o-o-k-y-8bitmusictheory/"
              },
              {
                "piece": "At Doom's Gate (E1M1)",
                "work": "Doom (1993, id Software, Bobby Prince)",
                "mode": "E Locrian",
                "passage": "金属吉他 riff：1、♭7、♭6、♭5 围绕低音 E，末尾含 C–G♭ 三全音",
                "evidence": "mizonote 转述 8-bit Music Theory；ragajunglism 列为原声带例子；未核验音符。",
                "confidence": "medium-low（二手文字分析）",
                "url": "https://www.mizonote-m.com/locrian-doesnt-have-to-be-s-p-o-o-k-y-8bitmusictheory/"
              },
              {
                "piece": "One-Winged Angel（前奏）",
                "work": "Final Fantasy VII (1997, Square, 植松伸夫)",
                "mode": "E Locrian（前奏）",
                "passage": "和弦性引子：E°sus4 等减和弦列",
                "evidence": "Hooktheory 社区 TheoryTab 标注 Key E Locrian；属和弦引子而非单线可唱旋律。",
                "confidence": "low（社区众包标注）",
                "url": "https://www.hooktheory.com/theorytab/view/nobuo-uematsu/one-winged-angel"
              }
            ],
            "sources": [
              "https://w.atwiki.jp/tohomusicdb/pages/506.html",
              "https://w.atwiki.jp/tohomusicdb/pages/507.html",
              "https://w.atwiki.jp/tohomusicdb/pages/574.html",
              "https://www.mizonote-m.com/locrian-doesnt-have-to-be-s-p-o-o-k-y-8bitmusictheory/",
              "https://becomeaprocomposer.com/music-theory/the-locrian-mode",
              "https://khufrudamonotes.com/mode",
              "https://www.cmuse.org/songs-in-locrian-mode/",
              "https://www.ethanhein.com/wp/2015/musical-simples-army-of-me/",
              "https://ragajunglism.org/scales/locrian/",
              "https://tvtropes.org/pmwiki/pmwiki.php/UsefulNotes/MusicTheory",
              "https://www.hooktheory.com/theorytab/view/nobuo-uematsu/one-winged-angel",
              "https://www.mie238f.com/entry/2020/09/02/120000",
              "https://studio-wasabi.blogspot.com/2025/05/blog-post.html",
              "https://vgmusic.com/file/ee3a5fe0264623ad2dad0863c10acee7.html",
              "https://www.vgmusic.com/new-files/Mines_of_Narshe.mid",
              "https://ninsheetmusic.org/download/pdf/4107",
              "https://keisukeknight.fanbox.cc/posts/4230167",
              "https://note.com/klavierspiele/n/n756eea7392bb",
              "https://www.youtube.com/watch?v=tbRdHktBv58"
            ],
            "howVerified": "（1）旋律：21 个音的 s 值逐一映射到调式音阶 [0,1,3,5,6,8,10]（mod 12），全部命中；t+d 逐音检查无重叠、无越界，四小节均有音符，总发声 16 拍；特性音 ♭2（s=1）出现 5 次、♭5（s=6）出现 3 次，末音为 s=0（主音）。（2）和声：4 个和弦的根音与全部 tensions 均在音阶内（Cm7♭5♭9 = C E♭ G♭ B♭ D♭；D♭maj7(9) = D♭ F A♭ C E♭；G♭maj7(9,♯11) = G♭ B♭ D♭ F A♭ C；Cm7♭5♭9 同上），并按 C4=0 的半音偏移逐一重算。（3）吉他指型：按六弦空弦 E2=40/A2=45/D3=50/G3=55/B3=59/E4=64 换算每个按弦的实际音高，均落在对应和弦音集合内。（4）FF6 例子：下载 vgmusic MIDI 并用自写标准库解析器（parse_midi.py）读取，验证前 64 拍音级集合为 B 洛克里亚。（5）用与 /tmp/mode_swarm/verify_all.js 相同的检查规则自测通过。",
            "confidence": "high",
            "confidenceNote": "原创乐句的音符/音阶/和弦自洽性为 high（构造即验证）；‘东方/ACG 无可信洛克里亚乐句’为 high（多个独立来源一致且无相反证据）；游戏实例的音符级证据为 medium（爱好者 MIDI/扒谱）到 low（二手博客/社区标注）。",
            "caveats": [
              "洛克里亚与关系大调（C 洛克里亚 = D♭ 大调音阶）音集相同，听感上极易被听成 D♭ 大调 / B♭ 小调；本句用 C 低音反复、C 起止与 D♭→C 终止来锁定主音，但不同听众仍可能有调性中心分歧（Björk《Army of Me》即因此有 C Locrian vs B♭ Aeolian 的争论）。",
              "原创乐句是‘单声部旋律 + 每小节一个和弦’的教学模型，未模仿任何具体作品；如页面需要 sourceUrl，原创条目可留空（verify_all.js 仅对 touhou/acg 要求 sourceUrl）。",
              "FF6 的爱好者 MIDI 是简化编配（9 轨、110 BPM、72 小节），只适合核验音高集合，不代表原曲完整配器；Doom/Zelda/One-Winged Angel 的音符未做源级核验。"
            ]
          }
        },
        {
          "id": "locrian-2",
          "title": "萨玛萨沙漠主题曲",
          "titleOrig": "サマサ砂漠のテーマ（Samasa Desert）",
          "work": "塞尔达传说：不可思议的果实 大地之章（The Legend of Zelda: Oracle of Seasons，2001，Game Boy Color，Flagship / Nintendo）",
          "composer": "Minako Adachi（M-Adachi）& Kiyohiro Sada（Pure Sound；近藤浩治任原声音乐顾问）",
          "origin": "acg",
          "kind": "改编",
          "section": "开场 8 小节 E 洛克里亚主题的第 1–4 小节（0:00–0:09；vgmusic MIDI 第 1–4 小节 = 第 0–16 拍）",
          "sourceUrl": "https://vgmusic.com/music/console/nintendo/gameboy/z_OofSsamasadesert.mid",
          "confidence": "high",
          "tempoHint": 110,
          "notes": [
            {
              "s": 12,
              "t": 0,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 3,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 4,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 7,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 8,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 8.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 9,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 10,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 10.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 11,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 12,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 12.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 13,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 14,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 14.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 15,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "adaptationNote": "原调 E 洛克里亚，摘录《萨玛萨沙漠》开场主题第 1–4 小节并移调到 C。原曲主奏每小节 15 个十六分音符，本卡只取主旋律单声部，并简化为每拍 2 个音的八分音符骨架，保留全部音级与旋律轮廓；原曲低音与对位不写入，由和弦承担。",
          "progression": [
            {
              "roman": "im7♭5",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9·11",
              "symbol": "Cm7♭5(♭9,11)",
              "tones": [
                0,
                3,
                6,
                10,
                1,
                5
              ],
              "voicing": [
                8,
                8,
                8,
                8,
                7,
                9
              ],
              "note": "Cm11♭5(♭9)（8-8-8-8-7-9）：8 品横按四弦 + B 弦 7 品 + e 弦 9 品，六音齐全"
            },
            {
              "roman": "♭Vmaj7",
              "rootSemi": 6,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "G♭maj7(9,♯11)",
              "tones": [
                6,
                10,
                1,
                5,
                8,
                0
              ],
              "voicing": [
                2,
                3,
                3,
                3,
                2,
                4
              ],
              "note": "G♭maj9(♯11)：G♭ B♭ D♭ F A♭ C，♯11 音 C 就是主音，Locrian 最亮和弦（2-3-3-3-2-4）；定稿 2-x-4-3-2-1 缺 9/♯11，未收录"
            },
            {
              "roman": "im7♭5",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9·11",
              "symbol": "Cm7♭5(♭9,11)",
              "tones": [
                0,
                3,
                6,
                10,
                1,
                5
              ],
              "voicing": [
                8,
                8,
                8,
                8,
                7,
                9
              ],
              "note": "Cm11♭5(♭9)（8-8-8-8-7-9）：8 品横按四弦 + B 弦 7 品 + e 弦 9 品，六音齐全"
            },
            {
              "roman": "♭Vmaj7",
              "rootSemi": 6,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "G♭maj7(9,♯11)",
              "tones": [
                6,
                10,
                1,
                5,
                8,
                0
              ],
              "voicing": [
                2,
                3,
                3,
                3,
                2,
                4
              ],
              "note": "G♭maj9(♯11)：G♭ B♭ D♭ F A♭ C，♯11 音 C 就是主音，Locrian 最亮和弦（2-3-3-3-2-4）；定稿 2-x-4-3-2-1 缺 9/♯11，未收录"
            }
          ],
          "why": "C 洛克里亚（♭5=G♭，♭2=D♭）：这是简化改编，全句只用 C、D♭、F、G♭、B♭ 五音（缺 ♭3 E♭、♭6 A♭），没有纯五度 G。每小节第 1 拍从高八度 C 起，第 4 拍落到 ♭5（G♭）再回 F；♭2（D♭）只在第 1–2 小节第 2、3 拍回旋，第 3–4 小节改为 C–F–C–B♭ 回绕。和声 i–♭V–i–♭V 一小节一换：Cm7♭5(♭9,11) 覆盖第 1、3 小节全部旋律音，G♭maj7(9,♯11) 接住第 2、4 小节的 G♭–D♭–F–B♭。把 G♭ 换成 G♮ 就滑回 C 小调。",
          "harmonyTip": "Cm7♭5(♭9,11)（8-8-8-8-7-9）与 G♭maj7(9,♯11)（2-3-3-3-2-4）交替，根音走 C→G♭→C→G♭。♭Vmaj7 里的 9 音 A♭ 与 ♯11 音 C 让色彩更完整；即兴围绕 C–D♭–G♭ 回旋，句末 G♭→F，别弹 G♮与 D♮。",
          "research": {
            "sources": [
              "https://vgmusic.com/music/console/nintendo/gameboy/z_OofSsamasadesert.mid （vgmusic 爱好者 MIDI「Samasa Desert」， sequenced by Alop，110 BPM）",
              "https://bitmidi.com/the-legend-of-zelda-oracle-of-ages-oracle-of-seasons-samasa-desert-mid （独立第二份扒谱：钢琴版 MIDI，109 BPM）",
              "https://zeldachronicles.de/include/musiknoten/oracle/SamasaDesert.pdf （粉丝钢琴五线谱，1♭ 调号，开头音型与本卡一致）",
              "https://www.ninsheetmusic.org/download/pdf/360 （NinSheetMusic 扒谱页，署 Minako Adachi / Kyohiro Sada）",
              "https://www.hooktheory.com/theorytab/view/nintendo/tlo-zelda---oracle-of-seasons---samasa-desert （Hooktheory：Verse Key E Locrian，4/4，113 BPM，iø9–iø7，旋律音域 D4–E5）",
              "https://www.mizonote-m.com/locrian-doesnt-have-to-be-s-p-o-o-k-y-8bitmusictheory/ （转述 8-bit Music Theory 视频 7:58–10:12：8 小节前奏 E 洛克里亚、Eø7(sus4♭9)、♭2 在强拍、♭7 低音交替）",
              "https://www.becomeaprocomposer.com/music-theory/the-locrian-mode （Samasa Desert 8 小节前奏 E 洛克里亚的文字分析）"
            ],
            "verification": "① 用自写标准库 MIDI 解析器读取 vgmusic 的 z_OofSsamasadesert.mid（PPQ 240，110 BPM，6 轨）：主旋律轨（program 72）第 0–16 拍共 60 个音，相对 E 的音级集合 = {0,1,5,6,10}，全部在 E 洛克里亚 [0,1,3,5,6,8,10] 内；主音 E 16 次（4 拍）、♭2=F 10 次（2.5 拍）、♭5=B♭ 10 次（2.5 拍）、4=A 16 次（4 拍）、♭7=D 8 次（2 拍）。逐小节扫描全轨：第 1–10 小节所有声部均无调外音，第 11 小节起才出现 F♯ 等离调音（全曲 270 拍），说明这 4 小节确实属于 8 小节纯 E 洛克里亚前奏。② 独立第二份扒谱（BitMIDI 101432，109 BPM）第 0–16 拍高音区 60 个音与 vgmusic 版逐音同序同节奏（E6 D6 B♭5 A5 F5 …）。③ 粉丝五线谱 PDF（zeldachronicles，1♭ 调号）第 1–4 小节高音谱表为同一十六分音型。④ Hooktheory 标注 E Locrian 113 BPM，与 MIDI 110 BPM、十六分/拍（Hooktheory 0.26 拍/音）吻合。",
            "caveats": [
              "所有音符证据来自爱好者 MIDI 与粉丝扒谱，不是任天堂/卡普空官方乐谱；两份独立 MIDI 与一份 PDF 五线谱高度一致，故 confidence 记 high，但音色/配器不在核验范围。",
              "原曲游戏内速度约 110–113 BPM（MIDI 110，Hooktheory 113，第二份 MIDI 109），本卡 tempoHint 取 110。",
              "作品是《大地之章》（Oracle of Seasons），不是《时空之章》（Oracle of Ages）；部分转载把它标成 Ages。",
              "作曲署名各扒谱不一：NinSheetMusic 与 Wikipedia 记 Minako Adachi & Kiyohiro Sada，部分粉丝谱写 Koji Kondo（原声音乐顾问）；VGMdb 制作名单为 Music: M-Adachi, Kyopi（Pure Sound）。",
              "原曲主旋律在游戏内会与 E–D 交替低音、对位声部同时响；本卡为单声部旋律，主音感由 suggestedChords 与原曲低音事实共同支撑。"
            ],
            "spotCheck": "旋律第 1 小节（原调）：E6 D6 B♭5 A5 F5 · E5 F5 | F5 E5 A5 F5 B♭5 A5 A5 B♭5；C 调记谱：C5 B♭4 G♭4 F4 D♭4 · C4 D♭4 | D♭4 C4 F4 D♭4 G♭4 F4 F4 G♭4。"
          }
        },
        {
          "id": "locrian-3",
          "title": "仲间求索（纳尔谢矿山）",
          "titleOrig": "The Mines of Narshe（仲間を求めて）",
          "work": "最终幻想 VI（Final Fantasy VI，1994，Super Famicom / SNES，Square）",
          "composer": "植松伸夫（Nobuo Uematsu）",
          "origin": "acg",
          "kind": "改编",
          "section": "开场第 1–4 小节（B 洛克里亚前奏 8 小节的弦乐和声；MIDI 第 1–4 小节 = 第 0–16 拍，约 0:00–0:09）",
          "sourceUrl": "https://vgmusic.com/file/ee3a5fe0264623ad2dad0863c10acee7.html",
          "confidence": "medium",
          "tempoHint": 110,
          "notes": [
            {
              "s": -12,
              "t": 0,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 3,
              "d": 0.5
            },
            {
              "s": -2,
              "t": 3.5,
              "d": 0.5
            },
            {
              "s": -12,
              "t": 4,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 6.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 7,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": -12,
              "t": 8,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 8.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 9,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 13,
              "t": 10,
              "d": 1
            },
            {
              "s": 12,
              "t": 11,
              "d": 1
            },
            {
              "s": -12,
              "t": 12,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 12.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 13,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 14,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 14.5,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 15,
              "d": 1
            }
          ],
          "adaptationNote": "原调 B 洛克里亚，取《仲间求索》（纳尔谢矿山）开场 4 小节并移调到 C。原曲为持续低音加弦乐四部和声，本卡取原有音高改写成单声部“竖琴式”分解和弦（仅改时值与先后，不是原曲现成旋律）；第 3 小节顶层 D♭→C 与末音收在主音 C 保留。",
          "progression": [
            {
              "roman": "im7♭5",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9·11",
              "symbol": "Cm7♭5(♭9,11)",
              "tones": [
                0,
                3,
                6,
                10,
                1,
                5
              ],
              "voicing": [
                8,
                8,
                8,
                8,
                7,
                9
              ],
              "note": "Cm11♭5(♭9)（8-8-8-8-7-9）：8 品横按四弦 + B 弦 7 品 + e 弦 9 品，六音齐全"
            },
            {
              "roman": "im7♭5",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9·11",
              "symbol": "Cm7♭5(♭9,11)",
              "tones": [
                0,
                3,
                6,
                10,
                1,
                5
              ],
              "voicing": [
                8,
                8,
                8,
                8,
                7,
                9
              ],
              "note": "Cm11♭5(♭9)（8-8-8-8-7-9）：8 品横按四弦 + B 弦 7 品 + e 弦 9 品，六音齐全"
            },
            {
              "roman": "im7♭5",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9",
              "symbol": "Cm7♭5(♭9)",
              "tones": [
                0,
                3,
                6,
                10,
                1
              ],
              "voicing": [
                8,
                6,
                8,
                6,
                7,
                6
              ],
              "note": "小半减主和弦加 ♭9（D♭）：C E♭ G♭ B♭ D♭ 五音齐全（8-6-8-6-7-6）；定稿两个旧指型 x-3-4-3-4-x 与 x-3-4-5-4-6 都缺 D♭，未收录"
            },
            {
              "roman": "♭VI7",
              "rootSemi": 8,
              "quality": "7",
              "ext": "9",
              "symbol": "A♭7(9)",
              "tones": [
                8,
                0,
                3,
                6,
                10
              ],
              "voicing": [
                4,
                6,
                4,
                5,
                4,
                6
              ],
              "note": "降六级属九 A♭9（4-6-4-5-4-6）：4 品横按五弦 + 三指，含 ♭5 G♭ 的属和弦色彩"
            }
          ],
          "why": "C 洛克里亚（♭5=G♭，♭2=D♭）：这是把弦乐和声改成的单声部“竖琴式”分解和弦。第 1 小节分解出 C–B♭–C–E♭–G♭–E♭–C–B♭（Cm7♭5(♭9,11) 的和弦音），第 2 小节加入 11 音 F（C–C–F–G♭–B♭–G♭–F–C）；第 3 小节最高音 ♭2（D♭）从 G♭ 跳上去停 1 拍，紧接落到主音 C，第 4 小节的 ♭6（A♭）正是 A♭7(9) 的根音。四个和弦 Cm7♭5(♭9,11)｜Cm7♭5(♭9,11)｜Cm7♭5(♭9)｜A♭7(9) 全是 C 洛克里亚自然和弦；把 G♭ 改成 G♮（配 Cm7）就滑回 C 小调，把 D♭ 改成 D♮ 则失去 ♭2 色彩。",
          "harmonyTip": "Cm7♭5(♭9,11)（8-8-8-8-7-9，第 1–2 小节）→ Cm7♭5(♭9)（8-6-8-6-7-6）→ A♭7(9)（4-6-4-5-4-6），用分解和弦弹；前 3 小节低音 C，第 4 小节换 ♭6 根音 A♭。第 3 小节的 D♭（♭2）与第 4 小节的 A♭ 是色彩落点；即兴围绕 C–G♭–D♭ 展开，别把 Cø7 换成 Cm7 或 C7。",
          "research": {
            "sources": [
              "https://vgmusic.com/file/ee3a5fe0264623ad2dad0863c10acee7.html （vgmusic 爱好者 MIDI「The Mines of Narshe」， sequenced by zenispagetti 2019，110 BPM，9 轨）",
              "https://www.vgmusic.com/new-files/Mines_of_Narshe.mid （同一 MIDI 直链）",
              "https://www.becomeaprocomposer.com/music-theory/the-locrian-mode （文字分析：B 低音踏板保持 8 小节，Bø7）",
              "https://www.mizonote-m.com/locrian-doesnt-have-to-be-s-p-o-o-k-y-8bitmusictheory/ （转述 8-bit Music Theory 5:02–7:14：B 洛克里亚、Bø7、♭9 置顶、低音与 ♭5 来回）",
              "https://ninsheetmusic.org/download/pdf/4107 （NinSheetMusic 扒谱页）",
              "https://composercode.com/the-secret-to-composing-fast-and-improving-rapidly-workflow/ （FF6 Mines of Narshe = Locrian 的独立列表）"
            ],
            "verification": "用 parse_midi.py 读取 vgmusic 的 mines_of_narshe.mid（PPQ 960，110 BPM）：① 第 1–16 小节（第 0–64 拍）全部音轨的音级 = {B,C,D,E,F,G,A}，与 B 洛克里亚一致，第 64 拍（第 17 小节）才首次出现调外音 A♯3；② 弦乐轨第 1–8 小节（第 0–32 拍）每小节和声为 A3 B3 D4 F4 / B3 E4 F4 A4 / B3 D4 F4 G4 ×2 再重复，B2 踏板持续第 0–32 拍；③ 顶层旋律（≥C5）为 C5 第 8–10 拍、B4 第 10–16 拍、E5 第 24–26 拍、D5 第 26–32 拍；④ 本卡 29 个音逐一核对：音名全部出现在 MIDI 第 1–4 小节内（B2 A3 B3 D4 E4 F4 G4 A4 B4 C5），s 以 B3=0 记（B2=−12、C5=+13），音级全部属于 [0,1,3,5,6,8,10]；⑤ 与 becomeaprocomposer / mizonote / composercode 三处独立文字描述一致（B 踏板 + Bø7 + ♭9 置顶）。",
            "caveats": [
              "证据是爱好者 MIDI（9 轨简化编配，非官方谱）+ 第三方文字分析；弦乐四部和声与顶层长音可核验，但“单声部旋律”是本站改编出来的，不是原曲逐音旋律，故 confidence=medium。",
              "本卡只取前 4 小节（第 1–4 小节）；原曲第 5–8 小节是同一和声进行 + 顶层 E5→D5 的变奏，未收入。",
              "按 vgmusic MIDI 速度 110 BPM 记 tempoHint；实际游戏内听感可能因版本/音源略有不同。",
              "原曲不是东方曲目，是 Square/SNES 的最终幻想 VI；在洛克里亚名曲中辨识度低于萨玛萨沙漠，但对吉他手是“B 踏板 + 半减七”的标准教材例子。"
            ],
            "spotCheck": "原 MIDI 第 1–4 小节（音名，B 洛克里亚）：B2 A3 B3 D4 F4 D4 B3 A3 | B2 B3 E4 F4 A4 F4 E4 B3 | B2 B3 D4 F4 C5 B4 | B2 B3 D4 F4 G4 F4 B4；C 调记谱把每个音移低 11 个半音（B→C）。"
          }
        },
        {
          "id": "locrian-4",
          "title": "训练家对战（红／绿／蓝）",
          "titleOrig": "トレーナー戦（Trainer Battle，Pokémon Red/Green/Blue）",
          "work": "宝可梦 红／绿／蓝（Pokémon Red/Green/Blue，1996，Game Boy，Game Freak）",
          "composer": "増田順一（Junichi Masuda）",
          "origin": "acg",
          "kind": "改编",
          "section": "开场 8 小节前奏中“警报音”之后的 4 小节主乐句（vgmusic MIDI 第 3–6 小节 = 第 8–24 拍，约 0:02–0:08；B 洛克里亚）",
          "sourceUrl": "https://vgmusic.com/music/console/nintendo/gameboy/PkmRB-Battle2.mid",
          "confidence": "medium",
          "tempoHint": 180,
          "notes": [
            {
              "s": 3,
              "t": 0,
              "d": 1
            },
            {
              "s": 5,
              "t": 1.5,
              "d": 1
            },
            {
              "s": 6,
              "t": 3,
              "d": 1
            },
            {
              "s": 3,
              "t": 4,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 4.5,
              "d": 1
            },
            {
              "s": 6,
              "t": 5.5,
              "d": 1
            },
            {
              "s": 1,
              "t": 7,
              "d": 1
            },
            {
              "s": 3,
              "t": 8,
              "d": 1
            },
            {
              "s": 5,
              "t": 9.5,
              "d": 1
            },
            {
              "s": 6,
              "t": 11,
              "d": 1
            },
            {
              "s": 3,
              "t": 12,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 12.5,
              "d": 1
            },
            {
              "s": 6,
              "t": 13.5,
              "d": 1
            },
            {
              "s": 1,
              "t": 15,
              "d": 0.5
            }
          ],
          "adaptationNote": "原调 B 洛克里亚，摘录《训练家对战》（红／绿／蓝）开场 4 小节主乐句并移调到 C。主奏音的相对音级与时值按 MIDI 保留（旋律本身不碰主音），只删去第 4 小节末不在洛克里亚音阶内的半音经过音（原调 C♯，卡面即 D），留半拍休止；低音与伴奏未写入。",
          "progression": [
            {
              "roman": "im7♭5",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "11",
              "symbol": "Cm7♭5(11)",
              "tones": [
                0,
                3,
                5,
                6,
                10
              ],
              "voicing": [
                "x",
                3,
                3,
                3,
                4,
                2
              ],
              "note": ""
            },
            {
              "roman": "im7♭5",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9·11",
              "symbol": "Cm7♭5(♭9,11)",
              "tones": [
                0,
                1,
                3,
                5,
                6,
                10
              ],
              "voicing": [
                8,
                6,
                4,
                6,
                6,
                6
              ],
              "note": ""
            },
            {
              "roman": "♭IIIm7",
              "rootSemi": 3,
              "quality": "m7",
              "ext": "9",
              "symbol": "E♭m7(9)",
              "tones": [
                1,
                3,
                5,
                6,
                10
              ],
              "voicing": [
                "x",
                6,
                4,
                6,
                6,
                6
              ],
              "note": ""
            },
            {
              "roman": "im7♭5",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9·11",
              "symbol": "Cm7♭5(♭9,11)",
              "tones": [
                0,
                1,
                3,
                5,
                6,
                10
              ],
              "voicing": [
                8,
                6,
                4,
                6,
                6,
                6
              ],
              "note": ""
            }
          ],
          "why": "C 洛克里亚（♭5=G♭，♭2=D♭）：4 小节主奏只用四个音级——♭3（E♭）、4（F）、♭5（G♭）、♭2（D♭）：第 1、3 小节都是 E♭–F–G♭ 上行，G♭ 每小节落在最高点并停 1 拍；第 2、4 小节在同样的 E♭–F–G♭ 之后加一个 ♭2（D♭）收尾。旋律里一次都没有主音 C，C 的中心感全靠和声：Cm7♭5(11)｜Cm7♭5(♭9,11)｜E♭m7(9)｜Cm7♭5(♭9,11) 把四个旋律音全部当作和弦音（♭3、11、♭5、♭9），并以 C 为根音钉住中心。若把 Cm7♭5 换成 Cm7 或 C7，G♭ 就失去和声支撑，洛克里亚色彩随之消失。",
          "harmonyTip": "主音 C 放最低声部：Cm7♭5(11)（x-3-3-3-4-2）→ Cm7♭5(♭9,11)（8-6-4-6-6-6）→ E♭m7(9)（x-6-4-6-6-6）→ Cm7♭5(♭9,11)。四个指型都含 E♭–F–G♭；句尾 D♭ 是悬着的 ♭2，别配大三和弦，也别弹 G♮或 D♮。",
          "research": {
            "sources": [
              "https://vgmusic.com/music/console/nintendo/gameboy/PkmRB-Battle2.mid （vgmusic 爱好者 MIDI「Pokémon Red/Blue - Trainer Battle」， sequenced by João Buaes，180 BPM，5 轨）",
              "https://vgmusic.com/music/console/nintendo/gameboy/PokeBattleRBY.mid （独立第二份 MIDI「Pokémon RBY Trainer Battle」，170.65 BPM，format 0）",
              "https://www.hooktheory.com/theorytab/view/junichi-masuda/trainer-battle---pokemon-red-and-blue （Hooktheory：Intro Key B Locrian，4/4，174 BPM，旋律音域 C4–D6；Verse 才转 B Minor）",
              "https://academicworks.cuny.edu/cgi/viewcontent.cgi?article=2122&context=hc_sas_etds （Dineiro 2023, The Flex Voice in the Soundtracks for the Nintendo Game Boy, p.38：“It moves down a B Locrian scale, so the second and fifth scale degrees are flattened”）",
              "https://ragajunglism.org/scales/locrian/ （将 Pokémon Trainer Battle Theme 列为洛克里亚实例）"
            ],
            "verification": "① vgmusic PkmRB-Battle2.mid（PPQ 120，180 BPM）逐小节音级扫描（相对 B）：第 3–5 小节（第 8–20 拍）全部声部 0 个调外音，第 6 小节仅主奏第 23.5–24.0 拍出现 C♯4（半音经过音），第 7 小节起进入 B 小调/B 和声小调区域（C♯、F♯ 增多）；② 独立 format-0 MIDI PokeBattleRBY.mid 第 3–6 小节的音级集合与主奏音序（D4 E4 F4 / D4 E4 F4 C4 …）与 PkmRB-Battle2 完全一致，同样仅第 6 小节末有 C♯4；③ 低音轨第 8–24 拍为 B2 踏板：B B D E B F E D | B B D E B D A C（循环 2 次），含 ♭5=F、♭2=C、♭3=D、♭7=A；④ 与 Hooktheory（Intro = B Locrian）和 CUNY 论文（B 洛克里亚下行、♭2 与 ♭5 被降）两处独立文字证据一致。",
            "caveats": [
              "主奏旋律本身不包含主音 B；“在 B 洛克里亚内”依赖低音 B 踏板与和弦，本卡用 suggestedChords 的 i m7♭5 重建，单听旋律可能被听成 C 大调/F 利底亚的碎片，务必配和弦。",
              "4 小节里有 3 小节完全纯，第 4 小节原曲带 1 个 C♯ 经过音（已删，属改编）；Hooktheory 的 Intro 段整体标 B Locrian 但也包含后续带 C♯/F♯ 的延伸，本卡只取最纯的 4 小节主乐句。",
              "证据为两份爱好者 MIDI + Hooktheory 社区标注 + 学术论文的调式描述，非官方乐谱；游戏内速度约 174–180 BPM，本卡取 MIDI 的 180。",
              "其他 vgmusic 版本（Gbbattle.mid、Pokemon_trainer_battle.mid）是 B 小调/不同编配，不能用来核验本段，本卡未采用。"
            ],
            "spotCheck": "原调旋律（第 3–6 小节）：D4 E4 F4 · D4 E4 F4 C4 | D4 E4 F4 · D4 E4 F4 C4（末尾原带 C♯4 经过音，已删）；C 调记谱：E♭4 F4 G♭4 · E♭4 F4 G♭4 D♭4 | E♭4 F4 G♭4 · E♭4 F4 G♭4 D♭4。"
          }
        },
        {
          "id": "locrian-5",
          "title": "悬梯",
          "titleOrig": "懸梯（オリジナル模範フレーズ / The Hanging Stair）",
          "work": "原创示范 · 非原曲（Practice Loop 为洛克里亚调式新写）",
          "composer": "Practice Loop（原创）",
          "origin": "original",
          "kind": "原创示范",
          "section": "完整 4 小节乐句（第 1–4 小节，4/4，共 16 拍）",
          "sourceUrl": "",
          "confidence": "high",
          "tempoHint": 100,
          "notes": [
            {
              "s": 0,
              "t": 0,
              "d": 1.5
            },
            {
              "s": 1,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 2.5,
              "d": 1.5
            },
            {
              "s": 3,
              "t": 4,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 4.5,
              "d": 1.5
            },
            {
              "s": 8,
              "t": 6,
              "d": 1
            },
            {
              "s": 6,
              "t": 7,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 8,
              "d": 1.5
            },
            {
              "s": 13,
              "t": 9.5,
              "d": 1
            },
            {
              "s": 10,
              "t": 10.5,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 11,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 12,
              "d": 1
            },
            {
              "s": 3,
              "t": 13,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 14,
              "d": 1
            },
            {
              "s": 1,
              "t": 15,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "adaptationNote": "原创示范，不是任何原曲的摘录或改编：按 C 洛克里亚（C D♭ E♭ F G♭ A♭ B♭）新写，主题是“向上爬的悬梯”：第 1 小节 C–D♭–C–G♭ 先亮 ♭2 与 ♭5，第 2 小节 E♭–F–A♭ 逐级上行，第 3 小节把 ♭2 推到高八度 D♭5 作全句顶点，第 4 小节 F–E♭–D♭–C 级进下行并以 D♭→C 收在主音。",
          "progression": [
            {
              "roman": "im7♭5",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9",
              "symbol": "Cm7♭5(♭9)",
              "tones": [
                0,
                3,
                6,
                10,
                1
              ],
              "voicing": [
                8,
                6,
                8,
                6,
                7,
                6
              ],
              "note": "小半减主和弦加 ♭9（D♭）：C E♭ G♭ B♭ D♭ 五音齐全（8-6-8-6-7-6）；定稿两个旧指型 x-3-4-3-4-x 与 x-3-4-5-4-6 都缺 D♭，未收录"
            },
            {
              "roman": "♭IImaj7",
              "rootSemi": 1,
              "quality": "maj7",
              "ext": "9·13",
              "symbol": "D♭maj7(9,13)",
              "tones": [
                1,
                5,
                8,
                0,
                3,
                10
              ],
              "voicing": [
                9,
                8,
                8,
                8,
                9,
                8
              ],
              "note": "D♭maj9(13)（9-8-8-8-9-8）：8 品横按五弦 + 两根 9 品手指；Locrian 的 ♭II 是 D♭ Mixolydian 性质（13 音 B♭ 在音阶内，♯11 音 G 不在，勿与 Phrygian 的 ♭II(♯11) 混用）"
            },
            {
              "roman": "♭Vmaj7",
              "rootSemi": 6,
              "quality": "maj7",
              "ext": "9·♯11",
              "symbol": "G♭maj7(9,♯11)",
              "tones": [
                6,
                10,
                1,
                5,
                8,
                0
              ],
              "voicing": [
                2,
                3,
                3,
                3,
                2,
                4
              ],
              "note": "G♭maj9(♯11)：G♭ B♭ D♭ F A♭ C，♯11 音 C 就是主音，Locrian 最亮和弦（2-3-3-3-2-4）；定稿 2-x-4-3-2-1 缺 9/♯11，未收录"
            },
            {
              "roman": "im7♭5",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9·11",
              "symbol": "Cm7♭5(♭9,11)",
              "tones": [
                0,
                3,
                6,
                10,
                1,
                5
              ],
              "voicing": [
                8,
                8,
                8,
                8,
                7,
                9
              ],
              "note": "Cm11♭5(♭9)（8-8-8-8-7-9）：8 品横按四弦 + B 弦 7 品 + e 弦 9 品，六音齐全"
            }
          ],
          "why": "C 洛克里亚（♭5=G♭，♭2=D♭）：这是原创示范，旋律先升后降。第 1 小节 C–D♭–C 半音叹息点出 ♭2，再跳到 ♭5（G♭）跨拍延音；第 2 小节 E♭–F–A♭–G♭–F 落在 ♭II 级 D♭maj7(9,13) 上；第 3 小节在 ♭V 级 G♭maj7(9,♯11) 上把高八度 ♭2（D♭5）推到最高点停 1 拍；第 4 小节 F–E♭–D♭–C 回到 Cm7♭5(♭9,11)，两次 D♭→C 半音叹息锁住主音 C。全句 20 音均在 C 洛克里亚内；把 G♭ 换成 G♮（配 Cm7）就会滑回 C 小调。",
          "harmonyTip": "一小节一换：Cm7♭5(♭9)（8-6-8-6-7-6）→ D♭maj7(9,13)（9-8-8-8-9-8）→ G♭maj7(9,♯11)（2-3-3-3-2-4）→ Cm7♭5(♭9,11)（8-8-8-8-7-9），最低音 C→D♭→G♭→C。第 3 小节 G♭maj7 是三全音上的“假到家”，让 D♭5 比和弦更抢耳；即兴抓住 C–D♭–C–G♭ 动机，D♭ 与 G♭ 都别省。",
          "research": {
            "sources": [
              "原创乐句（无外部来源）；调式定义与写作手法参考：",
              "https://becomeaprocomposer.com/music-theory/the-locrian-mode （♭2、♭5 与主和弦减五度的作用；Locrian 写作建议）",
              "https://www.mizonote-m.com/locrian-doesnt-have-to-be-s-p-o-o-k-y-8bitmusictheory/ （iø7→♭Vmaj7 的“伪解决”；半减七和弦在洛克里亚中的作用）"
            ],
            "verification": "脚本自检（与 /tmp/mode_swarm/expand/verify_v2.js 同规则）：20 个音全部在 C 洛克里亚 [0,1,3,5,6,8,10]；♭2（pc 1）4 次共 2.5 拍、♭5（pc 6）3 次共 2.5 拍、主音 C 4 次共 3.5 拍；t 严格递增无重叠，t+d=16.0；4 个小节均被使用；4 个和弦的根音、和弦音与吉他指型（按六弦空弦 E2 A2 D3 G3 B3 E4 逐弦换算）全部落在音阶与该和弦音集合内；旋律拍 100% 落在所在小节和弦音上。",
            "caveats": [
              "洛克里亚与关系大调 D♭ 大调音集相同，单听可能被听成 D♭ 大调/B♭ 小调；本句靠每小节根音 C 起、第 4 小节 D♭→C 终止与 Cm7♭5 主和弦锁定 C。",
              "是教学模型式的“单声部旋律 + 每小节一个和弦”，不是对某首作品的模仿。",
              "音域到 D♭5（高八度 ♭2）对初学哼唱略高；页面移调时可整体降八度或在 C 调选低八度。"
            ]
          }
        },
        {
          "id": "locrian-6",
          "title": "倒吊的钟摆",
          "titleOrig": "逆さの振り子（オリジナル模範フレーズ / The Inverted Pendulum）",
          "work": "原创示范 · 非原曲（Practice Loop 为洛克里亚调式新写）",
          "composer": "Practice Loop（原创）",
          "origin": "original",
          "kind": "原创示范",
          "section": "完整 4 小节乐句（第 1–4 小节，4/4，共 16 拍）",
          "sourceUrl": "",
          "confidence": "high",
          "tempoHint": 112,
          "notes": [
            {
              "s": 0,
              "t": 0,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 0.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 1,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 1.5,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 2,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 2.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 3,
              "d": 0.25
            },
            {
              "s": 3,
              "t": 3.25,
              "d": 0.25
            },
            {
              "s": 1,
              "t": 3.5,
              "d": 0.25
            },
            {
              "s": 0,
              "t": 3.75,
              "d": 0.25
            },
            {
              "s": 1,
              "t": 4,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 4.5,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 5.5,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 6,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 6.5,
              "d": 0.25
            },
            {
              "s": 5,
              "t": 6.75,
              "d": 0.25
            },
            {
              "s": 3,
              "t": 7,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 7.5,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 8,
              "d": 0.5
            },
            {
              "s": 12,
              "t": 8.5,
              "d": 0.5
            },
            {
              "s": 10,
              "t": 9,
              "d": 0.5
            },
            {
              "s": 8,
              "t": 9.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 10,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 10.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 11,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 11.5,
              "d": 0.5
            },
            {
              "s": 6,
              "t": 12,
              "d": 0.5
            },
            {
              "s": 5,
              "t": 12.5,
              "d": 0.5
            },
            {
              "s": 3,
              "t": 13,
              "d": 0.5
            },
            {
              "s": 1,
              "t": 13.5,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 14,
              "d": 1
            },
            {
              "s": 6,
              "t": 15,
              "d": 0.5
            },
            {
              "s": 0,
              "t": 15.5,
              "d": 0.5
            }
          ],
          "adaptationNote": "原创示范，非原曲摘录或改编：按 C 洛克里亚（C D♭ E♭ F G♭ A♭ B♭）新写，主题是“钟摆”：第 1 小节在 C 与 G♭ 间来回摆，第 2 小节从 ♭2（D♭）起摆并作 D♭→G♭ 三全音跳进，第 3 小节换 A♭7(9) 推到全句最高点，第 4 小节 G♭–F–E♭–D♭–C 下行并以 G♭→C 三全音“钟声”落回主音 C。",
          "progression": [
            {
              "roman": "im7♭5",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9·11",
              "symbol": "Cm7♭5(♭9,11)",
              "tones": [
                0,
                3,
                6,
                10,
                1,
                5
              ],
              "voicing": [
                8,
                8,
                8,
                8,
                7,
                9
              ],
              "note": "Cm11♭5(♭9)（8-8-8-8-7-9）：8 品横按四弦 + B 弦 7 品 + e 弦 9 品，六音齐全"
            },
            {
              "roman": "♭IImaj7",
              "rootSemi": 1,
              "quality": "maj7",
              "ext": "9·13",
              "symbol": "D♭maj7(9,13)",
              "tones": [
                1,
                5,
                8,
                0,
                3,
                10
              ],
              "voicing": [
                9,
                8,
                8,
                8,
                9,
                8
              ],
              "note": "D♭maj9(13)（9-8-8-8-9-8）：8 品横按五弦 + 两根 9 品手指；Locrian 的 ♭II 是 D♭ Mixolydian 性质（13 音 B♭ 在音阶内，♯11 音 G 不在，勿与 Phrygian 的 ♭II(♯11) 混用）"
            },
            {
              "roman": "♭VI7",
              "rootSemi": 8,
              "quality": "7",
              "ext": "9",
              "symbol": "A♭7(9)",
              "tones": [
                8,
                0,
                3,
                6,
                10
              ],
              "voicing": [
                4,
                6,
                4,
                5,
                4,
                6
              ],
              "note": "降六级属九 A♭9（4-6-4-5-4-6）：4 品横按五弦 + 三指，含 ♭5 G♭ 的属和弦色彩"
            },
            {
              "roman": "im7♭5",
              "rootSemi": 0,
              "quality": "m7b5",
              "ext": "♭9·11",
              "symbol": "Cm7♭5(♭9,11)",
              "tones": [
                0,
                3,
                6,
                10,
                1,
                5
              ],
              "voicing": [
                8,
                8,
                8,
                8,
                7,
                9
              ],
              "note": "Cm11♭5(♭9)（8-8-8-8-7-9）：8 品横按四弦 + B 弦 7 品 + e 弦 9 品，六音齐全"
            }
          ],
          "why": "C 洛克里亚（♭5=G♭，♭2=D♭）：这是原创示范，整句是“主音 ↔ 三全音 ♭5 ↔ ♭2”的钟摆运动。第 1 小节前半 C–G♭–B♭–G♭ 把 1 与 ♭5 并置，后半 F–E♭ 下行并以 D♭–E♭–D♭–C 十六分回旋收住；第 2 小节从 ♭2（D♭）起摆，D♭→G♭ 三全音跳进后上到 A♭ 再逐级落回 D♭；第 3 小节在 ♭VI7(9)（A♭7(9)，含 C 与 G♭）上摆到 C5 顶点；第 4 小节 G♭–F–E♭–D♭–C 收到主音长音，末尾 G♭→C 三全音下落钉死 C。四小节配 im7♭5–♭IImaj7–♭VI7–im7♭5（Cm7♭5(♭9,11)→D♭maj7(9,13)→A♭7(9)→Cm7♭5(♭9,11)），均为调内和弦，旋律几乎全落在和弦音上。",
          "harmonyTip": "一小节一换：Cm7♭5(♭9,11)（8-8-8-8-7-9）→ D♭maj7(9,13)（9-8-8-8-9-8）→ A♭7(9)（4-6-4-5-4-6）→ Cm7♭5(♭9,11)（8-8-8-8-7-9），低音 C→D♭→A♭→C。即兴在 C–G♭ 与 D♭–C 两对音上摆动，别弹 G♮与 D♮。",
          "research": {
            "sources": [
              "原创乐句（无外部来源）；调式定义与写作手法参考：",
              "https://becomeaprocomposer.com/music-theory/the-locrian-mode （♭2、♭5 与三全音张力；洛克里亚主音确立方法）",
              "https://www.mizonote-m.com/locrian-doesnt-have-to-be-s-p-o-o-k-y-8bitmusictheory/ （♭2→1 强拍解决、三全音在强拍的“不安定感”手法）"
            ],
            "verification": "脚本自检（与 /tmp/mode_swarm/expand/verify_v2.js 同规则）：34 个音全部在 C 洛克里亚 [0,1,3,5,6,8,10]；♭2（pc 1）6 次共 2.5 拍、♭5（pc 6）7 次共 3.25 拍、主音 C 6 次共 3.25 拍；t 严格递增无重叠，t+d=16.0；4 个小节均被使用；4 个和弦（含 ♭VI7 属七）的根音、和弦音与吉他指型全部通过校验；旋律拍 100% 落在所在小节和弦音上。",
            "caveats": [
              "洛克里亚与关系大调 D♭ 大调音集相同；本句靠每小节根音 C 起、♭VI7 里保留 C 与 G♭、以及第 4 小节两次落回 C（含最后的 G♭→C）来锁定主音。",
              "第 3 小节的 A♭7(9) 是属七音响的洛克里亚自然和弦（♭VI7），听起来会比其它和弦更“亮”，这是有意为之的对比；如页面只想用半减/大七色彩，可把它换成 ♭IIIm7(9)（E♭m7(9)），但该小节旋律里的 A♭ 需借和弦外音处理，故推荐保留 ♭VI7(9)。",
              "是教学模型式的“单声部旋律 + 每小节一个和弦”，不是对某首作品的模仿。"
            ]
          }
        }
      ]
    }
  ]
};
