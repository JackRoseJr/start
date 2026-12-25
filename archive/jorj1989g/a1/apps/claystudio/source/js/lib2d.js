// 2D library: 1000 stick-figure characters, animals, vehicles, props, sprites and backgrounds.
// Every item has settings (colours, sizes, styles) and, where it makes sense, bendable joints.
// Coordinates: x right, y down, item origin on the ground under its middle. Angles in degrees,
// 0 = pointing up, clockwise positive.

const R = Math.PI / 180;
const dir = (a) => [Math.sin(a * R), -Math.cos(a * R)];
export const COLORS = ['#1c1c1e', '#e8413a', '#ff7b54', '#f5a623', '#f5cd3a', '#5bb04a', '#2f7a3a', '#5fd4c4', '#3a7bd5', '#2c3e8f', '#8a5bc4', '#f29bb5',
  '#ffffff', '#c8c8c8', '#8d5a3b', '#f2c59b', '#c68a5d', '#5a3a26'];
const SKINS = ['#ffffff', '#f6d7b3', '#e0ac69', '#c68642', '#8d5524', '#5c3a1e'];
const BRIGHT = ['#e8413a', '#3a7bd5', '#5bb04a', '#f5a623', '#8a5bc4', '#f29bb5', '#5fd4c4', '#ff7b54', '#2c3e8f', '#f5cd3a'];
const rand = (seed) => { let a = seed >>> 0 || 1; return () => { a ^= a << 13; a ^= a >>> 17; a ^= a << 5; return ((a >>> 0) % 100000) / 100000; }; };

// ---------------------------------------------------------------- skeletons (forward kinematics)
/** bones: [{n, parent, at: 'start'|'end', len, def}] parents first. Returns joint table. */
export function solve(bones, pose, root) {
  const J = {};
  for (const b of bones) {
    const P = b.parent ? J[b.parent] : null;
    const sx = P ? (b.at === 'start' ? P.sx : P.ex) : root[0], sy = P ? (b.at === 'start' ? P.sy : P.ey) : root[1];
    const abs = (P ? P.abs : 0) + (pose && pose[b.n] !== undefined ? pose[b.n] : b.def);
    const [dx, dy] = dir(abs);
    J[b.n] = { sx, sy, ex: sx + dx * b.len, ey: sy + dy * b.len, abs, b };
  }
  return J;
}

// ---------------------------------------------------------------- drawing helpers
function line(g, x1, y1, x2, y2) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
function bone(g, j) { line(g, j.sx, j.sy, j.ex, j.ey); }
function circle(g, x, y, r, fill, stroke = true) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) g.stroke(); }
function ellipse(g, x, y, rx, ry, rot, fill, stroke = true) { g.beginPath(); g.ellipse(x, y, Math.max(rx, 0.1), Math.max(ry, 0.1), rot, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) g.stroke(); }
function poly(g, pts, fill, stroke = true) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) g.stroke(); }
function rect(g, x, y, w, h, fill, stroke = true) { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (stroke) g.strokeRect(x, y, w, h); }
const mid = (j) => [(j.sx + j.ex) / 2, (j.sy + j.ey) / 2];
function at(g, x, y, a, fn) { g.save(); g.translate(x, y); g.rotate(a * R); fn(); g.restore(); }

function face(g, r, kind, col) {
  g.save(); g.fillStyle = col; g.strokeStyle = col; g.lineWidth = Math.max(1.5, r * 0.12);
  const e = r * 0.35, ey = -r * 0.15;
  if (kind === 'sleepy') { line(g, -e - r * 0.15, ey, -e + r * 0.15, ey); line(g, e - r * 0.15, ey, e + r * 0.15, ey); }
  else if (kind === 'angry') { circle(g, -e, ey, r * 0.1, col, false); circle(g, e, ey, r * 0.1, col, false); line(g, -e - r * 0.2, ey - r * 0.3, -e + r * 0.15, ey - r * 0.15); line(g, e + r * 0.2, ey - r * 0.3, e - r * 0.15, ey - r * 0.15); }
  else if (kind === 'surprised') { circle(g, -e, ey, r * 0.13, null); circle(g, e, ey, r * 0.13, null); }
  else { circle(g, -e, ey, r * 0.1, col, false); circle(g, e, ey, r * 0.1, col, false); }
  g.beginPath();
  if (kind === 'sad') g.arc(0, r * 0.55, r * 0.35, Math.PI * 1.15, Math.PI * 1.85);
  else if (kind === 'surprised') g.arc(0, r * 0.38, r * 0.15, 0, Math.PI * 2);
  else if (kind === 'angry') { g.moveTo(-r * 0.3, r * 0.4); g.lineTo(r * 0.3, r * 0.4); }
  else if (kind === 'silly') { g.arc(0, r * 0.15, r * 0.4, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); g.beginPath(); g.fillStyle = '#e8413a'; g.ellipse(r * 0.12, r * 0.6, r * 0.13, r * 0.18, 0, 0, Math.PI * 2); g.fill(); g.restore(); return; }
  else if (kind === 'happy') { g.arc(0, r * 0.05, r * 0.5, 0.1 * Math.PI, 0.9 * Math.PI); g.closePath(); g.fill(); g.restore(); return; }
  else g.arc(0, r * 0.1, r * 0.45, 0.2 * Math.PI, 0.8 * Math.PI);
  g.stroke(); g.restore();
}

// ---------------------------------------------------------------- settings shared by many items
const S = (key, label, type, extra = {}) => ({ key, label, type, ...extra });
const C = (key, label) => S(key, label, 'color');
const N = (key, label, min, max, step = 1) => S(key, label, 'range', { min, max, step });
const CH = (key, label, options) => S(key, label, 'choice', { options });
const B = (key, label) => S(key, label, 'bool');

// ================================================================ TYPES
export const TYPES = {};

