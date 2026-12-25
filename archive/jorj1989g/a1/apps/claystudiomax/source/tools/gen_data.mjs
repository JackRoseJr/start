// Generates data/models.json and data/maps.json. Run: node tools/gen_data.mjs
// Both the web app (stand-in models) and the Blender scripts read these two files.
import { writeFileSync } from 'node:fs';
import { Q } from '../js/math.js';

const r3 = x => Math.round(x * 1000) / 1000;
const MODELS = [];
function model(name, cat, emoji, build) {
  const parts = [], ix = {};
  const add = (nm, shape, par, pos, size, color, rot, off) => {
    let n = nm, i = 2; while (n in ix) n = nm + i++;
    ix[n] = parts.length; rot = rot || [0, 0, 0];
    parts.push({ name: n, shape, parent: par == null ? -1 : ix[par], pos: pos.map(r3), quat: Q.euler(...rot).map(r3), size: size.map(r3), off: (off || [0, 0, 0]).map(r3), color });
    return n;
  };
  const k = {
    B: (n, par, pos, d, c, rot, off) => add(n, 'ball', par, pos, typeof d === 'number' ? [d, d, d] : d, c, rot, off),
    D: (n, par, pos, d, c) => add(n, 'dot', par, pos, typeof d === 'number' ? [d, d, d] : d, c),
    S: (n, par, pos, d, len, c, rot, off) => add(n, 'sausage', par, pos, [d * 2, len, d * 2], c, rot, off),
    X: (n, par, pos, s, c, rot, off) => add(n, 'block', par, pos, s, c, rot, off),
    L: (n, par, pos, s, c, rot, off) => add(n, 'slab', par, pos, [s[0], s[1] / 0.3, s[2]], c, rot, off),
    C: (n, par, pos, d, h, c, rot, off) => add(n, 'cone', par, pos, [d, h, d], c, rot, off),
    R: (n, par, pos, d, c, rot, thick = 1) => add(n, 'ring', par, pos, [d, d * thick, d], c, rot),
    eyes(par, y, z, dx, r, one) {
      for (const s of one ? [0] : [1, -1]) { const e = k.D('eye', par, [s * dx, y, z], r, '#ffffff'); k.D('pupil', e, [0, 0, r * 0.36], r * 0.5, '#222222'); }
    },
  };
  build(k); MODELS.push({ name, cat, emoji, parts });
}

function biped(k, o) {
  k.S('body', null, [0, 1, 0], 0.8, 0.85, o.shirt);
  k.B('head', 'body', [0, 0.42, 0], [0.72, 0.7, 0.7], o.skin, 0, [0, 0.3, 0]);
  if (o.eyes === 1) k.eyes('head', 0.36, 0.28, 0, 0.3, true);
  else { k.eyes('head', 0.36, 0.3, 0.15, 0.17); if (o.eyes === 3) k.eyes('head', 0.52, 0.24, 0, 0.15, true); }
  k.S('mouth', 'head', [0, 0.16, 0.33], 0.07, 0.2, '#8a2a2a', [0, 0, 90]);
  for (const [s, n] of [[1, 'L'], [-1, 'R']]) {
    k.S('arm' + n, 'body', [s * 0.4, 0.25, 0], 0.24, 0.6, o.sleeve || o.shirt, [0, 0, s * 22], [0, -0.27, 0]);
    k.B('hand' + n, 'arm' + n, [0, -0.58, 0], 0.22, o.skin);
    k.S('leg' + n, 'body', [s * 0.19, -0.3, 0], 0.28, 0.62, o.pants, 0, [0, -0.28, 0]);
    k.B('foot' + n, 'leg' + n, [0, -0.6, 0.08], [0.3, 0.18, 0.42], o.shoe || '#5b3a29');
  }
}
function quad(k, o) {
  const len = o.len || 1.3, c = o.c, c2 = o.c2 || o.c;
  k.B('body', null, [0, 0.72, 0], [0.85 * (o.fat || 1), 0.8 * (o.fat || 1), len], o.body || c);
  k.B('head', 'body', [0, 0.3, len * 0.42], [0.66, 0.62, 0.62], o.head || c, 0, [0, 0.12, 0.18]);
  k.eyes('head', 0.22, 0.43, 0.15, 0.15);
  if (o.snout !== 0) { k.B('snout', 'head', [0, 0.04, 0.47], [0.34 * (o.snout || 1), 0.26, 0.26], c2); k.B('nose', 'snout', [0, 0.06, 0.13], [0.12, 0.09, 0.08], o.nose || '#2b2b2b'); }
  for (const s of [1, -1]) {
    if (o.ear === 'flop') k.S('ear', 'head', [s * 0.28, 0.34, 0.14], 0.16, 0.36, c2, [0, 0, s * 20], [0, -0.15, 0]);
    if (o.ear === 'point') k.C('ear', 'head', [s * 0.2, 0.46, 0.14], 0.22, 0.28, c2);
    if (o.ear === 'round') k.B('ear', 'head', [s * 0.27, 0.4, 0.14], 0.22, c2);
    if (o.ear === 'long') k.S('ear', 'head', [s * 0.14, 0.38, 0.12], 0.15, 0.62, c2, [0, 0, s * -8], [0, 0.3, 0]);
    for (const z of [1, -1]) k.S('leg', 'body', [s * 0.25, -0.22, z * len * 0.3], 0.26, 0.52, o.leg || c, 0, [0, -0.24, 0]);
  }
  if (o.tail === 'thin') k.S('tail', 'body', [0, 0.15, -len * 0.46], 0.1, 0.5, c2, [-50, 0, 0], [0, 0.24, 0]);
  if (o.tail === 'puff') k.B('tail', 'body', [0, 0.1, -len * 0.5], 0.28, c2);
  if (o.tail === 'curl') k.R('tail', 'body', [0, 0.15, -len * 0.52], 0.3, c2, [0, 0, 90]);
  if (o.tail === 'big') k.C('tail', 'body', [0, 0, -len * 0.4], 0.5, 1.2, c, [-100, 0, 0], [0, 0.5, 0]);
}

