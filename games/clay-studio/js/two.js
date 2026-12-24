// Clay Studio. Produced by Jack Orville Rose Jr.
// 2D Studio: stick-figure animation on a flat canvas. 1000 library items, every one poseable and configurable.
// The film frame is always 960 x 540. Angles are measured from "straight down", in radians.
export function initTwo(A) {
  const { $, el, clamp, openSheet, closeSheet, item, rowList, alertBox, toast, idb, snd, sleep } = A;
  const W = 960, H = 540, GY = 430, cv = $('#twoC'), cx = cv.getContext('2d');
  const COL = [['Black', '#1c1c1e'], ['Red', '#ff3b30'], ['Blue', '#007aff'], ['Green', '#34c759'], ['Orange', '#ff9500'], ['Purple', '#af52de'], ['Pink', '#ff2d55'], ['Teal', '#30b0c7'], ['Brown', '#a2845e'], ['Gray', '#8e8e93']];
  const HATS = ['Plain', 'Spiky', 'Long Hair', 'Cap', 'Top Hat', 'Crown', 'Bow', 'Ponytail', 'Helmet', 'Beanie'], OUTFITS = ['', 'Dress', 'Cape', 'Scarf'], FACES = ['Smile', 'Flat', 'Open', 'Sad', 'None'];
  // name, body length, leg length, neck length, head size, ears (0 none, 1 point, 2 flop, 3 long, 4 round), tail (0 none, 1 thin, 2 bushy, 3 short), extra
  const SPECIES = [['Dog', 70, 38, 14, 13, 2, 1, ''], ['Cat', 60, 30, 10, 12, 1, 1, ''], ['Horse', 90, 62, 40, 14, 1, 2, 'mane'], ['Cow', 95, 46, 14, 16, 2, 1, 'horn'], ['Pig', 70, 24, 6, 15, 1, 3, 'snout'], ['Sheep', 70, 30, 10, 12, 2, 3, 'wool'], ['Giraffe', 70, 80, 95, 12, 1, 1, 'horn'],
    ['Elephant', 105, 52, 10, 24, 4, 1, 'trunk'], ['Rabbit', 44, 20, 8, 11, 3, 3, ''], ['Mouse', 34, 12, 4, 9, 4, 1, ''], ['Deer', 76, 56, 30, 12, 1, 3, 'antler'], ['Lion', 86, 40, 14, 17, 4, 1, 'mane'], ['Bear', 90, 36, 8, 19, 4, 3, ''], ['Fox', 62, 30, 12, 12, 1, 2, ''], ['Dino', 100, 46, 40, 14, 0, 2, 'spikes']];
  const RIDES = ['Car', 'Truck', 'Bus', 'Bike', 'Motorbike', 'Train', 'Boat', 'Plane', 'Rocket', 'Tractor'];
  const PROPS = ['Tree', 'House', 'Ball', 'Box', 'Chair', 'Table', 'Lamp', 'Flower', 'Rock', 'Sign', 'Balloon', 'Umbrella', 'Sword', 'Cup', 'Book', 'Fence', 'Ladder', 'Door', 'Kite', 'Present'];
  const FX = ['Star', 'Heart', 'Sparkle', 'Music Note', 'Puff'];
  const SCENES = ['Hills', 'City', 'Beach', 'Forest', 'Desert', 'Space', 'Room', 'Mountains', 'Underwater', 'Plain'];
  // palette: name, sky top, sky bottom, ground, far shapes, accent
  const PALS = [['Day', '#6fb8ee', '#d9f0ff', '#79c257', '#a8d98a', '#ffd60a'], ['Sunset', '#5a3a8a', '#f7a05a', '#7a9a4a', '#b8604a', '#ffb340'], ['Night', '#070a1e', '#2a2f5a', '#2f4a3a', '#1c2440', '#f2f2f7'], ['Dawn', '#f7a8c8', '#fff0d8', '#9ad08a', '#e8b8c8', '#ffcc66'], ['Pastel', '#c8e0ff', '#fdf0ff', '#c8f0c8', '#e0d0ff', '#ffb8d8'],
    ['Winter', '#9cc7ee', '#f2f8ff', '#f4f8fc', '#d0e0f0', '#ffffff'], ['Autumn', '#f2a65a', '#ffe3b0', '#b8863a', '#c8643c', '#ffd60a'], ['Candy', '#f9a8d8', '#fff0f8', '#f7c6e2', '#c8a8f7', '#ff2d55'], ['Paper', '#f2f2f7', '#ffffff', '#e5e5ea', '#d1d1d6', '#8e8e93'], ['Storm', '#5a6672', '#aab4bc', '#5f7a5a', '#70808a', '#f2f2f7']];
  const LIB = [];
  HATS.forEach((h, hi) => OUTFITS.forEach((o, oi) => COL.forEach(([cn, c]) => LIB.push({ cat: 'People', kind: 'fig', name: `${cn} ${h}${o ? ' ' + o : ''} Stick`, emoji: '🧍', color: c, hat: hi, outfit: oi }))));
  SPECIES.forEach((sp, si) => COL.forEach(([cn, c]) => LIB.push({ cat: 'Animals', kind: 'animal', name: `${cn} ${sp[0]}`, emoji: '🐾', color: c, sp: si })));
  RIDES.forEach((t, ti) => COL.forEach(([cn, c]) => LIB.push({ cat: 'Vehicles', kind: 'car', name: `${cn} ${t}`, emoji: '🚗', color: c, t: ti })));
  PROPS.forEach((t, ti) => COL.forEach(([cn, c]) => LIB.push({ cat: 'Props', kind: 'prop', name: `${cn} ${t}`, emoji: '📦', color: c, t: ti })));
  FX.forEach((t, ti) => COL.forEach(([cn, c]) => LIB.push({ cat: 'Sprites', kind: 'fx', name: `${cn} ${t}`, emoji: '✨', color: c, t: ti })));
  SCENES.forEach((t, ti) => PALS.forEach((p, pi) => LIB.push({ cat: 'Backgrounds', kind: 'bg', name: `${p[0]} ${t}`, emoji: '🏞️', color: p[3], t: ti, pal: pi })));
  LIB.forEach((d, i) => d.i = i);
  const EXTRA = [{ i: 1000, cat: 'Text', kind: 'text', name: 'Text', emoji: '🔤', color: '#1c1c1e' }];
  const findLib = name => LIB.find(d => d.name === name);

  // ---------- state ----------
  const T = { items: [], bg: { t: 0, pal: 0, gy: GY }, frames: [], cur: -1, speed: 12, uid: 1 };
  let loopOn = true, grid = false, clip = null, recent = [];
  let sel = null, ghost = true, playing = null, hist = [], hi = -1, view = { s: 1, ox: 0, oy: 0 }, opened = false, dirty = true;
  const FIG0 = [0, 0, 0.35, 0.2, -0.35, -0.2, 0.18, 0.18, -0.18, -0.18], ANI0 = [0.1, -0.1, 0.1, -0.1, 0, 0];
  function make(def, x = W / 2) {
    const it = { id: T.uid++, d: def.i, x, y: GY, s: 1, r: 0, flip: 1, color: def.color, lw: 6, a: [], p: { head: 1, arm: 1, leg: 1, body: 1, face: 0, hat: def.hat || 0, outfit: def.outfit || 0 } };
    if (def.kind === 'fig') { it.a = [...FIG0]; it.y = GY - 92; } else if (def.kind === 'animal') { it.a = [...ANI0]; it.y = GY - SPECIES[def.sp][2] * 1.5; } else { it.a = [0]; if (def.kind === 'fx') it.y = GY - 220; if (def.kind === 'prop' && (def.t === 10 || def.t === 18)) it.y = GY - 160; }
    return it;
  }
  const defOf = it => LIB[it.d] || EXTRA[it.d - 1000];
  // ---------- drawing helpers ----------
  const dn = (a, l) => [Math.sin(a) * l, Math.cos(a) * l], up = (a, l) => [Math.sin(a) * l, -Math.cos(a) * l];
  const shade = (c, k) => '#' + [1, 3, 5].map(i => Math.round(clamp(parseInt(c.slice(i, i + 2), 16) * k, 0, 255)).toString(16).padStart(2, '0')).join('');
  function figJoints(it) { // local space, hip at 0,0
    const p = it.p, a = it.a, tl = 70 * p.body, ua = 38 * p.arm, la = 36 * p.arm, ul = 46 * p.leg, ll = 46 * p.leg, hr = 22 * p.head, S = up(a[0], tl), hd = up(a[0] + a[1], 10 + hr);
    const j = { hip: [0, 0], sh: S, head: [S[0] + hd[0], S[1] + hd[1]], hr, ua, la, ul, ll };
    for (const [n, i, base, l1, l2] of [['aL', 2, S, ua, la], ['aR', 4, S, ua, la], ['lL', 6, [0, 0], ul, ll], ['lR', 8, [0, 0], ul, ll]]) { const m = dn(a[i], l1), e = [base[0] + m[0], base[1] + m[1]], q = dn(a[i + 1], l2); j[n + '1'] = e; j[n + '2'] = [e[0] + q[0], e[1] + q[1]]; }
    return j;
  }
  function aniJoints(it) {
    const sp = SPECIES[defOf(it).sp], p = it.p, a = it.a, bl = sp[1] * 1.5 * p.body, lg = sp[2] * 1.5 * p.leg, nk = (sp[3] * 1.5 + 8) * p.arm, hr = sp[4] * 1.3 * p.head, F = [bl / 2, 0], B = [-bl / 2, 0], nd = up(0.7 + a[4], nk), hd = [F[0] + nd[0], F[1] + nd[1]];
    const foot = (base, ang) => { const m = dn(ang, lg); return [base[0] + m[0], base[1] + m[1]]; }, tl = [B[0] - Math.cos(a[5] + 0.6) * bl * 0.45, B[1] - Math.sin(a[5] + 0.6) * bl * 0.45];
    return { F, B, hd, hr, lg, bl, f1: foot(F, a[0]), f2: foot(F, a[1]), b1: foot(B, a[2]), b2: foot(B, a[3]), tl, sp };
  }
  function drawItem(c, it, alpha = 1) {
    const d = defOf(it); c.save(); c.globalAlpha = alpha * (it.o == null ? 1 : it.o); c.translate(it.x, it.y); c.rotate(it.r); c.scale(it.s * it.flip, it.s);
    c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = it.color; c.fillStyle = it.color; c.lineWidth = it.lw;
    const L = (...pts) => { c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); }, C = (x, y, r, fill, stroke = true) => { c.beginPath(); c.arc(x, y, r, 0, 6.2832); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) c.stroke(); };
    const P = (pts, fill, stroke = true) => { c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) c.stroke(); }, Rc = (x, y, w, h, fill, stroke = true) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, stroke);
    const ink = '#1c1c1e', col = it.color, dk = shade(col, 0.7), glass = '#bfe3f7';
    if (d.kind === 'fig') {
      const j = figJoints(it), p = it.p, hx = j.head[0], hy = j.head[1], hr = j.hr;
      if (p.outfit === 2) P([j.sh, [j.sh[0] - 34, 40], [j.sh[0] - 8, 46]], dk, false);
      L(j.aL2, j.aL1, j.sh, j.aR1, j.aR2); L(j.lL2, j.lL1, j.hip, j.lR1, j.lR2); L(j.hip, j.sh);
      if (p.outfit === 1) P([[j.sh[0], j.sh[1] + 14], [-30, 34], [30, 34]], col, false);
      if (p.outfit === 3) { c.save(); c.strokeStyle = dk; L([j.sh[0] - 8, j.sh[1] + 2], [j.sh[0] + 8, j.sh[1] + 2]); L([j.sh[0] + 6, j.sh[1] + 2], [j.sh[0] + 12, j.sh[1] + 28]); c.restore(); }
      C(hx, hy, hr, '#ffffff'); c.save(); c.lineWidth = Math.max(2, it.lw * 0.5); c.strokeStyle = ink; c.fillStyle = ink;
      if (p.face < 4) { C(hx + hr * 0.1, hy - hr * 0.15, hr * 0.09, ink, false); C(hx + hr * 0.55, hy - hr * 0.15, hr * 0.09, ink, false); c.beginPath();
        if (p.face === 0) c.arc(hx + hr * 0.3, hy + hr * 0.15, hr * 0.38, 0.2, 2.6); else if (p.face === 1) { c.moveTo(hx, hy + hr * 0.4); c.lineTo(hx + hr * 0.6, hy + hr * 0.4); } else if (p.face === 2) c.arc(hx + hr * 0.3, hy + hr * 0.42, hr * 0.2, 0, 6.2832); else c.arc(hx + hr * 0.3, hy + hr * 0.75, hr * 0.38, 3.6, 5.8);
        c.stroke(); }
      c.restore(); c.strokeStyle = dk; c.fillStyle = dk; const t = hy - hr;
      if (p.hat === 1) for (let k = -2; k <= 2; k++) L([hx + k * hr * 0.35, t + 4], [hx + k * hr * 0.5, t - hr * 0.6]);
      if (p.hat === 2) { L([hx - hr, hy - 4], [hx - hr - 4, hy + hr * 1.6]); L([hx - hr * 0.7, t + 4], [hx + hr * 0.5, t]); L([hx - hr * 0.9, hy + 2], [hx - hr * 0.6, hy + hr * 1.7]); }
      if (p.hat === 3) { P([[hx - hr, t + hr * 0.5], [hx - hr * 0.8, t - 4], [hx + hr * 0.8, t - 4], [hx + hr, t + hr * 0.5]], dk); L([hx + hr, t + hr * 0.5], [hx + hr * 1.7, t + hr * 0.55]); }
      if (p.hat === 4) { Rc(hx - hr * 0.7, t - hr * 1.3, hr * 1.4, hr * 1.45, dk); L([hx - hr * 1.3, t + 2], [hx + hr * 1.3, t + 2]); }
      if (p.hat === 5) P([[hx - hr * 0.8, t + 4], [hx - hr * 0.9, t - hr * 0.8], [hx - hr * 0.4, t - hr * 0.3], [hx, t - hr * 0.9], [hx + hr * 0.4, t - hr * 0.3], [hx + hr * 0.9, t - hr * 0.8], [hx + hr * 0.8, t + 4]], '#ffd60a');
      if (p.hat === 6) { P([[hx, t], [hx - hr * 0.8, t - hr * 0.6], [hx - hr * 0.8, t + hr * 0.3]], dk); P([[hx, t], [hx + hr * 0.8, t - hr * 0.6], [hx + hr * 0.8, t + hr * 0.3]], dk); }
      if (p.hat === 7) { L([hx - hr * 0.8, t + hr * 0.4], [hx - hr * 1.7, t + hr * 0.2], [hx - hr * 1.9, hy + hr * 0.6]); L([hx - hr * 0.6, t + 4], [hx + hr * 0.5, t]); }
      if (p.hat === 8) { c.beginPath(); c.arc(hx, hy - 2, hr + 5, 3.1416, 0); c.closePath(); c.fill(); c.stroke(); }
      if (p.hat === 9) { c.beginPath(); c.arc(hx, hy - hr * 0.3, hr * 1.02, 3.3, 6.12); c.closePath(); c.fill(); C(hx, t - 5, 6, dk); }
    } else if (d.kind === 'animal') {
      const j = aniJoints(it), sp = j.sp, hr = j.hr, h = j.hd, ex = sp[7];
      for (const [base, f] of [[j.B, j.b1], [j.B, j.b2], [j.F, j.f1], [j.F, j.f2]]) { const k = [(base[0] + f[0]) / 2 - 4, (base[1] + f[1]) / 2]; L(base, k, f); }
      if (sp[6]) { c.save(); if (sp[6] === 2) c.lineWidth = it.lw * 2.2; if (sp[6] === 3) c.lineWidth = it.lw * 1.6; L(j.B, sp[6] === 3 ? [(j.B[0] + j.tl[0]) / 2, (j.B[1] + j.tl[1]) / 2] : j.tl); c.restore(); }
      if (ex === 'wool') for (let k = 0; k < 5; k++) C(-j.bl / 2 + k * j.bl / 4, -6, 15, '#ffffff'); else if (ex === 'spikes') for (let k = 0; k < 5; k++) P([[-j.bl / 2 + k * j.bl / 4 - 9, 0], [-j.bl / 2 + k * j.bl / 4, -22], [-j.bl / 2 + k * j.bl / 4 + 9, 0]], dk);
      c.save(); c.lineWidth = it.lw * (sp[0] === 'Elephant' || sp[0] === 'Bear' ? 4 : sp[0] === 'Pig' || sp[0] === 'Cow' ? 3 : 1.6); L(j.B, j.F); c.restore(); L(j.F, h);
      if (ex === 'mane') { c.save(); c.strokeStyle = dk; c.lineWidth = it.lw * 1.8; sp[0] === 'Lion' ? C(h[0], h[1], hr * 1.35, null) : L([j.F[0] - 4, j.F[1] - 6], [h[0] - 8, h[1] - 2]); c.restore(); }
      const e1 = [h[0] - hr * 0.5, h[1] - hr * 0.8], e2 = [h[0] + hr * 0.3, h[1] - hr * 0.9];
      if (sp[5] === 1) for (const e of [e1, e2]) P([[e[0] - 5, e[1] + 3], [e[0], e[1] - hr * 0.7], [e[0] + 5, e[1] + 3]], col); if (sp[5] === 2) L(e1, [e1[0] - 5, e1[1] + hr * 1.1]); if (sp[5] === 3) for (const e of [e1, e2]) L(e, [e[0] - 3, e[1] - hr * 1.5]);
      if (sp[5] === 4) for (const e of [e1, e2]) C(e[0], e[1] - 2, hr * (sp[0] === 'Elephant' ? 0.75 : 0.4), col);
      C(h[0], h[1], hr, '#ffffff'); C(h[0] + hr * 0.35, h[1] - hr * 0.15, Math.max(2, hr * 0.12), ink, false);
      if (ex === 'trunk') L([h[0] + hr * 0.8, h[1] + hr * 0.3], [h[0] + hr * 1.5, h[1] + hr * 1.6], [h[0] + hr * 1.2, h[1] + hr * 2.4]); else if (ex === 'snout') C(h[0] + hr * 0.95, h[1] + hr * 0.2, hr * 0.35, '#ffffff'); else C(h[0] + hr * 0.95, h[1] + hr * 0.2, 3, ink, false);
      if (ex === 'horn' || ex === 'antler') { c.save(); c.lineWidth = it.lw * 0.6; L([h[0], h[1] - hr], [h[0] + 2, h[1] - hr * 1.9]); if (ex === 'antler') { L([h[0] + 1, h[1] - hr * 1.5], [h[0] + 12, h[1] - hr * 2]); L([h[0] + 1, h[1] - hr * 1.4], [h[0] - 10, h[1] - hr * 1.9]); } c.restore(); }
    } else if (d.kind === 'car') {
      const t = d.t, wh = (x, r) => { C(x, -r, r, '#2c2c2e'); c.save(); c.strokeStyle = '#d1d1d6'; c.lineWidth = 3; const m = dn(it.a[0], r - 3); L([x - m[0], -r - m[1]], [x + m[0], -r + m[1]]); c.restore(); c.strokeStyle = ink; };
      c.strokeStyle = ink; c.lineWidth = it.lw * 0.6;
      if (t === 0) { P([[-80, -22], [-80, -52], [-46, -56], [-26, -88], [34, -88], [56, -56], [82, -50], [82, -22]], col); P([[-18, -82], [-34, -58], [2, -58], [2, -82]], glass); P([[10, -82], [10, -58], [44, -58], [28, -82]], glass); wh(-46, 20); wh(46, 20); }
      if (t === 1) { Rc(-100, -100, 120, 74, shade(col, 1.15)); P([[24, -26], [24, -86], [62, -86], [86, -56], [100, -52], [100, -26]], col); Rc(34, -78, 28, 22, glass); wh(-64, 22); wh(-14, 22); wh(64, 22); }
      if (t === 2) { Rc(-110, -104, 220, 80, col); for (let k = 0; k < 5; k++) Rc(-98 + k * 42, -94, 32, 28, glass); wh(-66, 22); wh(66, 22); }
      if (t === 3 || t === 4) { const r = t === 3 ? 30 : 26; wh(-50, r); wh(50, r); c.strokeStyle = col; c.lineWidth = it.lw * (t === 3 ? 0.8 : 1.6); L([-50, -r], [-10, -r - 36], [30, -r - 36], [50, -r]); L([-10, -r - 36], [0, -r], [-50, -r]); L([30, -r - 36], [36, -r - 54], [50, -r - 54]); L([-16, -r - 44], [0, -r - 44]); if (t === 4) Rc(-22, -r - 30, 46, 22, col); }
      if (t === 5) { Rc(-96, -70, 110, 46, col); Rc(14, -112, 70, 88, shade(col, 0.85)); Rc(26, -100, 40, 30, glass); Rc(-76, -104, 22, 34, '#2c2c2e'); P([[-96, -24], [-116, -24], [-96, -44]], '#8e8e93'); wh(-70, 20); wh(-24, 20); wh(48, 24); }
      if (t === 6) { P([[-100, -40], [100, -40], [70, 0], [-70, 0]], col); L([0, -40], [0, -150]); P([[6, -146], [6, -56], [70, -56]], '#ffffff'); P([[-6, -130], [-6, -56], [-50, -56]], '#f2f2f7'); }
      if (t === 7) { P([[-100, -50], [-70, -66], [60, -66], [100, -46], [60, -30], [-90, -30]], col); P([[-10, -50], [30, -50], [-30, -6], [-56, -6]], shade(col, 0.8)); P([[-96, -52], [-110, -92], [-80, -92], [-66, -64]], col); Rc(30, -62, 30, 14, glass); c.save(); c.translate(102, -46); c.rotate(it.a[0]); L([0, -26], [0, 26]); c.restore(); }
      if (t === 8) { c.rotate(-1.5708); P([[-10, -24], [90, -24], [130, 0], [90, 24], [-10, 24]], '#f2f2f7'); P([[90, -24], [130, 0], [90, 24]], col); P([[-10, -24], [-36, -46], [10, -24]], col); P([[-10, 24], [-36, 46], [10, 24]], col); C(50, 0, 12, glass); P([[-10, -12], [-40 - Math.abs(Math.sin(it.a[0] * 3)) * 16, 0], [-10, 12]], '#ff9500', false); }
      if (t === 9) { Rc(-70, -70, 90, 44, col); Rc(-10, -124, 56, 100, shade(col, 0.85)); Rc(0, -114, 36, 36, glass); Rc(-58, -110, 12, 40, '#2c2c2e'); wh(-48, 20); wh(30, 36); }
    } else if (d.kind === 'prop') {
      const t = d.t; c.strokeStyle = ink; c.lineWidth = it.lw * 0.6;
      if (t === 0) { Rc(-9, -70, 18, 70, '#a2845e'); C(0, -110, 52, col); C(-34, -84, 30, col); C(34, -84, 30, col); }
      if (t === 1) { Rc(-70, -90, 140, 90, '#f2e2c0'); P([[-86, -90], [0, -160], [86, -90]], col); Rc(-16, -52, 32, 52, '#a2845e'); Rc(28, -64, 28, 26, glass); Rc(-56, -64, 28, 26, glass); }
      if (t === 2) { C(0, -24, 24, col); c.beginPath(); c.arc(0, -24, 24, 0.6, 2.4); c.stroke(); }
      if (t === 3) { Rc(-34, -68, 68, 68, col); L([-34, -68], [34, 0]); L([34, -68], [-34, 0]); }
      if (t === 4) { c.strokeStyle = col; c.lineWidth = it.lw; L([-22, 0], [-22, -84]); L([-22, -42], [24, -42], [24, 0]); }
      if (t === 5) { c.strokeStyle = col; c.lineWidth = it.lw; L([-66, -64], [66, -64]); L([-52, -64], [-52, 0]); L([52, -64], [52, 0]); }
      if (t === 6) { c.strokeStyle = '#2c2c2e'; c.lineWidth = it.lw; L([0, 0], [0, -150]); L([-22, 0], [22, 0]); P([[-22, -150], [22, -150], [14, -186], [-14, -186]], col); }
      if (t === 7) { c.strokeStyle = '#34c759'; c.lineWidth = it.lw * 0.8; L([0, 0], [0, -64]); L([0, -30], [16, -42]); c.strokeStyle = ink; c.lineWidth = it.lw * 0.5; for (let k = 0; k < 6; k++) C(Math.cos(k * 1.047) * 15, -72 + Math.sin(k * 1.047) * 15, 10, col); C(0, -72, 8, '#ffd60a'); }
      if (t === 8) P([[-46, 0], [-36, -30], [-6, -44], [30, -34], [48, 0]], col === '#1c1c1e' ? '#636366' : col);
      if (t === 9) { c.strokeStyle = '#a2845e'; c.lineWidth = it.lw; L([0, 0], [0, -90]); c.strokeStyle = ink; c.lineWidth = it.lw * 0.6; P([[-44, -124], [44, -124], [60, -104], [44, -84], [-44, -84]], col); }
      if (t === 10) { C(0, -40, 30, col); P([[-5, -10], [5, -10], [0, -18]], col); c.lineWidth = 2; L([0, -10], [4, 30], [-3, 70]); }
      if (t === 11) { c.beginPath(); c.arc(0, -90, 64, 3.1416, 0); c.closePath(); c.fillStyle = col; c.fill(); c.stroke(); c.lineWidth = it.lw * 0.8; L([0, -90], [0, -8]); c.beginPath(); c.arc(-8, -8, 8, 0, 3.1416); c.stroke(); }
      if (t === 12) { c.lineWidth = it.lw; c.strokeStyle = '#c7c7cc'; L([0, -24], [0, -110]); c.strokeStyle = col; L([-16, -24], [16, -24]); L([0, -24], [0, 0]); }
      if (t === 13) { P([[-18, -44], [18, -44], [14, 0], [-14, 0]], col); c.beginPath(); c.arc(20, -24, 11, -1.4, 1.4); c.stroke(); }
      if (t === 14) { Rc(-26, -36, 52, 36, col); L([0, -36], [0, 0]); Rc(-22, -32, 18, 4, '#ffffff', false); }
      if (t === 15) { c.strokeStyle = col; c.lineWidth = it.lw; for (const x of [-60, -20, 20, 60]) L([x, 0], [x, -60]); L([-70, -44], [70, -44]); L([-70, -18], [70, -18]); }
      if (t === 16) { c.strokeStyle = col; c.lineWidth = it.lw; L([-20, 0], [-20, -170]); L([20, 0], [20, -170]); for (let k = 1; k < 7; k++) L([-20, -k * 24], [20, -k * 24]); }
      if (t === 17) { Rc(-34, -130, 68, 130, col); Rc(-22, -118, 44, 44, shade(col, 1.2)); C(20, -60, 5, '#ffd60a'); }
      if (t === 18) { P([[0, -60], [40, 0], [0, 60], [-40, 0]], col); L([0, -60], [0, 60]); L([-40, 0], [40, 0]); c.lineWidth = 2; L([0, 60], [-10, 100], [6, 140]); }
      if (t === 19) { Rc(-36, -60, 72, 60, col); Rc(-7, -60, 14, 60, '#ffffff'); Rc(-36, -37, 72, 14, '#ffffff'); P([[0, -60], [-20, -82], [-4, -62]], '#ffffff'); P([[0, -60], [20, -82], [4, -62]], '#ffffff'); }
    } else if (d.kind === 'text') { c.font = '800 56px -apple-system, "Segoe UI", Roboto, Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = col; c.scale(it.flip, 1); c.fillText(it.text || 'Text', 0, 0);
    } else if (d.kind === 'fx') {
      const t = d.t; c.strokeStyle = ink; c.lineWidth = it.lw * 0.5;
      if (t === 0) P(Array.from({ length: 10 }, (_, k) => up(k * 0.6283, k % 2 ? 16 : 38)), col);
      if (t === 1) { c.beginPath(); c.moveTo(0, 30); c.bezierCurveTo(-60, -10, -30, -50, 0, -22); c.bezierCurveTo(30, -50, 60, -10, 0, 30); c.fillStyle = col; c.fill(); c.stroke(); }
      if (t === 2) { c.strokeStyle = col; c.lineWidth = it.lw; for (let k = 0; k < 4; k++) { const q = up(k * 0.7854, 34); L([-q[0], -q[1]], q); } }
      if (t === 3) { C(-10, 20, 12, col); c.lineWidth = it.lw; c.strokeStyle = col; L([2, 20], [2, -40], [28, -30]); }
      if (t === 4) for (const [x, y, r] of [[0, 0, 26], [-26, 8, 18], [26, 8, 18], [0, -20, 18]]) C(x, y, r, col === '#1c1c1e' ? '#e5e5ea' : col, false);
    }
    c.restore();
  }
  function drawBg(c, bg) {
    const p = PALS[bg.pal], g = c.createLinearGradient(0, 0, 0, bg.gy); g.addColorStop(0, p[1]); g.addColorStop(1, p[2]); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const far = p[4], t = bg.t, gy = bg.gy; c.fillStyle = far;
    const night = bg.pal === 2 || t === 5; if (night) { c.fillStyle = '#ffffff'; for (let k = 0; k < 60; k++) c.fillRect((k * 137.5) % W, (k * 71.3) % (gy - 20), 2, 2); c.fillStyle = far; }
    if (t !== 6 && t !== 8 && t !== 5) { c.fillStyle = p[5]; c.beginPath(); c.arc(790, 90, 38, 0, 6.2832); c.fill(); c.fillStyle = far; }
    if (t === 0) for (const [x, w, h] of [[120, 300, 110], [480, 380, 150], [860, 300, 100]]) { c.beginPath(); c.ellipse(x, gy, w, h, 0, 3.1416, 0); c.fill(); }
    if (t === 1) for (let k = 0; k < 12; k++) { const h = 90 + ((k * 53) % 150); c.fillStyle = k % 2 ? far : shade(far, 0.85); c.fillRect(k * 82 - 10, gy - h, 74, h); c.fillStyle = p[5]; for (let y = gy - h + 14; y < gy - 16; y += 26) for (let x = 8; x < 60; x += 22) c.fillRect(k * 82 - 10 + x, y, 10, 12); }
    if (t === 2) { c.fillStyle = '#4aa8e0'; c.fillRect(0, gy - 70, W, 70); c.fillStyle = '#ffffff'; for (let k = 0; k < 8; k++) c.fillRect(k * 130 + 20, gy - 50 + (k % 3) * 12, 60, 3); }
    if (t === 3) for (let k = 0; k < 14; k++) { const x = k * 72 + 10, h = 150 + ((k * 37) % 90); c.fillStyle = '#7a5a3a'; c.fillRect(x + 20, gy - h * 0.5, 12, h * 0.5); c.fillStyle = k % 2 ? far : shade(far, 0.85); c.beginPath(); c.moveTo(x - 14, gy - h * 0.35); c.lineTo(x + 26, gy - h); c.lineTo(x + 66, gy - h * 0.35); c.fill(); }
    if (t === 4) { for (const [x, w, h] of [[200, 360, 70], [700, 420, 90]]) { c.beginPath(); c.ellipse(x, gy, w, h, 0, 3.1416, 0); c.fill(); } c.fillStyle = '#34a853'; for (const x of [150, 640]) { c.fillRect(x, gy - 90, 16, 90); c.fillRect(x - 22, gy - 70, 22, 10); c.fillRect(x - 22, gy - 70, 10, -24); c.fillRect(x + 16, gy - 54, 22, 10); c.fillRect(x + 28, gy - 54, 10, -24); } }
    if (t === 5) { c.fillStyle = p[5]; c.beginPath(); c.arc(170, 120, 60, 0, 6.2832); c.fill(); c.fillStyle = far; c.beginPath(); c.arc(700, 160, 34, 0, 6.2832); c.fill(); c.strokeStyle = p[5]; c.lineWidth = 5; c.beginPath(); c.ellipse(700, 160, 60, 14, -0.3, 0, 6.2832); c.stroke(); }
    if (t === 6) { c.fillStyle = far; c.fillRect(0, 0, W, gy); c.fillStyle = p[2]; c.fillRect(620, 80, 220, 160); c.fillStyle = p[1]; c.fillRect(632, 92, 196, 136); c.fillStyle = far; c.fillRect(726, 80, 8, 160); c.fillStyle = shade(far, 0.8); c.fillRect(0, gy - 16, W, 16); c.fillStyle = p[5]; c.fillRect(120, 120, 150, 100); }
    if (t === 7) for (const [x, w, h] of [[160, 220, 260], [460, 280, 330], [800, 240, 240]]) { c.fillStyle = far; c.beginPath(); c.moveTo(x - w, gy); c.lineTo(x, gy - h); c.lineTo(x + w, gy); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - w * 0.22, gy - h * 0.78); c.lineTo(x, gy - h); c.lineTo(x + w * 0.22, gy - h * 0.78); c.fill(); }
    if (t === 8) { c.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < 24; k++) { c.beginPath(); c.arc((k * 97) % W, (k * 61) % gy, 4 + (k % 4) * 2, 0, 6.2832); c.fill(); } c.strokeStyle = '#2f9e6a'; c.lineWidth = 8; for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(k * 120 + 30, gy); c.quadraticCurveTo(k * 120 + 60, gy - 60, k * 120 + 20, gy - 120 - (k % 3) * 20); c.stroke(); } }
    c.fillStyle = t === 2 ? '#f1dc9a' : t === 4 ? '#e9c57e' : t === 5 ? '#8e8e93' : t === 8 ? '#e6d39a' : t === 6 ? '#c9a070' : p[3]; c.fillRect(0, gy, W, H - gy);
  }
  const bubsOf = f => (f && f.bubs) || [];
  function drawBubble(c, b, items) {
    const it = b.id && items.find(q => q.id === b.id); c.save(); c.font = (b.style === 'title' ? '800 44px' : b.style === 'shout' ? '800 28px' : '700 24px') + ' -apple-system, "Segoe UI", Roboto, Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const words = b.text.split(/\s+/), lines = []; let line = ''; for (const w of words) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > 300 && line) { lines.push(line); line = w; } else line = t; } lines.push(line);
    const bw = Math.max(...lines.map(l => c.measureText(l).width)) + 28, bh = lines.length * 30 + 18;
    let x = it ? it.x : W / 2, y = it ? it.y - (defOf(it).kind === 'fig' ? 150 * it.s * it.p.body + 30 : 140 * it.s) - bh / 2 : 20 + bh / 2; x = clamp(x, bw / 2 + 6, W - bw / 2 - 6); y = clamp(y, bh / 2 + 6, H - bh / 2 - 6);
    if (b.style === 'title') { x = W / 2; y = H * 0.42; } c.fillStyle = b.style === 'shout' ? '#ffd60a' : b.style === 'title' ? '#1c1c1e' : '#ffffff'; c.strokeStyle = b.style === 'title' ? '#ffffff' : '#1c1c1e'; c.lineWidth = b.style === 'shout' ? 7 : 4; c.beginPath(); c.rect(x - bw / 2, y - bh / 2, bw, bh); c.fill(); c.stroke();
    if (it && b.style !== 'title') { c.beginPath(); c.moveTo(x - 12, y + bh / 2 - 2); c.lineTo(clamp(it.x, x - bw / 2 + 14, x + bw / 2 - 14), y + bh / 2 + 22); c.lineTo(x + 12, y + bh / 2 - 2); c.fill(); c.stroke(); c.fillRect(x - 10, y + bh / 2 - 5, 20, 6); }
    c.fillStyle = b.style === 'title' ? '#ffffff' : '#1c1c1e'; lines.forEach((l, i) => c.fillText(b.style === 'shout' ? l.toUpperCase() : l, x, y + (i - (lines.length - 1) / 2) * 30)); c.restore();
  }
  const zSorted = items => items.slice().sort((a, b) => (a.z || 0) - (b.z || 0));
  function drawScene(c, o = {}) {
    drawBg(c, T.bg);
    if (o.ghost) for (const g of o.ghost) drawItem(c, g, 0.22);
    for (const it of zSorted(T.items)) drawItem(c, it);
    for (const b of bubsOf(o.frame)) drawBubble(c, b, T.items);
  }
  // ---------- frames ----------
  const snapOf = it => ({ x: it.x, y: it.y, s: it.s, r: it.r, flip: it.flip, a: [...it.a] });
  const capture = () => { const o = {}; for (const it of T.items) o[it.id] = snapOf(it); return o; };
  function apply(f) { for (const it of T.items) { const s = f.it[it.id]; if (s) { it.x = s.x; it.y = s.y; it.s = s.s; it.r = s.r; it.flip = s.flip; it.a = [...s.a]; } } dirty = true; }
  const tc = el('canvas'); tc.width = 160; tc.height = 90; const tx = tc.getContext('2d');
  function thumb(frame) { tx.save(); tx.scale(160 / W, 90 / H); drawScene(tx, { frame }); tx.restore(); return tc.toDataURL('image/jpeg', 0.6); }
  function snap() { const f = { it: capture(), bubs: [] }; f.thumb = thumb(f); T.frames.splice(T.cur + 1, 0, f); T.cur++; snd.sfx('click'); commit(); }
  function go(i) { if (!T.frames.length) return; T.cur = clamp(i, 0, T.frames.length - 1); apply(T.frames[T.cur]); refresh(); }
  function lerpSnap(a, b, t) { let dr = b.r - a.r; return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, s: a.s + (b.s - a.s) * t, r: a.r + dr * t, flip: t < 0.5 ? a.flip : b.flip, a: a.a.map((v, i) => { let d = (b.a[i] ?? v) - v; d -= Math.round(d / 6.2832) * 6.2832; return v + d * t; }) }; }
  function magic(n = 4) {
    if (T.frames.length < 2) return toast('Take 2 pictures first.'); const i = T.cur >= T.frames.length - 1 ? T.frames.length - 2 : Math.max(0, T.cur), A0 = T.frames[i], B0 = T.frames[i + 1], mid = [];
    for (let k = 1; k <= n; k++) { let t = k / (n + 1); t = t * t * (3 - 2 * t); const it = {}; for (const id in A0.it) it[id] = B0.it[id] ? lerpSnap(A0.it[id], B0.it[id], t) : A0.it[id]; const f = { it, bubs: A0.bubs || [] }; apply(f); f.thumb = thumb(f); mid.push(f); }
    T.frames.splice(i + 1, 0, ...mid); go(i + n + 1); snd.sfx('tada'); commit();
  }
  // ---------- ready-made motion (used by demos and the Moves menu) ----------
  function poseFig(it, act, u, t) {
    const a = it.a = [...FIG0], e = Math.min(1, u / 0.15, (1 - u) / 0.15), s = Math.sin, w = t * 10; let dy = 0;
    if (act === 'walk') { a[6] = 0.6 * s(w) * e; a[7] = a[6] - Math.max(0, s(w + 1.2)) * 0.8 * e; a[8] = -0.6 * s(w) * e; a[9] = a[8] - Math.max(0, s(w + 1.2 + 3.14)) * 0.8 * e; a[2] = -0.5 * s(w) * e; a[3] = a[2] + 0.3; a[4] = 0.5 * s(w) * e; a[5] = a[4] + 0.3; a[0] = 0.08 * e; dy = -Math.abs(s(w)) * 5 * e; }
    else if (act === 'wave') { a[2] = 2.5 * e + 0.35 * (1 - e); a[3] = a[2] + 0.5 * s(t * 14) * e; a[1] = 0.1 * e; }
    else if (act === 'jump') { const h = Math.abs(s(u * 6.2832)); dy = -70 * h; a[2] = 0.35 + 2.3 * h; a[3] = a[2]; a[4] = -0.35 - 2.3 * h; a[5] = a[4]; a[6] = 0.18 + 0.5 * h; a[7] = a[6] - 0.9 * h; a[8] = -0.18 - 0.2 * h; a[9] = a[8] - 0.7 * h; }
    else if (act === 'dance') { a[0] = 0.15 * s(t * 8) * e; a[2] = (1.8 + 0.8 * s(t * 8)) * e + 0.35 * (1 - e); a[3] = a[2] + 0.6; a[4] = -(1.8 - 0.8 * s(t * 8)) * e - 0.35 * (1 - e); a[5] = a[4] - 0.6; a[6] = 0.3 * s(t * 8) * e + 0.18; a[7] = a[6] - 0.3 * e; a[8] = -0.3 * s(t * 8) * e - 0.18; a[9] = a[8] + 0.1; dy = -Math.abs(s(t * 8)) * 12 * e; }
    else if (act === 'say') { a[1] = 0.1 * s(t * 6) * e; a[2] = (1.1 + 0.25 * s(t * 5)) * e + 0.35 * (1 - e); a[3] = a[2] + 0.9 * e; }
    else if (act === 'nod') a[1] = 0.3 * s(u * 12.57);
    else if (act === 'bow') { a[0] = 0.9 * s(u * 3.1416); a[2] = 0.35 - 0.3 * s(u * 3.1416); }
    return dy;
  }
  function poseAni(it, act, u, t) { const a = it.a = [...ANI0], w = t * (act === 'run' ? 14 : 3), k = act === 'run' ? 0.7 : 0.05, s = Math.sin; a[0] = 0.1 + k * s(w); a[1] = -0.1 + k * s(w + 3.14); a[2] = 0.1 + k * s(w + 1.6); a[3] = -0.1 + k * s(w + 4.7); a[4] = 0.08 * s(t * 4) + (act === 'nod' ? 0.4 * s(u * 12.57) : 0); a[5] = 0.5 * s(t * 9); return act === 'run' ? -Math.abs(s(w)) * 6 : act === 'jump' ? -60 * Math.abs(s(u * 6.2832)) : 0; }
  // script: cast [[letter, itemName, x]], beats ["A walk 600", "A say Hello", "AB dance"...]
  function runScript(bgName, cast, beats, minSeconds = 0) {
    T.items = []; T.frames = []; T.cur = -1; sel = null; const bd = findLib(bgName); T.bg = { t: bd.t, pal: bd.pal, gy: GY };
    const who = {}; for (const [L, name, x, sc] of cast) { const it = make(findLib(name), x); if (sc) { it.s = sc; if (defOf(it).kind === 'fig') it.y = GY - 92 * sc; } who[L] = { it, x, y0: it.y, kind: defOf(it).kind }; T.items.push(it); }
    const DUR = { walk: 2, run: 2, drive: 2.5, jump: 1.5, dance: 2.5, wave: 1.5, nod: 1.2, bow: 1.5, idle: 1, spin: 1.5, pulse: 1.5 }, list = beats.slice(), fin = ['* dance', '* jump', '* wave']; let total = 0, t = 0, k = 0;
    { const out = [], rx = ['nod', 'jump', 'wave']; let r = 0; const live = cast.filter(c => /fig|animal/.test(findLib(c[1]).kind)).map(c => c[0]); for (const b of list) { out.push(b); const m = b.match(/^(\w+) say /), o = m ? live.filter(L => !m[1].includes(L)) : []; if (minSeconds && o.length) out.push(o[r % o.length] + ' ' + rx[r++ % 3]); } list.length = 0; list.push(...out); }
    const dur = b => { const [, act, ...rest] = b.split(' '); return act === 'say' ? Math.max(2, 1 + rest.length * 0.33) : DUR[act] || 1.2; };
    list.forEach(b => total += dur(b)); while (total < minSeconds) { list.push(fin[k++ % 3]); total += dur(list[list.length - 1]); }
    for (const beat of list) {
      const [ws, act, ...rest] = beat.split(' '), arg = rest.join(' '), D = dur(beat), n = Math.round(D * 12), W2 = ws === '*' ? Object.keys(who) : ws === '-' ? [] : [...ws];
      const from = {}; W2.forEach(L => from[L] = who[L].x);
      for (let f = 0; f < n; f++, t += 1 / 12) {
        const u = (f + 1) / n, bubs = [];
        for (const L in who) {
          const o = who[L], it = o.it, on = W2.includes(L), my = on ? act : 'idle'; let dy = 0;
          if (on && (act === 'walk' || act === 'run' || act === 'drive')) { const to = +arg + W2.indexOf(L) * 70, e = act === 'drive' ? u : u * u * (3 - 2 * u), nx = from[L] + (to - from[L]) * e; if (Math.abs(to - from[L]) > 2) it.flip = to > from[L] ? 1 : -1; if (o.kind === 'car') it.a[0] += (nx - o.x) / 22 * it.flip; o.x = nx; }
          if (o.kind === 'fig') dy = poseFig(it, my === 'run' ? 'walk' : my, u, t); else if (o.kind === 'animal') dy = poseAni(it, my === 'walk' ? 'run' : my, u, t); else if (on && act === 'jump') dy = -60 * Math.abs(Math.sin(u * 6.2832));
          it.r = on && act === 'spin' ? u * 6.2832 : o.kind === 'car' && on && act === 'drive' ? Math.sin(t * 20) * 0.01 : 0; if (on && act === 'pulse') it.s = (o.s0 = o.s0 || it.s) * (1 + 0.25 * Math.sin(u * 12.57));
          it.x = o.x; it.y = o.y0 + dy; if (on && act === 'say' && u < 0.95) bubs.push({ id: it.id, text: arg });
        }
        if (ws === '-' && act === 'say' && u < 0.95) bubs.push({ id: null, text: arg });
        const fr = { it: capture(), bubs }; fr.thumb = thumb(fr); T.frames.push(fr);
      }
    }
    go(0);
  }
  const SCRIPTS = [
    ['Hello There', '👋', 'Day Hills', [['A', 'Blue Plain Stick', 200], ['B', 'Red Cap Stick', 760]], ['A walk 380', 'A say Hello there!', 'B wave', 'B walk 560', 'B say Nice hat. Oh wait, that is mine.', 'A nod', 'AB dance']],
    ['Dog Walk', '🐕', 'Day Hills', [['A', 'Green Beanie Stick', 160], ['D', 'Brown Dog', 60]], ['AD walk 420', 'A say Good dog. Sit.', 'D jump', 'A say That is not sitting.', 'D run 760', 'A walk 700', 'A say Wait for me!']],
    ['Bus Stop', '🚌', 'Day City', [['A', 'Purple Long Hair Stick', 300], ['B', 'Orange Bus', -160]], ['A say Is the bus late again?', 'B drive 520', 'A jump', 'A say It came!', 'A walk 480', 'B drive 1200', '- say She forgot to get on.']],
    ['Beach Day', '🏖️', 'Day Beach', [['A', 'Pink Ponytail Stick', 240], ['B', 'Teal Ball', 520], ['C', 'Red Umbrella', 760]], ['A walk 440', 'A say Catch!', 'B jump', 'A jump', 'A say I win. Probably.', 'A dance']],
    ['Night Walk', '🌙', 'Night City', [['A', 'Gray Top Hat Cape Stick', 120], ['B', 'Black Cat', 700]], ['A walk 420', 'A say What a quiet night.', 'B run 520', 'A jump', 'A say A cat! You scared me.', 'B nod', 'AB walk 800']],
    ['The Race', '🏁', 'Day Desert', [['A', 'Red Car', 60], ['B', 'Blue Motorbike', 60, 0.9], ['C', 'Black Cap Stick', 480]], ['C say Ready. Set. Go!', 'AB drive 1100', 'C jump', 'C say Too fast to see who won.', 'C dance']],
    ['Space Hello', '🚀', 'Night Space', [['A', 'Gray Helmet Stick', 300], ['R', 'Red Rocket', 720]], ['A walk 420', 'A say One small step.', 'A jump', 'A say One big hop!', 'R jump', 'A say Did the rocket just hop too?', 'A wave']],
    ['Forest Friends', '🌲', 'Day Forest', [['A', 'Brown Bear', 140], ['B', 'Orange Fox', 800], ['C', 'Gray Rabbit', 480]], ['A walk 360', 'B walk 640', 'C jump', '- say Three friends meet in the forest.', 'ABC jump', '- say Nobody knows why they are jumping.']],
    ['The King', '👑', 'Dawn Hills', [['K', 'Purple Crown Cape Stick', 480], ['A', 'Blue Plain Stick', 120]], ['A walk 330', 'A bow', 'K say Rise, good stick.', 'A say Thank you, King Stick.', 'K wave', 'AK dance']],
    ['Balloon', '🎈', 'Pastel Hills', [['A', 'Pink Bow Dress Stick', 300], ['B', 'Red Balloon', 360]], ['A say I love my balloon.', 'B jump', 'A say Come back!', 'A jump', 'A say Got it.', 'A dance']],
    ['Farm Morning', '🐄', 'Dawn Hills', [['A', 'Brown Cow', 200], ['B', 'Pink Pig', 520], ['C', 'Gray Sheep', 800], ['T', 'Green Tractor', -180]], ['- say Morning on the farm.', 'ABC nod', 'T drive 1150', 'ABC jump', '- say The tractor is always in a hurry.']],
    ['Underwater', '🫧', 'Day Underwater', [['A', 'Blue Helmet Stick', 300], ['B', 'Orange Star', 640]], ['A walk 460', 'A say Is that a starfish?', 'B spin', 'A say It is showing off.', 'B pulse', 'A wave']],
    ['Snow Day', '⛄', 'Winter Mountains', [['A', 'Red Beanie Scarf Stick', 220], ['B', 'Blue Beanie Scarf Stick', 740]], ['A walk 400', 'B walk 560', 'A say It is freezing!', 'B say Then let us dance to warm up.', 'AB dance']],
    ['Giraffe Problem', '🦒', 'Sunset Desert', [['G', 'Orange Giraffe', 520], ['A', 'Green Cap Stick', 180]], ['A walk 330', 'A say Can you see my house from up there?', 'G nod', 'A say Is the oven on?', 'G nod', 'A say Oh no.', 'A walk -80']],
    ['Train Time', '🚂', 'Autumn Hills', [['T', 'Red Train', -200], ['A', 'Black Top Hat Stick', 620]], ['A say The train is right on time.', 'T drive 420', 'A wave', 'A walk 520', 'T drive 1250', 'A say I was supposed to be on that.']],
    ['Music', '🎵', 'Candy Hills', [['A', 'Purple Spiky Stick', 360], ['B', 'Pink Music Note', 520], ['C', 'Blue Music Note', 600]], ['A say Listen. Music!', 'BC pulse', 'A dance', 'BC spin', 'A dance', 'A bow']],
    ['Knight and Dragon', '🐉', 'Storm Mountains', [['A', 'Gray Helmet Stick', 160], ['D', 'Green Dino', 760]], ['A walk 380', 'A say Halt, dragon!', 'D nod', 'D say I am a dinosaur.', 'A say Oh. Sorry. Carry on.', 'A bow', 'D jump']],
    ['Home', '🏠', 'Sunset Hills', [['H', 'Red House', 720], ['A', 'Blue Cap Stick', 80], ['D', 'Brown Dog', 20]], ['AD walk 460', 'A say Home at last.', 'D jump', 'A say Yes, dinner time.', 'AD walk 640']],
    ['Kite', '🪁', 'Day Hills', [['A', 'Orange Ponytail Stick', 300], ['K', 'Red Kite', 420]], ['A say Fly, kite, fly!', 'K jump', 'A jump', 'K spin', 'A say I did not teach it that.', 'A dance']],
    ['Plane', '✈️', 'Day Mountains', [['P', 'Blue Plane', -150], ['A', 'Black Plain Stick', 480]], ['A say Is it a bird?', 'P drive 480', 'A say It is a plane!', 'P drive 1200', 'A wave', '- say The End']],
  ];
  function itemDemo(d) {
    const name = d.name, fig = 'Blue Plain Stick';
    if (d.kind === 'fig') runScript('Day Hills', [['A', name, -40]], ['A walk 480', 'A say I am ' + name + '.', 'A wave', 'A jump', 'A dance', 'A bow', 'A walk 760', 'A nod', 'A walk 200', 'A jump', 'A say Thanks for watching!', 'A dance', 'A walk 1040']);
    else if (d.kind === 'animal') runScript('Day Hills', [['A', name, -80]], ['A run 480', '- say ' + name, 'A jump', 'A nod', 'A run 820', 'A jump', 'A run 160', 'A nod', 'A run 480', 'A jump', 'A jump', 'A run 1100']);
    else if (d.kind === 'car') runScript('Day City', [['A', name, -160]], ['A drive 480', '- say ' + name, d.t === 8 ? 'A jump' : 'A drive 560', 'A drive 1150', 'A drive 480', 'A jump', 'A drive -150', 'A drive 480', '- say Off we go!', 'A drive 1250']);
    else if (d.kind === 'prop') runScript('Day Hills', [['P', name, 600], ['A', fig, 60]], ['A walk 420', 'A say Look! A ' + name.toLowerCase() + '.', 'P jump', 'A jump', 'A dance', 'P spin', 'A nod', 'A walk 760', 'A say I like it from this side too.', 'P pulse', 'A wave', 'P jump', 'A dance']);
    else if (d.kind === 'fx') runScript('Night Hills', [['P', name, 480], ['A', fig, 300]], ['P pulse', 'A say ' + name + '!', 'P spin', 'P jump', 'A dance', 'P pulse', 'A jump', 'P spin', 'A wave', 'P jump', 'A say One more time!', 'P spin', 'A dance']);
    else runScript(name, [['A', fig, -40], ['B', 'Red Cap Stick', 1000]], ['- say ' + name, 'A walk 380', 'B walk 580', 'A wave', 'B wave', 'AB dance', 'A say What a view.', 'B nod', 'AB walk 200', 'AB jump', 'B say Race you back!', 'AB walk 700', 'AB dance']);
  }
  // ---------- undo and saving ----------
  const snapState = () => JSON.stringify({ items: T.items, bg: T.bg, frames: T.frames, cur: T.cur, speed: T.speed, uid: T.uid, music: T.music || 'none' });
  function load(s) { Object.assign(T, JSON.parse(s)); sel = sel && T.items.find(i => i.id === sel.id) || null; refresh(); }
  let saveT = 0;
  function commit() { hist.length = hi + 1; hist.push(snapState()); if (hist.length > 40) hist.shift(); hi = hist.length - 1; clearTimeout(saveT); saveT = setTimeout(() => idb.set('two', hist[hi]), 500); refresh(); }
  // ---------- view and pointer ----------
  function fit() { const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); cv.width = Math.max(2, r.width * dpr); cv.height = Math.max(2, r.height * dpr); const s = Math.min(cv.width / W, cv.height / H); view = { s, ox: (cv.width - W * s) / 2, oy: (cv.height - H * s) / 2, dpr }; dirty = true; }
  const toWorld = e => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) * view.dpr - view.ox) / view.s, ((e.clientY - r.top) * view.dpr - view.oy) / view.s]; };
  const toLocal = (it, p) => { const dx = p[0] - it.x, dy = p[1] - it.y, c = Math.cos(-it.r), s = Math.sin(-it.r); return [(dx * c - dy * s) / (it.s * it.flip), (dx * s + dy * c) / it.s]; };
  const toScene = (it, q) => { const x = q[0] * it.s * it.flip, y = q[1] * it.s, c = Math.cos(it.r), s = Math.sin(it.r); return [it.x + x * c - y * s, it.y + x * s + y * c]; };
  function handles(it) {
    const k = defOf(it).kind;
    if (k === 'fig') { const j = figJoints(it); return [['head', j.head], ['sh', j.sh], ['aL1', j.aL1], ['aL2', j.aL2], ['aR1', j.aR1], ['aR2', j.aR2], ['lL1', j.lL1], ['lL2', j.lL2], ['lR1', j.lR1], ['lR2', j.lR2]]; }
    if (k === 'animal') { const j = aniJoints(it); return [['f1', j.f1], ['f2', j.f2], ['b1', j.b1], ['b2', j.b2], ['hd', j.hd], ['tl', j.tl]]; }
    return [];
  }
  const ang = (from, to) => Math.atan2(to[0] - from[0], to[1] - from[1]);
  function ik(base, target, l1, l2, bend) { const dx = target[0] - base[0], dy = target[1] - base[1], d = clamp(Math.hypot(dx, dy), Math.abs(l1 - l2) + 0.5, l1 + l2 - 0.5), b = Math.atan2(dx, dy), A1 = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), u = b + bend * A1, e = [base[0] + Math.sin(u) * l1, base[1] + Math.cos(u) * l1]; return [u, ang(e, [base[0] + Math.sin(b) * d, base[1] + Math.cos(b) * d])]; }
  function dragHandle(it, h, p) {
    const q = toLocal(it, p), a = it.a;
    if (defOf(it).kind === 'fig') {
      const j = figJoints(it);
      if (h === 'head') a[1] = Math.atan2(q[0] - j.sh[0], -(q[1] - j.sh[1])) - a[0]; else if (h === 'sh') a[0] = clamp(Math.atan2(q[0], -q[1]), -1.5, 1.5);
      else { const leg = h[0] === 'l', i = { aL: 2, aR: 4, lL: 6, lR: 8 }[h.slice(0, 2)], base = leg ? [0, 0] : j.sh; if (h[2] === '1') { const d = a[i + 1] - a[i]; a[i] = ang(base, q); a[i + 1] = a[i] + d; } else [a[i], a[i + 1]] = ik(base, q, leg ? j.ul : j.ua, leg ? j.ll : j.la, leg ? 1 : (i === 2 ? -1 : 1)); }
    } else { const j = aniJoints(it); if (h === 'hd') a[4] = Math.atan2(q[0] - j.F[0], -(q[1] - j.F[1])) - 0.7; else if (h === 'tl') a[5] = Math.atan2(-(q[1] - j.B[1]), -(q[0] - j.B[0])) - 0.6; else a[{ f1: 0, f2: 1, b1: 2, b2: 3 }[h]] = ang(h[0] === 'f' ? j.F : j.B, q); }
  }
  function hit(p) {
    if (sel) for (const [n, q] of handles(sel)) { const w = toScene(sel, q); if (Math.hypot(w[0] - p[0], w[1] - p[1]) < 22 / Math.max(0.5, view.s / view.dpr)) return { it: sel, h: n }; }
    for (const it of zSorted(T.items).reverse()) { if (it.lock) continue; const q = toLocal(it, p), k = defOf(it).kind, box = k === 'text' ? [-160, -60, 160, 14] : k === 'fig' ? [-50, -150 * it.p.body - 30, 50, 100 * it.p.leg] : k === 'animal' ? [-90, -110, 110, 90] : k === 'fx' ? [-45, -45, 45, 45] : [-115, -190, 135, 20]; if (q[0] > box[0] && q[0] < box[2] && q[1] > box[1] && q[1] < box[3]) return { it }; }
    return null;
  }
  let drag = null;
  cv.addEventListener('pointerdown', e => {
    if (playing) return stop(); cv.setPointerCapture(e.pointerId); const p = toWorld(e), h = hit(p);
    if (!h) { if (sel) { sel = null; refresh(); } return; }
    if (sel !== h.it) { sel = h.it; refresh(); } drag = { h: h.h, p, x: sel.x, y: sel.y, moved: false };
  });
  cv.addEventListener('pointermove', e => { if (!drag || !sel) return; const p = toWorld(e); if (Math.hypot(p[0] - drag.p[0], p[1] - drag.p[1]) > 3) drag.moved = true; if (!drag.moved) return; if (drag.h) dragHandle(sel, drag.h, p); else { sel.x = clamp(drag.x + p[0] - drag.p[0], -200, W + 200); sel.y = clamp(drag.y + p[1] - drag.p[1], -100, H + 100); } dirty = true; });
  const end = () => { if (drag && drag.moved) commit(); drag = null; }; cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  function render() {
    if (!opened) return; requestAnimationFrame(render);
    if (playing) { const i = Math.floor((performance.now() - playing.t0) / 1000 * T.speed); if (i !== playing.i) { if (i >= T.frames.length) { if (playing.loop) playing.t0 = performance.now(); else return stop(); } else { playing.i = i; apply(T.frames[i]); if (T.frames[i].sfx) snd.sfx(T.frames[i].sfx); } } }
    if (!dirty) return; dirty = false; cx.setTransform(1, 0, 0, 1, 0, 0); cx.fillStyle = '#8e8e93'; cx.fillRect(0, 0, cv.width, cv.height); cx.setTransform(view.s, 0, 0, view.s, view.ox, view.oy); cx.save(); cx.beginPath(); cx.rect(0, 0, W, H); cx.clip();
    const cf = T.frames[playing ? playing.i : T.cur], gh = ghost && !playing && cf ? T.items.filter(it => { const s = cf.it[it.id]; return s && (Math.abs(s.x - it.x) + Math.abs(s.y - it.y) + Math.abs(s.r - it.r) + s.a.reduce((n, v, i) => n + Math.abs(v - it.a[i]), 0) > 0.01 || s.flip !== it.flip); }).map(it => ({ ...it, ...cf.it[it.id] })) : null;
    drawScene(cx, { frame: cf, ghost: gh }); if (grid && !playing) { cx.strokeStyle = 'rgba(0,0,0,.18)'; cx.lineWidth = 1 / view.s; cx.beginPath(); for (let x = 60; x < W; x += 60) { cx.moveTo(x, 0); cx.lineTo(x, H); } for (let y = 60; y < H; y += 60) { cx.moveTo(0, y); cx.lineTo(W, y); } cx.stroke(); } cx.restore();
    if (sel && !playing) { cx.fillStyle = '#007aff'; cx.strokeStyle = '#ffffff'; cx.lineWidth = 2 / view.s; const z = 4.5 / (view.s / view.dpr); for (const [, q] of handles(sel)) { const w = toScene(sel, q); cx.fillRect(w[0] - z, w[1] - z, z * 2, z * 2); cx.strokeRect(w[0] - z, w[1] - z, z * 2, z * 2); } cx.fillRect(sel.x - z * 0.7, sel.y - z * 0.7, z * 1.4, z * 1.4); }
  }
  function play(loop = true) { if (!T.frames.length) return toast('Tap Snap to take a picture first.'); sel = null; playing = { t0: performance.now(), i: -1, loop: loop && loopOn, keep: capture() }; snd.music(T.music || 'none'); $('#twoPlay').textContent = '■'; refresh(); }
  function stop() { if (!playing) return; snd.music('none'); apply({ it: playing.keep }); playing = null; $('#twoPlay').textContent = '▶'; refresh(); }
  // ---------- interface ----------
  function nudge(dx, dy) { if (!sel) return toast('Tap something first.'); sel.x += dx; sel.y += dy; dirty = true; clearTimeout(nudge.t); nudge.t = setTimeout(commit, 400); }
  const need = fn => () => sel ? fn(sel) : toast('Tap something first.');
  function addSheet(cat) {
    const pickIt = d => { recent = [d, ...recent.filter(x => x !== d)].slice(0, 12); const it = make(d, W / 2 + (Math.random() - 0.5) * 200); T.items.push(it); sel = it; snd.sfx('pop'); commit(); };
    if (cat === '🎲 Surprise') { closeSheet(); return pickIt(LIB[(Math.random() * 900) | 0]); }
    if (cat === '🔤 Text') { closeSheet(); return alertBox('Add text', 'Type the words. You can move, resize and color them.', 'Add', text => { const it = make(EXTRA[0]); it.text = text; it.y = 120; T.items.push(it); sel = it; commit(); }, { value: 'Hello!' }); }
    addSheet.cat = cat || addSheet.cat || 'People'; const cats = ['🎲 Surprise', '🔤 Text', 'Recent', 'People', 'Animals', 'Vehicles', 'Props', 'Sprites', 'Backgrounds'];
    openSheet('Add to the scene', cats.map(c => [c + (LIB.some(d => d.cat === c) ? ' ' + LIB.filter(d => d.cat === c).length : ''), c === addSheet.cat, () => addSheet(c)]), g => (addSheet.cat === 'Recent' ? recent : LIB.filter(d => d.cat === addSheet.cat)).forEach(d => item(g, d.emoji, d.name, () => {
      closeSheet(); alertBox(d.name, 'Add it to your scene, or watch a short demo of it? A demo replaces the scene.', d.kind === 'bg' ? 'Use it' : 'Add it', () => { if (d.kind === 'bg') T.bg = { t: d.t, pal: d.pal, gy: T.bg.gy }; else return pickIt(d); snd.sfx('pop'); commit(); },
        { no: '▶ Demo', onNo: () => { itemDemo(d); commit(); play(false); } });
    }, { bg: `linear-gradient(${d.color} 0 12px, var(--cell) 12px)` })));
  }
  function slider(g, label, min, max, get, set) { const w = el('label', 'slide', label), r = el('input'); r.type = 'range'; r.min = min; r.max = max; r.step = (max - min) / 200; r.value = get(); r.id = 'tw' + label.replace(/\W/g, ''); w.htmlFor = r.id; w.style.gridColumn = '1/-1'; r.oninput = () => { set(+r.value); dirty = true; }; r.onchange = commit; w.append(r); g.append(w); }
  function configSheet() {
    if (!sel) return bgSheet(); const it = sel, k = defOf(it).kind;
    openSheet('Adjust ' + defOf(it).name, [], g => {
      slider(g, 'Size', 0.3, 3, () => it.s, v => it.s = v); slider(g, 'Turn', -3.1416, 3.1416, () => it.r, v => it.r = v); slider(g, 'Line thickness', 2, 16, () => it.lw, v => it.lw = v); slider(g, 'See-through', 0.1, 1, () => it.o == null ? 1 : it.o, v => it.o = v);
      if (k === 'fig' || k === 'animal') { slider(g, 'Head', 0.5, 2, () => it.p.head, v => it.p.head = v); slider(g, k === 'fig' ? 'Arms' : 'Neck', 0.5, 2, () => it.p.arm, v => it.p.arm = v); slider(g, 'Legs', 0.5, 2, () => it.p.leg, v => it.p.leg = v); slider(g, 'Body', 0.5, 2, () => it.p.body, v => it.p.body = v); }
      if (k === 'car') slider(g, 'Wheels', -3.1416, 3.1416, () => it.a[0], v => it.a[0] = v);
      const again = fn => () => { fn(); commit(); configSheet(); };
      if (k === 'fig') { g.append(el('div', 'wide', 'Face')); FACES.forEach((n, i) => item(g, ['🙂', '😐', '😮', '🙁', '⬜'][i], n, again(() => it.p.face = i), { on: it.p.face === i, sw: 1 }));
        g.append(el('div', 'wide', 'Hat or hair')); HATS.forEach((n, i) => item(g, '', n, again(() => it.p.hat = i), { on: it.p.hat === i, sw: 1 })); g.append(el('div', 'wide', 'Outfit')); OUTFITS.forEach((n, i) => item(g, '', n || 'None', again(() => it.p.outfit = i), { on: it.p.outfit === i, sw: 1 })); }
      g.append(el('div', 'wide', 'Color')); [...COL.map(c => c[1]), ...A.COLORS].forEach(c => item(g, '', '', again(() => it.color = c), { bg: c, sw: 1, on: it.color === c, aria: 'color ' + c }));
      g.append(el('div', 'wide', 'More')); item(g, '↔️', 'Flip', again(() => it.flip *= -1)); item(g, '⬆️', 'To front', again(() => it.z = Math.max(0, ...T.items.map(q => q.z || 0)) + 1)); item(g, '⬇️', 'To back', again(() => it.z = Math.min(0, ...T.items.map(q => q.z || 0)) - 1));
      item(g, '🧍', 'Reset pose', again(() => { it.a = k === 'fig' ? [...FIG0] : k === 'animal' ? [...ANI0] : [0]; it.r = 0; }));
    });
  }
  function bgSheet() {
    openSheet('Background', [], g => { g.append(el('div', 'wide', 'Place')); SCENES.forEach((n, i) => item(g, '🏞️', n, () => { T.bg.t = i; commit(); bgSheet(); }, { on: T.bg.t === i, sw: 1 })); g.append(el('div', 'wide', 'Colors')); PALS.forEach((p, i) => item(g, '', p[0], () => { T.bg.pal = i; commit(); bgSheet(); }, { on: T.bg.pal === i, sw: 1, bg: `linear-gradient(${p[1]},${p[2]} 60%,${p[3]} 60%)`, cls: 'pic' }));
      slider(g, 'Ground height', 250, 520, () => T.bg.gy, v => T.bg.gy = v); });
  }
  function words() {
    const f = T.frames[T.cur]; if (!f) return toast('Take a picture first. Then add words to it.'); const id = sel ? sel.id : null, mine = bubsOf(f).find(b => b.id === id); let style = (mine && mine.style) || 'say', hold = T.speed, text = mine ? mine.text : '';
    const put = t => { for (let i = T.cur; i < Math.min(T.frames.length, T.cur + hold); i++) { const fr = T.frames[i]; fr.bubs = bubsOf(fr).filter(b => b.id !== id); if (t) fr.bubs.push({ id, text: t, style }); fr.thumb = thumb(fr); } closeSheet(); commit(); };
    const show = () => openSheet('Words for picture ' + (T.cur + 1), [], g => {
      const w = el('div', 'wide', `<label for="bubbleText">What ${sel ? defOf(sel).name + ' says' : 'the words at the top say'}</label>`), inp = el('input'); inp.id = 'bubbleText'; inp.type = 'text'; inp.maxLength = 80; inp.value = text; inp.autocomplete = 'off'; inp.oninput = () => text = inp.value; inp.onkeydown = e => { if (e.key === 'Enter') put(inp.value.trim()); };
      const ok = el('button', 'big', 'Add words'); ok.onclick = () => put(inp.value.trim()); w.append(inp, ok); g.append(w);
      g.append(el('div', 'wide', 'Style')); [['say', '💬', 'Say'], ['shout', '📣', 'Shout']].forEach(([k, e, n]) => item(g, e, n, () => { style = k; show(); }, { on: style === k }));
      g.append(el('div', 'wide', 'How long')); [[1, '1️⃣', 'This picture'], [T.speed, '⏱️', '1 second'], [T.speed * 2, '⏱️', '2 seconds'], [99999, '♾️', 'Rest of movie']].forEach(([n, e, l]) => item(g, e, l, () => { hold = n; show(); }, { on: hold === n }));
      if (mine) item(g, '🗑️', 'No words', () => put('')); setTimeout(() => inp.focus(), 50);
    });
    show();
  }
  function card(endCard) { alertBox(endCard ? 'The End card' : 'Title card', 'Words to show for two seconds.', 'Add', text => { if (!T.frames.length) { const f = { it: capture(), bubs: [] }; f.thumb = thumb(f); T.frames.push(f); T.cur = 0; } const src = T.frames[endCard ? T.frames.length - 1 : 0], add = Array.from({ length: T.speed * 2 }, () => { const f = { it: JSON.parse(JSON.stringify(src.it)), bubs: [{ id: null, text, style: 'title' }] }; apply(f); f.thumb = thumb(f); return f; }); if (endCard) T.frames.push(...add); else { T.frames.unshift(...add); T.cur += add.length; } go(T.cur); commit(); }, { value: endCard ? 'The End' : 'My Stick Movie' }); }
  function soundSheet() {
    const f = T.frames[T.cur];
    openSheet('Sounds', [], g => { g.append(el('div', 'wide', f ? 'A sound for this picture' : 'Take a picture first to give it a sound.'));
      if (f) { item(g, '🚫', 'None', () => { delete f.sfx; commit(); soundSheet(); }, { on: !f.sfx }); A.SFX.forEach(([id, e, n]) => item(g, e, n, () => { snd.sfx(id); f.sfx = id; commit(); soundSheet(); }, { on: f.sfx === id })); }
      g.append(el('div', 'wide', 'Music for the whole movie')); A.MUSIC.forEach(([id, e, n]) => item(g, e, n, () => { T.music = id; commit(); soundSheet(); }, { on: (T.music || 'none') === id })); });
  }
  const groundY = it => { const k = defOf(it).kind; return k === 'fig' ? T.bg.gy - 92 * it.p.leg * it.s : k === 'animal' ? T.bg.gy - SPECIES[defOf(it).sp][2] * 1.5 * it.p.leg * it.s : T.bg.gy; };
  function paste() { if (!clip) return toast('Copy something first.'); const c = JSON.parse(clip); c.id = T.uid++; c.x = clamp(c.x + 60, 40, W - 40); delete c.lock; T.items.push(c); sel = c; commit(); }
  function layers() { openSheet('Everything in the scene', [], g => { const b = el('div'); b.style.gridColumn = '1/-1'; g.append(b); const list = zSorted(T.items).reverse(); if (!list.length) return g.append(el('div', 'wide plain', 'Nothing here yet. Tap ＋ to add something.'));
    rowList(b, ['Front to back', ...list.map(it => [it.lock ? '🔒' : defOf(it).emoji, defOf(it).kind === 'text' ? '“' + it.text + '”' : defOf(it).name, () => { closeSheet(); if (it.lock) { delete it.lock; toast('Unlocked.'); } sel = it; commit(); }, { go: sel === it }])]); }); }
  function more() {
    openSheet('More', [], g => { const b = el('div'); b.style.gridColumn = '1/-1'; g.append(b); const go2 = fn => () => { closeSheet(); fn(); }, ns = fn => go2(() => sel ? (fn(sel), commit()) : toast('Tap something first.'));
      rowList(b, ['Selected thing', ['⬇️', 'Stand on the ground', ns(it => { it.y = groundY(it); it.r = 0; })], ['🪞', 'Mirror pose', ns(it => { if (defOf(it).kind === 'fig') { const a = it.a; it.a = [-a[0], -a[1], -a[4], -a[5], -a[2], -a[3], -a[8], -a[9], -a[6], -a[7]]; } })], ['🎲', 'Random pose', ns(it => { if (defOf(it).kind === 'fig') it.a = it.a.map((v, i) => i < 2 ? (Math.random() - 0.5) * 0.5 : (Math.random() - 0.5) * (i < 6 ? 5 : 1.6)); })],
        ['🔒', 'Lock', ns(it => { it.lock = 1; sel = null; })], ['🔓', 'Unlock everything', go2(() => { T.items.forEach(i => delete i.lock); commit(); })], ['📋', 'Everything in the scene', go2(layers)],
        'Pictures', ['🔔', 'Sounds and music', go2(soundSheet)], ['⏸️', 'Hold this picture', go2(() => { const f = T.frames[T.cur]; if (!f) return toast('Take a picture first.'); T.frames.splice(T.cur + 1, 0, ...Array.from({ length: 6 }, () => JSON.parse(JSON.stringify(f)))); T.cur += 6; commit(); })], ['⏮️', 'First picture', go2(() => go(0))], ['⏭️', 'Last picture', go2(() => go(T.frames.length - 1))],
        ['🔤', 'Title card', go2(() => card(false))], ['🏁', 'The End card', go2(() => card(true))], 'View', ['🔁', 'Loop when playing', () => { loopOn = !loopOn; more(); }, { sw: loopOn }], ['#️⃣', 'Grid lines', () => { grid = !grid; dirty = true; more(); }, { sw: grid }]]); });
  }
  function demoSheet() {
    openSheet('2D demos', [], g => { g.append(el('div', 'wide plain', 'These 20 are little scenes. Every one of the 1000 things in Add also has its own demo.'));
      SCRIPTS.forEach(([name, emoji, bgN, cast, beats]) => item(g, emoji, `${name}<small>Scene · 0:40</small>`, () => { closeSheet(); runScript(bgN, cast, beats, 40); commit(); play(false); })); });
  }
  const moves = () => sel ? openSheet('Pick a move', [], g => (defOf(sel).kind === 'fig' ? ['walk', 'wave', 'jump', 'dance', 'say', 'nod', 'bow'] : defOf(sel).kind === 'animal' ? ['run', 'jump', 'nod'] : ['jump', 'spin', 'pulse']).forEach(m => item(g, '🕺', m[0].toUpperCase() + m.slice(1), () => {
    closeSheet(); const it = sel, k = defOf(it).kind, y0 = it.y, x0 = it.x, s0 = it.s, n = 24, add = [];
    for (let f = 1; f <= n; f++) { const u = f / n, t = f / 12; let dy = k === 'fig' ? poseFig(it, m === 'run' ? 'walk' : m, u, t) : k === 'animal' ? poseAni(it, m, u, t) : m === 'jump' ? -60 * Math.abs(Math.sin(u * 6.2832)) : 0; if (m === 'walk' || m === 'run') it.x = x0 + 160 * u * it.flip; if (m === 'spin') it.r = u * 6.2832; if (m === 'pulse') it.s = s0 * (1 + 0.25 * Math.sin(u * 12.57)); it.y = y0 + dy; const fr = { it: capture(), bubs: [] }; fr.thumb = thumb(fr); add.push(fr); }
    it.y = y0; it.r = 0; it.s = s0; T.frames.splice(T.cur + 1, 0, ...add); T.cur += n; snd.sfx('tada'); commit(); toast(n + ' pictures added.');
  }))) : toast('Tap something first.');
  async function frameCanvas(each) { const c2 = el('canvas'); c2.width = W; c2.height = H; const x2 = c2.getContext('2d', { willReadFrequently: true }), keep = capture(); $('#xprog').hidden = false; let stopIt = false; $('#xCancel').onclick = () => stopIt = true;
    try { for (let i = 0; i < T.frames.length; i++) { if (stopIt) return false; apply(T.frames[i]); drawScene(x2, { frame: T.frames[i] }); await each(c2, x2, i); const p = Math.round((i + 1) / T.frames.length * 100); $('#xprog .bar i').style.width = p + '%'; $('#xText').textContent = `Making your video… ${p}%`; if (i % 4 === 0) await sleep(0); } return true; } finally { apply({ it: keep }); $('#xprog').hidden = true; } }
  const done = (blob, name, note) => { api.lastExport = blob; A.showResult('Your video', el('div', 'wide plain', `Your video is ready: <b>${name}</b> (${(blob.size / 1048576).toFixed(1)} MB).<br>${note}`), blob, name); };
  async function exportAs(kind) {
    if (!T.frames.length) return toast('Take some pictures first.');
    if (kind === 'avi') { const jp = []; if (await frameCanvas(async c2 => { const b = await new Promise(r => c2.toBlob(r, 'image/jpeg', 0.88)); jp.push(new Uint8Array(await b.arrayBuffer())); })) done(new Blob([A.buildAVI(jp, W, H, T.speed)], { type: 'video/x-msvideo' }), 'stick-movie.avi', 'Motion JPEG, no sound.'); }
    else if (kind === 'flv') { if (!window.CompressionStream) return toast('This browser cannot make FLV files. Try Chrome or Edge.'); const tags = []; if (await frameCanvas(async (c2, x2) => { tags.push(await A.flvFrame(c2, x2)); })) done(new Blob(A.buildFLV(tags, T.speed), { type: 'video/x-flv' }), 'stick-movie.flv', 'Flash Screen Video, no sound.'); }
    else if (kind === 'png') { const c2 = el('canvas'); c2.width = W; c2.height = H; drawScene(c2.getContext('2d'), { frame: T.frames[T.cur] }); c2.toBlob(b => { const i = el('img'); i.src = URL.createObjectURL(b); i.alt = 'Your picture'; A.showResult('Your picture', i, b, 'stick-picture.png'); }); }
    else { if (!window.MediaRecorder) return toast('This browser cannot record video. Try AVI.'); const c2 = el('canvas'); c2.width = W; c2.height = H; const x2 = c2.getContext('2d'); drawScene(x2, { frame: T.frames[0] });
      const mime = ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m)), rec = new MediaRecorder(c2.captureStream(30), mime ? { mimeType: mime, videoBitsPerSecond: 4e6 } : undefined), ch = []; rec.ondataavailable = e => e.data.size && ch.push(e.data); const fin = new Promise(r => rec.onstop = r);
      rec.start(); const ok = await frameCanvas(async () => { await sleep(1000 / T.speed); }); await sleep(250); rec.stop(); await fin; if (!ok) return; const type = (rec.mimeType || 'video/webm').split(';')[0]; done(new Blob(ch, { type }), 'stick-movie.' + (type.includes('mp4') ? 'mp4' : 'webm'), type.includes('mp4') ? 'MP4 from this browser.' : 'This browser records WebM instead of MP4.'); }
  }
  const exportSheet = () => openSheet('Export 2D movie', [], g => { const b = el('div'); b.style.gridColumn = '1/-1'; g.append(b); const go2 = k => () => { closeSheet(); exportAs(k); }; rowList(b, ['Video (960 x 540)', ['🎞️', 'MP4', go2('mp4'), { note: 'Recorded by the browser' }], ['📼', 'AVI', go2('avi'), { note: 'Motion JPEG, no sound' }], ['⚡', 'FLV', go2('flv'), { note: 'Flash video, no sound' }], 'Picture', ['🖼️', 'This picture (PNG)', go2('png')]]); });
  function menu() {
    openSheet('2D Studio', [], g => { const b = el('div'); b.style.gridColumn = '1/-1'; g.append(b); const go2 = fn => () => { closeSheet(); fn(); };
      rowList(b, ['Movie', ['🎞️', 'Demos', go2(demoSheet), { note: '20 scenes, plus a demo for every item' }], ['📤', 'Export video', go2(exportSheet)], ['🆕', 'New 2D movie', go2(() => alertBox('Start a new 2D movie?', 'Undo brings the old one back.', 'New movie', () => { T.items = []; T.frames = []; T.cur = -1; sel = null; commit(); }, { red: 1 })), { red: 1 }],
        'Pictures', ['🧹', 'Remove all pictures', go2(() => { T.frames = []; T.cur = -1; commit(); }), { red: 1 }], ['◀◀', 'Reverse the movie', go2(() => { T.frames.reverse(); go(0); commit(); })], 'Help', ['🎬', 'Credits', go2(() => A.listSheet('Credits', [['Produced by', 'Jack Orville Rose Jr.'], ['App', 'Clay Studio 2D']]))], ['⌨️', 'Keys', go2(() => A.listSheet('2D keys', [['Take a picture', 'R or Enter'], ['Move the selected thing', 'Arrow keys'], ['Big / tiny steps', 'Shift / Alt'], ['Play or stop', 'Space'], ['Previous / next picture', ', and .'], ['Delete', 'Delete'], ['Undo / redo', 'Ctrl+Z / Ctrl+Y'], ['Flip', 'F'], ['Bigger / smaller', '+ and -'], ['Back to the start page', 'Esc']]))]]); });
  }
  function refresh() {
    dirty = true; const n = T.frames.length, st = $('#twoStrip'), tl = $('#twoTools'); st.innerHTML = ''; tl.innerHTML = '';
    $('#twoHint').innerHTML = `<b>2D Studio</b><span>${sel ? defOf(sel).name + ': drag it, or drag the blue squares to pose it.' : 'Tap ＋ to add stick figures, animals, cars and more.'}</span>`;
    $('#twoUndo').disabled = hi <= 0; $('#twoRedo').disabled = hi >= hist.length - 1; const sc = $('#twoScrub'); sc.max = Math.max(0, n - 1); sc.value = Math.max(0, T.cur); sc.disabled = n < 2; $('#twoCount').textContent = n ? `${T.cur + 1} / ${n}` : '0 / 0'; $('#twoPad').hidden = !sel || !!playing;
    if (!n) st.append(el('div', 'fr empty', 'Your pictures show up here')); const lo = n > 150 ? Math.max(0, Math.min(n - 120, T.cur - 40)) : 0, hiF = n > 150 ? lo + 120 : n;
    for (let i = lo; i < hiF; i++) { const f = T.frames[i], b = el('button', 'fr' + (i === T.cur ? ' on' : ''), `<b>${i + 1}</b>` + (bubsOf(f).length ? '<i>💬</i>' : '')); b.style.backgroundImage = `url(${f.thumb})`; b.onclick = () => go(i); st.append(b); }
    const on = st.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const chip = (e, n2, fn, state) => { const b = el('button', 'chip' + (state === true ? ' on tg' : state === false ? ' act tg' : ' act'), `<span>${e}</span><em>${n2}</em>`); b.title = n2; b.dataset.n = n2; b.onclick = fn; tl.append(b); };
    chip('✨', 'Magic', () => magic()); chip('👻', 'Ghost', () => { ghost = !ghost; refresh(); }, ghost); chip({ 6: '🐢', 12: '🚶', 18: '🐇', 24: '🚀' }[T.speed], { 6: 'Slow', 12: 'Normal', 18: 'Fast', 24: 'Zoom' }[T.speed], () => { T.speed = { 6: 12, 12: 18, 18: 24, 24: 6 }[T.speed]; commit(); });
    chip('💬', 'Words', words); chip('🎛️', 'Adjust', configSheet); chip('🕺', 'Moves', moves); chip('🏞️', 'Background', bgSheet); chip('↔️', 'Flip', need(it => { it.flip *= -1; commit(); })); chip('👯', 'Copy', need(it => { const c = JSON.parse(JSON.stringify(it)); c.id = T.uid++; c.x += 60; T.items.push(c); sel = c; commit(); }));
    chip('🗑️', 'Delete', need(it => { T.items = T.items.filter(q => q !== it); sel = null; commit(); })); chip('📄', 'Copy pic', () => { const f = T.frames[T.cur]; if (!f) return toast('Take a picture first.'); T.frames.splice(T.cur + 1, 0, JSON.parse(JSON.stringify(f))); T.cur++; commit(); });
    chip('❌', 'Delete pic', () => { if (!T.frames[T.cur]) return toast('No picture to delete.'); T.frames.splice(T.cur, 1); T.cur = Math.min(T.cur, T.frames.length - 1); if (T.frames[T.cur]) apply(T.frames[T.cur]); commit(); }); chip('♻️', 'Retake', () => { const f = T.frames[T.cur]; if (!f) return snap(); f.it = capture(); f.thumb = thumb(f); commit(); }); chip('🎞️', 'Demos', demoSheet); chip('📤', 'Export', exportSheet); chip('➕', 'More', more);
  }
  $('#twoBack').onclick = () => close(); $('#twoUndo').onclick = () => { if (hi > 0) load(hist[--hi]); }; $('#twoRedo').onclick = () => { if (hi < hist.length - 1) load(hist[++hi]); };
  $('#twoAdd').onclick = () => addSheet(); $('#twoMenu').onclick = menu; $('#twoSnap').onclick = snap; $('#twoPlay').onclick = () => playing ? stop() : play(); $('#twoScrub').oninput = e => go(+e.target.value);
  $('#twoCount').onclick = () => { const n = T.frames.length; if (n) alertBox('Jump to a picture', 'Type a number from 1 to ' + n + '.', 'Go', v => go((parseInt(v, 10) || 1) - 1), { value: String(T.cur + 1) }); };
  let padT = 0; const padDo = k => { const s = 10; if (k === 'l') nudge(-s, 0); if (k === 'r') nudge(s, 0); if (k === 'u') nudge(0, -s); if (k === 'd') nudge(0, s); if (sel && k === 'cw') { sel.r += 0.1; nudge(0, 0); } if (sel && k === 'ccw') { sel.r -= 0.1; nudge(0, 0); } if (sel && k === 'big') { sel.s = clamp(sel.s * 1.06, 0.2, 4); nudge(0, 0); } if (sel && k === 'small') { sel.s = clamp(sel.s / 1.06, 0.2, 4); nudge(0, 0); } };
  $('#twoPad').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b) return; clearInterval(padT); padDo(b.dataset.p); let w = 3; padT = setInterval(() => { if (w-- <= 0) padDo(b.dataset.p); }, 100); }); for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $('#twoPad').addEventListener(ev, () => clearInterval(padT));
  window.addEventListener('keydown', e => {
    if (!opened || /INPUT|TEXTAREA/.test(e.target.tagName) || !$('#sheet').hidden || !$('#alert').hidden) return; const k = e.key, c = e.ctrlKey || e.metaKey, s = e.shiftKey ? 40 : e.altKey ? 2 : 10, d = () => e.preventDefault();
    if (c && k.toLowerCase() === 'z') { d(); e.shiftKey ? $('#twoRedo').click() : $('#twoUndo').click(); } else if (c && k.toLowerCase() === 'y') { d(); $('#twoRedo').click(); }
    else if (c && k.toLowerCase() === 'd' && sel) { d(); clip = JSON.stringify(sel); paste(); } else if (c && k.toLowerCase() === 'c' && sel) { clip = JSON.stringify(sel); toast('Copied.'); } else if (c && k.toLowerCase() === 'v') paste(); else if (c) return;
    else if (k === 'Tab') { d(); const l = T.items.filter(i => !i.lock); if (l.length) { sel = l[(l.indexOf(sel) + 1) % l.length]; refresh(); } }
    else if (k === 'ArrowLeft') { d(); nudge(-s, 0); } else if (k === 'ArrowRight') { d(); nudge(s, 0); } else if (k === 'ArrowUp') { d(); nudge(0, -s); } else if (k === 'ArrowDown') { d(); nudge(0, s); }
    else if (k === 'r' || k === 'R' || k === 'Enter') { d(); snap(); } else if (k === ' ') { d(); playing ? stop() : play(); } else if (k === ',' || k === '[') go(T.cur - 1); else if (k === '.' || k === ']') go(T.cur + 1);
    else if ((k === 'Delete' || k === 'Backspace') && sel) { d(); T.items = T.items.filter(q => q !== sel); sel = null; commit(); } else if (k.toLowerCase() === 'f' && sel) { sel.flip *= -1; commit(); } else if ((k === '+' || k === '=') && sel) padDo('big'); else if (k === '-' && sel) padDo('small'); else if (k === 'Escape') playing ? stop() : sel ? (sel = null, refresh()) : close();
  });
  new ResizeObserver(() => opened && fit()).observe(cv);
  async function open() { $('#two').hidden = false; opened = true; if (!hist.length) { const s = await idb.get('two'); if (s) try { Object.assign(T, JSON.parse(s)); } catch (e) { } hist = [snapState()]; hi = 0; } fit(); refresh(); requestAnimationFrame(render); if (!T.items.length && !T.frames.length) toast('Tap ＋ to add a stick figure, or open the menu for demos.'); }
  function close() { stop(); opened = false; $('#two').hidden = true; A.onClose && A.onClose(); }
  const api = { open, close, LIB, T, SCRIPTS, runScript, itemDemo, snap, play, stop, magic, exportAs, make, commit, get sel() { return sel; }, set sel(v) { sel = v; refresh(); }, figJoints, dragHandle, lastExport: null };
  return api;
}
