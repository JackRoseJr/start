// Procedural rig sprites: capsule limbs, 3-tone shading from the upper left, 1-px ink outline.
function drawRig(L, outline = C.ink, remap = null) {
  const M = c => remap ? remap[c] : c;
  if (outline !== 255) for (const s of L) {
    if (s.k === 'r') rect(s.x - 1, s.y - 1, s.w + 2, s.h + 2, outline);
    else if (s.k === 'c') circ(s.x, s.y, s.r + 1, outline);
  }
  for (const s of L) {
    if (s.k === 'r') {
      rect(s.x, s.y, s.w, s.h, M(s.c));
      if (s.sh !== false && s.w >= 3 && s.h >= 3) {
        const hi = M(shift(s.c, 1)), lo = M(shift(s.c, -1));
        rect(s.x + s.w - 1, s.y + 1, 1, s.h - 1, lo); rect(s.x + 1, s.y + s.h - 1, s.w - 1, 1, lo);
        rect(s.x, s.y, s.w - 1, 1, hi); rect(s.x, s.y + 1, 1, s.h - 2, hi);
      }
    } else if (s.k === 'c') {
      circ(s.x, s.y, s.r, M(s.c));
      if (s.r >= 3) { px(s.x - 1, s.y - 1, M(shift(s.c, 1))); px(s.x - 2, s.y - 1, M(shift(s.c, 1))); px(s.x + s.r - 1, s.y + 1, M(shift(s.c, -1))); px(s.x + s.r - 1, s.y, M(shift(s.c, -1))); }
    } else if (s.k === 'p') px(s.x, s.y, M(s.c));
  }
}
function rig(cx, fy, d) {
  const L = [], o = {
    L, d,
    r(dx, dy, w, h, c, sh = true) { L.push({ k: 'r', x: d > 0 ? cx + dx : cx - dx - w, y: fy + dy, w, h, c, sh }); return o; },
    c(dx, dy, r, c) { L.push({ k: 'c', x: cx + d * dx, y: fy + dy, r, c }); return o; },
    p(dx, dy, c) { L.push({ k: 'p', x: cx + (d > 0 ? dx : -dx - 1), y: fy + dy, c }); return o; },
    draw(out = C.ink, remap = null) { drawRig(L, out, remap); return o; }
  };
  return o;
}
const FLASH = new Uint8Array(256).fill(C.w); FLASH[255] = 255;
const GREY = (() => { const t = new Uint8Array(256); for (let i = 0; i < 256; i++) t[i] = i; return t; })();

// ───────── hero: Wick the lamplighter ─────────
// st: {d, anim, t, vx, blink, flare}
function drawHero(cx, fy, st, remap = null) {
  const d = st.d || 1, t = st.t || 0, an = st.anim || 'idle', R = rig(Math.round(cx), Math.round(fy), d);
  let bob = 0, lf = 0, lb = 0, lfy = 0, lby = 0, pole = 0, hatB = 0, scarfW = 0, eyeY = 0;
  if (an === 'idle') { bob = (Math.floor(t / 28) % 2) ? 1 : 0; hatB = bob; }
  else if (an === 'run') { const p = t * 0.28, s = Math.sin(p); lf = Math.round(s * 3); lb = -lf; lfy = s > .5 ? -2 : 0; lby = s < -.5 ? -2 : 0; bob = Math.abs(Math.sin(p)) > .7 ? 1 : 0; hatB = 2; scarfW = 1; pole = Math.round(s); }
  else if (an === 'jump') { lf = 2; lb = -2; lfy = -3; lby = -1; bob = -1; hatB = 3; scarfW = 2; pole = -1; }
  else if (an === 'fall') { lf = 1; lb = -1; lfy = -1; lby = -2; bob = 0; hatB = 4; scarfW = 3; pole = 1; }
  else if (an === 'skid') { lf = 3; lb = -1; lfy = 0; bob = 0; hatB = 3; scarfW = 3; pole = 3; }
  else if (an === 'hurt') { lf = -2; lb = 2; bob = 1; hatB = 5; eyeY = 1; pole = 2; }
  else if (an === 'flare') { pole = -6; bob = -1; hatB = 1; lfy = 0; }
  else if (an === 'cheer') { pole = -9; bob = (Math.floor(t / 8) % 2) ? -2 : 0; lfy = bob ? -1 : 0; lby = bob ? -1 : 0; hatB = 2; }
  else if (an === 'sit') { bob = 4; lf = 3; lb = 3; lfy = -1; lby = -1; }
  // back leg, front leg
  R.r(-3 + lb, -5 + lby, 3, 5 - lby, C.v1).r(0 + lf, -5 + lfy, 3, 5 - lfy, C.v2);
  R.r(-3 + lb, -2 + lby, 4, 2, C.e1, false).r(0 + lf, -2 + lfy, 4, 2, C.e1, false);
  // scarf tail behind
  const sw = Math.round(Math.sin(t * 0.2) * (1 + scarfW));
  R.r(-9 - scarfW, -12 + bob + sw, 5 + scarfW, 2, C.b3).r(-12 - scarfW * 2, -12 + bob + sw * 2, 4, 2, C.b2);
  // coat
  R.r(-4, -12 + bob, 8, 8 - bob, C.r3);
  R.r(-4, -6, 8, 2, C.r2, false);
  R.r(-1, -11 + bob, 2, 1, C.r4, false);
  // scarf
  R.r(-4, -13 + bob, 9, 2, C.b3);
  // head
  R.c(1, -17 + bob, 4, C.sk);
  // hat: pointed lamplighter cap bending back with speed
  R.r(-4, -21 + bob, 11, 2, C.v1);
  R.r(-3, -24 + bob, 8, 3, C.v1);
  R.r(-3 - (hatB > 2 ? 1 : 0), -27 + bob + (hatB > 3 ? 1 : 0), 5, 3, C.v1);
  R.r(-5 - hatB, -29 + bob + Math.min(2, hatB), 4, 2, C.v1);
  R.r(-8 - hatB, -29 + bob + Math.min(3, hatB + 1), 3, 3, C.gold, false);
  // face
  const blink = st.blink || (Math.floor(t / 90) % 14 === 0 && an === 'idle');
  if (blink || an === 'hurt') R.r(2, -17 + bob + eyeY, 3, 1, C.ink, false); else R.r(3, -18 + bob, 2, 3, C.ink, false);
  R.p(5, -15 + bob, C.r2);
  // pole + lantern
  const py = pole;
  R.r(6, -22 + py + bob, 2, 22 - py - bob - (an === 'sit' ? 0 : 0), C.e3);
  R.r(4, -28 + py + bob, 6, 6, C.e1, false);
  R.r(5, -27 + py + bob, 4, 4, C.gold, false);
  R.draw(C.ink, remap);
  px(cx + d * 6 + (d > 0 ? 0 : -1) - (d > 0 ? -0 : 0), fy - 26 + py + bob, remap ? remap[C.w] : C.w);
  return { lx: cx + d * 7, ly: fy - 25 + py + bob };
}

