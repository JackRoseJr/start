// Race simulation. No rendering in here: it also runs headless to test racing and to film the menu wrecks.
// Cars drive as planar bodies on the banked surface, then switch to full 3D rigid bodies when they get airborne.
import { Strategy, U0 } from './strategy.js';
import { Brain } from './ai.js';
const G = 9.81, PI = Math.PI, abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const LEN = 4.92, WID = 2.0, HL = LEN / 2, HW = WID / 2;
const A = 1.4, B = 1.4, IZ = 2.0;               // axle distances, yaw inertia / mass
const IX3 = 2.06, IY3 = 2.25, IZ3 = .62;        // tumble inertia / mass about car x (pitch), y (yaw), z (roll)
export const DRIVE = 0, TUMBLE = 1, REST = 2;
export function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const angd = a => { a %= 2 * PI; return a > PI ? a - 2 * PI : a < -PI ? a + 2 * PI : a; };
// quaternion helpers [x,y,z,w]
export const qrot = (q, v, o) => { const [x, y, z, w] = q, a = v[0], b = v[1], c = v[2]; const tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a); o[0] = a + w * tx + y * tz - z * ty; o[1] = b + w * ty + z * tx - x * tz; o[2] = c + w * tz + x * ty - y * tx; return o; };
export const qinv = (q, v, o) => { const [x, y, z, w] = q; return qrot([-x, -y, -z, w], v, o); };
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qnorm = q => { const l = hyp(q[0], q[1], q[2], q[3]) || 1; q[0] /= l; q[1] /= l; q[2] /= l; q[3] /= l; return q; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function qbasis(l, u, f, q) { // columns: x=left, y=up, z=forward
  const m00 = l[0], m10 = l[1], m20 = l[2], m01 = u[0], m11 = u[1], m21 = u[2], m02 = f[0], m12 = f[1], m22 = f[2], t = m00 + m11 + m22; let s;
  if (t > 0) { s = Math.sqrt(t + 1) * 2; q[3] = s / 4; q[0] = (m21 - m12) / s; q[1] = (m02 - m20) / s; q[2] = (m10 - m01) / s; }
  else if (m00 > m11 && m00 > m22) { s = Math.sqrt(1 + m00 - m11 - m22) * 2; q[3] = (m21 - m12) / s; q[0] = s / 4; q[1] = (m01 + m10) / s; q[2] = (m02 + m20) / s; }
  else if (m11 > m22) { s = Math.sqrt(1 + m11 - m00 - m22) * 2; q[3] = (m02 - m20) / s; q[0] = (m01 + m10) / s; q[1] = s / 4; q[2] = (m12 + m21) / s; }
  else { s = Math.sqrt(1 + m22 - m00 - m11) * 2; q[3] = (m10 - m01) / s; q[0] = (m02 + m20) / s; q[1] = (m12 + m21) / s; q[2] = s / 4; }
  return qnorm(q);
}
// 3D contact points (relative to centre of mass, which rides .5 m over the road). Wheels first, then body and roof.
const CP = []; for (const x of [-.84, .84]) for (const z of [-1.4, 1.4]) CP.push([x, -.5, z]);
for (const x of [-.92, .92]) for (const z of [-2.36, 2.38]) CP.push([x, -.33, z], [x * .94, .22, z * .97]);
for (const x of [-.96, .96]) CP.push([x, .28, 0]);
for (const x of [-.56, .56]) CP.push([x, .74, .3], [x, .72, -.85]);
const ROOF0 = 14;

export class Sim {
  constructor(path, drivers, opt = {}) {
    this.T = path; this.def = path.def; this.dt = 1 / 120; this.t = 0; this.acc = 0; this.opt = Object.assign({ flip: 1, aggro: 1, skill: 1, laps: 5, seed: 1, damage: 1, carnage: 1, ai: true }, opt);
    this.R = rng(this.opt.seed); this.events = []; this.cars = drivers.map((d, i) => this.mk(d, i)); this.flag = 'green'; this.order = this.cars.slice(); this.finished = 0; this.lapsTotal = this.opt.laps; this.script = opt.script || []; this.tick = 0; this.wreckT = -99; this.wreckS = 0; this.lead = 0; this.stageN = 0; this.anyLap = 0;
    this.profile(); this.inc = []; const m = this.opt.incidents || 0, k = Math.floor(m + this.R()); for (let i = 0; i < k; i++) this.inc.push((.18 + .78 * this.R()) * this.lapsTotal); this.inc.sort((a, b) => a - b);
  }
  trouble() { // somebody in traffic loses it; physics decides whether it is a harmless spin or half the field
    const T = this.T; let best = null, bs = 0; for (const c of this.cars) { if (c.player || c.out || c.ghost || c.mode || c.spun || c.speed < 30) continue; let n = 0, side = 0; for (const o of this.cars) { if (o === c || o.ghost || o.mode) continue; const e = T.ds(o.s, c.s), l = abs(o.d - c.d); if (e < 0 && e > -70) n++; if (abs(e) < 7 && l < 3.6) side++; } const sc = (min(n, 8) + side * 2 + c.ag * 2) * (.4 + this.R()); if (n > 1 && sc > bs) { bs = sc; best = c; } }
    if (!best) return false; const c = best; let near = 0, nb = null, nd = 9; for (const o of this.cars) { if (o === c || o.ghost || o.mode) continue; const e = T.ds(o.s, c.s), l = o.d - c.d; if (abs(e) < 9 && abs(l) < 5) { near += Math.sign(l); if (abs(e) + abs(l) < nd) { nd = abs(e) + abs(l); nb = o; } } } const g = near && this.R() < .8 ? -Math.sign(near) : this.R() < .5 ? -1 : 1; this.daze = this.t + 2.2; c.whim = 1.2; if (nb && !nb.player) nb.whim = max(nb.whim, .5); const th = T.head(c.s), k = 2 + this.R() * 3.5; c.spun = true; c.r += g * (1.4 + this.R() * 1.6); c.vx += Math.cos(th) * g * k; c.vz -= Math.sin(th) * g * k; this.noteWreck2 = this.t; return true;
  }
  mk(drv, i) {
    return { i, drv, player: false, s: 0, d: 5, x: 0, z: 0, y: 0, h: 0, vx: 0, vz: 0, vy: 0, r: 0, mode: DRIVE, p: [0, 0, 0], q: [0, 0, 0, 1], v: [0, 0, 0], w: [0, 0, 0], steer: 0, thr: 0, brk: 0, in: { steer: 0, thr: 0, brk: 0 }, dmg: 0, out: false, spun: false, beta: 0, speed: 0, prog: 0, best: 0, lapT: 0, lastLap: 0, lapStart: 0, slip: 0, spark: 0, sp: [0, 0, 0], fire: 0, lost: 0, draft: 0, tail: 0, lane: 1, dt: 5, laneT: 0, react: 0, still: 0, fin: 0, pitchV: 0, roll: 0, rollv: 0, pitch: 0, air: 0, hitT: -9, load: 1, stuck: 0, skill: drv.sk, ag: drv.ag, whim: 0, evade: 0, evT: 0, rev: 0, vPrev: 0, collected: 0, ghost: 0, tire: 0, fuel: 1, heat: .35, nose: 99, flat: 0, pit: null, call: null, gr: 0, pay: 0, stops: 0, led: 0, up: null };
  }
  profile() { // AI speed target per lane
    const T = this.T, n = this.pn = Math.round(T.L / 5), lanes = this.def.lanes; this.prof = lanes.map(d => { const v = new Float32Array(n); for (let i = 0; i < n; i++) v[i] = min(110, T.cornerSpeed(i * 5, d, this.def.mu * (this.def.aiMu ?? .8))); for (let pass = 0; pass < 2; pass++) for (let i = n - 1; i >= 0; i--) { const nx = v[(i + 1) % n]; v[i] = min(v[i], Math.sqrt(nx * nx + 2 * 6.5 * 5)); } return v; });
  }
  vmax(s, d) { const L = this.def.lanes; let i = 0; while (i < L.length - 1 && d > (L[i] + L[i + 1]) / 2) i++; return this.prof[i][Math.floor(this.T.wrap(s) / 5) % this.pn]; }
  place(c, prog, d, v, h = 0) { // h: heading offset, positive = nose left
    const T = this.T; c.prog = prog; c.s = T.wrap(prog); c.d = d; const p = T.pos(c.s, d); c.x = p[0]; c.y = p[1]; c.z = p[2]; const th = T.head(c.s); c.h = th + h; c.vx = Math.sin(th) * v; c.vz = Math.cos(th) * v; c.vy = 0; c.r = T.curv(c.s) * v; c.mode = DRIVE; c.dt = d; c.lane = this.laneOf(d); c.spun = false; c.beta = 0; c.w = [0, 0, 0]; c.slip = c.spark = c.fire = 0; c.speed = v; c.still = 0; c.stuck = 0; c.roll = c.pitch = 0; c.air = 0; this.orient(c, 0);
  }
  startPace(list, base, v) { this.gridDouble(list, base, v); for (const c of this.cars) c.paceProg = c.prog; this.paceS = 0; this.pace = v; this.greenAt = Math.ceil((base + 1) / this.T.L) * this.T.L; for (const c of this.cars) c.lapN = Math.floor(c.prog / this.T.L); }
  packStart(list, base, v, wide = 3) { const L = this.def.lanes; list.forEach((c, k) => { const row = Math.floor(k / wide), col = k % wide; this.place(c, base - row * 7.4 - col * 1.7 - this.R() * .8, L[Math.min(L.length - 1, col + (L.length > 3 ? (row % 2) : 0))], v); c.laneT = .5 + this.R() * 2; c.lapN = Math.floor(c.prog / this.T.L); }); this.rank(); }
  laneOf(d) { const L = this.def.lanes; let b = 0; for (let i = 1; i < L.length; i++) if (abs(L[i] - d) < abs(L[b] - d)) b = i; return b; }
  gridDouble(list, baseProg, v) { const L = this.def.lanes; list.forEach((c, k) => { const row = k >> 1; this.place(c, baseProg - row * 8.2 - (k & 1) * .6, (k & 1) ? L[2] : L[1], v); }); this.rank(); }
  ev(o) { o.t = this.t; this.events.push(o); if (this.onEvent) this.onEvent(o); }
  step(dt) { this.acc += min(dt, .1); let n = 0; while (this.acc >= this.dt && n < 14) { this.acc -= this.dt; this.sub(); n++; } if (n === 14) this.acc = 0; }
  sub() {
    const dt = this.dt, cs = this.cars; this.t += dt; this.tick++;
    if (this.pace) { this.paceS += this.pace * dt; if (this.order[0].prog >= this.greenAt) { this.pace = 0; this.ev({ type: 'green' }); for (const c of cs) c.laneT = .8 + this.R() * 2; } }
    for (const k of this.script) if (!k.done && this.t >= k.t) { k.done = true; k.f(this, cs); }
    for (const k of this.script) if (k.until && k.done && this.t < k.until) k.f(this, cs);
    if (this.tick % 3 === 0) this.aero();
    for (const c of cs) {
      if (c.ghost) continue;
      if ((this.tick + c.i) % 12 === 0) { this.think(c); if (this.opt.pits) { if (!c.player && this.tick % 5 === 0) this.plan(c); this.pitTry(c); } }
      if (c.pit) { this.pitDrive(c, dt); }
      else { this.control(c, dt);
      if (c.mode === DRIVE) this.drive(c, dt); else if (c.mode === TUMBLE) this.tumble(c, dt); else { c.spark = 0; c.slip *= .98; } }
      c.fire = max(0, c.fire - dt * .16);
      const o = this.T.project(c.x, c.z, c.s, _o); c.prog += this.T.ds(o[0], c.s); c.s = o[0]; c.d = o[1];
      const lap = Math.floor(c.prog / this.T.L); if (lap > c.lapN) { if (c.lapN >= 0) { c.lastLap = this.t - c.lapStart; if (!c.skipLap && (!c.best || c.lastLap < c.best)) c.best = c.lastLap; c.skipLap = 0; } if (lap === 0 && this.opt.fuelLaps0) c.fuel = this.opt.fuelLaps0; c.lapN = lap; c.lapStart = this.t; if (!this.anyLap || lap > this.anyLap) { this.anyLap = lap; c.led++; this.ev({ type: 'lap', c: c.i, lap }); } } else if (c.lapN === undefined) c.lapN = lap;
      if (!c.fin && c.prog >= this.lapsTotal * this.T.L) { c.fin = ++this.finished; c.finT = this.t; this.ev({ type: 'finish', c: c.i, pos: c.fin }); if (c.fin === 1) this.flag = 'checkered'; }
      else if (!c.fin && this.finished && lap > (c.lapAtCheck ?? (c.lapAtCheck = lap))) { c.fin = ++this.finished; c.finT = this.t; this.ev({ type: 'finish', c: c.i, pos: c.fin }); }
    }
    this.collide(); if (this.tick % 12 === 0) { this.rank(); if (this.opt.stages && this.stageN < this.opt.stages.length && this.order[0].prog >= this.opt.stages[this.stageN] * T0(this)) { this.stageN++; this.ev({ type: 'stage', n: this.stageN, top: this.order.slice(0, 10).map(c => c.i) }); } if (this.inc.length && !this.pace && !this.finished && this.order[0].prog > this.inc[0] * T0(this) && this.t - this.wreckT > 12 && this.trouble()) { this.inc.shift(); this.incT = this.t; } if (this.incT && this.t - this.incT > 5) { this.incT = 0; if (this.cars.filter(c => c.out || c.spun).length < 3 && !this.again && !this.finished) { this.again = 1; this.inc.unshift(this.order[0].prog / T0(this) + .15); } else this.again = 0; }
      for (const c of cs) if (!c.player && !c.ghost && !c.pit && (c.out || c.stuck > 9 || (c.dry && c.speed < 2)) && c.speed < 2.5) { c.idle = (c.idle || 0) + .1; if (c.idle > (this.opt.tow_t ?? 14)) { c.ghost = 1; c.out = true; this.ev({ type: 'tow', c: c.i }); } } else c.idle = 0; }
  }
  rank() { this.order.sort((a, b) => (a.fin && b.fin) ? a.fin - b.fin : a.fin ? -1 : b.fin ? 1 : (a.out && a.speed < 5) !== (b.out && b.speed < 5) ? ((a.out && a.speed < 5) ? 1 : -1) : b.prog - a.prog); this.order.forEach((c, i) => c.pos = i + 1); this.lead = max(0, Math.floor(this.order[0].prog / this.T.L)); if (this.flag === 'green' && this.lead >= this.lapsTotal - 1 && this.order[0].prog > 0) this.flag = 'white'; }
  aero() {
    const cs = this.cars; for (const c of cs) { let dr = 0, tail = 0, side = 0, far = 0, nose = 99;
      for (const o of cs) { if (o === c || o.mode !== DRIVE || o.speed < 30 || o.ghost || (o.pit && o.d < .4)) continue; const e = this.T.ds(o.s, c.s), l = abs(o.d - c.d); if (e > 3 && e < nose && l < 1.1) nose = e; if (e > 3 && e < 75 && l < 2.6) dr = max(dr, (1 - .75 * (e - 4) / 75) * (1 - l / 2.9)); else if (e >= 75 && e < 420) far = 1; else if (e < -3 && e > -14 && l < 1.6) tail = max(tail, 1 - (-e - 4) / 11); else if (e > -4.8 && e < 1.5 && l < 2.9) side = max(side, 1 - (l - 1.9)); }
      c.draft += (dr - c.draft) * .12; c.tail = tail; c.nose = nose; c.side = clamp(side, 0, 1); c.far = far && dr < .15 ? 1 : 0; if (!c.player && c.far) c.draft = max(c.draft, .95 * (this.opt.tow ?? 1)); }
  }
  control(c, dt) {
    const T = this.T, k0 = T.curv(c.s), kT = k0 / max(.3, 1 + k0 * c.d), v = max(c.speed, 1), th = T.head(c.s); c.whim -= dt;
    if (c.mode !== DRIVE) { c.steer *= .98; c.thr = 0; c.brk = 1; return; }
    const psi = angd(Math.atan2(c.vx, c.vz) - th), Kp = clamp(2.6 / v, .02, .25);
    if (c.player && !this.pace && !(c.fin && this.autoFin)) {
      const I = c.in, as = this.opt.assist ?? 1; let kd = as * kT; const kMax = min(.11, 6.4 / (v * v) + .0035);
      const ai = abs(I.steer); if (ai > .06 || abs(c.beta) > .2 || c.hold === undefined) c.hold = clamp(c.d - Math.sin(psi) * v * .22, .9, this.T.W - 1.5), c.ki = (c.ki || 0) * .98; else c.ki = clamp((c.ki || 0) - (c.hold - c.d) * dt * 1.6e-4, -9e-4, 9e-4); // let go and the car holds the lane it is in
      const lh = clamp((c.hold - c.d) * .7, -1.6, 1.6) * (1 - min(1, ai * 4)), psiD = -lh / max(v, 12); kd += I.steer * kMax + (c.ki || 0) * as * (k0 > 1e-4 || c.speed < 60 ? 1 : .5); kd += (psiD - psi) * Kp * as * (1.35 - .8 * ai) * (c.speed > 12 ? 1 : 0);
      const rd = v * kd; let st = Math.atan(2.8 * kd); if (abs(c.beta) < .7 && c.speed > 8) st += clamp((rd - c.r) * (.16 + .14 * as), -.25, .25) + clamp(c.beta, -.4, .4) * .35 * as;
      if (c.speed < 8 && I.thr > .3 && !c.out) { const e = angd(th - c.h); if (abs(e) > .12) { c.h += clamp(e, -dt * 1.8, dt * 1.8); c.slip = max(c.slip, .6); } } if (c.speed < 12) st = lerp(I.steer * .5, st, c.speed / 12); c.steer += clamp(st - c.steer, -dt * 5, dt * 5); c.thr = I.thr; c.brk = I.brk;
      if (c.out) { c.thr *= .5; } if (this.opt.autoThr && !I.brk && !c.out) c.thr = this.autoThrottle(c); return;
    }
    // AI and pace
    if (abs(c.beta) > .5 && c.speed > 6) { c.spun = true; }
    if (c.spun) { c.steer += clamp(clamp(c.beta, -.5, .5) - c.steer, -dt * 4, dt * 4); c.thr = 0; c.brk = c.speed > 2 ? 1 : 0; if (abs(c.beta) < .12 && c.speed > 20) c.spun = false; if (c.speed < 5) { c.stuck += dt; if (!c.out && c.stuck > 1.2) this.recover(c, dt); } return; }
    let dT = c.dt, vt = 200;
    let front = null, fg = 60; for (const o of this.cars) { if (o === c || o.mode !== DRIVE || o.ghost || (o.pit && o.d < .4)) continue; const e = T.ds(o.s, c.s), l = o.d - c.d; if (e > 0 && e < fg && abs(l) < 1.75) { fg = e; front = o; } if (abs(e) < 5.4 && abs(l) < 3.1 && c.whim <= 0 && !c.spun) { const need = 2.35, tg = o.d - Math.sign(l || 1) * need; dT = l > 0 ? min(dT, tg) : max(dT, tg); } }
    if (c.whim > 0 && !this.pace) dT += (c.i & 1 ? 2.6 : -2.6);
    let payG = 0; if (c.pay > 0) { c.pay -= dt; const p = this.pl; if (p && !p.out && !this.pace) { const e = T.ds(p.s, c.s); if (e > -1 && e < 14) { dT = p.d + (c.i & 1 ? .85 : -.85); payG = 1; front = e > 5.4 ? null : front; } } if (c.pay <= 0) c.gr *= .45; }
    dT = clamp(dT, c.evade ? -T.A + 1.4 : 1.15, T.W - 1.6);
    const lm = kT * v * v > 16 && !c.evade ? 2 : 3.4, vd = clamp((dT - c.d) * .75, -lm, lm) * (c.evade ? 2.2 : 1), psiD = -clamp(vd / v, -.12, .12); if (abs(dT - c.d) < 2.4 && !c.evade && c.upset <= this.t | c.upset === undefined) c.ki = clamp((c.ki || 0) - (dT - c.d) * dt * 2.4e-3 * kT / .005, -.16 * kT, .16 * kT); else c.ki = (c.ki || 0) * .985; let kd = kT + (psiD - psi) * Kp * 1.35 + (c.ki || 0); kd = clamp(kd, kT - 13 / (v * v) - .002, kT + 13 / (v * v) + .002);
    const st = Math.atan(2.8 * kd) + (c.upset > this.t ? 0 : clamp((v * kd - c.r) * .28, -.22, .22) + clamp(c.beta, -.3, .3) * .3 + clamp(c.beta - clamp(c.beta, -.045, .045), -.35, .35) * 1.1); c.steer += clamp(st - c.steer, -dt * 3.5, dt * 3.5);
    vt = this.vmax(c.s + v * .25, c.d) * (.975 + .05 * (c.skill * this.opt.skill - .96) * 10 * .5) * (this.opt.pace ?? 1) * Math.sqrt(this.gripOf(c)); vt *= c.vk ?? 1; if (c.flat) vt = min(vt, 52); if (this.pace) vt = this.pace; else if (this.flag === 'checkered' && c.fin) vt = min(vt, 60);
    let a = clamp((vt - c.speed) * .8, -1, 1);
    if (front) { const g0 = (this.pace ? 3.4 : c.gapT ? c.gapT : 1.1 - .75 * c.ag * this.opt.aggro) + LEN + c.speed * (c.gapT ? .001 : .004), e = fg - g0, dv = front.speed - c.speed; a = min(a, clamp(e * .35 + dv * .75, -1, 1.2)); }
    if (payG) a = 1; { const sl = abs(c.beta); if (sl > .07) a = min(a, 1 - (sl - .07) * 14); if (kT > .0012 && !c.evade && c.d - dT > 1.1 && vt < 86 && c.d > this.def.lanes[1]) a = min(a, .15); } if (c.evade) a = c.speed > 20 ? -c.evBrk : clamp((16 - c.speed) * .4, -.3, .5); if (this.pace) { c.paceProg ??= c.prog; a = clamp((this.pace + clamp((c.paceProg + this.paceS - c.prog) * .5, -8, 8) - c.speed) * .8, -1, 1); }
    c.thr = clamp(a, 0, c.thrMax ?? 1); c.brk = clamp(-a - .12, 0, 1);
  }
  autoThrottle(c) { return clamp((this.vmax(c.s + c.speed * .3, c.d) * 1.03 - c.speed) * .8, 0, 1); }
  recover(c, dt) { const th = this.T.head(c.s), e = angd(th - c.h); c.slip = max(c.slip, .7); c.h += clamp(e, -dt * 1.6, dt * 1.6); if (abs(e) < .08) { c.spun = false; c.stuck = 0; c.lane = this.laneOf(c.d); c.dt = this.def.lanes[c.lane]; c.laneT = 2; } }
  drive(c, dt) {
    const T = this.T, D = this.def, s = c.s, th = T.head(s), k0 = T.curv(s), kd = k0 / max(.3, 1 + k0 * c.d), bk = c.d >= 0 ? T.bank(s) : T.apronBank(T.bank(s)) * (c.d > -T.A ? 1 : .2), cb = Math.cos(bk), sb = Math.sin(bk);
    const fx = Math.sin(c.h), fz = Math.cos(c.h), lx = fz, lz = -fx; let vf = c.vx * fx + c.vz * fz, vl = c.vx * lx + c.vz * lz; const v = hyp(vf, vl), vt = c.vx * Math.sin(th) + c.vz * Math.cos(th);
    const grass = c.d < -T.A - .3, dmg = c.dmg * this.opt.damage; let N = G * cb + vt * vt * kd * sb; N = max(2, N) + 3.2 * (v / 85) ** 2 * (1 - min(1, abs(c.beta)));
    let mu = D.mu * (grass ? .42 : 1) * (1 - .22 * min(1, dmg)) * (c.d < 0 && !grass ? .95 : 1); mu *= this.gripOf(c); this.wear(c, v, dt, grass); if (!c.player && !c.spun && !c.out) mu *= c.upset > this.t ? .82 : 1.12; const sliding = abs(c.beta) > .45 || c.spun; if (sliding && !grass) mu *= .8;
    const vfa = max(abs(vf), 3.5), sg = vf >= -1 ? 1 : -1, C = 15;
    const af = sg * c.steer - Math.atan2(vl + A * c.r, vfa), ar = -Math.atan2(vl - B * c.r, vfa);
    const sat = (a, m) => { const x = C * a / m, y = x / Math.sqrt(1 + x * x); const q = clamp((abs(a) - .14) / .5, 0, 1); return m * y * (1 - .22 * q); };
    // rear grip shrinks when the throttle spins the tyres at low speed, and a push from dead behind lightens it
    const Ff = N * .5 * sat(af, mu) * cb, Fr = N * .5 * sat(ar, mu * (1.05 - (c.player ? .08 : .03) * c.tail)) * cb;
    let P = D.P * (1 + .06 * (c.skill * (c.player ? 1 : this.opt.skill) - .985)) * (1 - .55 * min(1, dmg)); P *= (c.player ? 1.004 : this.opt.power ?? 1) * this.powerOf(c);
    const drag = D.cd * v * v * (1 - .27 * c.draft * (c.up || U0).draft - .05 * c.tail + .035 * (c.side || 0)) * (1 + .55 * dmg + (c.flat ? .5 : 0));
    let ax = c.thr * min(grass ? 2.5 : 9.5, P / max(6, vf)) - Math.sign(vf) * drag - (grass ? .9 * Math.sign(vf) : 0) - .12 * Math.sign(vf);
    if (sliding) ax -= Math.sign(vf) * mu * N * .85 * min(1, abs(vf) / 3) * (c.player ? max(.45, c.brk) : 1); else ax -= Math.sign(vf) * c.brk * min(12.5, mu * N * .8) * min(1, abs(vf) / 1.5);
    const cs = Math.cos(c.steer); let al = Ff * cs + Fr; ax -= Ff * Math.sin(c.steer);
    const inX = Math.cos(th) * N * sb * cb, inZ = -Math.sin(th) * N * sb * cb; // banking pushes toward the inside
    if (sliding && v > 25 && !grass) { const q = 3.5 * dt / v; c.vx -= c.vx * q; c.vz -= c.vz * q; } c.vx += (fx * ax + lx * al + inX) * dt; c.vz += (fz * ax + lz * al + inZ) * dt;
    c.r += (A * Ff * cs - B * Fr) / IZ * dt; c.r *= 1 - dt * (v < 8 ? 2.5 : .25);
    c.h += c.r * dt; c.x += c.vx * dt; c.z += c.vz * dt;
    if (v < .6 && c.thr < .05) { c.vx *= .9; c.vz *= .9; c.r *= .9; }
    vf = c.vx * fx + c.vz * fz; vl = c.vx * lx + c.vz * lz; c.speed = v; c.beta = v > 3 ? Math.atan2(vl, vf) : c.beta * .97;
    const slide = v * min(1, max(0, abs(Math.sin(c.beta)) - .06) * 1.6), lock = c.brk > .8 && v > 15 ? .25 : 0; let sl = clamp(slide / 26, 0, 1); if (c.player && c.thr > .6 && v < 9) sl = max(sl, .5); c.slip += (max(sl, lock) - c.slip) * min(1, dt * 9); c.grass = grass;
    // body motion for looks
    const latG = clamp((v * c.r - 0) / 30, -1, 1), tgtR = latG * .035 + (sliding ? Math.sign(vl) * -.05 : 0), tgtP = (c.brk - c.thr * .4) * .012; c.rollv += ((tgtR - c.roll) * 90 - c.rollv * 9) * dt; c.roll += c.rollv * dt; c.pitchV += ((tgtP - c.pitch) * 90 - c.pitchV * 9) * dt; c.pitch += c.pitchV * dt; if (v > 20) { c.pitchV += (this.R() - .5) * .16 * v / 80 * (grass ? 6 : 1); c.rollv += (this.R() - .5) * .16 * v / 80 * (grass ? 6 : 1); }
    if (c.dmg > .3 && (sliding || c.lost & 48) && v > 12 && !grass) { c.spark = max(c.spark, .5 * min(1, v / 50)); } else c.spark = max(0, c.spark - dt * 5);
    this.walls(c, th, dt); this.orient(c, dt);
    // things that send a stock car over
    if (this.opt.flip > 0 && c.t0 === undefined && v > 30) { const sd = abs(Math.sin(c.beta));
      if (grass && sd > .72 && v > 33 && this.R() < dt * 2.2 * this.opt.flip) this.barrel(c, 1); 
      else if (!grass && sliding && v > 66 && Math.cos(c.beta) < -.8 && this.R() < dt * .55 * this.opt.flip) this.blowover(c, 1); else if (!grass && sliding && v > 64 && (sd > .8 || Math.cos(c.beta) < -.6) && this.R() < dt * .38 * this.opt.flip) this.barrel(c, .55); }
  }
  barrel(c, m) { // start rolling in the direction of travel
    const v = hyp(c.vx, c.vz) || 1, ux = c.vx / v, uz = c.vz / v; this.launch(c, 2.6 + 2.6 * m * this.R() + 1.2 * m, [uz * v * .11 * m, (this.R() - .5) * 1.5, -ux * v * .11 * m]);
  }
  blowover(c, m, out = 0) { // tail first at speed the air gets under it: up on its nose and over
    const v = hyp(c.vx, c.vz) || 1, ux = c.vx / v, uz = c.vz / v, th = this.T.head(c.s); this.launch(c, 4.2 + 2.6 * m + this.R() * 1.2, [uz * (1.7 + 1.2 * m) + ux * (this.R() - .5) * 1.6, (this.R() - .5) * 1.4, -ux * (1.7 + 1.2 * m) + uz * (this.R() - .5) * 1.6]); c.v[0] -= Math.cos(th) * out; c.v[2] += Math.sin(th) * out; this.lose(c, 1);
  }
  launch(c, up, w) { if (c.mode !== DRIVE || this.opt.flip <= 0) return; c.mode = TUMBLE; const u = qrot(c.q, [0, .5, 0], [0, 0, 0]); c.p = [c.x + u[0], c.y + u[1] + .02, c.z + u[2]]; c.v = [c.vx, c.vy + up, c.vz]; c.w = [w[0], c.r + w[1], w[2]]; c.still = 0; c.out = true; c.dmg = max(c.dmg, .75); this.ev({ type: 'launch', c: c.i }); this.noteWreck(c); }
  orient(c, dt) {
    const T = this.T, y = T.height(c.s, c.d), th = T.head(c.s); const sl = T.slope(c.s, c.d); if (dt) c.vy = clamp((y - c.y) / dt, -25, 25); c.y = y;
    const n = hyp(1, sl), rx = -Math.cos(th), rz = Math.sin(th), up = [-rx * sl / n, 1 / n, -rz * sl / n]; const f0 = [Math.sin(c.h), 0, Math.cos(c.h)], dn = dot(f0, up); let f = [f0[0] - up[0] * dn, f0[1] - up[1] * dn, f0[2] - up[2] * dn]; const fl = hyp(f[0], f[1], f[2]); f = f.map(e => e / fl); const l = cross(up, f); qbasis(l, up, f, c.q);
    if (c.roll || c.pitch) c.q = qnorm(qmul(c.q, [Math.sin(c.pitch / 2), 0, Math.sin(c.roll / 2), 1])); c.p[0] = c.x; c.p[1] = y; c.p[2] = c.z;
  }
  limits(s, d) { const P = this.T.pit, lo = -this.T.A - this.T.I; if (d === undefined || d < P.wall - 1.4) return lo; const e = this.T.ds(s, 0); return e > P.a + 6 && e < P.b - 2 ? P.wall + .3 : lo; }
  walls(c, th, dt) {
    const T = this.T, W = T.W, lo = this.limits(c.s, c.d); if (c.d < W - 2.9 && c.d > lo + 2.9) return; const rx = -Math.cos(th), rz = Math.sin(th), fx = Math.sin(c.h), fz = Math.cos(c.h); let hit = 0;
    for (const a of [-1, 1]) for (const b of [-1, 1]) { const ox = fx * HL * a * .97 + fz * HW * b, oz = fz * HL * a * .97 - fx * HW * b, dd = c.d + ox * rx + oz * rz; const out = dd > W, inn = dd < lo; if (!out && !inn) continue; const sg = out ? -1 : 1, nx = rx * sg, nz = rz * sg, pen = out ? dd - W : lo - dd;
      c.x += nx * pen * .5; c.z += nz * pen * .5; const px = c.vx + c.r * oz, pz = c.vz - c.r * ox, vn = px * nx + pz * nz; if (vn >= 0) continue; hit = max(hit, -vn);
      const rn = oz * nx - ox * nz, jn = -(vn > -5 ? 1.02 : 1.18) * vn / (1 + rn * rn / IZ), tx = -nz, tz = nx, vtg = px * tx + pz * tz, rt = oz * tx - ox * tz, jt = clamp(-vtg / (1 + rt * rt / IZ), -.22 * jn, .22 * jn);
      c.vx += nx * jn + tx * jt; c.vz += nz * jn + tz * jt; c.r += (rn * jn + rt * jt) / IZ * (vn > -5 ? .22 : vn > -9 ? .6 : 1); c.spark = max(c.spark, clamp(abs(vtg) / 60, .15, 1) * (vn < -.8 ? 1 : .35)); c.sp[0] = b * HW; c.sp[1] = .35; c.sp[2] = a * HL * .95;
      if (vn < -2.5) { const m = -vn; this.hurt(c, [b * HW, .45, a * HL], [-b * .7, .05, -a * .7], m, 'wall'); if (m > 9.5 && this.R() < .5 * this.opt.flip * min(1, m / 16) && c.mode === DRIVE && c.speed > 28) { const v = c.speed; this.launch(c, 2.2 + m * .18, [nz * -(2.5 + this.R() * 2.5), (this.R() - .5) * 3, nx * (2.5 + this.R() * 2.5)]); } } }
    if (hit > .15 && this.tick % 10 === 0) this.ev({ type: 'scrape', c: c.i, m: hit });
  }
  hurt(c, l, n, m, by) { // m: speed change at the contact, m/s
    if (this.t - c.hitT < .05 && m < c.lastM) return; c.hitT = this.t; c.lastM = m; const D = this.opt.damage; if (!D) { this.ev({ type: 'hit', c: c.i, l, n, m: m * .3, by }); return; }
    c.dmg = min(1.6, c.dmg + max(0, m - 2) * .042 * (this.def.hit ?? 1) * D * (by === 'wall' ? .6 : 1) * (c.player ? .55 : 1) * (c.up || U0).armor); if (this.opt.tireLaps && m > 5 && abs(abs(l[2]) - 1.4) < .75 && abs(l[0]) > .6 && this.R() < .10) this.blow(c); this.ev({ type: 'hit', c: c.i, l, n, m, by });
    if (m > 7) { const R = this.R; if (l[2] > 1 && !(c.lost & 1) && R() < m / 26) this.lose(c, 0); if (l[2] < -1 && !(c.lost & 2) && R() < m / 20) this.lose(c, 1); if (l[2] > 1.6 && !(c.lost & 4) && R() < m / 22) this.lose(c, 2); if (l[2] < -1.6 && !(c.lost & 8) && R() < m / 24) this.lose(c, 3); if (m > 11 && R() < m / 45) this.lose(c, 4 + (l[2] < 0 ? 2 : 0) + (l[0] < 0 ? 1 : 0)); }
    if (m > 13 && this.R() < (m - 9) / 34) { c.fire = 1; } if (m > 17 && this.R() < (m - 13) / 40) { c.fire = 1; this.ev({ type: 'fireball', c: c.i }); }
    if (c.dmg > (c.player ? 1.05 : .8) && !c.out) { c.out = true; this.noteWreck(c); }
  }
  lose(c, b) { if (c.lost & (1 << b)) return; c.lost |= 1 << b; this.ev({ type: 'lose', c: c.i, b }); }
  noteWreck(c) { this.wreckT = this.t; this.wreckS = c.s; if (!c.collected) { c.collected = 1; this.ev({ type: 'wreck', c: c.i }); } }
  tumble(c, dt) {
    const T = this.T, p = c.p, v = c.v, w = c.w; v[1] -= G * dt; const sp = hyp(v[0], v[1], v[2]), dr = 1 - .0011 * sp * dt; v[0] *= dr; v[1] *= dr; v[2] *= dr;
    for (let i = 0; i < 3; i++) p[i] += v[i] * dt;
    const wm = hyp(w[0], w[1], w[2]); if (wm > 13) { const f = 13 / wm; w[0] *= f; w[1] *= f; w[2] *= f; } if (wm > 1e-4) { const a = min(wm, 13) * dt / 2, k = Math.sin(a) / wm; c.q = qnorm(qmul([w[0] * k, w[1] * k, w[2] * k, Math.cos(a)], c.q)); }
    c.x = p[0]; c.z = p[2]; const o = T.project(c.x, c.z, c.s, _o2), s = o[0], d = o[1], th = T.head(s), rx = -Math.cos(th), rz = Math.sin(th), tx = Math.sin(th), tz = Math.cos(th), W = T.W, lo = this.limits(s, d), grass = d < -T.A; const Hw = T.height(s, W); let touch = 0, best = 0, digs = 0;
    const app = (r, n, e, mu, pen, isBody, kind, l) => { const vp = cross(w, r); vp[0] += v[0]; vp[1] += v[1]; vp[2] += v[2]; const vn = dot(vp, n); const sl = min(pen, .35) * .22; p[0] += n[0] * sl; p[1] += n[1] * sl; p[2] += n[2] * sl; if (vn >= 0) return; const im = this.invI(c, r, n), j = -(1 + (vn < -2 ? e : 0)) * vn / (1 + im); let t = [vp[0] - n[0] * vn, vp[1] - n[1] * vn, vp[2] - n[2] * vn]; const tl = hyp(t[0], t[1], t[2]); if (tl > 1e-3) { t = [-t[0] / tl, -t[1] / tl, -t[2] / tl]; } const jt = tl > 1e-3 ? min(mu * j, tl / (1 + this.invI(c, r, t))) : 0;
      const J = [n[0] * j + t[0] * jt, n[1] * j + t[1] * jt, n[2] * j + t[2] * jt]; v[0] += J[0]; v[1] += J[1]; v[2] += J[2]; this.applyW(c, r, J);
      if (isBody && tl > 6 && kind !== 'dirt') { const q = min(1, tl / 45) * (kind === 'fence' ? 1 : .8); if (q > best) { best = q; c.sp[0] = l[0]; c.sp[1] = l[1] + .5; c.sp[2] = l[2]; } }
      if (kind === 'dirt' && tl > 8) digs = max(digs, min(1, tl / 35)); if (vn < -4.2) { const nl = qinv(c.q, n, [0, 0, 0]); this.hurt(c, [l[0], l[1] + .5, l[2]], nl, -vn * .8, kind); } };
    for (let i = 0; i < CP.length; i++) { const l = CP[i], r = qrot(c.q, l, [0, 0, 0]), px = p[0] + r[0], py = p[1] + r[1], pz = p[2] + r[2], dd = d + r[0] * rx + r[2] * rz, ds = s + r[0] * tx + r[2] * tz, body = i > 3; const wheel = i < 4 && (c.lost & (1 << (4 + (l[2] < 0 ? 2 : 0) + (l[0] < 0 ? 1 : 0)))); if (wheel) continue;
      const H = T.height(ds, clamp(dd, lo, W)), sl = T.slope(ds, clamp(dd, lo, W)), nn = hyp(1, sl), n = [-rx * sl / nn, 1 / nn, -rz * sl / nn], pen = (H - py) * n[1]; if (pen > 0) { touch++; app(r, n, grass ? .12 : .24, grass ? .75 : (body ? .42 : .7), pen, body, grass ? 'dirt' : 'road', l); }
      if (dd > W) { const hi = py - Hw, fence = hi > 1.1; if (hi < 7.5) app(r, [-rx, 0, -rz], fence ? .3 : .22, fence ? .55 : .3, dd - W, true, fence ? 'fence' : 'wall', l); else app(r, [-rx, 0, -rz], .2, .1, dd - W, false, 'air', l); if (fence && hi < 7.5 && this.tick % 4 === 0) this.ev({ type: 'fence', c: c.i, p: [px, py, pz], m: hyp(v[0], v[2]) }); }
      else if (dd < lo) app(r, [rx, 0, rz], .2, .3, lo - dd, true, 'wall', l); }
    c.air = touch ? 0 : c.air + dt; w[0] *= 1 - .15 * dt; w[1] *= 1 - .15 * dt; w[2] *= 1 - .15 * dt; if (touch > 2) { const f = 1 - 1.1 * dt; w[0] *= f; w[1] *= f; w[2] *= f; }
    c.spark += (best - c.spark) * (best > c.spark ? .6 : .06); c.speed = hyp(v[0], v[2]); c.vx = v[0]; c.vz = v[2]; c.slip = touch ? min(.6, c.speed / 45) : c.slip * .985; c.grass = grass && touch > 0; if (digs > .25 && this.tick % 5 === 0) this.ev({ type: 'dirt', c: c.i, m: digs });
    const f = qrot(c.q, [0, 0, 1], [0, 0, 0]), u = qrot(c.q, [0, 1, 0], [0, 0, 0]); c.h = Math.atan2(f[0], f[2]); const e = c.speed + hyp(w[0], w[1], w[2]);
    if (u[1] > .86 && touch && abs(v[1] - 0) < 9 && hyp(w[0], w[2]) < 1.1) { c.still += dt; if (c.still > .16) { c.mode = DRIVE; c.r = w[1]; c.still = 0; c.roll = c.pitch = c.rollv = c.pitchV = 0; c.y = T.height(c.s, c.d); c.spun = true; c.landT = this.t; } }
    else if (e < .9 && touch > 1) { c.still += dt; if (c.still > .5) c.mode = REST; } else c.still = 0;
  }
  invI(c, r, n) { const l = qinv(c.q, cross(r, n), [0, 0, 0]); return l[0] * l[0] / IX3 + l[1] * l[1] / IY3 + l[2] * l[2] / IZ3; }
  applyW(c, r, J) { const l = qinv(c.q, cross(r, J), [0, 0, 0]); l[0] /= IX3; l[1] /= IY3; l[2] /= IZ3; const o = qrot(c.q, l, [0, 0, 0]); c.w[0] += o[0]; c.w[1] += o[1]; c.w[2] += o[2]; }
  collide() {
    const cs = this.cars, n = cs.length; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = cs[i], b = cs[j]; if (a.ghost || b.ghost || (a.pit && b.pit)) continue; if ((a.pit || b.pit) && min(a.d, b.d) < -this.T.A * .3) continue; const dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > 28) continue; if (a.mode === REST && b.mode === REST) continue;
      if (a.mode === DRIVE && b.mode === DRIVE) this.pair2(a, b, dx, dz); else this.pair3(a, b); }
  }
  pair2(a, b, dx, dz) {
    // oriented boxes, separating axis test, then one impulse at the middle of the overlap
    const ax = [[Math.sin(a.h), Math.cos(a.h)], [Math.cos(a.h), -Math.sin(a.h)], [Math.sin(b.h), Math.cos(b.h)], [Math.cos(b.h), -Math.sin(b.h)]]; let bp = 1e9, bn = null;
    for (let i = 0; i < 4; i++) { const u = ax[i], ea = HL * abs(ax[0][0] * u[0] + ax[0][1] * u[1]) + HW * abs(ax[1][0] * u[0] + ax[1][1] * u[1]), eb = HL * abs(ax[2][0] * u[0] + ax[2][1] * u[1]) + HW * abs(ax[3][0] * u[0] + ax[3][1] * u[1]), d = dx * u[0] + dz * u[1], pen = ea + eb - abs(d); if (pen <= 0) return; if (pen < bp) { bp = pen; const s = d < 0 ? -1 : 1; bn = [u[0] * s, u[1] * s]; } }
    let cx = 0, cz = 0, k = 0; const corners = (p, f, l, o, fo, lo) => { for (const e of [-1, 1]) for (const g of [-1, 1]) { const X = p.x + f[0] * HL * e + l[0] * HW * g, Z = p.z + f[1] * HL * e + l[1] * HW * g, rx = X - o.x, rz = Z - o.z; if (abs(rx * fo[0] + rz * fo[1]) <= HL + .03 && abs(rx * lo[0] + rz * lo[1]) <= HW + .03) { cx += X; cz += Z; k++; } } }; corners(a, ax[0], ax[1], b, ax[2], ax[3]); corners(b, ax[2], ax[3], a, ax[0], ax[1]);
    if (k) { cx /= k; cz /= k; } else { cx = (a.x + b.x) / 2; cz = (a.z + b.z) / 2; }
    const [nx, nz] = bn, m = min(bp, .5) * .45; a.x -= nx * m; a.z -= nz * m; b.x += nx * m; b.z += nz * m;
    const ra = [cx - a.x, cz - a.z], rb = [cx - b.x, cz - b.z], rvx = b.vx + b.r * rb[1] - a.vx - a.r * ra[1], rvz = b.vz - b.r * rb[0] - a.vz + a.r * ra[0], vn = rvx * nx + rvz * nz; if (vn >= 0) return;
    const ca = ra[1] * nx - ra[0] * nz, cb = rb[1] * nx - rb[0] * nz, pk = a.pit || b.pit ? 1 : 0, soft = pk ? .12 : vn > -3 ? .55 : 1, jn = (pk ? .5 : 1) * -(1 + (vn < -4 ? .18 : 0)) * vn / (2 + (ca * ca + cb * cb) * soft / IZ), tx = -nz, tz = nx, vt = rvx * tx + rvz * tz, ta = ra[1] * tx - ra[0] * tz, tb = rb[1] * tx - rb[0] * tz, jt = clamp(-vt / (2 + (ta * ta + tb * tb) / IZ), -.25 * jn, .25 * jn);
    const Jx = nx * jn + tx * jt, Jz = nz * jn + tz * jt; a.vx -= Jx; a.vz -= Jz; b.vx += Jx; b.vz += Jz; a.r -= (ra[1] * Jx - ra[0] * Jz) / IZ * soft; b.r += (rb[1] * Jx - rb[0] * Jz) / IZ * soft;
    if (jn > .25 && a.player | b.player && this.t - (this.rubT || 0) > .09) { this.rubT = this.t; this.ev({ type: 'rub', c: a.i, o: b.i, m: jn }); }
    if (jn > (pk ? 6 : 1.6)) { const la = this.toLocal(a, ra), lb = this.toLocal(b, rb), na = this.toLocal(a, [-nx, -nz]), nb = this.toLocal(b, [nx, nz]); this.hurt(a, [la[0], .45, la[1]], [na[0], .08, na[1]], jn * 1.7, 'car'); this.hurt(b, [lb[0], .45, lb[1]], [nb[0], .08, nb[1]], jn * 1.7, 'car');
      a.by = b.i; b.by = a.i; if (a.player !== b.player) { const o = a.player ? b : a; if (o.pay <= 0) this.wrong(o, min(.5, jn * .05)); else o.gr *= .5; } for (const c of [a, b]) if (!c.player && jn > (a.whim > 0 || b.whim > 0 ? .8 : 2.6)) { c.upset = this.t + .35 + jn * .07; c.r += (this.R() - .5) * jn * .22; const o = c === a ? b : a; if (jn > (o.player ? this.opt.hook ?? 3 : o.whim > 0 || c.whim > 0 ? .8 : 2) && (o.whim > 0 || c.whim > 0 || o.spun || o.out || o.player || abs(o.beta) > .3) && this.R() < (.35 + jn * .06) * (this.opt.chain ?? 1)) { c.spun = true; c.r += (this.R() < .5 ? -1 : 1) * (1 + this.R() * 1.6); if (o.player) this.wrong(c, .5); } } if (a.player || b.player) this.ev({ type: 'contact', c: a.i, o: b.i, m: jn });
      if (jn > 4.2 && this.opt.flip > 0) for (const [c, ang, o] of [[a, a.beta, b], [b, b.beta, a]]) if (c.mode === DRIVE && c.speed + o.speed > 45 && this.R() < (jn - 3) * .045 * this.opt.flip * (.35 + abs(Math.sin(ang)))) { const sg = c === a ? -1 : 1; this.launch(c, 2.4 + jn * .22, [nz * sg * (1.5 + jn * .2), (this.R() - .5) * 3, -nx * sg * (1.5 + jn * .2)]); break; } }
  }
  toLocal(c, r) { const f = Math.sin(c.h), g = Math.cos(c.h); return [r[0] * g - r[1] * f, r[0] * f + r[1] * g]; }
  pair3(a, b) { // sphere chains, used as soon as either car is off its wheels
    let best = 0, bi = 0, bj = 0, bd = null; const pa = _pa, pb = _pb; for (let k = 0; k < 3; k++) { this.sph(a, k, pa[k]); this.sph(b, k, pb[k]); }
    const R2 = 1.62; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = pb[j][0] - pa[i][0], y = (pb[j][1] - pa[i][1]) * 1.25, z = pb[j][2] - pa[i][2], d = hyp(x, y, z); if (R2 - d > best) { best = R2 - d; bi = i; bj = j; bd = [x / (d || 1), y / (d || 1), z / (d || 1)]; } }
    if (!bd) return; const n = bd, ga = a.mode === DRIVE, gb = b.mode === DRIVE, va = ga ? [a.vx, a.vy * 0, a.vz] : a.v, vb = gb ? [b.vx, b.vy * 0, b.vz] : b.v; if (a.mode === REST) a.mode = TUMBLE; if (b.mode === REST) b.mode = TUMBLE;
    const mv = (c, s, g) => { const k = best * .3 * s; if (g) { c.x += n[0] * k; c.z += n[2] * k; } else { c.p[0] += n[0] * k; c.p[1] += n[1] * k; c.p[2] += n[2] * k; c.x = c.p[0]; c.z = c.p[2]; } }; mv(a, -1, ga); mv(b, 1, gb);
    const mid = [(pa[bi][0] + pb[bj][0]) / 2, (pa[bi][1] + pb[bj][1]) / 2, (pa[bi][2] + pb[bj][2]) / 2], ra = [mid[0] - pa[1][0], mid[1] - pa[1][1], mid[2] - pa[1][2]], rb = [mid[0] - pb[1][0], mid[1] - pb[1][1], mid[2] - pb[1][2]]; const wa = ga ? [0, a.r, 0] : a.w, wb = gb ? [0, b.r, 0] : b.w, ua = cross(wa, ra), ub = cross(wb, rb), rv = [vb[0] + ub[0] - va[0] - ua[0], vb[1] + ub[1] - va[1] - ua[1], vb[2] + ub[2] - va[2] - ua[2]], vn = dot(rv, n); if (vn >= 0) return;
    const j = -1.2 * vn / (2 + this.invI(a, ra, n) + this.invI(b, rb, n)); let t = [rv[0] - n[0] * vn, rv[1] - n[1] * vn, rv[2] - n[2] * vn]; const tl = hyp(t[0], t[1], t[2]) || 1, jt = min(.3 * j, tl * .25); const J = [n[0] * j - t[0] / tl * jt, n[1] * j - t[1] / tl * jt, n[2] * j - t[2] / tl * jt], Jm = [-J[0], -J[1], -J[2]];
    const ap = (c, r, K, g) => { if (g) { c.vx += K[0]; c.vz += K[2]; c.r += clamp((r[2] * K[0] - r[0] * K[2]) / IZ, -4, 4); } else { c.v[0] += K[0]; c.v[1] += K[1]; c.v[2] += K[2]; this.applyW(c, r, K); } }; ap(a, ra, Jm, ga); ap(b, rb, J, gb);
    if (j > 2) for (const [c, r, K] of [[a, ra, Jm], [b, rb, J]]) { const l = qinv(c.q, r, [0, 0, 0]), nl = qinv(c.q, K, [0, 0, 0]), q = hyp(nl[0], nl[1], nl[2]) || 1; this.hurt(c, [clamp(l[0], -1, 1), clamp(l[1] + .5, .1, 1.2), clamp(l[2], -2.4, 2.4)], [nl[0] / q, nl[1] / q, nl[2] / q], j, 'car'); if (c.mode === DRIVE && j > 7 && this.R() < .22 * this.opt.flip) this.launch(c, 2 + j * .2, [(this.R() - .5) * 5, (this.R() - .5) * 4, (this.R() - .5) * 5]); }
  }
  sph(c, k, o) { const u = qrot(c.q, [0, c.mode === DRIVE ? .55 : .05, (k - 1) * 1.55], o); o[0] += c.mode === DRIVE ? c.x : c.p[0]; o[1] += c.mode === DRIVE ? c.y : c.p[1]; o[2] += c.mode === DRIVE ? c.z : c.p[2]; return o; }
  origin(c, o) { if (c.mode === DRIVE) { o[0] = c.x; o[1] = c.y; o[2] = c.z; } else { qrot(c.q, [0, -.5, 0], o); o[0] += c.p[0]; o[1] += c.p[1]; o[2] += c.p[2]; } return o; }
  snapshot() { return JSON.stringify({ t: this.t, tick: this.tick, flag: this.flag, fin: this.finished, wt: this.wreckT, cars: this.cars.map(c => { const o = {}; for (const k in c) if (k !== 'drv' && k !== 'in') o[k] = c[k]; return o; }) }); }
  restore(j) { const o = JSON.parse(j); this.t = o.t; this.tick = o.tick; this.flag = o.flag; this.finished = o.fin; this.wreckT = o.wt; o.cars.forEach((c, i) => Object.assign(this.cars[i], c)); this.rank(); }
}
const T0 = s => s.T.L, lerp = (a, b, t) => a + (b - a) * clamp(t, 0, 1), _o = [0, 0], _o2 = [0, 0], _gap = [], _spd = [], _blk = [], _pa = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], _pb = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];

Object.assign(Sim.prototype, Strategy, Brain);
