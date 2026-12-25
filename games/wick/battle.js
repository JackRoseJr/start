/* Turn-based battles with timed presses for attack and defence. */
const HERO = {
  wick: { name: 'Wick', hp: 42, atk: 12, def: 4, mag: 10, spd: 7, up: [8, 2.2, 1.1, 1.9] },
  oona: { name: 'Oona', hp: 34, atk: 8, def: 3, mag: 13, spd: 9, up: [6, 1.6, .9, 2.4] },
  tolliver: { name: 'Tolliver', hp: 56, atk: 14, def: 7, mag: 8, spd: 3, up: [10, 2.5, 1.4, 1.4] }
};
/* Everything a hero has: levels, charms, forged tools and, on the Long Stair, treats. */
function stat(id, k) {
  let v = stat0(id, k) + (k === 'atk' || k === 'mag' ? (S.tool[id] || 0) * 4 : 0);
  if (tower) v = k === 'spd' ? v + tower.spd : v * (k === 'mag' ? tower.atk : tower[k]); return k === 'hp' ? Math.round(v) : v;
}
function stat0(id, k) {
  const h = HERO[id], n = S.lvl - 1, b = S.boost, w = (CHARMS[S.worn[id]] || {})[k] || 0;
  return w + { hp: () => Math.round(h.hp + h.up[0] * n + b.hp), atk: () => h.atk + h.up[1] * n + b.atk + (S.flags.goose ? 4 : 0), def: () => h.def + h.up[2] * n + b.def, mag: () => h.mag + h.up[3] * n + b.atk, spd: () => h.spd + (b.spd || 0) }[k]();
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
  scene.add(new THREE.HemisphereLight('#ccd3ff', '#8a5058', .46));
  const sun = new THREE.DirectionalLight('#ffe3bd', .95); sun.position.set(-4, 9, 6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); sun.shadow.bias = -.002; scene.add(sun);
  return { scene, cam, look: new V3(0, .5, 0), zoom: 1, shake: 0, set: null };
})();
const SKIES = { town: ['#f7b98f', '#8a6bb0', '#d8b9b4', '#7e63b5'], marsh: ['#f3c58e', '#3f7f8c', '#8fae72', '#2f6b78'], isle: ['#ffe0a6', '#4bb3b8', '#f3d3a0', '#3a95a6'], light: ['#d98fa6', '#33306a', '#a59cb8', '#2b2658'] };
function battleSet(area) {
  if (BV.set) { BV.scene.remove(BV.set); BV.set.traverse(o => o.geometry && o.geometry.dispose()); }
  let [a, b, ground, far] = SKIES[area]; if (dayTime()) { b = '#' + new THREE.Color(b).lerp(new THREE.Color('#8fd0ff'), .72).getHexString(); a = '#' + new THREE.Color(a).lerp(new THREE.Color('#fff6e0'), .5).getHexString(); } const [_a, _b] = [a, b], cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const c = cv.getContext('2d'), gr = c.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, b); gr.addColorStop(.62, a); gr.addColorStop(1, far); c.fillStyle = gr; c.fillRect(0, 0, 4, 256); BV.scene.background = new THREE.CanvasTexture(cv);
  const g = new THREE.Group(), k = new Kit(), R = rng(77);
  k.add(G.cyl(9, 8.2, 1.2, 40), ground, 0, -.6, 0).add(G.cyl(9.02, 9.02, .14, 40), '#fdf1da', 0, -.2, 0).add(G.cyl(8.2, 5, 2, 40), '#7a5568', 0, -2.2, 0).add(G.cyl(5.2, 5.2, .03, 40), new THREE.Color(ground).offsetHSL(0, 0, .05), 0, .005, .3);
  for (let i = 0; i < 13; i++) k.ball(3 + R() * 3, far, -34 + i * 5.6, -4.2, -30 - R() * 6, { low: 1, s: [1.5, 1, .6] });
  for (let i = 0; i < 12; i++) {
    const x = -7 + i * 1.25, z = -3.6 - R() * 2.6; if (Math.hypot(x, z) > 8.4) continue;
    if (area === 'light' || area === 'quarry') PROPS.rock(k, x, 0, z, 1 + R() * 2, area === 'light' ? '#7d749b' : '#b98068'); else if (SCATTER[area]) SCATTER[area](k, x, z, R); else if (area === 'heights' || area === 'nap') PROPS.puff(k, x, 0, z, 1.5 + R(), area === 'nap' ? pick(['#f6c3cf', '#a9c8ea', '#fff1c9']) : '#ffffff'); else if (area === 'town') PROPS.crate(k, x, 0, z, .5 + R() * .4);
    else if (i % 3 === 0) PROPS.tree(k, x, 0, z, 1.3 + R() * .6, area === 'isle' ? ['#f2a65a', '#f9c784', '#e38649'] : ['#4f9a94', '#74bba6', '#c86a8e']); else if (area === 'marsh') PROPS.reeds(k, x, 0, z, R); else PROPS.bush(k, x, 0, z, 1.2, '#5fa886', '#fff6e6');
  }
  const m = new THREE.Mesh(k.bake(), worldMat); m.receiveShadow = m.castShadow = true; g.add(m); BV.scene.add(g); BV.set = g;
}
function battleCam(dt) {
  const as = innerWidth / innerHeight, half = Math.tan(BV.cam.fov * Math.PI / 360), d = Math.max(10.2, 4.75 / (half * as)) * BV.zoom;
  BV.cam.aspect = as; BV.cam.updateProjectionMatrix();
  BV.shake = Math.max(0, BV.shake - dt * 2.4); const s = calm || !S.opts.shake ? 0 : BV.shake * .16;
  const L = BV.look, low = as < 1 ? 1.3 : .75;
  BV.cam.position.set(L.x * .6 + (Math.random() - .5) * s, L.y + d * .3 + (Math.random() - .5) * s, L.z + d * .95); BV.cam.lookAt(L.x, L.y - low * (d / 10.2) + .55, L.z);
}

