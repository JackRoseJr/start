// The hero's skeleton and every animation. A game supplies the skin that goes over it.
import * as THREE from 'three';
import { M, patch } from './gfx.js';
import { V, clamp, lerp, damp, TAU, smooth } from './core.js';
import { once, mesh, grp, at, colr } from './rig.js';

// name: [parent, x, y, z] in the T-pose, metres, facing +z
const BONES = { hips: [null, 0, .5, 0], spine: ['hips', 0, .62, 0], chest: ['spine', 0, .76, 0], neck: ['chest', 0, .93, 0], head: ['neck', 0, 1.05, .02], armL: ['chest', .17, .84, 0], foreL: ['armL', .37, .73, 0], handL: ['foreL', .54, .62, .03], armR: ['chest', -.17, .84, 0], foreR: ['armR', -.37, .73, 0], handR: ['foreR', -.54, .62, .03], legL: ['hips', .12, .45, 0], shinL: ['legL', .145, .27, .02], footL: ['shinL', .15, .09, 0], legR: ['hips', -.12, .45, 0], shinR: ['legR', -.145, .27, .02], footR: ['shinR', -.15, .09, 0], t1: ['hips', 0, .46, -.16], t2: ['t1', 0, .37, -.42], t3: ['t2', 0, .32, -.7], t4: ['t3', 0, .37, -.95] };
const BN = Object.keys(BONES);
const FA = 40, FR = 6;
/**
 * skin: {geo(boneNames), mat?, dress(hero, H), collar:{arc, color(q,i,j,t), edge(i,r), r0, len, mat}}
 * dress() must set hero.eL, hero.eR (objects with set(x, y, open, tilt)) and hero.setMouth(0-1).
 */
