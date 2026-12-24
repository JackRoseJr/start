// The 2D library: 1000 items made from named, jointed parts. No DOM here.
//
// Part  = { n, p: parent|null, j: [x,y] joint inside the parent, a: angle, swing, s: [shapes], z }
// Shape = [kind, numbers, fill, stroke]
//   'l' x1 y1 x2 y2      'c' x y r            'e' x y rx ry
//   'p' closed points    'q' open points      'r' x y w h
//   colours: 'M' main, 'A' accent, 'S' line, '#hex', or null
// Items stand on (0,0); up is negative y. A grown stick person is about 220 tall.

export const COLORS = ['#e8483f', '#f58a2e', '#f9c80e', '#9ccc45', '#3f9e5a', '#2fb5a8', '#68c3ef', '#3d6fd1', '#33407a', '#8a5cc7', '#f58bb4', '#d6456f',
  '#8c5a3b', '#d9b07c', '#f7f4ec', '#c9ccd4', '#8e929c', '#4a4d57', '#1c1c1e', '#f2c7a0'];
const INK = '#1c1c1e';

const L = (x1, y1, x2, y2, s = 'S') => ['l', [x1, y1, x2, y2], null, s];
const C = (x, y, r, f = null, s = 'S') => ['c', [x, y, r], f, s];
const E = (x, y, rx, ry, f = null, s = 'S') => ['e', [x, y, rx, ry], f, s];
const R = (x, y, w, h, f = null, s = 'S') => ['r', [x, y, w, h], f, s];
const P = (pts, f = null, s = 'S') => ['p', pts, f, s];
const Q = (pts, s = 'S') => ['q', pts, null, s];

function maker() {
  const parts = [];
  const part = (n, p, j, s, extra = {}) => { parts.push({ n, p, j, a: 0, s, swing: false, z: 0, ...extra }); return n; };
  return { parts, part };
}

const star = (x, y, r1, r2, points, turn = 0) => {
  const out = [];
  for (let i = 0; i < points * 2; i++) {
    const a = turn + i * Math.PI / points - Math.PI / 2, r = i % 2 ? r2 : r1;
    out.push(Math.round((x + Math.cos(a) * r) * 10) / 10, Math.round((y + Math.sin(a) * r) * 10) / 10);
  }
  return out;
};

// ---------- stick people (300) ----------
export const HATS = ['No hat', 'Cap', 'Crown', 'Wizard', 'Cowboy', 'Chef', 'Helmet', 'Bow', 'Party', 'Headphones'];
export const FACES = ['Smile', 'Sad', 'Wow', 'Wink', 'Cool', 'Silly'];
export const BUILDS = ['Plain', 'Tall', 'Little', 'Shirt', 'Dress'];
const SIZES = ['Small', 'Normal', 'Big'];
const LENGTHS = ['Short', 'Normal', 'Long'];

function person(m, cfg) {
  const { part } = m;
  const tall = cfg.build === 1 ? 1.15 : cfg.build === 2 ? 0.75 : 1;
  const leg = 80 * tall * [0.8, 1, 1.2][cfg.legs], body = 70 * tall, arm = 62 * tall * [0.8, 1, 1.2][cfg.arms];
  const head = 28 * [0.75, 1, 1.3][cfg.head];
  const hips = part('body', null, [0, -leg], []);
  const torso = [L(0, 0, 0, -body)];
  if (cfg.build === 3) torso.unshift(P([-20, -body + 4, 20, -body + 4, 24, 4, -24, 4], 'M'));
  if (cfg.build === 4) torso.unshift(P([-12, -body + 4, 12, -body + 4, 36, 18, -36, 18], 'M'));
  m.parts[0].s = torso;
  const limb = (n, parent, joint, dx, dy, foot) => part(n, parent, joint, [L(0, 0, dx, dy), ...foot], { swing: true });
  const half = (v) => Math.round(v * 5) / 10;
  for (const [side, k] of [['left', -1], ['right', 1]]) {
    limb(side + '_leg', hips, [0, 0], k * 12, half(leg), []);
    limb(side + '_shin', side + '_leg', [k * 12, half(leg)], k * 4, half(leg), [L(k * 4, half(leg), k * 18, half(leg))]);
    limb(side + '_arm', hips, [0, -body + 8], k * half(arm) * 0.8, half(arm) * 0.6, []);
    limb(side + '_hand', side + '_arm', [k * half(arm) * 0.8, half(arm) * 0.6], k * half(arm) * 0.4, half(arm) * 0.9, [C(k * half(arm) * 0.4, half(arm) * 0.9, 5, 'M')]);
  }
  const h = part('head', hips, [0, -body], [C(0, -head, head, '#ffffff')], { swing: true, z: 1 });
  const y = -head, u = head / 28;
  const eye = (x) => C(x * u, y - 6 * u, 3 * u, 'S', null);
  const face = [
    [eye(-10), eye(10), Q([-12 * u, y + 8 * u, 0, y + 17 * u, 12 * u, y + 8 * u])],
    [eye(-10), eye(10), Q([-12 * u, y + 16 * u, 0, y + 7 * u, 12 * u, y + 16 * u])],
    [eye(-10), eye(10), C(0, y + 11 * u, 7 * u)],
    [eye(-10), L(5 * u, y - 6 * u, 15 * u, y - 6 * u), Q([-12 * u, y + 8 * u, 0, y + 17 * u, 12 * u, y + 8 * u])],
    [R(-19 * u, y - 12 * u, 15 * u, 11 * u, 'S'), R(4 * u, y - 12 * u, 15 * u, 11 * u, 'S'), L(-4 * u, y - 8 * u, 4 * u, y - 8 * u), Q([-9 * u, y + 11 * u, 3 * u, y + 14 * u, 11 * u, y + 8 * u])],
    [eye(-10), eye(10), L(-12 * u, y + 8 * u, 12 * u, y + 8 * u), P([-2 * u, y + 8 * u, 10 * u, y + 8 * u, 9 * u, y + 19 * u, 1 * u, y + 19 * u], '#f58bb4')],
  ][cfg.face];
  part('face', h, [0, 0], face, { z: 2 });
  const top = -head * 2;
  const hats = [
    [Q([-8, top + 2, -3, top - 12, 4, top + 1])],
    [P([-head, top + 12, -head * 0.7, top - 6, head * 0.7, top - 6, head, top + 12], 'M'), L(head, top + 12, head + 20, top + 12)],
    [P([-head * 0.8, top + 8, -head * 0.8, top - 22, -head * 0.4, top - 6, 0, top - 28, head * 0.4, top - 6, head * 0.8, top - 22, head * 0.8, top + 8], '#f9c80e')],
    [P([-head, top + 10, 0, top - 60, head, top + 10], 'A'), P(star(0, top - 16, 9, 4, 5), '#f9c80e', null)],
    [E(0, top + 8, head * 1.6, 8, '#8c5a3b'), P([-head * 0.7, top + 6, -head * 0.5, top - 22, 0, top - 14, head * 0.5, top - 22, head * 0.7, top + 6], '#8c5a3b')],
    [R(-head * 0.65, top - 14, head * 1.3, 24, '#ffffff'), E(-head * 0.45, top - 20, head * 0.4, 14, '#ffffff'), E(head * 0.45, top - 20, head * 0.4, 14, '#ffffff'), E(0, top - 28, head * 0.5, 16, '#ffffff')],
    [P([-head - 3, top + 20, -head - 2, top + 2, -head * 0.5, top - 10, head * 0.5, top - 10, head + 2, top + 2, head + 3, top + 20], 'A'), L(-head, top + 20, head, top + 20)],
    [P([0, top + 2, -24, top - 14, -24, top + 12], 'A'), P([0, top + 2, 24, top - 14, 24, top + 12], 'A'), C(0, top + 2, 6, 'A')],
    [P([-18, top + 6, 0, top - 44, 18, top + 6], 'M'), C(0, top - 46, 7, '#f9c80e'), L(-9, top - 15, 9, top - 15)],
    [Q([-head - 2, y, -head * 0.75, top - 4, 0, top - 10, head * 0.75, top - 4, head + 2, y]), R(-head - 9, y - 10, 12, 22, 'A'), R(head - 3, y - 10, 12, 22, 'A')],
  ][cfg.hat];
  part('hat', h, [0, 0], hats, { z: 3 });
}

