import * as THREE from 'three';
import * as AU from './audio.js';
import * as TX from './textures.js';
import { createFX, FX_LIST } from './fx.js';
import { createDress } from './dress.js';
import { createSound } from './sound.js';
import { createCinema, CAM_DEFAULTS } from './cinema.js';

/* =====================================================================
   RESIDENT NOT NICE: an original first-person survival-horror game.
   Three.js WebGPURenderer (falls back to WebGL2 automatically).
   ===================================================================== */

// ---------------------------------------------------------------- map
// # wall   . floor   D door   S start   K key   B battery   H medkit
// M neighbour (enemy) spawn   L ceiling lamp   E front gate (exit)
const params = new URLSearchParams(location.search);
// Default: a single creepy 40 m x 40 m room (no game mode). Add ?mode=manor for the full manor game.
const MODE = params.get('mode') === 'manor' ? 'manor' : 'room';
const GAME = MODE === 'manor';

const ROOM_MAP = [
  '############',
  '#..........#',
  '#..........#',
  '#..........#',
  '#..........#',
  '#..........#',
  '#..........#',
  '#..........#',
  '#..........#',
  '#..........#',
  '#.....S....#',
  '############',
];

const MANOR_MAP = [
  '#########################',
  '#S..#.....#.......#....K#',
  '#...#.....#.......#.....#',
  '#...D.....#...L...D.....#',
  '#...#.....#.......#.....#',
  '##.###.#######.####.#####',
  '#.......#.......#.......#',
  '#..B....#...M...#....M..#',
  '#.......D.......D.......#',
  '#.......#.......#.......#',
  '#####.###########.#######',
  '#.....#.....#.....#.....#',
  '#..K..#.....D.....D..K..#',
  '#.....#..M..#.....#.....#',
  '#.....#.....#..H..#.....#',
  '####.####.#####.#########',
  '#.....B.........B.......#',
  '#...L...H...........L...E',
  '#########################',
];
const MAP = GAME ? MANOR_MAP : ROOM_MAP;
const ROWS = MAP.length, COLS = MAP[0].length;
let START = { c: 1, r: 1 };
MAP.forEach((row, r) => { const c = row.indexOf('S'); if (c >= 0) START = { c, r }; });
const START_YAW = GAME ? Math.PI : 0;
const CS = 4;            // cell size (metres)
const WH = 3.4;          // wall height
const EYE = 1.65;
const KEYS_NEEDED = 3;
const grid = MAP.map(r => r.split(''));
const cellAt = (c, r) => (r < 0 || c < 0 || r >= ROWS || c >= COLS) ? '#' : grid[r][c];
const cx = c => c * CS + CS / 2;
const cz = r => r * CS + CS / 2;

const DEBUG = params.has('debug');
const MANUAL = params.has('manual');   // test hook: no automatic render loop

// ---------------------------------------------------------------- dom
const $ = id => document.getElementById(id);
const canvas = $('view');
const el = {
  hud: $('hud'), objective: $('objective'), badge: $('badge'), prompt: $('prompt'), toast: $('toast'),
  health: $('b-health'), stamina: $('b-stamina'), battery: $('b-battery'), keys: $('keys'),
  vignette: $('vignette'), hurt: $('hurt'), flash: $('flash'), screen: $('screen'), go: $('go'), status: $('status'),
  touch: $('touch'), grain: $('grain'), padstatus: $('padstatus'),
};
el.grain.style.backgroundImage = `url(${TX.noiseDataURL()})`;
const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
if (isTouch) { $('controls-desktop').classList.add('hidden'); $('controls-touch').classList.remove('hidden'); }

// ---------------------------------------------------------------- state
let state = 'loading';     // loading | menu | play | pause | dead | win
const player = {
  pos: new THREE.Vector3(cx(START.c), 0, cz(START.r)), yaw: START_YAW, pitch: 0,
  health: 100, stamina: 100, exhausted: false, battery: 100, light: GAME,
  keys: 0, moving: false, sprint: false, bob: 0, stepPhase: 0, hitCool: 0, shake: 0,
  damageTaken: 0, time: 0,
};
const input = { f: 0, r: 0, run: false, use: false, lookX: 0, lookY: 0, pf: 0, pr: 0, padRun: false };
let usingPad = false;
const keys = new Set();
let locked = false;

// ---------------------------------------------------------------- renderer / scene
let renderer, scene, camera, spot;
const flickerLamps = [];
const doors = new Map();       // "c,r" -> door
const pickups = [];
const enemies = [];
const props = [];              // extra AABB colliders {x0,z0,x1,z1}
let gate = null;
let roomBulb = null;   // the flickering bulb of the room
const strobes = [];     // emergency beacons (room mode)
let strobeOn = !(params.has('nostrobe') || (matchMedia('(prefers-reduced-motion: reduce)').matches && !params.has('strobe')));
let strobeT = 0;
let statueLight = null; // uplight at the statue's feet (on the same flickering circuit)
let backendName = '';

async function createRenderer() {
  const make = force => new THREE.WebGPURenderer({ canvas, antialias: true, powerPreference: 'high-performance', forceWebGL: force });
  let r = make(params.has('webgl'));
  try { await r.init(); }
  catch (e) {
    console.warn('WebGPU init failed, retrying with WebGL2', e);
    r = make(true); await r.init();
  }
  return r;
}

function buildScene() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030305);
  scene.fog = new THREE.FogExp2(0x020204, GAME ? 0.06 : 0.02);

  camera = new THREE.PerspectiveCamera(74, innerWidth / innerHeight, 0.05, 90);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  if (GAME) {
    scene.add(new THREE.AmbientLight(0x6a76a8, 0.9));
    scene.add(new THREE.HemisphereLight(0x4a5486, 0x20140a, 0.5));
  } else {
    // low-key: almost no fill light, so shadows fall to true black
    scene.add(new THREE.AmbientLight(0x141a2e, 0.06));
    scene.add(new THREE.HemisphereLight(0x161c30, 0x050302, 0.04));
  }

  // Flashlight
  spot = new THREE.SpotLight(0xfff0cf, GAME ? 340 : 300, 36, GAME ? 0.5 : 0.42, GAME ? 0.6 : 0.25, 2);
  spot.position.set(0.22, -0.18, 0);
  spot.target.position.set(0, -0.05, -10);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  spot.shadow.camera.near = 0.2; spot.shadow.camera.far = 34;
  spot.shadow.bias = -0.0004;
  camera.add(spot); camera.add(spot.target);

  buildWorld();
  if (!GAME) {
    buildRoomProps();
    if (!params.has('nodress')) {
      try {
        dress = createDress({ THREE, scene, camera, player, params, isTouch, WH, AU, TX, getBulb: () => roomBulb, getBulbLevel: () => roomBulb ? roomBulb.light.intensity / roomBulb.base : 0, strobeOk: () => strobeOn, holdFlashes, flashQuiet });
      } catch (e) { console.error('environment layer failed to build', e); dress = null; }
    }
  }
  buildPickups();
  buildEnemies();
}

function buildWorld() {
  const W = COLS * CS, D = ROWS * CS;

  // floor + ceiling
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D),
    new THREE.MeshStandardMaterial({ map: TX.floorTexture(COLS, ROWS), roughness: 0.75, metalness: 0.05 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(W / 2, 0, D / 2); floor.receiveShadow = true;
  scene.add(floor);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D),
    new THREE.MeshStandardMaterial({ map: TX.ceilingTexture(COLS, ROWS), roughness: 1 }));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(W / 2, WH, D / 2); ceil.receiveShadow = true;
  scene.add(ceil);

  // walls: one instanced mesh per wallpaper (by row band), only walls that touch a floor cell
  const papers = [
    TX.wallTexture(150, 18, 20, 11),   // sickly green
    TX.wallTexture(8, 32, 20, 12),     // dried-blood red
    TX.wallTexture(35, 22, 22, 13),    // yellowed cream
  ];
  const mats = papers.map(t => new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
  const bands = [[], [], []];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (grid[r][c] !== '#') continue;
    let touches = false;
    for (let dr = -1; dr <= 1 && !touches; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (cellAt(c + dc, r + dr) !== '#') { touches = true; break; }
    }
    if (!touches) continue;
    const b = GAME ? (r < 5 ? 0 : r < 10 ? 1 : r < 15 ? 0 : 2) : 1;
    bands[b].push([c, r]);
  }
  const wallGeo = new THREE.BoxGeometry(CS, WH, CS);
  const m4 = new THREE.Matrix4();
  bands.forEach((list, i) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(wallGeo, mats[i], list.length);
    list.forEach(([c, r], k) => { m4.makeTranslation(cx(c), WH / 2, cz(r)); im.setMatrixAt(k, m4); });
    im.castShadow = true; im.receiveShadow = true;
    scene.add(im);
  });

  // end-of-hall light (the way out)
  const exitGlow = new THREE.Mesh(new THREE.PlaneGeometry(CS, WH),
    new THREE.MeshBasicMaterial({ color: 0xcfe6ff, fog: false }));
  exitGlow.position.set(COLS * CS + 0.02, WH / 2, cz(17)); exitGlow.rotation.y = -Math.PI / 2;
  exitGlow.visible = GAME;
  scene.add(exitGlow);

  // doors, lamps, gate, start
  const doorMat = new THREE.MeshStandardMaterial({ map: TX.doorTexture(), roughness: 0.7 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xb08a3c, metalness: 0.8, roughness: 0.35 });
  const lampGeo = new THREE.SphereGeometry(0.16, 12, 8);
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
  const chainGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.7, 5);
  const chainMat = new THREE.MeshStandardMaterial({ color: 0x222222 });
  const rnd = TX.mulberry(2026);

  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const ch = grid[r][c];
    if (ch === 'D') {
      const alongX = cellAt(c - 1, r) === '#' && cellAt(c + 1, r) === '#';   // panel spans x
      const pivot = new THREE.Group();
      const panel = new THREE.Mesh(
        alongX ? new THREE.BoxGeometry(CS - 0.06, WH - 0.12, 0.18) : new THREE.BoxGeometry(0.18, WH - 0.12, CS - 0.06), doorMat);
      panel.castShadow = true; panel.receiveShadow = true;
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), brass);
      if (alongX) {
        pivot.position.set(c * CS, (WH - 0.12) / 2, cz(r));
        panel.position.set(CS / 2, 0, 0); knob.position.set(CS - 0.5, -0.1, 0.12);
      } else {
        pivot.position.set(cx(c), (WH - 0.12) / 2, r * CS);
        panel.position.set(0, 0, CS / 2); knob.position.set(0.12, -0.1, CS - 0.5);
      }
      panel.add(knob); knob.position.sub(panel.position);
      pivot.add(panel); scene.add(pivot);
      doors.set(`${c},${r}`, { c, r, pivot, alongX, open: 0, target: 0, solid: true });
    }
    if (ch === 'L') {
      const x = cx(c), z = cz(r);
      const bulb = new THREE.Mesh(lampGeo, lampMat); bulb.position.set(x, WH - 0.85, z);
      const chain = new THREE.Mesh(chainGeo, chainMat); chain.position.set(x, WH - 0.45, z);
      let light, base;
      if (GAME) { light = new THREE.PointLight(0xffa04a, 90, 22, 2); base = 90; }
      else {
        // room: a tight, hard-edged cone of warm light straight down (a pool of light, then black)
        light = new THREE.SpotLight(0xffa850, 170, 15, 0.7, 0.08, 2); base = 170;
        light.target.position.set(x, 0, z); scene.add(light.target);
      }
      light.position.set(x, WH - 0.95, z);
      scene.add(bulb, chain, light);
      flickerLamps.push({ light, bulb, base, seed: rnd() * 100 });
    }
    if (ch === 'E') {
      const g = new THREE.Group();
      const iron = new THREE.MeshStandardMaterial({ color: 0x1a1a1c, metalness: 0.7, roughness: 0.5 });
      for (let i = 0; i < 9; i++) {
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, WH, 8), iron);
        bar.position.set(0, WH / 2, -CS / 2 + 0.3 + i * ((CS - 0.6) / 8)); bar.castShadow = true; g.add(bar);
      }
      for (const y of [0.5, 1.7, 2.9]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, CS), iron); rail.position.set(0, y, 0); g.add(rail);
      }
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff2a1a }));
      lamp.position.set(-0.3, WH - 0.35, 0); g.add(lamp);
      const lampLight = new THREE.PointLight(0xff2a1a, 12, 9, 2); lampLight.position.set(-0.6, WH - 0.4, 0); g.add(lampLight);
      g.position.set(c * CS + 0.3, 0, cz(r));
      scene.add(g);
      gate = { group: g, lamp, lampLight, c, r, open: 0, target: 0, unlocked: false };
    }
  }

  // props: crates in some corners, bookshelves along some walls
  const crateMat = new THREE.MeshStandardMaterial({ map: TX.crateTexture(), roughness: 0.9 });
  const shelfMat = new THREE.MeshStandardMaterial({ map: TX.bookshelfTexture(), roughness: 0.85 });
  const R = TX.mulberry(404);
  const special = new Set('SKBHMLDE'.split(''));
  const isOpen = (c, r) => cellAt(c, r) !== '#';
  for (let r = 1; r < ROWS - 1; r++) for (let c = 1; c < COLS - 1; c++) {
    if (MAP[r][c] !== '.') continue;
    // avoid cells beside doors / lamps / special spots
    let near = false;
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (special.has(MAP[r + dr]?.[c + dc] ?? '#') && MAP[r + dr][c + dc] !== '.') near = true;
    if (near) continue;
    const wN = !isOpen(c, r - 1), wS = !isOpen(c, r + 1), wW = !isOpen(c - 1, r), wE = !isOpen(c + 1, r);
    const walls = wN + wS + wW + wE;
    const x0 = c * CS, z0 = r * CS;
    if (walls === 2 && (wN !== wS) && (wW !== wE) && R() < 0.55) {
      // corner crate
      const s = 1.0 + R() * 0.35;
      const px = wW ? x0 + s / 2 : x0 + CS - s / 2, pz = wN ? z0 + s / 2 : z0 + CS - s / 2;
      const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), crateMat);
      m.position.set(px, s / 2, pz); m.rotation.y = (R() - .5) * 0.3; m.castShadow = true; m.receiveShadow = true;
      scene.add(m); furn.push(m);
      props.push({ x0: px - s / 2, z0: pz - s / 2, x1: px + s / 2, z1: pz + s / 2 });
      if (R() < 0.6) {
        const s2 = s * 0.6; const m2 = new THREE.Mesh(new THREE.BoxGeometry(s2, s2, s2), crateMat);
        m2.position.set(px, s + s2 / 2, pz); m2.rotation.y = R(); m2.castShadow = true; scene.add(m2); furn.push(m2);
      }
    } else if (walls === 1 && R() < 0.35) {
      // bookshelf flush with the single wall
      const wid = 2.6, dep = 0.55, ht = 2.5;
      let px = cx(c), pz = cz(r), rot = 0;
      if (wN) { pz = z0 + dep / 2; } else if (wS) { pz = z0 + CS - dep / 2; rot = Math.PI; }
      else if (wW) { px = x0 + dep / 2; rot = Math.PI / 2; } else { px = x0 + CS - dep / 2; rot = -Math.PI / 2; }
      const m = new THREE.Mesh(new THREE.BoxGeometry(wid, ht, dep), shelfMat);
      m.position.set(px, ht / 2, pz); m.rotation.y = rot; m.castShadow = true; m.receiveShadow = true;
      scene.add(m); furn.push(m);
      const horiz = (wN || wS);
      props.push(horiz ? { x0: px - wid / 2, z0: pz - dep / 2, x1: px + wid / 2, z1: pz + dep / 2 }
                       : { x0: px - dep / 2, z0: pz - wid / 2, x1: px + dep / 2, z1: pz + wid / 2 });
    }
  }
}