function drawMote(x, y, t) {
  x |= 0; y |= 0; const f = Math.floor(t / 3) % 2;
  dither(x - 7, y - 7, 15, 15, 255, C.r5, 3);
  rect(x - 4, y - 1 - f, 3, 1, C.b5); rect(x + 2, y - 1 - f, 3, 1, C.b5); rect(x - 3, y - 2 + f, 1, 1, C.w); rect(x + 3, y - 2 + f, 1, 1, C.w);
  circ(x, y, 2, C.gold); px(x, y, C.w); px(x, y + 3, C.r4);
}

// Elder Ember: old lamplighter, big white beard, tall hat, huge lantern
function drawElder(cx, fy, st, remap = null) {
  const d = st.d || 1, t = st.t || 0, an = st.anim || 'idle', R = rig(Math.round(cx), Math.round(fy), d);
  let bob = (Math.floor(t / 40) % 2), walk = 0, lf = 0, lb = 0, pole = 0;
  if (an === 'walk') { const s = Math.sin(t * 0.18); lf = Math.round(s * 2); lb = -lf; walk = 1; bob = Math.abs(s) > .7 ? 1 : 0; }
  if (an === 'raise') { pole = -8; }
  if (an === 'bow') { bob = 2; }
  R.r(-4 + lb, -6, 3, 6, C.s2).r(1 + lf, -6, 3, 6, C.s2).r(-4 + lb, -2, 4, 2, C.e1, false).r(1 + lf, -2, 4, 2, C.e1, false);
  R.r(-6, -18 + bob, 12, 13, C.b2);
  R.r(-6, -7, 12, 3, C.b1, false);
  R.r(-1, -17 + bob, 2, 11, C.b3, false);
  R.c(1, -23 + bob, 5, C.sk);
  R.r(-4, -22 + bob, 9, 8, C.w);       // beard
  R.r(-2, -15 + bob, 5, 3, C.w);
  R.r(-5, -29 + bob, 12, 3, C.n3); R.r(-4, -33 + bob, 8, 5, C.n3); R.r(-3, -35 + bob, 4, 3, C.n3);
  R.r(-5, -28 + bob, 12, 1, C.gold, false);
  R.r(2, -24 + bob, 3, 2, C.ink, false); R.r(2, -25 + bob, 3, 1, C.w, false);
  R.r(8, -26 + pole, 2, 26 - pole, C.e3);
  R.r(6, -34 + pole, 7, 8, C.e1, false); R.r(7, -33 + pole, 5, 6, C.gold, false);
  R.draw(C.ink, remap);
  px(cx + d * 9, fy - 32 + pole, C.w);
  return { lx: cx + d * 9, ly: fy - 30 + pole };
}

