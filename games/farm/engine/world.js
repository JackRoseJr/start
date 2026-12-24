'use strict';
/* Rooms are built from a line of pads such as "7x7 N5x6+1 E6x6~2": direction, width x depth,
   height change, gap, and how the gap is crossed (m moving platform, s stones, b bridge, g geyser). */
const UH = .6;
const TH = {
  village: { top: '#79b04c', path: '#dcb47a', side: '#b98a5a', sur: 'land', sky: '#8fd0d8', liq: ['#3f9fae', '#8fe0e0', 0], back: ['tree', 'tree', 'bush'], small: ['flower', 'grass', 'grass', 'bush'], song: 'town' },
  hedge: { top: '#66a444', path: '#d6ae6c', side: '#a87a4c', sur: 'land', sky: '#7cc4c0', liq: ['#3f8f9f', '#7fd0d8', 0], back: ['tree', 'tree', 'pine', 'bush'], small: ['flower', 'grass', 'grass', 'rock'], dens: .42, song: 'road' },
  city: { top: '#6fa652', path: '#c2b5a8', side: '#9d8f88', sur: 'land', sky: '#8fc8dc', liq: ['#3a7fa8', '#8fd0e8', 0], back: ['tree', 'bush', 'lantern'], small: ['flower', 'flower', 'grass'], pw: 2.4, song: 'town' },
  dusk: { top: '#54806a', path: '#a59aa8', side: '#6d5f70', sur: 'land', sky: '#3b3f66', liq: ['#2a3f68', '#5a78a8', 0], back: ['tree', 'bush', 'lantern'], small: ['grass', 'flower'], pw: 2.4, amb: ['#8f9ad8', '#4a3a58', .62], sun: ['#ffb890', .36], song: 'cave' },
  slip: { top: '#79a340', path: '#c99a62', side: '#8f6440', sur: 'land', sky: '#c9d8a0', liq: ['#4f8f7a', '#9fd8b0', 0], back: ['pine', 'crag', 'tree'], small: ['rock', 'grass', 'grass'], dens: .4, song: 'road' },
  keep: { top: '#8a8a98', path: '#9d9aa8', side: '#5b5a68', sur: 'room', wall: '#77788a', wallb: '#5d5c70', sky: '#17131f', liq: ['#2a1420', '#5a2030', 3], chk: ['#93929f', '#82818f'], hang: ['banner', 'window', 'torch'], small: ['statue', 'pillar'], amb: ['#cfc4e8', '#54405a', .66], sun: ['#ffd9a8', .42], song: 'keep' },
  drains: { top: '#4f8078', path: '#5f9488', side: '#335a58', sur: 'room', wall: '#4a7672', wallb: '#37605e', sky: '#0b1c1f', liq: ['#1f6f6a', '#4fc0a0', 0], chk: ['#5a8c82', '#4e7e76'], small: ['pipe', 'barrel'], hang: ['pipeh'], amb: ['#b8ecdc', '#3a5c5a', .72], sun: ['#d8ffe8', .36], dark: .5, song: 'cave' },
  falls: { top: '#a98d9c', path: '#c9a8a8', side: '#7a5f74', sur: 'land', sky: '#6fa8d0', liq: ['#4a8fd0', '#cfeaff', 0], back: ['crag', 'rock', 'pine'], small: ['rock', 'grass'], song: 'sea' },
  hive: { top: '#f0c04e', path: '#ffd97a', side: '#c98a2c', sur: 'land', sky: '#ffe6a8', liq: ['#e8a030', '#ffd060', 1.4], back: ['honey', 'honey', 'bush'], small: ['flower', 'flower', 'honey'], song: 'hive' },
  bramble: { top: '#6f9a5a', path: '#c9a878', side: '#7a5f48', sur: 'land', sky: '#b0b8d8', liq: ['#5a7f9a', '#9ac0d0', 0], back: ['bramble', 'bramble', 'pine'], small: ['bramble', 'flower', 'grass'], dens: .5, song: 'road' },
  thistle: { top: '#9a9a5a', path: '#c9a3a0', side: '#7a5a5e', sur: 'land', sky: '#8a7fa8', liq: ['#5a5f8f', '#8f98c8', 0], back: ['autumn', 'autumn', 'bush'], small: ['bushA', 'grass', 'flower'], pw: 2, amb: ['#e0d0f0', '#6a5068', .66], sun: ['#ffd0a0', .42], song: 'town' },
  wood: { top: '#3f6b52', path: '#7a6450', side: '#43392f', sur: 'land', sky: '#17302f', liq: ['#173f44', '#2f7070', 0], back: ['dark', 'dark', 'dark'], small: ['shroom', 'glow', 'grass', 'shroom'], dens: .5, amb: ['#b0e0cc', '#3f524a', .72], sun: ['#e8ffd0', .4], dark: .3, song: 'wood' },
  tube: { top: '#c9a04a', path: '#e0bc6a', side: '#8a6a2c', sur: 'void', sky: '#23353c', liq: ['#1b2a30', '#2f4a52', 3], chk: ['#b08d55', '#9f7d48'], small: ['gear', 'letter', 'pipe'], amb: ['#ffe8c0', '#4a4a50', .66], sun: ['#fff0d0', .4], song: 'race' },
  isle: { top: '#7cbb54', path: '#f3dfa6', side: '#d9b878', sur: 'land', low: 1, sky: '#7fdce0', liq: ['#2fb0c0', '#a8f3ee', 0], back: ['palm', 'palm', 'bush'], small: ['shell', 'flower', 'grass'], song: 'race' },
  kiln: { top: '#b8a58a', path: '#dcb888', side: '#8a6a50', sur: 'land', sky: '#e8b890', liq: ['#8a5a44', '#c98a60', 3], back: ['crag', 'crag', 'crate'], small: ['rock', 'crate', 'grass'], pw: 2.2, song: 'town' },
  mine: { top: '#7a6658', path: '#988470', side: '#4a3a36', sur: 'room', wall: '#6a564c', wallb: '#54392a', sky: '#170f0d', liq: ['#2a1a14', '#4a2f20', 3], small: ['crate', 'barrel', 'crystal', 'rock'], hang: ['torch'], amb: ['#ffd9b0', '#5a3c48', .66], sun: ['#ffd9a0', .36], dark: .7, song: 'cave' },
  pass: { top: '#88a54e', path: '#dcc8a8', side: '#a88f78', sur: 'land', sky: '#8fc0e8', liq: ['#5a90b0', '#a8d8e8', 0], back: ['crag', 'crag', 'pine'], small: ['rock', 'grass', 'flower'], song: 'road' },
  play: { top: '#a87444', path: '#b9824e', side: '#5b3a28', sur: 'room', wall: '#8c3f4e', wallb: '#5b2a3a', sky: '#1a0f18', liq: ['#2a1420', '#4a2030', 3], chk: ['#8f6240', '#815636'], small: ['scenery', 'crate', 'seats'], hang: ['banner', 'portrait0', 'torch'], amb: ['#ffd9c0', '#54384a', .66], sun: ['#ffe0a8', .42], song: 'play' },
  roof: { top: '#a87444', path: '#b9824e', side: '#5b3a28', sur: 'void', sky: '#3f4a86', liq: ['#4a5596', '#8a90d0', 2], chk: ['#8a6a58', '#7c5e4e'], small: ['crate'], amb: ['#c0c8ff', '#5a4a68', .66], sun: ['#ffd9b0', .4], song: 'play' },
  hill: { top: '#e9c47e', path: '#f3d9a0', side: '#c98f5a', sur: 'land', sky: '#8fd8e8', liq: ['#3fa0b8', '#a0e8e8', 0], back: ['crag', 'palm'], small: ['cactus', 'rock', 'grass'], song: 'race' },
  opera: { top: '#a83a4a', path: '#c94f5a', side: '#5b1f2c', sur: 'room', wall: '#e0c9a0', wallb: '#8c2f3e', sky: '#1f0f18', liq: ['#2a1018', '#54202c', 3], chk: ['#e6dccb', '#c9b9a8'], small: ['pillar', 'seats'], hang: ['window', 'banner'], amb: ['#fff0dc', '#6a3a4a', .7], sun: ['#ffe8b8', .4], song: 'opera' },
  field: { top: '#7f96d0', path: '#dfe8ff', side: '#4a5a98', sur: 'land', sky: '#1a2450', liq: ['#2a3a78', '#6a80c8', 2], back: ['crystal', 'pine', 'star'], small: ['letter', 'star', 'letter', 'crystal'], dens: .36, amb: ['#c0d0ff', '#4a4a80', .72], sun: ['#ffffff', .3], song: 'field' },
  cockle: { top: '#84ba66', path: '#f0dcae', side: '#c9a070', sur: 'land', low: 1, sky: '#a8e0e8', liq: ['#2f90b0', '#a0e8f0', 0], back: ['palm', 'bush', 'fence'], small: ['shell', 'flower', 'grass', 'barrel'], pw: 2.3, song: 'sea' },
  cave: { top: '#5a7f98', path: '#7fa0ac', side: '#33506a', sur: 'room', wall: '#4a6a88', wallb: '#35506c', sky: '#0b1826', liq: ['#1a5a80', '#50b8d0', 0], small: ['rock', 'coral', 'crystal'], amb: ['#a8d8f0', '#2f4060', .6], sun: ['#d0f0ff', .32], dark: .4, song: 'sea' },
  wreck: { top: '#7a5a48', path: '#8f6a50', side: '#3f2c28', sur: 'room', wall: '#6b4a3c', wallb: '#4a322c', sky: '#0c1418', liq: ['#123a44', '#2a7078', 0], chk: ['#8a6650', '#7a5844'], small: ['barrel', 'crate', 'coral', 'weed'], hang: ['porthole', 'torch'], amb: ['#b8e0e0', '#4a3c4c', .72], sun: ['#ffd9a0', .4], dark: .5, song: 'cave' },
  cliff: { top: '#94ae60', path: '#e3cba4', side: '#b08f74', sur: 'land', low: 1, sky: '#9cd8e8', liq: ['#2f88b0', '#90d8e8', 0], back: ['crag', 'palm'], small: ['rock', 'grass', 'shell'], song: 'road' },
  dune: { top: '#efc987', path: '#f7dfae', side: '#cc9360', sur: 'land', sky: '#ffd9a0', liq: ['#e0a860', '#ffe0a0', 3], back: ['crag', 'cactus', 'crag'], small: ['cactus', 'bone', 'rock'], dens: .26, song: 'temple' },
  temple: { top: '#c99a48', path: '#d9ae54', side: '#7a5424', sur: 'room', wall: '#b9883c', wallb: '#8a6028', sky: '#1f140a', liq: ['#3a2410', '#6a4418', 3], chk: ['#c7a468', '#b5925a'], small: ['pillar', 'urnp', 'statue'], hang: ['torch'], amb: ['#ffe0a0', '#5a4028', .62], sun: ['#ffe8b0', .36], dark: .4, song: 'temple' },
  oddment: { top: '#6a9a58', path: '#b09a6a', side: '#5a4634', sur: 'land', sky: '#2f2a48', liq: ['#3a3460', '#6a5fa0', 2], back: ['crag', 'glow', 'shroom', 'dark'], small: ['shroom', 'glow', 'grass'], pw: 2.3, amb: ['#d8c8f8', '#4a3f58', .68], sun: ['#ffe0b0', .36], song: 'odd' },
  topiary: { top: '#5f9c4a', path: '#f0d0b8', side: '#a86f4a', sur: 'land', sky: '#ffc8a8', liq: ['#7fb0a0', '#c0e8d0', 0], back: ['topi', 'topi', 'bush'], small: ['flower', 'topi', 'flower'], dens: .4, song: 'odd' },
  lamp: { top: '#f3edfb', path: '#ffffff', side: '#c9b8e0', sur: 'void', sky: '#8fc0f0', liq: ['#a8d0f8', '#ffffff', 2], chk: ['#f8f2ff', '#e2d6f2'], small: ['cloud', 'lantern', 'cloud'], amb: ['#ffffff', '#b8a0d0', .74], sun: ['#fff0d8', .32], song: 'lamp' },
  palace: { top: '#4a9a98', path: '#f0c070', side: '#2f5f68', sur: 'room', wall: '#c98098', wallb: '#8c4a6a', sky: '#5f88c0', liq: ['#8fb8e8', '#ffffff', 2], chk: ['#dff0ec', '#bcdcd8'], small: ['lantern', 'pillar'], hang: ['window', 'banner'], amb: ['#fff0f8', '#6a5080', .7], sun: ['#ffe8c0', .4], song: 'lamp' },
  volcano: { top: '#5a3f42', path: '#7a5450', side: '#33201f', sur: 'land', sky: '#2a0f12', liq: ['#d8381a', '#ffc23a', 1], back: ['basalt', 'basalt', 'cragD'], small: ['ember', 'ember', 'rockD', 'rockD', 'basalt'], dens: .4, amb: ['#ffc0a0', '#8a3a2a', .78], sun: ['#ffd0a0', .42], song: 'fire' },
  void: { top: '#f3e9df', path: '#fff8f0', side: '#b9a8b8', sur: 'void', sky: '#1b1a30', liq: ['#1f1e38', '#4a4878', 4], chk: ['#fbf1e8', '#ecdfd6'], small: ['paper', 'letter', 'books'], amb: ['#e8e0ff', '#5a5080', .72], sun: ['#ffffff', .3], song: 'void' },
  count: { top: '#7f8f9a', path: '#9aa8b0', side: '#3f4a56', sur: 'void', sky: '#141a22', liq: ['#1a222c', '#3f2a34', 4], chk: ['#93a2ac', '#82919c'], small: ['paper', 'gear', 'pipe'], amb: ['#e0e8f0', '#4a4a5a', .66], sun: ['#ffe0b8', .42], song: 'count' },
  inside: { top: '#b9824e', path: '#c9935c', side: '#5b3a28', sur: 'room', wall: '#f0d9b8', wallb: '#a8744c', sky: '#1a1418', liq: ['#1f171c', '#2f242a', 3], chk: ['#a07048', '#92643e'], small: ['books', 'sack'], hang: ['window', 'shelf'], amb: ['#fff0dc', '#6a5058', .74], sun: ['#ffe8c0', .36], song: 'town' }
};
const FACELIT = { sky: '#cfe4ea', amb: ['#ffffff', '#9a8a98', .7], sun: ['#fff0d0', .5], top: '#a8b890' }; // portraits keep a plain studio light
for (const k in LOOKS) Object.assign(TH[k], { ...LOOKS[k], ...TH[k] });
for (const k in MOOD) Object.assign(TH[k], HOURS[MOOD[k][0]], MOOD[k][1] || {});
PROP.porthole = () => [['c', '#c9a04a', 0, 0, .02, .8, .1, .8, 1.57], ['c', '#7fe0c8', 0, 0, .05, .6, .1, .6, 1.57]]; PROP.urnp = () => MODELS.urn({}).filter(Array.isArray);

