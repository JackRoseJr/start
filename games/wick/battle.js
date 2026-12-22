/* Turn-based battles with timed presses for attack and defence. */
const HERO = {
  wick: { name: 'Wick', hp: 42, atk: 12, def: 4, mag: 10, spd: 7, up: [8, 2.2, 1.1, 1.9] },
  oona: { name: 'Oona', hp: 34, atk: 8, def: 3, mag: 13, spd: 9, up: [6, 1.6, .9, 2.4] },
  tolliver: { name: 'Tolliver', hp: 56, atk: 14, def: 7, mag: 8, spd: 3, up: [10, 2.5, 1.4, 1.4] }
};
function stat(id, k) {
  const h = HERO[id], n = S.lvl - 1, b = S.boost;
  return { hp: () => Math.round(h.hp + h.up[0] * n + b.hp), atk: () => h.atk + h.up[1] * n + b.atk + (S.flags.goose ? 4 : 0), def: () => h.def + h.up[2] * n + b.def, mag: () => h.mag + h.up[3] * n + b.atk, spd: () => h.spd }[k]();
}
const EL = { light: 'Light', wind: 'Wind', iron: 'Iron' };
const ARTS = [
  { id: 'flare', who: 'wick', name: 'Triple Flare', cost: 4, lvl: 1, el: 'light', kind: 'rings', at: 'foe', pow: .62, tip: 'Three bursts of light. Press as each ring closes.' },
  { id: 'chat', who: 'wick', name: 'Small Talk', cost: 1, lvl: 1, kind: 'ring', at: 'foe', tip: 'Ask how its day is going. Reveals a weakness, and may distract it.' },
  { id: 'stoke', who: 'wick', name: 'Pep Talk', cost: 4, lvl: 3, kind: 'mash', at: 'party', tip: 'Mash to fire everyone up: more attack for 3 turns.' },
  { id: 'mend', who: 'oona', name: 'Moon Mend', cost: 4, lvl: 1, kind: 'ring', at: 'ally', tip: 'Heal one friend. A good press heals more.' },
  { id: 'gust', who: 'oona', name: 'Big Flap', cost: 6, lvl: 1, el: 'wind', kind: 'rings', at: 'foes', pow: .46, tip: 'Three gusts of wind across every foe.' },
  { id: 'veil', who: 'oona', name: 'Cosy Blanket', cost: 7, lvl: 4, kind: 'mash', at: 'party', tip: 'Mash to tuck everyone in: half damage for 2 turns.' },
  { id: 'anchor', who: 'tolliver', name: 'Anchor Delivery', cost: 5, lvl: 1, el: 'iron', kind: 'needle', at: 'foe', pow: 2.1, tip: 'Drop an anchor on one foe. Stop the needle in the middle.' },
  { id: 'bell', who: 'tolliver', name: 'Dinner Bell', cost: 7, lvl: 1, el: 'iron', kind: 'needle', at: 'foes', pow: 1.05, tip: 'Rings through every foe. A perfect stop can stun.' }
];
const ITEMS = {
  honey: { name: 'Honey Drop', at: 'ally', tip: 'Restores 40 HP. Slightly fluffy from the bag.' },
  oil: { name: 'Lamp Oil', at: 'party', tip: 'Restores 15 Glow. Not a drink. Tolliver drinks it.' },
  kindling: { name: 'Kindling', at: 'fallen', tip: 'Gets a fainted friend back up with half HP.' },
  gerald: { name: 'Gerald', at: 'foe', tip: 'Throw Gerald. He comes back. Once per battle.' }
};
const FOE = {
  gloomlet: { name: 'Gloomlet', hp: 24, atk: 11, def: 2, spd: 5, xp: 9, coin: 5, weak: 'light', hi: ['Boo. Sorry. Boo?', 'I am the night! Well, late afternoon.'], talk: ['I only joined for the dental plan.', 'Mum says I am a very big shadow.'], moves: [{ n: 'Ink Slap', p: 1 }, { n: 'Sulk Spit', p: .85, shot: '#6d58c0' }] },
  umbrel: { name: 'Umbrel', hp: 22, atk: 12, def: 1, spd: 10, xp: 11, coin: 6, weak: 'wind', hi: ['Someone left me on a bus!', 'Forecast: ouch.'], talk: ['Strong breezes. Do not ask why.', 'I have been indoors AND open. Bad luck for you.'], moves: [{ n: 'Poke', p: 1 }, { n: 'Drizzle', p: .7, all: 1 }] },
  snipjaw: { name: 'Snipjaw', hp: 40, atk: 14, def: 5, spd: 4, xp: 15, coin: 9, weak: 'wind', hi: ['Just a little off the top?', 'Walk-ins welcome!'], talk: ['I wanted to be a hairdresser. I had no return customers.', 'A gust once ruined my fringe. Never again.'], moves: [{ n: 'Bad Haircut', p: 1.05 }, { n: 'Snip Snip', p: .6, twice: 1 }] },
  pailer: { name: 'Pailer', hp: 48, atk: 17, def: 5, spd: 5, xp: 20, coin: 12, weak: 'iron', hi: ['I contain multitudes. And pond.', 'You look flammable.'], talk: ['Dents run in my family.', 'Everybody thinks I am half empty.'], moves: [{ n: 'Headbutt', p: 1 }, { n: 'Slosh', p: .75, all: 1 }] },
  moppet: { name: 'Moppet', hp: 34, atk: 13, def: 3, spd: 8, xp: 16, coin: 14, weak: 'light', hi: ['I JUST cleaned this beach.', 'Shoes OFF.'], talk: ['Do you know how much sand is here? All of it.', 'Sunlight shows the dust. I hate it.'], moves: [{ n: 'Aggressive Tidying', p: 1.05 }, { n: 'Wet Floor', p: .7, all: 1 }] },
  shears: { name: 'Old Shears', model: 'snipjaw', hp: 175, atk: 15, def: 5, spd: 6, xp: 60, coin: 50, weak: 'wind', big: 1, hi: ['Next! Oh good, three heads.'], talk: ['Forty years, one tip, and it was "stop".'], moves: [{ n: 'The Usual', p: 1.1 }, { n: 'Layered Cut', p: .55, twice: 1 }, { n: 'Clippings Everywhere', p: .75, all: 1 }] },
  goose: { name: 'Baron Honkington', hp: 330, atk: 24, def: 7, spd: 11, xp: 160, coin: 200, weak: 'iron', big: 1, hi: ['HONK. (He means it.)'], talk: ['Honk. Honk honk. (He is allergic to metal, and to you.)'], moves: [{ n: 'Peck of Contempt', p: 1 }, { n: 'HONK', p: .75, all: 1, sfx: 'honk' }, { n: 'Fake-Out Peck', p: 1.15, stall: .45 }, { n: 'Rude Flurry', p: .5, twice: 1 }] },
  snuffer: { name: 'The Snuffer', hp: 460, atk: 21, def: 7, spd: 7, xp: 0, coin: 0, weak: 'light', big: 1, hi: ['Lights out, everyone. It is a school night.'], talk: ['I have not slept since they built that lighthouse.', 'Do you know what blackout curtains COST?'], moves: [{ n: 'Long Reach', p: 1 }, { n: 'Snuff', p: .9, dim: 1, stall: .35 }, { n: 'Pall of Smoke', p: .75, all: 1, shot: '#544677' }], rage: [{ n: 'Bedtime', p: 1.2, stall: .5 }, { n: 'No Reading Under Covers', p: .6, twice: 1, dim: 1 }, { n: 'Total Blackout', p: .9, all: 1 }] }
};

