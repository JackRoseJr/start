/* The rules of Cardboard Hero, with no drawing in them, so a level can also be played by tools/check.mjs.
   Distances are in pixels of 64 to a tile, y grows downwards, and one step is 1/120 of a second. */
export const T = 64, TAU = Math.PI * 2, FK = ['hero', 'flat', 'roll', 'box'];
export const FORM = {
  hero: { w: 40, h: 76, speed: 430, accel: 3200, drag: 3600, air: .85, jump: 1010, maxFall: 1300, spring: 1420, n: 'Hero' },
  flat: { w: 60, h: 16, speed: 330, accel: 2400, drag: 2600, air: 1, jump: 600, maxFall: 170, fan: 560, spring: 900, n: 'Flat' },
  roll: { w: 72, h: 72, speed: 780, accel: 1350, drag: 520, air: .5, jump: 780, maxFall: 1300, spring: 1420, n: 'Roll' },
  box: { w: 72, h: 72, speed: 240, accel: 2200, drag: 4000, air: .6, jump: 620, maxFall: 1500, spring: 1780, n: 'Box' },
};
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, mv = (a, b, d) => a < b ? Math.min(b, a + d) : Math.max(b, a - d);
export const over = (a, x, y, hw, hh) => Math.abs(a.x - x) < a.hw + hw && Math.abs(a.y - y) < a.hh + hh;

/* The board: which tiles are solid, and how a body moves against them. */
class Desk {
  constructor(rows) { this.rows = rows; this.w = Math.max(...rows.map(r => r.length)); this.h = rows.length; this.extra = []; this.torn = {}; this.gone = {}; }
  ch(x, y) { return y < 0 || y >= this.h || x < 0 || x >= this.w ? '.' : this.rows[y][x] || '.'; }
  solid(x, y) { if (x < 0 || x >= this.w) return true; const c = this.ch(x, y); return c === '#' || c === '<' || c === '>' || c === 'Y' && !this.torn[y * this.w + x]; }
  oneway(x, y) { const c = this.ch(x, y); return c === '=' || c === 'x' && !this.gone[y * this.w + x]; }
  Y(py) { return this.h - py / T; }
  move(b, dt) {
    const r = { floor: false, ceil: false, left: false, right: false, on: null, m: null }, n = Math.max(1, Math.ceil(Math.max(Math.abs(b.vx), Math.abs(b.vy)) * dt / (Math.min(b.hw, b.hh) * .8))), st = dt / n;
    for (let i = 0; i < n; i++) {
      if (b.vx) {
        b.x += b.vx * st; const s = Math.sign(b.vx), cx = Math.floor((b.x + s * b.hw) / T), y0 = Math.floor((b.y - b.hh + .5) / T), y1 = Math.floor((b.y + b.hh - .5) / T); let hit = cx < 0 || cx >= this.w;
        for (let y = y0; y <= y1 && !hit; y++) if (this.solid(cx, y)) hit = true;
        if (hit) { b.x = s > 0 ? cx * T - b.hw - .01 : (cx + 1) * T + b.hw + .01; r[s > 0 ? 'right' : 'left'] = true; b.vx = 0; }
        for (const m of this.extra) if (m.solid && !m.oneway && Math.abs(b.x - m.x) < b.hw + m.hw && Math.abs(b.y - m.y) < b.hh + m.hh - .5) { b.x = m.x - s * (b.hw + m.hw + .01); r[s > 0 ? 'right' : 'left'] = true; r.side = m; b.vx = 0; }
      }
      const oy = b.y + b.hh; b.y += b.vy * st; const s = b.vy >= 0 ? 1 : -1, cy = Math.floor((b.y + s * b.hh) / T), x0 = Math.floor((b.x - b.hw + .5) / T), x1 = Math.floor((b.x + b.hw - .5) / T); let hit = false;
      for (let x = x0; x <= x1; x++) if (this.solid(x, cy) || s > 0 && this.oneway(x, cy) && oy <= cy * T + 1) { hit = true; if (!r.on || Math.abs((x + .5) * T - b.x) < Math.abs((r.on[0] + .5) * T - b.x)) r.on = [x, cy]; }
      if (hit) { if (s > 0) { b.y = cy * T - b.hh; r.floor = true; r.m = null; } else { b.y = (cy + 1) * T + b.hh + .01; r.ceil = true; } b.vy = 0; }
      for (const m of this.extra) {
        if (!m.solid || Math.abs(b.x - m.x) >= b.hw + m.hw - .5) continue; const top = m.y - m.hh;
        if (s > 0 && oy <= top + 3 + Math.max(0, (m.vy || 0) * dt) && b.y + b.hh >= top) { b.y = top - b.hh; r.floor = true; r.m = m; r.on = null; b.vy = 0; }
        else if (s < 0 && !m.oneway && Math.abs(b.y - m.y) < b.hh + m.hh) { b.y = m.y + m.hh + b.hh + .01; r.ceil = true; b.vy = 0; }
      }
    }
    return r;
  }
}

