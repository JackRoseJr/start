// Rivals and the championship.
// A rival's time comes from the stage itself: the quickest line speed each bend allows on this surface with this class
// of car, how fast the car can get from one bend to the next and slow down for it, then how good that driver is there.
import { clamp, mulberry32 } from './util.js';

// all invented. pace: share of a perfect run they give away; likes: surface they are quicker on; steady: how even they are
export const DRIVERS = [
  { name: 'E. Lindqvist', nat: 'SWE', pace: 0, likes: 'snow', steady: .8 }, { name: 'M. Okonjo', nat: 'KEN', pace: .006, likes: 'gravel', steady: .7 },
  { name: 'T. Virtala', nat: 'FIN', pace: .008, likes: 'gravel', steady: .9 }, { name: 'C. Marchetti', nat: 'ITA', pace: .012, likes: 'tarmac', steady: .6 },
  { name: 'S. Hayashida', nat: 'JPN', pace: .02, likes: 'tarmac', steady: .9 }, { name: 'R. Pryce-Owen', nat: 'WAL', pace: .027, likes: 'gravel', steady: .5 },
  { name: 'A. Dufresnoy', nat: 'FRA', pace: .034, likes: 'tarmac', steady: .7 }, { name: 'N. Papadimas', nat: 'GRE', pace: .043, likes: 'gravel', steady: .6 },
  { name: 'J. Halvorsen', nat: 'NOR', pace: .055, likes: 'snow', steady: .8 }, { name: 'L. Quintero', nat: 'CHI', pace: .068, likes: 'gravel', steady: .4 },
  { name: 'B. Ashdown', nat: 'GBR', pace: .085, likes: 'tarmac', steady: .5 },
];
export const LEVELS = { rookie: { name: 'Rookie', k: 1.55 }, club: { name: 'Club', k: 1.34 }, pro: { name: 'Pro', k: 1.19 }, elite: { name: 'Elite', k: 1.07 } };
export const POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

// seconds from the start line to each point of the road for a near-perfect run
export function parTimes(w, cls, car, wxGrip = 1) {
  const n = w.n, DS = 2, g = 9.81, loc = w.loc, grip = (cls.grip || 1) * (car.grip || 1), mass = cls.mass * (car.mass || 1), P = cls.kw * 1000 * (car.kw || 1) * .82, top = cls.top || 55;
  const mu = (loc.mu || .8) * grip * wxGrip * .93, v = new Float32Array(n), T = new Float32Array(n), aero = (cls.aero || 0) * .0006, awd = cls.drive === 'AWD' ? .8 : cls.drive === 'RWD' ? .6 : .52;
  // a driver straightens the road out: bends are taken at their average over some 24 m, cut a little
  for (let i = 0; i < n; i++) { let s = 0, m = 0; for (let k = Math.max(0, i - 6); k <= Math.min(n - 1, i + 6); k++) { s += w.K[k]; m++; } const K = Math.abs(s / m) * .84; v[i] = Math.min(top, K < 1e-4 ? top : Math.sqrt(mu * g / Math.max(1e-4, K - mu * g * aero))); }
  const i0 = w.startIdx, i1 = Math.min(n - 1, w.finishIdx + 4); v[i0] = Math.min(v[i0], 2);
  for (let i = i1 - 1; i >= i0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] * v[i + 1] + 2 * mu * g * .82 * DS));
  for (let i = i0 + 1; i <= i1; i++) { const u = Math.max(2, v[i - 1]), a = Math.max(.2, Math.min(mu * g * awd, P / (mass * u)) - .00042 * 1300 / mass * u * u - .25); v[i] = Math.min(v[i], Math.sqrt(u * u + 2 * a * DS)); T[i] = T[i - 1] + DS / Math.max(1.5, (u + v[i]) / 2); }
  return { T, i0, i1, total: T[Math.min(i1, w.finishIdx)] };
}