/* ---------- terrain ---------- */
function parsePads(str) {
  const P = [];
  for (const tok of str.trim().split(/\s+/)) {
    const m0 = tok.match(/^(?:(\d+)>)?([NSEW]?)(\d+)x(\d+)((?:[+-]\d+|~\d+[msbg]?|@-?\d+)*)$/); if (!m0) throw Error('Bad pad ' + tok);
    const opt = re => (m0[5].match(re) || [])[1], m = [0, m0[1], m0[2], m0[3], m0[4], opt(/([+-]\d+)/), opt(/~(\d+)/), opt(/~\d+([msbg])/), opt(/@(-?\d+)/)];
    const p = m[1] != null ? P[+m[1]] : P[P.length - 1], q = { w: +m[3], d: +m[4], dir: m[2], gap: +(m[6] || 0), con: m[7], h: (p ? p.h : 0) + +(m[5] || 0), from: p ? P.indexOf(p) : -1 }, o = +(m[8] || 0);
    if (!p) { q.x = -(q.w >> 1); q.z = -(q.d >> 1); }
    else if (q.dir === 'N' || q.dir === 'S') { q.x = p.x + ((p.w - q.w) >> 1) + o; q.z = q.dir === 'N' ? p.z - q.gap - q.d : p.z + p.d + q.gap; }
    else { q.z = p.z + ((p.d - q.d) >> 1) + o; q.x = q.dir === 'W' ? p.x - q.gap - q.w : p.x + p.w + q.gap; }
    q.cx = q.x + q.w / 2; q.cz = q.z + q.d / 2; P.push(q);
  }
  return P;
}
function gridOf(P, th, seed) {
  const M = th.sur === 'land' ? 9 : th.liq[2] === 0 ? 5 : 2; let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
  for (const p of P) { x0 = Math.min(x0, p.x); z0 = Math.min(z0, p.z); x1 = Math.max(x1, p.x + p.w); z1 = Math.max(z1, p.z + p.d); }
  const g = { ox: x0 - M, oz: z0 - M, w: x1 - x0 + 2 * M, d: z1 - z0 + 2 * M }; g.H = new Float32Array(g.w * g.d).fill(-99); g.K = new Uint8Array(g.w * g.d); g.links = [];
  g.at = (x, z) => { const i = Math.floor(x) - g.ox, j = Math.floor(z) - g.oz; return i < 0 || j < 0 || i >= g.w || j >= g.d ? -1 : j * g.w + i; };
  const put = (x, z, h, k) => { const i = g.at(x, z); if (i >= 0) { g.H[i] = h; g.K[i] = k; } };
  const gaps = new Set();
  for (const p of P) for (let x = p.x; x < p.x + p.w; x++) for (let z = p.z; z < p.z + p.d; z++) put(x, z, p.h * UH, 1);
  for (const q of P) {
    if (q.from < 0) continue; const p = P[q.from], hor = q.dir === 'E' || q.dir === 'W', s = q.dir === 'E' || q.dir === 'S' ? 1 : -1;
    const lo = hor ? Math.max(p.z, q.z) : Math.max(p.x, q.x), hi = hor ? Math.min(p.z + p.d, q.z + q.d) : Math.min(p.x + p.w, q.x + q.w), mid = Math.floor((lo + hi) / 2);
    const st = hor ? (s > 0 ? p.x + p.w : p.x - 1) : (s > 0 ? p.z + p.d : p.z - 1), lk = { p, q, hor, s, mid, st, gap: q.gap, con: q.con, seg: [] }; g.links.push(lk);
    for (let i = 0; i < q.gap; i++) { const a = st + s * i, h = lerp(p.h, q.h, (i + 1) / (q.gap + 1)) * UH;
      for (let b = lo - 1; b <= hi; b++) gaps.add(hor ? a + ',' + b : b + ',' + a);
      if (q.con === 'b') for (const b of [mid - 1, mid]) hor ? put(a, b, h, 3) : put(b, a, h, 3);
      if (q.con === 's' && i % 2 === 1) for (const b of [mid - 1, mid]) hor ? put(a, b, h, 1) : put(b, a, h, 1);
    }
  }
  if (th.sur === 'land') {
    const src = []; for (let j = 0; j < g.d; j++) for (let i = 0; i < g.w; i++) if (g.K[j * g.w + i] === 1) src.push([i, j]);
    const edge = src.filter(([i, j]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const k = (j + b) * g.w + i + a; return g.K[k] === 0; }));
    for (let j = 0; j < g.d; j++) for (let i = 0; i < g.w; i++) {
      const k = j * g.w + i, wx = i + g.ox, wz = j + g.oz; if (g.K[k] || gaps.has(wx + ',' + wz)) continue;
      let bd = 1e9, b = null; for (const e of edge) { const d = (e[0] - i) ** 2 + (e[1] - j) ** 2; if (d < bd) { bd = d; b = e; } }
      const d = Math.sqrt(bd), base = g.H[b[1] * g.w + b[0]], s = (i - b[0]) + (j - b[1]), n = noise(wx * .45, wz * .45, seed); if (d > 8.4 - n * 1.6) continue;
      let h;
      if (s < 0 || (s === 0 && i < b[0])) h = th.low && d > 2.5 ? -99 : base + UH * (th.low ? (n > .55 ? 1 : 0) + .5 : 1.5 + Math.floor(n * 2.4) + Math.floor(d / 3.2));
      else { h = base - UH * (1 + Math.floor(n * 2) + Math.floor(d / 2.2)); if (th.low && d > 1.8) h = -99; }
      if (h > -90) { g.H[k] = Math.max(h, -3.2); g.K[k] = 2; }
    }
  } else if (th.sur === 'room') {
    const add = []; for (let j = 0; j < g.d; j++) for (let i = 0; i < g.w; i++) { const k = j * g.w + i; if (g.K[k] || gaps.has((i + g.ox) + ',' + (j + g.oz))) continue; const r = i + 1 < g.w ? g.K[k + 1] : 0, d = j + 1 < g.d ? g.K[k + g.w] : 0, c = i + 1 < g.w && j + 1 < g.d ? g.K[k + g.w + 1] : 0; if (r === 1 || d === 1 || c === 1) { const h = Math.max(r === 1 ? g.H[k + 1] : -9, d === 1 ? g.H[k + g.w] : -9, c === 1 ? g.H[k + g.w + 1] : -9); add.push([k, h + 2.5]); } }
    for (const [k, h] of add) { g.H[k] = h; g.K[k] = 4; }
  }
  return g;
}
const Cam = { cam: new T3.OrthographicCamera(-8, 8, 5, -5, .1, 120), x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0, hh: 5, sh: 0, size: 1, W: 1, H: 1, half: 4.9 };
Cam.fit = () => { const a = Cam.W / Cam.H, hh = (a >= 1.05 ? Cam.half : Cam.half * .92 / Math.max(a, .5)) / Opt.zoom * Cam.size; Cam.hh = hh; const c = Cam.cam; c.left = -hh * a; c.right = hh * a; c.top = hh; c.bottom = -hh; c.updateProjectionMatrix(); };
Cam.snap = (x, y, z) => { Cam.x = Cam.tx = x; Cam.y = Cam.ty = y; Cam.z = Cam.tz = z; };
Cam.step = dt => { const k = 1 - Math.exp(-dt * (Mode === 'field' ? Cam.k || 6 : 6)); Cam.x += (Cam.tx - Cam.x) * k; Cam.y += (Cam.ty - Cam.y) * k; Cam.z += (Cam.tz - Cam.z) * k; let a = 0, b = 0; if (Cam.sh > 0) { Cam.sh = Math.max(0, Cam.sh - dt); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) { a = (Math.random() - .5) * Cam.sh * .7; b = (Math.random() - .5) * Cam.sh * .7; } } const c = Cam.cam; c.position.set(Cam.x + 26 + a, Cam.y + 24 + b, Cam.z + 26 - a); c.lookAt(Cam.x + a, Cam.y + b, Cam.z - a); };
const shake = (v = .5) => { Cam.sh = Math.max(Cam.sh, v); };
const V3 = new T3.Vector3();
function toScreen(x, y, z) { V3.set(x, y, z).project(Cam.cam); return [(V3.x * .5 + .5) * Cam.W, (-V3.y * .5 + .5) * Cam.H]; }
const RT = Math.SQRT1_2; // screen right / up on the ground plane
const flat = (u, v) => [u * RT - v * RT, -u * RT - v * RT];

