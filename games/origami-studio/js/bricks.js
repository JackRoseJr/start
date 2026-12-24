// 500 toy-brick models: 25 families x 20 shapes. Every brick is its own
// adjustable part; the first brick of each group is the joint that swings.
// No Three.js here, so it is easy to test.
//
// Grid units: x and z in studs, y in plates (3 plates = 1 brick).

const STUD = 0.2, PLATE = 0.08;

const COLORS = ['#e8483f', '#3d6fd1', '#f9d13c', '#3f9e5a', '#f58a2e', '#8a5cc7', '#f58bb4', '#2fb5a8', '#9ccc45', '#68c3ef',
  '#d6456f', '#33407a', '#8c5a3b', '#d9b07c', '#a9adb5', '#5d616b', '#f7f4ec'];
const WHITE = '#f7f4ec', BLACK = '#2b2a30', GREY = '#a9adb5', DARK = '#5d616b', SKIN = '#f9d13c', BROWN = '#8c5a3b', GREEN = '#3f9e5a', GLASS = '#cfeaf7';

// A builder collects bricks into named groups.
function builder() {
  const groups = [];
  const g = (name, parent, joint) => {
    const group = { name, parent, joint, bricks: [] };
    groups.push(group);
    // b(x, y, z, width, height(plates), depth, colour): x,z are the centre, y the bottom
    const b = (x, y, z, w, h, d, c) => { group.bricks.push([x, y, z, w, h, d, c]); return b; };
    return b;
  };
  return { g, groups };
}

const eyes = (b, y, z, gap) => { for (const s of [-1, 1]) b(s * gap, y, z, 0.5, 1, 0.25, BLACK); };
const wheels = (g, zs, x) => {
  let i = 0;
  for (const z of zs) {
    for (const s of [-1, 1]) g('wheel_' + i++, 'body', [s * x, 2, z])(s * x, 0, z, 1, 4, 2, BLACK)(s * (x + 0.55), 1, z, 0.25, 2, 1, GREY);
  }
};

