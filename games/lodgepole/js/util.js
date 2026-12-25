import * as THREE from 'three';
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const hash2 = (x, y) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const P = new Uint8Array(512), G = new Float32Array(512); { const r = rng(1337), p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = r() * (i + 1) | 0;[p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; for (let i = 0; i < 256; i++) { const a = i / 256 * 6.2831853; G[i * 2] = Math.cos(a); G[i * 2 + 1] = Math.sin(a); } }
export function noise(x, y) { // gradient noise about -1..1
  const X = Math.floor(x), Y = Math.floor(y); x -= X; y -= Y; const a = X & 255, b = Y & 255, u = x * x * x * (x * (x * 6 - 15) + 10), v = y * y * y * (y * (y * 6 - 15) + 10);
  const g = (h, dx, dy) => G[h * 2] * dx + G[h * 2 + 1] * dy, A = P[a] + b, B = P[a + 1] + b;
  const n0 = g(P[A], x, y), n1 = g(P[B], x - 1, y), n2 = g(P[A + 1], x, y - 1), n3 = g(P[B + 1], x - 1, y - 1);
  return (n0 + u * (n1 - n0) + v * (n2 + u * (n3 - n2) - n0 - u * (n1 - n0))) * 1.5;
}
export function fbm(x, y, o = 4, g = .5) { let s = 0, a = 1, n = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y); n += a; a *= g; const t = x * 1.6 + y * 1.2; y = -x * 1.2 + y * 1.6; x = t + 3.7; } return s / n; }
export function ridge(x, y, o = 5) { let s = 0, a = 1, n = 0, w = 1; for (let i = 0; i < o; i++) { let v = 1 - Math.abs(noise(x, y)); v *= v; s += v * a * w; n += a; w = clamp(v * 1.6); a *= .5; const t = x * 1.6 + y * 1.2; y = -x * 1.2 + y * 1.6; x = t + 1.9; } return s / n; }
export function merge(list) { // [{geo,mat4?}] -> one indexed geometry; keeps position,normal,uv,color and any attribute on the first
  const names = Object.keys(list[0].geo.attributes); let nv = 0, ni = 0; for (const { geo } of list) { nv += geo.attributes.position.count; ni += geo.index ? geo.index.count : geo.attributes.position.count; }
  const out = new THREE.BufferGeometry(), idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let o = 0, k = 0; const arr = {}; for (const n of names) arr[n] = new Float32Array(nv * list[0].geo.attributes[n].itemSize);
  const v = new THREE.Vector3(), nm = new THREE.Matrix3();
  for (const { geo, m } of list) {
    const c = geo.attributes.position.count; if (m) nm.getNormalMatrix(m);
    for (const n of names) { const a = geo.attributes[n], s = list[0].geo.attributes[n].itemSize, d = arr[n]; if (!a) { d.fill(1, o * s, (o + c) * s); continue; } if (m && n === 'position') for (let i = 0; i < c; i++) { v.fromBufferAttribute(a, i).applyMatrix4(m).toArray(d, (o + i) * 3); } else if (m && n === 'normal') for (let i = 0; i < c; i++) { v.fromBufferAttribute(a, i).applyMatrix3(nm).normalize().toArray(d, (o + i) * 3); } else for (let i = 0; i < c * s; i++) d[o * s + i] = a.array[i]; }
    const flip = m && m.determinant() < 0; if (geo.index) { const q = geo.index.array; for (let i = 0; i < q.length; i += 3) { idx[k++] = q[i] + o; idx[k++] = q[i + (flip ? 2 : 1)] + o; idx[k++] = q[i + (flip ? 1 : 2)] + o; } } else for (let i = 0; i < c; i++) idx[k++] = i + o; o += c;
  }
  for (const n of names) out.setAttribute(n, new THREE.BufferAttribute(arr[n], list[0].geo.attributes[n].itemSize)); out.setIndex(new THREE.BufferAttribute(idx, 1)); return out;
}
export const mat4 = (px = 0, py = 0, pz = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(new THREE.Vector3(px, py, pz), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz));
export class Geo { // tiny mesh builder: position, normal, uv, color, extra scalar
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.s = []; this.i = []; }
  v(x, y, z, nx, ny, nz, u, v, c = 1, s = 0) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.u.push(u, v); if (c.length) this.c.push(...c); else this.c.push(c, c, c); this.s.push(s); return this.p.length / 3 - 1; }
  tri(a, b, c) { this.i.push(a, b, c); } quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  build(sway) { const g = new THREE.BufferGeometry(), F = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n); g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('uv', F(this.u, 2)); g.setAttribute('color', F(this.c, 3)); if (sway) g.setAttribute('aS', F(this.s, 1)); g.setIndex(this.i); return g; }
}
export function tube(G, pts, rad, seg, uvs = [1, 1], col = () => 1, sway = () => 0, cap = false) { // pts: Vector3[]; rad: number[]
  let N = new THREE.Vector3(1, 0, 0), B = new THREE.Vector3(), T = new THREE.Vector3(), d = new THREE.Vector3(); const rows = []; let L = 0;
  for (let i = 0; i < pts.length; i++) {
    T.copy(pts[Math.min(i + 1, pts.length - 1)]).sub(pts[Math.max(i - 1, 0)]).normalize(); if (i === 0 && Math.abs(T.x) > .9) N.set(0, 0, 1); N.addScaledVector(T, -N.dot(T)).normalize(); B.crossVectors(T, N); if (i) L += pts[i].distanceTo(pts[i - 1]); const row = [];
    for (let j = 0; j <= seg; j++) { const a = j / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); d.set(0, 0, 0).addScaledVector(N, c).addScaledVector(B, s); const t = i / (pts.length - 1), r = rad[i] * (typeof rad.f === 'function' ? rad.f(t, a) : 1); row.push(G.v(pts[i].x + d.x * r, pts[i].y + d.y * r, pts[i].z + d.z * r, d.x, d.y, d.z, j / seg * uvs[0], L * uvs[1], col(t, a), sway(t))); }
    rows.push(row);
  }
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < seg; j++) G.quad(rows[i][j], rows[i][j + 1], rows[i + 1][j + 1], rows[i + 1][j]);
  if (cap) { const e = pts.length - 1; T.copy(pts[e]).sub(pts[e - 1]).normalize(); const c0 = G.v(pts[e].x, pts[e].y, pts[e].z, T.x, T.y, T.z, .5, .5, col(1, 0), sway(1)); const r = rows[e].map((k, j) => G.v(G.p[k * 3], G.p[k * 3 + 1], G.p[k * 3 + 2], T.x, T.y, T.z, .5 + .5 * Math.cos(j / seg * 6.283), .5 + .5 * Math.sin(j / seg * 6.283), col(1, 0), sway(1))); for (let j = 0; j < seg; j++) G.tri(c0, r[j], r[j + 1]); }
}
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
