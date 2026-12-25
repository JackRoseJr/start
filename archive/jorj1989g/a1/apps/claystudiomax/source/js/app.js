// Clay Studio: state, touch controls, the four modes, undo, autosave, tutorial.
import { V, Q, M } from './math.js';
import { Renderer, Mesh, rayMesh, hex } from './gl.js';
import { SHAPES, gridGeo, hillHeight } from './shapes.js';
import { exportGLB, importGLB } from './glb.js';
import { Sound, SFX, MUSIC } from './sound.js';
import { DEMOS } from './demos.js';
import { WHATS_NEW, WHATS_NEW_V2, WHATS_NEW_V4 } from './whatsnew.js';
import { initTwo } from './two.js';

const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const canvas = $('#c');
let R; try { R = new Renderer(canvas); } catch (e) { $('#load').textContent = 'This phone is too old to show the clay. Try another one.'; throw e; }
const gl = R.gl, snd = new Sound();

const COLORS = ['#e8452c', '#f08a2e', '#f7d23e', '#9bd64a', '#4fa046', '#2f7a46', '#39b8a6', '#2f9fe0', '#2f6fd1', '#6a4fd0', '#8a5cd6', '#f47fb0',
  '#f4a6b8', '#d6312b', '#8a2a2a', '#7a4a25', '#b9773f', '#e2c36b', '#f2c29b', '#c98d62', '#ffffff', '#c9ced6', '#8d939c', '#2b2b2b',
  '#ff9e80', '#ffe08a', '#c8f08a', '#8ae0c8', '#8ac8f7', '#b8a8f7', '#f7a8e0', '#5a3a8a', '#1f4a94', '#0b5fa8', '#5b3a29', '#141418'];
const SKIES = [['Day', '#6fb8ee', '#d9f0ff'], ['Morning', '#f7a8c8', '#fff0d8'], ['Sunset', '#5a3a8a', '#f7a05a'], ['Night', '#070a1e', '#2a2f5a'], ['Space', '#02030a', '#141833'],
  ['Sea', '#0b5fa8', '#3fc0d8'], ['Candy', '#f9a8d8', '#fff0f8'], ['Storm', '#5a6672', '#aab4bc'], ['Mint', '#5fc8a8', '#e0fff0'], ['Paper', '#dfe6ee', '#f7f9fc']];
const PIECES = [['ball', '🟠', 'Ball', [0.6, 0.6, 0.6]], ['sausage', '🌭', 'Sausage', [0.5, 0.9, 0.5]], ['slab', '🫓', 'Slab', [0.9, 0.9, 0.9]], ['block', '🧊', 'Block', [0.6, 0.6, 0.6]], ['cone', '🍦', 'Cone', [0.6, 0.7, 0.6]], ['ring', '🍩', 'Ring', [0.8, 0.8, 0.8]],
  ['tube', '🥫', 'Tube', [0.9, 0.8, 0.9]], ['drop', '💧', 'Drop', [0.9, 0.9, 0.9]], ['disc', '🪙', 'Disc', [0.8, 0.8, 0.8]], ['dome', '🛖', 'Dome', [0.8, 0.8, 0.8]]];
const SCULPT = new Set(['push', 'pull', 'smooth', 'pinch', 'flat', 'puff']), GROUND = new Set(['hill', 'hole', 'level']);
const GN = 48, GS = 64;

let DATA = { models: [], maps: [] }; const STOCK_GLB = {};
const KIT = { prop: [], wall: [], floor: [], ceiling: [], roof: [] };
function expandKit(k) { // every design in 10 colors; props are trimmed so stock + kit = 500
  for (const d of k.designs) k.colors.forEach(([cn, A, B]) => KIT[d.kind].push({ name: cn + ' ' + d.name, cat: d.cat, emoji: d.emoji, swatch: A, parts: d.parts.map(p => ({ ...p, color: p.color === 'A' ? A : p.color === 'B' ? B : p.color })) }));
  KIT.prop = [...DATA.models, ...KIT.prop].slice(0, 500);
}
const T_SHAPES = [['Flat', '▬', () => 0], ['Hills', '〰️', (x, z) => hillHeight(x, z, 1.2, 2)], ['Big Hills', '⛰️', (x, z) => hillHeight(x, z, 2.8, 5)],
  ['Mountains', '🏔️', (x, z, r) => sm((r - 9) / 12) * (7 + 3 * Math.sin(x * 0.4) * Math.cos(z * 0.37))], ['Valley', '🏞️', x => Math.min(6, Math.max(0, Math.abs(x) - 4) * 0.7)],
  ['Island', '🏝️', (x, z, r) => r < 13 ? 0.9 * (1 - (r / 13) ** 2) : -1.2], ['Crater', '🌑', (x, z, r) => 2.6 * Math.exp(-(((r - 9) / 1.8) ** 2))],
  ['Dunes', '🏜️', (x, z, r) => sm((r - 4) / 5) * (0.9 + 0.9 * Math.sin(x * 0.5 + Math.sin(z * 0.25) * 2))], ['Steps', '🪜', (x, z, r) => Math.min(4, Math.floor(Math.max(0, r - 5) / 3)) * 0.8],
  ['Ridge', '🧗', (x, z) => 4 * Math.exp(-(((z + 10) / 2.6) ** 2))]];
