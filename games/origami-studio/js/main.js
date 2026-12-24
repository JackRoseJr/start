// Boot, tabs, actors on stage, autosave, and the main loop.
import * as THREE from 'three';
import { Engine } from './engine.js';
import { Library, buildCreation, setFold, lowestY, poseParts } from './models.js';
import { World, worldFrom } from './world.js';
import { materials, shapesGeometry, wobble } from './paper.js';
import { Store, openDb, get, put, emptyDoc, clone } from './state.js';
import { $, button, row, toast, closeSheet, sheet } from './ui.js';
import { audio, silence, resumeSound } from './audio.js';
import { Make } from './make.js';
import { SetMode } from './set.js';
import { Animate, Player } from './animate.js';
import { Share } from './share.js';
import { Tutorial } from './tutorial.js';
import { Labels } from './text.js';
import { Mover } from './move.js';
import { DEMO_COUNT, demoInfo, buildDemo } from './demos.js';
import { Menus, endSplash } from './menus.js';
import { Flat } from './flat/studio.js';
import { setupChrome } from './chrome.js';
import { storyInfo, demoName, STORY_COUNT } from './flat/demos.js';
import { prefs, loadPrefs, onPrefs, setPref } from './prefs.js';
import { sound } from './audio.js';

const app = {
  actors: new Map(), box: [], myMaps: [], maps: [], sel: null, listeners: [],
  get doc() { return this.store.doc; },
  emit(name) { for (const f of this.listeners) f(name); },
};
window.studio = app; // handy for testing

window.addEventListener('error', () => toast('Oops! Try that again.'));
window.addEventListener('unhandledrejection', () => toast('Oops! Try that again.'));

app.defaultPose = () => ({ p: [0, 0, 0], r: [0, 0, 0], s: 1, parts: {}, fold: 1 });

app.makeActor = (def) => {
  const obj = buildCreation(app.library, def);
  const lift = -lowestY(obj);
  const box = new THREE.Box3().setFromObject(obj);
  return { obj, lift, height: box.isEmpty() ? 1.5 : box.max.y - box.min.y, key: JSON.stringify(def) };
};

app.applyPose = (rec, pose) => {
  const { obj, lift } = rec;
  obj.visible = !pose.hide;
  const [x, up, z] = pose.p;
  obj.position.set(x, app.world.height(x, z) + up + lift * pose.s, z);
  obj.rotation.set(...pose.r);
  obj.scale.setScalar(pose.s);
  setFold(obj, pose.fold ?? 1);
  poseParts(obj, pose);
  rec.say = pose.hide ? null : pose.say || null;
};

// Make the stage match the document.
app.syncActors = () => {
  const seen = new Set();
  for (const a of app.doc.actors) {
    seen.add(a.id);
    let rec = app.actors.get(a.id);
    if (!rec || rec.key !== JSON.stringify(a.def)) {
      if (rec) app.stage.remove(rec.obj);
      rec = app.makeActor(a.def);
      rec.obj.userData.actor = a.id;
      app.stage.add(rec.obj);
      app.actors.set(a.id, rec);
    }
    app.applyPose(rec, a.pose);
  }
  for (const [id, rec] of app.actors) {
    if (!seen.has(id)) { app.stage.remove(rec.obj); app.actors.delete(id); }
  }
  if (!seen.has(app.sel)) app.sel = null;
};

app.freeSpot = () => {
  for (const x of [0, -1.8, 1.8, -3.4, 3.4]) {
    for (const z of [0, -2, 1.8]) {
      if (!app.doc.actors.some((a) => Math.hypot(a.pose.p[0] - x, a.pose.p[2] - z) < 1.3)) return [x, 0, z];
    }
  }
  return [Math.random() * 6 - 3, 0, Math.random() * 4 - 2];
};

app.addActor = (def) => {
  const actor = { id: app.store.id(), def: clone(def), pose: app.defaultPose() };
  actor.pose.p = app.freeSpot();
  app.doc.actors.push(actor);
  app.sel = actor.id;
  app.syncActors();
  app.commit();
  app.emit('added');
  return actor;
};

