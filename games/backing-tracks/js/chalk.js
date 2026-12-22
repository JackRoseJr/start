// Chalk engine, after the Lemo-Opuscar Chalkboard style: strokes that write themselves in order along their
// centre line, grainy chalk, quick rub-outs that leave a faint haze. Only regions that change are redrawn.
import { FONTS } from './hershey.js';

export const W = 1920, H = 1080;
export const COL = { w: '#eceae0', o: '#f1943a', y: '#e8dc8c', k: '#182822' };
let GLYPHS = FONTS.futural, FAM = 'chalk', THEME = null;
// a style theme: colours (ink, accent, second hand, ground), rendering family and single-stroke font
export function setTheme(t) { THEME = t; Object.assign(COL, { w: t.ink, o: t.acc, y: t.sec, k: t.ground }); FAM = t.family; GLYPHS = FONTS[t.font] || FONTS.futural; }
export const ORDER = ['w', 'k', 'y', 'o'];

// ── deterministic noise
export function rng(seed) { let a = seed >>> 0 || 1; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function resample(p, step) {
  if (p.length < 2) return p.slice();
  const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const tot = L[L.length - 1], n = Math.max(2, Math.floor(tot / step) + 1), out = []; let j = 0;
  for (let k = 0; k < n; k++) {
    const s = tot * k / (n - 1); while (j < L.length - 2 && L[j + 1] < s) j++;
    const f = L[j + 1] > L[j] ? (s - L[j]) / (L[j + 1] - L[j]) : 0;
    out.push([p[j][0] + (p[j + 1][0] - p[j][0]) * f, p[j][1] + (p[j + 1][1] - p[j][1]) * f]);
  }
  return out;
}
function jitter(p, amp, r) {
  if (p.length < 2 || !amp) return p;
  const ph = [r() * 6.28, r() * 6.28], fr = .004 + r() * .005, ox = (r() - .5) * amp * .8, oy = (r() - .5) * amp * .8; let L = 0;
  return p.map((q, i) => { if (i) L += Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]); return [q[0] + amp * Math.sin(L * fr + ph[0]) + ox, q[1] + amp * Math.sin(L * fr * 1.3 + ph[1]) + oy]; });
}

export class Mark {
  constructor(pts, w, col, t0, dur, te, kind) {
    const n = pts.length, p = new Float32Array(n * 2), L = new Float32Array(n);
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < n; i++) {
      const x = pts[i][0], y = pts[i][1]; p[2 * i] = x; p[2 * i + 1] = y;
      if (i) L[i] = L[i - 1] + Math.hypot(x - p[2 * i - 2], y - p[2 * i - 1]);
      if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y;
    }
    this.p = p; this.L = L; this.n = n; this.tot = Math.max(L[n - 1], .5); this.w = w; this.col = col; this.kind = kind;
    this.t0 = t0; this.dur = Math.max(dur, 1e-3); this.te = te == null ? 1e9 : te; this.t1 = this.t0 + this.dur; this.tz = this.te + .22;
    const pad = w * .9 + 3; this.bb = [Math.floor(x0 - pad), Math.floor(y0 - pad), Math.ceil(x1 + pad), Math.ceil(y1 + pad)];
  }
}

// A writer is one stream of writing; a transform places a panel (offset + scale) on the board.
export class Writer {
  constructor(marks, t, tf, seed) { this.M = marks; this.t = t; this.tf = tf || { x: 0, y: 0, s: 1, ox: 0, oy: 0 }; this.r = rng(seed || ((t * 1000) | 0) + marks.length * 7919); }
  P(x, y) { const f = this.tf; return [f.x + (x - f.ox) * f.s, f.y + (y - f.oy) * f.s]; }
  add(pts, w, col, per, te, kind = 'line', air = .25, jit = 1.2) {
    const f = this.tf, P = pts.map(([x, y]) => this.P(x, y));
    const q = resample(jitter(resample(P, 6), jit * f.s, this.r), 2.5);
    this.M.push(new Mark(q, w * f.s, col, this.t, per, te, kind)); this.t += per * (1 + air); return this;
  }
  note(x, y, r, col, t0, te) { const [X, Y] = this.P(x, y); this.M.push(new Mark([[X, Y]], r * 2 * this.tf.s, col, t0, .03, te, 'note')); }
}