// ---------- animals (200) ----------
export const ANIMALS = ['Dog', 'Cat', 'Horse', 'Cow', 'Pig', 'Sheep', 'Bunny', 'Elephant', 'Giraffe', 'Lion', 'Bear', 'Mouse', 'Fish', 'Shark', 'Whale', 'Bird', 'Duck', 'Penguin', 'Snake', 'Spider'];
export const PATTERNS = ['Plain', 'Spots', 'Stripes', 'Collar', 'Hat'];

// kind: [body w, body h, leg, neck, head r, ears, tail, snout]
const FOURS = {
  Dog: [120, 60, 45, 10, 30, 'flop', 'up', 'long'], Cat: [100, 52, 40, 8, 28, 'point', 'curl', 'tiny'], Horse: [140, 66, 80, 55, 26, 'point', 'brush', 'long'],
  Cow: [150, 80, 55, 14, 32, 'side', 'tuft', 'wide'], Pig: [120, 74, 28, 0, 34, 'point', 'twist', 'wide'], Sheep: [130, 80, 36, 8, 26, 'side', 'puff', 'tiny'],
  Bunny: [86, 54, 26, 6, 28, 'tall', 'puff', 'tiny'], Elephant: [160, 110, 56, 0, 44, 'big', 'tuft', 'trunk'], Giraffe: [110, 62, 90, 140, 22, 'side', 'tuft', 'long'],
  Lion: [135, 70, 50, 10, 32, 'round', 'tuft', 'tiny'], Bear: [140, 90, 38, 6, 36, 'round', 'puff', 'wide'], Mouse: [74, 40, 18, 0, 22, 'big', 'long', 'tiny'],
};

function dress(m, body, cfg, w, h, headName, headR, headX, headY) {
  const deco = [];
  if (cfg.pattern === 1) for (const [x, y, r] of [[-0.25, -0.1, 0.14], [0.12, 0.18, 0.1], [0.27, -0.2, 0.08]]) deco.push(C(x * w, y * h, r * h, 'A', null));
  if (cfg.pattern === 2) for (const x of [-0.24, 0, 0.24]) deco.push(L(x * w, -h * 0.42, x * w - 8, h * 0.3, 'A'));
  m.part('pattern', body, [0, 0], deco, { z: 1 });
  const extra = [];
  if (cfg.pattern === 3) extra.push(R(headX - headR * 0.9, headY + headR * 0.75, headR * 1.8, 9, 'A'), C(headX, headY + headR * 0.75 + 16, 6, '#f9c80e'));
  if (cfg.pattern === 4) extra.push(P([headX - 16, headY - headR + 3, headX, headY - headR - 36, headX + 16, headY - headR + 3], 'A'), C(headX, headY - headR - 38, 6, '#f9c80e'));
  m.part('extra', headName, [0, 0], extra, { z: 3 });
}

