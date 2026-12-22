// Frizz's cast. Every character is modelled in code with the engine's organic modeller.
import * as THREE from 'three';
import { blob, S, C, E, X, mir } from '../../twirl-engine/sdf.js';
import { M, patch } from '../../twirl-engine/gfx.js';
import { V, clamp, lerp, damp, noise, fbm, TAU, smooth } from '../../twirl-engine/core.js';
import { once, mesh, grp, at, colr, mixTo, tint, eye, feet, angry } from '../../twirl-engine/rig.js';
import { Hero } from '../../twirl-engine/hero.js';

// ---------- Frizz ----------
const TEAL = 0x17b3a3, TEAL2 = 0x0c7f92, CREAM = 0xfff0bd, CORAL = 0xff4766, GOLD = 0xffb52e, INDIGO = 0x3a2a86;
const frizzGeo = BN => once('frizz', () => {
  const p = [
    E(0, .5, 0, .235, .235, .215, TEAL, { bone: 'hips', k: .1 }), E(0, .55, .075, .185, .215, .165, CREAM, { bone: 'spine', k: .05 }),
    E(0, .79, 0, .175, .17, .15, TEAL, { bone: 'chest', k: .14 }), E(0, .77, .06, .12, .15, .115, CREAM, { bone: 'chest', k: .05 }),
    C([0, .88, 0], [0, 1.05, .02], .11, .12, TEAL, { bone: 'neck', k: .06 }),
    E(0, 1.245, .0, .27, .235, .25, TEAL, { bone: 'head', k: .06 }), E(0, 1.165, .235, .235, .115, .2, TEAL, { bone: 'head', k: .12 }), E(0, 1.09, .2, .205, .085, .19, CREAM, { bone: 'head', k: .05 }),
    ...mir([S(.075, 1.245, .4, .032, TEAL2, { bone: 'head', k: .04 }), S(.2, 1.15, .13, .1, TEAL, { bone: 'head', k: .06 }), S(.135, 1.4, .1, .118, TEAL, { bone: 'head', k: .08 }),
      C([.14, .845, 0], [.36, .735, 0], .068, .056, TEAL, { bone: 'armL', k: .07 }), C([.37, .73, 0], [.53, .63, .03], .054, .062, TEAL, { bone: 'foreL', k: .03 }), E(.6, .575, .04, .082, .062, .078, TEAL, { bone: 'handL', k: .05 }),
      C([.64, .56, .07], [.72, .53, .14], .036, .032, CORAL, { bone: 'handL', k: .025 }), C([.66, .55, .03], [.77, .5, .05], .036, .032, CORAL, { bone: 'handL', k: .025 }), C([.65, .55, 0], [.735, .5, -.05], .036, .032, CORAL, { bone: 'handL', k: .025 }),
      C([.115, .46, 0], [.145, .28, .02], .105, .078, TEAL, { bone: 'legL', k: .08 }), C([.145, .27, .02], [.15, .1, 0], .07, .062, TEAL, { bone: 'shinL', k: .03 }), E(.155, .06, .07, .1, .058, .16, TEAL, { bone: 'footL', k: .05 }),
      S(.085, .05, .22, .048, CORAL, { bone: 'footL', k: .03 }), S(.16, .05, .245, .05, CORAL, { bone: 'footL', k: .03 }), S(.235, .05, .21, .046, CORAL, { bone: 'footL', k: .03 })]),
    C([0, .46, -.12], [0, .37, -.42], .145, .105, TEAL, { bone: 't1', k: .12 }), C([0, .37, -.42], [0, .32, -.7], .105, .078, TEAL, { bone: 't2', k: .03 }), C([0, .32, -.7], [0, .37, -.95], .078, .055, TEAL, { bone: 't3', k: .03 }), C([0, .37, -.95], [0, .55, -1.1], .055, .06, CORAL, { bone: 't4', k: .03 }),
  ];
  const dk = colr(TEAL2), sm = colr(0x5a1830), spot = colr(0x7be8c9);
  return blob(p, {
    cell: .0165, bones: BN, soft: .01, skin: .04, paint: (x, y, z, o, nx, ny, nz) => {
      const belly = o[0] > .6 && o[1] > .6;
      if (!belly && o[0] < .4) {
        if (z < -.14 && y < .65) mixTo(o, dk, smooth(-.15, .35, Math.sin(z * 30)) * .85);
        else if (Math.abs(x) > .22 && y < .9 && y > .5) mixTo(o, dk, smooth(0, .4, Math.sin(x * 46)) * .8);
        else if (y < .4 && y > .1) mixTo(o, dk, smooth(0, .4, Math.sin(y * 62)) * .8);
        else if (nz < .2 && y > .45) mixTo(o, dk, smooth(.1, -.5, nz) * .6);
        mixTo(o, spot, smooth(.72, .8, noise(x * 17 + 5, y * 17, z * 17)) * .55 * (y > 1.0 ? 1 : .5));
      }
      if (y > 1.05 && y < 1.24 && z > .12) { const m = 1.112 + x * x * 1.7 + (Math.abs(x) > .17 ? (Math.abs(x) - .17) * .6 : 0); mixTo(o, sm, smooth(.0125, .006, Math.abs(y - m)) * smooth(.245, .225, Math.abs(x))); }
    },
  });
});
const c1 = colr(CORAL), c2 = colr(GOLD), c3 = colr(0x8a2bd0);
const SKIN = {
  geo: frizzGeo,
  collar: { arc: 2.55, edge: (i, r) => r === 1 ? 1 + .09 * Math.cos(i * TAU / 4) : 1, color: (q, i, j, t) => { q.copy(c1).lerp(c2, smooth(.45, 1, t)); if (i % 4 === 0) q.lerp(c3, .55 * (1 - t * .6)); if (j === 4 && i % 4 === 2) q.copy(c3); if (j === 0) q.set(TEAL2); } },
  dress(h, H) {
    h.eL = H(at(eye(.102, 0xffa51f, 0x149c92), .135, 1.42, .135, 0, .16, 0)); h.eR = H(at(eye(.102, 0xffa51f, 0x149c92), -.135, 1.42, .135, 0, -.16, 0));
    // mouth that opens for talking and shouting
    const mo = h.mouth = H(at(grp(mesh(tint(new THREE.SphereGeometry(1, 24, 16), 0x4a1026), M.toy(), false), at(mesh(tint(new THREE.SphereGeometry(.62, 18, 12), 0xff6f80), M.toy(), false), 0, -.42, .42), at(mesh(tint(new THREE.BoxGeometry(.24, .34, .16), 0xfffbe8), M.toy(), false), .16, .78, .72), at(mesh(tint(new THREE.BoxGeometry(.24, .34, .16), 0xfffbe8), M.toy(), false), -.16, .78, .72)), 0, 1.08, .385)); mo.scale.set(.1, .001, .07);
    // mail cap
    const cap = once('fcap', () => blob([E(0, .1, 0, .165, .115, .165, INDIGO, { k: .02 }), C([0, .03, 0], [0, .05, 0], .17, .165, GOLD, { k: .01 }), E(0, .02, .15, .15, .022, .13, 0x241a5c, { k: .02 }), X(0, .11, .15, .05, .036, .02, 0xfff3d6, { k: .005, round: .01 }), E(0, .19, -.01, .19, .05, .185, INDIGO, { k: .05 }), S(0, .245, 0, .03, GOLD, { k: .01 })], { cell: .011, soft: .0016 }));
    h.cap = H(at(mesh(cap, M.toy()), .02, 1.475, -.075, -.2, 0, -.16));
    // satchel
    const bag = once('fbag', () => blob([X(0, 0, 0, .075, .12, .15, 0xb9642c, { round: .035 }), X(.03, .05, 0, .062, .075, .16, 0x8c431b, { k: .01, round: .03 }), S(.1, .0, 0, .028, GOLD, { k: .01 }), X(-.01, .14, .03, .02, .07, .09, 0xfff6e0, { k: .005, round: .01, rot: [.3, 0, 0] })], { cell: .012, soft: .005 }));
    h.bag = at(mesh(bag, M.toy()), .27, -.06, -.02, 0, 0, .12); h.b.hips.add(h.bag);
    const st = mesh(tint(new THREE.TorusGeometry(.235, .017, 8, 40).scale(1, 1.22, .86), 0x8c431b), M.toy()); at(st, .02, .05, 0, 0, Math.PI / 2 - .05, 0); st.rotation.order = 'ZYX'; st.rotation.set(0, Math.PI / 2, -.62); h.b.spine.add(st);
    h.setMouth = o => { mo.scale.set(.085 + .035 * o, .002 + .068 * o, .05 + .03 * o); mo.position.y = .07 - mo.scale.y * .85; mo.visible = o > .06; };
  },
};
export class Frizz extends Hero { constructor() { super(SKIN); } }
// ---------- Wick the firefly ----------
export class Wick {
  constructor() {
    const body = once('wick', () => blob([E(0, .02, 0, .1, .11, .1, 0x5b3b8f), S(0, .17, .03, .115, 0x7a55b8, { k: .03 }), ...mir([C([.05, .26, .04], [.12, .38, .06], .014, .012, 0x3c2466, { k: .02 }), S(.125, .39, .06, .03, 0xffd35a, { k: .01 }), C([.08, .03, .06], [.14, -.04, .1], .018, .018, 0x3c2466, { k: .02 })])], { cell: .012, soft: .006 }));
    this.bulb = mesh(new THREE.SphereGeometry(.13, 24, 18).scale(1, 1.15, 1), patch(new THREE.MeshPhysicalMaterial({ color: 0xffd35a, emissive: 0xff9a14, emissiveIntensity: .8, roughness: .2, clearcoat: 1 }), { rim: 2.2 }), false); at(this.bulb, 0, -.17, -.05);
    const wg = new THREE.CircleGeometry(.17, 18).scale(1, .5, 1).translate(.16, 0, 0), wm = M.glass(0xe9ddff); this.w = [mesh(wg, wm, false), mesh(wg, wm, false)]; at(this.w[0], .03, .08, -.08); at(this.w[1], -.03, .08, -.08);
    this.eL = at(eye(.05, 0x4ad0ff, 0x7a55b8), .05, .19, .1); this.eR = at(eye(.05, 0x4ad0ff, 0x7a55b8), -.05, .19, .1);
    this.g = grp(mesh(body, M.toy()), this.bulb, ...this.w, this.eL, this.eR); this.g.scale.setScalar(1.25); this.t = 0; this.level = 0; this.talk = 0; this.c = colr(0xffd35a);
  }
  anim(dt) { this.t += dt; const f = Math.sin(this.t * 60) * .7; this.w[0].rotation.set(0, -.4, .5 + f); this.w[1].rotation.set(0, Math.PI + .4, -.5 - f); this.g.rotation.x = .15 + (this.talk > 0 ? Math.sin(this.t * 16) * .12 : 0); this.talk -= dt; const p = 1.3 + this.level * 1.5 + Math.sin(this.t * 5) * .3; this.bulb.material.emissiveIntensity = p * .55; const bl = (this.t % 3.1) < .12 ? 0 : .85; this.eL.set(0, 0, bl); this.eR.set(0, 0, bl); }
}