// ---------- people ----------
model('Kid', 'People', '🧒', k => { biped(k, { skin: '#f2c29b', shirt: '#e8452c', pants: '#2f6fd1' }); k.B('hair', 'head', [0, 0.52, -0.05], [0.76, 0.42, 0.74], '#5a3a22'); });
model('Farmer', 'People', '🧑‍🌾', k => { biped(k, { skin: '#c98d62', shirt: '#3f8f4f', pants: '#2c4f8a' }); k.B('brim', 'head', [0, 0.6, 0], [1.1, 0.1, 1.1], '#e2c36b'); k.B('hat', 'head', [0, 0.68, 0], [0.6, 0.36, 0.6], '#e2c36b'); });
model('Astronaut', 'People', '🧑‍🚀', k => { biped(k, { skin: '#f4f4f4', shirt: '#f4f4f4', pants: '#f4f4f4', shoe: '#9aa3ad' }); k.B('visor', 'head', [0, 0.32, 0.1], [0.6, 0.48, 0.6], '#2a3c66'); k.X('pack', 'body', [0, 0.1, -0.42], [0.6, 0.7, 0.3], '#c9ced6'); });
model('Pirate', 'People', '🏴‍☠️', k => { biped(k, { skin: '#e3ad84', shirt: '#b22a2a', pants: '#2b2b2b' }); k.B('hat', 'head', [0, 0.62, 0], [1, 0.28, 0.6], '#222222'); k.D('patch', 'head', [0.15, 0.36, 0.33], [0.2, 0.2, 0.1], '#111111'); });
model('Knight', 'People', '🤺', k => { biped(k, { skin: '#f2c29b', shirt: '#a9b2bd', pants: '#7c8794', shoe: '#55606e' }); k.B('helmet', 'head', [0, 0.46, -0.06], [0.8, 0.6, 0.78], '#a9b2bd'); k.C('plume', 'helmet', [0, 0.36, 0], 0.2, 0.4, '#d6312b'); k.B('shield', 'armL', [0.1, -0.4, 0.15], [0.14, 0.6, 0.5], '#2f6fd1'); });
model('Robot', 'People', '🤖', k => {
  k.X('body', null, [0, 1.05, 0], [0.9, 0.9, 0.6], '#8fa3b5'); k.X('head', 'body', [0, 0.5, 0], [0.7, 0.55, 0.55], '#b9c7d4', 0, [0, 0.28, 0]);
  k.eyes('head', 0.3, 0.26, 0.16, 0.16); k.S('antenna', 'head', [0, 0.55, 0], 0.05, 0.3, '#55606e', 0, [0, 0.15, 0]); k.D('bulb', 'antenna', [0, 0.32, 0], 0.14, '#e8452c');
  k.X('panel', 'body', [0, 0, 0.3], [0.5, 0.4, 0.08], '#f2c94c');
  for (const [s, n] of [[1, 'L'], [-1, 'R']]) { k.S('arm' + n, 'body', [s * 0.55, 0.3, 0], 0.18, 0.7, '#55606e', [0, 0, s * 10], [0, -0.32, 0]); k.S('leg' + n, 'body', [s * 0.22, -0.42, 0], 0.22, 0.6, '#55606e', 0, [0, -0.3, 0]); k.X('foot' + n, 'leg' + n, [0, -0.56, 0.06], [0.3, 0.14, 0.42], '#8fa3b5'); }
});
// ---------- animals ----------
model('Dog', 'Animals', '🐶', k => quad(k, { c: '#b9773f', c2: '#7a4a25', ear: 'flop', tail: 'thin' }));
model('Cat', 'Animals', '🐱', k => quad(k, { c: '#f08a2e', c2: '#f6e3c8', ear: 'point', tail: 'thin', snout: 0.7, nose: '#e77a8a', len: 1.15 }));
model('Pig', 'Animals', '🐷', k => quad(k, { c: '#f4a6b8', c2: '#e7859c', ear: 'point', tail: 'curl', snout: 1.1, nose: '#c9647c', fat: 1.15 }));
model('Cow', 'Animals', '🐮', k => { quad(k, { c: '#f7f4ee', c2: '#f1b7b0', ear: 'round', tail: 'thin', len: 1.5, fat: 1.15, nose: '#c9647c' }); k.B('spot', 'body', [0.3, 0.2, 0.2], [0.4, 0.3, 0.5], '#2b2b2b'); k.B('spot', 'body', [-0.32, 0.1, -0.3], [0.36, 0.4, 0.45], '#2b2b2b'); for (const s of [1, -1]) k.C('horn', 'head', [s * 0.16, 0.5, 0.14], 0.1, 0.22, '#e9dfc7'); });
model('Sheep', 'Animals', '🐑', k => quad(k, { c: '#3a3a3a', body: '#f7f4ee', c2: '#3a3a3a', ear: 'flop', tail: 'puff', fat: 1.3, len: 1.25, leg: '#3a3a3a' }));
model('Bunny', 'Animals', '🐰', k => quad(k, { c: '#e9e4dc', c2: '#f7c9d2', ear: 'long', tail: 'puff', snout: 0.6, nose: '#e77a8a', len: 1 }));
model('Duck', 'Animals', '🦆', k => {
  k.B('body', null, [0, 0.5, 0], [0.8, 0.7, 1.05], '#f7d23e'); k.B('head', 'body', [0, 0.35, 0.3], 0.55, '#f7d23e', 0, [0, 0.2, 0.05]);
  k.eyes('head', 0.28, 0.27, 0.13, 0.13); k.C('beak', 'head', [0, 0.16, 0.3], 0.24, 0.3, '#f08a2e', [90, 0, 0], [0, 0.1, 0]);
  for (const s of [1, -1]) { k.B('wing', 'body', [s * 0.38, 0.05, -0.05], [0.16, 0.4, 0.6], '#e9bd22'); k.B('foot', 'body', [s * 0.18, -0.36, 0.15], [0.24, 0.1, 0.36], '#f08a2e'); }
  k.C('tail', 'body', [0, 0.1, -0.5], 0.3, 0.3, '#f7d23e', [-70, 0, 0]);
});
model('Fish', 'Animals', '🐟', k => {
  k.B('body', null, [0, 0.9, 0], [0.5, 0.75, 1.2], '#f08a2e'); for (const s of [1, -1]) { const e = k.D('eye', 'body', [s * 0.2, 0.12, 0.35], 0.18, '#ffffff'); k.D('pupil', e, [s * 0.05, 0, 0.03], 0.09, '#222222'); k.B('fin', 'body', [s * 0.24, -0.1, 0.05], [0.08, 0.26, 0.3], '#f7d23e', [0, 0, s * 30]); }
  k.C('tail', 'body', [0, 0, -0.55], 0.6, 0.5, '#f7d23e', [90, 0, 0], [0, -0.2, 0]); k.B('topfin', 'body', [0, 0.38, -0.05], [0.08, 0.3, 0.5], '#f7d23e');
  k.B('stripe', 'body', [0, 0, 0.1], [0.52, 0.76, 0.16], '#ffffff');
});
const dino = (k, c, c2, wings) => {
  quad(k, { c, c2, ear: 'none', tail: 'big', len: 1.7, fat: 1.25, snout: 1.2, nose: c2 });
  for (let i = 0; i < 4; i++) k.C('spike', 'body', [0, 0.42 - i * 0.03, 0.45 - i * 0.35], 0.24, 0.32, c2);
  if (wings) for (const s of [1, -1]) k.C('wing', 'body', [s * 0.35, 0.35, 0], [0.9][0], 1.1, c2, [0, 0, s * -70], [0, 0.5, 0]);
};
model('Dino', 'Animals', '🦕', k => dino(k, '#5cab4a', '#2f7a36'));
model('Penguin', 'Animals', '🐧', k => {
  k.S('body', null, [0, 0.62, 0], 0.8, 1.1, '#2b2f3a'); k.B('belly', 'body', [0, -0.08, 0.2], [0.62, 0.8, 0.5], '#f7f4ee');
  k.eyes('body', 0.3, 0.33, 0.14, 0.14); k.C('beak', 'body', [0, 0.18, 0.38], 0.18, 0.24, '#f08a2e', [90, 0, 0], [0, 0.08, 0]);
  for (const [s, n] of [[1, 'L'], [-1, 'R']]) { k.B('flipper' + n, 'body', [s * 0.4, 0.15, 0], [0.14, 0.55, 0.3], '#2b2f3a', [0, 0, s * 18], [0, -0.24, 0]); k.B('foot' + n, 'body', [s * 0.18, -0.56, 0.14], [0.26, 0.1, 0.36], '#f08a2e'); }
});
model('Frog', 'Animals', '🐸', k => {
  k.B('body', null, [0, 0.36, 0], [0.95, 0.62, 0.95], '#5cab4a'); for (const s of [1, -1]) { const e = k.B('eye', 'body', [s * 0.24, 0.34, 0.22], 0.28, '#5cab4a'); const w = k.D('white', e, [0, 0.02, 0.07], 0.2, '#ffffff'); k.D('pupil', w, [0, 0, 0.07], 0.1, '#222222'); k.B('leg', 'body', [s * 0.42, -0.2, -0.15], [0.3, 0.26, 0.55], '#3f8f3f'); k.B('hand', 'body', [s * 0.3, -0.28, 0.4], [0.22, 0.1, 0.26], '#3f8f3f'); }
  k.S('mouth', 'body', [0, 0.02, 0.46], 0.05, 0.4, '#2f6a2f', [0, 0, 90]);
});
// ---------- monsters ----------
model('Blob', 'Monsters', '🫠', k => { k.B('body', null, [0, 0.55, 0], [1.3, 1.1, 1.2], '#8a5cd6'); k.eyes('body', 0.22, 0.5, 0.2, 0.26); k.S('mouth', 'body', [0, -0.1, 0.58], 0.08, 0.4, '#3a1f66', [0, 0, 90]); for (const s of [1, -1]) k.S('arm', 'body', [s * 0.6, 0, 0], 0.18, 0.5, '#8a5cd6', [0, 0, s * 60], [0, -0.2, 0]); });
model('Cyclops', 'Monsters', '👁️', k => { biped(k, { skin: '#39b8a6', shirt: '#39b8a6', pants: '#7a4a25', eyes: 1 }); for (const s of [1, -1]) k.C('horn', 'head', [s * 0.22, 0.6, 0], 0.16, 0.3, '#f6e3c8'); });
model('Alien', 'Monsters', '👽', k => { biped(k, { skin: '#9bd64a', shirt: '#6a4fd0', pants: '#6a4fd0', eyes: 3 }); for (const s of [1, -1]) { const a = k.S('antenna', 'head', [s * 0.2, 0.6, 0], 0.05, 0.3, '#9bd64a', [0, 0, s * -20], [0, 0.15, 0]); k.D('tip', a, [0, 0.32, 0], 0.14, '#f7d23e'); } });
model('Ghost', 'Monsters', '👻', k => { k.S('body', null, [0, 0.9, 0], 0.95, 1.6, '#f7f7fb'); k.eyes('body', 0.35, 0.4, 0.17, 0.2); k.R('mouth', 'body', [0, 0.05, 0.45], 0.26, '#3a3a4a', [90, 0, 0]); for (const s of [1, -1]) k.S('arm', 'body', [s * 0.45, 0.1, 0.05], 0.2, 0.5, '#f7f7fb', [0, 0, s * 70], [0, -0.2, 0]); });
model('Dragon', 'Monsters', '🐉', k => dino(k, '#d6412b', '#f7b23e', true));
// ---------- vehicles ----------
const wheels = (k, x, y, zs, d) => { for (const s of [1, -1]) for (const z of zs) { const w = k.S('wheel', 'body', [s * x, y, z], d / 2, 0.24, '#2b2b2b', [0, 0, 90]); k.D('hub', w, [0, s * 0.1, 0], [d * 0.4, 0.1, d * 0.4], '#c9ced6'); } };
model('Car', 'Vehicles', '🚗', k => { k.X('body', null, [0, 0.5, 0], [1.1, 0.5, 2.1], '#e8452c'); k.X('cabin', 'body', [0, 0.42, -0.1], [0.95, 0.45, 1.05], '#9fd3ee'); wheels(k, 0.58, -0.2, [0.65, -0.65], 0.56); for (const s of [1, -1]) k.D('light', 'body', [s * 0.35, 0.02, 1.04], 0.18, '#fff3b0'); });
model('Truck', 'Vehicles', '🚚', k => { k.X('body', null, [0, 0.55, 0], [1.2, 0.4, 2.8], '#55606e'); k.X('cab', 'body', [0, 0.5, 0.9], [1.15, 0.8, 0.9], '#2f6fd1'); k.X('box', 'body', [0, 0.6, -0.5], [1.2, 1, 1.7], '#f2c94c'); wheels(k, 0.62, -0.22, [0.9, -0.2, -0.95], 0.6); });
model('Rocket', 'Vehicles', '🚀', k => { k.S('body', null, [0, 1.3, 0], 0.75, 1.9, '#f4f4f4'); k.C('nose', 'body', [0, 0.85, 0], 0.72, 0.8, '#e8452c', 0, [0, 0.3, 0]); k.B('window', 'body', [0, 0.25, 0.34], [0.34, 0.34, 0.14], '#2f9fe0'); for (let i = 0; i < 3; i++) { const a = i * 120; k.X('fin', 'body', [Math.sin(a * Math.PI / 180) * 0.42, -0.75, Math.cos(a * Math.PI / 180) * 0.42], [0.1, 0.6, 0.45], '#e8452c', [0, a, 0]); } k.C('flame', 'body', [0, -0.95, 0], 0.5, 0.7, '#f7a21e', [180, 0, 0], [0, 0.3, 0]); });
model('Boat', 'Vehicles', '⛵', k => { k.B('body', null, [0, 0.3, 0], [1.1, 0.6, 2.4], '#8a5a34'); k.L('deck', 'body', [0, 0.2, 0], [0.85, 0.1, 1.8], '#c99a63'); k.S('mast', 'body', [0, 0.25, 0], 0.08, 1.9, '#5b3a29', 0, [0, 0.95, 0]); k.C('sail', 'mast', [0, 1.05, 0.12], [1.2][0], 1.4, '#f7f4ee'); k.C('flag', 'mast', [0, 1.85, -0.15], 0.2, 0.35, '#e8452c', [-90, 0, 0]); });
// ---------- food ----------
model('Apple', 'Food', '🍎', k => { k.B('body', null, [0, 0.4, 0], [0.85, 0.78, 0.85], '#d6312b'); k.S('stem', 'body', [0, 0.36, 0], 0.06, 0.24, '#5b3a29', [0, 0, 12], [0, 0.1, 0]); k.B('leaf', 'stem', [0.12, 0.18, 0], [0.3, 0.06, 0.16], '#4fa046', [0, 0, 20]); });
model('Donut', 'Food', '🍩', k => { k.R('body', null, [0, 0.18, 0], 1.1, '#d9a05b'); k.R('icing', 'body', [0, 0.06, 0], 1.08, '#f47fb0', 0, 0.8); [['#f7d23e', 0.3, 0.2], ['#39b8a6', -0.25, 0.3], ['#ffffff', 0.1, -0.38], ['#2f6fd1', -0.36, -0.12], ['#f7d23e', 0.38, -0.1]].forEach(([c, x, z]) => k.S('sprinkle', 'icing', [x, 0.13, z], 0.04, 0.14, c, [90, x * 200, 0])); });
model('Cupcake', 'Food', '🧁', k => { k.C('body', null, [0, 0.3, 0], 0.9, 0.9, '#e9c98a', [180, 0, 0], [0, 0.15, 0]); k.B('frosting', 'body', [0, 0.32, 0], [0.95, 0.5, 0.95], '#f7a8c8'); k.B('swirl', 'frosting', [0, 0.26, 0], [0.6, 0.4, 0.6], '#f7a8c8'); k.D('cherry', 'swirl', [0, 0.26, 0], 0.24, '#d6312b'); });
model('Pizza', 'Food', '🍕', k => { k.B('body', null, [0, 0.08, 0], [1.6, 0.14, 1.6], '#e2b56b'); k.B('cheese', 'body', [0, 0.03, 0], [1.38, 0.13, 1.38], '#f7d76a'); [[0.3, 0.3], [-0.35, 0.15], [0.05, -0.4], [-0.2, -0.1], [0.42, -0.2]].forEach(([x, z]) => k.D('pepperoni', 'cheese', [x, 0.05, z], [0.28, 0.07, 0.28], '#b8322a')); });
model('Carrot', 'Food', '🥕', k => { k.C('body', null, [0, 0.55, 0], 0.42, 1.1, '#f08a2e', [180, 0, 0]); for (const a of [-25, 0, 25]) k.S('leaf', 'body', [0, 0.5, 0], 0.08, 0.5, '#4fa046', [0, 0, a], [0, 0.22, 0]); });
// ---------- nature ----------
model('Tree', 'Nature', '🌳', k => { k.S('body', null, [0, 0, 0], 0.36, 1.6, '#7a4a25', 0, [0, 0.75, 0]); k.B('leaves', 'body', [0, 1.9, 0], [1.9, 1.6, 1.9], '#4fa046'); k.B('leaves', 'leaves', [0.6, -0.3, 0.3], 1.1, '#5cb352'); k.B('leaves', 'leaves', [-0.55, -0.2, -0.3], 1.2, '#43933c'); });
model('Pine', 'Nature', '🌲', k => { k.S('body', null, [0, 0, 0], 0.3, 1, '#6b4022', 0, [0, 0.45, 0]); k.C('leaves', 'body', [0, 1.2, 0], 1.7, 1.3, '#2f7a46'); k.C('leaves', 'body', [0, 1.9, 0], 1.3, 1.1, '#37884f'); k.C('leaves', 'body', [0, 2.5, 0], 0.9, 0.9, '#3f9658'); });
model('Palm', 'Nature', '🌴', k => { k.S('body', null, [0, 0, 0], 0.28, 2.6, '#a8793f', [0, 0, 8], [0, 1.25, 0]); for (let i = 0; i < 6; i++) k.B('leaf', 'body', [0, 2.5, 0], [0.4, 0.1, 1.5], '#4fa046', [-25, i * 60, 0], [0, 0, 0.7]); for (const s of [1, -1]) k.D('coconut', 'body', [s * 0.14, 2.35, 0.1], 0.24, '#5b3a29'); });
model('Bush', 'Nature', '🌿', k => { k.B('body', null, [0, 0.35, 0], [1.1, 0.8, 1], '#4fa046'); k.B('puff', 'body', [0.45, -0.05, 0.1], 0.7, '#5cb352'); k.B('puff', 'body', [-0.42, -0.08, -0.05], 0.75, '#43933c'); });
model('Flower', 'Nature', '🌼', k => { k.S('body', null, [0, 0, 0], 0.07, 0.8, '#4fa046', 0, [0, 0.38, 0]); k.B('center', 'body', [0, 0.85, 0], [0.26, 0.26, 0.2], '#f7d23e'); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; k.B('petal', 'center', [Math.cos(a) * 0.22, Math.sin(a) * 0.22, -0.02], [0.26, 0.26, 0.1], '#f47fb0'); } k.B('leaf', 'body', [0.14, 0.3, 0], [0.3, 0.06, 0.14], '#4fa046', [0, 0, 25]); });
model('Rock', 'Nature', '🪨', k => { k.B('body', null, [0, 0.3, 0], [1.2, 0.75, 1], '#8d939c'); k.B('chunk', 'body', [0.45, -0.1, 0.25], [0.6, 0.45, 0.55], '#7a8089'); });
model('Mushroom', 'Nature', '🍄', k => { k.S('body', null, [0, 0, 0], 0.34, 0.8, '#f3ead8', 0, [0, 0.35, 0]); k.B('cap', 'body', [0, 0.8, 0], [1.2, 0.6, 1.2], '#d6312b'); [[0.25, 0.22, 0.25], [-0.3, 0.18, 0.1], [0, 0.28, -0.2], [0.1, 0.12, 0.5]].forEach(p => k.D('spot', 'cap', p, [0.2, 0.1, 0.2], '#ffffff')); });
model('Cactus', 'Nature', '🌵', k => { k.S('body', null, [0, 0, 0], 0.5, 1.7, '#3f9658', 0, [0, 0.8, 0]); for (const s of [1, -1]) { const a = k.S('arm', 'body', [s * 0.3, 0.8, 0], 0.26, 0.5, '#3f9658', [0, 0, s * -90], [0, 0.2, 0]); k.S('tip', a, [0, 0.42, 0], 0.26, 0.55, '#3f9658', [0, 0, s * 90], [0, 0.2, 0]); } k.D('bloom', 'body', [0, 1.7, 0], 0.24, '#f47fb0'); });
model('Cloud', 'Nature', '☁️', k => { k.B('body', null, [0, 6, 0], [2.2, 1.1, 1.4], '#ffffff'); k.B('puff', 'body', [0.9, -0.1, 0.1], [1.4, 0.9, 1.1], '#ffffff'); k.B('puff', 'body', [-0.95, -0.15, 0], [1.5, 0.85, 1.1], '#f4f6fa'); k.B('puff', 'body', [0.2, 0.4, 0], [1.2, 0.9, 1], '#ffffff'); });
model('Hill', 'Nature', '⛰️', k => { k.B('body', null, [0, 0, 0], [9, 5, 7], '#6dbb55'); });
model('Mountain', 'Nature', '🏔️', k => { k.C('body', null, [0, 3.2, 0], 8, 7.5, '#8d939c'); k.C('snow', 'body', [0, 2.3, 0], 3.4, 3.2, '#ffffff'); });
model('Coral', 'Nature', '🪸', k => { k.S('body', null, [0, 0, 0], 0.26, 1.1, '#f47f8f', 0, [0, 0.5, 0]); for (const [s, y] of [[1, 0.5], [-1, 0.7], [1, 0.9]]) { const b = k.S('branch', 'body', [0, y, 0], 0.18, 0.6, '#f47f8f', [0, 0, s * -55], [0, 0.28, 0]); k.B('tip', b, [0, 0.62, 0], 0.26, '#f9a8b3'); } });
model('Seaweed', 'Nature', '🌱', k => { let p = null; for (let i = 0; i < 4; i++) p = k.S(i ? 'leaf' : 'body', p, [0, i ? 0.5 : 0, 0], 0.16, 0.6, i % 2 ? '#3f9658' : '#2f7a46', [0, 0, i % 2 ? 16 : -16], [0, 0.26, 0]); });
model('Snowman', 'Nature', '⛄', k => { k.B('body', null, [0, 0.55, 0], 1.15, '#ffffff'); k.B('middle', 'body', [0, 0.75, 0], 0.85, '#ffffff'); k.B('head', 'middle', [0, 0.36, 0], 0.6, '#ffffff', 0, [0, 0.25, 0]); k.eyes('head', 0.32, 0.26, 0.11, 0.09); k.C('nose', 'head', [0, 0.24, 0.3], 0.1, 0.3, '#f08a2e', [90, 0, 0], [0, 0.1, 0]); k.S('hat', 'head', [0, 0.62, 0], 0.4, 0.4, '#2b2b2b'); k.B('brim', 'head', [0, 0.5, 0], [0.62, 0.06, 0.62], '#2b2b2b'); for (const s of [1, -1]) k.S('arm', 'middle', [s * 0.38, 0.1, 0], 0.05, 0.6, '#5b3a29', [0, 0, s * -60], [0, 0.28, 0]); });
// ---------- buildings ----------
const windows = (k, par, pts, c) => pts.forEach(p => k.X('window', par, p, [0.36, 0.36, 0.08], c || '#9fd3ee'));
model('House', 'Buildings', '🏠', k => { k.X('body', null, [0, 0.85, 0], [2.4, 1.7, 2.1], '#f3e2b8'); k.C('roof', 'body', [0, 1.4, 0], 3.3, 1.3, '#c8452f'); k.X('door', 'body', [0, -0.4, 1.05], [0.5, 0.9, 0.08], '#7a4a25'); windows(k, 'body', [[0.7, 0.2, 1.05], [-0.7, 0.2, 1.05]]); k.X('chimney', 'roof', [0.7, 0.1, -0.3], [0.3, 0.7, 0.3], '#8d5a3c'); });
model('Barn', 'Buildings', '🛖', k => { k.X('body', null, [0, 1, 0], [2.8, 2, 2.4], '#c0392b'); k.B('roof', 'body', [0, 1, 0], [3, 1.2, 2.6], '#f3ead8'); k.X('door', 'body', [0, -0.4, 1.2], [1, 1.2, 0.08], '#f3ead8'); k.X('loft', 'body', [0, 0.6, 1.2], [0.5, 0.4, 0.08], '#f3ead8'); });
model('Tower', 'Buildings', '🏰', k => { k.S('body', null, [0, 1.7, 0], 1.6, 3.4, '#aab1bb'); k.R('top', 'body', [0, 1.65, 0], 2, '#8d939c', 0, 1.2); k.C('roof', 'body', [0, 2.5, 0], 1.7, 1.5, '#2f6fd1'); k.X('door', 'body', [0, -1.3, 0.78], [0.5, 0.8, 0.1], '#5b3a29'); k.X('window', 'body', [0, 0.5, 0.78], [0.3, 0.45, 0.1], '#2a3c66'); k.C('flag', 'roof', [0.12, 0.85, 0], 0.2, 0.4, '#e8452c', [0, 0, -90]); });
model('Building', 'Buildings', '🏢', k => { k.X('body', null, [0, 2.2, 0], [2, 4.4, 2], '#7f95ad'); const w = []; for (let y = 0; y < 4; y++) for (const x of [-0.5, 0.5]) w.push([x, -1.4 + y * 0.9, 1]); windows(k, 'body', w, '#f7e08a'); k.X('door', 'body', [0, -1.95, 1], [0.5, 0.5, 0.08], '#3a4656'); });
model('Igloo', 'Buildings', '🧊', k => { k.B('body', null, [0, 0, 0], [2.6, 2.6, 2.6], '#eaf4fb'); k.R('door', 'body', [0, 0.3, 1.2], 1, '#cfe3f1', [90, 0, 0], 1.3); k.D('dark', 'door', [0, -0.05, 0], [0.6, 0.2, 0.6], '#2a3c66'); });
model('Tent', 'Buildings', '⛺', k => { k.C('body', null, [0, 0.9, 0], 2.3, 1.9, '#f08a2e'); k.C('door', 'body', [0, -0.15, 0.62], [0.9][0], 1.4, '#7a3f14'); k.D('flag', 'body', [0, 1, 0], 0.16, '#f7d23e'); });
// ---------- things ----------
model('Ball', 'Things', '⚽', k => { k.B('body', null, [0, 0.35, 0], 0.7, '#e8452c'); k.R('stripe', 'body', [0, 0, 0], 0.74, '#ffffff', 0, 0.5); });
model('Chair', 'Things', '🪑', k => { k.X('body', null, [0, 0.55, 0], [0.7, 0.14, 0.7], '#b9773f'); k.X('back', 'body', [0, 0.45, -0.3], [0.7, 0.8, 0.12], '#b9773f'); for (const x of [1, -1]) for (const z of [1, -1]) k.S('leg', 'body', [x * 0.27, -0.28, z * 0.27], 0.1, 0.55, '#7a4a25'); });
model('Table', 'Things', '🪵', k => { k.L('body', null, [0, 0.85, 0], [1.9, 0.16, 1.2], '#b9773f'); for (const x of [1, -1]) for (const z of [1, -1]) k.S('leg', 'body', [x * 0.8, -0.43, z * 0.45], 0.12, 0.85, '#7a4a25'); });
model('Chest', 'Things', '🧰', k => { k.X('body', null, [0, 0.3, 0], [1, 0.6, 0.7], '#8a5a34'); k.B('lid', 'body', [0, 0.28, -0.33], [1.02, 0.5, 0.72], '#a36a3c', 0, [0, 0, 0.33]); k.D('lock', 'body', [0, 0.18, 0.36], 0.16, '#f7d23e'); k.D('gold', 'body', [0.2, 0.26, 0.1], 0.2, '#f7d23e'); k.D('gold', 'body', [-0.15, 0.27, 0.05], 0.22, '#f7d23e'); });
model('Crate', 'Things', '📦', k => { k.X('body', null, [0, 0.4, 0], [0.8, 0.8, 0.8], '#c99a63'); k.L('band', 'body', [0, 0, 0], [0.84, 0.14, 0.84], '#a8793f'); });
model('Fence', 'Things', '🚧', k => { k.S('body', null, [0, 0, 0], 0.14, 0.9, '#e9dfc7', 0, [0, 0.42, 0]); k.S('post', 'body', [1, 0, 0], 0.14, 0.9, '#e9dfc7', 0, [0, 0.42, 0]); k.S('post', 'body', [-1, 0, 0], 0.14, 0.9, '#e9dfc7', 0, [0, 0.42, 0]); for (const y of [0.3, 0.62]) k.S('rail', 'body', [0, y, 0], 0.09, 2.2, '#e9dfc7', [0, 0, 90]); });
model('Star', 'Things', '⭐', k => { k.B('body', null, [0, 0.8, 0], [0.5, 0.5, 0.3], '#f7d23e'); for (let i = 0; i < 5; i++) k.C('point', 'body', [0, 0, 0], [0.34][0], 0.55, '#f7d23e', [0, 0, i * 72], [0, 0.36, 0]); });
model('Lollipop', 'Things', '🍭', k => { k.S('body', null, [0, 0, 0], 0.08, 1.2, '#ffffff', 0, [0, 0.58, 0]); k.B('candy', 'body', [0, 1.4, 0], [0.9, 0.9, 0.3], '#f47fb0'); k.R('swirl', 'candy', [0, 0, 0.1], 0.6, '#ffffff', [90, 0, 0], 0.6); k.D('dot', 'candy', [0, 0, 0.16], 0.18, '#ffffff'); });
model('Lamp', 'Things', '💡', k => { k.S('body', null, [0, 0, 0], 0.1, 2.4, '#3a4656', 0, [0, 1.18, 0]); k.B('light', 'body', [0, 2.5, 0], 0.5, '#fff3b0'); k.B('base', 'body', [0, 0.05, 0], [0.5, 0.14, 0.5], '#3a4656'); });
model('Cup', 'Things', '☕', k => { k.S('body', null, [0, 0.4, 0], 0.7, 0.8, '#39b8a6'); k.R('handle', 'body', [0.42, 0, 0], 0.5, '#39b8a6', [90, 0, 0]); k.D('drink', 'body', [0, 0.34, 0], [0.5, 0.12, 0.5], '#6b4022'); });
model('Bed', 'Things', '🛏️', k => { k.X('body', null, [0, 0.35, 0], [1.4, 0.4, 2.4], '#b9773f'); k.L('blanket', 'body', [0, 0.28, 0.25], [1.44, 0.2, 1.8], '#2f9fe0'); k.B('pillow', 'body', [0, 0.32, -0.85], [1, 0.26, 0.5], '#ffffff'); k.X('headboard', 'body', [0, 0.45, -1.2], [1.4, 0.9, 0.14], '#8a5a34'); });
model('Planet', 'Things', '🪐', k => { k.B('body', null, [0, 5, 0], 2, '#f0a23e'); k.R('ring', 'body', [0, 0, 0], 3.4, '#f7d98a', [20, 0, 10], 0.25); });
model('Crater', 'Things', '🌑', k => { k.R('body', null, [0, 0.05, 0], 2.2, '#9aa0aa', 0, 0.6); });
model('Candy Cane', 'Things', '🍬', k => { k.S('body', null, [0, 0, 0], 0.16, 1.6, '#ffffff', 0, [0, 0.78, 0]); for (let i = 0; i < 4; i++) k.R('stripe', 'body', [0, 0.25 + i * 0.36, 0], 0.4, '#e8452c', [0, 0, 20], 0.7); k.S('hook', 'body', [0, 1.5, 0], 0.16, 0.6, '#ffffff', [0, 0, -100], [0, 0.26, 0]); });

