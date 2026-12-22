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
  standard: { up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'], jump: ['Space', 'KeyZ'], spin: ['KeyJ', 'KeyX', 'ShiftLeft', 'ShiftRight', 'KeyF'], duck: ['KeyK', 'KeyC', 'ControlLeft'], use: ['KeyE', 'Enter'], pause: ['KeyP'], map: ['KeyM'], retry: ['KeyR'] },
  left: { up: ['KeyW'], down: ['KeyS'], left: ['KeyA'], right: ['KeyD'], jump: ['Space'], spin: ['KeyQ', 'ShiftLeft'], duck: ['KeyC', 'KeyX'], use: ['KeyE'], pause: ['Digit1'], map: ['Tab'], retry: ['KeyR'] },
  right: { up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'], jump: ['ShiftRight', 'Numpad0'], spin: ['Slash', 'Enter'], duck: ['Period', 'ControlRight'], use: ['Quote', 'NumpadEnter'], pause: ['KeyP'], map: ['KeyM'], retry: ['Backspace'] },
};
export const Input = {
  held: {}, hit: {}, x: 0, y: 0, touch: { x: 0, y: 0 }, pad: { x: 0, y: 0 }, last: 'key', bot: null, codes: {},
  /** Current keys for each action: the chosen layout with the player's own changes on top. */
  keys() { const o = Save.o; return { ...LAYOUTS[o.layout] ?? LAYOUTS.standard, ...o.keys }; },
  remap() { this.codes = { Escape: 'pause' }; const k = this.keys(); for (const a in k) for (const c of k[a]) if (c !== 'Escape') this.codes[c] = a; this.held = {}; },
  init() {
    this.remap();
    addEventListener('keydown', e => {
      if (e.defaultPrevented || e.ctrlKey && e.code !== 'ControlLeft' && e.code !== 'ControlRight' && G.mode !== 'play' || e.metaKey) return;
      const a = this.codes[e.code]; if (!a || (a !== 'pause' && e.target.matches?.('input,select,textarea'))) return;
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
});
const fresh = () => ({ started: false, done: {}, prism: {}, stamp: {}, best: {}, split: {}, skip: {}, lives: 5, sparks: 0, seen: {}, resume: null, last: null, stat: { time: 0, falls: 0, foes: 0, jars: 0, jumps: 0, sweets: 0 }, opt: defaults() });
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
    if (this.d.opt.rumble === false && o?.vib === undefined) this.d.opt.vib = 0;
  },
  store() { write(this.key(), this.d); write(GAME.save + '-settings', this.d.opt); },
  wipe() { const o = this.d.opt; this.d = fresh(); this.d.opt = o; this.store(); },
  /** Text holding this slot's progress, and the reverse. Anything that is not a save for this game is refused. */
  out() { const { opt, ...d } = this.d; void opt; return JSON.stringify({ game: GAME.save, version: 1, progress: d }); },
  in(text) {
    let j; try { j = JSON.parse(text); } catch { return false; } const p = j?.progress; if (j?.game !== GAME.save || !p || typeof p !== 'object') return false;
    const f = fresh(), num = (v, d, hi) => Number.isFinite(v) ? Math.min(hi, Math.max(0, v)) : d, ids = new Set(GAME.order.flat()), map = (m, ok) => Object.fromEntries(Object.entries(m && typeof m === 'object' ? m : {}).filter(([k, v]) => ids.has(k) && ok(v))), n = v => Number.isFinite(v) && v >= 0;
    const d = { ...f, started: true, done: map(p.done, n), prism: map(p.prism, n), stamp: map(p.stamp, v => [1, 2, 3].includes(v)), best: map(p.best, n), split: map(p.split, v => Array.isArray(v) && v.every(n)), skip: map(p.skip, n), lives: num(p.lives, 5, 99), sparks: num(p.sparks, 0, 99), act: p.act === 2 ? 2 : 1, seen: Object.fromEntries(Object.keys(p.seen ?? {}).slice(0, 60).map(k => [k, 1])) };
    for (const k in f.stat) d.stat[k] = num(p.stat?.[k], 0, 1e9); d.opt = this.d.opt; this.d = d; this.store(); return true;
  },
  has(id) { return !!this.d.done[id]; },
  /** Finished, or skipped: enough to open what comes next. */
  past(id) { return !!(this.d.done[id] || this.d.skip[id]); },
};
