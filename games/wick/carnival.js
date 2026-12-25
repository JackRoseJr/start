/* Patch 1.1: the Midnight Carnival, hats and dyes, save codes and picture quality. */

/* ---- models ---- */
Object.assign(MODELS, {
  flossamer() { // a ghost of candyfloss, still on the stick
    const m = new Model(), k = new Kit(); for (let i = 0; i < 11; i++) { const a = i * 2.4, y = i / 10; k.ball(.17 + Math.sin(y * 3) * .1, i % 2 ? '#f7a8c9' : '#fbc7dc', Math.cos(a) * .2 * (1.1 - y * .5), y * .62, Math.sin(a) * .2 * (1.1 - y * .5), { low: 1 }); }
    eyes(k.ball(.3, '#f7a8c9', 0, .3, 0), .12, .34, .3, .06).ball(.07, INK, 0, .18, .3, { s: [1, 1.4, .5] });
    m.part('body', 0, .62, 0, k); m.part('stick', 0, .3, 0, new Kit().add(G.cyl(.035, .025, .7, 8), '#fff6e6', 0, 0, 0)); m.part('handL', -.42, .85, .1, new Kit().ball(.09, '#fbc7dc', 0, 0, 0)); m.part('handR', .42, .85, .1, new Kit().ball(.09, '#fbc7dc', 0, 0, 0));
    m.extra = t => { m.p.body.rotation.z = Math.sin(t * 2.6) * .16; m.p.body.position.y = .66 + Math.sin(t * 3) * .07; }; return m;
  },
  unboxed() { // a toy that has had enough of the box
    const m = new Model(); m.part('body', 0, .32, 0, new Kit().box(.68, .6, .68, '#2f9c95', 0, 0, 0).box(.74, .1, .74, '#ffd27a', 0, .28, 0).box(.74, .1, .74, '#ffd27a', 0, -.27, 0).ball(.13, '#ef6a5b', 0, 0, .34, { s: [1, 1, .4] }).add(G.cyl(.03, .03, .22, 6), '#8e5f3f', .42, 0, 0, { r: [0, 0, 1.57] }).ball(.06, '#ef6a5b', .55, .06, 0).box(.7, .06, .6, '#2f9c95', 0, .5, -.38, { r: [-1.1, 0, 0] }));
    const s = new Kit(); for (let i = 0; i < 5; i++) s.add(G.ring(.15, .035), i % 2 ? '#ffd27a' : '#ef6a5b', 0, i * .1, 0, { r: [1.5, 0, 0] }); m.part('spring', 0, .66, 0, s);
    m.part('head', 0, 1.24, 0, eyes(new Kit().ball(.25, '#fff0d2', 0, 0, 0).ball(.075, '#ef6a5b', 0, -.02, .25).add(G.cyl(.05, .25, .3, 12), '#8d6cc4', 0, .28, 0).ball(.07, '#ffd27a', 0, .45, 0).ball(.12, '#8d6cc4', -.24, .05, 0, { low: 1 }).ball(.12, '#8d6cc4', .24, .05, 0, { low: 1 }).box(.2, .035, .04, INK, 0, -.13, .22), .1, .07, .22, .045));
    m.extra = t => { const b = Math.sin(t * 5) * .1; m.p.spring.scale.y = 1 + b * 2; m.p.head.position.y = 1.24 + b; m.p.head.position.x = m.p.spring.position.x = Math.sin(t * 2.5) * .06; }; return m;
  },
  blanc() { // Duchess Blancmange: a towering pudding with a title
    const m = new Model(); const tier = (n, y, r, h, c, d) => { const k = new Kit().add(G.cyl(r * .82, r, h, 26), c, 0, 0, 0); for (let i = 0; i < 12; i++) k.ball(r * .17, d, Math.sin(i / 12 * TAU) * r * .92, -h / 2 + .04, Math.cos(i / 12 * TAU) * r * .92, { low: 1 }); m.part(n, 0, y, 0, k); };
    m.part('plate', 0, .07, 0, new Kit().add(G.cyl(1.35, 1.1, .12, 30), '#dfe6f2', 0, 0, 0).add(G.ring(1.3, .05), '#f0c264', 0, .05, 0, { r: [1.57, 0, 0] })); tier('a', .5, 1.05, .8, '#f6c3cf', '#fff6e6'); tier('b', 1.18, .82, .62, '#fbe0e6', '#ef8fa8');
    m.part('head', 0, 1.8, 0, eyes(new Kit().ball(.56, '#f6c3cf', 0, 0, 0, { s: [1, .88, 1] }).ball(.1, '#ef6a5b', -.36, -.1, .4, { s: [1.2, .8, .5] }).ball(.1, '#ef6a5b', .36, -.1, .4, { s: [1.2, .8, .5] }).ball(.09, '#c9405f', 0, -.17, .52, { s: [1.4, .8, .5] }).add(G.cyl(.3, .4, .16, 18), '#fff6e6', 0, .46, 0).ball(.17, '#d9304f', 0, .68, 0).add(G.cyl(.012, .018, .3, 5), '#4f8f5d', .05, .92, 0, { r: [0, 0, -.3] }).add(G.ring(.3, .035), '#f0c264', 0, .56, 0, { r: [1.57, 0, 0] }), .19, .08, .5, .085));
    for (const [n, s] of [['handL', -1], ['handR', 1]]) m.part(n, s * 1.15, 1.15, .3, new Kit().ball(.17, '#fbe0e6', 0, 0, 0).add(G.cyl(.03, .03, .5, 7), '#c9d3df', 0, s > 0 ? .3 : 0, 0).ball(s > 0 ? .13 : .02, '#c9d3df', 0, .6, 0, { s: [.8, 1.2, .4] }));
    m.extra = t => { ['a', 'b', 'head'].forEach((n, i) => { const w = Math.sin(t * 5 - i * .9) * .035 * (i + 1); m.p[n].rotation.z = w; m.p[n].position.x = w * 1.4; const s = Math.sin(t * 6 - i) * .025; m.p[n].scale.set(1 + s, 1 - s, 1 + s); }); }; return m;
  },
  duckling(c = '#ffd27a') { const m = new Model(); m.part('body', 0, .2, 0, eyes(new Kit().ball(.24, c, 0, 0, -.05, { s: [.95, .75, 1.3] }).ball(.17, c, 0, .28, .14).add(G.cyl(0, .06, .16, 8), '#ee8a3a', 0, .26, .33, { r: [1.57, 0, 0], s: [1.3, 1, .7] }).ball(.1, c, 0, .08, -.36, { s: [.8, .8, 1.2] }), .07, .32, .27, .028)); m.extra = t => { m.p.body.rotation.z = Math.sin(t * 7) * .12; m.p.body.position.y = .2 + Math.abs(Math.sin(t * 7)) * .04; }; return m; },
  striker() { const m = new Model(); const k = new Kit().box(.5, 3.4, .16, '#8d6cc4', 0, 1.7, 0).box(.14, 3.1, .05, '#fff0d2', 0, 1.65, .09).add(G.cyl(.4, .46, .24, 18), '#ef6a5b', 0, .12, .75).ball(.24, '#f0c264', 0, 3.55, .05, { s: [1, .85, 1] }); for (let i = 0; i < 6; i++) k.box(.3, .05, .04, i > 3 ? '#ef6a5b' : '#2f9c95', 0, .5 + i * .5, .12); m.part('body', 0, 0, 0, k); m.part('puck', 0, .35, .15, new Kit().ball(.13, '#ffd27a', 0, 0, 0)); return m; }
});

