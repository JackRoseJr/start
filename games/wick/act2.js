/* Act Two: new places, people, foes, moves and story. */

/* ---- models ---- */
Object.assign(MODELS, {
  mort() { // The Snuffer, off duty: smaller, and in slippers
    const m = MODELS.snuffer(); for (const k in m.p) { const g = m.p[k]; g.home.multiplyScalar(.56); g.position.copy(g.home); g.scale.setScalar(.56); }
    feet(m, .15, .07, '#f7b7c4', .13); for (const [n, s] of [['footL', -1], ['footR', 1]]) m.p[n].add(new THREE.Mesh(new Kit().ball(.045, '#fff6e6', -.05, .12, .06, { s: [.6, 1.7, .6] }).ball(.045, '#fff6e6', .05, .12, .06, { s: [.6, 1.7, .6] }).bake(), m.mat));
    m.extra = null; return m;
  },
  pickaxel() {
    const m = new Model(); feet(m, .14, .07, '#d9718f', .1);
    const k = new Kit().ball(.3, '#f59db3', 0, 0, 0, { s: [1.15, .95, 1] }).ball(.2, '#fbd0d8', 0, -.06, .16, { s: [1.1, .8, .8] }).ball(.16, '#f59db3', 0, -.1, -.3, { s: [.5, .7, 1.6] });
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.add(G.cyl(0, .05, .28, 6), '#e0567d', s * .36, .16 - i * .13, -.02, { r: [0, 0, s * (-1.1 - i * .35)] });
    eyes(k, .16, .1, .25, .05).box(.16, .025, .03, INK, 0, -.05, .33); k.ball(.2, '#f2c14b', 0, .22, 0, { s: [1.1, .7, 1.1] }).ball(.055, '#fff6c8', 0, .3, .17);
    m.part('body', 0, .38, 0, k); m.part('handL', -.36, .3, .12, new Kit().ball(.07, '#f59db3', 0, 0, 0));
    m.part('handR', .38, .3, .14, new Kit().ball(.07, '#f59db3', 0, 0, 0).add(G.cyl(.026, .026, .8, 7), '#7a5138', 0, .2, 0).add(G.cyl(0, .06, .34, 6), '#b9c4d2', 0, .56, .17, { r: [Math.PI / 2, 0, 0] }).add(G.cyl(0, .06, .34, 6), '#b9c4d2', 0, .56, -.17, { r: [-Math.PI / 2, 0, 0] })); return m;
  },
  rubblette() {
    const m = new Model(); m.part('body', 0, .42, 0, eyes(new Kit().ball(.44, '#9b8f8a', 0, 0, 0, { low: 1, s: [1.1, .95, 1] }).ball(.2, '#867a78', -.32, .16, -.1, { low: 1 }).ball(.17, '#b0a49d', .3, -.18, .12, { low: 1 })
      .ball(.13, '#ef5f8a', -.13, .46, .06, { s: [1.3, .8, .6] }).ball(.13, '#ef5f8a', .13, .46, .06, { s: [1.3, .8, .6] }).ball(.06, '#ffd27a', 0, .46, .1), .15, .08, .4, .06).ball(.07, '#e0405f', 0, -.12, .43, { s: [1.3, .7, .5] }));
    m.part('handL', -.55, .22, .12, new Kit().ball(.12, '#867a78', 0, 0, 0, { low: 1 })); m.part('handR', .55, .22, .12, new Kit().ball(.12, '#867a78', 0, 0, 0, { low: 1 })); return m;
  },
  grumbulus() {
    const m = new Model(), k = new Kit(); for (const [x, y, z, r] of [[0, 0, 0, .34], [-.3, -.05, .02, .24], [.3, -.05, .02, .24], [-.13, .22, -.02, .24], [.17, .18, 0, .22]]) k.ball(r, '#c4cbe4', x, y, z);
    eyes(k, .13, .02, .31, .055).box(.17, .05, .06, '#6d7399', -.14, .14, .33, { r: [0, 0, -.35] }).box(.17, .05, .06, '#6d7399', .14, .14, .33, { r: [0, 0, .35] }).ball(.05, INK, 0, -.12, .32, { s: [1.6, .5, .5] });
    m.part('body', 0, .85, 0, k); for (const [n, x, d] of [['a', -.22, 0], ['b', .05, 1], ['c', .27, 2]]) m.part('drop' + n, x, .4, 0, new Kit().ball(.05, '#6fc7ee', 0, 0, 0, { s: [.8, 1.4, .8] }));
    m.extra = t => { m.p.body.position.y = .85 + Math.sin(t * 2.4) * .06; ['a', 'b', 'c'].forEach((n, i) => m.p['drop' + n].position.y = .55 - ((t * .9 + i * .33) % 1) * .5); }; return m;
  },
  kitehawk() {
    const m = new Model(), w = G.slab([[0, -.55], [.42, .12], [0, .5], [-.42, .12]], .05);
    m.part('body', 0, 1, 0, eyes(new Kit().add(w, '#ef6a5b', 0, 0, 0).box(.035, 1, .04, '#fff0d2', 0, -.02, .05).box(.8, .035, .04, '#fff0d2', 0, .12, .05).add(G.cyl(0, .08, .24, 8), '#f2b03d', 0, .02, .2, { r: [Math.PI / 2, 0, 0] }), .13, .18, .08, .06));
    for (let i = 0; i < 4; i++) m.part('t' + i, 0, .38 - i * .13, -.05 - i * .1, new Kit().add(G.cyl(0, .07, .13, 4), i % 2 ? '#2f9c95' : '#ffd27a', -.06, 0, 0, { r: [0, 0, -1.57] }).add(G.cyl(0, .07, .13, 4), i % 2 ? '#2f9c95' : '#ffd27a', .06, 0, 0, { r: [0, 0, 1.57] }));
    m.extra = t => { m.p.body.rotation.z = Math.sin(t * 3) * .16; m.p.body.position.y = 1 + Math.sin(t * 2.3) * .1; for (let i = 0; i < 4; i++) m.p['t' + i].position.x = Math.sin(t * 5 - i) * .09; }; return m;
  },
  pillowbrute() {
    const m = new Model(); feet(m, .22, .08, '#7e63b5', .14); const k = new Kit().ball(.5, '#fdf1da', 0, 0, 0, { s: [1.1, .85, .55] });
    for (const x of [-1, 1]) for (const y of [-1, 1]) k.ball(.13, '#fdf1da', x * .44, y * .33, 0).ball(.05, '#ef6a5b', x * .55, y * .42, 0);
    for (const x of [-.25, 0, .25]) k.box(.07, .8, .02, '#a9c8ea', x, 0, .26 - Math.abs(x) * .16); eyes(k, .15, .08, .29, .055).box(.2, .05, .06, '#5a4468', -.16, .2, .3, { r: [0, 0, -.4] }).box(.2, .05, .06, '#5a4468', .16, .2, .3, { r: [0, 0, .4] }).box(.2, .04, .04, INK, 0, -.1, .3);
    m.part('body', 0, .56, 0, k); for (const [n, s] of [['handL', -1], ['handR', 1]]) m.part(n, s * .68, .5, .1, new Kit().ball(.16, '#a9c8ea', 0, 0, 0)); return m;
  },
  alarmadillo() {
    const m = new Model(); feet(m, .18, .07, '#8a5b46', .11); const k = new Kit().ball(.38, '#c98b5e', 0, 0, -.06, { s: [1, .95, 1.15] });
    for (let i = 0; i < 4; i++) k.add(G.ring(.36 - Math.abs(i - 1.5) * .03, .04), '#a86a45', 0, .02, -.3 + i * .15);
    k.add(G.cyl(.27, .27, .1, 20), '#fff6e6', 0, .06, .36, { r: [Math.PI / 2, 0, 0] }).add(G.ring(.27, .045), '#e0484f', 0, .06, .4).box(.03, .17, .03, INK, 0, .12, .43).box(.12, .03, .03, INK, .05, .06, .43);
    eyes(k, .1, .0, .42, .032); for (const s of [-1, 1]) k.ball(.12, '#e2ac57', s * .2, .42, .15, { s: [1, .75, 1] }).add(G.cyl(.02, .02, .12, 5), '#8a5b46', s * .16, .33, .15);
    m.part('body', 0, .43, 0, k); m.part('handR', 0, .92, .15, new Kit().ball(.06, '#a86a45', 0, 0, 0)); m.extra = t => { m.p.body.rotation.z = (t % 2.4) < .5 ? Math.sin(t * 60) * .07 : 0; }; return m;
  },
  sheepless() {
    const m = new Model(); feet(m, .16, .08, '#3b3350', .09); const k = new Kit(); for (let i = 0; i < 12; i++) { const a = i * 2.4, y = 1 - i / 6; k.ball(.2, i % 2 ? '#fffaf0' : '#efe6f2', Math.cos(a) * .27, y * .2, Math.sin(a) * .3 - .05, { low: 1 }); } k.ball(.32, '#fffaf0', 0, 0, -.05);
    m.part('body', 0, .45, 0, k); const h = new Kit().ball(.19, '#3b3350', 0, 0, 0, { s: [.9, 1.1, 1] }); for (const s of [-1, 1]) h.ball(.07, '#ffffff', s * .08, .05, .16).ball(.028, INK, s * .08, .04, .225).ball(.055, '#b58bd0', s * .08, -.035, .165, { s: [1.1, .4, .5] }).ball(.08, '#3b3350', s * .2, .05, 0, { s: [1.5, .5, .7] });
    h.ball(.13, '#fffaf0', 0, .19, .02, { low: 1 }); m.part('head', 0, .56, .33, h); return m;
  },
  fork() { // Forkenstein, a cutlery golem
    const m = new Model(), S1 = '#b9c4d2', S2 = '#8894a8'; const spoon = (k, x, y, z, r, l) => k.add(G.cyl(.05, .07, l, 8), S1, x, y, z, { r }).ball(.2, S1, x + Math.sin(-r[2]) * l * .58, y + Math.cos(r[2]) * l * .58, z, { s: [.8, 1.15, .4], r });
    const k = new Kit().add(G.cyl(.62, .5, 1, 20), S2, 0, 0, 0).add(G.cyl(.68, .68, .1, 20), S1, 0, .5, 0).add(G.ring(.18, .05), S1, -.66, .15, 0, { r: [0, Math.PI / 2, 0] }).add(G.ring(.18, .05), S1, .66, .15, 0, { r: [0, Math.PI / 2, 0] });
    for (let i = 0; i < 5; i++) spoon(k, -.36 + i * .18, .72 + (i % 2) * .1, -.1, [0, 0, .45 - i * .22], .5); m.part('body', 0, .95, 0, k);
    const h = new Kit().ball(.4, '#8894a8', 0, -.04, 0, { s: [1, .8, .9] }).add(G.cyl(.3, .5, .42, 18), '#cf8a4e', 0, .3, -.02).add(G.cyl(.54, .54, .06, 18), '#e6ab72', 0, .1, -.02).add(G.cyl(.2, .3, .12, 18), '#cf8a4e', 0, .55, -.02);
    for (let i = 0; i < 9; i++) h.ball(.03, INK, Math.sin(i * .7 - 2.8) * .43, .26 + (i % 2) * .13, Math.cos(i * .7 - 2.8) * .4); for (const s of [-1, 1]) h.add(G.cyl(.03, .03, .55, 7), S1, s * .3, .78, -.02, { r: [0, 0, s * -.45] }).box(.2, .05, .05, S1, s * .43, 1.02, -.02, { r: [0, 0, s * -.45] }).box(.04, .2, .04, S1, s * .36, 1.13, -.02, { r: [0, 0, s * -.45] }).box(.04, .2, .04, S1, s * .54, 1.06, -.02, { r: [0, 0, s * -.45] });
    for (const s of [-1, 1]) h.ball(.1, '#ffd27a', s * .16, -.04, .33, { s: [1.1, .9, .5] }).ball(.04, INK, s * .15, -.05, .39); h.box(.3, .05, .05, INK, 0, -.24, .33); m.part('head', 0, 1.72, .05, h);
    for (const [n, s] of [['handL', -1], ['handR', 1]]) m.part(n, s * .95, .95, .2, new Kit().ball(.2, S2, 0, 0, 0).add(G.cyl(.05, .05, .7, 8), S1, 0, .4, 0).ball(.26, S1, 0, .85, 0, { s: [.85, 1.2, .4] })); feet(m, .32, .2, '#3a3350', .27); m.scale.setScalar(1.05); return m;
  },
  nimbus() { // Captain Nimbus, a storm cloud with a rank
    const m = new Model(), k = new Kit(); for (const [x, y, z, r] of [[0, 0, 0, .72], [-.68, -.1, .02, .5], [.68, -.1, .02, .5], [-.35, .42, -.1, .5], [.38, .38, -.1, .48], [0, -.25, .2, .5]]) k.ball(r, '#7f8bb8', x, y, z);
    eyes(k, .24, .1, .68, .1); for (const s of [-1, 1]) { k.box(.32, .08, .08, '#eef1fb', s * .25, .32, .7, { r: [0, 0, s * .3] }); for (let i = 0; i < 4; i++) k.ball(.15 - i * .025, '#eef1fb', s * (.1 + i * .16), -.13 - i * i * .012, .74 - i * .04, { low: 1 }); }
    k.add(G.cyl(.46, .4, .26, 18), '#2f3e78', 0, .98, 0).add(G.cyl(.5, .5, .06, 18), INK, 0, .85, .1).ball(.1, '#f2c14b', 0, 1, .42).add(G.cyl(.415, .415, .07, 18), '#f2c14b', 0, .9, 0); m.part('body', 0, 1.35, 0, k);
    const z = G.slab([[0, 0], [.2, .05], [.12, -.18], [.3, -.14], [0, -.62], [.07, -.3], [-.12, -.34]], .07); for (const [n, s] of [['handL', -1], ['handR', 1]]) m.part(n, s * .75, .72, .1, new Kit(), new Kit().add(z, '#ffe36b', 0, 0, 0));
    m.extra = t => { m.p.body.position.y = 1.35 + Math.sin(t * 1.8) * .09; }; return m;
  },
  yawn() { // The Big Yawn: ancient, round, and up past its bedtime
    const m = new Model(), k = new Kit().ball(1, '#8f7bd0', 0, 0, 0, { s: [1.15, .95, 1] }).ball(.78, '#cbbcf0', 0, -.16, .36, { s: [1.05, .85, .85] });
    k.ball(.34, '#3a1d4f', 0, -.2, .9, { s: [1, 1.05, .45] }).ball(.18, '#ef7f9b', 0, -.36, .97, { s: [1.1, .7, .5] }); for (const s of [-1, 1]) { k.ball(.17, '#fffaf0', s * .4, .32, .78).ball(.07, INK, s * .38, .28, .93).ball(.18, '#7a66bd', s * .4, .41, .79, { s: [1.05, .62, 1] }).ball(.1, '#6b58ac', s * .4, .17, .84, { s: [1.3, .35, .6] }).ball(.2, '#8f7bd0', s * .8, .72, -.1, { s: [.8, 1.1, .6] }); }
    k.add(G.cyl(.46, .64, .34, 18), '#2f9c95', .03, .98, 0, { r: [0, 0, -.12] }).add(G.cyl(.28, .47, .32, 18), '#ffd27a', .12, 1.26, 0, { r: [0, 0, -.32] }).add(G.cyl(.13, .3, .34, 18), '#2f9c95', .3, 1.5, 0, { r: [0, 0, -.8] }).add(G.cyl(.05, .15, .34, 18), '#ffd27a', .56, 1.55, 0, { r: [0, 0, -1.6] }).add(G.ring(.6, .09), '#ffd27a', 0, .8, 0, { r: [1.57, .1, 0] }).ball(.13, '#ef6a5b', .76, 1.44, 0); m.part('body', 0, 1, 0, k); feet(m, .5, .16, '#7a66bd', .3);
    for (const [n, s] of [['handL', -1], ['handR', 1]]) m.part(n, s * 1.2, .8, .35, new Kit().ball(.26, '#7a66bd', 0, 0, 0)); m.extra = t => { const s = Math.sin(t * 1.4) * .035; m.p.body.scale.set(1 + s, 1 - s, 1 + s); }; return m;
  },
  landlord() { const m = MODELS.snipjaw(true); m.scale.setScalar(1.8); m.p.body.add(new THREE.Mesh(new Kit().add(G.cyl(.035, .07, .34, 4), '#2f3e78', 0, -.02, .4, { r: [.2, 0, 0] }).box(.16, .08, .06, '#2f3e78', 0, .17, .37).add(G.ring(.1, .018), '#f0c264', -.14, .42, .22).add(G.ring(.1, .018), '#f0c264', .14, .42, .22).box(.12, .02, .02, '#f0c264', 0, .43, .24).box(.42, .3, .14, '#7a4a35', .55, -.2, -.2).box(.12, .06, .04, '#f0c264', .55, -.02, -.2).bake(), m.mat)); return m; },
  dummy() { const m = new Model(); m.part('body', 0, .62, 0, eyes(new Kit().add(G.cyl(.3, .26, .62, 14), '#d9b27a', 0, 0, 0).add(G.cyl(.31, .31, .06, 14), '#8e5f3f', 0, .12, 0).add(G.cyl(.06, .06, .6, 8), '#7a5138', 0, -.45, 0).add(G.cyl(.05, .05, 1.1, 8), '#7a5138', 0, .05, 0, { r: [0, 0, 1.57] }).add(G.cyl(.18, .18, .04, 16), '#fff6e6', 0, -.08, .27, { r: [1.57, 0, 0] }).add(G.cyl(.09, .09, .06, 16), '#ef6a5b', 0, -.08, .275, { r: [1.57, 0, 0] }), .1, .2, .28, .045).add(G.cyl(.05, .3, .22, 10), '#7e63b5', 0, .42, 0)); return m; },
  sock(c = '#ef6a5b') { const m = new Model(); m.part('body', 0, .34, 0, new Kit().add(G.cyl(.09, .09, .26, 12), c, 0, .06, 0).ball(.1, c, 0, -.08, .05, { s: [.95, .9, 1.7] }).add(G.cyl(.105, .105, .08, 12), '#fff6e6', 0, .19, 0).add(G.cyl(.093, .093, .04, 12), '#fff6e6', 0, .06, 0).ball(.055, '#fff6e6', 0, -.09, .2)); return m; },
  pebble() { const m = new Model(); m.part('body', 0, .17, 0, eyes(new Kit().ball(.2, '#7fa3b8', 0, 0, 0, { low: 1, s: [1.15, .9, 1] }).ball(.05, INK, 0, -.05, .2, { s: [1, 1.3, .5] }), .07, .05, .19, .03)); m.extra = t => { const s = Math.sin(t * 8) * .06; m.p.body.scale.set(1 - s, 1 + s, 1 - s); }; return m; },
  board() { const m = new Model(); m.part('body', 0, .8, 0, new Kit().box(1.2, .8, .1, '#c08a55', 0, .15, 0).box(1.3, .1, .16, '#8e5f3f', 0, .58, 0).box(.08, 1.1, .08, '#7a5138', -.5, -.25, 0).box(.08, 1.1, .08, '#7a5138', .5, -.25, 0).box(.36, .44, .03, '#fff6e6', -.3, .16, .06, { r: [0, 0, .06] }).box(.32, .36, .03, '#ffe3a6', .12, .22, .06, { r: [0, 0, -.08] }).box(.26, .26, .03, '#fff6e6', .4, .04, .06)); return m; },
  rod() { const m = new Model(); m.part('body', 0, 0, 0, new Kit().add(G.cyl(.02, .035, 1.5, 7), '#7a5138', 0, .65, .3, { r: [.75, 0, 0] }).add(G.cyl(.17, .14, .3, 12), '#6f93ad', .35, .15, 0).add(G.cyl(.18, .18, .04, 12), '#a9c6d6', .35, .3, 0)); return m; }
});
PROPS.puff = (k, x, y, z, s, c = '#ffffff') => { for (const [a, b, d, r] of [[0, .2, 0, .34], [.32, .13, .05, .24], [-.3, .13, 0, .25], [.05, .42, -.03, .22]]) k.ball(r * s, c, x + a * s, y + b * s, z + d * s, { low: 1 }); };
PROPS.spoon = (k, x, y, z, s, a) => k.add(G.cyl(.07 * s, .1 * s, 2.2 * s, 8), '#b9c4d2', x, y + 1.1 * s, z, { r: [0, 0, a] }).ball(.42 * s, '#c9d3df', x - Math.sin(a) * 1.35 * s, y + (1.1 + Math.cos(a) * 1.35) * s, z, { s: [.8, 1.2, .35], r: [0, .6, a] });