// ---------------- stick figure (people, monsters, robots)
TYPES.figure = {
  settings: [C('line', 'Line colour'), N('lw', 'Line thickness', 2, 14), C('skin', 'Head colour'), N('head', 'Head size', 10, 40),
    CH('headShape', 'Head shape', ['circle', 'square', 'oval', 'triangle']), CH('faceKind', 'Face', ['smile', 'happy', 'sad', 'surprised', 'angry', 'silly', 'sleepy']),
    CH('hair', 'Hair', ['none', 'spiky', 'long', 'curly', 'bun', 'mohawk']), C('hairColor', 'Hair colour'),
    CH('hat', 'Hat', ['none', 'cap', 'top', 'crown', 'party', 'cowboy', 'helmet', 'chef', 'wizard', 'bow', 'horns', 'antenna']), C('hatColor', 'Hat colour'),
    CH('body', 'Body', ['stick', 'shirt', 'dress', 'robot', 'blob', 'cape']), C('shirt', 'Clothes colour'),
    CH('acc', 'Holding', ['none', 'sword', 'wand', 'balloon', 'umbrella', 'flag', 'guitar', 'bag', 'book', 'ball', 'flower', 'torch']), C('accColor', 'Thing colour'),
    B('glasses', 'Glasses'), N('legLen', 'Leg length', 30, 110), N('armLen', 'Arm length', 30, 100), N('torso', 'Body length', 30, 100)],
  bones(p) {
    const th = p.legLen / 2, ua = p.armLen / 2;
    return [{ n: 'torso', parent: null, len: p.torso, def: 0 }, { n: 'head', parent: 'torso', len: p.head, def: 0 },
      { n: 'armUL', parent: 'torso', len: ua, def: 205 }, { n: 'armLL', parent: 'armUL', len: ua, def: -10 },
      { n: 'armUR', parent: 'torso', len: ua, def: 155 }, { n: 'armLR', parent: 'armUR', len: ua, def: 10 },
      { n: 'legUL', parent: 'torso', at: 'start', len: th, def: 190 }, { n: 'legLL', parent: 'legUL', len: th, def: -4 },
      { n: 'legUR', parent: 'torso', at: 'start', len: th, def: 170 }, { n: 'legLR', parent: 'legUR', len: th, def: 4 }];
  },
  root: (p) => [0, -p.legLen],
  draw(g, p, J) {
    g.lineWidth = p.lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = p.line;
    const T = J.torso, Hd = J.head, hr = p.head;
    // body styles behind limbs
    const [nx, ny] = [T.ex, T.ey], [hx, hy] = [T.sx, T.sy];
    if (p.body === 'cape') { g.fillStyle = p.shirt; poly(g, [[nx - 6, ny + 4], [nx + 6, ny + 4], [hx + p.torso * 0.6, hy + 10], [hx - p.torso * 0.6, hy + 10]], p.shirt); }
    for (const n of ['legUL', 'legLL', 'legUR', 'legLR', 'armUL', 'armLL']) bone(g, J[n]);
    if (p.body === 'stick' || p.body === 'cape') bone(g, T);
    else at(g, (nx + hx) / 2, (ny + hy) / 2, T.abs, () => {
      const L = p.torso, w = Math.max(p.lw * 3, p.torso * 0.45);
      if (p.body === 'shirt') poly(g, [[-w / 2, -L / 2], [w / 2, -L / 2], [w * 0.4, L / 2], [-w * 0.4, L / 2]], p.shirt);
      else if (p.body === 'dress') poly(g, [[-w * 0.25, -L / 2], [w * 0.25, -L / 2], [w * 0.8, L / 2 + 6], [-w * 0.8, L / 2 + 6]], p.shirt);
      else if (p.body === 'robot') { rect(g, -w * 0.6, -L / 2, w * 1.2, L, p.shirt); g.save(); g.fillStyle = '#e8413a'; g.fillRect(-4, -L * 0.2, 8, 8); g.restore(); }
      else if (p.body === 'blob') ellipse(g, 0, 0, w * 0.9, L * 0.62, 0, p.shirt);
    });
    for (const n of ['armUR', 'armLR']) bone(g, J[n]);
    // holding something in the right hand
    const H = J.armLR;
    if (p.acc !== 'none') at(g, H.ex, H.ey, H.abs, () => drawAcc(g, p.acc, p.accColor, p.lw, p.line));
    // head
    at(g, Hd.ex, Hd.ey, Hd.abs, () => {
      g.lineWidth = p.lw;
      if (p.hair === 'long') { g.fillStyle = p.hairColor; g.fillRect(-hr * 1.05, -hr * 0.6, hr * 2.1, hr * 1.9); }
      if (p.headShape === 'square') rect(g, -hr, -hr, hr * 2, hr * 2, p.skin);
      else if (p.headShape === 'oval') ellipse(g, 0, 0, hr * 0.8, hr * 1.1, 0, p.skin);
      else if (p.headShape === 'triangle') poly(g, [[0, -hr * 1.15], [hr * 1.1, hr * 0.9], [-hr * 1.1, hr * 0.9]], p.skin);
      else circle(g, 0, 0, hr, p.skin);
      face(g, hr, p.faceKind, p.line);
      if (p.glasses) { g.save(); g.lineWidth = Math.max(1.5, hr * 0.09); g.strokeStyle = p.line; g.strokeRect(-hr * 0.62, -hr * 0.32, hr * 0.5, hr * 0.36); g.strokeRect(hr * 0.12, -hr * 0.32, hr * 0.5, hr * 0.36); line(g, -hr * 0.12, -hr * 0.18, hr * 0.12, -hr * 0.18); g.restore(); }
      drawHair(g, p, hr); drawHat(g, p, hr);
    });
  },
};
function drawHair(g, p, r) {
  g.save(); g.fillStyle = p.hairColor; g.strokeStyle = p.hairColor; g.lineWidth = Math.max(2, r * 0.15);
  if (p.hair === 'spiky') for (let i = -2; i <= 2; i++) poly(g, [[i * r * 0.32 - r * 0.15, -r * 0.85], [i * r * 0.32, -r * 1.45], [i * r * 0.32 + r * 0.15, -r * 0.85]], p.hairColor, false);
  else if (p.hair === 'curly') for (let i = -2; i <= 2; i++) circle(g, i * r * 0.36, -r * 0.9, r * 0.26, p.hairColor, false);
  else if (p.hair === 'bun') { circle(g, 0, -r * 1.25, r * 0.38, p.hairColor, false); g.beginPath(); g.arc(0, 0, r, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
  else if (p.hair === 'mohawk') poly(g, [[-r * 0.15, -r * 0.9], [0, -r * 1.7], [r * 0.15, -r * 0.9]], p.hairColor, false);
  else if (p.hair === 'long') { g.beginPath(); g.arc(0, 0, r * 1.02, Math.PI, Math.PI * 2); g.fill(); }
  g.restore();
}
function drawHat(g, p, r) {
  const c = p.hatColor; g.save(); g.lineWidth = Math.max(1.5, r * 0.08); g.strokeStyle = '#1c1c1e';
  switch (p.hat) {
    case 'cap': g.fillStyle = c; g.beginPath(); g.arc(0, -r * 0.35, r * 0.95, Math.PI, Math.PI * 2); g.fill(); g.stroke(); rect(g, 0, -r * 0.45, r * 1.5, r * 0.18, c); break;
    case 'top': rect(g, -r * 1.2, -r * 1.05, r * 2.4, r * 0.2, c); rect(g, -r * 0.75, -r * 2.1, r * 1.5, r * 1.1, c); break;
    case 'crown': poly(g, [[-r * 0.9, -r * 0.8], [-r * 0.9, -r * 1.6], [-r * 0.45, -r * 1.15], [0, -r * 1.75], [r * 0.45, -r * 1.15], [r * 0.9, -r * 1.6], [r * 0.9, -r * 0.8]], c); break;
    case 'party': poly(g, [[-r * 0.7, -r * 0.8], [0, -r * 2.2], [r * 0.7, -r * 0.8]], c); circle(g, 0, -r * 2.25, r * 0.18, '#ffffff'); break;
    case 'cowboy': ellipse(g, 0, -r * 0.85, r * 1.7, r * 0.3, 0, c); rect(g, -r * 0.7, -r * 1.7, r * 1.4, r * 0.9, c); break;
    case 'helmet': g.fillStyle = c; g.beginPath(); g.arc(0, -r * 0.1, r * 1.12, Math.PI, Math.PI * 2); g.closePath(); g.fill(); g.stroke(); break;
    case 'chef': rect(g, -r * 0.8, -r * 1.25, r * 1.6, r * 0.45, '#ffffff'); circle(g, 0, -r * 1.6, r * 0.75, '#ffffff'); break;
    case 'wizard': poly(g, [[-r * 1.3, -r * 0.8], [r * 0.2, -r * 2.8], [r * 1.3, -r * 0.8]], c); g.fillStyle = '#f5cd3a'; g.fillText && (g.font = `${r * 0.7}px sans-serif`, g.fillText('★', -r * 0.2, -r * 1.2)); break;
    case 'bow': poly(g, [[0, -r * 0.95], [-r * 0.7, -r * 1.35], [-r * 0.7, -r * 0.6]], c); poly(g, [[0, -r * 0.95], [r * 0.7, -r * 1.35], [r * 0.7, -r * 0.6]], c); break;
    case 'horns': poly(g, [[-r * 0.6, -r * 0.7], [-r * 0.9, -r * 1.6], [-r * 0.25, -r * 0.9]], c); poly(g, [[r * 0.6, -r * 0.7], [r * 0.9, -r * 1.6], [r * 0.25, -r * 0.9]], c); break;
    case 'antenna': g.strokeStyle = p.line; line(g, 0, -r, 0, -r * 1.8); circle(g, 0, -r * 1.9, r * 0.22, c); break;
  }
  g.restore();
}
function drawAcc(g, kind, c, lw, ink) {
  g.save(); g.lineWidth = Math.max(2, lw * 0.8); g.strokeStyle = ink;
  switch (kind) {
    case 'sword': g.strokeStyle = '#8d8d8d'; g.lineWidth = lw; line(g, 0, 0, 0, 48); g.strokeStyle = c; line(g, -10, 4, 10, 4); break;
    case 'wand': g.strokeStyle = '#5a3a26'; line(g, 0, 0, 0, 34); g.fillStyle = c; g.font = '20px sans-serif'; g.fillText('★', -8, 44); break;
    case 'balloon': g.lineWidth = 1.5; line(g, 0, 0, 0, -60); ellipse(g, 0, -78, 16, 20, 0, c); break;
    case 'umbrella': line(g, 0, 0, 0, -50); g.fillStyle = c; g.beginPath(); g.arc(0, -50, 34, Math.PI, Math.PI * 2); g.closePath(); g.fill(); g.stroke(); break;
    case 'flag': line(g, 0, 0, 0, -60); poly(g, [[0, -60], [30, -50], [0, -40]], c); break;
    case 'guitar': at(g, 0, 0, 60, () => { ellipse(g, 0, 18, 13, 16, 0, c); line(g, 0, 0, 0, -30); }); break;
    case 'bag': line(g, 0, 0, 0, 10); rect(g, -12, 10, 24, 20, c); break;
    case 'book': rect(g, -12, -4, 24, 16, c); break;
    case 'ball': circle(g, 0, 12, 11, c); break;
    case 'flower': g.strokeStyle = '#2f7a3a'; line(g, 0, 0, 0, -30); for (let i = 0; i < 5; i++) circle(g, Math.cos(i * 1.26) * 7, -34 + Math.sin(i * 1.26) * 7, 5, c, false); circle(g, 0, -34, 4, '#f5cd3a', false); break;
    case 'torch': g.strokeStyle = '#5a3a26'; line(g, 0, 0, 0, -28); poly(g, [[-7, -28], [0, -46], [7, -28]], c, false); break;
  }
  g.restore();
}

// ---------------- animals
const SPECIES = ['cat', 'dog', 'horse', 'cow', 'pig', 'rabbit', 'mouse', 'lion', 'bear', 'elephant', 'bird', 'duck', 'fish', 'snake', 'frog'];
TYPES.animal = {
  settings: [CH('species', 'Animal', SPECIES), C('color', 'Body colour'), C('color2', 'Second colour'), C('line', 'Line colour'), N('lw', 'Line thickness', 2, 10),
    N('size', 'Size', 0.5, 2, 0.05), N('girth', 'Fatness', 0.5, 1.8, 0.05), N('legLen', 'Leg length', 10, 80), CH('faceKind', 'Face', ['smile', 'happy', 'sad', 'surprised', 'angry', 'sleepy']),
    B('spots', 'Spots'), B('collar', 'Collar')],
  bones(p) {
    const k = p.size, sp = p.species, bl = 70 * k, L = p.legLen * k;
    if (sp === 'fish') return [{ n: 'body', parent: null, len: bl, def: 90 }, { n: 'tail', parent: 'body', at: 'start', len: bl * 0.35, def: 180 }, { n: 'fin', parent: 'body', at: 'start', len: bl * 0.3, def: -60 }];
    if (sp === 'snake') { const out = [{ n: 's1', parent: null, len: bl / 3, def: 90 }]; for (let i = 2; i <= 7; i++) out.push({ n: 's' + i, parent: 's' + (i - 1), len: bl / 3, def: i % 2 ? 25 : -25 }); return out; }
    if (sp === 'bird' || sp === 'duck') return [{ n: 'body', parent: null, len: bl * 0.6, def: 90 }, { n: 'neck', parent: 'body', len: 18 * k, def: -60 }, { n: 'head', parent: 'neck', len: 14 * k, def: 60 },
      { n: 'wing', parent: 'body', at: 'start', len: bl * 0.55, def: -25 }, { n: 'tail', parent: 'body', at: 'start', len: 22 * k, def: 170 },
      { n: 'legA', parent: 'body', at: 'start', len: L * 0.6, def: 80 }, { n: 'legB', parent: 'body', at: 'start', len: L * 0.6, def: 100 }];
    if (sp === 'frog') return [{ n: 'body', parent: null, len: bl * 0.5, def: 70 }, { n: 'head', parent: 'body', len: 16 * k, def: 20 },
      { n: 'legB1', parent: 'body', at: 'start', len: L * 0.7, def: 150 }, { n: 'legB2', parent: 'legB1', len: L * 0.7, def: -130 },
      { n: 'legF1', parent: 'body', len: L * 0.6, def: 110 }];
    const neck = sp === 'horse' ? 32 * k : sp === 'elephant' ? 8 * k : 16 * k;
    return [{ n: 'body', parent: null, len: bl, def: 90 }, { n: 'neck', parent: 'body', len: neck, def: -45 }, { n: 'head', parent: 'neck', len: 18 * k, def: 45 },
      { n: 'tail', parent: 'body', at: 'start', len: (sp === 'mouse' ? 50 : sp === 'rabbit' || sp === 'pig' || sp === 'bear' ? 8 : 30) * k, def: 150 },
      { n: 'fa1', parent: 'body', len: L / 2, def: 95 }, { n: 'fa2', parent: 'fa1', len: L / 2, def: -5 }, { n: 'fb1', parent: 'body', len: L / 2, def: 80 }, { n: 'fb2', parent: 'fb1', len: L / 2, def: 5 },
      { n: 'ba1', parent: 'body', at: 'start', len: L / 2, def: 95 }, { n: 'ba2', parent: 'ba1', len: L / 2, def: 8 }, { n: 'bb1', parent: 'body', at: 'start', len: L / 2, def: 80 }, { n: 'bb2', parent: 'bb1', len: L / 2, def: -8 }];
  },
  root(p) {
    const k = p.size, bl = 70 * k, L = p.legLen * k;
    if (p.species === 'fish') return [-bl / 2, -60 * k];
    if (p.species === 'snake') return [-bl, -10 * k];
    if (p.species === 'bird' || p.species === 'duck') return [-bl * 0.3, -L * 0.6];
    if (p.species === 'frog') return [-bl * 0.25, -L * 0.4];
    return [-bl / 2, -L - 14 * k * p.girth];
  },
  draw(g, p, J) {
    const k = p.size, sp = p.species, gi = p.girth;
    g.lineWidth = p.lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = p.line;
    if (sp === 'fish') {
      const Bd = J.body, [mx, my] = mid(Bd), T = J.tail;
      poly(g, [[T.sx, T.sy], [T.ex + dir(T.abs + 90)[0] * 16 * k, T.ey + dir(T.abs + 90)[1] * 16 * k], [T.ex - dir(T.abs + 90)[0] * 16 * k, T.ey - dir(T.abs + 90)[1] * 16 * k]], p.color2);
      ellipse(g, mx, my, Bd.b.len / 2, 20 * k * gi, (Bd.abs - 90) * R, p.color);
      bone(g, J.fin);
      at(g, Bd.ex - dir(Bd.abs)[0] * 12 * k, Bd.ey - 4 * k, 0, () => circle(g, 0, 0, 4 * k, '#ffffff'));
      return;
    }
    if (sp === 'snake') {
      g.lineWidth = 14 * k * gi; g.strokeStyle = p.color; g.beginPath(); g.moveTo(J.s1.sx, J.s1.sy);
      for (let i = 1; i <= 7; i++) g.lineTo(J['s' + i].ex, J['s' + i].ey); g.stroke();
      g.lineWidth = p.lw; g.strokeStyle = p.line; const H = J.s7;
      at(g, H.ex, H.ey, H.abs, () => { ellipse(g, 0, -6 * k, 10 * k, 13 * k, 0, p.color); circle(g, -4 * k, -8 * k, 2 * k, p.line, false); circle(g, 4 * k, -8 * k, 2 * k, p.line, false); g.strokeStyle = '#e8413a'; line(g, 0, -18 * k, 0, -28 * k); });
      return;
    }
    const legs = Object.keys(J).filter((n) => /^(fa|fb|ba|bb|leg)/.test(n));
    for (const n of legs) bone(g, J[n]);
    if (J.tail) { if (sp === 'rabbit' || sp === 'bear' || sp === 'pig') circle(g, J.tail.ex, J.tail.ey, 7 * k, sp === 'rabbit' ? '#ffffff' : p.color); else bone(g, J.tail); if (sp === 'lion' || sp === 'cow') circle(g, J.tail.ex, J.tail.ey, 5 * k, p.color2); }
    const Bd = J.body, [mx, my] = mid(Bd);
    const ry = (sp === 'bird' || sp === 'duck' ? 16 : sp === 'frog' ? 20 : 18) * k * gi;
    ellipse(g, mx, my, Bd.b.len / 2 + 6 * k, ry, (Bd.abs - 90) * R, p.color);
    if (p.spots || sp === 'cow') { g.save(); g.fillStyle = p.color2; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(mx - 15 * k + i * 15 * k, my - 3 * k + (i % 2) * 6 * k, 5 * k, 0, 7); g.fill(); } g.restore(); }
    if (J.wing) { const W = J.wing; poly(g, [[W.sx, W.sy], [W.ex, W.ey], [W.sx + (W.ex - W.sx) * 0.4 + 8 * k, W.sy + (W.ey - W.sy) * 0.4 + 10 * k]], p.color2); }
    if (J.neck) bone(g, J.neck);
    const H = J.head;
    at(g, H.ex, H.ey, H.abs - 90, () => {
      const r = 14 * k;
      if (sp === 'lion') { g.save(); g.fillStyle = p.color2; g.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, rr = i % 2 ? r * 1.4 : r * 1.9; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); g.fill(); g.stroke(); g.restore(); }
      if (sp === 'elephant') { ellipse(g, -r * 0.4, -r * 0.1, r * 0.9, r * 1.1, 0, p.color2); }
      if (sp === 'cat' || sp === 'lion') { poly(g, [[-r * 0.8, -r * 0.5], [-r * 0.6, -r * 1.3], [-r * 0.1, -r * 0.8]], p.color); poly(g, [[r * 0.8, -r * 0.5], [r * 0.6, -r * 1.3], [r * 0.1, -r * 0.8]], p.color); }
      if (sp === 'rabbit') { ellipse(g, -r * 0.35, -r * 1.5, r * 0.25, r * 0.8, -0.1, p.color); ellipse(g, r * 0.35, -r * 1.5, r * 0.25, r * 0.8, 0.1, p.color); }
      if (sp === 'mouse' || sp === 'bear') { circle(g, -r * 0.75, -r * 0.75, r * 0.45, p.color2); circle(g, r * 0.75, -r * 0.75, r * 0.45, p.color2); }
      if (sp === 'horse') { g.save(); g.strokeStyle = p.color2; g.lineWidth = p.lw * 1.6; line(g, -r * 0.9, -r * 0.6, -r * 1.6, r * 0.6); g.restore(); }
      if (sp === 'cow') { g.save(); g.strokeStyle = '#c8c8c8'; line(g, -r * 0.5, -r * 0.8, -r * 0.9, -r * 1.4); line(g, r * 0.5, -r * 0.8, r * 0.9, -r * 1.4); g.restore(); }
      if (sp === 'bird' || sp === 'duck') ellipse(g, 0, 0, r * 0.8, r * 0.8, 0, p.color); else if (sp === 'frog') ellipse(g, 0, 0, r * 1.3, r * 0.9, 0, p.color); else ellipse(g, 0, 0, r * 1.15, r, 0, p.color);
      if (sp === 'dog') { ellipse(g, -r * 0.95, r * 0.1, r * 0.3, r * 0.65, 0.3, p.color2); ellipse(g, r * 0.95, r * 0.1, r * 0.3, r * 0.65, -0.3, p.color2); }
      if (sp === 'pig') ellipse(g, r * 0.7, r * 0.15, r * 0.4, r * 0.32, 0, p.color2);
      if (sp === 'bird') poly(g, [[r * 0.6, -r * 0.1], [r * 1.4, r * 0.1], [r * 0.6, r * 0.3]], '#f5a623');
      if (sp === 'duck') ellipse(g, r * 1.0, r * 0.15, r * 0.6, r * 0.22, 0, '#f5a623');
      if (sp === 'elephant') { g.save(); g.lineWidth = p.lw * 2.2; g.strokeStyle = p.color; g.beginPath(); g.moveTo(r * 0.8, 0); g.quadraticCurveTo(r * 1.8, r * 0.5, r * 1.4, r * 1.6); g.stroke(); g.restore(); }
      if (sp === 'cat') { g.save(); g.lineWidth = 1.2; for (const s of [-1, 1]) { line(g, s * r * 0.3, r * 0.3, s * r * 1.4, r * 0.2); line(g, s * r * 0.3, r * 0.4, s * r * 1.4, r * 0.55); } g.restore(); }
      at(g, r * 0.25, 0, 0, () => face(g, r * 0.75, p.faceKind, p.line));
    });
    if (p.collar && J.neck) { g.save(); g.strokeStyle = '#e8413a'; g.lineWidth = p.lw * 1.4; const n = J.neck; line(g, n.sx + 2, n.sy - 6, n.sx + 6, n.sy + 6); g.restore(); }
  },
};