function animal(m, cfg) {
  const { part } = m;
  const kind = ANIMALS[cfg.species];
  const stretch = [0.82, 1, 1.18][cfg.length];
  if (FOURS[kind]) {
    const [bw, bh, leg, neck, r, ears, tail, snout] = FOURS[kind];
    const w = bw * stretch, h = bh;
    const body = part('body', null, [0, -leg - h / 2], [kind === 'Sheep' ? P(star(0, 0, w / 2 + 8, w / 2 - 4, 11).map((v, i) => (i % 2 ? Math.round(v * (h + 16) / (w + 16) * 10) / 10 : v)), '#ffffff') : E(0, 0, w / 2, h / 2, 'M')]);
    let i = 0;
    for (const x of [-0.3, 0.34, -0.2, 0.24]) {
      const names = ['back_leg', 'front_leg', 'back_leg2', 'front_leg2'];
      part(names[i], body, [x * w, h * 0.3], [R(-7, 0, 14, leg + h * 0.2, i > 1 ? 'M' : 'A'), R(-9, leg + h * 0.2 - 8, 18, 8, 'S')], { swing: true, z: i > 1 ? -1 : -2 });
      i++;
    }
    const tails = {
      up: [P([0, 0, -26, -34, -16, -38, 8, -6], 'M')], curl: [Q([0, 0, -26, -10, -32, -36, -16, -48, -8, -38])], brush: [P([0, -4, -30, 6, -36, 46, -20, 34, -4, 10], 'A')],
      tuft: [L(0, 0, -24, 34), C(-26, 38, 8, 'A')], twist: [Q([0, 0, -16, -8, -26, 4, -16, 12, -14, 0, -32, -6])], puff: [C(-8, 0, 15, '#ffffff')], long: [Q([0, 6, -30, 20, -58, 12, -84, 22])],
    };
    part('tail', body, [-w / 2 + 4, -h * 0.1], tails[tail], { swing: true, z: -3 });
    const nx = w / 2 - 8, ny = -h * 0.15;
    const hx = neck ? 14 + neck * 0.25 : 14, hy = -neck - r * 0.5;
    const neckShapes = neck ? [P([-12, 6, hx - 14, hy + 8, hx + 10, hy + 8, 16, 6], 'M')] : [];
    const head = part('head', body, [nx, ny], neckShapes, { swing: true, z: 2 });
    const face = [];
    const earShapes = {
      flop: [E(hx - r * 0.8, hy + 4, r * 0.32, r * 0.75, 'A'), E(hx + r * 0.75, hy + 4, r * 0.28, r * 0.65, 'A')],
      point: [P([hx - r, hy - 4, hx - r * 0.75, hy - r * 1.6, hx - r * 0.15, hy - r * 0.7], 'M'), P([hx + r, hy - 4, hx + r * 0.75, hy - r * 1.6, hx + r * 0.15, hy - r * 0.7], 'M')],
      side: [E(hx - r * 1.2, hy - r * 0.35, r * 0.5, r * 0.24, 'A'), E(hx + r * 1.2, hy - r * 0.35, r * 0.5, r * 0.24, 'A')],
      tall: [E(hx - r * 0.45, hy - r * 1.7, r * 0.26, r, 'M'), E(hx + r * 0.45, hy - r * 1.7, r * 0.26, r, 'M')],
      big: [E(hx - r * 1.05, hy - r * 0.35, r * 0.75, r * 0.85, 'A'), E(hx + r * 0.95, hy - r * 0.45, r * 0.55, r * 0.65, 'A')],
      round: [C(hx - r * 0.75, hy - r * 0.8, r * 0.36, 'M'), C(hx + r * 0.75, hy - r * 0.8, r * 0.36, 'M')],
    }[ears];
    part('ears', head, [0, 0], earShapes, { swing: true, z: kind === 'Elephant' ? 0 : -1 });
    if (kind === 'Lion') face.push(P(star(hx, hy, r * 1.7, r * 1.3, 13), '#8c5a3b'));
    face.push(C(hx, hy, r, 'M'));
    if (kind === 'Horse') face.push(Q([hx - 6, hy - r, hx - r - 8, hy - r * 0.4, hx - r - 4, hy + r * 0.7], 'A'));
    if (kind === 'Cow') face.push(Q([hx - 14, hy - r + 4, hx - 22, hy - r - 14]), Q([hx + 14, hy - r + 4, hx + 22, hy - r - 14]));
    if (kind === 'Giraffe') face.push(L(hx - 8, hy - r, hx - 10, hy - r - 16), L(hx + 8, hy - r, hx + 10, hy - r - 16), C(hx - 10, hy - r - 18, 4, 'A'), C(hx + 10, hy - r - 18, 4, 'A'));
    face.push(C(hx - r * 0.3, hy - r * 0.2, 4, 'S', null), C(hx + r * 0.35, hy - r * 0.2, 4, 'S', null));
    if (snout === 'long') face.push(E(hx + r * 0.65, hy + r * 0.45, r * 0.6, r * 0.38, '#f7f4ec'), C(hx + r * 1.1, hy + r * 0.35, 5, 'S', null));
    if (snout === 'wide') face.push(E(hx + r * 0.2, hy + r * 0.45, r * 0.62, r * 0.38, '#f58bb4'), C(hx, hy + r * 0.45, 3, 'S', null), C(hx + r * 0.4, hy + r * 0.45, 3, 'S', null));
    if (snout === 'tiny') face.push(P([hx - 5, hy + r * 0.15, hx + 7, hy + r * 0.15, hx + 1, hy + r * 0.38], '#d6456f'), Q([hx - 10, hy + r * 0.55, hx + 1, hy + r * 0.68, hx + 12, hy + r * 0.55]));
    part('face', head, [0, 0], face, { z: 1 });
    if (snout === 'trunk') part('trunk', head, [hx + r * 0.25, hy + r * 0.3], [P([-9, 0, 9, 0, 14, 40, 34, 56, 30, 68, 4, 56, -6, 34], 'M')], { swing: true, z: 2 });
    dress(m, body, cfg, w, h, head, r, hx, hy);
    return;
  }
  if (kind === 'Fish' || kind === 'Shark' || kind === 'Whale') {
    const w = { Fish: 110, Shark: 190, Whale: 220 }[kind] * stretch, h = { Fish: 70, Shark: 66, Whale: 120 }[kind];
    const body = part('body', null, [0, -h], [E(0, 0, w / 2, h / 2, 'M')]);
    part('tail', body, [-w / 2 + 8, 0], [P(kind === 'Shark' ? [0, 0, -46, -44, -26, 0, -38, 30] : [0, 0, -40, -30, -30, 0, -40, 30], 'A')], { swing: true, z: -1 });
    part('top_fin', body, [0, -h / 2 + 6], kind === 'Shark' ? [P([-24, 4, 6, -48, 26, 4], 'M')] : kind === 'Whale' ? [Q([30, -4, 24, -34, 10, -46]), Q([30, -4, 38, -34, 54, -44])] : [P([-20, 4, -4, -24, 24, 2], 'A')], { swing: true, z: -1 });
    part('side_fin', body, [0, h * 0.15], [P([0, 0, -26, 30, 8, 18], 'A')], { swing: true, z: 1 });
    const face = [C(w * 0.28, -h * 0.12, 8, '#ffffff'), C(w * 0.29, -h * 0.12, 4, 'S', null)];
    face.push(kind === 'Shark' ? P([w * 0.2, h * 0.14, w * 0.26, h * 0.27, w * 0.31, h * 0.14, w * 0.36, h * 0.27, w * 0.41, h * 0.12], '#ffffff') : Q([w * 0.26, h * 0.16, w * 0.36, h * 0.24, w * 0.46, h * 0.1]));
    const head = part('face', body, [0, 0], face, { z: 2 });
    dress(m, body, cfg, w, h, head, h * 0.4, w * 0.2, 0);
    return;
  }
  if (kind === 'Bird' || kind === 'Duck' || kind === 'Penguin') {
    const penguin = kind === 'Penguin';
    const w = (penguin ? 78 : kind === 'Duck' ? 110 : 84) * stretch, h = penguin ? 110 : 66, leg = penguin ? 10 : 26;
    const body = part('body', null, [0, -leg - h / 2], [E(0, 0, w / 2, h / 2, penguin ? 'S' : 'M')]);
    if (penguin) part('tummy', body, [0, 0], [E(4, 8, w * 0.32, h * 0.38, '#ffffff', null)], { z: 1 });
    for (const [n, x] of [['left_leg', -14], ['right_leg', 14]]) part(n, body, [x, h / 2 - 6], [L(0, 0, 0, leg + 6, '#f58a2e'), L(0, leg + 6, 14, leg + 6, '#f58a2e')], { swing: true, z: -1 });
    part('tail', body, [-w / 2 + 8, 0], penguin ? [] : [P([0, -4, -28, -22, -22, 10], 'A')], { swing: true, z: -1 });
    const hx = penguin ? 0 : w * 0.34, hy = penguin ? -h * 0.55 : -h * 0.62, r = penguin ? 28 : 24;
    const head = part('head', body, [0, 0], [C(hx, hy, r, penguin ? 'S' : 'M'), ...(penguin ? [E(hx + 4, hy + 4, r * 0.65, r * 0.6, '#ffffff', null)] : [])], { swing: true, z: 2 });
    part('face', head, [0, 0], [C(hx + 6, hy - 5, 4, 'S', null), P(kind === 'Duck' ? [hx + r - 6, hy, hx + r + 28, hy + 4, hx + r - 6, hy + 12] : [hx + r - 6, hy - 2, hx + r + 16, hy + 5, hx + r - 6, hy + 12], '#f58a2e')], { z: 3 });
    part('wing', body, [-4, -h * 0.15], [P(penguin ? [-w * 0.35, 0, -w * 0.62, h * 0.45, -w * 0.3, h * 0.25] : [8, 0, -w * 0.34, -6, -w * 0.22, 26, 4, 18], 'A')], { swing: true, z: 4 });
    dress(m, body, cfg, w, h, head, r, hx, hy);
    return;
  }
  if (kind === 'Snake') {
    const body = part('body', null, [-80 * stretch, -18], [C(0, 0, 14, 'M')]);
    let parent = body;
    for (let i = 1; i <= 7; i++) parent = part('ring' + i, parent, [22 * stretch, 0], [C(0, 0, 15 + (i > 4 ? 1 : 0), 'M'), ...(cfg.pattern === 1 ? [C(0, -3, 5, 'A', null)] : []), ...(cfg.pattern === 2 && i % 2 ? [L(0, -13, 0, 13, 'A')] : [])], { swing: true, z: i });
    const head = part('head', parent, [22, -4], [E(8, -4, 28, 21, 'M'), C(18, -10, 4, 'S', null), Q([34, 0, 52, 2, 62, -6], '#e8483f'), L(52, 2, 62, 8, '#e8483f')], { swing: true, z: 10 });
    dress(m, body, { ...cfg, pattern: cfg.pattern > 2 ? cfg.pattern : 0 }, 40, 30, head, 20, 8, -4);
    return;
  }
  // spider
  const r = 34 * stretch;
  const body = part('body', null, [0, -58], [C(0, 0, r, 'M')]);
  for (let i = 0; i < 4; i++) {
    for (const [side, k] of [['left', -1], ['right', 1]]) {
      part(`${side}_leg${i + 1}`, body, [k * r * 0.7, -12 + i * 8], [Q([0, 0, k * (26 + i * 7), -30 + i * 14, k * (36 + i * 12), 58 - (-12 + i * 8)])], { swing: true, z: -1 });
    }
  }
  const head = part('face', body, [0, 0], [C(-11, -6, 9, '#ffffff'), C(11, -6, 9, '#ffffff'), C(-11, -6, 4, 'S', null), C(11, -6, 4, 'S', null), Q([-12, 12, 0, 19, 12, 12])], { z: 2 });
  dress(m, body, cfg, r * 2, r * 2, head, r, 0, 0);
}

// ---------- vehicles (150) ----------
export const VEHICLES = ['Car', 'Taxi', 'Police car', 'Truck', 'Bus', 'Van', 'Race car', 'Fire truck', 'Bike', 'Motorbike', 'Train', 'Plane', 'Helicopter', 'Boat', 'Rocket'];
export const TRIMS = ['Plain', 'Stripe', 'Flag', 'Luggage', 'Star', 'Big wheels', 'Spoiler', 'Lights', 'Balloons', 'Driver'];

function wheel(m, name, x, y, r) {
  m.part(name, 'body', [x, y], [C(0, 0, r, '#33333a'), C(0, 0, r * 0.45, '#c9ccd4'), L(-r * 0.45, 0, r * 0.45, 0), L(0, -r * 0.45, 0, r * 0.45)], { swing: true, z: 3 });
}

