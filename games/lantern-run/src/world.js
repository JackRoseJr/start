// World data, tile painters, parallax backgrounds, overworld maps.
const TS = 16, ROWS = 12;
const K = { AIR: 0, GROUND: 1, ONEWAY: 2, SPIKE: 3, LAVA: 4, CRUMBLE: 5, ICE: 6, CONV_R: 7, BLOCK: 8, CONV_L: 9, MUD: 10 };
const hash = (a, b, c = 0) => { let h = (a * 374761393 + b * 668265263 + c * 1442695041) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

const WORLDS = [
  { id: 0, name: 'MOSSGLEN MEADOWS', short: 'MOSSGLEN', beacon: 'GREEN BEACON', keeper: 'thorn', music: 'w1', walker: 0, bat: 0,
    cap: [C.g4, C.g3, C.g2], body: [C.e3, C.e2, C.e1], speck: C.e4, ow: [C.e4, C.e3, C.e2], spike: [C.g1, C.g3], dark: false,
    nodes: [[46, 128], [108, 100], [176, 126], [262, 66]], path: [[46, 128], [70, 118], [90, 104], [108, 100], [130, 112], [152, 130], [176, 126], [202, 106], [226, 92], [248, 74], [262, 66]], pathIdx: [0, 3, 6, 10],
    levels: ['DAWN PATH', 'MUSHROOM HOLLOW', 'RICKETY BRIDGES', "THORNBACK'S THICKET"] },
  { id: 1, name: 'FROSTMARCH PEAKS', short: 'FROSTMARCH', beacon: 'BLUE BEACON', keeper: 'rime', music: 'w2', walker: 1, bat: 1,
    cap: [C.w, C.b5, C.b4], body: [C.s2, C.s1, C.n3], speck: C.b3, ow: [C.b4, C.b3, C.b2], spike: [C.b5, C.b3], dark: false,
    nodes: [[40, 60], [120, 132], [200, 80], [272, 128]], path: [[40, 60], [62, 80], [88, 110], [120, 132], [146, 120], [170, 98], [200, 80], [226, 90], [246, 112], [272, 128]], pathIdx: [0, 3, 6, 9],
    levels: ['SNOWDRIFT TRAIL', 'GLASS LAKE', 'ICICLE GORGE', "QUEEN RIME'S HALL"] },
  { id: 2, name: 'CINDER CAVERNS', short: 'CINDER', beacon: 'RED BEACON', keeper: 'basalt', music: 'w3', walker: 2, bat: 2,
    cap: [C.s4, C.s3, C.s2], body: [C.s2, C.s1, C.n2], speck: C.r3, ow: [C.s3, C.s2, C.s1], spike: [C.s1, C.r3], dark: true,
    nodes: [[50, 70], [124, 120], [196, 62], [270, 110]], path: [[50, 70], [78, 92], [102, 114], [124, 120], [150, 100], [172, 76], [196, 62], [226, 74], [250, 94], [270, 110]], pathIdx: [0, 3, 6, 9],
    levels: ['EMBER STAIR', 'DARK TUNNELS', 'GEYSER GALLERY', "OLD BASALT'S DEEP"] },
  { id: 3, name: 'SKYREACH ISLES', short: 'SKYREACH', beacon: 'WHITE BEACON', keeper: 'gale', music: 'w4', walker: 3, bat: 3,
    cap: [C.g4, C.g3, C.s3], body: [C.s3, C.s2, C.s1], speck: C.s4, ow: [C.w, C.s4, C.s3], spike: [C.s4, C.s2], dark: false,
    nodes: [[44, 130], [118, 88], [196, 120], [262, 56]], path: [[44, 130], [70, 112], [96, 98], [118, 88], [150, 104], [176, 118], [196, 120], [222, 96], [244, 74], [262, 56]], pathIdx: [0, 3, 6, 9],
    levels: ['CLOUDSTEP', 'WINDWARD', 'CRUMBLING ISLES', "GALE'S ROOST"] },
  { id: 4, name: 'THE HOLLOW CLOCKWORKS', short: 'CLOCKWORKS', beacon: 'VIOLET BEACON', keeper: 'hush', music: 'w5', walker: 4, bat: 4,
    cap: [C.e5, C.e4, C.e3], body: [C.e3, C.e2, C.e1], speck: C.e5, ow: [C.e4, C.e3, C.e2], spike: [C.s4, C.s2], dark: false,
    nodes: [[44, 62], [118, 120], [198, 70], [268, 116]], path: [[44, 62], [66, 84], [94, 106], [118, 120], [146, 104], [174, 84], [198, 70], [226, 84], [248, 102], [268, 116]], pathIdx: [0, 3, 6, 9],
    levels: ['GEARWORKS GATE', 'CONVEYOR HALL', 'CRUSHER ROW', 'THE HUSH'] }
];
const LEVELS = []; for (const w of WORLDS) for (let i = 0; i < 4; i++) LEVELS.push({ w: w.id, i, id: w.id * 4 + i, name: w.levels[i], boss: i === 3 });

// ───────── tile painters (into the static tile buffer) ─────────
function paintTile(b, tx, ty, kind, g, wid) {
  const W = WORLDS[wid], x = tx * TS, y = ty * TS, at = (dx, dy) => (tx + dx < 0 || tx + dx >= g.cols || ty + dy < 0) ? K.GROUND : (ty + dy >= ROWS ? K.GROUND : g.t[(ty + dy) * g.cols + tx + dx]);
  const sol = k => k === K.GROUND || k === K.ICE || k === K.BLOCK || k === K.CRUMBLE || k === K.CONV_R || k === K.CONV_L || k === K.MUD;
  setTarget(b);
  if (kind === K.MUD) {
    const eT = !sol(at(0, -1)), body = wid === 1 ? C.b4 : wid === 2 ? C.s2 : C.e2;
    rect(x, y, TS, TS, body); for (let i = 0; i < 5; i++) { const hx = Math.floor(hash(tx, ty, i) * 14) + 1, hy = Math.floor(hash(tx, ty, i + 5) * 14) + 1; px(x + hx, y + hy, shift(body, i % 2 ? 1 : -1)); }
    if (eT) { const cp = wid === 1 ? [C.w, C.b5, C.b4] : wid === 2 ? [C.s4, C.s3, C.s2] : [C.e4, C.e3, C.e2]; rect(x, y, TS, 5, cp[1]); rect(x, y, TS, 1, cp[0]); rect(x, y + 5, TS, 1, cp[2]); for (let i = 0; i < 3; i++) { const bx = x + 2 + Math.floor(hash(tx, ty, 20 + i) * 11); circ(bx, y + 3, 1, cp[0]); px(bx, y + 3, cp[2]); } for (let i = 1; i < TS; i += 3) px(x + i, y + 6, cp[2]); }
    return;
  }
  if (kind === K.GROUND || kind === K.ICE) {
    const eT = !sol(at(0, -1)), eL = !sol(at(-1, 0)), eR = !sol(at(1, 0));
    let depth = 0; for (let j = 1; j < 6 && sol(at(0, -j)); j++) depth++;
    const body = W.body[Math.min(2, depth >> 1)];
    rect(x, y, TS, TS, body);
    for (let i = 0; i < 4; i++) { const hx = Math.floor(hash(tx, ty, i) * 14) + 1, hy = Math.floor(hash(tx, ty, i + 9) * 14) + 1; px(x + hx, y + hy, i % 2 ? shift(body, 1) : shift(body, -1)); if (i < 2) px(x + hx + 1, y + hy, shift(body, -1)); }
    if (wid === 4) { hline(x, y + 7, TS, shift(body, -1)); vline(x + (ty % 2 ? 4 : 11), y, 8, shift(body, -1)); vline(x + (ty % 2 ? 11 : 4), y + 8, 8, shift(body, -1)); px(x + 2, y + 2, W.speck); px(x + 13, y + 2, W.speck); }
    else if (wid === 1 || kind === K.ICE) { if (hash(tx, ty, 3) > .5) { px(x + 3, y + 4, C.b4); px(x + 4, y + 5, C.b3); px(x + 5, y + 6, C.b4); } }
    else if (wid === 2) { if (hash(tx, ty, 5) > .55) { vline(x + 5, y + 2, 5, C.r3); px(x + 6, y + 7, C.r4); px(x + 5, y + 8, C.r2); } hline(x, y + 8, 6, shift(body, -1)); }
    else if (wid === 3) { hline(x + 2, y + 9, 10, shift(body, -1)); }
    else { if (depth > 0 && hash(tx, ty, 6) > .6) { rect(x + 4, y + 5, 3, 2, shift(body, 1)); px(x + 4, y + 7, shift(body, -1)); } }
    if (eT) {
      const cp = kind === K.ICE ? [C.b5, C.b4, C.b3] : W.cap;
      rect(x, y, TS, 3, cp[1]); rect(x, y, TS, 1, cp[0]); rect(x, y + 3, TS, 1, cp[2]);
      for (let i = 0; i < TS; i++) { const hh = hash(tx * 16 + i, ty, 11); if (hh > .62) { px(x + i, y + 4, cp[2]); if (hh > .8) px(x + i, y + 5, cp[2]); } if (wid === 0 && hh < .2) px(x + i, y - 1, cp[1]); }
      if (wid === 2) { for (let i = 0; i < TS; i += 5) px(x + i + 1, y + 3, C.r3); }
      if (wid === 4) { rect(x, y, TS, 4, C.e4); rect(x, y, TS, 1, C.e5); rect(x, y + 3, TS, 1, C.e3); px(x + 2, y + 2, C.e2); px(x + 13, y + 2, C.e2); }
      hline(x, y - (wid === 0 ? 0 : 0), 0, 0);
    }
    if (eL) vline(x, y, TS, C.ink); if (eR) vline(x + TS - 1, y, TS, C.ink);
    if (eT) { if (!eL) px(x, y, shift(W.cap[0], 0)); }
    if (!eT && depth === 0) { }
    if (at(0, 1) === K.AIR && ty < ROWS - 1) { hline(x, y + TS - 1, TS, C.ink); for (let i = 0; i < 3; i++) { const hx = Math.floor(hash(tx, ty, 20 + i) * 14) + 1; if (wid === 1 || wid === 3) { px(x + hx, y + TS, body); px(x + hx, y + TS + 1, shift(body, -1)); } } }
  } else if (kind === K.ONEWAY) {
    const eL = at(-1, 0) !== K.ONEWAY, eR = at(1, 0) !== K.ONEWAY, c = W.ow;
    rect(x, y, TS, 5, C.ink); rect(x + (eL ? 1 : 0), y + 1, TS - (eL ? 1 : 0) - (eR ? 1 : 0), 3, c[1]); rect(x + (eL ? 1 : 0), y + 1, TS - (eL ? 1 : 0) - (eR ? 1 : 0), 1, c[0]); rect(x + (eL ? 1 : 0), y + 3, TS - (eL ? 1 : 0) - (eR ? 1 : 0), 1, c[2]);
    if (wid === 3) { rect(x, y, TS, 5, 255); circ(x + 4, y + 2, 3, C.ink); circ(x + 12, y + 2, 3, C.ink); rect(x, y + 1, TS, 3, C.ink); circ(x + 4, y + 2, 2, C.w); circ(x + 12, y + 2, 2, C.w); rect(x, y + 1, TS, 3, C.w); rect(x, y + 3, TS, 1, C.b5); }
    else if (hash(tx, ty, 2) > .5) px(x + 8, y + 2, c[2]);
    if (eL) { px(x + 1, y + 5, C.ink); px(x + 1, y + 6, c[2]); } if (eR) { px(x + 14, y + 5, C.ink); px(x + 14, y + 6, c[2]); }
  } else if (kind === K.SPIKE) {
    const c = W.spike;
    for (let s = 0; s < 2; s++) { const sx = x + s * 8; for (let j = 0; j < 9; j++) { const w = Math.max(1, Math.round((j + 1) * 0.9)); const xx = sx + 4 - (w >> 1); rect(xx - 1, y + 16 - 9 + j, w + 2, 1, C.ink); } }
    for (let s = 0; s < 2; s++) { const sx = x + s * 8; for (let j = 0; j < 9; j++) { const w = Math.max(1, Math.round((j + 1) * 0.9)); const xx = sx + 4 - (w >> 1); rect(xx, y + 16 - 9 + j, w, 1, c[1]); px(xx, y + 16 - 9 + j, c[0]); } }
  } else if (kind === K.BLOCK) {
    const eT = !sol(at(0, -1));
    rect(x, y, TS, TS, C.ink); rect(x + 1, y + 1, 14, 14, C.e3); rect(x + 1, y + 1, 14, 1, C.e4); rect(x + 1, y + 1, 1, 14, C.e4); rect(x + 14, y + 1, 1, 14, C.e2); rect(x + 1, y + 14, 14, 1, C.e2);
    rect(x + 3, y + 3, 2, 2, C.e5); rect(x + 11, y + 3, 2, 2, C.e5); rect(x + 3, y + 11, 2, 2, C.e2); rect(x + 11, y + 11, 2, 2, C.e2); rect(x + 6, y + 6, 4, 4, C.e2); rect(x + 7, y + 7, 2, 2, C.e4);
  }
  setTarget(null);
}
// animated tiles, drawn every frame for visible columns
function drawDynTile(kind, sx, sy, tx, ty, t, wid, st = 0) {
  if (kind === K.LAVA) {
    const top = ty === 0 || true;
    for (let i = 0; i < TS; i++) { const wv = Math.round(Math.sin((sx + i) * 0.28 + t * 0.07) * 1.2); const h = TS; hline(sx + i, sy + 2 + wv, 1, C.r4); }
    rect(sx, sy + 3, TS, TS - 3, C.r3); for (let i = 0; i < 5; i++) { const px_ = (sx + ((i * 37 + (t >> 1) + tx * 11) % TS)) | 0; px(px_, sy + 5 + (i * 5) % 10, C.r4); }
    for (let i = 0; i < TS; i += 3) px(sx + i + (t >> 3) % 3, sy + 2 + Math.round(Math.sin((sx + i) * 0.28 + t * 0.07) * 1.2), C.gold);
    dither(sx, sy + 8, TS, 8, 255, C.r2, 6);
    rect(sx, sy + 13, TS, 3, C.r2);
  } else if (kind === K.CRUMBLE) {
    const ox = st > 0 ? ((t >> 1) % 2 ? 1 : -1) : 0, y = sy + (st > 20 ? (st - 20) * 2 : 0);
    if (wid === 3) { rect(sx + ox, y + 2, TS, 11, C.ink); rect(sx + 1 + ox, y + 3, 14, 9, C.w); rect(sx + 1 + ox, y + 9, 14, 3, C.b5); rect(sx + 3 + ox, y + 6, 4, 1, C.b5); px(sx + 12 + ox, y + 5, C.b5); }
    else { rect(sx + ox, y, TS, TS, C.ink); rect(sx + 1 + ox, y + 1, 14, 14, C.s3); rect(sx + 1 + ox, y + 1, 14, 2, C.s4); rect(sx + 1 + ox, y + 13, 14, 2, C.s2); vline(sx + 5 + ox, y + 3, 6, C.s2); hline(sx + 5 + ox, y + 8, 6, C.s2); vline(sx + 10 + ox, y + 8, 5, C.s2); }
  } else if (kind === K.CONV_R || kind === K.CONV_L) {
    const dir = kind === K.CONV_R ? 1 : -1;
    rect(sx, sy, TS, TS, C.ink); rect(sx, sy + 1, TS, 14, C.e2); rect(sx, sy + 1, TS, 3, C.s2); rect(sx, sy + 1, TS, 1, C.s3);
    for (let i = 0; i < 4; i++) { const ax = sx + ((i * 4 + dir * (t >> 1)) % 16 + 16) % 16; rect(ax, sy + 2, 2, 1, C.e5); px(ax + (dir > 0 ? 2 : -1), sy + 2, C.e5); }
    rect(sx + 2, sy + 8, 12, 5, C.e1); circ(sx + 8, sy + 10, 3, C.e3); px(sx + 8, sy + 10, C.e5);
    px(sx + 8 + Math.round(Math.cos(t * .15 * dir) * 2), sy + 10 + Math.round(Math.sin(t * .15 * dir) * 2), C.e5);
  }
}

// ───────── backgrounds ─────────
function ridge(b, base, amp, seed, fill, rim, peaky = 0, rimH = 2) {
  setTarget(b); const r = rngS(seed), ph = [r() * 6.28, r() * 6.28, r() * 6.28], hy = new Int16Array(b.w), k = [2, 5, 11];
  for (let x = 0; x < b.w; x++) {
    let h = 0; for (let i = 0; i < 3; i++) { const s = Math.sin(2 * Math.PI * k[i] * x / b.w + ph[i]); h += (peaky ? Math.pow(Math.abs(s), .7) : (s + 1) / 2) * amp / Math.pow(2, i); }
    const y = Math.round(base - h); hy[x] = y; rect(x, y, 1, b.h - y, fill); if (rim !== 255) rect(x, y, 1, rimH, rim);
    if (rim !== 255 && bayer(x, y + rimH) < 7) px(x, y + rimH, rim);
  }
  setTarget(null); return hy;
}
function trees(b, hy, seed, step, cols, kind) {
  setTarget(b); const r = rngS(seed);
  for (let x = 4; x < b.w - 4; x += step + Math.floor(r() * step)) {
    const y = hy[x] + 2;
    if (kind === 'pine') { const h = 14 + Math.floor(r() * 12); for (let j = 0; j < h; j += 3) { const w = 2 + Math.round(j * .55); rect(x - (w >> 1) - 0, y - h + j, w, 3, cols[0]); if (j % 6 === 0) rect(x - (w >> 1), y - h + j, w, 1, cols[1]); } rect(x, y - 2, 2, 3, cols[2] || cols[0]); }
    else if (kind === 'round') { const rr = 5 + Math.floor(r() * 4); rect(x, y - rr, 2, rr + 1, C.e1); circ(x + 1, y - rr - 3, rr, cols[0]); circ(x - 1, y - rr - 5, rr - 2, cols[1]); }
    else if (kind === 'stalag') { const h = 8 + Math.floor(r() * 18); for (let j = 0; j < h; j++) { const w = Math.max(1, Math.round((h - j) * .3)); rect(x - w, y - j, w * 2, 1, cols[0]); } }
    else if (kind === 'stalac') { const h = 8 + Math.floor(r() * 22), yy = hy[x]; for (let j = 0; j < h; j++) { const w = Math.max(1, Math.round((h - j) * .28)); rect(x - w, yy + j, w * 2, 1, cols[0]); if (j < 2) rect(x - w, yy + j, w * 2, 1, cols[1]); } }
    else if (kind === 'crystal') { const h = 8 + Math.floor(r() * 10); for (let i = -1; i <= 1; i++) { const hh = h - Math.abs(i) * 4; rect(x + i * 3, y - hh, 3, hh, cols[0]); rect(x + i * 3, y - hh, 1, hh, cols[1]); px(x + i * 3 + 1, y - hh - 1, cols[1]); } }
  }
  setTarget(null);
}
function gearShape(cx, cy, r, teeth, col, hub, a0 = 0) {
  circ(cx, cy, r, col);
  for (let i = 0; i < teeth; i++) { const a = a0 + i * Math.PI * 2 / teeth; rect(cx + Math.round(Math.cos(a) * (r + 1)) - 1, cy + Math.round(Math.sin(a) * (r + 1)) - 1, 3, 3, col); }
  circ(cx, cy, Math.max(2, r - 4), hub); circ(cx, cy, 2, col);
}
const BGS = {};
function makeBG(wid) {
  if (BGS[wid]) return BGS[wid]; const L = { sky: newBuf(320, 180, 0), layers: [] };
  setTarget(L.sky);
  if (wid === 0) { gradient(0, 0, 320, 180, [C.b2, C.b3, C.b3, C.b4, C.b4, C.b5, C.sk, C.sk]); dither(210, 60, 60, 60, 255, C.sk, 3); circ(240, 96, 15, C.r5); circ(240, 96, 12, C.gold); circ(238, 93, 6, C.w); }
  else if (wid === 1) { gradient(0, 0, 320, 180, [C.n2, C.n3, C.b1, C.b2, C.b3, C.b4, C.b5]); for (let i = 0; i < 40; i++) { const r = hash(i, 1); px(Math.floor(r * 320), Math.floor(hash(i, 2) * 80), i % 3 ? C.b5 : C.w); } circ(60, 40, 9, C.b5); circ(64, 37, 8, C.n3); }
  else if (wid === 2) { gradient(0, 0, 320, 180, [C.ink, C.ink, C.n1, C.n1, C.r1, C.r1, C.r2]); dither(0, 120, 320, 60, 255, C.r2, 6); }
  else if (wid === 3) { gradient(0, 0, 320, 180, [C.b2, C.b3, C.b3, C.b4, C.b4, C.b5, C.b5, C.w]); circ(70, 50, 12, C.gold); circ(68, 48, 5, C.w); }
  else { rect(0, 0, 320, 180, C.e1); for (let j = 0; j < 180; j += 12) for (let i = 0; i < 320; i += 20) { const off = (j / 12) % 2 ? 10 : 0; rect(i + off, j, 19, 11, C.e1); hline(i + off, j + 11, 20, C.ink); vline(i + off + 19, j, 12, C.ink); if (hash(i, j) > .85) rect(i + off + 2, j + 2, 15, 7, C.e2); } dither(0, 0, 320, 180, 255, C.ink, 5); }
  setTarget(null);
  const mk = (h = 180) => newBuf(512, h, 255);
  if (wid === 0) {
    const f = mk(), hy = ridge(f, 118, 34, 3, C.b3, C.b4, 0, 2); const m = mk(); const hy2 = ridge(m, 138, 22, 7, C.g2, C.g3, 0, 2); trees(m, hy2, 9, 22, [C.g1, C.g2], 'round');
    const n = mk(); const hy3 = ridge(n, 160, 14, 12, C.g1, C.g2, 0, 1);
    L.layers = [{ b: f, f: .08, y: 0 }, { b: m, f: .22, y: 0 }, { b: n, f: .45, y: 6 }];
  } else if (wid === 1) {
    const f = mk(), hy = ridge(f, 120, 70, 4, C.b2, C.b3, 1, 2); setTarget(f); for (let x = 0; x < 512; x++) { if (hy[x] < 80) { rect(x, hy[x], 1, 4, C.w); } else if (hy[x] < 96) rect(x, hy[x], 1, 2, C.b5); } setTarget(null);
    const m = mk(), hy2 = ridge(m, 146, 20, 6, C.n3, C.b2, 0, 1); trees(m, hy2, 5, 10, [C.g1, C.w, C.e1], 'pine');
    const n = mk(), hy3 = ridge(n, 166, 12, 8, C.n2, C.n3, 0, 1); trees(n, hy3, 8, 16, [C.n1, C.b3, C.e1], 'pine');
    L.layers = [{ b: f, f: .08, y: 0 }, { b: m, f: .25, y: 0 }, { b: n, f: .5, y: 4 }];
  } else if (wid === 2) {
    const f = mk(), hy = ridge(f, 150, 36, 14, C.n2, C.n3, 1, 2); trees(f, hy, 2, 14, [C.n2, C.n3], 'stalag');
    const c = mk(); setTarget(c); const rr = rngS(33); for (let x = 0; x < 512; x += 20 + Math.floor(rr() * 30)) { const h = 14 + Math.floor(rr() * 30), w = 10 + Math.floor(rr() * 14); for (let j = 0; j < h; j++) { const ww = Math.max(1, Math.round(w * (1 - j / h) * .6)); rect(x - ww, j, ww * 2, 1, j > h - 4 ? C.s3 : C.n2); } } setTarget(null);
    const m = mk(), hy2 = ridge(m, 168, 18, 15, C.n1, C.n2, 0, 1); trees(m, hy2, 4, 36, [C.v1, C.v2], 'crystal'); trees(m, hy2, 5, 52, [C.r3, C.r4], 'crystal');
    L.layers = [{ b: f, f: .1, y: 0 }, { b: c, f: .2, y: 0 }, { b: m, f: .4, y: 0 }];
  } else if (wid === 3) {
    const f = mk(); setTarget(f); const rr = rngS(21); for (let i = 0; i < 6; i++) { const x = 40 + i * 80 + Math.floor(rr() * 20), y = 70 + Math.floor(rr() * 60), w = 20 + Math.floor(rr() * 20); for (let j = 0; j < 10; j++) rect(x - Math.round(w * (1 - j / 14)), y + j, Math.round(w * (1 - j / 14)) * 2, 1, j < 3 ? C.g3 : C.b3); rect(x - w + 4, y - 2, w * 2 - 8, 3, C.g3); } setTarget(null);
    const m = mk(); setTarget(m); for (let i = 0; i < 8; i++) { const x = i * 64 + Math.floor(rr() * 20), y = 120 + Math.floor(rr() * 50), w = 18 + Math.floor(rr() * 20); circ(x, y, w >> 1, C.w); circ(x + w * .5, y + 3, (w >> 1) - 2, C.w); circ(x - w * .4, y + 4, (w >> 1) - 3, C.w); rect(x - w * .7, y + 5, w * 1.5, w * .3, C.w); dither(x - w * .7, y + 4, w * 1.5, w * .4, 255, C.b5, 6); } setTarget(null);
    L.layers = [{ b: f, f: .08, y: 0 }, { b: m, f: .22, y: 6 }];
  } else {
    const f = mk(); setTarget(f); const rr = rngS(5);
    for (let i = 0; i < 6; i++) { const x = i * 90 + 20, y = 40 + Math.floor(rr() * 100), r = 16 + Math.floor(rr() * 18); gearShape(x, y, r, 10, C.e1, C.ink, i); gearShape(x, y, r, 10, C.e2, C.e1, i); circ(x, y, r - 5, C.e1); circ(x, y, 3, C.e3); }
    setTarget(null); const m = mk(); setTarget(m); for (let j = 0; j < 3; j++) { const y = 20 + j * 56 + (j % 2) * 10; rect(0, y, 512, 7, C.ink); rect(0, y + 1, 512, 5, C.s2); rect(0, y + 1, 512, 1, C.s3); rect(0, y + 5, 512, 1, C.s1); for (let x = 0; x < 512; x += 64) { rect(x + 30, y - 2, 6, 11, C.ink); rect(x + 31, y - 1, 4, 9, C.s3); } }
    for (let i = 0; i < 6; i++) { const x = 30 + i * 85, y = 24 + (i % 3) * 50; rect(x, y, 8, 8, C.ink); rect(x + 1, y + 1, 6, 6, i % 2 ? C.v2 : C.v1); px(x + 2, y + 2, C.w); }
    setTarget(null);
    L.layers = [{ b: f, f: .1, y: 0 }, { b: m, f: .3, y: 0 }];
  }
  return BGS[wid] = L;
}
function drawBG(wid, camx, camy, t) {
  const L = makeBG(wid); blit(L.sky, 0, 0);
  for (const l of L.layers) {
    const ox = -Math.floor((camx * l.f) % 512), oy = Math.round(-camy * l.f * .4) + l.y;
    blit(l.b, ox, oy); blit(l.b, ox + 512, oy); if (ox > 0) blit(l.b, ox - 512, oy);
  }
  if (wid === 0 || wid === 3) { // slow clouds
    for (let i = 0; i < 5; i++) { const cx = ((i * 97 + t * (0.05 + i * .01) - camx * 0.12) % 420 + 420) % 420 - 50, cy = 18 + (i * 29) % 70; for (const [dx, dy, r] of [[0, 0, 6], [8, 2, 7], [17, 3, 5], [-7, 4, 5]]) circ(cx + dx, cy + dy, r, wid === 3 ? C.w : C.b5); rect(cx - 12, cy + 5, 34, 5, wid === 3 ? C.w : C.b5); dither(cx - 12, cy + 5, 34, 5, 255, C.b4, 6); }
  }
  if (wid === 4) { for (let i = 0; i < 3; i++) { const gx = ((i * 140 + 40 - camx * 0.18) % 420 + 420) % 420 - 50, gy = 50 + (i * 47) % 90; gearShape(Math.round(gx), gy, 12, 8, C.e2, C.e1, t * 0.03 * (i % 2 ? 1 : -1) + i); } }
  if (wid === 1) { for (let i = 0; i < 46; i++) { const sx = ((hash(i, 3) * 340 + t * (0.4 + hash(i, 4) * .5) * 0.6 + Math.sin(t * .02 + i) * 6 - camx * .3) % 340 + 340) % 340 - 10, sy = ((hash(i, 5) * 200 + t * (0.5 + hash(i, 6) * .7)) % 200) - 10; px(sx, sy, i % 4 ? C.w : C.b5); } }
  if (wid === 2) { for (let i = 0; i < 24; i++) { const sx = ((hash(i, 3) * 330 - camx * .5 + Math.sin(t * .03 + i) * 8) % 330 + 330) % 330 - 5, sy = 180 - ((hash(i, 5) * 200 + t * (0.3 + hash(i, 6) * .6)) % 200); px(sx, sy, i % 3 ? C.r4 : C.gold); } }
}

// ───────── overworld maps ─────────
const MAPS = {};
function paintWorldMap(wid) {
  if (MAPS[wid]) return MAPS[wid]; const W = WORLDS[wid], b = newBuf(320, 180, 0), r = rngS(500 + wid); setTarget(b);
  const base = [[C.g3, C.g4, C.g2], [C.b5, C.w, C.b4], [C.s1, C.s2, C.n2], [C.b4, C.b5, C.b3], [C.e2, C.e3, C.e1]][wid];
  rect(0, 0, 320, 180, base[0]); for (let j = 0; j < 180; j += 2) for (let i = 0; i < 320; i += 2) { const h = hash(i, j, wid); if (h > .86) px(i, j, base[1]); else if (h < .1) px(i, j, base[2]); }
  const deco = (x, y) => { const k = r();
    if (wid === 0) { if (k < .55) { circ(x, y - 4, 6, C.g1); circ(x - 1, y - 6, 5, C.g2); circ(x - 2, y - 8, 2, C.g3); rect(x - 1, y, 3, 3, C.e1); } else if (k < .8) { px(x, y, C.r3); px(x + 3, y + 2, C.gold); px(x - 3, y + 1, C.v2); } else { circ(x, y, 3, C.s3); px(x - 1, y - 1, C.s4); } }
    else if (wid === 1) { if (k < .6) { for (let j = 0; j < 14; j += 3) rect(x - 1 - (j >> 1) + 5, y - 14 + j, 3 + j, 3, j % 6 ? C.g1 : C.w); rect(x, y, 2, 3, C.e1); } else { circ(x, y, 4, C.w); dither(x - 4, y, 9, 4, 255, C.b4, 6); } }
    else if (wid === 2) { if (k < .5) { rect(x, y - 8, 3, 10, C.v1); rect(x + 3, y - 5, 3, 7, C.v2); px(x, y - 9, C.v2); } else if (k < .8) { circ(x, y, 4, C.n3); circ(x - 1, y - 1, 2, C.s2); } else { rect(x, y, 6, 2, C.r3); px(x + 1, y, C.r4); } }
    else if (wid === 4) { if (k < .5) { gearShape(x, y, 6, 6, C.e3, C.e1, k * 5); } else { rect(x, y, 10, 3, C.s2); rect(x, y, 10, 1, C.s3); } } };
  if (wid === 1) { circ(210, 150, 28, C.b4); circ(206, 148, 22, C.b3); dither(180, 140, 60, 30, 255, C.b5, 6); for (let i = 0; i < 6; i++) hline(190 + i * 6, 140 + (i * 7) % 20, 8, C.b5); }
  if (wid === 2) { for (let i = 0; i < 3; i++) { for (let x = 0; x < 320; x++) { const y = 84 + i * 40 + Math.round(Math.sin(x * .05 + i * 2) * 10); rect(x, y - 3, 1, 7, C.r2); rect(x, y - 2, 1, 5, C.r3); px(x, y - 1, C.r4); } } }
  if (wid === 0) { circ(160, 160, 18, C.b3); circ(158, 158, 14, C.b4); dither(140, 150, 40, 20, 255, C.b5, 6); }
  if (wid === 3) { gradient(0, 0, 320, 180, [C.b3, C.b4, C.b4, C.b5, C.b5, C.w]); for (const n of W.nodes) { for (let j = 0; j < 12; j++) rect(n[0] - 26 + j * 1.2, n[1] + 4 + j, 52 - j * 2.4, 1, j < 3 ? C.g3 : j < 6 ? C.s3 : C.s2); circ(n[0], n[1] + 3, 18, C.g3); rect(n[0] - 18, n[1] + 3, 36, 4, C.g3); dither(n[0] - 18, n[1] - 8, 36, 12, 255, C.g4, 5); } }
  for (let i = 0; i < 46; i++) { const x = Math.floor(r() * 304) + 8, y = Math.floor(r() * 150) + 24; let near = false; for (const p of W.path) if (Math.abs(p[0] - x) < 22 && Math.abs(p[1] - y) < 20) near = true; if (!near && (wid !== 3 || r() < .3)) deco(x, y); }
  // path
  const P = W.path; setTarget(b);
  for (let i = 0; i < P.length - 1; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); if (wid === 3) { if (s % 3 === 0) { rect(x - 2, y - 1, 5, 3, C.ink); rect(x - 1, y - 1, 3, 2, C.e3); } } else { circ(x, y, 4, C.ink); } } }
  if (wid !== 3) for (let i = 0; i < P.length - 1; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); circ(x, y, 3, wid === 1 ? C.b3 : wid === 2 ? C.s3 : wid === 4 ? C.e4 : C.e4); if ((s + i) % 5 === 0) px(x - 1, y - 1, wid === 2 ? C.s4 : C.e5); } }
  setTarget(null); return MAPS[wid] = b;
}
function paintRealmMap() {
  if (MAPS.realm) return MAPS.realm; const b = newBuf(320, 180, 0); setTarget(b);
  rect(0, 0, 320, 180, C.b2); dither(0, 0, 320, 180, 255, C.b1, 5);
  const blobs = [[52, 130, 36, C.g3, C.g4], [112, 74, 34, C.b5, C.w], [172, 128, 34, C.s2, C.s3], [232, 70, 32, C.b4, C.w], [286, 128, 28, C.e3, C.e4]];
  for (const [x, y, r, c1, c2] of blobs) { circ(x, y + 3, r + 4, C.b3); circ(x, y, r + 1, C.ink); circ(x, y, r, c1); dither(x - r, y - r, r * 2, r, 255, c2, 6); }
  for (let i = 0; i < 40; i++) hline(Math.floor(hash(i, 7) * 300), Math.floor(hash(i, 8) * 170), 4, C.b3);
  setTarget(null); return MAPS.realm = b;
}
const REALM = { nodes: [[52, 130], [112, 74], [172, 128], [232, 70], [286, 128]], tower: [160, 28] };
LEVELS.push({ w: 5, i: 0, id: 20, name: "THE LAMPLIGHTER'S STAIR", boss: false, bonus: true });