/* ---- hats and dyes ---- */
const HATS = {
  party: ['Party Hat', 6, k => { for (let i = 0; i < 4; i++) k.add(G.cyl(.2 - i * .045, .245 - i * .045, .13, 14), i % 2 ? '#ffd27a' : '#ef6a5b', 0, .06 + i * .11, 0); k.ball(.055, '#fff6e6', 0, .5, 0); }],
  pot: ['Flowerpot', 6, k => k.add(G.cyl(.24, .17, .26, 16), '#cf7a4c', 0, .13, 0).add(G.cyl(.27, .27, .07, 16), '#e0935f', 0, .26, 0).add(G.cyl(.015, .015, .24, 5), '#4f8f5d', 0, .4, 0).ball(.05, '#ffd27a', 0, .54, .02).ball(.055, '#f7a8c9', .08, .54, 0).ball(.055, '#f7a8c9', -.08, .54, 0).ball(.055, '#f7a8c9', 0, .62, 0).ball(.055, '#f7a8c9', 0, .46, 0)],
  cone: ['Traffic Cone', 8, k => k.box(.46, .05, .46, '#ee8a3a', 0, .02, 0).add(G.cyl(.05, .19, .5, 16), '#ee8a3a', 0, .28, 0).add(G.cyl(.115, .145, .1, 16), '#fff6e6', 0, .27, 0)],
  tea: ['Teacup', 8, k => k.add(G.cyl(.32, .28, .04, 20), '#cfe6dc', 0, .02, 0).add(G.cyl(.23, .14, .22, 18), '#cfe6dc', 0, .14, 0).add(G.cyl(.2, .2, .02, 18), '#a8643c', 0, .25, 0).add(G.ring(.075, .022), '#cfe6dc', .26, .15, 0)],
  nest: ['Bird\'s Nest', 10, k => { for (let i = 0; i < 9; i++) k.add(G.ring(.2 + (i % 3) * .02, .026), i % 2 ? '#8e6a45' : '#b3895c', 0, .04 + (i % 4) * .04, 0, { r: [1.57 + Math.sin(i) * .16, Math.cos(i) * .16, i] }); k.ball(.085, '#a9d6e8', -.05, .15, .04, { s: [1, 1.25, 1] }).ball(.085, '#a9d6e8', .08, .14, -.02, { s: [1, 1.25, 1] }); }],
  prop: ['Propeller Cap', 12, k => k.ball(.25, '#3f7fa8', 0, .02, 0, { s: [1, .75, 1] }).add(G.cyl(.02, .02, .12, 6), '#ffd27a', 0, .24, 0).box(.5, .025, .09, '#ef6a5b', 0, .31, 0, { r: [.2, .5, 0] }).box(.09, .025, .5, '#ffd27a', 0, .315, 0, { r: [0, .5, .2] })],
  crown: ['Pudding Crown', 18, k => { k.add(G.cyl(.23, .21, .16, 18), '#f0c264', 0, .08, 0); for (let i = 0; i < 6; i++) k.add(G.cyl(0, .06, .16, 8), '#f0c264', Math.sin(i / 6 * TAU) * .19, .22, Math.cos(i / 6 * TAU) * .19).ball(.03, '#ef6a5b', Math.sin(i / 6 * TAU) * .19, .31, Math.cos(i / 6 * TAU) * .19); }],
  tower: ['Tiny Lighthouse', 25, k => { for (let i = 0; i < 4; i++) k.add(G.cyl(.16 - i * .018, .18 - i * .018, .13, 14), i % 2 ? '#fff0d2' : '#e2665c', 0, .06 + i * .12, 0); k.add(G.cyl(.08, .08, .12, 10), '#ffe7a1', 0, .54, 0).add(G.cyl(.01, .13, .12, 12), '#3f7fa8', 0, .66, 0); }]
};
const DYES = { coral: ['Lamplight Coral', 0, '#ef6a5b'], moss: ['Marsh Green', 5, '#5f9e6a'], plum: ['Dusk Plum', 5, '#8d5aa8'], honey: ['Honey', 5, '#e8b23f'], sea: ['Harbour Blue', 5, '#3f7fa8'], night: ['Midnight', 10, '#3b3568'] };
const coat = () => (DYES[S.dye] || DYES.coral)[2];
const HATSPOT = { wick: [.6, 1.08], oona: [.17, 1], tolliver: [.46, 1.05], mort: [.86, 1.25] };
function dress(m, id) { // puts a hero's chosen hat on a freshly made model
  const h = HATS[S.hat[id]]; if (!h) return m; const k = new Kit(); h[2](k); const [y, s] = HATSPOT[id], q = new THREE.Mesh(k.bake(), m.mat); q.castShadow = true; q.position.y = y; q.scale.setScalar(s / (id === 'mort' ? 1 : 1)); m.p.head.add(q); return m;
}
function refit() { faces.wick = snapFace(MODELS.wick(), .95, 2.5, '#f7c9a8'); for (const k in team3) { FS.remove(team3[k]); delete team3[k]; } joinModels(); hud(); }

