/* Pew!-Pew! 4K - the battlers as real machines.
   16 hulls, 14 weapons, 5 faces, 5 antennas, 6 paint trims and 8 hats, built from chamfered parts. 1 unit here = the battler's radius. Forward is +x. */
import * as THREE from 'three';
import { Kit, rbox, lathe, cyl, pipe, ball, torus, capsule, ext, rrShape, frame, tube, ngon, star, PI, TAU } from './kit.js';
import { SETS, TRI, patch, onRebake } from './materials.js';

/* finishes. t = paint slot: 1 team, 2 accent, 3 team + trim, 4 team light, 5 accent light, 6 thruster light, 7 silicone, 8 face screen, 9 dark glass */
const DK = { c: '#2b2e34', me: 1, ro: 0.42 }, DK2 = { c: '#17191d', me: 1, ro: 0.5 }, ST = { c: '#aeb2b6', me: 1, ro: 0.27 }, CH = { c: '#d6d9dc', me: 1, ro: 0.12 }, BR = { c: '#b8863a', me: 1, ro: 0.28 }, CU = { c: '#b06a3c', me: 1, ro: 0.3 }, RB = { c: '#141517', me: 0, ro: 0.82, w: 0 }, SH = { t: 3, me: 0, ro: 0.3 }, TM = { t: 1, me: 0, ro: 0.32 }, AC = { t: 2, me: 0, ro: 0.32 }, TG = { t: 4, me: 0, ro: 0.4, em: 1 }, AG = { t: 5, me: 0, ro: 0.4, em: 1 }, TH = { t: 6, me: 0, ro: 0.5, em: 1 }, GS = { t: 9, me: 0, ro: 0.05 }, SI = { t: 7, me: 0, ro: 0.42, w: 0 }, WH = { c: '#d9d6cf', me: 0, ro: 0.45 };
const X90 = [0, 0, -PI / 2], fwd = (x, y = 0, z = 0) => ({ p: [x, y, z], r: X90 });      // put a +y part along +x
const side = [PI / 2, 0, 0];                                                              // put a +y part along +z
const slab = (pts, d, b, o) => { const g = ext(pts, d, b, o); g.rotateY(PI / 2); return g; };     // outline seen from the front, thickness front to back
const bolt = (k, x, y, z, r, rot) => k.add(cyl(r, r, r * 0.9, 6, r * 0.2), ST, { p: [x, y, z], r: rot });
const ringBolts = (k, n, R, x, r, m = ST) => { for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * TAU; k.add(cyl(r, r, r, 6, r * 0.25), m, { p: [x, Math.sin(a) * R, Math.cos(a) * R], r: X90 }); } };