const T_COLORS = [['Grass', '#79c257'], ['Sand', '#f1dc9a'], ['Snow', '#f4f8fc'], ['Rock', '#8d939c'], ['Mud', '#8a6a48'], ['Moon', '#a9aeb8'], ['Mars', '#c8643c'], ['Candy', '#f7c6e2'], ['Water', '#4a90c8'], ['Lava', '#4a3a38']];
const sm = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const hsl = (h, s2, l) => { h = ((h % 360) + 360) % 360; const a = s2 * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
// 10 moods x 10 shades = 100 skies. [name, top hue/sat/light, bottom hue/sat/light]
const SKY_MOODS = [['Day', 207, .75, .62, 200, .9, .92], ['Dawn', 330, .7, .78, 40, .95, .9], ['Sunset', 265, .45, .4, 25, .9, .65], ['Dusk', 240, .45, .3, 320, .5, .6], ['Night', 232, .6, .08, 235, .4, .26],
  ['Space', 260, .7, .03, 250, .45, .16], ['Storm', 210, .15, .38, 205, .15, .7], ['Candy', 320, .85, .8, 340, 1, .96], ['Mint', 160, .5, .6, 150, .9, .93], ['Gold', 38, .8, .62, 50, 1, .9]];
const SKY100 = SKY_MOODS.flatMap(([n, h1, s1, l1, h2, s2b, l2]) => Array.from({ length: 10 }, (_, j) => [n + ' ' + (j + 1), hsl(h1 + (j - 4.5) * 5, s1, clamp(l1 + (j - 4.5) * 0.018, 0.02, 0.9)), hsl(h2 + (j - 4.5) * 6, s2b, clamp(l2 + (j - 4.5) * 0.012, 0.1, 0.97))]));
const S = { actors: [], map: null, frames: [], cur: -1, speed: 12, music: 'none', voice: null };
let nextUid = 1, box = [], myMaps = [];
const ui = { mode: 'animate', tool: 'move', grid: true, propCat: 'Home', sel: null, color: COLORS[0], brush: 0.45, mirror: false, ghost: true, playing: false, addCat: 'People' };
const cam = { th: 0.45, ph: 0.3, dist: 12, target: [0, 1.2, 0], fov: 0.8 };
let dirty = true;
const listeners = {}; const emit = n => { (listeners[n] || []).splice(0).forEach(f => f()); };
const once = (n, f) => (listeners[n] ||= []).push(f);

// ---------- 500 spooky characters and 500 puppets, each made from a number so no two are the same ----------
function rng(seed) { let t = seed >>> 0; return () => { t += 0x6D2B79F5; let x = Math.imul(t ^ (t >>> 15), 1 | t); x ^= x + Math.imul(x ^ (x >>> 7), 61 | x); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
function mk(name, cat, emoji, swatch, fn) {
  const parts = [], ix = {};
  const P = (n, shape, par, pos, size, color, rot, off, j) => { let nm = n, c = 2; while (nm in ix) nm = n + c++; ix[nm] = parts.length; parts.push({ name: nm, shape, parent: par == null ? -1 : ix[par], pos, quat: rot ? Q.euler(...rot) : [0, 0, 0, 1], size, off: off || [0, 0, 0], color, j: j ? 1 : 0 }); return nm; };
  fn(P); return { name, cat, emoji, swatch, parts };
}
const sz = (d, len) => [d * 2, len, d * 2];
const G1 = 'Mortimer,Edwina,Barnaby,Ophelia,Silas,Winifred,Ichabod,Lenore,Thaddeus,Prudence,Ambrose,Morwenna,Cornelius,Drusilla,Phineas,Griselda,Lazarus,Wilhelmina,Ezekiel,Tabitha,Horatio,Minerva,Octavius,Belladonna,Jasper'.split(',');
const G2 = 'Thimble,Gloom,Cobweb,Nettle,Hollow,Marrow,Lantern,Sorrow,Bramble,Tatters,Moth,Raven,Button,Stitch,Fogg,Crumb,Wick,Shiver,Thorn,Dusk'.split(',');
const P1 = 'Fuzzy,Bongo,Zippy,Mango,Noodle,Pickle,Waffle,Biscuit,Jelly,Doodle,Snazzy,Tootsie,Bubbles,Peanut,Giggles,Wobble,Fizzy,Muffin,Skippy,Pompom,Ziggy,Razzle,Scooter,Tango,Squiggle'.split(',');
const P2 = "McFluff,Von Fuzz,O'Wiggle,the Great,Fluffington,Bananas,Longnose,Bigmouth,Sockface,Featherhead,Googly,Flapjack,Tumble,Hiccup,Jangle,Whiskers,Doodad,Snort,Patches,Zoom".split(',');
function spookyChar(i) {
  const r = rng(i * 7919 + 13), pick = a => a[(r() * a.length) | 0], rr = (a, b) => a + r() * (b - a), INK = '#2a2630';
  const skin = pick(['#e9e6df', '#d8dde6', '#cfd8d0', '#e6d8e0', '#c9c4d4', '#dfe3c8']), cloth = pick(['#1f1f24', '#2b2440', '#3a1f2e', '#1f2e3a', '#2e3a1f', '#4a1f1f', '#3a3a44']), acc = pick(['#e8e8e8', '#8a2a2a', '#6a4fd0', '#39b8a6', '#f7d23e', '#f08a2e', '#f47fb0']);
  const legL = rr(1.3, 2.1), torso = rr(0.6, 1.1), tw = rr(0.3, 0.5), hs = rr(0.8, 1.15), hw = pick([1, 1.25, 0.85]), hh = pick([1, 0.85, 1.2]), armL = rr(1.1, 1.8), limb = rr(0.09, 0.13), stripes = r() < 0.6;
  return mk(G1[i % 25] + ' ' + G2[(i / 25) | 0], 'Spooky', '🦇', cloth, P => {
    P('body', 'sausage', null, [0, legL + torso / 2 + tw * 0.2, 0], sz(tw, torso + tw), cloth);
    if (r() < 0.3) P('skirt', 'cone', 'body', [0, -torso * 0.25, 0], [tw * 3.4, torso * 1.1, tw * 3.4], cloth);
    if (stripes) for (let k = 0, n = 2 + ((r() * 3) | 0); k < n; k++) P('stripe', 'ring', 'body', [0, (k / (n - 1) - 0.5) * torso * 0.7, 0], [tw * 1.16, tw * 0.5, tw * 1.16], acc);
    P('neck', 'sausage', 'body', [0, torso / 2 + tw * 0.3, 0], sz(0.08, 0.34), skin, 0, [0, 0.12, 0], 1);
    P('head', 'ball', 'neck', [0, 0.26, 0], [hs * hw, hs * hh, hs * 0.95], skin, 0, [0, hs * hh * 0.42, 0], 1);
    const er = rr(0.26, 0.38) * hs, ey = hs * hh * 0.47, ez = hs * 0.4;
    for (const s of [1, -1]) { P('socket', 'dot', 'head', [s * hs * hw * 0.22, ey, ez], [er * 1.3, er * 1.3, er * 0.5], INK); const e = P('eye', 'dot', 'head', [s * hs * hw * 0.22, ey, ez + er * 0.14], [er, er, er * 0.7], '#f4f1ea', 0, 0, 1); P('pupil', 'dot', e, [0, 0, er * 0.3], [er * 0.2, er * 0.2, er * 0.2], '#111111', 0, 0, 1); }
    const m = P('mouth', 'sausage', 'head', [0, hs * hh * 0.15, hs * 0.45], sz(0.025, hs * 0.45), INK, [0, 0, 90], 0, 1);
    for (let k = -1; k <= 1; k++) P('stitch', 'sausage', m, [0, k * hs * 0.13, 0], sz(0.02, 0.12), INK, [0, 0, 90]);
    const hair = (r() * 6) | 0, top = hs * hh * 0.9;
    if (hair === 1) for (let k = -2; k <= 2; k++) P('hair', 'cone', 'head', [k * hs * 0.12, top, -0.05], [0.16, rr(0.4, 0.8), 0.16], INK, [0, 0, k * -16], [0, 0.2, 0], 1);
    if (hair === 2) { let h = 'head', y = top; for (let k = 0; k < 4; k++) { h = P('curl', 'ball', h, [k ? 0.08 : 0, k ? 0.2 : y, 0], [0.5 - k * 0.1, 0.34 - k * 0.05, 0.5 - k * 0.1], INK, [0, 0, k ? 18 : 0], 0, 1); } }
    if (hair === 3) for (const s of [1, -1]) P('hair', 'sausage', 'head', [s * hs * hw * 0.44, top * 0.9, -0.1], sz(0.1, rr(0.9, 1.6)), INK, [0, 0, s * 6], [0, -0.5, 0], 1);
    if (hair === 4) { const b = P('brim', 'ball', 'head', [0, top, 0], [0.9, 0.08, 0.9], '#141418', 0, 0, 1); P('hat', 'sausage', b, [0, 0.4, 0], sz(0.5, 0.9), '#141418'); P('band', 'ring', b, [0, 0.12, 0], [0.56, 0.3, 0.56], acc); }
    if (hair === 5) for (const s of [1, -1]) P('bow', 'cone', 'head', [0, top, 0], [0.4, 0.5, 0.2], acc, [0, 0, s * 90], [0, 0.25, 0], 1);
    for (const [s, n] of [[1, 'L'], [-1, 'R']]) {
      P('arm' + n, 'sausage', 'body', [s * tw * 0.5, torso / 2 - 0.05, 0], sz(limb, armL / 2), cloth, [0, 0, s * 12], [0, -armL / 4, 0], 1);
      P('forearm' + n, 'sausage', 'arm' + n, [0, -armL / 2 + 0.04, 0], sz(limb * 0.9, armL / 2), stripes ? acc : cloth, [0, 0, s * -6], [0, -armL / 4, 0], 1);
      P('hand' + n, 'ball', 'forearm' + n, [0, -armL / 2, 0], [0.2, 0.24, 0.14], skin, 0, [0, -0.06, 0], 1);
      for (let k = -1; k <= 1; k++) P('finger', 'sausage', 'hand' + n, [k * 0.06, -0.16, 0], sz(0.025, 0.28), skin, [0, 0, k * -14], [0, -0.1, 0], 1);
      P('leg' + n, 'sausage', 'body', [s * tw * 0.25, -torso / 2 - tw * 0.2, 0], sz(limb, legL / 2), stripes ? acc : cloth, 0, [0, -legL / 4, 0], 1);
      P('shin' + n, 'sausage', 'leg' + n, [0, -legL / 2 + 0.04, 0], sz(limb * 0.9, legL / 2), cloth, 0, [0, -legL / 4, 0], 1);
      P('shoe' + n, 'cone', 'shin' + n, [0, -legL / 2 + 0.06, 0], [0.2, 0.55, 0.2], '#141418', [90, 0, 0], [0, 0.18, 0], 1);
    }
    const ex = (r() * 5) | 0;
    if (ex === 1) for (const s of [1, -1]) P('bowtie', 'cone', 'body', [0, torso / 2 + 0.02, tw * 0.55], [0.22, 0.26, 0.12], acc, [0, 0, s * 90], [0, 0.13, 0]);
    if (ex === 2) { P('scarf', 'ring', 'body', [0, torso / 2 + tw * 0.25, 0], [tw * 1.3, tw * 1.2, tw * 1.3], acc); P('scarfEnd', 'sausage', 'body', [tw * 0.2, torso / 2, tw * 0.5], sz(0.09, 0.6), acc, [0, 0, 8], [0, -0.25, 0], 1); }
    if (ex === 3) for (const [s, n] of [[1, 'L'], [-1, 'R']]) P('wing' + n, 'cone', 'body', [s * tw * 0.2, torso * 0.2, -tw * 0.5], [0.9, 1.3, 0.1], INK, [0, 0, s * -65], [0, 0.6, 0], 1);
    if (ex === 4) { let t = 'body'; for (let k = 0; k < 3; k++) t = P('tail', 'sausage', t, k ? [0, -0.36, 0] : [0, -torso / 2, -tw * 0.5], sz(0.06 - k * 0.012, 0.42), cloth, [k ? -30 : -120, 0, 0], [0, -0.18, 0], 1); }
  });
}
function puppetChar(i) {
  const r = rng(i * 104729 + 7), pick = a => a[(r() * a.length) | 0], rr = (a, b) => a + r() * (b - a);
  const fur = pick(['#e8452c', '#f08a2e', '#f7d23e', '#9bd64a', '#4fa046', '#39b8a6', '#2f9fe0', '#2f6fd1', '#8a5cd6', '#f47fb0', '#b9773f', '#c9ced6']), acc = pick(['#f7d23e', '#e8452c', '#2f6fd1', '#ffffff', '#8a5cd6', '#39b8a6', '#f47fb0']), nc = pick(['#e8452c', '#f08a2e', '#f47fb0', '#8a5cd6', '#2b2b2b', '#f7d23e']), hc = pick(['#2b2b2b', '#f7d23e', '#e8452c', '#ffffff', '#8a5cd6', '#f08a2e', '#7a4a25']);
  const w = rr(0.95, 1.35), bw = rr(0.7, 0.95), bh = rr(0.9, 1.25), legs = r() < 0.7, legL = rr(0.7, 1.1), by = legs ? legL + bh / 2 : bh / 2;
  return mk(P1[i % 25] + ' ' + P2[(i / 25) | 0], 'Puppets', '🧦', fur, P => {
    P('body', 'sausage', null, [0, by, 0], sz(bw, bh), fur);
    P('collar', 'ring', 'body', [0, bh / 2 - 0.14, 0], [bw * 1.25, bw * 1.1, bw * 1.25], acc, 0, 0, 1);
    P('head', 'ball', 'body', [0, bh / 2, 0], [w, w * 0.62, w * 0.92], fur, 0, [0, w * 0.4, 0], 1);
    P('jaw', 'ball', 'head', [0, w * 0.2, -w * 0.34], [w * 0.96, w * 0.36, w * 0.88], fur, [rr(4, 22), 0, 0], [0, -w * 0.06, w * 0.34], 1);
    P('mouthInside', 'ball', 'jaw', [0, w * 0.02, w * 0.36], [w * 0.82, w * 0.1, w * 0.72], '#7a1f2a');
    P('tongue', 'ball', 'jaw', [0, w * 0.05, w * 0.46], [w * 0.4, w * 0.1, w * 0.42], '#f47f9a', 0, 0, 1);
    const er = rr(0.22, 0.34) * w, lids = r() < 0.5, cross = r() < 0.3 ? 1 : 0;
    for (const s of [1, -1]) { const e = P('eye', 'dot', 'head', [s * er * 0.56, w * 0.68, w * 0.24], [er, er, er], '#ffffff', 0, 0, 1); P('pupil', 'dot', e, [s * -er * 0.12 * cross, 0, er * 0.4], [er * 0.36, er * 0.36, er * 0.25], '#111111', 0, 0, 1); if (lids) P('lid', 'dot', e, [0, er * 0.2, -er * 0.02], [er * 1.08, er * 0.75, er * 1.08], fur, [-20, 0, 0], 0, 1); }
    const nose = (r() * 4) | 0, np = [0, w * 0.44, w * 0.46];
    if (nose === 0) P('nose', 'ball', 'head', np, [w * 0.3, w * 0.26, w * 0.3], nc, 0, 0, 1);
    if (nose === 1) P('nose', 'sausage', 'head', np, sz(w * 0.08, w * 0.7), nc, [90, 0, 0], [0, w * 0.25, 0], 1);
    if (nose === 2) P('nose', 'cone', 'head', np, [w * 0.3, w * 0.5, w * 0.3], nc, [90, 0, 0], [0, w * 0.2, 0], 1);
    if (nose === 3) P('nose', 'dot', 'head', np, [w * 0.16, w * 0.16, w * 0.16], nc, 0, 0, 1);
    const hair = (r() * 6) | 0, top = w * 0.7;
    if (hair === 0) for (let k = 0; k < 5; k++) P('tuft', 'ball', 'head', [(k - 2) * w * 0.14, top + (k % 2) * 0.08, -w * 0.12], [0.3, 0.3, 0.3], hc, 0, 0, 1);
    if (hair === 1) for (let k = -2; k <= 2; k++) P('spike', 'cone', 'head', [k * w * 0.13, top - 0.04, -w * 0.1], [0.18, rr(0.35, 0.7), 0.18], hc, [-10, 0, k * -18], [0, 0.2, 0], 1);
    if (hair === 2) for (let k = 0; k < 7; k++) { const a = (k / 6 - 0.5) * 3.6; P('strand', 'sausage', 'head', [Math.sin(a) * w * 0.44, top * 0.92, -Math.cos(a) * w * 0.34 - 0.02], sz(0.06, rr(0.5, 0.9)), hc, [0, 0, Math.sin(a) * 14], [0, -0.3, 0], 1); }
    if (hair === 3) for (let k = 0; k < 4; k++) P('mohawk', 'cone', 'head', [0, top - 0.03, w * 0.2 - k * w * 0.18], [0.14, 0.5, 0.3], hc, [-12 * k, 0, 0], [0, 0.2, 0], 1);
    if (hair === 5) for (const s of [1, -1]) P('pompom', 'ball', 'head', [s * w * 0.5, w * 0.55, -0.05], [0.42, 0.42, 0.42], hc, 0, 0, 1);
    if (r() < 0.5) for (const s of [1, -1]) P('brow', 'sausage', 'head', [s * er * 0.56, w * 0.68 + er * 0.62, w * 0.3], sz(0.05, er * 1.1), hc, [0, 0, 90 + s * rr(-20, 20)], 0, 1);
    if (r() < 0.35) for (const s of [1, -1]) P('ear', 'ball', 'head', [s * w * 0.5, w * 0.42, 0], [0.16, 0.32, 0.3], fur, 0, 0, 1);
    for (const [s, n] of [[1, 'L'], [-1, 'R']]) {
      P('arm' + n, 'sausage', 'body', [s * bw * 0.5, bh / 2 - 0.28, 0], sz(0.11, 0.62), fur, [0, 0, s * 28], [0, -0.28, 0], 1);
      P('forearm' + n, 'sausage', 'arm' + n, [0, -0.56, 0], sz(0.1, 0.6), fur, [0, 0, s * -10], [0, -0.27, 0], 1);
      P('hand' + n, 'ball', 'forearm' + n, [0, -0.56, 0], [0.26, 0.3, 0.16], fur, 0, [0, -0.08, 0], 1);
      P('thumb', 'sausage', 'hand' + n, [s * -0.1, -0.04, 0.02], sz(0.05, 0.18), fur, [0, 0, s * -50], [0, -0.06, 0], 1);
      if (legs) {
        P('leg' + n, 'sausage', 'body', [s * bw * 0.26, -bh / 2 + 0.12, 0], sz(0.1, legL / 2 + 0.1), acc, 0, [0, -legL / 4, 0], 1);
        P('shin' + n, 'sausage', 'leg' + n, [0, -legL / 2, 0], sz(0.09, legL / 2 + 0.06), acc, 0, [0, -legL / 4, 0], 1);
        P('shoe' + n, 'ball', 'shin' + n, [0, -legL / 2 + 0.06, 0], [0.3, 0.2, 0.5], nc, 0, [0, 0.02, 0.12], 1);
      }
    }
  });
}
const SPOOKY = Array.from({ length: 500 }, (_, i) => spookyChar(i)), PUPPETS = Array.from({ length: 500 }, (_, i) => puppetChar(i));

// ---------- 500 toy-brick models: 200 people, 100 animals, 100 vehicles, 50 buildings, 50 scenery pieces ----------
const BRICKC = [['Red', '#d01f1f'], ['Blue', '#1f5fd0'], ['Yellow', '#f5c518'], ['Green', '#1f9a3c'], ['Orange', '#f07f13'], ['White', '#f1f1ec'], ['Black', '#2a2c33'], ['Pink', '#f27fb2'], ['Teal', '#18a0a0'], ['Purple', '#7a3fb8']];
const SKINB = '#f5c518', INKB = '#15161a', GLASSB = '#9fd3ee', TIRE = '#22242a', GREYB = '#9aa3ad', BROWNB = '#7a4a25';
const JOBS = [['Builder', 'dome', '#f5c518'], ['Pilot', 'cap', '#1f3f8a'], ['Chef', 'tall', '#f1f1ec'], ['Pirate', 'brim', '#2a2c33'], ['Knight', 'dome', GREYB], ['Wizard', 'cone', '#7a3fb8'], ['Farmer', 'brim', '#d9b25a'], ['Doctor', 'none', ''], ['Racer', 'dome', '#d01f1f'], ['Explorer', 'brim', '#8a6a3a'],
  ['Dancer', 'hair', '#5a3a22'], ['Robot', 'antenna', GREYB], ['Astronaut', 'dome', '#f1f1ec'], ['Clown', 'pom', '#f07f13'], ['Queen', 'crown', '#f5c518'], ['Diver', 'cap', '#18a0a0'], ['Cowboy', 'brim', BROWNB], ['Ninja', 'wrap', '#2a2c33'], ['Painter', 'disc', '#2a2c33'], ['Skater', 'cap', '#1f9a3c']];
function brickPerson(job, hat, hatC, cn, col, n) {
  const legC = ['#1f3f8a', '#2a2c33', '#7a4a25', '#9aa3ad', '#1f9a3c'][n % 5], robot = job === 'Robot', skin = robot ? GREYB : SKINB;
  return mk(cn + ' ' + job, 'Bricks', '🧱', col, P => {
    P('hips', 'brick21', null, [0, 0.79, 0], [0.9, 0.3, 0.9], legC);
    P('torso', 'brick21', 'hips', [0, 0.07, 0], [0.95, 1.3, 0.95], col, 0, [0, 0.31, 0], 1);
    P('badge', 'dot', 'torso', [0, 0.38, 0.19], [0.2, 0.2, 0.05], n % 2 ? '#f1f1ec' : '#f5c518');
    for (const [s, m] of [[1, 'L'], [-1, 'R']]) {
      P('leg' + m, 'brick11', 'hips', [s * 0.19, -0.07, 0], [0.85, 1.45, 0.9], legC, 0, [0, -0.35, 0], 1);
      P('arm' + m, 'block', 'torso', [s * 0.47, 0.54, 0], [0.18, 0.56, 0.2], col, [0, 0, s * 10], [0, -0.22, 0], 1);
      P('hand' + m, 'tube', 'arm' + m, [0, -0.52, 0], [0.34, 0.18, 0.34], skin, 0, 0, 1);
    }
    P('head', 'tube', 'torso', [0, 0.66, 0], [1, 0.5, 1], skin, 0, [0, 0.25, 0], 1);
    for (const s of [1, -1]) P('eye', 'dot', 'head', [s * 0.1, 0.3, 0.24], [0.07, 0.07, 0.04], robot ? '#d01f1f' : INKB, 0, 0, 1);
    P('mouth', 'sausage', 'head', [0, 0.16, 0.245], sz(0.03, 0.2), INKB, [0, 0, 90], 0, 1);
    P('stud', 'tube', 'head', [0, 0.53, 0], [0.44, 0.08, 0.44], skin);
    if (hat === 'dome' || hat === 'cap' || hat === 'hair') P('hat', 'dome', 'head', [0, hat === 'hair' ? 0.36 : 0.44, hat === 'hair' ? -0.03 : 0], [0.62, 0.36, 0.62], hatC, 0, 0, 1);
    if (hat === 'cap') P('peak', 'slab', 'hat', [0, 0.02, 0.3], [0.4, 0.2, 0.3], hatC);
    if (hat === 'hair') P('bun', 'ball', 'hat', [0, 0.1, -0.3], [0.3, 0.3, 0.3], hatC, 0, 0, 1);
    if (hat === 'tall') P('hat', 'tube', 'head', [0, 0.78, 0], [1.02, 0.5, 1.02], hatC, 0, 0, 1);
    if (hat === 'brim') { P('hat', 'disc', 'head', [0, 0.52, 0], [0.95, 0.5, 0.95], hatC, 0, 0, 1); P('crown', 'dome', 'hat', [0, 0.02, 0], [0.52, 0.3, 0.52], hatC); }
    if (hat === 'cone') P('hat', 'cone', 'head', [0, 0.84, 0], [0.56, 0.7, 0.56], hatC, 0, 0, 1);
    if (hat === 'crown') { P('hat', 'ring', 'head', [0, 0.58, 0], [0.5, 0.9, 0.5], hatC, 0, 0, 1); for (let k = 0; k < 4; k++) P('point', 'cone', 'hat', [Math.cos(k * 1.57) * 0.18, 0.12, Math.sin(k * 1.57) * 0.18], [0.1, 0.2, 0.1], hatC); }
    if (hat === 'antenna') { P('hat', 'sausage', 'head', [0, 0.75, 0], sz(0.04, 0.4), hatC, 0, 0, 1); P('bulb', 'dot', 'hat', [0, 0.22, 0], [0.12, 0.12, 0.12], '#d01f1f'); }
    if (hat === 'pom') for (const s of [1, -1]) P('hat', 'ball', 'head', [s * 0.3, 0.42, 0], [0.3, 0.3, 0.3], hatC, 0, 0, 1);
    if (hat === 'wrap') P('hat', 'tube', 'head', [0, 0.43, 0], [1.06, 0.2, 1.06], hatC, 0, 0, 1);
    if (hat === 'disc') P('hat', 'disc', 'head', [0.04, 0.54, 0.02], [0.72, 0.7, 0.72], hatC, [0, 0, -10], 0, 1);
  });
}
const BEASTS = [['Dog', 0.4, 1, 0, 'flop', 'thin', ''], ['Cat', 0.32, 0.85, 0, 'point', 'thin', ''], ['Horse', 0.7, 1.1, 0.4, 'point', 'thin', 'mane'], ['Pig', 0.26, 0.9, 0, 'point', 'curl', ''], ['Cow', 0.5, 1.1, 0, 'flop', 'thin', 'horn'],
  ['Sheep', 0.36, 0.9, 0, 'flop', 'none', 'wool'], ['Elephant', 0.6, 1.2, 0, 'big', 'thin', 'trunk'], ['Giraffe', 0.9, 0.9, 1.1, 'point', 'thin', 'horn'], ['Bunny', 0.24, 0.7, 0, 'long', 'puff', ''], ['Dino', 0.5, 1.2, 0.3, 'none', 'big', 'spikes']];
function brickBeast([name, legH, len, neckH, ear, tail, extra], cn, col) {
  const L = 1.6 * len, dark = '#00000000';
  return mk(cn + ' Brick ' + name, 'Bricks', '🧱', col, P => {
    P('body', 'brick24', null, [0, legH + 0.2, 0], [0.75, 0.85, len], col);
    for (const s of [1, -1]) for (const z of [1, -1]) P('leg', 'brick11', 'body', [s * 0.17, -0.18, z * (L / 2 - 0.2)], [0.6, legH / 0.48, 0.6], col, 0, [0, -legH / 2, 0], 1);
    let at = 'body', hy = 0.3, hz = L / 2 - 0.05;
    if (neckH) { at = P('neck', 'brick11', 'body', [0, 0.18, L / 2 - 0.22], [0.7, neckH / 0.48, 0.7], col, [12, 0, 0], [0, neckH / 2, 0], 1); hy = neckH; hz = 0.1; }
    P('head', 'brick22', at, [0, hy, hz], [0.66, 0.72, 0.66], col, 0, [0, 0.14, 0.12], 1);
    P('snout', 'brick11', 'head', [0, 0.06, 0.42], [0.6, 0.45, 0.6], extra === 'wool' ? INKB : col, 0, 0, 1);
    for (const s of [1, -1]) {
      P('eye', 'dot', 'head', [s * 0.15, 0.24, 0.39], [0.09, 0.09, 0.05], INKB, 0, 0, 1);
      if (ear === 'flop') P('ear', 'block', 'head', [s * 0.3, 0.3, 0.05], [0.1, 0.3, 0.22], col, [0, 0, s * 14], [0, -0.12, 0], 1);
      if (ear === 'point') P('ear', 'cone', 'head', [s * 0.17, 0.42, 0.02], [0.16, 0.22, 0.16], col, 0, 0, 1);
      if (ear === 'long') P('ear', 'block', 'head', [s * 0.12, 0.34, 0.02], [0.13, 0.5, 0.1], col, [0, 0, s * -8], [0, 0.24, 0], 1);
      if (ear === 'big') P('ear', 'disc', 'head', [s * 0.36, 0.2, 0], [0.7, 0.5, 0.7], col, [0, 0, 90], 0, 1);
      if (extra === 'horn') P('horn', 'cone', 'head', [s * 0.12, 0.42, 0.06], [0.08, 0.2, 0.08], '#f1f1ec');
    }
    if (tail === 'thin') P('tail', 'block', 'body', [0, 0.15, -L / 2], [0.08, 0.45, 0.08], col, [-50, 0, 0], [0, 0.2, 0], 1);
    if (tail === 'puff') P('tail', 'ball', 'body', [0, 0.1, -L / 2 - 0.05], [0.26, 0.26, 0.26], '#f1f1ec', 0, 0, 1);
    if (tail === 'curl') P('tail', 'ring', 'body', [0, 0.15, -L / 2 - 0.08], [0.26, 0.26, 0.26], col, [0, 0, 90], 0, 1);
    if (tail === 'big') { const t = P('tail', 'brick12', 'body', [0, 0.05, -L / 2], [0.7, 0.6, 1], col, [20, 0, 0], [0, 0, -0.35], 1); P('tailTip', 'brick11', t, [0, 0, -0.7], [0.5, 0.45, 0.8], col, [15, 0, 0], [0, 0, -0.14], 1); }
    if (extra === 'mane') for (let k = 0; k < 3; k++) P('mane', 'brick11', 'neck', [0, 0.1 + k * 0.14, -0.2], [0.3, 0.3, 0.4], INKB);
    if (extra === 'wool') for (let k = 0; k < 3; k++) P('wool', 'ball', 'body', [0, 0.28, -0.4 + k * 0.4], [0.62, 0.36, 0.5], '#f1f1ec');
    if (extra === 'trunk') { let t = 'snout'; for (let k = 0; k < 3; k++) t = P('trunk', 'brick11', t, [0, k ? -0.2 : -0.1, k ? 0 : 0.14], [0.4 - k * 0.05, 0.45, 0.4 - k * 0.05], col, [k ? -12 : 0, 0, 0], [0, -0.1, 0], 1); }
    if (extra === 'spikes') for (let k = 0; k < 4; k++) P('spike', 'cone', 'body', [0, 0.36, 0.55 - k * 0.36], [0.2, 0.3, 0.2], '#f5c518');
    void dark;
  });
}
const RIDES = ['Car', 'Truck', 'Bus', 'Racer', 'Tractor', 'Train', 'Boat', 'Plane', 'Rocket', 'Digger'];
function brickRide(type, cn, col) {
  return mk(cn + ' Brick ' + type, 'Bricks', '🧱', col, P => {
    const wheel = (x, y, z, d) => { const w = P('wheel', 'tube', 'body', [x, y, z], [d * 4, 0.2, d * 4], TIRE, [0, 0, 90], 0, 1); P('hub', 'dot', w, [0, x > 0 ? 0.11 : -0.11, 0], [d * 0.9, 0.05, d * 0.9], GREYB); };
    const wheels = (zs, d = 0.24, y = -0.14) => { for (const s of [1, -1]) for (const z of zs) wheel(s * 0.52, y, z, d); };
    if (type === 'Rocket') {
      P('body', 'tube', null, [0, 1.3, 0], [1.4, 1.9, 1.4], '#f1f1ec'); P('nose', 'cone', 'body', [0, 1.3, 0], [0.7, 0.8, 0.7], col, 0, 0, 1); P('window', 'dot', 'body', [0, 0.3, 0.33], [0.3, 0.3, 0.1], GLASSB);
      for (let k = 0; k < 3; k++) P('fin', 'brick12', 'body', [Math.sin(k * 2.094) * 0.42, -0.75, Math.cos(k * 2.094) * 0.42], [0.3, 1, 0.6], col, [0, k * 120, 0], 0, 1);
      P('flame', 'cone', 'body', [0, -1.15, 0], [0.5, 0.6, 0.5], '#f07f13', [180, 0, 0], 0, 1); return;
    }
    const long = { Car: 1.2, Truck: 1.6, Bus: 1.7, Racer: 1.3, Tractor: 1, Train: 1.5, Boat: 1.4, Plane: 1.5, Digger: 1.2 }[type], L = 1.6 * long;
    P('body', 'brick24', null, [0, type === 'Boat' ? 0.24 : 0.46, 0], [1.2, type === 'Racer' ? 0.6 : 0.8, long], col);
    if (type === 'Car') { P('cabin', 'brick22', 'body', [0, 0.38, -0.1], [1.05, 0.8, 1.05], GLASSB, 0, 0, 1); wheels([0.6, -0.6]); }
    if (type === 'Truck') { P('cabin', 'brick22', 'body', [0, 0.44, L / 2 - 0.42], [1.1, 1, 0.95], GLASSB, 0, 0, 1); P('box', 'brick24', 'body', [0, 0.5, -0.38], [1.15, 1.3, 0.95], '#f1f1ec', 0, 0, 1); wheels([0.9, -0.2, -0.9], 0.26); }
    if (type === 'Bus') { P('cabin', 'brick24', 'body', [0, 0.44, 0], [1.15, 1, long * 0.98], GLASSB, 0, 0, 1); P('roof', 'brick24', 'cabin', [0, 0.36, 0], [1.2, 0.4, long], col); wheels([0.9, -0.9], 0.26); }
    if (type === 'Racer') { P('seat', 'brick11', 'body', [0, 0.3, -0.1], [0.9, 0.6, 0.9], INKB); P('wing', 'slab', 'body', [0, 0.45, -L / 2 + 0.1], [1.4, 0.2, 0.36], '#f1f1ec', 0, 0, 1); P('nose', 'brick12', 'body', [0, -0.04, L / 2 + 0.2], [0.7, 0.5, 0.8], col); wheels([0.7], 0.22); wheels([-0.7], 0.32, -0.08); }
    if (type === 'Tractor') { P('cabin', 'brick22', 'body', [0, 0.5, -0.3], [1, 1.2, 0.9], GLASSB, 0, 0, 1); P('funnel', 'tube', 'body', [0.2, 0.5, 0.5], [0.24, 0.6, 0.24], TIRE, 0, 0, 1); wheels([0.55], 0.2, -0.2); wheels([-0.45], 0.42, 0); }
    if (type === 'Train') { P('boiler', 'tube', 'body', [0, 0.5, 0.35], [1.5, 1.3, 1.5], col, [90, 0, 0], 0, 1); P('cabin', 'brick22', 'body', [0, 0.52, -0.72], [1.1, 1.3, 0.85], GLASSB, 0, 0, 1); P('funnel', 'tube', 'body', [0, 1, 0.7], [0.4, 0.5, 0.4], TIRE, 0, 0, 1); wheels([0.85, 0.2, -0.75], 0.24); }
    if (type === 'Boat') { P('deck', 'brick22', 'body', [0, 0.36, -0.3], [1, 0.8, 1], '#f1f1ec', 0, 0, 1); P('mast', 'tube', 'body', [0, 1.1, 0.4], [0.16, 1.8, 0.16], BROWNB, 0, 0, 1); P('sail', 'slab', 'mast', [0, 0.1, 0.06], [1, 3.4, 0.2], '#f1f1ec', 0, 0, 1); P('flag', 'cone', 'mast', [0, 0.95, -0.12], [0.16, 0.3, 0.16], col, [-90, 0, 0], 0, 1); }
    if (type === 'Plane') { P('wings', 'slab', 'body', [0, 0.1, 0.15], [3.4, 0.25, 0.9], col, 0, 0, 1); P('cabin', 'brick22', 'body', [0, 0.36, 0.4], [1, 0.7, 1], GLASSB, 0, 0, 1); P('tail', 'brick12', 'body', [0, 0.5, -L / 2 + 0.2], [0.3, 1.1, 0.5], col, 0, 0, 1); P('tailWing', 'slab', 'body', [0, 0.2, -L / 2 + 0.15], [1.5, 0.2, 0.45], col);
      const pr = P('prop', 'cone', 'body', [0, 0, L / 2 + 0.12], [0.3, 0.3, 0.3], GREYB, [90, 0, 0], 0, 1); P('blade', 'slab', pr, [0, 0, 0], [0.12, 0.2, 1.2], INKB, [0, 0, 0], 0, 1); wheels([0.45], 0.16, -0.3); }
    if (type === 'Digger') { P('cabin', 'brick22', 'body', [0, 0.46, -0.3], [1, 1.1, 0.9], GLASSB, 0, 0, 1); const a = P('arm', 'brick12', 'body', [0, 0.4, 0.4], [0.5, 0.5, 1.5], col, [-40, 0, 0], [0, 0, 0.5], 1); const f = P('forearm', 'brick12', a, [0, 0, 1.05], [0.42, 0.42, 1.2], col, [80, 0, 0], [0, 0, 0.4], 1); P('scoop', 'dome', f, [0, 0, 0.85], [0.6, 0.4, 0.5], GREYB, [140, 0, 0], 0, 1); wheels([0.6, 0, -0.6], 0.22); }
    if (type !== 'Boat' && type !== 'Plane') for (const s of [1, -1]) P('light', 'dot', 'body', [s * 0.3, 0.02, L / 2], [0.16, 0.16, 0.06], '#fff3b0');
  });
}
const HOMES = ['House', 'Tower', 'Shop', 'Castle Wall', 'Garage'], BITS = ['Tree', 'Flower', 'Lamp', 'Fence', 'Arch'];
function brickHome(type, cn, col) {
  const dk = '#' + [1, 3, 5].map(i => Math.round(parseInt(col.slice(i, i + 2), 16) * 0.78).toString(16).padStart(2, '0')).join('');
  return mk(cn + ' Brick ' + type, 'Bricks', '🧱', col, P => {
    const layer = (y, n, alt, sx = 1) => { for (let k = 0; k < 2; k++) P(n, 'brick24', n === 'body' ? null : 'body', [(k - 0.5) * 0.8 * sx + (alt ? 0 : 0), y, 0], [sx, 1, 1], alt ? dk : col, 0, 0, 1); };
    if (type === 'Tower') { P('body', 'brick22', null, [0, 0.24, 0], [1.4, 1, 1.4], col); for (let k = 1; k < 6; k++) P('row', 'brick22', 'body', [0, k * 0.48, 0], [1.4, 1, 1.4], k % 2 ? dk : col, [0, k * 45, 0], 0, 1); for (let k = 0; k < 4; k++) P('top', 'brick11', 'body', [Math.cos(k * 1.57 + 0.78) * 0.5, 2.88, Math.sin(k * 1.57 + 0.78) * 0.5], [1, 1, 1], col, 0, 0, 1); P('flag', 'cone', 'body', [0, 3.3, 0], [0.2, 0.4, 0.2], '#d01f1f', [0, 0, -90], 0, 1); P('door', 'block', 'body', [0, 0.2, 0.57], [0.4, 0.8, 0.06], BROWNB, 0, 0, 1); return; }
    const rows = type === 'Castle Wall' ? 4 : 3, wide = type === 'Castle Wall' ? 1.5 : 1;
    P('body', 'brick24', null, [-0.4 * wide, 0.24, 0], [wide, 1, 1], col); P('row', 'brick24', 'body', [0.8 * wide, 0, 0], [wide, 1, 1], dk, 0, 0, 1);
    for (let r = 1; r < rows; r++) for (let k = 0; k < 2; k++) P('row', 'brick24', 'body', [k * 0.8 * wide, r * 0.48, 0], [wide, 1, 1], (r + k) % 2 ? dk : col, 0, 0, 1);
    const top = rows * 0.48 - 0.24, cx = 0.4 * wide;
    if (type === 'House') { for (const s of [1, -1]) P('roof', 'block', 'body', [cx + s * 0.52, top + 0.42, 0], [1.3, 0.14, 1.9], '#d01f1f', [0, 0, s * -38], 0, 1); P('door', 'block', 'body', [cx, 0.2, 0.8], [0.44, 0.9, 0.06], BROWNB, 0, 0, 1); for (const s of [1, -1]) P('window', 'block', 'body', [cx + s * 0.5, 0.6, 0.8], [0.32, 0.32, 0.06], GLASSB); P('chimney', 'brick11', 'body', [cx + 0.5, top + 0.7, -0.4], [0.7, 1, 0.7], dk, 0, 0, 1); }
    if (type === 'Shop') { P('awning', 'block', 'body', [cx, top - 0.1, 1.05], [1.7, 0.1, 0.6], '#f1f1ec', [18, 0, 0], 0, 1); for (let k = 0; k < 3; k++) P('stripe', 'block', 'awning', [(k - 1) * 0.56, 0.02, 0], [0.26, 0.1, 0.6], '#d01f1f'); P('sign', 'block', 'body', [cx, top + 0.45, 0.6], [1.2, 0.4, 0.1], '#f5c518', 0, 0, 1); P('door', 'block', 'body', [cx - 0.4, 0.2, 0.8], [0.44, 0.9, 0.06], BROWNB, 0, 0, 1); P('window', 'block', 'body', [cx + 0.35, 0.4, 0.8], [0.7, 0.6, 0.06], GLASSB); P('roof', 'slab', 'body', [cx, top + 0.3, 0], [1.7, 0.12, 1.7], dk); }
    if (type === 'Castle Wall') { for (let k = 0; k < 4; k++) P('top', 'brick12', 'body', [cx - 0.9 + k * 0.6, top + 0.48, 0], [0.9, 1, 1], k % 2 ? dk : col, 0, 0, 1); P('gate', 'block', 'body', [cx, 0.35, 0.8], [0.7, 1.2, 0.06], INKB, 0, 0, 1); }
    if (type === 'Garage') { P('door', 'block', 'body', [cx, 0.3, 0.8], [1.2, 1.05, 0.06], GREYB, 0, 0, 1); for (let k = 0; k < 3; k++) P('line', 'block', 'door', [0, -0.3 + k * 0.3, 0.03], [1.2, 0.04, 0.03], INKB); P('roof', 'slab', 'body', [cx, top + 0.3, 0], [1.8, 0.12, 1.8], INKB, 0, 0, 1); }
    void layer;
  });
}
function brickBit(type, cn, col) {
  return mk(cn + ' Brick ' + type, 'Bricks', '🧱', col, P => {
    if (type === 'Tree') { P('body', 'brick11', null, [0, 0.24, 0], [1, 1, 1], BROWNB); P('trunk', 'brick11', 'body', [0, 0.48, 0], [1, 1, 1], BROWNB); P('trunk', 'brick11', 'body', [0, 0.96, 0], [1, 1, 1], BROWNB); P('leaves', 'brick22', 'body', [0, 1.44, 0], [1.5, 1, 1.5], col, 0, 0, 1); P('leaves', 'brick22', 'body', [0, 1.92, 0], [1.1, 1, 1.1], col, [0, 45, 0], 0, 1); P('leaves', 'brick11', 'body', [0, 2.4, 0], [1.2, 1, 1.2], col, 0, 0, 1); }
    if (type === 'Flower') { P('body', 'tube', null, [0, 0.4, 0], [0.2, 0.8, 0.2], '#1f9a3c'); P('bloom', 'brick11', 'body', [0, 0.55, 0], [1, 0.7, 1], col, 0, 0, 1); P('middle', 'dot', 'bloom', [0, 0.3, 0], [0.2, 0.14, 0.2], '#f5c518'); for (const s of [1, -1]) P('leaf', 'slab', 'body', [s * 0.18, -0.1, 0], [0.3, 0.1, 0.16], '#1f9a3c', [0, 0, s * 25], 0, 1); }
    if (type === 'Lamp') { P('body', 'brick11', null, [0, 0.12, 0], [1.2, 0.5, 1.2], INKB); P('post', 'tube', 'body', [0, 1.1, 0], [0.24, 2, 0.24], INKB); P('light', 'brick11', 'body', [0, 2.2, 0], [0.9, 0.9, 0.9], '#fff3b0', 0, 0, 1); P('cap', 'brick11', 'light', [0, 0.36, 0], [1.1, 0.4, 1.1], col, 0, 0, 1); }
    if (type === 'Fence') { for (let k = 0; k < 3; k++) P(k ? 'post' : 'body', 'brick11', k ? 'body' : null, [k ? (k === 1 ? 1 : -1) : 0, k ? 0 : 0.34, 0], [0.6, 1.4, 0.6], col, 0, 0, 1); for (const y of [-0.1, 0.2]) P('rail', 'block', 'body', [0, y, 0], [2.2, 0.12, 0.1], col, 0, 0, 1); }
    if (type === 'Arch') { P('body', 'brick11', null, [-0.8, 0.24, 0], [1, 1, 1], col); for (let k = 1; k < 4; k++) P('left', 'brick11', 'body', [0, k * 0.48, 0], [1, 1, 1], col, 0, 0, 1); for (let k = 0; k < 4; k++) P('right', 'brick11', 'body', [1.6, k * 0.48, 0], [1, 1, 1], col, 0, 0, 1); P('top', 'brick14', 'body', [0.8, 1.92, 0], [1, 1, 1.25], col, [0, 90, 0], 0, 1); }
  });
}
const BRICKS = [
  ...JOBS.flatMap(([job, hat, hc], j) => BRICKC.map(([cn, col], c) => brickPerson(job, hat, hc || col, cn, col, j * 10 + c))),
  ...BEASTS.flatMap(b => BRICKC.map(([cn, col]) => brickBeast(b, cn, col))),
  ...RIDES.flatMap(t => BRICKC.map(([cn, col]) => brickRide(t, cn, col))),
  ...HOMES.flatMap(t => BRICKC.map(([cn, col]) => brickHome(t, cn, col))),
  ...BITS.flatMap(t => BRICKC.map(([cn, col]) => brickBit(t, cn, col))),
];

// ---------- storage ----------
const idb = {
  open: () => new Promise(res => { try { const r = indexedDB.open('claystudio', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => { idb.db = r.result; res(); }; r.onerror = () => res(); } catch (e) { res(); } }),
  get: k => new Promise(res => { if (!idb.db) return res(null); try { const r = idb.db.transaction('kv').objectStore('kv').get(k); r.onsuccess = () => res(r.result ?? null); r.onerror = () => res(null); } catch (e) { res(null); } }),
  set(k, v) { if (!idb.db) return; try { idb.db.transaction('kv', 'readwrite').objectStore('kv').put(v, k); } catch (e) { } },
};
const flag = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };

// ---------- meshes ----------
const shapeMesh = {}; for (const k in SHAPES) shapeMesh[k] = new Mesh(gl, SHAPES[k].pos, SHAPES[k].idx, SHAPES[k].nor);
const geoMesh = new WeakMap();
const reg = new FinalizationRegistry(h => { gl.deleteBuffer(h.pb); gl.deleteBuffer(h.nb); gl.deleteBuffer(h.ib); gl.deleteVertexArray(h.vao); });
function meshOf(p) {
  if (!p.geo) return shapeMesh[p.shape];
  let m = geoMesh.get(p.geo.pos);
  if (!m) { m = new Mesh(gl, p.geo.pos, p.geo.idx); geoMesh.set(p.geo.pos, m); reg.register(p.geo.pos, { pb: m.pb, nb: m.nb, ib: m.ib, vao: m.vao }); }
  return m;
}
const geoOf = p => p.shape === 'none' ? null : p.geo ? { pos: p.geo.pos, idx: p.geo.idx, nor: meshOf(p).nor } : SHAPES[p.shape];
const ground = gridGeo(GN, GS); const groundMesh = new Mesh(gl, ground.pos, ground.idx);
function syncGround() { const h = S.map.h; for (let i = 0; i < h.length; i++) ground.pos[i * 3 + 1] = h[i]; groundMesh.update(); dirty = true; }
function groundH(x, z) {
  const fx = clamp((x / GS + 0.5) * GN, 0, GN - 0.001), fz = clamp((z / GS + 0.5) * GN, 0, GN - 0.001), ix = fx | 0, iz = fz | 0, tx = fx - ix, tz = fz - iz, h = S.map.h, w = GN + 1;
  return (h[iz * w + ix] * (1 - tx) + h[iz * w + ix + 1] * tx) * (1 - tz) + (h[(iz + 1) * w + ix] * (1 - tx) + h[(iz + 1) * w + ix + 1] * tx) * tz;
}

// ---------- actors ----------
function makeActor(def) {
  const src = STOCK_GLB[def.name] || def.parts;
  return { id: nextUid++, name: def.name, emoji: def.emoji || '🟠', prop: false,
    parts: src.map(p => ({ uid: nextUid++, name: p.name, shape: p.shape, parent: p.parent, pos: [...p.pos], quat: [...p.quat], scale: [...(p.scale || [1, 1, 1])], size: [...p.size], off: [...p.off], color: p.color, geo: p.geo, j: p.j || 0 })) };
}
const cloneActor = a => ({ ...a, parts: a.parts.map(p => ({ ...p, pos: [...p.pos], quat: [...p.quat], scale: [...p.scale], size: [...p.size], off: [...p.off] })) });
function place(a, x, z, s = 1, rot = 0) {
  const r = a.parts[0]; r.pos = [r.pos[0] * s + x, groundH(x, z) + r.pos[1] * s, r.pos[2] * s + z];
  r.scale = r.scale.map(v => v * s); r.quat = Q.mul(Q.axis([0, 1, 0], rot * Math.PI / 180), r.quat);
}
function worlds(a, pose) {
  const out = [];
  for (const p of a.parts) {
    const t = pose && pose[p.uid], q = t ? [t[3], t[4], t[5], t[6]] : p.quat;
    const L = t ? M.trs([t[0], t[1], t[2]], q, [t[7], t[8], t[9]]) : M.trs(p.pos, q, p.scale), par = p.parent >= 0 ? out[p.parent] : null;
    out.push({ W: par ? M.mul(par.W, L) : L, q: par ? Q.mul(par.q, q) : q });
  }
  return out;
}
const meshM = (p, W) => M.mul(W, M.trs(p.off, [0, 0, 0, 1], p.size));
function removePart(a, i) {
  const kill = new Set([i]), map = []; let k = 0;
  a.parts.forEach((p, j) => { if (kill.has(p.parent)) kill.add(j); map[j] = kill.has(j) ? -1 : k++; });
  a.parts = a.parts.filter((p, j) => !kill.has(j)); a.parts.forEach(p => { if (p.parent >= 0) p.parent = map[p.parent]; });
}
const isUnder = (a, j, i) => { while (j >= 0) { if (j === i) return true; j = a.parts[j].parent; } return false; };
const visible = () => ui.mode === 'make' && ui.sel ? [ui.sel.a] : S.actors;

// ---------- maps ----------
function loadMap(m) {
  const h = new Float32Array((GN + 1) * (GN + 1));
  if (m.h) h.set(m.h); else for (let z = 0, i = 0; z <= GN; z++) for (let x = 0; x <= GN; x++, i++) h[i] = hillHeight((x / GN - 0.5) * GS, (z / GN - 0.5) * GS, m.amp, m.seed);
  S.map = { id: m.id, name: m.name, emoji: m.emoji, skyTop: m.skyTop, skyBot: m.skyBot, ground: m.ground, time: m.time, weather: m.weather, tint: m.tint || '#ffffff', h };
  S.actors = S.actors.filter(a => !a.prop);
  if (m.saved) for (const a of m.saved) { const c = cloneActor(a); c.id = nextUid++; c.parts.forEach(p => p.uid = nextUid++); S.actors.push(c); }
  else for (const pr of m.props || []) {
    const def = DATA.models.find(d => d.name === pr.m); if (!def) continue;
    const a = makeActor(def); a.prop = true; place(a, pr.x, pr.z, pr.s, pr.r); S.actors.push(a);
  }
  ui.sel = null; syncGround();
}
function env() {
  const t = S.map.time, d = Math.sin(t * Math.PI), k = clamp(d / 0.3, 0, 1), tint = hex(S.map.tint);
  const day = [1, 0.62 + 0.35 * d, 0.35 + 0.55 * d].map(v => v * (0.6 + 0.5 * d)), moon = [0.3, 0.38, 0.62];
  const az = S.map.sunDir || 0, lx = Math.cos(t * Math.PI) * 0.8, fg = S.map.fog == null ? 0.46 : S.map.fog, f0 = 30 - fg * 26;
  return { fogD: [f0, f0 + 16], light: [lx * Math.cos(az) + 0.5 * Math.sin(az), 0.3 + d * 0.9, 0.5 * Math.cos(az) - lx * Math.sin(az)], lcol: day.map((v, i) => (moon[i] + (v - moon[i]) * k) * tint[i]),
    amb: [0.3, 0.32, 0.4].map((v, i) => v * (0.55 + 0.6 * k) * (0.6 + 0.4 * tint[i])), skyTop: hex(S.map.skyTop), skyBot: hex(S.map.skyBot) };
}

const WX = { snow: [70, 1.6, [0.16, 0.16, 0.16], [1, 1, 1]], rain: [90, 9, [0.05, 0.4, 0.05], [0.55, 0.75, 1]], leaves: [50, 1.2, [0.32, 0.04, 0.2], [0.9, 0.5, 0.15]], bubbles: [40, -1.2, [0.22, 0.22, 0.22], [0.75, 0.9, 1]], fireflies: [40, 0, [0.09, 0.09, 0.09], [1, 0.95, 0.4]] };
// ---------- drawing ----------
const hexC = {}; const col = c => hexC[c] || (hexC[c] = hex(c));
const eye = () => V.add(cam.target, V.mul([Math.sin(cam.th) * Math.cos(cam.ph), Math.sin(cam.ph), Math.cos(cam.th) * Math.cos(cam.ph)], cam.dist));
const hash = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
let seedNow = 0, weatherT = 0;
function draw(clean) {
  const items = [{ mesh: groundMesh, M: M.id(), color: col(S.map.ground), id: 0, lump: 0.6 }], ghosts = [];
  const gp = !clean && ui.mode === 'animate' && ui.ghost && !ui.playing && S.frames[S.cur] ? S.frames[S.cur].pose : null;
  for (const a of visible()) {
    const ws = worlds(a);
    a.parts.forEach((p, i) => {
      if (p.shape === 'none') return;
      const sel = !clean && ui.sel && ui.sel.a === a && (ui.mode === 'set' || ui.mode === 'share' || ui.mode === 'build' ? true : ui.mode === 'make' ? ui.sel.i === i : isUnder(a, i, ui.sel.i));
      items.push({ mesh: meshOf(p), M: meshM(p, ws[i].W), size: p.size, color: col(p.color), id: p.uid * 1.37 % 40, glow: sel ? 1 : 0 });
    });
    if (gp && a.parts.some(p => { const t = gp[p.uid]; return t && (Math.abs(t[0] - p.pos[0]) + Math.abs(t[1] - p.pos[1]) + Math.abs(t[2] - p.pos[2]) + Math.abs(t[3] - p.quat[0]) + Math.abs(t[4] - p.quat[1]) + Math.abs(t[5] - p.quat[2]) + Math.abs(t[7] - p.scale[0]) + Math.abs(t[8] - p.scale[1]) > 1e-4); })) {
      const gw = worlds(a, gp);
      a.parts.forEach((p, i) => { if (p.shape !== 'none') ghosts.push({ mesh: meshOf(p), M: meshM(p, gw[i].W), size: p.size, color: [1, 1, 1], id: 0 }); });
    }
  }
  const w = S.map.weather, t = weatherT;
  const wx = WX[w];
  if (wx) for (let i = 0; i < wx[0]; i++) {
    const sp = wx[1], h1 = hash(i), drift = w === 'leaves' || w === 'fireflies' || w === 'bubbles' ? Math.sin(t * 1.3 + i) * 0.6 : 0;
    const y = sp > 0 ? 10 - ((t * sp + h1 * 10) % 10) : sp < 0 ? (t * -sp + h1 * 10) % 10 : 0.8 + h1 * 4 + Math.sin(t * 2 + i) * 0.3;
    items.push({ mesh: shapeMesh.dot, M: M.trs([(hash(i + 99) - 0.5) * 26 + cam.target[0] + drift, y, (hash(i + 7) - 0.5) * 26 + cam.target[2]], w === 'leaves' ? Q.axis([1, 0, 1], t * 3 + i) : [0, 0, 0, 1], wx[2]), color: wx[3], id: i, lump: 0, noShadow: true, glow: w === 'fireflies' ? 2 : 0 });
  }
  if (w === 'clouds') for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++)
    items.push({ mesh: shapeMesh.ball, M: M.trs([((hash(i) * 40 + t * 0.4) % 40) - 20 + j * 1.3, 7.5 + hash(i + 5) * 2 + (j === 1 ? 0.4 : 0), (hash(i + 11) - 0.5) * 30], [0, 0, 0, 1], [2.2, 1.2, 1.6]), color: [0.95, 0.96, 1], id: i + j });
  R.render(items, ghosts, { eye: eye(), target: cam.target, fov: cam.fov }, env(), seedNow);
  drawBubble(ui.playing ? S.frames[playS.last] : ui.mode === 'animate' || clean ? S.frames[S.cur] : null);
}
function resize() {
  const r = canvas.getBoundingClientRect(), dpr = ui.fast ? 1 : Math.min(window.devicePixelRatio || 1, 2), w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; dirty = true; }
}
const tcv = el('canvas'); tcv.width = tcv.height = 96; const tctx = tcv.getContext('2d');
function thumb() { draw(true); const s = Math.min(canvas.width, canvas.height); tctx.drawImage(canvas, (canvas.width - s) / 2, (canvas.height - s) / 2, s, s, 0, 0, 96, 96); dirty = true; return tcv.toDataURL('image/jpeg', 0.6); }

// ---------- 3D pictures for the pickers: each model is drawn with the clay renderer, a few at a time ----------
const THUMB = { px: 128, cache: new WeakMap(), q: [], busy: false, cv: null, io: null };
const thumbEnv = { light: [-0.5, 0.9, 0.62], lcol: [1.08, 1.0, 0.9], amb: [0.5, 0.52, 0.6], skyTop: hex('#c9d3df'), skyBot: hex('#f4f1ec'), fogD: [500, 600] };
function shotItems(a) {
  const ws = worlds(a), items = []; let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  a.parts.forEach((p, i) => {
    if (p.shape === 'none') return; const Mx = meshM(p, ws[i].W), m = meshOf(p);
    items.push({ mesh: m, M: Mx, size: p.size, color: col(p.color), id: p.uid * 1.37 % 40 });
    const c = M.pt(Mx, [0, 0, 0]), r = (m.r || 1) * Math.max(...p.size) * Math.max(...a.parts[0].scale);
    for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], c[k] - r); hi[k] = Math.max(hi[k], c[k] + r); }
  });
  return { items, lo, hi };
}
function drawThumb(def) {
  const a = makeActor(def), { items, lo, hi } = shotItems(a);
  const t = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2], r = Math.max(0.3, V.len(V.sub(hi, lo)) / 2) * 0.6;
  const th = 0.55, ph = 0.28, d = r / Math.sin(0.4) * 1.08, eyeP = V.add(t, V.mul([Math.sin(th) * Math.cos(ph), Math.sin(ph), Math.cos(th) * Math.cos(ph)], d));
  R.render(items, [], { eye: eyeP, target: t, fov: 0.8 }, thumbEnv, 0);
}
function runThumbs() {
  if (THUMB.busy || !THUMB.q.length) return; THUMB.busy = true;
  setTimeout(() => {
    const W = canvas.width, H = canvas.height, px = THUMB.px;
    if (!THUMB.cv) { THUMB.cv = el('canvas'); THUMB.cv.width = THUMB.cv.height = px; THUMB.cx = THUMB.cv.getContext('2d'); }
    canvas.width = canvas.height = px;
    for (let n = 0; n < 10 && THUMB.q.length; n++) {
      const [def, b] = THUMB.q.shift(); if (!b.isConnected) continue;
      let url = THUMB.cache.get(def);
      if (!url) { try { drawThumb(def); THUMB.cx.drawImage(canvas, 0, 0); url = THUMB.cv.toDataURL('image/jpeg', 0.86); THUMB.cache.set(def, url); } catch (e) { continue; } }
      showThumb(b, url);
    }
    canvas.width = W; canvas.height = H; draw(); THUMB.busy = false; if (THUMB.q.length) runThumbs();
  }, 24);
}
function showThumb(b, url) { const s = b.querySelector('span'); if (!s) return; const im = new Image(); im.alt = ''; im.className = 'thumb3d'; im.src = url; s.replaceChildren(im); b.classList.add('has3d'); }
function wantThumb(b, def) {
  if (!def || !def.parts || !def.parts.length || ui.fast) return;
  const url = THUMB.cache.get(def); if (url) return showThumb(b, url);
  if (!THUMB.io) THUMB.io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { THUMB.io.unobserve(e.target); THUMB.q.push([e.target._def, e.target]); } runThumbs(); }, { rootMargin: '120px' });
  b._def = def; THUMB.io.observe(b);
}
// ---------- pictures of whole scenes (used to make the 3D art; also handy for testing) ----------
const findDef = n => DATA.models.find(d => d.name === n) || SPOOKY.find(d => d.name === n) || PUPPETS.find(d => d.name === n) || BRICKS.find(d => d.name === n);
function sceneShot(spec) {
  const keep = { map: S.map, actors: S.actors, sel: ui.sel, cam: camState(), W: canvas.width, H: canvas.height };
  const m = typeof spec.map === 'number' ? DATA.maps[spec.map] : (DATA.maps.find(x => x.id === spec.map) || DATA.maps[0]);
  ui.sel = null; S.actors = []; loadMap(m); if (spec.noProps) S.actors = [];
  for (const s of spec.actors || []) { const def = findDef(s.name); if (!def) continue; const a = makeActor(def); place(a, s.x || 0, s.z || 0, s.s || 1, s.r || 0); S.actors.push(a); }
  Object.assign(cam, { th: 0.5, ph: 0.32, dist: 15, target: [0, 1.2, 0] }, spec.cam || {});
  canvas.width = spec.w || 640; canvas.height = spec.h || 400; draw(true);
  const url = canvas.toDataURL('image/jpeg', spec.q || 0.88);
  S.map = keep.map; S.actors = keep.actors; ui.sel = keep.sel; Object.assign(cam, keep.cam); syncGround();
  canvas.width = keep.W; canvas.height = keep.H; draw(); dirty = true;
  return url;
}
window.__clayStudio = { sceneShot, maps: () => DATA.maps.map(m => ({ id: m.id, name: m.name })), models: () => DATA.models.map(m => m.name), spooky: () => SPOOKY.map(m => m.name), puppets: () => PUPPETS.map(m => m.name), bricks: () => BRICKS.map(m => m.name), thumbOf: def => THUMB.cache.get(def),
  demos: () => DEMOS.length, demoShot: async (i, w, h) => { await loadDemo(DEMOS[i]); ui.sel = null; const W = canvas.width, H = canvas.height; canvas.width = w || 640; canvas.height = h || 400; draw(true); const u = canvas.toDataURL('image/jpeg', 0.86); canvas.width = W; canvas.height = H; draw(); return u; } };

