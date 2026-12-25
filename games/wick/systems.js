/* Menus, side activities, options and helpers added in Patch 1.0. */
let freeze = 0, skipScene = false; // hit-stop time left; whether the current scene is being skipped
const zoomed = () => [4.7, 5.6, 7][S.opts.cam];
const BVshake = () => { if (!calm && S.opts.shake) tween(.7, p => { camAt.x += Math.sin(p * 60) * .06 * (1 - p); camAt.y += Math.cos(p * 73) * .05 * (1 - p); }); };
function portrait(k) { // drawn the first time it is needed
  if (faces[k] || !MODELS[k]) return faces[k] || ''; const f = MODELS[k](FOE[k] && FOE[k].big); f.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(f), c = b.getCenter(new V3()), s = b.getSize(new V3()); return faces[k] = snapFace(f, c.y, Math.max(s.x, s.y, .5) * 3 + s.z * .5, '#cfd9ea');
}
async function giveCharm(id) { if (S.charms.includes(id)) { S.coins += 120; toast('You already have the ' + CHARMS[id].name + ', so it was swapped for 120 coins.'); hud(); return; } S.charms.push(id); Snd.fx('chest'); const i = await choose({ title: 'New charm: ' + CHARMS[id].name, text: [CHARMS[id].tip + '.', 'Wear it now, or later from the Party page of the menu.'], items: [{ label: 'Keep it for later' }, ...S.team.map(t => ({ label: 'Give it to ' + HERO[t].name, note: S.worn[t] ? CHARMS[S.worn[t]].name : 'No charm' }))] }); if (i > 0) wear(S.team[i - 1], id); }
/* A charm belongs to one hero at a time. Taking a friend's charm hands them yours. */
function wear(id, k) { const by = S.team.find(t => t !== id && S.worn[t] === k), old = S.worn[id]; if (by) { if (old) S.worn[by] = old; else delete S.worn[by]; } if (k) S.worn[id] = k; else delete S.worn[id]; for (const t of S.team) S.hp[t] = Math.min(S.hp[t], stat(t, 'hp')); hud(); }
function wouldBe(id, k) { // what a charm would change
  const N = [['hp', 'HP'], ['atk', 'attack'], ['def', 'defence'], ['mag', 'Arts'], ['spd', 'speed']], now = N.map(([s]) => Math.round(stat(id, s))), old = S.worn[id]; if (k) S.worn[id] = k; else delete S.worn[id]; const then = N.map(([s]) => Math.round(stat(id, s))); if (old) S.worn[id] = old; else delete S.worn[id];
  return N.map(([, n], i) => now[i] === then[i] ? '' : `${n} ${now[i]} → ${then[i]}`).filter(Boolean).join(', ');
}
function removeNpc(id) { const n = L.npcs.find(n => n.id === id); if (!n) return; L.group.remove(n.m); L.npcs.splice(L.npcs.indexOf(n), 1); L.solids.splice(L.solids.indexOf(n.sol), 1); }
async function enterLater(id) { await iris(false); load(id, ...AREAS[id].enter); Snd.play(AREAS[id].music); S.lamp = { area: id, x: P.x, z: P.z, f: P.f }; await iris(true); }

/* ---- shops ---- */
const WARES = { dot: ['honey', 'oil', 'kindling', 'salts', 'bighoney'], norbert: ['bighoney', 'oil', 'kindling', 'salts', 'mtoast'] }, PRICE = { honey: 8, oil: 12, kindling: 25, salts: 15, bighoney: 30, mtoast: 35 };
async function shop(who) {
  let at = 0; for (; ;) {
    const cut = who === 'dot' && S.flags.landlord ? .5 : 1, w = WARES[who].filter(k => k !== 'bighoney' && k !== 'salts' || S.flags.oona).map(k => ({ k, c: PRICE[k], label: ITEMS[k].name, tip: ITEMS[k].tip + ' You have ' + (S.bag[k] || 0) + '.' })), a = S.flags.w1 || 0, d = S.flags.w2 || 0, top = S.flags.won ? 4 : 2;
    if (who === 'dot') {
      if (a < top) w.push({ k: 'w1', c: [60, 130, 220, 340][a], label: ['Pointier Sticks', 'Even Pointier Sticks', 'Worryingly Pointy Sticks', 'Illegal Sticks'][a], tip: 'Everyone gets +3 attack and Arts, permanently.' }); if (d < top) w.push({ k: 'w2', c: [60, 130, 220, 340][d], label: ['Second Jumper', 'Third Jumper', 'Fourth Jumper', 'Just Knit A Wall'][d], tip: 'Everyone gets +2 defence. Worn over the last jumper.' });
    }
    for (const [k, c] of who === 'dot' ? [['tin', 140]] : [['stub', 220], ['plugs', 180], ['raincoat', 180]]) if (!S.charms.includes(k)) w.push({ k: 'charm:' + k, c, label: CHARMS[k].name, tip: 'Charm. ' + CHARMS[k].tip + '.' });
    w.forEach(x => x.c = Math.ceil(x.c * cut)); const many = x => ITEMS[x.k] ? Math.max(1, Math.min(LOTS[lot], Math.floor(S.coins / x.c))) : 1, i = await choose({ title: who === 'dot' ? 'Dot\'s Everything' : 'Norbert\'s Cloud Shop', text: `You have ${S.coins} coins.` + (cut < 1 ? ' Everything is half price!' : ''), cancel: 'Leave', at, items: [...w.map(x => ({ label: x.label + (many(x) > 1 ? ' ×' + many(x) : ''), note: x.c * many(x) + ' coins', tip: x.tip, off: x.c > S.coins && 'Not enough coins. There is a loud sigh.' })), lotRow('Buying'), { label: 'Sell something', tip: 'Spare ingredients and items, at half price.' }] }); if (i < 0) return;
    at = i; if (i === w.length) { lot = (lot + 1) % 3; continue; } if (i > w.length) { await sell(); continue; } const x = w[i], q = many(x); S.coins -= x.c * q; S.stats.spent += x.c * q; Snd.fx('coin'); if (x.k === 'w1') { S.flags.w1 = a + 1; S.boost.atk += 3; } else if (x.k === 'w2') { S.flags.w2 = d + 1; S.boost.def += 2; } else if (x.k.startsWith('charm:')) await giveCharm(x.k.slice(6)); else { give(x.k, q); toast(`Bought ${q > 1 ? q + ' × ' : ''}${ITEMS[x.k].name}.`); } hud();
  }
}