app.commit = () => app.store.commit();

app.ensureAssets = async (doc) => {
  const defs = [...doc.actors.map((a) => a.def), doc.draft, ...app.box.map((b) => b.def)];
  for (const def of defs) {
    for (const p of def.pieces) {
      if (p.kind !== 'file' || app.library.templates.has(p.ref)) continue;
      const buf = await get('asset:' + p.ref);
      if (buf) await app.library.addFile(p.ref, buf).catch(() => {});
    }
  }
};

app.refresh = async () => {
  await app.world.loadTerrain(app.doc.world.map);
  await app.ensureAssets(app.doc);
  app.world.apply(app.doc.world);
  app.syncActors();
  if (app.mode === app.modes.make) app.world.workshop();
  else app.world.attach();
  app.mode.refresh();
  updateHistory();
};

app.setMode = (name) => {
  const next = app.modes[name];
  if (app.player.playing) app.player.stop();
  closeSheet();
  if (app.mode === next) return next.refresh();
  if (app.mode) app.mode.exit?.();
  if (app.mode && app.mode !== app.modes.make) app.movieCam = app.engine.getCam();
  app.mode = next;
  document.body.dataset.mode = name;
  for (const b of $('#tabs').children) b.classList.toggle('on', b.dataset.id === 'tab-' + name);
  row('#tray', []);
  $('#strip').hidden = name !== 'animate';
  $('#panel').hidden = name !== 'share';
  app.ghosts.visible = false;
  app.ring.visible = false;
  app.partBox.visible = false;
  app.engine.handler = next;
  if (name === 'make') {
    app.world.workshop();
    app.stage.visible = false;
  } else {
    app.world.attach();
    app.stage.visible = true;
    app.engine.setCam(app.movieCam);
  }
  next.enter();
  app.emit('mode:' + name);
};

function updateHistory() {
  $('#undo').disabled = !app.store.past.length;
  $('#redo').disabled = !app.store.future.length;
}

function history(dir) {
  if (app.exporting) return;
  if (app.player.playing) app.player.stop();
  if (app.store[dir]()) app.refresh();
}

// ---------- demo movies ----------
const watched = new Set();

async function openDemo(n) {
  closeSheet();
  resumeSound();
  const old = app.doc;
  if (old.demo === undefined && (old.actors.length || old.frames.length || old.draft.pieces.length)) await put('mine', JSON.stringify(old));
  const doc = buildDemo(app, n);
  doc.draft = old.draft;
  doc.next = old.next;
  await swapMovie(doc);
  watched.add(n);
  put('watched', [...watched]);
  playOnce(n);
}

// A demo plays through once, then asks what to do next.
function playOnce(n) {
  app.player.start({ loop: false, onEnd: (finished) => { if (finished) demoEnded(n); } });
}

function demoEnded(n) {
  app.menus.endCard({
    title: demoInfo(n).title,
    again: () => openDemo(n),
    next: () => openDemo((n + 1) % DEMO_COUNT),
    pick: () => app.demos(),
    keep: () => {},
    opening: '3d:' + n,
    home: () => app.menus.start(),
  });
}

// ---------- the demo that plays when the app opens ----------
app.openingName = () => {
  const v = prefs.opening;
  if (!v) return 'Start page';
  if (v === 'random') return 'A surprise demo';
  const [where, key] = v.split(':');
  return where === '3d' ? demoInfo(Number(key)).title + ' (3D)' : demoName(key) + ' (2D)';
};

app.pickOpening = (back) => {
  const set = (v) => () => { closeSheet(); setPref('opening', v); back(); };
  const card = (icon, word, v, id) => button(icon, word, set(v), { id, cls: 'demo', on: (prefs.opening || null) === v });
  sheet('Play at start', [
    { items: [card('🏠', 'No demo', null, 'open-none'), card('🎲', 'Surprise me', 'random', 'open-random')] },
    { title: '3D movies', items: Array.from({ length: DEMO_COUNT }, (_, n) => card(demoInfo(n).icon, demoInfo(n).title, '3d:' + n, 'open-3d-' + n)) },
    { title: '2D stories', items: Array.from({ length: STORY_COUNT }, (_, n) => card(storyInfo(n).icon, storyInfo(n).title, '2d:story-' + n, 'open-2d-' + n)) },
  ], { search: true });
};