/* ---- hulls: each returns where the face, shoulders, hat and seams go (centre of the hull is y = 0 here) ---- */
const S = (x, y, z, d) => [x, y, z, d];
const HULL = {
  volt(k) {
    k.add(ball(0.96, 56), SH); k.both(cyl(0.44, 0.40, 0.16, 36, 0.03), AC, { p: [0, 0.05, 0.92], r: side }); k.both(cyl(0.29, 0.29, 0.2, 30, 0.03), DK, { p: [0, 0.05, 0.95], r: side }); k.both(torus(0.2, 0.022, 30), AG, { p: [0, 0.05, 1.055], r: side });
    k.add(cyl(0.34, 0.3, 0.1, 32, 0.03), DK, { p: [-0.05, 0.93, 0] }); k.add(torus(0.955, 0.03, 64), DK2, { p: [0, -0.42, 0], s: [0.912, 1, 0.912] });
    return { f: [0.94, 0.10, 0.16, 0.92, 0.2], sh: [-0.22, 0.86], top: 0.97, seam: [S(0, 1, 0, -0.30), S(0, 0, 1, 0.0), S(1, 0, 0, -0.32), S(0, 1, 0, 0.62)], bk: -0.86 };
  },
  bulwark(k) {
    k.add(slab(ngon(8, 1.04, PI / 8), 1.5, 0.16), SH); k.both(rbox(0.86, 0.72, 0.34, 0.12, 5), AC, { p: [0, 0.18, 1.06], r: [0.12, 0, 0] }); k.both(rbox(0.5, 0.36, 0.1, 0.04), DK, { p: [0, 0.18, 1.24], r: [0.12, 0, 0] });
    for (const z of [-1, 1]) for (const [x, y] of [[-0.32, 0.42], [0.32, 0.42], [-0.32, -0.06], [0.32, -0.06]]) k.add(cyl(0.05, 0.05, 0.07, 6, 0.012), ST, { p: [x, y, z * 1.24], r: [PI / 2 + 0.12 * z, 0, 0] });
    k.add(rbox(0.16, 0.26, 1.26, 0.04), DK, { p: [0.76, -0.56, 0], r: [0, 0, 0.0] }); for (const z of [-0.5, -0.25, 0, 0.25, 0.5]) k.add(cyl(0.045, 0.045, 0.06, 6, 0.01), ST, { p: [0.85, -0.56, z], r: X90 }); k.add(rbox(0.9, 0.12, 0.9, 0.05), DK, { p: [-0.05, 0.96, 0] });
    return { f: [0.76, 0.18, 0.10, 0.98], sh: [-0.12, 1.0], top: 1.02, seam: [S(0, 1, 0, -0.36), S(1, 0, 0, 0.42), S(1, 0, 0, -0.42), S(0, 1, 0, 0.6)], bk: -0.76 };
  },
  zip(k) {
    k.add(ball(1, 52), SH, { s: [0.84, 1.0, 0.80] }); k.both(ext([[-0.62, -0.34], [0.30, 0.10], [0.36, 0.26], [-0.2, 0.34], [-0.78, 0.5]], 0.09, 0.035), AC, { p: [-0.12, -0.05, 0.86], r: [0.18, 0, 0] }); k.both(rbox(0.5, 0.05, 0.05, 0.02), AG, { p: [-0.05, 0.02, 0.93], r: [0.18, 0, 0.2] });
    k.add(ext([[-0.55, -0.1], [0.35, -0.1], [0.1, 0.12], [-0.6, 0.34]], 0.07, 0.03), AC, { p: [-0.18, 0.93, 0] }); k.add(torus(0.83, 0.028, 60), DK2, { p: [0, -0.5, 0], s: [0.86, 1, 0.82] });
    return { f: [0.82, 0.12, 0.17, 0.84, 0.2], sh: [-0.24, 0.7], top: 1.0, seam: [S(0, 1, 0, -0.34), S(1, 0, 0, -0.2), S(0, 1, 0, 0.66), S(1, 0, 0, 0.3)], bk: -0.76 };
  },
  sue(k) {
    k.add(slab(ngon(6, 1.04), 1.36, 0.15), SH); k.add(cyl(0.16, 0.16, 0.62, 28, 0.03), DK, { p: [0.28, 0.86, 0.46], r: X90 }); k.add(cyl(0.19, 0.17, 0.14, 28, 0.02), AC, { p: [0.62, 0.86, 0.46], r: X90 }); k.add(ball(0.14, 24, 0, PI / 2), GS, { p: [0.66, 0.86, 0.46], r: X90 }); k.add(rbox(0.2, 0.18, 0.1, 0.03), DK2, { p: [0.2, 0.72, 0.46] });
    k.add(rbox(1.0, 0.07, 1.5, 0.03), AC, { p: [-0.02, -0.52, 0], s: [1.42, 1, 1.02] }); k.both(cyl(0.2, 0.2, 0.12, 6, 0.03), DK, { p: [0, 0, 1.0], r: side });
    return { f: [0.69, 0.08, 0.10, 0.92], sh: [-0.2, 0.86], top: 0.9, seam: [S(0, 1, 0, 0.5), S(1, 0, 0, 0.38), S(1, 0, 0, -0.38), S(0, 1, 0, -0.32)], bk: -0.69 };
  },
  scatter(k) {
    k.add(rbox(1.54, 1.74, 1.88, 0.40, 7), SH); k.add(rbox(1.62, 0.2, 1.96, 0.09, 3), { c: '#3a2614', me: 0, ro: 0.7, w: 0 }, { p: [0, -0.52, 0] });
    for (let i = 0; i < 7; i++) { const z = (i - 3) * 0.235; k.add(cyl(0.085, 0.085, 0.24, 18, 0.015), AC, { p: [0.84, -0.44, z] }); k.add(cyl(0.09, 0.09, 0.08, 18, 0.015), BR, { p: [0.84, -0.60, z] }); } k.both(cyl(0.3, 0.3, 0.12, 32, 0.03), DK, { p: [0, 0.05, 0.96], r: side }); k.both(cyl(0.12, 0.12, 0.1, 6, 0.02), ST, { p: [0, 0.05, 1.02], r: side });
    return { f: [0.765, 0.16, 0.08, 0.98], sh: [-0.1, 0.96], top: 0.86, seam: [S(0, 1, 0, -0.30), S(1, 0, 0, 0.3), S(1, 0, 0, -0.42), S(0, 0, 1, 0)], bk: -0.76 };
  },
  ricochet(k) {
    k.add(slab(star(5, 1.12, 0.86), 1.24, 0.18, { crease: 24 }), SH); k.add(cyl(0.62, 0.7, 1.4, 5, 0.06), DK, { r: X90 });
    return { f: [0.70, 0.02, 0.10, 0.90], sh: [-0.18, 0.86], top: 1.02, seam: [S(1, 0, 0, 0.3), S(1, 0, 0, -0.3), S(0, 1, 0, -0.3), S(0, 0, 1, 0)], bk: -0.7, gyro: 1 };
  },
  saucer(k) {
    k.add(lathe([[0.001, -0.42], [0.5, -0.40], [0.98, -0.24], [1.2, -0.06], [1.22, 0.0], [1.2, 0.06], [0.92, 0.2], [0.6, 0.28], [0.001, 0.3]], 72), SH, { p: [0, -0.22, 0] }); k.add(torus(1.21, 0.035, 72), DK, { p: [0, -0.22, 0] }); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; k.add(ball(0.05, 12), i % 2 ? AG : TG, { p: [Math.cos(a) * 1.07, -0.09, Math.sin(a) * 1.07] }); }
    k.add(ball(0.74, 48, 0, PI * 0.62), SH, { p: [-0.02, 0.04, 0], s: [1, 1.12, 1] }); k.add(torus(0.74, 0.04, 56), AC, { p: [-0.02, 0.02, 0] }); k.add(ball(0.36, 32, 0, PI / 2), GS, { p: [-0.05, 0.75, 0], s: [1, 0.62, 1] });
    return { f: [0.70, 0.36, 0.16, 0.76, 0.24], sh: [-0.3, 0.9], top: 0.95, seam: [S(0, 1, 0, 0.42), S(0, 1, 0, -0.33), S(1, 0, 0, -0.3), S(0, 0, 1, 0)], bk: -0.86 };
  },
  dart(k) {
    k.add(slab([[0, 1.24], [0.98, -0.80], [0.5, -0.76], [0, -0.52], [-0.5, -0.76], [-0.98, -0.80]], 1.1, 0.15), SH); k.add(slab([[0, 0.7], [0.42, -0.2], [-0.42, -0.2]], 0.3, 0.06), DK, { p: [-0.62, -0.1, 0] }); k.both(ext([[-0.6, 0], [0.34, 0], [-0.05, 0.42], [-0.7, 0.62]], 0.08, 0.03), AC, { p: [-0.1, -0.7, 0.84], r: [0.5, 0, 0] });
    return { f: [0.56, -0.16, 0.12, 0.82], sh: [-0.42, 0.78], top: 1.16, seam: [S(0, 1, 0, 0.42), S(1, 0, 0, 0.22), S(1, 0, 0, -0.22), S(0, 0, 1, 0)], bk: -0.6 };
  },
  cog(k) {
    const pts = []; for (let i = 0; i < 10; i++) for (const [o, r] of [[0.02, 0.9], [0.24, 0.9], [0.34, 1.12], [0.62, 1.12], [0.72, 0.9]]) { const a = (i + o) / 10 * TAU; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
    k.add(slab(pts, 1.16, 0.06, { crease: 22 }), SH); k.add(cyl(0.74, 0.74, 1.28, 48, 0.05), DK, { r: X90 }); ringBolts(k, 10, 0.8, 0.585, 0.05); ringBolts(k, 10, 0.8, -0.585, 0.05); k.both(cyl(0.26, 0.26, 0.2, 28, 0.03), AC, { p: [0, 0, 0.92], r: side });
    return { f: [0.67, 0.04, 0.08, 0.9], sh: [-0.18, 0.98], top: 1.06, seam: [S(1, 0, 0, 0.36), S(1, 0, 0, -0.36), S(1, 0, 0, 0), S(0, 1, 0, 9)], bk: -0.66 };
  },
  blob(k) {
    const g = ball(1, 64), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.z, v.x), s = 1 + 0.07 * Math.sin(a * 3 + 1) * (1 - v.y * v.y) + 0.05 * Math.sin(v.y * 5 + a * 2) - 0.10 * Math.max(0, v.y); v.multiplyScalar(s); if (v.y < -0.5) { v.x *= 1.1; v.z *= 1.1; } p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals();
    k.add(g, SI); k.add(torus(0.92, 0.09, 56), DK, { p: [0, -0.62, 0] }); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; k.add(cyl(0.05, 0.05, 0.05, 6, 0.01), ST, { p: [Math.cos(a) * 1.0, -0.6, Math.sin(a) * 1.0], r: [Math.sin(a) * PI / 2, 0, -Math.cos(a) * PI / 2] }); }
    return { f: [0.96, 0.10, 0.12, 0.92, 0.2], sh: [-0.24, 0.96], top: 0.92, seam: [], bk: -0.92 };
  },
  kite(k) {
    k.add(slab([[0, 1.2], [0.92, 0.12], [0, -1.02], [-0.92, 0.12]], 1.14, 0.24), SH); k.both(cyl(0.2, 0.14, 0.2, 4, 0.03), AC, { p: [0, 0.12, 0.9], r: side }); k.add(slab([[0, 0.5], [0.34, 0.06], [0, -0.42], [-0.34, 0.06]], 0.16, 0.05), DK, { p: [-0.6, 0.06, 0] });
    return { f: [0.58, 0.12, 0.10, 0.80], sh: [-0.28, 0.66], top: 1.1, seam: [S(1, 0, 0, 0.18), S(1, 0, 0, -0.18), S(0, 1, 0, 0.62), S(0, 1, 0, -0.42)], bk: -0.6 };
  },
  cross(k) {
    const a = 0.5, b = 1.06; k.add(slab([[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]], 1.22, 0.11), SH); k.both(rbox(0.86, 0.72, 0.1, 0.04), AC, { p: [0, 0, 1.05] }); k.add(rbox(0.86, 0.1, 0.72, 0.04), AC, { p: [0, 1.05, 0] });
    for (const y of [-0.2, 0.2]) for (const x of [-0.26, 0.26]) k.both(cyl(0.05, 0.05, 0.05, 6, 0.01), ST, { p: [x, y, 1.11], r: side });
    return { f: [0.63, 0.06, 0.08, 0.92], sh: [-0.12, 1.04], top: 1.08, seam: [S(1, 0, 0, 0.32), S(1, 0, 0, -0.32), S(0, 0, 1, 0.56), S(0, 0, 1, -0.56)], bk: -0.62 };
  },
  crescent(k) {
    const pts = [], A = PI * 0.86; for (let i = 0; i <= 44; i++) { const t = -PI / 2 - A + 2 * A * i / 44; pts.push([Math.cos(t) * 1.05, Math.sin(t) * 1.05]); } for (let i = 1; i < 14; i++) { const t = i / 14, e = [Math.cos(-PI / 2 + A) * 1.05, Math.sin(-PI / 2 + A) * 1.05], s = [Math.cos(-PI / 2 - A) * 1.05, e[1]]; const u = 1 - t; pts.push([u * u * e[0] + 2 * u * t * 0 + t * t * s[0], u * u * e[1] + 2 * u * t * 0.16 + t * t * s[1]]); }
    k.add(slab(pts, 1.16, 0.12, { crease: 26 }), SH); k.add(rbox(0.7, 0.22, 0.3, 0.06), DK, { p: [0, 0.55, 0] }); k.add(ball(0.13, 20), AG, { p: [0, 0.74, 0] }); k.both(cyl(0.2, 0.2, 0.16, 28, 0.03), AC, { p: [0, -0.05, 1.0], r: side });
    return { f: [0.6, -0.04, 0.10, 0.92], sh: [-0.2, 0.96], top: 0.78, seam: [S(1, 0, 0, 0.3), S(1, 0, 0, -0.3), S(0, 1, 0, -0.42), S(0, 0, 1, 0)], bk: -0.6 };
  },
  tri(k) {
    const s = new THREE.Shape(), P = [[0, 1.28], [1.1, -0.72], [-1.1, -0.72]], r = 0.22; for (let i = 0; i < 3; i++) { const a = P[i], b = P[(i + 1) % 3], c = P[(i + 2) % 3], l = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), t = r / l; if (!i) s.moveTo(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); s.lineTo(b[0] - (b[0] - a[0]) * t, b[1] - (b[1] - a[1]) * t); s.quadraticCurveTo(b[0], b[1], b[0] + (c[0] - b[0]) * r / l2, b[1] + (c[1] - b[1]) * r / l2); }
    k.add(slab(s, 1.18, 0.13), SH); k.both(cyl(0.17, 0.17, 1.3, 26, 0.03), AC, { p: [0, -0.56, 0.78], r: X90 }); k.both(cyl(0.09, 0.09, 1.34, 6, 0.02), ST, { p: [0, -0.56, 0.78], r: X90 });
    return { f: [0.60, -0.16, 0.10, 0.90], sh: [-0.3, 0.86], top: 1.12, seam: [S(1, 0, 0, 0.3), S(1, 0, 0, -0.3), S(0, 1, 0, 0.5), S(0, 0, 1, 0)], bk: -0.62 };
  },
  pod(k) {
    k.add(capsule(0.84, 0.62, 48), SH, { r: side }); k.both(torus(0.845, 0.045, 56), DK, { p: [0, 0, 0.34], r: side }); k.both(cyl(0.34, 0.26, 0.12, 36, 0.03), AC, { p: [0, 0, 1.12], r: side }); k.both(torus(0.18, 0.02, 28), AG, { p: [0, 0, 1.185], r: side });
    return { f: [0.83, 0.10, 0.12, 0.98, 0.16], sh: [-0.26, 1.02], top: 0.85, seam: [S(0, 1, 0, -0.34), S(0, 1, 0, 0.56), S(1, 0, 0, -0.3), S(0, 0, 1, 0)], bk: -0.76 };
  },
  spiky(k) {
    k.add(ball(0.88, 52), SH); const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1); const add = (x, y, z) => { d.set(x, y, z).normalize(); q.setFromUnitVectors(up, d); const m = new THREE.Matrix4().compose(d.clone().multiplyScalar(0.84), q, one); k.add(lathe([[0.2, -0.05], [0.2, 0.03], [0.16, 0.06], [0.13, 0.08], [0.02, 0.36], [0.001, 0.38]], 20), ST, m); k.add(cyl(0.22, 0.2, 0.1, 22, 0.02), AC, m); };
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; if (Math.abs(Math.cos(a)) > 0.2 || Math.sin(a) > 0) add(0, Math.sin(a), Math.cos(a)); } for (const z of [-1, 1]) { add(-0.8, 0.45, z * 0.75); add(-0.8, -0.35, z * 0.75); add(0.45, 0.85, z * 0.6); } add(-1, 0.05, 0);
    return { f: [0.87, 0.06, 0.14, 0.86, 0.2], sh: [-0.3, 0.8], top: 1.2, seam: [S(0, 1, 0, -0.26), S(1, 0, 0, -0.26), S(0, 0, 1, 0), S(0, 1, 0, 0.5)], bk: -0.84 };
  }
};

