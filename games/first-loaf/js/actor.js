// Procedural animation for the MakeHuman skeletons. Every pose is solved from directions and targets, so one set of
// moves fits all the body shapes in the cast.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { dressPerson } from './people.js';
import { patch } from './core.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), Qn = () => new THREE.Quaternion();
const ORDER = ['hips', 'spine', 'chest', 'neck', 'head', 'shL', 'upL', 'loL', 'haL', 'shR', 'upR', 'loR', 'haR', 'thL', 'snL', 'ftL', 'thR', 'snR', 'ftR'];
const PAR = { spine: 'hips', chest: 'spine', neck: 'chest', head: 'neck', shL: 'chest', upL: 'shL', loL: 'upL', haL: 'loL', shR: 'chest', upR: 'shR', loR: 'upR', haR: 'loR', thL: 'hips', snL: 'thL', ftL: 'snL', thR: 'hips', snR: 'thR', ftR: 'snR' };
const loader = new GLTFLoader(), files = {}, patched = new WeakSet();
const m4 = new THREE.Matrix4(), ax = V(0, 0, 0), ay = V(0, 0, 0), az = V(0, 0, 0), t1 = V(0, 0, 0), t2 = V(0, 0, 0), t3 = V(0, 0, 0), q1 = Qn(), eu = new THREE.Euler();
export async function loadActor(name, look) { const g = await (files[name] ||= loader.loadAsync(`assets/${name}.glb`)); const root = clone(g.scene); await dressPerson(root, name, look); root.traverse(o => { if (o.isMesh && !patched.has(o.material)) { patched.add(o.material); patch(o.material, 'plain'); } }); return new Actor(root, name); }
const basis = (d, p, out) => { ay.copy(d).normalize(); az.copy(p).addScaledVector(ay, -p.dot(ay)).normalize(); ax.crossVectors(ay, az); return out.setFromRotationMatrix(m4.makeBasis(ax, ay, az)); };
export const euler = (x, y, z, out = Qn()) => out.setFromEuler(eu.set(x, y, z, 'YXZ'));

export class Actor {
  constructor(root, name) {
    this.root = root; this.name = name; this.b = {}; let info; root.traverse(o => { if (o.userData.tails) info = o.userData; if (ORDER.includes(o.name)) this.b[o.name] = o; }); this.H = info.H; this.off = {}; this.head = {}; this.dir = {}; this.len = {}; this.Q = {}; this.P = {}; this.inv = {}; this.phase = Math.random() * 6; this.blend = {};
    for (const n of ORDER) { this.off[n] = this.b[n].position.clone(); this.head[n] = this.off[n].clone().add(PAR[n] ? this.head[PAR[n]] : V(0, 0, 0)); this.Q[n] = Qn(); this.P[n] = V(0, 0, 0); }
    for (const n of ORDER) { this.dir[n] = V(...info.tails[n]).sub(this.head[n]); this.len[n] = this.dir[n].length(); this.dir[n].normalize(); }
    for (const s of ['L', 'R']) { this.len['up' + s] = this.off['lo' + s].length(); this.len['lo' + s] = this.off['ha' + s].length(); this.len['th' + s] = this.off['sn' + s].length(); this.len['sn' + s] = this.off['ft' + s].length(); for (const [n, c] of [['up', 'lo'], ['lo', 'ha'], ['th', 'sn'], ['sn', 'ft']]) this.dir[n + s] = this.off[c + s].clone().normalize(); const h = this.dir['ha' + s], p = V(0, 0, 1).cross(h); if (p.y > 0) p.negate(); for (const [n, pole] of [['up', V(0, 0, -1)], ['lo', V(0, 0, -1)], ['ha', p], ['th', V(0, 0, 1)], ['sn', V(0, 0, 1)]]) this.inv[n + s] = basis(this.dir[n + s], pole, Qn()).invert(); }
    this.face = []; root.traverse(o => { if (o.isMesh && o.morphTargetInfluences) this.face.push(o); }); this.bl = Math.random() * 4; this.sm = 0; this.legs = this.len.thL + this.len.snL; this.ankle = this.head.ftL.y; this.hipY = this.head.hips.y;
  }
  start(pos, q) { this.P.hips.copy(pos); this.Q.hips.copy(q); this.done = { hips: 1 }; }
  joint(n) { const p = PAR[n]; return this.P[n].copy(this.off[n]).applyQuaternion(this.Q[p]).add(this.P[p]); }
  rel(n, x, y, z) { this.Q[n].copy(this.Q[PAR[n]]).multiply(euler(x, y, z, q1)); this.joint(n); }
  aim(n, d, pole) { this.joint(n); basis(d, pole, this.Q[n]).multiply(this.inv[n]); }
  reach(a, b, target, pole) { // two-bone IK; returns nothing, sets both bones
    const o = this.joint(a), l1 = this.len[a], l2 = this.len[b]; t1.subVectors(target, o); let D = Math.min(t1.length(), (l1 + l2) * .9985); t1.normalize(); const c = (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), sn = Math.sqrt(Math.max(0, 1 - c * c)); t2.copy(pole).addScaledVector(t1, -pole.dot(t1)).normalize(); t3.copy(t1).multiplyScalar(c).addScaledVector(t2, sn); const mid = t3.clone().multiplyScalar(l1).add(o), end = t1.clone().multiplyScalar(D).add(o); this.aim(a, mid.clone().sub(o), t2); this.aim(b, end.sub(mid), t2.clone()); }
  hand(s, d, palm) { this.joint('ha' + s); basis(d, palm, this.Q['ha' + s]).multiply(this.inv['ha' + s]); }
  foot(s, yaw, pitch) { this.joint('ft' + s); euler(pitch, yaw, 0, this.Q['ft' + s]); }
  /** blinks on a natural rhythm; smile eases towards its target */
  express(dt, smile = 0) { this.bl -= dt; if (this.bl < -.16) this.bl = 1.6 + Math.random() * 3.6; const b = this.bl < 0 ? Math.sin(-this.bl / .16 * Math.PI) : 0; this.sm += (smile - this.sm) * Math.min(1, dt * 7); for (const f of this.face) { f.morphTargetInfluences[0] = b * .92; f.morphTargetInfluences[1] = this.sm * .75; } }
  apply() { for (const n of ORDER) { const p = PAR[n]; if (!p) { this.b[n].position.copy(this.P[n]); this.b[n].quaternion.copy(this.Q[n]); } else this.b[n].quaternion.copy(this.Q[p]).invert().multiply(this.Q[n]); } }