// ───────── enemies ─────────
const SKIN = [
  { b: C.g3, e: C.w, top: 'moss', acc: C.g4, feet: C.e2 },
  { b: C.b3, e: C.w, top: 'crystal', acc: C.b5, feet: C.b2 },
  { b: C.r3, e: C.r5, top: 'horn', acc: C.r4, feet: C.r1 },
  { b: C.s4, e: C.b3, top: 'fluff', acc: C.w, feet: C.s2 },
  { b: C.e4, e: C.r5, top: 'gear', acc: C.e5, feet: C.e2 }
];
function drawWalker(cx, fy, skin, t, d, sq = 0, remap = null) {
  const S = SKIN[skin], R = rig(Math.round(cx), Math.round(fy), d), sw = Math.floor(t / 8) % 2, h = 9 - sq;
  R.r(-5 + sw, -2, 4, 2, S.feet, false).r(1 - sw, -2, 4, 2, S.feet, false);
  R.r(-5, -2 - h, 10, h, S.b); R.r(-6, -2 - h + 2, 12, h - 3, S.b);
  if (S.top === 'moss') { R.r(-5, -5 - h + 1, 4, 3, S.acc); R.r(0, -6 - h + 1, 4, 4, S.acc); R.p(-4, -7 - h + 1, C.g5); }
  else if (S.top === 'crystal') { R.r(-4, -5 - h, 2, 4, S.acc); R.r(0, -7 - h, 2, 6, S.acc); R.r(3, -5 - h, 2, 4, S.acc); }
  else if (S.top === 'horn') { R.r(-5, -5 - h, 2, 4, S.acc); R.r(3, -5 - h, 2, 4, S.acc); R.p(-5, -6 - h, S.acc); R.p(4, -6 - h, S.acc); }
  else if (S.top === 'fluff') { R.c(-3, -3 - h, 3, S.acc); R.c(2, -4 - h, 3, S.acc); }
  else if (S.top === 'gear') { R.r(-1, -6 - h, 3, 4, S.acc); R.r(-3, -5 - h, 7, 2, S.acc); }
  R.r(1, -2 - h + 3, 3, 3, S.e, false); R.p(3, -2 - h + 4, C.ink);
  R.draw(C.ink, remap);
}
function drawBat(cx, cy, skin, t, d, remap = null) {
  const S = SKIN[skin], R = rig(Math.round(cx), Math.round(cy), d), f = Math.floor(t / 5) % 4, up = f < 2;
  const col = skin === 0 ? C.v1 : skin === 2 ? C.r1 : skin === 1 ? C.b2 : skin === 3 ? C.s3 : C.e2;
  R.r(-9, up ? -7 : 0, 6, up ? 5 : 3, col).r(3, up ? -7 : 0, 6, up ? 5 : 3, col);
  R.r(-4, up ? -4 : -2, 3, 3, col).r(2, up ? -4 : -2, 3, 3, col);
  R.c(0, 0, 4, col);
  R.p(-3, -5, col); R.p(3, -5, col); R.r(-3, -6, 1, 2, col, false); R.r(3, -6, 1, 2, col, false);
  R.r(1, -1, 2, 2, S.e === C.w ? C.r4 : S.e, false);
  R.draw(C.ink, remap);
}
function drawIcicle(cx, y, remap = null) {
  const R = rig(Math.round(cx), Math.round(y), 1);
  R.r(-3, 0, 6, 4, C.b4).r(-2, 4, 4, 4, C.b4).r(-1, 8, 2, 4, C.b5);
  R.draw(C.ink, remap);
}
function drawSaw(cx, cy, t, remap = null) {
  cx |= 0; cy |= 0; circ(cx, cy, 9, C.ink); circ(cx, cy, 8, C.s3);
  const n = 8, a0 = t * 0.22;
  for (let i = 0; i < n; i++) { const a = a0 + i * Math.PI * 2 / n; px(cx + Math.round(Math.cos(a) * 8), cy + Math.round(Math.sin(a) * 8), C.w); px(cx + Math.round(Math.cos(a) * 7), cy + Math.round(Math.sin(a) * 7), C.s4); px(cx + Math.round(Math.cos(a + .4) * 9), cy + Math.round(Math.sin(a + .4) * 9), C.ink); }
  circ(cx, cy, 3, C.s2); px(cx, cy, C.w);
  for (let i = 0; i < 4; i++) { const a = -a0 + i * Math.PI / 2; hline(cx, cy, 0, 0); px(cx + Math.round(Math.cos(a) * 5), cy + Math.round(Math.sin(a) * 5), C.s1); }
}
function drawCrusher(x, y, ceilY, t) {
  x |= 0; y |= 0;
  rect(x + 6, ceilY, 4, y - ceilY, C.s2); rect(x + 6, ceilY, 1, y - ceilY, C.s3);
  for (let j = ceilY + 2; j < y; j += 6) rect(x + 5, j, 6, 2, C.s1);
  rect(x - 1, y - 1, 18, 18, C.ink); rect(x, y, 16, 16, C.e3); rect(x, y, 16, 1, C.e4); rect(x, y, 1, 16, C.e4); rect(x + 15, y, 1, 16, C.e2); rect(x, y + 15, 16, 1, C.e2);
  rect(x + 2, y + 2, 2, 2, C.e5); rect(x + 12, y + 2, 2, 2, C.e5); rect(x + 7, y + 4, 2, 6, C.e2);
  for (let i = 0; i < 4; i++) { rect(x + 1 + i * 4, y + 16, 3, 2, C.s4); px(x + 2 + i * 4, y + 18, C.w); }
}
function drawGeyser(x, y, h, t, on) {
  x |= 0; y |= 0; rect(x + 1, y - 3, 14, 3, C.ink); rect(x + 2, y - 4, 12, 4, C.s2); rect(x + 4, y - 4, 8, 1, on ? C.r4 : C.r1);
  if (on === true || on > 0.05) {
    const hh = Math.max(4, Math.round(h * Math.min(1, (on === true ? 1 : on))));
    for (let j = 0; j < hh; j += 2) { const w = 6 + Math.round(Math.sin((t + j) * .3) * 2); const xx = x + 8 - (w >> 1); rect(xx, y - 5 - j, w, 2, (j / 2 + (t >> 2)) % 2 ? C.r4 : C.r3); rect(xx + 1, y - 5 - j, 1, 2, C.r5); }
    for (let i = 0; i < 4; i++) { const yy = y - 6 - ((t * 3 + i * 23) % hh); px(x + 3 + ((i * 5 + t) % 11), yy, C.gold); }
  } else { for (let i = 0; i < 2; i++) px(x + 6 + i * 3, y - 6 - ((t >> 2) + i * 3) % 5, C.s3); }
}

