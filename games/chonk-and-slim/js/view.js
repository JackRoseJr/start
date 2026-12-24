// What you see of yourself in first person: nose, paws, claws and the tail whipping past.
import * as THREE from 'three';
import { Builder, cap, ell, mir, rig } from './sculpt.js';
import { kf, clamp } from './util.js';
const sph = new THREE.SphereGeometry(1, 12, 9), cone = new THREE.ConeGeometry(1, 1, 8).translate(0, .5, 0), S = Math.sin;
function claw(B, bone, a, b, r, col = '#f0e6cc') { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), l = d.length(); B.hard(bone, cone, col, { m: new THREE.Matrix4().compose(A, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(r, l, r)), rough: .35 }); }
export function viewModel(who) {
  const ch = who === 'chonk', B = new Builder([['snout', 0, [0, -.62, -.35]], ['pawL', 0, [.62, -.95, -.1]], ['pawR', 0, [-.62, -.95, -.1]], ['tail', 0, [0, -.28, .1]]]);
  if (ch) {
    const T = '#3f7a74', T2 = '#2f5f5e', Y = '#d3b22a';
    B.blob({ cell: .032, rough: .42, prims: [ell('snout', T, [0, -.66, -.85], [.3, .14, .42], { k: .1 }), ell('snout', T2, [0, -.65, -1.2], [.2, .1, .16], { k: .1 }), ...mir([ell('snout', '#1b3434', [.075, -.575, -1.26], [.03, .02, .04], { k: .02 })])] });
    B.blob({ cell: .036, prims: mir([cap('pawL', Y, [.68, -1.05, -.15], [.52, -.72, -.85], .19, .15, { k: .05 }), ell('pawL', Y, [.51, -.7, -.95], [.18, .11, .17], { k: .06 })]) }); for (const k of [-.1, 0, .1]) for (const s of [1, -1]) B.hard(s > 0 ? 'pawL' : 'pawR', sph, '#5a4a22', { p: [s * .51 + k, -.7, -1.11 + Math.abs(k) * .3], s: [.045, .05, .06] });
    B.blob({ cell: .05, rough: .42, prims: [cap('tail', T, [0, -.28, -.3], [0, -.26, -1.75], .2, .11, { k: .04 }), ell('tail', T, [.17, -.25, -2], [.25, .23, .32], { k: .05 }), ell('tail', T, [-.17, -.25, -2], [.25, .23, .32], { k: .05 })] });
  } else {
    const G = '#2f5a30', G2 = '#1f4326';
    B.blob({ cell: .024, rough: .4, prims: [cap('snout', G, [0, -.66, -.5], [0, -.62, -1.2], .15, .085, { k: .05 }), ell('snout', G2, [0, -.53, -.85], [.06, .05, .25], { k: .05 }), ...mir([ell('snout', '#10241a', [.05, -.56, -1.26], [.022, .016, .03], { k: .02 })])] });
    B.blob({ cell: .028, rough: .45, prims: mir([cap('pawL', G, [.74, -1.05, -.1], [.52, -.72, -.72], .1, .065, { k: .04 }), cap('pawL', G, [.52, -.72, -.72], [.42, -.58, -.98], .06, .055, { k: .03 }), ell('pawL', G2, [.41, -.57, -1.02], [.085, .05, .09], { k: .03 })]) }); for (const k of [-.07, 0, .07]) for (const s of [1, -1]) claw(B, s > 0 ? 'pawL' : 'pawR', [s * .41 + k, -.57, -1.08], [s * .38 + k * 1.5, -.6, -1.32], .03);
    B.blob({ cell: .04, rough: .42, prims: [cap('tail', G, [0, -.28, -.2], [0, -.24, -1.4], .16, .08, { k: .04 }), cap('tail', G2, [0, -.24, -1.4], [0, -.2, -2.3], .08, .025, { k: .03 })] });
  }
  const r = rig(B.done()); r.mesh.castShadow = r.mesh.receiveShadow = false; r.mesh.frustumCulled = false; r.mat.userData.rim.value = .6;
  const b = r.bones; r.t = 0; r.ph = 0;
  r.pose = (dt, act, u, speed) => {
    r.t += dt; r.ph += dt * speed * (ch ? 1.5 : 1.9); const m = clamp(speed / 6), w = S(r.ph) * .22 * m; const P = { s: [0, 0, 0], l: [w, 0, 0], r: [-w, 0, 0], t: [0, 2.6, 0], y: 0, z: 0 };
    P.s[0] = S(r.t * 1.8) * .02; P.y = -Math.abs(S(r.ph)) * .03 * m - .06;
    if (act === 'hit1' || act === 'hit2') { const d = act === 'hit1' ? 'l' : 'r', q = d === 'l' ? 1 : -1; if (ch) { P.z = -kf(u, [0, 0, .25, -.2, .45, .6, 1, 0]); P.s[0] += kf(u, [0, 0, .25, .5, .45, -.25, 1, 0]); P[d] = [kf(u, [0, 0, .25, .9, .45, -.1, 1, 0]), q * kf(u, [0, 0, .25, -.3, .5, .6, 1, 0]), 0]; } else P[d] = [kf(u, [0, 0, .25, 1.1, .55, -.35, 1, 0]), q * kf(u, [0, 0, .25, -.55, .55, .9, 1, 0]), 0]; }
    if (act === 'hit3' || act === 'storm') { const k = act === 'storm' ? S(u * 44) : 0, h = act === 'hit3' ? kf(u, [0, 0, .3, 1.2, .55, -.3, 1, 0]) : .5; P.l = [h + k * .6, k * .4 + .2, 0]; P.r = [h - k * .6, k * .4 - .2, 0]; }
    if (act === 'spin' || act === 'slap') P.t = [kf(u, [0, .1, .5, .12, 1, 0]), kf(u, [0, 2.6, .2, 2.0, .72, -2.0, 1, -2.6]), 0];
    if (act === 'roar') { const k = kf(u, [0, 0, .22, -.3, .36, 1, .8, 1, 1, 0]); P.s[0] += k * .5 + S(r.t * 60) * .02 * k; P.l = [k * .5, -.3 * k, 0]; P.r = [k * .5, .3 * k, 0]; }
    if (act === 'slam' || act === 'pounce') { const k = kf(u, [0, 0, .3, 1.2, .58, 1.3, .66, -.25, 1, 0]); P.l = [k, 0, 0]; P.r = [k, 0, 0]; }
    if (act === 'rock') { P.r = [kf(u, [0, 0, .2, .9, .32, -.3, 1, 0]), 0, 0]; P.s[0] += kf(u, [0, 0, .3, -.4, .52, .7, .66, -.3, 1, 0]); }
    if (act === 'eat') { P.s[0] += S(u * 30) * .15 - .1; P.y += .08; }
    const a = 1 - Math.exp(-28 * dt), E = (n, t) => { const q = b[n].rotation; q.x += (t[0] - q.x) * a; q.y += (t[1] - q.y) * a; }; E('snout', P.s); E('pawL', P.l); E('pawR', P.r); if (act === 'spin' || act === 'slap') b.tail.rotation.set(P.t[0], P.t[1], 0); b.tail.visible = act === 'spin' || act === 'slap'; b.tail.scale.setScalar(b.tail.visible ? 1 : .001); r.root.position.y += (P.y - r.root.position.y) * a; r.root.position.z += (P.z - r.root.position.z) * a;
  };
  return r;
}
