// Rendering for the play scene.
const HEART = sprite(['.XX.XX.', 'XhXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'], { X: C.gold, h: C.w });
const HEART_R = sprite(['.XX.XX.', 'XhXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'], { X: C.r4, h: C.w });
const HEART_E = sprite(['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'], { X: C.n3 });
const DK1 = new Uint8Array(256), DK2 = new Uint8Array(256);
for (let i = 0; i < 256; i++) { DK1[i] = DARK[i]; DK2[i] = DARK2[i]; }
for (const c of [21, 22, 23]) { DK1[c] = c; DK2[c] = c === 23 ? 23 : DARK[c]; }
function darkPass(lights) {
  const d = screen.d, n = lights.length;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let best = 1e9; for (let k = 0; k < n; k++) { const l = lights[k], dx = x - l.x, dy = y - l.y, v = (dx * dx + dy * dy) / (l.r * l.r); if (v < best) best = v; }
    if (best < .5) continue; const i = y * W + x, c = d[i];
    if (best < 1) { if (BAY4[(y & 3) * 4 + (x & 3)] < (best - .5) / .5 * 16) d[i] = DK1[c]; }
    else if (best < 1.7) { d[i] = (BAY4[(y & 3) * 4 + (x & 3)] < (best - 1) / .7 * 16) ? DK2[c] : DK1[c]; }
    else d[i] = DK2[c];
  }
}
const BAY4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

