// Indexed 320×180 framebuffer, one 32-colour palette, dither, bitmap font, boxes, palette-step effects.
export const W = 320, H = 180;
const HEX = ['0d0a18', '1b1533', '2f2457', '52408a', '173323', '25602d', '43913a', '84c24a', 'cfe872', '2b1b15', '5c3b25', '8f5c36', 'c78d52', 'ebc78c',
  '17295a', '2c55a6', '4f8fdc', '94cbf5', 'e4f5ff', '511226', '94222d', 'd64f2b', 'f58d31', 'ffd45e', '2a2833', '514f61', '82829a', 'b8b8c8', 'f6f1e0', '6a3fa0', 'b27be6', 'f2c9a3'];
export const RGB = HEX.map(h => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]);
export const C = { ink: 0, n1: 1, n2: 2, n3: 3, g1: 4, g2: 5, g3: 6, g4: 7, g5: 8, e1: 9, e2: 10, e3: 11, e4: 12, e5: 13, b1: 14, b2: 15, b3: 16, b4: 17, b5: 18, r1: 19, r2: 20, r3: 21, r4: 22, r5: 23, s1: 24, s2: 25, s3: 26, s4: 27, w: 28, v1: 29, v2: 30, sk: 31, gold: 23, none: 255 };
const RAMPS = [[4, 5, 6, 7, 8], [9, 10, 11, 12, 13], [14, 15, 16, 17, 18], [19, 20, 21, 22, 23], [24, 25, 26, 27], [1, 2, 3], [29, 30]];
export const DARK = new Uint8Array(256).fill(0);
for (const r of RAMPS) r.forEach((c, i) => DARK[c] = i ? r[i - 1] : 0);
DARK[28] = 27; DARK[31] = 11; DARK[0] = 0; DARK[255] = 255;
export const DARK2 = DARK.map(c => c === 255 ? 255 : DARK[DARK[c]]);
const PROT = new Set([23, 28]);

// ───────── target buffers ─────────
export const screen = { d: new Uint8Array(W * H), w: W, h: H };
let T = screen;
export const target = () => T;
export function setTarget(t) { T = t || screen; }
export const newBuf = (w, h, fill = 255) => ({ d: new Uint8Array(w * h).fill(fill), w, h });
export function clear(c = 0) { T.d.fill(c); }
const SBAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const bayer = (x, y) => SBAY[(y & 3) * 4 + (x & 3)];

// ───────── primitives ─────────
export function px(x, y, c) { x |= 0; y |= 0; if (c === 255 || x < 0 || y < 0 || x >= T.w || y >= T.h) return; T.d[y * T.w + x] = c; }
export const getpx = (x, y) => (x < 0 || y < 0 || x >= T.w || y >= T.h) ? 0 : T.d[(y | 0) * T.w + (x | 0)];
export function rect(x, y, w, h, c) {
  x |= 0; y |= 0; w |= 0; h |= 0; if (c === 255) return;
  const x0 = Math.max(0, x), y0 = Math.max(0, y), x1 = Math.min(T.w, x + w), y1 = Math.min(T.h, y + h);
  for (let j = y0; j < y1; j++) { const o = j * T.w; for (let i = x0; i < x1; i++) T.d[o + i] = c; }
}
export const hline = (x, y, w, c) => rect(x, y, w, 1, c);
export const vline = (x, y, h, c) => rect(x, y, 1, h, c);
export function circ(cx, cy, r, c) {
  cx |= 0; cy |= 0;
  for (let j = -r; j <= r; j++) { const dx = Math.floor(Math.sqrt(r * r + r * .6 - j * j)); if (dx >= 0) hline(cx - dx, cy + j, dx * 2 + 1, c); }
}
export function ring(cx, cy, r, c, thick = 1) {
  cx |= 0; cy |= 0;
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = i * i + j * j; if (d <= r * r + r * .6 && d > (r - thick) * (r - thick) + (r - thick) * .6) px(cx + i, cy + j, c); }
}
// ordered dither between c1 and c2: lvl 0..16 (0 = all c1, 16 = all c2); c2 === 255 leaves the old pixel
export function dither(x, y, w, h, c1, c2, lvl, ox = 0, oy = 0) {
  x |= 0; y |= 0; w |= 0; h |= 0;
  const x0 = Math.max(0, x), y0 = Math.max(0, y), x1 = Math.min(T.w, x + w), y1 = Math.min(T.h, y + h);
  for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) {
    const on = SBAY[((j + oy) & 3) * 4 + ((i + ox) & 3)] < lvl; const c = on ? c2 : c1; if (c !== 255) T.d[j * T.w + i] = c;
  }
}
// vertical banded gradient through a list of colours, with a dithered seam between bands
export function gradient(x, y, w, h, cols) {
  const n = cols.length, bh = h / n;
  for (let b = 0; b < n; b++) {
    const y0 = Math.round(y + b * bh), y1 = Math.round(y + (b + 1) * bh);
    rect(x, y0, w, y1 - y0, cols[b]);
    if (b > 0) { dither(x, y0 - 3, w, 3, cols[b - 1], cols[b], 8); dither(x, y0, w, 3, cols[b], cols[b - 1], 4); }
  }
}
// mapped copy: remap(c) for each pixel in a region (used for darkness, light)
export function remapRect(x, y, w, h, tbl) {
  const x0 = Math.max(0, x | 0), y0 = Math.max(0, y | 0), x1 = Math.min(T.w, (x | 0) + w), y1 = Math.min(T.h, (y | 0) + h);
  for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) { const k = j * T.w + i; T.d[k] = tbl[T.d[k]]; }
}