// Each family: (builder, c1, c2, a: 0..3 size step, v: 0..4 style)
const FAMILIES = {
  Person: ({ g }, c1, c2, a, v) => {
    const leg = 5 + a;
    const body = g('body', null, [0, leg, 0]);
    body(0, leg, 0, 4, 3, 2, c1)(0, leg + 3, 0, 4, 3, 2, c1);
    const top = leg + 6;
    const head = g('head', 'body', [0, top, 0]);
    head(0, top, 0, 2, 4, 2, SKIN);
    eyes(head, top + 2, 1.1, 0.45);
    head(0, top + 0.8, 1.1, 1, 0.4, 0.2, BLACK);
    if (v === 0) head(0, top + 4, 0, 3, 1, 3, c2)(0, top + 5, 0, 2, 2, 2, c2); // hat
    if (v === 1) head(0, top + 4, 0, 2, 1, 2, BROWN)(0, top, -1.25, 2, 4, 0.5, BROWN); // long hair
    if (v === 2) head(0, top + 4, 0, 3, 1, 2, c2)(0, top + 4, 1.5, 2, 1, 1, c2); // cap
    if (v === 3) head(0, top + 4, 0, 3, 1, 3, SKIN === c2 ? DARK : c2)(-1, top + 5, 0, 1, 2, 1, '#e3ad2f')(1, top + 5, 0, 1, 2, 1, '#e3ad2f'); // crown
    if (v === 4) head(0, top + 4, 0, 1, 3, 2, c2); // crest
    for (const s of [-1, 1]) {
      const side = s < 0 ? 'left' : 'right';
      g(side + '_arm', 'body', [s * 2.5, top - 1, 0])(s * 2.5, top - 3, 0, 1, 3, 1, c1)(s * 2.5, top - 6, 0, 1, 3, 1, c1)(s * 2.5, top - 7, 0, 1, 1, 1, SKIN);
      g(side + '_leg', 'body', [s, leg, 0])(s, 1, 0, 2, leg - 1, 2, c2)(s, 0, 0.5, 2, 1, 3, DARK);
    }
  },
  Dog: (m, c1, c2, a, v) => beast(m, c1, c2, a, v, 'flop'),
  Cat: (m, c1, c2, a, v) => beast(m, c1, c2, a, v, 'point'),
  Horse: (m, c1, c2, a, v) => beast(m, c1, c2, a, v, 'horse'),
  Bird: ({ g }, c1, c2, a, v) => {
    const len = 3 + a;
    const body = g('body', null, [0, 3, 0]);
    body(0, 3, 0, 3, 3, len, c1)(0, 6, 0, 3, 1, len - 1, c1);
    const head = g('head', 'body', [0, 7, len / 2 - 1]);
    const hy = 7 + (v === 4 ? 4 : 0);
    if (v === 4) head(0, 7, len / 2 - 0.5, 1, 4, 1, c1);
    head(0, hy, len / 2 - 0.5, 2, 3, 2, c1)(0, hy + 1, len / 2 + 1, 1, 1, 1 + (v % 2), '#f58a2e');
    eyes(head, hy + 2, len / 2 + 0.6, 0.6);
    if (v >= 2) head(0, hy + 3, len / 2 - 0.5, 1, v - 1, 1, c2);
    for (const s of [-1, 1]) {
      const side = s < 0 ? 'left' : 'right';
      g(side + '_wing', 'body', [s * 1.5, 5, 0])(s * (2.5 + a / 4), 5, 0, 2 + a / 2, 1, len - 1, c2);
      g(side + '_leg', 'body', [s * 0.8, 3, 0])(s * 0.8, 0, 0, 0.5, 3, 0.5, '#f58a2e')(s * 0.8, 0, 0.6, 1, 0.5, 1, '#f58a2e');
    }
    g('tail', 'body', [0, 5, -len / 2])(0, 5, -len / 2 - 0.5, 1 + (v % 3), 1, 1, c2);
  },
  Dino: (m, c1, c2, a, v) => lizard(m, c1, c2, a, v, false),
  Dragon: (m, c1, c2, a, v) => lizard(m, c1, c2, a, v, true),
  Robot: ({ g }, c1, c2, a, v) => {
    const leg = 3 + a;
    const body = g('body', null, [0, leg, 0]);
    body(0, leg, 0, 4, 6, 3, c1)(0, leg + 2, 1.6, 2, 2, 0.25, c2);
    const top = leg + 6;
    const head = g('head', 'body', [0, top, 0]);
    head(0, top, 0, 3, 4, 2, GREY);
    if (v === 1) head(0, top + 2, 1.1, 2, 1, 0.25, '#68c3ef');
    else eyes(head, top + 2, 1.1, 0.7);
    if (v % 2 === 0) head(0, top + 4, 0, 0.5, 3, 0.5, DARK)(0, top + 7, 0, 1, 1, 1, '#e8483f');
    if (v >= 3) for (const s of [-1, 1]) head(s * 1.75, top + 1, 0, 0.5, 2, v - 2, c2);
    for (const s of [-1, 1]) {
      const side = s < 0 ? 'left' : 'right';
      g(side + '_arm', 'body', [s * 2.5, top - 1, 0])(s * 2.5, top - 5, 0, 1, 5, 1, DARK)(s * 2.5, top - 7, 0, 1, 2, v === 2 ? 3 : 2, c2);
      g(side + '_leg', 'body', [s, leg, 0])(s, 1, 0, 1, leg - 1, 2, DARK)(s, 0, 0.5, 2, 1, 3, c2);
    }
  },
  Car: ({ g }, c1, c2, a, v) => {
    const len = 6 + a;
    const body = g('body', null, [0, 2, 0]);
    body(0, 2, 0, 4, 3, len, c1);
    if (v !== 3) body(0, 5, -0.5, 4, 3, len - 3, GLASS)(0, 8, -0.5, 4, 1, len - 3, c2);
    else body(0, 5, -1, 3, 2, 1, DARK)(0, 5, 1.2, 3, 2, 0.25, GLASS);
    if (v === 1) body(-1, 9, -0.5, 1, 1, 1, '#e8483f')(1, 9, -0.5, 1, 1, 1, '#3d6fd1');
    if (v === 2) body(0, 5, -len / 2 + 0.5, 4, 1, 1, c2)(0, 6, -len / 2 + 0.5, 4, 1, 1, c2);
    if (v === 4) body(0, 5, len / 2 - 1, 1, 1, 2, c2);
    for (const s of [-1, 1]) body(s * 1.2, 3, len / 2 + 0.15, 1, 1, 0.25, '#f9d13c');
    wheels(g, [len / 2 - 1.5, -len / 2 + 1.5], 2.5);
  },
  Truck: ({ g }, c1, c2, a, v) => {
    const len = 5 + a;
    const body = g('body', null, [0, 2, 0]);
    body(0, 2, 0, 4, 1, len + 4, DARK)(0, 3, len / 2 + 0.5, 4, 3, 3, c1)(0, 6, len / 2 + 0.5, 4, 3, 3, GLASS)(0, 9, len / 2 + 0.5, 4, 1, 3, c1);
    const back = g('load', 'body', [0, 3, -1.5]);
    if (v === 0) back(0, 3, -1.5, 4, 6, len, c2);
    if (v === 1) back(0, 3, -1.5, 4, 1, len, c2)(-1.5, 4, -1.5, 1, 3, len, c2)(1.5, 4, -1.5, 1, 3, len, c2);
    if (v === 2) back(0, 3, -1.5, 3, 5, len, GREY)(0, 8, -1.5, 2, 1, len - 1, GREY);
    if (v === 3) back(0, 3, -1.5, 4, 2, len, c2)(0, 5, -1.5, 1, 2, 1, DARK)(0, 7, 0, 1, 1, len, '#f9d13c');
    if (v === 4) { back(0, 3, -1.5, 4, 1, len, c2); for (let i = 0; i < 3; i++) back(0, 4 + i * 2, -1.5, 3 - i, 2, len - 1 - i, BROWN); }
    wheels(g, [len / 2 + 0.5, -1, -len / 2 - 1], 2.5);
  },
  Bus: ({ g }, c1, c2, a, v) => {
    const len = 8 + a * 2;
    const body = g('body', null, [0, 2, 0]);
    body(0, 2, 0, 4, 3, len, c1)(0, 5, 0, 4, 3, len, GLASS)(0, 8, 0, 4, 1, len, c1);
    for (let z = -len / 2 + 0.5; z < len / 2; z += 2 + (v % 2)) body(0, 5, z, 4.1, 3, 0.5, c1);
    if (v >= 2) { body(0, 9, 0, 4, 3, len - 2, GLASS); body(0, 12, 0, 4, 1, len - 2, c2); }
    if (v === 4) body(0, 13, 0, 2, 1, 2, '#f9d13c');
    if (v === 1) body(0, 9, 0, 2, 1, len - 4, c2);
    wheels(g, [len / 2 - 2, -len / 2 + 2], 2.5);
  },
  Train: ({ g }, c1, c2, a, v) => {
    const len = 7 + a;
    const body = g('body', null, [0, 2, 0]);
    body(0, 2, 0, 4, 1, len, DARK)(0, 3, 1.5, 3, 5, len - 4, c1)(0, 3, -len / 2 + 1.5, 4, 8, 3, c2)(0, 11, -len / 2 + 1.5, 5, 1, 4, DARK);
    const stack = g('chimney', 'body', [0, 8, len / 2 - 1.5]);
    stack(0, 8, len / 2 - 1.5, 1, 3 + v, 1, DARK)(0, 11 + v, len / 2 - 1.5, 2, 1, 2, v % 2 ? c2 : DARK);
    if (v >= 2) body(0, 8, 0, 2, 2, 1, '#e3ad2f');
    body(0, 1, len / 2 + 0.5, 4, 1, 1, '#e8483f');
    wheels(g, [len / 2 - 1.5, 0, -len / 2 + 1.5], 2.5);
  },
  Tractor: ({ g }, c1, c2, a, v) => {
    const len = 5 + a;
    const body = g('body', null, [0, 3, 0]);
    body(0, 3, 0, 3, 3, len, c1)(0, 6, -len / 2 + 1.5, 3, 5, 2.5, GLASS)(0, 11, -len / 2 + 1.5, 3, 1, 3, c2);
    body(1, 6, len / 2 - 1, 0.5, 2 + v, 0.5, DARK);
    if (v >= 3) body(0, 1, len / 2 + 1, 5, 3, 1, c2);
    if (v % 2) body(0, 6, 1, 2, 1, 2, c2);
    let i = 0;
    for (const s of [-1, 1]) {
      g('wheel_' + i++, 'body', [s * 2.25, 3.5, -len / 2 + 1.5])(s * 2.25, 0, -len / 2 + 1.5, 1.5, 7, 3, BLACK);
      g('wheel_' + i++, 'body', [s * 2, 2, len / 2 - 1])(s * 2, 0, len / 2 - 1, 1, 4, 2, BLACK);
    }
  },
  Plane: ({ g }, c1, c2, a, v) => {
    const len = 8 + a;
    const body = g('body', null, [0, 4, 0]);
    body(0, 4, 0, 2, 4, len, c1)(0, 8, 1.5, 2, 2, 2, GLASS)(0, 5, len / 2 + 0.5, 1, 2, 1, c2)(0, 8, -len / 2 + 0.5, 0.5, 5, 2, c2)(0, 6, -len / 2 + 0.5, 5, 1, 2, c2);
    for (const s of [-1, 1]) {
      const wing = g((s < 0 ? 'left' : 'right') + '_wing', 'body', [s, 5, 0]);
      wing(s * (3.5 + v / 2), 5, 0, 5 + v, 1, 3 - (v % 2), c2);
      if (v >= 2) wing(s * 3, 3, 0.5, 1, 2, 2, GREY);
    }
    g('propeller', 'body', [0, 6, len / 2 + 1.2])(0, 5.5, len / 2 + 1.2, 4, 1, 0.25, DARK);
    for (const [i, s] of [-1, 1].entries()) g('wheel_' + i, 'body', [s, 2, 1])(s, 0, 1, 0.5, 3, 1, BLACK);
  },
  Helicopter: ({ g }, c1, c2, a, v) => {
    const len = 5 + a;
    const body = g('body', null, [0, 3, 0]);
    body(0, 3, 0, 4, 5, len - 1, c1)(0, 4, len / 2, 3, 3, 1, GLASS)(0, 8, 0, 3, 1, len - 2, c2);
    g('tail', 'body', [0, 6, -len / 2 + 0.5])(0, 5, -len / 2 - 1.5, 1, 2, 4 + v, c1)(0, 7, -len / 2 - 3 - v / 2, 0.5, 4, 1, c2);
    const top = g('propeller', 'body', [0, 10, 0]);
    top(0, 9, 0, 1, 2, 1, DARK)(0, 11, 0, 11 + (v % 3), 1, 1, DARK);
    if (v >= 2) top(0, 11, 0, 1, 1, 11, DARK);
    for (const s of [-1, 1]) body(s * 1.5, 0, 0, 0.5, 1, len + 1, GREY)(s * 1.5, 1, 1, 0.5, 2, 0.5, GREY);
  },
  Boat: ({ g }, c1, c2, a, v) => {
    const len = 8 + a;
    const body = g('body', null, [0, 0, 0]);
    body(0, 0, 0, 4, 2, len - 2, c1)(0, 2, 0, 6, 3, len, c1)(0, 2, len / 2 + 1, 3, 3, 2, c1)(0, 5, 0, 4, 1, len - 2, '#d9b07c');
    const sail = g('sail', 'body', [0, 6, 0]);
    if (v <= 1) {
      sail(0, 6, 0, 0.5, 15, 0.5, BROWN);
      for (let i = 0; i < 4; i++) sail(0, 9 + i * 3, 0.6, 0.5, 3, 5 - i - v, v ? c2 : WHITE);
    } else {
      sail(0, 6, -1, 4, 4 + v, 3, WHITE)(0, 10 + v, -1, 4, 1, 3, c2);
      if (v >= 3) sail(0, 11 + v, -1, 1, 4, 1, DARK);
      if (v === 4) sail(0, 6, 2.5, 2, 3, 2, c2);
    }
  },
  Rocket: ({ g }, c1, c2, a, v) => {
    const tall = 3 + a;
    const body = g('body', null, [0, 3, 0]);
    for (let i = 0; i < tall; i++) body(0, 3 + i * 3, 0, 3, 3, 3, i % 2 && v % 2 ? c2 : c1);
    const top = 3 + tall * 3;
    body(0, top, 0, 2, 3, 2, c2)(0, top + 3, 0, 1, 2 + v, 1, c2);
    body(0, top - 4, 1.6, 1, 2, 0.25, GLASS);
    for (const [i, [x, z]] of [[-2, 0], [2, 0], [0, -2], [0, 2]].entries()) {
      if (v < 2 && i > 1) break;
      body(x, 1, z, 1, 6, 1, c2);
    }
    if (v === 4) for (const s of [-1, 1]) body(s * 2.5, 7, 0, 1, 6, 1, GREY);
    g('flame', 'body', [0, 3, 0])(0, 1, 0, 2, 2, 2, '#f58a2e')(0, 0, 0, 1, 1, 1, '#f9d13c');
  },
  House: ({ g }, c1, c2, a, v) => {
    const w = 6 + a, tall = 2 + (v % 3);
    const body = g('body', null, [0, 0, 0]);
    for (let i = 0; i < tall; i++) body(0, i * 3, 0, w, 3, 5, c1);
    body(-w / 4, 6.2 - 3, 2.6, 1.5, 2, 0.25, GLASS)(w / 4, 6.2 - 3, 2.6, 1.5, 2, 0.25, GLASS);
    g('door', 'body', [-1, 0, 2.7])(0, 0, 2.7, 2, 3, 0.25, BROWN);
    const roof = g('roof', 'body', [0, tall * 3, 0]);
    if (v === 4) roof(0, tall * 3, 0, w + 1, 1, 6, c2)(0, tall * 3 + 1, 0, w - 1, 1, 4, c2);
    else for (let i = 0; i < 3; i++) roof(0, tall * 3 + i * 2, 0, w + 1 - i * 2, 2, 6 - i, c2);
    if (v >= 2) roof(w / 2 - 1.5, tall * 3 + 2, -1, 1, 6, 1, DARK);
  },
  Castle: ({ g }, c1, c2, a, v) => {
    const tall = 3 + a, wall = v % 2 ? GREY : c1;
    const body = g('body', null, [0, 0, 0]);
    body(0, 0, 0, 6, tall * 2, 2, wall);
    for (let x = -2.5; x <= 2.5; x += 2) body(x, tall * 2, 0, 1, 2, 2, wall);
    for (const s of [-1, 1]) {
      const t = g((s < 0 ? 'left' : 'right') + '_tower', 'body', [s * 4.5, 0, 0]);
      for (let i = 0; i < tall; i++) t(s * 4.5, i * 3, 0, 3, 3, 3, wall);
      if (v < 3) t(s * 4.5, tall * 3, 0, 3, 2, 3, c2)(s * 4.5, tall * 3 + 2, 0, 1, 3, 1, c2);
      else for (const x of [-1, 1]) for (const z of [-1, 1]) t(s * 4.5 + x, tall * 3, z, 1, 2, 1, wall);
    }
    if (v === 1) body(0, tall * 2 - 3, 1.15, 2, 3, 0.25, c2);
  g('door', 'body', [0, 0, 1.2])(0, 0, 1.2, 2, 5, 0.25, BROWN);
    if (v >= 2) g('flag', 'body', [0, tall * 2 + 2, 0])(0, tall * 2, 0, 0.5, 6 + v, 0.5, DARK)(1, tall * 2 + 4 + v, 0, 2, 2, 0.5, c2);
  },
  Tree: ({ g }, c1, c2, a, v) => {
    const trunk = 6 + a * 2;
    const body = g('body', null, [0, 0, 0]);
    body(0, 0, 0, 2, trunk, 2, BROWN);
    const leaves = [GREEN, '#9ccc45', GREEN, '#f58bb4', '#f58a2e'][v];
    const top = g('top', 'body', [0, trunk, 0]);
    if (v === 2) for (let i = 0; i < 4; i++) top(0, trunk + i * 3, 0, 7 - i * 2 || 1, 3, 7 - i * 2 || 1, leaves);
    else top(0, trunk, 0, 6, 3, 6, leaves)(0, trunk + 3, 0, 5, 3, 5, leaves)(0, trunk + 6, 0, 3, 3, 3, v === 1 ? GREEN : leaves);
    if (v === 1) top(0, trunk + 9, 0, 1, 3, 1, GREEN);
  if (v >= 3) for (const [x, z] of [[-2, 3.1], [1, 3.1], [3.1, 0]]) top(x, trunk + 1, z, 1, 1, 0.5, c1);
  if (v === 4) body(2, 0, 0, 2, 2, 2, c2);
  },
  Flower: ({ g }, c1, c2, a, v) => {
    const stem = 7 + a * 2;
    const body = g('body', null, [0, 0, 0]);
    body(0, 0, 0, 3, 1, 3, BROWN)(0, 1, 0, 1, stem, 1, GREEN);
    g('left_wing', 'body', [-0.5, 4, 0])(-1.5, 4, 0, 2, 1, 1, '#9ccc45');
    const head = g('head', 'body', [0, stem + 3, 0]);
    head(0, stem + 1, 0, 2, 5, 1, '#f9d13c');
    const around = [[-2, 1], [2, 1], [0, 6], [0, -4]];
    if (v >= 2) around.push([-2, 5], [2, 5]);
    if (v >= 4) around.push([-2, -3], [2, -3]);
    for (const [x, y] of around) head(x, stem + 1 + y, 0, 2, v % 2 ? 4 : 5, 1, c1);
    if (v === 3) eyes(head, stem + 4, 0.6, 0.5);
  },
  Fish: ({ g }, c1, c2, a, v) => {
    const len = 5 + a;
    const body = g('body', null, [0, 5, 0]);
    body(0, 5, 0, 2, 6, len, c1)(0, 6, len / 2 + 0.5, 2, 4, 1, c1);
    for (const s of [-1, 1]) body(s * 1.1, 8, len / 2 - 1, 0.25, 2, 1, WHITE)(s * 1.25, 8.5, len / 2 - 1, 0.25, 1, 0.5, BLACK);
    for (let i = 0; i < v; i++) body(0, 4.9, -len / 2 + 1 + i, 2.1, 6.2, 0.4, c2);
    body(0, 11, -0.5, 0.5, 2 + (v % 3), 3, c2);
    g('tail', 'body', [0, 8, -len / 2])(0, 6, -len / 2 - 0.5, 1, 4, 1, c2)(0, 4, -len / 2 - 1.5, 0.5, 8 + (v === 4 ? 3 : 0), 1, c2);
    for (const s of [-1, 1]) g((s < 0 ? 'left' : 'right') + '_wing', 'body', [s, 6, 0])(s * 2, 6, 0, 2, 1, 2, c2);
  },
  Monster: ({ g }, c1, c2, a, v) => {
    const w = 4 + a;
    const body = g('body', null, [0, 3, 0]);
    body(0, 3, 0, w, 6, 3, c1)(0, 9, 0, w, 4, 3, c1)(0, 5, 1.6, w - 2, 1, 0.25, BLACK);
    for (let x = -(w - 3) / 2; x <= (w - 3) / 2; x += 1) body(x, 6, 1.65, 0.4, 0.8, 0.3, WHITE);
    const eyeCount = 1 + (v % 3);
    for (let i = 0; i < eyeCount; i++) {
      const x = (i - (eyeCount - 1) / 2) * 1.5;
      body(x, 9, 1.6, 1, 3, 0.25, WHITE)(x, 10, 1.75, 0.5, 1, 0.25, BLACK);
    }
    const head = g('head', 'body', [0, 13, 0]);
    head(0, 13, 0, 2, 1, 2, c1);
    if (v >= 2) for (const s of [-1, 1]) head(s * (w / 2 - 0.5), 13, 0, 1, 2 + v, 1, c2);
    else head(0, 14, 0, 1, 3, 1, c2);
    for (const s of [-1, 1]) {
      const side = s < 0 ? 'left' : 'right';
      g(side + '_arm', 'body', [s * (w / 2 + 0.5), 10, 0])(s * (w / 2 + 0.5), 5, 0, 1, 5, 1, c1)(s * (w / 2 + 0.5), 3, 0, 1, 2, 2, c2);
      g(side + '_leg', 'body', [s * 1.2, 3, 0])(s * 1.2, 0, 0.3, 2, 3, 3, c2);
    }
  },
  Cake: ({ g }, c1, c2, a, v) => {
    const layers = 1 + (v % 3), w = 5 + a;
    const body = g('body', null, [0, 0, 0]);
    body(0, 0, 0, w + 2, 1, w + 2, GREY);
    for (let i = 0; i < layers; i++) body(0, 1 + i * 4, 0, w - i, 3, w - i, c1)(0, 4 + i * 4, 0, w - i, 1, w - i, c2);
    const top = 1 + layers * 4;
    const candles = g('candle', 'body', [0, top, 0]);
    const n = 1 + (v >= 3 ? v - 2 : 0);
    for (let i = 0; i < n; i++) candles((i - (n - 1) / 2) * 1.4, top, 0, 0.5, 3, 0.5, WHITE)((i - (n - 1) / 2) * 1.4, top + 3, 0, 0.5, 1, 0.5, '#f58a2e');
  },
};

