/* Patch 2.1: a hundred quality-of-life improvements. Helpers for saving, travel, missions, menus and comfort. */

/* ---- options that belong to the player rather than to one save ---- */
const OPTKEY = 'wick-long-dusk-options', OWN = ['diff', 'time', 'day']; // these three stay with each save
const readShared = () => { try { const o = JSON.parse(localStorage.getItem(OPTKEY)); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
function shareOpts(s) { const o = readShared(), f = fresh().opts; for (const k in o) if (k in f && !OWN.includes(k)) s.opts[k] = o[k]; return s; }
function keepOpts() { const o = { ...S.opts }; for (const k of OWN) delete o[k]; try { localStorage.setItem(OPTKEY, JSON.stringify(o)); } catch (e) { } }

/* ---- save slots ---- */
const BACK = 'wick-long-dusk-backup'; let saveWarned = false, quitting = false, autoT = 0;
function stash(n) { try { const d = localStorage.getItem(STORE[n]); if (d) localStorage.setItem(BACK, d); } catch (e) { } } // keeps the last save that was replaced or deleted
function readBack() { try { const d = JSON.parse(localStorage.getItem(BACK)); return d && d.v === 1 ? d : null; } catch (e) { return null; } }
function writeSlot(n, d) { try { localStorage.setItem(STORE[n], JSON.stringify({ ...d, slot: n })); return true; } catch (e) { return false; } }
const ago = t => { if (!t) return ''; const m = Math.floor((Date.now() - t) / 6e4), d = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / 864e5 + .5); return m < 2 ? 'just now' : m < 60 ? m + ' minutes ago' : d < 1 ? 'today' : d < 2 ? 'yesterday' : d + ' days ago'; };
const played = s => { const m = Math.floor((s.time || 0) / 60); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + m % 60 + ' min'; };
function saveNow() { if (save()) toast('Game saved.'); else cannotSave(true); }
function cannotSave(again) { if (saveWarned && !again) return; saveWarned = true; toast('This browser is not keeping saves. Copy a save code from the menu instead.'); }
/* Saves on the way out as well: closing the tab, switching away or locking a phone. */
const leaving = () => { if (mode === 'field' && !busy && !race && !whack && S.flags.pim) save(); };
addEventListener('pagehide', leaving); document.addEventListener('visibilitychange', () => { if (document.hidden) leaving(); });
async function toTitle() { busy++; whack = null; race = null; save(); await iris(false); busy--; H.length = 0; lib('back', { show: true }); title(); Snd.play('town'); await iris(true); }

/* ---- quick travel ---- */
const lampSpot = l => { for (let a = 0; a < 12; a++) { const x = l.x + Math.sin(a * TAU / 12 + .8) * 1.15, z = l.z + Math.cos(a * TAU / 12 + .8) * 1.15, s = surface(x, z, l.y + .1, .3); if (s && s.y > .05 && !s.raft && Math.abs(s.y - l.y) < .3 && !L.solids.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2] + .25)) return [x, z, Math.atan2(l.x - x, l.z - z)]; } return null; };
async function hop(fn) { await iris(false, .3); await fn(); mood(); hud(); await iris(true, .3); save(); }
async function travel() {
  const lit = L.lamps.filter(l => l.on && lampSpot(l)), items = [{ label: 'Return to the last lamp', tip: `Back to where you last rested, in ${AREAS[S.lamp.area].name}.` }, { label: 'Hop to another lamp here', note: lit.length + ' lit', tip: 'Any lit lamp in this place.', off: lit.length < 2 && 'You need two lit lamps in this place.' }, { label: 'I am stuck', tip: 'Go back to where you came in.' }];
  const i = await choose({ title: 'Quick travel', cancel: true, items }); if (i < 0) return false;
  if (i === 0) await hop(() => { const c = S.lamp; if (c.area !== L.id) { load(c.area, c.x, c.z, c.f); Snd.play(AREAS[c.area].music); } else place(c.x, c.z, c.f); });
  if (i === 1) { const near = lit.map(l => ({ l, d: Math.hypot(l.x - P.x, l.z - P.z) })).sort((a, b) => a.d - b.d), j = await choose({ title: 'Which lamp?', cancel: true, place: 'low', items: near.map(({ d }, n) => ({ label: 'Lamp ' + (n + 1), note: d < 2.5 ? 'You are here' : Math.round(d) + ' steps' })), focus: n => lookAt(near[n].l.x, near[n].l.z) }); lookAt(); if (j < 0) return false; await hop(() => place(...lampSpot(near[j].l))); }
  if (i === 2) await hop(() => { if (!L.A.inside && L.id === 'town' && !S.flags.pim) place(...fresh().pos); else place(...L.A.enter); });
  return true;
}