/* ---- the place ---- */
Object.assign(TILE, { f: ['#f0dfc8', '#e39a8e', '#7c3f5c'], r: ['#8d6cc4', '#7f5eb6', '#4b3a7c'] });
SKIES.fair = ['#f0a07a', '#2b2158', '#e9c3a8', '#4b2f6e'];
AREAS.fair = {
  name: 'The Midnight Carnival', music: 'fair', W: 34, H: 28, sea: ['#5a6fb8', '#1f2154'], sun: .82, weather: 'confetti',
  land: [[3, 8, 30, 19, 2, 'f'], [13, 20, 20, 25, 2, 'f'], [12, 2, 22, 7, 4, 'r'], [15, 8, 18, 8, 3, 'r'], [22, 20, 31, 25, 2, 'g'], [27, 2, 31, 5, 7, 'f']],
  houses: [], lamps: [{ id: 'f1', x: 14.2, z: 23.6, lit: true }, { id: 'f2', x: 20.4, z: 9.6, lit: true }],
  chests: [{ id: 'f1c', x: 29.8, z: 3.2, get: ['tickets', 20] }, { id: 'f2c', x: 30.4, z: 24.4, get: ['coins', 250] }, { id: 'f3c', x: 4, z: 18.4, get: ['salts', 2] }],
  npcs: [{ id: 'marzi', x: 17.6, z: 18.4, model: { c: '#f6c3cf', lid: '#fff6e6', hat: 'bun', h: .75, w: .3 }, face: .6 }, { id: 'molly', x: 10.4, z: 15.6, model: { c: '#7cc27a', hat: 'scarf', h: .5 }, face: -.6 }, { id: 'barry', x: 25.2, z: 11.6, model: { c: '#c9402f', hat: 'cap', h: .9, w: .4 }, face: .6 }, { id: 'quill', x: 11.4, z: 18.5, model: { c: '#6fa8dc', lid: '#ffe3a6', hat: 'sprout', h: .55 }, face: .5 }, { id: 'tuppence', x: 23.4, z: 15.4, model: { c: '#e8b23f', hat: 'bun', h: .55, w: .33 }, face: .7 }, { id: 'dab', x: 28.6, z: 15.4, model: { c: '#8d6cc4', lid: '#9ff0c8', hat: 'scarf', h: .6 }, face: .5 }],
  foes: [{ x: 25, z: 22.6, t: ['flossamer', 'unboxed'] }, { x: 29, z: 21.6, t: ['unboxed', 'flossamer', 'flossamer'] }],
  boss: { id: 'blanc', x: 17, z: 4.2, r: 2.4 }, rafts: [], pads: [[29.4, 8.7, 12.4]], crates: [[4, 9], [13.6, 20.6], [22.6, 24.4], [30, 18.4]],
  spots: [], whack: [6.8, 12.6, 1.75], enter: [17, 24, 3.14], exits: [{ r: [12, 25.3, 22, 28] }]
};
DRESS.fair = (k, solid, top) => {
  const booth = (x, z, c) => { const y = top(x, z); k.box(1.9, .8, .7, '#c08a55', x, y + .4, z).box(2, .1, .85, '#fff0d2', x, y + .84, z); for (const s of [-1, 1]) k.add(G.cyl(.045, .045, 2.1, 8), '#7a5138', x + s * .92, y + 1.05, z + .3); for (let i = 0; i < 6; i++) k.box(.36, .1, 1.25, i % 2 ? '#fff6e6' : c, x - .9 + i * .36, y + 2.12, z + .1, { r: [.28, 0, 0] }); for (const s of [-.6, 0, .6]) solid(x + s, z, .42); };
  booth(23.4, 14.2, '#ef6a5b'); booth(28.6, 14.2, '#8d6cc4');
  for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) k.box(.92, .92, .16, (i + j) % 2 ? '#fff0d2' : '#ef6a5b', 11.9 + i * .93, 2.5 + j * .9, 1.7, { r: [-.05, 0, 0] }); // the Big Top's back wall
  for (const x of [11.4, 22.8]) k.add(G.cyl(.1, .12, 5, 10), '#f0c264', x, 4.4, 1.8).ball(.2, '#ef6a5b', x, 7, 1.8);
  for (const [x, z, c] of [[5, 5.6, '#ffd27a'], [32.4, 12, '#ef6a5b'], [21.4, 26.6, '#9ff0c8']]) { k.add(G.cyl(.012, .012, 1.7, 5), '#fff6e6', x, 1.6, z).ball(.36, c, x, 2.8, z, { s: [1, 1.18, 1] }); }
  const [cx, cz, s] = AREAS.fair.whack; for (let i = 0; i < 9; i++) k.add(G.ring(.42, .08), '#7c3f5c', cx + (i % 3 - 1) * s, 1.03, cz + (Math.floor(i / 3) - 1) * s, { r: [1.57, 0, 0] }).add(G.cyl(.4, .4, .02, 20), '#2b1b3d', cx + (i % 3 - 1) * s, 1.012, cz + (Math.floor(i / 3) - 1) * s);
};
/* Moving scenery, added after an area is built */
const LIVE = {
  fair(L, g) {
    const w = new THREE.Group(), k = new Kit(); k.add(G.ring(3, .1), '#f0c264', 0, 0, .3).add(G.ring(3, .1), '#f0c264', 0, 0, -.3); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI; k.add(G.cyl(.04, .04, 6, 6), '#fff0d2', 0, 0, .3, { r: [0, 0, a] }).add(G.cyl(.04, .04, 6, 6), '#fff0d2', 0, 0, -.3, { r: [0, 0, a] }); } w.add(new THREE.Mesh(k.bake(), worldMat)); const cars = []; for (let i = 0; i < 8; i++) { const c = new THREE.Mesh(new Kit().add(G.cyl(.34, .24, .4, 14), ['#ef6a5b', '#2f9c95', '#8d6cc4', '#e8b23f'][i % 4], 0, -.45, 0).add(G.cyl(.05, .38, .2, 14), '#fff0d2', 0, .1, 0).add(G.cyl(.02, .02, .6, 5), '#fff0d2', 0, -.1, 0).bake(), worldMat), a = i / 8 * TAU; c.position.set(Math.cos(a) * 3, Math.sin(a) * 3, 0); w.add(c); cars.push(c); }
    w.position.set(6.6, 4.3, 4.6); w.rotation.y = .35; g.add(w); const legs = new THREE.Mesh(new Kit().add(G.cyl(.08, .1, 4.8, 8), '#7a5138', -.8, 2, .6, { r: [0, 0, -.18] }).add(G.cyl(.08, .1, 4.8, 8), '#7a5138', .8, 2, .6, { r: [0, 0, .18] }).add(G.cyl(.08, .1, 4.8, 8), '#7a5138', -.8, 2, -.6, { r: [0, 0, -.18] }).add(G.cyl(.08, .1, 4.8, 8), '#7a5138', .8, 2, -.6, { r: [0, 0, .18] }).bake(), worldMat); legs.position.set(6.6, 0, 4.6); legs.rotation.y = .35; g.add(legs);
    const b = new Kit(), cols = ['#ffe08a', '#ff9d8f', '#9ff0c8', '#c9b6ff']; for (const [x0, z0, x1, z1] of [[3.4, 8.4, 11.6, 8.4], [22.6, 8.4, 30.4, 8.4], [13.4, 19.6, 13.4, 25.4], [20.6, 19.6, 20.6, 25.4]]) for (let i = 0; i <= 9; i++) { const u = i / 9; b.ball(.085, cols[i % 4], lerp(x0, x1, u), 3.1 - Math.sin(u * Math.PI) * .7, lerp(z0, z1, u), { low: 1 }); } const bulbs = new THREE.Mesh(b.bake(), glowMat); g.add(bulbs);
    const st = MODELS.striker(); st.position.set(26.8, 1, 10.2); st.rotation.y = .6; g.add(st); L.striker = st; L.solids.push([26.8, 10.2, .45]);
    L.ducks = ['#ffd27a', '#f7a8c9', '#9fd6e8', '#b7dc8f'].map((c, i) => { const m = MODELS.duckling(c); m.position.set(3.4, 0, 21.4 + i * .95); m.rotation.y = 1.57; g.add(m); return m; });
    L.tickers.push(dt => { w.rotation.z += dt * .22; for (const c of cars) c.rotation.z = -w.rotation.z; for (const d of L.ducks) d.tick(pose(), dt, 'idle'); });
  }
};

