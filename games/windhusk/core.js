// WINDHUSK rules: tiles, physics, creatures. No graphics in here, so the test player can run it too.
export const AIR = 0, SOLID = 1, ONE = 2, UP = 3, DN = 4, U1 = 5, U2 = 6, D1 = 7, D2 = 8, BRIT = 9, THORN = 10, NEST = 11, USED = 12, STONE1 = 13, STONE2 = 14, STONE3 = 15, STONE4 = 16, CHIME = 17, SLAB = 18;
export const NOL = 0, WATER = 1, VINE = 2, LAVA = 3, DRAFT = 4;
const DT = 1 / 60, G_HOLD = 42, G = 84, VFALL = -16.5;
export const PH = { walk: 5.4, run: 8.7, sprint: 11, jump: 18.7, jumpRun: 21.2 };
const isSlope = t => t >= UP && t <= D2;
const slopeY = (t, f) => t == UP ? f : t == DN ? 1 - f : t == U1 ? f * .5 : t == U2 ? .5 + f * .5 : t == D1 ? 1 - f * .5 : .5 - f * .5;

export function newState(L, opt = {}) {
  const S = { L, t: 0, rt: 0, mod: new Map(), ents: L.ents.map((e, i) => ({ ...e, id: i, x0: e.x, y0: e.y, T: 0, s: e.s || 0, vx: 0, vy: 0 })), ev: [], nid: L.ents.length, chime: 0, win: null, dead: 0, seeds: 0, feathers: opt.feathers || 0, stones: opt.stones || 0, safe: !!opt.safe, scroll: null, rng: 1234567, boss: null,
    p: { x: 0, y: 0, vx: 0, vy: 0, f: 1, on: 0, hp: opt.hp ?? 2, coat: opt.coat || 0, inv: 0, storm: 0, coy: 0, buf: 0, hold: 0, meter: 0, slam: 0, duck: 0, climb: 0, swim: 0, glide: 0, dj: 0, car: -1, ride: -1, lk: 0, cool: 0, slope: 0, push: 0, skid: 0, wj: 0 } };
  const s = opt.start || L.start; S.p.x = s.x; S.p.y = s.y; S.room = roomAt(L, s.x, s.y); S.scroll = L.rooms[S.room].scroll ? { x: S.p.x - 3, v: L.rooms[S.room].scroll } : null; return S;
}
export function clone(S) { return { ...S, mod: new Map(S.mod), ents: S.ents.map(e => ({ ...e })), ev: [], p: { ...S.p }, scroll: S.scroll && { ...S.scroll } }; }
export function roomAt(L, x, y) { for (let i = 0; i < L.rooms.length; i++) { const r = L.rooms[i]; if (x >= r.x0 - 4 && x <= r.x1 + 4) return i; } return 0; }
export function tileAt(S, x, y) { const L = S.L; if (x < 0 || x >= L.W) return SOLID; if (y < 0 || y >= L.H) return AIR; const k = y * L.W + x; if (S.mod.size) { const v = S.mod.get(k); if (v !== undefined) return v; } return L.tile[k]; }
export function liqAt(S, x, y) { const L = S.L; x |= 0; y = Math.floor(y); if (x < 0 || x >= L.W || y < 0 || y >= L.H) return 0; return L.liq[y * L.W + x]; }
function full(S, t) { return t == SOLID || t == BRIT || t == NEST || t == USED || t == SLAB || (t >= STONE1 && t <= STONE4 && (S.stones >> (t - STONE1) & 1)) || (t == CHIME && S.chime > 0); }
const setTile = (S, x, y, t) => S.mod.set(y * S.L.W + x, t);
const rnd = S => { S.rng = (S.rng * 1103515245 + 12345) & 0x7fffffff; return S.rng / 0x7fffffff; };
const ev = (S, k, x, y, a) => { S.ev.push({ k, x, y, a }); };
function spawn(S, o) { const e = { T: 0, s: 0, vx: 0, vy: 0, x0: o.x, y0: o.y, ...o, id: S.nid++ }; S.ents.push(e); return e; }

// sizes: half-width, height. st: can be stomped. hz: hurts to touch. em: embers work
export const KIND = {
  trundle: { w: .4, h: .8, st: 1, hz: 1, em: 1, foe: 1 }, cradle: { w: .42, h: .75, st: 1, hz: 1, em: 1, foe: 1 }, burr: { w: .4, h: .75, hz: 1, em: 1, foe: 1, spiky: 1 }, quill: { w: .45, h: .8, st: 1, hz: 1, em: 1, foe: 1 },
  spit: { w: .42, h: 1.1, hz: 1, em: 1, foe: 1, spiky: 1 }, hop: { w: .4, h: .85, st: 1, hz: 1, em: 1, foe: 1 }, ram: { w: .75, h: 1.25, st: 1, hz: 1, foe: 1 }, echo: { w: .45, h: .8, hz: 1, foe: 1, ghost: 1 }, bigecho: { w: 1.6, h: 3, hz: 1, foe: 1, ghost: 1 },
  jaw: { w: .5, h: .7, st: 1, hz: 1, em: 1, foe: 1 }, slinger: { w: .42, h: 1.1, st: 1, hz: 1, em: 1, foe: 1 }, bat: { w: .4, h: .5, st: 1, hz: 1, em: 1, foe: 1 }, crab: { w: .42, h: .7, st: 1, hz: 1, em: 1, foe: 1 }, grub: { w: .4, h: .8, st: 1, hz: 1, em: 1, foe: 1 }, reknit: { w: .4, h: 1.1, st: 1, hz: 1, foe: 1 },
  bigtrundle: { w: 1.1, h: 2.1, st: 1, hz: 1, foe: 1 }, rocket: { w: .45, h: .6, st: 1, hz: 1, foe: 1 },
  dead: { w: 1, h: 1.9, hz: 1, ob: 1, spiky: 1 }, wheel: { w: .75, h: 1.5, hz: 1, ob: 1, spiky: 1 }, cinder: { w: .38, h: .75, hz: 1, ob: 1, spiky: 1 }, maul: { w: .7, h: 1.4, hz: 1, ob: 1, spiky: 1 }, drip: { w: .32, h: 1.3, hz: 1, ob: 1, spiky: 1 }, jet: { w: .45, h: 3, ob: 1 }, horn: { w: .5, h: 1, ob: 1 },
  stone: { w: .22, h: .44, hz: 1 }, seedshot: { w: .2, h: .4, hz: 1 }, flame: { w: .3, h: .5, hz: 1 }, shock: { w: .4, h: .7, hz: 1 },
  seed: { w: .4, h: .7, it: 1 }, fruit: { w: .4, h: .7, it: 1 }, ember: { w: .4, h: .8, it: 1 }, gale: { w: .4, h: .8, it: 1 }, storm: { w: .4, h: .8, it: 1 }, life: { w: .4, h: .8, it: 1 }, feather: { w: .5, h: 1, it: 1 },
  spring: { w: .55, h: .7 }, cp: { w: .8, h: 3 }, goal: { w: .7, h: 5 }, drum: { w: 1.3, h: 1.1 }, bell: { w: .5, h: .9 }, link: { w: .6, h: 1.5 }, plat: { w: 1.5, h: .5 }, boss: { w: 1.2, h: 2.2, st: 1, hz: 1 }, ball: { w: .16, h: .32 }, gust: { w: 1, h: 1 }, sign: { w: .5, h: 1 }
};

