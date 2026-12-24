// The cast. Shapes and colours come from the toy photos; people are cartoon versions.
import * as THREE from 'three';
import { Builder, cap, ell, box, mir, C } from './sculpt.js';
import { noise, smooth } from './util.js';
const mix = (c, h, t) => { const d = C(h); for (let i = 0; i < 3; i++) c[i] += (d[i] - c[i]) * t; };
const mul = (c, m) => { c[0] *= m; c[1] *= m; c[2] *= m; };
const sph = new THREE.SphereGeometry(1, 20, 14), cone = new THREE.ConeGeometry(1, 1, 8, 1).translate(0, .5, 0), disc = new THREE.SphereGeometry(1, 14, 10);
// Cone from a to b with a given base radius
function spike(B, bone, col, a, b, r, o = {}) {
  const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), l = d.length();
  const m = new THREE.Matrix4().compose(A, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(r, l, r));
  B.hard(bone, cone, col, { m, rough: .4, ...o });
}
const spike2 = (B, bone, col, a, b, r, o) => { spike(B, bone, col, a, b, r, o); spike(B, bone.replace(/L$/, 'R'), col, [-a[0], a[1], a[2]], [-b[0], b[1], b[2]], r, o); };
function eye(B, bone, p, r, iris, dir = [.8, .1, .6], { white = '#fbf6ea', slit = 0, pupil = .55 } = {}) {
  const d = new THREE.Vector3(...dir).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d), at = k => new THREE.Vector3(...p).addScaledVector(d, r * k);
  const put = (col, k, s, o) => { const m = new THREE.Matrix4().compose(at(k), q, new THREE.Vector3(...s)); B.hard(bone, disc, col, { m, ...o }); };
  put(white, 0, [r, r, r], { rough: .18 }); put(iris, .42, [r * .74, r * .74, r * .62], { rough: .15, glow: .15 });
  put('#0c0a0c', .72, [r * (slit || pupil), r * pupil * 1.15, r * .38], { rough: .08 });
  const h = at(1.02).add(new THREE.Vector3(0, r * .3, 0)); B.hard(bone, disc, '#ffffff', { p: [h.x + r * .16 * Math.sign(d.x || 1), h.y, h.z], s: r * .17, glow: .8, rough: .1 });
}
const eyes = (B, p, r, iris, dir, o) => { eye(B, 'eyeL', p, r, iris, dir, o); eye(B, 'eyeR', [-p[0], p[1], p[2]], r, iris, [-dir[0], dir[1], dir[2]], o); };