// ---------- Baron Mothsworth III ----------
function wingTex(a, b, c) {
  return once('wt' + a, () => {
    const W = 512, cv = document.createElement('canvas'); cv.width = cv.height = W; const x = cv.getContext('2d'); x.fillStyle = a; x.fillRect(0, 0, W, W);
    for (let i = 0; i < 1400; i++) { const r = Math.random() * W, q = Math.random() * 1.7 - .1; x.strokeStyle = Math.random() < .5 ? 'rgba(255,240,220,.09)' : 'rgba(20,5,30,.1)'; x.beginPath(); x.moveTo(Math.cos(q) * r, W - Math.sin(q) * r); x.lineTo(Math.cos(q) * (r + 40), W - Math.sin(q) * (r + 40)); x.stroke(); }
    const arc = (r, w, s) => { x.strokeStyle = s; x.lineWidth = w; x.beginPath(); for (let i = 0; i <= 40; i++) { const q = i / 40 * 1.7 - .08, rr = r + Math.sin(i * 1.4) * 12; x.lineTo(Math.cos(q) * rr, W - Math.sin(q) * rr); } x.stroke(); };
    arc(470, 46, b); arc(425, 10, c); arc(210, 18, b); arc(180, 6, c);
    const g = (r, s) => { x.fillStyle = s; x.beginPath(); x.ellipse(265, 235, r, r * 1.15, .7, 0, TAU); x.fill(); }; g(82, b); g(68, c); g(50, '#1d0f2e'); g(24, '#fff4c9');
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  });
}
function wingGeo(kind) {
  return once('wg' + kind, () => {
    const s = new THREE.Shape(), k = kind === 'lo'; s.moveTo(0, 0); if (!k) { s.bezierCurveTo(.1, .5, .5, 1.0, 1, .96); s.bezierCurveTo(1.05, .7, .88, .55, .92, .4); s.bezierCurveTo(.8, .3, .8, .15, .74, .06); s.bezierCurveTo(.5, -.06, .2, -.04, 0, 0); } else { s.bezierCurveTo(.3, .1, .75, .1, .82, -.15); s.bezierCurveTo(.72, -.3, .8, -.45, .6, -.55); s.bezierCurveTo(.5, -.75, .3, -.95, .22, -.9); s.bezierCurveTo(.25, -.6, .08, -.3, 0, 0); }
    const g = new THREE.ShapeGeometry(s, 16), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); u.setXY(i, x, k ? -y : y); p.setZ(i, -.12 * x * x); } g.computeVertexNormals(); return g;
  });
}
export function wings(sz, a, b, c) {
  const m = once('wm' + a, () => patch(new THREE.MeshStandardMaterial({ map: wingTex(a, b, c), side: THREE.DoubleSide, roughness: .8 }), { rim: .3, leaf: .8 }));
  const mkw = (k, s) => { const o = mesh(wingGeo(k), m); o.scale.set(s * sz, sz, sz); return o; }; const L = grp(mkw('up', 1), mkw('lo', 1)), R = grp(mkw('up', -1), mkw('lo', -1)); const g = grp(L, R); g.flap = v => { L.rotation.y = -v; R.rotation.y = v; }; return g;
}
export class Baron {
  constructor() {
    const fz = (x, y, z) => (fbm(x * 15, y * 15, z * 15, 2) - .5) * .06;
    const body = once('bbody', () => blob([E(0, .75, 0, .36, .55, .34, 0x6d4b86, { k: .1 }), E(0, .4, 0, .3, .42, .3, 0x55386e, { k: .1 }), C([0, .1, 0], [0, -.15, .02], .2, .07, 0x55386e), ...Array.from({ length: 11 }, (_, i) => { const a = i / 11 * TAU; return S(Math.sin(a) * .33, 1.2 + Math.cos(i * 2.3) * .04, Math.cos(a) * .3, .19, i % 2 ? 0xfff0d8 : 0xf3d9c0, { k: .07 }); }), S(0, 1.2, 0, .32, 0xf3d9c0)], { cell: .03, soft: .02, disp: fz, dispAmp: .06, paint: (x, y, z, o) => { if (y < .72) mixTo(o, colr(0xe8c18f), smooth(.2, .7, Math.sin(y * 24)) * .75); } }));
    const vest = once('bvest', () => blob([E(0, .78, .06, .345, .4, .335, 0x2b1846, { k: .02 }), S(0, .62, .4, .035, 0xffc23d, { k: .004 }), S(0, .78, .41, .035, 0xffc23d, { k: .004 }), S(0, .94, .39, .035, 0xffc23d, { k: .004 }), C([0, 1.08, .32], [.16, 1.12, .32], .03, .075, 0xd62f4f, { k: .01 }), C([0, 1.08, .32], [-.16, 1.12, .32], .03, .075, 0xd62f4f, { k: .01 }), S(0, 1.08, .35, .05, 0xff5d72, { k: .01 })], { cell: .02, soft: .006 }));
    const head = once('bhead', () => blob([E(0, .24, 0, .36, .33, .32, 0x8a68a3), E(0, .1, .2, .22, .14, .16, 0xf3d9c0, { k: .05 }), S(0, .2, .33, .06, 0x3b2050, { k: .02 }), ...mir([E(.2, .1, .14, .14, .12, .14, 0xf3d9c0, { k: .05 }), C([.02, .09, .36], [.2, .13, .36], .028, .02, 0x3b2050, { k: .01 }), C([.2, .13, .36], [.27, .22, .33], .02, .008, 0x3b2050, { k: .01 })])], { cell: .022, soft: .012, disp: (x, y, z) => z < .2 ? fz(x, y, z) * .7 : 0, dispAmp: .04 }));
    const hat = once('bhat', () => new THREE.LatheGeometry([[0, 0], [.42, 0], [.44, .03], [.42, .055], [.27, .06], [.255, .1], [.25, .3], [.285, .5], [.27, .53], [0, .53]].map(p => new THREE.Vector2(...p)), 40)); const hb = mesh(tint(new THREE.CylinderGeometry(.262, .268, .09, 40), 0xd62f4f), M.toy());
    this.hat = at(grp(mesh(tint(hat, 0x22133a), M.toy()), at(hb, 0, .11, 0), at(mesh(tint(new THREE.TorusGeometry(.05, .014, 8, 20), 0xffc23d), M.metal()), 0, .11, .27)), .05, .5, -.04, -.08, 0, -.12);
    const an = s => { const c = new THREE.CatmullRomCurve3([V(0, 0, 0), V(.15 * s, .3, .05), V(.45 * s, .45, .12), V(.62 * s, .3, .2)]), g = grp(mesh(tint(new THREE.TubeGeometry(c, 16, .018, 6), 0x3b2050), M.toy())); for (let i = 3; i < 15; i++) { const p = c.getPoint(i / 15); for (const d of [-1, 1]) { const q = at(mesh(tint(new THREE.CylinderGeometry(.006, .01, .16, 5), 0xf3d9c0), M.toy()), p.x, p.y + .05 * d, p.z, 0, 0, d > 0 ? .4 * s : Math.PI - .4 * s); g.add(q); } } return at(g, .2 * s, .46, .08); };
    this.aL = an(1); this.aR = an(-1); this.eL = at(eye(.125, 0xffb01f, 0x6d4b86, { glow: 0x331a00, pupil: .3 }), .15, .28, .23); this.eR = at(eye(.125, 0xffb01f, 0x6d4b86, { glow: 0x331a00, pupil: .3 }), -.15, .28, .23);
    const mono = at(mesh(tint(new THREE.TorusGeometry(.15, .016, 10, 36), 0xffc23d), M.metal()), .16, .28, .31, 0, .25, 0); const mouth = this.mouth = at(mesh(tint(new THREE.SphereGeometry(.09, 18, 12), 0x3a0d22), M.toy(), false), 0, .03, .31);
    this.head = at(grp(mesh(head, M.fur()), this.hat, this.aL, this.aR, this.eL, this.eR, mono, mouth), 0, 1.3, .03);
    const arm = once('barm', () => blob([C([0, 0, 0], [.1, -.32, .1], .07, .06, 0x2b1846), C([.1, -.32, .1], [.12, -.52, .32], .055, .05, 0x2b1846, { k: .03 }), S(.12, -.55, .37, .085, 0xfff6e6, { k: .01 }), C([.12, -.55, .37], [.16, -.6, .48], .035, .03, 0xfff6e6, { k: .02 }), C([.1, -.55, .37], [.07, -.6, .48], .035, .03, 0xfff6e6, { k: .02 })], { cell: .018, soft: .008 }));
    this.armL = at(mesh(arm, M.toy()), .3, 1.05, .1); this.armR = at(mesh(arm, M.toy()), -.3, 1.05, .1); this.armR.scale.x = -1;
    this.cane = at(grp(mesh(tint(new THREE.CylinderGeometry(.022, .018, 1.1, 10), 0x22133a), M.toy()), at(mesh(new THREE.SphereGeometry(.07, 18, 14), M.glow(0xffc23d, 1.6), false), 0, .58, 0)), .14, -.5, .42); this.armL.add(this.cane);
    this.w = wings(1.75, '#7c5a97', '#33204c', '#ffbe55'); at(this.w, 0, 1.0, -.25); this.g = grp(mesh(body, M.fur()), mesh(vest, M.toy()), this.head, this.armL, this.armR, this.w); this.t = 0; this.talk = 0; this.fl = 1; this.mad = .28; this.arms = 0;
  }
  anim(dt, look) { this.t += dt; const t = this.t, tk = this.talk > 0; this.talk -= dt; this.w.flap(-.35 + Math.sin(t * 9 * this.fl) * .5); this.head.rotation.set(tk ? Math.sin(t * 11) * .07 : Math.sin(t * 1.4) * .04, look?.x ?? 0, Math.sin(t * 1.1) * .06); this.mouth.scale.set(1, tk ? .3 + Math.abs(Math.sin(t * 15)) * .8 : .12, .6); const bl = (t % 4) < .12 ? 0 : .72; this.eL.set(0, 0, bl, this.mad); this.eR.set(0, 0, bl, -this.mad); this.armL.rotation.set(-this.arms * 1.5 + Math.sin(t * 2) * .08, 0, .1 + this.arms * .5); this.armR.rotation.set(-this.arms * 1.5 - (tk ? .5 + Math.sin(t * 6) * .3 : Math.sin(t * 2) * .08), 0, -.1 - this.arms * .5); this.aL.rotation.z = Math.sin(t * 3) * .1; this.aR.rotation.z = -Math.sin(t * 3.3) * .1; this.hat.position.y = .5 + (tk ? Math.abs(Math.sin(t * 11)) * .02 : 0); }
}

