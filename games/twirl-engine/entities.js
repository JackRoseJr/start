// Things you break, collect, ride, dodge and bonk.
import * as THREE from 'three';
import { M } from './gfx.js';
import { V, G, clamp, lerp, damp, smooth, TAU, Input, Save } from './core.js';
import { once, tint, mesh, grp, at } from './rig.js';
import { slab } from './world.js';
import { GAME } from './game.js';

const P = () => G.player, SK = () => GAME.skins; // what everything looks like is up to the game
const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const touching = (e, r = .5, h = 1, y0 = 0) => { const p = P(); return flat(e, p.pos) < r + p.hw && p.pos.y < e.y + y0 + h && p.pos.y + p.h > e.y + y0; };
export const inSpin = (e, r = .4, h = 1) => { const p = P(); return p.spinT > 0 && flat(e, p.pos) < 1.35 + r && p.pos.y < e.y + h + .5 && p.pos.y + 1.6 > e.y; };
const near = (e, d = 60) => Math.abs(e.z - P().pos.z) < d && Math.abs(e.x - P().pos.x) < d;
const show = (e, d) => { const v = near(e.p, d ?? 62); e.g.visible = v && !e.gone; return v; };

// ---------- jars ----------
// Which kinds count towards the level's total.
const COUNTS = { spark: 1, bounce: 1, wick: 1, life: 1, mystery: 1, boom: 1 };
export class Jar {
  constructor(p, t = 'spark', stack = 0) { this.t = t; this.p = p.clone(); this.home = p.clone(); this.stack = stack; this.g = SK().jar(t); this.g.position.copy(p); this.g.rotation.y = (p.x * 13 + p.z * 7) % 1; G.scene.add(this.g); this.counts = COUNTS[t] ?? 0; this.sol = G.world.add({ x0: p.x - .47, x1: p.x + .47, y0: p.y, y1: p.y + .97, z0: p.z - .47, z1: p.z + .47, jar: this }); this.hits = 0; this.fuse = -1; this.wob = 0; this.vy = 0; }
  update(dt) {
    if (this.gone || !show(this)) return; const p = P(), g = this.g; if (g.orb) { g.orb.rotation.y += dt * 1.6; g.orb.position.y = Math.sin(G.time * 2 + this.p.x) * .03; } this.wob = damp(this.wob, 0, 7, dt); g.scale.set(1 + this.wob * .3, 1 - this.wob * .5, 1 + this.wob * .3);
    if (this.stack) { let fl = this.home.y - this.stack; for (const e of this.below ?? []) if (!e.gone) fl = Math.max(fl, e.p.y + .98); if (this.p.y > fl + .01) { this.vy -= 30 * dt; this.p.y = Math.max(fl, this.p.y + this.vy * dt); this.sol.y0 = this.p.y; this.sol.y1 = this.p.y + .97; g.position.y = this.p.y; } else this.vy = 0; }
    if (this.fuse > 0) { const a = Math.ceil(this.fuse); this.fuse -= dt * 1.25; if (Math.ceil(this.fuse) < a && this.fuse > 0) G.audio.fx('tick', 3 - a); g.scale.setScalar(1 + .16 * Math.abs(Math.sin(this.fuse * 9))); if (this.fuse <= 0) return this.explode(); }
    if (p.dead) return; const c = this.p, cy = V(c.x, c.y, c.z), hit = inSpin(cy, .35, 1) || (p.slamR > 0 && flat(c, p.pos) < p.slamR && Math.abs(c.y - p.pos.y) < 2);
    if (this.t === 'zap') { if (hit || touching(cy, .5, 1.02)) this.explode(); return; }
    const on = p.ground === this.sol;
    if (this.t === 'stone') return;
    if (this.t === 'spring') { if (on) { p.bounce(19.5); G.audio.fx('bounce'); this.wob = 1; } return; }
    if (this.t === 'boom') { if (hit) return this.explode(); if (on && this.fuse < 0) { this.fuse = 3; p.bounce(9.5); G.audio.fx('tick', 0); } if (p.slideT > 0 && p.wall === this.sol) this.explode(); return; }
    if (hit) return this.break(true);
    if (on) { if (p.slam) return this.break(true); if (this.t === 'bounce' && this.hits < 4) { this.hits++; p.bounce(15); this.wob = 1; G.audio.fx('bounce'); G.game.spark(2, this.p); return; } p.bounce(Input.held.jump ? 14.5 : 10); return this.break(false); }
    if (p.bump === this.sol) { this.break(false); p.vel.y = -2; } if ((p.slideT > 0 || p.blaze > 0) && p.wall === this.sol) this.break(true);
  }
  break(far) {
    if (this.gone) return; this.gone = true; this.sol.off = true; this.g.visible = false; const c = V(this.p.x, this.p.y + .5, this.p.z); G.audio.fx('break'); G.fx.emit({ p: c, n: 16, sp: 6, c: GAME.break, life: .6, size: .16, g: 14, kind: 1, box: .6 }); G.fx.emit({ p: c, n: 8, sp: 2.5, c: GAME.jarColor[this.t], b: 2, life: .8, size: .35, kind: 0 });
    if (this.counts) G.game.jar(this); const t = this.t === 'mystery' ? ['spark', 'spark', 'wick', 'life', 'spark'][Math.floor(Math.random() * 5)] : this.t;
    if (t === 'spark' || t === 'bounce') G.game.spark(t === 'spark' ? 5 : 3, c); else if (t === 'wick') P().addWick(); else if (t === 'life') G.game.life(c); void far;
  }
  explode() {
    if (this.gone) return; this.gone = true; this.sol.off = true; this.g.visible = false; const c = V(this.p.x, this.p.y + .5, this.p.z), z = this.t === 'zap'; boom(c, z ? 0xb45cff : 0xff8a2a); if (this.counts) G.game.jar(this);
    for (const e of G.ents) if (e instanceof Jar && !e.gone && e.t !== 'stone' && e.t !== 'spring' && e.p.distanceTo(this.p) < 2.3) { if (e.t === 'boom' || e.t === 'zap') { if (e.fuse < 0 || e.fuse > .15) setTimeout(() => e.explode(), 110); } else e.break(true); } else if (e.kill && !e.dead && e.p.distanceTo(this.p) < 2.8) e.kill(V(e.p.x - this.p.x, 0, e.p.z - this.p.z));
    if (P().pos.distanceTo(this.p) < 2.1) P().hurt('boom', this.p);
  }
  reset(keep) { if (this.gone && keep) return; this.gone = false; this.sol.off = false; this.g.visible = true; this.hits = 0; this.fuse = -1; this.p.copy(this.home); this.g.position.copy(this.p); this.sol.y0 = this.p.y; this.sol.y1 = this.p.y + .97; this.vy = 0; }
}
export function boom(c, col = 0xff8a2a, s = 1) { G.audio.fx('boom'); G.shake = Math.max(G.shake, .5 * s); G.fx.emit({ p: c, n: 26, sp: 9 * s, c: [col, 0xffe08a], b: 3, life: .5, size: 1.3 * s, drag: 4 }); G.fx.emit({ p: c, n: 16, sp: 5 * s, c: [0x6a5a6a, 0x4a4050], life: 1.1, size: .6, end: 1.7 * s, kind: 2, drag: 3, v: V(0, 2, 0), a: .7 }); G.fx.emit({ p: c, n: 1, sp: 0, c: col, b: 2, life: .35, size: .5, end: 7 * s, kind: 4 }); }