// ---------------------------------------------------------------- sudden blackouts
// Now and then the mains die: the bulb, statue uplight, tubes and the glow behind the fog all cut at once.
// What's left: the red emergency strobes, the candle and lantern (guttering), the moon (behind cloud) and your flashlight.
let powerF = 1, powerQuiet = false;
const power = { state: 'on', next: params.has('blackout') ? 2 : 22 + Math.random() * 14, dur: 0, seq: null, si: 0, st: 0, surge: 0, after: 0, phPrev: 0 };
const POWER_RESTORE = [[0.35, 0.06], [0, 0.35], [1.3, 0.25]];
function updatePower(dt) {
  const ph = (strobeT % 0.833) / 0.833, wrapped = ph < power.phPrev; power.phPrev = ph;
  if (power.state === 'on') {
    power.next -= dt; if (power.after > 0) power.after -= dt;
    if (power.surge > 0) { power.surge = Math.max(0, power.surge - dt * 2.2); }
    powerF = 1 + power.surge;
    // cut exactly as a strobe bank lights, so the cut and the strobe count as one flash
    if (power.next <= 0 && (wrapped || !strobeOn)) {
      power.state = 'out'; power.dur = Math.random() < 0.2 ? 10 + Math.random() * 4 : 3 + Math.random() * 5; powerF = 0;
      AU.powerDown(); for (const f of flames) f.gut = 0.45 + Math.random() * 0.4;
    }
  } else if (power.state === 'out') {
    power.dur -= dt; powerF = 0;
    if (power.dur <= 0) {
      if (strobeOn) { power.state = 'restore'; power.seq = POWER_RESTORE; power.si = 0; power.st = 0; powerF = power.seq[0][0]; }
      else { power.state = 'on'; powerF = 1; power.surge = 0.3; power.next = 40 + Math.random() * 50; }
      AU.powerUp();
    }
  } else {                                           // 'restore': a short stuttering power-up
    power.st += dt;
    while (power.state === 'restore' && power.st >= power.seq[power.si][1]) {
      power.st -= power.seq[power.si][1]; power.si++;
      if (power.si >= power.seq.length) { power.state = 'on'; power.surge = 0.3; power.after = 0.6; power.next = 40 + Math.random() * 50; powerF = 1.3; break; }
    }
    if (power.state === 'restore') powerF = power.seq[power.si][0];
  }
  // the strobes keep running as emergency lights, but go quiet for a second before the mains return and while they stutter back
  powerQuiet = strobeOn && ((power.state === 'out' && power.dur < 1.0) || power.state === 'restore' || (power.state === 'on' && power.after > 0));
}


// ---------------------------------------------------------------- colour + post-processing (see fx.js)
let dress = null;           // environment layer (dress.js): mist, rain, mirrors, doors, wings...
let fx = null, fxDanger = 0, fxBlood = 0;
const FX_KEY = 'rnn_fx_v1';
function loadFxPrefs() { try { return JSON.parse(localStorage.getItem(FX_KEY) || '{}') || {}; } catch (e) { return {}; } }
function saveFxPrefs() { try { localStorage.setItem(FX_KEY, JSON.stringify(Object.assign({}, fx ? fx.enabled : {}, { _all: fx ? fx.active : true }))); } catch (e) { /* storage may be unavailable */ } }
function setupFx() {
  if (params.has('nofx')) return;
  try {
    fx = createFX({ renderer, scene, camera, low: isTouch });
    const p = loadFxPrefs();
    for (const [k] of FX_LIST) if (p[k] === false) fx.set(k, false);
    if (p._all === false) fx.active = false;
    for (const k of (params.get('fxoff') || '').split(',')) if (k) fx.set(k, false);
    const dev = renderer.backend && renderer.backend.device;                  // a shader the GPU rejects must never leave you with a black screen
    if (dev && dev.addEventListener) dev.addEventListener('uncapturederror', ev => { console.warn('GPU error; post-processing off', ev.error && ev.error.message); fx = null; applyFxUi(); });
  } catch (e) { console.warn('post-processing unavailable', e); fx = null; }
  buildFxPanel(); applyFxUi();
}
function applyFxUi() {
  const on = !!(fx && fx.active);
  el.grain.style.display = on && fx.enabled.grain ? 'none' : '';              // the CSS grain would double the shader's
  const box = $('fxpanel'); if (box) box.classList.toggle('hidden', !fx);
}
function buildFxPanel() {
  const host = $('fxlist'); if (!host || !fx) return;
  host.innerHTML = '';
  const mk = (key, label, checked, onchange) => {
    const l = document.createElement('label'); const i = document.createElement('input'); i.type = 'checkbox'; i.checked = checked; i.addEventListener('change', () => onchange(i.checked));
    l.append(i, ' ' + label); host.appendChild(l); return i;
  };
  mk('_all', 'All effects (K)', fx.active, v => { fx.active = v; applyFxUi(); saveFxPrefs(); });
  for (const [k, label] of FX_LIST) mk(k, label, fx.enabled[k] !== false, v => { fx.set(k, v); applyFxUi(); saveFxPrefs(); });
}
function toggleFx() {
  if (!fx) return; fx.active = !fx.active; applyFxUi(); saveFxPrefs(); toast(fx.active ? 'Filters on.' : 'Filters off.', 2);
  const c = document.querySelector('#fxlist input'); if (c) c.checked = fx.active;
}
// how much danger is the player in? it drives the screen distortion, and slowly stains the lens with blood
function updateFx(dt) {
  if (!fx) return;
  let target = 0;
  if (GAME) { for (const e of enemies) target = Math.max(target, 1 - Math.min(1, Math.hypot(e.pos.x - player.pos.x, e.pos.z - player.pos.z) / 14)); }
  else {
    for (const p of phantoms) target = Math.max(target, 1 - Math.min(1, Math.hypot(p.g.position.x - player.pos.x, p.g.position.z - player.pos.z) / 8));
    for (const f of sils) target = Math.max(target, 0.85 * (1 - Math.min(1, Math.hypot(f.position.x - player.pos.x, f.position.z - player.pos.z) / 6)));
    for (const P of shadowProxies) if (P.kind === 'statue') target = Math.max(target, 0.7 * P.off / 2.2);
    if (power.state === 'out') target = Math.max(target, 0.6);
    if (dress) target = Math.max(target, dress.danger);
  }
  if (params.has('danger')) target = parseFloat(params.get('danger')) || 0;
  fxDanger += (target - fxDanger) * Math.min(1, dt * (target > fxDanger ? 1.6 : 0.5));
  fxBlood = Math.max(0, Math.min(0.9, fxBlood + (fxDanger > 0.75 ? (fxDanger - 0.7) * 0.05 : -0.012) * dt));
  if (params.has('blood')) fxBlood = parseFloat(params.get('blood')) || 0.6;
  fx.update(dt, fxDanger, fxBlood);
}
function drawScene() {
  if (fx && fx.active) { try { fx.render(); return; } catch (e) { console.warn('post-processing failed; falling back', e); fx = null; applyFxUi(); } }
  renderer.render(scene, camera);
}

// ---------------------------------------------------------------- the flickering bulb
const flk = { t: 0, next: 2.5, burst: 0, stutter: 0, lvl: 1, dark: 0, level: 1 };

// Lights that fail as you approach: dim and tense up as you close in, sputter and die when you get near,
// stay dead while you linger, then crackle back to life once you've backed away.
function proximityFail(fx, dist, dt, dieR, reviveR) {
  let m = 1;
  switch (fx.state) {
    case 'on':
      m = dist < dieR * 1.9 ? Math.max(0.5, Math.min(1, 0.5 + 0.5 * (dist - dieR) / (dieR * 0.9))) : 1;
      if (dist < dieR) { fx.state = 'failing'; fx.t = 0.5 + Math.random() * 0.7; AU.zap(); }
      break;
    case 'failing':
      fx.t -= dt; m = Math.random() < 0.5 ? 0 : 0.25 + Math.random() * 0.9;
      if (fx.t <= 0) fx.state = 'dead';
      break;
    case 'dead':
      m = 0;
      if (dist > reviveR) { fx.state = 'reviving'; fx.t = 1 + Math.random() * 1.6; }
      break;
    case 'reviving':
      fx.t -= dt; m = (fx.t < 0.8 && Math.random() < 0.55) ? 0.2 + Math.random() * 0.8 : 0;
      if (dist < dieR) fx.state = 'dead';
      else if (fx.t <= 0) { fx.state = 'on'; AU.click(); }
      break;
  }
  return m;
}

function updateRoomBulb(dt) {
  if (!roomBulb) return;
  flk.t += dt;
  if (flk.dark > 0) {                       // full blackout: the bulb is dead for a moment
    flk.dark -= dt; flk.level = 0;
    if (flk.dark <= 0) { flk.burst = 0.3 + Math.random() * 0.5; }   // it sputters back on
  } else if (flk.burst > 0) {               // violent stutter
    flk.burst -= dt; flk.stutter -= dt;
    if (flk.stutter <= 0) { flk.stutter = 0.025 + Math.random() * 0.09; flk.lvl = Math.random() < 0.5 ? Math.random() * 0.08 : 0.5 + Math.random() * 0.8; }
    flk.level = flk.lvl;
    if (flk.burst <= 0 && Math.random() < 0.22) flk.dark = 0.5 + Math.random() * 1.4;
  } else {                                  // idle: unsteady, buzzing glow with random dips
    flk.next -= dt;
    flk.level = 0.8 + 0.13 * Math.sin(flk.t * 41) * Math.sin(flk.t * 9.7) + (Math.random() - 0.5) * 0.07 - (Math.sin(flk.t * 0.9) > 0.92 ? 0.35 : 0);
    if (flk.next <= 0) { flk.burst = 0.25 + Math.random() * 1.2; flk.next = 2 + Math.random() * 6; }
  }
  const base = Math.max(0, flk.level) * powerF;
  const v = base * proximityFail(roomBulb.fx, Math.hypot(player.pos.x - roomBulb.x, player.pos.z - roomBulb.z), dt, 9, 15);
  roomBulb.light.intensity = roomBulb.base * v;
  { const k = Math.min(1, Math.max(0, (v - 0.15) / 0.65)), s2 = k * k * (3 - 2 * k);   // sodium orange when strong, sickly olive-green as it sags
    const r = 0.72 + 0.28 * s2, g = 0.78 - 0.28 * s2, b = 0.22 - 0.14 * s2;
    roomBulb.light.color.setRGB(r, g, b); roomBulb.bulb.material.color.setRGB(Math.max(0.03, v * r * 1.15), Math.max(0.03, v * g * 1.15), Math.max(0.02, v * b * 1.15)); }
  // dark edges that swallow the frame: they breathe slowly and rush inward whenever the bulb dies down
  const inner = Math.max(2, (0.17 + Math.sin(flk.t * 0.55) * 0.035 - (1 - Math.min(1, v)) * 0.15) * 100);
  const q = Math.round(inner * 2) / 2;
  if (q !== flk.vig) {
    flk.vig = q;
    el.vignette.style.background = `radial-gradient(ellipse at center, rgba(0,0,0,0) ${q}%, rgba(0,0,0,.55) ${q + 22}%, rgba(0,0,0,.97) ${q + 46}%, #000 ${q + 58}%)`;
  }
  if (statueLight) {
    const vs = base * proximityFail(statueLight.fx, Math.hypot(player.pos.x - statueLight.x, player.pos.z - statueLight.z), dt, 6.5, 12);
    statueLight.light.intensity = statueLight.base * vs;
    statueLight.lens.material.color.setRGB(Math.max(0.02, vs * 0.86), Math.max(0.025, vs * 0.9), Math.max(0.03, vs));
  }
  AU.setHum(v);
}



// ---------------------------------------------------------------- moonlight through blinds and a broken window
let backlit = null;
const moons = [];
function buildMoonlight() {
  const low = isTouch;                                    // lighter shadows on phones
  const shaftTex = TX.shaftTexture();
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x1c130d, roughness: 0.9 });
  const defs = [
    // kind, wall side (-1 west, +1 east), z along the wall, target (x, z) the beam falls towards
    { kind: 'blinds', side: -1, z: 14, tx: 15.5, tz: 17.5, seed: 3 },
    { kind: 'broken', side: -1, z: 34, tx: 15.0, tz: 29.5, seed: 8 },
    { kind: 'ragged', side: 1, z: 24, tx: 32.5, tz: 27.5, seed: 5 },
  ];
  const WINW = 2.3, WINH = 1.9, CY = 1.95;
  const dustPos = [];
  for (const d of defs) {
    const wx = d.side < 0 ? 4.0 : 44.0, inward = -d.side;       // inward = +1 for the west wall, -1 for the east
    // window as seen on the wall
    const view = new THREE.Mesh(new THREE.PlaneGeometry(WINW, WINH), new THREE.MeshBasicMaterial({ map: TX.windowViewTexture(d.kind, d.seed), fog: false }));
    view.position.set(wx + inward * 0.02, CY, d.z); view.rotation.y = inward > 0 ? Math.PI / 2 : -Math.PI / 2; scene.add(view);
    const fw = 0.12;
    for (const [w, h, ox, oy] of [[WINW + fw * 2, fw, 0, WINH / 2 + fw / 2], [WINW + fw * 2, fw, 0, -WINH / 2 - fw / 2], [fw, WINH, -WINW / 2 - fw / 2, 0], [fw, WINH, WINW / 2 + fw / 2, 0], [fw, WINH, 0, 0]]) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.1, h, w), frameMat);
      f.position.set(wx + inward * 0.05, CY + oy, d.z + ox); scene.add(f);
    }
    const sill = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, WINW + 0.5), frameMat); sill.position.set(wx + inward * 0.15, CY - WINH / 2 - 0.12, d.z); scene.add(sill);

    // the light itself: a cold spot at the window, with a blinds / shards pattern projected through it
    const pos = new THREE.Vector3(wx + inward * 0.4, CY, d.z), tgt = new THREE.Vector3(d.tx, 0, d.tz);
    const light = new THREE.SpotLight(0x9bb4ff, 650, 40, 0.5, 0.05, 1.6);
    light.position.copy(pos); light.target.position.copy(tgt); light.map = TX.moonGoboTexture(d.kind, d.seed);
    light.castShadow = true; light.shadow.mapSize.set(low ? 256 : 512, low ? 256 : 512);
    light.shadow.camera.near = 0.3; light.shadow.camera.far = 40; light.shadow.bias = -0.0006;
    scene.add(light, light.target);

    // faint sheets of light in the dusty air, one per gap between slats (irregular for the broken window)
    const dir = tgt.clone().sub(pos).normalize(), up = new THREE.Vector3(0, 1, 0);
    const u = new THREE.Vector3().crossVectors(up, dir).normalize(), n = new THREE.Vector3().crossVectors(u, dir).normalize();
    const R = TX.mulberry(d.seed * 31 + 7), basis = new THREE.Matrix4().makeBasis(u, dir, n);
    const sheets = d.kind === 'broken' ? 5 : 7, L = 12;
    for (let k = 0; k < sheets; k++) {
      const yo = d.kind === 'broken' ? (R() - 0.5) * WINH * 0.9 : -WINH * 0.42 + k * (WINH * 0.84 / (sheets - 1));
      if (d.kind === 'ragged' && (k === 2 || k === 4)) continue;
      const w0 = (d.kind === 'broken' ? 0.6 + R() * 1.4 : WINW * 0.95), w1 = w0 + 2.4 + R();
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute([-w0 / 2, 0, 0, w0 / 2, 0, 0, -w1 / 2, L, 0, w1 / 2, L, 0], 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 1, 1], 2));
      geo.setIndex([0, 1, 2, 1, 3, 2]);
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: shaftTex, color: 0x8fb0ff, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      m.quaternion.setFromRotationMatrix(basis);
      m.position.copy(pos).add(new THREE.Vector3(0, yo, 0));
      scene.add(m);
    }
    // dust motes drifting inside the beam
    for (let i = 0; i < 26; i++) {
      const t = R() * 0.9, lat = (R() - 0.5) * (WINW + 3 * t), hgt = (R() - 0.5) * WINH * (0.6 + t);
      dustPos.push(pos.x + dir.x * t * L + u.x * lat, pos.y + dir.y * t * L + hgt, pos.z + dir.z * t * L + u.z * lat);
    }
    moons.push({ light, base: 650, phase: d.seed * 1.7 });
  }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xcfe0ff, size: 0.045, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  scene.add(dust);
  moons.dust = { points: dust, base: Float32Array.from(dustPos) };
}
function updateMoonlight(dt) {
  const t = player.time;
  const moonDim = 1 - 0.55 * (1 - Math.min(1, powerF));          // cloud over the moon while the power is out
  for (const m of moons) m.light.intensity = m.base * moonDim * (0.86 + 0.14 * Math.sin(t * 0.25 + m.phase) * Math.sin(t * 0.11 + m.phase * 2));   // clouds drifting past the moon
  const d = moons.dust; if (!d) return;
  const pos = d.points.geometry.attributes.position, b = d.base;
  for (let i = 0; i < b.length; i += 3) {
    const ph = i * 0.37;
    pos.array[i] = b[i] + Math.sin(t * 0.3 + ph) * 0.18;
    pos.array[i + 1] = b[i + 1] + Math.sin(t * 0.22 + ph * 1.3) * 0.12 - ((t * 0.02 + ph) % 0.4) * 0.15;
    pos.array[i + 2] = b[i + 2] + Math.cos(t * 0.27 + ph) * 0.18;
  }
  pos.needsUpdate = true;
}


