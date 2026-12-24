// TUMBLEWICK - game rules and physics. No drawing in here, so levels can be tested automatically.
// Produced by Jack Orville Rose Jr
export const DT = 1 / 60;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const sign = Math.sign, abs = Math.abs, TAU = Math.PI * 2;
const ease = t => t * t * (3 - 2 * t);
export const K = {
  run: 8.2, roll: 12.6, jump: 14.8, gUp: 30, gCut: 62, gDown: 42, maxFall: 20, hw: .4, h: 1.35, hc: .85,
  ropeR: 7.2, swimV: 5.6
};

export const GROUND = ['wk', 'sp', 'tb', 'bl', 'ink', 'fi', 'wx', 'bt', 'cc', 'gd', 'pop'];
/* ------------------------------------------------------------------ level builder
   A level is a string of small tokens, "name:a,b,c". A cursor (cx,cy) walks to the right.
   Things are placed relative to the cursor, so dx is usually negative (behind it).        */
export function buildLevel(def) {
  const L = {
    def, name: def.name, world: def.world, mode: def.mode || 'normal', boss: def.boss || null,
    pieces: [], plats: [], motes: [], stamps: [], hearts: [], caps: [], hooks: [], lamps: [], winds: [],
    thorns: [], rails: [], bolts: [], gi: (def.world || 0) / 6 | 0, hare: ((def.world || 0) / 6 | 0) === 1, mouse: ((def.world || 0) / 6 | 0) === 2, chains: [], presses: [], icicles: [], waters: [], foes: [], signs: [], start: { x: 3, y: 0 }, end: null, interior: !!def.interior,
    dark: def.dark || 0, ice: !!def.ice
  };
  let cx = -12, cy = 0, cur = null;
  const open = () => { if (!cur) cur = { x0: cx, ys: [cy], top: true, bot: -60, ice: L.ice, belt: 0 }; };
  const close = () => {
    if (!cur) return; cur.x1 = cur.x0 + (cur.ys.length - 1) * .5;
    if (cur.x1 > cur.x0) L.pieces.push(cur); cur = null;
  };
  const seg = (w, f) => { open(); const n = Math.round(w * 2), y0 = cy; for (let i = 1; i <= n; i++) cur.ys.push(y0 + f(i / n)); cx += n * .5; cy = cur.ys[cur.ys.length - 1]; };
  const cmd = {
    g: w => seg(w, () => 0),
    s: (w, d) => seg(w, t => d * ease(t)),
    h: (w, h) => { const y = cy; seg(w, t => h * Math.sin(t * Math.PI) ** 2); cy = y; if (cur) cur.ys[cur.ys.length - 1] = y; },
    x: (w, d = 0) => { close(); cx += w; cy += d; },
    u: d => { close(); cy += d; },
    i: (dx, dy, w, h) => L.pieces.push({ x0: cx + dx, x1: cx + dx + w, ys: [cy + dy + h, cy + dy + h], bot: cy + dy, ice: L.ice, belt: 0, block: true }),
    isle: d => { open(); cur.bot = cy - d; },
    belt: (dx, w, v) => L.pieces.push({ x0: cx + dx, x1: cx + dx + w, ys: [cy + .3, cy + .3], bot: cy - .1, belt: v, block: true, conv: true }),
    p: (dx, dy, w) => L.plats.push({ x: cx + dx, y: cy + dy, w, k: 'p' }),
    cr: (dx, dy, w) => L.plats.push({ x: cx + dx, y: cy + dy, w, k: 'cr' }),
    mv: (dx, dy, w, ax, ay, per, ph = 0) => L.plats.push({ x: cx + dx, y: cy + dy, w, k: 'mv', ax, ay, per, ph }),
    ci: (dx, dy, R, n, per, w) => { for (let i = 0; i < n; i++) L.plats.push({ x: cx + dx, y: cy + dy, w, k: 'ci', R, per, ph: i / n, hub: i === 0, n }); },
    m: (dx, dy, n = 1, sx = 1, sy = 0) => { for (let i = 0; i < n; i++) L.motes.push({ x: cx + dx + i * sx, y: cy + dy + i * sy }); },
    ma: (dx, dy, n, w, h) => { for (let i = 0; i < n; i++) { const t = n < 2 ? .5 : i / (n - 1); L.motes.push({ x: cx + dx + w * t, y: cy + dy + h * 4 * t * (1 - t) }); } },
    mr: (dx, dy, n, r) => { for (let i = 0; i < n; i++) L.motes.push({ x: cx + dx + Math.cos(i / n * TAU) * r, y: cy + dy + Math.sin(i / n * TAU) * r }); },
    st: (dx, dy) => L.stamps.push({ x: cx + dx, y: cy + dy }),
    hp: (dx, dy) => L.hearts.push({ x: cx + dx, y: cy + dy }),
    cap: (dx, dy = 0, pow = 21) => L.caps.push({ x: cx + dx, y: cy + dy, pow, t: 9 }),
    hk: (dx, dy) => L.hooks.push({ x: cx + dx, y: cy + dy }),
    lamp: dx => L.lamps.push({ x: cx + dx, y: cy, lit: false }),
    bd: (dx, h, dy = 0) => L.plats.push({ x: cx + dx, y: cy + dy, w: 2.7, k: 'bd', h }),                    // a dry bud: grows to height h when rained on
    ck: (dx, dy, w) => L.plats.push({ x: cx + dx, y: cy + dy, w, k: 'ck' }),                                  // cork lid: breaks under a dive
    ra: (dx, dy, w, h) => L.rails.push({ x0: cx + dx, y0: cy + dy, x1: cx + dx + w, y1: cy + dy + h, sag: w * .07 }), // rope to ride
    lt: (dx, dy, h, per = 3, ph = 0) => L.bolts.push({ x: cx + dx, y: cy + dy, h, per, ph }),                // lightning
    hc: (dx, dy, h, v = 2.2) => L.chains.push({ x: cx + dx, y0: cy + dy, y1: cy + dy + h, v }),               // a running chain: hold on and it carries you
    pe: (dx, dy, len, amp, w, per = 4, ph = 0) => L.plats.push({ x: cx + dx, y: cy + dy, w, k: 'pe', len, amp, per, ph }), // a pendulum you can stand on
    ti: (dx, dy, w, ph = 0, per = 3.4) => L.plats.push({ x: cx + dx, y: cy + dy, w, k: 'ti', per, ph }),      // here on the tick, gone on the tock
    pr: (dx, dy, h, per = 3, ph = 0) => L.presses.push({ x: cx + dx, y: cy + dy, h, per, ph }),               // a press that slams down
    wt: (dx, dy, w, h, per = 4, ph = 0) => L.winds.push({ x: cx + dx, y: cy + dy, w, h, v: 11, per, ph }),   // vent that comes and goes
    wind: (dx, dy, w, h, v = 9.5) => L.winds.push({ x: cx + dx, y: cy + dy, w, h, v }),
    th: (dx, w, dy = 0) => L.thorns.push({ x: cx + dx, y: cy + dy, w }),
    ic: (dx, dy) => L.icicles.push({ x: cx + dx, y: cy + dy, y0: cy + dy, st: 0, t: 0, vy: 0 }),
    wa: (dx, dy, w, d, amp = 0, per = 12) => L.waters.push({ x: cx + dx, y: cy + dy, w, d, amp, per }),
    e: (k, dx, dy = 0, a = 0, b = 0) => L.foes.push({ k, x: cx + dx, y: cy + dy, a, b, snap: dy === 0 }),
    sg: (dx, id) => L.signs.push({ x: cx + dx, y: cy, id }),
    start: dx => { L.start = { x: cx + dx, y: cy }; },
    end: dx => { L.end = { x: cx + dx, y: cy }; }
  };
  for (const tok of def.map.trim().split(/\s+/)) {
    const [n, a] = tok.split(':'); if (!cmd[n]) throw new Error('bad token ' + tok + ' in ' + def.name);
    const args = a ? a.split(',').map(v => isNaN(+v) ? v : +v) : [];
    if (args.some(v => v !== v)) throw new Error('bad arg ' + tok);
    cmd[n](...args);
  }
  close();
  // extra foes, written as kind@x,height-above-ground (or kind@x,y,! for an exact height)
  for (const q of (def.add || '').trim().split(/\s+/)) if (q) { const [k, v] = q.split('@'), [x, h = 0, abs2] = v.split(','); L.foes.push({ k, x: +x, y: abs2 ? +h : 0, up: abs2 ? null : +h, a: 0, b: 0, snap: false }); }
  L.x1 = Math.max(...L.pieces.map(p => p.x1)); L.x0 = -12;
  if (def.arena) { L.x0 = def.arena[0]; L.x1 = def.arena[0] + def.arena[1]; }
  for (const p of L.pieces) if (p.bot === undefined) p.bot = -60;
  for (const l of L.lamps) l.y = groundAt(L, l.x, l.y + 1.5) ?? l.y;
  for (const l of L.signs) l.y = groundAt(L, l.x, l.y + 1.5) ?? l.y;
  for (const f of L.foes) if (f.up !== undefined && f.up !== null) f.y = (groundAt(L, f.x, 1e6, true) ?? 0) + f.up;
  for (const f of L.foes) if (f.snap) f.y = groundAt(L, f.x, f.y + 3) ?? f.y;
  // pickups ride above slopes; lamp posts are safe places to stand
  for (const m of [...L.motes, ...L.stamps]) for (const p of L.pieces) if (!p.block && m.x > p.x0 && m.x < p.x1) { const t = topAt(p, m.x); if (m.y < t + .55 && m.y > t - 9) m.y = t + .95; }
  L.motes = L.motes.filter(m => !L.pieces.some(p => p.block && !p.conv && m.x > p.x0 && m.x < p.x1 && m.y > p.bot - .4 && m.y < topAt(p, m.x) + .3));
  L.safe = [L.start, ...L.lamps];
  L.foes = L.foes.filter(f => {
    if (L.mode !== 'normal') return true; const walk = GROUND.includes(f.k), R = walk ? 3.3 : f.k === 'mo' ? (f.a || 2.2) + 1.6 : 2.4;
    for (const s of L.safe) if (abs(f.x - s.x) < R && abs(f.y - s.y) < 4) {
      let ok = false; for (const d of [R + .1, -R - .1, R + 1.2, -R - 1.2, R + 2.4]) { const x = s.x + d; if (!walk) { f.x = x; ok = true; break; } const g = groundAt(L, x, f.y + 1.2); if (g !== null && abs(g - f.y) < 1.2 && groundAt(L, x + .8, f.y + 1.2) !== null && groundAt(L, x - .8, f.y + 1.2) !== null && L.safe.every(q => abs(q.x - x) >= R || abs(q.y - g) > 4) && !L.pieces.some(p => x > p.x0 - .6 && x < p.x1 + .6 && p.bot < g + .5 && topAt(p, x) > g + .8)) { f.x = x; f.y = g; ok = true; break; } }
      if (!ok) return false;
    }
    return true;
  });
  if (L.end) L.end.y = groundAt(L, L.end.x, L.end.y + 1.5) ?? L.end.y;
  // lowest nearby ground decides where a fall counts as a fall
  L.killAt = x => { let m = 1e9; for (const p of L.pieces) if (!p.block && p.x1 > x - 12 && p.x0 < x + 12) for (const y of [p.ys[0], p.ys[p.ys.length - 1]]) m = Math.min(m, y); for (const p of L.plats) if (abs(p.x - x) < 14) m = Math.min(m, p.y); return (m > 1e8 ? 0 : m) - 9; };
  L.lens = L.pieces.length;
  return L;
}
export function topAt(p, x) {
  const u = clamp((x - p.x0) / (p.x1 - p.x0), 0, 1) * (p.ys.length - 1), i = Math.min(u | 0, p.ys.length - 2);
  return p.ys[i] + (p.ys[i + 1] - p.ys[i]) * (u - i);
}
export function groundAt(L, x, from, noBlocks) {
  let b = null; for (const p of L.pieces) if (!(noBlocks && p.block) && x >= p.x0 && x <= p.x1) { const t = topAt(p, x); if (t <= from + .01 && (b === null || t > b)) b = t; } return b;
}
export function platPos(p, t) {
  if (p.k === 'mv') { const s = Math.sin((t / p.per + p.ph) * TAU); return [p.x + p.ax * s, p.y + p.ay * s]; }
  if (p.k === 'pe') { const a = p.amp * Math.sin((t / p.per + p.ph) * TAU); return [p.x + Math.sin(a) * p.len, p.y - Math.cos(a) * p.len]; }
  if (p.k === 'ci') { const a = (t / p.per + p.ph) * TAU; return [p.x + Math.cos(a) * p.R, p.y + Math.sin(a) * p.R]; }
  return [p.x, p.y];
}
export const tickU = (p, t) => (t / p.per + p.ph) % 1; export const TICK = .6; // solid for this share of the beat
export const pressOpen = (q, t) => { const u = (t / q.per + q.ph) % 1; return u < .56 ? 1 : u < .62 ? 1 - ((u - .56) / .06) ** 2 : u < .78 ? 0 : (u - .78) / .22; };
export const pressU = (q, t) => (t / q.per + q.ph) % 1; export const STILL = 3;
export const railY = (r, x) => { const u = clamp((x - r.x0) / (r.x1 - r.x0), 0, 1); return r.y0 + (r.y1 - r.y0) * u - r.sag * 4 * u * (1 - u); };
export const windOn = (w, t) => !w.per || ((t / w.per + w.ph) % 1) < .62;
export const boltU = (b, t) => (t / b.per + b.ph) % 1; // .5-.75 warning, .75-.86 strike
export function waterY(w, t) { return w.y + (w.amp ? w.amp * Math.sin(t / w.per * TAU) : 0); }