function groundAt(S, x, y, r) { // surface height under a foot at x, searching from y+r down to y-r
  for (let ty = Math.floor(y + r); ty >= Math.floor(y - r) - 1; ty--) { const t = tileAt(S, Math.floor(x), ty); if (isSlope(t)) { const h = ty + slopeY(t, x - Math.floor(x)); if (h <= y + r && h >= y - r) return h; } else if (full(S, t) || t == ONE) { const h = ty + 1; if (h <= y + r && h >= y - r) return h; if (h > y + r) continue; } } return null;
}
function blockX(S, x, y, h, w, dir) { const c = Math.floor(x + dir * w); for (let r = Math.floor(y + .02); r <= Math.floor(y + h - .03); r++) { const t = tileAt(S, c, r); if (full(S, t)) return r; } return -1; }
export function moveBody(S, b, w, h, o) { // o: {step, onehit}  returns flags
  const R = { l: 0, r: 0, d: 0, u: 0, bx: -1, by: -1 }; const was = b.on;
  let nx = b.x + b.vx * DT; const dir = Math.sign(b.vx);
  if (dir) { const c = Math.floor(b.x), sl = was && (isSlope(tileAt(S, c, Math.floor(b.y + .01))) || isSlope(tileAt(S, c, Math.floor(b.y - .02)))) ? .62 : .14; const r = blockX(S, nx, b.y, h, w, dir); if (r >= 0) { const cx = Math.floor(nx + dir * w); if (was && r + 1 - b.y <= sl && blockX(S, nx, r + 1, h, w, dir) < 0) { if (sl > .2) { /* walking up a slope lip */ } else b.y = r + 1; } else { nx = dir > 0 ? cx - w - .001 : cx + 1 + w + .001; R[dir > 0 ? 'r' : 'l'] = 1; b.vx = 0; } } }
  b.x = nx; const oy = b.y; let ny = b.y + b.vy * DT; b.slope = 0;
  if (b.vy <= 0) {
    let best = -1e9, kind = 0; const tc = Math.floor(b.x), top = Math.floor(oy + .55), bot = Math.floor(ny - (was ? .45 : 0)) - 1; let onS = false;
    for (let r = top; r >= bot; r--) { const t = tileAt(S, tc, r); if (isSlope(t)) { const hy = r + slopeY(t, b.x - tc); if (hy > best && oy >= hy - (was ? .5 : .32) && ny <= hy + (was ? .3 : 0)) { best = hy; kind = t; onS = true; } break; } if (full(S, t)) break; }
    for (const fx of [b.x - w * .82, b.x + w * .82]) { const c = Math.floor(fx); for (let r = Math.floor(oy + .02); r >= bot; r--) { const t = tileAt(S, c, r); if (full(S, t) || t == ONE) { const hy = r + 1; if (oy >= hy - .02 && ny <= hy + (was && onS ? .02 : 0) && hy > best) { best = hy; kind = t; } if (full(S, t)) break; } } }
    if (best > -1e8) { ny = best; b.vy = 0; R.d = 1; b.gt = kind; b.slope = kind == UP ? 1 : kind == DN ? -1 : kind == U1 || kind == U2 ? .5 : kind == D1 || kind == D2 ? -.5 : 0; }
  } else {
    for (const fx of [b.x, b.x - w * .7, b.x + w * .7]) { const c = Math.floor(fx), r = Math.floor(ny + h), t = tileAt(S, c, r); if (full(S, t) && Math.floor(oy + h - .02) < r) { ny = r - h - .001; b.vy = 0; R.u = 1; R.bx = c; R.by = r; break; } }
  }
  b.y = ny; b.on = R.d; return R;
}

export function platPos(S, e) { // moving ledges are a pure function of time, so everyone agrees where they are
  const t = S.t + (e.ph || 0); let x = e.x0, y = e.y0;
  switch (e.m) {
    case 'h': x += Math.sin(t * e.sp) * e.r; break; case 'v': y += Math.sin(t * e.sp) * e.r; break;
    case 'c': x += Math.cos(t * e.sp) * e.r; y += Math.sin(t * e.sp) * e.r; break;
    case 'sw': { const a = Math.sin(t * e.sp) * (e.am || .85); x += Math.sin(a) * e.r; y += -Math.cos(a) * e.r; break; }
    case 'up': { const H = e.r; y += ((t * e.sp) % H + H) % H; break; } case 'dn': { const H = e.r; y += H - ((t * e.sp) % H + H) % H; break; }
    case 'fall': y += e.dy || 0; break; case 'raft': x += e.dx || 0; y += (e.dy || 0); break; case 'bob': y += (e.dy || 0) + Math.sin(t * 1.3) * .06; break;
    case 'path': { const P = e.pts; let d = (e.dx || 0); let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); d = Math.min(d, L); for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (d <= l) { const q = d / l; x += P[i - 1][0] + (P[i][0] - P[i - 1][0]) * q; y += P[i - 1][1] + (P[i][1] - P[i - 1][1]) * q; return [x, y]; } d -= l; } const q = P[P.length - 1]; x += q[0]; y += q[1]; break; }
  } return [x, y];
}
export function wheelPos(S, e) { const t = S.t + (e.ph || 0); if (e.m == 'c') return [e.x0 + Math.cos(t * e.sp) * e.r, e.y0 + Math.sin(t * e.sp) * e.r]; if (e.m == 'v') return [e.x0, e.y0 + (.5 - .5 * Math.cos(t * e.sp)) * e.r]; return [e.x0 + (.5 - .5 * Math.cos(t * e.sp)) * e.r, e.y0]; }

function hurt(S, x, kill) {
  const p = S.p; if (S.dead || S.win) return; if (!kill && (p.inv > 0 || p.storm > 0)) return; if (S.safe && !kill) return;
  if (p.car >= 0) { const c = S.ents.find(e => e.id == p.car); if (c) { c.s = 1; c.T = 0; } p.car = -1; }
  if (kill) { S.dead = 1; ev(S, 'die', p.x, p.y); return; }
  if (p.coat) { p.coat = 0; } else p.hp--; ev(S, 'hurt', p.x, p.y); if (p.hp <= 0) { S.dead = 1; ev(S, 'die', p.x, p.y); return; }
  p.inv = 2; p.vy = 9; p.vx = (p.x < x ? -1 : 1) * 5; p.climb = 0; p.slam = 0; p.on = 0;
}
function popNest(S, c, r) { const k = r * S.L.W + c, n = S.L.nest[k] || 'seed'; setTile(S, c, r, USED); ev(S, 'nest', c + .5, r + .5, n); if (n == 'seed') { S.seeds++; ev(S, 'seed', c + .5, r + 1.4); } else if (n == 'seeds') { S.seeds += 5; ev(S, 'seed', c + .5, r + 1.4, 5); } else { let it = n; if ((n == 'ember' || n == 'gale') && S.p.hp < 2 && !S.p.coat) it = 'fruit'; spawn(S, { k: it, x: c + .5, y: r + 1.02, s: 1, vx: it == 'fruit' || it == 'life' || it == 'storm' ? 2.4 : 0, vy: 9 }); } }
function bump(S, c, r) { const t = tileAt(S, c, r); if (t == NEST) popNest(S, c, r); else if (t == BRIT) smash(S, c, r); else ev(S, 'bonk', c + .5, r); for (const e of S.ents) if (KIND[e.k].foe && !KIND[e.k].ghost && Math.abs(e.x - c - .5) < 1 && Math.abs(e.y - r - 1) < .3 && !e.off) kill(S, e, 1); }
function smash(S, c, r) { setTile(S, c, r, AIR); ev(S, 'smash', c + .5, r + .5); }
function kill(S, e, how) { e.off = 1; e.dieT = S.t; ev(S, how == 2 ? 'squash' : 'burst', e.x, e.y + .4, e.k); if (e.k == 'boss') return; if (S.p.car == e.id) S.p.car = -1; }