/* ---------- puffs, sparks and floating bits ---------- */
class Bits {
  constructor(scene) { this.scene = scene; this.l = []; }
  puff(x, y, z, c = '#ffffff', n = 7, sp = 2, sh = 's') { if (Bot) return; for (let i = 0; i < n; i++) { const m = new T3.Mesh(SH[sh], Bits.mat(c)); const s = .1 + Math.random() * .16; m.scale.setScalar(s); m.position.set(x, y, z); const a = Math.random() * TAU; this.l.push({ m, s, v: [Math.cos(a) * sp * Math.random(), Math.random() * sp * 1.1, Math.sin(a) * sp * Math.random()], t: 0, d: .45 + Math.random() * .35 }); this.scene.add(m); } }
  step(dt) { for (let i = this.l.length - 1; i >= 0; i--) { const p = this.l[i]; p.t += dt; p.v[1] -= 4 * dt; p.m.position.x += p.v[0] * dt; p.m.position.y += p.v[1] * dt; p.m.position.z += p.v[2] * dt; p.m.rotation.x += dt * 6; p.m.scale.setScalar(p.s * Math.max(0, 1 - p.t / p.d)); if (p.t > p.d) { this.scene.remove(p.m); this.l.splice(i, 1); } } }
  static mat(c) { return Bits.c[c] || (Bits.c[c] = new T3.MeshBasicMaterial({ color: lin(c).multiplyScalar(1.6) })); }
}
Bits.c = {};
const blobMat = new T3.MeshBasicMaterial({ color: 0x120c18, transparent: true, opacity: .26, depthWrite: false }), blobGeo = new T3.CircleGeometry(.32, 18);
const blob = (r = 1) => { const m = new T3.Mesh(blobGeo, blobMat); m.rotation.x = -Math.PI / 2; m.scale.setScalar(r); return m; };