/* ------------------------------------------------------------------ game state */
const FOE = {
  wk: { w: .5, h: 1.05, v: 1.9 }, sp: { w: .5, h: 1.2, v: 1.5 }, tb: { w: .65, h: .95, v: 1.4 }, bl: { w: .5, h: .8, v: 3 },
  mo: { w: .55, h: .8, fly: 1 }, mv: { w: .55, h: .8, fly: 1 }, ink: { w: .6, h: 1.2, v: 0 },
  // the second wave: Flatiron, Bobbin, Waxling (and its halves), Nib, Bellows Toad, Clockwork Crab, Gulper, Hoarowl, Geode, Shade
  fi: { w: .62, h: .9, v: 1.3 }, bb: { w: .45, h: .8, fly: 1 }, wx: { w: .55, h: .7, v: .9 }, ws: { w: .32, h: .42, v: 1.7 }, nb: { w: .4, h: .7, fly: 1 }, bt: { w: .65, h: .95, v: 0 }, cc: { w: .75, h: .85, v: 2.3 }, ge: { w: .8, h: .8, fly: 1 }, ow: { w: .6, h: .9, fly: 1 }, gd: { w: .55, h: .95, v: 0 }, hw: { w: .5, h: .9, fly: 1 },
  pop: { w: .5, h: .8, v: 0 }, dart: { w: .6, h: .6, fly: 1 },
  nf: { w: .7, h: .6, fly: 1 }, ur: { w: .55, h: 1.0, fly: 1 }, jl: { w: .6, h: 1, fly: 1 }
};
export function newGame(L, opt = {}) {
  const G = {
    L, t: 0, wt: 0, wtp: 0, ev: [], opt, state: 'play', motes: 0, stampsGot: [0, 0, 0], falls: 0, time: 0,
    pl: L.plats.map(() => ({ st: 0, t: 0, dy: 0 })), shots: [], foes: [], check: null, chase: null, boss: null, shake: 0, wind: 0
  };
  G.ents = {
    motes: L.motes.map(m => ({ ...m, got: 0 })), stamps: L.stamps.map(m => ({ ...m, got: 0 })), hearts: L.hearts.map(m => ({ ...m, got: 0 })),
    lamps: L.lamps.map(m => ({ ...m, lit: false, t: 0 })), caps: L.caps.map(c => ({ ...c })), ic: L.icicles.map(c => ({ ...c }))
  };
  if (!opt.solo) G.foes = L.foes.map(f => mkFoe(f));
  G.p = mkPlayer(L.start.x, L.start.y); if (opt.hp) G.p.hp = G.p.maxhp = opt.hp;
  G.check = { x: L.start.x, y: L.start.y };
  if (L.def.startY) G.p.y += L.def.startY;
  if (L.mode === 'chase') G.chase = { x: L.start.x - 16, on: 0 };
  if (L.boss) G.boss = mkBoss(L.boss, L);
  return G;
}
function mkFoe(f) { const d = FOE[f.k]; return { k: f.k, x: f.x, y: f.y, x0: f.x, y0: f.y, a: f.a, b: f.b, vx: -(d.v || 0), vy: 0, w: d.w, h: d.h, dir: -1, t: (f.x * 7.3) % 5, dead: 0, st: 0, hit: 0 }; }
export function mkPlayer(x, y) {
  return { x, y, vx: 0, vy: 0, face: 1, gr: true, roll: 0, rolled: false, curl: false, coy: 0, jb: 0, held: false, wall: 0, wl: 0, lock: 0, hook: -1, rl: 0, swim: false, sw: 0, hp: 3, maxhp: 3, inv: 0, dead: 0, on: -1, ice: false, safeX: x, safeY: y, stT: 0, jumped: false, blow: 0, hurt: 0, pop: 0, slope: 0, tq: 0, dj: 0, dive: 0, rail: -1, rs: 0, rcd: 0, rd: 1, cast: 0, still: 0, scd: 0, dash: 0, dashed: 0, chain: -1, ccd: 0, dcd: 0 };
}
const ov = (ax, ay, aw, ah, bx, by, bw, bh) => abs(ax - bx) < aw + bw && ay < by + bh && by < ay + ah;

function near(L, x0, x1, fn) { const P = L.pieces; for (let i = 0; i < P.length; i++) { const p = P[i]; if (p.x1 >= x0 && p.x0 <= x1) fn(p); } }