const BV = (() => { // the battle stage: its own scene and camera
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .1, 120);
  scene.add(new THREE.HemisphereLight('#dcd8ff', '#9a6a80', .54));
  const sun = new THREE.DirectionalLight('#ffe3bd', .62); sun.position.set(-4, 9, 6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); sun.shadow.bias = -.002; scene.add(sun);
  return { scene, cam, look: new V3(0, .5, 0), zoom: 1, shake: 0, set: null };
})();
const SKIES = { town: ['#f7b98f', '#8a6bb0', '#d8b9b4', '#7e63b5'], marsh: ['#f3c58e', '#3f7f8c', '#8fae72', '#2f6b78'], isle: ['#ffe0a6', '#4bb3b8', '#f3d3a0', '#3a95a6'], light: ['#d98fa6', '#33306a', '#a59cb8', '#2b2658'] };
function battleSet(area) {
  if (BV.set) { BV.scene.remove(BV.set); BV.set.traverse(o => o.geometry && o.geometry.dispose()); }
  const [a, b, ground, far] = SKIES[area], cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const c = cv.getContext('2d'), gr = c.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, b); gr.addColorStop(.62, a); gr.addColorStop(1, far); c.fillStyle = gr; c.fillRect(0, 0, 4, 256); BV.scene.background = new THREE.CanvasTexture(cv);
  const g = new THREE.Group(), k = new Kit(), R = rng(77);
  k.add(G.cyl(9, 8.2, 1.2, 40), ground, 0, -.6, 0).add(G.cyl(9.02, 9.02, .14, 40), '#fdf1da', 0, -.2, 0).add(G.cyl(8.2, 5, 2, 40), '#7a5568', 0, -2.2, 0).add(G.cyl(5.2, 5.2, .03, 40), new THREE.Color(ground).offsetHSL(0, 0, .05), 0, .005, .3);
  for (let i = 0; i < 13; i++) k.ball(3 + R() * 3, far, -34 + i * 5.6, -4.2, -30 - R() * 6, { low: 1, s: [1.5, 1, .6] });
  for (let i = 0; i < 12; i++) {
    const x = -7 + i * 1.25, z = -3.6 - R() * 2.6; if (Math.hypot(x, z) > 8.4) continue;
    if (area === 'light') PROPS.rock(k, x, 0, z, 1 + R() * 2, '#7d749b'); else if (area === 'town') PROPS.crate(k, x, 0, z, .5 + R() * .4);
    else if (i % 3 === 0) PROPS.tree(k, x, 0, z, 1.3 + R() * .6, area === 'isle' ? ['#f2a65a', '#f9c784', '#e38649'] : ['#4f9a94', '#74bba6', '#c86a8e']); else if (area === 'marsh') PROPS.reeds(k, x, 0, z, R); else PROPS.bush(k, x, 0, z, 1.2, '#5fa886', '#fff6e6');
  }
  const m = new THREE.Mesh(k.bake(), worldMat); m.receiveShadow = m.castShadow = true; g.add(m); BV.scene.add(g); BV.set = g;
}
function battleCam(dt) {
  const as = innerWidth / innerHeight, half = Math.tan(BV.cam.fov * Math.PI / 360), d = Math.max(10.2, 4.75 / (half * as)) * BV.zoom;
  BV.cam.aspect = as; BV.cam.updateProjectionMatrix();
  BV.shake = Math.max(0, BV.shake - dt * 2.4); const s = calm ? 0 : BV.shake * .16;
  const L = BV.look, low = as < 1 ? 1.3 : .75;
  BV.cam.position.set(L.x * .6 + (Math.random() - .5) * s, L.y + d * .3 + (Math.random() - .5) * s, L.z + d * .95); BV.cam.lookAt(L.x, L.y - low * (d / 10.2) + .55, L.z);
}