const knows = (id, a) => a.who === id && a.lvl <= S.lvl && (!a.need || !!S.flags[a.need]), dayTime = () => !!(S.flags.dawn && S.opts.day);
/* What stands about at the back of a battle */
const SCATTER = { wood: (k, x, z, R) => PROPS.tree(k, x, 0, z, 1.3 + R() * .7, ['#7f9a4c', '#93ad5a', '#6c873f']), larder: (k, x, z, R) => { k.ball(.9 + R() * .7, '#eaf4fc', x, 0, z, { low: 1, s: [1.4, .7, 1] }); if (R() < .5) k.add(G.cyl(0, .22, 1.3 + R(), 7), '#cfeaff', x + .5, .6, z, { r: [.1, 0, .15] }); }, clock: (k, x, z, R) => k.add(G.cyl(.7 + R() * .5, .7 + R() * .5, .24, 22), R() < .5 ? '#c58b3c' : '#8a6a50', x, .6 + R() * .5, z, { r: [1.4, 0, R()] }), crumb: (k, x, z, R) => k.ball(.7 + R() * .6, R() < .5 ? '#c97f42' : '#e8b878', x, .1, z, { low: 1, s: [1.5, .9, 1] }), lost: (k, x, z, R) => k.box(.8 + R(), .5 + R(), .7, pick(['#c08a55', '#8d6cc4', '#3f7fa8', '#ef6a5b']), x, .4, z, { r: [0, R() * 2, 0] }), static: (k, x, z, R) => k.box(1.1, .95, .8, '#7a5138', x, .5, z, { r: [0, R() - .5, 0] }).box(.8, .64, .84, pick(['#8fd6ee', '#b7dc8f', '#f7a8c9']), x, .52, z + .01, { r: [0, 0, 0] }), paper: (k, x, z, R) => k.add(G.cyl(0, .8 + R() * .4, 1.4 + R(), 4), pick(['#ffffff', '#f7b9c9', '#c9c2ee']), x, .7, z, { r: [0, R(), 0] }), home: (k, x, z) => PROPS.crate(k, x, 0, z, .7) };
let B = null; // the battle in progress
const alive = u => u.hp > 0;
const over = (u, y = 1.3) => u.m.position.clone().add(new V3(0, y * (u.big ? 1.8 : 1), 0));

function card(u) {
  const c = u.card; c.querySelector('i').style.width = clamp(u.hp / u.max, 0, 1) * 100 + '%'; const em = c.querySelector('em'), mx = document.createElement('span'); em.textContent = Math.max(0, u.hp); mx.textContent = '/' + u.max; if (u.hero) em.append(mx);
  const st = [], put = (k, n) => { if (u[k] > 0) st.push(n + ' ' + u[k]); }; put('dim', 'Snuffed'); put('veil', 'Cosy'); put('pep', 'Pepped'); if (u.brace) st.push('Braced'); put('taunt', 'Guarding'); put('soggy', 'Soggy'); put('sleepy', 'Sleepy'); put('toasty', 'Toasty'); put('stun', 'Dizzy');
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
  n = Math.max(1, Math.round(n)); u.hp = Math.max(0, u.hp - n); if (q === 2 || u.hp <= 0) freeze = .09; if (u.hero) B.hurt += n;
  if (u.hero && u.hp <= 0 && wears(u, 'luck') && !u.lucky) { u.lucky = true; u.hp = 1; popText(over(u, 1.9), 'Lucky!', 'great'); } u.m.flash = 1; card(u);
  popText(over(u), n + (tag ? ' ' + tag : ''), u.hero ? 'bad' : q === 2 ? 'great' : ''); burst(over(u, .7), u.hero ? '#ef6a5b' : q === 2 ? '#ffe08a' : '#fff6e6', q === 2 ? 22 : 10, 4); BV.shake = Math.max(BV.shake, q === 2 ? 1 : .5); Snd.fx('hit'); Pad.rumble(q === 2 || u.hero ? .8 : .35, q === 2 ? 180 : 110);
  tween(.24, p => { u.m.rotation.z = Math.sin(p * Math.PI) * (u.hero ? .35 : -.35); });
  if (u.hp <= 0) { Snd.fx('down'); if (u.hero) { u.m.rotation.x = 0; tween(.4, p => u.m.rotation.x = -p * 1.4); } else { u.card.hidden = true; burst(over(u, .6), '#ffe9a0', 26, 5); tween(.5, p => { u.m.scale.setScalar(u.sc * (1 - p)); u.m.rotation.y += .4; }).then(() => u.m.visible = false); } }
}
function restore(u, n) { if (u.hp <= 0) u.m.rotation.x = 0; u.hp = Math.min(u.max, u.hp + Math.round(n)); popText(over(u), '+' + Math.round(n), 'heal'); burst(over(u, .6), '#9ff0c8', 14, 2.5); Snd.fx('heal'); card(u); }
const hitFor = (u, t, base, pow, mult, el) => {
  const weak = el && t.d && t.d.weak === el; if (weak && !t.known) { t.known = true; card(t); }
  return [(base * pow * (u.pep > 0 ? 1.35 : 1)) * mult * (1 + Math.min(10, B.streak) * .04) * (weak ? 1.5 : 1) * (.93 + Math.random() * .14) - (t.def || 0) * (t.soggy > 0 ? .35 : .7), weak ? 'weak!' : ''];
};
const MULT = [.8, 1.25, 1.7], CHEER = ['', 'Good!', 'Perfect!'];

let aimAt = null; // lets a tap on a foe choose it
async function aim(list, title, el, last) {
  if (list.length === 1) return list[0]; const mk = $('mark'), ours = !!list[0].hero, api = {}; mk.hidden = false;
  const at = ours ? list.reduce((b, u, n) => u.hp / u.max < list[b].hp / list[b].max ? n : b, 0) : Math.max(0, list.findIndex(u => u.name === last)); let cur = list[at]; const f = () => pin(mk, over(cur, 1.75)); runs.add(f);
  aimAt = e => { const d = list.map((u, n) => { const [x, y] = project(over(u, .7)); return [Math.hypot(x - e.clientX, y - e.clientY) / (u.big ? 2 : 1), n]; }).sort((a, b) => a[0] - b[0])[0]; if (d[0] < 95 && api.pick) api.pick(d[1]); };
  const i = await choose({ place: 'fight', title, cancel: true, at, api, items: list.map(u => ({ label: u.name, note: u.hp + ' HP' + (el && u.known && u.d && u.d.weak === el ? ' · weak!' : '') })), focus: n => cur = list[n] }); aimAt = null; runs.delete(f); mk.hidden = true; return i < 0 ? null : list[i];
}
$('stage').addEventListener('pointerdown', e => { if (aimAt) aimAt(e); });