// ---------- undo, autosave ----------
const snapshot = () => ({ actors: S.actors.map(cloneActor), map: { ...S.map }, frames: S.frames.slice(), cur: S.cur, speed: S.speed, music: S.music, voice: S.voice, uid: nextUid });
function restore(s) {
  const keep = ui.sel && { id: ui.sel.a.id, i: ui.sel.i };
  Object.assign(S, { actors: s.actors.map(cloneActor), map: { ...s.map }, frames: s.frames.slice(), cur: s.cur, speed: s.speed, music: s.music, voice: s.voice });
  nextUid = Math.max(nextUid, s.uid); ui.sel = null;
  if (keep) { const a = S.actors.find(x => x.id === keep.id); if (a && a.parts[keep.i]) ui.sel = { a, i: keep.i }; }
  syncGround(); refresh(); $('#start').hidden = true;
}
let hist = [], hi = -1, saveT = 0;
function commit() {
  hist.length = hi + 1; hist.push(snapshot()); if (hist.length > 60) hist.shift(); hi = hist.length - 1;
  clearTimeout(saveT); savedMark(false); saveT = setTimeout(() => { idb.set('project', hist[hi]); savedMark(true); }, 400); refresh();
}
function undo() { if (hi > 0) { restore(hist[--hi]); idb.set('project', hist[hi]); snd.sfx('pop'); } }
function redo() { if (hi < hist.length - 1) { restore(hist[++hi]); idb.set('project', hist[hi]); snd.sfx('pop'); } }

// ---------- picking ----------
function pickPart(a, i, ray, W) {
  const p = a.parts[i]; if (p.shape === 'none') return null;
  const Mm = meshM(p, W), inv = M.inv(Mm), o = M.pt(inv, ray.o), d = M.dir(inv, ray.d), m = meshOf(p);
  const b = V.dot(o, d), c = V.dot(o, o) - m.r * m.r * 1.2; if (b * b - V.dot(d, d) * c < 0) return null;
  const g = geoOf(p), h = rayMesh(o, d, g.pos, g.idx);
  return h && { t: h.t, a, i, lp: h.p, ln: h.n, Mm, wp: V.add(ray.o, V.mul(ray.d, h.t)) };
}
function pick(nx, ny) {
  const ray = R.ray(nx, ny); let part = null;
  for (const a of visible()) { const ws = worlds(a); for (let i = 0; i < a.parts.length; i++) { const h = pickPart(a, i, ray, ws[i].W); if (h && (!part || h.t < part.t)) part = h; } }
  let g = rayMesh(ray.o, ray.d, ground.pos, ground.idx); if (g) g = { t: g.t, wp: g.p };
  if (part && g && g.t < part.t) part = null;
  return { part, ground: g, ray };
}
function select(a, i) {
  if (ui.mode === 'set' || ui.mode === 'share' || ui.mode === 'build') i = 0;
  else if (ui.mode === 'animate') while (i > 0 && a.parts[i].parent > 0 && !a.parts[i].j) i = a.parts[i].parent;
  const fresh = !ui.sel || ui.sel.a !== a; ui.sel = { a, i };
  if (ui.mode === 'make' && fresh) frameActor(a);
  refresh();
}
function frameActor(a) {
  let lo = [1e9, 1e9, 1e9], hi2 = [-1e9, -1e9, -1e9]; const ws = worlds(a);
  a.parts.forEach((p, i) => { if (p.shape === 'none') return; const c = M.pt(meshM(p, ws[i].W), [0, 0, 0]), r = meshOf(p).r * Math.max(...p.size) * Math.max(...a.parts[0].scale); for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], c[k] - r); hi2[k] = Math.max(hi2[k], c[k] + r); } });
  cam.target = [(lo[0] + hi2[0]) / 2, (lo[1] + hi2[1]) / 2, (lo[2] + hi2[2]) / 2]; cam.dist = clamp(V.len(V.sub(hi2, lo)) * 1.5, 3.5, 40); dirty = true;
}

// ---------- sculpting ----------
const neigh = new WeakMap();
function neighbors(idx, n) {
  let nb = neigh.get(idx);
  if (!nb) { const s = Array.from({ length: n }, () => new Set()); for (let i = 0; i < idx.length; i += 3) { const a = idx[i], b = idx[i + 1], c = idx[i + 2]; s[a].add(b).add(c); s[b].add(a).add(c); s[c].add(a).add(b); } nb = s.map(x => [...x]); neigh.set(idx, nb); }
  return nb;
}
function sculpt(p, c, n, r) {
  const pos = p.geo.pos, nor = meshOf(p).nor, r2 = r * r, s = r * 0.18 * ui.strength, T = ui.tool, nb = T === 'smooth' ? neighbors(p.geo.idx, pos.length / 3) : null, src = T === 'smooth' ? pos.slice() : pos;
  for (let i = 0; i < pos.length; i += 3) {
    const dx = src[i] - c[0], dy = src[i + 1] - c[1], dz = src[i + 2] - c[2], d2 = dx * dx + dy * dy + dz * dz; if (d2 > r2) continue;
    const w = (1 - d2 / r2) ** 2;
    if (T === 'push' || T === 'pull') { const k = (T === 'pull' ? s : -s) * w; pos[i] += n[0] * k; pos[i + 1] += n[1] * k; pos[i + 2] += n[2] * k; }
    else if (T === 'puff') { const k = s * w; pos[i] += nor[i] * k; pos[i + 1] += nor[i + 1] * k; pos[i + 2] += nor[i + 2] * k; }
    else if (T === 'pinch') { pos[i] -= dx * 0.2 * w; pos[i + 1] -= dy * 0.2 * w; pos[i + 2] -= dz * 0.2 * w; }
    else if (T === 'flat') { const k = (dx * n[0] + dy * n[1] + dz * n[2]) * 0.5 * w; pos[i] -= n[0] * k; pos[i + 1] -= n[1] * k; pos[i + 2] -= n[2] * k; }
    else { const l = nb[i / 3]; let ax = 0, ay = 0, az = 0; for (const j of l) { ax += src[j * 3]; ay += src[j * 3 + 1]; az += src[j * 3 + 2]; } const k = 0.6 * w / l.length; pos[i] += (ax - src[i] * l.length) * k; pos[i + 1] += (ay - src[i + 1] * l.length) * k; pos[i + 2] += (az - src[i + 2] * l.length) * k; }
  }
}
function sculptHit(h) {
  const p = h.a.parts[h.i], sc = (V.len(M.dir(h.Mm, [1, 0, 0])) + V.len(M.dir(h.Mm, [0, 1, 0])) + V.len(M.dir(h.Mm, [0, 0, 1]))) / 3, r = ui.brush / sc;
  sculpt(p, h.lp, h.ln, r); if (ui.mirror) sculpt(p, [-h.lp[0], h.lp[1], h.lp[2]], [-h.ln[0], h.ln[1], h.ln[2]], r);
  meshOf(p).update(); dirty = true;
}
function groundBrush(wp) {
  const h = S.map.h, w = GN + 1, r = 1.5 + ui.brush * 5, T = ui.tool, src = T === 'level' ? h.slice() : h;
  for (let z = 1; z < GN; z++) for (let x = 1; x < GN; x++) {
    const px = (x / GN - 0.5) * GS - wp[0], pz = (z / GN - 0.5) * GS - wp[2], d2 = px * px + pz * pz; if (d2 > r * r) continue;
    const k = (1 - d2 / (r * r)) ** 2, i = z * w + x;
    if (T === 'hill') h[i] += 0.14 * k; else if (T === 'hole') h[i] -= 0.14 * k; else h[i] += ((src[i - 1] + src[i + 1] + src[i - w] + src[i + w]) / 4 - src[i]) * 0.7 * k;
  }
  syncGround();
}

// ---------- touch ----------
const pts = new Map(); let drag = null, pinch = null;
const norm = e => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }; };
const rayPlane = (ray, pt, n) => { const dn = V.dot(ray.d, n); if (Math.abs(dn) < 1e-5) return null; const t = V.dot(V.sub(pt, ray.o), n) / dn; return t > 0 ? V.add(ray.o, V.mul(ray.d, t)) : null; };
canvas.addEventListener('pointerdown', e => {
  if (ui.playing) return;
  snd.ready(); canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pts.size === 2) { endDrag(); const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; return; }
  if (pts.size > 2) return;
  if (e.button === 1 || e.button === 2) { const n0 = norm(e), ph = pick(n0.x, n0.y).part; drag = { kind: 'pan', lx: e.clientX, ly: e.clientY, sx: e.clientX, sy: e.clientY, hit: ph && !ph.a.locked ? ph : null }; return; }
  const n = norm(e), hit = pick(n.x, n.y), T = ui.tool; let h = hit.part; if (h && h.a.locked) h = null;
  if (T === 'eyedrop' && h) { ui.color = h.a.parts[h.i].color; ui.tool = 'paint'; drag = { kind: 'none' }; refresh(); toast('Got it! Now tap what you want to paint.'); return; }
  if (SCULPT.has(T) && h && ui.mode === 'make') {
    select(h.a, h.i); const p = h.a.parts[h.i], base = geoOf(p); p.geo = { pos: new Float32Array(base.pos), idx: base.idx };
    drag = { kind: 'sculpt', a: h.a, i: h.i, changed: true }; sculptHit(h); return;
  }
  if (GROUND.has(T) && hit.ground && ui.mode === 'set') { S.map.h = new Float32Array(S.map.h); drag = { kind: 'ground', changed: true }; groundBrush(hit.ground.wp); return; }
  if (T === 'paint' && (h || hit.ground)) { if (h) h.a.parts[h.i].color = ui.color; else S.map.ground = ui.color; snd.sfx('pop'); drag = { kind: 'none' }; commit(); return; }
  if (h) {
    select(h.a, h.i); const a = ui.sel.a, i = ui.sel.i, p = a.parts[i], ws = worlds(a);
    drag = { kind: 'obj', a, i, p, sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY, pos0: [...p.pos], quat0: [...p.quat], scale0: [...p.scale], grab: h.wp,
      pivot: M.pt(ws[i].W, [0, 0, 0]), par: p.parent >= 0 ? ws[p.parent] : null, g0: groundH(p.pos[0], p.pos[2]) };
  } else drag = { kind: 'orbit', sx: e.clientX, sy: e.clientY, th: cam.th, ph: cam.ph };
});
canvas.addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && pts.size >= 2) {
    const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    cam.dist = clamp(cam.dist * pinch.d / Math.max(d, 1), 2.5, 45);
    const f = V.norm(V.sub(cam.target, eye())), right = V.norm(V.cross(f, [0, 1, 0])), up = V.cross(right, f), k = cam.dist * 0.0016;
    cam.target = V.add(cam.target, V.add(V.mul(right, -(mx - pinch.mx) * k), V.mul(up, (my - pinch.my) * k)));
    cam.target[1] = clamp(cam.target[1], -2, 14); pinch = { d, mx, my }; dirty = true; return;
  }
  if (!drag) return; const n = norm(e), d = drag;
  if (d.kind === 'pan') { if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 5) d.moved = true; const f = V.norm(V.sub(cam.target, eye())), right = V.norm(V.cross(f, [0, 1, 0])), up2 = V.cross(right, f), k = cam.dist * 0.0016;
    cam.target = V.add(cam.target, V.add(V.mul(right, -(e.clientX - d.lx) * k), V.mul(up2, (e.clientY - d.ly) * k))); cam.target[1] = clamp(cam.target[1], -2, 14); d.lx = e.clientX; d.ly = e.clientY; dirty = true; return; }
  if (d.kind === 'orbit') { if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 6) d.moved = true; cam.th = d.th - (e.clientX - d.sx) * 0.008; cam.ph = clamp(d.ph + (e.clientY - d.sy) * 0.006, 0.04, 1.45); dirty = true; return; }
  if (d.kind === 'sculpt') { const ws = worlds(d.a), h = pickPart(d.a, d.i, R.ray(n.x, n.y), ws[d.i].W); if (h) sculptHit(h); return; }
  if (d.kind === 'ground') { const g = rayMesh(...Object.values(R.ray(n.x, n.y)), ground.pos, ground.idx); if (g) groundBrush(g.p); return; }
  if (d.kind !== 'obj') return;
  if (!d.changed && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 5) return;
  d.changed = true; dirty = true;
  const p = d.p, T = e.shiftKey ? 'lift' : SCULPT.has(ui.tool) || GROUND.has(ui.tool) || ui.tool === 'paint' || ui.tool === 'eyedrop' ? 'move' : ui.tool, ray = R.ray(n.x, n.y), fwd = V.norm(V.sub(cam.target, eye()));
  const pq = d.par ? d.par.q : [0, 0, 0, 1], spin = (axis, ang, from) => Q.norm(Q.mul(Q.mul(Q.mul(Q.inv(pq), Q.axis(axis, ang)), pq), from));
  const swing = () => {
    const c = R.project(d.pivot), r = canvas.getBoundingClientRect(), cx = r.left + c[0] * r.width, cy = r.top + c[1] * r.height;
    let da = Math.atan2(e.clientY - cy, e.clientX - cx) - Math.atan2(d.ly - cy, d.lx - cx); if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
    p.quat = spin(fwd, da, p.quat);
  };
  const dy = e.clientY - d.sy, f = Math.exp(-dy * 0.006);
  if (T === 'move') {
    if (d.i === 0) { const q = rayPlane(ray, d.grab, [0, 1, 0]); if (q) { let x = d.pos0[0] + q[0] - d.grab[0], z = d.pos0[2] + q[2] - d.grab[2]; if (ui.mode === 'build' && ui.grid) { const gs = ui.gridStep / 2; x = Math.round(x / gs) * gs; z = Math.round(z / gs) * gs; } if (Math.hypot(x, z) < 30) p.pos = [x, d.pos0[1] + groundH(x, z) - d.g0, z]; } }
    else if (ui.mode === 'make') { const q = rayPlane(ray, d.grab, fwd); if (q) p.pos = V.add(d.pos0, M.dir(M.inv(d.par.W), V.sub(q, d.grab))); }
    else swing();
  } else if (T === 'tilt') swing();
  else if (T === 'turn') p.quat = spin([0, 1, 0], (e.clientX - d.sx) * 0.012, d.quat0);
  else if (T === 'squish' || T === 'size') {
    const k = 1 / Math.sqrt(f); p.scale = T === 'size' ? d.scale0.map(v => clamp(v * f, 0.1, 12)) : [d.scale0[0] * k, d.scale0[1] * f, d.scale0[2] * k];
    if (d.i === 0) p.pos = [d.pos0[0], d.g0 + (d.pos0[1] - d.g0) * f, d.pos0[2]];
  } else if (T === 'lift') p.pos = [d.pos0[0], clamp(d.pos0[1] - dy * 0.012, -3, 14), d.pos0[2]];
  d.lx = e.clientX; d.ly = e.clientY;
});
function endDrag() {
  const d = drag; drag = null; if (!d) return;
  if (d.kind === 'orbit' && !d.moved && ui.sel) { ui.sel = null; refresh(); }
  if (d.kind === 'pan' && !d.moved && d.hit) contextMenu(d.hit.a, d.lx, d.ly);
  if (d.changed) { commit(); if (d.kind === 'obj') emit('moved'); }
}
const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (!pts.size) endDrag(); };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
canvas.addEventListener('wheel', e => { e.preventDefault(); cam.dist = clamp(cam.dist * Math.exp(e.deltaY * 0.001), 2.5, 45); dirty = true; }, { passive: false });