/* ---- side missions: who gives them, where to go next and what is left ---- */
const npcAt = (a, id) => { const n = AREAS[a].npcs.find(n => n.id === id); return { a, x: n.x, z: n.z }; }, bossAt = a => ({ a, x: AREAS[a].boss.x, z: AREAS[a].boss.z }), spotAt = (a, id) => { const s = AREAS[a].spots.find(s => s.id === id); return s ? { a, x: s.x, z: s.z } : null; };
const closest = list => list.filter(Boolean).sort((p, q) => (p.a === L.id ? 0 : 1) - (q.a === L.id ? 0 : 1) || Math.hypot(p.x - P.x, p.z - P.z) - Math.hypot(q.x - P.x, q.z - P.z))[0] || null;
const strewn = (key, got) => Object.keys(AREAS).filter(a => S.open.includes(a) || a === L.id).flatMap(a => (AREAS[a][key] || []).map(([x, z], i) => got.includes(a + i) ? null : { a, x, z })).filter(Boolean);
const picks = (a, ids) => ids.filter(i => !S.flags[i]).map(i => spotAt(a, i)), tick = (ok, t) => (ok ? '✓ ' : '○ ') + t;
const penned = () => [0, 1, 2, 3, 4].filter(i => S.flags['sheep' + i]).length, MAILTO = [['dot', 'town', 'Dot'], ['clam', 'isle', 'Clement'], ['grit', 'quarry', 'Foreman Grit'], ['norbert', 'heights', 'Norbert']];
const three = (a, who, ids, name) => ({ who, a, ready: () => ids.every(i => S.flags[i]), aim: () => closest(picks(a, ids)), list: () => ids.map((i, n) => tick(S.flags[i], `${name} ${n + 1}`)) });
const MISSION = {
  'Gone Geraldless': { who: 'tam', a: 'town', ready: () => S.bag.geraldTmp > 0, aim: () => ({ a: 'marsh', x: AREAS.marsh.gerald[0], z: AREAS.marsh.gerald[1] }), list: () => [tick(S.bag.geraldTmp, 'Find Gerald'), tick(0, 'Take him to Tam')] },
  'Cucumbers at Large': { who: 'fennel', a: 'town', ready: () => S.pickles.length >= 5, aim: () => closest(strewn('pickles', S.pickles)), list: () => [['town', 2], ['marsh', 1], ['isle', 2]].map(([a, n]) => { const c = S.pickles.filter(p => p.startsWith(a)).length; return tick(c >= n, `${AREAS[a].name}: ${c} of ${n}`); }) },
  'Glim Dash': { who: 'zip', a: 'isle', aim: () => npcAt('isle', 'zip') },
  'The Trouser Incident': { who: 'clam', a: 'isle', ready: () => S.flags.goose, aim: () => bossAt('isle'), list: () => [tick(S.flags.goose, 'Beat Baron Honkington'), tick(0, 'Return the trousers')] },
  'The Odd Socks': { who: 'argyle', a: 'town', ready: () => S.socks.length >= [7, 14, 21][S.flags.sockTier || 0], aim: () => closest(strewn('socks', S.socks)), list: () => Object.keys(AREAS).filter(a => AREAS[a].socks).map(a => { const c = S.socks.filter(p => p.startsWith(a)).length; return tick(c >= 3, `${AREAS[a].name}: ${c} of 3`); }) },
  'Gone Fishing': { a: 'town', aim: () => spotAt(L.id === 'heights' ? 'heights' : 'town', L.id === 'heights' ? 'rod2' : 'rod') },
  'Post Haste': { who: 'penny', a: 'town', when: () => S.flags.won, ready: () => MAILTO.every(([k]) => S.flags['mail_' + k]), aim: () => closest(MAILTO.filter(([k]) => !S.flags['mail_' + k]).map(([k, a]) => npcAt(a, k))), list: () => MAILTO.map(([k, a, n]) => tick(S.flags['mail_' + k], `${n}, in ${AREAS[a].name}`)) },
  'Rock Concert': { ...three('quarry', 'grit', ['peb1', 'peb2', 'peb3'], 'Pebble') },
  'Counting Sheep': { who: 'nana', a: 'nap', ready: () => penned() === 5, aim: () => ({ a: 'nap', x: AREAS.nap.pen[0], z: AREAS.nap.pen[1] }), list: () => [tick(penned() === 5, `Sheep in the pen: ${penned()} of 5`)] },
  'Step Right Up': { who: 'marzi', a: 'fair', aim: () => closest([['whack', 'molly'], ['striker', 'barry'], ['ducks', 'quill']].filter(([k]) => !S.fairWins[k]).map(([, n]) => npcAt('fair', n))), list: () => [['whack', 'Score 12 bonks with Molly'], ['striker', 'Ring Big Barry\'s bell'], ['ducks', 'Cheer a duck home with Quill']].map(([k, t]) => tick(S.fairWins[k], t)) },
  'The Show Must Go On': { who: 'marzi', a: 'fair', aim: () => bossAt('fair') },
  'Rent Is Too Crab': { who: 'pinch', a: 'town', when: () => S.flags.fin, on: () => S.flags.rentJob, aim: () => npcAt('town', 'pinch') },
  'The Last Straw': { who: 'tim', a: 'larder', ready: () => S.stats.puzzles >= 3, aim: () => closest(Object.keys(AREAS).filter(a => S.open.includes(a)).flatMap(a => (AREAS[a].gates || []).filter(g => !S.flags['g_' + a + g[4]]).map(g => ({ a, x: (g[0] + g[2]) / 2, z: (g[1] + g[3]) / 2 })))), list: () => Object.keys(AREAS).flatMap(a => (AREAS[a].gates || []).map(g => tick(S.flags['g_' + a + g[4]], `The gate in ${AREAS[a].name}`))) },
  'The Long Stair': { a: 'nap', when: () => S.flags.dawn, aim: () => spotAt('nap', 'stair') },
  'Home Sweet Lamp': { a: 'town', aim: () => spotAt('town', 'homedoor'), list: () => Object.keys(FURN).map(k => tick(S.furn.includes(k), FURN[k][0])) },
  'Toast of the Town': { who: 'bap', a: 'crumb', ready: () => S.flags.toaster, aim: () => bossAt('crumb'), list: () => [tick(S.flags.toaster, 'Beat Sir Popsalot'), tick(0, 'Tell Bap')] },
  'Proof of Dough': three('crumb', 'rye', ['bun1', 'bun2', 'bun3'], 'Bun'),
  'One of a Pair': { who: 'place', a: 'lost', ready: () => S.flags.sole, aim: () => bossAt('lost'), list: () => [tick(S.flags.sole, 'Beat the Lost Sole'), tick(0, 'Tell Miss Place')] },
  'Finders Keepers': three('lost', 'odd', ['thing1', 'thing2', 'thing3'], 'Lost thing'),
  'Something New On': { who: 'mumbles', a: 'static', ready: () => S.flags.rerun, aim: () => bossAt('static'), list: () => [tick(S.flags.rerun, 'Switch off the Rerun'), tick(0, 'Tell DJ Mumbles')] },
  'Good Reception': three('static', 'enna', ['aer1', 'aer2', 'aer3'], 'Aerial'),
  'Royal Pardon': { who: 'crane', a: 'paper', ready: () => S.flags.crease, aim: () => bossAt('paper'), list: () => [tick(S.flags.crease, 'Beat Queen Crease'), tick(0, 'Tell Sir Crane')] },
  'Colour Me In': three('paper', 'doodle', ['cray1', 'cray2', 'cray3'], 'Crayon'),
  'The Business with the Gull': { a: 'isle', when: () => S.flags.fin && S.flags.tolliver, aim: () => spotAt('isle', 'gullspot') }
};
const begun = q => MISSION[q.n].on ? MISSION[q.n].on() : q.on, canStart = q => !q.done && !begun(q) && S.open.includes(MISSION[q.n].a) && (!MISSION[q.n].when || MISSION[q.n].when()) && !!S.flags.oona;
const handIn = q => { const m = MISSION[q.n]; return !q.done && begun(q) && !!m.ready && !!m.ready(); };
function missionAim(n) { const m = MISSION[n], q = jobs().find(q => q.n === n); return !m || !q || q.done ? null : m.who && (handIn(q) || !begun(q)) ? npcAt(m.a, m.who) : m.aim(); }
/* '!' for somebody with a new mission, '?' for somebody waiting on you. */
function markFor(id, js = jobs()) {
  if (S.flags.mailJob && MAIL[id] && !S.flags['mail_' + id]) return '?'; let r = '';
  for (const q of js) { const m = MISSION[q.n]; if (m.who !== id) continue; if (handIn(q)) return '?'; if (canStart(q)) r = '!'; } return r;
}
let markT = 0; const pins = [];
function tickMarks(dt) {
  if ((markT -= dt) <= 0) { markT = .5; const js = jobs(); for (const n of L.npcs) n.mark = markFor(n.id, js); }
  const show = mode === 'field' && !busy && !race && !whack && S.opts.marks ? L.npcs.filter(n => n.mark && target?.o !== n) : [];
  while (pins.length < show.length) { const e = document.createElement('b'); e.className = 'who'; $('marks').append(e); pins.push(e); }
  pins.forEach((e, i) => { const n = show[i]; e.hidden = !n; if (n) { if (e.textContent !== n.mark) { e.textContent = n.mark; e.classList.toggle('wait', n.mark === '?'); } pin(e, _s.set(n.x, n.m.position.y + 1.75 + Math.sin(clock * 3 + n.x) * .06, n.z)); } });
}
/* What is still to be found in one place. */
function leftIn(a) {
  const A = AREAS[a], f = S.flags, rows = [], add = (n, got, all) => { if (all) rows.push([n, got, all]); };
  add('Chests', A.chests.filter(c => S.opened.includes(c.id)).length, A.chests.length); add('Lamps', A.lamps.filter(l => l.lit || f['lamp_' + l.id] || (f.won && l.id === 'l1')).length, A.lamps.length); if (A.socks && f.sockJob) add('Odd socks', S.socks.filter(s => s.startsWith(a)).length, A.socks.length);
  if (A.pickles && f.pickleJob) add('Pickles', S.pickles.filter(p => p.startsWith(a)).length, A.pickles.length); const signs = (A.spots || []).filter(s => SIGNS[s.id]); add('Signs read', signs.filter(s => S.signs.includes(s.id)).length, signs.length); if (A.boss) add('Bosses beaten', f[A.boss.id] ? 1 : 0, 1);
  const js = jobs().filter(q => MISSION[q.n].a === a && (q.done || begun(q) || canStart(q))); add('Side missions', js.filter(q => q.done).length, js.length); return rows;
}
const leftCount = a => leftIn(a).reduce((n, [, g, t]) => n + t - g, 0);
async function leftPage() { const a = L.A.inside ? 'town' : L.id, r = leftIn(a), n = leftCount(a); await choose({ title: 'Left to find here', text: [AREAS[a].name + (n ? `: ${n} thing${n > 1 ? 's' : ''} to go.` : ': you have found everything there is.'), ...r.map(([t, g, all]) => tick(g >= all, `${t}: ${g} of ${all}`))], items: [{ label: n ? 'On it' : 'Marvellous' }] }); }