Play.prototype.draw = function () {
  const p = this.p, wid = this.g.wid, t = this.t;
  let shx = 0, shy = 0; if (this.shake > 0 && OPT.shake) { const m = this.shake > 8 ? 3 : this.shake > 4 ? 2 : 1; shx = (t % 2 ? m : -m); shy = (t % 3 === 0 ? 1 : 0); }
  const cx = Math.round(this.cam.x) + shx, cy = Math.round(this.cam.y) + shy;
  setTarget(null);
  drawBG(wid, cx, cy, t);
  viewBlit(this.tb, cx, cy);
  const tx0 = Math.floor(cx / TS), tx1 = tx0 + 21;
  for (let ty = 0; ty < ROWS; ty++) for (let tx = Math.max(0, tx0); tx <= Math.min(this.cols - 1, tx1); tx++) {
    const k = this.T[ty * this.cols + tx]; if (k === K.LAVA || k === K.CRUMBLE || k === K.CONV_R || k === K.CONV_L) {
      const c = this.crumb.get(ty * this.cols + tx); if (k === K.CRUMBLE && c && c.fell && c.st > 75) continue;
      drawDynTile(k, tx * TS - cx, ty * TS - cy, tx, ty, t, wid, c ? c.st : 0);
    }
  }
  const lights = [];
  const S = (e, dx = 0, dy = 0) => [Math.round(e.x - cx + dx), Math.round(e.y - cy + dy)];
  // props behind
  for (const e of this.E) {
    if (e.x < cx - 60 && e.type !== 'saw' || e.x > cx + 380) continue;
    if (e.type === 'lamp') { drawLamp(e.x - cx, e.y - cy, e.lit, t); if (e.lit) lights.push({ x: e.x - cx, y: e.y - cy - 36, r: 70 }); }
    else if (e.type === 'gate') { drawGate(e.x - cx, e.y - cy, e.on, t); if (e.on) lights.push({ x: e.x - cx, y: e.y - cy - 28, r: 90 }); }
    else if (e.type === 'spring') drawSpring(e.x - cx, e.y - cy, e.comp);
    else if (e.type === 'sign') { const x = Math.round(e.x - cx), y = Math.round(e.y - cy); rect(x - 1, y - 14, 3, 14, C.ink); rect(x, y - 14, 1, 14, C.e3); rect(x - 7, y - 24, 15, 11, C.ink); rect(x - 6, y - 23, 13, 9, C.e4); rect(x - 6, y - 23, 13, 2, C.e5); rect(x - 4, y - 20, 9, 1, C.e2); rect(x - 4, y - 18, 7, 1, C.e2); rect(x - 4, y - 16, 8, 1, C.e2); }
    else if (e.type === 'critter') { const x = Math.round(e.x - cx), y = Math.round(e.y - cy), f = e.dir || 1; rect(x - 4, y - 7, 9, 7, C.ink); rect(x - 3, y - 6, 7, 5, C.g4); rect(x - 3, y - 2, 7, 2, C.g3); rect(x + f * 2 - 1, y - 5, 2, 2, C.w); px(x + f * 2, y - 4, C.ink); rect(x - 3, y - 11, 2, 5, C.ink); rect(x + 2, y - 11, 2, 5, C.ink); rect(x - 3, y - 10, 1, 4, C.g5); rect(x + 3, y - 10, 1, 4, C.g5); }
    else if (e.type === 'geyser') { drawGeyser(e.x - cx, e.y - cy, 90, t, e.on > 0 ? e.on : (e.warn > 0 ? 0.001 : 0)); if (e.on > 0) lights.push({ x: e.x - cx + 8, y: e.y - cy - 30, r: 50 }); }
    else if (e.type === 'crusher') drawCrusher(e.x - cx, e.cy - cy, e.yTop - 40 - cy, t);
    else if (e.type === 'mplat') {
      const x = Math.round(e.x - cx), y = Math.round(e.y - cy), w = e.w;
      rect(x - 1, y - 1, w + 2, 10, C.ink); rect(x, y, w, 8, wid === 3 ? C.w : C.e3); rect(x, y, w, 2, wid === 3 ? C.b5 : C.e4); rect(x, y + 6, w, 2, wid === 3 ? C.b4 : C.e2);
      for (let i = 4; i < w - 3; i += 8) { rect(x + i, y + 3, 3, 2, wid === 3 ? C.b4 : C.e1); }
      if (e.mode === 'v') { rect(x + (w >> 1), y + 8, 1, 3, C.ink); }
    }
  }
  // items
  for (const e of this.E) {
    if (e.x < cx - 30 || e.x > cx + 350) continue;
    if (e.type === 'spark' && !e.got) drawSpark(e.x - cx, e.y - cy, t + (e.x | 0));
    else if (e.type === 'shard') { if (!e.got) { drawShard(e.x - cx, e.y - cy, t, e.old); if (!e.old) lights.push({ x: e.x - cx, y: e.y - cy, r: 44 }); } }
    else if (e.type === 'gem') { if (!e.got) { drawGem(e.x - cx, e.y - cy, t); lights.push({ x: e.x - cx, y: e.y - cy, r: 30 }); } }
    else if (e.type === 'heart') { const by = Math.round(Math.sin(t * .08) * 2), hx = Math.round(e.x - cx), hy = Math.round(e.y - cy) + by; blit(HEART_R, hx - 4, hy - 3); lights.push({ x: hx, y: hy, r: 22 }); }
    else if (e.type === 'oil') { if (!e.got) { drawOil(e.x - cx, e.y - cy, t); lights.push({ x: e.x - cx, y: e.y - cy, r: 36 }); } }
    else if (e.type === 'ember') { if (!e.got) { drawEmber(e.x - cx, e.y - cy, t, e.old); if (!e.old) lights.push({ x: e.x - cx, y: e.y - cy, r: 40 }); } }
  }
  // enemies
  for (const e of this.E) {
    if (e.x < cx - 60 || e.x > cx + 400) continue;
    if (e.type === 'walker' || e.type === 'jumper') { const sq = e.dead ? 6 : (e.type === 'jumper' && e.onG && e.jt < 10 ? 3 : 0); if (e.dead && (e.t >> 1) % 2) continue; if (e.shell) { const sx = Math.round(e.x + 5 - cx), sy = Math.round(e.y + e.h - cy), wob = (!e.slide && e.shellT > 400 && (e.t >> 1) % 2) ? 1 : 0; rect(sx - 6 + wob, sy - 7, 12, 7, C.ink); rect(sx - 5 + wob, sy - 6, 10, 5, e.slide ? C.r3 : C.s3); rect(sx - 4 + wob, sy - 6, 8, 2, e.slide ? C.r4 : C.s4); px(sx - 2 + wob, sy - 3, C.w); px(sx + 2 + wob, sy - 3, C.w); if (e.slide) lights.push({ x: sx, y: sy - 4, r: 16 }); continue; }
      drawWalker(e.x + 5 - cx, e.y + e.h - cy, e.skin, e.t, e.dir, sq); if (e.armor && !e.dead) { const sx = Math.round(e.x + 5 - cx), sy = Math.round(e.y - cy); rect(sx - 6, sy - 2, 12, 5, C.ink); rect(sx - 5, sy - 1, 10, 3, C.s3); rect(sx - 5, sy - 1, 10, 1, C.s5 || C.s4); px(sx - 3, sy, C.w); } if (e.fast && !e.dead) { const sx = Math.round(e.x + 5 - cx), sy = Math.round(e.y - cy); rect(sx - 5, sy + 1, 10, 1, C.r4); px(sx - e.dir * 6, sy + 3, C.r4); px(sx - e.dir * 8, sy + 4, C.r3); lights.push({ x: sx, y: sy + 3, r: 12 }); } if (e.spiny && !e.dead) { const sx = Math.round(e.x + 5 - cx), sy = Math.round(e.y - cy); for (let k = -1; k <= 1; k++) { rect(sx + k * 3 - 1, sy - 1, 3, 2, C.s3); px(sx + k * 3, sy - 3, C.w); px(sx + k * 3, sy - 2, C.s4); } } if (e.type === 'jumper' || e.skin === 2) lights.push({ x: e.x + 5 - cx, y: e.y - cy, r: 18 }); }
    else if (e.type === 'swoop') { if (e.st === 'fly' || e.dead) { if (e.dead && (e.t >> 1) % 2) continue; drawBat(e.x + 6 - cx, e.y + 4 - cy, e.skin, e.t, -1); } else if (e.st === 'warn' && (e.t >> 2) % 2) { const wy = Math.round(e.ly - cy); rect(304, wy - 6, 12, 12, C.ink); rect(305, wy - 5, 10, 10, C.r3); text('!', 309, wy - 3, C.w); } }
    else if (e.type === 'bat') { if (e.dead && (e.t >> 1) % 2) continue; drawBat(e.x + 6 - cx, e.y + 4 - cy, e.skin, e.t, e.dir); }
    else if (e.type === 'icicle') { if (e.st === 'gone') continue; const sh = e.st === 'shake' ? ((t >> 1) % 2 ? 1 : -1) : 0; drawIcicle(e.x - cx + sh, e.y - cy); }
    else if (e.type === 'saw') { drawSaw(Math.round(e.cx - cx), Math.round(e.cy - cy), t); rect(Math.round(e.ax - cx), Math.round(e.cy - cy) - 1, Math.round(e.bx - e.ax), 2, C.s1); }
  }
  this.drawHaz(cx, cy, t, lights);
  // boss
  const b = this.boss;
  if (b && b.mode !== 'sleep') {
    const w = b.dim[0], h = b.dim[1], wid_ = this.g.wid;
    if (b.warn && b.mode === 'attack') { const gx = Math.round((b.tx || (b.x + w / 2)) - cx); dither(gx - 10, 0, 20, H, 255, C.r4, (t >> 2) % 2 ? 6 : 3); }
    if (!(wid_ === 4 && b.alpha !== undefined && b.alpha < 1 && b.mode === 'attack' && (t >> 1) % 2 && b.alpha < .6)) {
      drawBoss(wid_, b.x + w / 2 - cx, b.y + h - cy, { t, d: b.d || 1, dazed: b.dazed, hurt: b.hurt > 0 || b.mode === 'die' && (t >> 1) % 2, charge: b.ph === 1 && wid_ === 0, shield: b.shield && b.mode === 'attack', fly: b.fly, squash: Math.round(b.sq || 0) });
      if (b.dazed) { for (let i = 0; i < 3; i++) drawStar(Math.round(b.x + w / 2 - cx + Math.cos(t * .12 + i * 2.1) * 12), Math.round(b.y - cy - 4 + Math.sin(t * .12 + i * 2.1) * 3), t + i * 5); }
    }
    lights.push({ x: b.x + w / 2 - cx, y: b.y + h / 2 - cy, r: 60 });
  }
  for (const s of this.shots) {
    const x = Math.round(s.x - cx), y = Math.round(s.y - cy);
    if (s.kind === 'ice') { rect(x - 2, y - 3, 5, 7, C.ink); rect(x - 1, y - 2, 3, 5, C.b5); px(x, y - 1, C.w); lights.push({ x, y, r: 12 }); }
    else if (s.kind === 'wave') { for (let i = -5; i <= 5; i++) { const hh = 7 - Math.abs(i) + ((t + i) % 3 ? 0 : 1); rect(x + i, y - hh, 1, hh, C.r4); px(x + i, y - hh, C.gold); } hline(x - 6, y, 13, C.ink); lights.push({ x, y: y - 4, r: 24 }); }
    else if (s.kind === 'orb') { circ(x, y, 5, C.ink); circ(x, y, 4, C.v1); circ(x, y, 2, C.v2); px(x - 1, y - 1, C.w); dither(x - 8, y - 8, 17, 17, 255, C.v1, 3); lights.push({ x, y, r: 20 }); }
    else if (s.kind === 'feather') { rect(x - 1, y - 4, 3, 8, C.ink); rect(x, y - 3, 1, 6, C.w); px(x + 1, y, C.b4); }
  }
  if (this.floats) for (const f of this.floats) { const fx = Math.round(f.x - cx), fy = Math.round(f.y - cy); const w = textW(f.s); if (f.t > 6 || (f.t >> 1) % 2) text(f.s, fx - (w >> 1), fy, f.c ? C.gold : C.w); }
  // player
  if (!(p.inv > 0 && p.inv % 6 < 3 && this.state === 'play') && !(this.state === 'dying' && this.stT > 60)) {
    if (this.state === 'play' && !p.on) { const tx = Math.floor((p.x + 4) / TS); let gy = -1; for (let ty = Math.floor((p.y + p.h) / TS); ty < ROWS && ty < Math.floor((p.y + p.h) / TS) + 6; ty++) if (this.solid(tx, ty) || this.kind(tx, ty) === K.ONEWAY) { gy = ty * TS; break; } if (gy >= 0) { const hgt = gy - (p.y + p.h), w = hgt < 24 ? 8 : hgt < 48 ? 6 : 4; dither(Math.round(p.x + 4 - w / 2 - cx), Math.round(gy - cy) - 1, w, 2, 255, C.ink, 3); } }
    const sy = p.y + p.h - cy + (this.state === 'dying' ? 0 : 0);
    drawHero(Math.round(p.x + 4 - cx), Math.round(sy), { d: p.d, anim: p.anim, t: p.at, vx: p.vx }, p.hurtT > 18 ? null : null);
  }
  if (p.oil && this.state !== 'dying') { for (let k = 0; k < 6; k++) { const a = this.t * .08 + k * 1.047; px(Math.round(p.x + 4 - cx + Math.cos(a) * 9), Math.round(p.y + 8 - cy + Math.sin(a) * 11), k % 2 ? C.gold : C.r4); } }
  if (this.state !== 'dying') drawMote(this.mote.x - cx, this.mote.y - cy, t);
  const lanR = 44 + (p.flare > 0 ? (20 - p.flare) * 5 : 0); lights.push({ x: p.x + 4 - cx + p.d * 5, y: p.y + 4 - cy, r: lanR }, { x: this.mote.x - cx, y: this.mote.y - cy, r: 20 });
  if (p.flare > 0) drawFlare(Math.round(p.x + 4 - cx), Math.round(p.y + 8 - cy), Math.round(((20 - p.flare) * 1.7 + 6) * flareK() * (p.oil ? 1.25 : 1)), p.flare / 20);
  // particles
  for (const q of parts) { const a = q.life / q.max, x = Math.round(q.x - cx), y = Math.round(q.y - cy); if (a < .3 && (x + y) % 2) continue; if (q.sz > 1) rect(x, y, 2, 2, q.c); else px(x, y, q.c); }
  this.drawZones(cx, cy, t);
  // wind streaks
  if (this.wind) { const dir = Math.sign(this.wind); for (let i = 0; i < 9; i++) { const sx = ((i * 71 + t * (2.2 * dir) * (1 + (i % 3) * .4)) % 340 + 340) % 340 - 10, sy = 20 + (i * 37) % 130; hline(sx, sy, 10 + (i % 3) * 5, C.w); hline(sx + dir * 3, sy + 1, 6, C.b5); } }
  if (this.g.dark) darkPass(lights);
  // pixel mosaic on boss death flash handled by palette
  this.drawHUD();
  if (window.DBG) this.drawDebug(cx, cy);
  const colour = this.state === 'clear' ? 4 : this.colour();
  const fadeLvl = this.fade; let fl = this.flash; if (this.state === 'clear' && this.stT < 30) fl = Math.max(fl, 4 - Math.floor(this.stT / 8));
  setPalette(colour, fadeLvl, Math.min(4, fl));
};