// ---------- everyday enemies: each returns {g, anim(t, moving)} ----------
export const FOES = {
  grumblecap() {
    const cap = once('gcap', () => blob([E(0, .72, 0, .54, .2, .54, 0x2f74d8, { k: .06 }), C([0, .75, 0], [.1, 1.12, -.08], .4, .14, 0x2f74d8, { k: .12 }), C([.1, 1.12, -.08], [.34, 1.3, -.06], .14, .05, 0x2f74d8, { k: .06 }), E(0, .56, 0, .5, .09, .5, 0xffe9c9, { k: .04 }), E(0, .4, 0, .3, .36, .28, 0xffe3ba, { k: .08 }), C([-.12, .3, .27], [.12, .3, .27], .03, .03, 0x5a2430, { k: .01 })], { cell: .026, soft: .012, paint: (x, y, z, o) => { if (y > .6 && o[0] < .4) mixTo(o, colr(0xffa133), smooth(-.1, .1, Math.sin(y * 17 + Math.atan2(x, z) * 2)) ); } }));
    const e = [at(eye(.085, 0x5a2a12, 0x2a62b8), .12, .47, .22), at(eye(.085, 0x5a2a12, 0x2a62b8), -.12, .47, .22)], f = feet(0x8d4a2a, .17), b = grp(mesh(cap, M.toy()), ...e), g = grp(b, f.L, f.R); return { g, h: 1.05, anim: t => { f.walk(t * 9); b.rotation.z = Math.sin(t * 9) * .1; b.position.y = .05 + Math.abs(Math.sin(t * 9)) * .05; angry(e, t); } };
  },
  prickle() {
    const sp = []; for (let i = 0; i < 26; i++) { const y = 1 - i / 25 * 1.05, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.4, d = [Math.cos(a) * r, y, Math.sin(a) * r - .15]; if (d[2] > .55 && y < .6) continue; sp.push(C([d[0] * .4, .48 + d[1] * .36, d[2] * .42 - .05], [d[0] * .72, .5 + d[1] * .72, d[2] * .74 - .1], .075, .01, 0xffd98a, { k: .03 })); }
    const b1 = once('prick', () => blob([E(0, .46, -.05, .44, .38, .46, 0x6a4fb3, { k: .08 }), E(0, .36, .3, .27, .24, .24, 0xffc7a3, { k: .05 }), S(0, .4, .55, .07, 0x2c1a3a, { k: .02 }), ...sp], { cell: .026, soft: .014, paint: (x, y, z, o) => { if (o[2] < .4 && y > .5) mixTo(o, colr(0xff5a6e), smooth(.62, .95, Math.hypot(x, y - .48, z))); } }));
    const e = [at(eye(.075, 0xd8301f, 0x553c96), .11, .5, .42), at(eye(.075, 0xd8301f, 0x553c96), -.11, .5, .42)], f = feet(0xe89a76, .2, .12), b = grp(mesh(b1, M.toy()), ...e), g = grp(b, f.L, f.R); return { g, h: 1.1, spiky: true, anim: t => { f.walk(t * 11); b.rotation.z = Math.sin(t * 11) * .07; angry(e, t); } };
  },
  buzztop() {
    const sh = once('buzz', () => blob([E(0, .55, 0, .46, .4, .46, 0x2f9e58, { k: .05 }), E(0, .42, .36, .2, .17, .2, 0x3a2f55, { k: .04 }), E(0, .3, 0, .42, .14, .42, 0x3a2f55, { k: .03 }), E(0, .93, 0, .24, .06, .24, 0xffd84d, { k: .04 })], { cell: .026, soft: .012, paint: (x, y, z, o) => { if (y > .45 && Math.abs(x) < .025) mixTo(o, colr(0x12381f), 1); } }));
    const s = new THREE.Shape(); for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, r = i % 2 ? .6 : .8; s.lineTo(Math.cos(a + (i % 2 ? .08 : 0)) * r, Math.sin(a) * r); } const saw = mesh(tint(once('sawg', () => new THREE.ExtrudeGeometry(s, { depth: .035, bevelSize: .01, bevelThickness: .01, bevelSegments: 1 }).rotateX(Math.PI / 2)), 0xdfe6f0), M.metal()); saw.position.y = .38;
    const e = [at(eye(.075, 0xff3b30, 0x2a2140), .1, .52, .48), at(eye(.075, 0xff3b30, 0x2a2140), -.1, .52, .48)], f = feet(0x3a2f55, .2, .12), b = grp(mesh(sh, M.toy()), saw, ...e), g = grp(b, f.L, f.R); return { g, h: 1.05, saw: true, anim: t => { f.walk(t * 12); saw.rotation.y = t * 14; angry(e, t); } };
  },
  penguin() {
    const p = once('peng', () => blob([E(0, .6, 0, .4, .52, .36, 0x24345e, { k: .08 }), E(0, .5, .12, .32, .42, .29, 0xf6f9ff, { k: .03 }), S(0, 1.05, 0, .28, 0x24345e, { k: .1 }), E(0, 1.0, .12, .2, .16, .2, 0xf6f9ff, { k: .03 }), C([0, 1.0, .28], [0, .97, .46], .075, .02, 0xffa21f, { k: .01 }), C([-.2, .86, 0], [.2, .86, 0], .23, .23, 0xe0364f, { k: .02 }), C([.2, .8, .2], [.26, .55, .3], .06, .07, 0xe0364f, { k: .02 }), ...mir([C([.36, .78, 0], [.52, .42, .05], .08, .05, 0x24345e, { k: .06 })])], { cell: .028, soft: .01 }));
    const hat = mesh(tint(new THREE.LatheGeometry([[0, .2], [.12, .19], [.2, .1], [.205, .02], [.33, .015], [.33, -.01], [0, -.01]].map(q => new THREE.Vector2(...q)), 28), 0x1b1524), M.toy()); at(hat, 0, 1.26, -.03, -.12, 0, .1);
    const e = [at(eye(.07, 0x2a4d9a, 0x24345e), .1, 1.1, .2), at(eye(.07, 0x2a4d9a, 0x24345e), -.1, 1.1, .2)], f = feet(0xffa21f, .16, .13), b = grp(mesh(p, M.toy()), hat, ...e), g = grp(b, f.L, f.R); return { g, h: 1.3, slides: true, anim: (t, mv) => { const sl = mv === 2; b.rotation.x = damp(b.rotation.x, sl ? 1.35 : 0, 10, .016); b.position.y = sl ? .28 : 0; f.L.visible = f.R.visible = !sl; f.walk(t * 9); b.rotation.z = sl ? 0 : Math.sin(t * 9) * .16; angry(e, t); } };
  },
  lampbot() {
    const b1 = once('lbot', () => blob([X(0, .52, 0, .27, .3, .22, 0x3d8f94, { round: .1 }), X(0, .5, .2, .15, .13, .04, 0x23303f, { k: .01, round: .03 }), C([0, .8, 0], [0, .92, 0], .06, .06, 0xc99243, { k: .01 }), ...mir([C([.27, .6, 0], [.46, .42, .1], .055, .05, 0xc99243, { k: .02 }), S(.5, .38, .14, .09, 0x3d8f94, { k: .01 })])], { cell: .024, soft: .008 }));
    const shade = mesh(tint(new THREE.CylinderGeometry(.2, .44, .42, 28, 1, true), 0xe8503c), once('shadem', () => patch(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, emissive: 0xff5a20, emissiveIntensity: .35, roughness: .7 }), { rim: .4 }))); shade.position.y = 1.16; const bulb = at(mesh(new THREE.SphereGeometry(.16, 18, 14), M.glow(0xffd98a, 2.2), false), 0, 1.03, 0);
    const e = [at(eye(.08, 0x23303f, 0xe8503c), .12, 1.06, .33), at(eye(.08, 0x23303f, 0xe8503c), -.12, 1.06, .33)], f = feet(0xc99243, .16, .13), b = grp(mesh(b1, M.toy()), shade, bulb, ...e), g = grp(b, f.L, f.R); return { g, h: 1.35, anim: t => { f.walk(t * 8); b.rotation.y = Math.sin(t * 8) * .12; b.position.y = Math.abs(Math.sin(t * 8)) * .05; angry(e, t); } };
  },
  mothling() {
    const fz = (x, y, z) => (noise(x * 14, y * 14, z * 14) - .5) * .06, b1 = once('mling', () => blob([E(0, 0, 0, .27, .25, .27, 0xb58bc9, { k: .06 }), E(0, -.24, -.06, .17, .22, .17, 0x7d5796, { k: .06 }), ...mir([C([.1, .2, .1], [.24, .42, .14], .02, .035, 0xffe2a8, { k: .03 })])], { cell: .024, disp: fz, dispAmp: .04, soft: .02 }));
    const bulb = at(mesh(new THREE.SphereGeometry(.13, 16, 12), M.glow(0xff9a3d, 2.2), false), 0, -.45, -.08), w = wings(.62, '#b88fce', '#57346f', '#ffd98a'); at(w, 0, .05, -.12);
    const e = [at(eye(.095, 0xff7a1a, 0x9a72b0), .11, .05, .2), at(eye(.095, 0xff7a1a, 0x9a72b0), -.11, .05, .2)], g = grp(at(grp(mesh(b1, M.fur()), bulb, w, ...e), 0, .6, 0)); return { g, h: 1, fly: true, anim: t => { w.flap(-.2 + Math.sin(t * 24) * .75); angry(e, t); g.children[0].rotation.x = .1 + Math.sin(t * 3) * .1; } };
  },
  snapper() {
    const lo = once('snlo', () => blob([E(0, 0, .3, .36, .17, .42, 0xf2a22e, { k: .04 }), E(0, .1, .32, .29, .1, .34, 0xd22f62, { sub: true, k: .03 }), ...Array.from({ length: 9 }, (_, i) => { const a = (i / 8 - .5) * 2.7; return C([Math.sin(a) * .3, .08, .32 + Math.cos(a) * .35], [Math.sin(a) * .3, .25, .32 + Math.cos(a) * .37], .045, .008, 0xfff8dc, { k: .015 }); })], { cell: .024, soft: .014, paint: (x, y, z, o, nx, ny) => { if (ny > .5 && y > -.05 && o[2] < .6) mixTo(o, colr(0xe0457a), .9); else if (y < 0) mixTo(o, colr(0x8a2f9e), smooth(.55, .75, noise(x * 11, y * 11, z * 11)) * .7); } }));
    const jl = mesh(lo, M.toy()), ju = mesh(lo, M.toy()); ju.rotation.z = Math.PI; const head = grp(jl, ju), stem = []; const g = grp(head); const sg = once('snst', () => blob([S(0, 0, 0, .13, 0x3f8f35)], { cell: .03 })); for (let i = 0; i < 7; i++) { const s = mesh(sg, M.toy()); stem.push(s); g.add(s); }
    const lf = once('snlf', () => { const q = new THREE.SphereGeometry(.5, 12, 8).scale(.45, .08, 1).translate(0, 0, .5); return tint(q, 0x4aa53a); }); for (let i = 0; i < 6; i++) { const l = mesh(lf, M.toy()); l.rotation.set(-.25, i / 6 * TAU, 0, 'YXZ'); g.add(l); }
    return { g, h: 1.3, still: true, anim: (t, mv, k = 0) => { const y = lerp(1.05 + Math.sin(t * 2) * .08, .62, k), z = lerp(-.1, 1.15, k); head.position.set(Math.sin(t * 1.6) * .1 * (1 - k), y, z); const op = k > 0 ? lerp(1, .05, smooth(.7, 1, k)) : .3 + Math.sin(t * 3) * .15; jl.rotation.x = op * .7; ju.rotation.x = -op * .7; stem.forEach((s, i) => { const u = i / 6; s.position.set(head.position.x * u, y * Math.sin(u * 1.57), z * u * u - Math.sin(u * 3.14) * .15); s.scale.setScalar(1.15 - u * .35); }); } };
  },
};

