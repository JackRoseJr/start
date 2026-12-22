// Stage painters for title, overworld and cutscenes.
const VGY = 142; // village ground line
const VH = [ // houses: x, w, h, body, roof
  [20, 40, 34, C.e3, C.r2], [70, 34, 28, C.e2, C.v1], [150, 56, 40, C.e3, C.r3], [250, 38, 30, C.e2, C.r2], [300, 44, 36, C.e3, C.v1],
  [360, 36, 26, C.e2, C.r2], [410, 40, 32, C.e3, C.r3], [640, 40, 30, C.e2, C.v1], [690, 50, 36, C.e3, C.r2], [760, 36, 28, C.e2, C.r3]];
function skyFor(mode) {
  if (mode === 'day') return [C.b2, C.b3, C.b3, C.b4, C.b4, C.b5, C.sk, C.r5];
  if (mode === 'dusk') return [C.v1, C.v1, C.r1, C.r2, C.r3, C.r4, C.gold];
  return [C.ink, C.ink, C.n1, C.n1, C.n2, C.n2, C.n3];
}
// o: {mode, tower: 0|1 lit, lamps: [lit...], t, bake: lamp lit, hush: 0..1 spread boundary (px) or undefined}
function drawVillage(camx, o) {
  camx = Math.round(camx); const t = o.t || 0;
  gradient(0, 0, W, H, skyFor(o.mode));
  if (o.mode === 'night') { for (let i = 0; i < 50; i++) { const sx = (hash(i, 1) * 360 - camx * .05 + 360) % 360 - 20, sy = hash(i, 2) * 90; if ((t >> 4) + i * 7 & 3) px(sx, sy, i % 5 ? C.s4 : C.w); } circ(250 - camx * .05, 32, 11, C.s4); circ(254 - camx * .05, 29, 10, C.n1); }
  if (o.mode === 'day') { circ(300 - camx * .06, 78, 13, C.gold); circ(298 - camx * .06, 75, 6, C.w); }
  if (o.mode === 'dusk') { circ(120 - camx * .06, 92, 15, C.r5); circ(120 - camx * .06, 92, 11, C.gold); }
  // far hills
  const hx = Math.round(camx * .25);
  for (let x = 0; x < W; x++) { const y = 112 + Math.round(Math.sin((x + hx) * .02) * 8 + Math.sin((x + hx) * .05) * 3); rect(x, y, 1, 40, o.mode === 'night' ? C.n2 : o.mode === 'dusk' ? C.v1 : C.g1); }
  for (let x = 0; x < W; x++) { const y = 124 + Math.round(Math.sin((x + camx * .5 + 40) * .031) * 6); rect(x, y, 1, 30, o.mode === 'night' ? C.n1 : o.mode === 'dusk' ? C.n2 : C.g2); }
  // tower: the Great Lantern (world x 540)
  const tx = 540 - camx, lit = o.tower;
  if (tx > -80 && tx < 400) {
    rect(tx - 20, VGY - 120, 40, 120, C.ink); rect(tx - 18, VGY - 118, 36, 118, o.mode === 'night' ? C.n3 : C.s3); rect(tx - 18, VGY - 118, 5, 118, o.mode === 'night' ? C.s1 : C.s4); rect(tx + 13, VGY - 118, 5, 118, o.mode === 'night' ? C.n2 : C.s2);
    for (let j = 0; j < 5; j++) { rect(tx - 3, VGY - 100 + j * 20, 6, 10, C.ink); rect(tx - 2, VGY - 99 + j * 20, 4, 8, lit ? C.gold : C.s1); }
    rect(tx - 26, VGY - 136, 52, 18, C.ink); rect(tx - 24, VGY - 134, 48, 14, C.s2); rect(tx - 24, VGY - 134, 48, 2, C.s4);
    rect(tx - 16, VGY - 162, 32, 28, C.ink); rect(tx - 14, VGY - 160, 28, 24, lit ? C.gold : C.s1);
    if (lit) { rect(tx - 9, VGY - 156, 18, 16, C.w); dither(tx - 40, VGY - 190, 80, 60, 255, C.gold, 3); dither(tx - 18, VGY - 230, 36, 72, 255, C.gold, 2); for (let i = 0; i < 3; i++) dither(tx - 6 - i * 3, VGY - 330, 12 + i * 6, 190, 255, C.w, 1 + (i === 0)); }
    else { rect(tx - 9, VGY - 156, 5, 8, C.s2); }
    rect(tx - 14, VGY - 168, 28, 8, C.ink); rect(tx - 11, VGY - 175, 22, 8, C.ink); rect(tx - 12, VGY - 166, 24, 4, o.mode === 'night' ? C.n3 : C.v1); rect(tx - 4, VGY - 186, 8, 12, C.ink); rect(tx - 3, VGY - 185, 6, 11, C.s3); px(tx, VGY - 190, C.gold);
  }
  // houses
  for (const [hxw, w, h0, body, roof] of VH) {
    const h = Math.round(h0 * 1.75), x = hxw - camx; if (x < -80 || x > 340) continue; const dark = o.mode === 'night' ? 1 : 0;
    rect(x - 1, VGY - h - 1, w + 2, h + 1, C.ink); rect(x, VGY - h, w, h, dark ? shift(body, -1) : body); rect(x, VGY - h, 3, h, dark ? body : shift(body, 1));
    for (let j = 0; j < 9; j++) { const rw = w + 10 - j * 2; if (rw < 4) break; rect(x - 5 + j, VGY - h - j * 1 - 1 + (j ? 0 : 0), rw, 1, C.ink); }
    for (let j = 0; j < 9; j++) { const rw = w + 8 - j * 2; if (rw < 3) break; rect(x - 4 + j, VGY - h - j, rw, 1, roof); if (j === 0) rect(x - 4, VGY - h, w + 8, 1, shift(roof, 1)); }
    for (let r2 = 0; r2 < (h > 52 ? 2 : 1); r2++) for (let k = 0; k < Math.floor(w / 16); k++) { const wx = x + 5 + k * 15, wy = VGY - h + 10 + r2 * 22; rect(wx - 1, wy - 1, 8, 9, C.ink); rect(wx, wy, 6, 7, o.winLit && o.winLit(hxw + k) ? C.gold : (dark ? C.n1 : C.b3)); rect(wx + 3, wy, 1, 7, C.ink); if (o.winLit && o.winLit(hxw + k)) dither(wx - 4, wy - 4, 14, 15, 255, C.gold, 2); }
    rect(x + w - 12, VGY - 26, 10, 26, C.ink); rect(x + w - 11, VGY - 25, 8, 25, C.e1); px(x + w - 5, VGY - 12, C.gold);
  }
  // bakery sign (house at 150)
  { const x = 150 - camx; if (x > -80 && x < 340) { rect(x + 6, VGY - 40, 46, 10, C.ink); rect(x + 7, VGY - 39, 44, 8, C.e4); text('BAKERY', x + 11, VGY - 38, C.ink, 255); rect(x + 44, VGY - 84, 7, 16, C.ink); rect(x + 45, VGY - 83, 5, 15, C.s2); if (o.smoke !== false) for (let i = 0; i < 4; i++) circ(x + 47 + Math.round(Math.sin(t * .05 + i) * 3), VGY - 90 - i * 6 - ((t >> 2) % 5), 2 + i, o.mode === 'night' ? C.n2 : C.s4); } }
  // ground
  rect(0, VGY, W, H - VGY, C.ink); rect(0, VGY + 1, W, H - VGY, o.mode === 'night' ? C.n3 : C.e3); rect(0, VGY + 1, W, 3, o.mode === 'night' ? C.s1 : C.g3); rect(0, VGY + 4, W, 2, o.mode === 'night' ? C.n2 : C.e4);
  for (let x = 0; x < W; x += 9) { const wx = (x - (camx % 9) + 9) % 320; px(wx, VGY + 8 + (x * 7) % 11, o.mode === 'night' ? C.n2 : C.e2); px(wx + 2, VGY + 12 + (x * 3) % 13, o.mode === 'night' ? C.n2 : C.e4); }
  // lamp posts along the road
  const posts = o.posts || [190, 330, 480, 620];
  posts.forEach((px_, i) => { const x = px_ - camx; if (x > -30 && x < 350) drawLamp(x, VGY + 1, o.lamps ? !!o.lamps[i] : false, t); });
}
// beacon structure: a pedestal tower with a big lantern at the top, coloured by world
const BEACON_C = [[C.g3, C.g4, C.g5], [C.b3, C.b4, C.b5], [C.r3, C.r4, C.r5], [C.s4, C.w, C.w], [C.v1, C.v2, C.w]];
function drawBeacon(x, fy, wid, lit, t, scale = 1) {
  x |= 0; fy |= 0; const c = BEACON_C[wid], h = Math.round(46 * scale);
  rect(x - 12, fy - 6, 25, 6, C.ink); rect(x - 11, fy - 5, 23, 4, C.s3); rect(x - 9, fy - 14, 19, 8, C.ink); rect(x - 8, fy - 13, 17, 7, C.s2); rect(x - 8, fy - 13, 3, 7, C.s3);
  rect(x - 5, fy - h, 11, h - 12, C.ink); rect(x - 4, fy - h, 9, h - 12, C.s2); rect(x - 4, fy - h, 2, h - 12, C.s3);
  rect(x - 11, fy - h - 20, 23, 22, C.ink); rect(x - 9, fy - h - 18, 19, 18, lit ? c[0] : C.s1);
  rect(x - 14, fy - h - 24, 29, 5, C.ink); rect(x - 13, fy - h - 23, 27, 3, C.s3); rect(x - 5, fy - h - 30, 11, 7, C.ink); rect(x - 4, fy - h - 29, 9, 6, C.s2);
  if (lit) {
    rect(x - 6, fy - h - 16, 13, 14, c[1]); rect(x - 3, fy - h - 13 - ((t >> 3) % 2), 7, 10, C.w);
    dither(x - 34, fy - h - 52, 69, 60, 255, c[1], 2); dither(x - 20, fy - h - 44, 41, 45, 255, c[2], 3);
    for (let i = 0; i < 3; i++) dither(x - 4 - i * 2, 0, 9 + i * 4, fy - h - 24, 255, c[2], 1);
    if (t % 4 === 0) addP(x + (Math.random() - .5) * 14, fy - h - 30, (Math.random() - .5) * .6, -1 - Math.random(), 50, c[1], -.01);
  } else { rect(x - 5, fy - h - 14, 5, 8, C.s2); }
}
// small map token for Wick
function drawTiny(x, y, t, d, moving) {
  x |= 0; y |= 0; const R = rig(x, y, d), s = moving ? (Math.floor(t / 5) % 2) : 0;
  R.r(-3 + s, -3, 2, 3, C.v1, false).r(1 - s, -3, 2, 3, C.v1, false).r(-3, -8, 6, 5, C.r3).r(-3, -9, 6, 2, C.b3, false);
  R.c(0, -12, 3, C.sk).r(-3, -15, 7, 2, C.v1, false).r(-2, -18, 4, 3, C.v1, false).r(-3, -19, 2, 1, C.gold, false).r(4, -12, 1, 12, C.e3, false).r(3, -15, 3, 3, C.gold, false);
  R.draw(C.ink);
}
function stageGround(wid, y) {
  const Wd = WORLDS[wid]; rect(0, y, W, H - y, C.ink); rect(0, y + 1, W, H, Wd.body[0]);
  for (let x = 0; x < W; x += 2) for (let j = y + 6; j < H; j += 5) if (hash(x, j, wid) > .8) px(x, j, shift(Wd.body[0], -1));
  rect(0, y + 1, W, 3, Wd.cap[1]); rect(0, y + 1, W, 1, Wd.cap[0]); rect(0, y + 4, W, 1, Wd.cap[2]);
}
function sayBox(dlg, t) { // dialogue box with portrait, typed text
  const x = 6, y = 118, w = 308, h = 58; box(x, y, w, h);
  const wh = WHO[dlg.who] || WHO.tale; let tx = x + 10;
  if (wh[1]) { portrait(wh[1], dlg.done ? 'n' : (dlg.mood === 'talk' || !dlg.mood ? 'talk' : dlg.mood), t, x + 8, y + 10); tx = x + 48; if (dlg.mood && dlg.mood !== 'talk' && !dlg.done) { } }
  if (wh[0]) text(wh[0], tx, y + 5, C.gold);
  const lines = wrap(dlg.text, w - (tx - x) - 12); let n = Math.floor(dlg.shown);
  lines.slice(0, 4).forEach((ln, i) => { const k = Math.max(0, Math.min(ln.length, n)); n -= ln.length + 1; text(ln.slice(0, k), tx, y + 17 + i * 10, C.w); });
  if (dlg.done && (t >> 4) % 2) { const bx = x + w - 16, by = y + h - 12; rect(bx, by, 7, 1, C.gold); rect(bx + 1, by + 1, 5, 1, C.gold); rect(bx + 2, by + 2, 3, 1, C.gold); rect(bx + 3, by + 3, 1, 1, C.gold); }
}