/* ---- faces: a screen or camera lenses set in a machined bezel. Screen parts keep their own coordinates so the shader can draw eyes on them ---- */
function addFace(k, type, f, sue) {
  const [x, y, tilt, s, deep = 0] = f; k.push({ p: [x, y, 0], r: [0, 0, tilt], s: [1, s, s] }); const scr = (w, h, r, py = 0, d = 0.10, px = 0.0) => { const g = slab(rrShape(w, h, r), d, 0.03, { seg: 3 }); g.translate(0, py, 0); k.add(g, { t: 8, me: 0, ro: 0.08, loc: 1, w: 0 }, { p: [px, 0, 0] }); };
  const bez = (w, h, r, m, py = 0, d0 = 0.36, b = 0.05) => { const d = d0 + deep; const g = frame(w, h, r, 0.085, d, b * 0.8); g.rotateY(PI / 2); g.translate(0, py, 0); k.add(g, m, { p: [-0.10 - deep / 2, 0, 0] }); };
  if (type === 'visor') { bez(1.62, 0.66, 0.30, AC, 0.09); scr(1.50, 0.54, 0.25, 0.09); bez(0.62, 0.34, 0.12, DK, -0.33, 0.3, 0.035); scr(0.5, 0.22, 0.08, -0.33, 0.08, -0.02); }
  else if (type === 'mono') { k.add(pipe(0.58, 0.44, 0.40 + deep, 56, 0.045), AC, { p: [-0.06 - deep / 2, 0.02, 0], r: X90 }); k.add(pipe(0.50, 0.42, 0.44, 56, 0.02), DK, { p: [-0.03, 0.02, 0], r: X90 }); const g = ball(0.92, 40, 0, 0.5); g.translate(0, -0.86, 0); g.rotateZ(-PI / 2); g.translate(0, 0.02, 0); k.add(g, { t: 8, me: 0, ro: 0.04, loc: 1, w: 0 }, { p: [0.08, 0, 0] }); ringBolts(k, 8, 0.515, 0.145, 0.028); }
  else if (type === 'lens') { for (const z of [-1, 1]) { k.push({ p: [0, 0.06, z * 0.32] }); k.add(pipe(0.33, 0.24, 0.42 + deep, 44, 0.03), AC, { p: [-0.05 - deep / 2, 0, 0], r: X90 }); k.add(pipe(0.27, 0.22, 0.48, 44, 0.015), DK, { p: [-0.03, 0, 0], r: X90 }); k.pop(); const g = ball(0.5, 30, 0, 0.5); g.translate(0, -0.46, 0); g.rotateZ(-PI / 2); g.translate(0, 0.06, z * 0.32); k.add(g, { t: 8, me: 0, ro: 0.04, loc: 1, w: 0 }, { p: [0.09, 0, 0] }); } k.add(rbox(0.16, 0.1, 0.3, 0.03), DK, { p: [0.02, 0.07, 0] }); bez(0.62, 0.32, 0.12, DK, -0.36, 0.3, 0.035); scr(0.5, 0.2, 0.08, -0.36, 0.08, -0.02); }
  else if (type === 'grille') { bez(1.42, 0.92, 0.26, AC, 0, 0.36, 0.05); scr(1.28, 0.50, 0.12, 0.14); for (let i = 0; i < 4; i++) k.add(rbox(0.09, 0.055, 1.06, 0.02), ST, { p: [0.03, -0.17 - i * 0.075, 0], r: [0, 0, -0.5] }); k.add(rbox(0.05, 0.34, 1.12, 0.02), DK2, { p: [-0.05, -0.27, 0] }); }
  else { bez(1.44, 0.96, 0.34, sue ? DK : AC, 0, 0.36, 0.05); scr(1.31, 0.83, 0.28); }
  k.pop();
}
/* ---- weapons: grip end at x = 0, muzzle forward. Return the muzzle distance and an optional spinning part ---- */
const GUN = {
  volt(k) { k.add(rbox(0.62, 0.36, 0.34, 0.07), DK, { p: [0.28, 0, 0] }); k.add(rbox(0.5, 0.10, 0.36, 0.03), TM, { p: [0.28, 0.16, 0] }); k.add(cyl(0.115, 0.105, 0.72, 28), ST, fwd(0.86)); for (let i = 0; i < 3; i++) k.add(torus(0.15, 0.036, 32), AG, fwd(0.70 + i * 0.15)); k.add(pipe(0.155, 0.085, 0.16, 28), DK, fwd(1.20)); k.add(cyl(0.05, 0.05, 0.3, 16), CU, fwd(0.74, -0.16)); return { tip: 1.3 }; },
  bulwark(k) { k.add(rbox(0.6, 0.5, 0.5, 0.09), DK, { p: [0.25, 0, 0] }); k.add(pipe(0.26, 0.175, 0.86, 40, 0.03), DK, fwd(0.84)); k.add(pipe(0.31, 0.18, 0.2, 40, 0.035), TM, fwd(1.22)); k.add(cyl(0.17, 0.17, 0.1, 24), { c: '#030303', me: 0, ro: 1 }, fwd(0.7)); k.both(cyl(0.055, 0.055, 0.66, 18), CH, fwd(0.72, 0.16, 0.27)); k.both(cyl(0.085, 0.085, 0.3, 18), AC, fwd(0.5, 0.16, 0.27)); k.add(torus(0.27, 0.03, 40), AG, fwd(0.98)); return { tip: 1.34 }; },
  zip(k) { k.add(rbox(0.55, 0.3, 0.5, 0.07), DK, { p: [0.25, 0, 0] }); for (const z of [-0.16, 0.16]) { k.add(cyl(0.07, 0.065, 0.78, 22), ST, fwd(0.82, 0.02, z)); k.add(pipe(0.1, 0.07, 0.34, 22), TM, fwd(0.72, 0.02, z)); for (let i = 0; i < 4; i++) k.add(torus(0.1, 0.012, 22), DK2, fwd(0.6 + i * 0.08, 0.02, z)); k.add(pipe(0.092, 0.05, 0.1, 22), DK, fwd(1.18, 0.02, z)); } k.add(rbox(0.3, 0.05, 0.12, 0.02), AG, { p: [0.28, 0.16, 0] }); return { tip: 1.24 }; },
  sue(k) { k.add(rbox(0.7, 0.32, 0.26, 0.06), DK, { p: [0.3, 0, 0] }); for (const y of [-0.085, 0.085]) k.add(rbox(1.36, 0.075, 0.17, 0.02), ST, { p: [1.16, y, 0] }); k.add(rbox(1.24, 0.05, 0.05, 0.01), AG, { p: [1.12, 0, 0] }); for (let i = 0; i < 6; i++) k.add(rbox(0.07, 0.29, 0.25, 0.03), i % 2 ? DK : TM, { p: [0.72 + i * 0.2, 0, 0] }); k.add(cyl(0.1, 0.1, 0.55, 26), DK2, fwd(0.42, 0.29)); k.add(cyl(0.125, 0.11, 0.12, 26), AC, fwd(0.72, 0.29)); k.add(ball(0.095, 20, 0, PI / 2), GS, fwd(0.765, 0.29)); for (const x of [0.28, 0.54]) k.add(rbox(0.05, 0.16, 0.07, 0.015), DK, { p: [x, 0.19, 0] }); return { tip: 1.86 }; },
  scatter(k) { k.add(rbox(0.6, 0.42, 0.46, 0.09), DK, { p: [0.26, 0, 0] }); for (const a of [-0.2, 0, 0.2]) { k.push({ r: [0, -a, 0] }); k.add(pipe(0.105, 0.068, 0.72, 24), ST, fwd(0.88)); k.add(pipe(0.13, 0.075, 0.1, 24), AC, fwd(1.2)); k.pop(); } k.add(cyl(0.24, 0.24, 0.22, 32, 0.03), TM, { p: [0.3, -0.28, 0], r: side }); k.add(cyl(0.1, 0.1, 0.25, 6, 0.02), ST, { p: [0.3, -0.28, 0], r: side }); return { tip: 1.26 }; },
  ricochet(k, s) { k.add(rbox(0.7, 0.34, 0.34, 0.07), DK, { p: [0.3, 0, 0] }); k.add(cyl(0.12, 0.14, 0.44, 26), ST, fwd(0.84)); k.add(rbox(0.4, 0.07, 0.36, 0.02), TM, { p: [0.3, 0.17, 0] }); k.add(torus(0.2, 0.03, 32), DK, fwd(1.0)); s.add(ext(star(3, 0.27, 0.12), 0.09, 0.025), AC, { r: [0, PI / 2, 0] }); s.add(cyl(0.08, 0.08, 0.14, 20, 0.02), CH, { r: X90 }); return { tip: 1.22, spin: [1.12, 0, 10] }; },
  burstg(k) { k.add(rbox(0.8, 0.32, 0.26, 0.06), DK, { p: [0.36, 0, 0] }); k.add(cyl(0.085, 0.08, 0.62, 24), ST, fwd(1.0)); for (let i = 0; i < 3; i++) k.add(rbox(0.09, 0.06, 0.28, 0.02), AG, { p: [0.36 + i * 0.17, 0.165, 0] }); k.add(pipe(0.13, 0.085, 0.4, 24), TM, fwd(0.92)); k.add(pipe(0.11, 0.055, 0.16, 6, 0.02), DK2, fwd(1.32)); k.add(rbox(0.16, 0.34, 0.14, 0.04), DK2, { p: [0.4, -0.27, 0], r: [0, 0, 0.15] }); return { tip: 1.4 }; },
  wavegun(k) { k.add(rbox(0.55, 0.36, 0.34, 0.09), DK, { p: [0.24, 0, 0] }); k.add(cyl(0.12, 0.2, 0.4, 32), TM, fwd(0.7)); k.add(lathe([[0.1, 0], [0.2, 0.08], [0.32, 0.3], [0.34, 0.31], [0.34, 0.27], [0.23, 0.06], [0.12, -0.03]], 40), CH, fwd(0.88)); for (let i = 0; i < 3; i++) k.add(torus(0.11 + i * 0.05, 0.018, 34), AG, fwd(1.0 + i * 0.09)); k.add(cyl(0.03, 0.03, 0.44, 12), CU, fwd(1.05)); k.add(ball(0.05, 14), AG, { p: [1.28, 0, 0] }); return { tip: 1.32 }; },
  launcher(k) { k.add(pipe(0.27, 0.2, 1.04, 40, 0.03), TM, fwd(0.66, 0.02)); for (const x of [0.28, 1.06]) k.add(pipe(0.31, 0.24, 0.12, 40, 0.025), DK, fwd(x, 0.02)); k.add(lathe([[0.17, 0], [0.17, 0.2], [0.13, 0.34], [0.05, 0.44], [0.001, 0.46]], 30), WH, fwd(0.86, 0.02)); k.add(torus(0.172, 0.014, 30), AC, fwd(1.02, 0.02)); k.add(rbox(0.34, 0.16, 0.12, 0.03), DK, { p: [0.4, 0.33, 0] }); k.add(ball(0.05, 14), AG, { p: [0.58, 0.34, 0] }); return { tip: 1.3 }; },
  boom(k, s) { k.add(rbox(0.6, 0.28, 0.3, 0.06), DK, { p: [0.26, 0, 0] }); k.both(rbox(0.7, 0.08, 0.07, 0.02), ST, { p: [0.78, -0.05, 0.12] }); k.add(rbox(0.3, 0.05, 0.12, 0.02), AG, { p: [0.62, -0.05, 0] }); const pts = [[-0.44, -0.16], [-0.28, 0.12], [0, 0.3], [0.28, 0.12], [0.44, -0.16], [0.3, -0.18], [0.13, 0.02], [0, 0.09], [-0.13, 0.02], [-0.3, -0.18]]; const g = ext(pts, 0.07, 0.028, { crease: 50 }); g.rotateX(PI / 2); s.add(g, AC); s.add(cyl(0.07, 0.07, 0.12, 18, 0.02), CH, { p: [0, 0, 0.1] }); return { tip: 1.3, spin: [0.98, 0.08, 3, 1] }; },
  prism(k) { k.add(rbox(0.56, 0.34, 0.32, 0.07), DK, { p: [0.25, 0, 0] }); k.add(cyl(0.12, 0.14, 0.4, 6, 0.02), ST, fwd(0.7)); k.add(lathe([[0.001, 0], [0.24, 0.02], [0.24, 0.06], [0.001, 0.42]], 3), { t: 5, me: 0, ro: 0.05, em: 0.75 }, fwd(0.9)); for (const a of [0, 1, 2]) k.add(rbox(0.42, 0.045, 0.045, 0.012), CH, { p: [1.02, Math.cos(a * TAU / 3 + 1) * 0.19, Math.sin(a * TAU / 3 + 1) * 0.19] }); k.add(rbox(0.4, 0.08, 0.34, 0.025), TM, { p: [0.25, 0.16, 0] }); return { tip: 1.32 }; },
  gatling(k, s) { k.add(rbox(0.56, 0.42, 0.42, 0.09), DK, { p: [0.24, 0, 0] }); k.add(cyl(0.25, 0.25, 0.14, 36, 0.03), TM, fwd(0.56)); k.add(cyl(0.2, 0.2, 0.3, 30, 0.03), AC, { p: [0.2, -0.26, 0.16], r: side }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; s.add(pipe(0.055, 0.03, 0.86, 16, 0.01), ST, { p: [0.36, Math.cos(a) * 0.14, Math.sin(a) * 0.14], r: X90 }); } for (const x of [0.1, 0.4, 0.72]) s.add(cyl(0.215, 0.215, 0.05, 30, 0.012), DK, { p: [x, 0, 0], r: X90 }); s.add(cyl(0.05, 0.05, 0.86, 14), DK2, { p: [0.34, 0, 0], r: X90 }); return { tip: 1.42, spin: [0.62, 0, 30] }; },
  flakg(k) { k.add(rbox(0.56, 0.44, 0.44, 0.09), DK, { p: [0.24, 0, 0] }); k.add(pipe(0.21, 0.14, 0.66, 36, 0.03), ST, fwd(0.8)); for (let i = 0; i < 5; i++) k.add(torus(0.225, 0.022, 36), DK2, fwd(0.6 + i * 0.08)); k.add(pipe(0.26, 0.15, 0.16, 8, 0.03), AC, fwd(1.12)); k.add(cyl(0.26, 0.26, 0.26, 36, 0.03), TM, { p: [0.24, -0.3, 0], r: side }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; k.add(cyl(0.05, 0.05, 0.28, 14), BR, { p: [0.24 + Math.cos(a) * 0.17, -0.3 + Math.sin(a) * 0.17, 0], r: side }); } return { tip: 1.22 }; },
  needle(k) { k.add(rbox(0.6, 0.28, 0.24, 0.06), DK, { p: [0.27, 0, 0] }); k.add(cyl(0.045, 0.04, 1.1, 18), CH, fwd(1.06)); k.add(pipe(0.085, 0.05, 0.4, 20), TM, fwd(0.76)); k.add(cyl(0.1, 0.1, 0.42, 24, 0.03), AG, fwd(0.3, 0.22)); for (const x of [0.12, 0.48]) k.add(torus(0.105, 0.022, 24), ST, fwd(x, 0.22)); k.add(torus(0.05, 0.016, 18), AC, fwd(1.5)); return { tip: 1.62 }; }
};
const GUN_BY_WK = { blaster: 'volt', scatter: 'scatter', rail: 'sue', bouncer: 'ricochet', burst: 'burstg', wave: 'wavegun', homing: 'launcher', boomerang: 'boom', twin: 'zip', heavy: 'bulwark', splitter: 'prism', gatling: 'gatling', flak: 'flakg', needle: 'needle' };