export function textWidth(txt, cap) { let x = 0; for (const c of txt.replace(/[–—·•]/g, '-')) x += (GLYPHS[c] || GLYPHS['?'])[0]; return x * cap / 21; }
export function text(wr, txt, x, y, cap, col = 'w', per, te, align = 'l', w) {
  w = w || Math.max(4.2, cap < 60 ? cap * .14 : cap * .085); per = per || (cap >= 100 ? .08 : .035);
  const k = cap / 21; let cx = x - (align === 'c' ? textWidth(txt, cap) / 2 : align === 'r' ? textWidth(txt, cap) : 0);
  for (const c of txt.replace(/[–—·•]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"')) {
    const g = GLYPHS[c] || GLYPHS['?'];
    for (const st of g[1]) {
      let pts = st.map(([a, b]) => [cx + a * k, y + (b - 9) * k - (cx + a * k - x) * .02]);
      if (pts.length === 1) pts = [pts[0], [pts[0][0] + .5, pts[0][1] + .5]];
      wr.add(pts, w, col, per, te, 'line', .25, cap * .012);
    }
    cx += g[0] * k;
  }
}
export const line = (wr, a, b, w = 4.2, col = 'w', per = .05, te, jit = 1.4) => wr.add([a, b], w, col, per, te, 'line', .25, jit);
export const rect = (wr, x0, y0, x1, y1, per = .16, te) => wr.add([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0 + 2]], 4.2, 'w', per, te, 'line', .25, 1.2);
export function dot(wr, cx, cy, r, col, per = .08, te) {
  const pts = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * 6.28 * 2.4, rr = r * (1 - i / 60) * .78 + 1; pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
  wr.add(pts, r * .62, col, per, te, 'dot', .15, .3);
}
export function square(wr, cx, cy, r, col, per = .08, te) {
  const pts = [], n = 9; for (let i = 0; i <= n; i++) { const y = cy - r * .8 + i * 1.6 * r / n; pts.push(...(i % 2 ? [[cx + r * .8, y], [cx - r * .8, y]] : [[cx - r * .8, y], [cx + r * .8, y]])); }
  wr.add(pts, r * .5, col, per, te, 'dot', .15, .3);
}
export function ring(wr, cx, cy, r, col = 'o', per = .09, te, w = 4.6) {
  const a0 = wr.r() * 6.28, pts = []; for (let i = 0; i <= 40; i++) { const a = a0 - i / 40 * 6.28 * 1.08; pts.push([cx + r * Math.cos(a), cy + r * .96 * Math.sin(a)]); }
  wr.add(pts, w, col, per, te, 'line', .1, .8);
}
export function cross(wr, cx, cy, r, col = 'w', per = .04, te) { line(wr, [cx - r, cy - r], [cx + r, cy + r], 3.8, col, per, te, .4); line(wr, [cx + r, cy - r], [cx - r, cy + r], 3.8, col, per, te, .4); }
export function hatch(wr, x0, y0, x1, y1, per = .07, te) {
  const pts = [], n = Math.max(2, Math.floor((x1 - x0) / 5));
  for (let i = 0; i <= n; i++) { const x = x0 + 3 + i * (x1 - x0 - 6) / n; pts.push(...(i % 2 ? [[x, y1 - 3], [x, y0 + 3]] : [[x, y0 + 3], [x, y1 - 3]])); }
  wr.add(pts, 6.5, 'w', per, te, 'fill', .1, .2);
}

