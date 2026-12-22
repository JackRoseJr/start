/* Menus, side activities, options and helpers added in Patch 1.0. */
let freeze = 0, skipScene = false; // hit-stop time left; whether the current scene is being skipped
const zoomed = () => [4.7, 5.6, 7][S.opts.cam];
const BVshake = () => { if (!calm && S.opts.shake) tween(.7, p => { camAt.x += Math.sin(p * 60) * .06 * (1 - p); camAt.y += Math.cos(p * 73) * .05 * (1 - p); }); };
function portrait(k) { // drawn the first time it is needed
  if (faces[k] || !MODELS[k]) return faces[k] || ''; const f = MODELS[k](FOE[k] && FOE[k].big); f.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(f), c = b.getCenter(new V3()), s = b.getSize(new V3()); return faces[k] = snapFace(f, c.y, Math.max(s.x, s.y, .5) * 3 + s.z * .5, '#cfd9ea');
}
async function giveCharm(id) { if (S.charms.includes(id)) { S.coins += 120; toast('You already have the ' + CHARMS[id].name + ', so it was swapped for 120 coins.'); hud(); return; } S.charms.push(id); Snd.fx('chest'); await choose({ title: 'New charm: ' + CHARMS[id].name, text: [CHARMS[id].tip + '.', 'Equip it from the Party page of the menu.'], items: [{ label: 'Ooh' }] }); }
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
    w.forEach(x => x.c = Math.ceil(x.c * cut)); const i = await choose({ title: who === 'dot' ? 'Dot\'s Everything' : 'Norbert\'s Cloud Shop', text: `You have ${S.coins} coins.` + (cut < 1 ? ' Everything is half price!' : ''), cancel: 'Leave', at, items: w.map(x => ({ label: x.label, note: x.c + ' coins', tip: x.tip, off: x.c > S.coins && 'Not enough coins. There is a loud sigh.' })) }); if (i < 0) return;
    at = i; const x = w[i]; S.coins -= x.c; S.stats.spent += x.c; Snd.fx('coin'); if (x.k === 'w1') { S.flags.w1 = a + 1; S.boost.atk += 3; } else if (x.k === 'w2') { S.flags.w2 = d + 1; S.boost.def += 2; } else if (x.k.startsWith('charm:')) await giveCharm(x.k.slice(6)); else give(x.k, 1); hud();
  }
}

/* ---- cooking with Mrs. Fennel ---- */
async function cook() {
  let at = 0; for (; ;) {
    const can = n => Object.entries(n).every(([k, c]) => (S.pantry[k] || 0) >= c), i = await choose({ title: 'Fennel\'s kitchen', at, cancel: 'Done', text: ['Your pantry: ' + (Object.keys(PANTRY).filter(k => S.pantry[k]).map(k => PANTRY[k] + ' ×' + S.pantry[k]).join(', ') || 'nothing but hope') + '.', 'Foes drop ingredients after a battle.'], items: RECIPES.map(([k, n]) => ({ label: ITEMS[k].name, note: Object.entries(n).map(([a, c]) => c + ' ' + PANTRY[a]).join(', '), tip: ITEMS[k].tip + ' You have ' + (S.bag[k] || 0) + '.', off: !can(n) && 'Not enough ingredients yet.' })) }); if (i < 0) return;
    at = i; const [k, n] = RECIPES[i]; for (const a in n) S.pantry[a] -= n[a]; const q = await timeNeedle('Take it off the heat in the middle'); give(k, q === 2 ? 2 : 1); S.stats.cooked++; Snd.fx('chest'); toast(q === 2 ? 'Perfectly done. That makes two!' : q ? ITEMS[k].name + ' is ready!' : ITEMS[k].name + ' is ready. It is a bit crispy.');
  }
}

