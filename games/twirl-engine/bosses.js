// Three kinds of boss fight, and the round arenas they happen in.
import * as THREE from 'three';
import { M } from './gfx.js';
import { V, G, clamp, damp, lerp, smooth, TAU } from './core.js';
import { Builder, slab, CAM } from './world.js';
import { GAME } from './game.js';
import { Foe, Hazard, Jar, Sparks, inSpin, touching } from './entities.js';
import { mesh, grp, at } from './rig.js';

const P = () => G.player, flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
/** Round island: rounded slab geometry plus strip collision. */
export function disc(b, x, y, z, r, h, T, o = {}) {
  const g2 = slab(r * 2, h, r * 2, { x, y: y - h / 2, z, seg: r / 14, side: T.side, side2: T.side2, lip: T.lip, taper: o.taper ?? .35, rough: o.rough ?? .8, paint: (q, X, Z, lx, lz) => { q.set(T.a).lerp(new THREE.Color(T.b), noise01(X, Z)); const d = Math.max(Math.abs(lx), Math.abs(lz)) / r; if (T.path && o.ring) { q.lerp(new THREE.Color(T.path), smooth(.06, .02, Math.abs(d - o.ring)) * .9 + smooth(.2, .14, d) * .8); } } }), p = g2.attributes.position;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) / r, v = p.getZ(i) / r, m = Math.max(Math.abs(u), Math.abs(v)), l = Math.hypot(u, v) || 1; p.setX(i, u / l * m * r); p.setZ(i, v / l * m * r); } g2.computeVertexNormals(); b.add(g2.translate(x, y - h / 2, z), 't' + T.mat.join(), M.terrain(T.mat[0], T.mat[1], T.mo), x, z);
  const n = 14; for (let i = 0; i < n; i++) { const z0 = -r + i / n * 2 * r, z1 = z0 + 2 * r / n, mz = Math.min(Math.abs(z0), Math.abs(z1)) * .5 + Math.max(Math.abs(z0), Math.abs(z1)) * .5, w = Math.sqrt(Math.max(0, r * r - mz * mz)); b.w.add({ x0: x - w, x1: x + w, z0: z + z0, z1: z + z1, y0: y - h, y1: y, ice: T.ice }); }
}
const noise01 = (x, z) => clamp(.5 + .5 * Math.sin(x * .7 + Math.sin(z * .5) * 2) * Math.cos(z * .6));
/** Invisible ring of walls so nobody runs off the stage. */
export const fence = (b, r) => { for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, x = Math.sin(a) * (r + .6), z = Math.cos(a) * (r + .6); b.w.add({ x0: x - 1, x1: x + 1, z0: z - 1, z1: z + 1, y0: -2, y1: 14 }); } };