/* Main-story bosses and the level at which they are a fair fight. */
const FAIR = [['shears', 3], ['snuffer', 5], ['fork', 8], ['nimbus', 9], ['yawn', 11], ['tock', 13], ['snowman', 14], ['threeam', 16], ['landlord', 14], ['blanc', 15]];
function levelHint() { const f = S.flags, b = FAIR.find(([k]) => !f[k]); if (!b || !f.oona) return ''; return `Next big fight: ${FOE[b[0]].name}. Level ${b[1]} or so is comfortable. You are level ${S.lvl}.`; }

async function questLog() {
  let at = 0; for (; ;) {
    const js = jobs(), on = js.filter(q => begun(q) && !q.done), done = js.filter(q => q.done), can = js.filter(canStart), later = js.length - on.length - done.length - can.length;
    const rows = [{ label: goal(true), note: S.track ? 'Main' : 'Main, on the arrow', go: () => choose({ title: 'Main mission', text: [goal(true) + '.', hintText(), levelHint()].filter(Boolean), items: [{ label: 'Right then' }, ...(S.track ? [{ label: 'Point the arrow here' }] : [])] }).then(i => { if (i === 1) S.track = ''; }) },
      ...on.map(q => ({ label: q.n, note: S.track === q.n ? 'On the arrow' : handIn(q) ? 'Ready to hand in' : 'In progress', tip: q.t, go: () => missionPage(q) })),
      ...(S.bounty ? [{ label: 'Bounty: ' + FOE[S.bounty.f].name, note: bountyCount(), tip: `Lives in ${homes(S.bounty.f)}. Pays ${S.bounty.c} coins.`, go: () => { } }] : []),
      ...(can.length ? [{ label: 'Still to be found', note: can.length + '', tip: 'People you have not helped yet.', go: () => choose({ title: 'Still to be found', text: [...new Set(can.map(q => MISSION[q.n].a))].map(a => { const c = can.filter(q => MISSION[q.n].a === a), who = c.filter(q => MISSION[q.n].who).length; return `${AREAS[a].name}: ${who ? (who > 1 ? who + ' missions' : 'somebody') + ' waiting for you. Look for the yellow mark.' : 'something to try for yourself.'}`; }), items: [{ label: 'Thanks' }] }) }] : []),
      ...done.map(q => ({ label: '✓ ' + q.n, note: 'Done', go: () => { } }))];
    const i = await choose({ title: 'Quest log', at, cancel: true, text: `${done.length} of ${js.length} side missions done.` + (later ? ` ${later} more will turn up later in the story.` : ''), items: rows.map(r => ({ label: r.label, note: r.note, tip: r.tip || ' ' })) }); if (i < 0) return; at = i; await rows[i].go(); hud(); if (closeAll) return;
  }
}
async function missionPage(q) {
  const m = MISSION[q.n], l = m.list ? m.list() : [], on = S.track === q.n, i = await choose({ title: q.n, text: [q.t, ...(handIn(q) && m.who ? [`Ready! Go and see ${WHO[m.who][0]} in ${AREAS[m.a].name}.`] : []), ...l], cancel: true, items: [{ label: on ? 'Stop tracking' : 'Track this mission', tip: on ? 'The arrow goes back to the main mission.' : 'The arrow, minimap and goal follow this mission.' }] });
  if (i === 0) { S.track = on ? '' : q.n; toast(on ? 'Back to the main mission.' : 'Tracking: ' + q.n); }
}
const homes = k => { const h = Object.keys(AREAS).filter(a => (AREAS[a].foes || []).some(f => f.t.includes(k)) || (AREAS[a].boss || {}).id === k || (k === 'landlord' && a === 'town') || (k === 'gull' && a === 'isle')).filter(a => S.open.includes(a)); return h.length ? h.map(a => AREAS[a].name).join(' and ') : 'a place you have not reached'; };
const bountyCount = () => `${Math.min(S.bounty.n, (S.seen[S.bounty.f] || 0) - S.bounty.s)} of ${S.bounty.n}`;

