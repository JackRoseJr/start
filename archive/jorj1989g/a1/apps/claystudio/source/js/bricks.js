// 500 toy-brick models, generated from 25 families x colour variants.
// Every part is its own named piece (head, arms, legs, wheels, doors, roof...) so it can
// be moved, turned and resized for each snap in ANIMATE.
const PAL = {
  red: '#c91a09', blue: '#0055bf', yellow: '#f2cd37', green: '#237841', white: '#f4f4f4', black: '#1b2a34',
  orange: '#fe8a18', lime: '#bbe90b', dgray: '#6c6e68', lgray: '#a0a5a9', tan: '#e4cd9e', brown: '#583927',
  dred: '#720e0f', pink: '#fc97ac', purple: '#81007b', azure: '#36aebf', dgreen: '#184632', sblue: '#6074a1',
  dtan: '#958a73', gold: '#dbac34', lblue: '#9fc3e9', magenta: '#c870a0',
};
const CYCLE = ['red', 'blue', 'yellow', 'green', 'white', 'black', 'orange', 'lime', 'azure', 'purple', 'pink', 'tan', 'dgray', 'sblue', 'dred'].map((k) => PAL[k]);
const SKINS = [PAL.yellow, '#f6d7b3', '#d09168', '#a0653e', '#5e3a22'];
const HAIR = [PAL.brown, PAL.black, PAL.yellow, PAL.dred, PAL.orange, PAL.lgray, PAL.tan];

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const P = (n, s, p, z, c, x = {}) => { const d = { n, s, p, z, o: x.o || [0, 0, 0], r: x.r || [0, 0, 0], c, pl: 1 }; if (x.k && x.k.length) d.k = x.k; return d; };