// ---------------------------------------------------------------- silhouettes against backlit fog
const fogLayers = [], sils = [];
function makeSilhouette(h, style, R, mat0) {
  const mat = mat0 || new THREE.MeshBasicMaterial({ color: 0x000000 });
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const add = (geo, x, y, z, parent = body) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
  if (style === 'robed') {                       // tall tapering robe, narrow hood
    add(new THREE.CylinderGeometry(0.1, 0.36, h * 0.78, 9), 0, h * 0.39, 0);
    const hood = add(new THREE.ConeGeometry(0.17, 0.62, 8), 0, h * 0.78 + 0.2, 0.02); hood.scale.z = 0.8;
    for (const sd of [-1, 1]) { const a = add(new THREE.CylinderGeometry(0.025, 0.05, h * 0.62, 5), sd * 0.2, h * 0.5, 0.05); a.rotation.z = sd * 0.07; }
  } else if (style === 'stick') {                // too tall, too thin, arms nearly touching the floor
    add(new THREE.CylinderGeometry(0.07, 0.11, h * 0.62, 6), 0, h * 0.69, 0);
    for (const sd of [-1, 1]) add(new THREE.CylinderGeometry(0.035, 0.045, h * 0.58, 5), sd * 0.1, h * 0.29, 0);
    const head = add(new THREE.SphereGeometry(0.12, 8, 8), 0, h * 1.0 + 0.1, 0.03); head.scale.set(0.8, 1.9, 0.9);
    for (const sd of [-1, 1]) { const a = add(new THREE.CylinderGeometry(0.02, 0.03, h * 0.8, 5), sd * 0.2, h * 0.62, 0.03); a.rotation.z = sd * 0.12; }
  } else if (style === 'antler') {               // robed, with a branching crown
    add(new THREE.CylinderGeometry(0.12, 0.3, h * 0.72, 8), 0, h * 0.36, 0);
    const head = add(new THREE.SphereGeometry(0.14, 8, 8), 0, h * 0.78, 0.02); head.scale.set(0.8, 1.3, 0.9);
    for (const sd of [-1, 1]) {
      const b = add(new THREE.CylinderGeometry(0.008, 0.025, 0.7, 4), sd * 0.16, h * 0.78 + 0.36, 0); b.rotation.z = -sd * 0.55;
      const c = add(new THREE.CylinderGeometry(0.006, 0.018, 0.45, 4), sd * 0.34, h * 0.78 + 0.55, 0); c.rotation.z = -sd * 0.15;
      const d = add(new THREE.CylinderGeometry(0.006, 0.016, 0.36, 4), sd * 0.27, h * 0.78 + 0.28, 0); d.rotation.z = -sd * 1.0;
      const a = add(new THREE.CylinderGeometry(0.025, 0.05, h * 0.6, 5), sd * 0.24, h * 0.46, 0.04); a.rotation.z = sd * 0.1;
    }
  } else {                                       // 'hunched': bent far forward, arms trailing
    body.rotation.x = 0.42;
    add(new THREE.CylinderGeometry(0.09, 0.28, h * 0.74, 8), 0, h * 0.37, 0);
    const head = add(new THREE.SphereGeometry(0.13, 8, 8), 0, h * 0.78, 0.04); head.scale.set(0.85, 1.4, 1);
    for (const sd of [-1, 1]) { const a = add(new THREE.CylinderGeometry(0.025, 0.04, h * 0.7, 5), sd * 0.22, h * 0.42, 0.06); a.rotation.z = sd * 0.05; }
  }
  g.userData = { body, ph: R() * 6.28, sp: 0.25 + R() * 0.25 };
  return g;
}
function buildBacklitFog() {
  const mid = (COLS * CS) / 2, wallZ = CS + 0.06;          // north wall inner face is at z = CS (4)
  // the source: a hazy bright opening in the north wall, plus a weak cold light that spills across the floor
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(22, 3.2), new THREE.MeshBasicMaterial({ map: TX.glowPanelTexture(), opacity: 0.8, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  glow.position.set(mid, 1.7, wallZ); scene.add(glow);
  const spill = new THREE.PointLight(0xc8d8f0, 150, 30, 2); spill.position.set(mid, 1.6, wallZ + 1.8); scene.add(spill);
  backlit = { glow, spill, baseSpill: 150 };

  // figures standing in the haze, at different depths (all dead still apart from a slow sway)
  const R = TX.mulberry(2077);
  const defs = [
    [17.5, 12.2, 2.7, 'robed'], [23.0, 14.0, 3.15, 'stick'], [29.5, 12.8, 2.5, 'antler'],
    [20.0, 18.0, 2.35, 'hunched'], [27.5, 20.0, 2.9, 'robed'], [32.5, 17.0, 3.3, 'stick'],
  ];
  for (const [x, z, h, style] of defs) {
    const f = makeSilhouette(h, style, R); f.position.set(x, 0, z); f.rotation.y = (R() - 0.5) * 0.5; scene.add(f); sils.push(f);
    props.push({ x0: x - 0.4, z0: z - 0.4, x1: x + 0.4, z1: z + 0.4, keep: true });
  }
  // haze sheets between the light and the player, interleaved with the figures so far ones wash out
  const zs = [5.2, 8.8, 11.0, 13.2, 15.4, 17.0, 19.0, 21.5];
  zs.forEach((z, i) => {
    const mat = new THREE.MeshBasicMaterial({ map: TX.fogLayerTexture(40 + i), transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(30, 3.3), mat); m.position.set(mid, 1.7, z); scene.add(m);
    fogLayers.push({ m, mat, z, base: 0.21 - i * 0.012, drift: (i % 2 ? 1 : -1) * (0.004 + 0.0015 * i), off: i * 0.31 });
  });
  // low ground mist, visible from every direction
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), new THREE.MeshBasicMaterial({ map: TX.fogLayerTexture(70 + i), transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(mid, 0.25 + i * 0.35, 20); scene.add(m);
    fogLayers.push({ m, mat: m.material, ground: true, drift: 0.003 * (i + 1) * (i % 2 ? 1 : -1), off: i * 0.4 });
  }
}
const _bv = new THREE.Vector3();
function updateBacklitFog(dt) {
  const t = player.time, cam = camera.position;
  const breathe = 0.9 + 0.1 * Math.sin(t * 0.35);
  for (const L of fogLayers) {
    L.off += L.drift * dt; L.mat.map.offset.x = L.off;
    if (L.ground) { L.mat.opacity = 0.05 * breathe * Math.min(1, powerF); continue; }
    _bv.subVectors(L.m.position, cam);
    const dist = Math.max(_bv.length(), 0.001), facing = Math.abs(_bv.z) / dist;    // edge-on sheets fade out
    const near = Math.min(1, Math.max(0, (dist - 0.8) / 3.2));                      // so you never see a flat card up close
    L.mat.opacity = L.base * breathe * Math.pow(facing, 0.8) * near * Math.min(1, powerF);
  }
  for (const f of sils) {
    const u = f.userData; f.userData.body.rotation.z = Math.sin(t * u.sp + u.ph) * 0.018;
  }
  backlit.spill.intensity = backlit.baseSpill * breathe * Math.min(1.3, powerF);
  backlit.glow.material.opacity = 0.8 * Math.min(1.2, powerF);
}


// ---------------------------------------------------------------- shadows that move with no source
// Invisible figures (they draw nothing, but still cast shadows) pace the room. Every shadow-casting light
// in the room throws their shadows, so you see them slide across walls and floor with nothing there to cast them.
const phantoms = []; let phantomDark = false;
function buildPhantoms() {
  const show = params.has('showphantoms');                // debug: reveal them as magenta figures
  const mat = show ? new THREE.MeshBasicMaterial({ color: 0xff2aff }) : new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  const R = TX.mulberry(555), mid = (COLS * CS) / 2;
  const ring = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, r = 7.5 + (i % 2) * 1.5; ring.push([mid + Math.cos(a) * r, mid + Math.sin(a) * r]); }
  const defs = [
    { h: 2.9, style: 'stick', wp: ring, speed: 0.55, pause: [2, 6] },                                   // circles the bulb
    { h: 2.4, style: 'hunched', wp: [[12, 36], [36, 36], [36, 30], [14, 30]], speed: 0.7, pause: [3, 9] },  // paces the south half
    { h: 2.7, style: 'robed', wp: [[5.7, 27], [5.7, 40]], speed: 0.45, pause: [1, 4], start: [5.7, 30] },     // slides past the broken window
    { h: 2.8, style: 'antler', wp: [[42.3, 19], [42.3, 29]], speed: 0.4, pause: [2, 5], start: [42.3, 24] }, // slides past the ragged blinds
  ];
  for (const d of defs) {
    const g = makeSilhouette(d.h, d.style, R, mat);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
    const st = d.start || d.wp[0]; g.position.set(st[0], 0, st[1]); scene.add(g);
    phantoms.push({ g, wp: d.wp, i: d.start ? 1 : 1, speed: d.speed, pause: d.pause, wait: R() * 3 });
  }
}
function advancePhantom(p, d) {
  while (d > 0) {
    const t = p.wp[p.i % p.wp.length], dx = t[0] - p.g.position.x, dz = t[1] - p.g.position.z, dist = Math.hypot(dx, dz);
    if (dist > 0.01) p.g.rotation.y = Math.atan2(dx, dz);
    if (dist <= d) { p.g.position.x = t[0]; p.g.position.z = t[1]; d -= dist; p.i = (p.i + 1) % p.wp.length; p.wait = p.pause[0] + Math.random() * (p.pause[1] - p.pause[0]); break; }
    p.g.position.x += dx / dist * d; p.g.position.z += dz / dist * d; d = 0;
  }
}
function updatePhantoms(dt) {
  const dark = !!roomBulb && roomBulb.light.intensity < roomBulb.base * 0.12, edge = dark && !phantomDark; phantomDark = dark;
  for (const p of phantoms) {
    if (edge && Math.random() < 0.7) advancePhantom(p, 1.5 + Math.random() * 2.5);   // when the bulb blacks out, they move while you can't see
    if (p.wait > 0) { p.wait -= dt; continue; }
    advancePhantom(p, p.speed * dt);
  }
}


// ---------------------------------------------------------------- candle + swinging lantern (dancing shadows)
const flames = [];           // { light, base, ph, kind, ... }
let lanternPivot = null;
function buildFlames() {
  const low = isTouch, dot = TX.softDotTexture();
  // in the empty room the lantern's cage and chain are invisible but still cast the swinging lattice of shadows
  const iron = params.has('props') ? new THREE.MeshStandardMaterial({ color: 0x0b0a09, roughness: 0.6, metalness: 0.6 }) : new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  const glowMat = () => new THREE.SpriteMaterial({ map: dot, color: 0xffb060, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false });

  // --- the lantern: an iron cage on a chain from the ceiling. The bars cast a swinging lattice of shadows.
  const px = 12, pz = 36, chainLen = 1.15;
  const pivot = new THREE.Group(); pivot.position.set(px, WH, pz); scene.add(pivot);
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, chainLen, 4), iron); chain.position.y = -chainLen / 2; pivot.add(chain);
  const lan = new THREE.Group(); lan.position.y = -chainLen - 0.3; pivot.add(lan);
  const bar = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), iron); m.position.set(x, y, z); m.castShadow = true; lan.add(m); return m; };
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) bar(0.025, 0.5, 0.025, sx * 0.13, 0, sz * 0.13);               // corner posts
  for (const sx of [-1, 1]) for (const yy of [-0.12, 0.12]) { bar(0.02, 0.02, 0.26, sx * 0.13, yy, 0); bar(0.26, 0.02, 0.02, 0, yy, sx * 0.13); }   // rails
  bar(0.34, 0.035, 0.34, 0, -0.265, 0);                                                                                // base plate
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.16, 4), iron); roof.position.y = 0.33; roof.rotation.y = Math.PI / 4; roof.castShadow = true; lan.add(roof);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 10), iron); ring.position.y = 0.45; lan.add(ring);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.46, 0.24), new THREE.MeshBasicMaterial({ color: 0xff9a40, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); lan.add(glass); if (!params.has('props')) glass.visible = false;
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffd890, fog: false })); flame.scale.set(1, 1.9, 1); flame.position.y = -0.08; lan.add(flame);
  const halo = new THREE.Sprite(glowMat()); halo.scale.set(0.9, 0.9, 1); halo.position.y = -0.04; lan.add(halo);
  const ll = new THREE.PointLight(0xff9238, 190, 30, 2); ll.position.y = -0.06;
  ll.castShadow = true; ll.shadow.mapSize.set(low ? 256 : 512, low ? 256 : 512); ll.shadow.camera.near = 0.08; ll.shadow.camera.far = 30; ll.shadow.bias = -0.001;
  lan.add(ll);
  lanternPivot = { pivot, a: 0.0, v: 0.0, x: 0, z: 0, vx: 0, vz: 0, nextNudge: 3 };
  flames.push({ kind: 'lantern', light: ll, base: 190, ph: 1.3, halo, flame, glass, lan, gut: 0, nextGut: 6 });

  // --- the candle: a stub on a saucer on the floor
  const cx0 = 33.5, cz0 = 34.2, cg = new THREE.Group(); cg.position.set(cx0, 0, cz0); scene.add(cg);
  const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.085, 0.015, 14), new THREE.MeshStandardMaterial({ color: 0x6b6258, roughness: 0.7 })); saucer.position.y = 0.0075; saucer.receiveShadow = true; cg.add(saucer); furn.push(saucer);
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.14, 10), new THREE.MeshStandardMaterial({ color: 0xd8cdb4, roughness: 0.6 })); wax.position.y = 0.085; wax.castShadow = true; cg.add(wax); furn.push(wax);
  const cflame = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffe0a0, fog: false })); cflame.scale.set(1, 2.4, 1); cflame.position.y = 0.19; cg.add(cflame);
  const chalo = new THREE.Sprite(glowMat()); chalo.scale.set(0.38, 0.38, 1); chalo.position.y = 0.19; cg.add(chalo);
  const cl = new THREE.PointLight(0xff8a2e, 36, 16, 2); cl.position.set(0, 0.21, 0);
  cl.castShadow = true; cl.shadow.mapSize.set(low ? 256 : 512, low ? 256 : 512); cl.shadow.camera.near = 0.05; cl.shadow.camera.far = 16; cl.shadow.bias = -0.001;
  cg.add(cl);
  props.push({ x0: cx0 - 0.12, z0: cz0 - 0.12, x1: cx0 + 0.12, z1: cz0 + 0.12, keep: true });
  flames.push({ kind: 'candle', light: cl, base: 36, ph: 4.1, halo: chalo, flame: cflame, gut: 0, nextGut: 4, y0: 0.21 });
}
function updateFlames(dt) {
  const t = player.time;
  // the lantern: a damped pendulum, nudged by little draughts now and then, so the cage shadows keep swaying
  const L = lanternPivot;
  if (L) {
    L.nextNudge -= dt; if (L.nextNudge <= 0) { L.nextNudge = 2.5 + Math.random() * 5; L.vx += (Math.random() - 0.5) * 0.35; L.vz += (Math.random() - 0.5) * 0.35; }
    const k = 6.5, damp = 0.18;                       // k = g/length: period about 2.5 s
    L.vx += (-k * L.x - damp * L.vx) * dt; L.vz += (-k * L.z - damp * L.vz) * dt; L.x += L.vx * dt; L.z += L.vz * dt;
    L.pivot.rotation.set(L.z, 0, -L.x);
  }
  for (const f of flames) {
    f.nextGut -= dt;
    if (f.nextGut <= 0) { f.gut = 0.45; f.nextGut = (f.kind === 'candle' ? 4 : 7) + Math.random() * 9; }   // a draught makes the flame gutter
    f.gut = Math.max(0, f.gut - dt);
    const g = f.gut > 0 ? 1 - 0.65 * Math.sin((1 - f.gut / 0.45) * Math.PI) : 1;
    const n = 0.8 + 0.1 * Math.sin(t * 11.3 + f.ph) + 0.07 * Math.sin(t * 27.1 + f.ph * 2.2) + 0.05 * Math.sin(t * 5.1 + f.ph * 0.7) + (Math.random() - 0.5) * 0.05;
    const lv = n * g;
    f.light.intensity = f.base * lv;
    // the flame body wanders, so the light does too: this is what makes the shadows dance
    const jx = Math.sin(t * 9.7 + f.ph) * 0.5 + Math.sin(t * 23.0 + f.ph * 3) * 0.3, jz = Math.cos(t * 8.3 + f.ph * 1.7) * 0.5 + Math.sin(t * 19.0 + f.ph) * 0.3;
    const amp = f.kind === 'candle' ? 0.022 : 0.016;
    f.light.position.x = jx * amp; f.light.position.z = jz * amp;
    if (f.kind === 'candle') f.light.position.y = f.y0 + Math.sin(t * 13 + f.ph) * 0.006;
    f.flame.position.x = f.light.position.x; f.flame.position.z = f.light.position.z;
    f.flame.scale.y = (f.kind === 'candle' ? 2.4 : 1.9) * (0.82 + 0.3 * lv); f.flame.scale.x = f.flame.scale.z = 0.9 + 0.2 * (1 - lv);
    f.halo.material.opacity = Math.min(1, 0.35 + 0.65 * lv);
    if (f.glass) f.glass.material.opacity = 0.1 + 0.16 * lv;
  }
}