/* ---- foes and charms ---- */
Object.assign(FOE, {
  flossamer: { name: 'Flossamer', hp: 150, atk: 39, def: 8, spd: 12, xp: 70, coin: 40, weak: 'light', hi: ['Boo! Also, I am delicious.', 'I am ninety percent air and ten percent grudge.'], talk: ['I got rained on once. I have never been so small.', 'Children used to scream. Now they just get sticky.'], moves: [{ n: 'Sugar Rush', p: .6, twice: 1 }, { n: 'Sticky Fingers', p: .9, st: 'soggy' }, { n: 'Spun Around', p: .7, all: 1, shot: '#f7a8c9' }] },
  unboxed: { name: 'Unboxed', hp: 180, atk: 42, def: 14, spd: 8, xp: 78, coin: 46, weak: 'wind', hi: ['SURPRISE! ...Again.', 'Wind my handle. I dare you.'], talk: ['Forty years in that box. The same tune. FORTY YEARS.', 'I get terribly seasick in a breeze.'], moves: [{ n: 'Boing', p: 1.05, stall: .5 }, { n: 'Pop Goes Nothing', p: 1, stall: .25 }, { n: 'Loud Spring', p: .7, all: 1, sfx: 'boing' }] },
  blanc: { name: 'Duchess Blancmange', hp: 2050, atk: 41, def: 11, spd: 9, xp: 420, coin: 400, weak: 'iron', big: 1, hi: ['You may applaud. That was not a suggestion.'], talk: ['I was a starter once. A STARTER, darling. Can you imagine?', 'Do not bring heavy things near me. I hold my shape through willpower.'], moves: [{ n: 'Wobble', p: 1, stall: .35 }, { n: 'Custard Volley', p: .72, all: 1, shot: '#ffe08a' }, { n: 'Spoon Tap', p: .55, twice: 1 }],
    phases: [[.66, 'Bored ALREADY? Then I shall do the second act FIRST.', [{ n: 'Set and Chill', p: .8, all: 1, st: 'sleepy' }, { n: 'Second Wobble', p: 1.2, stall: .55 }, { n: 'Jam Session', p: .6, twice: 1, st: 'toasty' }]], [.33, 'Nobody leaves until there is a STANDING OVATION!', [{ n: 'Grand Finale', p: .88, all: 1, stall: .4, shot: '#f7a8c9' }, { n: 'Encore', p: .62, twice: 1 }, { n: 'Dessert First', p: 1.3, stall: .6, dim: 1 }]]] }
});
Object.assign(DROP, { flossamer: 'fluff', unboxed: 'spark' });
Object.assign(CHARMS, { bell: { name: 'Jester\'s Bell', fx: 'gauge', tip: 'The Team-Up gauge fills half as fast again' }, star: { name: 'Gold Star', fx: 'xp', tip: 'A quarter more experience for everyone' } });

