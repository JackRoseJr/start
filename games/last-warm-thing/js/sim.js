// THE LAST WARM THING - simulation (no rendering in here, so it can be tested headless)
// Produced by Jack Orville Rose Jr
export const DT = 1 / 120;
export const R = 3.5;            // radius of the warm circle: one rule runs the whole game
const G = 26, RUN = 5.2, JUMP = 9.7, LG = 22, PW = 0.56, PH = 1.0;
export const THROW = { min: 5, max: 15, ang: 0.84, g: LG };
export const CHILL_TIME = 24;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const boxDist = (px, py, x0, x1, y0, y1) => Math.hypot(Math.max(x0 - px, 0, px - x1), Math.max(y0 - py, 0, py - y1));

export class Sim {
  constructor(level) { this.level = level; level.floor ??= -9; this.sparks = new Set(); this.deaths = 0; this.time = 0; this.reset(0); }

  reset(cp) {
    this.cp = cp;
    const L = this.level, c = L.cps[cp];
    this.ents = L.ents.map(e => ({ ...e }));
    this.ev = []; this.t = 0; this.on = {}; this.dead = null; this.deadT = 0; this.done = false; this.placed = 0;
    this.p = { x: c.x, y: c.y, w: PW, h: PH, vx: 0, vy: 0, face: 1, ground: true, on: null, state: 'walk', coyote: 0, buf: 0,
      carry: cp > 0 || !L.lantern, had: cp > 0 || !L.lantern, chill: 0, base: 0, bounce: false, duck: false, cart: null, charge: 0, charging: false, rope: null, ropeCd: 0, push: 0, climb: null, lift: false, gazeT: 0 };
    this.l = { x: c.x, y: c.y, w: 0.46, h: 0.62, vx: 0, vy: 0, free: false, ground: false, on: null, line: null, wet: 0 };
    if (!this.p.carry) { this.l.x = L.lantern.x; this.l.y = L.lantern.y; this.l.free = true; }
    for (const e of this.ents) {
      switch (e.t) {
        case 'crate': e.vx = 0; e.vy = 0; e.thaw = e.frozen ? 0 : 1; e.on = null; e.ground = true; break;
        case 'ice': e.melt = 0; break;
        case 'vine': e.grow = e.always ? 1 : 0; e.hold = 0; break;
        case 'bramble': e.grow = 0; break;
        case 'gate': e.open = 0; e.latched = false; break;
        case 'bridge': e.ext = 0; break;
        case 'lift': e.go = false; e.v = 0; e.k = e.k0 || 0; e.dir = e.d0 || 1; e.wait = 0; e.cx = e.x + (e.x2 - e.x) * e.k; e.cy = e.y + (e.y2 - e.y) * e.k; break;
        case 'pool': { const n = Math.round((e.x1 - e.x0) * 2); e.n = n; e.f = new Float32Array(n).fill(e.salt ? 0 : 1); break; }
        case 'raft': e.cx = e.x; break;
        case 'line': e.k = 0; e.goal = 0; e.has = false; break;
        case 'shiver': e.cx = e.x; e.cy = e.y; e.vx = 0; e.melt = 0; e.dir = 1; break;
        case 'icicle': e.st = 0; e.cy = e.y; e.vy = 0; e.tm = 0; break;
        case 'crusher': e.k = 0; break;
        case 'hush': e.active = false; e.fx = e.from; e.over = false; break;
        case 'rope': e.th = 0; e.om = 0; break;
        case 'glow': case 'shade': e.solid = e.t === 'shade' ? 1 : 0; break;
        case 'spark': e.got = this.sparks.has(e.id); break;
        case 'vent': e.pow = 0; break;
        case 'gaze': e.bx = e.x0; break;
        case 'boiler': case 'plate': case 'lens': e.v = 0; break;
        case 'brazier': e.lit = 0; break;
        case 'wick': e.tm = 0; break;
        case 'cap': e.grow = e.always ? 1 : 0; e.sq = 0; break;
        case 'icefall': e.grow = 1; e.wet = 0; break;
        case 'crumble': e.st = 0; e.tm = 0; break;
        case 'floe': e.sink = 0; break;
        case 'whale': e.cy = e.y; break;
        case 'moth': e.cx = e.x; e.awake = 0; break;
        case 'toad': e.vx = 0; e.vy = 0; e.w = 1; e.h = 0.85; e.wake = 0; e.past = e.dead = e.x < this.level.cps[this.cp].x; e.face = -1; break; // one already passed never follows you back to a checkpoint
        case 'scale': e.d = 0; e.P = [{ t: 'pan', x: e.xa, y: e.ya, w: e.w }, { t: 'pan', x: e.xb, y: e.yb, w: e.w }]; break;
        case 'sail': e.th = e.ph || 0; e.P = Array.from({ length: e.n }, () => ({ t: 'pan', x: 0, y: 0, w: e.w })); this.sail(e); break;
        case 'cart': e.used = false; e.cx = e.pts[0][0]; e.cy = e.pts[0][1]; e.vy = 0; e.v = 0; e.air = false; break;
        case 'bolt': e.hit = -9; e.warn = 0; break;
        case 'flood': e.on_ = false; e.cy = e.y0; break;
        case 'wind': e.g = 0; break;
      }
    }
    this.sources(); this.solids();
  }

