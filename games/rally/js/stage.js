/* Stage generation: road path, elevation, terrain heights, pace notes.
   No graphics in here, so it also runs headless for testing.
   Conventions: y is up, a car facing heading h points along (sin h, 0, cos h).
   Positive curvature turns left. "lat" is metres right of the road centre. */

const DS = 2;            // metres between road samples
const GRID = 3.2;        // terrain grid spacing near the road
const CHUNK_N = 20;      // grid cells per chunk side
const CHUNK = GRID * CHUNK_N;

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

function makeRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash2(ix, iz, seed) {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263) + Math.imul(seed, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}
function noise2(x, z, seed) {
  const ix = Math.floor(x), iz = Math.floor(z);
  let fx = x - ix, fz = z - iz;
  fx = fx * fx * (3 - 2 * fx); fz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz, seed), b = hash2(ix + 1, iz, seed);
  const c = hash2(ix, iz + 1, seed), d = hash2(ix + 1, iz + 1, seed);
  return (a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz) * 2 - 1;
}
function fbm(x, z, seed, oct) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * noise2(x * f, z * f, seed + i * 17); a *= 0.5; f *= 2.03; }
  return s;
}

/* mu: grip. B: how sharply the tyre responds (low = slides progressively). drag: rolling drag. */
const SURF = {
  gravel: { mu: 0.90, B: 9.5, drag: 0.022, rough: 0.024, name: 'Gravel' },
  dirt:   { mu: 0.86, B: 9,   drag: 0.024, rough: 0.030, name: 'Dry earth' },
  mud:    { mu: 0.76, B: 8.5, drag: 0.030, rough: 0.024, name: 'Wet mud' },
  tarmac: { mu: 1.16, B: 14,  drag: 0.012, rough: 0.006, name: 'Tarmac' },
  snow:   { mu: 0.68, B: 9.5, drag: 0.026, rough: 0.014, name: 'Snow' },
  ice:    { mu: 0.46, B: 10,  drag: 0.010, rough: 0.004, name: 'Ice' },
  grass:  { mu: 0.62, B: 8,   drag: 0.075, rough: 0.045, name: 'Grass' },
  bush:   { mu: 0.64, B: 8,   drag: 0.065, rough: 0.050, name: 'Scrub' },
  neve:   { mu: 0.52, B: 8,   drag: 0.085, rough: 0.035, name: 'Soft snow' },
  deep:   { mu: 0.42, B: 7,   drag: 0.190, rough: 0.040, name: 'Deep snow' },
};

const STAGES = [
  {
    id: 'kaarna', name: 'Kaarnajoki', region: 'Lakeland forest', surface: 'gravel', off: 'grass',
    blurb: 'Fast gravel between lakes. Crests hide the corners.',
    seed: 1104, length: 3700, hw: 4.2, mix: { h: 0, 1: 0, 2: 1, 3: 3, 4: 5, 5: 6, 6: 5 },
    straights: [[0, 0.22], [35, 0.3], [70, 0.28], [130, 0.2]], limit: 1.5,
    crests: 15, jumps: 5, hill: 34, hillF: 1 / 330, water: -7, blend: 26, env: 'lake',
  },
  {
    id: 'brume', name: 'Col de Brume', region: 'Alpine pass', surface: 'tarmac', off: 'grass',
    blurb: 'Hairpins on a mountain road, with ice in the shade.',
    seed: 2207, length: 3500, hw: 3.8, mix: { h: 3, 1: 3, 2: 4, 3: 5, 4: 4, 5: 2, 6: 1 },
    straights: [[0, 0.22], [30, 0.36], [65, 0.3], [115, 0.12]], limit: 1.55, switchbacks: 2,
    crests: 3, jumps: 0, hill: 130, hillF: 1 / 620, blend: 30, env: 'alpine', ice: 5, walls: true,
  },
  {
    id: 'vinter', name: 'Vintermyr', region: 'Northern snow', surface: 'snow', off: 'deep',
    blurb: 'Studded tyres and snowbanks you can lean on.',
    seed: 3310, length: 3700, hw: 4.3, mix: { h: 0, 1: 0, 2: 2, 3: 4, 4: 5, 5: 5, 6: 4 },
    straights: [[0, 0.2], [35, 0.32], [75, 0.3], [140, 0.18]], limit: 1.5,
    crests: 10, jumps: 3, hill: 26, hillF: 1 / 360, blend: 26, env: 'snow', banks: true,
  },
  {
    id: 'soda', name: 'Soda Plains', region: 'Savannah', surface: 'dirt', off: 'bush',
    blurb: 'Flat out on red earth, with rocks at the verge.',
    seed: 4419, length: 4100, hw: 4.6, mix: { h: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 4, 6: 5 },
    straights: [[0, 0.14], [50, 0.3], [100, 0.32], [190, 0.24]], limit: 1.45,
    crests: 9, jumps: 6, hill: 18, hillF: 1 / 420, blend: 32, env: 'savannah',
  },
  {
    id: 'nos', name: 'Coed y Nos', region: 'Night forest', surface: 'mud', off: 'grass',
    blurb: 'Rain, mud and four spotlights. Trust the notes.',
    seed: 5521, length: 3400, hw: 4.1, mix: { h: 1, 1: 2, 2: 4, 3: 5, 4: 5, 5: 3, 6: 2 },
    straights: [[0, 0.24], [30, 0.34], [65, 0.28], [115, 0.14]], limit: 1.55, switchbacks: 1,
    crests: 9, jumps: 2, hill: 44, hillF: 1 / 330, blend: 24, env: 'night',
  },
];

const RADIUS = { h: 14, 1: 21, 2: 32, 3: 48, 4: 74, 5: 115, 6: 185 };
const ANGLES = { h: [150, 172], 1: [70, 105], 2: [50, 95], 3: [38, 80], 4: [28, 62], 5: [20, 44], 6: [14, 30] };

