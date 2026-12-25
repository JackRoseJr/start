// Fernlight: the game loop. Produced by Jack Orville Rose Jr
import { T, clamp, lerp, damp, ss, wrapA, isTouch } from './util.js';
import { G, U, QUAL } from './gfx.js';
import { World } from './world.js';
import { LEVELS, ORDER } from './levels.js';
import { Camera } from './photo.js';
import { LENSES, JOBS, NEED } from './guide.js';
import { Input } from './input.js';
import { sound } from './audio.js';
import { fx } from './fx.js';
import { save, commit } from './store.js';
import { UI } from './ui.js';
import { menus } from './menus.js';
import { TEX } from './util.js';
const cv = document.getElementById('view'); export const game = { state: 'title', W: null };
const pickQ = () => { if (save.set.q !== 'auto') return save.set.q; if (isTouch()) return 'low'; let n = ''; try { const g = document.createElement('canvas').getContext('webgl2'); const e = g?.getExtension('WEBGL_debug_renderer_info'); n = (e && g.getParameter(e.UNMASKED_RENDERER_WEBGL)) || ''; g?.getExtension('WEBGL_lose_context')?.loseContext(); } catch (_) { } if (/swiftshader|llvmpipe|basic render|software/i.test(n)) return 'low'; if (/RTX (30[789]|40[6789]|50)|RX (6[89]|7[89]|9)|M[1-9] (Max|Ultra)/i.test(n)) return innerWidth * devicePixelRatio > 2600 ? 'ultra' : 'high'; if (/RTX|RX [67]|GTX (10[678]|16)|Apple M|Arc/i.test(n)) return 'high'; if (/Intel|UHD|Iris|Radeon Graphics|Mali|Adreno/i.test(n)) return 'low'; return 'medium'; };
class Rig { // the crawler: an electric tracked platform that carries the camera mast
  constructor(L) { this.L = L; this.ti = 0; this.t = L.trails[0]; this.s = 6; this.v = 0; this.mast = 1.7; this.mt = 1.7; this.yaw = 0; this.pit = 0; this.bob = 0; const d = this.t.dir(this.s); this.yaw = Math.atan2(d.z, d.x); this.nx = null; this.blocked = 0; this.main = 0; this.hdg = this.yaw; }
  prog() { return this.ti ? lerp(this.join[0], this.join[1], this.s / this.t.len) : this.s; }
}
async function start(id) {
  if (game.busy) return; game.busy = true; sound.unlock(); game.id = id; UI.loading(id); await new Promise(r => setTimeout(r, 60)); game.W?.dispose(); game.W = null; const W = new World(); try { await W.load(id, { onp: (a, t) => UI.progress(a, t) }); } catch (e) { console.error(e); UI.fail(e.message); game.busy = false; return; } fx.init({ ...(W.L.air || {}), dust: W.L.dust }); const old = G.onOver; G.onOver = (c, m) => { old(c, m); fx.update(c); };
  game.W = W; const R = game.R = new Rig(W.land); if (W.land.trails[1]) { const b = W.land.trails[1], a = W.land.trails[0]; const p0 = b.at(0), p1 = b.at(b.len); R.join = [a.near(p0.x, p0.z)[1], a.near(p1.x, p1.z)[1]]; } const C = game.C = new Camera(); C.setLens(LENSES.find(l => l.id === save.lens) || LENSES[0]); C.ft = clamp(50, C.l.lo, C.l.hi); game.t = 0; game.idle = 0; G.post.fade = 0; G.scale = G.scale || 1; G.resize(); sound.loop('mus', 'mus_' + ({ forest: 'forest', plain: 'plain', winter: 'winter', desert: 'desert', tide: 'tide', night: 'night' }[W.L.bed]), .55); sound.loop('ambs', 'amb_' + W.L.bed, 1);
  // compile and warm up before the curtain rises
  place(0); for (let i = 0; i < 2; i++) { G.snap = 3; G.render(.016); await new Promise(r => setTimeout(r)); } game.state = 'play'; game.busy = false; UI.play(W.L); last = performance.now();
}
let cam = null;
function place(dt) { const R = game.R, C = game.C, L = game.W.land; const p = R.t.at(R.s), y0 = Math.max(R.t.y(R.s), (L.w ?? -99) + .1); R.y = R.y === undefined ? y0 : damp(R.y, y0, 6, dt || .016); const tt = U.uTime.value, sh = fx.shake; fx.shake = damp(fx.shake, 0, 5, dt || .016); const b = save.set.bob ? 1 : 0, hand = b * lerp(.0016, .0009, C.k) * (C.k > .5 ? clamp(60 / C.f, .12, 1.3) : 1), rv = b * Math.abs(R.v) * .5; cam.position.set(p.x + Math.sin(tt * 7.3) * .004 * rv, R.y + R.mast + Math.sin(tt * 11.7) * .008 * rv + Math.sin(tt * 1.1) * .006 * b, p.z + Math.cos(tt * 6.1) * .004 * rv); const hx = (Math.sin(tt * .83) + .6 * Math.sin(tt * 1.97 + 1)) * hand + Math.sin(tt * 43) * sh, hy = (Math.sin(tt * .71 + 2) + .5 * Math.sin(tt * 2.3)) * hand + Math.cos(tt * 39) * sh; cam.rotation.order = 'YXZ'; cam.rotation.set(R.pit + hy, -(R.yaw + hx) - Math.PI / 2, 0); }
function play(dt) {
  const W = game.W, R = game.R, C = game.C, I = game.I, o = I.poll(dt); game.t += dt; for (const e of o.ev) act(e); if (game.state !== 'play') return; C.up = o.aim;
  const se = .0022 * save.set.sens * (cam.fov / 52); R.yaw = wrapA(R.yaw + o.lx * se); R.pit = clamp(R.pit - o.ly * se * (save.set.inv ? -1 : 1), -1.25, 1.35); if (C.k > .3 && o.z) C.zoom(o.z); else if (o.z) R.mt = clamp(R.mt - o.z * .0022, .45, 3.6); R.mt = clamp(R.mt + o.mast * dt * 1.4, .45, 3.6); R.mast = damp(R.mast, R.mt, 5, dt);
  // drive; animals on the trail always have right of way
  let tv = o.go > 0 ? o.go * (I.k.KeyE ? 4.6 : 2.7) : o.go * 1.8; const d = R.t.dir(R.s), hd = Math.atan2(d.z, d.x), face = Math.cos(wrapA(R.yaw - hd)); if (face < -.2 && o.go) tv = -tv * .7; R.block = 0; if (tv && W.fauna) { const p = R.t.at(clamp(R.s + Math.sign(tv) * 4.5, 0, R.t.len)); for (const a of W.fauna.a) if (!a.fly && a.big > .9) { const q = Math.hypot(a.d.pos.x - p.x, a.d.pos.z - p.z); if (q < 2.6 + a.rad && a !== R.pass) R.block = a; } } if (R.block) { tv = 0; const w = R.wait = (R.wait || 0) + dt; if (w > 4 && !R.asked) { R.asked = 1; R.block.aside(cam.position.x, cam.position.z); } if (w > 14) { R.pass = R.block; R.block = 0; R.wait = 0; } } else if (R.wait) { R.wait = Math.max(0, R.wait - dt); if (!R.wait) R.asked = 0; } if (R.pass && Math.hypot(R.pass.d.pos.x - cam.position.x, R.pass.d.pos.z - cam.position.z) > 14) R.pass = null; R.v = damp(R.v, tv, tv ? 1.8 : 3, dt); if (Math.abs(R.v) < .02) R.v = 0; R.s += R.v * dt; if (W.fauna) { W.fauna.noise = Math.abs(R.v) / 2.7 * (Math.abs(R.v) > 3.2 ? 1.8 : 1); W.fauna.s = R.prog(); } sound.motor(Math.abs(R.v)); const h2 = Math.atan2(d.z, d.x); if (R.v) { const t = wrapA(h2 - R.hdg); if (C.k < .3 && Math.abs(wrapA(R.yaw - R.hdg)) < 1.2) R.yaw = wrapA(R.yaw + t * Math.min(1, dt * 3)); R.hdg = wrapA(R.hdg + t * Math.min(1, dt * 3)); }
  // the fork: look or steer toward the side trail
  const T2 = W.land.trails[1]; UI.fork(null); if (T2) { if (R.ti === 0) { for (const [k, at] of [[0, R.join[0]], [1, R.join[1]]]) { const q = Math.abs(R.s - at); if (q < 5) { const b = k ? T2.len - 4 : 4, p = T2.at(b), c = R.t.at(R.s), an = Math.atan2(p.z - c.z, p.x - c.x); const want = o.side && Math.sign(wrapA(an - hd)) === o.side; UI.fork(wrapA(an - R.yaw)); if (q < 2.5 && (want || (o.go > 0 && Math.abs(wrapA(an - R.yaw)) < .30 && Math.abs(wrapA(hd - R.yaw)) > .30))) { R.ti = 1; R.t = T2; R.s = k ? T2.len - .5 : .5; if (k) R.v = -Math.abs(R.v); else R.v = Math.abs(R.v); } } } } else if (R.s <= 0 || R.s >= T2.len) { const a = R.join[R.s <= 0 ? 0 : 1]; R.ti = 0; R.t = W.land.trails[0]; R.s = a + (R.s <= 0 ? 0 : .5); R.v = Math.abs(R.v); } }
  if (R.ti === 0) { if (R.s >= R.t.len - 7) { R.s = R.t.len - 7; R.v = 0; UI.end(true); } else UI.end(false); R.s = Math.max(R.s, 6); }
  W.update(dt); place(dt); C.update(dt, W.fauna, W.land, cam.aspect); W.place(dt); UI.hud(game, dt); if (C.sharp && !game.wasSharp && C.k > .8 && C.sub) sound.ui('focus', .25); game.wasSharp = C.sharp;
}
async function act(e) {
  const C = game.C, W = game.W, R = game.R; switch (e) {
    case 'shoot': { if (C.busy) return; if (C.left <= 0) { UI.toast('The card is full. Finish the trip to develop your pictures.'); sound.ui('back'); return; } sound.ui('shutter', .9); C.flash = 1; UI.shutter(); game.I.rumble(.3, 60); const j = await C.shoot(W, W.fauna, W.land); if (j) UI.shot(j, C); break; }
    case 'knock': sound.ui('knock', .8); W.fauna?.knock(); UI.toast('Tap tap', 700); break; case 'aimt': game.I.tg = !game.I.tg; break; case 'stop+': C.stop(1); sound.ui('tick', .5); break; case 'stop-': C.stop(-1); sound.ui('tick', .5); break; case 'ev+': C.ev = Math.min(3, +(C.ev + 1 / 3).toFixed(2)); sound.ui('tick', .5); break; case 'ev-': C.ev = Math.max(-3, +(C.ev - 1 / 3).toFixed(2)); sound.ui('tick', .5); break; case 'lock': C.lock = C.lock === null ? C.focus : null; sound.ui('tick', .5); break;
    case 'lens': { const a = LENSES.filter(l => save.pts >= l.need), i = a.findIndex(l => l.id === C.l.id); const l = a[(i + 1) % a.length]; C.setLens(l); save.lens = l.id; commit(); UI.toast(l.n); sound.ui('tick', .7); break; }
    case 'pause': UI.pause(); break; case 'guide': UI.pause('guide'); break; case 'hud': save.set.hud = !save.set.hud; commit(); break; case 'end': if (R.ti === 0 && R.s >= R.t.len - 8) finish(); break;
  }
}
export function finish() { if (game.state === 'review') return; game.state = 'review'; game.I.release(); sound.motor(0); sound.loop('mus', 'mus_desk', .5); UI.review(game); }
export function pause(b) { if (b) { game.state = 'pause'; game.I.release(); sound.motor(0); } else { game.state = 'play'; game.I.sync(); game.I.on = true; last = performance.now(); } }
export function quit() { game.state = 'title'; game.I.release(); sound.motor(0); sound.loop('ambs', null); sound.loop('mus', 'mus_title', .6); game.W?.dispose(); game.W = null; fx.dispose(); UI.title(); }
export { start };
let last = performance.now(), ft = 16, slow = 0, fast = 0;
function loop(now) {
  requestAnimationFrame(loop); if (game.hold) { last = now; return; } const raw = now - last; if (game.cap && raw < game.cap) return; last = now; const dt = Math.min(.05, raw / 1000); if (game.state === 'play') { play(dt); if (game.state !== 'play') return; G.post.fade = Math.min(1, (G.post.fade ?? 1) + dt * .9); G.post.flash = 0; G.render(dt);
    // keep it smooth: trade internal resolution for frame rate, slowly and only when needed
    ft = lerp(ft, raw, .05); if (game.t > 3) { if (ft > 27) { slow += dt; fast = 0; } else if (ft < 14.5) { fast += dt; slow = 0; } else slow = fast = 0; if (slow > 1.6 && G.scale > (G.q.ss ? .75 : .5)) { G.scale = Math.max(G.q.ss ? .75 : .5, G.scale - .1); G.resize(); slow = 0; ft = 18; } if (fast > 6 && G.scale < 1) { G.scale = Math.min(1, G.scale + .1); G.resize(); fast = 0; } } }
  else if (game.state === 'review' || game.state === 'pause') { UI.tick?.(dt); }
}
export function applyQ() { const q = pickQ(); G.setQuality(q); G.scale = 1; G.resize(); game.q = q; }
async function boot() {
  try { const q = pickQ(); G.setQuality(q); TEX.cap = q === 'low' && isTouch() ? 1024 : 0; G.init(cv); cam = G.cam; G.setQuality(q); game.q = q; } catch (e) { console.error(e); UI.fatal(); return; } G.resize(); addEventListener('resize', () => G.resize()); for (const k of ['music', 'amb', 'sfx']) sound.v[k] = save.set[k]; game.I = new Input(cv); UI.init(game); menus(game); UI.title(); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); UI.fatal('The graphics driver stopped. Reload the page to continue; your guide is saved.'); }); requestAnimationFrame(loop); document.addEventListener('visibilitychange', () => { if (document.hidden && game.state === 'play') UI.pause(); }); window.__game = game; window.__fern = { start, G, UI, save, act, T, U, lum() { const b = new Uint16Array(4); G.r.readRenderTargetPixels(G.lum[0], 0, 0, 1, 1, b); return T.DataUtils.fromHalfFloat(b[0]); }, step(dt = .033, draw = 1) { play(dt); if (draw && game.state === 'play') { G.post.fade = 1; G.post.flash = 0; G.render(dt); } } }; window.ready = 1;
}
boot();