  emit(t, x, y, o) { if (this.ev.length < 60) this.ev.push({ t, x, y, ...o }); }
  lx() { return this.p.carry ? this.p.x - this.p.face * 0.1 : this.l.x; }
  ly() { return this.p.carry ? this.p.y + 0.55 : this.l.y + 0.3; }
  // every flame in the world obeys the same rule: the lantern, lit braziers, burning wicks, and whatever a lens throws
  sources() {
    const s = this.src = []; if (this.p.had) s.push({ x: this.lx(), y: this.ly(), lan: 1 });
    for (const e of this.ents) { if (e.t === 'brazier' && e.lit) s.push({ x: e.x, y: e.y + 1 }); else if (e.t === 'wick' && e.tm > 0) s.push({ x: e.x, y: e.y + 0.6 }); else if (e.t === 'lens' && e.v) s.push({ x: e.tx, y: e.ty, beam: 1 }); } return s;
  }
  heat(x0, x1, y0, y1, r = R) { for (const q of this.src) if (boxDist(q.x, q.y, x0, x1, y0, y1) < r) return true; return false; }
  nearest(x, y, rx, ry) { let b = null, d = 1e9; for (const q of this.src) { const k = Math.hypot(q.x - x, q.y - y); if (Math.abs(q.x - x) < rx && Math.abs(q.y - y) < ry && k < d) { d = k; b = q; } } return b; }
  sail(e) { e.P.forEach((p, i) => { const a = e.th + i / e.n * Math.PI * 2; p.x = e.x + Math.cos(a) * e.r; p.y = e.y + Math.sin(a) * e.r; }); }
  static trackY(e, x) { const P = e.pts; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const a = P[i - 1], b = P[i]; let u = (x - a[0]) / (b[0] - a[0]); u = Math.max(0, u); u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; } return P[P.length - 1][1]; }
  isOn(e) {
    if (e.all) return e.all.every(k => this.on[k]);
    if (!e.on) return true;
    return [].concat(e.on).some(k => this.on[k]);
  }

  solids() {
    const s = this.S = [];
    const add = (x0, x1, y0, y1, ref, o) => s.push({ x0, x1, y0, y1, ref, ...o });
    for (const e of this.ents) {
      switch (e.t) {
        case 'solid': add(e.x0, e.x1, e.y0, e.y1, e); break;
        case 'crate': add(e.x - e.w / 2, e.x + e.w / 2, e.y, e.y + e.h, e); break;
        case 'ice': if (e.melt < 1) add(e.x - e.w / 2, e.x + e.w / 2, e.y, e.y + e.h, e); break;
        case 'bramble': if (e.grow > 0.35) add(e.x - e.w / 2, e.x + e.w / 2, e.y, e.y + e.h * e.grow, e, { noLan: true }); break;
        case 'gate': if (e.open < 0.98) add(e.x - 0.3, e.x + 0.3, e.y + e.h * e.open, e.y + e.h + e.h * e.open, e); break;
        case 'bridge': if (e.ext > 0.03) { const w = (e.x1 - e.x0) * e.ext; add(e.x1 - w, e.x1, e.y - 0.4, e.y, e); } break;
        case 'lift': add(e.cx - e.w / 2, e.cx + e.w / 2, e.cy - 0.4, e.cy, e); break;
        case 'belt': add(e.x0, e.x1, e.y0, e.y1, e); break;
        case 'cap': add(e.x - e.w / 2, e.x + e.w / 2, e.y + e.h - 0.35, e.y + e.h, e); break;
        case 'crumble': if (e.st < 2) add(e.x - e.w / 2, e.x + e.w / 2, e.y - 0.35, e.y, e); break;
        case 'floe': add(e.x - e.w / 2, e.x + e.w / 2, e.y - 0.6 - e.sink, e.y - e.sink, e); break;
        case 'whale': add(e.x - e.w / 2, e.x + e.w / 2, e.cy - 1.2, e.cy, e); break;
        case 'moth': add(e.cx - e.w / 2, e.cx + e.w / 2, e.y - 0.4, e.y, e); break;
        case 'scale': case 'sail': for (const q of e.P) add(q.x - q.w / 2, q.x + q.w / 2, q.y - 0.3, q.y, q, e.t === 'sail' ? { ow: true } : null); break;
        case 'raft': add(e.cx - e.w / 2, e.cx + e.w / 2, e.y - 0.5, e.y + 0.25, e); break;
        case 'crusher': add(e.x - e.w / 2, e.x + e.w / 2, e.y + e.gap * (1 - e.k), e.y + e.gap * (1 - e.k) + 5, e); break;
        case 'glow': case 'shade': if (e.solid > 0.5) add(e.x - e.w / 2, e.x + e.w / 2, e.y - 0.4, e.y, e); break;
        case 'pool': { const c = (e.x1 - e.x0) / e.n; let a = -1;
          for (let i = 0; i <= e.n; i++) { const f = i < e.n && e.f[i] > 0.5; if (f && a < 0) a = i; if (!f && a >= 0) { add(e.x0 + a * c, e.x0 + i * c, e.y - 0.5, e.y, e); a = -1; } } break; }
      }
    }
  }

  // move an axis-aligned body; returns contact flags
  move(b, dx, dy, self, lan) {
    const r = { hx: null, hy: null, below: false }; const hw = b.w / 2, E = 1e-4;
    if (dx) {
      b.x += dx;
      for (const s of this.S) { if (s.ref === self || s.ow || (lan && s.noLan)) continue;
        if (b.y < s.y1 - 0.02 && b.y + b.h > s.y0 + 0.02 && b.x + hw > s.x0 && b.x - hw < s.x1) {
          if (s.y1 - b.y < 0.14) { b.y = s.y1; continue; }
          const wasIn = b.x - dx + hw > s.x0 + 0.03 && b.x - dx - hw < s.x1 - 0.03; if (wasIn) continue;
          if (dx > 0) b.x = s.x0 - hw - E; else b.x = s.x1 + hw + E; r.hx = s; } }
    }
    b.y += dy;
    for (const s of this.S) { if (s.ref === self || (lan && s.noLan)) continue;
      if (b.x + hw > s.x0 && b.x - hw < s.x1 && b.y < s.y1 && b.y + b.h > s.y0) {
        const py = b.y - dy;
        if (dy <= 0 && py >= s.y1 - 0.22) { b.y = s.y1; r.hy = s; r.below = true; }
        else if (!s.ow && dy > 0 && py + b.h <= s.y0 + 0.2) { b.y = s.y0 - b.h - E; r.hy = s; } } }
    return r;
  }

  kill(why) { if (this.dead || this.done) return; this.dead = why; this.deadT = 0; this.deaths++; this.emit('die', this.p.x, this.p.y, { why }); }

  carryRiders(ref, dx, dy) {
    for (const b of [this.p, this.l, ...this.ents.filter(e => e.t === 'crate')]) {
      if (b === ref || b.on !== ref || (b === this.l && !b.free)) continue;
      this.move(b, dx, 0, b.t ? b : ref); b.y += dy;
    }
  }

  step(inp) {
    this.t += DT; if (this.dead) { this.deadT += DT; return; }
    this.time += DT;
    const p = this.p, l = this.l;
    // ---- triggers
    const on = this.on = {};
    for (const e of this.ents) {
      if (e.t === 'plate') {
        const hit = (x, y, w) => Math.abs(x - e.x) < (e.w + w) / 2 - 0.05 && y > e.y - 0.1 && y < e.y + 0.3;
        let d = hit(p.x, p.y, p.w) || (l.free && !l.line && hit(l.x, l.y, l.w));
        if (!d) for (const c of this.ents) if ((c.t === 'crate' && hit(c.x, c.y, c.w)) || (c.t === 'shiver' && hit(c.cx, c.cy, 0.7)) || (c.t === 'toad' && !c.dead && hit(c.x, c.y, c.w))) { d = true; break; }
        if (d && !e.v) this.emit('click', e.x, e.y); e.v = d ? 1 : 0; if (d) on[e.id] = true;
      } else if (e.t === 'boiler') {
        const h = p.had && Math.hypot(this.lx() - e.x, this.ly() - e.y - 0.6) < (e.r || 2.3); if (h && !e.v) this.emit('boil', e.x, e.y); e.v = h ? 1 : 0; if (h) on[e.id] = true;
      } else if (e.t === 'brazier') { if (!e.lit && p.had && Math.hypot(this.lx() - e.x, this.ly() - e.y - 0.8) < 1.5) { e.lit = 1; this.emit('ignite', e.x, e.y + 1); } if (e.lit && e.id) on[e.id] = true;
      } else if (e.t === 'wick') { if (p.had && Math.hypot(this.lx() - e.x, this.ly() - e.y - 0.6) < 1.5) { if (e.tm <= 0) this.emit('ignite', e.x, e.y + 0.6); e.tm = e.dur; } else if (e.tm > 0 && (e.tm -= DT) <= 0) this.emit('puffout', e.x, e.y + 0.6); if (e.tm > 0 && e.id) on[e.id] = true;
      } else if (e.t === 'lens') { const h = p.had && Math.hypot(this.lx() - e.x, this.ly() - e.y - 0.6) < 1.6; if (h && !e.v) this.emit('chime', e.tx, e.ty); e.v = h ? 1 : 0;
      } else if (e.t === 'bolt') { const u = ((this.t + e.ph) % e.per); e.warn = u > e.per - 0.9 ? (u - e.per + 0.9) / 0.9 : 0; if (u < DT * 1.01 && this.t > 0.5) { e.hit = this.t; this.emit('bolt', e.x, e.y); if (Math.abs(p.x - e.x) < 1.05 && p.y > e.y - 1 && p.y < e.y + 7) this.kill('bolt'); } if (e.id && this.t - e.hit < e.hold) on[e.id] = true; }
    }
    this.sources();
    // ---- world that answers to the light
    for (const e of this.ents) {
      switch (e.t) {
        case 'pool': { if (e.salt) break; const c = (e.x1 - e.x0) / e.n; let ch = false;
          for (let i = 0; i < e.n; i++) { const x = e.x0 + i * c, w = this.heat(x, x + c, e.y - 0.2, e.y), o = e.f[i];
            e.f[i] = clamp(o + (w ? -DT * 5 : DT * 1.3), 0, 1); if ((o > 0.5) !== (e.f[i] > 0.5)) ch = e.x0 + i * c; }
          if (ch && Math.random() < 0.25) this.emit('crack', ch, e.y); break; }
        case 'ice': if (e.melt < 1 && this.heat(e.x - e.w / 2, e.x + e.w / 2, e.y, e.y + e.h, 1.9)) { e.melt += DT / 0.9; if (e.melt >= 1) { e.melt = 1; this.emit('melt', e.x, e.y, { h: e.h }); } } break;
        case 'vine': if (e.always) break; if (this.heat(e.x - 0.3, e.x + 0.3, e.y, e.y + e.h, 2.6)) { if (e.grow === 0) this.emit('grow', e.x, e.y); e.grow = Math.min(1, e.grow + DT / 0.8); e.hold = 5; } else if ((e.hold -= DT) < 0) e.grow = Math.max(0, e.grow - DT * 0.7); break;
        case 'bramble': { const w = this.heat(e.x - e.w / 2, e.x + e.w / 2, e.y, e.y + e.h, 2.6); if (w && e.grow === 0) this.emit('grow', e.x, e.y); e.grow = clamp(e.grow + (w ? DT / 0.45 : -DT / 0.7), 0, 1); break; }
        case 'glow': { const w = this.heat(e.x - e.w / 2, e.x + e.w / 2, e.y - 0.4, e.y); if (w && e.solid <= 0.5) this.emit('chime', e.x, e.y); e.solid = clamp(e.solid + (w ? DT * 9 : -DT * 2.2), 0, 1); break; }
        case 'shade': { const w = this.heat(e.x - e.w / 2, e.x + e.w / 2, e.y - 0.4, e.y); e.solid = clamp(e.solid + (w ? -DT * 3 : DT * 6), 0, 1); break; }
        case 'crate': if (e.frozen && e.thaw < 1 && this.heat(e.x - e.w / 2, e.x + e.w / 2, e.y, e.y + e.h, 1.9)) { e.thaw = Math.min(1, e.thaw + DT / 0.9); if (e.thaw === 1) this.emit('melt', e.x, e.y, { h: e.h }); } break;
        case 'cap': { if (e.always) break; const w = this.heat(e.x - e.w / 2, e.x + e.w / 2, e.y, e.y + e.h); if (w && e.grow === 0) this.emit('grow', e.x, e.y); e.grow = clamp(e.grow + (w ? DT / 0.3 : -DT / 1.2), 0, 1); break; }
        case 'icefall': { const w = this.heat(e.x - 0.4, e.x + 0.4, e.y, e.y + e.h, 2.6), g = e.grow; e.grow = clamp(g + (w ? -DT / 0.45 : DT / 1.1), 0, 1); if (g === 1 && w) this.emit('crack', e.x, e.y + 1); const lx = this.lx(), ly = this.ly(); if (p.had && !l.line && e.grow < 0.4 && Math.abs(lx - e.x) < 0.75 && ly > e.y - 0.2 && ly < e.y + e.h) { e.wet += DT; if (e.wet > 0.5) { this.emit('hiss', lx, ly); this.kill('ember'); } } else e.wet = Math.max(0, e.wet - DT); break; }
        case 'vent': { const h = e.on ? this.isOn(e) : false; e.pow = clamp(e.pow + (h ? DT * 2.5 : -DT * 1.5), 0, 1); break; }
      }
    }
    this.solids();
    // ---- machinery
    for (const e of this.ents) {
      switch (e.t) {
        case 'gate': { let o = this.isOn(e); if (o && e.latch) e.latched = true; o = o || e.latched; const k = e.open; e.open = clamp(k + (o ? DT * 4 / e.h : -DT * 5 / e.h), 0, 1); if (k === 0 && e.open > 0) this.emit('gate', e.x, e.y); break; }
        case 'bridge': { const k = e.ext; e.ext = clamp(k + (this.isOn(e) ? DT * 1.4 : -DT * 0.8), 0, 1); if (k === 0 && e.ext > 0) this.emit('gate', e.x1, e.y); break; }
        case 'lift': if (e.ride) { if (p.on === e) e.go = true; if (!e.go || e.k >= 1) { e.v = 0; break; } e.v = Math.min(e.speed, (e.v || 0) + DT * 1.8); const k = Math.min(1, e.k + DT * e.v / (e.x2 - e.x)), nx = e.x + (e.x2 - e.x) * k; this.carryRiders(e, nx - e.cx, 0); e.cx = nx; e.k = k; break; }
          if (this.isOn(e)) { if (e.wait > 0) { e.wait -= DT; break; }
          const len = Math.hypot(e.x2 - e.x, e.y2 - e.y), k = clamp(e.k + e.dir * DT * (e.speed || 2) / len, 0, 1);
          const nx = e.x + (e.x2 - e.x) * k, ny = e.y + (e.y2 - e.y) * k; this.carryRiders(e, nx - e.cx, ny - e.cy); e.cx = nx; e.cy = ny; e.k = k; if (k === 0 || k === 1) { e.dir = k ? -1 : 1; e.wait = 1.4; } } break;
        case 'raft': { const pool = this.ents.find(q => q.t === 'pool' && e.cx > q.x0 - 1 && e.cx < q.x1 + 1); let ok = true; const c = (pool.x1 - pool.x0) / pool.n;
          for (let i = 0; i < pool.n; i++) { const x = pool.x0 + i * c; if (x > e.cx - e.w / 2 - 0.4 && x < e.cx + e.w / 2 + 0.4 && pool.f[i] > 0.4) ok = false; }
          e.moving = ok && e.cx < e.x2 && (p.on === e); if (e.moving) { const d = Math.min(DT * 2.3, e.x2 - e.cx); this.carryRiders(e, d, 0); e.cx += d; } break; }
        case 'crusher': { const u = ((this.t + e.ph) / e.per) % 1, k = e.k; e.k = u < 0.5 ? 0 : u < 0.56 ? (u - 0.5) / 0.06 : u < 0.68 ? 1 : 1 - (u - 0.68) / 0.32; if (e.k === 1 && k < 1) this.emit('stamp', e.x, e.y);
          if (e.k > k && Math.abs(p.x - e.x) < e.w / 2 + 0.2 && p.y < e.y + e.gap && p.y + p.h > e.y + e.gap * (1 - e.k) + 0.05 && p.y >= e.y - 0.1) this.kill('crush'); break; }
        case 'line': if (e.has) { const len = Math.hypot(e.x1 - e.x0, e.y1 - e.y0), k = e.k; e.k = e.goal > k ? Math.min(e.goal, k + DT * e.speed / len) : Math.max(e.goal, k - DT * e.speed / len); l.x = e.x0 + (e.x1 - e.x0) * e.k; l.y = e.y0 + (e.y1 - e.y0) * e.k - 0.35 - Math.sin(e.k * Math.PI) * 0.35; } break;
        case 'wind': { const u = ((this.t + e.ph) / e.per) % 1; const on = e.duty >= 1 || u < e.duty; e.g = clamp(e.g + (on ? DT * 3 : -DT * 3), 0, 1); e.soon = !on && u > 1 - 0.7 / e.per; break; }
        case 'crumble': { const st = p.on === e || (l.free && l.on === e); if (e.st === 0 && st) { e.st = 1; e.tm = 0; this.emit('crack', e.x, e.y); } else if (e.st === 1 && (e.tm += DT) > (e.hold || 0.55)) { e.st = 2; e.tm = 0; this.emit('shatter', e.x, e.y); } else if (e.st === 2 && (e.tm += DT) > 3.2) e.st = 0; break; }
        case 'floe': { const st = p.on === e || (l.free && l.on === e), o = e.sink; e.sink = clamp(o + (st ? DT * 0.5 : -DT * 0.35), 0, 1.4); this.carryRiders(e, 0, o - e.sink); break; }
        case 'whale': { const u = ((this.t + e.ph) / e.per) % 1, k = u < 0.6 ? 0 : u < 0.72 ? (u - 0.6) / 0.12 : u < 0.86 ? 1 : 1 - (u - 0.86) / 0.14, ny = e.y - e.dip * k * k * (3 - 2 * k); if (e.k0_ === 0 && k > 0) this.emit('whale', e.x, e.y); e.k0_ = k; this.carryRiders(e, 0, ny - e.cy); e.cy = ny; break; }
        case 'moth': { const q = this.nearest(e.cx, e.y + 1, 9, 6); e.awake = clamp(e.awake + (q ? DT * 2 : -DT), 0, 1); e.vx = 0; if (q && e.awake > 0.6) { const d = q.x - e.cx; if (Math.abs(d) > 0.25) { const v = Math.sign(d) * Math.min(e.speed || 3, Math.abs(d) * 4) * DT, nx = clamp(e.cx + v, e.x, e.x2); this.carryRiders(e, nx - e.cx, 0); e.vx = (nx - e.cx) / DT; e.cx = nx; } } break; }
        case 'scale': { const W = q => (p.on === q ? 1 : 0) + (p.carry && p.on === q ? 1 : 0) + (l.free && !l.line && l.on === q ? 1 : 0) + this.ents.reduce((a, c) => a + (c.t === 'crate' && c.on === q && Math.abs(c.x - q.x) < q.w / 2 ? 2 : 0), 0); const a = W(e.P[0]), b = W(e.P[1]); let v = a > b ? 1.0 : b > a ? -1.0 : a === 0 ? -Math.sign(e.d) * 0.6 : 0; const o = e.d; e.d = clamp(o + v * DT, -e.range, e.range); if (v && a === 0 && b === 0 && Math.abs(e.d) < 0.01) e.d = 0; const dd = e.d - o; if (dd) { this.carryRiders(e.P[0], 0, -dd); this.carryRiders(e.P[1], 0, dd); } e.P[0].y = e.ya - e.d; e.P[1].y = e.yb + e.d; break; }
        case 'sail': { const o = e.P.map(q => [q.x, q.y]); e.th += e.om * DT; this.sail(e); e.P.forEach((q, i) => this.carryRiders(q, q.x - o[i][0], q.y - o[i][1])); break; }
        case 'belt': if (this.isOn(e)) { for (const c of this.ents) if (c.t === 'crate' && c.on === e) this.move(c, e.v * DT, 0, c); if (l.free && !l.line && l.on === e) this.move(l, e.v * DT, 0, null, true); } break;
        case 'cart': if (!e.used && p.ground && p.carry && Math.abs(p.x - e.pts[0][0]) < 0.45 && p.state === 'walk') { e.used = true; e.v = 0; p.state = 'cart'; p.cart = e; p.charging = false; p.charge = 0; this.emit('gate', p.x, p.y); } break;
        case 'flood': if (!e.on_ && p.x > e.trig) { e.on_ = true; this.emit('hush', p.x, p.y); } if (e.on_) { e.cy = Math.min(e.y1, e.cy + e.speed * DT); if (p.x > e.x0 && p.x < e.x1 && p.y < e.cy - 0.55) this.kill('water'); if (l.free && l.x > e.x0 && l.x < e.x1 && l.y < e.cy - 0.6) this.kill('ember'); } break;
        case 'gaze': { const w = e.x1 - e.x0, u = (this.t * e.speed / w + e.ph) % 2; e.bx = e.x0 + w * (u < 1 ? u : 2 - u);
          const seen = p.x > e.x0 && p.x < e.x1 && Math.abs(p.x - e.bx) < e.hw && !e.cover.some(([a, b]) => p.x > a && p.x < b); p.gazeT = clamp(p.gazeT + (seen ? DT : -DT * 2), 0, 1); if (p.gazeT > 0.3) this.kill('gaze'); break; }
        case 'hush': if (!e.active && !e.over && p.x > e.trig) { e.active = true; this.emit('hush', e.fx, p.y); }
          if (e.active) { e.fx += DT * (e.speed + clamp((p.x - e.fx - 10) * 0.3, 0, 2.5)); if (e.fx > p.x + 0.2) this.kill('hush'); if (e.fx > e.end) { e.active = false; e.over = true; } } break;
        case 'icicle': if (e.st === 0 && Math.abs(p.x - e.x) < 1.1 && p.y < e.y) { e.st = 1; e.tm = 0; this.emit('crack', e.x, e.y); }
          else if (e.st === 1 && (e.tm += DT) > 0.45) { e.st = 2; e.vy = 0; } else if (e.st === 2) { e.vy -= 24 * DT; e.cy += e.vy * DT; if (Math.abs(p.x - e.x) < 0.45 && e.cy < p.y + p.h && e.cy + 1.2 > p.y) this.kill('icicle');
            if (e.cy < e.floor) { e.st = 3; e.tm = 0; this.emit('shatter', e.x, e.floor); } } break;
      }
    }
    this.solids();
    this.player(inp);
    // ---- crates
    for (const e of this.ents) if (e.t === 'crate') {
      const pool = this.poolAt(e.x); let wet = false;
      if (pool && e.y < pool.y - 0.02) { const i = clamp(Math.floor((e.x - pool.x0) / (pool.x1 - pool.x0) * pool.n), 0, pool.n - 1); wet = true; if (pool.f[i] > 0.5) { e.vy = 0; continue; } }
      if (wet) { const tgt = pool.y - e.h * 0.62; e.vy += ((tgt - e.y) * 30 - e.vy * 6) * DT; } else e.vy -= G * DT;
      const r = this.move(e, 0, e.vy * DT, e); if (r.hy) { if (e.vy < -5) this.emit('thud', e.x, e.y); e.vy = 0; } e.on = r.below ? r.hy.ref : null; e.ground = r.below; if (e.y < -16) e.y = -16;
    }
    // ---- lantern
    if (l.free && !l.line) {
      if (!l.ground) l.vx += this.windAt(l.x, l.y) * DT * 1.3;
      l.vy -= LG * DT; const r = this.move(l, l.vx * DT, l.vy * DT, null, true);
      if (r.hx) { l.vx *= -0.25; this.emit('clink', l.x, l.y); }
      if (r.hy) { if (l.vy < -3) { this.emit('clink', l.x, l.y); l.vy *= -0.22; l.vx *= 0.45; } else { l.vy = 0; l.vx *= Math.exp(-DT * 14); } }
      l.on = r.below ? r.hy.ref : null; l.ground = r.below;
      const pool = this.poolAt(l.x); if (pool && l.y < pool.y - 0.35) { l.vx *= 0.96; l.vy = Math.max(l.vy, -1.2); l.wet += DT; if (l.wet > 0.35) { this.emit('hiss', l.x, l.y); this.kill('ember'); } }
      if (l.y < this.level.floor) this.kill('ember');
    }
    if (p.carry) { l.x = p.x; l.y = p.y + 0.3; }
    // ---- shivers
    for (const e of this.ents) if (e.t === 'shiver') {
      const q = this.nearest(e.cx, e.cy + 0.4, 9, 6), dx = q ? e.cx - q.x : 99, dl = q ? Math.hypot(dx, e.cy + 0.4 - q.y) : 99;
      if (p.had && dl < 1.7) e.melt = Math.min(1, e.melt + DT * 4); else e.melt = Math.max(0, e.melt - DT * 0.6);
      let v = 0; const pd = p.x - e.cx, near = Math.abs(p.y - e.cy) < 2.2;
      if (p.had && dl < R + 1) v = Math.sign(dx || 1) * 3; else if (near && Math.abs(pd) < 7) v = Math.sign(pd) * 2.7; else { v = e.dir * 0.9; if (e.cx <= e.a) e.dir = 1; if (e.cx >= e.b) e.dir = -1; }
      if (e.melt > 0.3) v = 0; e.vx += (v - e.vx) * DT * 6; e.cx = clamp(e.cx + e.vx * DT, e.a, e.b);
      if (e.melt < 0.3 && Math.hypot(pd, p.y + 0.5 - e.cy - 0.4) < 0.72) this.kill('shiver');
    }
    // ---- toadstones: they look like boulders until something shines, then they come to eat it
    for (const e of this.ents) if (e.t === 'toad' && !e.dead) {
      const q = this.nearest(e.x, e.y + 0.5, e.see || 9, 5); e.wake = clamp(e.wake + (q ? DT * 1.6 : -DT * 0.5), 0, 1); let v = 0; if (q && e.wake >= 1) { const d = q.x - e.x; if (Math.abs(d) > 0.3) { v = Math.sign(d) * (e.speed || 2.2); e.face = Math.sign(d); } }
      e.vx += (v - e.vx) * DT * 7; e.vy = Math.max(-17, e.vy - G * DT); const r = this.move(e, e.vx * DT, e.vy * DT, e); if (r.hy) { if (e.vy < -4) this.emit('thud', e.x, e.y); e.vy = 0; } e.ground = r.below;
      for (const h of this.ents) if (h.t === 'thorns' && e.x > h.x0 && e.x < h.x1 && Math.abs(e.y - h.y) < 0.5) e.dead = true; if (e.y < this.level.floor) e.dead = true; if (this.poolAt(e.x) && e.y < this.poolAt(e.x).y - 0.7) { e.dead = true; this.emit('splash', e.x, e.y + 1); }
      if (e.wake > 0.3 && Math.abs(p.x - e.x) < 0.72 && p.y < e.y + 0.7 && p.y + p.h > e.y) this.kill('toad');
    }
    // ---- pickups, checkpoints, chill, exits
    for (const e of this.ents) {
      if (e.t === 'spark' && !e.got && Math.hypot(p.x - e.x, p.y + 0.5 - e.y) < 0.9) { e.got = true; this.sparks.add(e.id); this.emit('spark', e.x, e.y); }
      if (e.t === 'thorns' && p.x + 0.2 > e.x0 && p.x - 0.2 < e.x1 && p.y < e.y + 0.35 && p.y > e.y - 1.5) this.kill('thorns');
    }
    const cps = this.level.cps; for (let i = this.cp + 1; i < cps.length; i++) if (p.x > cps[i].x && p.carry && p.ground && Math.abs(p.y - cps[i].y) < 1.5) { this.cp = i; this.emit('cp', cps[i].x, cps[i].y); }
    if (p.had) { const warm = p.carry || this.src.some(q => Math.hypot(p.x - q.x, p.y + 0.5 - q.y) < R); p.chill = clamp(p.chill + (warm ? -DT * 0.8 : DT / CHILL_TIME), 0, 1); if (p.chill >= 1) this.kill('chill'); }
    if (p.y < this.level.floor && p.state !== 'cart') this.kill('fall');
    const X = this.level.exit;
    if (X.furnace) { if (this.placed && (this.placed += DT) > 1) this.done = true; } else if (p.x > X.x && p.carry) this.done = true;
  }

  windAt(x, y) { let w = 0; for (const e of this.ents) if (e.t === 'wind' && x > e.x0 && x < e.x1 && y > (e.y0 ?? -99) && y < (e.y1 ?? 99)) w += e.v * e.g; return w; }
  poolAt(x) { for (const e of this.ents) if (e.t === 'pool' && x > e.x0 && x < e.x1) return e; return null; }

  player(inp) {
    const p = this.p, l = this.l; let ix = clamp(inp.x || 0, -1, 1), iy = clamp(inp.y || 0, -1, 1);
    if (this.placed) { ix = iy = 0; }
    p.ropeCd -= DT; p.coyote -= DT; p.buf -= DT; p.push = 0; p.grab = null;
    if (inp.jumpP) p.buf = 0.12;
    // lantern in the hands
    if (inp.actP && !this.placed) this.act();
    if (p.carry && inp.throwH && p.state !== 'rope') { p.charging = true; p.charge = Math.min(1, p.charge + DT / 0.9); }
    else if (p.charging) { if (p.carry) { const v = THROW.min + (THROW.max - THROW.min) * p.charge; p.carry = false; l.free = true; l.line = null; l.x = p.x; l.y = p.y + 0.65; l.vx = Math.cos(THROW.ang) * v * p.face + p.vx * 0.0; l.vy = Math.sin(THROW.ang) * v; l.wet = 0; this.emit('throw', p.x, p.y); } p.charging = false; p.charge = 0; }
    if (p.state === 'cart') {
      const e = p.cart, end = e.pts[e.pts.length - 1][0]; e.v = Math.min(e.speed, e.v + DT * 5); const y0 = Sim.trackY(e, e.cx); e.cx += e.v * DT; const y = Sim.trackY(e, e.cx), gap = (e.gaps || []).some(([a, b]) => e.cx > a && e.cx < b); p.duck = iy < -0.4 || !!inp.grab;
      if (!e.air) { if (gap) { e.air = true; e.vy = Math.max(-2, (y - y0) / DT * 0.4); } else e.cy = y; if (p.buf > 0 && !e.air) { p.buf = 0; e.air = true; e.vy = 9.2; this.emit('jump', e.cx, e.cy); } }
      else { e.vy -= (e.vy > 0 && !inp.jump ? 1.5 : 1) * G * DT; e.cy += e.vy * DT; if (!gap && e.cy <= y && e.cy > y - 0.7) { e.cy = y; e.air = false; if (e.vy < -4) this.emit('stamp', e.cx, y); e.vy = 0; } else if (e.cy < y - 3) this.kill('fall'); }
      for (const b of e.blocks || []) if (Math.abs(e.cx - b) < 0.8 && e.cy < y + 0.7) this.kill('crash'); for (const b of e.beams || []) if (Math.abs(e.cx - b) < 0.6 && !p.duck && e.cy < y + 1.6) this.kill('crash');
      p.x = e.cx; p.y = e.cy + 0.42; p.vx = 0; p.vy = 0; p.face = 1; p.ground = false; p.on = null; if (e.cx >= end) { p.state = 'walk'; p.cart = null; p.duck = false; p.y = e.pts[e.pts.length - 1][1] + 0.3; p.x = end; p.vx = 4; } return;
    }
    // rope
    if (p.state === 'rope') {
      const r = p.rope; r.om += (-(20 / r.len) * Math.sin(r.th) + ix * 2.6 - r.om * 0.12) * DT; r.th = clamp(r.th + r.om * DT, -1.25, 1.25); if (Math.abs(r.th) >= 1.25) r.om *= 0.5; if (ix) p.face = Math.sign(ix);
      p.x = r.x + Math.sin(r.th) * r.len; p.y = r.y - Math.cos(r.th) * r.len - 0.75; p.vx = Math.cos(r.th) * r.om * r.len; p.vy = Math.sin(r.th) * r.om * r.len;
      if (p.buf > 0) { p.buf = 0; p.state = 'walk'; p.ropeCd = 0.6; p.vy = Math.max(p.vy, 0) * 0.6 + 6.2; p.vx = p.vx * 1.05 + ix * 1.2; p.rope = null; this.emit('jump', p.x, p.y); } return;
    }
    for (const e of this.ents) if (e.t === 'rope') { e.om += (-(20 / e.len) * Math.sin(e.th) - e.om * 0.5) * DT; e.th += e.om * DT;
      if (p.ropeCd < 0 && !p.ground) { const tx = e.x + Math.sin(e.th) * e.len, ty = e.y - Math.cos(e.th) * e.len; if (Math.abs(p.x - tx) < 0.5 && p.y + 0.75 > ty - 0.5 && p.y + 0.75 < ty + 0.9) { p.state = 'rope'; p.rope = e; e.om += p.vx / e.len * 0.8; p.charging = false; p.charge = 0; this.emit('grab', p.x, p.y); return; } } }
    // climbing
    let lad = null; for (const e of this.ents) if ((e.t === 'vine' && e.grow > 0.15 || e.t === 'icefall' && e.grow > 0.6) && Math.abs(p.x - e.x) < 0.5 && p.y > e.y - 0.2 && p.y < e.y + (e.t === 'vine' ? e.h * e.grow : e.h) + 0.02) lad = e;
    if (lad && p.state !== 'climb' && ((iy > 0.4 && p.y < lad.y + lad.h * (lad.t === 'vine' ? lad.grow : 1) - 0.2) || (iy < -0.4 && !p.ground))) p.state = 'climb';
    if (p.state === 'climb') {
      if (!lad) p.state = 'walk'; else {
        const top = lad.y + lad.h * (lad.t === 'vine' ? lad.grow : 1); p.vx = ix * 2.2; p.vy = 0; if (Math.abs(ix) < 0.3) p.vx = (lad.x - p.x) * 6; let ny = clamp(p.y + iy * 3.3 * DT, lad.y, top); const o = p.y; const r = this.move(p, p.vx * DT, ny - p.y, null); p.climb = (p.climb || 0) + Math.abs(p.y - o); if (ix) p.face = Math.sign(ix);
        if (r.below && iy < 0) p.state = 'walk'; p.ground = false;
        if (p.buf > 0) { p.buf = 0; p.state = 'walk'; p.vy = JUMP * 0.85; p.vx = ix * RUN; this.emit('jump', p.x, p.y); } return; }
    }
    // walking and air
    const grab = inp.grab && p.ground ? this.ents.find(e => e.t === 'crate' && e.thaw >= 1 && Math.abs(e.y - p.y) < 0.5 && Math.abs(Math.abs(e.x - p.x) - (e.w + p.w) / 2) < 0.22) : null;
    let max = RUN; if (p.charging) max = 1.6; if (grab) { max = RUN * 0.5; p.grab = grab; p.face = Math.sign(grab.x - p.x); }
    const acc = p.ground ? 42 : 26; const tv = ix * max; p.vx += clamp(tv - p.vx, -acc * DT, acc * DT);
    if (ix && !grab) p.face = Math.sign(ix);
    if (p.vy <= 0) p.bounce = false; p.vy -= G * DT * (p.vy > 0 && !inp.jump && !p.bounce ? 1.7 : 1); if (p.vy < -17) p.vy = -17; p.lift = false;
    for (const e of this.ents) if (e.t === 'vent' && e.pow > 0.4 && Math.abs(p.x - e.x) < e.w / 2 + 0.1 && p.y >= e.y - 0.1 && p.y < e.y + e.h) { p.lift = true; p.vy += (Math.min(6.5, (e.y + e.h - p.y) * 3) - p.vy) * DT * 9 + G * DT; }
    if (p.buf > 0 && (p.ground || p.coyote > 0)) { p.vy = JUMP; p.ground = false; p.coyote = 0; p.buf = 0; this.emit('jump', p.x, p.y); }
    const wasG = p.ground, vy0 = p.vy;
    const wd = this.windAt(p.x, p.y), bt = p.ground && p.on && p.on.t === 'belt' && this.isOn(p.on) ? p.on.v : 0; if (p.ground) p.base = bt + wd * 0.32; else p.base += clamp(wd - p.base, -DT * 16, DT * 16) * (wd || Math.abs(p.base) < 0.1 ? 1 : 0.12);
    let dx = (p.vx + p.base) * DT;
    if (grab && dx) { const o = grab.x; this.S = this.S.filter(s => s.ref !== grab); if (Math.sign(dx) !== p.face) { const ox = p.x; this.move(p, dx, 0, grab); dx = p.x - ox; this.move(grab, dx, 0, grab); if (Math.abs(grab.x - o) < Math.abs(dx) - 1e-3) { } dx = 0; } else { this.move(grab, dx, 0, grab); dx = grab.x - o; } p.push = 1; this.S.push({ x0: grab.x - grab.w / 2, x1: grab.x + grab.w / 2, y0: grab.y, y1: grab.y + grab.h, ref: grab }); }
    const r = this.move(p, dx, p.vy * DT, null);
    if (r.hx) { const c = r.hx.ref;
      if (c.t === 'crate' && !grab && c.thaw >= 1 && p.ground && ix && Math.abs(c.y - p.y) < 0.5) { const o = c.x, d = ix * RUN * 0.55 * DT; this.move(c, d, 0, c); const m = c.x - o; p.x += m; p.push = Math.abs(m) > 1e-5 ? 1 : 0.5; p.vx = ix * RUN * 0.55; r.hx.x0 += m; r.hx.x1 += m; if (Math.random() < 0.02 && m) this.emit('scrape', c.x, c.y); }
      else p.vx = 0; }
    if (r.hy) { p.vy = 0; }
    if (r.below && r.hy.ref.t === 'cap' && r.hy.ref.grow > 0.5 && vy0 < -1.5) { p.vy = r.hy.ref.v; p.bounce = true; r.below = false; p.on = null; r.hy.ref.sq = 1; this.emit('boing', p.x, p.y); }
    p.ground = r.below; p.on = r.below ? r.hy.ref : null; if (wasG && !p.ground && p.vy <= 0) p.coyote = 0.1; if (!wasG && p.ground && vy0 < -4) this.emit('land', p.x, p.y, { v: -vy0 });
    const pool = this.poolAt(p.x); if (pool && p.y < pool.y - 0.45) { this.emit('splash', p.x, pool.y); this.kill('water'); }
  }

  act() {
    const p = this.p, l = this.l;
    if (p.carry) {
      if (this.level.exit.furnace && Math.abs(p.x - this.level.exit.x) < 1.6) { this.placed = 0.001; p.carry = false; l.free = true; l.line = 'furnace'; l.x = this.level.exit.x; l.y = p.y + 0.9; this.emit('final', p.x, p.y); return; }
      for (const e of this.ents) if (e.t === 'line') { const bx = e.x0 + (e.x1 - e.x0) * e.k, by = e.y0 + (e.y1 - e.y0) * e.k; if (Math.abs(p.x - bx) < 1.3 && Math.abs(p.y + 1 - by) < 1.6) { p.carry = false; l.free = true; l.line = e; l.vx = l.vy = 0; e.has = true; e.goal = e.k < 0.5 ? 1 : 0; this.emit('hang', bx, by); return; } }
      if (p.state === 'rope') return;
      p.carry = false; l.free = true; l.line = null; l.x = p.x; l.y = p.y + 0.05; l.vx = 0; l.vy = 0; l.wet = 0; this.emit('set', p.x, p.y);
    } else if (l.line !== 'furnace' && Math.hypot(p.x - l.x, p.y - l.y) < 1.45) {
      if (l.line) { l.line.has = false; l.line = null; } p.carry = true; p.had = true; l.free = false; p.charging = false; p.charge = 0; this.emit('pick', p.x, p.y);
    }
  }
}