/* ---- legs, by weight class. Origin on the floor under the hip ---- */
const LEG = {
  light(k) { k.add(rbox(0.62, 0.10, 0.30, 0.045), RB, { p: [0.06, 0.05, 0] }); k.add(rbox(0.5, 0.10, 0.26, 0.04), AC, { p: [0.06, 0.14, 0] }); k.add(ext([[-0.26, 0.12], [-0.12, 0.12], [-0.04, 0.4], [0.06, 0.62], [-0.06, 0.66], [-0.2, 0.44]], 0.16, 0.03), DK, {}); k.add(cyl(0.035, 0.035, 0.36, 12), CH, { p: [0.05, 0.36, 0], r: [0, 0, 0.35] }); k.add(cyl(0.1, 0.1, 0.26, 20, 0.02), ST, { p: [0, 0.62, 0], r: side }); },
  medium(k) { k.add(rbox(0.74, 0.13, 0.42, 0.055), RB, { p: [0.08, 0.065, 0] }); for (let i = 0; i < 5; i++) k.add(rbox(0.06, 0.05, 0.44, 0.012), RB, { p: [-0.2 + i * 0.14, 0.02, 0] }); k.add(rbox(0.62, 0.17, 0.36, 0.07, 4), TM, { p: [0.08, 0.2, 0] }); k.add(rbox(0.2, 0.1, 0.38, 0.04), DK, { p: [0.33, 0.17, 0] }); k.add(cyl(0.1, 0.13, 0.34, 24), DK, { p: [-0.02, 0.42, 0] }); k.add(cyl(0.07, 0.07, 0.3, 18), CH, { p: [-0.02, 0.56, 0] }); k.both(cyl(0.03, 0.03, 0.34, 10), CU, { p: [0.14, 0.42, 0.1], r: [0, 0, 0.3] }); k.add(cyl(0.12, 0.12, 0.3, 22, 0.02), ST, { p: [-0.02, 0.66, 0], r: side }); },
  heavy(k) { k.add(rbox(0.96, 0.2, 0.54, 0.09, 4), RB, { p: [0.04, 0.1, 0] }); for (let i = 0; i < 7; i++) k.add(rbox(0.07, 0.06, 0.56, 0.015), RB, { p: [-0.36 + i * 0.135, 0.015, 0] }); for (const x of [-0.26, 0.04, 0.34]) k.both(cyl(0.08, 0.08, 0.03, 20, 0.01), ST, { p: [x, 0.11, 0.28], r: side }); k.add(rbox(0.8, 0.2, 0.46, 0.07, 4), TM, { p: [0.04, 0.27, 0] }); k.add(rbox(0.3, 0.08, 0.3, 0.03), AC, { p: [0.16, 0.38, 0] }); k.add(cyl(0.16, 0.19, 0.3, 26), DK, { p: [-0.02, 0.48, 0] }); k.add(cyl(0.11, 0.11, 0.26, 20), CH, { p: [-0.02, 0.6, 0] }); k.add(cyl(0.16, 0.16, 0.34, 24, 0.02), ST, { p: [-0.02, 0.68, 0], r: side }); }
};
/* ---- hats, all real objects ---- */
const HAT = {
  party(k) { k.add(lathe([[0.42, 0], [0.43, 0.015], [0.03, 1.0], [0.001, 1.01]], 40), { c: '#c2257f', me: 0, ro: 0.38, w: 0 }); for (let i = 0; i < 5; i++) { const y = 0.12 + i * 0.17, r = 0.43 * (1 - y); for (let j = 0; j < 7 - i; j++) { const a = j / (7 - i) * TAU + i; k.add(ball(0.034, 10), { c: '#ffc21a', me: 0.6, ro: 0.3, w: 0 }, { p: [Math.cos(a) * r, y, Math.sin(a) * r] }); } } const R = (n => { let s = 5; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(); for (let i = 0; i < 60; i++) { const u = R() * 2 - 1, t = R() * TAU, q = Math.sqrt(1 - u * u); k.add(ball(0.045, 6), { c: i % 3 ? '#ffd23f' : '#fff3c4', me: 0, ro: 0.9, w: 0 }, { p: [q * Math.cos(t) * 0.1, 1.04 + u * 0.1, q * Math.sin(t) * 0.1] }); } },
  cone(k) { k.add(rbox(1.0, 0.08, 1.0, 0.035), { c: '#1b1c1e', me: 0, ro: 0.8, w: 0 }, { p: [0, 0.04, 0] }); k.add(lathe([[0.42, 0.08], [0.38, 0.11], [0.10, 0.98], [0.07, 1.0], [0.06, 0.98]], 44), { c: '#e2470a', me: 0, ro: 0.42, w: 0 }); for (const [a, b] of [[0.3, 0.5], [0.66, 0.78]]) { const r = y => 0.38 + (0.10 - 0.38) * (y - 0.11) / 0.87 + 0.006; k.add(lathe([[r(a), a], [r(b), b]], 44), { c: '#e9ebee', me: 0.35, ro: 0.25, w: 0 }); } },
  pot(k) { k.add(lathe([[0.60, 0], [0.62, 0.015], [0.60, 0.03], [0.56, 0.05], [0.55, 0.46], [0.5, 0.54], [0.001, 0.56]], 56), { c: '#b9bdc2', me: 1, ro: 0.22 }, { p: [0, -0.06, 0] }); k.add(cyl(0.07, 0.05, 0.1, 20), { c: '#19191b', me: 0, ro: 0.4 }, { p: [0, 0.54, 0] }); k.both(torus(0.12, 0.028, 22, PI), { c: '#19191b', me: 0, ro: 0.4 }, { p: [0, 0.12, 0.56], r: [0, PI, 0] }); },
  crown(k) { const o = []; for (let i = 0; i <= 80; i++) { const a = i / 80 * TAU, t = Math.abs(((i / 80 * 8) % 1) - 0.5) * 2; o.push([a, 0.24 + 0.36 * t]); } const pos = [], idx = [], N = o.length; for (const [a, h] of o) for (const r of [0.50, 0.46]) pos.push(Math.cos(a) * r, 0, Math.sin(a) * r, Math.cos(a) * r * (1 + h * 0.14), h, Math.sin(a) * r * (1 + h * 0.14)); for (let i = 0; i < N - 1; i++) { const b = i * 4, n = b + 4; idx.push(b, b + 1, n, n, b + 1, n + 1, b + 2, n + 2, b + 3, n + 2, n + 3, b + 3, b + 1, b + 3, n + 1, n + 1, b + 3, n + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const G = { c: '#e2a928', me: 1, ro: 0.16 }; k.add(g, G); k.add(torus(0.49, 0.04, 56), G, { p: [0, 0.02, 0] }); k.add(torus(0.5, 0.025, 56), G, { p: [0, 0.14, 0] }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; k.add(ball(0.045, 14), CH, { p: [Math.cos(a) * 0.54, 0.62, Math.sin(a) * 0.54] }); k.add(ball(0.055, 14), { c: i % 2 ? '#c00d2b' : '#0e4fc7', me: 0, ro: 0.06, w: 0 }, { p: [Math.cos(a + 0.39) * 0.5, 0.085, Math.sin(a + 0.39) * 0.5], s: [1, 0.8, 1] }); } k.add(ball(0.44, 30, 0, PI / 2), { c: '#5a0b1c', me: 0, ro: 0.95, w: 0 }, { s: [1, 0.6, 1] }); },
  halo(k) { k.add(torus(0.5, 0.055, 72, TAU, 18), { c: '#ffd98a', t: 10, me: 0, ro: 0.3, em: 1, w: 0 }, { p: [0, 0.42, 0] }); for (const a of [2.6, 3.7]) k.add(cyl(0.012, 0.012, 0.44, 8), ST, { p: [Math.cos(a) * 0.5, 0.2, Math.sin(a) * 0.5] }); },
  wizard(k) { const p = [[0.86, 0.0], [0.88, 0.02], [0.84, 0.045], [0.52, 0.06], [0.44, 0.16], [0.30, 0.55], [0.17, 0.9], [0.06, 1.2], [0.001, 1.26]]; const g = lathe(p, 48); const q = g.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i); q.setX(i, q.getX(i) - Math.max(0, y - 0.5) ** 2 * 0.55); q.setY(i, y - (y < 0.05 ? 0.05 * Math.sin(Math.atan2(q.getZ(i), q.getX(i)) * 2) * Math.hypot(q.getX(i), q.getZ(i)) : 0)); } g.computeVertexNormals(); k.add(g, { c: '#2d1f86', me: 0, ro: 0.92, w: 0 }); k.add(lathe([[0.50, 0.07], [0.475, 0.17]], 48), { c: '#5a3a16', me: 0, ro: 0.6, w: 0 }); k.add(rbox(0.05, 0.16, 0.18, 0.02), { c: '#e2a928', me: 1, ro: 0.2 }, { p: [0.5, 0.12, 0] }); for (const [a, y, s] of [[0.3, 0.42, 0.1], [2.2, 0.36, 0.08], [4.1, 0.5, 0.09], [5.4, 0.3, 0.07], [3.2, 0.72, 0.06], [1.2, 0.66, 0.07]]) { const r = 0.44 - (y - 0.16) * 0.36 + 0.012; k.add(ext(star(5, s, s * 0.42), 0.02, 0.006), { c: '#f0bd3a', me: 1, ro: 0.2, w: 0 }, { p: [Math.cos(a) * r - Math.max(0, y - 0.5) ** 2 * 0.55, y, Math.sin(a) * r], r: [0, -a + PI / 2, 0] }); } }
};
const ANT = {
  ball(k) { k.add(cyl(0.07, 0.05, 0.08, 18), DK, { p: [0, 0.02, 0] }); k.add(tube([[0, 0, 0], [0, 0.3, 0], [0.01, 0.62, 0]], 0.02, 14, 8), ST); k.add(ball(0.12, 22), AG, { p: [0.01, 0.7, 0] }); },
  double(k) { for (const z of [-1, 1]) { k.add(cyl(0.05, 0.04, 0.06, 16), DK, { p: [0, 0.02, z * 0.3] }); k.add(tube([[0, 0, z * 0.3], [0, 0.3, z * 0.4], [0, 0.54, z * 0.56]], 0.018, 14, 8), ST); k.add(ball(0.09, 20), AG, { p: [0, 0.6, z * 0.6] }); } },
  ring(k) { k.add(cyl(0.07, 0.05, 0.08, 18), DK, { p: [0, 0.02, 0] }); k.add(cyl(0.02, 0.02, 0.4, 10), ST, { p: [0, 0.2, 0] }); k.add(torus(0.2, 0.035, 40), AG, { p: [0, 0.6, 0], r: [0, 0, PI / 2] }); },
  horns(k) { for (const z of [-1, 1]) { const g = lathe([[0.17, 0], [0.18, 0.03], [0.14, 0.2], [0.08, 0.42], [0.02, 0.6], [0.001, 0.62]], 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, p.getZ(i) + z * (0.52 * y - 0.62 * y * y)); } g.computeVertexNormals(); k.add(g, AC, { p: [0.05, -0.08, z * 0.42] }); } }
};

/* ---- cached geometry per battler design ---- */
const CACHE = {}, HATG = {}, LEGG = {};
const legGeo = c => LEGG[c] || (LEGG[c] = (() => { const k = new Kit(); LEG[c](k); return k.build(); })());
const hatGeo = h => HATG[h] || (HATG[h] = (() => { const k = new Kit(); HAT[h](k); return k.build(); })());
const HY = 1.36;   // height of the hull centre
export function robotGeo(fd) {
  const key = [fd.hull, fd.face, fd.ant, fd.original ? fd.id : fd.wk].join('|'); if (CACHE[key]) return CACHE[key];
  const hull = HULL[fd.hull] ? fd.hull : 'volt', k = new Kit(); k.push({ p: [0, HY, 0] }); const h = HULL[hull](k); addFace(k, fd.face || 'plate', h.f, fd.id === 'sue'); if (fd.ant === 'horns') { k.push({ p: [-0.05, h.top - 0.1, 0] }); ANT.horns(k); k.pop(); }
  // back pack and thrusters
  k.add(rbox(0.36, 0.66, 0.74, 0.08, 3), DK, { p: [h.bk - 0.02, 0.0, 0] }); for (let i = 0; i < 5; i++) k.add(rbox(0.06, 0.035, 0.5, 0.012), ST, { p: [h.bk - 0.21, 0.24 - i * 0.07, 0] });
  k.both(lathe([[0.10, 0.0], [0.115, -0.04], [0.15, -0.2], [0.19, -0.30], [0.175, -0.31], [0.13, -0.18], [0.09, -0.03]], 30), CU, { p: [h.bk - 0.06, -0.18, 0.22], r: [0, 0, -PI / 2 - 0.35] }); k.both(cyl(0.125, 0.125, 0.02, 24, 0.004), TH, { p: [h.bk - 0.20, -0.235, 0.22], r: [0, 0, -PI / 2 - 0.35] }); k.add(ball(0.035, 12), TG, { p: [h.bk - 0.2, 0.28, 0.27] });
  // waist and hip block
  k.add(cyl(0.46, 0.40, 0.24, 36, 0.04), DK, { p: [0, -0.80, 0] }); k.add(rbox(0.5, 0.2, 0.86, 0.07), DK2, { p: [0, -0.78, 0] }); for (const [x, z] of [[0.3, 0.25], [-0.3, 0.25]]) k.both(tube([[x * 0.8, -0.55, z], [x * 1.35, -0.72, z * 1.25], [x * 0.6, -0.86, z * 1.1]], 0.035, 12, 7), RB);
  // arms hold the weapon at chest height
  const sz = h.sh[1], sy = h.sh[0]; const limb = (a, b, r, m) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), l = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return [cyl(r, r * 0.86, l, 20, 0.02), m, new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1))]; };
  const E = [0.42, sy - 0.40, sz + 0.12], W = [0.92, -0.60, 0.24]; k.both(ball(0.19, 24), DK, { p: [0.04, sy, sz + 0.02] }); k.both(...limb([0.06, sy - 0.02, sz + 0.02], E, 0.105, TM)); k.both(ball(0.125, 20), ST, { p: E }); k.both(...limb(E, W, 0.09, DK)); k.both(rbox(0.2, 0.17, 0.15, 0.05), RB, { p: [0.95, -0.60, 0.22] });
  k.pop(); const body = k.build(), g = new Kit(), s = new Kit(), gd = (GUN[fd.original && GUN[fd.id] ? fd.id : GUN_BY_WK[fd.wk]] || GUN.volt)(g, s), gun = g.build(), spin = gd.spin ? s.build() : null; let ant = null; if (ANT[fd.ant] && fd.ant !== 'horns') { const a = new Kit(); ANT[fd.ant](a); ant = a.build(); } let gyro = null; if (h.gyro) { const a = new Kit(); a.add(torus(1.42, 0.035, 80), CH); a.add(torus(1.42, 0.014, 80), AG, { p: [0, 0.045, 0] }); for (let i = 0; i < 3; i++) { const t = i / 3 * TAU; a.add(ball(0.1, 18), AC, { p: [Math.cos(t) * 1.42, 0, Math.sin(t) * 1.42] }); } gyro = a.build(); }
  return (CACHE[key] = { body, gun, spin, spinAt: gd.spin, tip: gd.tip, ant, gyro, h, cls: fd.cls || 'medium', hullI: Object.keys(HULL).indexOf(hull) });
}