// ── board (slate, wood frame, tray with chalk, wall)
function chalkBoard() {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const r = rng(3), img = g.createImageData(W, H), d = img.data;
  const low = []; for (let i = 0; i < 17 * 10; i++) low.push(r());
  const sm = (x, y) => { const gx = x / W * 16, gy = y / H * 9, ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy, a = low[iy * 17 + ix], b = low[iy * 17 + ix + 1], cc = low[(iy + 1) * 17 + ix], dd = low[(iy + 1) * 17 + ix + 1]; return (a * (1 - fx) + b * fx) * (1 - fy) + (cc * (1 - fx) + dd * fx) * fy; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4, vig = 1 - .22 * (((x - 820) / 1300) ** 2 + ((y - 470) / 900) ** 2), s = (sm(x, y) - .5) * 7 + (r() - .5) * 8;
    d[i] = 26 * vig + s * .8; d[i + 1] = 44 * vig + s; d[i + 2] = 37 * vig + s * .9; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const wood = (x, y, w, h, lit) => { g.fillStyle = `rgb(${112 * lit},${74 * lit},${44 * lit})`; g.fillRect(x, y, w, h); g.globalAlpha = .18; for (let k = 0; k < h; k += 2) { g.fillStyle = r() > .5 ? '#2a1808' : '#c08a58'; g.fillRect(x, y + k, w, 1); } g.globalAlpha = 1; };
  const wall = g.createLinearGradient(1812, 0, W, 0); wall.addColorStop(0, '#cec8bc'); wall.addColorStop(1, '#b9b3a8');
  g.fillStyle = wall; g.fillRect(1812, 0, 108, H); g.fillStyle = '#a19c92'; g.fillRect(0, 1046, W, 34);
  wood(0, 0, 1812, 22, 1); wood(1786, 0, 26, 1000, .85); wood(0, 992, 1830, 36, 1.05); wood(0, 1028, 1840, 18, .8);
  g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, 22, 1786, 8); g.fillRect(1778, 22, 8, 970); g.fillRect(0, 992, 1830, 4);
  [[1290, 46, '#eeece4'], [1360, 30, '#f0963c'], [1410, 36, '#e8dc8c']].forEach(([x, l, col]) => { g.fillStyle = col; g.fillRect(x, 1006, l, 12); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, 1018, l, 3); });
  return c;
}
function chalkGrain() {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const s = document.createElement('canvas'); s.width = 512; s.height = 512; const sg = s.getContext('2d'), img = sg.createImageData(512, 512), r = rng(11);
  for (let i = 0; i < 512 * 512; i++) { const v = r(); img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = 255; img.data[i * 4 + 3] = Math.min(255, Math.max(0, (v ** .7) * 330 - 20)); }
  sg.putImageData(img, 0, 0);
  g.filter = 'blur(.6px)'; g.fillStyle = g.createPattern(s, 'repeat'); g.fillRect(0, 0, W, H); g.filter = 'none';
  return c;
}


// other style families: a ground with its own texture, and a stroke texture
export function makeBoard() {
  if (FAM === 'chalk') return chalkBoard();
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), r = rng(5), t = THEME;
  g.fillStyle = t.bg; g.fillRect(0, 0, W, H);
  const dark = lumOf(t.bg) < .45, tint = (a) => dark ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`;
  if (FAM === 'neon') { const gr = g.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, W * .7); gr.addColorStop(0, 'rgba(255,255,255,.05)'); gr.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.strokeStyle = tint(.035); g.lineWidth = 1; for (let x = 0; x < W; x += 48) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 48) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } }
  else if (FAM === 'pixel') { g.fillStyle = 'rgba(0,0,0,.16)'; for (let y = 0; y < H; y += 4) g.fillRect(0, y, W, 2); }
  else if (FAM === 'ink' && /blue/i.test(t.name || '') || (FAM === 'ink' && dark)) { g.strokeStyle = tint(.08); g.lineWidth = 1; for (let x = 0; x < W; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } }
  else {
    const img = g.getImageData(0, 0, W, H), d = img.data, amt = FAM === 'paint' ? 14 : FAM === 'print' ? 12 : FAM === 'flat' ? 4 : 7;
    for (let i = 0; i < d.length; i += 4) { const v = (r() - .5) * amt; d[i] += v; d[i + 1] += v; d[i + 2] += v; }
    g.putImageData(img, 0, 0);
    if (FAM === 'print') { g.fillStyle = tint(.045); for (let y = 0; y < H; y += 9) for (let x = (y / 9 % 2) * 4.5; x < W; x += 9) { g.beginPath(); g.arc(x, y, 1.4, 0, 6.29); g.fill(); } }
    if (FAM === 'paint') for (let k = 0; k < 40; k++) { g.fillStyle = tint(.025); g.beginPath(); g.arc(r() * W, r() * H, 60 + r() * 220, 0, 6.29); g.fill(); }
  }
  const v = g.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, W * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${dark ? .35 : .12})`); g.fillStyle = v; g.fillRect(0, 0, W, H);
  return c;
}
export function makeGrain() {
  if (FAM === 'chalk') return chalkGrain();
  if (!['paint', 'print', 'ink'].includes(FAM)) return null;           // clean strokes: no texture pass
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const s = document.createElement('canvas'); s.width = 256; s.height = 256; const sg = s.getContext('2d'), img = sg.createImageData(256, 256), r = rng(9);
  for (let i = 0; i < 256 * 256; i++) { const v = r(); img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = 255; img.data[i * 4 + 3] = FAM === 'paint' ? 150 + v * 105 : 205 + v * 50; }
  sg.putImageData(img, 0, 0); g.filter = FAM === 'paint' ? 'blur(3px)' : 'blur(.5px)'; g.fillStyle = g.createPattern(s, 'repeat'); g.fillRect(0, 0, W, H); g.filter = 'none';
  return c;
}
function lumOf(hex) { const n = parseInt(hex.slice(1), 16); return (.2126 * (n >> 16 & 255) + .7152 * (n >> 8 & 255) + .0722 * (n & 255)) / 255; }