// ---------------------------------------------------------------- buzzing, flickering fluorescent tubes
// Three ceiling fixtures: one failing badly, one that mostly holds, one dead that keeps trying to start.
// Only one tube may be stuttering at a time, and the red strobes pause while it does, so flashes stay under 3 per second.
const tubes = []; let tubeClock = 0, tubeLock = 0, tubeHold = false, tubeSoundT = 0;
function buildTubes() {
  const dot = TX.softDotTexture();
  const hous = new THREE.MeshStandardMaterial({ color: 0x1d201e, roughness: 0.8, metalness: 0.3 });
  const defs = [{ x: 38, z: 12, mode: 'bad' }, { x: 38, z: 20, mode: 'steady' }, { x: 38, z: 28, mode: 'dead' }];
  for (const d of defs) {
    const g = new THREE.Group(); g.position.set(d.x, WH, d.z); scene.add(g);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 1.35), hous); box.position.y = -0.035; g.add(box);
    const mat = new THREE.MeshBasicMaterial({ color: 0x151815, fog: false });
    for (const sx of [-0.07, 0.07]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 8), mat); t.rotation.x = Math.PI / 2; t.position.set(sx, -0.105, 0); g.add(t); }
    const diff = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 1.2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    diff.rotation.x = Math.PI / 2; diff.position.y = -0.13; g.add(diff);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0x86e85a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false }));
    halo.scale.set(2.4, 2.4, 1); halo.position.y = -0.25; g.add(halo);
    const light = new THREE.PointLight(0x8ff06c, 0, 18, 2); light.position.y = -0.4; g.add(light);
    const T = { g, mat, diff, halo, light, mode: d.mode, base: 120, lvl: d.mode === 'dead' ? 0 : 1, raw: d.mode === 'dead' ? 0 : 1, seq: null, si: 0, st: 0, next: 2 + Math.random() * 6, x: d.x, z: d.z };
    tubes.push(T);
  }
}
const SEQ = {
  dip2: [[0.12, 0.07], [1, 0.4], [0.12, 0.06]],                                             // two quick dropouts, spaced out
  dip3: [[0.1, 0.07], [1, 0.4], [0.1, 0.07], [1, 0.4], [0.15, 0.06]],
  start: [[0.2, 0.08], [0, 0.3], [0.45, 0.07], [0, 0.32], [0.75, 0.1], [0, 0.36], [1, 0.2]],    // the stuttering warm-up of a starting tube
  tryDead: [[0.4, 0.07], [0, 0.4], [0.2, 0.06], [0, 0.05]],
};
function seqLen(q) { return q.reduce((a, b) => a + b[1], 0); }
function startSeq(T, key, finalLevel) {
  // the strobes go quiet for a full second first, so no window of one second ever holds more than 3 flashes
  const q = SEQ[key]; T.pending = q; T.delay = 1.0; T.final = finalLevel; tubeLock = tubeClock + 1.0 + seqLen(q) + 0.35;
}
function beginSeq(T) { const q = T.pending; T.pending = null; T.seq = q; T.si = 0; T.st = 0; T.raw = q[0][0]; tubeTick(T, 0.9); }
function tubeTick(T, v) {
  const dx = T.x - player.pos.x, dz = T.z - player.pos.z, d = Math.hypot(dx, dz);
  AU.tubeTick(v / (1 + (d / 7) * (d / 7)));
}
function updateTubes(dt) {
  tubeClock += dt;
  const flicker = strobeOn;                         // the same T / ?nostrobe / reduced-motion switch as the strobes
  tubeHold = flicker && tubeClock < tubeLock;
  let buzz = 0;
  for (const T of tubes) {
    if (powerF < 0.5) {                               // no mains: tubes are dark and silent, their sequences wait
      T.seq = null; T.pending = null; T.raw = T.mode === 'dead' ? 0 : 0.9; T.next = Math.max(T.next, 3 + Math.random() * 4);   // a stutter in progress is abandoned, not resumed
      T.lvl = 0; T.mat.color.setRGB(0.08, 0.09, 0.08); T.light.intensity = 0; T.halo.material.opacity = 0; T.diff.material.opacity = 0; continue;
    }
    if (!flicker) { T.seq = null; T.pending = null; T.raw = T.mode === 'dead' ? 0 : (T.mode === 'bad' ? 0.8 : 0.95); }
    else if (T.pending) { T.delay -= dt; if (T.delay <= 0) beginSeq(T); }
    else if (T.seq) {
      T.st += dt;
      while (T.seq && T.st >= T.seq[T.si][1]) {
        T.st -= T.seq[T.si][1]; T.si++;
        if (T.si >= T.seq.length) { T.seq = null; T.raw = T.final; T.next = (T.mode === 'bad' ? 4 : T.mode === 'steady' ? 22 : 14) + Math.random() * (T.mode === 'bad' ? 7 : 24); break; }
        const prev = T.raw; T.raw = T.seq[T.si][0]; if ((prev > 0.3) !== (T.raw > 0.3)) tubeTick(T, 0.6);
      }
    } else {
      T.next -= dt;
      if (T.next <= 0 && tubeClock >= tubeLock && extHold <= 0) {
        if (T.mode === 'dead') startSeq(T, 'tryDead', 0);
        else if (T.mode === 'bad' && Math.random() < 0.18) { T.final = 1; startSeq(T, 'start', 1); }
        else startSeq(T, T.mode === 'bad' && Math.random() < 0.5 ? 'dip3' : 'dip2', T.mode === 'bad' ? 0.88 : 0.97);
      } else if (T.next <= 0) T.next = 0.5;
      if (T.mode !== 'dead' && !T.seq) T.raw = (T.mode === 'bad' ? 0.88 : 0.97) + (Math.random() - 0.5) * (T.mode === 'bad' ? 0.1 : 0.03);   // ripple
    }
    // fluorescent phosphor: lights instantly, fades quickly
    T.lvl = T.raw > T.lvl ? T.raw : Math.max(T.raw, T.lvl - dt * 12);
    const v = T.lvl * Math.min(1.2, powerF);
    T.mat.color.setRGB(0.07 + 0.62 * v, 0.09 + 0.95 * v, 0.05 + 0.32 * v);
    T.light.intensity = T.base * v; T.halo.material.opacity = 0.85 * v; T.diff.material.opacity = 0.35 * v; T.diff.material.color.setRGB(0.55, 1.0, 0.45);
    if (T.mode === 'bad') { const y = Math.min(1, Math.max(0, 1 - v)); T.light.color.setRGB(0.55 + 0.4 * y, 0.94, 0.3 + 0.1 * y * 0 + 0.0); T.halo.material.color.copy(T.light.color); }   // the failing tube sours towards yellow as it dims
    const d = Math.hypot(T.x - player.pos.x, T.z - player.pos.z);
    buzz += v * (T.mode === 'bad' ? 1.1 : 1) / (1 + (d / 5) * (d / 5));
  }
  AU.setBuzz(buzz);
}


// ---------------------------------------------------------------- sickly light: sodium wall lamp + green exit sign
let sodium = null, exitSign = null;
function buildSickLights() {
  const dot = TX.softDotTexture(), iron = new THREE.MeshStandardMaterial({ color: 0x0d0c0b, roughness: 0.6, metalness: 0.6 });
  // sodium-vapour bulkhead lamp on the west wall: starts deep pink, warms to orange over several seconds, and now and then cycles off and warms up again
  const g = new THREE.Group(); g.position.set(4.12, 2.85, 24); scene.add(g);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.34), iron); back.position.x = 0.0; g.add(back);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff8a1e, fog: false }));
  dome.rotation.z = -Math.PI / 2; dome.position.x = 0.06; g.add(dome);
  for (let i = 0; i < 4; i++) { const bar = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.006, 4, 14), iron); bar.rotation.y = Math.PI / 2; bar.rotation.x = i * Math.PI / 4; bar.position.x = 0.06; g.add(bar); }
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0xff8a1e, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); halo.scale.set(2.2, 2.2, 1); halo.position.x = 0.25; g.add(halo);
  const sp = new THREE.SpotLight(0xff8a1e, 0, 28, 0.95, 0.7, 2); sp.position.set(4.5, 2.8, 24); sp.target.position.set(13, 0, 24); scene.add(sp, sp.target);
  sodium = { dome, halo, sp, warm: 1, cycleIn: 40 + Math.random() * 40, base: 340, ph: 2.2 };

  // a green emergency exit sign on the south wall, on its own battery (it stays lit in a blackout)
  const sg = new THREE.Group(); sg.position.set(24, 2.75, 43.9); sg.rotation.y = Math.PI; scene.add(sg);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.32, 0.08), iron); sg.add(frame);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.27), new THREE.MeshBasicMaterial({ map: TX.exitSignTexture(), fog: false })); face.position.z = 0.045; sg.add(face);
  const eh = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0x5dff7a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.55, fog: false })); eh.scale.set(2.0, 1.2, 1); eh.position.z = 0.2; sg.add(eh);
  const el2 = new THREE.PointLight(0x4dff6a, 30, 14, 2); el2.position.set(24, 2.45, 43.2); scene.add(el2);
  exitSign = { face, eh, light: el2, base: 30, ph: 0.7 };
}
function updateSickLights(dt) {
  const t = player.time;
  if (sodium) {
    const S = sodium, mains = powerF > 0.5;
    if (!mains) S.warm = 0;
    else {
      S.cycleIn -= dt;
      if (S.cycleIn <= 0) { S.warm = 0.08; S.cycleIn = 50 + Math.random() * 70; }          // the lamp cycles and starts to warm up again
      S.warm = Math.min(1, S.warm + dt / 9);
    }
    const w = S.warm, lv = mains ? (0.3 + 0.7 * w) * (0.94 + 0.06 * Math.sin(t * 2.1 + S.ph) * Math.sin(t * 0.7)) : 0;
    // cold start is a deep pink-red, mid warm-up orange, fully warm sodium amber
    const r = 1, g = 0.2 + 0.42 * w, b = 0.32 - 0.2 * w;
    S.sp.color.setRGB(r, g, b); S.sp.intensity = S.base * lv; S.dome.material.color.setRGB(r * lv + 0.03, g * lv + 0.02, b * lv + 0.02);
    S.halo.material.color.setRGB(r, g, b); S.halo.material.opacity = 0.75 * lv;
  }
  if (exitSign) {
    const E = exitSign, lv = 0.86 + 0.08 * Math.sin(t * 1.7 + E.ph) + (Math.sin(t * 0.23 + 1) > 0.97 ? -0.5 : 0);   // slightly unhealthy battery
    E.light.intensity = E.base * lv; E.eh.material.opacity = 0.55 * lv; E.face.material.color.setScalar(0.55 + 0.45 * lv);
  }
}