/* ---- one material for every part of a robot ---- */
export const PAINT = ['#0a57d6', '#c30f1c', '#e09a00', '#079447'], LIGHT = ['#3fa9ff', '#ff3b4a', '#ffc22e', '#36e58a'];
const FACE_GLSL = /* glsl */`
float sdE(vec2 p, vec2 r){ float k = length(p / r); return (k - 1.0) * min(r.x, r.y); }
float sdS(vec2 p, vec2 a, vec2 b){ vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0.0, 1.0)); }
float aa(float d, float w){ return smoothstep(w, -w, d); }
/* p is in robot radii, y up; returns brightness of the lit eye in x and white core in y */
vec2 eyeF(vec2 p, float sd, float w){ int e = int(uFace.x + 0.5); vec2 lk = uFace.zw; float a = 0.0, b = 0.0;
  if (e <= 1) { float k = e == 1 ? 1.32 : 1.0; a = aa(sdE(p, vec2(0.19, 0.24) * k), w); a *= 1.0 - aa(length(p - lk * 0.08) - 0.10 * k, w); b = aa(length(p - lk * 0.08 - vec2(-0.035, 0.05)) - 0.032, w); }
  else if (e == 2) a = aa(sdS(p, vec2(-0.16, sd * 0.05), vec2(0.16, -sd * 0.05)) - 0.045, w);
  else if (e == 3) a = aa(sdS(p, vec2(-0.15, 0.0), vec2(0.15, 0.0)) - 0.03, w);
  else if (e == 4) { float r = length(p + vec2(0.0, 0.08)); a = aa(abs(r - 0.16) - 0.045, w) * smoothstep(-0.02, 0.02, p.y + 0.05); }
  else if (e == 5) { float r = length(p), t = atan(p.y, p.x); a = aa(abs(fract(r * 11.0 - t / 6.2831853 + uTime * 0.7) - 0.5) / 11.0 - 0.018, w) * step(r, 0.24); }
  else { float t = atan(p.x, p.y), r = length(p); float k = 0.17 + 0.09 * cos(t * 5.0); a = aa(r - k, w); b = aa(r - k * 0.5, w); }
  return vec2(a, b); }
float mouthF(vec2 p, float w){ int m = int(uFace.y + 0.5); p.y += 0.24;
  if (m == 0) { vec2 q = p - vec2(0.0, 0.08); float r = length(q); return aa(abs(r - 0.18) - 0.026, w) * smoothstep(0.02, -0.02, q.y + 0.05); }
  if (m == 1) return aa(sdE(p, vec2(0.10, 0.12)), w);
  if (m == 2) { vec2 d = abs(p) - vec2(0.2, 0.06); float b = aa(max(d.x, d.y), w); return b * (1.0 - aa(abs(p.y) - 0.008, w)) * (1.0 - aa(abs(fract(p.x * 10.0) - 0.5) / 10.0 - 0.006, w)); }
  return aa(abs(p.y - 0.045 * sin(p.x * 32.0)) - 0.024, w) * step(abs(p.x), 0.21); }
vec3 faceC(vec2 p, vec3 tint, out float lens){ float w = max(fwidth(p.x), 0.003); vec2 cell = p * 58.0; float px = smoothstep(0.55, 0.38, max(abs(fract(cell.x) - 0.5), abs(fract(cell.y) - 0.5))); float vis = smoothstep(0.65, 0.25, fwidth(cell.x)); vec2 q = mix(p, (floor(cell) + 0.5) / 58.0, vis); float led = mix(0.72, px, vis);
  lens = 0.0; vec3 c = vec3(0.0); vec3 warm = mix(tint, vec3(1.0), 0.45);
  if (uKind > 1.5 && uKind < 2.5) { lens = 1.0; float r = length(p - vec2(0.0, 0.02)); vec2 o = p - vec2(0.0, 0.02) - uFace.zw * 0.10; float ro = length(o); float bl = uFace.x > 2.5 && uFace.x < 3.5 ? step(abs(p.y - 0.02), 0.03) : 1.0; float iris = aa(ro - 0.24, w) * (1.0 - aa(ro - 0.10, w)); float ray = 0.55 + 0.45 * sin(atan(o.y, o.x) * 26.0); c = tint * iris * (0.8 + 1.4 * ray) * smoothstep(0.24, 0.12, ro); c += tint * aa(abs(ro - 0.245) - 0.012, w) * 2.4; c += vec3(0.8, 0.9, 1.0) * aa(length(o - vec2(-0.09, 0.09)) - 0.03, w) * 1.4; c *= bl; c += tint * 0.05 * smoothstep(0.44, 0.2, r); return c * 1.5; }
  if (uKind > 2.5 && uKind < 3.5 && p.y > -0.2) { lens = 1.0; float sd = sign(p.x); vec2 o = p - vec2(sd * 0.32, 0.06) - uFace.zw * 0.05; float ro = length(o); float bl = uFace.x > 2.5 && uFace.x < 3.5 ? step(abs(o.y), 0.02) : 1.0; float hp = uFace.x > 3.5 && uFace.x < 4.5 ? step(-0.02, o.y) : 1.0; c = tint * (aa(abs(ro - 0.10) - 0.03, w) * 2.2 + smoothstep(0.09, 0.0, ro) * 0.9) * bl * hp; return c * 1.7; }
  if (uKind > 0.5 && uKind < 1.5 && p.y > -0.2) { float sd = sign(q.x); vec2 o = q - vec2(sd * 0.32, 0.09); o.x -= uFace.z * 0.05; int e = int(uFace.x + 0.5); float a = e == 4 ? eyeF(o, sd, w).x : e >= 5 ? eyeF(o, sd, w).x : aa(max(abs(o.x) - 0.21, abs(o.y - (e == 2 ? sd * o.x * 0.35 : 0.0)) - (e == 3 ? 0.015 : e == 1 ? 0.12 : 0.07)), w); c = tint * a * 2.4 * led + vec3(1.0) * aa(max(abs(o.x) - 0.15, abs(o.y) - (e == 3 ? 0.006 : 0.028)), w) * a * led * 1.2; }
  else { float sd = sign(q.x); vec2 c0 = uKind > 3.5 ? vec2(0.31, 0.15) : vec2(0.30, 0.07); vec2 f = eyeF((q - vec2(sd * c0.x, c0.y)) * (uKind > 3.5 ? 1.18 : 1.0), sd, w); c = warm * (f.x * 1.9 + f.y * 2.4) * led; }
  if (uKind < 3.5) { float m = mouthF(uKind > 0.5 ? q + vec2(0.0, uKind > 2.5 ? 0.11 : 0.08) : q, w); c += warm * m * 1.6 * led; }
  c += tint * 0.012 * led; return c; }
`;
const TRIM_GLSL = /* glsl */`
float trimF(vec3 p){ if (uTrim < -0.5) return 0.0; float u = atan(p.z, abs(p.x)) * 0.95, y = p.y - 1.36, w = max(fwidth(y), 0.004); int k = int(uTrim + 0.5);
  if (k == 0) return max(smoothstep(w, -w, abs(y + 0.44) - 0.085), smoothstep(w, -w, abs(y + 0.64) - 0.035));
  if (k == 1) { vec2 q = vec2(mod(u + 0.13, 0.26) - 0.13, y + 0.50); return smoothstep(w, -w, length(q) - 0.075); }
  if (k == 2) { float v = y + 0.52 - abs(mod(u + 0.4, 0.8) - 0.4) * 0.5; return max(smoothstep(w, -w, abs(v) - 0.055), smoothstep(w, -w, abs(v - 0.2) - 0.055)); }
  if (k == 3) { vec2 q = vec2(p.z, y + 0.05); float a = max(abs(q.x * 1.6 + q.y * 0.55 + 0.22) - 0.13, abs(q.y + 0.38) - 0.34); float b = max(abs(q.x * 1.6 + q.y * 0.55 - 0.02) - 0.13, abs(q.y + 0.10) - 0.36); return p.x < 0.0 ? smoothstep(w, -w, min(a, b)) : smoothstep(w, -w, abs(u - 0.0) - 0.0) * 0.0 + max(smoothstep(w, -w, abs(u + 1.1) - 0.09), smoothstep(w, -w, abs(u - 1.1) - 0.09)); }
  if (k == 4) return smoothstep(w, -w, abs(length(vec2(p.z, y)) - 0.80) - 0.06) * step(y, 0.1);
  vec2 c = floor(vec2(u, y) / 0.17); return mod(c.x + c.y, 2.0) < 0.5 && y < -0.32 && y > -0.67 ? 1.0 : 0.0; }
`;
const TRIM_OF = { volt: 3, bulwark: 0, zip: 0, sue: -1, scatter: -1, ricochet: 1 };
export function robotMaterial() {
  const G = SETS.grunge, col = () => new THREE.Color(1, 1, 1);
  const u = { uG: { value: G.a }, uGn: { value: G.n }, uTeam: { value: col() }, uAcc: { value: col() }, uTeamL: { value: col() }, uAccL: { value: col() }, uThr: { value: col() }, uThrK: { value: 0 }, uTrim: { value: 0 }, uKind: { value: 0 }, uFace: { value: new THREE.Vector4() }, uTime: { value: 0 }, uFlash: { value: 0 }, uDmg: { value: 0 }, uBuild: { value: 9 }, uSeam: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 1, 0, 99)) }, uIce: { value: 0 }, uHeat: { value: 0 }, uWear: { value: 0.35 } };
  onRebake(n => { if (n === 'grunge') { u.uG.value = SETS.grunge.a; u.uGn.value = SETS.grunge.n; } });
  const m = new THREE.MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: 0.09, envMapIntensity: 1 });
  return patch(m, {
    uniforms: u, key: 'robot', coat: true,
    vHead: 'attribute vec4 aC, aM; varying vec4 vC, vM; varying vec3 vO, vOn; flat varying vec3 vA0, vA1, vA2;',
    vBody: 'vC = aC; vM = aM; vO = transformed; vOn = objectNormal; vA0 = normalize(modelMatrix[0].xyz); vA1 = normalize(modelMatrix[1].xyz); vA2 = normalize(modelMatrix[2].xyz);',
    fHead: 'varying vec4 vC, vM; varying vec3 vO, vOn; flat varying vec3 vA0, vA1, vA2; uniform sampler2D uG, uGn; uniform vec3 uTeam, uAcc, uTeamL, uAccL, uThr; uniform float uThrK, uTrim, uKind, uTime, uFlash, uDmg, uBuild, uIce, uHeat, uWear; uniform vec4 uFace, uSeam[4];\n' + TRI + FACE_GLSL + TRIM_GLSL,
    fSurf: `if (vO.y > uBuild) discard; float slot = floor(vC.a + 0.5); vec3 nO = normalize(vOn); Srf g = triS(uG, uGn, vO, nO, 1.15); vec3 gc = sqrt(g.alb);
      float sMe = vM.x, sRo = vM.y, sCc = 0.0, sAo = 1.0; vec3 col = vC.rgb, sEm = vec3(0.0), nn = nO;
      float paint = (slot > 0.5 && slot < 3.5) ? 1.0 : 0.0; if (slot > 0.5 && slot < 1.5) col = uTeam; else if (slot > 1.5 && slot < 2.5) col = uAcc; else if (slot > 2.5 && slot < 3.5) col = mix(uTeam, uAcc, trimF(vO));
      if (slot > 2.5 && slot < 3.5) { vec3 pc = vO - vec3(0.0, 1.36, 0.0); float gv = 0.0; for (int i = 0; i < 4; i++) { vec4 s = uSeam[i]; vec3 tg = s.xyz - nO * dot(nO, s.xyz); float tl = length(tg); if (tl < 0.25) continue; float d = (dot(pc, s.xyz) - s.w) / tl; float gvi = smoothstep(0.019, 0.010, abs(d)); nn += tg / tl * sign(d) * smoothstep(0.034, 0.016, abs(d)) * 0.9 * (1.0 - gvi); gv = max(gv, gvi); } col *= 1.0 - 0.9 * gv; sRo = mix(sRo, 0.8, gv); paint *= 1.0 - gv; }
      if (paint > 0.5) { float th = 0.255 + 0.20 * uWear * vM.z + 0.13 * uDmg; float n = gc.g; float chip = smoothstep(0.012, -0.012, n - th), ring = smoothstep(0.045, 0.0, n - th) * (1.0 - chip); col *= 0.90 + 0.2 * gc.r; col = mix(col, col * 0.45 + 0.03, ring * 0.75); vec3 bare = mix(vec3(0.50, 0.49, 0.47), vec3(0.30, 0.16, 0.09), smoothstep(0.5, 0.75, gc.r) * 0.5); col = mix(col, bare, chip); sMe = chip; sRo = mix(0.30 + 0.16 * gc.b, 0.42, chip); sCc = (1.0 - chip) * (1.0 - 0.6 * ring); float sc = g.ro * (0.35 + 0.65 * vM.z); col = mix(col, col * 1.25 + 0.05, sc * 0.35); sCc *= 1.0 - sc * 0.6; nn = normalize(nn + (g.n - nO) * (0.16 + chip * 0.5)); }
      else if (slot < 0.5) { sRo = clamp(sRo * (0.78 + 0.5 * gc.r) + 0.10 * g.ro, 0.05, 1.0); col *= 0.86 + 0.28 * gc.r; col = mix(col, min(col * 1.6 + 0.05, vec3(0.8)), vM.z * sMe * 0.55); sRo = mix(sRo, sRo * 0.75, vM.z * sMe); nn = normalize(nn + (g.n - nO) * 0.35); }
      else if (slot > 3.5 && slot < 4.5) { col = vec3(0.03); sEm = uTeamL * uTeamL * 2.6 * vM.w; }
      else if (slot > 4.5 && slot < 5.5) { col = vec3(0.03); sEm = uAccL * uAccL * 2.6 * vM.w; }
      else if (slot > 5.5 && slot < 6.5) { col = vec3(0.02); sEm = uThr * uThrK; }
      else if (slot > 6.5 && slot < 7.5) { col = uTeam * (0.9 + 0.2 * gc.r); sRo = 0.34 + 0.2 * gc.b; sCc = 0.35; float fr = pow(1.0 - max(dot(normalize(vViewPosition), normalize(vNormal)), 0.0), 2.0); sEm = uTeam * (0.05 + 0.22 * fr); }
      else if (slot > 7.5 && slot < 8.5) { col = vec3(0.006); sMe = 0.0; sRo = 0.10; sCc = 1.0; float ln; vec2 fp = vec2(-vC.b, vC.g); sEm = faceC(fp, uAccL, ln) * (1.0 - 0.55 * uDmg * step(0.55, fract(uTime * 7.3 + fp.y * 3.0))); if (ln > 0.5) { float fz = pow(1.0 - max(dot(normalize(vViewPosition), normalize(vNormal)), 0.0), 3.0); col += vec3(0.05, 0.02, 0.09) * fz; } }
      else if (slot > 8.5 && slot < 9.5) { col = vec3(0.012, 0.02, 0.03); sRo = 0.05; sCc = 1.0; sEm = uAccL * 0.05; }
      else if (slot > 9.5) { col = vec3(0.4); sEm = vC.rgb * 5.0; }
      float dust = smoothstep(0.75, 0.0, vO.y) * 0.45 * smoothstep(0.25, 0.7, gc.r + 0.15) * step(slot, 3.5); float soot = uDmg * smoothstep(0.35, 0.7, gc.r + gc.b * 0.25) * step(slot, 7.5); col = mix(col, vec3(0.12, 0.105, 0.088), dust * 0.6); col *= 1.0 - 0.8 * soot; sRo = mix(sRo, 0.9, max(dust * 0.6, soot * 0.8)); sCc *= 1.0 - max(dust, soot);
      float up = smoothstep(0.2, 0.9, nO.y); col = mix(col, vec3(0.72, 0.86, 0.94), uIce * (0.35 + 0.5 * up) * smoothstep(0.25, 0.6, gc.g + 0.2)); sRo = mix(sRo, 0.35, uIce * 0.6);
      sEm += vec3(1.0, 0.92, 0.85) * uFlash * 0.75; if (uBuild < 8.0) sEm += uTeamL * 6.0 * smoothstep(0.16, 0.0, uBuild - vO.y); if (uHeat > 0.0 && slot < 0.5) sEm += vec3(1.0, 0.22, 0.03) * uHeat * smoothstep(0.55, 1.35, vO.x) * 1.8 * sMe;
      vec3 sNw = normalize(vA0 * nn.x + vA1 * nn.y + vA2 * nn.z); diffuseColor.rgb = col;`
  });
}