/* ---- people ---- */
Object.assign(WHO, { marzi: ['Madame Marzipan'], molly: ['Molly'], barry: ['Big Barry'], quill: ['Quill'], tuppence: ['Tuppence'], dab: ['Dab'], blanc: ['Duchess Blancmange'], duck: ['Duck'] });
Object.assign(FACES2, { blanc: [() => MODELS.blanc(), 1.75, 4.6, '#fbe0c8'], duck: [() => MODELS.duckling(), .4, 2, '#cfe6f2'] });
const tix = n => { S.tickets += n; Snd.fx('coin'); toast(n ? `Won ${n} tickets! You have ${S.tickets}.` : 'No tickets this time. The next one is lucky.'); hud(); };
Object.assign(TALK2, {
  async marzi() {
    if (S.flags.blanc) return say('marzi', pick(['Sold out! Every night! She wobbles, they weep.', 'Fancy an Encore, darling? Step onto the stage whenever you like. The old stars all want another go.', 'I started this carnival with one tent and a very confident donkey.']));
    if (!S.flags.fairJob) { S.flags.fairJob = 1; await say('marzi', 'Welcome, welcome! The Midnight Carnival! It has not run in three hundred years. Too noisy, they said. It might wake SOMEBODY.', 'Now that somebody is sleeping nicely, we are open! Quietly. The fireworks go "pip".'); await say('mort', 'I approve of this carnival.'); await say('marzi', 'One tiny snag. Duchess Blancmange is on my main stage, and she refuses to leave without a standing ovation. She has been wobbling up there since Thursday.', 'Play the stalls, win some tickets, try on a hat! And if you happen to be brave, deal with my pudding.'); toast('Side missions: Step Right Up, and The Show Must Go On'); }
    else await say('marzi', 'The stalls are open, and the stage is, regrettably, occupied by dessert.');
  },
  async molly() { await hello('molly', S.whack ? `Your best is ${S.whack}. The gloomlets have asked me to say "ow".` : 'Bonk-a-Gloomlet! They pop up, you bonk them down. They volunteered. They get free crisps.'); const i = await choose({ title: 'Bonk-a-Gloomlet', text: ['Bonk as many as you can in 30 seconds. Golden ones count for three.', 'Do not bonk the pickles. They are staff.'], cancel: 'Not now', items: [{ label: 'Give me the pole' }] }); if (i === 0) startWhack(); },
  async barry() {
    await hello('barry', 'HIGH STRIKER! Three swings! Ring the bell! I am not shouting, this is my indoor voice!'); const i = await choose({ title: 'High Striker', text: 'Three swings. Stop the needle dead centre to ring the bell.', cancel: 'Another time', items: [{ label: 'Swing' }] }); if (i < 0) return; let bells = 0, sum = 0;
    for (let s = 0; s < 3; s++) { const n = await timeNeedle(`Swing ${s + 1} of 3`), top = [1, 2.3, 3.3][n], puck = L.striker.p.puck; team3.wick.swing = 1; Snd.fx('hit'); await tween(.45, p => puck.position.y = .35 + (top - .35) * (1 - (1 - p) * (1 - p))); if (n === 2) { bells++; Snd.fx('bell'); burst(new V3(26.8, 4.5, 10.4), '#ffe08a', 30, 5); } sum += n; await tween(.5, p => puck.position.y = .35 + (top - .35) * (1 - p * p)); }
    if (bells) S.fairWins.striker = 1; await say('barry', bells === 3 ? 'THREE BELLS! I HAVE GONE SLIGHTLY DEAF AND I AM THRILLED!' : bells ? 'DING! THAT IS THE STUFF!' : 'SO CLOSE! IT IS ALL IN THE KNEES! I HAVE NO KNEES!'); tix(sum + bells * 2);
  },
  async quill() {
    await hello('quill', 'Duck Derby! Pick your duck and cheer it home. They run on praise.'); const names = ['Sir Paddles', 'Marmalade', 'Damp Kevin', 'Pondsworth'], i = await choose({ title: 'Duck Derby', text: 'Pick a duck, then mash to cheer it on.', cancel: 'No ducks today', items: names.map((n, j) => ({ label: n, note: ['Dignified', 'Wild card', 'Damp', 'Has a system'][j] })) }); if (i < 0) return;
    const D = L.ducks, x0 = 3.4, x1 = 12.2, at = [0, 0, 0, 0], sp = [0, 0, 0, 0].map(() => .098 + Math.random() * .03); let cheer = 0, t = 0; lookAt(7.8, 22.6, .6); await wait(.7); toast(`Go, ${names[i]}!`); Snd.fx('encounter');
    const win = await new Promise(done => { const h = a => { if (a === 'ok' || a === 'jump') { cheer = Math.min(1, cheer + .2); Snd.fx('move'); } }; h.tap = 1; H.push(h); const f = dt => { t += dt; if (S.opts.hold || auto()) cheer = Math.min(1, cheer + dt * 1.25); cheer = Math.max(0, cheer - dt * .85); for (let j = 0; j < 4; j++) { at[j] += dt * (j === i ? .064 + cheer * .1 : sp[j] * (.82 + .36 * Math.abs(Math.sin(t * (1.3 + j * .4) + j)))); D[j].position.x = lerp(x0, x1, Math.min(1, at[j])); if (at[j] >= 1) { runs.delete(f); pop(h); done(j); return; } } if (Math.random() < .2) burst(new V3(D[i].position.x - .4, .1, D[i].position.z), '#dff7f2', 2, 1.5); }; runs.add(f); });
    lookAt(); if (win === i) { S.fairWins.ducks = 1; Snd.fx('level'); await say('quill', `${names[i]} wins! He has thanked his parents, and bread.`); tix(8); } else { await say('quill', `${names[win]} takes it! ${names[i]} stopped to look at a leaf.`); tix(1); } for (const d of D) d.position.x = x0;
  },
  async tuppence() {
    await hello('tuppence', pick(['Prizes! Real prizes! Some of them were even mine!', 'Tickets on the counter, no licking the merchandise.'])); let at = 0;
    for (; ;) { const w = [...Object.entries(HATS).filter(([k]) => !S.hats.includes(k)).map(([k, h]) => ({ c: h[1], label: h[0], tip: 'A hat. Anyone in the party can wear it.', buy: () => S.hats.push(k) })), ...[['bell', 20], ['star', 25]].filter(([k]) => !S.charms.includes(k)).map(([k, c]) => ({ c, label: CHARMS[k].name, tip: 'Charm. ' + CHARMS[k].tip + '.', buy: () => giveCharm(k) })), { c: 5, label: 'Big Honey', tip: ITEMS.bighoney.tip, buy: () => give('bighoney', 1) }];
      const i = await choose({ title: 'Prize counter', at, text: `You have ${S.tickets} tickets.`, cancel: 'Leave', items: w.map(x => ({ label: x.label, note: x.c + ' tickets', tip: x.tip, off: x.c > S.tickets && 'Not enough tickets yet.' })) }); if (i < 0) break; at = i; S.tickets -= w[i].c; await w[i].buy(); Snd.fx('chest'); if (w[i].tip.startsWith('A hat')) toast(w[i].label + '! Try it on with Dab, next door.'); }
  },
  async dab() {
    await hello('dab', pick(['Hats! Coats! Bold decisions!', 'I once dyed a goose. We do not discuss the goose.'])); let at = 0;
    for (; ;) { const i = await choose({ title: 'Dab\'s dressing room', at, cancel: 'Done', items: [...S.team.map(id => ({ label: HERO[id].name + '\'s hat', note: S.hat[id] ? HATS[S.hat[id]][0] : 'None' })), { label: 'Wick\'s coat', note: DYES[S.dye][0] }] }); if (i < 0) break; at = i;
      if (i < S.team.length) { const id = S.team[i]; if (!S.hats.length) { toast('No hats yet. Win some tickets and see Tuppence.'); continue; } const j = await choose({ title: 'A hat for ' + HERO[id].name, cancel: true, items: [{ label: 'No hat' }, ...S.hats.map(k => ({ label: HATS[k][0] }))] }); if (j < 0) continue; if (j) S.hat[id] = S.hats[j - 1]; else delete S.hat[id]; }
      else { const ks = Object.keys(DYES), j = await choose({ title: 'A new coat', cancel: true, text: `You have ${S.tickets} tickets.`, items: ks.map(k => ({ label: DYES[k][0], note: S.dyes.includes(k) ? (S.dye === k ? 'Wearing' : 'Owned') : DYES[k][1] + ' tickets', off: !S.dyes.includes(k) && DYES[k][1] > S.tickets && 'Not enough tickets yet.' })) }); if (j < 0) continue; const k = ks[j]; if (!S.dyes.includes(k)) { S.tickets -= DYES[k][1]; S.dyes.push(k); } S.dye = k; } Snd.fx('sock'); refit(); burst(new V3(P.x, P.y + .8, P.z), '#fff6e6', 18, 3); }
  }
});
LATER.penny = [['fin', 'A letter for YOU, for once. It is an invitation! "The Midnight Carnival. Come in. Whisper." I have put it on your map.']];
const FIRST_FAIR = [['oona', 'Lights! Hundreds of tiny lights! I am going to need a minute.'], ['tolliver', 'Smells of sugar and poor decisions. Lovely.'], ['mort', 'It is past midnight, and everyone is WHISPERING. I may cry.']];
BEFORE.blanc = async () => { lookAt(17, 4.2); await wait(.6); await say('blanc', 'At last. An audience. Sit.'); await say('wick', 'There are not any chairs.'); await say('blanc', 'Then stand, and ovate.'); await say('tolliver', 'Your Grace, with respect, you are a pudding.'); await say('blanc', 'I am THE pudding.'); lookAt(); };
AFTER.blanc = async () => { await say('blanc', '...They always leave after the main course, you know. Every time. Nobody stays for ME.'); await say('oona', 'I stayed. I have been clapping for ten minutes. My hands are tiny, so you may not have heard.'); await say('blanc', '...For me? ...Oh. Oh, I am going to wobble.'); for (let i = 0; i < 4; i++) { burst(new V3(13 + i * 2.6, 6.5, 4), pick(['#ffe08a', '#f7a8c9', '#9ff0c8']), 40, 5); Snd.fx('sock'); await wait(.35); } await say('marzi', 'A standing ovation! Darling, you are booked through spring! And as for you lot: the stage is open for an Encore, any time.'); S.hats.includes('crown') || S.hats.push('crown'); S.tickets += 20; toast('Side mission done: The Show Must Go On. Got the Pudding Crown and 20 tickets!'); };

