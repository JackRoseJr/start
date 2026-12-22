// Spectators: people with shoulders, waists, knees and elbows, in four poses, each dressed from its own wardrobe.
// One figure is about 400 triangles. They are grouped by where they stand, so the ones out of sight cost nothing.
import * as THREE from 'three/webgpu';
import { attribute, instanceIndex, textureLoad, ivec2, int, uniform, varying, hash, positionLocal, vec3, sin, cos, max } from 'three/tsl';

const SKIN = 0, HAIR = 1, COAT = 2, LEGS = 3, SHOE = 4, CAP = 5, DARK = 6;
class Body {
  constructor() { this.p = []; this.i = []; this.a = []; this.w = []; }
  // a limb or trunk: rings [x, y, z, rx, rz] joined up; axis: the rings lie across the line from one to the next
  tube(rings, n, part, wave = 0, close = true) {
    const base = this.p.length / 3, up = new THREE.Vector3(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3();
    rings.forEach((r, k) => {
      const a = rings[Math.max(0, k - 1)], b = rings[Math.min(rings.length - 1, k + 1)]; up.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); if (up.y < 0) up.negate(); q.setFromUnitVectors(Y, up);
      for (let j = 0; j < n; j++) { const t = j / n * Math.PI * 2; v.set(Math.cos(t) * r[3], 0, Math.sin(t) * r[4]).applyQuaternion(q); this.p.push(r[0] + v.x, r[1] + v.y, r[2] + v.z); this.a.push(part); this.w.push(wave * k / (rings.length - 1)); }
    });
    const down = rings[rings.length - 1][1] < rings[0][1];
    for (let k = 0; k < rings.length - 1; k++) for (let j = 0; j < n; j++) { const a = base + k * n + j, b = base + k * n + (j + 1) % n, c = a + n, d = b + n; if (down) this.i.push(a, b, c, b, d, c); else this.i.push(a, c, b, b, c, d); }
    if (close) for (const [k, f] of [[0, !down], [rings.length - 1, down]]) { const r = rings[k], m = this.p.length / 3; this.p.push(r[0], r[1], r[2]); this.a.push(part); this.w.push(wave * k / (rings.length - 1)); for (let j = 0; j < n; j++) { const a = base + k * n + j, b = base + k * n + (j + 1) % n; if (f) this.i.push(m, a, b); else this.i.push(m, b, a); } }
  }
  blob(x, y, z, rx, ry, rz, part, w = 0, a = 8, b = 6, from = 0, to = Math.PI) {
    const g = new THREE.SphereGeometry(1, a, b, 0, Math.PI * 2, from, to - from), o = this.p.length / 3, p = g.attributes.position; for (let k = 0; k < p.count; k++) { this.p.push(x + p.getX(k) * rx, y + p.getY(k) * ry, z + p.getZ(k) * rz); this.a.push(part); this.w.push(w); } for (const k of g.index.array) this.i.push(k + o); g.dispose();
  }
  geometry() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('aPart', new THREE.Float32BufferAttribute(this.a, 1)); g.setAttribute('aWave', new THREE.Float32BufferAttribute(this.w, 1)); g.setIndex(this.i); g.computeVertexNormals(); return g; }
}