/* ------------------------------------------------------------------ player */
export function stepPlayer(G, I) {
  const L = G.L, p = G.p, t = G.wt, ev = G.ev; p.px = p.x; p.py = p.y;
  if (p.inv > 0) p.inv -= DT; if (p.hurt > 0) p.hurt -= DT; if (p.pop > 0) p.pop -= DT; if (p.tq > 0) p.tq -= DT;
  if (I.jp) p.jb = .13; else if (p.jb > 0) p.jb -= DT;
  if (p.lock > 0) p.lock -= DT;
  let ax = (I.r ? 1 : 0) - (I.l ? 1 : 0); if (p.lock > 0) ax = 0;
  const auto = L.mode === 'snow';
  if (auto) { ax = 1; }
  // ride moving platforms
  if (p.on >= 0) { const q = L.plats[p.on], a = platPos(q, G.wtp), b = platPos(q, t); p.x += b[0] - a[0]; p.y += b[1] - a[1] - 0; if (G.pl[p.on].dy) p.y = b[1] + G.pl[p.on].dy; }
  if (L.mouse) { // stop the clock
    if (p.still > 0) { if (p.still <= DT * 1.5) { p.still = 0; p.scd = 1.4; ev.push(['restart', p.x, p.y]); } } else if (p.scd > 0) { p.scd -= DT; if (p.scd <= 0) ev.push(['wound', p.x, p.y]); }
    if (I.tp && p.still <= 0 && p.scd <= 0) { p.still = STILL; p.cast = .35; ev.push(['still', p.x, p.y]); }
    if (p.cast > 0 && (p.swim || p.chain >= 0 || L.mode !== 'normal')) p.cast -= DT;
  }
  if (L.mode === 'fly') return stepFly(G, I, p);
  // water
  let W = null; for (const w of L.waters) if (p.x > w.x && p.x < w.x + w.w && p.y + .75 < waterY(w, t) && p.y > w.y - w.d - 3) W = w;
  if (W && !p.swim) { p.swim = true; p.chain = -1; p.dash = 0; p.vy *= .35; p.hook = -1; p.curl = false; p.roll = 0; ev.push(['splash', p.x, waterY(W, t)]); }
  if (!W && p.swim) { p.swim = false; if (p.vy > 1) { p.vy = Math.max(p.vy, I.j ? 13.5 : 9); } ev.push(['splash', p.x, p.y + .7]); }
  if (p.swim) {
    if (p.roll > 0) p.roll -= DT; p.curl = p.roll > 0;
    if (I.rp && p.roll <= 0) { p.roll = .42; const d = Math.hypot(ax, (I.u ? 1 : 0) - (I.d ? 1 : 0)); if (d) { p.vx = ax / d * 12; p.vy = ((I.u ? 1 : 0) - (I.d ? 1 : 0)) / d * 10; } else p.vx = p.face * 12; ev.push(['dash', p.x, p.y]); }
    if (p.jb > 0) { p.jb = 0; p.vy = Math.min(p.vy + 6.4, 7.2); p.sw = .3; ev.push(['swim', p.x, p.y]); }
    if (p.sw > 0) p.sw -= DT;
    const uy = (I.u ? 1 : 0) - (I.d ? 1 : 0);
    if (p.roll <= 0) { p.vx += clamp(ax * K.swimV - p.vx, -22 * DT, 22 * DT); p.vy += (uy * 22 - 7) * DT; if (uy) p.vy = clamp(p.vy, -5.5, Math.max(5.5, p.vy - 20 * DT)); p.vy *= .985; p.vy = clamp(p.vy, -5, 8); }
    if (ax) p.face = ax; moveX(G, p); moveY(G, p); p.wall = 0; return after(G, I, p);
  }
  // tongue
  if (p.hook >= 0) {
    const h = L.hooks[p.hook]; p.rl += clamp(3.6 - p.rl, -9 * DT, 9 * DT);
    p.vy -= 30 * DT; p.vx += ax * 11 * DT;
    let nx = p.x + p.vx * DT, ny = p.y + p.vy * DT, dx = nx - h.x, dy = ny + 1 - h.y, d = Math.hypot(dx, dy) || 1;
    if (d > p.rl) { dx /= d; dy /= d; nx = h.x + dx * p.rl; ny = h.y + dy * p.rl - 1; const vr = p.vx * dx + p.vy * dy; if (vr > 0) { p.vx -= vr * dx; p.vy -= vr * dy; } }
    const ox = p.x, oy = p.y; p.vx = clamp(p.vx, -15, 15); const vx = p.vx, vy = p.vy;
    p.vx = (nx - ox) / DT; moveX(G, p); const hitx = p.vx === 0; p.vx = hitx ? -vx * .3 : vx; p.vy = (ny - oy) / DT; moveY(G, p); if (!p.gr) p.vy = vy; else p.hook = -1;
    if (ax) p.face = ax; p.curl = false;
    if (p.jb > 0 || I.tp || I.d) { const boost = p.jb > 0; p.jb = 0; p.hook = -1; p.tq = .25; if (boost) { p.vy = Math.max(p.vy * .55 + 11.5, 11.5); p.vx = clamp(p.vx * 1.12, -13.5, 13.5); p.jumped = true; ev.push(['jump', p.x, p.y]); } }
    return after(G, I, p);
  }
  if (p.rcd > 0) p.rcd -= DT; if (p.cast > 0) p.cast -= DT;
  if (p.rail >= 0) { // riding a rope
    const q = L.rails[p.rail], up = (q.y1 - q.y0) / (q.x1 - q.x0) * p.rd; p.rs += (clamp(11.5 - up * 9, 7, 15) - p.rs) * 2.2 * DT; p.x += p.rs * p.rd * DT; p.y = railY(q, p.x); p.face = p.rd; p.vx = p.rs * p.rd; p.vy = 0; p.gr = false; p.curl = false; p.dj = 0; p.rolled = false;
    const end = p.x > q.x1 || p.x < q.x0; if (p.jb > 0 || end) { p.rail = -1; p.rcd = .25; p.vy = end && p.jb <= 0 ? 6.5 : 14.4; if (p.jb > 0) { ev.push(['jump', p.x, p.y]); p.jumped = true; p.held = true; } p.jb = 0; } else if (I.d) { p.rail = -1; p.rcd = .4; p.vy = -2; }
    return after(G, I, p);
  }
  if (p.ccd > 0) p.ccd -= DT;
  if (p.chain >= 0) { // holding a chain
    const q = L.chains[p.chain], run = p.still > 0 ? 0 : q.v, cl = I.u ? 5.2 : I.d ? -6 : 0; p.x += (q.x - p.x) * Math.min(1, 22 * DT); p.vx = 0; p.vy = run + cl; p.y += p.vy * DT; p.gr = false; p.curl = false; p.dashed = 0; p.climb = p.vy; if (ax) p.face = ax;
    let off = false; near(L, q.x - K.hw, q.x + K.hw, o => { if (o.bot > p.y + .5 && o.bot < p.y + K.h) { p.y = o.bot - K.h; } }); const g = groundAt(L, p.x, p.y + .4); if (g !== null && p.y <= g) { p.y = g; if (p.vy <= 0) off = true; }
    if (p.y + 1 > q.y1) p.y = q.y1 - 1; if (p.y + .9 < q.y0) off = true;
    if (p.jb > 0) { p.chain = -1; p.ccd = .32; p.jb = 0; p.vy = 13.8; p.vx = ax * 8; p.held = true; p.jumped = true; ev.push(['jump', p.x, p.y]); } else if (I.rp && ax) { p.chain = -1; p.ccd = .3; p.dash = .2; p.dashed = 1; p.curl = true; p.roll = .2; p.face = ax; ev.push(['mdash', p.x, p.y]); } else if (off) { p.chain = -1; p.ccd = .3; p.vy = -2; }
    return after(G, I, p);
  }
  if (L.hare && I.tp && p.tq <= 0) { // call rain onto the nearest dry bud
    let b = -1, bd = 7.6; for (let i = 0; i < L.plats.length; i++) { const q = L.plats[i]; if (q.k !== 'bd' || G.pl[i].st && G.pl[i].t < BUD_LIFE - 3) continue; const d = Math.hypot(q.x - p.x, (q.y - p.y) * .8); if (d < bd) { bd = d; b = i; } }
    p.tq = .3; p.cast = .45; if (b >= 0) { const s2 = G.pl[b]; s2.t = s2.st ? .76 : 0; s2.st = 1; ev.push(['rain', L.plats[b].x, L.plats[b].y, L.plats[b].h]); } else ev.push(['miss', p.x, p.y]);
  }
  if (I.tp && p.tq <= 0 && !L.gi) {
    let b = -1, bd = K.ropeR; for (let i = 0; i < L.hooks.length; i++) { const h = L.hooks[i], dx = h.x - p.x, dy = h.y - p.y - 1; if (dy < .3) continue; let d = Math.hypot(dx, dy); if (d > K.ropeR) continue; d += dx * p.face < -.5 ? 3 : 0; if (d < bd + 3 && (b < 0 || d < bd)) { bd = d; b = i; } }
    if (b >= 0) { p.hook = b; p.rl = Math.hypot(L.hooks[b].x - p.x, L.hooks[b].y - p.y - 1); p.curl = false; p.roll = 0; p.gr = false; p.on = -1; if (p.vy < 2) p.vy = 2; ev.push(['tongue', p.x, p.y]); return after(G, I, p); }
    p.tq = .3; ev.push(['miss', p.x, p.y]);
  }
  // roll
  if (auto) { p.curl = true; p.roll = 1; }
  else if (L.hare && I.rp && !p.gr && !p.dive && p.coy <= 0) { p.dive = 1; p.curl = false; p.vy = -23; p.vx *= .35; p.pop = 0; p.held = false; ev.push(['divego', p.x, p.y]); }
  else if (L.mouse) { if (p.dcd > 0) p.dcd -= DT; if (I.rp && p.dash <= 0 && p.dcd <= 0 && (p.gr || !p.dashed)) { if (ax) p.face = ax; p.dash = .2; p.dashed = p.gr ? 0 : 1; p.curl = true; p.roll = .2; p.dj = 0; ev.push(['mdash', p.x, p.y]); } }
  else if (I.rp && !p.curl && !p.dive && (p.gr || !p.rolled && !L.hare)) { p.curl = true; p.roll = .5; p.rolled = !p.gr; if (ax) p.face = ax; p.vx = p.face * Math.max(K.roll, abs(p.vx)); if (!p.gr && p.vy < 0) p.vy *= .4; ev.push(['roll', p.x, p.y]); }
  if (p.curl && !auto) {
    if (p.roll > 0) p.roll -= DT;
    if (p.gr) { p.vx += -p.slope * 26 * DT; if (p.roll <= 0) p.vx -= sign(p.vx) * Math.min(abs(p.vx), (p.ice ? 1.5 : 7) * DT); p.vx = clamp(p.vx, -17, 17); if (ax && ax !== sign(p.vx)) p.vx += ax * 30 * DT; }
    if (p.roll <= 0 && (!I.k || (p.gr && abs(p.vx) < 5))) { if (roomUp(L, p)) p.curl = false; else if (abs(p.vx) < 4) p.vx = p.face * 4; }
  }
  if (p.dash > 0) { p.dash -= DT; p.curl = true; p.roll = Math.max(p.roll, .02); p.vx = p.face * 15.5; p.vy = 0; p.held = false; if (p.dash <= 0) { p.vx = p.face * 8.6; p.roll = 0; p.dcd = .34; if (roomUp(L, p)) p.curl = false; } }
  // run
  if (!p.curl) {
    const top = K.run, acc = p.gr ? (p.ice ? 15 : 62) : 36, dec = p.gr ? (p.ice ? 5 : 58) : 14;
    if (ax) { if (abs(p.vx) > top && sign(p.vx) === ax) p.vx -= ax * (p.gr ? 26 : 3) * DT; else p.vx = clamp(p.vx + ax * acc * DT * (sign(p.vx) === -ax ? 1.6 : 1), -Math.max(top, abs(p.vx)), Math.max(top, abs(p.vx))); if (abs(p.vx) > top && sign(p.vx) !== ax) { } else if (abs(p.vx) > top && abs(p.vx) < top + 1) p.vx = sign(p.vx) * top; p.face = ax; }
    else p.vx -= sign(p.vx) * Math.min(abs(p.vx), dec * DT);
  } else if (!p.gr && ax) { p.vx = clamp(p.vx + ax * 22 * DT, -Math.max(K.run, abs(p.vx)), Math.max(K.run, abs(p.vx))); }
  if (auto) { const tv = Math.min(12.5, 9.5 + G.t * .05); p.vx += clamp(tv - p.vx, -20 * DT, 12 * DT); }
  // jumps
  if (p.gr) { p.coy = p.curl ? .3 : .1; p.jumped = false; p.rolled = false; } else if (p.coy > 0) p.coy -= DT;
  if (p.jb > 0 && p.coy > 0 && !p.jumped) { p.dash = 0;
    if (I.d && p.on >= 0 && L.plats[p.on].k !== 'ci') { p.y -= .12; p.on = -1; p.gr = false; p.jb = 0; p.coy = 0; }
    else { p.vy = K.jump; p.jb = 0; p.coy = 0; p.gr = false; p.on = -1; p.jumped = true; p.held = true; ev.push(['jump', p.x, p.y]); }
  } else if (p.jb > 0 && p.wl > 0 && !p.gr && !auto) {
    p.jb = 0; p.vx = -p.wall * 7.4; p.vy = 13.6; p.lock = .13; p.face = -p.wall; p.wl = 0; p.held = true; p.curl = false; p.rolled = false; p.jumped = true; p.dj = 0; p.dive = 0; p.dashed = 0; p.dash = 0; ev.push(['wall', p.x + p.wall * -.4, p.y + .5]);
  }
  if (L.hare && !auto && p.jb > 0 && !p.gr && p.coy <= 0 && !p.dj && !p.dive) { p.jb = 0; p.dj = 1; p.vy = 12.8; p.held = true; p.curl = false; p.jumped = true; ev.push(['djump', p.x, p.y]); }
  // gravity and wind
  if (!I.j) p.held = false;
  let g = p.vy > 0 ? (p.held || p.pop > 0 ? K.gUp : K.gCut) : K.gDown;
  if (p.dive) p.vy = Math.max(p.vy - 40 * DT, -26); else if (p.dash > 0) p.vy = p.gr ? -1 : 0; else p.vy -= g * DT;
  let inW = false;
  for (const w of L.winds) if (!p.dive && windOn(w, t) && p.x > w.x && p.x < w.x + w.w && p.y > w.y - 1 && p.y < w.y + w.h) { inW = true; p.dj = 0; p.dashed = 0; const k = clamp((w.y + w.h - p.y) / 2.5, 0, 1); p.vy += ((w.v * k + (I.d ? -6 : 0)) - p.vy) * Math.min(1, 7 * DT) + g * DT * k; if (p.gr && p.vy > 1) { p.gr = false; p.on = -1; } p.pop = .1; p.rolled = false; }
  p.blow += ((inW ? 1 : 0) - p.blow) * .15;
  // wall cling
  p.wl = Math.max(0, p.wl - DT);
  if (!p.gr && !p.curl && p.wl > 0 && ax === p.wall && p.vy < -2.4) p.vy = Math.max(-2.4, p.vy + 90 * DT), p.cling = 1; else p.cling = 0;
  if (!p.dive) p.vy = Math.max(p.vy, -K.maxFall);
  const wasY = p.y, dvy = p.vy; moveX(G, p, true); moveY(G, p);
  if (p.gr) { p.dj = 0; if (p.dash <= 0) p.dashed = 0; if (p.dive) { p.dive = 0; p.vy = 0; p.lock = .1; G.shake = Math.max(G.shake || 0, .22); ev.push(['thud', p.x, p.y]); p.thud = .12; } }
  if (p.thud > 0) p.thud -= DT;
  if (L.rails.length && p.vy <= 0 && !p.gr && p.rcd <= 0 && !p.dive) for (let i = 0; i < L.rails.length; i++) { const q = L.rails[i]; if (p.x < q.x0 + .1 || p.x > q.x1 - .1) continue; const y = railY(q, p.x); if (wasY >= y - .15 && p.y <= y + .05) { p.rail = i; p.y = y; p.rd = abs(p.vx) > 2 ? sign(p.vx) : q.y1 <= q.y0 ? 1 : -1; p.rs = Math.max(7, abs(p.vx)); p.curl = false; ev.push(['rope', p.x, y]); break; } }
  if (L.chains.length && p.ccd <= 0 && p.dash <= 0 && !p.gr) for (let i = 0; i < L.chains.length; i++) { const q = L.chains[i]; if (abs(p.x - q.x) < .5 && p.y + 1 < q.y1 + .3 && p.y + .9 > q.y0) { p.chain = i; p.curl = false; p.roll = 0; p.vx = 0; p.on = -1; ev.push(['chain', p.x, p.y + 1]); break; } }
  // caps
  for (const c of G.ents.caps) { c.t += DT; if (p.vy <= 0 && abs(p.x - c.x) < 1.15 && p.y < c.y + 1.15 && p.y > c.y - .1) { p.y = c.y + 1.15; p.vy = c.pow; p.gr = false; p.on = -1; p.pop = .6; p.held = true; p.jumped = true; p.rolled = false; p.dj = 0; p.dashed = 0; p.dash = 0; if (p.dive) { p.dive = 0; p.vy = c.pow * 1.12; } p.coy = 0; c.t = 0; if (p.curl && !I.k && !auto) p.curl = false; ev.push(['cap', c.x, c.y]); } }
  after(G, I, p);
}
function roomUp(L, p) { let ok = true; near(L, p.x - K.hw + .05, p.x + K.hw - .05, q => { if (q.bot > p.y + .3 && q.bot < p.y + K.h) ok = false; }); return ok; }
function moveX(G, p, wall) {
  const L = G.L, h = p.curl ? K.hc : K.h; let dx = p.vx * DT, nx = p.x + dx, d = sign(dx) || p.face;
  const step = p.gr ? .5 : .42; let blocked = false;
  near(L, nx - K.hw - .06, nx + K.hw + .06, q => {
    if (nx + K.hw <= q.x0 || nx - K.hw >= q.x1) return;
    const lead = d > 0 ? nx + K.hw : nx - K.hw, tp = topAt(q, clamp(nx + d * .1, q.x0, q.x1)), tl = topAt(q, clamp(lead, q.x0, q.x1));
    const T = p.x >= q.x0 && p.x <= q.x1 ? tp : Math.min(tl, topAt(q, d > 0 ? q.x0 : q.x1));
    if (p.y < T - step && p.y + h > q.bot + .02) {
      if (p.x < q.x0 && d > 0) { nx = Math.min(nx, q.x0 - K.hw); blocked = true; } else if (p.x > q.x1 && d < 0) { nx = Math.max(nx, q.x1 + K.hw); blocked = true; }
      else if (p.x < q.x0 || p.x > q.x1) { } else { nx = p.x; blocked = true; }
    }
  });
  p.x = nx;
  if (blocked) { if (p.curl && abs(p.vx) > 9 && G.L.mode !== 'snow') { p.vx *= -.35; p.roll = 0; if (roomUp(L, p)) p.curl = false; G.ev.push(['bonk', p.x + d * .4, p.y + .5]); } else p.vx = 0; if (G.L.mode === 'snow') p.crash = 1; }
  if (wall) {
    for (const s of [-1, 1]) near(L, p.x + s * (K.hw + .08) - .02, p.x + s * (K.hw + .08) + .02, q => {
      const xx = p.x + s * (K.hw + .08); if (xx < q.x0 || xx > q.x1) return; const T = topAt(q, s > 0 ? Math.max(q.x0, p.x) : Math.min(q.x1, p.x));
      if (p.y + .35 < T && p.y + .9 > q.bot && (p.x < q.x0 || p.x > q.x1)) { p.wall = s; p.wl = .1; }
    });
  }
}
function moveY(G, p) {
  const L = G.L, h = p.curl ? K.hc : K.h, y0 = p.y, was = p.gr; let ny = p.y + p.vy * DT; p.gr = false; const on0 = p.on; p.on = -1;
  let best = -1e9, bp = null;
  near(L, p.x - K.hw + .02, p.x + K.hw - .02, q => {
    const tp = topAt(q, clamp(p.x, q.x0, q.x1));
    if (p.vy > 0 && y0 + h <= q.bot + .15 && ny + h > q.bot) { ny = q.bot - h; p.vy = 0; p.pop = 0; return; }
    if (y0 + .35 < q.bot) return;
    if (y0 >= tp - .62 && tp > best) { best = tp; bp = q; }
  });
  const snap = was && p.vy <= 0 ? .4 : 0;
  if (bp && p.vy <= 0.01 && ny <= best + snap) { ny = best; land(G, p, was); p.ice = bp.ice; const a = topAt(bp, p.x - .25), b = topAt(bp, p.x + .25); p.slope = (p.x > bp.x0 + .25 && p.x < bp.x1 - .25) ? (b - a) / .5 : 0; if (bp.belt) { p.x += bp.belt * DT; } }
  else if (bp && ny < best) { ny = best; }
  if (!p.gr && p.vy <= 0.01) {
    for (let i = 0; i < L.plats.length; i++) {
      const q = L.plats[i]; if (abs(q.x - p.x) > 12 + (q.ax || 0) + (q.R || 0) + (q.len || 0)) continue; const s = G.pl[i]; if (s.st === 2 || q.k === 'ti' && tickU(q, G.wt) > TICK || q.k === 'bd' && (!s.st || s.t > BUD_LIFE + .3)) continue;
      const a = platPos(q, G.wt), py = a[1] + s.dy, pp = platPos(q, G.wtp)[1];
      if (p.x > a[0] - q.w / 2 - .3 && p.x < a[0] + q.w / 2 + .3 && y0 >= Math.min(py, pp) - (on0 === i ? .3 : .14) && ny <= py + (on0 === i ? .3 : .02)) { if (q.k === 'ck' && p.dive) { s.st = 2; s.t = 0; G.ev.push(['cork', a[0], py]); p.vy = -14; continue; } ny = py; land(G, p, was); p.on = i; p.ice = false; p.slope = 0; if (q.k === 'cr' && s.st === 0) { s.st = 1; s.t = 0; G.ev.push(['crack', a[0], py]); } break; }
    }
  }
  p.y = ny;
}
function land(G, p, was) { if (!was && p.vy < -6) G.ev.push(['land', p.x, p.y, p.vy]); p.vy = 0; p.gr = true; p.jumped = false; p.pop = 0; }
function after(G, I, p) {
  const L = G.L;
  if (p.x < L.x0 + .6) { p.x = L.x0 + .6; p.vx = Math.max(0, p.vx); }
  if (p.x > L.x1 - .6) { p.x = L.x1 - .6; p.vx = Math.min(0, p.vx); }
  p.stT = p.gr && abs(p.vx) < .1 ? p.stT + DT : 0;
  const mid = p.y + .5;
  for (const h of L.thorns) if (p.x + .22 > h.x && p.x - .22 < h.x + h.w && p.y < h.y + .55 && p.y + 1 > h.y) { if (L.mode === 'snow') p.crash = 1; else hurt(G, sign(p.x - h.x - h.w / 2) || -p.face, true); }
  for (const b of L.bolts) { const u = boltU(b, G.wt); if (p.still <= 0 && u > .75 && u < .86 && abs(p.x - b.x) < .85 && p.y < b.y + b.h && p.y > b.y - 1.2) hurt(G, sign(p.x - b.x) || 1, false); }
  if (!p.swim && p.y < L.killAt(p.x)) { let wet = false; for (const w of L.waters) if (p.x > w.x && p.x < w.x + w.w) wet = true; if (!wet) kill(G, 'fall'); }
  if (p.swim) for (const w of L.waters) if (p.x > w.x && p.x < w.x + w.w && p.y < w.y - w.d) { p.y = w.y - w.d; p.vy = Math.max(0, p.vy); }
  for (const q of L.presses) { const o = pressOpen(q, G.wt), bot = q.y + q.h * o, dx = p.x - q.x; if (abs(dx) < 1.3 && p.y + (p.curl ? .8 : 1.25) > bot && p.y < bot + 2.6) { const u = pressU(q, G.wt); if (p.still <= 0 && u > .56 && u < .66 && abs(dx) < 1.05) hurt(G, sign(dx) || -p.face); const pushX = q.x + (sign(dx) || -p.face) * 1.31; if (!p.dead && L.mode === 'normal' || L.mode === 'chase') { if (p.vx * dx < 0) p.vx = 0; if (p.dash > 0) { p.dash = 0; } p.x = pushX; } else if (p.still <= 0 && L.mode === 'snow') p.crash = 1; else if (p.still <= 0) hurt(G, 0); } }
  if (p.crash) { p.crash = 0; kill(G, 'crash'); }
}
export function hurt(G, dir, pop) {
  const p = G.p; if (p.inv > 0 || p.dead) return; if (G.opt.solo) { p.dead = 1; return; } if (G.opt.god) return;
  p.hp--; p.inv = 1.6; p.hurt = .35; p.vx = dir * 7; p.vy = pop ? 12 : 9; p.gr = false; p.on = -1; p.hook = -1; p.rail = -1; p.chain = -1; p.ccd = .4; p.dash = 0; p.dive = 0; p.curl = false; p.roll = 0; p.lock = .22; p.pop = .3; G.shake = .4; G.ev.push(['hurt', p.x, p.y]);
  if (p.hp <= 0) kill(G, 'hurt');
}
export function kill(G, why) { const p = G.p; if (p.dead) return; p.dead = .001; p.hook = -1; p.rail = -1; p.chain = -1; p.still = 0; p.dash = 0; p.dive = 0; G.why = why; G.ev.push(['die', p.x, p.y, why]); }

