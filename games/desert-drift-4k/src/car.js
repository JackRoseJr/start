/* How a car drives: Desert Drift's own handling, number for number, now over real ground.
   Positions and speeds are in the original's pixels (11 to the metre). Produced by Jack Orville Rose Jr. */
import { wrapA } from './track.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, mod = (a, n) => ((a % n) + n) % n;
const DRAG = .12, OFF_DRAG = .55, WATER_DRAG = 2.2, BOOST = 520, BOOST_TOP = 1.25, DRAIN = .38, SLOPE = 520;
export const PX = 11, GRAV = 21;

export class Car {
  constructor(d, race) {
    this.race = race; this.d = d; this.id = d.id; this.name = d.name; this.style = d.style; this.color = d.color; this.accent = d.accent;
    this.maxSpeed = d.max_speed; this.engine = d.engine; this.brakeF = d.brake; this.reverse = 200; this.grip = d.grip; this.driftGrip = d.drift_grip; this.steerRate = d.steer; this.offroad = d.offroad; this.mass = d.mass; this.len = d.length; this.wid = d.width; this.radius = d.length * .42;
    this.x = this.y = this.rot = this.vx = this.vy = this.av = 0; this.steer = this.throttle = this.brake = 0; this.hand = this.boostIn = false; this.vsteer = 0;
    this.frozen = true; this.drifting = this.off = this.water = this.boosting = this.air = false; this.slip = this.vf = 0; this.boost = .3; this.crashCool = 0;
    this.offset = 0; this.dist = 0; this.next = this.last = 0; this.started = this.finished = false; this.laps = 0; this.finishTime = this.lapStart = this.bestLap = this.lastLap = 0; this.progress = -1; this.place = 1; this.wrong = this.stuck = 0;
    this.pending = this.driftTime = this.grace = 0; this.mult = 1; this.driftTotal = 0; this.bestChain = 0; this.h = 0; this.vh = 0; this.airTime = 0; this.driver = null; this.isPlayer = false; this.tilt = [0, 0];
  }
  put(x, y, rot) { this.x = x; this.y = y; this.rot = rot; this.h = this.race.ground.h(x / PX, y / PX); this.vh = 0; this.air = false; }
  get speed() { return Math.hypot(this.vx, this.vy); }
  step(dt) {
    this.crashCool = Math.max(this.crashCool - dt, 0); const R = this.race, n = R.track.near(this.x, this.y, this.offset); this.offset = n[0]; this.dist = n[1]; this.off = this.dist > R.track.half + 8; const wet = R.scatter.inPool(this.x, this.y); if (wet && !this.water && this.speed > 150) R.on('splash', this); this.water = wet;
    if (this.driver) this.driver.update(this, dt);
    if (this.frozen) { this.vx = this.vy = this.vf = 0; this.vsteer = lerp(this.vsteer, this.steer, .3); return; }
    this.move(dt); this.fly(dt); this.score(dt);
  }
  move(dt) {
    const c = Math.cos(this.rot), s = Math.sin(this.rot), speed = this.speed, air = this.air && this.airTime > .07, touch = air ? .3 : 1; let vf = this.vx * c + this.vy * s, vl = -this.vx * s + this.vy * c;
    let g = 1, top = this.maxSpeed, extra = 0; if (this.off) { g = lerp(.55, .9, this.offroad); top *= lerp(.5, .82, this.offroad); extra = OFF_DRAG * (1.2 - this.offroad); } if (this.water) { extra += WATER_DRAG; top *= .45; }
    const was = this.boosting; this.boosting = this.boostIn && this.boost > 0 && vf > -10; if (this.boosting && !was) this.race.on('boost', this); if (this.boosting) { this.boost = Math.max(this.boost - DRAIN * dt, 0); top *= BOOST_TOP; }
    let a = 0; if (this.throttle > 0 && vf < top) a += this.engine * this.throttle * (1 - clamp(vf / top, 0, 1) * .8);
    if (this.brake > 0) { if (vf > 20) a -= this.brakeF * this.brake; else if (vf > -this.reverse) a -= this.engine * .6 * this.brake; }
    if (this.boosting) a += BOOST; a *= touch; a -= vf * (DRAG + (air ? 0 : extra)); if (vf > top && !air) a -= (vf - top) * 2.5; if (this.throttle <= 0 && this.brake <= 0 && !air) a -= Math.sign(vf) * Math.min(Math.abs(vf) / dt, 70);
    if (!air) { const gr = this.race.ground.slope(this.x / PX, this.y / PX), k = SLOPE / this.mass; a -= k * (gr[0] * c + gr[1] * s); vl -= k * (-gr[0] * s + gr[1] * c) * dt * .5; }
    vf += a * dt; if (this.hand && !air) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 110 * dt);
    this.slip = speed > 40 ? wrapA(Math.atan2(this.vy, this.vx) - this.rot) : 0;
    if (this.hand && vf > 140) this.drifting = true; else if (!this.drifting && Math.abs(this.steer) > .85 && vf > this.maxSpeed * .75 && Math.abs(this.slip) > .12) this.drifting = true;
    if (this.drifting && !this.hand && (Math.abs(this.slip) < 7 * Math.PI / 180 || speed < 110)) this.drifting = false;
    const gn = (this.drifting ? this.driftGrip : this.grip) * g * (air ? .04 : 1), lost = vl * (1 - Math.exp(-gn * dt)); vl -= lost; if (this.drifting && this.throttle > 0) vf += Math.abs(lost) * .45;
    const sf = clamp(Math.abs(vf) / 170, 0, 1), hs = lerp(1, .62, clamp(Math.abs(vf) / this.maxSpeed, 0, 1)), dir = vf >= -5 ? 1 : -1; let tw = this.steer * this.steerRate * sf * hs * dir, resp = 10;
    if (this.drifting) { tw = this.steer * this.steerRate * 1.15 * sf + this.slip * .6; resp = 6; } if (air) resp = .8;
    this.av = lerp(this.av, tw, 1 - Math.exp(-resp * dt)); this.rot += this.av * dt; this.vsteer = lerp(this.vsteer, this.steer, 1 - Math.exp(-12 * dt));
    this.vx = c * vf - s * vl; this.vy = s * vf + c * vl; this.vf = vf; this.x += this.vx * dt; this.y += this.vy * dt;
  }
  /* new: crests can lift the car, and it comes down again */
  fly(dt) {
    const g = this.race.ground.h(this.x / PX, this.y / PX);
    if (this.air) { this.airTime += dt; this.vh -= GRAV * dt; this.h += this.vh * dt; if (this.h <= g) { const hit = (g - this.h) / dt * .15 - this.vh; this.h = g; this.air = false; if (this.airTime > .22) this.race.on('land', this, hit); this.airTime = 0; this.vh = 0; } }
    else { const up = (g - this.h) / dt, fall = this.vh - GRAV * dt; if (this.vh > 1.6 && up < fall - 2.4 && this.speed > 220) { this.air = true; this.airTime = 0; this.vh = Math.min(this.vh, 5.2); this.h += this.vh * dt; if (this.h < g) this.h = g; } else { this.h = g; this.vh = lerp(this.vh, up, .5); } }
  }
  score(dt) {
    const speed = this.speed, deg = Math.abs(this.slip) * 180 / Math.PI;
    if (speed > 160 && deg > 12 && deg < 110 && this.vf > 0) { this.driftTime += dt; this.grace = .55; this.mult = Math.min(1 + Math.floor(this.driftTime / 1.5), 5); this.pending += speed * .5 * clamp(deg / 35, .4, 1.6) * this.mult * dt * (this.off ? .6 : 1); }
    else if (this.pending > 0) { this.grace -= dt; if (this.grace <= 0) this.bank(); }
  }
  bank() { const p = Math.floor(this.pending), m = this.mult; this.driftTotal += p; this.bestChain = Math.max(this.bestChain, p); this.boost = Math.min(this.boost + p / 4000, 1); this.pending = this.driftTime = 0; this.mult = 1; if (p > 0) this.race.on('bank', this, p, m); }
  fail() { if (this.pending > 1) { const p = Math.floor(this.pending); this.pending = this.driftTime = 0; this.mult = 1; this.race.on('fail', this, p); } }
  impact(nx, ny, push, rest = .3) {
    this.x += nx * push; this.y += ny * push; const vn = this.vx * nx + this.vy * ny; if (vn >= 0) return 0; this.vx = (this.vx - nx * vn * (1 + rest)) * .9; this.vy = (this.vy - ny * vn * (1 + rest)) * .9; const hit = -vn; this.av += (Math.random() * 4 - 2) * clamp(hit / 400, 0, 1);
    if (hit > 150 && this.crashCool <= 0) { this.crashCool = .5; this.fail(); this.race.on('crash', this, hit, nx, ny); } return hit;
  }
  respawn() { const T = this.race.track, o = this.started ? T.gates[this.last] : T.length - 60, p = T.at(o), t = T.tan(o); this.vx = this.vy = this.av = this.vf = 0; this.drifting = false; this.fail(); this.stuck = this.wrong = 0; this.put(p[0], p[1], Math.atan2(t[1], t[0])); this.offset = mod(o, T.length); this.race.on('respawn', this); }
  advance(time, dt) {
    const T = this.race.track, G = T.gates, n = G.length, L = T.length, d = mod(this.offset - G[this.next] + L / 2, L) - L / 2; if (d >= 0 && d < 220 && this.dist < T.width * 2.5) this.gate(time);
    const frac = clamp(1 - mod(G[this.next] - this.offset, L) / (L / n), 0, 1); this.progress = this.started ? this.laps * n + (this.next > 0 ? this.next - 1 : n - 1) + frac : frac - 1;
    const t = T.tan(this.offset); if (this.vx * t[0] + this.vy * t[1] < -60 && !this.frozen) this.wrong += dt; else this.wrong = Math.max(this.wrong - dt * 2, 0);
    if (!this.frozen && this.speed < 25 && this.throttle > .5) this.stuck += dt; else this.stuck = 0;
  }
  gate(time) {
    const n = this.race.track.gates.length, g = this.next; this.last = g;
    if (g === 0) { if (!this.started) { this.started = true; this.lapStart = time; } else { this.laps++; this.lastLap = time - this.lapStart; this.lapStart = time; if (!this.bestLap || this.lastLap < this.bestLap) this.bestLap = this.lastLap; this.race.on('lap', this, this.laps, this.lastLap); } this.next = 1; } else this.next = (g + 1) % n;
    this.race.on('gate', this, g);
  }
}

