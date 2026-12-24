// SET: pick one of 50 worlds and change anything in it.
import * as THREE from 'three';
import { PALETTE } from './paper.js';
import { World, worldFrom, TIMES, WEATHER, BACKDROPS } from './world.js';
import { stockCreation } from './models.js';
import { button, row, slider, sheet, closeSheet, toast, creationThumb, brickButton, el } from './ui.js';
import { get, put, clone } from './state.js';
import { sound } from './audio.js';

const SKIES = [['#6fb7ea', '#e8f4fb'], ['#a9cdee', '#ffe9ef'], ['#f09a62', '#fbdca4'], ['#7a4f9e', '#ffb26b'], ['#141f4a', '#5d6aa0'], ['#05061a', '#242a52'], ['#5d6b80', '#a9b4c2'], ['#0b4f8a', '#4fb6d1'], ['#c7a8f0', '#ffe4f1'], ['#8fd1b0', '#eefbe8']];
const LIGHTS = ['#ffffff', '#ffe3b0', '#ffb3a0', '#ffc4ec', '#c9b8ff', '#aeccff', '#b8ffd8', '#fff59a'];
const ICONS = {
  morning: '🌅', noon: '☀️', evening: '🌇', night: '🌙',
  none: '🚫', snow: '❄️', rain: '🌧️', leaves: '🍂', confetti: '🎊', bubbles: '🫧', stars: '✨',
  hills: '⛰️', mountains: '🏔️', city: '🏙️', waves: '🌊',
};
const BACK_COLORS = { hills: '#7fb356', mountains: '#8a9cc0', city: '#5d6b94', waves: '#2f86c4', stars: '#fff3b0', none: '#a9adb5' };
const cap = (s) => s[0].toUpperCase() + s.slice(1);

export class SetMode {
  constructor(app) {
    this.app = app;
    this.tool = 'move';
    this.sel = null;
    this.color = PALETTE[4];
    this.dig = 'up';
    this.radius = 3;
        this.outline = new THREE.BoxHelper(app.world.group, 0xff8a00);
    this.outline.visible = false;
    app.engine.scene.add(this.outline);
  }

  get data() { return this.app.doc.world; }
  get prop() { return this.data.props.find((p) => p.id === this.sel); }

  enter() { this.refresh(); }
  exit() { this.outline.visible = false; }

  refresh() {
    this.tools();
    this.tray();
    this.mark();
  }

  mark() {
    const m = this.app.world.propMeshes.find((x) => x.userData.prop === this.sel);
    this.outline.visible = !!m;
    if (m) this.outline.setFromObject(m);
  }

  // Redraw the world after a change, and remember it.
  changed() {
    this.app.world.apply(this.data);
    this.app.syncActors();
    // the child may have switched tabs while a world was still loading
    if (this.app.mode === this) { this.app.world.attach(); this.refresh(); }
    else if (this.app.mode === this.app.modes.make) this.app.world.workshop();
    else this.app.world.attach();
    this.app.commit();
  }

  tools() {
    const t = (id, icon, word, fn) => button(icon, word, fn || (() => { this.tool = id; this.refresh(); }), { id: 'set-' + id, on: this.tool === id });
    row('#tools', [
      t('maps', '🗺️', 'Worlds', () => this.maps()),
      t('move', '✋', 'Move'),
      t('add', '➕', 'Add', () => this.addProp()),
      t('big', '⬆️', 'Bigger', () => this.edit((p) => { p.s = Math.min(6, p.s * 1.25); })),
      t('small', '⬇️', 'Smaller', () => this.edit((p) => { p.s = Math.max(0.2, p.s * 0.8); })),
      t('turn', '🔄', 'Turn', () => this.edit((p) => { p.ry += Math.PI / 6; })),
      t('trash', '🗑️', 'Trash', () => { const had = this.prop; this.edit((p) => { this.data.props = this.data.props.filter((q) => q !== p); this.sel = null; }); if (had) this.app.undoable('Thing thrown away'); }),
      t('paint', '🎨', 'Paint'),
      t('ground', '⛏️', 'Ground'),
      t('sky', '🌤️', 'Sky'),
      t('back', '🏔️', 'Behind'),
      t('time', '🕒', 'Time'),
      t('light', '💡', 'Light'),
      t('weather', '❄️', 'Weather'),
      t('save', '💾', 'Keep', () => this.save()),
    ]);
  }