/* ---------- the field ---------- */
const LEAVE = { leave: true };
const SOLID = { house: [1.35, 1.15, 2], hall: [2.35, 1.2, 3], tower: [1.45, 1.45, 4], stall: [.95, .5, 1.6], bed: [.5, .9, .6], desk0: [.85, .4, .85], round: [.55, .55, .7], fountain: [1.3, 1.3, .5], tree: [.3, .3, 3], pillar: [.4, .4, 2.3], statue: [.4, .4, 1.6], bellt: [.95, .2, 2], anchor: [1.6, .8, 8], keepw: [3.6, 1.6, 4], organ: [1.2, .5, 2], shelf: [.55, .3, 1.5], crate: [.38, .38, .72], barrel: [.34, .34, .72], ship: [3, 1.2, 2], books: [.3, .25, .5], gate: [0, 0, 0], bellbig: [.8, .8, 1.8], lantern: [.12, .12, 1.4], fence: [.6, .14, .7], palm: [.2, .2, 2], cartp: [.7, .8, .8], seats: [.45, .35, .6], honey: [.5, .5, .8], rock: [.4, .4, .5], rockD: [.4, .4, .5], sign: [.3, .15, .8] };
const W = { scene: null, ents: [], cols: [], busy: false, on: false, lv: null, ri: 0, t: 0, vars: {}, safe: null, grace: 0 };
W.init = () => { W.scene = stageScene(); W.bits = new Bits(W.scene); W.blob = blob(); W.scene.add(W.blob); };
const isOn = (p, x, z) => x >= p.x && x < p.x + p.w && z >= p.z && z < p.z + p.d;
W.xy = (p, dx = 0, dz = 0) => { const q = W.pads[p < 0 ? W.pads.length + p : p]; return [q.cx + dx, q.h * UH, q.cz + dz]; };
W.cell = (x, z) => { const i = W.g.at(x, z); return i < 0 ? -99 : W.g.K[i] === 2 ? W.g.hAt(x, z) : W.g.H[i]; };
const junk = R => R.traverse(o => { const u = o.userData; if (u.lit) { u.lit.dispose(); u.lit = null; } if (u.own) { o.geometry.dispose(); if (o.material !== MatGrass && o.material !== MatL) o.material.dispose(); } if (u.map) u.map.dispose(); if (u.inst) o.dispose(); if (u.geo) o.geometry.dispose(); if (u.wisp) o.material.dispose(); });
W.build = (lv, ri) => {
  if (W.root) { W.scene.remove(W.root); junk(W.root); } W.fly = 0; W.scene.userData.lampK = 1;
  const room = lv.rooms[ri], th = W.th = { ...TH[room.th], ...(room.look || {}) }, seed = lv.n * 31 + ri * 7 + (room.seed || 0), r = rng(seed * 101 + 5), root = W.root = new T3.Group();
  W.room = room; W.lv = lv; W.ri = ri; W.pads = parsePads(room.pads); const g = W.g = gridOf(W.pads, th, seed); W.ents = []; W.cols = []; W.wires = null;
  const segs = room.paths ? room.paths.map(q => [[q[0], q[1]], [q[2], q[3]]]) : g.links.map(l => [[l.p.cx, l.p.cz], [l.q.cx, l.q.cz]]); if (!segs.length) segs.push([[W.pads[0].cx - 1, W.pads[0].cz], [W.pads[0].cx + 1, W.pads[0].cz]]);
  const liqY = room.liq != null ? room.liq : th.sur === 'land' ? WATER : th.sur === 'room' ? -2.6 : -4; rollLand(g, liqY, seed);
  // plant scenery
  const B = new Planter(seed), put = (n, x, y, z, ry, sc, o) => B.put(n, x, y, z, ry, sc, o);
  const busy = []; const keep = (x, z, d = 1.3) => busy.some(b => Math.hypot(b[0] - x, b[1] - z) < b[2] + d - 1.3);
  const list = room.ents ? room.ents() : [];
  for (const e of list) { const [x, , z] = W.xy(e.p, e.x, e.z); busy.push([x, z, e.t === 'prop' ? 1.9 + ((SOLID[e.name] || [0])[0]) : 1.3]); }
  { const s0 = room.start || [0, 0, 0], [x, , z] = W.xy(s0[0], s0[1] || 0, s0[2] || 0); busy.push([x, z, 1.3]); }
  W.hang = []; const taken = Bot ? [] : W.dress(g, th, room, segs, B, keep, liqY, seed, root); scatter(g, th, r, segs, (n, x, y, z, ry, sc, o) => { if (W.wild0(g, x, z) && taken.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2] + .7)) return; put(n, x, y, z, ry, sc, o); }, keep, W.cols, liqY);
  for (const e of list) if (e.t === 'prop') { const [x, y, z] = W.xy(e.p, e.x, e.z), ry = (e.r || 0) * Math.PI / 2; put(e.name, x, y + (e.y || 0), z, ry, e.s || 1, e.o); const s = SOLID[e.name]; if (s && !e.thin) W.cols.push({ x, z, a: (e.r % 2 ? s[1] : s[0]) * (e.s || 1), b: (e.r % 2 ? s[0] : s[1]) * (e.s || 1), y, h: s[2] }); }
  W.furnish(g, th, room, segs, B, keep, seed); for (const [n, x, y, z, ry, s, o] of W.hang) if (LIVE[n]) { const a = W.stir && W.stir.add(n, x, y, z, ry, s, o || undefined); if (a) { a.x = x; a.z = z; } } else put(n, x, y, z, ry, s, o || undefined);
  const tm = W.land = terrain(g, th, seed, segs, null, { liq: liqY, spots: B.spots }); root.add(tm); B.flush(root); Life.room(root, g, th, list, liqY); W.panel(root, g, th, room.th, seed); W.rail(root, g, room.th);
  W.scene.add(root); W.scene.userData.liq.position.y = liqY; W.scene.userData.look(th); W.scene.userData.wet(tm); W.lamps = [...B.lamps, ...W.hangings(room.th, g)]; Lite.paint(W.scene, root, g, W.lamps, liqY, th.liq[2] === 1);
  for (const l of g.links) { // connectors that need moving parts
    const cx = l.hor ? l.st + (l.s > 0 ? l.gap / 2 : 1 - l.gap / 2) : l.mid, cz = l.hor ? l.mid : l.st + (l.s > 0 ? l.gap / 2 : 1 - l.gap / 2);
    if (l.con === 'm') { const a = l.gap / 2 - 1, dx = l.hor ? a : 0, dz = l.hor ? 0 : a; W.add({ t: 'mover', X: cx, Z: cz, Y: (l.p.h + l.q.h) / 2 * UH, dx, dz, dy: (l.q.h - l.p.h) / 2 * UH * l.s, per: 2.4 + l.gap * .5 }); }
    if (l.con === 'g') { const e = 1.1, x = l.hor ? l.st + .5 - l.s * e : l.mid, z = l.hor ? l.mid : l.st + .5 - l.s * e; W.add({ t: 'spring', X: x, Z: z, Y: l.p.h * UH, up: (l.q.h - l.p.h) * UH }); }
  }
  for (const e of list) if (e.t !== 'prop') W.add({ ...e });
};
W.pace = () => 1;
W.wild0 = (g, x, z) => { const k = g.at(x, z); return k >= 0 && g.K[k] === 2; };
const KIND = {};
W.add = e => { if (e.X == null) { const [x, y, z] = W.xy(e.p, e.x, e.z); e.X = x; e.Z = z; e.Y = y + (e.y || 0); } e.o = null; KIND[e.t].make && KIND[e.t].make(e); if (e.o) { e.o.position.set(e.X, e.Y, e.Z); if (e.face != null) e.o.rotation.y = e.face; W.root.add(e.o); } W.ents.push(e); return e; };
W.drop = e => { e.gone = true; if (e.o) W.root.remove(e.o); W.ents = W.ents.filter(x => x !== e); };
/* whoever is speaking bobs */
W.speaker = who => { if (Mode !== 'field' || !W.pl) return null; const s = Stage.who(who); return s && s.o; };
W.find = id => W.ents.find(e => e.id === id);

