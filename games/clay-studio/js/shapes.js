// Clay Studio. Produced by Jack Orville Rose Jr.
// Clay piece shapes. Every shape is an indexed mesh dense enough to sculpt with a finger.
export function computeNormals(pos, idx, out) {
  const n = out || new Float32Array(pos.length); n.fill(0);
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3;
    const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
    const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    n[a] += x; n[a + 1] += y; n[a + 2] += z; n[b] += x; n[b + 1] += y; n[b + 2] += z; n[c] += x; n[c + 1] += y; n[c + 2] += z;
  }
  for (let i = 0; i < n.length; i += 3) {
    const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l;
  }
  return n;
}

function ico(sub) {
  const t = (1 + Math.sqrt(5)) / 2;
  let v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]];
  let f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for (let s = 0; s < sub; s++) {
    const cache = new Map(), nf = [];
    const mid = (a, b) => {
      const k = a < b ? a + '_' + b : b + '_' + a;
      if (!cache.has(k)) { cache.set(k, v.length); v.push([(v[a][0] + v[b][0]) / 2, (v[a][1] + v[b][1]) / 2, (v[a][2] + v[b][2]) / 2]); }
      return cache.get(k);
    };
    for (const [a, b, c] of f) { const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a); nf.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]); }
    f = nf;
  }
  v = v.map(p => { const l = Math.hypot(...p); return [p[0] / l, p[1] / l, p[2] / l]; });
  return { v, f };
}
const pack = (v, f) => ({ pos: new Float32Array(v.flat()), idx: new Uint32Array(f.flat()) });

function ball(sub = 3) { const { v, f } = ico(sub); return pack(v.map(p => p.map(x => x * 0.5)), f); }

function box(h, r) { // rounded box with half sizes h and corner radius r
  const { v, f } = ico(3);
  return pack(v.map(d => {
    const k = Math.min(h[0] / Math.abs(d[0] || 1e-9), h[1] / Math.abs(d[1] || 1e-9), h[2] / Math.abs(d[2] || 1e-9));
    const q = d.map(x => x * k), c = q.map((x, i) => Math.max(-(h[i] - r), Math.min(h[i] - r, x)));
    const e = [q[0] - c[0], q[1] - c[1], q[2] - c[2]], l = Math.hypot(...e) || 1;
    return [c[0] + e[0] / l * r, c[1] + e[1] / l * r, c[2] + e[2] / l * r];
  }), f);
}

function lathe(profile, seg = 18) { // profile: [radius, y] from bottom pole to top pole
  const v = [[0, profile[0][1], 0]], f = [], rings = profile.length - 2;
  for (let i = 1; i <= rings; i++) for (let s = 0; s < seg; s++) {
    const a = s / seg * Math.PI * 2; v.push([Math.cos(a) * profile[i][0], profile[i][1], Math.sin(a) * profile[i][0]]);
  }
  const top = v.length; v.push([0, profile[profile.length - 1][1], 0]);
  const at = (r, s) => 1 + r * seg + (s % seg);
  for (let s = 0; s < seg; s++) {
    f.push([0, at(0, s), at(0, s + 1)]);
    for (let r = 0; r < rings - 1; r++) f.push([at(r, s), at(r + 1, s), at(r + 1, s + 1)], [at(r, s), at(r + 1, s + 1), at(r, s + 1)]);
    f.push([top, at(rings - 1, s + 1), at(rings - 1, s)]);
  }
  return pack(v, f);
}

function sausage() { // capsule: radius 0.25, total height 1
  const p = [[0, -0.5]];
  for (let i = 1; i <= 5; i++) { const a = i / 5 * Math.PI / 2; p.push([Math.sin(a) * 0.25, -0.25 - Math.cos(a) * 0.25]); }
  for (let i = 1; i <= 4; i++) p.push([0.25, -0.25 + i / 5 * 0.5]);
  for (let i = 0; i <= 4; i++) { const a = i / 5 * Math.PI / 2; p.push([Math.cos(a) * 0.25, 0.25 + Math.sin(a) * 0.25]); }
  p.push([0, 0.5]);
  return lathe(p);
}

function cone() {
  const p = [[0, -0.5], [0.25, -0.5], [0.42, -0.49], [0.5, -0.43], [0.49, -0.36]];
  for (let i = 1; i <= 7; i++) p.push([0.49 - i / 8 * 0.42, -0.36 + i / 8 * 0.78]);
  p.push([0.07, 0.44], [0.04, 0.48], [0, 0.5]);
  return lathe(p);
}