function stepFly(G, I, p) {
  const L = G.L; p.fly = true; p.gr = false; for (const q of L.presses) { const o = pressOpen(q, G.wt), bot = q.y + q.h * o; if (abs(p.x - q.x) < 1.25 && p.y + .85 > bot && p.y < bot + 2.6 + 9) { p.y = Math.min(p.y, bot - .9); p.vy = Math.min(p.vy, 0); if (p.still <= 0) hurt(G, 0); } } const up = I.j || I.u, dn = I.d;
  p.vx = 8.4 + (I.r ? 2.4 : I.l ? -2.6 : 0); p.vy += ((up ? 7.4 : dn ? -9.5 : -4.6) - p.vy) * Math.min(1, 5.5 * DT);
  for (const w of L.winds) if (p.x > w.x && p.x < w.x + w.w && p.y > w.y - 1 && p.y < w.y + w.h) p.vy += 34 * DT;
  let nx = p.x + p.vx * DT, ny = p.y + p.vy * DT, hit = 0;
  near(L, nx - .5, nx + .5, q => { const T = topAt(q, clamp(nx, q.x0, q.x1)); if (ny < T && ny + .9 > q.bot) { if (p.y >= T - .4) { ny = T; p.vy = 5; } else if (p.y + .9 <= q.bot + .4) { ny = q.bot - .9; p.vy = -4; } else { hit = 1; nx = p.x + p.vx * DT; } } });
  p.x = nx; p.y = ny; if (hit) { if (p.inv <= 0) { hurt(G, 0); p.lock = 0; } }
  if (p.x > L.x1 - 1) p.x = L.x1 - 1;
  for (const h of L.thorns) if (abs(p.x - h.x - h.w / 2) < h.w / 2 + .2 && p.y < h.y + .6 && p.y + .8 > h.y) hurt(G, 0);
  if (p.y < L.killAt(p.x)) kill(G, 'fall'); if (p.y > 16) p.y = 16;
  if (L.end && p.x > L.end.x - 3) { }
}

export const BUD_LIFE = 7.5;
export function stepPlats(G) { const L = G.L, P = G.p; G.wtp = G.wt; if (P.still > 0) P.still = Math.max(DT, P.still - DT); else G.wt += DT; for (let i = 0; i < G.pl.length; i++) { const s = G.pl[i], q = L.plats[i]; if (q.k === 'cr') { if (s.st === 1) { s.t += DT; if (s.t > .55) { s.st = 2; s.t = 0; s.v = 0; G.ev.push(['crumble', q.x, q.y]); } } else if (s.st === 2) { s.t += DT; if (s.t > 2.6) { s.st = 0; s.t = 0; } } }
  else if (q.k === 'bd' && s.st) { s.t += DT; const u = clamp(s.t / .75, 0, 1), d = clamp((s.t - BUD_LIFE) / .6, 0, 1); s.dy = q.h * ease(u) * (1 - ease(d)); if (d >= 1) { s.st = 0; s.t = 0; s.dy = 0; } } } }
/* ------------------------------------------------------------------ whole step */
export function step(G, I) {
  const p = G.p, L = G.L; G.ev.length = 0; G.t += DT; G.jh = I.j; if (G.shake > 0) G.shake -= DT;
  stepPlats(G);
  if (G.state === 'win') { G.winT += DT; if (p.gr || G.winT > 1) { p.vx = 0; } p.px = p.x; p.py = p.y; if (!p.gr) { p.vy -= 40 * DT; moveY(G, p); } stepFoes(G); return; }
  if (p.dead) { p.px = p.x; p.py = p.y; p.dead += DT; if (p.dead > .95) respawn(G); stepFoes(G); return; }
  G.time += DT;
  stepPlayer(G, I);
  // pickups
  const cxp = p.x, cyp = p.y + .6, E = G.ents;
  for (const m of E.motes) if (!m.got && abs(m.x - cxp) < .85 && abs(m.y + .3 - cyp) < 1.05) { m.got = 1; G.motes++; G.ev.push(['mote', m.x, m.y]); if (G.motes % 100 === 0 && p.hp < p.maxhp) { p.hp++; G.ev.push(['heal', p.x, p.y]); } }
  E.stamps.forEach((m, i) => { if (!m.got && abs(m.x - cxp) < 1 && abs(m.y + .3 - cyp) < 1.2) { m.got = 1; G.stampsGot[i] = 1; G.ev.push(['stamp', m.x, m.y, i]); } });
  for (const m of E.hearts) if (!m.got && p.hp < p.maxhp && abs(m.x - cxp) < .9 && abs(m.y + .3 - cyp) < 1.1) { m.got = 1; p.hp++; G.ev.push(['heal', m.x, m.y]); }
  for (const l of E.lamps) { l.t += DT; if (!l.lit && abs(l.x - p.x) < 1.2 && abs(l.y - p.y) < 3.2 || !l.lit && L.mode !== 'normal' && p.x > l.x && p.x < l.x + 3) { l.lit = true; l.t = 0; G.check = { x: l.x, y: l.y }; if (p.hp < p.maxhp) p.hp++; G.ev.push(['lamp', l.x, l.y]); } }
  if (!(p.still > 0)) for (const c of E.ic) stepIcicle(G, c, p);
  const st = p.still > 0;
  if (G.chase && !st) stepChase(G);
  stepFoes(G); if (G.boss && (!st || (G.bf = (G.bf || 0) + 1) % 3 === 0)) stepBoss(G); stepShots(G);
  if (L.end && abs(p.x - L.end.x) < 1.4 && p.y < L.end.y + 5 && p.y > L.end.y - 2 && !p.dead) win(G);
  if (L.end && L.mode !== 'normal' && p.x > L.end.x - 1 && !p.dead) win(G);
}
export function win(G) { if (G.state !== 'play') return; G.state = 'win'; G.winT = 0; G.p.still = 0; G.p.chain = -1; G.p.dash = 0; G.p.hook = -1; G.p.curl = false; G.p.inv = 9; G.ev.push(['win', G.p.x, G.p.y]); }
function respawn(G) {
  const old = G.p, c = G.check; G.falls++; const p = G.p = mkPlayer(c.x, c.y); p.maxhp = old.maxhp; p.hp = old.maxhp; p.inv = 1.2; p.px = p.x; p.py = p.y;
  if (G.L.mode === 'fly') { p.y += 5; p.inv = 2; }
  G.pl.forEach(s => { s.st = 0; s.dy = 0; }); G.shots = []; for (const i of G.ents.ic) { i.st = 0; i.y = i.y0; i.vy = 0; }
  G.foes = G.L.foes.map(f => mkFoe(f)); if (G.L.boss) G.boss = mkBoss(G.L.boss, G.L); if (G.chase) G.chase = { x: c.x - 15, on: 0 };
  G.ev.push(['respawn', p.x, p.y]);
}
function stepIcicle(G, c, p) {
  c.t += DT; if (c.st === 0) { if (abs(p.x - c.x) < 2.1 && p.y < c.y && p.y > c.y - 12) { c.st = 1; c.t = 0; G.ev.push(['crack', c.x, c.y]); } }
  else if (c.st === 1) { if (c.t > .42) { c.st = 2; c.vy = 0; } }
  else if (c.st === 2) { c.vy -= 34 * DT; c.y += c.vy * DT; if (ov(p.x, p.y, .3, 1, c.x, c.y - 1.1, .25, 1.1)) hurt(G, sign(p.x - c.x) || 1); const g = groundAt(G.L, c.x, c.y0); if (g !== null && c.y - 1.1 < g || c.y < c.y0 - 25) { c.st = 3; c.t = 0; G.ev.push(['shatter', c.x, c.y - 1]); } }
  else if (c.t > 3.5) { c.st = 0; c.y = c.y0; c.t = 0; }
}
function stepChase(G) {
  const c = G.chase, p = G.p; if (!c.on) { if (p.x > G.check.x + 1.5) { c.on = 1; G.ev.push(['roar', c.x, p.y]); } return; }
  c.on += DT; const gap = p.x - c.x; c.x += DT * (gap > 22 ? 11 : gap > 13 ? 7.6 : 6.3); if (gap < .8) kill(G, 'dark');
}