// ---------------------------------------------------------------- shadows that lag or act on their own
// Some objects stop casting their own shadow. An invisible copy casts it instead, and the copy does what it likes:
// your own shadow trails you by seconds (and sometimes stays behind), the statue's shadow turns to watch you and creeps
// closer whenever you look away, the chair's shadow circles it, and a few crates' shadows drift off.
const furn = [];            // every piece of furniture / prop in the room; hidden by default (add ?props to bring them back)
const crateList = []; let chairRef = null, statueRef = null;
const shadowProxies = []; const trail = [];
let proxyMat = null;
function proxyMaterial() {
  if (!proxyMat) proxyMat = params.has('showphantoms') ? new THREE.MeshBasicMaterial({ color: 0xff8800, wireframe: true }) : new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  return proxyMat;
}
function decouple(obj) {                                       // stop obj casting; return an invisible clone that casts instead
  obj.traverse(o => { if (o.isMesh) o.castShadow = false; });
  const p = obj.clone(true);
  p.traverse(o => { if (o.isMesh) { o.material = proxyMaterial(); o.castShadow = true; o.receiveShadow = false; } });
  scene.add(p); return p;
}
function buildShadowProxies() {
  const R = TX.mulberry(808);
  // your own shadow: a robed figure that walks your path about 1.6 s behind you
  const pg = makeSilhouette(1.85, 'robed', R, proxyMaterial());
  pg.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); pg.position.set(player.pos.x, 0, player.pos.z); scene.add(pg);
  shadowProxies.push({ kind: 'self', g: pg, delay: 1.6, frozen: 0, nextFreeze: 14 + R() * 10 });
  if (statueRef) { const p = decouple(statueRef); shadowProxies.push({ kind: 'statue', g: p, home: statueRef.position.clone(), off: 0, yaw: statueRef.rotation.y }); }
  if (chairRef) { const p = decouple(chairRef); shadowProxies.push({ kind: 'chair', g: p, home: chairRef.position.clone(), ph: 0.6 }); }
  crateList.slice(0, 3).forEach((c, i) => { const p = decouple(c); shadowProxies.push({ kind: 'crate', g: p, home: c.position.clone(), yaw0: c.rotation.y, r: 0.55 + 0.25 * i, w: 0.22 + 0.07 * i, ph: i * 2.1 }); });
}
function updateShadowProxies(dt) {
  const t = player.time;
  trail.push({ t, x: player.pos.x, z: player.pos.z, yaw: player.yaw }); while (trail.length > 2 && trail[1].t < t - 6) trail.shift();
  const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
  for (const P of shadowProxies) {
    const g = P.g;
    if (P.kind === 'self') {
      P.nextFreeze -= dt;
      if (P.nextFreeze <= 0) { P.frozen = 4 + Math.random() * 5; P.nextFreeze = 25 + Math.random() * 30; }   // it stops and lets you walk on
      if (P.frozen > 0) { P.frozen -= dt; continue; }
      let s = trail[0]; for (let i = trail.length - 1; i >= 0; i--) if (trail[i].t <= t - P.delay) { s = trail[i]; break; }
      const k = Math.min(1, dt * 5);
      g.position.x += (s.x - g.position.x) * k; g.position.z += (s.z - g.position.z) * k;
      let dy = s.yaw + Math.PI - g.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); g.rotation.y += dy * k;
    } else if (P.kind === 'statue') {
      const dx = player.pos.x - P.home.x, dz = player.pos.z - P.home.z, d = Math.hypot(dx, dz) || 1;
      const seen = (fx * -dx + fz * -dz) / d > 0.72;                             // is the player looking at the statue?
      P.off = Math.max(0, Math.min(2.2, P.off + (seen ? -1.2 : 0.18) * dt));
      const off = Math.min(P.off, Math.max(0, d - 3.0));                            // never creeps within 3 m of you
      g.position.set(P.home.x + dx / d * off, 0, P.home.z + dz / d * off);
      let ty = Math.atan2(dx, dz) - P.yaw; ty = Math.atan2(Math.sin(ty), Math.cos(ty));
      let dy = ty - (g.rotation.y - P.yaw); dy = Math.atan2(Math.sin(dy), Math.cos(dy));   // the head turns to follow you, slowly
      g.rotation.y += Math.max(-0.5 * dt, Math.min(0.5 * dt, dy));
    } else if (P.kind === 'chair') {
      const a = t * 0.17 + P.ph;                                                 // the chair's shadow circles the chair
      g.position.set(P.home.x + Math.cos(a) * 1.5, 0, P.home.z + Math.sin(a) * 1.5); g.rotation.y = -a + Math.PI * 0.5;
    } else if (P.kind === 'crate') {
      const a = t * P.w + P.ph;
      g.position.set(P.home.x + Math.cos(a) * P.r, P.home.y, P.home.z + Math.sin(a * 1.3) * P.r); g.rotation.y = P.yaw0 + Math.sin(t * 0.13 + P.ph) * 0.9;
    }
  }
}

// ---------------------------------------------------------------- emergency strobes
// Safety: two alternating banks, each flashing 1.2 Hz, so the room never flashes more than ~2.4 times a second
// (under the commonly used 3 flashes/second limit). Light is red only. T / Select toggles them; ?nostrobe disables them.
function buildStrobes() {
  const housingMat = new THREE.MeshStandardMaterial({ color: 0x18181a, metalness: 0.6, roughness: 0.5 });
  const defs = [
    ['A', 4.12, 2.7, 16, 30, 24, true],  ['A', 43.88, 2.7, 32, 18, 24, false],
    ['B', 36, 2.7, 4.12, 24, 26, false], ['B', 14, 2.7, 43.88, 24, 22, true],
  ];
  for (const [bank, x, y, z, tx, tz, shadow] of defs) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.12), housingMat); base.castShadow = false; g.add(base);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshBasicMaterial({ color: 0x300404 }));
    lens.position.set(x < 10 ? 0.12 : x > 40 ? -0.12 : 0, 0, z < 10 ? 0.12 : z > 40 ? -0.12 : 0);
    g.add(lens);
    if (Math.abs(x - 24) > Math.abs(z - 24)) base.rotation.y = Math.PI / 2;   // mount plate flush with the side wall
    scene.add(g);
    const light = new THREE.SpotLight(0xff1a0c, 0, 40, 0.62, 0.35, 2);
    light.position.set(x + (x < 10 ? 0.3 : x > 40 ? -0.3 : 0), y, z + (z < 10 ? 0.3 : z > 40 ? -0.3 : 0));
    light.target.position.set(tx, 0.5, tz);
    if (shadow) { light.castShadow = true; light.shadow.mapSize.set(512, 512); light.shadow.camera.near = 0.3; light.shadow.camera.far = 40; light.shadow.bias = -0.0005; }
    scene.add(light, light.target);
    strobes.push({ bank, light, lens, base: 520, level: 0 });
  }
}
let extHold = 0;                                                 // other systems (lightning) ask the flashing lights to go quiet
function holdFlashes(sec) { extHold = Math.max(extHold, sec); }
function flashQuiet() { return !tubeHold && extHold <= 0 && !powerQuiet && strobes.every(s => s.level < 0.05) && tubes.every(T => !T.seq && !T.pending); }
function updateStrobes(dt) {
  strobeT += dt; extHold = Math.max(0, extHold - dt);
  const period = 0.833, ph = (strobeT % period) / period;       // 1.2 Hz per bank (2.4 flashes/s overall)
  for (const s of strobes) {
    const on = s.bank === 'A' ? ph < 0.4 : (ph >= 0.5 && ph < 0.9);   // banks alternate, never together
    if (tubeHold || powerQuiet || extHold > 0) s.blocked = true; else if (!on) s.blocked = false;      // after a tube stutter, wait for the bank's next cycle (no extra flash)
    s.level += ((strobeOn && on && !s.blocked ? 1 : 0) - s.level) * Math.min(1, dt * 40);
    s.light.intensity = s.base * s.level;
    s.lens.material.color.setRGB(0.18 + 0.82 * s.level, 0.02 + 0.05 * s.level, 0.02 + 0.04 * s.level);
  }
}
function toggleStrobe() {
  strobeOn = !strobeOn;
  toast(strobeOn ? 'Flashing lights on.' : 'Flashing lights off.', 2);
}

// ---------------------------------------------------------------- the empty room
function makeChair(mat) {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.07, 0.62), mat); seat.position.y = 0.48;
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.85, 0.06), mat); back.position.set(0, 0.95, -0.28);
  g.add(seat, back);
  for (const [x, z] of [[-0.26, -0.26], [0.26, -0.26], [-0.26, 0.26], [0.26, 0.26]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.48, 0.06), mat); leg.position.set(x, 0.24, z); g.add(leg);
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

function buildStatue(x, z) {
  const stone = new THREE.MeshStandardMaterial({ color: 0x80848c, roughness: 0.92, metalness: 0.0, flatShading: true });
  const dark = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 1 });
  const g = new THREE.Group(); g.position.set(x, 0, z);   // faces +z (towards the player's start)
  const add = (mesh, px, py, pz, parent = g) => { mesh.position.set(px, py, pz); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh; };

  // pedestal + plinth
  add(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.5, 1.15), stone), 0, 0.25, 0);
  add(new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 1.3), stone), 0, 0.04, 0);
  // robed body, shoulders, neck
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.58, 1.6, 10), stone), 0, 1.3, 0);
  for (let i = 0; i < 6; i++) {            // robe folds
    const a = (i / 6) * Math.PI * 2, f = add(new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.4, 0.07), stone), Math.cos(a) * 0.5, 1.25, Math.sin(a) * 0.5);
    f.rotation.set(Math.sin(a) * 0.1, 0, -Math.cos(a) * 0.1);
  }
  add(new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.2, 0.42), stone), 0, 2.12, 0);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.16, 8), stone), 0, 2.3, 0);

  // head with carved face (features catch the light from below)
  const head = add(new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), stone), 0, 2.5, 0.0);
  head.scale.set(0.9, 1.15, 1.0);
  add(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.1), stone), 0, 2.575, 0.15);                // heavy brow
  const nose = add(new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.15, 5), stone), 0, 2.49, 0.2); nose.rotation.x = Math.PI / 2;
  for (const sx of [-1, 1]) { const eye = add(new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), dark), sx * 0.07, 2.535, 0.165); eye.scale.z = 0.6; }   // hollow eyes
  add(new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.018, 0.04), dark), 0, 2.4, 0.18);                   // mouth
  add(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.06), stone), 0, 2.36, 0.17);                 // chin
  // hood behind the face
  const hood = add(new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.72), stone), 0, 2.46, -0.1); hood.scale.set(1, 1.2, 1);

  // arms reaching forward, palms open
  for (const sx of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(sx * 0.5, 2.1, 0); sh.rotation.x = -0.8; g.add(sh);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.62, 0.15), stone), 0, -0.31, 0, sh);
    const el = new THREE.Group(); el.position.set(0, -0.62, 0); el.rotation.x = -0.9; sh.add(el);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.55, 0.13), stone), 0, -0.27, 0, el);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.06), stone), 0, -0.6, 0, el);
  }
  scene.add(g); statueRef = g; furn.push(g);
  props.push({ x0: x - 0.65, z0: z - 0.65, x1: x + 0.65, z1: z + 0.65 });

  // the uplight: a low floor lamp in front of the pedestal aimed up at the face (and the shadow it throws up the wall)
  const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.18, 12), new THREE.MeshStandardMaterial({ color: 0x1a1a1c, metalness: 0.6, roughness: 0.5 }));
  housing.position.set(x, 0.09, z + 2.7); housing.castShadow = true; scene.add(housing);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 12), new THREE.MeshBasicMaterial({ color: 0xdce6ff }));
  lens.position.set(x, 0.19, z + 2.7); scene.add(lens);
  const up = new THREE.SpotLight(0xdce6ff, 170, 12, 0.55, 0.35, 2);
  up.position.set(x, 0.24, z + 2.7); up.target.position.set(x, 2.35, z);
  up.castShadow = true; up.shadow.mapSize.set(1024, 1024); up.shadow.camera.near = 0.2; up.shadow.camera.far = 12; up.shadow.bias = -0.0005;
  scene.add(up, up.target);
  statueLight = { light: up, lens, base: 170, x, z: z + 2.7, fx: { state: 'on', t: 0 } };
  props.push({ x0: x - 0.2, z0: z + 2.5, x1: x + 0.2, z1: z + 2.9, keep: true });
}

function buildRoomProps() {
  const wood = new THREE.MeshStandardMaterial({ map: TX.doorTexture(), roughness: 0.7 });
  const crateMat = new THREE.MeshStandardMaterial({ map: TX.crateTexture(), roughness: 0.9 });
  const mid = (COLS * CS) / 2;     // 24

  // a dark rug and a single chair in the middle of the room, facing the far wall
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(7, 5), new THREE.MeshStandardMaterial({ color: 0x3a0e12, roughness: 1 }));
  rug.rotation.x = -Math.PI / 2; rug.position.set(mid, 0.012, mid); rug.receiveShadow = true; scene.add(rug); furn.push(rug);
  const chair = makeChair(wood); chair.position.set(mid, 0, mid); chair.rotation.y = Math.PI; scene.add(chair); chairRef = chair; furn.push(chair);
  props.push({ x0: mid - 0.35, z0: mid - 0.35, x1: mid + 0.35, z1: mid + 0.35 });

  // a single bare bulb hanging over the chair
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }));
  bulb.position.set(mid, WH - 1.25, mid);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.1, 5), new THREE.MeshStandardMaterial({ color: 0x111111 }));
  cord.position.set(mid, WH - 0.6, mid);
  // the ONLY light in the room: one bare bulb. Real inverse-square falloff = bright near the chair, black far away.
  const light = new THREE.PointLight(0xffb060, 520, 42, 2); light.position.set(mid, WH - 1.35, mid);
  light.castShadow = true; light.shadow.mapSize.set(1024, 1024);
  light.shadow.camera.near = 0.3; light.shadow.camera.far = 42; light.shadow.bias = -0.0006;
  scene.add(bulb, cord, light);
  roomBulb = { light, bulb, cord, base: 520, x: mid, z: mid, fx: { state: 'on', t: 0 } };

  buildStrobes();
  buildMoonlight();

  // a stone statue at the far (north) end, lit from below, facing the room
  buildStatue(mid, 8);
  buildBacklitFog();
  buildPhantoms();
  buildFlames();
  buildTubes();
  buildSickLights();

  // a second chair knocked over in the corner
  const fallen = makeChair(wood); fallen.position.set(35, 0.31, 13); fallen.rotation.set(0, 0.6, Math.PI / 2); scene.add(fallen); furn.push(fallen);
  props.push({ x0: 34.2, z0: 12.2, x1: 35.8, z1: 13.8 });

  // scattered crates
  const R = TX.mulberry(99);
  const sx = cx(START.c), sz = cz(START.r);
  for (let i = 0, placed = 0; i < 80 && placed < 7; i++) {
    const x = 6 + R() * 36, z = 6 + R() * 36, s = 0.9 + R() * 0.6;
    if (Math.hypot(x - mid, z - mid) < 6 || Math.hypot(x - sx, z - sz) < 6) continue;
    if (props.some(b => x > b.x0 - 2 && x < b.x1 + 2 && z > b.z0 - 2 && z < b.z1 + 2)) continue;
    const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), crateMat);
    m.position.set(x, s / 2, z); m.rotation.y = R() * 3; m.castShadow = true; m.receiveShadow = true; scene.add(m); crateList.push(m); furn.push(m);
    props.push({ x0: x - s * 0.75, z0: z - s * 0.75, x1: x + s * 0.75, z1: z + s * 0.75 });
    placed++;
  }
  buildShadowProxies();       // after everything exists: it swaps some objects' shadows for independent copies
  if (!params.has('props')) {
    // The room is empty: every object is gone, and only the lighting, effects and the shadows stay (a few shadows now fall
    // from invisible copies, so they keep lagging and wandering with nothing there to cast them).
    for (const o of furn) o.visible = false;
    for (const f of sils) f.visible = false;      // the figures standing in the fog
    props.length = 0;                             // nothing left to bump into
  }
}