// ---------- loose sparks ----------
export class Sparks {
  constructor(list) { this.l = list.map(p => ({ p, on: true })); this.m = new THREE.InstancedMesh(...SK().spark(), Math.max(1, list.length)); this.m.frustumCulled = false; this.m.count = 0; this.m.castShadow = true; G.scene.add(this.m); this.o = new THREE.Object3D(); this.combo = 0; this.ct = 0; }
  update(dt) {
    const p = P(), c = V(p.pos.x, p.pos.y + .75, p.pos.z), o = this.o, reach = p.ride === 'plane' ? 2 : 1.15; let n = 0; this.ct -= dt; if (this.ct < 0) this.combo = 0;
    for (const s of this.l) { if (!s.on) continue; const d = s.p.distanceTo(c); if (d > 70) continue; if ((p.can.magnet || Save.o.pull) && !p.dead && !p.ride && d < 5) s.p.lerp(c, Math.min(1, dt * (9 - d))); if (!p.dead && d < reach) { s.on = false; G.audio.fx('spark', this.combo = Math.min(7, this.combo + 1)); this.ct = 1; G.game.spark(1, s.p, true); continue; } o.position.copy(s.p); o.position.y += Math.sin(G.time * 2.6 + s.p.x + s.p.z) * .07; o.rotation.y = G.time * 2.8 + s.p.z; o.updateMatrix(); this.m.setMatrixAt(n++, o.matrix); }
    this.m.count = n; this.m.instanceMatrix.needsUpdate = true;
  }
  reset() { }
}

// ---------- platforms ----------
export class Plat {
  /** o: w,d,h, kind: move|crumble|lily|gear|swing, to:Vector3 offset, T period, ph phase */
  constructor(p, o = {}) {
    this.o = o; this.home = p.clone(); this.p = p.clone(); const w = o.w ?? 2.4, d = o.d ?? 2.4, h = o.h ?? .55, th = G.level.th, T = th.block; let g;
    if (o.kind === 'lily' || o.kind === 'gear') g = SK().plat[o.kind](w);
    else { const k = `pl${w},${d},${h},${th.block.a}`; g = grp(mesh(once(k, () => slab(w, h, d, { side: T.side, side2: T.side2, taper: .12, rough: .05, seg: .5, paint: q => q.set(T.a) }).translate(0, -h / 2, 0)), M.terrain(T.mat[0], T.mat[1], T.mo))); if (o.kind === 'move' && th.block.mo?.metal) g.add(at(mesh(new THREE.CylinderGeometry(.35, .1, .5, 14), M.glow(0x7fd8ff, 1.6), false), 0, -h - .2, 0)); }
    this.g = g; g.position.copy(p); G.scene.add(g); const hw = o.kind === 'lily' || o.kind === 'gear' ? w * .46 : w / 2, hd = o.kind === 'lily' || o.kind === 'gear' ? w * .46 : d / 2; this.hw = hw; this.hd = hd; this.h = h; this.sol = G.world.addDyn({ y0: 0, y1: 0, x0: 0, x1: 0, z0: 0, z1: 0, ice: o.ice }); this.t = o.ph ? o.ph * (o.T ?? 4) : 0; this.sync(true);
  }
  sync(z) { const s = this.sol, p = this.p; if (!z) { s.dx = p.x - (s.x0 + this.hw); s.dy = p.y - s.y1; s.dz = p.z - (s.z0 + this.hd); } s.x0 = p.x - this.hw; s.x1 = p.x + this.hw; s.z0 = p.z - this.hd; s.z1 = p.z + this.hd; s.y1 = p.y; s.y0 = p.y - this.h; this.g.position.copy(p); }
  update(dt) {
    const o = this.o, on = P().ground === this.sol; this.t += dt; if (o.kind === 'wheel') { const a = this.t / o.T * TAU; this.p.copy(this.home).addScaledVector(o.axis, Math.cos(a) * o.R); this.p.y += Math.sin(a) * o.R; } if (o.kind === 'carousel') { const a = this.t / o.T * TAU; this.p.copy(this.home).addScaledVector(o.axis, Math.cos(a) * o.R).addScaledVector(o.side, Math.sin(a) * o.R); } if (o.kind === 'move' || (o.kind === 'gear' && o.to)) { const k = .5 - .5 * Math.cos(this.t / (o.T ?? 4) * TAU); this.p.copy(this.home).addScaledVector(o.to, k); }
    if (o.kind === 'gear') this.g.rotation.y += dt * .8; if (o.kind === 'lily') { this.sink = damp(this.sink ?? 0, on ? .5 : 0, on ? 1.6 : 4, dt); this.p.y = this.home.y - this.sink + Math.sin(G.time * 1.5 + this.home.z) * .05; if (on && !this.was) { G.audio.fx('splash'); G.fx.emit({ p: this.p, n: 10, sp: 3, c: 0xd8fbff, life: .6, size: .2, g: 8, v: V(0, 3, 0), box: 2 }); } }
    if (o.kind === 'crumble') { if (this.st === 2) { this.vy -= 26 * dt; this.p.y += this.vy * dt; this.rt -= dt; this.g.rotation.z += dt * .6; if (this.rt < 0 && !on) { this.st = 0; this.p.copy(this.home); this.g.rotation.set(0, 0, 0); this.sol.off = false; } } else if (this.st === 1) { this.rt -= dt; this.g.rotation.z = Math.sin(G.time * 60) * .03; if (this.rt < 0) { this.st = 2; this.vy = 0; this.rt = 3.2; this.sol.off = true; G.audio.fx('crush'); } } else if (on) { this.st = 1; this.rt = o.hold ?? .55; G.fx.emit({ p: this.p, n: 8, sp: 2, c: 0xcbb68a, life: .6, size: .3, kind: 2, g: 5, box: 2 }); G.audio.fx('bonk'); } }
    this.was = on; this.sync(); this.g.visible = near(this.p, 66);
  }
  reset() { this.st = 0; this.sol.off = false; this.p.copy(this.home); this.g.rotation.set(0, 0, 0); this.sync(true); this.sol.dx = this.sol.dy = this.sol.dz = 0; }
}