// ---------------- vehicles (no bones: wheels turn with "spin", body tilts)
const VKINDS = ['car', 'truck', 'bus', 'bike', 'train', 'plane', 'rocket', 'boat', 'heli', 'tractor'];
function wheel(g, x, y, r, spin, lw) {
  circle(g, x, y, r, '#2a2a2e');
  g.save(); g.strokeStyle = '#c8c8c8'; g.lineWidth = Math.max(1.5, lw * 0.5);
  for (let i = 0; i < 3; i++) { const a = (spin + i * 60) * R; line(g, x - Math.cos(a) * r * 0.75, y - Math.sin(a) * r * 0.75, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75); }
  g.restore();
}
TYPES.vehicle = {
  settings: [CH('kind', 'Vehicle', VKINDS), C('color', 'Main colour'), C('color2', 'Second colour'), C('line', 'Line colour'), N('lw', 'Line thickness', 2, 8),
    N('len', 'Length', 0.5, 2.2, 0.05), N('spin', 'Wheel turn', 0, 360), N('tilt', 'Tilt', -30, 30), B('driver', 'Driver'), B('smoke', 'Smoke'), B('lights', 'Lights on')],
  draw(g, p) {
    const k = p.len, c = p.color, c2 = p.color2, lw = p.lw;
    g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = p.line;
    g.save(); g.rotate(p.tilt * R);
    const driver = (x, y) => { if (!p.driver) return; at(g, x, y, 0, () => { g.lineWidth = 2; circle(g, 0, 0, 9, '#f6d7b3'); face(g, 9, 'smile', p.line); }); };
    if (p.smoke) { g.save(); g.fillStyle = 'rgba(160,160,170,.7)'; g.strokeStyle = 'transparent'; for (let i = 0; i < 3; i++) circle(g, -90 * k - i * 16, -24 - i * 8, 7 + i * 3, 'rgba(160,160,170,.6)', false); g.restore(); }
    switch (p.kind) {
      case 'car': driver(5 * k, -50); poly(g, [[-70 * k, -16], [-70 * k, -38], [-35 * k, -40], [-18 * k, -62], [30 * k, -62], [48 * k, -40], [72 * k, -36], [72 * k, -16]], c);
        rect(g, -12 * k, -58, 20 * k, 16, '#bfe3ff'); rect(g, 12 * k, -58, 18 * k, 16, '#bfe3ff'); wheel(g, -40 * k, -14, 16, p.spin, lw); wheel(g, 44 * k, -14, 16, p.spin, lw); break;
      case 'truck': rect(g, -80 * k, -80, 100 * k, 60, c2); rect(g, 20 * k, -64, 50 * k, 44, c); rect(g, 38 * k, -58, 26 * k, 18, '#bfe3ff'); driver(48 * k, -50);
        wheel(g, -55 * k, -16, 16, p.spin, lw); wheel(g, -20 * k, -16, 16, p.spin, lw); wheel(g, 48 * k, -16, 16, p.spin, lw); break;
      case 'bus': rect(g, -95 * k, -90, 190 * k, 72, c); for (let i = 0; i < 5; i++) rect(g, (-85 + i * 34) * k, -80, 26 * k, 22, '#bfe3ff'); rect(g, -95 * k, -40, 190 * k, 6, c2);
        wheel(g, -60 * k, -16, 16, p.spin, lw); wheel(g, 60 * k, -16, 16, p.spin, lw); break;
      case 'bike': wheel(g, -32 * k, -22, 20, p.spin, lw); wheel(g, 32 * k, -22, 20, p.spin, lw); g.strokeStyle = c; g.lineWidth = lw * 1.2;
        poly(g, [[-32 * k, -22], [-5 * k, -50], [22 * k, -50], [32 * k, -22], [0, -22]], null); line(g, 22 * k, -50, 18 * k, -64); g.strokeStyle = p.line; break;
      case 'train': rect(g, -90 * k, -70, 130 * k, 52, c); rect(g, 40 * k, -100, 50 * k, 82, c2); rect(g, 52 * k, -92, 28 * k, 22, '#bfe3ff'); rect(g, -80 * k, -96, 18 * k, 26, '#2a2a2e');
        for (const x of [-70, -35, 0, 60]) wheel(g, x * k, -16, 15, p.spin, lw); break;
      case 'plane': ellipse(g, 0, -60, 90 * k, 20, 0, c); poly(g, [[-10 * k, -60], [25 * k, -60], [-15 * k, -15], [-35 * k, -15]], c2); poly(g, [[-70 * k, -62], [-90 * k, -100], [-70 * k, -100], [-50 * k, -62]], c2);
        for (let i = 0; i < 4; i++) circle(g, (-30 + i * 18) * k, -64, 5, '#bfe3ff'); at(g, 92 * k, -60, p.spin, () => line(g, 0, -22, 0, 22)); break;
      case 'rocket': rect(g, -22 * k, -150, 44 * k, 110, c); poly(g, [[-22 * k, -150], [0, -195], [22 * k, -150]], c2); poly(g, [[-22 * k, -70], [-45 * k, -30], [-22 * k, -40]], c2); poly(g, [[22 * k, -70], [45 * k, -30], [22 * k, -40]], c2);
        circle(g, 0, -115, 10 * k, '#bfe3ff'); if (p.smoke || p.lights) poly(g, [[-14 * k, -40], [0, -5], [14 * k, -40]], '#ff9a3c'); break;
      case 'boat': poly(g, [[-80 * k, -40], [80 * k, -40], [55 * k, -10], [-55 * k, -10]], c); line(g, 0, -40, 0, -130); poly(g, [[0, -125], [55 * k, -50], [0, -50]], c2); driver(-30 * k, -52); break;
      case 'heli': ellipse(g, 0, -60, 46 * k, 30, 0, c); rect(g, 30 * k, -66, 70 * k, 10, c); poly(g, [[95 * k, -80], [105 * k, -80], [100 * k, -56]], c2);
        g.save(); g.lineWidth = lw; line(g, 0, -90, 0, -100); at(g, 0, -100, 0, () => { const s = Math.cos(p.spin * R); line(g, -80 * k * s, 0, 80 * k * s, 0); }); g.restore();
        circle(g, -15 * k, -64, 12, '#bfe3ff'); line(g, -35 * k, -22, 35 * k, -22); line(g, -20 * k, -30, -20 * k, -22); line(g, 20 * k, -30, 20 * k, -22); break;
      case 'tractor': rect(g, -50 * k, -60, 70 * k, 30, c); rect(g, 0, -100, 40 * k, 50, c2); rect(g, 6 * k, -94, 26 * k, 22, '#bfe3ff'); line(g, -30 * k, -60, -30 * k, -85); driver(18 * k, -82);
        wheel(g, 25 * k, -30, 30, p.spin, lw); wheel(g, -40 * k, -16, 16, p.spin, lw); break;
    }
    if (p.lights && p.kind !== 'rocket') { g.save(); g.fillStyle = 'rgba(255,240,140,.6)'; g.strokeStyle = 'transparent'; poly(g, [[72 * k, -34], [140 * k, -50], [140 * k, -10]], 'rgba(255,240,140,.5)', false); g.restore(); }
    g.restore();
  },
  box: (p) => ({ x: -100 * p.len, y: p.kind === 'rocket' ? -200 : p.kind === 'heli' || p.kind === 'boat' ? -135 : -105, w: 200 * p.len, h: p.kind === 'rocket' ? 200 : 135 }),
};