// ---------- adding and editing things ----------
function addActor(a, noPlace) {
  if (!noPlace) place(a, cam.target[0] + (Math.random() - 0.5) * 1.5, cam.target[2] + (Math.random() - 0.5) * 1.5);
  S.actors.push(a); ui.sel = null; select(a, 0); snd.sfx('pop'); commit(); emit('added');
}
function addPiece(shape, size, extra = {}) {
  const base = { uid: nextUid++, name: shape, shape, parent: -1, pos: [0, 0.5, 0], quat: [0, 0, 0, 1], scale: [1, 1, 1], size: [...size], off: [0, 0, 0], color: ui.color, ...extra };
  if (ui.mode === 'make' && ui.sel) {
    const a = ui.sel.a, par = a.parts[ui.sel.i], reach = par.geo && par.shape === 'mesh' ? meshOf(par).r : par.shape === 'sausage' ? 0.25 : 0.5;
    base.parent = ui.sel.i; base.pos = extra.pos || [par.off[0] + reach * par.size[0] * 0.8, par.off[1] + 0.2, par.off[2]];
    a.parts.push(base); ui.sel = { a, i: a.parts.length - 1 }; snd.sfx('pop'); commit(); return base;
  }
  addActor({ id: nextUid++, name: 'My clay', emoji: '🟠', prop: false, parts: [base] }); return base;
}
function addFace(kind) {
  if (!(ui.mode === 'make' && ui.sel)) return toast('Tap a piece first.');
  const host = ui.sel, par = host.a.parts[host.i], z = (par.shape === 'mesh' ? meshOf(par).r * 0.8 : par.shape === 'sausage' ? 0.25 : 0.5) * par.size[2] + par.off[2], y = par.off[1];
  const put = (shape, size, color, pos, quat) => { ui.sel = host; return addPiece(shape, size, { color, pos, quat: quat || [0, 0, 0, 1], name: kind }); };
  if (kind === 'eyes') for (const s of [1, -1]) { put('dot', [0.18, 0.18, 0.18], '#ffffff', [s * 0.14, y + 0.1, z]); const e = ui.sel; ui.sel = e; addPiece('dot', [0.09, 0.09, 0.09], '#222222', { pos: [0, 0, 0.065], name: 'pupil' }); }
  else if (kind === 'mouth') put('sausage', [0.14, 0.26, 0.14], '#8a2a2a', [0, y - 0.1, z], Q.euler(0, 0, 90));
  else put('dot', [0.14, 0.14, 0.14], '#f08a2e', [0, y, z + 0.03]);
  ui.sel = host; refresh();
}
function copySel() {
  if (!ui.sel) return toast('Tap something first.');
  const a = cloneActor(ui.sel.a); a.id = nextUid++; a.parts.forEach(p => p.uid = nextUid++); a.parts[0].pos[0] += 1.2; addActor(a, true);
}
function deleteSel() {
  if (!ui.sel) return toast('Tap something first.');
  const { a, i } = ui.sel; if (ui.mode === 'make' && i > 0) { removePart(a, i); ui.sel = { a, i: 0 }; } else { S.actors = S.actors.filter(x => x !== a); ui.sel = null; }
  snd.sfx('splat'); commit();
}
function keep() {
  if (!ui.sel) return toast('Tap a model first.');
  const a = cloneActor(ui.sel.a), r = a.parts[0]; r.pos = [0, r.pos[1] - groundH(r.pos[0], r.pos[2]), 0]; a.prop = false; a.name = 'Mine ' + (box.length + 1); a.emoji = ui.sel.a.emoji;
  box.push(a); idb.set('box', box); snd.sfx('ding'); toast('Saved in your Clay Box!');
}

// ---------- build mode and arrow keys ----------
function addKit(def) {
  const a = makeActor(def); a.prop = true; let x = cam.target[0], z = cam.target[2];
  if (ui.grid) { x = Math.round(x); z = Math.round(z); } else { x += (Math.random() - 0.5); z += (Math.random() - 0.5); }
  place(a, x, z); addActor(a, true);
}
function nudge(dx, dz, dy = 0) { // dx: right, dz: away from the camera, as seen on screen
  if (!ui.sel) return toast('Tap a thing first.');
  const { a, i } = ui.sel, p = a.parts[i], f = V.sub(cam.target, eye()), ax = Math.abs(f[0]) > Math.abs(f[2]) ? [Math.sign(f[0]), 0, 0] : [0, 0, Math.sign(f[2])], rt = [-ax[2], 0, ax[0]];
  const w = [rt[0] * dx + ax[0] * dz, dy, rt[2] * dx + ax[2] * dz];
  if (i === 0) { const g0 = groundH(p.pos[0], p.pos[2]), x = clamp(p.pos[0] + w[0], -30, 30), z = clamp(p.pos[2] + w[2], -30, 30); p.pos = [x, clamp(p.pos[1] + w[1] + groundH(x, z) - g0, -3, 14), z]; }
  else p.pos = V.add(p.pos, M.dir(M.inv(worlds(a)[p.parent].W), w));
  dirty = true; clearTimeout(nudge.t); nudge.t = setTimeout(() => { commit(); emit('moved'); }, 450);
}
function turn90() { if (!ui.sel) return toast('Tap a thing first.'); const r = ui.sel.a.parts[0]; r.quat = Q.norm(Q.mul(Q.axis([0, 1, 0], Math.PI / 2), r.quat)); snd.sfx('pop'); commit(); }
const stepSize = e => (ui.mode === 'build' && ui.grid ? ui.gridStep : 0.25) * (e && e.shiftKey ? 4 : 1) * (e && e.altKey ? 0.2 : 1);
window.addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA/.test(e.target.tagName) || ui.playing || modalOpen() || e.ctrlKey || e.metaKey) return;
  const s = stepSize(e), k = { ArrowLeft: [-s, 0, 0], ArrowRight: [s, 0, 0], ArrowUp: [0, s, 0], ArrowDown: [0, -s, 0], PageUp: [0, 0, 0.25], PageDown: [0, 0, -0.25] }[e.key];
  if (k) { e.preventDefault(); nudge(...k); }
  else if ((e.key === 'Delete' || e.key === 'Backspace') && ui.sel) { e.preventDefault(); deleteSel(); }
  else if (e.key === 'r' || e.key === 'R' || e.key === 'Enter') { e.preventDefault(); snap(); }
  else if (e.key === 't' || e.key === 'T') turn90();
});
function setTerrain(shape, color) {
  const old = S.actors.map(a => groundH(a.parts[0].pos[0], a.parts[0].pos[2])), h = new Float32Array((GN + 1) * (GN + 1));
  for (let z = 0, i = 0; z <= GN; z++) for (let x = 0; x <= GN; x++, i++) { const px = (x / GN - 0.5) * GS, pz = (z / GN - 0.5) * GS; h[i] = shape(px, pz, Math.hypot(px, pz)); }
  S.map.h = h; S.map.ground = color; S.actors.forEach((a, i) => { const r = a.parts[0]; r.pos = [r.pos[0], r.pos[1] + groundH(r.pos[0], r.pos[2]) - old[i], r.pos[2]]; });
  syncGround(); snd.sfx('whoosh'); commit();
}
function kitSheet(kind, title) {
  const list = KIT[kind], cats = kind === 'prop' ? [...new Set(list.map(m => m.cat))] : [];
  openSheet(title + ' (' + list.length + ')', cats.map(c => [c, c === ui.propCat, () => { ui.propCat = c; kitSheet(kind, title); }]), g =>
    list.filter(m => kind !== 'prop' || m.cat === ui.propCat).forEach(m => item(g, m.emoji, m.name, () => { closeSheet(); addKit(m); }, m.swatch ? { def: m, bg: `linear-gradient(${m.swatch} 0 12px, var(--tray) 12px)` } : { def: m })));
}
function terrainSheet() { openSheet('Terrains (100)', [], g => T_SHAPES.forEach(([sn, e, fn]) => T_COLORS.forEach(([cn, c]) => item(g, e, cn + ' ' + sn, () => { closeSheet(); setTerrain(fn, c); }, { bg: `linear-gradient(var(--tray) 0 55%, ${c} 55%)` })))); }
function sky100Sheet() { openSheet('Skies (100)', [], g => SKY100.forEach(([n, a, b]) => item(g, '', n, () => { S.map.skyTop = a; S.map.skyBot = b; closeSheet(); commit(); }, { bg: `linear-gradient(${a},${b})`, sw: 1 }))); }

// ---------- adjust mode: sliders for the model or any one part ----------
const ADJ = [['↔ Side', 'pos', 0], ['↕ Up', 'pos', 1], ['⤢ Front', 'pos', 2], ['🔄 Spin', 'rot', 1], ['🙂 Nod', 'rot', 0], ['🤸 Lean', 'rot', 2], ['🎈 Size', 'scl', -1], ['↔ Wide', 'scl', 0], ['↕ Tall', 'scl', 1], ['⤢ Deep', 'scl', 2]];
function adjustSliders(T) {
  if (!ui.sel) { T.append(el('div', 'fr empty', 'Tap a model. Then slide to adjust it.')); return; }
  const p = ui.sel.a.parts[ui.sel.i];
  ADJ.forEach(([label, kind, ax], n) => {
    const w = el('label', 'slide', label), r = el('input'); r.type = 'range'; r.id = 'adj' + n; w.htmlFor = r.id; r.min = -1; r.max = 1; r.step = 0.005; r.value = 0; r.dataset.n = label; let base = null;
    r.oninput = () => {
      base = base || { pos: [...p.pos], quat: [...p.quat], scale: [...p.scale] }; const v = +r.value, axis = [0, 0, 0]; if (ax >= 0) axis[ax] = 1;
      if (kind === 'pos') p.pos = V.add(base.pos, V.mul(axis, v * 2));
      else if (kind === 'rot') p.quat = Q.norm(Q.mul(base.quat, Q.axis(axis, v * Math.PI)));
      else { const f = Math.exp(v * 1.2); p.scale = base.scale.map((s, k) => clamp(ax < 0 || ax === k ? s * f : s, 0.05, 20)); }
      dirty = true;
    };
    r.onchange = () => { if (base) { base = null; commit(); emit('moved'); } };
    w.append(r); T.append(w);
  });
  T.append(el('div', 'sep'));
}
function resetPose() {
  if (!ui.sel) return toast('Tap a model first.');
  const a = ui.sel.a, def = [...DATA.models, ...KIT.prop, ...SPOOKY, ...PUPPETS, ...BRICKS].find(m => m.name === a.name); if (!def || def.parts.length !== a.parts.length) return toast('This one has no starting pose to go back to.');
  a.parts.forEach((p, i) => { if (i) { p.pos = [...def.parts[i].pos]; p.quat = [...def.parts[i].quat]; p.scale = [1, 1, 1]; } }); snd.sfx('pop'); commit();
}

// ---------- frames ----------
function capturePose() { const o = {}; for (const a of S.actors) for (const p of a.parts) { const t = new Float32Array(10); t.set(p.pos, 0); t.set(p.quat, 3); t.set(p.scale, 7); o[p.uid] = t; } return o; }
function applyPose(pose) { for (const a of S.actors) for (const p of a.parts) { const t = pose[p.uid]; if (t) { p.pos = [t[0], t[1], t[2]]; p.quat = [t[3], t[4], t[5], t[6]]; p.scale = [t[7], t[8], t[9]]; } } dirty = true; }
const camState = () => ({ th: cam.th, ph: cam.ph, dist: cam.dist, target: [...cam.target] });
function snap() {
  const f = { pose: capturePose(), cam: camState(), thumb: thumb(), sfx: null };
  S.frames.splice(S.cur + 1, 0, f); S.cur++; snd.sfx('click'); const fl = $('#flash'); fl.classList.remove('on'); void fl.offsetWidth; fl.classList.add('on');
  commit(); emit('snap');
}
function gotoFrame(i) { S.cur = i; const f = S.frames[i]; applyPose(f.pose); Object.assign(cam, f.cam, { target: [...f.cam.target] }); refresh(); }
function magic(n = 4) {
  if (S.frames.length < 2) return toast('Take 2 pictures first.');
  const i = S.cur >= S.frames.length - 1 ? S.frames.length - 2 : Math.max(0, S.cur), A = S.frames[i], B = S.frames[i + 1], mid = [];
  for (let k = 1; k <= n; k++) {
    const t = sm(k / (n + 1)), pose = {};
    for (const u in A.pose) { const a = A.pose[u], b = B.pose[u]; if (!b) { pose[u] = a; continue; } const o = new Float32Array(10); o.set(V.lerp(a, b, t), 0); o.set(Q.slerp([a[3], a[4], a[5], a[6]], [b[3], b[4], b[5], b[6]], t), 3); for (let j = 7; j < 10; j++) o[j] = a[j] + (b[j] - a[j]) * t; pose[u] = o; }
    let dth = B.cam.th - A.cam.th; dth -= Math.round(dth / (2 * Math.PI)) * 2 * Math.PI;
    const c = { th: A.cam.th + dth * t, ph: A.cam.ph + (B.cam.ph - A.cam.ph) * t, dist: A.cam.dist + (B.cam.dist - A.cam.dist) * t, target: V.lerp(A.cam.target, B.cam.target, t) };
    applyPose(pose); Object.assign(cam, c, { target: [...c.target] }); mid.push({ pose, cam: c, thumb: thumb(), sfx: null });
  }
  S.frames.splice(i + 1, 0, ...mid); gotoFrame(i + n + 1); snd.sfx('tada'); commit(); emit('magic');
}
let playS = null;
function play(o = {}) {
  if (!S.frames.length) { toast('Tap the red button to take a picture first.'); o.onEnd && o.onEnd(); return; }
  playS = { t0: performance.now() - (o.from || 0) / S.speed * 1000, last: -1, said: null, loop: o.loop !== false && (ui.loop || !!o.forceLoop), passes: o.passes || 1, record: !!o.record, onEnd: o.onEnd, pose: capturePose(), cam: camState() };
  ui.playing = true; document.body.classList.add('playing'); document.body.classList.toggle('watch', !o.record); document.body.classList.toggle('recording', !!o.record);
  snd.music(S.music); snd.playVoice(S.voice); setTimeout(resize, 0);
}
function stopPlay() {
  if (!ui.playing) return; $('#pause').hidden = true; const p = playS; ui.playing = false; playS = null; seedNow = 0; snd.music('none'); snd.stopVoice();
  if (!p.record) { document.body.classList.remove('playing', 'watch'); setTimeout(resize, 0); }
  applyPose(p.pose); Object.assign(cam, p.cam); refresh(); p.onEnd && p.onEnd();
}
function tickPlay(now) {
  if (playS.paused) return;
  const n = S.frames.length; let i = Math.max(0, Math.floor((now - playS.t0) / 1000 * S.speed));
  if (!playS.record) { $('#prog i').style.width = ((i % n) / n * 100) + '%'; $('#prog b').textContent = fmtT((i % n) / S.speed) + ' / ' + fmtT(n / S.speed); }
  if (!playS.loop && i >= n * playS.passes) return stopPlay();
  i %= n; if (i === playS.last) return; playS.last = i; seedNow = i + 1;
  const f = S.frames[i]; applyPose(f.pose); Object.assign(cam, f.cam, { target: [...f.cam.target] }); if (f.sfx) snd.sfx(f.sfx);
  if (f.text !== playS.said) { playS.said = f.text; if (f.text && !playS.record) say(f.text); }
}

// ---------- share ----------
function saveBlob(blob, name) { try { const a = el('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); } catch (e) { } }
function showResult(title, node, blob, name) {
  openSheet(title, [], g => { const w = el('div', 'wide'); const b = el('button', 'big', '💾 Save it'); b.onclick = () => { saveBlob(blob, name); toast('Saved! Look in your downloads.'); }; w.append(node, b); g.append(w); });
}
let rec2 = null;
async function saveVideo() {
  if (!S.frames.length) return toast('Make a movie first. Go to Animate.');
  if (!window.MediaRecorder || !canvas.captureStream) return toast('This browser cannot save video. Try Chrome.');
  snd.ready(); { const k = Math.min(1, (ui.xSize || 720) / Math.max(canvas.width, canvas.height)), c2 = el('canvas'); c2.width = Math.round(canvas.width * k / 2) * 2; c2.height = Math.round(canvas.height * k / 2) * 2; rec2 = { c: c2, cx: c2.getContext('2d') }; }
  const stream = rec2.c.captureStream(30); try { snd.rec && snd.rec.stream.getAudioTracks().forEach(t => stream.addTrack(t)); } catch (e) { }
  const mime = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m));
  let rec; try { rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 5e6 } : undefined); } catch (e) { return toast('This browser cannot save video. Try Chrome.'); }
  const chunks = []; rec.ondataavailable = e => e.data.size && chunks.push(e.data); const done = new Promise(r => rec.onstop = r);
  document.body.classList.add('playing', 'recording'); await sleep(80); resize(); draw(true); await sleep(50);
  rec.start(); await new Promise(r => play({ loop: false, record: true, passes: Math.max(1, Math.ceil(2 * S.speed / S.frames.length)), onEnd: r }));
  draw(true); await sleep(300); rec.stop(); await done; document.body.classList.remove('playing', 'recording'); rec2 = null; await sleep(0); resize(); dirty = true;
  const type = (rec.mimeType || 'video/webm').split(';')[0], blob = new Blob(chunks, { type }), v = el('video'); v.src = URL.createObjectURL(blob); v.controls = true; v.loop = true; v.playsInline = true; v.autoplay = true; v.muted = true;
  window.clay.lastVideo = blob; showResult('Your movie!', v, blob, 'clay-movie.' + (type.includes('mp4') ? 'mp4' : 'webm'));
}
function savePicture() { draw(true); canvas.toBlob(b => { const i = el('img'); i.src = URL.createObjectURL(b); i.alt = 'Your picture'; showResult('Your picture!', i, b, 'clay-picture.png'); dirty = true; }, 'image/png'); }
function saveGLB(scene) {
  if (!scene && !ui.sel) return toast('Tap a model first.');
  const bytes = scene ? exportGLB(S.actors, geoOf, { ground: { pos: ground.pos, idx: ground.idx, nor: groundMesh.nor, color: S.map.ground }, frames: S.frames, fps: S.speed }) : exportGLB([ui.sel.a], geoOf);
  window.clay.lastGLB = bytes; saveBlob(new Blob([bytes], { type: 'model/gltf-binary' }), scene ? 'clay-scene.glb' : 'clay-model.glb'); toast('Saved for Blender!');
}
function addGLB(buf, name) {
  let list; try { list = importGLB(buf); } catch (e) { return toast('That file did not open. Use a .glb file.'); }
  if (!list.length) return toast('That file has no shapes in it.');
  let parts = list[0].parts;
  if (list.length > 1) { parts = [{ name: 'root', parent: -1, pos: [0, 0, 0], quat: [0, 0, 0, 1], scale: [1, 1, 1], size: [1, 1, 1], off: [0, 0, 0], shape: 'none', color: '#ffffff' }]; for (const a of list) { const base = parts.length; a.parts.forEach(p => parts.push({ ...p, parent: p.parent < 0 ? 0 : p.parent + base })); } }
  const a = makeActor({ name: name || 'Blender model', emoji: '🧊', parts }), ws = worlds(a); let lo = [1e9, 1e9, 1e9], hi2 = [-1e9, -1e9, -1e9];
  a.parts.forEach((p, i) => { if (!p.geo) return; const m = meshM(p, ws[i].W); for (let k = 0; k < p.geo.pos.length; k += 3 * Math.max(1, (p.geo.pos.length / 3 / 500) | 0)) { const q = M.pt(m, [p.geo.pos[k], p.geo.pos[k + 1], p.geo.pos[k + 2]]); for (let j = 0; j < 3; j++) { lo[j] = Math.min(lo[j], q[j]); hi2[j] = Math.max(hi2[j], q[j]); } } });
  const s = 2 / Math.max(hi2[1] - lo[1], 0.001), r = a.parts[0];
  r.pos = [(r.pos[0] - (lo[0] + hi2[0]) / 2) * s, (r.pos[1] - lo[1]) * s, (r.pos[2] - (lo[2] + hi2[2]) / 2) * s]; r.scale = r.scale.map(v => v * s);
  addActor(a); toast('Here it is!');
}
const b64 = { enc(u8) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }, dec(s) { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; } };
function saveMovie() {
  const json = JSON.stringify({ clayStudio: 1, ...snapshot() }, (k, v) => v instanceof Float32Array ? { $f: b64.enc(new Uint8Array(v.buffer, v.byteOffset, v.byteLength)) } : v instanceof Uint32Array ? { $u: b64.enc(new Uint8Array(v.buffer, v.byteOffset, v.byteLength)) } : v);
  window.clay.lastMovie = json; saveBlob(new Blob([json], { type: 'application/json' }), 'my-movie.clay'); toast('Movie file saved!');
}
function openMovie(text) {
  let s; try { s = JSON.parse(text, (k, v) => v && v.$f ? new Float32Array(b64.dec(v.$f).buffer) : v && v.$u ? new Uint32Array(b64.dec(v.$u).buffer) : v); } catch (e) { }
  if (!s || !s.clayStudio || !s.map) return toast('That is not a Clay Studio movie file.');
  restore(s); commit(); toast('Movie opened!');
}
function newMovie() { S.actors = []; S.frames = []; S.cur = -1; S.voice = null; S.music = 'none'; loadMap(DATA.maps[0]); Object.assign(cam, { th: 0.45, ph: 0.3, dist: 12, target: [0, 1.2, 0] }); commit(); toast('A fresh new movie!'); }
let voiceRec = null;
async function recordVoice() {
  if (!S.frames.length) return toast('Make your movie first. Then add your voice.');
  let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return toast('The microphone is not available here.'); }
  const r = voiceRec = new MediaRecorder(st), ch = []; r.ondataavailable = e => ch.push(e.data);
  r.onstop = () => { st.getTracks().forEach(t => t.stop()); const fr = new FileReader(); fr.onload = () => { S.voice = fr.result; commit(); toast('Got your voice!'); }; fr.readAsDataURL(new Blob(ch, { type: r.mimeType })); };
  closeSheet(); S.voice = null; r.start(); toast('Talk now! Tap Stop when you are done.'); play({ loop: true, forceLoop: true, onEnd: () => r.state !== 'inactive' && r.stop() });
}