function vehicle(m, cfg) {
  const { part } = m;
  const kind = VEHICLES[cfg.model];
  const k = [0.88, 1, 1.12][cfg.length];
  const big = cfg.trim === 5 ? 1.4 : 1;
  const body = part('body', null, [0, 0], []);
  const shell = m.parts[0].s;
  let w = 220 * k, roof = -130, front = w / 2;
  const win = (x, y, ww, h) => R(x, y, ww, h, '#cfeaf7');
  const wheels = (xs, r) => xs.forEach((x, i) => wheel(m, 'wheel' + (i + 1), x * k, -r * big, r * big));
  if (kind === 'Car' || kind === 'Taxi' || kind === 'Police car') {
    shell.push(P([-w / 2, -30, -w / 2, -70, -w * 0.28, -74, -w * 0.18, -122, w * 0.16, -122, w * 0.3, -74, w / 2, -66, w / 2, -30], 'M'), win(-w * 0.15, -112, w * 0.13, 36), win(w * 0.02, -112, w * 0.13, 36));
    if (kind === 'Taxi') shell.push(R(-18, -140, 36, 18, '#f9c80e'));
    if (kind === 'Police car') shell.push(R(-22, -138, 20, 16, '#e8483f'), R(2, -138, 20, 16, '#3d6fd1'), R(-w / 2, -58, w, 10, '#ffffff', null));
    wheels([-66, 66], 28); roof = -122;
  } else if (kind === 'Truck') {
    shell.push(R(-w / 2, -140, w * 0.62, 104, 'A'), P([w * 0.14, -36, w * 0.14, -120, w * 0.36, -120, w / 2, -80, w / 2, -36], 'M'), win(w * 0.19, -110, w * 0.15, 30)); wheels([-78, -30, 76], 26); roof = -140;
  } else if (kind === 'Bus') {
    w = 270 * k; front = w / 2;
    shell.push(R(-w / 2, -150, w, 118, 'M')); for (let i = 0; i < 4; i++) shell.push(win(-w / 2 + 14 + i * (w - 28) / 4, -134, (w - 28) / 4 - 10, 40)); wheels([-90, 90], 28); roof = -150;
  } else if (kind === 'Van') {
    shell.push(P([-w / 2, -34, -w / 2, -134, w * 0.18, -134, w / 2, -84, w / 2, -34], 'M'), win(w * 0.12, -122, w * 0.2, 36), L(-10, -134, -10, -34)); wheels([-68, 68], 27); roof = -134;
  } else if (kind === 'Race car') {
    shell.push(P([-w / 2, -26, -w / 2, -74, -w * 0.34, -70, -w * 0.3, -48, -w * 0.04, -50, w * 0.06, -78, w * 0.16, -50, w / 2, -38, w / 2, -26], 'M'), C(20, -42, 15, '#ffffff'), L(20, -50, 20, -34)); wheels([-72, 74], 25); roof = -78;
  } else if (kind === 'Fire truck') {
    shell.push(R(-w / 2, -110, w * 0.66, 76, 'M'), R(w * 0.16, -134, w * 0.34, 100, 'M'), win(w * 0.24, -122, w * 0.18, 34));
    part('ladder', body, [-w * 0.4, -118], [L(0, 0, w * 0.55, -14), L(0, -16, w * 0.55, -30), ...Array.from({ length: 7 }, (_, i) => L(i * w * 0.08 + 6, -i * 2, i * w * 0.08 + 6, -16 - i * 2))], { swing: true, z: 1 });
    wheels([-76, -26, 74], 26); roof = -134;
  } else if (kind === 'Bike' || kind === 'Motorbike') {
    w = 160 * k; front = w / 2;
    if (kind === 'Bike') shell.push(Q([-56, -42, -16, -96, 40, -96, 56, -42]), Q([-56, -42, 0, -42, -16, -96]), L(0, -42, 40, -96), L(-28, -102, -2, -102), Q([40, -96, 36, -122, 58, -124]));
    else shell.push(P([-52, -52, -40, -86, 10, -80, 26, -96, 48, -90, 56, -52, 10, -40, -30, -40], 'M'), R(-44, -100, 52, 14, 'S'), Q([40, -92, 36, -120, 58, -122]));
    wheels([-56, 56], kind === 'Bike' ? 40 : 32); roof = -122;
  } else if (kind === 'Train') {
    shell.push(R(-w / 2, -150, w * 0.34, 118, 'M'), win(-w * 0.43, -136, w * 0.2, 42), R(-w * 0.16, -104, w * 0.58, 72, 'A'), R(w * 0.22, -146, 26, 42, 'S'), P([w * 0.42, -40, w / 2 + 18, -26, w * 0.42, -26], 'S'), R(-w / 2 - 6, -162, w * 0.36 + 6, 14, 'S'));
    wheels([-78, -22, 30, 80], 25); roof = -162;
  } else if (kind === 'Plane') {
    shell.push(P([-w / 2, -96, -w * 0.36, -92, w * 0.28, -96, w / 2, -74, w * 0.34, -50, -w * 0.3, -54], 'M'), P([-w / 2, -96, -w * 0.52, -150, -w * 0.34, -92], 'A'), win(w * 0.22, -90, 26, 18), C(-20, -76, 7, '#cfeaf7'), C(8, -76, 7, '#cfeaf7'));
    part('wing', body, [0, -66], [P([-22, 0, -58, 44, -20, 42, 34, 0], 'A')], { swing: true, z: 2 });
    part('propeller', body, [w / 2 + 4, -74], [E(0, -22, 6, 22, '#c9ccd4'), E(0, 22, 6, 22, '#c9ccd4'), C(0, 0, 6, 'S')], { swing: true, z: 2 });
    wheels([-20, 46], 14); roof = -96;
  } else if (kind === 'Helicopter') {
    w = 200 * k;
    shell.push(E(20, -80, 68 * k, 48, 'M'), P([-34 * k, -92, -w / 2 - 20, -96, -w / 2 - 20, -82, -34 * k, -66], 'M'), E(44 * k, -88, 28, 22, '#cfeaf7'), L(-20, -32, -26, -8), L(54, -32, 60, -8), L(-52, -8, 86, -8), L(20, -128, 20, -148));
    part('propeller', body, [20, -148], [E(-60, 0, 60, 7, '#c9ccd4'), E(60, 0, 60, 7, '#c9ccd4'), C(0, 0, 7, 'S')], { swing: true, z: 2 });
    part('tail_rotor', body, [-w / 2 - 20, -90], [L(0, -26, 0, 26), L(-26, 0, 26, 0)], { swing: true, z: 2 });
    front = 90; roof = -148;
  } else if (kind === 'Boat') {
    shell.push(P([-w / 2, -64, w / 2 + 20, -64, w * 0.34, -6, -w * 0.36, -6], 'M'), L(0, -64, 0, -190));
    part('sail', body, [0, -180], [P([6, 0, 78 * k, 92, 6, 92], '#ffffff'), P([-6, 16, -62 * k, 92, -6, 92], 'A')], { swing: true, z: 1 });
    roof = -190;
  } else { // rocket
    w = 90 * k; front = w / 2;
    shell.push(P([-w / 2, -50, -w / 2, -170, 0, -246, w / 2, -170, w / 2, -50], 'M'), P([-w / 2, -170, 0, -246, w / 2, -170], 'A'), C(0, -138, 20 * k, '#cfeaf7'), P([-w / 2, -96, -w / 2 - 30, -34, -w / 2, -50], 'A'), P([w / 2, -96, w / 2 + 30, -34, w / 2, -50], 'A'));
    part('flame', body, [0, -50], [P([-22, 0, -12, 34, 0, 18, 12, 46, 22, 0], '#f58a2e'), P([-10, 0, 0, 22, 10, 0], '#f9c80e', null)], { swing: true, z: -1 });
    roof = -246;
  }
  const x = kind === 'Rocket' ? 0 : -w * 0.2;
  const trims = [
    [],
    [L(-w * 0.36, -52, w * 0.36, -52, 'A'), L(-w * 0.36, -60, w * 0.36, -60, '#ffffff')],
    [L(x, roof, x, roof - 54), P([x, roof - 54, x + 40, roof - 42, x, roof - 30], 'A')],
    [R(x - 30, roof - 26, 36, 26, '#8c5a3b'), R(x + 8, roof - 18, 30, 18, 'A')],
    [P(star(0, -58, 20, 9, 5), '#f9c80e')],
    [],
    [P([-w / 2 - 14, -108, -w / 2 + 28, -108, -w / 2 + 22, -96, -w / 2 - 8, -96], 'A'), L(-w / 2 + 8, -96, -w / 2 + 12, -68)],
    [C(front - 4, -58, 9, '#f9c80e'), L(front + 12, -58, front + 34, -64, '#f9c80e'), L(front + 12, -48, front + 34, -44, '#f9c80e')],
    [L(x, roof, x - 18, roof - 62), L(x, roof, x + 14, roof - 76), E(x - 20, roof - 82, 18, 22, 'A'), E(x + 16, roof - 96, 18, 22, '#f9c80e')],
    [C(x + 20, roof - 20, 19, '#f2c7a0'), C(x + 14, roof - 22, 3, 'S', null), C(x + 28, roof - 22, 3, 'S', null), Q([x + 12, roof - 12, x + 21, roof - 7, x + 30, roof - 12]), P([x + 2, roof - 34, x + 38, roof - 34, x + 20, roof - 50], 'A')],
  ][cfg.trim];
  part('trim', body, [0, 0], trims, { z: 4 });
}