function beast({ g }, c1, c2, a, v, kind) {
  const len = 5 + a, leg = kind === 'horse' ? 7 : 4;
  const body = g('body', null, [0, leg, 0]);
  body(0, leg, 0, 3, 5, len, c1);
  if (v === 1) body(0, leg + 5, -0.5, 3, 1, len - 2, c2); // saddle
  if (v === 2) for (let z = -len / 2 + 1; z < len / 2; z += 2) body(0, leg - 0.1, z, 3.1, 5.2, 0.5, c2); // stripes
  const hy = leg + (kind === 'horse' ? 9 : 4), hz = len / 2 + 0.5;
  const head = g('head', 'body', [0, leg + 4, len / 2]);
  if (kind === 'horse') head(0, leg + 4, len / 2, 1, 5, 2, c1);
  head(0, hy, hz, 3, 5, 2, c1)(0, hy, hz + 1.5, 2, 2, 1, v === 3 ? c2 : WHITE)(0, hy + 1.5, hz + 2.1, 1, 1, 0.25, BLACK);
  eyes(head, hy + 3, hz + 1.1, 0.8);
  for (const s of [-1, 1]) {
    if (kind === 'flop') head(s * 2, hy + 1, hz, 1, 4, 1, c2);
    else head(s, hy + 5, hz - 0.5, 1, kind === 'horse' ? 3 : 2, 1, c1);
  }
  if (kind === 'horse') head(0, hy + 5, hz - 1, 1, 2, 1, c2)(0, leg + 5, len / 2 - 1, 0.5, 5, 1, c2);
  if (v === 4) head(0, hy + 5, hz, 2, 2, 1, c2); // little hat
  if (v === 3) body(0, leg + 5, len / 2 - 1, 3.2, 1, 1, '#e8483f'); // collar
  let i = 0;
  const names = ['front_left_leg', 'front_right_leg', 'back_left_leg', 'back_right_leg'];
  for (const z of [len / 2 - 1, -len / 2 + 1]) {
    for (const s of [-1, 1]) g(names[i++], 'body', [s, leg, z])(s, 1, z, 1, leg - 1, 1, c1)(s, 0, z, 1, 1, 1, v === 3 ? c2 : DARK);
  }
  g('tail', 'body', [0, leg + 4, -len / 2])(0, leg + 3, -len / 2 - 0.5, 1, kind === 'horse' ? 3 : 5, 1, c2);
}

