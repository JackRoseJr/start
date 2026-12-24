// The opening show, the start page, the pause menu, settings and key help.
import { $, el, button, toast, closeSheet, sheet, behind, minimise, foldable } from './ui.js';
import { prefs, SWITCHES, setPref, resetPrefs } from './prefs.js';
import { holdSound, resumeSound } from './audio.js';
import { DEMO_COUNT } from './demos.js';
import { get } from './state.js';

export const KEYS = [
  ['← → ↑ ↓', 'Move the picked thing'], ['Shift + ↑ ↓', 'Lift and lower'], ['R', 'Snap a picture'], ['Space', 'Play or pause'],
  ['Esc', 'Pause menu, or close'], ['Z', 'Undo'], ['Y', 'Redo'], ['1 2 3 4', 'Make, Set, Animate, Share'], ['Delete', 'Remove the picked thing'],
  [', .', 'Picture before or after'], ['+ −', 'Zoom'], ['0', 'Look from the front'], ['H', 'Hide the buttons'], ['D', 'Demo movies'], ['?', 'This list'],
];

// ---------- splash ----------
export function endSplash() {
  const splash = $('#splash');
  if (!splash) return Promise.resolve();
  return new Promise((done) => {
    let gone = false;
    const leave = () => {
      if (gone) return;
      gone = true;
      splash.classList.add('bye');
      setTimeout(() => { splash.remove(); done(); }, prefs.calm ? 20 : 280);
    };
    const wait = !prefs.splash ? 0 : prefs.calm ? 300 : Math.max(0, 2600 - performance.now() + (window.splashAt || 0));
    splash.addEventListener('pointerdown', leave);
    window.addEventListener('keydown', leave, { once: true });
    setTimeout(leave, wait);
  });
}

export class Menus {
  constructor(app) {
    this.app = app;
    this.home = $('#home');
    this.menu = $('#menu');
    this.back = null; // where focus goes after closing
    window.addEventListener('keydown', (e) => this.key(e), true);
    $('#pause').addEventListener('click', () => this.pause());
    document.addEventListener('visibilitychange', () => { if (document.hidden && app.player.playing && !app.tutorial.running) this.pause(); });
  }

  get open() { return !this.home.hidden || !this.menu.hidden; }

  show(layer, kids, label) {
    this.back ||= document.activeElement;
    const box = el('div', 'menu-box');
    const phone = label === 'Pause menu';
    const list = kids.filter(Boolean);
    layer.classList.remove('mini');
    layer.classList.toggle('phone-layer', phone);
    const hide = () => minimise(layer, phone ? [button('▶️', 'Resume', () => box.querySelector('[data-id="menu-resume"]').click(), { id: 'mini-resume' })] : []);
    if (phone) {
      box.classList.add('phone');
      const status = el('div', 'status');
      const now = new Date();
      status.append(el('b', '', `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')}`), el('i', 'island'), el('span', '', '📶 🔋'));
      const screen = el('div', 'screen');
      let group = null, kind = '';
      for (const kid of list) {
        if (kid.tagName !== 'BUTTON') { screen.append(kid); group = null; continue; }
        const k = kid.classList.contains('switch') ? 'switch' : kid.classList.contains('main') ? 'main' : 'item';
        if (!group || k !== kind) screen.append((group = el('div', 'group')));
        kind = k;
        group.append(kid);
      }
      const bar = el('button', 'home-bar');
      bar.type = 'button';
      bar.dataset.id = 'menu-hide';
      bar.setAttribute('aria-label', 'Hide menu');
      bar.append(el('span', '', 'Hide menu'), el('i'));
      bar.addEventListener('click', hide);
      box.append(status, screen, bar);
    } else {
      box.append(button('⌄', 'Hide menu', hide, { id: 'menu-hide', cls: 'line hide-menu' }));
      let section = null;
      for (const kid of list) {
        if (kid.tagName === 'H3') { box.append((section = el('section'))); section.append(kid); foldable(kid, label + '/' + kid.textContent); }
        else if (section && kid.dataset.id !== 'settings-back') section.append(kid);
        else box.append(kid);
      }
    }
    layer.replaceChildren(box);
    layer.setAttribute('aria-label', label);
    layer.hidden = false;
    behind(true);
    (box.querySelector('.main') || box.querySelector('button:not(.hide-menu)'))?.focus({ preventScroll: true });
  }

