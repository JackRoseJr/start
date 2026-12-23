// Race strategy: tires, fuel, engine heat, blowouts, pit road, stages, grudges. Mixed into Sim.
const abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot, clamp = (x, a, b) => x < a ? a : x > b ? b : x, sm = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
export const STOP = { 4: 7.4, 2: 4.3, 0: 0, fuel: 5.6, jack: .5 };
export const Strategy = {
  // ---- wear and tear, every physics step
  wear(c, v, dt, grass) {
    const o = this.opt, L = this.T.L, dist = v * dt / L, u = c.up || U0; if (o.tireLaps) { const abuse = 1 + c.slip * 14 + (abs(c.beta) > .1 && v > 20 ? 1.5 : 0); c.tire = min(1.5, c.tire + dist / o.tireLaps * abuse * u.wear); }
    if (o.fuelLaps && !c.fin) { c.fuel = max(0, c.fuel - dist / o.fuelLaps * (.22 + .86 * c.thr) * (1 - .2 * c.draft)); if (c.fuel <= 0 && !c.dry) { c.dry = 1; this.ev({ type: 'dry', c: c.i }); } }
    if (o.heat) { const g = c.nose, hot = g < 7.4 && c.thr > .5 ? .034 * u.heat : g < 14 ? .004 : -.055; c.heat = clamp(c.heat + (hot + (c.lost & 5 ? .012 : 0)) * dt * (c.player ? 1 : .8), .3, 1.15); if (c.heat > .96 && !c.boil) { c.boil = 1; this.ev({ type: 'boil', c: c.i }); } if (c.heat < .75) c.boil = 0; }
    if (c.tire > 1.02 && !c.flat && v > 30 && this.R() < dt * (c.tire - 1) * .5) this.blow(c);
    if (c.flat) { c.spark = max(c.spark, .5 * min(1, v / 40)); c.sp[0] = -.9; c.sp[1] = .06; c.sp[2] = 1.4; }
  },
  blow(c) { if (c.flat || c.out) return; c.flat = 1; this.ev({ type: 'flat', c: c.i }); if (!c.pit && this.opt.pits && this.lapsLeft(c) > .4) c.call = { tires: 4, fuel: true, fix: true }; },
  gripOf(c) { const t = c.tire; return (1.025 - .17 * Math.pow(min(t, 1.3), 1.45)) * (c.flat ? .74 : 1) * (c.up || U0).grip * (this.opt.grip ?? 1); },
  powerOf(c) { return (c.fuel <= 0 && this.opt.fuelLaps ? .0 : 1) * (1 - .55 * clamp((c.heat - .86) / .29, 0, 1) * .3) * (c.flat ? .72 : 1) * (c.up || U0).P; },
  lapsLeft(c) { return this.lapsTotal - c.prog / this.T.L; },
  // ---- strategy brain for the field
  plan(c) {
    if (!this.opt.pits || c.pit || c.call || c.out || this.pace || c.fin) return; const o = this.opt, left = this.lapsLeft(c), jit = ((c.i * 7) % 5) * .14, fuel = o.fuelLaps ? c.fuel * o.fuelLaps : 99, need = o.fuelLaps && fuel < left - .05 && fuel < 1.05 + jit, worn = o.tireLaps && c.tire > .93 - jit * .2 && left > 1.6; if (need || worn) { c.call = { tires: left * 1 / (o.tireLaps || 99) > .55 || c.tire > .8 ? 4 : left > 1.5 ? 2 : 0, fuel: true, fix: c.dmg > .15 }; }
  },
  serviceTime(c, w) { const u = c.up || U0; return (max(STOP[w.tires || 0], w.fuel && this.opt.fuelLaps ? STOP.fuel * (1 - c.fuel) + .6 : 0) + (w.fix ? min(6, c.dmg * 7) : 0) + STOP.jack) * u.crew * (c.player ? 1 : .96 + this.R() * .16 + (this.R() < .05 ? .35 : 0)); },
  service(c, w) { if (w.tires) c.tire = w.tires === 4 ? 0 : c.tire * .45; if (w.fuel) { c.fuel = 1; c.dry = 0; } c.heat = .35; c.flat = 0; if (w.fix) { c.dmg = max(0, c.dmg * .28 - .02); c.lost = 0; this.ev({ type: 'repair', c: c.i }); } else if (w.tires) c.lost &= 15; c.stops = (c.stops || 0) + 1; c.call = null; },
  // ---- pit road: a kinematic lane from turn-four exit to turn one
  pitE(c) { return this.T.ds(c.s, 0); },
  pitTry(c) { // commit when the car reaches the approach low enough on the track
    const P = this.T.pit, e = this.pitE(c); if (!c.call || c.pit || c.out || c.mode || this.pace || c.fin) return; const e0 = P.a - P.ramp - P.app; if (e < e0 || e > e0 + 60) { c.missed = 0; return; } if (this.lapsLeft(c) < .25 && !c.flat && c.fuel > 0 && !c.player) { c.call = null; return; }
    if (c.d > this.T.W * .62 && !c.missed) { if (c.player) this.ev({ type: 'missed', c: c.i }); c.missed = 1; } if (c.d > this.T.W * .62 || c.d < -this.T.A - 1) return; c.pit = { ph: 'in', d0: c.d, e0: e, st: P.b - 12 - (c.stall ?? c.i) * P.gap, t: 0, w: c.call, v: c.speed }; this.ev({ type: 'pitin', c: c.i });
  },
  pitPath(e, p) { const P = this.T.pit, A = this.T.A; if (p.ph === 'out') { const s1 = P.b; if (e < p.st + P.gap * 1.2) return P.stall + (P.lane - P.stall) * sm((e - p.st) / (P.gap * 1.2)); if (e < s1) return P.lane; return P.lane + (1.7 - P.lane) * sm((e - s1) / (P.ramp + P.app * .3)); }
    const r0 = P.a - P.ramp; if (e < r0) return p.d0 + (-A * .55 - p.d0) * sm((e - p.e0) / max(20, (r0 - p.e0) * .75)); if (e < P.a) return -A * .55 + (P.lane + A * .55) * sm((e - r0) / P.ramp); if (e < p.st - P.gap * 1.25) return P.lane; return P.lane + (P.stall - P.lane) * sm((e - (p.st - P.gap * 1.25)) / (P.gap * 1.05)); },
  pitDrive(c, dt) {
    const T = this.T, P = T.pit, p = c.pit, e = this.pitE(c); let vt = P.v; c.spark *= .9; c.slip *= .95; c.fire = 0;
    if (p.ph === 'stop') { p.t += dt; if (c.in.thr < .3 && p.t > .3) p.arm = 1; c.speed = c.vx = c.vz = 0; c.thr = 0; c.brk = 1; const u = p.t / p.dur; p.jack = u < 1 && p.w.tires ? (u < .5 ? 1 : -1) * sm(min(p.t, p.dur - p.t) * 4) : 0; c.roll = p.jack * .055; if (p.t >= p.dur) { if (!p.done) { p.done = 1; this.service(c, p.w); this.ev({ type: 'pitdone', c: c.i, dur: p.dur }); } let clear = true; for (const o of this.cars) if (o !== c && o.pit && o.pit.ph !== 'stop' && !o.ghost) { const q = T.ds(o.s, c.s); if (q > -P.gap * 1.3 && q < 6 && abs(o.d - P.lane) < 2) clear = false; } const go = !c.player || this.autoPit || (p.arm && c.in.thr > .5) || (this.opt.autoThr && p.t > p.dur + .3) || p.t > p.dur + 1.1; if (clear && go) { p.ph = 'out'; c.roll = 0; if (c.player) { p.react = p.t - p.dur; this.ev({ type: 'pitgo', c: c.i, react: p.react }); } } } this.pitPose(c, e, dt); return; }
    if (p.ph === 'in') { const toA = P.a - e, toS = p.st - e; vt = toA > 0 ? Math.sqrt(P.v * P.v + 2 * 9.5 * toA) : P.v; if (toS < 60) vt = min(vt, Math.sqrt(max(0, 2 * 7 * (toS - .05)))); if (toS < .35 || (toS < 1.2 && p.v < .8)) { p.ph = 'stop'; p.t = 0; p.dur = this.serviceTime(c, p.w); p.v = 0; this.ev({ type: 'pitstop', c: c.i, dur: p.dur }); return this.pitPose(c, e, dt); } if (c.d > -1.2) vt = min(vt, this.vmax(c.s, 0) * .95); }
    else { if (e > P.b) vt = min(this.vmax(c.s, 0) * .92, 82); if (e > P.b + P.ramp + P.app * .3 - 3) { const v = p.v; c.pit = null; c.lane = 0; c.dt = this.def.lanes[0]; c.laneT = 3; c.hold = 1.8; c.ki = 0; c.spun = false; const th = T.head(c.s); c.h = th; c.vx = Math.sin(th) * v; c.vz = Math.cos(th) * v; c.r = T.curv(c.s) * v; c.speed = v; this.ev({ type: 'pitout', c: c.i }); return; } }
    for (const o of this.cars) { if (o === c || o.ghost || o.pit?.ph === 'stop' || (!o.pit && c.d < -2.4)) continue; const q = T.ds(o.s, c.s), ov = o.pit ? o.pit.v : o.speed; if (q > 0 && q < 40 && abs(o.d - c.d) < 2.1) vt = min(vt, max(0, ov + (q - 6.6) * (o.pit ? 1.6 : 1.1))); else if (!o.pit && p.ph === 'out' && e > P.b && c.d > -2.6 && q <= 0 && q > -7 && o.d < c.d + 2.6 && o.d > c.d - .6) vt = min(vt, max(18, ov - 5)); }
    const a = clamp((vt - p.v) * 5, -13, p.ph === 'out' && e < p.st + 25 ? 7.5 : 9); p.v = max(0, p.v + a * dt); c.thr = a > .5 ? 1 : 0; c.brk = a < -1 ? 1 : 0; if (p.ph === 'out' && e < p.st + 9) c.slip = max(c.slip, .55); const s = T.wrap(c.s + p.v * dt / max(.3, 1 + T.curv(c.s) * c.d)); c.s2 = s; this.pitPose(c, T.ds(s, 0), dt); c.speed = p.v;
  },
  pitPose(c, e, dt) { const T = this.T, d = this.pitPath(e, c.pit), s = T.wrap(e), q = T.pos(s, d), dd = (this.pitPath(e + 1, c.pit) - d); const th = T.head(s) - Math.atan(dd); c.vx = Math.sin(th) * c.pit.v; c.vz = Math.cos(th) * c.pit.v; c.steer = clamp((this.pitPath(e + 4, c.pit) - this.pitPath(e + 1, c.pit) - 3 * dd) * -.12, -.3, .3); c.x = q[0]; c.z = q[2]; c.h = th; c.r = 0; c.beta = 0; c.pitch *= .95; if (c.pit.ph !== 'stop') c.roll *= .95; c.grass = false; const o = c.d; c.d = d; const s0 = c.s; c.s = s; this.orient(c, dt); c.s = s0; c.d = o; if (c.pit.ph === 'stop' && c.pit.jack) { c.y += .06; c.p[1] += .06; } },
  // caution stops: everyone who wants service is already parked in the stall
  yellowStops(list) { for (const c of list) { const P = this.T.pit; c.fuel = max(c.fuel, .05); c.pit = { ph: 'stop', st: P.b - 12 - (c.stall ?? c.i) * P.gap, d0: 0, e0: 0, t: 0, w: c.call, v: 0, dur: 0 }; c.pit.dur = this.serviceTime(c, c.call); const T = this.T; c.s = T.wrap(c.pit.st); c.d = P.stall; c.mode = 0; c.speed = 0; c.spun = false; this.pitPose(c, c.pit.st, 0); } },
  // ---- grudges against the player
  wrong(a, amt) { a.gr = min(1.5, (a.gr || 0) + amt); if (a.gr > .55 && !a.told) { a.told = 1; this.ev({ type: 'angry', c: a.i }); } },
  payback(c) { const pl = this.pl; if (!pl || !(c.gr > .5) || pl.out || pl.pit || c.pit || this.pace || c.pay > 0) return; const e = this.T.ds(pl.s, c.s), l = pl.d - c.d; if (e > .5 && e < 11 && abs(l) < 3.4 && this.R() < .035 * c.gr * (.5 + c.ag) * (this.opt.payback ?? 1)) { c.pay = 1.5; this.ev({ type: 'payback', c: c.i }); } },
};
export const U0 = { P: 1, grip: 1, wear: 1, heat: 1, armor: 1, crew: 1, draft: 1 };