// ---------- props (150) ----------
export const PROPS = ['Tree', 'Pine', 'House', 'Flower', 'Chair', 'Table', 'Ball', 'Cake', 'Balloon', 'Umbrella', 'Lamp', 'Book', 'Present', 'Bed', 'Sword'];

function prop(m, cfg) {
  const { part } = m;
  const kind = PROPS[cfg.thing], v = cfg.look;
  const s = v % 5, t = Math.floor(v / 5); // two ways to differ: 5 x 2
  const body = part('body', null, [0, 0], []);
  const out = m.parts[0].s;
  const top = (shapes, y = 0, extra = {}) => part('top', body, [0, y], shapes, { swing: true, z: 1, ...extra });
  const more = (shapes) => part('detail', body, [0, 0], shapes, { z: 2 });
  if (kind === 'Tree') {
    const h = 90 + s * 18;
    out.push(P([-14, 0, -9, -h, 9, -h, 14, 0], '#8c5a3b'));
    top([C(-32, -20, 40, 'M'), C(32, -20, 40, 'M'), C(0, -54 - s * 4, 46, 'M')], -h);
    more(t ? Array.from({ length: s + 2 }, (_, i) => C(-40 + i * 80 / (s + 1), -h - 18 - (i % 2) * 36, 9, 'A')) : []);
  } else if (kind === 'Pine') {
    const layers = 2 + (s % 3), width = s > 2 ? 78 : 58;
    out.push(R(-10, -34, 20, 34, '#8c5a3b'));
    top(Array.from({ length: layers }, (_, i) => P([-width + i * 12, -i * 42, 0, -76 - i * 42, width - i * 12, -i * 42], 'M')), -30);
    more(t ? [P(star(0, -30 - 76 - (layers - 1) * 42, 15, 7, 5), '#f9c80e')] : []);
  } else if (kind === 'House') {
    const w = 90 + s * 16, h = t ? 150 : 96;
    out.push(R(-w / 2, -h, w, h, 'M'), R(-16, -52, 32, 52, '#8c5a3b'), C(8, -26, 3, 'S', null));
    for (let y = -h + 16; y < -66; y += 56) out.push(R(-w / 2 + 12, y, 26, 26, '#cfeaf7'), R(w / 2 - 38, y, 26, 26, '#cfeaf7'));
    top([P([-w / 2 - 18, 0, 0, -50 - s * 8, w / 2 + 18, 0], 'A')], -h);
    more(s % 2 ? [R(w / 4, -h - 46, 18, 36, '#8e929c')] : []);
  } else if (kind === 'Flower') {
    const h = 70 + (v % 3) * 24, n = 4 + s;
    out.push(L(0, 0, 0, -h, '#3f9e5a'), E(18, -h * 0.4, 20, 9, '#9ccc45'));
    const petals = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return C(Math.round(Math.cos(a) * 24), Math.round(Math.sin(a) * 24), 15 + t * 4, 'M'); });
    top([...petals, C(0, 0, 15, '#f9c80e')], -h);
    more(t ? [C(-5, -h - 4, 3, 'S', null), C(5, -h - 4, 3, 'S', null), Q([-7, -h + 4, 0, -h + 9, 7, -h + 4])] : [E(-18, -h * 0.25, 20, 9, '#9ccc45')]);
  } else if (kind === 'Chair') {
    const w = 60 + s * 10, back = t ? 80 : 60;
    out.push(R(-w / 2, -64, w, 12, 'M'), L(-w / 2 + 6, -52, -w / 2 + 6, 0), L(w / 2 - 6, -52, w / 2 - 6, 0));
    top([R(-w / 2, -back, 12, back, 'M'), ...(s % 2 ? [R(-w / 2 + 12, -back, w * 0.4, 14, 'A')] : [R(-w / 2, -back - 12, 12, 12, 'A')])], -64);
  } else if (kind === 'Table') {
    const w = 110 + s * 24, h = 70 + (t ? 20 : 0);
    out.push(L(-w / 2 + 12, -h, -w / 2 + 12, 0), L(w / 2 - 12, -h, w / 2 - 12, 0), ...(s % 2 ? [R(-w / 2 + 12, -h * 0.4, w - 24, 8, 'A')] : []));
    top([R(-w / 2, -14, w, 14, 'M'), ...(t ? [C(-w / 5, -28, 13, '#e8483f'), L(-w / 5, -41, -w / 5 + 5, -50)] : [R(w / 8, -40, 20, 26, '#cfeaf7')])], -h);
  } else if (kind === 'Ball') {
    const r = 22 + s * 9;
    const marks = t ? [P(star(0, 0, r * 0.6, r * 0.28, 5), 'A')] : [Q([-r, 0, -r * 0.4, r * 0.35, r * 0.4, r * 0.35, r, 0]), Q([0, -r, -r * 0.35, 0, 0, r])];
    top([C(0, 0, r, 'M'), ...marks], -r);
  } else if (kind === 'Cake') {
    const tiers = 1 + t + (s > 2 ? 1 : 0), w = 100 + s * 8;
    out.push(E(0, -4, w / 2 + 22, 10, '#c9ccd4'));
    for (let i = 0; i < tiers; i++) { const ww = w - i * 24; out.push(R(-ww / 2, -40 - i * 34, ww, 34, i % 2 ? 'A' : 'M'), Q([-ww / 2, -34 - i * 34, -ww / 4, -26 - i * 34, 0, -34 - i * 34, ww / 4, -26 - i * 34, ww / 2, -34 - i * 34], '#ffffff')); }
    const n = 1 + (s % 3);
    top(Array.from({ length: n }, (_, i) => { const x = (i - (n - 1) / 2) * 18; return [R(x - 3, -26, 6, 26, '#ffffff'), E(x, -34, 5, 9, '#f58a2e')]; }).flat(), -40 - (tiers - 1) * 34);
  } else if (kind === 'Balloon') {
    const n = 1 + s;
    const strings = [], balls = [];
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * 34, y = -80 - (i % 2) * 30;
      strings.push(L(0, 0, x, y + 26));
      balls.push(t ? P([x, y - 30, x + 10, y - 8, x + 28, y, x + 10, y + 10, x, y + 30, x - 10, y + 10, x - 28, y, x - 10, y - 8], i % 2 ? 'A' : 'M') : E(x, y, 22, 28, i % 2 ? 'A' : 'M'));
    }
    top([...strings, ...balls], -20);
  } else if (kind === 'Umbrella') {
    const w = 60 + s * 10, h = 120 + t * 30;
    out.push(L(0, -8, 0, -h), Q([0, -8, -6, 4, -18, -2]));
    top([P([-w, 0, -w * 0.7, -34, 0, -52, w * 0.7, -34, w, 0], 'M'), ...(s % 2 ? [P([-w * 0.33, 0, 0, -52, w * 0.33, 0], 'A')] : [Q([-w, 0, -w / 2, -10, 0, 0, w / 2, -10, w, 0])]), L(0, -52, 0, -62)], -h);
  } else if (kind === 'Lamp') {
    const h = 90 + s * 22;
    out.push(E(0, -6, 30, 8, 'A'), L(0, -8, t ? 20 : 0, -h / 2), L(t ? 20 : 0, -h / 2, 0, -h));
    top([P(s % 2 ? [-18, -44, 18, -44, 36, 0, -36, 0] : [-30, -22, -12, -46, 12, -46, 30, -22, 30, 0, -30, 0], 'M'), C(0, 6, 10, '#f9c80e')], -h);
  } else if (kind === 'Book') {
    const n = 1 + s, w = 80;
    for (let i = 0; i < n - 1; i++) out.push(R(-w / 2 + (i % 2) * 8, -22 * (i + 1), w, 22, i % 2 ? 'A' : 'M'), L(-w / 2 + 6 + (i % 2) * 8, -22 * (i + 1) + 11, w / 2 - 6, -22 * (i + 1) + 11, '#ffffff'));
    top(t ? [P([-56, -40, 0, -30, 56, -40, 56, 0, 0, 8, -56, 0], '#ffffff'), L(0, -30, 0, 8), L(-44, -24, -10, -18), L(10, -18, 44, -24)] : [R(-w / 2, -24, w, 24, 'M'), R(-10, -18, 30, 12, '#ffffff')], -22 * (n - 1));
  } else if (kind === 'Present') {
    const w = 60 + s * 16, h = t ? 100 : 66;
    out.push(R(-w / 2, -h, w, h, 'M'), R(-8, -h, 16, h, 'A'));
    top([R(-w / 2 - 7, -18, w + 14, 18, 'M'), E(-18, -28, 18, 10, 'A'), E(18, -28, 18, 10, 'A'), C(0, -22, 7, 'A')], -h);
  } else if (kind === 'Bed') {
    const w = 150 + s * 18;
    out.push(R(-w / 2, -50, w, 28, '#ffffff'), L(-w / 2 + 4, -22, -w / 2 + 4, 0), L(w / 2 - 4, -22, w / 2 - 4, 0), R(-w / 2 - 12, -96 - t * 30, 14, 96 + t * 30, '#8c5a3b'));
    top([R(-w * 0.18, -16, w * 0.68, 30, 'M'), ...(s % 2 ? [L(0, -16, 0, 14, 'A'), L(w * 0.24, -16, w * 0.24, 14, 'A')] : [])], -42);
    more([E(-w / 2 + 28, -58, 24, 13, 'A')]);
  } else { // sword
    const len = 80 + s * 20;
    top([P(t ? [-9, -28, -14, -len, 0, -len - 40, 8, -len, 9, -28] : [-9, -28, -9, -len - 12, 0, -len - 32, 9, -len - 12, 9, -28], '#c9ccd4'), L(0, -34, 0, -len - 14), R(-28 - (s % 2) * 8, -30, 56 + (s % 2) * 16, 11, 'M'), R(-6, -20, 12, 30, '#8c5a3b'), C(0, 14, 8, 'A')], -22);
  }
}