const EYE = { normal: 0, wide: 1, squint: 2, blink: 3, happy: 4, spiral: 5, sparkly: 6 }, MOUTH = { smile: 0, o: 1, gritted: 2, wavy: 3 }, KIND = { plate: 0, visor: 1, mono: 2, lens: 3, grille: 4 };
const THRC = { flame: ['#ff7a1f', 9], ion: ['#4fb4ff', 9], smoke: ['#ff9a5a', 3], sparkle: ['#ff6fd0', 8], rainbow: ['#ffffff', 7] };
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), wrap = a => { a = (a + PI) % TAU; if (a < 0) a += TAU; return a - PI; };

export class Robot {
  constructor(fd, o = {}) {
    const G = this.G = robotGeo(fd); this.fd = fd; this.root = new THREE.Group(); this.tilt = new THREE.Group(); this.body = new THREE.Group(); this.gun = new THREE.Group(); this.root.add(this.tilt); this.tilt.add(this.body); this.mat = robotMaterial(); this.u = this.mat.userData.u;
    const mesh = (g, p) => { const m = new THREE.Mesh(g, this.mat); m.castShadow = m.receiveShadow = true; p.add(m); return m; }; this.bodyM = mesh(G.body, this.body); this.gun.position.set(0.52, HY - 0.60, 0); this.body.add(this.gun); mesh(G.gun, this.gun);
    if (G.spin) { this.spin = mesh(G.spin, this.gun); this.spin.position.set(G.spinAt[0], G.spinAt[1], 0); } if (G.ant) { this.ant = new THREE.Group(); this.ant.position.set(fd.ant === 'double' ? -0.05 : -0.24, HY + G.h.top - 0.07, fd.ant === 'double' ? 0 : -0.24); this.body.add(this.ant); mesh(G.ant, this.ant); } if (G.gyro) { this.gyro = mesh(G.gyro, this.body); this.gyro.position.y = HY; }
    const lg = legGeo(G.cls); this.legs = [new THREE.Group(), new THREE.Group()]; this.legs.forEach((l, i) => { const m = mesh(lg, l); if (i) m.scale.z = -1; this.tilt.add(l); }); this.legYaw = 0; this.yaw = 0; this.t = Math.random() * 10; this.antA = 0; this.antB = 0; this.antV = 0; this.antW = 0; this.rec = 0; this.moving = 0; this.lean = [0, 0]; this.setHat('none'); this.setTeam(o.team || 0, o.accent || '#ffd23f');
    this.u.uTrim.value = fd.trimP >= 0 ? fd.trimP : (TRIM_OF[fd.hull] === undefined ? G.hullI % 6 : TRIM_OF[fd.hull]); this.u.uKind.value = KIND[fd.face] || 0; G.h.seam.forEach((s, i) => this.u.uSeam.value[i].set(...s)); const t = THRC[fd.thrust] || THRC.ion; this.thr = t; this.u.uThr.value.set(t[0]);
  }
  setHat(h) { if (h === this.hatId) return; this.hatId = h; if (this.hat) { this.body.remove(this.hat); this.hat = null; } this.u.uKind.value = KIND[this.fd.face] || 0; if (HAT[h]) { this.hat = new THREE.Mesh(hatGeo(h), this.mat); this.hat.castShadow = true; const H = this.G.h; this.hat.position.set(-0.04, HY + H.top - 0.06, 0); this.hat.scale.setScalar(0.92); this.body.add(this.hat); } else if (h === 'shades') { const k = new Kit(), f = this.G.h.f, P = { c: '#050506', me: 0, ro: 0.04, w: 0, t: 9 }; k.push({ p: [f[0] + 0.12, HY + f[1] + 0.08 * f[3], 0], r: [0, 0, f[2]], s: [1, f[3], f[3]] }); k.both(slab(rrShape(0.52, 0.36, 0.13), 0.07, 0.025), P, { p: [0, 0, 0.32] }); k.add(rbox(0.05, 0.06, 0.2, 0.02), DK2, { p: [0, 0.05, 0] }); k.both(rbox(0.6, 0.05, 0.05, 0.02), DK2, { p: [-0.3, 0.06, 0.6] }); this.hat = new THREE.Mesh(k.build(), this.mat); this.body.add(this.hat); } }
  setTeam(team, accent) { this.team = team; this.u.uTeam.value.set(PAINT[team] || PAINT[0]); this.u.uTeamL.value.set(LIGHT[team] || LIGHT[0]); const c = new THREE.Color(accent), h = {}; c.getHSL(h); this.u.uAcc.value.setHSL(h.h, Math.min(0.92, h.s), Math.min(0.5, h.l * 0.78)); this.u.uAccL.value.setHSL(h.h, Math.min(1, h.s), 0.56); }
  /* s: { x, z, r, aim, vx, vz, dt, recoil, mood, moving, walk, dash, dashK, hp, flash, invuln, slow, od, cele, emote, build, bounce } in metres and radians */
  update(s) {
    const dt = Math.min(0.05, s.dt), R = this.root, u = this.u; this.t += dt; const t = this.t, idle = this.fd.idle; R.position.set(s.x, 0, s.z); R.scale.setScalar(s.r);
    const sp = Math.hypot(s.vx, s.vz); this.moving = damp(this.moving, s.moving, 12, dt); let want = sp > 0.6 ? Math.atan2(s.vz, s.vx) : s.aim, rev = 1; if (Math.abs(wrap(want - s.aim)) > PI * 0.6) { want += PI; rev = -1; } this.legYaw += wrap(want - this.legYaw) * (1 - Math.exp(-9 * dt)); this.yaw = s.aim;
    const mv = this.moving, ph = s.walk * 0.075 * rev, wob = Math.sin(t * 2.1); let by = Math.sin(t * 2.2) * 0.014 * (1 - mv), rx = 0, rz = 0;
    if (idle === 'hover') by += 0.06 + Math.sin(t * 1.9) * 0.05; else if (idle === 'wobble') rx += Math.sin(t * 3) * 0.05; else if (idle === 'sway') rz += Math.sin(t * 1.8) * 0.05; else if (idle === 'jitter') { by += Math.sin(t * 47) * 0.006; rx += Math.sin(t * 39) * 0.008; } else if (idle === 'pulse') by += Math.max(0, Math.sin(t * 4)) * 0.025; else if (idle === 'spin') rx += Math.sin(t * 1.3) * 0.03, rz += Math.cos(t * 1.3) * 0.03;
    by += Math.abs(Math.sin(ph)) * 0.075 * mv; rx += Math.sin(ph) * 0.045 * mv;
    // lean into movement, flinch from hits
    const tl = [s.vx * 0.021, s.vz * 0.021]; this.lean[0] = damp(this.lean[0], tl[0], 9, dt); this.lean[1] = damp(this.lean[1], tl[1], 9, dt); this.tilt.rotation.set(this.lean[1] + (s.hitX || 0), 0, -this.lean[0] + (s.hitZ || 0)); this.tilt.position.y = s.bounce || 0; if (s.dash > 0) { this.tilt.rotation.z -= s.dash * s.dx * 0.42; this.tilt.rotation.x += s.dash * s.dz * 0.42; }
    this.body.rotation.set(rx, -s.aim + (s.spin || 0), rz); this.body.position.y = by; this.rec = Math.max(0, Math.min(1, s.recoil)); this.gun.position.x = 0.52 - this.rec * 0.17; this.gun.rotation.z = this.rec * 0.05;
    if (this.spin) { const A = this.G.spinAt; if (A[3]) this.spin.rotation.y = t * A[2]; else this.spin.rotation.x += dt * A[2] * (A[2] > 20 ? Math.max(0.03, s.spinup || 0) : 1); } if (this.gyro) this.gyro.rotation.set(0.5 + Math.sin(t) * 0.12, t * 2.2, 0.25);
    this.legs.forEach((l, i) => { const sd = i ? 1 : -1, p = ph + i * PI, c = Math.cos(this.legYaw), q = Math.sin(this.legYaw), f = mv * Math.cos(p) * 0.26, up = mv * Math.max(0, Math.sin(p)) * 0.20 + (s.bounce > 0.05 ? -0.0 : 0), w = this.G.cls === 'heavy' ? 0.50 : 0.42; l.position.set(c * f - q * sd * w, up, q * f + c * sd * w); l.rotation.y = -this.legYaw; l.rotation.order = 'YXZ'; l.rotation.z = mv * Math.cos(p) * -0.22; });
    if (this.ant) { const ax = -(s.vx * Math.cos(s.aim) + s.vz * Math.sin(s.aim)), az = -(-s.vx * Math.sin(s.aim) + s.vz * Math.cos(s.aim)); this.antV += ((ax * 0.055 - this.antA) * 160 - this.antV * 7) * dt; this.antA += this.antV * dt; this.antW += ((az * 0.055 - this.antB) * 160 - this.antW * 7) * dt; this.antB += this.antW * dt; this.ant.rotation.set(Math.max(-0.7, Math.min(0.7, this.antB)), 0, -Math.max(-0.7, Math.min(0.7, this.antA)) + this.rec * 0.06); } if (this.hat && this.hatId !== 'shades') { this.hat.rotation.x = this.antB * 0.12; this.hat.rotation.z = -this.antA * 0.12; }
    const mo = s.mood || { e: 'normal', m: 'smile' }; u.uFace.value.set(EYE[mo.e] || 0, MOUTH[mo.m] || 0, Math.sin(t * 0.9) * 0.35 * (1 - mv), Math.sin(t * 0.7 + 1) * 0.25); u.uTime.value = t; u.uFlash.value = s.flash || 0; u.uDmg.value = s.hp === undefined ? 0 : Math.max(0, 0.62 - s.hp) * 1.5; u.uBuild.value = s.build === undefined ? 9 : s.build; u.uIce.value = damp(u.uIce.value, s.slow ? 1 : 0, 6, dt); u.uHeat.value = damp(u.uHeat.value, s.recoil > 0.5 ? 1 : 0, s.recoil > 0.5 ? 1.6 : 0.8, dt) * 1; u.uThrK.value = damp(u.uThrK.value, this.thr[1] * (0.12 + mv * 0.9 + (s.dash > 0 ? 2.2 : 0) + (s.od ? 1 : 0)), 14, dt); if (this.fd.thrust === 'rainbow') u.uThr.value.setHSL((t * 0.6) % 1, 1, 0.6);
  }
  muzzle(v) { return this.gun.localToWorld(v.set(this.G.tip, 0, 0)); }
  nozzle(v, i) { return this.body.localToWorld(v.set(this.G.h.bk - 0.32, HY - 0.28, i ? 0.22 : -0.22)); }
  dispose() { this.mat.dispose(); if (this.hatId === 'shades' && this.hat) this.hat.geometry.dispose(); }
}
export { HY, HULL, HAT };
