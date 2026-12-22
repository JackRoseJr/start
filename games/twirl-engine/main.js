// Boot, game loop, camera, rules, menus and heads-up display.
import * as THREE from 'three';
import { V, G, Input, Save, clamp, damp, lerp, smooth } from './core.js';
import { Gfx, U } from './gfx.js';
import { Audio } from './audio.js';
import { GAME } from './game.js';
import { Player } from './player.js';
import { unlocked } from './hub.js';
import { Jar } from './entities.js';
import { Pad } from './pad.js';
import { Cut } from './cut.js';

const $ = s => document.querySelector(s), show = (el, on) => { $(el).hidden = !on; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const fmt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;

// ---------- interface ----------
const total = () => GAME.order.flat().filter(k => !GAME.levels[k].boss).length;
const icon = k => GAME.icons[k], Tx = () => GAME.text;
const STAMP = [null, ['Bronze', '#b8733c'], ['Silver', '#8f9bb8'], ['Gold', '#e8a21c']];
const stampOf = (id, t) => { const p = GAME.levels[id].par; return t <= p * .72 ? 3 : t <= p ? 2 : t <= p * 1.6 ? 1 : 0; };
const ui = G.ui = {
  hud() { const L = G.level; if (!L) return; $('#h-sp').textContent = Save.d.sparks; $('#h-lv').textContent = Save.d.lives; const j = L.total > 0; show('#h-jar', j); if (j) $('#h-jr').textContent = `${L.jars}/${L.total}`; show('#h-ring', !!L.rings); if (L.rings) $('#h-rg').textContent = `${L.got ?? 0}/${L.rings}`; },
  pop(id) { const e = $(id); e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); },
  toast(a, b) { const t = $('#toast'); t.querySelector('b').textContent = a; t.querySelector('span').textContent = b ?? ''; t.hidden = false; t.classList.remove('in'); void t.offsetWidth; t.classList.add('in'); clearTimeout(this.tt); this.tt = setTimeout(() => { t.hidden = true; }, 2600); },
  say(who, t) { show('#dlg', !!who); if (!who) return; $('#dlg').dataset.w = who; $('#dlg b').textContent = GAME.names[who] ?? ''; $('#dlg p').textContent = t; },
  cut(on) { document.body.classList.toggle('cut', on); if (!on) show('#dlg', false); show('#hud', !on && G.level && G.mode !== 'title'); show('#skip', on); },
  boss(b) { show('#boss', !!b && b.hp > 0); if (!b) return; $('#boss b').textContent = b.name; $('#boss div').innerHTML = Array.from({ length: b.max }, (_, i) => `<i class="${i < b.hp ? 'on' : ''}"></i>`).join(''); },
  card(id) { const l = GAME.levels[id]; $('#card small').textContent = l.boss ? l.kind : `${GAME.worlds[l.world]} · ${l.kind}`; $('#card h2').textContent = l.name; $('#card p').textContent = l.tip; const c = $('#card'); c.hidden = false; c.classList.remove('go'); },
  near(t) { const e = $('#near'); if (!t) { e.hidden = true; this.nid = null; return; } if (this.nid !== t.id) { this.nid = t.id; const l = GAME.levels[t.id], d = Save.d, nb = l.boss; e.querySelector('small').textContent = nb ? l.kind : l.kind; e.querySelector('h3').textContent = l.name; e.querySelector('.aw').innerHTML = l.act ? '' : nb ? (d.done[t.id] ? '<span class="got">Defeated</span>' : '') : `<span class="${d.done[t.id] ? 'got' : ''}">${icon('shard')}</span>${l.fly ? '' : `<span class="${d.prism[t.id] ? 'got' : ''}">${icon('prism')}</span>`}<span class="${d.stamp[t.id] ? 'got' : ''}">${GAME.icons.stamp(STAMP[d.stamp[t.id] || 3][1])}</span>${d.best[t.id] ? `<em>${fmt(d.best[t.id])}</em>` : ''}`; e.querySelector('button').innerHTML = t.open ? `<kbd data-g="use"></kbd>${Tx().enter}` : l.act ? l.locked : nb ? Tx().bossLocked : Tx().worldLocked; e.querySelector('button').disabled = !t.open; Pad.prompts(); e.querySelector('button').onclick = () => { if (G.mode === 'play' && G.near) G.game.enter(t.id, t); }; } e.hidden = false; },
};