// ---------------------------------------------------------------- figures (20 roles x 10)
function figure(o) {
  const face = [P('eyeL', 'ball', [-0.04, 0.13, 0.095], [0.03, 0.035, 0.02], PAL.black), P('eyeR', 'ball', [0.04, 0.13, 0.095], [0.03, 0.035, 0.02], PAL.black),
    P('mouth', 'smile', [0, 0.08, 0.1], [0.08, 0.015, 0.08], PAL.black, { r: [-90, 0, 0] })];
  if (o.hat) face.push(o.hat);
  const handR = [];
  if (o.acc) handR.push(o.acc);
  return [P('hips', 'block', [0, 0.32, 0], [0.3, 0.07, 0.16], o.legs, { k: [
    P('legL', 'block', [-0.077, -0.03, 0], [0.145, 0.27, 0.16], o.legs, { o: [0, -0.13, 0], k: [P('footL', 'block', [0, -0.27, 0.02], [0.145, 0.04, 0.2], o.shoes || o.legs)] }),
    P('legR', 'block', [0.077, -0.03, 0], [0.145, 0.27, 0.16], o.legs, { o: [0, -0.13, 0], k: [P('footR', 'block', [0, -0.27, 0.02], [0.145, 0.04, 0.2], o.shoes || o.legs)] }),
    P('torso', 'block', [0, 0.035, 0], [0.32, 0.3, 0.16], o.torso, { o: [0, 0.15, 0], k: [
      ...(o.belt ? [P('belt', 'block', [0, 0.02, 0.005], [0.33, 0.04, 0.17], o.belt)] : []),
      ...(o.badge ? [P('badge', 'block', [-0.07, 0.2, 0.085], [0.06, 0.06, 0.01], o.badge)] : []),
      ...(o.pack ? [P('pack', 'brick', [0, 0.15, -0.12], [0.24, 0.26, 0.09], o.pack)] : []),
      P('armL', 'sausage', [-0.195, 0.26, 0], [0.09, 0.25, 0.09], o.arms || o.torso, { o: [-0.01, -0.1, 0], r: [0, 0, -8], k: [
        P('handL', 'ring', [-0.02, -0.24, 0.02], [0.08, 0.03, 0.08], o.skin, { r: [90, 0, 0] })] }),
      P('armR', 'sausage', [0.195, 0.26, 0], [0.09, 0.25, 0.09], o.arms || o.torso, { o: [0.01, -0.1, 0], r: [0, 0, 8], k: [
        P('handR', 'ring', [0.02, -0.24, 0.02], [0.08, 0.03, 0.08], o.skin, { r: [90, 0, 0], k: handR })] }),
      P('neck', 'cyl', [0, 0.3, 0], [0.1, 0.04, 0.1], o.skin, { o: [0, 0.02, 0], k: [
        o.robotHead ? P('head', 'brick', [0, 0.04, 0], [0.2, 0.2, 0.2], o.skin, { o: [0, 0.1, 0], k: face })
          : P('head', 'cyl', [0, 0.04, 0], [0.2, 0.2, 0.2], o.skin, { o: [0, 0.1, 0], k: face })] }),
    ] }),
  ] })];
}
const hair = (c) => P('hair', 'ball', [0, 0.19, -0.01], [0.23, 0.13, 0.22], c);
const cap = (c) => P('cap', 'cyl', [0, 0.2, 0], [0.22, 0.07, 0.22], c, { k: [P('brim', 'block', [0, -0.02, 0.1], [0.18, 0.02, 0.1], c)] });
const helmet = (c) => P('helmet', 'ball', [0, 0.15, 0], [0.27, 0.24, 0.27], c);
const cone = (c, h = 0.3) => P('hat', 'cone', [0, 0.2, 0], [0.26, h, 0.26], c, { o: [0, h / 2, 0] });
const brimHat = (c) => P('hat', 'cyl', [0, 0.22, 0], [0.18, 0.1, 0.18], c, { k: [P('brim', 'cyl', [0, -0.04, 0], [0.36, 0.02, 0.36], c)] });
const crown = (c) => P('crown', 'ring', [0, 0.22, 0], [0.22, 0.05, 0.22], c, { k: [0, 1, 2, 3, 4].map((i) => P('point' + i, 'cone', [Math.sin(i * 1.26) * 0.09, 0.03, Math.cos(i * 1.26) * 0.09], [0.04, 0.06, 0.04], c)) });
const tool = (n, s, z, c, o = [0, 0, 0], r = [0, 0, 0]) => P(n, s, [0, -0.02, 0.0], z, c, { o, r });
const ROLES = [
  ['police', 'Police', '👮', (i, R) => ({ torso: PAL.blue, legs: PAL.black, badge: PAL.gold, hat: cap(i % 2 ? PAL.black : PAL.blue), acc: i % 3 === 0 ? tool('torch', 'cyl', [0.05, 0.16, 0.05], PAL.black, [0, 0, 0.08], [90, 0, 0]) : null })],
  ['fire', 'Firefighter', '🧑‍🚒', (i) => ({ torso: PAL.red, legs: PAL.black, belt: PAL.yellow, hat: helmet(i % 2 ? PAL.red : PAL.yellow), acc: tool('hose', 'sausage', [0.05, 0.3, 0.05], PAL.black, [0, 0, 0.12], [90, 0, 0]) })],
  ['chef', 'Chef', '👩‍🍳', (i) => ({ torso: PAL.white, legs: [PAL.dgray, PAL.black, PAL.blue][i % 3], hat: P('hat', 'cyl', [0, 0.22, 0], [0.22, 0.2, 0.22], PAL.white, { o: [0, 0.08, 0] }), acc: tool('pan', 'cyl', [0.16, 0.03, 0.16], PAL.dgray, [0, 0, 0.1]) })],
  ['astro', 'Astronaut', '🧑‍🚀', (i) => ({ torso: [PAL.white, PAL.red, PAL.blue, PAL.orange][i % 4], legs: PAL.white, pack: PAL.lgray, hat: helmet(PAL.white) })],
  ['pirate', 'Pirate', '🏴‍☠️', (i, R) => ({ torso: i % 2 ? PAL.white : PAL.red, legs: PAL.brown, belt: PAL.black, hat: cone(PAL.black, 0.14), acc: tool('sword', 'block', [0.03, 0.32, 0.015], PAL.lgray, [0, 0.15, 0.03]) })],
  ['knight', 'Knight', '🛡️', (i) => ({ torso: PAL.lgray, legs: PAL.dgray, arms: PAL.dgray, badge: CYCLE[i], hat: P('helmet', 'cyl', [0, 0.16, 0], [0.25, 0.24, 0.25], PAL.lgray, { k: [P('plume', 'sausage', [0, 0.14, 0], [0.04, 0.16, 0.12], CYCLE[i])] }), acc: tool('sword', 'block', [0.03, 0.36, 0.015], PAL.lgray, [0, 0.17, 0.03]) })],
  ['wizard', 'Wizard', '🧙', (i) => ({ torso: [PAL.purple, PAL.blue, PAL.dgreen, PAL.dred, PAL.black][i % 5], legs: [PAL.purple, PAL.blue, PAL.dgreen, PAL.dred, PAL.black][i % 5], hat: cone([PAL.purple, PAL.blue, PAL.dgreen, PAL.dred, PAL.black][i % 5], 0.36), acc: tool('wand', 'cyl', [0.025, 0.28, 0.025], PAL.brown, [0, 0.12, 0.03], [20, 0, 0]) })],
  ['ninja', 'Ninja', '🥷', (i) => ({ torso: [PAL.black, PAL.red, PAL.blue, PAL.green, PAL.white][i % 5], legs: [PAL.black, PAL.red, PAL.blue, PAL.green, PAL.white][i % 5], hat: P('hood', 'ball', [0, 0.12, -0.01], [0.24, 0.26, 0.24], [PAL.black, PAL.red, PAL.blue, PAL.green, PAL.white][i % 5]), acc: tool('sword', 'block', [0.025, 0.34, 0.015], PAL.lgray, [0, 0.16, 0.03]) })],
  ['doctor', 'Doctor', '🧑‍⚕️', (i) => ({ torso: PAL.white, legs: PAL.lblue, badge: PAL.red }), true],
  ['farmer', 'Farmer', '🧑‍🌾', (i) => ({ torso: [PAL.green, PAL.red, PAL.blue][i % 3], legs: PAL.blue, hat: brimHat(PAL.tan), acc: tool('fork', 'cyl', [0.03, 0.42, 0.03], PAL.brown, [0, 0.18, 0.03]) })],
  ['skater', 'Skater', '🛹', (i, R) => ({ torso: CYCLE[(i + 6) % 15], legs: PAL.blue, hat: cap(CYCLE[(i + 3) % 15]) })],
  ['diver', 'Diver', '🤿', (i) => ({ torso: PAL.black, legs: PAL.black, arms: PAL.black, pack: PAL.yellow, hat: P('mask', 'block', [0, 0.13, 0.1], [0.18, 0.07, 0.04], PAL.azure), shoes: CYCLE[i] })],
  ['king', 'King', '🤴', (i) => ({ torso: [PAL.red, PAL.blue, PAL.purple][i % 3], legs: PAL.dred, belt: PAL.gold, hat: crown(PAL.gold), acc: tool('staff', 'cyl', [0.03, 0.4, 0.03], PAL.gold, [0, 0.16, 0.03]) })],
  ['queen', 'Queen', '👸', (i) => ({ torso: [PAL.purple, PAL.pink, PAL.azure, PAL.white][i % 4], legs: [PAL.purple, PAL.pink, PAL.azure, PAL.white][i % 4], hat: crown(PAL.gold) }), true],
  ['explorer', 'Explorer', '🧭', (i) => ({ torso: PAL.tan, legs: PAL.brown, belt: PAL.brown, hat: brimHat(PAL.dtan), acc: tool('map', 'block', [0.12, 0.09, 0.01], PAL.white, [0, 0, 0.06]) })],
  ['alien', 'Alien', '👽', (i) => ({ torso: [PAL.lime, PAL.azure, PAL.magenta][i % 3], legs: PAL.dgray, skin: [PAL.lime, PAL.azure, PAL.magenta, PAL.green][i % 4], hat: P('antenna', 'cyl', [0, 0.22, 0], [0.02, 0.12, 0.02], PAL.dgray, { o: [0, 0.05, 0], k: [P('bulb', 'ball', [0, 0.12, 0], [0.05, 0.05, 0.05], PAL.red)] }) })],
  ['zombie', 'Zombie', '🧟', (i) => ({ torso: [PAL.sblue, PAL.dred, PAL.dgray][i % 3], legs: PAL.brown, skin: '#9bb35a' }), true],
  ['cowboy', 'Cowboy', '🤠', (i) => ({ torso: [PAL.brown, PAL.red, PAL.tan][i % 3], legs: PAL.blue, belt: PAL.black, hat: brimHat([PAL.brown, PAL.black, PAL.tan][i % 3]) })],
  ['scientist', 'Scientist', '🧑‍🔬', (i) => ({ torso: PAL.white, legs: PAL.black, acc: tool('flask', 'cone', [0.07, 0.12, 0.07], [PAL.lime, PAL.azure, PAL.pink][i % 3], [0, 0.06, 0.04]) }), true],
  ['robot', 'Robot', '🤖', (i) => ({ torso: [PAL.lgray, PAL.dgray, PAL.white, PAL.azure][i % 4], legs: PAL.dgray, skin: [PAL.lgray, PAL.white, PAL.yellow][i % 3], badge: PAL.red, robotHead: true })],
];