/* ---- bonk-a-gloomlet ---- */
let whack = null;
function startWhack() {
  const [cx, cz, s] = L.A.whack; whack = { t: 0, n: 0, next: 0, holes: Array.from({ length: 9 }, (_, i) => ({ x: cx + (i % 3 - 1) * s, z: cz + (Math.floor(i / 3) - 1) * s, up: 0, life: 0, m: null })) }; place(cx, cz + s * 1.5, 3.14); toast('GO!'); Snd.fx('encounter');
}
function whackTick(dt) {
  const w = whack; w.t += dt; w.next -= dt; const pace = lerp(.75, .4, w.t / 30);
  if (w.next <= 0) { w.next = pace; const free = w.holes.filter(h => !h.m); if (free.length > 4) { const h = pick(free), r = Math.random(); h.kind = r < .12 ? 'gold' : r < .28 ? 'pickle' : 'gloom'; h.m = h.kind === 'pickle' ? MODELS.pickle() : MODELS.gloomlet(); if (h.kind === 'pickle') h.m.scale.setScalar(1.6); if (h.kind === 'gold') h.m.mat.color.set('#ffcf3f'); h.life = (h.kind === 'gold' ? 1.1 : 1.7) * (S.opts.time ? 1.4 : 1); h.up = 0; h.m.rotation.y = .8; L.group.add(h.m); } }
  for (const h of w.holes) if (h.m) { h.life -= dt; h.up = clamp(h.up + dt * (h.life > .2 ? 7 : -7), 0, 1); h.m.position.set(h.x, 1 - (1 - h.up) * 1.2, h.z); h.m.tick(pose(), dt, 'idle'); if (h.life <= 0) { L.group.remove(h.m); h.m = null; } }
  $('goal').textContent = `Bonks ${w.n} · ${Math.max(0, 30 - w.t).toFixed(1)} s`; if (w.t < 30) return;
  for (const h of w.holes) if (h.m) L.group.remove(h.m); const n = w.n; whack = null; run(async () => { S.whack = Math.max(S.whack || 0, n); if (n >= 12) S.fairWins.whack = 1; Snd.fx(n >= 12 ? 'level' : 'back'); await say('molly', n >= 24 ? `${n}! They are asking for your autograph!` : n >= 12 ? `${n}! Tidy bonking.` : `${n}. The gloomlets are being very nice about it.`); tix(Math.floor(Math.max(0, n) / 3)); save(); });
}
function whackBonk(x, z) { const h = whack.holes.filter(h => h.m && h.up > .3).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0]; if (!h || Math.hypot(h.x - x, h.z - z) > 1.15) return; const p = new V3(h.x, 1.7, h.z), v = { gold: 3, gloom: 1, pickle: -2 }[h.kind]; whack.n = Math.max(0, whack.n + v); popText(p, v > 0 ? '+' + v : 'Staff!', v > 1 ? 'great' : v > 0 ? 'good' : 'bad'); burst(p, v > 0 ? '#ffe08a' : '#7da94a', 14, 3); Snd.fx(v > 0 ? 'hit' : 'back'); Pad.rumble(.5, 90); L.group.remove(h.m); h.m = null; }

