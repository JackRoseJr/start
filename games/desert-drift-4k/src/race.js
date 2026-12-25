/* A race or a drift trial, by Desert Drift's rules. No pictures in here. Produced by Jack Orville Rose Jr. */
import { Car, Rival } from './car.js';
import { CARS } from './data.js';
import { quick } from './rng.js';
export const AI_NAMES = ['Sandy', 'Rex', 'Mira', 'Zephyr', 'Kofi', 'Talia', 'Dusty', 'Nova'], AI_COLORS = ['#f4a259', '#5bc0eb', '#9bc53d', '#c3423f', '#7d5ba6', '#fde74c'], SKILL = [.84, .93, 1];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export class Race {
  constructor(world, o) { // o: mode, carId, difficulty, demo
    this.track = world.track; this.scatter = world.scatter; this.ground = world.ground; this.mode = o.mode; this.laps = o.mode === 'race' ? this.track.data.laps : this.track.data.trial_laps; this.time = 0; this.count = 3.6; this.lastCount = 4; this.state = 0; this.cars = []; this.order = []; this.heard = []; this.done = -1; this.demo = !!o.demo;
    const n = o.mode === 'race' ? 3 : 0, base = SKILL[clamp(o.difficulty ?? 1, 0, 2)] * this.track.data.ai_skill, r = quick(o.seed ?? Math.floor(Math.random() * 1e9)), names = AI_NAMES.slice(); for (let i = names.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [names[i], names[j]] = [names[j], names[i]]; }
    for (let i = 0; i <= n; i++) { const me = i === n, d = me ? CARS.find(c => c.id === o.carId) || CARS[0] : { ...CARS[Math.floor(r() * CARS.length)], color: AI_COLORS[i] }, c = new Car(d, this), s = this.track.slot(i); c.put(s[0], s[1], s[2]); c.offset = this.track.length - 70 - Math.floor(i / 2) * 95; c.who = me ? 'You' : names[i]; if (me) { this.player = c; c.isPlayer = true; c.driver = o.demo ? Object.assign(new Rival(1, r), { style: .9 }) : o.driver; } else c.driver = new Rival(base * r.r(.96, 1.03), r); this.cars.push(c); this.save(c); }
  }
  on(what, ...a) { this.heard.push([what, ...a]); }
  save(c) { c.px = c.x; c.py = c.y; c.prot = c.rot; c.ph = c.h; }
  step(dt) {
    for (const c of this.cars) this.save(c);
    if (this.state === 0) { this.count -= dt; const k = Math.ceil(this.count); if (k !== this.lastCount && k <= 3 && k >= 1) { this.lastCount = k; this.on('count', k); } for (const c of this.cars) c.step(dt); if (this.count <= 0) { this.state = 1; this.on('go'); for (const c of this.cars) c.frozen = false; } return; }
    this.time += dt; for (const c of this.cars) c.step(dt); this.hits(); for (const c of this.cars) if (!c.finished) { c.advance(this.time, dt); if (c.laps >= this.laps) this.finish(c); } this.places(); this.band(); if (this.done > 0) { this.done -= dt; if (this.done <= 0) this.on('results'); }
    for (const c of this.cars) if (Math.abs(c.rot - c.prot) > 3) c.prot = c.rot;
  }
  hits() {
    const C = this.cars; for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) { const a = C[i], b = C[j], dx = b.x - a.x, dy = b.y - a.y, m = a.radius + b.radius, d = Math.hypot(dx, dy); if (d >= m || d < .001 || Math.abs(a.h - b.h) > 1.6) continue; const nx = dx / d, ny = dy / d, o = m - d, tm = a.mass + b.mass; a.x -= nx * o * b.mass / tm; a.y -= ny * o * b.mass / tm; b.x += nx * o * a.mass / tm; b.y += ny * o * a.mass / tm; const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (rel >= 0) continue; const k = -1.4 * rel / tm; a.vx -= nx * k * b.mass; a.vy -= ny * k * b.mass; b.vx += nx * k * a.mass; b.vy += ny * k * a.mass; if (-rel > 170) { a.fail(); b.fail(); if (a === this.player || b === this.player) this.on('bump', a, b, -rel); } }
    const B = this.track.bounds, e = 1600; for (const c of C) { if (!c.air || c.h - this.ground.h(c.x / 11, c.y / 11) < 1.6) for (const h of this.scatter.hits) { const r = h.r + c.radius * .8, dx = c.x - h.x, dy = c.y - h.y; if (Math.abs(dx) < r && Math.abs(dy) < r) { const d = Math.hypot(dx, dy); if (d < r && d > .001) { const v = c.impact(dx / d, dy / d, r - d, .35); if (v > 60 && v <= 150 && c === this.player) this.on('tap', c, v); } } }
      const x = clamp(c.x, B[0] - e, B[2] + e), y = clamp(c.y, B[1] - e, B[3] + e); if (x !== c.x || y !== c.y) { const px = x - c.x, py = y - c.y, l = Math.hypot(px, py); c.impact(px / l, py / l, l, .2); } }
  }
  places() { const run = this.cars.filter(c => !c.finished).sort((a, b) => b.progress - a.progress);[...this.order, ...run].forEach((c, i) => { c.place = i + 1; }); }
  band() { if (this.mode !== 'race') return; for (const c of this.cars) if (c !== this.player && c.driver instanceof Rival) c.driver.band = clamp(1 - (c.progress - this.player.progress) * .025, .9, 1.06); }
  finish(c) { c.finished = true; c.finishTime = this.time; this.order.push(c); if (c === this.player) { this.state = 2; c.driver = new Rival(.8); this.on('finish', c); this.done = 2.6; } }
  result() { const p = this.player; return { mode: this.mode, track_id: this.track.data.id, place: p.place, cars: this.cars.length, total_time: p.finishTime, best_lap: p.bestLap, drift_total: p.driftTotal, best_chain: p.bestChain }; }
}