export function makeField(par, w, level, seed) {
  const r = mulberry32(seed * 31 + 5), k = (LEVELS[level] || LEVELS.club).k, marks = [w.startS, ...w.splits, w.finishS], surf = w.loc.surface;
  const list = DRIVERS.map((d, id) => { const day = (r() + r() - 1) * .022 * (1.3 - d.steady), f = marks.slice(1).map(() => k * (1 + d.pace * 1.15 + day - (d.likes === surf ? .012 : 0) + (r() + r() - 1) * .02 * (1.4 - d.steady)));
    // a spin or a puncture now and then
    if (r() < .035) f[Math.floor(r() * f.length)] *= 1.12; return { id, ...d, f }; });
  // the time a driver has taken by a distance along the stage
  const at = (d, s) => { let t = 0; for (let k2 = 1; k2 < marks.length; k2++) { const a = marks[k2 - 1], b = Math.min(marks[k2], s); if (b <= a) break; const ia = clamp(Math.round(a / 2), par.i0, par.i1), ib = clamp(Math.round(b / 2), par.i0, par.i1); t += (par.T[ib] - par.T[ia]) * d.f[k2 - 1]; } return t; };
  for (const d of list) d.time = at(d, w.finishS);
  return { list, at,
    place(s, t) { let p = 1, lead = Infinity, ahead = Infinity; for (const d of list) { const q = at(d, s); if (q < t) { p++; if (t - q < ahead) ahead = t - q; } lead = Math.min(lead, q); } return { p, lead: t - lead, ahead: p > 1 ? ahead : 0, of: list.length + 1 }; } };
}
export const order = (rows) => rows.slice().sort((a, b) => a.t - b.t).map((x, i) => ({ ...x, p: i + 1 }));

// ---------- the season ----------
const ROUNDS = [['mon', 'morning'], ['swe', 'noon'], ['ken', 'noon'], ['sar', 'sunset'], ['gre', 'noon'], ['fin', 'summer_sunrise'], ['chl', 'noon'], ['jap', 'autumn_afternoon']];
export const SEASONS = { sprint: { name: 'Sprint', note: '4 rallies, 2 stages each', rounds: [0, 1, 5, 7], stages: 2 }, full: { name: 'Full season', note: '8 rallies, 3 stages each', rounds: [0, 1, 2, 3, 4, 5, 6, 7], stages: 3 } };
export function newSeason(kind, level, car) {
  const k = SEASONS[kind] || SEASONS.sprint; return { v: 1, kind, level, car, round: 0, stage: 0, seed: 1 + Math.floor(Math.random() * 1e6), rounds: k.rounds.map((r) => ({ loc: ROUNDS[r][0], times: { night: k.stages > 2 }, tod: ROUNDS[r][1], n: k.stages })), rally: {}, points: {}, results: [], done: false };
}
export const stageOf = (S) => { const R = S.rounds[S.round]; return R && { ...R, stage: (S.stage * 2 + S.seed) % 6, tod: S.stage === R.n - 1 && R.n > 2 && S.round % 2 === 1 ? 'night' : S.stage === 0 ? 'auto' : R.tod, final: S.stage === R.n - 1 }; };
// add a finished stage; at the end of a rally hand out the points
export function record(S, field, mine) {
  for (const d of field.list) S.rally[d.id] = (S.rally[d.id] || 0) + d.time; S.rally.me = (S.rally.me || 0) + mine;
  const rally = rallyTable(S); let ended = false; S.stage++;
  if (S.stage >= S.rounds[S.round].n) { ended = true; rally.forEach((x) => { S.points[x.id] = (S.points[x.id] || 0) + (POINTS[x.p - 1] || 0); }); S.results.push({ loc: S.rounds[S.round].loc, p: rally.find(x => x.id === 'me').p }); S.rally = {}; S.stage = 0; S.round++; if (S.round >= S.rounds.length) S.done = true; }
  return { rally, ended };
}
const who = (id) => id === 'me' ? { name: 'You', nat: '' } : DRIVERS[id];
export const rallyTable = (S) => order(Object.entries(S.rally).map(([id, t]) => ({ id, ...who(id), t })));
export const pointsTable = (S) => { const ids = ['me', ...DRIVERS.map((_, i) => i)]; return ids.map(id => ({ id: String(id), ...who(id), pts: S.points[id] || 0 })).sort((a, b) => b.pts - a.pts || (a.id === 'me' ? -1 : b.id === 'me' ? 1 : a.id - b.id)).map((x, i) => ({ ...x, p: i + 1 })); };