/* ------------------------------------------------------------------ foes */
function stepFoes(G) {
  const p = G.p, L = G.L, t = G.wt, still = p.still > 0;
  for (const f of G.foes) {
    if (f.dead) { f.dead += DT; f.x += f.kx * DT; f.ky -= 34 * DT; f.y += f.ky * DT; continue; }
    if (abs(f.x - p.x) > 26) continue; f.t += DT; f.ox = f.x; if (f.hit > 0) f.hit -= DT;
    if (!still) switch (f.k) {
      case 'wk': case 'sp': case 'tb': {
        const v = FOE[f.k].v * (f.st === 1 ? 0 : 1); if (f.st === 1) { f.sT -= DT; if (f.sT <= 0) f.st = 0; }
        const nx = f.x + f.dir * v * DT, g = groundAt(L, nx + f.dir * .3, f.y + .6); let turn = g === null || abs(g - f.y) > .55; if (f.a && abs(nx - f.x0) > f.a) turn = sign(nx - f.x0) === f.dir;
        for (const q of L.pieces) if (nx > q.x0 - .4 && nx < q.x1 + .4 && q.bot < f.y + .6 && topAt(q, nx) > f.y + .7) turn = true;
        for (const q of L.safe) if (abs(nx - q.x) < 2.7 && abs(f.y - q.y) < 3 && sign(q.x - nx) === f.dir) turn = true;
        if (turn) f.dir *= -1; else { f.x = nx; const gg = groundAt(L, nx, f.y + .6); if (gg !== null) f.y = gg; } break;
      }
      case 'wx': case 'ws': if (f.vy) { f.vy -= 34 * DT; f.y += f.vy * DT; f.x += f.dir * 3 * DT; const g = groundAt(L, f.x, f.y + .7); if (f.vy < 0 && g !== null && f.y <= g) { f.y = g; f.vy = 0; } if (f.y < f.y0 - 12) f.dead = 2; } else walkFoe(G, f, FOE[f.k].v); break;
      case 'fi': { // Flatiron: trundles along, then charges when you are in front of it
        f.sT = (f.sT || 0) - DT; if (f.st === 0) { walkFoe(G, f, 1.3); if (f.sT < 0 && abs(p.x - f.x) < 7.5 && abs(p.y - f.y) < 1.3) { f.st = 2; f.sT = .55; f.dir = sign(p.x - f.x) || 1; G.ev.push(['iron', f.x, f.y]); } }
        else if (f.st === 2) { if (f.sT < 0) { f.st = 3; f.sT = 1.05; } } else if (f.st === 3) { if (walkFoe(G, f, 9.5) || f.sT < 0) { f.st = 0; f.sT = 1.5; } } break; }
      case 'bb': { // Bobbin: drops on its own thread
        f.sT = (f.sT || 0) - DT; const lo = Math.max((groundAt(L, f.x, f.y0) ?? f.y0 - 6) + .35, f.y0 - 9); if (f.st === 0) { f.y = f.y0 + Math.sin(t * 2 + f.x0) * .15; if (f.sT < 0 && abs(p.x - f.x) < 2.7 && p.y < f.y) { f.st = 1; f.vy = 0; f.sT = .22; G.ev.push(['drop', f.x, f.y]); } } else if (f.st === 1) { if (f.sT < 0) { f.vy -= 40 * DT; f.y += f.vy * DT; if (f.y <= lo) { f.y = lo; f.st = 2; f.sT = .9; } } } else if (f.st === 2) { f.y = lo + Math.abs(Math.sin(f.sT * 9)) * .16 * Math.max(0, f.sT); if (f.sT < 0) f.st = 3; } else { f.y += 2.8 * DT; if (f.y >= f.y0) { f.st = 0; f.sT = .7; } } break; }
      case 'nb': { // Nib: hovers, aims, then dives and sticks in the ground
        f.sT = (f.sT || 0) - DT; if (f.st === 0) { f.x = f.x0 + Math.sin(t * 1.1 + f.x0) * 1.1; f.y = f.y0 + Math.sin(t * 2.3 + f.x0) * .3; f.dir = sign(p.x - f.x) || 1; if (f.sT < 0 && abs(p.x - f.x) < 6.5 && p.y < f.y - 1 && f.y - p.y < 9) { f.st = 1; f.sT = .5; G.ev.push(['aim', f.x, f.y]); } }
        else if (f.st === 1) { f.dir = sign(p.x - f.x) || 1; if (f.sT < 0) { const dx = p.x - f.x, dy = Math.min(-1.5, p.y + .3 - f.y), d = Math.hypot(dx, dy); f.vx = dx / d * 12.5; f.vy = dy / d * 12.5; f.st = 2; f.sT = 1.3; G.ev.push(['dive', f.x, f.y]); } }
        else if (f.st === 2) { f.x += f.vx * DT; f.y += f.vy * DT; const g = groundAt(L, f.x, f.y + 1); if (g !== null && f.y < g + .1) { f.y = g + .1; f.st = 3; f.sT = 1.3; G.ev.push(['stick', f.x, f.y]); } else if (f.sT < 0) { f.st = 4; } } else if (f.st === 3) { if (f.sT < 0) f.st = 4; }
        else { const dx = f.x0 - f.x, dy = f.y0 - f.y, d = Math.hypot(dx, dy); if (d < .3) { f.st = 0; f.sT = 1; } else { f.x += dx / d * 5 * DT; f.y += dy / d * 5 * DT; } } break; }
      case 'bt': { // Bellows Toad: breathes in, then blows you back
        f.sT = (f.sT ?? 1) - DT; if (f.st !== 2) f.dir = sign(p.x - f.x) || 1; if (f.st === 0) { if (f.sT < 0 && abs(p.x - f.x) < 7.5 && abs(p.y - f.y) < 3) { f.st = 1; f.sT = .65; G.ev.push(['inhale', f.x, f.y]); } } else if (f.st === 1) { if (f.sT < 0) { f.st = 2; f.sT = 1.15; G.ev.push(['blow', f.x, f.y]); } } else { const dx = (p.x - f.x) * f.dir; if (dx > 0 && dx < 7.5 && p.y < f.y + 2.4 && p.y > f.y - 1 && !p.curl && !p.dead) { if (p.vx * f.dir < 6.5) p.vx += f.dir * (p.gr ? 76 : 26) * DT; } if (f.sT < 0) { f.st = 0; f.sT = 1.9; } } break; }
      case 'cc': f.st = (t + f.x0) % 3.3 < 1.7 ? 1 : 0; walkFoe(G, f, f.st ? 1.2 : 3); break; // Clockwork Crab: claws up means do not land on it
      case 'ge': { // Gulper: waits in the dark behind its little light, then lunges
        f.sT = (f.sT || 0) - DT; let wy = 1e9; for (const w of L.waters) if (f.x0 > w.x && f.x0 < w.x + w.w) wy = waterY(w, t) - 1; const dx = p.x - f.x, dy = p.y - f.y, d = Math.hypot(dx, dy) || 1; if (f.st === 0) { f.y = f.y0 + Math.sin(t * 1.2 + f.x0) * .2; f.dir = sign(dx) || 1; if (f.sT < 0 && p.swim && d < 5.2) { f.st = 1; f.sT = .4; G.ev.push(['aim', f.x, f.y]); } } else if (f.st === 1) { if (f.sT < 0) { f.vx = dx / d * 10.5; f.vy = dy / d * 10.5; f.dir = sign(dx) || 1; f.st = 2; f.sT = .5; G.ev.push(['lunge', f.x, f.y]); } } else if (f.st === 2) { f.x += f.vx * DT; f.y = Math.min(wy, f.y + f.vy * DT); if (f.sT < 0) f.st = 3; } else { const hx = f.x0 - f.x, hy = f.y0 - f.y, h = Math.hypot(hx, hy); if (h < .2) { f.st = 0; f.sT = 1.1; } else { f.x += hx / h * 2.6 * DT; f.y += hy / h * 2.6 * DT; f.dir = sign(hx) || 1; } } break; }
      case 'ow': { // Hoarowl: a silent swoop, once you have walked underneath
        f.sT = (f.sT || 0) - DT; if (f.st === 0) { f.dir = sign(p.x - f.x) || 1; if (f.sT < 0 && abs(p.x - f.x) < 5.5 && p.y < f.y - 1.5 && f.y - p.y < 11) { f.st = 1; f.sT = .45; G.ev.push(['hoot', f.x, f.y]); } } else if (f.st === 1) { if (f.sT < 0) { f.st = 2; f.u = 0; f.sx = f.x; f.ex = f.x + clamp((p.x - f.x) * 2 + p.vx * .5, -10, 10); if (abs(f.ex - f.sx) < 4) f.ex = f.sx + f.dir * 4; f.dy2 = f.y0 - Math.max(p.y + .25, (groundAt(L, p.x, f.y0) ?? p.y) + .25); } } else { f.u += DT / 1.55; const u = Math.min(1, f.u); f.x = f.sx + (f.ex - f.sx) * u; f.y = f.y0 - Math.sin(u * Math.PI) * f.dy2; f.dir = sign(f.ex - f.sx) || 1; if (u >= 1) { f.st = 0; f.sT = 1.6; f.y = f.y0; if (abs(f.x - f.home) > 9 || f.home === undefined) f.home = f.home ?? f.x0; } } break; }
      case 'gd': { // Geode: safe to hit while it is standing, all crystal while it rolls
        f.sT = (f.sT ?? 1.4) - DT; if (f.st === 0) { f.dir = sign(p.x - f.x) || 1; if (f.sT < 0 && abs(p.x - f.x) < 10) { f.st = 1; f.sT = .4; G.ev.push(['curlup', f.x, f.y]); } } else if (f.st === 1) { if (f.sT < 0) { f.st = 2; f.sT = 1.7; } } else { walkFoe(G, f, 6); if (f.sT < 0) { f.st = 0; f.sT = 1.7; } } break; }
      case 'hw': { // Shade: drifts after you, but cannot stand a lit lamp
        let lit = false; for (const l of G.ents.lamps) if (l.lit && Math.hypot(l.x - f.x, l.y + 1 - f.y) < 7) lit = true; for (const q of L.safe) if (abs(q.x - f.x) < 3.2 && abs(q.y - f.y) < 4) lit = true; const dx = p.x - f.x, dy = p.y + .3 - f.y, d = Math.hypot(dx, dy) || 1; f.st = !lit && d < 9.5 ? 1 : 0; const hx = f.x0 - f.x, hy = f.y0 - f.y, h = Math.hypot(hx, hy) || 1, sp2 = f.st ? 2.5 : lit ? 5 : 1.5, ux = f.st ? dx / d : h > .3 ? hx / h : 0, uy = f.st ? dy / d : h > .3 ? hy / h : 0; f.vx += (ux * sp2 - f.vx) * 2.4 * DT; f.vy += (uy * sp2 - f.vy) * 2.4 * DT; f.x += f.vx * DT; f.y += (f.vy + Math.cos(t * 2 + f.x0) * .35) * DT; f.dir = sign(dx) || 1; break; }
      case 'bl': { if (f.st === 0) { f.sT = (f.sT ?? 1) - DT; if (f.sT <= 0) { f.st = 1; f.vy = 11; f.dir = abs(p.x - f.x) < 9 ? sign(p.x - f.x) || 1 : -f.dir; } } else { f.vy -= 30 * DT; const nx = f.x + f.dir * 3 * DT, g = groundAt(L, nx, f.y + .8); let wall = false; for (const q of L.pieces) if (nx > q.x0 - .4 && nx < q.x1 + .4 && q.bot < f.y + .6 && topAt(q, nx) > f.y + .7) wall = true; for (const q of L.safe) if (abs(nx - q.x) < 2.7 && abs(f.y - q.y) < 4) wall = true; if (g !== null && !wall && abs(nx - f.x0) < 6) f.x = nx; f.y += f.vy * DT; const gg = groundAt(L, f.x, f.y + .9); if (f.vy < 0 && gg !== null && f.y <= gg) { f.y = gg; f.st = 0; f.sT = .7; G.ev.push(['blot', f.x, f.y]); } } break; }
      case 'mo': f.x = f.x0 + Math.sin(t * .9 + f.x0) * (f.a || 2.2); f.y = f.y0 + Math.sin(t * 1.8 + f.x0) * .5; f.dir = Math.cos(t * .9 + f.x0) > 0 ? 1 : -1; break;
      case 'mv': f.y = f.y0 + Math.sin(t * 1.3 + f.x0) * (f.a || 2.4); f.x = f.x0 + Math.sin(t * .7) * .3; f.dir = sign(p.x - f.x) || 1; break;
      case 'ink': f.dir = sign(p.x - f.x) || 1; if (abs(p.x - f.x) < 13 && !L.safe.some(q => abs(q.x - p.x) < 2.6 && abs(q.y - p.y) < 3)) { f.sT = (f.sT ?? 1.2) - DT; if (f.sT < 0) { f.sT = 2.3; const d = clamp(p.x - f.x, -10, 10); G.shots.push({ k: 'ink', x: f.x, y: f.y + 1.2, vx: d / 1.05, vy: 10, g: 20, r: .3, t: 0 }); G.ev.push(['spit', f.x, f.y]); } } break;
      case 'pop': { // Popper: a lid in the ground that springs up when you come close
        f.sT = (f.sT || 0) - DT; if (f.st === 0) { f.h = .8; if (f.sT < 0 && abs(p.x - f.x) < 2.4 && abs(p.y - f.y) < 4) { f.st = 1; f.sT = .42; G.ev.push(['aim', f.x, f.y]); } } else if (f.st === 1) { if (f.sT < 0) { f.st = 2; f.sT = .9; G.ev.push(['boing', f.x, f.y]); } } else if (f.st === 2) { f.h = Math.min(3.1, f.h + 22 * DT); if (f.sT < 0) f.st = 3; } else { f.h = Math.max(.8, f.h - 5 * DT); if (f.h <= .8) { f.st = 0; f.sT = .9; } } f.dir = sign(p.x - f.x) || 1; break; }
      case 'dart': { // Dart: lines itself up with you, then goes
        f.sT = (f.sT ?? .8) - DT; if (f.st === 0) { f.dir = sign(p.x - f.x) || 1; f.y += clamp(p.y + .35 - f.y, -1, 1) * 1.6 * DT; f.y = clamp(f.y, f.y0 - 2.4, f.y0 + 2.4); f.x += (f.x0 - f.x) * 1.2 * DT; if (f.sT < 0 && abs(p.x - f.x) < 9 && abs(p.y + .35 - f.y) < 1.2 && !L.safe.some(q => abs(q.x - p.x) < 2.6 && abs(q.y - p.y) < 3)) { f.st = 1; f.sT = .5; G.ev.push(['aim', f.x, f.y]); } } else if (f.st === 1) { f.x -= f.dir * .9 * DT; if (f.sT < 0) { f.st = 2; f.sT = .8; G.ev.push(['dive', f.x, f.y]); } } else { let wall = false; for (const q of L.pieces) if (f.x + f.dir * .6 > q.x0 && f.x + f.dir * .6 < q.x1 && q.bot < f.y + .5 && topAt(q, f.x + f.dir * .6) > f.y + .1) wall = true; if (!wall) f.x += f.dir * 13 * DT; if (f.sT < 0 || wall) { f.st = 0; f.sT = 1.6; } } break; }
      case 'nf': f.x += f.dir * (f.b || 2.6) * DT; if (abs(f.x - f.x0) > (f.a || 4)) f.dir = -sign(f.x - f.x0); f.y = f.y0 + Math.sin(t * 2 + f.x0) * .25; break;
      case 'ur': f.y = f.y0 + (f.a ? Math.sin(t * 1.1 + f.x0) * f.a : 0); break;
      case 'jl': f.y = f.y0 + Math.sin(t * .9 + f.x0) * (f.a || 2); f.x = f.x0 + Math.sin(t * .4 + f.x0) * .6; break;
    }
    if (p.dead || G.state === 'win' || f.dead) continue;
    if (p.thud > .1 && GROUND.includes(f.k) && abs(f.x - p.x) < 2 && abs(f.y - p.y) < .8 && !(f.k === 'gd' && f.st === 2)) { foeDie(G, f, 1); continue; }
    if (still && ov(p.x, p.y, .34, p.curl ? .8 : 1.2, f.x, f.y, f.w, f.h)) { // stopped foes cannot hurt you, and anything can be bounced on
      if (p.curl || p.dash > 0) { foeDie(G, f, 1); p.dashed = 0; } else if (p.y > f.y + f.h * .45 && p.vy < 1 && !p.swim) { foeDie(G, f, 0); p.vy = G.jh ? 16 : 11.5; p.pop = .4; p.held = true; p.jumped = true; p.gr = false; p.dashed = 0; p.y = Math.max(p.y, f.y + f.h * .8); } continue; }
    if (ov(p.x, p.y, .34, p.curl ? .8 : 1.2, f.x, f.y, f.w, f.h)) {
      const from = p.y > f.y + f.h * .45 && p.vy < 1 && !p.swim, roll = p.curl && !p.gr0;
      const hard = f.k === 'gd' && f.st === 2 || f.k === 'fi' && f.st === 3, stompable = !(f.k === 'sp' || f.k === 'ur' || f.k === 'jl' || f.k === 'hw' || f.k === 'cc' && f.st === 1 || f.k === 'gd' && f.st === 2 || f.k === 'dart' && f.st === 2 || f.k === 'pop' && f.st === 2 && f.sT > .55), rollable = !(f.k === 'tb' || f.k === 'ur' || f.k === 'jl' || f.k === 'ink' || hard);
      if (f.hit > 0) continue;
      if (p.dive && f.k !== 'ur' && f.k !== 'jl') { foeDie(G, f, 0); p.dive = 0; p.vy = G.jh ? 15 : 11; p.pop = .4; p.held = true; p.dj = 0; p.jumped = true; continue; }
      if (L.mode === 'snow') { foeDie(G, f, 1); p.vx += .3; continue; }
      if (from && stompable && p.inv < 1.5) { if (f.k === 'tb') { foeDie(G, f, 0); } else foeDie(G, f, 0); p.vy = G.jh ? 16 : 11.5; p.pop = .4; p.held = true; p.y = Math.max(p.y, f.y + f.h * .8); p.rolled = false; p.dashed = 0; p.dj = 0; p.jumped = true; p.gr = false; }
      else if (p.curl && rollable) { foeDie(G, f, 1); p.dashed = 0; if (p.roll < .2) p.roll = .25; if (abs(p.vx) < 14) p.vx += p.face * .8; }
      else if (p.curl && (f.k === 'tb' || hard)) { p.vx = -p.face * 9; p.vy = 7; p.gr = false; p.curl = false; p.roll = 0; p.dash = 0; p.lock = .15; p.inv = Math.max(p.inv, .35); f.dir = p.face; G.ev.push(['clang', f.x, f.y]); f.st = f.k === 'tb' ? 1 : 0; f.sT = .8; }
      else hurt(G, sign(p.x - f.x) || 1);
    }
  }
}
// walk along the ground, turning at ledges, walls and lamp posts; true if it had to turn
function walkFoe(G, f, v) {
  const L = G.L, nx = f.x + f.dir * v * DT, g = groundAt(L, nx + f.dir * .3, f.y + .6); let turn = g === null || abs(g - f.y) > .55;
  for (const q of L.pieces) if (nx > q.x0 - .45 && nx < q.x1 + .45 && q.bot < f.y + .6 && topAt(q, nx) > f.y + .7) turn = true; for (const h of L.thorns) if (nx > h.x - .5 && nx < h.x + h.w + .5 && abs(f.y - h.y) < 1) turn = true;
  for (const q of L.safe) if (abs(nx - q.x) < 2.7 && abs(f.y - q.y) < 3 && sign(q.x - nx) === f.dir) turn = true;
  if (turn) f.dir *= -1; else { f.x = nx; const gg = groundAt(L, nx, f.y + .6); if (gg !== null) f.y = gg; } return turn;
}
function foeDie(G, f, how) {
  if (f.k === 'wx' && !how) { G.spawn = G.spawn || []; for (const d of [-1, 1]) { const q = mkFoe({ k: 'ws', x: f.x + d * .25, y: f.y + .1, a: 0, b: 0 }); q.dir = d; q.vy = 7; q.hit = .55; G.spawn.push(q); } G.ev.push(['split', f.x, f.y]); } f.dead = .001; f.kx = how ? G.p.vx * .7 + sign(G.p.vx) * 3 : G.p.vx * .15; f.ky = how ? 11 : -2; f.how = how; G.ev.push([how ? 'bowl' : 'stomp', f.x, f.y, f.k]); G.kills = (G.kills || 0) + 1; }