/* ---- places ---- */
Object.assign(TILE, { q: ['#e0ab7c', '#d8a173', '#9c6450'], w: ['#fff1f0', '#f7e3ea', '#c9b3dc'], d: ['#b8a4e6', '#ad98de', '#6d57a8'], b: ['#f6c3cf', '#efb6c5', '#a86f9c'] });
Object.assign(SKIES, { quarry: ['#ffcf9a', '#a6607a', '#e0ab7c', '#8a4f63'], heights: ['#ffe0dc', '#7f9fe0', '#f7e3ea', '#a9b8ea'], nap: ['#f0a8c8', '#3a2a72', '#b8a4e6', '#523f94'] });
Object.assign(AREAS, {
  quarry: {
    name: 'Spoonfall Quarry', music: 'quarry', W: 42, H: 22, sea: ['#6fb0a8', '#34546e'], sun: .9, weather: 'dust',
    land: [[1, 11, 9, 14, 2, 'q'], [6, 6, 12, 10, 3, 'q'], [7, 3, 12, 5, 5, 'q'], [10, 11, 16, 14, 2, 'q'], [25, 8, 36, 16, 2, 'q'], [27, 4, 35, 7, 4, 'q'], [28, 1, 34, 3, 5, 'q'], [38, 9, 40, 12, 4, 'q'], [12, 17, 15, 19, 1, 's'], [26, 18, 29, 20, 1, 's']],
    houses: [], lamps: [{ id: 'q1', x: 4.4, z: 11.5, lit: true }, { id: 'q2', x: 26.5, z: 15.4 }],
    chests: [{ id: 'q1c', x: 8.4, z: 3.8, get: ['charm:tin', 1] }, { id: 'q2c', x: 39.6, z: 10.4, get: ['bighoney', 2] }, { id: 'q3c', x: 33.6, z: 1.8, get: ['charm:thimble', 1] }, { id: 'q4c', x: 28.4, z: 19.4, get: ['coins', 120] }],
    npcs: [{ id: 'grit', x: 7.4, z: 13.2, model: { c: '#f2c14b', hat: 'cap', h: .55, w: .34 }, face: .6 }, { id: 'zap', x: 14.6, z: 11.8, model: { c: '#58c08c', hat: 'cap', h: .5, w: .24 }, face: .8 }, { id: 'belle', x: 35, z: 14.8, model: { c: '#c98bd8', hat: 'bun', h: .55 }, face: .8 }],
    foes: [{ x: 10, z: 8.4, t: ['pickaxel', 'pickaxel'] }, { x: 28.5, z: 11, t: ['rubblette', 'pickaxel'] }, { x: 33.6, z: 12.6, t: ['pickaxel', 'rubblette', 'pickaxel'] }],
    boss: { id: 'fork', x: 31, z: 2.6, r: 2.3 }, crates: [[2.6, 14.4], [12.4, 6.6], [29.6, 15.4], [35.4, 9], [27.6, 5]],
    belts: [[10, 12, 16, 13, 1.7, 0], [30, 9, 30, 15, 0, 1.5]], pads: [[36.3, 10.6, 10.4]],
    rafts: [[18.5, 12.8], [21, 12.8], [23.5, 12.8]].map(([x, z]) => ({ w: 2.35, d: 2, crumb: 1, at: () => [x, 1, z] })),
    socks: [[11.5, 3.6], [13.6, 18.4], [39, 9.6]], spots: [{ id: 'sign_q', x: 2.7, z: 11.6, label: 'Read', sign: 1 }, { id: 'peb1', x: 6.6, z: 6.8, label: 'Listen', model: 'pebble' }, { id: 'peb2', x: 34.8, z: 5.4, label: 'Listen', model: 'pebble' }, { id: 'peb3', x: 27, z: 18.8, label: 'Listen', model: 'pebble' }],
    glims: [[4, 13], [8.6, 12], [12, 11.5], [15.6, 14.2], [11, 9], [8, 8], [9.5, 5], [12, 4], [7.4, 5.4], [3, 12.6]], enter: [2.9, 12.8, 1.57], exits: [{ r: [-1, 10, 1.7, 16] }]
  },
  heights: {
    name: 'Cloudberry Heights', music: 'heights', W: 34, H: 34, sea: ['#fbe4ec', '#86a8e4'], sun: .86, weather: 'petal', sky: 1,
    land: [[14, 28, 19, 32, 2, 'w'], [15, 23, 18, 25, 4, 'g'], [6, 20, 11, 26, 4, 'g'], [6, 12, 11, 17, 9, 'g'], [13, 12, 22, 17, 9, 'w'], [14, 4, 22, 10, 11, 'w'], [24, 13, 30, 19, 9, 'g'], [25, 8, 29, 11, 11, 'g'], [24, 22, 29, 26, 6, 'w'], [20, 24, 22, 26, 5, 'w']],
    houses: [], lamps: [{ id: 'h1', x: 15, z: 31.4, lit: true }, { id: 'h2', x: 21.4, z: 16.4 }],
    chests: [{ id: 'h1c', x: 6.8, z: 25.2, get: ['charm:raincoat', 1] }, { id: 'h2c', x: 28.4, z: 8.8, get: ['charm:jar', 1] }, { id: 'h3c', x: 28.6, z: 25.4, get: ['coins', 150] }, { id: 'h4c', x: 6.8, z: 13, get: ['kindling', 2] }],
    npcs: [{ id: 'norbert', x: 27.4, z: 14.6, model: { c: '#e9e2ee', lid: '#86a8e4', hat: 'sprout', h: .6 }, face: .6 }, { id: 'zoom', x: 18.4, z: 30.2, model: { c: '#f2a65a', hat: 'cap', h: .5, w: .24 }, face: .8 }],
    foes: [{ x: 8.6, z: 23, t: ['grumbulus', 'kitehawk'] }, { x: 16, z: 14.6, t: ['kitehawk', 'grumbulus', 'kitehawk'] }, { x: 26.6, z: 17.6, t: ['grumbulus', 'grumbulus'] }],
    boss: { id: 'nimbus', x: 18, z: 6.4, r: 2.4 }, crates: [[18.4, 28.6], [10.6, 20.6], [22.4, 12.6], [29.6, 18.6]],
    pads: [[16.5, 28.7, 10.8]], drafts: [[8.5, 18.9, 1.25, 5.7]], belts: [],
    rafts: [[13.5, 2, 23.8, 1.8], [22.9, 2.6, 23.6, 0]].filter(a => a[3]).map(([x, y, z, w]) => ({ w, d: w, cloud: 1, at: t => [x, y + Math.sin(t * 1.3) * .12, z] })),
    socks: [[10.4, 25.4], [29.4, 13.6], [21.4, 25]], spots: [{ id: 'sign_h', x: 17.6, z: 31.4, label: 'Read', sign: 1 }, { id: 'rod2', x: 28.6, z: 22.6, label: 'Fish', model: 'rod' }],
    glims: [[15.4, 29.6], [18.4, 31.6], [16.5, 24.4], [17.8, 23.6], [13.5, 23.8], [10.5, 24], [7.2, 22], [8.5, 25.4], [9.6, 21], [7, 24]], enter: [16.5, 31, 3.14], exits: [{ r: [12, 32.4, 21, 35] }]
  },
  nap: {
    name: 'The Big Nap', music: 'nap', W: 38, H: 28, sea: ['#c4a5f2', '#37276b'], sun: .84, weather: 'zed', dream: 1,
    land: [[17, 22, 23, 26, 2, 'd'], [6, 14, 15, 24, 2, 'b'], [16, 23, 16, 24, 2, 'd'], [17, 16, 23, 20, 4, 'b'], [26, 15, 34, 22, 4, 'd'], [30, 10, 34, 13, 6, 'b'], [16, 9, 24, 14, 10, 'd'], [15, 1, 25, 5, 10, 'b'], [27, 24, 29, 26, 2, 'b']],
    houses: [], lamps: [{ id: 'n1', x: 18.2, z: 25.4, lit: true }, { id: 'n2', x: 23.4, z: 13.4 }],
    chests: [{ id: 'n1c', x: 33.6, z: 10.8, get: ['charm:wish', 1] }, { id: 'n2c', x: 28.4, z: 25.4, get: ['bighoney', 3] }, { id: 'n3c', x: 6.8, z: 23.4, get: ['salts', 3] }, { id: 'n4c', x: 17, z: 9.8, get: ['coins', 200] }],
    npcs: [{ id: 'nana', x: 14.4, z: 21.6, model: { c: '#f6c3cf', lid: '#fffaf0', hat: 'bun', h: .55, w: .32 }, face: .8 }],
    foes: [{ x: 20.6, z: 18.8, t: ['sheepless', 'pillowbrute'] }, { x: 29.6, z: 19, t: ['alarmadillo', 'sheepless', 'alarmadillo'] }, { x: 32, z: 12, t: ['pillowbrute', 'alarmadillo'] }, { x: 19, z: 12, t: ['alarmadillo', 'pillowbrute', 'sheepless'] }],
    boss: { id: 'yawn', x: 20, z: 2.8, r: 2.3 }, crates: [[22.4, 22.6], [27, 21.4], [33.6, 15.6], [23.6, 9.6]], pads: [[20.5, 16.7, 13]], belts: [],
    rafts: [{ w: 2, d: 1.9, crumb: 1, at: () => [20, 5, 7.5] }, { w: 1.6, d: 1.6, at: t => [28, 1.55 + Math.sin(t) * .4, 23.4] }],
    socks: [[33.4, 21.4], [7, 14.8], [24.4, 1.8]], spots: [{ id: 'sign_n', x: 22.4, z: 25.4, label: 'Read', sign: 1 }],
    pen: [8.4, 17, 1.7], sheep: [[13, 16], [11.5, 22], [14, 19], [8, 22.5], [11, 18.5]], enter: [20.5, 25, 3.14], exits: [{ r: [15, 26.4, 26, 29] }]
  }
});
/* Extras for the places from Act One */
Object.assign(AREAS.town, {
  socks: [[3.6, 4.4], [21.6, 6.4], [21.4, 17.6]], crates: [[3.6, 9.4], [21.6, 12.6], [12.6, 16.4]],
  spots: [{ id: 'rod', x: 11.4, z: 21.3, label: 'Fish', model: 'rod' }, { id: 'board', x: 20.6, z: 8.8, label: 'Bounties', model: 'board' }, { id: 'dummy', x: 4.6, z: 9, label: 'Practise', model: 'dummy' }, { id: 'sign_t', x: 24.4, z: 9.3, label: 'Read' }]
});
AREAS.town.npcs.push({ id: 'mort', x: 15.8, z: 15.4, hero: 'mort', gone: 'mort', when: s => s.flags.won, face: .5 }, { id: 'penny', x: 16.4, z: 9.2, model: { c: '#6fa8dc', hat: 'cap', h: .45 }, face: .6 }, { id: 'argyle', x: 9.4, z: 9.4, model: { c: '#c98bd8', lid: '#ffe3a6', hat: 'scarf', h: .6, w: .25 }, face: .7 }, { id: 'pinch', x: 20.4, z: 10.9, model2: 'landlord', sc: .62, when: s => s.flags.fin && !s.flags.landlord, face: .5 });
Object.assign(AREAS.marsh, { weather: 'rain', socks: [[12.4, 9.4], [32.6, 15.4], [41.4, 6.4]], crates: [[8.4, 12.6], [16.6, 14.6], [36, 15.4]], spots: [{ id: 'sign_m', x: 3.2, z: 13.4, label: 'Read' }] });
Object.assign(AREAS.isle, { socks: [[23.6, 6.8], [4.6, 13], [28.2, 14.4]], crates: [[20.6, 20], [18, 8], [7, 12.6]], spots: [{ id: 'sign_i', x: 12.6, z: 21.4, label: 'Read', sign: 1 }], glims: [[14.5, 18.6], [19, 19.5], [22.8, 18.5], [23.5, 13.5], [18.6, 11.4], [16.6, 8.4], [13.4, 10.5], [10, 14.6], [7.5, 16.5], [8.5, 11], [12.5, 6.6], [5, 18.6]] });
Object.assign(AREAS.light, { socks: [[2.6, 14.6], [19.6, 21.4], [10.6, 2.6]], crates: [[13.4, 19.4], [19.4, 11], [4, 20]], spots: [{ id: 'sign_l', x: 8.6, z: 21.6, label: 'Read', sign: 1 }] });