// ---------------- props
const PKINDS = ['tree', 'pine', 'flower', 'bush', 'house', 'tower', 'rock', 'fence', 'sign', 'chair', 'table', 'lamp', 'ball', 'gift', 'cake', 'apple', 'sun', 'cloud', 'star', 'balloon'];
TYPES.prop = {
  settings: [CH('kind', 'Thing', PKINDS), C('color', 'Main colour'), C('color2', 'Second colour'), C('line', 'Line colour'), N('lw', 'Line thickness', 2, 8),
    N('size', 'Size', 0.4, 2.5, 0.05), N('sway', 'Sway / tip', -40, 40), B('face', 'Has a face'), CH('faceKind', 'Face', ['smile', 'happy', 'sad', 'surprised', 'sleepy']), S('label', 'Words on it', 'text')],
  bones(p) {
    if (['tree', 'pine', 'flower', 'balloon'].includes(p.kind)) {
      const h = { tree: 90, pine: 60, flower: 50, balloon: 110 }[p.kind] * p.size;
      return [{ n: 'stem', parent: null, len: h, def: p.sway }];
    }
    return null;
  },
  root: () => [0, 0],
  draw(g, p, J) {
    const k = p.size, c = p.color, c2 = p.color2;
    g.lineWidth = p.lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = p.line;
    let fx = 0, fy = -40 * k, fr = 14 * k;
    const S = J && J.stem;
    g.save();
    if (!S) g.rotate(p.sway * R * 0.5);
    switch (p.kind) {
      case 'tree': g.save(); g.lineWidth = 12 * k; g.strokeStyle = c2; bone(g, S); g.restore(); circle(g, S.ex, S.ey - 20 * k, 48 * k, c); fx = S.ex; fy = S.ey - 20 * k; fr = 20 * k; break;
      case 'pine': g.save(); g.lineWidth = 10 * k; g.strokeStyle = c2; line(g, 0, 0, S.sx + (S.ex - S.sx) * 0.4, S.sy + (S.ey - S.sy) * 0.4); g.restore();
        at(g, S.ex, S.ey, S.abs, () => { poly(g, [[-45 * k, 30 * k], [0, -60 * k], [45 * k, 30 * k]], c); poly(g, [[-35 * k, -5 * k], [0, -90 * k], [35 * k, -5 * k]], c); }); fx = S.ex; fy = S.ey; break;
      case 'flower': g.save(); g.strokeStyle = '#2f7a3a'; bone(g, S); g.restore(); for (let i = 0; i < 6; i++) circle(g, S.ex + Math.cos(i * 1.05) * 13 * k, S.ey + Math.sin(i * 1.05) * 13 * k, 9 * k, c); circle(g, S.ex, S.ey, 8 * k, c2); fx = S.ex; fy = S.ey; fr = 8 * k; break;
      case 'balloon': g.save(); g.lineWidth = 1.5; bone(g, S); g.restore(); ellipse(g, S.ex, S.ey - 26 * k, 24 * k, 30 * k, S.abs * R, c); fx = S.ex; fy = S.ey - 26 * k; fr = 18 * k; break;
      case 'bush': circle(g, -25 * k, -22 * k, 24 * k, c); circle(g, 25 * k, -22 * k, 24 * k, c); circle(g, 0, -36 * k, 28 * k, c); fy = -32 * k; break;
      case 'house': rect(g, -60 * k, -100 * k, 120 * k, 100 * k, c); poly(g, [[-75 * k, -100 * k], [0, -160 * k], [75 * k, -100 * k]], c2); rect(g, -15 * k, -55 * k, 30 * k, 55 * k, '#8d5a3b'); rect(g, -48 * k, -85 * k, 24 * k, 22 * k, '#bfe3ff'); rect(g, 24 * k, -85 * k, 24 * k, 22 * k, '#bfe3ff'); fy = -120 * k; break;
      case 'tower': rect(g, -40 * k, -200 * k, 80 * k, 200 * k, c); for (let i = 0; i < 4; i++) rect(g, (-40 + i * 22) * k, -218 * k, 14 * k, 18 * k, c); rect(g, -10 * k, -140 * k, 20 * k, 30 * k, '#2a2a2e'); poly(g, [[0, -218 * k], [0, -260 * k], [26 * k, -250 * k], [0, -240 * k]], c2); fy = -100 * k; break;
      case 'rock': poly(g, [[-40 * k, 0], [-30 * k, -26 * k], [-5 * k, -38 * k], [25 * k, -30 * k], [42 * k, 0]], c); fy = -18 * k; break;
      case 'fence': for (let i = -2; i <= 2; i++) poly(g, [[i * 24 * k - 7 * k, 0], [i * 24 * k - 7 * k, -50 * k], [i * 24 * k, -58 * k], [i * 24 * k + 7 * k, -50 * k], [i * 24 * k + 7 * k, 0]], c); rect(g, -60 * k, -40 * k, 120 * k, 8 * k, c2); fy = -30 * k; break;
      case 'sign': g.save(); g.lineWidth = 6 * k; g.strokeStyle = '#8d5a3b'; line(g, 0, 0, 0, -70 * k); g.restore(); rect(g, -50 * k, -110 * k, 100 * k, 45 * k, c); fy = -88 * k; break;
      case 'chair': g.save(); g.strokeStyle = c; g.lineWidth = p.lw * 1.5; line(g, -20 * k, 0, -20 * k, -40 * k); line(g, 20 * k, 0, 20 * k, -40 * k); line(g, -24 * k, -40 * k, 24 * k, -40 * k); line(g, -20 * k, -40 * k, -20 * k, -90 * k); g.restore(); fy = -60 * k; break;
      case 'table': g.save(); g.strokeStyle = c2; g.lineWidth = p.lw * 1.4; line(g, -55 * k, 0, -55 * k, -60 * k); line(g, 55 * k, 0, 55 * k, -60 * k); g.restore(); rect(g, -70 * k, -68 * k, 140 * k, 10 * k, c); fy = -80 * k; break;
      case 'lamp': g.save(); g.strokeStyle = '#555'; g.lineWidth = 5 * k; line(g, 0, 0, 0, -150 * k); g.restore(); circle(g, 0, -160 * k, 16 * k, c); fy = -160 * k; break;
      case 'ball': circle(g, 0, -22 * k, 22 * k, c); g.beginPath(); g.arc(0, -22 * k, 22 * k, -0.6, 0.6); g.strokeStyle = c2; g.stroke(); fy = -22 * k; break;
      case 'gift': rect(g, -28 * k, -50 * k, 56 * k, 50 * k, c); rect(g, -5 * k, -50 * k, 10 * k, 50 * k, c2); poly(g, [[0, -50 * k], [-18 * k, -66 * k], [-18 * k, -50 * k]], c2); poly(g, [[0, -50 * k], [18 * k, -66 * k], [18 * k, -50 * k]], c2); fy = -28 * k; break;
      case 'cake': rect(g, -45 * k, -50 * k, 90 * k, 50 * k, c); rect(g, -45 * k, -58 * k, 90 * k, 12 * k, '#ffffff'); line(g, 0, -58 * k, 0, -78 * k); poly(g, [[-5 * k, -78 * k], [0, -92 * k], [5 * k, -78 * k]], '#ff9a3c', false); fy = -25 * k; break;
      case 'apple': circle(g, 0, -26 * k, 26 * k, c); g.save(); g.strokeStyle = '#5a3a26'; line(g, 0, -52 * k, 4 * k, -64 * k); g.restore(); ellipse(g, 12 * k, -60 * k, 9 * k, 5 * k, -0.4, c2); fy = -26 * k; break;
      case 'sun': for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; line(g, Math.cos(a) * 48 * k, -60 * k + Math.sin(a) * 48 * k, Math.cos(a) * 66 * k, -60 * k + Math.sin(a) * 66 * k); } circle(g, 0, -60 * k, 40 * k, c); fy = -60 * k; fr = 22 * k; break;
      case 'cloud': circle(g, -30 * k, -40 * k, 24 * k, c); circle(g, 30 * k, -40 * k, 24 * k, c); circle(g, 0, -55 * k, 32 * k, c); g.save(); g.fillStyle = c; g.fillRect(-30 * k, -40 * k, 60 * k, 24 * k); g.restore(); line(g, -54 * k, -16 * k, 54 * k, -16 * k); fy = -42 * k; break;
      case 'star': { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 18 * k : 42 * k; pts.push([Math.cos(a) * r, -45 * k + Math.sin(a) * r]); } poly(g, pts, c); fy = -42 * k; fr = 12 * k; break; }
    }
    if (p.face) at(g, fx, fy, 0, () => face(g, fr, p.faceKind, p.line));
    if (p.label) { g.save(); g.fillStyle = p.line; g.font = `700 ${16 * k}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(p.label).slice(0, 14), fx, p.kind === 'sign' ? -88 * k : fy); g.restore(); }
    g.restore();
  },
  box: (p) => { const k = p.size, h = { house: 165, tower: 265, lamp: 180, sun: 130, tree: 170, balloon: 170, pine: 160 }[p.kind] || 100; return { x: -80 * k, y: -h * k, w: 160 * k, h: h * k }; },
};

// ---------------- sprites: effects and shapes
const EKINDS = ['boom', 'puff', 'sparkle', 'heart', 'notes', 'zzz', 'speed', 'splash', 'question', 'shout'];
const SHKINDS = ['square', 'triangle', 'arrow', 'star', 'heart', 'diamond'];
TYPES.effect = {
  settings: [CH('kind', 'Effect', EKINDS.concat(SHKINDS)), C('color', 'Colour'), C('line', 'Line colour'), N('lw', 'Line thickness', 1, 8), N('size', 'Size', 0.3, 3, 0.05), N('spin', 'Spin', 0, 360), N('fade', 'See-through', 0, 0.9, 0.05)],
  draw(g, p) {
    const k = p.size, c = p.color;
    g.lineWidth = p.lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = p.line; g.globalAlpha *= 1 - p.fade;
    g.save(); g.translate(0, -50 * k); g.rotate(p.spin * R);
    const star = (n, r1, r2) => { const pts = []; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, r = i % 2 ? r2 : r1; pts.push([Math.cos(a) * r, Math.sin(a) * r]); } return pts; };
    const heart = (s) => { g.beginPath(); g.moveTo(0, s * 0.35); g.bezierCurveTo(-s * 1.1, -s * 0.3, -s * 0.5, -s * 1.05, 0, -s * 0.45); g.bezierCurveTo(s * 0.5, -s * 1.05, s * 1.1, -s * 0.3, 0, s * 0.35); g.closePath(); g.fillStyle = c; g.fill(); g.stroke(); };
    const text = (t, s) => { g.fillStyle = c; g.font = `900 ${s}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText(t, 0, 0); g.fillText(t, 0, 0); };
    switch (p.kind) {
      case 'boom': poly(g, star(10, 55 * k, 30 * k), c); g.lineWidth = 3; text('BOOM', 18 * k); break;
      case 'puff': for (let i = 0; i < 6; i++) circle(g, Math.cos(i) * 25 * k, Math.sin(i) * 18 * k, 18 * k, c); break;
      case 'sparkle': poly(g, star(4, 40 * k, 9 * k), c); poly(g, star(4, 16 * k, 4 * k).map(([x, y]) => [x + 32 * k, y - 28 * k]), c); break;
      case 'heart': case 'heartshape': heart(40 * k); break;
      case 'notes': g.fillStyle = c; ellipse(g, -16 * k, 20 * k, 10 * k, 7 * k, -0.3, c); line(g, -7 * k, 18 * k, -7 * k, -26 * k); ellipse(g, 20 * k, 10 * k, 10 * k, 7 * k, -0.3, c); line(g, 29 * k, 8 * k, 29 * k, -34 * k); line(g, -7 * k, -26 * k, 29 * k, -34 * k); break;
      case 'zzz': text('Z', 40 * k); g.translate(24 * k, -26 * k); text('z', 28 * k); g.translate(18 * k, -18 * k); text('z', 18 * k); break;
      case 'speed': for (let i = -2; i <= 2; i++) line(g, -50 * k, i * 12 * k, (20 - Math.abs(i) * 10) * k, i * 12 * k); break;
      case 'splash': for (let i = 0; i < 7; i++) { const a = -Math.PI + i * Math.PI / 6; ellipse(g, Math.cos(a) * 34 * k, Math.sin(a) * 30 * k + 10 * k, 7 * k, 12 * k, a + Math.PI / 2, c); } break;
      case 'question': text('?', 70 * k); break;
      case 'shout': text('!', 70 * k); break;
      case 'square': rect(g, -40 * k, -40 * k, 80 * k, 80 * k, c); break;
      case 'triangle': poly(g, [[0, -45 * k], [45 * k, 35 * k], [-45 * k, 35 * k]], c); break;
      case 'arrow': poly(g, [[-45 * k, -12 * k], [10 * k, -12 * k], [10 * k, -30 * k], [48 * k, 0], [10 * k, 30 * k], [10 * k, 12 * k], [-45 * k, 12 * k]], c); break;
      case 'star': poly(g, star(5, 45 * k, 20 * k), c); break;
      case 'diamond': poly(g, [[0, -48 * k], [34 * k, 0], [0, 48 * k], [-34 * k, 0]], c); break;
    }
    g.restore();
  },
  box: (p) => ({ x: -60 * p.size, y: -110 * p.size, w: 120 * p.size, h: 120 * p.size }),
};