// ---------------------------------------------------------------- animals (10 x 10)
function animal(kind, c, c2, R) {
  const L = kind === 'horse' || kind === 'giraffe' ? 0.34 : kind === 'pig' || kind === 'dino' ? 0.16 : 0.22;
  const body = { dog: [0.3, 0.22, 0.5], cat: [0.26, 0.2, 0.46], horse: [0.32, 0.28, 0.66], cow: [0.4, 0.3, 0.66], pig: [0.36, 0.28, 0.52],
    duck: [0.26, 0.24, 0.32], dino: [0.36, 0.34, 0.7], giraffe: [0.3, 0.3, 0.56], elephant: [0.5, 0.44, 0.72], bear: [0.42, 0.34, 0.6] }[kind];
  const head = [];
  head.push(P('eyeL', 'ball', [-0.07, 0.05, 0.11], [0.04, 0.04, 0.02], PAL.black), P('eyeR', 'ball', [0.07, 0.05, 0.11], [0.04, 0.04, 0.02], PAL.black));
  if (kind === 'cat' || kind === 'dog' || kind === 'bear' || kind === 'pig') head.push(P('earL', 'brick', [-0.07, 0.11, -0.02], [0.07, 0.06, 0.05], c2), P('earR', 'brick', [0.07, 0.11, -0.02], [0.07, 0.06, 0.05], c2));
  if (kind === 'cow') head.push(P('hornL', 'cone', [-0.1, 0.11, 0], [0.04, 0.09, 0.04], PAL.white), P('hornR', 'cone', [0.1, 0.11, 0], [0.04, 0.09, 0.04], PAL.white));
  if (kind === 'elephant') head.push(P('trunk', 'block', [0, -0.04, 0.12], [0.08, 0.3, 0.08], c, { o: [0, -0.12, 0] }), P('earL', 'block', [-0.15, 0.02, 0], [0.04, 0.24, 0.2], c2), P('earR', 'block', [0.15, 0.02, 0], [0.04, 0.24, 0.2], c2));
  if (kind === 'duck') head.push(P('beak', 'block', [0, 0, 0.13], [0.12, 0.04, 0.1], PAL.orange));
  if (kind !== 'duck' && kind !== 'elephant') head.push(P('snout', 'block', [0, -0.03, 0.11], [0.12, 0.08, 0.06], c2));
  const kids = [];
  const neckLen = kind === 'giraffe' ? 0.6 : kind === 'horse' ? 0.25 : kind === 'dino' ? 0.18 : 0;
  const headP = P('head', 'brick', [0, neckLen, 0.02], [0.22, 0.18, 0.22], c, { o: [0, 0.06, 0.04], k: head });
  if (neckLen) kids.push(P('neck', 'block', [0, body[1] * 0.3, body[2] * 0.4], [0.12, neckLen, 0.12], c, { o: [0, neckLen / 2, 0], r: [kind === 'giraffe' ? 0 : 15, 0, 0], k: [headP] }));
  else { headP.p = [0, body[1] * 0.25, body[2] * 0.5 + 0.04]; kids.push(headP); }
  if (kind === 'duck') {
    kids.push(P('legL', 'block', [-0.07, -body[1] / 2, 0], [0.05, 0.12, 0.05], PAL.orange, { o: [0, -0.05, 0] }), P('legR', 'block', [0.07, -body[1] / 2, 0], [0.05, 0.12, 0.05], PAL.orange, { o: [0, -0.05, 0] }),
      P('wingL', 'block', [-0.15, 0.04, 0], [0.04, 0.14, 0.22], c2, { o: [0, -0.04, 0] }), P('wingR', 'block', [0.15, 0.04, 0], [0.04, 0.14, 0.22], c2, { o: [0, -0.04, 0] }));
  } else {
    for (const [n, x, z] of [['legFL', -1, 1], ['legFR', 1, 1], ['legBL', -1, -1], ['legBR', 1, -1]])
      kids.push(P(n, 'block', [x * (body[0] / 2 - 0.05), -body[1] / 2 + 0.02, z * (body[2] / 2 - 0.07)], [0.09, L, 0.09], c2, { o: [0, -L / 2, 0] }));
  }
  kids.push(P('tail', kind === 'dino' ? 'cone' : 'block', [0, body[1] * 0.2, -body[2] / 2], kind === 'dino' ? [0.18, 0.4, 0.18] : [0.05, 0.05, 0.18], c, { o: [0, 0, -0.1], r: kind === 'dino' ? [-90, 0, 0] : [-25, 0, 0] }));
  if (kind === 'dino') for (let i = 0; i < 3; i++) kids.push(P('spike' + i, 'cone', [0, body[1] / 2, 0.2 - i * 0.2], [0.08, 0.12, 0.08], c2));
  if (kind === 'cow') kids.push(P('spot', 'block', [body[0] / 2, 0.02, 0], [0.01, 0.14, 0.2], PAL.black));
  const y = (kind === 'duck' ? 0.12 : L) + body[1] / 2;
  return [P('body', 'brick', [0, y, 0], body, c, { k: kids })];
}
const ANIMALS = [['dog', 'Dog', '🐕'], ['cat', 'Cat', '🐈'], ['horse', 'Horse', '🐎'], ['cow', 'Cow', '🐄'], ['pig', 'Pig', '🐖'],
  ['duck', 'Duck', '🦆'], ['dino', 'Dino', '🦕'], ['giraffe', 'Giraffe', '🦒'], ['elephant', 'Elephant', '🐘'], ['bear', 'Bear', '🐻']];