/** The hub and spokes behind a ring of 'wheel' platforms. */
export class Spokes {
  constructor(p, o) { this.o = o; this.p = p; this.g = SK().wheel(o.R, o.n); this.g.position.copy(p); this.g.rotation.y = Math.atan2(-o.axis.z, o.axis.x); G.scene.add(this.g); this.t = 0; }
  update(dt) { this.t += dt; this.g.children[0].rotation.z = this.t / this.o.T * TAU; this.g.visible = near(this.p, 66); }
  reset() { }
}
/** The pole and canopy in the middle of a ring of 'carousel' platforms. */
export class Pole { constructor(p, o) { this.o = o; this.p = p; this.t = 0; this.g = SK().carousel(o.R, o.n); this.g.position.copy(p); G.scene.add(this.g); } update(dt) { this.t += dt; this.g.rotation.y = -this.t / this.o.T * TAU; this.g.visible = near(this.p, 66); } reset() { } }
/** Climb in and it fires you to a landing spot. to: where you come down, hi: extra height of the arc. */
export class Cannon {
  constructor(p, to, o = {}) { this.p = p.clone(); this.to = to.clone(); this.hi = o.hi ?? 7; this.m = SK().cannon(); this.g = this.m.g; this.g.position.copy(p); this.g.rotation.y = Math.atan2(to.x - p.x, to.z - p.z); G.scene.add(this.g); this.T = o.T ?? Math.max(1, p.distanceTo(to) / 19); this.k = 0; }
  update(dt) {
    if (!near(this.p, 80)) { this.g.visible = false; return; } this.g.visible = true; const p = P(); this.m.aim(this.k = damp(this.k, this.on ? 1 : 0, 8, dt), G.time); this.cd = (this.cd ?? 0) - dt;
    if (this.on || p.dead || p.carry || this.cd > 0 || flat(this.p, p.pos) > .95 || p.pos.y < this.p.y - .6 || p.pos.y > this.p.y + 3) return;
    this.on = true; let t = 0; const a = V(this.p.x, this.p.y + 1.1, this.p.z), b = this.to, T = this.T; G.audio.fx('tick', 1); p.slideT = 0; p.slam = 0;
    p.carry = d => {
      t += d; if (t < .6) { p.pos.lerp(V(a.x, a.y - .5, a.z), .3); p.vel.set(0, 0, 0); p.m.tilt.scale.setScalar(.75); return; }
      if (!this.shot) { this.shot = true; p.m.tilt.scale.setScalar(1); G.audio.fx('boom'); G.shake = .8; G.fx.emit({ p: a, n: 30, sp: 9, c: [0xffd06a, 0xff8420, 0xffffff], b: 2, life: .7, size: .7, end: 1.4, kind: 2, a: .8 }); }
      const k = clamp((t - .6) / T); p.flipT = .42 * (1 - (k * 4) % 1); p.vel.set((b.x - a.x) / T, 1, (b.z - a.z) / T); p.pos.lerpVectors(a, b, k); p.pos.y += Math.sin(k * Math.PI) * this.hi; if (Math.random() < .7) G.fx.emit({ p: p.pos, n: 1, sp: .6, c: 0xffd06a, b: 2, life: .6, size: .4 });
      if (k >= 1) { p.carry = null; p.flipT = 0; p.jumps = 1; p.vel.multiplyScalar(.35); p.vel.y = -2; this.on = this.shot = false; this.cd = 1.5; }
    };
  }
  reset() { this.on = this.shot = false; this.cd = 0; P()?.m.tilt.scale.setScalar(1); }
}
/** A column of rising air. Stay in it to be carried up; it never hurts. o: h height, r radius, v lift speed */
export class Gust {
  constructor(p, o = {}) { this.p = p.clone(); this.h = o.h ?? 6; this.r = o.r ?? 1.5; this.v = o.v ?? 9; this.c = o.c ?? 0x9affe0; this.m = SK().gust?.(this.r); if (this.m) { this.m.position.copy(p); G.scene.add(this.m); } this.e = 0; }
  update(dt) {
    if (!near(this.p, 50)) return; if (this.m) { this.m.visible = true; this.m.rotation.y += dt * 1.4; } this.e -= dt; if (this.e < 0) { this.e = .06; const a = Math.random() * TAU, q = this.r * Math.sqrt(Math.random()); G.fx.emit({ p: V(this.p.x + Math.cos(a) * q, this.p.y + Math.random() * this.h * .5, this.p.z + Math.sin(a) * q), n: 1, sp: .4, c: this.c, b: 1.7, life: 1.1, size: .34, end: .1, drag: .2, v: V(0, this.h * .8, 0), box: 0, kind: 0 }); }
    const p = P(), y = p.pos.y - this.p.y; if (p.dead || p.grounded || p.slam || p.ride || flat(this.p, p.pos) > this.r + .25 || y < -1 || y > this.h) { this.in = false; return; }
    if (!this.in) { this.in = true; G.audio.fx('glide'); } const top = clamp((this.h - y) / 1.6); p.vel.y = damp(p.vel.y, this.v * top + .5, 9, dt); p.jumps = Math.min(p.jumps, 1); p.airT = Math.min(p.airT, .4);
  }
  reset() { this.in = false; }
}