// ---------- transitions ----------
let iris = 2.6, irisTo = 2.6, busy = false;
const irisGo = async to => { irisTo = to; const p = G.player; if (p) { const [x, y] = G.gfx.project(V(p.pos.x, p.pos.y + .8, p.pos.z)); G.gfx.fin.uniforms.uIC.value.set(clamp(x / innerWidth, .1, .9), 1 - clamp(y / innerHeight, .1, .9)); } const t = performance.now(); while (Math.abs(iris - irisTo) > .02 && performance.now() - t < 1400) await wait(30); iris = to; };
const cleanup = () => { G.scene.traverse(o => { o.geometry?.dispose?.(); if (o.isInstancedMesh) o.dispose(); }); G.ents = []; G.boss = null; G.cut = null; G.near = null; G.lantern = null; G.player = null; G.ride = null; G.rings = 0; G.startYaw = null; G.startS = null; G.audio.rumble(0); ui.boss(null); ui.near(null); };

// ---------- rules ----------
G.game = {
  spark(n, p, quiet) { const d = Save.d; d.sparks += n; while (d.sparks >= 100) { d.sparks -= 100; this.life(p); } ui.hud(); if (!quiet) G.audio.fx('spark', 4); ui.pop('#h-spark'); G.fx.emit({ p, n: quiet ? 4 : 8, sp: 2.5, c: 0xffd24a, b: 2, life: .4, size: .3, kind: 1 }); },
  life(p) { Save.d.lives = Math.min(99, Save.d.lives + 1); G.audio.fx('life'); ui.hud(); ui.pop('#h-life'); if (p) G.fx.emit({ p, n: 10, sp: 3, c: 0x6df06a, b: 2, life: .8, size: .4, kind: 1 }); },
  jar() { G.level.jars++; ui.hud(); ui.pop('#h-jar'); if (this.allJars()) { ui.toast(...Tx().allJars); G.audio.fx('prism'); } },
  allJars() { return G.level.total > 0 && G.level.jars >= G.level.total; },
  gotPrism(p) { G.level.prism = true; G.audio.fx('prism'); G.fx.emit({ p: V(p.x, p.y + 1, p.z), n: 40, sp: 8, c: [0xff8ad0, 0x7fe0ff, 0xffe59a], b: 2, life: 1, size: .5, kind: 1 }); ui.toast(...Tx().prize); },
  ring() { G.level.got = (G.level.got ?? 0) + 1; ui.hud(); if (G.level.got === G.level.rings) ui.toast(...Tx().rings); },
  checkpoint() { for (const e of G.ents) if (e instanceof Jar && e.gone) e.saved = true; G.level.deaths = 0; },
  async died() {
    const L = G.level; await wait(1500); if (G.level !== L || G.mode !== 'play') return; await irisGo(0); if (G.level !== L) return; Save.d.lives--; L.deaths = (L.deaths ?? 0) + 1;
    if (Save.d.lives < 0) { Save.d.lives = 5; Save.store(); G.mode = 'over'; G.audio.stop(); G.audio.song = null; show('#over', true); show('#hud', false); $('#over button').focus(); return; } ui.hud();
    if (GAME.levels[L.id]?.boss) return load(L.id, { quick: true }); for (const e of G.ents) { if (e.temp) e.rm = true; else if (e instanceof Jar) e.reset(e.saved); else e.reset?.(); } L.jars = G.ents.filter(e => e instanceof Jar && e.gone && e.counts).length; const p = G.player; p.reset(p.cp ? p.cp.p : p.start); p.s = p.cp ? p.cp.s : L.b.locate(p.pos); if (G.startYaw != null) p.yaw = G.startYaw; p.wick = L.deaths >= 2 ? 1 : 0; p.w.level = p.wick; if (L.deaths === 2) ui.toast(...Tx().pity); if (L.ride === 'plane') { p.pos.set(0, 0, 0); p.cp = null; } p.wp.copy(p.pos); for (const e of G.ents) if (e.o?.trig) e.reset(); snapCam(); ui.hud(); await irisGo(2.6);
  },
  async win() {
    const L = G.level, id = L.id, p = G.player, d = Save.d; if (L.won) return; L.won = true; G.mode = 'win'; p.frozen = true; p.vel.set(0, 0, 0); if (!L.ride) { p.anim = 'dance'; p.face = 0; } const t = L.time, st = stampOf(id, t), first = !d.done[id]; d.done[id] = 1; if (L.prism || (this.allJars() && L.prism)) d.prism[id] = 1; if (st > (d.stamp[id] || 0)) d.stamp[id] = st; const pb = !d.best[id] || t < d.best[id]; if (pb) d.best[id] = +t.toFixed(2); Save.store();
    await wait(2300); if (G.level !== L) return; const l = GAME.levels[id], n = Object.keys(d.done).filter(k => k[0] !== 'b').length; $('#res small').textContent = l.name; $('#res h2').textContent = first ? Tx().won : Tx().wonAgain; $('#res .aw').innerHTML = `<div class="got">${icon('shard')}<span>${n} of ${total()} ${Tx().shards}</span></div>${L.total ? `<div class="${d.prism[id] ? 'got' : ''}">${icon('prism')}<span>${L.jars}/${L.total} ${Tx().jars}</span></div>` : L.rings ? `<div class="${L.got === L.rings ? 'got' : ''}">${icon('spark')}<span>${L.got ?? 0}/${L.rings} rings</span></div>` : ''}<div class="${st ? 'got' : ''}">${GAME.icons.stamp(STAMP[st || 1][1])}<span>${st ? `${STAMP[st][0]} ${Tx().stamp}` : `No ${Tx().stamp}`}</span></div>`; $('#res p').textContent = `Time ${fmt(t)}${pb ? ', a new best' : `, best ${fmt(d.best[id])}`}. ${st < 3 ? `Gold needs ${fmt(l.par * .72)}.` : Tx().fastest}`; show('#res', true); show('#hud', false); $('#res button').focus();
  },
  async bossDown() { const id = G.level.id, first = !Save.d.done[id]; Save.d.done[id] = 1; Save.store(); G.mode = 'win'; ui.boss(null); G.audio.fx('shard'); G.player.anim = 'dance'; G.player.face = 0; await wait(1400); const fin = GAME.scenes.finale?.[id], last = id === GAME.order.at(-1).at(-1); if (last || fin) { await irisGo(0); await loadHub({ night: true, act: 1, cut: fin ?? GAME.scenes.ending }); if (last) credits(); else { await irisGo(0); loadHub({ act: 1, news: id }); } return; } if (first) { G.audio.play('hub'); await GAME.scenes.bossOutro(id); } loadHub({ from: id }); },
  async enter(id, tube) { if (busy || G.mode !== 'play') return; G.mode = 'warp'; const p = G.player; G.audio.fx('warp'); p.anim = 'hurt'; ui.near(null); const t0 = G.time; const y0 = tube.p.y; G.warp = GAME.warp ? dt => GAME.warp(p, tube, G.time - t0, dt) : dt => { const k = G.time - t0; p.pos.set(damp(p.pos.x, tube.p.x, 12, dt), y0 + .5 + k * k * 9, damp(p.pos.z, tube.p.z, 12, dt)); p.yaw += dt * 22; p.vel.set(0, 0, 0); if (Math.random() < .8) G.fx.emit({ p: p.pos, sp: 2, c: 0xffffff, life: .5, size: .5, end: .3, kind: 3 }); }; await wait(750); await irisGo(0); G.warp = null; const a = GAME.levels[id].act; if (a) loadHub({ act: a, door: 1 }); else load(id); },
};
function credits() { show('#cred', true); show('#hud', false); G.mode = 'menu'; $('#cred button').focus(); }