// ---------------------------------------------------------------- vehicles (10 x 10)
function wheels(xs, zs, y, d = 0.18, c = PAL.black) {
  const out = [];
  xs.forEach((x, i) => zs.forEach((z, j) => out.push(P('wheel' + 'LR'[i] + j, 'cyl', [x, y, z], [d, 0.08, d], c, { r: [0, 0, 90], k: [P('rim' + 'LR'[i] + j, 'cyl', [x > 0 ? 0.03 : -0.03, 0, 0], [d * 0.5, 0.03, d * 0.5], PAL.lgray, { r: [0, 0, 90] })] }))));
  return out;
}
function vehicle(kind, c, c2) {
  switch (kind) {
    case 'car': case 'police':
      return [P('chassis', 'brick', [0, 0.16, 0], [0.4, 0.1, 0.8], kind === 'police' ? PAL.white : c, { k: [
        P('body', 'brick', [0, 0.1, 0.05], [0.4, 0.12, 0.7], kind === 'police' ? PAL.blue : c),
        P('cabin', 'block', [0, 0.24, -0.06], [0.36, 0.16, 0.34], PAL.azure, { k: [P('roof', 'brick', [0, 0.1, 0], [0.38, 0.04, 0.36], kind === 'police' ? PAL.white : c2,
          { k: kind === 'police' ? [P('siren', 'block', [0, 0.05, 0], [0.16, 0.05, 0.06], PAL.red)] : [] })] }),
        P('doorL', 'block', [-0.205, 0.12, -0.02], [0.01, 0.12, 0.22], c2), P('doorR', 'block', [0.205, 0.12, -0.02], [0.01, 0.12, 0.22], c2),
        ...wheels([-0.22, 0.22], [-0.25, 0.25], -0.04)] })];
    case 'truck': case 'firetruck':
      return [P('chassis', 'brick', [0, 0.18, 0], [0.44, 0.1, 1.1], PAL.dgray, { k: [
        P('cab', 'brick', [0, 0.2, 0.38], [0.44, 0.3, 0.3], kind === 'firetruck' ? PAL.red : c, { k: [P('window', 'block', [0, 0.05, 0.15], [0.36, 0.12, 0.01], PAL.azure)] }),
        kind === 'firetruck' ? P('ladder', 'block', [0, 0.32, -0.15], [0.16, 0.05, 0.8], PAL.white, { o: [0, 0, 0.1] }) : P('box', 'brick', [0, 0.26, -0.18], [0.44, 0.42, 0.7], c2),
        ...wheels([-0.24, 0.24], [-0.36, 0.0, 0.36], -0.05, 0.2)] })];
    case 'plane':
      return [P('body', 'brick', [0, 0.5, 0], [0.22, 0.2, 1.0], c, { k: [
        P('wingL', 'brick', [-0.11, 0, 0.05], [0.6, 0.04, 0.26], c2, { o: [-0.3, 0, 0] }), P('wingR', 'brick', [0.11, 0, 0.05], [0.6, 0.04, 0.26], c2, { o: [0.3, 0, 0] }),
        P('tail', 'block', [0, 0.1, -0.46], [0.04, 0.22, 0.14], c2, { o: [0, 0.1, 0] }), P('propeller', 'block', [0, 0, 0.52], [0.42, 0.05, 0.02], PAL.dgray),
        P('cockpit', 'block', [0, 0.12, 0.18], [0.16, 0.08, 0.2], PAL.azure)] })];
    case 'heli':
      return [P('body', 'brick', [0, 0.32, 0], [0.34, 0.3, 0.5], c, { k: [
        P('rotor', 'block', [0, 0.2, 0], [1.1, 0.02, 0.06], PAL.dgray), P('tailboom', 'block', [0, 0.06, -0.3], [0.08, 0.08, 0.5], c, { o: [0, 0, -0.2], k: [P('tailrotor', 'block', [0.05, 0, -0.42], [0.01, 0.24, 0.04], PAL.dgray)] }),
        P('window', 'block', [0, 0.04, 0.25], [0.28, 0.16, 0.02], PAL.azure), P('skidL', 'block', [-0.15, -0.2, 0], [0.03, 0.03, 0.56], PAL.dgray), P('skidR', 'block', [0.15, -0.2, 0], [0.03, 0.03, 0.56], PAL.dgray)] })];
    case 'boat':
      return [P('hull', 'brick', [0, 0.12, 0], [0.44, 0.16, 0.9], c, { k: [P('deck', 'brick', [0, 0.1, -0.1], [0.3, 0.1, 0.36], PAL.white),
        P('mast', 'cyl', [0, 0.1, 0.1], [0.04, 0.7, 0.04], PAL.brown, { o: [0, 0.35, 0], k: [P('sail', 'block', [0, 0.38, 0.12], [0.02, 0.5, 0.3], c2)] })] })];
    case 'rocket':
      return [P('body', 'cyl', [0, 0.25, 0], [0.3, 0.7, 0.3], PAL.white, { o: [0, 0.35, 0], k: [P('nose', 'cone', [0, 0.7, 0], [0.3, 0.3, 0.3], c, { o: [0, 0.15, 0] }),
        P('finL', 'block', [-0.17, 0.08, 0], [0.12, 0.26, 0.03], c2), P('finR', 'block', [0.17, 0.08, 0], [0.12, 0.26, 0.03], c2), P('finB', 'block', [0, 0.08, -0.17], [0.03, 0.26, 0.12], c2),
        P('window', 'cyl', [0, 0.48, 0.15], [0.1, 0.02, 0.1], PAL.azure, { r: [90, 0, 0] }), P('flame', 'cone', [0, -0.02, 0], [0.18, 0.24, 0.18], PAL.orange, { o: [0, -0.1, 0], r: [180, 0, 0] })] })];
    case 'train':
      return [P('chassis', 'brick', [0, 0.18, 0], [0.4, 0.1, 1.0], PAL.black, { k: [P('boiler', 'cyl', [0, 0.2, 0.15], [0.34, 0.5, 0.34], c, { r: [90, 0, 0] }),
        P('cab', 'brick', [0, 0.25, -0.3], [0.4, 0.4, 0.34], c2), P('chimney', 'cyl', [0, 0.4, 0.3], [0.1, 0.2, 0.1], PAL.black),
        ...wheels([-0.22, 0.22], [-0.3, 0.05, 0.35], -0.05, 0.2, PAL.red)] })];
    default: // tractor
      return [P('chassis', 'brick', [0, 0.26, 0], [0.36, 0.14, 0.7], c, { k: [P('hood', 'brick', [0, 0.14, 0.15], [0.3, 0.16, 0.36], c),
        P('cab', 'block', [0, 0.25, -0.17], [0.34, 0.36, 0.3], PAL.azure, { k: [P('roof', 'brick', [0, 0.2, 0], [0.38, 0.04, 0.34], c2)] }),
        P('exhaust', 'cyl', [0.1, 0.25, 0.25], [0.04, 0.24, 0.04], PAL.dgray),
        ...wheels([-0.22, 0.22], [-0.2], -0.03, 0.42), ...wheels([-0.2, 0.2], [0.24], -0.12, 0.22).map((w) => { w.n = w.n + 'f'; w.k[0].n += 'f'; return w; })] })];
  }
}
const VEHICLES = [['car', 'Car', '🚗'], ['truck', 'Truck', '🚚'], ['police', 'Police car', '🚓'], ['firetruck', 'Fire truck', '🚒'], ['plane', 'Plane', '✈️'],
  ['heli', 'Helicopter', '🚁'], ['boat', 'Boat', '⛵'], ['rocket', 'Rocket', '🚀'], ['train', 'Train', '🚂'], ['tractor', 'Tractor', '🚜']];