  /** seated on the bike. c: crank angle, st: steer angle, lean, thr: {side, t}, hands: world targets in bike space */
  ride(k, o) {
    const pump = Math.sin(o.crank * 2) * .012 * o.effort, stand = o.stand || 0, tuck = .30 + .16 * o.effort + o.tuck * .14; const hq = euler(tuck * .62, 0, -o.lean * .18 + Math.sin(o.crank) * .03 * o.effort); this.start(V(Math.sin(o.crank) * .010 * o.effort, k.seat.y + .055 + pump + stand * .13, k.seat.z + .035 + stand * .10), hq);
    const T = o.thr, w = T ? T.w : 0, sd = T ? T.side : 1, tw = w * sd; this.rel('spine', .10 + tuck * .30, -tw * .22, o.lean * .10); this.rel('chest', .05 + tuck * .18, -tw * .34 + Math.sin(o.crank) * .03, o.lean * .12); this.rel('neck', -tuck * .55, (o.look || 0) * .4, 0); this.rel('head', -tuck * .52 - .04, (o.look || 0) * .55, -o.lean * .15);
    for (const s of ['L', 'R']) { const g = s === 'L' ? 1 : -1; const a = o.crank + (g > 0 ? 0 : Math.PI), f = V(g * .118, k.bb.y - Math.sin(a) * .165, k.bb.z + Math.cos(a) * .165), pitch = .22 + .20 * Math.sin(a + .6), ank = V(g * .108, f.y + this.ankle * .93 + .012 + Math.sin(pitch) * .085, f.z - Math.cos(pitch) * .085); this.reach('th' + s, 'sn' + s, ank, V(g * .16, .35, 1)); this.foot(s, g * .06, pitch);
      this.rel('sh' + s, 0, 0, g * -.02); const grip = o.grip[s], hd = V(g * -.10, -.42, .90).normalize(), palm = V(g * -.10, -.92, -.40), wr = grip.clone().addScaledVector(hd, -.068).add(V(g * .004, .036, .004)); let d = hd, pl = palm;
      if (T && (sd > 0) === (s === 'R') && w > 0) { const u = T.t; const A = V(g * .20, 1.12, .52), B = V(g * .50, 1.42, -.22), C2 = V(g * .74, 1.34, .30), D = V(g * .52, 1.12, .42); const e = u < .001 ? B : u < .45 ? B.clone().lerp(C2, Math.sin(u / .45 * Math.PI / 2)) : C2.clone().lerp(D, (u - .45) / .55); wr.lerp(T.reach !== undefined ? A.clone().lerp(B, T.reach) : e, w); d = hd.clone().lerp(V(g * .75, .25 - u * .5, .45), w).normalize(); pl = palm.clone().lerp(V(0, .2, 1), w); }
      this.reach('up' + s, 'lo' + s, wr, V(g * .75, -.75, -.45)); this.hand(s, d, pl); }
    this.apply();
  }
  /** upright poses on level ground; v: walking speed; act: wave | reach | hold | clap | startle */
  walk(t, v, act = '', amt = 1) {
    const ph = (this.ph = (this.ph || 0) + 0), S = Math.min(.36, .13 + v * .16) * (v > .05 ? 1 : 0), p = t; const bob = S * .09 * Math.cos(p * 2), sway = Math.sin(p) * .022 * (v > .05 ? 1 : 0), idle = v > .05 ? 0 : 1, br = Math.sin(this.phase + G_t * 1.7) * .008;
    const crouch = act === 'startle' ? .10 * amt : 0; this.start(V(sway + idle * .018, this.hipY - .018 - S * .10 + bob * .5 - crouch, 0), euler(.02 + v * .025, Math.sin(p) * .10 * (1 - idle), Math.sin(p) * .03 * (1 - idle) + idle * .02)); const lean = act === 'startle' ? -.22 * amt : act === 'reach' ? .10 * amt : 0;
    this.rel('spine', lean * .5 + .01 + br, -Math.sin(p) * .06 * (1 - idle), -idle * .02); this.rel('chest', lean * .5 - .02 + br, -Math.sin(p) * .12 * (1 - idle), 0); this.rel('neck', .02, (this.look || 0) * .4, 0); this.rel('head', -.03 - lean * .5, (this.look || 0) * .6 + Math.sin(G_t * .4 + this.phase) * .10 * idle, 0);
    for (const s of ['L', 'R']) { const g = s === 'L' ? 1 : -1; let f = ((p / 6.2832 + (g > 0 ? 0 : .5)) % 1 + 1) % 1, z, y = 0, pt; if (f < .6) { z = S * (1 - f / .3); pt = f > .45 ? (f - .45) / .15 * .55 : f < .08 ? -(1 - f / .08) * .22 : 0; y = f > .45 ? (f - .45) * .32 : 0; } else { const u = (f - .6) / .4; z = -S + 2 * S * (.5 - .5 * Math.cos(u * Math.PI)); y = .048 * (1 - u) + .085 * Math.sin(u * Math.PI); pt = .55 * (1 - u) - .22 * u; } if (idle) { z = g * .03; y = 0; pt = 0; }
      this.reach('th' + s, 'sn' + s, V(g * (.085 + idle * .02), this.ankle + y * (1 - idle), z), V(g * .10, 0, 1)); this.foot(s, g * .12, pt * (1 - idle)); this.rel('sh' + s, 0, 0, -g * .05);
      const sw = -Math.cos(p + (g > 0 ? 0 : Math.PI)) * S * 1.5 * (1 - idle); const sh = this.joint('up' + s).clone(); let wr = sh.clone().add(V(g * .135, -.485 * this.H / 1.75, .06 + sw * .42)), pole = V(g * .35, 0, -1), d = V(g * .02, -1, .20 + sw * .4), palm = V(-g, 0, .15);
      const up = (x, y2, z2, k) => wr.lerp(sh.clone().add(V(x, y2, z2)), k);
      if (act === 'wave' && g < 0) { const w = Math.sin(G_t * 7) * .10; up(-.26 + w, .30, .16, amt); pole = V(-.9, -.6, -.2); d.lerp(V(w * 3, 1, .1), amt); palm.lerp(V(0, .1, 1), amt); }
      if (act === 'reach') { up(-g * .06, .02 + Math.sin(G_t * 3) * .02, .43, amt); pole = V(g * .8, -.7, -.3); d.lerp(V(-g * .12, .15, 1), amt); palm.lerp(V(-g * .3, 1, 0), amt); }
      if (act === 'hold') { up(-g * .115, -.20, .30, amt); pole = V(g * 1, -.6, -.3); d.lerp(V(-g * .9, .05, .5), amt); palm.lerp(V(-g * .3, .5, -.9), amt); }
      if (act === 'clap') { const c = Math.pow(Math.abs(Math.sin(G_t * 6 + this.phase)), .6) * .13; up(-g * (.135 - c), -.06, .33, amt); pole = V(g, -.7, -.2); d.lerp(V(-g * .3, .75, .6), amt); palm.lerp(V(-g, 0, 0), amt); }
      if (act === 'startle') { up(g * .10, -.02, .30, amt); pole = V(g, -.6, -.3); d.lerp(V(0, 1, .2), amt); palm.lerp(V(0, 0, 1), amt); }
      this.reach('up' + s, 'lo' + s, wr, pole); this.hand(s, d.normalize(), palm); }
    this.apply();
  }
  /** sitting on the road after a tumble */
  sit(t) { const k = Math.min(1, t * 2.4); this.start(V(0, .12 + (1 - k) * .7, 0), euler(-.32 * k + (1 - k) * .5, 0, .05)); this.rel('spine', .22, 0, 0); this.rel('chest', .18, 0, 0); this.rel('neck', .1, 0, 0); this.rel('head', .06, Math.sin(t * 5) * .22, 0); for (const s of ['L', 'R']) { const g = s === 'L' ? 1 : -1; this.reach('th' + s, 'sn' + s, V(g * .20, .09 + (g > 0 ? .0 : .02), g > 0 ? .72 : .52), V(g * .25, 1, .3)); this.foot(s, g * .3, -.5); this.rel('sh' + s, 0, 0, 0); this.reach('up' + s, 'lo' + s, g > 0 ? V(.36, .10, -.24) : V(-.07, this.head.head.y - this.hipY + .30, .18), V(g * .8, -.1, -1)); this.hand(s, g > 0 ? V(.5, -.3, -.8) : V(.6, .6, .1), g > 0 ? V(0, -1, .1) : V(.2, 0, -1)); } this.apply(); }
}
export let G_t = 0; export const tickActors = dt => { G_t += dt; };
