// Five steps with a pointing hand that end in a finished 3-second movie.
import * as THREE from 'three';
import { $, el, button, closeSheet, toast } from './ui.js';
import { clone, emptyDoc, put } from './state.js';
import { worldFrom } from './world.js';
import { silence } from './audio.js';
import { prefs } from './prefs.js';

const STEPS = [
  { say: 'Add a friend', icon: '➕', target: () => $('#sheet:not([hidden]) [data-id="friend-dog"]') || $('[data-id="anim-add"]'), done: 'added' },
  { say: 'Take a picture', icon: '📸', target: () => $('#snap'), done: 'snap' },
  { say: 'Drag your friend', icon: '👉', target: null, done: 'moved' },
  { say: 'Take a picture', icon: '📸', target: () => $('#snap'), done: 'snap' },
  { say: 'Tap Magic', icon: '🪄', target: () => $('[data-id="anim-magic"]'), done: 'magic' },
];

export class Tutorial {
  constructor(app) {
    this.app = app;
    this.step = -1;
    this.hand = $('#hand');
    this.card = $('#guide');
    app.listeners.push((name) => this.hear(name));
  }

  get running() { return this.step >= 0; }

  start() {
    const app = this.app;
    if (this.running) return;
    closeSheet();
    app.player.stop();
    // Work on a blank movie, and give the child's own movie back afterwards.
    this.before = clone(app.doc);
    app.store.flush();
    app.store.paused = true;
    const meadow = app.maps.find((m) => m.id === 'meadow');
    app.store.doc = emptyDoc(worldFrom(meadow));
    app.store.doc.speed = 'slow';
    app.store.doc.next = this.before.next;
    app.store.past = [];
    app.store.future = [];
    app.store.last = JSON.stringify(app.store.doc);
    app.sel = null;
    app.movieCam = { t: [0, 1.1, 0], theta: 0, phi: 1.28, dist: 9.5 };
    app.setMode('animate');
    app.engine.setCam(app.movieCam);
    app.refresh();
    this.step = 0;
    this.show();
    this.timer = setInterval(() => this.place(), 90);
  }

  show() {
    const s = STEPS[this.step];
    const dots = el('div', 'dots', STEPS.map((_, i) => (i <= this.step ? '●' : '○')).join(''));
    this.card.replaceChildren(el('span', 'big', s.icon), el('b', '', s.say), dots, button('✖️', 'Skip', () => this.end(), { id: 'skip' }));
    this.card.hidden = false;
    this.speak(s.say);
    this.place();
  }

  speak(text) {
    if (prefs.speech === false) return;
    try {
      speechSynthesis.cancel();
      speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    } catch { /* quiet phones still see the pictures */ }
  }

  place() {
    if (!this.running) return;
    const s = STEPS[this.step];
    let at = null;
    const away = this.app.mode !== this.app.modes.animate; // wandered off: point the way back
    if (away || s.target) {
      const t = away ? $('[data-id="tab-animate"]') : s.target();
      if (t) {
        const r = t.getBoundingClientRect();
        at = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      }
    } else {
      const a = this.app.doc.actors[0], rec = a && this.app.actors.get(a.id);
      if (rec) {
        const p = this.app.engine.toScreen(rec.obj.position.clone().add(new THREE.Vector3(0, 0.6, 0)));
        const slide = (performance.now() % 1500) / 1500;
        at = { x: p.cx + slide * 110, y: p.cy };
      }
    }
    this.hand.hidden = !at || !!this.app.menus?.open;
    if (at) this.hand.style.transform = `translate(${at.x - 14}px, ${at.y + 2}px)`;
  }

  hear(name) {
    if (!this.running || name !== STEPS[this.step].done) return;
    const app = this.app;
    if (this.step === 4) return this.finale();
    this.step++;
    // give the screen a beat before pointing at the next thing
    setTimeout(() => { if (this.running) this.show(); }, 60);
    if (name === 'added') app.mode.refresh();
  }

  tap() {}

  finale() {
    const app = this.app;
    // 9 pictures x 4 ticks = 36 ticks = exactly 3 seconds.
    const anim = app.modes.animate;
    this.step = -1;
    clearInterval(this.timer);
    this.hand.hidden = true;
    while (app.doc.frames.length < 9) {
      app.doc.cur = 0;
      anim.magic(Math.min(9 - app.doc.frames.length, 4));
    }
    app.doc.music = 'happy';
    anim.refresh();
    this.card.replaceChildren(el('span', 'big', '🎉'), el('b', '', 'You made a movie!'));
    this.speak('You made a movie!');
    app.player.start({ onEnd: () => this.celebrate() });
  }

  celebrate() {
    this.card.replaceChildren(el('span', 'big', '🎉'), el('b', '', 'You made a movie!'),
      button('▶️', 'Again', () => this.app.player.start({ onEnd: () => {} }), { id: 'again' }),
      button('✅', 'OK', () => this.end(), { id: 'guide-ok' }));
    this.card.hidden = false;
  }

  end() {
    const app = this.app;
    this.step = -1;
    clearInterval(this.timer);
    this.card.hidden = true;
    this.hand.hidden = true;
    try { speechSynthesis.cancel(); } catch { /* no voice */ }
    silence();
    closeSheet();
    app.player.onEnd = null; // do not bring the card back
    app.player.stop();
    if (!this.before) return;
    const had = this.before.actors.length || this.before.frames.length || this.before.draft.pieces.length;
    app.store.paused = false;
    if (had) { // their own movie comes back
      app.store.doc = this.before;
      app.modes.animate.thumbs.clear();
      toast('Your movie is back! 🎬');
    }
    this.before = null;
    app.store.past = [];
    app.store.future = [];
    app.store.last = JSON.stringify(app.store.doc);
    put('doc', app.store.last);
    app.sel = null;
    app.refresh();
  }
}