  close() {
    this.home.hidden = this.menu.hidden = true;
    this.home.replaceChildren();
    this.menu.replaceChildren();
    behind(false);
    this.back?.focus?.({ preventScroll: true });
    this.back = null;
  }

  item(icon, word, fn, id, extra) {
    const b = button(icon, word, fn, { id, cls: 'line' + (extra ? ' ' + extra : '') });
    b.append(el('span', 'go', '›'));
    return b;
  }

  // ---------- start page ----------
  async start() {
    const app = this.app;
    if (app.tutorial.running) app.tutorial.end();
    app.flat.hide();
    app.player.stop();
    closeSheet();
    this.menu.hidden = true;
    const d = app.doc;
    const mine = await get('mine');
    const has = d.frames.length || d.actors.length || (d.demo !== undefined && mine);
    const first = !(await get('seen'));
    const title = el('h1', '', 'Origami Studio');
    const sub = el('p', 'sub', 'Fold it. Pose it. Snap it.');
    const by = el('p', 'sub small', 'Produced by Jack Orville Rose Jr');
    const info = has && d.demo === undefined ? el('p', 'sub small', `Your movie: ${d.frames.length} pictures, ${d.actors.length} friends`) : null;
    this.show(this.home, [
      el('div', 'logo', '🕊️'), title, sub, by,
      has ? this.item('▶️', 'Keep going', async () => { this.close(); if (app.doc.demo !== undefined && mine) await app.openSaved(mine); }, 'home-continue', 'main') : null,
      this.item('✨', 'New movie', () => this.newMovie(first, d.demo === undefined ? d.frames.length : mine), 'home-new', has ? '' : 'main'),
      this.item('🍿', 'Play demo', () => { this.close(); app.playDemo(); }, 'home-demo'),
      this.item('🎞️', `Pick from ${DEMO_COUNT} 3D movies`, () => { this.close(); app.demos(); }, 'home-movies'),
      this.item('✏️', '2D studio', () => { this.close(); app.flat.show(); }, 'home-2d'),
      this.item('🖍️', 'Pick a 2D demo', () => { this.close(); app.flat.demos(); }, 'home-2d-demos'),
      this.item('⭐', `At start: ${app.openingName()}`, () => app.pickOpening(() => this.start()), 'home-opening'),
      this.item('❓', 'How to play', () => { this.close(); app.tutorial.start(); }, 'home-help'),
      this.item('⚙️', 'Settings', () => this.settings(() => this.start()), 'home-settings'),
      info,
    ], 'Start page');
  }

  newMovie(first, worthKeeping) {
    const app = this.app;
    const go = async () => {
      this.close();
      await app.newMovie();
      if (first) { app.markSeen(); app.tutorial.start(); }
    };
    if (!worthKeeping) return go();
    this.show(this.home, [
      el('div', 'logo', '✨'), el('h1', '', 'Start a new movie?'), el('p', 'sub', 'Undo brings the old one back.'),
      this.item('✅', 'Yes, new movie', go, 'yes', 'main'),
      this.item('↩️', 'No, go back', () => this.start(), 'no'),
    ], 'Start a new movie?');
  }