class Stage {
  constructor(def) {
    this.def = def;
    this.hw = def.hw;
    this.surf = SURF[def.surface];
    this.offSurf = SURF[def.off];
    if (def.real) this.importPath(def.real);
    else for (let a = 0; a < 400; a++) if (this.layPath(def.seed + a * 7919)) { this.attempt = a; break; }
    this.elevate();
    this.markSurfaces();
    this.terrain();
    this.carve();
    this.racingLine();
    this.paceNotes();
  }

  /* ---- road path ---- */
  layPath(seed) {
    const d = this.def, rng = makeRng(seed);
    const pick = o => {
      const e = Object.entries(o); let t = e.reduce((s, x) => s + x[1], 0) * rng();
      for (const [k, w] of e) if ((t -= w) <= 0) return k;
      return e[0][0];
    };
    const segs = [{ t: 's', len: 110 }];
    let h = 0, s = 110, last = 1, prevInto = false;
    const corner = (sev, dir, deg, mod) => {
      const R = RADIUS[sev] * (0.92 + rng() * 0.16);
      const ang = deg * Math.PI / 180;
      const ramp = clamp(R * 0.42, 8, 34);
      const g = { t: 'c', sev, dir, R, ang, ramp, mod: mod || '' };
      g.len = Math.max(ang * R - ramp, 4) + 2 * ramp;
      segs.push(g); s += g.len; h += dir * ang; last = dir;
    };
    const straight = len => { segs.push({ t: 's', len }); s += len; };
    const switches = [];
    for (let i = 0; i < (d.switchbacks || 0); i++) switches.push(d.length * (0.3 + 0.38 * i + rng() * 0.08));
    while (s < d.length - 190) {
      if (switches.length && s > switches[0]) {
        switches.shift();
        const dir = h > 0 ? 1 : -1;
        const need = 1.38 - Math.abs(h);
        if (need > 0.35) { corner(need > 0.9 ? '2' : '3', dir, need * 180 / Math.PI); straight(45); }
        corner('h', -dir, 158 + rng() * 8); straight(60 + rng() * 35);
        corner('h', dir, 158 + rng() * 8); straight(55 + rng() * 30);
        if (rng() < 0.6) { corner('h', -dir, 156 + rng() * 6); straight(50); }
        continue;
      }
      let sev = pick(d.mix);
      let dir = rng() < 0.66 ? -last : last;
      if (sev === 'h' && Math.abs(h) < 1.0) sev = '2';
      if (sev === 'h') dir = h > 0 ? -1 : 1;
      let [a, b] = ANGLES[sev];
      let deg = a + rng() * (b - a), mod = '';
      if (sev !== 'h' && rng() < 0.16) { deg = Math.min(deg * 1.45, 125); mod = 'long'; }
      else if (sev >= '2' && sev <= '5' && rng() < 0.17) mod = rng() < 0.6 ? 'tightens' : 'opens';
      if (Math.abs(h + dir * deg * Math.PI / 180) > d.limit) dir = -dir;
      const over = Math.abs(h + dir * deg * Math.PI / 180) - d.limit;
      if (over > 0) deg = Math.max(12, deg - over * 180 / Math.PI);
      corner(sev, dir, deg, mod);
      let r = rng(), L = 0;
      for (const [len, w] of d.straights) if ((r -= w) <= 0) { L = len; break; }
      if (L === 0 && prevInto) L = 35;
      prevInto = L === 0;
      if (L) straight(L * (0.75 + rng() * 0.6));
      else straight(6);
    }
    this.finishS = s + 60;
    straight(230);

    const n = Math.floor(s / DS) + 1;
    const X = new Float32Array(n), Z = new Float32Array(n), H = new Float32Array(n), K = new Float32Array(n);
    let x = 0, z = 0, hd = 0, gi = 0, g0 = 0;
    for (const g of segs) { g.s = g0; g0 += g.len; }
    for (let i = 0; i < n; i++) {
      const si = i * DS;
      while (gi < segs.length - 1 && si >= segs[gi].s + segs[gi].len) gi++;
      const g = segs[gi]; let k = 0;
      if (g.t === 'c') {
        const u = si - g.s;
        const e = Math.min(smooth(0, g.ramp, u), smooth(0, g.ramp, g.len - u));
        let f = 1;
        if (g.mod === 'tightens') f = lerp(0.76, 1.3, u / g.len);
        if (g.mod === 'opens') f = lerp(1.25, 0.8, u / g.len);
        k = g.dir * e * f / g.R;
      }
      X[i] = x; Z[i] = z; H[i] = hd; K[i] = k;
      const hm = hd + k * DS / 2;
      x += Math.sin(hm) * DS; z += Math.cos(hm) * DS; hd += k * DS;
    }
    // Reject layouts where the road runs too close to itself.
    const lim = (2 * d.hw + 17) ** 2;
    for (let i = 0; i < n; i += 4) for (let j = i + 40; j < n; j += 4) {
      const q = (X[i] - X[j]) ** 2 + (Z[i] - Z[j]) ** 2;
      if (q < lim) return false;
      if (q > 1e4) j += ((Math.sqrt(q) - 90) / DS / 4 | 0) * 4;
    }
    Object.assign(this, { n, X, Z, H, K, segs, seed, length: (n - 1) * DS });
    this.RX = H.map(h => -Math.cos(h)); this.RZ = H.map(h => Math.sin(h));
    return true;
  }