/* ---- satchel ---- */
const HEAL = { honey: 40, bighoney: 120 }, GLOWS = { oil: 15, mtoast: 35, tart: 60, soup: 10 }, ALLHEAL = { stew: 60, roast: 150, soup: 40 }, OUTSIDE = ['honey', 'bighoney', 'oil', 'mtoast', 'kindling', 'stew', 'pudding', 'roast', 'tart', 'soup'];
function patchUp() { // the fewest, smallest things that do the job
  const used = {}, use = k => { S.bag[k]--; used[k] = (used[k] || 0) + 1; }, gap = id => stat(id, 'hp') - Math.max(0, S.hp[id]);
  for (const id of S.team) { if (S.hp[id] <= 0) { if (!(S.bag.kindling > 0)) continue; use('kindling'); S.hp[id] = Math.round(stat(id, 'hp') / 2); } for (; ;) { const g = gap(id), k = g >= 90 && S.bag.bighoney > 0 ? 'bighoney' : g >= 25 && S.bag.honey > 0 ? 'honey' : g >= 60 && S.bag.bighoney > 0 ? 'bighoney' : ''; if (!k) break; use(k); S.hp[id] = Math.min(stat(id, 'hp'), S.hp[id] + HEAL[k]); } }
  const l = Object.keys(used); if (!l.length) { toast(S.team.some(id => gap(id) >= 25) ? 'Nothing in the satchel can help.' : 'Everyone is fine already.'); return; } Snd.fx('heal'); hud(); toast('All patched up. Used ' + l.map(k => used[k] + ' ' + ITEMS[k].name + (used[k] > 1 && k !== 'kindling' ? 's' : '')).join(', ') + '.');
}
async function useItems() {
  let at = 0; for (; ;) {
    const ks = Object.keys(ITEMS).filter(k => S.bag[k] > 0).sort((a, b) => OUTSIDE.includes(b) - OUTSIDE.includes(a)), pan = Object.keys(PANTRY).filter(k => S.pantry[k] > 0); if (!ks.length && !pan.length) return toast('Nothing but lint.');
    const j = await choose({ title: 'Satchel', at, cancel: true, text: [S.team.map(id => `${HERO[id].name} ${Math.max(0, S.hp[id])}/${stat(id, 'hp')}`).join(', ') + `. Glow ${S.glow}/${S.maxGlow}.`, ...(pan.length ? ['Ingredients: ' + pan.map(k => PANTRY[k] + ' ×' + S.pantry[k]).join(', ') + '.'] : [])], items: [{ label: 'Patch everyone up', tip: 'Uses as little as possible to get everybody back on their feet.' }, ...ks.map(k => ({ label: ITEMS[k].name, note: k === 'gerald' ? '' : '×' + S.bag[k], tip: ITEMS[k].tip, off: !OUTSIDE.includes(k) && 'That one is for battles.' }))] }); if (j < 0) return; at = j;
    if (!j) { patchUp(); continue; } const k = ks[j - 1], glow = GLOWS[k] || 0, all = ALLHEAL[k];
    if (glow || all) { if ((!glow || S.glow >= S.maxGlow) && (!all || !S.team.some(id => S.hp[id] > 0 && S.hp[id] < stat(id, 'hp')))) { toast('Nobody needs that.'); continue; } S.glow = Math.min(S.maxGlow, S.glow + glow); if (all) for (const id of S.team) if (S.hp[id] > 0) S.hp[id] = Math.min(stat(id, 'hp'), S.hp[id] + all); }
    else { const who = S.team.filter(id => k === 'kindling' ? S.hp[id] <= 0 : S.hp[id] > 0 && S.hp[id] < stat(id, 'hp')).sort((a, b) => S.hp[a] / stat(a, 'hp') - S.hp[b] / stat(b, 'hp')); if (!who.length) { toast('Nobody needs that.'); continue; } const w = who.length === 1 ? 0 : await choose({ title: ITEMS[k].name, cancel: true, items: who.map(id => ({ label: HERO[id].name, note: S.hp[id] + '/' + stat(id, 'hp') })) }); if (w < 0) continue; const id = who[w], m = stat(id, 'hp'); S.hp[id] = Math.min(m, Math.max(0, S.hp[id]) + (k === 'kindling' ? Math.round(m / 2) : HEAL[k] || m)); }
    S.bag[k]--; Snd.fx('heal'); hud(); if (closeAll) return;
  }
}