async function playOpening() {
  let v = prefs.opening;
  if (v === 'random') v = Math.random() < 0.5 ? '3d:' + Math.floor(Math.random() * DEMO_COUNT) : '2d:story-' + Math.floor(Math.random() * STORY_COUNT);
  const [where, key] = (v || '').split(':');
  if (where === '3d') await app.playDemo(Number(key));
  else if (where === '2d' && key) await app.flat.playDemo(key);
  else return false;
  return true;
}

// "Play demo": the one asked for, or a surprise.
app.playDemo = (n) => {
  if (app.tutorial.running) app.tutorial.end();
  app.flat.hide();
  app.player.stop();
  return openDemo(n === undefined ? Math.floor(Math.random() * DEMO_COUNT) : n % DEMO_COUNT);
};

async function swapMovie(doc) {
  app.player.stop();
  app.store.doc = doc; // Undo goes back
  app.commit();
  app.modes.animate.thumbs.clear();
  app.sel = null;
  app.movieCam = doc.cam || app.movieCam;
  await app.refresh();
  app.setMode('animate');
  app.engine.setCam(app.movieCam);
}

app.openSaved = (json) => swapMovie(JSON.parse(json));

app.newMovie = async () => {
  const old = app.doc;
  if (old.demo !== undefined) {
    // starting over from a demo: put the child's own movie underneath, so Undo finds it
    const mine = await get('mine');
    if (mine) { app.store.doc = JSON.parse(mine); app.commit(); await put('mine', ''); }
  }
  const doc = emptyDoc(worldFrom(app.maps.find((m) => m.id === 'meadow')));
  doc.draft = old.draft;
  doc.next = old.next;
  app.movieCam = { t: [0, 1.1, 0], theta: 0, phi: 1.28, dist: 9.5 };
  await swapMovie(doc);
};

app.markSeen = () => put('seen', true);

app.demos = async () => {
  if (app.tutorial.running) app.tutorial.end();
  app.flat.hide();
  app.player.stop();
  const mine = await get('mine');
  const current = app.doc.demo;
  const items = Array.from({ length: DEMO_COUNT }, (_, n) => {
    const { icon, title } = demoInfo(n);
    return button(icon, title, () => openDemo(n), { id: 'demo-' + n, cls: 'demo' + (watched.has(n) ? ' seen' : ''), on: current === n });
  });
  const top = [button('🎲', 'Surprise me', () => app.playDemo(), { id: 'demo-random', cls: 'demo' })];
  if (mine && current !== undefined) {
    top.unshift(button('🎬', 'My movie', async () => { closeSheet(); await swapMovie(JSON.parse(mine)); }, { id: 'my-movie', cls: 'demo' }));
  }
  const stories = Array.from({ length: DEMO_COUNT / 5 }, (_, k) => ({
    title: demoInfo(k).title.replace(/ \d+$/, ''), items: [0, 1, 2, 3, 4].map((set) => items[set * 20 + k]),
  }));
  sheet(`${DEMO_COUNT} Movies`, [{ items: top }, ...stories], { search: true });
};

// ---------- view ----------
app.zoom = (k) => {
  const e = app.engine, cam = e.getCam();
  e.setCam({ ...cam, dist: Math.max(2.5, Math.min(30, cam.dist * k)) });
};
app.resetView = () => {
  app.engine.setCam(app.mode === app.modes.make ? { t: [0, 1.1, 0], theta: 0, phi: 1.25, dist: 7 } : { t: [0, 1.1, 0], theta: 0, phi: 1.28, dist: 9.5 });
};
app.removePicked = () => {
  if (app.mode === app.modes.animate) app.modes.animate.remove();
  else if (app.mode === app.modes.make) app.modes.make.trash();
  else if (app.mode === app.modes.set && app.modes.set.prop) document.querySelector('[data-id="set-trash"]')?.click();
};
app.history = (dir) => history(dir);