// ---------------- backgrounds (the whole stage, not an item)
const SCENES = ['park', 'city', 'beach', 'forest', 'space', 'desert', 'snow', 'underwater', 'room', 'castle'];
TYPES.bg = {
  settings: [CH('scene', 'Place', SCENES), C('skyTop', 'Sky top'), C('skyBottom', 'Sky bottom'), C('ground', 'Ground colour'), N('horizon', 'Ground height', 0.1, 0.6, 0.01),
    N('things', 'How many things', 0, 14), N('seed', 'Mix them up', 1, 99), N('scroll', 'Slide sideways', -600, 600), B('sun', 'Sun or moon'), B('stars', 'Stars'), N('clouds', 'Clouds', 0, 8)],
  /** Draw the whole background to fill W x H. */
  drawStage(g, p, W, H) {
    const hy = H * (1 - p.horizon);
    const sky = g.createLinearGradient(0, 0, 0, hy); sky.addColorStop(0, p.skyTop); sky.addColorStop(1, p.skyBottom);
    g.fillStyle = sky; g.fillRect(0, 0, W, hy + 1);
    const r = rand(p.seed * 977), off = p.scroll;
    if (p.stars) { g.fillStyle = '#fffbe0'; for (let i = 0; i < 80; i++) { const x = ((r() * W * 1.5 + off * 0.1) % W + W) % W; g.fillRect(x, r() * hy * 0.9, 2.5, 2.5); } }
    if (p.sun) { g.fillStyle = p.scene === 'space' || p.stars ? '#f4f1d0' : '#ffd24a'; g.beginPath(); g.arc(W * 0.82 + off * 0.05, H * 0.16, H * 0.07, 0, 7); g.fill(); }
    g.lineWidth = 3; g.strokeStyle = '#1c1c1e'; g.lineJoin = 'round';
    for (let i = 0; i < p.clouds; i++) { const x = ((r() * W * 1.3 + off * 0.2) % (W * 1.2) + W * 1.2) % (W * 1.2) - W * 0.1, y = H * 0.08 + r() * hy * 0.4, s = 0.6 + r() * 0.7; g.save(); g.translate(x, y); g.scale(s, s); TYPES.prop.draw(g, { kind: 'cloud', color: '#ffffff', color2: '#fff', line: '#1c1c1e', lw: 3, size: 1, sway: 0 }, null); g.restore(); }
    // far scenery
    g.save();
    const things = Math.round(p.things), span = W * 1.6;
    for (let i = 0; i < things; i++) {
      const base = ((r() * span + off * 0.5) % span + span) % span - W * 0.3, s = 0.45 + r() * 0.5, v = r();
      g.save(); g.translate(base, hy + 4); g.scale(s, s);
      const P = { line: '#1c1c1e', lw: 4, size: 1, sway: 0, color: '#5bb04a', color2: '#8d5a3b' };
      switch (p.scene) {
        case 'park': case 'forest': TYPES.prop.draw(g, { ...P, kind: v < 0.5 || p.scene === 'forest' ? (v < 0.75 ? 'pine' : 'tree') : 'bush', color: v < 0.3 ? '#2f7a3a' : '#5bb04a' }, { stem: { sx: 0, sy: 0, ex: 0, ey: -90, abs: 0 } }); break;
        case 'city': { const h = 160 + v * 260, w = 90 + v * 60, col = ['#7d8aa3', '#a3a3b8', '#5c6a85', '#c9b49a'][Math.floor(v * 4)]; rect(g, -w / 2, -h, w, h, col); g.fillStyle = '#ffe9a8'; for (let y = -h + 16; y < -20; y += 34) for (let x = -w / 2 + 12; x < w / 2 - 16; x += 26) g.fillRect(x, y, 14, 18); break; }
        case 'beach': TYPES.prop.draw(g, { ...P, kind: 'tree', color: '#2f9a4a' }, { stem: { sx: 0, sy: 0, ex: 20, ey: -150, abs: 8 } }); break;
        case 'desert': g.fillStyle = '#5b9a4a'; rect(g, -10, -110, 20, 110, '#5b9a4a'); rect(g, -38, -80, 28, 12, '#5b9a4a'); rect(g, -38, -105, 12, 36, '#5b9a4a'); break;
        case 'snow': TYPES.prop.draw(g, { ...P, kind: 'pine', color: '#e8f4fb' }, { stem: { sx: 0, sy: 0, ex: 0, ey: -60, abs: 0 } }); break;
        case 'space': circle(g, 0, -200 - v * 300, 26 + v * 40, ['#e8a070', '#8a5bc4', '#5fd4c4', '#f29bb5'][Math.floor(v * 4)]); break;
        case 'underwater': g.strokeStyle = '#2f7a3a'; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(30, -60, 0, -120); g.quadraticCurveTo(-30, -170, 10, -220); g.stroke(); break;
        case 'room': if (i % 3 === 0) rect(g, -60, -360, 120, 100, '#bfe3ff'); else if (i % 3 === 1) rect(g, -40, -300, 80, 60, ['#f5a623', '#e8413a', '#3a7bd5'][i % 3]); break;
        case 'castle': rect(g, -70, -240, 140, 240, '#9a9aa6'); for (let k2 = 0; k2 < 4; k2++) rect(g, -70 + k2 * 40, -262, 24, 22, '#9a9aa6'); rect(g, -16, -80, 32, 80, '#5a3a26'); break;
      }
      g.restore();
    }
    g.restore();
    g.fillStyle = p.ground; g.fillRect(0, hy, W, H - hy);
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 3; line(g, 0, hy, W, hy);
    if (p.scene === 'room') { g.fillStyle = 'rgba(0,0,0,.08)'; for (let x = (off * 0.8) % 80 - 80; x < W; x += 80) g.fillRect(x, hy, 40, H - hy); }
    if (p.scene === 'city') { g.fillStyle = '#4a4a52'; g.fillRect(0, hy + (H - hy) * 0.35, W, (H - hy) * 0.4); g.fillStyle = '#f5d23a'; for (let x = (off % 120) - 120; x < W; x += 120) g.fillRect(x, hy + (H - hy) * 0.53, 60, 6); }
    if (p.scene === 'underwater') { g.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(r() * W, r() * hy, 4 + r() * 8, 0, 7); g.fill(); } }
  },
};