const DRESS = {
  quarry(k, solid, top) { for (const [x, z, s, a] of [[7, 14.6, .8, .2], [13.6, 3, 1, -.2], [25.4, 8.6, 1.3, .25], [36.4, 16.4, 1.1, -.25], [40, 9.4, .7, .15]]) if (top(x, z)) { PROPS.spoon(k, x, top(x, z), z, s, a); solid(x, z, .2); } for (const [x, z, s] of [[22, 6, 2.4], [20, 17.4, 2], [6, 18, 1.8], [38.6, 17, 1.6], [16, 7, 1.7]]) PROPS.rock(k, x, -.05, z, s, '#b98068'); PROPS.spoon(k, 18, -.3, 5, 1.7, .5); },
  heights(k, solid, top, R) { for (const [x, z, s] of [[2, 28, 2], [25, 30, 2.4], [12, 9, 1.8], [31, 5, 2.2], [3, 8, 2], [21, 20.6, 1.5], [32, 24, 1.8], [10.6, 30, 1.5]]) PROPS.puff(k, x, .1, z, s); for (const [x, z, s] of [[6.6, 20.8, 1.1], [11.4, 12.6, 1], [29.4, 16, 1.2], [15.3, 23.3, .8], [25.5, 11.4, 1]]) { PROPS.tree(k, x, top(x, z), z, s, ['#f59db3', '#ffd0da', '#df7f9c']); solid(x, z, .25); } for (const [x, z] of [[14.6, 4.6], [21.4, 4.6], [21.6, 9.6], [14.5, 9.6]]) PROPS.puff(k, x, top(x, z), z, .8); },
  nap(k, solid, top) { const pil = (x, y, z, s, c) => k.ball(.6 * s, c, x, y + .18 * s, z, { s: [1.3, .42, .9] }); for (const [x, z, s, c] of [[12, 10, 2.6, '#f6c3cf'], [30, 6, 2.4, '#fff1c9'], [3, 20, 2.2, '#a9c8ea'], [36, 25, 2.2, '#f6c3cf'], [12, 26.6, 1.8, '#fff1c9']]) pil(x, 0, z, s, c); for (const [x, z] of [[17.6, 16.6], [23.4, 20.4], [34.4, 22], [16.7, 13.5], [15.6, 1.6]]) { pil(x, top(x, z), z, .8, '#fff1c9'); solid(x, z, .4); }
    const [px, pz, r] = AREAS.nap.pen; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; if (Math.abs(a - .9) < .75) continue; k.box(.09, .55, .09, '#fffaf0', px + Math.cos(a) * r, 1.27, pz + Math.sin(a) * r).box(.75, .07, .05, '#fffaf0', px + Math.cos(a) * r, 1.36, pz + Math.sin(a) * r, { r: [0, -a + Math.PI / 2, 0] }); } }
};