/* ---- cooking with Mrs. Fennel ---- */
async function cook() {
  let at = 0; for (; ;) {
    const can = n => Object.entries(n).every(([k, c]) => (S.pantry[k] || 0) >= c), menu = [...RECIPES].sort((a, b) => can(b[1]) - can(a[1])), from = a => { const f = Object.keys(DROP).filter(k => DROP[k] === a && S.seen[k]).map(k => FOE[k].name); return PANTRY[a] + ': ' + (f.length ? 'dropped by ' + f.slice(0, 3).join(', ') : 'from a foe you have not met'); }, i = await choose({ title: 'Fennel\'s kitchen', at, cancel: 'Done', text: ['Your pantry: ' + (Object.keys(PANTRY).filter(k => S.pantry[k]).map(k => PANTRY[k] + ' ×' + S.pantry[k]).join(', ') || 'nothing but hope') + '.', 'What you can cook now is at the top.'], items: menu.map(([k, n]) => ({ label: ITEMS[k].name, note: Object.entries(n).map(([a, c]) => c + ' ' + PANTRY[a]).join(', '), tip: ITEMS[k].tip + ' You have ' + (S.bag[k] || 0) + '.', off: !can(n) && 'Still needed. ' + Object.keys(n).filter(a => (S.pantry[a] || 0) < n[a]).map(from).join('. ') + '.' })) }); if (i < 0) return;
    at = i; const [k, n] = menu[i]; for (const a in n) S.pantry[a] -= n[a]; const q = await timeNeedle('Take it off the heat in the middle'); give(k, q === 2 ? 2 : 1); S.stats.cooked++; if (!S.cookedKinds.includes(k)) S.cookedKinds.push(k); Snd.fx('chest'); toast(q === 2 ? 'Perfectly done. That makes two!' : q ? ITEMS[k].name + ' is ready!' : ITEMS[k].name + ' is ready. It is a bit crispy.');
  }
}

/* ---- fishing ---- */
const FISH = [['Sprat', 6], ['Boot (left)', 1], ['Sardonic Sardine', 12], ['Boot (right)', 1], ['Flatfish, Unironed', 18], ['Haddock with a Hat', 24], ['Emotional Eel', 30], ['Suspicious Trout', 36], ['Cod Almighty', 45], ['Lantern Fish (cousin?)', 60], ['Sky Herring', 50], ['The One That Got Away', 120]];
async function fish(cloud) {
  if (!S.stats.fish) await say('wick', cloud ? 'Can you fish in a cloud? Let us find out.' : 'Right. Me, the sea, and a stick with ambitions.');
  for (; ;) {
    const sp = new V3(P.x + 1.1, .25, P.z + (cloud ? 1.6 : 1.2)); team3.wick.swing = 1; Snd.fx('swing'); await wait(.4); burst(sp, '#dff7f2', 8, 2); toast('Wait for it...', true); await wait(1 + Math.random() * 2.2); popText(sp, '!', 'bad'); Snd.fx('encounter'); const a = await timeRing(() => sp, .7); let got = null;
    if (a) { const b = await timeNeedle('Reel it in'), luck = a + b + Math.random() * 1.6; const pool = luck > 4.6 ? [8, 9, cloud ? 10 : 11, 11] : luck > 3.2 ? [5, 6, 7, cloud ? 10 : 8] : [0, 1, 2, 3, 4]; if (b) got = pick(pool); }
    if (got === null) { Snd.fx('splash'); toast(pick(['It got away. It waved.', 'Nothing but seaweed.', 'The fish took your bait and your confidence.'])); } else { const [n, c] = FISH[got], first = !S.fish[got]; S.fish[got] = (S.fish[got] || 0) + 1; S.coins += c; S.stats.fish++; Snd.fx('chest'); burst(sp, '#ffe08a', 16, 3); toast(`Caught: ${n}${first ? ' (new!)' : ''}. Sold for ${c}.`); }
    hud(); const kinds = Object.keys(S.fish).length; if (kinds >= 8 && !S.flags.fishDone) { S.flags.fishDone = 1; await say(by('tolliver', 'oona'), 'Eight kinds! I know most of those by name. Do not tell them where they went.'); await giveCharm('spring'); S.maxGlow += 5; toast('Side mission done: Gone Fishing. Max Glow +5'); }
    if (await choose({ title: 'Cast again?', text: `${kinds} of ${FISH.length} kinds caught.`, items: [{ label: 'Again!' }, { label: 'Enough fish' }] })) return;
  }
}