/* ---- encore: every boss again, one after another ---- */
const ENCORE = [['shears', 6, 2.6], ['goose', 3.6, 1.7], ['snuffer', 2.9, 1.9], ['fork', 2, 1.35], ['nimbus', 2, 1.3], ['blanc', 1.1, 1.05]];
async function encore() {
  const i = await choose({ title: 'The Encore', text: ['Six old rivals, one after another, all in top form.', 'You recover half your HP and some Glow between fights. Level 16 or so would be wise.', S.encore ? `Best so far: ${S.encore} of 6.` : 'Nobody has managed it yet.'], items: [{ label: 'Curtain up' }, { label: 'Stay in the wings' }] }); if (i) return; let won = 0;
  for (const [id, hx, ax] of ENCORE) { const r = await battle([id], { boss: true, hx, ax, once: true, encore: won + 1 }); if (r !== 'win') break; won++; for (const h of S.team) S.hp[h] = Math.min(stat(h, 'hp'), Math.max(0, S.hp[h]) + Math.round(stat(h, 'hp') / 2)); S.glow = Math.min(S.maxGlow, S.glow + 20); hud(); }
  const first = won === 6 && S.encore !== 6; S.encore = Math.max(S.encore || 0, won); healAll(); if (won === 6) { await say('marzi', first ? 'SIX! The crowd is on its feet! Quietly! They are waving their hats in total silence!' : 'Another perfect Encore! Same time tomorrow?'); if (first && !S.hats.includes('tower')) S.hats.push('tower'); } tix(won * 4 + (won === 6 ? 16 : 0)); save();
}