/* ---- moves, items, charms and foes ---- */
Object.assign(HERO, { mort: { name: 'Mortimer', hp: 48, atk: 13, def: 6, mag: 14, spd: 6, up: [8, 2.1, 1.2, 2.3] } });
EL.dark = 'Dusk';
ARTS.push(
  { id: 'toast', who: 'wick', name: 'Warm Toast', cost: 5, lvl: 5, el: 'light', kind: 'ring', at: 'foe', pow: 1.5, st: 'toasty', tip: 'One hot hit that leaves a foe Toasty, losing HP each turn.' },
  { id: 'beam', who: 'wick', name: 'Lighthouse Mode', cost: 10, lvl: 7, el: 'light', kind: 'rings', at: 'foes', pow: .6, tip: 'Three sweeps of the beam across every foe.' },
  { id: 'dust', who: 'oona', name: 'Moondust', cost: 5, lvl: 6, kind: 'ring', at: 'foes', st: 'sleepy', tip: 'Makes ordinary foes Sleepy, so they may miss turns.' },
  { id: 'tea', who: 'oona', name: 'Tea Party', cost: 12, lvl: 8, kind: 'mash', at: 'party', tip: 'Mash to pour. Heals the whole party.' },
  { id: 'stand', who: 'tolliver', name: 'Stand Behind Me', cost: 3, lvl: 5, kind: 'none', at: 'party', tip: 'Tolliver braces and draws every single attack for 2 turns.' },
  { id: 'flop', who: 'tolliver', name: 'Belly Flop', cost: 10, lvl: 7, el: 'iron', kind: 'needle', at: 'foes', pow: 1.5, st: 'soggy', tip: 'Splashes every foe and leaves them Soggy: half defence.' },
  { id: 'shush', who: 'mort', name: 'Shush', cost: 4, lvl: 1, el: 'dark', kind: 'ring', at: 'foe', pow: 1.7, tip: 'A very firm finger to the lips.' },
  { id: 'lights', who: 'mort', name: 'Lights Out', cost: 8, lvl: 1, el: 'dark', kind: 'rings', at: 'foes', pow: .5, tip: 'Three rounds of dusk over every foe.' },
  { id: 'cocoa', who: 'mort', name: 'Nightcap', cost: 0, lvl: 1, kind: 'mash', at: 'party', once: 1, tip: 'Mash to stir the cocoa. Restores Glow. Once per battle.' },
  { id: 'bed', who: 'mort', name: 'Bedtime', cost: 12, lvl: 9, el: 'dark', kind: 'needle', at: 'foe', pow: 2.9, tip: 'It is past yours. Enormous damage to one foe.' });