/* ---- bell memory ---- */
function bellGame() {
  const box = $('bells'), names = ['up', 'right', 'down', 'left'], tones = [659, 523, 392, 440]; box.hidden = false; const btn = names.map(n => box.querySelector('.' + n)), seq = []; let at = -1, done;
  const ring = i => { btn[i].classList.add('on'); if (Snd.ctx && Snd.sv) Snd.tone(tones[i], Snd.ctx.currentTime, .5, 'triangle', .4, Snd.sg); return wait(.28).then(() => btn[i].classList.remove('on')); };
  const h = a => { if (a === 'back') { at = -1; done(false); return; } const i = names.indexOf(a); if (i < 0 || at < 0) return; ring(i); if (seq[at] !== i) { at = -1; Snd.fx('back'); done(false); } else if (++at === seq.length) { at = -1; done(true); } };
  btn.forEach((b, i) => b.onclick = () => h(names[i])); H.push(h);
  return (async () => { let n = 0; for (; n < 12;) { seq.push(Math.floor(Math.random() * 4)); $('bellText').textContent = 'Listen...'; await wait(.6); for (const i of seq) { await ring(i); await wait(.14); } $('bellText').textContent = 'Your turn: ' + seq.length; at = 0; if (!await new Promise(r => done = r)) break; n++; Snd.fx('ok'); } await wait(.4); pop(h); box.hidden = true; return n; })();
}

/* ---- bounties ---- */
async function bounty() {
  const b = S.bounty; if (b) {
    const n = (S.seen[b.f] || 0) - b.s; if (n >= b.n) { S.coins += b.c; S.stats.bounties++; give('kindling', 1); S.bounty = null; Snd.fx('level'); toast(`Bounty paid: ${b.c} coins and some Kindling!`); hud(); if (S.stats.bounties === 5) await giveCharm('piggy'); return; }
    const i = await choose({ title: 'Bounty in progress', text: `${FOE[b.f].name}: ${n} of ${b.n}. Pays ${b.c} coins.`, items: [{ label: 'Back to it' }, { label: 'Give up on this one' }] }); if (i === 1) S.bounty = null; return;
  }
  const pool = Object.keys(DROP).filter(f => S.seen[f]); if (pool.length < 2) return toast('The board is empty. Meet a few foes first.'); const offers = pool.sort(() => Math.random() - .5).slice(0, 3).map(f => { const n = 2 + Math.floor(Math.random() * 3); return { f, n, c: n * (FOE[f].coin * 2 + 6) }; });
  const i = await choose({ title: 'Bounty board', text: 'Take one. The harbour pays on return.', cancel: 'Not today', items: offers.map(o => ({ label: `${o.n} × ${FOE[o.f].name}`, note: o.c + ' coins', tip: `Lives in ${homes(o.f)}. ` + pick(['"It looked at me funny."', '"It ate my fence."', '"Too loud."', '"Personal reasons."', '"It knows what it did."']) })) }); if (i >= 0) { const o = offers[i]; S.bounty = { ...o, s: S.seen[o.f] || 0 }; toast('Bounty accepted: ' + FOE[o.f].name); }
}
const SPOT = {
  rod: () => fish(false), rod2: () => fish(true), board: bounty,
  async dummy() { await say('wick', 'A practice dummy. It has kind eyes.'); await battle(['practice'], { practice: true }); },
  async peb(s) { if (!S.flags.rockJob) return say('pebble', '(It is humming. It does not know you.)'); S.flags[s.id] = 1; L.group.remove(s.m); L.spots.splice(L.spots.indexOf(s), 1); L.solids.splice(L.solids.indexOf(s.sol), 1); Snd.fx('bell'); await say('pebble', pick(['La la la... oh! Is it time?', 'Doo-wop, doo-wop, do you mind?', 'Hmmmm-mmm. I do the low part.'])); toast('Found a singing pebble!'); save(); }
};
async function useSpot(s) { if (SIGNS[s.id]) { for (const t of SIGNS[s.id]) await choose({ title: 'A sign', text: t, items: [{ label: 'Noted' }] }); if (!S.signs.includes(s.id)) S.signs.push(s.id); } else await (s.id.startsWith('peb') ? SPOT.peb(s) : SPOT[s.id](s)); }

/* ---- races ---- */
async function dash(n, t, prize) { const i = await choose({ title: 'Glim Dash', text: [`Collect ${n} glims in ${t} seconds.`, `First win pays ${prize} coins.`], cancel: 'Maybe later', items: [{ label: 'Ready, steady' }] }); if (i === 0) startRace(t, prize); }

