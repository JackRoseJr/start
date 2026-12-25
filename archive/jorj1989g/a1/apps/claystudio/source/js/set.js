// SET: pick one of 50 maps and change anything: ground, colours, props, sky, time, light, weather.
import { THREE } from './three-loader.js';
import { btn, setTools, setOptions, radio, swatches, slider, tile, grid, label, openSheet, closeSheet, toast, rowOf, optLabel } from './ui.js';
import { loadMap, WEATHERS } from './world.js';
import { stockGrid } from './make.js';
import { ensureStock, partsOf, uid } from './models.js';
import { clayMaterial, TIMES } from './clay.js';
import { setGlow } from './stage.js';
import { dab, finishStroke, refreshNormals } from './sculpt.js';
import * as store from './store.js';

const GROUND_BRUSHES = [{ id: 'pull', icon: '⛰️', word: 'Up' }, { id: 'push', icon: '🕳️', word: 'Down' }, { id: 'smooth', icon: '🧽', word: 'Smooth' }, { id: 'flatten', icon: '🫓', word: 'Flat' }];
const SKIES = [['#6fb8ff', '#d8f0ff'], ['#ffc79a', '#fff0dc'], ['#ff7a59', '#ffd29a'], ['#05061a', '#1c1f45'], ['#ffd1f0', '#fff0fa'],
  ['#8fd49a', '#e8fff0'], ['#1c6fb0', '#3fb3d8'], ['#e8a070', '#f8d8b8'], ['#b48ef0', '#f0e6ff'], ['#f6f1e8', '#fffdf8']];
const LIGHTS = [['#ffffff', 'White'], ['#fff1c2', 'Sunny'], ['#ffc08a', 'Warm'], ['#bcd6ff', 'Cool'], ['#ffb3e1', 'Pink'], ['#b8ffb8', 'Green']];
const TIME_ICONS = { morning: ['🌄', 'Morning'], day: ['☀️', 'Day'], sunset: ['🌅', 'Sunset'], night: ['🌙', 'Night'] };
const WEATHER_WORDS = { none: 'None', rain: 'Rain', snow: 'Snow', leaves: 'Leaves', bubbles: 'Bubbles', stars: 'Stars', sparkles: 'Sparkle' };

const st = { tool: 'move', sel: null, brush: 'pull', size: 0.4, color: '#5bb04a' };
let app;

function propOf(o) { while (o && !o.userData.prop) o = o.parent; return o; }
function pickProp(info) { const h = app.stage.pick(info.x, info.y, [app.world.props]); return h ? { hit: h, prop: propOf(h.object) } : null; }
function pickGround(info) { app.stage.setRay(info.x, info.y); return app.stage.ray.intersectObject(app.world.ground, false)[0] || null; }
function select(p) { if (st.sel) setGlow(st.sel, false); st.sel = p; if (p) setGlow(p, true); app.stage.dirty = true; app.showPad(!!p); }
function nudge(a, dx, dz, dy, turn) {
  const m = st.sel; if (!m) { toast('👆 Tap something first'); return; }
  const { f, r } = a.camDirs(), step = 0.15, p = m.userData.prop;
  m.position.addScaledVector(r, dx * step).addScaledVector(f, dz * step);
  m.position.x = THREE.MathUtils.clamp(m.position.x, -11.5, 11.5); m.position.z = THREE.MathUtils.clamp(m.position.z, -11.5, 11.5);
  p.y = Math.max(0, (p.y || 0) + dy * step);
  m.position.y = a.world.heightAt(m.position.x, m.position.z) + p.y;
  if (turn) m.rotation.y += turn * 0.2;
  a.world.syncProp(m); a.stage.dirty = true; a.commitSoon();
}

async function useMap(recipe) {
  closeSheet(); select(null);
  app.project.map = JSON.parse(JSON.stringify(recipe));
  await app.sync();
  for (const g of app.actors.values()) g.position.y = app.world.heightAt(g.position.x, g.position.z);
  app.commit();
  toast((recipe.emoji || '🗺️') + ' ' + recipe.name);
}