// ---------- sprites: little animated effects (100) ----------
export const SPRITES = ['Boom', 'Stars', 'Hearts', 'Fire', 'Smoke', 'Rain cloud', 'Sparkles', 'Music', 'Lightning', 'Bubbles'];

function sprite(m, cfg) {
  const { part } = m;
  const kind = SPRITES[cfg.effect], v = cfg.look;
  const n = 3 + (v % 5), wide = v >= 5;
  const body = part('body', null, [0, -90], []);
  const bit = (i, j, shapes) => part('bit' + (i + 1), body, j, shapes, { swing: true, z: 1 });
  const spread = (i, rx = 70, ry = 70) => { const a = i / n * Math.PI * 2 + 0.3; return [Math.round(Math.cos(a) * rx * (wide ? 1.4 : 1)), Math.round(Math.sin(a) * ry)]; };
  const heart = (r, f) => P([0, r, -r, -r * 0.1, -r * 0.85, -r * 0.75, -r * 0.35, -r * 0.8, 0, -r * 0.35, r * 0.35, -r * 0.8, r * 0.85, -r * 0.75, r, -r * 0.1], f);
  if (kind === 'Boom') {
    m.parts[0].s = [P(star(0, 0, wide ? 92 : 72, 40, n + 5), 'M'), P(star(0, 0, 46, 22, n + 3, 0.3), '#f9c80e'), C(0, 0, 14, '#ffffff', null)];
    for (let i = 0; i < n; i++) bit(i, spread(i, 100, 100), [P([-9, 0, 0, -16, 9, 0, 0, 7], 'A')]);
  } else if (kind === 'Stars') {
    for (let i = 0; i < n; i++) bit(i, spread(i), [P(star(0, 0, 24 + (i % 2) * 10, 11, wide ? 6 : 5), i % 2 ? 'A' : 'M')]);
  } else if (kind === 'Hearts') {
    for (let i = 0; i < n; i++) bit(i, spread(i, 60, 74), [heart(18 + (i % 3) * 7, i % 2 ? 'A' : 'M')]);
  } else if (kind === 'Fire') {
    m.parts[0].j = [0, 0];
    for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (wide ? 34 : 20), h = 60 + ((i * 37 + v * 11) % 60); bit(i, [x, 0], [P([-20, 0, -14, -h * 0.5, -3, -h, 6, -h * 0.55, 15, -h * 0.75, 20, 0], 'M'), P([-9, 0, 0, -h * 0.45, 9, 0], '#f9c80e', null)]); }
    part('logs', body, [0, 0], [L(-50, 6, 50, -8, '#8c5a3b'), L(-50, -8, 50, 6, '#8c5a3b')], { z: 2 });
  } else if (kind === 'Smoke') {
    for (let i = 0; i < n; i++) bit(i, [(i % 2 ? 1 : -1) * (wide ? 30 : 14), 70 - i * 34], [C(0, 0, 18 + i * 5, i % 2 ? '#c9ccd4' : '#f7f4ec'), C(18, 8, 10 + i * 3, '#c9ccd4')]);
  } else if (kind === 'Rain cloud') {
    m.parts[0].j = [0, -190];
    const w = wide ? 90 : 62;
    m.parts[0].s = [E(0, 6, w, 30, 'M'), C(-w * 0.4, -8, 30, 'M'), C(w * 0.25, -18, 38, 'M')];
    for (let i = 0; i < n; i++) bit(i, [Math.round(-w + 14 + i * (2 * w - 28) / (n - 1)), 62 + (i % 2) * 30], [P([0, -16, 7, 2, 0, 9, -7, 2], '#68c3ef')]);
  } else if (kind === 'Sparkles') {
    for (let i = 0; i < n; i++) bit(i, spread(i, 80, 60), [P(star(0, 0, 18 + (i % 3) * 8, 4, 4, wide ? 0.7 : 0), i % 2 ? '#ffffff' : 'M')]);
  } else if (kind === 'Music') {
    for (let i = 0; i < n; i++) bit(i, spread(i, 70, 55), i % 2 && wide ? [E(-14, 12, 10, 7, 'S'), E(18, 8, 10, 7, 'S'), L(-5, 12, -5, -30), L(27, 8, 27, -34), L(-5, -30, 27, -34)] : [E(0, 12, 11, 8, 'M'), L(10, 12, 10, -28), Q([10, -28, 24, -18, 22, -4])]);
  } else if (kind === 'Lightning') {
    for (let i = 0; i < n; i++) { const h = 1 + (v % 2) * 0.3; bit(i, [(i - (n - 1) / 2) * (wide ? 52 : 36), -30 + (i % 2) * 50], [P([-4, -50 * h, 16, -50 * h, 4, -10, 18, -10, -14, 52 * h, -3, 6, -17, 6], 'M')]); }
  } else { // bubbles
    for (let i = 0; i < n; i++) { const r = 12 + ((i * 13 + v) % 24); bit(i, spread(i, 62, 76), [C(0, 0, r, wide ? 'A' : null), Q([-r * 0.55, -r * 0.15, -r * 0.35, -r * 0.5, 0, -r * 0.62], '#ffffff')]); }
  }
}