// ---------- UI ----------
let toastT = 0;
function toast(t) { const e = $('#toast'); e.textContent = t; e.className = 'on ' + (/^Oops|cannot|not available|did not|is not |no pictures|first\.$/i.test(t) ? 'bad' : /Saved|ready|added|Got|Copied|is open|opened|unlocked/i.test(t) ? 'ok' : ''); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2600); }
function say(t) { try { if (ui.quiet) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.rate = 0.95; speechSynthesis.speak(u); } catch (e) { } }
function openSheet(title, cats, fill) {
  $('#sheetTitle').textContent = title; const c = $('#cats'), g = $('#grid'); c.innerHTML = ''; g.innerHTML = '';
  cats.forEach(([name, on, fn]) => { const b = el('button', on ? 'on' : '', name); b.onclick = fn; c.append(b); });
  fill(g); const q = $('#search'), nIt = g.querySelectorAll('.it').length; q.value = ''; q.hidden = nIt < 13; q.placeholder = 'Search ' + nIt + ' things'; $('#sheet').hidden = false; paintRanges();
}
const closeSheet = () => { $('#sheet').hidden = true; $('#grid').innerHTML = ''; if (ui.preview) { ui.preview = null; dirty = true; } };
function item(g, emoji, label, fn, o = {}) {
  const b = el('button', 'it' + (o.on ? ' on' : '') + (o.sw ? ' sw' : '') + (o.cls ? ' ' + o.cls : '') + (/^(Delete|No words|Remove)/.test(label || '') ? ' red' : ''), (emoji ? `<span>${emoji}</span>` : '') + (label ? `<em>${label}</em>` : ''));
  if (o.bg) b.style.background = o.bg; if (o.aria) b.setAttribute('aria-label', o.aria); b.onclick = fn; g.append(b); if (o.def) wantThumb(b, o.def); return b;
}
const catN = c => { const n = { Recent: ui.recent.length, Mine: box.length, Build: PIECES.length, Spooky: 500, Puppets: 500, Bricks: 500 }[c] ?? DATA.models.filter(m => m.cat === c).length; return n ? ' ' + n : ''; };
function addSheet() {
  const cats = ['🎲 Surprise', 'Recent', 'Mine', 'Build', ...new Set(DATA.models.map(m => m.cat)), 'Spooky', 'Puppets', 'Bricks'];
  if (ui.addCat === '🎲 Surprise') { ui.addCat = 'Recent'; const pool = [...SPOOKY, ...PUPPETS, ...BRICKS.slice(0, 300), ...DATA.models.filter(m => /People|Animals|Monsters/.test(m.cat))]; return pickModel(pool[(Math.random() * pool.length) | 0]); }
  openSheet('Add a model', cats.map(c => [c + catN(c), c === ui.addCat, () => { ui.addCat = c; addSheet(); }]), g => {
    if (ui.addCat === 'Mine') { if (!box.length) g.append(el('div', 'wide', 'Your Clay Box is empty. Make a model, then tap Keep.')); box.forEach(a => item(g, a.emoji, a.name, () => { closeSheet(); const c = cloneActor(a); c.id = nextUid++; c.parts.forEach(p => p.uid = nextUid++); addActor(c); }, { def: a })); }
    else if (ui.addCat === 'Build') PIECES.forEach(([s, e, n, size]) => item(g, e, n, () => { closeSheet(); ui.sel = null; addPiece(s, size); }));
    else if (ui.addCat === 'Recent' && !ui.recent.length) g.append(el('div', 'wide', 'The models you pick will show up here.'));
    else (ui.addCat === 'Recent' ? ui.recent : ui.addCat === 'Spooky' ? SPOOKY : ui.addCat === 'Puppets' ? PUPPETS : ui.addCat === 'Bricks' ? BRICKS : DATA.models.filter(m => m.cat === ui.addCat)).forEach(m => item(g, m.emoji, m.name, () => pickModel(m), m.swatch ? { def: m, bg: `linear-gradient(${m.swatch} 0 12px, var(--tray) 12px)` } : { def: m }));
  });
}
function mapSheet() {
  const mine = mapSheet.mine && myMaps.length;
  openSheet('Pick a place', [['All ' + DATA.maps.length, !mine, () => { mapSheet.mine = 0; mapSheet(); }], ['My maps' + (myMaps.length ? ' ' + myMaps.length : ''), !!mine, () => { mapSheet.mine = 1; mapSheet(); }]], g => {
    const card = (m, saved) => item(g, m.emoji, m.name, () => { closeSheet(); loadMap(m); snd.sfx('whoosh'); commit(); }, { bg: (saved ? '' : `url(thumbs/maps/${m.id}.jpg) center/cover no-repeat,`) + `linear-gradient(${m.skyTop} 0 20%,${m.skyBot} 58%,${m.ground} 58%)`, on: !saved && S.map.id === m.id, cls: saved ? 'pic' : 'pic shot' });
    if (mapSheet.mine && !myMaps.length) g.append(el('div', 'wide plain', 'No maps of your own yet. Change a place, then tap Keep map.'));
    (mine || mapSheet.mine ? myMaps : DATA.maps).forEach(m => card(m, mine));
  });
}
function saveMap() {
  const m = { ...S.map, id: 'mine' + Date.now(), name: 'My map ' + (myMaps.length + 1), emoji: '💾', saved: S.actors.filter(a => a.prop).map(cloneActor) };
  myMaps.push(m); idb.set('maps', myMaps); snd.sfx('ding'); toast('Map saved! Find it in Maps.');
}
function paletteSheet() {
  openSheet('Pick a color', [], g => [...ui.recentColors, ...COLORS].forEach((c, n) => item(g, n < ui.recentColors.length ? '🕘' : '', '', () => {
    ui.color = c; ui.tool = 'paint'; closeSheet(); ui.recentColors = [c, ...ui.recentColors.filter(x => x !== c)].slice(0, 6);
    if (ui.sel && ui.mode === 'make') { ui.sel.a.parts[ui.sel.i].color = c; commit(); } else refresh();
    toast('Now tap what you want to paint.');
  }, { bg: c, sw: 1, on: c === ui.color, aria: 'color ' + c })));
}
function skySheet() { openSheet('Pick a sky', [], g => SKIES.forEach(([n, a, b]) => item(g, '', n, () => { S.map.skyTop = a; S.map.skyBot = b; closeSheet(); commit(); }, { bg: `linear-gradient(${a},${b})`, sw: 1 }))); }
function sunSheet() {
  openSheet('Sun and light', [], g => {
    const w = el('div', 'wide', '<label for="sunR">🌅 Morning &nbsp;·&nbsp; ☀️ Noon &nbsp;·&nbsp; 🌙 Night</label>'); const r = el('input'); r.type = 'range'; r.id = 'sunR'; r.min = 0.04; r.max = 0.98; r.step = 0.01; r.value = S.map.time; r.style.width = '100%';
    r.oninput = () => { S.map.time = +r.value; dirty = true; }; r.onchange = () => commit(); w.append(r); g.append(w);
    for (const [id, label, key, min, max, def] of [['sunDir', '🧭 Where the sun shines from', 'sunDir', -3.14, 3.14, 0], ['fogR', '🌫️ Fog', 'fog', 0, 1, 0.46]]) {
      const w2 = el('div', 'wide', `<label for="${id}">${label}</label>`), r2 = el('input'); r2.type = 'range'; r2.id = id; r2.min = min; r2.max = max; r2.step = 0.01; r2.value = S.map[key] == null ? def : S.map[key]; r2.style.width = '100%';
      r2.oninput = () => { S.map[key] = +r2.value; dirty = true; }; r2.onchange = () => commit(); w2.append(r2); g.append(w2);
    }
    [['#ffffff', 'White'], ['#ffd9a0', 'Warm'], ['#ffb8d8', 'Pink'], ['#a8d0ff', 'Cool'], ['#b8ffb0', 'Green'], ['#d8b0ff', 'Purple']].forEach(([c, n]) => item(g, '', n, () => { S.map.tint = c; commit(); }, { bg: c, sw: 1 }).style.color = '#222');
  });
}
function weatherSheet() { openSheet('Pick the weather', [], g => [['none', '☀️', 'Clear'], ['snow', '❄️', 'Snow'], ['rain', '🌧️', 'Rain'], ['clouds', '☁️', 'Clouds'], ['leaves', '🍂', 'Leaves'], ['bubbles', '🫧', 'Bubbles'], ['fireflies', '✨', 'Fireflies']].forEach(([w, e, n]) => item(g, e, n, () => { S.map.weather = w; closeSheet(); commit(); }, { on: S.map.weather === w }))); }
function soundSheet() {
  const f = S.frames[S.cur];
  openSheet('Sounds', [], g => {
    g.append(el('div', 'wide', f ? 'A sound for this picture' : 'Take a picture first to give it a sound.'));
    if (f) { item(g, '🚫', 'None', () => setSfx(null), { on: !f.sfx }); SFX.forEach(([id, e, n]) => item(g, e, n, () => { snd.sfx(id); setSfx(id); }, { on: f.sfx === id })); }
    g.append(el('div', 'wide', 'Music for the whole movie'));
    MUSIC.forEach(([id, e, n]) => item(g, e, n, () => { S.music = id; commit(); soundSheet(); }, { on: S.music === id }));
    g.append(el('div', 'wide', 'Your voice'));
    item(g, '🎤', 'Record', recordVoice); if (S.voice) item(g, '🗑️', 'Remove', () => { S.voice = null; commit(); soundSheet(); });
  });
  function setSfx(id) { S.frames[S.cur] = { ...f, sfx: id }; commit(); soundSheet(); }
}
const HINT = { adjust: 'Tap a model or a part. Slide to adjust it.', build: 'Tap a thing. Move it with the arrows.', make: 'Tap a piece. Drag it, or poke and pull it.', set: 'Pick a place. Then change anything!', animate: 'Move things. Then tap the red button.', share: 'Watch your movie and save it.' };
function chips() {
  const t = (id, e, n) => ({ id, e, n, tool: 1 }), a = (e, n, fn, on) => ({ e, n, fn, on }), sep = { sep: 1 };
  const obj = [t('move', '✋', 'Move'), t('turn', '🔄', 'Spin'), t('squish', '🥞', 'Squish'), t('size', '🎈', 'Size'), t('lift', '⬆️', 'Lift')];
  const edit = [a('👯', 'Copy', copySel), a('🗑️', 'Delete', deleteSel)];
  if (ui.mode === 'make') return [a('🧱', 'Piece', () => openSheet('Add a piece', [], g => PIECES.forEach(([s, e, n, size]) => item(g, e, n, () => { closeSheet(); addPiece(s, size); })))),
    a('👀', 'Face', () => openSheet('Stick on a face', [], g => [['eyes', '👀', 'Eyes'], ['mouth', '👄', 'Mouth'], ['nose', '👃', 'Nose']].forEach(([k, e, n]) => item(g, e, n, () => { closeSheet(); addFace(k); })))),
    a('🎨', 'Paint', paletteSheet, ui.tool === 'paint'), sep, obj[0], t('tilt', '🤸', 'Tilt'), ...obj.slice(1), sep,
    t('push', '👇', 'Poke'), t('pull', '☝️', 'Pull'), t('smooth', '🫳', 'Smooth'), t('pinch', '🤏', 'Pinch'), t('flat', '🧈', 'Flat'), { slider: 1 }, a('🪞', 'Mirror', () => { ui.mirror = !ui.mirror; refresh(); }, ui.mirror), sep, ...edit, a('📦', 'Keep', keep)];
  if (ui.mode === 'adjust') return [{ adjust: 1 }, obj[0], t('tilt', '🤸', 'Tilt'), obj[1], obj[2], obj[3], obj[4], sep, a('🧍', 'Reset', resetPose), ...edit];
  if (ui.mode === 'build') return [a('🧸', 'Props', () => kitSheet('prop', 'Props')), a('⛰️', 'Terrain', terrainSheet), a('🌈', 'Sky', sky100Sheet), a('🧱', 'Walls', () => kitSheet('wall', 'Walls')), a('🟫', 'Floors', () => kitSheet('floor', 'Floors')),
    a('⬜', 'Ceilings', () => kitSheet('ceiling', 'Ceilings')), a('🏠', 'Roofs', () => kitSheet('roof', 'Roofs')), sep,
    a('⬅️', 'Left', () => nudge(-stepSize(), 0)), a('⬆️', 'Back', () => nudge(0, stepSize())), a('⬇️', 'Front', () => nudge(0, -stepSize())), a('➡️', 'Right', () => nudge(stepSize(), 0)), a('🔃', 'Turn', turn90),
    a('#️⃣', 'Grid', () => { ui.grid = !ui.grid; refresh(); }, ui.grid), sep, obj[0], obj[1], obj[3], obj[4], a('🎨', 'Paint', paletteSheet, ui.tool === 'paint'), ...edit, a('💾', 'Keep map', saveMap)];
  if (ui.mode === 'set') return [a('🗺️', 'Maps', mapSheet), a('🌈', 'Sky', skySheet), a('☀️', 'Sun', sunSheet), a('🌦️', 'Weather', weatherSheet), a('🎨', 'Paint', paletteSheet, ui.tool === 'paint'), sep,
    t('hill', '⛰️', 'Hill'), t('hole', '🕳️', 'Hole'), t('level', '🫳', 'Smooth'), { slider: 1 }, sep, obj[0], obj[1], obj[3], obj[4], ...edit, a('💾', 'Keep map', saveMap)];
  if (ui.mode === 'animate') return [a('▶️', 'Play', () => play()), a('✨', 'Magic', () => magic(tut.on ? 34 : ui.magicN)), a('👻', 'Ghost', () => { ui.ghost = !ui.ghost; refresh(); }, ui.ghost),
    a(...SPEEDS[S.speed] || SPEEDS[12], () => { S.speed = { 6: 12, 12: 18, 18: 24, 24: 6 }[S.speed] || 12; commit(); }), a('🔔', 'Sound', soundSheet), a('💬', 'Words', wordsSheet), sep, ...obj, sep,
    a('📄', 'Copy pic', () => { const f = S.frames[S.cur]; if (!f) return toast('Take a picture first.'); S.frames.splice(S.cur + 1, 0, { ...f }); S.cur++; commit(); }),
    a('❌', 'Delete pic', () => { if (!S.frames[S.cur]) return toast('No picture to delete.'); S.frames.splice(S.cur, 1); S.cur = Math.min(S.cur, S.frames.length - 1); if (S.frames[S.cur]) applyPose(S.frames[S.cur].pose); commit(); })];
  return [a('🍿', 'Watch', () => play()), a('📤', 'Export', exportSheet), a('🖼️', 'Picture', savePicture), sep, a('🧊', 'Model', () => saveGLB(false)), a('🌍', 'Scene', () => saveGLB(true)), a('📥', 'Bring in', () => $('#fileGlb').click()), sep,
    a('💾', 'Save', saveMovie), a('📂', 'Open', () => $('#fileMovie').click()), a('🆕', 'New', newMovie)];
}
function refresh() {
  dirty = true; document.body.className = document.body.className.replace(/m-\w+/, 'm-' + ui.mode);
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.m === ui.mode));
  $('#undo').disabled = hi <= 0; $('#redo').disabled = hi >= hist.length - 1; setHint(); infoLine();
  const T = $('#tools'), keepScroll = T.scrollLeft; T.innerHTML = '';
  const X = extras(ui.mode), list = PC ? [...chips(), { sep: 1 }, ...X] : [...chips(), { sep: 1 }, { e: '➕', n: 'More', fn: () => moreSheet(X) }];
  for (const c of list) {
    if (c.sep) { T.append(el('div', 'sep')); continue; }
    if (c.adjust) { adjustSliders(T); continue; }
    if (c.slider) { if (!SCULPT.has(ui.tool) && !GROUND.has(ui.tool)) continue; const w = el('label', 'slide', 'Brush size'); w.htmlFor = 'brush'; const r = el('input'); r.type = 'range'; r.id = 'brush'; r.min = 0.12; r.max = 1; r.step = 0.02; r.value = ui.brush; r.oninput = () => ui.brush = +r.value; w.append(r); T.append(w);
      if (SCULPT.has(ui.tool)) { const w3 = el('label', 'slide', 'Brush power'); w3.htmlFor = 'power'; const r3 = el('input'); r3.type = 'range'; r3.id = 'power'; r3.min = 0.1; r3.max = 1; r3.step = 0.02; r3.value = ui.strength; r3.oninput = () => { ui.strength = +r3.value; savePrefs(); }; w3.append(r3); T.append(w3); }
      continue; }
    const b = el('button', 'chip' + (c.tool ? (ui.tool === c.id ? ' on' : '') : (typeof c.on === 'boolean' && c.n !== 'Paint' ? ' tg' : '') + (c.on ? ' on' : ' act')), `<span>${c.e}</span><em>${c.n}</em>`); b.dataset.n = c.n; b.title = c.n + (c.key ? '  (' + c.key + ')' : '');
    b.onclick = c.tool ? () => { ui.tool = c.id; snd.ready(); refresh(); } : c.fn; T.append(b);
  }
  T.scrollLeft = keepScroll; uiOverlay();
  const st = $('#strip'); st.innerHTML = '';
  if (ui.mode === 'adjust') {
    if (ui.sel) ui.sel.a.parts.forEach((p, i) => { if (p.shape === 'none' && i) return; const b = el('button', 'pc' + (i === ui.sel.i ? ' on' : ''), i ? p.name : 'Whole model'); b.onclick = () => { ui.sel = { a: ui.sel.a, i }; refresh(); }; st.append(b); });
    else st.append(el('div', 'fr empty', 'Every part shows up here'));
    const on2 = st.querySelector('.on'); if (on2) on2.scrollIntoView({ block: 'nearest', inline: 'nearest' }); return;
  }
  if (!S.frames.length) st.append(el('div', 'fr empty', 'Your pictures show up here'));
  const nF = S.frames.length, long = nF > 150, lo = long ? Math.max(0, Math.min(nF - 120, S.cur - 40)) : 0, hiF = long ? Math.min(nF, lo + 120) : nF;
  const pager = (label, to) => { const b = el('button', 'pc', label); b.onclick = () => gotoFrame(clamp(to, 0, nF - 1)); st.append(b); };
  if (long && lo > 0) pager('◀ ' + lo + ' more', S.cur - 100);
  for (let i = lo; i < hiF; i++) { const f = S.frames[i], b = el('button', 'fr' + (i === S.cur ? ' on' : ''), `<b>${i + 1}</b>` + (f.sfx || f.text || f.bubs ? `<i>${f.sfx ? '🔔' : ''}${f.text || f.bubs ? '💬' : ''}</i>` : '')); if (f.thumb) b.style.backgroundImage = `url(${f.thumb})`; b.dataset.i = i; b.setAttribute('aria-label', 'Picture ' + (i + 1)); st.append(b); }
  if (long && hiF < nF) pager((nF - hiF) + ' more ▶', S.cur + 100);
  const on = st.querySelector('.on'); if (on && !reorder) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
function setMode(m) {
  if (ui.playing) stopPlay(); if (m === ui.mode) return;
  if (m === 'make') { camBefore = camState(); if (ui.sel) frameActor(ui.sel.a); }
  else { if (ui.mode === 'make' && camBefore) Object.assign(cam, camBefore); if (ui.sel) ui.sel.i = 0; }
  ui.mode = m; ui.tool = 'move'; refresh(); say(HINT[m]); modeTip(m);
}
// frame strip: tap to pick, hold then drag to move a picture
let reorder = null, camBefore = null;
const strip = $('#strip');
strip.addEventListener('pointerdown', e => {
  const b = e.target.closest('.fr'); if (!b || b.dataset.i == null) return;
  const st = { i: +b.dataset.i, x: e.clientX, y: e.clientY, f: S.frames[+b.dataset.i], live: false };
  st.timer = setTimeout(() => { st.live = true; reorder = st; b.classList.add('lift'); snd.sfx('pop'); }, 380); strip._st = st;
});
window.addEventListener('pointermove', e => {
  const st = strip._st; if (!st) return;
  if (!st.live) { if (Math.hypot(e.clientX - st.x, e.clientY - st.y) > 8) { clearTimeout(st.timer); strip._st = null; } return; }
  const t = document.elementFromPoint(e.clientX, clamp(e.clientY, strip.getBoundingClientRect().top + 4, strip.getBoundingClientRect().bottom - 4)), b = t && t.closest('.fr');
  if (b && b.dataset.i != null && +b.dataset.i !== st.i) { const j = +b.dataset.i; S.frames.splice(st.i, 1); S.frames.splice(j, 0, st.f); st.i = j; S.cur = j; st.moved = true; refresh(); strip.querySelector('.on').classList.add('lift'); }
});
window.addEventListener('pointerup', () => {
  const st = strip._st; if (!st) return; clearTimeout(st.timer); strip._st = null; reorder = null;
  if (st.live) { if (st.moved) commit(); else refresh(); } else gotoFrame(st.i);
});
strip.addEventListener('touchmove', e => { if (reorder) e.preventDefault(); }, { passive: false });
strip.addEventListener('contextmenu', e => e.preventDefault());

// ====================== version 2: PC menus, demos, moves and many small tools ======================
if (innerWidth >= 1000 && innerHeight >= 600) document.documentElement.classList.add('desk');
const PC = document.documentElement.classList.contains('desk');
const MODES = ['build', 'make', 'adjust', 'set', 'animate', 'share'];
const SPEEDS = { 6: ['🐢', 'Slow'], 12: ['🚶', 'Normal'], 18: ['🐇', 'Fast'], 24: ['🚀', 'Zoom'] };
Object.assign(ui, { strength: 0.5, loop: true, fast: false, quiet: !!flag.get('clay.quiet'), gridStep: 1, magicN: 4, recent: [], recentColors: [] }, (() => { try { return JSON.parse(flag.get('clay.prefs') || '{}'); } catch (e) { return {}; } })());
const savePrefs = () => flag.set('clay.prefs', JSON.stringify({ ghost: ui.ghost, grid: ui.grid, fast: ui.fast, quiet: ui.quiet, loop: ui.loop, gridStep: ui.gridStep, strength: ui.strength, bigText: ui.bigText, lefty: ui.lefty, noStart: ui.noStart, seen: ui.seen, xSize: ui.xSize, bubScale: ui.bubScale }));
function savedMark(done) { const e = $('#saved'); e.textContent = done ? 'Saved ✓' : 'Saving…'; e.classList.add('on'); clearTimeout(savedMark.t); if (done) savedMark.t = setTimeout(() => e.classList.remove('on'), 1500); }
function busy(text, fn) { const b = $('#busy'); b.firstChild.textContent = text; b.hidden = false; return new Promise(res => setTimeout(() => { try { fn(); } finally { b.hidden = true; res(); } }, 40)); }
const sizeOf = a => a.parts.reduce((n, p) => { const g = geoOf(p); return n + (g ? g.idx.length / 3 : 0); }, 0);
function pickModel(m) { closeSheet(); ui.recent = [m, ...ui.recent.filter(x => x !== m)].slice(0, 12); addActor(makeActor(m)); }

// ---------- word bubbles: Say, Think, Shout, Caption, Title ----------
const BSTYLES = [['say', '💬', 'Say'], ['think', '💭', 'Think'], ['shout', '📣', 'Shout'], ['caption', '📝', 'Caption']];
const bubs = new Map();
function bubbleTex(text, style) {
  const key = style + '|' + text; let t = bubs.get(key); if (t) return t;
  const c = el('canvas'); c.width = 512; c.height = 288; const x = c.getContext('2d'), bar = style === 'caption' || style === 'title';
  x.fillStyle = style === 'shout' ? '#ffd83c' : bar ? '#2b2440' : '#ffffff'; x.strokeStyle = bar ? '#ffffff' : '#2b2440'; x.lineWidth = style === 'shout' ? 14 : 8; x.lineJoin = 'round';
  x.beginPath();
  if (bar || style === 'think') x.rect(6, 6, 500, bar ? 276 : 220);
  else { x.moveTo(6, 6); x.lineTo(506, 6); x.lineTo(506, 226); x.lineTo(300, 226); x.lineTo(256, 282); x.lineTo(222, 226); x.lineTo(6, 226); x.closePath(); }
  x.fill(); x.stroke();
  if (style === 'think') for (const [bx, by, bs] of [[236, 236, 26], [252, 264, 16]]) { x.fillRect(bx, by, bs, bs); x.lineWidth = 6; x.strokeRect(bx, by, bs, bs); }
  x.fillStyle = bar ? '#ffffff' : '#2b2440'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const boxH = bar ? 250 : 200, mid = bar ? 144 : 116; let lines = [], size = style === 'shout' || style === 'title' ? 76 : 60;
  for (; size >= 22; size -= 4) {
    x.font = `800 ${size}px ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", system-ui, sans-serif`; lines = []; let line = '';
    for (const word of text.split(/\s+/)) { const tryLine = line ? line + ' ' + word : word; if (x.measureText(tryLine).width > 470 && line) { lines.push(line); line = word; } else line = tryLine; }
    lines.push(line); if (lines.length * size * 1.15 <= boxH && lines.every(l => x.measureText(l).width <= 480)) break;
  }
  lines.forEach((l, i) => x.fillText(style === 'shout' ? l.toUpperCase() : l, 256, mid + (i - (lines.length - 1) / 2) * size * 1.15, 480));
  if (bubs.size > 300) bubs.clear();
  t = R.texture(c); bubs.set(key, t); return t;
}
// ---------- puppet strings: one rig that works on any model, used by demos, moves and poses ----------
const AX = [1, 0, 0], AY = [0, 1, 0], AZ = [0, 0, 1];
function rigOf(a) {
  const f = (...ns) => { for (const n of ns) { const p = a.parts.find(q => q.name === n); if (p) return p; } return null; };
  const r = { a, root: a.parts[0], head: f('head'), jaw: f('jaw'), armL: f('armL', 'flipperL', 'wingL', 'arm', 'wing'), armR: f('armR', 'flipperR', 'wingR', 'arm2', 'wing2'), foreL: f('forearmL'), foreR: f('forearmR'),
    legs: a.parts.filter(p => /^leg/.test(p.name)), shins: a.parts.filter(p => /^shin/.test(p.name)), tail: f('tail') };
  r.anim = [r.head, r.jaw, r.armL, r.armR, r.foreL, r.foreR, r.tail, ...r.legs, ...r.shins].filter(Boolean);
  r.base = new Map([r.root, ...r.anim].map(p => [p.uid, { quat: [...p.quat], scale: [...p.scale] }]));
  const fw = Q.rot(r.root.quat, [0, 0, 1]); r.yaw0 = Math.atan2(fw[0], fw[2]); r.q0 = Q.mul(Q.axis(AY, -r.yaw0), r.root.quat); r.h0 = r.root.pos[1] - groundH(r.root.pos[0], r.root.pos[2]);
  return r;
}
function poseRig(rg, st) {
  const B = p => rg.base.get(p.uid), rot = (p, ax, ang) => { if (p) p.quat = Q.norm(Q.mul(Q.axis(ax, ang), B(p).quat)); };
  for (const p of rg.anim) p.quat = [...B(p).quat];
  const { act, t, u } = st, e = sm(u / 0.15) * sm((1 - u) / 0.15), ph = st.ph || 0, s1 = Math.sin(t * 2 + ph), sn = Math.sin, PI = Math.PI;
  let y = s1 * 0.015, lean = 0, side = 0, yaw = st.yaw, sq = 1;
  rot(rg.head, AY, sn(t * 0.7 + ph) * 0.12); rot(rg.armL, AX, s1 * 0.05); rot(rg.armR, AX, -s1 * 0.05); rot(rg.tail, AY, sn(t * 3 + ph) * 0.25);
  if (act === 'walk') {
    const w = t * 9; rg.legs.forEach((p, i) => rot(p, AX, sn(w + (i === 0 || i === 3 ? 0 : PI)) * 0.6 * e)); rg.shins.forEach((p, i) => rot(p, AX, Math.max(0, sn(w + (i ? PI : 0) + 1)) * 0.7 * e));
    rot(rg.armL, AX, -sn(w) * 0.5 * e); rot(rg.armR, AX, sn(w) * 0.5 * e); y += Math.abs(sn(w)) * 0.07 * e; lean = 0.06 * e; rot(rg.tail, AY, sn(w) * 0.45);
  } else if (act === 'wave') { rot(rg.armR, AZ, (-2.4 + sn(t * 10) * 0.3) * e); rot(rg.foreR, AZ, sn(t * 10) * 0.5 * e); rot(rg.head, AZ, 0.12 * e); }
  else if (act === 'jump') { const h = Math.abs(sn(u * PI * 2)); y += h * 0.9; sq = 1 + (h - 0.35) * 0.18 * e; rot(rg.armL, AZ, 2.2 * h); rot(rg.armR, AZ, -2.2 * h); rg.legs.forEach(p => rot(p, AX, -0.3 * h)); }
  else if (act === 'dance') {
    side = sn(t * 6) * 0.16 * e; yaw += sn(t * 3) * 0.5 * e; y += Math.abs(sn(t * 6)) * 0.14 * e; rot(rg.armL, AZ, (1.6 + sn(t * 6) * 0.8) * e); rot(rg.armR, AZ, -(1.6 - sn(t * 6) * 0.8) * e);
    rg.legs.forEach((p, i) => rot(p, AX, sn(t * 6 + i * PI) * 0.3 * e)); rot(rg.head, AZ, sn(t * 6) * 0.15 * e); rot(rg.jaw, AX, 0.25 * e);
  } else if (act === 'say') { rot(rg.head, AX, sn(t * 5) * 0.06 * e); rot(rg.jaw, AX, (0.08 + Math.abs(sn(t * 9)) * 0.4) * e); rot(rg.armL, AX, (-0.6 + sn(t * 3) * 0.25) * e); rot(rg.foreL, AX, -0.5 * e); y += Math.abs(sn(t * 9)) * 0.02 * e; }
  else if (act === 'spin') yaw += sm(u) * PI * 2;
  else if (act === 'nod') rot(rg.head, AX, sn(u * PI * 4) * 0.32);
  else if (act === 'shake') rot(rg.head, AY, sn(u * PI * 5) * 0.5 * e);
  else if (act === 'bow') { lean = sn(u * PI) * 0.7; rot(rg.armL, AX, sn(u * PI) * 0.4); rot(rg.armR, AX, sn(u * PI) * 0.4); }
  else if (act === 'fly') { y += 1.6 * e + sn(t * 3) * 0.15 * e; rot(rg.armL, AZ, (0.9 + sn(t * 14) * 0.7) * e); rot(rg.armR, AZ, -(0.9 + sn(t * 14) * 0.7) * e); lean = 0.15 * e; }
  const b = B(rg.root), k = 1 / Math.sqrt(sq);
  rg.root.pos = [st.x, groundH(st.x, st.z) + rg.h0 * sq + y, st.z]; rg.root.scale = [b.scale[0] * k, b.scale[1] * sq, b.scale[2] * k];
  rg.root.quat = Q.norm(Q.mul(Q.axis(AY, yaw), Q.mul(Q.mul(Q.axis(AX, lean), Q.axis(AZ, side)), rg.q0)));
}