export class Hero {
  constructor(skin) {
    this.skin = skin; const col = this.col = { arc: 2.55, r0: .12, len: .56, edge: () => 1, ...skin.collar };
    const b = this.b = {}, w = {}; for (const [n, [p, x, y, z]] of Object.entries(BONES)) { const q = b[n] = new THREE.Bone(); w[n] = V(x, y, z); q.position.copy(w[n]); if (p) { q.position.sub(w[p]); b[p].add(q); } }
    const m = this.mesh = new THREE.SkinnedMesh(skin.geo(BN), skin.mat?.() ?? M.skin()); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.add(b.hips); m.updateMatrixWorld(true); m.bind(new THREE.Skeleton(BN.map(n => b[n])));
    this.tilt = grp(m); m.position.y = -.65; this.tilt.position.y = .65; this.g = grp(this.tilt); const H = o => { o.position.sub(w.head); b.head.add(o); return o; };
    this.H = H; skin.dress(this, H);
    // the collar that flares open for the twirl and the glide
    const fg = this.fg = new THREE.BufferGeometry(), n = (FA + 1) * (FR + 1), cc = new Float32Array(n * 3), ix = [], q = colr(0);
    for (let i = 0; i <= FA; i++) for (let j = 0; j <= FR; j++) { const t = j / FR, k = (i * (FR + 1) + j) * 3; col.color(q, i, j, t); q.toArray(cc, k); }
    for (let i = 0; i < FA; i++) for (let j = 0; j < FR; j++) { const a = i * (FR + 1) + j; ix.push(a, a + 1, a + FR + 1, a + 1, a + FR + 2, a + FR + 1); }
    fg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); fg.setAttribute('color', new THREE.BufferAttribute(cc, 3)); fg.setIndex(ix);
    this.frill = mesh(fg, once('collarm', () => patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55, side: THREE.DoubleSide }), { rim: .5, leaf: 1.2 }))); this.frill.frustumCulled = false; at(this.frill, 0, .02, -.05); b.neck.add(this.frill);
    this.open = .15; this.fTarget = .15; this.setFrill(.15, 0);
    this.ph = 0; this.t = Math.random() * 9; this.blink = 2; this.talk = 0; this.look = V(); this.mood = 0; this.R = {}; for (const k of BN) this.R[k] = V(); this.hy = 0; this.lag = 0; this.sq = 1; this.landT = 0;
  }
  setFrill(o, t) {
    const p = this.fg.attributes.position, c0 = this.col, A = c0.arc;
    for (let i = 0; i <= FA; i++) { const a = lerp(-A, A, i / FA), s = Math.sin(a), c = Math.cos(a), pl = (i % 2 ? 1 : -1);
      for (let j = 0; j <= FR; j++) { const r = j / FR, fl = Math.sin(t * 9 + a * 3) * .02 * r * o, e = c0.edge(i, r), R = c0.r0 + c0.len * r * e, Rc = .12 + .13 * r * e;
        p.setXYZ(i * (FR + 1) + j, lerp(s * Rc * 1.15, s * R, o), lerp(c * Rc * .8 - r * .1, c * R + .05 * r, o), lerp(-.03 - r * .27 * (.75 + .25 * c) + pl * .022 * r, -.02 - r * r * .16 + pl * .012 * r + fl, o)); } }
    p.needsUpdate = true; this.fg.computeVertexNormals();
  }
  /** s: {st, spd, vy, air, t(state time), k(progress 0-1)} */
  pose(dt, s) {
    this.t += dt; const t = this.t, R = this.R, b = this.b, set = (n, x, y = 0, z = 0) => R[n].set(x, y, z), two = (n, x, y, z) => { set(n + 'L', x, y, z); set(n + 'R', x, -y, -z); };
    let k = 16, hy = 0, tx = 0, open = .12, lid = 1, brow = 0, mouth = 0, tz = 0, ty = 0; const br = Math.sin(t * 2.2);
    for (const n of BN) set(n, 0); two('arm', 0, 0, -.75); two('fore', -.25, 0, -.15); const run = clamp(s.spd / 8.6, 0, 1.5);
    set('t1', .15 + br * .04, Math.sin(t * 1.7) * .22); set('t2', -.05, Math.sin(t * 1.7 - .7) * .28); set('t3', -.2, Math.sin(t * 1.7 - 1.4) * .32); set('t4', -.3, Math.sin(t * 1.7 - 2.1) * .3);
    const st = s.st;
    if (st === 'idle') { set('spine', .03 + br * .025); set('head', -.04, Math.sin(t * .6) * .22, Math.sin(t * .9) * .05); hy = br * .008; two('arm', br * .06, 0, -.82 + br * .03); two('leg', -.05, 0, .06); }
    else if (st === 'run') {
      this.ph += dt * (6 + run * 9.5); const p = this.ph, a = .35 + run * .75, sL = Math.sin(p), sR = -sL; k = 26;
      set('legL', -sL * a - .1); set('legR', -sR * a - .1); set('shinL', Math.max(0, Math.cos(p)) * a * 1.5 + .1); set('shinR', Math.max(0, -Math.cos(p)) * a * 1.5 + .1); set('footL', sL * .3); set('footR', sR * .3);
      set('armL', sL * a * 1.05, 0, -.7); set('armR', sR * a * 1.05, 0, .7); set('foreL', -.9 * run - .2, 0, -.1); set('foreR', -.9 * run - .2, 0, .1);
      set('hips', .1 + .16 * run, sL * .12, 0); set('chest', .05, -sL * .24, 0); set('head', -.2 * run, sL * .12, 0); hy = Math.abs(Math.cos(p)) * .07 * run - .03; open = .12 + .16 * run;
      set('t1', .25 + Math.sin(p * 2) * .1, -sL * .3); set('t2', .1, -sL * .35); set('t3', -.1, -sL * .35); set('t4', -.2, -sL * .3);
    } else if (st === 'jump') { const u = clamp(s.vy / 13, -1, 1); set('hips', .1 - u * .1); two('leg', -.55 - u * .35, 0, .12); two('shin', .9 + u * .3); two('arm', -.3 - u * .4, 0, lerp(.35, -.5, (u + 1) / 2)); set('head', -.12 * u); set('t1', -.35 * u); set('t2', -.4 * u); set('t3', -.4 * u); open = lerp(.45, .12, (u + 1) / 2); if (u < -.55) { brow = -.25; mouth = .35; } }
    else if (st === 'flip') { tx = smooth(0, 1, s.k) * TAU; two('leg', -1.6); two('shin', 1.7); two('arm', -1.1, 0, -.5); set('head', .3); open = .5; k = 30; mouth = .3; }
    else if (st === 'spin') { ty = s.k * TAU * 3.4; two('arm', 0, 0, .28); two('fore', 0, 0, .1); two('leg', -.25, 0, .3); two('shin', .45); open = 1; mouth = .6; k = 40; set('t1', .3, 1.1); set('t2', 0, .8); set('t3', 0, .6); hy = -.02; brow = .4; }
    else if (st === 'slide') { tx = -1.12; hy = -.28; set('legL', -.5); set('legR', -.15); set('shinL', .15); set('shinR', .8); two('arm', .7, 0, .1); set('head', .95); set('t1', .9); set('t2', .2); open = .3; k = 30; mouth = .3; }
    else if (st === 'duck') { hy = -.2; two('leg', -1.35, 0, .3); two('shin', 1.75); set('hips', .35); set('head', -.35); two('arm', -.6, 0, -.5); open = .05; }
    else if (st === 'slam') { tx = 1.45; two('arm', -.2, 0, .55); two('leg', .35, 0, .3); set('head', -.7); open = 1; mouth = .8; k = 30; set('t1', .8); }
    else if (st === 'glide') { hy = .02; two('arm', -.3, 0, .75 + Math.sin(t * 7) * .05); two('leg', .1 + Math.sin(t * 5) * .15, 0, .1); two('shin', .4); set('neck', .75); set('head', -.95); set('hips', .12, 0, Math.sin(t * 3) * .06); open = 1; k = 14; }
    else if (st === 'ride') { two('leg', -1.15, 0, .75); two('shin', 1.1); two('arm', -.9 + br * .1, 0, -.75); two('fore', -.5); set('hips', .15 + Math.sin(t * 14) * .04); set('head', -.1); hy = Math.sin(t * 14) * .02; open = .55; mouth = .25; }
    else if (st === 'fly') { set('hips', .1); two('leg', -1.35, 0, .15); two('shin', 1.2); two('arm', -1.2, 0, -.6); two('fore', -.3); set('head', -.05); open = .5; brow = .2; }
    else if (st === 'dance') { const p = t * 7.4, h = Math.sin(p); hy = Math.abs(Math.sin(p)) * .11 - .04; set('hips', 0, h * .3, h * .16); set('chest', 0, -h * .4, -h * .2); set('armL', -.5, 0, h > 0 ? 1.1 : -.6); set('armR', -.5, 0, h > 0 ? .6 : -1.1); two('fore', -.8); set('legL', h * -.4, 0, .1); set('legR', h * .4, 0, -.1); two('shin', .4); set('head', 0, h * .15, h * .22); open = .55 + .4 * Math.sin(p * .5); mouth = .7; }
    else if (st === 'hurt') { tx = -.5; two('arm', -.4, 0, .8); two('leg', -.4, 0, .4); set('head', -.4); mouth = 1; open = .8; }
    else if (st === 'dead') { ty = s.t * 13; tx = -.3; two('arm', 0, 0, 1); two('leg', -.3, 0, .6); mouth = 1; open = .9; lid = 1.1; }
    else if (st === 'shrug') { two('arm', -.5, 0, .1); two('fore', -.8, 0, .7); set('head', 0, 0, .22); brow = -.3; mouth = .2; }
    else if (st === 'wave') { set('armL', 0, 0, .9); set('foreL', 0, 0, .75 + Math.sin(t * 9) * .4); set('head', 0, .1, .12); hy = br * .01; open = .6; mouth = .5; }
    else if (st === 'hold') { set('armL', -.1, 0, 1.15); set('foreL', 0, 0, .4); set('armR', 0, 0, -.9); set('head', -.35, .3, 0); open = .75; mouth = .6; }
    if (this.landT > 0) { this.landT -= dt; const q = clamp(this.landT / .16); hy -= .1 * q; }
    const e = 1 - Math.exp(-k * dt); for (const n of BN) { const r = b[n].rotation; r.x += (R[n].x - r.x) * e; r.y += (R[n].y - r.y) * e; r.z += (R[n].z - r.z) * e; }
    this.hy = damp(this.hy, hy, k, dt); b.hips.position.y = .5 + this.hy; this.tilt.rotation.y = st === 'spin' || st === 'dead' ? ty : damp(this.tilt.rotation.y % TAU, 0, 30, dt); this.tilt.rotation.x = st === 'flip' ? tx : damp(this.tilt.rotation.x > 3.2 ? this.tilt.rotation.x - TAU : this.tilt.rotation.x, tx, 22, dt); this.tilt.rotation.z = tz;
    this.open = damp(this.open, open, open > this.open ? 24 : 10, dt); this.setFrill(clamp(this.open), t);
    if (this.talk > 0) { this.talk -= dt; mouth = Math.max(mouth, .25 + .6 * Math.abs(Math.sin(t * 17) * Math.sin(t * 7.3))); }
    this.mo = damp(this.mo ?? 0, mouth, 25, dt); this.setMouth(this.mo); this.skin.tick?.(this, dt, st);
    this.blink -= dt; if (this.blink < 0) this.blink = 1.5 + Math.random() * 3.5; if (this.blink < .13) lid = .02; const lx = this.look.x + Math.sin(t * .6) * .2;
    this.eL.set(lx, this.look.y, lid * .93, -brow + this.mood); this.eR.set(lx, this.look.y, lid * .93, brow - this.mood);
    this.sq = damp(this.sq, 1, 12, dt); this.g.scale.set(2 - this.sq, this.sq, 2 - this.sq);
  }
}

export { BONES };
void at;