/* Each hero remembers what they did last. Auto-battle strikes, heals and blocks by itself until somebody presses back. */
const mem = {}, recall = id => mem[id] = mem[id] || {};
function stopAuto() { B.auto = false; $('autoStop').hidden = true; toast('Over to you.'); }
$('autoStop').addEventListener('click', () => { if (B && B.auto) stopAuto(); });
const NEEDY = ['honey', 'bighoney', 'pudding'];
async function autoTurn(u) {
  await wait(.25); if (!B.auto) return false; const low = teamUp().filter(x => x.hp < x.max * .4).sort((a, b) => a.hp / a.max - b.hp / b.max)[0], out = B.team.find(x => !alive(x) && !x.gone), m = ARTS.find(a => a.id === 'mend');
  if (out && S.bag.kindling > 0) await useItem(u, 'kindling', out); else if (low && u.id === 'oona' && knows('oona', m) && cost(m) <= S.glow && !(u.dim > 0)) await art(u, m, low); else if (low && (S.bag.honey > 0 || S.bag.bighoney > 0)) await useItem(u, S.bag.honey > 0 && low.max - low.hp < 110 || !(S.bag.bighoney > 0) ? 'honey' : 'bighoney', low); else await strike(u, foesUp().sort((a, b) => a.hp - b.hp)[0]); return true;
}

const wears = (u, fx) => (CHARMS[S.worn[u.id]] || {}).fx === fx;
const cost = a => Math.max(0, a.cost - (S.worn[a.who] && CHARMS[S.worn[a.who]].fx === 'thrift' ? 2 : 0));
const cure = u => { u.soggy = u.sleepy = u.toasty = u.dim = 0; card(u); };
const foesUp = () => B.foes.filter(alive), teamUp = () => B.team.filter(alive), title1 = s => s[0].toUpperCase() + s.slice(1);
const swingBolt = (a, b, el, dur) => bolt(a, b, { dark: '#7d63c9', light: '#ffd97a', iron: '#b9c4d2' }[el] || '#bff3e4', dur);
const cheerAt = (p, n) => { if (n) popText(p, CHEER[n], n === 2 ? 'great' : 'good'); };
function gauge(n) { S.gauge = clamp(S.gauge + n, 0, 100); $('gaugeBar').style.width = S.gauge + '%'; $('gauge').classList.toggle('full', S.gauge >= 100); $('gaugeText').textContent = S.gauge >= 100 ? 'Team-Up ready!' : 'Team-Up'; }

