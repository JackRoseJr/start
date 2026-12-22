// Level-building kit. A level script lays ground and gaps along a path and drops things on it:
// s = metres along, u = metres sideways, h = height.
import { V, G } from './core.js';
import { GAME } from './game.js';
import { Builder } from './world.js';
import { Jar, Sparks, Plat, Foe, Hazard, Mailbox, Shard, Prism, Spokes, Gust, Pole, Cannon } from './entities.js';

/** Placement helpers shared by all levels. */
export class Kit {
  constructor(b) { this.b = b; this.sp = []; this.nj = 0; }
  jar(f, s, u = 0, t = 'spark', h = 0) { const p = f.at(s, u, h), j = G.addEnt(new Jar(p, t)); if (j.counts) this.nj++; return j; }
  /** stack of jars, bottom first */
  stack(f, s, u, ts, h = 0) { const a = []; ts.forEach((t, i) => { const p = f.at(s, u, h + i * .98), j = new Jar(p, t, i * .98); j.below = [...a]; a.push(j); G.addEnt(j); if (j.counts) this.nj++; }); return a; }
  row(f, s, us, t = 'spark', h = 0) { us.forEach(u => this.jar(f, s, u, t, h)); }
  sparks(f, s, u, n, ds = 1.4, h = 0, arc = 0, du = 0) { for (let i = 0; i < n; i++) this.sp.push(f.at(s + i * ds, u + i * du, .75 + h + (arc ? Math.sin((i + .5) / n * Math.PI) * arc : 0))); }
  ring(f, s, u, n = 8, r = 1.2, h = 0) { for (let i = 0; i < n; i++) { const a = i / n * 6.283; this.sp.push(f.at(s + Math.cos(a) * r, u + Math.sin(a) * r, .75 + h)); } }
  foe(f, k, s, u = 0, o = {}) { const p = f.at(s, u, o.h ?? 0), q = { ...o }; if (o.du) { q.a = f.at(s, u - o.du, o.h ?? 0); q.b = f.at(s, u + o.du, o.h ?? 0); } if (o.ds) { q.a = f.at(s - o.ds, u, o.h ?? 0); q.b = f.at(s + o.ds, u, o.h ?? 0); } return G.addEnt(new Foe(k, p, q)); }
  haz(f, k, s, u = 0, o = {}) { const across = V().copy(f.right); return G.addEnt(new Hazard(k, f.at(s, u, o.h ?? 0), { ...o, dir: o.along ? f.dir.clone().multiplyScalar(o.along) : across })); }
  plat(f, s, u = 0, o = {}) { const q = { ...o }; if (o.mv) q.to = f.dir.clone().multiplyScalar(o.mv[0]).addScaledVector(f.right, o.mv[1]).add(V(0, o.mv[2] ?? 0, 0)); return G.addEnt(new Plat(f.at(s, u, o.h ?? 0), q)); }
  /** A turning ring of n platforms, R metres from hub to platform, one turn every T seconds. */
  wheel(f, s, u, o = {}) { const q = { R: 3, n: 4, T: 10, w: 2.4, d: 2.2, ...o, axis: f.dir.clone() }, c = f.at(s, u, q.h ?? 0); for (let i = 0; i < q.n; i++) G.addEnt(new Plat(c, { ...q, h: undefined, kind: 'wheel', ph: i / q.n })); G.addEnt(new Spokes(c.clone().addScaledVector(f.right, f.dir.x ? -q.d / 2 - .3 : 0), q)); }
  /** A flat ring of n platforms turning round a pole. */
  carousel(f, s, u, o = {}) { const q = { R: 3.4, n: 4, T: 9, w: 2.4, d: 2.4, ...o, axis: f.dir.clone(), side: f.right.clone() }, c = f.at(s, u, q.h ?? 0); for (let i = 0; i < q.n; i++) G.addEnt(new Plat(c, { ...q, h: undefined, kind: 'carousel', ph: i / q.n })); G.addEnt(new Pole(c, q)); }
  /** Cannon at s that lands you `by` metres further on, dh metres above the start of this piece. h lifts the cannon itself. */
  cannon(f, s, by, o = {}) { return G.addEnt(new Cannon(f.at(s, o.u ?? 0, o.h ?? 0), f.at(0, o.tu ?? 0, 0).addScaledVector(f.dir, s + by).add(V(0, (o.dh ?? 0) + 1, 0)), o)); }
  gust(f, s, u = 0, o = {}) { return G.addEnt(new Gust(f.at(s, u, o.y ?? 0), o)); }
  check(f, s, u) { const m = new Mailbox(f.at(s, u), f.s0 + s); m.spawn = f.at(s, 0, .1); G.addEnt(m); }
  end(f, s) { G.addEnt(new Shard(f.at(s, 0))); G.addEnt(new Prism(f.at(s - 4.5, f.dir.x ? 0 : 1.8))); }
  /** A flight level: broom or plane through rings to a prize at the far end. */
  fly(f, len, rings, box) { G.addEnt(new Shard(f.at(len - 14, 0, 0), { free: 1 })); G.level.flyBox = box ?? { x: 8, y0: -3.4, y1: 6 }; G.ride = 'plane'; this.b.killY = -99; G.rings = rings; }
  done() { this.b.finish(); G.addEnt(new Sparks(this.sp)); return this.nj; }
}
const G2 = (b, m) => (len, o, fn) => { if (typeof o === 'function') { fn = o; o = {}; } const s0 = b.s; b[m](len, o, f => { f.s0 = s0; fn?.(f); }); };
/** Start a level: b builder, k kit, g(len, opts, fn) ground, x(len, opts, fn) gap. */
export const rig = (th, seed) => { const b = new Builder(GAME.themes[th], seed), k = new Kit(b); return { b, k, g: G2(b, 'ground'), x: G2(b, 'gap') }; };