// ---------- enemies ----------
export class Foe {
  /** o: a,b patrol endpoints; sp speed */
  constructor(k, p, o = {}) { this.k = k; this.o = o; this.m = GAME.foes[k](); this.ai = this.m.still ? 'lunge' : this.m.fly ? 'fly' : this.m.slides ? 'slide' : 'walk'; this.g = this.m.g; this.p = p.clone(); this.home = p.clone(); this.t = Math.random() * 9; this.dir = 1; this.dead = false; this.v = V(); G.scene.add(this.g); this.a = o.a ?? p; this.b = o.b ?? p; this.len = this.a.distanceTo(this.b); this.u = this.len ? this.a.distanceTo(p) / this.len : 0; this.yaw = 0; this.atk = 0; this.cd = 1; }
  update(dt) {
    const p = P(), g = this.g; if (!show(this)) return; if (!this.dead) dt *= Save.o.foes / 100; this.t += dt;
    if (this.dead) { this.v.y -= 30 * dt; this.p.addScaledVector(this.v, dt); g.position.copy(this.p); g.rotation.x += dt * 12; g.rotation.z += dt * 7; this.life -= dt; if (this.life < 0) { this.gone = true; g.visible = false; G.fx.emit({ p: this.p, n: 8, sp: 3, c: 0xffffff, life: .5, size: .5, kind: 2 }); } return; }
    let mv = 1; const d = flat(this.p, p.pos), dy = p.pos.y - this.p.y;
    if (this.ai === 'lunge') { this.cd -= dt; if (this.atk > 0) { this.atk -= dt * 1.5; if (this.atk <= 0) this.cd = 1.1; } else if (d < 3.1 && this.cd < 0 && Math.abs(dy) < 2.5) { this.atk = 1; G.audio.fx('bonk'); } const want = Math.atan2(p.pos.x - this.p.x, p.pos.z - this.p.z); if (this.atk <= .0 && d < 14) this.yaw = want; const k = this.atk > 0 ? smooth(1, .78, this.atk) * smooth(0, .35, this.atk) : 0; this.m.anim(this.t, 0, k); this.reach = k; g.rotation.y = this.yaw; if (k > .6) { const hd = V(this.p.x + Math.sin(this.yaw) * 1.4, this.p.y, this.p.z + Math.cos(this.yaw) * 1.4); if (touching(hd, .42, 1.2) && p.spinT <= 0 && !(p.vel.y < 0 && p.pos.y > this.p.y + .8)) p.hurt('bite', this.p); } }
    else if (this.ai === 'fly') { const c = this.home, r = this.o.r ?? 1.6; if (this.o.a) this.patrol(dt, this.o.sp ?? 2.2); else { this.p.x = c.x + Math.sin(this.t * 1.3) * r; this.p.z = c.z + Math.cos(this.t * .9) * r * .3; } this.p.y = c.y + Math.sin(this.t * 2) * (this.o.bob ?? .35); this.yaw = damp(this.yaw, Math.atan2(p.pos.x - this.p.x, p.pos.z - this.p.z), 3, dt); this.m.anim(this.t); }
    else if (this.ai === 'slide') { if (this.atk > 0) { this.atk -= dt; mv = 2; this.patrol(dt, 8.5); if (Math.random() < .5) G.fx.emit({ p: this.p, n: 1, sp: 1, c: 0xffffff, life: .5, size: .35, kind: 2 }); } else { this.patrol(dt, 1.6); this.cd -= dt; if (d < 9 && this.cd < 0) { this.atk = 1.4; this.cd = 2.8; G.audio.fx('slide'); } } this.m.anim(this.t, mv); }
    else { if (this.len) this.patrol(dt, this.o.sp ?? 2.1); this.m.anim(this.t, 1); }
    g.position.copy(this.p); if (this.ai !== 'lunge' && this.ai !== 'fly' && this.len) this.yaw = dampA(this.yaw, Math.atan2((this.b.x - this.a.x) * this.dir, (this.b.z - this.a.z) * this.dir), 9, dt); else if (!this.len && this.ai !== 'lunge') this.yaw = Math.atan2(p.pos.x - this.p.x, p.pos.z - this.p.z); g.rotation.set(0, this.yaw, 0);
    if (p.dead) return; const h = this.m.h, r = .46; if (p.slamR > 0 && d < p.slamR + .3 && Math.abs(dy) < 1.5) return this.kill(V(this.p.x - p.pos.x, 0, this.p.z - p.pos.z));
    if (inSpin(this.p, r, h)) { if (this.m.saw) { if (p.knock <= 0) { p.push(this.p, 9); G.audio.fx('bonk'); G.fx.emit({ p: V(this.p.x, this.p.y + .5, this.p.z), n: 12, sp: 5, c: 0xffe08a, b: 3, life: .3, size: .15 }); } return; } return this.kill(V(this.p.x - p.pos.x, 0, this.p.z - p.pos.z), 1); }
    if (touching(this.p, r, h)) { if (p.blaze > 0) return this.kill(V(this.p.x - p.pos.x, 0, this.p.z - p.pos.z), 1); if (p.slideT > 0 && !this.m.saw) return this.kill(V(p.vel.x, 0, p.vel.z), 1); if (p.vel.y < -.5 && p.pos.y > this.p.y + h * .42) { if (this.m.spiky && !p.slam) return p.hurt('spike', this.p); p.bounce(Input.held.jump ? 14.5 : 10.5); return this.kill(V(0, 0, 0)); } p.hurt('foe', this.p); }
  }
  patrol(dt, sp) { if (!this.len) return; this.u += this.dir * sp * dt / this.len; if (this.u > 1) { this.u = 1; this.dir = -1; } if (this.u < 0) { this.u = 0; this.dir = 1; } const y = this.p.y; this.p.lerpVectors(this.a, this.b, this.u); if (this.ai === 'fly') this.p.y = y; }
  kill(d, far) { if (this.dead) return; this.dead = true; this.life = far ? .9 : .35; d.y = 0; d.normalize(); this.v.set(d.x * 17, far ? 9 : 4, d.z * 17); G.audio.fx('kill'); const c = V(this.p.x, this.p.y + .6, this.p.z); G.fx.emit({ p: c, n: 14, sp: 6, c: [0xffe9a0, 0xffffff], b: 1.6, life: .4, size: .5, kind: 1 }); if (!far) { this.g.scale.y = .3; } G.game.foe?.(this); }
  reset() { this.dead = this.gone = false; this.g.visible = true; this.g.scale.set(1, 1, 1); this.p.copy(this.home); this.u = this.len ? this.a.distanceTo(this.home) / this.len : 0; this.atk = 0; }
}
const dampA = (a, b, k, dt) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a + d * (1 - Math.exp(-k * dt)); };