function lizard({ g }, c1, c2, a, v, wings) {
  const len = 5 + a;
  const body = g('body', null, [0, 5, 0]);
  body(0, 5, 0, 4, 6, len, c1)(0, 5, len / 2 + 0.15, 2, 5, 0.25, c2);
  for (let i = 0; i <= v % 3; i++) body(0, 11, len / 2 - 1.5 - i * 1.7, 1, 2 + (v >= 3 ? 1 : 0), 1, c2);
  const head = g('head', 'body', [0, 10, len / 2]);
  head(0, 10, len / 2, 2, 4, 2, c1)(0, 14, len / 2 + 1, 3, 4, 3, c1)(0, 13, len / 2 + 2.5, 2, 1, 1, WHITE);
  eyes(head, 16, len / 2 + 2.6, 0.9);
  if (v >= 2) for (const s of [-1, 1]) head(s, 18, len / 2 + 0.5, 0.5, v, 0.5, c2);
  g('tail', 'body', [0, 7, -len / 2])(0, 5, -len / 2 - 1, 2, 4, 2, c1)(0, 5, -len / 2 - 3, 1, 2 + (v === 4 ? 2 : 0), 2, c1);
  for (const s of [-1, 1]) {
    const side = s < 0 ? 'left' : 'right';
    g(side + '_leg', 'body', [s * 1.5, 5, -1])(s * 1.5, 1, -1, 2, 4, 2, c1)(s * 1.5, 0, 0, 2, 1, 3, c2);
    g(side + '_arm', 'body', [s * 2.5, 9, len / 2 - 1])(s * 2.5, 7, len / 2 - 0.5, 1, 2, 2, c1);
    if (wings) g(side + '_wing', 'body', [s * 2, 11, 0])(s * 4, 11, 0, 4, 1, 3, c2)(s * (6.5 + a / 4), 12, -0.5, 2, 1, 2, c2);
  }
}