// ───────── sprites ─────────
export function sprite(rows, key) {
  const h = rows.length, w = rows[0].length, d = new Uint8Array(w * h).fill(255);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const ch = rows[j][i]; if (ch !== '.' && key[ch] !== undefined) d[j * w + i] = key[ch]; }
  return { d, w, h };
}
export function blit(s, x, y, flip = false, remap = null) {
  x |= 0; y |= 0;
  for (let j = 0; j < s.h; j++) {
    const yy = y + j; if (yy < 0 || yy >= T.h) continue;
    for (let i = 0; i < s.w; i++) {
      let c = s.d[j * s.w + (flip ? s.w - 1 - i : i)]; if (c === 255) continue;
      const xx = x + i; if (xx < 0 || xx >= T.w) continue;
      T.d[yy * T.w + xx] = remap ? remap[c] : c;
    }
  }
}
// a shape list gets a 1-px ink outline: shapes are {k:'r'|'c', x,y,w,h|r, c}
export function drawShapes(list, ox, oy, outline = C.ink, flip = false, fw = 0) {
  const fx = s => flip ? fw - s.x - (s.w || 0) : s.x;
  if (outline !== 255) for (const s of list) {
    if (s.k === 'r') { rect(ox + fx(s) - 1, oy + s.y - 1, s.w + 2, s.h + 2, outline); }
    else if (s.k === 'c') { circ(ox + (flip ? fw - s.x : s.x), oy + s.y, s.r + 1, outline); }
  }
  for (const s of list) {
    if (s.k === 'r') rect(ox + fx(s), oy + s.y, s.w, s.h, s.c);
    else if (s.k === 'c') circ(ox + (flip ? fw - s.x : s.x), oy + s.y, s.r, s.c);
    else if (s.k === 'p') px(ox + (flip ? fw - s.x : s.x), oy + s.y, s.c);
  }
}