// ================================================================ the catalogue (1000 items)
export const CATS2D = [['figures', '🧍', 'People'], ['animals', '🐾', 'Animals'], ['vehicles', '🚗', 'Vehicles'], ['props', '🌳', 'Things'], ['sprites', '✨', 'Sprites'], ['backgrounds', '🏞️', 'Backgrounds']];
const FIG_BASE = { line: '#1c1c1e', lw: 6, skin: '#ffffff', head: 22, headShape: 'circle', faceKind: 'smile', hair: 'none', hairColor: '#5a3a26', hat: 'none', hatColor: '#e8413a',
  body: 'stick', shirt: '#3a7bd5', acc: 'none', accColor: '#e8413a', glasses: false, legLen: 70, armLen: 60, torso: 60 };
const ROLES = [
  ['kid', 'Kid', '🧒', { hair: 'spiky', legLen: 52, torso: 44, armLen: 48, head: 22 }], ['girl', 'Girl', '👧', { hair: 'long', body: 'dress', shirt: '#f29bb5', legLen: 55, torso: 46 }],
  ['boy', 'Boy', '👦', { hair: 'spiky', body: 'shirt', acc: 'ball' }], ['grandma', 'Grandma', '👵', { hair: 'bun', hairColor: '#c8c8c8', glasses: true, body: 'dress', shirt: '#8a5bc4' }],
  ['grandpa', 'Grandpa', '👴', { hair: 'none', glasses: true, hat: 'cap', hatColor: '#8d5a3b', acc: 'book' }], ['teacher', 'Teacher', '🧑‍🏫', { glasses: true, body: 'shirt', acc: 'book' }],
  ['chef', 'Chef', '🧑‍🍳', { hat: 'chef', body: 'shirt', shirt: '#ffffff' }], ['doctor', 'Doctor', '🧑‍⚕️', { body: 'shirt', shirt: '#ffffff', glasses: true, acc: 'bag' }],
  ['police', 'Police', '👮', { hat: 'cap', hatColor: '#2c3e8f', body: 'shirt', shirt: '#2c3e8f', acc: 'torch' }], ['fire', 'Firefighter', '🧑‍🚒', { hat: 'helmet', hatColor: '#e8413a', body: 'shirt', shirt: '#f5a623' }],
  ['pirate', 'Pirate', '🏴‍☠️', { hat: 'party', hatColor: '#1c1c1e', acc: 'sword', faceKind: 'happy' }], ['knight', 'Knight', '🛡️', { hat: 'helmet', hatColor: '#8d8d8d', body: 'robot', shirt: '#c8c8c8', acc: 'sword' }],
  ['wizard', 'Wizard', '🧙', { hat: 'wizard', hatColor: '#8a5bc4', body: 'dress', shirt: '#8a5bc4', acc: 'wand' }], ['princess', 'Princess', '👸', { hat: 'crown', hatColor: '#f5cd3a', hair: 'long', body: 'dress', shirt: '#f29bb5' }],
  ['king', 'King', '🤴', { hat: 'crown', hatColor: '#f5cd3a', body: 'cape', shirt: '#e8413a' }], ['astronaut', 'Astronaut', '🧑‍🚀', { hat: 'helmet', hatColor: '#ffffff', body: 'robot', shirt: '#ffffff', acc: 'flag' }],
  ['ninja', 'Ninja', '🥷', { skin: '#1c1c1e', body: 'shirt', shirt: '#1c1c1e', acc: 'sword', faceKind: 'angry' }], ['cowboy', 'Cowboy', '🤠', { hat: 'cowboy', hatColor: '#8d5a3b', body: 'shirt', shirt: '#c68a5d' }],
  ['farmer', 'Farmer', '🧑‍🌾', { hat: 'cowboy', hatColor: '#f5cd3a', body: 'shirt', shirt: '#5bb04a', acc: 'flower' }], ['painter', 'Painter', '🧑‍🎨', { hat: 'bow', hatColor: '#e8413a', acc: 'wand', accColor: '#3a7bd5' }],
  ['singer', 'Singer', '🧑‍🎤', { hair: 'mohawk', hairColor: '#8a5bc4', acc: 'guitar', faceKind: 'happy' }], ['dancer', 'Dancer', '💃', { hair: 'bun', body: 'dress', shirt: '#e8413a', faceKind: 'happy' }],
  ['runner', 'Runner', '🏃', { hat: 'cap', body: 'shirt', shirt: '#5fd4c4', legLen: 82 }], ['soccer', 'Soccer star', '⚽', { body: 'shirt', shirt: '#e8413a', acc: 'ball', accColor: '#ffffff' }],
  ['skater', 'Skater', '🛹', { hat: 'cap', hatColor: '#5bb04a', hair: 'long' }], ['scientist', 'Scientist', '🧑‍🔬', { hair: 'curly', hairColor: '#c8c8c8', glasses: true, body: 'shirt', shirt: '#ffffff' }],
  ['clown', 'Clown', '🤡', { hair: 'curly', hairColor: '#ff7b54', hat: 'party', faceKind: 'silly', body: 'shirt', shirt: '#f5cd3a', acc: 'balloon' }], ['hero', 'Super hero', '🦸', { body: 'cape', shirt: '#e8413a', faceKind: 'happy' }],
  ['mail', 'Mail carrier', '📬', { hat: 'cap', hatColor: '#3a7bd5', body: 'shirt', shirt: '#3a7bd5', acc: 'bag' }], ['baby', 'Baby', '👶', { legLen: 32, torso: 30, armLen: 34, head: 24, faceKind: 'happy', hat: 'bow' }],
];
const MONSTERS = [['blob', 'Blob monster', '🟣', { body: 'blob', headShape: 'circle', hat: 'antenna', faceKind: 'silly', legLen: 36 }], ['cyclops', 'Cyclops', '👁️', { body: 'shirt', hat: 'horns', faceKind: 'surprised', legLen: 80, torso: 70, head: 26 }],
  ['alien', 'Alien', '👽', { headShape: 'oval', hat: 'antenna', body: 'stick', faceKind: 'surprised', head: 28 }], ['ghost', 'Ghost', '👻', { body: 'dress', shirt: '#ffffff', skin: '#ffffff', faceKind: 'surprised', legLen: 30 }]];