// ── renderer: dirty regions only, over the strokes alive at time t (sorted sweep, so long songs stay fast)
const HAZE = 3;                     // seconds a rubbed-out mark leaves its faint haze
export class Renderer {
  constructor(canvas, marks, board, grain, scale = 1) {
    this.c = canvas; this.g = canvas.getContext('2d'); this.board = board; this.grain = grain; this.s = scale;
    canvas.width = Math.round(W * scale); canvas.height = Math.round(H * scale);
    this.tmp = document.createElement('canvas'); this.tmp.width = canvas.width; this.tmp.height = canvas.height; this.tg = this.tmp.getContext('2d');
    this.setMarks(marks);
  }
  setMarks(m) { this.M = m.slice().sort((a, b) => a.t0 - b.t0); this.alive = []; this.p = 0; this.tAlive = -1; }
  life(m) { return m.kind === 'note' ? m.tz : m.tz + HAZE; }
  advance(t) {
    if (t < this.tAlive) { this.alive = []; this.p = 0; }
    while (this.p < this.M.length && this.M[this.p].t0 <= t) { const m = this.M[this.p++]; if (this.life(m) >= t) this.alive.push(m); }
    this.alive = this.alive.filter(m => this.life(m) >= t - .05); this.tAlive = t;
  }
  strokeMark(g, m, t) {
    let a = 1;
    if (t >= m.te) { const p = Math.min(1, (t - m.te) / .22); a = (1 - p) ** 1.6; if (a <= 0) return; }
    g.globalAlpha = a; const P = m.p;
    if (m.kind === 'note') { const k = Math.min(1, (t - m.t0) / .03); g.beginPath(); g.arc(P[0], P[1], m.w * .5 * (.6 + .4 * k), 0, 6.29); g.fill(); return; }
    const prog = (t - m.t0) / m.dur, Lc = prog >= 1 ? 1e9 : prog * m.tot;
    g.lineWidth = m.w; g.beginPath(); g.moveTo(P[0], P[1]);
    for (let i = 1; i < m.n; i++) {
      if (m.L[i] > Lc) { const f = (Lc - m.L[i - 1]) / (m.L[i] - m.L[i - 1]); g.lineTo(P[2 * i - 2] + (P[2 * i] - P[2 * i - 2]) * f, P[2 * i - 1] + (P[2 * i + 1] - P[2 * i - 1]) * f); break; }
      g.lineTo(P[2 * i], P[2 * i + 1]);
    }
    if (m.n === 1) g.lineTo(P[0] + .1, P[1]);
    g.stroke();
    if (m.kind === 'line' && Lc > m.w) { g.beginPath(); g.arc(P[0], P[1], m.w * .62, 0, 6.29); g.fill(); }
  }
  region(t, x0, y0, x1, y1) {
    const g = this.g, tg = this.tg, w = x1 - x0, h = y1 - y0; if (w <= 0 || h <= 0) return;
    const k = this.s; g.save(); g.setTransform(k, 0, 0, k, 0, 0); tg.setTransform(k, 0, 0, k, 0, 0);
    g.beginPath(); g.rect(x0, y0, w, h); g.clip(); g.drawImage(this.board, x0, y0, w, h, x0, y0, w, h);
    g.lineCap = tg.lineCap = FAM === 'pixel' ? 'square' : 'round'; g.lineJoin = tg.lineJoin = FAM === 'pixel' ? 'miter' : 'round';
    const sel = []; for (const m of this.alive) { const b = m.bb; if (m.t0 <= t && b[0] < x1 && b[2] > x0 && b[1] < y1 && b[3] > y0) sel.push(m); }
    g.strokeStyle = COL.w;
    for (const m of sel) if (FAM === 'chalk' && t >= m.te && m.kind !== 'note') {
      const p = Math.min(1, (t - m.te) / .22); if (t > this.life(m)) continue;
      g.globalAlpha = (m.w > 10 ? .03 : .05) * p; g.lineWidth = m.w * 1.8; g.beginPath(); g.moveTo(m.p[0], m.p[1]); for (let i = 1; i < m.n; i++) g.lineTo(m.p[2 * i], m.p[2 * i + 1]); g.stroke();
    }
    g.globalAlpha = 1;
    for (const col of ORDER) {
      const mine = sel.filter(m => m.col === col && t < m.tz); if (!mine.length) continue;
      tg.save(); tg.beginPath(); tg.rect(x0, y0, w, h); tg.clip(); tg.clearRect(x0, y0, w, h);
      tg.strokeStyle = tg.fillStyle = COL[col];
      if (FAM === 'neon') { tg.shadowColor = COL[col]; tg.shadowBlur = 14; }
      for (const m of mine) this.strokeMark(tg, m, t);
      tg.shadowBlur = 0; tg.globalAlpha = 1;
      if (this.grain) { tg.globalCompositeOperation = 'destination-in'; tg.drawImage(this.grain, x0, y0, w, h, x0, y0, w, h); }
      tg.globalCompositeOperation = 'source-over'; tg.restore();
      g.drawImage(this.tmp, x0 * k, y0 * k, w * k, h * k, x0, y0, w, h);
    }
    g.restore();
  }
  full(t) { this.advance(t); this.region(t, 0, 0, W, H); }
  frame(t, tp) {
    if (tp == null || t < tp || t - tp > .5) return this.full(t);
    const before = this.alive.slice(); this.advance(t);
    const boxes = [];
    for (const m of before.concat(this.alive)) {
      const L = this.life(m);
      if ((m.t0 <= t && m.t1 >= tp) || (m.te <= t && m.tz >= tp) || (L >= tp && L <= t + .001)) boxes.push(m.bb.slice());
    }
    if (!boxes.length) return;
    // merge until no two boxes are close: fewer, larger redraws are much cheaper than many small ones
    let list = boxes, changed = true;
    while (changed) {
      changed = false; list.sort((a, b) => a[0] - b[0]); const out = [];
      for (const b of list) {
        const mb = out.find(q => b[0] < q[2] + 40 && b[2] > q[0] - 40 && b[1] < q[3] + 40 && b[3] > q[1] - 40);
        if (mb) { mb[0] = Math.min(mb[0], b[0]); mb[1] = Math.min(mb[1], b[1]); mb[2] = Math.max(mb[2], b[2]); mb[3] = Math.max(mb[3], b[3]); changed = true; } else out.push(b);
      }
      list = out;
    }
    for (const b of list) this.region(t, Math.max(0, b[0] - 2), Math.max(0, b[1] - 2), Math.min(W, b[2] + 2), Math.min(H, b[3] + 2));
  }
}