/* ---- save codes: carry a game between the library and claude.ai ---- */
const packSave = s => 'WICK1.' + btoa(unescape(encodeURIComponent(JSON.stringify(s))));
function readCode(t) { try { t = t.trim(); if (!t.startsWith('WICK1.')) return null; const d = JSON.parse(decodeURIComponent(escape(atob(t.slice(6))))); if (!d || d.v !== 1 || !Array.isArray(d.team) || d.team[0] !== 'wick' || !d.team.every(k => HERO[k]) || !(d.lvl >= 1 && d.lvl <= 99) || !AREAS[d.area]) return null; return revive(d); } catch (e) { return null; } }
function codePanel(load) { // resolves to a loaded save, or null
  return new Promise(done => {
    const box = $('code'), t = $('codeText'), msg = $('codeMsg'); box.hidden = false; $('codeTitle').textContent = load ? 'Load a save code' : 'Your save code'; t.value = load ? '' : packSave(S); t.readOnly = !load; msg.textContent = load ? 'Paste a code from another copy of the game.' : 'Copy this. On the title screen of the other copy, choose "Load game", then "Load a save code".'; $('codeGo').textContent = load ? 'Load it' : 'Copy';
    const end = v => { pop(h); box.hidden = true; t.blur(); done(v); }, h = a => { if (a === 'back') end(null); }; H.push(h); t.focus(); t.select();
    $('codeGo').onclick = async () => { if (load) { const s = readCode(t.value); if (s) end(s); else msg.textContent = 'That code does not look right. Make sure you copied all of it.'; } else { try { await navigator.clipboard.writeText(t.value); msg.textContent = 'Copied!'; } catch (e) { t.focus(); t.select(); msg.textContent = 'Select the text and copy it yourself.'; } } }; $('codeNo').onclick = () => end(null);
  });
}

/* ---- picture quality ---- */
const QUAL = [['High', 2, 2048, false], ['Medium', 1.25, 1024, false], ['Low', .8, 512, true]]; let qNow = -1, fpsAcc = 0, fpsN = 0, fpsSkip = 3;
function setQuality(n) { // 0 high, 1 medium, 2 low
  if (n === qNow) return; qNow = n; const [, , sh, flat] = QUAL[n]; resize(); sunL.shadow.mapSize.set(sh, sh); if (sunL.shadow.map) { sunL.shadow.map.dispose(); sunL.shadow.map = null; }
  if (claySimple.v !== flat) { claySimple.v = flat; const seen = new Set([worldMat]); for (const s of [FS, BV.scene]) s.traverse(o => o.material && o.material.isMeshStandardMaterial && seen.add(o.material)); for (const m of seen) m.needsUpdate = true; }
}
function wantQuality() { setQuality(S.opts.q ? S.opts.q - 1 : autoQ); }
let autoQ = matchMedia('(pointer: coarse)').matches ? 1 : 0;
function watchSpeed(ms) { // called once per real frame; steps the picture down if it cannot keep up
  if (fpsSkip > 0) { fpsSkip -= ms / 1000; return; } if (ms > 250) { fpsAcc = fpsN = 0; return; } fpsAcc += ms; if (++fpsN < 80) return; const avg = fpsAcc / fpsN; fpsAcc = fpsN = 0; if (S.opts.fps) $('fps').textContent = Math.round(1000 / avg) + ' fps, ' + QUAL[qNow][0].toLowerCase(); if (!S.opts.q && avg > 25 && autoQ < 2) { autoQ++; fpsSkip = 2; wantQuality(); }
}