  /* ---- a real road from the county data ---- */
  importPath(r) {
    const m = r.p.length / 2, px = new Float64Array(m), pz = new Float64Array(m); let e = 0, no = 0;
    for (let i = 0; i < m; i++) { e += r.p[i * 2]; no += r.p[i * 2 + 1]; px[i] = -e / 10; pz[i] = no / 10; }        // x runs west, z runs north
    // Smooth curve through the points, then even 2 m steps along it.
    const at = (a, t) => { const i = clamp(Math.floor(t), 0, m - 1), f = t - i, g = k => a[clamp(i + k, 0, m - 1)], u = 1 - f; return (u * u * u * g(-1) + (3 * f * f * f - 6 * f * f + 4) * g(0) + (-3 * f * f * f + 3 * f * f + 3 * f + 1) * g(1) + f * f * f * g(2)) / 6; };
    const X = [], Z = [], T = []; let lx = at(px, 0), lz = at(pz, 0), acc = 0; X.push(lx); Z.push(lz); T.push(0);
    for (let t = 0.02; t < m - 1; t += 0.02) { const x = at(px, t), z = at(pz, t); acc += Math.hypot(x - lx, z - lz); lx = x; lz = z; if (acc >= DS) { acc -= DS; X.push(x); Z.push(z); T.push(t); } }
    const n = this.n = X.length, H = new Float32Array(n), K0 = new Float32Array(n), K = new Float32Array(n);
    for (let i = 0, last = 0; i < n; i++) { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); let h = Math.atan2(X[b] - X[a], Z[b] - Z[a]); while (h - last > Math.PI) h -= 2 * Math.PI; while (h - last < -Math.PI) h += 2 * Math.PI; H[i] = last = h; }
    for (let i = 1; i < n - 1; i++) K0[i] = (H[i + 1] - H[i - 1]) / (2 * DS);
    for (let i = 0; i < n; i++) { let q = 0, c = 0; for (let j = -2; j <= 2; j++) if (i + j >= 0 && i + j < n) { q += K0[i + j]; c++; } K[i] = q / c; }
    Object.assign(this, { X: Float32Array.from(X), Z: Float32Array.from(Z), H, K, T, seed: this.def.seed, length: (n - 1) * DS, attempt: 0 });
    this.RX = H.map(h => -Math.cos(h)); this.RZ = H.map(h => Math.sin(h)); this.finishS = this.length - 215;
    this.readCorners();
    const b = atob(r.z); this.gridZ = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) this.gridZ[i] = b.charCodeAt(i);
  }
  /* Turn measured curvature into corners a co-driver would call. */
  readCorners() {
    const { K, n } = this, runs = [];
    for (let i = 0; i < n;) {
      const sg = Math.sign(K[i]); if (Math.abs(K[i]) < 1 / 330) { i++; continue; } let j = i, end = i; while (j < n && (Math.sign(K[j]) === sg || Math.abs(K[j]) < 1 / 330) && j - end < 5) { if (Math.abs(K[j]) >= 1 / 330 && Math.sign(K[j]) === sg) end = j; j++; } runs.push([i, end, sg]); i = end + 1;
    }
    // Two bends the same way with a clear easing between them are called separately.
    const parts = []; const split = (a, b, g) => {
      let pk = a; for (let i = a; i <= b; i++) if (Math.abs(K[i]) > Math.abs(K[pk])) pk = i; let cut = -1, best = 0.42;
      for (const dir of [-1, 1]) { let lo = pk; for (let i = pk; i >= a && i <= b; i += dir) { if (Math.abs(K[i]) < Math.abs(K[lo])) lo = i; else if (Math.abs(K[i]) > 1 / 200 && Math.abs(lo - pk) > 7) { const r = Math.abs(K[lo]) / Math.abs(K[i]); if (r < best) { best = r; cut = lo; } } } }
      if (cut > a + 5 && cut < b - 5) { split(a, cut, g); split(cut + 1, b, g); } else parts.push([a, b, g]);
    };
    for (const r of runs) split(...r);
    this.segs = [];
    for (const [a, b, dir] of parts) {
      let ang = 0; const v = []; for (let i = a; i <= b; i++) { ang += Math.abs(K[i]) * DS; v.push(Math.abs(K[i])); } const deg = ang * 57.3; if (deg < 9 || b - a < 4) continue;
      const w = [...v].sort((x, y) => y - x), top = w.slice(0, Math.max(1, w.length * 0.4 | 0)), R = top.length / top.reduce((x, y) => x + y, 0);
      let sev = R < 27 ? 1 : R < 40 ? 2 : R < 61 ? 3 : R < 95 ? 4 : R < 150 ? 5 : 6; if (deg < 18) sev = Math.max(sev, 5); else if (deg < 30) sev = Math.max(sev, 4); else if (deg < 44) sev = Math.max(sev, 3); if (deg > 122 && R < 28) sev = 'h';
      const q = v.length * 0.4 | 0, m = (x, y) => v.slice(x, y).reduce((c, d) => c + d, 0) / (y - x || 1), r = m(v.length - q, v.length) / Math.max(1e-4, m(0, q)); let mod = '';
      if (sev !== 'h' && deg > 78 && R > 34) mod = 'long'; else if (sev >= 2 && sev <= 5 && deg > 28 && r > 1.75) mod = 'tightens'; else if (sev >= 2 && sev <= 5 && deg > 28 && r < 0.55) mod = 'opens';
      const len = (b - a) * DS; this.segs.push({ t: 'c', s: a * DS, len, dir, sev: String(sev), R, ang, ramp: Math.min(30, len * 0.28), mod });
    }
  }
  /* Bicubic lookup in the coarse county grid */
  gridBase(x, z) {
    const [x0, y0, cell, w, h, lo, hi] = this.def.real.g, G = this.gridZ, u = clamp((-x - x0) / cell, 0, w - 1.001), v = clamp((z - y0) / cell, 0, h - 1.001), a = u | 0, b = v | 0, fx = u - a, fy = v - b;
    const cr = (p, q, r, s, t) => q + 0.5 * t * (r - p + t * (2 * p - 5 * q + 4 * r - s + t * (3 * (q - r) + s - p))), g = (i, j) => G[clamp(j, 0, h - 1) * w + clamp(i, 0, w - 1)], row = j => cr(g(a - 1, j), g(a, j), g(a + 1, j), g(a + 2, j), fx);
    return lo + cr(row(b - 1), row(b), row(b + 1), row(b + 2), fy) * (hi - lo) / 255;
  }
  forest(x, z) {
    const r = this.def.real, [x0, y0, cell, w, h] = r.g, u = clamp((-x - x0) / cell, 0, w - 1.001), v = clamp((z - y0) / cell, 0, h - 1.001), a = u | 0, b = v | 0, g = (i, j) => r.w.charCodeAt(j * w + i) - 48;
    return lerp(lerp(g(a, b), g(a + 1, b), u - a), lerp(g(a, b + 1), g(a + 1, b + 1), u - a), v - b) / 9;
  }

  base(x, z) {
    if (this.def.real) return this.gridBase(x, z) + fbm(x / 70, z / 70, 5, 2) * 2.4;
    const d = this.def, f = d.hillF, sd = this.seed & 1023;
    let h = fbm(x * f, z * f, sd, 4) * d.hill * 1.7;
    if (d.env === 'alpine') h += (1 - Math.abs(noise2(x / 420, z / 420, sd + 5))) * 55 + z * 0.035;
    if (d.env === 'savannah') h += Math.max(0, noise2(x / 260, z / 260, sd + 9) - 0.45) * 60;
    return h;
  }

  /* ---- elevation: smoothed terrain, plus crests and jumps ---- */
  elevate() {
    const { n, X, Z, def } = this;
    let y = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      y[i] = this.base(X[i], Z[i]);
      if (def.water !== undefined) y[i] = Math.max(y[i], def.water + 2.2);
    }
    const blur = (a, r) => {
      const o = new Float32Array(n); let sum = 0, c = 0;
      for (let i = -r; i < n; i++) {
        if (i + r < n) { sum += a[i + r]; c++; }
        if (i - r - 1 >= 0) { sum -= a[i - r - 1]; c--; }
        if (i >= 0) o[i] = sum / c;
      }
      return o;
    };
    const gmax = def.env === 'alpine' ? 0.085 : 0.075;
    y = blur(blur(y, 22), 14);
    for (let i = 1; i < n; i++) y[i] = clamp(y[i], y[i - 1] - gmax * DS, y[i - 1] + gmax * DS);
    y = blur(blur(y, 14), 10);
    if (def.real) {
      const q = def.real.y, lo = def.real.g[5];
      for (let i = 0; i < n; i++) { const t = this.T[i], a = Math.min(t | 0, q.length - 2); y[i] = lo + lerp(q[a], q[a + 1], t - a) / 10; }
      y = blur(blur(y, 5), 4);
    }

    const rng = makeRng(this.seed + 5);
    this.crests = [];
    const free = s => this.crests.every(c => Math.abs(c.s - s) > 110) && s > 170 && s < this.finishS - 130;
    const kMax = (s, a, b) => { let m = 0; for (let i = (s + a) / DS | 0; i < (s + b) / DS; i++) m = Math.max(m, Math.abs(this.K[i] || 0)); return m; };
    const add = (count, jump) => {
      for (let t = 0; t < 900 && count > 0; t++) {
        const s = 170 + rng() * (this.finishS - 300);
        if (!free(s)) continue;
        if (jump ? kMax(s, -50, 75) > 0.0045 : kMax(s, -24, 30) > 0.016) continue;
        this.crests.push({ s, jump, A: jump ? 1.35 + rng() * 0.55 : 0.75 + rng() * 0.6, w: jump ? 14 : 17 + rng() * 6 });
        count--;
      }
    };
    add(def.jumps, true); add(def.crests, false);
    this.crests.sort((a, b) => a.s - b.s);
    for (const c of this.crests) for (let i = Math.max(0, (c.s - 70) / DS | 0); i < Math.min(n, (c.s + 70) / DS); i++) {
      const u = i * DS - c.s;
      const w = c.jump ? (u < 0 ? c.w * 1.5 : c.w) : c.w;
      y[i] += c.A * Math.exp(-(u * u) / (w * w));
    }
    this.Y = y;
    // Banking: the outside of each corner sits a little higher.
    let b = new Float32Array(n);
    for (let i = 0; i < n; i++) b[i] = clamp(this.K[i] * 2.6, -0.062, 0.062);
    this.B = blur(b, 5);
  }

  markSurfaces() {
    const { n, def } = this, rng = makeRng(this.seed + 77);
    this.ice = [];
    if (def.ice) for (let i = 0, t = 0; i < def.ice && t < 200; t++) {
      const s = 260 + rng() * (this.finishS - 480), len = 36 + rng() * 34;
      if (this.ice.some(q => Math.abs(q.s - s) < 260)) continue;
      const k = Math.abs(this.K[s / DS | 0]);
      if (k > 0.03) continue;
      this.ice.push({ s, e: s + len }); i++;
    }
    this.ice.sort((a, b) => a.s - b.s);
    this.isIce = new Uint8Array(n);
    for (const q of this.ice) for (let i = q.s / DS | 0; i < q.e / DS; i++) this.isIce[i] = 1;
  }

  /* ---- terrain ---- */
  key(cx, cz) { return (cx + 2048) * 4096 + (cz + 2048); }

  terrain() {
    const { n, X, Z, Y, B, RX, RZ, def, hw } = this;
    this.chunks = new Map();
    const reach = (r, res) => {
      const m = Math.ceil(r / CHUNK);
      for (let i = 0; i < n; i += 12) {
        const cx = Math.floor(X[i] / CHUNK), cz = Math.floor(Z[i] / CHUNK);
        for (let a = -m; a <= m; a++) for (let b = -m; b <= m; b++) {
          const k = this.key(cx + a, cz + b), px = (cx + a + 0.5) * CHUNK - X[i], pz = (cz + b + 0.5) * CHUNK - Z[i];
          if (px * px + pz * pz > (r + CHUNK * 0.7) ** 2) continue;
          const c = this.chunks.get(k);
          if (!c) this.chunks.set(k, { cx: cx + a, cz: cz + b, res });
          else if (res > c.res) c.res = res;
        }
      }
    };
    reach(430, 4); reach(105, CHUNK_N);
    const V = CHUNK_N + 1, reachR = hw + 5 + def.blend;
    for (const c of this.chunks.values()) if (c.res === CHUNK_N) {
      c.wsum = new Float32Array(V * V); c.hsum = new Float32Array(V * V); c.dist = new Float32Array(V * V).fill(1e6);
    }
    // Spread each road sample over the grid points around it.
    for (let i = 0; i < n; i++) {
      const x = X[i], z = Z[i], rx = RX[i], rz = RZ[i];
      const x0 = Math.floor((x - reachR) / CHUNK), x1 = Math.floor((x + reachR) / CHUNK);
      const z0 = Math.floor((z - reachR) / CHUNK), z1 = Math.floor((z + reachR) / CHUNK);
      for (let cx = x0; cx <= x1; cx++) for (let cz = z0; cz <= z1; cz++) {
        const c = this.chunks.get(this.key(cx, cz));
        if (!c || !c.wsum) continue;
        const ox = cx * CHUNK, oz = cz * CHUNK;
        const a0 = Math.max(0, Math.ceil((x - reachR - ox) / GRID)), a1 = Math.min(CHUNK_N, Math.floor((x + reachR - ox) / GRID));
        const b0 = Math.max(0, Math.ceil((z - reachR - oz) / GRID)), b1 = Math.min(CHUNK_N, Math.floor((z + reachR - oz) / GRID));
        for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) {
          const dx = ox + a * GRID - x, dz = oz + b * GRID - z, q = dx * dx + dz * dz, id = b * V + a;
          if (q > reachR * reachR) continue;
          const d = Math.sqrt(q);
          if (d < c.dist[id]) c.dist[id] = d;
          const lat = clamp(dx * rx + dz * rz, -hw - 2, hw + 2);
          const w = 1 / (q * q + 1);
          c.wsum[id] += w; c.hsum[id] += w * (Y[i] + lat * B[i]);
        }
      }
    }
    for (const c of this.chunks.values()) {
      const m = c.res + 1, step = CHUNK / c.res;
      c.h = new Float32Array(m * m);
      for (let b = 0; b < m; b++) for (let a = 0; a < m; a++) {
        const x = c.cx * CHUNK + a * step, z = c.cz * CHUNK + b * step, id = b * m + a;
        let h = this.base(x, z);
        if (c.wsum && c.dist[id] < 1e5) {
          const d = c.dist[id], road = c.hsum[id] / c.wsum[id];
          h += noise2(x / 9, z / 9, 3) * 0.5;
          h = lerp(road + (def.banks ? 0.45 : -0.08), h, smooth(hw + 4, reachR, d));
          h += noise2(x / 5, z / 5, 8) * 0.16 * smooth(hw + 3, hw + 9, d);
          if (d < hw + 2.6) h = road - 0.55;      // sits under the road mesh
        } else h += noise2(x / 9, z / 9, 3) * 0.5;
        c.h[id] = h;
      }
      delete c.wsum; delete c.hsum;
    }
  }

  /* Creeks and rivers cut their beds after the ground is shaped. They pass under the road in culverts. */
  carve() {
    const r = this.def.real; this.waters = []; this.isBridge = new Uint8Array(this.n); this.bridges = []; if (!r) return;
    for (const [list, river] of [[r.creeks, 0], [r.rivers, 1]]) for (const [wide, c] of list) {
      const P = []; let px = -c[0] / 10, pz = c[1] / 10;
      for (let i = 0; i < c.length; i += 2) { const x = -c[i] / 10, z = c[i + 1] / 10, d = Math.hypot(x - px, z - pz), k = Math.max(1, Math.ceil(d / (river ? 8 : 3))); for (let j = i ? 1 : k; j <= k; j++) P.push({ x: lerp(px, x, j / k), z: lerp(pz, z, j / k) }); px = x; pz = z; }
      if (P.length < 4) continue;
      for (const p of P) { p.d = this.roadDist(p.x, p.z); p.y = this.gridH(p.x, p.z) - (river ? 2.6 : 0.95); p.half = river ? Math.min(wide / 2, p.d - this.hw - 9) : 1.7; if (p.d < this.hw + 5) p.half = 0; }
      // Where a river really crosses the road, the road goes over on a bridge.
      let cap = 1e9; const over = [];
      if (river) for (const p of P) { if (p.d > this.hw + 3) continue; const i = this.nearest(p.x, p.z, -1); if (Math.hypot(this.X[i] - p.x, this.Z[i] - p.z) < 4.2 && !over.some(o => Math.abs(o.i - i) < 40)) over.push({ i, x: p.x, z: p.z }); }
      for (const o of over) {
        const near = P.filter(p => Math.hypot(p.x - o.x, p.z - o.z) < wide * 1.6 + 30), run = []; for (let i = Math.max(4, o.i - (wide + 40) / DS | 0); i <= Math.min(this.n - 5, o.i + (wide + 40) / DS); i++) if (near.some(p => Math.hypot(this.X[i] - p.x, this.Z[i] - p.z) < wide / 2 + 6)) run.push(i);
        if (run.length < 3) continue; const a = run[0], b = run[run.length - 1]; if (a < 50 || b * DS > this.finishS - 30) continue; let lo = 1e9; for (let i = a; i <= b; i++) { this.isBridge[i] = 1; lo = Math.min(lo, this.Y[i]); } cap = Math.min(cap, lo - 5.4); this.bridges.push({ a, b, wide }); for (const p of near) p.half = wide / 2;
      }
      const ys = P.map(p => p.y), w = river ? 14 : 4; P.forEach((p, i) => { let s = 0, k = 0; for (let j = Math.max(0, i - w); j <= Math.min(P.length - 1, i + w); j++) { s += ys[j]; k++; } p.y = river ? Math.min(cap, s / k) : Math.min(s / k, ys[i]); });
      for (const p of P) if (p.half > 1) {
        const bank = river ? 16 : 4.6, R = p.half + bank, seen = new Set();
        for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
          const ch = this.chunks.get(this.key(Math.floor(p.x / CHUNK) + a, Math.floor(p.z / CHUNK) + b)); if (!ch || seen.has(ch) || (!river && ch.res < CHUNK_N)) continue; seen.add(ch);
          const m = ch.res + 1, st = CHUNK / ch.res, ox = ch.cx * CHUNK, oz = ch.cz * CHUNK, a0 = Math.max(0, Math.ceil((p.x - R - ox) / st)), a1 = Math.min(ch.res, Math.floor((p.x + R - ox) / st)), b0 = Math.max(0, Math.ceil((p.z - R - oz) / st)), b1 = Math.min(ch.res, Math.floor((p.z + R - oz) / st));
          for (let j = b0; j <= b1; j++) for (let i = a0; i <= a1; i++) { const d = Math.hypot(ox + i * st - p.x, oz + j * st - p.z), id = j * m + i; if (d > R || (ch.dist && ch.dist[id] < this.hw + 4.5 && !(this.bridges.length && this.isBridge[this.nearest(ox + i * st, oz + j * st, -1)]))) continue; const h = lerp(p.y - (river ? 2.5 : 0.45), ch.h[id], smooth(p.half * 0.8, R, d)); if (h < ch.h[id]) ch.h[id] = h; }
        }
      }
      this.waters.push({ river, P });
    }
  }

  gridH(x, z) {
    const cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK);
    const c = this.chunks.get(this.key(cx, cz));
    if (!c) return this.base(x, z);
    const m = c.res + 1, st = CHUNK / c.res;
    const u = (x - cx * CHUNK) / st, v = (z - cz * CHUNK) / st;
    const a = Math.min(u | 0, c.res - 1), b = Math.min(v | 0, c.res - 1), fx = u - a, fz = v - b;
    const h = c.h, i = b * m + a;
    // Same diagonal as the drawn triangles.
    return fx + fz <= 1 ? h[i] + (h[i + 1] - h[i]) * fx + (h[i + m] - h[i]) * fz
      : h[i + m + 1] + (h[i + m] - h[i + m + 1]) * (1 - fx) + (h[i + 1] - h[i + m + 1]) * (1 - fz);
  }
  roadDist(x, z) {
    const cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK);
    const c = this.chunks.get(this.key(cx, cz));
    if (!c || !c.dist) return 200;
    const a = clamp(Math.round((x - cx * CHUNK) / GRID), 0, CHUNK_N), b = clamp(Math.round((z - cz * CHUNK) / GRID), 0, CHUNK_N);
    return Math.min(200, c.dist[b * (CHUNK_N + 1) + a]);
  }

  /* Height of the verge relative to the road, by distance past the road edge. */
  verge(e) {
    if (e <= 0) return 0;
    if (this.def.banks) return e < 0.35 ? e * 0.5 : e < 1.3 ? lerp(0.175, 0.85, (e - 0.35) / 0.95) : 0.85;
    if (this.def.surface === 'tarmac') return -0.07 * Math.min(1, e / 0.7);
    return e < 1.5 ? -0.24 * smooth(0, 1.5, e) : -0.24;
  }

  nearest(x, z, hint) {
    const { X, Z, n } = this;
    let best = hint | 0, bd = 1e12;
    if (hint >= 0) {
      for (let i = Math.max(0, hint - 8); i <= Math.min(n - 1, hint + 8); i++) {
        const q = (X[i] - x) ** 2 + (Z[i] - z) ** 2;
        if (q < bd) { bd = q; best = i; }
      }
    } else {
      for (let i = 0; i < n; i += 4) { const q = (X[i] - x) ** 2 + (Z[i] - z) ** 2; if (q < bd) { bd = q; best = i; } }
      return this.nearest(x, z, best);
    }
    return best;
  }

  /* Road-relative position. Writes {i,f,s,lat} into out. */
  project(x, z, hint, out) {
    let i = this.nearest(x, z, hint);
    const dx = x - this.X[i], dz = z - this.Z[i], h = this.H[i];
    let along = dx * Math.sin(h) + dz * Math.cos(h);
    const lat = dx * this.RX[i] + dz * this.RZ[i];
    along /= Math.max(0.25, 1 + this.K[i] * lat);
    out.i = i; out.lat = lat; out.s = clamp(i * DS + along, 0, this.length);
    return out;
  }

  height(x, z, hint, out) {
    this.project(x, z, hint, out);
    const e = Math.abs(out.lat) - this.hw;
    if (e > 5) return this.gridH(x, z);
    const u = out.s / DS, a = Math.min(u | 0, this.n - 2), f = u - a, deck = this.isBridge && this.isBridge[a]; if (deck && e > 1.05) return this.gridH(x, z);
    // Smooth interpolation keeps crests from feeling faceted.
    const Y = this.Y, y0 = Y[Math.max(0, a - 1)], y1 = Y[a], y2 = Y[a + 1], y3 = Y[Math.min(this.n - 1, a + 2)];
    const yc = y1 + 0.5 * f * (y2 - y0 + f * (2 * y0 - 5 * y1 + 4 * y2 - y3 + f * (3 * (y1 - y2) + y3 - y0)));
    const latc = clamp(out.lat, -this.hw - 2, this.hw + 2);
    const road = yc + latc * lerp(this.B[a], this.B[a + 1], f) + (deck ? 0 : this.verge(e));
    if (e < 2.4) return road;
    return lerp(road, this.gridH(x, z) + 0.05, (e - 2.4) / 2.6);
  }

  surfaceAt(lat, i) {
    if (Math.abs(lat) > this.hw + 0.35) return this.offSurf;
    return this.isIce[i] ? SURF.ice : this.surf;
  }

  /* Shortest-curvature line inside the road, used by the demo driver. */
  racingLine() {
    const { n, X, Z, RX, RZ, hw } = this, m = hw - 1.35;
    const o = new Float32Array(n);
    for (let pass = 0; pass < 260; pass++) for (const st of [8, 3]) for (let i = st; i < n - st; i++) {
      const a = i - st, b = i + st;
      const mx = (X[a] + RX[a] * o[a] + X[b] + RX[b] * o[b]) / 2 - X[i];
      const mz = (Z[a] + RZ[a] * o[a] + Z[b] + RZ[b] * o[b]) / 2 - Z[i];
      o[i] = clamp(o[i] + (mx * RX[i] + mz * RZ[i] - o[i]) * 0.5, -m, m);
    }
    this.line = o;
    const k = new Float32Array(n), st = 4;
    for (let i = st; i < n - st; i++) {
      const p = j => [X[j] + RX[j] * o[j], Z[j] + RZ[j] * o[j]];
      const [ax, az] = p(i - st), [bx, bz] = p(i), [cx, cz] = p(i + st);
      const u = Math.atan2(bx - ax, bz - az), v = Math.atan2(cx - bx, cz - bz);
      let dh = v - u; if (dh > Math.PI) dh -= 2 * Math.PI; if (dh < -Math.PI) dh += 2 * Math.PI;
      k[i] = dh / Math.max(1, Math.hypot(cx - ax, cz - az) / 2);
    }
    this.lineK = k;
  }

  /* Fastest sensible speed at each sample for a given commitment. */
  speedProfile(commit, spec) {
    const grip = f => { if (!spec) return 1; return spec.grip[f === SURF.tarmac ? 1 : f === SURF.snow || f === SURF.ice ? 2 : 0]; }, vmax = spec ? Math.min(56, spec.top[spec.top.length - 1]) : 56, stop = spec ? Math.min(1, spec.brake / 11) : 1;
    const { n } = this, v = new Float32Array(n), g = 9.81, long = spec && spec.wb > 3.8; // big trucks need more room in tight or steep corners
    for (let i = 0; i < n; i++) {
      const mu = this.isIce[i] ? SURF.ice.mu * 1.25 * grip(SURF.ice) : this.surf.mu * grip(this.surf);
      const k = Math.abs(this.lineK[i]), room = long ? lerp(1, 0.52, smooth(0.015, 0.055, k)) : 1; v[i] = Math.min(vmax, Math.sqrt(mu * g * room * commit / Math.max(k, 1e-4)));
    }
    for (const c of this.crests) if (c.jump) for (let i = (c.s - 16) / DS | 0; i < c.s / DS; i++) v[i] = Math.min(v[i], 37);
    for (let i = n - 2; i >= 0; i--) {
      const mu = this.isIce[i] ? SURF.ice.mu * grip(SURF.ice) : this.surf.mu * grip(this.surf);
      v[i] = Math.min(v[i], Math.sqrt(v[i + 1] ** 2 + 2 * Math.max(1, Math.min(mu * g * 0.62, stop * g * 0.9) + (long ? 1.8 * g * Math.min(0, (this.Y[i + 1] - this.Y[i]) / DS) : 0)) * commit * DS));
    }
    return v;
  }

  /* ---- pace notes ---- */
  paceNotes() {
    const NUM = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six' };
    const notes = [], rng = makeRng(this.seed + 31);
    for (const g of this.segs) if (g.t === 'c') {
      const note = {
        s: g.s + g.ramp * 0.3, e: g.s + g.len, kind: 'corner', dir: g.dir, sev: g.sev,
        long: g.mod === 'long', tight: g.mod === 'tightens', opens: g.mod === 'opens',
        cut: g.sev !== 'h' && g.sev <= '4' && rng() < (this.def.real ? 0.14 : 0.3),
      };
      const side = g.dir > 0 ? 'left' : 'right';
      note.say = g.sev === 'h' ? `hairpin ${side}` : `${side} ${NUM[g.sev]}`;
      if (note.long) note.say += ' long';
      if (note.tight) note.say += ' tightens';
      if (note.opens) note.say += ' opens';
      if (note.cut) note.say += ", don't cut";
      notes.push(note);
    }
    for (const c of this.crests) notes.push({ s: c.s - 8, e: c.s + 12, kind: c.jump ? 'jump' : 'crest', say: c.jump ? 'jump' : 'over crest' });
    for (const q of this.ice) notes.push({ s: q.s, e: q.e, kind: 'ice', say: 'caution, ice' });
    notes.sort((a, b) => a.s - b.s);
    notes.push({ s: this.finishS, e: this.finishS + 10, kind: 'finish', say: 'to finish' });
    for (let i = 0; i < notes.length - 1; i++) {
      const gap = notes[i + 1].s - notes[i].e;
      notes[i].gap = Math.max(0, gap);
      notes[i].link = gap < 18 ? 'into' : gap < 34 ? 'and' : '';
      notes[i].dist = gap >= 34 ? Math.max(30, Math.round(gap / (gap > 100 ? 50 : 10)) * (gap > 100 ? 50 : 10)) : 0;
    }
    this.notes = notes;
    this.splits = [this.finishS * 0.34, this.finishS * 0.67];
    // Wall sections: outside of corners on mountain roads.
    this.walls = [];
    if (this.def.walls) for (const g of this.segs) if (g.t === 'c' && (g.sev <= (this.def.real ? '3' : '5') || g.sev === 'h')) {
      // On real roads, rails go only where the ground drops away.
      if (this.def.real) { const i = clamp((g.s + g.len / 2) / DS | 0, 0, this.n - 1), l = g.dir * (this.hw + 30); if (this.gridH(this.X[i] + this.RX[i] * l, this.Z[i] + this.RZ[i] * l) > this.Y[i] - 3) continue; }
      this.walls.push({ a: Math.max(0, (g.s - 6) / DS | 0), b: Math.min(this.n - 1, (g.s + g.len + 14) / DS | 0), side: g.dir });
    }
    for (const b of this.bridges || []) for (const side of [-1, 1]) this.walls.push({ a: Math.max(0, b.a - 3), b: Math.min(this.n - 1, b.b + 3), side });
    this.hasWalls = this.walls.length > 0; this.wallL = new Uint8Array(this.n); this.wallR = new Uint8Array(this.n);
    for (const w of this.walls) for (let i = w.a; i <= w.b; i++) (w.side > 0 ? this.wallR : this.wallL)[i] = 1;
  }
}