// ---------- hazards ----------
export class Hazard {
  /** kinds: swing, spikes, press, icicle, beam, vent, roll, ball */
  constructor(k, p, o = {}) {
    this.k = k; this.o = o; this.p = p.clone(); this.home = p.clone(); this.t = (o.ph ?? 0) * (o.T ?? 3); this.dir = o.dir ?? V(1, 0, 0); let g; const th = G.level.th;
    if (k === 'swing') { const L = this.L = o.L ?? 5.2, hd = SK().haz.swing(th); hd.position.y = -L; const rp = mesh(tint(new THREE.CylinderGeometry(.05, .05, L, 8).translate(0, -L / 2, 0), 0x5a4230), M.toy()); this.arm = grp(rp, hd); g = grp(this.arm); g.position.y = L + (o.lift ?? .95); if (this.dir.x === 0) g.rotation.y = Math.PI / 2; this.hd = hd; const w = grp(g); w.position.copy(p); g = w; }
    else if (k === 'spikes') { const [s, b] = SK().haz.spikes(th); this.s = s; g = grp(s, b); }
    else if (k === 'press') { const w = o.w ?? 2.4, H = 2.6; this.b = SK().haz.press(w, H, th); g = grp(this.b); this.sol = G.world.addDyn({ x0: p.x - w / 2, x1: p.x + w / 2, z0: p.z - 1.2, z1: p.z + 1.2, y0: 0, y1: 0 }); this.H = H; }
    else if (k === 'icicle') { this.b = SK().haz.icicle(th); g = grp(this.b); this.sh = mesh(once('icsh', () => new THREE.CircleGeometry(.7, 20).rotateX(-Math.PI / 2)), new THREE.MeshBasicMaterial({ color: 0x1a2f66, transparent: true, opacity: 0, depthWrite: false }), false); this.sh.position.y = .05; g.add(this.sh); }
    else if (k === 'beam') { const L = this.L = o.L ?? 6; this.b = mesh(new THREE.CylinderGeometry(.13, .13, L, 10).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(SK().haz.beamColor ?? 0xff5a3a).multiplyScalar(3), transparent: true }), false); g = grp(this.b); for (const s of [-1, 1]) g.add(at(SK().haz.beamPost(th), s * L / 2, -.75, 0)); if (this.dir.x === 0) g.rotation.y = Math.PI / 2; }
    else if (k === 'vent') { g = grp(SK().haz.vent(th)); }
    else if (k === 'roll') { const r = this.r = o.r ?? .95; this.b = SK().haz.roll(r, th); this.b.position.y = r; g = grp(this.b); if (this.dir.z === 0) g.rotation.y = Math.PI / 2; this.len = o.len ?? 26; }
    this.g = g; if (k !== 'swing') g.position.copy(p); this.w = g; G.scene.add(g);
  }
  update(dt) {
    const pl = P(), o = this.o, T = o.T ?? 3; if (!show(this, 60)) { if (this.sol) this.sol.off = true; return; } dt *= Save.o.traps / 100; this.t += dt; const u = (this.t / T) % 1, k = this.k;
    if (k === 'swing') { const a = Math.sin(this.t / T * TAU) * (o.amp ?? .95); this.arm.rotation.z = a; const x = Math.sin(a) * this.L, y = this.L + (o.lift ?? .95) - Math.cos(a) * this.L, c = V(this.p.x + this.dir.x * x, this.p.y + y, this.p.z + Math.abs(this.dir.z) * -x); if (this.dir.x === 0) c.z = this.p.z - x; if (Math.abs(a) < .1 && !this.wh) { this.wh = 1; if (flat(this.p, pl.pos) < 14) G.audio.fx('slide'); } if (Math.abs(a) > .4) this.wh = 0; if (Math.hypot(c.x - pl.pos.x, c.z - pl.pos.z) < 1.0 + pl.hw * .5 && pl.pos.y < c.y + .7 && pl.pos.y + pl.h > c.y - .7) pl.hurt('squash', c); }
    else if (k === 'spikes') { const up = o.on ? 1 : u < .5 ? smooth(.0, .05, u) : 1 - smooth(.5, .6, u); const warn = !o.on && u > .88 ? .14 : 0; this.s.position.y = lerp(-1.02, .02, Math.max(up, warn)); if (up > .5 && u < .1 && !this.sn) { this.sn = 1; if (flat(this.p, pl.pos) < 12) G.audio.fx('bonk'); } if (up < .3) this.sn = 0; if (up > .6 && Math.abs(pl.pos.x - this.p.x) < .95 && Math.abs(pl.pos.z - this.p.z) < .95 && pl.pos.y < this.p.y + .8 && pl.pos.y > this.p.y - .5) pl.hurt('spike', this.p); }
    else if (k === 'press') { const hi = o.hi ?? 3.6; let y; if (u < .45) y = hi + (u > .33 ? Math.sin(this.t * 60) * .04 : 0); else if (u < .53) y = hi * (1 - ((u - .45) / .08) ** 2); else if (u < .7) y = 0; else y = hi * smooth(.7, 1, u); if (u >= .53 && !this.hitd) { this.hitd = 1; const d = flat(this.p, pl.pos); if (d < 16) { G.audio.fx('crush'); G.shake = Math.max(G.shake, .22 * (1 - d / 16)); G.fx.emit({ p: this.p, n: 14, sp: 5, flat: 1, c: 0xcfc0d8, life: .6, size: .5, end: 1, kind: 2, box: 2, a: .5 }); } } if (u < .4) this.hitd = 0; const s = this.sol; s.off = false; s.dy = 0; s.y0 = this.p.y + y; s.y1 = s.y0 + this.H + 8; this.b.position.y = y; const w2 = (o.w ?? 2.4) / 2; if (u > .44 && u < .56 && Math.abs(pl.pos.x - this.p.x) < w2 + .1 && Math.abs(pl.pos.z - this.p.z) < 1.3 && pl.pos.y + pl.h > s.y0 && pl.pos.y < s.y0 + 1) pl.die('squash'); }
    else if (k === 'icicle') { if (!this.st) { this.b.position.y = o.hi ?? 6; const r = V(pl.pos.x + pl.vel.x * .45, 0, pl.pos.z + pl.vel.z * .45); if (flat(this.p, r) < 2.1 && pl.pos.y > this.p.y - 1) { this.st = 1; this.vt = .42; G.audio.fx('tick', 2); } this.sh.material.opacity = 0; } else if (this.st === 1) { this.vt -= dt; this.b.position.x = Math.sin(G.time * 70) * .05; this.sh.material.opacity = .5; if (this.vt < 0) { this.st = 2; this.vy = 0; } } else if (this.st === 2) { this.vy -= 45 * dt; this.b.position.y += this.vy * dt; if (touching(V(this.p.x, this.p.y + this.b.position.y, this.p.z), .4, 2)) pl.hurt('spike', this.p); if (this.b.position.y < 0) { this.st = 3; this.vt = 3; this.b.visible = false; this.sh.material.opacity = 0; G.audio.fx('break'); G.fx.emit({ p: V(this.p.x, this.p.y + .3, this.p.z), n: 18, sp: 6, c: SK().haz.icicleColor ?? [0xcdf1ff, 0xffffff], life: .5, size: .3, g: 14, kind: 1 }); } } else { this.vt -= dt; if (this.vt < 0) { this.st = 0; this.b.visible = true; } } }
    else if (k === 'beam') { const on = o.on || u < (o.duty ?? .5), w = !on && u > .88; this.b.material.opacity = on ? .95 : w ? .25 : 0; this.b.scale.y = this.b.scale.z = on ? 1 + Math.sin(G.time * 50) * .15 : .3; if (on && !this.sn && flat(this.p, pl.pos) < 13) G.audio.fx('zap'); this.sn = on; if (on) { const ax = Math.abs(this.dir.x) > .5, al = ax ? pl.pos.x - this.p.x : pl.pos.z - this.p.z, ac = ax ? pl.pos.z - this.p.z : pl.pos.x - this.p.x; if (Math.abs(al) < this.L / 2 && Math.abs(ac) < .13 + pl.hw * .8 && pl.pos.y < this.p.y + .1 && pl.pos.y + pl.h > this.p.y - .1) pl.hurt('zap', this.p); } }
    else if (k === 'vent') { const on = u < .42, w = u > .82; if (on || (w && Math.random() < .3)) G.fx.emit({ p: V(this.p.x, this.p.y + .2, this.p.z), n: on ? 3 : 1, sp: .8, ...(G.level.th.fire ?? { c: [0xff9a3a, 0xffd27a], b: 2, kind: 0 }), life: on ? .5 : .3, size: .6, end: 1.2, v: V(0, on ? 10 : 2.5, 0), a: .6, box: .5, drag: 1 }); if (on && !this.sn && flat(this.p, pl.pos) < 13) G.audio.fx('glide'); this.sn = on; if (on && u > .03 && flat(this.p, pl.pos) < .85 && pl.pos.y < this.p.y + 3.8 && pl.pos.y > this.p.y - 1) pl.hurt('zap', this.p); }
    else if (k === 'roll') { const s = (this.t * (o.sp ?? 6)) % this.len, h = Math.abs(Math.sin(s * .5)) * (o.hop ?? 0); this.g.position.copy(this.home).addScaledVector(this.dir, s); this.g.position.y += h; this.p.copy(this.g.position); this.b.rotation.x += dt * (o.sp ?? 6) / this.r * (this.dir.z > 0 || this.dir.x > 0 ? 1 : -1); const f = smooth(0, 1.5, s) * smooth(this.len, this.len - 1.5, s); this.g.scale.setScalar(Math.max(.01, f)); const snowy = this.b.userData.round, ac = this.dir.z ? pl.pos.x - this.p.x : pl.pos.z - this.p.z, al = this.dir.z ? pl.pos.z - this.p.z : pl.pos.x - this.p.x; if (f > .8 && Math.abs(ac) < (snowy ? this.r * .85 : 1.9) + .2 && Math.abs(al) < this.r * .72 + .2 && pl.pos.y < this.p.y + this.r * 1.7 && pl.pos.y > this.p.y - 1) pl.hurt('squash', this.p); }
  }
  reset() { this.st = 0; if (this.b) this.b.visible = true; if (this.sol) this.sol.off = false; }
}

