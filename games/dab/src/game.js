// Dab and the Colourless Book: game runtime (levels, entities, bosses, cutscenes, overworld, rendering).
(() => {
'use strict';
const { T, PW, PH, K } = Phys, VW = 1280, VH = 720, INK = '#3A2E27';
const { WORLDS, OW, CUTS } = STORY, LEVELS = Levels.LEVELS;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
cv.width = VW; cv.height = VH;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const Wc = mk(VW, VH), Ic = mk(VW, VH), Mv = mk(VW, VH), wx = Wc.getContext('2d'), ix = Ic.getContext('2d'), mvx = Mv.getContext('2d');
const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const q = new URLSearchParams(location.search), HEADLESS = q.has('headless');

// ================= assets =================
const IMG = {}, SP = {}; let loaded = 0, total = 0, paper = null, ready = false;
function loadAssets(cb) {
  fetch('assets/atlas.json').then(r => r.json()).then(man => {
    const files = new Set();
    for (const g in man) man[g].forEach(pg => { for (const m in pg.files) files.add(pg.files[m]); pg.items.forEach(it => { SP[it.id] = Object.assign({}, it, { files: pg.files }); }); });
    total = files.size; files.forEach(f => { const im = new Image(); im.onload = im.onerror = () => { if (++loaded >= total) { cb(); } }; im.src = 'assets/' + f; IMG[f] = im; });
  });
}
function spr(c, id, x, y, o = {}) {
  const s = SP[id]; if (!s) return; const im = IMG[s.files[o.layer || 'both']]; if (!im || !im.complete) return;
  const sc = o.s ?? .5; c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.flip) c.scale(-1, 1); if (o.sx || o.sy) c.scale(o.sx || 1, o.sy || 1); if (o.a !== undefined) c.globalAlpha = o.a;
  c.drawImage(im, s.x, s.y, s.w, s.h, -s.ax * sc, -s.ay * sc, s.w * sc, s.h * sc); c.restore();
}
function makePaper() {
  const c = mk(512, 512), x = c.getContext('2d'); x.fillStyle = '#F3EBDA'; x.fillRect(0, 0, 512, 512);
  const id = x.getImageData(0, 0, 512, 512), d = id.data; for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 14; d[i] += n; d[i + 1] += n; d[i + 2] += n * 1.1; } x.putImageData(id, 0, 0);
  for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(150,120,80,${.03 + Math.random() * .04})`; x.beginPath(); x.arc(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 6, 0, 7); x.fill(); }
  return ctx.createPattern(c, 'repeat');
}

// ================= audio helpers / input / save =================
let SAVE = { done: {}, seen: {}, best: {} }; const SET = { shake: 1, fx: 2, assist: 0 }; try { Object.assign(SET, JSON.parse(localStorage.getItem('dab_set_v1') || '{}')); } catch (e) { } const MAXH = () => SET.assist ? 5 : 3; const saveSet = () => { try { localStorage.setItem('dab_set_v1', JSON.stringify(SET)); } catch (e) { } };
try { const s = localStorage.getItem('clawd_cb_v1'); if (s) SAVE = Object.assign(SAVE, JSON.parse(s)); } catch (e) { }
const save = () => { try { localStorage.setItem('clawd_cb_v1', JSON.stringify(SAVE)); } catch (e) { } };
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
  const k = LOOKS[scene === 'looks' ? lookSel : (SET.look || 0)]; if (!k || !k.p) return; const c = ctx; c.save();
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
  ctx.fillStyle = paper; ctx.fillRect(0, 0, VW, VH); const sp = SP.cs_cover; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(IMG[sp.files.wash], sp.x, sp.y, 1914, 1074, 0, 0, VW, VH); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(IMG[sp.files.ink], sp.x, sp.y, 1914, 1074, 0, 0, VW, VH);
  ctx.fillStyle = 'rgba(243,235,218,.78)'; ctx.fillRect(0, 0, VW, VH);
  const per = 16, page = Math.floor(lookSel / per), pages = Math.ceil(LOOKS.length / per); text(ctx, 'Choose a look', 40, 62, 52, '#3A2E27'); text(ctx, `${lookSel + 1} / ${LOOKS.length}   page ${page + 1}/${pages}   \u2190 \u2192 \u2191 \u2193 move \u00B7 Enter pick \u00B7 Esc back`, VW - 40, 58, 24, '#6E6256', 'right');
  for (let q = 0; q < per; q++) { const i = page * per + q; if (i >= LOOKS.length) break; const k = LOOKS[i], cx = 40 + (q % 4) * 305, cy = 92 + Math.floor(q / 4) * 150, sel = i === lookSel;
    ctx.fillStyle = 'rgba(255,252,244,.92)'; ctx.strokeStyle = sel ? '#B04A33' : 'rgba(58,46,39,.45)'; ctx.lineWidth = sel ? 5 : 2; ctx.beginPath(); ctx.roundRect(cx, cy, 285, 132, 14); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.font = '700 28px Caveat'; let nm = k.name; while (ctx.measureText(nm).width > 255 && nm.length > 4) nm = nm.slice(0, -2); if (nm !== k.name) nm += '\u2026'; ctx.restore(); text(ctx, nm, cx + 16, cy + 38, 28, '#3A2E27'); text(ctx, k.cat, cx + 16, cy + 62, 20, '#7A6E60');
    const ch = k.chips || ['#F3EBDA', '#C9573F', '#3A2E27']; ch.forEach((col, j) => { ctx.fillStyle = col; ctx.strokeStyle = '#3A2E27'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(cx + 16 + j * 56, cy + 78, 48, 36, 8); ctx.fill(); ctx.stroke(); });
    if (i === (SET.look || 0)) text(ctx, 'in use', cx + 270, cy + 110, 22, '#6E8F5A', 'right'); }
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
  const m = mk(Math.ceil(def.W * T / 8), Math.ceil(def.H * T / 8)); mask.c = m; mask.x = m.getContext('2d');
  for (let i = ents.length - 1; i >= 0; i--) { const e = ents[i]; if (['walker', 'snail', 'gull', 'nib', 'roll', 'turret'].includes(e.t) && Math.hypot((e.x || 0) - start[0], (e.y || 0) - start[1]) < 240) ents.splice(i, 1); }
  Lv = { def, w: world, p, ents, goal, total, got: 0, sw: 0, hearts: MAXH(), inv: 0, lives: 3, shield: false, sec: (def.secrets || []).map(r2 => Object.assign({ rev: false }, r2)), chase: def.chase ? { x: start[0] - def.chase.behind, wait: def.chase.delay } : null, tide: def.tide ? { y: def.H * T + 60 } : null, ride: null, air: 100, gates, gateOpen: false, camMin: 0, wasSw: false, cause: '', inRev: false, ck: { x: start[0], y: start[1] }, cam: { x: start[0] - 400, y: 0 }, t: 0, deaths: 0, state: 'play', st: 0, crum: new Map(), regrow: [], parts: [], shots: [], boss: null, face: 1, lastStamp: [-999, -999], hint: -1, hintT: 0, djT: 0, trail: [], goalOpen: !def.boss, abil: def.abilities, flood: null, bgW: def.world, sq: 0, combo: 0, comboT: 0, score: 0, stompChain: 0, amb: makeAmb(def.world), crit: makeCrit(def.world), spawnT: 0, flash: 0, stars: 0 };
  if (boss) Lv.boss = newBoss(boss, def);
  Lv.zmap = new Map(); (def.secrets || []).forEach((r2, i) => { for (let yy = r2.y0; yy <= r2.y1; yy++) for (let xx = r2.x0; xx <= r2.x1; xx++) Lv.zmap.set(yy * def.W + xx, i); });
  Lv.cam.y = clamp(p.y - 400, 0, def.H * T - VH); Lv.cam.x = clamp(Lv.cam.x, 0, def.W * T - VW);
  stamp(start[0], start[1], 420);
  banner = { t: 0, w: def.world, name: def.name, id: def.id }; toasts.length = 0; if (def.boss) toasts.push(TAUNTS[def.world]); pops.length = 0; Aud.sfx('start');
  if (def.id === '3-1') toasts.push('Double jump unlocked! Press jump again in the air.'); if (def.id === '5-1') toasts.push('Dash unlocked! Press Shift or X.');
  Aud.music(WORLDS[def.world].music, !!def.boss); musicWorld = def.world;
}
function makeAmb(w) { const a = []; for (let i = 0; i < 46; i++) a.push({ x: Math.random() * VW, y: Math.random() * VH, v: Math.random(), ph: Math.random() * 6 }); return a; }
function makeCrit(w) { const c = []; if (w === 1) for (let i = 0; i < 3; i++) c.push({ k: 'fly', x: i * 500, y: 180 + i * 90, f: .6 + i * .2, ph: i * 2 }); if (w === 1 || w === 3) for (let i = 0; i < 3; i++) c.push({ k: 'bird', x: i * 700 + 200, y: 80 + i * 50, f: .3 + i * .1, ph: i }); return c; }
function stamp(x, y, r) {
  const c = mask.x, s = 1 / 8, N = 14; c.fillStyle = '#fff'; c.beginPath();
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, k = r * (.82 + Math.random() * .36); const px = (x + Math.cos(a) * k) * s, py = (y + Math.sin(a) * k) * s; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath(); c.fill();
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
function tileId(n, tx, ty) {
  const c = ch(tx, ty), S = Phys.SOLID, solid = (x, y) => S[Phys.tile(Lv.w, x, y)] === 1 && !(x < 0 || x >= Lv.w.W);
  const pre = 't' + n + '_', h = Math.floor(hash(tx * 7 + ty * 13) * 3);
  if (c === '#') { const up = !solid(tx, ty - 1) && ch(tx, ty - 1) !== '~', L = !solid(tx - 1, ty) && tx > 0, R = !solid(tx + 1, ty) && tx < Lv.w.W - 1; const e = (L ? 'L' : '') + (R ? 'R' : ''); return pre + (up ? 'top' : 'fill') + (e || h); }
  if (c === 'B') return pre + 'brick'; if (c === 'C') return pre + 'crumble'; if (c === '^') return pre + 'spike'; if (c === 'I') return pre + 'ice'; if (c === 'V') return pre + 'vink';
  if (c === '>' || c === '<' || c === 'k' || c === 'z') return pre + 'brick'; if (c === 'x') return pre + 'crumble'; if (c === 'v') return pre + 'spike';
  if (c === '~') return pre + (ch(tx, ty - 1) === '~' ? 'wfill' : 'wtop');
  if (c === '=' || c === 'J') { const l = ch(tx - 1, ty) === c, r = ch(tx + 1, ty) === c; return pre + 'pl_' + (l && r ? 'm' : r ? 'l' : l ? 'r' : 'm'); }
  return null;
}
const PROPS = [null, ['p1_stall', 'p1_lamp', 'p1_tree', 'p1_flowers', 'p1_barrel', 'p1_lamp', 'p1_tree'], ['p2_post', 'p2_rope', 'p2_barrel', 'p2_crane', 'p2_post', 'p2_lighthouse'], ['p3_chimney', 'p3_antenna', 'p3_vane', 'p3_dormer', 'p3_pigeons', 'p3_chimney'], ['p4_lantern', 'p4_snowman', 'p4_pine', 'p4_stall', 'p4_snowpile', 'p4_pine'], ['p5_stalag', 'p5_nib', 'p5_pencilstub', 'p5_puddle', 'p5_stalag']];
const PB = { p1_barrel: 40, p1_crates: 47, p2_barrel: 40, p2_rope: 30 };
function bgLayer(c, id, layer, f, cam, alpha) {
  const s = SP[id]; if (!s) return; const im = IMG[s.files[layer]]; if (!im) return; const sc = VH / 1074, w = 1914 * sc; let ox = -((cam.x * f) % w); if (ox > 0) ox -= w;
  if (alpha !== undefined) c.globalAlpha = alpha;
  for (let x = ox; x < VW; x += w) c.drawImage(im, s.x, s.y, 1914, 1074, x, 0, w + 1, VH); c.globalAlpha = 1;
}
function drawLevel() {
  const L = Lv, def = L.def, n = def.world, cam = L.cam, shx = L.shake && SET.shake ? (Math.random() - .5) * L.shake * .6 : 0, shy = L.shake && SET.shake ? (Math.random() - .5) * L.shake * .6 : 0, camx = cam.x + shx, camy = cam.y + shy;
  wx.clearRect(0, 0, VW, VH); ix.clearRect(0, 0, VW, VH);
  bgLayer(wx, `bg${n}_far`, 'wash', .12, cam); bgLayer(ix, `bg${n}_far`, 'ink', .12, cam, .55);
  bgLayer(wx, `bg${n}_near`, 'wash', .35, cam); bgLayer(ix, `bg${n}_near`, 'ink', .35, cam, .6);
  const x0 = Math.floor(camx / T) - 1, x1 = x0 + 29, y0 = Math.floor(camy / T) - 1, y1 = y0 + 17;
  // solid ground hides the backdrop (houses etc. must not show through below the ground line)
  { wx.save(); ix.save(); wx.globalCompositeOperation = 'destination-out'; wx.fillStyle = '#000'; ix.fillStyle = '#000'; const gcol = ['', '#C9A25A', '#7FA8C0', '#C98C7A', '#A9C4D6', '#9A92B8'][n] || '#C9A25A';
    for (let ty = y0; ty <= y1; ty++) { let run = -1; for (let tx = x0; tx <= x1 + 1; tx++) { const sol = tx <= x1 && tx >= 0 && tx < def.W && ty >= 0 && ty < def.H && Phys.SOLID[Phys.tile(Lv.w, tx, ty)] && ch(tx, ty) !== 'J'; if (sol && run < 0) run = tx; if (!sol && run >= 0) { const rx = Math.floor(run * T - camx), rw = Math.ceil((tx - run) * T) + 1, ry = Math.floor(ty * T - camy); wx.globalCompositeOperation = 'destination-out'; wx.fillStyle = '#000'; wx.fillRect(rx, ry, rw, T + 1); wx.globalCompositeOperation = 'source-over'; wx.globalAlpha = .62; wx.fillStyle = gcol; wx.fillRect(rx, ry, rw, T + 1); wx.globalAlpha = 1; ix.globalCompositeOperation = 'destination-out'; ix.fillRect(rx, ry, rw, T + 1); run = -1; } } }
    wx.restore(); ix.restore(); }
  // props (behind terrain): placed on flat ground
  const pl = PROPS[n];
  wx.save(); ix.save();
  for (let tx = x0 - 6; tx < x1 + 6; tx++) {
    if (tx < 3 || tx > def.W - 3 || hash(tx * 3.7 + n) > .16) continue; let gy = -1; for (let ty = 0; ty < def.H; ty++) if (Phys.SOLID[Phys.tile(Lv.w, tx, ty)] && ch(tx, ty) === '#') { gy = ty; break; } if (gy < 0) continue;
    let ok = true; for (let k = -1; k <= 2; k++) { if (ch(tx + k, gy) !== '#' || ch(tx + k, gy - 1) !== '.' || ch(tx + k, gy - 2) !== '.') ok = false; } if (!ok) continue;
    const id = pl[Math.floor(hash(tx * 5.3) * pl.length)], s = SP[id]; if (!s) continue; const px = tx * T + 24 - camx, py = gy * T - camy + 2 - (s.ay !== s.h / 2 ? 0 : -(PB[id] || 40) * .5 + 0) ;
    const sy = s.ay !== s.h / 2 ? py : py - (PB[id] || 40) * .5;
    spr(ix, id, px, sy, { s: .5, layer: 'ink' }); spr(wx, id, px, sy, { s: .5, layer: 'wash' });
  }
  wx.restore(); ix.restore();
  // terrain
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
    if (tx < 0 || tx >= def.W || ty < 0 || ty >= def.H) continue; let id = tileId(n, tx, ty); if (!id && Lv.zmap && Lv.zmap.has(ty * def.W + tx) && !L.sec[Lv.zmap.get(ty * def.W + tx)].rev) id = 't' + n + '_fill' + Math.floor(hash(tx * 7 + ty * 13) * 3); if (!id) { if (ch(tx, ty) === 'u') { spr(ix, 'wind', tx * T + 24 - camx, ty * T + 24 - camy - ((L.t * 1.5) % 48) + 24, { s: .4, layer: 'both', a: .5 }); } continue; }
    let ox = 0, oy = 0; if (ch(tx, ty) === 'C' && L.crum.has(ty * L.w.W + tx)) { ox = (Math.random() - .5) * 3; oy = (Math.random() - .5) * 2; }
    const x = tx * T + 24 - camx + ox, y = ty * T + 24 - camy + oy;
    if (ch(tx, ty) === 'V') { const d = Math.hypot(tx * T - (L.p.x), ty * T - (L.p.y)), a = clamp(1.1 - d / 380, .25, 1); spr(wx, id, x, y, { s: .5, layer: 'wash', a }); spr(ix, id, x, y, { s: .5, layer: 'ink', a }); continue; }
    const cc0 = ch(tx, ty), fo = cc0 === 'v' ? { sy: -1 } : {}; spr(wx, id, x, y, Object.assign({ s: .5, layer: 'wash' }, fo)); spr(ix, id, x, y, Object.assign({ s: .5, layer: 'ink' }, fo));
    if (cc0 === '>' || cc0 === '<') convMarks(ix, x, y, cc0, L.t); else if (cc0 === 'z') glueMarks(ix, x, y); else if (cc0 === 'x') crackMarks(ix, x, y); else if (cc0 === 'J' && L.crumb && L.crumb.has(ty * L.w.W + tx)) crackMarks(ix, x + (L.t % 4 < 2 ? -1.5 : 1.5), y - 20); else if (cc0 === 'k') gateMarks(ix, x, y);
    if (/_top/.test(id) && hash(tx * 1.7 + ty * 2.3) > .55 && ch(tx, ty - 1) === '.') spr(wx, `tuft${n}_${Math.floor(hash(tx * 3.1) * 3)}`, x, ty * T - camy + 3, { s: .5 });
  }
  for (const e of L.ents) if (e.t === 'mp' && e.x + e.w / 2 > camx - 60 && e.x - e.w / 2 < camx + VW + 60) { const nn = Math.round(e.w / T); for (let k = 0; k < nn; k++) { const id2 = `t${n}_mv_${k === 0 ? 'l' : k === nn - 1 ? 'r' : 'm'}`, x2 = e.x - e.w / 2 + k * T + 24 - camx, y2 = e.y + 24 - camy; spr(wx, id2, x2, y2, { s: .5, layer: 'wash' }); spr(ix, id2, x2, y2, { s: .5, layer: 'ink' }); } }
  // mask the wash
  mvx.clearRect(0, 0, VW, VH); mvx.imageSmoothingEnabled = true; mvx.imageSmoothingQuality = 'high'; mvx.drawImage(mask.c, camx / 8, camy / 8, VW / 8, VH / 8, 0, 0, VW, VH);
  wx.globalCompositeOperation = 'destination-in'; wx.drawImage(Mv, 0, 0); wx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = paper; ctx.fillRect(0, 0, VW, VH); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(Wc, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(Ic, 0, 0); drawCrit(L, cam);
  ctx.save(); ctx.translate(-camx, -camy);
  // entities (always coloured)
  const wv = n, tt = L.t;
  for (const e of L.ents) {
    if (e.x < camx - 120 - (e.t === 'swing' ? 300 : 0) || e.x > camx + VW + 120 + (e.t === 'swing' ? 300 : 0)) continue; if (e.zi !== undefined && !L.sec[e.zi].rev) continue;
    if (e.t === 'drop' && e.gold && !e.got) { ctx.fillStyle = 'rgba(243,215,122,.38)'; ctx.beginPath(); ctx.arc(e.x, e.y, 27 + Math.sin(tt * .1) * 3, 0, 7); ctx.fill(); }
    if (e.t === 'drop' && !e.got) spr(ctx, `drop${wv}_${Math.floor((tt + e.ph * 5) / 14) % 2}`, e.x, e.y + Math.sin((tt + e.ph * 9) * .06) * 3, { s: e.gold ? .85 : .55 });
    else if (e.t === 'swatch' && !e.got) spr(ctx, 'swatch' + (Math.floor(tt / 10) % 3), e.x, e.y + Math.sin(tt * .05) * 4, { s: .55 });
    else if (e.t === 'ck') spr(ctx, e.on ? 'flag_on' : 'flag_off', e.x, e.y, { s: .55 });
    else if (e.t === 'snail') { const d = e.dead; if (d) spr(ctx, 'smudge_bloom', e.x, e.y - 24, { s: .45, a: d / 40 }); else spr(ctx, `snail${Math.floor(tt / 16) % 2}`, e.x, e.y - 10, { s: .5, flip: e.face > 0 }); }
    else if (e.t === 'heart' && !e.got) spr(ctx, 'heart_full', e.x, e.y + Math.sin(tt * .08 + e.x) * 4, { s: .75 });
    else if (e.t === 'walker') { const d = e.dead; if (d) spr(ctx, 'smudge_bloom', e.x, e.y - 24, { s: .5, a: d / 40 }); else { const hy = e.hy || 0, st = hy > 0 ? 1.12 : 1, sqz = hy === 0 && e.v === 'hop' && e.hc < 12 ? .86 : 1; spr(ctx, `smudge${Math.floor(tt / (e.v === 'fast' ? 6 : 10)) % 2}`, e.x, e.y - 24 - hy, { s: .5, flip: e.face > 0, sx: sqz > 1 ? 1 : 1 / st * (sqz < 1 ? 1.1 : 1), sy: st * sqz }); if (e.v === 'fast') { ctx.fillStyle = '#C9573F'; ctx.beginPath(); ctx.moveTo(e.x - e.face * 14, e.y - 40); ctx.lineTo(e.x - e.face * 34, e.y - 34 + Math.sin(tt * .5) * 3); ctx.lineTo(e.x - e.face * 14, e.y - 33); ctx.fill(); } if (e.v === 'armor') { ctx.fillStyle = '#3A2E27'; for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(e.x + k * 11 - 6, e.y - 52); ctx.lineTo(e.x + k * 11, e.y - 70); ctx.lineTo(e.x + k * 11 + 6, e.y - 52); ctx.fill(); } } if (e.v === 'hop' && hy > 0) { ctx.strokeStyle = 'rgba(58,46,39,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(e.x, e.y + 2, 14 - Math.min(8, hy / 8), 3, 0, 0, 7); ctx.stroke(); } } }
    else if (e.t === 'gull') { if (e.dead) spr(ctx, 'smudge_bloom', e.x, e.y, { s: .4, a: e.dead / 30 }); else { spr(ctx, `gull${Math.floor(tt / (e.sw === 'dive' ? 4 : 9)) % 2}`, e.x, e.y, { s: .5, flip: e.face > 0 }); if (e.sw === 'tele') text(ctx, '!', e.x, e.y - 30, 34, '#C9573F', 'center'); } }
    else if (e.t === 'nib') spr(ctx, `nib${Math.floor(tt / 18) % 2}`, e.x, e.y - 20 + Math.sin(tt * .08 + e.ph) * 3, { s: .5 });
    else if (e.t === 'dripper') spr(ctx, 'drip', e.x, e.y - 6, { s: e.cd < 24 ? .4 + (24 - e.cd) * .01 : .4 });
    else if (e.t === 'icicle') spr(ctx, 'icicle', e.x + (e.warn ? (Math.random() - .5) * 5 : 0), e.y + 18, { s: .5 });
    else drawNew(e, L, tt, wv);
  }
  if (L.goal) { const gx = L.goal[0] * T + 24, gy = L.goal[1] * T + 24; if (L.goalOpen) { spr(ctx, L.state === 'win' ? 'pot_open' : 'pot_closed', gx, gy + 18 + Math.sin(tt * .06) * 3, { s: .5 }); if (L.state !== 'win') { const a = tt * .07; ctx.fillStyle = '#F3D77A'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(gx + Math.cos(a + i * 2.1) * 34, gy - 6 + Math.sin(a * 1.3 + i * 2.1) * 22, 3, 0, 7); ctx.fill(); } } } }
  // springs
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (ch(tx, ty) === 'S') { const near = L.sprT > 0 && Math.abs(L.p.x - tx * T) < 60; spr(ctx, near ? 'spring_up' : 'spring_down', tx * T + 24, ty * T + 48, { s: .45 }); }
  // boss
  if (L.boss) { const b = L.boss, id = `boss_${b.kind}_` + (b.calm ? 'calm' : b.hurt ? 'hurt' : (Math.floor(tt / 14) % 2)); let sy = 1, sa = 1; if (b.mode === 'idle' || b.st === 'tele') { sy = 1 + Math.sin(tt * .3) * .04; } if (b.mode === 'stun') sy = .92;
    spr(ctx, id, b.x, b.y + (b.mode === 'stun' ? 4 : 0), { s: .5, flip: b.face > 0, sy, a: sa }); if (b.mode === 'stun' && !b.calm) { for (let i = 0; i < 3; i++) { const a = tt * .1 + i * 2.1; ctx.fillStyle = '#E9A23B'; ctx.beginPath(); ctx.arc(b.x + Math.cos(a) * 36, b.y - 118 + Math.sin(a) * 8, 5, 0, 7); ctx.fill(); } }
    if (!b.calm && b.st === 'tele' && b.mode !== 'idle') text(ctx, '!', b.x, b.y - 205, 64, '#C9573F', 'center');
    if (!b.calm) { for (let i = 0; i < b.max; i++) spr(ctx, i < b.hp ? 'heart_full' : 'heart_empty', b.x - (b.max - 1) * 14 + i * 28, b.y - 190, { s: .35 }); } }
  for (const s of L.shots) { if (s.k === 'bolt' || s.k === 'lob') { ctx.fillStyle = '#3B3548'; ctx.strokeStyle = '#C9573F'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(s.x, s.y, s.k === 'lob' ? 13 : 10, 0, 7); ctx.fill(); ctx.stroke(); ctx.globalAlpha = .4; ctx.beginPath(); ctx.arc(s.x - s.vx * 3, s.y - s.vy * 2, 7, 0, 7); ctx.fill(); ctx.globalAlpha = 1; } else if (s.k === 'drop') spr(ctx, 'drip', s.x, s.y, { s: .4 }); else if (s.k === 'ice') spr(ctx, 'ink_shot', s.x, s.y, { s: .6, rot: tt * .2 }); else { ctx.fillStyle = 'rgba(110,100,146,.75)'; ctx.beginPath(); ctx.ellipse(s.x, s.y, 30, 16, 0, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); } }
  // player
  drawPlayer(ctx, L);
  if (L.shield) { const bx = L.p.x + 13, by = L.p.y + 22; ctx.strokeStyle = 'rgba(120,180,210,.95)'; ctx.fillStyle = 'rgba(160,210,235,.22)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, by, 31 + Math.sin(tt * .15) * 1.5, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(bx - 11, by - 14, 4, 0, 7); ctx.fill(); }
  for (const q2 of L.parts) { ctx.globalAlpha = clamp(q2.l / 20, 0, 1); ctx.fillStyle = q2.col; ctx.beginPath(); ctx.arc(q2.x, q2.y, q2.r, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
  // water shimmer + pops
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (ch(tx, ty) === '~' && ch(tx, ty - 1) !== '~') { const sx = tx * T + ((tt * .6 + tx * 17) % 48), sy = ty * T + 8 + Math.sin(tt * .05 + tx) * 2; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 14, sy); ctx.stroke(); }
  for (let i = pops.length - 1; i >= 0; i--) { const q2 = pops[i]; q2.t--; q2.y -= .6; if (q2.t <= 0) { pops.splice(i, 1); continue; } if (q2.s === '+heart') spr(ctx, 'heart_full', q2.x, q2.y, { s: .5, a: clamp(q2.t / 20, 0, 1) }); else { ctx.globalAlpha = clamp(q2.t / 20, 0, 1); text(ctx, q2.s, q2.x, q2.y, 30, '#C9573F', 'center'); ctx.globalAlpha = 1; } }
  drawWorldFx(L, camx, camy, x0, x1, y0, y1, tt);
  ctx.restore();
  drawScreenFx(L);
  drawAmbient(L); ctx.drawImage(vignette(), 0, 0);
  if (L.hearts === 1 && L.state === 'play') { ctx.globalAlpha = .25 + Math.sin(tt * .15) * .15; ctx.drawImage(vignetteRed(), 0, 0); ctx.globalAlpha = 1; if (tt % 70 === 0) Aud.sfx('warn'); }
  if (L.flash > 0) { ctx.fillStyle = `rgba(255,255,255,${L.flash / 12})`; ctx.fillRect(0, 0, VW, VH); }
  drawHUD(L);
}
function convMarks(c, x, y, d, t) { c.save(); c.strokeStyle = '#6E4634'; c.lineWidth = 3; c.lineCap = 'round'; const dir = d === '>' ? 1 : -1; for (let k = 0; k < 2; k++) { const ox = ((t * 1.25 * dir + k * 24) % 48 + 48) % 48 - 24; c.beginPath(); c.moveTo(x + ox - 5 * dir, y - 20); c.lineTo(x + ox + 3 * dir, y - 14); c.lineTo(x + ox - 5 * dir, y - 8); c.stroke(); } c.restore(); }
function glueMarks(c, x, y) { c.save(); c.fillStyle = 'rgba(92,58,34,.55)'; c.fillRect(x - 24, y - 24, 48, 9); c.fillStyle = 'rgba(160,110,70,.5)'; c.fillRect(x - 20, y - 23, 14, 3); c.strokeStyle = '#4A3322'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 24, y - 15); c.lineTo(x + 24, y - 15); c.stroke(); c.restore(); }
function crackMarks(c, x, y) { c.save(); c.strokeStyle = '#3A2E27'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - 14, y - 20); c.lineTo(x - 2, y - 4); c.lineTo(x - 10, y + 6); c.lineTo(x + 4, y + 20); c.moveTo(x - 2, y - 4); c.lineTo(x + 14, y - 8); c.stroke(); c.restore(); }
function gateMarks(c, x, y) { c.save(); c.strokeStyle = '#3A2E27'; c.lineWidth = 3; for (const dx of [-14, 0, 14]) { c.beginPath(); c.moveTo(x + dx, y - 24); c.lineTo(x + dx, y + 24); c.stroke(); } c.fillStyle = '#E9A23B'; c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); c.stroke(); c.restore(); }
function drawNew(e, L, tt, wv) {
  if (e.got) return;
  if (e.t === 'shield') { ctx.strokeStyle = 'rgba(120,180,210,.95)'; ctx.fillStyle = 'rgba(160,210,235,.3)'; ctx.lineWidth = 3; const yy = e.y + Math.sin(tt * .07) * 4; ctx.beginPath(); ctx.arc(e.x, yy, 17, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(e.x - 6, yy - 6, 3.5, 0, 7); ctx.fill(); }
  else if (e.t === 'oneup') { const yy = e.y + Math.sin(tt * .08) * 4; spr(ctx, 'icon_nib', e.x, yy, { s: .5 }); text(ctx, '+1', e.x, yy - 24, 24, '#C9573F', 'center'); }
  else if (e.t === 'xexit') { const yy = e.y + Math.sin(tt * .08) * 3; ctx.fillStyle = '#9A7AC0'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(e.x, yy, 20, 26, 0, 0, 7); ctx.fill(); ctx.stroke(); text(ctx, 'EXIT', e.x, yy - 34, 22, '#6C4FA0', 'center'); }
  else if (e.t === 'warp') { const yy = e.y; for (let k = 0; k < 3; k++) { ctx.strokeStyle = `rgba(154,122,192,${.9 - k * .25})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(e.x, yy, 14 + k * 7 + Math.sin(tt * .1 + k) * 2, 20 + k * 6, tt * .03 * (k % 2 ? 1 : -1), 0, 7); ctx.stroke(); } text(ctx, 'fold', e.x, yy - 40, 22, '#6C4FA0', 'center'); }
  else if (e.t === 'pad') { ctx.fillStyle = L.gateOpen ? '#8FB06A' : '#E9A23B'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(e.x - 22, e.y - (L.gateOpen ? 3 : 7), 44, L.gateOpen ? 3 : 7, 3); ctx.fill(); ctx.stroke(); if (!L.gateOpen && Math.abs(L.p.x - e.x) < 500) { ctx.fillStyle = `rgba(233,162,59,${.35 + Math.sin(tt * .12) * .2})`; ctx.beginPath(); ctx.arc(e.x, e.y - 8, 20, 0, 7); ctx.fill(); } }
  else if (e.t === 'demo') { const id = e.st === 1 ? 'penny_tilt' : e.st === 2 ? 'penny_talk' : 'penny_idle'; const px = e.st ? e.px : e.x, gy = e.y - (e.hy || 0); if (e.st === 1 && e.kind === 'dash') { ctx.fillStyle = 'rgba(58,46,39,.25)'; for (let k = 1; k < 5; k++) ctx.fillRect(px - 20 - k * 14, gy - 40, 12, 3); } spr(ctx, id, px, gy - 17, { s: .5 }); if (e.st === 0 && Math.abs(L.p.x - e.x) < 700) text(ctx, 'watch me!', e.x, e.y - 130, 28, '#2C4A66', 'center'); else if (e.st === 2 && Math.abs(L.p.x - px) < 400) text(ctx, 'your turn!', px, e.y - 130, 26, '#2C4A66', 'center'); }
  else if (e.t === 'crush') { const x = e.x + (e.shk || 0), top = e.y; ctx.strokeStyle = 'rgba(58,46,39,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, top - 600); ctx.lineTo(x, top); ctx.stroke(); if (e.st === 'wait' || e.st === 'shake') { ctx.fillStyle = `rgba(58,46,39,${e.st === 'shake' ? .28 : .12})`; ctx.beginPath(); ctx.ellipse(x, e.floor + 52, 28, 5, 0, 0, 7); ctx.fill(); } ctx.fillStyle = '#6F6A86'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - 23, top + 2, 46, 40, 5); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C9573F'; ctx.beginPath(); for (let k = 0; k < 4; k++) { ctx.moveTo(x - 23 + k * 11.5, top + 42); ctx.lineTo(x - 17.5 + k * 11.5, top + 52); ctx.lineTo(x - 12 + k * 11.5, top + 42); } ctx.fill(); ctx.stroke(); ctx.fillStyle = '#B8B2CF'; for (const dx of [-15, 15]) { ctx.beginPath(); ctx.arc(x + dx, top + 12, 3, 0, 7); ctx.fill(); } if (e.st === 'shake') text(ctx, '!', x, top - 12, 44, '#C9573F', 'center'); }
  else if (e.t === 'swing') { ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(e.ax, e.ay); ctx.lineTo(e.bx, e.by); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(e.ax, e.ay, 6, 0, 7); ctx.fill(); spr(ctx, 'nib' + (Math.floor(tt / 14) % 2), e.bx, e.by + 12, { s: .62 }); }
  else if (e.t === 'spin') { const a = e.a === undefined ? 0 : e.a; ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = 0; k < 2; k++) { ctx.moveTo(e.ax, e.ay); ctx.lineTo(e.ax + Math.cos(a + k * Math.PI) * e.len, e.ay + Math.sin(a + k * Math.PI) * e.len); } ctx.stroke(); for (let k = 0; k < 2; k++) spr(ctx, 'nib' + (Math.floor(tt / 14) % 2), e.ax + Math.cos(a + k * Math.PI) * e.len, e.ay + Math.sin(a + k * Math.PI) * e.len + 10, { s: .52 }); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(e.ax, e.ay, 8, 0, 7); ctx.fill(); }
  else if (e.t === 'jet') { const col = ['', '#E9A23B', '#DCEAF0', '#E9824B', '#BFE0EC', '#3B3548'][wv]; ctx.fillStyle = '#5A5470'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(e.x - 15, e.y - 12, 30, 12, 3); ctx.fill(); ctx.stroke(); const h = e.state === 2 ? 150 : e.state === 1 ? 24 + Math.sin(tt * .8) * 8 : 0; if (h > 0) { ctx.fillStyle = col; ctx.strokeStyle = e.state === 2 ? '#C9573F' : 'rgba(0,0,0,0)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(e.x - 13, e.y - 12); ctx.quadraticCurveTo(e.x - 18 + Math.sin(tt * .5) * 5, e.y - 12 - h * .6, e.x, e.y - 12 - h); ctx.quadraticCurveTo(e.x + 18 + Math.sin(tt * .5 + 2) * 5, e.y - 12 - h * .6, e.x + 13, e.y - 12); ctx.closePath(); ctx.globalAlpha = e.state === 2 ? .92 : .6; ctx.fill(); ctx.globalAlpha = 1; ctx.stroke(); } }
  else if (e.t === 'turret') { ctx.fillStyle = '#4A4260'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(e.x, e.y - 17, 20, 17, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillRect(e.x + e.face * 14 - (e.face < 0 ? 18 : 0), e.y - 26, 18, 10); ctx.strokeRect(e.x + e.face * 14 - (e.face < 0 ? 18 : 0), e.y - 26, 18, 10); ctx.fillStyle = e.tele > 0 ? '#E0485A' : '#9A93B8'; ctx.beginPath(); ctx.arc(e.x, e.y - 20, 5, 0, 7); ctx.fill(); if (e.tele > 0) { ctx.strokeStyle = '#E0485A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.x, e.y - 20, 12 + (32 - e.tele) * .6, 0, 7); ctx.stroke(); } }
  else if (e.t === 'roll') { if (e.dead) { spr(ctx, 'smudge_bloom', e.x, e.y - 24, { s: .45, a: e.dead / 40 }); } else spr(ctx, 'nib' + (Math.floor(tt / 18) % 2), e.x, e.y - 22, { s: .62, rot: e.rot }); }
}
function drawWorldFx(L, camx, camy, x0, x1, y0, y1, tt) {
  const def = L.def;
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) { const c = ch(tx, ty); if (c !== 'w' && c !== 'e') continue; const X = tx * T, Y = ty * T; ctx.fillStyle = 'rgba(78,143,176,.30)'; ctx.fillRect(X, Y, T, T); const top = ch(tx, ty - 1) !== 'w' && ch(tx, ty - 1) !== 'e'; if (top) { ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const px = X + k * 6, py = Y + 2 + Math.sin(tt * .08 + tx + k * .9) * 2.5; if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); } if (c === 'e') { ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; const ox = (tt * 1.4 + ty * 9) % 48; ctx.beginPath(); ctx.moveTo(X + ox - 10, Y + 18); ctx.lineTo(X + ox, Y + 24); ctx.lineTo(X + ox - 10, Y + 30); ctx.stroke(); } const bb = (tt * .5 + hash(tx * 3 + ty) * 100) % 48; if (hash(tx * 7 + ty * 3) > .5) { ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X + 10 + hash(tx + ty) * 28, Y + 48 - bb, 3, 0, 7); ctx.stroke(); } }
  for (const r2 of L.sec) if (r2.rev) { ctx.fillStyle = 'rgba(120,80,160,.14)'; ctx.fillRect(r2.x0 * T, r2.y0 * T, (r2.x1 - r2.x0 + 1) * T, (r2.y1 - r2.y0 + 1) * T); }
  for (const z of def.zones || []) { const X = z.x0 * T, W = (z.x1 - z.x0 + 1) * T; if (X + W < camx || X > camx + VW) continue; ctx.fillStyle = 'rgba(154,122,192,.14)'; ctx.fillRect(X, camy, W, VH); ctx.strokeStyle = 'rgba(108,79,160,.6)'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(X, camy); ctx.lineTo(X, camy + VH); ctx.moveTo(X + W, camy); ctx.lineTo(X + W, camy + VH); ctx.stroke(); ctx.setLineDash([]); text(ctx, '\u2194 mirror ink \u2194', X + W / 2, camy + 150, 34, '#6C4FA0', 'center'); }
  if (L.tide) { const ty = L.tide.y; ctx.fillStyle = 'rgba(40,36,64,.9)'; ctx.beginPath(); ctx.moveTo(camx - 20, camy + VH + 40); for (let x = camx - 20; x <= camx + VW + 20; x += 20) ctx.lineTo(x, ty + Math.sin(x * .03 + tt * .08) * 6); ctx.lineTo(camx + VW + 20, camy + VH + 40); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(190,176,230,.8)'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = camx - 20; x <= camx + VW + 20; x += 20) { const yy = ty + Math.sin(x * .03 + tt * .08) * 6; if (x === camx - 20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); } ctx.stroke(); }
  if (L.chase) { const cxp = L.chase.x; ctx.fillStyle = paper; ctx.beginPath(); ctx.moveTo(camx - 30, camy - 30); for (let y = camy - 30; y <= camy + VH + 30; y += 24) ctx.lineTo(cxp + Math.sin(y * .05 + tt * .12) * 9 + hash(y) * 8, y); ctx.lineTo(camx - 30, camy + VH + 30); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(232,150,165,.9)'; ctx.lineWidth = 16; ctx.beginPath(); for (let y = camy - 30; y <= camy + VH + 30; y += 24) { const xx = cxp + Math.sin(y * .05 + tt * .12) * 9 + hash(y) * 8; if (y === camy - 30) ctx.moveTo(xx, y); else ctx.lineTo(xx, y); } ctx.stroke(); ctx.fillStyle = 'rgba(232,150,165,.8)'; for (let k = 0; k < 14; k++) { ctx.beginPath(); ctx.arc(cxp + 14 + ((tt * 1.6 + k * 53) % 90), camy + ((k * 97) % VH), 3 + (k % 3), 0, 7); ctx.fill(); } text(ctx, 'ERASER', cxp - 60, camy + 60, 30, '#C9573F', 'center'); if (L.chase.wait > 0) text(ctx, 'here it comes...', camx + VW / 2, camy + 150, 34, '#C9573F', 'center'); }
}
let darkC = null;
function drawScreenFx(L) {
  const def = L.def; if (!def.dark) return; if (!darkC) darkC = mk(VW, VH); const d = darkC.getContext('2d'); d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, VW, VH); d.fillStyle = `rgba(18,14,34,${def.dark})`; d.fillRect(0, 0, VW, VH); const px = L.p.x + 13 - L.cam.x, py = L.p.y + 20 - L.cam.y, g = d.createRadialGradient(px, py, 70, px, py, 380); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); d.globalCompositeOperation = 'destination-out'; d.fillStyle = g; d.fillRect(0, 0, VW, VH); ctx.drawImage(darkC, 0, 0);
}
let vigC = null, vigR = null;
function vignette() { if (!vigC) { vigC = mk(VW, VH); const x = vigC.getContext('2d'), g = x.createRadialGradient(VW / 2, VH / 2, VH * .45, VW / 2, VH / 2, VH * .98); g.addColorStop(0, 'rgba(80,55,35,0)'); g.addColorStop(1, 'rgba(80,55,35,.3)'); x.fillStyle = g; x.fillRect(0, 0, VW, VH); } return vigC; }
function vignetteRed() { if (!vigR) { vigR = mk(VW, VH); const x = vigR.getContext('2d'), g = x.createRadialGradient(VW / 2, VH / 2, VH * .4, VW / 2, VH / 2, VH * .95); g.addColorStop(0, 'rgba(201,60,50,0)'); g.addColorStop(1, 'rgba(201,60,50,.7)'); x.fillStyle = g; x.fillRect(0, 0, VW, VH); } return vigR; }
function drawAmbient(L) {
  const n = L.def.world, t = L.t; ctx.save();
  const na = SET.fx === 0 ? 0 : SET.fx === 1 ? L.amb.length >> 1 : L.amb.length;
  for (let i = 0; i < na; i++) {
    const a = L.amb[i]; let x = a.x, y = a.y;
    if (n === 1) { a.x += .5 + a.v; a.y += .5 + a.v * .6; if (a.x > VW + 10) a.x = -10; if (a.y > VH + 10) a.y = -10; ctx.fillStyle = 'rgba(229,140,138,.75)'; ctx.beginPath(); ctx.ellipse(x, y, 5, 2.8, t * .03 + a.ph, 0, 7); ctx.fill(); }
    else if (n === 2) { a.x -= .3 + a.v * .4; a.y += Math.sin(t * .03 + a.ph) * .3; if (a.x < -10) a.x = VW + 10; ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(x, y, 1.5 + a.v * 2, 0, 7); ctx.fill(); }
    else if (n === 3) { a.y -= .4 + a.v * .6; a.x += Math.sin(t * .04 + a.ph) * .5; if (a.y < -10) { a.y = VH + 10; } ctx.fillStyle = 'rgba(233,162,59,.8)'; ctx.beginPath(); ctx.arc(x, y, 1.5 + a.v * 1.5, 0, 7); ctx.fill(); }
    else if (n === 4) { a.y += .8 + a.v * 1.2; a.x += Math.sin(t * .03 + a.ph) * .6; if (a.y > VH + 10) a.y = -10; ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.arc(x, y, 1.8 + a.v * 2, 0, 7); ctx.fill(); }
    else { a.y -= .25 + a.v * .3; a.x += Math.sin(t * .02 + a.ph) * .4; if (a.y < -10) a.y = VH + 10; ctx.fillStyle = i % 3 ? 'rgba(59,53,72,.5)' : 'rgba(185,176,216,.6)'; ctx.beginPath(); ctx.ellipse(x, y, 2.4 + a.v * 2, 3.4 + a.v * 2.4, 0, 0, 7); ctx.fill(); }
  }
  ctx.restore();
}
function drawCrit(L, cam) {
  if (SET.fx === 0) return;
  for (const c of L.crit) { const x = ((c.x - cam.x * c.f * .5 + L.t * (c.k === 'bird' ? .5 : .25)) % (VW + 200) + VW + 200) % (VW + 200) - 100, y = c.y + Math.sin(L.t * .03 + c.ph) * 20; spr(ctx, c.k + (Math.floor(L.t / (c.k === 'bird' ? 14 : 8)) % 2), x, y, { s: .55, flip: false }); }
}
function playerFrame(L) {
  const p = L.p; if (p.on && Math.abs(p.vx) < .5 && L.t % 240 > 232) return 'p_blink'; if (p.on && Math.abs(p.vx) > 1.5 && L.skidIn && Math.sign(L.skidIn) !== Math.sign(p.vx)) return 'p_skid'; if (L.state === 'dead') return 'p_hurt'; if (L.state === 'win') return 'p_win'; if (p.dashT > 0) return 'p_dash'; if (L.inv > 70) return 'p_hurt';
  if (!p.on) return L.djT > 0 ? 'p_dj' : p.vy < 0 ? 'p_jump' : 'p_fall';
  if (Math.abs(p.vx) > .6) { L.rt = (L.rt || 0) + Math.abs(p.vx) * .045; return 'p_run' + (Math.floor(L.rt) % 6); } return 'p_idle' + (Math.floor(L.t / 30) % 2);
}
function drawPlayer(c, L) {
  const p = L.p; for (const t of L.trail) spr(c, 'p_dash', t.x + 13, t.y + 40, { s: .5, flip: t.f < 0, a: t.l / 30 });
  if (L.state === 'dead') { const k = L.st; if (k > 40) return; spr(c, 'p_hurt', p.x + 13, p.y + 40 - Math.sin(k / 40 * Math.PI) * 60, { s: .5, a: 1 - k / 40 }); return; }
  if (L.inv > 0 && L.state === 'play' && Math.floor(L.inv / 4) % 2) return;
  // soft shadow on whatever is below
  { let gy = -1; const tx = Math.floor((p.x + 13) / T); for (let ty = Math.floor((p.y + 40) / T); ty < Math.floor((p.y + 40) / T) + 7; ty++) { const cc = Phys.tile(L.w, tx, ty); if (Phys.SOLID[cc] || Phys.ONEWAY[cc]) { gy = ty * T; break; } } if (gy > 0) { const h = gy - (p.y + 40), k = clamp(1 - h / 300, .2, 1); c.fillStyle = `rgba(58,46,39,${.2 * k})`; c.beginPath(); c.ellipse(p.x + 13, gy + 2, 16 * k, 4 * k, 0, 0, 7); c.fill(); } }
  { const g = SAVE.ghost && SAVE.ghost[L.def.id]; if (g && L.state === 'play' && SET.ghost !== 0) { const i = Math.floor(L.t / 2) * 3; if (i + 5 < g.length) { const gx = g[i], gy = g[i + 1], mv = Math.abs(g[i + 3] - gx), air = Math.abs(g[i + 4] - gy) > 1.5; spr(c, air ? (g[i + 4] < gy ? 'p_jump' : 'p_fall') : mv > 1 ? 'p_run' + (Math.floor(L.t / 5) % 6) : 'p_idle0', gx + 13, gy + 42, { s: .6, flip: g[i + 2] < 0, a: .28 }); } } }
  const sq = L.sq || 0; const cf = COSTUMES[SET.costume || 0][1]; if (cf) c.filter = cf; spr(c, playerFrame(L), p.x + 13, p.y + 42, { s: .6, flip: p.face < 0, sx: 1 - sq * .6, sy: 1 + sq }); if (cf) c.filter = 'none';
  if (L.spawnT > 0) { c.strokeStyle = `rgba(201,87,63,${L.spawnT / 40})`; c.lineWidth = 3; c.beginPath(); c.arc(p.x + 13, p.y + 20, (40 - L.spawnT) * 1.8, 0, 7); c.stroke(); }
}
function text(c, s, x, y, size = 30, col = INK, align = 'left', font = 'Caveat', w = 700) { c.font = `${w} ${size}px "${font}", cursive`; c.textAlign = align; c.fillStyle = col; c.fillText(s, x, y); }
function wrap(c, s, maxW) { const words = s.split(' '), lines = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; } if (cur) lines.push(cur); return lines; }
let curToast = null, toastT = 0;
function star(c, x, y, r, on) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; i ? c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fillStyle = on ? '#F3C84A' : 'rgba(58,46,39,.12)'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.8; c.stroke(); }
function plate(x, y, w, h, a = .9) { ctx.fillStyle = `rgba(243,235,218,${a})`; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.stroke(); }
function drawHUD(L) {
  const shk = L.inv > 80 ? (Math.random() - .5) * 6 : 0;
  if (L.hearts === 1 && L.state === 'play' && MAXH() > 1) { const a = .1 + .07 * Math.sin(L.t * .12); const g = ctx.createRadialGradient(VW / 2, VH / 2, VH * .45, VW / 2, VH / 2, VH * .95); g.addColorStop(0, 'rgba(201,87,63,0)'); g.addColorStop(1, `rgba(201,87,63,${a * 3})`); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); if (L.t % 150 === 0) Aud.sfx('warn'); }
  plate(14, 14, 190, 192, .82);
  for (let i = 0; i < MAXH(); i++) spr(ctx, i < L.hearts ? 'heart_full' : 'heart_empty', 38 + i * (MAXH() > 3 ? 31 : 44) + shk, 42, { s: (MAXH() > 3 ? .46 : .6) + (i === L.hearts - 1 && L.hearts === 1 ? Math.sin(L.t * .2) * .06 : 0) });
  spr(ctx, `drop${L.def.world}_0`, 36, 92, { s: .5 }); text(ctx, `${L.got}/${L.total}`, 62, 102, 28);
  spr(ctx, 'swatch0', 40, 130, { s: .34 }); text(ctx, `${L.sw}/${countSwatch(L.def)}`, 62, 140, 28);
  spr(ctx, 'icon_nib', 38, 170, { s: .3 }); text(ctx, 'tries ' + Math.max(0, L.lives), 62, 180, 26, L.lives <= 0 ? '#C9573F' : INK);
  if (L.shield) { ctx.strokeStyle = 'rgba(120,180,210,.95)'; ctx.fillStyle = 'rgba(160,210,235,.3)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(176, 170, 11, 0, 7); ctx.fill(); ctx.stroke(); }
  if (L.air < 100) { ctx.fillStyle = 'rgba(58,46,39,.25)'; ctx.fillRect(VW / 2 - 70, 30, 140, 10); ctx.fillStyle = L.air < 30 ? '#C9573F' : '#4E8FB0'; ctx.fillRect(VW / 2 - 70, 30, 140 * L.air / 100, 10); text(ctx, 'breath', VW / 2, 60, 20, '#2C4A66', 'center'); }
  if (L.tipT > 0 && L.cause) { L.tipT--; ctx.globalAlpha = clamp(L.tipT / 30, 0, 1); plate(VW / 2 - 340, VH - 150, 680, 52, .9); text(ctx, TIPS[L.cause] || TIPS.fall, VW / 2, VH - 114, 30, '#2C4A66', 'center'); ctx.globalAlpha = 1; }
  if (L.combo > 1) text(ctx, `x${L.combo}`, 176, 102, 28, '#C9573F', 'right');
  plate(VW - 330, 14, 316, 78, .82); text(ctx, `${L.def.id}  ${L.def.name}`, VW - 28, 46, 28, INK, 'right');
  L.dsc = (L.dsc || 0) + Math.ceil((L.score - (L.dsc || 0)) * .15); if (L.dsc > L.score) L.dsc = L.score; const ts = Math.floor(L.t / 60), over = L.def.par && ts > L.def.par; text(ctx, `${Math.floor(ts / 60)}:${String(ts % 60).padStart(2, '0')}   ${L.dsc} pts`, VW - 28, 80, 24, over ? '#B04A33' : '#7A6E60', 'right'); if (L.def.par && !over && L.def.par - ts <= 10 && L.state === 'play' && L.t % 60 === 0) Aud.sfx('warn'); { const bt = SAVE.done[L.def.id] && SAVE.done[L.def.id].time; if (bt && bt < 1e8) text(ctx, `best ${Math.floor(bt / 60)}:${String(bt % 60).padStart(2, '0')}`, VW - 28, 58 + 0, 20, ts < bt ? '#6E8F5A' : '#B04A33', 'right'); }
  if (L.abil.dj) spr(ctx, 'icon_feather', VW - 316, 54, { s: .3 }); if (L.abil.dash) spr(ctx, 'icon_nib', VW - 290, 54, { s: .3 });
  // level progress
  const prog = clamp((L.p.x) / (L.def.W * T), 0, 1); ctx.fillStyle = 'rgba(58,46,39,.18)'; ctx.fillRect(VW / 2 - 150, 12, 300, 6); ctx.fillStyle = WORLDS[L.def.world].hue; ctx.fillRect(VW / 2 - 150, 12, 300 * prog, 6); spr(ctx, 'heart_full', VW / 2 - 150 + 300 * prog, 15, { s: .22 });
  if (banner && banner.t < 170) { const a = banner.t < 20 ? banner.t / 20 : banner.t > 140 ? (170 - banner.t) / 30 : 1; ctx.globalAlpha = a; text(ctx, WORLDS[banner.w].name, VW / 2, 62, 44, WORLDS[banner.w].hue, 'center', 'Reenie Beanie', 400); text(ctx, `${banner.id} — ${banner.name}`, VW / 2, 122, 64, INK, 'center'); ctx.strokeStyle = WORLDS[banner.w].hue; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(VW / 2 - 230 * a, 140); ctx.quadraticCurveTo(VW / 2, 150, VW / 2 + 230 * a, 138); ctx.stroke(); ctx.globalAlpha = 1; }
  if (!curToast && toasts.length) { curToast = toasts.shift(); toastT = 230; } if (curToast) { toastT--; const a = clamp(Math.min(toastT, 30) / 30, 0, 1); ctx.globalAlpha = a; plate(VW / 2 - 300, 196, 600, 50, .95); text(ctx, curToast, VW / 2, 230, 28, '#B04A33', 'center'); ctx.globalAlpha = 1; if (toastT <= 0) curToast = null; }
  if (!paused && L.hintT > 0 && L.def.hints[L.hint]) { const a = clamp(Math.min(L.hintT, 40) / 40, 0, 1); ctx.globalAlpha = a; ctx.font = '700 30px "Caveat"'; const lines = wrap(ctx, L.def.hints[L.hint], 560), h = lines.length * 34 + 22; const hy = banner && banner.t < 170 ? 164 : 34; plate(VW / 2 - 300, hy, 600, h, .93); lines.forEach((ln, i) => text(ctx, ln, VW / 2, hy + 36 + i * 34, 30, '#2C4A66', 'center')); spr(ctx, 'penny_talk', VW / 2 - 330, hy + h - 10, { s: .28 }); ctx.globalAlpha = 1; }
  if (L.boss && !L.boss.calm) { const b = L.boss, w = 360; plate(VW / 2 - w / 2 - 8, 26, w + 16, 52, .85); text(ctx, WORLDS[L.def.world].bossName, VW / 2, 52, 26, '#6E6492', 'center'); ctx.fillStyle = 'rgba(58,46,39,.2)'; ctx.fillRect(VW / 2 - w / 2, 60, w, 10); ctx.fillStyle = '#C9573F'; ctx.fillRect(VW / 2 - w / 2, 60, w * b.hp / b.max, 10); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.strokeRect(VW / 2 - w / 2, 60, w, 10); }
  if (L.state === 'dead') { ctx.fillStyle = `rgba(243,235,218,${clamp((L.st - 6) / 18, 0, .8)})`; ctx.fillRect(0, 0, VW, VH); }
  if (L.state === 'win' && L.st > 30) {
    const k = clamp((L.st - 30) / 20, 0, 1); ctx.globalAlpha = k; plate(VW / 2 - 260, 150, 520, 436, .96);
    text(ctx, L.secretExit ? 'Secret exit!' : 'Colour restored!', VW / 2, 218, 64, '#C9573F', 'center'); if (L.st > 70) { plate(VW / 2 - 300, 596, 600, 46, .92); } if (L.st > 70) text(ctx, L.perfect ? 'Penny: \u201CPerfect page! Not a drop missed.\u201D' : L.stars >= 3 ? 'Penny: \u201CThree stars! Look at that colour.\u201D' : L.deaths === 0 ? 'Penny: \u201CClean run, Dab!\u201D' : 'Penny: \u201CWe got there. That is what counts.\u201D', VW / 2, 627, 26, '#2C4A66', 'center'); for (let i = 0; i < 3; i++) star(ctx, VW / 2 - 70 + i * 70, 270 + (i === 1 ? -8 : 0), 26, i < L.stars && L.st > 50 + i * 14);
    const rows = [[`Colour drops`, `${L.got}/${L.total}`], [`Swatches`, `${L.sw}/${countSwatch(L.def)}`], [`Time${L.nbTime && prevSeen(L) ? '  ★ best' : ''}`, `${Math.floor(L.t / 3600)}:${String(Math.floor(L.t / 60) % 60).padStart(2, '0')}`], [`Tumbles`, `${L.deaths}`], [`Par bonus`, `+${L.parBonus || 0}`], [`Points${L.nbScore && prevSeen(L) ? '  ★ best' : ''}`, `${L.score}`]];
    rows.forEach(([a, b], i) => { text(ctx, a, VW / 2 - 190, 350 + i * 38, 32, INK); text(ctx, b, VW / 2 + 190, 350 + i * 38, 32, '#2C4A66', 'right'); });
    if (L.perfect) text(ctx, 'PERFECT  ·  every drop, every swatch, no tumbles', VW / 2, 134, 30, '#B8860B', 'center'); if (L.st > 90) text(ctx, 'Enter: continue', VW / 2, 572, 26, '#7A6E60', 'center'); ctx.globalAlpha = 1;
  }
  if (paused) {
    ctx.fillStyle = 'rgba(243,235,218,.9)'; ctx.fillRect(0, 0, VW, VH); text(ctx, 'Paused', VW / 2, 230, 84, INK, 'center');
    ['Resume', 'Restart level', 'Back to the map', 'Sound: ' + (Aud.muted ? 'off' : 'on'), 'Screen shake: ' + (SET.shake ? 'on' : 'off'), 'Effects: ' + ['low', 'medium', 'high'][SET.fx], 'Assist mode: ' + (SET.assist ? 'on (5 hearts, slower hazards)' : 'off'), 'Remap keys'].forEach((t, i) => text(ctx, (i === pauseSel ? '→ ' : '') + t, VW / 2, 292 + i * 40, i === pauseSel ? 38 : 31, i === pauseSel ? '#B04A33' : INK, 'center'));
    text(ctx, 'Up/Down + Enter  ·  H: controls  ·  +/- volume  ·  F fullscreen', VW / 2, VH - 40, 26, '#7A6E60', 'center');
  }
  if (Aud.muted) text(ctx, 'sound off', VW - 24, VH - 20, 24, '#8A7E70', 'right');
}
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
  const sh = CUT.shots[CUT.i], p = clamp(CUT.t / sh.dur, 0, 1), e = ease(p), a = sh.cam.a, b = sh.cam.b, cx = lerp(a[0], b[0], e) + Math.sin(CUT.t * .6) * 5, cy = lerp(a[1], b[1], e) + Math.cos(CUT.t * .5) * 4, z = lerp(a[2], b[2], e), sc = VW / 1914 * z;
  ctx.fillStyle = paper; ctx.fillRect(0, 0, VW, VH);
  const s = SP[sh.bg], wsh = IMG[s.files.wash], ink = IMG[s.files.ink];
  ctx.save(); ctx.translate(VW / 2, VH / 2); ctx.scale(sc, sc); ctx.translate(-cx - 6, -cy - 6);
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  if (sh.bloom) { const bl = sh.bloom, pp = clamp((p - bl.t0) / (bl.t1 - bl.t0), 0, 1); if (bl.mode === 'in') { ctx.beginPath(); ctx.arc(bl.cx, bl.cy, ease(pp) * 2400, 0, 7); ctx.clip(); ctx.drawImage(wsh, s.x, s.y, 1920, 1080, 0, 0, 1920, 1080); } else { ctx.globalAlpha = 1 - ease(pp); ctx.drawImage(wsh, s.x, s.y, 1920, 1080, 0, 0, 1920, 1080); } }
  else ctx.drawImage(wsh, s.x, s.y, 1920, 1080, 0, 0, 1920, 1080);
  ctx.restore(); ctx.drawImage(ink, s.x, s.y, 1920, 1080, 0, 0, 1920, 1080);
  for (const ac of (sh.actors || [])) { const fi = clamp(CUT.t / .6, 0, 1); ctx.save(); ctx.globalAlpha = fi; drawActor(ctx, ac, CUT.t + (ac.x % 7)); ctx.restore(); }
  ctx.restore();
  // caption
  const cap = sh.cap, shown = cap.text.slice(0, Math.floor(CUT.typed)); ctx.font = '700 38px "Caveat"'; const lines = wrap(ctx, cap.text, 1020), h = lines.length * 44 + 30;
  const y0 = VH - h - 30; ctx.save(); ctx.fillStyle = 'rgba(243,235,218,.92)'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(110, y0, 1060, h, 16); ctx.fill(); ctx.stroke(); ctx.restore();
  const col = cap.who === 'p' ? '#2C4A66' : cap.who === 'c' ? '#B04A33' : INK; let rem = Math.floor(CUT.typed); lines.forEach((ln, i) => { const part = ln.slice(0, Math.max(0, rem)); rem -= ln.length + 1; text(ctx, part, 140, y0 + 44 + i * 44, 38, col); });
  if (cap.who === 'p') spr(ctx, 'penny_talk', 80, y0 + 60, { s: .26 }); else if (cap.who === 'c') spr(ctx, 'boss_blot_0', 76, y0 + 62, { s: .17 }); else if (cap.who === 'd') spr(ctx, 'e_happy_' + (Math.floor(CUT.t * 6) % 6), 76, y0 + 62, { s: .34 }); if (sh.end) text(ctx, 'Dab and the Colourless Book', VW / 2, 190, 78, '#F3EBDA', 'center');
  ctx.drawImage(vignette(), 0, 0); for (let i = 0; i < CUT.shots.length; i++) { ctx.fillStyle = i === CUT.i ? '#C9573F' : 'rgba(58,46,39,.35)'; ctx.beginPath(); ctx.arc(30 + i * 22, 30, i === CUT.i ? 7 : 5, 0, 7); ctx.fill(); }
  text(ctx, 'Enter: next    Esc: skip', VW - 24, 34, 22, '#8A7E70', 'right');
}