/* ---------- West Virginia: one real road per county ---------- */
const CONDITIONS = { summer: 'Summer', autumn: 'Autumn', fog: 'Morning fog', winter: 'Snow', night: 'Night', storm: 'Night storm', day: 'Daylight' };
const COUNTY_SKY = {};
for (const [k, l] of Object.entries({ winter: 'tucker randolph webster preston', night: 'mason mercer logan taylor kanawha wetzel', storm: 'mcdowell braxton', fog: 'fayette monongalia cabell gilmer barbour clay marshall', autumn: 'pocahontas greenbrier pendleton hardy grant hampshire nicholas monroe morgan berkeley mineral raleigh upshur wyoming calhoun jefferson harrison boone' })) for (const c of l.split(' ')) COUNTY_SKY[c] = k;
const REGIONS = ['Northern Panhandle', 'Mountaineer Country', 'Eastern Panhandle', 'Potomac Highlands', 'Mid-Ohio Valley', 'Heart of the state', 'Little Kanawha', 'Metro Valley', 'Mountain Lakes and Greenbrier', 'Hatfield and McCoy coalfields', 'New River and Greenbrier Valley'];
const baseSky = r => r.sky || COUNTY_SKY[r.id] || 'summer';
function countyDef(r, i, cond) {
  if (r.pack) return placeDef(r, i, cond);
  const c = cond && cond !== 'default' ? cond : baseSky(r), snow = c === 'winter', wet = c === 'storm', tar = r.surf === 'p'; let seed = 7; for (const ch of r.id) seed = (seed * 31 + ch.charCodeAt(0)) & 0xffff;
  return { id: r.id, name: r.road, county: r.county, region: r.county + ' County', regionI: i / 5 | 0, surface: snow ? 'snow' : tar ? 'tarmac' : wet || (c === 'fog' && seed % 2) ? 'mud' : seed % 3 ? 'gravel' : 'dirt', off: snow ? 'deep' : 'grass', seed, real: r, cond: c,
    length: r.p.length * 4, hw: snow ? 4.1 : r.cls === 'secondary' ? 4.4 : tar ? 3.9 : 3.8, mix: {}, straights: [], crests: Math.round((tar ? 4 : 6) * r.p.length / 1050), jumps: tar ? 0 : Math.round(2 * r.p.length / 1050), hill: 0, hillF: 1, blend: 15, env: 'wv_' + c, banks: snow, walls: tar && !snow };
}
/* Courses outside West Virginia carry their own look and light. */
const PLACE_NAMES = { hi: 'Hawaii', de: 'Delaware', gl: 'Greenland', aq: 'Antarctica', me: 'Maine', ms: 'Mississippi', mt: 'Montana', ne: 'Nebraska', nh: 'New Hampshire', pr: 'Puerto Rico', ri: 'Rhode Island', sd: 'South Dakota', vt: 'Vermont', wy: 'Wyoming' };
const PLACE_SKIES = { hi: 'day night storm', de: 'day night storm', pr: 'day night storm', gl: 'day night', aq: 'day night', ms: 'day fog night storm', me: 'day autumn fog winter night storm', nh: 'day autumn fog winter night storm', vt: 'day autumn fog winter night storm', ri: 'day autumn fog winter night storm' };
const placeSkies = r => (PLACE_SKIES[r.pack] || 'day fog winter night storm').split(' ');
function placeDef(r, i, cond) {
  const c = placeSkies(r).includes(cond) ? cond : baseSky(r), snow = c === 'winter', ice = r.surf === 'i', tar = r.surf === 'p'; let seed = 7; for (const ch of r.id) seed = (seed * 31 + ch.charCodeAt(0)) & 0xffff; const N = r.p ? r.p.length : r.n, L = N / 1050, red = r.pack === 'hi' || r.pack === 'pr' || (r.env === 'dixie' && seed % 3 !== 0);
  return { id: r.id, name: r.road, county: r.county, region: r.county + ', ' + PLACE_NAMES[r.pack], pack: r.pack, surface: ice || snow ? 'snow' : tar ? 'tarmac' : c === 'storm' ? 'mud' : red ? 'dirt' : 'gravel', off: ice ? 'neve' : snow ? 'deep' : r.pack === 'aq' || r.env === 'lava' ? 'bush' : 'grass', seed, real: r, cond: c, look: r.env,
    length: N * 4, hw: ice ? 5.2 : snow ? 4.1 : 3.9, mix: {}, straights: [], crests: Math.round((ice ? 7 : tar ? 4 : 6) * L), jumps: Math.round((tar ? 0 : ice ? 3 : 2) * L), hill: 0, hillF: 1, blend: 15, env: r.env + (c === 'day' ? '' : '_' + c), banks: snow, walls: tar && !snow, flags: ice, lines: r.pack !== 'gl', water: r.wl !== undefined ? r.wl : typeof r.sea === 'number' || (r.g && r.g[5] < -1 && r.env !== 'ice') ? -0.25 : undefined };
}
/* Path only, for maps. */
function pathOf(r) { let e = 0, n = 0; const X = [], Z = []; for (let i = 0; i < r.p.length; i += 2) { e += r.p[i]; n += r.p[i + 1]; X.push(-e / 10); Z.push(n / 10); } return { X, Z, n: X.length, finishS: (X.length - 1) * 8 - 215, north: true }; }