// ---------------------------------------------------------------- buildings (5 x 10)
function building(kind, c, c2) {
  const W = kind === 'tower' ? 0.6 : kind === 'wall' ? 1.4 : 0.9, D = kind === 'wall' ? 0.2 : kind === 'tower' ? 0.6 : 0.8;
  const H = kind === 'tower' ? 1.3 : kind === 'hut' ? 0.45 : 0.6;
  const roof = kind === 'wall' ? [0, 1, 2, 3].map((i) => P('battlement' + i, 'brick', [-W / 2 + 0.17 + i * (W - 0.34) / 3, H + 0.06, 0], [0.18, 0.12, D], c))
    : kind === 'tower' ? [P('roof', 'cone', [0, H, 0], [W + 0.15, 0.6, D + 0.15], c2, { o: [0, 0.3, 0] })]
      : [P('roofL', 'block', [-W / 4, H + 0.1, 0], [W * 0.62, 0.05, D + 0.12], c2, { r: [0, 0, 28] }), P('roofR', 'block', [W / 4, H + 0.1, 0], [W * 0.62, 0.05, D + 0.12], c2, { r: [0, 0, -28] })];
  const kids = [
    P('wallBack', 'brick', [0, H / 2, -D / 2 + 0.03], [W, H, 0.06], c), P('wallL', 'brick', [-W / 2 + 0.03, H / 2, 0], [0.06, H, D - 0.12], c),
    P('wallR', 'brick', [W / 2 - 0.03, H / 2, 0], [0.06, H, D - 0.12], c),
    P('wallFront', 'brick', [0, H / 2, D / 2 - 0.03], [W, H, 0.06], c, { k: [
      P('door', 'block', [-0.08, -H / 2 + 0.01, 0.035], [0.18, Math.min(0.32, H * 0.7), 0.02], c2, { o: [0.09, Math.min(0.16, H * 0.35), 0] }),
      ...(kind !== 'hut' ? [P('window', 'block', [W * 0.28, 0.06, 0.035], [0.16, 0.14, 0.02], PAL.azure)] : []),
      ...(kind === 'shop' ? [P('awning', 'block', [0, H / 2 - 0.08, 0.1], [W * 0.9, 0.04, 0.2], CYCLE[(CYCLE.indexOf(c2) + 3) % 15], { r: [20, 0, 0] })] : [])] }),
    ...roof,
  ];
  if (kind === 'house') kids.push(P('chimney', 'brick', [W * 0.3, H + 0.2, -0.1], [0.1, 0.24, 0.1], PAL.dred));
  return [P('base', 'brick', [0, 0.02, 0], [W + 0.16, 0.04, D + 0.16], PAL.green, { k: kids })];
}
const BUILDINGS = [['house', 'House', '🏠'], ['tower', 'Tower', '🗼'], ['shop', 'Shop', '🏪'], ['wall', 'Castle wall', '🏰'], ['hut', 'Hut', '🛖']];

