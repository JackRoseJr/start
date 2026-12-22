// Organic modeller: blends simple shapes into one smooth surface, then meshes it
// (surface nets). When the shapes name bones, skin weights come from the same blend.
import * as THREE from 'three';

const col = new THREE.Color();
const ident = [1, 0, 0, 0, 1, 0, 0, 0, 1];

function prep(p, bones) {
  col.set(p.c ?? 0xffffff);
  const q = { ...p, cr: col.r, cg: col.g, cb: col.b, k: p.k ?? .06, bone: bones ? Math.max(0, bones.indexOf(p.bone)) : 0 };
  if (p.rot) {
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...p.rot)).transpose().elements;
    q.m = [m[0], m[4], m[8], m[1], m[5], m[9], m[2], m[6], m[10]];
  } else q.m = null;
  if (q.t === 'cap') {
    q.b = p.b ?? p.a; q.r2 = p.r2 ?? p.r;
    q.dx = q.b[0] - q.a[0]; q.dy = q.b[1] - q.a[1]; q.dz = q.b[2] - q.a[2];
    q.il = 1 / Math.max(1e-9, q.dx * q.dx + q.dy * q.dy + q.dz * q.dz);
    q.ext = Math.max(q.r, q.r2);
  } else q.ext = Math.max(...q.r) + (q.round || 0);
  return q;
}

function dist(q, x, y, z) {
  let px = x - q.a[0], py = y - q.a[1], pz = z - q.a[2];
  if (q.t === 'cap') {
    let h = (px * q.dx + py * q.dy + pz * q.dz) * q.il; h = h < 0 ? 0 : h > 1 ? 1 : h;
    px -= q.dx * h; py -= q.dy * h; pz -= q.dz * h;
    return Math.sqrt(px * px + py * py + pz * pz) - (q.r + (q.r2 - q.r) * h);
  }
  if (q.m) { const m = q.m, a = px, b = py, c = pz; px = m[0] * a + m[1] * b + m[2] * c; py = m[3] * a + m[4] * b + m[5] * c; pz = m[6] * a + m[7] * b + m[8] * c; }
  const r = q.r;
  if (q.t === 'e') {
    const ax = px / r[0], ay = py / r[1], az = pz / r[2];
    const k0 = Math.sqrt(ax * ax + ay * ay + az * az);
    if (k0 < 1e-6) return -Math.min(r[0], r[1], r[2]);
    const bx = ax / r[0], by = ay / r[1], bz = az / r[2];
    return k0 * (k0 - 1) / Math.sqrt(bx * bx + by * by + bz * bz);
  }
  // rounded box
  const e = q.round ?? .03;
  const qx = Math.abs(px) - r[0] + e, qy = Math.abs(py) - r[1] + e, qz = Math.abs(pz) - r[2] + e;
  const mx = Math.max(qx, 0), my = Math.max(qy, 0), mz = Math.max(qz, 0);
  return Math.sqrt(mx * mx + my * my + mz * mz) + Math.min(Math.max(qx, qy, qz), 0) - e;
}