// ---------- the big rolling thing in chase levels ----------
export class Chaser {
  constructor(b, o = {}) { this.b = b; this.o = o; const r = this.r = o.r ?? 2.7; this.m = SK().chaser(r, o); this.g = grp(this.m); G.scene.add(this.g); this.p = V(); this.s0 = o.s ?? -9; this.reset(); }
  update(dt) {
    const pl = P(), b = this.b; if (!this.go) { if (pl.s > (this.o.trig ?? 4)) { this.go = true; G.audio.fx('boom'); G.shake = .6; } } else if (!pl.dead && this.s < b.length - (this.o.stop ?? 12)) { const d = pl.s - this.s; this.v = damp(this.v, clamp(6.4 + (d - 8) * .46, 4, 11.5) * Save.o.chase / 100, 2.5, dt); this.s += this.v * dt; } else { this.v = damp(this.v, 0, 3, dt); if (!pl.dead && !this.done && this.s >= b.length - (this.o.stop ?? 12)) { this.done = true; boom(this.p.clone(), 0xffffff, 1.6); this.g.visible = false; } }
    const s = Math.max(0, this.s), q = b.point(s), g = b.seg(s); this.p.set(q.x, q.y + this.r + Math.abs(Math.sin(this.s * .7)) * .25, q.z); if (this.s < 0) this.p.addScaledVector(g.dir, this.s); this.g.position.copy(this.p); this.m.rotateOnWorldAxis(V(g.dir.z, 0, -g.dir.x), this.v * dt / this.r); if (this.done) { G.audio.rumble(0); return; }
    const d = this.p.distanceTo(pl.pos); G.audio.rumble(this.go ? clamp(1 - d / 26) * clamp(this.v / 6) : 0); if (this.go && this.v > 1) { G.shake = Math.max(G.shake, clamp(1 - d / 22) * .16); G.fx.emit({ p: V(this.p.x, this.p.y - this.r, this.p.z), n: 2, sp: 4, flat: 1, c: this.o.dust ?? 0xd8c39a, life: .8, size: .7, end: 1.6, kind: 2, box: 4, a: .6 }); }
    if (!pl.dead && this.go && Math.hypot(this.p.x - pl.pos.x, this.p.z - pl.pos.z) < this.r * .82 + .2 && pl.pos.y < this.p.y + this.r) pl.die('squash');
  }
  rescued(s) { if (this.go && !this.done) { this.s = Math.min(this.s, s - 14); this.v = 0; } }
  reset() { this.s = P()?.cp ? P().cp.s - 14 : this.s0; this.go = !!P()?.cp; this.v = 0; this.done = false; this.g.visible = true; }
}

