// Shared helpers, the global game context (G), input and save data.
import * as THREE from 'three';
import { GAME } from './game.js';

export const TAU = Math.PI * 2;
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const angDamp = (a, b, k, dt) => {
  let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU;
  return a + d * (1 - Math.exp(-k * dt));
};

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 3D value noise
const hash = (x, y, z) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 ^ 0x5bd1e995);
  h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
export function noise(x, y = 0, z = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  let u = x - xi, v = y - yi, w = z - zi;
  u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w);
  const L = (dy, dz) => lerp(hash(xi, yi + dy, zi + dz), hash(xi + 1, yi + dy, zi + dz), u);
  return lerp(lerp(L(0, 0), L(1, 0), v), lerp(L(0, 1), L(1, 1), v), w);
}
export const fbm = (x, y, z, o = 4) => {
  let s = 0, a = .5, n = 0;
  for (let i = 0; i < o; i++) { s += a * noise(x, y, z); n += a; a *= .5; x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; z = z * 2.03 + 1.3; }
  return s / n;
};

// Everything that changes hands between modules hangs off G.
export const G = {
  scene: null, world: null, level: null, player: null, ents: [], fx: null, audio: null, gfx: null, ui: null,
  time: 0, mode: 'boot', shake: 0, slow: 0, flash: 0,
  addEnt(e) { this.ents.push(e); return e; },
};

