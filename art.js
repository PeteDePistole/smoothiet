// Sarjakuvamaiset ainesosakuvat. Jokainen kuva on 100x100 SVG:
// paksu tumma ääriviiva, varjopuolikuu, kiiltoläikkä ja maavarjo.
const O = '#2A1A1F';
let uid = 0;
const nid = () => 'a' + (++uid).toString(36);

const C = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const E = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;

// Täytetty muoto, jossa varjopuolikuu oikeassa alakulmassa ja paksu ääriviiva.
function S(d, fill, dark, off = 7, sw = 4) {
  const id = nid();
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>` +
    `<g clip-path="url(#${id})"><path d="${d}" fill="${dark}"/>` +
    `<path d="${d}" fill="${fill}" transform="translate(${-off} ${-off})"/></g>` +
    `<path d="${d}" fill="none" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}
const P = (d, fill, sw = 4) => `<path d="${d}" fill="${fill}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
const L = (d, w = 4, col = O) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const HL = (cx, cy, rx, ry, rot = -30) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".75" transform="rotate(${rot} ${cx} ${cy})"/>`;
const DOT = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const GROUND = (w = 34, y = 91) => `<ellipse cx="50" cy="${y}" rx="${w}" ry="5" fill="${O}" opacity=".16"/>`;
const leaf = (x, y, rot, s = 1, fill = '#5DBB3F', dark = '#3E8E2A') => {
  const d = `M0 0C${6 * s} ${-12 * s} ${20 * s} ${-14 * s} ${28 * s} ${-8 * s}C${20 * s} ${2 * s} ${8 * s} ${4 * s} 0 0Z`;
  return `<g transform="translate(${x} ${y}) rotate(${rot})">${S(d, fill, dark, 3, 3.5)}${L(`M${3 * s} ${-2 * s}L${22 * s} ${-7 * s}`, 2, dark)}</g>`;
};
const berry = (cx, cy, r, fill, dark, hl = true) => S(C(cx, cy, r), fill, dark, r * 0.35, 3.5) + (hl ? HL(cx - r * .35, cy - r * .38, r * .28, r * .18) : '');

