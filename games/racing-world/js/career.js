// Career: seasons of 12, 24 or 36 races, money, upgrades, sponsors, rivals. Plus the challenge list. No rendering here.
import { DRIVERS, TRACKS, TRACK_ORDER } from './data.js';
export const EVENTS = [
  { track: 'cahaba', time: 'day',   laps: 6,  name: 'Season Opener 200' },
  { track: 'mesa',   time: 'dusk',  laps: 8,  name: 'Old Mesa 200' },
  { track: 'bowl',   time: 'night', laps: 16, name: 'Saturday Night Brawl' },
  { track: 'gulf',   time: 'dusk',  laps: 7,  name: 'Gulf Sundown 250' },
  { track: 'mesa',   time: 'day',   laps: 9,  name: 'High Noon 250' },
  { track: 'bowl',   time: 'day',   laps: 18, name: 'Iron Matinee' },
  { track: 'cahaba', time: 'dusk',  laps: 7,  name: 'Cahaba Twilight 300' },
  { track: 'mesa',   time: 'night', laps: 10, name: 'Desert Lights 300' },
  { track: 'gulf',   time: 'day',   laps: 8,  name: 'Gulf Coast 400' },
  { track: 'bowl',   time: 'night', laps: 24, name: 'Iron Bowl 250' },
  { track: 'cahaba', time: 'day',   laps: 9,  name: 'Cahaba 400' },
  { track: 'gulf',   time: 'night', laps: 10, name: 'The Big One 500' },
];
// the classic twelve stay as they were; longer seasons tour the other circuits, a new schedule every year
export const LENS = [[12, '12 races'], [24, '24 races'], [36, '36 races']], lenOf = C => C.len || 12; const cal = {};
export function eventsOf(C) { const n = lenOf(C), k = n + '.' + C.year; if (n === 12 && C.year === 1) return EVENTS; if (cal[k]) return cal[k]; const R = seeded(C.year * 131 + n), T = ['day', 'dusk', 'night'], by = {}; for (const id of TRACK_ORDER) (by[TRACKS[id].cls] ||= []).push(id); for (const c in by) by[c] = by[c].map(id => [R(), id]).sort((a, b) => a[0] - b[0]).map(x => x[1]); const seq = ['super', 'inter', 'short', 'inter', 'mile', 'odd', 'short', 'inter', 'super', 'mile', 'inter', 'short'], use = {}, out = []; for (let i = 0; i < n; i++) { const c = i === n - 1 ? 'super' : seq[i % 12], l = by[c], id = i === n - 1 ? 'gulf' : l.filter(x => x !== 'gulf' || c !== 'super')[(use[c] = (use[c] ?? -1) + 1) % (l.length - (c === 'super' ? 1 : 0))], D = TRACKS[id], late = i / n; out.push({ track: id, time: i === n - 1 ? 'night' : R() < .55 ? D.time : T[Math.floor(R() * 3)], laps: Math.max(6, Math.round(D.laps * (.75 + late * .35))), name: i === n - 1 ? 'The Big One 500' : D.event.replace(/^The /, '') }); } return cal[k] = out; }
export const PARTS = [
  { k: 'eng', n: 'Engine', d: 'More power everywhere' },
  { k: 'aero', n: 'Aero', d: 'Stronger pull in the draft' },
  { k: 'sus', n: 'Suspension', d: 'More grip, longer tire life' },
  { k: 'cool', n: 'Cooling', d: 'Push for longer before it boils' },
  { k: 'arm', n: 'Chassis', d: 'Takes bigger hits' },
  { k: 'crew', n: 'Pit crew', d: 'Quicker stops' },
];
export const COST = [12, 20, 32, 48, 70]; // thousands, level 1 to 5
export const upOf = p => ({ P: .978 + .0085 * p.eng, draft: .97 + .02 * p.aero, grip: .985 + .009 * p.sus, wear: 1.08 - .05 * p.sus, heat: 1.15 - .12 * p.cool, armor: 1.1 - .11 * p.arm, crew: 1.12 - .075 * p.crew });
export const newCareer = (num, len = 12) => ({ v: 1, num, len, i: 0, cash: 25, parts: { eng: 0, aero: 0, sus: 0, cool: 0, arm: 0, crew: 0 }, pts: {}, wins: 0, res: [], gr: {}, deal: 0, champs: 0, year: 1 });
export const purse = pos => pos === 1 ? 70 : pos === 2 ? 52 : pos === 3 ? 44 : Math.max(9, 40 - pos * 1.7 | 0);
export const PTS = i => i === 0 ? 40 : Math.max(1, 36 - i);
const seeded = n => { let a = n * 7919 + 17; return () => (a = (a * 16807) % 2147483647) / 2147483647; };
export function deals(C) { // three offers a race, from safe to greedy
  const R = seeded(C.i + C.year * 31 + (+C.num || 1)), riv = Object.entries(C.gr).sort((a, b) => b[1] - a[1])[0], pool = DRIVERS.filter(d => d.num !== C.num), rv = riv ? DRIVERS.find(d => d.num === riv[0]) : pool[Math.floor(R() * pool.length)];
  const safe = [{ t: 'Finish in the top 15', pay: 10, ok: r => r.pos <= 15 }, { t: 'Finish the race', pay: 8, ok: r => r.fin }, { t: 'Gain 3 places', pay: 11, ok: r => r.start - r.pos >= 3 }], mid = [{ t: 'Finish in the top 8', pay: 22, ok: r => r.pos <= 8 }, { t: 'Lead a lap', pay: 20, ok: r => r.led > 0 }, { t: `Beat ${rv.name}`, pay: 18, ok: r => r.beat[rv.num] }, { t: 'Finish with a clean car', pay: 18, ok: r => r.fin && r.dmg < .2 }], big = [{ t: 'Win the race', pay: 55, ok: r => r.pos === 1 }, { t: 'Podium finish', pay: 38, ok: r => r.pos <= 3 }, { t: 'Win a stage', pay: 34, ok: r => r.stageWins > 0 }]; const p = l => l[Math.floor(R() * l.length)]; return [p(safe), p(mid), p(big)];
}
export function settle(C, r) { // r: {order:[num], pos, start, fin, led, dmg, stageWins, stagePts:{num:n}, beat:{}, gr:{num:v}, best}
  const lines = [], d = deals(C)[C.deal] || deals(C)[0], w = purse(r.pos); let cash = w; lines.push(['Prize money', w]); if (d.ok(r)) { cash += d.pay; lines.push(['Sponsor: ' + d.t, d.pay]); } else lines.push(['Sponsor missed: ' + d.t, 0]); if (r.led) { const b = Math.min(12, r.led * 2); cash += b; lines.push([`Led ${r.led} lap${r.led > 1 ? 's' : ''}`, b]); } const fix = Math.round(Math.min(1.4, r.dmg) * 14); if (fix) { cash -= fix; lines.push(['Repairs', -fix]); }
  r.order.forEach((n, i) => C.pts[n] = (C.pts[n] || 0) + PTS(i)); for (const n in r.stagePts) C.pts[n] = (C.pts[n] || 0) + r.stagePts[n]; C.cash = Math.max(0, C.cash + cash); if (r.pos === 1) C.wins++; C.res.push(r.pos); C.i++; C.deal = 0; const g = {}; for (const n in C.gr) if (C.gr[n] * .6 > .12) g[n] = C.gr[n] * .6; for (const n in r.gr) if (r.gr[n] > .15) g[n] = Math.min(1.2, Math.max(g[n] || 0, r.gr[n] * .85)); C.gr = g; return { lines, cash };
}
export const table = C => DRIVERS.map(d => [d, C.pts[d.num] || 0]).sort((a, b) => b[1] - a[1]);
// thresholds are [one star, two stars, three stars]. low: smaller is better
export const CHALLENGES = [
  { id: 'lastfirst', n: 'Last to first', d: 'Two laps at Cahaba Valley, starting dead last.', track: 'cahaba', time: 'day', laps: 2, at: 1, pack: 3, goal: [10, 4, 1], low: 1, u: 'pos', inc: 0 },
  { id: 'smoke', n: 'Through the smoke', d: 'A huge wreck is coming right in front of you. Get through it with the car in one piece.', track: 'gulf', time: 'night', laps: 1, at: .85, pack: 3, goal: [90, 35, 5], low: 1, u: 'dmg', inc: 0, smoke: 1 },
  { id: 'push', n: 'Dancing partners', d: 'Stay glued to the car ahead for as long as you can in one lap. Watch the engine heat.', track: 'gulf', time: 'dusk', laps: 1, at: .5, pack: 2, goal: [10, 18, 26], u: 's', inc: 0 },
  { id: 'fuel', n: 'Running on fumes', d: 'Four laps at Lone Mesa with fuel for three and a half. Draft and lift to make it.', track: 'mesa', time: 'dusk', laps: 4, at: .5, pack: 2, goal: [18, 10, 3], low: 1, u: 'pos', inc: 0, fuel: 3.45 },
  { id: 'wounded', n: 'Wounded', d: 'You lead at the Iron Bowl with a bent race car. Hold them off for five laps.', track: 'bowl', time: 'night', laps: 5, at: 0, pack: 2, goal: [12, 6, 1], low: 1, u: 'pos', inc: 0, dmg: .22 },
  { id: 'brawl', n: 'Short-track brawl', d: 'Six laps at the Iron Bowl from the back. Bumpers are allowed.', track: 'bowl', time: 'day', laps: 6, at: 1, pack: 2, goal: [14, 8, 2], low: 1, u: 'pos', inc: .3 },
  { id: 'hotlap', n: 'Hot lap', d: 'Alone on the track at Lone Mesa. One flying lap against the clock.', track: 'mesa', time: 'day', laps: 1, solo: 1, goal: [1.03, 1.0, .985], low: 1, u: 'lap', inc: 0 },
  { id: 'hated', n: 'Public enemy', d: 'You wrecked everyone last week, and they remember. Three laps at Thunder Gulf.', track: 'gulf', time: 'night', laps: 3, at: .3, pack: 3, goal: [15, 6, 1], low: 1, u: 'pos', inc: 0, hate: 1 },
  { id: 'wrecker', n: 'Demolition', d: 'Collect as many cars as you can in one wreck at Cahaba Valley.', track: 'cahaba', time: 'dusk', big: 1, goal: [5, 10, 15], u: 'cars', inc: 0 },
  { id: 'overtime', n: 'Overtime', d: 'You restart sixth with two laps left and worn tires. Everyone behind you has fresh ones.', track: 'mesa', time: 'night', laps: 2, at: .25, pack: 2, goal: [12, 6, 1], low: 1, u: 'pos', inc: .3, tire: .55 },
];
const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
export const goalText = (c, v) => c.u === 'pos' ? (v === 1 ? 'Win' : `Top ${v}`) : c.u === 'dmg' ? `Under ${v}% damage` : c.u === 's' ? `${v} seconds` : c.u === 'cars' ? `${v} cars` : c.u === 'lap' ? `${v.toFixed(2)} s` : v;
export const valText = (c, v) => c.u === 'pos' ? ord(v) : c.u === 'dmg' ? `${Math.round(v)}% damage` : c.u === 's' ? `${v.toFixed(1)} seconds` : c.u === 'cars' ? `${v} cars` : `${v.toFixed(2)} s`;
export const stars = (c, v, goal = c.goal) => v === null ? 0 : goal.filter(g => c.low ? v <= g + 1e-6 : v >= g).length;