// ---------------------------------------------------------------- pickups
function buildPickups() {
  const gold = new THREE.MeshStandardMaterial({ color: 0xe0b040, metalness: 0.9, roughness: 0.25, emissive: 0x6a4a08, emissiveIntensity: 0.9 });
  const batt = new THREE.MeshStandardMaterial({ color: 0x3ad17a, emissive: 0x1a9a50, emissiveIntensity: 1.2, roughness: 0.4 });
  const kit = new THREE.MeshStandardMaterial({ color: 0xf0f0f0, emissive: 0x444444, roughness: 0.5 });
  const red = new THREE.MeshStandardMaterial({ color: 0xcc1a1a, emissive: 0x880000, roughness: 0.5 });
  const lines = [
    'A brass key tagged "Unit 4. Do NOT lend to the neighbours."',
    'A key with a note: "Rent is due. So is your soul."',
    'The last key. Somewhere below, a gate rattles.',
  ];
  let keyIdx = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const ch = MAP[r][c];
    const x = cx(c), z = cz(r);
    if (ch === 'K') {
      const g = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 10, 20), gold);
      const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.4, 0.06), gold); shaft.position.y = -0.3;
      const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.05), gold); t1.position.set(0.09, -0.4, 0);
      const t2 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.05), gold); t2.position.set(0.07, -0.29, 0);
      g.add(ring, shaft, t1, t2); g.position.set(x, 1.1, z); g.scale.setScalar(1.3);
      const l = new THREE.PointLight(0xffc860, 6, 6, 2); g.add(l);
      scene.add(g);
      pickups.push({ type: 'key', obj: g, x, z, y: 1.1, text: lines[keyIdx++ % lines.length], taken: false });
    } else if (ch === 'B') {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.34, 14), batt);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.06, 8), kit); cap.position.y = 0.2;
      g.add(body, cap); g.position.set(x, 0.9, z);
      scene.add(g); pickups.push({ type: 'battery', obj: g, x, z, y: 0.9, taken: false });
    } else if (ch === 'H') {
      const g = new THREE.Group();
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.28, 0.28), kit);
      const v = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.3), red);
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.2, 0.3), red);
      g.add(box, v, h); g.position.set(x, 0.9, z);
      scene.add(g); pickups.push({ type: 'health', obj: g, x, z, y: 0.9, taken: false });
    }
  }
}

// ---------------------------------------------------------------- enemies ("the neighbours")
function makeNeighbour() {
  // A non-human "Skitter": a low, many-legged thing with a cluster of eyes.
  const g = new THREE.Group();
  const shell = new THREE.MeshStandardMaterial({ color: 0x1b1422, roughness: 0.32, metalness: 0.25 });
  const flesh = new THREE.MeshStandardMaterial({ color: 0x3a1f2e, roughness: 0.6 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff3a1a });
  const dark = new THREE.MeshBasicMaterial({ color: 0x060203 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), shell);
  body.scale.set(1.0, 0.72, 1.6); body.position.set(0, 0.9, -0.1); body.castShadow = true;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 10), flesh);
  head.scale.set(1.0, 0.85, 1.0); head.position.set(0, 0.82, 0.78); head.castShadow = true;
  g.add(body, head);

  // back spikes
  for (let i = 0; i < 5; i++) {
    const sp = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.38, 6), flesh);
    sp.position.set((i % 2 ? 0.12 : -0.12), 1.32 - Math.abs(i - 2) * 0.06, -0.55 + i * 0.22);
    sp.rotation.x = -0.25; g.add(sp);
  }
  // six eyes in an uneven cluster
  const eyes = [];
  [[-0.14, 0.95, 1.07, 0.045], [0.14, 0.95, 1.07, 0.045], [0, 1.02, 1.04, 0.035], [-0.24, 0.85, 1.0, 0.03], [0.24, 0.85, 1.0, 0.03], [0, 0.88, 1.1, 0.025]]
    .forEach(([x, y, z, r]) => { const e = new THREE.Mesh(new THREE.SphereGeometry(r, 6, 6), eyeMat); e.position.set(x, y, z); eyes.push(e); g.add(e); });
  // maw + mandibles
  const maw = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.05), dark); maw.position.set(0, 0.66, 1.1); g.add(maw);
  for (const sd of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.34, 5), shell);
    m.position.set(sd * 0.13, 0.55, 1.1); m.rotation.set(0.25, 0, sd * 0.35); g.add(m);
  }
  // six jointed legs
  const legs = [];
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
    const outer = new THREE.Group(); outer.position.set(side * 0.38, 0.88, (i - 1) * 0.55 - 0.1);
    outer.rotation.y = (i - 1) * -0.35 * side;
    const hip = new THREE.Group(); hip.rotation.z = side * 1.1; outer.add(hip);
    const up = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.6, 0.07), shell); up.position.y = -0.3; up.castShadow = true; hip.add(up);
    const knee = new THREE.Group(); knee.position.y = -0.6; knee.rotation.z = -side * 1.5; hip.add(knee);
    const lo = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.62, 0.05), shell); lo.position.y = -0.31; lo.castShadow = true; knee.add(lo);
    g.add(outer); legs.push({ outer, side, i });
  }
  return { group: g, legs, body, head, eyeMat, eyes };
}

function buildEnemies() {
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (MAP[r][c] !== 'M') continue;
    const m = makeNeighbour();
    m.group.position.set(cx(c), 0, cz(r));
    scene.add(m.group);
    enemies.push({
      ...m, pos: new THREE.Vector3(cx(c), 0, cz(r)), home: { c, r }, state: 'patrol', path: [], pi: 0,
      repath: 0, lose: 0, wait: 0, cool: 0, stun: 0, lit: false, lastSeen: new THREE.Vector3(),
      face: Math.random() * 6.28, anim: Math.random() * 10, growlT: 3 + Math.random() * 6,
    });
  }
}

// ---------------------------------------------------------------- collision / grid helpers
function doorAt(c, r) { return doors.get(`${c},${r}`); }
function solidCell(c, r) {
  const ch = cellAt(c, r);
  if (ch === '#') return true;
  if (ch === 'D') { const d = doorAt(c, r); return d ? d.solid : false; }
  if (ch === 'E') return !(gate && gate.open > 0.85);
  return false;
}
function pushAABB(p, rad, x0, z0, x1, z1) {
  const qx = Math.min(Math.max(p.x, x0), x1), qz = Math.min(Math.max(p.z, z0), z1);
  const dx = p.x - qx, dz = p.z - qz, d2 = dx * dx + dz * dz;
  if (d2 >= rad * rad) return;
  if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (rad - d) / d; p.x += dx * k; p.z += dz * k; }
  else {
    const l = p.x - x0, rr = x1 - p.x, t = p.z - z0, b = z1 - p.z, m = Math.min(l, rr, t, b);
    if (m === l) p.x = x0 - rad; else if (m === rr) p.x = x1 + rad; else if (m === t) p.z = z0 - rad; else p.z = z1 + rad;
  }
}
function collide(p, rad) {
  if (dress && p.x > COLS * CS + 6) { dress.collide(p, rad); return; }     // out in the side wings: only their own walls count
  for (let pass = 0; pass < 2; pass++) {
    const c0 = Math.floor(p.x / CS), r0 = Math.floor(p.z / CS);
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      const c = c0 + dc, r = r0 + dr;
      if (solidCell(c, r)) pushAABB(p, rad, c * CS, r * CS, (c + 1) * CS, (r + 1) * CS);
    }
    for (const b of props) pushAABB(p, rad, b.x0, b.z0, b.x1, b.z1);
    if (dress) dress.collide(p, rad);
  }
}
function lineOfSight(a, b) {
  const dx = b.x - a.x, dz = b.z - a.z, dist = Math.hypot(dx, dz), n = Math.ceil(dist / 0.5);
  for (let i = 1; i < n; i++) {
    const t = i / n; const c = Math.floor((a.x + dx * t) / CS), r = Math.floor((a.z + dz * t) / CS);
    const ch = cellAt(c, r);
    if (ch === '#') return false;
    if (ch === 'D') { const d = doorAt(c, r); if (d && d.open < 0.5) return false; }
  }
  return true;
}
// BFS over cells; doors passable for neighbours, gate is not.
function findPath(sc, sr, tc, tr) {
  if (sc === tc && sr === tr) return [];
  const prev = new Int16Array(ROWS * COLS).fill(-1), seen = new Uint8Array(ROWS * COLS);
  const q = [sr * COLS + sc]; seen[q[0]] = 1;
  const passable = (c, r) => { const ch = cellAt(c, r); return ch !== '#' && ch !== 'E'; };
  for (let h = 0; h < q.length; h++) {
    const cur = q[h], c = cur % COLS, r = (cur / COLS) | 0;
    if (c === tc && r === tr) break;
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nc = c + dc, nr = r + dr, ni = nr * COLS + nc;
      if (nc < 0 || nr < 0 || nc >= COLS || nr >= ROWS || seen[ni] || !passable(nc, nr)) continue;
      seen[ni] = 1; prev[ni] = cur; q.push(ni);
    }
  }
  const goal = tr * COLS + tc;
  if (!seen[goal]) return null;
  const out = []; for (let i = goal; i !== sr * COLS + sc; i = prev[i]) out.push({ c: i % COLS, r: (i / COLS) | 0 });
  return out.reverse();
}
function randomFloorCell(avoid, minDist) {
  for (let i = 0; i < 80; i++) {
    const c = 1 + Math.floor(Math.random() * (COLS - 2)), r = 1 + Math.floor(Math.random() * (ROWS - 2));
    if (cellAt(c, r) === '#' || cellAt(c, r) === 'E' || cellAt(c, r) === 'D') continue;
    if (Math.abs(c - avoid.c) + Math.abs(r - avoid.r) >= minDist) return { c, r };
  }
  return { c: avoid.c, r: avoid.r };
}

// ---------------------------------------------------------------- ui helpers
let toastTimer = 0;
function toast(msg, secs = 4) {
  el.toast.textContent = msg; el.toast.classList.add('show'); toastTimer = secs;
}
function setPrompt(txt) { if (txt) { el.prompt.textContent = txt; el.prompt.classList.add('show'); } else el.prompt.classList.remove('show'); }
function updateObjective() {
  if (!GAME) { el.objective.textContent = ''; el.keys.textContent = ''; return; }
  if (player.keys < KEYS_NEEDED) el.objective.textContent = `Find the brass keys: ${player.keys} / ${KEYS_NEEDED}`;
  else el.objective.textContent = 'Reach the front gate at the east end of the lower hall';
  el.keys.textContent = Array.from({ length: KEYS_NEEDED }, (_, i) => i < player.keys ? '\u25C6' : '\u25C7').join(' ');
}
function hurtFlash(a = 1) { el.hurt.style.opacity = String(a); setTimeout(() => { el.hurt.style.opacity = '0'; }, 120); }

// ---------------------------------------------------------------- game flow
function resetGame() {
  if (cin) cin.reset();
  player.pos.set(cx(START.c), 0, cz(START.r)); player.yaw = START_YAW; player.pitch = 0;
  player.health = 100; player.stamina = 100; player.exhausted = false; player.battery = 100; player.light = GAME;
  player.keys = 0; player.damageTaken = 0; player.time = 0; player.hitCool = 0; player.shake = 0;
  doors.forEach(d => { d.open = d.target = 0; d.solid = true; d.pivot.rotation.y = 0; });
  if (gate) { gate.open = gate.target = 0; gate.unlocked = false; gate.group.position.y = 0; }
  pickups.forEach(p => { p.taken = false; p.obj.visible = true; });
  enemies.forEach(e => {
    e.pos.set(cx(e.home.c), 0, cz(e.home.r)); e.state = 'patrol'; e.path = []; e.stun = 0; e.cool = 0; e.lose = 0;
  });
  updateObjective();
}

function showScreen(html, btn) {
  el.screen.querySelector('.card').innerHTML = html;
  el.screen.classList.remove('hidden');
  const b = el.screen.querySelector('#go'); if (b) { b.textContent = btn; b.disabled = false; b.onclick = onGo; }
}
function hideScreen() { el.screen.classList.add('hidden'); }

function requestLock() {
  if (isTouch || DEBUG) { locked = true; return; }
  try {
    const p = canvas.requestPointerLock?.();
    if (p && p.catch) p.catch(() => { locked = true; });
  } catch (e) { locked = true; }   // e.g. no user gesture (controller start): play without a locked mouse
}

// ---------------------------------------------------------------- sound: the director (sound.js) and its switches
const SND_KEY = 'rnn.snd.v1';
const SND_LIST = [['startle', 'Sudden loud noises, dropouts, ear-ringing'], ['voices', 'Whispers, laughter, voices, radio, music box'], ['music', 'Strings, rising tones, reactive score'], ['low', 'Sub-bass and infrasound'], ['body', 'Heartbeat and breathing']];
function loadSndPrefs() { try { return JSON.parse(localStorage.getItem(SND_KEY) || '{}') || {}; } catch (e) { return {}; } }
function saveSndPrefs() { try { localStorage.setItem(SND_KEY, JSON.stringify(sndPrefs)); } catch (e) { /* storage may be unavailable */ } }
const sndPrefs = Object.assign({ startle: true, voices: true, music: true, low: true, body: true, vol: 1, mute: false }, loadSndPrefs());
if (params.has('quiet')) sndPrefs.startle = false;
if (params.has('mute')) sndPrefs.mute = true;
let sound = null;
function applyVolume() { AU.setVolume(sndPrefs.mute ? 0 : sndPrefs.vol); }
function ensureSound() {
  applyVolume();
  if (sound || params.has('nosnd')) return;
  try { sound = createSound({ player, prefs: sndPrefs, getDress: () => dress, isGame: () => GAME, enemies: () => enemies, onBang: () => { if (cin) cin.punch(); } }); }
  catch (e) { console.warn('soundscape unavailable', e); sound = null; }
}
function toggleMute() { sndPrefs.mute = !sndPrefs.mute; applyVolume(); saveSndPrefs(); toast(sndPrefs.mute ? 'Sound off.' : 'Sound on.', 2); const c = $('snd-mute'); if (c) c.checked = !sndPrefs.mute; }
function buildSndPanel() {
  const host = $('sndlist'); if (!host) return;
  host.innerHTML = '';
  const mk = (id, label, checked, onchange) => { const l = document.createElement('label'); const i = document.createElement('input'); i.type = 'checkbox'; i.checked = checked; if (id) i.id = id; i.addEventListener('change', () => onchange(i.checked)); l.append(i, ' ' + label); host.appendChild(l); };
  mk('snd-mute', 'Sound on (M)', !sndPrefs.mute, v => { sndPrefs.mute = !v; applyVolume(); saveSndPrefs(); });
  for (const [k, label] of SND_LIST) mk('', label, sndPrefs[k] !== false, v => { sndPrefs[k] = v; saveSndPrefs(); });
  const l = document.createElement('label'); l.className = 'vol'; const r = document.createElement('input'); r.type = 'range'; r.min = 0; r.max = 100; r.value = Math.round(sndPrefs.vol * 100);
  r.addEventListener('input', () => { sndPrefs.vol = r.value / 100; applyVolume(); saveSndPrefs(); });
  l.append('Volume ', r); host.appendChild(l);
}
buildSndPanel();

