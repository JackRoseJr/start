'use strict';
/* Growing up. Levels bring knack points; knacks sit on three paths; and twice on the round each hero becomes somebody new. */
const Growth = {
  /* the levels at which each of them changes */
  AT: { posy: [1, 8, 15], dimmet: [1, 7, 14], low: [1, 10, 16], thrum: [1, 13, 17], iola: [1, 14, 18] },
  NAME: { posy: ['Courier', 'Round Captain', 'Carillon Courier'], dimmet: ['Honest Bee', 'Honeylamp Moth', 'Prince of Lamps'], low: ['Scarecrow', 'Harvest Warden', 'Midnight Verger'], thrum: ['Baroness', 'General', 'The Iron Baroness'], iola: ['Magistrate', 'High Judge', 'Keeper of the Last Word'] },
  SAY: { posy: [, 'A cap with wings. The post office has never once given anybody a cap with wings.', 'Her coat remembers every door it ever knocked on, and so does she.'], dimmet: [, 'He carries his own light now. He still says he is a bee.', 'No bee was ever this bright. He is starting to suspect.'], low: [, 'Nothing has pecked at him in weeks. The birds bring him things instead.', 'Both his eyes are lit. He can hear a bell that has not rung yet.'], thrum: [, 'She has promoted herself. Nobody else was available, or brave enough.', 'She has put on everything her family ever forged, all at once.'], iola: [, 'She has stopped apologising for being right.', 'When she says that is the end of the matter, the matter agrees.'] },
  PATH: [
    { n: 'Strike', c: '#c21f2e', l: [['heavy', 'Heavy hand', 'Attack up by a tenth.', 1], ['follow', 'Follow through', 'A perfect hit does a quarter more.', 2], ['twice', 'Second delivery', 'One Attack in four lands again at half strength.', 3]] },
    { n: 'Guard', c: '#1c4ea4', l: [['thick', 'Thick coat', 'Health and defence up by a tenth.', 1], ['sure', 'Sure feet', 'More time to hit and to block.', 2], ['stubborn', 'Stubborn', 'Once a fight, stays up with 1 health.', 3]] },
    { n: 'Spirit', c: '#7a4ab0', l: [['deep', 'Deep breath', 'Specials are a tenth stronger.', 1], ['thrift', 'Thrift', 'Every special gives 1 breath back.', 2], ['second', 'Second wind', 'Recovers a little health and breath each turn.', 3]] }
  ]
};
Growth.formAt = (id, l) => { const a = Growth.AT[id]; return l >= a[2] ? 3 : l >= a[1] ? 2 : 1; };
Growth.form = id => (D && D.heroes[id] && D.heroes[id].form) || 1;
Growth.has = (id, k) => { const h = D && D.heroes[id]; return !!(h && h.k && h.k[k]); };
Growth.KNACK = Object.fromEntries(Growth.PATH.flatMap(p => p.l.map(q => [q[0], q])));
Growth.points = id => { const h = D.heroes[id]; return Math.max(0, h.l - 1 - Object.keys(h.k || {}).reduce((s, k) => s + (Growth.KNACK[k] ? Growth.KNACK[k][3] : 0), 0)); };
Growth.hp = id => (1 + .06 * (Growth.form(id) - 1)) * (Growth.has(id, 'thick') ? 1.1 : 1);
{
  const s0 = stats; stats = id => { const s = s0(id), f = 1 + .06 * (Growth.form(id) - 1); s.atk *= f * (Growth.has(id, 'heavy') ? 1.1 : 1); s.def *= f * (Growth.has(id, 'thick') ? 1.1 : 1); s.mag *= f * (Growth.has(id, 'deep') ? 1.1 : 1); s.res *= f; return s; };
  /* knacks at work in a fight */
  const h0 = hurt; hurt = async (b, t, d, src, i = {}) => {
    if (src && src.hero && i.g === 2 && Growth.has(src.hero, 'follow')) d *= 1.25;
    if (t.hero && t.hp > 1 && d >= t.hp && Growth.has(t.hero, 'stubborn') && !t.v.stood) { t.v.stood = 1; d = t.hp - 1; pop(t, 'stubborn!', 'word'); }
    return h0(b, t, d, src, i); };
  const a0 = heroAttack; heroAttack = async (b, u, t) => { await a0(b, u, t); if (Growth.has(u.hero, 'twice') && t.hp > 0 && !b.over && Math.random() < .25) { pop(u, 'second delivery', 'word'); Snd.play('swing'); await runTo(u, t, 260); await windup(u, 200); slash(t, '#ffd34d', 1.3); await hurt(b, t, calc(u.atk, t.def, .5), u, { k: 'blow' }); await runBack(u); } };
  const p0 = special; special = async (b, u, id, t) => { await p0(b, u, id, t); if (Growth.has(u.hero, 'thrift')) { D.bp = Math.min(maxBp(), D.bp + 1); panel(b); } };
  const t0 = heroTurn; heroTurn = async (b, u) => { if (Growth.has(u.hero, 'second') && b.round > 1) { D.bp = Math.min(maxBp(), D.bp + 1); if (u.hp < u.mhp) heal(b, u, u.mhp * .05); } return t0(b, u); };
  /* after the usual page for each level, anybody who has grown out of their old self */
  const l0 = levelUps; levelUps = async list => {
    /* the three who fight choose for themselves; those waiting behind get on with it quietly */
    if (!Bot) { const rest = list.filter(u => !D.team.includes(u.id)); for (const u of rest) { const h = D.heroes[u.id], H = HEROES[u.id]; h.b[u.l % 3 === 0 ? 'hp' : H.mag > H.atk ? 'mag' : 'atk']++; h.hp = maxHp(u.id); } list = list.filter(u => D.team.includes(u.id)); if (rest.length) { const n = [...new Set(rest.map(u => HEROES[u.id].n))]; toast(`${n.length > 3 ? n.slice(0, 2).join(', ') + ` and ${n.length - 2} more` : n.join(' and ')} grew too.`, 2600); } }
    await l0(list); if (Bot) for (const id of D.have) { const h = D.heroes[id]; h.form = Growth.formAt(id, h.l); h.k = h.k || {}; for (const p of Growth.PATH) for (const q of p.l) if (!h.k[q[0]] && Growth.points(id) >= q[3]) h.k[q[0]] = 1; } else await Growth.due(); };
}
Growth.due = async () => {
  if (Bot || !D || !D.have || Growth.busy) return; Growth.busy = true; let any = false;
  try {
  for (const id of D.have) { const h = D.heroes[id]; if (h.form == null) h.form = Math.max(1, Growth.formAt(id, h.l) - 1); h.k = h.k || {}; while (h.form < Growth.formAt(id, h.l)) { h.form++; any = true; await Growth.scene(id, h.form); h.hp = Math.min(maxHp(id), Math.max(h.hp, 1) + Math.round(maxHp(id) * .3)); } }
  } finally { Growth.busy = false; }
  if (any) { writeSave(); Growth.dress(); }
};
/* put the new pictures on whoever is walking about */
Growth.dress = () => { if (W.root && W.pl && W.pl.o && Mode !== 'title') { const o = W.pl.o, n = model(heroModel(D.me)); n.position.copy(o.position); n.rotation.copy(o.rotation); n.scale.copy(o.scale); W.root.remove(o); W.root.add(n); W.pl.o = n; for (const f of W.tail) if (f.id && !f.guest) { const m = model(heroModel(f.id)); m.position.copy(f.o.position); m.rotation.copy(f.o.rotation); m.scale.copy(f.o.scale); W.root.remove(f.o); W.root.add(m); f.o = m; } if (Stage.sync) Stage.sync(); if (Stage.on) Stage.form(); } if (Mode === 'map' && Map3.me) { const o = Map3.me, n = model(heroModel(D.me)); n.position.copy(o.position); n.rotation.copy(o.rotation); n.scale.copy(o.scale); o.parent.add(n); o.parent.remove(o); Map3.me = n; } };
/* the change itself */
Growth.scene = (id, f) => new Promise(done => {
  const wings = id === 'dimmet' && D.flags.wings ? 'dimmet2' : id, a = Cast.on ? Cast.formed(wings, f - 1) : null, b = Cast.on ? Cast.formed(wings, f) : null, w = el('div', 'evo'), nm = HEROES[id].n; if (!Cast.on) return done();
  w.innerHTML = `<div class="rays"></div><canvas width="760" height="760"></canvas><div class="say"><h2>${esc(nm)} is changing</h2><p></p></div>`; $('#sheets').append(w); refreshTouch(); const loud0 = Snd.duck(.3), still = () => { }; still.list = true; const free = In.push(still); // nothing else hears the keys while this is on
  const cv2 = w.querySelector('canvas'), x = cv2.getContext('2d'), A = Actor(a), B = Actor(b), t0 = performance.now(); let end = false, bloomed = false, off = null;
  const go = () => { if (end) return; const t = (performance.now() - t0) / 1000; x.clearRect(0, 0, 760, 760);
    if (t < 3.1) { const k = clamp((t - .8) / 2.1, 0, 1), rate = 2 + k * k * 22, flip = k > .15 && Math.floor(t * rate) % 2, sc = 2.1 * (1 + Math.sin(t * rate * 3) * .03 * k); (flip ? B : A).draw(x, 380, 640, sc, flip || k < .1 ? 'idle' : 'gasp', t, clamp(k * 1.5, 0, 1)); w.style.setProperty('--k', k); }
    else { if (!bloomed) { bloomed = true; Snd.play('bloom'); w.classList.add('new'); w.querySelector('h2').innerHTML = `${esc(nm)}<small>${esc(Growth.NAME[id][f - 1])}</small>`; w.querySelector('p').textContent = Growth.SAY[id][f - 1]; const s = el('div', 'gain', '<b>Attack, defence, spirit and health up</b>'), q = el('button', 'plate', 'Carry on'); w.querySelector('.say').append(s, q); q.onclick = fin; setTimeout(() => { if (!end) off = steer([q], { onB: fin }); }, 500); } const u = t - 3.1; B.draw(x, 380, 640, 2.1 * (1 + .25 * Math.exp(-u * 4)), u < 2.4 ? 'win' : u % 6 < 1.4 ? 'attack' : 'idle', u, clamp(1 - u * 2.2, 0, 1)); }
    requestAnimationFrame(go); };
  const fin = () => { if (end) return; end = true; if (off) off(); free(); w.classList.add('out'); setTimeout(() => { w.remove(); refreshTouch(); Snd.duck(loud0); done(); }, 260); };
  Promise.all([A.ready, B.ready]).then(() => { Snd.play('grow'); go(); }, fin);
});
/* the page in the bag. Hands back its buttons, for steering. */
Growth.page = (b, S, redraw) => {
  const id = D.have.includes(S.who) ? S.who : S.who = D.have[0], h = D.heroes[id], pts = Growth.points(id), f = Growth.form(id), bs = [], top = el('div', 'gwho'); h.k = h.k || {};
  D.have.forEach(q => { const p = Growth.points(q), e = el('button', q === id ? 'yes' : '', `<img src="${faceOf(heroModel(q))}" alt=""><span>${HEROES[q].n}<small>Level ${D.heroes[q].l}</small></span>${p ? `<i>${p}</i>` : ''}`); e.onclick = () => { S.who = q; redraw(bs.indexOf(e)); }; top.append(e); bs.push(e); }); b.append(top);
  const wings = id === 'dimmet' && D.flags.wings ? 'dimmet2' : id, row = el('div', 'gforms'); Growth.NAME[id].forEach((n, i) => { const c = Cast.on ? `${Cast.dir}faces/${Cast.formed(wings, i + 1)}.webp` : faceOf(id); row.append(el('div', i + 1 === f ? 'now' : i + 1 > f ? 'no' : '', `<img src="${c}" alt=""><b>${i + 1 > f ? '?' : esc(n)}</b><small>${i + 1 > f ? `at level ${Growth.AT[id][i]}` : i + 1 === f ? 'now' : 'was'}</small>`)); }); b.append(row);
  b.append(el('div', 'gbar', `<span class="bar"><i style="width:${h.l >= 25 ? 100 : h.xp / need(h.l) * 100}%"></i></span><small>${h.l >= 25 ? 'As high as it goes' : `${need(h.l) - h.xp} experience to level ${h.l + 1}`}</small><b>${pts ? `${pts} knack point${pts > 1 ? 's' : ''} to spend` : 'One knack point with every level'}</b>`));
  const g = el('div', 'gpaths'); for (const p of Growth.PATH) { const c = el('div', '', `<h3 style="color:${p.c}">${p.n}</h3>`); p.l.forEach(([k, n, d, cost], i) => { const has = h.k[k], prev = !i || h.k[p.l[i - 1][0]], ok = !has && prev && pts >= cost, e = el('button', has ? 'has' : ok ? 'ok' : '', `<b>${n}</b><small>${d}</small><em>${has ? 'Learned' : !prev ? `After ${p.l[i - 1][1].toLowerCase()}` : `${cost} point${cost > 1 ? 's' : ''}`}</em>`); e.style.setProperty('--c', p.c); e.disabled = !ok; e.onclick = () => { h.k[k] = 1; Snd.play('level'); writeSave(); redraw(bs.indexOf(e)); }; c.append(e); bs.push(e); }); g.append(c); } b.append(g); return bs;
};
/* the page after a fight: who gained what, and how far to go */
Growth.tally = (b, xp, coins, before) => {
  const m = el('div', 'tally', `<h2>The way is clear</h2><p>${coins} coins${b.drops.length ? ', ' + [...new Set(b.drops)].map(k => { const n = b.drops.filter(q => q === k).length; return ITEM[k].n.toLowerCase() + (n > 1 ? ` x${n}` : ''); }).join(', ') : ''}</p>`); for (const id of D.team) { const h = D.heroes[id], [l0, x0] = before[id], up = h.l > l0, nx = Growth.AT[id][Growth.form(id)], e = el('div', 'tl' + (up ? ' up' : ''), `<img src="${faceOf(heroModel(id))}" alt=""><div><b>${HEROES[id].n}</b><small>${up ? `Level ${h.l}!` : `Level ${h.l}`}${nx ? `, changes at ${nx}` : ''}</small><span class="bar"><i style="width:${up ? 0 : x0 / need(l0) * 100}%"></i></span></div><em>+${xp}</em>`); m.append(e); setTimeout(() => { const i = e.querySelector('i'); if (i) i.style.width = (h.l >= 25 ? 100 : h.xp / need(h.l) * 100) + '%'; }, 260); } if (D.have.length > D.team.length) m.append(el('p', 'tn', `Everybody else in the party gains ${xp} as well.`)); $('#fight').append(m); return m;
};