export function blob(prims, { cell = .03, bones = null, disp = null, dispAmp = 0, paint = null, soft = .018, skin = .045 } = {}) {
  const P = prims.map(p => prep(p, bones)), n = P.length;
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const q of P) if (!q.sub) for (let i = 0; i < 3; i++) {
    const e = q.ext + dispAmp;
    lo[i] = Math.min(lo[i], q.a[i] - e, (q.b?.[i] ?? q.a[i]) - e); hi[i] = Math.max(hi[i], q.a[i] + e, (q.b?.[i] ?? q.a[i]) + e);
  }
  const pad = cell * 3; for (let i = 0; i < 3; i++) { lo[i] -= pad; hi[i] += pad; }
  const f = (x, y, z) => {
    let d = 1e3;
    for (let i = 0; i < n; i++) {
      const q = P[i]; let e = dist(q, x, y, z); const k = q.k;
      if (q.sub) { e = -e; const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.max(d, e) + h * h * k * .25; }
      else if (d > 900) d = e; else { const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * .25; }
    }
    return disp ? d + disp(x, y, z) : d;
  };
  const N = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / cell) + 1), [nx, ny, nz] = N;
  const vals = new Float32Array(nx * ny * nz), B = 4, rad = B * cell * 1.9 + dispAmp;
  for (let bz = 0; bz < nz; bz += B) for (let by = 0; by < ny; by += B) for (let bx = 0; bx < nx; bx += B) {
    const c = f(lo[0] + (bx + 1.5) * cell, lo[1] + (by + 1.5) * cell, lo[2] + (bz + 1.5) * cell), far = Math.abs(c) > rad;
    for (let z = bz; z < Math.min(bz + B, nz); z++) for (let y = by; y < Math.min(by + B, ny); y++) for (let x = bx; x < Math.min(bx + B, nx); x++)
      vals[x + nx * (y + ny * z)] = far ? c : f(lo[0] + x * cell, lo[1] + y * cell, lo[2] + z * cell);
  }
  const idx = new Int32Array(nx * ny * nz).fill(-1), pos = [], tri = [];
  const sx = 1, sy = nx, sz = nx * ny, cor = [0, sx, sy, sx + sy, sz, sx + sz, sy + sz, sx + sy + sz];
  const edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    const o = x + sy * y + sz * z; let m = 0; for (let i = 0; i < 8; i++) if (vals[o + cor[i]] < 0) m |= 1 << i;
    if (m === 0 || m === 255) continue;
    let ax = 0, ay = 0, az = 0, c = 0;
    for (const [i, j] of edges) if (((m >> i) & 1) !== ((m >> j) & 1)) {
      const a = vals[o + cor[i]], b = vals[o + cor[j]], t = a / (a - b);
      ax += (i & 1) + ((j & 1) - (i & 1)) * t; ay += ((i >> 1) & 1) + (((j >> 1) & 1) - ((i >> 1) & 1)) * t; az += (i >> 2) + ((j >> 2) - (i >> 2)) * t; c++;
    }
    idx[o] = pos.length / 3; pos.push(lo[0] + (x + ax / c) * cell, lo[1] + (y + ay / c) * cell, lo[2] + (z + az / c) * cell);
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? tri.push(a, c, b, a, d, c) : tri.push(a, b, c, a, c, d); };
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const o = x + sy * y + sz * z, s = vals[o] < 0;
    if (s !== vals[o + sx] < 0) quad(idx[o - sy - sz], idx[o - sz], idx[o], idx[o - sy], !s);
    if (s !== vals[o + sy] < 0) quad(idx[o - sx - sz], idx[o - sx], idx[o], idx[o - sz], !s);
    if (s !== vals[o + sz] < 0) quad(idx[o - sx - sy], idx[o - sy], idx[o], idx[o - sx], !s);
  }
  const nv = pos.length / 3, nor = new Float32Array(nv * 3), clr = new Float32Array(nv * 3), e = cell * .6;
  const si = bones && new Uint16Array(nv * 4), sw = bones && new Float32Array(nv * 4), D = new Float32Array(n), acc = bones && new Float32Array(bones.length);
  const out = [0, 0, 0];
  for (let i = 0; i < nv; i++) {
    const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
    const a = f(x + e, y - e, z - e), b = f(x - e, y - e, z + e), c = f(x - e, y + e, z - e), d = f(x + e, y + e, z + e);
    let gx = a - b - c + d, gy = -a - b + c + d, gz = -a + b - c + d; const l = Math.hypot(gx, gy, gz) || 1;
    gx /= l; gy /= l; gz /= l; nor[i * 3] = gx; nor[i * 3 + 1] = gy; nor[i * 3 + 2] = gz;
    let dm = 1e9; for (let j = 0; j < n; j++) { D[j] = P[j].sub ? 1e9 : dist(P[j], x, y, z); if (D[j] < dm) dm = D[j]; }
    let r = 0, g = 0, bl = 0, w = 0;
    for (let j = 0; j < n; j++) { const q = Math.exp(-(D[j] - dm) / soft); if (q > .002) { r += P[j].cr * q; g += P[j].cg * q; bl += P[j].cb * q; w += q; } }
    out[0] = r / w; out[1] = g / w; out[2] = bl / w; if (paint) paint(x, y, z, out, gx, gy, gz);
    clr[i * 3] = out[0]; clr[i * 3 + 1] = out[1]; clr[i * 3 + 2] = out[2];
    if (bones) {
      acc.fill(0); for (let j = 0; j < n; j++) if (!P[j].sub) acc[P[j].bone] += Math.exp(-(D[j] - dm) / skin);
      let s = 0; for (let k = 0; k < 4; k++) { let m = 0, mi = 0; for (let j = 0; j < acc.length; j++) if (acc[j] > m) { m = acc[j]; mi = j; } si[i * 4 + k] = mi; sw[i * 4 + k] = m; s += m; acc[mi] = 0; }
      for (let k = 0; k < 4; k++) sw[i * 4 + k] /= s;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(clr, 3));
  if (bones) { geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); }
  geo.setIndex(tri); return geo;
}

// shorthand builders
export const S = (x, y, z, r, c, o) => ({ t: 'cap', a: [x, y, z], r, c, ...o });
export const C = (a, b, r, r2, c, o) => ({ t: 'cap', a, b, r, r2, c, ...o });
export const E = (x, y, z, rx, ry, rz, c, o) => ({ t: 'e', a: [x, y, z], r: [rx, ry, rz], c, ...o });
export const X = (x, y, z, rx, ry, rz, c, o) => ({ t: 'b', a: [x, y, z], r: [rx, ry, rz], c, ...o });
// mirror prims across x; bone names ending in L become R
export const mir = list => list.flatMap(p => {
  const q = { ...p, a: [-p.a[0], p.a[1], p.a[2]] }; if (p.b) q.b = [-p.b[0], p.b[1], p.b[2]];
  if (p.rot) q.rot = [p.rot[0], -p.rot[1], -p.rot[2]]; if (p.bone) q.bone = p.bone.replace(/L$/, 'R'); return [p, q];
});
void ident;