// ---------- 50 demos ----------
const DUR = { walk: 3, jump: 2, dance: 4, wave: 2.5, spin: 2, nod: 2, shake: 2, bow: 2.5, fly: 4, idle: 2 }, DEMO_SECONDS = 123, LIVE_CATS = /People|Animals|Monsters|Spooky|Puppets|Vehicles|Bricks/;
const demoModel = tok => /^B\d+$/.test(tok) ? BRICKS[+tok.slice(1)] : /^S\d+$/.test(tok) ? SPOOKY[+tok.slice(1)] : /^P\d+$/.test(tok) ? PUPPETS[+tok.slice(1)] : DATA.models.find(m => m.name === tok.replace(/_/g, ' '));
function compileDemo(d) {
  const cast = [], lines = [], caps = [];
  if (d.kind === 'story') {
    const ids = {}; d.cast.split(' ').forEach(tok => { const [, L, m, x, z] = tok.match(/^(\w)=([^@]+)@(-?[\d.]+),(-?[\d.]+)$/); ids[L] = cast.length; cast.push({ def: demoModel(m), x: +x, z: +z }); lines.push([]); });
    const fin = ['* dance', '* wave', '* jump', '* spin', '* bow']; let total = 0, k = 0;
    const add = beat => {
      const sp = beat.indexOf(' '), sp2 = beat.indexOf(' ', sp + 1), who = beat.slice(0, sp), act = sp2 < 0 ? beat.slice(sp + 1) : beat.slice(sp + 1, sp2), arg = sp2 < 0 ? '' : beat.slice(sp2 + 1);
      const W = who === '*' ? cast.map((_, i) => i) : [...who].map(c => ids[c]), dur = act === 'say' ? Math.max(3, 1.6 + arg.split(' ').length * 0.38) : DUR[act] || 2;
      cast.forEach((c, i) => {
        const n = W.indexOf(i);
        if (n < 0) lines[i].push({ act: act === 'say' ? 'listen' : 'idle', dur, face: W[0] });
        else if (act === 'walk') { const [x, z] = arg.split(' ').map(Number); lines[i].push({ act, dur, to: [x + (n - (W.length - 1) / 2) * 1.4, z] }); }
        else lines[i].push({ act, dur, text: act === 'say' ? arg : null, face: cast.length > 1 ? (i + 1) % cast.length : -1 });
      });
      total += dur;
    };
    // second-act material: listeners react to every line, and the cast strolls to new marks now and then
    const liveL = Object.keys(ids).filter(L => LIVE_CATS.test(cast[ids[L]].def.cat)), react = ['nod', 'jump', 'wave', 'shake', 'spin', 'bow']; let rk = 0;
    d.beats.forEach((b, i) => { add(b); const m = b.match(/^(\w+) say /), others = m ? liveL.filter(L => !m[1].includes(L)) : []; if (others.length) add(others[rk % others.length] + ' ' + react[rk++ % react.length]); if (i % 5 === 4 && liveL.length) add(liveL.join('') + ' walk ' + (i % 10 === 4 ? '1.2 2.6' : '-1.2 1.4')); });
    while (total < DEMO_SECONDS) add(fin[k++ % fin.length]);
  } else {
    const r = rng(d.map * 131 + d.name.length), names = d.animals.split(',');
    names.forEach((nm, i) => {
      const a = i / names.length * 6.283 + 0.6, home = [Math.cos(a) * 3, Math.sin(a) * 3 + 1], L = [], flyer = /^(Duck|Dragon|Ghost)$/.test(nm) && d.map !== 26; let t = 0;
      cast.push({ def: demoModel(nm), x: home[0], z: home[1] });
      while (t < DEMO_SECONDS + 1) {
        const pk = r(), seg = pk < 0.5 ? { act: 'walk', dur: 3 + r() * 2, to: [home[0] + (r() - 0.5) * 7, home[1] + (r() - 0.5) * 6] } : pk < 0.62 ? { act: 'jump', dur: 2 } : pk < 0.74 ? { act: 'shake', dur: 2 }
          : pk < 0.84 ? { act: flyer ? 'fly' : 'nod', dur: flyer ? 4 : 2 } : pk < 0.9 ? { act: 'spin', dur: 2 } : { act: 'idle', dur: 1.5 + r() * 2 };
        L.push(seg); t += seg.dur;
      }
      lines.push(L);
    });
    [...d.captions, 'The day goes on.', 'Everyone finds a friend.', 'The light begins to change.', 'See you next time.'].forEach((text, i) => caps.push({ t0: 3 + i * 15, t1: 11 + i * 15, text }));
  }
  return { cast, lines, caps };
}
function loadDemo(d, noThumb) {
  if (ui.playing) stopPlay(); if (tut.on) endTut();
  S.actors = []; S.frames = []; S.cur = -1; S.voice = null; S.music = d.music; S.speed = 12; ui.sel = null;
  loadMap(DATA.maps[d.map - 1]); if (d.opt) Object.assign(S.map, d.opt);
  S.actors = S.actors.filter(a => Math.hypot(a.parts[0].pos[0], a.parts[0].pos[2] - 1) > 5 || /Hill|Mountain|Cloud|Planet|Star/.test(a.name)); // keep the stage clear
  const c = compileDemo(d), live = [], story = d.kind === 'story';
  c.cast.forEach((m, i) => {
    const a = makeActor(m.def); place(a, m.x, m.z); S.actors.push(a);
    live.push(/People|Animals|Monsters|Spooky|Puppets|Vehicles|Bricks/.test(m.def.cat) ? { a, rg: rigOf(a), line: c.lines[i], k: 0, t0: 0, x: m.x, z: m.z, sx: m.x, sz: m.z, yaw: 0, ph: i * 1.7 } : null);
  });
  const sway = S.actors.filter(a => a.prop && /Tree|Pine|Palm|Bush|Flower|Seaweed|Coral|Mushroom|Cactus|Lollipop|Candy Cane|Cloud|Star|Boat|Fish|Duck|Frog|Penguin|Cow|Sheep|Dino|Robot/.test(a.name))
    .sort((p, q) => Math.hypot(p.parts[0].pos[0], p.parts[0].pos[2]) - Math.hypot(q.parts[0].pos[0], q.parts[0].pos[2])).slice(0, 14).map((a, i) => ({ r: a.parts[0], nm: a.name, i, q: [...a.parts[0].quat], p: [...a.parts[0].pos], s: [...a.parts[0].scale] }));
  const N = Math.ceil(DEMO_SECONDS * 12); let ct = [0, 1.5, 1], cd = 11;
  for (let f = 0; f < N; f++) {
    const t = f / 12, pose = {}; let text = null, tuid = null, sfx = null, speaker = null, cx = 0, cz = 0, n = 0;
    const put = p => { const o = new Float32Array(10); o.set(p.pos, 0); o.set(p.quat, 3); o.set(p.scale, 7); pose[p.uid] = o; };
    for (const L of live) {
      if (!L) continue;
      let seg = L.line[L.k]; while (seg && t >= L.t0 + seg.dur - 1e-6) { L.t0 += seg.dur; L.k++; L.sx = L.x; L.sz = L.z; seg = L.line[L.k]; }
      seg = seg || { act: 'idle', dur: 99 }; const u = clamp((t - L.t0) / seg.dur, 0, 1); let want = null;
      if (seg.act === 'walk') { const e = sm(u), dx = seg.to[0] - L.sx, dz = seg.to[1] - L.sz; L.x = L.sx + dx * e; L.z = L.sz + dz * e; want = Math.hypot(dx, dz) > 0.1 && u < 0.92 ? Math.atan2(dx, dz) : story ? 0 : null; }
      else if ((seg.act === 'listen' || seg.act === 'say') && seg.face >= 0 && live[seg.face]) { const o = live[seg.face]; want = Math.atan2(o.x - L.x, o.z - L.z) * (seg.act === 'say' ? 0.5 : 0.9); }
      else if (story && seg.act !== 'spin') want = 0;
      if (want != null) { let dy = want - L.yaw; dy -= Math.round(dy / 6.2832) * 6.2832; L.yaw += dy * 0.2; }
      if (seg.act === 'say' && u < 0.93) { text = seg.text; tuid = L.a.parts[0].uid; speaker = L; }
      if (t - L.t0 < 1 / 12 - 1e-6) sfx = seg.act === 'jump' ? 'boing' : seg.act === 'say' ? 'pop' : seg.act === 'spin' ? 'whoosh' : sfx;
      poseRig(L.rg, { x: L.x, z: L.z, yaw: L.yaw, act: seg.act === 'listen' ? 'idle' : seg.act, u, t, ph: L.ph });
      put(L.rg.root); L.rg.anim.forEach(put); cx += L.x; cz += L.z; n++;
    }
    for (const w of sway) {
      const r = w.r, i = w.i;
      if (w.nm === 'Cloud') r.pos = [w.p[0] + Math.sin(t * 0.12 + i) * 1.6, w.p[1], w.p[2]];
      else if (w.nm === 'Star') r.scale = w.s.map(v => v * (1 + 0.14 * Math.sin(t * 3 + i)));
      else if (w.nm === 'Boat') { r.pos = [w.p[0], w.p[1] + Math.sin(t * 1.1 + i) * 0.06, w.p[2]]; r.quat = Q.norm(Q.mul(Q.axis(AZ, Math.sin(t * 1.2 + i) * 0.06), w.q)); }
      else if (/Fish|Duck|Frog|Penguin|Cow|Sheep|Dino|Robot/.test(w.nm)) { r.pos = [w.p[0], w.p[1] + Math.abs(Math.sin(t * 2 + i)) * 0.12, w.p[2]]; r.quat = Q.norm(Q.mul(Q.axis(AY, Math.sin(t * 0.8 + i) * 0.4), w.q)); }
      else r.quat = Q.norm(Q.mul(Q.mul(Q.axis(AZ, Math.sin(t * 1.3 + i) * 0.05), Q.axis(AX, Math.sin(t * 0.9 + i * 2) * 0.04)), w.q));
      put(r);
    }
    const cap = c.caps.find(q => t >= q.t0 && t < q.t1), focus = speaker ? [speaker.x, 1.7, speaker.z] : [n ? cx / n : 0, 1.4, n ? cz / n : 0], wantD = speaker ? 7.5 : story ? 10.5 : 15 + 3 * Math.sin(t / 11);
    ct = V.lerp(ct, focus, f ? 0.06 : 1); cd += (wantD - cd) * (f ? 0.05 : 1);
    const camF = { th: story ? 0.35 * Math.sin(t * 6.2832 / 45) : 0.4 + t / DEMO_SECONDS * Math.PI, ph: story ? 0.2 + 0.04 * Math.sin(t / 7) : 0.3 + 0.07 * Math.sin(t / 8), dist: cd, target: story ? [...ct] : [ct[0] * 0.4, 1.6, ct[2] * 0.4] };
    const fr = { pose, cam: camF, thumb: '', sfx, text: text || (cap ? cap.text : null), tuid, bstyle: text ? 'say' : cap ? 'caption' : null };
    if (f % 24 === 0 && !noThumb) { Object.assign(cam, camF, { target: [...camF.target] }); fr.thumb = thumb(); }
    S.frames.push(fr);
  }
  gotoFrame(0); if (ui.mode !== 'animate') setMode('animate'); hist = []; hi = -1; commit(); toast(d.name + ' is ready. Press Play!');
}
// ---------- ready-made moves and poses ----------
const MOVES = [['walk', '🚶', 'Walk', 36], ['wave', '👋', 'Wave', 24], ['jump', '🦘', 'Jump', 24], ['dance', '💃', 'Dance', 48], ['spin', '🌀', 'Spin', 24], ['nod', '🙂', 'Nod', 24], ['bow', '🙇', 'Bow', 30], ['say', '🗣️', 'Talk', 30]];
function insertMove(act) {
  if (!ui.sel) return toast('Tap a character first.');
  const rg = rigOf(ui.sel.a), n = MOVES.find(m => m[0] === act)[3], x0 = rg.root.pos[0], z0 = rg.root.pos[2], add = [];
  for (let f = 1; f <= n; f++) {
    const u = f / n, d = act === 'walk' ? 3 * u : 0;
    poseRig(rg, { x: x0 + Math.sin(rg.yaw0) * d, z: z0 + Math.cos(rg.yaw0) * d, yaw: rg.yaw0, act, u, t: f / 12, ph: 0 });
    add.push({ pose: capturePose(), cam: camState(), thumb: thumb(), sfx: f === 1 && act === 'jump' ? 'boing' : null });
  }
  S.frames.splice(S.cur + 1, 0, ...add); S.cur += n; snd.sfx('tada'); commit(); toast(n + ' pictures added.');
}
const movesSheet = () => openSheet('Pick a move', [], g => MOVES.forEach(([id, e, n, len]) => item(g, e, n, () => { closeSheet(); busy('Making the move…', () => insertMove(id)); })));
const PRESETS = { 'T-pose': '🧍', 'Arms up': '🙌', Sit: '🪑', Run: '🏃', Point: '👉', Wave: '👋', Sleep: '😴' };
function applyPreset(name) {
  if (!ui.sel) return toast('Tap a character first.');
  const a = ui.sel.a, def = [...DATA.models, ...KIT.prop, ...SPOOKY, ...PUPPETS, ...BRICKS].find(m => m.name === a.name);
  if (def && def.parts.length === a.parts.length) a.parts.forEach((p, i) => { if (i) { p.quat = [...def.parts[i].quat]; p.pos = [...def.parts[i].pos]; } });
  const rg = rigOf(a), rot = (p, ax, ang) => { if (p) p.quat = Q.norm(Q.mul(Q.axis(ax, ang), p.quat)); }, r = rg.root, g = groundH(r.pos[0], r.pos[2]);
  r.quat = Q.mul(Q.axis(AY, rg.yaw0), [0, 0, 0, 1]);
  if (name === 'T-pose') { rot(rg.armL, AZ, 1.2); rot(rg.armR, AZ, -1.2); }
  if (name === 'Arms up') { rot(rg.armL, AZ, 2.6); rot(rg.armR, AZ, -2.6); }
  if (name === 'Wave') rot(rg.armR, AZ, -2.6);
  if (name === 'Point') rot(rg.armR, AX, -1.5);
  if (name === 'Sit') { rg.legs.forEach(p => rot(p, AX, -1.5)); rg.shins.forEach(p => rot(p, AX, 1.4)); r.pos = [r.pos[0], g + (r.pos[1] - g) * 0.55, r.pos[2]]; }
  if (name === 'Run') { rot(rg.legs[0], AX, -0.9); rot(rg.legs[1], AX, 0.7); rot(rg.shins[1], AX, 1); rot(rg.armL, AX, 0.9); rot(rg.armR, AX, -0.9); r.quat = Q.mul(r.quat, Q.axis(AX, 0.2)); }
  if (name === 'Sleep') { r.quat = Q.mul(r.quat, Q.axis(AX, -1.5)); r.pos = [r.pos[0], g + 0.4 * r.scale[1], r.pos[2]]; }
  snd.sfx('pop'); commit();
}
const posesSheet = () => openSheet('Pick a pose', [], g => Object.entries(PRESETS).forEach(([n, e]) => item(g, e, n, () => { closeSheet(); applyPreset(n); })));
function mirrorPose() {
  if (!ui.sel) return toast('Tap a character first.'); const a = ui.sel.a; let n = 0;
  for (const p of a.parts) if (/L$/.test(p.name)) { const o = a.parts.find(q => q.name === p.name.slice(0, -1) + 'R'); if (o) { o.quat = [p.quat[0], -p.quat[1], -p.quat[2], p.quat[3]]; o.pos = [-p.pos[0], p.pos[1], p.pos[2]]; n++; } }
  if (!n) return toast('This model has no left and right parts.'); commit(); toast('Left side copied to the right.');
}
function lowest(a) { const ws = worlds(a); let lo = 1e9; a.parts.forEach((p, i) => { const g = geoOf(p); if (!g) return; const m = meshM(p, ws[i].W), st = Math.max(1, (g.pos.length / 3 / 200) | 0) * 3; for (let k = 0; k < g.pos.length; k += st) lo = Math.min(lo, m[1] * g.pos[k] + m[5] * g.pos[k + 1] + m[9] * g.pos[k + 2] + m[13]); }); return lo; }
const needSel = fn => () => (ui.sel ? fn(ui.sel.a, ui.sel.a.parts[0]) : toast('Tap a model first.'));
const dropSel = needSel((a, r) => { r.pos = [r.pos[0], r.pos[1] + groundH(r.pos[0], r.pos[2]) - lowest(a), r.pos[2]]; snd.sfx('pop'); commit(); });
const uprightSel = needSel((a, r) => { const fw = Q.rot(r.quat, [0, 0, 1]); r.quat = Q.axis(AY, Math.atan2(fw[0], fw[2])); commit(); });
const faceCam = needSel((a, r) => { const e = eye(); r.quat = Q.axis(AY, Math.atan2(e[0] - r.pos[0], e[2] - r.pos[2])); commit(); });
const lockSel = needSel(a => { a.locked = true; ui.sel = null; commit(); toast(a.name + ' is locked. Use Unlock all to move it again.'); });
function unlockAll() { S.actors.forEach(a => delete a.locked); commit(); toast('Everything is unlocked.'); }
const renameSel = needSel(a => textBox('Rename', 'New name', a.name, '✏️ Rename', v => { a.name = v; commit(); }));
function modelsSheet() {
  openSheet('Models in this scene', [], g => {
    const list = S.actors.filter(a => !a.prop); if (!list.length) g.append(el('div', 'wide', 'No models yet. Tap the plus button to add one.'));
    list.forEach(a => item(g, a.locked ? '🔒' : a.emoji, a.name, () => { closeSheet(); if (a.locked) { delete a.locked; commit(); toast(a.name + ' is unlocked.'); } ui.sel = null; select(a, 0); }, { on: ui.sel && ui.sel.a === a }));
    g.append(el('div', 'wide', S.actors.filter(a => a.prop).length + ' scenery pieces are not listed.'));
  });
}

// ---------- picture tools ----------
function retake() { const f = S.frames[S.cur]; if (!f) return snap(); S.frames[S.cur] = { ...f, pose: capturePose(), cam: camState(), thumb: thumb() }; snd.sfx('click'); commit(); toast('Picture ' + (S.cur + 1) + ' was retaken.'); }
function holdPic() { const f = S.frames[S.cur]; if (!f) return toast('Take a picture first.'); S.frames.splice(S.cur + 1, 0, ...Array.from({ length: 6 }, () => ({ ...f, sfx: null }))); S.cur += 6; commit(); }
function stepFrame(d) { if (S.frames.length) gotoFrame(clamp(S.cur + d, 0, S.frames.length - 1)); }
function reverseFrames() { if (S.frames.length < 2) return toast('Take 2 pictures first.'); S.frames.reverse(); gotoFrame(0); commit(); toast('The movie now runs backward.'); }
const clearFrames = () => S.frames.length ? confirmBox('Remove all ' + S.frames.length + ' pictures?', 'Yes, remove them', () => { S.frames = []; S.cur = -1; commit(); }) : toast('There are no pictures yet.');
const magicSheet = () => openSheet('How many in-between pictures?', [], g => [2, 4, 8, 12].forEach(n => item(g, '✨', n + ' pictures', () => { closeSheet(); ui.magicN = n; magic(n); }, { on: ui.magicN === n })));
const SHOTS = { Front: [0, 0.15, 0], Side: [1.5708, 0.15, 0], Top: [0, 1.42, 0], Close: [null, 0.12, 4.2], Wide: [null, 0.35, 24], Low: [null, 0.04, 0] };
function camShot(name) {
  const [th, ph, dist] = SHOTS[name]; if (ui.sel) { const r = ui.sel.a.parts[0].pos; cam.target = [r[0], r[1] + 0.5, r[2]]; }
  if (th != null) cam.th = th; cam.ph = ph; if (dist) cam.dist = dist; dirty = true;
}
const camSheet = () => openSheet('Camera shots', [], g => Object.keys(SHOTS).forEach(n => item(g, '🎥', n, () => { closeSheet(); camShot(n); })));
function resetCam() { Object.assign(cam, { th: 0.45, ph: 0.3, dist: 12, target: [0, 1.2, 0] }); dirty = true; }
function lookAtSel() { if (ui.sel) frameActor(ui.sel.a); else toast('Tap a model first.'); }
function cycleSel(d) { const list = S.actors.filter(a => !a.locked && (!a.prop || ui.mode === 'build' || ui.mode === 'set')); if (!list.length) return; const i = ui.sel ? list.indexOf(ui.sel.a) : -1; ui.sel = null; select(list[(i + d + list.length) % list.length], 0); }
function card(end) {
  textBox(end ? 'The End card' : 'Title card', 'Words to show', end ? 'The End' : 'My Clay Movie', end ? '🎬 Add at the end' : '🎬 Add at the start', text => {
    if (!S.frames.length) S.frames.push({ pose: capturePose(), cam: camState(), thumb: thumb(), sfx: null }), S.cur = 0;
    const src = S.frames[end ? S.frames.length - 1 : 0], add = Array.from({ length: S.speed * 2 }, () => ({ ...src, sfx: null, text, tuid: null, bstyle: 'title' }));
    if (end) S.frames.push(...add); else { S.frames.unshift(...add); S.cur += add.length; }
    commit(); toast('Card added.');
  });
}
function filmStrip() {
  const fr = S.frames.filter(f => f.thumb); if (!fr.length) return toast('Make a movie first.');
  const pickN = Math.min(24, fr.length), cols = Math.min(6, pickN), rows = Math.ceil(pickN / cols), c = el('canvas'), x = (c.width = cols * 104 + 8, c.height = rows * 104 + 8, c.getContext('2d')); x.fillStyle = '#2b2440'; x.fillRect(0, 0, c.width, c.height);
  let left = pickN; for (let k = 0; k < pickN; k++) { const im = new Image(); im.onload = () => { x.drawImage(im, 8 + (k % cols) * 104, 8 + ((k / cols) | 0) * 104, 96, 96); if (!--left) c.toBlob(b => { const i = el('img'); i.src = URL.createObjectURL(b); i.alt = 'Film strip'; showResult('Your film strip', i, b, 'clay-film-strip.png'); }); }; im.src = fr[Math.floor(k * fr.length / pickN)].thumb; }
}

// ---------- make tools ----------
const randomColors = needSel(a => { a.parts.forEach(p => { if (!/eye|pupil|socket|white/.test(p.name)) p.color = COLORS[(Math.random() * COLORS.length) | 0]; }); snd.sfx('pop'); commit(); });
function mirrorPiece() {
  if (!ui.sel || !ui.sel.i) return toast('Tap a piece that is not the body first.'); const a = ui.sel.a, p = a.parts[ui.sel.i];
  a.parts.push({ ...p, uid: nextUid++, name: p.name + ' twin', pos: [-p.pos[0], p.pos[1], p.pos[2]], quat: [p.quat[0], -p.quat[1], -p.quat[2], p.quat[3]], scale: [...p.scale], size: [...p.size], off: [-p.off[0], p.off[1], p.off[2]] }); snd.sfx('pop'); commit();
}
function meltPiece() {
  if (!ui.sel) return toast('Tap a piece first.'); const p = ui.sel.a.parts[ui.sel.i], base = geoOf(p); if (!base) return;
  p.geo = { pos: new Float32Array(base.pos), idx: base.idx }; const pos = p.geo.pos, nb = neighbors(p.geo.idx, pos.length / 3);
  for (let it = 0; it < 3; it++) { const src = pos.slice(); for (let i = 0; i < pos.length; i += 3) { const l = nb[i / 3]; if (!l.length) continue; let ax = 0, ay = 0, az = 0; for (const j of l) { ax += src[j * 3]; ay += src[j * 3 + 1]; az += src[j * 3 + 2]; } pos[i] += (ax / l.length - src[i]) * 0.5; pos[i + 1] += (ay / l.length - src[i + 1]) * 0.5; pos[i + 2] += (az / l.length - src[i + 2]) * 0.5; } }
  meshOf(p).update(); snd.sfx('splat'); commit();
}

// ---------- set and build tools ----------
function copyAt(a, dx, dz) { const c = cloneActor(a); c.id = nextUid++; c.parts.forEach(p => p.uid = nextUid++); const r = c.parts[0], g0 = groundH(r.pos[0], r.pos[2]); r.pos = [r.pos[0] + dx, r.pos[1] - g0 + groundH(r.pos[0] + dx, r.pos[2] + dz), r.pos[2] + dz]; S.actors.push(c); return c; }
const rowSel = needSel(a => { const f = V.sub(cam.target, eye()), right = Math.abs(f[0]) > Math.abs(f[2]) ? [0, -Math.sign(f[0])] : [Math.sign(f[2]) * -1, 0], step = ui.mode === 'build' ? 4 : 2; for (let k = 1; k <= 4; k++) copyAt(a, -right[0] * step * k, -right[1] * step * k); snd.sfx('tada'); commit(); });
const sprinkleSel = needSel(a => { for (let k = 0; k < 8; k++) { const ang = Math.random() * 6.283, d = 2 + Math.random() * 6, c = copyAt(a, Math.cos(ang) * d, Math.sin(ang) * d), r = c.parts[0], s = 0.7 + Math.random() * 0.7; r.quat = Q.mul(Q.axis(AY, Math.random() * 6.283), r.quat); const g = groundH(r.pos[0], r.pos[2]); r.pos[1] = g + (r.pos[1] - g) * s; r.scale = r.scale.map(v => v * s); } snd.sfx('tada'); commit(); });
function roomSheet() {
  const cols = ['Red', 'Orange', 'Yellow', 'Green', 'Teal', 'Blue', 'Purple', 'Pink', 'Brown', 'White'];
  openSheet('Pick a color for the room', [], g => cols.forEach(cn => item(g, '🏠', cn, () => {
    closeSheet(); const x = Math.round(cam.target[0]), z = Math.round(cam.target[2]), find = (k, n) => KIT[k].find(m => m.name === n);
    const put = (def, dx, dz, rot) => { const a = makeActor(def); a.prop = true; place(a, x + dx, z + dz, 1, rot || 0); S.actors.push(a); };
    put(find('floor', 'Brown Plank Floor'), 0, 0); put(find('wall', cn + ' Door Wall'), 0, 2); put(find('wall', cn + ' Window Wall'), 0, -2); put(find('wall', cn + ' Window Wall'), -2, 0, 90); put(find('wall', cn + ' Plain Wall'), 2, 0, 90);
    put(find('roof', (cn === 'Red' ? 'Brown' : 'Red') + ' Gable Roof'), 0, 0); snd.sfx('tada'); commit(); toast('One room, ready to move into!');
  }, { bg: KIT.wall.find(m => m.name === cn + ' Plain Wall').swatch })));
}
function gridCycle() { ui.gridStep = { 0.5: 1, 1: 2, 2: 0.5 }[ui.gridStep] || 1; ui.grid = true; savePrefs(); refresh(); toast('Grid steps: ' + { 0.5: 'small', 1: 'medium', 2: 'large' }[ui.gridStep]); }
const emptyMap = () => confirmBox('Remove every scenery piece from this place?', 'Yes, empty it', () => { S.actors = S.actors.filter(a => !a.prop); ui.sel = null; commit(); });
function randomMap() { loadMap(DATA.maps[(Math.random() * DATA.maps.length) | 0]); snd.sfx('whoosh'); commit(); toast(S.map.name + '!'); }
const flatGround = () => setTerrain(() => 0, S.map.ground);