function figure(pose) {
  const B = new Body(), lean = [0, .02, -.02, .015][pose], st = [.02, .05, .07, .0][pose];
  B.tube([[0, .84, 0, .192, .148], [0, .98, 0, .172, .128], [lean * .5, 1.12, .004, .162, .108], [lean, 1.3, .006, .192, .12], [lean, 1.42, -.002, .19, .1], [lean, 1.475, -.006, .1, .075]], 9, COAT);
  B.tube([[lean, 1.45, -.006, .05, .052], [lean, 1.55, .004, .047, .05]], 6, SKIN, 0, false);
  B.blob(lean, 1.645, .012, .08, .112, .096, SKIN, 0, 9, 7); B.blob(lean, 1.645, .108, .014, .02, .016, SKIN, 0, 4, 3);
  if (pose === 1 || pose === 3) { B.blob(lean, 1.668, -.002, .09, .098, .106, CAP, 0, 9, 4, 0, Math.PI * .5); B.tube([[lean, 1.678, .07, .078, .03], [lean, 1.67, .17, .066, .012]], 6, CAP); B.blob(lean, 1.64, -.03, .084, .085, .08, HAIR, 0, 8, 4, Math.PI * .3, Math.PI * .8); }
  else B.blob(lean, 1.662, -.014, .09, .112, .104, HAIR, 0, 9, 5, 0, Math.PI * (pose ? .66 : .6));
  for (const s of [-1, 1]) {
    const f = s > 0 ? .03 : -.02; B.tube([[s * .078, .93, 0, .08, .09], [s * (.09 + st * .4), .68, .012, .076, .082], [s * (.092 + st * .7), .47, .016 + f * .3, .058, .064], [s * (.095 + st), .24, .0 + f * .6, .05, .056], [s * (.097 + st), .07, -.008 + f, .044, .05]], 7, LEGS);
    B.tube([[s * (.1 + st), .045, -.075 + f, .036, .042], [s * (.105 + st), .045, .03 + f, .046, .042], [s * (.112 + st), .032, .14 + f, .038, .026]], 6, SHOE);
    const sh = [s * .19 + lean, 1.405, -.004]; let el, ha, w = 0;
    if (pose === 0) { el = [s * .245, 1.14, -.02]; ha = [s * .2, .93, .09]; } else if (pose === 1) { if (s > 0) { el = [.33, 1.5, .06]; ha = [.31, 1.78, .1]; w = 1; } else { el = [-.25, 1.14, -.01]; ha = [-.235, .9, .05]; } } else if (pose === 2) { el = [s * .32, 1.52, .05]; ha = [s * .24, 1.8, .1]; w = .7; } else { el = [s * .24, 1.2, .14]; ha = [s * .07, 1.5, .25]; }
    const r = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
    B.tube([[...sh, .064, .066], [...r(sh, el, .5), .053, .055], [...el, .046, .048]], 6, COAT, w * .4); B.tube([[...el, .046, .048], [...r(el, ha, .9), .036, .038]], 6, COAT, w); B.blob(ha[0], ha[1], ha[2], .036, .05, .036, SKIN, w, 6, 4);
  }
  if (pose === 3) B.tube([[lean, 1.51, .27, .075, .012], [lean, 1.6, .27, .075, .012]], 4, DARK);
  return B.geometry();
}