const TEAM = [{ name: 'Conga Line of Doom', tip: 'Everyone dances through every foe. Three rings.', id: 'conga' }, { name: 'Group Hug', tip: 'Heals and revives everyone, and clears ailments. Mash!', id: 'hug' }, { name: 'Big Lamp Energy', tip: 'All the light at once, in one foe\'s face. Stop the needle.', id: 'lamp' }];
Object.assign(ITEMS, {
  bighoney: { name: 'Big Honey', at: 'ally', tip: 'Restores 120 HP. Comes with a small spoon and a warning.' }, salts: { name: 'Smelling Salts', at: 'ally', tip: 'Clears every ailment. Smells like regret.' },
  stew: { name: 'Harbour Stew', at: 'party', tip: 'Restores 60 HP to everyone.' }, mtoast: { name: 'Moon Toast', at: 'party', tip: 'Restores 35 Glow.' }, jam: { name: 'Thunder Jam', at: 'party', tip: 'Everyone gets Pepped for 3 turns.' },
  pudding: { name: 'Nap Pudding', at: 'ally', tip: 'Fully heals one friend and clears ailments.' }, pie: { name: 'Rock Pie', at: 'foe', tip: 'A pie, technically. Throw it for heavy damage.' }, tea: { name: 'Strong Tea', at: 'party', tip: 'Clears ailments and makes everyone Cosy.' }
});
const PANTRY = { goo: 'Goo', twine: 'Twine', shell: 'Shell', fluff: 'Fluff', spark: 'Spark' };
const RECIPES = [['stew', { goo: 2, shell: 1 }], ['mtoast', { fluff: 1, twine: 2 }], ['jam', { spark: 1, goo: 2 }], ['pudding', { fluff: 2, goo: 1 }], ['pie', { shell: 3 }], ['tea', { twine: 1, spark: 1 }]];
const CHARMS = {
  tin: { name: 'Tin Cap', def: 5, tip: '+5 defence' }, spring: { name: 'Pocket Spring', spd: 4, atk: 2, tip: '+4 speed, +2 attack' }, stub: { name: 'Candle Stub', mag: 6, tip: '+6 Arts' }, woolly: { name: 'Woolly Sock', hp: 25, tip: '+25 HP' },
  thimble: { name: 'Brave Thimble', fx: 'counter', tip: 'Counterattacks hit three times as hard' }, teabag: { name: 'Bottomless Teabag', fx: 'regen', tip: 'Recover 6% HP every turn' }, plugs: { name: 'Ear Plugs', fx: 'awake', tip: 'Cannot be made Sleepy' }, raincoat: { name: 'Tiny Raincoat', fx: 'dry', tip: 'Cannot be made Soggy or Snuffed' },
  piggy: { name: 'Piggy Bank', fx: 'coins', tip: 'Half as many coins again after battle' }, wish: { name: 'Wishbone', fx: 'luck', tip: 'Survive one knockout per battle with 1 HP' }, jar: { name: 'Glow Jar', fx: 'thrift', tip: 'Arts cost 2 less Glow' }, duck: { name: 'Rubber Duck', hp: 15, atk: 4, def: 4, mag: 4, spd: 2, tip: 'Better at everything. Squeaks.' }
};
const DROP = { gloomlet: 'goo', pailer: 'goo', umbrel: 'twine', moppet: 'twine', kitehawk: 'twine', snipjaw: 'shell', pickaxel: 'shell', rubblette: 'shell', grumbulus: 'fluff', pillowbrute: 'fluff', sheepless: 'fluff', alarmadillo: 'spark' };
FOE.snuffer.cry = 'That is IT. No dessert.';
Object.assign(FOE, {
  pickaxel: { name: 'Pickaxel', hp: 82, atk: 25, def: 8, spd: 7, xp: 32, coin: 18, weak: 'wind', hi: ['Mine! Mine! It is a mine!', 'I dig you. Personally.'], talk: ['I can regrow a leg. I keep the old ones.', 'My helmet blows off in a breeze. Very embarrassing.'], moves: [{ n: 'Pick a Fight', p: 1 }, { n: 'Gravel Flick', p: .7, all: 1, shot: '#c99a78' }] },
  rubblette: { name: 'Rubblette', hp: 118, atk: 27, def: 14, spd: 2, xp: 38, coin: 22, weak: 'iron', hi: ['I woke up like this. In a landslide.', 'You may look, but bring a crane.'], talk: ['I had a sister. She is a patio now.', 'I am NOT scared of hammers. Who said hammers?'], moves: [{ n: 'Lean On', p: 1.1 }, { n: 'Rockslide', p: .75, all: 1, stall: .3, shot: '#9b8f8a' }] },
  grumbulus: { name: 'Grumbulus', hp: 92, atk: 28, def: 6, spd: 8, xp: 40, coin: 20, weak: 'wind', hi: ['I am not crying. It is my JOB.', 'Hmph. Picnickers.'], talk: ['Everyone says every cloud has a silver lining. I checked.', 'I get blown off course by the slightest criticism.'], moves: [{ n: 'Cold Shoulder', p: 1 }, { n: 'Mope', p: .7, all: 1, st: 'soggy' }] },
  kitehawk: { name: 'Kitehawk', hp: 74, atk: 30, def: 5, spd: 14, xp: 38, coin: 24, weak: 'iron', hi: ['No strings attached!', 'I was let go. Literally.'], talk: ['Do not tie anything heavy to me. Please. I mean it.', 'I miss Kevin. He held my string.'], moves: [{ n: 'Dive', p: 1 }, { n: 'Loop the Loop', p: .55, twice: 1 }] },
  pillowbrute: { name: 'Pillowbrute', hp: 150, atk: 32, def: 10, spd: 4, xp: 52, coin: 26, weak: 'light', hi: ['Fluff off.', 'I am the cool side.'], talk: ['Somebody drooled on me in 1987.', 'Keep that open flame away from my filling, thanks.'], moves: [{ n: 'Pillow Fight', p: 1.05, stall: .3 }, { n: 'Smothering Hug', p: .8, st: 'sleepy' }] },
  alarmadillo: { name: 'Alarmadillo', hp: 112, atk: 34, def: 13, spd: 9, xp: 50, coin: 30, weak: 'dark', hi: ['BRRRING! Sorry. Reflex.', 'Five more minutes? NO.'], talk: ['The dark hides my face. Then I do not know what time I am.', 'I peaked at six this morning.'], moves: [{ n: 'Wake-Up Call', p: 1, sfx: 'ring' }, { n: 'Snooze', p: 1.15, stall: .55 }, { n: 'BRRRRING', p: .65, all: 1, sfx: 'ring' }] },
  sheepless: { name: 'Sheepless', hp: 108, atk: 31, def: 7, spd: 6, xp: 46, coin: 24, weak: 'dark', hi: ['I have been up since lamb.', 'You count me. I dare you.'], talk: ['I count people. It does not help.', 'If only somebody would turn the lights off.'], moves: [{ n: 'Woolly Charge', p: 1 }, { n: 'Counting Song', p: .6, all: 1, st: 'sleepy' }] },
  fork: { name: 'Forkenstein', hp: 760, atk: 30, def: 9, spd: 5, xp: 190, coin: 150, weak: 'wind', big: 1, hi: ['GRRR. TABLE FOR ONE.'], talk: ['ME BUILT FROM LOST CUTLERY. ONE STRONG BREEZE AND ME A PICNIC.'], cry: 'NOW ME USE THE GOOD KNIVES.', moves: [{ n: 'Stir', p: 1 }, { n: 'Spoonful', p: .75, all: 1, shot: '#c9d3df' }, { n: 'Second Helping', p: .6, twice: 1 }], rage: [{ n: 'Fork Lift', p: 1.25, stall: .45 }, { n: 'Drawer of Doom', p: .85, all: 1, shot: '#c9d3df' }, { n: 'Three Courses', p: .6, twice: 1, st: 'toasty' }] },
  nimbus: { name: 'Captain Nimbus', hp: 820, atk: 32, def: 8, spd: 12, xp: 210, coin: 170, weak: 'iron', big: 1, hi: ['Halt! This is a no-fun zone!'], talk: ['Forty years I have guarded this pillow. Heavy objects make me rain.'], cry: 'Severe weather WARNING!', moves: [{ n: 'Static', p: 1 }, { n: 'Downpour', p: .7, all: 1, st: 'soggy' }, { n: 'Warm Front', p: .9, st: 'toasty' }], rage: [{ n: 'Bolt', p: 1.2, stall: .4, shot: '#ffe36b' }, { n: 'Thunder Clap', p: .85, all: 1, stall: .3, shot: '#ffe36b' }, { n: 'Gust and a Half', p: .6, twice: 1 }] },
  yawn: { name: 'The Big Yawn', hp: 1650, atk: 35, def: 10, spd: 7, xp: 0, coin: 0, weak: 'light', big: 1, hi: ['mmmMMMWHO turned that LIGHT on...'], talk: ['...I was having the nicest dream... there was a soup...', '...it is just very dark in here... not that I mind...'], moves: [{ n: 'Stretch', p: 1 }, { n: 'Contagious Yawn', p: .6, all: 1, st: 'sleepy' }, { n: 'Roll Over', p: .75, all: 1, stall: .3 }],
    phases: [[.68, 'I am NOT tired. YOU are tired.', [{ n: 'Tantrum', p: .6, twice: 1 }, { n: 'Blanket Hog', p: .8, all: 1, st: 'soggy' }, { n: 'Sleep Kick', p: 1.2, stall: .5 }]], [.34, 'I do not WANT to go back to sleep! It is DARK in there!', [{ n: 'Nightmare', p: .8, all: 1, stall: .4, shot: '#523f94' }, { n: 'Five More Minutes', p: 1.25, stall: .6 }, { n: 'Midnight Snack', p: .65, twice: 1, dim: 1 }]]] },
  landlord: { name: 'Lord Pinchworth', hp: 2300, atk: 42, def: 14, spd: 11, xp: 600, coin: 800, weak: 'dark', big: 1, hi: ['Rent is due. It is ALWAYS due.'], talk: ['I charge my mother rent. She charges me rent. It is a warm relationship.', 'I dislike the dark. You cannot see the damage deposits.'], moves: [{ n: 'Late Fee', p: 1 }, { n: 'Hidden Charges', p: .75, all: 1, stall: .35, shot: '#f0c264' }, { n: 'Pinch and Zoom', p: .55, twice: 1 }],
    phases: [[.5, 'I am raising your rent. Mid-fight.', [{ n: 'Eviction Notice', p: 1.3, stall: .6 }, { n: 'No Pets', p: .8, all: 1, st: 'soggy' }, { n: 'Utilities Not Included', p: .9, all: 1, dim: 1 }, { n: 'Double Billing', p: .65, twice: 1, st: 'toasty' }]]] },
  practice: { name: 'Practice Dummy', model: 'dummy', hp: 9999, atk: 1, def: 0, spd: 1, xp: 0, coin: 0, weak: 'iron', big: 0, hi: ['(It is stuffed with old newspapers and optimism.)'], talk: ['...'], moves: [{ n: 'Exist Menacingly', p: 0 }] }
});