// ---- CHONK: the fat armoured dinosaur -------------------------------------------------
export function chonk() {
  const T = '#3f7a74', T2 = '#2f5f5e', Y = '#d3b22a', Y2 = '#b8921c';
  const B = new Builder([['hips', 0, [0, .95, -.3]], ['chest', 'hips', [0, .98, .35]], ['head', 'chest', [0, 1.05, .98]], ['jaw', 'head', [0, .93, 1.12]], ['eyeL', 'head', [.3, 1.13, 1.45]], ['eyeR', 'head', [-.3, 1.13, 1.45]],
    ['tail1', 'hips', [0, 1.0, -1.05]], ['tail2', 'tail1', [0, 1.0, -1.5]], ['tail3', 'tail2', [0, 1.04, -1.9]],
    ['legFL', 'chest', [.56, .72, .58]], ['footFL', 'legFL', [.64, .3, .62]], ['legFR', 'chest', [-.56, .72, .58]], ['footFR', 'legFR', [-.64, .3, .62]],
    ['legBL', 'hips', [.58, .74, -.6]], ['footBL', 'legBL', [.66, .3, -.6]], ['legBR', 'hips', [-.58, .74, -.6]], ['footBR', 'legBR', [-.66, .3, -.6]]]);
  const shell = [], S = { c: [0, 1.02, -.02], r: [.92, .68, 1.16] };
  for (let i = 0; i < 6; i++) for (const x of [0, .34, .64]) {
    const z = -.92 + i * .36 + (x === .34 ? .1 : 0), q = 1 - (x / S.r[0]) ** 2 - ((z - S.c[2]) / S.r[2]) ** 2; if (q < .03) continue;
    const y = S.c[1] + S.r[1] * Math.sqrt(q), rz = -Math.atan2(x * .9, .85) * 57; const e = ell(z > 0 ? 'chest' : 'hips', i % 2 ? T : '#478a82', [x, y - .03, z], [x ? .155 : .175, .12, .17], { rot: [z * 22, 0, rz], k: .035 });
    x ? shell.push(...mir([{ ...e, bone: e.bone }])) : shell.push(e);
  }
  B.blob({ kind: 1, cell: .058, soft: .13, prims: [
    ell('hips', T, [0, 1.03, -.42], [.86, .66, .8], { k: .2 }), ell('chest', T, [0, 1.02, .34], [.84, .64, .82], { k: .3 }), ell('chest', Y, [0, .82, .3], [.76, .54, .78], { k: .1 }), ell('hips', Y, [0, .82, -.4], [.78, .54, .76], { k: .1 }), ...shell,
    cap('chest', T, [0, 1.02, .8], [0, 1.05, 1.1], .42, .34, { k: .12 }), cap('hips', T, [0, 1.0, -.95], [0, 1.0, -1.3], .4, .27, { k: .2 }), cap('tail1', T, [0, 1.0, -1.1], [0, 1.0, -1.5], .3, .19, { k: .1 }), cap('tail2', T2, [0, 1.0, -1.5], [0, 1.03, -1.9], .19, .14, { k: .06 }),
    cap('tail3', T2, [0, 1.03, -1.88], [0, 1.05, -2.1], .15, .15, { k: .05 }), ...mir([ell('tail3', T, [.17, 1.06, -2.2], [.24, .22, .3], { k: .05 })]),
    ...mir([cap('legFL', Y, [.5, .78, .56], [.62, .36, .6], .29, .22, { k: .14 }), cap('footFL', Y, [.63, .36, .6], [.66, .14, .64], .21, .2, { k: .08 }), ell('footFL', Y, [.67, .12, .72], [.23, .13, .27], { k: .06 }),
      cap('legBL', Y, [.52, .8, -.58], [.64, .36, -.6], .33, .23, { k: .14 }), cap('footBL', Y, [.65, .36, -.6], [.68, .14, -.58], .21, .2, { k: .08 }), ell('footBL', Y, [.69, .12, -.5], [.23, .13, .27], { k: .06 })])],
    paint(c, x, y, z, X, Y_, Z, m) { mul(c, .86 + noise(x * 7 + 9, z * 7 + y * 5) * .3); if (c[2] > c[0]) { mix(c, '#79b3a6', smooth(1.35, 1.8, y) * .4); m[0] = .6; } else if (y < .2) mix(c, Y2, .5); } });
  B.blob({ kind: 1, cell: .036, soft: .05, prims: [
    ell('head', T, [0, 1.1, 1.24], [.4, .31, .42], { k: .1 }), ell('head', T2, [0, 1.02, 1.6], [.27, .21, .3], { k: .16 }), ell('head', T2, [0, 1.0, 1.8], [.19, .16, .14], { k: .1 }), ell('head', Y, [0, .94, 1.42], [.29, .1, .36], { k: .04 }),
    ...mir([cap('head', T, [.16, 1.29, 1.5], [.37, 1.27, 1.3], .075, .085, { k: .05 }), ell('head', T, [.33, 1.02, 1.12], [.12, .12, .15], { k: .06 }), ell('head', '#2a5150', [.1, 1.12, 1.86], [.05, .035, .05], { k: .04 })]), ell('head', '#478a82', [0, 1.38, 1.25], [.14, .07, .17], { k: .05 }), ...mir([ell('head', '#478a82', [.2, 1.36, 1.08], [.12, .07, .13], { k: .05 })])],
    paint(c, x, y, z, X, Y_, Z, m) { mul(c, .88 + noise(x * 11, z * 11 + y * 7) * .25); m[0] = .6; if (Y_ < -.6 && y < 1) mix(c, '#7d1f2b', .8); const nx = Math.abs(x) - .075, ny = y - 1.08, nz = z - 1.92; if (nx * nx + ny * ny + nz * nz < .0016) mix(c, '#0c1a1a', .9); } });
  B.blob({ kind: 1, cell: .036, soft: .05, prims: [ell('jaw', Y, [0, .86, 1.38], [.26, .11, .4], { k: .06 }), ell('jaw', Y, [0, .85, 1.68], [.17, .08, .14], { k: .08 }), cap('jaw', Y, [0, .88, 1.05], [0, .86, 1.25], .2, .16, { k: .08 })],
    paint(c, x, y, z, X, Y_, Z, m) { if (Y_ > .55) mix(c, '#c23a4a', .9); } });
  B.blob({ cell: .04, prims: [ell('jaw', '#e2566a', [0, .94, 1.42], [.13, .04, .3], { k: .02 })], rough: .25 });
  spike2(B, 'head', '#e9dfc0', [.27, 1.3, 1.02], [.5, 1.52, .78], .1); spike2(B, 'head', '#e9dfc0', [.38, 1.02, 1.12], [.62, .96, .98], .08);
  for (const [x, z] of [[.8, .72], [.93, .4], [.97, .05], [.96, -.3], [.88, -.64], [.7, -.94]]) spike2(B, z > 0 ? 'chest' : 'hips', '#e9dfc0', [x - .1, .96, z], [x + .2, 1.04, z - .12], .1);
  for (const [z, x] of [[-1.2, .27], [-1.5, .19], [-1.78, .14]]) spike2(B, z < -1.45 ? 'tail2' : 'tail1', '#e9dfc0', [x - .04, 1.02, z], [x + .13, 1.08, z - .08], .06);
  for (const [b, x, z] of [['footFL', .67, .97], ['footBL', .69, -.25]]) for (const k of [-.13, 0, .13]) B.hard2(b, sph, '#5a4a22', { p: [x + k, .07, z - Math.abs(k) * .35], s: [.055, .06, .07], rough: .35 });
  eyes(B, [.29, 1.15, 1.44], .1, '#e98a1c', [.75, .12, .62]); return B.done();
}
// ---- SLIM: the skinny raptor ----------------------------------------------------------
export function slim() {
  const G = '#2f5a30', G2 = '#1f4326', L = '#7e8a3a', O = '#d8702a';
  const B = new Builder([['hips', 0, [0, 1.12, -.05]], ['chest', 'hips', [0, 1.2, .38]], ['neck', 'chest', [0, 1.34, .66]], ['head', 'neck', [0, 1.68, .9]], ['jaw', 'head', [0, 1.62, 1.0]], ['eyeL', 'head', [.15, 1.78, 1.1]], ['eyeR', 'head', [-.15, 1.78, 1.1]],
    ['tail1', 'hips', [0, 1.16, -.4]], ['tail2', 'tail1', [0, 1.2, -.9]], ['tail3', 'tail2', [0, 1.26, -1.4]], ['tail4', 'tail3', [0, 1.34, -1.85]],
    ['legBL', 'hips', [.2, 1.08, -.05]], ['shinL', 'legBL', [.26, .66, .16]], ['footBL', 'shinL', [.27, .28, -.16]], ['legBR', 'hips', [-.2, 1.08, -.05]], ['shinR', 'legBR', [-.26, .66, .16]], ['footBR', 'shinR', [-.27, .28, -.16]],
    ['armL', 'chest', [.2, 1.12, .55]], ['foreL', 'armL', [.27, .88, .6]], ['handL', 'foreL', [.27, .76, .84]], ['armR', 'chest', [-.2, 1.12, .55]], ['foreR', 'armR', [-.27, .88, .6]], ['handR', 'foreR', [-.27, .76, .84]]]);
  B.blob({ kind: 1, cell: .042, soft: .09, prims: [
    ell('hips', G, [0, 1.14, -.08], [.27, .31, .42], { k: .1 }), ell('chest', G, [0, 1.17, .36], [.26, .29, .4], { k: .2 }), ell('chest', L, [0, 1.03, .3], [.2, .2, .42], { k: .1 }), cap('neck', G, [0, 1.26, .6], [0, 1.62, .84], .2, .15, { k: .15 }), cap('neck', L, [0, 1.2, .68], [0, 1.52, .9], .13, .1, { k: .05 }),
    cap('tail1', G, [0, 1.15, -.35], [0, 1.2, -.9], .24, .16, { k: .14 }), cap('tail2', G, [0, 1.2, -.9], [0, 1.26, -1.4], .16, .11, { k: .05 }), cap('tail3', G, [0, 1.26, -1.4], [0, 1.34, -1.85], .11, .075, { k: .05 }), cap('tail4', G2, [0, 1.34, -1.85], [0, 1.46, -2.3], .075, .03, { k: .04 }),
    ...mir([cap('legBL', G, [.17, 1.1, -.08], [.26, .7, .14], .22, .13, { k: .12 }), cap('shinL', G, [.26, .7, .14], [.27, .3, -.16], .12, .065, { k: .05 }), cap('footBL', G2, [.27, .3, -.16], [.27, .08, .02], .065, .06, { k: .04 }), ...[-.09, 0, .09].map(k => cap('footBL', G2, [.27 + k * .4, .07, .02], [.27 + k * 1.3, .045, .26 - Math.abs(k)], .055, .038, { k: .03 }))]),
    ...mir([cap('armL', G, [.18, 1.12, .54], [.27, .9, .6], .09, .06, { k: .06 }), cap('foreL', G, [.27, .9, .6], [.27, .77, .82], .055, .042, { k: .03 }), ell('handL', G2, [.27, .75, .87], [.055, .04, .065], { k: .03 })])],
    paint(c, x, y, z, X, Y, Z, m) { const s = Math.sin(z * 15 + Math.abs(x) * 5 + noise(x * 5, z * 5) * 3); if (c[1] > c[0]) { mix(c, G2, smooth(.2, .8, s) * .75 * smooth(1.05, 1.25, y)); mix(c, O, smooth(.12, .3, Math.abs(X)) * smooth(.34, .1, Math.hypot(z + .12, (y - 1.12) * .9)) * .92); } mul(c, .85 + noise(x * 12, z * 12 + y * 9) * .3); m[0] = .6; } });
  B.blob({ kind: 1, cell: .026, soft: .04, prims: [ell('head', G, [0, 1.74, 1.0], [.165, .15, .22], { k: .08 }), cap('head', G, [0, 1.72, 1.1], [0, 1.68, 1.42], .125, .085, { k: .08 }), ell('head', G2, [0, 1.79, 1.24], [.06, .05, .2], { k: .05 }), ...mir([cap('head', G2, [.1, 1.87, 1.2], [.13, 1.88, .98], .035, .045, { k: .03 }), ell('head', G2, [.05, 1.73, 1.48], [.03, .02, .03], { k: .02 })])],
    paint(c, x, y, z, X, Y, Z, m) { if (Y < -.5 && z > .98) mix(c, '#7d1f2b', .85); mix(c, L, smooth(1.72, 1.64, y) * .7); mul(c, .85 + noise(x * 20, z * 16) * .3); m[0] = .55; } });
  B.blob({ kind: 1, cell: .026, prims: [cap('jaw', L, [0, 1.58, 1.0], [0, 1.57, 1.4], .085, .055, { k: .05 }), ell('jaw', L, [0, 1.58, .96], [.11, .07, .1], { k: .05 })], paint(c, x, y, z, X, Y) { if (Y > .5) mix(c, '#c23a4a', .9); } });
  for (let i = 0; i < 6; i++) { const z = 1.12 + i * .058, x = .098 - i * .008; spike2(B, 'head', '#fff8e6', [x, 1.625 + i * .001, z], [x, 1.565, z], .014); spike2(B, 'jaw', '#fff8e6', [x - .035, 1.605, z - .02], [x - .03, 1.65, z - .02], .012); }
  for (const k of [-.05, 0, .05]) spike2(B, 'handL', '#f0e6cc', [.27 + k, .75, .9], [.27 + k * 1.5, .66, 1.05], .022);
  for (const k of [-.09, 0, .09]) spike2(B, 'footBL', '#f0e6cc', [.27 + k * 1.3, .055, .27 - Math.abs(k)], [.27 + k * 1.4, .02, .38 - Math.abs(k)], .03);
  spike2(B, 'footBL', '#f0e6cc', [.2, .1, .08], [.19, .24, .2], .03);
  for (let i = 0; i < 9; i++) { const z = .5 - i * .2; spike(B, z > 0 ? 'chest' : z > -.4 ? 'hips' : z > -.9 ? 'tail1' : 'tail2', O, [0, z > 0 ? 1.42 : z > -.4 ? 1.42 : 1.36 - (z + .4) * -.03, z], [0, (z > -.4 ? 1.58 : 1.48), z - .1], .035); }
  eyes(B, [.125, 1.78, 1.12], .058, '#ffd23a', [.8, .1, .6], { slit: .22, white: '#ffe98a' }); return B.done();
}
// ---- HORNLINGS and the ORANGE DRAGON ---------------------------------------------------
export function dragon({ body = '#ee5a1b', belly = '#f4dfae', horn = '#6d2c22', claw = '#5a221c', iris = '#e2b43a', wings = 0, spikes = 0, big = 0 } = {}) {
  const w = wings, bones = [['hips', 0, [0, .5, -.22]], ['chest', 'hips', [0, .54, .12]], ['head', 'chest', [0, .84, .3]], ['jaw', 'head', [0, .78, .42]], ['eyeL', 'head', [.25, 1.05, .72]], ['eyeR', 'head', [-.25, 1.05, .72]], ['tail1', 'hips', [0, .5, -.5]], ['tail2', 'tail1', [0, .46, -.8]], ['tail3', 'tail2', [0, .5, -1.1]],
    ['legFL', 'chest', [.2, .42, .2]], ['footFL', 'legFL', [.25, .2, .24]], ['legFR', 'chest', [-.2, .42, .2]], ['footFR', 'legFR', [-.25, .2, .24]], ['legBL', 'hips', [.21, .42, -.26]], ['footBL', 'legBL', [.26, .2, -.26]], ['legBR', 'hips', [-.21, .42, -.26]], ['footBR', 'legBR', [-.26, .2, -.26]]];
  if (w) bones.push(['wing1L', 'chest', [.16, .78, .05]], ['wing2L', 'wing1L', [.75, 1.12, -.02]], ['wing3L', 'wing2L', [1.5, 1.05, -.12]], ['wing1R', 'chest', [-.16, .78, .05]], ['wing2R', 'wing1R', [-.75, 1.12, -.02]], ['wing3R', 'wing2R', [-1.5, 1.05, -.12]]);
  const B = new Builder(bones), dark = new THREE.Color(body).multiplyScalar(.55).getStyle();
  B.blob({ kind: 1, cell: big ? .034 : .046, soft: .07, prims: [
    ell('hips', body, [0, .52, -.24], [.27, .26, .34], { k: .1 }), ell('chest', body, [0, .55, .1], [.26, .27, .3], { k: .15 }), ell('chest', belly, [0, .45, .12], [.2, .2, .29], { k: .05 }), ell('hips', belly, [0, .43, -.2], [.2, .19, .28], { k: .05 }), cap('chest', body, [0, .62, .2], [0, .86, .34], .2, .2, { k: .1 }),
    cap('tail1', body, [0, .5, -.45], [0, .46, -.8], .18, .12, { k: .1 }), cap('tail2', body, [0, .46, -.8], [0, .5, -1.1], .12, .08, { k: .04 }), cap('tail3', body, [0, .5, -1.1], [0, .62, -1.36], .08, .04, { k: .03 }), box('tail3', horn, [0, .68, -1.46], [.03, .12, .12], .02, { rot: [45, 0, 0], k: .03 }),
    ...mir([cap('legFL', body, [.18, .44, .2], [.25, .22, .24], .13, .1, { k: .07 }), cap('footFL', body, [.25, .22, .24], [.26, .08, .27], .1, .1, { k: .04 }), cap('legBL', body, [.18, .44, -.26], [.26, .22, -.26], .15, .11, { k: .07 }), cap('footBL', body, [.26, .22, -.26], [.27, .08, -.22], .1, .1, { k: .04 }), ...[-.06, 0, .06].flatMap(k => [ell('footFL', claw, [.26 + k, .055, .36 - Math.abs(k) * .5], [.042, .05, .075], { k: .015 }), ell('footBL', claw, [.27 + k, .055, -.12 - Math.abs(k) * .5], [.042, .05, .075], { k: .015 })])])],
    paint(c, x, y, z, X, Y, Z, m) { mul(c, .88 + noise(x * 9, z * 9 + y * 6) * .24); if (Y > .5 && y > .5) mix(c, dark, .35 * smooth(.12, .02, Math.abs(x))); m[0] = .6; } });
  B.blob({ kind: 1, cell: big ? .031 : .04, soft: .04, prims: [
    ell('head', body, [0, 1.02, .46], [.37, .32, .36], { k: .1 }), ell('head', body, [0, .97, .74], [.28, .2, .25], { k: .14 }), cap('head', body, [0, 1.17, .66], [0, 1.02, .98], .1, .065, { k: .12 }), ell('head', belly, [0, .85, .6], [.31, .08, .36], { k: .03 }),
    ...mir([cap('head', body, [.13, 1.25, .72], [.35, 1.2, .56], .065, .075, { k: .05 }), ell('head', body, [.36, .98, .3], [.1, .07, .15], { rot: [0, 20, 15], k: .05 }), cap('head', horn, [.17, 1.24, .4], [.23, 1.46, .36], .115, .11, { k: .03 }), cap('head', horn, [.23, 1.46, .36], [.27, 1.62, .2], .105, .095, { k: .02 }), cap('head', horn, [.27, 1.62, .2], [.31, 1.6, .02], .09, .07, { k: .02 }), cap('head', horn, [.31, 1.6, .02], [.37, 1.46, -.04], .065, .035, { k: .02 })])],
    paint(c, x, y, z, X, Y, Z, m) { m[0] = .55; if (y > 1.3) { mul(c, .7 + .5 * Math.abs(Math.sin((y - z) * 17))); m[0] = .5; } else if (Y < -.5 && y < .92) mix(c, '#7d1f2b', .8); else mul(c, .92 + noise(x * 9, z * 9) * .16); const nx = Math.abs(x) - .06, ny = y - 1.05, nz = z - .99; if (nx * nx + ny * ny * 2 + nz * nz < .0011) mix(c, '#2a0d08', .9); } });
  B.blob({ kind: 1, cell: .03, prims: [ell('jaw', belly, [0, .79, .64], [.27, .08, .32], { k: .04 }), ell('jaw', belly, [0, .8, .42], [.24, .1, .16], { k: .05 })], paint(c, x, y, z, X, Y) { if (Y > .6) mix(c, '#c23a4a', .9); } });
  for (const [x, z] of [[.2, .84], [.25, .66], [.1, .93]]) { spike2(B, 'head', '#fffaf0', [x, .86, z], [x, .78, z + .01], .028); }
  eyes(B, [.235, 1.075, .74], .11, iris, [.62, .06, .78], { pupil: .5 });
  // heavy eyelids give the toy its sly look
  for (const s of [1, -1]) B.hard('head', new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, 0, 1.2), body, { p: [.232 * s, 1.078, .736], r: [34, 0, -14 * s], s: [.119, .119, .119], rough: .5 });
  const back = [[.05, .78, 'chest'], [-.12, .8, 'chest'], [-.3, .78, 'hips'], [-.46, .7, 'hips'], [-.62, .63, 'tail1'], [-.78, .58, 'tail1']]; for (const [z, y, b] of back) spike(B, b, horn, [0, y - .05, z], [0, y + (spikes ? .2 : .1), z - .08], spikes ? .06 : .045);
  if (w) {
    for (const s of ['L', 'R']) {
      const f = s === 'L' ? 1 : -1, p = a => [a[0] * f, a[1], a[2]];
      B.blob({ kind: 1, cell: .032, soft: .04, prims: [cap('wing1' + s, dark, p([.14, .78, .05]), p([.75, 1.12, -.02]), .07, .05, { k: .04 }), cap('wing2' + s, dark, p([.75, 1.12, -.02]), p([1.5, 1.05, -.12]), .05, .035, { k: .03 }), cap('wing3' + s, dark, p([1.5, 1.05, -.12]), p([2.1, .82, -.35]), .035, .018, { k: .02 }), cap('wing2' + s, dark, p([.75, 1.12, -.02]), p([.95, .86, -.95]), .035, .018, { k: .02 }), cap('wing3' + s, dark, p([1.5, 1.05, -.12]), p([1.62, .8, -.9]), .03, .016, { k: .02 })] });
      spike(B, 'wing2' + s, claw, p([.75, 1.14, 0]), p([.8, 1.32, .08]), .045);
      // membrane: a sheet hung between the finger bones
      const top = [[.12, .74, .02], [.75, 1.12, -.02], [1.5, 1.05, -.12], [2.1, .82, -.35]], bot = [[.12, .58, -.62], [.95, .86, -.95], [1.62, .8, -.9], [2.1, .82, -.36]], N = 24, M = 8, pos = [], idx = [];
      for (let i = 0; i <= N; i++) { const u = i / N * 3, k = Math.min(2, u | 0), t = u - k, L = (a, j) => a[k][j] + (a[k + 1][j] - a[k][j]) * t; for (let j = 0; j <= M; j++) { const v = j / M * (1 - .22 * Math.sin(Math.PI * t)); pos.push((L(top, 0) + (L(bot, 0) - L(top, 0)) * v) * f, L(top, 1) + (L(bot, 1) - L(top, 1)) * v - Math.sin(v * 3.14) * .05, L(top, 2) + (L(bot, 2) - L(top, 2)) * v); } }
      for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, b, a + 1, b, b + 1, a + 1, a, a + 1, b, b, a + 1, b + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => i % 3 === 1 ? 1 : 0), 3));
      B.hard('wing1' + s, g, belly, { rough: .6, glow: .12, paint(c, x, y, z) { mix(c, body, .45 + .4 * smooth(-.9, .1, z)); }, weights: (x) => { x = Math.abs(x); if (x < .75) return [['wing1' + s, 1 - smooth(.6, .9, x) * .5], ['wing2' + s, smooth(.6, .9, x) * .5]]; if (x < 1.5) { const t = smooth(.6, .9, x) * .5 + .5, q = smooth(1.35, 1.65, x) * .5; return [['wing1' + s, 1 - t], ['wing2' + s, t - q], ['wing3' + s, q]]; } const q = smooth(1.35, 1.65, x) * .5 + .5; return [['wing2' + s, 1 - q], ['wing3' + s, q]]; } });
    }
  }
  return B.done();
}
// ---- PEOPLE: little farm-game folk with big round heads -------------------------------------
const cyl = (n = 16) => new THREE.CylinderGeometry(1, 1, 1, n), bx = new THREE.BoxGeometry(1, 1, 1);
function chibi(P) {
  const H = P.H, hr = H * .215, hy = H - hr * 1.02, neck = hy - hr * .86, hip = H * .225, tor = neck - hip, sw = H * .1 * (P.wide || 1), lw = H * .062, sh = neck - tor * .16, c = P.col, u = H / 1.2;
  const eL = [sw + H * .062, sh - H * .085, .01], hL = [sw + H * .098, sh - H * .175, .025], kn = [lw, hip * .55, .01], an = [lw * 1.05, H * .045, 0], ey = hy - hr * .16, ex = hr * .43;
  const bones = [['hips', 0, [0, hip, 0]], ['spine', 'hips', [0, hip + tor * .3, 0]], ['chest', 'spine', [0, hip + tor * .62, 0]], ['head', 'chest', [0, neck, 0]], ['eyeL', 'head', [ex, ey, hr * .85]], ['eyeR', 'head', [-ex, ey, hr * .85]]];
  for (const [s, f] of [['L', 1], ['R', -1]]) { const m = a => [a[0] * f, a[1], a[2]]; bones.push(['arm' + s, 'chest', m([sw * .9, sh, 0])], ['fore' + s, 'arm' + s, m(eL)], ['hand' + s, 'fore' + s, m(hL)], ['leg' + s, 'hips', m([lw, hip, 0])], ['shin' + s, 'leg' + s, m(kn)], ['foot' + s, 'shin' + s, m(an)]); }
  const B = new Builder(bones), cell = H / 50;
  // legs and shoes, then the body, then sleeves and hands: separate lumps keep the colours crisp
  B.blob({ cell, soft: .05 * u, kind: 2, rough: .8, prims: [ell('hips', c.pants, [0, hip + H * .02, 0], [sw * 1.02, H * .07, sw * .86], { k: .05 }), ...mir([cap('legL', c.pants, [lw, hip, 0], [lw, H * .1, 0], H * .058, H * .05, { k: .04 })])] });
  B.blob({ cell, soft: .03 * u, rough: P.shiny ? .35 : .6, prims: mir([ell('footL', c.shoe, [lw * 1.1, H * .042, H * .03], [H * .056, H * .046, H * .092], { k: .03 }), cap('footL', c.shoe, [lw * 1.05, H * .05, 0], [lw, H * (P.boot || .075), 0], H * .054, H * .06, { k: .04 })]), paint(k, x, y) { if (y < H * .014) mul(k, .5); } });
  if (P.boot) B.blob({ cell: cell * .8, rough: .4, prims: mir([ell('footL', c.cuff || c.shoe, [lw, H * P.boot, 0], [H * .068, H * .017, H * .068])]) });
  B.blob({ cell, soft: .06 * u, kind: 2, rough: .85, prims: [cap('spine', c.shirt, [0, hip + H * .035, 0], [0, neck - tor * .3, 0], sw * (P.belly || 1.12), sw * .92, { k: .08 }), ell('chest', c.shirt, [0, sh, 0], [sw * 1.05, H * .045, sw * .8], { k: .08 })], paint: P.front && ((k, x, y, z, X, Y, Z) => P.front(k, x / sw, (y - hip) / tor, Z, z)) });
  B.blob({ cell: cell * .85, soft: .03 * u, kind: 2, rough: .85, prims: mir([cap('armL', c.sleeve, [sw * .82, sh, 0], eL, H * .046, H * .042, { k: .04 }), cap('foreL', c.fore || c.sleeve, eL, [hL[0], hL[1] + H * .02, hL[2]], H * .042, H * .037, { k: .02 })]) });
  B.blob({ cell: cell * .8, soft: .02 * u, rough: .5, prims: mir([ell('handL', c.glove || c.skin, [hL[0], hL[1] - H * .008, hL[2]], [H * .036, H * .04, H * .038], { k: .02 }), ell('handL', c.glove || c.skin, [hL[0] - H * .022, hL[1] + H * .004, hL[2] + H * .028], [H * .015, H * .022, H * .015], { k: .02 })]) });
  // head
  B.blob({ cell: hr / 11, soft: .05, rough: .55, prims: [ell('head', c.skin, [0, hy, 0], [hr * .96, hr * .9, hr * .9], { k: .03 }), ell('head', c.skin, [0, hy - hr * .36, hr * .1], [hr * .74, hr * .52, hr * .72], { k: .12 * u }), ell('head', c.skin, [0, hy - hr * .28, hr * .86], [hr * .06, hr * .05, hr * .07], { k: .03 }), ...mir([ell('head', c.skin, [hr * .93, hy - hr * .16, -hr * .04], [hr * .11, hr * .17, hr * .13], { k: .02 })]), cap('chest', c.skin, [0, neck - H * .03, 0], [0, neck + hr * .1, 0], hr * .3, hr * .3, { k: .03 })],
    paint(k, x, y, z) { const d = Math.hypot((Math.abs(x) - hr * .6) * .85, (y - (hy - hr * .46)) * 1.25) / hr; if (z > 0) mix(k, c.blush || '#ff8f86', .62 * smooth(.23, .1, d)); if (P.mask && z > 0 && Math.abs(y - ey) < hr * (.33 - .12 * Math.abs(x) / hr)) { const m = C(P.mask); k[0] = m[0]; k[1] = m[1]; k[2] = m[2]; } } });
  if (P.hair) B.blob({ cell: hr / 10, soft: .05, rough: .45, prims: P.hair(hr, hy), paint(k, x, y, z, X, Y) { mul(k, .84 + .3 * noise(Math.atan2(x, z) * 7 + 20, (y - hy) / hr * 1.6) + .12 * Y); } });
  // tall shiny farm-game eyes
  for (const s of [1, -1]) { const b = s > 0 ? 'eyeL' : 'eyeR', at = (dx, dy, dz) => [s * ex + dx * hr, ey + dy * hr, hr * .84 + dz * hr], r = [0, s * 21, 0]; const E = (col, p, q, o) => B.hard(b, disc, col, { p, s: q.map(v => v * hr), r, ...o });
    E('#fffaf2', at(0, 0, .0), [.17, .235, .06], { rough: .3 }); E('#241512', at(s * -.012, -.01, .028), [.135, .2, .05], { rough: .15 }); E(P.iris, at(s * -.012, -.05, .05), [.105, .135, .042], { rough: .12, glow: .25 }); E('#120a0a', at(s * -.012, -.01, .07), [.06, .085, .034], { rough: .1 }); E('#ffffff', at(.035, .075, .1), [.05, .062, .02], { glow: 1, rough: .1 }); E('#ffffff', at(-.045, -.1, .09), [.024, .028, .016], { glow: .8, rough: .1 });
    B.hard(b, new THREE.CapsuleGeometry(hr * .02, hr * .24, 3, 8), '#241512', { p: at(0, .225, .02), r: [0, s * 21, 90 - s * 8], rough: .6 }); if (P.lash) B.hard(b, new THREE.CapsuleGeometry(hr * .016, hr * .08, 3, 6), '#241512', { p: at(s * .17, .2, -.03), r: [0, 0, s * -55] });
    B.hard('head', new THREE.CapsuleGeometry(hr * .03, hr * .2, 3, 8), P.brow, { p: at(s * .02, P.cross ? .3 : .36, P.cross ? .07 : .05), r: [-10, s * 18, 90 + s * (P.cross ? 24 : -8)], rough: .7 }); }
  const mo = new THREE.TorusGeometry(hr * (P.cross ? .15 : .13), hr * (P.cross ? .032 : .022), 6, 14, Math.PI * .85); B.hard('head', mo, '#8a3030', { p: [0, hy - hr * (P.cross ? .6 : .47), hr * (P.cross ? .8 : .83)], r: [P.cross ? -22 : -16, 0, P.cross ? 14 : 194], rough: .5 });
  const q = { hr, hy, hip, tor, neck, sw, sh, ex, ey, hL, H, lw }; P.more?.(B, q); return B.done();
}
const tuft = (h, col, r, y, list) => list.map(([a, b, r1, r2]) => cap('head', col, [a[0] * r, y + a[1] * r, a[2] * r], [b[0] * r, y + b[1] * r, b[2] * r], r1 * r, r2 * r, { k: .03 }));
export const hunter = () => chibi({ H: 1.62, wide: 1.2, boot: .13, iris: '#8a4a1c', brow: '#17100d', cross: 1, col: { skin: '#8a5633', shirt: '#c5303a', sleeve: '#c5303a', fore: '#8a5633', pants: '#8f6437', shoe: '#4f3018', cuff: '#6b4424', blush: '#b0573a' }, front(k, x, y, Z, z) { if (z > 0 && Math.abs(x) < .3) { const w = C('#f2eadc'); k[0] = w[0]; k[1] = w[1]; k[2] = w[2]; } },
  hair: (r, y) => [ell('head', '#1d1512', [0, y + r * .3, -r * .14], [r * 1.0, r * .8, r * .92], { k: .02 }), ell('head', '#1d1512', [0, y - r * .15, -r * .35], [r * .9, r * .7, r * .72], { k: .03 }), ...tuft(0, '#2a1f19', r, y, [[[-.5, .72, .4], [.45, .82, .62], .22, .16], [[.2, .98, .1], [-.35, 1.0, .5], .24, .12]])],
  more(B, q) { const { H, hip, tor, sw, neck, hL } = q, W = '#8f7a49'; B.blob({ cell: H / 62, kind: 2, rough: .9, soft: .05, prims: [cap('spine', W, [0, hip + H * .035, 0], [0, neck - tor * .28, 0], sw * 1.26, sw * 1.08, { k: .06 }), ell('chest', W, [0, q.sh + H * .004, 0], [sw * 1.12, H * .05, sw * .94], { k: .06 }), { ...box('chest', W, [0, hip + tor * .45, sw], [sw * .52, tor, sw * .9], .02, { k: .02 }), cut: 1 }], paint(c, x, y, z) { if (z > 0 && Math.abs(Math.abs(x) - sw * .78) < sw * .24 && Math.abs(y - hip - tor * .28) < tor * .12) mul(c, .72); } });
    B.hard('hips', new THREE.TorusGeometry(sw * 1.18, H * .013, 8, 26), '#40281a', { p: [0, hip + H * .022, 0], r: [90, 0, 0], s: [1, 1, 1.6], rough: .4 }); B.hard('hips', bx, '#e0b84a', { p: [0, hip + H * .022, sw * 1.2], s: [.07, .06, .02], rough: .25 }); for (const s of [1, -1]) B.hard('chest', ell && bx, '#c5303a', { p: [s * sw * .42, neck - H * .012, sw * .72], r: [30, s * 25, s * -30], s: [.09, .02, .08] });
    const [x, y, z] = [-hL[0], hL[1] - .015, hL[2] + .03]; B.hard('handR', cyl(), '#4a5560', { p: [x, y, z + .16], r: [90, 0, 0], s: [.06, .56, .06], rough: .3 }); B.hard('handR', new THREE.CylinderGeometry(1.6, 1, 1, 18, 1, true), '#e0a02a', { p: [x, y, z + .5], r: [90, 0, 0], s: [.08, .17, .08], rough: .28 }); B.hard('handR', cyl(), '#15191d', { p: [x, y, z + .53], r: [90, 0, 0], s: [.09, .01, .09] }); B.hard('handR', cyl(), '#c5303a', { p: [x, y + .1, z + .05], r: [90, 0, 0], s: [.05, .24, .05], rough: .3 }); } });