// ───────── items ─────────
function drawSpark(cx, cy, t) {
  const f = Math.floor(t / 6) % 6, w = [5, 4, 2, 1, 2, 4][f]; cx |= 0; cy |= 0;
  rect(cx - (w >> 1) - 1, cy - 3, w + 2, 7, C.ink); rect(cx - (w >> 1), cy - 2, w, 5, C.gold);
  if (w > 2) { px(cx - 1, cy - 1, C.w); px(cx - 1, cy, C.w); }
}
function drawEmber(cx, cy, t, got = false) {
  cx |= 0; cy |= 0; const b = Math.round(Math.sin(t * .09) * 2);
  if (got) { // outline ghost
    for (let j = -5; j <= 5; j += 2) px(cx - 3, cy + j + b, C.n3), px(cx + 3, cy + j + b, C.n3); return;
  }
  dither(cx - 9, cy - 9 + b, 19, 19, 255, C.r4, 2);
  rect(cx - 5, cy - 7 + b, 10, 15, C.ink); rect(cx - 4, cy - 6 + b, 8, 13, C.r3); rect(cx - 3, cy - 8 + b, 4, 3, C.ink); rect(cx - 2, cy - 7 + b, 2, 3, C.r3);
  rect(cx - 3, cy - 3 + b, 6, 9, C.r4); rect(cx - 2, cy - 1 + b, 4, 6, C.gold); rect(cx - 1, cy + b, 2, 3, C.w);
}
function drawLamp(x, fy, lit, t, big = false) {
  x |= 0; fy |= 0; const h = 30;
  rect(x - 2, fy - h, 5, h, C.ink); rect(x - 1, fy - h + 1, 3, h - 1, C.s2); rect(x - 1, fy - h + 1, 1, h - 1, C.s3);
  rect(x - 4, fy - 3, 9, 3, C.ink); rect(x - 3, fy - 3, 7, 2, C.s3);
  rect(x - 5, fy - h - 8, 11, 10, C.ink);
  if (lit) {
    const fl = (t >> 2) % 3;
    dither(x - 14, fy - h - 17, 29, 28, 255, C.r5, 2); dither(x - 9, fy - h - 12, 19, 18, 255, C.gold, 4);
    rect(x - 4, fy - h - 7, 9, 8, C.gold); rect(x - 2, fy - h - 6 - (fl === 1 ? 1 : 0), 5, 6, C.w); px(x - 3, fy - h - 7, C.w);
    rect(x - 6, fy - h - 9, 13, 2, C.ink); rect(x - 5, fy - h - 9, 11, 1, C.s3);
  } else { rect(x - 4, fy - h - 7, 9, 8, C.s1); rect(x - 3, fy - h - 6, 3, 3, C.s2); rect(x - 6, fy - h - 9, 13, 2, C.ink); rect(x - 5, fy - h - 9, 11, 1, C.s2); }
}
function drawSpring(x, fy, comp) {
  x |= 0; fy |= 0; const h = 8 - comp * 3;
  rect(x - 5, fy - 2, 10, 2, C.ink); rect(x - 4, fy - 2, 8, 2, C.s3);
  for (let i = 0; i < 3; i++) { const yy = fy - 3 - Math.round((h - 2) * (i + 1) / 3); rect(x - 4, yy, 8, 2, C.ink); rect(x - 3, yy, 6, 1, i % 2 ? C.r3 : C.r4); }
  rect(x - 6, fy - h - 4, 12, 3, C.ink); rect(x - 5, fy - h - 4, 10, 2, C.r4); rect(x - 5, fy - h - 4, 10, 1, C.r5);
}
function drawGate(x, fy, on, t) {
  x |= 0; fy |= 0;
  for (const dx of [-14, 14]) { rect(x + dx - 3, fy - 44, 7, 44, C.ink); rect(x + dx - 2, fy - 44, 5, 44, C.s2); rect(x + dx - 2, fy - 44, 2, 44, C.s3); rect(x + dx - 4, fy - 4, 9, 4, C.s1); }
  rect(x - 17, fy - 48, 35, 6, C.ink); rect(x - 16, fy - 47, 33, 4, C.s3); rect(x - 16, fy - 47, 33, 1, C.s4);
  rect(x - 1, fy - 42, 3, 7, C.ink); rect(x, fy - 42, 1, 6, C.s3);
  rect(x - 6, fy - 36, 13, 17, C.ink);
  if (on) { dither(x - 20, fy - 50, 41, 40, 255, C.gold, 3); rect(x - 5, fy - 35, 11, 15, C.gold); rect(x - 3, fy - 33 - ((t >> 3) % 2), 7, 11, C.w); }
  else { rect(x - 5, fy - 35, 11, 15, C.s1); rect(x - 3, fy - 33, 4, 5, C.s2); }
  rect(x - 7, fy - 20, 15, 3, C.ink); rect(x - 6, fy - 20, 13, 2, C.s3);
}
function drawShard(cx, cy, t, got) {
  cx |= 0; cy |= 0; const b = Math.round(Math.sin(t * .07) * 2), y = cy + b;
  if (got) { px(cx, y - 5, C.n3); px(cx - 3, y, C.n3); px(cx + 3, y, C.n3); px(cx, y + 5, C.n3); return; }
  for (let j = -5; j <= 5; j++) { const w = 5 - Math.abs(j); for (let i = -w; i <= w; i++) px(cx + i, y + j, Math.abs(i) + Math.abs(j) === 5 ? C.ink : (i - j < -1 ? C.v2 : i - j > 2 ? C.v1 : C.w)); }
  if ((t >> 3) % 4 < 2) { px(cx - 7, y - 1, C.w); px(cx + 7, y + 1, C.w); px(cx, y - 8, C.w); px(cx, y + 8, C.w); }
}
function drawGem(cx, cy, t) {
  cx |= 0; cy |= 0; const b = Math.round(Math.sin(t * .08) * 2), y = cy + b, f = (t >> 3) % 3;
  for (let j = -5; j <= 5; j++) { const w = 4 - Math.floor(Math.abs(j) * .8); for (let i = -w; i <= w; i++) px(cx + i, y + j, Math.abs(i) === w || Math.abs(j) === 5 ? C.ink : (i + j < -2 ? C.w : f === 0 ? C.gold : f === 1 ? C.r4 : C.v2)); }
  if (f === 0) { px(cx - 6, y - 3, C.w); px(cx + 6, y + 2, C.w); px(cx, y - 8, C.w); }
}
function drawOil(cx, cy, t) {
  cx |= 0; cy |= 0; const b = Math.round(Math.sin(t * .06) * 2), y = cy + b;
  rect(cx - 3, y - 6, 7, 11, C.ink); rect(cx - 2, y - 5, 5, 9, C.e4); rect(cx - 2, y - 1, 5, 4, C.gold); rect(cx - 1, y - 8, 3, 3, C.ink); rect(cx, y - 7, 1, 2, C.e2); px(cx - 1, y - 4, C.w);
  if ((t >> 4) % 2) { px(cx - 6, y - 2, C.gold); px(cx + 6, y + 2, C.w); }
}
function drawFlare(cx, cy, r, a) {
  // ring of dithered light: r grows; a = 0..1 life
  cx |= 0; cy |= 0; const lv = Math.round(a * 12);
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
    const dd = Math.sqrt(i * i + j * j); if (dd > r || dd < r - 6) continue;
    const k = (r - dd) / 6; if (bayer(cx + i, cy + j) < lv * (1 - k * .7)) px(cx + i, cy + j, k < .3 ? C.w : C.gold);
  }
}
function drawStar(x, y, t) { const f = (t >> 3) % 4; px(x, y, C.gold); if (f < 2) { px(x - 1, y, C.w); px(x + 1, y, C.w); px(x, y - 1, C.w); px(x, y + 1, C.w); } }