// ---------- movies library, info, settings ----------
let movies = [];
function moviesSheet() {
  openSheet('My Movies', [], g => {
    item(g, '➕', 'Save this one', () => textBox('Save movie', 'Name for this movie', 'Movie ' + (movies.length + 1), '💾 Save', name => { movies.push({ name, snap: snapshot() }); idb.set('movies', movies); toast('Saved in My Movies.'); }));
    if (!movies.length) g.append(el('div', 'wide', 'Movies you save show up here. They stay on this device.'));
    movies.forEach((m, i) => {
      item(g, '🎬', m.name, () => confirmBox('Open ' + m.name + '? It replaces the movie on screen.', 'Yes, open it', () => { restore(m.snap); commit(); toast(m.name + ' is open.'); }), m.snap.frames[0] && m.snap.frames[0].thumb ? { bg: `linear-gradient(#0006,#0006),url(${m.snap.frames[0].thumb}) center/cover` } : {});
      item(g, '🗑️', 'Delete ' + m.name, () => confirmBox('Delete ' + m.name + ' for good?', 'Yes, delete it', () => { movies.splice(i, 1); idb.set('movies', movies); moviesSheet(); }));
    });
  });
}
function listSheet(title, rows) { openSheet(title, [], g => { const w = el('div', 'rows'); rows.forEach(([a, b]) => { const d = el('div'); d.append(el('span', '', a)); if (b != null) d.append(el('kbd', '', b)); w.append(d); }); g.append(w); }); }
const sceneInfo = () => listSheet('Scene info', [['Place', S.map.name], ['Models', S.actors.filter(a => !a.prop).length], ['Scenery pieces', S.actors.filter(a => a.prop).length], ['Clay pieces', S.actors.reduce((n, a) => n + a.parts.length, 0)],
  ['Triangles', Math.round(S.actors.reduce((n, a) => n + sizeOf(a), 0)).toLocaleString()], ['Pictures', S.frames.length], ['Movie length', (S.frames.length / S.speed).toFixed(1) + ' seconds'], ['Speed', S.speed + ' pictures a second']]);
const SHORTCUTS = [['Take a picture', 'R or Enter'], ['Play or stop', 'Space'], ['Play from this picture', 'Shift+Space'], ['Previous / next picture', ', and .'], ['Move the selected thing', 'Arrow keys'], ['Big steps / tiny steps', 'Shift / Alt + arrows'], ['Lift up / down', 'Page Up / Page Down'],
  ['Lift while dragging', 'Shift + drag'], ['Turn a quarter turn', 'T'], ['Delete', 'Delete'], ['Undo / redo', 'Ctrl+Z / Ctrl+Y'], ['Copy, paste, duplicate', 'Ctrl+C, Ctrl+V, Ctrl+D'], ['Save / open movie file', 'Ctrl+S / Ctrl+O'], ['Next / previous model', 'Tab / Shift+Tab'],
  ['Switch mode', '1 2 3 4 5 6'], ['Turn the camera', 'Drag empty space, or W A S D'], ['Slide the camera', 'Right-drag or middle-drag'], ['Zoom', 'Mouse wheel, + and -'], ['Reset camera / look at selection', 'Home / F'], ['Ghost / voice hints', 'G / M'], ['Save a still picture', 'P'], ['Close or let go', 'Esc']];
const toggle = (key, label) => () => { ui[key] = !ui[key]; savePrefs(); if (key === 'fast') resize(); refresh(); toast(label + (ui[key] ? ': on' : ': off')); };
function fullScreen() { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => toast('Full screen is not available here.')); } catch (e) { toast('Full screen is not available here.'); } }
let clip = null;
function pasteClip() { if (!clip) return toast('Copy a model first.'); const a = cloneActor(clip); a.id = nextUid++; a.parts.forEach(p => p.uid = nextUid++); delete a.locked; const r = a.parts[0], h = r.pos[1] - groundH(r.pos[0], r.pos[2]); r.pos = [cam.target[0], groundH(cam.target[0], cam.target[2]) + h, cam.target[2]]; addActor(a, true); }

// ---------- the extra buttons for each mode (More on phones, in the panel on PC) ----------
function extras(mode) {
  const a = (e, n, fn, on, key) => ({ e, n, fn, on, key }), t = (id, e, n) => ({ id, e, n, tool: 1 });
  if (mode === 'animate') return [a('🎞️', 'Demos', demoSheet), a('🕺', 'Moves', movesSheet), a('🧍', 'Poses', posesSheet), a('◀️', 'Prev', () => stepFrame(-1), 0, ','), a('▶', 'Next', () => stepFrame(1), 0, '.'), a('⏮️', 'First', () => stepFrame(-1e6)), a('⏭️', 'Last', () => stepFrame(1e6)),
    a('⏯️', 'From here', () => play({ from: Math.max(0, S.cur) }), 0, 'Shift+Space'), a('🔁', 'Loop', toggle('loop', 'Loop'), ui.loop), a('♻️', 'Retake', retake), a('⏸️', 'Hold', holdPic), a('✨', 'Magic +', magicSheet), a('🎥', 'Camera', camSheet),
    a('🔤', 'Title', () => card(false)), a('🏁', 'The End', () => card(true)), a('◀◀', 'Reverse', reverseFrames), a('🧹', 'Clear', clearFrames)];
  if (mode === 'adjust') return [a('🧍', 'Poses', posesSheet), a('🎲', 'Random pose', () => applyPreset(Object.keys(PRESETS)[(Math.random() * 6) | 0])), a('🪞', 'Mirror', mirrorPose), a('⬇️', 'Drop', dropSel), a('🧍‍♂️', 'Upright', uprightSel), a('👀', 'Face me', faceCam), a('🔒', 'Lock', lockSel), a('🔓', 'Unlock all', unlockAll), a('✏️', 'Rename', renameSel), a('📋', 'Models', modelsSheet)];
  if (mode === 'make') return [t('puff', '🎈', 'Puff'), t('eyedrop', '💉', 'Pick color'), a('🌈', 'Random', randomColors), a('🪞', 'Twin', mirrorPiece), a('🫠', 'Melt', meltPiece), a('⬇️', 'Drop', dropSel)];
  if (mode === 'set') return [a('🎲', 'Random', randomMap), a('🧹', 'Empty', emptyMap), a('➖', 'Flat', flatGround), a('🔒', 'Lock', lockSel), a('🔓', 'Unlock all', unlockAll)];
  if (mode === 'build') return [a('🏠', 'Room', roomSheet), a('➡️', 'Row', rowSel), a('🌱', 'Sprinkle', sprinkleSel), a('📐', 'Grid size', gridCycle), a('⏫', 'Storey up', () => nudge(0, 0, 3)), a('⏬', 'Storey down', () => nudge(0, 0, -3)), a('⬇️', 'Drop', dropSel), a('🔒', 'Lock', lockSel), a('🔓', 'Unlock all', unlockAll)];
  return [a('🎞️', 'Demos', demoSheet), a('📚', 'My Movies', moviesSheet), a('🎬', 'Film strip', filmStrip), a('📊', 'Scene info', sceneInfo), a('⚡', 'Fast mode', toggle('fast', 'Fast mode'), ui.fast), a('🔊', 'Voice hints', () => { ui.quiet = !ui.quiet; savePrefs(); refresh(); toast('Voice hints: ' + (ui.quiet ? 'off' : 'on')); }, !ui.quiet, 'M'),
    a('🖥️', 'Full screen', fullScreen), a('⌨️', 'Shortcuts', () => listSheet('Keyboard shortcuts', SHORTCUTS)), a('🆕', "What's new", () => listSheet("What's new (100 improvements)", WHATS_NEW.map((w, i) => [(i + 1) + '. ' + w])))];
}

// ---------- PC menus and right-click menu ----------
function closeMenus() { document.querySelectorAll('.menu.drop').forEach(m => m.remove()); document.querySelectorAll('#menubar .open').forEach(b => b.classList.remove('open')); $('#ctx').hidden = true; }
function fillMenu(m, items) { m.innerHTML = ''; for (const it of items) { if (!it) { m.append(el('hr')); continue; } const b = el('button', /^(Delete|New movie)/.test(it[0]) ? 'red' : '', `<span>${it[0]}</span>` + (it[2] ? `<kbd>${it[2]}</kbd>` : '')); b.disabled = !ui.sel && /^(Duplicate|Delete|Rename|Lock$|Drop to ground|Stand upright|Face camera|Reset pose|Look at|Copy$|Move for|Pose for|Adjust )/.test(it[0]); b.onclick = () => { closeMenus(); it[1](); }; m.append(b); } }
function buildMenus() {
  const add = (kind, title) => () => kitSheet(kind, title), cat = c => () => { ui.addCat = c; addSheet(); };
  const defs = {
    File: () => [['New movie', () => confirmBox('Start a new movie? (Undo brings the old one back.)', 'Yes, start fresh', newMovie)], ['Open movie file…', () => $('#fileMovie').click(), 'Ctrl+O'], ['Save movie file', saveMovie, 'Ctrl+S'], ['My Movies…', moviesSheet], null, ['Demo movies…', demoSheet], ['2D Studio', () => two.open()], null,
      ['Export video (MP4, AVI, FLV)…', exportSheet], ['Save picture', savePicture, 'P'], ['Save film strip', filmStrip], null, ['Export model for Blender', () => saveGLB(false)], ['Export scene for Blender', () => saveGLB(true)], ['Bring in a Blender file…', () => $('#fileGlb').click()]],
    Edit: () => [['Undo', undo, 'Ctrl+Z'], ['Redo', redo, 'Ctrl+Y'], null, ['Copy', () => { if (ui.sel) { clip = cloneActor(ui.sel.a); toast('Copied.'); } else toast('Tap a model first.'); }, 'Ctrl+C'], ['Paste', pasteClip, 'Ctrl+V'], ['Duplicate', copySel, 'Ctrl+D'], ['Delete', deleteSel, 'Del'], null,
      ['Rename…', renameSel], ['Lock', lockSel], ['Unlock all', unlockAll], ['Drop to ground', dropSel], ['Stand upright', uprightSel], ['Face camera', faceCam], ['Reset pose', resetPose], null, ['Models list…', modelsSheet, 'Tab']],
    View: () => [...Object.keys(SHOTS).map(n => [n + ' view', () => camShot(n)]), null, ['Reset camera', resetCam, 'Home'], ['Look at selection', lookAtSel, 'F'], null, [(ui.ghost ? '✓ ' : '') + 'Ghost of last picture', toggle('ghost', 'Ghost'), 'G'], [(ui.grid ? '✓ ' : '') + 'Snap to grid', toggle('grid', 'Grid')],
      [(ui.loop ? '✓ ' : '') + 'Loop playback', toggle('loop', 'Loop')], [(ui.fast ? '✓ ' : '') + 'Fast mode', toggle('fast', 'Fast mode')], [(ui.bigText ? '✓ ' : '') + 'Big text', () => { ui.bigText = !ui.bigText; savePrefs(); applyPrefs(); }], [(ui.lefty ? '✓ ' : '') + 'Left-handed', () => { ui.lefty = !ui.lefty; savePrefs(); applyPrefs(); }], null, ['Full screen', fullScreen], ['Scene info', sceneInfo]],
    Add: () => [['Model…', cat('People')], ['Spooky character…', cat('Spooky')], ['Puppet…', cat('Puppets')], ['Brick model…', cat('Bricks')], ['Surprise me', cat('🎲 Surprise')], ['Clay piece…', cat('Build')], ['From my Clay Box…', cat('Mine')], null,
      ['Prop…', add('prop', 'Props')], ['Wall…', add('wall', 'Walls')], ['Floor…', add('floor', 'Floors')], ['Ceiling…', add('ceiling', 'Ceilings')], ['Roof…', add('roof', 'Roofs')], ['Whole room…', roomSheet], null, ['Move for this character…', movesSheet], ['Pose for this character…', posesSheet], ['Words on this picture…', wordsSheet]],
    Help: () => [['Start page', startPage], ['About', aboutSheet], null, ['Show me how', startTut], ['Keyboard shortcuts', () => listSheet('Keyboard shortcuts', SHORTCUTS)], ["What's new", () => listSheet("What's new (100 improvements)", WHATS_NEW.map((w, i) => [(i + 1) + '. ' + w]))]],
  };
  const bar = $('#menubar');
  for (const name in defs) {
    const b = el('button', '', name); bar.append(b);
    const open = () => { closeMenus(); const m = el('div', 'menu drop'), r = b.getBoundingClientRect(); fillMenu(m, defs[name]()); m.style.left = r.left + 'px'; m.style.top = r.bottom + 2 + 'px'; document.body.append(m); b.classList.add('open'); };
    b.onclick = e => { e.stopPropagation(); b.classList.contains('open') ? closeMenus() : open(); }; b.onmouseenter = () => { if (document.querySelector('#menubar .open') && !b.classList.contains('open')) open(); };
  }
}
function contextMenu(a, x, y) {
  ui.sel = null; select(a, 0); const m = $('#ctx');
  fillMenu(m, [['Adjust ' + a.name, () => setMode('adjust')], ['Duplicate', copySel, 'Ctrl+D'], ['Face camera', faceCam], ['Drop to ground', dropSel], ['Stand upright', uprightSel], ['Look at it', lookAtSel, 'F'], ['Words…', () => { if (ui.mode !== 'animate') setMode('animate'); wordsSheet(); }], ['Rename…', renameSel], ['Lock', lockSel], null, ['Delete', deleteSel, 'Del']]);
  m.hidden = false; m.style.left = Math.min(x, innerWidth - 270) + 'px'; m.style.top = Math.min(y, innerHeight - m.offsetHeight - 8) + 'px';
}
window.addEventListener('pointerdown', e => { if (!e.target.closest('.menu') && !e.target.closest('#menubar')) closeMenus(); }, true);
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('dblclick', e => {
  if (ui.playing) return; const n = norm(e), h = pick(n.x, n.y);
  if (h.part && !h.part.a.locked) { ui.sel = null; select(h.part.a, 0); setMode('adjust'); } else if (h.ground) { cam.target = [h.ground.wp[0], h.ground.wp[1] + 1.2, h.ground.wp[2]]; dirty = true; }
});
window.addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const k = e.key.toLowerCase(), c = e.ctrlKey || e.metaKey, done = () => e.preventDefault();
  if (e.key === 'Escape') { escKey(); return; }
  if (modalOpen()) return;
  if (ui.playing) { if (e.key === ' ') { done(); stopPlay(); } return; }
  if (c && k === 'z') { done(); e.shiftKey ? redo() : undo(); } else if (c && k === 'y') { done(); redo(); }
  else if (c && k === 's') { done(); saveMovie(); } else if (c && k === 'o') { done(); $('#fileMovie').click(); } else if (c && k === 'd') { done(); copySel(); }
  else if (c && k === 'c') { if (ui.sel) { clip = cloneActor(ui.sel.a); toast('Copied.'); } } else if (c && k === 'v') pasteClip();
  else if (c || e.altKey) return;
  else if (e.key === ' ') { done(); e.shiftKey ? play({ from: Math.max(0, S.cur) }) : play(); }
  else if (/^[1-6]$/.test(e.key)) setMode(MODES[e.key - 1]);
  else if (e.key === 'Home') resetCam(); else if (k === 'f') lookAtSel();
  else if (e.key === ',' || e.key === '[') stepFrame(-1); else if (e.key === '.' || e.key === ']') stepFrame(1);
  else if (e.key === 'Tab') { done(); cycleSel(e.shiftKey ? -1 : 1); }
  else if (e.key === '+' || e.key === '=') { cam.dist = clamp(cam.dist * 0.87, 2.5, 45); dirty = true; } else if (e.key === '-') { cam.dist = clamp(cam.dist * 1.15, 2.5, 45); dirty = true; }
  else if (k === 'a' || k === 'd') { cam.th += k === 'a' ? -0.12 : 0.12; dirty = true; } else if (k === 'w' || k === 's') { cam.ph = clamp(cam.ph + (k === 'w' ? 0.08 : -0.08), 0.04, 1.45); dirty = true; }
  else if (k === 'g') toggle('ghost', 'Ghost')(); else if (k === 'm') { ui.quiet = !ui.quiet; savePrefs(); toast('Voice hints: ' + (ui.quiet ? 'off' : 'on')); } else if (k === 'p') savePicture();
});
$('#search').oninput = e => { const q = e.target.value.trim().toLowerCase(); document.querySelectorAll('#grid .it').forEach(b => { b.style.display = !q || b.textContent.toLowerCase().includes(q) ? '' : 'none'; }); };
$('#strip').addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); $('#strip').scrollLeft += e.deltaY; } }, { passive: false });
window.addEventListener('dragover', e => e.preventDefault());
window.addEventListener('drop', async e => { e.preventDefault(); const f = e.dataTransfer && e.dataTransfer.files[0]; if (!f) return; if (/\.glb$/i.test(f.name)) addGLB(await f.arrayBuffer(), f.name.replace(/\.\w+$/, '')); else if (/\.(clay|json)$/i.test(f.name)) openMovie(await f.text()); else toast('Drop a .glb model or a .clay movie file.'); });
window.addEventListener('error', e => { if (e.message && !/ResizeObserver/.test(e.message)) toast('Oops, something went wrong. Your work is saved. Try that again.'); });

// ====================== version 3: iPad-style interface, start page, pause menu, chat bubbles, export ======================
const fmtT = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const modalOpen = () => ['#sheet', '#alert', '#pause', '#start', '#splash', '#xprog', '#two'].some(s => !$(s).hidden);
function applyPrefs() { const h = document.documentElement.classList; h.toggle('bigtext', !!ui.bigText); h.toggle('lefty', !!ui.lefty); }
applyPrefs();
function alertBox(title, text, yes, onYes, o = {}) {
  $('#alTitle').textContent = title; $('#alText').textContent = text || ''; const inp = $('#textIn'), hasIn = o.value != null; inp.hidden = !hasIn; inp.value = o.value || '';
  $('#alYes').textContent = yes; $('#alYes').className = o.red ? 'red' : ''; $('#alert').classList.toggle('act', !!o.red); $('#alNo').textContent = o.no || 'Cancel';
  const close = () => { $('#alert').hidden = true; };
  $('#alYes').onclick = () => { const v = inp.value.trim(); if (hasIn && !v) return; close(); onYes(v); }; $('#alNo').onclick = () => { close(); o.onNo && o.onNo(); }; inp.onkeydown = e => { if (e.key === 'Enter') $('#alYes').click(); };
  $('#alert').hidden = false; alertBox.t = performance.now(); if (hasIn) setTimeout(() => { inp.focus(); inp.select(); }, 60);
}
function confirmBox(question, yes, fn) { closeSheet(); alertBox(question, '', yes.replace(/^Yes, /, '').replace(/^./, c => c.toUpperCase()), fn, { red: /remove|delete|empty|fresh/i.test(yes) }); }
function textBox(title, label, value, okLabel, fn) { closeSheet(); alertBox(title, label, okLabel.replace(/^\S+ /, ''), fn, { value: value || '' }); }
$('#alert').addEventListener('pointerdown', e => { if (e.target.id === 'alert' && performance.now() - alertBox.t > 400) $('#alert').hidden = true; });
function rowList(box, rows) {
  let L = null; box.innerHTML = '';
  for (const r of rows) {
    if (typeof r === 'string') { box.append(el('div', 'gh', r)); L = null; continue; }
    if (!L) { L = el('div', 'list'); box.append(L); }
    const [e, n, fn, o = {}] = r, b = el('button', (o.sw !== undefined ? 'sw2' + (o.sw ? ' on' : '') : '') + (o.red ? ' red' : '') + (o.go ? ' go' : ''), `<span>${e}</span><b>${n}${o.note ? `<small>${o.note}</small>` : ''}</b>`); b.onclick = fn; L.append(b);
  }
}
const moreSheet = X => openSheet('More', [], g => { const w = el('div'); w.style.gridColumn = '1/-1'; g.append(w); rowList(w, X.map(c => [c.e, c.n, () => { closeSheet(); if (c.tool) { ui.tool = c.id; refresh(); } else c.fn(); }, { sw: c.tool || typeof c.on !== 'boolean' ? undefined : c.on, go: c.tool && ui.tool === c.id, red: /^(Clear|Empty|Delete)/.test(c.n) }])); });

// ---------- hints, overlay controls on the scene ----------
const TOOLHINT = { move: 'Drag it, or use the arrows.', turn: 'Drag left or right to spin it.', tilt: 'Drag around it to tilt it.', squish: 'Drag up or down to squish it.', size: 'Drag up or down to resize it.', lift: 'Drag up or down to lift it.', push: 'Rub the clay to poke it in.', pull: 'Rub the clay to pull it out.', smooth: 'Rub the clay to smooth it.',
  pinch: 'Rub the clay to pinch it.', flat: 'Rub the clay to flatten it.', puff: 'Rub the clay to puff it up.', paint: 'Tap what you want to paint.', eyedrop: 'Tap a piece to pick up its color.', hill: 'Rub the ground to raise it.', hole: 'Rub the ground to dig.', level: 'Rub the ground to smooth it.' };
const MODE_NAME = { build: 'Build', make: 'Make', adjust: 'Adjust', set: 'Set', animate: 'Animate', share: 'Share' };
const TIPS = { build: 'Build: pick walls, floors and props. They snap to a grid.', make: 'Make: tap a piece, then drag, poke and paint it.', adjust: 'Adjust: pick any part, then use the sliders.', set: 'Set: pick a place, then change the sky, sun and weather.', share: 'Share: watch your movie and export it as a video.' };
function setHint() { $('#hint').innerHTML = `<b>${MODE_NAME[ui.mode]}</b><span>${ui.sel && ui.tool !== 'move' || /paint|eyedrop|hill|hole|level/.test(ui.tool) ? TOOLHINT[ui.tool] || HINT[ui.mode] : HINT[ui.mode]}</span>`; }
function infoLine() { $('#info').textContent = S.frames.length ? `Picture ${S.cur + 1} of ${S.frames.length} · ${(S.frames.length / S.speed).toFixed(1)} s` : ''; }
function modeTip(m) { if (tut.on || !TIPS[m]) return; ui.seen = ui.seen || {}; if (ui.seen[m]) return; ui.seen[m] = 1; savePrefs(); toast(TIPS[m]); }
function paintRanges() {
  document.querySelectorAll('input[type=range]').forEach(r => {
    const min = +r.min || 0, max = +r.max || 100, p = max > min ? (r.value - min) / (max - min) * 100 : 0; r.style.setProperty('--p', p + '%');
    const lab = r.closest('.slide'); if (lab) { let o = lab.querySelector('output'); if (!o) { o = el('output'); lab.insertBefore(o, r); } o.textContent = min < 0 ? (r.value > 0 ? '+' : '') + Math.round(r.value * 100) : Math.round(p) + '%'; }
  });
}
document.addEventListener('input', e => { if (e.target.type === 'range') paintRanges(); });
function uiOverlay() {
  const sel = ui.sel, sb = $('#selbar'); $('#pad').hidden = !sel; sb.hidden = !sel;
  if (sel) {
    sb.innerHTML = ''; sb.append(el('b', '', (sel.a.locked ? '🔒 ' : '') + sel.a.name + (sel.i ? ' · ' + sel.a.parts[sel.i].name : '')));
    for (const [e, n, fn] of [['🎛️', 'Adjust', () => setMode('adjust')], ['💬', 'Words', () => { if (ui.mode !== 'animate') setMode('animate'); wordsSheet(); }], ['⧉', 'Copy', copySel], ['🗑️', 'Delete', deleteSel], ['✕', 'Close', () => { ui.sel = null; refresh(); }]]) { const b = el('button', '', e); b.title = n; b.setAttribute('aria-label', n); b.onclick = fn; sb.append(b); }
  }
  $('#empty').hidden = S.actors.some(a => !a.prop) || tut.on || S.frames.length > 0 || !/animate|make|adjust/.test(ui.mode);
  const sc = $('#scrub'), n = S.frames.length; sc.max = Math.max(0, n - 1); sc.value = Math.max(0, S.cur); sc.disabled = n < 2; $('#count').textContent = n ? `${S.cur + 1} / ${n}` : '0 / 0';
  for (const [id, k] of [['#undo', hi], ['#redo', hist.length - 1 - hi]]) { const b = $(id); let s = b.querySelector('small'); if (!s) { s = el('small'); b.append(s); } s.textContent = k > 0 ? k : ''; }
  $('#pad .st').textContent = ui.padBig ? '4×' : '1×'; paintRanges();
}
let padT = 0;
const padDo = k => { const s = stepSize() * (ui.padBig ? 4 : 1); if (k === 'up') nudge(0, s); else if (k === 'down') nudge(0, -s); else if (k === 'left') nudge(-s, 0); else if (k === 'right') nudge(s, 0); else if (k === 'hi') nudge(0, 0, 0.25); else if (k === 'lo') nudge(0, 0, -0.25); };
$('#pad').addEventListener('pointerdown', e => {
  const b = e.target.closest('button'); if (!b) return; const k = b.dataset.p; clearInterval(padT);
  if (k === 'turn') return turn90(); if (k === 'snap') return snap(); if (k === 'step') { ui.padBig = !ui.padBig; return uiOverlay(); }
  padDo(k); let wait = 3; padT = setInterval(() => { if (wait-- <= 0) padDo(k); }, 110);
});
for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $('#pad').addEventListener(ev, () => clearInterval(padT));
$('#zoom').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.z === 'home') resetCam(); else { cam.dist = clamp(cam.dist * (b.dataset.z === 'in' ? 0.82 : 1.22), 2.5, 45); dirty = true; } });
$('#emptyAdd').onclick = () => addSheet();
$('#playBig').onclick = () => play();
$('#scrub').oninput = e => { if (S.frames.length) gotoFrame(+e.target.value); };
$('#count').onclick = $('#info').onclick = () => { const n = S.frames.length; if (n) alertBox('Jump to a picture', 'Type a number from 1 to ' + n + '.', 'Go', v => gotoFrame(clamp(parseInt(v, 10) || 1, 1, n) - 1), { value: String(S.cur + 1) }); };
document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('button') && navigator.vibrate) try { navigator.vibrate(8); } catch (err) { } }, true);
{ let y0 = null; const hd = document.querySelector('.box header'); hd.addEventListener('pointerdown', e => { y0 = e.clientY; }); window.addEventListener('pointerup', e => { if (y0 != null && e.clientY - y0 > 50 && !$('#sheet').hidden) closeSheet(); y0 = null; }); }
$('#search').oninput = () => {
  const q = $('#search').value.trim().toLowerCase(), g = $('#grid'); let n = 0;
  g.querySelectorAll('.it').forEach(b => { const ok = !q || b.textContent.toLowerCase().includes(q); b.style.display = ok ? '' : 'none'; if (ok) n++; });
  let m = g.querySelector('.nomatch'); if (!n && q) { if (!m) { m = el('div', 'wide plain nomatch', 'Nothing found. Try another word.'); g.append(m); } } else if (m) m.remove();
};
$('#search').onkeydown = e => { if (e.key === 'Enter') { const b = [...document.querySelectorAll('#grid .it')].find(x => x.style.display !== 'none'); if (b) b.click(); } };