// ---------- mailbox checkpoint ----------
export class Mailbox {
  constructor(p, s) { this.p = p.clone(); this.s = s; this.m = SK().checkpoint(); this.g = this.m.g; this.g.position.copy(p); G.scene.add(this.g); this.on = false; this.sol = G.world.add({ x0: p.x - .5, x1: p.x + .5, z0: p.z - .42, z1: p.z + .42, y0: p.y, y1: p.y + 2.1 }); }
  update(dt) { if (!near(this.p)) return; this.m.update(dt, this.on); this.g.scale.y = damp(this.g.scale.y, 1, 10, dt); if (!this.on && !P().dead && Math.abs(P().s - this.s) < 2.4 && P().pos.distanceTo(this.p) < 6) { this.on = true; this.g.scale.y = 1.35; P().cp = { p: this.spawn ?? P().pos.clone(), s: this.s }; P().used = false; G.audio.fx('check'); G.fx.emit({ p: V(this.p.x, this.p.y + 1.8, this.p.z), n: 12, sp: 6, c: GAME.puffColor ?? 0xfff6e0, life: 1.3, size: .27, end: .2, g: 5, kind: GAME.puff, v: V(0, 5, 0) }); G.game.checkpoint(this); } }
  /** Already lit: used when a level is picked up again part-way. */
  light() { this.on = true; }
  reset() { }
}