// ───────── bosses (Keepers of the Beacons) ─────────
// st: {t, d, dazed, hurt, charge, shield, mood}
function drawBoss(kind, cx, fy, st) {
  cx = Math.round(cx); fy = Math.round(fy); const t = st.t || 0, d = st.d || 1, R = rig(cx, fy, d);
  const rm = st.hurt && (t >> 1) % 2 ? FLASH : null; let eye = st.dazed ? C.ink : C.r5;
  if (kind === 0) { // Thornback, a moss-shelled beetle
    const sw = st.charge ? Math.floor(t / 3) % 2 : Math.floor(t / 10) % 2;
    R.r(-14, -4, 5, 4, C.e1, false).r(-5 + sw * 2, -4, 5, 4, C.e1, false).r(4 - sw * 2, -4, 5, 4, C.e1, false).r(11, -4, 5, 4, C.e1, false);
    R.r(-17, -20, 34, 17, C.g2); R.r(-14, -25, 28, 7, C.g3); R.r(-9, -28, 18, 5, C.g3);
    for (const sx of [-12, -4, 4, 12]) R.r(sx - 1, -31 + (sx === -4 || sx === 4 ? -1 : 2), 3, 7, C.e3);
    R.r(-12, -22, 24, 2, C.g4, false);
    R.r(10, -17, 11, 12, C.e3); R.r(19, -22, 3, 8, C.e5); R.r(14, -15, 4, 4, C.w, false); R.p(16, -14, C.ink); if (st.dazed) { R.p(15, -14, C.ink); R.p(17, -14, C.ink); }
    if (!st.dazed) R.p(17, -14, C.ink);
    R.draw(C.ink, rm);
  } else if (kind === 1) { // Queen Rime, ice queen
    const fl = Math.round(Math.sin(t * .08) * 2);
    R.r(-9, -34 + fl, 18, 5, C.b4, false);
    R.r(-8, -30 + fl, 16, 10, C.b3); R.r(-11, -21 + fl, 22, 8, C.b2); R.r(-14, -14 + fl, 28, 7, C.b2); R.r(-13, -8 + fl, 26, 5, C.b3);
    R.r(-4, -29 + fl, 8, 11, C.w, false);
    R.c(0, -37 + fl, 5, C.b5);
    R.r(-6, -46 + fl, 3, 6, C.b4); R.r(-1, -49 + fl, 3, 9, C.b4); R.r(4, -46 + fl, 3, 6, C.b4);
    R.r(-3, -38 + fl, 2, 2, eye, false); R.r(2, -38 + fl, 2, 2, eye, false);
    R.r(-17, -26 + fl, 5, 3, C.b4, false); R.r(12, -26 + fl, 5, 3, C.b4, false);
    if (!st.dazed) { dither(cx - 22, fy - 52 + fl, 44, 52, 255, C.b5, 2); }
    R.draw(C.ink, rm);
  } else if (kind === 2) { // Old Basalt, rock mole
    const sq = st.squash || 0;
    R.r(-14, -6, 8, 6, C.s2).r(6, -6, 8, 6, C.s2);
    R.r(-17, -26 + sq, 34, 22 - sq, C.s3); R.r(-12, -32 + sq, 24, 8, C.s3); R.r(-8, -35 + sq, 16, 5, C.s2);
    R.r(-9, -24 + sq, 4, 8, C.r4, false); R.r(5, -28 + sq, 4, 10, C.r4, false); R.r(-2, -18 + sq, 3, 8, C.r3, false);
    R.r(10, -22 + sq, 12, 10, C.s4); R.r(19, -19 + sq, 5, 5, C.r2, false); R.r(13, -26 + sq, 5, 4, eye, false); R.p(14, -25 + sq, C.w);
    R.r(-20, -14 + sq, 7, 10, C.s2); R.r(-22, -6 + sq, 3, 6, C.w, false); R.r(-18, -6 + sq, 3, 6, C.w, false);
    R.r(16, -14 + sq, 7, 10, C.s2); R.r(21, -6 + sq, 3, 6, C.w, false); R.r(17, -6 + sq, 3, 6, C.w, false);
    R.draw(C.ink, rm);
  } else if (kind === 3) { // Heron Gale
    const fl = st.fly ? Math.floor(t / 6) % 2 : 0, wy = fl ? -22 : -6;
    R.r(-4, -10, 2, 10, C.e5, false).r(3, -10, 2, 10, C.e5, false).r(-6, -2, 5, 2, C.e4, false).r(2, -2, 5, 2, C.e4, false);
    R.r(-9, -26, 20, 16, C.w); R.r(-13, -24, 8, 8, C.s4);
    R.r(-26, wy - 4, 20, 12, C.b4); R.r(-34, wy + 2, 10, 8, C.b3); R.r(6, wy + 6, 6, 4, C.b3, false);
    R.r(5, -38, 4, 16, C.w); R.r(6, -44, 7, 8, C.w);
    R.r(12, -42, 14, 2, C.e5, false); R.r(7, -43, 3, 3, st.dazed ? C.ink : C.ink, false); R.r(5, -49, 2, 7, C.ink, false);
    R.draw(C.ink, rm);
  } else { // The Hush
    const k = (t * .05), sh = Math.round(Math.sin(k) * 2);
    if (st.shield) { for (let i = 0; i < 3; i++) ring(cx, fy - 22, 30 + i, C.v2); dither(cx - 32, fy - 54, 64, 64, 255, C.v1, 3); }
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + k * .7, rr = 22 + Math.round(Math.sin(k * 1.3 + i) * 4); R.c(Math.round(Math.cos(a) * rr * 0.9), -22 + Math.round(Math.sin(a) * rr * 0.75), 3, C.n1); }
    R.c(0, -22 + sh, 17, C.n1); R.c(-9, -26 + sh, 10, C.n2);
    R.draw(C.v1, rm); circ(cx, fy - 22 + sh, 15, C.ink); circ(cx - 3, fy - 25 + sh, 9, C.n1);
    const eyes = [[-8, -28], [0, -32], [8, -27], [-4, -20], [5, -17], [-11, -17]];
    eyes.forEach(([ex, ey], i) => { const op = ((t >> 4) + i) % 9 !== 0 && !st.dazed; rect(cx + ex - 1, fy + ey + sh, 4, op ? 3 : 1, st.dazed ? C.s3 : (i % 2 ? C.gold : C.w)); if (op) px(cx + ex + 1, fy + ey + 1 + sh, C.ink); });
    rect(cx - 5, fy - 11 + sh, 11, 1, C.v2); rect(cx - 3, fy - 10 + sh, 7, 1, C.v2);
  }
}
const BOSS_NAME = ['THORNBACK', 'QUEEN RIME', 'OLD BASALT', 'HERON GALE', 'THE HUSH'];