// ---------- chat bubbles: any number on one picture ----------
const getBubs = f => [...(f.text ? [{ text: f.text, tuid: f.tuid || null, bstyle: f.bstyle || 'say' }] : []), ...(f.bubs || [])];
const withBubs = (f, list) => { const [a, ...rest] = list; return { ...f, text: a ? a.text : null, tuid: a ? a.tuid : null, bstyle: a ? a.bstyle : null, bubs: rest.length ? rest : undefined }; };
function drawBubble(f) {
  let list = f ? getBubs(f) : []; const pv = ui.preview; if (pv) list = [...list.filter(b => b.tuid !== pv.tuid), pv];
  const asp = canvas.width / canvas.height, placed = []; let stack = 0;
  for (const b of list) {
    const st = b.bstyle || 'say'; let w = st === 'caption' ? Math.min(0.9, 0.5 / asp + 0.4) : st === 'title' ? Math.min(0.86, 0.8 / asp + 0.2) : Math.min(0.62, 0.42 / asp + 0.1), h = (w *= /say|think|shout/.test(st) ? ui.bubScale || 1 : 1) * (288 / 512) * asp, x = 0.5, y = 0.06 + h / 2;
    if (st === 'caption') { h *= 0.5; y = 1 - h / 2 - 0.03; } else if (st === 'title') y = 0.45;
    else { const who = b.tuid && S.actors.find(a => a.parts[0].uid === b.tuid); if (who) { const r = who.parts[0], top = R.project([r.pos[0], r.pos[1] + 2.5 * r.scale[1], r.pos[2]]); x = clamp(top[0], w / 2 + 0.01, 1 - w / 2 - 0.01); y = clamp(top[1] - h / 2, h / 2 + 0.01, 1 - h / 2); } else y += (stack++) * h * 0.9; }
    for (const q of placed) if (Math.abs(x - q[0]) < w * 0.92 && Math.abs(y - q[1]) < h * 0.92) y = q[1] - h * 0.95 > h / 2 ? q[1] - h * 0.95 : q[1] + h * 0.95;
    placed.push([x, y]); R.overlay(bubbleTex(b.text, st), x, y, w, h);
  }
}
function wordsSheet() {
  const f0 = S.frames[S.cur]; if (!f0) return toast('Take a picture first. Then add words to it.');
  const tuid = ui.sel ? ui.sel.a.parts[0].uid : null, mine = getBubs(f0).find(b => b.tuid === tuid), nameOf = id => { const a = id && S.actors.find(q => q.parts[0].uid === id); return a ? a.name : 'Top of the picture'; };
  let style = mine && mine.bstyle !== 'title' ? mine.bstyle : 'say', hold = 1, text = mine ? mine.text : '';
  const put = (i, t, id = tuid) => { const fr = S.frames[i], rest = getBubs(fr).filter(b => b.tuid !== id); S.frames[i] = withBubs(fr, t ? [...rest, { text: t, tuid: id, bstyle: style }] : rest); };
  const apply = t => { for (let i = S.cur; i < Math.min(S.frames.length, S.cur + hold); i++) put(i, t); ui.preview = null; closeSheet(); commit(); };
  const show = () => openSheet('Words for picture ' + (S.cur + 1), [], g => {
    const w = el('div', 'wide', `<label for="bubbleText">What ${ui.sel ? ui.sel.a.name + ' says' : 'the words say'}</label>`), inp = el('input'); inp.id = 'bubbleText'; inp.type = 'text'; inp.maxLength = 90; inp.value = text; inp.autocomplete = 'off';
    const live = () => { text = inp.value; ui.preview = text.trim() ? { text: text.trim(), tuid, bstyle: style } : null; dirty = true; };
    inp.oninput = live; inp.onkeydown = e => { if (e.key === 'Enter') apply(inp.value.trim()); };
    const ok = el('button', 'big', 'Add words'); ok.onclick = () => apply(inp.value.trim()); w.append(inp, ok); g.append(w); live();
    g.append(el('div', 'wide', 'Bubble style')); BSTYLES.forEach(([id, e, n]) => item(g, e, n, () => { style = id; show(); }, { on: style === id }));
    g.append(el('div', 'wide', 'How long')); [[1, '1️⃣', 'This picture'], [S.speed, '⏱️', '1 second'], [S.speed * 2, '⏱️', '2 seconds'], [99999, '♾️', 'Rest of movie']].forEach(([n, e, l]) => item(g, e, l, () => { hold = n; show(); }, { on: hold === n }));
    const all = getBubs(S.frames[S.cur]); if (all.length) {
      g.append(el('div', 'wide', 'Bubbles on this picture')); const box = el('div'); box.style.gridColumn = '1/-1'; g.append(box);
      rowList(box, all.map(b => ['🗑️', b.text, () => { put(S.cur, '', b.tuid); ui.preview = null; commit(); show(); }, { note: nameOf(b.tuid), red: 1 }]));
    }
    if (!ui.sel) g.append(el('div', 'wide plain', 'Tip: tap a model first and its bubble follows it. Each model can have its own bubble.'));
    setTimeout(() => inp.focus(), 50);
  });
  show();
}

// ---------- pause menu, start page, splash ----------
const SETTINGS = [['quiet', '🔊', 'Voice hints', 1], ['loop', '🔁', 'Loop playback'], ['ghost', '👻', 'Ghost of last picture'], ['grid', '#️⃣', 'Snap to grid'], ['fast', '⚡', 'Fast mode'], ['bigText', '🔠', 'Big text'], ['lefty', '🫲', 'Left-handed'], ['noStart', '🏠', 'Show start page', 1]];
const settingRows = (keys, again) => SETTINGS.filter(s => keys.includes(s[0])).map(([k, e, n, inv]) => [e, n, () => { ui[k] = !ui[k]; savePrefs(); applyPrefs(); if (k === 'fast') resize(); refresh(); again(); }, { sw: inv ? !ui[k] : !!ui[k] }]);
function pausePlay() { if (!ui.playing || playS.paused || playS.record) return; playS.paused = performance.now(); snd.music('none'); snd.stopVoice(); openPause(); }
function resumePlay() { if (ui.playing && playS.paused) { playS.t0 += performance.now() - playS.paused; playS.paused = 0; snd.music(S.music); } }
function closePause(keepPaused) { $('#pause').hidden = true; if (!keepPaused) resumePlay(); }
function openPause() {
  const playing = ui.playing, act = fn => () => { $('#pause').hidden = true; if (ui.playing) stopPlay(); fn(); };
  $('#pauseTitle').textContent = playing ? 'Paused' : 'Menu';
  rowList($('#pauseList'), [
    ...(playing ? [['▶️', 'Resume', () => closePause(), { go: 1 }], ['⏮️', 'Start over', () => { closePause(true); playS.t0 = performance.now(); playS.last = -1; playS.paused = 0; snd.music(S.music); }], ['⏹️', 'Stop', act(() => { })]] : [['▶️', 'Play movie', act(() => play()), { go: 1 }]]),
    'Movie', ['🏠', 'Start page', act(startPage)], ['✏️', '2D Studio', act(() => two.open())], ['🎞️', 'Demo movies', act(demoSheet)], ['📚', 'My Movies', act(moviesSheet)], ['💾', 'Save movie file', act(saveMovie)], ['📤', 'Export video', act(exportSheet)],
    'Settings', ...settingRows(['quiet', 'loop', 'ghost', 'grid', 'fast', 'bigText', 'lefty'], openPause), ['💬', 'Bubble size: ' + ({ 0.8: 'Small', 1.25: 'Large' }[ui.bubScale] || 'Normal'), () => { ui.bubScale = { 1: 1.25, 1.25: 0.8, 0.8: 1 }[ui.bubScale || 1]; savePrefs(); dirty = true; openPause(); }],
    'Help', ['❓', 'Show me how', act(startTut)], ['⌨️', 'Keyboard shortcuts', act(() => listSheet('Keyboard shortcuts', SHORTCUTS))], ['🆕', "What's new", act(whatsNew)], ['ℹ️', 'About', act(aboutSheet)],
  ]);
  $('#pause').hidden = false; openPause.t = performance.now();
}
$('#pause').addEventListener('pointerdown', e => { if (e.target.id === 'pause' && performance.now() - openPause.t > 400) closePause(); });
canvas.addEventListener('click', () => { if (ui.playing && document.body.classList.contains('watch')) pausePlay(); });
$('#menuBtn').onclick = openPause; $('#pauseBtn').onclick = pausePlay; $('#homeBtn').onclick = () => startPage();
const whatsNew = () => listSheet(`What's new (${WHATS_NEW_V4.length} in version 4)`, WHATS_NEW_V4.map((w, i) => [(i + 1) + '. ' + w]));
const aboutSheet = () => listSheet('About Clay Studio', [['Version', '4'], ['Stock models', DATA.models.length], ['Spooky characters', SPOOKY.length], ['Puppets', PUPPETS.length], ['Brick models', BRICKS.length], ['Props', KIT.prop.length], ['Walls, floors, ceilings, roofs', '100 each'], ['Terrains and skies', '100 each'], ['Places', DATA.maps.length], ['Demo movies', DEMOS.length], ['2D Studio items', two.LIB.length], ['2D demos', two.SCRIPTS.length + ' scenes and one for every item'], ['Made of', 'clay, mostly']]);
function startPage() {
  if (ui.playing) stopPlay(); if (tut.on) endTut(); closeSheet();
  const has = S.frames.length || S.actors.some(a => !a.prop), box = $('#startList'), go = fn => () => { $('#start').hidden = true; fn && fn(); }, th = (S.frames.find(f => f.thumb) || {}).thumb;
  box.innerHTML = '';
  if (has) { const c = el('button', '', `${th ? `<img src="${th}" alt="">` : ''}<div><b>Continue</b><span>${S.frames.length ? S.frames.length + ' pictures · ' + fmtT(S.frames.length / S.speed) : 'Your scene is waiting'} · ${S.map.name}</span></div>`); c.id = 'cont'; c.onclick = go(); box.append(c); }
  const rest = el('div'); box.append(rest);
  const fresh = () => { newMovie(); $('#start').hidden = true; if (!flag.get('clay.tut')) startTut(); };
  rowList(rest, ['Start', ['🆕', 'New movie', () => has ? alertBox('Start a new movie?', 'Your current movie is replaced. Save it in My Movies first if you want to keep it.', 'New movie', fresh, { red: 1 }) : fresh(), { go: !has }], ['▶️', 'Play a demo', () => demoSheet(), { note: DEMOS.length + ' ready-made movies' }], ['✏️', '2D Studio', () => { $('#start').hidden = true; two.open(); }, { note: '1000 stick figures, animals, cars, props and backgrounds' }], ['📚', 'My Movies', moviesSheet, { note: movies.length ? movies.length + ' saved' : 'Nothing saved yet' }], ['❓', 'Show me how', go(startTut), { note: 'A 5-step lesson' }],
    'Settings', ...settingRows(['quiet', 'bigText', 'lefty', 'fast', 'noStart'], startPage), 'More', ['🆕', "What's new", whatsNew], ['ℹ️', 'About', aboutSheet]]);
  $('#start').hidden = false;
}
function splash() {
  const s = $('#splash'), done = () => { if (s.hidden) return; s.classList.add('out'); setTimeout(() => { s.hidden = true; s.classList.remove('out'); }, 360); };
  if (ui.noStart) { if (!flag.get('clay.tut') && !S.frames.length) startTut(); return; }
  startPage(); s.hidden = false; s.onclick = done; setTimeout(done, matchMedia('(prefers-reduced-motion: reduce)').matches ? 700 : 2100);
}
function escKey() {
  if (!$('#two').hidden) return;
  closeMenus(); if (!$('#splash').hidden) return $('#splash').click(); if (!$('#alert').hidden) return void ($('#alert').hidden = true); if (!$('#pause').hidden) return closePause(); if (!$('#sheet').hidden) return closeSheet();
  if (!$('#start').hidden) { if (S.map) $('#start').hidden = true; return; } if (ui.playing) return pausePlay(); if (ui.sel) { ui.sel = null; return refresh(); } openPause();
}

// ---------- demos: play or edit ----------
function demoSheet() {
  const kind = demoSheet.kind || 'All', n = k => DEMOS.filter(d => k === 'All' || (k === 'Stories') === (d.kind === 'story')).length;
  openSheet('Demo movies', ['All', 'Stories', 'Nature'].map(k => [k + ' ' + n(k), k === kind, () => { demoSheet.kind = k; demoSheet(); }]), g => DEMOS.filter(d => kind === 'All' || (kind === 'Stories') === (d.kind === 'story')).forEach(d => {
    const m = DATA.maps[d.map - 1], open = playIt => () => busy('Building ' + d.name + '…', () => loadDemo(d)).then(() => { $('#start').hidden = true; if (playIt) play(); });
    item(g, d.emoji, `${d.name}<small>${d.kind === 'story' ? 'Story' : 'Nature'} · ${fmtT(DEMO_SECONDS)}</small>`, () => { closeSheet(); alertBox(d.name, 'Watch it now, or open it so you can change it? It replaces the movie on screen.', '▶ Play', open(true), { no: '✏️ Edit', onNo: open(false) }); }, { bg: `url(thumbs/demos/${DEMOS.indexOf(d)}.jpg) center/cover no-repeat,linear-gradient(${m.skyTop} 0 20%,${m.skyBot} 58%,${m.ground} 58%)`, cls: 'pic shot' });
  }));
}

// ---------- export: MP4 (browser recorder), AVI (Motion JPEG), FLV (Screen Video) ----------
let xStop = false; $('#xCancel').onclick = () => { xStop = true; };
async function renderFrames(maxSide, each) {
  const keep = { pose: capturePose(), cam: camState(), cur: S.cur, sel: ui.sel }, k = Math.min(1, maxSide / Math.max(canvas.width, canvas.height));
  const w = Math.max(16, Math.round(canvas.width * k / 2) * 2), h = Math.max(16, Math.round(canvas.height * k / 2) * 2), cv = el('canvas'); cv.width = w; cv.height = h; const cx = cv.getContext('2d', { willReadFrequently: true });
  xStop = false; $('#xprog').hidden = false; ui.sel = null; const n = S.frames.length;
  try {
    for (let i = 0; i < n; i++) {
      if (xStop) return null; const f = S.frames[i]; applyPose(f.pose); Object.assign(cam, f.cam, { target: [...f.cam.target] }); S.cur = i; seedNow = i + 1; draw(true); cx.drawImage(canvas, 0, 0, w, h); await each(cv, cx, i);
      const p = Math.round((i + 1) / n * 100); $('#xprog .bar i').style.width = p + '%'; $('#xText').textContent = `Making your video… ${p}%`; if (i % 3 === 0) await sleep(0);
    }
    return { w, h };
  } finally { seedNow = 0; S.cur = keep.cur; applyPose(keep.pose); Object.assign(cam, keep.cam); ui.sel = keep.sel; $('#xprog').hidden = true; refresh(); }
}
function buildAVI(frames, w, h, fps) {
  const n = frames.length, maxSz = frames.reduce((m, f) => Math.max(m, f.length), 0); let movi = 4; for (const f of frames) movi += 8 + f.length + (f.length & 1);
  const strl = 4 + 8 + 56 + 8 + 40, hdrl = 4 + 8 + 56 + 8 + strl, total = 4 + 8 + hdrl + 8 + movi + 8 + 16 * n, buf = new Uint8Array(8 + total), dv = new DataView(buf.buffer); let o = 0;
  const s = t => { for (let i = 0; i < 4; i++) buf[o++] = t.charCodeAt(i); }, u32 = v => { dv.setUint32(o, v >>> 0, true); o += 4; }, u16 = v => { dv.setUint16(o, v, true); o += 2; };
  s('RIFF'); u32(total); s('AVI '); s('LIST'); u32(hdrl); s('hdrl');
  s('avih'); u32(56); u32(Math.round(1e6 / fps)); u32(maxSz * fps); u32(0); u32(0x10); u32(n); u32(0); u32(1); u32(maxSz); u32(w); u32(h); u32(0); u32(0); u32(0); u32(0);
  s('LIST'); u32(strl); s('strl');
  s('strh'); u32(56); s('vids'); s('MJPG'); u32(0); u16(0); u16(0); u32(0); u32(1); u32(fps); u32(0); u32(n); u32(maxSz); u32(0xFFFFFFFF); u32(0); u16(0); u16(0); u16(w); u16(h);
  s('strf'); u32(40); u32(40); u32(w); u32(h); u16(1); u16(24); s('MJPG'); u32(w * h * 3); u32(0); u32(0); u32(0); u32(0);
  s('LIST'); u32(movi); const moviAt = o; s('movi'); const offs = [];
  for (const f of frames) { offs.push(o - moviAt); s('00dc'); u32(f.length); buf.set(f, o); o += f.length + (f.length & 1); }
  s('idx1'); u32(16 * n); frames.forEach((f, i) => { s('00dc'); u32(0x10); u32(offs[i]); u32(f.length); });
  return buf;
}
async function zlib(u8) { const cs = new CompressionStream('deflate'), w = cs.writable.getWriter(); w.write(u8); w.close(); return new Uint8Array(await new Response(cs.readable).arrayBuffer()); }
async function flvFrame(cv, cx) { // one Screen Video key frame
  const w = cv.width, h = cv.height, px = cx.getImageData(0, 0, w, h).data, BS = 128, jobs = [], hd = new Uint8Array(5), bcode = BS / 16 - 1;
  hd[0] = 0x13; hd[1] = (bcode << 4) | (w >> 8); hd[2] = w & 255; hd[3] = (bcode << 4) | (h >> 8); hd[4] = h & 255;
  for (let by = 0; by * BS < h; by++) for (let bx = 0; bx * BS < w; bx++) {
    const x0 = bx * BS, bw = Math.min(BS, w - x0), yEnd = h - by * BS, bh = Math.min(BS, yEnd), raw = new Uint8Array(bw * bh * 3); let k = 0;
    for (let y = yEnd - 1; y >= yEnd - bh; y--) for (let x = x0; x < x0 + bw; x++) { const p = (y * w + x) * 4; raw[k++] = px[p + 2]; raw[k++] = px[p + 1]; raw[k++] = px[p]; }
    jobs.push(zlib(raw));
  }
  const parts = [hd]; for (const z of await Promise.all(jobs)) { parts.push(new Uint8Array([z.length >> 8, z.length & 255]), z); }
  return parts;
}
function buildFLV(tags, fps) {
  const out = [new Uint8Array([0x46, 0x4C, 0x56, 1, 1, 0, 0, 0, 9, 0, 0, 0, 0])];
  tags.forEach((parts, i) => { const size = parts.reduce((n, p) => n + p.length, 0), ts = Math.round(i * 1000 / fps), hd = new Uint8Array(11), tail = new Uint8Array(4);
    hd[0] = 9; hd[1] = size >> 16; hd[2] = (size >> 8) & 255; hd[3] = size & 255; hd[4] = (ts >> 16) & 255; hd[5] = (ts >> 8) & 255; hd[6] = ts & 255; hd[7] = (ts >> 24) & 255;
    new DataView(tail.buffer).setUint32(0, size + 11); out.push(hd, ...parts, tail); });
  return out;
}
const mb = b => (b.size / 1048576).toFixed(1) + ' MB';
function videoDone(blob, name, note) { window.clay.lastExport = blob; const d = el('div', 'wide plain', `Your video is ready: <b>${name}</b> (${mb(blob)}).<br>${note}`); showResult('Your video', d, blob, name); }
async function exportAVI() {
  if (!S.frames.length) return toast('Make a movie first. Go to Animate.'); const jpgs = [];
  const r = await renderFrames(ui.xSize || 720, async cv => { const b = await new Promise(res => cv.toBlob(res, 'image/jpeg', 0.86)); jpgs.push(new Uint8Array(await b.arrayBuffer())); });
  if (!r) return toast('Export stopped.'); videoDone(new Blob([buildAVI(jpgs, r.w, r.h, S.speed)], { type: 'video/x-msvideo' }), 'clay-movie.avi', 'AVI opens in VLC, Windows Media Player and most video editors. It has no sound.');
}
async function exportFLV() {
  if (!S.frames.length) return toast('Make a movie first. Go to Animate.'); if (!window.CompressionStream) return toast('This browser cannot make FLV files. Try Chrome or Edge.'); const tags = [];
  const r = await renderFrames(480, async (cv, cx) => { tags.push(await flvFrame(cv, cx)); });
  if (!r) return toast('Export stopped.'); videoDone(new Blob(buildFLV(tags, S.speed), { type: 'video/x-flv' }), 'clay-movie.flv', 'FLV opens in VLC and other players that read Flash video. It has no sound.');
}
function exportSheet() {
  openSheet('Export video', [], g => {
    const box = el('div'); box.style.gridColumn = '1/-1'; g.append(box); const go = fn => () => { closeSheet(); fn(); };
    const mp4 = window.MediaRecorder && ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4'].some(m => MediaRecorder.isTypeSupported(m));
    rowList(box, ['Video', ['🎞️', 'MP4', go(saveVideo), { note: mp4 ? 'Best for sharing. Has sound. Plays everywhere.' : 'This browser records WebM instead of MP4. Use Chrome, Edge or Safari for MP4.' }], ['📼', 'AVI', go(exportAVI), { note: 'Motion JPEG, up to 720p. No sound. Good for video editors.' }], ['⚡', 'FLV', go(exportFLV), { note: 'Flash video (Screen Video), up to 480p. No sound.' }],
      'Video size (long side)', ...[[480, 'Small'], [720, 'Medium'], [1080, 'Large']].map(([n, l]) => ['📐', `${l} · ${n}`, () => { ui.xSize = n; savePrefs(); exportSheet(); }, { sw: (ui.xSize || 720) === n, note: (() => { const k = Math.min(1, n / Math.max(canvas.width, canvas.height)); return Math.round(canvas.width * k / 2) * 2 + ' x ' + Math.round(canvas.height * k / 2) * 2 + ' for this screen'; })() }]),
      'Pictures', ['🖼️', 'One picture (PNG)', go(savePicture)], ['🎬', 'Film strip (PNG)', go(filmStrip), { note: 'Up to 24 moments in one image' }], 'Other', ['🌍', 'Whole scene for Blender (GLB)', go(() => saveGLB(true)), { note: 'Includes the movie as an animation' }]]);
    g.append(el('div', 'wide plain', S.frames.length ? `${S.frames.length} pictures · ${fmtT(S.frames.length / S.speed)} at ${S.speed} pictures a second` : 'There are no pictures yet. Go to Animate first.'));
  });
}

const two = initTwo({ $, el, clamp, sleep, openSheet, closeSheet, item, rowList, alertBox, toast, idb, snd, COLORS, listSheet, showResult, buildAVI, flvFrame, buildFLV, SFX, MUSIC, onClose: () => { if (S.map) startPage(); } });
// ---------- tutorial ----------
const tut = { on: false, step: 0, timer: 0 };
const STEPS = [
  { t: 'Pick a clay friend!', target: () => $('#grid .it'), ev: 'added', before: () => { ui.addCat = 'People'; addSheet(); } },
  { t: 'Tap the red button. It takes a picture!', target: () => $('#snap'), ev: 'snap' },
  { t: 'Now drag your friend to a new spot.', target: () => canvas, ev: 'moved' },
  { t: 'Take one more picture!', target: () => $('#snap'), ev: 'snap' },
  { t: 'Tap Magic. It fills in the moves!', target: () => $('#tools [data-n="Magic"]'), ev: 'magic' },
];
function tutStep() {
  const s = STEPS[tut.step], b = $('#bubble');
  if (!s) {
    $('#hand').style.display = 'none'; b.innerHTML = 'You made a movie! 🎉<br><button id="tutOk">Yay!</button>'; say('You made a movie!'); play();
    $('#tutOk').onclick = endTut; return;
  }
  s.before && s.before(); b.innerHTML = `<small>Step ${tut.step + 1} of ${STEPS.length}</small>${s.t}<br><button id="tutSkip">Skip</button>`; $('#tutSkip').onclick = endTut; say(s.t);
  once(s.ev, () => { if (!tut.on) return; tut.step++; setTimeout(tutStep, 350); });
}
function tutHand() { if (!tut.on) return; const s = STEPS[tut.step], t = s && s.target(); if (t) { const r = t.getBoundingClientRect(), h = $('#hand'); h.style.display = ''; h.style.left = r.left + r.width / 2 + 'px'; h.style.top = r.top + r.height / 2 + 'px'; } }
function startTut() {
  if (ui.playing) stopPlay(); closeSheet(); if (ui.mode !== 'animate') setMode('animate');
  for (const k in listeners) listeners[k] = []; tut.on = true; tut.step = 0; $('#tut').hidden = false; clearInterval(tut.timer); tut.timer = setInterval(tutHand, 250); tutStep(); tutHand();
}
function endTut() { tut.on = false; $('#tut').hidden = true; clearInterval(tut.timer); flag.set('clay.tut', '1'); try { speechSynthesis.cancel(); } catch (e) { } if (ui.playing) stopPlay(); }

// ---------- wiring ----------
$('#undo').onclick = undo; $('#redo').onclick = redo; $('#add').onclick = addSheet; $('#help').onclick = startTut; $('#snap').onclick = snap; $('#stop').onclick = stopPlay;
$('#sheetClose').onclick = closeSheet; $('#sheet').addEventListener('pointerdown', e => { if (e.target.id === 'sheet') closeSheet(); });
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => setMode(b.dataset.m));
$('#fileGlb').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (f) addGLB(await f.arrayBuffer(), f.name.replace(/\.\w+$/, '')); };
$('#fileMovie').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (f) openMovie(await f.text()); };
new ResizeObserver(resize).observe(canvas); window.addEventListener('resize', resize);
document.addEventListener('gesturestart', e => e.preventDefault());

function loop(now) {
  requestAnimationFrame(loop);
  if (ui.playing) { tickPlay(now); dirty = true; }
  const ws = Math.floor(now / 83); if (S.map && S.map.weather !== 'none' && ws !== loop.w) { loop.w = ws; weatherT = ws / 12; dirty = true; }
  if (dirty && S.map) { dirty = false; draw(); if (rec2) rec2.cx.drawImage(canvas, 0, 0, rec2.c.width, rec2.c.height); }
}

async function init() {
  const get = async u => { try { const r = await fetch(u, { cache: 'no-cache' }); return r.ok ? r : null; } catch (e) { return null; } };
  DATA.models = await (await get('data/models.json')).json(); DATA.maps = await (await get('data/maps.json')).json(); expandKit(await (await get('data/kit.json')).json());
  const man = await get('assets/manifest.json');
  if (man) try { // Blender-built models replace the built-in stand-ins
    const list = (await man.json()).models || {};
    await Promise.all(Object.entries(list).map(async ([name, url]) => { const r = await get(url); if (!r) return; try { const a = importGLB(await r.arrayBuffer()); if (a.length === 1) STOCK_GLB[name] = a[0].parts; } catch (e) { } }));
  } catch (e) { }
  await idb.open(); box = (await idb.get('box')) || []; myMaps = (await idb.get('maps')) || []; movies = (await idb.get('movies')) || [];
  const saved = await idb.get('project');
  resize();
  if (saved && saved.map) { try { restore(saved); } catch (e) { S.actors = []; S.frames = []; S.cur = -1; loadMap(DATA.maps[0]); } } else loadMap(DATA.maps[0]);
  hist = [snapshot()]; hi = 0; refresh(); $('#load').remove(); requestAnimationFrame(loop);
  if (PC) buildMenus();
  if (flag.get('clay.nostart')) { if (!flag.get('clay.tut') && !S.frames.length) startTut(); } else splash();
  if ('serviceWorker' in navigator && /^https:|^http:\/\/(localhost|127\.)/.test(location.href)) try { navigator.serviceWorker.register('sw.js').catch(() => { }); } catch (e) { }
}
window.clay = { __glb: a => exportGLB(a, geoOf), __draw: () => draw(), __finish: () => gl.finish(), S, ui, cam, snap, magic, play, stopPlay, setMode, addActor, makeActor, loadMap, commit, undo, redo, saveVideo, saveGLB, saveMovie, openMovie, addGLB, pick, KIT, SPOOKY, PUPPETS, DEMOS, WHATS_NEW, WHATS_NEW_V2, BRICKS, two, exportAVI, exportFLV, exportSheet, pausePlay, startPage, openPause, gotoFrame, loadDemo, insertMove, applyPreset, extras, rigOf, nudge, addKit, setTerrain, T_SHAPES, SKY100, get DATA() { return DATA; }, get stock() { return STOCK_GLB; } };
init().catch(e => { console.error(e); const l = $('#load'); if (l) l.textContent = 'Something went wrong. Close this and open it again.'; });