// ---------- loading ----------
async function begin(th, id, build) { cleanup(); G.level = { id, th: GAME.themes[th], jars: 0, total: 0, time: 0 }; await wait(30); G.gfx.theme(GAME.themes[th]); const r = await build(); return r; }
async function ready() { const g = G.gfx; snapCam(); g.cam.updateMatrixWorld(); try { g.r.setRenderTarget(g.comp.renderTarget1); if (!G.noCompile) await Promise.race([g.r.compileAsync(g.scene, g.cam), wait(9000)]); } catch { /* compile on first draw instead */ } g.r.setRenderTarget(null); }
const load = (id, o) => loadLevel(id, o).catch(e => fail(e, 'This level could not load.'));
const loadHub = o => loadHome(o).catch(e => fail(e));
async function loadLevel(id, o = {}) {
  busy = true; G.mode = 'load'; for (const s of ['#res', '#over', '#pause', '#map', '#title', '#cred']) show(s, false); const l = GAME.levels[id]; if (iris > .1) await irisGo(0); ui.card(id); show('#hud', false); await wait(60); let start = V(0, .1, 0), boss = null;
  await begin(l.th, id, async () => { if (l.boss) { const r = GAME.buildBoss(id); start = r.start; boss = r.boss; } else { G.level.total = l.build(); G.level.rings = G.rings; const s = G.startS ?? 6.5; start = G.level.b.point(s); start.y += .1; if (G.ride === 'plane') start.set(0, 0, 0); } });
  const p = G.player = new Player(start); G.level.ride = p.ride = G.ride; if (G.startYaw != null) p.yaw = G.startYaw; p.s = l.boss ? 0 : G.level.b.locate(p.pos); if (l.boss) p.wick = o.quick ? 1 : p.wick; await ready(); if (!o.quick) await wait(650); $('#card').classList.add('go'); setTimeout(() => show('#card', false), 500); G.audio.play(l.boss ? 'boss' : GAME.themes[l.th].music); busy = false; G.mode = l.boss ? 'cut' : 'play'; look = 36; Input.clear();
  if (l.boss) { boss.g.updateMatrixWorld(); if (!o.quick && !Save.d.seen[id]) { iris = irisTo = 2.6; await GAME.scenes.bossIntro(id, boss); Save.d.seen[id] = 1; Save.store(); snapCam(); } boss.t = 0; G.mode = 'play'; ui.boss(boss); } show('#hud', true); ui.hud(); irisGo(2.6);
}
async function loadHome(o = {}) {
  busy = true; G.mode = 'load'; for (const s of ['#res', '#over', '#pause', '#map', '#title', '#cred']) show(s, false); if (iris > .1) await irisGo(0); show('#hud', false); let r; const act = o.act ?? (o.title ? 1 : GAME.actOf?.(o.from) ?? Save.d.act ?? 1); if (!o.night && !o.title) Save.d.act = act; await begin(o.night ? 'hubNight' : act > 1 ? 'hub' + act : 'hub', 'hub', async () => { r = GAME.buildHub(!!o.night, act); }); G.level.act = act; let st = r.start; const tb = o.from && G.ents.find(e => e.id === o.from); if (tb) st = V(tb.p.x, tb.p.y + .1, tb.p.z + 2.6); const p = G.player = new Player(st); p.yaw = 0; await ready(); G.audio.play(o.night ? 'story' : 'hub'); busy = false; Save.store();
  if (o.title) { G.mode = 'title'; p.anim = 'wave'; p.pos.set(...(GAME.title?.pos ?? [1.9, .05, 6.6])); p.face = -.15; irisGo(2.6); return; } if (o.cut) { iris = irisTo = 2.6; await o.cut(); return; }
  const sc = !o.night && GAME.scenes.act?.[act]; if (sc && !Save.d.seen['act' + act]) { iris = irisTo = 2.6; await sc(); Save.d.seen['act' + act] = 1; Save.store(); }
  G.mode = 'play'; show('#hud', true); ui.hud(); snapCam(); irisGo(2.6); const id = o.from; look = 36; if (id && GAME.levels[id]) { const w = GAME.levels[id].world; if (GAME.levels[id].boss && w < GAME.order.length - 1) ui.toast(`${GAME.worlds[w + 1]} is open`, Tx().nextWorld); else if (!GAME.levels[id].boss && GAME.order[w].slice(0, -1).every(x => Save.has(x)) && !Save.has(GAME.order[w].at(-1))) ui.toast(Tx().bossOpen, GAME.levels[GAME.order[w].at(-1)].name); } else if (o.news) ui.toast(...Tx().news[o.news]); else if (o.door && Tx().act?.[act]) ui.toast(...Tx().act[act]); else if (!Save.has('j1')) ui.toast(...Tx().firstHub);
}
async function newGame() { Save.wipe(); Save.d.started = true; Save.store(); show('#title', false); await irisGo(0); await loadHub({ night: true, cut: GAME.scenes.intro }); loadHub(); }

