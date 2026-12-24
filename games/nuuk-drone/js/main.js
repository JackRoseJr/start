// Nuuk drone sim: start-up, planning sheet, render loop, cameras.
import * as THREE from 'three';
import { Sky } from '../lib/Sky.js';
import { T, U, decodeHeightPNG, setupTerrainData, heightAt, insideInner, makeTerrainMaterial,
  buildInnerTerrain, buildFarTerrain, initShadowCompute, computeShadows } from './terrain.js';
import { buildRoads, buildAirfield, buildBuildings, buildingAt, buildStreetLights, buildIcebergs } from './world.js';
import { buildWater } from './water.js';
import { Drone, CRAFT, MODES, buildDroneModel, animateDroneModel } from './drone.js';
import { Input } from './input.js';
import { Hud } from './hud.js';
import { NUUK, sunPosition, sunVector, nuukToUTC, nuukToday, nuukTemp, snowLine, lakesFrozen, dayOfYear } from './sun.js';

const $ = (id) => document.getElementById(id);
const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()));

// ---------------- settings (remembered in this browser) ----------------
const S = { site: 'airport', date: 'today', tod: 810, wind: 5, craft: 'cam', res: 'auto', mode: 0 };
try { Object.assign(S, JSON.parse(localStorage.getItem('nuuk-drone') || '{}')); } catch (e) { /* storage off */ }
const save = () => { try { localStorage.setItem('nuuk-drone', JSON.stringify(S)); } catch (e) { /* storage off */ } };

function fatal(title, text) {
  const f = $('fatal'); f.hidden = false; f.textContent = '';
  const b = document.createElement('b'); b.textContent = title; f.appendChild(b);
  f.appendChild(document.createTextNode(text));
}

// ---------------- WebGL ----------------
const canvas = $('view');
let renderer;
try {
  if (!canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false })) throw new Error('no webgl2');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, logarithmicDepthBuffer: true, powerPreference: 'high-performance' });
} catch (e) {
  fatal('This browser can’t draw the 3D view', 'The sim needs WebGL 2. Current Chrome, Edge, Firefox and Safari all have it; if yours does too, turn on hardware acceleration in the browser settings and reload.');
  throw e;
}
renderer.debug.onShaderError = (gl, program, vs, fs) => {
  const log = gl.getShaderInfoLog(fs) || gl.getShaderInfoLog(vs) || gl.getProgramInfoLog(program);
  console.error('Shader error', log);
  fatal('A drawing program failed on this graphics card', ' Reload to try again. Details are in the browser console.');
};
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.05, 400000);
camera.position.set(0, 300, 0);

// sky + environment light
const sky = new Sky(); sky.scale.setScalar(1000); sky.frustumCulled = false; scene.add(sky);
const envScene = new THREE.Scene(); const envSky = new Sky(); envSky.scale.setScalar(50); envScene.add(envSky);
for (const s of [sky, envSky]) {
  const u = s.material.uniforms; u.turbidity.value = 2.2; u.rayleigh.value = 1.3; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.86;
}
const pmrem = new THREE.PMREMGenerator(renderer);
let envRT = null;
scene.fog = new THREE.FogExp2(0xb8c6d4, 0.000022);

const sunLight = new THREE.DirectionalLight(0xffffff, 3);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(4096, 4096);
const sc = sunLight.shadow.camera; sc.left = -180; sc.right = 180; sc.top = 180; sc.bottom = -180; sc.near = 1; sc.far = 6000;
sunLight.shadow.bias = -0.0004; sunLight.shadow.normalBias = 0.4;
scene.add(sunLight, sunLight.target);
const nightLight = new THREE.HemisphereLight(0x4a5a80, 0x1c2430, 0);
scene.add(nightLight);

// ---------------- state ----------------
let world, hud, drone, model, coll, bergs, runway, sites = [], lights;
const input = new Input();
let camMode = 0; const CAMS = ['Chase camera', 'Gimbal camera', 'Pilot’s-eye view', 'Orbit camera'];
let sheetOpen = true, ready = false, flying = false;
let orbit = { yaw: 0, pitch: 0.18, dist: 5, drag: null };
let lastSunKey = '', simTime = 0, gpsDisarmT = 0, sigT = 0, sigWeak = false;

