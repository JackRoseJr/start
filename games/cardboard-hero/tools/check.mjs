// Plays every level with the real rules (../sim.js): spreads out over everywhere the hero can get to, and reports
// whether he can post himself, and touch every star and roll of tape. The three arena bosses are fought by small bots.
// node check.mjs            all levels
// node check.mjs all 60 mirror  the same levels in the mirror world
// node check.mjs 5,6 60     levels 5 and 6, up to 60 seconds of searching each
import fs from 'fs';
const load = async f => import('data:text/javascript;base64,' + fs.readFileSync(new URL('../' + f, import.meta.url)).toString('base64'));
const { Sim, T, FK, mirror } = await load('sim.js'), { LEVELS: ALL } = await load('levels.js'), LEVELS = process.argv.includes('mirror') ? ALL.map(mirror) : ALL;
const only = process.argv[2] && process.argv[2] !== 'all' ? process.argv[2].split(',').map(n => n - 1) : LEVELS.map((_, i) => i), LIM = +(process.argv[3] || 60);
const ACTS = []; for (const d of [1, -1, 0]) for (const j of [0, 1]) for (const f of [null, ...FK]) ACTS.push([d, j, f]);
function explore(d, lim) {
  const s = new Sim(d), seen = new Set(), count = new Map(), Q = []; const got = new Set(); let win = null, n = 0; const all = s.get.length;
  const push = o => { const c = (s.me.x / T | 0) * 1000 + (s.me.y / T | 0), k = (count.get(c) || 0) + 1; count.set(c, k); const b = Math.min(399, k + (s.t / 6 | 0)); (Q[b] ||= []).push(o); if (b < lo) lo = b; }; let lo = 0; push({ a: s.snap() }); const t0 = Date.now(); let far = 0;
  while (Date.now() - t0 < lim * 1000 && !(win && got.size === all)) {
    lo = 0; while (lo < 400 && !(Q[lo] && Q[lo].length)) lo++; if (lo >= 400) break; const L = Q[lo], i0 = Math.random() * L.length | 0, o = L[i0]; L[i0] = L[L.length - 1]; L.pop(); n++;
    for (const act of ACTS) {
      const [dir, j, f] = act; s.load(o.a); if (f && !s.fold(f)) continue; s.in.mx = dir; s.in.hit = !!j && !o.a.jump; s.in.jump = !!j; for (let i = 0; i < 14 && s.run && !s.S.dead; i++) s.step(1 / 120);
      s.get.forEach((g, i) => { if (g.got && !s.S.dead) got.add(i); g.got = false; }); if (s.S.dead) continue; if (!s.run) { if (!win || s.t < win.t) win = { t: s.t, o, act }; continue; }
      const { me, S, boss: b } = s; far = Math.max(far, me.x / T); const key = `${me.x / 32 | 0},${me.y / 32 | 0},${S.f[0]},${Math.round(me.vx / 260)},${Math.round(me.vy / 420)},${s.plates.map(p => +p.on).join('')},${s.walls.map(p => +p.solid).join('')},${s.floors.map(p => +p.torn).join('')},${s.planks.length || s.crush.length || s.planes.length ? (s.t * 3 | 0) % 9 : 0},${b ? b.st + (b.x / T | 0) : ''}`; if (seen.has(key)) continue; seen.add(key); push({ a: s.snap(), pa: o, act });
    }
  }
  const path = []; if (win) { path.push(win.act); for (let z = win.o; z.act; z = z.pa) path.push(z.act); path.reverse(); } return { win: win && win.t, path, miss: s.get.filter((_, i) => !got.has(i)).map(q => `${q.k} at ${q.cx},${s.W.h - 1 - q.cy}`), far, n };
}
const BOTS = {
  stapler(s, m) { const { me, S, boss: b } = s, dx = b.x - me.x, ad = Math.abs(dx); if (b.done) return { f: 'hero', d: Math.sign(s.goal.x - me.x) }; if (b.st === 'jam') { if (S.f !== 'hero') return { f: 'hero' }; return { d: Math.sign(dx), j: ad < 260 && ad > 40 ? 1 : ad <= 40 ? 0 : 0 }; } if (b.st === 'sleep') return { d: 1 }; if (b.st === 'ouch' || b.st === 'look') return { f: 'hero', d: ad < 420 ? -Math.sign(dx) : 0 }; return { f: 'flat', d: 0 }; },
  dispenser(s) { const { me, S, boss: b } = s; if (b.done) return { f: 'hero', d: Math.sign(s.goal.x - me.x), j: 0 }; if (b.st === 'sleep') return { d: 1 }; const free = s.plates.map((p, i) => [p, b['p' + i]]).filter(q => !q[1]).map(q => q[0]).sort((p, q) => Math.abs(p.x - me.x) - Math.abs(q.x - me.x))[0]; if (!free) return { f: 'box', d: 0 }; const side = me.x < free.x ? -1 : 1, spot = free.x + side * 84, off = spot - me.x; if (Math.abs(off) > 20) return { f: 'box', d: Math.sign(off) }; return Math.abs(b.x - free.x) < 92 ? { f: 'box', d: -side } : { f: 'box', d: 0 }; },
  cat(s) { const { me, S, boss: b } = s, dx = b.x - me.x, ad = Math.abs(dx), mid = s.W.w * T / 2; if (b.done) return { f: 'hero', d: Math.sign(s.goal.x - me.x) }; if (b.st === 'sleep') return { d: 1 }; if (b.st === 'curious') return { f: Math.abs(mid - me.x) < 60 ? 'box' : 'hero', d: Math.abs(mid - me.x) < 30 ? 0 : Math.sign(mid - me.x) }; if (b.st === 'ready' || b.st === 'swipe') return { f: 'flat', d: 0 }; if (b.st === 'rest') return { f: 'roll', d: Math.sign(dx) }; if (b.st === 'ouch') return { f: 'roll', d: me.x < mid ? 1 : -1 }; s.go = b.st === 'aim' && b.t < .1 ? (me.x < mid ? 1 : -1) : s.go || 1; return { f: 'roll', d: b.st === 'aim' && b.t < .5 ? 0 : s.go }; },
};
function fight(d) { const s = new Sim(d), bot = BOTS[d.boss]; let hold = 0; while (s.run && s.t < 240) { const a = bot(s); if (a.f && a.f !== s.S.f) s.fold(a.f); s.in.mx = a.d || 0; s.in.hit = !!a.j && !hold; hold = s.in.jump = !!a.j; s.step(1 / 120); if (s.S.dead) { s.t += .8; s.spawn(); } } return { win: s.run ? 0 : s.t, deaths: s.deaths, hp: s.boss.hp }; }
let bad = 0, sum = 0; for (const i of only) { const d = LEVELS[i]; let line = `${i + 1}. ${d.name}: `; const r = explore(d, BOTS[d.boss] ? 14 : LIM); if (BOTS[d.boss]) { const z = fight(d); r.win = z.win; line += z.win ? `boss beaten in ${z.win.toFixed(1)} s with ${z.deaths} falls` : `BOSS NOT BEATEN (${z.hp} left, ${z.deaths} falls)`; } else line += r.win ? `finished in ${r.win.toFixed(1)} s` : `NOT FINISHED, got to column ${r.far.toFixed(0)} of ${d.map[0].length}`; sum += r.win || 0; if (!r.win || r.miss.length) bad++; console.log(`${line} (par ${d.par}); ${r.miss.length ? 'CANNOT REACH ' + r.miss.join(', ') : 'all stars and tape reachable'}`); if (process.argv.slice(4).find(q => q !== 'mirror')) fs.writeFileSync(process.argv.slice(4).find(q => q !== 'mirror') + i + '.json', JSON.stringify(r.path)); }
console.log(bad ? bad + ' levels need work' : 'All good', '- finishing times add up to', (sum / 60).toFixed(1), 'minutes');