let B = null; // the battle in progress
const alive = u => u.hp > 0;
const over = (u, y = 1.3) => u.m.position.clone().add(new V3(0, y * (u.big ? 1.8 : 1), 0));

function card(u) {
  const c = u.card; c.querySelector('i').style.width = clamp(u.hp / u.max, 0, 1) * 100 + '%'; const em = c.querySelector('em'), mx = document.createElement('span'); em.textContent = Math.max(0, u.hp); mx.textContent = '/' + u.max; if (u.hero) em.append(mx);
  const st = []; if (u.dim > 0) st.push('Snuffed'); if (u.veil > 0) st.push('Cosy'); if (u.pep > 0) st.push('Pepped'); if (u.brace) st.push('Braced'); if (u.stun > 0) st.push('Dizzy');
  c.querySelector('small').textContent = u.hero ? st.join(', ') : (u.known ? 'Weak: ' + EL[u.d.weak] : '') + (st.length ? ' ' + st.join(', ') : ''); c.classList.toggle('low', u.hero && u.hp <= u.max * .3); c.classList.toggle('out', u.hp <= 0);
  $('glow').textContent = `Glow ${S.glow}/${S.maxGlow}`; $('glowBar').style.width = S.glow / S.maxGlow * 100 + '%';
}
function makeCard(u) {
  const c = document.createElement('div'); c.className = u.hero ? 'card' : 'plate';
  if (u.hero) { const im = document.createElement('img'); im.src = faces[u.id]; im.alt = ''; c.append(im); }
  const n = document.createElement('b'), bar = document.createElement('u'), i = document.createElement('i'), em = document.createElement('em'), sm = document.createElement('small');
  n.textContent = u.name; bar.append(i); c.append(n, em, bar, sm); (u.hero ? $('cards') : $('plates')).append(c); u.card = c; card(u);
}
async function moveTo(u, p, dur, arc = 0) { const a = u.m.position.clone(); u.mode = arc ? 'air' : 'walk'; await tween(dur, k => { u.m.position.lerpVectors(a, p, k); u.m.position.y = lerp(a.y, p.y, k) + Math.sin(k * Math.PI) * arc; }); u.mode = 'idle'; }

