// Wildroot in 3D: watches the game's own world and draws it as a real place. Produced by Jack Orville Rose Jr.
import { THREE, U, AIRS, setAir, stepSky, sunTrans, ambient, clamp, lerp, ss, sin, cos, tan, abs, min, max, PI, TAU, hypot, sqrt, exp, floor, atan2, col, vn, h2 } from './env.js';
import * as TR from './terrain.js';
import { sky, SK } from './sky.js';
import { water, WU, ripple, stepRip } from './water.js';
import * as PO from './post.js';
import { loadFlora, FU, uMoss } from './flora.js';
import * as FI from './field.js';
import { themeFor, THEMES } from './themes.js';
import * as BU from './build.js';
import * as CR from './beasts.js';
import * as PE from './folk.js';
import * as FX from './fx.js';
import * as UI from './ui.js';
import { g } from './game.js';
import { vista } from './vista.js';
const R3D = window.R3D = window.R3D || {}; Object.assign(R3D, { on: false, ready: false, v: '5.0' });
export const SET = Object.assign({ on: 1, q: 'auto', res: 'auto', view: 0, autocam: 1, sens: 1, shake: 1, hud: 1, fov: 52 }, (() => { try { return JSON.parse(localStorage.getItem('wildroot_3d') || '{}'); } catch (e) { return {}; } })()); R3D.set = SET; export const save = () => { try { localStorage.setItem('wildroot_3d', JSON.stringify(SET)); } catch (e) {} };
let rn, cvs, scene, wet, cam, sun, probe, th = THEMES.base, W = null; const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), v0 = V(), v1 = V(), ray = new THREE.Raycaster();
export const C = { yaw: 0, pitch: .42, dist: 6.4, tx: 0, ty: 0, tz: 0, sh: 0, man: 0, ty0: 0, pos: V(), fwd: V(), zoom: 1 };
export const QL = { cheap: { sh: 0, shR: 30, gr: 0, ao: 0, rays: 0, bloom: 0, msaa: 0, ssr: 0, tex: 512, tree: 60, small: 26, l0: 9, l1: 24, px: 1 }, low: { sh: 1024, shR: 26, gr: 1, ao: 0, rays: 0, bloom: 1, msaa: 0, ssr: 0, tex: 512, tree: 80, small: 28, l0: 9, l1: 24, px: 2.1e6 }, medium: { sh: 2048, shR: 34, gr: 2, ao: 1, rays: 0, bloom: 1, msaa: 2, ssr: 1, tex: 1024, tree: 110, small: 36, l0: 12, l1: 34, px: 3.7e6 }, high: { sh: 4096, shR: 42, gr: 3, ao: 1, rays: 1, bloom: 1, msaa: 4, ssr: 1, tex: 1024, tree: 145, small: 44, l0: 15, l1: 42, px: 8.3e6 }, ultra: { sh: 4096, shR: 48, gr: 4, ao: 1, rays: 1, bloom: 1, msaa: 4, ssr: 1, tex: 1024, tree: 190, small: 56, l0: 23, l1: 62, px: 14.8e6 } };
export let Q = QL.high, qn = 'high'; let gov = 1;
const qs = new URLSearchParams(location.search), STEP = qs.has('step');
export function pickQuality() { let k = qs.get('q') || SET.q; if (!QL[k]) { const gl = rn.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'), n = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER)), mob = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent); R3D.gpu = n; k = /swiftshader|llvmpipe|software|basic render/i.test(n) ? 'cheap' : mob ? 'low' : /RTX|RX [6-9]\d{3}|M[1-9]( |$)|Apple M|Arc|GTX 1[06]/i.test(n) ? 'high' : /UHD|HD Graphics|Mali|Adreno/i.test(n) ? 'low' : /Intel|Iris|Radeon\(TM\) Graphics|Vega/i.test(n) ? 'medium' : 'high'; } return k; }
export function applyQuality(k) { qn = k; Q = QL[k]; Object.assign(PO.Q, { msaa: Q.msaa, ao: Q.ao, rays: Q.rays, bloom: Q.bloom }); FU.uA2C.value = Q.msaa ? 1 : 0; WU.uSSR.value = Q.ssr; Object.assign(FI.opt, { tree: Q.tree, small: Q.small, l0: Q.l0, l1: Q.l1 }); if (sun) { sun.castShadow = Q.sh > 0; if (Q.sh) { sun.shadow.mapSize.set(Q.sh, Q.sh); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } const c = sun.shadow.camera; c.left = c.bottom = -Q.shR; c.right = c.top = Q.shR; c.updateProjectionMatrix(); } } FI.buildGrass(Q.gr); FI.grassLook(th, g.SN); resize(); }
/* drawing size: the screen's own pixels, or a fixed 4K / 1440p / 1080p picture */
export function drawSize() { const w = innerWidth, h = innerHeight, ar = w / h, fix = { '4k': 2160, '1440': 1440, '1080': 1080, '720': 720 }[qs.get('res') || SET.res]; if (fix) { const H = ar >= 1 ? fix : fix * 1.2; return [Math.round(H * ar), Math.round(H), 0]; } const d = min(window.devicePixelRatio || 1, 3), px = w * h * d * d, k = min(1, sqrt(Q.px === 1 ? .9e6 / px : Q.px / px)) * gov; return [max(320, Math.round(w * d * k)), max(200, Math.round(h * d * k)), 1]; }
function resize() { if (!rn) return; const [w, h] = drawSize(); rn.setPixelRatio(1); rn.setSize(w, h, false); PO.size(w, h); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); R3D.px = [w, h]; }
/* ---------- start ---------- */
let prog = 0, need = 60; const step = () => { prog++; UI.loading(prog / need); };
async function boot() {
  cvs = document.createElement('canvas'); cvs.id = 'c3d'; cvs.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:block;z-index:0;background:#0b0f10'; const c0 = document.getElementById('c'); c0.parentNode.insertBefore(cvs, c0);
  rn = new THREE.WebGLRenderer({ canvas: cvs, antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: qs.has('shot') }); if (!rn.capabilities.isWebGL2) throw new Error('WebGL 2 is not available'); rn.toneMapping = THREE.NoToneMapping; rn.shadowMap.enabled = true; rn.shadowMap.type = THREE.PCFSoftShadowMap; rn.info.autoReset = false; R3D.rn = rn;
  cvs.addEventListener('webglcontextlost', e => { e.preventDefault(); off('The graphics card reset, so Wildroot switched to the classic view. Reload to go back to 3D.'); });
  scene = new THREE.Scene(); wet = new THREE.Scene(); cam = new THREE.PerspectiveCamera(SET.fov, innerWidth / innerHeight, .12, 2600); cam.position.set(100, 30, 130); sun = new THREE.DirectionalLight(0xffffff, 1); sun.shadow.bias = -.00025; sun.shadow.normalBias = .035; sun.shadow.radius = 1.6; sun.shadow.camera.near = 1; sun.shadow.camera.far = 260; scene.add(sun, sun.target); probe = new THREE.LightProbe(); scene.add(probe); scene.add(TR.group, FI.root, sky); wet.add(water); R3D.scene = scene; R3D.cam = cam;
  applyQualityEarly(); setAir('earth'); addEventListener('resize', resize);
  need = 32 + 23 + 10 + 32 + 8; await Promise.all([TR.loadGround(Q.tex, step), loadFlora(Q !== QL.cheap && Q !== QL.low, step), FI.loadRocks(step), BU.load(step), PE.load(step), CR.load(step), FX.load(step)]);
  BU.init(scene); PE.init(scene); CR.init(scene); FX.init(scene, wet); applyQuality(qn); R3D.ready = true; if (SET.on) turnOn(); UI.init(); UI.loading(1);
}
function applyQualityEarly() { qn = pickQuality(); Q = QL[qn]; }
export function turnOn() { R3D.on = true; SET.on = 1; save(); document.body.classList.add('r3d'); W = null; } export function turnOff() { R3D.on = false; SET.on = 0; save(); document.body.classList.remove('r3d'); } R3D.turnOn = turnOn; R3D.turnOff = turnOff;
function off(msg) { R3D.on = false; R3D.failed = msg; document.body.classList.remove('r3d'); UI.loading(1); UI.note(msg); }
/* ---------- build the land when the game loads another one ---------- */
let soilSig = 0, tileCopy = null, mapNo = 0, soilCopy = null, burntN = 0;
export function theme() { return th; }
function rebuild() {
  const G = g.G, title = g.screen === 'title' || !G; let map = G && !title ? G.map || (G.seed < 0 ? -G.seed : 0) : g.seed < 0 ? -g.seed : 0; const mode = G && !title ? G.mode : g.ui.mode; th = themeFor(G && !title ? (mode === 'mars' ? 'mars' : g.offworld() ? 'moon' : 0) : 0, map, mode); th.warm3 = [THEMES.jungle, THEMES.island, THEMES.desert, THEMES.mesa, THEMES.swamp].includes(th) || /dust/.test(th.air) && th !== THEMES.ruined; mapNo = map;
  setAir(th.air); U.uMode.value = th.world === 'mars' ? 2 : th.world === 'moon' ? 1 : 0; const sd = abs(g.seed | 0) % 100000; const t0 = performance.now(); TR.setPads([]); TR.build(g.tiles, th, sd, g.soil, g.burnt); FI.reset(th); BU.reset(th); CR.reset(th); FX.reset(th); BU.footprints(true); FI.refreshHeights(); FI.buildOuter(g.tiles, sd); TR.canopyMap(FI.canopies()); tileCopy = g.tiles.slice(); soilCopy = g.soil.slice(); burntN = G && G.burnt ? G.burnt.length : 0;
  water.visible = th.world === 'earth'; WU.uDeep.value.set(...th.wDeep); WU.uAbs.value.set(...th.wAbs); WU.uWave.value = th.wave; WU.uSwell.value = th.swell || 0; WU.uIce.value = th.ice || 0; uMoss.value = /dust|mars|none/.test(th.air) ? .06 : th === THEMES.jungle || th === THEMES.pacific || th === THEMES.swamp ? 1 : .55; FI.grassLook(th, g.SN); W = { G, seed: g.seed, map, title, tiles: g.tiles, mode }; first = 2; if (g.P && !title) { C.tx = g.P.x; C.tz = g.P.y; C.ty = TR.hAt(g.P.x, g.P.y); C.yaw = 0; } R3D.bt = performance.now() - t0;
}
let first = 2, chk = 0, sigT = 0;
function sync(dt) {
  chk -= dt; if (chk > 0) return; chk = .35; const t = g.tiles; let x0 = 999, y0 = 999, x1 = -1, y1 = -1, sh = false; for (let i = 0; i < 40000; i++) if (t[i] !== tileCopy[i] || g.soil[i] !== soilCopy[i]) { if (t[i] !== tileCopy[i]) sh = true; const x = i % 200, y = i / 200 | 0; x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y); } const bn = g.G && g.G.burnt ? g.G.burnt.length : 0; if (bn !== burntN && bn) { for (const i of g.G.burnt.slice(-60)) { const x = i % 200, y = i / 200 | 0; x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y); } } burntN = bn;
  if (x1 >= 0) { tileCopy.set(t); soilCopy.set(g.soil); TR.patch(t, x0, y0, x1, y1, g.soil, g.burnt, sh); if (sh) FI.refreshHeights(); BU.mask(); }
  if (BU.footprints(false)) { FI.refreshHeights(); }
}
/* ---------- light and air for this moment ---------- */
let mk = 1, hourV = -1, wetV = 0, snowV = 0, ov = 0, expo = 1, windV = .3, skyT = 0; const ground = new THREE.Color(), sunD = V(), moonD = V(), tint = V(1, 1, 1);
export const ENV = { hour: 12, night: 0, rain: 0, over: 0, sunEl: 1, dark: 0, snow: false };
function sunAt(h, o) { const a = (h - 5.4) / 13.4 * PI, e = sin(a); return o.set(cos(a), e * .92, .42 + .18 * e).normalize(); }
export function light(dt, hr, force) {
  const G = g.G, title = W.title, rain = !title && G ? G.rainI || 0 : 0, fog = !title && G ? G.fog || 0 : 0, storm = !title && G && G.storm ? 1 : 0, sn = g.SN, off = th.world === 'moon', mars = th.world === 'mars'; const [wx, wz] = title ? [.25, .1] : g.wind(), ws = clamp(hypot(wx, wz)); windV += (ws - windV) * min(1, dt * .8 + (force ? 1 : 0)); const wl = hypot(wx, wz) || 1; U.uWind.value.set(wx / wl, wz / wl, mars || off ? .1 : windV, 0);
  let h = hr; if (off) h = 8.6 + sin(hr / 24 * TAU) * 1.2; sunAt(h, sunD); const el = sunD.y; ENV.hour = hr; ENV.sunEl = el; const night = off ? 0 : ss(-.02, -.22, el); ENV.night = night; const ma = ((hr - 18.6 + 24) % 24) / 11 * PI; moonD.set(cos(ma), max(.12, sin(ma) * .85), -.45).normalize();
  const tgt = clamp(rain * 1.1 + fog * .5 + storm * .3); ov += (tgt - ov) * min(1, force ? 1 : dt * .35); wetV += ((rain > .1 && sn !== 3 ? min(1, rain * 1.4) : 0) - wetV) * min(1, force ? 1 : dt * (rain > .1 ? .12 : .03)); const winter = th.world === 'earth' && !th.warm3 && sn === 3; const st = th.world !== 'earth' ? 0 : [THEMES.arctic].includes(th) || th.g8 || th.wDeep === THEMES.arctic.wDeep ? .75 : winter ? .85 : 0; snowV += (st - snowV) * (force ? 1 : min(1, dt * .1)); ENV.rain = rain; ENV.over = ov; ENV.snow = winter || st > .5;
  U.uWet.value = wetV; U.uSnowC.value = snowV; TR.TU.uWin.value = winter ? .9 : 0;
  if (force) stepSky(sunD, night, moonD, ov * .92, true); else { skyT -= dt; if (skyT <= 0) { stepSky(sunD, night, moonD, ov * .92); skyT = .05; } }
  const T = sunTrans(max(el, -.05)), A = AIRS[th.air], day = ss(-.055, .06, el) * (th.sun ?? 1) * (1 - ov * .86); if (el > -.05 || off) { U.uSunC.value.set(A.e[0] * T[0], A.e[1] * T[1], A.e[2] * T[2]).multiplyScalar(day * .92); U.uSunD.value.copy(sunD); if (U.uSunD.value.y < .05) U.uSunD.value.setY(.05).normalize(); } else { U.uSunD.value.copy(moonD); U.uSunC.value.set(.30, .40, .62).multiplyScalar(.17 * ss(-.06, -.2, el) * (1 - ov * .7)); }
  if (mars && G && G.moon && G.moon.storm > 0) { const k = min(1, G.moon.storm / 6, (45 - G.moon.storm) / 4 + .2); U.uSunC.value.multiplyScalar(1 - k * .8); ENV.dust = k; } else ENV.dust = 0;
  sun.color.setRGB(1, 1, 1); const c = U.uSunC.value; sun.color.setRGB(c.x, c.y, c.z); sun.intensity = 1;
  const inC = !title && g.P ? g.dark() : 0, mine = !title && g.farm() && g.G.farm && g.G.farm.depth > 0 && BU.inMine() ? 1 : 0; ENV.dark += (max(inC, mine) - ENV.dark) * min(1, force ? 1 : dt * 2.5); U.uAmbK.value = 1 - ENV.dark * .93; if (ENV.dark > .02) sun.color.multiplyScalar(1 - ENV.dark * .97);
  const gc = th.world === 'mars' ? [.30, .14, .08] : off ? [.16, .16, .165] : th === THEMES.arctic || winter ? [.62, .66, .72] : th.air === 'dust' ? [.32, .24, .15] : [.12, .13, .07]; ground.setRGB(...gc); const lum = ambient(probe, 1 + night * .55, ground, null); if (off) { for (const s of probe.sh.coefficients) s.multiplyScalar(.55); }
  const L = (c.x * .3 + c.y * .59 + c.z * .11) * max(.1, U.uSunD.value.y) * .8 + lum; const e = (th.exp ?? 1) * .98 / Math.pow(L * .20 + .010, .72) * 1.75; const base = min(e * (1 + ENV.dark * 1.7), 17); if (force) PO.meterReset(); /* then trust the light meter, as a camera would, but let night stay night */
  let k = 1; if (PO.meter.v !== null) { const want = lerp(.180, .042, max(night, ENV.dark * .9)) * (off ? .85 : 1), got = Math.pow(2, PO.meter.v) * base; k = clamp(Math.pow(want / max(got, 1e-5), .82), .55, lerp(4.2, 1.9, night)); } mk += (k - mk) * min(1, force ? 1 : dt * (k > mk ? 1.7 : 2.6)); expo += (base * mk - expo) * min(1, force ? 1 : dt * 5); PO.PU.uExp.value = expo; const w = th.warm; PO.PU.uGrade.value.set(w[0], w[1], w[2] * (1 + night * .06)); PO.PU.uSat.value = (th.sat ?? 1) * (1 - night * .22 - ov * .12);
  const dawn = ss(1.6, 0, abs(hr - 6.4)) * (th.world === 'earth' && th.air !== 'dust' ? 1 : .2), hz = th.haze; let den = hz * (1 + dawn * .8 + night * .3) + fog * .055 + rain * .010 + storm * .004 + ENV.dust * .085; U.uFog.value.set(den, lerp(.055, .13, clamp(dawn + fog)), 0, off ? 0 : 1); if (U.uEye.value.y < 0 && th.world === 'earth') { }
  U.uCld.value.x = lerp(th.clouds, 1.25, clamp(ov * 1.15)); U.uCld.value.z += dt * (6 + windV * 26) * U.uWind.value.x; U.uCld.value.w += dt * (6 + windV * 26) * U.uWind.value.y; SK.uCirr.value = th.cirrus * (1 - ov); SK.uStars.value = off ? 1 : night * (1 - ov) * (mars ? 1.3 : 1); SK.uDisc.value = (1 - ov) * (off ? 1 : ss(-.06, 0, el)); SK.uEarth.value = off ? 1 : 0; SK.uAur.value = night * (1 - ov) * (th.aurora ? 1 : th.wDeep === THEMES.arctic.wDeep ? .55 : 0); SK.uMoonD.value.copy(moonD); U.uNight.value = night;
  const f = g.flash || 0; U.uBolt.value = f > .02 ? f * (sin(f * 40) * .5 + .7) : 0; if (f > 0) g.setFlash(max(0, f - dt * 2.5)); PO.PU.uHeat.value = th.air === 'dust' && el > .3 && !rain ? 1 : 0; WU.uShC.value = 1; PO.PU.uLift.value = 0;
}
/* ---------- camera ---------- */
const VIEWS = [{ d: 5.6, p: .30, h: 1.35, s: .42 }, { d: 9.5, p: .46, h: 1.2, s: 0 }, { d: 17, p: .92, h: .8, s: 0 }, { d: .01, p: .05, h: 1.56, s: 0 }]; R3D.views = ['Close', 'Wide', 'High', 'First person'];
let cd = 5.6, cp = .3, bob = 0, py = 0; const occ = V();
function camera(dt) {
  const P = g.P, b = g.body(), v = VIEWS[SET.view] || VIEWS[0]; const snap = first > 0; if (snap) { py = P._y3 ?? TR.hAt(P.x, P.y); C.pitch = v.p; cd = v.d; }
  const k = snap ? 1 : 1 - exp(-dt * 11), kt = snap ? 1 : 1 - exp(-dt * 7); C.tx += (P.x - C.tx) * k; C.tz += (P.y - C.tz) * k; py += ((P._y3 ?? TR.hAt(P.x, P.y)) - py) * kt; C.ty = py;
  C.man = max(0, C.man - dt); if (SET.autocam && !C.man && P.moving && SET.view !== 3 && !g.panel) { const a = atan2(-P.fx, -P.fy); let d = a - C.yaw; d = ((d + PI) % TAU + TAU) % TAU - PI; if (abs(d) < 2.5) C.yaw += clamp(d, -1, 1) * dt * (P.run ? 1.35 : .85) * SET.sens; }
  const Z = SET.view === 3 ? 0 : v.d / clamp(g.ZM, .45, 2.2); cd += (Z - cd) * kt; const pt = clamp(C.pitch, -1.2, 1.5); cam.fov = SET.fov + (SET.view === 3 ? 14 : 0) + (P.run && P.moving ? 2.5 : 0) * 1; cam.updateProjectionMatrix();
  const cy = cos(C.yaw), sy = sin(C.yaw), up = v.h * (P.resting || g.G.sleeping ? .6 : 1); const sx = v.s * cy, sz = -v.s * sy; const tx = C.tx + sx, ty = C.ty + up, tz = C.tz + sz; let d = cd; const dx = sy * cos(pt), dy = sin(pt), dz = cy * cos(pt); if (d > .3) { for (let i = 1; i <= 10; i++) { const q = d * i / 10, hh = TR.hAt(clamp(tx + dx * q, 0, 200), clamp(tz + dz * q, 0, 200)); const need = max(hh, g.swimming ? .1 : hh) + .35; if (ty + dy * q < need) { const nd = d * (i - 1) / 10; if (nd < d * .35) { d = max(1.4, nd); break; } } } }
  /* houses are solid: come in front of the wall instead of looking through it, unless you are indoors */
  if (d > 1.6 && !BU.roofAt(P.x, P.y)) for (let q = .6; q < d; q += .22) { const x = tx + dx * q, z = tz + dz * q, y = ty + dy * q; if (BU.solidAt(x, z, y)) { d = max(1.5, q - .4); break; } }
  cam.position.set(tx + dx * d, ty + dy * d, tz + dz * d); const gy = TR.hAt(clamp(cam.position.x, 0, 200), clamp(cam.position.z, 0, 200)) + .32; if (d > .3 && cam.position.y < gy) cam.position.y = gy; if (th.world === 'earth' && cam.position.y < .18 && !U.under) cam.position.y = .18;
  const shk = (g.G.shake > 0 ? .10 : 0) * SET.shake; if (shk) { cam.position.x += (Math.random() - .5) * shk; cam.position.y += (Math.random() - .5) * shk; } if (d > .3) cam.lookAt(tx, ty + max(0, .1), tz); else { v0.set(tx - dx, ty - dy, tz - dz); cam.lookAt(v0); }
  cam.updateMatrixWorld(); C.pos.copy(cam.position); cam.getWorldDirection(C.fwd); U.uP.value.set(P.x, P._y3 ?? C.ty, P.y); U.uSee.value = SET.view === 3 ? 0 : 1;
}
/* title: a slow flight over the chosen land */
const v3a = new THREE.Vector3();
let ta = 0, tv = null, tp = null, ang = null; const T3 = { p: V(), l: V(), f: 46 };
/* choosing a survivor brings the camera down to the person standing in that land; otherwise it drifts over it */
function facing(s) { let best = 0, bs = -1; const gy = max(TR.hAt(s.x, s.y), 0); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; let k = 6 + cos(a - atan2(sunD.x, sunD.z)) * 1.6; for (let q = .8; q <= 4.4; q += .4) { const x = s.x + sin(a) * q, z = s.y + cos(a) * q; if (x < 2 || z < 2 || x > 198 || z > 198) { k -= 5; break; } if (BU.solidAt(x, z, gy + 1.3)) k -= 3; const h = TR.hAt(x, z); if (abs(h - gy) > .9) k -= .8; for (const o of g.objs) if (!o.dead && o.k === 'tree' && abs(o.x + .5 - x) < 1.1 && abs(o.y + .5 - z) < 1.1) k -= 1.1; } if (k > bs) { bs = k; best = a; } } return best; }
let rest = null; function titleCam(dt) {
  ta += dt; const s0 = g.spawn || { x: 100, y: 100 }; if (!tv || first) { const M = g.MAPS && g.MAPS[-g.seed - 1]; const t0 = performance.now(); rest = vista(sunD.x, sunD.z, M && M.lm); g.vp = rest; R3D.look = [rest, performance.now() - t0]; } const s = rest || s0, who = !!(window.H5 && H5.view === 'who'), side = window.H5 && H5.side ? H5.side() : [0, 0]; if (!tv || first) { tv = { x: s.x, z: s.y }; ta = 0; tp = null; ang = null; } const gy = max(TR.hAt(tv.x, tv.z), 0); let fov, x, y, z, lx = tv.x, ly, lz = tv.z;
  if (who) { if (ang === null) ang = facing(s); const a = ang, q = cam.aspect < .8 ? 5.0 : 4.1; x = tv.x + sin(a) * q; z = tv.z + cos(a) * q; y = max(gy + 1.42, TR.hAt(clamp(x, 0, 200), clamp(z, 0, 200)) + 1.0); ly = gy + .98; fov = 34; C.yaw = a; }
  else { const a = (rest ? rest.a : 1) + .09 * sin(ta * .11), r = (rest ? rest.r : 13) + .5 * sin(ta * .083); x = clamp(tv.x + sin(a) * r, 2, 198); z = clamp(tv.z + cos(a) * r, 2, 198); y = max(max(TR.hAt(x, z), 0) + 2.5, gy + 2.2) + .12 * sin(ta * .13); ly = gy + 2.15; fov = 46; C.yaw = a; }
  /* leave room for the menu: aim to its side, or above it on a tall screen */
  const ds = hypot(x - tv.x, z - tv.z), th2 = tan(fov * PI / 360), sx = side[0] * th2 * cam.aspect * ds * .92, sy = side[1] * th2 * ds; lx -= cos(C.yaw) * sx; lz += sin(C.yaw) * sx; ly -= sy * 1.0; x -= cos(C.yaw) * sx * .35; z += sin(C.yaw) * sx * .35;
  const k = !tp || first ? 1 : 1 - Math.exp(-dt * (who || T3.w ? 2.6 : 60)); if (who) T3.w = 1.2; else if (T3.w > 0) T3.w = max(0, T3.w - dt); T3.p.lerp(v3a.set(x, y, z), k); T3.l.lerp(v3a.set(lx, ly, lz), k); T3.f = lerp(T3.f, fov, k); tp = 1;
  cam.fov = T3.f; cam.updateProjectionMatrix(); cam.position.copy(T3.p); cam.position.y = max(cam.position.y, max(0, TR.hAt(clamp(cam.position.x, 0, 200), clamp(cam.position.z, 0, 200))) + .5); cam.lookAt(T3.l); cam.updateMatrixWorld(); cam.getWorldDirection(C.fwd); C.yaw = atan2(-C.fwd.x, -C.fwd.z); U.uP.value.set(tv.x, gy, tv.z); U.uSee.value = who ? 1 : 0; }
