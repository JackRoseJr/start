// Dab and the Colourless Book: game runtime (levels, entities, bosses, cutscenes, overworld, rendering).
(() => {
'use strict';
const { T, PW, PH, K } = Phys, VW = 1280, VH = 720, INK = '#3A2E27';
const { WORLDS, OW, CUTS } = STORY, LEVELS = Levels.LEVELS;
const cv = document.getElementById('c'), sctx = cv.getContext('2d', { alpha: false }), fcv = document.getElementById('f'), hc = document.getElementById('h'), hctx = hc.getContext('2d'), stage = document.getElementById('stage');
let ctx = sctx; // ctx points at the layer being painted: scene (sctx), actors (ex) or the crisp interface on top (hctx)
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const Wc = mk(2, 2), Ec = mk(2, 2), Mv = mk(2, 2), wx = Wc.getContext('2d'), ex = Ec.getContext('2d'), mvx = Mv.getContext('2d');
const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const q = new URLSearchParams(location.search), HEADLESS = q.has('headless');

// ================= resolution =================
// RS = device pixels per game unit. 3 = 3840x2160, 2 = 2560x1440, 1.5 = 1920x1080, 1 = 1280x720.
const RES = [1, 1.5, 2, 3], RESN = ['auto', '720p', '1080p', '1440p', '4K']; let RS = 0, autoCap = 3;
function wantRS() { if (SET.q) return RES[SET.q - 1]; const need = Math.min(innerWidth / VW, innerHeight / VH) * (devicePixelRatio || 1); return Math.min(autoCap, RES.find(r => r >= need - .06) || 3); }
const resLabel = () => (SET.q ? RESN[SET.q] : 'auto') + ` (${VW * RS} \u00D7 ${VH * RS})`;
function setRes(r) {
  if (r === RS) return; RS = r;
  for (const [c, x] of [[cv, sctx], [hc, hctx], [Wc, wx], [Ec, ex], [Mv, mvx]]) { c.width = VW * r; c.height = VH * r; x.setTransform(r, 0, 0, r, 0, 0); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; }
  flushChunks(); plates.clear(); glows.clear(); for (const n in GR) if (n !== 'core') { GR[n].drop(); delete GR[n]; }
}

// ================= assets =================
// Pictures load in groups: core (Dab, items, cover), story (bosses, feelings, story scenes), wN (world N ground, props, backdrops) and mN (map N).
const SP = {}, GR = {}, PIC = {}; let MAN = null, loaded = 0, total = 0, paper = null, paperImg = null, ready = false, noBmp = false;
async function grab(file, opt) {
  try { const b = await (await fetch('assets/' + file)).blob(); if (!noBmp && window.createImageBitmap) { try { return await (opt ? createImageBitmap(b, opt) : createImageBitmap(b)); } catch (e) { if (!opt) noBmp = true; else return await createImageBitmap(b); } }
    const u = URL.createObjectURL(b), im = new Image(); im.src = u; await im.decode(); return im; } catch (e) { console.warn('missing', file); return null; }
}
function group(n) {
  if (GR[n]) { GR[n].at = performance.now(); return GR[n]; }
  const g = GR[n] = { ok: false, at: performance.now(), n: 0, m: 0, keep: [], dead: false, drop() { this.dead = true; for (const [o, k] of this.keep) { const b = o[k]; o[k] = null; if (b && b.close) b.close(); } } }, jobs = [];
  const add = (o, k, f, opt) => { g.m++; jobs.push(async () => { const b = await grab(f, opt); if (g.dead) { b && b.close && b.close(); return; } o[k] = b; g.keep.push([o, k]); g.n++; if (n === 'core') loaded++; }); };
  const pics = n === 'core' ? ['cs_cover'] : n === 'story' ? ['cs_desk', 'cs_desk_day', 'cs_gutter', 'cs_endpage'] : n[0] === 'w' ? [`bg${n[1]}_far`, `bg${n[1]}_near`] : ['ow' + n[1]];
  for (const pg of MAN.pages[n] || []) for (const k in pg.files) add(pg, k, pg.files[k]);
  // unpack pictures no larger than this screen needs; maps and story scenes keep a little spare for the camera moving in
  const zz = n === 'core' ? 3 : n[0] === 'w' ? RS : Math.min(3, RS * 1.25), opt = zz < 3 ? { resizeWidth: VW * zz, resizeHeight: VH * zz, resizeQuality: 'high' } : null;
  for (const p of pics) { PIC[p] = PIC[p] || {}; for (const k in MAN.pics[p]) add(PIC[p], k, MAN.pics[p][k], opt); }
  if (n === 'core') { total = g.m; add(window, '__paper', 'paper.webp'); }
  const run = async () => { while (jobs.length) await jobs.shift()(); }; Promise.all([run(), run(), run(), run()]).then(() => { g.ok = !g.dead; });
  if (n[0] === 'w' || n[0] === 'm') { const o = Object.keys(GR).filter(k => k[0] === n[0] && k !== n).sort((a, b) => GR[b].at - GR[a].at); o.slice(1).forEach(k => { GR[k].drop(); delete GR[k]; }); }
  return g;
}
const needs = () => scene === 'level' && Lv ? ['story', 'w' + Lv.def.world] : scene === 'ow' && OWS ? ['story', 'm' + OWS.w] : scene === 'credits' ? ['story'] : scene === 'cut' && CUT ? ['story'].concat(CUT.shots.filter(s => s.bg.startsWith('ow')).map(s => 'm' + s.bg[2])) : [];
const waiting = () => needs().filter(n => !group(n).ok);
function loadAssets(cb) {
  fetch('assets/atlas.json').then(r => r.json()).then(m => {
    MAN = m; for (const g in m.pages) for (const pg of m.pages[g]) for (const it of pg.items) { it.pg = pg; SP[it.id] = it; }
    const g = group('core'), t = setInterval(() => { if (!g.ok) return; clearInterval(t); paperImg = window.__paper; paper = makePaper(); cb(); if (!HEADLESS) { group('story'); setTimeout(() => group('m' + (typeof lastWorld === 'function' ? lastWorld() : 1)), 600); } }, 30);
  });
}
function spr(c, id, x, y, o = {}) {
  const s = SP[id]; if (!s) return; const im = s.pg[o.layer || 'real']; if (!im) return;
  const sc = (o.s ?? .5) / s.k; c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.flip) c.scale(-1, 1); if (o.sx || o.sy) c.scale(o.sx || 1, o.sy || 1); if (o.a !== undefined) c.globalAlpha *= o.a;
  c.drawImage(im, s.x, s.y, s.w, s.h, -s.ax * sc, -s.ay * sc, s.w * sc, s.h * sc); c.restore();
}
function makePaper() { const p = sctx.createPattern(paperImg, 'repeat'); try { p.setTransform(new DOMMatrix().scale(.5)); } catch (e) { } return p; }
// soft light and shadow, drawn once and reused
const glows = new Map();
function glow(col, hard = 0) { const k = col + hard; let g = glows.get(k); if (!g) { g = mk(128, 128); const x = g.getContext('2d'), r = x.createRadialGradient(64, 64, 0, 64, 64, 64), a = q => col.replace(/[\d.]+\)$/, m => (parseFloat(m) * q).toFixed(3) + ')'); r.addColorStop(0, a(1)); r.addColorStop(.25 + hard * .5, a(.55 + hard * .4)); r.addColorStop(1, a(0)); x.fillStyle = r; x.fillRect(0, 0, 128, 128); glows.set(k, g); } return g; }
const light = (c, x, y, r, col, add = true) => { if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(glow(col), x - r, y - r, r * 2, r * 2); if (add) c.globalCompositeOperation = 'source-over'; };
const shadow = (c, x, y, w, a = .42) => { c.save(); c.globalAlpha *= a; c.drawImage(glow('rgba(20,12,16,1)', .3), x - w, y - w * .22, w * 2, w * .44); c.restore(); };