// Say what happened and offer to take it back.
app.undoable = (message) => toast(message, ['Undo', () => history('undo')]);

function buildViewBar() {
  const bar = $('#viewbar');
  const toggle = $('#viewbtn');
  toggle.addEventListener('click', () => {
    bar.hidden = !bar.hidden;
    toggle.setAttribute('aria-expanded', String(!bar.hidden));
  });
  bar.append(
    button('➕', 'Closer', () => app.zoom(0.8), { id: 'view-in' }),
    button('➖', 'Farther', () => app.zoom(1.25), { id: 'view-out' }),
    button('🎯', 'Front', () => app.resetView(), { id: 'view-reset' }),
    button('🙈', 'Hide', () => { bar.hidden = true; app.toggleClean(); }, { id: 'view-clean' }));
}

// Toolbars: mouse wheel scrolls them, and arrows show there is more.
function watchRows() {
  for (const r of [$('#tools'), $('#tray'), $('#strip')]) {
    const mark = () => {
      r.classList.toggle('more-left', r.scrollLeft > 4);
      r.classList.toggle('more-right', r.scrollLeft + r.clientWidth < r.scrollWidth - 4);
    };
    r.addEventListener('scroll', mark, { passive: true });
    r.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { r.scrollLeft += e.deltaY; e.preventDefault(); }
    }, { passive: false });
    new MutationObserver(() => requestAnimationFrame(() => {
      r.querySelector(':scope > .btn.on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      mark();
    })).observe(r, { childList: true });
    new ResizeObserver(mark).observe(r);
  }
}

// Small facts shown around the screen.
let facts = '';
function tickChrome() {
  const d = app.doc;
  const hint = app.mode === app.modes.animate && !d.actors.length ? 'Tap ➕ Add to bring a friend' : app.mode === app.modes.set && !app.modes.set.prop ? 'Tap a thing to pick it' : '';
  const next = [app.mode && document.body.dataset.mode, d.frames.length, app.store.past.length, hint, app.player.playing].join('|');
  if (next === facts) return;
  facts = next;
  $('#title').textContent = { make: 'Make', set: 'Set', animate: 'Animate', share: 'Share' }[document.body.dataset.mode] || '';
  $('#hint').textContent = hint;
  $('#hint').hidden = !hint || app.player.playing || app.tutorial.running;
  $('#tabs [data-id="tab-animate"]').dataset.badge = d.frames.length || '';
  $('#undo').dataset.badge = app.store.past.length || '';
}

function buildChrome() {
  $('#top').prepend(
    button('↩️', 'Undo', () => history('undo'), { id: 'undo' }),
    button('↪️', 'Redo', () => history('redo'), { id: 'redo' }));
  $('#top').append(
    button('🍿', 'Demos', () => app.demos(), { id: 'demos' }),
    button('❓', 'Help', () => app.tutorial.start(), { id: 'help' }),
    button('☰', 'Menu', () => app.menus.pause(), { id: 'menu-open' }));
  for (const b of $('#top').querySelectorAll('button')) b.id = b.dataset.id;
  $('#undo').title = 'Undo (Z)';
  $('#redo').title = 'Redo (Y)';
  $('#tabs').append(...[['make', '✂️', 'Make'], ['set', '🗺️', 'Set'], ['animate', '🎬', 'Animate'], ['share', '🎁', 'Share']]
    .map(([id, icon, word], i) => {
      const b = button(icon, word, () => app.setMode(id), { id: 'tab-' + id });
      b.title = `${word} (${i + 1})`;
      return b;
    }));
  buildViewBar();
  watchRows();
}

function tickRing() {
  const rec = app.sel && app.actors.get(app.sel);
  app.ring.visible = !!rec && rec.obj.visible && app.mode === app.modes.animate && !app.player.playing;
  if (app.ring.visible) {
    const p = rec.obj.position;
    app.ring.position.set(p.x, app.world.height(p.x, p.z) + 0.06, p.z);
  }
}