// ---------- backgrounds (100) ----------
export const SCENES = ['Meadow', 'City', 'Beach', 'Space', 'Sea', 'Desert', 'Snow', 'Night town', 'Classroom', 'Bedroom'];
export const TIMES = ['Day', 'Sunset', 'Night'];
export const AMOUNTS = ['Few', 'Some', 'Lots'];
export const WIDTH = 900, HEIGHT = 1200;

function rng(seed) {
  let s = (seed * 2654435761 + 12345) >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// -> { sky: [top, bottom], floor: y, layers: [{ n, s: [shapes] }] }
function background(cfg) {
  const kind = SCENES[cfg.scene];
  const r = rng(cfg.scene * 100 + cfg.look);
  const many = [4, 8, 14][cfg.amount];
  const floor = 960;
  const at = (a, b) => Math.round(a + r() * (b - a));
  const skies = [['#7ec8ff', '#d8f0ff'], ['#ff8c61', '#ffd89c'], ['#0b1640', '#31457c']];
  let sky = skies[cfg.time];
  const far = [], middle = [], ground = [], extras = [];
  const night = cfg.time === 2;
  const orb = () => (night ? [C(at(120, 780), at(90, 260), 46, '#f7f4ec', null)] : [C(at(120, 780), cfg.time ? at(500, 600) : at(90, 220), 62, '#f9c80e', null)]);
  const cloud = (x, y, k) => [E(x, y, 80 * k, 28 * k, '#ffffff', null), C(x - 24 * k, y - 18 * k, 28 * k, '#ffffff', null), C(x + 26 * k, y - 24 * k, 36 * k, '#ffffff', null)];
  const hill = (color, y, h) => { const pts = [0, HEIGHT]; let x = 0; while (x <= WIDTH) { pts.push(x, y - at(0, h)); x += at(120, 230); } pts.push(WIDTH, y - at(0, h), WIDTH, HEIGHT); return P(pts, color, null); };
  const tree = (x, y, k) => [R(x - 10 * k, y - 80 * k, 20 * k, 80 * k, '#8c5a3b', null), C(x, y - 110 * k, 55 * k, '#3f9e5a', null), C(x - 34 * k, y - 86 * k, 36 * k, '#4cae66', null), C(x + 34 * k, y - 86 * k, 36 * k, '#4cae66', null)];
  const stars = (n, h) => Array.from({ length: n }, () => P(star(at(20, 880), at(20, h), at(5, 12), 3, 4), '#ffffff', null));
  if (kind !== 'Classroom' && kind !== 'Bedroom' && kind !== 'Sea' && kind !== 'Space') {
    far.push(...orb());
    if (night) far.push(...stars(many * 3, 500)); else for (let i = 0; i < Math.ceil(many / 3); i++) far.push(...cloud(at(60, 840), at(80, 420), 0.7 + r() * 0.8));
  }
  if (kind === 'Meadow') {
    middle.push(hill('#9ccc45', 820, 120));
    ground.push(R(0, floor - 80, WIDTH, HEIGHT - floor + 80, '#5fb55a', null));
    for (let i = 0; i < many; i++) { const x = at(20, 880), y = at(floor - 40, 1170); extras.push(L(x, y, x, y - 30, '#3f9e5a'), C(x, y - 34, 11, ['#e8483f', '#f9c80e', '#f58bb4', '#ffffff'][i % 4], null)); }
    for (let i = 0; i < 1 + cfg.amount; i++) middle.push(...tree(at(60, 840), floor - 90, 0.7 + r() * 0.6));
  } else if (kind === 'City' || kind === 'Night town') {
    const dark = kind === 'Night town';
    if (dark) { sky = ['#080d26', '#27356b']; far.length = 0; far.push(...stars(many * 2, 380), C(at(100, 800), 130, 50, '#f7f4ec', null)); }
    let x = 0;
    while (x < WIDTH) {
      const w = at(90, 170), h = at(220, 340 + cfg.amount * 130);
      middle.push(R(x, floor - 90 - h, w, h, dark ? '#1c2248' : ['#8e929c', '#d9b07c', '#6d7fb0', '#c0766a'][at(0, 3)], null));
      for (let wy = floor - 60 - h; wy < floor - 140; wy += 64) for (let wx = x + 14; wx < x + w - 30; wx += 42) if (r() < 0.3 + cfg.amount * 0.2) middle.push(R(wx, wy, 22, 30, dark || night ? '#ffe45c' : '#cfeaf7', null));
      x += w + at(4, 18);
    }
    ground.push(R(0, floor - 90, WIDTH, 60, '#c9ccd4', null), R(0, floor - 30, WIDTH, HEIGHT - floor + 30, '#5d616b', null));
    for (let i = 0; i < 6; i++) extras.push(R(i * 170 + 30, floor + 100, 80, 14, '#ffffff', null));
  } else if (kind === 'Beach') {
    middle.push(R(0, 700, WIDTH, 200, '#3d9fd6', null));
    for (let i = 0; i < many; i++) { const x = at(0, 840), y = at(720, 860); middle.push(Q([x, y, x + 20, y - 10, x + 40, y, x + 60, y - 10], '#ffffff')); }
    ground.push(R(0, floor - 100, WIDTH, HEIGHT - floor + 100, '#f2d58c', null));
    const px = at(80, 200);
    extras.push(Q([px, floor - 40, px + 14, floor - 180, px + 44, floor - 300], '#8c5a3b'), E(px + 4, floor - 316, 70, 22, '#3f9e5a', null), E(px + 94, floor - 306, 70, 22, '#3f9e5a', null), E(px + 46, floor - 350, 30, 52, '#4cae66', null));
    for (let i = 0; i < many; i++) extras.push(P(star(at(20, 880), at(floor, 1170), 14, 7, 5), '#f58a2e', null));
  } else if (kind === 'Space') {
    sky = [['#02041a', '#1a1450'], ['#1a0428', '#52205e'], ['#000000', '#0b1030']][cfg.time];
    far.push(...stars(many * 7, 900));
    for (let i = 0; i < 1 + cfg.amount; i++) { const x = at(120, 780), y = at(120, 600), s = at(30, 90); middle.push(C(x, y, s, ['#e8483f', '#2fb5a8', '#8a5cc7', '#f58a2e'][at(0, 3)], null)); if (r() < 0.5) middle.push(Q([x - s * 1.6, y + 14, x, y + s * 0.5, x + s * 1.6, y - 14], '#ffffff')); }
    ground.push(hill('#8e929c', floor - 50, 40));
    for (let i = 0; i < many; i++) extras.push(E(at(30, 870), at(floor + 10, 1160), at(20, 60), at(8, 18), '#6d7078', null));
  } else if (kind === 'Sea') {
    sky = [['#4cc3e8', '#0d5c96'], ['#7a6ac2', '#123a6e'], ['#0c3050', '#020b1c']][cfg.time];
    for (let i = 0; i < 5; i++) { const x = at(0, 800); far.push(P([x, 0, x + 60, 0, x + 170, 900, x + 20, 900], 'rgba(255,255,255,0.09)', null)); }
    ground.push(hill('#d9b07c', floor + 10, 60));
    for (let i = 0; i < many; i++) { const x = at(20, 880), h = at(90, 260); extras.push(Q([x, floor + 40, x - 18, floor + 40 - h * 0.35, x + 16, floor + 40 - h * 0.7, x - 6, floor + 40 - h], i % 3 ? '#3f9e5a' : '#d6456f')); }
    for (let i = 0; i < many * 2; i++) middle.push(C(at(20, 880), at(80, 900), at(4, 14), null, '#cfeaf7'));
  } else if (kind === 'Desert') {
    middle.push(hill('#d9a35c', 860, 150));
    ground.push(hill('#e8bd6f', floor - 30, 50));
    for (let i = 0; i < 1 + Math.floor(many / 3); i++) { const x = at(60, 840), h = at(90, 190), y = at(floor - 20, floor + 20); extras.push(R(x - 16, y - h, 32, h, '#3f9e5a', null), R(x - 50, y - h * 0.7, 34, 18, '#3f9e5a', null), R(x - 50, y - h * 0.7 - 36, 18, 40, '#3f9e5a', null), R(x + 16, y - h * 0.5, 34, 18, '#3f9e5a', null), R(x + 32, y - h * 0.5 - 30, 18, 34, '#3f9e5a', null)); }
  } else if (kind === 'Snow') {
    middle.push(hill('#cfdcf0', 840, 160));
    ground.push(R(0, floor - 70, WIDTH, HEIGHT - floor + 70, '#f4f8ff', null));
    for (let i = 0; i < 1 + cfg.amount; i++) { const x = at(60, 840), k = 0.7 + r() * 0.6; middle.push(P([x - 60 * k, floor - 80, x, floor - 80 - 150 * k, x + 60 * k, floor - 80], '#2f7a4a', null), P([x - 24 * k, floor - 80 - 90 * k, x, floor - 80 - 150 * k, x + 24 * k, floor - 80 - 90 * k], '#ffffff', null)); }
    for (let i = 0; i < many * 5; i++) extras.push(C(at(0, 900), at(0, 1100), at(3, 7), '#ffffff', null));
  } else if (kind === 'Classroom') {
    sky = [['#f6e7c8', '#f1dcb4'], ['#f3cfa8', '#e9bd92'], ['#4a4766', '#3b3955']][cfg.time];
    middle.push(R(180, 220, 540, 320, '#2f6b52', '#8c5a3b'), Q([230, 310, 300, 300, 380, 320, 460, 300], '#ffffff'), C(620, 330, 34, null, '#ffffff'));
    for (let i = 0; i < Math.ceil(many / 2); i++) { const x = at(30, 800), c = COLORS[at(0, 11)]; (i % 2 ? far : middle).push(R(x, i % 2 ? at(60, 130) : at(580, 690), at(50, 90), at(40, 70), c, null)); }
    ground.push(R(0, floor - 90, WIDTH, HEIGHT - floor + 90, '#b9875a', null));
    for (let y = floor - 30; y < HEIGHT; y += 60) extras.push(L(0, y, WIDTH, y, '#9c6d45'));
  } else { // bedroom
    sky = [['#ffd9e4', '#ffc4d6'], ['#cdb8f0', '#b9a2e6'], ['#27305a', '#1d2446']][cfg.time];
    const wx = at(100, 520);
    middle.push(R(wx, 200, 260, 260, night ? '#0b1640' : '#bfe6ff', '#ffffff'), L(wx + 130, 200, wx + 130, 460, '#ffffff'), L(wx, 330, wx + 260, 330, '#ffffff'), ...(night ? [C(wx + 60, 260, 24, '#f7f4ec', null)] : [C(wx + 200, 260, 30, '#f9c80e', null)]));
    for (let i = 0; i < many; i++) far.push(P(star(at(30, 870), at(40, 800), at(12, 22), 7, 5), '#ffffff', null));
    ground.push(R(0, floor - 90, WIDTH, HEIGHT - floor + 90, '#8c5a3b', null));
    extras.push(E(450, floor + 80, 300 + cfg.amount * 30, 100, COLORS[at(0, 11)], null));
  }
  return { sky, floor, layers: [{ n: 'far', s: far }, { n: 'middle', s: middle }, { n: 'ground', s: ground }, { n: 'details', s: extras }] };
}

// ---------- the catalogue ----------
export const KINDS = {
  people: ['🧍', 'Stick people', 300], animals: ['🐶', 'Animals', 200], vehicles: ['🚗', 'Vehicles', 150],
  props: ['🌳', 'Props', 150], sprites: ['✨', 'Sprites', 100], backs: ['🏞️', 'Backgrounds', 100],
};

// What can be changed for each kind: [key, word, choices]
export const OPTIONS = {
  people: [['hat', 'Hat', HATS], ['face', 'Face', FACES], ['build', 'Body', BUILDS], ['head', 'Head size', SIZES], ['arms', 'Arms', LENGTHS], ['legs', 'Legs', LENGTHS]],
  animals: [['species', 'Animal', ANIMALS], ['length', 'Length', LENGTHS], ['pattern', 'Extra', PATTERNS]],
  vehicles: [['model', 'Vehicle', VEHICLES], ['length', 'Length', LENGTHS], ['trim', 'Extra', TRIMS]],
  props: [['thing', 'Thing', PROPS], ['look', 'Shape', Array.from({ length: 10 }, (_, i) => String(i + 1))]],
  sprites: [['effect', 'Effect', SPRITES], ['look', 'Shape', Array.from({ length: 10 }, (_, i) => String(i + 1))]],
  backs: [['scene', 'Place', SCENES], ['time', 'Time', TIMES], ['amount', 'Details', AMOUNTS], ['look', 'Layout', Array.from({ length: 10 }, (_, i) => String(i + 1))]],
};

const pick = (list, i) => list[i % list.length];

function define(kind, i) {
  let cfg, name, group;
  if (kind === 'people') {
    cfg = { hat: i % 10, face: Math.floor(i / 10) % 6, build: Math.floor(i / 60), head: 1, arms: 1, legs: 1 };
    group = HATS[cfg.hat];
    name = `${cfg.hat ? HATS[cfg.hat] : 'Stick'} ${Math.floor(i / 10) + 1}`;
  } else if (kind === 'animals') {
    const v = i % 10;
    cfg = { species: Math.floor(i / 10), length: [0, 1, 2, 0, 1][v % 5] , pattern: v % 5 };
    if (v >= 5) cfg.length = [2, 0, 1, 2, 0][v - 5];
    group = ANIMALS[cfg.species];
    name = `${group} ${v + 1}`;
  } else if (kind === 'vehicles') {
    const v = i % 10;
    cfg = { model: Math.floor(i / 10), length: [1, 0, 2][v % 3], trim: v };
    group = VEHICLES[cfg.model];
    name = `${group} ${v + 1}`;
  } else if (kind === 'props') {
    cfg = { thing: Math.floor(i / 10), look: i % 10 };
    group = PROPS[cfg.thing];
    name = `${group} ${cfg.look + 1}`;
  } else if (kind === 'sprites') {
    cfg = { effect: Math.floor(i / 10), look: i % 10 };
    group = SPRITES[cfg.effect];
    name = `${group} ${cfg.look + 1}`;
  } else {
    const v = i % 10;
    cfg = { scene: Math.floor(i / 10), look: v, time: v % 3, amount: Math.floor(v / 3) % 3 };
    group = SCENES[cfg.scene];
    name = `${group} ${v + 1}`;
  }
  const seed = i * 7 + Object.keys(KINDS).indexOf(kind) * 3;
  cfg.color = pick(COLORS.slice(0, 14), seed);
  cfg.accent = pick(COLORS.slice(0, 14), seed + 5);
  cfg.line = 5;
  cfg.ink = INK;
  return { id: `${kind}-${i}`, kind, name, group, cfg };
}

let cache = null;
export function catalog() {
  cache ||= Object.entries(KINDS).flatMap(([kind, [, , count]]) => Array.from({ length: count }, (_, i) => define(kind, i)));
  return cache;
}
let byId = null;
export function item(id) {
  byId ||= new Map(catalog().map((d) => [d.id, d]));
  return byId.get(id);
}

const BUILD = { people: person, animals: animal, vehicles: vehicle, props: prop, sprites: sprite };

// The parts of one item, with the child's choices laid over the defaults.
export function build(id, changes) {
  const def = item(id) || item('people-0');
  const cfg = { ...def.cfg, ...changes };
  if (def.kind === 'backs') return { def, cfg, scene: background(cfg) };
  const m = maker();
  BUILD[def.kind](m, cfg);
  return { def, cfg, parts: m.parts };
}