/* Ailments and turn-start effects. Resolves true if the turn is lost. */
async function suffer(u) {
  const rg = u.hero ? (wears(u, 'regen') ? .06 : 0) + (tower ? tower.regen : 0) : 0; if (rg && u.hp < u.max) { restore(u, u.max * rg); await wait(.3); }
  if (u.toasty > 0) { u.toasty--; popText(over(u, 1.7), 'Toasty', 'bad'); harm(u, u.max * (u.big ? .02 : .07)); await wait(.4); if (!alive(u)) return true; }
  if (u.soggy > 0) u.soggy--; if (u.taunt > 0) u.taunt--; let lost = false;
  if (u.sleepy > 0) { u.sleepy--; if (Math.random() < .5) { popText(over(u), 'Zzz...'); await wait(.6); lost = true; } }
  card(u); return lost;
}
function order(list) { // small portraits of who acts next
  const e = $('order'); e.textContent = '';
  for (const u of list.filter(x => alive(x) && !x.gone).slice(0, 7)) { const i = document.createElement('img'); i.src = portrait(u.hero ? u.id : u.d.model || u.id); i.alt = u.name; i.className = u.hero ? 'ours' : ''; e.append(i); }
}
function makeHero(id, i) {
  const HP = [[-2.4, .7], [-3.4, -.8], [-3.7, 1.9]], m = dress(MODELS[id](), id);
  const u = { hero: 1, id, slot: i, name: HERO[id].name, max: stat(id, 'hp'), hp: S.hp[id], atk: stat(id, 'atk'), def: stat(id, 'def'), mag: stat(id, 'mag'), spd: stat(id, 'spd'), m, home: new V3(HP[i][0], 0, HP[i][1]), mode: 'idle' };
  m.position.copy(u.home); m.rotation.y = 1.15; if (u.hp <= 0) m.rotation.x = -1.4; BV.scene.add(m); return u;
}
async function useItem(u, k, t) {
  const all = teamUp(), glow = n => { S.glow = Math.min(S.maxGlow, S.glow + n); Snd.fx('heal'); };
  if (k === 'gerald' || k === 'pie' || ITEMS[k].dmg) {
    const g = k !== 'gerald' ? MODELS.rubblette() : MODELS.gerald(); if (k !== 'gerald') g.scale.setScalar(.6); BV.scene.add(g);
    const a = over(u, .8), b = over(t, .6), q = timeRing(() => over(t, .6), .8); await tween(.8, p => { g.position.lerpVectors(a, b, p); g.position.y += Math.sin(p * Math.PI) * 2; g.rotation.x = p * 14; });
    const n = await q; harm(t, (ITEMS[k].dmg ? ITEMS[k].dmg + S.lvl * 9 : k === 'pie' ? 110 + S.lvl * 9 : 26 + S.lvl * 7) * MULT[n], n, k === 'pie' ? 'PIE' : k === 'gerald' ? 'GERALD' : 'CRUNCH'); BV.scene.remove(g); if (k === 'gerald') { B.gerald = true; await wait(.5); return; }
  }
  if (ITEMS[k].do) ITEMS[k].do(all, t, u);
  if (k === 'honey') restore(t, 40); if (k === 'bighoney') restore(t, 120); if (k === 'kindling') restore(t, t.max / 2);
  if (k === 'oil') glow(15); if (k === 'mtoast') glow(35); if (k === 'salts') { cure(t); popText(over(t), 'Refreshed!', 'heal'); Snd.fx('heal'); }
  if (k === 'pudding') { cure(t); restore(t, t.max); } if (k === 'stew') all.forEach(h => restore(h, 60));
  if (k === 'jam') { all.forEach(h => { h.pep = 4; popText(over(h), 'Pepped!', 'heal'); }); Snd.fx('heal'); }
  if (k === 'tea') { all.forEach(h => { cure(h); h.veil = 3; popText(over(h), 'Cosy!', 'heal'); }); Snd.fx('heal'); }
  S.bag[k]--; B.team.forEach(card); await wait(.6);
}
async function heroTurn(u) {
  u.brace = false; card(u); if (await suffer(u)) return;
  const M = recall(u.id); u.card.classList.add('turn'); BV.look.set(-.45, .5, 0); BV.zoom = .97; let last = 0;
  try {
    if (B.auto && await autoTurn(u)) return;
    for (; ;) {
      const foes = foesUp(), team = B.team, bench = S.team.filter(id => !team.some(x => x.id === id) && S.hp[id] > 0);
      const cmd = [
        ['strike', { label: 'Strike', tip: 'Press as the ring closes for extra damage.' }],
        ['arts', { label: 'Arts', note: S.glow + '', off: u.dim > 0 && 'Snuffed! No Arts until it wears off.', tip: 'Special moves that spend Glow.' }],
        ['bag', { label: 'Satchel', tip: 'Use an item.' }],
        ['brace', { label: 'Brace', tip: 'Take half damage and recover 5 Glow.' }],
        ['team', { label: 'Team-Up', off: S.gauge < 100 && 'Fill the gauge with well-timed presses first.', tip: 'Spend the full gauge on something ridiculous.' }],
        ...(bench.length ? [['swap', { label: 'Swap', tip: 'Tag in a friend. Uses this turn.' }]] : []),
        ['run', { label: B.o.practice ? 'Finish' : 'Run away', off: B.o.boss && 'It would only follow you home.', tip: B.o.practice ? 'Stop practising.' : 'Heroically, in the other direction.' }],
        ['again', { label: 'Again', tip: M.redo ? 'The same as last time: ' + M.redo.n + '.' : ' ', off: !M.redo && 'Nothing to repeat yet.' }], ['auto', { label: 'Auto', tip: 'Fights for you: good presses, never perfect ones. Press back to stop.' }]]; if (M.cmd) last = Math.max(0, cmd.findIndex(c => c[0] === M.cmd));
      last = await choose({ place: 'fight main', title: u.name, at: last, items: cmd.map(c => c[1]) }); const c = cmd[last][0]; if (c !== 'auto' && c !== 'run') M.cmd = c;
      const tg = (t, n, redo) => { if (t && t.d) B.last = t.name; M.redo = { ...redo, n }; return t; };
      if (c === 'auto') { B.auto = true; $('autoStop').hidden = false; toast(small ? 'Auto-battle. Tap Stop to take over.' : 'Auto-battle. Press back to take over.'); if (await autoTurn(u)) return; continue; }
      if (c === 'again') {
        const r = M.redo, foe = foes.find(x => x.name === B.last) || foes[0], frail = teamUp().sort((a, b) => a.hp / a.max - b.hp / b.max)[0]; if (r.k === 'strike') return await strike(u, foe);
        if (r.k === 'art') { const a = ARTS.find(a => a.id === r.id); if (cost(a) > S.glow || u.dim > 0 || (a.once && B.used[a.id])) { toast('Not this turn.'); continue; } return await art(u, a, a.at === 'foe' ? foe : a.at === 'ally' ? frail : a); }
        const it = ITEMS[r.id], t = it.at === 'foe' ? foe : it.at === 'party' ? 1 : it.at === 'fallen' ? team.find(x => !alive(x)) : frail; if (!(S.bag[r.id] > 0) || !t || (r.id === 'gerald' && B.gerald) || (NEEDY.includes(r.id) && t.hp >= t.max)) { toast('Not this turn.'); continue; } return await useItem(u, r.id, t);
      }
      if (c === 'strike') { const t = await aim(foes, 'Strike whom?', '', B.last); if (t) { tg(t, 'Strike', { k: 'strike' }); return await strike(u, t); } }
      if (c === 'arts') {
        const arts = ARTS.filter(a => knows(u.id, a)), weak = a => a.el && foes.some(x => x.known && x.d.weak === a.el);
        const i = await choose({ place: 'fight', title: 'Arts', cancel: true, at: Math.max(0, arts.findIndex(a => a.id === M.art)), items: arts.map(a => ({ label: a.name, note: cost(a) + (a.el ? ' · ' + EL[a.el] + (weak(a) ? ' ★' : '') : ''), tip: a.tip + (weak(a) ? ' ★ A foe here is weak to it.' : ''), off: (cost(a) > S.glow && 'Not enough Glow.') || (a.once && B.used[a.id] && 'The mug is empty.') })) }); if (i < 0) continue;
        const a = arts[i], t = a.at === 'foe' ? await aim(foes, a.name, a.el, B.last) : a.at === 'ally' ? await aim(teamUp(), a.name) : a; M.art = a.id; if (t) { tg(t, a.name, { k: 'art', id: a.id }); return await art(u, a, t); }
      }
      if (c === 'bag') {
        const ks = Object.keys(ITEMS).filter(k => S.bag[k] > 0); if (!ks.length) { toast('The satchel contains lint, and a second, older lint.'); continue; }
        const i = await choose({ place: 'fight', title: 'Satchel', cancel: true, at: Math.max(0, ks.indexOf(M.bag)), items: ks.map(k => ({ label: ITEMS[k].name, note: k === 'gerald' ? '' : '×' + S.bag[k], tip: ITEMS[k].tip, off: (k === 'gerald' && B.gerald && 'Gerald is resting.') || (k === 'kindling' && team.every(alive) && 'Nobody has fainted. Yet.') || (NEEDY.includes(k) && team.every(x => !alive(x) || x.hp >= x.max) && 'Nobody is hurt.') })) }); if (i < 0) continue;
        const k = ks[i], it = ITEMS[k], t = it.at === 'foe' ? await aim(foes, 'Throw it at?', '', B.last) : it.at === 'party' ? 1 : await aim(team.filter(x => it.at === 'fallen' ? !alive(x) : alive(x)), it.name); M.bag = k; if (t) { tg(t, it.name, { k: 'item', id: k }); return await useItem(u, k, t); }
      }
      if (c === 'brace') { u.brace = true; S.glow = Math.min(S.maxGlow, S.glow + 5); popText(over(u), '+5 Glow', 'heal'); B.team.forEach(card); Snd.fx('block'); await wait(.45); return; }
      if (c === 'team') { const i = await choose({ place: 'fight', title: 'Team-Up', cancel: true, items: TEAM.map(t => ({ label: t.name, tip: t.tip })) }); if (i >= 0) return await together(u, TEAM[i].id); }
      if (c === 'swap') {
        const i = await choose({ place: 'fight', title: 'Tag in', cancel: true, items: bench.map(id => ({ label: HERO[id].name, note: S.hp[id] + '/' + stat(id, 'hp') })) }); if (i < 0) continue;
        S.hp[u.id] = u.hp; await moveTo(u, new V3(-9, 0, u.home.z), .4); BV.scene.remove(u.m); u.gone = true;
        const n = makeHero(bench[i], u.slot), h = n.home.clone(); n.m.position.set(-9, 0, h.z); B.team[B.team.indexOf(u)] = n; makeCard(n); u.card.replaceWith(n.card); toast(n.name + ' tags in!'); await moveTo(n, h, .45, .8); return;
      }
      if (c === 'run') {
        if (B.o.practice || Math.random() < .75) { B.ran = true; toast(B.o.practice ? 'The dummy wishes you well.' : 'You left. Bravely.'); if (!B.o.practice) S.stats.fled++; for (const h of teamUp()) moveTo(h, new V3(-10, 0, h.home.z), .7); await wait(.7); }
        else { toast('You tripped over your own bravery.'); await wait(.8); } return;
      }
    }
  } finally { u.card.classList.remove('turn'); BV.look.set(0, .5, 0); BV.zoom = 1; for (const k of ['pep', 'veil', 'dim']) if (u[k] > 0) u[k]--; if (!u.gone) card(u); }
}
async function strike(u, t) {
  const near = t.m.position.clone().add(new V3(t.big ? -1.5 : -1, 0, .15)); near.y = 0; await moveTo(u, near.clone().add(new V3(-1.1, 0, 0)), .32);
  const q = timeRing(() => over(t, .6), .72); await wait(.36); moveTo(u, near, .34, .9); u.m.swing = 0; await wait(.18); u.m.swing = 1; const n = await q;
  cheerAt(over(t, 1.7), n); const [d, w] = hitFor(u, t, u.atk, 1, MULT[n]); harm(t, d, n, w); await wait(.32); await moveTo(u, u.home, .3, .6);
}
const ail = (t, st, n) => { if (t.big && st === 'sleepy') return popText(over(t), 'Wide awake'); t[st] = n; card(t); popText(over(t, 1.9), title1(st), 'good'); };
async function art(u, a, t) {
  S.glow -= cost(a); B.used[a.id] = 1; B.team.forEach(card); toast(a.name); u.m.swing = 1; burst(over(u, 1.2), a.el === 'dark' ? '#a58ae6' : '#ffe9a0', 16, 2.5); await wait(.4);
  const all = () => a.at === 'foes' ? foesUp() : alive(t) ? [t] : [], mid = () => a.at === 'foes' ? new V3(2.6, .8, .3) : over(t, .6), up = () => mid().add(new V3(0, 1, 0));
  const base = ['light', 'wind', 'dark'].includes(a.el) ? u.mag : u.atk; let n = 0;
  if (a.kind === 'rings') for (let i = 0; i < 3 && all().length; i++) {
    const q = timeRing(mid, .62);
    if (a.el !== 'wind') swingBolt(over(u, 1.2), mid(), a.el, .6); else { Snd.fx('gust'); for (let j = 0; j < 5; j++) swingBolt(over(u, .4 + j * .3), mid().add(new V3(1, (Math.random() - .5) * 2, (Math.random() - .5) * 2)), 'wind', .6); }
    n = await q; u.m.swing = 1; cheerAt(up(), n); for (const x of all()) { const [d, w] = hitFor(u, x, base, a.pow * 1.25, MULT[n], a.el); harm(x, d, n, w); } await wait(.24);
  }
  if (a.kind === 'ring' && (a.pow || a.st)) {
    const q = timeRing(mid, .75); swingBolt(over(u, 1.2), mid(), a.el || 'light', .73); n = await q; cheerAt(up(), n);
    for (const x of all()) { if (a.pow) { const [d, w] = hitFor(u, x, base, a.pow * 1.2, MULT[n], a.el); harm(x, d, n, w); } if (a.st && n && alive(x)) ail(x, a.st, n + 1); }
  }
  if (a.kind === 'needle') {
    n = await timeNeedle({ bell: 'Ring it dead centre', bed: 'Tuck it in, dead centre' }[a.id] || 'Drop it dead centre'); u.m.swing = 1;
    if (a.id === 'anchor') { const g = new THREE.Mesh(new Kit().add(G.cyl(.09, .09, 1.6, 8), '#6d8299', 0, 0, 0).add(G.ring(.55, .1, Math.PI), '#6d8299', 0, -.4, 0, { r: [0, 0, Math.PI] }).add(G.ring(.18, .05), '#6d8299', 0, .95, 0).bake(), worldMat), p = over(t, .8); BV.scene.add(g); await tween(.4, k => g.position.set(p.x, p.y + 7 * (1 - k * k), p.z)); wait(.45).then(() => BV.scene.remove(g)); }
    else if (a.id === 'flop') { await moveTo(u, new V3(2.4, 0, .4), .55, 3); BV.shake = 1; Snd.fx('splash'); burst(new V3(2.6, .3, .4), '#9fe0ff', 40, 6); }
    else { Snd.fx(a.id === 'bell' ? 'bell' : 'door'); BV.shake = .6; await wait(.3); }
    cheerAt(up(), n);
    for (const x of all()) { const [d, w] = hitFor(u, x, base, a.pow, MULT[n], a.el); harm(x, d, n, w); if (a.id === 'bell' && n === 2 && !x.big && alive(x)) { x.stun = 1; card(x); } if (a.st && n && alive(x)) ail(x, a.st, n + 1); }
    if (a.id === 'flop') { await wait(.3); await moveTo(u, u.home, .4, 1.2); }
  }
  if (a.id === 'mend') { n = await timeRing(() => over(t, .6), .8); restore(t, 24 + u.mag * [.8, 1.4, 2][n]); }
  if (a.id === 'chat') { n = await timeRing(() => over(t, .6), .8); t.known = true; if (n === 2 && !t.big) t.stun = 1; card(t); await bubble(() => over(t, 1.7), pick(t.d.talk), 3); if (n === 2 && !t.big) popText(over(t), 'Distracted', 'good'); }
  if (a.id === 'stand') { u.taunt = 3; u.brace = true; card(u); popText(over(u), 'Over here!', 'great'); Snd.fx('block'); }
  if (a.kind === 'mash') {
    n = await timeMash({ stoke: 'Mash to shout encouragement', veil: 'Mash to tuck them in', tea: 'Mash to pour the tea', cocoa: 'Mash to stir the cocoa', early: 'Mash to flap', nerves: 'Mash to panic', pilot: 'Mash to turn up the heat', sparkle: 'Mash to sweep', rise: 'Mash to greet the day' }[a.id]);
    if (a.id === 'cocoa') { const g = [12, 18, 26][n]; S.glow = Math.min(S.maxGlow, S.glow + g); popText(over(u), '+' + g + ' Glow', 'heal'); B.team.forEach(card); }
    else if (a.id === 'early') { gauge([18, 32, 48][n]); popText(over(u), 'Flap flap!', 'heal'); }
    else if (a.do === 'cure') for (const h of teamUp()) { cure(h); h.veil = 1 + n + (h === u ? 1 : 0); card(h); popText(over(h), 'Spotless!', 'heal'); burst(over(h, .6), '#fff6e6', 10, 2); }
    else if (a.do === 'heal') for (const h of teamUp()) restore(h, 40 + u.mag * [1.1, 1.8, 2.5][n]);
    else if (a.id === 'tea') for (const h of teamUp()) restore(h, 20 + u.mag * [.8, 1.3, 1.8][n]);
    else { const k = a.id === 'stoke' || a.id === 'nerves' ? 'pep' : 'veil', len = (k === 'pep' ? 2 : 1) + n; for (const h of teamUp()) { h[k] = len + (h === u ? 1 : 0); card(h); popText(over(h), k === 'pep' ? 'Pepped!' : 'Cosy!', 'heal'); burst(over(h, .6), '#ffd97a', 10, 2); } }
    Snd.fx('heal');
  }
  await wait(.5);
}
async function together(u, id) { // Team-Ups: the whole party at once
  gauge(-100); S.stats.teams++; const mates = teamUp(), sum = mates.reduce((a, h) => a + h.atk + h.mag * .5, 0); toast(TEAM.find(t => t.id === id).name + '!'); Snd.fx('level');
  for (const h of mates) { burst(over(h, .8), '#ffe08a', 18, 4); moveTo(h, h.home, .4, 1); } await wait(.5);
  if (id === 'hug') {
    const n = await timeMash('Mash to hug harder'); for (const h of B.team) moveTo(h, new V3(-3 + (h.slot - 1) * .5, 0, .5 + h.slot * .1), .3, .5); await wait(.4);
    for (const h of B.team) { cure(h); restore(h, h.max * [.45, .7, 1][n]); } await wait(.5);
  }
  if (id === 'conga') for (let i = 0; i < 3 && foesUp().length; i++) {
    const c = () => new V3(2.6, .8, .3), q = timeRing(c, .7); mates.forEach((h, j) => wait(j * .06).then(() => moveTo(h, new V3((i % 2 ? .4 : 4.2) - j * .7, 0, 1.5 - j * .5), .55, .8)));
    const n = await q; cheerAt(new V3(2.6, 1.8, .3), n); for (const x of foesUp()) harm(x, hitFor(u, x, sum, .42, MULT[n])[0], n); await wait(.3);
  }
  if (id === 'lamp') {
    const t = foesUp().sort((a, b) => b.hp - a.hp)[0], n = await timeNeedle('Everybody shine, dead centre'); for (let i = 0; i < 9; i++) bolt(over(mates[i % mates.length], 1), over(t, .7), '#ffe08a', .3 + i * .05);
    await wait(.5); cheerAt(over(t, 1.9), n); BV.shake = 1; harm(t, hitFor(u, t, sum, 1.7, MULT[n], 'light')[0], n);
  }
  for (const h of B.team) if (alive(h)) moveTo(h, h.home, .35, .6); await wait(.6);
}
function bolt(a, b, color, dur) { const m = new THREE.Mesh(new Kit().ball(.16, color, 0, 0, 0).bake(), glowMat); BV.scene.add(m); return tween(dur, p => { m.position.lerpVectors(a, b, p); m.position.y += Math.sin(p * Math.PI) * .7; if (Math.random() < .4) burst(m.position, color, 1, .8); }).then(() => { BV.scene.remove(m); m.geometry.dispose(); }); }