export function step(S, I) { // I: l r u d j(held) jp(pressed) b(held) bp(pressed)
  const p = S.p, L = S.L; S.t += DT; S.rt += DT; if (S.win) return; if (S.dead) { S.dead += DT; return; }
  if (S.chime > 0) { S.chime -= DT; if (S.chime <= 0) ev(S, 'chimeoff', p.x, p.y); }
  const room = L.rooms[S.room]; if (S.scroll) { const lim = room.x1 - 11.5; S.scroll.x = Math.min(lim, S.scroll.x + S.scroll.v * DT); }
  // ledges carry whoever stands on them
  let ride = null;
  for (const e of S.ents) if (e.k == 'plat') {
    if (e.off || Math.abs(e.x0 - p.x) > 60) continue; const ox = e.x, oy = e.y;
    if (e.m == 'fall') { if (e.s == 1) { e.T += DT; if (e.T > .55) { e.vy -= 30 * DT; e.dy = (e.dy || 0) + e.vy * DT; } if (e.dy < -30) { e.s = 0; e.T = 0; e.dy = 0; e.vy = 0; } } }
    else if (e.m == 'raft' || e.m == 'path') { if (e.s == 1) { e.dx = Math.min((e.dx || 0) + e.sp * DT, e.r); if (e.m == 'raft' && e.dx >= e.r) { e.T += DT; } } }
    else if (e.m == 'bob') { const on = p.ride == e.id; e.dy = Math.max(-1.6, Math.min(0, (e.dy || 0) + (on ? -1.5 : 1.4) * DT)); }
    const [nx, ny] = platPos(S, e); e.dvx = nx - ox; e.dvy = ny - oy; if (Math.abs(e.dvy) > 2) e.dvy = 0; e.x = nx; e.y = ny; if (p.ride == e.id) ride = e;
  }
  if (ride) { const px = p.x; p.x += ride.dvx; if (blockX(S, p.x, p.y + .05, .8, .36, Math.sign(ride.dvx) || 1) >= 0) p.x = px; p.y = ride.y; }
  // --- the player
  const h = p.duck ? .58 : .94, w = .36, liq = liqAt(S, p.x, p.y + .45), inW = liq == WATER, ice = room.ice && p.on;
  if (p.inv > 0) p.inv -= DT; if (p.storm > 0) p.storm -= DT; if (p.lk > 0) p.lk -= DT; if (p.cool > 0) p.cool -= DT; p.buf = I.jp ? .12 : p.buf - DT; p.coy = p.on ? .09 : p.coy - DT;
  const dx = (I.r ? 1 : 0) - (I.l ? 1 : 0); p.push = 0; p.skid = 0; p.glide = 0;
  if (inW != p.swim) { ev(S, 'splash', p.x, p.y + .5); if (!inW && I.j && p.vy > 0) p.vy = Math.max(p.vy, 15); p.swim = inW; p.slam = 0; }
  // climbing
  if (liq == VINE || (p.climb && liqAt(S, p.x, p.y + .1) == VINE)) { if (!p.climb && I.u && p.car < 0 && p.vy < 8) { p.climb = 1; p.slam = 0; p.vy = 0; } } else if (p.climb) p.climb = 0;
  if (p.climb) {
    p.vx = dx * 4.2; p.vy = ((I.u ? 1 : 0) - (I.d ? 1 : 0)) * 4.4; if (dx) p.f = dx; if (I.u && liqAt(S, p.x, p.y + .75) != VINE && liqAt(S, p.x, p.y + .5) != VINE) p.vy = 0;
    p.on = 0; if (p.buf > 0) { p.climb = 0; p.vy = PH.jump * .92; p.hold = 1; p.buf = 0; p.lk = Math.max(p.lk, .0); ev(S, 'jump', p.x, p.y); } const R = moveBody(S, p, w, h); if (R.d && I.d) p.climb = 0; p.on = 0;
  } else if (p.swim) {
    const top = I.b ? 6.4 : 4.6; p.vx += (dx * top - p.vx) * (1 - Math.exp(-(dx ? 5 : 3) * DT)); if (dx) p.f = dx; p.vy -= 15 * DT; if (p.buf > 0) { p.vy = I.d ? 4 : I.u ? 9.5 : 7.6; p.buf = 0; ev(S, 'stroke', p.x, p.y); } p.vy = Math.max(I.d ? -8 : -4.2, Math.min(p.vy, 9.5)); if (S.scroll == null && liqAt(S, p.x, p.y + 1.25) != WATER && liqAt(S, p.x, p.y + .9) != WATER && !I.j) p.vy = Math.min(p.vy, 2.5);
    p.duck = 0; p.hold = 1; moveBody(S, p, w, h); p.dj = 0;
  } else {
    const wasOn = p.on, acc = ice ? 9 : wasOn ? 26 : 22, fr = ice ? 4 : wasOn ? 30 : 9; let top = I.b ? (p.meter >= 1 ? PH.sprint : PH.run) : PH.walk;
    if (wasOn && I.d && !dx && p.car < 0) p.duck = 1; else if (p.duck && wasOn && !I.d) { if (blockX(S, p.x, p.y + .5, .44, w * .9, 1) < 0 && blockX(S, p.x, p.y + .5, .44, w * .9, -1) < 0) p.duck = 0; } else if (!wasOn && !I.d) p.duck = 0; if (wasOn && I.d && dx && Math.abs(p.vx) > 1) p.duck = 1;
    if (p.duck && wasOn) { p.vx -= Math.sign(p.vx) * Math.min(Math.abs(p.vx), (ice ? 3 : 14) * DT); if (p.slope) p.vx += -p.slope * 22 * DT; if (Math.abs(p.vx) < 2.2 && dx) p.vx = dx * 2.2; p.sl = Math.abs(p.vx) > 3 && p.slope ? 1 : p.sl && Math.abs(p.vx) > 2.5 ? 1 : 0; }
    else { p.sl = 0; if (dx) { if (p.vx * dx < 0) { p.vx += dx * (ice ? 12 : wasOn ? 44 : 34) * DT; p.skid = wasOn && Math.abs(p.vx) > 3 ? 1 : 0; } else if (Math.abs(p.vx) < top) p.vx += dx * acc * DT * (p.slope * dx > .6 ? .7 : 1); else p.vx -= Math.sign(p.vx) * Math.min(12 * DT, Math.abs(p.vx) - top); p.f = dx; } else p.vx -= Math.sign(p.vx) * Math.min(Math.abs(p.vx), fr * DT); }
    if (wasOn) p.meter = Math.abs(p.vx) > PH.run - .4 && I.b && dx ? Math.min(1, p.meter + DT / 1.05) : Math.max(0, p.meter - DT * 2.4);
    if (S.gustx) p.vx += S.gustx * DT;
    if (p.buf > 0 && p.coy > 0) { p.vy = PH.jump + (PH.jumpRun - PH.jump) * Math.min(1, Math.abs(p.vx) / PH.sprint); p.on = 0; p.coy = 0; p.buf = 0; p.hold = 1; p.slam = 0; if (ride && ride.dvy > 0) p.vy += Math.min(4, ride.dvy * 60 * .6); ev(S, 'jump', p.x, p.y, Math.abs(p.vx)); }
    else if (p.buf > 0 && !p.on && p.coat == 2 && !p.dj && p.lk <= 0) { p.dj = 1; p.vy = 17; p.hold = 1; p.buf = 0; p.slam = 0; ev(S, 'gust', p.x, p.y); }
    if (!I.j) p.hold = 0; if (!wasOn && I.d && !p.slam && p.vy < 9 && p.car < 0 && !I.j) { p.slam = 1; p.vy = Math.min(p.vy, -6); ev(S, 'dive', p.x, p.y); }
    if (liq == DRAFT) { p.vy += (I.d ? 0 : 74) * DT; p.vy = Math.min(p.vy, 11); p.slam = 0; p.hold = 1; }
    p.vy -= (p.slam ? G * 1.15 : p.hold ? G_HOLD : G) * DT; p.vy = Math.max(p.slam ? -25 : VFALL, p.vy); if (p.coat == 2 && I.j && p.vy < -3 && !p.slam) { p.vy = -3; p.glide = 1; }
    if (p.on && p.vy < 0) p.vy = -1; const ovy = p.vy, R = moveBody(S, p, w, p.duck ? .58 : .94);
    if (R.r || R.l) { p.push = dx; } if (R.u) bump(S, R.bx, R.by);
    if (R.d) { p.dj = 0; if (!wasOn) { ev(S, p.slam ? 'thud' : 'land', p.x, p.y, -ovy); if (p.slam) { let br = 0; for (const fx of [p.x - .3, p.x + .3]) { const c = Math.floor(fx), r = Math.round(p.y) - 1, t = tileAt(S, c, r); if (t == BRIT) { smash(S, c, r); br = 1; } else if (t == NEST) popNest(S, c, r); } if (br) { p.vy = 5; p.on = 0; } } p.slam = 0; } }
    if (liq != DRAFT && p.climb == 0 && room.wind) p.vx += 0;
  }
  // stand on moving ledges
  p.ride = -1; if (p.vy <= .01) for (const e of S.ents) if (e.k == 'plat' && !e.off && Math.abs(e.x - p.x) < e.w + .28 && !p.climb) { const oy = p.y - Math.min(0, p.vy) * DT + (p.on ? 0 : 0); if (p.y <= e.y + .06 && oy >= e.y - Math.max(.3, Math.abs(e.dvy || 0) + .12)) { const a = p.on; if (p.on && p.y > e.y - .02 && e.dvy <= 0 && a) { /* resting on ground already */ if (p.y > e.y + .01) continue; } p.y = e.y; if (p.vy < -3) ev(S, 'land', p.x, p.y, -p.vy); p.vy = 0; p.on = 1; p.dj = 0; p.slam = 0; p.ride = e.id; p.slope = 0; if ((e.m == 'fall' || e.m == 'raft' || e.m == 'path') && !e.s) { e.s = 1; e.T = 0; ev(S, e.m == 'fall' ? 'creak' : 'go', e.x, e.y); } break; } }
  if (p.ride >= 0) p.coy = .09;
  // the world hurts
  const l2 = liqAt(S, p.x, p.y + .1); if (l2 == LAVA) hurt(S, p.x, 1); if (p.y < -2.5) hurt(S, p.x, 1);
  if (!S.dead) for (const [ox, oy] of [[-.24, .12], [.24, .12], [0, .7], [-.24, -.06], [.24, -.06]]) if (tileAt(S, Math.floor(p.x + ox), Math.floor(p.y + oy)) == THORN) { if (p.storm <= 0) hurt(S, p.x - p.vx, 0); break; }
  if (p.x < room.x0 + .5) p.x = room.x0 + .5; if (p.x > room.x1 - .5) p.x = room.x1 - .5;
  if (S.scroll) { const lx = S.scroll.x - 11.2, rx = S.scroll.x + 11.2; if (p.x < lx) { p.x = lx; p.vx = Math.max(p.vx, S.scroll.v); if (blockX(S, p.x, p.y + .1, .7, w, 1) >= 0) hurt(S, p.x, 1); } if (p.x > rx) { p.x = rx; p.vx = Math.min(p.vx, S.scroll.v); } }
  // embers
  if (I.bp && p.coat == 1 && p.cool <= 0 && p.car < 0 && !p.climb) { let n = 0; for (const e of S.ents) if (e.k == 'ball' && !e.off) n++; if (n < 2) { spawn(S, { k: 'ball', x: p.x + p.f * .5, y: p.y + .5, vx: p.f * 12, vy: -2 }); p.cool = .18; ev(S, 'spit', p.x + p.f * .6, p.y + .7); } }
  ents(S, I);
  if (S.ents.length > 400) S.ents = S.ents.filter(e => !e.off || e.k == 'plat');
}