/* ---- shops ---- */
const LOTS = [1, 5, 10]; let lot = 0;
const lotRow = v => ({ label: v + ' at a time: ' + LOTS[lot], tip: 'Pick this to switch between 1, 5 and 10.' });
const worth = k => PANTRY[k] ? (k === 'gear' ? 12 : 6) : PRICE[k] ? Math.floor(PRICE[k] / 2) : 22;
async function sell() {
  let at = 0; for (; ;) {
    const ks = [...Object.keys(ITEMS).filter(k => k !== 'gerald' && S.bag[k] > 0), ...Object.keys(PANTRY).filter(k => S.pantry[k] > 0)], n = k => PANTRY[k] ? S.pantry[k] : S.bag[k]; if (!ks.length) return toast('Nothing left to sell.');
    const i = await choose({ title: 'What are you selling?', at, cancel: 'Done', text: `You have ${S.coins} coins.`, items: [...ks.map(k => ({ label: PANTRY[k] || ITEMS[k].name, note: `×${n(k)}, ${worth(k)} coins each`, tip: PANTRY[k] ? 'An ingredient. Mrs. Fennel can cook with these.' : ITEMS[k].tip })), lotRow('Selling')] }); if (i < 0) return; at = i; if (i === ks.length) { lot = (lot + 1) % 3; continue; }
    const k = ks[i], c = Math.min(LOTS[lot], n(k)); if (PANTRY[k]) S.pantry[k] -= c; else S.bag[k] -= c; S.coins += c * worth(k); Snd.fx('coin'); toast(`Sold ${c} for ${c * worth(k)} coins.`); hud(); at = Math.min(at, ks.length - 1);
  }
}
/* Shopkeepers say hello once per visit, then get straight to business. */
const hello = (id, ...l) => { const h = L.hi = L.hi || {}; if (h[id]) return; h[id] = 1; return say(id, ...l); };