// ---------- camera ----------
const cam = { p: V(), l: V(), y: 0, vx: 0, fov: 54 };
function wantCam(dt, snap) {
  const p = G.player, L = G.level, b = L.b, c = cam; if (!p) return; const y = p.pos.y; if (snap) c.y = y; else if (!p.dead) { const t = p.grounded || y < c.y ? y : Math.max(c.y, y - 2); c.y = damp(c.y, t, y < c.y ? 9 : 5, dt); }
  if (G.mode === 'title') { const a = Math.sin(G.time * .18) * .5; const [q, l] = GAME.title?.cam ?? [[3.4, 1.75, 12.2], [-.5, 2.85, -1]]; c.p.set(q[0] + a * 1.6, q[1], q[2]); c.l.set(l[0] + a * .3, l[1], l[2]); c.fov = 46; return; }
  if (!b.segs.length) { const tp = V(p.pos.x * .985, c.y + 5, p.pos.z + 10.6), tl = V(p.pos.x, c.y + 1.7, p.pos.z - 3.5); if (snap) { c.p.copy(tp); c.l.copy(tl); } else { for (const k of ['x', 'y', 'z']) { c.p[k] = damp(c.p[k], tp[k], 6, dt); c.l[k] = damp(c.l[k], tl[k], 7, dt); } } c.fov = 50; return; }
  const s = p.s, r = b.camAt(s), base = b.point(s), g = b.seg(s), f = { into: .62, side: 1, chase: .55, ride: .7, fly: .86, arena: .5 }[g.cam], dv = V(p.pos.x - base.x, 0, p.pos.z - base.z), arena = g.cam === 'arena', fly = g.cam === 'fly'; c.vx = snap ? 0 : damp(c.vx, g.cam === 'side' ? p.vel.x * .3 : 0, 2.2, dt); const by = fly ? p.pos.y * .8 : arena ? c.y * .25 : c.y; const tp = V(base.x + dv.x * f + r.off.x + c.vx, by + r.off.y, base.z + dv.z * (arena ? .35 : 1) * (g.d === 'N' || g.d === 'S' ? 1 : f) + r.off.z), tl = V(base.x + dv.x * (fly ? .7 : arena ? .5 : f + .1) + r.look.x + c.vx, by + r.look.y, base.z + dv.z * (arena ? .4 : 1) + r.look.z); if (p.dead && !snap) return;
  const k = fly ? 14 : p.ride ? 12 : 8; if (snap) { c.p.copy(tp); c.l.copy(tl); c.fov = r.fov; } else { for (const a of ['x', 'y', 'z']) { c.p[a] = damp(c.p[a], tp[a], k, dt); c.l[a] = damp(c.l[a], tl[a], k, dt); } c.fov = damp(c.fov, r.fov + (p.boost ? p.boost * 9 : 0) + (p.slideT > 0 ? 2.5 : 0), 5, dt); }
}
function snapCam() { wantCam(0, true); applyCam(0); }
function applyCam(dt) { const k = G.gfx.cam, c = G.cut ? { p: G.cut.cp, l: G.cut.cl, fov: 40 } : cam; k.position.copy(c.p); const s = Save.d.opt.shake ? G.shake : 0; if (s > .01) { k.position.x += (Math.random() - .5) * s * .5; k.position.y += (Math.random() - .5) * s * .5; } k.lookAt(c.l); G.shake = damp(G.shake, 0, 5, dt); let f = c.fov; const a = k.aspect; if (a < 1.45) f = Math.min(88, 2 * Math.atan(Math.tan(f * Math.PI / 360) * Math.min(1.9, 1.45 / a)) * 180 / Math.PI); if (Math.abs(k.fov - f) > .01) { k.fov = f; k.updateProjectionMatrix(); } G.camYaw = 0; }

