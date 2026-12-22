// The painted world: skies, four depths of scenery, terrain, light and weather for all ten places
// (five overworlds and the five on the far side of the tear). Everything is drawn by code once, kept as
// pictures, and slid past the camera. Nothing here touches the simulation.
(function (H) {
  'use strict';
  if (typeof document === 'undefined') return;
  const { TS, T } = H;
  const VH = 540, TAU = Math.PI * 2;
  let VW = 960;
  const setW = H.setWeatherWidth;
  H.setWeatherWidth = (w) => { setW(w); VW = w; };

  // ------------------------------------------------------------------ small helpers
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mix = (a, b, k) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], k)).toString(16).padStart(2, '0')).join(''); };
  const rgba = (h, a) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${a})`; };
  function rng(seed) { let a = (seed * 2654435761) >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const hash = H.fx.hash;
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };

  // ------------------------------------------------------------------ the ten places
  // sky: top, middle, horizon. haze: what distance fades into. ink: the nearest silhouettes.
  // ground / deep: terrain near its surface and far inside. rim: light caught on edges. shade: how dark it is (0..1).
  const PAL = {
    forest:   { kind: 'forest', sky: ['#5f7678', '#a9bdb4', '#e6ead6'], sun: [0.66, 0.40, 44, '#fffbe6'], haze: '#d3dccb', ink: '#0c1211', ground: '#26302b', deep: '#0f1714', rim: '#dfeccb', accent: '#e9ffb0', shade: 0.10, rays: 1, giant: 'elk', birds: 1 },
    caves:    { kind: 'caves', sky: ['#0c161d', '#1b3a45', '#4b8a8f'], sun: [0.52, 0.10, 0, '#b9f3ee'], haze: '#3b6d74', ink: '#040809', ground: '#24393f', deep: '#050809', rim: '#7fd0cf', accent: '#7ff5e4', shade: 0.40, shaft: 1, giant: 'eel' },
    ruins:    { kind: 'ruins', sky: ['#7a6a58', '#cdaa7c', '#f6dfae'], sun: [0.34, 0.50, 58, '#fff3cf'], haze: '#ecd0a0', ink: '#18110b', ground: '#3b2d1f', deep: '#120c07', rim: '#ffe2ab', accent: '#ffd98a', shade: 0.10, rays: 1, giant: 'colossus', birds: 1 },
    factory:  { kind: 'factory', sky: ['#2b3541', '#6a6a69', '#e08a4a'], sun: [0.74, 0.58, 40, '#ffb46a'], haze: '#a37d60', ink: '#0a0d10', ground: '#333a40', deep: '#08090b', rim: '#ffb77a', accent: '#ffb25e', shade: 0.16, giant: 'walker' },
    peaks:    { kind: 'peaks', sky: ['#24405f', '#7fa3c2', '#e9f1f6'], sun: [0.28, 0.30, 30, '#ffffff'], haze: '#dbe7f0', ink: '#0f1a26', ground: '#33465a', deep: '#0d1621', rim: '#ffffff', accent: '#d8f1ff', shade: 0.06, aurora: 1, giant: 'whale', snow: 1 },
    forest2:  { kind: 'orchard', sky: ['#2a0d3c', '#8a2f63', '#ff9f73'], sun: [0.40, 0.56, 70, '#ffd9a0'], haze: '#e8846b', ink: '#16061c', ground: '#43193f', deep: '#120617', rim: '#ffc39a', accent: '#ffc08a', shade: 0.16, giant: 'elk', petals: '#ffb9a8' },
    caves2:   { kind: 'paper', sky: ['#c9bfa4', '#e6dcc2', '#f6efdc'], sun: [0.62, 0.36, 60, '#d9553b'], haze: '#efe6cf', ink: '#3a3024', ground: '#4c4030', deep: '#2a2219', rim: '#fff8e4', accent: '#e8603f', shade: 0, giant: 'whale' },
    ruins2:   { kind: 'clock', sky: ['#031a22', '#0f5560', '#7fe0cf'], sun: [0.60, 0.38, 78, '#d9fff2'], haze: '#4fb0a8', ink: '#03110f', ground: '#123b40', deep: '#030f12', rim: '#b9fff0', accent: '#a4ffe9', shade: 0.18, giant: 'colossus' },
    factory2: { kind: 'static', sky: ['#0c0720', '#3a1f7a', '#b58bff'], sun: [0.44, 0.50, 66, '#efe2ff'], haze: '#7a55cc', ink: '#07041a', ground: '#2a1a5c', deep: '#080418', rim: '#d5c2ff', accent: '#c9b0ff', shade: 0.22, giant: 'whale' },
    peaks2:   { kind: 'glass', sky: ['#3a1030', '#b85a86', '#ffe0ec'], sun: [0.70, 0.36, 48, '#ffffff'], haze: '#ffc7dc', ink: '#1f0a1a', ground: '#5a2648', deep: '#1a0815', rim: '#ffffff', accent: '#ffe3ef', shade: 0.06, giant: 'whale' },
    night:    { kind: 'forest', sky: ['#070b14', '#152231', '#3c5560'], sun: [0.70, 0.26, 34, '#f3f6e6'], haze: '#33505a', ink: '#04070a', ground: '#131d1f', deep: '#05080a', rim: '#a8c7c4', accent: '#d9ff9c', shade: 0, stars: 1, giant: 'elk' },
  };
  const DEPTH = [0.17, 0.36, 0.58, 0.82];        // how dark each layer of scenery is
  const PARA = [0.07, 0.16, 0.30, 0.50];         // how fast it slides past
  const palFor = (id, odd) => PAL[id + (odd ? '2' : '')] || PAL.forest;

  // ------------------------------------------------------------------ silhouettes
  // One wandering, tapering limb. Used for trunks, branches, roots and tentacles.
  function limb(g, x, y, ang, len, w0, w1, r, wob) {
    const n = Math.max(3, Math.round(len / 14)), L = [], R = [];
    let a = ang;
    for (let i = 0; i <= n; i++) {
      const k = i / n, w = lerp(w0, w1, k) / 2;
      L.push([x + Math.cos(a - Math.PI / 2) * w, y + Math.sin(a - Math.PI / 2) * w]); R.push([x + Math.cos(a + Math.PI / 2) * w, y + Math.sin(a + Math.PI / 2) * w]);
      if (i < n) { a += (r() - 0.5) * (wob === undefined ? 0.35 : wob); x += Math.cos(a) * len / n; y += Math.sin(a) * len / n; }
    }
    g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (const p of L) g.lineTo(p[0], p[1]); for (const p of R.reverse()) g.lineTo(p[0], p[1]); g.closePath(); g.fill();
    return [x, y, a];
  }
  function branches(g, x, y, a, len, w, r, depth, leaf) {
    const e = limb(g, x, y, a, len, w, w * 0.62, r);
    if (depth <= 0) { if (leaf) leaf(e[0], e[1]); return; }
    const n = r() < 0.35 ? 3 : 2;
    for (let i = 0; i < n; i++) branches(g, e[0], e[1], e[2] + (i - (n - 1) / 2) * (0.7 + r() * 0.5) + (r() - 0.5) * 0.3, len * (0.62 + r() * 0.2), w * 0.6, r, depth - 1, leaf);
  }
  function clump(g, x, y, s, r) { g.beginPath(); for (let i = 0; i < 9; i++) { const a = r() * TAU, d = Math.sqrt(r()) * s, q = s * (0.25 + r() * 0.35), cx = x + Math.cos(a) * d, cy = y + Math.sin(a) * d * 0.6; g.moveTo(cx + q, cy); g.arc(cx, cy, q, 0, TAU); } g.fill(); }
  function deadTree(g, x, base, h, r, leafy) {
    const w = h * (0.055 + r() * 0.03), lean = (r() - 0.5) * 0.22;
    for (let i = 0; i < 4; i++) limb(g, x + (i - 1.5) * w * 0.4, base - 4, (i < 2 ? Math.PI * 0.86 : Math.PI * 0.14) + (r() - 0.5) * 0.3, w * (1.4 + r()), w * 0.5, 1, r);
    const top = limb(g, x, base + 30, -Math.PI / 2 + lean * 0.4, h * 0.42 + 30, w * 1.25, w * 0.85, r, 0.16);
    const leaf = leafy ? (lx, ly) => clump(g, lx, ly, h * 0.085, r) : null;
    for (let i = 0; i < 2 + Math.floor(r() * 2); i++) { const s = r() < 0.5 ? -1 : 1, k = 0.45 + r() * 0.5; branches(g, lerp(x, top[0], k), lerp(base, top[1], k), -Math.PI / 2 + s * (0.8 + r() * 0.4), h * 0.15, w * 0.4, r, 1, leaf); }
    branches(g, top[0], top[1], top[2], h * 0.2, w * 0.85, r, h > 170 ? 3 : 2, leaf);
  }
  function pine(g, x, base, h, r, snow) {
    g.fillRect(x - h * 0.014, base - h, h * 0.028, h + 40);
    const n = Math.round(h / 13);
    g.beginPath();
    for (let i = 0; i < n; i++) { const k = i / n, y = base - h + k * h * 0.92, w = (0.04 + k * 0.23) * h * (0.75 + r() * 0.4), d = 6 + k * h * 0.06; g.moveTo(x, y - 7); g.quadraticCurveTo(x - w * 0.5, y + d * 0.3, x - w, y + d); g.lineTo(x - w * 0.45, y + d * 0.55); g.lineTo(x, y + d * 0.8); g.lineTo(x + w * 0.5, y + d * 0.55); g.lineTo(x + w * 0.95, y + d); g.quadraticCurveTo(x + w * 0.5, y + d * 0.3, x, y - 7); }
    g.fill();
    if (snow) { g.save(); g.fillStyle = snow; g.beginPath(); for (let i = 1; i < n; i += 2) { const k = i / n, y = base - h + k * h * 0.92, w = (0.04 + k * 0.23) * h * 0.55, d = 6 + k * h * 0.04; g.moveTo(x, y - 6); g.quadraticCurveTo(x - w * 0.6, y, x - w, y + d); g.quadraticCurveTo(x - w * 0.3, y + 1, x, y + 1); } g.fill(); g.restore(); }
  }
  // A bumpy line that joins up with itself after W, so the picture can repeat.
  function ridge(W, amp, rough, r) { const oct = []; for (let i = 1; i <= 6; i++) oct.push([Math.round(i * i * rough) + i, r() * TAU, amp / (i * 1.15)]); return (x) => { let v = 0; for (const o of oct) v += Math.sin(x / W * TAU * o[0] + o[1]) * o[2]; return v; }; }
  function hill(g, W, H0, base, f, step) { g.beginPath(); g.moveTo(-40, H0); for (let x = -40; x <= W + 40; x += step || 8) g.lineTo(x, base + f(x)); g.lineTo(W + 40, H0); g.closePath(); g.fill(); }
  function gear(g, x, y, R, teeth, rot, hole) {
    g.beginPath();
    for (let i = 0; i < teeth; i++) { const a = rot + i / teeth * TAU, d = TAU / teeth; g.lineTo(x + Math.cos(a) * R * 0.88, y + Math.sin(a) * R * 0.88); g.lineTo(x + Math.cos(a + d * 0.14) * R, y + Math.sin(a + d * 0.14) * R); g.lineTo(x + Math.cos(a + d * 0.46) * R, y + Math.sin(a + d * 0.46) * R); g.lineTo(x + Math.cos(a + d * 0.6) * R * 0.88, y + Math.sin(a + d * 0.6) * R * 0.88); }
    g.closePath();
    const spokes = teeth > 14 ? 6 : 5;
    for (let i = 0; i < spokes; i++) { const a0 = rot + (i + 0.13) / spokes * TAU, a1 = rot + (i + 0.87) / spokes * TAU; g.moveTo(x + Math.cos(a0) * R * 0.3, y + Math.sin(a0) * R * 0.3); g.arc(x, y, R * 0.3, a0, a1); g.arc(x, y, R * 0.7, a1, a0, true); g.closePath(); }
    if (hole) { g.moveTo(x + R * 0.1, y); g.arc(x, y, R * 0.1, 0, TAU, true); }
    g.fill('evenodd');
  }
  function spire(g, x, y, w, h, r) { // stalactite (h > 0) or stalagmite (h < 0)
    const n = 7, L = [], R = [];
    for (let i = 0; i <= n; i++) { const k = i / n, q = w * Math.pow(1 - k, 1.6) * (1 + (r() - 0.5) * 0.28); L.push([x - q + (r() - 0.5) * 3, y + h * k]); R.push([x + q + (r() - 0.5) * 3, y + h * k]); }
    g.beginPath(); g.moveTo(x - w * 1.5, y); for (const p of L) g.lineTo(p[0], p[1]); for (const p of R.reverse()) g.lineTo(p[0], p[1]); g.lineTo(x + w * 1.5, y); g.closePath(); g.fill();
  }

  // Each painter draws one depth (0 far .. 3 near) of its place onto a strip W wide. put(x, reach, fn) repeats
  // whatever crosses an edge on the other side.
  const SCENE = {
    forest(g, d, W, HH, r, p, put, col) {
      const base = HH * [0.62, 0.68, 0.74, 0.80][d], f = ridge(W, [16, 20, 18, 12][d], 1 + d, r);
      const n = [46, 26, 14, 7][d];
      for (let i = 0; i < n; i++) { const x = (i + r() * 0.8) * W / n, h = [120, 210, 330, 520][d] * (0.65 + r() * 0.6), s = r() * 1e6 | 0, k = r(); put(x, h * 0.6, (q) => { const rr = rng(s); if (k < [0.5, 0.42, 0.3, 0.12][d]) pine(g, q, base + f(x) + 10, h * 0.95, rr); else deadTree(g, q, base + f(x) + 8, h, rr, d < 2 ? k < 0.86 : k < 0.45); }); }
      hill(g, W, HH, base, f);
      if (d > 1) for (let i = 0; i < 90; i++) { const x = r() * W, s = r() * 1e6 | 0; put(x, 40, (q) => { const rr = rng(s); for (let j = 0; j < 6; j++) { const a = -Math.PI / 2 + (j - 2.5) * 0.36; limb(g, q, base + f(x) + 6, a, 16 + rr() * 16 * d, 3, 0.6, rr, 0.3); } }); }
    },
    orchard(g, d, W, HH, r, p, put, col) {
      // the orchard grows downward out of the sky, and small islands drift between
      const top = HH * [0.16, 0.12, 0.08, 0.02][d], f = ridge(W, 16, 1 + d, r);
      g.save(); g.translate(0, HH * 0.02); g.scale(1, -1); g.translate(0, -HH * 0.02); g.beginPath(); g.moveTo(-40, HH); for (let x = -40; x <= W + 40; x += 8) g.lineTo(x, -top + f(x)); g.lineTo(W + 40, HH); g.closePath(); g.fill(); g.restore();
      const n = [26, 16, 9, 5][d];
      for (let i = 0; i < n; i++) { const x = (i + r() * 0.8) * W / n, h = [90, 150, 230, 330][d] * (0.7 + r() * 0.6), s = r() * 1e6 | 0; put(x, h * 0.7, (q) => { g.save(); g.translate(q, top); g.scale(1, -1); deadTree(g, 0, 6, h, rng(s), true); g.restore(); if (d > 0) { const rr = rng(s + 7); g.save(); g.fillStyle = mix(col, p.accent, 0.42); for (let j = 0; j < 9; j++) { g.beginPath(); g.arc(q + (rr() - 0.5) * h * 0.9, top + h * (0.55 + rr() * 0.4), 1.6 + d * 0.9, 0, TAU); g.fill(); } g.restore(); } }); }
      const m = [7, 5, 3, 2][d];
      for (let i = 0; i < m; i++) { const x = (i + r() * 0.7) * W / m, y = HH * (0.5 + r() * 0.16), w = [46, 74, 110, 150][d] * (0.7 + r() * 0.5), s = r() * 1e6 | 0; put(x, w * 1.6, (q) => { const rr = rng(s); g.beginPath(); g.moveTo(q - w, y); for (let j = 0; j <= 10; j++) g.lineTo(q - w + j * w / 5, y - 3 - rr() * 5); for (let j = 10; j >= 0; j--) { const k = Math.abs(j - 5) / 5; g.lineTo(q - w + j * w / 5, y + w * 0.75 * (1 - k * k) * (0.7 + rr() * 0.5)); } g.closePath(); g.fill(); deadTree(g, q + (rr() - 0.5) * w * 0.5, y, w * 1.3, rr, true); }); }
      hill(g, W, HH, HH * [0.72, 0.77, 0.82, 0.87][d], f);
    },
    caves(g, d, W, HH, r, p, put, col) {
      const f = ridge(W, 22, 1 + d, r), top = HH * [0.12, 0.09, 0.06, 0.02][d], base = HH * [0.72, 0.76, 0.81, 0.87][d];
      g.beginPath(); g.moveTo(-40, -5); for (let x = -40; x <= W + 40; x += 8) g.lineTo(x, top + f(x)); g.lineTo(W + 40, -5); g.closePath(); g.fill();
      hill(g, W, HH, base, f);
      const n = [30, 22, 13, 7][d];
      for (let i = 0; i < n; i++) { const x = r() * W, w = [9, 15, 26, 44][d] * (0.5 + r()), h = [70, 130, 200, 260][d] * (0.4 + r() * 0.9), s = r() * 1e6 | 0; put(x, w * 2, (q) => spire(g, q, top + f(x) - 6, w, h, rng(s))); if (r() < 0.7) put(x + w * 1.6, w * 2, (q) => spire(g, q, base + f(x) + 8, w * 0.9, -h * 0.55, rng(s + 1))); }
      for (let i = 0; i < [5, 4, 3, 1][d]; i++) { const x = r() * W, w = [18, 30, 46, 70][d], s = r() * 1e6 | 0; put(x, w * 3, (q) => { const rr = rng(s); g.beginPath(); const y0 = top - 20, y1 = base + 40; g.moveTo(q - w * 1.8, y0); for (let j = 0; j <= 10; j++) { const k = j / 10, z = w * (0.55 + 1.2 * Math.pow(Math.abs(k - 0.5) * 2, 2.4)); g.lineTo(q - z + rr() * 6, lerp(y0, y1, k)); } for (let j = 10; j >= 0; j--) { const k = j / 10, z = w * (0.55 + 1.2 * Math.pow(Math.abs(k - 0.5) * 2, 2.4)); g.lineTo(q + z + rr() * 6, lerp(y0, y1, k)); } g.closePath(); g.fill(); }); }
      // glowing caps and crystals
      for (let i = 0; i < [16, 16, 12, 7][d]; i++) { const x = r() * W, s = r() * 1e6 | 0; put(x, 30, (q) => { const rr = rng(s), y = base + f(x) + 3, c = mix(col, p.accent, 0.35 + d * 0.16); g.save(); g.fillStyle = c; g.strokeStyle = c; for (let j = 0; j < 3; j++) { const X = q + (j - 1) * (6 + d * 3), h = (6 + rr() * 11) * (0.7 + d * 0.4); g.lineWidth = 1.4; g.beginPath(); g.moveTo(X, y); g.lineTo(X, y - h); g.stroke(); g.beginPath(); g.ellipse(X, y - h, 3 + d * 1.6, 2.2 + d, 0, Math.PI, TAU); g.fill(); } g.restore(); }); }
    },
    paper(g, d, W, HH, r, p, put, col) {
      // sheets of cut paper: rolling waves with a lit edge and a soft shadow under each
      for (let s = 0; s < 3; s++) { const base = HH * ([0.5, 0.58, 0.68, 0.79][d] + s * 0.045), f = ridge(W, [34, 32, 26, 16][d], 1 + s, r); g.save(); g.shadowColor = 'rgba(60,40,20,.35)'; g.shadowBlur = 14; g.shadowOffsetY = -3; g.fillStyle = mix(col, p.haze, 0.26 - s * 0.12 + 0.05); hill(g, W, HH + 40, base, f); g.restore(); g.save(); g.strokeStyle = rgba(p.rim, 0.55); g.lineWidth = 1.4; g.beginPath(); for (let x = -40; x <= W + 40; x += 8) g.lineTo(x, base + f(x)); g.stroke(); g.restore(); }
      const f = ridge(W, 20, 2, r), top = HH * [0.12, 0.09, 0.05, 0.01][d];
      g.save(); g.shadowColor = 'rgba(60,40,20,.4)'; g.shadowBlur = 14; g.shadowOffsetY = 5; g.beginPath(); g.moveTo(-40, -60); for (let x = -40; x <= W + 40; x += 8) { const z = Math.abs(((x / (W / [18, 12, 8, 5][d])) % 1 + 1) % 1 - 0.5) * 2; g.lineTo(x, top + f(x) + z * z * [40, 70, 100, 130][d]); } g.lineTo(W + 40, -60); g.closePath(); g.fill(); g.restore();
      for (let i = 0; i < [6, 5, 4, 2][d]; i++) { const x = r() * W, y = HH * (0.2 + r() * 0.24), s = [10, 16, 24, 34][d]; put(x, s * 3, (q) => { g.save(); g.shadowColor = 'rgba(60,40,20,.4)'; g.shadowBlur = 8; g.shadowOffsetY = 4; g.translate(q, y); g.rotate(-0.15); g.beginPath(); g.moveTo(-s * 1.6, 0); g.lineTo(s * 1.4, -s * 0.7); g.lineTo(-s * 0.1, s * 0.75); g.closePath(); g.fill(); g.fillStyle = rgba(p.rim, 0.5); g.beginPath(); g.moveTo(-s * 1.6, 0); g.lineTo(s * 1.4, -s * 0.7); g.lineTo(-s * 0.3, s * 0.12); g.closePath(); g.fill(); g.restore(); }); }
    },
    ruins(g, d, W, HH, r, p, put, col) {
      const base = HH * [0.64, 0.69, 0.75, 0.82][d], f = ridge(W, [16, 14, 12, 9][d], 1 + d, r), S = [0.42, 0.7, 1.1, 1.75][d];
      const column = (x, y, h, w, broken, rr) => {
        g.beginPath(); g.moveTo(x - w * 0.5, y); g.quadraticCurveTo(x - w * 0.56, y - h * 0.4, x - w * 0.42, y - h); if (broken) { g.lineTo(x - w * 0.2, y - h - w * 0.5 * rr()); g.lineTo(x + w * 0.05, y - h + w * 0.2); g.lineTo(x + w * 0.42, y - h - w * 0.7 * rr()); } g.lineTo(x + w * 0.42, y - h); g.quadraticCurveTo(x + w * 0.56, y - h * 0.4, x + w * 0.5, y); g.closePath(); g.fill();
        g.fillRect(x - w * 0.7, y - w * 0.3, w * 1.4, w * 0.5 + 30); if (!broken) { g.beginPath(); g.moveTo(x - w * 0.42, y - h); g.lineTo(x - w * 0.82, y - h - w * 0.4); g.lineTo(x + w * 0.82, y - h - w * 0.4); g.lineTo(x + w * 0.42, y - h); g.fill(); g.fillRect(x - w * 0.86, y - h - w * 0.62, w * 1.72, w * 0.26); }
      };
      const n = [9, 7, 5, 3][d];
      for (let i = 0; i < n; i++) {
        const x = (i + r() * 0.55) * W / n, s = r() * 1e6 | 0, k = r();
        put(x, 260 * S, (q) => {
          const rr = rng(s), y = base + f(x) + 6, w = 22 * S;
          if (k < 0.4) { const c = 3 + Math.floor(rr() * 3), gap = 58 * S, h = (130 + rr() * 60) * S, whole = 1 + Math.floor(rr() * c); for (let j = 0; j < c; j++) column(q + (j - c / 2) * gap, y, j < whole ? h : h * (0.25 + rr() * 0.5), w, j >= whole, rr); if (whole > 1) { g.fillRect(q - c / 2 * gap - w, y - h - w * 0.62 - 16 * S, (whole - 1) * gap + w * 2, 17 * S); if (rr() < 0.6) { g.beginPath(); g.moveTo(q - c / 2 * gap - w, y - h - w * 0.62 - 15 * S); g.lineTo(q - c / 2 * gap + (whole - 1) * gap / 2, y - h - w - 48 * S); g.lineTo(q - c / 2 * gap + (whole - 1) * gap + w, y - h - w * 0.62 - 15 * S); g.fill(); } } }
          else if (k < 0.68) { const h = (150 + rr() * 90) * S, half = 46 * S, th = 20 * S; for (let j = 0; j < 2 + (rr() < 0.5 ? 1 : 0); j++) { const X = q + j * (half * 2 + th); g.beginPath(); g.rect(X - half - th, y - h, half * 2 + th * 2, h + 30); g.moveTo(X - half, y + 30); g.lineTo(X - half, y - h * 0.62); g.arc(X, y - h * 0.62, half, Math.PI, 0); g.lineTo(X + half, y + 30); g.closePath(); g.fill('evenodd'); } }
          else if (k < 0.84) { const h = (190 + rr() * 90) * S; g.beginPath(); g.moveTo(q, y - h); g.bezierCurveTo(q + 26 * S, y - h * 0.6, q + 24 * S, y - h * 0.2, q + 5 * S, y); g.lineTo(q - 5 * S, y); g.bezierCurveTo(q - 24 * S, y - h * 0.2, q - 26 * S, y - h * 0.6, q, y - h); g.fill(); g.fillRect(q - 3 * S, y - 20, 6 * S, 40); }
          else { const h = 150 * S; g.fillRect(q - 26 * S, y - 40 * S, 52 * S, 70 * S); g.beginPath(); g.moveTo(q - 22 * S, y - 40 * S); g.quadraticCurveTo(q - 24 * S, y - h * 0.8, q - 14 * S, y - h * 0.9); g.lineTo(q - 30 * S, y - h * 1.12); g.lineTo(q - 24 * S, y - h * 1.15); g.lineTo(q - 5 * S, y - h * 0.98); g.arc(q, y - h * 1.08, 10 * S, 2.4, 0.8); g.quadraticCurveTo(q + 24 * S, y - h * 0.9, q + 20 * S, y - 40 * S); g.fill(); }
        });
      }
      hill(g, W, HH, base, f);
      if (d > 1) for (let i = 0; i < 50; i++) { const x = r() * W; g.save(); g.translate(x, base + f(x) + 2); g.rotate((r() - 0.5) * 0.8); const s = 5 + r() * 9 * S; g.fillRect(-s, -s * 0.6, s * 2, s * 1.4); g.restore(); }
    },
    clock(g, d, W, HH, r, p, put, col) {
      const base = HH * [0.7, 0.74, 0.79, 0.85][d], f = ridge(W, 10, 1 + d, r), S = [0.5, 0.8, 1.2, 1.8][d];
      for (let i = 0; i < [8, 7, 5, 3][d]; i++) { const x = r() * W, y = HH * (0.1 + r() * 0.62), R = [40, 62, 92, 140][d] * (0.6 + r() * 0.7), t = 12 + Math.floor(r() * 10), rot = r() * 6; put(x, R, (q) => gear(g, q, y, R, t, rot, true)); }
      for (let i = 0; i < [7, 5, 3, 2][d]; i++) { const x = (i + r() * 0.7) * W / [7, 5, 3, 2][d], h = (220 + r() * 130) * S, w = 34 * S, s = r() * 1e6 | 0; put(x, w * 2, (q) => { const rr = rng(s), y = base + f(x) + 10; g.fillRect(q - w, y - h, w * 2, h + 40); g.fillRect(q - w * 1.2, y - h, w * 2.4, 9 * S); g.beginPath(); g.moveTo(q - w * 1.1, y - h); g.lineTo(q, y - h - w * 2.3); g.lineTo(q + w * 1.1, y - h); g.fill(); g.fillRect(q - 1.5 * S, y - h - w * 3, 3 * S, w); g.save(); g.fillStyle = mix(col, p.accent, 0.55); g.beginPath(); g.arc(q, y - h + w * 1.25, w * 0.66, 0, TAU); g.fill(); g.strokeStyle = col; g.lineWidth = 2.6 * S; g.beginPath(); const a = rr() * 6; g.moveTo(q, y - h + w * 1.25); g.lineTo(q + Math.cos(a) * w * 0.5, y - h + w * 1.25 + Math.sin(a) * w * 0.5); g.moveTo(q, y - h + w * 1.25); g.lineTo(q + Math.cos(a * 3) * w * 0.34, y - h + w * 1.25 + Math.sin(a * 3) * w * 0.34); g.stroke(); g.restore(); }); }
      for (let i = 0; i < 5; i++) { const x = r() * W, l = HH * (0.2 + r() * 0.3); put(x, 20, (q) => { g.fillRect(q - 1.2, -10, 2.4, l); g.beginPath(); g.arc(q, l, 7 * S, 0, TAU); g.fill(); }); }
      hill(g, W, HH, base, f);
    },
    factory(g, d, W, HH, r, p, put, col) {
      const base = HH * [0.66, 0.71, 0.77, 0.84][d], S = [0.48, 0.78, 1.2, 1.9][d], lit = mix(col, p.accent, [0.6, 0.72, 0.62, 0.35][d]);
      const windows = (x, y, w, h, rr) => { g.save(); g.fillStyle = lit; for (let a = 0; a < w; a += 13 * S) for (let b = 0; b < h; b += 15 * S) if (rr() < 0.32) g.fillRect(x + a, y + b, 7 * S, 8 * S); g.restore(); };
      const n = [15, 10, 6, 4][d];
      for (let i = 0; i < n; i++) {
        const x = (i + r() * 0.5) * W / n, s = r() * 1e6 | 0, k = r();
        put(x, 240 * S, (q) => {
          const rr = rng(s), y = base + 12;
          if (k < 0.34) { const h = (210 + rr() * 150) * S, w = (15 + rr() * 9) * S; g.beginPath(); g.moveTo(q - w, y); g.lineTo(q - w * 0.66, y - h); g.lineTo(q + w * 0.66, y - h); g.lineTo(q + w, y); g.fill(); g.fillRect(q - w * 0.86, y - h - 5 * S, w * 1.72, 9 * S); g.fillRect(q - w * 0.86, y - h * 0.8, w * 1.72, 4 * S); g.save(); g.fillStyle = lit; g.fillRect(q - 1.5 * S, y - h - 10 * S, 3 * S, 3 * S); g.restore(); }
          else if (k < 0.62) { const w = (150 + rr() * 90) * S, h = (70 + rr() * 60) * S, t = 5; g.fillRect(q - w / 2, y - h, w, h + 40); g.beginPath(); for (let j = 0; j < t; j++) { const a = q - w / 2 + j * w / t; g.moveTo(a, y - h + 1); g.lineTo(a, y - h - 26 * S); g.lineTo(a + w / t, y - h + 1); } g.fill(); windows(q - w / 2 + 10 * S, y - h + 14 * S, w - 20 * S, h - 24 * S, rr); }
          else if (k < 0.8) { const h = (170 + rr() * 110) * S, w = 20 * S; g.lineWidth = 3 * S; g.beginPath(); g.moveTo(q - w, y); g.lineTo(q - w * 0.6, y - h); g.moveTo(q + w, y); g.lineTo(q + w * 0.6, y - h); for (let j = 0; j < 7; j++) { const a = y - h * j / 7, b = y - h * (j + 1) / 7, u = w * (1 - 0.4 * j / 7); g.moveTo(q - u, a); g.lineTo(q + u, b); g.moveTo(q + u, a); g.lineTo(q - u, b); } g.stroke(); g.fillRect(q - 100 * S, y - h - 8 * S, 190 * S, 8 * S); g.fillRect(q - 100 * S, y - h, 16 * S, 14 * S); g.fillRect(q + 60 * S, y - h, 2 * S, 56 * S); g.fillRect(q + 54 * S, y - h + 54 * S, 14 * S, 10 * S); g.beginPath(); g.moveTo(q, y - h - 40 * S); g.lineTo(q - 96 * S, y - h - 4 * S); g.lineTo(q - 90 * S, y - h - 4 * S); g.lineTo(q, y - h - 34 * S); g.lineTo(q + 82 * S, y - h - 4 * S); g.lineTo(q + 88 * S, y - h - 4 * S); g.fill(); }
          else { const w = (44 + rr() * 24) * S, h = (96 + rr() * 50) * S; g.fillRect(q - w, y - h, w * 2, h + 40); g.beginPath(); g.ellipse(q, y - h, w, w * 0.34, 0, 0, TAU); g.fill(); g.lineWidth = 8 * S; g.beginPath(); g.moveTo(q + w, y - h * 0.6); g.lineTo(q + w + 60 * S, y - h * 0.6); g.lineTo(q + w + 60 * S, y + 20); g.stroke(); windows(q - w + 10 * S, y - h * 0.7, w * 1.5, 14 * S, rr); }
        });
      }
      g.fillRect(-40, base, W + 80, HH);
      g.lineWidth = 1.5 * S; for (let i = 0; i < 6; i++) { const a = i * W / 6, y = base - (150 + r() * 80) * S; g.beginPath(); g.moveTo(a, y); g.quadraticCurveTo(a + W / 12, y + 46 * S, a + W / 6, y); g.stroke(); }
      if (d > 1) { g.fillRect(-40, base - 26 * S, W + 80, 7 * S); for (let x = 0; x < W; x += W / 24) g.fillRect(x, base - 26 * S, 5 * S, 30 * S); }
    },
    static(g, d, W, HH, r, p, put, col) {
      const base = HH * [0.6, 0.67, 0.74, 0.83][d], S = [0.45, 0.75, 1.15, 1.8][d];
      for (let i = 0; i < [12, 8, 5, 3][d]; i++) { const x = (i + r() * 0.6) * W / [12, 8, 5, 3][d], s = r() * 1e6 | 0, k = r(); put(x, 130 * S, (q) => { const rr = rng(s), y = base + 14;
        if (k < 0.5) { const h = (170 + rr() * 150) * S; g.lineWidth = 3 * S; g.beginPath(); g.moveTo(q, y); g.lineTo(q, y - h); for (let j = 0; j < 5; j++) { const a = y - h + j * 17 * S, u = (40 - j * 4) * S; g.moveTo(q - u, a); g.lineTo(q + u, a); } g.moveTo(q, y - h * 0.5); g.lineTo(q - 40 * S, y); g.moveTo(q, y - h * 0.5); g.lineTo(q + 40 * S, y); g.stroke(); g.save(); g.fillStyle = mix(col, p.accent, 0.8); g.beginPath(); g.arc(q, y - h, 2.6 * S, 0, TAU); g.fill(); g.restore(); }
        else { const w = (40 + rr() * 26) * S, h = w * 0.78, Y = y - 20 * S - rr() * 70 * S; g.save(); g.translate(q, Y); g.rotate((rr() - 0.5) * 0.5); g.fillRect(-w, -h * 2, w * 2, h * 2); g.lineWidth = 2.5 * S; g.beginPath(); g.moveTo(-w * 0.1, -h * 2); g.lineTo(-w * 0.7, -h * 3); g.moveTo(w * 0.1, -h * 2); g.lineTo(w * 0.6, -h * 2.9); g.stroke(); g.fillStyle = mix(col, p.accent, 0.4); g.fillRect(-w * 0.82, -h * 1.8, w * 1.3, h * 1.55); g.fillStyle = rgba(p.rim, 0.28); for (let j = 0; j < 9; j++) g.fillRect(-w * 0.82, -h * 1.8 + rr() * h * 1.5, w * 1.3 * rr(), 1.6 * S); g.restore(); } }); }
      for (let s = 0; s < 4; s++) { const f = ridge(W, 9 + d * 2, 5 + s * 2, r), b = base + s * 15 * (0.6 + d * 0.3); g.save(); g.fillStyle = mix(col, p.haze, 0.2 - s * 0.06); g.beginPath(); g.moveTo(-40, HH); for (let x = -40; x <= W + 40; x += 6) { const z = Math.floor(x / (6 + d * 4)) * (6 + d * 4); g.lineTo(x, b + Math.round(f(z) / 4) * 4); } g.lineTo(W + 40, HH); g.closePath(); g.fill(); g.restore(); }
    },
    peaks(g, d, W, HH, r, p, put, col) {
      const base = HH * [0.56, 0.64, 0.74, 0.82][d];
      if (d < 3) {
        // mountains: a jagged line cut from midpoints, with snow lying on the lit side
        const n = [6, 5, 4][d], pts = []; for (let i = 0; i < n; i++) { pts.push([i * W / n, base - (40 + r() * 40)]); pts.push([(i + 0.35 + r() * 0.3) * W / n, base - [210, 240, 210][d] * (0.6 + r() * 0.6)]); }
        let L = pts.concat([[W, pts[0][1]]]);
        for (let k = 0; k < 5; k++) { const q = [L[0]]; for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i]; q.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (r() - 0.5) * Math.abs(b[0] - a[0]) * 0.34]); q.push(b); } L = q; }
        const line = (dx) => { for (const q of L) g.lineTo(q[0] + dx, q[1]); };
        g.beginPath(); g.moveTo(-2, HH); line(0); g.lineTo(W + 2, HH); g.closePath(); g.fill();
        g.save(); g.clip(); g.fillStyle = mix(col, '#ffffff', [0.55, 0.5, 0.4][d]);
        for (let i = 2; i < L.length - 2; i += 2) { const a = L[i - 2], b = L[i], up = b[1] < a[1]; const depth = clamp((base - b[1]) / 200, 0, 1) * (34 + r() * 46); if (depth < 6) continue; g.beginPath(); g.moveTo(a[0], a[1] - 1); g.lineTo(b[0], b[1] - 1); g.lineTo(b[0] + (up ? 4 : -2), b[1] + depth * (up ? 1 : 0.45)); g.lineTo(a[0] + (b[0] - a[0]) * 0.5, (a[1] + b[1]) / 2 + depth * 0.5); g.lineTo(a[0], a[1] + depth * (up ? 0.9 : 0.4)); g.closePath(); g.fill(); }
        g.restore();
      }
      if (d > 0) { const f = ridge(W, 14, 1 + d, r), b2 = HH * [0, 0.7, 0.77, 0.83][d], m = [0, 34, 18, 9][d]; for (let i = 0; i < m; i++) { const x = (i + r() * 0.8) * W / m, h = [0, 80, 170, 330][d] * (0.6 + r() * 0.7), s = r() * 1e6 | 0; put(x, h * 0.4, (q) => pine(g, q, b2 + f(x) + 8, h, rng(s), mix(col, '#ffffff', 0.55))); } hill(g, W, HH, b2, f); g.save(); g.strokeStyle = mix(col, '#ffffff', 0.7); g.lineWidth = 3 + d; g.beginPath(); for (let x = -40; x <= W + 40; x += 8) g.lineTo(x, b2 + f(x) + 1); g.stroke(); g.restore(); }
    },
    glass(g, d, W, HH, r, p, put, col) {
      const base = HH * [0.66, 0.71, 0.77, 0.84][d], f = ridge(W, 12, 1 + d, r), S = [0.55, 0.85, 1.2, 1.8][d];
      const shard = (x, y, w, h, a) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w * 0.8, -h * 0.75); g.lineTo(0, -h); g.lineTo(w * 0.85, -h * 0.7); g.lineTo(w, 0); g.closePath(); g.fill(); g.fillStyle = rgba(p.rim, [0.34, 0.26, 0.17, 0.1][d]); g.beginPath(); g.moveTo(-w * 0.8, -h * 0.75); g.lineTo(0, -h); g.lineTo(-w * 0.1, -h * 0.6); g.lineTo(-w * 0.25, 0); g.lineTo(-w, 0); g.closePath(); g.fill(); g.strokeStyle = rgba(p.rim, 0.45); g.lineWidth = 1; g.beginPath(); g.moveTo(0, -h); g.lineTo(-w * 0.1, -h * 0.6); g.lineTo(w * 0.85, -h * 0.7); g.moveTo(-w * 0.1, -h * 0.6); g.lineTo(-w * 0.25, 0); g.stroke(); g.restore(); };
      for (let i = 0; i < [16, 11, 7, 4][d]; i++) { const x = (i + r() * 0.8) * W / [16, 11, 7, 4][d], s = r() * 1e6 | 0; put(x, 160 * S, (q) => { const rr = rng(s), n = 3 + Math.floor(rr() * 3); for (let j = 0; j < n; j++) shard(q + (j - n / 2) * 26 * S, base + f(x) + 12, (9 + rr() * 13) * S, (70 + rr() * 170) * S, (j - (n - 1) / 2) * 0.2 + (rr() - 0.5) * 0.14); }); }
      for (let i = 0; i < [9, 7, 4, 2][d]; i++) { const x = r() * W, y = HH * (0.08 + r() * 0.34), s = r() * 1e6 | 0; put(x, 40 * S, (q) => { const rr = rng(s); shard(q, y, (5 + rr() * 9) * S, (22 + rr() * 34) * S, rr() * 6); }); }
      hill(g, W, HH, base, f);
    },
  };

  // ------------------------------------------------------------------ painted strips (kept, and reused)
  const STRIP_H = 700, STRIP_W = [1500, 1700, 2100, 2500], LIFT = 80;
  const strips = new Map();
  let artScale = 1;
  function strip(name, d) {
    const key = name + d + '@' + artScale;
    let s = strips.get(key);
    if (s) { s.used = ++clock; return s; }
    const p = PAL[name], W = STRIP_W[d], q = Math.min(artScale, [0.8, 1, 1.25, 1.5][d]), c = canvas(W * q, STRIP_H * q), g = c.getContext('2d');
    g.scale(c.width / W, q);
    const col = mix(p.haze, p.ink, DEPTH[d]);
    g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round';
    const put = (x, reach, fn) => { fn(x); if (x - reach < 0) fn(x + W); if (x + reach > W) fn(x - W); };
    let seed = d * 977 + 13; for (const ch of name) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    SCENE[p.kind](g, d, W, STRIP_H, rng(seed), p, put, col);
    // mist gathers at the foot of every layer
    g.globalCompositeOperation = 'source-atop';
    const m = g.createLinearGradient(0, STRIP_H * 0.42, 0, STRIP_H * 0.94); m.addColorStop(0, rgba(p.haze, 0)); m.addColorStop(1, rgba(p.haze, [0.75, 0.62, 0.45, 0.2][d])); g.fillStyle = m; g.fillRect(0, 0, W, STRIP_H);
    // the side towards the light is a little brighter
    s = { c, W, used: ++clock };
    strips.set(key, s);
    if (strips.size > 14) { let old = null, ok = null; for (const [k, v] of strips) if (!old || v.used < old.used) { old = v; ok = k; } strips.delete(ok); }
    return s;
  }
  let clock = 0;
  function drawStrip(ctx, name, d, camX, camY, x0, x1) {
    const s = strip(name, d), off = camX * PARA[d] + d * 300, y = -LIFT - camY * PARA[d] * 0.45 + [10, 6, 0, -4][d];
    for (let x = -((off % s.W + s.W) % s.W); x < x1; x += s.W) if (x + s.W > x0) ctx.drawImage(s.c, x, y, s.W + 0.5, STRIP_H);
    // below the picture (deep levels) carry on in the colour of its foot
    if (y + STRIP_H < VH + 1) { ctx.fillStyle = mix(mix(PAL[name].haze, PAL[name].ink, DEPTH[d]), PAL[name].haze, [0.75, 0.62, 0.45, 0.2][d]); ctx.fillRect(x0, y + STRIP_H - 1, x1 - x0, VH - y - STRIP_H + 2); }
  }

  // ------------------------------------------------------------------ soft light, made once
  const sprites = new Map();
  function glowSprite(hex) {
    let c = sprites.get(hex);
    if (!c) { c = canvas(128, 128); const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, rgba(hex, 1)); q.addColorStop(0.18, rgba(hex, 0.55)); q.addColorStop(0.5, rgba(hex, 0.16)); q.addColorStop(1, rgba(hex, 0)); g.fillStyle = q; g.fillRect(0, 0, 128, 128); sprites.set(hex, c); }
    return c;
  }
  function glow(ctx, x, y, r, hex, a) { ctx.globalAlpha = a; ctx.drawImage(glowSprite(hex), x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; }
  let mistC = null;
  function mist() {
    if (mistC) return mistC;
    mistC = canvas(512, 200); const g = mistC.getContext('2d'), r = rng(5);
    for (let i = 0; i < 46; i++) { const x = 90 + r() * 332, y = 60 + r() * 80, R = 26 + r() * 62, q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, 'rgba(255,255,255,.10)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); }
    return mistC;
  }
  const mistTint = new Map();
  function mistIn(hex) { let c = mistTint.get(hex); if (!c) { c = canvas(512, 200); const g = c.getContext('2d'); g.drawImage(mist(), 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = hex; g.fillRect(0, 0, 512, 200); mistTint.set(hex, c); } return c; }

  // ------------------------------------------------------------------ things that live far away
  function strider(ctx, p, kind, x, y, S, dist, t, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(S, S); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const bodyY = -190 + Math.sin(dist / 22) * 4;
    for (let i = 0; i < 4; i++) { // long legs: planted, then swung forward
      const L = 88, ph = ((dist / L + [0, 0.5, 0.25, 0.75][i]) % 1 + 1) % 1, st = 0.68, hx = i < 2 ? -44 : 44;
      let fx, fy = 0; if (ph < st) fx = lerp(L * 0.36, -L * 0.36, ph / st); else { const k = (ph - st) / (1 - st); fx = lerp(-L * 0.36, L * 0.36, k * k * (3 - 2 * k)); fy = -Math.sin(k * Math.PI) * 26; }
      const ax = hx, ay = bodyY + 14, bx = hx + fx, by = fy, mx = (ax + bx) / 2 + (i < 2 ? -20 : 18), my = (ay + by) / 2 - 10;
      ctx.lineWidth = i % 2 ? 8 : 10; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(mx, my); ctx.stroke(); ctx.lineWidth = i % 2 ? 5 : 6; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(bx, by); ctx.lineTo(bx + 8, by); ctx.stroke();
    }
    if (kind === 'elk') {
      ctx.beginPath(); ctx.ellipse(0, bodyY, 66, 25, -0.06, 0, TAU); ctx.fill(); ctx.lineWidth = 17; ctx.beginPath(); ctx.moveTo(48, bodyY - 8); ctx.quadraticCurveTo(84, bodyY - 32, 90, bodyY - 66); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(101, bodyY - 70, 19, 8.5, 0.28, 0, TAU); ctx.fill();
      for (const s of [-1, 1]) { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(90, bodyY - 74); ctx.bezierCurveTo(90 + s * 22, bodyY - 96, 90 + s * 50 - 10, bodyY - 112, 90 + s * 40, bodyY - 152); ctx.stroke(); ctx.lineWidth = 3; for (let j = 0; j < 4; j++) { const k = 0.3 + j * 0.2, X = 90 + s * (12 + 32 * k), Y = bodyY - 80 - 66 * k; ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + s * 16 + 4, Y - 24); ctx.stroke(); } }
      eye(106, bodyY - 72);
    } else if (kind === 'colossus') {
      ctx.beginPath(); ctx.moveTo(-62, bodyY + 22); ctx.lineTo(-54, bodyY - 28); ctx.lineTo(-18, bodyY - 48); ctx.lineTo(44, bodyY - 40); ctx.lineTo(64, bodyY + 20); ctx.closePath(); ctx.fill();
      for (let j = 0; j < 3; j++) { ctx.fillRect(-40 + j * 26, bodyY - 86 - j % 2 * 12, 10, 52); ctx.fillRect(-44 + j * 26, bodyY - 90 - j % 2 * 12, 18, 7); }
      ctx.fillRect(56, bodyY - 60, 36, 40); ctx.fillRect(50, bodyY - 68, 48, 11); eye(82, bodyY - 44);
    } else {
      ctx.beginPath(); ctx.moveTo(-60, bodyY + 20); ctx.lineTo(-60, bodyY - 26); ctx.lineTo(-20, bodyY - 40); ctx.lineTo(56, bodyY - 34); ctx.lineTo(70, bodyY - 2); ctx.lineTo(58, bodyY + 22); ctx.closePath(); ctx.fill(); ctx.fillRect(-40, bodyY - 84, 12, 56); ctx.fillRect(-20, bodyY - 68, 9, 40);
      for (let j = 0; j < 3; j++) { const k = (t * 0.22 + j / 3) % 1; ctx.globalAlpha = 0.35 * (1 - k); ctx.beginPath(); ctx.arc(-34 - k * 60, bodyY - 92 - k * 60, 8 + k * 26, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
      const a = Math.sin(t * 0.5) * 0.16 + 0.5, gr = ctx.createLinearGradient(66, bodyY, 66 + Math.cos(a) * 240, bodyY + Math.sin(a) * 240); gr.addColorStop(0, rgba(p.accent, 0.5)); gr.addColorStop(1, rgba(p.accent, 0)); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(66, bodyY - 6); ctx.lineTo(66 + Math.cos(a - 0.16) * 260, bodyY + Math.sin(a - 0.16) * 260); ctx.lineTo(66 + Math.cos(a + 0.16) * 260, bodyY + Math.sin(a + 0.16) * 260); ctx.fill(); eye(66, bodyY - 6);
    }
    function eye(ex, ey) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const b = Math.sin(t * 0.9) > 0.985 ? 0 : 1; glow(ctx, ex, ey, 17, p.accent, 0.9 * b); ctx.restore(); }
    ctx.restore();
  }
  function swimmer(ctx, p, kind, x, y, S, t, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(S, S); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round';
    if (kind === 'whale') {
      const wag = Math.sin(t * 0.8) * 13;
      ctx.beginPath(); ctx.moveTo(122, -4); ctx.bezierCurveTo(116, -44, 40, -56, -30, -34); ctx.bezierCurveTo(-90, -18, -130, -8 + wag * 0.5, -168, -10 + wag); ctx.lineTo(-206, -34 + wag * 1.4); ctx.quadraticCurveTo(-190, -4 + wag * 1.2, -210, 20 + wag * 1.4); ctx.lineTo(-166, 2 + wag); ctx.bezierCurveTo(-110, 14, -60, 32, 10, 34); ctx.bezierCurveTo(80, 36, 124, 22, 122, -4); ctx.fill();
      const f = Math.sin(t * 0.8 + 1) * 0.35; ctx.save(); ctx.translate(38, 24); ctx.rotate(0.7 + f); ctx.beginPath(); ctx.ellipse(0, 30, 13, 40, 0, 0, TAU); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 92, -8, 11, p.accent, 0.9); for (let i = 0; i < 7; i++) glow(ctx, 60 - i * 26, 12 + Math.sin(i) * 5, 6, p.accent, 0.35 + 0.25 * Math.sin(t * 1.4 + i)); ctx.restore();
    } else { // eel: a long thing with lamps along it
      const pts = []; for (let i = 0; i < 34; i++) pts.push([90 - i * 12, Math.sin(t * 1.3 - i * 0.26) * (4 + i * 0.8)]);
      for (let i = 0; i < pts.length - 1; i++) { ctx.lineWidth = Math.max(1.5, 26 * Math.sin(Math.min(1, (i + 3) / 9) * Math.PI / 2) * (1 - i / 36)); ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]); ctx.stroke(); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 3; i < 32; i += 3) glow(ctx, pts[i][0], pts[i][1], 9, p.accent, 0.5 + 0.35 * Math.sin(t * 2 - i * 0.4)); glow(ctx, 92, pts[0][1] - 4, 10, p.rim, 1); ctx.restore();
    }
    ctx.restore();
  }
  function birds(ctx, col, camX, t) {
    ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    for (let f = 0; f < 2; f++) { const X = ((t * (17 + f * 6) + f * 900 - camX * 0.1) % 1700 + 1700) % 1700 - 300, Y = 96 + f * 58 + Math.sin(t * 0.3 + f) * 12;
      ctx.beginPath(); for (let i = 0; i < 7 - f * 2; i++) { const x = X - Math.abs(i - 3) * 19 + hash(i + f) * 7, y = Y + (i - 3) * 9 + Math.sin(t + i) * 3, w = Math.sin(t * 7 + i * 1.7) * 4; ctx.moveTo(x - 7, y - 2 - w); ctx.quadraticCurveTo(x - 3, y - 3, x, y); ctx.quadraticCurveTo(x + 3, y - 3, x + 7, y - 2 - w); } ctx.stroke(); }
  }

  // ------------------------------------------------------------------ the view behind the world
  const vignettes = new Map();
  let farC = null;
  function backdrop(ctx, name, camX, camY, t, x0, x1, seed) {
    const q = H.art.quality;
    if (q >= 1) return paintBack(ctx, name, camX, camY, t, x0, x1, seed);
    const w = Math.ceil(VW * q), h = Math.ceil(VH * q);
    if (!farC || farC.width !== w || farC.height !== h) farC = canvas(w, h);
    const g = farC.getContext('2d'); g.setTransform(q, 0, 0, q, 0, 0); paintBack(g, name, camX, camY, t, x0, x1, seed);
    ctx.drawImage(farC, x0 * q, 0, (x1 - x0) * q, h, x0, 0, x1 - x0, VH);
  }
  function paintBack(ctx, name, camX, camY, t, x0, x1, seed) {
    const p = PAL[name];
    const g = ctx.createLinearGradient(0, 0, 0, VH * 0.9); g.addColorStop(0, p.sky[0]); g.addColorStop(0.5, p.sky[1]); g.addColorStop(1, p.sky[2]);
    ctx.fillStyle = g; ctx.fillRect(x0, 0, x1 - x0, VH);
    if (p.stars) { ctx.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { ctx.globalAlpha = 0.25 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(t * (0.6 + hash(i) * 1.5) + i), 2); const s = 0.8 + hash(i * 3) * 1.3; ctx.fillRect((hash(i * 1.3) * 1400 - camX * 0.01) % VW, hash(i * 2.1) * 270, s, s); } ctx.globalAlpha = 1; }
    if (p.aurora) for (let b = 0; b < 3; b++) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const h = 120 + b * 24; for (let x = x0 - 16; x < x1; x += 16) { const y = 60 + b * 34 + Math.sin(x * 0.006 + t * 0.25 + b * 2) * 26 + Math.sin(x * 0.017 - t * 0.4) * 9, a = 0.10 + 0.10 * Math.sin(x * 0.02 + t * 0.7 + b); ctx.globalAlpha = Math.max(0, a); ctx.drawImage(auroraCol(b), 0, 0, 1, 128, x, y, 16.5, h); } ctx.restore(); }
    const [sx, sy, sr, sc] = p.sun, X = VW * sx - camX * 0.012 % 200, Y = VH * sy - camY * 0.03;
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    if (p.shaft) { for (let i = 0; i < 4; i++) { const cx = X + (i - 1.5) * 150 - camX * 0.03 % 150, w = 34 + i * 12, a = 0.13 + 0.05 * Math.sin(t * 0.4 + i * 2); const q = ctx.createLinearGradient(0, 0, 0, VH * 0.85); q.addColorStop(0, rgba(p.sun[3], a * 1.7)); q.addColorStop(1, rgba(p.sun[3], 0)); ctx.fillStyle = q; ctx.beginPath(); ctx.moveTo(cx - w * 0.5, -10); ctx.lineTo(cx + w * 0.5, -10); ctx.lineTo(cx + w * 1.9 - 60, VH); ctx.lineTo(cx - w * 1.2 - 60, VH); ctx.fill(); } }
    else { glow(ctx, X, Y, sr * 7.5, sc, 0.75); }
    ctx.restore();
    if (sr) { ctx.fillStyle = sc; ctx.globalAlpha = 0.95; ctx.beginPath(); ctx.arc(X, Y, sr, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; dial(ctx, p, name, X, Y, sr, t); }
    drawStrip(ctx, name, 0, camX, camY, x0, x1);
    // something very large, minding its own business
    const col = mix(p.haze, p.ink, 0.27), walk = p.giant === 'elk' || p.giant === 'colossus' || p.giant === 'walker';
    if (p.giant) {
      const span = VW + 900, dist = t * (walk ? 13 : 19) + (seed || 0) * 210 + 330, gx = ((dist - camX * 0.11) % span + span) % span - 420;
      if (walk) strider(ctx, p, p.giant, gx, VH * 0.70 - camY * 0.05, 1.05, dist, t, col); else swimmer(ctx, p, p.giant, gx, VH * (p.giant === 'eel' ? 0.44 : 0.27) + Math.sin(t * 0.24) * 26 - camY * 0.05, p.giant === 'eel' ? 1 : 1.1, t, col);
    }
    if (p.birds) birds(ctx, mix(p.haze, p.ink, 0.5), camX, t);
    const rays = () => { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(X, Y); for (let i = 0; i < 9; i++) { const a = 0.5 + i * 0.26 + Math.sin(t * 0.07 + i) * 0.05, w = 0.03 + 0.024 * hash(i * 3.1), L = 820, al = 0.10 + 0.075 * Math.sin(t * 0.33 + i * 1.9); const q = ctx.createRadialGradient(0, 0, sr, 0, 0, L); q.addColorStop(0, rgba(sc, 0)); q.addColorStop(0.2, rgba(sc, Math.max(0, al))); q.addColorStop(1, rgba(sc, 0)); ctx.fillStyle = q; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a - w) * L, Math.sin(a - w) * L); ctx.lineTo(Math.cos(a + w) * L, Math.sin(a + w) * L); ctx.fill(); } ctx.restore(); };
    for (let d = 1; d < 4; d++) {
      if (d === 3 && p.rays) rays();
      drawStrip(ctx, name, d, camX, camY, x0, x1);
      // drifting mist between the layers
      const m = mistIn(p.haze);
      for (let i = 0; i < 3; i++) { const w = 760, sp = VW + w, x = ((i * sp / 3 + t * (5 + d * 3) - camX * PARA[d] * 1.1) % sp + sp) % sp - w; ctx.globalAlpha = [0, 0.8, 0.62, 0.34][d]; if (x < x1 && x + w > x0) ctx.drawImage(m, x, VH * (0.40 + d * 0.1) - camY * PARA[d] * 0.4 + Math.sin(t * 0.3 + i + d) * 8, w, 230); }
      ctx.globalAlpha = 1;
      if (name === 'ruins2' && d < 3) for (let i = 0; i < 3; i++) { const s = 900, x = ((i * s / 1.5 - camX * PARA[d]) % (s * 2) + s * 2) % (s * 2) - 200, R = 46 + i * 20 + d * 14; ctx.fillStyle = mix(p.haze, p.ink, DEPTH[d]); gear(ctx, x, 120 + i * 66 + d * 26, R, 16, t * (i % 2 ? -0.18 : 0.14) * (1 + d * 0.2), true); }
    }
    if (name === 'factory2') { ctx.fillStyle = 'rgba(220,205,255,.05)'; for (let y = (t * 26) % 5 - 5; y < VH; y += 5) ctx.fillRect(x0, y, x1 - x0, 1.6); if ((t % 4.3) < 0.14) { ctx.fillStyle = 'rgba(230,215,255,.16)'; ctx.fillRect(x0, (t * 971) % VH, x1 - x0, 20); } }
  }
  const auroraC = [];
  function auroraCol(b) { if (!auroraC[b]) { const c = canvas(1, 128), g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 128), h = ['#7dffcf', '#8fb7ff', '#d59bff'][b]; q.addColorStop(0, rgba(h, 0)); q.addColorStop(0.7, rgba(h, 0.9)); q.addColorStop(1, rgba(h, 0)); g.fillStyle = q; g.fillRect(0, 0, 1, 128); auroraC[b] = c; } return auroraC[b]; }
  // the far worlds hang something else where the sun should be
  function dial(ctx, p, name, x, y, r, t) {
    if (name === 'ruins2') { ctx.save(); ctx.strokeStyle = p.sky[1]; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.moveTo(x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82); ctx.lineTo(x + Math.cos(a) * r * 0.93, y + Math.sin(a) * r * 0.93); } ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(-t * 0.12) * r * 0.5, y + Math.sin(-t * 0.12) * r * 0.5); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(-t) * r * 0.76, y + Math.sin(-t) * r * 0.76); ctx.stroke(); ctx.restore(); }
    else if (name === 'factory2') { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(x, y, r + 1, 0, TAU); ctx.clip(); for (let i = 0; i < 9; i++) ctx.fillRect(x - r, y - r * 0.1 + i * r * 0.13, r * 2, 1 + i * 0.7); ctx.restore(); }
    else if (name === 'peaks2') { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.4; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.arc(x, y, r + i * 15 + Math.sin(t * 0.7 + i) * 3, i + t * 0.1, i + t * 0.1 + 4.4); ctx.stroke(); } ctx.restore(); }
    else if (name === 'forest2') { ctx.save(); ctx.fillStyle = rgba(p.sky[1], 0.35); ctx.beginPath(); ctx.arc(x + r * 0.42, y - r * 0.1, r * 0.92, 0, TAU); ctx.fill(); ctx.restore(); }
  }

  // ------------------------------------------------------------------ terrain
  const CT = 16, CW = CT * TS;                   // a picture covers 16 columns
  class Terrain {
    constructor(world) { this.w = world; this.chunks = new Map(); this.id = world.level.world || 'forest'; }
    solid(c, r) { const t = this.w.tileAt(c, r); return t !== T.EMPTY && t !== T.LADDER && t !== T.SPIKE; }
    draw(ctx, x0, x1) {
      const a = Math.max(0, Math.floor(x0 / CW)), b = Math.min(Math.floor((this.w.width - 1) / CW), Math.floor(x1 / CW));
      for (let i = a; i <= b; i++) { const k = this.get(i); ctx.drawImage(k, i * CW - 8, 0, CW + 16, this.w.height); }
      // paint the next one before it is needed, one a frame
      for (const i of [b + 1, a - 1]) if (i >= 0 && i * CW < this.w.width && !this.chunks.has(i + '@' + artScale)) { this.get(i); break; }
    }
    get(i) {
      const key = i + '@' + artScale; let c = this.chunks.get(key);
      if (c) { this.chunks.delete(key); this.chunks.set(key, c); return c; }
      const w = this.w, q = artScale; c = canvas((CW + 16) * q, w.height * q);
      const g = c.getContext('2d'); g.setTransform(c.width / (CW + 16), 0, 0, q, (8 - i * CW) * q, 0);
      const X0 = i * CW - 8, X1 = X0 + CW + 16, rift = w.rift || 1e9;
      const side = (name, a, b) => { if (b <= a) return; g.save(); g.beginPath(); g.rect(a, 0, b - a, w.height); g.clip(); this.paint(g, PAL[name], i * CT - 1, i * CT + CT + 1); g.restore(); };
      side(this.id, X0, Math.min(X1, rift)); if (!w.runner || w.rift) side(this.id + '2', Math.max(X0, rift), X1);
      this.chunks.set(key, c); if (this.chunks.size > 9) this.chunks.delete(this.chunks.keys().next().value);
      return c;
    }
    paint(g, p, c0, c1) {
      const w = this.w, rows = w.rows, slopeY = H.phys.slopeY, S = (c, r) => this.solid(c, r), at = (c, r) => w.tileAt(c, r);
      const tops = [], bots = [], sides = [];
      g.lineCap = 'round'; g.lineJoin = 'round';
      // 1. the mass
      g.fillStyle = p.deep;
      for (let c = c0; c <= c1; c++) for (let r = 0; r < rows; r++) {
        const t = at(c, r); if (!S(c, r)) continue; const x = c * TS, y = r * TS;
        if (t === T.SOLID) {
          g.fillRect(x - 0.6, y - 0.6, TS + 1.2, TS + 1.2);
          if (!S(c, r - 1) && r > 0) tops.push([x, y, x + TS, y, c, r]);
          if (!S(c, r + 1) && r < rows - 1) bots.push([x, y + TS, c, r]);
          if (!S(c - 1, r) && c > 0) sides.push([x, y, -1, c, r]); if (!S(c + 1, r) && c < w.cols - 1) sides.push([x + TS, y, 1, c, r]);
        } else {
          const a = slopeY(t, 0), b = slopeY(t, TS);
          g.beginPath(); g.moveTo(x - 0.6, y + a); g.lineTo(x + TS + 0.6, y + b); g.lineTo(x + TS + 0.6, y + TS + 0.6); g.lineTo(x - 0.6, y + TS + 0.6); g.closePath(); g.fill();
          tops.push([x, y + a, x + TS, y + b, c, r]);
        }
      }
      // 2. light reaches a little way in from the top and the sides
      g.globalCompositeOperation = 'source-atop';
      for (const [x0, y0, x1, y1] of tops) { g.save(); g.transform(1, (y1 - y0) / (x1 - x0), 0, 1, x0, y0); const q = g.createLinearGradient(0, 0, 0, 190); q.addColorStop(0, p.ground); q.addColorStop(0.35, rgba(p.ground, 0.62)); q.addColorStop(1, rgba(p.ground, 0)); g.fillStyle = q; g.fillRect(-0.6, 0, TS + 1.2, 192); g.restore(); }
      for (const [x, y, s] of sides) { const q = g.createLinearGradient(x, 0, x - s * 34, 0); q.addColorStop(0, rgba(p.ground, 0.75)); q.addColorStop(1, rgba(p.ground, 0)); g.fillStyle = q; g.fillRect(s > 0 ? x - 34 : x, y, 34, TS + 0.6); }
      for (const [x, y] of bots) { const q = g.createLinearGradient(0, y, 0, y - 60); q.addColorStop(0, rgba(p.ground, 0.62)); q.addColorStop(1, rgba(p.ground, 0)); g.fillStyle = q; g.fillRect(x - 0.6, y - 60, TS + 1.2, 60); }
      this.texture(g, p, c0, c1, S);
      g.globalCompositeOperation = 'source-over';
      // 3. edges and what grows on them
      for (const e of bots) this.under(g, p, e);
      for (const e of sides) this.side(g, p, e);
      for (const e of tops) this.over(g, p, e, S);
      this.extrasStatic(g, p, c0, c1, at);
    }
    texture(g, p, c0, c1, S) {
      const near = (c, r) => { for (let k = 1; k <= 4; k++) if (!S(c, r - k) || (r + k < this.w.rows && !S(c, r + k)) || (c - k >= 0 && !S(c - k, r)) || (c + k < this.w.cols && !S(c + k, r))) return k; return 9; };
      for (let c = c0; c <= c1; c++) for (let r = 0; r < this.w.rows; r++) {
        if (!S(c, r)) continue; const k = near(c, r); if (k > 4) continue;
        const R = rng(c * 7349 + r * 911 + 3), x = c * TS, y = r * TS, a = 0.34 * (1 - k / 5.5), lite = rgba(p.rim, a * 0.42), dark = rgba(p.ink, a * 1.7);
        switch (p.kind) {
          case 'ruins': case 'clock': g.strokeStyle = dark; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y + 16); g.lineTo(x + TS, y + 16); g.moveTo(x, y); g.lineTo(x + TS, y); g.moveTo(x + (r % 2 ? 8 : 20), y); g.lineTo(x + (r % 2 ? 8 : 20), y + 16); g.moveTo(x + (r % 2 ? 24 : 4), y + 16); g.lineTo(x + (r % 2 ? 24 : 4), y + TS); g.stroke(); if (R() < 0.3) { g.fillStyle = lite; g.fillRect(x + (r % 2 ? 9 : 21), y + 1, 10, 14); } if (p.kind === 'clock' && R() < 0.12) { g.fillStyle = lite; gear(g, x + 16, y + 16, 12, 9, R() * 6, true); } break;
          case 'factory': g.strokeStyle = dark; g.lineWidth = 1.4; if (c % 3 === 0) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + TS); g.stroke(); } if (r % 2 === 0) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + TS, y); g.stroke(); g.fillStyle = lite; g.beginPath(); g.arc(x + 6, y + 6, 1.6, 0, TAU); g.arc(x + 24, y + 6, 1.6, 0, TAU); g.fill(); } if (R() < 0.06) { g.fillStyle = rgba(p.accent, a * 0.9); for (let j = 0; j < 4; j++) g.fillRect(x + 5 + j * 6, y + 12, 3, 9); } break;
          case 'static': g.fillStyle = lite; for (let j = 0; j < 4; j++) if (R() < 0.6) g.fillRect(x + Math.floor(R() * 7) * 4, y + j * 8, 4 + Math.floor(R() * 4) * 4, 2); break;
          case 'paper': g.strokeStyle = rgba(p.rim, a * 0.5); g.lineWidth = 1.2; g.beginPath(); for (let j = 0; j < 2; j++) { const yy = y + j * 16 + 6; for (let q = 0; q <= 32; q += 8) g.lineTo(x + q, yy + Math.sin((x + q) * 0.035 + r * 1.3 + j) * 4); g.moveTo(x, yy + 16); } g.stroke(); break;
          case 'glass': g.strokeStyle = rgba(p.rim, a * 0.55); g.lineWidth = 1; g.fillStyle = rgba(p.rim, a * 0.16); { const mx = x + 8 + R() * 16, my = y + 8 + R() * 16; g.beginPath(); g.moveTo(x, y); g.lineTo(mx, my); g.lineTo(x + TS, y); g.moveTo(mx, my); g.lineTo(x, y + TS); g.stroke(); if (R() < 0.45) { g.beginPath(); g.moveTo(x, y); g.lineTo(mx, my); g.lineTo(x + TS, y); g.fill(); } } break;
          case 'caves': g.strokeStyle = R() < 0.5 ? lite : dark; g.lineWidth = 1.3; g.beginPath(); { const yy = y + R() * 26 + 3; g.moveTo(x - 2, yy); g.quadraticCurveTo(x + 16, yy + (R() - 0.5) * 12, x + 34, yy + (R() - 0.5) * 6); } g.stroke(); if (R() < 0.05) { g.fillStyle = rgba(p.accent, a * 1.3); for (let j = 0; j < 4; j++) { const cx = x + 8 + R() * 16, cy = y + 8 + R() * 16, s = 2 + R() * 4; g.beginPath(); g.moveTo(cx - s, cy); g.lineTo(cx, cy - s * 2); g.lineTo(cx + s, cy); g.lineTo(cx, cy + s * 1.4); g.fill(); } } break;
          default: // earth: stones and old roots
            if (R() < 0.6) { g.fillStyle = R() < 0.5 ? lite : dark; g.beginPath(); g.ellipse(x + R() * 32, y + R() * 32, 2 + R() * 5, 1.5 + R() * 3.5, R() * 3, 0, TAU); g.fill(); }
            if (R() < 0.35) { g.strokeStyle = dark; g.lineWidth = 1 + R() * 2; g.beginPath(); let a0 = R() * 32 + x, b0 = y; g.moveTo(a0, b0); for (let j = 0; j < 4; j++) { a0 += (R() - 0.5) * 16; b0 += 9; g.lineTo(a0, b0); } g.stroke(); }
        }
      }
    }
    under(g, p, [x, y, c, r]) {
      const R = rng(c * 131 + r * 17 + 9), n = 3;
      g.fillStyle = p.deep; g.strokeStyle = p.deep;
      if (p.kind === 'factory' || p.kind === 'static') { g.fillRect(x, y - 1, TS, 4); if (R() < 0.3) { g.fillRect(x + 14, y, 3, 8 + R() * 14); g.beginPath(); g.arc(x + 15.5, y + 12 + R() * 8, 3, 0, TAU); g.fill(); } return; }
      if (p.kind === 'ruins' || p.kind === 'clock') { if (R() < 0.6) g.fillRect(x + R() * 20, y - 1, 8 + R() * 8, 2 + R() * 6); }
      else for (let i = 0; i < n; i++) spire(g, x + 4 + i * 11 + R() * 5, y - 1, 5 + R() * 3, (p.kind === 'caves' ? 12 : p.kind === 'peaks' || p.kind === 'glass' ? 10 : 6) * (0.4 + R() * 1.3), R);
      if (/forest|orchard|ruins|caves/.test(p.kind) && R() < 0.42) { g.lineWidth = 1.3; const X = x + R() * 32, L = 16 + R() * 40; g.beginPath(); g.moveTo(X, y - 2); g.quadraticCurveTo(X + (R() - 0.5) * 14, y + L * 0.5, X + (R() - 0.5) * 12, y + L); g.stroke(); if (R() < 0.6) for (let j = 1; j < 5; j++) { g.beginPath(); g.ellipse(X + (j % 2 ? 3 : -3), y + L * j / 5, 2.8, 1.5, j % 2 ? 0.6 : -0.6, 0, TAU); g.fill(); } }
    }
    side(g, p, [x, y, s, c, r]) {
      const R = rng(c * 53 + r * 191 + (s > 0 ? 5 : 2));
      g.fillStyle = mix(p.deep, p.ground, 0.55);
      if (/factory|static|clock/.test(p.kind)) { g.fillRect(x - (s > 0 ? 2 : 0), y, 2, TS); return; }
      if (p.kind !== 'paper') { g.beginPath(); for (let i = 0; i < 4; i++) { const q = 1.4 + R() * 2.4, yy = y + i * 8 + R() * 6; g.moveTo(x + q, yy); g.ellipse(x - s * 0.8, yy, q, q * 1.7, 0, 0, TAU); } g.fill(); }
      g.strokeStyle = rgba(p.rim, 0.16); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + TS); g.stroke();
    }
    over(g, p, [x0, y0, x1, y1, c, r], S) {
      const R = rng(c * 37 + r * 71 + 1), k = (y1 - y0) / (x1 - x0), Y = (x) => y0 + (x - x0) * k, surf = mix(p.deep, p.ground, 0.8);
      const roof = S(c, r - 1) || S(c, r - 2);
      g.fillStyle = surf; g.strokeStyle = surf;
      switch (p.kind) {
        case 'peaks': { // snow lies thick, with a soft lip
          g.fillStyle = '#e9f2f9'; g.beginPath(); g.moveTo(x0 - 0.6, y0 + 9 + R() * 3); g.lineTo(x0 - 0.6, y0 - 1.5); g.quadraticCurveTo((x0 + x1) / 2, Y((x0 + x1) / 2) - 4 - R() * 2.5, x1 + 0.6, y1 - 1.5); g.lineTo(x1 + 0.6, y1 + 7 + R() * 4); g.quadraticCurveTo(x0 + 22, Y(x0 + 22) + 3 + R() * 9, x0 + 14, Y(x0 + 14) + 8); g.quadraticCurveTo(x0 + 8, Y(x0 + 8) + 13, x0 - 0.6, y0 + 9); g.closePath(); g.fill();
          g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x0, y0 - 1.5); g.quadraticCurveTo((x0 + x1) / 2, Y((x0 + x1) / 2) - 4.5, x1, y1 - 1.5); g.stroke();
          if (R() < 0.12 && !roof) { g.fillStyle = p.ink; pine(g, x0 + 16, Y(x0 + 16) + 2, 26 + R() * 26, R, '#dfeaf3'); } return;
        }
        case 'factory': g.fillRect(x0 - 0.5, Math.min(y0, y1) - 0.5, 0, 0); g.save(); g.lineWidth = 5; g.strokeStyle = mix(p.ground, p.ink, 0.2); g.beginPath(); g.moveTo(x0, y0 + 2); g.lineTo(x1, y1 + 2); g.stroke(); g.lineWidth = 1.2; g.strokeStyle = rgba(p.rim, 0.7); g.beginPath(); g.moveTo(x0, y0 - 0.2); g.lineTo(x1, y1 - 0.2); g.stroke(); g.restore(); g.fillStyle = rgba(p.rim, 0.4); if (c % 2) { g.beginPath(); g.arc(x0 + 16, Y(x0 + 16) + 5, 1.3, 0, TAU); g.fill(); } if (R() < 0.1 && !roof) { g.fillStyle = surf; g.fillRect(x0 + 8, Y(x0 + 8) - 9, 5, 10); g.fillRect(x0 + 5, Y(x0 + 8) - 11, 11, 3); } return;
        case 'static': g.lineWidth = 2; g.strokeStyle = rgba(p.rim, 0.85); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.fillStyle = rgba(p.rim, 0.5); for (let i = 0; i < 4; i++) if (R() < 0.45) { const x = x0 + i * 8, h = Math.floor(1 + R() * 3) * 3; g.fillRect(x, Y(x) - h, 4, h); } return;
        case 'paper': g.save(); g.shadowColor = 'rgba(40,24,10,.5)'; g.shadowBlur = 5; g.shadowOffsetY = 2; g.lineWidth = 4; g.strokeStyle = p.rim; g.beginPath(); g.moveTo(x0 - 1, y0 + 1.5); g.lineTo(x1 + 1, y1 + 1.5); g.stroke(); g.restore(); if (R() < 0.3 && !roof) { g.fillStyle = mix(p.ground, p.accent, R() < 0.35 ? 0.8 : 0.1); const x = x0 + 8 + R() * 16, h = 8 + R() * 13; g.beginPath(); g.moveTo(x - 4, Y(x) + 1); g.lineTo(x + (R() - 0.5) * 9, Y(x) - h); g.lineTo(x + 4, Y(x) + 1); g.fill(); } return;
        case 'glass': g.lineWidth = 2.2; g.strokeStyle = rgba('#ffffff', 0.85); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); if (!roof) for (let i = 0; i < 2; i++) if (R() < 0.42) { const x = x0 + R() * 30, h = 6 + R() * 15; g.fillStyle = mix(p.ground, '#ffffff', 0.25 + R() * 0.35); g.beginPath(); g.moveTo(x - 3, Y(x) + 1); g.lineTo(x + (R() - 0.5) * 8, Y(x) - h); g.lineTo(x + 3.5, Y(x) + 1); g.fill(); } return;
        case 'caves': g.beginPath(); for (let i = 0; i < 5; i++) { const x = x0 + R() * 32, q = 1.5 + R() * 3; g.moveTo(x + q, Y(x)); g.arc(x, Y(x) + 0.8, q, Math.PI, 0); } g.fill(); if (R() < 0.2 && !roof) { g.fillStyle = p.accent; g.strokeStyle = mix(p.ground, p.accent, 0.4); for (let i = 0; i < 3; i++) { const x = x0 + 8 + i * 7, h = 5 + R() * 9; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x, Y(x)); g.lineTo(x, Y(x) - h); g.stroke(); g.globalAlpha = 0.85; g.beginPath(); g.ellipse(x, Y(x) - h, 3.4, 2.4, 0, Math.PI, TAU); g.fill(); g.globalAlpha = 1; } } break;
        case 'ruins': case 'clock': g.lineWidth = 5; g.strokeStyle = mix(p.ground, p.rim, 0.12); g.beginPath(); g.moveTo(x0, y0 + 2); g.lineTo(x1, y1 + 2); g.stroke(); if (R() < 0.5) { g.fillStyle = surf; const x = x0 + R() * 24; g.save(); g.translate(x, Y(x)); g.rotate((R() - 0.5) * 0.5); g.fillRect(0, -2 - R() * 3, 6 + R() * 7, 5); g.restore(); } if (p.kind === 'ruins') blades(3, 8); break;
        default: blades(9, p.kind === 'orchard' ? 11 : 13); if (R() < 0.12 && !roof) { const x = x0 + 16; for (let j = 0; j < 7; j++) limb(g, x, Y(x) + 2, -Math.PI / 2 + (j - 3) * 0.34, 15 + R() * 16, 2.6, 0.5, R, 0.35); } if (p.kind === 'orchard' && R() < 0.3) { g.fillStyle = p.accent; const x = x0 + R() * 30; g.beginPath(); g.arc(x, Y(x) - 6 - R() * 5, 1.8, 0, TAU); g.fill(); }
      }
      function blades(n, h) { if (roof) h *= 0.45; g.strokeStyle = surf; for (let i = 0; i < n; i++) { const x = x0 + R() * 32, l = h * (0.35 + R() * 0.9), b = (R() - 0.5) * 9; g.lineWidth = 1.1 + R() * 1.1; g.beginPath(); g.moveTo(x, Y(x) + 2); g.quadraticCurveTo(x + b * 0.2, Y(x) - l * 0.6, x + b, Y(x) - l); g.stroke(); } }
      g.strokeStyle = rgba(p.rim, 0.5); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, y0 + 0.4); g.lineTo(x1, y1 + 0.4); g.stroke();
    }
    extrasStatic(g, p, c0, c1, at) {
      for (let c = c0; c <= c1; c++) for (let r = 0; r < this.w.rows; r++) {
        const t = at(c, r), x = c * TS, y = r * TS;
        if (t === T.LADDER) {
          const R = rng(c * 3 + r * 5); g.strokeStyle = p.ink; g.lineWidth = 3.6; g.beginPath(); g.moveTo(x + 8.5, y - 1); g.quadraticCurveTo(x + 7 + R() * 3, y + 16, x + 8.5, y + 33); g.moveTo(x + TS - 8.5, y - 1); g.quadraticCurveTo(x + TS - 7 - R() * 3, y + 16, x + TS - 8.5, y + 33); g.stroke(); g.lineWidth = 2.6; for (let i = 5; i < TS; i += 10.6) { const s = (R() - 0.5) * 2.4; g.beginPath(); g.moveTo(x + 5.5, y + i + s); g.lineTo(x + TS - 5.5, y + i - s); g.stroke(); } g.strokeStyle = rgba(p.rim, 0.4); g.lineWidth = 1; g.beginPath(); for (let i = 5; i < TS; i += 10.6) { g.moveTo(x + 7, y + i - 1.2); g.lineTo(x + TS - 7, y + i - 1.2); } g.stroke();
        } else if (t === T.SPIKE) {
          const q = g.createLinearGradient(0, y + 10, 0, y + TS); q.addColorStop(0, mix(p.ink, p.rim, 0.45)); q.addColorStop(0.5, p.ink); q.addColorStop(1, p.deep); g.fillStyle = q; g.beginPath(); for (let i = 0; i < 4; i++) { const s = x + i * 8; g.moveTo(s, y + TS + 1); g.lineTo(s + 4, y + 12 + (i % 2) * 4); g.lineTo(s + 8, y + TS + 1); } g.fill();
        }
      }
    }
    // the ground under a point (for lamps, the way out, splashes of rain)
    floor(x, y) { const c = Math.floor(x / TS); for (let r = Math.max(0, Math.floor(y / TS)); r < this.w.rows; r++) if (this.solid(c, r)) { const t = this.w.tileAt(c, r); return r * TS + (t === T.SOLID ? 0 : H.phys.slopeY(t, x - c * TS)); } return null; }
  }

  // ------------------------------------------------------------------ nearest of all: soft shapes that slide across the lens
  const fronts = new Map();
  function front(name) {
    const key = name; let c = fronts.get(key); if (c) return c;
    const p = PAL[name], W = 2600, q = 0.5, r = rng(name.length * 77 + 5), col = mix(p.ink, p.deep, 0.5);
    c = canvas(W * q, VH * q); const g = c.getContext('2d'); g.scale(c.width / W, q);
    g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
    const put = (x, w, fn) => { fn(x); if (x < w) fn(x + W); if (x > W - w) fn(x - W); };
    const K = p.kind;
    for (let i = 0; i < 7; i++) { // hanging from the top
      const x = (i + r() * 0.7) * W / 7, s = r() * 1e6 | 0;
      put(x, 260, (X) => { const R = rng(s);
        if (K === 'forest' || K === 'orchard') { for (let j = 0; j < 3; j++) branches(g, X + j * 24, -26, Math.PI / 2 + (R() - 0.5) * 1.5, 34 + R() * 26, 7, R, 2, (a, b) => clump(g, a, b, 13, R)); }
        else if (K === 'caves' || K === 'peaks') for (let j = 0; j < 4; j++) spire(g, X + j * 34, -8, 15 + R() * 12, 34 + R() * 74, R);
        else if (K === 'factory' || K === 'static') { g.lineWidth = 7; g.beginPath(); g.moveTo(X - 190, -10); g.quadraticCurveTo(X, 52 + R() * 46, X + 200, -10); g.stroke(); g.fillRect(X + 20, -10, 7, 70 + R() * 50); }
        else if (K === 'clock') gear(g, X, -34, 88 + R() * 30, 15, R() * 6, true);
        else if (K === 'paper' || K === 'glass') for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(X + j * 46 - 34, -6); g.lineTo(X + j * 46 + R() * 20, 40 + R() * 54); g.lineTo(X + j * 46 + 34, -6); g.fill(); }
        else { g.lineWidth = 5; for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(X + j * 30, -8); g.quadraticCurveTo(X + j * 30 + 22, 40, X + j * 30 + (R() - 0.5) * 34, 60 + R() * 60); g.stroke(); clump(g, X + j * 30, 34 + R() * 40, 11, R); } } });
    }
    for (let i = 0; i < 6; i++) { // rising from the bottom
      const x = (i + r() * 0.7) * W / 6, s = r() * 1e6 | 0;
      put(x, 200, (X) => { const R = rng(s);
        if (/forest|orchard|ruins|peaks/.test(K)) for (let j = 0; j < 13; j++) limb(g, X + (j - 6) * 9, VH + 8, -Math.PI / 2 + (j - 6) * 0.09 + (R() - 0.5) * 0.3, 40 + R() * 66, 7, 1, R, 0.28);
        else if (K === 'factory' || K === 'static') { g.fillRect(X, VH - 74, 11, 90); g.fillRect(X + 120, VH - 74, 11, 90); g.fillRect(X - 30, VH - 72, 200, 9); }
        else if (K === 'clock') gear(g, X, VH + 20, 78, 14, R() * 6, true);
        else for (let j = 0; j < 4; j++) spire(g, X + j * 36, VH + 6, 19, -(34 + R() * 66), R); });
    }
    // soften the whole picture in one go: shrink it, then grow it back (filters on every stroke take seconds)
    { const a = canvas(c.width * 0.4, c.height * 0.4), x = a.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, a.width, a.height); const b = canvas(c.width, c.height), y = b.getContext('2d'); y.imageSmoothingQuality = 'high'; if ('filter' in y) y.filter = 'blur(1.6px)'; y.drawImage(a, 0, 0, b.width, b.height); c = b; }
    fronts.set(key, c); if (fronts.size > 4) fronts.delete(fronts.keys().next().value);
    return c;
  }
  function drawFront(ctx, name, camX, t, x0, x1) {
    const c = front(name), W = 2600, off = ((camX * 1.45) % W + W) % W;
    ctx.globalAlpha = 0.93;
    // only the bands along the top and bottom hold anything
    const y = Math.sin(t * 0.5) * 2, k = c.height / VH;
    for (let x = -off; x < x1; x += W) if (x + W > x0) { ctx.drawImage(c, 0, 0, c.width, 180 * k, x, y, W, 180); ctx.drawImage(c, 0, 420 * k, c.width, 120 * k, x, y + 420, W, 120); }
    ctx.globalAlpha = 1;
  }

  // ------------------------------------------------------------------ darkness with holes in it
  let darkC = null;
  function darkness(ctx, parts, lights) {
    const any = parts.some((q) => q[1] > q[0] && q[2] > (H.art.quality < 1 ? 0.13 : 0.01)); if (!any) return;
    const q = 0.5, w = Math.ceil(VW * q), h = Math.ceil(VH * q);
    if (!darkC || darkC.width !== w || darkC.height !== h) darkC = canvas(w, h);
    const g = darkC.getContext('2d'); g.setTransform(q, 0, 0, q, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, VW, VH);
    for (const [a, b, k, col] of parts) { g.fillStyle = rgba(col, k); g.fillRect(a, 0, b - a, VH); }
    g.globalCompositeOperation = 'destination-out';
    for (const l of lights) if (l[0] > -l[2] && l[0] < VW + l[2]) { g.globalAlpha = Math.min(1, l[3]); g.drawImage(glowSprite('#ffffff'), l[0] - l[2], l[1] - l[2], l[2] * 2, l[2] * 2); g.drawImage(glowSprite('#ffffff'), l[0] - l[2], l[1] - l[2], l[2] * 2, l[2] * 2); }
    g.globalAlpha = 1; ctx.drawImage(darkC, 0, 0, VW, VH);
  }

  // ------------------------------------------------------------------ weather, film and frame
  let grainC = null;
  function film(ctx, strength) {
    if (!grainC) { grainC = canvas(256, 256); const g = grainC.getContext('2d'), im = g.createImageData(256, 256), r = rng(9); for (let i = 0; i < im.data.length; i += 4) { const v = r(); im.data[i] = im.data[i + 1] = im.data[i + 2] = v > 0.5 ? 255 : 0; im.data[i + 3] = Math.pow(Math.abs(v - 0.5) * 2, 2) * 255; } g.putImageData(im, 0, 0); }
    if (strength > 0 && H.art.quality >= 1) { ctx.save(); ctx.globalAlpha = 0.05 * strength; const ox = Math.random() * 256, oy = Math.random() * 256; for (let y = -oy; y < VH; y += 256) for (let x = -ox; x < VW; x += 256) ctx.drawImage(grainC, x, y); ctx.restore(); }
    const k = VW + 'v'; let v = vignettes.get(k);
    if (!v) { v = canvas(VW / 3, VH / 3); const g = v.getContext('2d'); g.scale(1 / 3, 1 / 3); const q = g.createRadialGradient(VW / 2, VH * 0.52, VH * 0.42, VW / 2, VH * 0.52, VW * 0.64); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.5)'); g.fillStyle = q; g.fillRect(0, 0, VW, VH); vignettes.set(k, v); }
    ctx.drawImage(v, 0, 0, VW, VH);
  }
  H.fx.grain = (ctx, seed, strength) => film(ctx, strength / 0.6);
  H.fx.Weather.prototype.draw = function (ctx, opts, p, drops) {
    const a = this.amount, light = p ? p.rim : '#ffffff', hz = p ? p.haze : '#dddddd';
    if (this.type === 'rain') {
      ctx.strokeStyle = rgba(mix(hz, '#ffffff', 0.45), 0.34 * a); ctx.lineWidth = 1.1; ctx.beginPath();
      for (const q of this.parts) { ctx.moveTo(q.x, q.y); ctx.lineTo(q.x + q.len * 0.12, q.y - q.len * 1.5); } ctx.stroke();
      if (drops) { ctx.strokeStyle = rgba('#ffffff', 0.5 * a); ctx.lineWidth = 1; ctx.beginPath(); for (const [x, y, k] of drops) { ctx.moveTo(x - 3 - k * 3, y - 2 - k * 4); ctx.lineTo(x, y); ctx.lineTo(x + 3 + k * 3, y - 2 - k * 4); } ctx.stroke(); }
      ctx.fillStyle = `rgba(20,30,36,${0.12 * a})`; ctx.fillRect(0, 0, VW, VH);
    } else if (this.type === 'snow') {
      ctx.fillStyle = `rgba(255,255,255,${0.9 * a})`; ctx.beginPath(); for (const q of this.parts) { ctx.moveTo(q.x + q.size, q.y); ctx.arc(q.x, q.y, q.size, 0, TAU); } ctx.fill();
    } else if (this.type === 'smoke' || this.type === 'fog') {
      const m = mistIn(this.type === 'fog' ? mix(hz, '#ffffff', 0.3) : mix(p ? p.ink : '#222222', hz, 0.3));
      for (const q of this.parts) { ctx.globalAlpha = (this.type === 'fog' ? 0.5 : 0.5) * a * Math.min(1, q.t / 2); ctx.drawImage(m, q.x - q.size * 1.6, q.y - q.size * 0.55, q.size * 3.2, q.size * 1.1); }
      ctx.globalAlpha = 1;
    }
    if (p && p.petals) { ctx.fillStyle = p.petals; for (const d of this.dust) { ctx.save(); ctx.translate(d.x, VH - d.y); ctx.rotate(d.y * 0.03 + d.s * 6); ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.ellipse(0, 0, 3.4, 1.7, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
    else { ctx.fillStyle = rgba(light, 0.3); for (const d of this.dust) ctx.fillRect(d.x, d.y, 1 + d.s * 1.3, 1 + d.s * 1.3); }
    if (this.flash > 0 && !opts.reducedFlashing) { ctx.fillStyle = `rgba(235,244,255,${0.4 * this.flash * this.flash})`; ctx.fillRect(0, 0, VW, VH); }
  };

  // ------------------------------------------------------------------ the old names, for the story scenes and maps
  const byTheme = (th) => { for (const k of Object.keys(H.THEMES)) if (H.THEMES[k] === th) return k; return 'forest'; };
  H.fx.drawAbstract = H.fx.drawAbstract2 = H.fx.drawEnclosure = () => {};
  H.fx.drawBackdrop = (ctx, th, camX, camY, t) => backdrop(ctx, byTheme(th), camX, camY, t, 0, VW, 1);

  for (const k of Object.keys(H.THEMES)) Object.assign(H.THEMES[k], { sky: [PAL[k].sky[0], PAL[k].sky[2]], ground: PAL[k].deep, edge: k === 'peaks' ? '#ffffff' : PAL[k].ground });

  const warmed = new Set();
  function warm(names) {
    for (const n of names) for (let d = 0; d < 5; d++) { if (d < 4 ? strips.has(n + d + '@' + artScale) : fronts.has(n)) continue; const k = n + d + artScale; if (warmed.has(k) && strips.size > 12) continue; warmed.add(k); if (d < 4) strip(n, d); else front(n); return true; }
    return false;
  }

  H.art = { warm, quality: 1, PAL, palFor, mix, rgba, rng, glow, backdrop, drawFront, darkness, film, Terrain, gear, limb, deadTree, pine, branches, clump, lerp, clamp,
    get scale() { return artScale; }, setScale(s) { const q = clamp(Math.round(s * 4) / 4, 1, 2); if (q !== artScale) { artScale = q; strips.clear(); fronts.clear(); } } };
})(globalThis.Hollow = globalThis.Hollow || {});