class Shock { constructor(p, o = {}) { this.p = p.clone(); this.r = .8; this.max = o.max ?? 15; this.sp = o.sp ?? 8; this.m = mesh(new THREE.TorusGeometry(1, .06, 8, 64).rotateX(Math.PI / 2), M.glow(o.c ?? 0xffd06a, 2.4), false); this.g = this.m; this.g.position.copy(p); this.g.position.y += .25; G.scene.add(this.g); this.temp = true; } update(dt) { this.r += this.sp * dt; this.g.scale.set(this.r, 5, this.r); const pl = P(), d = flat(this.p, pl.pos); if (Math.abs(d - this.r) < .5 && pl.pos.y < this.p.y + .55) pl.hurt('zap', this.p); if (this.r > this.max) this.rm = true; } }
class Ball {
  constructor(p, to, o = {}) { this.p = p.clone(); this.o = o; const T = this.T = o.T ?? 1; this.v = V((to.x - p.x) / T, (to.y - p.y) / T + 11 * T, (to.z - p.z) / T); this.gv = 22; const c = o.hot ? 0xffb52e : o.moth ? 0xe8e0f0 : 0xf4faff; this.g = grp(mesh(new THREE.IcosahedronGeometry(.55, 3), o.hot ? M.glow(c, 2) : M.flat(c), !o.hot)); this.g.position.copy(p); G.scene.add(this.g); this.temp = true; this.mk = at(mesh(new THREE.RingGeometry(.75, .95, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: o.hot ? 0xffb52e : 0xff4a5a, transparent: true, opacity: .8, depthWrite: false }), false), to.x, to.y + .06, to.z); G.scene.add(this.mk); this.land = to.y; }
  update(dt) {
    this.v.y -= this.gv * dt; this.p.addScaledVector(this.v, dt); this.g.position.copy(this.p); this.g.rotation.x += dt * 9; if (this.o.hot && Math.random() < .7) G.fx.emit({ p: this.p, sp: .5, c: 0xffb52e, b: 2, life: .4, size: .5 }); const pl = P(), low = V(this.p.x, this.p.y - .6, this.p.z);
    if (this.back) { if (this.p.distanceTo(this.back.aim()) < 1.6) { this.back.hitBy(); this.end(); } return; }
    if (inSpin(low, .55, 1.4)) { if (this.o.hot) { const t = this.o.from.aim(), T = .55; this.back = this.o.from; this.gv = 0; this.v.copy(t).sub(this.p).divideScalar(T); G.audio.fx('bounce'); this.mk.visible = false; return; } return this.end(true); }
    if (touching(low, .4, 1.1)) { pl.hurt('squash', this.p); return this.end(true); } if (this.p.y < this.land + .3) this.end(true);
  }
  end(fx) { this.rm = true; G.scene.remove(this.mk); if (fx) { G.audio.fx('break'); G.fx.emit({ p: this.p, n: 14, sp: 5, c: this.o.hot ? 0xffd98a : 0xffffff, life: .5, size: .5, end: 1, kind: 2, a: .8 }); } }
}
class Strike { constructor(p, o = {}) { this.p = p.clone(); this.t = -(o.wait ?? .85); this.g = grp(this.m = mesh(new THREE.RingGeometry(.9, 1.15, 40).rotateX(-Math.PI / 2), M.glow(0xffc23d, 2), false), this.b = mesh(new THREE.CylinderGeometry(1, 1, 30, 24, 1, true).translate(0, 15, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd98a).multiplyScalar(2.4), transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }), false)); this.g.position.copy(p); this.m.position.y = .08; G.scene.add(this.g); this.temp = true; } update(dt) { const was = this.t; this.t += dt; this.m.scale.setScalar(this.t < 0 ? 1 + .5 * -this.t : 1); if (this.t >= 0) { if (was < 0) { G.audio.fx('zap'); G.shake = Math.max(G.shake, .3); G.fx.emit({ p: this.p, n: 14, sp: 6, c: 0xffd98a, b: 2, life: .4, size: .5 }); } this.b.material.opacity = Math.max(0, .8 - this.t * 1.6); if (this.t < .25 && flat(this.p, P().pos) < 1.15) P().hurt('zap', this.p); if (this.t > .5) this.rm = true; } else this.b.material.opacity = .06; } }