function stepShots(G) {
  if (G.spawn) { G.foes.push(...G.spawn); G.spawn = null; }
  const p = G.p, L = G.L; if (p.still > 0) { for (const s of G.shots) { s.px = s.x; s.py = s.y; if (p.curl && ov(p.x, p.y, .3, .8, s.x, s.y - s.r * .8, s.r, s.r * 1.6)) { s.gone = 1; G.ev.push(['puff', s.x, s.y]); } } G.shots = G.shots.filter(s => !s.gone); return; }
  for (const s of G.shots) {
    s.t += DT; s.px = s.x; s.py = s.y; s.vy -= (s.g || 0) * DT; s.x += s.vx * DT; s.y += s.vy * DT;
    if (s.k === 'wave' || s.k === 'gear') { const g = groundAt(L, s.x, s.y + 1.2); if (g === null || g > s.y + .8) s.gone = 1; else s.y = s.k === 'gear' ? g : g; }
    else if (s.g || s.k === 'dust' || s.k === 'feather') { const g = groundAt(L, s.x, s.y + 1); if (g !== null && s.y < g + .1) { s.gone = 1; G.ev.push([s.k === 'ink' ? 'blot' : s.k === 'bottle' ? 'shatter' : 'puff', s.x, g]); if (s.bn) { s.bn = 0; s.gone = 0; s.y = g + .12; s.vy = 7.5; } } }
    if (s.t > (s.life || 6)) s.gone = 1;
    if (!s.gone && !p.dead && G.state === 'play' && ov(p.x, p.y, .28, p.curl ? .75 : 1.15, s.x, s.y - (s.k === 'wave' ? 0 : s.r * .8), s.r * .8, s.r * 1.6)) { if (p.curl && s.k !== 'gear' && s.k !== 'wave') { s.gone = 1; G.ev.push(['puff', s.x, s.y]); } else hurt(G, sign(s.vx) || 1); }
  }
  G.shots = G.shots.filter(s => !s.gone);
}