/* ---- records ---- */
async function records() {
  let at = 0; for (; ;) {
    const fishy = Object.keys(S.fish).length, rows = [['Foe journal', journal, `${JOURNAL().filter(k => S.seen[k]).length} of ${JOURNAL().length}`], ['Fish log', fishLog, `${fishy} of ${FISH.length}`], ['Badges', badges, `${S.badges.length} of ${BADGES.length}`], ['Recent conversations', talkLog, ''], ['Statistics', statsPage, '']];
    const i = await choose({ title: 'Records', at, cancel: true, items: rows.map(r => ({ label: r[0], note: r[2] })) }); if (i < 0) return; at = i; await rows[i][1](); if (closeAll) return;
  }
}
const fishLog = () => choose({ title: 'Fish log', cancel: true, text: 'Fishing spots: the pier in Wickhaven, and the edge of Cloudberry Heights.', items: FISH.map(([n, c], i) => ({ label: S.fish[i] ? n : '???', note: S.fish[i] ? `×${S.fish[i]}, ${c} coins` : c >= 45 ? 'Rare' : '', tip: S.fish[i] ? ' ' : c >= 45 ? 'It takes two very good presses.' : 'Still out there.' })) });
const heard = []; const talkLog = () => heard.length ? choose({ title: 'Recent conversations', place: 'mid wide', end: true, text: heard.map(([w, l]) => w + ': ' + l), items: [{ label: 'Close' }] }) : toast('Nobody has said anything yet.');
const PROG = { 'Drawer Full': () => [S.socks.length, 21], 'In a Pickle': () => [S.pickles.length, 5], 'Consistently Dazzling': () => [S.stats.dazzling, 10], 'Combo Lamp': () => [S.stats.streak, 12], 'Better Together': () => [S.stats.teams, 5], 'Strategic Retreat': () => [S.stats.fled, 5], 'Know Your Enemy': () => [JOURNAL().filter(k => S.seen[k]).length, JOURNAL().length], 'Home Cooking': () => [S.stats.cooked, 10], 'Fishmonger': () => [Object.keys(S.fish).length, FISH.length], 'Crate Expectations': () => [S.stats.crates, 50], 'Charmed': () => [S.charms.length, 12], 'Well Read': () => [S.signs.length, Object.keys(SIGNS).length], 'Encore!': () => [S.encore || 0, 6], 'Mad as a Hatter\'s Moth': () => [S.hats.length, Object.keys(HATS).length], 'Bonk Artist': () => [S.whack || 0, 25], 'Full Shelf': () => [BOSSES.filter(b => S.flags[b]).length, BOSSES.length], 'Stair Master': () => [S.stair, 10], 'Is There a Top?': () => [S.stair, 25], 'Interior Designer': () => [S.furn.length, Object.keys(FURN).length], 'Tooled Up': () => [Math.max(0, ...Object.values(S.tool)), 5], 'Pushover': () => [S.stats.puzzles, 4], 'Frequent Flyer': () => [Object.keys(NODES).filter(k => S.seenPlaces.includes(k)).length, Object.keys(NODES).length], 'Errand Boy': () => [jobs().filter(j => j.done).length, 12], 'Nothing Left To Do': () => [jobs().filter(j => j.done).length, jobs().length], 'Treasure Everything': () => [S.opened.length, Object.values(AREAS).reduce((a, A) => a + A.chests.length, 0)], 'Magpie': () => [S.charms.length, 20], 'Gourmet': () => [S.cookedKinds.length, RECIPES.length], 'Millionaire (Almost)': () => [S.coins, 5000], 'Centurion': () => [S.stats.battles, 100], 'Perfectionist': () => [S.stats.perfect, 500], 'Old Friends': () => [S.chats.length, CHATS.length], 'Level Headed': () => [S.lvl, 25], 'One Hundred Percent': () => [completion(), 100] };

/* ---- beating much weaker foes with one bonk ---- */
const tiny = t => t.every(k => FOE[k].hp * DIFF[S.opts.diff][1] * (1 + S.ng * .55) < stat('wick', 'atk') * 1.7 && (S.seen[k] || 0) >= 3);
async function quickWin(f) {
  const mx = DIFF[S.opts.diff][2], xp = Math.round(f.t.reduce((a, t) => a + FOE[t].xp, 0) * mx * (1 + S.ng * .4)), coin = f.t.reduce((a, t) => a + FOE[t].coin, 0), p = f.m.position.clone().add(new V3(0, .8, 0)); S.xp += xp; S.coins += coin; S.stats.coins += coin; S.stats.battles++; const loot = [];
  for (const t of f.t) { S.seen[t] = (S.seen[t] || 0) + 1; const d = DROP[t]; if (d && Math.random() < .6) { S.pantry[d] = (S.pantry[d] || 0) + 1; loot.push(PANTRY[d]); } }
  L.group.remove(f.m); L.foes.splice(L.foes.indexOf(f), 1); Snd.fx('down'); Snd.fx('coin'); Pad.rumble(.5, 120); burst(p, '#ffe9a0', 34, 5); popText(p, 'BONK!', 'great'); toast(`${xp} XP and ${coin} coins` + (loot.length ? '. Picked up: ' + loot.join(', ') : '')); hud();
  if (S.xp >= need()) await run(async () => { while (S.xp >= need()) { S.xp -= need(); S.lvl++; Snd.fx('level'); await levelUp(); } }); save();
}