export const FAMILY_ICONS = {
  Person: '🧍', Dog: '🐶', Cat: '🐱', Horse: '🐴', Bird: '🐦', Dino: '🦕', Dragon: '🐉', Robot: '🤖', Car: '🚗', Truck: '🚚',
  Bus: '🚌', Train: '🚂', Tractor: '🚜', Plane: '✈️', Helicopter: '🚁', Boat: '⛵', Rocket: '🚀', House: '🏠', Castle: '🏰',
  Tree: '🌳', Flower: '🌼', Fish: '🐟', Monster: '👾', Cake: '🎂',
  Bridge: '🌉',
};

FAMILIES.Bridge = ({ g }, c1, c2, a, v) => {
  const span = 8 + a * 2;
  const body = g('body', null, [0, 0, 0]);
  for (const s of [-1, 1]) body(s * (span / 2 - 1), 0, 0, 2, 6 + v, 4, GREY);
  const deck = g('deck', 'body', [0, 6 + v, 0]);
  deck(0, 6 + v, 0, span, 2, 4, c1);
  for (const z of [-1.5, 1.5]) {
    for (let x = -span / 2 + 0.5; x < span / 2; x += v % 2 ? 2 : 3) deck(x, 8 + v, z, 1, 2 + (v >= 3 ? 1 : 0), 1, c2);
  }
};