// ---------- loop ----------
let last = 0, look = 36; // frames left in which to notice a blank picture
function sim(dt) {
  G.time += dt; const p = G.player, m = G.mode; if (!p) return; G.near = null;
  if (m === 'cut' && G.cut) G.cut.update(dt);
  if (p.walkTo) { const d = V().subVectors(p.walkTo, p.pos); d.y = 0; if (d.length() > .2) { d.normalize(); p.vel.set(d.x * 8.6, p.vel.y, d.z * 8.6); p.pos.addScaledVector(V(d.x, 0, d.z), 8.6 * dt); p.pos.y = Math.max(G.world.floor(p.pos.x, 3, p.pos.z), 0); p.face = Math.atan2(d.x, d.z); } }
  for (let i = 0; i < G.ents.length; i++) { const e = G.ents[i]; if (m === 'cut' || m === 'title') { if (e instanceof Jar || e.t === undefined || !('st' in e)) e.update(dt); else { const h = e.st; e.st = 'wait'; const t = e.t; e.update(dt); e.st = h; e.t = t; } } else e.update(dt); if (e.rm) { if (e.g) G.scene.remove(e.g); G.ents.splice(i--, 1); } }
  if (m === 'play') { if (!p.dead && !p.frozen) G.level.time += dt; p.update(dt); } else if (G.warp) { G.warp(dt); p.show(dt); } else { p.airT = 0; p.grounded = true; if (!p.walkTo) p.vel.set(0, 0, 0); p.inv = 0; if (m === 'win' && !p.ride) { const f = G.world.floor(p.pos.x, p.pos.y + .3, p.pos.z); if (f > -50) p.pos.y = damp(p.pos.y, f, 12, dt); } p.show(dt); }
  G.fx.update(dt);
}
G.sim = sim; // used by the automated play-test
function frame(now) {
  requestAnimationFrame(frame); if (G.stop) return; const ms = now - last; last = now; let dt = Math.min(.05, ms / 1000); if (!(dt > 0)) return; Pad.poll(now); Input.poll(); Pad.rumble(now); if (G.mode !== 'cut' && Input.take('pause') && ['play', 'pause'].includes(G.mode)) { if (!$('#opts').hidden) show('#opts', false); else if (!$('#ctl').hidden) show('#ctl', false); else pause(G.mode === 'play'); } if (Input.take('map') && G.mode === 'play') { pause(true); openMap(); }
  if (G.mode === 'pause' || !G.player || G.mode === 'load') { if (G.player && G.mode === 'pause') { G.gfx.render(0, G.player.pos); } else if (G.gfx.fin) { G.gfx.set('uIris', iris); } iris = damp(iris, irisTo, 7, dt); return; }
  if (G.slow > 0) { G.slow -= dt; dt *= .25; } const n = Math.ceil(dt / .0125); for (let i = 0; i < n; i++) sim(dt / n); draw(dt); if (look && iris > 1.4 && --look % 12 === 0 && G.gfx.blank()) { look = 24; if (!G.gfx.simplify()) look = 0; } G.gfx.adapt(ms);
}
function draw(dt) { const p = G.player; if (!p) return; wantCam(dt); applyCam(dt); ui.near(G.mode === 'play' ? G.near : null); iris = Math.abs(iris - irisTo) < .02 ? irisTo : lerp(iris, irisTo, 1 - Math.exp(-(irisTo > iris ? 3.2 : 9) * dt)); if (irisTo === 0 && iris < .03) iris = 0; const u = G.gfx.fin.uniforms; u.uIris.value = iris; if (iris > .05) { const [x, y] = G.gfx.project(V(p.pos.x, p.pos.y + .8, p.pos.z)); u.uIC.value.set(clamp(x / innerWidth, .1, .9), 1 - clamp(y / innerHeight, .1, .9)); } G.hurt = damp(G.hurt ?? 0, 0, 3, dt); u.uHurt.value = G.hurt; u.uSpeed.value = p.ride ? (.35 + (p.boost ?? 0)) * (p.ride === 'plane' ? 1 : .8) : p.slideT > 0 ? .3 : 0; G.gfx.render(dt, p.pos); }
G.draw = draw; void U; void smooth;