function harm(u, n, q = 0, tag = '') {
  n = Math.max(1, Math.round(n)); u.hp = Math.max(0, u.hp - n); u.m.flash = 1; card(u);
  popText(over(u), n + (tag ? ' ' + tag : ''), u.hero ? 'bad' : q === 2 ? 'great' : ''); burst(over(u, .7), u.hero ? '#ef6a5b' : q === 2 ? '#ffe08a' : '#fff6e6', q === 2 ? 22 : 10, 4); BV.shake = Math.max(BV.shake, q === 2 ? 1 : .5); Snd.fx('hit'); Pad.rumble(q === 2 || u.hero ? .8 : .35, q === 2 ? 180 : 110);
  tween(.24, p => { u.m.rotation.z = Math.sin(p * Math.PI) * (u.hero ? .35 : -.35); });
  if (u.hp <= 0) { Snd.fx('down'); if (u.hero) { u.m.rotation.x = 0; tween(.4, p => u.m.rotation.x = -p * 1.4); } else { u.card.hidden = true; burst(over(u, .6), '#ffe9a0', 26, 5); tween(.5, p => { u.m.scale.setScalar(u.sc * (1 - p)); u.m.rotation.y += .4; }).then(() => u.m.visible = false); } }
}
function restore(u, n) { if (u.hp <= 0) u.m.rotation.x = 0; u.hp = Math.min(u.max, u.hp + Math.round(n)); popText(over(u), '+' + Math.round(n), 'heal'); burst(over(u, .6), '#9ff0c8', 14, 2.5); Snd.fx('heal'); card(u); }
const hitFor = (u, t, base, pow, mult, el) => {
  const weak = el && t.d && t.d.weak === el; if (weak && !t.known) { t.known = true; card(t); }
  return [(base * pow * (u.pep > 0 ? 1.35 : 1)) * mult * (weak ? 1.5 : 1) * (.93 + Math.random() * .14) - (t.def || 0) * .7, weak ? 'weak!' : ''];
};
const MULT = [.8, 1.25, 1.7], CHEER = ['', 'Good!', 'Perfect!'];

async function aim(list, title) {
  if (list.length === 1) return list[0]; const mk = $('mark'); mk.hidden = false; let cur = list[0]; const f = () => pin(mk, over(cur, 1.75)); runs.add(f);
  const i = await choose({ place: 'fight', title, cancel: true, items: list.map(u => ({ label: u.name, note: u.hp + ' HP' })), focus: n => cur = list[n] }); runs.delete(f); mk.hidden = true; return i < 0 ? null : list[i];
}