/* ---------- one frame ---------- */
let fpsT = 0, fpsN = 0, bad = 0, good = 0, shF = 0; export let fps = 60; const pvp = V();
function render(dt) {
  U.uT.value += dt; cam.matrixWorld.decompose(U.uEye.value, new THREE.Quaternion(), pvp); U.uCamW.value.copy(cam.matrixWorld); stepRip(dt); const sd = U.uSunD.value, R = Q.shR; { const fx = U.uP.value.x + C.fwd.x * R * .42, fz = U.uP.value.z + C.fwd.z * R * .42, t = 2 * R / max(1, Q.sh); v0.set(fx, U.uP.value.y, fz); const m = new THREE.Matrix4().lookAt(sd, v1.set(0, 0, 0), new THREE.Vector3(0, 1, 0)), mi = m.clone().invert(); v0.applyMatrix4(mi); v0.x = Math.round(v0.x / t) * t; v0.y = Math.round(v0.y / t) * t; v0.applyMatrix4(m); sun.target.position.copy(v0); sun.position.copy(v0).addScaledVector(sd, 130); sun.target.updateMatrixWorld(); }
  rn.shadowMap.autoUpdate = false; shF++; if (Q.sh && (first > 0 || Q !== QL.low || shF % 2 === 0)) rn.shadowMap.needsUpdate = true;
  v0.copy(U.uTrueSun.value).multiplyScalar(1000).add(cam.position).project(cam); const inF = C.fwd.dot(U.uTrueSun.value) > .05 && abs(v0.x) < 1.4 && abs(v0.y) < 1.4; PO.PU.uSunS.value.set(v0.x * .5 + .5, v0.y * .5 + .5, inF ? ss(1.4, .8, max(abs(v0.x), abs(v0.y))) * (1 - ENV.over) * ss(-.03, .05, ENV.sunEl) * (1 - ENV.dark) : 0); PO.PU.uRays.value = th.world === 'moon' ? .12 : .34 + min(.5, U.uFog.value.x * 26); PO.PU.uUnder.value = cam.position.y < 0 && th.world === 'earth' ? 1 : 0;
  rn.info.reset(); PO.draw(rn, scene, wet, cam); if (first > 0) first--; R3D.calls = rn.info.render.calls; R3D.tris = rn.info.render.triangles;
}
function governor(ms) { fpsT += ms; fpsN++; if (fpsT < 1400) return; fps = fpsN * 1000 / fpsT; fpsT = fpsN = 0; R3D.fps = fps; if ((qs.get('res') || SET.res) !== 'auto' || document.hidden || qs.has('nogov')) return; if (fps < 44) { bad++; good = 0; if (bad >= 2 && gov > .5) { gov = max(.5, gov * (fps < 28 ? .74 : .87)); bad = 0; resize(); } else if (bad >= 3 && gov <= .5 && SET.q === 'auto') { const o = ['ultra', 'high', 'medium', 'low'], i = o.indexOf(qn); if (i >= 0 && i < 3) { applyQuality(o[i + 1]); gov = .8; resize(); UI.note('Graphics eased to ' + o[i + 1] + ' to keep the game smooth. You can change this in Settings.'); } bad = 0; } } else if (fps > 57) { bad = 0; good++; if (good > 8 && gov < 1) { gov = min(1, gov * 1.1); good = 0; resize(); } } else { bad = 0; good = 0; } }
let lastF = 0; R3D.frame = function (dt) {
  PE.untitle();
  const now = performance.now(), ms = min(250, now - lastF); lastF = now; const real = min(.05, ms / 1000 || .016); if (!W || W.G !== g.G || W.seed !== g.seed || W.title || W.map !== (g.G.map || (g.G.seed < 0 ? -g.G.seed : 0))) { if (W && W.title || !W || true) rebuild(); }
  g.setT0(dt); g.SN = g.offworld() ? 4 : g.season(); if (lastSN !== g.SN) { lastSN = g.SN; FI.grassLook(th, g.SN); } sync(real); PE.player(dt, real, th); light(real, g.hour(), first > 1); camera(real); g.setCam(g.P.x, g.P.y);
  const ch = FI.update(C.tx, C.tz, C.yaw, cam.fov * PI / 180 * cam.aspect, first > 1); if (ch === 2) canT = .5; if (canT > 0 && (canT -= real) <= 0) TR.canopyMap(FI.canopies()); BU.update(dt, real, cam); CR.update(dt, real, cam); PE.update(dt, real, cam); FX.update(dt, real, cam, ENV, th); render(real); UI.overlay(dt, cam); governor(ms);
}; let lastSN = -1, canT = 0;
/* title screen loop */
let tl = 0; function titleLoop(ts) { requestAnimationFrame(titleLoop); if (!R3D.on || !R3D.ready || g.screen !== 'title' || document.hidden) return; if (STEP) { if (!(R3D.go > 0)) return; R3D.go--; } const dt = min(.05, (ts - tl) / 1000 || .016); if (ts - tl < 14) return; tl = ts; try { UI.title(dt); if (!W || !W.title || W.tv !== UI.tkey()) { if (!UI.titleWorld()) return; rebuild(); W.tv = UI.tkey(); } g.SN = 1; light(dt, UI.thour(), first > 1); titleCam(dt); FI.update(U.uP.value.x, U.uP.value.z, C.yaw, cam.fov * PI / 180 * cam.aspect, first > 1); BU.update(dt, dt, cam); CR.title(dt); PE.title(dt); FX.update(dt, dt, cam, ENV, th); render(dt); } catch (e) { fail(e); } }
function fail(e) { console.error(e); if (!R3D.failed) off('3D could not run here (' + (e && e.message || e) + '), so Wildroot is using the classic view.'); }
/* ---------- what the game asks for ---------- */
R3D.pick = (cx, cy) => { v0.set(cx / innerWidth * 2 - 1, 1 - cy / innerHeight * 2, .5).unproject(cam).sub(cam.position).normalize(); const p = TR.pick(cam.position, v0, 160); if (p) return [clamp(p[0], 0, 199.9), clamp(p[1], 0, 199.9)]; const d = 40; return [clamp(cam.position.x + v0.x * d, 0, 199.9), clamp(cam.position.z + v0.z * d, 0, 199.9)]; };
R3D.iv = (x, y) => { const c = cos(C.yaw), s = sin(C.yaw); return [x * c + y * s, -x * s + y * c]; };
R3D.ang = (dy, dx) => { const c = cos(C.yaw), s = sin(C.yaw); return atan2(dx * s + dy * c, dx * c - dy * s); };
R3D.proj = (x, y, h = 0) => { v0.set(x, (th.world === 'earth' ? max(0, TR.hAt(x, y)) : TR.hAt(x, y)) + h, y); v0.applyMatrix4(cam.matrixWorldInverse); const z = -v0.z; if (z < .1) return [-9999, -9999, z]; v0.applyMatrix4(cam.projectionMatrix); return [(v0.x * .5 + .5) * innerWidth, (.5 - v0.y * .5) * innerHeight, z]; };
/* sx() is asked first and sy() second, so sx answers with a number that settles once sy is known */
class Late { constructor(x) { this.x = x; this.y = Late.y; this.v = null; } valueOf() { return this.v ?? R3D.proj(this.x, this.y)[0]; } } Late.y = 0; let lx = null; R3D.sx = x => lx = new Late(+x); R3D.sy = y => { Late.y = +y; if (lx) { const p = R3D.proj(lx.x, +y); lx.v = p[0]; lx.y = +y; return p[1]; } return R3D.proj(g.P.x, +y)[1]; };
R3D.safe = dt => { if (STEP) { if (!(R3D.go > 0)) return; R3D.go--; } try { R3D.frame(dt); } catch (e) { fail(e); } };
R3D.C = C; R3D.U = U; R3D.TR = TR; R3D.PO = PO; R3D.FI = FI; R3D.WU = WU; R3D.ENV = ENV; R3D.THREE = THREE; R3D.apply = applyQuality; R3D.resize = resize; R3D.Q = QL; R3D.q = () => qn; R3D.auto = () => { const o = SET.q; SET.q = 'auto'; const k = pickQuality(); SET.q = o; return k; }; R3D.rebuild = () => { W = null; }; R3D.shot = () => cvs.toDataURL('image/png'); R3D.ripple = ripple; R3D.snap = () => { render(0); const c = document.createElement('canvas'); c.width = cvs.width; c.height = cvs.height; const x = c.getContext('2d'); x.drawImage(cvs, 0, 0); x.drawImage(g.cv, 0, 0, c.width, c.height); return c.toDataURL('image/png'); }; R3D.SK = SK;
export { ripple, cam, scene, boot, titleLoop, fail };
let begun = 0; R3D.start = () => { if (begun || R3D.failed) return; begun = 1; UI.loading(0); boot().then(() => requestAnimationFrame(titleLoop)).catch(fail); };
/* people who chose the classic view don't download the 3D world until they ask for it */
if (qs.get('view') !== '2d' && SET.on) R3D.start(); else UI.loading(1);