/* ---- weather ---- */
function makeWeather(L, R) {
  const w = L.A.weather; if (!w) return; const n = { rain: 220, dust: 90, petal: 90, zed: 36, confetti: 80, snow: 170 }[w], g = new THREE.BufferGeometry(), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = (R() - .5) * 26; a[i * 3 + 1] = R() * 13; a[i * 3 + 2] = (R() - .5) * 26; } g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const cv = document.createElement('canvas'); cv.width = cv.height = 32; const c = cv.getContext('2d'); c.fillStyle = c.strokeStyle = '#fff'; c.lineCap = 'round'; if (w === 'rain') { c.lineWidth = 2.5; c.beginPath(); c.moveTo(18, 3); c.lineTo(14, 29); c.stroke(); } else if (w === 'zed') { c.font = '900 30px sans-serif'; c.textAlign = 'center'; c.fillText('Z', 16, 27); } else { c.beginPath(); c.ellipse(16, 16, w === 'petal' || w === 'confetti' ? 12 : 6, 6, .6, 0, 7); c.fill(); }
  const m = new THREE.Points(g, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(cv), color: { rain: '#d8f1ee', dust: '#ffe3b0', petal: '#ffc2d2', zed: '#fff6e6', confetti: '#ffd27a', snow: '#ffffff' }[w], size: { rain: 20, dust: 9, petal: 13, zed: 24, confetti: 11, snow: 11 }[w] * Math.min(devicePixelRatio || 1, 2) * .8, sizeAttenuation: false, transparent: true, opacity: w === 'rain' ? .5 : .75, depthWrite: false })); m.frustumCulled = false; L.group.add(m); L.weather = { m, w };
}
function tickWeather(dt) { const q = L.weather; if (!q) return; const a = q.m.geometry.attributes.position, v = { rain: [-1, -13, 0], dust: [1.6, -.35, .5], petal: [1.2, -.8, -.6], confetti: [.5, -1.1, -.3], snow: [.7, -1.7, .3], zed: [.2, .7, 0] }[q.w]; q.m.position.set(camAt.x, camAt.y - 3, camAt.z); q.m.visible = S.opts.weather; for (let i = 0; i < a.count; i++) { let x = a.getX(i) + v[0] * dt, y = a.getY(i) + v[1] * dt, z = a.getZ(i) + v[2] * dt; if (y < 0) y += 13; if (y > 13) y -= 13; if (x > 13) x -= 26; if (x < -13) x += 26; if (z > 13) z -= 26; if (z < -13) z += 26; a.setXYZ(i, x, y, z); } a.needsUpdate = true; }

/* ---- where to go next: used by the hint, the arrow and the minimap ---- */
function aimSpot() { const t = S.track && missionAim(S.track); return t || mainAim(); }
function mainAim() {
  const f = S.flags, npc = (a, id) => { const n = AREAS[a].npcs.find(n => n.id === id); return { a, x: n.x, z: n.z }; }, boss = a => ({ a, x: AREAS[a].boss.x, z: AREAS[a].boss.z });
  if (!f.pim) return npc('town', 'pim'); if (!f.oona) return npc('town', 'oona'); if (!f.gate) { const l = AREAS.marsh.lamps.find(l => !f['lamp_' + l.id]); return l ? { a: 'marsh', x: l.x, z: l.z } : { a: 'marsh', x: AREAS.marsh.gate.x, z: AREAS.marsh.gate.z }; }
  if (!f.won && !f.tolliver) return npc('marsh', 'tolliver'); if (!f.won) return boss('light'); if (!f.mort) return npc('town', 'mort'); if (!f.fork) return boss('quarry'); if (!f.nimbus) return boss('heights'); if (!f.fin) return boss('nap'); if (!f.reg) return npc('town', 'reg'); if (!f.tock) return boss('wood'); if (!f.snowman) return boss('larder'); if (!f.dawn) return boss('clock'); if (!f.landlord) return npc('town', 'pinch'); if (!f.blanc) return boss('fair'); return null;
}
function localSpot() { const s = aimSpot(); if (!s) return null; if (s.a === L.id) return s; const e = (S.flags.gate && s.a === 'light' && L.id === 'marsh' ? L.A.exits.find(e => e.opens) : L.A.exits[0]).r; return { x: clamp((e[0] + e[2]) / 2, .8, L.A.W - .8), z: clamp((e[1] + e[3]) / 2, .8, L.A.H - .8) }; }
function tickGuide() {
  const e = $('guide'), s = S.opts.guide && mode === 'field' && !busy && !race && localSpot(); if (!s || Math.hypot(s.x - P.x, s.z - P.z) < 1.8) { e.hidden = true; return; } e.hidden = false; const [x, y] = project(_s.set(s.x, tileH(s.x, s.z) + 2.1, s.z)), m = 54, X = clamp(x, m, innerWidth - m), Y = clamp(y, 118, innerHeight - m), off = X !== x || Y !== y;
  e.style.transform = `translate(${X.toFixed(0)}px,${(Y + (off ? 0 : Math.sin(clock * 5) * 5)).toFixed(0)}px) rotate(${off ? Math.atan2(y - Y, x - X) - Math.PI / 2 : 0}rad)`;
}
function hintText() {
  const f = S.flags; return !f.pim ? 'Harbourmaster Pim is in the town square, shouting. Follow the shouting.' : !f.oona ? 'Oona is standing right beside Pim, pretending to read.' : !f.gate ? 'Take the east road to Saltreed Marsh. One lamp is on the first hill, one is on a stone block in the middle, and one is behind the crab. The raft goes to the last island.' : !f.won && !f.tolliver ? 'There is a buoy stuck in the reeds beside the second marsh lamp. Oona will not leave without him.' : !f.won ? 'Climb the ledges up the front of the lighthouse, ride the golden lift, then jump to the roof.' : !f.mort ? 'Mortimer is standing about in Wickhaven, looking guilty.' : !f.fork || !f.nimbus ? 'You need the Good Spoon (Spoonfall Quarry) and the Softest Pillow (Cloudberry Heights), in either order. The bosses are at the top of each.' : !f.fin ? 'Travel to The Big Nap. The big bouncy pillow takes you up to the crumbling bridge.' : !f.reg ? 'A small rooster called Reggie is waiting in Wickhaven. He has noticed something about the sky.' : !f.tock || !f.snowman ? 'The Great Clock needs its hands. One is in Tickwood: push the blocks onto the round plates to open the gate, then ride the turning platforms. The other is in the Cold Larder: blocks on ice slide until something stops them.' : !f.dawn ? 'Climb the Great Clock. The gate needs one block on its plate on the left, and the lever pulled on the right.' : !f.landlord ? 'Lord Pinchworth is in Wickhaven, making Dot sigh. He is optional, and very strong.'  : !f.blanc ? 'The Midnight Carnival is on the map. Win tickets at the stalls, then see to the Duchess on the main stage.' : 'You have done the big things. Check the quest log and badges for the rest.';
}