/* ---- fishing ---- */
const FISH = [['Sprat', 6], ['Boot (left)', 1], ['Sardonic Sardine', 12], ['Boot (right)', 1], ['Flatfish, Unironed', 18], ['Haddock with a Hat', 24], ['Emotional Eel', 30], ['Suspicious Trout', 36], ['Cod Almighty', 45], ['Lantern Fish (cousin?)', 60], ['Sky Herring', 50], ['The One That Got Away', 120]];
async function fish(cloud) {
  await say('wick', cloud ? 'Can you fish in a cloud? Let us find out.' : 'Right. Me, the sea, and a stick with ambitions.');
  for (; ;) {
    const sp = new V3(P.x + 1.1, .25, P.z + (cloud ? 1.6 : 1.2)); team3.wick.swing = 1; Snd.fx('swing'); await wait(.4); burst(sp, '#dff7f2', 8, 2); toast('Wait for it...'); await wait(1 + Math.random() * 2.2); popText(sp, '!', 'bad'); Snd.fx('encounter'); const a = await timeRing(() => sp, .7); let got = null;
    if (a) { const b = await timeNeedle('Reel it in'), luck = a + b + Math.random() * 1.6; const pool = luck > 4.6 ? [8, 9, cloud ? 10 : 11, 11] : luck > 3.2 ? [5, 6, 7, cloud ? 10 : 8] : [0, 1, 2, 3, 4]; if (b) got = pick(pool); }
    if (got === null) { Snd.fx('splash'); toast(pick(['It got away. It waved.', 'Nothing but seaweed.', 'The fish took your bait and your confidence.'])); } else { const [n, c] = FISH[got], first = !S.fish[got]; S.fish[got] = (S.fish[got] || 0) + 1; S.coins += c; S.stats.fish++; Snd.fx('chest'); burst(sp, '#ffe08a', 16, 3); toast(`Caught: ${n}${first ? ' (new!)' : ''}. Sold for ${c}.`); }
    hud(); const kinds = Object.keys(S.fish).length; if (kinds >= 8 && !S.flags.fishDone) { S.flags.fishDone = 1; await say('tolliver', 'Eight kinds! I know most of those by name. Do not tell them where they went.'); await giveCharm('spring'); S.maxGlow += 5; toast('Side mission done: Gone Fishing. Max Glow +5'); }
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
  const i = await choose({ title: 'Bounty board', text: 'Take one. The harbour pays on return.', cancel: 'Not today', items: offers.map(o => ({ label: `${o.n} × ${FOE[o.f].name}`, note: o.c + ' coins', tip: pick(['"It looked at me funny."', '"It ate my fence."', '"Too loud."', '"Personal reasons."', '"It knows what it did."']) })) }); if (i >= 0) { const o = offers[i]; S.bounty = { ...o, s: S.seen[o.f] || 0 }; toast('Bounty accepted: ' + FOE[o.f].name); }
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
  const w = L.A.weather; if (!w) return; const n = { rain: 220, dust: 90, petal: 90, zed: 36, confetti: 80 }[w], g = new THREE.BufferGeometry(), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = (R() - .5) * 26; a[i * 3 + 1] = R() * 13; a[i * 3 + 2] = (R() - .5) * 26; } g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const cv = document.createElement('canvas'); cv.width = cv.height = 32; const c = cv.getContext('2d'); c.fillStyle = c.strokeStyle = '#fff'; c.lineCap = 'round'; if (w === 'rain') { c.lineWidth = 2.5; c.beginPath(); c.moveTo(18, 3); c.lineTo(14, 29); c.stroke(); } else if (w === 'zed') { c.font = '900 30px sans-serif'; c.textAlign = 'center'; c.fillText('Z', 16, 27); } else { c.beginPath(); c.ellipse(16, 16, w === 'petal' || w === 'confetti' ? 12 : 6, 6, .6, 0, 7); c.fill(); }
  const m = new THREE.Points(g, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(cv), color: { rain: '#d8f1ee', dust: '#ffe3b0', petal: '#ffc2d2', zed: '#fff6e6', confetti: '#ffd27a' }[w], size: { rain: 20, dust: 9, petal: 13, zed: 24, confetti: 11 }[w] * Math.min(devicePixelRatio || 1, 2) * .8, sizeAttenuation: false, transparent: true, opacity: w === 'rain' ? .5 : .75, depthWrite: false })); m.frustumCulled = false; L.group.add(m); L.weather = { m, w };
}
function tickWeather(dt) { const q = L.weather; if (!q) return; const a = q.m.geometry.attributes.position, v = { rain: [-1, -13, 0], dust: [1.6, -.35, .5], petal: [1.2, -.8, -.6], confetti: [.5, -1.1, -.3], zed: [.2, .7, 0] }[q.w]; q.m.position.set(camAt.x, camAt.y - 3, camAt.z); q.m.visible = S.opts.weather; for (let i = 0; i < a.count; i++) { let x = a.getX(i) + v[0] * dt, y = a.getY(i) + v[1] * dt, z = a.getZ(i) + v[2] * dt; if (y < 0) y += 13; if (y > 13) y -= 13; if (x > 13) x -= 26; if (x < -13) x += 26; if (z > 13) z -= 26; if (z < -13) z += 26; a.setXYZ(i, x, y, z); } a.needsUpdate = true; }