/* ---- comfort ---- */
let away = false; // the game waits while the window is out of focus
function stepAway(t) { if (away || !['field', 'battle'].includes(mode)) return; away = true; $('away').hidden = false; $('awayText').textContent = t; if (Snd.ctx && Snd.ctx.suspend) Snd.ctx.suspend(); }
function comeBack() { if (!away) return; away = false; $('away').hidden = true; if (Snd.ctx && Snd.ctx.resume) Snd.ctx.resume(); }
addEventListener('blur', () => { if (S.opts.blur && !document.hasFocus()) stepAway('Paused'); }); addEventListener('focus', () => comeBack());
for (const n of ['pointerdown', 'keydown']) addEventListener(n, e => { if (away) { comeBack(); e.preventDefault(); e.stopImmediatePropagation(); } }, true);
document.addEventListener('visibilitychange', () => { const c = Snd.ctx; if (c && c.suspend) document.hidden ? c.suspend() : !away && c.resume(); if (!document.hidden) stayAwake(); });
let wake = null; async function stayAwake() { if (!S.opts.awake || mode === 'title' || wake || !navigator.wakeLock || document.hidden) return; try { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => wake = null); } catch (e) { wake = null; } }
addEventListener('pointerdown', stayAwake);
function mute() { S.opts.mute = !S.opts.mute; applyOpts(); keepOpts(); toast(S.opts.mute ? 'Sound off. Press V to bring it back.' : 'Sound on.', true); }
/* Works out how late or early somebody's presses land, for screens and speakers with a delay. */
async function timingTest() {
  const keep = { ...S.stats }, off = S.opts.off, errs = [], back = view; S.opts.off = 0; const at = new V3(P.x, P.y + 1.2, P.z);
  await choose({ title: 'Timing test', text: ['Eight rings will close, one after another.', 'Press as each one touches the circle. Do not try to correct yourself.'], items: [{ label: 'Go' }] });
  for (let i = 0; i < 8; i++) { ringErr = null; await timeRing(() => at, .8); if (ringErr !== null) errs.push(ringErr); await wait(.35); }
  S.stats = keep; S.opts.off = off; view = back; if (errs.length < 4) { toast('Too few presses to tell. Try again when you are ready.', true); return; }
  errs.sort((a, b) => a - b); const ms = clamp(Math.round(errs[errs.length >> 1] * 100) * 10, -150, 150), i = await choose({ title: 'Timing test', text: Math.abs(ms) < 20 ? 'Your presses land right on time. Nothing to change.' : `Your presses land about ${Math.abs(ms)} milliseconds ${ms > 0 ? 'late' : 'early'}. The game can allow for that.`, items: Math.abs(ms) < 20 ? [{ label: 'Lovely' }] : [{ label: 'Allow for it' }, { label: 'Leave it' }] }); if (i === 0) S.opts.off = Math.abs(ms) < 20 ? 0 : ms;
}