/* ---- minimap, drawn at the same angle as the world ---- */
const mini = { key: '' };
function drawMini() {
  const c = $('mini'); c.hidden = !S.opts.map || mode !== 'field'; if (c.hidden) return; const W = S.opts.map > 1 ? 240 : 150, A = L.A, k = W / (A.W + A.H), g = c.getContext('2d'), at = (x, z) => [(x - z + A.H) * k, (x + z) * k / 2 + 2]; const h = (A.W + A.H) * k / 2 + 4;
  if (mini.key !== L.id) { mini.key = L.id; c.width = W; c.height = Math.ceil(h); const o = mini.bg = document.createElement('canvas'); o.width = W; o.height = c.height; const q = o.getContext('2d'); for (let z = 0; z < A.H; z++) for (let x = 0; x < A.W; x++) { const t = L.H.h[z * A.W + x]; if (!t) continue; const y = L.H.ty[z * A.W + x]; q.fillStyle = y === 'T' ? '#e2665c' : new THREE.Color(TILE[y][0]).offsetHSL(0, 0, Math.min(.1, t * .012) - .06).getStyle(); const [a, b] = at(x, z); q.beginPath(); q.moveTo(a, b); q.lineTo(a + k + .4, b + k / 2 + .2); q.lineTo(a, b + k + .4); q.lineTo(a - k - .4, b + k / 2 + .2); q.fill(); } }
  g.clearRect(0, 0, W, c.height); g.drawImage(mini.bg, 0, 0); const dot = (x, z, r, f) => { const [a, b] = at(x, z); g.fillStyle = f; g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); g.stroke(); };
  for (const l of L.lamps) dot(l.x, l.z, 2.6, l.on ? '#ffe08a' : '#6d6788'); for (const n of L.npcs) dot(n.x, n.z, n.mark ? 3.4 : 2.2, n.mark === '?' ? '#ff9d8f' : n.mark ? '#ffd23f' : '#9ff0c8'); for (const q of L.chests) if (!q.open) dot(q.x, q.z, 2.2, '#e0834f'); const s = localSpot(); if (s && Math.sin(clock * 5) > -.4) dot(s.x, s.z, 3.6, '#ef6a5b'); dot(P.x, P.z, 3.6, '#ffffff');
}

/* ---- little things that happen while you walk ---- */
let chatT = 14; const blob = new THREE.Mesh(new THREE.CircleGeometry(.27, 18), new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: .35, depthWrite: false })); blob.rotation.x = -Math.PI / 2;
function chatter(dt) { if (!S.opts.chat || busy || race || whack || S.team.length < 2 || H.length) return; if ((chatT -= dt) > 0) return; chatT = 18 + Math.random() * 16; const id = pick(S.team.slice(0, 3)), m = team3[id]; if (m) bubble(() => _s.copy(m.position).add(new V3(0, 1.55, 0)), pick(CHATTER[id]), 3); }
async function campChat() { if (!S.opts.chat) return; const c = CHATS.find(c => !S.chats.includes(c[0]) && c[1]({ ...S.flags, inNap: S.flags.inNap })); if (!c) return; S.chats.push(c[0]); for (const [w, l] of c.slice(2)) if (has(w)) await say(w, l); }
function smash(c) { L.crates.splice(L.crates.indexOf(c), 1); L.solids.splice(L.solids.indexOf(c.sol), 1); L.group.remove(c.m); Snd.fx('crumble'); Pad.rumble(.4, 120); const p = new V3(c.x, c.y + .4, c.z); burst(p, '#c08a55', 22, 4); S.stats.crates++; const n = 2 + Math.floor(Math.random() * 7); if (Math.random() < .14) { give('honey', 1); popText(p, 'Honey!', 'heal'); } else { S.coins += n; popText(p, '+' + n, 'great'); Snd.fx('coin'); } hud(); }