async function mapsSheet() {
  const mine = await store.all('maps');
  const nodes = [];
  if (mine.length) {
    nodes.push(label('⭐ My maps'), grid(mine.map((m) => tile(m.value.emoji || '🗺️', m.value.name, () => useMap(m.value),
      { cls: 'map', bg: `linear-gradient(${m.value.sky.top}, ${m.value.sky.bottom} 55%, ${m.value.ground.color} 56%)` }))));
  }
  const TB = { morning: '🌄', day: '☀️', sunset: '🌅', night: '🌙' };
  nodes.push(label('🗺️ Pick a world'), grid(app.mapIndex.map((m) => tile(m.emoji, m.name, async () => useMap(await loadMap(m.id)),
    { cls: 'map shot' + (app.project.map.id === m.id ? ' on' : ''), bg: `url(thumbs/maps/${m.id}.jpg) center/cover no-repeat, linear-gradient(${m.sky}, ${m.sky} 50%, ${m.ground} 56%)`, badge: TB[m.time] || '' }))));
  openSheet('Worlds', nodes, null, { search: true });
}

async function addProp(m) {
  closeSheet();
  await ensureStock(m.id);
  const r = app.stage.canvas.getBoundingClientRect();
  const h = pickGround({ x: r.left + r.width / 2, y: r.top + r.height * 0.5 });
  const x = h ? h.point.x : 0, z = h ? h.point.z : 0;
  const p = { m: m.id, x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100, s: 1, ry: 0 };
  app.world.recipe.props.push(p);
  const model = app.world.makeProp(p);
  app.world.props.add(model);
  select(model); setTool('move');
  app.commit();
  toast(m.emoji + ' Drag it!');
}

function skySheet() {
  const w = app.world, r = w.recipe;
  const apply = (msg) => { app.commit(); toast(msg); };
  openSheet('Sky and weather', [
    label('🕒 Time of day'),
    grid(Object.keys(TIMES).map((t) => tile(TIME_ICONS[t][0], TIME_ICONS[t][1], () => { w.setTime(t); apply(TIME_ICONS[t][0]); }))),
    label('🌈 Sky color'),
    rowOf(SKIES.map(([a, b]) => { const s = document.createElement('button'); s.className = 'swatch'; s.style.background = `linear-gradient(${a}, ${b})`;
      s.onclick = () => { r.sky = { top: a, bottom: b }; w.applyLook(); apply('🌈'); }; return s; })),
    label('💡 Light color'),
    grid(LIGHTS.map(([c, word]) => tile('💡', word, () => { r.light = c; w.applyLook(); apply('💡 ' + word); }, { bg: c }))),
    label('🌦️ Weather'),
    grid(Object.entries(WEATHERS).map(([k, icon]) => tile(icon, WEATHER_WORDS[k], () => { w.setWeather(k); apply(icon); }))),
  ]);
}

async function saveMap() {
  const n = (await store.all('maps')).length + 1;
  const rec = JSON.parse(JSON.stringify(app.world.recipe));
  rec.base = rec.base || rec.id; rec.id = uid('m'); rec.name = 'My map ' + n; rec.emoji = '⭐';
  await store.put('maps', rec.id, rec);
  toast('💾 Saved as "My map ' + n + '"');
}

function setTool(t) {
  st.tool = t;
  document.querySelectorAll('#tools .btn[data-id]').forEach((b) => b.classList.toggle('on', b.dataset.id === t));
  if (t === 'paint') setOptions([optLabel('Paint'), ...swatches((c) => { st.color = c; }, st.color)]);
  else if (t === 'ground') setOptions([optLabel('Ground'), ...radio(GROUND_BRUSHES.map((b) => btn(b.icon, b.word, null, { id: b.id })), (id) => { st.brush = id; }, st.brush),
    slider('●', st.size, (v) => { st.size = v; })]);
  else setOptions([]);
}

function tools() {
  const T = (id, icon, word) => btn(icon, word, () => setTool(id), { id });
  setTools([
    btn('🗺️', 'Worlds', mapsSheet),
    btn('➕', 'Add', () => openSheet('Add to the world', stockGrid(addProp), null, { search: true })),
    T('move', '✋', 'Move'), T('turn', '🔄', 'Turn'), T('size', '↕️', 'Size'), T('paint', '🎨', 'Paint'), T('remove', '🗑️', 'Delete'),
    T('ground', '⛰️', 'Ground'),
    btn('☀️', 'Sky', skySheet),
    btn('💾', 'Save', saveMap),
  ]);
  setTool(st.tool);
}