// ---------- sunshard goal ----------
export class Shard {
  constructor(p, o = {}) { this.p = p.clone(); const v = SK().goal(); this.m = v.m; this.ring = v.ring; this.h = 1.75; this.m.position.y = this.ring.position.y = this.h; this.g = grp(v.m, v.base, v.ring); this.g.position.copy(p); G.scene.add(this.g); if (!o.free) G.world.add({ x0: p.x - .55, x1: p.x + .55, z0: p.z - .55, z1: p.z + .55, y0: p.y, y1: p.y + .9 }); }
  update(dt) { if (this.got) { this.m.position.y += dt * 1.2; this.m.rotation.y += dt * 9; return; } this.m.rotation.y += dt * 1.6; this.m.position.y = this.h + Math.sin(G.time * 2) * .1; this.ring.rotation.set(Math.PI / 2 + Math.sin(G.time) * .4, G.time, 0); if (Math.random() < .3) G.fx.emit({ p: V(this.p.x, this.p.y + 1.75, this.p.z), n: 1, sp: 1.5, c: GAME.gold, b: 2, life: 1, size: .2, kind: 1, box: 1 }); const p = P(); if (!p.dead && flat(this.p, p.pos) < 1.9 && Math.abs(p.pos.y - this.p.y) < 3) { this.got = true; G.audio.fx('shard'); G.flash = .5; G.fx.emit({ p: V(this.p.x, this.p.y + 1.7, this.p.z), n: 50, sp: 9, c: [GAME.gold, 0xffffff], b: 2.5, life: 1.1, size: .5, kind: 1 }); G.game.win(); } }
  reset() { }
}
/** Extra prize that appears when every jar is broken. */
export class Prism { constructor(p) { this.p = p.clone(); this.m = SK().prize(); this.g = grp(this.m); this.g.position.copy(p); this.g.position.y += 1; this.g.visible = false; G.scene.add(this.g); } update(dt) { if (this.gone) return; const on = G.game.allJars(); this.g.visible = on; if (!on) return; this.m.rotation.x += dt; this.m.rotation.y += dt * 1.7; if (P().pos.distanceTo(this.p) < 1.9 && !P().dead) { this.gone = true; this.g.visible = false; G.game.gotPrism(this.p); } } reset() { } }

// ---------- flight pieces ----------
export class Ring { constructor(p) { this.p = p.clone(); this.m = SK().ring(); this.g = grp(this.m); this.g.position.copy(p); G.scene.add(this.g); } update(dt) { if (!show(this, 110)) return; this.m.rotation.z += dt; const q = P(); if (!this.gone && !q.dead && Math.abs(q.pos.z - this.p.z) < .6 && Math.hypot(q.pos.x - this.p.x, q.pos.y + .6 - this.p.y) < 2.2) { this.gone = true; q.boost = 1; G.audio.fx('check'); G.game.spark(3, this.p); G.game.ring(); G.fx.emit({ p: this.p, n: 26, sp: 9, c: GAME.gold, b: 2, life: .6, size: .4, kind: 1 }); } } reset() { this.gone = false; } }
export class Letter { constructor(p, v, o = {}) { this.p = p.clone(); this.v = v.clone(); this.t = o.life ?? 1.3; this.g = SK().shot(); G.scene.add(this.g); this.temp = true; } update(dt) { this.t -= dt; this.p.addScaledVector(this.v, dt); this.g.position.copy(this.p); this.g.rotation.y += dt * 18; if (Math.random() < .5) G.fx.emit({ p: this.p, sp: .3, c: 0xffe9a0, b: 1.5, life: .3, size: .2 }); for (const e of G.ents) { if (e.dead || e.gone || !e.shot) continue; if (e.shotAt().distanceTo(this.p) < e.shotR) { e.shot(this); this.t = 0; } } if (this.t <= 0) this.rm = true; } }
/** Flying target or obstacle for the air level. kinds: moth, balloon, rock, gate */
export class Air {
  constructor(k, p, o = {}) { this.k = k; this.o = o; this.p = p.clone(); this.home = p.clone(); this.t = Math.random() * 9; if (k === 'moth') { this.f = GAME.foes[(G.level.th.adds ?? GAME.adds).flyer](); this.f.g.scale.setScalar(1.7); this.g = grp(this.f.g); this.f.g.position.y = -1; this.shotR = 1.5; } else if (k === 'balloon') { this.g = SK().air.bomb(); this.shotR = 1.7; } else if (k === 'rock') { const s = o.s ?? 2.4; this.g = SK().air.rock(s); this.r = s * .75; } else { this.g = SK().air.gate(); } this.g.position.copy(p); G.scene.add(this.g); if (this.shotR) this.shot = () => this.burst(); }
  shotAt() { return this.p; }
  burst() { this.gone = true; this.g.visible = false; if (this.k === 'balloon') { boom(this.p); for (const e of G.ents) if (e !== this && e.k === 'moth' && !e.gone && e.p.distanceTo(this.p) < 6) e.burst(); } else { G.audio.fx('kill'); G.fx.emit({ p: this.p, n: 18, sp: 7, c: GAME.flyerColor ?? [0xc9a2e0, 0xffe9a0], b: 1.5, life: .6, size: .6, kind: 1 }); } G.game.spark(3, this.p); }
  update(dt) { if (this.gone) return; const z = this.p.z - P().pos.z; this.g.visible = z < 12 && z > -120; if (!this.g.visible) return; this.t += dt; const p = P(), c = V(p.pos.x, p.pos.y + .6, p.pos.z), o = this.o; if (this.k === 'moth') { this.p.x = this.home.x + Math.sin(this.t * 1.5) * (o.r ?? 2); this.p.y = this.home.y + Math.cos(this.t * 1.1) * 1; this.f.anim(this.t); } else if (this.k === 'balloon') this.p.y = this.home.y + Math.sin(this.t) * .8; else if (this.k === 'rock') { this.g.rotation.y += dt * .2; } else this.g.rotation.z += dt * (o.sp ?? .7); this.g.position.copy(this.p); if (p.dead) return; if (this.k === 'gate') { if (Math.abs(z) < 1) { const dx = c.x - this.p.x, dy = c.y - this.p.y, a = -this.g.rotation.z, x = dx * Math.cos(a) - dy * Math.sin(a), y = dx * Math.sin(a) + dy * Math.cos(a), r = Math.hypot(dx, dy); if (Math.min(Math.abs(x), Math.abs(y)) < 1.05 || r > 8) p.hurt('boom', this.p); } } else if (this.p.distanceTo(c) < (this.r ?? (this.k === 'moth' ? 1.1 : 1.5)) + .5) { if (this.shotR && p.spinT > 0) return this.burst(); p.hurt('boom', this.p); if (this.shotR) this.burst(); } }
  reset() { this.gone = false; this.g.visible = true; }
}