/* ---- badges ---- */
const BADGES = [
  ['Lamplighter', 'Relight the lighthouse', () => S.flags.won], ['Goodnight, Everyone', 'Put the Big Yawn to bed', () => S.flags.fin], ['Rent Strike', 'Beat Lord Pinchworth', () => S.flags.landlord], ['Goose Whisperer', 'Beat Baron Honkington', () => S.flags.goose], ['In a Pickle', 'Catch all five pickles', () => S.flags.pickleDone], ['Drawer Full', 'Find all 21 socks', () => S.socks.length >= 21],
  ['Dazzling', 'Earn a Dazzling grade', () => S.stats.dazzling > 0], ['Consistently Dazzling', 'Earn ten Dazzling grades', () => S.stats.dazzling >= 10], ['Untouchable', 'Win a battle without a scratch', () => S.stats.clean > 0], ['Combo Lamp', 'Reach a streak of 12', () => S.stats.streak >= 12], ['Better Together', 'Use five Team-Ups', () => S.stats.teams >= 5], ['Strategic Retreat', 'Run away five times', () => S.stats.fled >= 5],
  ['All That Glitters', 'Beat a golden foe', () => S.stats.golden > 0], ['Know Your Enemy', 'Fill the foe journal', () => JOURNAL().every(k => S.seen[k])], ['Home Cooking', 'Cook ten dishes', () => S.stats.cooked >= 10], ['Fishmonger', 'Catch every kind of fish', () => Object.keys(S.fish).length >= FISH.length], ['Crate Expectations', 'Smash 50 crates', () => S.stats.crates >= 50], ['Charmed', 'Own twelve charms', () => S.charms.length >= 12], ['Well Read', 'Read every sign', () => S.signs.length >= Object.keys(SIGNS).length], ['Again, Again!', 'Finish New Game Plus', () => S.ng > 0 && S.flags.fin],
  ['Show Stopper', 'Beat Duchess Blancmange', () => S.flags.blanc], ['Encore!', 'Clear the whole Encore', () => S.encore === 6], ['Mad as a Hatter\'s Moth', 'Own every hat', () => S.hats.length >= Object.keys(HATS).length], ['Bonk Artist', 'Score 25 at Bonk-a-Gloomlet', () => S.whack >= 25]];
const JOURNAL = () => Object.keys(FOE).filter(k => k !== 'practice');
function checkBadges() { if (mode === 'title') return; BADGES.forEach(([n, , f], i) => { if (!S.badges.includes(i) && f()) { S.badges.push(i); if (toastT <= 0) toast('Badge earned: ' + n); else wait(3).then(() => toast('Badge earned: ' + n)); } }); }