class Boss {
  constructor(name, hp) { this.hp = this.max = hp; this.name = name; this.st = 'wait'; this.t = 0; this.p = V(); this.inv = 0; G.boss = this; }
  go(s) { this.st = s; this.t = 0; }
  damage() { this.hp--; G.audio.fx('hitboss'); G.shake = .8; G.flash = .25; G.slow = .35; G.fx.emit({ p: this.aim(), n: 34, sp: 10, c: [0xffe08a, 0xffffff], b: 2.5, life: .7, size: .6, kind: 1 }); G.ui.boss(this); if (this.hp <= 0) { G.level.done = G.level.time; this.go('ko'); G.audio.stop(); G.audio.song = null; for (const e of G.ents) if (e.temp) e.rm = true; for (const e of G.ents) if (e instanceof Foe && !e.dead) e.kill(V(0, 0, 1), 1); setTimeout(() => G.level && G.boss === this && G.game.bossDown(), 2300); return true; } return false; }
  touchHit() { const p = P(), c = this.p; return inSpin(c, 1.6, 2.6) || (p.slamR > 0 && flat(c, p.pos) < p.slamR + 1.2) || (p.vel.y < -1 && flat(c, p.pos) < 1.7 && p.pos.y > c.y + 1.2 && p.pos.y < c.y + 3.6); }
  aim() { return V(this.p.x, this.p.y + 1.5, this.p.z); }
  reset() { }
}
/** Hops at you, slams, licks, then sees stars: that is your chance. Model: Toad-shaped API (sq, mouth, tongueLen, dizzy). */
export class HopBoss extends Boss {
  constructor(name, model, hp = 4) { super(name, hp); this.m = model; this.g = this.m.g; G.scene.add(this.g); this.p.set(0, 0, -5); this.yaw = 0; this.n = 0; this.sh = at(mesh(new THREE.CircleGeometry(1.6, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x14081e, transparent: true, opacity: .45, depthWrite: false }), false), 0, .07, 0); G.scene.add(this.sh); this.stars = grp(...[0, 1, 2, 3, 4].map(i => at(mesh(new THREE.OctahedronGeometry(.2), M.glow(0xffe08a, 2), false), Math.sin(i / 5 * TAU) * 1.1, 3.3, Math.cos(i / 5 * TAU) * 1.1))); this.g.add(this.stars); }
  update(dt) {
    const p = P(), m = this.m; this.t += dt; const rage = this.max - this.hp, t = this.t; m.dizzy = this.st === 'dizzy' ? 1 : 0; this.stars.visible = m.dizzy > 0; this.stars.rotation.y += dt * 4; m.mouth = 0; m.tongueLen = 0; const face = Math.atan2(p.pos.x - this.p.x, p.pos.z - this.p.z);
    if (this.st === 'wait') { this.yaw = face; if (G.mode === 'play' && t > 1.1) { this.go('squat'); } }
    else if (this.st === 'squat') { this.yaw = damp(this.yaw, face, 6, dt); m.sq = lerp(1, .72, smooth(0, .4, t)); if (t > .5 - rage * .06) { this.from = this.p.clone(); const d = V(p.pos.x + p.vel.x * .25, 0, p.pos.z + p.vel.z * .25); d.clampLength(0, 8.6); this.to = d; this.go('hop'); m.sq = 1.3; G.audio.fx('croak'); } }
    else if (this.st === 'hop') { const T = 1.0 - rage * .08, k = clamp(t / T); this.p.lerpVectors(this.from, this.to, k); this.p.y = Math.sin(k * Math.PI) * 5.5; if (k >= 1) { this.p.y = 0; m.sq = .6; G.audio.fx('slam'); G.shake = .7; G.addEnt(new Shock(this.p, { sp: 7.5 + rage * .8 })); if (rage > 2) setTimeout(() => this.st !== 'ko' && G.boss === this && G.addEnt(new Shock(this.p, { sp: 7 })), 420); G.fx.emit({ p: this.p, n: 26, sp: 8, flat: 1, c: 0xcdb58a, life: .8, size: .8, end: 1.8, kind: 2, box: 2, a: .6 }); this.n++; this.go(this.n >= 3 ? 'dizzy' : rage > 0 && this.n === 1 ? 'aim' : 'rest'); if (this.st === 'dizzy') G.audio.fx('bonk'); } }
    else if (this.st === 'rest') { if (t > .55 - rage * .08) this.go('squat'); }
    else if (this.st === 'aim') { this.yaw = damp(this.yaw, face, t < .5 ? 8 : 0, dt); m.mouth = smooth(0, .5, t); if (t > .75) { this.go('lick'); G.audio.fx('spin'); } }
    else if (this.st === 'lick') { m.mouth = 1; const L = (t < .16 ? t / .16 : t < .5 ? 1 : 1 - (t - .5) / .25) * 9.5; m.tongueLen = Math.max(0, L); const dx = Math.sin(this.yaw), dz = Math.cos(this.yaw), rx = p.pos.x - this.p.x, rz = p.pos.z - this.p.z, al = rx * dx + rz * dz, ac = Math.abs(rx * dz - rz * dx); if (al > 1 && al < L + .8 && ac < .65 && p.pos.y < 2.1 && p.pos.y + p.h > 1.25) p.hurt('squash', this.p); if (t > .75) this.go('rest'); }
    else if (this.st === 'dizzy') { if (this.touchHit()) { this.n = 0; p.push(this.p, 9); p.vel.y = Math.max(p.vel.y, 8); if (!this.damage()) { this.from = this.p.clone(); this.to = V(-Math.sign(p.pos.x || 1) * 6, 0, -5); this.go('flee'); m.sq = 1.4; } } else if (t > 4.2) { this.n = 0; this.go('squat'); } }
    else if (this.st === 'flee') { const k = clamp(t / 1.1); this.p.lerpVectors(this.from, this.to, k); this.p.y = Math.sin(k * Math.PI) * 6.5; if (k >= 1) { this.p.y = 0; m.sq = .6; G.audio.fx('slam'); G.shake = .5; for (let i = 0; i < Math.min(2, rage); i++) { const x = (i ? 5 : -5), q = V(x, 0, 3); G.addEnt(new Foe((G.level.th.adds ?? GAME.adds).walker, q, { a: V(x - 2.5, 0, 3), b: V(x + 2.5, 0, 3), sp: 2.6 })); } this.go('rest'); } }
    else if (this.st === 'ko') { this.g.rotation.z = Math.min(Math.PI, t * 5); this.p.y = Math.max(0, Math.sin(Math.min(1, t * 1.2) * Math.PI) * 4) + smooth(0, .7, t) * 2.4; m.dizzy = 1; }
    if (!['dizzy', 'ko', 'wait'].includes(this.st) && flat(this.p, p.pos) < 1.75 && p.pos.y < this.p.y + 2.6 && p.pos.y + p.h > this.p.y + .1) p.hurt('squash', this.p);
    m.anim(dt); this.g.position.copy(this.p); this.g.rotation.y = this.yaw; this.sh.position.set(this.st === 'hop' ? this.to.x : this.p.x, .07, this.st === 'hop' ? this.to.z : this.p.z); this.sh.scale.setScalar(this.st === 'hop' ? 1.25 : 1); this.sh.visible = this.st !== 'ko';
  }
}
/** Stays on a stage, calls spikes down, lobs shots. Twirl the glowing ones back. Model: sing, hurt. */
export class ServeBoss extends Boss {
  constructor(name, model, hp = 4) { super(name, hp); this.m = model; this.g = this.m.g; this.p.set(0, 1.3, -10.6); this.g.position.copy(this.p); this.g.scale.setScalar(1.35); G.scene.add(this.g); this.k = 0; }
  aim() { return V(0, 3, -10); }
  hitBy() { if (this.st === 'ko') return; this.m.hurt = 1; if (!this.damage()) this.go('rage'); }
  update(dt) {
    const p = P(), m = this.m; this.t += dt; const t = this.t, rage = this.max - this.hp; m.sing = 0;
    if (this.st === 'wait') { if (G.mode === 'play' && t > 1.2) this.go('sing'); }
    else if (this.st === 'sing') { m.sing = 1; if (t - dt <= 0.01 || Math.floor(t * 1.1) !== Math.floor((t - dt) * 1.1)) G.audio.fx('sing', this.k++ % 5); const ev = .42 - rage * .06; if (Math.floor(t / ev) !== Math.floor((t - dt) / ev)) { const near = Math.random() < .55, q = near ? V(p.pos.x + p.vel.x * .55, 0, p.pos.z + p.vel.z * .55) : V((Math.random() - .5) * 16, 0, (Math.random() - .5) * 12); q.clampLength(0, 8.5); const h = new Hazard('icicle', q, { hi: 11 }); h.temp = true; h.st = 1; h.vt = .7; h.b.position.y = 11; const u = h.update.bind(h); h.update = d => { u(d); if (h.st === 3) h.rm = true; }; G.addEnt(h); } if (t > 3.4 + rage * .5) { this.go('serve'); this.n = 0; } }
    else if (this.st === 'serve') { const N = 3 + rage, iv = .85 - rage * .09; if (t > .5 + this.n * iv && this.n < N) { const hot = this.n === N - 1 || (rage < 2 && this.n === 1); G.addEnt(new Ball(V(this.n % 2 ? 1.4 : -1.4, 3.2, -9.6), V(p.pos.x + p.vel.x * .3, 0, Math.min(8, p.pos.z + p.vel.z * .3)), { hot, from: this, T: 1.15 - rage * .07 })); G.audio.fx('letter'); this.n++; } if (t > .5 + N * iv + 1.5) this.go('sing'); }
    else if (this.st === 'rage') { if (t > .9 && !this.sp) { this.sp = 1; const n = Math.min(2, rage); for (let i = 0; i < n; i++) { const z = i ? 4 : -1; G.addEnt(new Foe((G.level.th.adds ?? GAME.adds).slider, V(-6, 0, z), { a: V(-6.5, 0, z), b: V(6.5, 0, z) })); } } if (t > 1.6) { this.sp = 0; this.go('sing'); } }
    else if (this.st === 'ko') { this.g.rotation.x = damp(this.g.rotation.x, -1.3, 3, dt); this.g.position.y = this.p.y + .2; m.hurt = 1; }
    m.anim(dt); const s = 1.35; this.g.scale.multiplyScalar(s);
  }
}
/** Flies out of reach until you switch on the thing it cannot resist. Model: arms, fl, mad. */
export class LureBoss extends Boss {
  constructor(name, model, lamps, hp = 5) { super(name, hp); this.m = model; this.g = this.m.g; this.lamps = lamps; G.scene.add(this.g); this.p.set(0, 3.4, -7); this.home = V(0, 3.4, -7); this.g.scale.setScalar(1.15); this.lit = -1; this.k = 0; }
  update(dt) {
    const p = P(), m = this.m; this.t += dt; const t = this.t, rage = this.max - this.hp, bob = Math.sin(G.time * 2) * .3; m.fl = 1; m.arms = 0; let face = Math.atan2(p.pos.x - this.p.x, p.pos.z - this.p.z);
    const fly = (q, k) => { for (const c of ['x', 'y', 'z']) this.p[c] = damp(this.p[c], q[c] + (c === 'y' ? bob : 0), k, dt); };
    if (this.st === 'wait') { fly(this.home, 3); if (G.mode === 'play' && t > 1.2) this.go('throw'); }
    else if (this.st === 'throw') { fly(V(Math.sin(G.time * .9) * 6, 3.6, -7), 2.5); m.arms = .8; const N = 3 + Math.min(3, rage), iv = .75 - rage * .07; if (t > .4 + (this.n ?? 0) * iv && (this.n ?? 0) < N) { this.n = (this.n ?? 0) + 1; G.addEnt(new Ball(V(this.p.x, this.p.y + .8, this.p.z + .6), V(p.pos.x + p.vel.x * .4, 0, p.pos.z + p.vel.z * .4), { moth: 1, T: 1.05 - rage * .05 })); G.audio.fx('letter'); } if (t > .4 + N * iv + .7) { this.n = 0; this.go(rage % 2 ? 'swoopA' : 'strike'); } }
    else if (this.st === 'strike') { fly(V(0, 5, -7.5), 3); m.arms = 1; const N = 4 + rage, iv = .6 - rage * .05; if ((this.n ?? 0) < N && t > .3 + (this.n ?? 0) * iv) { this.n = (this.n ?? 0) + 1; G.addEnt(new Strike(V(p.pos.x + p.vel.x * .5, 0, p.pos.z + p.vel.z * .5).clampLength(0, 9))); } if (t > .3 + N * iv + .8) { this.n = 0; this.go(rage > 2 ? 'swoopA' : 'charge'); } }
    else if (this.st === 'swoopA') { const sd = this.sd ??= p.pos.x > 0 ? -1 : 1; if (t < .9) { this.z = p.pos.z; fly(V(sd * 12, 1.4, this.z), 5); this.p.z = damp(this.p.z, this.z, 5, dt); } else if (t < 1.15) { fly(V(sd * 12.6, 1.1, this.z), 5); } else { this.p.x -= sd * 21 * dt; this.p.y = 1.0; m.fl = 2.5; face = -sd * Math.PI / 2; if (Math.random() < .8) G.fx.emit({ p: this.p, sp: 1, c: 0xc9a2e0, life: .6, size: .5, box: 1.5 }); if (Math.abs(this.p.x - p.pos.x) < 1.2 && Math.abs(this.p.z - p.pos.z) < 1.1 && p.pos.y < 2.5) p.hurt('squash', this.p); if (this.p.x * sd < -13) { this.sd = -sd; this.k++; if (this.k > (rage > 2 ? 1 : 0)) { this.k = 0; this.sd = null; this.go('charge'); } else this.go('swoopA'); } } }
    else if (this.st === 'charge') { fly(V(Math.sin(G.time) * 4, 5, -8), 2.5); if (this.lit < 0) { let i; do i = Math.floor(Math.random() * this.lamps.length); while (i === this.last); this.lit = this.last = i; this.lamps[i].ready = 1; G.audio.fx('shield'); G.ui.toast(...GAME.text.lure); if (rage > 1) { const q = V(0, .7, 0); G.addEnt(new Foe((G.level.th.adds ?? GAME.adds).flyer, q, { a: V(-5, .7, 1), b: V(5, .7, 1), sp: 3 })); } } const L = this.lamps[this.lit]; if (inSpin(L.p, .8, 2) || (p.slamR > 0 && flat(L.p, p.pos) < 2.6)) { L.ready = 0; L.on = 1; G.audio.fx('prism'); this.go('lure'); } else if (t > 1 && Math.floor(t / 2.6) !== Math.floor((t - dt) / 2.6)) G.addEnt(new Strike(V(p.pos.x, 0, p.pos.z), { wait: 1 })); }
    else if (this.st === 'lure') { const L = this.lamps[this.lit], q = V(L.p.x * .72, .35, L.p.z * .72 + .4); fly(q, t < .8 ? 5 : 9); m.mad = -.25; face = Math.atan2(L.p.x - this.p.x, L.p.z - this.p.z); if (t > .5 && this.touchHit()) { L.on = 0; this.lit = -1; m.mad = .28; p.push(this.p, 9); p.vel.y = 8; if (!this.damage()) this.go('ouch'); } else if (t > 4.4) { L.on = 0; this.lit = -1; m.mad = .28; this.go('throw'); } }
    else if (this.st === 'ouch') { fly(V(0, 6.5, -8), 3); this.g.rotation.z = Math.sin(t * 24) * .3 * Math.max(0, 1 - t); if (t > 1.4) this.go(this.hp % 2 ? 'strike' : 'throw'); }
    else if (this.st === 'ko') { this.p.y = Math.max(.1, this.p.y - dt * 4); this.g.rotation.z = Math.sin(t * 10) * .2; m.mad = -.4; }
    this.yaw = damp(this.yaw ?? 0, face, 8, dt); m.anim(dt); this.g.position.copy(this.p); this.g.rotation.y = this.yaw;
  }
}
/** The bait: charged, then lit. The game's skin draws it. */
export class Lure { constructor(p) { this.p = p.clone(); this.m = GAME.skins.lure(G.level.th); this.g = this.m.g; this.g.position.copy(p); G.scene.add(this.g); this.on = 0; this.ready = 0; G.world.add({ x0: p.x - .45, x1: p.x + .45, z0: p.z - .45, z1: p.z + .45, y0: 0, y1: 4 }); this.k = 0; } update(dt) { const w = this.on ? 5 : this.ready ? 1.3 + Math.sin(G.time * 9) * .8 : .15; this.k = damp(this.k, w, 8, dt); this.m.set(this.k); if (this.on || (this.ready && Math.random() < .4)) G.fx.emit({ p: V(this.p.x, 3, this.p.z), n: 1, sp: 3, c: GAME.gold, b: 2, life: .7, size: .4 }); } reset() { } }

/** A fenced round stage. deco(b) dresses it, make(b) returns the boss. */
export function arena(theme, { floor, ring = .78, cam = [8.8, 15.5], look = .8, deco, make }) {
  const T = GAME.themes[theme], b = new Builder(T, 7); CAM.arena.off.set(0, ...cam); CAM.arena.look.y = look; const f = b.frame(1); b.rail(f, 1, 'arena', false, 20, 0); b.killY = -8;
  disc(b, 0, 0, 0, 11, 7, { ...T.ground, ...floor }, { ring }); fence(b, 10.6); deco(b);
  for (const s of [-1, 1]) G.addEnt(Object.assign(new Jar(V(s * 7.6, 0, 5.4), 'wick'), { counts: 0 }));
  b.finish(); G.addEnt(new Sparks([])); if (b.lamps) G.gfx.lampPos = b.lamps; const boss = make(b); G.addEnt(boss); return { b, start: V(0, .1, 4.5), boss };
}