/* ------------------------------------------------------------------ bosses */
const BOSS = {
  dampwick: { hp: 4, w: 1.5, h: 3 }, regulator: { hp: 4, w: 1.6, h: 2.6 }, brinebell: { hp: 5, w: 1.6, h: 2.2 },
  hoarbeetle: { hp: 5, w: 1.6, h: 2 }, inkmother: { hp: 4, w: 1.8, h: 2.6 }, hush: { hp: 6, w: 1.5, h: 2.4 },
  bull: { hp: 4, w: 1.9, h: 2.6 }, auction: { hp: 4, w: 1.5, h: 2.6 }, pitcher: { hp: 4, w: 1.2, h: 1.8 }, sirocco: { hp: 5, w: 1.3, h: 2.6 }, bottler: { hp: 5, w: 2, h: 3.4 }, siphon: { hp: 7, w: 1.4, h: 2.6 },
  stag: { hp: 4, w: 1.9, h: 2.1 }, tallow: { hp: 4, w: .95, h: 3.2 }, wasp: { hp: 5, w: 1.1, h: 1.7 }, pike: { hp: 5, w: 1.9, h: 1.5 }, spring: { hp: 5, w: .95, h: 1.5 }, cuckoo: { hp: 7, w: 1.4, h: 2.6 }
};
function mkBoss(k, L) { const d = BOSS[k], mid = L.def.arena[0] + L.def.arena[1] / 2; return { k, hp: d.hp, max: d.hp, w: d.w, h: d.h, x: mid + 5, y: L.def.arena[2] + (k === 'hush' || k === 'regulator' || k === 'siphon' || k === 'cuckoo' ? 7 : k === 'wasp' ? 5.5 : k === 'pike' || k === 'spring' ? -6 : k === 'brinebell' ? 3 : 0), fy: L.def.arena[2], l: L.def.arena[0], r: L.def.arena[0] + L.def.arena[1], mid, vx: 0, vy: 0, st: 'wait', t: 0, n: 0, face: -1, vul: 0, inv: 0, dead: 0, lit: [0, 0], ang: 0, chg: 0 }; }
function to(b, s) { b.st = s; b.t = 0; }
function stepBoss(G) {
  const b = G.boss, p = G.p, f = 1 + (1 - b.hp / b.max) * .55; b.t += DT; b.px = b.x; b.py = b.y; if (b.inv > 0) b.inv -= DT;
  if (b.dead) { b.dead += DT; if (b.dead < 2.2 && ((b.dead * 10) | 0) !== (((b.dead - DT) * 10) | 0)) G.ev.push(['burst', b.x + (Math.sin(b.dead * 77)) * 1.6, b.y + 1 + Math.cos(b.dead * 51) * 1.4]); if (b.dead > 2.6) win(G); return; }
  if (p.dead) return;
  if (b.st === 'wait') { if (p.x > b.l + 3 || b.t > 4) { to(b, 'intro'); G.ev.push(['bossin', b.x, b.y]); } return; }
  if (b.st === 'intro') { if (b.t > 1.4) to(b, 'a'); return; }
  const sh = o => G.shots.push({ t: 0, r: .4, ...o });
  b.touch = true;
  if (b.k === 'dampwick') {
    if (b.st === 'a') { b.vul = 0; b.face = sign(p.x - b.x) || 1; if (b.t > .75 / f) { b.vy = 15.5; b.vx = clamp((p.x - b.x) / 1.05, -9, 9) * Math.min(1.15, f); to(b, 'jump'); G.ev.push(['hop', b.x, b.y]); } }
    else if (b.st === 'jump') { b.vy -= 30 * DT; b.x = clamp(b.x + b.vx * DT, b.l + 1.8, b.r - 1.8); b.y += b.vy * DT; if (b.y <= b.fy) { b.y = b.fy; b.n++; G.shake = .4; G.ev.push(['slam', b.x, b.y]); sh({ k: 'wave', x: b.x + 1, y: b.fy, vx: 7 * f, vy: 0, r: .55, life: 2.4 }); sh({ k: 'wave', x: b.x - 1, y: b.fy, vx: -7 * f, vy: 0, r: .55, life: 2.4 }); if (b.n >= 3) { b.n = 0; to(b, 'dizzy'); G.ev.push(['dizzy', b.x, b.y]); } else to(b, 'a'); } }
    else if (b.st === 'dizzy') { b.vul = 1; if (b.t > 3) to(b, 'a'); }
  } else if (b.k === 'regulator') {
    if (b.st === 'a') { b.vul = 0; b.ang += DT * 1.5 * f; const R = (b.r - b.l) / 2 - 3; b.x = b.mid + Math.sin(b.ang) * R; b.y = b.fy + 6.2 - Math.cos(b.ang * 2) * .9; b.n += DT; if (b.n > 2.3 / f) { b.n = 0; sh({ k: 'gear', x: b.x, y: b.fy + 3, vx: 0, vy: 0, r: .55, fall: 1 }); const s = G.shots[G.shots.length - 1]; s.k = 'dropgear'; s.g = 26; s.dir = sign(p.x - b.x) || 1; } if (b.t > 5.2 && abs(p.x - b.x) < 1.5) to(b, 'aim'); }
    else if (b.st === 'aim') { b.y += DT * 1.5; if (b.t > .5) { to(b, 'drop'); b.vy = 0; } }
    else if (b.st === 'drop') { b.vy -= 60 * DT; b.y += b.vy * DT; if (b.y <= b.fy) { b.y = b.fy; G.shake = .5; G.ev.push(['slam', b.x, b.y]); for (const d of [-1, 1]) sh({ k: 'wave', x: b.x + d, y: b.fy, vx: 8 * d, vy: 0, r: .5, life: 2 }); to(b, 'stuck'); } }
    else if (b.st === 'stuck') { b.vul = 1; if (b.t > 2.7) to(b, 'rise'); }
    else if (b.st === 'rise') { b.vul = 0; b.y += 6 * DT; if (b.y > b.fy + 5.3) { b.ang = Math.asin(clamp((b.x - b.mid) / ((b.r - b.l) / 2 - 3), -1, 1)); to(b, 'a'); } }
  } else if (b.k === 'brinebell') {
    b.chg = b.st === 'zap' ? 1 : b.st === 'a' ? clamp((b.t - 2.4) * 1.2, 0, .8) : 0; b.vul = b.st !== 'zap';
    const ty = b.fy + 2.6 + Math.sin(G.t * 1.2) * 1.6; b.y += (ty - b.y) * 2 * DT;
    if (b.st === 'a') { b.x += clamp(p.x - b.x, -1, 1) * 2.1 * f * DT; if (b.t > 3.2) { to(b, 'zap'); G.ev.push(['zap', b.x, b.y]); const n = 6 + (b.max - b.hp); for (let i = 0; i < n; i++) { const a = i / n * TAU; sh({ k: 'spark', x: b.x, y: b.y + 1, vx: Math.cos(a) * 5, vy: Math.sin(a) * 5, r: .3, life: 2.6 }); } } }
    else if (b.t > 1.8) to(b, 'a');
  } else if (b.k === 'hoarbeetle') {
    if (b.st === 'a') { b.vul = 0; b.face = sign(p.x - b.x) || 1; if (b.t > .8 / f) { to(b, 'rollin'); G.ev.push(['roll', b.x, b.y]); b.vx = 0; } }
    else if (b.st === 'rollin') { b.vx += b.face * 17 * f * DT; b.vx = clamp(b.vx, -13, 13); b.x += b.vx * DT; if (b.x < b.l + 1.7 || b.x > b.r - 1.7) { b.x = clamp(b.x, b.l + 1.7, b.r - 1.7); G.shake = .6; G.ev.push(['slam', b.x, b.y]); const n = 3 + (b.max - b.hp); for (let i = 0; i < n; i++) sh({ k: 'ice', x: b.l + 2 + (b.r - b.l - 4) * ((i + .5) / n + Math.sin(G.t * 9 + i) * .05), y: b.fy + 10 + (i * 1.7 % 3), vx: 0, vy: 0, g: 16, r: .35 }); b.n++; if (b.n >= 2) { b.n = 0; to(b, 'dizzy'); G.ev.push(['dizzy', b.x, b.y]); } else to(b, 'a'); } }
    else if (b.st === 'dizzy') { b.vul = 2; if (b.t > 2.8) to(b, 'a'); }
  } else if (b.k === 'inkmother') {
    b.x += (b.mid - b.x) * 2 * DT; b.face = sign(p.x - b.x) || 1; const lx = [b.l + 2.5, b.r - 2.5];
    if (b.st === 'a') { b.vul = 0; b.w = 1.9; b.h = 3; b.n += DT; if (b.n > 1.7 / f) { b.n = 0; const k = b.max - b.hp; for (let i = 0; i < 2 + (k > 1 ? 1 : 0); i++) sh({ k: 'ink', x: b.x, y: b.y + 2.6, vx: clamp((p.x - b.x) / 1.1 + (i - .5) * 3, -11, 11), vy: 11 + i, g: 20, r: .36 }); G.ev.push(['spit', b.x, b.y]); }
      for (let i = 0; i < 2; i++) { if (!b.lit[i] && abs(p.x - lx[i]) < 1.1 && p.y < b.fy + 2.5) { b.lit[i] = 9.5; G.ev.push(['lamp', lx[i], b.fy]); } if (b.lit[i] > 0) { b.lit[i] = Math.max(0, b.lit[i] - DT); } }
      if (b.lit[0] > 0 && b.lit[1] > 0) { to(b, 'dizzy'); G.ev.push(['dizzy', b.x, b.y]); } }
    else if (b.st === 'dizzy') { b.vul = 2; b.w = 1.1; b.h = 1.5; if (b.t > 4.2) { b.lit = [0, 0]; to(b, 'a'); b.n = 0; } }
  } else if (b.k === 'hush') {
    const ph = b.max - b.hp;
    if (b.st === 'a') { b.vul = 0; if (b.n === 0) b.n = 1; b.x += ((b.face < 0 ? b.r - 3 : b.l + 3) - b.x) * 2.5 * DT; b.y += (b.fy + 6.5 + Math.sin(G.t * 3) * .4 - b.y) * 3 * DT; if (b.t > 1.3 / f) { b.sw = b.sw || 0; to(b, ['swoop', ph > 1 && b.sw % 8 > 3 ? 'gust' : 'dust', 'swoop', 'perch'][b.sw % 4]); b.sw++; b.cx = b.x; if (b.st === 'gust') G.ev.push(['gust', b.x, b.y]); else if (b.st === 'swoop') G.ev.push(['swoop', b.x, b.y]); } }
    else if (b.st === 'swoop') { const T = 1.65 / f, u = Math.min(1, b.t / T), x1 = b.face < 0 ? b.l + 3 : b.r - 3; b.x = b.cx + (x1 - b.cx) * ease(u); b.y = b.fy + 6.5 - Math.sin(u * Math.PI) * 6.1; if (u >= 1) { b.face *= -1; to(b, 'a'); } }
    else if (b.st === 'dust') { b.x += (b.mid + Math.sin(G.t * 1.4) * 6 - b.x) * 2 * DT; b.y += (b.fy + 6.2 - b.y) * 3 * DT; b.dn = (b.dn || 0) + DT; if (b.dn > .34 / f) { b.dn = 0; sh({ k: 'dust', x: b.x + Math.sin(G.t * 13) * 2.4, y: b.y, vx: Math.sin(G.t * 7) * 2.2, vy: -1, g: 6, r: .32 }); } if (b.t > 3) to(b, 'a'); }
    else if (b.st === 'gust') { G.wind = -b.face * 0; const d = b.face < 0 ? -1 : 1; b.y += (b.fy + 3.4 - b.y) * 3 * DT; G.p.x = clamp(p.x + d * 3.4 * DT, b.l + .6, b.r - .6); b.dn = (b.dn || 0) + DT; if (b.dn > .55) { b.dn = 0; b.gi = (b.gi || 0) + 1; sh({ k: 'feather', x: b.x, y: b.fy + (b.gi % 2 ? .5 : 2.1), vx: d * 9.5, vy: 0, r: .34, life: 3 }); } if (b.t > 3.4) to(b, 'a'); }
    else if (b.st === 'perch') { b.x += (b.mid - b.x) * 3 * DT; b.y += (b.fy + .0 - b.y) * 3 * DT; b.vul = b.t > .8 ? 2 : 0; b.touch = b.t > .5; if (b.t > 3.6 / Math.sqrt(f)) { to(b, 'a'); b.face = p.x > b.mid ? -1 : 1; } }
  }
  else if (b.k === 'bull') { // charges wall to wall; dive on his back, or drop on him when he is dazed
    b.vul = b.mad ? 0 : 3; if (b.st === 'a') { b.face = b.mad ? sign(b.mid - b.x) || 1 : sign(p.x - b.x) || 1; if (b.t > 1 / f) { to(b, 'charge'); b.vx = 0; G.ev.push(['roar', b.x, b.y]); } }
    else if (b.st === 'charge') { b.vx = clamp(b.vx + b.face * 19 * f * DT, -12.5, 12.5); b.x += b.vx * DT; if (b.x < b.l + 2.2 || b.x > b.r - 2.2) { b.x = clamp(b.x, b.l + 2.2, b.r - 2.2); G.shake = .5; G.ev.push(['slam', b.x, b.y]); for (let i = 0; i < 3; i++) sh({ k: 'leaf', x: b.x - b.face * (1 + i * 1.6), y: b.fy + 6 + i, vx: -b.face * 1.5, vy: 0, g: 7, r: .35 }); b.mad = 0; to(b, 'dizzy'); G.ev.push(['dizzy', b.x, b.y]); } }
    else if (b.st === 'dizzy') { b.vul = 2; if (b.t > 1.9) to(b, 'a'); }
  } else if (b.k === 'auction') { // three hammer blows where you stand; the third one sticks
    if (b.st === 'a') { b.vul = 0; b.face = sign(p.x - b.x) || 1; const tx = clamp(p.x, b.l + 2, b.r - 2); b.x += clamp(tx - b.x, -1, 1) * 9 * f * DT; b.y += (b.fy + 4.6 - b.y) * 5 * DT; if (b.t > .85 / f && abs(b.x - tx) < .8 || b.t > 2) { to(b, 'aim'); G.ev.push(['aim', b.x, b.y]); } }
    else if (b.st === 'aim') { b.y += (b.fy + 5.4 - b.y) * 6 * DT; if (b.t > .42) { to(b, 'drop'); b.vy = -4; } }
    else if (b.st === 'drop') { b.vy -= 75 * DT; b.y += b.vy * DT; if (b.y <= b.fy) { b.y = b.fy; b.n++; G.shake = .4; G.ev.push(['slam', b.x, b.y]); for (const d of [-1, 1]) sh({ k: 'coin', x: b.x + d, y: b.fy + .4, vx: 5.5 * d, vy: 7, g: 20, r: .32 }); if (b.n >= 3) { b.n = 0; to(b, 'stuck'); G.ev.push(['dizzy', b.x, b.y]); } else to(b, 'wait2'); } }
    else if (b.st === 'wait2') { if (b.t > .45 / f) to(b, 'a'); } else if (b.st === 'stuck') { b.vul = 2; if (b.t > 2.8) to(b, 'a'); }
  } else if (b.k === 'pitcher') { // rooted in the middle; its head lunges, then hangs there a moment
    const nx = b.mid, ny = b.fy + 3.4; b.hx = nx; if (b.st === 'a') { b.vul = 0; b.face = sign(p.x - nx) || 1; const a2 = G.t * 1.6; b.x += (nx + b.face * 2 + Math.cos(a2) * .6 - b.x) * 4 * DT; b.y += (ny + Math.sin(a2) * .7 - b.y) * 4 * DT; if (b.t > 1.5 / f) { b.n++; if (b.n % 3 === 0) { to(b, 'spit'); } else { to(b, 'rear'); G.ev.push(['aim', b.x, b.y]); } } }
    else if (b.st === 'rear') { b.x -= b.face * 2.4 * DT; b.y += 1.4 * DT; if (b.t > .45) { b.tx = clamp(p.x, b.l + 1.4, b.r - 1.4); b.sx = b.x; b.sy = b.y; to(b, 'lunge'); G.ev.push(['lunge', b.x, b.y]); } }
    else if (b.st === 'lunge') { const u = Math.min(1, b.t / (.42 / Math.sqrt(f))); b.x = b.sx + (b.tx - b.sx) * u; b.y = b.sy + (b.fy + .05 - b.sy) * u * u; if (u >= 1) { G.shake = .3; G.ev.push(['slam', b.x, b.y]); to(b, 'stuck'); } }
    else if (b.st === 'stuck') { b.vul = 2; if (b.t > 1.9) to(b, 'a'); } else if (b.st === 'spit') { b.y += (ny + 1 - b.y) * 5 * DT; b.dn = (b.dn || 0) + DT; if (b.dn > .3) { b.dn = 0; sh({ k: 'spore', x: b.x, y: b.y + 1, vx: (Math.sin(G.t * 9) * 5 + sign(p.x - b.x) * 3), vy: 8, g: 13, r: .34 }); G.ev.push(['spit', b.x, b.y]); } if (b.t > 1.6) to(b, 'a'); }
  } else if (b.k === 'sirocco') { // burrows after you, bursts out in an arc, then lies there panting
    if (b.st === 'a') { b.vul = 0; b.touch = false; b.y = b.fy - 5; b.x += clamp(p.x - b.x, -1, 1) * 7.5 * f * DT; b.x = clamp(b.x, b.l + 2, b.r - 2); if (b.t > 1.5 / f && abs(b.x - p.x) < 1.2 || b.t > 3) { to(b, 'rumble'); G.ev.push(['rumble', b.x, b.fy]); } }
    else if (b.st === 'rumble') { b.touch = false; G.shake = Math.max(G.shake, .1); if (b.t > .62) { b.vy = 17.5; b.vx = (p.x > b.x ? 1 : -1) * (3.5 + b.n % 2 * 2.5); b.y = b.fy - 1.5; b.face = sign(b.vx); to(b, 'leap'); b.n++; G.ev.push(['roar', b.x, b.fy]); G.ev.push(['slam', b.x, b.fy]); } }
    else if (b.st === 'leap') { b.vy -= 25 * DT; b.x = clamp(b.x + b.vx * DT, b.l + 1.5, b.r - 1.5); b.y += b.vy * DT; if (b.vy < 0 && b.y < b.fy) { if (b.n % 2 === 0) { b.y = b.fy; to(b, 'stuck'); G.shake = .4; G.ev.push(['slam', b.x, b.fy]); G.ev.push(['dizzy', b.x, b.y]); } else to(b, 'a'); } }
    else if (b.st === 'stuck') { b.vul = 2; if (b.t > 2.4) to(b, 'a'); }
  } else if (b.k === 'bottler') { // throws bottles, then overheats and lifts its lid
    b.x += (b.mid + Math.sin(G.t * .5) * 5 - b.x) * 1.2 * DT; b.face = sign(p.x - b.x) || 1; b.vul = 0; b.heat = b.st === 'hot' ? 1 : clamp(b.n / 5, 0, 1);
    if (b.st === 'a') { b.dn = (b.dn || 0) + DT; if (b.dn > 1.15 / f) { b.dn = 0; b.n++; const o = b.n % 2; if (o) sh({ k: 'bottle', x: b.x + b.face * 1.6, y: b.fy + 2.4, vx: clamp((p.x - b.x) / 1.05, -11, 11), vy: 9.5, g: 20, r: .4 }); else sh({ k: 'gear', x: b.x + b.face * 1.8, y: b.fy, vx: b.face * 7.5, vy: 0, r: .55, life: 3 }); G.ev.push(['spit', b.x, b.y]); if (b.n >= 5) { to(b, 'hot'); G.ev.push(['iron', b.x, b.y]); } } }
    else if (b.st === 'hot') { b.vul = b.t > .5 ? 4 : 0; if (b.t > 3.4) { b.n = 0; to(b, 'a'); } }
  } else if (b.k === 'siphon') {
    const ph = b.max - b.hp; if (b.st === 'a') { b.vul = 0; b.x += ((b.face < 0 ? b.r - 3 : b.l + 3) - b.x) * 2.6 * DT; b.y += (b.fy + 6.2 + Math.sin(G.t * 2.4) * .5 - b.y) * 3 * DT; if (b.t > 1.15 / f) { b.sw = b.sw || 0; to(b, ['swoop', 'bolts', 'swoop', ph > 2 ? 'suck' : 'bolts', 'perch'][b.sw % 5]); b.sw++; b.cx = b.x; G.ev.push([b.st === 'swoop' ? 'swoop' : b.st === 'suck' ? 'inhale' : 'aim', b.x, b.y]); if (b.st === 'bolts') b.bx = [0, 1, 2, 3].map(i => clamp(p.x + (i - 1.5) * 4.2 + Math.sin(G.t * 7 + i), b.l + 1.5, b.r - 1.5)); } }
    else if (b.st === 'swoop') { const T = 1.55 / f, u = Math.min(1, b.t / T), x1 = b.face < 0 ? b.l + 3 : b.r - 3; b.x = b.cx + (x1 - b.cx) * ease(u); b.y = b.fy + 6.2 - Math.sin(u * Math.PI) * 5.9; if (u >= 1) { b.face *= -1; to(b, 'a'); } }
    else if (b.st === 'bolts') { b.y += (b.fy + 6.6 - b.y) * 3 * DT; const u = b.t; if (u > .95 && u < 1.15) { if (u - DT <= .95) G.ev.push(['thunder', b.x, b.fy]); for (const x of b.bx) if (abs(p.x - x) < .8 && p.y < b.fy + 9) hurt(G, sign(p.x - x) || 1); } if (u > 1.7) to(b, 'a'); }
    else if (b.st === 'suck') { b.y += (b.fy + 2.2 - b.y) * 3 * DT; const d = sign(b.x - p.x); if (b.t > .5) p.x = clamp(p.x + d * (p.curl ? 1 : 4.6) * DT, b.l + .6, b.r - .6); b.dn = (b.dn || 0) + DT; if (b.dn > .6) { b.dn = 0; sh({ k: 'bottle', x: b.x - d * -.5, y: b.y + 1, vx: -d * 8.5, vy: 3, g: 9, r: .36 }); } if (b.t > 3.2) to(b, 'a'); }
    else if (b.st === 'perch') { b.x += (b.mid - b.x) * 3 * DT; b.y += (b.fy - b.y) * 3 * DT; b.vul = b.t > .8 ? 2 : 0; b.touch = b.t > .5; if (b.t > 3.6 / Math.sqrt(f)) { to(b, 'a'); b.face = p.x > b.mid ? -1 : 1; } }
  }
  else if (b.k === 'stag') { // charges, sticks his horns in the wall, then drops on you from above
    if (b.st === 'a') { b.vul = 0; b.face = sign(p.x - b.x) || 1; if (b.t > .95 / f) { b.vx = 0; to(b, 'charge'); G.ev.push(['roar', b.x, b.y]); } }
    else if (b.st === 'charge') { b.vx = clamp(b.vx + b.face * 21 * f * DT, -13, 13); b.x += b.vx * DT; if (b.x < b.l + 2.1 || b.x > b.r - 2.1) { b.x = clamp(b.x, b.l + 2.1, b.r - 2.1); G.shake = .5; G.ev.push(['slam', b.x, b.y]); G.ev.push(['dizzy', b.x, b.y]); to(b, 'stuck'); } }
    else if (b.st === 'stuck') { b.vul = 2; if (b.t > 2) { to(b, 'rise'); G.ev.push(['whirr', b.x, b.y]); } }
    else if (b.st === 'rise') { b.vul = 0; b.y += (b.fy + 6.6 - b.y) * 4 * DT; const k = clamp(b.t - .5, 0, 1); b.x += clamp(p.x - b.x, -1, 1) * 8 * k * f * DT; b.x = clamp(b.x, b.l + 2.1, b.r - 2.1); if (b.t > 1.7 / Math.sqrt(f)) { to(b, 'aim'); G.ev.push(['aim', b.x, b.y]); } }
    else if (b.st === 'aim') { b.y += DT; if (b.t > .45) { b.vy = -3; to(b, 'drop'); } }
    else if (b.st === 'drop') { b.vy -= 70 * DT; b.y += b.vy * DT; if (b.y <= b.fy) { b.y = b.fy; G.shake = .5; G.ev.push(['slam', b.x, b.y]); for (const d of [-1, 1]) sh({ k: 'wave', x: b.x + d, y: b.fy, vx: 8 * d, vy: 0, r: .5, life: 2.2 }); b.n++; if (b.n % 2 && b.hp < 3) to(b, 'rise'); else to(b, 'a'); } }
  } else if (b.k === 'tallow') { // Lady Tallow: throws her flame about until it gutters
    const ph = b.max - b.hp; if (b.st !== 'dizzy') { b.h += (3.2 - b.h) * 3 * DT; } if (b.st === 'a') { b.vul = 0; b.face = sign(p.x - b.x) || 1; b.x += clamp(p.x - b.x, -1, 1) * 1.7 * f * DT; b.x = clamp(b.x, b.l + 2, b.r - 2); b.dn = (b.dn || 0) + DT; if (b.dn > 1.15 / f) { b.dn = 0; b.n++; if (b.n % 4 === 0) { to(b, 'pour'); G.ev.push(['aim', b.x, b.y]); } else { for (let i = 0; i < 1 + (ph > 1 ? 1 : 0); i++) sh({ k: 'flame', x: b.x, y: b.fy + 3.6, vx: clamp((p.x - b.x) / 1.1 + (i - .3) * 2.6 * (ph > 1 ? 1 : 0), -11, 11), vy: 9.5 + i, g: 20, r: .36 }); G.ev.push(['spit', b.x, b.y]); } } }
    else if (b.st === 'pour') { if (b.t > .6) { for (const d of [-1, 1]) sh({ k: 'wave', x: b.x + d, y: b.fy, vx: 6.5 * d * f, vy: 0, r: .55, life: 2.6 }); G.shake = .3; G.ev.push(['slam', b.x, b.y]); b.pn = (b.pn || 0) + 1; to(b, 'dizzy'); G.ev.push(['snuff', b.x, b.y]); } }
    else if (b.st === 'dizzy') { b.vul = 2; b.h += (1.9 - b.h) * 5 * DT; if (b.t > 2.7) { to(b, 'a'); G.ev.push(['iron', b.x, b.y]); } }
  } else if (b.k === 'wasp') { // the Wasp Regent: three dives, and the third one sticks
    b.face = b.st === 'dive' || b.st === 'stuck' ? b.face : sign(p.x - b.x) || 1;
    if (b.st === 'a') { b.vul = 0; const tx = clamp(p.x + Math.sin(G.wt * 1.3) * 6, b.l + 2, b.r - 2); b.x += clamp(tx - b.x, -1, 1) * 6 * f * DT; b.y += (b.fy + 5.6 + Math.sin(G.wt * 3) * .5 - b.y) * 4 * DT; b.dn = (b.dn || 0) + DT; if (b.dn > .8 / f) { b.dn = 0; sh({ k: 'sting', x: b.x, y: b.y, vx: 0, vy: -2, g: 16, r: .3 }); G.ev.push(['spit', b.x, b.y]); } if (b.t > 2.2 / f) { to(b, 'aim'); G.ev.push(['aim', b.x, b.y]); } }
    else if (b.st === 'aim') { if (b.t > .48) { const dx = p.x - b.x, dy = b.fy - b.y, d = Math.hypot(dx, dy) || 1, v = 15 + f * 2; b.vx = clamp(dx / d * v, -13, 13); b.vy = dy / d * v; b.face = sign(b.vx) || 1; to(b, 'dive'); G.ev.push(['dive', b.x, b.y]); } }
    else if (b.st === 'dive') { b.x = clamp(b.x + b.vx * DT, b.l + 1.4, b.r - 1.4); b.y += b.vy * DT; if (b.y <= b.fy + .1) { b.y = b.fy + .1; b.n++; G.shake = .3; G.ev.push(['stick', b.x, b.y]); if (b.n % 3 === 0) { to(b, 'stuck'); G.ev.push(['dizzy', b.x, b.y]); } else { b.t = 1.4 / f; b.st = 'a'; b.dn = -.4; } } }
    else if (b.st === 'stuck') { b.vul = 2; if (b.t > 2.4) to(b, 'a'); }
  } else if (b.k === 'pike') { // Old Mudjaw: goes over or under you from side to side, then misses
    if (b.st === 'a') { b.vul = 0; b.touch = false; b.y = b.fy - 6; b.x = b.face > 0 ? b.l - 3 : b.r + 3; if (b.t > .8 / f) { b.hi = (b.n * 7 + b.hp * 3) % 5 < 2 ? 0 : 1; to(b, 'rumble'); G.ev.push(['rumble', clamp(b.x, b.l + 1, b.r - 1), b.fy]); } }
    else if (b.st === 'rumble') { b.touch = false; if (b.t > .75) { to(b, 'leap'); b.vx = b.face * (12 + f * 2.4); G.ev.push(['splash', clamp(b.x, b.l + 1, b.r - 1), b.fy + .5]); G.ev.push(['roar', b.x, b.fy]); } }
    else if (b.st === 'leap') { b.x += b.vx * DT; const u = clamp((b.x - b.l) / (b.r - b.l), 0, 1), s2 = Math.sin(u * Math.PI); b.y = b.fy + (b.hi ? s2 * 4.6 + .4 : .1 + s2 * .5) - (u <= 0 || u >= 1 ? 3 : 0); if (b.n % 3 === 2 && abs(b.x - b.mid) < .5) { to(b, 'fall'); b.vy = 2; b.vx = 0; } else if (b.x > b.r + 3 || b.x < b.l - 3) { b.n++; b.face *= -1; to(b, 'a'); if (b.n % 3 === 2) b.t = -.3; G.ev.push(['splash', clamp(b.x, b.l + 1, b.r - 1), b.fy + .5]); } }
    else if (b.st === 'fall') { b.vy -= 40 * DT; b.y += b.vy * DT; if (b.y <= b.fy) { b.y = b.fy; G.shake = .5; G.ev.push(['slam', b.x, b.y]); G.ev.push(['dizzy', b.x, b.y]); to(b, 'stuck'); } }
    else if (b.st === 'stuck') { b.vul = 2; if (b.t > 2.6) { b.n++; to(b, 'sink'); } } else if (b.st === 'sink') { b.vul = 0; b.touch = false; b.y -= 9 * DT; if (b.t > .6) { b.face = p.x > b.mid ? -1 : 1; to(b, 'a'); } }
  } else if (b.k === 'spring') { // Mister Spring: three boxes, one of him
    b.bx = b.bx || [b.l + 5, b.mid, b.r - 5]; const ph = b.max - b.hp;
    if (b.st === 'a') { b.vul = 0; b.touch = false; b.y = b.fy - 6; if (b.t > .7 / f) { let k = (b.n * 2 + 1 + (p.x > b.mid ? 1 : 0)) % 3; if (k === b.box) k = (k + 1) % 3; b.box = k; b.x = b.bx[k]; b.n++; b.fake = ph > 1 && b.n % 3 === 0 ? (k + 1) % 3 : -1; to(b, 'rattle'); G.ev.push(['curlup', b.x, b.fy]); } }
    else if (b.st === 'rattle') { b.touch = false; if (b.t > .85 / Math.sqrt(f)) { to(b, 'out'); G.ev.push(['boing', b.x, b.fy]); b.sn = 0; } }
    else if (b.st === 'out') { b.face = sign(p.x - b.x) || 1; const u = clamp(b.t * 5, 0, 1); b.y = b.fy + 1.1 + ease(u) * 1.1 + Math.sin(b.t * 9) * .22 * Math.exp(-b.t * 1.4); b.vul = b.t > 1.05 ? 4 : 0; if (b.sn < 2 + (ph > 1 ? 1 : 0) && b.t > .5 + b.sn * .5) { b.sn++; sh({ k: 'ball', x: b.x + b.face * .8, y: b.y + 1, vx: b.face * (3.4 + b.sn * 1.7), vy: 7.5, g: 20, r: .36, bn: 1 }); G.ev.push(['spit', b.x, b.y]); } if (b.t > 2.8) to(b, 'in'); }
    else if (b.st === 'in') { b.vul = 0; b.y -= 9 * DT; if (b.y < b.fy) { b.touch = false; to(b, 'a'); } }
  } else if (b.k === 'cuckoo') { // The Cuckoo: rush, drop, rush, sweep the hands round, then stop to crow about it
    const ph = b.max - b.hp; b.hand = b.hand || 0; if (b.st === 'a') { b.vul = 0; b.x += ((b.face < 0 ? b.r - 2.5 : b.l + 2.5) - b.x) * 2.8 * DT; b.y += (b.fy + 6.2 + Math.sin(G.wt * 2.6) * .5 - b.y) * 3.2 * DT; if (b.t > 1.05 / f) { b.sw = b.sw || 0; to(b, ['ready', 'gears', 'ready', 'hands', 'perch'][b.sw % 5]); b.sw++; b.lo = b.sw % 2 ? 0 : 1; if (b.st === 'ready' || b.st === 'hands') G.ev.push(['aim', b.x, b.y]); } }
    else if (b.st === 'ready') { b.y += (b.fy + (b.lo ? .15 : 2.5) - b.y) * 6 * DT; if (b.t > .8) { b.vx = (b.face < 0 ? -1 : 1) * (15 + ph * .4); to(b, 'rush'); G.ev.push(['swoop', b.x, b.y]); G.ev.push(['crow', b.x, b.y]); } }
    else if (b.st === 'rush') { b.x += b.vx * DT; if (b.x < b.l + 1.8 || b.x > b.r - 1.8) { b.x = clamp(b.x, b.l + 1.8, b.r - 1.8); b.face *= -1; to(b, 'a'); } }
    else if (b.st === 'gears') { b.x += (b.mid + Math.sin(G.wt * 1.5) * 7 - b.x) * 2 * DT; b.y += (b.fy + 6.4 - b.y) * 3 * DT; b.dn = (b.dn || 0) + DT; if (b.dn > .62 / f) { b.dn = 0; sh({ k: 'dropgear', x: b.x, y: b.y, vx: 0, vy: 0, r: .5, g: 24, dir: sign(p.x - b.x) || 1 }); } if (b.t > 2) to(b, 'a'); }
    else if (b.st === 'hands') { b.x += (b.mid - b.x) * 3 * DT; b.y += (b.fy + 6.4 - b.y) * 3 * DT; if (b.t > .9) { const w = (1.5 + ph * .12) * Math.min(1, (b.t - .9) * 1.2); b.ha = (b.ha ?? Math.PI / 2) + (b.hd || 1) * w * DT; for (let k = 0; k < (ph > 3 ? 2 : 1); k++) { const a = b.ha + k * Math.PI, R = 9.4, cx = b.mid, cy = b.fy + 5.2, ux = Math.cos(a), uy = Math.sin(a), qx = p.x - cx, qy = p.y + .55 - cy, q = clamp(qx * ux + qy * uy, 1.2, R); if (Math.hypot(qx - ux * q, qy - uy * q) < .55) hurt(G, sign(qx) || 1); } } else b.ha = Math.PI / 2; if (b.t > 4.6) { b.hd = -(b.hd || 1); to(b, 'a'); } }
    else if (b.st === 'perch') { b.x += (b.mid - b.x) * 3 * DT; b.y += (b.fy - b.y) * 3.4 * DT; b.vul = b.t > .8 ? 2 : 0; b.touch = b.t > .5; if (b.t > .9 && !b.cr) { b.cr = 1; G.ev.push(['crow', b.x, b.y]); } if (b.t > 3.6 / Math.sqrt(f)) { b.cr = 0; to(b, 'a'); b.face = p.x > b.mid ? -1 : 1; } }
  }
  for (const s of G.shots) if (s.k === 'dropgear' && s.y < b.fy + .1) { s.y = b.fy; s.k = 'gear'; s.g = 0; s.vy = 0; s.vx = s.dir * 5.5; s.life = 5; }
  if (b.touch && b.inv <= 0 && !p.dead && ov(p.x, p.y, .32, p.curl ? .75 : 1.15, b.x, b.y, b.w, b.h)) {
    const top = p.y > b.y + b.h * .5 && p.vy < 1;
    const dv = p.dive; if (b.vul && (b.vul === 3 ? dv && top : b.vul === 4 ? top : top && !p.swim || p.curl && (b.vul === 2 || b.k === 'brinebell'))) {
      p.dive = 0; p.dj = 0;
      b.hp--; b.inv = 1.1; p.vy = 14; p.pop = .4; p.held = true; p.gr = false; p.jumped = true; p.inv = Math.max(p.inv, .8); p.dash = 0; p.dashed = 0; if (!top) { p.vx = -sign(b.x - p.x) * 8; p.curl = false; p.roll = 0; } G.shake = .5; b.lit = [0, 0]; b.n = 0; G.ev.push(['bosshit', b.x, b.y + b.h * .7]);
      if (b.hp <= 0) { b.dead = .001; b.vul = 0; G.shots = []; G.ev.push(['bossdie', b.x, b.y]); p.inv = 9; }
      else if (b.k === 'regulator') to(b, 'rise'); else { if (b.k === 'bull') b.mad = 1;  to(b, 'a'); if (b.k === 'hush' || b.k === 'siphon' || b.k === 'cuckoo') b.face = p.x > b.mid ? -1 : 1; b.cr = 0; if (b.k === 'stag') b.st = 'rise'; if (b.k === 'pike') { b.st = 'sink'; b.n = 0; } if (b.k === 'spring') b.st = 'in'; }
    } else if (top && !p.swim && (b.k === 'hoarbeetle' || b.k === 'inkmother' || b.k === 'bottler')) { p.vy = 12; p.pop = .3; G.ev.push(['clang', p.x, p.y]); hurt(G, sign(p.x - b.x) || 1); }
    else hurt(G, sign(p.x - b.x) || 1);
  }
}