/* ---- people and what they say ---- */
Object.assign(WHO, { mort: ['Mortimer'], fork: ['Forkenstein'], nimbus: ['Captain Nimbus'], yawn: ['The Big Yawn'], landlord: ['Lord Pinchworth'], grit: ['Foreman Grit'], penny: ['Penny Post'], norbert: ['Norbert'], nana: ['Nana Nod'], argyle: ['Mr. Argyle'], zap: ['Zap'], zoom: ['Zoom'], belle: ['Belle'], pebble: ['Singing Pebble'], sheep: ['Sheep'] });
const FACES2 = { mort: [() => MODELS.mort(), .98, 2.7, '#c9c2e6'], fork: [() => MODELS.fork(), 1.7, 4, '#e6cfa9'], nimbus: [() => MODELS.nimbus(), 1.5, 5.4, '#cfe0f5'], yawn: [() => MODELS.yawn(), 1.15, 6.4, '#e6d9fa'], landlord: [() => MODELS.landlord(), .95, 5.2, '#cfe3c4'], pebble: [() => MODELS.pebble(), .2, 1.7, '#dfe9ee'], sheep: [() => MODELS.sheepless(), .55, 2.8, '#d9cdf2'] };
const SIGNS = {
  sign_t: ['EAST ROAD. Adventure: this way. Refunds: no way.'], sign_m: ['SALTREED MARSH. Mind the gloomlets. The gloomlets do not mind you.', '(Underneath, in crayon:) gerald was here'], sign_i: ['GULLSNEEZE ISLE. Winner, "Most Sand", nine years running.', 'Please do not feed the Baron. He has a chef.'], sign_l: ['LIGHTHOUSE. Visiting hours: when it is light. It is not light.'],
  sign_q: ['SPOONFALL QUARRY. Days since last spoonfall: 0', 'Hard hats are provided. They are made of tin. So are you. It works out.'], sign_h: ['CLOUDBERRY HEIGHTS. Watch your step. Then watch it again on the way down.'], sign_n: ['THE BIG NAP. You are asleep.', 'Well, you are standing inside somebody who is asleep. It counts.']
};
const MAIL = { clam: ['A letter! It is from my trousers. They say they are having a lovely time.'], grit: ['Post! "Dear Foreman, please stop. Love, the mountain." Well, that is awkward.'], norbert: ['Oh! It is from my sister. She says come down. She has been saying that since I came up.'], dot: ['A bill?! ...Oh, it is a coupon. For my own shop. I sent these out.'] };
const story = f => S.flags[f];
const TALK2 = { // joined to the Act One dialogue in main.js

  async mort() {
    await say('mort', 'Before you hit me with an anchor again: we have a problem.', 'Do you know why my family has kept that light dim for three hundred years?'); await say('wick', 'Because you are grumpy?'); await say('mort', 'Because of THAT.'); Snd.fx('door'); Pad.rumble(.9, 700); BVshake(); await wait(.8);
    await say('mort', 'That was a yawn. The Big Yawn sleeps under this bay. You shone a lighthouse in its eyes.'); await say('oona', 'Why did you not just TELL us that?'); await say('mort', 'You arrived shouting! There was an anchor!');
    await say('mort', 'It needs putting back to bed, properly. A warm drink, stirred with the Good Spoon. And the softest pillow in the world.', 'The Spoon is in Spoonfall Quarry. The pillow is on Cloudberry Heights. I am coming with you. I have already packed my slippers.');
    await join('mort'); for (const k of ['quarry', 'heights']) if (!S.open.includes(k)) S.open.push(k); toast('Act Two! Two new places are on the map.'); if (S.team.length > 3) await say('mort', 'Three of us fight at a time. Swap the line-up from the Party menu, or in battle.');
  },
  async grit() {
    if (story('fork') && !S.flags.gritbye) { S.flags.gritbye = 1; await say('grit', 'You beat Forkenstein! The canteen has forks again! We had been eating soup with our HANDS.'); }
    const n = ['peb1', 'peb2', 'peb3'].filter(k => S.flags[k]).length; if (S.flags.rockDone) return say('grit', 'Tonight only: The Gravel Tones, live at the pit. Dress code: helmet.');
    if (n === 3) { await say('grit', 'All three! One, two, a one-two-three-four...'); for (const f of ['bell', 'heal', 'chest', 'lamp']) { Snd.fx(f); await wait(.45); } await say('grit', 'I am not crying. It is dust. I own a quarry.'); S.flags.rockDone = 1; await giveCharm('teabag'); toast('Side mission done: Rock Concert'); return; }
    if (!S.flags.rockJob) { S.flags.rockJob = 1; await say('grit', 'Welcome to Spoonfall! Mind your head. It rains spoons on Tuesdays. Also today.', 'Do us a favour? Three singing pebbles wandered off before the concert. No concert, no morale. No morale, no gravel.'); toast('Side mission: Rock Concert'); } else await say('grit', `That is ${n} of 3 pebbles. Listen for humming. If it is me humming, ignore it.`);
  },
  async belle() {
    await hello('belle', S.bells ? `Your best is ${S.bells} bells in a row. The tower record is 9, set by a woodpecker.` : 'I run the quarry bells. I ring them, you ring them back. Lose your place and we both look silly.'); const i = await choose({ title: 'Bell Memory', text: ['Watch the pattern, then repeat it with the arrows, the stick or by tapping.', 'Longer patterns pay more.'], cancel: 'Not now', items: [{ label: 'Ring them' }] }); if (i < 0) return;
    const n = await bellGame(), c = n * 12; S.bells = Math.max(S.bells || 0, n); S.coins += c; await say('belle', n >= 8 ? `${n} in a row! Marry me. Or take ${c} coins.` : n ? `${n} in a row. That is ${c} coins, and a mild ringing in the ears.` : 'None! Bold. Avant-garde, even.'); if (n >= 6 && !S.charms.includes('plugs')) await giveCharm('plugs');
  },
  async norbert() {
    if (!(L.hi || {}).norbert) { await say('norbert', story('nimbus') ? 'The Captain is much calmer now. He drizzled a smiley face.' : pick(['I came up here for the quiet. Then the quiet got loud.', 'Lean into the updraft by the west cloud. Trust it. I did, and now I live here.'])); } await hello('norbert', 'I also run a shop. A hermit has bills.'); await shop('norbert');
  },
  async nana() {
    if (S.flags.sheepDone) return say('nana', 'Shh. All five are asleep. So is my left foot.'); if (!S.flags.sheepJob) { S.flags.sheepJob = 1; await say('nana', 'Hello, pet. I am the last person this poor creature dreamed about.', 'My five sheep have got out, and nobody can fall asleep if they cannot be counted. Shoo them into the round pen, would you?', 'They run AWAY from you. Use that. Be the wrong side of them.'); toast('Side mission: Counting Sheep'); return; }
    const n = L.sheep.filter(s => s.home).length; if (n === 5) { await say('nana', 'One, two, three, four, zzz... Oh! Five! Lovely work.'); S.flags.sheepDone = 1; await giveCharm('woolly'); toast('Side mission done: Counting Sheep'); } else await say('nana', `${n} in the pen, dear. Get behind them and walk them home.`);
  },
  async penny() {
    if (S.flags.mailDone) return say('penny', 'Neither rain, nor clouds, nor a goose. Mostly the goose.'); if (!S.flags.won) return say('penny', 'I have letters for places I cannot reach until the light is back on. Come and see me then!');
    const n = Object.keys(MAIL).filter(k => S.flags['mail_' + k]).length; if (n === 4) { S.flags.mailDone = 1; await say('penny', 'All delivered! You did not even open them! ...You did not, did you?'); await giveCharm('spring'); toast('Side mission done: Post Haste'); return; }
    if (!S.flags.mailJob) { S.flags.mailJob = 1; await say('penny', 'Four letters, two bad knees and one snail costume. You see my problem.', 'Dot is easy. Clement is on Gullsneeze Isle, Grit is at the quarry, and Norbert is on a cloud, because of course he is.'); toast('Side mission: Post Haste'); } else await say('penny', `${n} of 4 delivered. No hurry! They are only marked "URGENT".`);
  },
  async argyle() {
    const n = S.socks.length, got = S.flags.sockTier || 0, want = [7, 14, 21][got]; if (got === 3) return say('argyle', 'Twenty-one socks. All odd. It is the most beautiful drawer in the world.');
    if (!S.flags.sockJob) { S.flags.sockJob = 1; await say('argyle', 'My washing line snapped in the wind, and I have lost twenty-one socks. All odd ones. I knew each of them by name.', 'They came down in seven places, three in each. It was a very tidy wind. Bring me what you find.'); toast('Side mission: The Odd Socks'); if (!n) return; }
    if (n >= want) { S.flags.sockTier = got + 1; await say('argyle', ['Seven! That is Gregory, and Little Stripe... take this, you deserve it.', 'Fourteen! I can wear a full week of mismatches.', 'All twenty-one! I am going to need a bigger foot.'][got]); await giveCharm(['stub', 'piggy', 'duck'][got]); if (got === 2) toast('Side mission done: The Odd Socks'); } else await say('argyle', `You have found ${n}. Come back when you have ${want}. I will be here, with one cold foot.`);
  },
  async zap() { await say('zap', S.bests.quarry ? `Best time: ${S.bests.quarry.toFixed(1)} seconds. Zip is my brother. I am faster. Tell him.` : 'Zip\'s little brother here! My course is better. It has a hill, and fewer geese.'); await dash(10, 24, 100); },
  async zoom() { await say('zoom', S.bests.heights ? `${S.bests.heights.toFixed(1)} seconds is your best. Mine is not legal to print.` : 'I am Zoom, the fastest of the three. This course has a bouncy bit. I screamed. You will scream.'); await dash(10, 28, 120); },
  async pinch() {
    await say('landlord', 'Ah, tenants. I own this square. And that shop. And the air between them.'); await say('dot', 'He wants nine hundred coins for "atmosphere"!'); const i = await choose({ title: 'A rent dispute', text: ['Lord Pinchworth hits like a surprise invoice. Level 14 or so would be wise.'], items: [{ label: 'Dispute it' }, { label: 'Read the small print first' }] }); if (i) return;
    S.flags.rentJob = 1; const r = await battle(['landlord'], { boss: true }); if (r !== 'win') return; S.flags.landlord = 1; removeNpc('pinch'); await say('landlord', 'Fine! FINE! A rent FREEZE. My accountant will weep.'); await say('dot', 'You did it! Everything in the shop is HALF PRICE! Forever! Quick, before I regret it!'); Snd.fx('level'); toast('Side mission done: Rent Is Too Crab. Dot is half price!'); save();
  }
};
/* What the townsfolk say as the story moves on */
const LATER = {
  pim: [['fin', 'I slept. I actually SLEPT. I dreamed about paperwork. It was wonderful.'], ['mort', 'I keep yawning. It is not that I am bored. It is that the entire SEA is bored.'], ['won', 'The light is back! That tall fellow is in the square, though, and he looks like he wants to talk.']],
  tam: [['fin', 'Gerald had a nap for the first time in nine million years.'], ['mort', 'The spooky man has BUNNY SLIPPERS. He is my second-best friend.']],
  fennel: [['fin', 'I made enough soup for a giant. He sent back a thank-you yawn.']], clam: [['fin', 'The sea is calm, the goose is quiet, and my trousers are pressed. I fear nothing.']]
};
const BEFORE = {
  async fork() { lookAt(31, 2.6); await wait(.6); await say('fork', 'WHO TOUCH SPOON.'); await say('oona', 'It is a golem made of lost cutlery. I have read about these. They begin in the back of a drawer.'); await say('mort', 'Excuse me, my good... pile. We need the Good Spoon. It is for a sleeping giant.'); await say('fork', 'SPOON IS MY MOTHER.'); await say('wick', 'We will bring her back?'); await say('fork', 'THAT IS WHAT THE FORKS SAID.'); lookAt(); },
  async nimbus() { lookAt(18, 6.4); await wait(.6); await say('nimbus', 'HALT! Nobody touches the Softest Pillow! I have guarded it for forty years!'); await say('wick', 'Have you ever slept on it?'); await say('nimbus', '...One does not nap ON DUTY, sir.'); await say('tolliver', 'Forty years without a nap. That is no life, lad.'); await say('nimbus', 'Do NOT be kind to me, I will rain!'); lookAt(); },
  async yawn() { lookAt(20, 2.8); await wait(.7); await say('yawn', 'mmmMMMMRRRRAAAAaaaahhh...'); await say('mort', 'Do not yawn back. Whatever you do, do not...'); await say('tolliver', 'Aaaaaahhh.'); await say('mort', 'TOLLIVER.'); await say('wick', 'We brought cocoa! And a pillow! It is time to go back to sleep!'); await say('yawn', 'nnNNNO. DON\'T WANT TO.'); lookAt(); }
};
const AFTER = {
  async fork() { await say('fork', 'YOU FIGHT GOOD. LIKE SPORK.', 'TAKE SPOON. MOTHER ALWAYS WANT TO TRAVEL.'); Snd.fx('chest'); toast('Got the Good Spoon!'); await bothThings(); },
  async nimbus() { await say('nimbus', 'Forty years. I am so tired. May I... may I just sit down?'); await say('oona', 'Sit on the spare cloud. We will take it from here, Captain.'); await say('nimbus', 'It is very good, that pillow. I may have touched it once.'); Snd.fx('chest'); toast('Got the Softest Pillow!'); await bothThings(); },
  async yawn() { await finale(); }
};
async function bothThings() { if (!S.flags.fork || !S.flags.nimbus) return say('mort', S.flags.fork ? 'One spoon. Now for the pillow, on Cloudberry Heights.' : 'One pillow. Now for the Good Spoon, in Spoonfall Quarry.'); if (!S.open.includes('nap')) S.open.push('nap'); await say('mort', 'Spoon and pillow. That is everything. Now we have to go inside.'); await say('wick', 'Inside what?'); await say('mort', 'Inside the DREAM, Wick. We are going to walk into a giant\'s nap and tuck it in from there.'); await say('oona', 'This is the best day of my life.'); toast('The Big Nap is on the map.'); }
async function finale() {
  await say('yawn', '...sniff...', 'It is just... when I close my eyes... it is really dark. And it goes on for hundreds of years.'); await say('mort', '...You are afraid of the dark?', 'Three hundred years my family put out every light in the bay for you. Nobody ever thought to ASK.');
  await say('wick', 'You know what I am, right?'); await say('yawn', '...a lamp?'); await say('wick', 'I am a NIGHT light.'); lookAt(20, 2.8); camWant = 7; Snd.play('dawn'); Snd.fx('lamp'); burst(new V3(20, 7, 3), '#ffe08a', 90, 6); await wait(2);
  await say('wick', 'We will keep the lighthouse on low. One slow beam, all night. If you open your eyes, it will be there.'); await say('mort', 'And I shall look after the dimmer switch. Personally. In my slippers.'); await say('yawn', '...and the cocoa?'); await say('tolliver', 'Extra marshmallows, big fella.'); await say('yawn', 'mmm... good night... small... lamp...'); await wait(1.4);
  S.flags.fin = 1; if (!S.open.includes('fair')) S.open.push('fair'); camWant = zoomed(); save(); await credits(); await enterLater('town'); await say('pim', 'Shhh! Everybody is asleep! It is the correct time to be asleep, and everybody IS!', 'I have never been so happy. I might scream. Quietly.'); toast('The End! Dot has a new problem, and New Game Plus is on the title screen.'); save();
}
/* Conversations by lamplight. The first that fits and has not been heard plays when you rest. */
const CHATS = [
  ['c1', s => s.oona, ['oona', 'If you are a lamp, do you ever get tired of being looked at?'], ['wick', 'Do you ever get tired of looking?'], ['oona', 'Fair.']],
  ['c2', s => s.tolliver, ['wick', 'Tolliver, what IS the story with the gull?'], ['tolliver', 'It stood on me.'], ['wick', '...And?'], ['tolliver', 'For nine years.']],
  ['c3', s => s.oona && s.lamp_m1, ['oona', 'I am writing a book about our travels. So far it is mostly about snacks.'], ['wick', 'Am I in it?'], ['oona', 'You are listed under "lighting".']],
  ['c4', s => s.shears && s.tolliver, ['tolliver', 'That crab took an inch off my moustache.'], ['oona', 'It suits you.'], ['tolliver', 'Aye. Do not tell him.']],
  ['c5', s => s.goose, ['wick', 'So we beat up a goose.'], ['oona', 'He was a baron.'], ['wick', 'That does make it worse, somehow.']],
  ['c6', s => s.gerald, ['wick', 'Gerald has not said a word all day.'], ['oona', 'He is a rock.'], ['wick', 'I know. It is just loud, the way he does it.']],
  ['c7', s => s.won, ['tolliver', 'Feels different with the light on. I can see how much seaweed is on me.'], ['oona', 'We did not want to say.']],
  ['c8', s => s.mort, ['mort', 'Your friend hums when he sleeps.'], ['wick', 'That is my pilot light.'], ['mort', 'It is quite soothing. Tell no one.']],
  ['c9', s => s.mort, ['oona', 'So why bunny slippers?'], ['mort', 'They were my grandmother\'s.'], ['oona', 'That is sweet.'], ['mort', 'She was a very large rabbit.']],
  ['c10', s => s.fork, ['tolliver', 'Do you think that fork fella will be all right?'], ['mort', 'I left him a note, and a teaspoon.'], ['tolliver', 'You are a good lad, Mortimer.']],
  ['c11', s => s.nimbus, ['oona', 'I slept on the pillow. For research.'], ['wick', 'How was it?'], ['oona', 'I have forgotten how to feel sad.']],
  ['c12', s => s.inNap, ['wick', 'If we are in its dream, are WE dreaming?'], ['mort', 'Do not. I have only just got my head around the sheep.']],
  ['c13', s => s.pickleDone, ['oona', 'The pickles elected a mayor.'], ['wick', 'Good for them.'], ['oona', 'It is you. You won by a landslide.']],
  ['c15', s => s.inFair, ['tolliver', 'I had a go on the big wheel.'], ['wick', 'How was it?'], ['tolliver', 'It goes up. Then it regrets it.']],
  ['c16', s => s.blanc, ['oona', 'The Duchess sent us a trifle.'], ['mort', 'That is her nephew. Put the spoon down.']],
  ['c17', s => s.blanc && s.mort, ['wick', 'Do you miss being a villain?'], ['mort', 'The cape was nice.'], ['wick', 'You still wear the cape.'], ['mort', 'Then no.']],
  ['c14', s => s.fin, ['mort', 'Forty years, and I finally got a good night\'s sleep.'], ['wick', 'And?'], ['mort', 'I overslept. It was MAGNIFICENT.']]
];
const CHATTER = { wick: ['I can see my own nose glow.', 'Left, right, left... I have only got the two.', 'Is it getting dark, or is it me?', 'I should have brought a spare head.'], oona: ['Ooh, a bug! ...I am also a bug.', 'I am NOT circling you. I am exploring in a circle.', 'Noted. Everything is noted.', 'Did anyone else pack nine sandwiches?'], tolliver: ['My knees! I just remembered I have knees.', 'Bit of weather about.', 'Eleven years and nobody moved the marsh.', 'I could murder a kipper. Not literally. We talked it out.'], mort: ['Mind the noise. Someone, somewhere, is napping.', 'These slippers are NOT made for gravel.', 'In my day we had one candle, and we shared it with the moths.', 'I am not lost. I am brooding with direction.'] };