async function foeTurn(u) {
  if (u.stun > 0) { u.stun--; card(u); popText(over(u), 'Dizzy'); await wait(.6); return; } if (await suffer(u)) return;
  const PH = u.d.phases || (u.d.rage ? [[.5, u.d.cry, u.d.rage]] : []), k = PH.filter(x => u.hp < u.max * x[0]).length;
  if (k > (u.ph || 0)) { u.ph = k; BV.shake = 1; Snd.fx('door'); Pad.rumble(.9, 400); toast(u.name + ' is getting serious!'); await bubble(() => over(u, 1.9), PH[k - 1][1], 2.4); if (PHASE[u.id]) { skipScene = false; await PHASE[u.id](k, u); } }
  const team = teamUp(); if (!team.length) return;
  const mv = pick(k ? PH[k - 1][2] : u.d.moves), t = team.find(x => x.taunt > 0) || pick(team), marks = mv.all ? team : [t]; toast(u.name + ': ' + mv.n); if (!mv.p) { await wait(.7); return; } if (mv.sfx) Snd.fx(mv.sfx);
  const mid = () => mv.all ? new V3(-3, .8, .5) : over(t, .6), ranged = mv.all || mv.shot, reach = u.big ? 2.6 : 2;
  await wait(.35); if (!ranged) await moveTo(u, t.m.position.clone().add(new V3(reach, u.home.y, .1)), .4);
  for (let i = 0; i < (mv.twice ? 2 : 1); i++) {
    const dur = k ? .68 : .78, st = calm ? 0 : mv.stall || 0, q = timeRing(mid, dur, st); u.m.swing = 0;
    if (ranged) { u.m.swing = 1; for (const x of marks) bolt(over(u, 1), over(x, .6), mv.shot || (u.id === 'goose' ? '#ffffff' : '#7fd6de'), dur + st); }
    else { await wait(dur * .5 + st); u.m.swing = 1; tween(dur * .5, p => { u.m.position.x = t.home.x + reach - Math.sin(p * Math.PI / 2) * 1.1; }); }
    const n = await q;
    for (const x of marks) if (alive(x)) {
      const g = [1, .5, 0][n] * (x.brace ? .5 : 1) * (x.veil > 0 ? .5 : 1), d = (u.atk * mv.p * (.93 + Math.random() * .14) - x.def * (x.soggy > 0 ? .28 : .55)) * g;
      if (n === 2) { popText(over(x), 'Blocked!', 'great'); Snd.fx('block'); burst(over(x, .7), '#9fe0ff', 10, 3); if (!ranged && alive(u)) { popText(over(u, 1.6), 'Counter!', 'good'); harm(u, x.atk * (wears(x, 'counter') ? 1.05 : .35)); } continue; }
      if (n) popText(over(x, 1.7), 'Softened', 'good'); harm(x, d); Snd.fx('hurt'); if (n || !alive(x)) continue;
      const dry = wears(x, 'dry'); if (mv.dim && !dry) { x.dim = 2; popText(over(x, 1.9), 'Snuffed', 'bad'); }
      if (mv.st && !(mv.st === 'soggy' && dry) && !(mv.st === 'sleepy' && wears(x, 'awake'))) { x[mv.st] = 2; popText(over(x, 1.9), title1(mv.st), 'bad'); } card(x);
    }
    await wait(.3); if (!marks.some(alive) || !alive(u)) break;
  }
  if (!ranged && alive(u)) await moveTo(u, u.home, .35);
}

