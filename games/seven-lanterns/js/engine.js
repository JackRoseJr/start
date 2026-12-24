/* Seven Lanterns - simulation. No DOM or graphics here, so the whole game can be run and tested headless.
   The world is a grid of 2 m cells, each with one floor and one ceiling height, plus moving boxes (doors, blocks, platforms). */
(function (root) {
'use strict';
const S = 2, G = 20, JUMP = 7.4, RUN = 5.2, WALK = 2.2, R = .35, HGT = 1.7, STEP = .56;
const DIRS = { e: [1, 0], w: [-1, 0], s: [0, 1], n: [0, -1] };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const hyp = Math.hypot;
const angDiff = (a, b) => { let d = (a - b) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

/* ---------- level builder: rooms are ASCII, links place them against each other ---------- */
const GLOBAL = {
  t: { e: 'torch' }, I: { e: 'column' }, '^': { e: 'spikes' }, C: { e: 'check' }, p: { e: 'plant' }, r: { e: 'rubble' },
  k: { e: 'salve' }, f: { e: 'flares' }, m: { e: 'foe', k: 'moth' }, e: { e: 'foe', k: 'skitter' }, W: { e: 'foe', k: 'warden' },
  Q: { e: 'foe', k: 'caster' }, o: { e: 'crumble', u: 'x' }, '*': { e: 'secret' }, u: { e: 'urn' }, c: { e: 'crystal' }
};
function build(def) {
  const rooms = {}, placed = [], links = [];
  for (const r of def.rooms) {
    const w = Math.max(...r.rows.map(s => s.length));
    rooms[r.n] = Object.assign({ h: 6, b: 0, st: def.style || 'built' }, r, { w, d: r.rows.length });
  }
  const first = rooms[def.rooms[0].n]; first.x = 0; first.z = 0; placed.push(first);
  for (const L of def.links) {
    const [an, side, ao, bn, bo, o = {}] = L, A = rooms[an], B = rooms[bn];
    if (!A || !B) throw new Error('link to missing room ' + an + '/' + bn);
    if (A.x === undefined) throw new Error('link from unplaced room ' + an);
    const len = o.len || 1, w = o.w || 2;
    if (side === 'e') { B.x = A.x + A.w + len; B.z = A.z + ao - bo; }
    if (side === 'w') { B.x = A.x - len - B.w; B.z = A.z + ao - bo; }
    if (side === 's') { B.z = A.z + A.d + len; B.x = A.x + ao - bo; }
    if (side === 'n') { B.z = A.z - len - B.d; B.x = A.x + ao - bo; }
    const horiz = side === 'e' || side === 'w';
    const lx = side === 'e' ? A.x + A.w : side === 'w' ? A.x - len : A.x + ao;
    const lz = side === 's' ? A.z + A.d : side === 'n' ? A.z - len : A.z + ao;
    links.push({ x: lx, z: lz, w: horiz ? len : w, d: horiz ? w : len, y: o.y !== undefined ? o.y : A.b, h: o.h || 3.5, o, horiz, side, A, B });
    placed.push(B);
  }
  let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
  for (const r of placed) { x0 = Math.min(x0, r.x); z0 = Math.min(z0, r.z); x1 = Math.max(x1, r.x + r.w); z1 = Math.max(z1, r.z + r.d); }
  const ox = 2 - x0, oz = 2 - z0, W = x1 - x0 + 4, D = z1 - z0 + 4, n = W * D;
  const w = { def, W, D, open: new Uint8Array(n), fl: new Float32Array(n), ce: new Float32Array(n), pool: new Array(n).fill(null), haz: new Array(n).fill(''),
    st: new Array(n).fill('built'), sky: new Uint8Array(n), room: new Array(n).fill(''), ents: [], warn: [] };
  const ix = (x, z) => z * W + x;
  for (const r of placed) {
    r.x += ox; r.z += oz;
    r.rows.forEach((row, z) => [...row].forEach((ch, x) => {
      if (ch === '#' || ch === ' ') return;
      const i = ix(r.x + x, r.z + z);
      if (w.open[i]) w.warn.push(`overlap ${r.n}/${w.room[i]} at ${x},${z}`);
      w.open[i] = 1; w.room[i] = r.n; w.st[i] = r.st; w.sky[i] = r.sky ? 1 : 0; w.ce[i] = r.b + r.h;
      let k = (r.key && r.key[ch]) || GLOBAL[ch], h = 0, u = ch;
      if (Array.isArray(k)) { k = k[0]; }
      if (k) { u = k.u || '.'; h = k.h || 0; if (k.c) w.ce[i] = r.b + k.c; }
      if (/[0-9]/.test(u)) h += +u * .5;
      if (u === 'x') { h = -14; w.haz[i] = 'abyss'; }
      if (u === 'v') { h = -(r.pit || 4); w.haz[i] = 'spike'; }
      if (u === 'L') { h = -2.2; w.haz[i] = 'lava'; }
      if (u === '~') { h = -(r.deep || 4); w.pool[i] = r.pool || 'p_' + r.n; }
      if (k && k.dy) h = -k.dy;
      if (k && k.pool) w.pool[i] = k.pool;
      w.fl[i] = r.b + h;
      if (k && k.e) {
        const y = (u === 'x' || u === 'v' || u === 'L' || (u === '~' && k.top)) ? r.b : w.fl[i];
        w.ents.push(Object.assign({}, k, { t: k.e, ch, room: r.n, cx: r.x + x, cz: r.z + z, x: (r.x + x + .5) * S, z: (r.z + z + .5) * S, y: y + (k.up || 0) }));
      }
    }));
  }
  w.links = links;
  for (const l of links) {
    l.x += ox; l.z += oz;
    for (let z = l.z; z < l.z + l.d; z++) for (let x = l.x; x < l.x + l.w; x++) {
      const i = ix(x, z); if (w.open[i]) w.warn.push('link overlaps ' + w.room[i]);
      w.open[i] = 1; w.fl[i] = l.y; w.ce[i] = l.y + l.h; w.st[i] = l.o.st || l.B.st; w.room[i] = 'link';
      if (l.o.pool) { w.pool[i] = l.o.pool; }
    }
    if (l.o.door) {
      const mid = l.horiz ? { x0: (l.x + l.w / 2) * S - .3, x1: (l.x + l.w / 2) * S + .3, z0: l.z * S, z1: (l.z + l.d) * S } : { x0: l.x * S, x1: (l.x + l.w) * S, z0: (l.z + l.d / 2) * S - .3, z1: (l.z + l.d / 2) * S + .3 };
      w.ents.push(Object.assign({ t: 'door', room: 'link', horiz: l.horiz, y: l.y, h: l.h, x: (mid.x0 + mid.x1) / 2, z: (mid.z0 + mid.z1) / 2, box: Object.assign({ y0: l.y, y1: l.y + l.h }, mid) }, l.o.door));
    }
  }
  // rooms must not touch each other except through links
  for (let z = 1; z < D - 1; z++) for (let x = 1; x < W - 1; x++) for (const [dx, dz] of [[1, 0], [0, 1]]) {
    const a = ix(x, z), b = ix(x + dx, z + dz);
    if (w.open[a] && w.open[b] && w.room[a] !== w.room[b] && w.room[a] !== 'link' && w.room[b] !== 'link') w.warn.push(`rooms touch ${w.room[a]}/${w.room[b]}`);
  }
  w.rooms = rooms;
  return w;
}

const FOES = {
  skitter: { hp: 40, r: .5, h: .8, sp: 3.6, dmg: 9, reach: 1.25, cd: 1.1, see: 13 },
  moth: { hp: 20, r: .4, h: .6, sp: 4.4, dmg: 6, reach: 1.1, cd: 1.3, see: 15, fly: 1 },
  warden: { hp: 170, r: .65, h: 2.2, sp: 2.4, dmg: 20, reach: 1.9, cd: 1.7, see: 14 },
  caster: { hp: 70, r: .5, h: 1.8, sp: 0, dmg: 11, reach: 15, cd: 2.4, see: 16, shoot: 1 },
  eel: { hp: 30, r: .45, h: .6, sp: 3.1, dmg: 9, reach: 1.2, cd: 1.4, see: 13, swim: 1 },
  boss: { hp: 780, r: 1.8, h: 3.6, sp: 1.6, dmg: 16, reach: 30, cd: 2.2, see: 60 }
};

class Game {
  constructor(def, snap, opts = {}) {
    this.def = def; this.w = build(def); this.opts = opts; this.god = !!opts.god; this.time = 0; this.ev = []; this.shots = []; this.done = false;
    this.flags = {}; this.timers = {}; this.boxes = []; this.foes = []; this.pools = {};
    this.stats = { time: 0, secrets: 0, foes: 0, hits: 0, deaths: 0 };
    this.seen = new Uint8Array(this.w.W * this.w.D);
    const P = def.pools || {};
    for (const p of this.w.pool) if (p && !this.pools[p]) this.pools[p] = null;
    for (const r of Object.values(this.w.rooms)) { const id = r.pool || 'p_' + r.n; if (id in this.pools && this.pools[id] === null) this.pools[id] = { y: (P[id] ? P[id].y : r.b - .3) }; }
    for (const id in P) { this.pools[id] = Object.assign({}, P[id], { base: P[id].y }); }
    this.ents = this.w.ents; let st = null;
    this.ents.forEach((e, i) => { e.i = i; this.initEnt(e); if (e.t === 'start') st = e; });
    if (!st) throw new Error('no start in ' + def.name);
    this.secretsTotal = this.ents.filter(e => e.t === 'secret').length;
    this.p = { x: st.x, y: st.y, z: st.z, vx: 0, vy: 0, vz: 0, yaw: st.yaw || 0, hp: 100, air: 1, st: 'free', ground: true, t: 0, fallY: st.y, inv: { salve: 1, flares: 3 }, items: {}, cool: 0, hurt: 0, wet: 0, roll: 0, foot: 0, anim: 'idle', aim: null, aimT: 0, box: null };
    this.last = null;
    if (snap) this.restore(snap);
    this.checkpoint(true);
  }
  emit(k, o) { this.ev.push(Object.assign({ k }, o)); }
  ci(x, z) { const a = Math.floor(x / S), b = Math.floor(z / S); return a < 0 || b < 0 || a >= this.w.W || b >= this.w.D ? -1 : b * this.w.W + a; }
  isOpen(i) { return i >= 0 && this.w.open[i]; }
  wallDir(e) { // direction pointing away from the nearest solid neighbour
    const w = this.w, y = e.y;
    for (const d of (e.face ? [e.face] : ['n', 'w', 'e', 's'])) { const [dx, dz] = DIRS[d], i = this.ci(e.x + dx * S, e.z + dz * S); if (!this.isOpen(i) || w.fl[i] > y + 1.6) return [-dx, -dz]; }
    return null;
  }
  initEnt(e) {
    const c = S / 2;
    const cellBox = (y0, y1, m = 0) => ({ x0: e.x - c + m, x1: e.x + c - m, z0: e.z - c + m, z1: e.z + c - m, y0, y1, e });
    switch (e.t) {
      case 'door': e.box.e = e; e.open = 0; this.boxes.push(e.box); break;
      case 'column': { const i = this.ci(e.x, e.z); e.top = this.w.ce[i]; e.box = { x0: e.x - .5, x1: e.x + .5, z0: e.z - .5, z1: e.z + .5, y0: e.y, y1: e.top, e }; this.boxes.push(e.box); break; }
      case 'block': e.box = cellBox(e.y, e.y + (e.size || 1.9), .06); e.home = [e.x, e.z]; e.mv = null; this.boxes.push(e.box); break;
      case 'crumble': e.box = cellBox(e.y - .35, e.y); e.s = 0; e.tm = 0; this.boxes.push(e.box); break;
      case 'plat': e.box = cellBox(e.y - .4, e.y, .05); e.ph = e.ph || 0; e.a = [e.x, e.y, e.z]; e.clock = (e.ph) * (e.T || 8); e.v = [0, 0, 0]; this.boxes.push(e.box); break;
      case 'bridge': e.box = cellBox(e.y - .35, e.y); this.boxes.push(e.box); e.on = !e.needs; if (!e.on) e.box.off = true; break;
      case 'torch': case 'lever': case 'dial': case 'lock': case 'glyph': case 'dart': { const d = this.wallDir(e); e.dir = d || [0, 1]; e.stand = !d; } if (e.t === 'dial') e.v = e.v || 0; if (e.t === 'dart') e.tm = (e.i * .37) % 1; break;
      case 'foe': { const f = FOES[e.k]; this.foes.push(Object.assign({ e, k: e.k, x: e.x, y: e.y + (f.fly ? 1.6 : 0), z: e.z, hx: e.x, hz: e.z, hy: e.y, yaw: Math.PI * (e.i % 7) / 3.5, cd: 1, wake: 0, st: 'idle', t: 0, vy: 0, flash: 0, grp: e.grp, dead: 0 }, f)); const o = this.foes[this.foes.length - 1]; o.hidden = !!e.hidden; if (e.big) { o.big = 1; o.hp *= 2; o.r *= 1.25; o.h *= 1.3; o.dmg *= 1.3; o.sp *= .9; } o.max = o.hp; break; }
      case 'boulder': e.s = 0; e.px = e.x; e.pz = e.z; e.tr = 0; break;
      case 'spikes': e.ph = e.ph || 0; e.up = 0; break;
      case 'flame': e.ph = e.ph || 0; e.up = 0; break;
      case 'blade': e.ph = e.ph || 0; e.a = 0; break;
    }
  }
  has(needs) { if (!needs) return true; return [].concat(needs).every(f => f.split('|').some(q => this.flags[q])); }
  set(f, v = true, quiet) { if (!!this.flags[f] === v) return; this.flags[f] = v; if (!quiet) this.emit('flag', { f, v }); }

  /* ---------- save / restore ---------- */
  checkpoint(silent) {
    const p = this.p, f = {}; for (const k in this.flags) if (this.flags[k] && !this.timers[k]) f[k] = 1;
    this.last = { pos: [p.x, p.y, p.z, p.yaw], hp: Math.max(p.hp, 60), inv: { ...p.inv }, items: { ...p.items }, flags: f, stats: { ...this.stats },
      gone: this.ents.filter(e => e.gone).map(e => e.i), dead: this.foes.filter(f => f.dead).map(f => f.e.i), blocks: this.ents.filter(e => e.t === 'block').map(e => [e.i, e.x, e.y, e.z]),
      dials: this.ents.filter(e => e.t === 'dial').map(e => [e.i, e.v]), lit: this.ents.filter(e => e.lit).map(e => e.i), used: this.ents.filter(e => e.used).map(e => e.i), seen: Array.from(this.seen).join('') };
    if (!silent) this.emit('save', {});
    return this.last;
  }
  restore(s) {
    const p = this.p; [p.x, p.y, p.z, p.yaw] = s.pos; p.hp = s.hp; p.inv = { ...s.inv }; p.items = { ...s.items }; this.stats = { ...this.stats, ...s.stats }; p.fallY = p.y;
    for (const k in s.flags) this.flags[k] = true;
    for (const i of s.gone) this.ents[i].gone = true;
    for (const i of s.lit) this.ents[i].lit = true;
    for (const i of s.used) this.ents[i].used = true;
    this.foes.forEach(f => { if (s.dead.includes(f.e.i)) { f.dead = 9; f.hp = 0; } });
    for (const [i, x, y, z] of s.blocks) this.moveBlock(this.ents[i], x, y, z);
    for (const [i, v] of s.dials) this.ents[i].v = v;
    for (const e of this.ents) { if (e.t === 'door' && this.has(e.needs)) { e.open = 1; e.box.y0 = e.y + e.h - .25; e.box.y1 = e.y + 2 * e.h; } if (e.t === 'bridge' && this.has(e.needs)) { e.on = true; e.box.off = false; } }
    for (const id in this.pools) { const q = this.pools[id]; if (q.on && this.has(q.on)) q.y = q.alt; }
    if (s.seen && s.seen.length === this.seen.length) for (let i = 0; i < this.seen.length; i++) this.seen[i] = +s.seen[i];
  }
  respawned() { const g = new Game(this.def, this.last, this.opts); g.stats.deaths = this.stats.deaths + 1; g.stats.time = this.stats.time; g.last.stats = { ...g.stats }; return g; }

  /* ---------- geometry queries ---------- */
  level(x, z) { const i = this.ci(x, z); if (!this.isOpen(i) || !this.w.pool[i]) return -1e9; return this.pools[this.w.pool[i]].y; }
  ground(x, z, y, rad = .22, step = STEP) { // highest surface under the feet
    let g = -1e9, bx = null; const w = this.w;
    for (const [dx, dz] of [[0, 0], [rad, 0], [-rad, 0], [0, rad], [0, -rad]]) { const i = this.ci(x + dx, z + dz); if (this.isOpen(i) && w.fl[i] <= y + step && w.fl[i] > g) { g = w.fl[i]; bx = null; } }
    for (const b of this.boxes) { if (b.off) continue; if (x + rad > b.x0 && x - rad < b.x1 && z + rad > b.z0 && z - rad < b.z1 && b.y1 <= y + step && b.y1 >= g) { g = b.y1; bx = b; } }
    return [g, bx];
  }
  ceil(x, z, y) {
    const i = this.ci(x, z); let c = this.isOpen(i) ? this.w.ce[i] : 1e9;
    for (const b of this.boxes) if (!b.off && x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && b.y0 > y + .8 && b.y0 < c) c = b.y0;
    return c;
  }
  collide(o, r, h, step) { // push a circle out of cells and boxes that are too tall to step onto
    const w = this.w; let hit = null;
    for (let pass = 0; pass < 3; pass++) {
      const cx = Math.floor(o.x / S), cz = Math.floor(o.z / S); let any = false;
      for (let z = cz - 1; z <= cz + 1; z++) for (let x = cx - 1; x <= cx + 1; x++) {
        const i = z * w.W + x;
        if (w.open[i] && w.fl[i] <= o.y + step && w.ce[i] >= o.y + h) continue;
        if (this.push(o, r, x * S, x * S + S, z * S, z * S + S)) { any = true; hit = hit || i; }
      }
      for (const b of this.boxes) { if (b.off || b.y1 <= o.y + step || b.y0 >= o.y + h) continue; if (this.push(o, r, b.x0, b.x1, b.z0, b.z1)) { any = true; hit = b; } }
      if (!any) break;
    }
    return hit;
  }
  push(o, r, x0, x1, z0, z1) {
    const nx = clamp(o.x, x0, x1), nz = clamp(o.z, z0, z1), dx = o.x - nx, dz = o.z - nz, d = dx * dx + dz * dz;
    if (d >= r * r) return false;
    if (d > 1e-9) { const l = Math.sqrt(d); o.x = nx + dx / l * r; o.z = nz + dz / l * r; }
    else { const a = o.x - x0, b = x1 - o.x, c = o.z - z0, e = z1 - o.z, m = Math.min(a, b, c, e); if (m === a) o.x = x0 - r; else if (m === b) o.x = x1 + r; else if (m === c) o.z = z0 - r; else o.z = z1 + r; }
    return true;
  }
  solidAt(x, y, z) {
    const i = this.ci(x, z); if (!this.isOpen(i) || y < this.w.fl[i] || y > this.w.ce[i]) return true;
    for (const b of this.boxes) if (!b.off && x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && y > b.y0 && y < b.y1) return true;
    return false;
  }
  los(ax, ay, az, bx, by, bz) { const d = hyp(bx - ax, by - ay, bz - az), n = Math.ceil(d / .4); for (let k = 1; k < n; k++) { const t = k / n; if (this.solidAt(ax + (bx - ax) * t, ay + (by - ay) * t, az + (bz - az) * t)) return false; } return true; }
  ray(ax, ay, az, dx, dy, dz, max) { for (let t = .1; t < max; t += .1) if (this.solidAt(ax + dx * t, ay + dy * t, az + dz * t)) return t; return max; }

  /* find a ledge top in front of the player */
  ledge(dir, lo, hi, dist = .45) {
    const p = this.p, qx = p.x + dir[0] * (R + dist), qz = p.z + dir[1] * (R + dist), i = this.ci(qx, qz), w = this.w; let T = null, bx = null;
    if (this.isOpen(i)) { const f = w.fl[i]; if (f - p.y > lo && f - p.y <= hi) T = f; }
    for (const b of this.boxes) if (!b.off && qx > b.x0 && qx < b.x1 && qz > b.z0 && qz < b.z1 && b.y1 - p.y > lo && b.y1 - p.y <= hi && (T === null || b.y1 > T)) { T = b.y1; bx = b; }
    if (T === null) return null;
    if (!this.isOpen(i) || w.ce[i] - T < 1.72) return null;
    if (this.ceil(p.x, p.z, p.y) < T + .25) return null;
    for (const b of this.boxes) if (!b.off && b !== bx && qx > b.x0 && qx < b.x1 && qz > b.z0 && qz < b.z1 && b.y1 > T + .1 && b.y0 < T + 1.7) return null;
    let edge; const cx = Math.floor(qx / S) * S, cz = Math.floor(qz / S) * S;
    if (dir[0]) edge = dir[0] > 0 ? (bx ? bx.x0 : cx) : (bx ? bx.x1 : cx + S); else edge = dir[1] > 0 ? (bx ? bx.z0 : cz) : (bx ? bx.z1 : cz + S);
    return { T, bx, edge, dir };
  }
  card(x, z) { return Math.abs(x) > Math.abs(z) ? [Math.sign(x), 0] : [0, Math.sign(z)]; }

  /* ---------- main step ---------- */
  step(dt, inp) {
    if (this.done) return;
    this.time += dt; this.stats.time += dt;
    this.stepWorld(dt);
    if (this.p.st !== 'dead') this.stepPlayer(dt, inp); else { this.p.t += dt; this.deadFall(dt); }
    this.stepFoes(dt); this.stepShots(dt);
    const i = this.ci(this.p.x, this.p.z); if (i >= 0) { const W = this.w.W, cx = i % W, cz = (i / W) | 0; for (let z = cz - 3; z <= cz + 3; z++) for (let x = cx - 3; x <= cx + 3; x++) if (x >= 0 && z >= 0 && x < W && z < this.w.D && this.w.open[z * W + x] && !this.seen[z * W + x] && hyp(x - cx, z - cz) < 3.6) this.seen[z * W + x] = 1; }
  }
  deadFall(dt) { const p = this.p, [g] = this.ground(p.x, p.z, p.y); p.vy -= G * dt; p.y = Math.max(g, p.y + p.vy * dt, this.level(p.x, p.z) - 1.2 > g ? this.level(p.x, p.z) - 1.2 : -1e9); }
  hurt(d, why, sx, sz) {
    const p = this.p; if (p.st === 'dead' || this.god && why !== 'abyss' && why !== 'lava' && why !== 'spike') return;
    if (p.hurt > 0 && d < 100) return; if (p.roll > 0 && d < 60) return;
    p.hp -= d * (this.opts.ease || 1); p.hurt = .55; this.stats.hits++; this.emit('hurt', { d });
    if (p.hp <= 0 || d >= 100) { p.hp = 0; p.st = 'dead'; p.t = 0; p.why = why; this.emit('dead', { why }); return; }
    if (sx !== undefined && p.st === 'free') { p.vx += sx * 3; p.vz += sz * 3; }
  }
  stepPlayer(dt, inp) {
    const p = this.p, w = this.w; p.t += dt; p.hurt = Math.max(0, p.hurt - dt); p.cool -= dt; p.aimT -= dt; p.anim = 'idle';
    let mx = inp.mx || 0, mz = inp.mz || 0; const ml = hyp(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; } const mag = Math.min(1, ml);
    if (inp.salve && p.inv.salve > 0 && p.hp < 100) { p.inv.salve--; p.hp = Math.min(100, p.hp + 50); this.emit('heal', {}); }
    const lvl = this.level(p.x, p.z);

    if (p.st === 'hang') {
      if (p.box) { if (p.box.off) { p.st = 'free'; p.box = null; return; } const v = p.box.e.v; if (v) { p.x += v[0] * dt; p.y += v[1] * dt; p.z += v[2] * dt; p.lT += v[1] * dt; } }
      const d = p.dir, f = mx * d[0] + mz * d[1], s = mx * -d[1] + mz * d[0]; p.anim = 'hang';
      if (inp.roll || f < -.5 && p.t > .25) { p.st = 'free'; p.vy = 0; p.noGrab = .35; p.fallY = p.y; p.box = null; return; }
      if ((inp.jump || f > .5) && p.t > .18) { p.st = 'climb'; p.t = 0; p.dur = .62; p.from = [p.x, p.y, p.z]; p.to = [p.x + d[0] * (R + .5), p.lT, p.z + d[1] * (R + .5)]; this.emit('climb', {}); return; }
      if (Math.abs(s) > .4) { const ox = p.x, oz = p.z; p.x += -d[1] * Math.sign(s) * 1.4 * dt; p.z += d[0] * Math.sign(s) * 1.4 * dt; const L = this.ledge(d, 1.4, 2.4, .3); if (!L || Math.abs(L.T - p.lT) > .1) { p.x = ox; p.z = oz; } else p.anim = 'shimmy'; }
      return;
    }
    if (p.st === 'climb') {
      const k = Math.min(1, p.t / p.dur), a = p.from, b = p.to; p.anim = 'climb'; p.k = k;
      if (p.box && p.box.e.v) { const v = p.box.e.v; for (let q = 0; q < 3; q++) { a[q] += v[q] * dt; b[q] += v[q] * dt; } }
      const up = Math.min(1, k / .7), fw = clamp((k - .45) / .55, 0, 1); p.x = a[0] + (b[0] - a[0]) * fw; p.z = a[2] + (b[2] - a[2]) * fw; p.y = a[1] + (b[1] - a[1]) * up;
      if (k >= 1) { p.st = 'free'; p.vx = p.vz = p.vy = 0; p.ground = true; p.fallY = p.y; p.box = null; }
      return;
    }
    if (p.st === 'push') { this.stepPush(dt, inp, mx, mz); return; }
    if (p.st === 'use') { p.anim = 'use'; if (p.t > .45) p.st = 'free'; return; }

    /* ---- water ---- */
    const deep = lvl - p.y;
    if (p.st === 'free' && deep > 1.15 && lvl - w.fl[this.ci(p.x, p.z)] > 1.1) { p.st = 'swim'; p.vy *= .25; p.fallY = p.y; p.wet = 1; this.emit('splash', { v: 1 }); }
    if (p.st === 'swim') {
      const i = this.ci(p.x, p.z), top = lvl - 1.25, surf = p.y > top - .12 && w.ce[i] > lvl + .3;
      if (lvl < -1e8 || lvl - p.y < 1.0 && lvl - w.fl[i] < 1.1) { p.st = 'free'; return; }
      p.anim = mag > .1 || inp.up || inp.down ? 'swim' : 'tread'; p.surf = surf;
      const pit = inp.pitch || 0, fwd = mag > .05 ? (mx * Math.sin(inp.cam || 0) + mz * Math.cos(inp.cam || 0)) : 0;
      let vy = 0; if (!surf || pit < -.45) vy = Math.sin(pit) * fwd * 3.2; if (inp.up) vy = 2.6; if (inp.down) vy = -2.6;
      const k = 1 - Math.exp(-dt * 6); p.vx += (mx * 3.3 - p.vx) * k; p.vz += (mz * 3.3 - p.vz) * k; p.vy += (vy - p.vy) * k;
      if (mag > .1) this.turn(Math.atan2(mx, mz), dt * 6);
      p.x += p.vx * dt; p.z += p.vz * dt; p.y += p.vy * dt;
      this.collide(p, R, .95, .25);
      const j = this.ci(p.x, p.z); if (this.isOpen(j)) { p.y = clamp(p.y, w.fl[j] + .05, Math.min(top, w.ce[j] - 1)); if (w.ce[j] - 1 < w.fl[j]) p.y = w.fl[j]; }
      if (surf) { p.air = Math.min(1, p.air + dt * .8); if (mag > .4 || inp.jump) { const d = this.card(mag > .1 ? mx : Math.sin(p.yaw), mag > .1 ? mz : Math.cos(p.yaw)), L = this.ledge(d, .2, 2.75, .35); if (L) this.startClimb(L, .7); } }
      else { p.air -= dt / 38; if (p.air <= 0) { p.air = 0; p.drown = (p.drown || 0) + dt; if (p.drown > 1) { p.drown = 0; p.hurt = 0; this.hurt(14, 'drown'); } } }
      this.tryUse(inp); return;
    }
    p.air = Math.min(1, p.air + dt); p.wet = Math.max(0, p.wet - dt * .15);

    /* ---- ground and air ---- */
    if (p.ground && p.box && p.box.e.v) { const v = p.box.e.v; p.x += v[0] * dt; p.z += v[2] * dt; p.y += v[1] * dt; }
    p.noGrab = Math.max(0, (p.noGrab || 0) - dt); p.roll = Math.max(0, p.roll - dt); p.rollCd = Math.max(0, (p.rollCd || 0) - dt);
    const shallow = deep > .3, sp = (inp.walk ? WALK : RUN) * mag * (shallow ? .7 : 1);
    if (inp.roll && p.ground && p.rollCd <= 0) { p.roll = .5; p.rollCd = .75; p.rd = mag > .1 ? [mx / mag, mz / mag] : [Math.sin(p.yaw), Math.cos(p.yaw)]; p.yaw = Math.atan2(p.rd[0], p.rd[1]); this.emit('roll', {}); }
    if (p.roll > 0) { p.vx = p.rd[0] * 7; p.vz = p.rd[1] * 7; }
    else { const k = 1 - Math.exp(-dt * (p.ground ? 12 : 5)); if (p.ground || mag > .1) { p.vx += (mx / (mag || 1) * sp - p.vx) * k; p.vz += (mz / (mag || 1) * sp - p.vz) * k; } }
    if (mag > .1 && p.roll <= 0) this.turn(Math.atan2(mx, mz), dt * (p.ground ? 12 : 5));
    p.jb = inp.jump ? .14 : Math.max(0, (p.jb || 0) - dt); p.coy = p.ground ? .1 : Math.max(0, (p.coy || 0) - dt);
    if (p.jb > 0 && p.coy > 0 && p.roll < .15) { p.vy = JUMP; p.ground = false; p.box = null; p.jb = p.coy = 0; p.roll = 0; this.emit('jump', {}); if (mag > .4) { const q = RUN * mag * (inp.walk ? .5 : 1), v = hyp(p.vx, p.vz); if (v > 1.5 && v < q) { p.vx *= q / v; p.vz *= q / v; } } }
    const wasG = p.ground; if (!p.ground) p.vy = Math.max(-26, p.vy - G * dt);
    // sub-step horizontal motion
    p.x += p.vx * dt; p.z += p.vz * dt; const hit = this.collide(p, R, HGT, STEP);
    let ny = p.y + (p.ground ? 0 : p.vy * dt);
    const [g, gb] = this.ground(p.x, p.z, Math.max(p.y, ny));
    if (p.ground) { if (g < p.y - STEP) { p.ground = false; p.vy = 0; p.fallY = p.y; p.box = null; } else { p.y = g; p.box = gb; } }
    else {
      const c = this.ceil(p.x, p.z, p.y); if (ny + HGT > c && p.vy > 0) { ny = Math.max(p.y, c - HGT); p.vy = 0; }
      if (ny > p.fallY) p.fallY = ny;
      if (p.vy <= 0 && ny <= g) { p.y = g; p.ground = true; p.box = gb; const drop = p.fallY - g; this.emit('land', { v: -p.vy }); p.vy = 0; if (drop > 5.2) this.hurt((drop - 5) * 18, 'fall'); p.fallY = g; } else p.y = ny;
    }
    if (p.ground) p.fallY = p.y; if (p.st === 'dead') return;

    /* ---- hazards under foot ---- */
    const i = this.ci(p.x, p.z), hz = i >= 0 ? w.haz[i] : '';
    if (hz === 'abyss' && p.y < w.fl[i] + 8) { this.hurt(999, 'abyss'); return; }
    if (hz === 'lava' && p.y < w.fl[i] + .8) { this.hurt(999, 'lava'); return; }
    if (hz === 'spike' && p.y < w.fl[i] + .5) { this.hurt(999, 'spike'); return; }

    /* ---- ledges ---- */
    if (mag > .3 && p.roll <= 0) {
      const d = this.card(mx, mz), al = (mx * d[0] + mz * d[1]) / mag;
      if (al > .75) {
        if (p.ground && hit !== null) { const L = this.ledge(d, STEP, 1.1, .2); if (L) { this.startClimb(L, .34); return; } }
        if (!p.ground && p.noGrab <= 0 && p.vy < 3.6) {
          const L = this.ledge(d, .35, 2.15, .3);
          if (L) { if (L.T - p.y < 1.05) this.startClimb(L, .4); else { p.st = 'hang'; p.t = 0; p.dir = d; p.lT = L.T; p.box = L.bx && L.bx.e.v ? L.bx : null; if (d[0]) p.x = L.edge - d[0] * (R + .02); else p.z = L.edge - d[1] * (R + .02); p.y = L.T - 1.95; const gg = this.ground(p.x, p.z, p.y + 1)[0]; if (p.y < gg) p.y = gg; p.vx = p.vy = p.vz = 0; p.yaw = Math.atan2(d[0], d[1]); this.emit('grab', {}); } return; }
        }
      }
    }
    if (p.roll > 0) p.anim = 'roll'; else if (!p.ground) p.anim = p.vy > 0 ? 'jump' : 'fall';
    else { const v = hyp(p.vx, p.vz); p.anim = v > 3.2 ? 'run' : v > .3 ? 'walk' : 'idle'; if (v > .3) { p.foot += v * dt; if (p.foot > (v > 3 ? 1.35 : .8)) { p.foot = 0; this.emit('foot', { wet: shallow }); } } }
    this.tryFire(inp); this.tryUse(inp);
  }
  turn(a, k) { const p = this.p; p.yaw += clamp(angDiff(a, p.yaw), -1, 1) * Math.min(1, k); if (Math.abs(angDiff(a, p.yaw)) < .02) p.yaw = a; }
  startClimb(L, dur) {
    const p = this.p, d = L.dir; p.st = 'climb'; p.t = 0; p.dur = dur; p.box = L.bx && L.bx.e.v ? L.bx : null; p.yaw = Math.atan2(d[0], d[1]);
    if (d[0]) p.x = L.edge - d[0] * (R + .02); else p.z = L.edge - d[1] * (R + .02);
    p.from = [p.x, p.y, p.z]; p.to = [p.x + d[0] * (R + .5), L.T, p.z + d[1] * (R + .5)]; if (dur > .35) this.emit('climb', {});
  }

  /* ---------- interaction ---------- */
  nearest() {
    const p = this.p; let best = null, bd = 1.75;
    for (const e of this.ents) {
      if (e.gone) continue; const fn = { lever: 1, dial: 1, lock: 1, brazier: 1, note: 1, lantern: 1, block: 1 }[e.t]; if (!fn) continue;
      if (e.t === 'lever' && this.flags[e.id] && !e.toggle) continue; if (e.t === 'lock' && this.flags[e.id]) continue; if (e.t === 'brazier' && (e.lit || e.off)) continue; if (e.t === 'lantern' && !this.has(e.needs)) continue;
      const dy = Math.abs((e.t === 'block' ? e.box.y0 : e.y) - p.y); if (dy > (p.st === 'swim' ? 2.2 : 1.1)) continue;
      const d = hyp(e.x - p.x, e.z - p.z); if (e.t === 'block') { if (p.st !== 'free' || d > 1.75 || !p.ground) continue; const dd = this.card(e.x - p.x, e.z - p.z), off = dd[0] ? Math.abs(e.z - p.z) : Math.abs(e.x - p.x); if (off > .75) continue; }
      if (d < bd) { bd = d; best = e; }
    }
    return best;
  }
  tryUse(inp) {
    if (!inp.use) return; const p = this.p, e = this.nearest(); if (!e) return;
    const face = () => { if (hyp(e.x - p.x, e.z - p.z) > .3) p.yaw = Math.atan2(e.x - p.x, e.z - p.z); if (p.st === 'free') { p.st = 'use'; p.t = 0; p.vx = p.vz = 0; } };
    switch (e.t) {
      case 'lever': face(); this.set(e.id, e.toggle ? !this.flags[e.id] : true); if (e.time) this.timers[e.id] = e.time; this.emit('lever', { e }); break;
      case 'dial': face(); e.v = (e.v + 1) % 4; this.emit('dial', { e }); this.set(e.id, e.v === e.sol); break;
      case 'lock': if (p.items[e.need]) { face(); this.set(e.id); e.used = true; this.emit('unlock', { e }); } else this.emit('msg', { s: 'Locked. It needs the ' + e.name + '.' }); break;
      case 'brazier': {
        face(); const grp = this.ents.filter(q => q.t === 'brazier' && q.seq === e.seq);
        if (e.ord && grp.some(q => q.ord < e.ord && !q.lit)) { grp.forEach(q => q.lit = false); this.emit('fizzle', { e }); this.emit('msg', { s: 'The flames gutter out. The order is wrong.' }); }
        else { e.lit = true; this.emit('ignite', { e }); if (grp.every(q => q.lit)) this.set(e.seq); } break;
      }
      case 'note': this.emit('note', { e }); e.used = true; break;
      case 'lantern': if (this.has(e.needs)) { face(); e.lit = true; this.done = true; this.emit('win', { e }); } break;
      case 'block': { const d = this.card(e.x - p.x, e.z - p.z); p.st = 'push'; p.t = 0; p.dir = d; p.blk = e; p.yaw = Math.atan2(d[0], d[1]); p.vx = p.vz = 0; if (d[0]) { p.x = e.x - d[0] * (S / 2 - .06 + R + .02); p.z = e.z; } else { p.z = e.z - d[1] * (S / 2 - .06 + R + .02); p.x = e.x; } this.emit('grab', {}); break; }
    }
  }
  moveBlock(e, x, y, z) { const m = S / 2 - .06; e.x = x; e.y = y; e.z = z; Object.assign(e.box, { x0: x - m, x1: x + m, z0: z - m, z1: z + m, y0: y, y1: y + (e.size || 1.9) }); }
  canRail(e, x, z) { const cx = Math.floor(x / S), cz = Math.floor(z / S), i = this.ci(x, z); if (!this.isOpen(i)) return false; const h = [Math.floor(e.home[0] / S), Math.floor(e.home[1] / S)], a = cx - h[0], b = cz - h[1]; if (!(a === 0 && b === 0) && !e.rail.some(q => q[0] === a && q[1] === b)) return false; for (const o of this.boxes) if (!o.off && o !== e.box && x > o.x0 - .9 && x < o.x1 + .9 && z > o.z0 - .9 && z < o.z1 + .9 && o.y1 > e.y + .1 && o.y0 < e.y + 1.5) return false; return true; }
  stepPush(dt, inp, mx, mz) {
    const p = this.p, e = p.blk, d = p.dir; p.anim = 'push';
    if (e.mv) {
      const m = e.mv; m.t += dt; const k = Math.min(1, m.t / .85), q = k * k * (3 - 2 * k); this.moveBlock(e, m.a[0] + (m.b[0] - m.a[0]) * q, e.y, m.a[1] + (m.b[1] - m.a[1]) * q);
      p.x = e.x - d[0] * (S / 2 - .06 + R + .02); p.z = e.z - d[1] * (S / 2 - .06 + R + .02); p.y = this.ground(p.x, p.z, p.y)[0]; p.pd = m.s; if (k >= 1) { e.mv = null; this.emit('thud', {}); }
      return;
    }
    p.pd = 0; const f = mx * d[0] + mz * d[1];
    if (inp.use && p.t > .2 || inp.roll || inp.jump) { p.st = 'free'; return; }
    if (Math.abs(f) > .5 && p.t > .15) {
      const s = Math.sign(f), nx = e.x + d[0] * S * s, nz = e.z + d[1] * S * s; let ok = this.canRail(e, nx, nz);
      if (ok && s < 0) { const bx = p.x - d[0] * S, bz = p.z - d[1] * S, i = this.ci(bx, bz); if (!this.isOpen(i) || Math.abs(this.w.fl[i] - p.y) > .1) ok = false; for (const o of this.boxes) if (!o.off && o !== e.box && bx + R > o.x0 && bx - R < o.x1 && bz + R > o.z0 && bz - R < o.z1 && o.y1 > p.y + .2 && o.y0 < p.y + 1.5) ok = false; }
      if (ok) { e.mv = { a: [e.x, e.z], b: [nx, nz], t: 0, s }; this.emit('scrape', {}); } else if (p.t > .5) { p.t = 0; }
    }
  }

  /* ---------- weapon: the spark caster ---------- */
  target(inp) {
    const p = this.p, cy = inp.cam !== undefined ? inp.cam : p.yaw; let best = null, bs = 1e9;
    const test = (o, x, y, z) => { const dx = x - p.x, dz = z - p.z, d = hyp(dx, dz); if (d > 20) return; const a = Math.abs(angDiff(Math.atan2(dx, dz), cy)), b = Math.abs(angDiff(Math.atan2(dx, dz), p.yaw)); if (Math.min(a, b) > 1.35 && d > 4) return; const s = d + a * 5; if (s < bs && this.los(p.x, p.y + 1.35, p.z, x, y, z)) { bs = s; best = { o, x, y, z }; } };
    for (const f of this.foes) if (!f.dead && !f.hidden) test(f, f.x, f.y + f.h * .6, f.z);
    if (!best) for (const e of this.ents) if (e.t === 'target' && !this.flags[e.id]) test(e, e.x, e.y + 1.2, e.z);
    return best;
  }
  tryFire(inp) {
    const p = this.p; if (p.aimT > 0 && p.aim) { p.aim = this.target(inp) || p.aim; }
    if (!(inp.fire || inp.flare) || p.cool > 0 || p.roll > 0) return; const big = inp.flare && p.inv.flares > 0; if (inp.flare && !big && !inp.fire) { this.emit('msg', { s: 'No flares left.' }); p.cool = .6; return; }
    const t = this.target(inp); if (big) p.inv.flares--; p.cool = big ? .7 : .26; p.aimT = .9; p.aim = t; let d;
    const ox = p.x + Math.sin(p.yaw) * .35, oy = p.y + 1.3, oz = p.z + Math.cos(p.yaw) * .35;
    if (t) { if (hyp(p.vx, p.vz) < 1) p.yaw = Math.atan2(t.x - p.x, t.z - p.z); const l = hyp(t.x - ox, t.y - oy, t.z - oz); d = [(t.x - ox) / l, (t.y - oy) / l, (t.z - oz) / l]; } else { const y = inp.cam !== undefined ? inp.cam : p.yaw, q = inp.pitch || 0; d = [Math.sin(y) * Math.cos(q), Math.sin(q) * .6, Math.cos(y) * Math.cos(q)]; }
    this.shots.push({ x: ox, y: oy, z: oz, vx: d[0] * 26, vy: d[1] * 26, vz: d[2] * 26, life: 1.1, big, dmg: big ? 45 : 10, own: 1, tgt: t && t.o }); this.emit(big ? 'flare' : 'fire', {});
  }
  stepShots(dt) {
    const p = this.p;
    for (const s of this.shots) {
      s.life -= dt; if (s.own && s.tgt && !s.tgt.dead && s.tgt.h) { const f = s.tgt, dx = f.x - s.x, dy = f.y + f.h * .6 - s.y, dz = f.z - s.z, l = hyp(dx, dy, dz) || 1, k = Math.min(1, dt * 10); s.vx += (dx / l * 26 - s.vx) * k; s.vy += (dy / l * 26 - s.vy) * k; s.vz += (dz / l * 26 - s.vz) * k; }
      s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; let end = s.life <= 0;
      if (s.own) {
        for (const f of this.foes) if (!f.dead && !f.hidden && hyp(f.x - s.x, f.z - s.z) < f.r + .3 && s.y > f.y - .3 && s.y < f.y + f.h + .3) { this.hitFoe(f, s.dmg); end = true; break; }
        if (!end) for (const e of this.ents) if (e.t === 'target' && !this.flags[e.id] && hyp(e.x - s.x, e.y + 1.2 - s.y, e.z - s.z) < .8) { this.set(e.id); if (e.time) this.timers[e.id] = e.time; this.emit('gong', { e }); end = true; }
        if (end && s.big) for (const f of this.foes) if (!f.dead && hyp(f.x - s.x, f.y + .5 - s.y, f.z - s.z) < 3.4) this.hitFoe(f, 20);
      } else if (p.st !== 'dead' && hyp(p.x - s.x, p.z - s.z) < .5 && s.y > p.y && s.y < p.y + 1.7) { const l = hyp(s.vx, s.vz) || 1; this.hurt(s.dmg, s.why || 'caster', s.vx / l, s.vz / l); end = true; }
      if (!end && this.solidAt(s.x, s.y, s.z)) end = true;
      if (end) { s.dead = 1; this.emit('spark', { x: s.x, y: s.y, z: s.z, big: s.big, own: s.own }); }
    }
    this.shots = this.shots.filter(s => !s.dead);
  }
  hitFoe(f, d) {
    if (f.k === 'boss' && !f.bare) { this.emit('clang', { x: f.x, y: f.y + 2, z: f.z }); f.wake = 1; return; }
    f.hp -= d; f.flash = .12; f.wake = 1; this.emit('hitfoe', { x: f.x, y: f.y + f.h * .6, z: f.z, f });
    if (f.hp <= 0) { f.dead = .001; this.stats.foes++; this.emit('kill', { f }); if (f.k === 'boss') { this.set('bossdead'); this.foes.forEach(o => { if (!o.dead) { o.dead = .001; } }); } if (f.grp && this.foes.every(o => o.grp !== f.grp || o.dead)) this.set('clear_' + f.grp); }
  }

  /* ---------- creatures ---------- */
  stepFoes(dt) {
    const p = this.p, w = this.w;
    for (const f of this.foes) {
      if (f.hidden) continue; if (f.dead) { f.dead += dt; if (f.fly && f.y > f.hy) f.y = Math.max(this.ground(f.x, f.z, f.y)[0], f.y - 6 * dt); continue; }
      f.flash = Math.max(0, f.flash - dt); f.t += dt; const dx = p.x - f.x, dz = p.z - f.z, dy = p.y - f.y, d = hyp(dx, dz) || .01;
      if (f.k === 'boss') { this.stepBoss(f, dt, dx, dz, d); continue; }
      if (!f.wake) { if (p.st !== 'dead' && d < f.see && Math.abs(dy) < 6 && (f.swim ? p.st === 'swim' : true) && (Math.floor(this.time * 6 + f.e.i) % 3 === 0) && this.los(f.x, f.y + f.h * .8, f.z, p.x, p.y + 1.2, p.z)) { f.wake = 1; this.emit('wake', { f }); } else { if (f.fly) f.y = f.hy + 1.6 + Math.sin(f.t * 2 + f.e.i) * .2; continue; } }
      if (d > 26) { f.wake = 0; f.x = f.hx; f.z = f.hz; f.y = f.hy + (f.fly ? 1.6 : 0); continue; }
      f.cd -= dt; f.yaw += clamp(angDiff(Math.atan2(dx, dz), f.yaw), -1, 1) * Math.min(1, dt * 6);
      if (f.st === 'wind') { f.wt -= dt; if (f.wt <= 0) { f.st = 'chase'; f.cd = f.cdMax || FOES[f.k].cd; if (f.shoot) { if (this.los(f.x, f.y + 1.5, f.z, p.x, p.y + 1.1, p.z)) { const yy = p.y + 1 - (f.y + 1.5), l = hyp(dx, yy, dz); this.shots.push({ x: f.x + dx / d * .7, y: f.y + 1.5, z: f.z + dz / d * .7, vx: dx / l * 8.5, vy: yy / l * 8.5, vz: dz / l * 8.5, life: 3, dmg: f.dmg }); this.emit('cast', { f }); } } else if (d < f.reach + .35 && Math.abs(dy) < (f.fly || f.swim ? 2 : 1.6)) this.hurt(f.dmg, f.k, dx / d, dz / d); this.emit('swipe', { f }); } continue; }
      if (p.st === 'dead') continue;
      if (f.swim && p.st !== 'swim') { f.wake = 0; continue; }
      if (d < f.reach && f.cd <= 0 && Math.abs(dy) < (f.shoot ? 9 : f.fly || f.swim ? 1.8 : 1.4)) { f.st = 'wind'; f.wt = f.k === 'warden' ? .55 : f.shoot ? .7 : .3; continue; }
      if (f.shoot) continue;
      const stop = f.reach * .75; f.moving = d > stop;
      if (f.fly) { const ty = p.y + 1.3 + Math.sin(f.t * 3 + f.e.i) * .35, b = f.cd > .4 ? -.35 : 1, a = Math.sin(f.t * 1.7 + f.e.i) * .7; f.x += (dx / d * b * (d > stop ? 1 : 0) - dz / d * a) * f.sp * dt; f.z += (dz / d * b * (d > stop ? 1 : 0) + dx / d * a) * f.sp * dt; f.y += clamp(ty - f.y, -1, 1) * 2.5 * dt; const o = { x: f.x, y: f.y, z: f.z }; this.collide(o, f.r, f.h, 0); f.x = o.x; f.z = o.z; }
      else if (f.swim) { if (d > stop) { const o = { x: f.x + dx / d * f.sp * dt, y: f.y, z: f.z + dz / d * f.sp * dt }; this.collide(o, f.r, f.h, 0); if (this.level(o.x, o.z) > o.y + .8) { f.x = o.x; f.z = o.z; } } const l = this.level(f.x, f.z), i = this.ci(f.x, f.z); f.y = clamp(f.y + clamp(p.y + .5 - f.y, -1, 1) * 2 * dt, w.fl[i] + .2, l - .7); }
      else {
        if (d > stop) {
          let ux = dx / d, uz = dz / d; for (const o of this.foes) if (o !== f && !o.dead) { const a = f.x - o.x, b = f.z - o.z, q = hyp(a, b); if (q < f.r + o.r + .2 && q > .01) { ux += a / q * .8; uz += b / q * .8; } }
          const o = { x: f.x + ux * f.sp * dt, y: f.y, z: f.z + uz * f.sp * dt }; this.collide(o, f.r, f.h * .8, 1.05); const i = this.ci(o.x, o.z), [g] = this.ground(o.x, o.z, f.y, .1, 1.05);
          if (this.isOpen(i) && !w.haz[i] && g > f.y - 3 && this.level(o.x, o.z) < g + 1) { f.x = o.x; f.z = o.z; }
        }
        const [g] = this.ground(f.x, f.z, f.y, .1, 1.05); f.y += clamp(g - f.y, -9 * dt, 6 * dt);
      }
    }
  }
  /* The final guardian: armoured until a brazier is lit, then exposed for a while */
  stepBoss(f, dt, dx, dz, d) {
    const p = this.p; if (!f.wake) { if (d < 20 && this.flags.arena) { f.wake = 1; this.emit('boss', { f }); } else return; }
    f.yaw += clamp(angDiff(Math.atan2(dx, dz), f.yaw), -1, 1) * Math.min(1, dt * 2.5); f.cd -= dt;
    const br = this.ents.filter(e => e.t === 'brazier' && e.seq === 'pyre'); f.phase = f.hp > 520 ? 0 : f.hp > 260 ? 1 : 2;
    if (!f.bare && br.some(e => e.lit)) { f.bare = 11; this.emit('bare', { f }); }
    if (f.bare) { f.bare = Math.max(0, f.bare - dt); const floor = [520, 260, 0][f.lastP === undefined ? f.phase : f.lastP]; if (f.lastP === undefined) f.lastP = f.phase; if (f.hp <= floor && f.lastP < 2) f.bare = 0; if (!f.bare) { f.lastP = undefined; br.forEach(e => { e.lit = false; e.off = 1.5; }); this.emit('shield', { f }); if (f.phase > 0) for (const o of this.foes) if (o.grp === 'adds' + f.phase && o.hidden) { o.hidden = false; o.wake = 1; } } }
    br.forEach(e => { if (e.off) e.off = Math.max(0, e.off - dt); });
    f.y = f.hy + 1.2 + Math.sin(f.t * 1.1) * .35; const a = f.t * (.25 + f.phase * .1), tx = f.hx + Math.sin(a) * 5, tz = f.hz + Math.cos(a) * 5; if (!f.bare) { f.x += (tx - f.x) * dt * .6; f.z += (tz - f.z) * dt * .6; }
    if (f.cd <= 0 && p.st !== 'dead') {
      f.n = (f.n || 0) + 1; f.cd = [2.6, 2.1, 1.7][f.phase] * (f.bare ? 1.5 : 1);
      if (f.n % 4 === 0) { this.waves = this.waves || []; this.waves.push({ x: f.x, z: f.z, r: 1, y: f.hy }); this.emit('slam', { f }); }
      else { const n = 1 + f.phase * 2; for (let k = 0; k < n; k++) { const q = Math.atan2(dx, dz) + (k - (n - 1) / 2) * .28, sp = 8.5, l = hyp(d, 1); this.shots.push({ x: f.x + Math.sin(q) * 1.6, y: f.y + 1.6, z: f.z + Math.cos(q) * 1.6, vx: Math.sin(q) * sp, vy: (p.y + 1 - f.y - 1.6) / l * sp, vz: Math.cos(q) * sp, life: 4, dmg: f.dmg, why: 'boss' }); } this.emit('cast', { f }); }
    }
    for (const v of this.waves || []) { v.r += 8 * dt; if (Math.abs(hyp(p.x - v.x, p.z - v.z) - v.r) < .45 && p.y < v.y + .55) this.hurt(18, 'boss', (p.x - v.x) / v.r, (p.z - v.z) / v.r); }
    if (this.waves) this.waves = this.waves.filter(v => v.r < 24);
  }

  /* ---------- moving parts, traps and pickups ---------- */
  stepWorld(dt) {
    const p = this.p, T = this.time, alive = p.st !== 'dead';
    for (const k in this.timers) { this.timers[k] -= dt; if (this.timers[k] <= 0) { delete this.timers[k]; this.set(k, false); } }
    for (const id in this.pools) { const q = this.pools[id]; if (q.on) { const y = this.has(q.on) ? q.alt : q.base; if (Math.abs(y - q.y) > .01) q.y += clamp(y - q.y, -1.1 * dt, 1.1 * dt); } }
    for (const e of this.ents) {
      if (e.gone) continue; const dx = p.x - e.x, dz = p.z - e.z, dd = hyp(dx, dz), near = alive && dd < 1.05 && Math.abs(p.y - e.y) < 1.3;
      switch (e.t) {
        case 'door': { const want = this.has(e.needs) ? 1 : 0; if (want !== e.open) { if (want && e.open === 0) this.emit('door', { e }); e.open = clamp(e.open + (want ? dt / 1.6 : -dt / 1.2), 0, 1); e.box.y0 = e.y + e.open * (e.h - .25); e.box.y1 = e.box.y0 + e.h; } break; }
        case 'plate': { let on = near && dd < 1 && p.ground; if (!on) for (const b of this.ents) if (b.t === 'block' && Math.abs(b.x - e.x) < .5 && Math.abs(b.z - e.z) < .5 && Math.abs(b.y - e.y) < .5) on = true; if (e.hold || on) { if (!!this.flags[e.id] !== on) { this.set(e.id, on); this.emit('plate', { e, on }); } } break; }
        case 'crumble': if (e.s === 0) { if (alive && p.box === e.box && p.ground) { e.s = 1; e.tm = .7; this.emit('crack', { e }); } } else if (e.s === 1) { e.tm -= dt; if (e.tm <= 0) { e.s = 2; e.tm = 3.5; e.box.off = true; if (p.box === e.box) p.box = null; this.emit('crash', { e }); } } else { e.tm -= dt; if (e.tm <= 0) { e.s = 0; e.box.off = false; } } break;
        case 'bridge': { const on = this.has(e.needs); if (on !== e.on) { e.on = on; e.box.off = !on; this.emit('bridge', { e }); } break; }
        case 'plat': {
          if (!this.has(e.needs)) { e.v = [0, 0, 0]; break; }
          e.clock += dt; const Tm = e.T || 8, u = (e.clock / Tm) % 1, tri = u < .5 ? u * 2 : 2 - u * 2, k0 = clamp((tri - .16) / .68, 0, 1), k = k0 * k0 * (3 - 2 * k0), nx = e.a[0] + e.to[0] * S * k, ny = e.a[1] + (e.to[2] || 0) * k, nz = e.a[2] + e.to[1] * S * k; e.k = k;
          e.v = [(nx - e.x) / dt, (ny - e.y) / dt, (nz - e.z) / dt]; e.x = nx; e.y = ny; e.z = nz; const m = S / 2 - .05; Object.assign(e.box, { x0: nx - m, x1: nx + m, z0: nz - m, z1: nz + m, y0: ny - .4, y1: ny }); break;
        }
        case 'spikes': { const u = (T / 2.6 + e.ph) % 1; const o = e.up; e.up = u < .5 ? Math.max(0, e.up - dt * 5) : u < .56 ? .12 : Math.min(1, e.up + dt * 9); if (o < .3 && e.up >= .3) this.emit('spk', { e }); if (e.up > .5 && alive && Math.abs(dx) < 1.05 && Math.abs(dz) < 1.05 && p.y < e.y + .8) this.hurt(22, 'spikes'); break; }
        case 'flame': { const u = (T / (e.T || 3.2) + e.ph) % 1; e.up = u > .55 ? 1 : 0; if (e.up && alive && dd < .85 && p.y < e.y + 2.6 && p.y > e.y - .5) this.hurt(16, 'flame'); if (u > .55 && !e.was) this.emit('whoosh', { e }); e.was = u > .55; break; }
        case 'blade': { e.a = Math.sin((T / (e.T || 2.2) + e.ph) * Math.PI * 2) * 1.05; const L = 3.1, bx = e.ax === 'x' ? e.x + Math.sin(e.a) * L : e.x, bz = e.ax === 'x' ? e.z : e.z + Math.sin(e.a) * L, by = e.y + 3.9 - Math.cos(e.a) * L; if (alive && hyp(p.x - bx, p.z - bz) < .62 && by < p.y + 1.8 && by > p.y - .4) { const s = Math.sign(Math.cos((T / (e.T || 2.2) + e.ph) * Math.PI * 2)); this.hurt(26, 'blade', e.ax === 'x' ? s : 0, e.ax === 'x' ? 0 : s); } break; }
        case 'dart': { if (dd > 26 || !this.has(e.needs)) break; e.tm += dt; if (e.tm > (e.T || 1.8)) { e.tm = 0; this.shots.push({ x: e.x - e.dir[0] * .8, y: e.y + 1.1, z: e.z - e.dir[1] * .8, vx: e.dir[0] * 13, vy: 0, vz: e.dir[1] * 13, life: 2.4, dmg: 12, why: 'dart', dart: 1 }); this.emit('dart', { e }); } break; }
        case 'trig': if (alive && Math.max(Math.abs(dx), Math.abs(dz)) < (e.r || 1.1) && Math.abs(p.y - e.y) < 2.5 && !this.flags[e.id]) { this.set(e.id); if (e.say) this.emit('msg', { s: e.say }); if (e.save) this.checkpoint(); } break;
        case 'boulder': { if (e.s === 0) { if (this.flags[e.on]) { e.s = 1; e.sp = 1; this.emit('rumble', { e }); } } else if (e.s === 1) { const v = DIRS[e.d]; e.sp = Math.min(e.max || 4.7, e.sp + dt * 3.4); e.x += v[0] * e.sp * dt; e.z += v[1] * e.sp * dt; const [g] = this.ground(e.x, e.z, e.y + .1, .1, .3); e.y += clamp(g - e.y, -10 * dt, 1); e.tr += e.sp * dt; if (alive && hyp(p.x - e.x, p.z - e.z) < 1.15 && p.y < e.y + 1.7 && p.y > e.y - 1) this.hurt(70, 'boulder', v[0], v[1]); if (e.tr >= e.len * S) { e.s = 2; this.emit('crash', { e }); } } break; }
        case 'check': if (near && !e.lit) { this.ents.forEach(q => { if (q.t === 'check') q.lit = false; }); e.lit = true; p.hp = Math.max(p.hp, 60); this.checkpoint(); } break;
        case 'salve': case 'flares': if (near) { e.gone = true; p.inv[e.t] += e.t === 'flares' ? 3 : 1; this.emit('pick', { e, s: e.t === 'flares' ? '3 flares' : 'Healing salve' }); } break;
        case 'secret': if (near) { e.gone = true; this.stats.secrets++; this.emit('secret', { e }); } break;
        case 'item': if (near && (!e.needs || this.has(e.needs))) { e.gone = true; p.items[e.id] = e.name; this.set('got_' + e.id, true, true); this.emit('pick', { e, s: e.name, key: 1 }); } break;
      }
    }
  }
}
root.SIM = { Game, build, FOES, S, DIRS, R, HGT, angDiff, clamp };
})(typeof window !== 'undefined' ? window : globalThis);