// ---------------------------------------------------------------- camera and framing (cinema.js)
const CAM_KEY = 'rnn.cam.v1';
const CAM_LIST = [['tilt', 'Tilted (Dutch) angles'], ['shake', 'Handheld shake'], ['sway', 'Head-bob sway and breathing'], ['push', 'Push-ins and dolly zooms'], ['tunnel', 'Field of view narrows with fear'], ['edge', 'Something at the edge of the frame'], ['statics', 'Locked-off takes (controls lock for about 25 s; Space skips)']];
function loadCamPrefs() { try { return JSON.parse(localStorage.getItem(CAM_KEY) || '{}') || {}; } catch (e) { return {}; } }
function saveCamPrefs() { try { localStorage.setItem(CAM_KEY, JSON.stringify(camPrefs)); } catch (e) { /* storage may be unavailable */ } }
const camPrefs = Object.assign(CAM_DEFAULTS(!params.has('cam') && !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)), loadCamPrefs());
let cin = null;
function clampMove(x, z, dx, dz) { const t = { x: x + dx, z: z + dz }; collide(t, 0.3); return t; }
function setupCinema() {
  if (params.has('nocam')) return;
  try { cin = createCinema({ THREE, camera, player, scene, spot, params, prefs: camPrefs, el, roomH: WH, isGame: () => GAME, getDress: () => dress, getSound: () => sound, clampMove, blocked: () => state !== 'play' }); }
  catch (e) { console.warn('camera effects unavailable', e); cin = null; }
}
function cycleFootage() {
  camPrefs.footage = camPrefs.footage === 'auto' ? 'on' : camPrefs.footage === 'on' ? 'off' : 'auto'; saveCamPrefs();
  toast('Found footage: ' + camPrefs.footage + '.', 2); const s = $('cam-footage'); if (s) s.value = camPrefs.footage;
}
function buildCamPanel() {
  const host = $('camlist'); if (!host) return;
  host.innerHTML = '';
  for (const [k, label] of CAM_LIST) { const l = document.createElement('label'); const i = document.createElement('input'); i.type = 'checkbox'; i.checked = camPrefs[k] !== false; i.addEventListener('change', () => { camPrefs[k] = i.checked; saveCamPrefs(); }); l.append(i, ' ' + label); host.appendChild(l); }
  const l = document.createElement('label'); l.className = 'vol'; const s = document.createElement('select'); s.id = 'cam-footage';
  for (const v of ['auto', 'on', 'off']) { const o = document.createElement('option'); o.value = v; o.textContent = v === 'auto' ? 'Now and then' : v === 'on' ? 'Always' : 'Never'; s.appendChild(o); }
  s.value = camPrefs.footage; s.addEventListener('change', () => { camPrefs.footage = s.value; saveCamPrefs(); });
  l.append('Found-footage look (V): ', s); host.appendChild(l);
}
buildCamPanel();

function onGo() {
  AU.initAudio(); AU.resumeAudio(); AU.click(); ensureSound();
  if (state === 'dead' || state === 'win') resetGame();
  if (state === 'menu') resetGame();
  state = 'play'; hideScreen(); el.hud.classList.remove('hidden');
  if (isTouch) el.touch.classList.remove('hidden');
  requestLock();
  if (!window.__started) { window.__started = true; if (GAME) toast('Find three keys. Stay out of the dark. Stay quiet.', 5); }
}

function pause() {
  if (state !== 'play') return;
  state = 'pause'; AU.suspendAudio();
  showScreen(`<h1>PAUSED</h1><p class="tag">The house waits.</p><button id="go">Resume</button>`, 'Resume');
}

function die() {
  state = 'dead'; AU.lose(); document.exitPointerLock?.(); locked = false;
  showScreen(`<h1><em>EVICTED</em></h1><p class="tag">The neighbours got you.</p><p class="story">Keys found: ${player.keys}/${KEYS_NEEDED}. Time survived: ${fmtTime(player.time)}.</p><button id="go">Try again</button>`, 'Try again');
}
function win() {
  state = 'win'; AU.win(); document.exitPointerLock?.(); locked = false;
  showScreen(`<h1>YOU<br><em>ESCAPED</em></h1><p class="tag">Fresh air. Never move into that house.</p><p class="story">Time: ${fmtTime(player.time)}. Damage taken: ${player.damageTaken}.</p><button id="go">Play again</button>`, 'Play again');
}
const fmtTime = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function damage(n, from) {
  if (player.hitCool > 0 || state !== 'play') return;
  player.health -= n; player.damageTaken += n; player.hitCool = 1.0; player.shake = 0.5;
  AU.hurt(); hurtFlash(1); rumble(260, 1.0, 0.7); if (sound) sound.onHurt();
  const dx = player.pos.x - from.x, dz = player.pos.z - from.z, d = Math.hypot(dx, dz) || 1;
  player.pos.x += dx / d * 0.9; player.pos.z += dz / d * 0.9; collide(player.pos, 0.35);
  if (player.health <= 0) { player.health = 0; die(); }
}

// ---------------------------------------------------------------- update
const tmpV = new THREE.Vector3();
let lastBeat = 0, ambientT = 20, thunderT = 25;

function update(dt) {
  if (state !== 'play') return;
  player.time += dt;

  // --- look
  const frozen = !!(cin && cin.frozen);
  if (frozen) { input.lookX = input.lookY = 0; if (input.use) { cin.skipStatic(); input.use = false; } }
  if (input.lookX || input.lookY) { player.yaw -= input.lookX; player.pitch = Math.max(-1.45, Math.min(1.45, player.pitch - input.lookY)); input.lookX = input.lookY = 0; }

  // --- move
  let f = input.f + input.pf, rr = input.r + input.pr;
  if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) rr += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) rr -= 1;
  if (frozen) { f = 0; rr = 0; }
  const mag = Math.hypot(f, rr); if (mag > 1) { f /= mag; rr /= mag; }
  const wantRun = !frozen && (keys.has('ShiftLeft') || keys.has('ShiftRight') || input.run || input.padRun);
  player.moving = mag > 0.05;
  player.sprint = wantRun && player.moving && player.stamina > 0 && !player.exhausted;
  if (player.sprint) { player.stamina -= 24 * dt; if (player.stamina <= 0) { player.stamina = 0; player.exhausted = true; } }
  else { player.stamina = Math.min(100, player.stamina + (player.moving ? 11 : 20) * dt); if (player.exhausted && player.stamina > 30) player.exhausted = false; }
  const speed = player.sprint ? 6.0 : 3.5;
  const sy = Math.sin(player.yaw), cy = Math.cos(player.yaw);
  player.pos.x += (-sy * f + cy * rr) * speed * dt;
  player.pos.z += (-cy * f - sy * rr) * speed * dt;
  collide(player.pos, 0.35);

  if (player.moving) {
    player.bob += dt * (player.sprint ? 12 : 8);
    const ph = Math.floor(player.bob / Math.PI);
    if (ph !== player.stepPhase) { player.stepPhase = ph; AU.footstep(player.sprint); if (sound) sound.onStep(player.sprint); }
  }
  player.hitCool = Math.max(0, player.hitCool - dt);
  player.shake = Math.max(0, player.shake - dt * 1.5);

  // --- flashlight
  if (player.light) {
    if (GAME) player.battery -= 1.1 * dt;   // the room has endless battery
    if (player.battery <= 0) { player.battery = 0; player.light = false; toast('The flashlight dies...', 3); }
  }
  let flick = 1;
  if (player.light && player.battery < 22) flick = Math.random() < 0.18 ? 0.15 : 0.85;
  spot.intensity = player.light ? (GAME ? 340 : 300) * flick : 0;

  // --- doors
  let nearest = null, nd = 3.4;
  doors.forEach(d => {
    const dx = cx(d.c) - player.pos.x, dz = cz(d.r) - player.pos.z, dist = Math.hypot(dx, dz);
    if (dist < nd) {
      const fx = -sy, fz = -cy, dot = (dx * fx + dz * fz) / (dist || 1);
      if (dot > 0.15 || dist < 1.6) { nd = dist; nearest = d; }
    }
    const to = d.target, k = to > d.open ? 1.8 : 1.5;
    d.open += Math.max(-1, Math.min(1, to - d.open)) * dt * k;
    d.open = Math.min(1, Math.max(0, d.open));
    d.solid = d.open < 0.4;
    d.pivot.rotation.y = d.alongX ? -d.open * 1.75 : d.open * 1.75;
  });
  // gate
  let gd = 99;
  if (gate) {
    const gx = gate.c * CS + CS / 2, gzz = cz(gate.r);
    gd = Math.hypot(gx - player.pos.x, gzz - player.pos.z);
    if (player.keys >= KEYS_NEEDED && !gate.unlocked && gd < 7) {
      gate.unlocked = true; gate.target = 1; AU.gateOpen(); toast('Three keys turn. The front gate groans open.', 4);
      gate.lamp.material.color.set(0x35ff6a); gate.lampLight.color.set(0x35ff6a);
    }
    gate.open += (gate.target - gate.open) * Math.min(1, dt * 0.7);
    gate.group.position.y = gate.open * (WH - 0.2);
  }

  // prompts + interaction
  let prompt = '';
  if (nearest) prompt = (nearest.target ? 'Close door' : 'Open door') + (usingPad ? ' [A]' : isTouch ? ' (USE)' : ' [E]');
  else if (gd < 5 && player.keys < KEYS_NEEDED) prompt = `The gate is locked. ${KEYS_NEEDED - player.keys} key${KEYS_NEEDED - player.keys > 1 ? 's' : ''} missing.`;
  setPrompt(prompt);
  if (input.use) {
    input.use = false;
    if (nearest) { nearest.target = nearest.target ? 0 : 1; AU.doorCreak(!!nearest.target); }
  }

  // --- pickups
  for (const p of pickups) {
    if (p.taken) continue;
    p.obj.rotation.y += dt * 1.6; p.obj.position.y = p.y + Math.sin(player.time * 2 + p.x) * 0.06;
    if (Math.hypot(p.x - player.pos.x, p.z - player.pos.z) < 1.2) {
      if (p.type === 'health' && player.health >= 100) continue;
      p.taken = true; p.obj.visible = false;
      if (p.type === 'key') { player.keys++; AU.keyPickup(); toast(p.text, 5); updateObjective(); }
      else if (p.type === 'battery') { player.battery = Math.min(100, player.battery + 45); if (!player.light && player.battery > 0) player.light = true; AU.pickup(); toast('Fresh batteries.', 2.5); }
      else if (p.type === 'health') { player.health = Math.min(100, player.health + 45); AU.pickup(); toast('You patch yourself up.', 2.5); }
    }
  }

  // --- enemies
  let nearestEnemy = 99;
  for (const e of enemies) { updateEnemy(e, dt); nearestEnemy = Math.min(nearestEnemy, Math.hypot(e.pos.x - player.pos.x, e.pos.z - player.pos.z)); }

  // --- heartbeat / ambience
  if (nearestEnemy < 13) {
    const k = 1 - nearestEnemy / 13;
    lastBeat -= dt; if (lastBeat <= 0) { AU.heartbeat(0.35 + k * 0.9); lastBeat = 1.0 - k * 0.55; }
  }
  thunderT -= dt;
  if (GAME && thunderT <= 0) {
    thunderT = 25 + Math.random() * 40;
    el.flash.style.transition = 'none'; el.flash.style.opacity = '0.45';
    setTimeout(() => { el.flash.style.transition = 'opacity .6s'; el.flash.style.opacity = '0'; }, 70);
    setTimeout(AU.thunder, 500);
  }

  // --- win
  if (gate && player.pos.x > (gate.c * CS) + 1.2 && gate.open > 0.85) win();

  // --- camera
  const bobY = player.moving ? Math.sin(player.bob) * (player.sprint ? 0.07 : 0.04) : 0;
  const sh = player.shake;
  camera.position.set(player.pos.x + (Math.random() - .5) * sh * 0.1, EYE + bobY + (Math.random() - .5) * sh * 0.1, player.pos.z);
  camera.rotation.set(player.pitch + (player.moving ? Math.cos(player.bob * 0.5) * 0.004 : 0), player.yaw, (player.moving ? Math.sin(player.bob * 0.5) * 0.006 : 0));

  // --- lamps
  updateFx(dt);
  if (!GAME) { updatePower(dt); updateRoomBulb(dt); updateStrobes(dt); updateMoonlight(dt); updateBacklitFog(dt); updatePhantoms(dt); updateFlames(dt); updateTubes(dt); updateSickLights(dt); updateShadowProxies(dt); if (dress) dress.update(dt); }
  if (sound) sound.update(dt);
  if (cin) cin.apply(dt);
  for (const l of flickerLamps) {
    const t = player.time * 9 + l.seed;
    const n = Math.sin(t) * Math.sin(t * 2.7 + 1.3);
    const dip = (Math.sin(player.time * 0.7 + l.seed) > 0.97) ? 0.15 : 1;
    l.light.intensity = l.base * (0.88 + n * 0.12) * dip;
  }

  // --- HUD
  el.health.style.width = player.health + '%';
  el.stamina.style.width = player.stamina + '%';
  el.stamina.style.opacity = player.exhausted ? 0.45 : 1;
  el.battery.style.width = player.battery + '%';
  if (toastTimer > 0) { toastTimer -= dt; if (toastTimer <= 0) el.toast.classList.remove('show'); }
}

