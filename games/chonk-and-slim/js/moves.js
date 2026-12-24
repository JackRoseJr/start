// Procedural animation. Each pose writes target bone turns; the puppet eases toward them,
// so every move blends into the next without canned clips.
import * as THREE from 'three';
import { rig } from './sculpt.js';
import { kf, TAU, clamp, damp, lerp } from './util.js';
const S = Math.sin, Cs = Math.cos;

export class Puppet {
  constructor(kind, model, scale = 1) {
    Object.assign(this, rig(model, scale)); this.kind = kind; this.ph = Math.random() * 6; this.t = Math.random() * 9; this.act = null; this.at = 0; this.ad = 1;
    this.o = { y: 0, pitch: 0, roll: 0, sx: 1, sy: 1, z: 0, spin: 0, flip: 0 }; this.f = { speed: 0, air: 0, sleep: 0, stun: 0, sit: 0, fly: 0, look: 0, turn: 0, hurt: 0 }; this.T = {}; this.rate = 18; this.blink = 2;
    for (const k in this.bones) this.T[k] = [0, 0, 0];
  }
  play(name, dur = .6) { this.act = name; this.at = 0; this.ad = dur; return this; }
  stop() { this.act = null; }
  b(n, x = 0, y = 0, z = 0) { const t = this.T[n]; if (t) { t[0] += x; t[1] += y; t[2] += z; } }
  b2(n, x = 0, y = 0, z = 0) { this.b(n + 'L', x, y, z); this.b(n + 'R', x, -y, -z); }
  update(dt) {
    const f = this.f, o = this.o; this.t += dt; if (this.act) { this.at += dt / this.ad; if (this.at >= 1) { this.act = null; this.at = 1; } }
    for (const k in this.T) { const t = this.T[k]; t[0] = t[1] = t[2] = 0; }
    const g = { y: 0, pitch: 0, roll: 0, sx: 1, sy: 1, z: 0, spin: 0, flip: 0 }; this.rate = 18;
    POSE[this.kind](this, f, g, this.act, this.at, this.t, dt);
    if (f.hurt > 0) { f.hurt = Math.max(0, f.hurt - dt * 4); g.pitch -= f.hurt * .3; g.sy *= 1 - f.hurt * .12; }
    if (f.stun) { g.roll += S(this.t * 5) * .09; this.b('head', .25, S(this.t * 5) * .3, S(this.t * 5 + 1) * .3); }
    const a = 1 - Math.exp(-this.rate * dt);
    for (const k in this.bones) { const r = this.bones[k].rotation, t = this.T[k]; r.x += (t[0] - r.x) * a; r.y += (t[1] - r.y) * a; r.z += (t[2] - r.z) * a; }
    for (const k of ['y', 'pitch', 'roll', 'sx', 'sy', 'z']) o[k] += (g[k] - o[k]) * a; o.spin = g.spin; o.flip = g.flip;
    this.inner.position.set(0, o.y * this.scale, o.z * this.scale); this.inner.rotation.set(o.pitch + o.flip, o.spin, o.roll, 'YXZ'); this.inner.scale.set(this.scale * o.sx, this.scale * o.sy, this.scale * o.sx);
    this.blink -= dt; const bl = f.sleep ? .08 : this.blink < .12 ? .1 : 1; if (this.blink < 0) this.blink = 1.5 + Math.random() * 3.5;
    for (const e of ['eyeL', 'eyeR']) if (this.bones[e]) this.bones[e].scale.y = damp(this.bones[e].scale.y, bl, 40, dt);
    const fl = this.mat.userData.flash; fl.value = Math.max(0, fl.value - dt * 7);
  }
  world(bone, v = new THREE.Vector3()) { this.bones[bone].updateWorldMatrix(true, false); return v.setFromMatrixPosition(this.bones[bone].matrixWorld); }
}
// Four-legged trot shared by Chonk and the dragons
function trot(p, f, g, dt, { stride = .62, k = 3.4, bob = .06 }) {
  const m = clamp(f.speed / 3); p.ph += dt * (f.speed * k * .55 + .001); const a = p.ph, run = clamp((f.speed - 5) / 5), off = lerp(Math.PI, .6, run);
  const leg = (n, h) => { p.b('leg' + n, S(a + h) * stride * m); p.b('foot' + n, Math.max(0, Cs(a + h)) * .9 * m - S(a + h) * stride * .5 * m); };
  leg('FL', 0); leg('FR', off); leg('BL', off + run * 1.4); leg('BR', run * 1.4); g.y += Math.abs(S(a)) * bob * m * (1 + run); g.pitch += S(a * 2 + .5) * .04 * m + S(a) * .1 * run; g.roll += S(a) * .05 * m;
}
const rest = (p, g, t) => { g.sy *= 1 + S(t * 2.2) * .012; g.sx *= 1 - S(t * 2.2) * .008; };
const POSE = {
  chonk(p, f, g, act, u, t, dt) {
    rest(p, g, t); trot(p, f, g, dt, { stride: .5, k: 3.1, bob: .07 });
    p.b('tail1', S(t * 1.7) * .05, S(t * 1.6) * .22 - f.turn * .3); p.b('tail2', -.03, S(t * 1.6 - .7) * .28 - f.turn * .3); p.b('tail3', -.05, S(t * 1.6 - 1.4) * .3);
    p.b('head', S(t * 1.1) * .05 - .04, S(t * .7) * .12 + f.turn * .35 + f.look); p.b('jaw', .04 + Math.max(0, S(t * 2.2)) * .03);
    if (f.sit) { for (const n of ['FL', 'FR']) { p.b('leg' + n, -1.05 + f.turn * (n === 'FL' ? .3 : -.3)); p.b('foot' + n, .3); } p.b2('legB', -1.5, 0, .25); g.pitch -= .5; g.y += .12; p.b('head', .45); p.b('tail1', .6); p.b('tail2', .5); p.b('tail3', .4); }
    if (f.air) { p.b2('legF', -.6, 0, .35); p.b2('legB', .7, 0, .35); p.b('jaw', .3); }
    if (f.sleep) { g.y -= .3; g.roll += .12; p.b2('legF', -1.3); p.b2('legB', 1.2); p.b('head', .3, .3); p.b('jaw', .1 + .15 * Math.max(0, S(t * 1.6))); }
    p.rate = act ? 30 : 16;
    if (act === 'hit1' || act === 'hit2') { const d = act === 'hit1' ? 1 : -1; g.z += kf(u, [0, 0, .22, -.35, .42, 1.0, 1, 0]); g.pitch += kf(u, [0, 0, .22, -.22, .42, .26, 1, 0]); p.b('head', kf(u, [0, 0, .22, -.5, .42, .5, 1, 0]), d * kf(u, [0, 0, .22, -.8, .45, .7, 1, 0])); p.b('chest', 0, d * kf(u, [0, 0, .22, -.25, .45, .3, 1, 0])); p.b('jaw', kf(u, [0, 0, .3, .5, .45, 0, 1, 0])); }
    if (act === 'spin') { g.spin = kf(u, [0, 0, .2, -.5, .75, TAU, 1, TAU]); g.y += kf(u, [0, 0, .3, .28, .7, .1, 1, 0]); p.b('tail1', -.12, kf(u, [0, 0, .2, .5, .5, -.35, 1, 0])); p.b('tail2', -.1, kf(u, [0, 0, .2, .5, .5, -.35, 1, 0])); p.b2('legF', 0, 0, .3); }
    if (act === 'roar') { const k = kf(u, [0, 0, .22, -.6, .36, 1, .8, 1, 1, 0]), sh = u > .34 && u < .82 ? S(t * 62) * .035 : 0; g.pitch += -.34 * k; g.z += -.12 * k; p.b('head', -.42 * k + sh, sh * 2); p.b('jaw', Math.max(0, k) * .85 + sh * 2); p.b('chest', -.1 * k); p.b2('legF', .3 * k, 0, .2 * k); p.b('tail1', .3 * k); g.sx *= 1 + .07 * k; }
    if (act === 'slam') { g.y += kf(u, [0, 0, .12, -.18, .4, 2.1, .52, 2.0, .62, -.12, .74, .04, 1, 0]); g.flip = 0; g.pitch += kf(u, [0, 0, .12, .1, .38, -.65, .55, -.5, .63, .16, .8, .05, 1, 0]); g.sy *= kf(u, [0, 1, .12, .8, .35, 1.12, .6, 1.1, .65, .66, .8, 1.06, 1, 1]); g.sx *= kf(u, [0, 1, .12, 1.12, .35, .94, .6, .95, .65, 1.22, .8, .98, 1, 1]); p.b2('legF', kf(u, [0, 0, .35, -1.1, .55, -1.2, .63, .1, 1, 0]), 0, kf(u, [0, 0, .4, .5, .6, .5, .66, .1, 1, 0])); p.b2('legB', kf(u, [0, 0, .35, .7, .6, .5, .66, 0, 1, 0])); p.b('jaw', kf(u, [0, 0, .3, .6, .7, .6, 1, 0])); p.b('tail1', kf(u, [0, 0, .4, .5, .63, -.5, 1, 0])); }
    if (act === 'rock') { p.b('legFR', kf(u, [0, 0, .18, -1.1, .3, .15, 1, 0])); g.pitch += kf(u, [0, 0, .18, -.2, .3, .15, .5, -.25, .66, .22, 1, 0]); p.b('head', kf(u, [0, 0, .3, .5, .52, -.7, .66, .5, 1, 0])); p.b('jaw', kf(u, [0, 0, .5, .3, .7, .6, 1, 0])); g.z += kf(u, [0, 0, .5, -.3, .66, .45, 1, 0]); }
    if (act === 'dash') { g.flip = kf(u, [0, 0, .85, TAU, 1, TAU]); g.y += kf(u, [0, 0, .2, .35, .8, .35, 1, 0]); p.b2('legF', -1.5); p.b2('legB', 1.5); p.b('head', 1.1); p.b('tail1', -.9); p.b('tail2', -.9); p.b('tail3', -.6); g.sy *= .92; }
    if (act === 'eat') { p.b('head', .55 + S(u * 30) * .12); p.b('jaw', .3 + S(u * 30) * .3); }
    if (act === 'bleh') { p.b('head', -.2, S(u * 40) * .5); p.b('jaw', .7); }
    if (act === 'win') { g.y += Math.abs(S(u * 12)) * .35; p.b('head', -.3); p.b('jaw', .5); p.b2('legF', -Math.abs(S(u * 12)) * .7); }
  },
  slim(p, f, g, act, u, t, dt) {
    rest(p, g, t); const m = clamp(f.speed / 4); p.ph += dt * f.speed * 1.45; const a = p.ph;
    for (const [n, h] of [['L', 0], ['R', Math.PI]]) { const s = S(a + h), c = Cs(a + h); p.b('legB' + n, s * .85 * m); p.b('shin' + n, Math.max(0, c) * .9 * m); p.b('footB' + n, -s * .5 * m - Math.max(0, c) * .3 * m); p.b('arm' + n, -.25 - s * .25 * m + S(t * 2) * .05); p.b('fore' + n, -.35 * m); }
    g.y += Math.abs(S(a)) * .1 * m; g.pitch += m * .13; p.b('head', -m * .1 + S(t * 1.3) * .05, S(t * .9) * .2 + f.turn * .3 + f.look); p.b('neck', S(t * 1.8) * .04); p.b('jaw', .05 + Math.max(0, S(t * 3)) * .05);
    for (let i = 1; i < 5; i++) p.b('tail' + i, S(a * 2 - i * .5) * .05 * m, S(t * 2.1 - i * .6) * .13 - f.turn * .22);
    if (f.sit) { p.b2('legB', -1.3); p.b2('shin', 1.2); g.y -= .3; }
    if (f.air) { p.b2('legB', -.7); p.b2('shin', .8); p.b2('arm', -1.1); p.b('jaw', .5); }
    if (f.sleep) { g.y -= .55; g.roll += .1; p.b2('legB', -1.2); p.b2('shin', 1.9); p.b2('footB', -.8); p.b('neck', .8); p.b('head', .1, .5); p.b('jaw', .1 + .12 * Math.max(0, S(t * 1.8))); }
    if (f.beg) { g.y -= .3; g.pitch += .3; p.b2('legB', -.6); p.b2('shin', .8); p.b('neck', .5); p.b('head', .3); }
    p.rate = act ? 36 : 18;
    if (act === 'hit1' || act === 'hit2') { const n = act === 'hit1' ? 'L' : 'R', d = n === 'L' ? 1 : -1; p.b('arm' + n, kf(u, [0, 0, .25, -2.3, .5, -.7, 1, 0]), d * kf(u, [0, 0, .25, .5, .5, -1.0, 1, 0]), d * kf(u, [0, 0, .25, .8, .5, -.4, 1, 0])); p.b('fore' + n, kf(u, [0, 0, .25, -.2, .5, -.7, 1, 0])); p.b('chest', kf(u, [0, 0, .25, -.2, .5, .25, 1, 0]), -d * kf(u, [0, 0, .25, -.4, .5, .5, 1, 0])); g.z += kf(u, [0, 0, .5, .55, 1, 0]); p.b('jaw', .4); }
    if (act === 'hit3') { p.b2('arm', kf(u, [0, 0, .3, -2.6, .5, -.4, 1, 0]), 0, kf(u, [0, 0, .3, .9, .5, -.2, 1, 0])); g.y += kf(u, [0, 0, .3, .5, .55, 0, 1, 0]); g.z += kf(u, [0, 0, .5, .8, 1, 0]); p.b('jaw', .6); p.b('chest', kf(u, [0, 0, .3, -.4, .5, .4, 1, 0])); }
    if (act === 'slap') { g.spin = kf(u, [0, 0, .28, -.6, .72, TAU, 1, TAU]); g.y += kf(u, [0, 0, .28, -.1, .5, .4, .75, 0, 1, 0]); g.pitch += kf(u, [0, 0, .3, .1, .55, .3, 1, 0]); for (let i = 1; i < 5; i++) p.b('tail' + i, .1, kf(u, [0, 0, .28, .4, .55, -.3, .75, .2, 1, 0])); p.b2('legB', kf(u, [0, 0, .5, -.4, 1, 0])); }
    if (act === 'pounce') { g.pitch += kf(u, [0, 0, .2, .25, .4, -.35, .75, .35, 1, 0]); g.y += kf(u, [0, 0, .2, -.3, .35, 0, 1, 0]); p.b2('legB', kf(u, [0, 0, .2, -.5, .4, .7, .7, -1.3, 1, 0])); p.b2('shin', kf(u, [0, 0, .2, .9, .4, 0, .7, .3, 1, 0])); p.b2('arm', kf(u, [0, 0, .3, -2, .7, -1.9, .85, -.4, 1, 0])); p.b('jaw', .7); }
    if (act === 'storm') { const q = S(u * 44); p.b('armL', -1.4 + q * 1.1, q * .4); p.b('armR', -1.4 - q * 1.1, q * .4); p.b2('fore', -.5); p.b('chest', .1, q * .4); g.z += .3; p.b('jaw', .6); g.y += Math.abs(q) * .06; }
    if (act === 'roar') { const k = kf(u, [0, 0, .2, -.5, .35, 1, .8, 1, 1, 0]); g.pitch -= .25 * k; p.b('neck', -.3 * k); p.b('head', -.15 * k + S(t * 60) * .03, 0); p.b('jaw', Math.max(0, k) * .9); p.b2('arm', -.7 * k, 0, .8 * k); }
    if (act === 'dash') { g.pitch += kf(u, [0, 0, .3, .5, 1, 0]); g.y -= kf(u, [0, 0, .3, .25, 1, 0]); for (let i = 1; i < 5; i++) p.b('tail' + i, .1); g.roll += kf(u, [0, 0, .4, .3, 1, 0]); }
    if (act === 'eat') { p.b('neck', .7); p.b('head', S(u * 34) * .2 + .2); p.b('jaw', .3 + S(u * 34) * .4); }
    if (act === 'bleh') { p.b('head', -.2, S(u * 40) * .5); p.b('jaw', .8); }
    if (act === 'win') { g.y += Math.abs(S(u * 12)) * .5; p.b('neck', -.2); p.b('jaw', .6); p.b2('arm', -1.5); }
  },
  dragon(p, f, g, act, u, t, dt) {
    rest(p, g, t); if (!f.fly) trot(p, f, g, dt, { stride: .75, k: 4.6, bob: .1 });
    p.b('tail1', 0, S(t * 2.3) * .3); p.b('tail2', .1, S(t * 2.3 - .8) * .35); p.b('tail3', .2, S(t * 2.3 - 1.5) * .4); p.b('head', S(t * 1.6) * .05, S(t * 1.1) * .12 + f.look, S(t * .8) * .08); p.b('jaw', .03);
    if (p.bones.wing1L) {
      const k = f.fly, w = t * (7 + (f.flap || 0) * 5), fl = S(w); const fold = 1 - k;
      p.b2('wing1', 0, .55 * fold, fl * .75 * k + .15 * k + .75 * fold); p.b2('wing2', 0, 1.15 * fold, S(w - .7) * .5 * k); p.b2('wing3', 0, .3 * fold, S(w - 1.3) * .5 * k);
      if (k) { g.y += -S(w - .4) * .12 * k; p.b2('legF', .7 * k); p.b2('legB', .9 * k); g.pitch += .1 * k; }
    }
    if (f.sit) { p.b2('legF', -.9); p.b2('legB', -1.2); }
    if (f.air && !f.fly) { p.b2('legF', -.8); p.b2('legB', .8); }
    if (f.sleep) { g.y -= .17; g.roll += .18; p.b2('legF', -1.2); p.b2('legB', 1.1); p.b('head', .35, .2, .1); p.b('jaw', .1 + .15 * Math.max(0, S(t * 2))); }
    p.rate = act ? 28 : 16;
    if (act === 'bite') { g.z += kf(u, [0, 0, .45, -.45, .62, .7, 1, 0]); g.y += kf(u, [0, 0, .45, 0, .55, .25, .7, 0, 1, 0]); p.b('head', kf(u, [0, 0, .45, -.5, .62, .35, 1, 0])); p.b('jaw', kf(u, [0, 0, .4, .8, .58, .8, .66, 0, 1, 0])); }
    if (act === 'ready') { p.b('head', .55); g.pitch += .16; g.z -= .15 * u; p.b('legFR', S(t * 22) * .7); }
    if (act === 'ram') { p.b('head', .7); g.pitch += .2; }
    if (act === 'spit') { p.b('head', kf(u, [0, 0, .5, -.6, .66, .3, 1, 0])); p.b('jaw', kf(u, [0, 0, .5, .3, .62, .9, .85, .7, 1, 0])); g.z += kf(u, [0, 0, .5, -.25, .66, .2, 1, 0]); g.sx *= kf(u, [0, 1, .5, 1.14, .68, .95, 1, 1]); }
    if (act === 'slam') { g.y += kf(u, [0, 0, .15, -.1, .5, 1.3, .62, 0, 1, 0]); g.pitch += kf(u, [0, 0, .5, -.7, .64, .2, 1, 0]); p.b2('legF', kf(u, [0, 0, .5, -1, .64, .1, 1, 0])); g.sy *= kf(u, [0, 1, .5, 1.1, .65, .7, .8, 1.05, 1, 1]); g.sx *= kf(u, [0, 1, .5, .95, .65, 1.2, .8, 1, 1, 1]); }
    if (act === 'breath') { const k = kf(u, [0, 0, .12, -.7, .2, 1, .88, 1, 1, 0]); p.b('head', .05 * k - .1, 0); p.b('jaw', Math.max(0, k) * .9); p.b('chest', -.12 * k); g.z += -.1 * k; if (p.bones.wing1L) p.b2('wing1', 0, -.2, .25 * k); }
    if (act === 'roar') { const k = kf(u, [0, 0, .2, -.5, .35, 1, .8, 1, 1, 0]); g.pitch -= .35 * k; p.b('head', -.35 * k + S(t * 60) * .03); p.b('jaw', Math.max(0, k)); if (p.bones.wing1L) { p.b2('wing1', 0, -.5 * k, .4 * k); p.b2('wing2', 0, -1.15 * k); p.b2('wing3', 0, -.3 * k); } }
    if (act === 'spin') { g.spin = kf(u, [0, 0, .3, -.6, .8, TAU, 1, TAU]); p.b('tail1', 0, .4); p.b('tail2', 0, .4); }
    if (act === 'flop') { g.roll += kf(u, [0, 0, .5, 2.6, 1, 3.0]); g.y += kf(u, [0, 0, .3, .9, .7, .55, 1, .5]); p.b2('legF', S(t * 14) * .5); p.b2('legB', -S(t * 14) * .5); }
    if (act === 'pop') { g.sy *= kf(u, [0, .2, .4, 1.25, .7, .9, 1, 1]); g.sx *= kf(u, [0, .2, .4, .9, .7, 1.08, 1, 1]); g.y += kf(u, [0, -1, .45, 1.1, .8, 0, 1, 0]); }
  },
  human(p, f, g, act, u, t, dt) {
    rest(p, g, t); const m = clamp(f.speed / 3), run = clamp((f.speed - 3) / 3); p.ph += dt * f.speed * (2.6 - run * .7); const a = p.ph;
    for (const [n, h, d] of [['L', 0, 1], ['R', Math.PI, -1]]) { const s = S(a + h); p.b('leg' + n, -s * (.5 + run * .35) * m); p.b('shin' + n, Math.max(0, Cs(a + h)) * (.7 + run * .6) * m); p.b('arm' + n, s * (.45 + run * .4) * m, 0, d * .1); p.b('fore' + n, -.15 - run * 1.1 * m); }
    g.y += Math.abs(Cs(a)) * .05 * m; g.pitch += run * .12; p.b('chest', 0, S(a) * .12 * m); p.b('head', S(t * 1.5) * .03, S(t * .8) * .12 + f.look); p.b2('arm', S(t * 2.2) * .03, 0, .04);
    if (f.sit) { p.b2('leg', -1.45, 0, .12); p.b2('shin', 1.35); p.b2('arm', -.35); p.b2('fore', -.5); }
    if (f.ride) { p.b2('leg', -1.2, 0, .75); p.b2('shin', 1.3); p.b('armL', -.9); p.b('foreL', -.5); g.pitch += .12; }
    if (f.aim) { p.b('armR', -1.4, 0, 0); p.b('foreR', -.1); p.b('handR', 1.5); p.b('armL', -1.25, -.55); p.b('foreL', -.5); p.b('chest', 0, .12); p.b('head', 0, -.1); }
    if (f.hold && !act && !f.aim) { p.b('armR', -.3); p.b('foreR', -.75); p.b('handR', 1.05); }
    if (f.fly) { const k = f.fly; g.y += S(t * 3) * .1; g.pitch += .18 * k + clamp(f.speed / 9) * .9; p.b('legL', .35); p.b('legR', -.35 + S(t * 3) * .1); p.b('shinR', .9); p.b('shinL', .25); p.b('armR', -clamp(f.speed / 6) * 2.6); p.b('head', -clamp(f.speed / 9) * .6); p.b('armL', .3, 0, .3); }
    if (f.sleep) { g.flip = -Math.PI / 2; g.y += .28; p.b('armR', -.6); p.b('foreR', -1.2); p.b('legL', -.3); p.b('shinL', .5); }
    if (f.caged) { p.b2('arm', -1.7, .3); p.b2('fore', -.9); g.y += Math.abs(S(t * 6)) * .05; p.b('head', -.1); }
    p.rate = act ? 24 : 14;
    if (act === 'shoot' && !f.aim) { p.b('handR', 1.5); p.b('armL', -1.25, -.55); p.b('foreL', -.5); p.b('armR', -1.45); } if (act === 'shoot') { p.b('armR', 0 + kf(u, [0, 0, .1, -.4, 1, 0])); g.z -= kf(u, [0, 0, .12, .25, 1, 0]); }
    if (act === 'throw') { p.b('armL', kf(u, [0, 0, .4, -3.0, .6, -.8, 1, 0])); p.b('foreL', kf(u, [0, 0, .4, -1, .6, 0, 1, 0])); p.b('chest', kf(u, [0, 0, .4, -.3, .6, .3, 1, 0]), kf(u, [0, 0, .4, .5, .6, -.5, 1, 0])); }
    if (act === 'roll') { g.flip = kf(u, [0, 0, .9, TAU, 1, TAU]); g.y += kf(u, [0, 0, .4, -.1, 1, 0]); p.b2('leg', -1.6); p.b2('shin', 1.8); p.b('chest', .7); p.b('head', .6); }
    if (act === 'whistle') { p.b('armL', -2.3, -.5); p.b('foreL', -1.7); p.b('head', -.2); }
    if (act === 'point') { const k = kf(u, [0, 0, .15, -.3, .28, 1, .85, 1, 1, 0]); p.b('armR', -1.6 * k, 0, -.1 * k); p.b('foreR', -.1 * k); p.b('handR', 1.7 * k); p.b('armL', .4 * k, 0, .7 * k); p.b('foreL', -1.4 * k); p.b('chest', .12 * k); p.b('head', .1 * k, 0, S(t * 14) * .05 * k); }
    if (act === 'strum') { p.b('armR', -.7 + S(t * 26) * .35, .3); p.b('foreR', -1.2); p.b('armL', -1.1, -.3, .5); p.b('foreL', -1.0); g.y += Math.abs(S(t * 13)) * .15; p.b('head', S(t * 26) * .25); }
    if (act === 'twist') { g.spin = u * TAU * 5; p.b2('arm', 0, 0, 1.55); g.y += kf(u, [0, 0, .2, .8, .8, .8, 1, 0]); p.b2('fore', .15); }
    if (act === 'comet') { p.b2('arm', -3.0); g.pitch += kf(u, [0, 0, .3, -.4, .5, 1.3, 1, .4]); }
    if (act === 'cheer') { p.b2('arm', -2.8 + S(t * 10) * .3, 0, .3); g.y += Math.abs(S(t * 8)) * .3; }
    if (act === 'dizzy') { g.roll += S(t * 4) * .15; p.b2('arm', 0, 0, .5); p.b('head', .2, 0, S(t * 4) * .4); }
  }
};