async function boot() {
  await openDb();
  await loadPrefs();
  const engine = new Engine($('#view'));
  const library = new Library();
  await library.load();
  const ids = await fetch('maps/index.json').then((r) => r.json());
  const maps = await Promise.all(ids.map((id) => fetch(`maps/${id}.json`).then((r) => r.json())));
  const world = new World(engine.scene, library);
  Object.assign(app, { engine, library, world, maps });

  app.stage = new THREE.Group();
  app.ghosts = new THREE.Group();
  const ringShape = [];
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2;
    ringShape.push(['box', '#ffd23c', [Math.sin(a) * 0.85, 0, Math.cos(a) * 0.85], [0.24, 0.05, 0.09], [0, a * 180 / Math.PI, 0]]);
  }
  app.ring = new THREE.Mesh(shapesGeometry(ringShape), materials().paper);
  app.ring.visible = false;
  app.partBox = new THREE.BoxHelper(app.ring, 0x007aff);
  app.partBox.visible = false;
  app.partBox.raycast = () => {};
  engine.scene.add(app.stage, app.ghosts, app.ring, app.partBox);

  app.box = (await get('box')) || [];
  app.myMaps = (await get('mymaps')) || [];
  let doc = null;
  try { const saved = await get('doc'); if (saved) doc = JSON.parse(saved); } catch { doc = null; }
  const fresh = !doc || doc.v !== 1;
  if (fresh) doc = emptyDoc(worldFrom(maps.find((m) => m.id === 'meadow')));
  app.store = new Store(doc);
  app.store.onChange = updateHistory;
  app.movieCam = doc.cam || { t: [0, 1.1, 0], theta: 0, phi: 1.28, dist: 9.5 };

  app.player = new Player(app);
  app.modes = { make: new Make(app), set: new SetMode(app), animate: new Animate(app), share: new Share(app) };
  app.tutorial = new Tutorial(app);
  app.menus = new Menus(app);
  app.flat = new Flat(app);
  setupChrome(app);
  app.mover = new Mover(app);
  app.labels = new Labels(app);
  engine.before = () => app.labels.update();
  buildChrome();

  await world.loadTerrain(doc.world.map);
  await app.ensureAssets(doc);
  world.apply(doc.world);
  app.syncActors();
  app.setMode('animate');
  updateHistory();

  document.addEventListener('pointerdown', () => audio(), { once: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { app.store.flush(); silence(); }
  });
  window.addEventListener('pagehide', () => app.store.flush());

  let last = performance.now(), acc = 0, tick = 0;
  const loop = (now) => {
    const dt = (now - last) / 1000;
    last = now;
    if (app.exporting || app.flat.open) { requestAnimationFrame(loop); return; } // the exporter or the 2D studio is drawing
    engine.watch(dt);
    acc += Math.min(0.25, dt);
    while (acc >= 1 / 12) {
      acc -= 1 / 12;
      tick++;
      if (app.player.playing) {
        app.player.tick();
        wobble.value = 1 + (tick % 29);
        world.step(app.player.t);
      } else {
        wobble.value = 0;
        if (app.mode !== app.modes.make) world.step(tick);
      }
    }
    tickRing();
    app.mover.show();
    tickChrome();
    if (app.mode !== app.modes.animate || app.player.playing) app.partBox.visible = false;
    app.mode.update?.(now);
    engine.render();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  for (const n of (await get('watched')) || []) watched.add(n);
  onPrefs(() => { if (app.mode === app.modes.animate) app.modes.animate.onion(); });
  $('#loading').remove();
  app.ready = true;
  await endSplash();
  if (await playOpening()) { /* a demo is on; its end card leads onward */ }
  else if (prefs.startpage) await app.menus.start();
  else if (fresh && !(await get('seen'))) {
    app.markSeen();
    app.tutorial.start();
  }

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  navigator.storage?.persist?.().catch(() => {});
}

boot().catch((e) => {
  console.error(e);
  const l = $('#loading');
  if (!l) return;
  l.replaceChildren(button('🔄', 'Try again', () => location.reload()));
});