function updateEnemy(e, dt) {
  const px = player.pos.x, pz = player.pos.z;
  const dx = px - e.pos.x, dz = pz - e.pos.z, dist = Math.hypot(dx, dz);
  e.cool = Math.max(0, e.cool - dt); e.stun = Math.max(0, e.stun - dt);

  // lit by flashlight? (slows them and makes their eyes flicker)
  e.lit = false;
  if (player.light && dist < 13 && lineOfSight(e.pos, player.pos)) {
    const fx = -Math.sin(player.yaw) * Math.cos(player.pitch), fz = -Math.cos(player.yaw) * Math.cos(player.pitch);
    if ((dx * fx + dz * fz) / (dist || 1) > 0.93) e.lit = true;
  }

  // senses
  const sightRange = player.light ? 17 : 6;
  const noise = player.sprint ? 11 : player.moving ? 4.5 : 1.8;
  const sees = dist < sightRange && lineOfSight(e.pos, player.pos);
  const hears = dist < noise;
  if (sees || hears) {
    if (e.state !== 'chase') { e.state = 'chase'; if (dist < 18) { AU.stinger(); player.shake = Math.max(player.shake, 0.25); } }
    e.lastSeen.copy(player.pos); e.lose = 0;
  } else if (e.state === 'chase') {
    e.lose += dt;
    if (e.lose > 4.5) { e.state = 'search'; e.path = []; e.wait = 0; }
  }

  let speed = 0;
  const ec = Math.floor(e.pos.x / CS), er = Math.floor(e.pos.z / CS);
  if (e.stun <= 0) {
    if (e.state === 'chase') {
      speed = 3.15;
      e.repath -= dt;
      if (sees && dist < 4.5) { e.path = [{ c: Math.floor(px / CS), r: Math.floor(pz / CS), direct: true }]; }
      else if (e.repath <= 0 || !e.path.length) {
        e.repath = 0.4; const p = findPath(ec, er, Math.floor(e.lastSeen.x / CS), Math.floor(e.lastSeen.z / CS));
        e.path = p || [];
      }
    } else if (e.state === 'search') {
      speed = 1.7;
      if (!e.path.length) {
        if (!e.wait) { const p = findPath(ec, er, Math.floor(e.lastSeen.x / CS), Math.floor(e.lastSeen.z / CS)); e.path = p || []; if (!e.path.length) e.wait = 0.001; }
        e.wait += dt; e.face += dt * 1.2;
        if (e.wait > 4) { e.state = 'patrol'; e.wait = 0; }
      }
    } else {
      speed = 1.25;
      if (!e.path.length) { e.wait += dt; if (e.wait > 1.2) { e.wait = 0; const t = randomFloorCell({ c: ec, r: er }, 6); e.path = findPath(ec, er, t.c, t.r) || []; } }
    }
    if (e.lit) speed *= 0.55;

    // follow path
    if (e.path.length) {
      const n = e.path[0];
      const tx = n.direct ? px : cx(n.c), tz = n.direct ? pz : cz(n.r);
      const door = doorAt(n.c, n.r);
      if (door && door.target === 0 && door.open < 0.9) { door.target = 1; if (dist < 16) AU.doorCreak(true); }
      const bx = tx - e.pos.x, bz = tz - e.pos.z, bd = Math.hypot(bx, bz);
      if (bd < 0.35 && !n.direct) { e.path.shift(); }
      else if (bd > 0.01) {
        const blocked = door && door.open < 0.35;
        if (!blocked) {
          e.pos.x += bx / bd * speed * dt; e.pos.z += bz / bd * speed * dt;
          e.face = Math.atan2(bx, bz);
        } else speed = 0;
      }
      collide(e.pos, 0.4);
    }
  }

  // attack
  if (dist < 1.25 && e.cool <= 0 && e.stun <= 0 && state === 'play') {
    e.cool = 1.4; e.stun = 0.7; damage(25, e.pos);
  }

  // growl
  e.growlT -= dt;
  if (e.growlT <= 0) {
    e.growlT = (e.state === 'chase' ? 2.5 : 6) + Math.random() * 5;
    if (dist < 24) {
      const rightX = Math.cos(player.yaw), rightZ = -Math.sin(player.yaw);
      AU.growl(Math.max(0.1, 1 - dist / 24), Math.max(-1, Math.min(1, (dx * rightX + dz * rightZ) / (dist || 1))));
    }
  }

  // animate
  e.anim += dt * (speed > 0 ? speed * 2.4 : 1);
  const moving = speed > 0;
  e.legs.forEach(l => { l.outer.rotation.x = moving ? Math.sin(e.anim * 1.6 + l.i * 2.1 + (l.side > 0 ? Math.PI : 0)) * 0.5 : Math.sin(e.anim * 0.5 + l.i) * 0.04; });
  e.body.rotation.z = Math.sin(e.anim * 0.8) * (moving ? 0.05 : 0.02);
  e.head.rotation.z = Math.sin(e.anim * 0.4) * 0.12;
  e.group.position.set(e.pos.x, moving ? Math.abs(Math.sin(e.anim * 1.6)) * 0.04 : 0, e.pos.z);
  e.group.rotation.y = e.face;
  e.eyeMat.color.setHex(e.lit ? (Math.random() < 0.5 ? 0xffffff : 0x551100) : 0xff3a1a);
}

// ---------------------------------------------------------------- input wiring
addEventListener('keydown', ev => {
  if (ev.repeat) return;
  usingPad = false;
  keys.add(ev.code);
  if (state === 'play') {
    if (ev.code === 'KeyE') input.use = true;
    if (ev.code === 'KeyT' && !GAME) toggleStrobe();
    if (ev.code === 'KeyK') toggleFx();
    if (ev.code === 'KeyM') toggleMute();
    if (ev.code === 'KeyV') cycleFootage();
    if (ev.code === 'KeyC' && cin && !cin.startStatic()) toast(cin.st.on ? 'Space skips.' : 'Only works in the main room.', 2);
    if ((ev.code === 'Space' || ev.code === 'Enter') && cin && cin.frozen) cin.skipStatic();
    if (ev.code === 'KeyF' && player.battery > 0) { player.light = !player.light; AU.click(); }
    if (['Space', 'ArrowUp', 'ArrowDown'].includes(ev.code)) ev.preventDefault();
  }
  if (ev.code === 'Escape' && state === 'play' && (DEBUG || isTouch)) pause();
});
addEventListener('keyup', ev => keys.delete(ev.code));
addEventListener('blur', () => { keys.clear(); if (state === 'play' && !DEBUG) pause(); });
addEventListener('mousemove', ev => {
  if (state !== 'play' || document.pointerLockElement !== canvas) return;
  input.lookX += ev.movementX * 0.0022; input.lookY += ev.movementY * 0.0022;
});
document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === canvas;
  if (!locked && state === 'play' && !DEBUG && !isTouch) pause();
});
addEventListener('resize', () => {
  if (!renderer) return;
  renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); if (fx) fx.resize();
});

// touch controls
(function touchSetup() {
  const stick = $('stick'), nub = $('nub'), look = $('look');
  let sId = null, sx = 0, sy = 0, lId = null, lx = 0, ly = 0;
  stick.addEventListener('pointerdown', e => { sId = e.pointerId; stick.setPointerCapture(sId); const r = stick.getBoundingClientRect(); sx = r.left + r.width / 2; sy = r.top + r.height / 2; moveStick(e); });
  const moveStick = e => {
    if (e.pointerId !== sId) return;
    let dx = (e.clientX - sx) / 55, dy = (e.clientY - sy) / 55; const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
    input.r = dx; input.f = -dy; nub.style.transform = `translate(${dx * 38}px, ${dy * 38}px)`;
  };
  stick.addEventListener('pointermove', moveStick);
  const endStick = e => { if (e.pointerId !== sId) return; sId = null; input.f = input.r = 0; nub.style.transform = ''; };
  stick.addEventListener('pointerup', endStick); stick.addEventListener('pointercancel', endStick);
  look.addEventListener('pointerdown', e => { lId = e.pointerId; look.setPointerCapture(lId); lx = e.clientX; ly = e.clientY; });
  look.addEventListener('pointermove', e => { if (e.pointerId !== lId) return; input.lookX += (e.clientX - lx) * 0.005; input.lookY += (e.clientY - ly) * 0.005; lx = e.clientX; ly = e.clientY; });
  const endLook = e => { if (e.pointerId === lId) lId = null; };
  look.addEventListener('pointerup', endLook); look.addEventListener('pointercancel', endLook);
  $('t-use').addEventListener('pointerdown', () => { input.use = true; });
  $('t-light').addEventListener('pointerdown', () => { if (player.battery > 0) { player.light = !player.light; AU.click(); } });
  $('t-run').addEventListener('pointerdown', () => { input.run = true; });
  $('t-run').addEventListener('pointerup', () => { input.run = false; });
  $('t-run').addEventListener('pointercancel', () => { input.run = false; });
})();


// ---------------------------------------------------------------- gamepad
const pad = { prev: [], id: '' };
const DEAD = 0.2;
function axisPair(x, y) {
  const m = Math.hypot(x, y);
  if (m < DEAD) return [0, 0];
  const k = Math.min(1, (m - DEAD) / (1 - DEAD)) / m;
  return [x * k, y * k];
}
function activePad() {
  const list = navigator.getGamepads ? navigator.getGamepads() : [];
  for (const g of list) if (g && g.connected) return g;
  return null;
}
function rumble(ms, strong, weak) {
  const g = activePad();
  const a = g && (g.vibrationActuator || (g.hapticActuators && g.hapticActuators[0]));
  if (!a || !usingPad) return;
  try {
    if (a.playEffect) a.playEffect('dual-rumble', { startDelay: 0, duration: ms, weakMagnitude: weak, strongMagnitude: strong });
    else if (a.pulse) a.pulse(strong, ms);
  } catch (e) { /* rumble is optional */ }
}
function pollGamepad(dt) {
  try { pollGamepadInner(dt); } catch (err) { console.error('gamepad', err); if (el.padstatus) el.padstatus.textContent = 'Controller error: ' + (err && err.message); }
}
function pollGamepadInner(dt) {
  const g = activePad();
  input.pf = input.pr = 0; input.padRun = false;
  if (!g) { pad.prev = []; return; }
  const b = i => (g.buttons[i] ? g.buttons[i].pressed || g.buttons[i].value > 0.5 : false);
  const edge = i => { const now = b(i), was = !!pad.prev[i]; return now && !was; };
  const [lx, ly] = axisPair(g.axes[0] || 0, g.axes[1] || 0);
  const [rx, ry] = axisPair(g.axes[2] || 0, g.axes[3] || 0);
  const anyBtn = g.buttons.some((x, i) => x && (x.pressed || x.value > 0.5));
  if (lx || ly || rx || ry || anyBtn) { if (!usingPad) usingPad = true; AU.resumeAudio(); }

  if (state === 'play') {
    input.pf = -ly; input.pr = lx;
    if (!lx && !ly) { input.pr = (b(15) ? 1 : 0) - (b(14) ? 1 : 0); input.pf = (b(12) ? 1 : 0) - (b(13) ? 1 : 0); }   // d-pad
    // right stick look, slightly accelerated for fine aim near the centre
    const sens = 2.7;
    const curve = v => Math.sign(v) * Math.pow(Math.abs(v), 1.5);
    input.lookX += curve(rx) * sens * dt;
    input.lookY += curve(ry) * sens * dt;
    input.padRun = (g.buttons[7] && g.buttons[7].value > 0.3) || b(10) || b(1);
    if (edge(0) || edge(5)) input.use = true;                       // A or RB
    if ((edge(2) || edge(3)) && player.battery > 0) { player.light = !player.light; AU.click(); }   // X or Y
    if (edge(9)) pause();                                           // Start
    if (edge(8) && !GAME) toggleStrobe();                           // Back/Select
  } else if (state === 'menu' || state === 'pause' || state === 'dead' || state === 'win') {
    if (edge(0) || edge(1) || edge(2) || edge(3) || edge(9)) onGo();   // A/B/X/Y or Start
  }
  pad.prev = g.buttons.map((x, i) => b(i));
}
function describePad(g) {
  const parts = [];
  g.buttons.forEach((x, i) => { if (x.pressed || x.value > 0.5) parts.push('btn' + i); });
  const ax = g.axes.map(a => a.toFixed(1)).join(' ');
  return (parts.length ? parts.join(',') + '  ' : '') + 'axes[' + ax + ']';
}
function updatePadStatus() {
  const g = activePad();
  let t;
  if (!g) t = 'No controller detected yet. Press any button on it (and click this page once).';
  else t = `Controller: ${String(g.id).slice(0, 40)} | ${describePad(g)} | Press A to begin.`;
  if (el.padstatus.textContent !== t) el.padstatus.textContent = t;
  if (params.has('padlog') && g) el.badge.textContent = `axes ${g.axes.map(a => a.toFixed(2)).join(' ')}\nbtn ${g.buttons.map((x, i) => x.pressed ? i : '').filter(x => x !== '').join(',')}`;
}
addEventListener('gamepadconnected', e => {
  usingPad = true; pad.id = e.gamepad.id;
  if (state === 'play') toast('Controller connected.', 2.5);
});
addEventListener('gamepaddisconnected', () => {
  pad.prev = []; input.pf = input.pr = 0; input.padRun = false;
  if (state === 'play') pause();
});

// ---------------------------------------------------------------- loop
let lastT = 0, fpsAcc = 0, fpsN = 0;
function frame(t) {
  const dt = Math.min(0.05, (t - lastT) / 1000 || 0.016); lastT = t;
  pollGamepad(dt);
  if (state !== 'play') updatePadStatus();
  update(dt);
  drawScene();
  fpsAcc += dt; fpsN++;
  if (fpsAcc > 0.5) { el.badge.textContent = `${backendName}\n${Math.round(fpsN / fpsAcc)} fps`; fpsAcc = 0; fpsN = 0; }
}

async function boot() {
  try {
    renderer = await createRenderer();
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(innerWidth, innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    backendName = renderer.backend?.isWebGPUBackend ? 'WebGPU' : 'WebGL2 (fallback)';
    buildScene();
    setupCinema();
    setupFx();
    updateObjective();
    if (!GAME) {
      el.health.closest('.bar').style.display = 'none'; el.keys.style.display = 'none'; el.objective.style.display = 'none';
      const warn = $('warn');
      warn.classList.remove('hidden');
      warn.innerHTML = strobeOn
        ? '<b>Warning:</b> this room contains flashing, strobing and flickering lights (never more than 3 flashes a second). Press <b>T</b> (or Select) to turn them off, or add <b>?nostrobe</b> to the web address.'
        : 'Flashing lights are <b>off</b> (your device asks for reduced motion). Press <b>T</b> (or Select) to turn them on.';
      const li = document.createElement('li'); li.innerHTML = '<b>T</b> flashing lights on/off'; $('controls-desktop').appendChild(li);
      document.querySelector('.tag').textContent = 'A single room. Nothing else, yet.';
      document.querySelector('.story').textContent = 'Forty metres by forty metres of dark. Explore the room.';
      document.querySelectorAll('.controls li').forEach(li => { if (/open doors/.test(li.textContent) || /^USE/.test(li.textContent)) li.remove(); });
    }
    el.badge.style.whiteSpace = 'pre';
    el.status.textContent = `Renderer: ${backendName}`;
    el.go.disabled = false; el.go.textContent = 'Enter the house'; el.go.onclick = onGo;
    state = 'menu';
    // render once so the menu has a backdrop
    camera.position.set(cx(START.c), EYE, cz(START.r)); camera.rotation.set(0, START_YAW, 0);
    if (!MANUAL) renderer.setAnimationLoop(frame);
    window.__rnn = {
      MODE, moons, fogLayers, sils, phantoms, flames, tubes, strobes, shadowProxies, sodium: () => sodium, power, get powerF() { return powerF; }, roomBulb: () => roomBulb, toggleStrobe, get dress() { return dress; }, get sound() { return sound; }, get cin() { return cin; }, ensureSound, THREE, renderer, scene, camera, player, enemies, doors, pickups, gate, props, spot, flickerLamps,
      get state() { return state; }, cx, cz, CS, update, collide, findPath, lineOfSight,
      frame: dt => { pollGamepad(dt); if (state !== 'play') updatePadStatus(); update(dt); drawScene(); },
      render: () => drawScene(), fxState: () => ({ fx, fxDanger, fxBlood }),
      start: () => onGo(),
    };
  } catch (err) {
    console.error(err);
    el.status.textContent = 'Could not start the 3D renderer: ' + (err && err.message ? err.message : err);
    el.go.textContent = 'Unavailable';
  }
}
(function statusLoop() {
  if (!renderer) updatePadStatus();
  requestAnimationFrame(statusLoop);
})();
boot();