/* ---- player ---- */
W.spawn = (at) => {
  const P = W.pl = { x: 0, y: 0, z: 0, vy: 0, face: Math.PI * .75, walk: 0, ground: true, coy: 0, hist: [], o: model(heroModel(D.me)) }; const s = at || W.room.start || [0, 0, 0], [x, y, z] = W.xy(s[0], s[1] || 0, s[2] || 0);
  P.x = x; P.y = y; P.z = z; W.safe = [x, y, z]; W.home = [x, y, z]; W.root.add(P.o); W.tail = []; if (!W.room.solo) for (const id of (D.team || []).filter(i => i !== D.me).slice(0, 2)) { const o = model(heroModel(id)); W.root.add(o); W.tail.push({ o, w: 0, id }); }
  /* the others start in a line behind Posy, wherever there is path to stand on, never on the same spot */
  let run = 0, dir = [0, 0]; if (W.tail.length) for (const [u, v] of [[-1, 0], [-.8, .6], [-.6, .8], [0, 1], [.7, .7], [1, 0], [-.7, -.7], [.7, -.7]]) { const [a, b] = flat(u, v); let d = 0; while (d < 1.7 && Math.abs(W.hold(x + a * (d + .3), z + b * (d + .3)) - y) < .1 && !W.cols.some(c => c.h > .2 && Math.abs(x + a * (d + .1) - c.x) < c.a + .3 && Math.abs(z + b * (d + .1) - c.z) < c.b + .3)) d += .1; if (d > run + .05) { run = d; dir = [a, b]; } if (run >= 1.6) break; }
  for (let i = 0; i < 60; i++) { const d = Math.min(run, i * .062); P.hist.push([x + dir[0] * d, y, z + dir[1] * d, P.face]); } Cam.snap(x, y, z); W.grace = .8;
};
const R = .25, GR = 23, JV = 7.9;
W.wild = (x, z) => { const i = W.g.at(x, z); return i >= 0 && W.g.K[i] === 2; }; // scenery is for looking at
W.blocked = (x, z, y) => { if (W.wild(x, z) && !W.wild(W.pl.x, W.pl.z)) return true; for (const [a, b] of [[R, R], [-R, R], [R, -R], [-R, -R]]) if (W.cell(x + a, z + b) > y + .2) return true; for (const c of W.cols) if (y < c.y + c.h - .12 && y > c.y - 1.2 && Math.abs(x - c.x) < c.a + R * .8 && Math.abs(z - c.z) < c.b + R * .8) return true; return false; };
/* Only paths, bridges, props and lifts hold anyone up. Hills and shores never do, so a missed jump always ends in the water and back on the path. */
W.hold = (x, z) => { const i = W.g.at(x, z); return i < 0 || W.g.K[i] === 2 || W.g.K[i] === 4 ? -99 : W.g.H[i]; };
W.floor = (x, z, y) => { let h = -99, m = null; for (const [a, b] of [[0, 0], [R * .7, R * .7], [-R * .7, R * .7], [R * .7, -R * .7], [-R * .7, -R * .7]]) { const c = W.hold(x + a, z + b); if (c <= y + .22 && c > h) h = c; } for (const c of W.cols) if (Math.abs(x - c.x) < c.a + R * .6 && Math.abs(z - c.z) < c.b + R * .6) { const t = c.y + c.h; if (t <= y + .22 && t > h) h = t; } for (const e of W.ents) if (e.t === 'mover' && Math.abs(x - e.o.position.x) < 1.12 && Math.abs(z - e.o.position.z) < 1.12) { const t = e.o.position.y; if (t <= y + .3 && t > h) { h = t; m = e; } } return [h, m]; };
W.step = dt => {
  const P = W.pl; W.t += dt; if (W.grace > 0) W.grace -= dt; let mx = 0, mz = 0;
  for (const e of [...W.ents]) if (!e.gone && KIND[e.t].step) KIND[e.t].step(e, dt);
  if (W.carry) { P.x += W.carry.mvx || 0; P.z += W.carry.mvz || 0; }
  if (!W.busy) {
    let l = Math.hypot(In.x, In.y); if (l > 1) l = 1; if (l > .12) { const a = Math.atan2(In.y, In.x), [x, z] = flat(Math.cos(a) * l, Math.sin(a) * l); mx = x * 4.7 * W.pace(); mz = z * 4.7 * W.pace(); P.face = Math.atan2(mx, mz); }
    if (In.take('hop') && (P.ground || P.coy > 0)) { P.vy = JV; P.ground = false; P.coy = 0; P.sq = .2; Snd.play('jump'); W.bits.puff(P.x, P.y + .05, P.z, '#ffffff', 3, 1.2); } else if (In.take('b')) Hand.act(); else if (In.take('a')) Hand.use();
  }
  if (mx || mz) { const nx = P.x + mx * dt, nz = P.z + mz * dt; if (!W.blocked(nx, P.z, P.y)) P.x = nx; else if (P.stuck != null) P.stuck++; if (!W.blocked(P.x, nz, P.y)) P.z = nz; }
  const was = P.ground, [fl, mv] = W.floor(P.x, P.z, P.y); P.vy -= GR * dt; P.y += P.vy * dt; W.carry = null;
  if (P.vy <= 0 && P.y <= fl) { P.y = fl; if (!was && P.vy < -3) { P.sq = -.24; Snd.play('land'); W.bits.puff(P.x, P.y + .05, P.z, '#ffffff', 3, 1); } P.vy = 0; P.ground = true; P.coy = .1; W.carry = mv; if (!mv && !W.busy) { const c = W.cell(P.x, P.z); if (Math.abs(c - P.y) < .05 && W.g.K[W.g.at(P.x, P.z)] === 1 && ['x', 'z'].every(k => [-.7, .7].every(d => Math.abs(W.cell(P.x + (k === 'x' ? d : 0), P.z + (k === 'z' ? d : 0)) - c) < .1))) W.safe = [P.x, P.y, P.z]; } }
  else { P.ground = false; P.coy -= dt; }
  if (P.y < W.scene.userData.liq.position.y - .3) { Snd.play('splash'); W.bits.puff(P.x, W.scene.userData.liq.position.y + .2, P.z, W.th.liq[1], 12, 3); W.hurt(); }
  const w = Math.hypot(mx, mz) / 4.7; P.walk += ((W.walking ? 1 : w) - P.walk) * Math.min(1, dt * 14); P.sq = (P.sq || 0) * Math.exp(-dt * 11); P.o.scale.set(1 - P.sq * .5, 1 + P.sq, 1 - P.sq * .5); if (!W.fly) P.o.position.set(P.x, P.y, P.z); turn(P.o, P.face, dt); pose(P.o, W.t, P.walk, P.ground ? 0 : 1);
  P.o.visible = !P.hid && !(W.grace > 0 && W.blink && Math.floor(W.t * 14) % 2); if (W.grace <= 0) W.blink = false;
  if (w > .4 && P.ground) { P.st = (P.st || 0) + dt; if (P.st > .27) { P.st = 0; Snd.play('step'); } }
  const h0 = P.hist[0]; if (Math.hypot(P.x - h0[0], P.z - h0[2]) > .07 || Math.abs(P.y - h0[1]) > .05) { P.hist.unshift([P.x, P.y, P.z, P.face]); P.hist.length = 60; }
  if (!W.fly) W.tail.forEach((f, i) => { const go = Stage.on && f.spot && !W.walking, h = go ? [f.spot[0], P.y, f.spot[1]] : P.hist[Math.min(59, (i + 1) * 13)], o = f.o.position, dx = h[0] - o.x, dz = h[2] - o.z, d = Math.hypot(dx, dz); if (!f.set) { f.set = 1; o.set(...h); } else { const k = go ? Math.min(1, 3.4 * dt / Math.max(d, .001)) : Math.min(1, dt * 11); o.x += dx * k; o.y += (h[1] - o.y) * Math.min(1, dt * 16); o.z += dz * k; } f.w += (Math.min(1, d * 5) - f.w) * Math.min(1, dt * 10); turn(f.o, go ? d > .12 ? Math.atan2(dx, dz) : f.face != null ? f.face : P.face : h[3], dt); pose(f.o, W.t + i * .4 + .3, f.w, 0); });
  W.blob.position.set(P.x, Math.max(fl, W.scene.userData.liq.position.y) + .025, P.z); W.blob.scale.setScalar(clamp(1.1 - (P.y - fl) * .22, .5, 1.1));
  const U = W.scene.userData; Lite.slot(W.scene, 0, P.x + .5, P.y + 1.7, P.z + .5, 5.4, '#ffb468', U.lan * (1 + .05 * Math.sin(W.t * 8.3) + .03 * Math.sin(W.t * 19))); Stage.step(dt); if (!W.camOn) { const s = Stage.on && Stage.shot && !W.walking ? Stage.shot : null; if (s) { Cam.tx = s.x; Cam.ty = s.y; Cam.tz = s.z; } else { Cam.tx = P.x; Cam.ty = P.y * .9 + .4; Cam.tz = P.z; } } Cam.k = Stage.on ? 3 : 6; U.follow(Cam.x, Cam.y, Cam.z); U.liq.material.uniforms.t.value = W.t; W.bits.step(dt); Lite.step(W.scene, dt); Life.step(dt); if (W.stir) W.stir.step(dt); FXU.uPl.value.set(P.x, P.y, P.z);
  const e = W.busy || In.stack.length ? null : Hand.near(), hn = $('#hint'), verb = e ? e.verb || KIND[e.t].verb || 'Use' : ''; if (e) { const [x, y] = toScreen(e.X, e.Y + (e.hh || 1.6), e.Z); hn.style.left = x + 'px'; hn.style.top = y - 9 + 'px'; } if (W.verb !== verb + isTouch + In.pad) { W.verb = verb + isTouch + In.pad; if (verb) hn.innerHTML = esc(verb) + `<kbd>${keyName('b')}</kbd>`; const b = $('#bB'); b.textContent = verb || 'Do'; b.classList.toggle('idle', !verb && Mode === 'field'); } show(hn, !!e);
};
const turn = (o, a, dt) => { let d = a - o.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); o.rotation.y += d * Math.min(1, dt * 13); };
W.near = () => { let b = null, bd = 1.35; for (const e of W.ents) { if (!(e.use || KIND[e.t].use) || e.off || e.gone) continue; const d = Math.hypot(e.X - W.pl.x, e.Z - W.pl.z); if (d < bd + (e.rad || 0) && Math.abs(e.Y - W.pl.y) < 1.2) { bd = d; b = e; } } return b; };
W.put = at => { const P = W.pl; [P.x, P.y, P.z] = at; P.vy = 0; W.grace = 1.4; W.blink = true; for (const h of P.hist) { h[0] = P.x; h[1] = P.y; h[2] = P.z; } };
/* a splash or a knock costs a little, never gets a fallen friend up, and never sends anyone down */
const bruise = () => { for (const id of D.team) { const h = D.heroes[id], m = maxHp(id); if (h.hp > 0) h.hp = Math.max(1, Math.round(Math.min(m, h.hp) - m * .06)); } };
W.hurt = () => { W.put(W.safe); bruise(); Snd.play('hurt'); };
W.run = async fn => { if (W.busy) return; W.busy = true; show('#hint', false); if (window.refreshTouch) refreshTouch(); try { await fn(); } catch (e) { if (e !== LEAVE) { W.busy = false; throw e; } await leaveLevel(); return; } W.busy = false; W.camOn = false; W.grace = Math.max(W.grace, .7); if (window.refreshTouch) refreshTouch(); };
W.after = null;