  tray() {
    const d = this.data;
    let items = [];
    const set = (fn) => () => { fn(); this.changed(); };
    if (this.tool === 'paint') {
      items = PALETTE.map((c, i) => button('', '', () => { this.color = c; if (this.prop) { this.prop.color = c; this.changed(); } else this.tray(); }, { color: c, label: 'color ' + (i + 1), cls: 'chip', on: c === this.color, id: 'color-' + i }));
    } else if (this.tool === 'ground') {
      items = [['up', '⛰️', 'Up'], ['down', '🕳️', 'Down'], ['smooth', '🫳', 'Smooth']].map(([k, i, w]) => button(i, w, () => { this.dig = k; this.tray(); }, { on: this.dig === k, id: 'dig-' + k }));
      items.push(slider('🔘', this.radius, 1.2, 7, (v) => { this.radius = v; }));
    } else if (this.tool === 'sky') {
      items = SKIES.map((s, i) => {
        const b = button('', '', set(() => { d.sky = [...s]; }), { color: `linear-gradient(${s[0]},${s[1]})`, label: 'sky ' + (i + 1), cls: 'chip', id: 'sky-' + i });
        return b;
      });
    } else if (this.tool === 'back') {
      items = BACKDROPS.map((k) => button(ICONS[k], k === 'none' ? 'None' : cap(k), set(() => { d.backdrop = { kind: k, color: BACK_COLORS[k] }; }), { on: d.backdrop.kind === k, id: 'back-' + k }));
      items.push(...PALETTE.map((c, i) => button('', '', set(() => { d.backdrop.color = c; }), { color: c, label: 'color ' + (i + 1), cls: 'chip', id: 'backcolor-' + i })));
    } else if (this.tool === 'time') {
      items = Object.keys(TIMES).map((k) => button(ICONS[k], cap(k), set(() => { d.time = k; }), { on: d.time === k, id: 'time-' + k }));
    } else if (this.tool === 'light') {
      items = LIGHTS.map((c, i) => button('', '', set(() => { d.light = c; }), { color: c, label: 'light ' + (i + 1), cls: 'chip', on: d.light === c, id: 'light-' + i }));
    } else if (this.tool === 'weather') {
      items = WEATHER.map((k) => button(ICONS[k], k === 'none' ? 'Clear' : cap(k), set(() => { d.weather = k; }), { on: d.weather === k, id: 'weather-' + k }));
    } else if (this.tool === 'move') {
      items = [el('div', 'hint', '👆 Drag a thing')];
    }
    row('#tray', items);
  }

  edit(fn) {
    const p = this.prop;
    if (!p) return toast('Tap a thing first! 👆');
    fn(p);
    sound('pop');
    this.changed();
  }

  placeNew(kind) {
    const t = this.app.engine.cam.t;
    const id = this.data.props.reduce((m, p) => Math.max(m, p.id), 0) + 1;
    const side = (id % 5 - 2) * 1.3;
    this.data.props.push({ id, k: kind, p: [Math.round((t[0] + side) * 100) / 100, 0, Math.round((t[2] - 2.5) * 100) / 100], ry: 0, s: 1 });
    this.sel = id;
    this.tool = 'move';
    sound('pop');
    this.changed();
  }

  addProp() {
    const app = this.app;
    const items = app.library.list().map((r) => button('', r.name, () => {
      closeSheet();
      this.placeNew(r.id);
    }, { img: creationThumb(app, stockCreation(r)), id: 'prop-' + r.id }));
    sheet('Add', [{ items: [brickButton(app, (def) => this.placeNew(def.pieces[0].ref))] }, { items }], { search: true });
  }

