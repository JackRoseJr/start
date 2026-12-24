// Sculpts smooth toy-like bodies out of blended blobs, then rigs them to bones.
import * as THREE from 'three';
const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
const D = Math.PI / 180;
function rotM(rot) { const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rot[0] * D, rot[1] * D, rot[2] * D)); const e = m.elements; return [e[0], e[1], e[2], e[4], e[5], e[6], e[8], e[9], e[10]]; }
// a, b: ends of a tapered capsule; c, s: centre and radii
export const cap = (bone, col, a, b, r, r2 = r, o = {}) => ({ t: 0, bone, col, a, b, r, r2, ...o });
export const ell = (bone, col, c, s, o = {}) => ({ t: 1, bone, col, c, s: typeof s === 'number' ? [s, s, s] : s, ...o });
export const box = (bone, col, c, s, r, o = {}) => ({ t: 2, bone, col, c, s, r, ...o });
const flip = v => [-v[0], v[1], v[2]];
const swap = b => b.endsWith('L') ? b.slice(0, -1) + 'R' : b;
export function mir(list) {
  const out = [...list];
  for (const p of list) { const q = { ...p, bone: swap(p.bone) }; if (q.a) { q.a = flip(q.a); q.b = flip(q.b); } if (q.c) q.c = flip(q.c); if (q.rot) q.rot = [q.rot[0], -q.rot[1], -q.rot[2]]; out.push(q); }
  return out;
}
function prep(p) {
  const q = { ...p, k: p.k ?? .08 };
  if (p.t === 0) {
    const m = Math.max(p.r, p.r2); q.lo = [0, 1, 2].map(i => Math.min(p.a[i], p.b[i]) - m); q.hi = [0, 1, 2].map(i => Math.max(p.a[i], p.b[i]) + m);
    q.d = [0, 1, 2].map(i => p.b[i] - p.a[i]); q.ib = 1 / Math.max(1e-6, q.d[0] ** 2 + q.d[1] ** 2 + q.d[2] ** 2);
  } else {
    const m = p.rot ? Math.max(...p.s) : 0; q.lo = [0, 1, 2].map(i => p.c[i] - (m || p.s[i])); q.hi = [0, 1, 2].map(i => p.c[i] + (m || p.s[i]));
    if (p.rot) q.m = rotM(p.rot);
  }
  return q;
}
function dist(p, x, y, z) {
  if (p.t === 0) {
    const a = p.a, d = p.d; x -= a[0]; y -= a[1]; z -= a[2];
    let t = (x * d[0] + y * d[1] + z * d[2]) * p.ib; t = t < 0 ? 0 : t > 1 ? 1 : t;
    x -= d[0] * t; y -= d[1] * t; z -= d[2] * t;
    return Math.sqrt(x * x + y * y + z * z) - (p.r + (p.r2 - p.r) * t);
  }
  const c = p.c, s = p.s; x -= c[0]; y -= c[1]; z -= c[2];
  if (p.m) { const m = p.m, X = m[0] * x + m[1] * y + m[2] * z, Y = m[3] * x + m[4] * y + m[5] * z; z = m[6] * x + m[7] * y + m[8] * z; x = X; y = Y; }
  if (p.t === 1) {
    const a = x / s[0], b = y / s[1], e = z / s[2], k0 = Math.sqrt(a * a + b * b + e * e);
    if (k0 < 1e-4) return -Math.min(s[0], s[1], s[2]);
    const f = a / s[0], g = b / s[1], h = e / s[2]; return k0 * (k0 - 1) / Math.sqrt(f * f + g * g + h * h);
  }
  const r = p.r, qx = Math.abs(x) - s[0] + r, qy = Math.abs(y) - s[1] + r, qz = Math.abs(z) - s[2] + r;
  const ax = Math.max(qx, 0), ay = Math.max(qy, 0), az = Math.max(qz, 0);
  return Math.sqrt(ax * ax + ay * ay + az * az) + Math.min(Math.max(qx, qy, qz), 0) - r;
}
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / (k || 1); return Math.min(a, b) - h * h * k * .25; };
const cols = new Map();
export const C = h => { let c = cols.get(h); if (!c) { const q = new THREE.Color(h); c = [q.r, q.g, q.b]; cols.set(h, c); } return c; };