// ───────── font: 5×7, original, upper case only ─────────
const FD = `A:01110,10001,10001,11111,10001,10001,10001|B:11110,10001,10001,11110,10001,10001,11110|C:01110,10001,10000,10000,10000,10001,01110|D:11110,10001,10001,10001,10001,10001,11110|E:11111,10000,10000,11110,10000,10000,11111|F:11111,10000,10000,11110,10000,10000,10000|G:01110,10001,10000,10111,10001,10001,01111|H:10001,10001,10001,11111,10001,10001,10001|I:01110,00100,00100,00100,00100,00100,01110|J:00111,00010,00010,00010,00010,10010,01100|K:10001,10010,10100,11000,10100,10010,10001|L:10000,10000,10000,10000,10000,10000,11111|M:10001,11011,10101,10101,10001,10001,10001|N:10001,11001,10101,10011,10001,10001,10001|O:01110,10001,10001,10001,10001,10001,01110|P:11110,10001,10001,11110,10000,10000,10000|Q:01110,10001,10001,10001,10101,10010,01101|R:11110,10001,10001,11110,10100,10010,10001|S:01111,10000,10000,01110,00001,00001,11110|T:11111,00100,00100,00100,00100,00100,00100|U:10001,10001,10001,10001,10001,10001,01110|V:10001,10001,10001,10001,10001,01010,00100|W:10001,10001,10001,10101,10101,11011,10001|X:10001,10001,01010,00100,01010,10001,10001|Y:10001,10001,01010,00100,00100,00100,00100|Z:11111,00001,00010,00100,01000,10000,11111|0:01110,10001,10011,10101,11001,10001,01110|1:00100,01100,00100,00100,00100,00100,01110|2:01110,10001,00001,00010,00100,01000,11111|3:11110,00001,00001,01110,00001,00001,11110|4:00010,00110,01010,10010,11111,00010,00010|5:11111,10000,11110,00001,00001,10001,01110|6:00110,01000,10000,11110,10001,10001,01110|7:11111,00001,00010,00100,01000,01000,01000|8:01110,10001,10001,01110,10001,10001,01110|9:01110,10001,10001,01111,00001,00010,01100|.:00000,00000,00000,00000,00000,01100,01100|,:00000,00000,00000,00000,01100,00100,01000|!:00100,00100,00100,00100,00100,00000,00100|?:01110,10001,00001,00010,00100,00000,00100|':00100,00100,01000,00000,00000,00000,00000|::00000,01100,01100,00000,01100,01100,00000|-:00000,00000,00000,11111,00000,00000,00000|/:00001,00010,00010,00100,01000,01000,10000|(:00010,00100,01000,01000,01000,00100,00010|):01000,00100,00010,00010,00010,00100,01000|>:10000,01000,00100,00010,00100,01000,10000|<:00001,00010,00100,01000,00100,00010,00001|^:01010,11111,11111,11111,01110,00100,00000|*:00100,10101,01110,11111,01110,10101,00100|%:11001,11010,00010,00100,01000,01011,10011|+:00000,00100,00100,11111,00100,00100,00000|=:00000,00000,11111,00000,11111,00000,00000|"` + `:01010,01010,00000,00000,00000,00000,00000`;
const FONT = {};
for (const e of FD.split('|')) { const k = e[0], rows = e.slice(2).split(','); FONT[k] = rows.map(r => parseInt(r, 2)); }
const WIDTH = { I: 3, '.': 2, ',': 2, '!': 1, "'": 2, ':': 2, ' ': 3, '(': 3, ')': 3, '1': 3 };
const gw = ch => WIDTH[ch] !== undefined ? WIDTH[ch] : 5;
export function textW(s) { let w = 0; for (const ch of String(s).toUpperCase()) w += gw(ch) + 1; return Math.max(0, w - 1); }
function glyph(ch, x, y, c) {
  const g = FONT[ch]; if (!g) return;
  const w = gw(ch), off = ch === '!' ? 2 : ('I1.,\':()'.includes(ch)) ? 1 : 0;
  for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) if (g[j] & (16 >> i)) { const xx = i - off; if (xx >= 0 && xx < w) px(x + xx, y + j, c); }
}
export function text(s, x, y, c = C.w, sh = C.ink, maxChars = 9999) {
  s = String(s).toUpperCase(); let cx = x | 0, n = 0;
  for (const ch of s) { if (n++ >= maxChars) break; if (sh !== 255) glyph(ch, cx + 1, (y | 0) + 1, sh); cx += gw(ch) + 1; }
  cx = x | 0; n = 0;
  for (const ch of s) { if (n++ >= maxChars) break; glyph(ch, cx, y | 0, c); cx += gw(ch) + 1; }
}
export const textC = (s, cx, y, c, sh) => text(s, cx - Math.floor(textW(s) / 2), y, c, sh);
export function wrap(s, maxW) {
  const words = String(s).toUpperCase().split(' '), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (textW(t) > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur); return lines;
}

// ───────── boxes ─────────
export function box(x, y, w, h, skin = 0) {
  const fill = skin === 1 ? C.s1 : C.n2, hi = skin === 1 ? C.s3 : C.b3;
  rect(x + 1, y, w - 2, h, C.ink); rect(x, y + 1, w, h - 2, C.ink);
  rect(x + 2, y + 1, w - 4, h - 2, C.s4); rect(x + 1, y + 2, w - 2, h - 4, C.s4);
  rect(x + 2, y + 2, w - 4, h - 4, hi); rect(x + 3, y + 3, w - 6, h - 6, fill);
  dither(x + 3, y + 3, w - 6, h - 6, fill, C.n1, 6);
}