// ---------- input ----------
/** Keyboard layouts. Escape always pauses, whatever else is changed. */
export const LAYOUTS = {
  standard: { up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'], jump: ['Space', 'KeyZ'], spin: ['KeyJ', 'KeyX', 'ShiftLeft', 'ShiftRight', 'KeyF'], duck: ['KeyK', 'KeyC', 'ControlLeft'], use: ['KeyE', 'Enter'], pause: ['KeyP'], map: ['KeyM'], retry: ['KeyR'], walk: ['KeyV'], restart: ['KeyT'] },
  left: { up: ['KeyW'], down: ['KeyS'], left: ['KeyA'], right: ['KeyD'], jump: ['Space'], spin: ['KeyQ', 'ShiftLeft'], duck: ['KeyC', 'KeyX'], use: ['KeyE'], pause: ['Digit1'], map: ['Tab'], retry: ['KeyR'], walk: ['KeyV'], restart: ['KeyT'] },
  right: { up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'], jump: ['ShiftRight', 'Numpad0'], spin: ['Slash', 'Enter'], duck: ['Period', 'ControlRight'], use: ['Quote', 'NumpadEnter'], pause: ['KeyP'], map: ['KeyM'], retry: ['Backspace'], walk: ['Comma'], restart: ['Semicolon'] },
};
/** Is this a box the player is typing in? */
export const typing = e => !!e?.matches?.('textarea,input:not([type=checkbox]):not([type=range]):not([type=file])');
export const Input = {
  held: {}, hit: {}, x: 0, y: 0, touch: { x: 0, y: 0 }, pad: { x: 0, y: 0 }, last: 'key', bot: null, codes: {},
  /** Current keys for each action: the chosen layout with the player's own changes on top. */
  keys() { const o = Save.o; return { ...LAYOUTS[o.layout] ?? LAYOUTS.standard, ...o.keys }; },
  remap() { this.codes = { Escape: 'pause' }; const k = this.keys(); for (const a of [...Object.keys(k), ...Object.keys(Save.o.keys)]) for (const c of k[a] ?? []) if (c !== 'Escape') this.codes[c] = a; this.held = {}; } /* the player's own keys win */,
  init() {
    this.remap();
    addEventListener('keydown', e => {
      if (e.defaultPrevented || e.ctrlKey && e.code !== 'ControlLeft' && e.code !== 'ControlRight' && G.mode !== 'play' || e.metaKey) return;
      const a = this.codes[e.code]; if (!a || (e.code !== 'Escape' && typing(e.target)) || (a !== 'pause' && e.target.matches?.('input,select'))) return;
      if (e.target.closest?.('button') && (a === 'use' || a === 'jump') && G.mode !== 'play') return;
      if (e.code === 'Tab' && G.mode !== 'play') return;
      e.preventDefault(); this.last = 'key'; if (!e.repeat) this.press(a);
    });
    addEventListener('keyup', e => { const a = this.codes[e.code]; if (a) this.held[a] = false; });
    addEventListener('blur', () => { this.held = {}; });
  },
  press(a) { this.held[a] = true; this.hit[a] = true; },
  release(a) { this.held[a] = false; },
  take(a) { const h = this.hit[a]; this.hit[a] = false; return !!h; },
  clear() { this.hit = {}; },
  poll() {
    const h = this.held;
    let x = (h.right ? 1 : 0) - (h.left ? 1 : 0), y = (h.up ? 1 : 0) - (h.down ? 1 : 0);
    x += this.touch.x + this.pad.x; y += this.touch.y + this.pad.y;
    if (this.bot) { x = this.bot.x; y = this.bot.y; }
    const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
    this.x = x; this.y = y;
  },
};

// ---------- settings and saves ----------
const calm = () => { try { return matchMedia('(prefers-reduced-motion:reduce)').matches; } catch { return false; } };
/** Every setting and its normal value. Settings are shared by all save slots. */
export const defaults = () => ({
  q: 'auto', music: .6, sfx: .8, master: 1, voice: 1, mute: false, shake: true, rumble: true, vib: 1,
  diff: 'standard', lives: false, shield: false, safe: false, speed: 100, chase: 100, traps: 100, rescue: 'off', ring: true, hold: false, run: false, pity: true, keep: false,
  timer: false, bar: true, size: 'm', hud: true, fps: false, split: true, trail: true,
  layout: 'standard', keys: {}, pad: {}, mouse: false, dead: 20, inv: false, fly: 100, lefty: false, tsize: 100, float: false,
  bright: 100, dist: 100, calm: calm(), soft: false, limit: 0, glow: 100, danger: false,
  text: 'm', talk: 'normal', auto: false, plain: false, contrast: false, captions: false, skip: false, saw: {},
  aglide: false, aim: false, edge: false, tapduck: false, pull: false, edgesnd: false, foes: 100, short: false, longinv: false, cpshield: false, top: true, count: false, idle: true,
  ghost: false, pace: false, beacon: false, point: false, arrow: true, only: false, kind: 'all', addkey: false, swap: false, look: true, curve: false, vibhurt: false, tfade: 100, tin: 0, tapjump: false, tbuzz: false, wheel: true,
  menu: 'm', filter: 'none', con: 100, sat: 100, lamp: false, haze: 100, dots: 100, inset: 0, solid: false, fade: false, remind: false,
  aloud: false, wide: false, cap: 'm', stay: 100, night: false, pmusic: 'quiet', steps: true, v: 2,
});
/** Settings with a fixed list of choices. */
const CHOICE = { q: ['auto', 'low', 'medium', 'high', 'ultra'], diff: ['relaxed', 'standard', 'brave', 'custom'], rescue: ['off', 'once', 'always'], size: ['s', 'm', 'l'], text: ['s', 'm', 'l'], cap: ['s', 'm', 'l'], menu: ['s', 'm', 'l'], talk: ['slow', 'normal', 'fast', 'instant'], layout: Object.keys(LAYOUTS), limit: [0, 30, 60], filter: ['none', 'protan', 'deutan', 'tritan'], pmusic: ['quiet', 'same', 'off'], kind: ['all', 'run', 'side', 'chase', 'ride', 'flight'] };
export const RANGE = { speed: [60, 100], chase: [60, 110], traps: [50, 120], foes: [50, 120], dead: [5, 50], fly: [50, 150], tsize: [70, 140], tfade: [20, 100], tin: [0, 80], bright: [70, 150], glow: [0, 150], dist: [85, 135], con: [70, 150], sat: [0, 160], haze: [30, 100], dots: [20, 100], inset: [0, 60], stay: [100, 300] };
/** Keep only settings that make sense: a backup file can hold anything. */
export function cleanOpt(p) {
  const d = defaults(), o = {}; if (!p || typeof p !== 'object') return o; const list = (v, ok) => Array.isArray(v) && v.length > 0 && v.length < 9 && v.every(ok), acts = Object.keys(LAYOUTS.standard);
  for (const k in d) { const v = p[k]; if (k === 'saw' || k === 'v' || v === undefined) continue; if (CHOICE[k]) { if (CHOICE[k].includes(v)) o[k] = v; } else if (k === 'keys') o.keys = Object.fromEntries(Object.entries(v ?? {}).filter(([a, c]) => acts.includes(a) && list(c, q => typeof q === 'string' && /^\w{1,20}$/.test(q)))); else if (k === 'pad') o.pad = Object.fromEntries(Object.entries(v ?? {}).filter(([a, c]) => acts.includes(a) && list(c, q => Number.isInteger(q) && q >= 0 && q < 32))); else if (typeof d[k] === 'boolean') { if (typeof v === 'boolean') o[k] = v; } else if (Number.isFinite(v)) o[k] = clamp(v, ...(RANGE[k] ?? [0, 1])); }
  return o;
}
const fresh = () => ({ started: false, done: {}, prism: {}, stamp: {}, best: {}, split: {}, skip: {}, lives: 5, sparks: 0, seen: {}, few: {}, name: '', when: 0, resume: null, last: null, stat: { time: 0, falls: 0, foes: 0, jars: 0, jumps: 0, sweets: 0 }, opt: defaults() });
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); return true; } catch { return false; } };
export const Save = {
  d: null, slot: 1,
  get o() { return this.d.opt; },
  key(n = this.slot) { return GAME.save + (n > 1 ? '-slot' + n : ''); },
  peek(n) { const s = n === this.slot ? this.d : read(this.key(n)); return s && { ...fresh(), ...s, stat: { ...fresh().stat, ...s.stat } }; },
  load(n) {
    this.slot = n ?? (+read(GAME.save + '-slot') || 1); if (n) write(GAME.save + '-slot', String(n));
    const s = read(this.key()), o = read(GAME.save + '-settings') ?? s?.opt; this.d = { ...fresh(), ...s, stat: { ...fresh().stat, ...s?.stat }, opt: { ...defaults(), ...o } };
    if (o && o.v === undefined) this.d.opt.v = 1; if (this.d.opt.rumble === false && o?.vib === undefined) this.d.opt.vib = 0;
  },
  store() { if (this.d.started) this.d.when = Date.now(); write(this.key(), this.d); write(GAME.save + '-settings', this.d.opt); },
  wipe() { const o = this.d.opt; this.keep(); this.d = fresh(); this.d.opt = o; this.store(); },
  /** Text holding this slot's progress, and the reverse. Anything that is not a save for this game is refused. */
  out() { const { opt: { saw, ...settings }, resume, ...d } = this.d; void saw; void resume; return JSON.stringify({ game: GAME.save, version: 2, progress: d, settings }); },
  in(text) {
    let j; try { j = JSON.parse(text); } catch { return false; } const p = j?.progress; if (j?.game !== GAME.save || !p || typeof p !== 'object') return false;
    const f = fresh(), num = (v, d, hi) => Number.isFinite(v) ? Math.min(hi, Math.max(0, v)) : d, ids = new Set(GAME.order.flat()), map = (m, ok) => Object.fromEntries(Object.entries(m && typeof m === 'object' ? m : {}).filter(([k, v]) => ids.has(k) && ok(v))), n = v => Number.isFinite(v) && v >= 0;
    const d = { ...f, started: true, done: map(p.done, n), prism: map(p.prism, n), stamp: map(p.stamp, v => [1, 2, 3].includes(v)), best: map(p.best, n), split: map(p.split, v => Array.isArray(v) && v.every(n)), skip: map(p.skip, n), few: map(p.few, n), name: String(p.name ?? '').slice(0, 20), lives: num(p.lives, 5, 99), sparks: num(p.sparks, 0, 99), act: p.act === 2 ? 2 : 1, seen: Object.fromEntries(Object.keys(p.seen ?? {}).slice(0, 60).map(k => [k, 1])) };
    for (const k in f.stat) d.stat[k] = num(p.stat?.[k], 0, 1e9); d.opt = Object.assign(this.d.opt, cleanOpt(j.settings)); this.keep(); this.d = d; this.store(); return true;
  },
  /** Put a slot aside before it is replaced, and bring it back. */
  keep(n = this.slot) { const s = n === this.slot ? this.d : read(this.key(n)); if (s?.started) { const { opt, ...d } = s; void opt; write(GAME.save + '-undo', { slot: n, d }); } },
  get kept() { return read(GAME.save + '-undo'); },
  undo() { const u = this.kept; if (!u?.d?.started) return 0; const now = read(this.key(u.slot)); write(this.key(u.slot), u.d); try { if (now?.started) { delete now.opt; write(GAME.save + '-undo', { slot: u.slot, d: now }); } else localStorage.removeItem(GAME.save + '-undo'); } catch { /* storage blocked */ } if (u.slot === this.slot) this.load(this.slot); return u.slot; },
  copy(n) { this.keep(n); const { opt, ...d } = this.d; void opt; write(this.key(n), d); this.each((g, id) => write(this.gkey(id, n), g)); },
  erase() { this.wipe(); this.each((g, id) => { try { localStorage.removeItem(this.gkey(id)); } catch { /* storage blocked */ } }); },
  /** The path of the best run through a level, ten points a second. */
  gkey(id, n = this.slot) { return `${GAME.save}-run${n}-${id}`; },
  ghost(id) { const g = read(this.gkey(id)); return Array.isArray(g) && g.length > 5 && g.every(Number.isFinite) ? g : null; },
  setGhost(id, a) { return write(this.gkey(id), a); },
  each(f) { for (const id of GAME.order.flat()) { const g = read(this.gkey(id)); if (g) f(g, id); } },
  has(id) { return !!this.d.done[id]; },
  /** Finished, or skipped: enough to open what comes next. */
  past(id) { return !!(this.d.done[id] || this.d.skip[id]); },
};