const SHOT = new Set(['stone', 'seedshot', 'flame', 'ball', 'rocket', 'shock']);
function ents(S, I) {
  const p = S.p, L = S.L, ph = p.duck ? .58 : .94, room = L.rooms[S.room];
  for (let i = 0; i < S.ents.length; i++) {
    const e = S.ents[i]; if (e.off || e.k == 'plat') continue; const dxp = p.x - e.x, ad = Math.abs(dxp), K = KIND[e.k]; if (ad > 24 && !SHOT.has(e.k)) continue; if (S.dead) return; e.T += DT; const w = e.w || K.w, h = e.h || K.h;
    switch (e.k) {
      case 'trundle': case 'bigtrundle': case 'burr': case 'grub': case 'reknit': {
        if (e.k == 'grub' && e.s == 0) { if (ad < 4.5 && Math.abs(p.y - e.y) < 5) { e.s = 1; e.T = 0; ev(S, 'dig', e.x, e.y); } break; }
        if (e.k == 'grub' && e.s == 1) { if (e.T > .55) { e.s = 2; e.vy = 11; e.d = Math.sign(dxp) || 1; } break; }
        if (e.k == 'reknit' && e.s == 1) { if (e.T > 4) { e.s = 0; ev(S, 'knit', e.x, e.y); } break; }
        const sp = e.k == 'grub' ? 3.4 : e.k == 'bigtrundle' ? 1.5 : e.k == 'burr' ? 1.9 : 1.7; if (e.d === undefined) e.d = Math.sign(dxp) || -1; e.vx = e.d * sp; e.vy = Math.max(-16, e.vy - 60 * DT); const ox = e.x, on = e.on, R = moveBody(S, e, w, h);
        if (R.l || R.r) e.d = -e.d; else if (on && !R.d && (e.smart || e.k == 'reknit' || e.k == 'burr')) { e.x = ox; e.d = -e.d; e.y += .001; e.on = 1; e.vy = 0; const g = groundAt(S, e.x, e.y, .5); if (g !== null) e.y = g; } if (e.y < -3 || liqAt(S, e.x, e.y + .2) == LAVA) e.off = 1; break; }
      case 'cradle': {
        if (p.car == e.id) { e.x = p.x + p.f * .55; e.y = p.y + .28; e.vx = p.vx; e.vy = 0; if (!I.b) { p.car = -1; e.s = I.d ? 1 : 2; e.T = 0; e.own = .25; if (I.u) { e.s = 1; e.vy = 21; e.vx = p.vx * .4; e.up = 1; } else if (I.d) { e.vx = 0; } else { e.d = p.f; ev(S, 'kick', e.x, e.y); } } break; }
        if (e.own > 0) e.own -= DT;
        if (e.s == 0) { if (e.wing) { if (e.d === undefined) e.d = -1; e.vx = e.d * 2; if (e.wing == 1) { e.vy -= 40 * DT; const R = moveBody(S, e, w, h); if (R.d) e.vy = 11; if (R.l || R.r) e.d = -e.d; } else { e.x = e.x0; e.y = e.y0 + Math.sin(e.T * 1.4) * 2.2; e.vx = 0; } }
          else { if (e.d === undefined) e.d = Math.sign(dxp) || -1; e.vx = e.d * 1.8; e.vy = Math.max(-16, e.vy - 60 * DT); const ox = e.x, on = e.on, R = moveBody(S, e, w, h); if (R.l || R.r) e.d = -e.d; else if (on && !R.d && e.smart) { e.x = ox; e.d = -e.d; e.on = 1; e.vy = 0; const g = groundAt(S, e.x, e.y, .5); if (g !== null) e.y = g; } } }
        else if (e.s == 1) { e.vx *= .9; if (e.up) e.vx *= 1.1; e.vy = Math.max(-16, e.vy - 50 * DT); const R = moveBody(S, e, w, .6); if (R.u) bump(S, R.bx, R.by); if (R.d) e.up = 0; if (e.up && e.vy > 2) shellHit(S, e); if (e.T > 9) { e.s = 0; e.T = 0; } }
        else { e.vx = e.d * 12.5; e.vy = Math.max(-16, e.vy - 60 * DT); const c = Math.floor(e.x + e.d * (w + .25)), r = Math.floor(e.y + .3), t = tileAt(S, c, r), R = moveBody(S, e, w, .6); if (R.l || R.r) { e.d = -e.d; if (t == NEST) popNest(S, c, r); else if (t == BRIT) smash(S, c, r); ev(S, 'clack', e.x, e.y); } shellHit(S, e); if (ad > 22) e.off = 1; }
        if (e.y < -3 || liqAt(S, e.x, e.y + .2) == LAVA) e.off = 1; break; }
      case 'quill': { if (e.d === undefined) e.d = -1; const m = e.m || 0; if (m == 0) { e.x += e.d * 2.1 * DT; e.y = e.y0 + Math.sin(e.T * 2.4) * .9; if (Math.abs(e.x - e.x0) > (e.r || 7)) e.d = Math.sign(e.x0 - e.x); } else if (m == 1) { e.y = e.y0 + Math.sin(e.T * 1.5) * (e.r || 2.5); } else { e.x += Math.sign(dxp) * Math.min(2.6, ad) * DT; e.y += Math.max(-2, Math.min(2, (p.y + 1 - e.y))) * DT * .9; } e.f = m == 0 ? e.d : Math.sign(dxp); break; }
      case 'spit': { const c = (S.t + (e.ph || 0)) % 4.2; e.out = c < .5 ? c * 2 : c < 2.4 ? 1 : c < 2.9 ? 1 - (c - 2.4) * 2 : 0; if (ad < 1.6 && e.out == 0) e.ph = (e.ph || 0) - DT; e.y = e.y0 - 1.3 + 1.3 * e.out; if (e.lob && c > 1.2 && c - DT <= 1.2 && ad < 16) { const d = Math.sign(dxp) || -1; for (const v of e.lob > 1 ? [2.4, 5] : [3.4]) spawn(S, { k: 'seedshot', x: e.x, y: e.y + 1.1, vx: d * v, vy: 11 }); ev(S, 'pop', e.x, e.y + 1); } break; }
      case 'hop': { if (e.on) { e.vx = 0; if (e.T > (e.q || 1.1)) { e.T = 0; e.on = 0; e.vy = 14; e.vx = (Math.sign(dxp) || 1) * 4.2; ev(S, 'hop', e.x, e.y); } } e.vy = Math.max(-16, e.vy - 40 * DT); const q = e.vx; moveBody(S, e, w, h); if (!e.on && !e.vx) e.vx = 0; e.f = Math.sign(q) || e.f; if (e.y < -3 || liqAt(S, e.x, e.y + .2) == LAVA) e.off = 1; break; }
      case 'ram': { if (e.hp === undefined) e.hp = 2; if (e.d === undefined) e.d = Math.sign(dxp) || -1; if (e.s == 0) { e.vx = e.d * 1.2; if (ad < 9 && Math.abs(p.y - e.y) < 1.6 && e.T > .6) { e.s = 1; e.T = 0; e.d = Math.sign(dxp) || 1; ev(S, 'snort', e.x, e.y); } } else if (e.s == 1) { e.vx = 0; if (e.T > .6) { e.s = 2; e.T = 0; } } else if (e.s == 2) { e.vx = e.d * 9; if (e.T > 2) { e.s = 0; e.T = 0; } } else { e.vx = 0; if (e.T > 1.4) { e.s = 0; e.T = 0; } }
        e.vy = Math.max(-16, e.vy - 60 * DT); const ox = e.x, on = e.on, R = moveBody(S, e, w, h); if (R.l || R.r) { if (e.s == 2) { e.s = 3; e.T = 0; ev(S, 'crash', e.x + e.d * .7, e.y + .5); } e.d = -e.d; } else if (on && !R.d) { e.x = ox; e.y += .002; e.on = 1; e.vy = 0; const g = groundAt(S, e.x, e.y, .5); if (g !== null) e.y = g; if (e.s == 2) { e.s = 3; e.T = 0; } e.d = -e.d; } break; }
      case 'echo': case 'bigecho': { const mv = Math.abs(p.vx) > .6 || Math.abs(p.vy) > 1.5; e.a = (e.a || 0) + ((mv ? 1 : 0) - (e.a || 0)) * (mv ? 5 : 9) * DT; const q = e.k == 'echo' ? 3.1 : 2; if (e.m == 'ring') { const a = S.t * e.sp + e.ph; e.x = e.x0 + Math.cos(a) * e.r; e.y = e.y0 + Math.sin(a) * e.r; e.a = 1; } else { const dy = p.y - e.y, d = Math.hypot(dxp, dy) || 1; e.x += dxp / d * q * e.a * DT; e.y += dy / d * q * e.a * DT; } e.f = Math.sign(dxp); break; }
      case 'jaw': { if (e.m == 'leap') { const c = (S.t + (e.ph || 0)) % 3, v = 17.5; e.y = c < 1.6 ? e.y0 + v * c - 21 * c * c : e.y0 - 3; if (c < 1.6 && e.y < e.y0 - 3) e.y = e.y0 - 3; e.vy = c < 1.6 ? v - 42 * c : 0; e.f = -1; } else { if (e.d === undefined) e.d = -1; const chase = ad < 6 && p.swim; e.x += e.d * (chase ? 3.6 : 2) * DT; e.y = e.y0 + Math.sin(e.T * 1.6) * .5; const c = Math.floor(e.x + e.d * .7), r = Math.floor(e.y + .3); if (full(S, tileAt(S, c, r)) || liqAt(S, c, r) != WATER || Math.abs(e.x - e.x0) > (e.r || 9)) { e.d = -e.d; e.x += e.d * .1; } e.f = e.d; } break; }
      case 'slinger': { e.f = Math.sign(dxp) || 1; e.vy = Math.max(-16, e.vy - 60 * DT); moveBody(S, e, w, h); const c = (e.T + (e.ph || 0)) % (e.q || 2.2); if (c < DT && ad < 13 && ad > 1) { const v = Math.max(3, Math.min(8.5, ad * 1.05)); spawn(S, { k: 'stone', x: e.x + e.f * .3, y: e.y + 1.1, vx: e.f * v, vy: 12 }); ev(S, 'sling', e.x, e.y); } e.wind = c / (e.q || 2.2); break; }
      case 'bat': { if (e.s == 0) { if (ad < 4.2 && p.y < e.y) { e.s = 1; e.T = 0; e.d = Math.sign(dxp) || 1; ev(S, 'flap', e.x, e.y); } } else { const ty = Math.max(p.y + .35, e.y0 - 6); if (e.y > ty && e.T < 1.1) { e.y -= 7 * DT; e.x += e.d * 1.5 * DT; } else e.x += e.d * 5.2 * DT; if (e.T > 8) e.off = 1; } break; }
      case 'crab': { if (e.d === undefined) e.d = 1; if (e.m == 'h') { e.x += e.d * 2 * DT; if (liqAt(S, e.x + e.d * .5, e.y + .4) != VINE) e.d = -e.d; } else { e.y += e.d * 2 * DT; if (liqAt(S, e.x, e.y + .4 + e.d * .6) != VINE) e.d = -e.d; } break; }
      case 'dead': { if (e.s == 0) { if (ad < 1.9 && p.y < e.y) { e.s = 1; e.T = 0; e.vy = 0; } } else if (e.s == 1) { if (e.T > .16) { e.vy = Math.max(-26, e.vy - 90 * DT); const ny = e.y + e.vy * DT, r = Math.floor(ny); let hit = full(S, tileAt(S, Math.floor(e.x - .5), r)) || full(S, tileAt(S, Math.floor(e.x + .5), r)); if (hit || ny < e.y0 - 16) { e.y = hit ? r + 1 : ny; e.s = 2; e.T = 0; ev(S, 'boom', e.x, e.y); } else e.y = ny; } } else if (e.s == 2) { if (e.T > .8) e.s = 3; } else { e.y += 2.6 * DT; if (e.y >= e.y0) { e.y = e.y0; e.s = 0; } } break; }
      case 'wheel': { const [x, y] = wheelPos(S, e); e.dvx = x - e.x; e.x = x; e.y = y; break; }
      case 'maul': { const a = S.t * e.sp + (e.ph || 0); e.x = e.x0 + Math.cos(a) * e.r; e.y = e.y0 + Math.sin(a) * e.r - .7; break; }
      case 'cinder': { const c = (S.t + (e.ph || 0)) % (e.q || 2.8), v = e.v || 17; e.y = Math.max(e.y0 - 2, e.y0 + v * c - 21 * c * c); e.vy = v - 42 * c; if (c < DT) ev(S, 'cinder', e.x, e.y0); break; }
      case 'drip': { if (e.s == 0) { if (ad < 1.7 && p.y < e.y) { e.s = 1; e.T = 0; ev(S, 'crack', e.x, e.y + 1); } } else if (e.s == 1) { if (e.T > .28) { e.vy = Math.max(-18, e.vy - 50 * DT); e.y += e.vy * DT; if (full(S, tileAt(S, Math.floor(e.x), Math.floor(e.y))) || e.y < -3) { e.off = 1; ev(S, 'shatter', e.x, Math.ceil(e.y)); } } } break; }
      case 'jet': { const c = (S.t + (e.ph || 0)) % 3; e.a = c < 1.3 ? 1 : c > 2.55 ? .12 : 0; if (c < DT) ev(S, 'jet', e.x, e.y); break; }
      case 'horn': { const c = (S.t + (e.ph || 0)) % (e.q || 3); if (c < DT && ad > 2.2 && ad < 17) { const d = e.d || Math.sign(dxp); spawn(S, { k: 'rocket', x: e.x + d * .8, y: e.y + .2, d, home: e.home }); ev(S, 'horn', e.x + d * .8, e.y + .5); } break; }
      case 'rocket': { e.vx = (e.d || 1) * 6.4; if (e.home && e.T < 3) { const a = Math.atan2(p.y + .3 - e.y, dxp); const c = Math.atan2(e.wy || 0, e.wx ?? e.d); let d = a - c; while (d > Math.PI) d -= 6.2832; while (d < -Math.PI) d += 6.2832; const n = c + Math.max(-1.5 * DT, Math.min(1.5 * DT, d)); e.wx = Math.cos(n); e.wy = Math.sin(n); } if (e.wx !== undefined) { e.x += e.wx * 5.4 * DT; e.y += e.wy * 5.4 * DT; } else e.x += e.vx * DT; if (ad > 26 || e.T > 9 || full(S, tileAt(S, Math.floor(e.x + (e.wx ?? e.d) * .4), Math.floor(e.y + .3)))) { e.off = 1; ev(S, 'burst', e.x, e.y, 'rocket'); } break; }
      case 'stone': case 'seedshot': case 'flame': { if (!e.fly) e.vy -= (e.k == 'stone' ? 30 : 26) * DT; e.x += e.vx * DT; e.y += e.vy * DT; if (e.T > 7 || e.y < -3 || (e.T > .15 && full(S, tileAt(S, Math.floor(e.x), Math.floor(e.y + .15))))) { e.off = 1; ev(S, 'tick', e.x, e.y); } break; }
      case 'shock': { e.x += e.vx * DT; if (e.T > 1.6) e.off = 1; break; }
      case 'ball': { e.vy = Math.max(-14, e.vy - 50 * DT); const q = e.vx, R = moveBody(S, e, .14, .28); if (R.d) e.vy = 8.5; if (R.l || R.r || e.T > 2.4) { e.off = 1; ev(S, 'fizz', e.x, e.y); break; } e.vx = q; for (const o of S.ents) if (!o.off && KIND[o.k].em && !(o.k == 'grub' && o.s < 2) && !(o.k == 'spit' && o.out < .5) && Math.abs(o.x - e.x) < KIND[o.k].w + .2 && e.y + .3 > o.y && e.y < o.y + KIND[o.k].h) { kill(S, o, 1); e.off = 1; S.seeds++; break; } else if (o.k == "boss" && !o.off && !(o.inv > 0) && Math.abs(o.x - e.x) < 1.2 && e.y < o.y + 2) { o.burn = (o.burn || 0) + 1; e.off = 1; ev(S, 'fizz', e.x, e.y); if (o.burn >= 6) { o.burn = 0; bossHit(S, o); } break; } break; }
      case 'seed': { if (e.fall) { e.vy = Math.max(-12, e.vy - 40 * DT); moveBody(S, e, .2, .4); if (e.T > 6) e.off = 1; } break; }
      case 'fruit': case 'storm': case 'life': { if (e.s) { const q = e.vx || (e.pv || 2.4); e.pv = q; e.vx = q; e.vy = Math.max(-14, e.vy - 46 * DT); const R = moveBody(S, e, .3, .6); if (R.l || R.r) e.pv = -q; if (R.d && e.k == 'storm') e.vy = 13; if (e.y < -3) e.off = 1; } break; }
      case 'ember': case 'gale': { if (e.s) { e.vx = 0; e.vy = Math.max(-14, e.vy - 40 * DT); moveBody(S, e, .3, .6); } break; }
      case 'boss': boss(S, e, dxp, ad); break;
    }
    if (e.off) continue;
    // touching
    const ew = w, eh = e.k == 'cradle' && e.s ? .6 : h, ey = e.k == 'spit' ? e.y : e.y; if (ad > ew + .32 || p.y > ey + eh || p.y + ph < ey) { if (e.k == 'jet' && e.a == 1 && ad < .7 && p.y < e.y + 3.4 && p.y + ph > e.y) hurt(S, e.x, 0); if (e.k == 'link') e.near = 0; continue; }
    if (K.it) { if (e.T < .15 && e.s) continue; e.off = 1; take(S, e); continue; }
    switch (e.k) {
      case 'spring': if (p.vy <= 0 && p.y > e.y + .2) { p.vy = I.j ? 28 : 19; p.on = 0; p.hold = 1; p.slam = 0; p.dj = 0; p.y = e.y + .7; e.T = 0; e.s = 1; ev(S, 'spring', e.x, e.y); } continue;
      case 'cp': if (!e.s) { e.s = 1; S.cp = { x: e.x, y: e.y }; if (p.hp < 2) p.hp = 2; ev(S, 'cp', e.x, e.y); } continue;
      case 'goal': if (!S.win && !S.bossAlive) { S.win = e.kind || 'main'; ev(S, 'goal', e.x, e.y, S.win); } continue;
      case 'drum': if (!e.s && p.vy <= 0 && p.y > e.y + .5) { e.s = 1; p.vy = 14; p.on = 0; S.stones |= 1 << e.n; S.win = 'main'; ev(S, 'drum', e.x, e.y, e.n); } continue;
      case 'bell': if (e.T > .5 || !e.s) { e.s = 1; e.T = 0; S.chime = 9; ev(S, 'chime', e.x, e.y); } continue;
      case 'link': if (p.lk <= 0 && ((e.dir == 'u' && I.u && (p.on || p.swim)) || (e.dir == 'd' && I.d && p.on && ad < .5) || (e.dir == 'r' && I.r && p.on) || e.dir == 'x')) { link(S, e); return; } continue;
      case 'gust': case 'sign': case 'horn': case 'jet': case 'ball': if (e.k == 'jet' && e.a == 1) hurt(S, e.x, 0); continue;
    }
    if (e.k == 'grub' && e.s < 2) continue; if (e.k == 'reknit' && e.s == 1) continue; if (e.k == 'spit' && e.out < .35) continue; if (e.own > 0) continue; if (p.car == e.id) continue; if (e.k == 'boss' && e.ghostT > 0) continue;
    if (p.storm > 0 && K.foe) { kill(S, e, 1); S.seeds++; continue; }
    if (p.sl && K.foe && K.st && !K.ghost && e.k != 'ram' && e.k != 'bigtrundle') { kill(S, e, 1); continue; }
    if (e.k == 'cradle' && e.s == 1 && !(p.vy < -1 && p.y > e.y + .25)) { if (I.b && p.car < 0) { p.car = e.id; ev(S, 'grab', e.x, e.y); } else { e.s = 2; e.d = Math.sign(e.x - p.x) || p.f; e.own = .3; ev(S, 'kick', e.x, e.y); } continue; }
    const falling = p.vy < (e.vy || 0) - .5 || (p.vy <= 0 && !p.on && p.y > ey + eh * .3), above = p.y > ey + eh * .38 - Math.min(.3, -p.vy * DT);
    if (falling && above && !p.swim && K.st && e.k != 'boss') { stomp(S, e, I); continue; }
    if (falling && above && e.k == 'boss') { if (!(e.inv > 0) && e.open !== 0) { bossHit(S, e); p.vy = 15; p.vx = Math.sign(p.x - e.x || 1) * 7; p.slam = 0; p.on = 0; p.hold = 1; } else { p.vy = 14; p.slam = 0; p.on = 0; p.vx = Math.sign(p.x - e.x || 1) * 6; ev(S, 'bonk', p.x, p.y); if (e.spikes) hurt(S, e.x, 0); } continue; }
    if (falling && above && p.slam && K.spiky && e.k != 'dead' && e.k != 'cinder') { p.vy = I.j ? 19 : 13; p.slam = 0; p.on = 0; p.hold = 1; ev(S, 'clack', p.x, p.y); continue; }
    if (K.hz) { if (K.ghost && e.a < .1 && e.k == 'echo' && 0) continue; hurt(S, e.x, 0); if (S.dead) return; }
  }
}
function shellHit(S, e) { for (const o of S.ents) if (o !== e && !o.off && KIND[o.k].foe && !KIND[o.k].ghost && !(o.k == 'grub' && o.s < 2) && o.id != S.p.car && Math.abs(o.x - e.x) < KIND[o.k].w + .42 && Math.abs(o.y - e.y) < 1) { if (o.k == 'ram' && (o.hp ?? 2) > 1) { o.hp = 1; o.s = 3; o.T = 0; e.off = 1; ev(S, 'burst', e.x, e.y, 'cradle'); return; } kill(S, o, 1); S.seeds++; } }
function stomp(S, e, I) {
  const p = S.p; p.vy = I.j ? 19.5 : 12.5; p.hold = 1; p.on = 0; p.dj = 0; const sl = p.slam; p.slam = 0; p.y = Math.max(p.y, e.y + (e.k == 'cradle' && e.s ? .6 : KIND[e.k].h) * .8);
  if (e.k == 'cradle') { if (e.wing) { e.wing = 0; e.y0 = e.y; e.vy = 0; ev(S, 'squash', e.x, e.y, 'wing'); return; } if (e.s == 0 || e.s == 2) { e.s = 1; e.T = 0; e.vx = 0; ev(S, 'shell', e.x, e.y); } else { e.s = 2; e.d = Math.sign(e.x - p.x) || p.f; e.own = .3; ev(S, 'kick', e.x, e.y); } return; }
  if (e.k == 'reknit' && !sl) { e.s = 1; e.T = 0; e.vx = 0; ev(S, 'squash', e.x, e.y, 'reknit0'); return; }
  if (e.k == 'ram') { e.hp = (e.hp ?? 2) - (sl ? 2 : 1); if (e.hp > 0) { e.s = 3; e.T = 0; ev(S, 'shell', e.x, e.y); return; } }
  if (e.k == 'bigtrundle') { e.off = 1; e.dieT = S.t; ev(S, 'squash', e.x, e.y + 1, e.k); for (const d of [-1, 1]) spawn(S, { k: 'trundle', x: e.x + d * .7, y: e.y + .3, d, vy: 8, own: .4 }); return; }
  kill(S, e, 2); S.seeds++;
}
function take(S, e) { const p = S.p; ev(S, e.k, e.x, e.y); switch (e.k) { case 'seed': S.seeds++; break; case 'fruit': if (p.hp < 3) p.hp++; else S.seeds += 5; break; case 'ember': p.coat = 1; if (p.hp < 2) p.hp = 2; break; case 'gale': p.coat = 2; if (p.hp < 2) p.hp = 2; break; case 'storm': p.storm = 10; break; case 'feather': S.feathers |= 1 << e.n; break; } }
function link(S, e) {
  const p = S.p; p.x = e.tx; p.y = e.ty; p.vx = p.vy = 0; p.lk = .6; p.climb = p.slam = p.duck = 0; p.on = 0; p.ride = -1; const o = S.room; S.room = roomAt(S.L, p.x, p.y); S.rt = 0; const r = S.L.rooms[S.room]; S.scroll = r.scroll ? { x: p.x + (r.scroll > 0 ? 6 : 0), v: r.scroll } : null; if (p.car >= 0) { const c = S.ents.find(q => q.id == p.car); if (c) { c.x = p.x; c.y = p.y; } } ev(S, 'link', p.x, p.y, e.kind);
}
function bossHit(S, e) { e.hp--; e.inv = 1.6; e.T = 0; e.hitT = S.t; ev(S, 'bosshit', e.x, e.y + 1, e.hp); if (e.hp <= 0) { e.off = 1; e.dieT = S.t; for (const o of S.ents) if (SHOT.has(o.k)) o.off = 1; let left = 0; for (const o of S.ents) if (o.k == 'boss' && !o.off) left++; if (!left) { S.win = 'main'; ev(S, 'bossdown', e.x, e.y + 1, e.n); } } else { e.s = 9; } }
// wardens. e.b = behaviour, e.n = which one
function boss(S, e, dxp, ad) {
  const p = S.p, r = S.L.rooms[S.room], lv = e.lv || 1, left = r.x0 + 3.2, right = r.x1 - 3.2, rage = 1 + (e.mh - e.hp) * .22; if (e.inv > 0) e.inv -= DT; e.f = e.f || -1; const fl = e.fl ?? e.y0; if (!e.awake) { if (ad < 11) { e.awake = 1; e.T = 0; e.s = 0; ev(S, 'boss', e.x, e.y, e.n); } return; }
  if (e.s == 9) { e.vx = 0; e.open = 0; if (e.b != 'pop') { e.vy -= 50 * DT; e.y = Math.max(fl, e.y + e.vy * DT); } if (e.T > .7) { e.s = 0; e.T = 0; e.ch = 0; } return; }
  switch (e.b) {
    case 'leap': // bounds after you; the landing sends out a tremor
      e.open = 1; if (e.s == 0) { e.f = Math.sign(dxp) || 1; if (e.T > .75 / rage) { e.s = 1; e.vy = 19 + rnd(S) * 3; e.vx = Math.max(-9, Math.min(9, dxp / .95)); e.T = 0; ev(S, 'hop', e.x, e.y); } } else { e.vy -= 42 * DT; e.x += e.vx * DT; e.y += e.vy * DT; if (e.y <= fl) { e.y = fl; e.s = 0; e.T = 0; e.vx = 0; ev(S, 'boom', e.x, e.y); if (lv > 1 || e.hp < e.mh) for (const d of [-1, 1]) spawn(S, { k: 'shock', x: e.x + d * 1.2, y: fl, vx: d * (6 + lv) }); if (lv > 2) for (let i = 0; i < 2; i++) spawn(S, { k: 'stone', x: left + rnd(S) * (right - left), y: fl + 11, vx: 0, vy: 0 }); } } break;
    case 'roll': // curls up and rolls, then pops out dizzy
      if (e.s == 0) { e.open = 1; e.vx = 0; e.f = Math.sign(dxp) || 1; if (e.T > 1.15 / rage + .35) { e.s = 1; e.T = 0; e.d = Math.sign(dxp) || 1; e.open = 0; ev(S, 'snort', e.x, e.y); } if (lv > 1 && !e.ch && e.T > .5) { e.ch = 1; spawn(S, { k: 'flame', x: e.x + e.f, y: e.y + 1.2, vx: e.f * 5.5, vy: 0, fly: 1 }); ev(S, 'spit', e.x, e.y); } } else { e.open = 0; e.spikes = 0; e.x += e.d * (7.5 + rage * 1.4) * DT; e.roll = (e.roll || 0) + e.d * 8 * DT; if (e.x < left) { e.x = left; e.d = 1; ev(S, 'crash', e.x, e.y); } if (e.x > right) { e.x = right; e.d = -1; ev(S, 'crash', e.x, e.y); } const hop = (e.T * 1.1) % 1.6; e.y = fl + (lv > 1 && hop < .8 ? Math.sin(hop / .8 * Math.PI) * 2.6 : 0); if (e.T > 3.4) { e.s = 0; e.T = 0; e.y = fl; e.ch = 0; } } break;
    case 'pop': { // hides, then rises from one of five hollows with false twins
      const hs = e.hs || (e.hs = 5), gap = (r.x1 - r.x0 - 6) / (hs - 1); if (e.s == 0) { e.open = 0; e.ghostT = 1; e.y = fl - 3; if (e.T > .55) { e.s = 1; e.T = 0; e.slot = Math.floor(rnd(S) * hs); e.x = r.x0 + 3 + e.slot * gap; const o = S.ents.filter(q => q.k == 'boss' && q !== e && !q.off); e.f = Math.sign(p.x - e.x) || 1; } } else { const up = Math.min(1, e.T * 2.6), dn = e.T > 2.1 / rage + .5 ? Math.max(0, 1 - (e.T - 2.1 / rage - .5) * 3) : 1, k = Math.min(up, dn); e.y = fl - 3 + 3 * k; e.ghostT = k < .4 ? 1 : 0; e.open = k > .5 ? 1 : 0; if (lv > 1 && !e.ch && e.T > .8) { e.ch = 1; const a = Math.atan2(p.y - e.y - 1, p.x - e.x); spawn(S, { k: 'flame', x: e.x, y: e.y + 1.4, vx: Math.cos(a) * 5.5, vy: Math.sin(a) * 5.5, fly: 1 }); ev(S, 'spit', e.x, e.y); } if (k <= 0) { e.s = 0; e.T = 0; e.ch = 0; } } break; }
    case 'ram': // charges wall to wall; stunned when it hits one
      if (e.s == 0) { e.open = 1; e.f = Math.sign(dxp) || 1; if (e.T > .9 / rage) { e.s = 1; e.T = 0; e.d = e.f; ev(S, 'snort', e.x, e.y); } } else if (e.s == 1) { e.open = 1; if (e.T > .45) { e.s = 2; e.T = 0; } } else if (e.s == 2) { e.open = 0; e.spikes = 1; e.x += e.d * (9 + rage * 1.5) * DT; if (e.x < left || e.x > right) { e.x = Math.max(left, Math.min(right, e.x)); e.s = 3; e.T = 0; e.spikes = 0; ev(S, 'crash', e.x + e.d, e.y + 1); if (lv > 1) for (let i = 0; i < 1 + lv; i++) spawn(S, { k: 'stone', x: left + rnd(S) * (right - left), y: fl + 10 + i * 2, vx: 0, vy: 0 }); } } else { e.open = 1; e.spikes = 0; if (e.T > 1.6 / Math.sqrt(rage)) { e.s = 0; e.T = 0; } } break;
    case 'king': { // the Hush: hangs in the still air, rains husks, then dives and sticks
      const ph = e.hp > 4 ? 0 : e.hp > 2 ? 1 : 2; if (e.s == 0) { e.open = 0; e.spikes = 0; const cx = (left + right) / 2, a = e.T * (.9 + ph * .25); e.x += (cx + Math.sin(a) * (right - left) * .42 - e.x) * 3 * DT; e.y += (fl + 7.2 + Math.sin(a * 2) * .8 - e.y) * 3 * DT; const n = Math.floor(e.T / (1.5 - ph * .3)); if (n > (e.ch || 0) && e.T < 6) { e.ch = n; if (ph == 1 && n % 2) for (const d of [-1, 0, 1]) spawn(S, { k: 'flame', x: e.x, y: e.y, vx: d * 3.4, vy: 2 }); else if (ph == 2 && n % 3 == 0) spawn(S, { k: 'rocket', x: e.x, y: e.y, d: e.f, home: 1 }); else spawn(S, { k: n % 3 ? 'stone' : 'trundle', x: e.x, y: e.y, vx: 0, vy: 0, d: Math.sign(dxp) || 1 }); ev(S, 'sling', e.x, e.y); } if (e.T > 6.2) { e.s = 1; e.T = 0; ev(S, 'snort', e.x, e.y); } e.f = Math.sign(dxp) || 1; }
      else if (e.s == 1) { e.open = 0; e.x += Math.max(-7, Math.min(7, dxp * 3)) * DT; e.y += (fl + 8.4 - e.y) * 4 * DT; if (e.T > .95) { e.s = 2; e.T = 0; e.vy = 0; } } else if (e.s == 2) { e.spikes = 1; e.vy -= 85 * DT; e.y += e.vy * DT; if (e.y <= fl) { e.y = fl; e.s = 3; e.T = 0; e.spikes = 0; ev(S, 'boom', e.x, e.y); ev(S, 'crash', e.x, e.y); for (const d of [-1, 1]) spawn(S, { k: 'shock', x: e.x + d * 1.4, y: fl, vx: d * (6.5 + ph) }); } } else { e.open = 1; if (e.T > 2.6 - ph * .35) { e.s = 0; e.T = 0; e.ch = 0; } } break; }
  }
  e.x = Math.max(left - .6, Math.min(right + .6, e.x));
}