  // ---------- pause ----------
  pause() {
    const app = this.app;
    if (app.flat.open) return app.flat.menu();
    if (app.exporting || app.flat.exporting || !this.home.hidden) return;
    closeSheet();
    const playing = app.player.playing;
    if (playing) app.player.pause();
    holdSound();
    const resume = () => this.resume();
    const d = app.doc;
    const demo = d.demo !== undefined;
    this.show(this.menu, [
      el('h1', '', playing ? 'Paused' : 'Menu'),
      playing ? el('p', 'sub', `Picture ${app.player.shown + 1} of ${d.frames.length}`) : null,
      this.item('▶️', playing ? 'Resume' : 'Back to my work', resume, 'menu-resume', 'main'),
      playing ? this.item('⏮️', 'Start over', () => { this.resume(); app.player.rewind(); }, 'menu-restart') : null,
      playing ? this.item('⏹️', 'Stop movie', () => { this.close(); resumeSound(); app.player.stop(); }, 'menu-stop') : null,
      !playing && d.frames.length ? this.item('🎬', 'Play my movie', () => { resume(); app.player.start({ loop: prefs.repeat }); }, 'menu-play') : null,
      this.item('🍿', demo && playing ? 'Next demo' : 'Play demo', () => { this.close(); resumeSound(); app.player.stop(); app.playDemo(demo && playing ? d.demo + 1 : undefined); }, 'menu-demo'),
      this.item('🎞️', demo ? 'Pick another demo' : 'Pick a demo', () => { this.close(); resumeSound(); app.player.stop(); app.demos(); }, 'menu-pick'),
      this.item('✏️', 'Go to 2D', () => { this.close(); resumeSound(); app.flat.show(); }, 'menu-2d'),
      this.switchRow('repeat', '🔁', 'Play again and again', () => { app.player.loop = prefs.repeat; }),
      this.switchRow('sfx', '🔔', 'Sound effects'),
      this.switchRow('music', '🎵', 'Music'),
      this.item('⚙️', 'Settings', () => this.settings(() => this.pause()), 'menu-settings'),
      this.item('▾', 'Show or hide menus', () => { this.resume(); app.player.stop(); app.foldPanel(); }, 'menu-folds'),
      playing ? null : this.item('⌨️', 'Keys', () => { this.close(); resumeSound(); this.keys(); }, 'menu-keys'),
      this.item('🏠', 'Start page', () => { resumeSound(); app.player.stop(); this.close(); this.start(); }, 'menu-home'),
    ], 'Pause menu');
  }

  resume() {
    this.close();
    resumeSound();
    this.app.player.unpause();
  }

  // What next, when a demo has finished.
  endCard({ title, again, next, pick, keep, opening, home }) {
    const go = (fn) => () => { this.close(); fn(); };
    const chosen = prefs.opening === opening;
    this.show(this.menu, [
      el('div', 'logo', '🎉'), el('h1', '', 'The End'), el('p', 'sub', title),
      this.item('▶️', 'Next demo', go(next), 'end-next', 'main'),
      this.item('🎞️', 'Pick another demo', go(pick), 'end-pick'),
      this.item('🔁', 'Watch again', go(again), 'end-again'),
      this.item('✏️', 'Play with this one', go(keep), 'end-keep'),
      this.item(chosen ? '✅' : '⭐', chosen ? 'Plays at start' : 'Play this one at start', () => { setPref('opening', chosen ? null : opening); this.endCard({ title, again, next, pick, keep, opening, home }); }, 'end-opening'),
      this.item('🏠', 'Start page', go(home), 'end-home'),
    ], 'Demo finished');
  }

  switchRow(key, icon, word, after) {
    const b = button(icon, word, () => {
      setPref(key, !prefs[key]);
      b.setAttribute('aria-checked', String(!!prefs[key]));
      after?.();
    }, { id: 'set-pref-' + key, cls: 'line switch' });
    b.setAttribute('role', 'switch');
    b.setAttribute('aria-checked', String(!!prefs[key]));
    b.append(el('span', 'track'));
    return b;
  }