/* ---- things in the field ---- */
const near2 = (e, r) => Math.hypot(e.X - W.pl.x, e.Z - W.pl.z) < r && Math.abs(e.Y - W.pl.y) < 1;
KIND.npc = { verb: 'Talk', make(e) { e.o = model(e.m, e.v); e.hh = 1.75 * (e.s || 1); if (e.s) e.o.scale.setScalar(e.s); e.face = e.face != null ? e.face : Math.PI * .25; e.f0 = e.face; W.cols.push(e.col = { x: e.X, z: e.Z, a: .22 * (e.s || 1), b: .22 * (e.s || 1), y: e.Y, h: 1.5 }); if (!e.talk) e.off = true; e.roam = e.roam != null ? e.roam : !e.id && !e.still && !!e.talk && /^(folk|bee|moth|mole|sailor|goose|hand|tilly)/.test(e.m); e.h0 = [e.X, e.Z]; e.rt = 1 + (hash(e.X * 9, e.Z * 5) * 4); if (e.uni) { e.roam = false; e.o.userData.bl = -1e6; } if (e.struck && !Bot) { e.roam = false; e.rigid = 1; const b = new T3.Mesh(SH.b || SH.B, Bits.mat('#d8281a')); b.scale.set(.74, .085, .05); b.position.set(0, 1.02 * (e.s || 1), .36); b.rotation.z = -.16; e.o.add(b); pose(e.o, 1.7, 0); e.o.userData.gest = null; const P = e.o.userData.parts; if (P.armR) P.armR.rotation.x -= 1.1; if (P.head) P.head.rotation.y += .2; } },
  step(e, dt) { if (e.struck && !Bot) return; if (e.uni && !e.to && !Bot) { const q = W.t % 4.4, n = Math.floor(W.t / 4.4); if (!W.busy || Stage.on) { const a = [.785, 2.2, -.6, 1.5][n % 4]; if (!W.busy) e.f0 = a; e.o.position.y = e.Y + (q < .3 ? Math.sin(q / .3 * Math.PI) * .12 : 0); } turn(e.o, e.f0, dt); pose(e.o, W.t, 0); if (e.o.userData.eyes) for (const i of e.o.userData.eyes) i.scale.y = 1; return; } if ((e.roam || e.pace) && !e.to && !W.busy) roam(e, dt); if (e.to && e.own && (W.busy || near2(e, 1.25))) { e.to = null; e.own = 0; } if (!e.to && e.talk && !W.busy && near2(e, 2.1)) { e.f0 = Math.atan2(W.pl.x - e.X, W.pl.z - e.Z); e.saw = 1; } else if (e.saw && !e.to && !W.busy) { e.saw = 0; e.f0 = e.face; } if (e.to) { const dx = e.to[0] - e.X, dz = e.to[1] - e.Z, d = Math.hypot(dx, dz), s = (e.sp || 3) * dt; if (d <= s) { e.X = e.to[0]; e.Z = e.to[1]; e.to = null; e.own = 0; const r = e.res; e.res = null; r && r(); } else { e.X += dx / d * s; e.Z += dz / d * s; e.f0 = Math.atan2(dx, dz); } const c = W.cell(e.X, e.Z); if (c > -50 && !e.air) e.Y += (c - e.Y) * (1 - Math.exp(-dt * 30)); e.o.position.set(e.X, e.Y, e.Z); e.col.x = e.X; e.col.z = e.Z; } turn(e.o, e.f0, dt); pose(e.o, W.t + e.h0[0] % 5, e.to ? clamp((e.sp || 3) / 3, .45, 1.2) : 0); },
  async use(e) { e.f0 = Math.atan2(W.pl.x - e.X, W.pl.z - e.Z); W.pl.face = Math.atan2(e.X - W.pl.x, e.Z - W.pl.z); if (typeof e.talk === 'function') await e.talk(e); else { const l = e.talk[Math.min(e.said || 0, e.talk.length - 1)]; e.said = (e.said || 0) + 1; await say(e.name || '', ...(Array.isArray(l) ? l : [l])); } } };