const ROBOTS = [['robot', 'Robot', '🤖', { headShape: 'square', body: 'robot', hat: 'antenna', faceKind: 'smile' }], ['mech', 'Big robot', '🦾', { headShape: 'square', body: 'robot', legLen: 100, torso: 80, armLen: 90, head: 26 }],
  ['droid', 'Little droid', '🛸', { headShape: 'triangle', body: 'robot', legLen: 34, torso: 36 }]];
const BG_VARIANTS = [
  ['Day', '#6fb8ff', '#d8f0ff', false, true, 3], ['Morning', '#ffc79a', '#fff0dc', false, true, 2], ['Sunset', '#ff7a59', '#ffd29a', false, true, 2], ['Night', '#05061a', '#1c1f45', true, true, 0],
  ['Cloudy', '#9fb0c4', '#dfe6ee', false, false, 7], ['Pink sky', '#ff9ad6', '#ffe0f2', false, true, 3], ['Green sky', '#8fd49a', '#e8fff0', false, true, 2], ['Purple', '#5b3a8a', '#c9a8ef', true, true, 1],
  ['Bright', '#3a9bff', '#bfe9ff', false, true, 4], ['Storm', '#3a4352', '#7c8796', false, false, 8]];
const SCENE_INFO = { park: ['🌳', '#7cc455'], city: ['🏙️', '#8a8a92'], beach: ['🏖️', '#f0d79b'], forest: ['🌲', '#4f8f3a'], space: ['🚀', '#5a4f70'], desert: ['🏜️', '#eac27a'],
  snow: ['❄️', '#f4f8fb'], underwater: ['🐠', '#e8d29a'], room: ['🛋️', '#c89060'], castle: ['🏰', '#76b84f'] };