  settings(back) {
    const layer = this.home.hidden ? this.menu : this.home;
    const kids = [el('h1', '', 'Settings'), this.item('‹', 'Back', back, 'settings-back')];
    for (const [group, switches] of Object.entries(SWITCHES)) {
      kids.push(el('h3', '', group));
      for (const [key, [icon, word]] of Object.entries(switches)) kids.push(this.switchRow(key, icon, word));
    }
    kids.push(el('h3', '', 'More'));
    kids.push(this.item('⭐', `At start: ${this.app.openingName()}`, () => this.app.pickOpening(() => this.settings(back)), 'settings-opening'));
    if (document.documentElement.requestFullscreen) {
      kids.push(this.item('⛶', 'Full screen', () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => toast('Full screen isn’t allowed here')), 'settings-full'));
    }
    kids.push(this.item('♻️', 'Reset settings', () => { resetPrefs(); this.settings(back); toast('Settings are fresh again'); }, 'settings-reset'));
    this.show(layer, kids, 'Settings');
  }

  keys() {
    sheet('Keys', [{ items: KEYS.map(([k, what]) => {
      const row = el('div', 'keyline');
      row.append(el('kbd', '', k), el('span', '', what));
      return row;
    }), list: true }]);
  }

  flatKey(e, typing) {
    const app = this.app, flat = app.flat;
    const stop = () => { e.preventDefault(); e.stopPropagation(); };
    if (e.key === 'Escape') {
      stop();
      if (!$('#sheet').hidden) { if (!app.exporting && !flat.exporting) closeSheet(); }
      else if (!this.menu.hidden) { this.close(); resumeSound(); flat.paused = false; }
      else if (this.home.hidden) flat.menu();
      return;
    }
    if (typing || flat.exporting || this.open || !$('#sheet').hidden) { if (this.open) e.stopPropagation(); return; }
    if (e.key === ' ' && !(e.target instanceof HTMLButtonElement)) { stop(); if (flat.playing) flat.menu(); else flat.start({ loop: prefs.repeat }); return; }
    if (!flat.playing && flat.key(e)) stop();
  }

  key(e) {
    const app = this.app;
    if (!app.ready || $('#splash') || e.ctrlKey || e.metaKey || e.altKey) return;
    const typing = e.target instanceof HTMLInputElement && e.target.type !== 'range';
    if (app.flat.open) return this.flatKey(e, typing);
    const stop = () => { e.preventDefault(); e.stopPropagation(); };
    if (e.key === 'Escape') {
      stop();
      if (!$('#sheet').hidden) { if (!app.exporting) closeSheet(); }
      else if (!this.menu.hidden) this.resume();
      else if (this.home.hidden) this.pause();
      return;
    }
    if (typing || app.exporting) return;
    if (e.key === ' ' && !(e.target instanceof HTMLButtonElement)) {
      stop();
      if (!this.menu.hidden) this.resume();
      else if (!this.home.hidden || !$('#sheet').hidden) return;
      else if (app.player.playing) this.pause();
      else app.player.start({ loop: prefs.repeat });
      return;
    }
    if (this.open) { e.stopPropagation(); return; } // the app behind must not move
    if (!$('#sheet').hidden || app.player.playing || app.tutorial.running) return;
    const k = e.key.toLowerCase();
    const frame = (by) => {
      const n = app.doc.frames.length;
      if (n && app.mode === app.modes.animate) app.modes.animate.select((app.doc.cur + by + n) % n);
    };
    const act = {
      z: () => app.history('undo'), y: () => app.history('redo'),
      1: () => app.setMode('make'), 2: () => app.setMode('set'), 3: () => app.setMode('animate'), 4: () => app.setMode('share'),
      delete: () => app.removePicked(), backspace: () => app.removePicked(),
      ',': () => frame(-1), '.': () => frame(1), '+': () => app.zoom(0.85), '=': () => app.zoom(0.85), '-': () => app.zoom(1.18),
      0: () => app.resetView(), h: () => app.toggleClean(), d: () => app.demos(), '?': () => this.keys(),
    }[k];
    if (act) { stop(); act(); }
  }
}