// ---------- 50 maps ----------
function rng(seed) { let s = seed * 2654435761 % 4294967296; return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296; }
const MAPS = [];
// scatter: [model, count, rMin, rMax, sMin, sMax]
function map(name, emoji, skyTop, skyBot, ground, amp, weather, time, scatter) {
  const id = MAPS.length + 1, R = rng(id * 7919), props = [];
  for (const [m, n, r0, r1, s0 = 1, s1 = s0] of scatter) for (let i = 0; i < n; i++) {
    const a = R() * Math.PI * 2, r = r0 + R() * (r1 - r0);
    props.push({ m, x: r3(Math.cos(a) * r), z: r3(Math.sin(a) * r), s: r3(s0 + R() * (s1 - s0)), r: Math.round(R() * 360) });
  }
  if (!MODELS.every(Boolean) || scatter.some(s => !MODELS.find(x => x.name === s[0]))) throw new Error('unknown model in map ' + name);
  MAPS.push({ id, name, emoji, skyTop, skyBot, ground, amp, seed: id * 1.37, weather, time, props });
}
const far = (m, n, s = 1) => [m, n, 19, 26, s, s * 1.5], near = (m, n, s0 = 0.8, s1 = 1.3) => [m, n, 5, 14, s0, s1], sky = n => ['Cloud', n, 4, 20, 0.8, 1.6];
map('Farm', '🚜', '#6fb8ee', '#d9f0ff', '#79c257', 1.2, 'none', 0.45, [['Barn', 1, 9, 10, 1.2], near('Tree', 5), near('Fence', 5, 1, 1), near('Bush', 4), far('Hill', 5), sky(4)]);
map('Moon', '🌙', '#05060f', '#1b1f3a', '#a9aeb8', 0.8, 'none', 0.5, [near('Crater', 8, 0.6, 1.8), near('Rock', 8, 0.5, 1.4), ['Planet', 2, 16, 24, 1, 2], ['Star', 14, 10, 26, 0.5, 1]]);
map('Kitchen Table', '🍽️', '#f7e3c0', '#fbf2df', '#c98f56', 0, 'none', 0.5, [near('Cup', 3, 1.5, 2.5), near('Apple', 3, 1.2, 2), near('Donut', 2, 1.5, 2), near('Cupcake', 2, 1.4, 2), ['Pizza', 1, 8, 9, 2.5]]);
map('Pirate Beach', '🏝️', '#4fb4f0', '#c8f1ff', '#f1dc9a', 0.7, 'none', 0.55, [near('Palm', 7, 0.9, 1.4), near('Rock', 4), ['Chest', 1, 5, 6, 1.3], ['Boat', 1, 11, 12, 1.6], near('Crate', 3), sky(3)]);
map('Candy Land', '🍭', '#f9a8d8', '#fff0f8', '#f7c6e2', 1, 'none', 0.5, [near('Lollipop', 8, 1, 2), near('Candy Cane', 6, 1, 1.8), near('Cupcake', 4, 1.5, 3), near('Donut', 4, 1.5, 2.5), far('Hill', 4), sky(3)]);
map('Dinosaur Valley', '🦕', '#f2a65a', '#ffe3b0', '#8aa550', 1.8, 'none', 0.3, [near('Palm', 6, 1, 1.6), near('Rock', 7, 0.8, 2), near('Bush', 6), far('Mountain', 5), ['Dino', 1, 10, 12, 1.5]]);
map('Castle', '🏰', '#7cc0f0', '#e2f3ff', '#6fb55a', 1, 'none', 0.5, [['Tower', 3, 8, 11, 1.2, 1.6], near('Tree', 5), near('Bush', 5), near('Flower', 6), far('Hill', 5), sky(4)]);
map('City Street', '🏙️', '#7fb2e6', '#dfeeff', '#8b9098', 0, 'none', 0.5, [['Building', 9, 9, 15, 0.9, 1.5], near('Lamp', 5, 1, 1), near('Car', 2, 1, 1), near('Tree', 3), sky(3)]);
map('Underwater Reef', '🐠', '#0b5fa8', '#3fc0d8', '#e6d39a', 1.2, 'none', 0.5, [near('Coral', 9, 0.8, 1.8), near('Seaweed', 10, 0.8, 1.6), near('Rock', 6), ['Fish', 3, 6, 12, 0.8, 1.2], near('Chest', 1)]);
map('Snowy Mountain', '🏔️', '#9cc7ee', '#f2f8ff', '#f4f8fc', 1.6, 'snow', 0.5, [near('Pine', 9, 0.8, 1.5), near('Snowman', 2), near('Rock', 4), far('Mountain', 6), near('Igloo', 1)]);
map('Forest', '🌲', '#6aa9d8', '#d6ecd8', '#4f8f45', 1.4, 'none', 0.4, [near('Pine', 10, 0.9, 1.7), near('Tree', 7, 0.9, 1.5), near('Mushroom', 5), near('Bush', 5), near('Rock', 3)]);
map('Desert', '🏜️', '#f0b860', '#ffe9b8', '#e9c57e', 1.5, 'none', 0.55, [near('Cactus', 9, 0.8, 1.6), near('Rock', 7, 0.6, 1.6), far('Mountain', 4), far('Hill', 2)]);
map('Jungle', '🦜', '#5fb89a', '#d8f5c8', '#3f8f3f', 1.3, 'rain', 0.45, [near('Palm', 9, 1, 1.7), near('Bush', 9, 0.9, 1.6), near('Flower', 6), near('Tree', 4, 1.2, 1.8), near('Rock', 3)]);
map('Backyard', '🏡', '#77bdf0', '#e3f4ff', '#7ac85c', 0.3, 'none', 0.5, [['House', 1, 10, 11, 1.3], near('Fence', 7, 1, 1), near('Tree', 2), near('Flower', 7), near('Ball', 2), sky(4)]);
map('Playground', '🛝', '#77bdf0', '#e3f4ff', '#d9b77a', 0.2, 'none', 0.5, [near('Ball', 4, 0.8, 1.6), near('Crate', 4), near('Tree', 4), near('Fence', 5, 1, 1), near('Bush', 4), sky(3)]);
map('Space Station', '🛰️', '#02030a', '#141833', '#6d7684', 0, 'none', 0.5, [near('Crate', 6, 0.8, 1.6), ['Rocket', 2, 9, 12, 1.4], near('Lamp', 5, 1, 1), ['Planet', 3, 16, 24, 1, 2.2], ['Star', 14, 10, 26, 0.5, 1]]);
map('Mars', '🔴', '#e8a071', '#f7d2a8', '#c8643c', 1.5, 'none', 0.5, [near('Rock', 12, 0.6, 2), near('Crater', 6, 0.7, 1.6), far('Mountain', 4), ['Rocket', 1, 9, 10, 1.3]]);
map('North Pole', '🎅', '#1a2a5a', '#7fa6d8', '#f4f8fc', 0.6, 'snow', 0.9, [near('Igloo', 2), near('Pine', 6), near('Snowman', 3), near('Candy Cane', 6, 1, 1.6), ['Star', 10, 10, 26, 0.5, 1]]);
map('Pumpkin Patch', '🎃', '#f29a4a', '#ffe0a8', '#8a7a3a', 0.6, 'none', 0.25, [near('Apple', 12, 1.2, 2.2), near('Fence', 6, 1, 1), near('Tree', 4), ['Barn', 1, 11, 12, 1.1], near('Bush', 4)]);
map('Spooky Hill', '👻', '#1a1030', '#4a3a6a', '#4a5a48', 1.6, 'clouds', 0.92, [near('Tree', 6, 0.9, 1.5), near('Rock', 8, 0.5, 1.2), near('Fence', 5, 1, 1), ['Tower', 1, 11, 12, 1.4], near('Mushroom', 4)]);
map('Meadow', '🌼', '#77bdf0', '#e8f7ff', '#86cf62', 0.9, 'none', 0.5, [near('Flower', 16, 0.8, 1.5), near('Bush', 5), near('Tree', 3), far('Hill', 5), sky(5)]);
map('Campsite', '⛺', '#27386e', '#e58a5a', '#5f8f4a', 0.9, 'none', 0.82, [near('Tent', 2), near('Pine', 9, 0.9, 1.6), near('Rock', 4), near('Crate', 2), near('Lamp', 1)]);
map('Mushroom Forest', '🍄', '#8a6ad0', '#e8d8ff', '#5f9a6a', 1.1, 'none', 0.45, [near('Mushroom', 14, 0.8, 3.5), near('Bush', 5), near('Flower', 6), near('Rock', 3)]);
map('Volcano', '🌋', '#5a2a2a', '#f08a4a', '#5a4a44', 1.4, 'none', 0.3, [far('Mountain', 6, 1.2), near('Rock', 12, 0.6, 2), near('Cactus', 2), near('Star', 0)]);
map('Island', '🏝️', '#4fb4f0', '#d0f4ff', '#f1dc9a', 0.4, 'clouds', 0.5, [near('Palm', 6), near('Rock', 4), near('Bush', 3), ['Boat', 1, 12, 13, 1.4], near('Crate', 2)]);
map('Lake', '🦆', '#77bdf0', '#e3f4ff', '#5fa8d8', 0.2, 'none', 0.5, [near('Rock', 6), near('Bush', 6), ['Tree', 6, 10, 14, 1, 1.5], ['Boat', 1, 8, 9, 1], ['Duck', 2, 5, 8, 0.9], far('Hill', 5)]);
map('Race Track', '🏁', '#77bdf0', '#e3f4ff', '#6b7078', 0, 'none', 0.5, [near('Fence', 10, 1, 1), ['Car', 2, 6, 9, 1], ['Truck', 1, 9, 11, 1], near('Crate', 4), near('Lamp', 3), sky(3)]);
map('Toy Room', '🧸', '#f4c7a0', '#fdf0dc', '#e0a868', 0, 'none', 0.5, [near('Ball', 5, 0.8, 1.8), near('Crate', 5, 0.8, 1.6), near('Chair', 2, 1.2, 1.2), ['Table', 1, 9, 10, 1.3], near('Star', 3), ['Rocket', 1, 8, 9, 1]]);
map('Bedroom', '🛏️', '#3a4a8a', '#c8b8e8', '#b98a5a', 0, 'none', 0.85, [['Bed', 1, 8, 9, 1.4], near('Lamp', 2), near('Chair', 1), near('Chest', 1), near('Ball', 2), ['Star', 8, 10, 22, 0.5, 0.9]]);
map('Picnic', '🧺', '#77bdf0', '#e8f7ff', '#86cf62', 0.5, 'none', 0.5, [near('Apple', 3, 1.2, 1.6), near('Cupcake', 2, 1.2, 1.6), near('Donut', 2, 1.2, 1.6), near('Tree', 4), near('Flower', 8), sky(4)]);
map('Garden', '🌷', '#8cc8f2', '#eaf8ff', '#6fb85a', 0.3, 'none', 0.5, [near('Flower', 18, 0.9, 1.8), near('Bush', 6), near('Fence', 6, 1, 1), near('Carrot', 6, 1, 1.5), sky(3)]);
map('Orchard', '🍎', '#8cc8f2', '#eaf8ff', '#7ac85c', 0.6, 'none', 0.5, [near('Tree', 12, 0.9, 1.4), near('Apple', 8, 0.8, 1.2), near('Crate', 3), near('Fence', 4, 1, 1), sky(3)]);
map('Rainy Day', '🌧️', '#6a7a8a', '#b8c4cc', '#5f9a5a', 0.6, 'rain', 0.5, [near('Tree', 5), near('Bush', 5), ['House', 1, 10, 11, 1.2], near('Lamp', 2), sky(8)]);
map('Sunset Hills', '🌇', '#5a3a8a', '#f7a05a', '#7a9a4a', 1.8, 'none', 0.2, [near('Tree', 5), near('Bush', 5), far('Hill', 8), near('Flower', 5), sky(4)]);
map('Night City', '🌃', '#070a1e', '#2a2f5a', '#4a4f5a', 0, 'none', 0.95, [['Building', 10, 9, 15, 0.9, 1.6], near('Lamp', 7, 1, 1), near('Car', 2, 1, 1), ['Star', 12, 12, 26, 0.5, 0.9]]);
map('Fairy Garden', '🧚', '#b89af0', '#f7e8ff', '#7ad0a0', 0.8, 'none', 0.45, [near('Mushroom', 8, 0.8, 2.4), near('Flower', 12, 1, 2.2), near('Star', 5, 0.5, 0.8), near('Bush', 4)]);
map('Robot Factory', '🏭', '#8a98a8', '#d0d8e0', '#7a808a', 0, 'none', 0.5, [near('Crate', 10, 0.8, 1.8), ['Building', 4, 11, 15, 1, 1.3], near('Lamp', 4), ['Robot', 2, 6, 9, 1]]);
map('Ice Land', '🧊', '#7ad0f0', '#eafaff', '#cfeefa', 1, 'snow', 0.5, [near('Igloo', 2), near('Rock', 5), far('Mountain', 5), ['Penguin', 3, 5, 9, 0.9]]);
map('Swamp', '🐸', '#5a7a5a', '#b8c8a0', '#4a6a3a', 0.5, 'clouds', 0.4, [near('Seaweed', 10, 1, 2), near('Mushroom', 5), near('Tree', 5), near('Rock', 4), ['Frog', 2, 5, 8, 1]]);
map('Canyon', '🏜️', '#6ab0e8', '#f7d8a8', '#c8804a', 2.2, 'none', 0.55, [near('Rock', 12, 0.8, 2.6), near('Cactus', 5), far('Mountain', 7, 1.1)]);
map('Village', '🏘️', '#77bdf0', '#e3f4ff', '#79c257', 0.5, 'none', 0.5, [['House', 5, 8, 14, 1, 1.3], near('Tree', 5), near('Fence', 5, 1, 1), near('Flower', 6), far('Hill', 4), sky(4)]);
map('Harbor', '⚓', '#5aa8e0', '#d8f0ff', '#4a90c8', 0.2, 'none', 0.5, [['Boat', 4, 7, 13, 1, 1.5], near('Crate', 6), ['House', 2, 11, 14, 1.1], near('Lamp', 3), sky(4)]);
map('Zoo', '🦁', '#77bdf0', '#e3f4ff', '#8ac86a', 0.3, 'none', 0.5, [near('Fence', 10, 1, 1), near('Tree', 5), near('Rock', 4), ['Penguin', 1, 6, 9, 1], ['Cow', 1, 6, 9, 1], ['Sheep', 1, 6, 9, 1], sky(3)]);
map('Circus', '🎪', '#3a4ab0', '#f7c0d0', '#e0a050', 0, 'none', 0.6, [['Tent', 3, 9, 12, 2, 3], near('Ball', 6, 0.8, 1.8), near('Star', 6, 0.6, 1), near('Crate', 4), near('Lollipop', 4)]);
map('Birthday Party', '🎂', '#f7b0d0', '#fff4d8', '#f7d98a', 0, 'none', 0.5, [near('Cupcake', 6, 1.2, 2.5), near('Ball', 6, 0.7, 1.4), near('Star', 6, 0.6, 1), ['Table', 1, 7, 8, 1.3], near('Lollipop', 5), near('Donut', 3, 1, 1.6)]);
map('Sandbox', '🏖️', '#77bdf0', '#e8f7ff', '#ecd9a0', 0.9, 'none', 0.5, [near('Ball', 3), near('Crate', 3), ['Tower', 2, 7, 10, 0.5, 0.7], near('Rock', 4, 0.4, 0.8), near('Truck', 1), sky(3)]);
map('Cloud Kingdom', '☁️', '#6ab8f7', '#f7fbff', '#ffffff', 1.4, 'clouds', 0.5, [['Cloud', 14, 5, 20, 0.8, 2], ['Tower', 2, 9, 12, 1.2, 1.5], near('Star', 6, 0.6, 1)]);
map('Rainbow Hills', '🌈', '#7ab8f7', '#fde8f4', '#8ad66a', 2, 'none', 0.5, [far('Hill', 8), near('Flower', 12, 1, 2), near('Lollipop', 4), near('Bush', 5), sky(5)]);
map('Alien Planet', '👽', '#3a1a5a', '#b05ac8', '#4ac8a0', 1.5, 'none', 0.5, [near('Mushroom', 7, 1, 3.5), near('Coral', 7, 1, 2.2), near('Crater', 4), ['Planet', 3, 16, 24, 1, 2.2], near('Rock', 4)]);
map('Blank Stage', '⬜', '#dfe6ee', '#f7f9fc', '#f1ede4', 0, 'none', 0.5, []);