// ---------- bosses ----------
export class Toad { // King Gulpington
  constructor() {
    const spot = (o, x, y, z, c, s = 3) => mixTo(o, colr(c), smooth(.62, .68, noise(x * s + 3, y * s, z * s)) * .85);
    const body = once('toad', () => blob([E(0, 1.0, -.1, 1.25, 1.0, 1.15, 0x6fae3c, { k: .3 }), E(0, .85, .35, 1.05, .8, .95, 0xf6e6a2, { k: .12 }), ...mir([E(.95, .55, -.35, .55, .5, .75, 0x6fae3c, { k: .2 }), E(1.15, .14, .15, .42, .14, .6, 0x568c33, { k: .15 }), C([.75, .95, .55], [.95, .25, .95], .24, .17, 0x6fae3c, { k: .15 }), E(.98, .1, 1.05, .3, .1, .3, 0x568c33, { k: .08 })])], { cell: .06, soft: .03, paint: (x, y, z, o) => { if (o[0] < .55) spot(o, x, y, z, 0x35602a); } }));
    const top = once('toadh', () => blob([E(0, .35, .1, 1.1, .52, .95, 0x6fae3c, { k: .2 }), ...mir([S(.58, .82, .22, .37, 0x6fae3c, { k: .15 }), S(.16, .5, 1.02, .06, 0x35602a, { k: .06 }), S(.9, .25, .5, .22, 0x86c24a, { k: .1 })])], { cell: .05, soft: .03, paint: (x, y, z, o) => { if (o[0] < .55) spot(o, x, y + 3, z, 0x35602a); if (y < .06 && z > 0) mixTo(o, colr(0x7a1f35), .8); } }));
    this.body = mesh(body, M.skin()); this.jaw = at(mesh(once('toadj', () => blob([E(0, .05, .15, 1.0, .26, .88, 0xf6e6a2), E(0, .2, .2, .85, .14, .72, 0x9a2443, { sub: true, k: .05 })], { cell: .05, paint: (x, y, z, o, nx, ny) => { if (ny > .4 && Math.hypot(x, z - .2) < .84) mixTo(o, colr(0xc33a5c), 1); } })), M.skin()), 0, 1.5, .1); this.eL = at(eye(.33, 0xffd21f, 0x5a9134, { pupil: .38 }), .58, .86, .36); this.eR = at(eye(.33, 0xffd21f, 0x5a9134, { pupil: .38 }), -.58, .86, .36);
    const cr = []; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; cr.push(C([Math.sin(a) * .42, .05, Math.cos(a) * .42], [Math.sin(a) * .5, .5, Math.cos(a) * .5], .1, .03, 0xffc02e, { k: .05 }), S(Math.sin(a) * .51, .54, Math.cos(a) * .51, .075, 0xff3f5e, { k: .01 })); } for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, b = (i + 1) / 16 * TAU; cr.push(C([Math.sin(a) * .42, .03, Math.cos(a) * .42], [Math.sin(b) * .42, .03, Math.cos(b) * .42], .085, .085, 0xffc02e, { k: .03 })); }
    this.crown = at(mesh(once('crown', () => blob(cr, { cell: .03, soft: .008 })), M.metal()), 0, .95, -.18, -.1, 0, .12); this.top = at(grp(mesh(top, M.skin()), this.eL, this.eR, this.crown), 0, 1.62, 0);
    this.tongue = at(mesh(tint(new THREE.CylinderGeometry(.16, .22, 1, 14).rotateX(Math.PI / 2).translate(0, 0, .5), 0xff6b8b), M.toy()), 0, 1.62, .6); this.tip = mesh(tint(new THREE.SphereGeometry(.34, 18, 14).scale(1, .6, 1), 0xff6b8b), M.toy()); this.g = grp(this.body, this.jaw, this.top, this.tongue, this.tip); this.tongueLen = 0; this.mouth = 0; this.t = 0; this.dizzy = 0; this.talk = 0; this.sq = 1;
  }
  anim(dt) { this.t += dt; const t = this.t; this.talk -= dt; const m = this.talk > 0 ? .15 + .25 * Math.abs(Math.sin(t * 13)) : this.mouth; this.top.rotation.x = -m * .5; this.jaw.rotation.x = m * .35; const b = 1 + Math.sin(t * 2.4) * .02; this.sq = damp(this.sq, 1, 9, dt); this.g.scale.set((2 - this.sq) * b, this.sq * b, (2 - this.sq) * b); const L = this.tongueLen; this.tongue.visible = this.tip.visible = L > .05; this.tongue.scale.z = Math.max(.01, L); this.tip.position.set(0, 1.62, .6 + L); const o = this.dizzy > 0 ? .45 : ((t % 3.4) < .13 ? 0 : .8), d = this.dizzy > 0 ? 1 : 0; this.eL.set(d * Math.sin(t * 8), d * Math.cos(t * 8), o, .25 - d * .25); this.eR.set(-d * Math.sin(t * 8), d * Math.cos(t * 8), o, -.25 + d * .25); this.top.rotation.z = d * Math.sin(t * 5) * .1; }
}
export class Walrus { // Donna Tuskana
  constructor() {
    const b1 = once('wal', () => blob([E(0, .95, 0, .95, .95, .85, 0x9a6f7e, { k: .2 }), E(0, .45, -.75, .7, .42, .85, 0x9a6f7e, { k: .25 }), C([0, .25, -1.4], [0, .3, -1.9], .28, .16, 0x9a6f7e, { k: .15 }), ...mir([E(.32, .32, -2.05, .3, .07, .22, 0x7c5563, { k: .08 })]), E(0, .85, .32, .74, .72, .62, 0xd9b0a8, { k: .1 })], { cell: .055, soft: .04 }));
    const dress = once('wald', () => blob([E(0, .62, 0, 1.06, .68, .98, 0x1f3f8f, { k: .1 }), ...Array.from({ length: 16 }, (_, i) => { const a = i / 16 * TAU; return S(Math.sin(a) * 1.02, .2, Math.cos(a) * .95, .19, 0x3f6fd8, { k: .06 }); })], { cell: .055, soft: .02, paint: (x, y, z, o) => mixTo(o, colr(0xffe08a), smooth(.8, .84, noise(x * 9, y * 9, z * 9))) }));
    const boa = once('boa', () => blob(Array.from({ length: 26 }, (_, i) => { const a = i / 26 * TAU; return S(Math.sin(a) * .72, 1.52 - Math.cos(a) * .13, Math.cos(a) * .62, .2 + .03 * Math.sin(i * 5), i % 2 ? 0xff5fa8 : 0xff86c0, { k: .05 }); }), { cell: .045, disp: (x, y, z) => (fbm(x * 9, y * 9, z * 9, 2) - .5) * .12, dispAmp: .07, soft: .03 }));
    const hd = once('walh', () => blob([E(0, .42, 0, .6, .55, .55, 0x9a6f7e, { k: .15 }), ...mir([E(.2, .2, .45, .27, .22, .24, 0xd9b0a8, { k: .07 }), C([.17, .06, .55], [.2, -.5, .68], .085, .02, 0xfffbe8, { k: .02 }), ...[0, 1, 2].map(i => C([.3, .24 - i * .08, .62], [.68, .26 - i * .15, .72], .014, .006, 0x4a2f3a, { k: .005 }))]), S(0, .38, .62, .1, 0x4a2f3a, { k: .02 })], { cell: .036, soft: .014 }));
    this.mouth = at(mesh(tint(new THREE.SphereGeometry(.17, 20, 14), 0x5a1428), M.toy(), false), 0, .02, .46); this.eL = at(eye(.13, 0x3a7ad8, 0x8f5fc0), .25, .6, .42); this.eR = at(eye(.13, 0x3a7ad8, 0x8f5fc0), -.25, .6, .42);
    const hair = at(mesh(once('walr', () => blob([S(0, 0, 0, .34, 0xffd257), S(0, .3, -.03, .26, 0xffd257, { k: .06 }), S(0, .54, -.04, .17, 0xffd257, { k: .06 }), ...mir([S(.4, -.22, 0, .19, 0xffd257, { k: .05 }), S(.5, -.48, .03, .15, 0xffd257, { k: .05 })]), S(0, .1, .33, .07, 0xff3f5e, { k: .005 })], { cell: .035, paint: (x, y, z, o) => mixTo(o, colr(0xd99a2a), .5 + .5 * Math.sin(y * 34 + Math.atan2(x, z) * 2)) })), M.toy()), 0, 1.0, -.08);
    this.head = at(grp(mesh(hd, M.skin()), this.mouth, this.eL, this.eR, hair), 0, 1.82, .12); const fl = once('walf', () => blob([C([0, 0, 0], [.55, -.35, .15], .2, .15, 0x9a6f7e), E(.75, -.45, .22, .28, .1, .2, 0x7c5563, { k: .1, rot: [0, 0, -.4] })], { cell: .04 })); this.fL = at(mesh(fl, M.skin()), .75, 1.25, .2); this.fR = at(mesh(fl, M.skin()), -.75, 1.25, .2); this.fR.scale.x = -1;
    this.g = grp(mesh(b1, M.skin()), mesh(dress, M.toy()), mesh(boa, M.fur()), this.head, this.fL, this.fR); this.t = 0; this.sing = 0; this.talk = 0; this.arms = 0; this.hurt = 0;
  }
  anim(dt) { this.t += dt; const t = this.t; this.talk -= dt; this.hurt -= dt; const s = this.sing > 0 ? .7 + .3 * Math.sin(t * 22) : this.talk > 0 ? Math.abs(Math.sin(t * 12)) * .6 : .1; this.mouth.scale.set(.9, .15 + s, .8); this.head.rotation.set(this.sing > 0 ? -.35 : Math.sin(t * 1.5) * .05, Math.sin(t * .9) * .15, Math.sin(t * 1.3) * .07 + (this.hurt > 0 ? Math.sin(t * 40) * .15 : 0)); this.arms = damp(this.arms, this.sing > 0 ? 1 : 0, 8, dt); this.fL.rotation.z = this.arms * 1.1 + Math.sin(t * 2) * .1; this.fR.rotation.z = -this.arms * 1.1 - Math.sin(t * 2) * .1; const b = 1 + Math.sin(t * 2) * .015; this.g.scale.set(b, 2 - b, b); const o = this.sing > 0 ? .1 : (t % 3) < .12 ? 0 : .6; this.eL.set(0, 0, o, -.1); this.eR.set(0, 0, o, .1); }
}