  // ---------- worlds ----------
  async maps() {
    const app = this.app;
    const cache = (await get('mapthumbs')) || {};
    const pending = [];
    const card = (recipe, mine) => {
      const key = mine ? recipe.saved : recipe.id;
      // ready-made 3D pictures ship in thumbs/maps; your own worlds are drawn on the phone
      const b = button('', recipe.name, () => this.choose(recipe), { img: cache[key] || (mine ? BLANK : `thumbs/maps/${key}.jpg`), id: 'map-' + key });
      if (!cache[key] && mine) pending.push([key, recipe, b.querySelector('img')]);
      return b;
    };
    sheet('Worlds', [
      { title: app.myMaps.length ? 'My Worlds' : '', wide: true, items: app.myMaps.map((m) => card(m, true)) },
      { title: app.myMaps.length ? 'All Worlds' : '', wide: true, items: app.maps.map((m) => card(m, false)) },
    ]);
    const turn = (this.painting = (this.painting || 0) + 1);
    if (!pending.length) return;
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 4 / 3, 0.1, 120);
    camera.position.set(0, 6.5, 15);
    camera.lookAt(0, 1.2, -3);
    const world = new World(scene, app.library);
    world.terrain = app.world.terrain;
    world.propCache = app.world.propCache;
    for (const [key, recipe, img] of pending) {
      if (!img.isConnected || turn !== this.painting) break; // the list closed or reopened
      await world.loadTerrain(recipe.map || recipe.id);
      world.apply(recipe.map ? clone(recipe) : worldFrom(recipe));
      world.attach();
      img.src = cache[key] = app.engine.snapshot(scene, camera, 160, 120);
      await new Promise((ok) => setTimeout(ok, 15));
    }
    world.sun.shadow.map?.dispose();
    put('mapthumbs', cache);
  }

  async choose(recipe) {
    closeSheet();
    this.app.doc.world = recipe.map ? clone(recipe) : worldFrom(recipe);
    delete this.app.doc.world.saved;
    this.sel = null;
    await this.app.world.loadTerrain(this.app.doc.world.map);
    sound('whoosh');
    this.changed();
  }

  save() {
    const copy = clone(this.data);
    copy.saved = 'my' + Date.now();
    copy.name = `My World ${this.app.myMaps.length + 1}`;
    this.app.myMaps.push(copy);
    put('mymaps', this.app.myMaps);
    sound('tada');
    toast('World saved! 🗺️');
  }

  // ---------- touch ----------
  down(p) {
    const engine = this.app.engine, world = this.app.world;
    if (this.tool === 'ground') {
      const first = engine.hit(p, [world.ground]);
      if (!first) return null;
      let lastAt = 0;
      const dig = (q) => {
        const h = engine.hit(q, [world.ground]);
        if (h) world.sculpt(h.point.x, h.point.z, this.dig === 'down' ? -0.18 : 0.18, this.radius, this.dig === 'smooth');
      };
      dig(p);
      return {
        move: (q) => { const now = performance.now(); if (now - lastAt > 50) { lastAt = now; dig(q); } },
        up: () => { this.app.syncActors(); this.app.commit(); },
        cancel: () => { this.app.syncActors(); this.app.commit(); },
      };
    }
    const hit = engine.hit(p, world.propMeshes);
    const groundHit = engine.hit(p, [world.ground]);
    if (this.tool === 'paint') {
      return {
        up: (q, moved) => {
          if (moved) return;
          if (hit && (!groundHit || hit.distance <= groundHit.distance)) { this.sel = hit.object.userData.prop; this.prop.color = this.color; }
          else if (groundHit) this.data.ground.paint = this.color;
          else return;
          this.app.world.groundKey = null;
          this.changed();
        },
        move: (q, dx) => { engine.cam.theta -= dx * 0.008; },
      };
    }
    if (!hit) { this.sel = null; this.mark(); return null; }
    this.sel = hit.object.userData.prop;
    this.mark();
    const prop = this.prop, mesh = hit.object;
    const start = [...prop.p];
    const plane = new THREE.Vector3(0, 1, 0);
    const level = new THREE.Vector3(0, hit.point.y, 0);
    const grab = engine.onPlane(p, plane, level);
    let changed = false;
    return {
      move: (q) => {
        const now = engine.onPlane(q, plane, level);
        if (!grab || !now) return;
        changed = true;
        const c = (v) => Math.round(Math.max(-19, Math.min(19, v)) * 100) / 100;
        prop.p = [c(start[0] + now.x - grab.x), start[1], c(start[2] + now.z - grab.z)];
        world.placeProp(mesh, prop);
        this.outline.setFromObject(mesh);
      },
      up: () => { if (changed) this.app.commit(); },
      cancel: () => { prop.p = start; world.placeProp(mesh, prop); },
    };
  }
}

const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAOnczwAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==';