// ---------------------------------------------------------------- robots and creatures (5 x 10)
function creature(kind, c, c2) {
  if (kind === 'spider') {
    const legs = [];
    for (let i = 0; i < 8; i++) { const s = i < 4 ? -1 : 1, z = -0.15 + (i % 4) * 0.1; legs.push(P('leg' + i, 'block', [s * 0.14, 0, z], [0.3, 0.04, 0.04], c2, { o: [s * 0.14, 0, 0], r: [0, 0, s * -25] })); }
    return [P('body', 'brick', [0, 0.2, 0], [0.3, 0.16, 0.4], c, { k: [...legs, P('head', 'brick', [0, 0.02, 0.24], [0.2, 0.14, 0.12], c, { k: [
      P('eyeL', 'ball', [-0.05, 0.03, 0.06], [0.05, 0.05, 0.03], PAL.red), P('eyeR', 'ball', [0.05, 0.03, 0.06], [0.05, 0.05, 0.03], PAL.red)] })] })];
  }
  if (kind === 'dragon') {
    const a = animal('dino', c, c2);
    a[0].k.push(P('wingL', 'block', [-0.2, 0.15, 0.05], [0.5, 0.03, 0.34], c2, { o: [-0.25, 0, 0], r: [0, 0, 20] }), P('wingR', 'block', [0.2, 0.15, 0.05], [0.5, 0.03, 0.34], c2, { o: [0.25, 0, 0], r: [0, 0, -20] }));
    return a;
  }
  const big = kind === 'mech' ? 1.6 : kind === 'monster' ? 1.3 : 1.1;
  const f = figure({ torso: c, legs: c2, arms: c2, skin: kind === 'monster' ? c : PAL.lgray, robotHead: kind !== 'monster', badge: kind === 'robot' ? PAL.red : null,
    hat: kind === 'monster' ? P('hornL', 'cone', [-0.07, 0.2, 0], [0.05, 0.1, 0.05], PAL.white, { k: [P('hornR', 'cone', [0.14, 0, 0], [0.05, 0.1, 0.05], PAL.white)] }) : P('antenna', 'cyl', [0, 0.22, 0], [0.02, 0.1, 0.02], PAL.dgray, { o: [0, 0.05, 0] }) });
  const sc = (lst) => lst.forEach((q) => { q.p = q.p.map((v) => v * big); q.o = q.o.map((v) => v * big); q.z = q.z.map((v) => v * big); sc(q.k || []); });
  sc(f);
  return f;
}
const CREATURES = [['robot', 'Robot', '🤖'], ['mech', 'Mech', '🦾'], ['dragon', 'Dragon', '🐲'], ['spider', 'Spider', '🕷️'], ['monster', 'Monster', '👹']];