/* ---- where to go next: used by the hint, the arrow and the minimap ---- */
function aimSpot() {
  const f = S.flags, npc = (a, id) => { const n = AREAS[a].npcs.find(n => n.id === id); return { a, x: n.x, z: n.z }; }, boss = a => ({ a, x: AREAS[a].boss.x, z: AREAS[a].boss.z });
  if (!f.pim) return npc('town', 'pim'); if (!f.oona) return npc('town', 'oona'); if (!f.gate) { const l = AREAS.marsh.lamps.find(l => !f['lamp_' + l.id]); return l ? { a: 'marsh', x: l.x, z: l.z } : { a: 'marsh', ...AREAS.marsh.gate }; }
  if (!f.won) return boss('light'); if (!f.mort) return npc('town', 'mort'); if (!f.fork) return boss('quarry'); if (!f.nimbus) return boss('heights'); if (!f.fin) return boss('nap'); if (!f.landlord) return npc('town', 'pinch'); if (!f.blanc) return boss('fair'); return null;
}
function localSpot() { const s = aimSpot(); if (!s) return null; if (s.a === L.id) return s; const e = (S.flags.gate && s.a === 'light' && L.id === 'marsh' ? L.A.exits.find(e => e.opens) : L.A.exits[0]).r; return { x: clamp((e[0] + e[2]) / 2, .8, L.A.W - .8), z: clamp((e[1] + e[3]) / 2, .8, L.A.H - .8) }; }
function tickGuide() {
  const e = $('guide'), s = S.opts.guide && mode === 'field' && !busy && !race && localSpot(); if (!s || Math.hypot(s.x - P.x, s.z - P.z) < 1.8) { e.hidden = true; return; } e.hidden = false; const [x, y] = project(_s.set(s.x, tileH(s.x, s.z) + 2.1, s.z)), m = 54, X = clamp(x, m, innerWidth - m), Y = clamp(y, 118, innerHeight - m), off = X !== x || Y !== y;
  e.style.transform = `translate(${X.toFixed(0)}px,${(Y + (off ? 0 : Math.sin(clock * 5) * 5)).toFixed(0)}px) rotate(${off ? Math.atan2(y - Y, x - X) - Math.PI / 2 : 0}rad)`;
}
function hintText() {
  const f = S.flags; return !f.pim ? 'Harbourmaster Pim is in the town square, shouting. Follow the shouting.' : !f.oona ? 'Oona is standing right beside Pim, pretending to read.' : !f.gate ? 'Take the east road to Saltreed Marsh. One lamp is on the first hill, one is on a stone block in the middle, and one is behind the crab. The raft goes to the last island.' : !f.won ? 'Climb the ledges up the front of the lighthouse, ride the golden lift, then jump to the roof.' : !f.mort ? 'Mortimer is standing about in Wickhaven, looking guilty.' : !f.fork || !f.nimbus ? 'You need the Good Spoon (Spoonfall Quarry) and the Softest Pillow (Cloudberry Heights), in either order. The bosses are at the top of each.' : !f.fin ? 'Travel to The Big Nap. The big bouncy pillow takes you up to the crumbling bridge.' : !f.landlord ? 'Lord Pinchworth is in Wickhaven, making Dot sigh. He is optional, and very strong.'  : !f.blanc ? 'The Midnight Carnival is on the map. Win tickets at the stalls, then see to the Duchess on the main stage.' : 'You have done the big things. Check the quest log and badges for the rest.';
}