// ───────── portraits 32×32 ─────────
// who: wick elder mote thorn rime basalt gale hush ; mood: n talk sad happy angry
function portrait(who, mood, t, ox, oy) {
  const talk = mood === 'talk' && (t >> 3) % 2, bgc = { wick: C.g1, elder: C.b1, mote: C.n1, thorn: C.g1, rime: C.b1, basalt: C.r1, gale: C.b2, hush: C.ink }[who] || C.n1;
  rect(ox, oy, 32, 32, bgc); dither(ox, oy, 32, 14, 255, shift(bgc, 1), 6);
  const R = (x, y, w, h, c) => rect(ox + x, oy + y, w, h, c), P = (x, y, c) => px(ox + x, oy + y, c);
  const eyes = (ex1, ex2, ey, c = C.ink) => {
    if (mood === 'happy') { R(ex1, ey + 1, 3, 1, c); P(ex1, ey, c); P(ex1 + 2, ey, c); R(ex2, ey + 1, 3, 1, c); P(ex2, ey, c); P(ex2 + 2, ey, c); }
    else if (mood === 'sad') { R(ex1, ey, 3, 2, C.w); P(ex1 + 1, ey + 1, c); P(ex1, ey - 1, c); R(ex2, ey, 3, 2, C.w); P(ex2 + 1, ey + 1, c); P(ex2 + 2, ey - 1, c); }
    else if (mood === 'angry') { R(ex1, ey, 3, 2, C.w); P(ex1 + 1, ey + 1, c); R(ex1, ey - 1, 3, 1, c); R(ex2, ey, 3, 2, C.w); P(ex2 + 1, ey + 1, c); R(ex2, ey - 1, 3, 1, c); }
    else { R(ex1, ey - 1, 3, 4, C.w); R(ex1 + 1, ey, 2, 3, c); R(ex2, ey - 1, 3, 4, C.w); R(ex2 + 1, ey, 2, 3, c); }
  };
  const mouth = (mx, my, w, c = C.ink) => { if (talk) { R(mx, my, w, 3, c); R(mx + 1, my + 1, w - 2, 1, C.r3); } else if (mood === 'sad') { R(mx + 1, my + 1, w - 2, 1, c); P(mx, my + 2, c); P(mx + w - 1, my + 2, c); } else if (mood === 'happy') { R(mx, my, w, 1, c); R(mx + 1, my + 1, w - 2, 1, c); } else if (mood === 'angry') R(mx, my + 1, w, 1, c); else R(mx + 1, my + 1, w - 2, 1, c); };
  if (who === 'wick') {
    R(4, 24, 24, 8, C.r3); R(4, 24, 24, 2, C.b3); R(9, 9, 14, 15, C.sk); R(8, 11, 16, 11, C.sk); R(10, 8, 12, 1, C.sk);
    R(5, 7, 22, 3, C.v1); R(8, 3, 16, 5, C.v1); R(12, 0, 10, 4, C.v1); R(22, 0, 6, 2, C.v2); R(25, 1, 4, 4, C.gold);
    R(8, 10, 2, 5, C.e3); R(22, 10, 2, 5, C.e3);
    eyes(11, 18, 15); R(11, 20, 2, 1, C.r2); R(19, 20, 2, 1, C.r2); mouth(14, 21, 5);
  } else if (who === 'elder') {
    R(3, 25, 26, 7, C.b2); R(10, 6, 12, 14, C.sk); R(6, 14, 20, 15, C.w); R(8, 26, 16, 5, C.w);
    R(5, 4, 22, 3, C.n3); R(8, 0, 16, 5, C.n3); R(5, 6, 22, 1, C.gold);
    R(8, 10, 3, 6, C.w); R(21, 10, 3, 6, C.w); R(10, 11, 5, 2, C.w); R(17, 11, 5, 2, C.w);
    eyes(12, 18, 14); R(15, 17, 3, 2, C.r2); mouth(13, 20, 6, C.s2);
  } else if (who === 'mote') {
    dither(ox, oy, 32, 32, 255, C.r4, 4); circ(ox + 16, oy + 17, 9, C.r4); circ(ox + 16, oy + 17, 7, C.gold); circ(ox + 15, oy + 16, 4, C.w);
    R(3, 9 + ((t >> 3) % 2) * 2, 8, 3, C.b5); R(21, 9 + ((t >> 3) % 2) * 2, 8, 3, C.b5);
    eyes(11, 18, 15); mouth(14, 21, 4, C.r2);
  } else if (who === 'thorn') {
    R(0, 20, 32, 12, C.g2); R(3, 14, 26, 9, C.g3); R(8, 10, 16, 6, C.g3); for (const sx of [5, 13, 21]) R(sx, 4 + (sx === 13 ? 0 : 3), 3, 8, C.e3);
    R(8, 15, 16, 14, C.e3); R(10, 15, 12, 2, C.e4); R(14, 3, 4, 8, C.e5);
    eyes(10, 19, 19, C.ink); mouth(12, 25, 8);
  } else if (who === 'rime') {
    R(2, 24, 28, 8, C.b2); R(8, 8, 16, 18, C.b5); R(7, 12, 18, 12, C.b5); R(6, 8, 3, 18, C.w); R(23, 8, 3, 18, C.w);
    R(7, 6, 3, 8, C.b4); R(14, 2, 4, 10, C.b4); R(22, 6, 3, 8, C.b4); R(8, 12, 16, 2, C.b4);
    eyes(11, 18, 16, C.b2); mouth(14, 22, 5, C.b2);
  } else if (who === 'basalt') {
    R(2, 8, 28, 24, C.s3); R(5, 5, 22, 8, C.s2); R(4, 14, 4, 12, C.r4); R(24, 12, 3, 10, C.r4); R(14, 6, 2, 6, C.r3);
    R(8, 15, 16, 14, C.s4); R(12, 22, 8, 6, C.s2); R(14, 23, 4, 3, C.r2);
    eyes(9, 20, 17, C.r4); mouth(12, 28, 8, C.ink);
  } else if (who === 'gale') {
    R(4, 24, 24, 8, C.w); R(12, 4, 8, 22, C.w); R(18, 8, 13, 4, C.e5); R(14, 3, 4, 4, C.w); R(20, 5, 2, 2, C.ink); R(10, 0, 2, 8, C.ink);
    R(0, 18, 8, 14, C.b4); if (mood === 'sad') R(21, 10, 8, 2, C.e4);
  } else if (who === 'hush') {
    dither(ox, oy, 32, 32, 255, C.n2, 5); circ(ox + 16, oy + 17, 13, C.ink); circ(ox + 14, oy + 15, 8, C.n1);
    for (const [ex, ey] of [[8, 12], [15, 8], [22, 13], [11, 20], [19, 19]]) { R(ex, ey, 4, 3, (ex + ey) % 2 ? C.w : C.gold); P(ex + 1, ey + 1, C.ink); }
    if (mood === 'sad') R(13, 25, 6, 1, C.v2);
  }
  rect(ox, oy, 32, 1, C.ink); rect(ox, oy + 31, 32, 1, C.ink); rect(ox, oy, 1, 32, C.ink); rect(ox + 31, oy, 1, 32, C.ink);
}
const WHO = { wick: ['WICK', 'wick', 0], elder: ['ELDER EMBER', 'elder', 2], mote: ['MOTE', 'mote', 6], thorn: ['THORNBACK', 'thorn', -3], rime: ['QUEEN RIME', 'rime', 4], basalt: ['OLD BASALT', 'basalt', -5], gale: ['HERON GALE', 'gale', 8], hush: ['THE HUSH', 'hush', -8], tale: ['', null, 0] };
