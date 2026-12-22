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
const KEYS = {
  KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
  Space: 'jump', KeyZ: 'jump', KeyJ: 'spin', KeyX: 'spin', ShiftLeft: 'spin', ShiftRight: 'spin', KeyF: 'spin',
  KeyK: 'duck', KeyC: 'duck', ControlLeft: 'duck', KeyE: 'use', Enter: 'use', Escape: 'pause', KeyP: 'pause',
};
export const Input = {
  held: {}, hit: {}, x: 0, y: 0, touch: { x: 0, y: 0 }, pad: { x: 0, y: 0 }, last: 'key', bot: null,
  init() {
    addEventListener('keydown', e => {
      const a = KEYS[e.code]; if (!a || (a !== 'pause' && e.target.matches?.('input,select'))) return;
      if (e.target.closest?.('button') && (a === 'use' || a === 'jump') && G.mode !== 'play') return;
      e.preventDefault(); this.last = 'key'; if (!e.repeat) this.press(a);
    });
    addEventListener('keyup', e => { const a = KEYS[e.code]; if (a) this.held[a] = false; });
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

// ---------- save ----------
const fresh = () => ({ started: false, done: {}, prism: {}, stamp: {}, best: {}, lives: 5, sparks: 0, seen: {}, opt: { q: 'auto', music: .6, sfx: .8, shake: true, rumble: true } });
export const Save = {
  d: fresh(),
  load() { try { const s = JSON.parse(localStorage.getItem(GAME.save)); if (s) this.d = { ...fresh(), ...s, opt: { ...fresh().opt, ...s.opt } }; } catch { /* storage blocked */ } },
  store() { try { localStorage.setItem(GAME.save, JSON.stringify(this.d)); } catch { /* storage blocked */ } },
  wipe() { const o = this.d.opt; this.d = fresh(); this.d.opt = o; this.store(); },
  has(id) { return !!this.d.done[id]; },
};