/* Difficulty: foe attack, foe HP, experience. */
const DIFF = [[.62, .85, 1], [1, 1, 1], [1.3, 1.25, 1.25]];
/* Runs a whole battle. Resolves to 'win', 'ran' or 'lost'. */
async function battle(types, o = {}) {
  busy++; skipScene = false; Snd.fx('encounter'); Snd.play(o.practice ? 'jig' : ['yawn', 'landlord', 'blanc', 'threeam', 'crease', 'gull'].includes(types[0]) ? 'finale' : o.boss ? 'boss' : 'battle'); if (!o.quick) await iris(false, .4);
  B = { o, team: [], foes: [], used: {}, streak: 0, hurt: 0 }; battleSet(L.id); const old = view, tally = { ...S.stats }; $('hud').hidden = true; $('fight').hidden = false; $('cards').textContent = $('plates').textContent = $('order').textContent = ''; $('streak').hidden = $('autoStop').hidden = true; gauge(0);
  const FP = { 1: [[2.45, .3]], 2: [[2.1, 1.3], [3.1, -.8]], 3: [[1.9, 1.7], [3.2, .4], [2.2, -1.1]] }[types.length], [ma, mh, mx] = o.practice ? [1, 1, 1] : DIFF[S.opts.diff], ng = o.practice ? 1 : 1 + S.ng * .55;
  S.team.slice(0, 3).forEach((id, i) => { const u = makeHero(id, i); B.team.push(u); makeCard(u); });
  types.forEach((id, i) => {
    const d = FOE[id], m = MODELS[d.model || id](d.big), gold = !!o.gold && !i, hp = Math.round(d.hp * mh * ng * (gold ? 1.3 : 1) * (o.hx || 1) * .8 ** (o.help || 0)), same = types.filter(x => x === id).length > 1, nth = types.slice(0, i + 1).filter(x => x === id).length - 1;
    const u = { id, d, gold, name: (gold ? 'Golden ' : '') + d.name + (same ? ' ' + 'ABC'[nth] : ''), max: hp, hp, atk: d.atk * ma * ng * (o.ax || 1) * .8 ** (o.help || 0), def: d.def * (1 + S.ng * .3), spd: d.spd, big: d.big, known: (S.seen[id] || 0) >= 5, m, sc: m.scale.x, home: new V3(FP[i][0], 0, FP[i][1]), mode: 'idle' };
    if (gold) m.mat.color.set('#ffcf3f'); m.position.copy(u.home); m.rotation.y = -1.1; BV.scene.add(m); B.foes.push(u); makeCard(u); if (u.big) u.card.classList.add('big');
  });
  view = { scene: BV.scene, cam: BV.cam }; mode = 'battle'; BV.look.set(1.4, .5, 0); BV.zoom = .85; const plates = () => { for (const u of B.foes) if (!u.big) pin(u.card, u.m.position.clone().add(new V3(0, -.12, .3))); }; runs.add(plates);
  await iris(true, .4); bubble(() => over(B.foes[0], 1.7), pick(B.foes[0].d.hi), 2); await tween(1.5, p => { BV.look.x = 1.4 * (1 - p); BV.zoom = .85 + .15 * p; });
  if (o.floor) toast(`Floor ${o.floor}`); if (o.encore) toast(`Encore: ${o.encore} of 6`);
  if (o.first) { toast('You got the first bonk in!'); for (const f of B.foes) harm(f, f.max * .22); await wait(.5); }
  if (!S.flags.taught) { S.flags.taught = 1; await say('wick', 'Right. Fighting. A ring closes in on the target, and I press just as it touches the circle.', 'Do it when I attack to hit harder. Do it when THEY attack to block. Press ' + (Pad.on ? 'A, or whatever your controller calls the bottom button.' : small ? 'anywhere on screen.' : 'Space or Enter, or click.')); }
  let res = '', retry = false, won = '', help = false; const check = () => { if (B.ran) res = 'ran'; else if (!B.foes.some(alive)) res = 'win'; else if (!B.team.some(alive)) res = 'lost'; return res; };
  while (!check()) {
    const q = [...B.team, ...B.foes].map(u => [u, u.spd + Math.random() * .5]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
    while (q.length) { order(q); const u = q.shift(); if (!alive(u) || u.gone) continue; await (u.hero ? heroTurn(u) : foeTurn(u)); if (check()) break; if (u.hero && !u.gone && alive(u) && wears(u, 'again') && Math.random() < .25) { popText(over(u, 1.8), 'Again!', 'great'); await heroTurn(u); if (check()) break; } }
  }
  for (const u of B.team) S.hp[u.id] = res === 'lost' || o.practice ? stat(u.id, 'hp') : Math.max(res === 'win' ? 1 : 0, u.hp);
  if (S.team.every(id => S.hp[id] <= 0)) S.hp.wick = 1; if (!o.practice) S.stats.battles++; $('order').textContent = '';
  if (res === 'win') {
    Snd.fx('level'); B.team.forEach(u => { if (!alive(u)) u.m.rotation.x = 0; }); const cheer = () => { for (const u of B.team) { u.m.position.y = Math.abs(Math.sin(clock * 6 + u.home.x)) * .35; u.m.rotation.y += .06; } }; runs.add(cheer);
    const good = S.stats.good - tally.good, perf = S.stats.perfect - tally.perfect, miss = S.stats.miss - tally.miss, sc = (perf + good * .55) / (good + perf + miss || 1), gr = sc > .82 ? 0 : sc > .62 ? 1 : sc > .4 ? 2 : 3, gold = B.foes[0].gold;
    if (!gr) S.stats.dazzling++; if (!B.hurt) S.stats.clean++; if (gold) S.stats.golden++;
    const xp = Math.round(types.reduce((a, t) => a + FOE[t].xp, 0) * mx * (1 + S.ng * .4) * (gold ? 1.5 : 1) * (B.team.some(h => wears(h, 'xp')) ? 1.25 : 1)), coin = Math.round(types.reduce((a, t) => a + FOE[t].coin, 0) * (gold ? 4 : 1) * [1.6, 1.3, 1.1, 1][gr] * (B.team.some(h => wears(h, 'coins')) ? 1.5 : 1));
    S.xp += xp; S.coins += coin; S.stats.coins += coin; S.glow = Math.min(S.maxGlow, S.glow + 4); const loot = [];
    for (const t of types) { S.seen[t] = (S.seen[t] || 0) + 1; const d = DROP[t]; if (d && Math.random() < .6) { S.pantry[d] = (S.pantry[d] || 0) + 1; loot.push(PANTRY[d]); } } await wait(.7);
    if (S.opts.rest && !o.practice && !o.once) { const k = [0, .35, 1][S.opts.rest]; for (const id of S.team) S.hp[id] = Math.min(stat(id, 'hp'), Math.max(1, S.hp[id]) + Math.round(stat(id, 'hp') * k)); S.glow = Math.min(S.maxGlow, S.glow + Math.round(S.maxGlow * k)); }
    if (!o.final && S.opts.quick && !o.practice) { won = `${xp} XP and ${coin} coins` + (loot.length ? '. Picked up: ' + loot.join(', ') : ''); await wait(.5); } else if (!o.final) await choose({ title: pick(['Victory!', 'You did a fight!', 'Bonk complete!']), text: [`Timing: ${['Dazzling', 'Bright', 'Glowing', 'Flickering'][gr]}. ${perf} perfect, ${good} good, ${miss} missed.`, `${xp} experience and ${coin} coins. ${S.xp >= need() ? 'Enough for a new level!' : need() - S.xp + ' XP to level ' + (S.lvl + 1) + '.'}`, ...(S.bounty && types.includes(S.bounty.f) ? [`Bounty: ${bountyCount()}` + ((S.seen[S.bounty.f] || 0) - S.bounty.s >= S.bounty.n ? '. Done! Collect your pay at the board in Wickhaven.' : '.')] : []), ...(loot.length ? ['Picked up: ' + loot.join(', ')] : []), pick(['Wick did a small dance. Nobody saw.', 'The satchel smells of victory, and honey.', 'A nearby frog applauded.', 'Oona is writing this down incorrectly.', 'Somebody sneezed. Nobody admits it.', 'The foe left a two-star review.'])], items: [{ label: 'Onwards' }] });
    while (S.xp >= need()) { S.xp -= need(); S.lvl++; Snd.fx('level'); await levelUp(); } runs.delete(cheer);
  }
  if (res === 'lost') { S.stats.lost++; await wait(.6); const i = await choose({ title: 'Oh dear', text: ['Everyone fell over.', ...(o.once ? [] : ['Dust yourselves off, or wake at the last lamp with a blanket and a strongly worded note.']), ...(S.opts.diff ? ['The Menu has a gentler difficulty and relaxed timing, if you fancy it.'] : [])], items: o.once ? [{ label: 'Take a bow' }] : [{ label: 'Try this fight again' }, { label: 'Try again with a head start', tip: 'Foes have a fifth less HP and hit a fifth softer, just this once.' }, { label: 'Wake at the last lamp' }] }); retry = !o.once && i < 2; help = i === 1; }
  await iris(false, .4); runs.delete(plates); for (const u of [...B.team, ...B.foes]) { BV.scene.remove(u.m); u.m.traverse(q => q.geometry && q.geometry.dispose()); }
  $('fight').hidden = true; $('hud').hidden = false; view = old; mode = 'field'; B = null; Snd.play(AREAS[L.id].music);
  if (retry) { S.glow = S.maxGlow; for (const id of S.team) S.hp[id] = stat(id, 'hp'); busy--; return battle(types, { ...o, first: false, quick: true, help: (o.help || 0) + (help ? 1 : 0) }); }
  if (res === 'lost' && !o.once) { S.glow = S.maxGlow; for (const id of S.team) S.hp[id] = stat(id, 'hp'); const c = S.lamp; load(c.area, c.x, c.z, c.f); }
  hud(); save(); if (won) toast(won); const worn = S.team.slice(0, 3).filter(id => S.hp[id] <= stat(id, 'hp') * .3); if (!worn.length) lowSaid = false; else if (!lowSaid) { lowSaid = true; toast(`${HERO[worn[0]].name} is worn out. Try "Patch everyone up" in the satchel, or a lamp.`); } await iris(true, .4); busy--; return res;
}
const need = () => 22 + S.lvl * 20;
async function levelUp() {
  const news = ARTS.filter(a => a.lvl === S.lvl && !a.need && S.team.includes(a.who)).map(a => `${HERO[a.who].name} learned ${a.name}! ${a.tip}`), was = (k, d) => S.team.slice(0, 3).map(id => `${HERO[id].name} ${Math.round(stat(id, k))} → ${Math.round(stat(id, k)) + d}`).join(', ') + '.';
  const i = await choose({ title: 'Level ' + S.lvl + '!', text: [...news, 'Everyone gets better at everything. Pick a bonus:'], items: [{ label: 'Hearty', note: '+8 HP each', tip: 'HP: ' + was('hp', 8) }, { label: 'Bonky', note: '+2 attack and Arts', tip: 'Attack: ' + was('atk', 2) }, { label: 'Glowy', note: '+6 max Glow', tip: `Glow: ${S.maxGlow + 2} → ${S.maxGlow + 8}.` }, { label: 'Zippy', note: '+1 speed, +1 defence', tip: 'Defence: ' + was('def', 1) }] });
  if (i === 0) S.boost.hp += 8; if (i === 1) S.boost.atk += 2; if (i === 2) S.maxGlow += 6; if (i === 3) { S.boost.spd = (S.boost.spd || 0) + 1; S.boost.def += 1; }
  S.maxGlow += 2; for (const id of S.team) S.hp[id] = stat(id, 'hp'); S.glow = S.maxGlow;
}
