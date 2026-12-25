/* Pew!-Pew! 4K - the game. Produced by Jack Orville Rose Jr.
   Rules, battlers, arenas, AI, modes and sound come from Pew!-Pew! 4.0; the drawing is now done in 3D by gfx/view.js.
   This file owns the 2D layer on top: menus, scoreboard, bars and touch controls. */
import { raceScenes } from './race/ui.js';
export function boot(view) {
'use strict';

/* =====================================================================
   1. CONSTANTS, UTILITIES, EVENT BUS, TWEENS, SAVE SYSTEM
   ===================================================================== */
const VERSION = '7.0.0 4K';
const DEBUG = /[?&]debug/.test(location.search);
const WW = 1280, WH = 720;            // arena world size
const TICK = 1 / 60, TAU = Math.PI * 2;
const FONT = '"PewText","Arial Narrow",system-ui,-apple-system,Roboto,Arial,sans-serif';
const SAVE_KEY = 'pewpew4k.save.v1', OLD_KEY = 'arenaDuel.save.v1';      // stars and unlocks from the original game are carried over once

// One palette, defined once. Everything draws from here.
const PAL = {
  floor: '#0b1530', grid: '#13244a', gridHi: '#1a3366', wall: '#1b2d5c', wallEdge: '#5fd0ff',
  ui: '#0a1126', ui2: '#16224a', text: '#ffffff', accent: '#ffd23f', good: '#4cf29a', bad: '#ff5a6a', mute: '#9aa4b2'
};
const TEAM_COL = ['#3fb6ff', '#ff5a6a', '#ffd23f', '#4cf29a'];      // player blue, bot red, then gold/green
const TEAM_NAME = ['BLUE', 'RED', 'GOLD', 'GREEN'];

// Gameplay tuning (no magic numbers in the engine)
const CFG = {
  R: 18, accel: 14, iceAccel: 3.2, bulletSpeed: 640, bulletLife: 1.15, bulletR: 5, dmg: 12, fireInt: 0.26,
  dashSpeed: 720, dashTime: 0.17, dashCd: 1.8, spawnProtect: 1.0, beatTime: 1.5, introTime: 1.1,
  overtimeAt: 38, overtimeDps: 5, pickupInterval: 9, pickupTelegraph: 1.5, pickupMax: 2, pickupR: 16,
  rapidMul: 0.55, powerT: 8, shieldAmt: 40, healAmt: 40, padLaunch: 900, padTime: 0.26, stripMul: 1.45,
  hazardPeriod: 6, hazardWarn: [3.4, 4.8], hazardZap: [4.8, 5.15], hazardDmg: 14,
  kothLimit: 30, kothRespawn: 2.5, targetTime: 45, maxDt: 0.1
};

/* ---------- small helpers ---------- */
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const rndi = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
const fin = (v, d = 0) => Number.isFinite(v) ? v : d;
const hyp = Math.hypot;
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hslc(h, s, l, a = 1) { return `hsla(${((h % 360) + 360) % 360},${s}%,${l}%,${a})`; }
function shuffle(a, rng = Math.random) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function fmtTime(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

/* ---------- easing + tween manager + spring ---------- */
const Ease = {
  lin: t => t,
  outBack: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  outElastic: t => t === 0 || t === 1 ? t : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (TAU / 3)) + 1,
  inOutQuad: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
  outQuad: t => 1 - (1 - t) * (1 - t),
  outBounce: t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; }
};
class Tweens {
  constructor() { this.l = []; }
  /** to(obj,'key',target,seconds,ease,delay) -> {then(fn)} for chaining */
  to(o, k, v, d, ease = Ease.outBack, delay = 0) {
    const t = { o, k, a: o[k], b: v, d: Math.max(d, 1e-4), e: ease, t: -delay, cb: null, started: delay <= 0 };
    this.l.push(t);
    const api = { then: fn => { t.cb = fn; return api; } };
    return api;
  }
  update(dt) {
    for (let i = this.l.length - 1; i >= 0; i--) {
      const t = this.l[i]; if (!t) continue; t.t += dt; if (t.t < 0) continue;
      if (!t.started) { t.a = t.o[t.k]; t.started = true; }
      const p = Math.min(1, t.t / t.d); t.o[t.k] = t.a + (t.b - t.a) * t.e(p);
      if (p >= 1) { this.l.splice(i, 1); if (t.cb) t.cb(); }
    }
  }
  clear() { this.l.length = 0; }
}
class Spring {
  constructor(k = 180, d = 11) { this.x = 0; this.v = 0; this.k = k; this.d = d; }
  step(target, dt) { const a = this.k * (target - this.x) - this.d * this.v; this.v += a * dt; this.x += this.v * dt; if (!Number.isFinite(this.x)) { this.x = 0; this.v = 0; } return this.x; }
  kick(v) { this.v += v; }
}

/* ---------- central event bus ---------- */
class Bus {
  constructor() { this.m = {}; }
  on(e, f) { (this.m[e] || (this.m[e] = [])).push(f); return this; }
  emit(e, d) { const a = this.m[e]; if (!a) return; for (let i = 0; i < a.length; i++) { try { a[i](d); } catch (err) { console.error('[bus]', e, err); } } }
}

/* ---------- save system (versioned, safe defaults, in-memory fallback) ---------- */
const DEFAULT_KEYS = { up: ['KeyW'], down: ['KeyS'], left: ['KeyA'], right: ['KeyD'], fire: ['Space', 'KeyJ'], dash: ['ShiftLeft', 'ShiftRight', 'KeyK'], special: ['KeyE', 'KeyL'] };
let freshSave = true;
function defaultSave() {
  return {
    v: 1,
    settings: { music: 0.6, sfx: 0.8, quality: 2, silly: false, rumble: true, haptics: true, autoFire: true, holdFire: true,
      textSize: 1, touchSize: 1, touchAlpha: 1, subtitles: true, shapes: true, mute: false,
      allUnlocked: false, shake: 1, laser: true, bloom: true, res: 'auto', crosshair: true, showFps: false, flashes: true },
    keys: JSON.parse(JSON.stringify(DEFAULT_KEYS)),
    stars: 0,
    equip: { fighter: 'volt', variant: 0, hat: 'none', trail: 'none', skin: 'night' },
    unlocked: { hats: ['none'], trails: ['none'], skins: ['night'], variants: ['volt:0', 'bulwark:0', 'zip:0', 'sue:0', 'scatter:0', 'ricochet:0'] },
    stats: { matches: 0, wins: 0, kills: 0, shots: 0, hits: 0, dashes: 0, bestStreak: 0, pops: 0, deaths: 0, hardWins: 0, playSeconds: 0 },
    ach: {},
    tourney: { active: false, round: 0, flawless: true, won: false },
    scores: { survival: [], target: [], koth: [], daily: {} },
    tutorialDone: false, lastMode: 'quick', lastArena: 'crossfire', diff: 'normal'
  };
}
function mergeDeep(def, o) {
  if (o === null || typeof o !== 'object' || Array.isArray(def)) return (typeof o === typeof def || def === undefined) && o !== undefined ? o : def;
  const r = {};
  for (const k in def) {
    if (def[k] && typeof def[k] === 'object' && !Array.isArray(def[k])) r[k] = mergeDeep(def[k], o[k]);
    else if (Array.isArray(def[k])) r[k] = Array.isArray(o[k]) ? o[k] : def[k];
    else r[k] = (typeof o[k] === typeof def[k]) ? o[k] : def[k];
  }
  // keep unknown dictionary-style keys (e.g. ach ids, daily scores)
  for (const k in o) if (!(k in r)) r[k] = o[k];
  return r;
}
const Save = {
  data: defaultSave(), memOnly: false,
  load() {
    let d = defaultSave();
    try { const raw = localStorage.getItem(SAVE_KEY); if (raw) { const o = JSON.parse(raw); if (o && o.v === 1) { d = mergeDeep(d, o); freshSave = false; } } else { const q = JSON.parse(localStorage.getItem(OLD_KEY) || 'null'); if (q && q.v === 1) { const m = mergeDeep(d, q); for (const k of ['stars', 'equip', 'unlocked', 'stats', 'ach', 'tourney', 'scores', 'tutorialDone', 'diff', 'keys']) d[k] = m[k]; } } } catch (e) { this.memOnly = true; }
    this.data = d;
    if (DEBUG) this.unlockAll();
  },
  save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.data)); } catch (e) { this.memOnly = true; } },
  unlockAll() {
    const u = this.data.unlocked; u.hats = HATS.map(h => h.id); u.trails = TRAILS.map(h => h.id); u.skins = Object.keys(SKINS);
    u.variants = []; FIGHTERS.forEach(f => [0, 1, 2, 3].forEach(i => u.variants.push(f.id + ':' + i)));
  }
};

/* =====================================================================
   2. DATA TABLES (all content lives here; rebalance without touching engine code)
   ===================================================================== */
/* 10 bot difficulty levels; easy/normal/hard are aliases for levels 3/5/7 */
const DIFFS = {
  d1: { lvl: 1, name: 'Training Wheels', col: '#9fffbf', speed: 0.72, rate: 0.5, spread: 0.24, react: 0.62, dodge: 0.03, hp: 0.7, turn: 3.5, noise: 0.14, think: 4, juke: 0, dodgeCd: 0.7, bank: false },
  d2: { lvl: 2, name: 'Very Easy', col: '#4cf29a', speed: 0.77, rate: 0.6, spread: 0.2, react: 0.52, dodge: 0.06, hp: 0.75, turn: 4.2, noise: 0.11, think: 5, juke: 0.02, dodgeCd: 0.55, bank: false },
  d3: { lvl: 3, name: 'Easy', col: '#7be0ff', speed: 0.82, rate: 0.7, spread: 0.17, react: 0.44, dodge: 0.1, hp: 0.8, turn: 5, noise: 0.09, think: 6, juke: 0.05, dodgeCd: 0.45, bank: false },
  d4: { lvl: 4, name: 'Casual', col: '#5fd0ff', speed: 0.87, rate: 0.78, spread: 0.13, react: 0.37, dodge: 0.13, hp: 0.85, turn: 6, noise: 0.075, think: 8, juke: 0.1, dodgeCd: 0.38, bank: false },
  d5: { lvl: 5, name: 'Normal', col: '#ffffff', speed: 0.92, rate: 0.85, spread: 0.1, react: 0.3, dodge: 0.17, hp: 0.9, turn: 7, noise: 0.06, think: 10, juke: 0.16, dodgeCd: 0.3, bank: false },
  d6: { lvl: 6, name: 'Tricky', col: '#ffd23f', speed: 0.96, rate: 0.9, spread: 0.08, react: 0.25, dodge: 0.22, hp: 0.94, turn: 8, noise: 0.05, think: 12, juke: 0.22, dodgeCd: 0.25, bank: false },
  d7: { lvl: 7, name: 'Hard', col: '#ff9f43', speed: 1.0, rate: 0.95, spread: 0.065, react: 0.2, dodge: 0.28, hp: 0.98, turn: 9, noise: 0.04, think: 15, juke: 0.3, dodgeCd: 0.2, bank: true },
  d8: { lvl: 8, name: 'Very Hard', col: '#ff7a5a', speed: 1.03, rate: 1.0, spread: 0.05, react: 0.16, dodge: 0.36, hp: 1.02, turn: 10.5, noise: 0.03, think: 18, juke: 0.4, dodgeCd: 0.16, bank: true },
  d9: { lvl: 9, name: 'Expert', col: '#ff5a6a', speed: 1.06, rate: 1.06, spread: 0.04, react: 0.13, dodge: 0.45, hp: 1.07, turn: 12, noise: 0.022, think: 22, juke: 0.5, dodgeCd: 0.12, bank: true },
  d10: { lvl: 10, name: 'Nightmare', col: '#d04dff', speed: 1.1, rate: 1.12, spread: 0.03, react: 0.1, dodge: 0.55, hp: 1.14, turn: 14, noise: 0.015, think: 26, juke: 0.6, dodgeCd: 0.09, bank: true },
};
DIFFS.easy = DIFFS.d3; DIFFS.normal = DIFFS.d5; DIFFS.hard = DIFFS.d7;
const DIFF_ORDER = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'];
const diffNorm = k => k === 'easy' ? 'd3' : k === 'normal' ? 'd5' : k === 'hard' ? 'd7' : DIFFS[k] ? k : 'd5';

const PERSONAS = {
  rusher:    { name: 'Rusher',    range: 150, strafe: 1.0, pickup: 0.3, flank: 0.2, retreat: 0.15, rush: true },
  sniper:    { name: 'Sniper',    range: 480, strafe: 0.6, pickup: 0.5, flank: 0.1, retreat: 0.35 },
  trickster: { name: 'Trickster', range: 300, strafe: 1.0, pickup: 0.95, flank: 0.6, retreat: 0.28 }
};

// stats: hp, speed (px/s), fireInt (s between shots), dashCd, spread (rad), bSpeed, dmg, pellets, fan, life (bullet seconds)
const FIGHTERS = [
  { id: 'volt', name: 'Volt', hue: 48, sat: 100, lit: 58, bio: 'Balanced, bouncy, and fully charged.', perk: 'Dash recharges faster', weak: 'Nothing special',
    hp: 100, speed: 235, fireInt: 0.26, dashCd: 1.25, spread: 0.05, bSpeed: 640, dmg: 12, pellets: 1, fan: 0, life: 1.15, bounce: 0, shield: 0 },
  { id: 'bulwark', name: 'Bulwark', hue: 24, sat: 95, lit: 56, bio: 'A walking fort with a very small hat.', perk: 'More health + spawn shield', weak: 'Slower',
    hp: 150, speed: 180, fireInt: 0.30, dashCd: 2.1, spread: 0.05, bSpeed: 620, dmg: 12, pellets: 1, fan: 0, life: 1.15, bounce: 0, shield: 40 },
  { id: 'zip', name: 'Zip', hue: 158, sat: 90, lit: 55, bio: 'Moves first, apologizes later.', perk: 'Very fast movement', weak: 'Low health',
    hp: 70, speed: 305, fireInt: 0.25, dashCd: 1.6, spread: 0.07, bSpeed: 640, dmg: 12, pellets: 1, fan: 0, life: 1.15, bounce: 0, shield: 0 },
  { id: 'sue', name: 'Sniper Sue', hue: 282, sat: 85, lit: 66, bio: 'Patient. Polite. Precise.', perk: 'Faster, straighter shots', weak: 'Slow fire rate',
    hp: 90, speed: 215, fireInt: 0.62, dashCd: 1.9, spread: 0.0, bSpeed: 920, dmg: 25, pellets: 1, fan: 0, life: 1.5, bounce: 0, shield: 0 },
  { id: 'scatter', name: 'Scatter', hue: 336, sat: 90, lit: 62, bio: 'Believes in personal space. Invading it.', perk: 'Spread shot', weak: 'Weak at distance',
    hp: 110, speed: 240, fireInt: 0.50, dashCd: 1.8, spread: 0.04, bSpeed: 600, dmg: 8, pellets: 3, fan: 0.2, life: 0.48, bounce: 0, shield: 0 },
  { id: 'ricochet', name: 'Ricochet', hue: 196, sat: 90, lit: 60, bio: 'Trick shots. Mostly on purpose.', perk: 'Bullets bounce once', weak: 'Wild aim',
    hp: 100, speed: 230, fireInt: 0.30, dashCd: 1.8, spread: 0.11, bSpeed: 640, dmg: 11, pellets: 1, fan: 0, life: 1.3, bounce: 1, shield: 0 }
];
const VARIANT_HUE = [0, 70, 150, 230];
const fighterById = id => BATTLERS.find(f => f.id === id) || FIGHTERS[0];
const accentOf = (fd, variant = 0, a = 1) => hslc(fd.hue + VARIANT_HUE[variant | 0], fd.sat, fd.lit, a);

const PICKUPS = {
  health: { name: 'HEALTH', color: '#4cf29a', desc: '+40 health', weight: 3 },
  rapid:  { name: 'RAPID FIRE', color: '#ffd23f', desc: 'Shoot faster for 8s', weight: 2 },
  shield: { name: 'SHIELD', color: '#5fd0ff', desc: 'Absorbs 40 damage', weight: 2 },
  spread: { name: 'SPREAD SHOT', color: '#ff9f43', desc: '3-way shots for 8s', weight: 2 }
};

const SKINS = {
  night: { name: 'Night', floor: '#0b1530', grid: '#13244a', wall: '#1b2d5c', edge: '#5fd0ff', cost: 0 },
  sunny: { name: 'Sunny', floor: '#1f5f9e', grid: '#2f78bb', wall: '#c98a12', edge: '#fff0a0', cost: 40 },
  candy: { name: 'Candy', floor: '#3d1752', grid: '#5a2874', wall: '#c4468f', edge: '#ffd9f0', cost: 40 },
  space: { name: 'Space', floor: '#05050f', grid: '#15152e', wall: '#2c2a62', edge: '#b388ff', cost: 60 }
};
const HATS = [
  { id: 'none', name: 'No Hat', cost: 0 }, { id: 'party', name: 'Party Hat', cost: 20 }, { id: 'cone', name: 'Traffic Cone', cost: 25 },
  { id: 'pot', name: 'Cooking Pot', cost: 25 }, { id: 'shades', name: 'Sunglasses', cost: 30 }, { id: 'halo', name: 'Halo', cost: 40 },
  { id: 'wizard', name: 'Wizard Hat', cost: 50 }, { id: 'crown', name: 'Crown', cost: 60 }
];
const TRAILS = [
  { id: 'none', name: 'No Trail', cost: 0 }, { id: 'sparks', name: 'Sparks', cost: 30 }, { id: 'bubbles', name: 'Bubbles', cost: 50 }, { id: 'rainbow', name: 'Rainbow', cost: 80 }
];
const VARIANT_COST = 25;

const MODIFIERS = [
  { id: 'tiny', name: 'Tiny Mode', desc: 'Everyone is smaller and faster to dodge' },
  { id: 'bigheads', name: 'Giant Heads', desc: 'Big noggins (hitbox stays fair)' },
  { id: 'ice', name: 'Low Friction', desc: 'Slippery ice floor' },
  { id: 'bigbullets', name: 'Big Bullets', desc: 'Chunkier, slower bullets' },
  { id: 'ricochet', name: 'Ricochet Everything', desc: 'All bullets bounce once' },
  { id: 'flicker', name: 'Lights Flicker', desc: 'Gentle lighting pulses' },
  { id: 'mirror', name: 'Mirror Controls', desc: 'Your movement is mirrored!' },
  { id: 'double', name: 'Double Speed', desc: 'Everything moves faster' }
];

/* Arena layouts: walls listed for one half are auto-mirrored by 180-degree rotation, so neither spawn has an edge.
   A rect with a 5th element (1) is self-symmetric and is not mirrored. */
const ARENAS = [
  { id: 'crossfire', style: { wall: 'metal', floor: 'stripes', amb: 'motes' }, name: 'Crossfire', track: 'm0', blurb: 'Open lanes, bounce pads and speed strips.',
    walls: [[560, 150, 40, 140], [300, 250, 120, 40], [250, 430, 40, 120], [610, 330, 60, 60, 1]],
    pads: [[430, 360, Math.PI / 2]], strips: [[430, 90, 160, 50]], pick: [[640, 215], [420, 200]] },
  { id: 'pillars', style: { wall: 'crystal', floor: 'hex', amb: 'motes' }, name: 'Pillars', track: 'm1', blurb: 'Pillar dancing. Air cushions and a very calm duck.',
    walls: [[250, 150, 60, 60], [250, 500, 60, 60], [450, 250, 60, 60], [450, 410, 60, 60], [610, 330, 60, 60, 1]],
    jellies: [[210, 320, 40, 80]], ducks: [[640, 140]], pick: [[640, 215], [360, 360]] },
  { id: 'maze', style: { wall: 'brick', floor: 'tiles', amb: 'embers' }, name: 'Maze-lite', track: 'm2', blurb: 'Corridors, teleporters and popcorn crates.',
    walls: [[250, 36, 36, 300], [250, 420, 200, 36], [450, 150, 36, 200], [560, 500, 160, 36]],
    crates: [[330, 200, 44, 44]], teles: [[140, 600, 1140, 120]], pick: [[640, 360, 1], [360, 520]] },
  { id: 'ring', style: { wall: 'neon', floor: 'circuit', amb: 'motes' }, name: 'Open Ring', track: 'm3', blurb: 'A ring in the middle. Mind the zap zones.',
    walls: [[440, 210, 160, 30], [680, 210, 160, 30], [440, 240, 30, 80], [440, 400, 30, 80]],
    strips: [[180, 330, 160, 60]], hazards: [[300, 70, 160, 60]], pick: [[640, 360, 1], [300, 200]] },
  { id: 'bunker', style: { wall: 'metal', floor: 'grid', amb: 'snow' }, name: 'Bunker', track: 'm0', blurb: 'A central bunker, mirror panels, one secret button.',
    walls: [[470, 240, 110, 30], [700, 240, 110, 30], [470, 270, 30, 50], [470, 400, 30, 50]],
    mirrors: [[400, 100, 120, 18]], crates: [[300, 300, 40, 40]], button: [78, 640], pick: [[640, 360, 1], [300, 150]] },
  /* ---- ten more, built by hand ---- */
  { id: 'port', site: ['port', 'bright'], neu: 1, name: 'Container Port', track: 'm1', blurb: 'Stacked containers, long lanes and a forklift ramp.',
    walls: [[230, 130, 190, 58, 0, 'container'], [250, 500, 58, 110, 0, 'container'], [460, 260, 58, 170, 0, 'container'], [570, 331, 140, 58, 1, 'container'], [480, 160, 60, 40, 0, 'drums']],
    strips: [[760, 90, 160, 50]], crates: [[370, 330, 46, 46]], pads: [[330, 430, 0]], pick: [[330, 270], [640, 250]] },
  { id: 'quarry', site: ['quarry', 'noon'], neu: 1, name: 'Old Quarry', track: 'm2', blurb: 'Blasted rock, rubble baskets and dust in your optics.',
    walls: [[260, 170, 110, 90, 0, 'rocks'], [430, 110, 60, 60, 0, 'rocks'], [250, 470, 150, 44, 0, 'gabion'], [470, 390, 80, 80, 0, 'rocks'], [600, 320, 80, 80, 1, 'rocks'], [770, 100, 130, 40, 0, 'gabion']],
    crates: [[440, 270, 46, 46]], hazards: [[190, 560, 160, 60]], pick: [[330, 380], [640, 230]] },
  { id: 'steelworks', site: ['works', 'ember'], neu: 1, name: 'Steelworks', track: 'm3', blurb: 'Hot floor, heavy machines and moving belts.',
    walls: [[250, 140, 70, 70, 0, 'machine'], [390, 150, 150, 36, 0, 'beams'], [250, 480, 40, 130, 0, 'pipes'], [400, 380, 150, 40, 0, 'steel'], [600, 300, 80, 120, 1, 'machine'], [800, 190, 60, 60, 0, 'drums']],
    strips: [[380, 270, 160, 50]], hazards: [[380, 540, 160, 60]], pads: [[330, 340, 0]], pick: [[300, 280], [640, 230]] },
  { id: 'polar', site: ['polar', 'snow'], neu: 1, name: 'Polar Station', track: 'm0', blurb: 'Snow walls, blue ice and a supply drop nobody signed for.',
    walls: [[240, 150, 170, 44, 0, 'snowwall'], [300, 250, 44, 130, 0, 'snowwall'], [250, 520, 120, 50, 0, 'ice'], [450, 440, 60, 60, 0, 'ice'], [590, 320, 100, 80, 1, 'snowwall'], [480, 170, 60, 60, 0, 'drums']],
    crates: [[440, 320, 46, 46]], strips: [[720, 110, 160, 50]], pick: [[400, 400], [640, 250]] },
  { id: 'airstrip', site: ['airstrip', 'sunset'], neu: 1, name: 'Desert Airstrip', track: 'm1', blurb: 'One long runway. Sandbags are your only friends.',
    walls: [[250, 140, 130, 40, 0, 'sandbags'], [330, 270, 40, 110, 0, 'sandbags'], [230, 510, 170, 40, 0, 'jersey'], [470, 170, 60, 60, 0, 'drums'], [440, 430, 130, 40, 0, 'sandbags'], [600, 335, 80, 50, 1, 'crates']],
    strips: [[420, 340, 160, 50]], jellies: [[440, 540, 80, 44]], pick: [[290, 440], [640, 220]] },
  { id: 'timber', site: ['timber', 'fresh'], neu: 1, name: 'Timber Yard', track: 'm2', blurb: 'Log piles, wet leaves and a strong smell of pine.',
    walls: [[230, 160, 180, 50, 0, 'logs'], [260, 480, 50, 130, 0, 'logs'], [460, 250, 50, 160, 0, 'logs'], [370, 330, 44, 60, 0, 'pallets'], [560, 338, 160, 44, 1, 'logs'], [470, 130, 60, 44, 0, 'sleepers']],
    crates: [[380, 500, 46, 46]], ducks: [[640, 240]], pick: [[320, 270], [560, 220]] },
  { id: 'rail', site: ['rail', 'rain'], neu: 1, name: 'Rail Depot', track: 'm3', blurb: 'Sleepers, buffers and a freight wagon in the rain.',
    walls: [[220, 170, 190, 54, 0, 'container'], [230, 470, 185, 40, 0, 'sleepers'], [470, 150, 44, 150, 0, 'sleepers'], [460, 390, 90, 44, 0, 'beams'], [605, 300, 70, 120, 1, 'drums'], [330, 300, 50, 80, 0, 'jersey']],
    strips: [[400, 570, 160, 50]], pick: [[430, 340], [640, 220]] },
  { id: 'helipad', site: ['roof', 'dusk'], neu: 1, name: 'Rooftop Helipad', track: 'm0', blurb: 'Forty floors up. Please mind the air conditioning.',
    walls: [[250, 150, 90, 90, 0, 'hvac'], [400, 130, 130, 36, 0, 'pipes'], [240, 500, 130, 60, 0, 'hvac'], [470, 250, 36, 120, 0, 'block'], [340, 330, 36, 90, 0, 'pipes'], [440, 530, 70, 60, 0, 'hvac']],
    mirrors: [[740, 260, 120, 18]], pads: [[290, 300, 0]], pick: [[640, 360, 1], [420, 250]] },
  { id: 'jungle', site: ['ruins', 'humid'], neu: 1, name: 'Jungle Ruins', track: 'm1', blurb: 'Fallen columns, moss and doors that lead elsewhere.',
    walls: [[260, 160, 60, 60, 0, 'column'], [260, 500, 60, 60, 0, 'column'], [380, 130, 150, 40, 0, 'ashlar'], [400, 260, 44, 150, 0, 'ashlar'], [420, 490, 120, 50, 0, 'rocks'], [600, 320, 80, 80, 1, 'column'], [500, 214, 50, 50, 0, 'column']],
    teles: [[140, 600, 1140, 120]], ducks: [[330, 330]], pick: [[330, 420], [640, 240]] },
  { id: 'drydock', site: ['drydock', 'storm'], neu: 1, name: 'Dry Dock', track: 'm2', blurb: 'Under a hull, in a storm, on wet concrete.',
    walls: [[230, 150, 170, 40, 0, 'beams'], [300, 260, 40, 120, 0, 'sleepers'], [240, 510, 160, 50, 0, 'lego'], [470, 220, 60, 60, 0, 'drums'], [420, 360, 60, 60, 0, 'machine'], [580, 330, 120, 60, 1, 'sleepers'], [780, 120, 40, 120, 0, 'pipes']],
    jellies: [[640, 220, 80, 44]], strips: [[250, 590, 160, 50]], pick: [[380, 440], [250, 430]] }
];
/* ---- 100 generated arenas: own palette, layout and obstacles (deterministic per index) ---- */
function hexOf(h, s, l) {
  h = ((h % 360) + 360) % 360; s /= 100; l /= 100; const a = s * Math.min(l, 1 - l);
  const f = n => { const k = (n + h / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  return '#' + [f(0), f(8), f(4)].map(v => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, '0')).join('');
}
const GEN_ADJ = [
  { n: 'Neon', h: 195, w: 'neon', f: 'grid', a: 'motes' }, { n: 'Velvet', h: 330, w: 'crystal', f: 'dots', a: 'motes' }, { n: 'Rusty', h: 22, w: 'metal', f: 'tiles', a: 'embers' },
  { n: 'Crystal', h: 265, w: 'crystal', f: 'hex', a: 'motes' }, { n: 'Solar', h: 45, w: 'metal', f: 'stripes', a: 'embers' }, { n: 'Frozen', h: 200, w: 'ice', f: 'hex', a: 'snow' },
  { n: 'Toxic', h: 100, w: 'metal', f: 'circuit', a: 'bubbles' }, { n: 'Sunset', h: 15, w: 'brick', f: 'waves', a: 'motes' }, { n: 'Midnight', h: 235, w: 'neon', f: 'dots', a: 'motes' },
  { n: 'Pixel', h: 150, w: 'neon', f: 'tiles', a: 'motes' }, { n: 'Candy', h: 320, w: 'crystal', f: 'stripes', a: 'bubbles' }, { n: 'Royal', h: 275, w: 'brick', f: 'tiles', a: 'motes' },
  { n: 'Cosmic', h: 250, w: 'neon', f: 'dots', a: 'motes' }, { n: 'Jungle', h: 125, w: 'hedge', f: 'waves', a: 'leaves' }, { n: 'Retro', h: 300, w: 'neon', f: 'grid', a: 'motes' },
  { n: 'Glitch', h: 170, w: 'metal', f: 'circuit', a: 'motes' }, { n: 'Ember', h: 8, w: 'brick', f: 'hex', a: 'embers' }, { n: 'Aqua', h: 185, w: 'ice', f: 'waves', a: 'bubbles' },
  { n: 'Mint', h: 155, w: 'hedge', f: 'dots', a: 'leaves' }, { n: 'Chrome', h: 215, w: 'metal', f: 'stripes', a: 'motes' }
];
const GEN_NOUN = ['Grid', 'Maze', 'Ring', 'Garden', 'Canyon', 'Dock', 'Factory', 'Temple', 'Circuit', 'Bazaar', 'Orbit', 'Cavern', 'Harbor', 'Forge', 'Lagoon', 'Tower', 'Plaza', 'Runway', 'Vault', 'Carnival'];
function genArena(i) {
  for (let att = 0; att < 40; att++) { const d = genLayout(i, att); if (genConnected(d)) return d; }
  return genLayout(i, 0);
}
/** true when every spawn and pickup point can be reached from spawn 0 (20px grid flood fill) */
function genConnected(d) {
  const rects = [], mir = r => [WW - r[0] - r[2], WH - r[1] - r[3], r[2], r[3]];
  for (const k of ['walls', 'mirrors', 'jellies', 'crates']) for (const r of d[k] || []) rects.push(r, mir(r));
  const blocked = (px, py) => { if (px < 54 || py < 54 || px > WW - 54 || py > WH - 54) return true; for (const r of rects) if (px > r[0] - 18 && px < r[0] + r[2] + 18 && py > r[1] - 18 && py < r[1] + r[3] + 18) return true; return false; };
  const key = (x, y) => x + ',' + y, seen = new Set([key(Math.round(SPAWNS[0][0] / 20), Math.round(SPAWNS[0][1] / 20))]), q = [[Math.round(SPAWNS[0][0] / 20), Math.round(SPAWNS[0][1] / 20)]];
  while (q.length) { const [gx, gy] = q.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = gx + dx, ny = gy + dy; if (seen.has(key(nx, ny)) || blocked(nx * 20, ny * 20)) continue; seen.add(key(nx, ny)); q.push([nx, ny]); } }
  const pts = SPAWNS.concat(d.pick.flatMap(p => [p, [WW - p[0], WH - p[1]]]));
  return pts.every(p => seen.has(key(Math.round(p[0] / 20), Math.round(p[1] / 20))));
}
function genLayout(i, att) {
  const R = mulberry32(7919 + i * 131 + att * 7717), rf = (a, b) => a + (b - a) * R(), ri = (a, b) => Math.floor(rf(a, b + 1));
  const ADJ = GEN_ADJ[i % 20], hue = ADJ.h + ri(-12, 12), sat = ri(60, 95);
  const theme = { floor: hexOf(hue, sat * 0.7, 9), grid: hexOf(hue, sat, 20), wall: hexOf(hue + ri(-40, 40), sat, 24), edge: hexOf(hue + ri(-30, 30), 100, 66) };
  const rects = [], walls = [], mirrors = [], jellies = [], crates = [], strips = [], ducks = [], pads = [], pick = [], hazards = [];
  const mir = r => [WW - r[0] - r[2], WH - r[1] - r[3], r[2], r[3]];
  const rd = (r, px, py) => Math.hypot(px - clamp(px, r[0], r[0] + r[2]), py - clamp(py, r[1], r[1] + r[3]));
  const gap = (a, b, g) => a[0] < b[0] + b[2] + g && b[0] < a[0] + a[2] + g && a[1] < b[1] + b[3] + g && b[1] < a[1] + a[3] + g;
  const okRect = r => {
    if (r[0] < 70 || r[1] < 70 || r[0] + r[2] > WW - 70 || r[1] + r[3] > WH - 70) return false;
    const m = mir(r); for (const s of SPAWNS) if (rd(r, s[0], s[1]) < 150 || rd(m, s[0], s[1]) < 150) return false;
    for (const q of rects) if (gap(r, q, 46) || gap(m, q, 46)) return false;
    return !gap(r, m, 46);
  };
  const put = (r, list) => { list.push(r); rects.push(r, mir(r)); };
  const ptOk = (x, y, g) => {
    if (x < 90 || y < 90 || x > WW - 90 || y > WH - 90) return false;
    for (const q of rects) if (rd(q, x, y) < g) return false;
    for (const s of SPAWNS) if (Math.hypot(x - s[0], y - s[1]) < 130) return false;
    return true;
  };
  // optional centre ring: top/left pieces, the rest are mirrored automatically
  const arch = ri(0, 5), tryPut = (r, list) => { if (okRect(r)) put(r, list); };
  if (arch === 1) { for (const x of [300, 470]) for (const y of [180, 330, 480]) tryPut([x, y, 56, 56], R() < 0.25 ? crates : walls); }          // pillar grid
  else if (arch === 2) { tryPut([330, 200, 240, 30], walls); tryPut([380, 340, 200, 30], R() < 0.5 ? mirrors : walls); tryPut([300, 500, 220, 30], walls); }   // lanes
  else if (arch === 3) { for (const [x, y] of [[330, 160], [420, 470]]) { tryPut([x, y, 50, 50], walls); tryPut([x + 70, y, 40, 80], jellies); tryPut([x, y + 74, 44, 44], crates); } }   // islands
  else if (arch === 4) { put([560, 220, 160, 26], walls); put([520, 250, 26, 220], walls); }                                                       // centre ring
  else if (arch === 5) { for (let k = 0; k < 4; k++) tryPut([260 + k * 85, 140 + k * 100, 70, 30], walls); }                                    // diagonal staircase
  const want = ri(6, 12); let n = 0;
  for (let tries = 0; n < want && tries < 500; tries++) {
    const k = R(), hz = R() < 0.5, A = ri(50, 190), T = ri(26, 44), x = ri(120, 1000), y = ri(90, 600);
    let r, list;
    if (k < 0.5) { r = hz ? [x, y, A, T] : [x, y, T, A]; list = walls; }
    else if (k < 0.6) { r = [x, y, 44, 44]; list = crates; }
    else if (k < 0.7) { r = [x, y, 40, 80]; list = jellies; }
    else if (k < 0.8) { r = hz ? [x, y, 140, 36] : [x, y, 36, 140]; list = mirrors; }
    else { r = [x, y, 160, 60]; list = strips; }
    if (okRect(r)) { put(r, list); n++; }
  }
  if (R() < 0.2) for (let t = 0; t < 200; t++) { const r = [ri(200, 1000), ri(150, 560), 160, 60]; if (okRect(r)) { put(r, hazards); break; } }
  const dirs = [0, Math.PI / 2, Math.PI, -Math.PI / 2];
  if (R() < 0.35) for (let t = 0; t < 200; t++) { const x = ri(200, 1000), y = ri(120, 600); if (ptOk(x, y, 70) && ptOk(WW - x, WH - y, 70)) { pads.push([x, y, dirs[ri(0, 3)]]); break; } }
  if (R() < 0.25) for (let t = 0; t < 200; t++) { const x = ri(200, 1000), y = ri(120, 600); if (ptOk(x, y, 60) && ptOk(WW - x, WH - y, 60)) { ducks.push([x, y]); break; } }
  for (let p = 0, t = 0; p < 2 && t < 400; t++) { const x = ri(160, 1100), y = ri(120, 600); if (ptOk(x, y, 50)) { pick.push([x, y]); p++; } }
  const arena = { id: 'gen' + (i + 1), style: { wall: ADJ.w, floor: ADJ.f, amb: ADJ.a }, name: ADJ.n + ' ' + GEN_NOUN[(i * 7 + Math.floor(i / 20) * 3) % 20] + (i >= 20 ? ' ' + ['', 'II', 'III', 'IV', 'V'][Math.floor(i / 20)] : ''), track: ['m0', 'm1', 'm2', 'm3'][i % 4], arch: ['scattered cover', 'a grid of pillars', 'long lanes', 'islands of cover', 'a ring in the middle', 'a diagonal staircase'][arch], theme, walls, pads, ducks, strips, pick };
  if (mirrors.length) arena.mirrors = mirrors; if (jellies.length) arena.jellies = jellies; if (crates.length) arena.crates = crates; if (hazards.length) arena.hazards = hazards;
  return arena;
}

const arenaById = id => ARENAS.find(a => a.id === id) || ARENAS[0];
const SPAWNS = [[110, 360], [1170, 360], [640, 110], [640, 610]];
for (let i = 0; i < 100; i++) ARENAS.push(genArena(i));

const MODES = [
  { id: 'quick', name: 'Quick Duel', desc: 'First to 5 kills vs. the bot. Random arena.' },
  { id: 'tourney', name: 'Tournament', desc: 'Climb the Neon League ladder to face Overclock.' },
  { id: 'versus', name: 'Local Versus', desc: '2-4 players on one screen. Free-for-all or 2v2.' },
  { id: 'survival', name: 'Survival', desc: 'Endless waves of smarter bots. How far can you go?' },
  { id: 'koth', name: 'King of the Hill', desc: 'Hold the glowing zone to score. Respawns are fast.' },
  { id: 'target', name: 'Target Practice', desc: 'Shoot moving targets before the timer ends.' },
  { id: 'daily', name: 'Daily Duel', desc: 'Same seeded challenge for everyone today.' },
  { id: 'custom', name: 'Custom Match', desc: 'Your rules: score, health, bots, modifiers.' },
  { id: 'training', name: 'Training Room', desc: 'A 30-second interactive tutorial.' }
];

const ACHIEVEMENTS = [
  { id: 'first', name: 'First Blood (Confetti)', desc: 'Score your first kill.' },
  { id: 'flawless', name: 'Flawless Victory Lap', desc: 'Win a match 5-0.' },
  { id: 'dodge', name: 'Dodge Roll Model', desc: 'Dash 8 times in one match.' },
  { id: 'wall', name: 'Wall Flower', desc: 'Have 25 of your bullets hit walls in one match.' },
  { id: 'pacifist', name: 'Pacifist for 10 seconds', desc: 'Go 10 seconds of a round without shooting.' },
  { id: 'streak3', name: 'Triple Threat', desc: 'Get a 3-kill streak.' },
  { id: 'pop', name: 'Pop Star', desc: 'Pop 5 air cushions.' },
  { id: 'hard', name: 'Hard Hitter', desc: 'Win a match against a level 7+ bot.' },
  { id: 'champ', name: 'League Champion', desc: 'Beat Overclock in the Tournament.' },
  { id: 'squeak', name: 'Squeaky Clean', desc: 'Enter the secret code.' },
  { id: 'dance', name: 'Disco Inferno', desc: 'Press the secret button.' },
  { id: 'race', name: 'First Past the Post', desc: 'Win a race.' },
  { id: 'racecup', name: 'Polish the Cup', desc: 'Win gold in a racing cup.' },
  { id: 'racehard', name: 'Flat Out', desc: 'Win a race on Hard.' },
  { id: 'raceten', name: 'Ten Out of Ten', desc: 'Win a race on every course.' }
];

/* narrator: >= 40 original lines, picked by context. {n} = fighter name */
const NARRATOR = {
  start: ['Welcome to the arena! Please keep limbs inside the circle.', 'Fighters ready? Fighters probably ready!', 'Another fine day for polite violence.', 'Bounce pads are for fun. Walls are for crying on.'],
  first: ['First blood! Well, first confetti.', 'And the scoreboard wakes up!', 'That one counts. Everyone saw it.'],
  kill: ['{n} with the point!', 'Bzzzt. That is a score.', 'Somebody call a very polite ambulance.', 'Smooth. Suspiciously smooth.', 'Oof. That one had paperwork.', 'Nice shot! Or lucky shot! Who can say!', 'Targeting computers are fully operational.', 'Direct hit! Gently, but directly.'],
  streak: ['Streak! The crowd goes mildly wild.', 'Is {n} on fire? Check the extinguisher.', 'Three in a row! The mascot is jealous.', 'Unstoppable! (Please stop. Just a little.)'],
  comeback: ['A comeback! I did not have this in my notes.', 'Down but not out! Mostly not out!', 'The underdog has found its bark.'],
  flawless: ['Flawless! Not a scratch! Not even a smudge.', 'That was clean enough to eat off of.'],
  close: ['This is closer than a hug in an elevator!', 'Next point wins! Hold your applause!', 'Match point! My heart is a tiny drum.'],
  rematch: ['Back for more? Love the energy.', 'Rematch! The arena was getting lonely.', 'One more match. There is always one more match.'],
  idle: ['Is this a standoff or a nap?', 'Fighting is encouraged. It is the whole job.', 'Somebody shoot something. Anything. The walls are available.', 'I have been told to fill silence. So: hello.'],
  win: ['And that is the match! Throw the confetti!', 'Champion! I think! I need a bigger scoreboard.'],
  lose: ['Better luck next time! There will be a next time!', 'You lost, but your hat looked incredible.'],
  pop: ['Pop! Jelly confetti everywhere.', 'That block had a family. A jelly family.'],
  tele: ['Whoosh! Physics took the day off.', 'Teleporter use detected. Hair is fine.'],
  boss: ['Overclock! Or is it Overcluck? Either way: run!', 'The champion enters! Please applaud nervously.', 'Phase change! The boss got a haircut.']
};

const TIPS = ['Press E (Y or RB on a gamepad, SP on touch) for your battler\'s special attack.', 'Every battler has a combo perk: chain hits to trigger it.', 
  'Dash through bullets, not walls. Walls always win.', 'Pickups telegraph with a growing ring before they appear.',
  'Mirror panels bounce your bullet once. Plan your angles!', 'Jelly blocks soak up a hit, then pop. Hide behind them briefly.',
  'Bots never cheat. If one dodges you, it saw you coming.', 'Spawn protection lasts one second. Use it to line up!',
  'Strafe! Standing still is how you become a target.', 'Stars unlock hats, trails, skins and color variants in the Wardrobe.',
  'Sniper Sue shoots slowly but straight. Patience wins.', 'Scatter is scary up close, harmless from far away.', 'Press M to mute, P to pause, F3 for debug.'
];

/* Tournament ladder (5 rounds) */
const TOURNEY = [
  { name: 'Warm-Up', arena: 'crossfire', diff: 'easy', persona: 'rusher', rival: 'Wobble', fighter: 'zip', limit: 3, hazards: false },
  { name: 'Pillar Talk', arena: 'pillars', diff: 'normal', persona: 'sniper', rival: 'Pillar Pete', fighter: 'sue', limit: 3, hazards: false },
  { name: 'Lost in the Maze', arena: 'maze', diff: 'normal', persona: 'trickster', rival: 'Mazey', fighter: 'ricochet', limit: 3, hazards: false },
  { name: 'Ring of Fire', arena: 'ring', diff: 'normal', persona: 'rusher', rival: 'Blaze', fighter: 'scatter', limit: 3, hazards: true },
  { name: 'Overclock', arena: 'bunker', diff: 'hard', persona: 'trickster', rival: 'OVERCLOCK', fighter: 'bulwark', limit: 3, hazards: false, boss: true }
];
// who: 'you' | 'rival' | 'ann' (announcer) | 'mascot'
const CUTSCENES = {
  intro: [
    { who: 'ann', text: 'Welcome to the Neon League! Newcomer, please sign the waiver.' },
    { who: 'you', text: 'I signed it. It said "pew pew".' },
    { who: 'ann', text: 'Correct! Beat five rivals to face the champion, Overcook!' },
    { who: 'mascot', text: 'OVERCLOCK.' }
  ],
  0: [{ who: 'rival', text: 'I am Wobble! I am very fast and slightly dizzy!' }, { who: 'you', text: 'Warm-up round. Gentle, right?' }],
  1: [{ who: 'rival', text: 'Pillar Pete. I like pillars. Pillars like me.' }, { who: 'you', text: 'Please do not hide behind all of them.' }],
  2: [{ who: 'rival', text: 'Mazey here. Try to find me. I have moved. Twice.' }, { who: 'ann', text: 'The maze has teleporters! Do not eat the walls!' }],
  3: [{ who: 'rival', text: 'Blaze! The floor is lava. Okay, it is "mildly zappy".' }, { who: 'mascot', text: 'WATCH THE FLOOR.' }],
  4: [{ who: 'rival', text: 'I am OVERCLOCK. I have a shield and a plan.' }, { who: 'ann', text: 'Folks, that is the champion, Overcluck!' }, { who: 'mascot', text: 'OVERCLOCK. I give up.' }],
  win: [{ who: 'ann', text: 'The new champion! Everyone say "Over... clack"!' }, { who: 'rival', text: 'Good duel. I will be in my shed.' }, { who: 'you', text: 'Same time next season?' }],
  flawless: [{ who: 'mascot', text: 'FLAWLESS. I made a new sign.' }, { who: 'ann', text: 'Not one point lost! The League is renaming a trophy after you!' }, { who: 'you', text: 'Can it be a small trophy? For the hat shelf.' }]
};
const CREDITS = ['PEW!-PEW!', 'The 4K edition', '', 'Design, code, sound, art', 'All built in code', 'Produced by Jack Orville Rose Jr', '', '3D engine: three.js', 'Photographed surfaces and skies: Poly Haven, ambientCG (CC0)', 'Leaves: EZ-Tree by Daniel Greenheck (MIT)', 'Reflections: Autoshop 01, Poly Haven', 'Lettering: Saira', '', 'Fighters', 'Volt  -  Bulwark  -  Zip', 'Sniper Sue  -  Scatter  -  Ricochet', '', 'Special thanks', 'The tiny mascot with the sign', 'Everyone who said "one more match"', '', 'No blood. No brands. No problem.', 'v' + VERSION];

/* =====================================================================
   2b. BATTLERS: 6 originals + 100 generated, each a unique combination of
   ship hull, weapon, special attack, combo perk, idle animation and thruster
   ===================================================================== */
// weapon kinds: firing behaviour + base stats (damage per second kept in a 38-50 band)
const WEAPON_KINDS = {
  blaster:   { name: 'Blaster',       desc: 'Reliable single shots',            dmg: 12, fireInt: 0.26, bSpeed: 640, life: 1.15, spread: 0.05, pellets: 1, fan: 0, bounce: 0 },
  scatter:   { name: 'Scattergun',    desc: '3-pellet fan, short range',        dmg: 8,  fireInt: 0.50, bSpeed: 600, life: 0.48, spread: 0.04, pellets: 3, fan: 0.2, bounce: 0 },
  rail:      { name: 'Rail Rifle',    desc: 'Slow, fast and hard-hitting',      dmg: 25, fireInt: 0.62, bSpeed: 920, life: 1.5,  spread: 0,    pellets: 1, fan: 0, bounce: 0 },
  bouncer:   { name: 'Bouncer',       desc: 'Shots bounce off walls once',      dmg: 11, fireInt: 0.28, bSpeed: 620, life: 1.3,  spread: 0.09, pellets: 1, fan: 0, bounce: 1 },
  burst:     { name: 'Burst Rifle',   desc: '3-round bursts',                   dmg: 9,  fireInt: 0.62, bSpeed: 680, life: 1.1,  spread: 0.04, pellets: 1, fan: 0, bounce: 0, burst: 3 },
  wave:      { name: 'Wave Gun',      desc: 'Shots weave side to side',         dmg: 13, fireInt: 0.30, bSpeed: 520, life: 1.4,  spread: 0.02, pellets: 1, fan: 0, bounce: 0 },
  homing:    { name: 'Seeker',        desc: 'Shots curve toward enemies',       dmg: 7.5, fireInt: 0.36, bSpeed: 440, life: 1.3,  spread: 0.06, pellets: 1, fan: 0, bounce: 0 },
  boomerang: { name: 'Boomerang',     desc: 'Shots fly out and come back',      dmg: 14, fireInt: 0.42, bSpeed: 620, life: 1.2,  spread: 0.03, pellets: 1, fan: 0, bounce: 0 },
  twin:      { name: 'Twin Guns',     desc: 'Two parallel shots',               dmg: 6.5,  fireInt: 0.30, bSpeed: 640, life: 1.1,  spread: 0.04, pellets: 1, fan: 0, bounce: 0, twin: 1 },
  heavy:     { name: 'Mortar',        desc: 'Big slow shells that explode',     dmg: 18, fireInt: 0.58, bSpeed: 420, life: 1.3,  spread: 0.03, pellets: 1, fan: 0, bounce: 0, big: 1 },
  splitter:  { name: 'Splitter',      desc: 'Shots split into three mid-air',   dmg: 11, fireInt: 0.36, bSpeed: 560, life: 1.1,  spread: 0.04, pellets: 1, fan: 0, bounce: 0 },
  gatling:   { name: 'Gatling',       desc: 'Spins up to a blistering rate',    dmg: 6.5, fireInt: 0.14, bSpeed: 700, life: 1.0,  spread: 0.1,  pellets: 1, fan: 0, bounce: 0 },
  flak:      { name: 'Flak Cannon',   desc: 'Shells burst into shrapnel',       dmg: 9, fireInt: 0.42, bSpeed: 560, life: 0.55, spread: 0.04, pellets: 1, fan: 0, bounce: 0 },
  needle:    { name: 'Needler',       desc: 'Tiny, very fast darts',            dmg: 4.5,  fireInt: 0.11, bSpeed: 980, life: 0.8,  spread: 0.05, pellets: 1, fan: 0, bounce: 0 }
};
// special attacks (E / Y / SP button)
const SPECIALS = {
  nova:      { name: 'Nova Ring',      desc: 'Fires a ring of 12 shots',              cd: 9 },
  barrage:   { name: 'Barrage',        desc: '6 rapid shots at your aim',             cd: 8 },
  shockwave: { name: 'Shockwave',      desc: 'Blasts nearby enemies away',           cd: 8 },
  blink:     { name: 'Blink',          desc: 'Teleport forward a short distance',     cd: 6 },
  shieldup:  { name: 'Barrier',        desc: '+40 shield instantly',                  cd: 12 },
  repair:    { name: 'Repair Kit',     desc: 'Heal 35 health',                        cd: 14 },
  turret:    { name: 'Drone Turret',   desc: 'Drops a turret that fires for 5s',      cd: 12 },
  mine:      { name: 'Trap Mine',      desc: 'Drops a mine that explodes on enemies', cd: 7 },
  salvo:     { name: 'Missile Salvo',  desc: '3 homing missiles',                     cd: 9 },
  overdrive: { name: 'Overdrive',      desc: 'Faster firing and moving for 3s',       cd: 12 },
  charge:    { name: 'Ram Charge',     desc: 'Long dash that rams for damage',        cd: 8 },
  freeze:    { name: 'Freeze Pulse',   desc: 'Slows nearby enemies for 2.5s',         cd: 10 },
  magnet:    { name: 'Tractor Beam',   desc: 'Pulls nearby enemies toward you',       cd: 9 },
  laser:     { name: 'Laser Lance',    desc: 'Instant beam that pierces enemies',     cd: 9 }
};
const COMBO_PERKS = {
  charger: { name: 'Charger',  desc: 'Combo x5 fully recharges your special' },
  vampire: { name: 'Vampire',  desc: 'Each combo hit heals 3' },
  blaze:   { name: 'Blaze',    desc: 'Combo x3+: bigger bullets, +15% damage' },
  haste:   { name: 'Haste',    desc: 'Combo x3+: move 15% faster' },
  echo:    { name: 'Echo',     desc: 'Every 4th combo hit fires a free shot' },
  stunner: { name: 'Stunner',  desc: 'Combo x5+: hits briefly stun' }
};
const HULLS = ['volt', 'bulwark', 'zip', 'sue', 'scatter', 'ricochet', 'saucer', 'dart', 'cog', 'blob', 'kite', 'cross', 'crescent', 'tri', 'pod', 'spiky'];
const HULL_CLASS = { volt: 'medium', bulwark: 'heavy', zip: 'light', sue: 'medium', scatter: 'medium', ricochet: 'medium', saucer: 'medium', dart: 'light', cog: 'heavy', blob: 'heavy', kite: 'light', cross: 'medium', crescent: 'light', tri: 'medium', pod: 'heavy', spiky: 'medium' };
const CLASS_STATS = { light: { hp: 78, speed: 285, dashCd: 1.4, shield: 0 }, medium: { hp: 100, speed: 235, dashCd: 1.6, shield: 0 }, heavy: { hp: 135, speed: 192, dashCd: 2.0, shield: 20 } };
const IDLE_ANIMS = ['bob', 'spin', 'pulse', 'wobble', 'hover', 'jitter', 'orbit', 'sway'];
const THRUSTERS = ['flame', 'ion', 'smoke', 'sparkle', 'rainbow'];

// the six originals keep their tuned stats and gain the new systems
const ORIGINAL_EXTRA = {
  volt: { wk: 'blaster', special: 'overdrive', perk: 'charger', idle: 'bob', thrust: 'ion' },
  bulwark: { wk: 'blaster', wkName: 'Heavy Blaster', special: 'shieldup', perk: 'vampire', idle: 'sway', thrust: 'smoke' },
  zip: { wk: 'blaster', wkName: 'Rapid Blaster', special: 'blink', perk: 'haste', idle: 'jitter', thrust: 'flame' },
  sue: { wk: 'rail', special: 'laser', perk: 'stunner', idle: 'hover', thrust: 'ion' },
  scatter: { wk: 'scatter', special: 'shockwave', perk: 'blaze', idle: 'pulse', thrust: 'flame' },
  ricochet: { wk: 'bouncer', special: 'nova', perk: 'echo', idle: 'orbit', thrust: 'sparkle' }
};
const ORIGINAL_PEW = { volt: { w: 'square', f: 560, s: 0.35, d: 0.09, n: 0.08, e: 0 }, bulwark: { w: 'sawtooth', f: 260, s: 0.45, d: 0.14, n: 0.14, e: 0 }, zip: { w: 'square', f: 880, s: 0.5, d: 0.06, n: 0.04, e: 0 },
  sue: { w: 'sawtooth', f: 1200, s: 0.2, d: 0.2, n: 0.1, e: 0.08 }, scatter: { w: 'triangle', f: 340, s: 0.5, d: 0.1, n: 0.2, e: 0 }, ricochet: { w: 'sine', f: 700, s: 1.8, d: 0.12, n: 0.03, e: 0.06 } };
FIGHTERS.forEach(f => { f.pew = ORIGINAL_PEW[f.id]; f.face = 'plate'; f.ant = f.id === 'bulwark' ? 'none' : 'ball'; f.trimP = -1; });
FIGHTERS.forEach(f => { const x = ORIGINAL_EXTRA[f.id]; Object.assign(f, { hull: f.id, wk: x.wk, wkName: x.wkName || WEAPON_KINDS[x.wk].name, special: x.special, perk: x.perk, idle: x.idle, thrust: x.thrust, cls: HULL_CLASS[f.id], spCd: SPECIALS[x.special].cd, original: true }); });

const BATTLER_PRE = ['Blaze', 'Nova', 'Echo', 'Vex', 'Rift', 'Pixel', 'Comet', 'Ion', 'Hex', 'Glitch', 'Turbo', 'Frost', 'Ember', 'Quark', 'Laser', 'Orbit', 'Static', 'Prism', 'Volt', 'Nebula', 'Jinx', 'Rocket', 'Shadow', 'Sonic', 'Zap'];
const BATTLER_SUF = ['Viper', 'Moth', 'Hornet', 'Raven', 'Gecko', 'Falcon', 'Shark', 'Badger', 'Wasp', 'Otter', 'Lynx', 'Mantis', 'Kraken', 'Panda', 'Cobra', 'Jackal', 'Bison', 'Squid', 'Fox', 'Yeti'];
const FACES = ['plate', 'visor', 'mono', 'lens', 'grille'], ANTENNAS = ['ball', 'double', 'horns', 'ring', 'none'];
const BATTLERS = FIGHTERS.slice();
(function genBattlers() {
  const R = mulberry32(424242), wks = Object.keys(WEAPON_KINDS), sps = Object.keys(SPECIALS), pks = Object.keys(COMBO_PERKS), used = new Set(FIGHTERS.map(f => f.hull + '|' + (ORIGINAL_EXTRA[f.id].wk) + '|' + f.special)), looks = new Set(FIGHTERS.map(f => f.hull + '|' + f.id + '|plate|' + (f.id === 'bulwark' ? 'none' : 'ball') + '|orig'));
  for (let i = 0; i < 100; i++) {
    let hull, wk, sp, key, tries = 0, face, ant, trimP, look;
    do { hull = HULLS[(i * 7 + tries * 3 + Math.floor(R() * 16)) % 16]; wk = wks[(i * 5 + Math.floor(R() * 14)) % 14]; sp = sps[(i * 3 + tries + Math.floor(R() * 14)) % 14]; key = hull + '|' + wk + '|' + sp;
      face = FACES[Math.floor(R() * FACES.length)]; ant = ANTENNAS[Math.floor(R() * ANTENNAS.length)]; trimP = Math.floor(R() * 6); look = hull + '|' + wk + '|' + face + '|' + ant + '|' + trimP; tries++; } while ((used.has(key) || looks.has(look)) && tries < 400);
    used.add(key); looks.add(look);
    const W = WEAPON_KINDS[wk], cls = HULL_CLASS[hull], C = CLASS_STATS[cls], j = () => 0.92 + R() * 0.16;
    const hue = Math.round((i * 137.508 + 20) % 360);
    BATTLERS.push({
      id: 'b' + (i + 1), name: BATTLER_PRE[i % 25] + ' ' + BATTLER_SUF[(i * 7) % 20], hue, sat: 80 + Math.floor(R() * 20), lit: 55 + Math.floor(R() * 10),
      bio: cls[0].toUpperCase() + cls.slice(1) + ' ' + hull + ' hull with a ' + W.name.toLowerCase() + '.', perk: SPECIALS[sp].name + ': ' + SPECIALS[sp].desc, weak: cls === 'light' ? 'Low health' : cls === 'heavy' ? 'Slow' : 'Jack of all trades',
      hp: Math.round(C.hp * j()), speed: Math.round(C.speed * j()), fireInt: +(W.fireInt * j()).toFixed(3), dashCd: +(C.dashCd * j()).toFixed(2), spread: W.spread, bSpeed: Math.round(W.bSpeed * j()), dmg: Math.round(W.dmg * j() * 10) / 10,
      pellets: W.pellets, fan: W.fan, life: W.life, bounce: W.bounce, shield: C.shield,
      hull, wk, wkName: W.name, special: sp, perk: pks[(i + Math.floor(R() * 6)) % 6], idle: IDLE_ANIMS[(i + Math.floor(R() * 8)) % 8], thrust: THRUSTERS[(i * 3 + Math.floor(R() * 5)) % 5], cls, spCd: SPECIALS[sp].cd, original: false, face, ant, trimP,
      pew: { w: ['square', 'sawtooth', 'triangle', 'sine'][Math.floor(R() * 4)], f: Math.round(220 + R() * 1100), s: +(R() < 0.25 ? 1.3 + R() * 1.2 : 0.2 + R() * 0.5).toFixed(2), d: +(0.05 + R() * 0.13).toFixed(3), n: +(R() * 0.16).toFixed(2), e: R() < 0.3 ? +(0.04 + R() * 0.06).toFixed(2) : 0 }
    });
  }
})();

/* =====================================================================
   3. LAYOUT, INPUT (keyboard+mouse, gamepad, touch) AND AUDIO
   ===================================================================== */
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d'), glCanvas = document.getElementById('gl');
// L: layout. "stage" units: UI is drawn in stage units, arena is placed inside via (ax, ay, as)
const L = { w: 1280, h: 760, s: 1, k: 1, cw: 1280, ch: 760, portrait: false, ax: 0, ay: 40, as: 1, safe: { t: 0, r: 0, b: 0, l: 0 } };
const Q = { level: 2, particles: 900, glow: true, res: 1 };          // quality (adaptive)

/* ---------------------------------------------------------------------
   INPUT
   --------------------------------------------------------------------- */
const T = { moveId: null, mox: 0, moy: 0, mx: 0, my: 0, aimId: null, aox: 0, aoy: 0, ax: 0, ay: 0, dashId: null, dashEdge: false, dashHeld: false, pauseEdge: false, emoteEdge: false, emoteN: 0 };
const Input = {
  keys: new Set(), pressed: new Set(), nav: {}, ptr: [], last: 'kb', touchUI: false, touchMode: false,
  mouse: { x: 0, y: 0, down: false, rdown: false, rEdge: false, moved: false },
  P: [], capture: null, konami: 0, konamiHit: false, anyPress: false, blocked: false, padDropped: -1,
  coarse: false,

  init() {
    this.wheel = 0; this.wheelAcc = 0; window.addEventListener('wheel', e => { this.wheelAcc += e.deltaY / (L.s || 1); }, { passive: true });
    try { this.coarse = matchMedia('(pointer: coarse)').matches; } catch (e) { }
    if (this.coarse) { this.touchUI = true; this.last = 'touch'; }
    for (let i = 0; i < 8; i++) this.P.push({ conn: false, lx: 0, ly: 0, rx: 0, ry: 0, b: [], p: [], v: [], aim: 0, hasAim: false });
    const kd = e => {
      Sound.init();
      if (this.capture) { const f = this.capture; this.capture = null; e.preventDefault(); f(e.code); return; }
      if (!e.repeat) { this.pressed.add(e.code); this.anyPress = true; this.trackKonami(e.code); }
      this.keys.add(e.code); this.last = 'kb'; if (!this.coarse) this.touchUI = false;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
    };
    window.addEventListener('keydown', kd);
    window.addEventListener('keyup', e => { this.keys.delete(e.code); });
    window.addEventListener('blur', () => this.clearAll());
    window.addEventListener('gamepaddisconnected', e => { this.padDropped = e.gamepad.index; });
    window.addEventListener('gamepadconnected', () => { this.last = 'pad'; });
    canvas.addEventListener('contextmenu', e => e.preventDefault());
    canvas.addEventListener('pointerdown', e => this.onDown(e));
    canvas.addEventListener('pointermove', e => this.onMove(e));
    canvas.addEventListener('pointerup', e => this.onUp(e));
    canvas.addEventListener('pointercancel', e => this.onUp(e));
    document.addEventListener('touchcancel', () => this.clearTouches());
    ['gesturestart', 'gesturechange', 'dblclick'].forEach(n => document.addEventListener(n, e => e.preventDefault()));
  },
  clearTouches() { T.moveId = T.aimId = T.dashId = null; T.dashHeld = false; T.mx = T.my = T.ax = T.ay = 0; },
  clearAll() { this.keys.clear(); this.mouse.down = false; this.mouse.rdown = false; this.clearTouches(); },
  trackKonami(code) {
    const seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    this.konami = (code === seq[this.konami]) ? this.konami + 1 : (code === seq[0] ? 1 : 0);
    if (this.konami === seq.length) { this.konami = 0; this.konamiHit = true; }
  },
  toStage(cx, cy) { return { x: cx / L.s, y: cy / L.s }; },
  mouseStage() { return this.toStage(this.mouse.x, this.mouse.y); },
  takeKeys() { try { if (!document.hasFocus()) window.focus(); if (document.activeElement !== canvas) canvas.focus({ preventScroll: true }); } catch (e) { } },
  onDown(e) {
    if (e.pointerType !== 'mouse' || e.button === 1) e.preventDefault(); this.takeKeys(); Sound.init();
    const touch = e.pointerType !== 'mouse';
    try { canvas.setPointerCapture(e.pointerId); } catch (_) { }
    this.anyPress = true;
    if (touch) { this.last = 'touch'; this.touchUI = true; } else { this.last = 'kb'; if (!this.coarse) this.touchUI = false; }
    const m = this.mouse;
    if (!touch) { m.x = e.clientX; m.y = e.clientY; if (e.button === 2) { m.rdown = true; m.rEdge = true; } else if (e.button === 1) { m.mEdge = true; } else { m.down = true; } m.moved = true; }
    if (touch && this.touchMode) { this.touchDown(e.pointerId, e.clientX, e.clientY); return; }
    const s = this.toStage(e.clientX, e.clientY);
    this.ptr.push({ type: 'down', x: s.x, y: s.y, id: e.pointerId, touch, btn: e.button });
  },
  onMove(e) {
    const touch = e.pointerType !== 'mouse';
    if (!touch) { this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.moved = true; }
    if (touch) {
      if (e.pointerId === T.moveId) { T.mx = e.clientX; T.my = e.clientY; return; }
      if (e.pointerId === T.aimId) { T.ax = e.clientX; T.ay = e.clientY; return; }
      if (e.pointerId === T.dashId) return;
    }
    const s = this.toStage(e.clientX, e.clientY);
    this.ptr.push({ type: 'move', x: s.x, y: s.y, id: e.pointerId, touch });
  },
  onUp(e) {
    const touch = e.pointerType !== 'mouse';
    if (!touch) { if (e.button === 2) this.mouse.rdown = false; else if (e.button !== 1) this.mouse.down = false; }
    if (touch) {
      if (e.pointerId === T.moveId) { T.moveId = null; T.mx = T.my = 0; return; }
      if (e.pointerId === T.aimId) { T.aimId = null; T.ax = T.ay = 0; return; }
      if (e.pointerId === T.dashId) { T.dashId = null; T.dashHeld = false; return; }
    }
    const s = this.toStage(e.clientX, e.clientY);
    this.ptr.push({ type: 'up', x: s.x, y: s.y, id: e.pointerId, touch });
  },
  /* floating twin-stick: left half moves, right half aims+fires. Dash/pause/emote are fixed buttons. */
  touchLayout() {
    const sz = Save.data.settings.touchSize, sf = L.safe;
    const dashR = 46 * sz, base = Math.min(L.cw, L.ch);
    return {
      dash: { x: L.cw - sf.r - dashR - 26, y: L.ch - sf.b - dashR - 34 - (L.portrait ? 30 : 0), r: dashR },
      special: { x: L.cw - sf.r - dashR * 3.1 - 26, y: L.ch - sf.b - dashR * 0.8 - 34 - (L.portrait ? 30 : 0), r: dashR * 0.78 },
      emote: { x: L.cw - sf.r - 36 * sz - 24, y: L.ch - sf.b - dashR * 2 - 86 - (L.portrait ? 30 : 0), r: 24 * sz },
      pause: { x: L.portrait ? L.cw / 2 : L.cw - sf.r - 34, y: sf.t + 28, r: 22 },
      zoom: { x: L.portrait ? L.cw / 2 - 56 : L.cw - sf.r - 146, y: sf.t + (L.portrait ? 26 : 28), r: 22 },
      full: { x: L.portrait ? L.cw / 2 + 56 : L.cw - sf.r - 90, y: sf.t + 28, r: 22 },
      stick: 62 * sz, base
    };
  },
  touchDown(id, x, y) {
    const lay = this.touchLayout(), d = (b) => Math.hypot(x - b.x, y - b.y);
    if (d(lay.dash) < lay.dash.r * 1.35) { T.dashId = id; T.dashEdge = true; T.dashHeld = true; return; }
    if (d(lay.special) < lay.special.r * 1.3) { T.spEdge = true; return; }
    if (d(lay.zoom) < lay.zoom.r * 1.2) { cycleZoom(); return; }
    if (d(lay.full) < lay.full.r * 1.2) { toggleFull(); return; }
    if (d(lay.pause) < lay.pause.r * 1.2) { T.pauseEdge = true; return; }
    if (d(lay.emote) < lay.emote.r * 1.5) { T.emoteEdge = true; return; }
    if (x < L.cw / 2) { if (T.moveId === null) { T.moveId = id; T.mox = T.mx = x; T.moy = T.my = y; } }
    else if (T.aimId === null) { T.aimId = id; T.aox = T.ax = x; T.aoy = T.ay = y; }
  },
  /* called once per frame BEFORE scene update */
  begin() {
    this.wheel = this.wheelAcc || 0; this.wheelAcc = 0;
    this.pollPads();
    const n = this.nav = { up: false, down: false, left: false, right: false, ok: false, back: false, start: false };
    const p = this.pressed;
    if (p.has('ArrowUp') || p.has('KeyW')) n.up = true;
    if (p.has('ArrowDown') || p.has('KeyS')) n.down = true;
    if (p.has('ArrowLeft') || p.has('KeyA')) n.left = true;
    if (p.has('ArrowRight') || p.has('KeyD')) n.right = true;
    if (p.has('Enter') || p.has('Space') || p.has('NumpadEnter')) n.ok = true;
    if (p.has('Escape') || p.has('Backspace')) n.back = true;
    if (p.has('KeyP') || p.has('Escape')) n.start = true;
    for (let i = 0; i < 8; i++) {
      const g = this.P[i]; if (!g.conn) continue;
      if (this.padEdge(i, 12)) n.up = true; if (this.padEdge(i, 13)) n.down = true;
      if (this.padEdge(i, 14)) n.left = true; if (this.padEdge(i, 15)) n.right = true;
      if (this.padEdge(i, 0)) n.ok = true; if (this.padEdge(i, 1)) n.back = true; if (this.padEdge(i, 9)) n.start = true;
      const f = (v, pv) => Math.abs(v) > 0.6 && Math.abs(pv) <= 0.6;
      if (f(g.ly, g.ply || 0)) { if (g.ly < 0) n.up = true; else n.down = true; }
      if (f(g.lx, g.plx || 0)) { if (g.lx < 0) n.left = true; else n.right = true; }
    }
    if (T.pauseEdge) { n.start = true; }
  },
  /* called once per frame AFTER scene update */
  end() {
    this.pressed.clear(); this.ptr.length = 0; this.anyPress = false; this.konamiHit = false;
    this.mouse.rEdge = false; this.mouse.mEdge = false; T.dashEdge = false; T.spEdge = false; T.pauseEdge = false; T.emoteEdge = false; this.padDropped = -1;
    for (let i = 0; i < 8; i++) { const g = this.P[i]; g.p = g.b.slice(); g.plx = g.lx; g.ply = g.ly; }
  },
  pollPads() {
    let gps = [];
    try { gps = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) { }
    for (let i = 0; i < 8; i++) {
      const g = this.P[i], raw = gps[i];
      if (!raw || !raw.connected) { g.conn = false; g.b = []; continue; }
      g.conn = true;
      const ax = raw.axes || [];
      g.lx = fin(ax[0]); g.ly = fin(ax[1]); g.rx = fin(ax[2]); g.ry = fin(ax[3]);
      g.b = []; g.v = [];
      for (let b = 0; b < 17; b++) { const bt = raw.buttons[b]; g.b[b] = !!(bt && (bt.pressed || bt.value > 0.5)); g.v[b] = bt ? bt.value : 0; }
      if (g.b.some(Boolean) || Math.hypot(g.lx, g.ly) > 0.5) { this.last = 'pad'; if (!this.coarse) this.touchUI = false; }
    }
  },
  padEdge(i, b) { const g = this.P[i]; return !!(g && g.b[b] && !g.p[b]); },
  connectedPads() { const r = []; for (let i = 0; i < 8; i++) if (this.P[i].conn) r.push(i); return r; },
  padAnyEdge(i) { const g = this.P[i]; return !!g && g.b.some((v, b) => v && !g.p[b]); },

  /* ---- key helpers using remappable bindings ---- */
  actionDown(a) { const k = Save.data.keys[a] || DEFAULT_KEYS[a]; return k.some(c => this.keys.has(c)); },
  actionEdge(a) { const k = Save.data.keys[a] || DEFAULT_KEYS[a]; return k.some(c => this.pressed.has(c)); },
  keyName(code) { return String(code).replace('Key', '').replace('Digit', '').replace('Arrow', '').replace('Left', 'L-').replace('ShiftL-', 'L-Shift').replace('Right', 'R-').replace('ShiftR-', 'R-Shift'); },

  /* ---- device reads: return {mx,my, ang, aimActive, auto, fire, dash, emote} ---- */
  readKb() {
    const o = { mx: 0, my: 0, ang: 0, aimActive: false, auto: false, fire: false, dash: false, emote: 0, src: 'kb', has: true };
    const arrow = c => this.keys.has(c);   // arrow keys always move too, alongside the remappable keys
    let x = ((this.actionDown('right') || arrow('ArrowRight')) ? 1 : 0) - ((this.actionDown('left') || arrow('ArrowLeft')) ? 1 : 0);
    let y = ((this.actionDown('down') || arrow('ArrowDown')) ? 1 : 0) - ((this.actionDown('up') || arrow('ArrowUp')) ? 1 : 0);
    const m = hyp(x, y) || 1; o.mx = x / m * (x || y ? 1 : 0); o.my = y / m * (x || y ? 1 : 0);
    if (this.mouse.moved) { o.mouse = true; o.aimActive = true; } else o.auto = true;
    o.fire = this.actionDown('fire') || this.mouse.down;
    o.dash = this.actionEdge('dash') || this.mouse.rEdge; o.special = this.actionEdge('special') || this.mouse.mEdge;
    for (let i = 1; i <= 4; i++) if (this.pressed.has('Digit' + i)) o.emote = i;
    return o;
  },
  readTouch() {
    const o = { mx: 0, my: 0, ang: 0, aimActive: false, auto: false, fire: false, dash: false, emote: 0, src: 'touch', has: T.moveId !== null || T.aimId !== null || T.dashHeld };
    const R = this.touchLayout().stick;
    if (T.moveId !== null) { let dx = (T.mx - T.mox) / R, dy = (T.my - T.moy) / R; const m = hyp(dx, dy); if (m > 1) { dx /= m; dy /= m; } if (m > 0.12) { o.mx = dx; o.my = dy; } }
    if (T.aimId !== null) {
      const dx = T.ax - T.aox, dy = T.ay - T.aoy, m = hyp(dx, dy) / R;
      if (m > 0.18) { o.ang = Math.atan2(dy, dx); o.aimActive = true; o.fire = Save.data.settings.autoFire ? true : m > 0.75; }
      else o.fire = false;
      if (!o.aimActive) o.auto = Save.data.settings.autoFire;
    }
    o.dash = T.dashEdge; o.special = T.spEdge; if (T.emoteEdge) { T.emoteN = T.emoteN % 4 + 1; o.emote = T.emoteN; }
    return o;
  },
  readPad(i) {
    const g = this.P[i], o = { mx: 0, my: 0, ang: g.aim, aimActive: false, auto: false, fire: false, dash: false, emote: 0, src: 'pad', has: g.conn };
    if (!g.conn) return o;
    const dz = (x, y, d) => { const m = hyp(x, y); if (m < d) return [0, 0]; const k = Math.pow(Math.min(1, (m - d) / (1 - d)), 1.25) / m; return [x * k, y * k]; };
    const [lx, ly] = dz(g.lx, g.ly, 0.2); o.mx = lx; o.my = ly;
    if (hyp(g.rx, g.ry) > 0.3) { g.aim = Math.atan2(g.ry, g.rx); o.ang = g.aim; o.aimActive = true; g.hasAim = true; }
    else if (!g.hasAim) o.auto = true;
    o.fire = g.v[7] > 0.3 || g.b[0]; o.dash = this.padEdge(i, 6) || this.padEdge(i, 1) || (g.v[6] > 0.5 && !(g.p[6])); o.special = this.padEdge(i, 3) || this.padEdge(i, 5);
    if (this.padEdge(i, 2)) o.emote = 1; if (this.padEdge(i, 3)) { g.em = (g.em || 1) % 3 + 1; o.emote = g.em + 1; }
    return o;
  },
  /** merged single-player read: keyboard+mouse, touch and any connected pad all work at once */
  readAny() {
    const k = this.readKb(), t = this.readTouch(), pads = this.connectedPads().map(i => this.readPad(i));
    const o = { mx: k.mx, my: k.my, ang: 0, aimActive: false, auto: false, fire: k.fire, dash: k.dash, special: k.special, emote: k.emote, mouse: false };
    const add = d => { o.mx += d.mx; o.my += d.my; o.fire = o.fire || d.fire; o.dash = o.dash || d.dash; o.special = o.special || d.special; o.emote = o.emote || d.emote; };
    add(t); pads.forEach(add);
    const m = hyp(o.mx, o.my); if (m > 1) { o.mx /= m; o.my /= m; }
    let a = k;                                   // aim source = most recently used device
    if (this.last === 'pad' && pads.length) a = pads.find(p => p.aimActive) || pads[0]; else if (this.last === 'touch') a = t;
    o.ang = a.ang; o.aimActive = a.aimActive; o.auto = a.auto && !a.aimActive; o.mouse = !!a.mouse;
    return o;
  },
  read(dev) {
    if (!dev || dev.t === 'any') return this.readAny();
    if (dev.t === 'kb') return this.readKb();
    if (dev.t === 'touch') return this.readTouch();
    if (dev.t === 'pad') return this.readPad(dev.i);
    return this.readAny();
  },
  rumble(i, strong, weak, ms) {
    if (!Save.data.settings.rumble) return;
    try {
      const idx = i === 'any' ? this.connectedPads() : [i];
      const gps = navigator.getGamepads ? navigator.getGamepads() : [];
      for (const j of idx) { const g = gps[j], a = g && g.vibrationActuator; if (a && a.playEffect) { const p = a.playEffect('dual-rumble', { duration: ms, strongMagnitude: strong, weakMagnitude: weak }); if (p && p.catch) p.catch(() => { }); } }
    } catch (e) { }
  },
  haptic(ms) { if (Save.data.settings.haptics && this.touchUI && typeof navigator.vibrate === 'function') { try { navigator.vibrate(ms); } catch (e) { } } },
  /* glyph text that follows the last used device */
  prompt(a) {
    const d = this.last;
    const t = {
      move: { kb: 'WASD', pad: 'L-STICK', touch: 'LEFT THUMB' }, aim: { kb: 'MOUSE', pad: 'R-STICK', touch: 'RIGHT THUMB' },
      fire: { kb: 'CLICK / SPACE', pad: 'RT / A', touch: 'HOLD AIM STICK' }, dash: { kb: 'SHIFT / R-CLICK', pad: 'LT / B', touch: 'DASH BUTTON' }, special: { kb: 'E', pad: 'Y / RB', touch: 'SP BUTTON' },
      ok: { kb: 'ENTER', pad: 'A', touch: 'TAP' }, back: { kb: 'ESC', pad: 'B', touch: 'BACK' }, pause: { kb: 'P / ESC', pad: 'START', touch: 'II' }
    };
    return (t[a] || {})[d] || '';
  }
};

/* ---------------------------------------------------------------------
   AUDIO (Web Audio only; synthesized sfx + step-sequenced music; fails silently)
   --------------------------------------------------------------------- */
const N = s => s.trim().split(/\s+/).map(x => x === '.' ? null : +x);
const TRACKS = {          // one key family (A minor), tempo range 96-140
  menu: { bpm: 96, w: 'triangle', lw: 'sine', bass: N('0 . . 0 . . 7 . 5 . . 5 . . 3 .'), lead: N('12 . . . 15 . . . 19 . . . 17 . . . 15 . . . 12 . . . 10 . . . 7 . . .'), kick: 'x.......x.......', hat: '..x...x...x...x.', sn: '................', gl: .5 },
  m0: { bpm: 126, w: 'sawtooth', lw: 'square', bass: N('0 . 0 0 . 0 7 . 5 . 5 5 . 3 . 3'), lead: N('12 . 15 . 19 . 15 . 17 . 15 . 12 . 10 . 12 . 15 . 19 . 22 . 19 . 17 . 15 . 12 .'), kick: 'x...x...x...x...', hat: '.x.x.x.x.x.x.x.x', sn: '....x.......x...', gl: 1 },
  m1: { bpm: 130, w: 'sawtooth', lw: 'square', bass: N('0 . . 3 . . 5 . 7 . . 5 . . 3 .'), lead: N('19 . 17 . 15 . 12 . 15 . 17 . 19 . . . 22 . 19 . 17 . 15 . 17 . 19 . 15 . . .'), kick: 'x..x..x...x..x..', hat: 'x.x.x.x.x.x.x.xx', sn: '....x.......x..x', gl: 1 },
  m2: { bpm: 124, w: 'square', lw: 'triangle', bass: N('0 0 . . 7 7 . . 5 5 . . 3 3 . .'), lead: N('12 15 19 15 12 15 19 15 10 14 17 14 10 14 17 14 12 15 19 15 12 15 19 15 7 10 14 10 7 10 14 10'), kick: 'x...x...x...x.x.', hat: '..x...x...x...x.', sn: '....x.......x...', gl: 1 },
  m3: { bpm: 134, w: 'sawtooth', lw: 'square', bass: N('0 . 0 . 3 . 3 . 5 . 5 . 7 . 5 .'), lead: N('24 . 19 . 22 . 17 . 19 . 15 . 17 . 12 . 24 . 19 . 22 . 17 . 19 . 22 . 24 . . .'), kick: 'x.x.x.x.x.x.x.x.', hat: '.x.x.x.x.x.x.x.x', sn: '....x.......x...', gl: 1 },
  boss: { bpm: 140, w: 'sawtooth', lw: 'sawtooth', bass: N('0 0 . 0 1 . 1 . 0 0 . 0 7 . 6 .'), lead: N('12 . 13 . 12 . 15 . 12 . 13 . 12 . 19 . 24 . 22 . 24 . 19 . 17 . 15 . 13 . 12 . . .'), kick: 'x.xxx.x.x.xxx.x.', hat: 'xxxxxxxxxxxxxxxx', sn: '....x.......x.x.', gl: 1.1 },
  win: { bpm: 132, once: true, w: 'square', lw: 'square', bass: N('0 . . . 7 . . . 12 . . . . . . .'), lead: N('12 . 15 . 19 . 24 . . . 24 . 27 . . .'), kick: 'x...x...x.......', hat: '..x...x...x.....', sn: '................', gl: 1 },
  lose: { bpm: 90, once: true, w: 'triangle', lw: 'triangle', bass: N('0 . . . . . . . -5 . . . . . . .'), lead: N('15 . . 12 . . 10 . . 7 . . 3 . . .'), kick: 'x.......x.......', hat: '................', sn: '................', gl: 1 }
};
const Sound = {
  ctx: null, ready: false, track: null, want: 'menu', step: 0, nextT: 0, timer: 0, squeaky: false, last: {}, noiseBuf: null, vol: { m: 0.6, s: 0.8 },
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => { }); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const c = this.ctx = new AC();
      this.master = c.createGain(); this.master.connect(c.destination);
      this.duckG = c.createGain(); this.duckG.connect(this.master);
      this.musG = c.createGain(); this.musG.connect(this.duckG);
      this.sfxG = c.createGain(); this.sfxG.connect(this.master);
      const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = b; this.ready = true; this.hall(); this.applyVol();
      if (this.want) this.play(this.want);
    } catch (e) { this.ctx = null; this.ready = false; }
  },
  /* the echo of a big hall, and a crowd that murmurs and cheers */
  hall() { const c = this.ctx, n = Math.floor(c.sampleRate * 1.5), ir = c.createBuffer(2, n, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < n; i++) { const t = i / n; lp += ((Math.random() * 2 - 1) - lp) * (0.55 - 0.4 * t); d[i] = lp * Math.pow(1 - t, 3.2); } } const cv = c.createConvolver(); cv.buffer = ir; const g = c.createGain(); g.gain.value = 0.5; this.sfxG.connect(cv); cv.connect(g); g.connect(this.master); const s = c.createBufferSource(), f = c.createBiquadFilter(), f2 = c.createBiquadFilter(); s.buffer = this.noiseBuf; s.loop = true; f.type = 'bandpass'; f.frequency.value = 620; f.Q.value = 0.7; f2.type = 'lowpass'; f2.frequency.value = 1500; this.crowdG = c.createGain(); this.crowdG.gain.value = 0; s.connect(f); f.connect(f2); f2.connect(this.crowdG); this.crowdG.connect(this.sfxG); s.start(); },
  crowd(base) { if (!this.ready || this.crowdB === base) return; this.crowdB = base; this.crowdG.gain.setTargetAtTime(base, this.ctx.currentTime, 0.6); },
  cheer(k = 1) { if (!this.ready) return; const t = this.ctx.currentTime, g = this.crowdG.gain; g.cancelScheduledValues(t); g.setTargetAtTime(0.30 * k, t, 0.10); g.setTargetAtTime(this.crowdB || 0.02, t + 0.9, 0.9); },
  clang(f = 1, v = 0.1, delay = 0) { for (const [r, a, d] of [[1, 1, 0.22], [2.76, 0.6, 0.16], [5.4, 0.35, 0.10], [8.9, 0.2, 0.06]]) this.tone(410 * f * r, d, 'sine', v * a, 0.985, delay); },
  applyVol() {
    if (!this.ready) return; const s = Save.data.settings, t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(s.mute ? 0 : 1, t, 0.02);
    this.musG.gain.setTargetAtTime(clamp(s.music, 0, 1) * 0.45, t, 0.02); this.sfxG.gain.setTargetAtTime(clamp(s.sfx, 0, 1) * 0.9, t, 0.02);
  },
  toggleMute() { Save.data.settings.mute = !Save.data.settings.mute; this.applyVol(); Save.save(); },
  duck(amt = 0.35, sec = 0.5) { if (!this.ready) return; const t = this.ctx.currentTime; this.duckG.gain.cancelScheduledValues(t); this.duckG.gain.setTargetAtTime(amt, t, 0.02); this.duckG.gain.setTargetAtTime(1, t + sec, 0.15); },
  tone(f, d, type = 'square', v = 0.25, slide = 0, delay = 0, dest = null) {
    if (!this.ready) return;
    try {
      const c = this.ctx, t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(Math.max(20, f), t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(dest || this.sfxG); o.start(t); o.stop(t + d + 0.03);
    } catch (e) { }
  },
  noise(d, v = 0.2, f0 = 3000, f1 = 800, delay = 0, dest = null) {
    if (!this.ready) return;
    try {
      const c = this.ctx, t = c.currentTime + delay, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = this.noiseBuf; f.type = 'bandpass'; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + d);
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      s.connect(f); f.connect(g); g.connect(dest || this.sfxG); s.start(t, Math.random() * 0.5); s.stop(t + d + 0.02);
    } catch (e) { }
  },
  /** all sfx share one "arcade blip" palette with slight random pitch variation */
  /** each battler's own "pew": waveform, start pitch, slide, length, noise and optional echo */
  pew(pf, human) {
    if (!this.ready || this.quiet || !pf) return; if (this.squeaky) { this.sfx('shot'); return; }
    const now = performance.now(), key = 'pew' + pf.f; if (this.last[key] && now - this.last[key] < 28) return; this.last[key] = now;
    const p = 1 + rnd(-0.05, 0.05), v = human ? 0.15 : 0.1;
    this.tone(pf.f * p, pf.d, pf.w, v, pf.s); if (pf.n > 0) this.noise(Math.min(0.08, pf.d), pf.n, 4200, 1200); if (pf.e) this.tone(pf.f * p * 1.5, pf.d * 0.7, pf.w, v * 0.5, pf.s, pf.e);
  },
  sfx(name, a = 1) {
    if (!this.ready || this.quiet) return;
    const now = performance.now(); if (this.last[name] && now - this.last[name] < 28) return; this.last[name] = now;
    const p = 1 + rnd(-0.06, 0.06) * (Save.data.settings.silly ? 0.4 : 1);
    switch (name) {
      case 'shot': if (this.squeaky) { this.tone(1300 * p, 0.09, 'sine', 0.22, 1.9); this.tone(1900 * p, 0.06, 'sine', 0.12, 0.8, 0.07); } else { this.tone(520 * p * a, 0.09, 'square', 0.13, 0.35); this.noise(0.05, 0.08, 4000, 1500); } break;
      case 'hit': this.clang(p * 1.15, 0.12); this.tone(120 * p, 0.1, 'sine', 0.3, 0.4); this.noise(0.08, 0.2, 2600, 500); break;
      case 'wall': this.clang(p * 2.1 * a, 0.035); this.noise(0.05, 0.10, 5200, 1800); break;
      case 'dash': this.noise(0.18, 0.16, 500, 3500); this.tone(300 * p, 0.14, 'sine', 0.12, 2.2); break;
      case 'pickup': this.tone(660 * p, 0.09, 'square', 0.17); this.tone(880 * p, 0.09, 'square', 0.17, 0, 0.07); this.tone(1320 * p, 0.16, 'square', 0.17, 0, 0.14); break;
      case 'spawn': this.tone(440 * p, 0.06, 'triangle', 0.1, 1.5); break;
      case 'start': this.tone(440, 0.1, 'square', 0.2); this.tone(660, 0.1, 'square', 0.2, 0, 0.1); this.tone(880, 0.22, 'square', 0.22, 0, 0.2); break;
      case 'ready': this.tone(330, 0.12, 'triangle', 0.2); break;
      case 'kill': this.noise(0.7, 0.55, 900, 70); this.tone(70, 0.55, 'sine', 0.6, 0.35); this.noise(0.12, 0.35, 5000, 900); for (let i = 0; i < 5; i++) this.clang(rnd(0.7, 2), 0.06, 0.18 + i * 0.11 + rnd(0.05)); break;
      case 'win': [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.14, 'square', 0.2, 0, i * 0.1)); break;
      case 'lose': [392, 330, 262, 196].forEach((f, i) => this.tone(f, 0.2, 'triangle', 0.25, 0, i * 0.14)); break;
      case 'click': this.tone(700 * p, 0.04, 'square', 0.12); break;
      case 'back': this.tone(420 * p, 0.06, 'square', 0.12); break;
      case 'move': this.tone(560 * p, 0.025, 'triangle', 0.07); break;
      case 'pop': this.noise(0.12, 0.2, 2500, 600); this.tone(1000 * p, 0.1, 'square', 0.12, 0.4); break;
      case 'duck': this.tone(1500 * p, 0.12, 'sine', 0.2, 1.7); this.tone(1100 * p, 0.08, 'sine', 0.15, 0.7, 0.1); break;
      case 'tele': this.tone(300, 0.3, 'sine', 0.2, 4); this.tone(1200, 0.2, 'triangle', 0.1, 0.3, 0.1); break;
      case 'pad': this.tone(220 * p, 0.2, 'sine', 0.25, 4); break;
      case 'warn': this.tone(300 + 400 * a, 0.08, 'square', 0.1); break;
      case 'zap': this.noise(0.25, 0.25, 5000, 400); this.tone(120, 0.2, 'sawtooth', 0.2, 0.5); break;
      case 'ding': this.tone(988, 0.1, 'sine', 0.2); this.tone(1319, 0.3, 'sine', 0.2, 0, 0.08); break;
      case 'boom': this.noise(0.55, 0.42, 1000 * a, 80); this.tone(78 * a, 0.45, 'sine', 0.5, 0.35); this.noise(0.08, 0.2, 5000, 1200); break;
      case 'star': this.tone(1568 * p, 0.05, 'sine', 0.1); break;
      case 'emote': this.tone(500 * p, 0.08, 'triangle', 0.15, 1.5); this.tone(700 * p, 0.1, 'triangle', 0.15, 1.2, 0.08); break;
      case 'pickupWarn': this.tone(880 * p, 0.04, 'sine', 0.06); break;
    }
  },
  voice(pitch = 1) { this.tone((260 + Math.random() * 160) * pitch, 0.045, 'square', 0.06); },
  play(name) {
    this.want = name;
    if (!this.ready) return;
    if (this.track === name && this.tr && !TRACKS[name].once) return;
    this.track = name; this.tr = TRACKS[name]; this.step = 0; this.nextT = this.ctx.currentTime + 0.06; this.done = false;
    if (!this.timer) this.timer = setInterval(() => this.sched(), 25);
  },
  stopMusic() { this.track = null; this.tr = null; this.want = null; },
  sched() {
    if (!this.ready || !this.tr) return;
    const c = this.ctx, tr = this.tr, sd = 60 / tr.bpm / 4;
    if (this.nextT < c.currentTime - 0.2) this.nextT = c.currentTime + 0.05;
    while (this.nextT < c.currentTime + 0.14) {
      const s = this.step, t = this.nextT - c.currentTime; // delay relative to now
      if (tr.once && s >= 16) { this.tr = null; break; }
      const b = tr.bass[s % tr.bass.length]; if (b !== null && b !== undefined) this.tone(110 * Math.pow(2, b / 12), sd * 1.7, tr.w, 0.16 * tr.gl, 0, t, this.musG);
      const l = tr.lead[s % tr.lead.length]; if (l !== null && l !== undefined) this.tone(220 * Math.pow(2, l / 12), sd * 1.5, tr.lw, 0.07 * tr.gl, 0, t, this.musG);
      if (tr.kick[s % 16] === 'x') this.tone(150, 0.12, 'sine', 0.4, 0.3, t, this.musG);
      if (tr.hat[s % 16] === 'x') this.noise(0.03, 0.05, 9000, 7000, t, this.musG);
      if (tr.sn[s % 16] === 'x') { this.noise(0.12, 0.12, 2500, 1500, t, this.musG); this.tone(190, 0.08, 'triangle', 0.1, 0.5, t, this.musG); }
      this.nextT += sd; this.step++;
    }
  }
};

/* =====================================================================
   4. PARTICLES, FLOATING TEXT, BULLET POOL, FIGHTER ENTITY
   ===================================================================== */
class Particles {
  constructor(n = 1200) {
    this.p = []; this.n = n; this.i = 0; this.count = 0;
    for (let k = 0; k < n; k++) this.p.push({ a: false, x: 0, y: 0, vx: 0, vy: 0, life: 0, max: 1, size: 3, col: '#fff', g: 0, drag: 0, shape: 0, rot: 0, vr: 0, add: false });
  }
  emit(x, y, vx, vy, life, size, col, o = {}) {
    if (this.count >= Q.particles) return;
    for (let t = 0; t < this.n; t++) {
      const p = this.p[this.i]; this.i = (this.i + 1) % this.n;
      if (!p.a) {
        p.a = true; p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.life = p.max = life; p.size = size; p.col = col;
        p.g = o.g || 0; p.drag = o.drag || 0; p.shape = o.shape || 0; p.rot = rnd(TAU); p.vr = o.vr || 0; p.add = !!o.add; this.count++; return;
      }
    }
  }
  burst(x, y, n, col, speed = 200, life = 0.4, size = 3, o = {}) {
    for (let i = 0; i < n; i++) { const a = rnd(TAU), s = speed * rnd(0.3, 1); this.emit(x, y, Math.cos(a) * s, Math.sin(a) * s, life * rnd(0.6, 1.2), size * rnd(0.6, 1.2), col, o); }
  }
  dir(x, y, ang, spread, n, col, speed, life, size, o = {}) {
    for (let i = 0; i < n; i++) { const a = ang + rnd(-spread, spread), s = speed * rnd(0.4, 1); this.emit(x, y, Math.cos(a) * s, Math.sin(a) * s, life * rnd(0.6, 1.1), size * rnd(0.6, 1.2), col, o); }
  }
  ring(x, y, col, size = 8, life = 0.35) { this.emit(x, y, 0, 0, life, size, col, { shape: 2, add: true }); }
  confetti(x, y, n, power = 360) {
    const cols = ['#ff5a6a', '#ffd23f', '#4cf29a', '#3fb6ff', '#ff7ac8', '#fff'];
    for (let i = 0; i < n; i++) { const a = rnd(TAU), s = power * rnd(0.2, 1); this.emit(x, y, Math.cos(a) * s, Math.sin(a) * s - 120, rnd(0.9, 1.7), rnd(3, 6), pick(cols), { shape: 1, g: 420, drag: 1.4, vr: rnd(-12, 12) }); }
  }
  update(dt) {
    let c = 0;
    for (let k = 0; k < this.n; k++) {
      const p = this.p[k]; if (!p.a) continue;
      p.life -= dt; if (p.life <= 0) { p.a = false; continue; }
      c++; const d = Math.max(0, 1 - p.drag * dt); p.vx *= d; p.vy = p.vy * d + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      if (p.shape === 2) p.size += 150 * dt;
    }
    this.count = c;
  }
  draw(c, add) {
    for (let k = 0; k < this.n; k++) {
      const p = this.p[k]; if (!p.a || p.add !== add) continue;
      const al = clamp(p.life / p.max, 0, 1); c.globalAlpha = al; c.fillStyle = c.strokeStyle = p.col;
      if (p.shape === 0) { c.beginPath(); c.arc(p.x, p.y, p.size * (0.4 + al * 0.6), 0, TAU); c.fill(); }
      else if (p.shape === 1) { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66); c.restore(); }
      else if (p.shape === 2) { c.lineWidth = 3 * al + 1; c.beginPath(); c.arc(p.x, p.y, p.size, 0, TAU); c.stroke(); }
      else if (p.shape === 3) { c.lineWidth = Math.max(1.5, p.size * 0.6); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - p.vx * 0.04, p.y - p.vy * 0.04); c.stroke(); }
      else if (p.shape === 5) { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.beginPath(); c.moveTo(0, -p.size); c.lineTo(p.size * 0.8, p.size * 0.6); c.lineTo(-p.size * 0.5, p.size * 0.4); c.closePath(); c.fill(); c.restore(); }
      else if (p.shape === 4) { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.beginPath(); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2, a2 = a + TAU / 10; c.lineTo(Math.cos(a) * p.size, Math.sin(a) * p.size); c.lineTo(Math.cos(a2) * p.size * 0.45, Math.sin(a2) * p.size * 0.45); } c.closePath(); c.fill(); c.restore(); }
    }
    c.globalAlpha = 1;
  }
  clear() { for (const p of this.p) p.a = false; this.count = 0; }
}

class FloatTexts {
  constructor(n = 40) { this.l = []; for (let i = 0; i < n; i++) this.l.push({ a: false, x: 0, y: 0, vy: -40, life: 0, max: 1, s: '', col: '#fff', size: 20, pop: 0 }); this.i = 0; }
  add(x, y, s, col = '#fff', size = 20, life = 0.9, vy = -50) {
    const t = this.l[this.i]; this.i = (this.i + 1) % this.l.length;
    t.a = true; t.x = x; t.y = t.y0 = y; t.s = s; t.col = col; t.size = size; t.life = t.max = life; t.vy = vy; t.pop = 0;
  }
  update(dt) { for (const t of this.l) { if (!t.a) continue; t.life -= dt; if (t.life <= 0) { t.a = false; continue; } t.y += t.vy * dt; t.vy *= 0.97; t.pop = Math.min(1, t.pop + dt * 6); } }
  draw(c) {
    for (const t of this.l) {
      if (!t.a) continue; const al = clamp(t.life / t.max * 2, 0, 1), sc = Ease.outBack(t.pop);
      c.save(); c.globalAlpha = al; c.translate(t.x, t.y); c.scale(sc, sc); label(c, t.s, 0, 0, t.size, t.col, 'center'); c.restore();
    }
    c.globalAlpha = 1;
  }
}

/* bullets: pooled; swept collision happens in Match */
class Bullet { constructor() { this.a = false; this.x = this.y = this.px = this.py = this.vx = this.vy = 0; this.r = 5; this.dmg = 10; this.owner = null; this.team = 0; this.life = 0; this.bounce = 0; this.col = '#fff'; this.id = 0; } }
const BulletPool = { list: [], init() { this.list = []; for (let i = 0; i < 300; i++) this.list.push(new Bullet()); }, get() { for (const b of this.list) if (!b.a) return b; return null; }, clear() { for (const b of this.list) b.a = false; } };

/* ---------------------------------------------------------------------
   FIGHTER
   --------------------------------------------------------------------- */
let FIGHTER_ID = 1;
class Fighter {
  constructor(o) {
    this.id = FIGHTER_ID++; this.fd = o.fd; this.variant = o.variant | 0; this.team = o.team | 0; this.slot = o.slot | 0; this.human = !!o.human; this.dev = o.dev || null;
    this.name = o.name || o.fd.name; this.hat = o.hat || 'none'; this.trail = o.trail || 'none'; this.accent = o.accent || accentOf(o.fd, this.variant);
    this.scale = o.scale || 1; this.r = CFG.R * this.scale; this.headScale = o.headScale || 1;
    this.speedMul = o.speedMul || 1; this.rateMul = o.rateMul || 1; this.spreadAdd = o.spreadAdd || 0;
    this.maxHp = Math.round(o.fd.hp * (o.hpMul || 1)); this.brain = null; this.isDrone = !!o.drone; this.isBoss = !!o.boss; this.targetDummy = !!o.dummy;
    this.stats = { bestCombo: 0, shots: 0, hits: 0, dmg: 0, dashes: 0, kills: 0, streak: 0, best: 0, taken: 0, wallHits: 0, deaths: 0 };
    this.sqS = new Spring(240, 12); this.antS = new Spring(120, 7); this.hatS = new Spring(150, 8); this.sqAng = 0;
    this.blinkT = rnd(1, 3); this.blink = 0; this.celebrate = 0; this.emote = 0; this.emoteT = 0; this.anim = 'idle'; this.t = rnd(10);
    this.prevFire = false; this.fireToggle = false; this.aimLast = 0; this.trailT = 0; this.respawnT = 0; this.idleT = 0;
    this.reset(0, 0, 0);
  }
  reset(x, y, aim) {
    this.x = this.px = x; this.y = this.py = y; this.vx = this.vy = 0; this.aim = aim; this.hp = this.maxHp; this.shield = this.fd.shield || 0; this.dead = false;
    this.fireCd = 0.2; this.dashCd = 0; this.dashT = 0; this.dashX = 1; this.dashY = 0; this.invuln = CFG.spawnProtect + CFG.introTime; this.hitFlash = 0; this.stun = 0;
    this.rapidT = 0; this.spreadT = 0; this.launchT = 0; this.lx = 0; this.ly = 0; this.teleCd = 0; this.padCd = 0; this.lastHitBy = null; this.lastHitT = -99;
    this.recoil = 0; this.spawnT = 0; this.deathT = 0; this.celebrate = 0; this.untouched = true; this.noShootT = 0; this.alpha = 1;
    this.sqS.x = -0.5; this.sqS.v = 20; this.walk = 0; this.age = 0; this.spCd = (this.fd.spCd || 9) * 0.5; this.odT = 0; this.ramT = 0; this.burstQ = 0; this.barQ = 0; this.spin = 0; // spawn-in pop
  }
  get dashMax() { return this.fd.dashCd; }
  get dashFrac() { return clamp(1 - this.dashCd / this.dashMax, 0, 1); }
  speed(m) { let s = this.fd.speed * this.speedMul; if (m && m.mods.double) s *= 1.45; if (m && m.mods.tiny) s *= 1.1; if (this.slowT > 0) s *= this.slowMul || 0.5; if (this.boostT > 0) s *= this.boostMul || 1.4; if (this.odT > 0) s *= 1.25; if (this.fd.perk === 'haste' && (this.combo || 0) >= 3) s *= 1.15; return s; }
  /** step movement & timers; inp = {mx,my,dash} */
  update(dt, inp, m) {
    this.px = this.x; this.py = this.y; this.t += dt; this.age = (this.age || 0) + dt;
    for (const k of ['fireCd', 'dashCd', 'invuln', 'hitFlash', 'stun', 'rapidT', 'spreadT', 'teleCd', 'padCd', 'celebrate', 'emoteT', 'recoil', 'slowT', 'boostT', 'iceT', 'spCd', 'odT', 'ramT']) if (this[k] > 0) this[k] = Math.max(0, this[k] - dt);
    this.noShootT += dt;
    if (this.deathT > 0) return;
    let mx = inp.mx, my = inp.my;
    if (this.stun > 0) { mx *= 0.3; my *= 0.3; }
    const spd = this.speed(m) * (m.arena.onStrip(this) ? CFG.stripMul : 1), ice = m.mods.ice || this.iceT > 0;
    if (this.launchT > 0) { this.launchT -= dt; this.vx = this.lx; this.vy = this.ly; }
    else if (this.dashT > 0) { this.dashT -= dt; this.vx = this.dashX * CFG.dashSpeed * (m.mods.double ? 1.2 : 1); this.vy = this.dashY * CFG.dashSpeed * (m.mods.double ? 1.2 : 1); if (Math.random() < 0.8) m.fx.emit(this.x, this.y, rnd(-30, 30), rnd(-30, 30), 0.28, this.r * 0.6, TEAM_COL[this.team], { add: true }); }
    else { const a = Math.min(1, (ice ? CFG.iceAccel : CFG.accel) * dt); this.vx += (mx * spd - this.vx) * a; this.vy += (my * spd - this.vy) * a; }
    if (inp.dash && this.dashCd <= 0 && this.dashT <= 0 && this.launchT <= 0 && this.stun <= 0) this.startDash(inp, m);
    const ox = this.x, oy = this.y;
    const hit = m.arena.moveCircle(this, this.vx * dt, this.vy * dt);
    if (hit && dt > 0) { this.vx = (this.x - ox) / dt; this.vy = (this.y - oy) / dt; if (this.dashT > 0 && hyp(this.vx, this.vy) < CFG.dashSpeed * 0.4) this.dashT = 0; if (this.launchT > 0 && hyp(this.vx, this.vy) < CFG.padLaunch * 0.4) this.launchT = 0; }
    if (!Number.isFinite(this.x) || !Number.isFinite(this.y)) { this.x = this.px || WW / 2; this.y = this.py || WH / 2; this.vx = this.vy = 0; }
    const stepD = hyp(this.x - ox, this.y - oy), wPrev = this.walk || 0; this.walk = wPrev + stepD;
    if (this.dashT <= 0 && stepD > 1 && Math.floor(this.walk / 42) !== Math.floor(wPrev / 42) && Q.level > 0) m.fx.emit(this.x + rnd(-6, 6), this.y + this.r * 0.9, -this.vx * 0.1 + rnd(-20, 20), rnd(-30, -10), 0.35, 4, 'rgba(200,220,255,0.5)', { drag: 3 });
    this.visUpdate(dt, m);
  }
  startDash(inp, m) {
    let dx = inp.mx, dy = inp.my; if (hyp(dx, dy) < 0.2) { dx = Math.cos(this.aim); dy = Math.sin(this.aim); }
    const l = hyp(dx, dy) || 1; this.dashX = dx / l; this.dashY = dy / l; this.dashT = CFG.dashTime; this.dashCd = this.dashMax * (m.mods.double ? 0.8 : 1);
    this.sqAng = Math.atan2(this.dashY, this.dashX); this.sqS.x = -0.35; this.sqS.v = 90; this.stats.dashes++;     // anticipation squash, then spring follow-through
    m.fx.ring(this.x, this.y, TEAM_COL[this.team], this.r, 0.25); m.fx.burst(this.x, this.y, 6, '#fff', 120, 0.25, 2.5, { add: true });
    this.dashAt = m.time; if (m.anims) m.anims.event('dash', this.x, this.y, this.r * 1.3, this.team);
    Sound.sfx('dash'); m.bus.emit('dash', { f: this });
  }
  visUpdate(dt, m) {
    const sp = hyp(this.vx, this.vy);
    if (sp > 40 && this.dashT <= 0) this.sqAng = Math.atan2(this.vy, this.vx);
    this.antS.step(clamp(-this.vx * 0.05, -14, 14), dt); this.hatS.step(clamp(-this.vx * 0.003, -0.5, 0.5), dt); this.sqS.step(0, dt);
    this.blinkT -= dt; if (this.blinkT <= 0) { this.blink = 0.12; this.blinkT = rnd(2, 4.5); } if (this.blink > 0) this.blink -= dt;
    this.anim = this.dead ? 'defeat' : this.celebrate > 0 ? 'victory' : this.stun > 0 ? 'stunned' : this.dashT > 0 ? 'dash' : this.hitFlash > 0 ? 'hit' : this.recoil > 0.5 ? 'fire' : sp > 60 ? 'move' : 'idle';
  }
  get mood() {
    if (this.dead) return { e: 'spiral', m: 'wavy' };
    if (this.celebrate > 0) return { e: 'happy', m: 'smile' };
    if (this.stun > 0) return { e: 'spiral', m: 'wavy' };
    if (this.hitFlash > 0) return { e: 'wide', m: 'o' };
    if (this.emoteT > 0 && this.emote === 4) return { e: 'squint', m: 'smile' };
    if (this.emoteT > 0 && this.emote === 2) return { e: 'happy', m: 'o' };
    if (this.dashT > 0) return { e: 'squint', m: 'wavy' };
    if (this.recoil > 0.4) return { e: 'squint', m: 'gritted' };
    if (this.stats.streak >= 3) return { e: 'sparkly', m: 'smile' };
    if (this.blink > 0) return { e: 'blink', m: 'smile' };
    return { e: 'normal', m: 'smile' };
  }
}

/* =====================================================================
   5. ARENAS & COLLISION, PATHFINDING, AI
   ===================================================================== */
/** push circle {x,y,r} out of rect; returns true if it moved */
function pushOut(c, s) {
  const nx = clamp(c.x, s.x, s.x + s.w), ny = clamp(c.y, s.y, s.y + s.h), dx = c.x - nx, dy = c.y - ny, d2 = dx * dx + dy * dy;
  if (d2 >= c.r * c.r) return false;
  if (d2 > 1e-6) { const d = Math.sqrt(d2), p = c.r - d; c.x += dx / d * p; c.y += dy / d * p; }
  else {
    const l = c.x - s.x, r = s.x + s.w - c.x, t = c.y - s.y, b = s.y + s.h - c.y, m = Math.min(l, r, t, b);
    if (m === l) c.x = s.x - c.r; else if (m === r) c.x = s.x + s.w + c.r; else if (m === t) c.y = s.y - c.r; else c.y = s.y + s.h + c.r;
  }
  return true;
}
/** segment vs rect (slab). returns {t,nx,ny} or null */
function segRect(x0, y0, x1, y1, r) {
  const dx = x1 - x0, dy = y1 - y0; let tmin = 0, tmax = 1, nx = 0, ny = 0;
  if (Math.abs(dx) < 1e-9) { if (x0 < r.x || x0 > r.x + r.w) return null; }
  else { let t1 = (r.x - x0) / dx, t2 = (r.x + r.w - x0) / dx, n = -1; if (t1 > t2) { const q = t1; t1 = t2; t2 = q; n = 1; } if (t1 > tmin) { tmin = t1; nx = n; ny = 0; } if (t2 < tmax) tmax = t2; if (tmin > tmax) return null; }
  if (Math.abs(dy) < 1e-9) { if (y0 < r.y || y0 > r.y + r.h) return null; }
  else { let t1 = (r.y - y0) / dy, t2 = (r.y + r.h - y0) / dy, n = -1; if (t1 > t2) { const q = t1; t1 = t2; t2 = q; n = 1; } if (t1 > tmin) { tmin = t1; ny = n; nx = 0; } if (t2 < tmax) tmax = t2; if (tmin > tmax) return null; }
  if (nx === 0 && ny === 0) { if (Math.abs(dx) > Math.abs(dy)) nx = dx > 0 ? -1 : 1; else ny = dy > 0 ? -1 : 1; }
  return { t: tmin, nx, ny };
}
function segCircle(x0, y0, x1, y1, cx, cy, r) {
  const dx = x1 - x0, dy = y1 - y0, fx = x0 - cx, fy = y0 - cy, a = dx * dx + dy * dy, c = fx * fx + fy * fy - r * r;
  if (c <= 0) return 0; if (a < 1e-9) return -1;
  const b = 2 * (fx * dx + fy * dy); let disc = b * b - 4 * a * c; if (disc < 0) return -1; disc = Math.sqrt(disc);
  const t = (-b - disc) / (2 * a); return (t >= 0 && t <= 1) ? t : -1;
}
const inflate = (s, r) => ({ x: s.x - r, y: s.y - r, w: s.w + 2 * r, h: s.h + 2 * r });

const CELL = 20, GW = 64, GH = 36;
class Arena {
  constructor(def, skinId, o = {}) {
    this.def = def; this.skinId = skinId in SKINS ? skinId : 'night'; this.style = def.style || { wall: 'neon', floor: 'grid', amb: 'motes' }; this.skin = def.theme ? Object.assign({ name: def.name || 'Custom', cost: 0 }, def.theme) : SKINS[this.skinId]; this.t = 0;
    const B = 36, mir = r => [WW - r[0] - r[2], WH - r[1] - r[3]];
    this.walls = [{ x: 0, y: 0, w: WW, h: B }, { x: 0, y: WH - B, w: WW, h: B }, { x: 0, y: 0, w: B, h: WH }, { x: WW - B, y: 0, w: B, h: WH }].map(r => { r.t = 'wall'; return r; });
    const sym = (list, make, flagIdx = 4) => { for (const r of list || []) { make(r, r[0], r[1]); if (!r[flagIdx]) { const [mx, my] = mir([r[0], r[1], r[2] || 0, r[3] || 0]); make(r, mx, my, true); } } };
    this.mirrors = []; this.jellies = []; this.crates = []; this.pads = []; this.strips = []; this.ducks = []; this.hazards = []; this.teles = []; this.pick = [];
    sym(def.walls, (r, x, y) => this.walls.push({ x, y, w: r[2], h: r[3], t: 'wall', k: r[5] }));
    sym(def.mirrors, (r, x, y) => this.mirrors.push({ x, y, w: r[2], h: r[3], t: 'mirror', glint: 0 }));
    sym(def.jellies, (r, x, y) => this.jellies.push({ x, y, w: r[2], h: r[3], t: 'jelly', hp: 2, alive: true, wob: 0 }));
    sym(def.crates, (r, x, y) => this.crates.push({ x, y, w: r[2], h: r[3], t: 'crate', hp: 3, alive: true, wob: 0, respawn: 0 }));
    sym(def.strips, (r, x, y) => this.strips.push({ x, y, w: r[2], h: r[3] }));
    for (const r of def.pads || []) { this.pads.push({ x: r[0], y: r[1], dir: r[2], r: 26, pulse: 0 }); this.pads.push({ x: WW - r[0], y: WH - r[1], dir: r[2] + Math.PI, r: 26, pulse: 0 }); }
    for (const r of def.ducks || []) { this.ducks.push({ x: r[0], y: r[1], r: 16, sq: 0 }); this.ducks.push({ x: WW - r[0], y: WH - r[1], r: 16, sq: 0 }); }
    for (const r of def.teles || []) { this.teles.push({ x: r[0], y: r[1], o: 1, spin: 0 }, { x: r[2], y: r[3], o: 0, spin: 0 }); }
    this.button = def.button ? { x: def.button[0], y: def.button[1], r: 16, on: 0 } : null;
    const hz = (def.hazards && def.hazards.length) ? def.hazards : [[560, 60, 160, 50]];
    sym(hz, (r, x, y) => this.hazards.push({ x, y, w: r[2], h: r[3], hit: false }));
    this.hazardsOn = o.hazards === undefined ? !!def.hazards : !!o.hazards;
    for (const p of def.pick || []) { this.pick.push({ x: p[0], y: p[1] }); if (!p[2]) this.pick.push({ x: WW - p[0], y: WH - p[1] }); }
    this.spawns = SPAWNS.map(s => ({ x: s[0], y: s[1] }));
    this.rebuild(); this.buildGrid();
  }
  rebuild() { this.solids = this.walls.concat(this.mirrors, this.jellies.filter(j => j.alive), this.crates.filter(c => c.alive)); }
  hazState(h) {
    const tt = (this.t) % CFG.hazardPeriod; if (!this.hazardsOn) return 'off';
    if (tt >= CFG.hazardZap[0] && tt < CFG.hazardZap[1]) return 'zap'; if (tt >= CFG.hazardWarn[0] && tt < CFG.hazardWarn[1]) return 'warn'; return 'idle';
  }
  /* ----- collision ----- */
  moveCircle(c, dx, dy) {
    const dist = hyp(dx, dy), n = Math.max(1, Math.ceil(dist / 6)), sx = dx / n, sy = dy / n; let hit = false;
    for (let i = 0; i < n; i++) {
      c.x += sx; c.y += sy;
      for (let it = 0; it < 3; it++) { let moved = false; for (const s of this.solids) if (pushOut(c, s)) { moved = true; hit = true; } if (!moved) break; }
    }
    c.x = clamp(c.x, c.r, WW - c.r); c.y = clamp(c.y, c.r, WH - c.r);
    return hit;
  }
  circleHits(x, y, r) { for (const s of this.solids) { const nx = clamp(x, s.x, s.x + s.w), ny = clamp(y, s.y, s.y + s.h); if ((x - nx) * (x - nx) + (y - ny) * (y - ny) < r * r) return true; } return false; }
  los(x0, y0, x1, y1) { for (const s of this.solids) if (segRect(x0, y0, x1, y1, s)) return false; return true; }
  /** nearest solid hit by a bullet segment of radius r */
  raycast(x0, y0, x1, y1, r) {
    let best = null;
    for (const s of this.solids) { const h = segRect(x0, y0, x1, y1, r ? inflate(s, r) : s); if (h && (!best || h.t < best.t)) { best = h; best.s = s; } }
    return best;
  }
  walkable(x0, y0, x1, y1, rad) {
    const d = hyp(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(d / 12));
    for (let i = 0; i <= n; i++) if (this.circleHits(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, rad)) return false;
    return true;
  }
  repel(x, y, range) {
    let rx = 0, ry = 0;
    for (const s of this.solids) {
      const nx = clamp(x, s.x, s.x + s.w), ny = clamp(y, s.y, s.y + s.h), dx = x - nx, dy = y - ny, d = hyp(dx, dy);
      if (d < range && d > 0.01) { const k = (1 - d / range); rx += dx / d * k; ry += dy / d * k; }
    }
    return { x: rx, y: ry };
  }
  onStrip(c) { for (const s of this.strips) if (c.x > s.x && c.x < s.x + s.w && c.y > s.y && c.y < s.y + s.h) return true; return false; }
  /* ----- coarse grid pathfinding (A*) ----- */
  buildGrid() {
    this.blocked = new Uint8Array(GW * GH);
    for (let cy = 0; cy < GH; cy++) for (let cx = 0; cx < GW; cx++) if (this.circleHits(cx * CELL + CELL / 2, cy * CELL + CELL / 2, 19.5)) this.blocked[cy * GW + cx] = 1;
  }
  tileOf(x, y) { return clamp(Math.floor(y / CELL), 0, GH - 1) * GW + clamp(Math.floor(x / CELL), 0, GW - 1); }
  /** nearest free tile; when (px,py) is given prefer a tile that is actually reachable from that point */
  freeTile(i, px, py) {
    if (!this.blocked[i] && px === undefined) return i;
    const cx = i % GW, cy = (i / GW) | 0;
    for (let r = 0; r <= 6; r++) {
      let best = -1, bd = 1e9;
      for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
        if (x < 0 || y < 0 || x >= GW || y >= GH || this.blocked[y * GW + x]) continue;
        const d = (x - cx) * (x - cx) + (y - cy) * (y - cy); if (d >= bd) continue;
        if (px !== undefined && !this.walkable(px, py, x * CELL + CELL / 2, y * CELL + CELL / 2, 16)) continue;
        bd = d; best = y * GW + x;
      }
      if (best >= 0) return best;
    }
    return px !== undefined ? this.freeTile(i) : -1;
  }
  findPath(sx, sy, tx, ty) {
    const N = GW * GH; let s = this.freeTile(this.tileOf(sx, sy), sx, sy), g = this.freeTile(this.tileOf(tx, ty)); if (s < 0 || g < 0) return [];
    if (s === g) return [{ x: tx, y: ty }];
    const G = new Float32Array(N).fill(1e9), F = new Float32Array(N), from = new Int16Array(N).fill(-1), closed = new Uint8Array(N), open = [s];
    const gx = g % GW, gy = (g / GW) | 0, h = i => { const dx = Math.abs(i % GW - gx), dy = Math.abs(((i / GW) | 0) - gy); return Math.max(dx, dy) + 0.414 * Math.min(dx, dy); };
    G[s] = 0; F[s] = h(s); let found = false, guard = 0;
    while (open.length && guard++ < 4000) {
      let bi = 0; for (let k = 1; k < open.length; k++) if (F[open[k]] < F[open[bi]]) bi = k;
      const cur = open[bi]; open.splice(bi, 1); if (cur === g) { found = true; break; } closed[cur] = 1;
      const cx = cur % GW, cy = (cur / GW) | 0;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
        if (!ox && !oy) continue; const nx = cx + ox, ny = cy + oy; if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue;
        const ni = ny * GW + nx; if (this.blocked[ni] || closed[ni]) continue;
        if (ox && oy && (this.blocked[cy * GW + nx] || this.blocked[ny * GW + cx])) continue;     // no corner cutting
        const ng = G[cur] + (ox && oy ? 1.414 : 1);
        if (ng < G[ni]) { G[ni] = ng; F[ni] = ng + h(ni); from[ni] = cur; if (!open.includes(ni)) open.push(ni); }
      }
    }
    if (!found) return [];
    const pts = []; let c = g; while (c !== s && c >= 0) { pts.push({ x: (c % GW) * CELL + CELL / 2, y: ((c / GW) | 0) * CELL + CELL / 2 }); c = from[c]; }
    pts.reverse(); if (pts.length && !this.blocked[this.tileOf(tx, ty)]) pts[pts.length - 1] = { x: tx, y: ty };
    return pts;
  }
  /* ----- per-frame arena animation ----- */
  update(dt, m) {
    this.t += dt;
    for (const j of this.jellies) j.wob = Math.max(0, j.wob - dt * 2);
    for (const c of this.crates) { c.wob = Math.max(0, c.wob - dt * 2); if (!c.alive) { c.respawn -= dt; if (c.respawn <= 0 && !m.fighters.some(f => !f.dead && hyp(f.x - (c.x + c.w / 2), f.y - (c.y + c.h / 2)) < 60)) { c.alive = true; c.hp = 3; this.rebuild(); m.fx.burst(c.x + c.w / 2, c.y + c.h / 2, 10, '#ffd9a0', 120, 0.4, 3); } } }
    for (const d of this.ducks) d.sq = Math.max(0, d.sq - dt * 3);
    for (const p of this.pads) p.pulse = Math.max(0, p.pulse - dt * 3);
    for (const t of this.teles) t.spin += dt * 4;
    for (const mm of this.mirrors) mm.glint = Math.max(0, mm.glint - dt * 3);
    if (this.button && this.button.on > 0) this.button.on -= dt;
    // hazards
    for (const h of this.hazards) {
      const st = this.hazState(h);
      if (st === 'warn') { const k = Math.floor(this.t * 6); if (h._k !== k) { h._k = k; if (m.visibleSound) Sound.sfx('warn', (this.t % CFG.hazardPeriod - CFG.hazardWarn[0]) / (CFG.hazardWarn[1] - CFG.hazardWarn[0])); } }
      if (st === 'zap' && !h.hit) {
        h.hit = true; Sound.sfx('zap'); m.shake(6, 0.2);
        for (let i = 0; i < 12; i++) m.fx.emit(h.x + rnd(h.w), h.y + rnd(h.h), rnd(-50, 50), rnd(-120, -20), 0.5, 3, '#fff3a0', { add: true, g: 100 });
        for (const f of m.fighters) { if (f.dead) continue; const nx = clamp(f.x, h.x, h.x + h.w), ny = clamp(f.y, h.y, h.y + h.h); if (hyp(f.x - nx, f.y - ny) < f.r) m.damage(f, CFG.hazardDmg, null, 'hazard'); }
      }
      if (st !== 'zap' && st !== 'warn') h.hit = false;
    }
    // pads / teleporters / button
    for (const f of m.fighters) {
      if (f.dead || f.deathT > 0) continue;
      for (const p of this.pads) if (f.padCd <= 0 && hyp(f.x - p.x, f.y - p.y) < p.r + 4) {
        f.padCd = 0.6; f.launchT = CFG.padTime; f.lx = Math.cos(p.dir) * CFG.padLaunch; f.ly = Math.sin(p.dir) * CFG.padLaunch; p.pulse = 1;
        f.sqAng = p.dir; f.sqS.x = -0.4; f.sqS.v = 100; Sound.sfx('pad'); m.fx.ring(p.x, p.y, '#ff9f43', 14, 0.4); m.fx.dir(p.x, p.y, p.dir, 0.6, 10, '#ffd23f', 240, 0.4, 3, { add: true });
      }
      if (f.teleCd <= 0) for (const t of this.teles) if (hyp(f.x - t.x, f.y - t.y) < 26) {
        const o = this.teles[t.o]; f.teleCd = 1.2; m.fx.burst(t.x, t.y, 14, '#c58bff', 160, 0.5, 3, { add: true }); f.x = f.px = o.x; f.y = f.py = o.y; f.vx = f.vy = 0;
        m.fx.burst(o.x, o.y, 14, '#c58bff', 160, 0.5, 3, { add: true }); m.fx.ring(o.x, o.y, '#c58bff', 10, 0.4); Sound.sfx('tele'); f.sqS.x = 0.5; m.bus.emit('teleport', { f }); break;
      }
      if (this.button && this.button.on <= 0 && hyp(f.x - this.button.x, f.y - this.button.y) < this.button.r + f.r * 0.5) { this.button.on = 6; m.bus.emit('secretButton', { f }); }
    }
  }
}

/* ---------------------------------------------------------------------
   AI: state machine brain (never cheats: lead prediction, reaction delay, LOS checks)
   states: spawn approach hold strafe cover flank dodge pickup retreat celebrate
   --------------------------------------------------------------------- */
/* ---------------------------------------------------------------------
   BOT BRAIN v2: perception with memory (no wallhacks), utility targeting,
   human-like aim, multi-bullet dodging, item awareness, tactics & personality
   --------------------------------------------------------------------- */
const WEAPON_RANGE_K = { volt: 1, bulwark: 0.9, zip: 0.8, sue: 1.4, scatter: 0.5, ricochet: 1.05 };
const WK_RANGE_K = { blaster: 1, scatter: 0.5, rail: 1.4, bouncer: 1.05, burst: 1, wave: 0.9, homing: 1.1, boomerang: 0.85, twin: 0.9, heavy: 0.95, splitter: 0.85, gatling: 0.8, flak: 0.55, needle: 0.95 };
class Brain {
  constructor(f, diffKey, personaKey) {
    this.f = f; this.dk = DIFFS[diffKey] || DIFFS.normal; this.pk = PERSONAS[personaKey] || PERSONAS.trickster; this.diffKey = diffKey; this.persona = personaKey;
    this.state = 'spawn'; this.stT = 0; this.path = []; this.pathT = 0; this.pathGoal = null; this.aimAng = 0; this.desAng = 0; this.sampleT = 0; this.pend = [];
    this.sdir = Math.random() < 0.5 ? 1 : -1; this.sT = rnd(0.5, 1.5); this.target = null; this.dodgeT = 0; this.dodgeCd = 0; this.dx = 0; this.dy = 0;
    this.coverT = 0; this.coverPt = null; this.coverCd = 0; this.burstOn = true; this.burstT = rnd(0.4, 1); this.stuckT = 0; this.chkT = 0; this.lx = f.x; this.ly = f.y; this.escT = 0; this.escA = 0;
    this.flank = null; this.flankT = 0; this.wasMoving = false; this.out = { mx: 0, my: 0, aim: 0, fire: false, dash: false }; this.t = 0;
    this.mem = new Map(); this.thinkT = 0; this.seed = rnd(100); this.tv = { x: 0, y: 0 }; this.leadK = 1; this.missN = 0; this.lastShots = 0; this.lastHits = 0; this.prevErr = 9; this.lostT = 9;
    this.peekT = 0; this.smx = 0; this.smy = 0; this.frenzyT = 0; this.kills = 0; this.emoteCd = 4; this.aimedAtT = 0; this.stopT = 0; this.relocT = 6; this.patience = 0; this.intent = ''; this.goalPt = null;
    this.bank = null; this.hurtBy = null; this.hurtT = -9; this.patrol = null; this.patrolT = 0; this.openV = { x: 0, y: 0 }; this.wasBurst = true; this.crate = null;
  }
  setState(s) { if (this.state !== s) { this.state = s; this.stT = 0; } }
  /* ---- perception: sight, hearing, being hit, proximity; stall breaker ---- */
  remember(e, m, how) { this.mem.set(e.id, { x: e.x, y: e.y, vx: e.vx, vy: e.vy, t: m.time, how }); }
  known(e, m) { const k = this.mem.get(e.id); return k && m.time - k.t < 6 ? k : null; }
  perceive(m) {
    const f = this.f, ar = m.arena, stall = m.sinceHit > 7 || m.kind === 'survival' || m.kind === 'koth' && m.zone;
    for (const e of m.fighters) {
      if (e.dead || e.team === f.team) continue;
      if (stall || m.roundT < 0.4 || hyp(e.x - f.x, e.y - f.y) < 230 || ar.los(f.x, f.y, e.x, e.y)) this.remember(e, m, 'see');
    }
    for (const b of BulletPool.list) if (b.a && b.owner && b.owner.team !== f.team && !b.owner.dead && hyp(b.x - f.x, b.y - f.y) < 520) this.remember(b.owner, m, 'hear');
    if (f.lastHitBy && f.lastHitT > m.time - 0.25 && !f.lastHitBy.dead && f.lastHitBy !== f) { this.remember(f.lastHitBy, m, 'hit'); this.hurtBy = f.lastHitBy; this.hurtT = m.time; }
  }
  /* ---- utility target choice with hysteresis, focus fire and third-partying ---- */
  pickTarget(m) {
    const f = this.f; let best = null, bs = 1e9, cur = 1e9;
    for (const e of m.fighters) {
      if (e.dead || e.team === f.team || (e.targetDummy && m.kind !== 'training')) continue;
      const k = this.known(e, m); let s = k ? hyp(k.x - f.x, k.y - f.y) : 1200;
      if (!k || k.how !== 'see') s += 200;
      s -= (1 - e.hp / e.maxHp) * 180;
      if (this.hurtBy === e && m.time - this.hurtT < 3) s -= 150;
      if (e.invuln > 0.3) s += 220;
      if (e.lastHitBy && e.lastHitBy !== f && m.time - e.lastHitT < 2) s -= 90;
      for (const t of m.fighters) if (t !== f && t.team === f.team && t.brain && t.brain.target === e) s -= 100;
      if (e === this.target) cur = s; if (s < bs) { bs = s; best = e; }
    }
    if (this.target && !this.target.dead && cur <= bs * 1.3 + 40) return this.target;
    this.target = best; return best;
  }
  goTo(x, y, m, dt) {
    const f = this.f, ar = m.arena; let tx = x, ty = y;
    if (!ar.walkable(f.x, f.y, x, y, f.r + 2)) {
      this.pathT -= dt; const far = hyp(x - f.x, y - f.y);
      if (this.pathT <= 0 || !this.pathGoal || hyp(this.pathGoal.x - x, this.pathGoal.y - y) > 70) { this.path = ar.findPath(f.x, f.y, x, y); this.pathGoal = { x, y }; this.pathT = clamp(far / 800, 0.25, 0.7); }
      while (this.path.length > 1 && hyp(this.path[0].x - f.x, this.path[0].y - f.y) < 22) this.path.shift();
      if (this.path.length) { let pk = this.path[0]; for (let i = 1; i < Math.min(14, this.path.length); i++) if (ar.walkable(f.x, f.y, this.path[i].x, this.path[i].y, f.r + 2)) pk = this.path[i]; tx = pk.x; ty = pk.y; }
    } else { this.path.length = 0; this.pathGoal = null; }
    // ride speed strips that run along the way
    for (const s of ar.strips) { const cx = s.x + s.w / 2, cy = s.y + s.h / 2, d0 = hyp(cx - f.x, cy - f.y); if (d0 < 140 && d0 > 20) { const gdx = tx - f.x, gdy = ty - f.y, gl = hyp(gdx, gdy) || 1; if (((cx - f.x) * gdx + (cy - f.y) * gdy) / (gl * d0) > 0.75 && ar.walkable(f.x, f.y, cx, cy, f.r + 2)) { tx = lerp(tx, cx, 0.4); ty = lerp(ty, cy, 0.4); } } }
    this.goalPt = { x, y }; const dx = tx - f.x, dy = ty - f.y, d = hyp(dx, dy) || 1; return { x: dx / d, y: dy / d, d };
  }
  findCover(m, tx, ty) {
    const f = this.f, ar = m.arena; let best = null, bs = 1e9;
    for (let i = 0; i < 16; i++) {
      const a = rnd(TAU), r = rnd(70, 240), x = f.x + Math.cos(a) * r, y = f.y + Math.sin(a) * r;
      if (x < 60 || y < 60 || x > WW - 60 || y > WH - 60 || ar.circleHits(x, y, 24) || !ar.walkable(f.x, f.y, x, y, f.r + 2) || ar.los(x, y, tx, ty)) continue;
      let exits = 0; for (let q = 0; q < 4; q++) if (ar.walkable(x, y, x + Math.cos(q * Math.PI / 2) * 70, y + Math.sin(q * Math.PI / 2) * 70, f.r)) exits++;
      if (exits < 2) continue;                                                     // no dead ends
      const away = ((x - f.x) * (f.x - tx) + (y - f.y) * (f.y - ty)) / ((r * hyp(f.x - tx, f.y - ty)) || 1);
      const s = r - away * 60 + this.hazardAt(m, x, y) * 200; if (s < bs) { bs = s; best = { x, y }; }
    }
    return best;
  }
  /* ---- hazards & items: danger field ---- */
  hazardAt(m, x, y) {
    let h = 0; const ar = m.arena;
    for (const z of ar.hazards) { const st = ar.hazState(z); if ((st === 'warn' || st === 'zap') && x > z.x - 20 && x < z.x + z.w + 20 && y > z.y - 20 && y < z.y + z.h + 20) h += 2; }
    for (const it of m.items || []) { if (!it.armed) continue; const b = it.def.b, d0 = hyp(it.x - x, it.y - y);
      if (b === 'mine' && d0 < 70) h += 3; else if (b === 'saw' && Math.abs(d0 - 55) < 30) h += 2; else if (b === 'vortex' && it.def.pf && d0 < 60) h += 1; else if (b === 'slow' && d0 < it.def.r) h += 0.5; }
    return h;
  }
  avoidVec(m) {
    const f = this.f, ar = m.arena; let ax = 0, ay = 0;
    for (const it of m.items || []) { if (!it.armed) continue; const b = it.def.b, dx = f.x - it.x, dy = f.y - it.y, d0 = hyp(dx, dy) || 1;
      if (b === 'mine' && d0 < 100) { ax += dx / d0 * (1 - d0 / 100) * 2.2; ay += dy / d0 * (1 - d0 / 100) * 2.2; }
      else if (b === 'saw' && d0 < 110) { ax += dx / d0 * (1 - d0 / 110) * 1.6; ay += dy / d0 * (1 - d0 / 110) * 1.6; }
      else if (b === 'slow' && d0 < it.def.r + 30 && this.state !== 'pickup') { ax += dx / d0 * 0.6; ay += dy / d0 * 0.6; }
      else if ((b === 'wind' || b === 'conveyor') ) { const u = itemDir(it), ux = Math.cos(u), uy = Math.sin(u), px = -dx, py = -dy, pr = -(px * ux + py * uy), lat = Math.abs(-(-dx) * uy + (-dy) * ux);
        const inside = b === 'wind' ? pr > 0 && pr < ITEM_ZONE.wind && lat < 55 : Math.abs(pr) < 80 && lat < 30; if (inside) { ax -= ux * 0.6; ay -= uy * 0.6; } } }      // counter-steer push zones
    for (const z of ar.hazards) { const st = ar.hazState(z); if (st !== 'warn' && st !== 'zap') continue; const cx = z.x + z.w / 2, cy = z.y + z.h / 2; if (f.x > z.x - 40 && f.x < z.x + z.w + 40 && f.y > z.y - 40 && f.y < z.y + z.h + 40) { const dx = f.x - cx, dy = f.y - cy, d0 = hyp(dx, dy) || 1; ax += dx / d0 * 1.5; ay += dy / d0 * 1.5; } }
    for (const t of m.fighters) if (t !== f && !t.dead && t.team === f.team) { const dx = f.x - t.x, dy = f.y - t.y, d0 = hyp(dx, dy) || 1; if (d0 < 90) { ax += dx / d0 * (1 - d0 / 90); ay += dy / d0 * (1 - d0 / 90); } }   // spread out from teammates
    return { x: ax, y: ay };
  }
  danger(m, x, y) {
    const f = this.f; let dg = 0, tmin = 9;
    for (const b of BulletPool.list) {
      if (!b.a || b.team === f.team) continue; const rx = x - b.x, ry = y - b.y, v2 = b.vx * b.vx + b.vy * b.vy; if (v2 < 1) continue;
      const tc = (rx * b.vx + ry * b.vy) / v2; if (tc < 0 || tc > 0.6) continue;
      const cx = rx - b.vx * tc, cy = ry - b.vy * tc; if (hyp(cx, cy) < f.r + b.r + 14) { dg += (1 - tc / 0.6) * (1 + b.dmg / 20); tmin = Math.min(tmin, tc); }
    }
    return { dg, tmin, hz: this.hazardAt(m, x, y) };
  }
  openSpace(m) {
    const f = this.f, ar = m.arena; let ox = 0, oy = 0;
    for (let q = 0; q < 8; q++) { const a = q / 8 * TAU, ux = Math.cos(a), uy = Math.sin(a); if (ar.walkable(f.x, f.y, f.x + ux * 90, f.y + uy * 90, f.r)) { ox += ux; oy += uy; } }
    this.openV = { x: ox / 8, y: oy / 8 };
  }
  bestDir(m, cands) { let best = null, bs = 1e9; const f = this.f; for (const [ux, uy] of cands) { if (!m.arena.walkable(f.x, f.y, f.x + ux * 70, f.y + uy * 70, f.r + 2)) continue; const dz = this.danger(m, f.x + ux * 60, f.y + uy * 60), s = dz.dg + dz.hz + Math.random() * 0.05; if (s < bs) { bs = s; best = [ux, uy]; } } return best; }
  /** single-bounce bank shot search (bouncing weapons only) */
  bankShot(m, tx, ty) {
    const f = this.f, ar = m.arena;
    for (let i = 0; i < 36; i++) { const a = i / 36 * TAU, x1 = f.x + Math.cos(a) * 700, y1 = f.y + Math.sin(a) * 700, h = ar.raycast(f.x, f.y, x1, y1, 5); if (!h || h.s.t !== 'wall') continue;
      const px = f.x + (x1 - f.x) * h.t + h.nx, py = f.y + (y1 - f.y) * h.t + h.ny, vx = Math.cos(a), vy = Math.sin(a), dot = vx * h.nx + vy * h.ny, rx = vx - 2 * dot * h.nx, ry = vy - 2 * dot * h.ny;
      const toT = hyp(tx - px, ty - py), cosv = ((tx - px) * rx + (ty - py) * ry) / (toT || 1); if (cosv > 0.995 && toT < 600 && ar.los(px, py, tx, ty)) return a; }
    return null;
  }
  update(dt, m) {
    const f = this.f, d = this.dk, p = this.pk, o = this.out, ar = m.arena; this.t += dt; this.stT += dt;
    o.mx = o.my = 0; o.fire = false; o.dash = false; o.aim = this.aimAng;
    if (f.dead) return o;
    if (m.kind === 'rounds' && m.phase !== 'play') { this.setState(f.celebrate > 0 ? 'celebrate' : 'spawn'); this.aimAng += angDiff(this.aimAng, f.aim) * 0.3; o.aim = this.aimAng; this.mem.clear(); return o; }
    const fid = f.fd.id, sniper = this.persona === 'sniper' || f.fd.wk === 'rail', lvl = d.lvl || 5, hard = lvl >= 7, easy = lvl <= 3;
    // fair play: ease off when far ahead of the humans, push when behind (top levels barely ease off)
    const hs = m.humans.length ? Math.max(...m.humans.map(h => m.scores[h.team] || 0)) : 0, lead = m.humans.length && m.kind === 'rounds' ? (m.scores[f.team] || 0) - hs : 0;
    const mercy = clamp(lead >= 2 ? (lead - 1) * 0.6 : lead <= -2 ? -0.3 : 0, -0.3, 1.2) * (lvl >= 9 ? 0.4 : 1);
    // personality reactions: emotes and frenzy after kills
    this.emoteCd -= dt; this.frenzyT -= dt;
    if (f.stats.kills > this.kills) { this.kills = f.stats.kills; this.frenzyT = 3; this.relocT = 0; if (this.emoteCd <= 0 && Math.random() < (p.rush ? 0.5 : 0.3) && !Save.data.settings.silly) { m.emote(f, pick([1, 2, 4])); this.emoteCd = 8; } }
    if (f.hp / f.maxHp < 0.2 && this.emoteCd <= 0 && Math.random() < 0.004) { m.emote(f, 3); this.emoteCd = 10; }
    if (this.persona === 'trickster' && this.emoteCd <= 0 && Math.random() < 0.0015) { m.emote(f, pick([1, 3, 4])); this.emoteCd = 12; }
    // think tick (decision rate depends on difficulty)
    this.thinkT -= dt; const think = this.thinkT <= 0;
    if (think) { this.thinkT = rnd(0.8, 1.2) / (d.think || 12); this.perceive(m); this.pickTarget(m); this.openSpace(m); }
    const tgt = this.target && !this.target.dead ? this.target : null, ka = tgt ? this.known(tgt, m) : null;
    let dist = 9999, los = false, ex = 0, ey = 0, kx = null, ky = null;
    if (tgt) { los = ar.los(f.x, f.y, tgt.x, tgt.y); if (los) { this.remember(tgt, m, 'see'); kx = tgt.x; ky = tgt.y; } else if (ka) { kx = ka.x; ky = ka.y; } }
    if (kx !== null) { ex = kx - f.x; ey = ky - f.y; dist = hyp(ex, ey) || 1; }
    if (los) { if (this.lostT > 1) this.reacqT = lvl >= 9 ? 0.1 : 0.3; this.lostT = 0; this.patience = 0; } else this.lostT += dt;
    if (this.reacqT > 0) this.reacqT -= dt;
    const react = d.react + Math.max(0, m.rubber);
    /* --- aim: smoothed velocity, varied reaction, dash/launch-aware lead, adaptive lead, wander noise, eased turning --- */
    this.sampleT -= dt;
    if (tgt && los && this.sampleT <= 0) {
      this.sampleT = 0.05; this.tv.x = lerp(this.tv.x, tgt.vx, 0.4); this.tv.y = lerp(this.tv.y, tgt.vy, 0.4); const rv = react * rnd(0.8, 1.2);
      this.pend.push({ t: this.t + rv, tx: tgt.x, ty: tgt.y, vx: this.tv.x, vy: this.tv.y, react: rv, dash: tgt.dashT > 0, launch: tgt.launchT > 0 ? { lx: tgt.lx, ly: tgt.ly, t: tgt.launchT } : null }); if (this.pend.length > 40) this.pend.shift();
    }
    while (this.pend.length && this.pend[0].t <= this.t) {
      const s = this.pend.shift(), bs = f.fd.bSpeed, tt = hyp(s.tx - f.x, s.ty - f.y) / bs, T = s.react * 0.6 + tt; let lead = clamp(1 - d.spread * 2.5, 0.4, 1) * this.leadK, px = s.tx, py = s.ty;
      if (s.dash) lead = 0;
      if (s.launch) { const lt = Math.min(T, s.launch.t); px += s.launch.lx * lt; py += s.launch.ly * lt; } else { px += s.vx * T * lead; py += s.vy * T * lead; }
      this.desAng = Math.atan2(py - f.y, px - f.x);
    }
    if (!los && kx !== null && this.lostT > 0.45) this.desAng = Math.atan2(ky - f.y, kx - f.x);          // pre-aim where they were last seen
    if (m.roundT < 0.35 && !los) this.desAng = Math.atan2(WH / 2 - f.y, WW / 2 - f.x);                       // spawn scan
    this.bank = null;
    if (!los && ka && d.bank && (f.fd.bounce > 0 || m.mods.ricochet) && think) { const a = this.bankShot(m, ka.x, ka.y); if (a !== null) { this.bank = a; this.desAng = a; } }
    if (this.crate) this.desAng = Math.atan2(this.crate.y - f.y, this.crate.x - f.x);
    const still = tgt && hyp(tgt.vx, tgt.vy) < 30;
    const wild = this.reacqT > 0 ? 2 : 1, noise = (d.noise || 0) * wild * (1 + Math.max(0, mercy) * 0.8 - Math.max(0, -mercy) * 0.6) * (1 + dist / 700) * (still ? 0.5 : 1) * (1 + Math.max(0, m.rubber) * 3), wob = (Math.sin(this.t * 1.7 + this.seed) * 0.6 + Math.sin(this.t * 3.1 + this.seed * 2) * 0.4) * noise;
    const aimT = this.desAng + (this.bank !== null || this.crate ? 0 : wob), errA = angDiff(this.aimAng, aimT);
    const rate = d.turn * (fid === 'sue' ? 0.9 : 1) * (this.frenzyT > 0 ? 1.3 : 1) * clamp(Math.abs(errA) * 3 + 0.35, 0.35, 1);
    this.aimAng += clamp(errA, -rate * dt, rate * dt); o.aim = this.aimAng;
    if (f.stats.shots > this.lastShots) { if (f.stats.hits > this.lastHits) { this.missN = 0; this.lastHits = f.stats.hits; } else this.missN += f.stats.shots - this.lastShots; this.lastShots = f.stats.shots;
      if (this.missN >= 5) { this.leadK = this.leadK >= 1 ? 0.7 : this.leadK < 0.8 ? 1.25 : 1; this.missN = 0; } }
    /* --- dodging: multi-bullet danger field, distance-scaled success, fatigue, dash only when imminent --- */
    if (this.dodgeT > 0) this.dodgeT -= dt; if (this.dodgeCd > 0) this.dodgeCd -= dt;
    const hpFrac = f.hp / f.maxHp, eHp = tgt ? tgt.hp / tgt.maxHp : 1;
    if (this.dodgeT <= 0 && this.dodgeCd <= 0) {
      const here = this.danger(m, f.x, f.y);
      if (here.dg > 0.35) {
        const fat = (1 - Math.max(0, mercy) * 0.3) * (m.kind === 'rounds' ? clamp(1 - (m.roundT - 12) / 40, 0.5, 1) * clamp(1 - Math.max(0, m.sinceHit - 6) / 12, 0.6, 1) : 1), chance = clamp((d.dodge + (hpFrac < 0.4 ? 0.15 : 0)) * (0.6 + here.tmin * 1.2) * fat, 0, 0.97);
        if (Math.random() < chance) {
          const c8 = []; for (let q = 0; q < 8; q++) c8.push([Math.cos(q / 8 * TAU), Math.sin(q / 8 * TAU)]);
          const bd = this.bestDir(m, c8);
          if (bd) { this.dx = bd[0]; this.dy = bd[1]; this.dodgeT = 0.3; this.setState('dodge');
            if (here.tmin < 0.2 && f.dashCd <= 0 && Math.random() < 0.35 + d.dodge * 0.5 && ar.walkable(f.x, f.y, f.x + bd[0] * 120, f.y + bd[1] * 120, f.r + 2) && this.hazardAt(m, f.x + bd[0] * 120, f.y + bd[1] * 120) < 1) o.dash = true; }
        }
        this.dodgeCd = d.dodgeCd || 0.2;
      }
    }
    // pre-emptive juke when an enemy is lined up on us (and laser-line avoidance for humans)
    if (tgt && los && dist < 520) { const back = Math.atan2(f.y - tgt.y, f.x - tgt.x), onUs = Math.abs(angDiff(tgt.aim, back)) < 0.09; this.aimedAtT = onUs ? this.aimedAtT + dt : 0;
      if (onUs && tgt.fireCd < 0.08 && Math.random() < (d.juke || 0) * dt * 6) this.sdir = -this.sdir;
      if (lvl >= 6 && tgt.human && this.aimedAtT > 0.8 && f.dashCd <= 0 && Math.random() < 0.01 * (lvl - 5)) { const bd = this.bestDir(m, [[-Math.sin(back), Math.cos(back)], [Math.sin(back), -Math.cos(back)]]); if (bd) { o.dash = true; this.dx = bd[0]; this.dy = bd[1]; this.dodgeT = 0.2; this.aimedAtT = 0; } } }
    let mvx = 0, mvy = 0; this.intent = '';
    if (this.dodgeT > 0) { mvx = this.dx; mvy = this.dy; this.intent = 'dodge'; }
    else {
      // aggression from health, score, combo, overtime, frenzy
      const mine = m.scores[f.team] || 0, other = Math.max(0, ...m.scores.filter((s, i) => i !== f.team));
      let agg = (p.rush ? 0.3 : 0) + (hpFrac - eHp) * 0.5 + (other > mine ? 0.15 * Math.min(3, other - mine) : mine > other ? -0.1 : 0) + ((f.combo || 0) >= 3 ? 0.2 : 0) + (m.kind === 'rounds' && m.roundT > CFG.overtimeAt - 5 ? 0.4 : 0) + (this.frenzyT > 0 ? 0.2 : 0) + clamp((m.sinceHit - 6) / 8, 0, 0.6);
      agg = clamp(agg, -0.4, 1);
      // candidate pickups: power-ups, bonus boxes, helpful items
      let pk = null, pkScore = 0;
      const consider = (x, y, val, kind) => { const dd = hyp(x - f.x, y - f.y); let sc = val / (1 + dd / 260);
        if (ka && kind !== 'health') { const ed = hyp(ka.x - x, ka.y - y); if (ed < dd * 0.7 && hpFrac > 0.3) sc *= hard && ed < 200 && dd < 300 && f.dashCd <= 0 ? 1.2 : 0.3; }   // contest / denial
        if (tgt && los && dist < 200 && kind !== 'health') sc *= 0.3; if (sc > pkScore) { pkScore = sc; pk = { x, y, kind, dd }; } };
      for (const q of m.pickups) if (q.state === 'live') consider(q.x, q.y, p.pickup * (q.type === 'health' ? (hpFrac < 0.6 ? 2.4 : 0.4) : 1), q.type === 'health' ? 'health' : 'power');
      for (const b of m.bonus || []) consider(b.x, b.y, p.pickup * 1.1, 'power');
      for (const it of m.items || []) { if (!it.armed) continue; const b = it.def.b;
        if (b === 'heal' && hpFrac < 0.7) consider(it.x, it.y, 1.6 * (1 - hpFrac) + 0.4, 'health');
        else if (b === 'shieldnode' && !(it.cd[f.id] > 0) && f.shield < 20) consider(it.x, it.y, 0.7 * (this.persona === 'trickster' ? 1.4 : 1), 'power');
        else if (b === 'boost' && !(it.cd[f.id] > 0) && dist > 350) consider(it.x, it.y, 0.5 * (this.persona === 'trickster' ? 1.4 : 1), 'power');
        else if (b === 'star') consider(it.x, it.y, 0.6, 'power'); }
      let goal = null, gx = 0, gy = 0;
      this.retreatCd = (this.retreatCd || 0) - dt;
      const retreatAt = p.retreat * (f.fd.cls === 'heavy' ? 0.6 : 1) * clamp(1 - agg * 0.5, 0.2, 1.2);
      if (tgt && kx !== null && hpFrac < retreatAt && this.retreatCd <= 0) {
        this.setState('retreat'); this.intent = 'retreat'; if (this.stT > 3) { this.retreatCd = 7; this.stT = 0; }
        if (pk && pk.kind === 'health') { gx = pk.x; gy = pk.y; goal = true; }
        else { if (!this.coverPt || this.stT > 1.5) { this.coverPt = this.findCover(m, kx, ky); this.stT = 0; } if (this.coverPt) { gx = this.coverPt.x; gy = this.coverPt.y; goal = true; } }
        if (hpFrac < 0.3 && los && dist < 160 && f.dashCd <= 0) { const bd = this.bestDir(m, [[-ex / dist, -ey / dist], [-ey / dist, ex / dist], [ey / dist, -ex / dist]]); if (bd) { o.dash = true; mvx = bd[0]; mvy = bd[1]; } }   // escape dash
      }
      if (!goal && pk && pkScore > 0.45 && !(tgt && los && dist < 160)) { this.setState('pickup'); this.intent = 'pickup'; gx = pk.x; gy = pk.y; goal = true; if (pk.dd > 120 && pk.dd < 260 && f.dashCd <= 0 && hpFrac > 0.4 && Math.random() < 0.03 && ar.walkable(f.x, f.y, pk.x, pk.y, f.r)) o.dash = true; }
      // break an enemy's combo by ducking out of sight
      if (!goal && tgt && (tgt.combo || 0) >= 3 && hpFrac < 0.6 && this.coverCd <= 0 && kx !== null) { const c = this.findCover(m, kx, ky); if (c) { this.coverPt = c; this.coverT = 1.0; this.coverCd = 4; } }
      // sniper relocation after kills / long engagements
      this.relocT -= dt; if (!goal && sniper && los && this.relocT <= 0 && kx !== null) { const c = this.findCover(m, kx, ky); if (c) { this.coverPt = c; this.coverT = 1.2; } this.relocT = 6; }
      // cover with peeking
      if (m.sinceHit > 8) this.coverT = 0;
      if (!goal && this.coverT > 0 && this.coverPt) { this.coverT -= dt; this.setState('cover'); this.intent = 'cover'; gx = this.coverPt.x; gy = this.coverPt.y; goal = true;
        if (hyp(gx - f.x, gy - f.y) < 24) { goal = 'stay'; this.peekT += dt; if (kx !== null && this.peekT % 1.4 > 0.8) { gx = f.x + ex / dist * 60; gy = f.y + ey / dist * 60; goal = true; this.intent = 'peek'; } } }
      this.coverCd -= dt;
      // King of the Hill: contest the zone, pre-position for the next one
      if (!goal && m.zone && m.zone.active) { const z = m.zone, inZ = hyp(z.x - f.x, z.y - f.y) < z.r * 0.6;
        if (z.timer !== undefined && z.timer < 3 && z.pts && z.pts.length > 1 && !(los && dist < 250)) { const nz = z.pts[(z.idx + 1) % z.pts.length]; gx = nz.x; gy = nz.y; goal = true; this.intent = 'next zone'; }
        else if (!inZ && (!los || dist > 300)) { this.setState('approach'); gx = z.x; gy = z.y; goal = true; this.intent = 'zone'; } }
      if (!goal && !tgt) { this.setState('hold'); if (m.zone && m.zone.active) { gx = m.zone.x; gy = m.zone.y; goal = true; } }
      if (!goal && tgt) {
        if (!los) {
          if (kx === null) {                                                     // nobody known: patrol pickup spots / centre
            this.patrolT -= dt; if (!this.patrol || this.patrolT <= 0 || hyp(this.patrol.x - f.x, this.patrol.y - f.y) < 40) { const pts = ar.pick.concat([{ x: WW / 2, y: WH / 2 }]); this.patrol = pick(pts); this.patrolT = 3; }
            this.setState('search'); this.intent = 'patrol'; gx = this.patrol.x; gy = this.patrol.y; goal = true;
          } else if (sniper && this.patience < 1.2 && dist < 600 && m.sinceHit < 6) { this.patience += dt; this.setState('ambush'); this.intent = 'ambush'; goal = 'stay'; }
          else if (this.flankT > 0 && this.flank) { this.flankT -= dt; this.setState('flank'); this.intent = 'flank'; gx = this.flank.x; gy = this.flank.y; if (hyp(gx - f.x, gy - f.y) < 40) this.flankT = 0; goal = true; }
          else {
            this.setState('approach'); this.intent = 'hunt'; gx = kx; gy = ky; goal = true;
            if (m.kind === 'survival' || m.fighters.filter(t => t.team === f.team && !t.dead).length > 1) { const a = Math.atan2(f.y - ky, f.x - kx) + (f.slot % 3 - 1) * 0.9; gx = kx + Math.cos(a) * 110; gy = ky + Math.sin(a) * 110; }   // surround
            const fl = p.flank * (eHp < 0.35 ? 2 : 1);
            if (this.stT > 0.4 && this.stT < 0.45 && Math.random() < fl) {
              let bf = null, bsc = -1;
              for (let i = 0; i < 10; i++) { const a = rnd(TAU), r = rnd(170, 260), fx = kx + Math.cos(a) * r, fy = ky + Math.sin(a) * r; if (fx < 60 || fx > WW - 60 || fy < 60 || fy > WH - 60 || ar.circleHits(fx, fy, 24) || !ar.los(fx, fy, kx, ky)) continue;
                const facing = Math.abs(angDiff(tgt.aim, Math.atan2(fy - ky, fx - kx))); if (facing > bsc) { bsc = facing; bf = { x: fx, y: fy }; } }
              if (bf && bsc > 0.6) { this.flank = bf; this.flankT = 3; }
            }
          }
          // stuck behind a breakable block: shoot it
          this.crate = null; if (this.stuckT > 0 || this.state === 'approach') for (const s of ar.solids) if ((s.t === 'crate' || s.t === 'jelly') && hyp(s.x + s.w / 2 - f.x, s.y + s.h / 2 - f.y) < 110 && ar.los(f.x, f.y, s.x + s.w / 2, s.y + s.h / 2) === false) { const r2 = ar.raycast(f.x, f.y, kx, ky, 4); if (r2 && r2.s === s) { this.crate = { x: s.x + s.w / 2, y: s.y + s.h / 2 }; break; } }
        } else {
          this.crate = null;
          const bored = clamp(1 - Math.max(0, m.sinceHit - 4) / 10, 0.35, 1), effR = f.fd.bSpeed * f.fd.life * (f.fd.pellets > 1 ? 0.75 : 0.85);
          let R = Math.min(p.range * (WEAPON_RANGE_K[fid] || WK_RANGE_K[f.fd.wk] || 1), effR * 0.85) * bored * (1 - agg * 0.35) * (1 + Math.max(0, 4 - lvl) * 0.04);
          if (p.rush) R = Math.min(R, 170);
          // trickster: fight from behind a bullet gate when one sits between us
          if (this.persona === 'trickster') for (const it of m.items || []) if (it.def.b === 'gate') { const gd = hyp(it.x - kx, it.y - ky); if (gd < 330 && gd > 120) { const ux = (it.x - kx) / gd, uy = (it.y - ky) / gd, sx = it.x + ux * 70, sy = it.y + uy * 70; if (!ar.circleHits(sx, sy, 24) && hyp(sx - f.x, sy - f.y) < 220) { const g = this.goTo(sx, sy, m, dt); mvx = g.x * 0.7; mvy = g.y * 0.7; this.intent = 'gate shot'; } break; } }
          const rad = dist - R, rx = ex / dist, ry = ey / dist;
          mvx += rx * clamp(rad / 90, -1, 1); mvy += ry * clamp(rad / 90, -1, 1);
          if (rad > 60 && dist > 260) { const z = Math.sin(this.t * 4 + this.seed) * 0.55; mvx += -ry * z; mvy += rx * z; }      // zig-zag approach
          if (p.rush && dist > 230 && f.dashCd <= 0 && f.stun <= 0 && Math.random() < 0.025 && ar.walkable(f.x, f.y, f.x + rx * 130, f.y + ry * 130, f.r + 2) && this.hazardAt(m, f.x + rx * 130, f.y + ry * 130) < 1) { o.dash = true; mvx = rx; mvy = ry; }
          // rushers ride springs / bounce pads toward far targets
          if (p.rush && dist > 400) { for (const pd of ar.pads) { const pd2 = hyp(pd.x - f.x, pd.y - f.y); if (pd2 < 140 && Math.cos(pd.dir) * rx + Math.sin(pd.dir) * ry > 0.6) { const g = this.goTo(pd.x, pd.y, m, dt); mvx = g.x; mvy = g.y; this.intent = 'pad'; } } for (const it of m.items || []) if (it.def.b === 'spring' && !it.def.chaos && hyp(it.x - f.x, it.y - f.y) < 140 && Math.cos(itemDir(it)) * rx + Math.sin(itemDir(it)) * ry > 0.6) { const g = this.goTo(it.x, it.y, m, dt); mvx = g.x; mvy = g.y; this.intent = 'spring'; } }
          // dash strike (hard): dash in sideways-forward then fire for the combo bonus
          if (lvl >= 6 && dist > 170 && dist < 320 && hpFrac > 0.5 && f.dashCd <= 0 && f.fireCd < 0.1 && Math.random() < 0.003 * (lvl - 5)) { const bd = this.bestDir(m, [[rx * 0.6 - ry * 0.8, ry * 0.6 + rx * 0.8], [rx * 0.6 + ry * 0.8, ry * 0.6 - rx * 0.8]]); if (bd) { o.dash = true; mvx = bd[0]; mvy = bd[1]; this.intent = 'dash strike'; } }
          // zip: hit and run after a burst
          if (f.fd.cls === 'light' && this.wasBurst && !this.burstOn && dist < 260 && f.dashCd <= 0 && Math.random() < 0.3) { const bd = this.bestDir(m, [[-ry, rx], [ry, -rx], [-rx, -ry]]); if (bd) { o.dash = true; mvx = bd[0]; mvy = bd[1]; this.intent = 'hit & run'; } }
          // strafing: choose the open side, rhythmic changes plus jukes
          this.sT -= dt; if (this.sT <= 0) { const l = ar.walkable(f.x, f.y, f.x - ry * 70, f.y + rx * 70, f.r), r = ar.walkable(f.x, f.y, f.x + ry * 70, f.y - rx * 70, f.r); if (l && !r) this.sdir = 1; else if (r && !l) this.sdir = -1; else if (Math.random() < 0.7) this.sdir = -this.sdir; this.sT = rnd(0.5, 1.6) / p.strafe; }
          if (Math.random() < (d.juke || 0) * dt) this.sdir = -this.sdir;
          const sk = (p.rush ? 1.0 : 0.85) * Math.min(1.3, p.strafe); mvx += -ry * this.sdir * sk; mvy += rx * this.sdir * sk;
          mvx += this.openV.x * 0.5; mvy += this.openV.y * 0.5;                    // keep escape routes
          this.setState(Math.abs(rad) < 40 ? (p.strafe > 0.9 ? 'strafe' : 'hold') : (rad > 0 ? 'approach' : 'strafe')); this.intent = this.intent || 'fight';
          if (hpFrac < 0.55 && f.lastHitT > m.time - 0.7 && this.coverCd <= 0 && Math.random() < 0.02) { const c = this.findCover(m, kx, ky); if (c) { this.coverPt = c; this.coverT = 1.3; this.coverCd = 3.5; } }
          // sniper: plant feet for the shot
          if (sniper && f.fireCd < 0.05 && Math.abs(angDiff(this.aimAng, this.desAng)) < 0.06) this.stopT = 0.18;
        }
      }
      if (goal === true) { const g = this.goTo(gx, gy, m, dt); mvx += g.x; mvy += g.y; if (g.d < 14) { mvx = mvy = 0; } }
      if (goal === 'stay') { mvx = mvy = 0; }
      if (this.stopT > 0) { this.stopT -= dt; mvx *= 0.1; mvy *= 0.1; }
      const av = this.avoidVec(m); mvx += av.x; mvy += av.y;
      const rp = ar.repel(f.x, f.y, f.r + 30); mvx += rp.x * 0.9; mvy += rp.y * 0.9;
      // easy bots sometimes panic-dash when hit
      if (lvl <= 4 && f.lastHitT > m.time - dt * 1.5 && Math.random() < 0.08 * (5 - lvl) && f.dashCd <= 0) { const a = rnd(TAU); if (ar.walkable(f.x, f.y, f.x + Math.cos(a) * 110, f.y + Math.sin(a) * 110, f.r)) { o.dash = true; mvx = Math.cos(a); mvy = Math.sin(a); this.intent = 'panic'; } }
    }
    // anti-stuck: escape toward the most open direction
    this.chkT -= dt;
    if (this.chkT <= 0) {
      this.chkT = 0.5; const moved = hyp(f.x - this.lx, f.y - this.ly); this.lx = f.x; this.ly = f.y;
      if (this.wasMoving && moved < 7) this.stuckT += 0.5; else this.stuckT = 0;
      if (this.stuckT >= 1) { this.stuckT = 0; this.escT = 0.6; let ba = rnd(TAU), bl = -1; for (let q = 0; q < 8; q++) { const a = q / 8 * TAU + rnd(0.3); let l = 0; for (const s of [40, 80, 120]) if (ar.walkable(f.x, f.y, f.x + Math.cos(a) * s, f.y + Math.sin(a) * s, f.r)) l = s; if (l > bl) { bl = l; ba = a; } } this.escA = ba; this.path.length = 0; this.pathGoal = null; }
    }
    if (this.escT > 0) { this.escT -= dt; mvx = Math.cos(this.escA); mvy = Math.sin(this.escA); }
    const ml = hyp(mvx, mvy); this.wasMoving = ml > 0.3; if (ml > 1) { mvx /= ml; mvy /= ml; }
    // smooth steering (much softer on ice)
    const ice = m.mods.ice || f.iceT > 0, sm = clamp(dt * (ice ? 5 : 14), 0, 1);
    if (o.dash || this.dodgeT > 0) { this.smx = mvx; this.smy = mvy; } else { this.smx = lerp(this.smx, mvx, sm); this.smy = lerp(this.smy, mvy, sm); }
    o.mx = this.smx; o.my = this.smy;
    /* --- firing discipline --- */
    this.wasBurst = this.burstOn; this.burstT -= dt;
    if (this.burstT <= 0) { this.burstOn = !this.burstOn; this.burstT = this.burstOn ? rnd(0.4, 1.1) * (dist < 250 ? 1.3 : 0.8) / (1 + Math.max(0, mercy) * 0.5) : rnd(0.12, d.react + 0.3) * (1 + Math.max(0, mercy)); }
    const err = Math.abs(angDiff(this.aimAng, this.desAng)); let tol = 0.1 + clamp(60 / Math.max(dist, 60), 0, 0.5) * 0.25; if (sniper) tol *= 0.6;
    const range = f.fd.bSpeed * f.fd.life * (f.fd.pellets > 1 ? 0.8 : 0.92), settled = err <= this.prevErr + 0.02 || err < tol * 0.5; this.prevErr = err;
    let shoot = false;
    if (tgt && los && dist < range && err < tol && settled && f.dashT <= 0) {
      const clear = !ar.raycast(f.x, f.y, tgt.x, tgt.y, 4);
      let friendly = false; for (const t of m.fighters) if (t !== f && !t.dead && t.team === f.team && segCircle(f.x, f.y, tgt.x, tgt.y, t.x, t.y, t.r + 6) >= 0) friendly = true;
      shoot = clear && !friendly && !(tgt.invuln > 0.35) && (this.burstOn || tgt.launchT > 0);
    }
    if (!shoot && this.bank !== null && err < 0.05 && this.burstOn) shoot = true;                               // bank shot
    if (!shoot && !los && kx !== null && this.lostT < 0.45 && lvl >= 4 && Math.random() < 0.1 * lvl && err < 0.15 && this.burstOn && dist < range) shoot = true;   // suppressive fire at last seen spot
    if (!shoot && this.crate && err < 0.12) shoot = true;                                                        // clear a blocking crate
    // special attacks: each type has its own trigger condition; usage rate scales with level
    o.special = false;
    if (f.spCd <= 0 && Math.random() < 0.04 + lvl * 0.012 && !(m.kind === 'rounds' && m.roundT < 0.6)) { const sp = f.fd.special, hf = f.hp / f.maxHp, aimed = err < 0.12;
      o.special = sp === 'nova' ? los && dist < 260 : sp === 'barrage' ? los && dist < 480 && aimed : sp === 'salvo' ? !!tgt && dist < 600 && (los || this.lostT < 1) : sp === 'laser' ? los && dist < 800 && err < 0.05 :
        sp === 'shockwave' || sp === 'freeze' ? !!tgt && los && dist < 150 : sp === 'magnet' ? los && dist > 140 && dist < 260 && hf > 0.5 : sp === 'blink' ? this.dodgeT > 0 || (this.state === 'retreat' && hf < 0.35) : sp === 'charge' ? los && dist > 110 && dist < 300 && aimed && hf > 0.4 :
        sp === 'shieldup' ? f.lastHitT > m.time - 0.6 && hf < 0.7 : sp === 'repair' ? hf < 0.45 : sp === 'turret' ? !!tgt && dist < 380 : sp === 'mine' ? !!tgt && (dist < 170 || this.state === 'retreat') : sp === 'overdrive' ? los && dist < 420 : false; }
    if (m.kind === 'rounds' && m.roundT < 0.45 && tgt && tgt.human) shoot = false;                            // grace at round start
    if (mercy > 0 && !this.burstOn) shoot = false;
    o.fire = shoot && !f.targetDummy;
    return o;
  }
}

/* =====================================================================
   6. RENDERING HELPERS (everything is drawn procedurally on the canvas)
   ===================================================================== */
const DISP = '"PewDisplay","Arial Narrow",Impact,sans-serif';
const W3 = view;      // the 3D picture (gfx/view.js)
const blurbOf = ar => ar.arch && W3 ? W3.say(ar) + ', ' + ar.arch + '.' : ar.blurb;
const TS = () => Save.data.settings.textSize || 1;
/** text with a tight dark edge, so it reads over any part of the arena */
function label(c, s, x, y, size, fill = '#fff', align = 'center', stroke) {
  const big = size >= 26; c.font = big ? `800 ${Math.round(size * 1.14 * TS())}px ${DISP}` : `600 ${Math.round(size * 1.04 * TS())}px ${FONT}`; c.textAlign = align; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (stroke !== 'none' && !/,\s*0(\.0)?\)$/.test(stroke || '')) { c.lineWidth = Math.max(2, size * 0.13); c.strokeStyle = 'rgba(4,6,9,0.55)'; c.strokeText(s, x, y + size * 0.03); } c.fillStyle = fill; c.fillText(s, x, y);
}
function rr(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.roundRect(x, y, w, h, r); }
function glowOn(c, col, b) { if (Q.glow) { c.shadowColor = col; c.shadowBlur = b * 0.7; } }
function glowOff(c) { c.shadowBlur = 0; }
function starPath(c, x, y, r, n = 5) { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU - Math.PI / 2, rr2 = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } c.closePath(); }
/** smoked glass sheet with a machined edge */
function glass(c, x, y, w, h, a = 0.62, r = 8) { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, `rgba(30,34,41,${a})`); g.addColorStop(1, `rgba(10,12,15,${Math.min(1, a + 0.14)})`); c.fillStyle = g; rr(c, x, y, w, h, r); c.fill(); c.lineWidth = 1; c.strokeStyle = 'rgba(255,255,255,0.13)'; rr(c, x + 0.5, y + 0.5, w - 1, h - 1, r); c.stroke(); c.fillStyle = 'rgba(255,255,255,0.16)'; c.fillRect(x + r, y + 0.5, w - r * 2, 1); }
/** a metal key; lit when it has the focus */
function keycap(c, x, y, w, h, on, col, r = 7) { const g = c.createLinearGradient(0, y, 0, y + h); if (on) { g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#cfd5dc'); } else { g.addColorStop(0, 'rgba(52,57,66,0.90)'); g.addColorStop(0.5, 'rgba(33,37,44,0.92)'); g.addColorStop(1, 'rgba(20,23,28,0.94)'); } c.fillStyle = 'rgba(0,0,0,0.4)'; rr(c, x, y + 3, w, h, r); c.fill(); c.fillStyle = g; rr(c, x, y, w, h, r); c.fill(); c.lineWidth = 1; c.strokeStyle = on ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.15)'; rr(c, x + 0.5, y + 0.5, w - 1, h - 1, r); c.stroke(); c.fillStyle = on ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.22)'; c.fillRect(x + r, y + 1, w - 2 * r, 1); c.fillStyle = col; if (on) glowOn(c, col, 12); rr(c, x + 6, y + h * 0.24, 4, h * 0.52, 2); c.fill(); glowOff(c); }
const INK = '#12151a';

function teamMarker(c, team, x, y, s = 6) {
  c.save(); c.translate(x, y); c.fillStyle = TEAM_COL[team]; c.strokeStyle = '#0a1126'; c.lineWidth = 2; c.beginPath();
  if (team === 0) c.arc(0, 0, s, 0, TAU); else if (team === 1) c.rect(-s, -s, s * 2, s * 2); else if (team === 2) { c.moveTo(0, -s * 1.2); c.lineTo(s * 1.1, s); c.lineTo(-s * 1.1, s); c.closePath(); } else { c.moveTo(0, -s * 1.2); c.lineTo(s * 1.1, 0); c.lineTo(0, s * 1.2); c.lineTo(-s * 1.1, 0); c.closePath(); }
  c.stroke(); c.fill(); c.restore();
}

function drawPickupIcon(c, type, s, col) {
  c.strokeStyle = '#fff'; c.fillStyle = '#fff'; c.lineWidth = 3; c.lineCap = 'round';
  if (type === 'health') { c.fillRect(-s * 0.15, -s * 0.5, s * 0.3, s); c.fillRect(-s * 0.5, -s * 0.15, s, s * 0.3); }
  else if (type === 'rapid') { c.beginPath(); c.moveTo(s * 0.15, -s * 0.55); c.lineTo(-s * 0.3, s * 0.08); c.lineTo(0, s * 0.08); c.lineTo(-s * 0.15, s * 0.55); c.lineTo(s * 0.3, -s * 0.1); c.lineTo(0, -s * 0.1); c.closePath(); c.fill(); }
  else if (type === 'shield') { c.beginPath(); c.moveTo(0, -s * 0.55); c.lineTo(s * 0.45, -s * 0.3); c.lineTo(s * 0.35, s * 0.25); c.lineTo(0, s * 0.55); c.lineTo(-s * 0.35, s * 0.25); c.lineTo(-s * 0.45, -s * 0.3); c.closePath(); c.stroke(); }
  else { for (const a of [-0.6, 0, 0.6]) { c.beginPath(); c.moveTo(0, s * 0.45); c.lineTo(Math.sin(a) * s * 0.6, s * 0.45 - Math.cos(a) * s * 0.95); c.stroke(); } }
}


/* =====================================================================
   7a. GAMEPLAY ANIMATION LIBRARY (1000 variants), MAP ITEMS (50), COMBOS
   ===================================================================== */

/* ---------- animation library: 25 motion templates x 8 palettes x 5 shapes = 1000 variants ---------- */
const ANIM_TEMPLATES = ['ring', 'burst', 'spiral', 'shock', 'column', 'orbit', 'fountain', 'zigzag', 'petals', 'hexrip', 'cross', 'spinsq', 'shards', 'arc', 'comet',
  'pop', 'pixels', 'floaters', 'chevrons', 'double', 'sparkle', 'bloom', 'firework', 'scan', 'vortex'];
const ANIM_PAL = [['#5fd0ff', '#ffffff'], ['#ff5a6a', '#ffd23f'], ['#4cf29a', '#d4ffe8'], ['#ffd23f', '#ff9f43'], ['#b388ff', '#ff7ac8'], ['#ff7ac8', '#ffffff'], ['#9fe8ff', '#3fb6ff'], ['#ff9f43', '#ff5a6a']];
const ANIM_SHAPES = ['circle', 'square', 'triangle', 'star', 'diamond'];
const ANIM_COUNT = ANIM_TEMPLATES.length * ANIM_PAL.length * ANIM_SHAPES.length;   // 1000
const ANIM_LIFE = { ring: 0.45, burst: 0.5, spiral: 0.8, shock: 0.4, column: 0.8, orbit: 0.9, fountain: 0.9, zigzag: 0.35, petals: 0.7, hexrip: 0.7, cross: 0.35, spinsq: 0.6, shards: 0.6, arc: 0.4, comet: 0.7, pop: 0.45, pixels: 0.6, floaters: 1.1, chevrons: 0.5, double: 0.6, sparkle: 0.45, bloom: 0.8, firework: 1.0, scan: 0.6, vortex: 0.7 };
// which templates each gameplay event may use
const ANIM_EVENTS = {
  hit: ['burst', 'pop', 'cross', 'shards', 'sparkle', 'pixels'], kill: ['firework', 'shock', 'double', 'petals', 'bloom', 'hexrip'], dash: ['arc', 'chevrons', 'comet', 'ring'],
  pickup: ['floaters', 'bloom', 'spiral', 'column', 'orbit'], combo: ['sparkle', 'firework', 'petals', 'double', 'spinsq', 'bloom'], bump: ['shock', 'ring', 'chevrons', 'burst'],
  item: ['vortex', 'orbit', 'scan', 'spiral', 'zigzag', 'pop'], wall: ['pixels', 'burst', 'pop', 'cross'], spawn: ['column', 'hexrip', 'vortex', 'scan'], bounce: ['zigzag', 'pop', 'sparkle'],
  celebrate: ['floaters', 'fountain', 'firework', 'petals'], emote: ['floaters', 'pop', 'sparkle', 'orbit'], boom: ['shock', 'double', 'firework', 'burst', 'hexrip'], round: ['hexrip', 'double', 'bloom', 'shock']
};
/* the profile still counts the 1000 effect variants; each physical effect stands for one of them */
function seenHook(ev, team) { if (Math.random() < 0.6) return; const tp = ANIM_EVENTS[ev] || ANIM_EVENTS.hit, tpl = ANIM_TEMPLATES.indexOf(pick(tp)), pal = team === undefined || team > 3 ? (Math.random() * 8) | 0 : [0, 1, 3, 2][team]; markAnimSeen(tpl * 40 + pal * 5 + ((Math.random() * 5) | 0)); }
function markAnimSeen(id) {
  const S = Save.data; let s = S.animSeen || ''; if (s.length < ANIM_COUNT) s = s.padEnd(ANIM_COUNT, '0');
  if (s[id] !== '1') { S.animSeen = s.slice(0, id) + '1' + s.slice(id + 1); }
  else if (S.animSeen !== s) S.animSeen = s;
}
function animSeenCount() { const s = Save.data.animSeen || ''; let n = 0; for (let i = 0; i < s.length; i++) if (s[i] === '1') n++; return n; }

/* ---------- 50 map items on 17 behaviours; random mirrored pairs each match ---------- */
const ITEMS = [
  // bumpers: round pinball bumpers that launch fighters and deflect bullets
  { id: 'minibump', name: 'Mini Bumper', b: 'bumper', r: 14, str: 560, col: '#ff7ac8' }, { id: 'bumper', name: 'Bumper', b: 'bumper', r: 20, str: 680, col: '#ff5a6a' },
  { id: 'megabump', name: 'Mega Bumper', b: 'bumper', r: 30, str: 800, col: '#ffd23f' }, { id: 'pinpop', name: 'Pinball Pop', b: 'bumper', r: 18, str: 920, col: '#5fd0ff', combo: 1 },
  { id: 'jellybump', name: 'Jelly Bumper', b: 'bumper', r: 24, str: 460, col: '#4cf29a' },
  // springs: launch in their arrow direction
  { id: 'spring', name: 'Spring Pad', b: 'spring', r: 22, str: 620, col: '#ffd23f' }, { id: 'superspring', name: 'Super Spring', b: 'spring', r: 24, str: 880, col: '#ff9f43' },
  { id: 'chaosspring', name: 'Chaos Spring', b: 'spring', r: 22, str: 720, col: '#b388ff', chaos: 1 }, { id: 'pogo', name: 'Pogo Pad', b: 'spring', r: 18, str: 500, col: '#4cf29a' },
  // fans: push everything in a long cone
  { id: 'breeze', name: 'Breeze Fan', b: 'wind', r: 18, str: 70, col: '#9fe8ff' }, { id: 'gust', name: 'Gust Fan', b: 'wind', r: 20, str: 120, col: '#5fd0ff' },
  { id: 'jetstream', name: 'Jet Stream', b: 'wind', r: 22, str: 180, col: '#3fb6ff' }, { id: 'reversefan', name: 'Reverse Fan', b: 'wind', r: 20, str: 120, col: '#ff7ac8', flip: 1 },
  // conveyors: floor belts
  { id: 'conveyor', name: 'Conveyor', b: 'conveyor', r: 30, str: 90, col: '#ffd23f' }, { id: 'fastconv', name: 'Fast Conveyor', b: 'conveyor', r: 30, str: 150, col: '#ff9f43' },
  { id: 'treadmill', name: 'Treadmill', b: 'conveyor', r: 30, str: 110, col: '#4cf29a', flip: 1 },
  // vortexes: pull fighters and/or bullets
  { id: 'minivortex', name: 'Mini Vortex', b: 'vortex', r: 16, str: 140, col: '#b388ff', pf: 1, pb: 1 }, { id: 'blackhole', name: 'Black Hole', b: 'vortex', r: 22, str: 240, col: '#7a4dff', pf: 1, pb: 1 },
  { id: 'bmagnet', name: 'Bullet Magnet', b: 'vortex', r: 16, str: 420, col: '#ff5a6a', pb: 1 }, { id: 'gwell', name: 'Gravity Well', b: 'vortex', r: 18, str: 200, col: '#5fd0ff', pf: 1 },
  // repulsors
  { id: 'repulsor', name: 'Repulsor', b: 'repulsor', r: 18, str: 200, col: '#ff9f43', pf: 1, pb: 1 }, { id: 'bbouncer', name: 'Bullet Bouncer', b: 'repulsor', r: 18, str: 520, col: '#ffd23f', pb: 1 },
  { id: 'pylon', name: 'Shockwave Pylon', b: 'pylon', r: 18, str: 640, col: '#5fd0ff' },
  // healing zones
  { id: 'medpad', name: 'Med Pad', b: 'heal', r: 34, str: 8, col: '#4cf29a' }, { id: 'spa', name: 'Spa Ring', b: 'heal', r: 24, str: 15, col: '#9fffbf' }, { id: 'shrine', name: 'Regen Shrine', b: 'heal', r: 48, str: 5, col: '#4cf29a' },
  // slow puddles
  { id: 'tar', name: 'Tar Pit', b: 'slow', r: 42, str: 0.5, col: '#5a4a3a' }, { id: 'glue', name: 'Glue Puddle', b: 'slow', r: 34, str: 0.4, col: '#e8e0c8' }, { id: 'honey', name: 'Honey Patch', b: 'slow', r: 38, str: 0.6, col: '#ffb43f' },
  // ice
  { id: 'icepatch', name: 'Ice Patch', b: 'ice', r: 46, str: 1, col: '#bff0ff' }, { id: 'slick', name: 'Slip Slick', b: 'ice', r: 36, str: 1, col: '#9fe8ff' },
  // speed rings
  { id: 'speedring', name: 'Speed Ring', b: 'boost', r: 22, str: 1.35, col: '#4cf29a' }, { id: 'turboring', name: 'Turbo Ring', b: 'boost', r: 22, str: 1.55, col: '#ffd23f' }, { id: 'hyperring', name: 'Hyper Ring', b: 'boost', r: 24, str: 1.75, col: '#ff7ac8' },
  // shield nodes
  { id: 'shieldnode', name: 'Shield Node', b: 'shieldnode', r: 16, str: 25, col: '#5fd0ff' }, { id: 'barrier', name: 'Barrier Totem', b: 'shieldnode', r: 18, str: 40, col: '#9fe8ff' },
  // mines
  { id: 'landmine', name: 'Landmine', b: 'mine', r: 12, str: 14, col: '#ff5a6a', blast: 90 }, { id: 'bouncemine', name: 'Bounce Mine', b: 'mine', r: 12, str: 0, col: '#ffd23f', blast: 110 },
  { id: 'boomer', name: 'Big Boomer', b: 'mine', r: 15, str: 20, col: '#ff9f43', blast: 130 },
  // bullet gates
  { id: 'splitter', name: 'Splitter Gate', b: 'gate', r: 22, str: 0, col: '#b388ff', mod: 'split' }, { id: 'amp', name: 'Amp Gate', b: 'gate', r: 22, str: 0, col: '#ff5a6a', mod: 'amp' },
  { id: 'turbogate', name: 'Turbo Gate', b: 'gate', r: 22, str: 0, col: '#ffd23f', mod: 'fast' }, { id: 'ricogate', name: 'Ricochet Gate', b: 'gate', r: 22, str: 0, col: '#5fd0ff', mod: 'bounce' },
  // teleport pads
  { id: 'warp', name: 'Warp Pad', b: 'warp', r: 20, str: 0, col: '#b388ff' }, { id: 'glitch', name: 'Glitch Pad', b: 'warp', r: 18, str: 0, col: '#4cf29a', glitch: 1 },
  // saws
  { id: 'saw', name: 'Sawblade', b: 'saw', r: 12, str: 8, col: '#dfe5ec', n: 1 }, { id: 'twinsaw', name: 'Twin Saws', b: 'saw', r: 10, str: 6, col: '#ff9f43', n: 2 },
  // turrets (neutral bullets hit everyone)
  { id: 'turret', name: 'Turret', b: 'turret', r: 16, str: 6, col: '#ff5a6a', n: 1 }, { id: 'sprinkler', name: 'Sprinkler Turret', b: 'turret', r: 16, str: 4, col: '#ffd23f', n: 3 },
  // collectible
  { id: 'luckystar', name: 'Lucky Star', b: 'star', r: 14, str: 2, col: '#ffd23f' }
];
const ITEM_ZONE = { wind: 230, conveyor: 0 };

/** place random mirrored item pairs; returns instances */
function placeItems(m, nPairs) {
  const out = [], rng = m.rng, ar = m.arena, avail = ITEMS.slice();
  const free = (x, y, rad) => {
    if (x < 90 || y < 90 || x > WW - 90 || y > WH - 90) return false;
    if (ar.circleHits(x, y, rad + 22)) return false;
    for (const s of ar.spawns) if (hyp(s.x - x, s.y - y) < 130) return false;
    for (const p of ar.pick) if (hyp(p.x - x, p.y - y) < 60) return false;
    for (const p of ar.pads) if (hyp(p.x - x, p.y - y) < 70) return false;
    for (const t of ar.teles) if (hyp(t.x - x, t.y - y) < 70) return false;
    const nearRect = (q, g) => x > q.x - g && x < q.x + q.w + g && y > q.y - g && y < q.y + q.h + g;
    for (const q of ar.strips) if (nearRect(q, rad + 14)) return false;
    for (const q of ar.hazards) if (nearRect(q, rad + 14)) return false;
    for (const d of ar.ducks) if (hyp(d.x - x, d.y - y) < rad + 40) return false;
    if (ar.button && hyp(ar.button.x - x, ar.button.y - y) < rad + 50) return false;
    for (const o of out) if (hyp(o.x - x, o.y - y) < 110) return false;
    return true;
  };
  for (let p = 0; p < nPairs && avail.length; p++) {
    const def = avail.splice(Math.floor(rng() * avail.length), 1)[0], rad = def.b === 'conveyor' ? 70 : def.b === 'slow' || def.b === 'ice' || def.b === 'heal' ? def.r : def.r + 10;
    for (let k = 0; k < 80; k++) {
      const x = 120 + rng() * (WW - 240), y = 110 + rng() * (WH - 220);
      if (!free(x, y, rad) || !free(WW - x, WH - y, rad) || hyp(WW - x - x, WH - y - y) < 140) continue;
      const dir = Math.floor(rng() * 4) * Math.PI / 2;
      out.push(mkItem(def, x, y, dir), mkItem(def, WW - x, WH - y, dir + Math.PI)); break;
    }
  }
  return out;
}
function mkItem(def, x, y, dir) { return { def, x, y, dir, t: rnd(10), pulse: 0, cd: {}, armed: true, respawn: 0, fireT: 1.5 + rnd(1), flipT: 3 }; }
function itemDir(it) { return it.dir + (it.def.flip && Math.floor(it.t / 3) % 2 ? Math.PI : 0); }

const COMBO_TIERS = [[3, 'NICE', '#5fd0ff'], [5, 'GREAT', '#4cf29a'], [8, 'AWESOME', '#ffd23f'], [12, 'INSANE', '#ff9f43'], [20, 'LEGENDARY', '#ff7ac8']];
const COMBO_WINDOW = 2.2;

/* =====================================================================
   7. MATCH SCENE: rules, modes, director, pickups, bullets, rendering and HUD
   ===================================================================== */
const ZERO_IN = { mx: 0, my: 0, ang: 0, aimActive: false, auto: false, fire: false, dash: false, emote: 0 };
let BULLET_ID = 1;
const EMOTE_TXT = ['', 'HI!', 'HA HA!', '~wiggle~', 'NYAH!'];


class MatchScene {
  constructor() { this.paused = false; this.fighters = []; this.pickups = []; this.targets = []; this.mods = {}; this.arena = null; this.bg = null; this.shakeV = { x: 0, y: 0, m: 0, t: 0 }; }

  /* ---------------- setup ---------------- */
  enter(cfg) {
    const G = Game; this.g = G; this.bus = G.bus; W3.match = null; this.fx = W3.fx; this.texts = cfg.attract ? new FloatTexts(8) : G.texts; G.texts.l.forEach(t => { t.a = false; }); this.cfg = cfg;
    this.fx.clear(); BulletPool.clear();
    this.kind = cfg.kind || 'rounds'; this.mode = cfg.mode || 'quick'; this.mods = {}; (cfg.mods || []).forEach(id => this.mods[id] = true);
    this.arena = new Arena(arenaById(cfg.arena), cfg.skin || Save.data.equip.skin, { hazards: cfg.hazards });
    this.rng = cfg.seed !== undefined ? mulberry32(cfg.seed) : Math.random;
    this.time = 0; this.roundT = 0; this.round = 0; this.phase = 'intro'; this.phaseT = CFG.introTime; this.scores = [0, 0, 0, 0]; this.limit = cfg.limit || 5;
    this.fighters = []; this.pickups = []; this.targets = []; this.paused = false; this.rubber = 0; this.banner_ = null; this.callouts = []; this.feed = []; this.sub = null;
    this.pow = null; this.cam = { z: 1, fx: WW / 2, fy: WH / 2 }; this.shakeV = { x: 0, y: 0, m: 0, t: 0 }; this.replayBuf = []; this.tickN = 0; this.endT = 0; this.finished = false;
    this.pickT = 4; this.sinceHit = 0; this.idleSaid = 0; this.zone = null; this.stuff = { stars: 0, callouts: 0 }; this.mascot = { sign: 'GO!', t: 2, dance: 0 }; this.visibleSound = true;
    this.pendEnd = false; this.otShown = false; this.leaving = false; this.winTeam = undefined; this.trn = null; this.zone = null;
    this.hint = cfg.kind === 'training' || (!Save.data.tutorialDone && cfg.mode === 'quick');
    this.hintT = this.hint ? 7 : 0; this.victim = null; this.lastKillInfo = null; this.noShootRound = 0; this.pacifistGot = false; this.pendCredits = null;
    this.pickups_on = cfg.pickups !== false; this.waveN = 0; this.waveBreak = 2; this.survKills = 0; this.score = 0; this.timeLeft = cfg.kind === 'target' ? CFG.targetTime : 0; this.shotsT = 0; this.hitsT = 0;
    this.decals = []; this.ghosts = []; this.bonus = []; this.bonusT = 9; this.anims = W3.anims; W3.anims.seen = this.attract ? null : seenHook; this.items = []; this.spEnts = []; this.dmgFlash = 0; this.killFlash = 0; this.cursorHidden = false;
    this.attract = !!cfg.attract; if (!this.attract) { Input.touchMode = true; Input.mouse.moved = false; }
    cfg.players.forEach((p, i) => this.makeFighter(p, i));
    this.humans = this.fighters.filter(f => f.human); this.p1 = this.humans[0] || null;
    this.setupPause();
    if (this.kind === 'koth') { this.zone = { x: WW / 2, y: WH / 2, r: 95, active: true, idx: 0, timer: 22, warn: 0, pts: this.arena.pick.slice() }; const z = this.zone.pts[0]; this.zone.x = z.x; this.zone.y = z.y; }
    if (this.kind === 'target') for (let i = 0; i < 5; i++) this.spawnTarget();
    if (this.kind === 'training') this.trn = { step: 0, dist: 0, aimAcc: 0, lastAim: null, hits: 0, dashes: 0, got: false, doneT: 0 };
    this.bus.emit('matchStart', { m: this });
    this.startRound(true);
    if (!this.attract) { Sound.play(cfg.track || (cfg.boss ? 'boss' : this.arena.def.track)); Sound.sfx('ready'); }
  }
  addDecal(x, y, type, col) {
    const d = { x, y, type, col, t: 0, max: 14, a: 0.5, r: 3 + rnd(2), dots: [] };
    if (type === 'splat') { d.a = 0.3; d.dots.push([0, 0, 15]); for (let i = 0; i < 9; i++) d.dots.push([rnd(-28, 28), rnd(-28, 28), rnd(3, 9)]); }
    this.decals.push(d); if (this.decals.length > 80) this.decals.shift();
  }
  exit() { this.anims.seen = null; Input.touchMode = false; BulletPool.clear(); this.fx.clear(); ChaseIn.release(); }
  makeFighter(p, idx) {
    p.diff = diffNorm(p.diff || 'normal'); const d = DIFFS[p.diff], mods = this.mods, cfg = this.cfg;
    const hat = p.hat !== undefined ? p.hat : (p.human ? 'none' : (Math.random() < 0.45 ? pick(HATS).id : 'none'));
    const f = new Fighter({
      fd: fighterById(p.fid), variant: p.variant || 0, team: p.team | 0, slot: idx, human: !!p.human, dev: p.dev, name: p.name, hat, trail: p.trail || 'none', accent: p.accent,
      scale: (mods.tiny ? 0.65 : 1) * (p.scale || 1), hpMul: (p.human ? 1 : d.hp) * (p.hpMul || 1) * (cfg.hpMul || 1), speedMul: (p.human ? 1 : d.speed) * (p.speedMul || 1),
      rateMul: (p.human ? 1 : d.rate) * (p.rateMul || 1), spreadAdd: p.human ? 0 : d.spread, drone: p.drone, boss: p.boss, dummy: p.dummy
    });
    f.spawnIdx = p.spawnIdx !== undefined ? p.spawnIdx : idx; f.diffKey = p.diff; f.pendDash = false; f.pendEmote = 0; f.inp = ZERO_IN;
    if (!p.human && !p.dummy) { f.brain = new Brain(f, p.diff || 'normal', p.persona || 'trickster'); }
    if (p.bossBase) f.bossBase = true;
    this.fighters.push(f); return f;
  }
  spawnPoint(f) {
    const s = this.arena.spawns; if (this.attract) { const A = this.arena, i = A.freeTile(A.tileOf(f.spawnIdx % 2 ? 800 : 480, 430)); if (i >= 0) return { x: (i % GW) * CELL + CELL / 2, y: ((i / GW) | 0) * CELL + CELL / 2 }; } if (this.cfg.teams2v2) return s[f.team === 0 ? (f.spawnIdx % 2 ? 2 : 0) : (f.spawnIdx % 2 ? 3 : 1)];
    return s[f.spawnIdx % 4];
  }
  /* ---------------- rounds ---------------- */
  startRound(first) {
    this.round++; this.spEnts = []; this.decals = []; this.ghosts = []; this.bonus = []; if (this.anims) this.anims.clear();
    if (first || this.kind === 'rounds') { const nP = this.cfg.items === false || this.kind === 'training' || this.kind === 'target' ? 0 : this.attract ? 3 : 4; this.items = nP ? placeItems(this, nP) : []; } BulletPool.clear(); this.pickups = []; this.roundT = 0; this.pickT = this.pickups_on ? 5 : 1e9; this.sinceHit = 0; this.phase = 'intro'; this.phaseT = CFG.introTime; this.pacifistGot = false;
    this.fighters = this.fighters.filter(f => !f.isDrone);
    const boss = this.fighters.find(f => f.isBoss);
    for (const f of this.fighters) {
      const sp = this.spawnPoint(f); f.reset(sp.x, sp.y, Math.atan2(WH / 2 - sp.y, WW / 2 - sp.x)); f.aimLast = f.aim; if (f.brain) { f.brain.aimAng = f.aim; f.brain.desAng = f.aim; f.brain.pend.length = 0; f.brain.path.length = 0; }
      f.celebrate = 0; f.stats.streak = f.dead ? 0 : f.stats.streak; f.untouched = true; f.noShootT = 0; f.dead = false;
      if (this.mods.tiny) { f.r = CFG.R * 0.65; }
      this.fx.burst(f.x, f.y, 10, TEAM_COL[f.team], 160, 0.5, 3, { add: true }); this.fx.ring(f.x, f.y, TEAM_COL[f.team], 12, 0.5); this.anims.event('spawn', f.x, f.y, 30, f.team); f.combo = 0; f.comboTier = 0;
    }
    if (boss) this.bossPhase(boss);
    if (!this.attract) { this.cam.z = 1.12; this.cam.fx = WW / 2; this.cam.fy = WH / 2; Game.tw.to(this.cam, 'z', 1, 0.8, Ease.outQuad); }
    if (!this.attract && (this.kind === 'rounds' || this.kind === 'training')) { this.say_('ROUND ' + this.round, this.limitText(), '#fff'); }
    this.bus.emit('roundStartPre', { m: this });
    if (this.kind !== 'rounds') { this.phase = 'play'; }
  }
  limitText() { return this.cfg.bossLabel || (this.kind === 'rounds' ? 'FIRST TO ' + this.limit : ''); }
  bossPhase(b) {
    const ph = clamp(this.scores[0], 0, 2); b.speedMul = 1.05 * (ph >= 2 ? 1.3 : 1); b.rateMul = 1.1 * (ph >= 2 ? 1.35 : 1); b.shield = ph === 0 ? 60 : 0;
    if (ph >= 1) for (let i = 0; i < 2; i++) { const d = this.makeFighter({ fid: 'zip', team: 1, diff: 'easy', persona: 'trickster', scale: 0.7, hpMul: 0.3, rateMul: 0.6, drone: true, hat: 'none', spawnIdx: 2 + i, accent: '#ffd23f' }, 10 + i); const sp = this.arena.spawns[2 + i]; d.reset(sp.x, sp.y, Math.PI / 2); d.invuln = 1.5; d.r = CFG.R * 0.7; this.fx.burst(sp.x, sp.y, 12, '#ffd23f', 180, 0.5, 3, { add: true }); }
    this.say_('PHASE ' + (ph + 1), ph === 0 ? 'SHIELD UP!' : ph === 1 ? 'DRONES INCOMING!' : 'OVERCLOCKED!', '#ffd23f'); this.bus.emit('bossPhase', { ph });
  }
  say_(text, sub, col) { this.banner_ = { text, sub: sub || '', col: col || '#fff', t: 0, dur: 1.3 }; }
  banner(text, sub, col) { this.say_(text, sub, col); }
  callout(text, col = '#ffd23f') {
    this.callouts.push({ text, col, t: 0 }); this.stuff.stars += 1; this.stuff.callouts++; Sound.sfx('ding'); this.bus.emit('callout', { text });
    if (this.p1) this.texts.add(this.p1.x, this.p1.y - 40, '+1 STAR', '#ffd23f', 18);
  }
  shake(mag, dur) { const sh = Save.data.settings.shake, k = (Save.data.settings.silly ? 0.2 : 1) * (sh === undefined ? 1 : sh); if (mag * k > this.shakeV.m) { this.shakeV.m = mag * k; this.shakeV.t = dur; this.shakeV.d = dur; } }

  /* ---------------- pause ---------------- */
  setupPause() {
    const self = this, items = [
      { type: 'btn', label: 'Resume', action: () => self.pause(false), col: '#36d07f' },
      { type: 'choice', label: 'Camera', options: ['Action', 'Wide', 'Close', 'Chase'], get: () => CAMS.indexOf(CAM), set: v => { while (CAMS.indexOf(CAM) !== v) { const b = CAM; cycleZoom(); if (CAM === b) break; if (v === 3 && self.humans.length > 1) break; } } },
      { type: 'btn', label: 'Restart', action: () => { self.pause(false); Game.go('match', self.cfg); } },
      { type: 'slider', label: 'Music', min: 0, max: 1, step: 0.05, get: () => Save.data.settings.music, set: v => { Save.data.settings.music = v; Sound.applyVol(); Save.save(); } },
      { type: 'slider', label: 'SFX', min: 0, max: 1, step: 0.05, get: () => Save.data.settings.sfx, set: v => { Save.data.settings.sfx = v; Sound.applyVol(); Save.save(); } },
      { type: 'toggle', label: 'Reduce Silliness', get: () => Save.data.settings.silly, set: v => { Save.data.settings.silly = v; Save.save(); } },
      { type: 'btn', label: () => this.kind === 'training' ? 'Skip tutorial' : 'Quit to Menu', action: () => { if (self.kind === 'training') { Save.data.tutorialDone = true; Save.save(); } Game.go('title'); } }
    ];
    this.pauseMenu = new Menu(items, { title: 'PAUSED', onBack: () => this.pause(false), top: () => 190, w: 420, h: 48 });
  }
  pause(on, msg) { if (this.finished) return; this.paused = on; this.pauseMsg = msg || ''; if (on) { this.pauseMenu.enter(); Input.clearAll(); Sound.duck(0.4, 0.2); } }

  /* ---------------- per-frame input & tick ---------------- */
  frame(dt) {
    if (this.attract) { if (this.shakeV.t > 0) this.shakeV.t -= dt; else this.shakeV.x = this.shakeV.y = 0; return; }
    Input.touchMode = !this.paused;
    if (this.paused) { this.pauseMenu.frame(dt); return; }
    if (Input.padDropped >= 0 && this.humans.some(h => h.dev && h.dev.t === 'pad' && h.dev.i === Input.padDropped)) this.pause(true, 'Someone dropped their controller!');
    for (const pi of Input.connectedPads()) if (Input.padEdge(pi, 8) || Input.padEdge(pi, 11)) cycleZoom();
    for (const ev of Input.ptr) if (ev.type === 'down' && !ev.touch) { const r = this.pauseBtn(); if (ev.x > r.x && ev.x < r.x + r.w && ev.y > r.y && ev.y < r.y + r.h) { this.pause(true); return; } }
    if (Input.nav.start && !this.finished) { this.pause(true); return; }
    ChaseIn.grabbed = 0; for (const f of this.humans) { let i = Input.read(f.dev); if (ChaseIn.want() && f === this.p1) { if (Input.mouse.down) ChaseIn.grab(); i = ChaseIn.apply(i, f, dt); } f.inp = i; if (i.dash) f.pendDash = true; if (i.special) f.pendSp = true; if (i.emote) f.pendEmote = i.emote; }
    if (this.hintT > 0) this.hintT -= dt;
    if (this.banner_) { this.banner_.t += dt; if (this.banner_.t > this.banner_.dur) this.banner_ = null; }
    for (let i = this.callouts.length - 1; i >= 0; i--) { this.callouts[i].t += dt; if (this.callouts[i].t > 1.4) this.callouts.splice(i, 1); }
    for (let i = this.feed.length - 1; i >= 0; i--) { this.feed[i].t += dt; if (this.feed[i].t > 3.2) this.feed.splice(i, 1); }
    if (this.mascot.t > 0) this.mascot.t -= dt; if (this.mascot.dance > 0) this.mascot.dance -= dt;
    if (this.dmgFlash > 0) this.dmgFlash = Math.max(0, this.dmgFlash - dt * 2.2); if (this.killFlash > 0) this.killFlash = Math.max(0, this.killFlash - dt * 2.4);
    if (this.shakeV.t > 0) { this.shakeV.t -= dt; const k = this.shakeV.m * (this.shakeV.t / this.shakeV.d); this.shakeV.x = rnd(-k, k); this.shakeV.y = rnd(-k, k); } else { this.shakeV.x = this.shakeV.y = 0; this.shakeV.m = 0; }
    if (this.pow) { this.pow.t += dt; if (this.pow.t > 1.6) this.pow = null; }
    if (this.sub) { this.sub.t += dt; if (this.sub.t > this.sub.len + 2.2) this.sub = null; else { const n = Math.floor(this.sub.t * 38); if (n > this.sub.n) { this.sub.n = n; if (n % 2 === 0 && n < this.sub.text.length) Sound.voice(this.sub.pitch); } } }
    if (this.pendEnd) { this.endT -= dt; if (this.endT <= 0) { this.pendEnd = false; this.finishMatch(); } }
  }
  tick(dt) {
    if (this.paused || this.finished) return;
    this.time += dt; this.tickN++; this.arena.update(dt, this); this.sinceHit += dt;
    if (this.phase === 'intro') { this.phaseT -= dt; if (this.phaseT <= 0) { this.phase = 'play'; this.say_('FIGHT!', '', '#ffd23f'); Sound.sfx('start'); this.anims.event('round', WW / 2, WH / 2, 90); this.bus.emit('roundStart', { m: this, round: this.round }); } }
    else if (this.phase === 'beat') { this.phaseT -= dt; if (this.phaseT <= 0 && !this.pendEnd) this.startRound(); }
    if (this.phase === 'play') this.roundT += dt;
    const live = this.phase === 'play' || this.kind !== 'rounds';
    for (const f of this.fighters) this.updateFighter(f, dt, live);
    this.separate();
    this.updateBullets(dt);
    this.updatePickups(dt);
    this.updateBonus(dt);
    this.updateItems(dt);
    this.updateSpecials(dt);
    this.anims.update(dt);
    this.updateMode(dt);
    this.director(dt);
    for (const d of this.decals) d.t += dt; if (this.decals.length && this.decals[0].t > 14) this.decals = this.decals.filter(d => d.t < d.max);
    for (const g of this.ghosts) g.t -= dt; if (this.ghosts.length && this.ghosts[0].t <= 0) this.ghosts = this.ghosts.filter(g => g.t > 0);
    // overtime so rounds always end
    if (this.kind === 'rounds' && this.phase === 'play' && this.roundT > CFG.overtimeAt) {
      if (Math.floor(this.roundT * 2) !== Math.floor((this.roundT - dt) * 2)) { for (const f of this.fighters) if (!f.dead && !f.isDrone) this.damage(f, CFG.overtimeDps / 2, null, 'overtime'); }
      if (!this.otShown) { this.otShown = true; this.say_('OVERTIME!', 'EVERYONE IS FADING', '#ff9f43'); } } else if (this.phase === 'intro') this.otShown = false;
    // replay recording (30 Hz)
    if (this.tickN % 2 === 0) { this.replayBuf.push({ f: this.fighters.map(f => [f.x, f.y, f.aim, f.team, f.dead ? 1 : 0, f.r, f, f.recoil, f.hitFlash, f.dashT, f.hp / f.maxHp, f.walk, f.vx, f.vy]), b: BulletPool.list.filter(b => b.a).map(b => [b.x, b.y, b.vx, b.vy, b.r, b.team, b.kind, b.owner, b.id, b.col]) }); if (this.replayBuf.length > 110) this.replayBuf.shift(); }
    // pacifist achievement: 10s of a round without shooting
    if (this.p1 && this.phase === 'play' && !this.pacifistGot && this.p1.noShootT > 10 && !this.p1.dead) { this.pacifistGot = true; this.bus.emit('pacifist'); }
  }
  updateFighter(f, dt, live) {
    const ZEROI = { mx: 0, my: 0, dash: false };
    if (f.hpG === undefined || f.hpG < f.hp) f.hpG = f.hp; else f.hpG = Math.max(f.hp, f.hpG - 45 * dt);
    if (f.dead) {
      if (f.deathT > 0) { f.deathT -= dt; f.px = f.x; f.py = f.y; f.t += dt; f.antS.step(0, dt); }
      if (this.kind === 'koth' && f.respawnT > 0) { f.respawnT -= dt; if (f.respawnT <= 0) this.respawn(f); }
      return;
    }
    let inp = ZEROI, fire = false;
    if (f.human) {
      const i = f.inp || ZERO_IN; let mx = i.mx, my = i.my; if (this.mods.mirror) { mx = -mx; my = -my; }
      let ang = f.aim;
      if (i.aimActive) { if (i.mouse) { const ms = W3.pick(Input.mouse.x, Input.mouse.y); if (hyp(ms.x - f.x, ms.y - f.y) > 6) ang = Math.atan2(ms.y - f.y, ms.x - f.x); } else ang = i.ang; }
      else if (i.auto) { const e = this.nearestEnemy(f); if (e) ang = Math.atan2(e.y - f.y, e.x - f.x); }
      f.aim = fin(ang, f.aim);
      const fi = i.fire; if (!Save.data.settings.holdFire) { if (fi && !f.prevFire) f.fireToggle = !f.fireToggle; fire = f.fireToggle; } else fire = fi; f.prevFire = fi;
      inp = { mx: live ? mx : (this.phase === 'intro' ? mx : 0), my: live ? my : (this.phase === 'intro' ? my : 0), dash: f.pendDash && (live || this.phase === 'intro') };
      if (this.phase === 'beat') { inp.mx = inp.my = 0; fire = false; }
      f.pendDash = false; if (f.pendSp) { f.pendSp = false; if (live) this.useSpecial(f); }
      if (f.pendEmote) { this.emote(f, f.pendEmote); f.pendEmote = 0; }
      if (this.kind === 'training' || true) { /* idle tracking for narrator */ }
    } else if (f.brain && live) {
      const o = f.brain.update(dt, this); f.aim = o.aim; inp = { mx: o.mx, my: o.my, dash: o.dash }; fire = o.fire; if (o.special) this.useSpecial(f);
    } else if (f.brain) { const o = f.brain.update(dt, this); f.aim = o.aim; }
    if (f.targetDummy) { f.vx *= 0.9; f.vy *= 0.9; }
    if (fire && live && f.fireCd <= 0 && f.dashT <= 0 && f.launchT <= 0 && f.stun <= 0 && (this.phase === 'play' || this.kind !== 'rounds')) this.fireWeapon(f);
    f.update(dt, inp, this);
    // trail cosmetic
    if (f.trail !== 'none' && hyp(f.vx, f.vy) > 80) { f.trailT -= dt; if (f.trailT <= 0) { f.trailT = 0.03; const col = f.trail === 'rainbow' ? hslc(this.time * 400, 100, 60) : f.trail === 'sparks' ? '#ffd23f' : '#9fe8ff'; this.fx.emit(f.x, f.y, rnd(-15, 15), rnd(-15, 15), 0.5, f.trail === 'bubbles' ? 5 : 4, col, { add: f.trail !== 'bubbles', shape: f.trail === 'sparks' ? 4 : 0 }); } }
    if (f.stats.streak >= 3 && Math.random() < 0.06) this.fx.emit(f.x + rnd(-14, 14), f.y + rnd(-14, 14), 0, -30, 0.6, 4, '#fff3a0', { shape: 4, add: true });
    if (f.celebrate > 0 && Math.random() < 0.2) this.fx.confetti(f.x, f.y - 10, 2, 140);
    if (f.celebrate > 0 && Math.random() < dt * 2.5) this.anims.event('celebrate', f.x + rnd(-20, 20), f.y - 10, 18, f.team);
    if (f.human && f.emoteT <= 0 && f.noShootT > 12 && this.phase === 'play' && this.time - this.idleSaid > 14) { this.idleSaid = this.time; this.bus.emit('idle'); }
  }
  nearestEnemy(f) { let b = null, bd = 1e9; for (const e of this.fighters) { if (e.dead || e.team === f.team) continue; const d = hyp(e.x - f.x, e.y - f.y); if (d < bd) { bd = d; b = e; } } return b; }
  emote(f, n) { f.emote = n; f.emoteT = 1.0; this.texts.add(f.x, f.y - f.r - 26, EMOTE_TXT[n] || '!', '#fff', 22); Sound.sfx('emote'); this.anims.event('emote', f.x, f.y - f.r - 10, 16, f.team); if (n === 4) f.sqS.v += 60; if (n === 1) f.antS.kick(300); this.bus.emit('emote', { f, n }); }
  separate() {
    const L2 = this.fighters;
    for (let i = 0; i < L2.length; i++) for (let j = i + 1; j < L2.length; j++) {
      const a = L2[i], b = L2[j]; if (a.dead || b.dead) continue; let dx = b.x - a.x, dy = b.y - a.y; const d = hyp(dx, dy), min = a.r + b.r;
      if (d < min && d > 0.001) { const p = (min - d) / 2; dx /= d; dy /= d; this.arena.moveCircle(a, -dx * p, -dy * p); this.arena.moveCircle(b, dx * p, dy * p); }
      else if (d <= 0.001) { b.x += 1; }
    }
  }

  /* ---------------- shooting ---------------- */
  fireWeapon(f) {
    const fd = f.fd, md = this.mods; let pellets = fd.pellets, fan = fd.fan; if (f.spreadT > 0) { pellets = pellets > 1 ? pellets + 2 : 3; fan = Math.max(fan, 0.2); }
    const dmg = fd.dmg * (f.spreadT > 0 && fd.pellets === 1 ? 0.8 : 1) * (md.bigbullets ? 1.25 : 1);
    const speed = fd.bSpeed * (md.bigbullets ? 0.8 : 1) * (md.double ? 1.15 : 1), bounce = fd.bounce + (md.ricochet ? 1 : 0);
    const wk = fd.wk || 'blaster';
    if (wk === 'gatling') f.spin = Math.min(1, (f.spin || 0) + 0.2);
    f.fireCd = fd.fireInt / f.rateMul * (f.rapidT > 0 ? CFG.rapidMul : 1) * (f.odT > 0 ? 0.6 : 1) * (wk === 'gatling' ? 1.9 - f.spin * 0.9 : 1);
    if (wk === 'burst' && !f._burst) { f.burstQ = 2; f.burstT = 0.07; }
    const blaze = fd.perk === 'blaze' && (f.combo || 0) >= 3;
    for (let i = 0; i < pellets; i++) {
      const b = BulletPool.get(); if (!b) break;
      const a = f.aim + (i - (pellets - 1) / 2) * fan + (Math.random() - 0.5) * 2 * (fd.spread + f.spreadAdd) * (md.double ? 1.2 : 1);
      b.a = true; b.cc = 0; b.bounced = false; b.gated = false; b.gates = null; b.kind = ['wave', 'homing', 'boomerang', 'splitter', 'heavy', 'flak'].includes(wk) ? wk : ''; b.age = 0; b.split = false; b.ret = false; b.salvo = false; b.id = BULLET_ID++; b.x = b.px = f.x + Math.cos(f.aim) * f.r * 0.7; b.y = b.py = f.y + Math.sin(f.aim) * f.r * 0.7; b.vx = Math.cos(a) * speed; b.vy = Math.sin(a) * speed;
      b.r = (md.bigbullets ? 8.5 : wk === 'heavy' ? 9 : wk === 'needle' ? 3.5 : CFG.bulletR) * (blaze ? 1.4 : 1); b.dmg = dmg * (blaze ? 1.15 : 1); b.owner = f; b.team = f.team; b.life = fd.life; b.bounce = bounce; b.mir = false; b.col = TEAM_COL[f.team]; b.id = BULLET_ID; b.life0 = b.life; b.bvx = b.vx; b.bvy = b.vy;
      if (fd.twin || wk === 'twin') { const px = -Math.sin(a) * 7, py = Math.cos(a) * 7; b.x += px; b.y += py; b.px = b.x; b.py = b.y; const nb = this.spawnBullet(f, a, { x: b.x - px * 2, y: b.y - py * 2, speed, dmg: b.dmg, life: b.life }); }
    }
    if (Q.level > 0) this.fx.emit(f.x - Math.sin(f.aim) * f.r * 0.5, f.y + Math.cos(f.aim) * f.r * 0.5, -Math.sin(f.aim) * rnd(60, 120) + rnd(-20, 20), Math.cos(f.aim) * rnd(60, 120) - 80, 0.7, 2.6, '#ffd23f', { shape: 1, g: 500, drag: 1, vr: rnd(-20, 20) });
    f.recoil = 1; f.sqAng = f.aim + Math.PI; f.sqS.x = 0.22; f.sqS.v = -30; f.stats.shots++; f.noShootT = 0;
    const mx = f.x + Math.cos(f.aim) * (f.r + 10), my = f.y + Math.sin(f.aim) * (f.r + 10);
    this.fx.dir(mx, my, f.aim, 0.5, 5, '#fff', 260, 0.14, 2.6, { add: true, shape: 3 }); this.fx.emit(mx, my, 0, 0, 0.08, f.r * 0.5, '#fff', { add: true });
    Sound.pew(fd.pew, f.human);
    if (f.human) { Input.rumble(f.dev && f.dev.t === 'pad' ? f.dev.i : 'any', 0.1, 0.3, 40); }
    this.bus.emit('shotFired', { f });
  }
  updateBullets(dt) {
    const ar = this.arena;
    for (const b of BulletPool.list) {
      if (!b.a) continue;
      b.px = b.x; b.py = b.y; if (b.kind) { this.bulletBrain(b, dt); if (!b.a) continue; } b.life -= dt; if (b.life <= 0) { b.a = false; this.fx.burst(b.x, b.y, 3, b.col, 60, 0.2, 2); this.bulletEnd(b, b.x, b.y); continue; }
      let x0 = b.x, y0 = b.y, dx = b.vx * dt, dy = b.vy * dt;
      for (let it = 0; it < 3 && b.a; it++) {
        const x1 = x0 + dx, y1 = y0 + dy, h = ar.raycast(x0, y0, x1, y1, b.r * 0.6);
        let fh = null, ft = 2;
        for (const f of this.fighters) { if (f.dead || f.deathT > 0 || f.team === b.team) continue; const t = segCircle(x0, y0, x1, y1, f.x, f.y, f.r + b.r * 0.6); if (t >= 0 && t < ft) { ft = t; fh = f; } }
        let tg = null, tt = 2; for (const t of this.targets) { const q = segCircle(x0, y0, x1, y1, t.x, t.y, t.r + b.r * 0.5); if (q >= 0 && q < tt) { tt = q; tg = t; } }
        if (tg && (!h || tt <= h.t) && (!fh || tt <= ft)) { this.hitTarget(tg, b); b.a = false; x0 = x0 + dx * tt; y0 = y0 + dy * tt; break; }
        if (fh && (!h || ft <= h.t)) { x0 += dx * ft; y0 += dy * ft; this.fx.burst(x0, y0, 7, '#fff', 200, 0.25, 2.5, { add: true }); this.fx.emit(x0, y0, 0, 0, 0.12, 10, b.col, { add: true }); fh.vx += b.vx * 0.025; fh.vy += b.vy * 0.025; if (b.owner) { b.owner.stats.hits++; } this.damage(fh, b.dmg, b.owner, 'bullet', b); b.a = false; this.bulletEnd(b, x0, y0, fh); break; }
        if (h) {
          const px = x0 + dx * h.t, py = y0 + dy * h.t, s = h.s; let survive = false;
          if (s.t === 'mirror' && !b.mir) { survive = true; b.mir = true; s.glint = 1; Sound.sfx('wall', 1.4); this.fx.burst(px, py, 6, '#bff', 160, 0.25, 2.5, { add: true }); }
          else if (s.t === 'wall' && b.bounce > 0) { survive = true; b.bounce--; Sound.sfx('wall'); this.fx.burst(px, py, 5, '#fff', 140, 0.2, 2.2, { add: true }); }
          else if (s.t === 'wall' || s.t === 'mirror') { Sound.sfx('wall'); if (s.t === 'wall') this.addDecal(px, py, 'scorch'); if (Math.random() < 0.5) this.anims.event('wall', px, py, 12, b.team); this.fx.dir(px, py, Math.atan2(h.ny, h.nx), 1.0, 7, '#ffe9a8', 220, 0.3, 2.4, { add: true, shape: 3, g: 200 }); this.fx.ring(px, py, '#fff', 3, 0.15); if (b.owner && b.owner.human) b.owner.stats.wallHits++; }
          else if (s.t === 'jelly') this.hitJelly(s, b);
          else if (s.t === 'crate') this.hitCrate(s, b);
          if (!survive) { b.a = false; x0 = px; y0 = py; this.bulletEnd(b, px, py); break; }
          // reflect and continue the remaining travel
          b.bounced = true; this.anims.event('bounce', px, py, 12, b.team);
          const dot = b.vx * h.nx + b.vy * h.ny; b.vx -= 2 * dot * h.nx; b.vy -= 2 * dot * h.ny; const rem = 1 - h.t;
          x0 = px + h.nx * 0.8; y0 = py + h.ny * 0.8; dx = b.vx * dt * rem; dy = b.vy * dt * rem; continue;
        }
        x0 = x1; y0 = y1; break;
      }
      b.x = x0; b.y = y0;
      if (!b.cc) for (const f of this.humans) if (f.dashT > 0 && !f.dead && f.team !== b.team && hyp(b.x - f.x, b.y - f.y) < f.r + 20 && this.time - (f.ccT || -9) > 2.5) { f.ccT = this.time; b.cc = 1; this.callout('CLOSE CALL!', '#5fd0ff'); }
      for (const d of ar.ducks) if (d.sq <= 0 && hyp(b.x - d.x, b.y - d.y) < d.r + 14) { d.sq = 1; Sound.sfx('duck'); this.fx.burst(d.x, d.y, 3, '#ffe14a', 80, 0.3, 2.5); this.mascot.sign = 'SQUEAK'; this.mascot.t = 1.5; }
    }
  }
  hitJelly(j, b) {
    j.hp--; j.wob = 1; Sound.sfx('pop', 0.8); this.fx.burst(b.x, b.y, 6, '#ff7ac8', 120, 0.3, 3);
    if (j.hp <= 0) { j.alive = false; this.arena.rebuild(); this.fx.confetti(j.x + j.w / 2, j.y + j.h / 2, 26, 300); Sound.sfx('pop'); if (b.owner && b.owner.human) { Save.data.stats.pops++; } this.bus.emit('jellyPop', { owner: b.owner }); this.mascot.sign = 'POP!'; this.mascot.t = 1.5; }
  }
  hitCrate(c, b) {
    c.hp--; c.wob = 1; Sound.sfx('wall', 0.8); this.fx.burst(b.x, b.y, 5, '#ffd9a0', 120, 0.3, 3);
    if (c.hp <= 0) { c.alive = false; c.respawn = 22; this.arena.rebuild(); this.fx.burst(c.x + c.w / 2, c.y + c.h / 2, 30, '#fff7d6', 260, 0.7, 4, { g: 300 }); Sound.sfx('pop'); this.addPickup('health', c.x + c.w / 2, c.y + c.h / 2, true); this.bus.emit('crateBreak', {}); }
  }
  damage(v, dmg, src, kind, b) {
    if (v.dead || v.deathT > 0) return false;
    if (v.invuln > 0 && kind !== 'overtime') { this.fx.ring(v.x, v.y, '#5fd0ff', v.r, 0.2); return false; }
    let d = dmg;
    if (src && src !== v && src.team !== v.team && kind !== 'overtime') d *= this.comboHit(src, v, b);
    else if (kind !== 'overtime') { v.combo = 0; v.comboTier = 0; }
    if (v.shield > 0) { const ab = Math.min(v.shield, d); v.shield -= ab; d -= ab; this.fx.ring(v.x, v.y, '#5fd0ff', v.r + 4, 0.25); if (d <= 0) { Sound.sfx('wall', 0.7); v.hitFlash = 0.06; return true; } }
    v.hp -= d; v.hitFlash = 0.12; v.lastHitBy = src; v.lastHitT = this.time; v.untouched = false; v.stats.taken += dmg; this.sinceHit = 0;
    if (b) { v.sqAng = Math.atan2(b.vy, b.vx); v.sqS.x = -0.3; v.sqS.v = 40; }
    if (src && src !== v) src.stats.dmg += dmg;
    Sound.sfx('hit'); this.fx.burst(v.x, v.y, 8, TEAM_COL[v.team], 200, 0.35, 3, { add: true }); this.anims.event('hit', v.x, v.y, 14 + Math.min(d, 25) * 0.6, src ? src.team : undefined);
    if (kind !== 'overtime') this.texts.add(v.x + rnd(-8, 8), v.y - v.r - 6, String(Math.round(d)), '#fff', 16, 0.6);
    if (kind === 'bullet') Game.hitstop(0.04);
    if (v === this.p1) this.dmgFlash = 1;
    if (v.human) { Input.rumble(v.dev && v.dev.t === 'pad' ? v.dev.i : 'any', 0.7, 0.4, 120); Input.haptic(30); this.shake(4, 0.15); }
    this.bus.emit('hit', { victim: v, src, dmg: d, kind });
    if (v.hp <= 0) this.kill(v, src, kind);
    return true;
  }
  kill(v, src, kind) {
    v.hp = 0; v.dead = true; v.deathT = 0.45; v.stats.deaths++; const hadStreak = v.stats.streak; v.stats.streak = 0;
    let killer = src && src !== v ? src : (v.lastHitBy && v.lastHitT > this.time - 3 && v.lastHitBy !== v ? v.lastHitBy : null);
    this.fx.burst(v.x, v.y, 26, TEAM_COL[v.team], 320, 0.7, 4, { add: true }); this.fx.burst(v.x, v.y, 10, '#fff', 260, 0.5, 3); this.fx.ring(v.x, v.y, '#fff', v.r, 0.5); this.fx.ring(v.x, v.y, TEAM_COL[v.team], v.r, 0.7);
    this.killFlash = 0.45; this.addDecal(v.x, v.y, 'splat', TEAM_COL[v.team]);
    for (let i = 0; i < 14; i++) { const an = rnd(TAU), spd = rnd(140, 380); this.fx.emit(v.x, v.y, Math.cos(an) * spd, Math.sin(an) * spd - 80, rnd(0.6, 1.1), rnd(4, 8), i % 3 ? TEAM_COL[v.team] : '#ffffff', { shape: 5, g: 520, drag: 1.2, vr: rnd(-14, 14) }); }
    Sound.sfx('kill'); this.shake(9, 0.3); Game.hitstop(0.07);
    this.anims.event('kill', v.x, v.y, 34, v.team); this.anims.event('boom', v.x, v.y, 26);
    if (killer) { killer.mk = this.time - (killer.mkT || -9) < 3 ? (killer.mk || 1) + 1 : 1; killer.mkT = this.time; if (killer.mk >= 2) { const nm = ['', '', 'DOUBLE KILL', 'TRIPLE KILL', 'QUAD KILL'][killer.mk] || 'RAMPAGE!'; this.texts.add(killer.x, killer.y - 58, nm, '#ff7ac8', 24, 1.3); this.anims.event('combo', killer.x, killer.y, 44, killer.team); if (killer.human) this.callout(nm, '#ff7ac8'); } }
    if (killer) { killer.stats.kills++; killer.stats.streak++; killer.stats.best = Math.max(killer.stats.best, killer.stats.streak); killer.celebrate = CFG.beatTime + 0.5; }
    this.victim = v; this.lastKillInfo = { x: v.x, y: v.y, killer, victim: v };
    this.feed.push({ t: 0, text: (killer ? killer.name : 'The arena') + ' ' + (killer ? '>' : 'got') + ' ' + v.name, col: killer ? TEAM_COL[killer.team] : '#fff' }); if (this.feed.length > 3) this.feed.shift();
    if (v.human && v === this.p1) { this.mascot.sign = 'OOF.'; } else if (killer && killer.human) this.mascot.sign = 'NICE.'; else this.mascot.sign = 'RUDE.'; this.mascot.t = 2;
    this.onKill(v, killer);
    this.bus.emit('kill', { killer, victim: v, kind, m: this, hadStreak });
  }
  onKill(v, killer) {
    if (this.kind === 'rounds') {
      if (killer && killer.team !== v.team && !v.isDrone) this.scores[killer.team]++;
      const aliveTeams = new Set(this.fighters.filter(f => !f.dead && !f.isDrone).map(f => f.team));
      const topTeam = this.scores.indexOf(Math.max(...this.scores));
      if (Math.max(...this.scores) >= this.limit) { this.finalKill(v, killer, topTeam); return; }
      if (aliveTeams.size <= 1) {
        this.phase = 'beat'; this.phaseT = CFG.beatTime; BulletPool.clear();
        for (const f of this.fighters) if (!f.dead && !f.isDrone) f.celebrate = CFG.beatTime + 0.2;
        if (killer && killer.human) this.say_('YOU SCORED!', '', TEAM_COL[killer.team]); else if (killer) this.say_(this.humans.length > 1 ? killer.name + ' SCORES!' : 'POINT BOT!', '', TEAM_COL[killer.team]); else this.say_('NO CONTEST', '', '#fff');
      }
    } else if (this.kind === 'koth') { v.respawnT = CFG.kothRespawn; }
    else if (this.kind === 'survival') {
      if (v.human) { if (this.humans.some(h => h !== v && !h.dead)) this.say_(v.name + ' IS DOWN', 'Back with the next wave', '#ff9f43'); else this.finalKill(v, killer, 1); } else { this.survKills++; this.score += 10 + this.waveN * 2; this.texts.add(v.x, v.y - 20, '+' + (10 + this.waveN * 2), '#ffd23f', 20); }
    } else if (this.kind === 'training') { if (v.targetDummy) { v.respawnT = 1.2; } }
  }
  respawn(f) {
    const sp = this.farthestSpawn(f); f.reset(sp.x, sp.y, Math.atan2(WH / 2 - sp.y, WW / 2 - sp.x)); f.invuln = CFG.spawnProtect; f.dead = false; this.fx.ring(sp.x, sp.y, TEAM_COL[f.team], 14, 0.5); this.fx.burst(sp.x, sp.y, 10, TEAM_COL[f.team], 150, 0.5, 3, { add: true }); Sound.sfx('spawn');
  }
  farthestSpawn(f) { let best = this.arena.spawns[0], bd = -1; for (const s of this.arena.spawns) { let d = 1e9; for (const e of this.fighters) if (!e.dead && e !== f) d = Math.min(d, hyp(e.x - s.x, e.y - s.y)); if (d > bd) { bd = d; best = s; } } return best; }
  finalKill(v, killer, winTeam) {
    this.phase = 'end'; this.winTeam = winTeam; this.pendEnd = true; this.endT = 2.4; BulletPool.clear();
    this.cam.fx = v.x; this.cam.fy = v.y; Game.slowmo(1.4, Save.data.settings.silly ? 0.5 : 0.22);
    Game.tw.to(this.cam, 'z', Save.data.settings.silly ? 1.1 : 1.45, 0.5, Ease.outQuad);
    this.pow = { x: v.x, y: v.y, t: 0 }; this.shake(14, 0.5); Sound.sfx('boom');
    for (const f of this.fighters) if (f.team === winTeam && !f.dead) f.celebrate = 4;
    if (this.kind !== 'survival' && this.kind !== 'koth') { for (const f of this.fighters) if (f.team !== winTeam) f.celebrate = 0; }
  }


  /* ---------------- weapons, specials and combo perks ---------------- */
  spawnBullet(f, ang, o = {}) {
    const b = BulletPool.get(); if (!b) return null; const sp = o.speed || f.fd.bSpeed, x = o.x !== undefined ? o.x : f.x + Math.cos(ang) * f.r * 0.7, y = o.y !== undefined ? o.y : f.y + Math.sin(ang) * f.r * 0.7;
    Object.assign(b, { a: true, id: BULLET_ID++, x, y, px: x, py: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: o.r || CFG.bulletR, dmg: o.dmg || f.fd.dmg, owner: f, team: f.team, life: o.life || f.fd.life, bounce: o.bounce || 0, mir: false, col: TEAM_COL[f.team], cc: 0, bounced: false, gated: false, gates: null, kind: o.kind || '', age: 0, split: false, ret: false, salvo: false });
    b.life0 = b.life; b.bvx = b.vx; b.bvy = b.vy; return b;
  }
  bulletBrain(b, dt) {
    b.age += dt; const k = b.kind;
    if (k === 'wave') { const sp = hyp(b.bvx, b.bvy) || 1, w = Math.cos(b.age * 13) * 300; b.vx = b.bvx - b.bvy / sp * w; b.vy = b.bvy + b.bvx / sp * w; }
    else if (k === 'homing' && (b.salvo || b.age > 0.15)) { let best = null, bd = b.salvo ? 420 : 300; for (const f of this.fighters) { if (f.dead || f.team === b.team) continue; const d = hyp(f.x - b.x, f.y - b.y); if (d < bd) { bd = d; best = f; } }
      if (best) { const cur = Math.atan2(b.vy, b.vx), want = Math.atan2(best.y - b.y, best.x - b.x), na = cur + clamp(angDiff(cur, want), -(b.salvo ? 4 : 1.3) * dt, (b.salvo ? 4 : 1.3) * dt), sp = hyp(b.vx, b.vy); b.vx = Math.cos(na) * sp; b.vy = Math.sin(na) * sp; } }
    else if (k === 'boomerang') { const o = b.owner; if (!b.ret && b.age > b.life0 * 0.42) b.ret = true;
      if (b.ret && o && !o.dead) { const cur = Math.atan2(b.vy, b.vx), want = Math.atan2(o.y - b.y, o.x - b.x), na = cur + clamp(angDiff(cur, want), -9 * dt, 9 * dt), sp = hyp(b.vx, b.vy); b.vx = Math.cos(na) * sp; b.vy = Math.sin(na) * sp; b.life = Math.max(b.life, 0.3); if (hyp(o.x - b.x, o.y - b.y) < o.r + 8) b.a = false; } }
    else if (k === 'splitter' && !b.split && b.age > 0.22) { b.split = true; const a0 = Math.atan2(b.vy, b.vx), sp = hyp(b.vx, b.vy); if (b.owner) for (const da of [-0.35, 0.35]) { const nb = this.spawnBullet(b.owner, a0 + da, { x: b.x, y: b.y, speed: sp, dmg: b.dmg * 0.7, life: b.life }); if (nb) { nb.team = b.team; nb.col = b.col; } } this.fx.burst(b.x, b.y, 5, '#fff', 120, 0.2, 2, { add: true }); }
  }
  bulletEnd(b, x, y, skip) {
    if (b.kind === 'heavy') { this.fx.burst(x, y, 18, '#ff9f43', 260, 0.45, 3.5, { add: true }); this.fx.ring(x, y, '#ffd23f', 16, 0.35); this.anims.event('boom', x, y, 30, b.team); Sound.sfx('boom', 1.8);
      for (const f of this.fighters) { if (f.dead || f === skip || f.team === b.team) continue; const d = hyp(f.x - x, f.y - y); if (d < 58 + f.r) this.damage(f, b.dmg * 0.4, b.owner, 'splash'); } }
    else if (b.kind === 'flak' && b.owner) { for (let i = 0; i < 6; i++) { const nb = this.spawnBullet(b.owner, i / 6 * TAU + rnd(0.3), { x, y, speed: 430, dmg: 3.5, life: 0.24 }); if (nb) { nb.team = b.team; nb.col = b.col; } } this.fx.burst(x, y, 8, '#ffd23f', 200, 0.3, 2.5, { add: true }); }
  }
  useSpecial(f) {
    if (f.dead || f.spCd > 0 || f.stun > 0) return false; const id = f.fd.special, S = SPECIALS[id]; if (!S) return false;
    f.spCd = f.fd.spCd || S.cd; const col = TEAM_COL[f.team], a = f.aim, ar = this.arena, foes = this.fighters.filter(e => !e.dead && e.team !== f.team);
    this.texts.add(f.x, f.y - f.r - 34, S.name.toUpperCase() + '!', col, 18, 1); this.anims.event('combo', f.x, f.y, 34, f.team); f.sqS.x = 0.35; f.sqS.v = 40;
    if (f.human) { Input.rumble(f.dev && f.dev.t === 'pad' ? f.dev.i : 'any', 0.6, 0.5, 140); Input.haptic(40); }
    switch (id) {
      case 'nova': for (let i = 0; i < 12; i++) this.spawnBullet(f, a + i / 12 * TAU, { speed: 520, dmg: Math.max(6, f.fd.dmg * 0.8), life: 0.75 }); Sound.sfx('boom', 1.6); break;
      case 'barrage': f.barQ = 6; f.barT = 0; break;
      case 'shockwave': Sound.sfx('boom'); this.fx.ring(f.x, f.y, col, 30, 0.5); this.anims.event('boom', f.x, f.y, 70, f.team); this.shake(6, 0.2);
        for (const e of foes) { const dx = e.x - f.x, dy = e.y - f.y, d = hyp(dx, dy) || 1; if (d < 175) { const k = 1 - d / 210; this.launch(e, dx / d * 640 * k, dy / d * 640 * k, 0.22); this.damage(e, 8, f, 'special'); } } break;
      case 'blink': { let d = 180; while (d > 20) { const x = f.x + Math.cos(a) * d, y = f.y + Math.sin(a) * d; if (x > f.r + 36 && y > f.r + 36 && x < WW - f.r - 36 && y < WH - f.r - 36 && !ar.circleHits(x, y, f.r + 2)) break; d -= 15; }
        this.anims.event('spawn', f.x, f.y, 30, f.team); f.x = f.px = f.x + Math.cos(a) * d; f.y = f.py = f.y + Math.sin(a) * d; f.invuln = Math.max(f.invuln, 0.2); this.anims.event('spawn', f.x, f.y, 30, f.team); Sound.sfx('spawn', 1.4); break; }
      case 'shieldup': f.shield = Math.min(80, f.shield + 40); this.fx.ring(f.x, f.y, '#5fd0ff', f.r + 6, 0.5); Sound.sfx('pickup', 0.8); break;
      case 'repair': f.hp = Math.min(f.maxHp, f.hp + 35); this.fx.burst(f.x, f.y, 16, '#4cf29a', 160, 0.6, 4, { add: true, shape: 4 }); Sound.sfx('pickup', 1.2); break;
      case 'turret': this.spEnts.push({ type: 'turret', x: f.x, y: f.y, owner: f, t: 5, fireT: 0.3, aim: a }); Sound.sfx('spawn'); break;
      case 'mine': this.spEnts.push({ type: 'mine', x: f.x, y: f.y, owner: f, t: 20, arm: 0.5 }); Sound.sfx('click'); break;
      case 'salvo': for (const da of [-0.45, 0, 0.45]) { const sb = this.spawnBullet(f, a + da, { speed: 430, dmg: 12, life: 1.8, kind: 'homing', r: 6 }); if (sb) sb.salvo = true; } Sound.sfx('dash', 0.7); break;
      case 'overdrive': f.odT = 3; this.fx.ring(f.x, f.y, '#ffd23f', f.r + 4, 0.4); Sound.sfx('start', 1.3); break;
      case 'charge': f.dashX = Math.cos(a); f.dashY = Math.sin(a); f.dashT = 0.3; f.ramT = 0.36; f.ramHit = new Set(); f.sqAng = a; Sound.sfx('dash', 0.6); break;
      case 'freeze': this.fx.ring(f.x, f.y, '#bff4ff', 30, 0.5); this.anims.event('item', f.x, f.y, 60, 0); Sound.sfx('wall', 0.5);
        for (const e of foes) if (hyp(e.x - f.x, e.y - f.y) < 210) { e.slowT = 2.5; e.slowMul = 0.45; this.fx.burst(e.x, e.y, 10, '#bff4ff', 120, 0.5, 3, { add: true }); } break;
      case 'magnet': Sound.sfx('warn', 0.5); for (const e of foes) { const dx = f.x - e.x, dy = f.y - e.y, d = hyp(dx, dy) || 1; if (d < 270 && d > 40) this.launch(e, dx / d * 520, dy / d * 520, 0.16); } this.anims.event('item', f.x, f.y, 70, f.team); break;
      case 'laser': { const x1 = f.x + Math.cos(a) * 900, y1 = f.y + Math.sin(a) * 900, h = ar.raycast(f.x, f.y, x1, y1, 2), t = h ? h.t : 1, ex = f.x + (x1 - f.x) * t, ey = f.y + (y1 - f.y) * t;
        for (const e of foes) if (segCircle(f.x, f.y, ex, ey, e.x, e.y, e.r + 4) >= 0) this.damage(e, 26, f, 'special');
        this.spEnts.push({ type: 'beam', x0: f.x, y0: f.y, x1: ex, y1: ey, t: 0.3, col }); Sound.sfx('shot', 0.5); this.shake(4, 0.12); break; }
    }
    this.bus.emit('special', { f, id }); return true;
  }
  updateSpecials(dt) {
    for (const f of this.fighters) {
      if (f.dead) continue;
      if (f.barQ > 0) { f.barT -= dt; if (f.barT <= 0) { f.barQ--; f.barT = 0.06; this.spawnBullet(f, f.aim + rnd(-0.06, 0.06), {}); Sound.pew(f.fd.pew, f.human); } }
      if (f.burstQ > 0) { f.burstT -= dt; if (f.burstT <= 0) { f.burstQ--; f.burstT = 0.07; const cd = f.fireCd; f._burst = true; this.fireWeapon(f); f._burst = false; f.fireCd = cd; } }
      if (f.ramT > 0) for (const e of this.fighters) { if (e.dead || e.team === f.team || f.ramHit.has(e.id)) continue; if (hyp(e.x - f.x, e.y - f.y) < e.r + f.r + 6) { f.ramHit.add(e.id); this.damage(e, 22, f, 'special'); this.launch(e, f.dashX * 600, f.dashY * 600, 0.2); this.shake(5, 0.15); } }
      if (f.fd.wk === 'gatling' && f.noShootT > 0.35) f.spin = Math.max(0, (f.spin || 0) - dt * 0.6);
    }
    for (const s of this.spEnts) {
      s.t -= dt;
      if (s.type === 'turret' && s.owner) { s.fireT -= dt; let best = null, bd = 460; for (const e of this.fighters) { if (e.dead || e.team === s.owner.team) continue; const d = hyp(e.x - s.x, e.y - s.y); if (d < bd && this.arena.los(s.x, s.y, e.x, e.y)) { bd = d; best = e; } }
        if (best) { s.aim = Math.atan2(best.y - s.y, best.x - s.x); if (s.fireT <= 0) { s.fireT = 0.32; this.spawnBullet(s.owner, s.aim, { x: s.x + Math.cos(s.aim) * 14, y: s.y + Math.sin(s.aim) * 14, dmg: 5, speed: 600, life: 0.9 }); } } }
      else if (s.type === 'mine' && s.owner) { s.arm -= dt; if (s.arm <= 0) for (const e of this.fighters) { if (e.dead || e.team === s.owner.team) continue; if (hyp(e.x - s.x, e.y - s.y) < e.r + 14) { s.t = 0; Sound.sfx('boom'); this.anims.event('boom', s.x, s.y, 40, s.owner.team); this.fx.burst(s.x, s.y, 22, '#ff9f43', 300, 0.5, 4, { add: true });
          for (const g of this.fighters) { if (g.dead || g.team === s.owner.team) continue; const dx = g.x - s.x, dy = g.y - s.y, d = hyp(dx, dy) || 1; if (d < 95) { this.damage(g, 22 * (1 - d / 130), s.owner, 'special'); this.launch(g, dx / d * 520, dy / d * 520, 0.2); } } break; } } }
    }
    if (this.spEnts.length) this.spEnts = this.spEnts.filter(s => s.t > 0);
  }

  /* ---------------- map items ---------------- */
  launch(f, vx, vy, t) { f.launchT = t; f.lx = vx; f.ly = vy; f.dashT = 0; f.bumpT = this.time; f.sqAng = Math.atan2(vy, vx); f.sqS.x = -0.3; f.sqS.v = 60; }
  touching(f, it, extra = 0) { return hyp(f.x - it.x, f.y - it.y) < it.def.r + f.r + extra; }
  freeSpot() { for (let k = 0; k < 60; k++) { const x = 100 + Math.random() * (WW - 200), y = 100 + Math.random() * (WH - 200); if (!this.arena.circleHits(x, y, 30) && !this.fighters.some(f => !f.dead && hyp(f.x - x, f.y - y) < 140)) return { x, y }; } return null; }
  updateItems(dt) {
    if (!this.items || !this.items.length) return;
    const live = this.fighters.filter(f => !f.dead && f.deathT <= 0), bul = BulletPool.list.filter(b => b.a), A = this.anims, active = this.phase === 'play' || this.kind !== 'rounds';
    for (const it of this.items) {
      const d = it.def; it.t += dt; it.pulse = Math.max(0, it.pulse - dt * 3); for (const k in it.cd) if (it.cd[k] > 0) it.cd[k] -= dt;
      if (!it.armed) { it.respawn -= dt; if (it.respawn <= 0) { it.armed = true; A.event('spawn', it.x, it.y, 22); } continue; }
      const dir = itemDir(it), ux = Math.cos(dir), uy = Math.sin(dir);
      switch (d.b) {
        case 'bumper':
          for (const f of live) { const dx = f.x - it.x, dy = f.y - it.y, dd = hyp(dx, dy) || 1; if (dd < d.r + f.r && !(it.cd[f.id] > 0)) { const nx = dx / dd, ny = dy / dd; f.x = it.x + nx * (d.r + f.r + 1); f.y = it.y + ny * (d.r + f.r + 1); this.launch(f, nx * d.str, ny * d.str, 0.2); it.cd[f.id] = 0.25; it.pulse = 1; Sound.sfx('pop', 1.3); A.event('bump', it.x, it.y, d.r * 1.6, f.team); this.shake(3, 0.1); if (d.combo) this.comboBump(f); } }
          for (const b of bul) { const dx = b.x - it.x, dy = b.y - it.y, dd = hyp(dx, dy) || 1; if (dd < d.r + b.r) { const nx = dx / dd, ny = dy / dd, dot = b.vx * nx + b.vy * ny; if (dot < 0) { b.vx -= 2 * dot * nx; b.vy -= 2 * dot * ny; } b.x = it.x + nx * (d.r + b.r + 1); b.y = it.y + ny * (d.r + b.r + 1); b.bounced = true; it.pulse = 1; A.event('bounce', b.x, b.y, 12); } }
          break;
        case 'spring':
          for (const f of live) if (this.touching(f, it) && !(it.cd[f.id] > 0)) { const a = d.chaos ? rnd(TAU) : dir; this.launch(f, Math.cos(a) * d.str, Math.sin(a) * d.str, 0.28); it.cd[f.id] = 0.6; it.pulse = 1; Sound.sfx('dash', 1.4); A.event('bump', it.x, it.y, 30, f.team); }
          break;
        case 'wind':
          for (const f of live) { const px = f.x - it.x, py = f.y - it.y, pr = px * ux + py * uy, lat = Math.abs(-px * uy + py * ux); if (pr > 0 && pr < ITEM_ZONE.wind && lat < 55) { const k = 1 - pr / 260; this.arena.moveCircle(f, ux * d.str * k * dt, uy * d.str * k * dt); } }
          for (const b of bul) { const px = b.x - it.x, py = b.y - it.y, pr = px * ux + py * uy, lat = Math.abs(-px * uy + py * ux); if (pr > 0 && pr < ITEM_ZONE.wind && lat < 55) { b.vx += ux * d.str * 2.5 * dt; b.vy += uy * d.str * 2.5 * dt; } }
          break;
        case 'conveyor':
          for (const f of live) { const px = f.x - it.x, py = f.y - it.y; if (Math.abs(px * ux + py * uy) < 80 && Math.abs(-px * uy + py * ux) < 30) this.arena.moveCircle(f, ux * d.str * dt, uy * d.str * dt); }
          break;
        case 'vortex': case 'repulsor': {
          const R = d.b === 'vortex' ? 170 : 140, sg = d.b === 'vortex' ? -1 : 1;
          if (d.pf) for (const f of live) { const dx = f.x - it.x, dy = f.y - it.y, dd = hyp(dx, dy); if (dd < R && dd > 4) { const k = 1 - dd / R; this.arena.moveCircle(f, sg * dx / dd * d.str * k * dt, sg * dy / dd * d.str * k * dt); } }
          if (d.pb) for (const b of bul) { const dx = b.x - it.x, dy = b.y - it.y, dd = hyp(dx, dy); if (dd < R && dd > 4) { const k = 1 - dd / R; b.vx += sg * dx / dd * d.str * 3 * k * dt; b.vy += sg * dy / dd * d.str * 3 * k * dt; } }
          break; }
        case 'pylon':
          if (!active) break; it.fireT -= dt; if (it.fireT <= 0) { it.fireT = 4; it.pulse = 1; Sound.sfx('boom', 1.5); A.event('boom', it.x, it.y, 60); this.fx.ring(it.x, it.y, d.col, 20, 0.5);
            for (const f of live) { const dx = f.x - it.x, dy = f.y - it.y, dd = hyp(dx, dy) || 1; if (dd < 160) { const k = 1 - dd / 200; this.launch(f, dx / dd * d.str * k, dy / dd * d.str * k, 0.22); } } }
          break;
        case 'heal':
          for (const f of live) if (hyp(f.x - it.x, f.y - it.y) < d.r && f.hp < f.maxHp) { f.hp = Math.min(f.maxHp, f.hp + d.str * dt); if (Math.random() < dt * 5) this.fx.emit(f.x + rnd(-10, 10), f.y, 0, -50, 0.6, 5, '#4cf29a', { shape: 4, add: true }); if (Math.random() < dt * 1.2) A.event('pickup', f.x, f.y, 16, 2); }
          break;
        case 'slow': for (const f of live) if (hyp(f.x - it.x, f.y - it.y) < d.r) { f.slowT = 0.12; f.slowMul = d.str; } break;
        case 'ice': for (const f of live) if (hyp(f.x - it.x, f.y - it.y) < d.r) f.iceT = 0.2; break;
        case 'boost':
          for (const f of live) if (this.touching(f, it) && !(it.cd[f.id] > 0)) { f.boostT = 2.6; f.boostMul = d.str; it.cd[f.id] = 2.5; it.pulse = 1; Sound.sfx('pickup', 1.4); this.texts.add(f.x, f.y - f.r - 22, 'SPEED!', d.col, 16, 0.8); A.event('dash', f.x, f.y, 28, f.team); }
          break;
        case 'shieldnode':
          for (const f of live) if (this.touching(f, it) && !(it.cd[f.id] > 0)) { f.shield = Math.min(80, f.shield + d.str); it.cd[f.id] = 8; it.pulse = 1; Sound.sfx('pickup', 0.8); this.texts.add(f.x, f.y - f.r - 22, '+' + d.str + ' SHIELD', d.col, 16, 0.9); A.event('pickup', f.x, f.y, 24, 0); }
          break;
        case 'mine':
          if (live.some(f => this.touching(f, it, 4))) { it.armed = false; it.respawn = 7; Sound.sfx('boom'); this.shake(7, 0.25); A.event('boom', it.x, it.y, d.blast * 0.45); this.fx.burst(it.x, it.y, 26, d.col, 340, 0.6, 4, { add: true });
            for (const f of live) { const dx = f.x - it.x, dy = f.y - it.y, dd = hyp(dx, dy) || 1; if (dd < d.blast) { const k = 1 - dd / (d.blast + 40); this.launch(f, dx / dd * 650 * k, dy / dd * 650 * k, 0.22); if (d.str > 0) this.damage(f, d.str * k + 2, null, 'item'); } } }
          break;
        case 'gate':
          for (const b of bul) { if (hyp(b.x - it.x, b.y - it.y) > d.r + b.r || (b.gates && b.gates.includes(it))) continue; b.gates = (b.gates || []).concat([it]); b.gated = true; it.pulse = 1; A.event('item', it.x, it.y, 18);
            if (d.mod === 'amp') { b.r *= 1.5; b.dmg *= 1.35; } else if (d.mod === 'fast') { b.vx *= 1.45; b.vy *= 1.45; b.life += 0.3; } else if (d.mod === 'bounce') b.bounce += 1;
            else if (d.mod === 'split') for (const da of [-0.28, 0.28]) { const nb = BulletPool.get(); if (!nb) break; Object.assign(nb, { a: true, id: BULLET_ID++, x: b.x, y: b.y, px: b.x, py: b.y, r: b.r, dmg: b.dmg * 0.7, owner: b.owner, team: b.team, life: b.life, bounce: b.bounce, mir: b.mir, col: b.col, cc: 0, bounced: b.bounced, gated: true, gates: b.gates.slice() }); const ca = Math.cos(da), sa = Math.sin(da); nb.vx = b.vx * ca - b.vy * sa; nb.vy = b.vx * sa + b.vy * ca; } }
          break;
        case 'warp':
          for (const f of live) if (this.touching(f, it) && !(it.cd[f.id] > 0) && !(f.warpCd > this.time)) { const sp = this.freeSpot(); if (!sp) break; A.event('item', f.x, f.y, 30, f.team); f.x = f.px = sp.x; f.y = f.py = sp.y; f.warpCd = this.time + 2; it.cd[f.id] = 2; it.pulse = 1; if (d.glitch) f.stun = 0.25; A.event('spawn', f.x, f.y, 30, f.team); Sound.sfx('spawn', 1.3); }
          break;
        case 'saw':
          for (let i = 0; i < d.n; i++) { const an = it.t * 2.2 + i * Math.PI, sx = it.x + Math.cos(an) * 55, sy = it.y + Math.sin(an) * 55;
            for (const f of live) { const dx = f.x - sx, dy = f.y - sy, dd = hyp(dx, dy) || 1; if (dd < d.r + f.r && !(it.cd[f.id] > 0)) { it.cd[f.id] = 0.7; this.launch(f, dx / dd * 380, dy / dd * 380, 0.15); this.damage(f, d.str, null, 'item'); this.fx.burst(sx, sy, 10, '#fff3a0', 220, 0.3, 2.5, { add: true, shape: 3 }); } } }
          break;
        case 'turret':
          if (!active) break; it.fireT -= dt; if (it.fireT <= 0) { it.fireT = 1.8; it.pulse = 1; Sound.sfx('shot', 1.6);
            for (let i = 0; i < d.n; i++) { const a = it.t * 1.3 + (i - (d.n - 1) / 2) * 0.35, nb = BulletPool.get(); if (!nb) break; Object.assign(nb, { a: true, id: BULLET_ID++, x: it.x + Math.cos(a) * 20, y: it.y + Math.sin(a) * 20, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, r: 5, dmg: d.str, owner: null, team: 9, life: 1.3, bounce: 0, mir: false, col: d.col, cc: 0, bounced: false, gated: false, gates: null }); nb.px = nb.x; nb.py = nb.y; } }
          break;
        case 'star':
          for (const f of live) if (this.touching(f, it, 4)) { it.armed = false; it.respawn = 12; f.combo = (f.combo || 0) + d.str; f.comboT = this.time; A.event('combo', it.x, it.y, 30, f.team); Sound.sfx('ding'); this.texts.add(it.x, it.y - 26, 'LUCKY STAR! COMBO +' + d.str, d.col, 16, 1.1); if (f.human) { this.stuff.stars++; } break; }
          break;
      }
    }
  }
  comboBump(f) { f.combo = (this.time - (f.comboT || -9) < COMBO_WINDOW ? (f.combo || 0) : 0) + 1; f.comboT = this.time; this.texts.add(f.x, f.y - f.r - 30, 'BUMPER COMBO x' + f.combo, '#5fd0ff', 15, 0.8); }
  /** chain hits into combos; returns damage multiplier */
  comboHit(src, v, b) {
    const t = this.time; if (t - (src.comboT || -9) < COMBO_WINDOW) src.combo = (src.combo || 0) + 1; else { src.combo = 1; src.comboTier = 0; } src.comboT = t;
    let mul = 1 + Math.min(0.3, (src.combo - 1) * 0.03), tag = null;
    if (src.dashT > 0 || t - (src.dashAt || -9) < 0.6) tag = 'DASH STRIKE'; else if (src.launchT > 0 || t - (src.bumpT || -9) < 0.8) tag = 'AIR SHOT';
    else if (b && b.bounced) tag = 'BANK SHOT'; else if (b && b.gated) tag = 'GATE SHOT'; else if (t - (v.bumpT || -9) < 1.0) tag = 'JUGGLE!';
    if (tag) { mul += 0.2; src.combo++; this.texts.add(v.x, v.y - v.r - 34, tag, '#ff7ac8', 16, 0.9); this.anims.event('combo', v.x, v.y, 20, src.team); }
    const pk = src.fd.perk;
    if (src.combo === 1) src.charged = false;
    if (pk === 'charger' && src.combo >= 5 && !src.charged && src.spCd > 0) { src.charged = true; src.spCd = 0; this.texts.add(src.x, src.y - src.r - 60, 'SPECIAL READY!', '#4cf29a', 16, 1); }
    else if (pk === 'vampire') src.hp = Math.min(src.maxHp, src.hp + 3);
    else if (pk === 'echo' && src.combo % 4 === 0) this.spawnBullet(src, src.aim, {});
    else if (pk === 'stunner' && src.combo >= 5) v.stun = Math.max(v.stun, 0.25);
    v.combo = 0; v.comboTier = 0; src.stats.bestCombo = Math.max(src.stats.bestCombo || 0, src.combo);
    let tier = null; for (const q of COMBO_TIERS) if (src.combo >= q[0] && (src.comboTier || 0) < q[0]) tier = q;
    if (tier) { src.comboTier = tier[0]; this.texts.add(src.x, src.y - src.r - 46, tier[1] + ' x' + src.combo, tier[2], 20 + tier[0] * 0.5, 1.2); this.anims.event('combo', src.x, src.y, 24 + tier[0] * 2, src.team); if (src.human) { Sound.sfx('ding', 1 + tier[0] * 0.02); if (tier[0] >= 5) this.callout(tier[1] + ' COMBO!', tier[2]); } }
    return mul;
  }

  /* ---------------- modes ---------------- */
  updateMode(dt) {
    if (this.kind === 'koth') this.updateKoth(dt);
    else if (this.kind === 'survival') this.updateSurvival(dt);
    else if (this.kind === 'target') this.updateTargets(dt);
    else if (this.kind === 'training') this.updateTraining(dt);
  }
  updateKoth(dt) {
    const z = this.zone; z.timer -= dt; z.warn = z.timer < 2.2 ? 1 : 0;
    if (z.timer <= 0) { z.idx = (z.idx + 1) % z.pts.length; const p = z.pts[z.idx]; this.fx.ring(z.x, z.y, '#fff', z.r, 0.5); z.x = p.x; z.y = p.y; z.timer = 22; Sound.sfx('tele'); this.fx.ring(z.x, z.y, '#ffd23f', 20, 0.6); }
    const inside = new Set(); for (const f of this.fighters) if (!f.dead && hyp(f.x - z.x, f.y - z.y) < z.r) inside.add(f.team);
    z.owner = inside.size === 1 ? [...inside][0] : -1; z.contested = inside.size > 1;
    if (z.owner >= 0) { this.scores[z.owner] += dt; if (Math.floor(this.scores[z.owner]) !== Math.floor(this.scores[z.owner] - dt)) Sound.sfx('star'); }
    if (this.scores.some(s => s >= CFG.kothLimit) && this.phase !== 'end') { this.finalKill(this.fighters[0], null, this.scores.indexOf(Math.max(...this.scores))); }
  }
  updateSurvival(dt) {
    const alive = this.fighters.filter(f => !f.dead && f.team === 1).length;
    if (alive === 0 && this.phase === 'play') { this.waveBreak -= dt; if (this.waveBreak <= 0) this.spawnWave(); }
  }
  spawnWave() {
    this.waveN++; const w = this.waveN, n = Math.min(6, 1 + Math.ceil(w * 0.8)), dk = 'd' + Math.min(10, 1 + Math.ceil(w * 0.9)), per = ['rusher', 'trickster', 'sniper'];
    this.fighters = this.fighters.filter(f => !f.dead || f.human);
    for (const h of this.humans) if (h.dead) this.respawn(h);
    const pl = this.p1, spawns = this.arena.spawns.slice(1).concat([{ x: 1170, y: 110 }, { x: 110, y: 610 }]).sort((a, b) => hyp(b.x - pl.x, b.y - pl.y) - hyp(a.x - pl.x, a.y - pl.y));
    for (let i = 0; i < n; i++) {
      const b = this.makeFighter({ fid: BATTLERS[(w * 7 + i * 13) % BATTLERS.length].id, team: 1, diff: dk, persona: per[(w + i) % 3], hpMul: 0.7 + 0.04 * w, speedMul: 1 + Math.min(0.2, w * 0.015), spawnIdx: i }, 20 + i);
      const sp = spawns[i % spawns.length]; b.reset(sp.x, sp.y, Math.PI); b.invuln = 1.2; this.fx.ring(sp.x, sp.y, TEAM_COL[1], 14, 0.6); this.fx.burst(sp.x, sp.y, 14, TEAM_COL[1], 180, 0.5, 3, { add: true });
    }
    for (const h of this.humans) h.hp = Math.min(h.maxHp, h.hp + 30); this.say_('WAVE ' + w, n + (n > 1 ? ' BOTS' : ' BOT') + ' - ' + DIFFS[dk].name.toUpperCase(), '#ff5a6a'); Sound.sfx('start'); this.waveBreak = 2.6; this.bus.emit('wave', { w });
    if (this.pickups_on) { const pt = this.arena.pick[w % this.arena.pick.length]; this.addPickup('health', pt.x, pt.y, true); }
  }
  spawnTarget() { const a = rnd(TAU), s = rnd(60, 140); this.targets.push({ x: rnd(120, WW - 120), y: rnd(120, WH - 120), vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: rnd(18, 30), hit: 0, t: 0 }); }
  updateTargets(dt) {
    this.timeLeft -= dt; for (const t of this.targets) { t.t += dt; t.x += t.vx * dt; t.y += t.vy * dt; if (this.arena.circleHits(t.x, t.y, t.r)) { t.vx *= -1; t.vy *= -1; t.x += t.vx * dt * 2; t.y += t.vy * dt * 2; } if (t.x < 60 || t.x > WW - 60) t.vx *= -1; if (t.y < 60 || t.y > WH - 60) t.vy *= -1; t.hit = Math.max(0, t.hit - dt * 4); }
    if (this.timeLeft <= 0 && this.phase !== 'end') { this.phase = 'end'; this.pendEnd = true; this.endT = 0.8; this.winTeam = 0; Sound.sfx('start'); }
  }
  hitTarget(t, b) {
    const idx = this.targets.indexOf(t); const pts = Math.round(10 + (30 - t.r) * 1.5 + hyp(t.vx, t.vy) / 20); this.score += pts; this.hitsT++; if (b.owner) b.owner.stats.hits++;
    this.fx.burst(t.x, t.y, 16, '#ffd23f', 240, 0.5, 3.5, { add: true }); this.fx.confetti(t.x, t.y, 8, 200); this.texts.add(t.x, t.y - 20, '+' + pts, '#ffd23f', 22); Sound.sfx('pickup');
    this.targets.splice(idx, 1); this.spawnTarget();
  }
  updateTraining(dt) {
    const tr = this.trn, p = this.p1; if (!p) return;
    const dummy = this.fighters.find(f => f.targetDummy); if (dummy && !dummy.dead && dummy.hp < dummy.maxHp) dummy.hp = Math.min(dummy.maxHp, dummy.hp + 15 * dt);
    if (dummy && dummy.dead && dummy.respawnT <= 0) { dummy.respawnT = 0; } if (dummy && dummy.dead && dummy.deathT <= 0) { dummy.respawnT -= dt; if (dummy.respawnT <= -1.2) { const sp = this.arena.spawns[1]; dummy.reset(sp.x - 120, sp.y, Math.PI); dummy.invuln = 0.3; dummy.dead = false; } }
    if (tr.step === 0) tr.dist += hyp(p.x - p.px, p.y - p.py);
    if (tr.step === 1) { if (tr.lastAim !== null) tr.aimAcc += Math.abs(angDiff(tr.lastAim, p.aim)); tr.lastAim = p.aim; }
    const done = [() => tr.dist > 260, () => tr.aimAcc > 3, () => p.stats.hits >= 3, () => p.stats.dashes >= 1, () => tr.got][tr.step];
    if (tr.step < 5 && done && done()) {
      tr.step++; Sound.sfx('ding'); this.fx.confetti(p.x, p.y, 20, 280); this.texts.add(p.x, p.y - 40, 'NICE!', '#4cf29a', 24);
      if (tr.step === 4) { const pt = { x: 640, y: 230 }; this.addPickup('health', pt.x, pt.y, true); p.hp = 60; }
      if (tr.step === 5) { tr.doneT = 3; this.say_('TRAINING COMPLETE', '+10 STARS', '#4cf29a'); Save.data.tutorialDone = true; Save.data.stars += 10; Save.save(); Sound.sfx('win'); }
    }
    if (tr.step === 5) { tr.doneT -= dt; if (tr.doneT <= 0 && !this.leaving) { this.leaving = true; Game.go('title'); } }
  }
  /* ---------------- pickups & director ---------------- */
  addPickup(type, x, y, instant) { this.pickups.push({ type, x, y, state: instant ? 'live' : 'tele', t: 0 }); if (instant) { this.fx.ring(x, y, PICKUPS[type].color, 10, 0.5); Sound.sfx('spawn'); } }
  updatePickups(dt) {
    if (this.pickups_on && this.phase !== 'intro' && this.phase !== 'end' && this.kind !== 'target' && this.kind !== 'training') {
      this.pickT -= dt;
      if (this.pickT <= 0) {
        const live = this.pickups.length;
        if (live < CFG.pickupMax) {
          const free = this.arena.pick.filter(p => !this.pickups.some(q => hyp(q.x - p.x, q.y - p.y) < 40));
          if (free.length) {
            let pt = free[Math.floor(this.rng() * free.length)], type = this.weightedType();
            const gap = this.humanGap();
            if (gap >= 2 && this.p1) { type = 'health'; pt = free.slice().sort((a, b) => hyp(a.x - this.p1.x, a.y - this.p1.y) - hyp(b.x - this.p1.x, b.y - this.p1.y))[0]; this.bus.emit('director', { what: 'health pack closer to you' }); }
            this.addPickup(type, pt.x, pt.y, false);
          }
        }
        this.pickT = CFG.pickupInterval * (0.8 + this.rng() * 0.4);
      }
    }
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const q = this.pickups[i]; q.t += dt;
      if (q.state === 'tele') { if (Math.floor(q.t * 8) !== Math.floor((q.t - dt) * 8)) Sound.sfx('pickupWarn'); if (q.t >= CFG.pickupTelegraph) { q.state = 'live'; q.t = 0; this.fx.burst(q.x, q.y, 14, PICKUPS[q.type].color, 200, 0.5, 3, { add: true }); this.fx.ring(q.x, q.y, PICKUPS[q.type].color, 10, 0.5); Sound.sfx('spawn'); this.bus.emit('pickupSpawn', { q }); } continue; }
      for (const f of this.fighters) {
        if (f.dead || f.deathT > 0 || f.isDrone && false) continue;
        if (hyp(f.x - q.x, f.y - q.y) < f.r + CFG.pickupR) { this.collect(f, q); this.pickups.splice(i, 1); break; }
      }
    }
  }
  updateBonus(dt) {
    if (!this.pickups_on || this.attract || this.kind === 'training' || this.kind === 'target' || this.phase !== 'play') return;
    for (const b of this.bonus) b.t += dt;
    this.bonus = this.bonus.filter(b => b.t < b.life);
    this.bonusT -= dt;
    if (this.bonusT <= 0 && this.bonus.length < 2) {
      this.bonusT = 10 + this.rng() * 6;
      for (let k = 0; k < 60; k++) {
        const x = 110 + this.rng() * (WW - 220), y = 110 + this.rng() * (WH - 220);
        if (!this.arena.circleHits(x, y, 40) && !this.fighters.some(f => !f.dead && hyp(f.x - x, f.y - y) < 120)) {
          this.bonus.push({ x, y, t: 0, life: 14, col: '#ffd23f' }); this.fx.burst(x, y, 14, '#ffd23f', 180, 0.5, 3, { add: true }); this.fx.ring(x, y, '#ffd23f', 14, 0.5); Sound.sfx('spawn'); break;
        }
      }
    }
    for (let i = this.bonus.length - 1; i >= 0; i--) {
      const b = this.bonus[i];
      for (const f of this.fighters) { if (f.dead || f.deathT > 0 || f.isDrone) continue; if (hyp(f.x - b.x, f.y - b.y) < f.r + 20) { this.grabBonus(f, b); this.bonus.splice(i, 1); break; } }
    }
  }
  grabBonus(f, b) {
    const keys = Object.keys(PICKUPS), type = keys[Math.floor(this.rng() * keys.length)], P = PICKUPS[type];
    this.collect(f, { type, x: b.x, y: b.y });
    this.fx.burst(b.x, b.y, 30, '#ffd23f', 280, 0.6, 4, { add: true }); this.fx.confetti(b.x, b.y, 10, 240); Sound.sfx('pickup');
    this.texts.add(b.x, b.y - 30, 'BONUS! ' + P.name, P.color, 18, 1.2);
  }

  weightedType() { const keys = Object.keys(PICKUPS); let tot = 0; keys.forEach(k => tot += PICKUPS[k].weight); let r = this.rng() * tot; for (const k of keys) { r -= PICKUPS[k].weight; if (r <= 0) return k; } return 'health'; }
  collect(f, q) {
    const P = PICKUPS[q.type];
    if (q.type === 'health') f.hp = Math.min(f.maxHp, f.hp + CFG.healAmt); else if (q.type === 'rapid') f.rapidT = CFG.powerT; else if (q.type === 'shield') f.shield = Math.min(80, f.shield + CFG.shieldAmt); else f.spreadT = CFG.powerT;
    this.fx.burst(q.x, q.y, 18, P.color, 260, 0.6, 3.5, { add: true, shape: 4 }); this.fx.ring(q.x, q.y, P.color, 10, 0.5); f.sqS.x = 0.35; f.sqS.v = 20;
    this.texts.add(f.x, f.y - f.r - 20, P.name, P.color, 18, 1.1); this.anims.event('pickup', q.x, q.y, 26, f.team); Sound.sfx('pickup'); this.bus.emit('pickupCollected', { f, type: q.type });
    if (this.trn && f.human) this.trn.got = true;
  }
  humanGap() { if (this.kind !== 'rounds' || !this.p1 || this.humans.length !== 1) return 0; const teams = this.scores.filter((s, i) => i !== this.p1.team); return Math.max(0, Math.max(...teams) - this.scores[this.p1.team]); }
  director(dt) {
    // gentle rubber-banding: a struggling single player gets slightly slower bots (not obvious)
    const gap = this.humanGap(); const want = clamp((gap - 1) * 0.05, 0, 0.14); this.rubber += (want - this.rubber) * Math.min(1, dt);
    // pacing: if nothing has been hit for a while, drop a pickup in to keep the pace up
    if (this.kind === 'rounds' && this.phase === 'play' && this.sinceHit > 9 && this.pickups.length < CFG.pickupMax && this.pickups_on) {
      this.sinceHit = 0; const pt = this.arena.pick[Math.floor(this.rng() * this.arena.pick.length)]; this.addPickup(this.weightedType(), pt.x, pt.y, false); this.bus.emit('director', { what: 'pace pickup' });
    }
  }

  /* ---------------- end of match ---------------- */
  finishMatch() {
    if (this.finished) return; this.finished = true; Game.endMatch(this);
  }

  /* ===================== RENDER ===================== */
  get bullets() { return BulletPool.list; }
  get laser() { return Save.data.settings.laser; }
  boardInfo() {
    const m = this.mascot, sg = m && m.t > 0 ? m.sign : '', a = this.arena.def.name.toUpperCase(), s = this.scores, rounds = this.kind === 'rounds', mid = rounds ? 'FIRST TO ' + this.limit : this.kind === 'koth' ? 'KING OF THE HILL' : this.kind === 'survival' ? 'WAVE ' + this.waveN : this.kind === 'target' ? 'TARGET PRACTICE' : this.attract ? 'TONIGHT' : 'TRAINING', l = this.attract ? '' : this.kind === 'koth' ? Math.floor(s[0]) : s[0], r = this.attract ? '' : this.kind === 'koth' ? Math.floor(s[1]) : s[1];
    return { ribbon: ['PEW!-PEW!', a, mid, 'PEW!-PEW!', a, mid].join('|'), screenKey: [a, l, r, sg, mid, this.score].join('~'), drawScreen: (g, w, h, cs) => {
      g.textAlign = 'center'; g.textBaseline = 'middle'; const F = z => '800 ' + z + 'px PewDisplay, Impact, sans-serif'; if (sg) { g.font = F(150); g.fillStyle = '#ffffff'; g.fillText(sg, w / 2, h * 0.5); return; }
      if (this.attract || this.kind === 'survival' || this.kind === 'target' || this.kind === 'training') { g.font = F(118); g.fillStyle = '#ffffff'; g.fillText(this.kind === 'survival' || this.kind === 'target' ? String(this.score) : 'PEW!-PEW!', w / 2, h * 0.40); g.font = F(52); g.fillStyle = cs; g.fillText(a, w / 2, h * 0.78); return; }
      g.font = F(210); g.fillStyle = '#3fa9ff'; g.fillText(String(l), w * 0.16, h * 0.52); g.fillStyle = '#ff3b4a'; g.fillText(String(r), w * 0.84, h * 0.52); g.font = F(66); g.fillStyle = '#ffffff'; g.fillText(a, w / 2, h * 0.36); g.font = F(48); g.fillStyle = cs; g.fillText(mid, w / 2, h * 0.70); } };
  }
  camMode() { if (this.kind === 'target' || this.humans.length > 1) return CAM === 'CHASE' ? 'ACTION' : CAM; return CAM; }
  render(c, al) {
    W3.showSign(false, L); W3.sync(this, al, Game.rdt, { slow: Game.tsc, info: this.boardInfo() });
    W3.frame(this, Game.rdt, { mode: this.camMode(), z: this.cam.z, fx: this.cam.fx, fy: this.cam.fy, shake: this.shakeV, top: L.portrait ? 0.62 : 0.82 }); W3.draw(Game.rdt, { post: this.paused ? { uBlur: 0.8, uDim: 0.5 } : null });
    this.drawWorldLabels(c); this.drawHUD(c); this.drawOverlays(c);
    if (this.paused) { c.fillStyle = 'rgba(5,7,10,0.35)'; c.fillRect(0, 0, L.w, L.h); this.pauseMenu.render(c); if (this.pauseMsg) label(c, this.pauseMsg, L.w / 2, L.h / 2 - 190, 30, '#ffc233'); }
  }
  at(x, y, h) { const p = W3.project(x, y, h); p.x /= L.s; p.y /= L.s; p.k /= L.s; return p; }
  /** health bars, names and floating text, pinned to their 3D positions */
  drawWorldLabels(c) {
    const chase = W3.mode3 === 'CHASE', st = Save.data.settings;
    if (this.roundT < 3.5 && this.phase !== 'end' && this.items) for (const it of this.items) { if (!it.armed) continue; const p = this.at(it.x, it.y, 1.15); if (!p.ok || p.y < 60) continue; c.globalAlpha = clamp(3.5 - this.roundT, 0, 1) * 0.92; label(c, it.def.name, p.x, p.y, 13, '#e9edf2'); } c.globalAlpha = 1;
    for (const q of this.pickups) { const P = PICKUPS[q.type], p = this.at(q.x, q.y, q.state === 'tele' ? 1.6 : 1.35); if (p.ok) label(c, q.state === 'tele' ? '!' : P.name, p.x, p.y, q.state === 'tele' ? 20 : 13, P.color); }
    if (this.zone) { const z = this.zone, p = this.at(z.x, z.y, 1.5); if (p.ok) label(c, z.contested ? 'CONTESTED' : z.owner >= 0 ? TEAM_NAME[z.owner] + ' HOLDS' : 'THE HILL', p.x, p.y, 17, z.owner >= 0 ? TEAM_COL[z.owner] : '#fff'); }
    for (const f of this.fighters) {
      if (f.dead || (f.targetDummy && f.hp >= f.maxHp)) continue; const e = W3.robots.get(f.id), hr = f.r / 18, p = W3.project(f.x, f.y, 1.34 * hr + (f.hat !== 'none' && f.hat !== 'shades' ? 0.36 : 0) + 0.12); if (!p.ok) continue; if (chase && f === this.p1) continue; const x = p.x / L.s, y = p.y / L.s, w = clamp(p.k / L.s * 0.95, 34, 110), fr = clamp(f.hp / f.maxHp, 0, 1), low = fr <= 0.25, bh = 5;
      c.fillStyle = 'rgba(6,8,11,0.78)'; rr(c, x - w / 2 - 2, y - 2, w + 4, bh + 4, 3); c.fill(); if (f.hpG > f.hp) { c.fillStyle = 'rgba(255,255,255,0.65)'; c.fillRect(x - w / 2, y, w * clamp(f.hpG / f.maxHp, 0, 1), bh); } c.fillStyle = f.hitFlash > 0 ? '#fff' : low ? (Math.floor(this.time * 8) % 2 ? '#ff4152' : '#ffb0b6') : TEAM_COL[f.team]; c.fillRect(x - w / 2, y, w * fr, bh); c.fillStyle = 'rgba(0,0,0,0.45)'; for (let i = 1; i < 5; i++) c.fillRect(x - w / 2 + w * i / 5, y, 1, bh);
      if (f.shield > 0) { c.fillStyle = '#7fd6ff'; c.fillRect(x - w / 2, y - 4, w * clamp(f.shield / 80, 0, 1), 2.5); } if (f.human && f.dashFrac < 1) { c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillRect(x - w / 2, y + bh + 2, w * f.dashFrac, 2); } if (st.shapes) teamMarker(c, f.team, x - w / 2 - 10, y + 2.5, 4.5); if (f.human && this.humans.length > 1) label(c, 'P' + (this.humans.indexOf(f) + 1), x, y - 14, 15, TEAM_COL[f.team]);
    }
    for (const t of this.texts.l) { if (!t.a) continue; const p = this.at(t.x, (t.y0 || t.y) + 24, 1.25); if (!p.ok) continue; const al = clamp(t.life / t.max * 2, 0, 1), sc = 0.7 + 0.3 * Ease.outQuad(t.pop); c.save(); c.globalAlpha = al; c.translate(p.x, clamp(p.y + (t.y - (t.y0 || t.y)) * 0.8 - 14, 70, L.h)); c.scale(sc, sc); label(c, t.s, 0, 0, t.size, t.col === '#fff' ? '#ffe9c4' : t.col); c.restore(); } c.globalAlpha = 1;
  }
  /* ----- HUD ----- */
  pauseBtn() { const m = 14; return { x: L.w - m - 40 - L.safe.r / L.s, y: m + L.safe.t / L.s, w: 40, h: 40 }; }
  drawHUD(c) {
    const P = L.portrait, sx0 = 14 + L.safe.l / L.s, st0 = 14 + L.safe.t / L.s, touch = Input.touchUI, p = this.p1;
    // your robot: health, dash and special
    if (p) {
      const w = P ? 250 : 270, h = 66, x = sx0, y = P ? st0 + (touch ? 152 : 74) : st0, fr = clamp(p.hp / p.maxHp, 0, 1), bw = w - 82; glass(c, x, y, w, h); label(c, p.fd.name, x + 12, y + 14, 14, '#dfe5ec', 'left', 'none'); label(c, String(Math.max(0, Math.ceil(p.hp))), x + 12 + bw, y + 14, 17, fr > 0.25 ? '#fff' : '#ff6472', 'right', 'none');
      c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(x + 12, y + 26, bw, 13); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(x + 12, y + 26, bw * clamp((p.hpG === undefined ? p.hp : p.hpG) / p.maxHp, 0, 1), 13); const g = c.createLinearGradient(0, y + 26, 0, y + 39), hc = fr > 0.5 ? ['#7dffba', '#1fae62'] : fr > 0.25 ? ['#ffe08a', '#d18a00'] : ['#ff9aa4', '#c81f30']; g.addColorStop(0, p.hitFlash > 0 ? '#fff' : hc[0]); g.addColorStop(1, p.hitFlash > 0 ? '#fff' : hc[1]); c.fillStyle = g; c.fillRect(x + 12, y + 26, bw * fr, 13); c.fillStyle = 'rgba(0,0,0,0.4)'; for (let i = 1; i < 10; i++) c.fillRect(x + 12 + bw * i / 10, y + 26, 1, 13); if (p.shield > 0) { c.fillStyle = '#7fd6ff'; c.fillRect(x + 12, y + 41, bw * clamp(p.shield / 80, 0, 1), 3); }
      c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(x + 12, y + 50, bw, 5); c.fillStyle = p.dashFrac >= 1 ? '#ffffff' : '#7d8794'; c.fillRect(x + 12, y + 50, bw * p.dashFrac, 5);
      const sp = clamp(1 - p.spCd / (p.fd.spCd || 9), 0, 1), cx = x + w - 34, cy = y + 33, rdy = sp >= 1; c.lineWidth = 5; c.strokeStyle = 'rgba(0,0,0,0.55)'; c.beginPath(); c.arc(cx, cy, 21, 0, TAU); c.stroke(); c.strokeStyle = rdy ? '#c9a2ff' : '#8b95a3'; if (rdy) glowOn(c, '#a66bff', 12 + 6 * Math.sin(this.time * 7)); c.beginPath(); c.arc(cx, cy, 21, -Math.PI / 2, -Math.PI / 2 + TAU * sp); c.stroke(); glowOff(c); label(c, touch ? 'SP' : Input.last === 'pad' ? 'Y' : 'E', cx, cy + 1, 17, rdy ? '#fff' : '#9aa4b2', 'center', 'none');
      let px = x, py = y + h + 8; const chip = (col, txt, tt) => { glass(c, px, py, 84, 24, 0.66, 5); c.fillStyle = col; c.fillRect(px + 7, py + 7, 3, 10); label(c, txt, px + 16, py + 12.5, 12, '#e9edf2', 'left', 'none'); label(c, String(Math.ceil(tt)), px + 77, py + 12.5, 13, col, 'right', 'none'); px += 90; }; if (p.rapidT > 0) chip('#ffc233', 'RAPID', p.rapidT); if (p.spreadT > 0) chip('#ff9f43', 'SPREAD', p.spreadT); if (p.shield > 0) chip('#7fd6ff', 'SHIELD', p.shield);
    }
    // scoreboard
    const teams = [...new Set(this.fighters.filter(f => !f.isDrone).map(f => f.team))].sort(), cx = L.w / 2, n = teams.length, y = st0 + (touch && P ? 78 : 0);
    if (this.kind === 'target' || this.kind === 'survival') { glass(c, cx - 130, y, 260, 54); const a = this.kind === 'target'; label(c, a ? fmtTime(this.timeLeft) : 'WAVE ' + this.waveN, cx - 62, y + 28, 27, a && this.timeLeft < 10 ? '#ff6472' : '#fff', 'center', 'none'); c.fillStyle = 'rgba(255,255,255,0.15)'; c.fillRect(cx, y + 11, 1, 32); label(c, 'SCORE', cx + 62, y + 15, 11, '#9aa4b2', 'center', 'none'); label(c, String(this.score), cx + 62, y + 35, 27, '#ffc233', 'center', 'none'); }
    else if (this.kind !== 'training') {
      const cw = n > 2 ? 74 : 86, mid = n === 2 ? 84 : 0, w = n * cw + mid; glass(c, cx - w / 2, y, w, 62); teams.forEach((t, i) => { const x = cx - w / 2 + (i + 0.5) * cw + (n === 2 && i ? mid : 0), sc = this.kind === 'koth' ? Math.floor(this.scores[t]) : this.scores[t], pop = (this.scorePop && this.scorePop[t]) || 0; c.fillStyle = TEAM_COL[t]; c.globalAlpha = 0.16 + pop * 0.4; c.fillRect(x - cw / 2 + 1, y + 1, cw - 2, 60); c.globalAlpha = 1; c.fillRect(x - cw / 2 + 1, y + 59, cw - 2, 2.5); label(c, String(sc), x, y + 28, 38 + pop * 10, '#fff', 'center', 'none'); if (Save.data.settings.shapes) teamMarker(c, t, x - cw / 2 + 12, y + 13, 4.5);
        if (this.kind === 'rounds' && this.limit <= 10) { const sw = Math.min(8, (cw - 20) / this.limit - 2), tw = this.limit * (sw + 2); for (let q = 0; q < this.limit; q++) { c.fillStyle = q < sc ? TEAM_COL[t] : 'rgba(255,255,255,0.2)'; c.fillRect(x - tw / 2 + q * (sw + 2) + 1, y + 50, sw, 4); } } });
      if (n === 2) { label(c, this.kind === 'rounds' ? fmtTime(this.roundT) : CFG.kothLimit + ' s', cx, y + 24, 24, '#e9edf2', 'center', 'none'); label(c, this.kind === 'rounds' ? 'FIRST TO ' + this.limit : 'TO HOLD', cx, y + 45, 11, '#9aa4b2', 'center', 'none'); }
    }
    const pb = this.pauseBtn(); if (!touch) { keycap(c, pb.x, pb.y, pb.w, pb.h, false, 'rgba(0,0,0,0)'); c.fillStyle = '#e9edf2'; c.fillRect(pb.x + 14, pb.y + 12, 4, 16); c.fillRect(pb.x + 22, pb.y + 12, 4, 16); label(c, 'V  ' + this.camMode() + ' CAM', pb.x - 12, pb.y + 20, 12, 'rgba(233,237,242,0.7)', 'right'); }
    this.feed.forEach((f, i) => { c.globalAlpha = clamp(3.2 - f.t, 0, 1); c.font = `600 ${14 * TS()}px ${FONT}`; const pw = c.measureText(f.text).width + 28, x = L.w - 14 - L.safe.r / L.s - pw, py = pb.y + (touch ? P ? 140 : 92 : 50) + i * 30; glass(c, x, py, pw, 25, 0.66, 5); c.fillStyle = f.col; c.fillRect(x + 7, py + 7, 3, 11); label(c, f.text, x + 17, py + 13, 13, '#e9edf2', 'left', 'none'); }); c.globalAlpha = 1;
    // round banner: a wide lower band, like a broadcast
    const bn = this.banner_, ox = L.w / 2, H = L.h; if (bn) { const k = Ease.outQuad(clamp(bn.t / 0.18, 0, 1)), a = clamp((bn.dur - bn.t) / 0.25, 0, 1) * k, by = H * (P ? 0.30 : 0.27), sz = Math.min(P ? 70 : 88, L.w / Math.max(5, bn.text.length) * 1.9), hh = sz * (bn.sub ? 1.55 : 1.15); c.save(); c.globalAlpha = a; const g = c.createLinearGradient(0, 0, L.w, 0); g.addColorStop(0, 'rgba(8,10,13,0)'); g.addColorStop(0.28, 'rgba(8,10,13,0.72)'); g.addColorStop(0.72, 'rgba(8,10,13,0.72)'); g.addColorStop(1, 'rgba(8,10,13,0)'); c.fillStyle = g; c.fillRect(0, by - hh / 2, L.w, hh); label(c, bn.text, ox + (1 - k) * 60, by - (bn.sub ? sz * 0.18 : 0), sz, bn.col); if (bn.sub) label(c, bn.sub, ox - (1 - k) * 60, by + sz * 0.48, 20, '#dfe5ec'); c.restore(); }
    if (this.phase === 'intro' && this.kind === 'rounds') { const u = clamp(this.phaseT / CFG.introTime, 0, 1) * 3, num = Math.max(1, Math.ceil(u)), fr = 1 - (u % 1 || 1); c.save(); c.globalAlpha = clamp(1.2 - fr, 0, 1); c.translate(ox, H * 0.52); const k = 1.25 - 0.25 * Ease.outQuad(clamp(fr * 3, 0, 1)); c.scale(k, k); label(c, String(num), 0, 0, 120, '#fff'); c.restore(); }
    this.callouts.forEach((co, i) => { const k = Ease.outQuad(clamp(co.t / 0.16, 0, 1)), a = clamp((1.4 - co.t) / 0.35, 0, 1); c.save(); c.globalAlpha = a * k; c.translate(ox, H * 0.70 + i * 46); c.scale(1.15 - 0.15 * k, 1.15 - 0.15 * k); label(c, co.text, 0, 0, 38, co.col); c.restore(); });
    if (this.sub && Save.data.settings.subtitles) { const sb = this.sub, txt = sb.text.slice(0, Math.min(sb.text.length, Math.floor(sb.t * 38))), tl = touch && !P, w = tl ? 470 : Math.min(L.w - 40, 720), sx = tl ? L.w * 0.405 : ox, y = touch ? (P ? H * 0.635 : H - 56) : H - 66, fs = Math.min(tl ? 13 : 16, (w - (tl ? 20 : 120)) / Math.max(1, sb.text.length) * 2.1); glass(c, sx - w / 2, y, w, 42, 0.7, 6); if (!tl) label(c, 'ANNOUNCER', sx - w / 2 + 14, y + 21, 11, '#ffc233', 'left', 'none'); label(c, txt, sx + (tl ? 0 : 40), y + 21, fs, '#fff', 'center', 'none'); }
    if (this.kind === 'training' && this.trn) this.drawTraining(c); else if (this.hintT > 0 && this.phase !== 'end' && !this.banner_) { c.globalAlpha = clamp(this.hintT, 0, 1); const s = 'MOVE ' + Input.prompt('move') + '     AIM ' + Input.prompt('aim') + '     FIRE ' + Input.prompt('fire') + '     DASH ' + Input.prompt('dash'), y = touch ? (P ? H * 0.605 : 372) : H - 118; c.font = `600 ${15 * TS()}px ${FONT}`; const w = Math.min(L.w - 20, c.measureText(s).width + 44); glass(c, ox - w / 2, y - 17, w, 34, 0.66, 6); label(c, s, ox, y + 1, 14, '#e9edf2', 'center', 'none'); c.globalAlpha = 1; }
    if (Game.debugOn) this.drawDebug(c); if (Input.touchUI && !this.paused) drawTouchUI(c);
  }
  drawOverlays(c) {
    const st = Save.data.settings, p = this.p1, aw = L.w, ah = L.h; this.cursorHidden = false; let a = 0; if (p && !p.dead) { const fr = p.hp / p.maxHp; if (fr < 0.35) a = (0.16 + 0.10 * Math.sin(this.time * 6)) * (1 - fr / 0.35) * 2; } a = Math.max(a, this.dmgFlash * (st.flashes === false ? 0.12 : 0.34));
    if (a > 0.01) { const g = c.createRadialGradient(aw / 2, ah / 2, ah * 0.42, aw / 2, ah / 2, aw * 0.62); g.addColorStop(0, 'rgba(190,10,20,0)'); g.addColorStop(1, 'rgba(190,10,20,' + clamp(a, 0, 0.6) + ')'); c.fillStyle = g; c.fillRect(0, 0, aw, ah); }
    if (p && (p.combo || 0) >= 2 && this.time - (p.comboT || -9) < COMBO_WINDOW) { const fr = 1 - (this.time - p.comboT) / COMBO_WINDOW, tier = COMBO_TIERS.filter(q => p.combo >= q[0]).pop(), cc = tier ? tier[2] : '#e9edf2', bx = 14 + L.safe.l / L.s, by = L.portrait ? (Input.touchUI ? 280 : 200) : 118, pz = 1 + Math.max(0, 0.2 - (this.time - p.comboT)) * 1.0; glass(c, bx, by, 168, 62, 0.66); c.save(); c.translate(bx + 84, by + 26); c.scale(pz, pz); label(c, p.combo + ' HIT COMBO', 0, 0, 26, cc, 'center', 'none'); c.restore(); if (tier) label(c, tier[1], bx + 84, by + 45, 11, '#c5ccd6', 'center', 'none'); c.fillStyle = cc; c.fillRect(bx + 10, by + 55, 148 * fr, 3); }
    if (st.crosshair !== false && !Input.touchUI && (Input.mouse.moved || W3.mode3 === 'CHASE') && p && !p.dead && !this.paused && this.phase !== 'end') {
      this.cursorHidden = true; let ms = Input.mouseStage(), col = TEAM_COL[p.team]; const r = 12 + p.recoil * 7 + (p.fireCd > 0 ? 2 : 0); if (W3.mode3 === 'CHASE') { const h = this.arena.raycast(p.x, p.y, p.x + Math.cos(p.aim) * 700, p.y + Math.sin(p.aim) * 700, 3), d = h ? h.t * 700 : 700; ms = this.at(p.x + Math.cos(p.aim) * d, p.y + Math.sin(p.aim) * d, 0.62); }
      c.save(); c.translate(ms.x, ms.y); c.lineCap = 'butt'; for (let pass = 0; pass < 2; pass++) { c.strokeStyle = pass ? '#fff' : 'rgba(0,0,0,0.55)'; c.lineWidth = pass ? 1.8 : 4; for (let q = 0; q < 4; q++) { const an = q * Math.PI / 2; c.beginPath(); c.moveTo(Math.cos(an) * r, Math.sin(an) * r); c.lineTo(Math.cos(an) * (r + 9), Math.sin(an) * (r + 9)); c.stroke(); } c.strokeStyle = pass ? col : 'rgba(0,0,0,0.4)'; c.beginPath(); c.arc(0, 0, r - 4, 0, TAU); c.stroke(); } c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 1.8, 0, TAU); c.fill(); c.restore();
    }
  }
  drawTraining(c) {
    const tr = this.trn, ox = L.w / 2, y = (L.portrait ? (Input.touchUI ? 260 : 200) : 96) + L.safe.t / L.s, steps = ['MOVE around  (' + Input.prompt('move') + ')', 'AIM your gun  (' + Input.prompt('aim') + ')', 'SHOOT the dummy bot 3 times  (' + Input.prompt('fire') + ')', 'DASH once  (' + Input.prompt('dash') + ')', 'GRAB the glowing pickup!', 'All done!'], w = Math.min(L.w - 24, 560);
    glass(c, ox - w / 2, y, w, 58, 0.72); label(c, 'STEP ' + Math.min(5, tr.step + 1) + ' OF 5', ox, y + 15, 12, '#9aa4b2', 'center', 'none'); label(c, steps[tr.step], ox, y + 37, 21, '#8dffc0', 'center', 'none'); for (let i = 0; i < 5; i++) { c.fillStyle = i < tr.step ? '#3ddc84' : 'rgba(255,255,255,0.2)'; c.fillRect(ox - 62 + i * 25, y + 52, 22, 3); }
  }
  drawDebug(c) { const lines = ['FPS ' + Game.fps.toFixed(0) + '  q' + Q.level + '  ' + W3.px.join('x') + '  scale ' + W3.scale.toFixed(2), 'calls ' + W3.core.r.info.render.calls + ' tris ' + W3.core.r.info.render.triangles + ' particles ' + W3.fx.count, 'phase ' + this.phase + ' round ' + this.round].concat(this.fighters.map(f => f.name + ' ' + (f.brain ? f.brain.state : 'human') + ' ' + f.anim + ' hp' + Math.round(f.hp))); c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(8, 160, 380, 16 * lines.length + 8); lines.forEach((l, i) => label(c, l, 14, 172 + i * 16, 12, '#b7ffd4', 'left', 'none')); }
}
/* ----- cameras (V key, View button or the CAM button on touch): ACTION follows the fight, WIDE shows the whole arena, CLOSE stays on you, CHASE rides behind your robot ----- */
const CAMS = ['ACTION', 'WIDE', 'CLOSE', 'CHASE'];
let CAM = 'ACTION';
try { const z = localStorage.getItem('pew4k-cam'); if (CAMS.includes(z)) CAM = z; } catch (e) { }
function cycleZoom() { CAM = CAMS[(CAMS.indexOf(CAM) + 1) % CAMS.length]; try { localStorage.setItem('pew4k-cam', CAM); } catch (e) { } const sc = Game.scene; if (sc && sc.p1) { ChaseIn.yaw = sc.p1.aim; if (CAM === 'CHASE' && sc.humans.length > 1) CAM = 'ACTION'; if (CAM !== 'CHASE') ChaseIn.release(); } }
window.addEventListener('keydown', e => { if (e.code === 'KeyV' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !(Game.scene && Game.scene.isRace)) cycleZoom(); });
/* in CHASE the stick, mouse or thumb turns the robot, and moving is relative to where it faces */
const ChaseIn = { yaw: 0, dx: 0, locked: false,
  init() { document.addEventListener('pointerlockchange', () => { const was = this.locked; this.locked = document.pointerLockElement === canvas; if (was && !this.locked && this.want() && !this.off) Game.scene.pause(true); this.off = false; }); document.addEventListener('mousemove', e => { if (this.locked) { this.dx += e.movementX || 0; Input.mouse.moved = true; } }); },
  want() { const s = Game.scene; return CAM === 'CHASE' && s === Game.scenes.match && s.p1 && !s.paused && s.camMode() === 'CHASE' && s.phase !== 'end'; },
  grab() { if (this.want() && !this.locked && !Input.touchUI && canvas.requestPointerLock) { try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => { }); } catch (e) { } } }, release() { if (this.locked && document.exitPointerLock) { this.off = true; document.exitPointerLock(); } },
  apply(i, f, dt) { let turn = 0; if (this.locked) { turn += this.dx * 0.0032; } else if (Input.last === 'kb' && Input.mouse.moved && !Input.touchUI) { const k = (Input.mouse.x / L.cw - 0.5) * 2, d = Math.max(0, Math.abs(k) - 0.10); turn += Math.sign(k) * d * d * 5.4 * dt + Math.sign(k) * d * 1.5 * dt; } this.dx = 0; for (const j of Input.connectedPads()) { const r = Input.P[j].rx; if (Math.abs(r) > 0.14) turn += Math.sign(r) * Math.pow((Math.abs(r) - 0.14) / 0.86, 1.6) * 3.6 * dt; } if (T.aimId !== null) { const r = clamp((T.ax - T.aox) / Input.touchLayout().stick, -1, 1); if (Math.abs(r) > 0.1) turn += Math.sign(r) * Math.pow(Math.abs(r), 1.5) * 3.2 * dt; } if (Input.keys.has('ArrowLeft')) turn -= 2.6 * dt; if (Input.keys.has('ArrowRight')) turn += 2.6 * dt; this.yaw += turn; const o = Object.assign({}, i), c = Math.cos(this.yaw), s = Math.sin(this.yaw); let mx = i.mx, my = i.my; if (Input.keys.has('ArrowLeft') && !Input.actionDown('left')) mx = Math.max(0, mx); if (Input.keys.has('ArrowRight') && !Input.actionDown('right')) mx = Math.min(0, mx); o.mx = c * -my - s * mx; o.my = s * -my + c * mx; o.ang = this.yaw; o.aimActive = true; o.mouse = false; o.auto = false; if (T.aimId !== null) o.fire = true; return o; }
};
function toggleFull() { try { const d = document.documentElement; if (document.fullscreenElement) document.exitFullscreen(); else (d.requestFullscreen || d.webkitRequestFullscreen).call(d); } catch (e) { /* not supported */ } }

/* on-screen touch controls (twin stick, dash, special), drawn in CSS pixel space */
function drawTouchUI(c) {
  const s = Save.data.settings, lay = Input.touchLayout(), al = s.touchAlpha, k = canvas.width / L.cw; c.save(); c.setTransform(k, 0, 0, k, 0, 0); c.globalAlpha = al; const R = lay.stick, yb = L.ch * (L.portrait ? 0.78 : 0.68);
  const disc = (x, y, r, a, col) => { const g = c.createRadialGradient(x, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, `rgba(90,98,110,${a})`); g.addColorStop(1, `rgba(20,23,28,${a})`); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.lineWidth = 1.5; c.strokeStyle = col || 'rgba(255,255,255,0.35)'; c.stroke(); };
  const stick = (id, x0, y0, x1, y1, hx, txt, col) => { if (id !== null) { disc(x0, y0, R, 0.35); const dx = x1 - x0, dy = y1 - y0, m = Math.min(1, hyp(dx, dy) / R), a = Math.atan2(dy, dx); disc(x0 + Math.cos(a) * m * R, y0 + Math.sin(a) * m * R, R * 0.44, 0.95, col); } else { c.globalAlpha = al * 0.45; disc(hx, yb, R, 0.3); disc(hx, yb, R * 0.44, 0.7, col); label(c, txt, hx, yb + R + 14, 13, '#fff'); c.globalAlpha = al; } };
  stick(T.moveId, T.mox, T.moy, T.mx, T.my, L.cw * 0.17, 'MOVE', '#e9edf2'); stick(T.aimId, T.aox, T.aoy, T.ax, T.ay, L.cw * 0.62, CAM === 'CHASE' ? 'TURN + FIRE' : 'AIM + FIRE', '#ff7a86');
  const m = Game.scene && Game.scene.p1 ? Game.scene.p1 : null, btn = (b, fr, txt, col, dn) => { disc(b.x, b.y, b.r, dn ? 0.95 : 0.7, 'rgba(255,255,255,0.2)'); c.lineWidth = 5; c.strokeStyle = fr >= 1 ? col : '#8b95a3'; c.beginPath(); c.arc(b.x, b.y, b.r + 4, -Math.PI / 2, -Math.PI / 2 + TAU * fr); c.stroke(); label(c, txt, b.x, b.y + 1, b.r * 0.36, fr >= 1 ? '#fff' : '#b3bcc8'); }; btn(lay.dash, m ? m.dashFrac : 1, 'DASH', '#6cc6ff', T.dashHeld); btn(lay.special, m ? clamp(1 - m.spCd / (m.fd.spCd || 9), 0, 1) : 1, 'SP', '#c9a2ff');
  const e = lay.emote; disc(e.x, e.y, e.r, 0.6); c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(e.x, e.y + 1, e.r * 0.46, 0.25, Math.PI - 0.25); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(e.x - e.r * 0.25, e.y - e.r * 0.2, 2, 0, TAU); c.arc(e.x + e.r * 0.25, e.y - e.r * 0.2, 2, 0, TAU); c.fill();
  const pb = lay.pause; disc(pb.x, pb.y, pb.r, 0.75); c.fillStyle = '#fff'; c.fillRect(pb.x - 6, pb.y - 7, 4, 14); c.fillRect(pb.x + 2, pb.y - 7, 4, 14); disc(lay.zoom.x, lay.zoom.y, lay.zoom.r, 0.75); label(c, 'CAM', lay.zoom.x, lay.zoom.y + 1, 12, '#fff'); disc(lay.full.x, lay.full.y, lay.full.r, 0.75); c.strokeStyle = '#fff'; c.lineWidth = 2; const f = lay.full; for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.beginPath(); c.moveTo(f.x + a * 8, f.y + b * 3); c.lineTo(f.x + a * 8, f.y + b * 8); c.lineTo(f.x + a * 3, f.y + b * 8); c.stroke(); }
  c.restore();
}
/* =====================================================================
   8. UI: MENU WIDGET AND SCENES (all drawn on canvas; keyboard, gamepad, mouse and touch share one code path)
   ===================================================================== */
class Menu {
  constructor(items, o = {}) { this.items = items; this.o = o; this.i = 0; this.t = 0; this.scroll = 0; this.manual = 0; this.press = {}; this.drag = null; this.rects = []; this.downIdx = -1; this.touchY = null; this.touchMoved = false; }
  vis() { return this.items.filter(it => !(it.hidden && it.hidden())); }
  sel(it) { return it && it.type !== 'info' && !(it.disabled && it.disabled()); }
  enter() { this.t = 0; this.manual = 0; this.drag = null; const v = this.vis(); if (!v[this.i] || !this.sel(v[this.i])) this.i = Math.max(0, v.findIndex(it => this.sel(it))); }
  layout() {
    const v = this.vis(), o = this.o, h = Input.coarse ? Math.max(o.h || 0, L.portrait ? 84 : 76) : o.h || (L.portrait ? 58 : 50), gap = o.gap === undefined ? 8 : o.gap, w = Math.min(o.w || 460, L.w - 24), cx = o.cx !== undefined ? (typeof o.cx === 'function' ? o.cx() : o.cx) : L.w / 2;
    const total = v.length * (h + gap) - gap, top = typeof o.top === 'function' ? o.top() : (o.top !== undefined ? o.top : 140), avail = L.h - top - 20;
    let y0 = top;
    if (total <= avail) { y0 = o.center === false ? top : Math.max(top, (L.h - total) / 2 + (o.dy || 0)); this.scroll = 0; }
    else { const maxS = total - avail, fy = this.i * (h + gap); const want = clamp(fy - avail / 2 + h / 2, 0, maxS); this.scroll = clamp(this.manual ? this.manual : want, 0, maxS); }
    this.rects = v.map((it, k) => ({ it, x: cx - w / 2, y: y0 + k * (h + gap) - this.scroll, w, h })); this.clipTop = y0 - 3; this.clipBot = y0 + Math.min(total, avail) + 3; this.total = total; this.avail = avail; this.cx = cx;
    return v;
  }
  frame(dt) {
    this.t += dt; const v = this.layout(), n = Input.nav; for (const k in this.press) this.press[k] = Math.max(0, this.press[k] - dt * 6);
    if (!v.length) return;
    if (n.up || n.down || n.left || n.right || n.ok) this.manual = 0;
    if (n.up) this.move(-1, v); if (n.down) this.move(1, v); if (n.left) this.adjust(-1, v); if (n.right) this.adjust(1, v); if (n.ok) this.activate(v);
    if (n.back && this.o.onBack) { Sound.sfx('back'); this.o.onBack(); }
    for (const ev of Input.ptr) this.pointer(ev, v);
  }
  move(d, v) { let i = this.i; for (let k = 0; k < v.length; k++) { i = (i + d + v.length) % v.length; if (this.sel(v[i])) break; } if (i !== this.i) { this.i = i; Sound.sfx('move'); } }
  adjust(d, v) {
    const it = v[this.i]; if (!this.sel(it)) return;
    if (it.type === 'slider') { const val = clamp(+(it.get() + d * it.step).toFixed(3), it.min, it.max); if (val !== it.get()) { it.set(val); Sound.sfx('move'); } }
    else if (it.type === 'toggle') { it.set(!it.get()); Sound.sfx('click'); }
    else if (it.type === 'choice') { const n = it.options.length; it.set((it.get() + d + n) % n); Sound.sfx('move'); }
  }
  activate(v) {
    const it = v[this.i]; if (!this.sel(it)) return; this.press[this.i] = 1;
    const r = this.rects[this.i]; if (r) Game.fx.burst(r.x + r.w / 2, r.y + r.h / 2, 8, '#ffd23f', 160, 0.4, 3, { add: true });
    if (it.type === 'btn') { Sound.sfx('click'); if (it.action) it.action(); }
    else if (it.type === 'toggle') { it.set(!it.get()); Sound.sfx('click'); }
    else if (it.type === 'choice') { Sound.sfx('click'); if (it.okAction) it.okAction(); else this.adjust(1, v); }
  }
  dragTo(x) {
    const r = this.rects[this.drag]; if (!r) return; const it = r.it, tx = r.x + r.w * 0.5, tw = r.w * 0.5 - 20, f = clamp((x - tx) / tw, 0, 1);
    const val = clamp(Math.round((it.min + f * (it.max - it.min)) / it.step) * it.step, it.min, it.max); if (Math.abs(val - it.get()) > 1e-6) { it.set(+val.toFixed(3)); if (this.o.dragSfx !== false) Sound.sfx('star'); }
  }
  pointer(ev, v) {
    const hit = this.rects.findIndex(r => ev.x >= r.x && ev.x <= r.x + r.w && ev.y >= r.y && ev.y <= r.y + r.h && r.y + r.h > this.clipTop && r.y < this.clipBot);
    if (ev.type === 'move') {
      if (this.drag !== null) this.dragTo(ev.x);
      else if (ev.touch && this.touchY !== null && this.total > this.avail) { const dy = ev.y - this.touchY; if (Math.abs(dy) > 10) this.touchMoved = true; if (this.touchMoved) { this.manual = clamp((this.manual || this.scroll) - dy, 0, this.total - this.avail); this.touchY = ev.y; } }
      else if (!ev.touch && hit >= 0 && this.sel(v[hit]) && hit !== this.i) { this.i = hit; Sound.sfx('move'); }
    } else if (ev.type === 'down') {
      this.touchY = ev.y; this.touchMoved = false;
      if (hit >= 0 && this.sel(v[hit])) { this.i = hit; this.downIdx = hit; if (v[hit].type === 'slider') { this.drag = hit; this.dragTo(ev.x); } } else this.downIdx = -1;
    } else if (ev.type === 'up') {
      this.touchY = null; if (this.drag !== null) { this.drag = null; this.downIdx = -1; return; }
      if (hit >= 0 && hit === this.downIdx && !this.touchMoved && this.sel(v[hit])) { this.i = hit; this.activate(v); } this.downIdx = -1;
    }
  }
  render(c) {
    const v = this.layout(), o = this.o;
    if (o.title) label(c, o.title, this.cx, (this.rects[0] ? this.rects[0].y : 140) - 50, 38, '#ffd23f');
    c.save(); c.beginPath(); c.rect(0, this.clipTop - 4, L.w, this.clipBot - this.clipTop + 8); c.clip();
    this.rects.forEach((r, k) => { if (r.y + r.h < this.clipTop - 4 || r.y > this.clipBot + 4) return; this.drawItem(c, r, k === this.i, k); });
    c.restore();
    if (this.total > this.avail) { const f = this.scroll / (this.total - this.avail); c.fillStyle = 'rgba(255,255,255,0.25)'; rr(c, this.cx + this.rects[0].w / 2 + 8, this.clipTop + f * (this.avail - 50), 5, 50, 3); c.fill(); }
  }
  drawItem(c, r, focus, k) {
    const it = r.it, sc = Ease.outQuad(clamp((this.t - k * 0.025) / 0.18, 0, 1)), dis = it.disabled && it.disabled(), pr = this.press[k] || 0, text = typeof it.label === 'function' ? it.label() : it.label, col = it.col || '#3fa9ff'; if (sc <= 0) return;
    c.save(); c.translate(r.x + (1 - sc) * -24, r.y + pr * 2); c.globalAlpha = (dis ? 0.4 : 1) * sc; if (it.type === 'info') { label(c, text, r.w / 2, r.h / 2, 18, '#dfe5ec'); c.restore(); return; }
    keycap(c, 0, 0, r.w, r.h, focus, col); const ink = focus ? INK : '#eef1f5', st = focus ? 'none' : undefined, fs = r.h > 70 ? 25 : r.h > 54 ? 21 : 18, mid = r.h / 2 + 1;
    if (it.type === 'btn') { label(c, text, r.w / 2, mid, fs, focus ? INK : (it.col && it.col !== '#9aa4b2' ? it.col : '#eef1f5'), 'center', st); if (it.badge) { const b = typeof it.badge === 'function' ? it.badge() : it.badge; if (b) label(c, b, r.w - 40, 10, 13, '#ffc233'); } }
    else {
      label(c, text, 22, mid, fs - 1, ink, 'left', st);
      if (it.type === 'toggle') { const on = it.get(); c.fillStyle = on ? '#2fc874' : focus ? '#8e97a3' : '#3d444f'; rr(c, r.w - 72, mid - 12, 54, 24, 12); c.fill(); c.fillStyle = 'rgba(0,0,0,0.25)'; rr(c, r.w - 72, mid - 12, 54, 6, 6); c.fill(); const kx = on ? r.w - 31 : r.w - 59, g = c.createLinearGradient(0, mid - 10, 0, mid + 10); g.addColorStop(0, '#fff'); g.addColorStop(1, '#c4cad2'); c.fillStyle = g; c.beginPath(); c.arc(kx, mid, 10, 0, TAU); c.fill(); }
      else if (it.type === 'slider') { const f = (it.get() - it.min) / (it.max - it.min), tx = r.w * 0.5, tw = r.w * 0.5 - 24; c.fillStyle = focus ? '#9aa3af' : '#0c0e12'; rr(c, tx, mid - 3, tw, 6, 3); c.fill(); c.fillStyle = focus ? '#1677d6' : '#3fa9ff'; rr(c, tx, mid - 3, Math.max(6, tw * f), 6, 3); c.fill(); const g = c.createLinearGradient(0, mid - 10, 0, mid + 10); g.addColorStop(0, '#fff'); g.addColorStop(1, '#aab2bd'); c.fillStyle = g; c.beginPath(); c.arc(tx + tw * f, mid, 10, 0, TAU); c.fill(); c.lineWidth = 1; c.strokeStyle = 'rgba(0,0,0,0.35)'; c.stroke(); }
      else if (it.type === 'choice') { const o = it.options[it.get()]; label(c, String(typeof o === 'function' ? o() : o), r.w - 36, mid, fs - 2, focus ? '#0c5db0' : it.valCol ? it.valCol() : '#ffc233', 'right', st); c.fillStyle = ink; c.beginPath(); c.moveTo(r.w - 20, mid - 6); c.lineTo(r.w - 13, mid); c.lineTo(r.w - 20, mid + 6); c.fill(); }
    } c.restore();
  }
}
const backItem = (fn, txt = 'Back') => ({ type: 'btn', label: txt, action: fn, col: '#9aa4b2' });
/** a battler, photographed in the little 3D studio. The game asks for flat angles; here they turn into a three-quarter view */
function previewChar(c, fd, variant, x, y, r, t, o = {}) {
  const live = !!o.live, a = o.aim !== undefined ? o.aim : 0.3, yaw = Math.PI / 2 - Math.cos(a) * 0.62 + (live ? Math.sin(t * 0.9) * 0.22 : 0) + (o.turn || 0), team = Math.max(0, TEAM_COL.indexOf(o.col || TEAM_COL[0])), m = c.getTransform(); W3.portrait(c, fd, { live, accent: accentOf(fd, variant), team, hat: o.hat || 'none', aim: yaw, t, k: Math.abs(m.a) || 1, recoil: o.recoil || 0, moving: live ? o.moving || 0 : 0, walk: live ? o.walk || 0 : 0, mood: live ? (o.mood || { e: Math.sin(t * 1.3) > 0.96 ? 'blink' : 'normal', m: 'smile' }) : { e: 'normal', m: 'smile' }, bounce: o.bounce ? Math.max(0, -o.bounce / r) : 0, rot: o.rot || 0 }, x, y, r);
}
function panel(c, x, y, w, h, a = 0.72) { glass(c, x, y, w, h, a, 10); }
/* every menu sits in front of a live arena, thrown out of focus */
const Back = { m: null, t: 0, still: null, want: null, wt: 0,
  match() { if (!this.m) { const m = new MatchScene(); m.enter({ attract: true, kind: 'rounds', mode: 'attract', arena: randomArenaId(), limit: 9999, pickups: true, skin: Save.data.equip.skin, hazards: false, players: [{ fid: pick(BATTLERS).id, team: 0, diff: 'hard', persona: 'trickster', hat: pick(HATS).id }, { fid: pick(BATTLERS).id, team: 1, diff: 'hard', persona: 'rusher', hat: pick(HATS).id }] }); this.m = m; } return this.m; },
  tick(dt) { const m = this.match(); Sound.quiet = true; try { m.tick(dt); } finally { Sound.quiet = false; } m.shakeV.x = m.shakeV.y = 0; },
  draw(o) { const m = this.match(); this.t += Game.rdt; W3.sync(m, Game.al, Game.rdt, { slow: 1, info: m.boardInfo() }); W3.frame(m, Game.rdt, { mode: 'CINE', t: this.t, lift: o.lift }); W3.showSign(!!o.sign, L); W3.draw(Game.rdt, { post: o.post }); this.last = 'live'; },
  /** a real look at one arena, for the arena lists */
  arena(id, skin) { if (id !== this.want) { this.want = id; this.wt = 0; } else this.wt += Game.rdt; if (!this.still || (this.still.id !== id && this.wt > 0.16)) { const ar = new Arena(arenaById(id), skin); this.still = { id, arena: ar, fighters: [], humans: [], p1: null, items: [], pickups: [], bonus: [], targets: [], spEnts: [], decals: [], bullets: [], mods: {}, phase: 'play', time: 0, roundT: 99, attract: true, zone: null, kind: 'rounds', scores: [0, 0], mascot: { t: 0 }, limit: 5, waveN: 0, score: 0, boardInfo: MatchScene.prototype.boardInfo }; } const s = this.still; s.time += Game.rdt; s.arena.t += Game.rdt; W3.showSign(false, L); W3.sync(s, 1, Game.rdt, { info: s.boardInfo() }); W3.frame(s, Game.rdt, { mode: 'WIDE', top: 0.8 }); return s; } };
function sceneBg(c, t) { Back.draw({ post: { uBlur: 0.92, uDim: 0.42, uVig: 0.7 } }); }
function sceneTitle(c, text, t) { const k = Ease.outQuad(clamp(t / 0.25, 0, 1)), y = L.portrait ? 76 : 54; c.save(); c.globalAlpha = k; label(c, text, L.w / 2, y, 48, '#fff'); c.fillStyle = '#3fa9ff'; c.fillRect(L.w / 2 - 34 * k, y + 30, 34 * k, 3); c.fillStyle = '#ff3b4a'; c.fillRect(L.w / 2, y + 30, 34 * k, 3); c.restore(); }
function drawFxStage(c) { Game.fx.draw(c, false); c.save(); c.globalCompositeOperation = 'lighter'; Game.fx.draw(c, true); c.restore(); }
function randomArenaId() { return pick(ARENAS).id; }

/* ---------------- BOOT ---------------- */
class BootScene {
  enter() { this.t = 0; }
  frame(dt) { this.t += dt; if (this.t > 0.15) Game.go('title', null, true); }
  render(c) { c.fillStyle = '#07090c'; c.fillRect(0, 0, L.w, L.h); }
}

/* ---------------- MODES ---------------- */
class ModesScene {
  constructor() {
    const items = [
      { type: 'btn', label: () => 'Arena: ' + (Save.data.lastArena === 'random' ? 'Random' : arenaById(Save.data.lastArena).name), action: () => Game.go('arenas', { ret: 'modes' }), col: '#5fd0ff' },
      { type: 'choice', label: 'Bot Difficulty', options: DIFF_ORDER.map(d => DIFFS[d].lvl + ' - ' + DIFFS[d].name), valCol: () => DIFFS[diffNorm(Save.data.diff)].col, get: () => Math.max(0, DIFF_ORDER.indexOf(diffNorm(Save.data.diff))), set: v => { Save.data.diff = DIFF_ORDER[v]; Save.save(); } }
    ];
    MODES.forEach(m => items.push({ type: 'btn', label: m.name, action: () => Game.launch(m.id), mode: m }));
    items.push(backItem(() => Game.go('title')));
    this.menu = new Menu(items, { top: 128, w: 440, h: 46, gap: 6, onBack: () => Game.go('title') });
  }
  enter() { this.t = 0; this.menu.enter(); }
  frame(dt) { this.t += dt; this.menu.frame(dt); }
  render(c) {
    sceneBg(c, this.t); sceneTitle(c, 'MODES', this.t); this.menu.render(c);
    const it = this.menu.vis()[this.menu.i]; const d = it && it.mode ? it.mode.desc : (it && it.label && typeof it.label === 'function' && it.label().startsWith('Arena') ? 'Pick the arena used by modes (or Random).' : 'Applies to Quick Duel and Custom bots.');
    label(c, d, L.w / 2, 104, 15, '#dfe5ec'); drawFxStage(c);
  }
}

/* ---------------- ARENA SELECT ---------------- */
class ArenaScene {
  constructor() {
    const items = [{ type: 'btn', label: 'Random Arena', action: () => this.pickArena('random'), arena: 'random' }];
    ARENAS.forEach(a => items.push({ type: 'btn', label: a.name, action: () => this.pickArena(a.id), arena: a.id }));
    items.push(backItem(() => this.back()));
    this.menu = new Menu(items, { top: () => L.portrait ? 430 : 130, w: 340, h: 48, gap: 7, cx: () => L.portrait ? L.w / 2 : L.w * 0.3, onBack: () => this.back() }); this.cache = {};
  }
  enter(a) { this.args = a || { ret: 'modes' }; this.t = 0; this.menu.enter(); }
  back() { if (this.args.ret === 'results') Game.go('results', this.args.res, false, true); else Game.go('modes'); }
  pickArena(id) {
    if (this.args.ret === 'results') { Save.data.lastArena = id; Save.save(); Game.go('match', Object.assign({}, this.args.cfg, { arena: id === 'random' ? randomArenaId() : id, rematch: true })); }
    else { Save.data.lastArena = id; Save.save(); Game.go('modes'); }
  }
  frame(dt) { this.t += dt; this.menu.frame(dt); }
  render(c) {
    const it = this.menu.vis()[this.menu.i], id = it && it.arena && it.arena !== 'random' ? it.arena : null, P = L.portrait; if (id) this.lastId = id; Back.arena(this.lastId || 'crossfire', Save.data.equip.skin); const cam = W3.cam; if (!P) cam.setViewOffset(W3.cw, W3.ch, -W3.cw * 0.20, 0, W3.cw, W3.ch); else cam.setViewOffset(W3.cw, W3.ch, 0, W3.ch * 0.30, W3.cw, W3.ch); cam.updateMatrixWorld(); W3.draw(Game.rdt, { post: { uDim: id ? 0.95 : 0.4, uBlur: id ? 0 : 0.8 } }); cam.clearViewOffset();
    const g = P ? c.createLinearGradient(0, L.h * 0.36, 0, L.h * 0.52) : c.createLinearGradient(L.w * 0.30, 0, L.w * 0.56, 0); g.addColorStop(P ? 1 : 0, 'rgba(7,9,12,0.86)'); g.addColorStop(P ? 0 : 1, 'rgba(7,9,12,0)'); c.fillStyle = g; c.fillRect(0, 0, L.w, L.h); sceneTitle(c, this instanceof LevelSelectScene ? 'ALL LEVELS' : 'CHOOSE ARENA', this.t); this.menu.render(c);
    const cx = P ? L.w / 2 : L.w * 0.73, y = P ? 380 : L.h - 84; if (id) { const ar = arenaById(id); label(c, ar.name, cx, y, 46, '#fff'); label(c, blurbOf(ar), cx, y + 36, 16, '#dfe5ec'); } else if (it && it.arena === 'random') { label(c, 'RANDOM', cx, P ? 240 : L.h / 2 - 20, 90, '#fff'); label(c, 'A surprise every time', cx, P ? 300 : L.h / 2 + 44, 18, '#dfe5ec'); }
    drawFxStage(c);
  }
}

/* ---------------- TITLE: animated logo, big PLAY button and an icon tile grid sized for thumbs ---------------- */
const TILE_ICON = {
  trophy(c, s, t) { c.beginPath(); c.moveTo(-s * 0.5, -s * 0.5); c.lineTo(s * 0.5, -s * 0.5); c.lineTo(s * 0.35, s * 0.05); c.quadraticCurveTo(0, s * 0.3, -s * 0.35, s * 0.05); c.closePath(); c.fill(); c.fillRect(-s * 0.08, s * 0.15, s * 0.16, s * 0.25); c.fillRect(-s * 0.3, s * 0.38, s * 0.6, s * 0.12); c.lineWidth = s * 0.1; c.beginPath(); c.arc(-s * 0.5, -s * 0.25, s * 0.18, Math.PI / 2, Math.PI * 1.5); c.stroke(); c.beginPath(); c.arc(s * 0.5, -s * 0.25, s * 0.18, -Math.PI / 2, Math.PI / 2); c.stroke(); c.fillStyle = '#fff'; c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4); c.fillRect(-s * 0.3, -s * 0.42, s * 0.1, s * 0.3); c.globalAlpha = 1; },
  grid(c, s, t) { for (let i = 0; i < 4; i++) { const x = (i % 2 - 0.5) * s * 0.55, y = ((i / 2 | 0) - 0.5) * s * 0.55, k = 1 + 0.12 * Math.sin(t * 4 + i); rr(c, x - s * 0.22 * k, y - s * 0.22 * k, s * 0.44 * k, s * 0.44 * k, s * 0.08); c.fill(); } },
  person(c, s, t) { const b = Math.abs(Math.sin(t * 3)) * s * 0.08; c.beginPath(); c.arc(0, -s * 0.22 - b, s * 0.24, 0, TAU); c.fill(); rr(c, -s * 0.4, s * 0.08 - b, s * 0.8, s * 0.42, s * 0.2); c.fill(); },
  hat(c, s, t) { c.save(); c.rotate(Math.sin(t * 2.5) * 0.15); c.beginPath(); c.moveTo(0, -s * 0.55); c.lineTo(s * 0.32, s * 0.25); c.lineTo(-s * 0.32, s * 0.25); c.closePath(); c.fill(); c.fillRect(-s * 0.5, s * 0.22, s, s * 0.14); c.beginPath(); c.arc(0, -s * 0.55, s * 0.1, 0, TAU); c.fill(); c.restore(); },
  star(c, s, t) { c.save(); c.rotate(t * 0.8); c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, r = i % 2 ? s * 0.24 : s * 0.55; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.restore(); },
  gear(c, s, t) { c.save(); c.rotate(t * 1.2); c.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r = i % 2 ? s * 0.38 : s * 0.52; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(0, 0, s * 0.17, 0, TAU); c.fill(); c.restore(); },
  question(c, s, t) { c.save(); c.translate(0, Math.sin(t * 3) * s * 0.06); label(c, '?', 0, 0, s * 1.2, c.fillStyle); c.restore(); },
  heart(c, s, t) { const k = 1 + 0.1 * Math.max(0, Math.sin(t * 6)); c.save(); c.scale(k, k); c.beginPath(); c.moveTo(0, s * 0.45); c.bezierCurveTo(-s * 0.7, 0, -s * 0.45, -s * 0.55, 0, -s * 0.22); c.bezierCurveTo(s * 0.45, -s * 0.55, s * 0.7, 0, 0, s * 0.45); c.fill(); c.restore(); },
  target(c, s, t) { c.lineWidth = s * 0.1; for (const r of [0.5, 0.32]) { c.beginPath(); c.arc(0, 0, s * r, 0, TAU); c.stroke(); } c.beginPath(); c.arc(0, 0, s * 0.12, 0, TAU); c.fill(); const a = t * 2; c.beginPath(); c.moveTo(Math.cos(a) * s * 0.7, Math.sin(a) * s * 0.7); c.lineTo(Math.cos(a) * s * 0.15, Math.sin(a) * s * 0.15); c.stroke(); },
  unlock(c, s, t) { const o = Math.max(0, Math.sin(t * 2)) * s * 0.18; c.lineWidth = s * 0.12; c.beginPath(); c.arc(0, -s * 0.12 - o, s * 0.24, Math.PI, 0); c.lineTo(s * 0.24, -s * 0.02 - o); c.stroke(); rr(c, -s * 0.38, -s * 0.05, s * 0.76, s * 0.55, s * 0.1); c.fill(); },
  flag(c, s) { c.fillRect(-s * 0.52, -s * 0.55, s * 0.09, s * 1.1); const w = s * 0.24, h = s * 0.21, col = c.fillStyle; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { c.globalAlpha *= (i + j) % 2 ? 0.22 : 1; c.fillRect(-s * 0.40 + i * w, -s * 0.52 + j * h, w + 0.4, h + 0.4); if ((i + j) % 2) c.globalAlpha /= 0.22; } c.fillStyle = col; },
  play(c, s, t) { c.beginPath(); c.moveTo(-s * 0.3, -s * 0.42); c.lineTo(s * 0.45, 0); c.lineTo(-s * 0.3, s * 0.42); c.closePath(); c.fill(); }
};
class TileMenu {
  constructor(items) { this.items = items; this.i = 0; this.t = 0; this.rects = []; this.press = {}; this.downIdx = -1; }
  vis() { return this.items.filter(it => !(it.hidden && it.hidden())); }
  enter() { this.t = 0; const v = this.vis(); if (this.i >= v.length) this.i = 0; }
  layout(top) {
    const v = this.vis(), big = v.filter(it => it.big), small = v.filter(it => !it.big), P = L.portrait, pad = P ? 14 : 10, W = Math.min(L.w - 32, P ? 720 : 1040), cols = P ? 2 : Math.min(5, Math.ceil(small.length / 2)), x0 = L.w / 2 - W / 2, bh = P ? 104 : 72, th = P ? 92 : 62, rects = []; let y = top;
    const bw = (W - pad * (big.length - 1)) / Math.max(1, big.length); big.forEach((it, k) => rects.push({ it, x: x0 + k * (bw + pad), y, w: bw, h: bh })); if (big.length) y += bh + pad; const tw = (W - pad * (cols - 1)) / cols; small.forEach((it, k) => rects.push({ it, x: x0 + (k % cols) * (tw + pad), y: y + Math.floor(k / cols) * (th + pad), w: tw, h: th })); this.rects = rects; return rects;
  }
  frame(dt, top) {
    this.t += dt; const R = this.layout(top), n = Input.nav; for (const k in this.press) this.press[k] = Math.max(0, this.press[k] - dt * 5);
    if (!R.length) return; if (this.i >= R.length) this.i = 0;
    const mv = (dx, dy) => { const a = R[this.i], ax = a.x + a.w / 2, ay = a.y + a.h / 2; let best = -1, bs = 1e9;
      R.forEach((r, k) => { if (k === this.i) return; const bx = r.x + r.w / 2 - ax, by = r.y + r.h / 2 - ay, along = bx * dx + by * dy; if (along <= 5) return; const side = Math.abs(bx * dy + by * dx), s = along + side * 2.2 + (dx && side > 20 ? 600 : 0); if (s < bs) { bs = s; best = k; } });
      if (best >= 0) { this.i = best; Sound.sfx('move'); } };
    if (n.up) mv(0, -1); if (n.down) mv(0, 1); if (n.left) mv(-1, 0); if (n.right) mv(1, 0); if (n.ok) this.activate(this.i);
    for (const ev of Input.ptr) { const hit = R.findIndex(r => ev.x >= r.x && ev.x <= r.x + r.w && ev.y >= r.y && ev.y <= r.y + r.h);
      if (ev.type === 'move' && !ev.touch && hit >= 0 && hit !== this.i) { this.i = hit; Sound.sfx('move'); }
      else if (ev.type === 'down') { this.downIdx = hit; if (hit >= 0) { this.i = hit; this.press[hit] = 0.6; } }
      else if (ev.type === 'up') { if (hit >= 0 && hit === this.downIdx) this.activate(hit); this.downIdx = -1; } }
  }
  activate(k) { const r = this.rects[k]; if (!r) return; this.i = k; this.press[k] = 1; Sound.sfx('click'); Game.fx.burst(r.x + r.w / 2, r.y + r.h / 2, 14, r.it.col || '#ffd23f', 220, 0.5, 3.5, { add: true, shape: 4 }); Input.haptic(15); if (r.it.action) r.it.action(); }
  render(c) {
    this.rects.forEach((r, k) => {
      const it = r.it, focus = k === this.i, a = Ease.outQuad(clamp((this.t - 0.15 - k * 0.03) / 0.25, 0, 1)), col = it.col || '#3fa9ff', pr = this.press[k] || 0; if (a <= 0.01) return; c.save(); c.globalAlpha = a; c.translate(r.x, r.y + (1 - a) * 26 + pr * 2); keycap(c, 0, 0, r.w, r.h, focus, col, 9);
      const txt = typeof it.label === 'function' ? it.label() : it.label, ink = focus ? INK : '#f2f4f7', st = focus ? 'none' : undefined, isz = it.big ? r.h * 0.42 : r.h * 0.36, ix = it.big ? r.w / 2 - Math.min(150, r.w * 0.26) : r.h * 0.62; c.save(); c.translate(ix, r.h / 2); c.fillStyle = c.strokeStyle = focus ? INK : col; c.lineCap = 'round'; (TILE_ICON[it.icon] || TILE_ICON.star)(c, isz, 0.4); c.restore();
      if (it.big) { label(c, txt, r.w / 2 + 8, r.h / 2 + (it.sub ? -8 : 0), Math.min(42, r.w / (txt.length * 0.5)), ink, 'center', st); if (it.sub) label(c, it.sub, r.w / 2 + 8, r.h / 2 + 22, 14, focus ? '#3c4451' : '#b9c1cc', 'center', st); } else label(c, txt, r.h * 1.05, r.h / 2 + 1, Math.max(17, Math.min(22, r.w / 9)), ink, 'left', st);
      if (it.badge) { const b = typeof it.badge === 'function' ? it.badge() : it.badge; if (b) { c.font = `600 12px ${FONT}`; const w = c.measureText(b).width + 14; c.fillStyle = '#e0263a'; rr(c, r.w - w - 8, 7, w, 19, 4); c.fill(); label(c, b, r.w - w / 2 - 8, 17, 12, '#fff', 'center', 'none'); } } c.restore();
    });
  }
}
/* flat version of the sign, for the wipe between screens */
function drawPewLogo(c, x, y, t, size) { c.save(); c.font = `800 ${size * 1.5}px ${DISP}`; c.textBaseline = 'middle'; const a = 'PEW!', b = '-', d = 'PEW!', wa = c.measureText(a).width, wb = c.measureText(b).width + size * 0.3, wd = c.measureText(d).width, x0 = x - (wa + wb + wd) / 2; c.textAlign = 'left'; for (const [s, px, col] of [[a, x0, '#5db9ff'], [b, x0 + wa + size * 0.15, '#ffffff'], [d, x0 + wa + wb, '#ff5563']]) { glowOn(c, col, 22); c.fillStyle = col; c.fillText(s, px, y); glowOff(c); c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillText(s, px, y); } c.restore(); }
class TitleScene {
  constructor() {
    this.menu = new TileMenu([
      { big: true, icon: 'play', label: 'CONTINUE', sub: () => 'Tournament round ' + (Save.data.tourney.round + 1) + ' of 5', action: () => Game.tourneyContinue(), hidden: () => !Save.data.tourney.active, col: '#4cf29a' },
      { big: true, icon: 'play', label: 'PLAY', sub: 'Quick match', action: () => Game.startQuick(), col: '#ffd23f' },
      { big: true, icon: 'flag', label: 'RACING', sub: '10 courses, 3 levels', action: () => Game.go('race'), col: '#ff5a6a' },
      { big: true, icon: 'person', label: '2 PLAYERS', sub: 'Two controllers connected', action: () => Game.go('two'), hidden: () => Input.connectedPads().length < 2, col: '#ff5a6a' },
      { icon: 'target', label: 'Training', action: () => Game.launch('training'), hidden: () => Save.data.tutorialDone, badge: 'NEW!', col: '#4cf29a' },
      { icon: 'trophy', label: 'Tournament', action: () => Game.tourneyStart(), col: '#ffd23f' },
      { icon: 'grid', label: 'Modes', action: () => Game.go('modes'), col: '#5fd0ff' },
      { icon: 'unlock', label: 'All Levels', action: () => Game.go('levels'), col: '#b388ff', badge: () => Save.data.settings.allUnlocked ? '' : 'NEW' },
      { icon: 'person', label: 'Battlers', action: () => Game.go('fighters'), col: '#ff9f43', badge: () => Save.data.seenBattlers ? '' : '106' },
      { icon: 'hat', label: 'Wardrobe', action: () => Game.go('wardrobe'), col: '#ff7ac8' },
      { icon: 'star', label: 'Profile', action: () => Game.go('profile'), col: '#ffd23f' },
      { icon: 'gear', label: 'Settings', action: () => Game.go('settings', { back: 'title' }), col: '#9fe8ff' },
      { icon: 'question', label: 'How to Play', action: () => Game.go('howto'), col: '#4cf29a' },
      { icon: 'heart', label: 'Credits', action: () => Game.go('credits'), col: '#ff5a6a' }
    ]);
    this.logoTaps = 0; this.pews = [];
  }
  layoutTop() { const v = this.menu.vis(), n = v.filter(it => !it.big).length, P = L.portrait, h = (P ? 118 : 82) + Math.ceil(n / (P ? 2 : Math.min(5, Math.ceil(n / 2)))) * (P ? 106 : 72); return L.h - h - (P ? 54 : 36) - L.safe.b / L.s; }
  logoY() { return L.h * 0.2; }
  enter() { this.t = 0; Back.match(); this.bg = Back.m; Input.touchMode = false; this.menu.enter(); Sound.play('menu'); }
  exit() { }
  frame(dt) {
    const two = Input.connectedPads().length > 1; if (two && !this.two) { const i = this.menu.vis().findIndex(it => it.label === '2 PLAYERS'); if (i >= 0) this.menu.i = i; Game.toast('2 controllers connected', 'Pick 2 PLAYERS to play together', '#ff5a6a'); } this.two = two; this.t += dt; this.menu.frame(dt, this.layoutTop());
    for (const ev of Input.ptr) if (ev.type === 'down' && ev.y < this.layoutTop() - 20 && Math.abs(ev.x - L.w / 2) < 420 && ev.y < L.h * 0.42) { this.logoTaps++; W3.zapSign(); Sound.sfx('shot', 1.2); if (this.logoTaps >= 7) { this.logoTaps = 0; Game.toggleSqueak(); } }
  }
  render(c, al) {
    Back.draw({ sign: true, lift: L.portrait ? 0.2 : -0.35 }); const top = this.layoutTop(), g = c.createLinearGradient(0, top - 150, 0, L.h); g.addColorStop(0, 'rgba(6,8,11,0)'); g.addColorStop(0.45, 'rgba(6,8,11,0.55)'); g.addColorStop(1, 'rgba(6,8,11,0.86)'); c.fillStyle = g; c.fillRect(0, top - 150, L.w, L.h - top + 150); this.menu.render(c);
    const y = L.h - 14 - L.safe.b / L.s; label(c, 'v' + VERSION + (Save.memOnly ? '  (progress not saved)' : ''), 14 + L.safe.l / L.s, y, 12, '#9aa4b2', 'left'); if (!Input.coarse) label(c, Input.prompt('ok') + ' select     ' + Input.prompt('back') + ' back     M mute', L.w - 14, y, 12, '#9aa4b2', 'right'); label(c, 'Produced by Jack Orville Rose Jr', L.w / 2, y, 13, '#dfe5ec'); drawFxStage(c);
  }
}

/* ---------------- BATTLER SELECT: all 106 battlers in a scrollable grid with a live detail panel ---------------- */
class BattlerScene {
  constructor() { this.t = 0; this.sel = 0; this.scroll = 0; this.drag = null; this.btns = []; this.cards = []; }
  enter(a) { this.ret = a && a.ret || 'title'; this.t = 0; this.sel = Math.max(0, BATTLERS.findIndex(b => b.id === Save.data.equip.fighter)); this.keepVisible = true; this.flash = 0; if (!Save.data.seenBattlers) { Save.data.seenBattlers = true; Save.save(); } }
  geom() {
    const P = L.portrait, top = P ? 640 : 124, gx = P ? 20 : 20, gw = P ? L.w - 40 : L.w * 0.58 - 30, cw = P ? 172 : 128, cols = Math.max(2, Math.floor((gw + 10) / (cw + 10))), ch = P ? 176 : 132;
    return { P, top, gx, gw, cw: (gw - (cols - 1) * 10) / cols, ch, cols, bottom: L.h - (P ? 20 : 16) - L.safe.b / L.s };
  }
  equip() { const b = BATTLERS[this.sel]; Save.data.equip.fighter = b.id; if (!b.original) Save.data.equip.variant = 0; Save.save(); Sound.sfx('ding'); this.flash = 1; Game.fx.confetti(this.detailX(), 260, 24, 300); Game.toast(b.name + ' equipped!', b.wkName + '  +  ' + SPECIALS[b.special].name, '#4cf29a'); }
  detailX() { return L.portrait ? L.w / 2 : L.w * 0.79; }
  select(i, sound) { i = clamp(i, 0, BATTLERS.length - 1); if (i === this.sel) return; this.sel = i; this.keepVisible = true; if (sound) Sound.pew(BATTLERS[i].pew, true); else Sound.sfx('move'); }
  frame(dt) {
    this.t += dt; this.flash = Math.max(0, this.flash - dt * 2); const g = this.geom(), n = Input.nav, rows = Math.ceil(BATTLERS.length / g.cols), total = rows * (g.ch + 10), view = g.bottom - g.top, maxS = Math.max(0, total - view);
    if (n.left) this.select(this.sel - 1, true); if (n.right) this.select(this.sel + 1, true); if (n.up) this.select(this.sel - g.cols, true); if (n.down) this.select(this.sel + g.cols, true);
    if (n.ok) this.equip(); if (n.back) { Sound.sfx('back'); Game.go(this.ret); }
    if (this.keepVisible) { const r = Math.floor(this.sel / g.cols), y = r * (g.ch + 10); if (y < this.scroll) this.scroll = y; if (y + g.ch > this.scroll + view) this.scroll = y + g.ch - view; this.keepVisible = false; }
    for (const ev of Input.ptr) {
      if (ev.type === 'down') this.drag = { y: ev.y, s: this.scroll, moved: false, x: ev.x };
      else if (ev.type === 'move' && this.drag && (ev.touch || Input.mouse.down)) { const dy = ev.y - this.drag.y; if (Math.abs(dy) > 10) this.drag.moved = true; if (this.drag.moved) this.scroll = this.drag.s - dy; }
      else if (ev.type === 'up') { const d = this.drag; this.drag = null; if (d && d.moved) continue;
        const b = this.btns.find(b => ev.x > b.x && ev.x < b.x + b.w && ev.y > b.y && ev.y < b.y + b.h); if (b) { Sound.sfx('click'); b.fn(); continue; }
        const c = this.cards.find(c => ev.x > c.x && ev.x < c.x + c.w && ev.y > c.y && ev.y < c.y + c.h && ev.y > g.top && ev.y < g.bottom); if (c) { if (c.i === this.sel) this.equip(); else this.select(c.i, true); } }
    }
    if (Input.wheel) { this.scroll += Input.wheel; }
    this.scroll = clamp(this.scroll, 0, maxS); this.maxS = maxS;
  }
  render(c) {
    sceneBg(c, this.t); sceneTitle(c, 'BATTLERS', this.t); const g = this.geom(), eq = Save.data.equip.fighter; this.cards = [];
    label(c, BATTLERS.length + ' battlers  -  tap to preview, tap again (or ' + Input.prompt('ok') + ') to equip', L.w / 2, L.portrait ? 116 : 112, 13, '#9aa4b2');
    c.save(); c.beginPath(); c.rect(0, g.top - 4, L.portrait ? L.w : L.w * 0.6, g.bottom - g.top + 8); c.clip();
    BATTLERS.forEach((b, i) => {
      const col = i % g.cols, row = Math.floor(i / g.cols), x = g.gx + col * (g.cw + 10), y = g.top + row * (g.ch + 10) - this.scroll;
      if (y + g.ch < g.top - 4 || y > g.bottom + 4) return; this.cards.push({ i, x, y, w: g.cw, h: g.ch });
      const on = i === this.sel, mine = b.id === eq, pop = Ease.outBack(clamp((this.t - 0.1 - Math.min(row, 6) * 0.04) / 0.3, 0, 1));
      c.save(); c.translate(x + g.cw / 2, y + g.ch / 2); c.globalAlpha = clamp(pop, 0, 1);
      keycap(c, -g.cw / 2, -g.ch / 2, g.cw, g.ch, on, mine ? '#36d07f' : 'rgba(0,0,0,0)', 8);
      previewChar(c, b, 0, 0, -g.ch * 0.08, g.ch * 0.205, this.t + i * 0.3, { col: TEAM_COL[0], aim: on ? Math.sin(this.t * 2) * 0.6 : 0.4, walk: on ? this.t * 110 : 0, moving: on ? 0.7 : 0, recoil: on && Math.sin(this.t * 6) > 0.9 ? 1 : 0, noShadow: true });
      label(c, b.name, 0, g.ch * 0.29, Math.min(16, g.cw / 8), on ? INK : '#fff', 'center', on ? 'none' : undefined); label(c, b.wkName, 0, g.ch * 0.41, 11, on ? '#0c5db0' : '#aab4c0', 'center', 'none');
      if (b.original) { c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(-g.cw / 2 + 12, -g.ch / 2 + 12, 4, 0, TAU); c.fill(); }
      if (mine) label(c, 'ON', g.cw / 2 - 16, -g.ch / 2 + 13, 12, on ? '#0b8a45' : '#4cf29a', 'center', 'none');
      c.restore();
    });
    c.restore();
    if (this.maxS > 0) { const view = g.bottom - g.top, f = this.scroll / this.maxS; c.fillStyle = 'rgba(255,255,255,0.25)'; rr(c, g.gx + g.gw + 6, g.top + f * (view - 60), 5, 60, 3); c.fill(); }
    this.drawDetail(c, g); drawFxStage(c);
  }
  drawDetail(c, g) {
    const b = BATTLERS[this.sel], P = g.P, w = P ? L.w - 40 : L.w * 0.4 - 20, x = P ? 20 : L.w * 0.6, y = P ? 136 : 124, h = P ? 490 : g.bottom - 124; panel(c, x, y, w, h);
    const cx = P ? x + 120 : x + w / 2, cy = P ? y + 120 : y + 92, rad = P ? 56 : 50, sh = Math.sin(this.t * 3) > 0.7;
    previewChar(c, b, 0, cx, cy, rad * 1.12, this.t, { live: true, col: TEAM_COL[0], aim: Math.sin(this.t * 1.3) * 0.5, walk: this.t * 120, moving: 0.8, recoil: sh ? 1 : 0, sq: this.flash * 0.3 });
    const tx = P ? x + 250 : x + 20, ty = P ? y + 40 : y + 178, al = 'left', lw = P ? w - 270 : w - 40;
    label(c, b.name, P ? tx : x + w / 2, P ? ty : y + 160, 24, '#ffd23f', P ? al : 'center');
    const rows = [['Class', b.cls.toUpperCase() + ' - ' + b.hull + ' hull'], ['Weapon', b.wkName + (WEAPON_KINDS[b.wk] ? ': ' + WEAPON_KINDS[b.wk].desc : '')], ['Special', SPECIALS[b.special].name + ': ' + SPECIALS[b.special].desc], ['Combo perk', COMBO_PERKS[b.perk].name + ': ' + COMBO_PERKS[b.perk].desc], ['Style', b.idle + ' idle, ' + b.thrust + ' thrusters']];
    let yy = P ? ty + 34 : ty + 20; for (const [k, v] of rows) { label(c, k, tx, yy, 12, '#9aa4b2', al); label(c, v.length > 46 ? v.slice(0, 45) + '...' : v, tx, yy + 16, 13, '#fff', al); yy += 38; }
    const dps = b.dmg * b.pellets / b.fireInt * (b.wk === 'burst' ? 3 : 1) * (b.wk === 'twin' ? 2 : 1), range = b.bSpeed * b.life;
    const bars = [['HEALTH', b.hp / 150], ['SPEED', b.speed / 310], ['DAMAGE', dps / 80], ['RANGE', range / 1400], ['DASH', 1.25 / b.dashCd]];
    const bx = P ? x + 20 : x + 20, bw = P ? w - 40 : w - 40; yy = P ? y + 260 : yy + 6;
    for (const [k, v] of bars) { label(c, k, bx, yy, 11, '#9aa4b2', 'left'); c.fillStyle = 'rgba(255,255,255,0.1)'; rr(c, bx + 80, yy - 5, bw - 80, 10, 5); c.fill(); c.fillStyle = '#ffd23f'; rr(c, bx + 80, yy - 5, (bw - 80) * clamp(v, 0.05, 1), 10, 5); c.fill(); yy += 20; }
    this.btns = []; const eq = Save.data.equip.fighter === b.id, by = P ? y + h - 64 : y + h - 70, bh = P ? 52 : 48;
    const btn = (bx2, bw2, txt, col, fn) => { this.btns.push({ x: bx2, y: by, w: bw2, h: bh, fn }); keycap(c, bx2, by, bw2, bh, false, col, 8); label(c, txt, bx2 + bw2 / 2 + 4, by + bh / 2 + 1, 18, col === '#9aa4b2' ? '#eef1f5' : col); };
    const half = (w - 50) / 3;
    btn(x + 15, half, 'Back', '#9aa4b2', () => Game.go(this.ret));
    btn(x + 25 + half, half, 'Test Pew', '#b388ff', () => Sound.pew(b.pew, true));
    btn(x + 35 + half * 2, half, eq ? 'Equipped' : 'Choose', eq ? '#4cf29a' : '#ffd23f', () => this.equip());
    if (b.original) label(c, 'Original fighter: extra paint jobs in Wardrobe', x + w / 2, by - 14, 11, '#9aa4b2');
  }
}

/* ---------------- ALL LEVELS (All Unlocked Mode) ---------------- */
class LevelSelectScene extends ArenaScene {
  constructor() {
    super();
    const items = [
      { type: 'toggle', label: 'All Unlocked Mode', get: () => !!Save.data.settings.allUnlocked, set: v => { Save.data.settings.allUnlocked = v; Save.save(); } },
      { type: 'choice', label: 'Difficulty', options: DIFF_ORDER.map(d => DIFFS[d].lvl + ' - ' + DIFFS[d].name), valCol: () => DIFFS[diffNorm(Save.data.diff)].col, get: () => Math.max(0, DIFF_ORDER.indexOf(diffNorm(Save.data.diff))), set: v => { Save.data.diff = DIFF_ORDER[v]; Save.save(); } }
    ];
    TOURNEY.forEach((R, i) => items.push({ type: 'btn', label: 'Tournament ' + (i + 1) + ': ' + R.name, action: () => this.playTourney(i), arena: R.arena, tour: i, col: R.boss ? '#ff5a6a' : '#ffd23f' }));
    ARENAS.forEach(a => items.push({ type: 'btn', label: a.name, action: () => this.playArena(a.id), arena: a.id }));
    items.push(backItem(() => Game.go('title')));
    this.menu = new Menu(items, { top: () => L.portrait ? 430 : 130, w: 380, h: 48, gap: 7, cx: () => L.portrait ? L.w / 2 : L.w * 0.3, onBack: () => Game.go('title'), dragSfx: false });
  }
  enter(a) { this.args = { ret: 'title' }; this.t = 0; this.menu.enter(); if (!Save.data.settings.allUnlocked) { Save.data.settings.allUnlocked = true; Save.save(); Game.toast('ALL UNLOCKED MODE: ON', 'Every level, colour, hat, trail and skin is available', '#b388ff'); } }
  playTourney(i) { const cfg = Game.tourneyCfg(i); cfg.mode = 'quick'; delete cfg.tourneyRound; cfg.players[1].diff = diffNorm(Save.data.diff); Game.go('match', cfg); }
  playArena(id) { Save.data.lastArena = id; Save.save(); Game.go('match', { kind: 'rounds', mode: 'quick', arena: id, limit: 5, players: [Game.me(), Game.bot(1, diffNorm(Save.data.diff))] }); }
  render(c) {
    super.render(c);
    const it = this.menu.vis()[this.menu.i];
    if (it && !it.arena) { const pw = L.portrait ? L.w - 60 : 520, ph = pw * WH / WW, px = L.portrait ? 30 : L.w * 0.66 - pw / 2, py = L.portrait ? 110 : L.h / 2 - ph / 2 - 20; label(c, (TOURNEY.length + ARENAS.length) + ' LEVELS', px + pw / 2, py + ph / 2 - 30, 44, '#b388ff'); label(c, 'Pick any tournament round or arena below.', px + pw / 2, py + ph / 2 + 14, 16, '#dfe5ec'); label(c, 'Bots use the difficulty chosen above.', px + pw / 2, py + ph / 2 + 38, 16, '#dfe5ec'); }
    if (it && it.tour !== undefined) { const R = TOURNEY[it.tour]; label(c, 'Rival: ' + R.rival + (R.boss ? '  (BOSS)' : ''), L.portrait ? L.w / 2 : L.w * 0.66, L.portrait ? 80 : 96, 18, R.boss ? '#ff5a6a' : '#4cf29a'); }
    c.fillStyle = 'rgba(0,0,0,0)';
  }
}

/* ---------------- FIGHTER SELECT ---------------- */
class FighterScene {
  constructor() {
    const self = this; this.idx = 0; this.var = 0; this.pose = 0;
    this.menu = new Menu([
      { type: 'choice', label: 'Fighter', options: FIGHTERS.map(f => f.name), get: () => this.idx, set: v => { this.idx = v; this.var = Save.data.equip.fighter === FIGHTERS[v].id ? Save.data.equip.variant : 0; } },
      { type: 'choice', label: 'Color', options: [0, 1, 2, 3].map(i => () => 'Variant ' + (i + 1) + (this.owned(i) ? '' : '  (' + VARIANT_COST + ' stars)')), get: () => this.var, set: v => { this.var = v; }, okAction: () => this.buyVar() },
      { type: 'btn', label: () => Save.data.equip.fighter === FIGHTERS[this.idx].id && Save.data.equip.variant === this.var ? 'Equipped!' : 'Choose ' + FIGHTERS[this.idx].name, action: () => this.choose(), col: '#4cf29a' },
      backItem(() => Game.go('title'))
    ], { top: () => L.portrait ? 640 : 470, w: 420, h: 46, gap: 6, onBack: () => Game.go('title') });
  }
  owned(v) { return !!Save.data.settings.allUnlocked || Save.data.unlocked.variants.includes(FIGHTERS[this.idx].id + ':' + v); }
  buyVar() { const k = FIGHTERS[this.idx].id + ':' + this.var; if (this.owned(this.var)) { this.choose(); return; } if (Save.data.stars >= VARIANT_COST) { Save.data.stars -= VARIANT_COST; Save.data.unlocked.variants.push(k); Save.save(); Sound.sfx('ding'); this.choose(); } else { Sound.sfx('back'); Game.toast('Not enough stars', VARIANT_COST + ' needed', '#ff5a6a'); } }
  choose() { if (!this.owned(this.var)) { this.buyVar(); return; } const f = FIGHTERS[this.idx]; Save.data.equip.fighter = f.id; Save.data.equip.variant = this.var; Save.save(); this.pose = 1.1; Sound.sfx('win'); Game.fx.confetti(L.w / 2, 300, 24, 300); }
  enter() { this.t = 0; this.idx = Math.max(0, FIGHTERS.findIndex(f => f.id === Save.data.equip.fighter)); this.var = Save.data.equip.variant; this.menu.enter(); }
  frame(dt) { this.t += dt; if (this.pose > 0) this.pose -= dt; this.menu.frame(dt); }
  render(c) {
    sceneBg(c, this.t); sceneTitle(c, 'FIGHTERS', this.t); const f = FIGHTERS[this.idx], cx = L.portrait ? L.w / 2 : L.w * 0.3, cy = L.portrait ? 270 : 270;
    const p = this.pose > 0; previewChar(c, f, this.var, cx, cy - (p ? Math.abs(Math.sin(this.t * 12)) * 30 : 0), 74, this.t, { live: true, walk: this.t * 110, moving: p ? 0 : 0.6, recoil: Math.max(0, Math.sin(this.t * 2.2)) > 0.97 ? 1 : 0, mood: p ? { e: 'happy', m: 'smile' } : undefined, rot: p ? Math.sin(this.t * 14) * 0.3 : 0, aim: p ? this.t * 6 : undefined });
    label(c, f.name, cx, cy + 128, 30, accentOf(f, this.var)); label(c, f.bio, cx, cy + 158, 15, '#dfe5ec');
    // stats chart
    const sx = L.portrait ? 40 : L.w * 0.58, sy = L.portrait ? 440 : 150, sw = L.portrait ? L.w - 80 : Math.min(420, L.w * 0.36); panel(c, sx - 14, sy - 14, sw + 28, 300);
    const st = [['HEALTH', f.hp / 150], ['SPEED', f.speed / 310], ['FIRE RATE', (1 / f.fireInt * f.pellets * f.dmg) / 45], ['DASH', 1.3 / f.dashCd], ['ACCURACY', 1 - f.spread * 4.5], ['RANGE', f.bSpeed * f.life / 1000]];
    st.forEach((s, i) => { const y = sy + 12 + i * 34; label(c, s[0], sx, y, 14, '#9aa4b2', 'left'); c.fillStyle = 'rgba(0,0,0,0.5)'; rr(c, sx + 112, y - 8, sw - 112, 16, 8); c.fill(); c.fillStyle = accentOf(f, this.var); rr(c, sx + 112, y - 8, Math.max(10, (sw - 112) * clamp(s[1], 0.08, 1) * Ease.outBack(clamp((this.t - i * 0.05) / 0.4, 0, 1))), 16, 8); c.fill(); });
    label(c, 'PERK: ' + f.perk, sx, sy + 224, 15, '#4cf29a', 'left'); label(c, 'WEAKNESS: ' + f.weak, sx, sy + 252, 15, '#ff9f9f', 'left');
    this.menu.render(c); drawFxStage(c);
  }
}

/* ---------------- WARDROBE ---------------- */
class WardrobeScene {
  constructor() {
    const mk = (label, list, key, ukey) => ({
      type: 'choice', label, options: list.map((h, i) => () => h.name + ((Save.data.unlocked[ukey].includes(h.id) || Save.data.settings.allUnlocked) ? (Save.data.equip[key] === h.id ? '  (on)' : '') : '  (' + h.cost + ' stars)')),
      get: () => this.sel[key], set: v => { this.sel[key] = v; }, okAction: () => this.use(key, list, ukey)
    });
    this.sel = { hat: 0, trail: 0, skin: 0 };
    this.menu = new Menu([mk('Hat', HATS, 'hat', 'hats'), mk('Trail', TRAILS, 'trail', 'trails'), mk('Arena Skin', Object.keys(SKINS).map(k => Object.assign({ id: k }, SKINS[k])), 'skin', 'skins'), { type: 'btn', label: 'Original Fighter Paint Jobs', action: () => Game.go('paint'), col: '#ff9f43' }, backItem(() => Game.go('title'))], { top: () => L.portrait ? 560 : 400, w: 520, h: 50, gap: 8, onBack: () => Game.go('title') });
  }
  use(key, list, ukey) {
    const it = list[this.sel[key]], u = Save.data.unlocked[ukey];
    if (!u.includes(it.id) && Save.data.settings.allUnlocked) u.push(it.id);
    if (!u.includes(it.id)) { if (Save.data.stars >= it.cost) { Save.data.stars -= it.cost; u.push(it.id); Sound.sfx('ding'); Game.fx.confetti(L.w / 2, 260, 30, 320); } else { Sound.sfx('back'); Game.toast('Not enough stars', it.cost + ' needed. Play matches to earn more!', '#ff5a6a'); return; } }
    Save.data.equip[key] = it.id; Save.save(); Sound.sfx('pickup');
  }
  enter() { this.t = 0; const e = Save.data.equip; this.sel.hat = Math.max(0, HATS.findIndex(h => h.id === e.hat)); this.sel.trail = Math.max(0, TRAILS.findIndex(h => h.id === e.trail)); this.sel.skin = Math.max(0, Object.keys(SKINS).indexOf(e.skin)); this.menu.enter(); }
  frame(dt) { this.t += dt; this.menu.frame(dt); }
  render(c) {
    sceneBg(c, this.t); sceneTitle(c, 'WARDROBE', this.t); const f = fighterById(Save.data.equip.fighter), cx = L.w / 2, cy = L.portrait ? 280 : 230, sk = Object.values(SKINS)[this.sel.skin];
    panel(c, cx - 170, cy - 110, 340, 218); c.fillStyle = sk.edge; c.fillRect(cx - 150, cy + 94, 300, 4);
    const tr = TRAILS[this.sel.trail].id; for (let i = 0; i < 14; i++) { const x = cx - 130 + i * 9, y = cy + 60 + Math.sin(i * 0.5 + this.t * 3) * 5; if (tr === 'rainbow') c.fillStyle = hslc(i * 25 + this.t * 100, 100, 60, i / 14); else if (tr === 'sparks') c.fillStyle = `rgba(255,210,63,${i / 14})`; else if (tr === 'bubbles') c.fillStyle = `rgba(159,232,255,${i / 14})`; else continue; c.beginPath(); c.arc(x, y, 3 + i * 0.25, 0, TAU); c.fill(); }
    previewChar(c, f, Save.data.equip.variant, cx, cy, 56, this.t, { live: true, hat: HATS[this.sel.hat].id }); label(c, 'Stars: ' + Save.data.stars, cx, cy + 130, 22, '#ffd23f');
    this.menu.render(c); drawFxStage(c);
  }
}

/* ---------------- PROFILE ---------------- */
class ProfileScene {
  constructor() { this.menu = new Menu([backItem(() => Game.go('title'))], { top: () => L.h - 80, w: 300, h: 48, onBack: () => Game.go('title'), center: false }); }
  enter() { this.t = 0; this.menu.enter(); }
  frame(dt) { this.t += dt; this.menu.frame(dt); }
  render(c) {
    sceneBg(c, this.t); sceneTitle(c, 'PROFILE', this.t); const s = Save.data.stats, w = Math.min(L.w - 40, 760), x = L.w / 2 - w / 2;
    panel(c, x, 110, w, 230); const rows = [['Best combo', 'x' + (s.bestCombo || 0)], ['Animations seen', animSeenCount() + '/' + ANIM_COUNT], ['Matches', s.matches], ['Wins', s.wins], ['Kills', s.kills], ['Accuracy', s.shots ? Math.round(s.hits / s.shots * 100) + '%' : '-'], ['Dashes', s.dashes], ['Best streak', s.bestStreak], ['Stars', Save.data.stars], ['Play time', Math.round(s.playSeconds / 60) + ' min']];
    rows.forEach((r, i) => { const col = i % 2, row = (i / 2) | 0, xx = x + 24 + col * (w / 2), yy = 140 + row * 40; label(c, r[0], xx, yy, 17, '#9aa4b2', 'left'); label(c, String(r[1]), xx + w / 2 - 50, yy, 20, '#fff', 'right'); });
    const got = ACHIEVEMENTS.filter(a => Save.data.ach[a.id]).length; label(c, 'ACHIEVEMENTS  ' + got + '/' + ACHIEVEMENTS.length, L.w / 2, 368, 22, '#ffd23f');
    const colw = L.portrait ? w : w / 3, perCol = L.portrait ? 15 : 5;
    ACHIEVEMENTS.forEach((a, i) => { const col = L.portrait ? 0 : (i / perCol | 0), row = i % perCol, xx = x + col * colw, yy = 404 + row * (L.portrait ? 40 : 48), ok = Save.data.ach[a.id]; c.fillStyle = 'rgba(8,10,14,0.72)'; rr(c, xx, yy - 18, colw - 10, L.portrait ? 36 : 46, 6); c.fill(); c.globalAlpha = ok ? 1 : 0.78; c.fillStyle = ok ? 'rgba(76,242,154,0.18)' : 'rgba(255,255,255,0.04)'; rr(c, xx, yy - 18, colw - 10, L.portrait ? 36 : 46, 10); c.fill(); label(c, (ok ? '* ' : '? ') + a.name, xx + 10, yy - 4, 15, ok ? '#4cf29a' : '#dfe5ec', 'left'); if (!L.portrait) label(c, a.desc, xx + 10, yy + 14, 11, '#9aa4b2', 'left'); c.globalAlpha = 1; });
    this.menu.render(c); drawFxStage(c);
  }
}

/* ---------------- SETTINGS ---------------- */
class SettingsScene {
  constructor() {
    const S = () => Save.data.settings, sv = () => Save.save();
    const tog = (label, key, f) => ({ type: 'toggle', label, get: () => S()[key], set: v => { S()[key] = v; sv(); if (f) f(); } });
    const sl = (label, key, min, max, step, f) => ({ type: 'slider', label, min, max, step, get: () => S()[key], set: v => { S()[key] = v; sv(); if (f) f(); } });
    this.menu = new Menu([
      sl('Music Volume', 'music', 0, 1, 0.05, () => Sound.applyVol()), sl('SFX Volume', 'sfx', 0, 1, 0.05, () => { Sound.applyVol(); Sound.sfx('pickup'); }),
      tog('Mute (M)', 'mute', () => Sound.applyVol()),
      { type: 'choice', label: 'Quality', options: ['Performance', 'Balanced', 'Ultra'], get: () => S().quality, set: v => { S().quality = v; sv(); Game.applyQuality(true); } },
      { type: 'choice', label: 'Resolution', options: [() => 'Auto  ' + W3.px.join(' x '), '1080p', '1440p', '4K  3840 x 2160'], get: () => Math.max(0, ['auto', '1080', '1440', '4k'].indexOf(S().res)), set: v => { S().res = ['auto', '1080', '1440', '4k'][v]; sv(); W3.res = S().res; W3.scale = 1; W3.applySize(); } },
      { type: 'choice', label: 'Camera', options: ['Action', 'Wide', 'Close', 'Chase'], get: () => CAMS.indexOf(CAM), set: v => { CAM = CAMS[v]; try { localStorage.setItem('pew4k-cam', CAM); } catch (e) { } } },
      tog('Reduce Silliness', 'silly'), tog('Narrator Subtitles', 'subtitles'), tog('Team Shapes (colorblind)', 'shapes'),
      sl('Text Size', 'textSize', 0.8, 1.4, 0.1), tog('Hold to Fire (off = tap to toggle)', 'holdFire'), tog('Auto-fire when aiming (touch)', 'autoFire'),
      tog('Gamepad Rumble', 'rumble'), tog('Touch Haptics', 'haptics'), sl('Touch Control Size', 'touchSize', 0.7, 1.5, 0.1), sl('Touch Opacity', 'touchAlpha', 0.2, 1, 0.1),
      tog('All Unlocked Mode', 'allUnlocked'),
      sl('Screen Shake', 'shake', 0, 1.5, 0.25), tog('Aim Laser', 'laser'), tog('Crosshair (mouse)', 'crosshair'), tog('Bloom & Lights', 'bloom', () => { W3.noBloom = !S().bloom; }), tog('Screen Flashes', 'flashes'), tog('Show FPS', 'showFps'),
      { type: 'btn', label: 'Remap Keyboard', action: () => Game.go('controls') },
      { type: 'btn', label: 'Go Fullscreen', action: () => Game.fullscreen(), hidden: () => !(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen) },
      backItem(() => Game.go('title'))
    ], { top: 110, w: 560, h: 44, gap: 6, onBack: () => Game.go('title'), dragSfx: false });
  }
  enter() { this.t = 0; this.menu.enter(); }
  frame(dt) { this.t += dt; this.menu.frame(dt); }
  render(c) { sceneBg(c, this.t); sceneTitle(c, 'SETTINGS', this.t); this.menu.render(c); drawFxStage(c); }
}
class ControlsScene {
  constructor() {
    this.wait = null; const acts = [['up', 'Move Up'], ['down', 'Move Down'], ['left', 'Move Left'], ['right', 'Move Right'], ['fire', 'Fire'], ['dash', 'Dash']];
    const items = acts.map(a => ({ type: 'btn', label: () => this.wait === a[0] ? a[1] + ':  press a key...' : a[1] + ':  ' + (Save.data.keys[a[0]] || []).map(k => Input.keyName(k)).join(' / '), action: () => { this.wait = a[0]; Input.capture = code => { if (code !== 'Escape') { Save.data.keys[a[0]] = [code]; Save.save(); } this.wait = null; }; } }));
    items.push({ type: 'btn', label: 'Reset to Defaults', action: () => { Save.data.keys = JSON.parse(JSON.stringify(DEFAULT_KEYS)); Save.save(); } }, backItem(() => Game.go('settings', { back: 'title' })));
    this.menu = new Menu(items, { top: 120, w: 520, h: 48, gap: 7, onBack: () => { if (!this.wait) Game.go('settings', { back: 'title' }); } });
  }
  enter() { this.t = 0; this.wait = null; this.menu.enter(); }
  frame(dt) { this.t += dt; if (this.wait) { Input.nav = {}; Input.ptr.length = 0; return; } this.menu.frame(dt); }
  render(c) { sceneBg(c, this.t); sceneTitle(c, 'KEY BINDINGS', this.t); this.menu.render(c); label(c, 'Aim with the mouse or arrow keys. Click a row, then press the new key.', L.w / 2, L.h - 24, 15, '#dfe5ec'); drawFxStage(c); }
}

/* ---------------- HOW TO PLAY ---------------- */
class HowToScene {
  constructor() { this.page = 0; this.menu = new Menu([{ type: 'btn', label: () => this.page ? 'Fighting' : 'Racing', action: () => { this.page = 1 - this.page; }, col: '#ff5a6a' }, backItem(() => Game.go('title'))], { top: () => L.h - (L.portrait ? 210 : Input.coarse ? 168 : 122), w: 300, h: 48, gap: 6, onBack: () => Game.go('title'), center: false }); }
  enter() { this.t = 0; this.menu.enter(); }
  frame(dt) { this.t += dt; this.menu.frame(dt); }
  row(c, x, w, y, a, b) { label(c, a, x + 24, y, 18, '#ffc233', 'left'); label(c, b, x + w - 24, y, 18, '#fff', 'right'); }
  render(c) {
    const P = L.portrait, w = Math.min(L.w - 30, 860), x = L.w / 2 - w / 2; sceneBg(c, this.t); sceneTitle(c, this.page ? 'HOW TO RACE' : 'HOW TO PLAY', this.t); panel(c, x, 100, w, P ? (this.page ? 800 : 575) : 484, 0.84); if (this.page) this.race(c, x, w, P); else this.fight(c, x, w, P); this.menu.render(c); drawFxStage(c);
  }
  race(c, x, w, P) {
    const touch = Input.touchUI, pad = Input.last === 'pad'; const T = touch ? [['GAS', 'By itself'], ['STEER', 'Left thumb'], ['HOP AND SLIDE', 'Hold SLIDE'], ['USE ITEM', 'ITEM'], ['BRAKE', 'BRAKE'], ['CAMERA', 'CAM']] : pad ? [['GAS', 'A or RT'], ['STEER', 'Left stick'], ['HOP AND SLIDE', 'Hold RB'], ['USE ITEM', 'LB or Y'], ['BRAKE', 'B or LT'], ['LOOK BACK', 'Press the right stick']] : [['GAS', 'Up or W'], ['STEER', 'Left, Right or A, D'], ['HOP AND SLIDE', 'Hold Space or Shift'], ['USE ITEM', 'E, Enter or click'], ['BRAKE', 'Down or S'], ['LOOK BACK', 'Hold Q']];
    T.forEach((q, i) => { const k = P ? 0 : i % 2, hw = P ? w : w / 2; this.row(c, x + k * hw, hw, 134 + (P ? i : i >> 1) * 34, q[0], q[1]); }); let y = P ? 352 : 246;
    for (const s of P ? ['Hop into a corner and hold the slide. The sparks turn blue, orange, then purple.', 'Let go for a boost. The longer the slide, the longer the shove.', (touch ? 'Hold SLIDE' : 'Hold the gas') + ' from "1" in the countdown for a flying start.', 'Press slide again in the air for a boost when you land.', 'Tuck in behind a rival and the slipstream pulls you past.'] : ['Hop into a corner and hold the slide. Blue, orange, purple: the longer you hold, the bigger the boost when you let go.', (touch ? 'Hold SLIDE' : 'Hold the gas') + ' from "1" for a flying start. Press slide in the air for a boost on landing. Tuck in behind a rival for the slipstream.']) { label(c, s, L.w / 2, y, P ? 16 : 14.5, '#dfe5ec'); y += 25; }
    const ids = Object.keys(this.items), n = P ? 3 : 6, cw = (w - 30) / n, ch = P ? 82 : 116; y += P ? 26 : 32; ids.forEach((id, i) => { const q = this.items[id], cx = x + 15 + cw * (i % n + 0.5), cy = y + Math.floor(i / n) * ch; this.icon(c, id, cx, cy, P ? 34 : 42); label(c, q.name, cx, cy + (P ? 28 : 38), 14, '#ffc233'); label(c, q.say, cx, cy + (P ? 44 : 56), 11.5, '#c8cfd8'); });
  }
  fight(c, x, w, P) {
    const lines = [['MOVE', Input.prompt('move')], ['AIM', Input.prompt('aim')], ['FIRE (hold)', Input.prompt('fire')], ['DASH', Input.prompt('dash')], ['PAUSE', Input.prompt('pause')], ['EMOTES', '1-4  /  X, Y  /  smiley button'], ['CAMERA', 'V  /  View  /  CAM button']]; lines.forEach((l, i) => this.row(c, x, w, 135 + i * 36, l[0], l[1]));
    label(c, 'First to the score limit wins. Bots never cheat. Everything you earn gives Stars!', L.w / 2, 400 + (P ? 90 : 0), 15, '#dfe5ec'); const y = 436 + (P ? 84 : 0); Object.keys(PICKUPS).forEach((k, i) => { const Q = PICKUPS[k], px = x + 70 + i * (w - 140) / 3; c.save(); c.translate(px, y + 30); c.fillStyle = Q.color; c.beginPath(); c.arc(0, 0, 18, 0, TAU); c.fill(); drawPickupIcon(c, k, 18, Q.color); c.restore(); label(c, Q.name, px, y + 64, 14, Q.color); label(c, Q.desc, px, y + 82, 11.5, '#dfe5ec'); });
    label(c, 'Arena gags: bounce pads, mirror panels, teleporters, speed strips, air cushions, popcorn crates, rubber ducks!', L.w / 2, y + 120, P ? 13 : 14, '#c8cfd8');
  }
}

/* ---------------- CREDITS (with post-credits stinger) ---------------- */
class CreditsScene {
  enter(a) { this.t = 0; this.args = a || {}; this.stinger = false; this.stT = 0; Sound.play('menu'); }
  frame(dt) {
    this.t += dt; const end = (CREDITS.length * 52 + L.h) / 70;
    if (this.stinger) { this.stT += dt; if (this.stT > 6 || (this.stT > 0.8 && (Input.nav.ok || Input.nav.back || Input.anyPress))) this.leave(); return; }
    if (Input.nav.back || (Input.anyPress && this.t > 0.6 && !this.args.final && false)) { this.leave(); return; }
    if (this.t > end) { if (this.args.final) { this.stinger = true; this.stT = 0; Sound.sfx('boom'); } else this.leave(); }
    if (Input.nav.ok && !this.args.final) this.leave();
  }
  leave() { Game.go('title'); }
  render(c) {
    sceneBg(c, this.t);
    if (this.stinger) { c.fillStyle = '#000'; c.fillRect(0, 0, L.w, L.h); const a = clamp(this.stT / 0.8, 0, 1); c.globalAlpha = a; label(c, '...the announcer is still practicing "OVERCLOCK".', L.w / 2, L.h / 2 - 20, 22, '#fff'); label(c, 'Current attempt: "Overcluckenschmidt".', L.w / 2, L.h / 2 + 20, 18, '#9aa4b2'); const m = { x: L.w / 2, y: L.h / 2 + 90 }; c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(m.x, m.y, 14, 0, TAU); c.fill(); label(c, 'SIGH.', m.x + 60, m.y - 14, 14, '#fff'); c.globalAlpha = 1; return; }
    const y0 = L.h - this.t * 70; CREDITS.forEach((l, i) => { const y = y0 + i * 52; if (y < -40 || y > L.h + 40) return; label(c, l, L.w / 2, y, i === 0 ? 54 : (l && l === l.toUpperCase() ? 26 : 22), i === 0 ? '#5fd0ff' : l === 'Fighters' || l === 'Special thanks' ? '#ffd23f' : '#fff'); });
    FIGHTERS.forEach((f, i) => { const side = i % 2 ? 1 : -1, x = L.w / 2 + side * Math.min(L.w * 0.38, 420), y = 150 + ((i / 2) | 0) * 150; previewChar(c, f, 0, x, y + Math.abs(Math.sin(this.t * 5 + i)) * -18, 44, this.t + i, { mood: { e: 'happy', m: 'smile' }, rot: Math.sin(this.t * 6 + i) * 0.25, aim: this.t * 3 }); });
    drawFxStage(c); label(c, Input.prompt('back') + ' = skip', L.w - 10, L.h - 12, 12, '#9aa4b2', 'right');
  }
}

/* ---------------- TWO PLAYERS: opens from the title when two controllers are connected ---------------- */
const TWO_MODES = [
  { name: 'Face off', desc: 'Player 1 against Player 2. First to 5.', cfg: () => ({ kind: 'rounds', limit: 5 }), teams: [0, 1], bots: 0 },
  { name: 'Team up', desc: 'Both of you against two bots. First team to 8.', cfg: () => ({ kind: 'rounds', limit: 8, teams2v2: true }), teams: [0, 0], bots: 2 },
  { name: 'King of the Hill', desc: 'Hold the hill together against two bots.', cfg: () => ({ kind: 'koth', limit: CFG.kothLimit, pickups: true }), teams: [0, 0], bots: 2 },
  { name: 'Survival', desc: 'Endless waves. A knocked-out player comes back with the next wave.', cfg: () => ({ kind: 'survival', limit: 9999, pickups: true }), teams: [0, 0], bots: 0 }
];
class TwoScene {
  constructor() {
    this.mode = 0; this.f = [0, 4];
    const bat = k => ({ type: 'choice', label: 'Player ' + (k + 1), options: BATTLERS.map(b => b.name), get: () => this.f[k], set: v => { this.f[k] = v; Sound.pew(BATTLERS[v].pew, true); } });
    this.menu = new Menu([
      { type: 'btn', label: 'START', action: () => this.start(), col: '#4cf29a' },
      { type: 'choice', label: 'Game', options: TWO_MODES.map(m => m.name), get: () => this.mode, set: v => { this.mode = v; } }, bat(0), bat(1),
      { type: 'choice', label: 'Bot difficulty', options: DIFF_ORDER.map(d => DIFFS[d].lvl + ' - ' + DIFFS[d].name), get: () => Math.max(0, DIFF_ORDER.indexOf(diffNorm(Save.data.diff))), set: v => { Save.data.diff = DIFF_ORDER[v]; Save.save(); }, hidden: () => !TWO_MODES[this.mode].bots },
      backItem(() => Game.go('title'))
    ], { top: () => L.h - 350, w: 520, h: 46, gap: 6, onBack: () => Game.go('title') });
  }
  enter() { this.t = 0; this.f[0] = Math.max(0, BATTLERS.findIndex(b => b.id === Save.data.equip.fighter)); this.menu.i = 0; this.menu.enter(); }
  frame(dt) {
    this.t += dt; this.menu.frame(dt);
    // either player can also change their own battler with LB and RB
    Input.connectedPads().slice(0, 2).forEach((i, k) => { const d = (Input.padEdge(i, 5) ? 1 : 0) - (Input.padEdge(i, 4) ? 1 : 0); if (d) { const n = BATTLERS.length; this.f[k] = (this.f[k] + d + n) % n; Sound.pew(BATTLERS[this.f[k]].pew, true); } });
  }
  start() {
    const pads = Input.connectedPads(); if (pads.length < 2) { Sound.sfx('back'); Game.toast('Need 2 controllers', 'Press a button on the second controller', '#ff9f43'); return; }
    const M = TWO_MODES[this.mode], e = Save.data.equip, d = diffNorm(Save.data.diff);
    const players = [0, 1].map(k => ({ human: true, dev: { t: 'pad', i: pads[k] }, fid: BATTLERS[this.f[k]].id, variant: k ? 1 : e.variant, team: M.teams[k], name: 'P' + (k + 1), hat: k ? 'none' : e.hat, trail: k ? 'none' : e.trail }));
    for (let i = 0; i < M.bots; i++) players.push(Game.bot(1, d, { name: 'BOT ' + (i + 1) }));
    Game.go('match', Object.assign({ mode: 'two', arena: Game.arenaPref(), players }, M.cfg()));
  }
  render(c) {
    const M = TWO_MODES[this.mode]; sceneBg(c, this.t); sceneTitle(c, '2 PLAYERS', this.t); label(c, M.desc, L.w / 2, 124, 15, '#b9c1cc');
    for (const k of [0, 1]) {
      const b = BATTLERS[this.f[k]], x = L.w / 2 + (k ? 1 : -1) * Math.min(190, L.w * 0.24), y = 240, col = M.teams[0] === M.teams[1] ? TEAM_COL[0] : TEAM_COL[k], w = Math.min(300, L.w * 0.45);
      panel(c, x - w / 2, y - 92, w, 200, 0.8); c.fillStyle = col; rr(c, x - w / 2 + 6, y - 86, w - 12, 8, 4); c.fill();
      label(c, 'PLAYER ' + (k + 1), x, y - 62, 16, '#fff'); previewChar(c, b, k, x, y + 8, 36, this.t + k, { live: true, col, aim: k ? Math.PI : 0 }); label(c, b.name, x, y + 60, 16, '#ffd23f'); label(c, b.wkName + '   LB / RB to change', x, y + 84, 11, '#9aa4b2');
    }
    this.menu.render(c); drawFxStage(c);
  }
}

/* ---------------- VERSUS LOBBY ---------------- */
class LobbyScene {
  constructor() {
    this.slots = [null, null, null, null]; this.team2v2 = 0; this.fillOpt = 1;
    this.menu = new Menu([
      { type: 'choice', label: 'Format', options: ['Free-for-all', '2 vs 2'], get: () => this.team2v2, set: v => { this.team2v2 = v; } },
      { type: 'choice', label: 'Bot fill', options: ['Off', 'To 2 players', 'To 4 players'], get: () => this.fillOpt, set: v => { this.fillOpt = v; } },
      { type: 'btn', label: 'Join with touch', action: () => this.join({ t: 'touch' }), hidden: () => !Input.touchUI || this.has('touch') },
      { type: 'btn', label: 'Start Match', action: () => this.start(), col: '#4cf29a' }, backItem(() => Game.go('modes'))
    ], { top: () => L.h - 330, w: 420, h: 46, gap: 6, onBack: () => Game.go('modes') });
  }
  has(t, i) { return this.slots.some(s => s && s.t === t && (t !== 'pad' || s.i === i)); }
  join(dev) { const k = this.slots.findIndex(s => !s); if (k < 0 || this.has(dev.t, dev.i)) return; this.slots[k] = dev; Sound.sfx('pickup'); Game.fx.confetti(this.slotX(k), 200, 14, 200); }
  slotX(k) { return L.w / 2 + (k - 1.5) * Math.min(220, (L.w - 40) / 4); }
  enter() { this.t = 0; this.slots = [null, null, null, null]; this.menu.i = Math.max(0, this.menu.vis().findIndex(it => it.label === 'Start Match')); this.menu.enter(); if (!Input.coarse && !Input.connectedPads().length) this.join({ t: 'kb' }); }
  frame(dt) {
    this.t += dt;
    if (Input.pressed.has('KeyF') && !this.has('kb')) this.join({ t: 'kb' });
    for (let i = 0; i < 8; i++) { const g = Input.P[i]; if (!g.conn) { const k = this.slots.findIndex(s => s && s.t === 'pad' && s.i === i); if (k >= 0) this.slots[k] = null; continue; } if (Input.padEdge(i, 0) && !this.has('pad', i)) { this.join({ t: 'pad', i }); Input.nav.ok = false; } }
    this.menu.frame(dt);
  }
  start() {
    const humans = this.slots.map((d, k) => d ? { d, k } : null).filter(Boolean); const fill = [0, 2, 4][this.fillOpt], teams = this.team2v2 === 1;
    const total = Math.max(humans.length, teams ? Math.min(4, fill || humans.length) : fill, 0), n = Math.max(total, humans.length);
    if (n < 2 || humans.length < 1) { Sound.sfx('back'); Game.toast('Need 2 players', 'Join with F / A / touch, or turn on Bot fill', '#ff9f43'); return; }
    const eq = FIGHTERS.findIndex(f => f.id === Save.data.equip.fighter), players = [];
    for (let k = 0; k < n; k++) {
      const h = humans[k], fid = (k === 0 ? fighterById(Save.data.equip.fighter) : FIGHTERS[(Math.max(0, eq) + k) % FIGHTERS.length]).id, team = teams ? (k < 2 ? 0 : 1) : k;
      if (h) players.push({ human: true, dev: h.d, fid, variant: k === 0 ? Save.data.equip.variant : k, team, name: 'P' + (k + 1), hat: k === 0 ? Save.data.equip.hat : 'none', trail: k === 0 ? Save.data.equip.trail : 'none' });
      else players.push({ human: false, fid, variant: k, team, name: 'BOT ' + (k + 1), diff: diffNorm(Save.data.diff), persona: pick(Object.keys(PERSONAS)) });
    }
    const arena = Save.data.lastArena === 'random' ? randomArenaId() : Save.data.lastArena;
    Game.go('match', { kind: 'rounds', mode: 'versus', arena, players, limit: teams ? 8 : (n > 2 ? 7 : 5), teams2v2: teams });
  }
  render(c) {
    sceneBg(c, this.t); sceneTitle(c, 'LOCAL VERSUS', this.t); const eq = FIGHTERS.findIndex(f => f.id === Save.data.equip.fighter);
    for (let k = 0; k < 4; k++) {
      const x = this.slotX(k), y = 210, s = this.slots[k], w = Math.min(200, (L.w - 40) / 4 - 10), team = this.team2v2 ? (k < 2 ? 0 : 1) : k;
      panel(c, x - w / 2, y - 80, w, 190, 0.8); c.fillStyle = TEAM_COL[team]; rr(c, x - w / 2 + 6, y - 74, w - 12, 8, 4); c.fill(); teamMarker(c, team, x, y - 56, 7);
      if (s) { previewChar(c, (k === 0 ? fighterById(Save.data.equip.fighter) : FIGHTERS[(Math.max(0, eq) + k) % FIGHTERS.length]), k, x, y + 10, 30, this.t + k, { col: TEAM_COL[team] }); label(c, 'P' + (k + 1), x, y - 36, 18, '#fff'); label(c, s.t === 'kb' ? 'KEYBOARD' : s.t === 'pad' ? 'PAD ' + (s.i + 1) : 'TOUCH', x, y + 70, 13, '#4cf29a'); }
      else { label(c, Input.touchUI && !Input.coarse ? 'Press A / F' : 'Press A to join!', x, y + 10, 15, '#9aa4b2'); label(c, '(F on keyboard)', x, y + 36, 11, '#9aa4b2'); }
    }
    this.menu.render(c); drawFxStage(c);
  }
}

/* ---------------- CUSTOM MATCH ---------------- */
class CustomScene {
  constructor() {
    this.o = { limit: 1, hp: 1, bots: 1, diff: 4, pickups: true, hazards: false, mods: {} }; const o = this.o;
    const items = [
      { type: 'choice', label: 'Score limit', options: ['3', '5', '7', '10'], get: () => o.limit, set: v => o.limit = v },
      { type: 'choice', label: 'Health', options: ['50%', '100%', '150%', '200%'], get: () => o.hp, set: v => o.hp = v },
      { type: 'choice', label: 'Bots', options: ['1', '2', '3'], get: () => o.bots, set: v => o.bots = v },
      { type: 'choice', label: 'Difficulty', options: DIFF_ORDER.map(d => DIFFS[d].lvl + ' - ' + DIFFS[d].name), valCol: () => DIFFS[DIFF_ORDER[o.diff]].col, get: () => o.diff, set: v => o.diff = v },
      { type: 'toggle', label: 'Pickups', get: () => o.pickups, set: v => o.pickups = v }, { type: 'toggle', label: 'Hazards', get: () => o.hazards, set: v => o.hazards = v }
    ];
    MODIFIERS.forEach(m => items.push({ type: 'toggle', label: m.name, get: () => !!o.mods[m.id], set: v => { o.mods[m.id] = v; } }));
    items.push({ type: 'btn', label: 'Start Match', action: () => this.start(), col: '#4cf29a' }, backItem(() => Game.go('modes')));
    this.menu = new Menu(items, { top: 100, w: 520, h: 42, gap: 5, onBack: () => Game.go('modes') });
  }
  enter() { this.t = 0; this.menu.enter(); }
  start() {
    const o = this.o, e = Save.data.equip, players = [{ human: true, dev: { t: 'any' }, fid: e.fighter, variant: e.variant, team: 0, hat: e.hat, trail: e.trail, name: 'YOU' }];
    for (let i = 0; i <= o.bots; i++) players.push({ human: false, fid: pick(FIGHTERS).id, team: 1, diff: DIFF_ORDER[o.diff], persona: pick(Object.keys(PERSONAS)), variant: i + 1, name: 'BOT ' + (i + 1) });
    players.length = o.bots + 2 > 4 ? 4 : o.bots + 2; if (o.bots === 0) players.length = 2;
    Game.go('match', { kind: 'rounds', mode: 'custom', arena: Save.data.lastArena === 'random' ? randomArenaId() : Save.data.lastArena, players, limit: [3, 5, 7, 10][o.limit], hpMul: [0.5, 1, 1.5, 2][o.hp], pickups: o.pickups, hazards: o.hazards, mods: Object.keys(o.mods).filter(k => o.mods[k]) });
  }
  frame(dt) { this.t += dt; this.menu.frame(dt); }
  render(c) { sceneBg(c, this.t); sceneTitle(c, 'CUSTOM MATCH', this.t); this.menu.render(c); drawFxStage(c); }
}

/* ---------------- CUTSCENES (comic panels, typewriter text, blip voices) ---------------- */
class CutsceneScene {
  enter(a) { this.a = a; this.done = false; this.i = 0; this.t = 0; this.pt = 0; this.shown = 0; this.wait = 0; this.pop = 0; this.total = 0; Sound.play('menu'); this.startLine(); }
  startLine() { this.pt = 0; this.shown = 0; this.wait = 0; this.pop = 0; this.cur = this.a.script[this.i]; }
  finishAll() { if (this.done) return; this.done = true; const n = this.a.next; Game.go('__call', n); }
  frame(dt) {
    this.t += dt; this.total += dt; this.pt += dt; this.pop = Math.min(1, this.pop + dt * 4);
    const line = this.cur; if (!line) { this.finishAll(); return; }
    const n = Math.floor(this.pt * 32); if (n > this.shown) { this.shown = n; if (n % 2 === 0 && n <= line.text.length) Sound.voice(line.who === 'you' ? 1.3 : line.who === 'rival' ? 0.8 : line.who === 'mascot' ? 1.8 : 1); }
    const full = this.shown >= line.text.length; if (full) this.wait += dt;
    const adv = Input.nav.ok || Input.anyPress && this.pt > 0.25 || Input.ptr.some(e => e.type === 'down');
    if (Input.nav.back) { this.finishAll(); return; }
    if (adv) { if (!full) { this.pt = 999; this.shown = line.text.length; } else this.next(); }
    else if (this.wait > 1.3) this.next();
  }
  next() { this.i++; if (this.i >= this.a.script.length) this.finishAll(); else this.startLine(); }
  render(c) {
    sceneBg(c, this.t); const line = this.cur; if (!line) return; const pw = Math.min(L.w - 30, 900), ph = L.portrait ? 520 : 440, px = L.w / 2 - pw / 2, py = L.h / 2 - ph / 2 - 10, k = Ease.outBack(this.pop);
    c.save(); c.globalAlpha = clamp(k, 0, 1);
    const bg = this.a.bg || 0; panel(c, px, py, pw, ph, 0.7); { const g = c.createRadialGradient(px + pw / 2, py + ph * 0.75, 20, px + pw / 2, py + ph * 0.75, pw * 0.6); g.addColorStop(0, ['rgba(63,169,255,0.30)', 'rgba(200,80,160,0.28)', 'rgba(50,200,140,0.26)', 'rgba(255,150,50,0.28)', 'rgba(255,50,60,0.32)'][bg % 5]); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; rr(c, px, py, pw, ph, 10); c.fill(); }
    const me = fighterById(Save.data.equip.fighter), rv = fighterById(this.a.rivalFighter || 'zip'), by = py + ph - 120, rad = L.portrait ? 54 : 66;
    const you = line.who === 'you', riv = line.who === 'rival';
    previewChar(c, me, Save.data.equip.variant, px + pw * 0.22, by - (you ? Math.abs(Math.sin(this.t * 10)) * 5 : 0), rad * 1.2, this.t, { live: true, turn: 0, hat: Save.data.equip.hat, mood: you ? { e: 'normal', m: 'o' } : undefined, aim: 0.3 });
    previewChar(c, rv, 2, px + pw * 0.78, by - (riv ? Math.abs(Math.sin(this.t * 10)) * 5 : 0), rad * 1.2, this.t + 1, { live: true, col: TEAM_COL[1], mood: riv ? { e: 'normal', m: 'o' } : undefined, aim: Math.PI - 0.3, hat: this.a.rivalHat || 'none' });
    if (this.a.rivalName) label(c, this.a.rivalName, px + pw * 0.78, by + rad + 26, 16, TEAM_COL[1]); label(c, 'YOU', px + pw * 0.22, by + rad + 26, 16, TEAM_COL[0]);
    const txt = line.text.slice(0, this.shown), bw = pw - 80, bx = px + 40, byy = py + 34, bh = 130;
    c.fillStyle = 'rgba(244,246,249,0.96)'; rr(c, bx, byy, bw, bh, 8); c.fill(); const tx = line.who === 'you' ? bx + bw * 0.2 : line.who === 'rival' ? bx + bw * 0.8 : bx + bw * 0.5; c.beginPath(); c.moveTo(tx - 12, byy + bh - 1); c.lineTo(tx, byy + bh + 18); c.lineTo(tx + 12, byy + bh - 1); c.closePath(); c.fill();
    const who = { you: 'YOU', rival: this.a.rivalName || 'RIVAL', ann: 'ANNOUNCER', mascot: 'TINY MASCOT' }[line.who]; label(c, who, bx + 18, byy + 18, 14, '#5b6aa8', 'left', 'rgba(0,0,0,0)');
    // wrap text
    c.font = `800 ${Math.round(24 * TS())}px ${FONT}`; const words = txt.split(' '); let ln = '', y = byy + 56; for (const w of words) { const t2 = ln + w + ' '; if (c.measureText(t2).width > bw - 40 && ln) { label(c, ln, bx + 20, y, 24, '#10142a', 'left', 'rgba(0,0,0,0)'); ln = w + ' '; y += 30; } else ln = t2; } label(c, ln, bx + 20, y, 24, '#10142a', 'left', 'rgba(0,0,0,0)');
    if (line.who === 'mascot') { c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(px + pw / 2, by + 20, 18, 0, TAU); c.fill(); c.fillStyle = '#fff'; rr(c, px + pw / 2 + 20, by - 40, 90, 28, 4); c.fill(); label(c, line.text.split(' ')[0].slice(0, 9), px + pw / 2 + 65, by - 26, 14, '#10142a', 'center', 'rgba(0,0,0,0)'); }
    c.restore();
    label(c, Input.prompt('ok') + ' = next     ' + Input.prompt('back') + ' = skip all', L.w / 2, L.h - 20, 14, '#9aa4b2');
  }
}

/* ---------------- RESULTS ---------------- */
/* the last seconds of the match, played back in the real arena */
const Replay = { m: null, src: null,
  make(sc, r) { this.src = r.replay; const F = new Map(); this.F = F; this.m = Object.assign({}, { arena: sc.replayArena, fighters: [], humans: [], p1: null, items: [], pickups: [], bonus: [], targets: [], spEnts: [], decals: [], bullets: [], mods: {}, phase: 'end', time: 0, roundT: 99, attract: true, zone: null, kind: 'rounds', scores: [0, 0], mascot: { t: 9, sign: 'REPLAY' }, limit: 5, waveN: 0, score: 0, boardInfo: MatchScene.prototype.boardInfo }); this.last = -1; },
  draw(sc, r) {
    if (!sc.replayArena || !r.replay.length) return false; if (this.src !== r.replay) this.make(sc, r); const m = this.m, n = r.replay.length, pos = sc.rp * 0.5 % (n + 26), fi = Math.min(n - 1, Math.floor(pos)), fr = r.replay[fi], nx = r.replay[Math.min(n - 1, fi + 1)], a = pos < n ? pos % 1 : 0; m.time += Game.rdt; m.arena.t += Game.rdt; if (fi < this.last) { this.F.clear(); m.fighters = []; W3.fx.clear(); W3.match = null; } const step = fi !== this.last; this.last = fi;
    for (const q of fr.f) { const s = q[6], g = nx.f.find(z => z[6] === s) || q; let f = this.F.get(s); if (!f) { f = Object.create(s, {}); for (const k of ['id', 'mood']) Object.defineProperty(f, k, { value: k === 'id' ? s.id + 1e6 + Math.random() : { e: 'normal', m: 'smile' }, writable: true }); this.F.set(s, f); m.fighters.push(f); } const dead = !!q[4], was = f.rd; f.rd = dead; f.dead = dead; f.x = f.px = lerp(q[0], g[0], a); f.y = f.py = lerp(q[1], g[1], a); f.aim = q[2] + angDiff(q[2], g[2]) * a; f.recoil = q[7]; f.hitFlash = q[8]; f.dashT = q[9]; f.hp = q[10] * f.maxHp; f.walk = lerp(q[11], g[11], a); f.vx = q[12]; f.vy = q[13]; f.celebrate = f.invuln = f.shield = f.stun = f.emoteT = f.launchT = f.slowT = f.odT = 0; f.t = m.time; if (dead && was === false) W3.anims.event('kill', f.x, f.y, 34, f.team); if (step && q[8] > 0.1 && !dead) W3.anims.event('hit', f.x, f.y, 16, 1 - f.team); }
    m.bullets = fr.b.map(b => { const g = nx.b.find(z => z[8] === b[8]); return { a: true, px: b[0], py: b[1], x: g ? lerp(b[0], g[0], a) : b[0] + b[2] * a / 30, y: g ? lerp(b[1], g[1], a) : b[1] + b[3] * a / 30, vx: b[2], vy: b[3], r: b[4], team: b[5], kind: b[6], owner: b[7], bounce: 0, col: b[9] }; });
    W3.showSign(false, L); W3.sync(m, 1, Game.rdt, { slow: 0.5, info: m.boardInfo() }); W3.frame(m, Game.rdt, { mode: 'CINE', t: m.time * 1.4 + 2, lift: 0.9 }); const cam = W3.cam; if (!L.portrait) cam.setViewOffset(W3.cw, W3.ch, -W3.cw * 0.17, 0, W3.cw, W3.ch); cam.updateMatrixWorld(); W3.draw(Game.rdt, { post: { uDim: 0.85 } }); cam.clearViewOffset(); return true;
  } };
class ResultsScene {
  constructor() { this.menu = new Menu([], { top: () => L.h - (L.portrait ? 250 : 190), w: 380, h: 46, gap: 6, center: false }); }
  enter(r) {
    this.r = r; this.t = 0; this.stars = 0; this.rp = 0; Game.tw.to(this, 'stars', r.stars, 0.9, Ease.outQuad, 0.6); this.tip = pick(TIPS); this.menu.i = 0;
    const b = r.buttons || [];
    this.menu.items = b.map((x, i) => ({ type: 'btn', label: x.label, action: x.action, col: i === 0 ? '#ffd23f' : undefined })); this.menu.enter();
    this.menu.o.onBack = null; this.replayArena = r.replay && r.replay.length ? new Arena(arenaById(r.cfg.arena), r.cfg.skin || Save.data.equip.skin) : null; this.bake = null;
    Sound.play(r.win ? 'win' : 'lose'); if (r.win) { for (let i = 0; i < 4; i++) Game.fx.confetti(rnd(L.w * 0.2, L.w * 0.8), rnd(100, 250), 20, 380); }
  }
  frame(dt) { this.t += dt; this.rp += dt * 30; this.menu.frame(dt); }
  render(c) {
    const r = this.r, rep = Replay.draw(this, r); if (!rep) sceneBg(c, this.t); label(c, r.title, L.w / 2, 58, 74, r.win ? '#ffd23f' : '#ff9f9f');
    if (r.scoreLine) label(c, r.scoreLine, L.w / 2, 116, 26, '#fff');
    const w = Math.min(L.w - 30, 800), x = L.w / 2 - w / 2, top = 150;
    const rows = r.rows || [], sh = 40 + rows.length * 30; panel(c, x, top, L.portrait ? w : w * 0.5 - 10, sh + 20);
    rows.forEach((row, i) => { const a = Ease.outBack(clamp((this.t - 0.3 - i * 0.08) / 0.3, 0, 1)); c.globalAlpha = clamp(a, 0, 1); label(c, row[0], x + 18, top + 32 + i * 30, 16, '#9aa4b2', 'left'); label(c, String(row[1]), x + (L.portrait ? w : w * 0.5 - 10) - 18, top + 32 + i * 30, 18, '#fff', 'right'); c.globalAlpha = 1; });
    // replay of the last kill
    if (rep) label(c, 'INSTANT REPLAY', L.portrait ? L.w / 2 : x + w * 0.75, L.portrait ? top + sh + 60 : top + 20, 17, '#ffc233');
    const by = top + sh + 60;
    label(c, '+' + Math.round(this.stars) + ' STARS', L.w / 2, Math.min(by, L.h - (L.portrait ? 330 : 260)), 30, '#ffd23f');
    if (r.award) label(c, 'AWARD: ' + r.award, L.w / 2, Math.min(by + 34, L.h - (L.portrait ? 296 : 226)), 20, '#4cf29a');
    (r.unlocks || []).slice(0, 3).forEach((u, i) => label(c, u, L.w / 2, Math.min(by + 62 + i * 22, L.h - (L.portrait ? 270 : 200)) + 0, 15, '#5fd0ff'));
    if (r.grade && this.t > 0.9) { const gk = Ease.outBack(clamp((this.t - 0.9) / 0.4, 0, 1)), gc = { S: '#ffd23f', A: '#4cf29a', B: '#5fd0ff', C: '#ff9f43', D: '#ff5a6a' }[r.grade]; c.save(); c.translate(L.w - 70, L.portrait ? 64 : 70); c.rotate(-0.18); c.scale(gk, gk); glowOn(c, gc, 20); c.strokeStyle = gc; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 40, 0, TAU); c.stroke(); glowOff(c); label(c, r.grade, 0, 2, 54, gc); label(c, 'RANK', 0, 50, 12, '#dfe5ec'); c.restore(); }
    label(c, 'TIP: ' + this.tip, L.w / 2, L.h - 18, 13, '#9aa4b2'); this.menu.render(c); drawFxStage(c);
  }
}

/* =====================================================================
   9. GAME OBJECT: scenes, event wiring (narrator, achievements, director), save, results, main loop
   ===================================================================== */
const MISPRONOUNCE = { Volt: 'Bolt', Bulwark: 'Bull-work', Zip: 'Zap', 'Sniper Sue': 'Sniper Sioux', Scatter: 'Splatter', Ricochet: 'Ricky-shay', YOU: 'Player One', OVERCLOCK: 'Overcluck', Wobble: 'Wibble' };
const mangle = n => MISPRONOUNCE[n] || n;
const errBox = document.getElementById('err');

const Game = {
  bus: new Bus(), tw: new Tweens(), fx: new Particles(1200), texts: new FloatTexts(48), scenes: {}, scene: null, name: '', bg: null, tr: { p: 0, busy: false }, toasts: [],
  fps: 60, debugOn: DEBUG, hs: 0, rdt: 1 / 60, tsc: 1, al: 1, slow: { t: 0, f: 1 }, acc: 0, last: 0, crashed: false, lastSay: -99, adapt: 2, lowStreak: 0, frames: 0, ftAcc: 0, lastQ: -1,

  init() {
    Save.load(); Input.init(); if (freshSave && Input.coarse) { Save.data.settings.quality = 1; W3.scale = 0.75; } BulletPool.init(); Sound.vol = { m: Save.data.settings.music, s: Save.data.settings.sfx };
    this.scenes = { boot: new BootScene(), title: new TitleScene(), modes: new ModesScene(), arenas: new ArenaScene(), levels: new LevelSelectScene(), fighters: new BattlerScene(), paint: new FighterScene(), wardrobe: new WardrobeScene(), profile: new ProfileScene(), settings: new SettingsScene(),
      controls: new ControlsScene(), howto: new HowToScene(), credits: new CreditsScene(), lobby: new LobbyScene(), two: new TwoScene(), custom: new CustomScene(), cutscene: new CutsceneScene(), results: new ResultsScene(), match: new MatchScene() };
    const RC = raceScenes({ Game, Menu, label, glass, keycap, rr, L, Input, Save, Sound, previewChar, BATTLERS, fighterById, Ease, sceneTitle, drawFxStage, backItem, canvas, accentOf, TRACKS, W3: () => W3 }); this.scenes.race = RC.race; this.scenes.racing = RC.racing; this.leaveRace = RC.leaveRace; this.raceView = RC.view; this.scenes.howto.icon = RC.icon; this.scenes.howto.items = RC.items;
    this.applyQuality(true); this.resize(); window.addEventListener('resize', () => this.resize()); window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 150));
    const autoPause = () => { if (this.scene && this.scene.pause && !this.scene.attract && (this.scene === this.scenes.match || this.scene === this.scenes.racing)) this.scene.pause(true); Input.clearAll(); };
    try { if (parent.location.href) Input.takeKeys(); } catch (e) { } window.addEventListener('blur', autoPause); document.addEventListener('visibilitychange', () => { if (document.hidden) autoPause(); });
    window.addEventListener('error', e => this.crash(e.error || e.message)); window.addEventListener('unhandledrejection', e => this.crash(e.reason));
    window.addEventListener('keydown', e => { if (this.crashed && e.code === 'KeyR') { this.crashed = false; errBox.style.display = 'none'; this.setScene('title'); } });
    this.wire(); ChaseIn.init(); Sound.want = 'menu'; this.setScene('boot');
    this.last = performance.now(); requestAnimationFrame(t => this.loop(t));
    if (DEBUG) { window.__game = Game; window.__x = { W3, Back, cycleZoom, setCam: v => { CAM = v; }, BATTLERS, WEAPON_KINDS, SPECIALS, COMBO_PERKS, ITEMS, mkItem, ANIM_COUNT, animSeenCount, T, ARENAS, FIGHTERS, Arena, MatchScene, Brain, PERSONAS, DIFFS, TOURNEY, Save, Input, Sound, BulletPool, CFG, hyp, CUTSCENES, MODES }; }
  },
  crash(err) { try { console.error(err); } catch (e) { } this.crashed = true; errBox.style.display = 'flex'; },
  resize() {
    const cw = Math.max(200, window.innerWidth || 1280), ch = Math.max(200, window.innerHeight || 720), dpr = Math.min(window.devicePixelRatio || 1, 2) * Q.res;
    W3.resize(cw, ch, window.devicePixelRatio || 1); canvas.width = Math.max(1, Math.floor(cw * dpr)); canvas.height = Math.max(1, Math.floor(ch * dpr)); canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px';
    L.cw = cw; L.ch = ch; L.portrait = ch > cw * 1.1;
    if (L.portrait) { L.s = cw / 760; L.w = 760; L.h = ch / L.s; L.as = 760 / WW; L.ax = 0; L.ay = 0; }
    else { L.s = Math.min(cw / 1280, ch / 760); L.w = cw / L.s; L.h = ch / L.s; L.as = 1; L.ax = 0; L.ay = 0; }
    L.k = canvas.width / L.w; this.readSafe();
  },
  readSafe() {
    try {
      let p = document.getElementById('safe'); if (!p) { p = document.createElement('div'); p.id = 'safe'; p.style.cssText = 'position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'; document.body.appendChild(p); }
      const cs = getComputedStyle(p); L.safe = { t: parseFloat(cs.paddingTop) || 0, r: parseFloat(cs.paddingRight) || 0, b: parseFloat(cs.paddingBottom) || 0, l: parseFloat(cs.paddingLeft) || 0 };
    } catch (e) { }
  },
  applyQuality(force) {
    const lvl = Math.min(Save.data.settings.quality, this.adapt); if (!force && lvl === this.lastQ) return; this.lastQ = lvl; Q.level = lvl; W3.noBloom = !Save.data.settings.bloom; W3.res = Save.data.settings.res || 'auto'; W3.setQuality(lvl);
    Q.particles = [160, 480, 1100][lvl]; Q.glow = lvl > 0;
  },
  fullscreen() { try { const d = document.documentElement; (d.requestFullscreen || d.webkitRequestFullscreen).call(d); } catch (e) { } },
  toggleSqueak() { Sound.squeaky = !Sound.squeaky; this.toast(Sound.squeaky ? 'SQUEAKY TOY MODE!' : 'Normal shots restored', Sound.squeaky ? 'Every shot goes squeak' : '', '#ffd23f'); this.unlock('squeak'); Sound.sfx('duck'); },
  hitstop(sec) { if (!(this.scene instanceof MatchScene) || this.scene.attract) return; if (Save.data.settings.silly) sec *= 0.4; this.hs = Math.max(this.hs, sec); },
  slowmo(sec, f) { this.slow.t = sec; this.slow.f = f; },
  toast(title, sub, col = '#fff') { this.toasts.push({ t: 0, title, sub: sub || '', col }); if (this.toasts.length > 2) this.toasts.shift(); },
  unlock(id) {
    if (Save.data.ach[id]) return; const a = ACHIEVEMENTS.find(x => x.id === id); if (!a) return; Save.data.ach[id] = true; Save.data.stars += 5; Save.save();
    this.toast('ACHIEVEMENT: ' + a.name, a.desc + '  (+5 stars)', '#4cf29a'); Sound.sfx('ding'); this.bus.emit('achievementUnlocked', { id });
  },

  /* ----- scene manager with iris transition ----- */
  setScene(name, args) {
    if (this.scene && this.scene.exit) { try { this.scene.exit(); } catch (e) { console.error(e); } }
    if (!this.scenes[name].isRace && this.leaveRace) this.leaveRace(); this.name = name; this.scene = this.scenes[name]; this.fx.clear(); Input.touchMode = false; Input.clearTouches(); Input.capture = null;
    if (this.scene.enter) this.scene.enter(args); Sound.applyVol();
  },
  go(name, args, instant) {
    if (this.tr.busy && !instant) return;
    const swap = () => { if (name === '__call') args(); else this.setScene(name, args); };
    if (instant || !this.scene) { swap(); return; }
    this.tr.busy = true; this.tw.to(this.tr, 'p', 1, 0.2, Ease.inOutQuad).then(() => { try { swap(); } catch (e) { this.crash(e); } this.tr.hold = 1e-4; });
  },

  /* ----- mode launching ----- */
  me(extra) { const e = Save.data.equip; return Object.assign({ human: true, dev: { t: 'any' }, fid: e.fighter, variant: e.variant, team: 0, hat: e.hat, trail: e.trail, name: 'YOU' }, extra); },
  bot(team, diff, extra) { return Object.assign({ human: false, fid: pick(BATTLERS.filter(f => f.id !== Save.data.equip.fighter)).id, variant: rndi(1, 3), team, diff, persona: pick(Object.keys(PERSONAS)), name: 'BOT' }, extra); },
  arenaPref() { const a = Save.data.lastArena; return !a || a === 'random' ? randomArenaId() : a; },
  startQuick() { this.go('match', { kind: 'rounds', mode: 'quick', arena: randomArenaId(), limit: 5, players: [this.me(), this.bot(1, 'normal')] }); },
  launch(id) {
    const d = diffNorm(Save.data.diff), arena = this.arenaPref();
    switch (id) {
      case 'quick': return this.go('match', { kind: 'rounds', mode: 'quick', arena, limit: 5, players: [this.me(), this.bot(1, d)] });
      case 'tourney': return this.tourneyStart();
      case 'versus': return this.go('lobby');
      case 'custom': return this.go('custom');
      case 'survival': return this.go('match', { kind: 'survival', mode: 'survival', arena, pickups: true, limit: 9999, players: [this.me()] });
      case 'koth': return this.go('match', { kind: 'koth', mode: 'koth', arena, pickups: true, limit: CFG.kothLimit, players: [this.me(), this.bot(1, d), this.bot(2, d)] });
      case 'target': return this.go('match', { kind: 'target', mode: 'target', arena, pickups: false, hazards: false, limit: 9999, players: [this.me()] });
      case 'training': return this.go('match', { kind: 'training', mode: 'training', arena: 'crossfire', pickups: false, hazards: false, limit: 9999, players: [this.me(), { human: false, fid: 'bulwark', team: 1, dummy: true, hat: 'cone', name: 'DUMMY', diff: 'easy' }] });
      case 'daily': {
        const dt = new Date(), key = dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'), seed = +key.replace(/-/g, ''), r = mulberry32(seed);
        const ar = ARENAS[Math.floor(r() * ARENAS.length)].id, mods = shuffle(MODIFIERS.map(m => m.id), r).slice(0, 2), per = Object.keys(PERSONAS)[Math.floor(r() * 3)], fid = FIGHTERS[Math.floor(r() * FIGHTERS.length)].id, df = r() < 0.5 ? 'normal' : 'hard';
        return this.go('match', { kind: 'rounds', mode: 'daily', dailyKey: key, seed, arena: ar, mods, hazards: r() < 0.5, limit: 5, players: [this.me(), { human: false, fid, team: 1, diff: df, persona: per, variant: 1, name: 'DAILY BOT' }] });
      }
    }
  },
  /* ----- tournament orchestration ----- */
  tourneyCfg(i) {
    const R = TOURNEY[i], bot = { human: false, fid: R.fighter, team: 1, diff: R.diff, persona: R.persona, name: R.rival, variant: 2, boss: !!R.boss, hat: R.boss ? 'crown' : 'none', accent: R.boss ? '#ffb300' : undefined };
    return { kind: 'rounds', mode: 'tourney', tourneyRound: i, arena: R.arena, limit: R.limit, hazards: R.hazards, boss: !!R.boss, bossLabel: R.boss ? 'BOSS DUEL - FIRST TO 3' : 'ROUND ' + (i + 1) + '/5: ' + R.name.toUpperCase() + ' - FIRST TO ' + R.limit, players: [this.me(), bot] };
  },
  cutscene(script, rival, bg, next) { this.go('cutscene', { script, rivalName: rival ? rival.rival : '', rivalFighter: rival ? rival.fighter : 'zip', rivalHat: rival && rival.boss ? 'crown' : 'none', bg, next: () => next() }, this.tr.busy); },
  tourneyStart() { Save.data.tourney = { active: true, round: 0, flawless: true, won: false }; Save.save(); this.cutscene(CUTSCENES.intro, null, 0, () => this.tourneyRound()); },
  tourneyContinue() { this.tourneyRound(); },
  tourneyRound() {
    const i = clamp(Save.data.tourney.round, 0, 4);
    if (i === 0 && !this._introDone) { this._introDone = true; }
    this.cutscene(CUTSCENES[i], TOURNEY[i], i, () => this.setScene('match', this.tourneyCfg(i)));
  },
  tourneyEnding() {
    const flawless = Save.data.tourney.flawless; Save.data.tourney.active = false; Save.data.tourney.won = true; Save.save(); this.unlock('champ');
    const credits = () => this.setScene('credits', { final: true });
    this.cutscene(CUTSCENES.win, TOURNEY[4], 4, () => { if (flawless) this.cutscene(CUTSCENES.flawless, TOURNEY[4], 2, credits); else credits(); });
  },

  /* ----- results ----- */
  endMatch(m) {
    const cfg = m.cfg, p = m.p1, S = Save.data, st = S.stats, ps = p ? p.stats : { shots: 0, hits: 0, dmg: 0, dashes: 0, best: 0, kills: 0, deaths: 0, wallHits: 0, taken: 0 };
    const oldStars = S.stars; let win = false, title = 'MATCH OVER', scoreLine = '', stars = 3; const rows = []; const unlocks = [];
    const acc = ps.shots ? Math.round(ps.hits / ps.shots * 100) : 0;
    if (m.kind === 'rounds') { win = m.winTeam === (p ? p.team : 0); const mine = m.scores[p ? p.team : 0]; const other = m.scores.filter((s, i) => i !== (p ? p.team : 0)); scoreLine = m.humans.length > 1 ? m.scores.slice(0, 4).filter((s, i) => m.fighters.some(f => f.team === i)).map((s, i) => TEAM_NAME[i] + ' ' + s).join('   ') : mine + '  -  ' + Math.max(...other); title = m.humans.length > 1 ? (TEAM_NAME[m.winTeam] + ' WINS!') : (win ? 'VICTORY!' : 'DEFEAT'); stars = 3 + ps.kills + (win ? 8 : 0) + m.stuff.stars; }
    else if (m.kind === 'koth') { win = m.winTeam === 0; title = win ? 'KING OF THE HILL!' : 'DETHRONED'; scoreLine = Math.floor(m.scores[0]) + ' s held'; stars = 3 + Math.floor(m.scores[0] / 5) + (win ? 6 : 0) + m.stuff.stars; }
    else if (m.kind === 'survival') { title = 'WAVE ' + m.waveN; scoreLine = 'Score ' + m.score; stars = 2 + m.waveN * 3 + m.survKills; const lb = S.scores.survival; lb.push({ s: m.score, w: m.waveN }); lb.sort((a, b) => b.s - a.s); lb.length = Math.min(lb.length, 5); if (lb[0].s === m.score) { rows.push(['NEW HIGH SCORE!', m.score]); } win = m.waveN >= 3; }
    else if (m.kind === 'target') { title = 'TIME!'; scoreLine = 'Score ' + m.score; stars = 3 + Math.floor(m.score / 40); const lb = S.scores.target; lb.push({ s: m.score }); lb.sort((a, b) => b.s - a.s); lb.length = Math.min(lb.length, 5); if (lb[0].s === m.score) rows.push(['NEW HIGH SCORE!', m.score]); win = m.score >= 150; }
    if (m.kind === 'target') { const sh = ps.shots; rows.push(['Targets hit', m.hitsT], ['Accuracy', sh ? Math.round(m.hitsT / sh * 100) + '%' : '-']); }
    else { rows.push(['Best combo', 'x' + (ps.bestCombo || 0)], ['Accuracy', acc + '%'], ['Damage dealt', Math.round(ps.dmg)], ['Dashes', ps.dashes], ['Longest streak', ps.best], ['Kills', ps.kills]); }
    rows.push(['Match time', fmtTime(m.time)]);
    if (m.kind === 'survival') rows.unshift(['Bots defeated', m.survKills], ['Best score', S.scores.survival[0].s]);
    if (m.kind === 'target') rows.unshift(['Best score', S.scores.target[0].s]);
    // daily
    if (cfg.mode === 'daily') { const prev = S.scores.daily[cfg.dailyKey]; const rec = { win, time: Math.round(m.time), kills: ps.kills }; if (!prev || (win && (!prev.win || rec.time < prev.time))) S.scores.daily[cfg.dailyKey] = rec; rows.push(['Daily best', win ? S.scores.daily[cfg.dailyKey].time + 's' : 'not yet']); const dk = Object.keys(S.scores.daily).sort().slice(-14); const nd = {}; dk.forEach(k => nd[k] = S.scores.daily[k]); S.scores.daily = nd; if (win) stars += 5; }
    // stats and achievements
    st.matches++; if (win) st.wins++; st.shots += ps.shots; st.hits += ps.hits; st.dashes += ps.dashes; st.kills += ps.kills; st.bestStreak = Math.max(st.bestStreak, ps.best); st.bestCombo = Math.max(st.bestCombo || 0, ps.bestCombo || 0); st.playSeconds += m.time; st.deaths += ps.deaths;
    if (win && m.fighters.some(f => !f.human && (DIFFS[f.diffKey] || DIFFS.d5).lvl >= 7) && m.kind === 'rounds') { st.hardWins++; this.unlock('hard'); }
    if (m.kind === 'rounds' && win && m.scores.filter((s, i) => i !== 0).every(s => s === 0) && m.humans.length === 1 && m.limit >= 5) this.unlock('flawless');
    if (ps.dashes >= 8) this.unlock('dodge'); if (ps.wallHits >= 25) this.unlock('wall');
    // award
    const award = ps.dashes >= 8 ? 'Dodge Roll Model' : ps.wallHits >= 15 ? 'Wall Hugger' : acc >= 60 && ps.shots > 12 ? 'Sharpshooter' : ps.taken > 250 && !win ? 'Professional Target' : ps.shots < 14 && win ? 'Minimalist' : ps.best >= 3 ? 'Streak Machine' : 'Participation Trophy (Gold Plated)';
    // tournament progress
    const buttons = []; let again = Object.assign({}, cfg, { rematch: true });
    if (cfg.mode === 'tourney') {
      const T = S.tourney; if (win) { T.round = cfg.tourneyRound + 1; if (m.scores[1] > 0) T.flawless = false; stars += 5; rows.unshift(['Round', (cfg.tourneyRound + 1) + '/5']); }
      Save.save();
      if (win && cfg.tourneyRound >= 4) buttons.push({ label: 'The Finale!', action: () => Game.go('__call', () => Game.tourneyEnding()) });
      else if (win) buttons.push({ label: 'Next Round', action: () => Game.tourneyRound() });
      else buttons.push({ label: 'Retry Round', action: () => Game.go('match', again) });
      buttons.push({ label: 'Menu', action: () => Game.go('title') });
    } else if (cfg.mode === 'training') { buttons.push({ label: 'Menu', action: () => Game.go('title') }); }
    else {
      buttons.push({ label: cfg.mode === 'survival' || cfg.mode === 'target' ? 'Try Again' : 'Rematch', action: () => Game.go('match', again) });
      if (cfg.mode !== 'daily') buttons.push({ label: 'Change Arena', action: () => Game.go('arenas', { ret: 'results', cfg, res: Game.lastResults }) });
      buttons.push({ label: 'Menu', action: () => Game.go('title') });
    }
    stars = Math.max(1, Math.round(stars)); S.stars += stars;
    [...HATS.map(h => [h, 'hats', 'Hat']), ...TRAILS.map(h => [h, 'trails', 'Trail']), ...Object.keys(SKINS).map(k => [Object.assign({ id: k }, SKINS[k]), 'skins', 'Skin'])].forEach(([it, key, nm]) => { if (it.cost > 0 && !S.unlocked[key].includes(it.id) && it.cost > oldStars && it.cost <= S.stars) unlocks.push('Wardrobe: you can now afford the ' + it.name + ' (' + nm + ')!'); });
    Save.save();
    const pts = (win ? 45 : 10) + clamp(acc, 0, 100) * 0.3 + clamp(ps.best, 0, 5) * 4 + clamp(ps.dashes, 0, 10) - clamp(ps.deaths, 0, 10) * 1.5, grade = pts >= 82 ? 'S' : pts >= 68 ? 'A' : pts >= 52 ? 'B' : pts >= 38 ? 'C' : 'D';
    const res = { title, win, cfg, scoreLine, rows, stars, award, unlocks, buttons, grade, replay: m.replayBuf.slice(-80) };
    this.lastResults = res; this.bus.emit('matchEnd', { m, win });
    if (cfg.mode !== 'training') this.go('results', res);
  },

  /* ----- narrator + achievements + director wiring through the event bus ----- */
  say(cat, n) {
    const sc = this.scene; if (!(sc instanceof MatchScene) || sc.attract || !sc.p1) return; const now = sc.time; if (now - this.lastSay < 3.4 && cat !== 'win' && cat !== 'boss') return;
    const list = NARRATOR[cat]; if (!list) return; const line = pick(list).replace('{n}', mangle(n || 'Someone')); this.lastSay = now;
    sc.sub = { text: line, t: 0, len: line.length / 38, n: 0, pitch: rnd(0.8, 1.2) }; Sound.duck(0.4, line.length / 38 + 0.2); this.bus.emit('narrate', { line });
  },
  wire() {
    const b = this.bus, G = this;
    b.on('kill', ev => { if (ev.m && ev.m === G.scene && W3.arena) { W3.arena.cheer = 1.5; Sound.cheer(1); } }); b.on('callout', () => { if (W3.arena) W3.arena.cheer = Math.max(W3.arena.cheer, 0.6); Sound.cheer(0.5); }); b.on('matchEnd', ({ m }) => { if (!m.attract && W3.arena) W3.arena.cheer = 2.6; });
    b.on('matchStart', ({ m }) => { if (m.attract) return; G.lastSay = -99; m.scorePop = [0, 0, 0, 0]; setTimeout(() => G.say(m.cfg.boss ? 'boss' : m.cfg.rematch ? 'rematch' : 'start'), 600); });
    b.on('kill', ev => {
      const m = ev.m; if (!m || m.attract || m !== G.scene) return; const k = ev.killer, v = ev.victim;
      if (m.scorePop && k) { m.scorePop[k.team] = 1; G.tw.to(m.scorePop, k.team, 0, 0.6, Ease.outElastic); }
      if (!k || !k.human || v.isDrone) { if (v.human) G.say('lose'); return; }
      G.unlock('first'); if (k.stats.streak >= 3) G.unlock('streak3');
      let said = false; const my = m.scores[k.team], opp = Math.max(...m.scores.filter((s, i) => i !== k.team));
      if (m.kind === 'rounds' && m.humans.length === 1) {
        if (opp - (my - 1) >= 2 && my >= opp) { m.callout('COMEBACK!', '#ff9f43'); G.say('comeback'); said = true; }
        else if (k.stats.streak >= 4) { m.callout('UNSTOPPABLE!'); G.say('streak', k.name); said = true; }
        else if (k.stats.streak === 3) { m.callout('TRIPLE THREAT!'); G.say('streak', k.name); said = true; }
        else if (k.stats.streak === 2) { m.callout('DOUBLE TAP!'); said = true; }
        if (k.untouched && !said) { m.callout('UNTOUCHABLE!', '#5fd0ff'); G.say('flawless'); said = true; } else if (k.untouched) m.callout('UNTOUCHABLE!', '#5fd0ff');
        if (!said && my === m.limit - 1) { G.say('close'); said = true; }
        if (!said) { if (!m.stuff.firstDone) { m.stuff.firstDone = true; G.say('first'); } else G.say('kill', k.name); }
      } else G.say('kill', k.name);
    });
    b.on('matchEnd', ({ m, win }) => { if (m.attract) return; });
    b.on('idle', () => G.say('idle')); b.on('jellyPop', () => { if (Save.data.stats.pops >= 5) G.unlock('pop'); G.say('pop'); });
    b.on('teleport', () => { if (Math.random() < 0.25) G.say('tele'); });
    b.on('bossPhase', () => G.say('boss')); b.on('pacifist', () => G.unlock('pacifist'));
    b.on('secretButton', ({ f }) => { const sc = G.scene; G.unlock('dance'); if (sc && sc.mascot) { sc.mascot.dance = 6; sc.mascot.sign = 'GROOVE!'; sc.mascot.t = 4; } Sound.sfx('ding'); sc.fx.confetti(f.x, f.y, 30, 300); });
    b.on('director', e => { if (G.debugOn && G.scene && G.scene.feed) G.scene.feed.push({ t: 0, text: 'director: ' + e.what, col: '#9fffbf' }); });
    b.on('matchEnd', ({ m, win }) => { if (m.attract) return; G.say(win ? 'win' : 'lose'); });
  },

  /* ----- main loop: fixed 60 Hz update, interpolated render, capped dt ----- */
  loop(ts) {
    requestAnimationFrame(t => this.loop(t));
    if (this.crashed) return;
    try {
      let dt = (ts - this.last) / 1000; this.last = ts; if (!Number.isFinite(dt) || dt <= 0) dt = 1 / 60; dt = Math.min(dt, CFG.maxDt);
      this.fps = lerp(this.fps, 1 / dt, 0.05); this.rdt = dt;
      if (this.scene && this.scene !== this.scenes.boot && W3.pace(dt) === 'low' && this.adapt > 0) { this.adapt--; W3.scale = 1; this.applyQuality(); }
      Input.begin();
      if (Input.pressed.has('KeyM') && !Input.capture) Sound.toggleMute();
      if (Input.pressed.has('F3')) this.debugOn = !this.debugOn;
      if (Input.konamiHit) this.toggleSqueak();
      if (this.tr.busy) { Input.nav = {}; Input.ptr.length = 0; }
      this.tw.update(dt); const sc = this.scene;
      if (sc.frame) sc.frame(dt);
      let wait = false; if (this.tr.hold) { this.tr.hold += dt; if (this.tr.hold > 0.10 && !(W3.busy && (sc instanceof MatchScene || sc.isRace)) || this.tr.hold > 9) { this.tr.hold = 0; this.tw.to(this.tr, 'p', 0, 0.28, Ease.inOutQuad).then(() => { this.tr.busy = false; }); } else wait = sc instanceof MatchScene || !!sc.isRace; }
      let tsc = 1; if (wait) tsc = 0; else if (this.hs > 0) { this.hs -= dt; tsc = 0; } else if (this.slow.t > 0) { this.slow.t -= dt; tsc = this.slow.f; }
      this.tsc = tsc; this.acc += dt * tsc; let n = 0; const menu = !(sc instanceof MatchScene) && !sc.isRace && sc !== this.scenes.boot;
      while (this.acc >= TICK && n < 5) { if (sc.tick) sc.tick(TICK); if (menu) Back.tick(TICK); this.fx.update(TICK); this.texts.update(TICK); this.acc -= TICK; n++; }
      if (n >= 5) this.acc = 0;
      for (const t of this.toasts) t.t += dt; while (this.toasts.length && this.toasts[0].t > 3.6) this.toasts.shift();
      Sound.crowd((sc instanceof MatchScene || sc.isRace && sc.race) && !this.scene.paused ? 0.028 : 0); this.al = this.acc / TICK; W3.core.r.info.reset(); this.render(this.al); W3.endFrame();
      Input.end();
    } catch (e) { this.crash(e); }
  },
  render(al) {
    const c = ctx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, canvas.width, canvas.height); c.setTransform(L.k, 0, 0, L.k, 0, 0);
    this.scene.render(c, al); canvas.style.cursor = (this.scene instanceof MatchScene && this.scene.cursorHidden) ? 'none' : '';
    if ((this.scene === this.scenes.match || this.scene === this.scenes.racing) && !Input.touchUI && !this.scene.paused && !document.hasFocus()) { const w = Math.min(L.w - 30, 470), y = L.h * 0.70; glass(c, L.w / 2 - w / 2, y, w, 46, 0.88, 8); label(c, this.scene.isRace ? 'Click the road so your keys reach the game' : 'Click the arena so your keys reach the game', L.w / 2, y + 23, 18, '#ffc233', 'center', 'none'); }
    const busy = (this.scene === this.scenes.match || this.scene === this.scenes.racing) && !this.scene.paused; if (busy !== this.wasBusy) { this.wasBusy = busy; window.dispatchEvent(new CustomEvent('pew:play', { detail: busy })); }
    // toasts
    this.toasts.forEach((t, i) => { const k = Ease.outQuad(clamp(t.t / 0.22, 0, 1)), a = clamp((3.6 - t.t) / 0.4, 0, 1), w = Math.min(L.w - 20, 430), y = (this.scene instanceof MatchScene || this.scene === this.scenes.racing ? L.h - 150 - i * 60 : 14 + i * 58), x = (L.portrait ? L.w / 2 - w / 2 : L.w - w - 14) + (1 - k) * 40; c.save(); c.globalAlpha = a * k; glass(c, x, y, w, 50, 0.82, 7); c.fillStyle = t.col; c.fillRect(x + 9, y + 11, 4, 28); label(c, t.title, x + 24, y + (t.sub ? 17 : 26), 16, '#fff', 'left', 'none'); if (t.sub) label(c, t.sub, x + 24, y + 36, 12, '#b9c1cc', 'left', 'none'); c.restore(); });
    if (Save.data.settings.showFps && !this.debugOn) label(c, Math.round(this.fps) + ' FPS', 10, 14, 12, '#9fffbf', 'left');
    if (this.tr.p > 0.001) { // steel shutter between screens
      const p = Ease.inOutQuad(clamp(this.tr.p, 0, 1)), h = (L.h / 2 + 4) * p; c.save(); for (const s of [0, 1]) { const y = s ? L.h - h : 0, g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(s, '#15181d'); g.addColorStop(1 - s, '#2b3038'); c.fillStyle = g; c.fillRect(0, y, L.w, h); c.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 12; i++) { const q = s ? L.h - h + i * L.h / 24 : h - i * L.h / 24; if (q > y && q < y + h) c.fillRect(0, q, L.w, 1); } const e = s ? L.h - h : h; c.fillStyle = '#0a0c0f'; c.fillRect(0, s ? e : e - 10, L.w, 10); c.fillStyle = s ? '#ff3b4a' : '#3fa9ff'; c.fillRect(0, s ? e + 3 : e - 6, L.w, 3); }
      if (p > 0.85) { c.globalAlpha = (p - 0.85) / 0.15; drawPewLogo(c, L.w / 2, L.h / 2, performance.now() / 1000, 54); if (this.tr.hold > 0.5) label(c, 'Loading' + '...'.slice(0, 1 + Math.floor(this.tr.hold * 3) % 3), L.w / 2 - 34, L.h / 2 + 64, 17, '#dfe5ec', 'left', 'none'); } c.restore(); }
    if (this.debugOn && !(this.scene instanceof MatchScene)) label(c, 'FPS ' + this.fps.toFixed(0) + ' scene ' + this.name + ' particles ' + this.fx.count, 10, 14, 12, '#9fffbf', 'left');
    if (Save.data.settings.mute) label(c, 'MUTED', L.w - 12, L.h - 30, 12, '#ff9f9f', 'right'); W3.finish();
  }
};
Game.init();

}