// ---------------------------------------------------------------- the library
export const BRICK_CATS = [['figures', '🧑', 'Figures'], ['animals', '🐾', 'Animals'], ['vehicles', '🚗', 'Vehicles'], ['buildings', '🏠', 'Buildings'], ['robots', '🤖', 'Robots']];
let cache = null;
export function brickLibrary() {
  if (cache) return cache;
  const out = [];
  const add = (id, name, emoji, cat, color, parts) => out.push({ id: 'brick-' + cat + '-' + id, name, emoji, cat: 'brick-' + cat, color, brick: true, parts });
  ROLES.forEach(([id, name, emoji, make, hairy], ri) => {
    for (let i = 0; i < 10; i++) {
      const R = rng(ri * 100 + i);
      const o = make(i, R);
      o.skin = o.skin || SKINS[(i + ri) % SKINS.length];
      if (!o.hat && (hairy || true)) o.hat = hair(HAIR[(i * 3 + ri) % HAIR.length]);
      if (!o.acc) delete o.acc;
      add(`${id}-${i + 1}`, `${name} ${i + 1}`, emoji, 'figures', o.torso, figure(o));
    }
  });
  ANIMALS.forEach(([id, name, emoji], ai) => {
    const base = { dog: PAL.tan, cat: PAL.orange, horse: PAL.brown, cow: PAL.white, pig: PAL.pink, duck: PAL.yellow, dino: PAL.green, giraffe: PAL.yellow, elephant: PAL.lgray, bear: PAL.brown }[id];
    for (let i = 0; i < 10; i++) {
      const c = i === 0 ? base : CYCLE[(i * 2 + ai) % 15], c2 = i === 0 ? (id === 'cow' ? PAL.black : PAL.dtan) : CYCLE[(i * 2 + ai + 5) % 15];
      add(`${id}-${i + 1}`, `${name} ${i + 1}`, emoji, 'animals', c, animal(id, c, c2));
    }
  });
  VEHICLES.forEach(([id, name, emoji], vi) => {
    for (let i = 0; i < 10; i++) { const c = CYCLE[(i + vi) % 15], c2 = CYCLE[(i + vi + 4) % 15]; add(`${id}-${i + 1}`, `${name} ${i + 1}`, emoji, 'vehicles', c, vehicle(id, c, c2)); }
  });
  BUILDINGS.forEach(([id, name, emoji], bi) => {
    for (let i = 0; i < 10; i++) { const c = [PAL.white, PAL.tan, PAL.red, PAL.lgray, PAL.yellow, PAL.blue, PAL.dtan, PAL.sblue, PAL.pink, PAL.green][i], c2 = CYCLE[(i + bi + 2) % 15]; add(`${id}-${i + 1}`, `${name} ${i + 1}`, emoji, 'buildings', c, building(id, c, c2)); }
  });
  CREATURES.forEach(([id, name, emoji], ci) => {
    for (let i = 0; i < 10; i++) { const c = CYCLE[(i + ci * 3) % 15], c2 = CYCLE[(i + ci * 3 + 6) % 15]; add(`${id}-${i + 1}`, `${name} ${i + 1}`, emoji, 'robots', c, creature(id, c, c2)); }
  });
  cache = out;
  return out;
}