export class Builder {
  constructor(bones) { this.bones = bones; this.ix = Object.fromEntries(bones.map((b, i) => [b[0], i])); this.pos = []; this.nor = []; this.col = []; this.mat = []; this.si = []; this.sw = []; this.idx = []; }
  // A blended lump of clay
  blob({ prims, cell, paint, soft = .06, sharp = 55, rough = .55, kind = 0 }) {
    const ps = prims.map(prep), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (const p of ps) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p.lo[i]); hi[i] = Math.max(hi[i], p.hi[i]); }
    for (let i = 0; i < 3; i++) { lo[i] -= cell * 3; hi[i] += cell * 3; }
    const nx = Math.ceil((hi[0] - lo[0]) / cell) + 1, ny = Math.ceil((hi[1] - lo[1]) / cell) + 1, nz = Math.ceil((hi[2] - lo[2]) / cell) + 1, nxy = nx * ny;
    const f = new Float32Array(nxy * nz).fill(9);
    for (const p of ps) {
      const m = p.k + cell * 2.5, a = [0, 1, 2].map(i => Math.max(0, Math.floor((p.lo[i] - m - lo[i]) / cell))), n = [nx, ny, nz], b = [0, 1, 2].map(i => Math.min(n[i] - 1, Math.ceil((p.hi[i] + m - lo[i]) / cell)));
      for (let k = a[2]; k <= b[2]; k++) for (let j = a[1]; j <= b[1]; j++) for (let i = a[0], o = i + j * nx + k * nxy; i <= b[0]; i++, o++) {
        const d = dist(p, lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell);
        f[o] = p.cut ? -smin(-f[o], d, p.k) : smin(f[o], d, p.k);
      }
    }
    const samp = (x, y, z) => {
      x = (x - lo[0]) / cell; y = (y - lo[1]) / cell; z = (z - lo[2]) / cell;
      const i = Math.max(0, Math.min(nx - 2, x | 0)), j = Math.max(0, Math.min(ny - 2, y | 0)), k = Math.max(0, Math.min(nz - 2, z | 0)); x -= i; y -= j; z -= k;
      const o = i + j * nx + k * nxy, L = (a, b, t) => a + (b - a) * t;
      return L(L(L(f[o], f[o + 1], x), L(f[o + nx], f[o + nx + 1], x), y), L(L(f[o + nxy], f[o + nxy + 1], x), L(f[o + nxy + nx], f[o + nxy + nx + 1], x), y), z);
    };
    const vid = new Int32Array(nxy * nz).fill(-1), base = this.pos.length / 3; let n = 0;
    const off = [0, 1, nx, nx + 1, nxy, nxy + 1, nxy + nx, nxy + nx + 1], E = [0, 1, 0, 2, 0, 4, 1, 3, 1, 5, 2, 3, 2, 6, 3, 7, 4, 5, 4, 6, 5, 7, 6, 7], g = new Float32Array(8);
    const solid = ps.filter(p => !p.cut), pb = solid.map(p => this.ix[p.bone]), pc = solid.map(p => C(p.col)), dd = new Float32Array(solid.length), bw = new Float32Array(this.bones.length);
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const o = i + j * nx + k * nxy; let mask = 0;
      for (let q = 0; q < 8; q++) { g[q] = f[o + off[q]]; if (g[q] < 0) mask |= 1 << q; }
      if (!mask || mask === 255) continue;
      let x = 0, y = 0, z = 0, c = 0;
      for (let e = 0; e < 24; e += 2) { const a = E[e], b = E[e + 1]; if ((g[a] < 0) === (g[b] < 0)) continue; const t = g[a] / (g[a] - g[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; c++; }
      x = lo[0] + (i + x / c) * cell; y = lo[1] + (j + y / c) * cell; z = lo[2] + (k + z / c) * cell;
      let X = samp(x + cell, y, z) - samp(x - cell, y, z), Y = samp(x, y + cell, z) - samp(x, y - cell, z), Z = samp(x, y, z + cell) - samp(x, y, z - cell); const l = Math.hypot(X, Y, Z) || 1; X /= l; Y /= l; Z /= l;
      const h1 = cell * 2.2, h2 = cell * 5; let ao = Math.min(1, Math.max(0, samp(x + X * h1, y + Y * h1, z + Z * h1) / h1)) * .5 + Math.min(1, Math.max(0, samp(x + X * h2, y + Y * h2, z + Z * h2) / h2)) * .5;
      ao = .42 + .58 * ao;
      let dm = 1e9; for (let q = 0; q < solid.length; q++) { dd[q] = dist(solid[q], x, y, z); if (dd[q] < dm) dm = dd[q]; }
      let r = 0, gg = 0, b = 0, w = 0; bw.fill(0);
      for (let q = 0; q < solid.length; q++) { const e = dd[q] - dm; if (e * sharp < 6) { const u = Math.exp(-e * sharp); r += pc[q][0] * u; gg += pc[q][1] * u; b += pc[q][2] * u; w += u; } const s = Math.exp(-e / soft); if (s > bw[pb[q]]) bw[pb[q]] = s; }
      const col = [r / w, gg / w, b / w], mt = [rough, 0, kind]; if (paint) paint(col, x, y, z, X, Y, Z, mt);
      this.pos.push(x, y, z); this.nor.push(X, Y, Z); this.col.push(col[0] * ao, col[1] * ao, col[2] * ao); this.mat.push(mt[0], mt[1], mt[2]);
      const top = []; for (let q = 0; q < bw.length; q++) if (bw[q] > .02) top.push([bw[q], q]); top.sort((a, b) => b[0] - a[0]); top.length = Math.min(4, top.length); let sum = 0; for (const t of top) sum += t[0];
      for (let q = 0; q < 4; q++) { this.si.push(top[q] ? top[q][1] : 0); this.sw.push(top[q] ? top[q][0] / sum : 0); }
      vid[o] = base + n++;
    }
    const quad = (a, b, c, d, s) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; s ? this.idx.push(a, b, c, a, c, d) : this.idx.push(a, c, b, a, d, c); };
    for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
      const o = i + j * nx + k * nxy, s = f[o] < 0;
      if (s !== (f[o + 1] < 0)) quad(vid[o - nx - nxy], vid[o - nxy], vid[o], vid[o - nx], s);
      if (s !== (f[o + nx] < 0)) quad(vid[o - nxy - 1], vid[o - 1], vid[o], vid[o - nxy], s);
      if (s !== (f[o + nxy] < 0)) quad(vid[o - 1 - nx], vid[o - nx], vid[o], vid[o - 1], s);
    }
    return this;
  }
  // A hard piece (horn, claw, eye) stuck to one bone
  hard(bone, geo, col, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], rough = .5, glow = 0, kind = 0, m, paint, weights } = {}) {
    const M = m || new THREE.Matrix4().compose(V(p), new THREE.Quaternion().setFromEuler(new THREE.Euler(r[0] * D, r[1] * D, r[2] * D)), V(typeof s === 'number' ? [s, s, s] : s));
    const N = new THREE.Matrix3().getNormalMatrix(M), P = geo.attributes.position, Q = geo.attributes.normal, base = this.pos.length / 3, c = C(col), v = new THREE.Vector3(), u = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(M); u.fromBufferAttribute(Q, i).applyMatrix3(N).normalize(); const k = [c[0], c[1], c[2]], mt = [rough, glow, kind]; if (paint) paint(k, v.x, v.y, v.z, u.x, u.y, u.z, mt, i);
      this.pos.push(v.x, v.y, v.z); this.nor.push(u.x, u.y, u.z); this.col.push(...k); this.mat.push(...mt);
      if (weights) { const w = weights(v.x, v.y, v.z); for (let q = 0; q < 4; q++) { this.si.push(w[q] ? this.ix[w[q][0]] : 0); this.sw.push(w[q] ? w[q][1] : 0); } } else { this.si.push(this.ix[bone], 0, 0, 0); this.sw.push(1, 0, 0, 0); }
    }
    const flipped = M.determinant() < 0, I = geo.index; const cnt = I ? I.count : P.count;
    for (let i = 0; i < cnt; i += 3) { const a = I ? I.getX(i) : i, b = I ? I.getX(i + 1) : i + 1, d = I ? I.getX(i + 2) : i + 2; flipped ? this.idx.push(base + a, base + d, base + b) : this.idx.push(base + a, base + b, base + d); }
    return this;
  }
  hard2(bone, geo, col, o) { this.hard(bone, geo, col, o); const q = { ...o, p: flip(o.p), r: o.r ? [o.r[0], -o.r[1], -o.r[2]] : undefined }; if (!q.r) delete q.r; return this.hard(swap(bone), geo, col, q); }
  done() {
    const g = new THREE.BufferGeometry(), F = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n);
    g.setAttribute('position', F(this.pos, 3)); g.setAttribute('normal', F(this.nor, 3)); g.setAttribute('color', F(this.col, 3)); g.setAttribute('aMat', F(this.mat, 3));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(this.si), 4)); g.setAttribute('skinWeight', F(this.sw, 4)); g.setIndex(this.pos.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.idx), 1) : new THREE.BufferAttribute(new Uint16Array(this.idx), 1));
    g.computeBoundingSphere(); return { geo: g, bones: this.bones };
  }
}
// Surface detail, four patterns in one tiling picture: scales, cloth weave, bark, stone
let detail;
export function detailTex() {
  if (detail) return detail; const S = 512, d = new Uint8Array(S * S * 4), R = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }, G = 22;
  const px = [], py = []; for (let i = 0; i < G * G; i++) { px.push(.5 + (R(i + 1) - .5) * .75); py.push(.5 + (R(i + 999) - .5) * .75); }
  const vn = (x, y, f, seed) => { x = x / S * f; y = y / S * f; const i = Math.floor(x), j = Math.floor(y), h = (a, b) => R(((a % f) + f) % f * 13.7 + ((b % f) + f) % f * 91.3 + seed); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const a = h(i, j), b = h(i + 1, j), c = h(i, j + 1), e = h(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + e) * u * v; };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const gx = x / S * G, gy = y / S * G, ci = Math.floor(gx), cj = Math.floor(gy); let f1 = 9, f2 = 9, cell = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const k = ((cj + b + G) % G) * G + (ci + a + G) % G, dx = ci + a + px[k] - gx, dy = cj + b + py[k] - gy, q = dx * dx + dy * dy; if (q < f1) { f2 = f1; f1 = q; cell = k; } else if (q < f2) f2 = q; }
    const e = Math.min(1, (Math.sqrt(f2) - Math.sqrt(f1)) * 2.6), o = (y * S + x) * 4, T = Math.PI * 2 / S; d[o] = 255 * Math.min(1, Math.min(1, e * 2.2) * (.5 + .3 * Math.sqrt(e) + .2 * R(cell + 77)) + .06 * vn(x, y, 128, 3));
    d[o + 1] = 255 * (.5 + .25 * Math.sin(x * T * 48) * Math.sin(y * T * 48 + (Math.floor(x / S * 48) & 1) * Math.PI) + .25 * (vn(x, y, 128, 5) - .5) + .3 * (vn(x, y, 16, 6) - .5));
    const w = vn(x + 40 * vn(x, y, 4, 8), y, 36, 9), z = 1 - Math.abs(2 * (w * .7 + .3 * vn(x, y, 96, 2)) - 1); d[o + 2] = 255 * Math.pow(1 - z, .7);
    const c = Math.abs(vn(x, y, 7, 21) * .6 + vn(x, y, 19, 22) * .4 - .5) * 9; d[o + 3] = 255 * (Math.min(1, c) * .45 + .55 * (vn(x, y, 24, 31) * .45 + vn(x, y, 60, 32) * .3 + vn(x, y, 140, 33) * .25));
  }
  detail = new THREE.DataTexture(d, S, S, THREE.RGBAFormat); detail.wrapS = detail.wrapT = THREE.RepeatWrapping; detail.magFilter = THREE.LinearFilter; detail.minFilter = THREE.LinearMipmapLinearFilter; detail.generateMipmaps = true; detail.anisotropy = 4; detail.needsUpdate = true; return detail;
}
// Character and prop surface: real lighting plus fine bumps, a soft rim light and a white hit flash
export function toyMat(opts = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: 0, envMapIntensity: 1, ...opts });
  m.userData.flash = { value: 0 }; m.userData.tint = { value: new THREE.Color(0, 0, 0) }; m.userData.rim = { value: .45 };
  m.onBeforeCompile = s => {
    s.uniforms.uFlash = m.userData.flash; s.uniforms.uTint = m.userData.tint; s.uniforms.uRim = m.userData.rim; s.uniforms.uD = { value: detailTex() };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aMat; varying vec2 vMat; varying vec3 vObj,vNo; varying vec4 vK; varying vec2 vF;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMat=aMat.xy; vObj=position; vNo=normal; float kd=floor(aMat.z+.5); vK=vec4(kd==1.,kd==2.,kd==3.,kd==4.); vF=vec2(dot(vK,vec4(1.35,8.,.42,.36)),dot(vK,vec4(.015,.0012,.05,.06)));');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vMat; varying vec3 vObj,vNo; varying vec4 vK; varying vec2 vF; uniform sampler2D uD; uniform float uFlash,uRim; uniform vec3 uTint; float dH=0.;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      if(vF.y>.0001){ vec3 bw=pow(abs(vNo),vec3(4.)); bw/=dot(bw,vec3(1.)); vec3 q=vObj*vF.x; vec4 k=texture2D(uD,q.zy)*bw.x+texture2D(uD,q.xz)*bw.y+texture2D(uD,q.xy)*bw.z; dH=dot(k,vK); diffuseColor.rgb*=mix(1.,.5+dH*.85,dot(vK,vec4(.75,.4,.95,.9))); }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(vMat.x+(vF.y>.0001?(.55-dH)*.5:0.),.05,1.);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      if(vF.y>.0001){ vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx); float dt=dot(sx,r1)*faceDirection; float hh=dH*vF.y; vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2); normal=normalize(abs(dt)*normal-gr); }`)
      .replace('#include <emissivemap_fragment>', 'float rm=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.); totalEmissiveRadiance+=diffuseColor.rgb*vMat.y+(diffuseColor.rgb*.9+.06)*rm*.55*uRim*(.35+.65*saturate(normal.y+.3))+uTint*(.25+rm); totalEmissiveRadiance=mix(totalEmissiveRadiance,vec3(1.5),uFlash);');
  };
  m.customProgramCacheKey = () => 'toy'; return m;
}
export function rig(model, scale = 1) {
  const root = new THREE.Group(), inner = new THREE.Group(); root.add(inner);
  const bones = {}, list = [], rest = {};
  for (const [name, parent, p] of model.bones) {
    const b = new THREE.Bone(); b.name = name; const q = parent ? model.bones.find(x => x[0] === parent)[2] : [0, 0, 0];
    b.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); rest[name] = b.position.clone(); bones[name] = b; list.push(b); (parent ? bones[parent] : inner).add(b);
  }
  const mat = toyMat(), mesh = new THREE.SkinnedMesh(model.geo, mat); mesh.castShadow = true; mesh.receiveShadow = true;
  inner.add(mesh); inner.updateMatrixWorld(true); mesh.bind(new THREE.Skeleton(list), new THREE.Matrix4());
  const bs = model.geo.boundingSphere; mesh.boundingSphere = new THREE.Sphere(bs.center.clone(), bs.radius * 1.7); inner.scale.setScalar(scale);
  return { root, inner, bones, rest, mesh, mat, scale, list };
}
