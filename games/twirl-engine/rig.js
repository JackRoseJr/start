// Small helpers for building characters and props: cached parts, tinting, eyes, feet.
import * as THREE from 'three';
import { blob, E } from './sdf.js';
import { M, patch } from './gfx.js';
import { clamp, lerp, TAU, smooth } from './core.js';

const memo = {}; export const once = (k, f) => memo[k] ??= f();
/** Points where faces cancel out get a zero normal, which some graphics cards turn into broken pixels. Give them a real one. */
export const sound = g => { const n = g.attributes?.normal, p = g.attributes?.position; if (!n || g.userData.sound) return g; g.userData.sound = true; for (let i = 0; i < n.count; i++) if (!(n.getX(i) ** 2 + n.getY(i) ** 2 + n.getZ(i) ** 2 > 1e-6)) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), l = Math.hypot(x, y, z); if (l > 1e-4) n.setXYZ(i, x / l, y / l, z / l); else n.setXYZ(i, 0, 1, 0); n.needsUpdate = true; } return g; };
const mesh = (g, m, cast = true) => { sound(g); const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
const grp = (...c) => { const g = new THREE.Group(); for (const o of c) if (o) g.add(o); return g; };
const at = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const colr = c => new THREE.Color(c);
const mixTo = (out, c, k) => { out[0] = lerp(out[0], c.r, k); out[1] = lerp(out[1], c.g, k); out[2] = lerp(out[2], c.b, k); };
export function tint(g, c) { const n = g.attributes.position.count, a = new Float32Array(n * 3), k = colr(c); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }

// ---------- eyes ----------
export function eye(r, iris, lid, { pupil = .46, irisR = .92, white = 0xfffdf5, glow = 0 } = {}) {
  const g = new THREE.SphereGeometry(r, 36, 30).rotateX(Math.PI / 2), p = g.attributes.position, c = new Float32Array(p.count * 3), W = colr(white), I = colr(iris), I2 = colr(iris).multiplyScalar(.45), K = colr(0x0c0812), q = colr(0);
  for (let i = 0; i < p.count; i++) { const a = Math.acos(clamp(p.getZ(i) / r, -1, 1)); if (a < pupil) q.copy(K); else if (a < irisR - .08) q.copy(I).lerp(I2, smooth(pupil + .32, irisR, a) * .8 + (a < pupil + .08 ? .4 : 0)); else if (a < irisR) q.copy(I2); else q.copy(W); q.toArray(c, i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const ball = mesh(g, once('eye' + glow, () => patch(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .12, clearcoat: 1, clearcoatRoughness: .04, emissive: glow || 0x000000, emissiveIntensity: glow ? .8 : 0, envMapIntensity: 1.1 }), {})), false);
  const gl = mesh(new THREE.SphereGeometry(r * .2, 10, 8), M.glow(0xffffff, 1.3), false); gl.position.set(r * .32, r * .42, r * .84);
  const lg = tint(new THREE.SphereGeometry(r * 1.07, 28, 14, 0, TAU, 0, Math.PI / 2), lid), up = mesh(lg, M.toy(), false), lo = mesh(lg, M.toy(), false); lo.scale.y = -1; lo.material = once('lidlo', () => { const m = M.toy().clone(); m.side = THREE.BackSide; patch(m, { rim: .5 }); return m; });
  const o = grp(ball, gl, up, lo); o.ball = ball; o.lid = .0; o.tilt = 0;
  o.set = (x, y, open, tilt = 0) => { ball.rotation.set(-y * .5, x * .55, 0); up.rotation.set(lerp(1.45, -.95, open), 0, tilt, 'ZXY'); lo.rotation.set(lerp(-.1, .75, Math.min(1, open)), 0, 0); }; o.set(0, 0, 1); return o;
}

// ---------- little walkers ----------
export const feet = (c, x, r = .15) => { const g = once('ft' + c + r, () => blob([E(0, .07, .05, r * .8, .08, r * 1.25, c)], { cell: .02 })); const L = at(mesh(g, M.toy()), x, 0, 0), R = at(mesh(g, M.toy()), -x, 0, 0); return { L, R, walk: (t, s = 1) => { L.position.z = Math.sin(t) * .16 * s; R.position.z = -L.position.z; L.position.y = Math.max(0, Math.cos(t)) * .12 * s; R.position.y = Math.max(0, -Math.cos(t)) * .12 * s; } }; };
/** Scowling blink cycle for a pair of eyes. */
export const angry = (e, t) => { const b = (t % 2.7) < .1 ? 0 : .66; e[0].set(0, 0, b, .42); e[1].set(0, 0, b, -.42); };
export { mesh, grp, at, colr, mixTo };