async function heroTurn(u) {
  u.brace = false; card(u); u.card.classList.add('turn'); BV.look.set(-.45, .5, 0); BV.zoom = .97; let last = 0;
  try {
    for (; ;) {
      const foes = B.foes.filter(alive), team = B.team;
      const c = await choose({ place: 'fight main', title: u.name, at: last, items: [{ label: 'Strike', tip: 'Press as the ring closes for extra damage.' }, { label: 'Arts', note: S.glow + ' Glow', off: u.dim > 0 && 'Snuffed! No Arts until it wears off.', tip: 'Special moves that spend Glow.' }, { label: 'Satchel', tip: 'Use an item.' }, { label: 'Brace', tip: 'Take half damage and recover 5 Glow.' }, { label: 'Run away', off: B.o.boss && 'It would only follow you home.', tip: 'Heroically, in the other direction.' }] }); last = c;
      if (c === 0) { const t = await aim(foes, 'Strike whom?'); if (t) return await strike(u, t); }
      if (c === 1) {
        const arts = ARTS.filter(a => a.who === u.id && a.lvl <= S.lvl), i = await choose({ place: 'fight', title: 'Arts', cancel: true, items: arts.map(a => ({ label: a.name, note: a.cost + (a.el ? ' · ' + EL[a.el] : ''), tip: a.tip, off: a.cost > S.glow && 'Not enough Glow.' })) }); if (i < 0) continue;
        const a = arts[i], t = a.at === 'foe' ? await aim(foes, a.name) : a.at === 'ally' ? await aim(team.filter(alive), a.name) : a; if (t) return await art(u, a, t);
      }
      if (c === 2) {
        const ks = Object.keys(ITEMS).filter(k => S.bag[k] > 0); if (!ks.length) { toast('The satchel contains lint, and a second, older lint.'); continue; }
        const i = await choose({ place: 'fight', title: 'Satchel', cancel: true, items: ks.map(k => ({ label: ITEMS[k].name, note: k === 'gerald' ? '' : '×' + S.bag[k], tip: ITEMS[k].tip, off: (k === 'gerald' && B.gerald && 'Gerald is resting.') || (k === 'kindling' && team.every(alive) && 'Nobody has fainted. Yet.') })) }); if (i < 0) continue;
        const k = ks[i], it = ITEMS[k], t = it.at === 'foe' ? await aim(foes, 'Throw Gerald at?') : it.at === 'party' ? 1 : await aim(team.filter(x => it.at === 'fallen' ? !alive(x) : alive(x)), it.name); if (!t) continue;
        if (k === 'honey') restore(t, 40); if (k === 'kindling') { restore(t, t.max / 2); } if (k === 'oil') { S.glow = Math.min(S.maxGlow, S.glow + 15); Snd.fx('heal'); team.forEach(card); }
        if (k === 'gerald') { B.gerald = true; const g = MODELS.gerald(); BV.scene.add(g); const a = over(u, .8), b = over(t, .6), q = timeRing(() => over(t, .6), .8); await tween(.8, p => { g.position.lerpVectors(a, b, p); g.position.y += Math.sin(p * Math.PI) * 2; g.rotation.x = p * 14; }); const n = await q; harm(t, (26 + S.lvl * 7) * MULT[n], n, 'GERALD'); BV.scene.remove(g); } else S.bag[k]--;
        await wait(.6); return;
      }
      if (c === 3) { u.brace = true; S.glow = Math.min(S.maxGlow, S.glow + 5); popText(over(u), '+5 Glow', 'heal'); B.team.forEach(card); Snd.fx('block'); await wait(.45); return; }
      if (c === 4) { if (Math.random() < .75) { B.ran = true; toast('You left. Bravely.'); for (const h of B.team.filter(alive)) moveTo(h, new V3(-10, 0, h.home.z), .7); await wait(.7); } else { toast('You tripped over your own bravery.'); await wait(.8); } return; }
    }
  } finally { u.card.classList.remove('turn'); BV.look.set(0, .5, 0); BV.zoom = 1; for (const h of B.team) { for (const k of ['pep', 'veil', 'dim']) if (h === u && h[k] > 0) h[k]--; card(h); } }
}
async function strike(u, t) {
  const near = t.m.position.clone().add(new V3(t.big ? -1.5 : -1, 0, .15)); await moveTo(u, near.clone().add(new V3(-1.1, 0, 0)), .32);
  const q = timeRing(() => over(t, .6), .72); await wait(.36); moveTo(u, near, .34, .9); u.m.swing = 0; await wait(.18); u.m.swing = 1; const n = await q;
  if (n) popText(over(t, 1.7), CHEER[n], n === 2 ? 'great' : 'good'); const [d, w] = hitFor(u, t, u.atk, 1, MULT[n]); harm(t, d, n, w); await wait(.32); await moveTo(u, u.home, .3, .6);
}
async function art(u, a, t) {
  S.glow -= a.cost; B.team.forEach(card); toast(a.name); u.m.swing = 1; burst(over(u, 1.2), '#ffe9a0', 16, 2.5); await wait(.4);
  const all = () => a.at === 'foes' ? B.foes.filter(alive) : alive(t) ? [t] : [], mid = () => a.at === 'foes' ? new V3(2.6, .8, .3) : over(t, .6);
  if (a.kind === 'rings') for (let i = 0; i < 3 && all().length; i++) {
    const q = timeRing(mid, .62); if (a.el === 'light') bolt(over(u, 1.2), mid(), '#ffd97a', .6); else { Snd.fx('gust'); for (let j = 0; j < 5; j++) bolt(over(u, .4 + j * .3), mid().add(new V3(1, (Math.random() - .5) * 2, (Math.random() - .5) * 2)), '#bff3e4', .6); }
    const n = await q; u.m.swing = 1; if (n) popText(mid().add(new V3(0, .9, 0)), CHEER[n], n === 2 ? 'great' : 'good'); for (const x of all()) { const [d, w] = hitFor(u, x, u.mag, a.pow * 1.25, MULT[n], a.el); harm(x, d, n, w); } await wait(.24);
  }
  if (a.kind === 'needle') {
    const n = await timeNeedle(a.id === 'bell' ? 'Ring it dead centre' : 'Drop it dead centre'); u.m.swing = 1;
    if (a.id === 'anchor') { const g = new THREE.Mesh(new Kit().add(G.cyl(.09, .09, 1.6, 8), '#6d8299', 0, 0, 0).add(G.ring(.55, .1, Math.PI), '#6d8299', 0, -.4, 0, { r: [0, 0, Math.PI] }).add(G.ring(.18, .05), '#6d8299', 0, .95, 0).bake(), worldMat), p = over(t, .8); BV.scene.add(g); await tween(.4, k => g.position.set(p.x, p.y + 7 * (1 - k * k), p.z)); setTimeout(() => BV.scene.remove(g), 450); } else { Snd.fx('bell'); BV.shake = .6; await wait(.3); }
    if (n) popText(mid().add(new V3(0, 1, 0)), CHEER[n], n === 2 ? 'great' : 'good'); for (const x of all()) { const [d, w] = hitFor(u, x, u.atk, a.pow, MULT[n], a.el); harm(x, d, n, w); if (a.id === 'bell' && n === 2 && !x.big && alive(x)) { x.stun = 1; card(x); } }
  }
  if (a.id === 'mend') { const n = await timeRing(() => over(t, .6), .8); restore(t, 24 + u.mag * [.8, 1.4, 2][n]); }
  if (a.id === 'chat') { const n = await timeRing(() => over(t, .6), .8); t.known = true; if (n === 2 && !t.big) t.stun = 1; card(t); await bubble(() => over(t, 1.7), pick(t.d.talk), 3); if (n === 2 && !t.big) popText(over(t), 'Distracted', 'good'); }
  if (a.kind === 'mash') { const n = await timeMash(a.id === 'stoke' ? 'Mash to shout encouragement' : 'Mash to tuck them in'), k = a.id === 'stoke' ? 'pep' : 'veil', len = (a.id === 'stoke' ? 2 : 1) + n; for (const h of B.team.filter(alive)) { h[k] = len + (h === u ? 1 : 0); card(h); popText(over(h), k === 'pep' ? 'Pepped!' : 'Cosy!', 'heal'); burst(over(h, .6), '#ffd97a', 10, 2); } Snd.fx('heal'); }
  await wait(.5);
}
function bolt(a, b, color, dur) { const m = new THREE.Mesh(new Kit().ball(.16, color, 0, 0, 0).bake(), glowMat); BV.scene.add(m); return tween(dur, p => { m.position.lerpVectors(a, b, p); m.position.y += Math.sin(p * Math.PI) * .7; if (Math.random() < .4) burst(m.position, color, 1, .8); }).then(() => BV.scene.remove(m)); }