let CAT = null;
export function library2d() {
  if (CAT) return CAT;
  const out = [];
  const add = (id, name, emoji, cat, type, params) => out.push({ id: '2d-' + id, name, emoji, cat, type, params });
  ROLES.forEach(([id, name, emoji, o], ri) => {
    for (let i = 0; i < 10; i++) {
      const r = rand(ri * 31 + i * 7 + 1);
      const p = { ...FIG_BASE, ...o };
      if (i > 0) {
        p.skin = o.skin || SKINS[i % SKINS.length];
        p.shirt = BRIGHT[(ri + i) % BRIGHT.length]; p.hatColor = BRIGHT[(ri + i * 3) % BRIGHT.length]; p.hairColor = ['#5a3a26', '#1c1c1e', '#f5cd3a', '#c8c8c8', '#ff7b54', '#8a5bc4'][i % 6];
        p.accColor = BRIGHT[(i * 7) % BRIGHT.length];
        p.legLen = Math.round(p.legLen * (0.85 + r() * 0.3)); p.torso = Math.round(p.torso * (0.85 + r() * 0.3));
        if (i % 3 === 1) p.lw = 4; if (i % 3 === 2) p.lw = 8;
        if (i === 5) p.line = BRIGHT[ri % BRIGHT.length];
        p.faceKind = ['smile', 'happy', 'surprised', 'silly', 'smile', 'happy', 'sleepy', 'smile', 'happy', 'smile'][i];
      }
      add(`fig-${id}-${i + 1}`, `${name} ${i + 1}`, emoji, 'figures', 'figure', p);
    }
  });
  SPECIES.forEach((sp, si) => {
    const em = ['🐱', '🐶', '🐴', '🐮', '🐷', '🐰', '🐭', '🦁', '🐻', '🐘', '🐦', '🦆', '🐟', '🐍', '🐸'][si];
    const base = { cat: '#f5a623', dog: '#c68a5d', horse: '#8d5a3b', cow: '#ffffff', pig: '#f29bb5', rabbit: '#ffffff', mouse: '#c8c8c8', lion: '#f5cd3a', bear: '#8d5a3b', elephant: '#a3a3b0',
      bird: '#3a7bd5', duck: '#f5cd3a', fish: '#ff7b54', snake: '#5bb04a', frog: '#5bb04a' }[sp];
    for (let i = 0; i < 10; i++) {
      const c = i === 0 ? base : COLORS[(si * 3 + i * 5) % COLORS.length];
      const p = { species: sp, color: c === '#1c1c1e' ? '#5a5a62' : c, color2: i === 0 ? (sp === 'cow' ? '#1c1c1e' : sp === 'lion' ? '#c68a5d' : '#ffffff') : BRIGHT[(si + i) % BRIGHT.length],
        line: '#1c1c1e', lw: 4, size: [1, 0.8, 1.2, 1, 0.9, 1.3, 1, 0.75, 1.1, 1][i] * (sp === 'elephant' || sp === 'horse' ? 1.3 : sp === 'mouse' ? 0.6 : 1),
        girth: [1, 1.2, 0.85, 1, 1.4, 1, 0.9, 1.1, 1, 1][i], legLen: { horse: 70, elephant: 50, cat: 38, dog: 42, cow: 50, pig: 26, rabbit: 24, mouse: 14, lion: 44, bear: 40 }[sp] || 30,
        faceKind: ['smile', 'happy', 'smile', 'surprised', 'happy', 'sleepy', 'smile', 'angry', 'happy', 'smile'][i], spots: i % 4 === 3, collar: (sp === 'dog' || sp === 'cat') && i % 2 === 0 };
      add(`ani-${sp}-${i + 1}`, `${sp[0].toUpperCase() + sp.slice(1)} ${i + 1}`, em, 'animals', 'animal', p);
    }
  });
  VKINDS.forEach((kd, vi) => {
    const em = ['🚗', '🚚', '🚌', '🚲', '🚂', '✈️', '🚀', '⛵', '🚁', '🚜'][vi];
    for (let i = 0; i < 10; i++) {
      add(`veh-${kd}-${i + 1}`, `${['Car', 'Truck', 'Bus', 'Bike', 'Train', 'Plane', 'Rocket', 'Boat', 'Helicopter', 'Tractor'][vi]} ${i + 1}`, em, 'vehicles', 'vehicle',
        { kind: kd, color: BRIGHT[(vi + i) % BRIGHT.length], color2: BRIGHT[(vi + i + 4) % BRIGHT.length], line: '#1c1c1e', lw: 4, len: [1, 0.85, 1.15, 1, 0.9, 1.25, 1, 0.8, 1.1, 1][i], spin: 0, tilt: 0, driver: i % 2 === 0, smoke: i % 5 === 4, lights: i % 3 === 2 });
    }
  });
  PKINDS.forEach((kd, pi) => {
    const em = ['🌳', '🌲', '🌸', '🌿', '🏠', '🗼', '🪨', '🚧', '🪧', '🪑', '🍽️', '💡', '⚽', '🎁', '🎂', '🍎', '☀️', '☁️', '⭐', '🎈'][pi];
    const base = { tree: ['#5bb04a', '#8d5a3b'], pine: ['#2f7a3a', '#8d5a3b'], flower: ['#f29bb5', '#f5cd3a'], bush: ['#5bb04a', '#2f7a3a'], house: ['#f6e6c4', '#e8413a'], tower: ['#a3a3b0', '#e8413a'],
      rock: ['#8d8d8d', '#666'], fence: ['#f6e6c4', '#c68a5d'], sign: ['#f5cd3a', '#8d5a3b'], chair: ['#c68a5d', '#8d5a3b'], table: ['#c68a5d', '#8d5a3b'], lamp: ['#f5cd3a', '#555'], ball: ['#e8413a', '#ffffff'],
      gift: ['#e8413a', '#f5cd3a'], cake: ['#f29bb5', '#ffffff'], apple: ['#e8413a', '#5bb04a'], sun: ['#f5cd3a', '#ff7b54'], cloud: ['#ffffff', '#ffffff'], star: ['#f5cd3a', '#ff7b54'], balloon: ['#e8413a', '#ffffff'] }[kd];
    for (let i = 0; i < 10; i++) {
      add(`prop-${kd}-${i + 1}`, `${kd[0].toUpperCase() + kd.slice(1)} ${i + 1}`, em, 'props', 'prop',
        { kind: kd, color: i === 0 ? base[0] : BRIGHT[(pi + i) % BRIGHT.length], color2: i === 0 ? base[1] : BRIGHT[(pi + i + 5) % BRIGHT.length], line: '#1c1c1e', lw: 4,
          size: [1, 0.8, 1.2, 1, 1.4, 0.7, 1, 1.1, 0.9, 1.3][i], sway: 0, face: i % 4 === 2, faceKind: ['smile', 'happy', 'surprised', 'sleepy', 'sad'][i % 5], label: kd === 'sign' ? ['HELLO', 'STOP', 'GO!', 'SHOP', 'FARM', 'EXIT', 'ZOO', 'PARK', 'SCHOOL', 'THE END'][i] : '' });
    }
  });
  [...MONSTERS, ...ROBOTS].forEach(([id, name, emoji, o], mi) => {
    for (let i = 0; i < 10; i++) {
      const p = { ...FIG_BASE, ...o, shirt: o.shirt || BRIGHT[(mi * 3 + i) % BRIGHT.length], skin: o.skin || (i === 0 ? (id === 'alien' ? '#8ee06a' : '#ffffff') : BRIGHT[(mi + i * 2) % BRIGHT.length]),
        hatColor: BRIGHT[(mi + i + 3) % BRIGHT.length] };
      add(`spr-${id}-${i + 1}`, `${name} ${i + 1}`, emoji, 'sprites', 'figure', p);
    }
  });
  const effEmoji = { boom: '💥', puff: '💨', sparkle: '✨', heart: '❤️', notes: '🎵', zzz: '💤', speed: '💨', splash: '💦', question: '❓', shout: '❗', square: '🟥', triangle: '🔺', arrow: '➡️', star: '⭐', diamond: '🔷' };
  EKINDS.forEach((kd, ei) => { for (let i = 0; i < 5; i++) add(`eff-${kd}-${i + 1}`, `${kd[0].toUpperCase() + kd.slice(1)} ${i + 1}`, effEmoji[kd], 'sprites', 'effect', { kind: kd, color: BRIGHT[(ei + i * 2) % BRIGHT.length], line: '#1c1c1e', lw: 3, size: 1, spin: 0, fade: 0 }); });
  SHKINDS.forEach((kd, si) => { for (let i = 0; i < 5; i++) add(`shape-${kd}-${i + 1}`, `${kd[0].toUpperCase() + kd.slice(1)} ${i + 1}`, effEmoji[kd] || '🔷', 'sprites', 'effect', { kind: kd, color: BRIGHT[(si * 2 + i) % BRIGHT.length], line: '#1c1c1e', lw: 3, size: 1, spin: 0, fade: 0 }); });
  SCENES.forEach((sc) => {
    const [em, ground] = SCENE_INFO[sc];
    BG_VARIANTS.forEach(([vn, top, bottom, stars, sun, clouds], vi) => {
      const p = { scene: sc, skyTop: sc === 'space' ? '#05061a' : sc === 'underwater' ? '#1c6fb0' : sc === 'room' ? '#f6e6c4' : top, skyBottom: sc === 'space' ? '#2a1f45' : sc === 'underwater' ? '#3fb3d8' : sc === 'room' ? '#fff6e6' : bottom,
        ground: sc === 'snow' ? '#f4f8fb' : ground, horizon: sc === 'room' ? 0.3 : sc === 'underwater' ? 0.18 : 0.26, things: sc === 'room' ? 4 : sc === 'space' ? 5 : 8, seed: vi * 7 + 3, scroll: 0,
        sun: sc !== 'room' && sc !== 'underwater' && sun, stars: sc === 'space' || stars, clouds: sc === 'space' || sc === 'underwater' || sc === 'room' ? 0 : clouds };
      add(`bg-${sc}-${vi + 1}`, `${sc[0].toUpperCase() + sc.slice(1)} · ${vn}`, em, 'backgrounds', 'bg', p);
    });
  });
  CAT = out;
  return out;
}

// ================================================================ instances
export function joints(inst) {
  const T = TYPES[inst.type];
  if (!T.bones) return null;
  const bones = T.bones(inst.p);
  if (!bones) return null;
  return solve(bones, inst.pose, T.root(inst.p));
}

/** Draw one item. jitter adds the hand-drawn "boil". */
export function drawItem(g, inst, jitter = 0, alpha = 1) {
  const T = TYPES[inst.type];
  g.save();
  g.translate(inst.x + (jitter ? (Math.sin(jitter * 12.9 + inst.x) * 0.8) : 0), inst.y + (jitter ? Math.cos(jitter * 7.3 + inst.y) * 0.8 : 0));
  g.rotate((inst.r || 0) * R);
  g.scale((inst.s || 1) * (inst.flip ? -1 : 1), inst.s || 1);
  g.globalAlpha = alpha * (inst.a === undefined ? 1 : inst.a);
  T.draw(g, inst.p, joints(inst));
  g.restore();
}

/** Local bounding box (before move / turn / size). */
export function localBox(inst) {
  const T = TYPES[inst.type];
  const J = joints(inst);
  if (J) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const j of Object.values(J)) for (const [x, y] of [[j.sx, j.sy], [j.ex, j.ey]]) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const pad = inst.type === 'figure' ? inst.p.head * 1.9 : 30 * (inst.p.size || 1);
    x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
    if (T.box) { const b = T.box(inst.p); x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.w); y1 = Math.max(y1, b.y + b.h); }
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  return T.box ? T.box(inst.p) : { x: -50, y: -100, w: 100, h: 100 };
}

/** Turn a stage point into the item's own coordinates. */
export function toLocal(inst, x, y) {
  const dx = x - inst.x, dy = y - inst.y, a = -(inst.r || 0) * R, s = inst.s || 1;
  let lx = (dx * Math.cos(a) - dy * Math.sin(a)) / s, ly = (dx * Math.sin(a) + dy * Math.cos(a)) / s;
  if (inst.flip) lx = -lx;
  return [lx, ly];
}
export function toStage(inst, lx, ly) {
  const a = (inst.r || 0) * R, s = inst.s || 1, X = (inst.flip ? -lx : lx) * s, Y = ly * s;
  return [inst.x + X * Math.cos(a) - Y * Math.sin(a), inst.y + X * Math.sin(a) + Y * Math.cos(a)];
}

/** Draw a catalogue entry into a small square canvas (for the picker). */
export function thumb(item, size = 96) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d');
  if (item.type === 'bg') { g.save(); g.scale(size / 320, size / 320); TYPES.bg.drawStage(g, item.params, 320, 320); g.restore(); return c; }
  const inst = { type: item.type, p: item.params, x: 0, y: 0, r: 0, s: 1, pose: {} };
  const b = localBox(inst), k = (size * 0.84) / Math.max(b.w, b.h);
  g.translate(size / 2 - (b.x + b.w / 2) * k, size / 2 - (b.y + b.h / 2) * k);
  g.scale(k, k);
  TYPES[item.type].draw(g, item.params, joints(inst));
  return c;
}