// ---------- build kit: 44 prop designs, 10 walls, 10 floors, 10 ceilings, 10 roofs. The app makes each in 10 colors. ----------
// Colors: 'A' is the chosen color, 'B' is its darker partner. Anything else is fixed.
const KIT = [];
function kit(kind, name, cat, emoji, build) { model(name, cat, emoji, build); KIT.push({ ...MODELS.pop(), kind }); }
const prop = (name, cat, emoji, build) => kit('prop', name, cat, emoji, build);
const WOOD = '#7a4a25', GOLD = '#f7d23e', GLASS = '#9fd3ee', LEAF = '#4fa046', CREAM = '#f3ead8', DARK = '#3a4656';
// Home
prop('Stool', 'Home', '🪑', k => { k.B('body', null, [0, 0.5, 0], [0.7, 0.18, 0.7], 'A'); for (let i = 0; i < 3; i++) k.S('leg', 'body', [Math.cos(i * 2.1) * 0.22, -0.25, Math.sin(i * 2.1) * 0.22], 0.08, 0.5, 'B'); });
prop('Armchair', 'Home', '🛋️', k => { k.X('body', null, [0, 0.4, 0], [1, 0.5, 0.9], 'A'); k.X('back', 'body', [0, 0.55, -0.35], [1, 0.8, 0.25], 'A'); for (const s of [1, -1]) k.S('arm', 'body', [s * 0.5, 0.3, 0.05], 0.22, 0.9, 'B', [90, 0, 0]); });
prop('Sofa', 'Home', '🛋️', k => { k.X('body', null, [0, 0.4, 0], [2.4, 0.5, 0.9], 'A'); k.X('back', 'body', [0, 0.55, -0.35], [2.4, 0.8, 0.25], 'A'); for (const s of [1, -1]) { k.S('arm', 'body', [s * 1.2, 0.3, 0.05], 0.22, 0.9, 'B', [90, 0, 0]); k.B('cushion', 'body', [s * 0.55, 0.3, 0.05], [0.95, 0.25, 0.7], 'B'); } });
prop('Round Table', 'Home', '🪵', k => { k.B('body', null, [0, 0.8, 0], [1.6, 0.16, 1.6], 'A'); k.S('leg', 'body', [0, -0.4, 0], 0.16, 0.8, 'B'); k.B('foot', 'body', [0, -0.76, 0], [0.8, 0.1, 0.8], 'B'); });
prop('Shelf', 'Home', '📚', k => { k.X('body', null, [0, 1, 0], [1.4, 2, 0.5], 'A'); for (const y of [-0.5, 0.1, 0.7]) { k.X('gap', 'body', [0, y, 0.06], [1.2, 0.45, 0.45], 'B'); k.X('book', 'body', [-0.35, y - 0.03, 0.12], [0.14, 0.38, 0.3], '#e8452c'); k.X('book', 'body', [-0.18, y - 0.05, 0.12], [0.14, 0.34, 0.3], '#2f6fd1'); k.X('book', 'body', [0, y - 0.03, 0.12], [0.14, 0.38, 0.3], GOLD); } });
prop('Cupboard', 'Home', '🚪', k => { k.X('body', null, [0, 0.9, 0], [1.3, 1.8, 0.6], 'A'); for (const s of [1, -1]) { k.X('door', 'body', [s * 0.32, 0, 0.3], [0.58, 1.6, 0.08], 'B'); k.D('knob', 'body', [s * 0.1, 0, 0.36], 0.1, GOLD); } });
prop('Floor Lamp', 'Home', '💡', k => { k.S('body', null, [0, 0, 0], 0.07, 1.7, DARK, 0, [0, 0.85, 0]); k.C('shade', 'body', [0, 1.8, 0], 0.8, 0.6, 'A'); k.B('base', 'body', [0, 0.05, 0], [0.5, 0.12, 0.5], DARK); });
prop('Vase', 'Home', '🏺', k => { k.B('body', null, [0, 0.4, 0], [0.6, 0.8, 0.6], 'A'); k.S('neck', 'body', [0, 0.45, 0], 0.16, 0.3, 'A'); k.R('rim', 'body', [0, 0.6, 0], 0.4, 'B'); k.B('flower', 'body', [0, 0.85, 0], [0.3, 0.3, 0.3], '#f47fb0'); });
prop('Clock', 'Home', '🕰️', k => { k.B('body', null, [0, 1.6, 0], [0.9, 0.9, 0.2], 'A'); k.D('face', 'body', [0, 0, 0.08], [0.7, 0.7, 0.1], CREAM); k.S('hand', 'face', [0, 0, 0.05], 0.03, 0.3, '#222222', 0, [0, 0.12, 0]); k.S('hand', 'face', [0, 0, 0.05], 0.03, 0.22, '#222222', [0, 0, -100], [0, 0.09, 0]); });
// Outdoor
prop('Bench', 'Outdoor', '🪑', k => { k.X('body', null, [0, 0.5, 0], [2, 0.14, 0.6], 'A'); k.X('back', 'body', [0, 0.45, -0.28], [2, 0.5, 0.1], 'A'); for (const s of [1, -1]) k.X('leg', 'body', [s * 0.8, -0.25, 0], [0.14, 0.5, 0.5], 'B'); });
prop('Sign', 'Outdoor', '🪧', k => { k.S('body', null, [0, 0, 0], 0.08, 1.4, WOOD, 0, [0, 0.7, 0]); k.X('board', 'body', [0, 1.3, 0.06], [1.2, 0.7, 0.12], 'A'); k.X('line', 'board', [0, 0.1, 0.07], [0.8, 0.08, 0.04], 'B'); k.X('line', 'board', [0, -0.1, 0.07], [0.6, 0.08, 0.04], 'B'); });
prop('Mailbox', 'Outdoor', '📫', k => { k.S('body', null, [0, 0, 0], 0.08, 1, WOOD, 0, [0, 0.5, 0]); k.S('box', 'body', [0, 1.1, 0], 0.3, 0.9, 'A', [90, 0, 0]); k.X('flag', 'box', [0.32, 0.1, 0.2], [0.05, 0.3, 0.14], 'B'); });
prop('Barrel', 'Outdoor', '🛢️', k => { k.S('body', null, [0, 0.55, 0], 0.5, 1.1, 'A'); for (const y of [-0.28, 0.28]) k.R('band', 'body', [0, y, 0], 1.02, 'B', 0, 0.4); });
prop('Well', 'Outdoor', '⛲', k => { k.R('body', null, [0, 0.35, 0], 1.6, 'A', 0, 2.2); k.D('water', 'body', [0, 0.1, 0], [1, 0.1, 1], '#2f9fe0'); for (const s of [1, -1]) k.S('post', 'body', [s * 0.7, 0.9, 0], 0.07, 1.4, WOOD); k.C('roof', 'body', [0, 1.9, 0], 2, 0.8, 'B'); });
prop('Bridge', 'Outdoor', '🌉', k => { k.X('body', null, [0, 0.5, 0], [3.4, 0.2, 1.4], 'A'); for (const s of [1, -1]) { k.X('ramp', 'body', [s * 2, -0.22, 0], [1, 0.2, 1.4], 'A', [0, 0, s * -28]); for (const z of [1, -1]) k.S('post', 'body', [s * 1.5, 0.35, z * 0.62], 0.07, 0.6, 'B'); } for (const z of [1, -1]) k.S('rail', 'body', [0, 0.62, z * 0.62], 0.06, 3.1, 'B', [0, 0, 90]); });
prop('Pillar', 'Outdoor', '🏛️', k => { k.S('body', null, [0, 1.5, 0], 0.5, 3, 'A'); k.X('top', 'body', [0, 1.5, 0], [0.9, 0.25, 0.9], 'B'); k.X('base', 'body', [0, -1.4, 0], [0.9, 0.25, 0.9], 'B'); });
// Garden
prop('Potted Plant', 'Garden', '🪴', k => { k.C('body', null, [0, 0.3, 0], 0.7, 0.6, 'A', [180, 0, 0]); k.R('rim', 'body', [0, 0.28, 0], 0.78, 'B', 0, 0.6); for (const a of [-30, 0, 30]) k.B('leaf', 'body', [0, 0.3, 0], [0.22, 0.7, 0.12], LEAF, [0, 0, a], [0, 0.35, 0]); });
prop('Tulip', 'Garden', '🌷', k => { k.S('body', null, [0, 0, 0], 0.06, 0.9, LEAF, 0, [0, 0.45, 0]); k.B('bloom', 'body', [0, 1, 0], [0.34, 0.42, 0.34], 'A'); for (const s of [1, -1]) k.B('petal', 'bloom', [s * 0.1, 0.1, 0], [0.2, 0.36, 0.3], 'B', [0, 0, s * -14]); k.B('leaf', 'body', [0.12, 0.35, 0], [0.12, 0.5, 0.1], LEAF, [0, 0, -25]); });
prop('Round Tree', 'Garden', '🌳', k => { k.S('body', null, [0, 0, 0], 0.32, 1.5, WOOD, 0, [0, 0.7, 0]); k.B('leaves', 'body', [0, 2, 0], 2, 'A'); k.B('leaves', 'leaves', [0.55, 0.5, 0.3], 0.9, 'B'); });
prop('Tall Tree', 'Garden', '🌲', k => { k.S('body', null, [0, 0, 0], 0.26, 1.2, WOOD, 0, [0, 0.55, 0]); k.C('leaves', 'body', [0, 1.6, 0], 1.5, 1.6, 'A'); k.C('leaves', 'body', [0, 2.5, 0], 1.1, 1.4, 'B'); k.C('leaves', 'body', [0, 3.3, 0], 0.7, 1.1, 'A'); });
prop('Big Mushroom', 'Garden', '🍄', k => { k.S('body', null, [0, 0, 0], 0.4, 1.2, CREAM, 0, [0, 0.55, 0]); k.B('cap', 'body', [0, 1.2, 0], [1.8, 0.9, 1.8], 'A'); [[0.4, 0.33, 0.4], [-0.45, 0.28, 0.1], [0, 0.42, -0.3]].forEach(p => k.D('spot', 'cap', p, [0.3, 0.14, 0.3], 'B')); });
prop('Pond', 'Garden', '💧', k => { k.B('body', null, [0, 0.03, 0], [3.4, 0.12, 2.6], 'A'); k.B('shine', 'body', [0.4, 0.02, 0.2], [1.2, 0.12, 0.7], 'B'); k.B('rock', 'body', [-1.5, 0.1, 0.6], [0.6, 0.4, 0.5], '#8d939c'); });
// Food
prop('Cake', 'Food', '🎂', k => { k.S('body', null, [0, 0.3, 0], 0.7, 0.6, CREAM); k.B('icing', 'body', [0, 0.28, 0], [1.44, 0.2, 1.44], 'A'); for (let i = 0; i < 5; i++) k.D('drop', 'icing', [Math.cos(i * 1.26) * 0.5, 0.12, Math.sin(i * 1.26) * 0.5], 0.2, 'B'); k.S('candle', 'icing', [0, 0.25, 0], 0.04, 0.3, GOLD); });
prop('Ice Cream', 'Food', '🍦', k => { k.C('body', null, [0, 0.45, 0], 0.5, 0.9, '#e2b56b', [180, 0, 0]); k.B('scoop', 'body', [0, 0.55, 0], 0.62, 'A'); k.B('scoop', 'body', [0, 0.95, 0], 0.5, 'B'); k.D('cherry', 'body', [0, 1.25, 0], 0.16, '#d6312b'); });
prop('Candy', 'Food', '🍬', k => { k.B('body', null, [0, 0.25, 0], [0.6, 0.45, 0.45], 'A'); for (const s of [1, -1]) k.C('wrap', 'body', [s * 0.42, 0, 0], 0.4, 0.35, 'B', [0, 0, s * 90]); });
prop('Fruit', 'Food', '🍑', k => { k.B('body', null, [0, 0.35, 0], [0.7, 0.66, 0.7], 'A'); k.S('stem', 'body', [0, 0.32, 0], 0.05, 0.2, WOOD, [0, 0, 10], [0, 0.08, 0]); k.B('leaf', 'stem', [0.1, 0.16, 0], [0.26, 0.05, 0.14], LEAF); });
prop('Bottle', 'Food', '🍾', k => { k.S('body', null, [0, 0.4, 0], 0.34, 0.8, 'A'); k.S('neck', 'body', [0, 0.55, 0], 0.14, 0.4, 'A'); k.D('cap', 'body', [0, 0.78, 0], [0.18, 0.1, 0.18], 'B'); k.X('label', 'body', [0, 0, 0.15], [0.26, 0.3, 0.06], CREAM); });
// Toys
prop('Balloon', 'Toys', '🎈', k => { k.S('body', null, [0, 0, 0], 0.02, 2.2, '#c9ced6', 0, [0, 1.1, 0]); k.B('ball', 'body', [0, 2.6, 0], [0.8, 0.95, 0.8], 'A'); k.C('knot', 'body', [0, 2.12, 0], 0.14, 0.14, 'B'); });
prop('Present', 'Toys', '🎁', k => { k.X('body', null, [0, 0.4, 0], [0.9, 0.8, 0.9], 'A'); k.X('ribbon', 'body', [0, 0, 0], [0.94, 0.84, 0.18], 'B'); k.X('ribbon', 'body', [0, 0, 0], [0.18, 0.84, 0.94], 'B'); for (const s of [1, -1]) k.R('bow', 'body', [s * 0.16, 0.5, 0], 0.34, 'B', [90, 0, s * 20]); });
prop('Block Tower', 'Toys', '🧱', k => { k.X('body', null, [0, 0.3, 0], [0.6, 0.6, 0.6], 'A'); k.X('block', 'body', [0.05, 0.6, 0], [0.55, 0.55, 0.55], 'B', [0, 20, 0]); k.X('block', 'body', [0, 1.15, 0], [0.5, 0.5, 0.5], 'A', [0, -15, 0]); k.C('top', 'body', [0, 1.65, 0], 0.5, 0.5, 'B'); });
prop('Drum', 'Toys', '🥁', k => { k.S('body', null, [0, 0.35, 0], 0.5, 0.7, 'A'); for (const y of [-0.22, 0.22]) k.R('rim', 'body', [0, y, 0], 1.02, 'B', 0, 0.4); k.D('skin', 'body', [0, 0.27, 0], [0.86, 0.1, 0.86], CREAM); for (const s of [1, -1]) k.S('stick', 'body', [s * 0.2, 0.42, 0.1], 0.03, 0.6, WOOD, [70, s * 20, 0]); });
prop('Spinning Top', 'Toys', '🪀', k => { k.C('body', null, [0, 0.35, 0], 0.8, 0.7, 'A', [180, 0, 0]); k.B('lid', 'body', [0, 0.3, 0], [0.8, 0.2, 0.8], 'B'); k.S('handle', 'body', [0, 0.5, 0], 0.05, 0.4, WOOD); });
prop('Beach Ball', 'Toys', '🏐', k => { k.B('body', null, [0, 0.45, 0], 0.9, 'A'); k.R('stripe', 'body', [0, 0, 0], 0.94, CREAM, 0, 0.5); k.R('stripe', 'body', [0, 0, 0], 0.94, 'B', [90, 0, 0], 0.5); });
// Town
prop('Traffic Cone', 'Town', '🚧', k => { k.C('body', null, [0, 0.45, 0], 0.5, 0.9, 'A'); k.X('base', 'body', [0, -0.42, 0], [0.7, 0.08, 0.7], 'B'); k.R('stripe', 'body', [0, 0, 0], 0.36, CREAM, 0, 0.5); });
prop('Hydrant', 'Town', '🚒', k => { k.S('body', null, [0, 0.4, 0], 0.36, 0.8, 'A'); k.B('cap', 'body', [0, 0.42, 0], [0.4, 0.24, 0.4], 'B'); for (const s of [1, -1]) k.S('side', 'body', [s * 0.2, 0.1, 0], 0.12, 0.2, 'B', [0, 0, 90]); k.B('base', 'body', [0, -0.38, 0], [0.5, 0.1, 0.5], 'B'); });
prop('Trash Can', 'Town', '🗑️', k => { k.S('body', null, [0, 0.45, 0], 0.5, 0.9, 'A'); k.B('lid', 'body', [0, 0.45, 0], [0.6, 0.18, 0.6], 'B'); k.D('knob', 'lid', [0, 0.1, 0], 0.12, 'B'); });
prop('Flag', 'Town', '🚩', k => { k.S('body', null, [0, 0, 0], 0.05, 2.6, '#c9ced6', 0, [0, 1.3, 0]); k.X('cloth', 'body', [0.5, 2.25, 0], [0.9, 0.6, 0.06], 'A'); k.X('stripe', 'cloth', [0, 0, 0.01], [0.92, 0.18, 0.08], 'B'); k.D('ball', 'body', [0, 2.65, 0], 0.14, GOLD); });
prop('Street Light', 'Town', '🏮', k => { k.S('body', null, [0, 0, 0], 0.09, 2.8, 'A', 0, [0, 1.4, 0]); k.S('arm', 'body', [0, 2.75, 0], 0.07, 0.7, 'A', [0, 0, -90], [0, 0.3, 0]); k.B('lamp', 'body', [0.65, 2.6, 0], [0.4, 0.3, 0.4], '#fff3b0'); k.B('base', 'body', [0, 0.06, 0], [0.4, 0.14, 0.4], 'B'); });
prop('Little Car', 'Town', '🚙', k => { k.X('body', null, [0, 0.45, 0], [1, 0.45, 1.9], 'A'); k.X('cabin', 'body', [0, 0.4, -0.1], [0.88, 0.42, 0.95], GLASS); for (const s of [1, -1]) for (const z of [0.6, -0.6]) k.S('wheel', 'body', [s * 0.52, -0.18, z], 0.25, 0.22, '#2b2b2b', [0, 0, 90]); k.X('bumper', 'body', [0, -0.1, 0.95], [1.04, 0.14, 0.1], 'B'); });
// Treasure
prop('Gem', 'Treasure', '💎', k => { k.C('body', null, [0, 0.25, 0], 0.6, 0.5, 'A', [180, 0, 0]); k.C('top', 'body', [0, 0.38, 0], 0.6, 0.3, 'B'); });
prop('Crown', 'Treasure', '👑', k => { k.R('body', null, [0, 0.2, 0], 0.8, 'A', 0, 1.6); for (let i = 0; i < 5; i++) { const a = i * 1.257; k.C('spike', 'body', [Math.cos(a) * 0.29, 0.3, Math.sin(a) * 0.29], 0.2, 0.36, 'A'); k.D('jewel', 'body', [Math.cos(a) * 0.4, 0, Math.sin(a) * 0.4], 0.1, 'B'); } });
prop('Key', 'Treasure', '🗝️', k => { k.R('body', null, [0, 0.9, 0], 0.5, 'A', [90, 0, 0]); k.S('stem', 'body', [0, -0.2, 0], 0.07, 0.8, 'A', 0, [0, -0.4, 0]); for (const y of [-0.75, -0.95]) k.X('tooth', 'body', [0.14, y, 0], [0.22, 0.1, 0.1], 'B'); });
prop('Coin Stack', 'Treasure', '🪙', k => { k.B('body', null, [0, 0.06, 0], [0.6, 0.12, 0.6], 'A'); for (let i = 1; i < 5; i++) k.B('coin', 'body', [(i % 2) * 0.05, i * 0.11, (i % 3) * 0.03], [0.6, 0.12, 0.6], i % 2 ? 'B' : 'A'); });
prop('Potion', 'Treasure', '🧪', k => { k.B('body', null, [0, 0.35, 0], 0.7, GLASS); k.B('juice', 'body', [0, -0.06, 0], [0.6, 0.5, 0.6], 'A'); k.S('neck', 'body', [0, 0.4, 0], 0.12, 0.3, GLASS); k.D('cork', 'body', [0, 0.6, 0], [0.16, 0.14, 0.16], 'B'); });
// Walls: 4 wide, 3 tall, 0.3 thick
const wall = (name, emoji, build) => kit('wall', name, 'Walls', emoji, build), W = (k, c = 'A', h = 3) => k.X('body', null, [0, h / 2, 0], [4, h, 0.3], c);
wall('Plain Wall', '🟥', k => W(k));
wall('Brick Wall', '🧱', k => { W(k, 'B'); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) k.X('brick', 'body', [-1.3 + c * 1.3 + (r % 2 ? 0.3 : -0.3), -1.1 + r * 0.74, 0], [1.15, 0.62, 0.38], 'A'); });
wall('Plank Wall', '🪵', k => { W(k, 'B'); for (let i = 0; i < 5; i++) k.X('plank', 'body', [-1.6 + i * 0.8, 0, 0], [0.72, 2.96, 0.36], 'A'); });
wall('Window Wall', '🪟', k => { W(k); k.X('frame', 'body', [0, 0.25, 0], [1.7, 1.5, 0.38], CREAM); k.X('glass', 'frame', [0, 0, 0], [1.4, 1.2, 0.42], GLASS); k.X('sill', 'frame', [0, -0.75, 0.1], [1.9, 0.12, 0.5], 'B'); });
wall('Door Wall', '🚪', k => { W(k); k.X('door', 'body', [0, -0.35, 0], [1.2, 2.3, 0.4], 'B'); for (const z of [1, -1]) k.D('knob', 'door', [0.4, 0, z * 0.22], 0.14, GOLD); });
wall('Half Wall', '▬', k => { W(k, 'A', 1.2); k.X('cap', 'body', [0, 0.62, 0], [4.1, 0.14, 0.44], 'B'); });
wall('Arch Wall', '⛩️', k => { k.X('body', null, [0, 2.6, 0], [4, 0.8, 0.3], 'A'); for (const s of [1, -1]) k.X('side', 'body', [s * 1.5, -1.5, 0], [1, 2.2, 0.3], 'A'); k.X('key', 'body', [0, -0.3, 0], [0.5, 0.4, 0.36], 'B'); });
wall('Striped Wall', '🟰', k => { W(k); for (const y of [-0.9, 0, 0.9]) k.X('stripe', 'body', [0, y, 0], [4.02, 0.3, 0.34], 'B'); });
wall('Dotted Wall', '🔵', k => { W(k); for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) k.D('dot', 'body', [-1.2 + c * 1.2, -0.6 + r * 1.2, 0], [0.5, 0.5, 0.4], 'B'); });
wall('Post Wall', '🚧', k => { k.S('body', null, [0, 0, 0], 0.16, 3, 'A', 0, [0, 1.5, 0]); for (const x of [-1.9, -0.95, 0.95, 1.9]) k.S('post', 'body', [x, 0, 0], 0.16, 3, 'A', 0, [0, 1.5, 0]); for (const y of [0.7, 2.2]) k.S('rail', 'body', [0, y, 0], 0.1, 4, 'B', [0, 0, 90]); });
// Floors and ceilings: 4 x 4. Decorations sit on top of a floor and hang under a ceiling.
const flat = (kind, y, d) => [
  ['Plain', '⬜', k => { }],
  ['Checker', '🏁', k => { for (const [x, z] of [[-1, -1], [1, 1]]) k.L('tile', 'body', [x, d * 0.02, z], [1.98, 0.12, 1.98], 'B'); }],
  ['Plank', '🪵', k => { for (let i = 0; i < 5; i += 2) k.L('plank', 'body', [-1.6 + i * 0.8, d * 0.02, 0], [0.76, 0.12, 3.98], 'B'); }],
  ['Tile', '🔲', k => { for (let x = 0; x < 3; x++) for (let z = 0; z < 3; z++) k.L('tile', 'body', [-1.3 + x * 1.3, d * 0.03, -1.3 + z * 1.3], [1.1, 0.1, 1.1], 'B'); }],
  ['Striped', '🟰', k => { for (const z of [-1.2, 0, 1.2]) k.L('stripe', 'body', [0, d * 0.02, z], [3.98, 0.12, 0.5], 'B'); }],
  ['Dotted', '🔵', k => { for (const x of [-1, 1]) for (const z of [-1, 1]) k.B('dot', 'body', [x, d * 0.03, z], [0.9, 0.1, 0.9], 'B'); }],
  ['Border', '🖼️', k => { k.L('inner', 'body', [0, d * 0.02, 0], [3.2, 0.12, 3.2], 'B'); }],
  ['Round', '⚪', null],
  kind === 'floor' ? ['Rug', '🧶', k => { k.B('rug', 'body', [0, 0.04, 0], [3, 0.1, 2.2], 'B'); k.B('middle', 'rug', [0, 0.02, 0], [1.6, 0.1, 1.1], CREAM); }]
    : ['Lamp', '💡', k => { k.S('cord', 'body', [0, -0.3, 0], 0.03, 0.6, DARK); k.C('shade', 'body', [0, -0.65, 0], 0.7, 0.4, 'B'); k.D('bulb', 'body', [0, -0.85, 0], 0.22, '#fff3b0'); }],
  kind === 'floor' ? ['Stone Path', '🪨', k => { [[-1.1, -0.9], [0.2, -1.2], [1.2, -0.2], [-0.3, 0.1], [-1.2, 1], [0.7, 1.1]].forEach(([x, z], i) => k.B('stone', 'body', [x, 0.04, z], [1 + (i % 2) * 0.3, 0.12, 0.9], 'B')); }]
    : ['Beam', '🪵', k => { for (const x of [-1.3, 0, 1.3]) k.X('beam', 'body', [x, -0.18, 0], [0.3, 0.3, 4], 'B'); }],
].forEach(([name, emoji, deco]) => kit(kind, name + (kind === 'floor' ? ' Floor' : ' Ceiling'), kind === 'floor' ? 'Floors' : 'Ceilings', emoji, k => {
  if (deco) { k.L('body', null, [0, y, 0], [4, 0.12, 4], 'A'); deco(k); } else { k.B('body', null, [0, y, 0], [4, 0.14, 4], 'A'); k.B('ring', 'body', [0, d * 0.02, 0], [2.6, 0.14, 2.6], 'B'); }
}));
flat('floor', 0.06, 1); flat('ceiling', 3.06, -1);
// Roofs: sit on top of 3-tall walls and cover a 4 x 4 room
const roof = (name, emoji, build) => kit('roof', name, 'Roofs', emoji, build), base = k => k.L('body', null, [0, 3.08, 0], [4.3, 0.14, 4.3], 'B');
roof('Cone Roof', '🔺', k => { base(k); k.C('top', 'body', [0, 1.2, 0], 5.6, 2.4, 'A'); });
roof('Dome Roof', '🕌', k => { base(k); k.B('top', 'body', [0, 0, 0], [4.6, 3.4, 4.6], 'A'); k.D('tip', 'top', [0, 1.75, 0], 0.3, 'B'); });
roof('Flat Roof', '⬛', k => { k.L('body', null, [0, 3.1, 0], [4.4, 0.2, 4.4], 'A'); for (const s of [1, -1]) { k.X('rim', 'body', [s * 2.1, 0.25, 0], [0.2, 0.4, 4.4], 'B'); k.X('rim', 'body', [0, 0.25, s * 2.1], [4.4, 0.4, 0.2], 'B'); } });
roof('Gable Roof', '🏠', k => { base(k); for (const s of [1, -1]) k.X('side', 'body', [s * 1.15, 0.85, 0], [2.95, 0.22, 4.5], 'A', [0, 0, s * -35]); k.S('ridge', 'body', [0, 1.68, 0], 0.14, 4.6, 'B', [90, 0, 0]); });
roof('Shed Roof', '📐', k => { base(k); k.X('top', 'body', [0, 0.75, 0], [4.7, 0.22, 4.5], 'A', [0, 0, 16]); });
roof('Spire Roof', '🗼', k => { base(k); k.C('top', 'body', [0, 2.6, 0], 3.6, 5.2, 'A'); k.D('tip', 'top', [0, 2.65, 0], 0.26, 'B'); });
roof('Straw Roof', '🛖', k => { base(k); k.B('top', 'body', [0, 0.3, 0], [5, 2.6, 5], 'A'); k.C('cap', 'top', [0, 1.4, 0], 1.6, 1, 'B'); });
roof('Steep Roof', '⛺', k => { base(k); for (const s of [1, -1]) k.X('side', 'body', [s * 0.98, 1.55, 0], [3.7, 0.22, 4.5], 'A', [0, 0, s * -58]); k.S('ridge', 'body', [0, 3.1, 0], 0.12, 4.6, 'B', [90, 0, 0]); });
roof('Barrel Roof', '🛢️', k => { base(k); k.S('top', 'body', [0, 0, 0], 2.1, 5.4, 'A', [90, 0, 0]); });
roof('Pagoda Roof', '🏯', k => { base(k); k.C('low', 'body', [0, 0.6, 0], 5.8, 1.2, 'A'); k.C('high', 'body', [0, 1.5, 0], 3.6, 1.6, 'A'); k.D('tip', 'high', [0, 0.85, 0], 0.26, 'B'); });
const KIT_COLORS = [['Red', '#e8452c', '#a82a1a'], ['Orange', '#f08a2e', '#b85f14'], ['Yellow', '#f7d23e', '#c79a12'], ['Green', '#4fa046', '#2f7a36'], ['Teal', '#39b8a6', '#1f8274'],
  ['Blue', '#2f6fd1', '#1f4a94'], ['Purple', '#8a5cd6', '#5a35a0'], ['Pink', '#f47fb0', '#c2547f'], ['Brown', '#b9773f', '#7a4a25'], ['White', '#f4f1ea', '#c9c4b8']];
writeFileSync(new URL('../data/kit.json', import.meta.url), JSON.stringify({ colors: KIT_COLORS, designs: KIT }));
{ const n = kind => KIT.filter(d => d.kind === kind).length; const props = MODELS.length + n('prop') * 10;
  console.log(`kit: ${n('prop')} prop designs (${props} props with the ${MODELS.length} stock models), ${n('wall')} walls, ${n('floor')} floors, ${n('ceiling')} ceilings, ${n('roof')} roofs, each x10 colors`); }
writeFileSync(new URL('../data/models.json', import.meta.url), JSON.stringify(MODELS));
writeFileSync(new URL('../data/maps.json', import.meta.url), JSON.stringify(MAPS));
const most = MODELS.reduce((a, m) => Math.max(a, m.parts.length), 0);
console.log(`${MODELS.length} models (largest has ${most} pieces), ${MAPS.length} maps`);