export const gran = () => chibi({ H: 1.42, wide: 1.1, belly: 1.2, iris: '#6b5a3a', brow: '#a3794a', lash: 1, col: { skin: '#f7cdb0', shirt: '#f6f0e4', sleeve: '#c4203a', pants: '#2a2a33', shoe: '#b3afa8' },
  hair: (r, y) => [ell('head', '#c59a60', [0, y + r * .2, -r * .12], [r * 1.09, r * .92, r * 1.04], { k: .03 }), ...mir([cap('head', '#c59a60', [r * .86, y + r * .1, r * .1], [r * .9, y - r * .66, r * .12], r * .3, r * .24, { k: .06 })]), ell('head', '#c59a60', [0, y - r * .3, -r * .42], [r * .98, r * .66, r * .66], { k: .06 }), ...tuft(0, '#d6ae74', r, y, [[[-.1, .86, .5], [.55, .32, .84], .24, .15], [[-.15, .86, .5], [.12, .3, .96], .24, .15], [[-.3, .84, .45], [-.4, .32, .9], .24, .15], [[-.4, .76, .4], [-.76, .22, .62], .22, .14]])],
  more(B, q) { const { H, hip, tor, sw, neck, hr, hy, hL } = q, R = '#c4203a'; B.blob({ cell: H / 60, kind: 2, rough: .95, soft: .05, prims: [cap('spine', R, [0, hip + H * .02, 0], [0, neck - tor * .26, 0], sw * 1.38, sw * 1.08, { k: .06 }), ell('hips', R, [0, hip - H * .015, 0], [sw * 1.42, H * .05, sw * 1.24], { k: .06 }), ell('chest', R, [0, q.sh, 0], [sw * 1.16, H * .05, sw * .96], { k: .06 }), { ...box('chest', R, [0, hip + tor * .4, sw * 1.1], [sw * .46, tor * 1.1, sw], .02, { k: .02 }), cut: 1 }] });
    B.hard('chest', new THREE.TorusGeometry(H * .042, H * .003, 6, 22), '#c9ae66', { p: [0, neck - H * .055, sw * .94], r: [-14, 0, 0], s: [1, 1.2, 1], rough: .3 }); B.hard('chest', sph, '#e8eef0', { p: [0, neck - H * .108, sw * 1.05], s: H * .013, rough: .12 }); for (const s of [1, -1]) B.hard('head', sph, '#f4f8fa', { p: [s * hr * 1.02, hy - hr * .38, hr * .02], s: hr * .07, rough: .1, glow: .3 });
    B.hard('handR', bx, '#1b1c21', { p: [-hL[0], hL[1] - .01, hL[2] + .09], s: [.055, .036, .2], rough: .35 }); B.hard('handR', sph, '#ff3a3a', { p: [-hL[0], hL[1] + .01, hL[2] + .15], s: .013, glow: 1.5 }); } });