// ───────── palette / LUT ─────────
export const lut32 = new Uint32Array(256);
export const pal = { color: 4, fade: 0, flash: 0, tint: 0 };
// ───────── visual styles (the 99 opuscar styles as gradient maps + screen effects) ─────────
const LMIN = .05, LMAX = .95;
const LRANK = (() => { const L = RGB.map(c => .3 * c[0] + .59 * c[1] + .11 * c[2]), ix = [...L.keys()].sort((a, b) => L[a] - L[b]), r = new Float32Array(L.length); ix.forEach((k, j) => { r[k] = j / (L.length - 1); }); return r; })();
export const sty = { idx: 0, ramp: null, str: .8, fx: '' };
export function applyStyle(i) {
  i = Math.max(0, Math.min(STYLES.length - 1, i | 0)); const s = STYLES[i]; sty.idx = i;
  sty.ramp = s[2] ? s[2].map(h => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]) : null;
  sty.fx = s[3] || ''; sty.str = sty.fx.includes('B') ? 1 : .8; setPalette(pal.color, pal.fade, pal.flash, pal.tint);
}
function rampAt(t) { const R = sty.ramp, n = R.length - 1, f = Math.max(0, Math.min(1, t)) * n, k = Math.min(n - 1, Math.floor(f)), u = f - k, a = R[k], b = R[k + 1] || a; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
export function setPalette(color = 4, fade = 0, flash = 0, tint = 0) {
  pal.color = color; pal.fade = fade; pal.flash = flash; pal.tint = tint;
  for (let i = 0; i < 32; i++) {
    let [r, g, b] = RGB[i];
    if (color < 4 && !PROT.has(i)) {
      const l = .3 * r + .59 * g + .11 * b, gr = [l * .86 + 10, l * .9 + 14, l * 1.0 + 28], k = Math.round(color) / 4;
      r = gr[0] + (r - gr[0]) * k; g = gr[1] + (g - gr[1]) * k; b = gr[2] + (b - gr[2]) * k;
    }
    if (sty.ramp) { const l0 = (.3 * r + .59 * g + .11 * b) / 255, l1 = Math.max(0, Math.min(1, (l0 - LMIN) / (LMAX - LMIN))), lm = .5 * l1 + .5 * LRANK[i], l = sty.fx.includes('B') ? Math.pow(lm, 1.7) : lm, m = rampAt(l), k = PROT.has(i) ? sty.str * .35 : sty.str; r += (m[0] - r) * k; g += (m[1] - g) * k; b += (m[2] - b) * k; }
    if (tint) { r = r + (tint[0] - r) * tint[3]; g = g + (tint[1] - g) * tint[3]; b = b + (tint[2] - b) * tint[3]; }
    if (fade > 0) { const f = 1 - Math.min(4, Math.round(fade)) / 4; r *= f; g *= f; b *= f; }
    if (flash > 0) { const f = Math.min(4, Math.round(flash)) / 4; r += (255 - r) * f; g += (246 - g) * f; b += (220 - b) * f; }
    lut32[i] = (255 << 24) | (Math.max(0, Math.min(255, b | 0)) << 16) | (Math.max(0, Math.min(255, g | 0)) << 8) | Math.max(0, Math.min(255, r | 0));
  }
  lut32[255] = lut32[0];
}
// present the screen buffer through the lookup table
let ctx2d, img, img32;
export function initPresent(canvas) { canvas.width = W; canvas.height = H; ctx2d = canvas.getContext('2d'); img = ctx2d.createImageData(W, H); img32 = new Uint32Array(img.data.buffer); }
const NZ = new Int8Array(65536).map(() => Math.floor(Math.random() * 21) - 10), PQ = new Uint8Array(256).map((_, i) => Math.round(i * 4 / 255) * 63.75), VG = new Uint16Array(W * H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const dx = (x - W / 2) / (W / 2), dy = (y - H / 2) / (H / 2); VG[y * W + x] = Math.round(256 * (1 - Math.min(.55, .3 * (dx * dx + dy * dy)))); }
let pfr = 0;
export function present() {
  const d = screen.d; for (let i = 0; i < W * H; i++) img32[i] = lut32[d[i]];
  const fx = sty.fx; if (fx) {
    const q = img.data; pfr++; const off = (pfr * 977) & 65535;
    if (fx.includes('B') && sty.ramp) { const a = sty.ramp[0], z = sty.ramp[sty.ramp.length - 1]; for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i += 4) { const l = (q[i] * .3 + q[i + 1] * .59 + q[i + 2] * .11) / 255, c = l > (SBAY[(y & 3) * 4 + (x & 3)] + .5) / 16 ? z : a; q[i] = c[0]; q[i + 1] = c[1]; q[i + 2] = c[2]; } }
    if (fx.includes('H')) for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i += 4) { if (q[i + 1] / 255 < SBAY[(y & 3) * 4 + (x & 3)] / 16 * .8) { q[i] = q[i] * 180 >> 8; q[i + 1] = q[i + 1] * 180 >> 8; q[i + 2] = q[i + 2] * 180 >> 8; } }
    if (fx.includes('P')) for (let i = 0; i < W * H * 4; i += 4) { q[i] = PQ[q[i]]; q[i + 1] = PQ[q[i + 1]]; q[i + 2] = PQ[q[i + 2]]; }
    if (fx.includes('G')) for (let p = 0, i = 0; p < W * H; p++, i += 4) { const n = NZ[(p + off) & 65535]; q[i] += n; q[i + 1] += n; q[i + 2] += n; }
    if (fx.includes('N')) for (let p = 0, i = 0; p < W * H; p++, i += 4) { const n = NZ[(p * 7) & 65535] >> 1; q[i] += n; q[i + 1] += n; q[i + 2] += n; }
    if (fx.includes('V')) for (let p = 0, i = 0; p < W * H; p++, i += 4) { const v = VG[p]; q[i] = q[i] * v >> 8; q[i + 1] = q[i + 1] * v >> 8; q[i + 2] = q[i + 2] * v >> 8; }
    if (fx.includes('S')) for (let y = 1; y < H; y += 2) for (let x = 0, i = y * W * 4; x < W; x++, i += 4) { q[i] = q[i] * 205 >> 8; q[i + 1] = q[i + 1] * 205 >> 8; q[i + 2] = q[i + 2] * 205 >> 8; }
  }
  ctx2d.putImageData(img, 0, 0);
}
// mosaic post effect (blocks of s×s take the colour of their top-left sample)
export function mosaic(s) {
  if (s <= 1) return; const d = screen.d;
  for (let j = 0; j < H; j += s) for (let i = 0; i < W; i += s) { const c = d[Math.min(H - 1, j + (s >> 1)) * W + Math.min(W - 1, i + (s >> 1))]; for (let v = 0; v < s && j + v < H; v++) for (let u = 0; u < s && i + u < W; u++) d[(j + v) * W + i + u] = c; }
}
export function dissolve(level, c = 0) { dither(0, 0, W, H, 255, c, level); }