// ================= audio helpers / input / save =================
let SAVE = { done: {}, seen: {}, best: {} }; const SET = { shake: 1, fx: 2, assist: 0, q: 0 }; try { Object.assign(SET, JSON.parse(localStorage.getItem('dab4k_set_v1') || '{}')); } catch (e) { } const MAXH = () => SET.assist ? 5 : 3; const saveSet = () => { try { localStorage.setItem('dab4k_set_v1', JSON.stringify(SET)); } catch (e) { } };
try { const s = localStorage.getItem('dab4k_save_v1'); if (s) SAVE = Object.assign(SAVE, JSON.parse(s)); } catch (e) { }
const save = () => { try { localStorage.setItem('dab4k_save_v1', JSON.stringify(SAVE)); } catch (e) { } };
const keys = {}, edge = {}; let inputOverride = null, remapWait = false, remapSel = 0; const REMAP = [['j', 'Jump'], ['d', 'Dash / attack'], ['run', 'Run']];
const KM = { KeyC: 'run', ControlLeft: 'run', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'j', KeyW: 'j', Space: 'j', KeyZ: 'j', KeyK: 'j', KeyX: 'd', KeyR: 'restart', KeyH: 'help', KeyF: 'full', Minus: 'vdn', Equal: 'vup', NumpadSubtract: 'vdn', NumpadAdd: 'vup', ShiftLeft: 'd', ShiftRight: 'd', KeyJ: 'd', Enter: 'ok', Escape: 'esc', KeyP: 'esc', KeyM: 'm', KeyQ: 'prev', KeyE: 'next', ArrowDown: 'dn', KeyS: 'dn', Tab: 'next' };
function applyBinds() { for (const a in (SET.bind || {})) KM[SET.bind[a]] = a; }
addEventListener('keydown', e => { if (remapWait) { e.preventDefault(); if (e.code !== 'Escape') { SET.bind = SET.bind || {}; SET.bind[REMAP[remapSel][0]] = e.code; KM[e.code] = REMAP[remapSel][0]; saveSet(); } remapWait = false; return; } const k = KM[e.code]; if (!k) return; e.preventDefault(); Aud.init(); if (e.code === 'ArrowUp' || e.code === 'KeyW') edge.up = true; if (!keys[k]) edge[k] = true; keys[k] = true; if (k === 'j' && e.code === 'Space') { if (!keys.okS) edge.ok = true; keys.okS = true; } });
applyBinds();
addEventListener('keyup', e => { const k = KM[e.code]; if (!k) return; keys[k] = false; if (e.code === 'Space') keys.okS = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
function touchSetup() {
  if (!('ontouchstart' in window) && !q.has('touch')) return; const el = document.getElementById('touch'); el.style.display = 'flex';
  el.querySelectorAll('[data-k]').forEach(b => { const k = b.dataset.k; const on = e => { e.preventDefault(); Aud.init(); if (!keys[k]) edge[k] = true; keys[k] = true; if (k === 'j') edge.ok = true; }, off = e => { e.preventDefault(); keys[k] = false; }; b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off); });
  cv.addEventListener('pointerdown', () => { Aud.init(); edge.ok = true; });
}
let padPrev = {};
function pollPad() {
  const g = (navigator.getGamepads ? [...navigator.getGamepads()] : []).find(x => x && x.connected); if (!g) return null;
  const b = i => g.buttons[i] && g.buttons[i].pressed, ax = g.axes[0] || 0, ay = g.axes[1] || 0;
  const st = { l: ax < -.4 || b(14), r: ax > .4 || b(15), j: b(0), run: b(7) || b(4), d: b(2) || b(1) || b(5), esc: b(9) || b(8), up: ay < -.5 || b(12), dn: ay > .5 || b(13) };
  for (const k in st) if (st[k] && !padPrev[k]) { Aud.init(); if (k === 'j') { edge.j = true; edge.ok = true; } else edge[k] = true; }
  padPrev = st; return st;
}
function readInput() {
  if (inputOverride) return inputOverride;
  const pd = pollPad(), i = { l: keys.l ? 1 : 0, r: keys.r ? 1 : 0, j: keys.j ? 1 : 0, jp: edge.j ? 1 : 0, d: edge.d ? 1 : 0, run: keys.run ? 1 : 0, walk: keys.dn ? 1 : 0 };
  if (pd) { if (pd.l) i.l = 1; if (pd.r) i.r = 1; if (pd.j) i.j = 1; if (pd.run) i.run = 1; if (pd.dn) i.walk = 1; }
  if (Lv && scene === 'level' && Lv.inRev) { const t = i.l; i.l = i.r; i.r = t; } return i;
}

// ================= state =================
const medalOf = id => { const d = SAVE.done[id], l = LEVELS.find(x => x.id === id); if (!d || !l || !d.time) return 0; const par = l.par || Math.round(l.W * T / 3.0 / 60); return d.time <= par ? 3 : d.time <= par * 1.35 ? 2 : 1; };
const MEDAL = [null, ['bronze', '#B9784A'], ['silver', '#A9B2B8'], ['gold', '#E3B82F']];
const pagePct = () => { let n = 0; for (const l of LEVELS) { const d = SAVE.done[l.id]; if (d) { n++; if ((d.stars || 0) >= 3) n++; if (medalOf(l.id) === 3) n++; } } return Math.round(n / (LEVELS.length * 3) * 100); };
const COSTUMES = [['Terracotta', '', () => true], ['Berry', 'hue-rotate(320deg) saturate(1.2)', () => completed('1-4')], ['Ocean', 'hue-rotate(185deg) saturate(1.1)', () => completed('2-4')], ['Moss', 'hue-rotate(85deg)', () => completed('3-4')], ['Gold', 'sepia(.7) saturate(2.4) brightness(1.1)', () => completed('5-4')]];
const costumeOK = i => COSTUMES[i][2]();
let lookSel = 0, lookDots = null;
function applyLook() {
  const k = LOOKS[scene === 'looks' ? lookSel : (SET.look || 0)]; if (!k || !k.p) return; const c = sctx; c.save();
  if (k.f) { c.filter = k.f; c.drawImage(cv, 0, 0, cv.width, cv.height, 0, 0, VW, VH); c.filter = 'none'; }
  c.globalCompositeOperation = 'multiply'; c.globalAlpha = k.pa; c.fillStyle = k.p; c.fillRect(0, 0, VW, VH);
  c.globalCompositeOperation = 'overlay'; c.globalAlpha = k.aa; c.fillStyle = k.a; c.fillRect(0, 0, VW, VH);
  c.globalCompositeOperation = 'multiply'; c.globalAlpha = 1;
  if (k.vg) { const g = c.createRadialGradient(VW / 2, VH / 2, VH * .4, VW / 2, VH / 2, VH * .95); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k.vg})`); c.fillStyle = g; c.fillRect(0, 0, VW, VH); }
  if (k.scan) { c.fillStyle = 'rgba(0,0,0,.09)'; for (let y = 0; y < VH; y += 3) c.fillRect(0, y, VW, 1); }
  if (k.dots) { if (!lookDots) { const d = mk(8, 8), x = d.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 8, 8); x.fillStyle = 'rgba(0,0,0,.13)'; x.beginPath(); x.arc(4, 4, 1.6, 0, 7); x.fill(); lookDots = c.createPattern(d, 'repeat'); } c.fillStyle = lookDots; c.fillRect(0, 0, VW, VH); }
  c.restore();
}
function looksUpdate() {
  const N = LOOKS.length; if (edge.r) { lookSel = (lookSel + 1) % N; Aud.sfx('ui'); } else if (keys.l && edge.l) { lookSel = (lookSel + N - 1) % N; Aud.sfx('ui'); } else if (edge.dn) { lookSel = Math.min(N - 1, lookSel + 4); Aud.sfx('ui'); } else if (edge.up) { lookSel = Math.max(0, lookSel - 4); Aud.sfx('ui'); }
  if (edge.ok) { SET.look = lookSel; saveSet(); Aud.sfx('win'); scene = 'title'; } else if (edge.esc) { scene = 'title'; }
}
function drawLooks() {
  pic(sctx, 'cs_cover'); ctx = hctx; ctx.fillStyle = 'rgba(24,14,8,.35)'; ctx.fillRect(0, 0, VW, VH);
  const per = 16, page = Math.floor(lookSel / per), pages = Math.ceil(LOOKS.length / per); ptext('Choose a look', 40, 62, 52, 'left'); ptext(`${lookSel + 1} / ${LOOKS.length}   page ${page + 1}/${pages}   \u2190 \u2192 \u2191 \u2193 move \u00B7 Enter pick \u00B7 Esc back`, VW - 40, 58, 24, 'right');
  for (let q = 0; q < per; q++) { const i = page * per + q; if (i >= LOOKS.length) break; const k = LOOKS[i], cx = 40 + (q % 4) * 305, cy = 92 + Math.floor(q / 4) * 150, sel = i === lookSel;
    plate(cx, cy, 285, 132, 1); if (sel) { ctx.strokeStyle = '#C8492F'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(cx + 2, cy + 2, 281, 128, 9); ctx.stroke(); }
    ctx.save(); ctx.font = '700 28px Caveat'; let nm = k.name; while (ctx.measureText(nm).width > 255 && nm.length > 4) nm = nm.slice(0, -2); if (nm !== k.name) nm += '\u2026'; ctx.restore(); text(ctx, nm, cx + 16, cy + 38, 28, '#3A2E27'); text(ctx, k.cat, cx + 16, cy + 62, 20, '#7A6E60');
    const ch = k.chips || ['#4E8FC8', '#C9573F', '#6B8F3A']; ch.forEach((col, j) => { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(cx + 16 + j * 56, cy + 78, 48, 36, 6); ctx.fill(); const g = ctx.createLinearGradient(0, cy + 78, 0, cy + 114); g.addColorStop(0, 'rgba(255,255,255,.45)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); ctx.fillStyle = g; ctx.fill(); });
    if (i === (SET.look || 0)) text(ctx, 'in use', cx + 270, cy + 110, 22, '#5C7F46', 'right'); }
  ctx = sctx;
}
const CUTKEYS = ['prologue', 'after1', 'after2', 'after3', 'after4', 'finale', 'epilogue']; let titleCut = 0;
const ENC = ['Again! Penny believes in you.', 'Every blot started as a slip. Go again!', 'Nearly! Try the next ledge a touch earlier.', 'Dab never gives up. Neither do you.', 'Deep breath. Page-turn. Go!'];
const TAUNTS = [null, 'Big Smudge: \u201CMy page now! Colour is MESSY!\u201D', 'Captain Smudge: \u201CArr, a pigment! Walk the plank!\u201D', 'Smoke Blot: \u201CPuff! Nothing but grey up here.\u201D', 'Frost Blot: \u201CBrrr... let me freeze that smile.\u201D', 'The Blot: \u201CI was the first mistake. Now I am the last page.\u201D'];
let hitstop = 0, slow = 0, showHelp = false, pauseSel = 0, toasts = [], pops = [], credT = 0;
let scene = 'title', frame = 0, Lv = null, OWS = null, CUT = null, banner = null, fade = { a: 0, to: 0, cb: null }, titleSel = 0, musicWorld = -1, paused = false, flags = { noEnemies: false, god: false };
const mask = { c: null, x: null };
function go(fn) { fade = { a: fade.a, to: 1, cb: fn, spd: .06 }; }
const completed = id => !!SAVE.done[id];
const worldUnlocked = w => w === 1 || completed((w - 1) + '-4');

// ================= level loading =================
const TERRAIN = new Set('#BCIV^~=Su.w><zxkevJ'.split(''));
function loadLevel(id) {
  const def = LEVELS.find(l => l.id === id), rows = []; const ents = []; let start = null, goal = null, boss = null, total = 0; const ys = []; let vcW = 0, vcG = 0;
  for (let y = 0; y < def.H; y++) {
    let r = ''; for (let x = 0; x < def.W; x++) {
      const c = def.rows[y][x]; if (TERRAIN.has(c)) { r += c; continue; } r += '.';
      const ex = x * T, ey = y * T;
      if (c === 'P') start = [ex + 11, ey + 8]; else if (c === 'G') goal = [x, y];
      else if (c === 'K') ents.push({ t: 'ck', x: ex + 24, y: ey + 48, on: false }); else if (c === 'o') { ents.push({ t: 'drop', x: ex + 24, y: ey + 24, got: false, ph: x }); total++; }
      else if (c === '*') ents.push({ t: 'swatch', x: ex + 24, y: ey + 24, got: false });
      else if (c === 's') ents.push({ t: 'snail', x: ex + 24, y: ey + 48, vx: -.55, dead: 0, face: -1 });
      else if (c === 'h') ents.push({ t: 'heart', x: ex + 24, y: ey + 24, got: false });
      else if (c === 'g') { const wk = (vcW++), w = def.world, e = { t: 'walker', x: ex + 24, y: ey + 48, vx: -1.1, vy: 0, hp: 1, dead: 0, face: -1 }; const vr = wk % 2 === 1 ? (w === 2 ? 'hop' : w === 3 ? 'fast' : w === 4 ? 'armor' : (wk % 4 === 1 ? 'armor' : 'hop')) : (w >= 4 && wk % 4 === 2 ? 'fast' : null); if (w >= 2 && vr) { e.v = vr; if (vr === 'armor') e.vx = -.8; if (vr === 'fast') e.vx = -1.9; if (vr === 'hop') { e.hy = 0; e.hv = 0; e.hc = 50 + (x * 7) % 50; } } ents.push(e); }
      else if (c === 'b') { const gk = (vcG++), e = { t: 'gull', x: ex + 24, y: ey + 24, bx: ex + 24, by: ey + 24, ph: x * .7, dead: 0 }; if (def.world >= 3 && (gk % 2 === 1 || def.world >= 4)) { e.sw = 'patrol'; e.tm = 0; } ents.push(e); }
      else if (c === 'n') ents.push({ t: 'nib', x: ex + 24, y: ey + 48, ph: x });
      else if (c === 'd') ents.push({ t: 'dripper', x: ex + 24, y: ey + 24, cd: 40 + (x * 13) % 90 });
      else if (c === 'i') ents.push({ t: 'icicle', x: ex + 24, y: ey + 6, y0: ey + 6, fall: false, vy: 0 });
      else if (c === 'X') boss = { t: 'boss', kind: def.boss, x: ex + 24, y: ey + 48 };
      else if (c === 'O') { ents.push({ t: 'drop', gold: true, x: ex + 24, y: ey + 24, got: false, ph: x }); total += 5; }
      else if (c === 'p') ents.push({ t: 'shield', x: ex + 24, y: ey + 24, got: false });
      else if (c === 'U') ents.push({ t: 'oneup', x: ex + 24, y: ey + 24, got: false });
      else if (c === 'E') ents.push({ t: 'xexit', x: ex + 24, y: ey + 24, got: false });
      else if (c === 'Y') ents.push({ t: 'warp', x: ex + 24, y: ey + 24, got: false });
      else if (c === 'y') ys.push([x, y]);
      else if (c === 'T') ents.push({ t: 'pad', x: ex + 24, y: ey + 48 });
      else if (c === 'm' || c === 'M') { if (def.rows[y][x - 1] !== c) { let n = 1; while (def.rows[y][x + n] === c) n++; ents.push({ t: 'mp', v: c === 'M', x0: ex + n * T / 2, x: ex + n * T / 2, y0: ey, y: ey, w: n * T, r: 72, per: c === 'M' ? 250 : 310, dx: 0, dy: 0, act: false, t0: 0 }); } }
      else if (c === 'c') ents.push({ t: 'crush', x: ex + 24, y0: ey, y: ey, st: 'wait', tm: 60 + (x * 37) % 90, vy: 0, shk: 0 });
      else if (c === 'q') ents.push({ t: 'swing', ax: ex + 24, ay: ey + 24, len: 302, amp: .8, per: 170, ph: x * .7, bx: ex + 24, by: ey + 300 });
      else if (c === 'r') ents.push({ t: 'spin', ax: ex + 24, ay: ey + 24, len: 112, w: (x % 2 ? 1 : -1) * .024, ph: x });
      else if (c === 'R') ents.push({ t: 'roll', x: ex + 24, y: ey + 48, vx: -2, rot: 0, dead: 0 });
      else if (c === 'f') ents.push({ t: 'jet', x: ex + 24, y: ey + 48, ph: (x * 23) % 220 });
      else if (c === 'Q' || c === 'W') ents.push({ t: 'turret', k: c === 'Q' ? 'bolt' : 'lob', x: ex + 24, y: ey + 48, cd: 70 + (x * 13) % 60, tele: 0, face: -1 });
    }
    rows.push(r);
  }
  Phys.SOLID[107] = 1; const gates = []; for (let y = 0; y < def.H; y++) for (let x = 0; x < def.W; x++) if (rows[y][x] === 'k') gates.push([x, y]);
  def.par = def.par || Math.round(def.W * T / 3.0 / 60);
  for (const e of ents) {
    if (e.t === 'warp') { const q2 = ys.filter(a => a[0] * T > e.x).sort((a, b) => a[0] - b[0])[0]; if (q2) { e.tx = q2[0] * T + 11; e.ty = q2[1] * T + 8; } else e.got = true; }
    if (e.t === 'crush') { let fy = Math.floor(e.y0 / T) + 1; const col = Math.floor(e.x / T); while (fy < def.H && !Phys.SOLID[rows[fy].charCodeAt(col)]) fy++; e.floor = fy * T - T; }
    const tx0 = Math.floor(e.x / T), ty0 = Math.floor(e.y / T), zi = (def.secrets || []).findIndex(r2 => tx0 >= r2.x0 && tx0 <= r2.x1 && ty0 >= r2.y0 && ty0 <= r2.y1); if (zi >= 0) e.zi = zi;
  }
  for (const d of def.demos || []) ents.push({ t: 'demo', x: d.x * T + 24, y: d.y * T, n: d.n, kind: d.kind, st: 0, tm: 0, px: d.x * T + 24 });
  const world = Phys.makeWorld(rows), p = Phys.newPlayer(start[0], start[1]);
  const m = mk(Math.ceil(def.W * T / MK), Math.ceil(def.H * T / MK)); mask.c = m; mask.x = m.getContext('2d');
  for (let i = ents.length - 1; i >= 0; i--) { const e = ents[i]; if (['walker', 'snail', 'gull', 'nib', 'roll', 'turret'].includes(e.t) && Math.hypot((e.x || 0) - start[0], (e.y || 0) - start[1]) < 240) ents.splice(i, 1); }
  Lv = { def, w: world, p, ents, goal, total, got: 0, sw: 0, hearts: MAXH(), inv: 0, lives: 3, shield: false, sec: (def.secrets || []).map(r2 => Object.assign({ rev: false }, r2)), chase: def.chase ? { x: start[0] - def.chase.behind, wait: def.chase.delay } : null, tide: def.tide ? { y: def.H * T + 60 } : null, ride: null, air: 100, gates, gateOpen: false, camMin: 0, wasSw: false, cause: '', inRev: false, ck: { x: start[0], y: start[1] }, cam: { x: start[0] - 400, y: 0 }, t: 0, deaths: 0, state: 'play', st: 0, crum: new Map(), regrow: [], parts: [], shots: [], boss: null, face: 1, lastStamp: [-999, -999], hint: -1, hintT: 0, djT: 0, trail: [], goalOpen: !def.boss, abil: def.abilities, flood: null, bgW: def.world, sq: 0, combo: 0, comboT: 0, score: 0, stompChain: 0, amb: makeAmb(def.world), crit: makeCrit(def.world), spawnT: 0, flash: 0, stars: 0 };
  if (boss) Lv.boss = newBoss(boss, def);
  Lv.zmap = new Map(); (def.secrets || []).forEach((r2, i) => { for (let yy = r2.y0; yy <= r2.y1; yy++) for (let xx = r2.x0; xx <= r2.x1; xx++) Lv.zmap.set(yy * def.W + xx, i); });
  prepLevel();
  Lv.cam.y = clamp(p.y - 400, 0, def.H * T - VH); Lv.cam.x = clamp(Lv.cam.x, 0, def.W * T - VW);
  stamp(start[0], start[1], 420);
  banner = { t: 0, w: def.world, name: def.name, id: def.id }; toasts.length = 0; if (def.boss) toasts.push(TAUNTS[def.world]); pops.length = 0; Aud.sfx('start');
  if (def.id === '3-1') toasts.push('Double jump unlocked! Press jump again in the air.'); if (def.id === '5-1') toasts.push('Dash unlocked! Press Shift or X.');
  Aud.music(WORLDS[def.world].music, !!def.boss); musicWorld = def.world;
}
function makeAmb(w) { const a = []; for (let i = 0; i < 46; i++) a.push({ x: Math.random() * VW, y: Math.random() * VH, v: Math.random(), ph: Math.random() * 6 }); return a; }
function makeCrit(w) { const c = []; if (w === 1) for (let i = 0; i < 3; i++) c.push({ k: 'fly', x: i * 500, y: 180 + i * 90, f: .6 + i * .2, ph: i * 2 }); if (w === 1 || w === 3) for (let i = 0; i < 3; i++) c.push({ k: 'bird', x: i * 700 + 200, y: 80 + i * 50, f: .3 + i * .1, ph: i }); return c; }
// Colour returns through wet, ragged-edged paint blooms.
const MK = 6; let brushes = null, maskVer = 0;
function makeBrushes() {
  brushes = []; for (let b = 0; b < 4; b++) { const n = 160, c = mk(n, n), x = c.getContext('2d'), id = x.createImageData(n, n), d = id.data, ph = [0, 1, 2, 3, 4].map(i => hash(b * 17 + i) * 6.28);
    for (let yy = 0; yy < n; yy++) for (let xx = 0; xx < n; xx++) { const dx = xx - n / 2, dy = yy - n / 2, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy) / (n / 2); const e = .74 + .055 * Math.sin(a * 3 + ph[0]) + .045 * Math.sin(a * 5 + ph[1]) + .035 * Math.sin(a * 9 + ph[2]) + .025 * Math.sin(a * 17 + ph[3]) + .02 * Math.sin(a * 31 + ph[4]); const g = (hash(xx * 1.7 + yy * 91.3 + b) - .5) * .05; const v = clamp((e + g - r) / .13, 0, 1); const i = (yy * n + xx) * 4; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = v * v * (3 - 2 * v) * 255; } x.putImageData(id, 0, 0); brushes.push(c); }
}
function bloomAt(c, x, y, r, s) { if (!brushes) makeBrushes(); const R = r * 1.3 * s; c.save(); c.translate(x * s, y * s); c.rotate(Math.random() * 6.28); c.drawImage(brushes[Math.random() * 4 | 0], -R, -R, R * 2, R * 2); c.restore(); }
function stamp(x, y, r) {
  bloomAt(mask.x, x, y, r, 1 / MK); maskVer++; if (!Lv || !Lv.rv) return; const W = Lv.w.W, H = Lv.w.H, q = r * .72;
  for (let ty = Math.max(0, Math.floor((y - q) / T)); ty <= Math.min(H - 1, Math.floor((y + q) / T)); ty++) for (let tx = Math.max(0, Math.floor((x - q) / T)); tx <= Math.min(W - 1, Math.floor((x + q) / T)); tx++) if (Math.hypot(tx * T + 24 - x, ty * T + 24 - y) < q - 34) Lv.rv[ty * W + tx] = 1;
}
function ch(tx, ty) { return String.fromCharCode(Phys.tile(Lv.w, tx, ty)); }
function setTile(tx, ty, c) { Lv.w.g[ty * Lv.w.W + tx] = c.charCodeAt(0); }
function burst(x, y, col, n = 8, sp = 3) { for (let i = 0; i < n; i++) { const a = Math.random() * 7; Lv.parts.push({ x, y, vx: Math.cos(a) * sp * Math.random(), vy: Math.sin(a) * sp * Math.random() - 1.5, l: 26 + Math.random() * 14, col, r: 2 + Math.random() * 3 }); } }

// ================= bosses =================
const BOSS = { smudge: { hp: 3, atk: ['charge'] }, captain: { hp: 3, atk: ['leap'] }, smoke: { hp: 3, atk: ['rain'] }, frost: { hp: 3, atk: ['spit'] }, blot: { hp: 6, atk: ['charge'] } };
function newBoss(b, def) {
  const d = BOSS[b.kind], floor = (def.H - 5) * T;
  return { kind: b.kind, x: b.x, y: floor, floor, vx: 0, vy: 0, hp: d.hp, max: d.hp, mode: 'idle', st: 'wait', t: 50, face: -1, hurt: 0, calm: false, hov: 0, n: 0, left: 2 * T + 60, right: (def.W - 2) * T - 60 };
}
function bossAtk(b) { const L = Lv; if (b.kind !== 'blot') return BOSS[b.kind].atk[0]; const ph = b.hp > 4 ? 0 : b.hp > 2 ? 1 : 2; const opts = [['charge'], ['leap', 'rain'], ['charge', 'spit', 'rain']][ph]; return opts[(b.n++) % opts.length]; }
function bossUpdate(b) {
  const L = Lv, p = L.p, px = p.x + PW / 2, spd = 1 + (b.max - b.hp) * .12; b.t--;
  if (b.hurt > 0) { b.hurt--; if (b.hurt === 0) { if (b.hp <= 0) { b.calm = true; b.mode = 'calm'; L.goalOpen = true; slow = 90; Aud.sfx('calm'); for (let i = 0; i < 24; i++) burst(b.x, b.y - 60, ['#C9573F', '#E9A23B', '#4E8FB0', '#7FA04A', '#9A7AC0'][i % 5], 1, 4); stamp(b.x, b.y, 900); L.hearts = 3; } else { b.mode = 'idle'; b.st = 'wait'; b.t = 40; } } return; }
  if (b.calm) return;
  b.vy += .55; b.y += b.vy; if (b.y > b.floor) { b.y = b.floor; b.vy = 0; }
  if (b.mode === 'idle') { b.face = px < b.x ? -1 : 1; if (b.t <= 0) { b.mode = bossAtk(b); b.st = 'tele'; b.t = 36; b.n = b.n || 0; } if (b.kind === 'smoke' || (b.kind === 'blot' && false)) { } return; }
  if (b.mode === 'stun') { if (b.t <= 0) { b.mode = 'idle'; b.t = 30; } return; }
  if (b.mode === 'charge') {
    if (b.st === 'tele') { b.face = px < b.x ? -1 : 1; if (b.t <= 0) { b.st = 'go'; b.dir = b.face; Aud.sfx('whoosh'); } }
    else { b.x += b.dir * 5.2 * spd; if (b.x < b.left || b.x > b.right) { b.x = clamp(b.x, b.left, b.right); b.mode = 'stun'; b.t = 150; Aud.sfx('boss'); L.shake = 14; } }
  } else if (b.mode === 'leap') {
    if (b.st === 'tele') { if (b.t <= 0) { b.st = 'air'; b.vy = -14; b.vx = clamp((px - b.x) / 42, -6, 6); Aud.sfx('whoosh'); } }
    else if (b.st === 'air') { b.x = clamp(b.x + b.vx, b.left, b.right); if (b.vy === 0 && b.y >= b.floor) { b.st = 'land'; b.mode = 'stun'; b.t = 130; L.shake = 16; Aud.sfx('boss'); for (const d of [-1, 1]) L.shots.push({ k: 'wave', x: b.x, y: b.floor - 14, vx: d * 3.2 * spd, vy: 0, l: 90 }); } }
  } else if (b.mode === 'rain') {
    if (b.st === 'tele') { b.y = lerp(b.y, b.floor - 230, .08); b.vy = 0; if (b.t <= 0) { b.st = 'drop'; b.n2 = 0; b.t = 40; } }
    else if (b.st === 'drop') { b.vy = 0; b.y = b.floor - 230 + Math.sin(frame * .08) * 8; b.x += (clamp(px, b.left, b.right) - b.x) * .02; if (b.t <= 0) { L.shots.push({ k: 'drop', x: b.x + (Math.random() - .5) * 40, y: b.y - 20, vx: 0, vy: 2, l: 200 }); b.t = 50; if (++b.n2 >= 4) { b.st = 'fall'; } } }
    else if (b.st === 'fall') { b.vy = 0; b.y += 6; if (b.y >= b.floor) { b.y = b.floor; b.mode = 'stun'; b.t = 150; Aud.sfx('boss'); L.shake = 12; } }
  } else if (b.mode === 'spit') {
    if (b.st === 'tele') { b.face = px < b.x ? -1 : 1; if (b.t <= 0) { b.st = 'shoot'; b.n2 = 0; b.t = 20; } }
    else if (b.st === 'shoot') { b.face = px < b.x ? -1 : 1; if (b.t <= 0) { const high = b.n2 % 2; L.shots.push({ k: 'ice', x: b.x + b.face * 50, y: b.floor - (high ? 90 : 18), vx: b.face * 4.6 * spd, vy: 0, l: 220 }); Aud.sfx('shoot'); b.t = 54; if (++b.n2 >= 3) { b.mode = 'stun'; b.t = 160; } } }
  }
}
function bossBox(b) { return { x: b.x - 42, y: b.y - 84, w: 84, h: 84 }; }

// ================= level update =================
const TIPS = { ink: 'Ink swallows you. Jump earlier, or use the perches.', scribble: 'Scribbles bite. Hop over them.', fall: 'You fell off the page. Look before you leap.', crush: 'Crushed! Wait for the shake, then run through.', swing: 'Time the swing, then go.', spin: 'Slip through the gap in the spinning arm.', jet: 'Wait for the flame to die down.', bolt: 'Jump the ink shot, or hide behind a block.', tide: 'The tide caught you. Keep climbing!', chase: 'The Eraser caught you. Keep running!', enemy: 'Stomp it from above, or dash through it.', air: 'Out of breath! Surface sooner.' };
function die(src) { const L = Lv; if (L.state !== 'play') return; if (src) L.cause = src; L.shake = 14; hitstop = 5; L.state = 'dead'; L.st = 0; L.deaths++; L.lives--; { const st = SAVE.stats || (SAVE.stats = { deaths: 0, t: 0 }); st.deaths++; } Aud.sfx('hurt'); burst(L.p.x + 13, L.p.y + 20, '#C9573F', 18, 4); }
function hurt(src) {
  const L = Lv; if (L.inv > 0 || L.state !== 'play' || flags.god) return; L.cause = src || 'enemy';
  if (L.shield) { L.shield = false; L.inv = 80; L.shake = 6; hitstop = 4; Aud.sfx('warn'); burst(L.p.x + 13, L.p.y + 20, '#9CC7DC', 18, 4); pops.push({ x: L.p.x + 13, y: L.p.y - 10, t: 50, s: 'pop!' }); return; } L.hearts--; Aud.sfx('hurt'); L.inv = 100; L.shake = 12; hitstop = 6; L.combo = 0; const p = L.p; p.vy = -6; p.vx = -p.face * 4; if (L.hearts <= 0) die();
}
function oneUp() { const L = Lv; L.lives = Math.min(9, L.lives + 1); Aud.sfx('heal'); pops.push({ x: L.p.x + 13, y: L.p.y - 20, t: 60, s: '+1 try' }); }
function winNow(gx, gy) { const L = Lv, def = L.def; const pct = L.total ? L.got / L.total : 1; L.stars = 1 + (pct >= .7 ? 1 : 0) + (L.sw >= countSwatch(def) && pct >= .9 ? 1 : 0); L.parBonus = Math.max(0, Math.floor((def.par - L.t / 60) * 3)); L.score += L.parBonus; L.state = 'win'; L.st = 0; Aud.sfx('win'); L.flood = { x: gx, y: gy, r: 100 }; burst(gx, gy, '#E9A23B', 30, 5); }
function rectHit(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
function levelUpdate(inp) {
  const L = Lv, p = L.p, def = L.def; L.t++; if (L.state === 'play') { const st = SAVE.stats || (SAVE.stats = { deaths: 0, t: 0 }); st.t++; if (L.t % 2 === 0 && !flags.noEnemies && !flags.god) { (L.rec || (L.rec = [])).push(Math.round(p.x), Math.round(p.y), p.face); } } L.skidIn = inp.r - inp.l; if (banner) banner.t++;
  if (L.shake) L.shake = Math.max(0, L.shake - 1);
  if (L.state === 'dead') {
    L.st++; if (L.st === 30) { if (L.lives < 0) { const dd = L.deaths; loadLevel(def.id); Lv.deaths = dd; toasts.push('Out of tries. Fresh page!'); return; } p.x = L.ck.x; p.y = L.ck.y; p.vx = p.vy = 0; p.dead = false; p.ev.length = 0; L.hearts = MAXH(); L.inv = 90; L.state = 'play'; L.spawnT = 40; L.air = 100; L.tipT = 220; if (L.deaths > 0 && L.deaths % 3 === 0) toasts.push('Penny: \u201C' + ENC[(L.deaths / 3 - 1) % ENC.length].replace(/^Penny: /, '') + '\u201D'); if (L.chase) { L.chase.x = L.ck.x - 460; L.chase.wait = 90; } if (L.tide) L.tide.y = Math.max(L.tide.y, L.ck.y + 300); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; L.parts.push({ x: p.x + 13, y: p.y + 20, vx: Math.cos(a) * 2.5, vy: Math.sin(a) * 2.5, l: 26, col: '#C9573F', r: 3 }); } L.cam.x = clamp(p.x - 400, 0, def.W * T - VW); L.cam.y = clamp(p.y - 420, 0, def.H * T - VH); for (const e of L.ents) if (e.t === 'icicle') { e.fall = false; e.y = e.y0; e.vy = 0; } L.shots.length = 0; } return;
  }
  if (L.state === 'win') {
    L.st++; if (L.flood) { L.flood.r += 70; stamp(L.flood.x, L.flood.y, L.flood.r); }
    if (!L.fin && (L.st === 330 || (L.st > 90 && edge.ok))) { L.fin = true; finishLevel(); } return;
  }
  // crumble timers
  for (const [k, v] of L.crum) { if (v <= 1) { L.crum.delete(k); const ty = Math.floor(k / L.w.W), tx = k % L.w.W; setTile(tx, ty, '.'); L.regrow.push([220, tx, ty]); Aud.sfx('crumble'); } else L.crum.set(k, v - 1); }
  for (let i = L.regrow.length - 1; i >= 0; i--) { const r = L.regrow[i]; if (--r[0] <= 0) { const pr = { x: r[1] * T, y: r[2] * T, w: T, h: T }, pb = { x: p.x, y: p.y, w: PW, h: PH }; if (!rectHit(pr, pb)) { setTile(r[1], r[2], 'C'); L.regrow.splice(i, 1); } else r[0] = 20; } }
  // player
  for (const e of L.ents) if (e.t === 'mp') { const ox = e.x, oy = e.y; if (e.act && !flags.noEnemies) { const ph = (L.t - e.t0) * 6.2832 / e.per; if (e.v) e.y = e.y0 + Math.sin(ph) * e.r; else e.x = e.x0 + Math.sin(ph) * e.r; } e.dx = e.x - ox; e.dy = e.y - oy; }
  if (L.ride) { p.x += L.ride.dx; p.y += L.ride.dy; }
  const pbot0 = p.y + PH;
  if (p.on && Math.abs(p.vx) > 1.8 && L.skidIn && Math.sign(L.skidIn) !== Math.sign(p.vx) && L.t % 4 === 0) burst(p.x + 13, p.y + 40, '#E4D8BE', 2, 1.2);
  { if (!L.crumb) { L.crumb = new Map(); L.crumbBack = []; }
    if (p.on) { const fy = Math.floor((p.y + PH + 1) / T); for (const fx of [Math.floor((p.x + 4) / T), Math.floor((p.x + 22) / T)]) if (ch(fx, fy) === 'J' && !L.crumb.has(fy * L.w.W + fx)) { L.crumb.set(fy * L.w.W + fx, 40); Aud.sfx('warn'); } }
    for (const [k, t] of [...L.crumb]) { if (t <= 1) { L.crumb.delete(k); const tx = k % L.w.W, ty = Math.floor(k / L.w.W); setTile(tx, ty, '.'); L.crumbBack.push({ tx, ty, t: 220 }); burst(tx * T + 24, ty * T + 24, '#B8A27A', 8, 3); Aud.sfx('crumble'); } else L.crumb.set(k, t - 1); }
    for (let k = L.crumbBack.length - 1; k >= 0; k--) { const c = L.crumbBack[k]; if (--c.t <= 0) { setTile(c.tx, c.ty, 'J'); L.crumbBack.splice(k, 1); } } }
  if (p.dashT > 0 && !flags.noEnemies) { const fx = Math.floor((p.x + 13 + p.face * 30) / T); for (let ty = Math.floor((p.y + 4) / T); ty <= Math.floor((p.y + PH - 4) / T); ty++) if (ch(fx, ty) === 'x') { setTile(fx, ty, '.'); burst(fx * T + 24, ty * T + 24, '#B8A27A', 12, 4); Aud.sfx('crumble'); L.shake = Math.max(L.shake || 0, 8); } }
  const was = p.on, vy0 = p.vy; Phys.step(L.w, p, inp, L.abil);
  L.ride = null;
  for (const e of L.ents) if (e.t === 'mp' && p.vy >= 0 && p.x + PW > e.x - e.w / 2 && p.x < e.x + e.w / 2 && pbot0 <= e.y + (flags.noEnemies ? 1 : 8) && p.y + PH >= e.y + 1) { p.y = e.y - PH; p.vy = 0; if (!was) p.ev.push('land'); p.on = true; p.coy = K.coyote; p.air = 0; p.canDash = true; p.cut = false; p.ice = false; p.cv = 0; p.st = false; L.ride = e; if (!e.act) { e.act = true; e.t0 = L.t; } break; }
  if (p.sw !== L.wasSw) { L.wasSw = p.sw; burst(p.x + 13, p.y + 30, '#9CC7DC', 10, 3); Aud.sfx('land', .5); }
  for (const e of p.ev) if (e === 'swim') { Aud.sfx('jump'); burst(p.x + 13, p.y + 36, '#CFE6F0', 5, 2); }
  for (const e of p.ev) { if (e === 'jump') { Aud.sfx('jump'); L.sq = -.2; burst(p.x + 13, p.y + 40, '#E4D8BE', 4, 1.6); } else if (e === 'djump') { Aud.sfx('djump'); L.djT = 14; burst(p.x + 13, p.y + 40, '#FFF5E2', 5, 2); } else if (e === 'land') { L.stompChain = 0; L.sq = clamp(vy0 / 14 * .32, .05, .3); if (vy0 > 4) { Aud.sfx('land', vy0 / 14); burst(p.x + 13, p.y + 40, '#C8B89A', 5, 1.8); } } else if (e === 'spring') { Aud.sfx('spring'); const t = L.w.g; L.sprT = 12; } else if (e === 'dash') Aud.sfx('dash'); else if (e.startsWith('crumble')) { const [, tx, ty] = e.split(':'); const k = +ty * L.w.W + +tx; if (!L.crum.has(k)) { L.crum.set(k, 26); } } }
  if (L.djT > 0) L.djT--; if (L.sprT > 0) L.sprT--; L.sq *= .82; if (L.spawnT > 0) L.spawnT--; if (L.flash > 0) L.flash--; if (L.comboT > 0 && --L.comboT === 0) L.combo = 0;
  if (p.on && Math.abs(p.vx) > 3 && L.t % 9 === 0) { Aud.sfx('step'); burst(p.x + 13 - p.face * 8, p.y + 40, '#E4D8BE', 1, 1.2); }
  if (p.dashT > 0 && p.dashT === 9) { L.shake = Math.max(L.shake || 0, 5); }
  if (p.dashT > 0) L.trail.push({ x: p.x, y: p.y, f: p.face, l: 12 }); for (let i = L.trail.length - 1; i >= 0; i--) if (--L.trail[i].l <= 0) L.trail.splice(i, 1);
  if (p.dead) { if (flags.god) { p.dead = false; p.x = L.ck.x; p.y = L.ck.y; p.vx = p.vy = 0; } else { let cz = 'fall'; for (let ty2 = Math.floor((p.y + 4) / T); ty2 <= Math.floor((p.y + PH) / T); ty2++) for (let tx2 = Math.floor((p.x) / T); tx2 <= Math.floor((p.x + PW) / T); tx2++) { const c3 = ch(tx2, ty2); if (c3 === '~') cz = 'ink'; else if ((c3 === '^' || c3 === 'v') && cz === 'fall') cz = 'scribble'; } die(cz); return; } }
  if (L.inv > 0) L.inv--;
  const pb = { x: p.x + 3, y: p.y + 2, w: PW - 6, h: PH - 2 };
  // trail of colour
  const cx = p.x + 13, cy = p.y + 20; if (Math.hypot(cx - L.lastStamp[0], cy - L.lastStamp[1]) > 40) { stamp(cx, cy, 300); L.lastStamp = [cx, cy]; }
  // secrets, zones, chase, tide, breath
  for (const r2 of L.sec) if (!r2.rev && cx > r2.x0 * T - 2 && cx < (r2.x1 + 1) * T + 2 && cy > r2.y0 * T - 2 && cy < (r2.y1 + 1) * T + 2) { r2.rev = true; Aud.sfx('swatch'); pops.push({ x: cx, y: p.y - 12, t: 70, s: 'secret room!' }); burst(cx, cy, '#C9B8E8', 16, 4); }
  { let inR = false; for (const z of def.zones || []) if (z.kind === 'rev' && cx > z.x0 * T && cx < (z.x1 + 1) * T) inR = true; if (inR !== L.inRev) { L.inRev = inR; if (inR) toasts.push('Mirror ink! Left and right are swapped here.'); } }
  if (L.chase && L.state === 'play') { const c = L.chase; if (c.wait > 0) c.wait--; else c.x += def.chase.sp * (SET.assist ? .75 : 1); if (cx < c.x + 14 && !flags.god && !flags.noEnemies) { die('chase'); return; } }
  if (L.tide && L.state === 'play') { L.tide.y -= def.tide.sp * (SET.assist ? .75 : 1); if (p.y + PH > L.tide.y + 4 && !flags.god && !flags.noEnemies) { die('tide'); return; } }
  if (p.sw && !flags.noEnemies) { L.air -= .35; if (L.air <= 0) { L.air = 45; hurt('air'); } } else L.air = Math.min(100, L.air + 2);
  // entities
  for (const e of L.ents) {
    if (e.got) continue; if (e.zi !== undefined && !L.sec[e.zi].rev) continue;
    if (e.t === 'drop') { const dd = Math.hypot(e.x - cx, e.y - cy); if (dd < 90 && dd >= 32) { e.x += (cx - e.x) / dd * 4; e.y += (cy - e.y) / dd * 4; } if (dd < 32) { e.got = true; const inc = e.gold ? 5 : 1; L.got += inc; L.score += e.gold ? 10 : 1; if (Math.floor(L.got / 50) > Math.floor((L.got - inc) / 50)) oneUp(); L.combo = Math.min(L.combo + 1, 12); L.comboT = 50; Aud.sfx('drop', L.combo); burst(e.x, e.y, '#E9A23B', 5, 2); } }
    else if (e.t === 'heart') { if (Math.hypot(e.x - cx, e.y - cy) < 30) { if (L.hearts < MAXH()) { e.got = true; L.hearts++; Aud.sfx('heal'); burst(e.x, e.y, '#E0485A', 12, 3); pops.push({ x: e.x, y: e.y - 20, t: 50, s: '+heart' }); } } }
    else if (e.t === 'swatch') { if (Math.hypot(e.x - cx, e.y - cy) < 34) { e.got = true; L.sw++; L.score += 25; pops.push({ x: e.x, y: e.y - 20, t: 60, s: '+25 swatch!' }); Aud.sfx('swatch'); burst(e.x, e.y, '#F3D77A', 14, 4); stamp(e.x, e.y, 500); } }
    else if (e.t === 'ck') { if (!e.on && Math.abs(e.x - cx) < 40 && Math.abs(e.y - 24 - cy) < 70) { e.on = true; L.ck = { x: e.x - 13, y: e.y - PH - 1 }; Aud.sfx('ck'); stamp(e.x, e.y, 650); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28; L.parts.push({ x: e.x, y: e.y - 40, vx: Math.cos(a) * 3, vy: Math.sin(a) * 3 - 1, l: 30, col: '#E9A23B', r: 3 }); } burst(e.x, e.y - 40, '#C9573F', 10, 3); L.hearts = MAXH(); if (L.lives < 3) L.lives++; } }
    else if (e.t === 'shield') { if (Math.hypot(e.x - cx, e.y - cy) < 34) { e.got = true; L.shield = true; Aud.sfx('heal'); burst(e.x, e.y, '#9CC7DC', 14, 3); pops.push({ x: e.x, y: e.y - 20, t: 60, s: 'ink bubble!' }); toasts.push('Ink bubble: the next hit pops it instead of a heart.'); } }
    else if (e.t === 'oneup') { if (Math.hypot(e.x - cx, e.y - cy) < 34) { e.got = true; oneUp(); burst(e.x, e.y, '#E9A23B', 14, 3); } }
    else if (e.t === 'xexit') { if (Math.hypot(e.x - cx, e.y - cy) < 36 && L.state === 'play') { e.got = true; SAVE.exits = SAVE.exits || {}; SAVE.exits[def.world] = 1; save(); L.secretExit = true; winNow(cx, cy); toasts.push('Secret exit! A bonus page opened on the map.'); } }
    else if (e.t === 'warp') { if (Math.hypot(e.x - cx, e.y - cy) < 36 && e.tx !== undefined) { p.x = e.tx; p.y = e.ty; p.vx = p.vy = 0; L.ck = { x: e.tx, y: e.ty }; L.flash = 8; Aud.sfx('ck'); burst(e.x, e.y, '#9A7AC0', 16, 4); burst(e.tx + 13, e.ty + 20, '#9A7AC0', 16, 4); stamp(e.tx, e.ty, 600); toasts.push('Shortcut! The page folded.'); L.cam.x = clamp(e.tx - VW / 2, 0, def.W * T - VW); } }
    else if (e.t === 'pad') { if (!L.gateOpen && p.on && Math.abs(e.x - cx) < 26 && Math.abs((p.y + PH) - e.y) < 8) { L.gateOpen = true; for (const [gx2, gy2] of L.gates) { setTile(gx2, gy2, '.'); burst(gx2 * T + 24, gy2 * T + 24, '#B8A27A', 8, 3); } Aud.sfx('ck'); toasts.push('Click! A gate swung open.'); L.shake = Math.max(L.shake || 0, 6); } }
    else if (e.t === 'demo') demoUpdate(e, cx);
    else if (e.t === 'mp') { }
    else if (!flags.noEnemies) enemyUpdate(e, pb);
  }
  for (let i = L.ents.length - 1; i >= 0; i--) { const e = L.ents[i]; if (e.dead > 0 && --e.dead === 0) L.ents.splice(i, 1); }
  if (L.boss && !flags.noEnemies) bossStep(pb);
  // shots
  for (let i = L.shots.length - 1; i >= 0; i--) {
    const s = L.shots[i]; s.x += s.vx; s.y += s.vy; if (s.k === 'drop') s.vy += .22; if (s.k === 'lob') s.vy += .16; s.l--;
    const hit = s.k === 'wave' ? p.on && Math.abs(s.x - cx) < 34 && p.y + PH > s.y - 18 : Math.hypot(s.x - cx, s.y - cy) < 24;
    if (hit && !flags.noEnemies) hurt(s.k === 'bolt' || s.k === 'lob' ? 'bolt' : 'enemy');
    const tc = ch(Math.floor(s.x / T), Math.floor((s.y + 8) / T)); if (s.l <= 0 || ((s.k === 'drop' || s.k === 'bolt' || s.k === 'lob') && Phys.SOLID[tc.charCodeAt(0)])) L.shots.splice(i, 1);
  }
  for (let i = L.parts.length - 1; i >= 0; i--) { const q2 = L.parts[i]; q2.x += q2.vx; q2.y += q2.vy; q2.vy += .12; if (--q2.l <= 0) L.parts.splice(i, 1); }
  // goal
  if (L.goal && L.goalOpen) { const gx = L.goal[0] * T + 24, gy = L.goal[1] * T + 24; if (Math.abs(cx - gx) < 34 && Math.abs(cy - gy) < 40) { winNow(gx, gy); } }
  // hints
  const hints = def.hints; if (hints.length) { const idx = Math.min(hints.length - 1, Math.floor(p.x / (def.W * T) * hints.length * .9)); if (idx !== L.hint && (L.hint < idx)) { L.hint = idx; L.hintT = 260; } }
  if (L.hintT > 0) L.hintT--;
  // camera
  const tx = clamp(p.x + 13 + p.face * 90 - VW / 2, 0, def.W * T - VW); L.cam.x += (tx - L.cam.x) * .1;
  const ty = clamp(p.y - VH * .55 + clamp(p.vy * 5, 0, 80), 0, def.H * T - VH); L.cam.y += (ty - L.cam.y) * .08; L.cam.x = clamp(L.cam.x, 0, def.W * T - VW); L.cam.y = clamp(L.cam.y, 0, def.H * T - VH);
  if (L.chase) { L.cam.x = Math.max(L.cam.x, L.camMin); L.camMin = L.cam.x; if (p.x < L.cam.x + 4) { p.x = L.cam.x + 4; if (p.vx < 0) p.vx = 0; } }
  if (!HEADLESS && L.t % 4 === 0 && L.bgNone === undefined) L.bgNone = 0;
}
function stompable(p, box, vy0) { return p.vy > 0 && p.y + PH - p.vy <= box.y + 22; }
function stomp(p, big) { const L = Lv; L.stompChain++; const pts = 5 * L.stompChain; L.score += pts; hitstop = big ? 5 : 3; pops.push({ x: p.x + 13, y: p.y - 6, t: 40, s: '+' + pts + (L.stompChain > 1 ? ' x' + L.stompChain : '') }); p.vy = keys.j || inputOverride && inputOverride.j ? -11.5 : -8.5; p.cut = !(keys.j); p.air = 0; p.on = false; p.canDash = true; Aud.sfx('stomp'); }
function demoUpdate(e, cx) {
  if (e.st === 0 && Math.abs(e.x - cx) < 560 && cx < e.x + 60) { e.st = 1; e.tm = 0; }
  if (e.st === 1) { e.tm++; const tot = e.kind === 'dj' ? 100 : e.kind === 'dash' ? 56 : 70, u = Math.min(1, e.tm / tot); e.px = e.x + u * (e.n + 2) * T; e.hy = e.kind === 'dj' ? (u < .5 ? 4 * (2 * u) * (1 - 2 * u) * 78 : 4 * (2 * u - 1) * (2 - 2 * u) * 64) : 4 * u * (1 - u) * 86; if (u >= 1) { e.st = 2; e.hy = 0; } }
}
function enemyUpdate(e, pb) {
  const L = Lv, p = L.p, cx = p.x + 13, cy = p.y + 20;
  if (e.dead) { return; }
  if (p.dashT > 0 && (e.t === 'walker' || e.t === 'snail' || e.t === 'gull' || e.t === 'nib' || e.t === 'roll')) { const g = e.t === 'gull'; if (rectHit(pb, { x: e.x - 28, y: e.y - (g ? 24 : 46), w: 56, h: g ? 48 : 52 })) { e.dead = e.t === 'nib' ? 1 : 40; L.score += 10; pops.push({ x: e.x, y: e.y - 40, t: 40, s: 'swish! +10' }); burst(e.x, e.y - 20, '#C9573F', 12, 4); hitstop = 3; Aud.sfx('boss'); return; } }
  if (e.t === 'snail') {
    e.x += e.vx; const fx = e.x + Math.sign(e.vx) * 24, ft = Math.floor(fx / T), fy = Math.floor((e.y + 4) / T);
    if (Phys.SOLID[Phys.tile(L.w, ft, Math.floor((e.y - 14) / T))] || !(Phys.SOLID[Phys.tile(L.w, ft, fy)] || Phys.ONEWAY[Phys.tile(L.w, ft, fy)])) { e.vx = -e.vx; e.face = Math.sign(e.vx); }
    const box = { x: e.x - 22, y: e.y - 32, w: 44, h: 32 };
    if (rectHit(pb, box)) { if (stompable(p, box)) { e.dead = 40; stomp(p); burst(e.x, e.y - 20, '#C9573F', 10, 3); } else hurt(); }
  } else if (e.t === 'walker') {
    if (e.v === 'hop') { if (e.hy > 0 || e.hv < 0) { e.hv += .55; e.hy -= e.hv; if (e.hy <= 0) { e.hy = 0; e.hv = 0; e.hc = 70 + (Math.floor(e.x) % 50); } } else if (--e.hc <= 0) { e.hv = -8.6; e.hy = .01; } }
    e.x += e.vx; const fx = e.x + e.vx * 14 + Math.sign(e.vx) * 14, ft = Math.floor(fx / T), fy = Math.floor((e.y + 4) / T);
    if (Phys.SOLID[Phys.tile(L.w, ft, Math.floor((e.y - 14) / T))] || !(Phys.SOLID[Phys.tile(L.w, ft, fy)] || Phys.ONEWAY[Phys.tile(L.w, ft, fy)])) { e.vx = -e.vx; e.face = Math.sign(e.vx); }
    const box = { x: e.x - 17, y: e.y - 34 - (e.hy || 0), w: 34, h: 34 };
    if (rectHit(pb, box)) { if (e.v !== 'armor' && stompable(p, box)) { e.dead = 40; stomp(p); burst(e.x, e.y - 20, '#7FA04A', 10, 3); } else hurt(); }
  } else if (e.t === 'gull') {
    if (e.sw) {
      if (e.sw === 'patrol') { e.x = e.bx + Math.sin(L.t * .017 + e.ph) * 130; e.y = e.by + Math.sin(L.t * .03 + e.ph) * 14; e.face = Math.cos(L.t * .017 + e.ph) > 0 ? 1 : -1; if (Math.abs(cx - e.x) < 260 && cy > e.y + 60 && cy < e.y + 420 && (e.cool = (e.cool || 0) - 1) <= 0) { e.sw = 'tele'; e.tm = 34; e.hx = e.x; e.hyy = e.y; e.tx = cx; e.ty = cy; Aud.sfx('warn'); } }
      else if (e.sw === 'tele') { e.x = e.hx + (Math.random() - .5) * 5; e.y = e.hyy - (34 - e.tm) * .6 + (Math.random() - .5) * 3; if (--e.tm <= 0) { e.sw = 'dive'; e.tm = 0; e.sx = e.x; e.sy = e.y; } }
      else if (e.sw === 'dive') { e.tm += 1 / 34; const k = Math.min(1, e.tm); e.x = e.sx + (e.tx - e.sx) * k; e.y = e.sy + (e.ty - e.sy) * k * k; e.face = e.tx > e.sx ? 1 : -1; if (k >= 1) { e.sw = 'back'; e.tm = 0; e.sx = e.x; e.sy = e.y; } }
      else { e.tm += 1 / 60; const k = Math.min(1, e.tm); e.x = e.sx + (e.hx - e.sx) * k; e.y = e.sy + (e.hyy - e.sy) * k; if (k >= 1) { e.sw = 'patrol'; e.cool = 90; } }
    } else
    e.x = e.bx + Math.sin(L.t * .017 + e.ph) * 130; e.y = e.by + Math.sin(L.t * .045 + e.ph) * 60; e.face = Math.cos(L.t * .017 + e.ph) > 0 ? 1 : -1;
    const box = { x: e.x - 20, y: e.y - 14, w: 40, h: 28 };
    if (rectHit(pb, box)) { if (stompable(p, box)) { e.dead = 30; stomp(p); burst(e.x, e.y, '#EDE6D4', 10, 3); } else hurt(); }
  } else if (e.t === 'nib') { const box = { x: e.x - 14, y: e.y - 30, w: 28, h: 30 }; if (rectHit(pb, box)) hurt(); }
  else if (e.t === 'dripper') { if (--e.cd <= 0) { e.cd = 120; L.shots.push({ k: 'drop', x: e.x, y: e.y + 10, vx: 0, vy: 1, l: 300 }); } }
  else if (e.t === 'roll') { e.x += e.vx; e.rot += e.vx * .07; const fx = e.x + Math.sign(e.vx) * 24, ft = Math.floor(fx / T), fy = Math.floor((e.y + 4) / T); if (Phys.SOLID[Phys.tile(L.w, ft, Math.floor((e.y - 14) / T))] || !(Phys.SOLID[Phys.tile(L.w, ft, fy)] || Phys.ONEWAY[Phys.tile(L.w, ft, fy)])) e.vx = -e.vx; if (rectHit(pb, { x: e.x - 19, y: e.y - 38, w: 38, h: 38 })) hurt('enemy'); }
  else if (e.t === 'crush') {
    const k = SET.assist ? 1.35 : 1; e.shk = 0;
    if (e.st === 'wait') { if (--e.tm <= 0) { e.st = 'shake'; e.tm = Math.round(26 * k); Aud.sfx('warn'); } }
    else if (e.st === 'shake') { e.shk = (Math.random() - .5) * 5; if (--e.tm <= 0) { e.st = 'slam'; e.vy = 2; } }
    else if (e.st === 'slam') { e.vy = Math.min(e.vy + 1.3, 17); e.y += e.vy; if (e.y >= e.floor) { e.y = e.floor; e.st = 'rest'; e.tm = 34; L.shake = Math.max(L.shake || 0, 9); Aud.sfx('boss'); burst(e.x, e.y + 46, '#C8B89A', 10, 3); for (const o of L.ents) if ((o.t === 'walker' || o.t === 'snail' || o.t === 'roll') && !o.dead && Math.abs(o.x - e.x) < 34) { o.dead = 40; burst(o.x, o.y - 20, '#7FA04A', 10, 3); } } }
    else if (e.st === 'rest') { if (--e.tm <= 0) e.st = 'rise'; }
    else { e.y -= 2.6; if (e.y <= e.y0) { e.y = e.y0; e.st = 'wait'; e.tm = Math.round(95 * k); } }
    if (rectHit(pb, { x: e.x - 23, y: e.y + 4, w: 46, h: 44 })) hurt('crush');
  }
  else if (e.t === 'swing') { const a = e.amp * Math.sin(L.t * 6.2832 / (e.per * (SET.assist ? 1.25 : 1)) + e.ph); e.bx = e.ax + Math.sin(a) * e.len; e.by = e.ay + Math.cos(a) * e.len; if (Math.hypot(e.bx - cx, e.by - cy) < 38) hurt('swing'); }
  else if (e.t === 'spin') { const a = L.t * e.w * (SET.assist ? .8 : 1) + e.ph; e.a = a; for (let k = 0; k < 2; k++) { const bx = e.ax + Math.cos(a + k * Math.PI) * e.len, by = e.ay + Math.sin(a + k * Math.PI) * e.len; if (Math.hypot(bx - cx, by - cy) < 34) hurt('spin'); } }
  else if (e.t === 'jet') { const c = (L.t + e.ph) % 220; e.state = c < 110 ? 0 : c < 150 ? 1 : c < 210 ? 2 : 0; if (e.state === 2 && Math.abs(cx - e.x) < 20 && p.y + PH > e.y - 150 && p.y < e.y) hurt('jet'); }
  else if (e.t === 'turret') { const dx = cx - e.x; e.face = dx < 0 ? -1 : 1; if (Math.abs(dx) < 640 && Math.abs(cy - e.y) < 300) { e.cd--; if (e.cd === 32) { e.tele = 32; Aud.sfx('warn'); } if (e.tele > 0) e.tele--; if (e.cd <= 0) { e.cd = SET.assist ? 230 : 175; if (e.k === 'bolt') L.shots.push({ k: 'bolt', x: e.x + e.face * 20, y: e.y - 22, vx: e.face * 3.1, vy: 0, l: 280 }); else L.shots.push({ k: 'lob', x: e.x + e.face * 14, y: e.y - 36, vx: e.face * 3.3, vy: -7.4, l: 320 }); } } }
  else if (e.t === 'icicle') {
    if (!e.fall && !e.warn && Math.abs(e.x - (p.x + 13)) < 36 && p.y > e.y && p.y - e.y < T * 7) { e.warn = 20; Aud.sfx('warn'); }
    if (e.warn > 0) { e.warn--; if (e.warn === 0) e.fall = true; }
    if (e.fall) { e.vy += .6; e.y += e.vy; if (Phys.SOLID[Phys.tile(L.w, Math.floor(e.x / T), Math.floor((e.y + 30) / T))]) { e.fall = false; e.dead = 1; burst(e.x, e.y + 20, '#BFE0EC', 8, 3); } }
    const box = { x: e.x - 10, y: e.y - 4, w: 20, h: 40 }; if (rectHit(pb, box)) { hurt(); if (e.fall) e.dead = 1; }
  }
}
function bossStep(pb) {
  const L = Lv, b = L.boss, p = L.p; bossUpdate(b); if (b.calm || b.hurt) return;
  const box = bossBox(b); if (!rectHit(pb, box)) return;
  if (b.mode === 'stun' && (p.vy > 0 && p.y + PH - p.vy <= box.y + 24)) { b.hp--; b.hurt = 70; b.mode = 'hurt'; stomp(p, true); L.flash = 8; Aud.sfx('boss'); L.shake = 14; burst(b.x, b.y - 70, '#6E6492', 14, 4); if (b.hp <= 0) b.hurt = 90; }
  else if (b.mode !== 'stun') hurt();
}
function finishLevel() {
  const L = Lv, id = L.def.id, prev = SAVE.done[id] || { drops: 0, sw: 0 }; L.hadPrev = !!prev.time; L.nbTime = !prev.time || Math.round(L.t / 60) < prev.time; L.nbScore = L.score > (prev.score || 0); L.perfect = L.got >= L.total && L.sw >= countSwatch(L.def) && L.deaths === 0;
  if (L.nbTime && L.deaths === 0 && L.rec && L.rec.length < 9000 && !flags.noEnemies && !flags.god) { (SAVE.ghost || (SAVE.ghost = {}))[id] = L.rec; }
  SAVE.done[id] = { drops: Math.max(prev.drops, L.got), total: L.total, sw: Math.max(prev.sw, L.sw), time: Math.min(prev.time || 1e9, Math.round(L.t / 60)), stars: Math.max(prev.stars || 0, L.stars), score: Math.max(prev.score || 0, L.score), perfect: !!(prev.perfect || L.perfect) }; save();
  if (L.def.bonus) { SAVE.sc = SAVE.sc || {}; SAVE.sc[L.def.world] = 1; save(); }
  const w = L.def.world, isBoss = !!L.def.boss;
  go(() => {
    Lv = null; if (isBoss) { const key = w === 5 ? 'finale' : 'after' + w; startCutscene(key, () => { if (w === 5) startCutscene('epilogue', () => startCredits()); else openOverworld(w + 1, true); }); }
    else openOverworld(w, false);
  });
}

// ================= level rendering =================
const PROPS = [null, ['p1_stall', 'p1_lamp', 'p1_tree', 'p1_flowers', 'p1_barrel', 'p1_crates', 'p1_tree2'], ['p2_post', 'p2_rope', 'p2_barrel', 'p2_crane', 'p2_post', 'p2_lighthouse'], ['p3_chimney', 'p3_antenna', 'p3_vane', 'p3_dormer', 'p3_pigeons', 'p3_chimney'], ['p4_lantern', 'p4_snowman', 'p4_pine', 'p4_stall', 'p4_snowpile', 'p4_pine2'], ['p5_stalag', 'p5_nib', 'p5_pencilstub', 'p5_puddle', 'p5_inkwell', 'p5_paper']];
const PX = 144, TY = 3; // art is 144 px per tile; TY drops the ground a touch so feet stand on its top face, not its front edge
const LIT = [null, 'rgba(255,236,196,.05)', 'rgba(255,184,132,.13)', 'rgba(255,132,64,.17)', 'rgba(64,92,176,.15)', 'rgba(120,96,184,.13)'];
const FILM = [null,
  { deep: [.040, .125, .120], rays: .34, sun: [.16, .10], bloom: .26, haze: .05, hz: [1, .97, .88], lift: [.010, .007, 0] },
  { deep: [.055, .150, .185], rays: .55, sun: [.70, .545], bloom: .34, haze: .20, hz: [1, .86, .74], lift: [.014, .008, .004] },
  { deep: [.120, .062, .085], rays: .60, sun: [.30, .50], bloom: .36, haze: .16, hz: [1, .70, .48], lift: [.016, .006, .002] },
  { deep: [.030, .075, .150], rays: .30, sun: [.745, .20], bloom: .48, haze: .13, hz: [.60, .70, .95], lift: [0, .005, .016] },
  { deep: [.020, .014, .050], rays: .34, sun: [.50, .30], bloom: .34, haze: .24, hz: [.76, .69, .93], lift: [.006, .003, .012] }];
const DEEP = [null, '#23584f', '#2c6478', '#4b2f3c', '#1f4468', '#151026'];
const tileSolid = (x, y) => Phys.SOLID[Phys.tile(Lv.w, x, y)] === 1 && !(x < 0 || x >= Lv.w.W);
const hiddenAt = (tx, ty) => { const z = Lv.zmap && Lv.zmap.get(ty * Lv.w.W + tx); return z !== undefined && !Lv.sec[z].rev; };
const isFill = (tx, ty) => { const c = ch(tx, ty); return c === '#' || c === '>' || c === '<' || c === 'z' || (c === '.' && hiddenAt(tx, ty)); };
function pic(c, id, lay = 'real', x = 0, y = 0, w = VW, h = VH) { const p = PIC[id], im = p && p[lay]; if (im) c.drawImage(im, x, y, w, h); }
function bgLayer(c, id, lay, f, camx) { const im = PIC[id] && PIC[id][lay]; if (!im) return; let ox = -((camx * f) % VW); if (ox > 0) ox -= VW; ox = Math.round(ox * RS) / RS; for (let x = ox; x < VW; x += VW) c.drawImage(im, x, 0, VW, VH); }
const cut = (c, lay, id, sx, sy, sw, sh, dx, dy, dw, dh) => { const s = SP[id], im = s && s.pg[lay]; if (im) c.drawImage(im, s.x + sx, s.y + sy, sw, sh, dx, dy, dw, dh); };
function block(c, lay, id, x, y, covered) { const t = covered ? 32 : 0; cut(c, lay, id, 0, t, PX, 187 - t, x, y - .25 * T + TY + t / 3, T, (187 - t) / 3); }
function plank(c, lay, id, i, n, x, y) { const k = n === 1 ? 1 : i === 0 ? 0 : i === n - 1 ? 2 : 1; cut(c, lay, id, k * PX, 0, PX, PX, x, y - .3 * T + TY, T, T); }

// an end cap whose inner side melts into the running cap beside it, so no joint shows
let capC = null;
function capEnd(x, lay, id, l, r, X, Y, tx, mid) {
  const s = SP[id], m = SP[mid], im = s && s.pg[lay]; if (!im) return; const dx = X - (l ? .2 * T : 0), dy = Y - .5 * T + TY, fd = 60;
  if (l && r) { cut(x, lay, id, 0, 0, s.w, s.h, dx, dy, s.w / 3, s.h / 3); return; }
  const w = Math.ceil(s.w), h = Math.ceil(s.h); capC = capC || mk(8, 8); const c = capC.c || capC; c.width = w; c.height = h; const k = c.getContext('2d'); k.drawImage(im, s.x, s.y, s.w, s.h, 0, 0, w, h);
  const over = Math.max(0, Math.round((dx + w / 3 - (X + T)) * 3)), xe = l ? w - over : (X - dx) * 3; // where this tile meets its neighbour, in sprite pixels
  const g = k.createLinearGradient(xe, 0, l ? xe - fd : xe + fd, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); k.globalCompositeOperation = 'destination-in'; k.fillStyle = g; k.fillRect(0, 0, w, h);
  x.save(); x.beginPath(); x.rect(l ? X + T - fd / 3 - 1 : X, Y - T, fd / 3 + 1, 2 * T); x.clip(); cut(x, lay, mid, (tx % 12) * PX, 0, PX, m.h, X, dy, T, m.h / 3); x.restore();
  x.drawImage(c, dx, dy, w / 3, h / 3);
}

// everything that never moves is painted once into 8x8 tile chunks, at full resolution
const CW = 8; let chunks = new Map(), chunkTick = 0;
function flushChunks() { chunks.clear(); }
function prepLevel() {
  const L = Lv, def = L.def, W = def.W, H = def.H; flushChunks(); L.rv = new Uint8Array(W * H); L.props = [];
  const pl = PROPS[def.world]; for (let tx = 3; tx <= W - 3; tx++) {
    if (hash(tx * 3.7 + def.world) > .16) continue; let gy = -1; for (let ty = 0; ty < H; ty++) if (tileSolid(tx, ty) && ch(tx, ty) === '#') { gy = ty; break; } if (gy < 0) continue;
    let ok = true; for (let k = -1; k <= 2; k++) if (ch(tx + k, gy) !== '#' || ch(tx + k, gy - 1) !== '.' || ch(tx + k, gy - 2) !== '.') ok = false; if (ok) L.props.push([pl[Math.floor(hash(tx * 5.3) * pl.length)], tx * T + 24, gy * T - 2]);
  }
  L.tiles = { w: W, h: H, data: new Uint8Array(W * H) }; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = ch(x, y); L.tiles.data[y * W + x] = c === '~' ? 255 : c === 'w' || c === 'e' ? 128 : 0; } for (let pass = 0; pass < 3; pass++) for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) if (ch(x, y) === '.' && !L.tiles.data[y * W + x]) { const d = L.tiles.data, i = y * W + x, near = [d[i - 1], d[i + 1], d[i + W], d[i - W]].filter(v => v === 128).length; if (near >= 2 && (d[i - W] === 128 || (d[i - 1] === 128 && d[i + 1] === 128))) d[i] = 128; } /* items sit in the water, not in a hole */ L.tilesVer = (prepLevel.v = (prepLevel.v || 0) + 1); makeShade();
}
function makeShade() { // light fades the deeper you go into solid ground
  const L = Lv, W = L.w.W, H = L.w.H, d = new Uint8Array(W * H).fill(99), q = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!tileSolid(x, y) && !hiddenAt(x, y)) { d[y * W + x] = 0; q.push(x, y); }
  for (let i = 0; i < q.length; i += 2) { const x = q[i], y = q[i + 1], v = d[y * W + x] + 1; if (v > 7) continue; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < W && Y < H && d[Y * W + X] > v) { d[Y * W + X] = v; q.push(X, Y); } } }
  const c = mk(W, H), x = c.getContext('2d'), id = x.createImageData(W, H); for (let i = 0; i < W * H; i++) { const k = Math.min(7, d[i]); id.data[i * 4] = 10; id.data[i * 4 + 1] = 7; id.data[i * 4 + 2] = 14; id.data[i * 4 + 3] = k <= 1 ? 0 : Math.min(.58, (k - 1) * .115) * 255; } x.putImageData(id, 0, 0); L.shade = c;
}
function chunkAt(cx, cy, lay) {
  const k = cx + ',' + cy; let c = chunks.get(k);
  if (!c) { if (chunks.size >= 26) { let old = null; for (const [kk, v] of chunks) if (!old || v.used < old[1].used) old = [kk, v]; chunks.delete(old[0]); c = old[1]; c.done = {}; } else c = { done: {} }; chunks.set(k, c); }
  c.used = ++chunkTick; const n = CW * T * RS; if (!c[lay] || c[lay].width !== n) c[lay] = mk(n, n); if (!c.done[lay]) { paintChunk(c[lay].getContext('2d'), lay, cx, cy); c.done[lay] = true; } return c[lay];
}
function paintChunk(x, lay, cx, cy) {
  const L = Lv, def = L.def, n = def.world, W = def.W, H = def.H, t0 = `t${n}_`, x0 = cx * CW, y0 = cy * CW, x1 = x0 + CW - 1, y1 = y0 + CW - 1, real = lay === 'real', up = (a, b) => !tileSolid(a, b - 1) && ch(a, b - 1) !== '~';
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, CW * T * RS, CW * T * RS); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.setTransform(RS, 0, 0, RS, -x0 * T * RS, -y0 * T * RS);
  for (const [id, px, py] of L.props) { if (px < x0 * T - 340 || px > (x1 + 1) * T + 340) continue; if (real) shadow(x, px, py + 1, 46, .5); spr(x, id, px, py, { s: .5, layer: lay }); }
  const each = f => { for (let ty = Math.min(H - 1, y1 + 1); ty >= Math.max(0, y0 - 1); ty--) for (let tx = Math.max(0, x0 - 1); tx <= Math.min(W - 1, x1 + 1); tx++) f(tx, ty, ch(tx, ty)); };
  // water bed
  each((tx, ty, c) => { if (c !== '~') return; const top = ch(tx, ty - 1) !== '~', Y = ty * T + (top ? 10 : 0); if (real) { const g = x.createLinearGradient(0, (H - 3) * T, 0, H * T); g.addColorStop(0, DEEP[n]); g.addColorStop(1, '#0b1016'); x.fillStyle = g; x.fillRect(tx * T, Y, T, (ty + 1) * T - Y); } else { x.fillStyle = '#ece4d2'; x.fillRect(tx * T, Y, T, (ty + 1) * T - Y); x.strokeStyle = 'rgba(60,54,58,.55)'; x.lineWidth = 1.1; for (let k = 0; k < 4; k++) { const yy = Y + 4 + k * 11, o = hash(tx * 3 + ty + k) * 20; x.beginPath(); x.moveTo(tx * T + o, yy); x.quadraticCurveTo(tx * T + o + 8, yy - 3, tx * T + o + 15, yy); x.quadraticCurveTo(tx * T + o + 21, yy + 3, tx * T + o + 27, yy); x.stroke(); } } });
  // body of the ground
  each((tx, ty) => { if (isFill(tx, ty)) cut(x, lay, t0 + 'fill', (tx % 12) * PX, (ty % 8) * PX, PX, PX, tx * T, ty * T, T, T); });
  each((tx, ty, c) => { if (c !== '#') return; const e = SP[t0 + 'edgeL'], f = SP[t0 + 'edgeR']; if (!tileSolid(tx - 1, ty) && tx > 0) cut(x, lay, t0 + 'edgeL', 0, (ty % 8) * PX, e.w, PX, tx * T - .2 * T, ty * T, e.w / 3, T); if (!tileSolid(tx + 1, ty) && tx < W - 1) cut(x, lay, t0 + 'edgeR', 0, (ty % 8) * PX, f.w, PX, tx * T, ty * T, f.w / 3, T); });
  x.save(); if (!real) x.globalAlpha = .22; x.drawImage(L.shade, 0, 0, W, H, 0, 0, W * T, H * T); x.restore();
  each((tx, ty, c) => {
    if (c !== '#' && c !== 'z') return; const X = tx * T, Y = ty * T, k = real ? 1 : .35;
    if (up(tx, ty)) { const g = x.createLinearGradient(0, Y + 13, 0, Y + 36); g.addColorStop(0, `rgba(12,8,10,${.52 * k})`); g.addColorStop(1, 'rgba(12,8,10,0)'); x.fillStyle = g; x.fillRect(X, Y + 13, T, 23); }
    if (ty < H - 1 && !tileSolid(tx, ty + 1) && !hiddenAt(tx, ty + 1)) { const g = x.createLinearGradient(0, Y + 26, 0, Y + 48); g.addColorStop(0, 'rgba(12,8,14,0)'); g.addColorStop(1, `rgba(12,8,14,${.6 * k})`); x.fillStyle = g; x.fillRect(X, Y + 26, T, 22); }
  });
  // blocks, bottom row first so each top face is hidden by the block above it
  each((tx, ty, c) => { const X = tx * T, Y = ty * T, cov = tileSolid(tx, ty - 1); if (c === 'B') block(x, lay, t0 + 'brick', X, Y, cov); else if (c === 'I') block(x, lay, t0 + 'ice', X, Y, cov); else if (c === '>' || c === '<') spr(x, t0 + 'conv', X + 24, Y + 24 + TY, { layer: lay }); });
  each((tx, ty, c) => {
    const X = tx * T, Y = ty * T;
    if ((c === '#' || c === 'z') && up(tx, ty)) { const l = !tileSolid(tx - 1, ty) && tx > 0, r = !tileSolid(tx + 1, ty) && tx < W - 1, e = (l ? 'L' : '') + (r ? 'R' : ''), id = t0 + 'top' + e, s = SP[id]; if (e) capEnd(x, lay, id, l, r, X, Y, tx, t0 + 'top'); else cut(x, lay, id, (tx % 12) * PX, 0, PX, s.h, X, Y - .5 * T + TY, T, s.h / 3); }
    if (c === 'z') spr(x, t0 + 'glue', X + 24, Y + TY, { layer: lay });
    if (c === '=') { let i = 0, m = 1; while (ch(tx - i - 1, ty) === '=') i++; while (ch(tx + m, ty) === '=') m++; plank(x, lay, t0 + 'pl', i, i + m, X, Y); }
    if (c === '^') cut(x, lay, t0 + 'spike', 0, 0, SP[t0 + 'spike'].w, SP[t0 + 'spike'].h, X - .05 * T, Y + T - .68 * T + TY - 1, 1.1 * T, .75 * T);
    if (c === 'v') { x.save(); x.translate(X + 24, Y); x.scale(1, -1); cut(x, lay, t0 + 'spike', 0, 0, SP[t0 + 'spike'].w, SP[t0 + 'spike'].h, -.55 * T, -.68 * T, 1.1 * T, .75 * T); x.restore(); }
    if ((c === '#') && up(tx, ty) && ch(tx, ty - 1) === '.' && hash(tx * 1.7 + ty * 2.3) > .6) spr(x, `tuft${n}_${Math.floor(hash(tx * 3.1) * 3)}`, X + 10 + hash(tx * 9.1) * 28, Y - 1, { s: .5, layer: lay });
  });
}
function dynTiles(c, lay, x0, x1, y0, y1, tt) {
  const L = Lv, t0 = `t${L.def.world}_`, W = L.w.W;
  for (let ty = y1; ty >= y0; ty--) for (let tx = x0; tx <= x1; tx++) {
    if (tx < 0 || tx >= W || ty < 0 || ty >= L.w.H) continue; const k = ch(tx, ty), X = tx * T, Y = ty * T;
    if (k === 'C') { const s = L.crum.has(ty * W + tx); block(c, lay, t0 + 'crumble', X + (s ? (Math.random() - .5) * 3 : 0), Y + (s ? (Math.random() - .5) * 2 : 0), false); }
    else if (k === 'x') { block(c, lay, t0 + 'crumble', X, Y, tileSolid(tx, ty - 1)); crackMarks(c, X + 24, Y + 26); }
    else if (k === 'k') spr(c, t0 + 'gate', X + 24, Y + 24, { layer: lay });
    else if (k === 'V') { const d = Math.hypot(X - L.p.x, Y - L.p.y), l = ch(tx - 1, ty) !== 'V', r = ch(tx + 1, ty) !== 'V', a = l ? X + 1 : X, b = r ? X + T - 1 : X + T, sk = lay === 'sk'; c.save(); c.globalAlpha = clamp(1.15 - d / 380, .36, 1);
      const sp = SP[t0 + 'vink']; c.save(); c.beginPath(); c.rect(X, Y + 9, T, 40); c.clip(); cut(c, lay, t0 + 'vink', 0, 0, sp.w, sp.h, X, Y - .2 * T + TY + 3, T, .8 * T); c.restore();
      // one glossy bead of ink, joined across neighbouring tiles
      const g = c.createLinearGradient(0, Y - 1, 0, Y + 14); if (sk) { g.addColorStop(0, '#6d6a66'); g.addColorStop(1, '#2c2a29'); } else { g.addColorStop(0, '#7a62d8'); g.addColorStop(.22, '#37208f'); g.addColorStop(.6, '#160b45'); g.addColorStop(1, '#2d1b78'); }
      c.fillStyle = g; c.beginPath(); c.roundRect(a, Y - 1, b - a, 15, [l ? 7 : 0, r ? 7 : 0, r ? 7 : 0, l ? 7 : 0]); c.fill(); c.fillStyle = sk ? 'rgba(255,255,255,.35)' : 'rgba(226,216,255,.75)'; c.beginPath(); c.roundRect(l ? X + 7 : X, Y + 1.4, (r ? X + T - 7 : X + T) - (l ? X + 7 : X), 2.2, 1); c.fill(); c.restore(); }
    else if (k === 'J') { let i = 0, m = 1; while (ch(tx - i - 1, ty) === 'J') i++; while (ch(tx + m, ty) === 'J') m++; const s = L.crumb && L.crumb.has(ty * W + tx), o = s ? (tt % 4 < 2 ? -1.5 : 1.5) : 0; plank(c, lay, t0 + 'pl', i, i + m, X + o, Y); c.strokeStyle = 'rgba(24,12,6,.75)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(X + o + 14, Y + TY - 2); c.lineTo(X + o + 20, Y + 5); c.lineTo(X + o + 17, Y + 9); c.moveTo(X + o + 31, Y + TY - 1); c.lineTo(X + o + 28, Y + 8); c.stroke(); }
    else if ((k === '>' || k === '<') && lay === 'real') convMarks(c, X + 24, Y + 24, k, tt);
    else if (k === 'u' && lay === 'real') { const p = (tt * 1.5 + tx * 13) % 96; c.save(); for (let q = 0; q < 2; q++) { const yy = Y + T - ((p + q * 48) % 96) * .5, xx = X + 12 + q * 24 + Math.sin(tt * .05 + tx + q) * 4, g = c.createLinearGradient(0, yy - 26, 0, yy + 14); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.4, 'rgba(255,255,255,.42)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = g; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(xx, yy + 14); c.quadraticCurveTo(xx + 5, yy - 6, xx, yy - 26); c.stroke(); } c.restore(); }
  }
  for (const e of L.ents) if (e.t === 'mp' && e.x + e.w / 2 > (x0 - 1) * T && e.x - e.w / 2 < (x1 + 2) * T) { const nn = Math.round(e.w / T); for (let k = 0; k < nn; k++) plank(c, lay, t0 + 'mv', k, nn, e.x - e.w / 2 + k * T, e.y); }
}
function allPainted(x0, x1, y0, y1) { const L = Lv, W = L.w.W, H = L.w.H; for (let y = Math.max(0, y0); y <= Math.min(H - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) if (!L.rv[y * W + x]) return false; return true; }
function drawLevel() {
  const L = Lv, def = L.def, n = def.world, cam = L.cam, shx = L.shake && SET.shake ? (Math.random() - .5) * L.shake * .6 : 0, shy = L.shake && SET.shake ? (Math.random() - .5) * L.shake * .6 : 0, camx = Math.round((cam.x + shx) * RS) / RS, camy = Math.round((cam.y + shy) * RS) / RS, wv = n, tt = L.t;
  const nrev = L.sec.filter(r => r.rev).length; if (L.nrev !== nrev) { if (L.nrev !== undefined) { makeShade(); flushChunks(); } L.nrev = nrev; }
  const x0 = Math.floor(camx / T) - 1, x1 = x0 + 29, y0 = Math.floor(camy / T) - 1, y1 = y0 + 17, c0 = Math.floor(camx / T / CW), c1 = Math.floor((camx + VW - .01) / T / CW), r0 = Math.max(0, Math.floor(camy / T / CW)), r1 = Math.min(Math.ceil(def.H / CW) - 1, Math.floor((camy + VH - .01) / T / CW));
  const full = allPainted(x0 + 1, x1 - 1, y0 + 1, y1 - 1);
  const world = (c, lay) => { bgLayer(c, `bg${n}_far`, lay, .12, camx); bgLayer(c, `bg${n}_near`, lay, .35, camx); for (let cy = r0; cy <= r1; cy++) for (let cx = Math.max(0, c0); cx <= c1; cx++) c.drawImage(chunkAt(cx, cy, lay), cx * CW * T - camx, cy * CW * T - camy, CW * T, CW * T); c.save(); c.translate(-camx, -camy); dynTiles(c, lay, x0, x1, y0, y1, tt); c.restore(); };
  ctx = sctx; sctx.globalAlpha = 1; sctx.globalCompositeOperation = 'source-over';
  if (full) world(sctx, 'real'); else {
    world(sctx, 'sk'); wx.clearRect(0, 0, VW, VH); world(wx, 'real'); mvx.clearRect(0, 0, VW, VH); mvx.drawImage(mask.c, camx / MK, camy / MK, VW / MK, VH / MK, 0, 0, VW, VH);
    wx.globalCompositeOperation = 'destination-in'; wx.drawImage(Mv, 0, 0, VW, VH); wx.globalCompositeOperation = 'source-over'; sctx.drawImage(Wc, 0, 0, VW, VH);
  }
  drawCrit(L, cam);
  // actors live on their own layer so each world's light can fall on them
  ctx = ex; ex.clearRect(0, 0, VW, VH); ex.save(); ex.translate(-camx, -camy);
  for (const e of L.ents) {
    if (e.x < camx - 120 - (e.t === 'swing' ? 300 : 0) || e.x > camx + VW + 120 + (e.t === 'swing' ? 300 : 0)) continue; if (e.zi !== undefined && !L.sec[e.zi].rev) continue;
    if (e.t === 'drop' && !e.got) { const yy = e.y + Math.sin((tt + e.ph * 9) * .06) * 3; if (e.gold) { light(ctx, e.x, yy, 40 + Math.sin(tt * .1) * 4, 'rgba(255,196,72,.55)'); spr(ctx, 'drop_gold', e.x, yy, { s: .85, sx: 1 - Math.abs(Math.sin(tt * .04 + e.ph)) * .25 }); } else { light(ctx, e.x, yy, 17, ['', 'rgba(255,96,60,.20)', 'rgba(80,170,255,.20)', 'rgba(255,160,50,.22)', 'rgba(140,220,90,.18)', 'rgba(190,130,255,.24)'][wv]); spr(ctx, `drop${wv}_${Math.floor((tt + e.ph * 5) / 14) % 2}`, e.x, yy, { s: .58 }); } }
    else if (e.t === 'swatch' && !e.got) { const yy = e.y + Math.sin(tt * .05) * 4, a = (tt * .06) % 6.283, k = Math.cos(a); light(ctx, e.x, yy, 46, 'rgba(255,205,96,.34)'); spr(ctx, 'swatch' + (Math.abs(k) > .75 ? 0 : Math.abs(k) > .4 ? 1 : 2), e.x, yy, { s: .55, flip: Math.sin(a * 2) < 0 }); }
    else if (e.t === 'ck') { if (e.on) light(ctx, e.x + 10, e.y - 46, 54, 'rgba(255,190,90,.20)'); shadow(ctx, e.x, e.y + 1, 15); spr(ctx, e.on ? 'flag_on' : 'flag_off', e.x, e.y, { s: .58, sx: e.on ? 1 + Math.sin(tt * .12) * .03 : 1 }); }
    else if (e.t === 'snail') { const d = e.dead; if (d) spr(ctx, 'smudge_bloom', e.x, e.y, { s: .45, a: Math.min(1, d / 24) }); else { shadow(ctx, e.x, e.y + 1, 24); spr(ctx, `snail${Math.floor(tt / 16) % 2}`, e.x, e.y + 1, { s: .5, flip: e.face > 0 }); } }
    else if (e.t === 'heart' && !e.got) { const yy = e.y + Math.sin(tt * .08 + e.x) * 4; light(ctx, e.x, yy, 40, 'rgba(255,60,70,.34)'); spr(ctx, 'heart_full', e.x, yy, { s: .75 + Math.max(0, Math.sin(tt * .12)) * .05 }); }
    else if (e.t === 'walker') { const d = e.dead; if (d) spr(ctx, 'smudge_bloom', e.x, e.y, { s: .5, a: Math.min(1, d / 24), sy: Math.min(1, (40 - d) / 8 + .3) }); else {
      const hy = e.hy || 0, st = hy > 0 ? 1.12 : 1, sqz = hy === 0 && e.v === 'hop' && e.hc < 12 ? .82 : 1, wb = 1 + Math.sin(tt * (e.v === 'fast' ? .5 : .26)) * .035; shadow(ctx, e.x, e.y + 1, 24 - Math.min(12, hy / 6), .5 - Math.min(.3, hy / 200));
      if (e.v === 'fast') for (let k = 1; k < 4; k++) spr(ctx, 'smudge0', e.x - e.face * k * 9, e.y + 1, { s: .5 - k * .03, flip: e.face > 0, a: .20 - k * .045 });
      spr(ctx, `smudge${Math.floor(tt / (e.v === 'fast' ? 6 : 10)) % 2}`, e.x, e.y + 1 - hy, { s: .5, flip: e.face > 0, sx: (sqz < 1 ? 1.12 : 1 / st) / wb, sy: st * sqz * wb });
      if (e.v === 'armor') for (let k = -1; k <= 1; k++) spr(ctx, 'icicle', e.x + k * 10, e.y - 33 - hy - (k ? 0 : 3), { s: .19 - Math.abs(k) * .03, sy: -1, rot: 0, layer: 'real' }); } }
    else if (e.t === 'gull') { if (e.dead) spr(ctx, 'smudge_bloom', e.x, e.y + 20, { s: .4, a: Math.min(1, e.dead / 20) }); else { spr(ctx, `gull${Math.floor(tt / (e.sw === 'dive' ? 4 : 9)) % 2}`, e.x, e.y, { s: .52, flip: e.face > 0, rot: e.sw === 'dive' ? e.face * .5 : 0 }); if (e.sw === 'tele') lab(ctx, '!', e.x, e.y - 30, 38, '#E0402A'); } }
    else if (e.t === 'nib') { shadow(ctx, e.x, e.y + 1, 20); spr(ctx, 'ball' + (hash(e.x) > .5 ? 1 : 0), e.x, e.y - 20 + Math.sin(tt * .08 + e.ph) * 2, { s: .5, rot: Math.sin(tt * .05 + e.ph) * .18 }); }
    else if (e.t === 'dripper') spr(ctx, 'drip', e.x, e.y - 6, { s: e.cd < 24 ? .4 + (24 - e.cd) * .01 : .4 });
    else if (e.t === 'icicle') spr(ctx, 'icicle', e.x + (e.warn ? (Math.random() - .5) * 5 : 0), e.y - 2, { s: .5 });
    else drawNew(e, L, tt, wv);
  }
  if (L.goal && L.goalOpen) { const gx = L.goal[0] * T + 24, gy = L.goal[1] * T + 24, win = L.state === 'win', yy = gy + 22; shadow(ctx, gx, yy + 2, 30); light(ctx, gx, gy - 8, (win ? 130 : 66) + Math.sin(tt * .07) * 6, `rgba(255,190,80,${win ? .7 : .38})`); spr(ctx, win ? 'pot_open' : 'pot_closed', gx, yy + (win ? 0 : -Math.abs(Math.sin(tt * .05)) * 2), { s: .5 }); if (!win) { const a = tt * .05; for (let i = 0; i < 5; i++) { const q = a + i * 1.257; light(ctx, gx + Math.cos(q) * 34, gy - 8 + Math.sin(q * 1.3) * 20, 7 + Math.sin(tt * .2 + i * 2) * 2.5, 'rgba(255,226,150,1)'); } } }
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (ch(tx, ty) === 'S') { const near = L.sprT > 0 && Math.abs(L.p.x - tx * T) < 60; shadow(ctx, tx * T + 24, ty * T + 49, 22); spr(ctx, near ? 'spring_up' : 'spring_down', tx * T + 24, ty * T + 49, { s: .48 }); }
  if (L.boss) { const b = L.boss, id = `boss_${b.kind}_` + (b.calm ? 'calm' : b.hurt ? 'hurt' : (Math.floor(tt / 14) % 2)); let sy = 1; if (b.mode === 'idle' || b.st === 'tele') sy = 1 + Math.sin(tt * .3) * .04; if (b.mode === 'stun') sy = .92; const air = b.floor - b.y;
    shadow(ctx, b.x, b.floor + 2, 74 - Math.min(40, air / 6), .55 - Math.min(.35, air / 500)); if (b.calm) light(ctx, b.x, b.y - 60, 150, 'rgba(255,190,110,.30)'); spr(ctx, id, b.x, b.y + 3, { s: .5, flip: b.face > 0, sy, sx: 2 - sy }); if (b.mode === 'stun' && !b.calm) for (let i = 0; i < 3; i++) { const a = tt * .1 + i * 2.1; spr(ctx, 'star_on', b.x + Math.cos(a) * 42, b.y - 128 + Math.sin(a) * 9, { s: .13, rot: tt * .1 }); }
    if (!b.calm && b.st === 'tele' && b.mode !== 'idle') lab(ctx, '!', b.x, b.y - 205, 68, '#E0402A'); if (!b.calm) for (let i = 0; i < b.max; i++) spr(ctx, i < b.hp ? 'heart_full' : 'heart_empty', b.x - (b.max - 1) * 14 + i * 28, b.y - 182, { s: .4 }); }
  for (const s of L.shots) { if (s.k === 'bolt' || s.k === 'lob') { for (let k = 3; k > 0; k--) spr(ctx, 'ink_shot', s.x - s.vx * k * 2.2, s.y - s.vy * k * 1.6, { s: .5 - k * .09, a: .5 - k * .12 }); light(ctx, s.x, s.y, 26, 'rgba(255,70,40,.35)'); spr(ctx, 'ink_shot', s.x, s.y, { s: s.k === 'lob' ? .62 : .52, rot: tt * .15 }); } else if (s.k === 'drop') spr(ctx, 'drip', s.x, s.y, { s: .42 }); else if (s.k === 'ice') { light(ctx, s.x, s.y, 34, 'rgba(120,200,255,.4)'); spr(ctx, 'ice_shot', s.x, s.y, { s: .75, rot: tt * .2 }); } else { ctx.save(); ctx.globalAlpha = clamp(s.l / 20, 0, 1); spr(ctx, 'smudge_flat', s.x, s.y + 14, { s: .6, sy: 2.4 + Math.sin(tt * .6) * .5, flip: s.vx < 0 }); ctx.restore(); } }
  drawPlayer(ctx, L);
  if (L.shield) spr(ctx, 'bubble', L.p.x + 13, L.p.y + 20, { s: .54 + Math.sin(tt * .15) * .012, rot: Math.sin(tt * .04) * .2 });
  for (const q2 of L.parts) droplet(ctx, q2);
  if (!Film.ok || !Film.on) for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (ch(tx, ty) === '~' && ch(tx, ty - 1) !== '~') { const sx = tx * T + ((tt * .6 + tx * 17) % 48), sy = ty * T + 10 + Math.sin(tt * .05 + tx) * 2; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 14, sy); ctx.stroke(); }
  drawWorldFx(L, camx, camy, x0, x1, y0, y1, tt); ex.restore();
  ex.globalCompositeOperation = 'source-atop'; ex.fillStyle = LIT[n]; ex.fillRect(0, 0, VW, VH); ex.globalCompositeOperation = 'source-over'; sctx.drawImage(Ec, 0, 0, VW, VH); ctx = sctx;
  drawScreenFx(L, camx, camy); drawAmbient(L); if (!Film.ok || !Film.on) ctx.drawImage(vignette(), 0, 0, VW, VH);
  { const f = FILM[n], sx = (((f.sun[0] * VW - camx * .12) % VW) + VW) % VW / VW; filmQ = Object.assign({}, f, { sun: [sx, f.sun[1]], cam: [camx, camy], surf: (def.H - 3) * T + 9, tide: L.tide ? L.tide.y : 0, t: tt / 60, level: { mask: mask.c, maskVer, tiles: L.tiles, tilesVer: L.tilesVer }, haze: def.dark ? 0 : f.haze, rays: def.dark ? 0 : f.rays }); }
  // interface, sharp and above the film
  ctx = hctx; ctx.save(); ctx.translate(-camx, -camy); for (let i = pops.length - 1; i >= 0; i--) { const q2 = pops[i]; q2.t--; q2.y -= .6; if (q2.t <= 0) { pops.splice(i, 1); continue; } const a = clamp(q2.t / 20, 0, 1); if (q2.s === '+heart') spr(ctx, 'heart_full', q2.x, q2.y, { s: .5, a }); else { ctx.globalAlpha = a; lab(ctx, q2.s, q2.x, q2.y, 30, '#C8442C'); ctx.globalAlpha = 1; } } ctx.restore();
  if (L.hearts === 1 && L.state === 'play') { ctx.globalAlpha = .25 + Math.sin(tt * .15) * .15; ctx.drawImage(vignetteRed(), 0, 0, VW, VH); ctx.globalAlpha = 1; if (tt % 70 === 0) Aud.sfx('warn'); }
  if (L.flash > 0) { ctx.fillStyle = `rgba(255,255,255,${L.flash / 12})`; ctx.fillRect(0, 0, VW, VH); }
  drawHUD(L); ctx = sctx;
}
let filmQ = null;
function droplet(c, q) { // a wet bead of paint with a highlight
  const a = clamp(q.l / 20, 0, 1), r = q.r; c.save(); c.globalAlpha = a; c.fillStyle = q.col; c.beginPath(); const sp = Math.hypot(q.vx, q.vy), an = Math.atan2(q.vy, q.vx); c.translate(q.x, q.y); c.rotate(an); c.ellipse(0, 0, r * (1 + Math.min(.8, sp * .12)), r, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(0, 0, r * (1 + Math.min(.8, sp * .12)), r, 0, 0, 7); c.fill(); c.fillStyle = q.col; c.beginPath(); c.arc(-r * .12, -r * .12, r * .82, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(-r * .3, -r * .35, r * .26, 0, 7); c.fill(); c.restore();
}
function convMarks(c, x, y, d, t) { c.save(); c.beginPath(); c.rect(x - 24, y - 30, 48, 14); c.clip(); c.lineCap = 'round'; const dir = d === '>' ? 1 : -1; for (let k = -1; k < 3; k++) { const ox = ((t * 1.25 * dir) % 24 + 24) % 24 - 24 + k * 24; c.strokeStyle = 'rgba(255,196,60,.92)'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x + ox - 4 * dir, y - 27); c.lineTo(x + ox + 3 * dir, y - 23); c.lineTo(x + ox - 4 * dir, y - 19); c.stroke(); } c.restore(); }
function crackMarks(c, x, y) { for (const [w, col, o] of [[3.2, 'rgba(12,6,4,.85)', 0], [1.1, 'rgba(255,236,205,.35)', 1.6]]) { c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - 14 + o, y - 22 + o); c.lineTo(x - 2 + o, y - 5 + o); c.lineTo(x - 10 + o, y + 6 + o); c.lineTo(x + 4 + o, y + 20 + o); c.moveTo(x - 2 + o, y - 5 + o); c.lineTo(x + 14 + o, y - 9 + o); c.moveTo(x - 10 + o, y + 6 + o); c.lineTo(x - 20 + o, y + 11 + o); c.stroke(); c.restore(); } }
function chainLine(x0, y0, x1, y1) { const s = SP.chain, im = s && s.pg.real; if (!im) return; const len = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2; ctx.save(); ctx.translate(x0, y0); ctx.rotate(a); for (let y = 0; y < len; y += 48) { const h = Math.min(48, len - y); ctx.drawImage(im, s.x, s.y, s.w, s.h * h / 48, -s.w / s.k / 4, y, s.w / s.k / 2, h); } ctx.restore(); }
function flame(x, y, h, kind, tt) { // layered soft tongues, added like light
  const K2 = { 1: ['rgba(255,120,30,.55)', 'rgba(255,210,110,.6)'], 3: ['rgba(255,84,24,.6)', 'rgba(255,196,96,.6)'], 2: ['rgba(214,236,246,.34)', 'rgba(255,255,255,.34)'], 4: ['rgba(110,190,255,.42)', 'rgba(230,248,255,.45)'], 5: ['rgba(110,60,220,.5)', 'rgba(214,170,255,.5)'] }[kind], n = 15; ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const k = ((i / n + tt * .031) % 1), w = (1 - k) * 15 + 5, xx = x + Math.sin(tt * .22 + i * 2.4 + k * 5) * (3 + k * 9), yy = y - k * h; ctx.drawImage(glow(K2[0]), xx - w * 1.5, yy - w * 1.9, w * 3, w * 3.8); if (k < .72) ctx.drawImage(glow(K2[1]), xx * .5 + x * .5 - w * .7, yy - w, w * 1.4, w * 2.2); } ctx.globalCompositeOperation = 'source-over';
}
function drawNew(e, L, tt, wv) {
  if (e.got) return;
  if (e.t === 'shield') { const yy = e.y + Math.sin(tt * .07) * 4; light(ctx, e.x, yy, 34, 'rgba(120,200,255,.25)'); spr(ctx, 'bubble', e.x, yy, { s: .30, rot: tt * .01 }); }
  else if (e.t === 'oneup') { const yy = e.y + Math.sin(tt * .08) * 4; light(ctx, e.x, yy, 38, 'rgba(255,205,96,.32)'); spr(ctx, 'icon_nib', e.x, yy, { s: .5 }); lab(ctx, '+1', e.x, yy - 26, 26, '#C8442C'); }
  else if (e.t === 'xexit' || e.t === 'warp') { const yy = e.y + (e.t === 'xexit' ? Math.sin(tt * .08) * 3 : 0), x2 = e.t === 'xexit'; light(ctx, e.x, yy, 60, 'rgba(150,90,255,.45)'); ctx.save(); ctx.translate(e.x, yy); ctx.scale(.82, 1.08); for (let k = 0; k < 7; k++) { const r = 28 - k * 3.6, a = tt * (.03 + k * .012) * (x2 ? 1 : -1) + k * .9; const g = ctx.createConicGradient ? ctx.createConicGradient(a, 0, 0) : null; if (g) { g.addColorStop(0, `rgba(${90 + k * 18},${40 + k * 20},${190 + k * 8},.9)`); g.addColorStop(.5, `rgba(${190 + k * 8},${140 + k * 12},255,.55)`); g.addColorStop(1, `rgba(${90 + k * 18},${40 + k * 20},${190 + k * 8},.9)`); } ctx.fillStyle = g || `rgba(${120 + k * 14},${70 + k * 18},220,.6)`; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); } ctx.restore(); light(ctx, e.x, yy, 16, 'rgba(255,240,255,.95)'); lab(ctx, x2 ? 'EXIT' : 'fold', e.x, yy - 40, 24, '#6C3FC0'); }
  else if (e.t === 'pad') { if (!L.gateOpen) light(ctx, e.x, e.y - 8, 40 + Math.sin(tt * .12) * 8, 'rgba(255,170,60,.32)'); spr(ctx, L.gateOpen ? 'pad_down' : 'pad_up', e.x, e.y + 1, { s: .5 }); }
  else if (e.t === 'demo') { const id = e.st === 1 ? 'penny_tilt' : e.st === 2 ? 'penny_talk' : 'penny_idle', px = e.st ? e.px : e.x, hy = e.hy || 0, gy = e.y - hy; shadow(ctx, px, e.y + 1, 18 - Math.min(9, hy / 9), .5); if (e.st === 1 && e.kind === 'dash') for (let k = 1; k < 4; k++) spr(ctx, id, px - k * 14, gy, { s: .5, a: .3 - k * .08 }); spr(ctx, id, px, gy, { s: .5 }); if (e.st === 0 && Math.abs(L.p.x - e.x) < 700) lab(ctx, 'watch me!', e.x, e.y - 134, 28, '#1F4E78'); else if (e.st === 2 && Math.abs(L.p.x - px) < 400) lab(ctx, 'your turn!', px, e.y - 134, 26, '#1F4E78'); }
  else if (e.t === 'crush') { const x = e.x + (e.shk || 0), top = e.y; chainLine(x, top - 600, x, top + 6); shadow(ctx, e.x, e.floor + 50, 34, e.st === 'shake' ? .8 : e.st === 'wait' ? .35 : .55); spr(ctx, 'crusher', x, top + 22, { s: .5 }); if (e.st === 'shake') lab(ctx, '!', x, top - 12, 46, '#E0402A'); }
  else if (e.t === 'swing') { chainLine(e.ax, e.ay, e.bx, e.by); spr(ctx, 'bolt', e.ax, e.ay, { s: .5 }); const a = Math.atan2(e.by - e.ay, e.bx - e.ax) - Math.PI / 2; spr(ctx, 'ball0', e.bx, e.by, { s: .66, rot: a }); }
  else if (e.t === 'spin') { const a = e.a === undefined ? 0 : e.a; for (let k = 0; k < 2; k++) { const bx = e.ax + Math.cos(a + k * Math.PI) * e.len, by = e.ay + Math.sin(a + k * Math.PI) * e.len; chainLine(e.ax, e.ay, bx, by); spr(ctx, 'ball' + k, bx, by, { s: .56, rot: a }); } spr(ctx, 'bolt', e.ax, e.ay, { s: .62, rot: a }); }
  else if (e.t === 'jet') { shadow(ctx, e.x, e.y + 1, 20); if (e.state === 2) { light(ctx, e.x, e.y - 80, 130, wv === 2 ? 'rgba(220,240,255,.14)' : wv === 4 ? 'rgba(90,170,255,.28)' : wv === 5 ? 'rgba(130,70,255,.28)' : 'rgba(255,130,40,.30)'); flame(e.x, e.y - 12, 138, wv, tt); } else if (e.state === 1) flame(e.x, e.y - 12, 26 + Math.sin(tt * .8) * 8, wv, tt); spr(ctx, 'jet', e.x, e.y + 1, { s: .5 }); }
  else if (e.t === 'turret') { shadow(ctx, e.x, e.y + 1, 26); const kick = e.cd > 160 ? 3 : 0; spr(ctx, 'turret', e.x - e.face * kick, e.y + 1, { s: .5, flip: e.face < 0, sx: e.tele > 0 ? 1 + Math.sin(tt * .9) * .03 : 1 }); if (e.tele > 0) light(ctx, e.x + e.face * 26, e.y - 22, 16 + (32 - e.tele) * .8, 'rgba(255,60,40,.8)'); }
  else if (e.t === 'roll') { if (e.dead) spr(ctx, 'smudge_bloom', e.x, e.y, { s: .45, a: Math.min(1, e.dead / 24) }); else { shadow(ctx, e.x, e.y + 1, 24); spr(ctx, 'ball1', e.x, e.y - 23, { s: .62, rot: e.rot }); } }
}
function drawWorldFx(L, camx, camy, x0, x1, y0, y1, tt) {
  const def = L.def, plain = !Film.ok || !Film.on;
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) { let c = ch(tx, ty); if (plain && L.tiles.data[ty * L.w.W + tx] === 128) c = 'w'; if (c !== 'w' && c !== 'e') continue; const X = tx * T, Y = ty * T; if (plain) { ctx.fillStyle = 'rgba(48,124,160,.34)'; ctx.fillRect(X, Y, T, T); if (ch(tx, ty - 1) !== 'w' && ch(tx, ty - 1) !== 'e') { ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const px = X + k * 6, py = Y + 3 + Math.sin(tt * .08 + tx + k * .9) * 2.5; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); } }
    if (c === 'e') { const ox = (tt * 1.4 + ty * 9) % 48, g = ctx.createLinearGradient(X + ox - 26, 0, X + ox, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(230,250,255,.55)'); ctx.strokeStyle = g; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X + ox - 26, Y + 22); ctx.lineTo(X + ox, Y + 24); ctx.stroke(); }
    if (hash(tx * 7 + ty * 3) > .5) { const bb = (tt * .5 + hash(tx * 3 + ty) * 100) % 48, bx = X + 10 + hash(tx + ty) * 28 + Math.sin(tt * .1 + tx) * 2, by = Y + 48 - bb; ctx.strokeStyle = 'rgba(225,246,255,.75)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(bx, by, 3.2, 0, 7); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(bx - 1.1, by - 1.1, .9, 0, 7); ctx.fill(); } }
  for (const z of def.zones || []) { const X = z.x0 * T, W = (z.x1 - z.x0 + 1) * T; if (X + W < camx || X > camx + VW) continue; ctx.fillStyle = 'rgba(134,96,220,.16)'; ctx.fillRect(X, camy, W, VH); for (const ex2 of [X, X + W]) { const g = ctx.createLinearGradient(ex2 - 26, 0, ex2 + 26, 0); g.addColorStop(0, 'rgba(190,150,255,0)'); g.addColorStop(.5, `rgba(206,170,255,${.5 + Math.sin(tt * .08) * .15})`); g.addColorStop(1, 'rgba(190,150,255,0)'); ctx.fillStyle = g; ctx.fillRect(ex2 - 26, camy, 52, VH); } lab(ctx, '\u2194 mirror ink \u2194', X + W / 2, camy + 150, 34, '#6C3FC0'); }
  if (L.tide && plain) { const ty = L.tide.y; ctx.fillStyle = 'rgba(14,10,30,.95)'; ctx.beginPath(); ctx.moveTo(camx - 20, camy + VH + 40); for (let x = camx - 20; x <= camx + VW + 20; x += 20) ctx.lineTo(x, ty + Math.sin(x * .03 + tt * .08) * 5); ctx.lineTo(camx + VW + 20, camy + VH + 40); ctx.closePath(); ctx.fill(); }
  if (L.chase) { const cxp = L.chase.x, jig = Math.sin(tt * .5) * 2.5; if (cxp > camx - 260) { const g = ctx.createLinearGradient(cxp, 0, cxp + 70, 0); g.addColorStop(0, 'rgba(20,8,14,.45)'); g.addColorStop(1, 'rgba(20,8,14,0)'); ctx.fillStyle = g; ctx.fillRect(cxp, camy, 70, VH); ctx.fillStyle = paper; ctx.fillRect(camx - 40, camy - 10, cxp - 120 - camx + 40, VH + 20); spr(ctx, 'eraser', cxp + 4 + jig, camy + VH / 2 + Math.cos(tt * .37) * 4, { s: .5 }); for (let k = 0; k < 16; k++) { const f = (tt * 2.1 + k * 53) % 110, yy = camy + ((k * 97 + tt * .8) % VH); droplet(ctx, { x: cxp + 10 + f, y: yy, vx: 0, vy: 1, l: 20 - f * .16, r: 2 + (k % 3) * 1.2, col: k % 3 ? '#D9868E' : '#8A6A74' }); } } if (L.chase.wait > 0) lab(ctx, 'here it comes...', camx + VW / 2, camy + 150, 36, '#E0402A'); }
}
let darkC = null;
function drawScreenFx(L, camx, camy) {
  const def = L.def; if (!def.dark) return; if (!darkC) darkC = mk(VW, VH); const d = darkC.getContext('2d'); d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, VW, VH); d.fillStyle = `rgba(6,6,16,${Math.min(.92, def.dark + .24)})`; d.fillRect(0, 0, VW, VH); d.globalCompositeOperation = 'destination-out';
  const hole = (x, y, r0, r1, a = 1) => { const g = d.createRadialGradient(x, y, r0, x, y, r1); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(.5, `rgba(0,0,0,${a * .55})`); g.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = g; d.fillRect(x - r1, y - r1, r1 * 2, r1 * 2); };
  const px = L.p.x + 13 - camx, py = L.p.y + 20 - camy; hole(px, py, 40, 400 + Math.sin(L.t * .13) * 8); for (const e of L.ents) { if (e.got || e.x < camx - 200 || e.x > camx + VW + 200) continue; if (e.t === 'drop') hole(e.x - camx, e.y - camy, 2, e.gold ? 90 : 44, .7); else if (e.t === 'jet' && e.state === 2) hole(e.x - camx, e.y - 80 - camy, 10, 220, .9); else if (e.t === 'ck' && e.on || e.t === 'swatch' || e.t === 'heart') hole(e.x - camx, e.y - 20 - camy, 4, 120, .8); }
  if (L.goal && L.goalOpen) hole(L.goal[0] * T + 24 - camx, L.goal[1] * T + 20 - camy, 10, 190, .9); ctx.drawImage(darkC, 0, 0, VW, VH); light(ctx, px, py, 260, 'rgba(255,170,90,.16)');
}
let vigC = null, vigR = null;
function vignette() { if (!vigC) { vigC = mk(VW, VH); const x = vigC.getContext('2d'), g = x.createRadialGradient(VW / 2, VH / 2, VH * .45, VW / 2, VH / 2, VH * .98); g.addColorStop(0, 'rgba(20,12,8,0)'); g.addColorStop(1, 'rgba(20,12,8,.42)'); x.fillStyle = g; x.fillRect(0, 0, VW, VH); } return vigC; }
function vignetteRed() { if (!vigR) { vigR = mk(VW, VH); const x = vigR.getContext('2d'), g = x.createRadialGradient(VW / 2, VH / 2, VH * .4, VW / 2, VH / 2, VH * .95); g.addColorStop(0, 'rgba(201,40,30,0)'); g.addColorStop(1, 'rgba(201,40,30,.7)'); x.fillStyle = g; x.fillRect(0, 0, VW, VH); } return vigR; }
function drawAmbient(L) {
  const n = L.def.world, t = L.t, na = SET.fx === 0 ? 0 : SET.fx === 1 ? L.amb.length >> 1 : L.amb.length; ctx.save();
  for (let i = 0; i < na; i++) {
    const a = L.amb[i], near = i % 7 === 0, x = a.x, y = a.y; // every seventh is close to the lens: big and soft
    if (n === 1) { a.x += .5 + a.v; a.y += .5 + a.v * .6; if (a.x > VW + 20) a.x = -20; if (a.y > VH + 20) a.y = -20; if (i % 2) { const k = Math.sin(t * .05 + a.ph), s = 3.2 + a.v * 2.4; ctx.save(); ctx.translate(x, y); ctx.rotate(t * .02 + a.ph); ctx.scale(1, .35 + Math.abs(k) * .65); const g = ctx.createLinearGradient(-s, 0, s, 0); g.addColorStop(0, '#f7d3da'); g.addColorStop(1, '#df8fa0'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-s * 1.4, 0); ctx.quadraticCurveTo(-s * .2, -s * 1.1, s * 1.3, -s * .25); ctx.quadraticCurveTo(s * .9, 0, s * 1.3, s * .25); ctx.quadraticCurveTo(-s * .2, s * 1.1, -s * 1.4, 0); ctx.fill(); ctx.restore(); } else light(ctx, x, y, near ? 13 : 3.4, near ? 'rgba(255,240,190,.22)' : 'rgba(255,240,190,.6)'); }
    else if (n === 2) { a.x -= .3 + a.v * .4; a.y += Math.sin(t * .03 + a.ph) * .3; if (a.x < -20) a.x = VW + 20; light(ctx, x, y, near ? 16 : 3 + a.v * 2, near ? 'rgba(255,214,176,.16)' : 'rgba(255,226,196,.6)'); }
    else if (n === 3) { a.y -= .4 + a.v * .6; a.x += Math.sin(t * .04 + a.ph) * .5; if (a.y < -20) a.y = VH + 20; const f = .6 + .4 * Math.sin(t * .2 + a.ph * 3); light(ctx, x, y, near ? 15 : 4 + a.v * 3, `rgba(255,${near ? 150 : 170},70,${(near ? .2 : .85) * f})`); }
    else if (n === 4) { a.y += .8 + a.v * 1.2; a.x += Math.sin(t * .03 + a.ph) * .6; if (a.y > VH + 20) { a.y = -20; } const r = near ? 13 + a.v * 6 : 2.6 + a.v * 3; ctx.globalAlpha = near ? .35 : .95; ctx.drawImage(glow('rgba(244,249,255,1)', near ? 0 : .5), x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; }
    else { a.y -= .25 + a.v * .3; a.x += Math.sin(t * .02 + a.ph) * .4; if (a.y < -20) a.y = VH + 20; if (i % 3) { const r = near ? 12 : 2.4 + a.v * 2.4; ctx.globalAlpha = near ? .22 : .8; ctx.drawImage(glow('rgba(20,12,40,1)', near ? 0 : .7), x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; } else light(ctx, x, y, 5 + a.v * 4, 'rgba(200,170,255,.55)'); }
  }
  ctx.restore();
}
function drawCrit(L, cam) {
  if (SET.fx === 0) return;
  for (const c of L.crit) { const x = ((c.x - cam.x * c.f * .5 + L.t * (c.k === 'bird' ? .5 : .25)) % (VW + 200) + VW + 200) % (VW + 200) - 100, y = c.y + Math.sin(L.t * .03 + c.ph) * 20; spr(sctx, c.k + (Math.floor(L.t / (c.k === 'bird' ? 14 : 8)) % 2), x, y, { s: c.k === 'bird' ? .5 : .5, rot: c.k === 'fly' ? .4 + Math.sin(L.t * .05 + c.ph) * .3 : 0 }); }
}
function playerFrame(L) {
  const p = L.p; if (p.on && Math.abs(p.vx) < .5 && L.t % 240 > 232) return 'p_blink'; if (p.on && Math.abs(p.vx) > 1.5 && L.skidIn && Math.sign(L.skidIn) !== Math.sign(p.vx)) return 'p_skid'; if (L.state === 'dead') return 'p_hurt'; if (L.state === 'win') return 'p_win'; if (p.dashT > 0) return 'p_dash'; if (L.inv > 70) return 'p_hurt';
  if (!p.on) return L.djT > 0 ? 'p_dj' : p.vy < 0 ? 'p_jump' : 'p_fall';
  if (Math.abs(p.vx) > .6) { L.rt = (L.rt || 0) + Math.abs(p.vx) * .045; return 'p_run' + (Math.floor(L.rt) % 6); } return 'p_idle' + (Math.floor(L.t / 30) % 2);
}
function drawPlayer(c, L) {
  const p = L.p; for (const t of L.trail) spr(c, 'p_dash', t.x + 13, t.y + 40, { s: .6, flip: t.f < 0, a: t.l / 34 });
  if (L.state === 'dead') { const k = L.st; if (k > 40) return; spr(c, 'p_hurt', p.x + 13, p.y + 40 - Math.sin(k / 40 * Math.PI) * 60, { s: .6, a: 1 - k / 40, rot: k * .03 }); return; }
  if (L.inv > 0 && L.state === 'play' && Math.floor(L.inv / 4) % 2) return;
  { let gy = -1; const tx = Math.floor((p.x + 13) / T); for (let ty = Math.floor((p.y + 40) / T); ty < Math.floor((p.y + 40) / T) + 7; ty++) { const cc = Phys.tile(L.w, tx, ty); if (Phys.SOLID[cc] || Phys.ONEWAY[cc]) { gy = ty * T; break; } } if (gy > 0) { const h = gy - (p.y + 40), k = clamp(1 - h / 300, .2, 1); shadow(c, p.x + 13, gy + 1, 25 * k, .62 * k); } }
  { const g = SAVE.ghost && SAVE.ghost[L.def.id]; if (g && L.state === 'play' && SET.ghost !== 0) { const i = Math.floor(L.t / 2) * 3; if (i + 5 < g.length) { const gx = g[i], gy = g[i + 1], mv = Math.abs(g[i + 3] - gx), air = Math.abs(g[i + 4] - gy) > 1.5; spr(c, air ? (g[i + 4] < gy ? 'p_jump' : 'p_fall') : mv > 1 ? 'p_run' + (Math.floor(L.t / 5) % 6) : 'p_idle0', gx + 13, gy + 40, { s: .6, flip: g[i + 2] < 0, a: .25 }); } } }
  const sq = L.sq || 0, br = p.on && Math.abs(p.vx) < .5 ? Math.sin(L.t * .07) * .014 : 0; const cf = COSTUMES[SET.costume || 0][1]; if (cf) c.filter = cf; spr(c, playerFrame(L), p.x + 13, p.y + 40, { s: .6, flip: p.face < 0, sx: 1 - sq * .6 - br, sy: 1 + sq + br, rot: p.on ? clamp(p.vx * .008, -.05, .05) : clamp(p.vx * .012, -.09, .09) }); if (cf) c.filter = 'none';
  if (L.spawnT > 0) { const k = 1 - L.spawnT / 40; c.save(); c.globalAlpha = 1 - k; light(c, p.x + 13, p.y + 20, 30 + k * 70, 'rgba(255,120,70,.8)'); c.restore(); }
}
function text(c, s, x, y, size = 30, col = INK, align = 'left', font = 'Caveat', w = 700) { c.font = `${w} ${size}px "${font}", cursive`; c.textAlign = align; c.fillStyle = col; c.fillText(s, x, y); }
// writing that floats over the world: a paper-white halo keeps it readable on any background
function lab(c, s, x, y, size, col, align = 'center', font = 'Caveat', w = 700) { c.font = `${w} ${size}px "${font}", cursive`; c.textAlign = align; c.lineJoin = 'round'; c.strokeStyle = 'rgba(16,10,8,.35)'; c.lineWidth = size * .26; c.strokeText(s, x, y + 1.5); c.strokeStyle = 'rgba(253,248,236,.96)'; c.lineWidth = size * .17; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); }
// pale writing directly on dark wood, leather or a darkened scene
function ptext(s, x, y, size, align = 'center', col = '#FBF3E2', font = 'Caveat', w = 700) { const c = ctx; c.font = `${w} ${size}px "${font}", cursive`; c.textAlign = align; c.fillStyle = 'rgba(8,4,2,.75)'; c.fillText(s, x + size * .02, y + size * .055); c.fillStyle = col; c.fillText(s, x, y); }
function wrap(c, s, maxW) { const words = s.split(' '), lines = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; } if (cur) lines.push(cur); return lines; }
let curToast = null, toastT = 0;
function star(c, x, y, r, on) { spr(c, on ? 'star_on' : 'star_off', x, y, { s: r / 38 }); }
// a real card: paper grain, a soft edge and a shadow. Each size is painted once.
const plates = new Map();
function plateImg(w, h) {
  const k = w + 'x' + h; let p = plates.get(k); if (p) return p; if (plates.size > 80) plates.clear(); const m = 18, c = mk((w + m * 2) * RS, (h + m * 2) * RS), x = c.getContext('2d'); x.scale(RS, RS); x.translate(m, m);
  const shape = () => { x.beginPath(); const st = 13; for (let i = 0; i <= w; i += st) x.lineTo(i, hash(i * 1.3 + w) * 1.5); for (let i = 0; i <= h; i += st) x.lineTo(w - hash(i * 2.1 + h) * 1.5, i); x.lineTo(w, h); for (let i = w; i >= 0; i -= st) x.lineTo(i, h - hash(i * 1.7 + 3) * 1.5); for (let i = h; i >= 0; i -= st) x.lineTo(hash(i * 1.9 + 7) * 1.5, i); x.closePath(); };
  x.save(); x.shadowColor = 'rgba(14,8,6,.55)'; x.shadowBlur = 11 * RS; x.shadowOffsetY = 4.5 * RS; x.fillStyle = '#F2E8D3'; shape(); x.fill(); x.restore(); x.save(); shape(); x.clip(); const pt = x.createPattern(paperImg, 'repeat'); try { pt.setTransform(new DOMMatrix().scale(.5)); } catch (e) { } x.fillStyle = pt; x.fillRect(0, 0, w, h);
  const g = x.createLinearGradient(0, 0, w * .4, h); g.addColorStop(0, 'rgba(255,255,255,.28)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(120,82,44,.16)'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.restore(); x.strokeStyle = 'rgba(96,66,38,.35)'; x.lineWidth = .8; shape(); x.stroke();
  p = { c, m }; plates.set(k, p); return p;
}
function plate(x, y, w, h, a = 1) { w = Math.round(w); h = Math.round(h); const p = plateImg(w, h); ctx.save(); ctx.globalAlpha *= Math.min(1, a * 1.05); ctx.drawImage(p.c, x - p.m, y - p.m, w + p.m * 2, h + p.m * 2); ctx.restore(); }
function bar(x, y, w, h, k, col) { ctx.fillStyle = 'rgba(30,18,10,.42)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill(); if (k > 0) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x + 1, y + 1, Math.max(h - 2, (w - 2) * k), h - 2, h / 2 - 1); ctx.fill(); const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(.45, 'rgba(255,255,255,.05)'); g.addColorStop(1, 'rgba(0,0,0,.2)'); ctx.fillStyle = g; ctx.fill(); } }
function drawHUD(L) {
  const shk = L.inv > 80 ? (Math.random() - .5) * 6 : 0;
  if (L.hearts === 1 && L.state === 'play' && MAXH() > 1) { const a = .1 + .07 * Math.sin(L.t * .12); const g = ctx.createRadialGradient(VW / 2, VH / 2, VH * .45, VW / 2, VH / 2, VH * .95); g.addColorStop(0, 'rgba(201,87,63,0)'); g.addColorStop(1, `rgba(201,87,63,${a * 3})`); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); if (L.t % 150 === 0) Aud.sfx('warn'); }
  plate(14, 14, 190, 192, .97);
  for (let i = 0; i < MAXH(); i++) spr(ctx, i < L.hearts ? 'heart_full' : 'heart_empty', 38 + i * (MAXH() > 3 ? 31 : 44) + shk, 42, { s: (MAXH() > 3 ? .46 : .6) + (i === L.hearts - 1 && L.hearts === 1 ? Math.sin(L.t * .2) * .06 : 0) });
  spr(ctx, `drop${L.def.world}_0`, 36, 92, { s: .5 }); text(ctx, `${L.got}/${L.total}`, 62, 102, 28);
  spr(ctx, 'swatch0', 40, 130, { s: .34 }); text(ctx, `${L.sw}/${countSwatch(L.def)}`, 62, 140, 28);
  spr(ctx, 'icon_nib', 38, 170, { s: .3 }); text(ctx, 'tries ' + Math.max(0, L.lives), 62, 180, 26, L.lives <= 0 ? '#C9573F' : INK);
  if (L.shield) spr(ctx, 'bubble', 176, 170, { s: .22 });
  if (L.air < 100) { bar(VW / 2 - 80, 32, 160, 13, L.air / 100, L.air < 30 ? '#D9402A' : '#3D9FD0'); lab(ctx, 'breath', VW / 2, 66, 22, '#1F4E78'); }
  if (L.tipT > 0 && L.cause) { L.tipT--; ctx.globalAlpha = clamp(L.tipT / 30, 0, 1); plate(VW / 2 - 340, VH - 150, 680, 52, .9); text(ctx, TIPS[L.cause] || TIPS.fall, VW / 2, VH - 114, 30, '#2C4A66', 'center'); ctx.globalAlpha = 1; }
  if (L.combo > 1) text(ctx, `x${L.combo}`, 176, 102, 28, '#C9573F', 'right');
  plate(VW - 330, 14, 316, 78, .97); text(ctx, `${L.def.id}  ${L.def.name}`, VW - 28, 46, 28, INK, 'right');
  L.dsc = (L.dsc || 0) + Math.ceil((L.score - (L.dsc || 0)) * .15); if (L.dsc > L.score) L.dsc = L.score; const ts = Math.floor(L.t / 60), over = L.def.par && ts > L.def.par; text(ctx, `${Math.floor(ts / 60)}:${String(ts % 60).padStart(2, '0')}   ${L.dsc} pts`, VW - 28, 80, 24, over ? '#B04A33' : '#7A6E60', 'right'); if (L.def.par && !over && L.def.par - ts <= 10 && L.state === 'play' && L.t % 60 === 0) Aud.sfx('warn'); { const bt = SAVE.done[L.def.id] && SAVE.done[L.def.id].time; if (bt && bt < 1e8) text(ctx, `best ${Math.floor(bt / 60)}:${String(bt % 60).padStart(2, '0')}`, VW - 262, 80, 22, ts < bt ? '#5C7F48' : '#B04A33', 'left'); }
  if (L.abil.dj) spr(ctx, 'icon_feather', VW - 316, 54, { s: .3 }); if (L.abil.dash) spr(ctx, 'icon_nib', VW - 290, 54, { s: .3 });
  // level progress
  const prog = clamp((L.p.x) / (L.def.W * T), 0, 1); bar(VW / 2 - 150, 11, 300, 9, prog, WORLDS[L.def.world].hue); spr(ctx, 'p_idle0', VW / 2 - 150 + 300 * prog, 27, { s: .26 });
  if (banner && banner.t < 170) { const a = banner.t < 20 ? banner.t / 20 : banner.t > 140 ? (170 - banner.t) / 30 : 1; ctx.globalAlpha = a; ctx.font = '700 60px Caveat'; const tw = Math.max(420, ctx.measureText(`${banner.id} — ${banner.name}`).width + 80); plate(VW / 2 - tw / 2, 34, tw, 118, 1); text(ctx, WORLDS[banner.w].name, VW / 2, 76, 44, WORLDS[banner.w].hue, 'center', 'Reenie Beanie', 400); text(ctx, `${banner.id} — ${banner.name}`, VW / 2, 130, 60, INK, 'center'); ctx.globalAlpha = 1; }
  if (!curToast && toasts.length) { curToast = toasts.shift(); toastT = 230; } if (curToast) { toastT--; const a = clamp(Math.min(toastT, 30) / 30, 0, 1); ctx.globalAlpha = a; plate(VW / 2 - 300, 196, 600, 50, .95); text(ctx, curToast, VW / 2, 230, 28, '#B04A33', 'center'); ctx.globalAlpha = 1; if (toastT <= 0) curToast = null; }
  if (!paused && L.hintT > 0 && L.def.hints[L.hint]) { const a = clamp(Math.min(L.hintT, 40) / 40, 0, 1); ctx.globalAlpha = a; ctx.font = '700 30px "Caveat"'; const lines = wrap(ctx, L.def.hints[L.hint], 560), h = lines.length * 34 + 22; const hy = banner && banner.t < 170 ? 168 : 38; plate(VW / 2 - 300, hy, 600, h, .93); lines.forEach((ln, i) => text(ctx, ln, VW / 2, hy + 36 + i * 34, 30, '#2C4A66', 'center')); spr(ctx, 'penny_talk', VW / 2 - 326, hy + h + 14, { s: .5 }); ctx.globalAlpha = 1; }
  if (L.boss && !L.boss.calm) { const b = L.boss, w = 360; plate(VW / 2 - w / 2 - 8, 28, w + 16, 52, .97); text(ctx, WORLDS[L.def.world].bossName, VW / 2, 52, 26, '#6E6492', 'center'); bar(VW / 2 - w / 2 + 4, 58, w - 8, 12, b.hp / b.max, '#D9402A'); }
  if (L.state === 'dead') { ctx.fillStyle = `rgba(18,8,8,${clamp((L.st - 6) / 18, 0, .72)})`; ctx.fillRect(0, 0, VW, VH); }
  if (L.state === 'win' && L.st > 30) {
    const k = clamp((L.st - 30) / 20, 0, 1); ctx.globalAlpha = k; plate(VW / 2 - 260, 150, 520, 436, .96);
    text(ctx, L.secretExit ? 'Secret exit!' : 'Colour restored!', VW / 2, 218, 64, '#C9573F', 'center'); if (L.st > 70) { plate(VW / 2 - 300, 596, 600, 46, .92); } if (L.st > 70) text(ctx, L.perfect ? 'Penny: \u201CPerfect page! Not a drop missed.\u201D' : L.stars >= 3 ? 'Penny: \u201CThree stars! Look at that colour.\u201D' : L.deaths === 0 ? 'Penny: \u201CClean run, Dab!\u201D' : 'Penny: \u201CWe got there. That is what counts.\u201D', VW / 2, 627, 26, '#2C4A66', 'center'); for (let i = 0; i < 3; i++) star(ctx, VW / 2 - 70 + i * 70, 270 + (i === 1 ? -8 : 0), 26, i < L.stars && L.st > 50 + i * 14);
    const rows = [[`Colour drops`, `${L.got}/${L.total}`], [`Swatches`, `${L.sw}/${countSwatch(L.def)}`], [`Time${L.nbTime && prevSeen(L) ? '  ★ best' : ''}`, `${Math.floor(L.t / 3600)}:${String(Math.floor(L.t / 60) % 60).padStart(2, '0')}`], [`Tumbles`, `${L.deaths}`], [`Par bonus`, `+${L.parBonus || 0}`], [`Points${L.nbScore && prevSeen(L) ? '  ★ best' : ''}`, `${L.score}`]];
    rows.forEach(([a, b], i) => { text(ctx, a, VW / 2 - 190, 350 + i * 38, 32, INK); text(ctx, b, VW / 2 + 190, 350 + i * 38, 32, '#2C4A66', 'right'); });
    if (L.perfect) text(ctx, 'PERFECT  ·  every drop, every swatch, no tumbles', VW / 2, 134, 30, '#B8860B', 'center'); if (L.st > 90) text(ctx, 'Enter: continue', VW / 2, 574, 26, '#7A6E60', 'center'); ctx.globalAlpha = 1;
  }
  if (paused) {
    ctx.fillStyle = 'rgba(16,10,8,.58)'; ctx.fillRect(0, 0, VW, VH); plate(VW / 2 - 330, 92, 660, 546, 1); text(ctx, 'Paused', VW / 2, 178, 84, INK, 'center');
    PAUSE().forEach((t, i) => text(ctx, (i === pauseSel ? '→ ' : '') + t, VW / 2, 240 + i * 41, i === pauseSel ? 37 : 31, i === pauseSel ? '#B04A33' : INK, 'center'));
    ptext('Up/Down + Enter  ·  H: controls  ·  +/- volume  ·  F fullscreen', VW / 2, VH - 36, 26);
  }
  if (Aud.muted) ptext('sound off', VW - 24, VH - 20, 24, 'right');
}
const PAUSE = () => ['Resume', 'Restart level', 'Back to the map', 'Sound: ' + (Aud.muted ? 'off' : 'on'), 'Resolution: ' + resLabel(), 'Screen shake: ' + (SET.shake ? 'on' : 'off'), 'Effects: ' + ['low', 'medium', 'high'][SET.fx], 'Assist mode: ' + (SET.assist ? 'on (5 hearts, slower hazards)' : 'off'), 'Remap keys'];
function nextRes() { SET.q = ((SET.q || 0) + 1) % 5; autoCap = 3; saveSet(); setRes(wantRS()); fit(); }
function prevSeen(L) { return L.hadPrev; }
function countSwatch(def) { let n = 0; for (const r of def.rows) for (const c of r) if (c === '*') n++; return n; }

// ================= cutscenes =================
function startCutscene(key, done) {
  CUT = { key, shots: STORY.CUTS[key], i: 0, t: 0, done, typed: 0, played: new Set() }; scene = 'cut'; Aud.music(key === 'prologue' ? 0 : key === 'epilogue' ? 0 : 5 > 0 ? 0 : 0); Aud.sfx('page'); SAVE.seen[key] = 1; save();
}
let narrAud = null;
function narrStop() { try { if (narrAud) { narrAud.pause(); narrAud = null; } } catch (e) { } }
function narrDur() { return (typeof NARR_DUR !== 'undefined' && NARR_DUR[CUT.key + '_' + CUT.i]) || 0; }
function cutUpdate() {
  const sh = CUT.shots[CUT.i]; CUT.t += 1 / 60;
  if (CUT.na !== CUT.i && CUT.t > .3) { CUT.na = CUT.i; CUT.nstart = CUT.nstart || []; CUT.nstart[CUT.i] = (CUT.tot || 0); narrStop(); if (!window.__film_silent) { try { narrAud = new Audio(`audio/narr_${CUT.key}_${CUT.i}.mp3`); narrAud.volume = .95; const pr = narrAud.play(); if (pr && pr.catch) pr.catch(() => { }); } catch (e) { } } }
  CUT.tot = (CUT.tot || 0) + 1 / 60; const hold = Math.max(sh.dur + 1.2, narrDur() + .9); const tp0 = Math.floor(CUT.typed / 3); CUT.typed += 1.4; if (CUT.typed < sh.cap.text.length && Math.floor(CUT.typed / 3) !== tp0) Aud.sfx({ p: 'blipP', c: 'blipB', d: 'blipD' }[sh.cap.who] || 'blipN');
  if (sh.sfx) for (const [t, n] of sh.sfx) if (CUT.t >= t && !CUT.played.has(CUT.i + n)) { CUT.played.add(CUT.i + n); Aud.sfx(n); }
  const adv = edge.ok || edge.j || edge.r; if (adv) { if (CUT.typed < sh.cap.text.length) CUT.typed = 1e9; else if (CUT.t > 1.2) nextShot(); }
  if (CUT.t >= hold && !sh.end) nextShot(); if (sh.end && CUT.t >= Math.max(sh.dur + 4, narrDur() + 1.5)) nextShot();
  if (edge.esc) { CUT.i = CUT.shots.length; nextShot(); }
}
function nextShot() { narrStop(); CUT.i++; CUT.t = 0; CUT.typed = 0; Aud.sfx('page'); if (CUT.i >= CUT.shots.length) { const d = CUT.done; CUT.i = CUT.shots.length - 1; go(() => { d && d(); }); } }
function drawActor(c, a, t) {
  const fr = Math.floor(t * 8) % 6;
  if (a.penny) { const st = a.penny === 'talk' ? 'penny_talk' : a.penny === 'tilt' ? 'penny_tilt' : 'penny_idle'; spr(c, st, a.x, a.y + Math.sin(t * 2) * 3, { s: a.s, flip: a.flip }); }
  else if (a.spr) { const wob = 1 + Math.sin(t * 2.2) * .03; spr(c, a.spr === 'boss_blot_0' ? 'boss_blot_' + (Math.floor(t * 3) % 2) : a.spr, a.x, a.y, { s: a.s, sy: wob }); }
  else spr(c, `e_${a.emo}_${fr}`, a.x, a.y, { s: a.s, flip: a.flip });
}
function drawCutscene() {
  const sh = CUT.shots[CUT.i], p = clamp(CUT.t / sh.dur, 0, 1), e = ease(p), a = sh.cam.a, b = sh.cam.b, cx = lerp(a[0], b[0], e) + Math.sin(CUT.t * .6) * 5, cy = lerp(a[1], b[1], e) + Math.cos(CUT.t * .5) * 4, z = Math.max(1.012, lerp(a[2], b[2], e)), sc = VW / 1920 * z, hx = 960 / z, hy = 540 / z, X = clamp(cx, hx, 1920 - hx), Y = clamp(cy, hy, 1080 - hy);
  ctx = sctx; ctx.save(); ctx.translate(VW / 2, VH / 2); ctx.scale(sc, sc); ctx.translate(-X, -Y);
  if (sh.bloom) { const bl = sh.bloom, pp = clamp((p - bl.t0) / (bl.t1 - bl.t0), 0, 1); pic(ctx, sh.bg, 'sk', 0, 0, 1920, 1080);
    if (bl.mode === 'in') { if (!brushes) makeBrushes(); mvx.setTransform(1, 0, 0, 1, 0, 0); mvx.clearRect(0, 0, Mv.width, Mv.height); mvx.setTransform(RS * sc, 0, 0, RS * sc, RS * (VW / 2 - X * sc), RS * (VH / 2 - Y * sc)); const R = ease(pp) * 2700; for (let k = 0; k < 3; k++) { mvx.save(); mvx.translate(bl.cx + k * 40 - 40, bl.cy + (k % 2) * 40); mvx.rotate(k * 2.1); mvx.drawImage(brushes[k], -R, -R, R * 2, R * 2); mvx.restore(); } mvx.globalCompositeOperation = 'source-in'; pic(mvx, sh.bg, 'real', 0, 0, 1920, 1080); mvx.globalCompositeOperation = 'source-over'; mvx.setTransform(RS, 0, 0, RS, 0, 0); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(Mv, 0, 0); ctx.restore(); }
    else { ctx.save(); ctx.globalAlpha = 1 - ease(pp); pic(ctx, sh.bg, 'real', 0, 0, 1920, 1080); ctx.restore(); } }
  else pic(ctx, sh.bg, 'real', 0, 0, 1920, 1080);
  for (const ac of (sh.actors || [])) { ctx.save(); ctx.globalAlpha = clamp(CUT.t / .6, 0, 1); shadow(ctx, ac.x, ac.y + 3, (ac.spr ? 150 : ac.penny ? 34 : 62) * ac.s, .62); drawActor(ctx, ac, CUT.t + (ac.x % 7)); ctx.restore(); }
  ctx.restore(); if (sh.bg === 'cs_desk') { const f = .10 + Math.sin(CUT.t * 7) * .008; light(ctx, VW / 2 + (1245 - X) * sc, VH / 2 + (520 - Y) * sc, 420 * z, `rgba(255,180,90,${f.toFixed(3)})`); }
  if (!Film.ok || !Film.on) ctx.drawImage(vignette(), 0, 0, VW, VH); filmQ = { bloom: .3, knee: .84, vig: .34, t: CUT.t, sat: 1.05 };
  // caption
  ctx = hctx; const cap = sh.cap; ctx.font = '700 38px "Caveat"'; const lines = wrap(ctx, cap.text, 1000), h = lines.length * 44 + 30, y0 = VH - h - 26; plate(110, y0, 1060, h, .98);
  const col = cap.who === 'p' ? '#1F4E78' : cap.who === 'c' ? '#B04A33' : INK; let rem = Math.floor(CUT.typed); lines.forEach((ln, i) => { const part = ln.slice(0, Math.max(0, rem)); rem -= ln.length + 1; text(ctx, part, 144, y0 + 44 + i * 44, 38, col); });
  if (cap.who === 'p') spr(ctx, 'penny_talk', 66, y0 + h + 4, { s: .5 }); else if (cap.who === 'c') spr(ctx, 'boss_blot_0', 62, y0 + h, { s: .26 }); else if (cap.who === 'd') spr(ctx, 'e_happy_' + (Math.floor(CUT.t * 6) % 6), 62, y0 + h, { s: .6 });
  if (sh.end) { text(ctx, 'Dab', VW / 2, 270, 118, '#3A2E27', 'center'); text(ctx, 'and the Colourless Book', VW / 2, 340, 60, '#6E4634', 'center'); }
  for (let i = 0; i < CUT.shots.length; i++) { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.arc(30 + i * 22, 31.5, i === CUT.i ? 7.5 : 5.5, 0, 7); ctx.fill(); ctx.fillStyle = i === CUT.i ? '#E8583A' : 'rgba(250,242,226,.75)'; ctx.beginPath(); ctx.arc(30 + i * 22, 30, i === CUT.i ? 7 : 5, 0, 7); ctx.fill(); }
  ptext('Enter: next    Esc: skip', VW - 24, 36, 23, 'right'); ctx = sctx;
}

// ================= credits =================
function startCredits() { scene = 'credits'; credT = 0; Aud.music(0); }
const CREDITS = ['Dab and the Colourless Book', '', 'A picture-book platformer', '', 'Story, levels, code, sound   Claude', 'Sculpted and lit in 3D with   Blender Cycles', 'Original pen & wash edition   Lemo-Opuscar \u00B7 ClaudeAnimationBase', 'Fonts   Caveat & Reenie Beanie (SIL OFL)', '', '5 worlds \u00B7 20 levels \u00B7 5 bosses', '', 'Thank you for painting!', '', '', '\u2026and on the very last page, a new blot stirred.', 'Dab will return in  \u201CThe Missing Margin\u201D'];
function remapUpdate() {
  if (remapWait) return;
  if (edge.dn) { remapSel = (remapSel + 1) % (REMAP.length + 1); Aud.sfx('ui'); } if (edge.up) { remapSel = (remapSel + REMAP.length) % (REMAP.length + 1); Aud.sfx('ui'); }
  if (edge.esc) { scene = 'level'; paused = true; return; }
  if (edge.ok) { Aud.sfx('ui'); if (remapSel === REMAP.length) { scene = 'level'; paused = true; } else remapWait = true; }
}
const pretty = c => c.replace('Key', '').replace('Arrow', '').replace('Left', ' L').replace('Right', ' R');
function backdrop(id, dim = .5) { ctx = sctx; pic(sctx, id); filmQ = { bloom: .26, vig: .36, t: frame / 60 }; ctx = hctx; ctx.fillStyle = `rgba(20,12,8,${dim})`; ctx.fillRect(0, 0, VW, VH); }
function drawRemap() {
  backdrop('cs_cover', .5); plate(210, 40, 860, 590, 1); text(ctx, 'Remap keys', VW / 2, 126, 80, INK, 'center');
  REMAP.forEach(([a, nm], i) => { const ks = Object.keys(KM).filter(k => KM[k] === a).map(pretty).join(', '); const sel = i === remapSel; text(ctx, (sel ? '→ ' : '') + nm, 300, 230 + i * 70, sel ? 46 : 38, sel ? '#B04A33' : INK, 'left'); text(ctx, remapWait && sel ? 'press a key...' : ks, 640, 230 + i * 70, 28, '#1F4E78', 'left'); });
  text(ctx, (remapSel === REMAP.length ? '→ ' : '') + 'Back', 300, 230 + REMAP.length * 70, remapSel === REMAP.length ? 46 : 38, remapSel === REMAP.length ? '#B04A33' : INK, 'left');
  ptext('Up/Down choose \u00B7 Enter rebind \u00B7 Esc back. New keys are added to the old ones.', VW / 2, VH - 36, 26); ctx = sctx;
}
function drawCredits() {
  const day = GR.story && GR.story.ok; backdrop(day ? 'cs_endpage' : 'cs_cover', .12); if (!GR.story) group('story'); ctx.save(); ctx.beginPath(); ctx.rect(0, 40, VW, VH - 80); ctx.clip(); const y0 = VH - credT * 1.1; CREDITS.forEach((l, i) => { const y = y0 + i * 56; if (y > -60 && y < VH + 60) { ctx.globalAlpha = clamp(Math.min(y - 60, VH - 30 - y) / 70, 0, 1); text(ctx, l, VW / 2, y, i === 0 ? 72 : 36, i === 0 ? '#C8492F' : INK, 'center'); } }); ctx.restore();
  ctx = sctx; shadow(ctx, 200, VH - 26, 62, .6); spr(ctx, 'e_happy_' + (Math.floor(credT / 8) % 6), 200, VH - 28, { s: 1.0 }); shadow(ctx, VW - 200, VH - 26, 30, .6); spr(ctx, 'penny_talk', VW - 200, VH - 28, { s: .8 });
}
// ================= title / overworld =================
let titleT = 0;
function musicTitle() { Aud.music(0); }
function titleItems() { const seenC = CUTKEYS.filter(k => SAVE.seen[k]), res = 'Resolution: ' + resLabel(), look = 'Look: ' + LOOKS[SET.look || 0].name, snd = 'Sound: ' + (Aud.muted ? 'off' : 'on'); return SAVE.seen.prologue ? ['Continue', 'New game', 'Story replay: ' + (seenC[titleCut % seenC.length] || 'prologue'), 'Costume: ' + COSTUMES[SET.costume || 0][0], look, res, snd] : ['Start', look, res, snd]; }
function drawTitle() {
  titleT++; ctx = sctx; pic(ctx, 'cs_cover'); filmQ = { bloom: .30, knee: .84, rays: .22, sun: [.02, -.05], vig: .36, t: titleT / 60, sat: 1.06 };
  for (let i = 0; i < 14; i++) { const x = (i * 197 + titleT * (.3 + (i % 3) * .1)) % (VW + 100) - 50, y = VH - ((i * 131 + titleT * (.4 + (i % 4) * .15)) % (VH + 80)), s = .45 + (i % 4) * .14; shadow(ctx, x + 14, y + 26 * s + 18, 15 * s, .28); spr(ctx, `drop${1 + i % 5}_${Math.floor(titleT / 14 + i) % 2}`, x, y, { s, rot: Math.sin(titleT * .02 + i) * .2 }); }
  const j = Math.abs(Math.sin(titleT * .08)) * 18, cf = COSTUMES[SET.costume || 0][1]; shadow(ctx, VW / 2 - 330, 602, 66 - j * .8, .7); if (cf) ctx.filter = cf; spr(ctx, 'e_happy_' + (Math.floor(titleT / 8) % 6), VW / 2 - 330, 600 - j, { s: 1.25 }); if (cf) ctx.filter = 'none'; shadow(ctx, VW / 2 + 330, 604, 34, .7); spr(ctx, 'penny_idle', VW / 2 + 330, 602, { s: 1.0, rot: Math.sin(titleT * .04) * .03 });
  // the title is letterpressed into the label
  ctx = hctx; for (const [dy, col, col2] of [[1.6, 'rgba(255,255,255,.75)', 'rgba(255,255,255,.75)'], [0, '#A8321C', '#4A2E20']]) { text(ctx, 'Dab', VW / 2, 270 + dy, 124, col, 'center'); text(ctx, 'and the Colourless Book', VW / 2, 342 + dy, 58, col2, 'center'); }
  const items = titleItems(), gap = items.length > 5 ? 32.5 : 44; plate(VW / 2 - 215, 396, 430, 22 + items.length * gap, 1); items.forEach((t, i) => { const sel = i === titleSel; text(ctx, (sel ? '→ ' : '') + t, VW / 2, (gap < 44 ? 429 : 434) + i * gap, sel ? (gap < 44 ? 34 : 42) : (gap < 44 ? 29 : 34), sel ? '#B04A33' : INK, 'center'); });
  if (SAVE.seen.prologue) { const st = SAVE.stats || { deaths: 0, t: 0 }; let dr = 0; for (const id in SAVE.done) dr += SAVE.done[id].drops || 0; const sec = Math.floor(st.t / 60); ptext(`page ${pagePct()}% painted  \u00B7  ${dr} drops  \u00B7  ${st.deaths} tumbles  \u00B7  ${Math.floor(sec / 3600)}h ${Math.floor(sec / 60) % 60}m played`, VW / 2, VH - 53, 20); }
  ptext('Arrows / WASD move · Space jump · Shift or X dash · Esc pause · H help · M sound', VW / 2, VH - 31, 21); ptext('Produced by Jack Orville Rose Jr', VW / 2, VH - 9, 19); ctx = sctx;
}
function titleUpdate() {
  const items = titleItems().length; if (edge.dn || edge.r) { titleSel = (titleSel + 1) % items; Aud.sfx('ui'); } if (edge.up || (keys.l && edge.l)) { titleSel = (titleSel + items - 1) % items; Aud.sfx('ui'); }
  if (edge.ok) { Aud.sfx('ui'); const cont = SAVE.seen.prologue; const sel = titleSel;
    if (cont && sel === 0) go(() => openOverworld(lastWorld(), false)); else if (cont && sel === 2) { const sc = CUTKEYS.filter(k => SAVE.seen[k]); const key = sc[titleCut % sc.length] || 'prologue'; titleCut++; go(() => startCutscene(key, () => { scene = 'title'; musicTitle(); })); } else if (cont && sel === 3) { let k = SET.costume || 0; do { k = (k + 1) % COSTUMES.length; } while (!costumeOK(k)); SET.costume = k; saveSet(); } else if ((cont && sel === 4) || (!cont && sel === 1)) { lookSel = SET.look || 0; scene = 'looks'; } else if ((cont && sel === 5) || (!cont && sel === 2)) nextRes(); else if ((cont && sel === 1) || (!cont && sel === 0)) { SAVE = { done: {}, seen: {}, best: {} }; save(); go(() => startCutscene('prologue', () => openOverworld(1, true))); } else { Aud.mute(); } }
}
const lastWorld = () => { let w = 1; for (let k = 2; k <= 5; k++) if (worldUnlocked(k)) w = k; return w; };
function openOverworld(w, fresh) {
  const pts = STORY.OW[w], poly = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]; for (let k = 0; k < 24; k++) { const t = k / 24, t2 = t * t, t3 = t2 * t; poly.push([0, 1].map(d => .5 * (2 * p1[d] + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3))); } } poly.push(pts[pts.length - 1]);
  // start at the first unfinished level
  let idx = 1; for (let k = 1; k <= 4; k++) if (completed(w + '-' + k)) idx = Math.min(5, k + 1); if (fresh) idx = 0;
  OWS = { w, poly, idx, u: idx * 24, tgt: idx * 24, t: 0, mask: mk(240, 135), flip: false, wasMoving: false };
  const mx = OWS.mask.getContext('2d'); OWS.mx = mx; OWS.revealed = new Set();
  scene = 'ow'; Aud.music(WORLDS[w].music, false); Aud.sfx('page'); SAVE.last = w; save(); owReveal();
}
function owReveal() { const w = OWS.w; for (let k = 0; k <= 5; k++) { const done = k === 0 || (k >= 1 && k <= 4 && completed(w + '-' + k)) || (k === 5 && completed(w + '-4')); if (done && !OWS.revealed.has(k)) { OWS.revealed.add(k); const [x, y] = STORY.OW[w][k]; for (let i = 0; i < 2; i++) bloomAt(OWS.mx, x, y, k === 0 ? 330 : 400, 1 / 8); } } }
const bonusPos = w => { const [x, y] = STORY.OW[w][2]; return [x, y > 520 ? y - 230 : y + 230]; };
const bonusOpen = w => !!(SAVE.exits && SAVE.exits[w]) || completed(w + '-2');
const nodeOpen = (w, k) => (k === 4 && SAVE.sc && SAVE.sc[w] && completed(w + '-2')) || k === 0 || (k >= 1 && k <= 4 && (k === 1 || completed(w + '-' + (k - 1)))) || (k === 5 && completed(w + '-4'));
function owUpdate() {
  const o = OWS, w = o.w; o.t++;
  if (edge.m) Aud.mute(); if (edge.prev || edge.next) { const d = edge.next ? 1 : -1; let nw = w + d; if (nw >= 1 && nw <= 5 && worldUnlocked(nw)) go(() => openOverworld(nw, false)); }
  const moving = Math.abs(o.u - o.tgt) > .01;
  if (moving) { const d = Math.sign(o.tgt - o.u); o.u += d * Math.min(Math.abs(o.tgt - o.u), .55); o.flip = d < 0; }
  else {
    const cur = Math.round(o.u / 24); o.idx = cur;
    if (o.onB) { if (edge.ok) { Aud.sfx('ui'); go(() => { loadLevel('b' + w); scene = 'level'; }); } else if (edge.dn || edge.l || edge.r || edge.esc) { o.onB = false; Aud.sfx('ui'); } return; }
    if (cur === 2 && edge.up && bonusOpen(w)) { o.onB = true; Aud.sfx('ui'); return; }
    if (cur === 2 && edge.dn && SAVE.sc && SAVE.sc[w] && completed(w + '-2')) { o.u = o.tgt = 4 * 24; Aud.sfx('page'); owReveal(); return; }
    if (edge.r && cur < 5 && nodeOpen(w, cur + 1)) o.tgt = (cur + 1) * 24; else if (edge.l && cur > 0) o.tgt = (cur - 1) * 24;
    if (edge.ok) { if (cur >= 1 && cur <= 4) { const id = w + '-' + cur; Aud.sfx('ui'); go(() => { loadLevel(id); scene = 'level'; }); } else if (cur === 5) { Aud.sfx('ui'); if (w < 5) { const nw = w + 1; go(() => openOverworld(nw, true)); } else go(() => startCutscene('epilogue', () => startCredits())); } }
    if (edge.esc) go(() => { scene = 'title'; musicTitle(); });
  }
}
function drawOverworld() {
  const o = OWS, w = o.w, sc = VW / 1920, id = 'ow' + w, t = o.t; ctx = sctx;
  pic(sctx, id, 'sk'); wx.clearRect(0, 0, VW, VH); pic(wx, id, 'real'); mvx.clearRect(0, 0, VW, VH); mvx.drawImage(o.mask, 0, 0, 240, 135, 0, 0, VW, VH); wx.globalCompositeOperation = 'destination-in'; wx.drawImage(Mv, 0, 0, VW, VH); wx.globalCompositeOperation = 'source-over'; sctx.drawImage(Wc, 0, 0, VW, VH);
  const P = STORY.OW[w]; for (let i = 0; i < 4; i++) { const cx = ((i * 430 + t * (.22 + i * .05)) % (VW + 700)) - 350, cy = 110 + i * 170 + Math.sin(t * .01 + i) * 6; ctx.save(); ctx.globalAlpha = .20; for (const [dx, dy, r] of [[0, 0, 150], [110, -20, 120], [-110, 14, 110]]) ctx.drawImage(glow('rgba(8,14,34,1)'), cx + dx - r, cy + dy - r * .5, r * 2, r); ctx.restore(); }
  if (w === 4) for (let i = 0; i < 70; i++) { const x = (hash(i) * VW + Math.sin(t * .02 + i) * 18 + VW) % VW, y = (hash(i + 99) * VH + t * (.5 + hash(i * 3) * .9)) % (VH + 20) - 10, r = 2 + hash(i * 7) * 2.6; ctx.drawImage(glow('rgba(244,249,255,1)', .5), x - r, y - r, r * 2, r * 2); }
  if (w <= 3) for (let i = 0; i < 3; i++) { const x = ((i * 600 + t * .6) % (VW + 200)) - 100, y = 150 + i * 90 + Math.sin(t * .04 + i) * 14; shadow(ctx, x + 40, y + 74, 13, .35); spr(ctx, 'bird' + (Math.floor(t / 14) % 2), x, y, { s: .6 }); }
  for (let k = 0; k < o.poly.length; k += 4) { const pt = o.poly[k], on = ((k + Math.floor(t / 4)) % 24) < 4; ctx.drawImage(glow(on ? 'rgba(255,238,190,1)' : 'rgba(40,20,10,.55)', .4), pt[0] * sc - (on ? 6 : 3.4), pt[1] * sc - (on ? 6 : 3.4), on ? 12 : 6.8, on ? 12 : 6.8); }
  const tags = []; for (let k = 0; k <= 5; k++) {
    const [x, y] = P[k].map(v => v * sc), open = nodeOpen(w, k), done = k >= 1 && k <= 4 && completed(w + '-' + k);
    if (k >= 1 && k <= 4) {
      const next = open && !done && (k === 1 || completed(w + '-' + (k - 1))); shadow(ctx, x, y + 16, 50, .6); if (next) light(ctx, x, y + 6, 76 + Math.sin(t * .1) * 9, 'rgba(255,190,90,.55)'); spr(ctx, open ? 'node_open' : 'node_locked', x, y + 12, { s: .56 });
      if (k === 4) spr(ctx, `boss_${['', 'smudge', 'captain', 'smoke', 'frost', 'blot'][w]}_` + (done ? 'calm' : '0'), x, y + 6, { s: .23, a: open ? 1 : .6 }); else { shadow(ctx, x, y + 3, 12, .6); spr(ctx, done ? 'flag_on' : 'flag_off', x, y + 4, { s: .56, a: open ? 1 : .6, sx: done ? 1 + Math.sin(t * .1 + k) * .04 : 1 }); }
      tags.push(() => { const id = w + '-' + k, name = LEVELS.find(l => l.id === id).name; plate(x - 27, y + 30, 54, 30, open ? 1 : .8); text(ctx, id, x, y + 54, 28, open ? INK : '#9A8E80', 'center'); if (Math.abs(o.u - k * 24) < .5 && !o.onB) { ctx.font = '700 34px Caveat'; const tw = ctx.measureText(name).width + 44; plate(x - tw / 2, y - 122, tw, 46, 1); text(ctx, name, x, y - 88, 34, '#B04A33', 'center'); }
        if (done) { const d = SAVE.done[id]; for (let q = 0; q < 3; q++) star(ctx, x - 20 + q * 20, y + 72, 10, q < (d.stars || 1)); lab(ctx, `${d.drops || 0}/${d.total || 0}`, x, y + 100, 21, '#5A4A3C'); const m = medalOf(id); if (m) spr(ctx, 'medal_' + MEDAL[m][0], x + 40, y - 26, { s: .62 }); if (d.perfect) { light(ctx, x, y, 60 + Math.sin(t * .08) * 5, 'rgba(255,214,96,.35)'); } } });
    } else if (k === 5) { const ok = completed(w + '-4'); if (ok) light(ctx, x, y, 80 + Math.sin(t * .08) * 6, 'rgba(255,200,90,.5)'); shadow(ctx, x, y + 14, 34, .6); spr(ctx, ok ? 'pot_open' : 'pot_closed', x, y + 14, { s: .46, a: ok ? 1 : .75 }); tags.push(() => lab(ctx, w < 5 ? 'next page' : 'the end', x, y + 44, 26, INK)); }
  }
  if (bonusOpen(w)) { const [bx0, by0] = bonusPos(w).map(v => v * sc), [nx, ny] = P[2].map(v => v * sc), bl = LEVELS.find(l => l.id === 'b' + w), bd = SAVE.done['b' + w]; shadow(ctx, bx0, by0 + 16, 46, .6); light(ctx, bx0, by0, 70 + Math.sin(t * .07) * 6, 'rgba(170,110,255,.42)'); spr(ctx, 'node_open', bx0, by0 + 12, { s: .5 }); spr(ctx, bd ? 'star_on' : 'star_off', bx0, by0 - 8 + Math.sin(t * .06) * 3, { s: .52 });
    tags.push(() => { lab(ctx, 'bonus', bx0, by0 + 46, 26, '#6C3FC0'); if (o.onB) { lab(ctx, bl.name, bx0, by0 - 104, 36, '#6C3FC0'); lab(ctx, 'Enter: play bonus page', bx0, by0 - 74, 23, INK); } else if (Math.abs(o.u - 48) < .5) lab(ctx, 'Up: bonus page', nx, ny - 134, 25, '#6C3FC0'); });
    if (SAVE.sc && SAVE.sc[w] && completed(w + '-2')) { const [sx, sy] = P[4].map(v => v * sc); ctx.strokeStyle = 'rgba(190,140,255,.9)'; ctx.lineWidth = 4; ctx.setLineDash([3, 12]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(nx + 20, ny + 22); ctx.quadraticCurveTo((nx + sx) / 2, Math.max(ny, sy) + 90, sx - 20, sy + 22); ctx.stroke(); ctx.setLineDash([]); if (Math.abs(o.u - 48) < .5 && !o.onB) tags.push(() => lab(ctx, 'Down: shortcut to the boss', (nx + sx) / 2, Math.max(ny, sy) + 110, 24, '#6C3FC0')); } }
  const poly = o.poly, i0 = clamp(Math.floor(o.u), 0, poly.length - 2), f = o.u - i0, [ax, ay] = poly[i0], [bx, by] = poly[Math.min(poly.length - 1, i0 + 1)], px0 = lerp(ax, bx, f) * sc, py0 = lerp(ay, by, f) * sc, px = o.onB ? bonusPos(w)[0] * sc : px0, py = o.onB ? bonusPos(w)[1] * sc : py0;
  const mv = Math.abs(o.u - o.tgt) > .01, cf = COSTUMES[SET.costume || 0][1]; ctx = hctx; tags.forEach(q => q()); ctx = sctx; const onNode = !mv ? 24 : 0; shadow(ctx, px + onNode, py + 15, 26, .7); if (cf) ctx.filter = cf; spr(ctx, mv ? 'w_walk_' + (Math.floor(t / 5) % 6) : 'e_happy_' + (Math.floor(t / 9) % 6), px + onNode, py + 15, { s: .60, flip: o.flip }); if (cf) ctx.filter = 'none';
  filmQ = { bloom: w === 4 ? .5 : .28, knee: .84, vig: .34, t: t / 60, sat: 1.05, lift: FILM[w].lift };
  ctx = hctx; ctx.font = '700 30px Caveat'; const bw = Math.max(330, ctx.measureText(WORLDS[w].blurb).width + 44); plate(14, 12, bw, 128, .97); text(ctx, WORLDS[w].name, 34, 64, 60, WORLDS[w].hue, 'left', 'Reenie Beanie', 400); text(ctx, WORLDS[w].blurb, 34, 98, 28, INK); text(ctx, `page ${pagePct()}% painted`, 34, 126, 23, '#7A6E60');
  ptext('← → walk · Enter play · Q/E change page · Esc title', VW / 2, VH - 16, 26);
  let tot = 0; for (const id in SAVE.done) if (/^\d/.test(id)) tot++; plate(VW - 222, 12, 208, 86, .97); text(ctx, `levels ${tot}/20`, VW - 34, 48, 32, INK, 'right');
  for (let k = 1; k <= 5; k++) { const x = VW - 40 - (5 - k) * 36, r = k === w ? 11 : 7.5; ctx.fillStyle = 'rgba(30,16,8,.35)'; ctx.beginPath(); ctx.arc(x, 77.5, r + 1, 0, 7); ctx.fill(); ctx.fillStyle = worldUnlocked(k) ? WORLDS[k].hue : '#B9AF9C'; ctx.beginPath(); ctx.arc(x, 76, r, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(x - r * .3, 76 - r * .35, r * .28, 0, 7); ctx.fill(); }
  ctx = sctx;
}

// ================= main loop =================
function update() {
  frame++; const inp = readInput();
  if (edge.full) { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (e) { } }
  if (edge.vup || edge.vdn) { Aud.setVol(edge.vup ? .1 : -.1); toasts.push('volume ' + Math.round(Aud.vol * 100) + '%'); }
  if (edge.help) showHelp = !showHelp; else if (showHelp && (edge.esc || edge.ok)) showHelp = false;
  if (showHelp) { for (const k in edge) edge[k] = false; return; }
  if (fade.to !== fade.a) { fade.a += Math.sign(fade.to - fade.a) * (fade.spd || .06); if (Math.abs(fade.to - fade.a) < .07) { fade.a = fade.to; if (fade.to === 1) { const cb = fade.cb; fade = { a: 1, to: 0, cb: null, spd: .05 }; cb && cb(); } } }
  if (fade.a > .5 && fade.cb) { } if (edge.m && scene !== 'ow') Aud.mute();
  if (scene === 'title') titleUpdate(); else if (scene === 'ow') owUpdate(); else if (scene === 'cut') cutUpdate();
  else if (scene === 'remap') remapUpdate(); else if (scene === 'looks') looksUpdate();
  else if (scene === 'credits') { credT++; if (edge.ok || edge.esc || credT > (CREDITS.length * 56 + VH) / 1.1 + 200) go(() => { scene = 'title'; musicTitle(); }); }
  else if (scene === 'level' && Lv) {
    if (edge.restart && !paused && Lv.state === 'play') { loadLevel(Lv.def.id); }
    if (edge.esc) { paused = !paused; pauseSel = 0; Aud.duck(paused); Aud.sfx('ui'); }
    if (paused) {
      if (edge.dn) { pauseSel = (pauseSel + 1) % 9; Aud.sfx('ui'); } if (edge.up) { pauseSel = (pauseSel + 8) % 9; Aud.sfx('ui'); }
      if (edge.ok) { Aud.sfx('ui'); if (pauseSel === 0) { paused = false; Aud.duck(false); } else if (pauseSel === 1) { paused = false; Aud.duck(false); loadLevel(Lv.def.id); } else if (pauseSel === 2) { paused = false; Aud.duck(false); go(() => openOverworld(Lv.def.world, false)); } else if (pauseSel === 3) Aud.mute(); else if (pauseSel === 4) nextRes(); else if (pauseSel === 5) { SET.shake = SET.shake ? 0 : 1; saveSet(); } else if (pauseSel === 6) { SET.fx = (SET.fx + 1) % 3; saveSet(); } else if (pauseSel === 7) { SET.assist = SET.assist ? 0 : 1; saveSet(); toasts.push(SET.assist ? 'Assist on from the next attempt.' : 'Assist off from the next attempt.'); } else { paused = false; Aud.duck(false); remapSel = 0; scene = 'remap'; } }
    } else if (hitstop > 0) hitstop--; else if (slow > 0 && (slow-- % 2)) { } else levelUpdate(inp);
  }
  for (const k in edge) edge[k] = false;
}
let loadT = 0;
function drawLoading() { loadT++; sctx.globalAlpha = 1; if (PIC.cs_cover && PIC.cs_cover.real) { pic(sctx, 'cs_cover'); sctx.fillStyle = 'rgba(16,10,8,.6)'; sctx.fillRect(0, 0, VW, VH); } else { sctx.fillStyle = '#1b1310'; sctx.fillRect(0, 0, VW, VH); }
  let a = loaded, b = Math.max(1, total); if (ready) { a = b = 0; for (const n of needs()) { a += GR[n].n; b += GR[n].m; } b = Math.max(1, b); } ctx = hctx; ptext('painting the pages\u2026 ' + Math.round(a / b * 100) + '%', VW / 2, VH / 2 + 60, 42); bar(VW / 2 - 170, VH / 2 + 84, 340, 12, a / b, '#D9502F'); if (ready) spr(ctx, 'p_run' + (Math.floor(loadT / 5) % 6), VW / 2, VH / 2, { s: 1.1 }); ctx = sctx; filmQ = { bloom: .2, vig: .4, t: loadT / 60 }; }
function render() {
  setRes(wantRS()); hctx.globalAlpha = 1; hctx.clearRect(0, 0, VW, VH); filmQ = null; ctx = sctx;
  if (!ready || waiting().length) drawLoading(); else {
    if (scene === 'looks') drawLooks(); else if (scene === 'remap') drawRemap(); else if (scene === 'credits') drawCredits(); else if (scene === 'title') drawTitle(); else if (scene === 'ow' && OWS) drawOverworld(); else if (scene === 'cut' && CUT) drawCutscene(); else if (scene === 'level' && Lv) drawLevel(); applyLook();
  }
  ctx = hctx;
  if (fade.a > 0) { // a sheet of paper turns across the page
    const cover = fade.to === 1, w = VW + 260, X = (cover ? fade.a : 1 - fade.a) * w - 130, dir = cover ? 1 : -1, g = ctx.createLinearGradient(X, 0, X + 90 * dir, 0); g.addColorStop(0, 'rgba(10,6,4,.6)'); g.addColorStop(1, 'rgba(10,6,4,0)'); ctx.fillStyle = g; ctx.fillRect(cover ? X : X - 90, 0, 90, VH);
    ctx.fillStyle = paper || '#F3EBDA'; const a = cover ? 0 : X, b = cover ? X : VW; if (b > a) { ctx.fillRect(a, 0, b - a, VH); const c = ctx.createLinearGradient(X, 0, X - 150 * dir, 0); c.addColorStop(0, 'rgba(255,255,255,.55)'); c.addColorStop(.14, 'rgba(70,46,26,.30)'); c.addColorStop(.42, 'rgba(255,255,255,.22)'); c.addColorStop(1, 'rgba(120,90,60,0)'); ctx.fillStyle = c; ctx.fillRect(cover ? X - 150 : X, 0, 150, VH); }
  }
  if (showHelp) { ctx.fillStyle = 'rgba(16,10,8,.78)'; ctx.fillRect(0, 0, VW, VH); plate(170, 34, 940, 604, 1); text(ctx, 'Controls', VW / 2, 120, 80, INK, 'center'); ['Move   arrows / WASD / D-pad', 'Jump   Space / Z / Up   (hold = higher)', 'Double jump   jump again in the air  (from world 3)', 'Dash   Shift / X   (from world 5)  \u00B7  dashing through enemies defeats them', 'Run   hold C   \u00B7   Walk slowly   hold Down', 'Stomp smudges from above \u00B7 nibs and scribbles hurt', 'Pause   Esc   \u00B7   Restart level   R', 'Sound   M   \u00B7   Volume   + / -   \u00B7   Fullscreen   F'].forEach((l, i) => text(ctx, l, VW / 2, 190 + i * 52, 31, INK, 'center')); text(ctx, 'H or Enter to close', VW / 2, 612, 25, '#8A6A50', 'center'); }
  ctx = sctx; const q2 = filmQ || {}; q2.fx = SET.fx; const lk = LOOKS[scene === 'looks' ? lookSel : (SET.look || 0)]; if (lk && lk.p) { q2.bloom = (q2.bloom || 0) * .4; q2.rays = 0; q2.haze = 0; } Film.draw(q2);
}
let last = 0, acc = 0;
let slowN = 0, fastN = 0;
function loop(t) { requestAnimationFrame(loop); const raw = t - last, dt = Math.min(100, raw); last = t; if (scene === 'level' && !paused && raw < 400 && !waiting().length) { if (raw > 30) { slowN++; fastN = 0; } else { slowN = Math.max(0, slowN - 1); }
  // on a slow machine: drop the resolution first, then the effects
  if (slowN > 90) { slowN = 0; const i = RES.indexOf(RS); if (!SET.q && i > 0) { autoCap = RES[i - 1]; toasts.push('Running slowly \u2014 picture set to ' + RESN[i] + '.'); } else if (SET.fx > 0) { SET.fx--; toasts.push('Running slowly \u2014 effects set to ' + ['low', 'medium'][SET.fx] + '.'); } } } acc += dt; let n = 0; while (acc >= 1000 / 60 && n < 5) { if (ready && !waiting().length) update(); acc -= 1000 / 60; n++; } render(); }
function fit() { const r = Math.min(innerWidth / VW, innerHeight / VH), w = VW * r, h = VH * r, d = Math.min(devicePixelRatio || 1, 3840 / w); stage.style.width = w + 'px'; stage.style.height = h + 'px'; Film.size(Math.round(w * d), Math.round(h * d)); }
Film.keep = HEADLESS || q.has('keep'); Film.init(cv, fcv); addEventListener('resize', fit); fit(); setRes(wantRS());

// ================= test hook =================
window.__game = {
  get scene() { return scene; }, get lv() { return Lv; }, flags, SAVE: () => SAVE,
  get titleSel() { return titleSel; }, get lookSel() { return lookSel; },
  tick(n) { for (let i = 0; i < n; i++) update(); }, playCut(key) { window.__cutDone = false; startCutscene(key, () => { window.__cutDone = true; }); }, cutIdx() { return CUT ? CUT.i : -1; }, title() { scene = 'title'; fade = { a: 0, to: 0 }; },
  look(i) { SET.look = i; }, picker(i) { lookSel = i; scene = 'looks'; },
  ow(w, onB) { for (let k = 1; k <= 4; k++) SAVE.done[w + '-' + k] = SAVE.done[w + '-' + k] || { t: 99 }; openOverworld(w, false); fade = { a: 0, to: 0 }; if (onB && OWS) OWS.onB = true; return scene; },
  load(id) { loadLevel(id); scene = 'level'; fade = { a: 0, to: 0 }; banner = null; },
  // replay recorded input codes without rendering; returns {won, frames, x}
  replay(id, codes, opt = {}) {
    flags.noEnemies = opt.noEnemies !== false; flags.god = !!opt.god; loadLevel(id); scene = 'level'; fade = { a: 0, to: 0 }; const L = Lv; if (flags.noEnemies) for (const [gx2, gy2] of L.gates) setTile(gx2, gy2, '.'); let f = 0; const out = { won: false };
    for (; f < codes.length + 200; f++) { const c = f < codes.length ? codes[f] : 0; inputOverride = { l: c & 1 ? 1 : 0, r: c & 2 ? 1 : 0, jp: c & 4 ? 1 : 0, j: c & 8 ? 1 : 0, d: c & 16 ? 1 : 0 }; levelUpdate(inputOverride); if (L.state === 'win' || L.state === 'dead') break; }
    inputOverride = null; out.won = L.state === 'win'; out.dead = L.state === 'dead'; out.frames = f; out.x = Math.round(L.p.x); out.got = L.got; out.total = L.total; return out;
  },
  botBoss(id, maxF = 7200, onFrame) {
    flags.noEnemies = false; flags.god = false; loadLevel(id); scene = 'level'; fade = { a: 0, to: 0 }; const L = Lv; let f = 0, stomps = 0, lastHp = L.boss.hp;
    for (; f < maxF; f++) {
      const b = L.boss, p = L.p, px = p.x + 13; let l = 0, r = 0, j = 0, jp = 0; const dx = b.x - px;
      if (L.goalOpen && b.calm) { const gx = L.goal[0] * T + 24; if (px < gx - 8) r = 1; else if (px > gx + 8) l = 1; const gy = L.goal[1] * T + 24; if (p.on && Math.abs(px - gx) < 70 && p.y + 20 > gy + 30) { jp = 1; j = 1; } if (!p.on && p.vy < 0) j = 1; }
      else if (b.mode === 'stun' && !b.hurt) { if (Math.abs(dx) > 8) { r = dx > 0 ? 1 : 0; l = dx < 0 ? 1 : 0; } if (p.on && Math.abs(dx) < 90) { jp = 1; j = 1; } else if (!p.on && p.vy < 0) j = 1; }
      else {
        const away = px < b.x ? -1 : 1; const mid = (b.left + b.right) / 2;
        if (Math.abs(dx) < 330 && !(px < b.left + 100 && away < 0) && !(px > b.right - 100 && away > 0)) { if (away > 0) r = 1; else l = 1; } else if (Math.abs(dx) > 520) { if (dx > 0) r = 1; else l = 1; }
        const near = Math.abs(dx) < 170 && (b.mode === 'charge' && b.st === 'go' || b.mode === 'leap'); if (p.on && near) { jp = 1; j = 1; } if (!p.on && p.vy < 0) j = 1;
        for (const s of L.shots) { const sd = s.x - px; if (s.k === 'drop' && Math.abs(sd) < 70 && s.y < p.y + 20) { if (sd > 0) { l = 1; r = 0; } else { r = 1; l = 0; } } if ((s.k === 'wave' || (s.k === 'ice' && s.y > b.floor - 40)) && Math.abs(sd) < 150 && p.on && Math.sign(s.vx) === -Math.sign(sd)) { jp = 1; j = 1; } }
      }
      inputOverride = { l, r, jp, j, d: 0 }; levelUpdate(inputOverride); if (onFrame) onFrame(f);
      if (b.hp < lastHp) { stomps++; lastHp = b.hp; }
      if (L.state === 'win') break;
    }
    inputOverride = null; return { won: L.state === 'win', frames: f, hp: L.boss.hp, deaths: L.deaths, hearts: L.hearts, calm: L.boss.calm, state: L.state, stomps };
  },
  ids() { return LEVELS.map(l => l.id); },
  tp(x, y) { const L = Lv; L.p.x = x; L.p.y = y; L.p.vx = L.p.vy = 0; L.cam.x = clamp(x - VW / 2, 0, L.def.W * T - VW); L.cam.y = clamp(y - VH * .55, 0, L.def.H * T - VH); stamp(x, y, 1000); stamp(x - 300, y, 800); stamp(x + 300, y, 800); }, find(t) { return Lv.ents.filter(e => e.t === t).map(e => [Math.round(e.x ?? e.ax), Math.round(e.y ?? e.ay)]); }, tile(c) { const o = []; for (let y = 0; y < Lv.def.H; y++) for (let x = 0; x < Lv.def.W; x++) if (Lv.def.rows[y][x] === c) o.push([x, y]); return o; },
  // closed-loop bot: follow an A* plan (geometry only) and replan from the live state whenever it drifts. Enemies ON.
  botPlan(id, planFn, maxF = 9000) {
    flags.noEnemies = false; flags.god = false; loadLevel(id); scene = 'level'; fade = { a: 0, to: 0 }; const L = Lv; let f = 0, replans = 0, hits = 0, lastHearts = L.hearts, q = [], exp = null, hp = L.hearts;
    const fr = (a) => { const o = []; for (let k = 0; k < 6; k++) { const i = { l: a.l, r: a.r, jp: 0, j: 0, d: 0 }; if (a.a === 'J') { i.jp = k === 0 ? 1 : 0; i.j = 1; } else if (a.a === 'H') i.j = 1; else if (a.a === 'h') { i.jp = k === 0 ? 1 : 0; i.j = k < 2 ? 1 : 0; } else if (a.a === 'D') i.d = k === 0 ? 1 : 0; o.push(i); } return o; };
    const goalT = L.goal, lvd = { W: L.w.W, H: L.w.H, abilities: L.abil, rows: [] };
    const replan = () => { const pp = L.p; const r = planFn(lvd, 150000, goalT, { x: pp.x, y: pp.y, vx: pp.vx, vy: pp.vy, on: pp.on, coy: pp.coy, buf: pp.buf, air: pp.air, canDash: pp.canDash, dashT: pp.dashT, face: pp.face, cut: pp.cut, ice: pp.ice, dead: false, t: 0 }, L.w); replans++; return r; };
    let plan = null, pi = 0, stuck = 0;
    for (; f < maxF; f++) {
      if (L.state === 'win') break;
      if (L.state !== 'play') { levelUpdate({ l: 0, r: 0, jp: 0, j: 0, d: 0 }); continue; }
      if (!plan || pi >= plan.length || (f % 6 === 0 && exp && (Math.abs(exp.x - L.p.x) > 2 || Math.abs(exp.y - L.p.y) > 2))) {
        if (!plan || pi >= plan.length || exp) { const r = replan(); if (!r.ok) { stuck++; if (stuck > 5) break; levelUpdate({ l: 0, r: 0, jp: 0, j: 0, d: 0 }); continue; } plan = r.frames; pi = 0; }
      }
      const i = plan[pi++]; exp = null; levelUpdate(i);
      if (L.hearts < lastHearts) hits++; lastHearts = L.hearts;
      if (pi % 6 === 0 && pi < plan.length) { /* predicted state unknown here; drift detected via replan on mismatch below */ }
      // drift check: compare to a shadow simulation
      if (!L.__sh || pi === 1) { L.__sh = Object.assign({}, L.p, { ev: [] }); }
      Phys.step(L.w, L.__sh, i, L.abil);
      if (pi % 6 === 0) { exp = { x: L.__sh.x, y: L.__sh.y }; if (Math.abs(exp.x - L.p.x) > 2 || Math.abs(exp.y - L.p.y) > 2) { plan = null; L.__sh = null; } else exp = null; }
    }
    return { won: L.state === 'win', frames: f, deaths: L.deaths, hits, replans, got: L.got, total: L.total, x: Math.round(L.p.x), state: L.state };
  },
  goto(s, a) { if (s === 'ow') openOverworld(a || 1, false); else if (s === 'cut') startCutscene(a, () => { }); else if (s === 'title') { scene = 'title'; } fade = { a: 0, to: 0 }; },
  step(n, inp) { inputOverride = inp || { l: 0, r: 0, jp: 0, j: 0, d: 0 }; for (let i = 0; i < n; i++) { if (scene === 'level') levelUpdate(inputOverride); } inputOverride = null; },
  cut(t) { if (CUT) { CUT.t = t; CUT.typed = 1e9; } }, skipFade() { fade = { a: 0, to: 0 }; }, stampAll() { if (Lv) { stamp(Lv.p.x, Lv.p.y, 700); } }, banner() { banner = null; }, render, loaded: () => ready && !waiting().length, get res() { return [cv.width, cv.height]; }, setRes(k) { SET.q = k; setRes(wantRS()); fit(); }, chunks: () => chunks.size, mask: () => mask, bump: () => ++maskVer, cutTo(i) { CUT.i = i; },
  credits(t) { startCredits(); credT = t; fade = { a: 0, to: 0 }; }, pause(sel = 0) { paused = true; pauseSel = sel; },
  tick(n = 1) { for (let i = 0; i < n; i++) update(); }, setScene(s) { scene = s; },
};
touchSetup();
document.fonts && document.fonts.load('700 30px Caveat'); document.fonts && document.fonts.load('400 30px "Reenie Beanie"');
loadAssets(() => { ready = true; if (q.has('level')) { window.__game.load(q.get('level')); } else if (q.has('ow')) window.__game.goto('ow', +q.get('ow')); else if (q.has('cut')) window.__game.goto('cut', q.get('cut')); });
Aud.music(0);
if (!HEADLESS) requestAnimationFrame(loop); else { window.__render = render; }
})();