function ring(R = 0.36, r = 0.14, seg = 24, tube = 12) {
  const v = [], f = [];
  for (let i = 0; i < seg; i++) for (let j = 0; j < tube; j++) {
    const a = i / seg * Math.PI * 2, b = j / tube * Math.PI * 2, k = R + r * Math.cos(b);
    v.push([Math.cos(a) * k, r * Math.sin(b), Math.sin(a) * k]);
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < tube; j++) {
    const a = i * tube + j, b = ((i + 1) % seg) * tube + j, c = ((i + 1) % seg) * tube + (j + 1) % tube, d = i * tube + (j + 1) % tube;
    f.push([a, d, c], [a, c, b]);
  }
  return pack(v, f);
}

// Toy bricks: a sharp-edged box with studs on top. w studs wide (x), d studs deep (z); 0.4 per stud, 0.48 tall.
function merge(list) {
  let n = 0, m = 0; for (const g of list) { n += g.pos.length; m += g.idx.length; }
  const pos = new Float32Array(n), idx = new Uint32Array(m); let o = 0, io = 0;
  for (const g of list) { pos.set(g.pos, o); for (let i = 0; i < g.idx.length; i++) idx[io + i] = g.idx[i] + o / 3; o += g.pos.length; io += g.idx.length; }
  return { pos, idx };
}
function brick(w, d) {
  const list = [box([w * 0.2, 0.24, d * 0.2], 0.03)], stud = lathe([[0, 0], [0.1, 0], [0.125, 0.004], [0.125, 0.08], [0.105, 0.095], [0, 0.095]], 12);
  for (let x = 0; x < w; x++) for (let z = 0; z < d; z++) { const pos = new Float32Array(stud.pos); for (let i = 0; i < pos.length; i += 3) { pos[i] += (x - (w - 1) / 2) * 0.4; pos[i + 1] += 0.232; pos[i + 2] += (z - (d - 1) / 2) * 0.4; } list.push({ pos, idx: stud.idx }); }
  return merge(list);
}
export const SHAPES = { brick11: brick(1, 1), brick21: brick(2, 1), brick12: brick(1, 2), brick22: brick(2, 2), brick14: brick(1, 4), brick24: brick(2, 4), ball: ball(3), dot: ball(1), sausage: sausage(), slab: box([0.5, 0.15, 0.5], 0.1), block: box([0.5, 0.5, 0.5], 0.14), cone: cone(), ring: ring(),
  tube: lathe([[0, -0.5], [0.2, -0.5], [0.25, -0.46], [0.25, -0.25], [0.25, 0], [0.25, 0.25], [0.25, 0.46], [0.2, 0.5], [0, 0.5]]),
  drop: lathe([[0, -0.5], [0.18, -0.45], [0.28, -0.32], [0.3, -0.2], [0.27, -0.05], [0.2, 0.1], [0.13, 0.25], [0.07, 0.38], [0.03, 0.46], [0, 0.5]]),
  disc: lathe([[0, -0.08], [0.3, -0.08], [0.46, -0.07], [0.5, 0], [0.46, 0.07], [0.3, 0.08], [0, 0.08]]),
  dome: lathe([[0, 0], [0.25, 0], [0.47, 0], [0.5, 0.04], ...[1, 2, 3, 4, 5].map(i => [Math.cos(i / 6 * Math.PI / 2) * 0.5, 0.04 + Math.sin(i / 6 * Math.PI / 2) * 0.46]), [0, 0.5]]) };
for (const k in SHAPES) SHAPES[k].nor = computeNormals(SHAPES[k].pos, SHAPES[k].idx);

// Ground: (n+1)^2 grid of heights over a size x size square
export function gridGeo(n, size, h) {
  const pos = new Float32Array((n + 1) * (n + 1) * 3), idx = new Uint32Array(n * n * 6);
  for (let z = 0, i = 0; z <= n; z++) for (let x = 0; x <= n; x++, i++) {
    pos[i * 3] = (x / n - 0.5) * size; pos[i * 3 + 1] = h ? h[i] : 0; pos[i * 3 + 2] = (z / n - 0.5) * size;
  }
  for (let z = 0, k = 0; z < n; z++) for (let x = 0; x < n; x++) {
    const a = z * (n + 1) + x, b = a + 1, c = a + n + 1, d = c + 1;
    idx[k++] = a; idx[k++] = c; idx[k++] = b; idx[k++] = b; idx[k++] = c; idx[k++] = d;
  }
  return { pos, idx };
}
// Rolling hills, flat in the middle so there is a stage to act on. tools/clay_common.py uses the same formula.
export function hillHeight(x, z, amp, seed) {
  const r = Math.hypot(x, z), k = Math.min(1, Math.max(0, (r - 4) / 6)), e = k * k * (3 - 2 * k);
  return amp * e * (Math.sin(x * 0.33 + seed) * Math.cos(z * 0.29 + seed * 1.7) * 0.6 + Math.sin(x * 0.71 + z * 0.53 + seed * 2.3) * 0.25 + 0.35);
}