// ================= credits =================
function startCredits() { scene = 'credits'; credT = 0; Aud.music(0); }
const CREDITS = ['Dab and the Colourless Book', '', 'A hand-painted platformer', '', 'Story, levels, code, sound   Claude', 'Style   Lemo-Opuscar  \u201CUrban Sketch \u00B7 Pen & Wash\u201D', 'Painted with   ClaudeAnimationBase (p5.js + p5.brush)', 'Fonts   Caveat & Reenie Beanie (SIL OFL)', '', '5 worlds \u00B7 20 levels \u00B7 5 bosses', '', 'Thank you for painting!', '', '', '\u2026and on the very last page, a new blot stirred.', 'Dab will return in  \u201CThe Missing Margin\u201D'];
function remapUpdate() {
  if (remapWait) return;
  if (edge.dn) { remapSel = (remapSel + 1) % (REMAP.length + 1); Aud.sfx('ui'); } if (edge.up) { remapSel = (remapSel + REMAP.length) % (REMAP.length + 1); Aud.sfx('ui'); }
  if (edge.esc) { scene = 'level'; paused = true; return; }
  if (edge.ok) { Aud.sfx('ui'); if (remapSel === REMAP.length) { scene = 'level'; paused = true; } else remapWait = true; }
}
const pretty = c => c.replace('Key', '').replace('Arrow', '').replace('Left', ' L').replace('Right', ' R');
function drawRemap() {
  ctx.fillStyle = paper; ctx.fillRect(0, 0, VW, VH); text(ctx, 'Remap keys', VW / 2, 120, 80, INK, 'center');
  REMAP.forEach(([a, nm], i) => { const ks = Object.keys(KM).filter(k => KM[k] === a).map(pretty).join(', '); const sel = i === remapSel; text(ctx, (sel ? '→ ' : '') + nm, 300, 230 + i * 70, sel ? 46 : 38, sel ? '#B04A33' : INK, 'left'); text(ctx, remapWait && sel ? 'press a key...' : ks, 640, 230 + i * 70, 28, '#2C4A66', 'left'); });
  text(ctx, (remapSel === REMAP.length ? '→ ' : '') + 'Back', 300, 230 + REMAP.length * 70, remapSel === REMAP.length ? 46 : 38, remapSel === REMAP.length ? '#B04A33' : INK, 'left');
  text(ctx, 'Up/Down choose \u00B7 Enter rebind \u00B7 Esc back. New keys are added to the old ones.', VW / 2, VH - 40, 26, '#7A6E60', 'center');
}
function drawCredits() {
  ctx.fillStyle = paper; ctx.fillRect(0, 0, VW, VH); const y0 = VH - credT * 1.1; CREDITS.forEach((l, i) => text(ctx, l, VW / 2, y0 + i * 56, i === 0 ? 72 : 36, i === 0 ? '#C9573F' : INK, 'center'));
  spr(ctx, 'e_happy_' + (Math.floor(credT / 8) % 6), 200, VH - 20, { s: 1.0 }); spr(ctx, 'penny_talk', VW - 200, VH - 20, { s: .5 }); ctx.drawImage(vignette(), 0, 0);
  if (credT > 120 + CREDITS.length * 56 / 1.1 + VH / 1.1) { }
}
// ================= title / overworld =================
let titleT = 0;
function musicTitle() { Aud.music(0); }
function drawTitle() {
  titleT++; ctx.fillStyle = paper; ctx.fillRect(0, 0, VW, VH); const s = SP.cs_cover; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(IMG[s.files.wash], s.x, s.y, 1914, 1074, 0, 0, VW, VH); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(IMG[s.files.ink], s.x, s.y, 1914, 1074, 0, 0, VW, VH);
  for (let i = 0; i < 12; i++) { const x = (i * 197 + titleT * (.3 + (i % 3) * .1)) % (VW + 100) - 50, y = VH - ((i * 131 + titleT * (.4 + (i % 4) * .15)) % (VH + 80)); spr(ctx, `drop${1 + i % 5}_${Math.floor(titleT / 14 + i) % 2}`, x, y, { s: .45, a: .75 }); }
  const bob = Math.sin(titleT * .05) * 4; text(ctx, 'Dab', VW / 2, 270 + bob, 130, '#3A2E27', 'center', 'Caveat', 700); text(ctx, 'and the Colourless Book', VW / 2, 345, 64, '#6E4634', 'center');
  spr(ctx, 'e_happy_' + (Math.floor(titleT / 8) % 6), VW / 2 - 330, 560 - Math.abs(Math.sin(titleT * .08)) * 18, { s: 1.0 }); spr(ctx, 'penny_idle', VW / 2 + 330, 590, { s: .5 });
  const seenC = CUTKEYS.filter(k => SAVE.seen[k]); const items = SAVE.seen.prologue ? ['Continue', 'New game', 'Story replay: ' + (seenC[titleCut % seenC.length] || 'prologue'), 'Costume: ' + COSTUMES[SET.costume || 0][0], 'Look: ' + LOOKS[SET.look || 0].name, 'Sound: ' + (Aud.muted ? 'off' : 'on')] : ['Start', 'Look: ' + LOOKS[SET.look || 0].name, 'Sound: ' + (Aud.muted ? 'off' : 'on')];
  ctx.fillStyle = 'rgba(243,235,218,.93)'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5; const gap = items.length > 5 ? 34 : items.length > 4 ? 38 : 46; ctx.beginPath(); ctx.roundRect(VW / 2 - 200, 408, 400, 24 + items.length * gap, 16); ctx.fill(); ctx.stroke();
  items.forEach((t, i) => { const sel = i === titleSel; text(ctx, (sel ? '→ ' : '') + t, VW / 2, 446 + i * gap, sel ? (gap < 46 ? 36 : 44) : (gap < 46 ? 30 : 36), sel ? '#B04A33' : INK, 'center'); });
  if (SAVE.seen.prologue) { const st = SAVE.stats || { deaths: 0, t: 0 }; let dr = 0; for (const id in SAVE.done) dr += SAVE.done[id].drops || 0; const sec = Math.floor(st.t / 60); text(ctx, `page ${pagePct()}% painted  \u00B7  ${dr} drops  \u00B7  ${st.deaths} tumbles  \u00B7  ${Math.floor(sec / 3600)}h ${Math.floor(sec / 60) % 60}m played`, VW / 2, VH - 76, 22, '#F3EBDA', 'center'); }
  text(ctx, 'Arrows / WASD move · Space jump · Shift or X dash · Esc pause · H help · M sound', VW / 2, VH - 32, 22, '#6E6256', 'center');
  text(ctx, 'Produced by Jack Orville Rose Jr', VW / 2, VH - 8, 19, '#6E6256', 'center');
}
function titleUpdate() {
  const items = SAVE.seen.prologue ? 6 : 3; if (edge.dn || edge.r) { titleSel = (titleSel + 1) % items; Aud.sfx('ui'); } if (edge.up || (keys.l && edge.l)) { titleSel = (titleSel + items - 1) % items; Aud.sfx('ui'); }
  if (edge.ok) { Aud.sfx('ui'); const cont = SAVE.seen.prologue; const sel = titleSel;
    if (cont && sel === 0) go(() => openOverworld(lastWorld(), false)); else if (cont && sel === 2) { const sc = CUTKEYS.filter(k => SAVE.seen[k]); const key = sc[titleCut % sc.length] || 'prologue'; titleCut++; go(() => startCutscene(key, () => { scene = 'title'; musicTitle(); })); } else if (cont && sel === 3) { let k = SET.costume || 0; do { k = (k + 1) % COSTUMES.length; } while (!costumeOK(k)); SET.costume = k; saveSet(); } else if ((cont && sel === 4) || (!cont && sel === 1)) { lookSel = SET.look || 0; scene = 'looks'; } else if ((cont && sel === 1) || (!cont && sel === 0)) { SAVE = { done: {}, seen: {}, best: {} }; save(); go(() => startCutscene('prologue', () => openOverworld(1, true))); } else { Aud.mute(); } }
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
function owReveal() { const w = OWS.w; for (let k = 0; k <= 5; k++) { const done = k === 0 || (k >= 1 && k <= 4 && completed(w + '-' + k)) || (k === 5 && completed(w + '-4')); if (done && !OWS.revealed.has(k)) { OWS.revealed.add(k); const [x, y] = STORY.OW[w][k], mx = OWS.mx; mx.fillStyle = '#fff'; mx.beginPath(); const N = 16, r = (k === 0 ? 300 : 360) / 8; for (let i = 0; i < N; i++) { const a = i / N * 6.283, kk = r * (.85 + Math.random() * .3); const px = x / 8 + Math.cos(a) * kk, py = y / 8 + Math.sin(a) * kk; i ? mx.lineTo(px, py) : mx.moveTo(px, py); } mx.closePath(); mx.fill(); } } }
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
  const o = OWS, w = o.w, s = SP['ow' + w], sc = VW / 1914;
  ctx.fillStyle = paper; ctx.fillRect(0, 0, VW, VH);
  wx.clearRect(0, 0, VW, VH); wx.drawImage(IMG[s.files.wash], s.x, s.y, 1914, 1074, 0, 0, VW, VH);
  mvx.clearRect(0, 0, VW, VH); mvx.imageSmoothingEnabled = true; mvx.drawImage(o.mask, 0, 0, 240, 135, 0, 0, VW, VH); wx.globalCompositeOperation = 'destination-in'; wx.drawImage(Mv, 0, 0); wx.globalCompositeOperation = 'source-over';
  ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(Wc, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(IMG[s.files.ink], s.x, s.y, 1914, 1074, 0, 0, VW, VH);
  const P = STORY.OW[w];
  for (let i = 0; i < 3; i++) { const cx = ((i * 520 + o.t * (.18 + i * .05)) % (VW + 300)) - 150, cy = 90 + i * 60 + Math.sin(o.t * .01 + i) * 6; ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.strokeStyle = 'rgba(58,46,39,.5)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx, cy, 70, 20, 0, 0, 7); ctx.ellipse(cx + 40, cy - 12, 44, 18, 0, 0, 7); ctx.fill(); }
  if (w === 1 || w === 3 || w === 2) for (let i = 0; i < 3; i++) spr(ctx, 'bird' + (Math.floor(o.t / 14) % 2), ((i * 600 + o.t * .6) % (VW + 200)) - 100, 160 + i * 70 + Math.sin(o.t * .04 + i) * 14, { s: .55 });
  for (let k = 0; k < o.poly.length; k += 6) { const pt = o.poly[k], on = ((k + Math.floor(o.t / 5)) % 24) < 3; ctx.fillStyle = on ? '#C9573F' : 'rgba(58,46,39,.35)'; ctx.beginPath(); ctx.arc(pt[0] * sc, pt[1] * sc, on ? 3.6 : 2, 0, 7); ctx.fill(); }
  // path dots
  for (let k = 0; k <= 5; k++) {
    const [x, y] = P[k].map(v => v * sc), open = nodeOpen(w, k), done = k >= 1 && k <= 4 && completed(w + '-' + k);
    if (k >= 1 && k <= 4) {
      ctx.fillStyle = open ? 'rgba(243,235,218,.9)' : 'rgba(220,210,190,.6)'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y + 12, 44, 22, 0, 0, 7); ctx.fill(); ctx.stroke();
      const boss = k === 4; if (boss) spr(ctx, `boss_${['', 'smudge', 'captain', 'smoke', 'frost', 'blot'][w]}_` + (done ? 'calm' : '0'), x, y + 8, { s: .22, a: open ? 1 : .45 }); else spr(ctx, done ? 'flag_on' : 'flag_off', x, y + 6, { s: .6, a: open ? 1 : .45 });
      const id = w + '-' + k, name = LEVELS.find(l => l.id === id).name; text(ctx, id, x, y + 40, 30, open ? INK : '#9A8E80', 'center'); if (Math.abs(o.u - k * 24) < .5) text(ctx, name, x, y - 84, 34, '#B04A33', 'center');
      if (done) { const d = SAVE.done[id]; text(ctx, `${d.drops||0}/${d.total||0}`, x + 34, y + 74, 22, '#7A6E60', 'center'); for (let q = 0; q < 3; q++) star(ctx, x - 22 + q * 22, y + 66, 9, q < (d.stars || 1)); { const m = medalOf(id); if (m) { ctx.fillStyle = MEDAL[m][1]; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x + 38, y - 30, 11, 0, 7); ctx.fill(); ctx.stroke(); } } if (d.perfect) { ctx.strokeStyle = '#D9A21B'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 40, 0, 7); ctx.stroke(); } }
      else if (open && w + '-' + k !== null && !completed(w + '-' + k) && (k === 1 || completed(w + '-' + (k - 1)))) { ctx.strokeStyle = '#C9573F'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y + 12, 44 + Math.sin(o.t * .1) * 5, 22 + Math.sin(o.t * .1) * 2.5, 0, 0, 7); ctx.stroke(); }
    } else if (k === 5) { spr(ctx, 'pot_closed', x, y + 10, { s: .4, a: completed(w + '-4') ? 1 : .35 }); text(ctx, w < 5 ? 'next page' : 'the end', x, y + 40, 26, INK, 'center'); }
  }
  if (bonusOpen(w)) { const [bx0, by0] = bonusPos(w).map(v => v * sc), [nx, ny] = P[2].map(v => v * sc), bl = LEVELS.find(l => l.id === 'b' + w), bd = SAVE.done['b' + w]; ctx.strokeStyle = 'rgba(58,46,39,.5)'; ctx.lineWidth = 3; ctx.setLineDash([4, 10]); ctx.beginPath(); ctx.moveTo(nx, ny + 12); ctx.lineTo(bx0, by0 + 12); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = 'rgba(243,235,218,.92)'; ctx.strokeStyle = '#9A7AC0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(bx0, by0 + 12, 40, 20, 0, 0, 7); ctx.fill(); ctx.stroke(); star(ctx, bx0, by0 + 8, 16, !!bd); text(ctx, 'bonus', bx0, by0 + 46, 26, '#6C4FA0', 'center'); if (o.onB) { text(ctx, bl.name, bx0, by0 - 128, 34, '#6C4FA0', 'center'); text(ctx, 'Enter: play bonus page', bx0, by0 - 96, 22, INK, 'center'); } else if (Math.abs(o.u - 48) < .5) text(ctx, 'Up: bonus page', nx, ny - 120, 26, '#6C4FA0', 'center'); if (SAVE.sc && SAVE.sc[w] && completed(w + '-2')) { const [sx, sy] = P[4].map(v => v * sc); ctx.strokeStyle = '#6C4FA0'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(nx + 20, ny + 22); ctx.quadraticCurveTo((nx + sx) / 2, Math.max(ny, sy) + 90, sx - 20, sy + 22); ctx.stroke(); ctx.setLineDash([]); if (Math.abs(o.u - 48) < .5 && !o.onB) text(ctx, 'Down: shortcut to the boss', (nx + sx) / 2, Math.max(ny, sy) + 110, 24, '#6C4FA0', 'center'); } }
  const poly = o.poly, i0 = clamp(Math.floor(o.u), 0, poly.length - 2), f = o.u - i0, [ax, ay] = poly[i0], [bx, by] = poly[Math.min(poly.length - 1, i0 + 1)], px0 = lerp(ax, bx, f) * sc, py0 = lerp(ay, by, f) * sc, px = o.onB ? bonusPos(w)[0] * sc : px0, py = o.onB ? bonusPos(w)[1] * sc : py0;
  const mv = Math.abs(o.u - o.tgt) > .01; spr(ctx, mv ? 'w_walk_' + (Math.floor(o.t / 5) % 6) : 'e_happy_' + (Math.floor(o.t / 9) % 6), px, py + 6, { s: mv ? .6 : .55, flip: o.flip });
  text(ctx, WORLDS[w].name, 30, 62, 64, WORLDS[w].hue, 'left', 'Reenie Beanie', 400); text(ctx, WORLDS[w].blurb, 30, 98, 30, INK);
  text(ctx, '← → walk · Enter play · Q/E change page · Esc title', VW / 2, VH - 18, 26, INK, 'center');
  let tot = 0, got = 0; for (const id in SAVE.done) { if (/^\d/.test(id)) tot++; got += SAVE.done[id].sw; } text(ctx, `levels ${tot}/20`, VW - 24, 44, 32, INK, 'right'); text(ctx, `page ${pagePct()}% painted`, 34, 128, 24, '#7A6E60');
  for (let k = 1; k <= 5; k++) { const x = VW - 40 - (5 - k) * 36; ctx.fillStyle = worldUnlocked(k) ? WORLDS[k].hue : '#CFC6B4'; ctx.beginPath(); ctx.arc(x, 78, k === w ? 12 : 8, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke(); }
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
      if (edge.dn) { pauseSel = (pauseSel + 1) % 8; Aud.sfx('ui'); } if (edge.up) { pauseSel = (pauseSel + 7) % 8; Aud.sfx('ui'); }
      if (edge.ok) { Aud.sfx('ui'); if (pauseSel === 0) { paused = false; Aud.duck(false); } else if (pauseSel === 1) { paused = false; Aud.duck(false); loadLevel(Lv.def.id); } else if (pauseSel === 2) { paused = false; Aud.duck(false); go(() => openOverworld(Lv.def.world, false)); } else if (pauseSel === 3) Aud.mute(); else if (pauseSel === 4) { SET.shake = SET.shake ? 0 : 1; saveSet(); } else if (pauseSel === 5) { SET.fx = (SET.fx + 1) % 3; saveSet(); } else if (pauseSel === 6) { SET.assist = SET.assist ? 0 : 1; saveSet(); toasts.push(SET.assist ? 'Assist on from the next attempt.' : 'Assist off from the next attempt.'); } else { paused = false; Aud.duck(false); remapSel = 0; scene = 'remap'; } }
    } else if (hitstop > 0) hitstop--; else if (slow > 0 && (slow-- % 2)) { } else levelUpdate(inp);
  }
  for (const k in edge) edge[k] = false;
}
function render() {
  if (!ready) { ctx.fillStyle = '#F3EBDA'; ctx.fillRect(0, 0, VW, VH); text(ctx, 'painting the pages… ' + Math.round(loaded / Math.max(1, total) * 100) + '%', VW / 2, VH / 2, 40, INK, 'center'); return; }
  if (scene === 'looks') drawLooks(); else if (scene === 'remap') drawRemap(); else if (scene === 'credits') drawCredits(); else if (scene === 'title') drawTitle(); else if (scene === 'ow' && OWS) drawOverworld(); else if (scene === 'cut' && CUT) drawCutscene(); else if (scene === 'level' && Lv) drawLevel();
  if (fade.a > 0) {
    const cover = fade.to === 1, edgeX = cover ? fade.a * (VW + 160) - 80 : (1 - fade.a) * (VW + 160) - 80; ctx.fillStyle = '#F3EBDA'; ctx.beginPath();
    if (cover) { ctx.moveTo(0, 0); for (let y = 0; y <= VH + 24; y += 24) ctx.lineTo(edgeX + Math.sin(y * .05 + frame * .1) * 16, y); ctx.lineTo(0, VH); }
    else { ctx.moveTo(VW, 0); for (let y = 0; y <= VH + 24; y += 24) ctx.lineTo(edgeX + Math.sin(y * .05 + frame * .1) * 16, y); ctx.lineTo(VW, VH); }
    ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); for (let y = 0; y <= VH + 24; y += 24) { const x = edgeX + Math.sin(y * .05 + frame * .1) * 16; y ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  }
  if (showHelp) { ctx.fillStyle = 'rgba(243,235,218,.94)'; ctx.fillRect(0, 0, VW, VH); text(ctx, 'Controls', VW / 2, 120, 80, INK, 'center'); ['Move   arrows / WASD / D-pad', 'Jump   Space / Z / Up   (hold = higher)', 'Double jump   jump again in the air  (from world 3)', 'Dash   Shift / X   (from world 5)  \u00B7  dashing through enemies defeats them', 'Run   hold C   \u00B7   Walk slowly   hold Down', 'Stomp smudges from above \u00B7 nibs and scribbles hurt', 'Pause   Esc   \u00B7   Restart level   R', 'Sound   M   \u00B7   Volume   + / -   \u00B7   Fullscreen   F'].forEach((l, i) => text(ctx, l, VW / 2, 190 + i * 48, 31, INK, 'center')); text(ctx, 'H or Enter to close', VW / 2, VH - 40, 28, '#7A6E60', 'center'); }
  applyLook();
}
let last = 0, acc = 0;
let slowN = 0, fastN = 0;
function loop(t) { requestAnimationFrame(loop); const raw = t - last, dt = Math.min(100, raw); last = t; if (scene === 'level' && !paused && raw < 400) { if (raw > 30) { slowN++; fastN = 0; } else { slowN = Math.max(0, slowN - 1); } if (slowN > 90 && SET.fx > 0) { SET.fx--; slowN = 0; if (Lv) toasts.push('Running slowly — effects set to ' + ['low', 'medium'][SET.fx] + '.'); } } acc += dt; let n = 0; while (acc >= 1000 / 60 && n < 5) { if (ready) update(); acc -= 1000 / 60; n++; } render(); }
function fit() { const r = Math.min(innerWidth / VW, innerHeight / VH); cv.style.width = VW * r + 'px'; cv.style.height = VH * r + 'px'; }
addEventListener('resize', fit); fit();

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
  cut(t) { if (CUT) { CUT.t = t; CUT.typed = 1e9; } }, skipFade() { fade = { a: 0, to: 0 }; }, stampAll() { if (Lv) { stamp(Lv.p.x, Lv.p.y, 700); } }, banner() { banner = null; }, render, loaded: () => ready,
  credits(t) { startCredits(); credT = t; fade = { a: 0, to: 0 }; }, pause(sel = 0) { paused = true; pauseSel = sel; },
  tick(n = 1) { for (let i = 0; i < n; i++) update(); }, setScene(s) { scene = s; },
};
touchSetup();
document.fonts && document.fonts.load('700 30px Caveat'); document.fonts && document.fonts.load('400 30px "Reenie Beanie"');
loadAssets(() => { paper = makePaper(); ready = true; if (q.has('level')) { window.__game.load(q.get('level')); } else if (q.has('ow')) window.__game.goto('ow', +q.get('ow')); else if (q.has('cut')) window.__game.goto('cut', q.get('cut')); });
Aud.music(0);
if (!HEADLESS) requestAnimationFrame(loop); else { window.__render = render; }
})();