/* ---- minimap, drawn at the same angle as the world ---- */
const mini = { key: '' };
function drawMini() {
  const c = $('mini'); c.hidden = !S.opts.map || mode !== 'field'; if (c.hidden) return; const A = L.A, k = 150 / (A.W + A.H), g = c.getContext('2d'), at = (x, z) => [(x - z + A.H) * k, (x + z) * k / 2 + 2]; const h = (A.W + A.H) * k / 2 + 4;
  if (mini.key !== L.id) { mini.key = L.id; c.height = Math.ceil(h); const o = mini.bg = document.createElement('canvas'); o.width = 150; o.height = c.height; const q = o.getContext('2d'); for (let z = 0; z < A.H; z++) for (let x = 0; x < A.W; x++) { const t = L.H.h[z * A.W + x]; if (!t) continue; const y = L.H.ty[z * A.W + x]; q.fillStyle = y === 'T' ? '#e2665c' : new THREE.Color(TILE[y][0]).offsetHSL(0, 0, Math.min(.1, t * .012) - .06).getStyle(); const [a, b] = at(x, z); q.beginPath(); q.moveTo(a, b); q.lineTo(a + k + .4, b + k / 2 + .2); q.lineTo(a, b + k + .4); q.lineTo(a - k - .4, b + k / 2 + .2); q.fill(); } }
  g.clearRect(0, 0, 150, c.height); g.drawImage(mini.bg, 0, 0); const dot = (x, z, r, f) => { const [a, b] = at(x, z); g.fillStyle = f; g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); g.stroke(); };
  for (const l of L.lamps) dot(l.x, l.z, 2.6, l.on ? '#ffe08a' : '#6d6788'); for (const n of L.npcs) dot(n.x, n.z, 2.2, '#9ff0c8'); for (const q of L.chests) if (!q.open) dot(q.x, q.z, 2.2, '#e0834f'); const s = localSpot(); if (s && Math.sin(clock * 5) > -.4) dot(s.x, s.z, 3.6, '#ef6a5b'); dot(P.x, P.z, 3.6, '#ffffff');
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
  ['All That Glitters', 'Beat a golden foe', () => S.stats.golden > 0], ['Know Your Enemy', 'Fill the foe journal', () => JOURNAL().every(k => S.seen[k])], ['Home Cooking', 'Cook ten dishes', () => S.stats.cooked >= 10], ['Fishmonger', 'Catch every kind of fish', () => Object.keys(S.fish).length >= FISH.length], ['Crate Expectations', 'Smash 50 crates', () => S.stats.crates >= 50], ['Charmed', 'Own all twelve charms', () => S.charms.length >= 12], ['Well Read', 'Read every sign', () => S.signs.length >= Object.keys(SIGNS).length], ['Again, Again!', 'Finish New Game Plus', () => S.ng > 0 && S.flags.fin],
  ['Show Stopper', 'Beat Duchess Blancmange', () => S.flags.blanc], ['Encore!', 'Clear the whole Encore', () => S.encore === 6], ['Mad as a Hatter\'s Moth', 'Own every hat', () => S.hats.length >= Object.keys(HATS).length], ['Bonk Artist', 'Score 25 at Bonk-a-Gloomlet', () => S.whack >= 25]];
const JOURNAL = () => Object.keys(FOE).filter(k => k !== 'practice');
function checkBadges() { if (mode === 'title') return; BADGES.forEach(([n, , f], i) => { if (!S.badges.includes(i) && f()) { S.badges.push(i); if (toastT <= 0) toast('Badge earned: ' + n); else wait(3).then(() => toast('Badge earned: ' + n)); } }); }