/* The rivals */
export class Rival {
  constructor(skill = .95, rnd = Math.random) { this.skill = skill; this.band = 1; this.rnd = rnd; const r = (a, b) => a + (b - a) * rnd(); this.r = r; this.style = r(.2, .9); this.lane = r(-.3, .3); this.laneTo = 0; this.laneT = this.stuckT = this.revT = this.offT = 0; }
  update(c, dt) {
    const T = c.race.track, speed = c.vf; this.laneT -= dt; if (this.laneT <= 0) { this.laneTo = this.r(-.35, .35); this.laneT = this.r(2, 5); } const st = dt * .25; this.lane += clamp(this.laneTo - this.lane, -st, st);
    const look = 110 + Math.max(speed, 0) * .4, o = c.offset + look, p = T.at(o), n = T.nor(o), tx = p[0] + n[0] * this.lane * T.half - c.x, ty = p[1] + n[1] * this.lane * T.half - c.y, ang = wrapA(Math.atan2(ty, tx) - c.rot), a = T.tan(c.offset + 40), b = T.tan(c.offset + 40 + look * 1.6), bend = Math.abs(Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]));
    const want = c.maxSpeed * this.skill * this.band * clamp(1.12 - bend * .62, .42, 1); let steer = clamp(ang * 2.4, -1, 1), thr = 0, brk = 0; if (speed < want) thr = 1; else if (speed > want + 45) brk = clamp((speed - want) / 160, .25, 1); else thr = .35;
    let hand = this.style > .35 && bend > .45 && speed > 300 && Math.abs(ang) > .18 * (1.5 - this.style), boost = c.boost > .35 && bend < .22 && speed > 220;
    if (!c.frozen && Math.abs(speed) < 35) this.stuckT += dt; else this.stuckT = 0; if (this.stuckT > 1.4) { this.revT = 1.1; this.stuckT = 0; } if (this.revT > 0) { this.revT -= dt; thr = 0; brk = 1; steer = -Math.sign(ang); hand = boost = false; }
    if (c.dist > T.width * 3) { this.offT += dt; if (this.offT > 3) { this.offT = 0; c.respawn(); } } else this.offT = 0;
    c.steer = steer; c.throttle = thr; c.brake = brk; c.hand = hand; c.boostIn = boost;
  }
}