/* a slow wander near home, or a set beat back and forth */
function roam(e, dt) { e.rt -= dt; if (e.rt > 0 || near2(e, 1.7)) return; let q; if (e.pace) { e.pi = ((e.pi || 0) + 1) % e.pace.length; q = [e.h0[0] + e.pace[e.pi][0], e.h0[1] + e.pace[e.pi][1]]; e.rt = 1.4; } else { e.rt = 2 + Math.random() * 4; const a = Math.random() * TAU, r = .4 + Math.random() * .9; q = [e.h0[0] + Math.sin(a) * r, e.h0[1] + Math.cos(a) * r]; } const c = W.cell(e.X, e.Z); for (let k = 1; k <= 6; k++) { const x = lerp(e.X, q[0], k / 6), z = lerp(e.Z, q[1], k / 6); for (const [a, b] of [[.3, .3], [-.3, .3], [.3, -.3], [-.3, -.3]]) if (Math.abs(W.cell(x + a, z + b) - c) > .05) return; for (const o of W.cols) if (o !== e.col && Math.abs(x - o.x) < o.a + .32 && Math.abs(z - o.z) < o.b + .32) return; for (const o of W.ents) if ((o.t === 'exit' || o.t === 'box' || o.t === 'coin') && Math.hypot(o.X - x, o.Z - z) < .9) return; } e.sp = 1.15; e.res = null; e.own = 1; e.to = q; }
KIND.foe = { make(e) { const ids = e.g.split(' '); e.ids = ids; const f = FOES[ids[0]]; e.o = model(f.m, f.v); e.o.scale.setScalar((f.sc || 1) * .92); e.hx = e.X; e.hz = e.Z; e.ang = hash(e.X * 9, e.Z * 7) * TAU; e.wt = 1; e.pd = W.pads[e.p < 0 ? W.pads.length + e.p : e.p]; },
  step(e, dt) { if (W.busy) { pose(e.o, W.t, 0); return; } const P = W.pl, dx = P.x - e.X, dz = P.z - e.Z, d = Math.hypot(dx, dz), chase = d < 3.4 && Math.abs(P.y - e.Y) < 1.3 && W.grace <= 0; if (chase && !e.ch) { emote(e, '!', 600, 'hot'); Snd.play('spot'); e.hop = .3; } e.ch = chase; if (e.hop > 0) e.hop -= dt; e.wt -= dt; if (e.wt < 0) { e.wt = 1 + Math.random() * 1.6; e.ang = Math.random() * TAU; e.idle = Math.random() < .4; } const a = chase ? Math.atan2(dx, dz) : e.ang, v = chase ? 2.3 : e.idle ? 0 : .9, q = e.pd, nx = clamp(e.X + Math.sin(a) * v * dt, q.x + .5, q.x + q.w - .5), nz = clamp(e.Z + Math.cos(a) * v * dt, q.z + .5, q.z + q.d - .5); if (!W.cols.some(c => Math.abs(nx - c.x) < c.a + .3 && Math.abs(nz - c.z) < c.b + .3)) { e.X = nx; e.Z = nz; } else e.wt = 0; e.o.position.set(e.X, e.Y + (e.hop > 0 ? Math.sin(e.hop / .3 * Math.PI) * .3 : 0), e.Z); turn(e.o, a, dt * .7); pose(e.o, W.t + e.hx, v / 2.3);
    if (W.grace <= 0 && d < .72 && P.y - e.Y < .95 && P.y - e.Y > -.5) { const first = P.vy < -1 && P.y > e.Y + .25; W.run(async () => { const r = await fight(e.ids, { first }); if (r === 'win') { const o = e.o; W.drop(e); W.root.add(o); mailAway(o, W.root, W.bits, .8); if (e.done) await e.done(); } else W.grace = 2.5; }); } } };
KIND.box = { verb: 'Open', make(e) { e.key = `${W.lv.n}.${W.ri}.${e.p}.${e.x}.${e.z}`; e.hid = e.hidden && !D.chimes[4]; const got = D.got[e.key]; e.o = model(got ? 'opened' : 'parcel'); e.o.visible = !e.hid; e.off = got || e.hid; e.face = .6; if (!e.hid) W.cols.push({ x: e.X, z: e.Z, a: .3, b: .3, y: e.Y, h: got ? .3 : .6 }); },
  step(e) { if (!e.off) pose(e.o, W.t); }, async use(e) { e.off = true; D.got[e.key] = 1; W.root.remove(e.o); e.o = model('opened'); e.o.position.set(e.X, e.Y, e.Z); e.o.rotation.y = .6; W.root.add(e.o); Snd.play('open'); W.bits.puff(e.X, e.Y + .6, e.Z, '#ffc845', 10, 2.4, 'b'); flare(e.X, e.Y + 1, e.Z, '#ffd98a', 4, 1.6, 700); await give(e.it, e.n || 1, false, [e.X, e.Y + .6, e.Z]); } };