// Lasi tai muki: täyttöväri ja vaahto
function glass(fill, dark, extra = '') {
  return GROUND(26) +
    P('M26 18L74 18L68 86Q67 90 63 90L37 90Q33 90 32 86Z', '#EAF7FB') +
    S('M29 36L71 36L67.5 84Q67 87 63 87L37 87Q33 87 32.5 84Z', fill, dark, 5, 0) +
    L('M29 36L71 36', 3.5) + extra +
    `<path d="M32 24L36 80" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>` +
    P('M26 18L74 18L68 86Q67 90 63 90L37 90Q33 90 32 86Z', 'none');
}
function carton(body, dark, band, label = '') {
  return GROUND(28) +
    S('M28 34L50 22L72 34L72 88L28 88Z', body, dark, 6) +
    P('M28 34L50 22L72 34L50 34Z', '#fff') + P('M44 16L56 16L56 24L44 24Z', band, 3) +
    `<rect x="32" y="50" width="36" height="22" rx="4" fill="${band}" stroke="${O}" stroke-width="3"/>` + label;
}
function jar(content, cDark, lid, extra = '') {
  return GROUND(28) +
    S('M26 34Q26 28 32 28L68 28Q74 28 74 34L74 82Q74 90 66 90L34 90Q26 90 26 82Z', content, cDark, 6) +
    S('M24 16L76 16L76 30L24 30Z', lid, '#00000033', 3, 4) + extra +
    `<path d="M33 40L33 76" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
}
function bowl(fill, dark, bits) {
  return GROUND(36) + S('M14 46L86 46Q84 84 50 86Q16 84 14 46Z', '#F2E6D8', '#CDB89E', 6) +
    P(E(50, 46, 36, 9), fill, 4) + bits;
}

export const ART = {
  // ——— Hedelmät ———
  banaani: () => GROUND(36) + S('M16 26C20 70 58 92 88 66C90 61 85 58 81 61C60 76 34 62 30 26Z', '#FFD93D', '#E9A800', 6) +
    P('M13 21L20 19L23 28L16 30Z', '#7A5230', 3) + L('M30 34C34 56 50 70 70 70', 2.5, '#E9A800') + HL(28, 50, 4, 10, -25),
  omena: () => GROUND() + S('M50 30C35 16 12 26 15 50C18 76 34 90 50 83C66 90 82 76 85 50C88 26 65 16 50 30Z', '#EF3B3B', '#B31E2B', 8) +
    L('M50 30Q51 18 57 11', 4.5) + leaf(56, 20, -20, 0.9) + HL(30, 44, 6, 11, 20),
  paaryna: () => GROUND(30) + S('M50 18C42 18 41 28 41 35C41 44 24 50 24 67C24 83 38 90 50 90C62 90 76 83 76 67C76 50 59 44 59 35C59 28 58 18 50 18Z', '#C6DE4A', '#8FAE2A', 7) +
    L('M50 19Q50 11 54 7', 4) + leaf(53, 14, -10, 0.7) + HL(37, 62, 5, 10, 15),
  appelsiini: () => GROUND() + S(C(50, 55, 33), '#FF9F1C', '#E06F00', 8) +
    [[40, 44], [58, 40], [64, 58], [44, 66], [54, 74], [32, 58]].map(([x, y]) => DOT(x, y, 1.6, '#D96A00')).join('') +
    leaf(52, 24, -35, 0.8) + DOT(50, 23, 3, '#3E8E2A') + HL(36, 42, 7, 10),
  sitruuna: () => GROUND(34) + S('M12 54C12 34 32 24 50 24C68 24 88 34 88 54C88 72 68 82 50 82C32 82 12 72 12 54Z', '#FFE14D', '#E6B800', 7) +
    P('M10 54L4 52L4 56Z', '#FFE14D', 3) + P('M90 54L96 52L96 56Z', '#FFE14D', 3) + HL(32, 42, 8, 5, -15),
  lime: () => GROUND() + P(C(50, 54, 34), '#5DAA2D') + P(C(50, 54, 28), '#F3FBD8', 3) + P(C(50, 54, 25), '#A6DA4E', 0) +
    [0, 60, 120, 180, 240, 300].map(a => `<line x1="50" y1="54" x2="${50 + 25 * Math.cos(a * Math.PI / 180)}" y2="${54 + 25 * Math.sin(a * Math.PI / 180)}" stroke="#F3FBD8" stroke-width="3"/>`).join('') +
    DOT(50, 54, 4, '#F3FBD8') + HL(36, 40, 5, 3),
  kiwi: () => GROUND() + P(C(50, 54, 34), '#8C6239') + P(C(50, 54, 28), '#86C440', 3) + P(E(50, 54, 9, 7), '#F4F8D0', 0) +
    Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2; return `<ellipse cx="${50 + 14 * Math.cos(a)}" cy="${54 + 14 * Math.sin(a)}" rx="1.8" ry="3" fill="${O}" transform="rotate(${a * 180 / Math.PI + 90} ${50 + 14 * Math.cos(a)} ${54 + 14 * Math.sin(a)})"/>`; }).join('') +
    HL(34, 40, 4, 3),
  mango: () => {
    const d = 'M24 30C44 8 84 18 86 46C88 74 66 92 44 88C20 84 10 50 24 30Z', id = nid();
    return GROUND(34) + S(d, '#FFC21A', '#E8890C', 8) +
      `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><ellipse cx="72" cy="30" rx="26" ry="20" fill="#F2453B" opacity=".8"/><ellipse cx="26" cy="84" rx="22" ry="14" fill="#8CC63F" opacity=".75"/></g>` +
      P(d, 'none') + L('M56 16Q58 9 62 6', 4) + leaf(60, 10, -10, 0.8) + HL(30, 50, 5, 11, 15);
  },
  ananas: () => {
    const body = 'M50 38C66 38 74 52 74 66C74 82 64 92 50 92C36 92 26 82 26 66C26 52 34 38 50 38Z', id = nid();
    return GROUND(28, 93) + leaf(50, 40, -100, 1.1, '#4FAE3A') + leaf(50, 40, -70, 1.0, '#5DBB3F') + leaf(50, 40, -130, 1.0, '#5DBB3F') + leaf(48, 40, -160, 0.8, '#4FAE3A') + leaf(52, 40, -25, 0.8, '#4FAE3A') +
      S(body, '#F7C531', '#D99A14', 6) + `<clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})" stroke="#B57A10" stroke-width="2.5">` +
      [20, 32, 44, 56, 68, 80].map(x => `<line x1="${x}" y1="30" x2="${x + 40}" y2="100"/><line x1="${x + 20}" y1="30" x2="${x - 20}" y2="100"/>`).join('') + `</g>` +
      P(body, 'none') + HL(36, 56, 4, 9, 15);
  },
  persikka: () => GROUND() + S('M50 26C30 22 14 40 16 60C18 80 34 90 50 88C66 90 82 80 84 60C86 40 70 22 50 26Z', '#FFAA80', '#EE6F4F', 9) +
    L('M50 28Q42 56 52 86', 3, '#E0603F') + leaf(52, 26, -40, 0.8) + HL(30, 48, 6, 10, 20),
  vesimeloni: () => GROUND(40) + P('M8 34A42 42 0 0 0 92 34Z', '#3C9A3A') + P('M14 34A36 36 0 0 0 86 34Z', '#F6FBE6', 0) + P('M18 34A32 32 0 0 0 82 34Z', '#FF4D6A', 0) +
    L('M8 34L92 34', 4) + P('M8 34A42 42 0 0 0 92 34', 'none') +
    [[34, 44], [50, 52], [66, 44], [42, 58], [58, 58], [50, 40]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2" ry="3.2" fill="${O}"/>`).join('') + HL(26, 40, 4, 2.5, 0),
  kirsikka: () => GROUND(32) + L('M34 60Q40 28 62 14', 3.5, '#4E7A2A') + L('M66 62Q64 34 62 14', 3.5, '#4E7A2A') + leaf(62, 15, -10, 0.8) +
    berry(32, 66, 17, '#D7263D', '#8E1028') + berry(68, 68, 17, '#E0304A', '#8E1028'),
  viinirypale: () => GROUND(26) + L('M50 20L54 8', 4, '#6B4A2B') + leaf(54, 14, -20, 0.9) +
    [[38, 30], [52, 28], [64, 34], [32, 44], [46, 44], [60, 46], [40, 58], [54, 60], [46, 74]].map(([x, y]) => berry(x, y, 10, '#8E44AD', '#55216E')).join(''),
  granaattiomena: () => GROUND() + P('M40 26L42 14L46 22L50 12L54 22L58 14L60 26Z', '#C2213A', 3.5) + S(C(50, 58, 32), '#D93445', '#9A1730', 8) + HL(34, 46, 6, 10, 20),
  avokado: () => GROUND(30) + P('M50 10C38 10 34 24 32 36C28 48 18 58 18 70C18 84 32 92 50 92C68 92 82 84 82 70C82 58 72 48 68 36C66 24 62 10 50 10Z', '#3D6B22') +
    P('M50 17C42 17 39 28 38 38C35 49 25 59 25 70C25 81 36 86 50 86C64 86 75 81 75 70C75 59 65 49 62 38C61 28 58 17 50 17Z', '#D6EB8C', 0) +
    S(C(50, 64, 14), '#9A5B2E', '#6A3A1B', 5, 3.5) + HL(45, 59, 3, 5),
  passionhedelma: () => GROUND() + P(C(50, 54, 34), '#5E2A6E') + P(C(50, 54, 28), '#FFD23F', 3) +
    [[40, 46], [52, 42], [60, 52], [48, 58], [38, 62], [58, 66], [50, 70], [44, 50], [62, 40]].map(([x, y]) => DOT(x, y, 2.6, O)).join('') + HL(34, 38, 4, 3),

  // ——— Marjat ———
  mansikka: () => GROUND(28) + S('M50 90C28 82 14 56 16 40C18 28 34 26 50 30C66 26 82 28 84 40C86 56 72 82 50 90Z', '#F03A47', '#B51B30', 8) +
    [[34, 44], [50, 42], [66, 44], [28, 58], [42, 56], [58, 56], [72, 58], [38, 70], [52, 70], [62, 70], [48, 80]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.6" fill="#FFE27A"/>`).join('') +
    P('M50 32L36 22L44 32L28 30L42 36L50 28L58 36L72 30L56 32L64 22Z', '#4FAE3A', 3) + L('M50 28L52 14', 4, '#3E8E2A') + HL(28, 46, 4, 8, 20),
  mustikka: () => GROUND(32) + [[34, 62, 20], [64, 56, 21], [50, 76, 16]].map(([x, y, r]) => berry(x, y, r, '#4A6FD4', '#273E8F') +
    P(`M${x - 5} ${y - r + 2}L${x} ${y - r + 6}L${x + 5} ${y - r + 2}`, 'none', 3)).join(''),
  vadelma: () => GROUND(26) + [[38, 40], [50, 36], [62, 40], [32, 52], [44, 50], [56, 50], [68, 52], [36, 64], [48, 64], [60, 64], [42, 76], [54, 76]].map(([x, y]) => berry(x, y, 8, '#EC3B78', '#AE1650', false)).join('') +
    P('M38 32L50 22L62 32L56 30L50 34L44 30Z', '#4FAE3A', 3) + HL(40, 44, 3, 5),
  karhunvatukka: () => GROUND(26) + [[38, 40], [50, 36], [62, 40], [32, 52], [44, 50], [56, 50], [68, 52], [36, 64], [48, 64], [60, 64], [42, 76], [54, 76]].map(([x, y]) => berry(x, y, 8, '#4B2366', '#25102F', false) + DOT(x - 2, y - 3, 1.8, '#fff')).join('') +
    P('M38 32L50 22L62 32L56 30L50 34L44 30Z', '#4FAE3A', 3),
  mustaherukka: () => GROUND(30) + L('M20 20Q50 22 80 30', 3.5, '#4E7A2A') + L('M34 22L30 50M50 23L52 62M66 26L70 46M44 23L40 72M60 25L64 74', 2.5, '#4E7A2A') +
    [[30, 52, 10], [52, 64, 11], [70, 48, 10], [40, 74, 9], [64, 76, 9]].map(([x, y, r]) => berry(x, y, r, '#2D2240', '#120B1C')).join('') + leaf(78, 30, -10, 0.8),
  puolukka: () => GROUND(30) + L('M18 80Q48 58 84 22', 3.5, '#6B4A2B') + leaf(40, 66, -100, 0.7, '#2F7A33', '#1E5522') + leaf(62, 46, -10, 0.7, '#2F7A33', '#1E5522') + leaf(74, 32, -110, 0.6, '#2F7A33', '#1E5522') +
    [[30, 52, 9], [46, 46, 9], [36, 36, 8], [52, 30, 8], [62, 62, 9], [76, 52, 8]].map(([x, y, r]) => berry(x, y, r, '#D61F3C', '#8C0F25')).join(''),
  hilla: () => GROUND(26) + [[40, 38], [52, 34], [64, 40], [34, 52], [46, 50], [58, 50], [68, 54], [40, 64], [52, 64], [62, 66], [50, 78]].map(([x, y]) => berry(x, y, 8.5, '#FFA733', '#E06A00', false)).join('') +
    P('M36 30L50 20L64 30L56 28L50 32L44 28Z', '#5C8A3A', 3) + HL(42, 42, 3, 5),
  tyrni: () => GROUND(32) + L('M14 76Q50 52 86 24', 4, '#7B5A3A') + leaf(20, 72, -150, 0.9, '#9DB78A', '#6E8A5E') + leaf(80, 28, -30, 0.9, '#9DB78A', '#6E8A5E') +
    [[30, 56], [42, 66], [44, 48], [56, 58], [58, 40], [70, 50], [70, 32]].map(([x, y]) => S(E(x, y, 7, 9), '#FF8C1A', '#D65F00', 3, 3) + DOT(x - 2, y - 3, 1.8, '#fff')).join(''),
  goji: () => GROUND(30) + [[30, 56, -30], [50, 48, 10], [68, 60, 40], [44, 70, -10], [62, 76, 20]].map(([x, y, r]) =>
    `<g transform="rotate(${r} ${x} ${y})">${S(E(x, y, 8, 14), '#F23C22', '#A61B10', 4, 3.5)}${HL(x - 3, y - 5, 2, 4, 0)}</g>`).join(''),

  // ——— Vihannekset ja yrtit ———
  pinaatti: () => GROUND(32) + [[-130, 1.6, '#3FA34D', '#277A33'], [-90, 1.8, '#4FB65A', '#2E8A3A'], [-50, 1.6, '#3FA34D', '#277A33']].map(([r, s, f, d]) => leaf(50, 88, r, s, f, d)).join('') + L('M50 88L50 70', 4, '#7FC46A'),
  lehtikaali: () => {
    const d = 'M50 90L50 70C34 70 22 60 24 46C18 42 20 32 28 30C26 20 36 14 44 18C46 10 56 10 58 18C66 14 76 20 72 30C80 32 82 42 76 46C78 60 66 70 50 70';
    return GROUND(32) + S(d, '#2E7D4F', '#1C5434', 7) + L('M50 88L50 26M50 56L34 42M50 48L66 36M50 64L66 54', 3, '#9ED7A6');
  },
  porkkana: () => GROUND(24) + leaf(50, 28, -120, 1.0) + leaf(50, 28, -80, 1.1, '#4FAE3A') + leaf(50, 28, -50, 0.9) +
    S('M34 30Q50 24 66 30Q62 60 50 92Q38 60 34 30Z', '#FF8A1F', '#E05E00', 6) + L('M40 44L48 44M52 56L60 56M44 66L50 66', 3, '#C75000') + HL(41, 40, 2.5, 7, 10),
  kurkku: () => GROUND(38) + `<g transform="rotate(-30 50 54)">` + S('M14 54C14 42 22 40 50 40C78 40 86 42 86 54C86 66 78 68 50 68C22 68 14 66 14 54Z', '#4E9A2E', '#2E6A1A', 6) +
    [[28, 48], [44, 46], [60, 46], [74, 50], [36, 60], [54, 62], [68, 60]].map(([x, y]) => DOT(x, y, 1.8, '#C8E89A')).join('') + HL(40, 46, 12, 2.5, 0) + `</g>`,
  selleri: () => GROUND(28) + [[38, '#B6DD6A', '#86AE3E'], [62, '#A9D45A', '#7AA232'], [50, '#C4E57C', '#8EB846']].map(([x, f, d]) =>
    S(`M${x - 7} 90L${x - 5} 34L${x + 5} 34L${x + 7} 90Z`, f, d, 3, 3.5) + leaf(x, 34, -110, 0.7) + leaf(x, 34, -60, 0.6)).join(''),
  punajuuri: () => GROUND(28) + leaf(50, 34, -120, 1.0, '#4E9A3A') + leaf(50, 34, -70, 1.1, '#4E9A3A') + L('M50 34L44 20M50 34L58 18', 3, '#A3214F') +
    S('M50 32C28 32 20 50 26 66C30 76 40 82 50 92C60 82 70 76 74 66C80 50 72 32 50 32Z', '#A3214F', '#6A0F33', 8) + HL(36, 50, 5, 9, 20),
  inkivaari: () => GROUND(36) + S('M14 62C12 52 22 46 30 50C30 40 40 36 46 44C50 34 62 34 64 44C72 38 84 44 82 54C90 58 88 72 78 72C74 80 62 80 58 74C50 82 36 80 34 72C24 76 14 72 14 62Z', '#E6C27A', '#B98C42', 6) +
    L('M30 60Q34 62 38 60M54 56Q58 58 62 56M66 66Q70 68 74 66', 2.5, '#9C7232') + HL(40, 52, 4, 2.5, -10),
  minttu: () => GROUND(28) + L('M50 92L50 22', 4, '#5C9A3A') + leaf(50, 40, -150, 1.2, '#45C463', '#2A9145') + leaf(50, 40, -30, 1.2, '#45C463', '#2A9145') +
    leaf(50, 60, -160, 1.3, '#3CB559', '#26883F') + leaf(50, 60, -20, 1.3, '#3CB559', '#26883F') + leaf(50, 24, -95, 0.9, '#52D06F', '#2A9145'),
  parsakaali: () => GROUND(28) + S('M40 60L36 90L64 90L60 60Z', '#A8D46A', '#7BA83F', 4) +
    [[34, 42, 14], [50, 34, 15], [66, 42, 14], [42, 54, 12], [58, 54, 12]].map(([x, y, r]) => berry(x, y, r, '#3E8E3A', '#24602A', false)).join('') +
    [[30, 38], [46, 28], [62, 36], [52, 46]].map(([x, y]) => DOT(x, y, 2.4, '#7CC46A')).join(''),

  // ——— Nesteet ———
  maito: () => carton('#FFFFFF', '#D7E3EA', '#4A90D9', `<path d="M42 64Q50 52 58 64Q50 70 42 64Z" fill="#fff"/>`),
  kaurajuoma: () => carton('#F6E7C8', '#D8C49A', '#C98B3A', [[42, 58], [50, 64], [58, 58]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.4" fill="#F6E7C8" stroke="${O}" stroke-width="1.5"/>`).join('')),
  jogurtti: () => GROUND(28) + S('M22 36L78 36L70 86Q69 90 64 90L36 90Q31 90 30 86Z', '#FFFFFF', '#D9E1EA', 6) +
    `<path d="M26 54L74 54L72 66L28 66Z" fill="#FF7AA2"/>` + P('M22 36L78 36L70 86Q69 90 64 90L36 90Q31 90 30 86Z', 'none') +
    P('M18 28L82 28L80 38L20 38Z', '#FF7AA2') + P('M60 28C66 18 80 18 78 26', 'none', 3),
  rahka: () => GROUND(32) + S('M18 40L82 40L78 84Q77 88 72 88L28 88Q23 88 22 84Z', '#F4F7FB', '#CFD8E3', 6) + P(E(50, 40, 32, 7), '#FFFFFF') +
    `<rect x="30" y="56" width="40" height="16" rx="3" fill="#7EC4E8" stroke="${O}" stroke-width="3"/>` + P('M42 38Q50 26 58 38Z', '#FFFFFF', 3),
  appelsiinimehu: () => glass('#FFA21F', '#E67500', `<g transform="translate(64 18)">${P(C(0, 0, 12), '#FFE7A8', 3)}${P(C(0, 0, 8), '#FFB733', 0)}</g>`),
  omenamehu: () => glass('#F2C14A', '#D19A1E', leaf(66, 20, -30, 0.8)),
  vesi: () => glass('#BFE7F5', '#8CCFE8', `<rect x="40" y="46" width="14" height="14" rx="3" fill="#fff" opacity=".8" stroke="${O}" stroke-width="2" transform="rotate(15 47 53)"/>`),
  kookosmaito: () => GROUND(36) + P('M12 50Q14 86 50 88Q86 86 88 50Z', '#7A4B2A') + L('M24 66L30 72M40 76L46 80M60 78L66 74M74 68L80 62', 2.5, '#4E2C14') +
    P(E(50, 50, 38, 10), '#FFFFFF') + P(E(50, 50, 30, 7), '#F7F3EA', 0) + HL(40, 48, 8, 2, 0),
  kefiiri: () => glass('#F7F4EE', '#DAD3C5'),

  // ——— Lisät ———
  proteiinijauhe: () => GROUND(30) + S('M24 30L76 30L74 88L26 88Z', '#2F3A4A', '#1A222D', 6) + S('M22 18L78 18L78 32L22 32Z', '#FF5A36', '#C73A1D', 3) +
    `<rect x="32" y="48" width="36" height="22" rx="3" fill="#FFD23F" stroke="${O}" stroke-width="3"/>` + L('M40 59L60 59M50 52L50 66', 4),
  hunaja: () => jar('#FFB627', '#D9860A', '#F4E3C3', P('M40 30Q40 42 44 44Q48 42 46 30Z', '#FFB627', 3) + `<rect x="34" y="52" width="32" height="18" rx="4" fill="#FFF4D6" stroke="${O}" stroke-width="3"/>` + L('M42 61L58 61', 3, '#D9860A')),
  chiansiemenet: () => bowl('#9A9A92', '#6C6C66', Array.from({ length: 22 }, (_, i) => DOT(22 + (i * 37) % 56, 42 + (i * 13) % 9, 1.6, i % 3 ? O : '#E8E4DA')).join('')),
  pellavansiemen: () => bowl('#9C6B3E', '#6E4520', Array.from({ length: 16 }, (_, i) => `<ellipse cx="${22 + (i * 37) % 56}" cy="${42 + (i * 13) % 9}" rx="2.6" ry="1.5" fill="#C99257" stroke="${O}" stroke-width="1"/>`).join('')),
  kaurahiutaleet: () => bowl('#EAD6AE', '#C9AE7A', Array.from({ length: 12 }, (_, i) => `<ellipse cx="${22 + (i * 41) % 56}" cy="${40 + (i * 17) % 11}" rx="5" ry="3" fill="#F6E7C3" stroke="${O}" stroke-width="1.5" transform="rotate(${i * 30} ${22 + (i * 41) % 56} ${40 + (i * 17) % 11})"/>`).join('')),
  maapahkinavoi: () => jar('#C07A3A', '#8E5220', '#E5392D', `<rect x="34" y="50" width="32" height="20" rx="4" fill="#FFF4D6" stroke="${O}" stroke-width="3"/>` + P('M44 56Q42 60 45 64Q48 60 46 58Q50 56 52 60Q55 64 58 58Q56 54 52 56Z', '#C07A3A', 2)),
  kaakao: () => GROUND(34) + S('M16 80Q30 44 50 40Q70 44 84 80Z', '#6B3A1E', '#43210E', 6) + P('M12 80L88 80', 'none') + HL(40, 56, 6, 3, -30) +
    P('M58 34L84 12L88 16L64 40Z', '#C9C9C9', 3),
  kaneli: () => GROUND(32) + [[-20, 42], [10, 54], [-5, 66]].map(([r, y]) => `<g transform="rotate(${r} 50 ${y})">${S(`M16 ${y - 6}L84 ${y - 6}L84 ${y + 6}L16 ${y + 6}Z`, '#B5652B', '#7E3F14', 3, 3.5)}${P(E(84, y, 4, 6), '#8E4A1C', 3)}</g>`).join(''),
  jaatelo: () => GROUND(24) + P('M34 52L50 92L66 52Z', '#E9B46A') + L('M38 60L60 60M42 70L58 70M46 80L54 80', 2, '#B98236') +
    S('M28 54C24 40 34 28 50 28C66 28 76 40 72 54Z', '#FFF4D6', '#EED9A6', 6) + DOT(50, 24, 5, '#E0304A'),

  // ——— Jäät ———
  jaat: () => GROUND(34) + [[30, 52, -12], [62, 46, 14], [46, 70, 4]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})">` +
    S(`M${x - 15} ${y - 15}L${x + 15} ${y - 15}L${x + 15} ${y + 15}L${x - 15} ${y + 15}Z`, '#CFF1FB', '#86CDE6', 6) +
    `<path d="M${x - 9} ${y - 9}L${x - 1} ${y - 9}" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`).join(''),
  eijaita: () => GROUND(26) + `<g opacity=".5">` + S('M35 38L65 38L65 68L35 68Z', '#CFF1FB', '#86CDE6', 6) + `</g>` + L('M24 26L76 80', 7, '#E8336B') + L('M76 26L24 80', 7, '#E8336B'),
};

// Omat ainesosat: muoto + väri
export const SHAPES = {
  hedelma: 'Hedelmä', marja: 'Marjat', lehti: 'Lehti', juures: 'Juures', lasi: 'Lasi', purkki: 'Purkki', kulho: 'Kulho',
};
function shadeOf(hex, k = 0.68) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k), g = Math.round(((n >> 8) & 255) * k), b = Math.round((n & 255) * k);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}
export function customArt(shape, color) {
  const d = shadeOf(color);
  switch (shape) {
    case 'marja': return GROUND(30) + [[34, 60, 18], [64, 56, 19], [50, 76, 14]].map(([x, y, r]) => berry(x, y, r, color, d)).join('');
    case 'lehti': return GROUND(32) + leaf(50, 88, -120, 1.5, color, d) + leaf(50, 88, -60, 1.5, color, d) + leaf(50, 88, -90, 1.8, color, d);
    case 'juures': return GROUND(24) + leaf(50, 28, -110, 1.0) + leaf(50, 28, -70, 1.0) + S('M50 28C30 28 24 46 30 60C34 72 44 80 50 92C56 80 66 72 70 60C76 46 70 28 50 28Z', color, d, 7) + HL(38, 46, 4, 8, 20);
    case 'lasi': return glass(color, d);
    case 'purkki': return jar(color, d, '#F4E3C3');
    case 'kulho': return bowl(color, d, '');
    default: return GROUND() + S(C(50, 56, 32), color, d, 8) + L('M50 24Q51 16 56 11', 4) + leaf(54, 18, -20, 0.8) + HL(36, 44, 6, 10, 20);
  }
}

export function svgFor(ing) {
  const body = ing.art ? (ART[ing.art] ? ART[ing.art]() : '') : customArt(ing.shape, ing.color);
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${body}</svg>`;
}
export const artSvg = key => `<svg viewBox="0 0 100 100" aria-hidden="true">${ART[key]()}</svg>`;