/* ---- the menu ---- */
const cyc = (k, list, d = 1) => { S.opts[k] = (list.indexOf(S.opts[k]) + d + list.length) % list.length; S.opts[k] = list[S.opts[k]]; };
function applyOpts() {
  const o = S.opts, c = document.body.classList, set = { bigtext: o.big > 0, hugetext: o.big > 1, hicon: o.ring, bigring: o.ringbig, foehp: o.foehp, dark: o.dark, cb: o.cb, still: o.still, lefty: o.left, bigmap: o.map > 1 }; for (const k in set) c.toggle(k, !!set[k]);
  calm = sysCalm || !!o.still; Snd.vol(o.mute ? 0 : o.mv, o.mute ? 0 : o.sv); camWant = zoomed(); $('fps').hidden = !o.fps; mini.key = ''; wantQuality();
}
// The View key on a phone steps the camera without a trip to the settings.
addEventListener('phone:view', () => { S.opts.cam = (S.opts.cam + 1) % 3; camWant = zoomed(); keepOpts(); });
async function partyPage() {
  let at = 0; for (; ;) {
    const i = await choose({ title: 'Party', at, cancel: true, text: S.team.length > 3 ? 'The first three fight. Pick someone to equip a charm or move them.' : 'Pick someone to equip a charm.', items: S.team.map((id, n) => ({ label: HERO[id].name + (n > 2 ? ' (resting)' : ''), note: S.worn[id] ? CHARMS[S.worn[id]].name : 'No charm', tip: `${S.hp[id]}/${stat(id, 'hp')} HP. Attack ${Math.round(stat(id, 'atk'))}, defence ${Math.round(stat(id, 'def'))}, Arts ${Math.round(stat(id, 'mag'))}, speed ${stat(id, 'spd')}.` })) }); if (i < 0) return; at = i; const id = S.team[i];
    const c = await choose({ title: HERO[id].name, cancel: true, img: faces[id], text: `${S.hp[id]}/${stat(id, 'hp')} HP. Attack ${Math.round(stat(id, 'atk'))}, defence ${Math.round(stat(id, 'def'))}, Arts ${Math.round(stat(id, 'mag'))}, speed ${stat(id, 'spd')}.`, items: [{ label: 'Change charm', note: S.worn[id] ? CHARMS[S.worn[id]].name : 'None' }, { label: 'Look at Arts', note: ARTS.filter(a => knows(id, a)).length + '' }, ...(S.hats.length ? [{ label: 'Change hat', note: S.hat[id] ? HATS[S.hat[id]][0] : 'None' }] : []), ...(S.team.length > 3 && i ? [{ label: i > 2 ? 'Join the front three' : 'Take a rest' }] : [])] });
    if (c === 0) { if (!S.charms.length) { toast('No charms yet. Chests, shops and side missions have them.'); continue; } const j = await choose({ title: 'Charm for ' + HERO[id].name, cancel: true, items: [{ label: 'Nothing', tip: 'Bare and brave. ' + wouldBe(id) }, ...S.charms.map(k => { const by = S.team.find(t => S.worn[t] === k); return { label: CHARMS[k].name, note: by ? HERO[by].name : '', tip: CHARMS[k].tip + '. ' + (by === id ? 'Wearing it now.' : [wouldBe(id, k), by && S.worn[id] ? HERO[by].name + ' gets yours' : ''].filter(Boolean).join('. ')) }; })] }); if (j < 0) continue; wear(id, S.charms[j - 1]); }
    if (closeAll) return; const swap = S.hats.length ? 3 : 2;
    if (c === 1) { const l = ARTS.filter(a => a.who === id && (a.lvl <= S.lvl ? knows(id, a) : !a.need)).sort((a, b) => (a.lvl > S.lvl) - (b.lvl > S.lvl) || (a.lvl > S.lvl ? a.lvl - b.lvl : 0)); await choose({ title: HERO[id].name + '\'s Arts', cancel: true, items: l.map(a => a.lvl > S.lvl ? { label: '???', note: 'Level ' + a.lvl, off: `Learned at level ${a.lvl}.`, tip: `Learned at level ${a.lvl}.` } : { label: a.name, note: cost(a) + ' Glow' + (a.el ? ' · ' + EL[a.el] : ''), tip: a.tip }) }); }
    if (c === 2 && S.hats.length) { const j = await choose({ title: 'A hat for ' + HERO[id].name, cancel: true, items: [{ label: 'No hat' }, ...S.hats.map(k => ({ label: HATS[k][0], note: S.hat[id] === k ? 'Wearing' : '' }))] }); if (j >= 0) { if (j) S.hat[id] = S.hats[j - 1]; else delete S.hat[id]; Snd.fx('sock'); refit(); } }
    if (c === swap) { const o = i > 2 ? 1 + await choose({ title: 'Swap places with?', items: [1, 2].map(n => ({ label: HERO[S.team[n]].name })) }) : 3; [S.team[i], S.team[o]] = [S.team[o], S.team[i]]; joinModels(); }
  }
}
async function journal() {
  let at = 0; for (; ;) { const ks = JOURNAL(), i = await choose({ title: 'Foe journal', at, cancel: true, text: `${ks.filter(k => S.seen[k]).length} of ${ks.length} met.`, items: ks.map(k => ({ label: S.seen[k] ? FOE[k].name : '???', note: S.seen[k] ? '×' + S.seen[k] : '', off: !S.seen[k] && 'Not met yet.' })) }); if (i < 0) return; at = i; const k = ks[i], f = FOE[k]; await choose({ title: f.name, img: portrait(f.model && k !== 'shears' ? f.model : k), text: [`${f.hp} HP, attack ${f.atk}, defence ${f.def}. Weak to ${EL[f.weak]}.`, 'Lives in ' + homes(k) + '.', ...(DROP[k] ? ['Drops ' + PANTRY[DROP[k]] + '.'] : []), 'Moves: ' + [...new Set([...f.moves, ...(f.rage || []), ...(f.phases || []).flatMap(p => p[2])].map(m => m.n))].join(', ') + '.', '"' + f.talk[0] + '"'], items: [{ label: 'Close' }] }); }
}
async function badges() { await choose({ title: 'Badges', text: `${S.badges.length} of ${BADGES.length} earned.`, cancel: true, items: BADGES.map(([n, t], i) => { const got = S.badges.includes(i), p = !got && PROG[n] && PROG[n](); return { label: (got ? '★ ' : '☆ ') + n, note: p ? `${Math.min(p[0], p[1])} of ${p[1]}` : '', tip: t + '.' }; }) }); }
async function statsPage() { const s = S.stats, t = s.perfect + s.good + s.miss || 1; await choose({ title: 'The numbers', text: [`Time played: ${Math.floor(S.time / 3600)} h ${Math.floor(S.time / 60) % 60} min`, `Battles won or fled: ${s.battles}, of which fled: ${s.fled}`, `Perfect presses: ${s.perfect} (${Math.round(s.perfect / t * 100)}%). Best streak: ${s.streak}`, `Coins earned in battle: ${s.coins}. Coins spent: ${s.spent}`, `Crates smashed: ${s.crates}. Fish caught: ${s.fish}. Dishes cooked: ${s.cooked}`, `Socks: ${S.socks.length} of 21. Chests: ${S.opened.length} of ${Object.values(AREAS).reduce((a, A) => a + A.chests.length, 0)}`, `Bounties paid: ${s.bounties}. Best bell run: ${S.bells || 0}`, `Carnival tickets: ${S.tickets}. Hats: ${S.hats.length} of ${Object.keys(HATS).length}. Best bonk score: ${S.whack || 0}`], items: [{ label: 'Impressive' }] }); }
async function photo() { // hides the interface; pan with the arrows, zoom with the action button
  $('hud').hidden = true; toast('Photo mode. Arrows pan, action zooms, back exits.'); focus = { x: P.x, y: P.y, z: P.z }; let done; const p = new Promise(r => done = r), f = dt => { const x = (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0) + Pad.x, y = (held.has('down') ? 1 : 0) - (held.has('up') ? 1 : 0) + Pad.y; focus.x += (x + y) * 5 * dt; focus.z += (y - x) * 5 * dt; }, sizes = [5.6, 9, 13, 3.4]; let i = 0;
  const h = a => { if (a === 'ok' || a === 'jump') camWant = sizes[i = (i + 1) % 4]; if (a === 'back' || a === 'menu') done(); }; h.tap = 1; H.push(h); runs.add(f); await p; runs.delete(f); pop(h); lookAt(); camWant = zoomed(); $('hud').hidden = false;
}
let pauseAt = 'Quest log'; // the menu opens where you left it
async function pause() {
  closeAll = false; lib('back', { show: true }); const out = !L.A.inside && has('oona') && !race && !whack; for (; ;) {
    const rows = [...(race ? [['Give up the race', null]] : []), ['Quest log', questLog, `${jobs().filter(j => j.done).length} of ${jobs().length}`], ['Party and charms', partyPage], ['Satchel', useItems], ['Where now?', hintPage], ...(out ? [['World map', null]] : []), ...(race || whack ? [] : [['Quick travel', travel]]), ['Left to find here', leftPage, L.A.inside ? '' : leftCount(L.id) + ''], ['Records', records], ['Photo mode', photo], ['Options', options], ['Save game', saveNow], ['Save code', () => codePanel(false)], ['How to play', help], ['Patch notes', patchNotes], ['Quit to title', null], ...(LIB ? [['Back to library', () => lib('exit')]] : [])];
    const i = await choose({ title: 'Having a sit down', place: 'mid two', at: Math.max(0, rows.findIndex(r => r[0] === pauseAt)), text: `${L.A.name}. Level ${S.lvl}, ${need() - S.xp} XP to the next. Glow ${S.glow}/${S.maxGlow}. ${completion()}% complete.`, cancel: 'Resume', items: rows.map(r => ({ label: r[0], note: r[2] })) }); if (i < 0) break; const n = pauseAt = rows[i][0];
    if (n === 'World map') { lib('back', { show: false }); return leave({}); }
    if (n === 'Give up the race') { for (const g of race.g) L.group.remove(g.m); race = null; toast('The race is off. The glims have gone home.'); break; }
    if (n === 'Quit to title') { if (await choose({ title: 'Quit to the title?', text: 'Your game is saved first.', items: [{ label: 'Keep playing' }, { label: 'Save and quit' }] }) === 1) { quitting = true; break; } continue; }
    const r = await rows[i][1](); if (n !== 'Save game') save(); if (closeAll || n === 'Photo mode' || (n === 'Quick travel' && r)) break;
  } lib('back', { show: false });
}
async function credits() {
  const e = $('credits'), s = S.stats; await iris(false); mode = 'credits'; $('hud').hidden = true; e.hidden = false; const box = $('roll'); box.textContent = ''; const add = (t, l) => { const x = document.createElement(t); x.textContent = l; box.append(x); };
  add('h2', S.flags.dawn ? 'Good Morning' : 'Goodnight'); for (const [h, l] of [['Produced by', ['Jack Orville Rose Jr']], ['Starring', ['Wick, as the lamp', 'Oona, as the scholar', 'Tolliver, as the buoy', 'Mortimer, as himself, reluctantly', ...(has('reg') ? ['Introducing Reggie, as the morning'] : [])]], ['Also starring', ['Gerald, who did his own stunts', 'Five pickles (they have an agent)', 'Baron Honkington, under protest', 'Forkenstein and his mother', 'Captain Nimbus, asleep', 'The Big Yawn, also asleep', ...(S.flags.dawn ? ['Grandfather Tock, awake since the snow', 'The Snowmanager, now on holiday', 'Three A.M., in his best dressing gown'] : [])]], ['Trousers', ['Clement\'s own']], ['Socks', [S.socks.length + ' of 21 located']], ['Your night in numbers', [`Level ${S.lvl}`, `${s.battles} battles`, `${s.perfect} perfect presses`, `${s.fish} fish, ${s.cooked} dishes, ${s.crates} crates`, `${jobs().filter(j => j.done).length} of ${jobs().length} side missions`]], ['No moths were harmed', ['One did fly straight into the lighthouse. She is fine. She did it again.']], ['Thank you for playing', [S.flags.dawn ? 'Have a lovely day.' : 'Goodnight. The morning can wait. Can it?']]]) { add('h3', h); for (const x of l) add('p', x); }
  box.style.transform = `translate(-50%,${innerHeight}px)`; await iris(true); let y = innerHeight, fast = 1, end = false; const h = a => { if (a === 'back' || a === 'menu') end = true; else fast = 4; }; h.tap = 1; H.push(h); await new Promise(r => { const f = dt => { y -= 46 * fast * dt; fast = Math.max(1, fast - dt * 6); box.style.transform = `translate(-50%,${y}px)`; if (end || y < -box.offsetHeight) { runs.delete(f); r(); } }; runs.add(f); }); pop(h); await iris(false); e.hidden = true; mode = 'field'; $('hud').hidden = false; await iris(true, .1);
}
async function patchNotes() { const p20 = [...PATCH20, ['100 sprite improvements', SPRITES.map(s => `${(WHO[s[0]] || [(FOE[s[0]] || {}).name || { tin: 'Townsfolk', duckling: 'Racing ducks', pebble: 'Singing pebbles', dummy: 'Practice dummy', sock: 'Odd socks', snuffer: 'The Snuffer' }[s[0]] || s[0]])[0]}: ${s[1]}`)], ['100 map improvements', MAPS.map(m => `${AREAS[m[0]].name}: ${m[1]}`)]], i = (await choose({ title: 'Patch notes', cancel: true, items: [{ label: 'Patch 2.1: Creature Comforts', note: '100 improvements' }, { label: 'Patch 2.0: Good Morning', note: p20.reduce((a, x) => a + x[1].length, 0) + ' changes' }, { label: 'Patch 1.1: The Midnight Carnival', note: PATCH11.reduce((a, x) => a + x[1].length, 0) + ' upgrades' }, { label: 'Patch 1.0: The Big Yawn', note: '100 upgrades' }] })) - 2; if (i < -2) return; let n = 0; await choose({ title: ['Patch 2.1: Creature Comforts', 'Patch 2.0: Good Morning', 'Patch 1.1: The Midnight Carnival', 'Patch 1.0: 100 upgrades'][i + 2], place: 'mid wide', text: [PATCH21, p20, PATCH11, PATCH][i + 2].flatMap(([h, l]) => ['# ' + h, ...l.map(t => ++n + '. ' + t)]), items: [{ label: 'That is a lot' }] }); }