const COATS = ['#23324a', '#2c2f33', '#4a5233', '#a8281f', '#c98a1c', '#d8571a', '#1f6a6a', '#7d8288', '#d9d3c4', '#5c1f2c', '#2f5fa8', '#3c3a55', '#e4e4e0', '#6b4a32', '#d9c02a'], PANTS = ['#28344a', '#1b1c20', '#6d6047', '#4b4f55', '#36455e', '#3b3027'], SKINS = ['#e3b595', '#cf9a76', '#a8744f', '#7a4e33', '#ecc6aa'], HAIRS = ['#2a1d14', '#14110f', '#5a3b22', '#94713f', '#8b8783'], CAPS = ['#b3201c', '#1c2f55', '#1b1b1d', '#e0e0dc', '#d26a12'];
let GEO = null;
const pick = (list, r) => list[Math.floor(r * list.length) % list.length];
export function buildPeople(people, timeN, shadows) {
  if (!GEO) GEO = [0, 1, 2, 3].map(figure);
  const tiles = new Map(); let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (const p of people) { const pose = [0, 0, 1, 2, 3, 3, 0, 1][Math.floor(rnd() * 8)], k = Math.floor(p[0] / 90) + ',' + Math.floor(p[2] / 90) + ',' + pose; let t = tiles.get(k); if (!t) tiles.set(k, t = { pose, list: [] }); t.list.push(p); }
  // what everyone wears, in one small texture: eight texels a person, one for each part of the figure
  // (as separate instance attributes it would need more vertex buffers than WebGPU allows)
  const PER = 64, rows = Math.ceil(people.length / PER), data = new Float32Array(PER * 8 * rows * 4), wear = new THREE.DataTexture(data, PER * 8, rows, THREE.RGBAFormat, THREE.FloatType); let base = 0;
  const out = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
  const put = (id, part, r, g, b) => { const o = (Math.floor(id / PER) * PER * 8 + (id % PER) * 8 + part) * 4; data[o] = r; data[o + 1] = g; data[o + 2] = b; data[o + 3] = 1; };
  for (const { pose, list } of tiles.values()) {
    const n = list.length;
    const geo = GEO[pose].clone(), mat = new THREE.MeshStandardNodeMaterial({ roughness: .86, metalness: 0, envMapIntensity: .6 }), im = new THREE.InstancedMesh(geo, mat, n);
    list.forEach((p, k) => {
      [SKINS, HAIRS, COATS, PANTS, null, CAPS].forEach((L, j) => { if (!L) return; c.set(pick(L, rnd())); if (j === 2) c.multiplyScalar(.72 + rnd() * .3); if (j === 0) c.multiplyScalar(.68); put(base + k, j, c.r, c.g, c.b); });
      put(base + k, SHOE, .03, .03, .033); put(base + k, DARK, .01, .011, .013);
      q.setFromAxisAngle(Y, p[3]); const w = .94 + rnd() * .16; m4.compose(v.set(p[0], p[1] - .02, p[2]), q, s.set(p[4] * w, p[4], p[4] * w)); im.setMatrixAt(k, m4);
    });
    const id = int(instanceIndex).add(int(uniform(base, 'int'))), part = int(attribute('aPart', 'float').add(.5)); base += n;
    mat.colorNode = varying(textureLoad(wear, ivec2(id.mod(PER).mul(8).add(part), id.div(PER))).rgb);
    // a hop now and then, a sway from foot to foot, and the raised arms wave
    const t = timeN.add(hash(id).mul(40)), lively = pose === 2 ? 1 : pose === 1 ? .5 : 0, hop = max(sin(t.mul(7)), 0).mul(max(sin(t.mul(.9)), 0)).mul(.13 * lively), w = attribute('aWave', 'float');
    mat.positionNode = positionLocal.add(vec3(sin(t.mul(1.3)).mul(.008), hop, 0)).add(vec3(sin(t.mul(8.5)), 0, cos(t.mul(8.5))).mul(w.mul(.09)));
    im.castShadow = shadows; im.receiveShadow = true; im.computeBoundingSphere(); im.boundingSphere.radius += .5; im.matrixAutoUpdate = false; out.push(im);
  }
  wear.needsUpdate = true; if (out[0]) out[0].material.userData.extra = [wear]; return out;
}
// painted copies for 2D mode, which draws each figure as a flat picture
export function peopleFigures() {
  if (!GEO) GEO = [0, 1, 2, 3].map(figure);
  return COATS.slice(0, 9).map((coat, k) => { const g = GEO[[0, 1, 2, 3][k % 4]].clone(), a = g.attributes.aPart, cc = new Float32Array(a.count * 3), cs = [SKINS[k % 5], HAIRS[k % 5], coat, PANTS[k % 6], '#1b1b1d', CAPS[k % 5], '#111111'].map(h => new THREE.Color(h)); for (let i = 0; i < a.count; i++) { const c = cs[a.getX(i)]; cc[i * 3] = c.r; cc[i * 3 + 1] = c.g; cc[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(cc, 3)); g.deleteAttribute('aPart'); g.deleteAttribute('aWave'); return { geo: g }; });
}
