// Runs the later chapters: turns each mission row in chapters.js into a cutscene and playable steps.
import { CHAPTERS } from './chapters.js';
import { AREA, SCENES } from './script.js';
import { STORY } from './story.js';
import { photoOf, NICE } from './side.js';
const A = k => { if (!AREA[k] && !STORY.places[k]) console.warn('unknown place', k); return AREA[k] || STORY.places[k] || AREA.cap; }, SLOW = { bus: 1.35, truck: 1.45, firetruck: 1.3, boxtruck: 1.2, van: 1.15, ambulance: 1.02, hearse: 1.05, pickup: 1.05, wagon: 1.05, limo: 1.05, sport: .93, bike: .92 };
const ROOM = { opal: ['diner', [0, -1.7, 0], [.3, .75, 185]], buck: ['garage', [-1.2, -.2, 60], [1.3, 1, 235]], dee: ['radio', [-.5, -1, 20, 'sit_idle'], [1.6, 1.1, 225]], june: ['hospital', [0, .2, 30], [1.8, 1.2, 230]], ray: ['union', [0, -1.3, 0], [.6, 1.2, 195]], dobbs: ['court', [1.2, .2, 250], [-1, .9, 80]], mabel: ['bar', [-1.4, .2, 60], [1, .8, 250]], duke: ['bar', [-1.4, .2, 60], [1, .8, 250]], cutter: ['gym', [.2, .2, 60], [1.9, 1.2, 235]] };
const PAT = [['wide', 'cu:W', 'push:G'], ['two:G,W', 'ots:G,W', 'cu:G'], ['cu:G', 'two:G,W', 'low:G'], ['ots:W,G', 'cu:W', 'push:G'], ['low:G', 'cu:W', 'two:G,W'], ['push:G', 'ots:G,W', 'cu:G']], ACTS = ['talk_gestures', 'point', 'put_down', 'laugh', 'look_around', 'wave', null], WACT = [null, 'thumbs_up', 'look_around', null, 'talk_gestures'], HRS = [8, 10.5, 13, 16, 18, 20.5, 22.5];
function scene(row, c, i) {
  const [, g, talk] = row, R = ROOM[g], L = talk.split(' / ').map(q => q.startsWith('w:') ? ['wade', q.slice(2)] : [g, q]), k = c * 16 + i, out = i % 4 === 3 && g !== 'dee', P = PAT[k % 6], shots = [];
  L.forEach(([w, t], j) => { let f = P[j % 3]; if (j > 2) f = w === 'wade' ? 'cu:W' : 'cu:G'; if (j < 3 && f.startsWith('cu:') && f.slice(3) !== (w === 'wade' ? 'W' : 'G')) f = 'cu:' + (w === 'wade' ? 'W' : 'G'); if (out && f === 'wide') f = 'two:G,W'; const a = w === 'wade' ? WACT[(k + j) % 5] : ACTS[(k * 3 + j) % 7], s = { c: f.replace(/G/g, g).replace(/W/g, 'wade'), say: [w, t] }; if (a && !(w !== 'wade' && R[1][3] && a === 'laugh')) s.act = [[w, a]]; shots.push(s); });
  const cast = out ? { [g]: [-.9, 0, 80, 'idle'], wade: [.9, .2, 265, 'idle'] } : { [g]: R[1], wade: [...R[2]] }; if (!out && i % 5 === 0) { cast.wade[0] += 2; cast.wade[1] += 1.2; shots.unshift({ c: 'wide', d: 2.2, act: [['wade', 'walk', R[2][0], R[2][1]]] }); }
  const s = { hour: HRS[(k * 2 + 1) % 7], cast, shots, pack: `c${c + 1}_${i >> 2}` }; if (out) { s.at = STORY.places[STORY.people[g].at]; s.side = 1; s.cars = { t: [['pickup', 'wagon', 'suv', 'sedan'][k % 4], 3.4, 4.6, 90, null, null] }; } else s.at = 'room:' + R[0]; return s;
}
const AT = r => STORY.places[STORY.people[r[1]].at];
async function step(m, S, row, last) {
  const w = S.trim().split(/\s+/), k = w[0], tag = AT(row);
  if (k === 'drive') { const c = await m.getIn(w[1], tag, `Get in the ${NICE[w[1]] || 'truck'}`), L = w[2].split('>'), f = (+w[3] || 1) * (SLOW[w[1]] || 1); m.guard(() => c.dead, 'You lost the ride'); m.G.mission.time = 8; for (let i = 0; i < L.length; i++) { const q = m.spot(...A(L[i])); m.G.mission.time += Math.round(m.travel(q, .98 * f)); await m.go(q, L.length > 1 ? `Stop ${i + 1} of ${L.length}` : 'Get there in time', { car: c, r: 7, stop: 1 }); m.snd.ding(); } }
  else if (k === 'race') { const c = await m.getIn(w[1], tag, `Get in the ${NICE[w[1]]}`), n = +w[4] || 3; await m.race(c, w[2].split('>').map(A), { rivals: Array.from({ length: n }, (_, i) => i % 3 === 2 && w[1] !== 'bike' ? 'muscle' : w[1]), k: +w[3] || .93 }); }
  else if (k === 'steal') { const c = await m.getIn(w[1], A(w[2]), `Take the ${NICE[w[1]] || 'truck'}`); if (+w[4]) m.stars(+w[4]); m.guard(() => c.dead, 'It is scrap'); await m.go(A(w[3]), +w[4] ? 'Lose the law, then bring it in' : 'Bring it in', { car: c, r: 7, clean: 1, stop: 1 }); if (c.hp < 25) throw 'Too banged up to be any use'; }
  else if (k === 'chase') { const n = +w[3] || 1; if (!m.G.P.car) { m.objective('Get in a car'); await m.wait(() => m.G.P.car); } for (let i = 0; i < n; i++) await m.chase(w[1], m.near(A(w[2]), 60, 260), { color: 0x17181a, armor: n > 1 ? 1.05 : .8, k: n > 1 ? .8 : .86, text: n > 1 ? `Wreck them: ${i} of ${n}` : `Stop the ${NICE[w[1]] || 'truck'}` }); }
  else if (k === 'brawl') { const q = m.spot(...A(w[2])); if (m.dist(q, m.G.P) > 45) await m.go(q, 'Go and find them', { r: 9 }); await m.brawl(m.G.P, +w[1], { text: 'Win the fight', boss: w[3] }); }
  else if (k === 'tail') await m.tail(w[1], A(w[2]), A(w[3]), { text: `Follow the ${NICE[w[1]] || 'truck'}. Keep back.`, color: w[1] === 'limo' ? 0x0a0b0d : undefined });
  else if (k === 'lose') { m.stars(+w[1]); m.objective('Lose the law'); await m.wait(() => !m.G.stars); await m.go(A(w[2]), 'Now go and lie low', { r: 6 }); }
  else if (k === 'run') { m.stars(0); m.hunters(+w[2] || 2, 'sedan', 0x0c0c0e); await m.go(A(w[1]), 'Get there in one piece', { r: 7 }); }
  else if (k === 'rescue') { const c = await m.getIn(w[1], tag, `Get in the ${NICE[w[1]] || 'truck'}`), n = +w[2], f = SLOW[w[1]] || 1; m.guard(() => c.dead, 'The ride is wrecked'); m.G.mission.time = 15; for (let i = 0; i < n; i++) { const q = m.near(A(w[3]), 40, 420), p = [0, 1].slice(0, w[1] === 'bus' || w[1] === 'van' ? 2 : 1).map(j => m.stander(q, j, { hands: 1 })); m.G.mission.time += Math.round(m.travel(q, 1.1 * f)) + 5; await m.go(q, `Pick them up: ${i} of ${n} stops`, { car: c, r: 7, stop: 1 }); p.forEach(o => o.remove()); m.snd.door(); } const h = m.spot(...A(w[4])); m.G.mission.time += Math.round(m.travel(h, 1.1 * f)); await m.go(h, 'Take them where they are going', { car: c, r: 7, stop: 1 }); }
  else if (k === 'climb') { const c = await m.getIn(w[1], tag, `Get in the ${NICE[w[1]]}`); m.guard(() => c.dead, 'That climb is over'); m.toast('Go!'); await m.go(A(w[2]), 'Get to the top in time', { car: c, r: 8, time: true, k: +w[3] || .9 }); }
  else if (k === 'photo') { await m.go(A(w[2]), 'Find the right spot', { r: 10 }); const [t, n] = photoOf(m, w[1]); await m.photo(t, n); }
  else if (k === 'stunt') await m.stunt(w[1], A(w[2]), +w[3]);
  else if (k === 'grab') await m.grab(+w[1], A(w[2]), w[3]);
  else if (k === 'smash') { const q = m.spot(...A(w[2])); await m.go(q, 'Go where the trouble is', { r: 30 }); await m.smash(+w[1]); }
  else if (k === 'hold') await m.hold(+w[1], +w[2]);
  else if (k === 'guard') { const q = m.spot(...A(w[2])); if (m.dist(q, m.G.P) > 40) await m.go(q, 'Get there first', { r: 8, stop: 1 }); await m.defend(+w[3], +w[1]); }
}
let i0 = 0; for (const [c, [title, rows]] of CHAPTERS.entries()) { if (!rows.length) { STORY.missions.forEach((q, i) => { q.ch = c; q.chapter = title; q.id = 'm' + (i + 1); }); continue; } rows.forEach((row, i) => { const id = `c${c + 1}m${i + 1}`, n = STORY.missions.length, last = c === CHAPTERS.length - 1 && i === rows.length - 1; SCENES[id] = scene(row, c, i); STORY.missions.push({ name: row[0], who: row[1], pay: 1500 + (n - 16) * 55, ch: c, chapter: title, id, first: i === 0, last, async run(m) { await m.scene(id); for (const s of row[3].split(';')) await step(m, s, row); if (last) { await m.scene('epilogue'); m.credits(); } } }); }); }
export { CHAPTERS };