const PUSH = 190, CRUSH = [1.15, .28, .17, .55, .6]; // crusher: wait, shiver, fall, rest, rise
/* What a snapshot has to keep, list by list. */
const KEEP = { walls: ['solid'], gates: ['solid', 'open'], plates: ['on', 'hint'], beds: ['on'], bugs: ['x', 'y', 'vx', 'vy', 'dir', 'dead', 't'], snips: ['x', 'y', 'vx', 'vy', 'dir', 'dead', 't', 'air'], guns: ['dead', 't', 'solid', 'dir'], planes: ['dead', 'x', 'y'], planks: ['x', 'y', 'vx', 'vy'], pens: ['y', 'st', 't'], crush: ['y', 'st', 'solid', 'vy'], crumb: ['t', 'st'], floors: ['torn'], springs: ['t'] };

export class Sim {
  constructor(d, ev) {
    this.d = d; this.ev = ev || (() => {}); this.in = { mx: 0, jump: false, hit: false }; const W = this.W = new Desk(d.map), w = W.w, h = W.h; this.t = 0; this.run = true; this.deaths = 0; this.shots = [];
    for (const k in KEEP) this[k] = []; Object.assign(this, { get: [], tacks: [], water: [], fans: [], glue: [], signs: [], at: {} });
    const X = x => (x + .5) * T, Y = y => (y + 1) * T, floorUnder = (x, y) => { let k = y + 1; while (k < h && !W.solid(x, k) && W.ch(x, k) !== '=' && W.ch(x, k) !== 'x') k++; return k * T; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const c = W.ch(x, y), put = (list, o) => { o.cx = x; o.cy = y; list.push(o); this.at[y * w + x] = o; return o; }, up = () => W.ch(x, y - 1) === c, down = () => { let k = y; while (W.ch(x, k) === c) k++; return k; };
      if (c === 'P') this.start = { x: X(x), y: Y(y) };
      else if (c === 'o' || c === '*') put(this.get, { x: X(x), y: Y(y) - 32, k: c });
      else if (c === '^') put(this.tacks, { x: X(x), y: Y(y) - 9 });
      else if (c === '~') put(this.water, { x: X(x), y: Y(y) - 20 });
      else if (c === 'u') put(this.glue, { x: X(x), y: Y(y) - 8 });
      else if (c === 'F') { let s = y; while (s > 0 && y - s < 7 && W.ch(x, s - 1) !== '#') s--; put(this.fans, { x: X(x), y0: s * T, y1: Y(y) - 4 }); W.extra.push({ x: X(x), y: Y(y) - 15, hw: 30, hh: 15, solid: true }); }
      else if (c === 'W' && !up()) { const k = down(); W.extra.push(put(this.walls, { x: X(x), y: (y + k) / 2 * T, hw: 26, hh: (k - y) * T / 2, solid: true, y2: k })); }
      else if (c === 'D' && !up()) { const k = down(); W.extra.push(put(this.gates, { x: X(x), y: (y + k) / 2 * T, hw: 24, hh: (k - y) * T / 2, solid: true, open: 0, y2: k })); }
      else if (c === '_') put(this.plates, { x: X(x), y: Y(y) - 12, on: false });
      else if (c === 'C') put(this.beds, { x: X(x), y: Y(y), on: false });
      else if (c === 'E') put(this.bugs, { x: X(x), y: Y(y) - 18, hw: 23, hh: 14, vx: 0, vy: 0, dir: -1, t: x % 5, dead: 0 });
      else if (c === 's') put(this.snips, { x: X(x), y: Y(y) - 24, hw: 24, hh: 22, vx: 0, vy: 0, dir: -1, t: (x % 4) * .4, dead: 0, air: false });
      else if (c === 't') W.extra.push(put(this.guns, { x: X(x), y: Y(y) - 24, hw: 28, hh: 24, solid: true, t: (x % 3) * .5, dead: 0, dir: -1 }));
      else if (c === 'q') put(this.planes, { x: X(x), y: Y(y) - 32, hx: X(x), hy: Y(y) - 32, hw: 28, hh: 11, ph: x * .7, dead: 0 });
      else if (c === 'j') put(this.pens, { x: X(x), y: Y(y) - 20, y0: Y(y) - 20, yf: floorUnder(x, y) - 34, hw: 9, hh: 34, st: 0, t: 0 });
      else if (c === 'K') { const yf = floorUnder(x, y) - 60; W.extra.push(put(this.crush, { x: X(x), y: Y(y) - 24, y0: Y(y) - 24, yf, hw: 54, hh: 40, solid: true, st: 0, vy: 0, ph: x * .37 })); }
      else if (c === 'b') put(this.springs, { x: X(x), y: Y(y) - 10, t: 9 });
      else if (c === 'x') put(this.crumb, { x: X(x), y: y * T, i: y * w + x, st: 0, t: 0 });
      else if (c === 'Y' && !(W.ch(x - 1, y) === 'Y')) { let k = x; while (W.ch(k, y) === 'Y') k++; put(this.floors, { x: (x + k) / 2 * T, y: y * T, x0: x, x1: k, row: y, torn: false }); }
      else if (c === 'M' || c === 'V') { const R = (d.range || 3) * T; W.extra.push(put(this.planks, { x: X(x), y: Y(y) - T + 12, hx: X(x), hy: Y(y) - T + 12, hw: 60, hh: 7, solid: true, oneway: true, ax: c === 'M' ? 'x' : 'y', R, per: 2600 + R * 4, ph: x * .9 + y * .5, vx: 0, vy: 0 })); }
      else if (c === 'i') put(this.signs, { x: X(x), y: Y(y) - 60, col: x });
      else if (c === 'G') this.goal = { x: X(x), y: Y(y) - 60, cx: x, cy: y };
    }
    this.signs.sort((a, b) => a.col - b.col).forEach((s, k) => { s.s = (d.signs || [])[k] || ''; });
    const pp = [...this.plates].sort((a, b) => a.cx - b.cx), gg = [...this.gates].sort((a, b) => a.cx - b.cx); pp.forEach((p, k) => { p.gate = gg[k]; });
    this.me = { x: 0, y: 0, vx: 0, vy: 0, hw: 20, hh: 38 }; this.S = { f: 'hero' }; this.boss = d.boss ? BOSS[d.boss].make(this) : null; this.spawn(true);
  }
  get n() { return this.get.reduce((a, q) => a + (q.k === '*' && q.got ? 1 : 0), 0); } get of() { return this.get.reduce((a, q) => a + (q.k === '*' ? 1 : 0), 0); }
  spawn(first) {
    const b = !first && this.beds.find(q => q.on) || this.start; Object.assign(this.S, { dead: 0, coy: 0, buf: 0, inv: first ? 0 : .9, tk: 0, gl: 0, floor: false, on: -1, face: 1, jp: false }); this.me.x = b.x; this.me.hh = 38; this.me.y = b.y - 38; this.me.vx = this.me.vy = 0; this.shots.length = 0; this.fold('hero', true);
    for (const q of this.crumb) { q.st = 0; q.t = 0; this.W.gone[q.i] = false; } for (const q of this.pens) { q.y = q.y0; q.st = 0; } for (const q of this.floors) this.tear(q, false); if (this.boss) BOSS[this.d.boss].again(this, this.boss, first);
  }
  snap() { const o = { me: { ...this.me }, S: { ...this.S }, t: this.t, run: this.run, shots: this.shots.map(q => ({ ...q })), boss: this.boss && { ...this.boss }, jump: this.in.jump, L: {} }; for (const k in KEEP) if (this[k].length) o.L[k] = this[k].map(q => KEEP[k].map(a => q[a])); return o; }
  load(o) { Object.assign(this.me, o.me); Object.assign(this.S, o.S); this.t = o.t; this.run = o.run; this.in.jump = o.jump; this.in.hit = false; this.shots = o.shots.map(q => ({ ...q })); if (o.boss) Object.assign(this.boss, o.boss); for (const k in o.L) this[k].forEach((q, i) => KEEP[k].forEach((a, j) => { q[a] = o.L[k][i][j]; })); for (const q of this.crumb) this.W.gone[q.i] = q.st === 2; for (const q of this.floors) this.tear(q, q.torn); }
  tear(q, on) { q.torn = on; for (let x = q.x0; x < q.x1; x++) this.W.torn[q.row * this.W.w + x] = on; }
  blocked(cx, bot, f) { const x0 = cx - f.w / 2 + 1, x1 = cx + f.w / 2 - 1, y0 = bot - f.h + 1, y1 = bot - 1; for (let y = Math.floor(y0 / T); y <= Math.floor(y1 / T); y++) for (let x = Math.floor(x0 / T); x <= Math.floor(x1 / T); x++) if (this.W.solid(x, y)) return true; return this.W.extra.some(m => m.solid && !m.oneway && m.x - m.hw < x1 && m.x + m.hw > x0 && m.y - m.hh < y1 && m.y + m.hh > y0); }
  fold(k, force) {
    const { me, S } = this; if (!force && (k === S.f || S.dead)) return false; const f = FORM[k], bot = me.y + me.hh; let nx = me.x;
    if (!force) { if (k !== 'box' && S.tk > 0) { this.ev('nope', 'Not on the tacks.'); return false; } nx = null; for (const o of [0, -6, 6, -12, 12, -18, 18, -24, 24, -32, 32]) if (!this.blocked(me.x + o, bot, f)) { nx = me.x + o; break; } if (nx === null) { this.ev('nope'); return false; } }
    me.x = nx; me.hw = f.w / 2; me.hh = f.h / 2; me.y = bot - me.hh; if (!force) { if (k !== 'roll') me.vx = clamp(me.vx, -f.speed, f.speed); if (k === 'flat') me.vy = Math.min(me.vy, 200); } S.f = k; this.ev('fold', k, force); return true;
  }
  die(why) { const S = this.S; if (S.dead || S.inv > 0 && why !== 'water' && why !== 'fall' && why !== 'shred' && why !== 'again') return true; S.dead = .01; this.deaths++; this.ev('die', why); return true; }
  slide(dx) { const { me, W } = this, s = Math.sign(dx), cx = Math.floor((me.x + dx + s * me.hw) / T); for (let y = Math.floor((me.y - me.hh + .5) / T); y <= Math.floor((me.y + me.hh - .5) / T); y++) if (W.solid(cx, y)) return; for (const m of W.extra) if (m.solid && !m.oneway && Math.abs(me.x + dx - m.x) < me.hw + m.hw && Math.abs(me.y - m.y) < me.hh + m.hh - .5) return; me.x += dx; }
  bounce(v) { const { me, S } = this; me.vy = S.f === 'box' ? -v * .55 : -v; S.jp = false; }
  /* Coming down on something from above. */
  stomps(b, pv, dt) { const me = this.me; return pv > 60 && me.y + me.hh - pv * dt * 2 < b.y - b.hh + 20; }
  step(dt) {
    const { W, me, S, ev } = this; this.t += dt; const t = this.t, f = FORM[S.f]; let ix = this.in.mx; if (Math.abs(ix) < .25) ix = 0; else ix = Math.abs(ix) > .7 ? Math.sign(ix) : ix; if (ix) S.face = Math.sign(ix); S.inv -= dt; S.tk -= dt; S.gl -= dt; const stuck = S.gl > 0 && S.f !== 'flat';
    for (const o of this.planks) { const a = t * 1000 / o.per * TAU + o.ph, px = o.x, py = o.y; if (o.ax === 'x') o.x = o.hx + Math.sin(a) * o.R / 2; else o.y = o.hy + Math.sin(a) * o.R / 2; o.vx = (o.x - px) / dt; o.vy = (o.y - py) / dt; if (S.on >= 0 && W.extra[S.on] === o) { me.x += o.x - px; me.y = o.y - o.hh - me.hh; } }
    for (const q of this.crush) if (this.crusher(q, dt)) return this.die('crush');
    const top = stuck ? .32 : 1, c = S.floor ? 1 : f.air; if (ix) me.vx = mv(me.vx, ix * f.speed * top, (Math.sign(me.vx) !== Math.sign(ix) && me.vx ? f.accel + f.drag : f.accel) * (stuck ? 3 : c) * dt); else me.vx = mv(me.vx, 0, (S.floor ? f.drag : f.drag * .25) * dt);
    S.coy = S.floor ? .11 : S.coy - dt; S.buf -= dt; if (this.in.hit) { S.buf = .13; this.in.hit = false; } me.vy += 2400 * dt;
    if (S.buf > 0 && S.coy > 0) { me.vy = -f.jump * (stuck ? .5 : 1); S.buf = S.coy = 0; S.on = -1; S.jp = true; ev('jump'); }
    if (S.jp && !this.in.jump) { if (me.vy < -200) me.vy *= .5; S.jp = false; } if (me.vy >= 0) S.jp = false;
    if (f.fan) for (const q of this.fans) if (Math.abs(q.x - me.x) < 32 + me.hw && me.y + me.hh > q.y0 && me.y - me.hh < q.y1) { me.vy = mv(me.vy, -f.fan, 4200 * dt); break; }
    if (me.vy > f.maxFall) me.vy = mv(me.vy, f.maxFall, 6000 * dt);
    if (S.f === 'roll' && Math.abs(me.vx) >= 480) for (const w of this.walls) if (w.solid && over(me, w.x, w.y, w.hw + 10, w.hh)) { w.solid = false; ev('rip', w); }
    const pv = me.vy, r = W.move(me, dt); S.on = r.m && r.floor ? W.extra.indexOf(r.m) : -1;
    if (r.floor && !S.floor && pv > 380) ev('land', S.f, pv); S.floor = r.floor;
    if (r.floor && r.on) { // what is underfoot
      const c2 = W.ch(...r.on); if (c2 === '>' || c2 === '<') this.slide((c2 === '>' ? PUSH : -PUSH) * dt);
      if (c2 === 'Y' && S.f === 'box' && pv > 560) { const q = this.floors.find(z => z.row === r.on[1] && r.on[0] >= z.x0 && r.on[0] < z.x1); if (q && !q.torn) { this.tear(q, true); S.floor = false; me.vy = pv * .5; ev('tear', q); } }
      if (c2 === 'x') { const q = this.at[r.on[1] * W.w + r.on[0]]; if (q.st === 0) { q.st = 1; q.t = 0; ev('creak', q); } }
    }
    for (const q of this.crumb) if (q.st) { q.t += dt; if (q.st === 1 && q.t > .5) { q.st = 2; q.t = 0; W.gone[q.i] = true; ev('crumble', q); } else if (q.st === 2 && q.t > 2.6 && !over(me, q.x, q.y + 20, 32, 24)) { q.st = 0; W.gone[q.i] = false; } }
    for (const q of this.get) if (!q.got && over(me, q.x, q.y, 22, 26)) { q.got = true; ev('get', q); }
    for (const q of this.springs) { q.t += dt; if (me.vy >= 0 && pv > 0 && over(me, q.x, q.y, 24, 12) && q.t > .12) { me.vy = -f.spring; S.jp = false; S.floor = false; S.coy = 0; q.t = 0; ev('spring', q); } else if (S.floor && over(me, q.x, q.y, 14, 12) && q.t > .12) { me.vy = -f.spring; S.floor = false; S.coy = 0; q.t = 0; ev('spring', q); } }
    for (const q of this.glue) if (over(me, q.x, q.y, 30, 9)) S.gl = .06;
    for (const q of this.tacks) if (over(me, q.x, q.y, 27, 9)) { if (S.f === 'box') S.tk = .12; else return this.die('tacks'); }
    for (const q of this.water) if (over(me, q.x, q.y, 28, 16)) return this.die('water');
    for (const q of this.plates) if (!q.on && over(me, q.x, q.y, 28, 13)) { if (S.f === 'box') { q.on = true; if (q.gate) { q.gate.solid = false; q.gate.open = .001; } ev('plate', q); } else if (!q.hint) { q.hint = true; ev('light'); } }
    for (const b of this.beds) if (!b.on && over(me, b.x, b.y - 60, 28, 64)) { for (const q of this.beds) q.on = false; b.on = true; ev('stamp', b); }
    if (this.foes(dt, pv)) return; if (this.boss && BOSS[this.d.boss].step(this, this.boss, dt, pv)) return;
    if (me.y - me.hh > W.h * T + T) return this.die('fall');
    if (this.goal && (!this.boss || this.boss.done) && over(me, this.goal.x, this.goal.y, 32, 60)) { this.run = false; ev('goal'); }
  }
  crusher(q, dt) {
    const { me } = this, P = CRUSH.reduce((a, b) => a + b), k = ((this.t + q.ph) % P + P) % P, a = CRUSH[0], b = a + CRUSH[1], c = b + CRUSH[2], d = c + CRUSH[3], py = q.y, was = q.st; if (k < b) { q.y = q.y0; q.st = k < a ? 0 : 1; } else if (k < c) { const z = (k - b) / CRUSH[2]; q.y = q.y0 + (q.yf - q.y0) * z * z; q.st = 2; } else if (k < d) { q.y = q.yf; q.st = 3; } else { q.y = q.yf + (q.y0 - q.yf) * (k - d) / CRUSH[4]; q.st = 4; }
    q.vy = (q.y - py) / dt; if (was === 2 && q.st === 3) this.ev('slam', q); if (this.S.on >= 0 && this.W.extra[this.S.on] === q) me.y = q.y - q.hh - me.hh; return (q.st === 2 || was === 2) && over(me, q.x, q.y, q.hw - 2, q.hh) && me.y > q.y - 10;
  }
  walk(b, dt) { const { W } = this, q = W.move(b, dt); if (q.left) b.dir = 1; else if (q.right) b.dir = -1; else if (q.floor) { const ex = b.x + b.dir * 27, cx = Math.floor(ex / T), cy = Math.floor((b.y + b.hh + 8) / T); if (!W.solid(cx, cy) && !W.oneway(cx, cy) || this.tacks.some(k => Math.abs(k.x - ex) < 26 && Math.abs(k.y - b.y) < 24) || this.water.some(k => Math.abs(k.x - ex) < 26 && Math.abs(k.y - b.y) < 40)) b.dir *= -1; } return q; }
  foes(dt, pv) {
    const { me, S, ev, t } = this, fast = S.f === 'roll' && Math.abs(me.vx) > 300;
    for (const b of this.bugs) { if (b.dead) continue; b.t += dt; b.vy = Math.min(b.vy + 2400 * dt, 900); b.vx = b.dir * 110; this.walk(b, dt); if (over(me, b.x, b.y, b.hw, b.hh)) { if (fast || pv > 60 && me.y + me.hh - pv * dt * 2 < b.y + 6) { b.dead = .001; ev('stomp', b); if (S.f !== 'roll') { me.vy = S.f === 'box' ? -380 : -720; S.jp = false; } } else return this.die('bug'); } }
    for (const b of this.snips) {
      if (b.dead || Math.abs(b.x - me.x) > 1100) continue; b.t += dt; b.vy = Math.min(b.vy + 2400 * dt, 900); const near = Math.abs(b.x - me.x) < 460 && Math.abs(b.y - me.y) < 300;
      if (b.air) { b.vx = b.dir * 210; const q = this.W.move(b, dt); if (q.left) b.dir = 1; if (q.right) b.dir = -1; if (q.floor) { b.air = false; b.t = 0; ev('clack', b); } } else { if (near) b.dir = me.x > b.x ? 1 : -1; b.vx = near ? 0 : b.dir * 70; const d = b.dir; this.walk(b, dt); if (near) b.dir = d; if (near && b.t > 1.25) { const ex = b.x + b.dir * 150, cx = Math.floor(ex / T); let ok = false; for (let k = 0; k < 4; k++) if (this.W.solid(cx, Math.floor((b.y + b.hh + 8) / T) + k) || this.W.oneway(cx, Math.floor((b.y + b.hh + 8) / T) + k)) ok = true; if (ok) { b.vy = -760; b.air = true; ev('hop', b); } else b.t = .6; } }
      const open = b.air || b.t > .85 && near; b.open = open; if (over(me, b.x, b.y, b.hw, b.hh)) { const down = this.stomps(b, pv, dt); if (fast || down && (!open || S.f === 'box')) { b.dead = .001; ev('stomp', b); if (S.f !== 'roll') this.bounce(720); } else return this.die('snips'); }
    }
    for (const b of this.guns) {
      if (b.dead) continue; const dx = me.x - b.x; b.dir = dx > 0 ? 1 : -1; if (Math.abs(dx) < 620 && Math.abs(me.y - b.y) < 230) { b.t += dt; if (b.t > 1.9) { b.t = 0; this.shots.push({ x: b.x + b.dir * 40, y: b.y - 16, vx: b.dir * 430, vy: 0, l: 2.2, k: 't' }); ev('shoot', b); } } else b.t = Math.min(b.t, 1.2);
      if (Math.abs(dx) < me.hw + b.hw - 2 && (S.f === 'roll' && Math.abs(me.vx) > 300 && Math.abs(me.y - b.y) < me.hh + b.hh || pv > 200 && Math.abs(me.y + me.hh - (b.y - b.hh)) < 8 + pv * dt)) { b.dead = .001; b.solid = false; ev('stomp', b); if (S.f !== 'roll') this.bounce(720); }
      else if (fast && Math.abs(dx) < me.hw + b.hw + 6 && Math.abs(me.y - b.y) < me.hh + b.hh - 2) { b.dead = .001; b.solid = false; ev('stomp', b); }
    }
    for (const b of this.planes) { if (b.dead) { b.dead += dt; if (b.dead > 3.2) b.dead = 0; else continue; } const a = t * 1.15 + b.ph; b.x = b.hx + Math.sin(a) * 3 * T; b.y = b.hy + Math.sin(a * 2) * 20; b.dir = Math.cos(a) > 0 ? 1 : -1; if (over(me, b.x, b.y, b.hw, b.hh)) { if (fast || this.stomps(b, pv, dt) || pv > 60 && me.y + me.hh < b.y + 16) { b.dead = .001; ev('stomp', b); if (S.f !== 'roll') this.bounce(860); } else return this.die('plane'); } }
    for (const q of this.pens) { q.t += dt; if (q.st === 0) { if (Math.abs(me.x - q.x) < 74 && me.y > q.y && me.y < q.yf + 60) { q.st = 1; q.t = 0; } } else if (q.st === 1) { if (q.t > .24) { q.st = 2; q.t = 0; } } else if (q.st === 2) { q.y = Math.min(q.yf, q.y + 1450 * dt); if (over(me, q.x, q.y, q.hw, q.hh)) { if (S.f !== 'box') return this.die('pencil'); q.st = 4; ev('bonk', q); } else if (q.y >= q.yf) { q.st = 3; q.t = 0; ev('stick', q); } } else if (q.st === 3) { if (q.t > .7) q.st = 4; } else { q.y -= 330 * dt; if (q.y <= q.y0) { q.y = q.y0; q.st = 0; } } }
    for (let i = this.shots.length - 1; i >= 0; i--) { const q = this.shots[i]; q.x += q.vx * dt; q.y += q.vy * dt; q.l -= dt; const hw = q.k === 't' ? 16 : 12, hh = q.k === 't' ? 7 : 12; if (q.l <= 0 || this.W.solid(Math.floor(q.x / T), Math.floor(q.y / T)) || this.gates.some(g => g.solid && Math.abs(g.x - q.x) < g.hw && Math.abs(g.y - q.y) < g.hh) || this.walls.some(g => g.solid && Math.abs(g.x - q.x) < g.hw && Math.abs(g.y - q.y) < g.hh)) { ev('fizz', q); this.shots.splice(i, 1); continue; } if (over(me, q.x, q.y, hw, hh)) { if (S.f === 'box') { ev('stuck', q); this.shots.splice(i, 1); } else return this.die('tape'); } }
    return false;
  }
}