/* ---- the menu ---- */
const cyc = (k, list) => { S.opts[k] = (list.indexOf(S.opts[k]) + 1) % list.length; S.opts[k] = list[S.opts[k]]; };
async function options() {
  let at = 0; const on = v => v ? 'On' : 'Off', bar = v => v ? '●'.repeat(v) + '○'.repeat(5 - v) : 'Off'; for (; ;) {
    const o = S.opts, rows = [['Difficulty', ['Cosy', 'Classic', 'Spicy'][o.diff], 'Changes how hard foes hit and how tough they are.', () => cyc('diff', [0, 1, 2])], ['Timing', ['Normal', 'Relaxed', 'Automatic'][o.time], 'Relaxed widens every timed press. Automatic never misses.', () => cyc('time', [0, 1, 2])], ['Mashing', o.hold ? 'Hold' : 'Tap', 'Hold fills mash meters by themselves.', () => o.hold = !o.hold], ['Battle speed', ['1×', '1.5×', '2×'][o.speed], 'Speeds up everything except the timing rings.', () => cyc('speed', [0, 1, 2])],
      ['Music', bar(o.mv), '', () => { o.mv = (o.mv + 1) % 6; Snd.vol(o.mv, o.sv); }], ['Sound effects', bar(o.sv), '', () => { o.sv = (o.sv + 1) % 6; Snd.vol(o.mv, o.sv); }], ['Text speed', ['Slow', 'Normal', 'Instant'][o.text], '', () => cyc('text', [0, 1, 2])], ['Text size', o.big ? 'Large' : 'Normal', '', () => { o.big = !o.big; applyOpts(); }], ['Camera', ['Close', 'Normal', 'Far'][o.cam], '', () => { cyc('cam', [0, 1, 2]); camWant = zoomed(); }], ['High-contrast rings', on(o.ring), 'Thick black and white timing rings.', () => { o.ring = !o.ring; applyOpts(); }],
      ['Screen shake', on(o.shake), '', () => o.shake = !o.shake], ['Controller rumble', on(o.rumble), '', () => o.rumble = !o.rumble], ['Swap A and B', on(o.ab), 'Swaps confirm and back on a controller.', () => o.ab = !o.ab], ['Minimap', on(o.map), '', () => o.map = !o.map], ['Guide arrow', on(o.guide), 'Points towards the main mission.', () => o.guide = !o.guide], ['Party chatter', on(o.chat), '', () => o.chat = !o.chat], ['Weather', on(o.weather), '', () => o.weather = !o.weather],
      ['Picture quality', ['Automatic', 'High', 'Medium', 'Low'][o.q], 'Automatic lowers it if the game cannot keep up.', () => { cyc('q', [0, 1, 2, 3]); if (!o.q) autoQ = small ? 1 : 0; wantQuality(); }], ['Claymation', on(o.clay), 'Poses everyone twelve times a second, like stop-motion.', () => o.clay = !o.clay], ['Short hops', on(o.hop), 'Let go of jump early for a smaller jump.', () => o.hop = !o.hop], ['Stop at the water\'s edge', on(o.edge), 'Walking never takes you into the water. Jump to cross gaps.', () => o.edge = !o.edge], ['Frame counter', on(o.fps), '', () => { o.fps = !o.fps; applyOpts(); }]];
    const i = await choose({ title: 'Options', at, cancel: true, items: rows.map(r => ({ label: r[0], note: r[1], tip: r[2] || ' ' })) }); if (i < 0) return; at = i; rows[i][3]();
  }
}
function applyOpts() { document.body.classList.toggle('bigtext', !!S.opts.big); document.body.classList.toggle('hicon', !!S.opts.ring); Snd.vol(S.opts.mv, S.opts.sv); camWant = zoomed(); $('fps').hidden = !S.opts.fps; wantQuality(); }
async function partyPage() {
  let at = 0; for (; ;) {
    const i = await choose({ title: 'Party', at, cancel: true, text: S.team.length > 3 ? 'The first three fight. Pick someone to equip a charm or move them.' : 'Pick someone to equip a charm.', items: S.team.map((id, n) => ({ label: HERO[id].name + (n > 2 ? ' (resting)' : ''), note: S.worn[id] ? CHARMS[S.worn[id]].name : 'No charm', tip: `${S.hp[id]}/${stat(id, 'hp')} HP. Attack ${Math.round(stat(id, 'atk'))}, defence ${Math.round(stat(id, 'def'))}, Arts ${Math.round(stat(id, 'mag'))}, speed ${stat(id, 'spd')}.` })) }); if (i < 0) return; at = i; const id = S.team[i];
    const c = await choose({ title: HERO[id].name, cancel: true, img: faces[id], text: 'Arts: ' + ARTS.filter(a => a.who === id && a.lvl <= S.lvl).map(a => a.name).join(', ') + '.', items: [{ label: 'Change charm', note: S.worn[id] ? CHARMS[S.worn[id]].name : 'None' }, ...(S.team.length > 3 && i ? [{ label: i > 2 ? 'Join the front three' : 'Take a rest' }] : [])] });
    if (c === 0) { if (!S.charms.length) { toast('No charms yet. Chests, shops and side missions have them.'); continue; } const j = await choose({ title: 'Charm for ' + HERO[id].name, cancel: true, items: [{ label: 'Nothing', tip: 'Bare and brave.' }, ...S.charms.map(k => { const by = S.team.find(t => S.worn[t] === k); return { label: CHARMS[k].name, note: by ? HERO[by].name : '', tip: CHARMS[k].tip + '.' }; })] }); if (j < 0) continue; const k = S.charms[j - 1]; for (const t of S.team) if (S.worn[t] === k) delete S.worn[t]; if (k) S.worn[id] = k; else delete S.worn[id]; for (const t of S.team) S.hp[t] = Math.min(S.hp[t], stat(t, 'hp')); }
    if (c === 1) { const o = i > 2 ? 1 + await choose({ title: 'Swap places with?', items: [1, 2].map(n => ({ label: HERO[S.team[n]].name })) }) : 3; [S.team[i], S.team[o]] = [S.team[o], S.team[i]]; joinModels(); }
  }
}
async function useItems() {
  const heal = { honey: 40, bighoney: 120 }, ks = Object.keys(ITEMS).filter(k => S.bag[k] > 0 && ['honey', 'bighoney', 'oil', 'mtoast', 'kindling', 'stew', 'pudding'].includes(k)); if (!ks.length) return toast('Nothing but lint.'); const j = await choose({ title: 'Satchel', cancel: true, items: ks.map(k => ({ label: ITEMS[k].name, note: '×' + S.bag[k], tip: ITEMS[k].tip })) }); if (j < 0) return; const k = ks[j];
  if (k === 'oil' || k === 'mtoast') S.glow = Math.min(S.maxGlow, S.glow + (k === 'oil' ? 15 : 35)); else if (k === 'stew') { for (const id of S.team) if (S.hp[id] > 0) S.hp[id] = Math.min(stat(id, 'hp'), S.hp[id] + 60); }
  else { const who = S.team.filter(id => k === 'kindling' ? S.hp[id] <= 0 : S.hp[id] > 0); if (!who.length) return toast('Nobody needs that.'); const w = who.length === 1 ? 0 : await choose({ title: ITEMS[k].name, cancel: true, items: who.map(id => ({ label: HERO[id].name, note: S.hp[id] + '/' + stat(id, 'hp') })) }); if (w < 0) return; const id = who[w], m = stat(id, 'hp'); S.hp[id] = Math.min(m, Math.max(0, S.hp[id]) + (k === 'kindling' ? Math.round(m / 2) : heal[k] || m)); } S.bag[k]--; Snd.fx('heal'); hud();
}
async function journal() {
  let at = 0; for (; ;) { const ks = JOURNAL(), i = await choose({ title: 'Foe journal', at, cancel: true, text: `${ks.filter(k => S.seen[k]).length} of ${ks.length} met.`, items: ks.map(k => ({ label: S.seen[k] ? FOE[k].name : '???', note: S.seen[k] ? '×' + S.seen[k] : '', off: !S.seen[k] && 'Not met yet.' })) }); if (i < 0) return; at = i; const k = ks[i], f = FOE[k]; await choose({ title: f.name, img: portrait(f.model && k !== 'shears' ? f.model : k), text: [`${f.hp} HP, attack ${f.atk}, defence ${f.def}. Weak to ${EL[f.weak]}.`, ...(DROP[k] ? ['Drops ' + PANTRY[DROP[k]] + '.'] : []), 'Moves: ' + [...new Set([...f.moves, ...(f.rage || []), ...(f.phases || []).flatMap(p => p[2])].map(m => m.n))].join(', ') + '.', '"' + f.talk[0] + '"'], items: [{ label: 'Close' }] }); }
}
async function badges() { await choose({ title: 'Badges', text: `${S.badges.length} of ${BADGES.length} earned.`, cancel: true, items: BADGES.map(([n, t], i) => ({ label: (S.badges.includes(i) ? '★ ' : '☆ ') + n, tip: t + '.' })) }); }
async function statsPage() { const s = S.stats, t = s.perfect + s.good + s.miss || 1; await choose({ title: 'The numbers', text: [`Time played: ${Math.floor(S.time / 3600)} h ${Math.floor(S.time / 60) % 60} min`, `Battles won or fled: ${s.battles}, of which fled: ${s.fled}`, `Perfect presses: ${s.perfect} (${Math.round(s.perfect / t * 100)}%). Best streak: ${s.streak}`, `Coins earned in battle: ${s.coins}. Coins spent: ${s.spent}`, `Crates smashed: ${s.crates}. Fish caught: ${s.fish}. Dishes cooked: ${s.cooked}`, `Socks: ${S.socks.length} of 21. Chests: ${S.opened.length} of ${Object.values(AREAS).reduce((a, A) => a + A.chests.length, 0)}`, `Bounties paid: ${s.bounties}. Best bell run: ${S.bells || 0}`, `Carnival tickets: ${S.tickets}. Hats: ${S.hats.length} of ${Object.keys(HATS).length}. Best bonk score: ${S.whack || 0}`], items: [{ label: 'Impressive' }] }); }
async function photo() { // hides the interface; pan with the arrows, zoom with the action button
  $('hud').hidden = true; toast('Photo mode. Arrows pan, action zooms, back exits.'); focus = { x: P.x, y: P.y, z: P.z }; let done; const p = new Promise(r => done = r), f = dt => { const x = (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0) + Pad.x, y = (held.has('down') ? 1 : 0) - (held.has('up') ? 1 : 0) + Pad.y; focus.x += (x + y) * 5 * dt; focus.z += (y - x) * 5 * dt; }, sizes = [5.6, 9, 13, 3.4]; let i = 0;
  const h = a => { if (a === 'ok' || a === 'jump') camWant = sizes[i = (i + 1) % 4]; if (a === 'back' || a === 'menu') done(); }; h.tap = 1; H.push(h); runs.add(f); await p; runs.delete(f); pop(h); lookAt(); camWant = zoomed(); $('hud').hidden = false;
}
async function pause() {
  let at = 0; lib('back', { show: true }); for (; ;) {
    const rows = [['Quest log', questLog], ['Party and charms', partyPage], ['Use an item', useItems], ['Where now?', () => choose({ title: 'A hint', text: hintText(), items: [{ label: 'Thanks' }] })], ...(has('oona') && !race ? [['World map', null]] : []), ['Foe journal', journal], ['Badges', badges], ['Statistics', statsPage], ['Photo mode', photo], ['Options', options], ['Save code', () => codePanel(false)], ['Patch notes', patchNotes], ['How to play', help], ...(LIB ? [['Back to library', () => lib('exit')]] : [])];
    const i = await choose({ title: 'Having a sit down', place: 'mid two', at, text: `${L.A.name}. Level ${S.lvl}, ${need() - S.xp} XP to the next. Glow ${S.glow}/${S.maxGlow}.`, cancel: 'Resume', items: rows.map(r => ({ label: r[0] })) }); if (i < 0) break; at = i; if (rows[i][0] === 'World map') { lib('back', { show: false }); return leave({}); } await rows[i][1](); save(); if (rows[i][0] === 'Photo mode') break;
  } lib('back', { show: false });
}
async function questLog() { const j = jobs(), on = j.filter(q => q.on), left = j.length - on.length; await choose({ title: 'Quest log', text: ['Main mission: ' + goal() + '.', ...on.map(q => (q.done ? '✓ ' : '• ') + q.n + (q.done ? '' : '. ' + q.t)), ...(S.bounty ? ['Bounty: ' + FOE[S.bounty.f].name + ', ' + ((S.seen[S.bounty.f] || 0) - S.bounty.s) + ' of ' + S.bounty.n + '.'] : []), ...(left ? [`${left} side missions still to find. Talk to everyone, everywhere.`] : ['Every side mission found.'])], items: [{ label: 'Right then' }] }); }
async function credits() {
  const e = $('credits'), s = S.stats; await iris(false); mode = 'credits'; $('hud').hidden = true; e.hidden = false; const box = $('roll'); box.textContent = ''; const add = (t, l) => { const x = document.createElement(t); x.textContent = l; box.append(x); };
  add('h2', 'The End'); for (const [h, l] of [['Produced by', ['Jack Orville Rose Jr']], ['Starring', ['Wick, as the lamp', 'Oona, as the scholar', 'Tolliver, as the buoy', 'Mortimer, as himself, reluctantly']], ['Also starring', ['Gerald, who did his own stunts', 'Five pickles (they have an agent)', 'Baron Honkington, under protest', 'Forkenstein and his mother', 'Captain Nimbus, asleep', 'The Big Yawn, also asleep']], ['Trousers', ['Clement\'s own']], ['Socks', [S.socks.length + ' of 21 located']], ['Your night in numbers', [`Level ${S.lvl}`, `${s.battles} battles`, `${s.perfect} perfect presses`, `${s.fish} fish, ${s.cooked} dishes, ${s.crates} crates`, `${jobs().filter(j => j.done).length} of ${jobs().length} side missions`]], ['No moths were harmed', ['One did fly straight into the lighthouse. She is fine. She did it again.']], ['Thank you for playing', ['Goodnight.']]]) { add('h3', h); for (const x of l) add('p', x); }
  await iris(true); let y = innerHeight, fast = 1, end = false; const h = a => { if (a === 'back' || a === 'menu') end = true; else fast = 4; }; h.tap = 1; H.push(h); await new Promise(r => { const f = dt => { y -= 46 * fast * dt; fast = Math.max(1, fast - dt * 6); box.style.transform = `translate(-50%,${y}px)`; if (end || y < -box.offsetHeight) { runs.delete(f); r(); } }; runs.add(f); }); pop(h); await iris(false); e.hidden = true; mode = 'field'; $('hud').hidden = false; await iris(true, .1);
}
async function patchNotes() { const i = await choose({ title: 'Patch notes', cancel: true, items: [{ label: 'Patch 1.1: The Midnight Carnival', note: PATCH11.reduce((a, x) => a + x[1].length, 0) + ' upgrades' }, { label: 'Patch 1.0: The Big Yawn', note: '100 upgrades' }] }); if (i < 0) return; let n = 0; await choose({ title: i ? 'Patch 1.0: 100 upgrades' : 'Patch 1.1: The Midnight Carnival', place: 'mid wide', text: (i ? PATCH : PATCH11).flatMap(([h, l]) => ['# ' + h, ...l.map(t => ++n + '. ' + t)]), items: [{ label: 'That is a lot' }] }); }