const drag = { prop: null, off: null, stroke: false };
const handler = {
  onDown(info) {
    if (st.tool === 'ground') { const h = pickGround(info); if (!h) return false; drag.stroke = true; groundDab(h); return true; }
    if (!['move', 'turn', 'size'].includes(st.tool)) return false;
    const r = pickProp(info); if (!r) return false;
    drag.prop = r.prop; drag.off = null; return true;
  },
  onDragStart(info) {
    if (drag.prop) { select(drag.prop); const h = pickGround(info); if (h) drag.off = drag.prop.position.clone().sub(h.point).setY(0); }
  },
  onDrag(info) {
    if (drag.stroke) { const h = pickGround(info); if (h) groundDab(h); return; }
    const m = drag.prop; if (!m) return;
    if (st.tool === 'move') {
      const h = pickGround(info); if (!h) return;
      const p = h.point.clone().add(drag.off || new THREE.Vector3());
      const lift = m.userData.prop.y || 0;
      m.position.set(THREE.MathUtils.clamp(p.x, -11.5, 11.5), 0, THREE.MathUtils.clamp(p.z, -11.5, 11.5));
      m.position.y = app.world.heightAt(m.position.x, m.position.z) + lift;
    } else if (st.tool === 'turn') m.rotation.y += info.dx * 0.015;
    else if (st.tool === 'size') { m.scale.multiplyScalar(Math.exp(-info.dy * 0.006)); m.scale.clampScalar(0.2, 8); }
  },
  onDragEnd() {
    if (drag.stroke) { endStroke(); drag.stroke = false; return; }
    if (drag.prop) { app.world.syncProp(drag.prop); drag.prop = null; app.commit(); }
  },
  onTap(info) {
    if (st.tool === 'ground') { if (drag.stroke) { endStroke(); drag.stroke = false; } return; }
    const r = pickProp(info);
    if (st.tool === 'paint') {
      if (r) {
        const part = r.hit.object; const p = r.prop.userData.prop;
        const glow = st.sel === r.prop; if (glow) setGlow(r.prop, false);
        part.material = clayMaterial(st.color); part.userData.color = st.color;
        if (glow) setGlow(r.prop, true);
        p.c = p.c || {}; p.c[part.name] = st.color;
        app.commit(); return;
      }
      if (pickGround(info)) { app.world.recolorGround(st.color); app.commit(); toast('🎨'); }
      return;
    }
    if (!r) return select(null);
    if (st.tool === 'remove') {
      select(null);
      const p = r.prop.userData.prop;
      app.world.recipe.props = app.world.recipe.props.filter((x) => x !== p);
      app.world.props.remove(r.prop); app.commit(); toast('🗑️'); return;
    }
    select(r.prop);
  },
};

function groundDab(h) {
  const r = 0.4 + st.size * 2.6;
  dab([app.world.ground], st.brush, h.point, new THREE.Vector3(0, 1, 0), r, 0.35, { yOnly: true, noOwn: true });
  refreshNormals([app.world.ground]);
  app.stage.dirty = true;
}
function endStroke() {
  finishStroke([app.world.ground]);
  app.world.saveGroundEdits();
  app.world.colorGround(app.world.ground.geometry);
  app.world.settleProps();
  for (const g of app.actors.values()) g.position.y = Math.max(g.position.y, app.world.heightAt(g.position.x, g.position.z));
  app.commit();
}

export default {
  id: 'set', title: '🏞️ Set',
  async enter(a) {
    app = a;
    a.benchRoot.visible = false;
    if (!a.views.set) a.stage.setView({ t: [0, 0.5, 0], d: 14, y: 0.3, p: 0.6 });
    a.stage.handler = handler;
    tools();
  },
  exit() { select(null); setOptions([]); },
  nudge,
  refresh() { st.sel = null; },
};