Play.prototype.drawDebug = function (cx, cy) {
  const o = (x, y, w, h, c) => { hline(Math.round(x - cx), Math.round(y - cy), w, c); hline(Math.round(x - cx), Math.round(y - cy + h - 1), w, c); rect(Math.round(x - cx), Math.round(y - cy), 1, h, c); rect(Math.round(x - cx + w - 1), Math.round(y - cy), 1, h, c); };
  const p = this.p; o(p.x + 1, p.y + 1, 6, p.h - 1, C.gold);
  for (const e of this.E) { if (e.x < cx - 40 || e.x > cx + 360 || !e.w) continue; o(e.x, e.y, e.w, e.h || 8, C.r4); }
  this._fc = (this._fc || 0) + 1; const now = performance.now(); if (!this._ft || now - this._ft > 1000) { this._fps = this._fc; this._fc = 0; this._ft = now; }
  rect(236, 164, 82, 14, C.ink); text('FPS ' + (this._fps || 0) + '  E ' + this.E.length, 240, 167, C.w);
};
Play.prototype.drawHUD = function () {
  const p = this.p;
  for (let i = 0; i < p.maxH; i++) blit(i < p.hearts ? HEART : HEART_E, 5 + i * 9, 5);
  rect(5, 15, 5, 7, C.ink); rect(6, 16, 3, 5, C.gold); px(6, 17, C.w);
  text(String(this.sparks), 13, 15, C.w);
  if (OPT.timer) { const ts = fmtTime(this.time), par = parTime(this.lid)[0], late = this.time > par * 2, mid = this.time > par; if (late && !this._lateWarn) { this._lateWarn = 1; sfx('tick'); } text(ts, 316 - textW(ts), 18, late ? ((this.t >> 3) % 2 ? C.r4 : C.w) : mid ? C.gold : C.w); }
  { const tot = this.cols * TS, pr = Math.max(0, Math.min(1, (this.p.x + 4) / tot)); rect(0, 177, W, 3, C.ink); rect(1, 178, Math.round((W - 2) * pr), 1, C.gold); for (const l of this.g.lamps) px(Math.round((W - 2) * (l * TS) / tot) + 1, 178, C.w); px(Math.round((W - 2) * pr) + 1, 177, C.w); }
  for (let i = 0; i < 3; i++) { const x = 288 + i * 10; rect(x, 4, 8, 11, C.ink); rect(x + 1, 5, 6, 9, this.embers[i] ? C.r3 : C.n2); if (this.embers[i]) { rect(x + 2, 8, 4, 5, C.r4); rect(x + 3, 10, 2, 3, C.gold); } else { rect(x + 3, 9, 2, 2, C.n3); } }
  { const lv = SAVE.lives === undefined ? 5 : SAVE.lives; if (!OPT.assist) { rect(5, 32, 5, 6, C.ink); rect(6, 33, 3, 4, C.r4); px(7, 34, C.w); text('X' + Math.max(0, lv), 13, 31, C.w); } }
  if (p.oil) { rect(5 + p.maxH * 9 + 1, 4, 7, 10, C.ink); rect(5 + p.maxH * 9 + 2, 5, 5, 8, C.e4); rect(5 + p.maxH * 9 + 2, 8, 5, 4, C.gold); }
  if (!(this.boss && this.boss.mode !== 'sleep' && this.boss.mode !== 'die')) { if (this.dispScore === undefined || this.dispScore > this.score) this.dispScore = this.score; if (this.dispScore < this.score) { this.dispScore += Math.max(1, Math.ceil((this.score - this.dispScore) / 8)); if (this.t % 3 === 0) sfx('tick'); } const sc = String(this.dispScore); text(sc, 160 - Math.floor(textW(sc) / 2), 5, C.w); }
  if (this.rev) { const tt = 'CONTROLS REVERSED'; rect(160 - Math.floor(textW(tt) / 2) - 3, 44, textW(tt) + 6, 11, C.ink); textC(tt, 160, 46, (this.t >> 3) % 2 ? C.gold : C.r4); }
  if (p.inw && p.air < 440) { const n = Math.ceil(p.air / 60); for (let i = 0; i < 8; i++) { const on = i < n; rect(5 + i * 7, 41, 6, 6, C.ink); rect(6 + i * 7, 42, 4, 4, on ? C.b5 : C.n2); if (on) px(6 + i * 7, 42, C.w); } }
  // flare meter
  const f = 1 - p.fcd / 70; rect(5, 25, 22, 4, C.ink); rect(6, 26, Math.round(20 * f), 2, f >= 1 ? C.gold : C.r3);
  if (this.msg) { this.msg.t--; if (this.msg.t <= 0) this.msg = null; else { const age = this.msg.d - this.msg.t, y = age < 10 ? 38 - (10 - age) * 3 : 38; textC(this.msg.s, 160, y, C.gold); } }
  const b = this.boss;
  if (b && b.mode === 'intro') {
    const k = Math.min(1, b.t / 10) * Math.min(1, (100 - b.t) / 10), hh = Math.round(46 * k), y0 = 76 - (hh >> 1);
    rect(0, y0, W, hh, C.ink); dither(0, y0 - 3, W, 3, 255, C.ink, 8); dither(0, y0 + hh, W, 3, 255, C.ink, 8);
    if (k > .9) { textBig(BOSS_NAME[this.g.wid], 160 - Math.floor(textBigW(BOSS_NAME[this.g.wid], 2) / 2), 62, 2, C.gold); textC('KEEPER OF THE ' + this.W.beacon, 160, 82, C.w); }
  }
  if (b && b.mode !== 'sleep' && b.mode !== 'die' && b.mode !== 'intro') {
    const n = this.g.wid === 4 ? 5 : 3, w = n * 12; textC(BOSS_NAME[this.g.wid], 160, 5, C.w);
    for (let i = 0; i < n; i++) { const x = 160 - w / 2 + i * 12 + 1; rect(x, 15, 9, 7, C.ink); rect(x + 1, 16, 7, 5, i < b.hp ? C.r3 : C.n2); if (i < b.hp) { rect(x + 2, 17, 5, 3, C.r4); px(x + 2, 17, C.gold); } }
    if (this.g.wid === 4 && b.mode === 'attack' && b.shield) textC('FLARE BREAKS THE SHIELD', 160, 26, C.v2);
  }
  if (this.state === 'dying' && this.stT > 8 && TIPS[this.tipKey]) { const tt = TIPS[this.tipKey], w = textW(tt) + 10; rect(160 - (w >> 1), 150, w, 13, C.ink); rect(161 - (w >> 1), 151, w - 2, 11, C.n2); textC(tt, 160, 154, C.w); }
  if (this.state === 'card') {
    const u = this.cardT, k = u < 14 ? u / 14 : u > 66 ? Math.max(0, (80 - u) / 14) : 1, ex = 1 - (1 - k) * (1 - k);
    const x = Math.round(-140 + ex * 180);
    box(x, 66, 140, 38); text(this.L.bonus ? 'BONUS STAGE' : 'WORLD ' + (this.L.w + 1) + '-' + (this.L.i + 1), x + 9, 74, C.gold); text(this.L.name, x + 9, 88, C.w);
  }
  if (this.state === 'gameover') { rect(0, 0, W, H, C.ink); textC('OUT OF LIVES', 160, 64, C.gold); textC('YOUR LAMPS STAY LIT. YOU GET 3 NEW LIVES.', 160, 84, C.w); if (this.stT > 50 && (this.stT >> 4) % 2) textC('PRESS ENTER', 160, 112, C.s4); }
  if (this.state === 'clear' && this.stT > 70) {
    const k = Math.min(1, (this.stT - 70) / 16); const y = Math.round(18 - (1 - k) * 60);
    box(70, y, 180, 140); textC(this.L.boss ? 'BEACON RELIT!' : 'LEVEL CLEAR!', 160, y + 8, C.gold);
    const md = medalFor(this.lid, this.time);
    const rows = [['SPARKS', this.sparks + '/' + this.sparkTotal], ['EMBERS', this.embers.filter(Boolean).length + '/3'], ['TIME', fmtTime(this.time)], ['STUMBLES', String(this.deaths)], ['MEDAL', null], ['SCORE', String(this.finalScore || this.score)]];
    rows.forEach((r, i) => { if (this.stT > 90 + i * 12) { const yy = y + 22 + i * 12; text(r[0], 90, yy, C.b5); if (r[1] !== null) text(r[1], 230 - textW(r[1]), yy, i === 5 ? C.gold : C.w); else if (md) { drawMedal(176, yy - 3, md); text(MEDAL_NAME[md], 230 - textW(MEDAL_NAME[md]), yy, md === 3 ? C.gold : C.w); } else text('NONE', 230 - textW('NONE'), yy, C.s4); } });
    if (this.stT > 168) { const bs = this.badges || []; const nm = ['CLEAN', 'SPARKS', 'EMBERS']; for (let i = 0; i < 3; i++) { const x = 86 + i * 54, on = bs[i]; rect(x, y + 98, 48, 14, C.ink); rect(x + 1, y + 99, 46, 12, on ? C.r2 : C.n2); text(nm[i], x + 24 - Math.floor(textW(nm[i]) / 2), y + 102, on ? C.gold : C.n3); } }
    if (this.stT > 180) { const nb = (this.badges || []).filter(Boolean).length; textC(['EVERY LAMP HELPS.', 'A STEADY LIGHT!', 'BRIGHT WORK, LAMPLIGHTER!', 'PERFECTLY LIT!'][nb], 160, y + 134, C.gold); }
    if (this.stT > 200 && (this.stT >> 4) % 2) textC('PRESS ENTER', 160, y + 122, C.s4);
  }
  if (this.paused) {
    rect(0, 0, W, H, 255); dither(0, 0, W, H, 255, C.ink, 8);
    box(100, 54, 120, 82, 1); textC('PAUSED', 160, 62, C.gold);
    ['RESUME', 'SOUND: ' + (AU.on ? 'ON' : 'OFF'), 'CONTROLS', 'WORLD MAP'].forEach((s, i) => { text((i === this.pmenu ? '> ' : '  ') + s, 114, 78 + i * 12, i === this.pmenu ? C.w : C.s4); });
    if (this.howto) drawHowTo();
  }
};