/* ---- options, in groups ---- */
let closeAll = false; // the menu button closes every open page at once
function optionGroups() {
  const o = S.opts, on = v => v ? 'On' : 'Off', bar = v => v ? '●'.repeat(v) + '○'.repeat(5 - v) : 'Off', flip = k => () => { o[k] = !o[k]; applyOpts(); }, cy = (k, l) => d => { cyc(k, l, d); applyOpts(); }, vol = k => d => { o[k] = (o[k] + d + 6) % 6; o.mute = false; applyOpts(); }, game = mode !== 'title';
  return [
    ['Battles', [...(game ? [['Difficulty', ['Cosy', 'Classic', 'Spicy'][o.diff], 'Changes how hard foes hit and how tough they are.', cy('diff', [0, 1, 2])]] : []), ['Battle speed', ['1×', '1.5×', '2×'][o.speed], 'Speeds up everything except the timing rings. Hold Run to go faster still.', cy('speed', [0, 1, 2])], ['Foe HP in numbers', on(o.foehp), 'Shows how much HP each foe has left.', flip('foehp')], ['Heal after battles', ['Off', 'A little', 'Fully'][o.rest], 'Recover HP and Glow after every win.', cy('rest', [0, 1, 2])], ['One-bonk wins', on(o.weak), 'Bonk foes far weaker than you to beat them on the spot.', flip('weak')], ['Quick results', on(o.quick), 'Shows what you won without stopping.', flip('quick')], ['Calm foes', on(o.calmfoe), 'Foes never chase you. Bonk one to fight it.', flip('calmfoe')]]],
    ['Timing', [...(game ? [['Timing', ['Normal', 'Relaxed', 'Automatic'][o.time], 'Relaxed widens every timed press. Automatic never misses.', cy('time', [0, 1, 2])]] : []), ['Mashing', o.hold ? 'Hold' : 'Tap', 'Hold fills mash meters by themselves.', flip('hold')], ['Timing sound', on(o.tick), 'Three ticks. Press on the third.', flip('tick')], ['Bigger rings', on(o.ringbig), 'Easier to see and to follow.', flip('ringbig')], ['High-contrast rings', on(o.ring), 'Thick black and white timing rings.', flip('ring')], ['Press offset', o.off ? (o.off > 0 ? '+' : '') + o.off + ' ms' : 'None', 'For screens or speakers with a delay.', d => { o.off = o.off + d * 10 > 150 ? -150 : o.off + d * 10 < -150 ? 150 : o.off + d * 10; }], ...(game ? [['Timing test', 'Start', 'Measures your presses and sets the offset for you.', () => timingTest()]] : [])]],
    ['Sound', [['Music', bar(o.mv), '', vol('mv')], ['Sound effects', bar(o.sv), '', vol('sv')], ['Mute everything', on(o.mute), 'V does this too, at any time.', flip('mute')]]],
    ['Talking', [['Text speed', ['Slow', 'Normal', 'Instant'][o.text], '', cy('text', [0, 1, 2])], ['Move on by itself', ['Off', 'Unhurried', 'Brisk'][o.auto], 'Conversations carry on without a press.', cy('auto', [0, 1, 2])], ['Skipping a scene', o.skip2 ? 'Press twice' : 'Press once', 'Twice stops you skipping the story by accident.', flip('skip2')], ['Party chatter', on(o.chat), '', flip('chat')]]],
    ['Screen', [['Text size', ['Normal', 'Large', 'Huge'][o.big], '', cy('big', [0, 1, 2])], ['Dark menus', on(o.dark), 'Kinder on the eyes at night.', flip('dark')], ['Colour-blind colours', on(o.cb), 'Blue and orange instead of green and red.', flip('cb')], ['Less motion', on(o.still), 'No shaking, wobbling or wipes.', flip('still')], ['Camera', ['Close', 'Normal', 'Far'][o.cam], '', cy('cam', [0, 1, 2])], ['Screen shake', on(o.shake), '', flip('shake')], ['Weather', on(o.weather), '', flip('weather')], ['Claymation', on(o.clay), 'Poses everyone twelve times a second, like stop-motion.', flip('clay')], ['Picture quality', ['Automatic', 'High', 'Medium', 'Low'][o.q], 'Automatic lowers it if the game cannot keep up.', d => { cyc('q', [0, 1, 2, 3], d); if (!o.q) autoQ = small ? 1 : 0; wantQuality(); }], ['Frame counter', on(o.fps), '', flip('fps')]]],
    ['Finding your way', [['Minimap', ['Off', 'Small', 'Large'][o.map], '', cy('map', [0, 1, 2])], ['Guide arrow', on(o.guide), 'Points to the mission you are following.', flip('guide')], ['Mission marks', on(o.marks), 'Marks above people who need you.', flip('marks')]]],
    ['Walking', [['Always run', on(o.run), 'Run without holding Shift or the right trigger.', flip('run')], ['Run button', o.runt ? 'Press to switch' : 'Hold', 'Switch running on and off, or hold it.', () => { o.runt = !o.runt; runOn = false; }], ['Short hops', on(o.hop), 'Let go of jump early for a smaller jump.', flip('hop')], ['Stop at the water\'s edge', on(o.edge), 'Walking never takes you into the water. Jump to cross gaps.', flip('edge')]]],
    ['Controls', [['Keyboard controls', 'Change', 'Choose your own keys.', () => rebind()], ['Swap A and B', on(o.ab), 'Swaps confirm and back on a controller.', flip('ab')], ['Controller rumble', on(o.rumble), '', flip('rumble')], ['Left-handed touch', on(o.left), 'Puts the stick on the right and the buttons on the left.', flip('left')], ['Pause when you look away', on(o.blur), 'Waits for you when another window is in front.', flip('blur')], ['Keep the screen on', on(o.awake), 'Stops phones going to sleep while you play.', flip('awake')]]]];
}
async function options() {
  let at = 0; for (; ;) {
    const g = optionGroups(), i = await choose({ title: 'Options', at, cancel: true, text: mode === 'title' ? 'These apply to every save. Difficulty and timing help are set inside each game.' : 'Difficulty and timing help belong to this save. Everything else applies to all of them.', items: [...g.map(([n, r]) => ({ label: n, tip: r.map(x => x[0]).join(', ') + '.' })), { label: 'Back to standard settings', tip: 'Puts every option back, apart from your own keys.' }] }); if (i < 0) return; at = i;
    if (i === g.length) { if (await choose({ title: 'Back to standard settings?', text: 'Your keys and difficulty stay as they are.', items: [{ label: 'Leave them alone' }, { label: 'Put them back' }] }) === 1) { const { keys, diff, day } = S.opts; S.opts = { ...fresh().opts, keys, diff, day }; applyOpts(); keepOpts(); toast('Standard settings restored.', true); } continue; }
    let k = 0; for (; ;) { const [n, rows] = optionGroups()[i], o = { title: n, at: k, cancel: true, adjust: true, items: rows.map(r => ({ label: r[0], note: r[1], tip: r[2] || ' ' })) }, j = await choose(o); if (j < 0) break; k = j; await rows[j][3](o.dir || 1); keepOpts(); if (closeAll) return; }
    if (closeAll) return;
  }
}

/* ---- keys that open one page straight away ---- */
const SHORT = { quest: () => questLog(), bag: () => useItems(), party: () => partyPage(), hint: () => hintPage(), opts: () => options(), map: () => has('oona') && !L.A.inside ? leave({}) : toast(L.A.inside ? 'Step outside first.' : 'You need Oona and somewhere to go first.') };
const hintPage = () => choose({ title: 'Where now?', text: [...(S.track ? [`You are following "${S.track}". ${(jobs().find(q => q.n === S.track) || {}).t || ''}`] : []), hintText(), levelHint()].filter(Boolean), items: [{ label: 'Thanks' }] });

/* ---- once per step ---- */
let lowSaid = false;
function qolTick(dt) {
  tickMarks(dt); if (mode !== 'field') return; if (quitting && !busy) { quitting = false; toTitle(); return; }
  if (!busy && !race && !whack && S.flags.pim && (autoT += dt) > 60) { autoT = 0; save(); }
}