// ---------- Bean the capybara ----------
export class Capy {
  constructor() {
    const F = 0x9c6436, b1 = once('capy', () => blob([E(0, .82, -.1, .48, .46, .78, F, { k: .15 }), E(0, .9, .5, .36, .38, .4, F, { k: .15 }), E(0, .62, -.1, .4, .3, .7, 0xc28a55, { k: .1 })], { cell: .04, soft: .05, disp: (x, y, z) => (noise(x * 16, y * 16, z * 7) - .5) * .04, dispAmp: .03 }));
    const hd = once('capyh', () => blob([E(0, .1, .1, .31, .3, .34, F), X(0, .02, .42, .21, .2, .22, 0xb27a48, { k: .1, round: .12 }), E(0, .1, .62, .15, .09, .05, 0x3c2416, { k: .03 }), ...mir([E(.23, .36, -.02, .08, .1, .05, 0x7a4a26, { k: .03 })])], { cell: .026, soft: .02 }));
    this.eL = at(eye(.075, 0x3a1d0c, 0x8a5830, { irisR: 1.2, pupil: .8 }), .23, .2, .28, 0, .7, 0); this.eR = at(eye(.075, 0x3a1d0c, 0x8a5830, { irisR: 1.2, pupil: .8 }), -.23, .2, .28, 0, -.7, 0);
    const gog = grp(); for (const s of [-1, 1]) gog.add(at(mesh(tint(new THREE.TorusGeometry(.11, .03, 10, 24), 0xffb52e), M.metal()), .16 * s, .4, .16, -.7, .2 * s, 0), at(mesh(new THREE.CircleGeometry(.1, 20), M.glass(0x7fe0ff), false), .16 * s, .4, .165, -.7, .2 * s, 0)); this.head = at(grp(mesh(hd, M.fur()), this.eL, this.eR, gog), 0, 1.12, .82);
    const bag = once('cbag', () => blob([X(.52, .78, -.15, .13, .24, .32, 0xd8443f, { round: .07 }), X(-.52, .78, -.15, .13, .24, .32, 0xd8443f, { round: .07 }), E(0, 1.2, -.15, .5, .12, .38, 0x3a2a86, { k: .03 }), ...mir([S(.66, .78, -.15, .06, 0xffb52e, { k: .01 }), X(.5, 1.05, -.1, .03, .1, .14, 0xfff6e0, { k: .005, round: .01 })])], { cell: .032, soft: .008 }));
    const lg = once('capyl', () => blob([C([0, 0, 0], [0, -.38, .02], .14, .1, 0x7a4a26), E(0, -.45, .07, .11, .07, .15, 0x55321a, { k: .04 })], { cell: .03 })); this.L = [[.28, .52, .42], [-.28, .52, .42], [.28, .52, -.6], [-.28, .52, -.6]].map(p => at(mesh(lg, M.fur()), ...p)); this.bod = grp(mesh(b1, M.fur()), mesh(bag, M.toy()), this.head); this.g = grp(this.bod, ...this.L); this.t = 0;
  }
  anim(dt, spd, air) { this.t += dt * (air ? 5 : 4 + spd * 1.1); const t = this.t, a = air ? .5 : clamp(spd / 10) * .95; this.L[0].rotation.x = Math.sin(t) * a; this.L[1].rotation.x = Math.sin(t + .6) * a; this.L[2].rotation.x = Math.sin(t + 2.6) * a; this.L[3].rotation.x = Math.sin(t + 3.2) * a; this.bod.position.y = Math.abs(Math.sin(t)) * .1 * a; this.bod.rotation.x = Math.sin(t + .8) * .07 * a - (air ? .15 : 0); this.head.rotation.x = -Math.sin(t + .8) * .08 * a; this.eL.set(0, 0, .5); this.eR.set(0, 0, .5); }
}

// ---------- paper plane ----------
export function paperPlane() {
  const v = [[0, 0, 1.9], [1.5, .28, -1.1], [.2, .12, -1.1], [0, -.5, -1.0], [-.2, .12, -1.1], [-1.5, .28, -1.1]], f = [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 5]], p = []; for (const t of f) for (const i of t) p.push(...v[i]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); const c = [], a = colr(0xfff6e2), r = colr(0xe03c4a), b = colr(0x2b57b8); f.forEach((_, i) => { const q = i === 0 || i === 3 ? [a, i ? a : r, i ? b : a] : [a, a, a]; q.forEach(k => c.push(k.r, k.g, k.b)); }); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  return mesh(g, once('ppm', () => patch(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .8 }), { rim: .3 })));
}