// Three original heroes. Henry is the biggest and wears glasses; Sam and Oliver are twins.
export const HEROES = [
  { id: 'sam', name: 'Sam', title: 'Captain Comet', suit: '#f5a623', trim: '#5a34a0', cape: '#5a34a0', glow: '#ffd06a', H: 1.12, hair: '#8f673c', hair2: '#ad8350', iris: '#7a4a28', mask: '#5a34a0' },
  { id: 'henry', name: 'Henry', title: 'Power Chord', suit: '#22a565', trim: '#f4e7c4', cape: '#e8d6a4', glow: '#8affc0', H: 1.26, hair: '#74532f', hair2: '#8f6b42', iris: '#5f8a4a', glasses: 1 },
  { id: 'oliver', name: 'Oliver', title: 'Turbo Twister', suit: '#17b3c7', trim: '#ff7038', cape: '#ff7038', glow: '#7af0ff', H: 1.02, hair: '#e6bf68', hair2: '#f6dc96', iris: '#3f9cf0', mask: '#ff7038' }];
export const hero = h => chibi({ H: h.H, boot: .15, shiny: 1, iris: h.iris, brow: h.hair, mask: h.mask, col: { skin: '#fbd0b2', shirt: h.suit, sleeve: h.suit, fore: h.suit, glove: h.trim, pants: h.suit, shoe: h.trim, cuff: h.trim },
  hair: (r, y) => [ell('head', h.hair, [0, y + r * .2, -r * .12], [r * 1.05, r * .92, r * 1.0], { k: .02 }), ell('head', h.hair, [0, y - r * .12, -r * .4], [r * .94, r * .66, r * .68], { k: .04 }), ...tuft(0, h.hair2, r, y, h.id === 'oliver' ? [[[0, .95, .2], [.55, .42, .82], .22, .08], [[-.05, .95, .2], [.1, .36, .98], .23, .08], [[-.15, .92, .2], [-.42, .42, .88], .23, .08], [[-.3, .86, .1], [-.86, .38, .5], .2, .08], [[.2, .9, 0], [.92, .42, .42], .2, .08], [[0, 1, -.2], [.2, 1.36, .02], .2, .04], [[-.2, .98, -.2], [-.22, 1.28, -.1], .18, .04]] : h.id === 'sam' ? [[[-.4, .88, .3], [.5, .36, .86], .25, .12], [[-.4, .88, .3], [.1, .36, .98], .25, .12], [[-.45, .85, .3], [-.36, .38, .92], .24, .12], [[-.5, .78, .2], [-.86, .3, .5], .2, .1], [[.1, .92, .1], [.9, .36, .46], .22, .1]] : [[[.35, .9, .25], [-.5, .44, .86], .25, .12], [[.35, .9, .25], [-.08, .46, .97], .25, .12], [[.4, .86, .25], [.42, .46, .9], .24, .12], [[.45, .8, .15], [.9, .34, .46], .2, .1], [[-.1, .92, .1], [-.92, .36, .42], .22, .1]])],
  more(B, q) { const { H, hip, tor, sw, hr, ex, ey, neck } = q; B.hard('hips', new THREE.TorusGeometry(sw * 1.14, H * .016, 8, 26), '#ffd84a', { p: [0, hip + H * .035, 0], r: [90, 0, 0], s: [1, 1, 1.5], rough: .3 }); B.hard('hips', sph, '#ffe88a', { p: [0, hip + H * .035, sw * 1.18], s: [H * .025, H * .025, H * .012], rough: .2 }); B.blob({ cell: H / 66, rough: .6, kind: 2, prims: [ell('chest', h.trim, [0, neck - H * .012, 0], [sw * .98, H * .02, sw * .9], { k: .02 })] });
    const S = new THREE.Shape(), e = sw * .42, at = { p: [0, hip + tor * .58, sw * .98], r: [-5, 0, 0], rough: .3, glow: .3 }; if (h.id === 'sam') for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = i % 2 ? e * .48 : e; S[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); } else [[.25, 1], [-.5, -.1], [-.05, -.1], [-.3, -1], [.55, .22], [.1, .22]].forEach(([x, y], i) => S[i ? 'lineTo' : 'moveTo'](x * e, y * e));
    if (h.id === 'oliver') for (let i = 0; i < 3; i++) B.hard('chest', new THREE.TorusGeometry(e * (.9 - i * .3), e * .12, 8, 24, 4.6), '#fff3d0', { ...at, r: [-5, 0, i * 110] }); else B.hard('chest', new THREE.ExtrudeGeometry(S, { depth: .012, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, bevelSegments: 2 }), h.id === 'henry' ? '#ffd23a' : '#fff3d0', h.id === 'henry' ? { ...at, p: [sw * .45, at.p[1] + tor * .16, at.p[2] - .03] } : at);
    if (h.glasses) { for (const s of [1, -1]) { B.hard('head', new THREE.TorusGeometry(hr * .27, hr * .034, 8, 28), '#1a1a20', { p: [s * ex, ey, hr * 1.0], r: [0, s * 16, 0], s: [1.02, .98, 1], rough: .2 }); B.hard('head', new THREE.CapsuleGeometry(hr * .025, hr * .8, 3, 6), '#1a1a20', { p: [s * hr * .88, ey + hr * .05, hr * .5], r: [90, 0, s * -16], rough: .25 }); } B.hard('head', new THREE.CapsuleGeometry(hr * .028, hr * .2, 3, 6), '#1a1a20', { p: [0, ey + hr * .05, hr * 1.07], r: [0, 0, 90], rough: .2 });
      const g = (geo, col, p, r, s, o) => B.hard('chest', geo, col, { p: [p[0] * .82, p[1] * .82 + hip + tor * .16, p[2] * .82 + sw * 1.12], r, s: s.map(v => v * .82), rough: .2, ...o }); g(cyl(26), '#b01a30', [-.13, .0, .03], [90, 0, 0], [.14, .07, .115]); g(cyl(26), '#b01a30', [-.03, .06, .03], [90, 0, 0], [.105, .07, .09]); g(cyl(20), '#f8f0dc', [-.09, .015, .068], [90, 0, 0], [.055, .006, .045]); g(bx, '#6a3c22', [.17, .18, .04], [0, 0, -58], [.05, .42, .035]); g(bx, '#2f1a12', [.38, .31, .04], [0, 0, -58], [.085, .12, .035]); } } });
// Little cloth cape that hangs from the shoulders; waved on the CPU
export function cape(color, w, len) {
  const g = new THREE.PlaneGeometry(w * 2, len, 6, 7); g.translate(0, -len / 2, 0); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide, roughness: .7 })); m.castShadow = true; const base = g.attributes.position.array.slice();
  m.userData.wave = (t, speed) => { const a = g.attributes.position.array, lift = Math.min(1.25, .16 + speed * .13); for (let i = 0; i < a.length; i += 3) { const v = -base[i + 1] / len, x = base[i], fl = 1 + v * .5; a[i] = x * fl; const w2 = Math.sin(t * 9 - v * 5 + x * 4) * .05 * v * (.5 + speed * .2); a[i + 1] = -Math.cos(lift * v) * v * len + w2 * lift; a[i + 2] = -Math.sin(lift * v) * v * len - Math.abs(x) * -.35 * (1 - v * .6) + w2; } g.attributes.position.needsUpdate = true; g.computeVertexNormals(); }; m.userData.wave(0, 0); return m;
}