async function foeTurn(u) {
  if (u.stun > 0) { u.stun--; card(u); popText(over(u), 'Dizzy', ''); await wait(.6); return; }
  const rage = u.d.rage && u.hp < u.max * .5; if (rage && !u.raged) { u.raged = true; BV.shake = 1; Snd.fx('door'); toast('The Snuffer is overtired!'); await bubble(() => over(u, 1.9), 'That is IT. No dessert.', 2.4); }
  const team = B.team.filter(alive); if (!team.length) return; const mv = pick(rage ? u.d.rage : u.d.moves), t = pick(team), marks = mv.all ? team : [t]; toast(u.name + ': ' + mv.n); if (mv.sfx) Snd.fx(mv.sfx);
  const mid = () => mv.all ? new V3(-3, .8, .5) : over(t, .6), ranged = mv.all || mv.shot;
  await wait(.35); if (!ranged) await moveTo(u, t.m.position.clone().add(new V3(u.big ? 2.6 : 2, u.home.y, .1)), .4);
  for (let i = 0; i < (mv.twice ? 2 : 1); i++) {
    const dur = rage ? .66 : .78, st = calm ? 0 : mv.stall || 0, q = timeRing(mid, dur, st); u.m.swing = 0;
    if (ranged) { u.m.swing = 1; for (const x of marks) bolt(over(u, 1), over(x, .6), mv.shot || (u.id === 'goose' ? '#ffffff' : '#7fd6de'), dur + st); }
    else { await wait(dur * .5 + st); u.m.swing = 1; tween(dur * .5, p => { u.m.position.x = t.home.x + (u.big ? 2.6 : 2) - Math.sin(p * Math.PI / 2) * (u.big ? 1.1 : 1.1); }); }
    const n = await q; for (const x of marks) if (alive(x)) {
      const g = [1, .5, 0][n] * (x.brace ? .5 : 1) * (x.veil > 0 ? .5 : 1), d = (u.atk * mv.p * (.93 + Math.random() * .14) - x.def * .55) * g;
      if (n === 2) { popText(over(x), 'Blocked!', 'great'); Snd.fx('block'); burst(over(x, .7), '#9fe0ff', 10, 3); } else { if (n) popText(over(x, 1.7), 'Softened', 'good'); harm(x, d); Snd.fx('hurt'); if (mv.dim && alive(x) && !n) { x.dim = 2; card(x); popText(over(x, 1.9), 'Snuffed', 'bad'); } }
    }
    await wait(.3); if (!marks.some(alive)) break;
  }
  if (!ranged) await moveTo(u, u.home, .35);
}