KIND.coin = { make(e) { e.o = model('tally'); }, step(e) { e.o.rotation.y = W.t * 3 + e.X; if (Math.hypot(e.X - W.pl.x, e.Z - W.pl.z) < .55 && Math.abs(e.Y + .3 - W.pl.y) < 1.1) { D.coins += e.v || 1; hudPurse(); Snd.play('coin'); W.bits.puff(e.X, e.Y + .5, e.Z, '#ffc845', 4, 1.6); W.drop(e); } } };
KIND.post = { verb: 'Post', make(e) { e.o = model('postbox'); e.hh = 2; e.face = .78; W.cols.push({ x: e.X, z: e.Z, a: .28, b: .28, y: e.Y, h: 1.2 }); }, step(e) { pose(e.o, W.t); }, async use() { if (D.chimes[1]) { healAll(); Snd.play('heal'); toast('The door holds. Everyone rests, and your journey is saved.'); } else { Snd.play('ok'); toast('A postcard home. Your journey is saved.'); } writeSave(); await wait(300); } };
KIND.trig = { step(e) { if (e.hit || W.busy || !W.pl.ground) return; const q = W.pads[e.p < 0 ? W.pads.length + e.p : e.p]; if (e.r ? Math.hypot(e.X - W.pl.x, e.Z - W.pl.z) < e.r : isOn({ x: q.x + .3, z: q.z + .3, w: q.w - .6, d: q.d - .6 }, W.pl.x, W.pl.z) && Math.abs(q.h * UH - W.pl.y) < .3) { if (e.need && !e.need()) return; e.hit = true; W.run(() => Stage.play(() => e.fn(e))); } } };
KIND.exit = { make(e) { e.o = model('arrow'); e.o.visible = !e.shut; }, step(e, dt) { if (e.shut) { e.o.visible = false; return; } e.o.visible = true; pose(e.o, W.t); e.o.rotation.y = W.t * 1.5; if (e.hum && !W.busy) { e.hz = (e.hz || 0) - dt; const d = Math.hypot(e.X - W.pl.x, e.Z - W.pl.z); if (e.hz < 0 && d < 3.6) { e.hz = 1; Snd.play('low'); W.bits.puff(e.X, e.Y + 1, e.Z, '#8ff0e0', 6, 1.4, 'o'); } } if (!W.busy && !W.moving && near2(e, .75)) { W.moving = true; leaveRoom(e); } } };
KIND.mover = { make(e) { e.o = model('plat', { c: W.th.sur === 'void' ? '#8a7ab0' : '#a8784a' }); if (W.room.geese && !Bot) for (const k of [-1, 1]) { const g = model('goose'); g.position.set(k * .62, -1.52, k * -.5); g.rotation.y = Math.PI / 4; g.scale.setScalar(.95); g.userData.gest = { k: 'hold' }; e.o.add(g); (e.gs = e.gs || []).push(g); } e.ph = (e.X + e.Z) % 3; }, step(e, dt) { if (e.gs) e.gs.forEach((g, i) => { pose(g, W.t * 2.4 + i, .9); }); const k = Math.sin((W.t + e.ph) / e.per * TAU), s = clamp(k * 1.25, -1, 1), nx = e.X + e.dx * s, nz = e.Z + e.dz * s, o = e.o.position; e.mvx = nx - o.x; e.mvz = nz - o.z; const ny = e.Y + (e.dy || 0) * s; if (W.carry === e && W.pl.ground) W.pl.y = ny; o.set(nx, ny, nz); } };
KIND.spring = { make(e) { e.o = model('spring'); }, step(e) { const P = W.pl; if (W.busy || !near2(e, .55) || P.y > e.Y + .4) return; P.vy = Math.sqrt(2 * GR * (e.up + 1.15)); P.ground = false; P.y += .05; Snd.play('spring'); W.bits.puff(e.X, e.Y + .2, e.Z, '#ffffff', 8, 2); } };
KIND.spikes = { make(e) { e.o = model('spikes'); }, step(e, dt) { const k = (W.t + (e.ph || 0)) % (e.per || 2.4) / (e.per || 2.4), up = k > .55; e.o.position.y += ((up ? e.Y : e.Y - .42) - e.o.position.y) * (1 - Math.exp(-dt * 21)); if (up && !W.busy && W.grace <= 0 && Math.hypot(e.X - W.pl.x, e.Z - W.pl.z) < .6 && W.pl.y < e.Y + .4) knock(e); } };
KIND.roller = { make(e) { e.o = model(e.m || 'roller'); }, step(e, dt) { e.k = ((e.k == null ? (e.ph || 0) : e.k) + dt / (e.per || 2.6)) % 1; const x = e.X + e.dx * (e.k - .5) * 2, z = e.Z + e.dz * (e.k - .5) * 2, c = W.cell(x, z); const inn = clamp(1 - e.k / .13, 0, 1), end = clamp((e.k - .88) / .12, 0, 1), g0 = c > -50 ? c : e.lc == null ? e.Y : e.lc; if (c > -50) e.lc = c; e.o.visible = true; e.o.scale.setScalar(Math.min(1, (e.k + .02) / .1) * (1 - end * end * .9)); e.o.position.set(x, g0 + inn * inn * 2.6 + Math.abs(Math.sin(e.k * 20)) * .12 - end * end * 1.8, z); e.safe = inn > .35 || end > .3; e.o.rotation.y = Math.atan2(e.dx, e.dz); pose(e.o, W.t, 1); if (!e.safe && !W.busy && W.grace <= 0 && Math.hypot(x - W.pl.x, z - W.pl.z) < .62 && W.pl.y < e.o.position.y + .6) knock({ X: x, Z: z }); } };
KIND.act = { make(e) { e.o = model(e.m, e.v); if (e.s) e.o.scale.setScalar(e.s); if (e.hide) e.o.visible = false; if (e.spin && !Bot) { e.o.add(halo(0, .3, 0, 1.7, '#ffd98a', .6)); } e.hh = e.hh || 1.5; if (!e.thin) W.cols.push(e.col = { x: e.X, z: e.Z, a: e.a || .34, b: e.a || .34, y: e.Y, h: 1.2 }); if (!e.use) e.off = true; }, step(e, dt) { if (e.spin) { e.o.rotation.y = W.t * 1.6; e.o.position.y = e.Y + .3 + Math.sin(W.t * 2.4 + e.X) * .1; return; } if (e.o.userData.parts) pose(e.o, W.t + e.X); if (e.bump > 0) { e.bump -= dt * 2.4; e.o.scale.setScalar((e.s || 1) * (1 + Math.sin(e.bump * 9) * .12)); } } };
KIND.wall = { make(e) { e.o = model('block', { c: e.c }); e.o.scale.set(e.w || 1, e.hgt || 1.6, e.d || 1); W.cols.push(e.col = { x: e.X, z: e.Z, a: (e.w || 1) / 2, b: (e.d || 1) / 2, y: e.Y, h: 3 }); } };
function knock(e) { const P = W.pl, a = Math.atan2(P.x - e.X, P.z - e.Z); for (let i = 0; i < 10; i++) { const nx = P.x + Math.sin(a) * .12, nz = P.z + Math.cos(a) * .12; if (!W.blocked(nx, nz, P.y)) { P.x = nx; P.z = nz; } } W.grace = 1.3; W.blink = true; P.vy = 4; bruise(); Snd.play('hurt'); shake(.25); }

/* ---- directing a scene ---- */
let actor = (m, p, x, z, o) => W.add({ t: 'npc', m, p, x, z, ...o });
const walk = (e, p, x, z, sp = 3.2) => { const [a, , c] = W.xy(p, x, z); if (e === 'posy') return walkPosy(a, c, sp); if (Bot) { e.X = a; e.Z = c; const h = W.cell(a, c); if (h > -50) e.Y = h; e.o.position.set(a, e.Y, c); if (e.col) { e.col.x = a; e.col.z = c; } return Promise.resolve(); } return new Promise(r => { e.own = 0; e.sp = sp; e.res = r; e.to = [a, c]; }); };
function walkPosy(x, z, sp = 3.6) { const P = W.pl, tk = W.wtk = (W.wtk || 0) + 1, d = Math.hypot(x - P.x, z - P.z); if (d < .1) return Promise.resolve(); const x0 = P.x, z0 = P.z; P.face = Math.atan2(x - x0, z - z0); W.walking = true; return tween(d / sp * 1000, k => { if (tk !== W.wtk) return; P.x = lerp(x0, x, k); P.z = lerp(z0, z, k); const c = W.cell(P.x, P.z); if (c > P.y - .1) P.y = c; }, t => t).then(() => { if (tk !== W.wtk) return; W.walking = false; if (Stage.on && Stage.bars) { Stage.shot = null; Stage.form(); } }); }
const lookAt = (p, x = 0, z = 0, y = 0) => { const [a, b, c] = W.xy(p, x, z); W.camOn = true; Cam.tx = a; Cam.ty = b + .4 + y; Cam.tz = c; return wait(650); };
const lookBack = () => { W.camOn = false; return wait(350); };
const faceTo = (e, f) => { const a = Math.atan2(f.X - e.X, f.Z - e.Z); e.f0 = a; };
async function hop(e, n = 1) { for (let i = 0; i < n; i++) { const y = e.Y; Snd.play('jump'); await tween(280, k => { e.o.position.y = y + Math.sin(k * Math.PI) * .7; }, t => t); } }
async function fall(e, from = 9) { const y = e.Y; await tween(560, k => { e.o.position.y = y + from * (1 - k * k); }, t => t); Snd.play('boom'); shake(.6); }
