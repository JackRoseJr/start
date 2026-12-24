// Settings the child (or a grown-up) can change. Kept on this device.
import { get, put } from './state.js';

// key: [icon, word, default]. Each one is a big on/off switch in Settings.
export const SWITCHES = {
  Sound: {
    sfx: ['🔔', 'Sound effects', true],
    music: ['🎵', 'Music', true],
    speech: ['🗣️', 'Talking helper', true],
    buzz: ['📳', 'Buzz on snap', true],
  },
  Look: {
    dark: ['🌙', 'Dark menus', null], // null: follow the device
    contrast: ['◐', 'Strong colors', false],
    bigwords: ['🔠', 'Big words', false],
    calm: ['🐢', 'Less motion', null],
  },
  Movie: {
    onion: ['👻', 'Ghost pictures', true],
    grid: ['#️⃣', 'Guide lines', false],
    arrows: ['🕹️', 'Arrow buttons', true],
    bigstep: ['👣', 'Big arrow steps', false],
    repeat: ['🔁', 'Play again and again', true],
  },
  Hands: {
    lefty: ['🫲', 'Left hand', false],
    startpage: ['🏠', 'Start page', true],
    splash: ['✨', 'Opening show', true],
  },
};

export const prefs = {};
let chosen = {}; // only what somebody changed; the rest keeps following the device
const listeners = [];
export const onPrefs = (fn) => listeners.push(fn);

function defaults() {
  const media = (q) => typeof matchMedia === 'function' && matchMedia(q).matches;
  for (const group of Object.values(SWITCHES)) {
    for (const [key, [, , value]] of Object.entries(group)) prefs[key] = value;
  }
  prefs.dark = media('(prefers-color-scheme: dark)');
  prefs.calm = media('(prefers-reduced-motion: reduce)');
}

export function applyPrefs() {
  for (const key of ['dark', 'contrast', 'bigwords', 'calm', 'lefty', 'grid']) document.body.classList.toggle(key, !!prefs[key]);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', prefs.dark ? '#1c1c1e' : '#f2f2f7');
  for (const fn of listeners) fn();
}

export async function loadPrefs() {
  defaults();
  chosen = (await get('prefs')) || {};
  Object.assign(prefs, chosen);
  applyPrefs();
}

export function setPref(key, value) {
  prefs[key] = chosen[key] = value;
  put('prefs', { ...chosen });
  applyPrefs();
}

export function resetPrefs() {
  defaults();
  chosen = {};
  put('prefs', {});
  applyPrefs();
}