// ---------- menus ----------
function pause(on) { if (on) { G.mode = 'pause'; show('#pause', true); $('#p-t').textContent = G.level.id === 'hub' ? (Tx().hubs?.[G.level.act] ?? Tx().hub) : GAME.levels[G.level.id].name; show('#p-hub', G.level.id !== 'hub'); show('#p-re', G.level.id !== 'hub'); $('#p-go').focus(); G.audio.duck = .35; G.audio.rumble(0); } else { show('#pause', false); show('#map', false); G.mode = 'play'; Input.clear(); G.audio.duck = 1; } G.audio.vol(); }
function openMap() { const d = Save.d; $('#map .grid').innerHTML = GAME.order.map((l, w) => [l, w, GAME.actOf && GAME.actOf(l[0]) !== (d.act ?? 1)]).sort((a, b) => a[2] - b[2] || a[1] - b[1]).map(([l, w]) => `<section style="--w:${GAME.mapColors[w]}"><h3>${GAME.worlds[w]}</h3>${l.map(id => { const o = unlocked(id), v = GAME.levels[id]; return `<button data-id="${id}" ${o ? '' : 'disabled'}><b>${v.name}</b><small>${o ? v.kind : 'Locked'}</small><span class="aw">${v.boss ? (d.done[id] ? '<i class="got">Won</i>' : '') : `<i class="${d.done[id] ? 'got' : ''}">${icon('shard')}</i>${v.fly ? '' : `<i class="${d.prism[id] ? 'got' : ''}">${icon('prism')}</i>`}<i class="${d.stamp[id] ? 'got' : ''}">${GAME.icons.stamp(STAMP[d.stamp[id] || 3][1])}</i>`}</span></button>`; }).join('')}</section>`).join(''); show('#map', true); $('#map button:not([disabled])')?.focus(); }
const click = (s, f) => $(s).addEventListener('click', e => { G.audio.start(); G.audio.fx('ui'); f(e); });
function opts() { const o = Save.d.opt; $('#o-q').value = o.q; $('#o-m').value = o.music * 100; $('#o-s').value = o.sfx * 100; $('#o-k').checked = o.shake; $('#o-v').checked = o.rumble; $('#o-v').onchange = e => { o.rumble = e.target.checked; Save.store(); G.shake = Math.max(G.shake, .5); if (o.rumble) G.buzz = .6; }; $('#o-q').onchange = e => { o.q = e.target.value; G.gfx.setQuality(o.q); Save.store(); }; $('#o-m').oninput = e => { o.music = e.target.value / 100; G.audio.vol(); Save.store(); }; $('#o-s').oninput = e => { o.sfx = e.target.value / 100; G.audio.vol(); Save.store(); }; $('#o-k').onchange = e => { o.shake = e.target.checked; Save.store(); }; }
function touch() {
  if (!matchMedia('(pointer:coarse)').matches && !('ontouchstart' in window)) return; document.body.classList.add('touch'); const st = $('#stick'), nub = $('#stick i'); let id = null, cx = 0, cy = 0; const mv = t => { let x = (t.clientX - cx) / 46, y = (t.clientY - cy) / 46; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } Input.touch.x = Math.abs(x) < .15 ? 0 : x; Input.touch.y = Math.abs(y) < .15 ? 0 : -y; nub.style.transform = `translate(${x * 38}px,${y * 38}px)`; };
  st.addEventListener('pointerdown', e => { id = e.pointerId; st.setPointerCapture(id); const r = st.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; mv(e); }); st.addEventListener('pointermove', e => { if (e.pointerId === id) mv(e); }); const up = () => { id = null; Input.touch.x = Input.touch.y = 0; nub.style.transform = ''; }; st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
  document.querySelectorAll('#tb button').forEach(b => { b.addEventListener('pointerdown', e => { e.preventDefault(); Input.press(b.dataset.a); b.classList.add('on'); }); const u = () => { Input.release(b.dataset.a); b.classList.remove('on'); }; b.addEventListener('pointerup', u); b.addEventListener('pointercancel', u); b.addEventListener('pointerleave', u); });
}
/** Something stopped the game. Try once more with fresh files, then say what is wrong. */
function fail(e, what) {
  console.error(e); G.stop = true; const msg = e?.webgl ? 'Your browser could not start 3D graphics. Close other games and tabs, check that hardware acceleration is on in your browser settings, then try again.' : `${what ?? 'The game could not start.'} (${String(e?.message ?? e).slice(0, 160)})`;
  if (window.twirlFail) window.twirlFail(msg, !e?.webgl); else { show('#load', true); $('#load p').textContent = msg; }
}
async function boot() { try { await open(); } catch (e) { fail(e); } }
async function open() {
  $('#h-spark').insertAdjacentHTML('afterbegin', icon('spark')); $('#h-life').insertAdjacentHTML('afterbegin', icon('life')); $('#h-jar').insertAdjacentHTML('afterbegin', icon('jar')); $('#h-ring').insertAdjacentHTML('afterbegin', icon('shard'));
  Save.load(); Input.init(); if (GAME.font) document.fonts?.load(`40px "${GAME.font}"`).catch(() => {}); G.audio = new Audio(); const prog = async (t, k) => { $('#load p').textContent = t; $('#load i').style.width = k + '%'; await wait(20); };
  G.gfx = new Gfx($('#c')); let easy = null; try { easy = sessionStorage.getItem('twirl-easy'); } catch { /* storage blocked */ }
  $('#c').addEventListener('webglcontextlost', e => { e.preventDefault(); if (G.mode === 'play') Save.store(); try { sessionStorage.setItem('twirl-easy', '1'); } catch { /* storage blocked */ } fail(new Error('graphics reset'), 'The graphics card stopped responding. Reloading with lighter graphics should fix it.'); });
  G.scene = G.gfx.scene; const q = new URLSearchParams(location.search).get('q'); G.gfx.setQuality(q || (easy ? 'low' : Save.d.opt.q)); await prog(Tx().load[0], 20); const { tex } = await import('./gfx.js'); for (const [i, k] of GAME.textures.entries()) { tex(k); await prog(Tx().load[0], 20 + i * 40 / GAME.textures.length); } await prog(Tx().load[1], 64); GAME.hero(); await prog(Tx().load[2], 80); iris = irisTo = 0; await loadHub({ title: true }); await prog('Ready', 100);
  // Inside a game library (opened with ?library) the menus offer a way back out.
  if (new URLSearchParams(location.search).has('library') && parent !== window) for (const b of ['#t-exit', '#p-exit']) { show(b, true); click(b, () => { Save.store(); parent.postMessage({ type: 'library:exit' }, location.origin); }); }
  opts(); touch(); Pad.init(() => { if (G.mode === 'play') pause(true); }); window.twirlOK?.(); show('#load', false); show('#title', true); $('#t-go').textContent = Save.d.started ? 'Continue' : Tx().start; show('#t-new', Save.d.started); last = performance.now(); requestAnimationFrame(frame); $('#t-go').focus({ preventScroll: true });
  click('#t-go', () => Save.d.started ? (show('#title', false), loadHub()) : newGame()); click('#t-new', () => { if ($('#t-new').dataset.sure) newGame(); else { $('#t-new').dataset.sure = 1; $('#t-new').textContent = 'Erase save and start over?'; } }); click('#t-opt', () => { show('#opts', true); $('#o-x').focus(); }); click('#o-x', () => show('#opts', false)); for (const b of ['#t-ctl', '#p-ctl']) click(b, () => { show('#ctl', true); $('#k-x').focus(); }); click('#k-x', () => show('#ctl', false)); click('#p-go', () => pause(false)); click('#p-map', openMap); click('#p-opt', () => { show('#opts', true); $('#o-x').focus(); }); click('#m-x', () => show('#map', false)); click('#p-re', () => { G.audio.duck = 1; G.audio.vol(); load(G.level.id, { quick: true }); }); click('#p-hub', () => { G.audio.duck = 1; G.audio.vol(); loadHub({ from: G.level.id }); });
  click('#r-go', () => loadHub({ from: G.level.id })); click('#r-re', () => load(G.level.id, { quick: true })); click('#v-re', () => load(G.level.id, { quick: true })); click('#v-hub', () => loadHub({ from: G.level.id })); click('#c-go', () => loadHub()); $('#map').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) { G.audio.duck = 1; G.audio.vol(); G.audio.fx('warp'); load(b.dataset.id); } }); $('#pz').addEventListener('click', () => { if (G.mode === 'play') pause(true); }); $('#skip').addEventListener('click', () => G.cut?.finish(true)); $('#dlg').addEventListener('click', () => { if (G.cut) G.cut.tap = true; }); $('#c').addEventListener('pointerdown', () => { G.audio.start(); if (G.cut) G.cut.tap = true; }); for (const k of ['keydown', 'pointerdown']) addEventListener(k, () => { if (G.audio.c?.state !== 'running') G.audio.start(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (G.mode === 'play') pause(true); G.audio.c?.suspend(); } else G.audio.c?.resume(); });
  $('#fs')?.addEventListener('click', () => { const d = document; (d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen())?.catch?.(() => { ui.toast('Fullscreen is blocked here', 'Open the page in its own tab'); }); });
  Object.assign(G, { load, loadHub, LV: GAME.levels, Cut, THREE });
}
window.G = G;
/** Run the game that defineGame() described. */
export const start = boot;
