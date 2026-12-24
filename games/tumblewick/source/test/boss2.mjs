// A careful player: looks a second ahead before every move. Proves each Rainhare boss can be beaten on normal health.
import { buildLevel, newGame, step } from '../src/core.js'; import { LEVELS2 } from '../src/levels2.js'; import { LEVELS3 } from '../src/levels3.js'; const ALL = [...LEVELS2, ...LEVELS3];
const N0 = { l: 0, r: 0, u: 0, d: 0, j: 0, k: 0, jp: 0, rp: 0, tp: 0 };
const cl = o => { if (o === null || typeof o !== 'object') return o; if (Array.isArray(o)) return o.map(cl); if (o instanceof Set) return new Set(o); if (o instanceof Map) return new Map(o); const r = {}; for (const k in o) r[k] = cl(o[k]); return r; };
const copy = G => { const r = {}; for (const k in G) r[k] = k === 'L' ? G.L : k === 'ev' ? [] : cl(G[k]); return r; };
// plan: [dir, jump at frame, second jump at frame, dive at frame, roll]
const PL = []; for (const d of [-1, 0, 1]) for (const [a, b, c, k] of [[-1, -1, -1, 0], [0, -1, -1, 0], [0, 18, -1, 0], [0, -1, 20, 0], [0, 18, 40, 0], [-1, -1, -1, 1], [12, 30, -1, 0]]) PL.push([d, a, b, c, k]);
const inp = (q, f, p) => ({ ...N0, l: q[0] < 0 ? 1 : 0, r: q[0] > 0 ? 1 : 0, j: q[1] >= 0 && f >= q[1] ? 1 : 0, jp: f === q[1] || f === q[2] ? 1 : 0, rp: f === q[3] || q[4] && f === 0 ? 1 : 0, k: q[4] ? 1 : 0, tp: q[5] && f === 0 ? 1 : 0 });
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : [3, 7, 11, 15, 19, 23, 27, 31, 35, 39, 43, 47];
for (const li of only) { const L = buildLevel(ALL[li]); let G = newGame(L), f = 0, hurt = 0; const log = []; const T0 = Date.now(); let plan = null, pf = 0;
  while (G.state === 'play' && f < 60 * 240 && !G.falls) {
    if (!plan || pf % 6 === 0) { let best = -1e9, bq = null, bo = 0; const opts = PL.map(q => [q, 0]); if (L.mouse && G.p.still <= 0 && G.p.scd <= 0) for (const q of PL) if (q[1] < 1 && q[3] < 0) opts.push([[...q, 1], 0]); if (plan) opts.push([plan, pf]);
      for (const [q, o] of opts) { const g = copy(G); let s = 0; for (let i = 0; i < 72; i++) { step(g, inp(q, i + o, g.p)); for (const e of g.ev) { if (e[0] === 'hurt' || e[0] === 'die') s -= 900 - i * 4; if (e[0] === 'bosshit') s += 600 - i * 4; } if (g.p.dead) break; g.ev.length = 0; }
        const b = g.boss, dx = Math.abs(b.x - g.p.x); s -= Math.abs(g.p.x - b.mid) * .6; s -= Math.abs(dx - (b.vul && b.inv <= 0 ? 2 : 5.5)) * (b.vul && b.inv <= 0 ? 3 : 1); if (o) s += .5; if (q[5]) s -= 60; if (s > best) { best = s; bq = q; bo = o; } }
      plan = bq; pf = bo; }
    step(G, inp(plan, pf, G.p)); pf++; f++; for (const e of G.ev) { if (e[0] === 'bosshit') log.push((f / 60).toFixed(0)); if (e[0] === 'hurt') hurt++; } }
  console.log(ALL[li].name.padEnd(16), G.state, (f / 60).toFixed(0) + 's', 'hits at', log.join(), '| hurt', hurt, 'falls', G.falls, '|', G.boss.st, ((Date.now() - T0) / 1000 | 0) + 's cpu'); }