// ---------------- loading ----------------
const files = [['data/world.json', 'map data', 640e3], ['data/height.png', 'elevation', 3.81e6], ['data/height_far.png', 'horizon elevation', 0.86e6], ['data/cover.png', 'water and ice', 49e3]];
const got = new Array(files.length).fill(0);
function showLoad(text, frac) {
  $('load-text').textContent = text;
  if (frac != null) $('load-fill').style.width = (frac * 100).toFixed(1) + '%';
}
async function fetchProg(i) {
  const [url, label, est] = files[i];
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Couldn’t load the ${label} file (${url}, HTTP ${r.status}). Reload the page to try again.`);
  const total = +r.headers.get('content-length') || est;
  const reader = r.body.getReader(); const parts = [];
  for (;;) {
    const { done, value } = await reader.read(); if (done) break;
    parts.push(value); got[i] += value.length;
    const sum = got.reduce((a, b) => a + b, 0), all = files.reduce((a, f) => a + f[2], 0);
    showLoad(`Downloading ${label}: ${(got[i] / 1e6).toFixed(1)} of ${(total / 1e6).toFixed(1)} MB`, Math.min(0.8, sum / all * 0.8));
  }
  return new Blob(parts);
}

async function boot() {
  initSheet();
  try {
    const blobs = await Promise.all(files.map((f, i) => fetchProg(i)));
    world = JSON.parse(await blobs[0].text());
    showLoad('Decoding elevation…', 0.82); await nextFrame();
    const H = await decodeHeightPNG(blobs[1], world.n);
    const FH = await decodeHeightPNG(blobs[2], 1025);
    const coverBmp = await createImageBitmap(blobs[3], { colorSpaceConversion: 'none', premultiplyAlpha: 'none', imageOrientation: 'none' });
    const coverTex = new THREE.Texture(coverBmp); coverTex.minFilter = THREE.LinearFilter; coverTex.generateMipmaps = false;
    setupTerrainData(world, H, FH, coverTex);
    showLoad('Building 38 km of terrain…', 0.86); await nextFrame();
    scene.add(buildInnerTerrain(makeTerrainMaterial(false)));
    scene.add(buildFarTerrain(makeTerrainMaterial(true)));
    scene.add(buildWater());
    showLoad(`Placing ${world.buildings.length.toLocaleString()} buildings and ${world.roads.length.toLocaleString()} roads…`, 0.92); await nextFrame();
    scene.add(buildRoads(world));
    const af = buildAirfield(world); scene.add(af.group); runway = af.runway;
    const b = buildBuildings(world); scene.add(b.mesh); coll = b.coll;
    lights = buildStreetLights(world); scene.add(lights);
    const ib = buildIcebergs(); scene.add(ib.mesh); bergs = ib.list;
    initShadowCompute(renderer);
    hud = new Hud(world, world.origin);
    makeSites();
    showLoad('Lighting the fjord…', 0.97); await nextFrame();
    applySun(true);
    renderer.compile(scene, camera);
    showLoad('Ready.', 1);
    $('load').hidden = true;
    ready = true;
    updateGo();
  } catch (e) {
    console.error(e);
    $('load').classList.add('err');
    showLoad(e.message && e.message.startsWith('Couldn’t') ? e.message : 'Something went wrong while building the map: ' + e.message + '. Reload the page to try again.');
  }
}

// ---------------- launch sites (real places from the map data) ----------------
function makeSites() {
  const place = (n) => world.places.find(p => p.n === n);
  const peak = (n) => world.peaks.find(p => p.n === n && p.k === 'peak');
  const nuuk = place('Nuuk') || { x: -5800, z: 1500 };
  const brg = (a, b) => Math.atan2(-(b.x - a.x), -(b.z - a.z)); // yaw facing from a to b
  if (runway) {
    // runway 04: take off from the south-west end, heading 040
    const a = { x: runway.x1, z: runway.z1 }, b = { x: runway.x0, z: runway.z0 };
    const L = Math.hypot(b.x - a.x, b.z - a.z), ux = (b.x - a.x) / L, uz = (b.z - a.z) / L;
    sites.push({ id: 'airport', name: 'Nuuk Airport, runway 04', note: 'On the threshold of the real runway, pointing up it.', x: a.x + ux * 70, z: a.z + uz * 70, yaw: brg(a, b) });
  }
  const c = place('Nuuk Centrum');
  const serm = peak('Sermitsiaq'), ukk = peak('Ukkusissat');
  if (c) sites.push({ id: 'centre', name: 'Nuuk Centrum', note: 'In the old town, facing Sermitsiaq across the fjord.', x: c.x, z: c.z, yaw: serm ? brg(c, serm) : 0.8 });
  const q = place('Qinngorput');
  if (q) sites.push({ id: 'qinngorput', name: 'Qinngorput', note: 'The newest quarter, below Ukkusissat.', x: q.x, z: q.z, yaw: ukk ? brg(q, ukk) : 1.5 });
  if (ukk) sites.push({ id: 'ukkusissat', name: 'Ukkusissat, 772 m', note: 'Nuuk’s own mountain, also called Store Malene. The town is below you.', x: ukk.x, z: ukk.z, yaw: brg(ukk, nuuk) });
  if (serm) sites.push({ id: 'sermitsiaq', name: 'Sermitsiaq, 1,210 m', note: 'The summit across the fjord from town. Long way down.', x: serm.x, z: serm.z, yaw: brg(serm, nuuk) });
  const k = place('Kanassu') || place('Niaqornarsuaq');
  if (k) sites.push({ id: 'north', name: k.n, note: 'A few houses on the far north shore, 19 km from town.', x: k.x, z: k.z, yaw: brg(k, nuuk) });
  for (const s of sites) {
    // a spot to stand on: off any roof edge, above the sea
    let y = heightAt(s.x, s.z);
    const roof = buildingAt(coll, s.x, s.z, 1.5);
    if (roof != null) { s.x += 12; s.z += 12; y = heightAt(s.x, s.z); }
    if (y < 0.5) y = 0.5;
    s.y = y;
  }
  if (!sites.find(s => s.id === S.site)) S.site = sites[0].id;
  drawPins();
}

// ---------------- planning sheet ----------------
function seg(id, key, attr, onChange) {
  const el = $(id);
  const sync = () => el.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', String(String(S[key]) === b.dataset[attr])));
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const v = b.dataset[attr]; S[key] = isNaN(+v) || v === '' ? v : +v; save(); sync(); onChange && onChange();
  });
  el.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const bs = [...el.querySelectorAll('button')]; const i = bs.findIndex(b => b.getAttribute('aria-checked') === 'true');
    const n = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length]; n.click(); n.focus(); e.preventDefault(); e.stopPropagation();
  });
  sync();
}
function initSheet() {
  seg('date-seg', 'date', 'date', () => { drawDial(); applySun(true); });
  seg('wind-seg', 'wind', 'wind', () => drone && (drone.windBase = S.wind));
  seg('craft-seg', 'craft', 'craft', craftNote);
  seg('res-seg', 'res', 'res', () => { resize(); resNote(); });
  const tod = $('tod'); tod.value = S.tod;
  tod.addEventListener('input', () => { S.tod = +tod.value; save(); drawDial(); applySun(false); });
  $('go').addEventListener('click', () => launch());
  $('resume').addEventListener('click', () => closeSheet());
  $('menu-btn').addEventListener('click', () => openSheet());
  $('still-close').addEventListener('click', () => { $('still').hidden = true; const u = $('still-img').src; if (u.startsWith('blob:')) URL.revokeObjectURL(u); });
  new ResizeObserver(drawDial).observe($('sun-dial'));
  craftNote(); resNote(); drawDial();
  if (matchMedia('(pointer: coarse)').matches) $('sticks').classList.add('on');
  input.bindTouch($('st-l'), $('st-r'));
}
function craftNote() { $('craft-note').textContent = CRAFT[S.craft].note + (flying ? ' Changing aircraft restarts the flight.' : ''); }
function resNote() {
  const h = targetHeight();
  const w = Math.round(h * innerWidth / innerHeight);
  $('res-note').textContent = S.res === 'auto'
    ? `Draws at your screen’s sharpness: ${w.toLocaleString()} × ${h.toLocaleString()} now.`
    : `Draws ${w.toLocaleString()} × ${h.toLocaleString()} and scales to the window. ${S.res === '2160' ? 'Needs a strong graphics card. P captures a full 3840 × 2160 still at any setting.' : ''}`;
}
function curDate() {
  const t = nuukToday();
  if (S.date === 'today') return { y: t.y, m: t.m, d: t.d };
  const [mm, dd] = S.date.split('-').map(Number);
  return { y: t.y, m: mm - 1, d: dd };
}
const fmt = (min) => `${String(Math.floor(min / 60) % 24).padStart(2, '0')}:${String(Math.round(min % 60)).padStart(2, '0')}`;
function sunAt(min) { const d = curDate(); return sunPosition(nuukToUTC(d.y, d.m, d.d, min), NUUK.lat, NUUK.lon); }
function drawDial() {
  const c = $('sun-arc'), box = $('sun-dial');
  const dpr = devicePixelRatio || 1, W = box.clientWidth || 1, H = box.clientHeight || 96;
  c.width = W * dpr; c.height = H * dpr;
  const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
  const top = 62, bot = -24, y = (el) => 8 + (top - el) / (top - bot) * (H - 26);
  // night band below the horizon
  x.fillStyle = '#e4e8ea'; x.fillRect(0, y(0), W, H - y(0));
  x.strokeStyle = '#17232b'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, y(0)); x.lineTo(W, y(0)); x.stroke();
  // hour ticks
  x.font = '500 11px Barlow, sans-serif'; x.fillStyle = '#47555d'; x.textAlign = 'center';
  for (let h = 0; h <= 24; h += 3) { const px = h / 24 * W; x.fillRect(px, H - 14, 1, 4); if (h > 0 && h < 24) x.fillText(String(h).padStart(2, '0'), px, H - 2); }
  // the sun's real path for the chosen day
  let rise = null, set = null, prev = null, peak = -90;
  x.lineWidth = 2;
  for (let m = 0; m <= 1440; m += 10) {
    const el = sunAt(m).el; peak = Math.max(peak, el);
    if (prev != null) {
      x.strokeStyle = el > 0 || prev > 0 ? '#d63a23' : '#9aa3a6';
      x.beginPath(); x.moveTo((m - 10) / 1440 * W, y(prev)); x.lineTo(m / 1440 * W, y(el)); x.stroke();
      if (prev <= 0 && el > 0) rise = m; if (prev > 0 && el <= 0) set = m;
    }
    prev = el;
  }
  const now = sunAt(S.tod), px = S.tod / 1440 * W;
  x.strokeStyle = '#17232b'; x.lineWidth = 1; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, H - 14); x.stroke();
  x.fillStyle = now.el > 0 ? '#d63a23' : '#17232b'; x.beginPath(); x.arc(px, y(now.el), 6, 0, 7); x.fill();
  x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
  x.font = '600 14px "Barlow Condensed", sans-serif'; x.fillStyle = '#17232b';
  x.textAlign = px > W - 60 ? 'right' : 'left'; x.fillText(fmt(S.tod), px + (px > W - 60 ? -8 : 8), 16);
  const d = curDate();
  const dayName = new Date(Date.UTC(d.y, d.m, d.d)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  $('sun-lab').textContent = `Sun over Nuuk on ${dayName}`;
  let note;
  if (peak <= 0) note = 'The sun stays below the horizon all day.';
  else if (rise == null && set == null) note = `The sun doesn’t set. At ${fmt(S.tod)} it is ${now.el.toFixed(1)}° up.`;
  else note = `Sunrise ${rise != null ? fmt(rise) : '–'}, sunset ${set != null ? fmt(set) : '–'}, highest ${peak.toFixed(1)}°. At ${fmt(S.tod)} the sun is ${now.el >= 0 ? now.el.toFixed(1) + '° up' : (-now.el).toFixed(1) + '° below the horizon'}.`;
  const tmp = nuukTemp(d.m);
  $('sun-note').textContent = `${note} Typical air temperature ${tmp > 0 ? '+' : ''}${tmp.toFixed(0)} °C.`;
}
function drawPins() {
  const box = $('chart-pins'); box.textContent = '';
  for (const s of sites) {
    const b = document.createElement('button'); b.className = 'pin';
    const fx = (s.x + world.size / 2) / world.size, fz = (s.z + world.size / 2) / world.size;
    if (fx > 0.62) b.classList.add('west');
    b.style.left = (fx * 100) + '%'; b.style.top = (fz * 100) + '%';
    b.setAttribute('aria-pressed', String(S.site === s.id)); b.setAttribute('aria-label', 'Launch from ' + s.name);
    const i = document.createElement('i'); const t = document.createElement('b'); t.textContent = s.name;
    b.append(i, t);
    b.addEventListener('click', () => { S.site = s.id; save(); drawPins(); updateGo(); });
    box.appendChild(b);
  }
  updateGo();
}
function updateGo() {
  const s = sites.find(x => x.id === S.site);
  if (s) { $('site-name').textContent = s.name; $('site-note').textContent = s.note; }
  const go = $('go');
  if (!ready) { go.disabled = true; go.textContent = 'Loading terrain…'; return; }
  go.disabled = false; go.textContent = flying ? `Start again from ${s.name.split(',')[0]}` : `Launch from ${s.name.split(',')[0]}`;
}
function openSheet() {
  sheetOpen = true; $('sheet').hidden = false; $('hud').hidden = true;
  $('resume').hidden = !flying; craftNote(); updateGo();
  $('sheet').scrollTop = 0; ($('resume').hidden ? $('go') : $('resume')).focus();
}
function closeSheet() {
  if (!flying) return;
  if (drone.spec !== CRAFT[S.craft]) return launch();
  sheetOpen = false; $('sheet').hidden = true; $('hud').hidden = false; canvas.focus?.();
  lastT = performance.now();
}

// ---------------- flight ----------------
function launch() {
  const s = sites.find(x => x.id === S.site); if (!s) return;
  const spec = CRAFT[S.craft];
  if (!drone || drone.spec !== spec) {
    if (model) scene.remove(model);
    drone = new Drone(spec); model = buildDroneModel(S.craft); scene.add(model);
  }
  const d = curDate();
  drone.temp = nuukTemp(d.m) - 0.0065 * s.y;
  drone.windBase = S.wind;
  drone.reset(new THREE.Vector3(s.x, s.y + 0.09, s.z), s.yaw);
  drone.mode = S.craft === 'fpv' && S.mode < 2 ? 3 : S.mode;
  input.hoverFrac = 1 / spec.tw;
  flying = true; camMode = 0; orbit.yaw = 0; orbit.dist = S.craft === 'fpv' ? 3.2 : 4.5;
  camPos.set(s.x - Math.sin(-s.yaw) * 8, s.y + 4, s.z + Math.cos(s.yaw) * 8);
  sheetOpen = false; $('sheet').hidden = true; $('hud').hidden = false;
  $('r-cam').textContent = CAMS[camMode];
  setModeLabel();
  hud.band('Ready on the ground', 'info', input.source === 'gamepad' || (window.parent !== window && matchMedia('(pointer: coarse)').matches) ? 'Press A to take off.' : input.source === 'touch' ? 'Push the left stick up to take off.' : 'Press Space to take off.', 0, 'ready');
  lastT = performance.now();
}
function setModeLabel() {
  const m = $('r-mode'); m.textContent = MODES[drone.mode] + (drone.auto === 'rth' ? ' · returning home' : drone.auto === 'land' ? ' · landing' : '');
  m.className = 'mode' + (drone.mode === 3 ? ' acro' : '');
}

function groundAt(x, z) {
  let y = heightAt(x, z), water = y < 0.02;
  if (water) y = 0;
  if (insideInner(x, z, 2)) {
    const roof = buildingAt(coll, x, z);
    if (roof != null && roof > y) { y = roof; water = false; }
    for (const b of bergs) {
      const d = Math.hypot(b.x - x, b.z - z);
      if (d < b.r * 0.8) { y = Math.max(y, b.h * 1.2 * (1 - (d / b.r) ** 2)); water = false; }
    }
  }
  return { y, water };
}
function collide(x, y, z) {
  if (heightAt(x, z) > y + 0.35) return 'terrain';
  if (insideInner(x, z, 2)) {
    const roof = buildingAt(coll, x, z, 0.25);
    if (roof != null && y < roof - 0.6) return 'building';
  }
  return null;
}
const env = { groundAt, collide };

function doAction(a) {
  const k = a.key;
  if (k === 'escape' || k === 'pad-start') { sheetOpen ? closeSheet() : openSheet(); return; }
  if (sheetOpen || !flying) return;
  if (k === ' ' || k === 'pad-a') {
    if (drone.crashed) return;
    if (drone.landed && !drone.armed) {
      drone.armed = true;
      if (drone.mode <= 1) drone.auto = 'takeoff'; else drone.throttleHold = 0;
      hud.band('', 'info'); hud.bandKey = ''; $('band').className = '';
      if (drone.mode > 1) hud.band(`Motors armed in ${MODES[drone.mode]}`, 'caution', 'Throttle is up to you: W raises it, S lowers it.', 2500);
    } else if (!drone.landed) { drone.auto = 'land'; hud.band('Landing where you are', 'info', 'Move a stick to take control again.', 2500); }
    else { drone.armed = false; }
  }
  if (k === 'h' || k === 'pad-b') { if (!drone.landed && !drone.crashed) { drone.startRTH(env); hud.band('Returning home', 'info', `Climbing to ${Math.round(drone.rthAlt)} m, then flying back to land.`, 3500); } }
  if (k === 'r') launch();
  if (['1', '2', '3', '4'].includes(k)) setMode(+k - 1);
  if (k === 'pad-x') setMode((drone.mode + 1) % 4);
  if (k === 'c' || k === 'pad-y') { camMode = (camMode + 1) % 4; $('r-cam').textContent = CAMS[camMode]; if (camMode === 3) orbit.yaw = drone.yaw() + Math.PI; }
  if (k === 'm') { hud.showMap = !hud.showMap; $('map-wrap').hidden = !hud.showMap; }
  if (k === 'n' || k === 'pad-back') hud.setLabels(!hud.showLabels);
  if (k === '[' || k === 'pad-lb') drone.gimbal = Math.max(-90, drone.gimbal - 10);
  if (k === ']' || k === 'pad-rb') drone.gimbal = Math.min(20, drone.gimbal + 10);
  if (k === 't') { S.tod = (S.tod + (a.shift ? -15 : 15) + 1440) % 1440; save(); $('tod').value = S.tod; drawDial(); applySun(false); hud.band(`${fmt(S.tod)} in Nuuk`, 'info', '', 1200, 'time'); }
  if (k === 'p') capture4K();
  if (k === 'f') { document.fullscreenElement ? document.exitFullscreen?.() : document.documentElement.requestFullscreen?.().catch(() => {}); }
}
function setMode(m) {
  if (drone.crashed) return;
  const was = drone.mode; drone.mode = m; S.mode = m; save();
  if (m > 1 && was <= 1) drone.throttleHold = drone.armed && !drone.landed ? 1 / drone.spec.tw : 0;
  drone.vInt.set(0, 0, 0); drone.auto = drone.auto === 'takeoff' ? null : drone.auto;
  const tips = ['Holds position when you let go of the sticks.', 'Faster and steeper. Still holds position.', 'Self-levels, but no position hold: you fly the throttle.', 'No self-levelling. The sticks set rotation rates.'];
  hud.band(MODES[m] + ' mode', m === 3 ? 'caution' : 'info', tips[m], 2200, 'mode' + m);
  setModeLabel();
}

// ---------------- sun, sky, light ----------------
const sunV = new THREE.Vector3();
function transmittance(el) {
  const h = Math.max(el, -1);
  const m = 1 / (Math.sin(Math.max(h, 0) * Math.PI / 180) + 0.50572 * Math.pow(h + 6.07995, -1.6364));
  const tau = [0.07, 0.115, 0.2];
  return tau.map(t => Math.exp(-m * t));
}
function applySun(force) {
  const d = curDate();
  const p = sunAt(S.tod);
  sunVector(p.el, p.az, sunV);
  const key = p.el.toFixed(2) + p.az.toFixed(2);
  if (!force && key === lastSunKey) return;
  lastSunKey = key;
  U.uSun.value.copy(sunV);
  for (const s of [sky, envSky]) s.material.uniforms.sunPosition.value.copy(sunV);
  const tr = transmittance(p.el);
  const lum = tr[0] * 0.3 + tr[1] * 0.6 + tr[2] * 0.1;
  const above = THREE.MathUtils.smoothstep(p.el, -1.0, 1.5);
  sunLight.color.setRGB(tr[0] / Math.max(...tr), tr[1] / Math.max(...tr), tr[2] / Math.max(...tr));
  sunLight.intensity = 3.4 * lum * above;
  U.uSunI.value = sunLight.intensity;
  const night = 1 - THREE.MathUtils.smoothstep(p.el, -7, 3);
  U.uNight.value = night;
  nightLight.intensity = 0.55 * (1 - THREE.MathUtils.smoothstep(p.el, -12, -2));
  // exposure follows the light, like an auto-exposing camera
  const EXP = [[-14, 4.6], [-6, 3.6], [0, 2.4], [3, 1.9], [10, 1.25], [25, 1.0], [90, 0.95]];
  let ex = EXP[0][1];
  for (let i = 1; i < EXP.length; i++) if (p.el <= EXP[i][0]) { const [a0, b0] = EXP[i - 1], [a1, b1] = EXP[i]; ex = b0 + (b1 - b0) * THREE.MathUtils.clamp((p.el - a0) / (a1 - a0), 0, 1); break; } else ex = EXP[i][1];
  renderer.toneMappingExposure = ex;
  // fog takes the colour of the horizon sky
  const fogDay = new THREE.Color(0.62, 0.70, 0.80), fogLow = new THREE.Color(0.80, 0.60, 0.50), fogNight = new THREE.Color(0.012, 0.018, 0.03);
  const fc = fogDay.clone().lerp(fogLow, 1 - THREE.MathUtils.smoothstep(p.el, 2, 14));
  fc.lerp(fogNight, 1 - THREE.MathUtils.smoothstep(p.el, -8, 2));
  scene.fog.color.copy(fc);
  // season: snow line, lake ice, temperature
  const doy = dayOfYear(d.y, d.m, d.d);
  U.uSnowLine.value = snowLine(doy); U.uLakeIce.value = lakesFrozen(doy) ? 1 : 0; U.uSeason.value = U.uSnowLine.value > 200 ? 1 : 0;
  if (drone) drone.temp = nuukTemp(d.m) - 0.0065 * Math.max(drone.pos.y, 0);
  if (ready || force) {
    if (envRT) envRT.dispose();
    envRT = pmrem.fromScene(envScene, 0, 0.1, 100);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 1.0;
    if (U.uSIn.value) computeShadows(renderer);
  }
}

// ---------------- cameras ----------------
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion();
canvas.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') return; orbit.drag = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', (e) => {
  if (!orbit.drag) return;
  orbit.yaw -= (e.clientX - orbit.drag.x) * 0.006; orbit.pitch = THREE.MathUtils.clamp(orbit.pitch + (e.clientY - orbit.drag.y) * 0.004, -0.4, 1.3);
  orbit.drag = { x: e.clientX, y: e.clientY };
});
canvas.addEventListener('pointerup', () => { orbit.drag = null; });
canvas.addEventListener('wheel', (e) => { orbit.dist = THREE.MathUtils.clamp(orbit.dist * Math.exp(e.deltaY * 0.001), 1.5, 120); e.preventDefault(); }, { passive: false });

function updateCamera(dt) {
  const p = drone.pos;
  camera.fov = 62;
  if (camMode === 0) {
    const yaw = drone.yaw() + orbit.yaw;
    const back = tmpV.set(Math.sin(yaw), 0, Math.cos(yaw)); // behind the drone
    const want = new THREE.Vector3().copy(p).addScaledVector(back, orbit.dist * Math.cos(orbit.pitch)).add(new THREE.Vector3(0, 0.6 + orbit.dist * Math.sin(orbit.pitch), 0));
    camPos.lerp(want, 1 - Math.exp(-dt * 5));
    camLook.lerp(p, 1 - Math.exp(-dt * 14));
    camera.position.copy(camPos); camera.lookAt(camLook);
    if (!orbit.drag) orbit.yaw *= Math.exp(-dt * 0.6);
  } else if (camMode === 1) {
    camera.position.copy(p).add(tmpV.set(0, -0.04, -0.12).applyQuaternion(drone.q));
    if (drone.spec === CRAFT.fpv) {
      tmpQ.setFromAxisAngle(new THREE.Vector3(1, 0, 0), drone.spec.fpvTilt * Math.PI / 180);
      camera.quaternion.copy(drone.q).multiply(tmpQ);
    } else {
      const e = new THREE.Euler(drone.gimbal * Math.PI / 180, drone.yaw(), 0, 'YXZ');
      camera.quaternion.setFromEuler(e);
    }
    camPos.copy(camera.position); camLook.copy(p);
  } else if (camMode === 2) {
    const eye = tmpV.copy(drone.home); eye.y = drone.home.y + 1.7;
    const off = new THREE.Vector3(Math.sin(drone.homeYaw + Math.PI / 2) * 1.5, 0, Math.cos(drone.homeYaw + Math.PI / 2) * 1.5);
    eye.add(off).addScaledVector(new THREE.Vector3(Math.sin(drone.homeYaw), 0, Math.cos(drone.homeYaw)), 3);
    camera.position.copy(eye);
    camLook.lerp(p, 1 - Math.exp(-dt * 8));
    camera.lookAt(camLook);
    const dist = eye.distanceTo(p);
    camera.fov = THREE.MathUtils.clamp(2 * Math.atan(6 / dist) * 180 / Math.PI, 6, 62);
    camPos.copy(eye);
  } else {
    if (!orbit.drag) orbit.yaw += dt * 0.15;
    const want = new THREE.Vector3(p.x + Math.sin(orbit.yaw) * orbit.dist * 2 * Math.cos(orbit.pitch), p.y + orbit.dist * 2 * Math.sin(orbit.pitch) + 0.5, p.z + Math.cos(orbit.yaw) * orbit.dist * 2 * Math.cos(orbit.pitch));
    camPos.lerp(want, 1 - Math.exp(-dt * 6)); camera.position.copy(camPos); camera.lookAt(p); camLook.copy(p);
  }
  // keep the camera out of the ground and the sea
  const g = Math.max(heightAt(camera.position.x, camera.position.z), 0) + 0.4;
  if (camera.position.y < g) { camera.position.y = g; camPos.y = g; if (camMode !== 1) camera.lookAt(camLook); }
  camera.updateProjectionMatrix();
}

// ---------------- render size, 4K still ----------------
function targetHeight() {
  if (S.res === 'auto') return Math.round(innerHeight * Math.min(devicePixelRatio || 1, 2));
  return +S.res;
}
function resize() {
  const h = targetHeight();
  const maxPR = 4096 / Math.max(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(h / innerHeight, Math.max(maxPR, 1), 4));
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
}
addEventListener('resize', () => { resize(); resNote(); drawDial(); });
resize();

function capture4K() {
  hud.band('Rendering a 3840 × 2160 still…', 'info', '', 800, 'cap');
  requestAnimationFrame(() => {
    const pr = renderer.getPixelRatio();
    renderer.setPixelRatio(1); renderer.setSize(3840, 2160, false);
    camera.aspect = 16 / 9; camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    canvas.toBlob((blob) => {
      if (!blob) { hud.band('The still couldn’t be made', 'warn', 'The browser refused to read the picture back. Try a lower render size and press P again.', 3000, 'cap'); return; }
      $('still-img').src = URL.createObjectURL(blob);
      $('still').hidden = false; $('still-close').focus();
    }, 'image/png');
    renderer.setPixelRatio(pr); renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    resize();
  });
}

// ---------------- loop ----------------
let lastT = performance.now(), acc = 0;
addEventListener('gamepadconnected', () => hud && flying && hud.band('Controller connected', 'info', 'Left stick climbs and turns, right stick flies.', 2500, 'pad'));

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
  const st = input.update(dt, !!drone && drone.mode > 1 && !drone.auto);
  for (const a of input.take()) doAction(a);
  if (!ready || sheetOpen || !flying) return;
  simTime += dt;
  U.uTime.value = simTime;
  // keyboard throttle in Angle/Acro moves a held level
  if (drone.mode > 1 && input.thrAbs == null && drone.armed) drone.throttleHold = THREE.MathUtils.clamp(drone.throttleHold + st.thr * 0.45 * dt, 0, 1);
  // any stick input takes control back from an automatic manoeuvre (except take-off)
  if (drone.auto && drone.auto !== 'takeoff' && (Math.abs(st.pitch) + Math.abs(st.roll) + Math.abs(st.yaw) > 0.3)) { drone.auto = null; hud.band('You have control', 'info', '', 1200, 'ctl'); }
  // touch / stick take-off: push the left stick up while landed
  if (drone.landed && !drone.armed && !drone.crashed && input.source !== 'keyboard' && st.thr > 0.6) doAction({ key: ' ' });
  if (input.padHeld) { drone.gimbal = THREE.MathUtils.clamp(drone.gimbal + (input.padHeld.rt - input.padHeld.lt) * 50 * dt, -90, 20); }
  const ctl = { thr: st.thr, yaw: st.yaw, pitch: st.pitch, roll: st.roll, thrAbs: input.thrAbs };
  acc += dt;
  const h = 1 / 240;
  while (acc >= h) { drone.step(h, ctl, env); acc -= h; }
  // disarm after a manual landing in the GPS modes
  if (drone.landed && drone.armed && !drone.auto && drone.mode <= 1 && st.thr <= 0.05) { gpsDisarmT += dt; if (gpsDisarmT > 1.2) { drone.armed = false; gpsDisarmT = 0; } } else gpsDisarmT = 0;
  // battery: warn, then land
  const b = drone.battery;
  if (drone.crashed) {
    const why = { water: 'Crashed into the sea', hard: 'Hit the ground too hard', tip: 'Tipped over on landing', terrain: 'Flew into the mountainside', building: 'Hit a building' }[drone.crashed] || 'Crashed';
    hud.band(why, 'warn', `Press ${input.source === 'gamepad' ? 'Start, then Launch,' : 'R'} to fly again from the launch site.`, 0, 'crash');
  } else if (b < 0.05 && !drone.landed) {
    if (drone.auto !== 'land') drone.auto = 'land';
    hud.band('Battery empty: landing now', 'warn', 'The drone is coming down where it is.', 0, 'batc');
  } else if (b < 0.2 && !drone.landed && drone.auto !== 'rth') {
    hud.band(`Battery ${Math.round(b * 100)}%`, 'caution', 'Time to head back: press H to fly home and land.', 0, 'batl');
  } else if (!insideInner(drone.pos.x, drone.pos.z) && Math.max(Math.abs(drone.pos.x), Math.abs(drone.pos.z)) > 76000) {
    hud.band('Edge of the map', 'warn', 'There is no terrain beyond here. Turn back.', 0, 'edge');
  } else if (!insideInner(drone.pos.x, drone.pos.z)) {
    hud.band('Outside the detailed map', 'caution', 'Out here the ground is from 90 m elevation data, with no towns or roads.', 0, 'outer');
  } else if (sigWeak) {
    hud.band('Weak signal', 'caution', 'A ridge is between you and the drone. Climb or fly back into view.', 0, 'sig');
  } else if (drone.landed && !drone.armed) {
    hud.band('Ready on the ground', 'info', input.source === 'gamepad' || (window.parent !== window && matchMedia('(pointer: coarse)').matches) ? 'Press A to take off.' : input.source === 'touch' ? 'Push the left stick up to take off.' : 'Press Space to take off.', 0, 'ready');
  } else hud.band('');
  sigT += dt;
  if (sigT > 0.5) {
    sigT = 0;
    const dist = drone.pos.distanceTo(drone.home);
    sigWeak = false;
    if (dist > 600 && !drone.landed) {
      const a = drone.home, p = drone.pos;
      for (let i = 1; i < 40; i++) {
        const t = i / 40;
        if (heightAt(a.x + (p.x - a.x) * t, a.z + (p.z - a.z) * t) > a.y + 2 + (p.y - a.y - 2) * t + 3) { sigWeak = true; break; }
      }
    }
  }
  setModeLabel();
  const thrTxt = drone.mode > 1 ? `Throttle ${Math.round((input.thrAbs ?? drone.throttleHold) * 100)}%` : (drone.armed ? (drone.landed ? 'Motors on' : '') : 'Motors off');
  $('r-thr').textContent = thrTxt;

  model.position.copy(drone.pos); model.quaternion.copy(drone.q);
  animateDroneModel(model, drone, dt, simTime);
  updateCamera(dt);
  // shadows follow the drone
  sunLight.position.copy(drone.pos).addScaledVector(sunV, 2500);
  sunLight.target.position.copy(drone.pos); sunLight.target.updateMatrixWorld();
  sky.position.copy(camera.position);
  const hd = camMode === 1 ? drone.heading() : ((-Math.atan2(-camera.getWorldDirection(tmpV).x, -camera.getWorldDirection(tmpV).z) * 180 / Math.PI) % 360 + 360) % 360;
  hud.update(drone, camera, hd);
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
boot();