/* Runs a whole battle. Resolves to 'win', 'ran' or 'lost'. */
async function battle(types, o = {}) {
  busy++; Snd.fx('encounter'); Snd.play(o.boss ? 'boss' : 'battle'); await iris(false, .4);
  B = { o, team: [], foes: [] }; battleSet(L.id); const old = view; $('hud').hidden = true; $('fight').hidden = false; $('cards').textContent = $('plates').textContent = '';
  const HP = [[-2.4, .7], [-3.4, -.8], [-3.7, 1.9]], FP = { 1: [[2.45, .3]], 2: [[2.1, 1.3], [3.1, -.8]], 3: [[1.9, 1.7], [3.2, .4], [2.2, -1.1]] }[types.length];
  S.team.forEach((id, i) => { const m = MODELS[id](), u = { hero: 1, id, name: HERO[id].name, max: stat(id, 'hp'), hp: S.hp[id], atk: stat(id, 'atk'), def: stat(id, 'def'), mag: stat(id, 'mag'), spd: stat(id, 'spd'), m, home: new V3(HP[i][0], 0, HP[i][1]), mode: 'idle' }; m.position.copy(u.home); m.rotation.y = 1.15; if (u.hp <= 0) m.rotation.x = -1.4; BV.scene.add(m); B.team.push(u); makeCard(u); });
  types.forEach((id, i) => { const d = FOE[id], m = MODELS[d.model || id](d.big), same = types.filter(x => x === id).length > 1, u = { id, d, name: d.name + (same ? ' ' + 'ABC'[types.slice(0, i + 1).filter(x => x === id).length - 1] : ''), max: d.hp, hp: d.hp, atk: d.atk, def: d.def, spd: d.spd, big: d.big, m, sc: m.scale.x, home: new V3(FP[i][0], 0, FP[i][1]), mode: 'idle' }; m.position.copy(u.home); m.rotation.y = -1.1; BV.scene.add(m); B.foes.push(u); makeCard(u); });
  view = { scene: BV.scene, cam: BV.cam }; mode = 'battle'; BV.look.set(1.4, .5, 0); BV.zoom = .85; const plates = () => { for (const u of B.foes) pin(u.card, u.m.position.clone().add(new V3(0, -.12, .3))); }; runs.add(plates);
  await iris(true, .4); bubble(() => over(B.foes[0], 1.7), pick(B.foes[0].d.hi), 2); await tween(1.5, p => { BV.look.x = 1.4 * (1 - p); BV.zoom = .85 + .15 * p; });
  if (o.first) { toast('You got the first bonk in!'); for (const f of B.foes) harm(f, f.max * .22); await wait(.5); }
  if (!S.flags.taught) { S.flags.taught = 1; await say('wick', 'Right. Fighting. A ring closes in on the target, and I press just as it touches the circle.', 'Do it when I attack to hit harder. Do it when THEY attack to block. Press ' + (Pad.on ? 'A, or whatever your controller calls the bottom button.' : small ? 'anywhere on screen.' : 'Space or Enter, or click.')); }
  let res = ''; const check = () => { if (B.ran) res = 'ran'; else if (!B.foes.some(alive)) res = 'win'; else if (!B.team.some(alive)) res = 'lost'; return res; };
  while (!check()) for (const u of [...B.team, ...B.foes].sort((a, b) => b.spd - a.spd + (Math.random() - .5))) { if (!alive(u)) continue; await (u.hero ? heroTurn(u) : foeTurn(u)); if (check()) break; }
  S.stats.battles++; for (const u of B.team) S.hp[u.id] = res === 'lost' ? stat(u.id, 'hp') : Math.max(res === 'win' ? 1 : 0, u.hp); if (S.team.every(id => S.hp[id] <= 0)) S.hp.wick = 1;
  if (res === 'win') {
    Snd.fx('level'); B.team.forEach(u => { if (!alive(u)) u.m.rotation.x = 0; }); const cheer = () => { for (const u of B.team) { u.m.position.y = Math.abs(Math.sin(clock * 6 + u.home.x)) * .35; u.m.rotation.y += .06; } }; runs.add(cheer);
    const xp = types.reduce((a, t) => a + FOE[t].xp, 0), coin = types.reduce((a, t) => a + FOE[t].coin, 0); S.xp += xp; S.coins += coin; S.glow = Math.min(S.maxGlow, S.glow + 4); await wait(.7);
    if (!o.final) await choose({ title: pick(['Victory!', 'You did a fight!', 'Bonk complete!']), text: [`${xp} experience`, `${coin} coins`, pick(['Wick did a small dance. Nobody saw.', 'The satchel smells of victory, and honey.', 'A nearby frog applauded.', 'Oona is writing this down incorrectly.'])], items: [{ label: 'Onwards' }] });
    while (S.xp >= need()) { S.xp -= need(); S.lvl++; Snd.fx('level'); await levelUp(); } runs.delete(cheer);
  }
  if (res === 'lost') { await wait(.6); await choose({ title: 'Oh dear', text: ['Everyone fell over.', 'You wake at the last lamp, with a blanket and a strongly worded note.'], items: [{ label: 'Try again' }] }); }
  await iris(false, .4); runs.delete(plates); for (const u of [...B.team, ...B.foes]) BV.scene.remove(u.m); $('fight').hidden = true; $('hud').hidden = false; view = old; mode = 'field'; B = null; Snd.play(AREAS[L.id].music);
  if (res === 'lost') { S.glow = S.maxGlow; const c = S.lamp; load(c.area, c.x, c.z, c.f); } hud(); save(); await iris(true, .4); busy--; return res;
}
const need = () => 22 + S.lvl * 20;
async function levelUp() {
  const news = ARTS.filter(a => a.lvl === S.lvl && S.team.includes(a.who)).map(a => HERO[a.who].name + ' learned ' + a.name + '!');
  const i = await choose({ title: 'Level ' + S.lvl + '!', text: [...news, 'Everyone gets better at everything. Pick a bonus:'], items: [{ label: 'Hearty', note: '+8 HP each' }, { label: 'Bonky', note: '+2 attack each' }, { label: 'Glowy', note: '+6 max Glow' }] });
  if (i === 0) S.boost.hp += 8; if (i === 1) S.boost.atk += 2; if (i === 2) S.maxGlow += 6; S.maxGlow += 2; for (const id of S.team) S.hp[id] = stat(id, 'hp'); S.glow = S.maxGlow;
}