// ramp helpers: shift a colour along its own ramp (light from upper left: hi = +1, lo = -1)
export function shift(c, d) { for (const r of RAMPS) { const i = r.indexOf(c); if (i >= 0) return r[Math.max(0, Math.min(r.length - 1, i + d))]; } return c; }
export function textBig(s, x, y, k, c, sh = C.ink) {
  s = String(s).toUpperCase(); let cx = x | 0;
  for (const pass of sh === 255 ? [0] : [1, 0]) {
    cx = x | 0;
    for (const ch of s) {
      const g = FONT[ch]; const w = gw(ch);
      const off = ch === '!' ? 2 : ('I1.,\':()'.includes(ch)) ? 1 : 0;
      if (g) for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) if (g[j] & (16 >> i)) { const xx = i - off; if (xx >= 0 && xx < w) rect(cx + xx * k + (pass ? k : 0), (y | 0) + j * k + (pass ? k : 0), k, k, pass ? sh : c); }
      cx += (w + 1) * k;
    }
  }
}
export const textBigW = (s, k) => textW(s) * k + k;
// copy the visible window of a large static buffer
export function viewBlit(b, sx, sy) {
  sx |= 0; sy |= 0; const d = T.d, w = T.w, h = T.h;
  for (let j = 0; j < h; j++) { const yy = j + sy; if (yy < 0 || yy >= b.h) continue; const so = yy * b.w, to = j * w; for (let i = 0; i < w; i++) { const xx = i + sx; if (xx < 0 || xx >= b.w) continue; const c = b.d[so + xx]; if (c !== 255) d[to + i] = c; } }
}