/* ---------- the four bosses. Each keeps flat values only, so a snapshot is a copy. ---------- */
const arena = s => { const f = (s.W.h - 2) * T; return { L: T, R: (s.W.w - 1) * T, floor: f }; };
export const BOSS = {
  /* Old Chomper charges with his mouth open. Lie flat, let him hit the wall, then jump on his head. */
  stapler: {
    make: s => { const a = arena(s); return { k: 'stapler', hp: 3, x: a.R - 5 * T, y: a.floor - 70, hw: 92, hh: 44, dir: -1, st: 'sleep', t: 0, runs: 0, done: false }; },
    again(s, b, first) { const a = arena(s); if (!b.done) Object.assign(b, { x: a.R - 5 * T, dir: -1, st: first ? 'sleep' : 'look', t: 0, runs: 0 }); },
    step(s, b, dt, pv) {
      if (b.done) return false; const { me, S } = s, a = arena(s); b.t += dt; const go = (st) => { b.st = st; b.t = 0; }, hurry = 3 - b.hp + (s.d.fast || 0);
      if (b.st === 'sleep') { if (me.x > a.L + 6 * T || b.t > 5) { go('look'); s.ev('boss', b); } }
      else if (b.st === 'look') { b.dir = me.x > b.x ? 1 : -1; if (b.t > 1 - hurry * .15) { go('wind'); s.ev('growl', b); } }
      else if (b.st === 'wind') { b.x -= b.dir * 40 * dt; if (b.t > .62) go('charge'); }
      else if (b.st === 'charge') { b.x += b.dir * (600 + hurry * 90) * dt; if (b.x < a.L + b.hw || b.x > a.R - b.hw) { b.x = clamp(b.x, a.L + b.hw, a.R - b.hw); b.runs++; if (b.runs > hurry) { b.runs = 0; go('jam'); s.ev('jam', b); } else { b.dir *= -1; go('turn'); s.ev('thud', b); } } }
      else if (b.st === 'turn') { if (b.t > .42) go('charge'); }
      else if (b.st === 'jam') { if (b.t > 2.7) go('look'); }
      else if (b.st === 'ouch') { if (b.t > 1.1) { if (b.hp <= 0) { b.done = true; s.ev('beaten', b); return false; } go('look'); } }
      const low = b.st === 'jam' || b.st === 'ouch', y = low ? a.floor - 40 : a.floor - 70; b.y = mv(b.y, y, 300 * dt);
      if (over(me, b.x, b.y, b.hw, b.hh) && b.st !== 'ouch' && b.st !== 'sleep') { if (b.st === 'jam') { if (s.stomps(b, pv, dt)) { b.hp--; go('ouch'); s.ev('hurt', b); s.bounce(820); S.inv = 1; } } else return s.die('chomp'); }
      return false;
    },
  },
  /* The Dispenser follows overhead on a rail. Stand on a red plate as a box when he is under a parcel. */
  dispenser: {
    make: s => { const a = arena(s); return { k: 'dispenser', hp: 3, x: a.R - 6 * T, y: a.floor - 7.2 * T, vx: 0, hw: 70, hh: 46, st: 'sleep', t: 0, sh: 0, p0: 0, p1: 0, p2: 0, done: false }; },
    again(s, b, first) { const a = arena(s); if (!b.done) Object.assign(b, { x: a.R - 6 * T, vx: 0, st: first ? 'sleep' : 'hunt', t: 0, sh: 0, p0: 0, p1: 0, p2: 0 }); for (const p of s.plates) p.on = false; },
    step(s, b, dt) {
      const { me } = s, a = arena(s), hurry = 3 - b.hp + (s.d.fast || 0); b.t += dt; for (let i = 0; i < 3; i++) { const p = s.plates[i], k = 'p' + i; if (b[k] > 0) { b[k] -= dt; if (b[k] <= 0) { b[k] = 0; if (p) p.on = false; s.ev('hoist', p); } } else if (p && p.on && !b.done) { b[k] = 4.2; const hit = b.st === 'hunt' && Math.abs(b.x - p.x) < b.hw + 34; s.ev('drop', p, hit); if (hit) { b.hp--; b.st = 'ouch'; b.t = 0; s.ev('hurt', b); s.shots.length = 0; } } }
      if (b.done) return false;
      if (b.st === 'sleep') { if (me.x > a.L + 5 * T || b.t > 5) { b.st = 'hunt'; b.t = 0; s.ev('boss', b); } }
      else if (b.st === 'hunt') { b.vx = mv(b.vx, clamp((me.x - b.x) * 3, -1, 1) * (190 + hurry * 45), 520 * dt); if (Math.abs(me.x - b.x) < 12) b.vx = mv(b.vx, 0, 900 * dt); b.x = clamp(b.x + b.vx * dt, a.L + b.hw, a.R - b.hw); b.sh += dt; if (b.sh > 1.75 - hurry * .22) { b.sh = 0; const y = b.y + 50; for (const v of hurry === 0 ? [0] : hurry === 1 ? [-120, 120] : [-190, 0, 190]) s.shots.push({ x: b.x, y, vx: v, vy: 400, l: 2.4, k: 'b' }); s.ev('shoot', b); } }
      else if (b.st === 'ouch') { if (b.t > 1.5) { if (b.hp <= 0) { b.done = true; s.ev('beaten', b); } else { b.st = 'hunt'; b.t = 0; b.sh = 0; } } }
      return false;
    },
  },
  /* The Shredder only knows one direction. Outrun it, then feed it something heavy. */
  shredder: {
    make: () => ({ k: 'shredder', hp: 1, x: -4 * T, st: 'sleep', t: 0, done: false, hw: 60, hh: 400, y: 0 }),
    again(s, b, first) { if (!b.done) Object.assign(b, { x: first ? -4 * T : s.me.x - 10 * T, st: first ? 'sleep' : 'run', t: 0 }); },
    step(s, b, dt) {
      const { me } = s; b.t += dt; if (b.done) return false; const last = s.plates[s.plates.length - 1]; if (last && last.on) { b.done = true; b.st = 'jam'; b.t = 0; s.ev('hurt', b); s.ev('beaten', b); return false; }
      if (b.st === 'sleep') { if (me.x > 9 * T) { b.st = 'run'; b.t = 0; s.ev('boss', b); } } else { const gap = me.x - b.x; b.x += (gap > 13 * T ? 520 : gap > 9 * T ? 330 : 262 + (s.d.fast ? 26 : 0)) * dt * Math.min(1, b.t); const end = last ? last.x - 7 * T : 1e9; if (b.x > end) b.x = Math.min(b.x, end + (b.x - end) * .4); if (me.x - me.hw < b.x + b.hw) return s.die('shred'); }
      return false;
    },
  },
  /* The Cat. Roll into a resting paw to tickle it, three times. Then be a box, and hope. */
  cat: {
    make: s => { const a = arena(s); return { k: 'cat', hp: 3, x: a.R - 6 * T, y: a.floor - 3.4 * T, hw: 62, hh: 3.4 * T, st: 'sleep', t: 0, dir: -1, n: 0, sit: 0, done: false }; },
    again(s, b, first) { if (!b.done) Object.assign(b, { st: first ? 'sleep' : b.hp > 0 ? 'aim' : 'curious', t: 0, n: 0, sit: 0 }); },
    step(s, b, dt) {
      const { me, S } = s, a = arena(s), hurry = 3 - b.hp + (s.d.fast || 0); b.t += dt; if (b.done) return false; const go = st => { b.st = st; b.t = 0; }, mid = (a.L + a.R) / 2;
      if (b.st === 'sleep') { if (me.x > a.L + 6 * T || b.t > 5) { go('aim'); s.ev('boss', b); } }
      else if (b.st === 'aim') { b.x = mv(b.x, clamp(me.x, a.L + 70, a.R - 70), 520 * dt); if (b.t > 1.25 - hurry * .15) go('lock'); }
      else if (b.st === 'lock') { if (b.t > .36) { go('slam'); } }
      else if (b.st === 'slam') { if (b.t > .1 && b.n >= 0) { if (b.t - dt <= .1) s.ev('slam', b); if (b.t < .2 && Math.abs(me.x - b.x) < b.hw + me.hw - 6) return s.die('paw'); } if (b.t > .2) go('rest'); }
      else if (b.st === 'rest') { if (Math.abs(me.x - b.x) < b.hw + me.hw) { if (S.f === 'roll' && Math.abs(me.vx) > 420) { b.hp--; go('ouch'); s.ev('hurt', b); me.vx *= -.4; me.vy = -300; } else { const d = Math.sign(me.x - b.x) || 1; me.x = b.x + d * (b.hw + me.hw + .1); if (Math.sign(me.vx) === -d) me.vx = 0; } } if (b.st === 'rest' && b.t > 1.7) { b.n++; if (b.n % 3 === 2) { b.dir = me.x > mid ? -1 : 1; b.x = b.dir > 0 ? a.L - 120 : a.R + 120; go('ready'); s.ev('growl', b); } else go('aim'); } }
      else if (b.st === 'ready') { if (b.t > .8) go('swipe'); }
      else if (b.st === 'swipe') { b.x += b.dir * 640 * dt; if (Math.abs(me.x - b.x) < 80 + me.hw - 8 && me.y + me.hh > a.floor - 92 && me.y - me.hh < a.floor - 24) return s.die('paw'); if (b.x > a.R + 160 || b.x < a.L - 160) { b.n++; b.x = clamp(b.x, a.L + 70, a.R - 70); go('aim'); } }
      else if (b.st === 'ouch') { if (b.t > 1.2) { b.n = 0; if (b.hp <= 0) { go('curious'); s.ev('curious', b); } else go('aim'); } }
      else if (b.st === 'curious') { b.x = mv(b.x, mid, 300 * dt); const ok = S.f === 'box' && Math.abs(me.x - mid) < 78 && S.floor; b.sit = clamp(b.sit + (ok ? dt : -dt), 0, 1.5); if (b.sit >= 1.5) { b.done = true; go('sat'); s.ev('beaten', b); } }
      return false;
    },
  },
};

/* the mirror world: the same level the other way round. Bosses stay as they are and are quicker instead. */
export const mirror = l => { if (l.boss) return { ...l, fast: 1 }; const w = Math.max(...l.map.map(r => r.length)), sw = { '<': '>', '>': '<', i: '.' }; return { ...l, theme: { desk: 'deskdusk', deskdusk: 'desk', street: 'dawn', dawn: 'street' }[l.theme] || l.theme, signs: [], map: l.map.map(r => [...r.padEnd(w, '.')].reverse().map(c => sw[c] || c).join('')) }; };