export const SHAPES_PER_FAMILY = 20;

function makeModel(family, index) {
  const a = index % 4, v = Math.floor(index / 4);
  const seed = Object.keys(FAMILIES).indexOf(family) * 3 + index;
  const c1 = COLORS[seed % 12];
  let c2 = COLORS[(seed * 5 + 4) % COLORS.length];
  if (c2 === c1) c2 = WHITE;
  const m = builder();
  FAMILIES[family](m, c1, c2, a, v);
  return { id: `brick_${family.toLowerCase()}_${index + 1}`, name: `${family} ${index + 1}`, family, groups: m.groups };
}

// Turn a brick model into the same recipe format the other models use.
export function brickRecipe(model) {
  const all = model.groups.flatMap((gr) => gr.bricks);
  const covered = (x, y, z) => all.some(([bx, by, bz, w, h, d]) => Math.abs(x - bx) < w / 2 && Math.abs(z - bz) < d / 2 && y >= by - 0.01 && y < by + h - 0.01);
  const at = (x, y, z) => [x * STUD, y * PLATE, z * STUD];
  const parts = [], lead = {};
  for (const gr of model.groups) {
    gr.bricks.forEach(([x, y, z, w, h, d, color], i) => {
      const name = i ? `${gr.name}.${i}` : gr.name;
      const shapes = [['box', color, at(x, y + h / 2, z), [w * STUD - 0.006, h * PLATE - 0.004, d * STUD - 0.006], [0, 0, 0]]];
      if (w >= 1 && d >= 1 && h >= 1) {
        const nx = Math.floor(w), nz = Math.floor(d);
        for (let k = 0; k < nx; k++) {
          for (let j = 0; j < nz; j++) {
            const sx = x - (nx - 1) / 2 + k, sz = z - (nz - 1) / 2 + j;
            if (!covered(sx, y + h, sz)) shapes.push(['stud', color, at(sx, y + h + 0.35, sz), [STUD * 0.62, PLATE * 0.7, STUD * 0.62], [0, 0, 0]]);
          }
        }
      }
      const parent = i ? lead[gr.name] : gr.parent ? lead[gr.parent] : null;
      const joint = i ? at(x, y + h / 2, z) : at(...gr.joint);
      parts.push({ n: name, p: parent, j: joint, s: shapes, move: !i && !!gr.parent });
      if (!i) lead[gr.name] = name;
    });
  }
  return { id: model.id, name: model.name, cat: 'Bricks', family: model.family, parts };
}

export const FAMILY_NAMES = Object.keys(FAMILY_ICONS).filter((f) => FAMILIES[f]).slice(0, 25);

let cache = null;
export function brickModels() {
  cache ||= FAMILY_NAMES.flatMap((f) => Array.from({ length: SHAPES_PER_FAMILY }, (_, i) => makeModel(f, i)));
  return cache;
}
