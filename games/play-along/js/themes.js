/* Looks for the play-along video, after Lemo-Opuscar styles. To add a style: push one more object into VP.THEMES
   with a palette (c), fonts (f), a background painter (bg), chord lettering (chord), chart cells (cell) and optional
   entry animation and overlay. Everything else (layout, instruments, export) works unchanged. */
(function (root) {
  'use strict';
  const VP = root.VP = root.VP || {};
  const TAU = Math.PI * 2;
  function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
  VP.rng = rng;
  function rr(ctx, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  VP.rr = rr;
  function grad(ctx, y0, y1, stops) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
  const F = (w, fam) => s => `${w} ${Math.round(s)}px ${fam}`;

  // generic cell: rounded box, current filled
  function boxCell(t, opt = {}) {
    return function (ctx, x, y, w, h, state) {
      const cur = state === 'cur';
      rr(ctx, x, y, w, h, opt.r ?? 8);
      ctx.globalAlpha = state === 'past' ? .82 : 1;
      ctx.fillStyle = cur ? t.c.cur : t.c.box; ctx.fill();
      ctx.lineWidth = opt.lw ?? 2; ctx.strokeStyle = cur ? (opt.curLine || t.c.line) : t.c.line; ctx.stroke();
      if (opt.double) { rr(ctx, x + 7, y + 7, w - 14, h - 14, Math.max(0, (opt.r ?? 8) - 5)); ctx.lineWidth = 1.5; ctx.stroke(); }
      ctx.globalAlpha = 1;
    };
  }

  // chord lettering helper: fill/stroke/shadow/glow/gradient
  function letter(o) {
    return function (ctx, text, x, y, s) {
      ctx.font = o.font(s); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
      const m = ctx.measureText(text), top = y - m.actualBoundingBoxAscent, bot = y + m.actualBoundingBoxDescent;
      const fill = o.grad ? grad(ctx, top, bot, o.grad) : o.fill;
      if (o.shadow) { ctx.save(); ctx.shadowColor = o.shadow[3]; ctx.shadowBlur = o.shadow[2] * s / 200; ctx.shadowOffsetX = o.shadow[0] * s; ctx.shadowOffsetY = o.shadow[1] * s; ctx.fillStyle = o.shadowFill || '#000'; if (o.stroke && !o.strokeOver) { ctx.lineWidth = o.stroke[1] * s; ctx.strokeStyle = o.shadowFill || '#000'; ctx.strokeText(text, x, y); } ctx.fillText(text, x, y); ctx.restore(); }
      if (o.offset) { ctx.save(); ctx.fillStyle = o.offset[2]; if (o.stroke) { ctx.lineWidth = o.stroke[1] * s; ctx.strokeStyle = o.offset[2]; ctx.strokeText(text, x + o.offset[0] * s, y + o.offset[1] * s); } ctx.fillText(text, x + o.offset[0] * s, y + o.offset[1] * s); ctx.restore(); }
      if (o.glow) { ctx.save(); ctx.shadowColor = o.glow[0]; ctx.shadowBlur = o.glow[1] * s; for (let i = 0; i < (o.glow[2] || 1); i++) { if (o.outline) { ctx.lineWidth = o.outline * s; ctx.strokeStyle = o.glow[0]; ctx.strokeText(text, x, y); } else { ctx.fillStyle = o.glow[0]; ctx.fillText(text, x, y); } } ctx.restore(); }
      if (o.outline) { ctx.lineWidth = o.outline * s; ctx.strokeStyle = fill; ctx.strokeText(text, x, y); if (o.core) { ctx.lineWidth = o.core[1] * s; ctx.strokeStyle = o.core[0]; ctx.strokeText(text, x, y); } return; }
      if (o.stroke && !o.strokeOver) { ctx.lineWidth = o.stroke[1] * s; ctx.strokeStyle = o.stroke[0]; ctx.strokeText(text, x, y); }
      ctx.fillStyle = fill; ctx.fillText(text, x, y);
      if (o.stroke && o.strokeOver) { ctx.lineWidth = o.stroke[1] * s; ctx.strokeStyle = o.stroke[0]; ctx.strokeText(text, x, y); }
      if (o.erode) erode(ctx, x, y, m, s);
    };
  }
  function erode(ctx, x, y, m, s) {
    const w = Math.ceil(m.width + s * .4), h = Math.ceil(s * 1.4), x0 = Math.floor(x - w / 2), y0 = Math.floor(y - s * 1.1);
    const r = rng(Math.round(s * 7 + w)); ctx.save(); ctx.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < w * h / 26; i++) { ctx.globalAlpha = .25 + r() * .6; ctx.fillRect(x0 + r() * w, y0 + r() * h, 1 + r() * 2.2, 1 + r() * 2.2); }
    ctx.restore();
  }

  const T = [];
  // 1. Red Paper-cut (default)
  T.push({
    id: 'papercut', name: 'Red Paper-cut', entry: 'drop',
    c: { bg: '#141a33', fg: '#f3e6c8', fg2: '#e9d9b4', dim: '#9aa3c8', acc: '#d9b25a', box: '#1b2240', line: '#2c3766', cur: '#d2201f', curtext: '#f3e6c8' },
    f: { title: F(700, 'Fraunces, Georgia, serif'), label: F(400, 'Fraunces, Georgia, serif'), labelB: F(700, 'Fraunces, Georgia, serif'), chord: F(700, 'Fraunces, Georgia, serif') },
    bg(ctx, W, H) {
      ctx.fillStyle = this.c.bg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#d9b25a'; ctx.beginPath(); ctx.arc(W - 42, 40, 20, 0, TAU); ctx.fill();
      [['#3a477a', 760, 60], ['#2c3766', 860, 50], ['#1f2849', 960, 40]].forEach(([col, base, amp], i) => {
        const path = () => { ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) ctx.lineTo(x, base - amp * Math.sin(x / (180 + 60 * i) + i) - amp * .5 * Math.sin(x / 67 + i * 2)); ctx.lineTo(W, H); ctx.closePath(); };
        ctx.save(); ctx.filter = 'blur(8px)'; ctx.translate(0, -6); path(); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fill(); ctx.restore();
        path(); ctx.fillStyle = col; ctx.fill();
      });
    },
    chord: letter({ font: F(700, 'Fraunces, Georgia, serif'), fill: '#d2201f', stroke: ['#a3161a', .02], shadow: [.025, .04, 12, 'rgba(0,0,0,.55)'] }),
    cell(ctx, x, y, w, h, state) {
      const cur = state === 'cur';
      ctx.fillStyle = 'rgba(0,0,0,.45)'; rr(ctx, x + 5, y + 8, w, h, 4); ctx.fill();
      rr(ctx, x, y, w, h, 4); ctx.fillStyle = cur ? this.c.cur : this.c.box; ctx.fill();
      ctx.strokeStyle = cur ? 'rgba(243,230,200,.8)' : 'rgba(243,230,200,.35)'; ctx.lineWidth = 1.5; ctx.beginPath();
      for (let i = 0; i < w - 6; i += 12) { ctx.moveTo(x + i, y + 6); ctx.lineTo(x + i + 6, y + 12); ctx.lineTo(x + i + 12, y + 6); } ctx.stroke();
    }
  });
  // Polished: clean studio look, flat and high-contrast (nothing hand-drawn)
  T.push({
    id: 'polished', name: 'Polished (clean studio)', entry: 'rise',
    c: { bg: '#0e141f', fg: '#ffffff', fg2: '#d4dceb', dim: '#8693ab', acc: '#ffb23e', box: '#18212f', line: '#2b3850', cur: '#2f7df6', curtext: '#ffffff' },
    f: { title: F(800, 'Inter, sans-serif'), label: F(600, 'Inter, sans-serif'), labelB: F(800, 'Inter, sans-serif'), chord: F(800, 'Inter, sans-serif') },
    bg(ctx, W, H) {
      const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#121b2a'); g.addColorStop(1, '#0a0f18'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const r = ctx.createRadialGradient(W * .3, 260, 0, W * .3, 260, 900); r.addColorStop(0, 'rgba(47,125,246,.10)'); r.addColorStop(1, 'rgba(47,125,246,0)'); ctx.fillStyle = r; ctx.fillRect(0, 0, W, H);
    },
    chord: letter({ font: F(800, 'Inter, sans-serif'), fill: '#ffffff', shadow: [0, .03, 18, 'rgba(0,0,0,.45)'] }),
    cell(ctx, x, y, w, h, state) {
      const cur = state === 'cur';
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; rr(ctx, x, y, w, h, 14); ctx.fillStyle = cur ? this.c.cur : this.c.box; ctx.fill(); ctx.restore();
      rr(ctx, x, y, w, h, 14); ctx.strokeStyle = cur ? '#8fb8ff' : this.c.line; ctx.lineWidth = cur ? 2.5 : 1.5; ctx.stroke();
      if (state === 'past') { ctx.globalAlpha = .35; rr(ctx, x, y, w, h, 14); ctx.fillStyle = this.c.bg; ctx.fill(); ctx.globalAlpha = 1; }
    }
  });
  // 2. 1920s Newsreel
  T.push({
    id: 'newsreel', name: '1920s Newsreel', entry: 'slam', overlay: 'film',
    c: { bg: '#0f0e0c', fg: '#f3eee4', fg2: '#d6cfc0', dim: '#9e978a', acc: '#efe7d6', box: 'rgba(12,11,10,.85)', line: '#d6cfc0', cur: '#efe7d6', curtext: '#12100d' },
    f: { title: F(400, 'Limelight, serif'), label: F(400, 'Oswald, sans-serif'), labelB: F(600, 'Oswald, sans-serif'), chord: F(400, 'Limelight, serif') },
    bg(ctx, W, H) {
      const g = ctx.createRadialGradient(W / 2, 400, 50, W / 2, 400, 1100); g.addColorStop(0, '#312d28'); g.addColorStop(1, '#0e0d0b'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,248,230,.025)'; for (let k = 0; k < 36; k++) { const a = k * TAU / 36; ctx.beginPath(); ctx.moveTo(W / 2, 400); ctx.arc(W / 2, 400, 1600, a, a + Math.PI / 72); ctx.fill(); }
    },
    chord: letter({ font: F(400, 'Limelight, serif'), grad: [[0, '#ffffff'], [.5, '#d9d4ca'], [.5, '#9e978a'], [1, '#efebe2']], stroke: ['#000', .09] }),
    cell: null
  });
  // 3. Neon Tubes
  T.push({
    id: 'neon', name: 'Neon Tubes', entry: 'flicker', overlay: 'vignette',
    c: { bg: '#0d0b11', fg: '#1ff2d9', fg2: '#8fe9df', dim: '#4b6b78', acc: '#ff3d9e', box: 'rgba(10,22,38,.88)', line: 'rgba(31,242,217,.6)', cur: 'rgba(42,11,28,.92)', curtext: '#ffc2e0' },
    f: { title: F(700, 'Quicksand, sans-serif'), label: F(700, 'Quicksand, sans-serif'), labelB: F(700, 'Quicksand, sans-serif'), chord: F(700, 'Quicksand, sans-serif') },
    bg(ctx, W, H, r) {
      ctx.fillStyle = this.c.bg; ctx.fillRect(0, 0, W, H);
      for (let row = 0; row < H; row += 34) { const off = (row / 34) % 2 ? 45 : 0; for (let x = -90 + off; x < W; x += 90) { const v = 14 + r() * 8; ctx.fillStyle = `rgb(${v * 1.1},${v * .9},${v * 1.05})`; ctx.fillRect(x + 2, row + 2, 86, 30); } }
      [[520, 420, '31,242,217', 520], [1400, 560, '255,61,158', 560]].forEach(([x, y, c, rad]) => { const g = ctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${c},.13)`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); });
    },
    chord: letter({ font: F(700, 'Quicksand, sans-serif'), fill: '#1ff2d9', outline: .045, core: ['#d9fffa', .016], glow: ['#1ff2d9', .09, 2] }),
    cell(ctx, x, y, w, h, state) {
      const cur = state === 'cur'; rr(ctx, x, y, w, h, 12); ctx.fillStyle = cur ? this.c.cur : this.c.box; ctx.fill();
      ctx.save(); ctx.shadowColor = cur ? '#ff3d9e' : '#1ff2d9'; ctx.shadowBlur = cur ? 18 : 8; ctx.strokeStyle = cur ? '#ff3d9e' : (state === 'past' ? 'rgba(31,242,217,.45)' : '#1ff2d9'); ctx.lineWidth = cur ? 3 : 2; rr(ctx, x, y, w, h, 12); ctx.stroke(); ctx.restore();
    }
  });
  // 4. Dark Keynote
  T.push({
    id: 'keynote', name: 'Dark Keynote', entry: 'rise',
    c: { bg: '#0b0d10', fg: '#f2f4f7', fg2: '#a9b0bb', dim: '#6b7380', acc: '#B7F34A', box: '#15181d', line: '#262b33', cur: '#B7F34A', curtext: '#0b0d10' },
    f: { title: F(700, 'Inter, sans-serif'), label: F(400, '"JetBrains Mono", monospace'), labelB: F(700, 'Inter, sans-serif'), chord: F(700, 'Inter, sans-serif') },
    bg(ctx, W, H) { ctx.fillStyle = this.c.bg; ctx.fillRect(0, 0, W, H); const g = ctx.createRadialGradient(520, 420, 0, 520, 420, 760); g.addColorStop(0, 'rgba(27,32,41,.9)'); g.addColorStop(1, 'rgba(11,13,16,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
    chord: letter({ font: F(700, 'Inter, sans-serif'), fill: '#f2f4f7', shadow: [0, .06, 30, 'rgba(0,0,0,.6)'] }),
    cellOpt: { r: 16, lw: 1 }
  });
  // 5. Chalkboard
  T.push({
    id: 'chalkboard', name: 'Chalkboard', entry: 'wipe',
    c: { bg: '#22342a', fg: '#ecebe4', fg2: '#d9d8cf', dim: '#a9b3a8', acc: '#f2a65a', box: 'rgba(0,0,0,0)', line: 'rgba(236,235,228,.75)', cur: 'rgba(242,166,90,.14)', curtext: '#f2a65a' },
    f: { title: F(700, 'Kalam, cursive'), label: F(700, 'Kalam, cursive'), labelB: F(700, 'Kalam, cursive'), chord: F(700, 'Kalam, cursive') },
    bg(ctx, W, H, r) {
      ctx.fillStyle = '#6b4a2b'; ctx.fillRect(0, 0, W, H);
      const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#2b4235'); g.addColorStop(1, '#1f3329'); ctx.fillStyle = g; ctx.fillRect(28, 28, W - 56, H - 56);
      for (let i = 0; i < 40; i++) { const x = r() * W, y = r() * H, rad = 80 + r() * 300; const gg = ctx.createRadialGradient(x, y, 0, x, y, rad); gg.addColorStop(0, `rgba(255,255,255,${.015 + r() * .025})`); gg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gg; ctx.fillRect(28, 28, W - 56, H - 56); }
      ctx.fillStyle = '#4f3520'; ctx.fillRect(28, H - 40, W - 56, 12);
    },
    chord: letter({ font: F(700, 'Kalam, cursive'), fill: '#f1f0ea', erode: true }),
    cell(ctx, x, y, w, h, state, idx) {
      const r = rng(idx * 97 + Math.round(x)); const cur = state === 'cur';
      if (cur) { ctx.fillStyle = this.c.cur; ctx.fillRect(x, y, w, h); }
      ctx.strokeStyle = cur ? '#f2a65a' : `rgba(236,235,228,${state === 'past' ? .5 : .75})`; ctx.lineWidth = cur ? 5 : 3; ctx.lineCap = 'round';
      const p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
      for (let i = 0; i < 4; i++) { const a = p[i], b = p[(i + 1) % 4]; ctx.beginPath(); ctx.moveTo(a[0] + r() * 8 - 6, a[1] + r() * 6 - 3); ctx.lineTo(b[0] + r() * 8 - 2, b[1] + r() * 6 - 3); ctx.stroke(); }
    }
  });
  // 6. Blueprint
  T.push({
    id: 'blueprint', name: 'Blueprint', entry: 'wipe', overlay: 'vignette',
    c: { bg: '#18336B', fg: '#E7F0F9', fg2: '#cfe0f2', dim: '#8fb0d6', acc: '#E7F0F9', box: 'rgba(231,240,249,.05)', line: 'rgba(231,240,249,.65)', cur: 'rgba(231,240,249,.22)', curtext: '#ffffff' },
    f: { title: F(400, '"Architects Daughter", cursive'), label: F(400, '"Architects Daughter", cursive'), labelB: F(700, 'B612, sans-serif'), chord: F(700, 'B612, sans-serif') },
    bg(ctx, W, H) {
      const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#18336B'); g.addColorStop(1, '#2A58A6'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      [[24, .07], [120, .17]].forEach(([s, a]) => { ctx.fillStyle = `rgba(231,240,249,${a})`; for (let x = 0; x < W; x += s) ctx.fillRect(x, 0, 1, H); for (let y = 0; y < H; y += s) ctx.fillRect(0, y, W, 1); });
      ctx.strokeStyle = 'rgba(231,240,249,.8)'; ctx.lineWidth = 2; [30, 40].forEach(i => ctx.strokeRect(i, i, W - 2 * i, H - 2 * i));
    },
    chord: letter({ font: F(700, 'B612, sans-serif'), fill: '#E7F0F9', outline: .022, glow: ['rgba(231,240,249,.6)', .04, 1] }),
    cellOpt: { r: 0, lw: 1.5, double: true }
  });
  // 7. Art Deco
  T.push({
    id: 'artdeco', name: 'Art Deco', entry: 'pop', overlay: 'vignette',
    c: { bg: '#14110d', fg: '#f3ead6', fg2: '#d4af37', dim: '#a08a56', acc: '#d4af37', box: 'rgba(12,10,7,.92)', line: '#d4af37', cur: '#8a1c2b', curtext: '#f3ead6' },
    f: { title: F(400, 'Limelight, serif'), label: F(400, '"Josefin Sans", sans-serif'), labelB: F(700, '"Josefin Sans", sans-serif'), chord: F(400, 'Limelight, serif') },
    bg(ctx, W, H) {
      ctx.fillStyle = this.c.bg; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(212,175,55,.12)'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let k = 0; k < 60; k++) { const a = Math.PI + k * Math.PI / 59; ctx.moveTo(520, 700); ctx.lineTo(520 + 1400 * Math.cos(a), 700 + 1400 * Math.sin(a)); } ctx.stroke();
      ctx.strokeStyle = 'rgba(212,175,55,.7)'; [[34, 2.5], [46, 1]].forEach(([i, lw]) => { ctx.lineWidth = lw; ctx.strokeRect(i, i, W - 2 * i, H - 2 * i); });
    },
    chord: letter({ font: F(400, 'Limelight, serif'), grad: [[0, '#fff6d0'], [.48, '#e2c060'], [.5, '#8a6a1e'], [1, '#f1d27a']], stroke: ['#0c0a07', .07], glow: ['rgba(212,175,55,.5)', .05, 1] }),
    cellOpt: { r: 2, double: true }
  });
  // 8. Pop Art
  T.push({
    id: 'popart', name: 'Pop Art', entry: 'print',
    c: { bg: '#FFD21F', fg: '#141414', fg2: '#141414', dim: '#3a3a3a', acc: '#E4232B', box: '#F8F2E2', line: '#141414', cur: '#E4232B', curtext: '#F8F2E2' },
    f: { title: F(400, 'Anton, sans-serif'), label: F(400, '"Archivo Black", sans-serif'), labelB: F(400, '"Archivo Black", sans-serif'), chord: F(400, 'Anton, sans-serif') },
    bg(ctx, W, H) {
      ctx.fillStyle = this.c.bg; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#E4232B';
      for (let gy = 0; gy < H + 30; gy += 24) for (let gx = 0; gx < W; gx += 24) { const ox = (gy / 24) % 2 ? 12 : 0; const rad = 1.5 + 8 * Math.max(0, 1 - Math.hypot(gx + ox - 120, gy - 900) / 950); ctx.beginPath(); ctx.arc(gx + ox, gy, rad, 0, TAU); ctx.fill(); }
    },
    chord: letter({ font: F(400, 'Anton, sans-serif'), fill: '#E4232B', stroke: ['#141414', .05], offset: [.06, .06, '#1E62B0'] }),
    cell(ctx, x, y, w, h, state, idx) {
      const cur = state === 'cur'; const r = rng(idx * 13); const a = (r() - .5) * .05;
      ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(a); ctx.translate(-w / 2, -h / 2);
      ctx.fillStyle = cur ? '#141414' : '#1E62B0'; ctx.fillRect(7, 7, w, h); ctx.fillStyle = cur ? this.c.cur : this.c.box; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#141414'; ctx.lineWidth = 4; ctx.strokeRect(0, 0, w, h); ctx.restore();
    },
    plate: '#F8F2E2'
  });
  // 9. Ukiyo-e
  T.push({
    id: 'ukiyoe', name: 'Ukiyo-e', entry: 'print',
    c: { bg: '#efe3c8', fg: '#1b1b1b', fg2: '#2b2a26', dim: '#7a6f5c', acc: '#c0392b', box: '#f6ecd4', line: '#1b1b1b', cur: '#2b4c7e', curtext: '#f6ecd4' },
    f: { title: F(700, '"Shippori Mincho", serif'), label: F(500, '"Shippori Mincho", serif'), labelB: F(700, '"Shippori Mincho", serif'), chord: F(700, '"Shippori Mincho", serif') },
    bg(ctx, W, H) {
      ctx.fillStyle = this.c.bg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = grad(ctx, 0, 300, [[0, 'rgba(29,53,87,.95)'], [1, 'rgba(29,53,87,0)']]); ctx.fillRect(0, 0, W, 300);
      ctx.fillStyle = 'rgba(168,195,214,.55)'; ctx.beginPath(); ctx.moveTo(80, 700); ctx.lineTo(420, 300); ctx.lineTo(560, 290); ctx.lineTo(940, 700); ctx.fill();
      for (let row = 0; row < 3; row++) for (let x = -40 + (row % 2) * 40; x < W + 80; x += 80) { const y = 1022 + row * 22;
        ['#2b4c7e', '#efe3c8', '#6f93b8', '#efe3c8'].forEach((c, k) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y + 40, 40 - k * 9, Math.PI, TAU); ctx.fill(); });
        ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y + 40, 40, Math.PI, TAU); ctx.stroke(); }
    },
    chord: letter({ font: F(700, '"Shippori Mincho", serif'), grad: [[0, '#1d3557'], [1, '#6f93b8']], stroke: ['#1b1b1b', .025], strokeOver: true }),
    cell(ctx, x, y, w, h, state) {
      const cur = state === 'cur'; ctx.fillStyle = cur ? this.c.cur : this.c.box; ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h); ctx.lineWidth = 1.5; ctx.strokeRect(x + 7, y + 7, w - 14, h - 14);
      if (cur) { ctx.fillStyle = '#c0392b'; ctx.fillRect(x + w - 34, y + 12, 22, 22); }
    }
  });
  // 10. Stained Glass
  T.push({
    id: 'glass', name: 'Stained Glass', entry: 'fade', overlay: 'vignette',
    c: { bg: '#12246b', fg: '#f3e3b8', fg2: '#efe2c0', dim: '#c6b88f', acc: '#e0a526', box: 'rgba(43,75,176,.9)', line: '#15110d', cur: '#b0142a', curtext: '#ffe7a6' },
    f: { title: F(700, 'Cinzel, serif'), label: F(400, '"IM Fell English", serif'), labelB: F(400, '"IM Fell English", serif'), chord: F(400, '"IM Fell English", serif') },
    bg(ctx, W, H, r) {
      const cw = 160, chh = 90, pts = []; for (let i = 0; i < 150; i++) pts.push([r() * cw, r() * chh, r()]);
      const cols = ['#1a2f8a', '#23409e', '#12246b', '#2b4bb0', '#162a7a'];
      const img = ctx.createImageData(cw, chh); const idx = new Int16Array(cw * chh);
      for (let y = 0; y < chh; y++) for (let x = 0; x < cw; x++) { let b = 0, bd = 1e9; pts.forEach((p, i) => { const d = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d < bd) { bd = d; b = i; } }); idx[y * cw + x] = b; }
      const oc = document.createElement('canvas'); oc.width = cw; oc.height = chh; const o = oc.getContext('2d');
      for (let i = 0; i < cw * chh; i++) { const v = pts[idx[i]][2]; const c = v < .05 ? '#9b111e' : v < .08 ? '#e0a526' : v < .1 ? '#2f7d4a' : cols[Math.floor(v * 97) % 5]; const n = parseInt(c.slice(1), 16); img.data.set([n >> 16, (n >> 8) & 255, n & 255, 255], i * 4); }
      o.putImageData(img, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(oc, 0, 0, W, H); ctx.imageSmoothingEnabled = true;
      ctx.strokeStyle = '#15110d'; ctx.lineWidth = 6; ctx.beginPath(); const sx = W / cw, sy = H / chh;
      for (let y = 0; y < chh; y++) for (let x = 0; x < cw; x++) { const i = y * cw + x; if (x + 1 < cw && idx[i] !== idx[i + 1]) { ctx.moveTo((x + 1) * sx, y * sy); ctx.lineTo((x + 1) * sx, (y + 1) * sy); } if (y + 1 < chh && idx[i] !== idx[i + cw]) { ctx.moveTo(x * sx, (y + 1) * sy); ctx.lineTo((x + 1) * sx, (y + 1) * sy); } }
      ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(21,17,13,.75)'; ctx.fillRect(0, 40, W, 150);
    },
    chord: letter({ font: F(400, '"IM Fell English", serif'), grad: [[0, '#fff0b0'], [.5, '#e0a526'], [1, '#9c6a12']], stroke: ['#15110d', .07], glow: ['rgba(255,215,122,.8)', .08, 1] }),
    cellOpt: { r: 0, lw: 7 }
  });
  // 11. 80s Cel Anime
  T.push({
    id: 'anime80', name: '80s Cel Anime', entry: 'flicker', overlay: 'scan',
    c: { bg: '#0d0b2e', fg: '#fff3b0', fg2: '#ffd9f0', dim: '#a98bd6', acc: '#4ef2ff', box: 'rgba(26,16,51,.82)', line: '#4ef2ff', cur: 'rgba(255,79,163,.92)', curtext: '#fff3b0' },
    f: { title: F('italic 700', '"Barlow Semi Condensed", sans-serif'), label: F(600, '"Barlow Semi Condensed", sans-serif'), labelB: F(700, '"Barlow Semi Condensed", sans-serif'), chord: F('italic 800', '"Barlow Semi Condensed", sans-serif') },
    bg(ctx, W, H, r) {
      const HZ = 900; ctx.fillStyle = grad(ctx, 0, HZ, [[0, '#0d0b2e'], [.45, '#3b1f6e'], [.78, '#b03a8a'], [1, '#ff7a59']]); ctx.fillRect(0, 0, W, HZ);
      for (let i = 0; i < 9; i++) { ctx.fillStyle = '#ffd36b'; ctx.fillRect(1300, 660 + i * 22, 420, 12 - i); }
      let x = 0; while (x < W) { const bw = 50 + r() * 90, bh = 40 + r() * 110; ctx.fillStyle = '#120a26'; ctx.fillRect(x, HZ - bh, bw, bh + 300); ctx.fillStyle = 'rgba(255,211,107,.8)'; for (let wy = HZ - bh + 12; wy < HZ - 10; wy += 18) for (let wx = x + 8; wx < x + bw - 8; wx += 14) if (r() < .22) ctx.fillRect(wx, wy, 6, 8); x += bw + r() * 8; }
      ctx.fillStyle = '#0a0618'; ctx.fillRect(0, HZ, W, H - HZ);
    },
    chord: letter({ font: F('italic 800', '"Barlow Semi Condensed", sans-serif'), grad: [[0, '#7fd6ff'], [.47, '#ffffff'], [.5, '#5b3a9e'], [.75, '#ff4fa3'], [1, '#ffd36b']], stroke: ['#1a0b2e', .06], glow: ['rgba(255,79,163,.7)', .06, 1] }),
    cellOpt: { r: 6 }, textStroke: '#1a0b2e'
  });
  // 12. Oscilloscope Math
  T.push({
    id: 'scope', name: 'Oscilloscope Math', entry: 'wipe', overlay: 'vignette', wave: true,
    c: { bg: '#010402', fg: '#4DFF88', fg2: '#8DFFB0', dim: '#3f8f5c', acc: '#FFB547', box: 'rgba(3,17,10,.85)', line: 'rgba(77,255,136,.35)', cur: '#06210f', curtext: '#E6FFEC' },
    f: { title: F(700, '"STIX Two Text", serif'), label: F(400, '"JetBrains Mono", monospace'), labelB: F(700, '"JetBrains Mono", monospace'), chord: F(700, '"STIX Two Text", serif') },
    bg(ctx, W, H) {
      ctx.fillStyle = this.c.bg; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = '#0B2412'; ctx.lineWidth = 1.5; ctx.beginPath();
      for (let i = 0; i < 11; i++) { ctx.moveTo(60 + i * 180, 40); ctx.lineTo(60 + i * 180, H - 40); } for (let j = 0; j < 9; j++) { ctx.moveTo(60, 40 + j * 125); ctx.lineTo(W - 60, 40 + j * 125); } ctx.stroke();
    },
    chord: letter({ font: F(700, '"STIX Two Text", serif'), fill: '#b8ffcf', glow: ['#4DFF88', .06, 2] }),
    cell(ctx, x, y, w, h, state) {
      const cur = state === 'cur'; ctx.fillStyle = cur ? this.c.cur : this.c.box; ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = `rgba(77,255,136,${state === 'past' ? .2 : .35})`; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h);
      if (cur) { ctx.strokeStyle = '#FFB547'; ctx.lineWidth = 4; const L = 26; [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(([px, py, sx, sy]) => { ctx.beginPath(); ctx.moveTo(px, py + sy * L); ctx.lineTo(px, py); ctx.lineTo(px + sx * L, py); ctx.stroke(); }); }
    }
  });
  T.forEach(t => { if (!t.cell) t.cell = boxCell(t, t.cellOpt || (t.id === 'newsreel' ? { r: 2, double: true } : {})); });
  VP.THEMES = T;
  VP.themeById = id => T.find(t => t.id === id) || T[0];
  VP.FONTS_CSS = 'https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700&family=Limelight&family=Oswald:wght@400;600&family=Quicksand:wght@700&family=Inter:wght@400;700&family=JetBrains+Mono:wght@400;700&family=Kalam:wght@700&family=Architects+Daughter&family=B612:wght@700&family=Josefin+Sans:wght@400;700&family=Anton&family=Archivo+Black&family=Shippori+Mincho:wght@500;700&family=Cinzel:wght@700&family=IM+Fell+English&family=Barlow+Semi+Condensed:ital,wght@0,600;0,700;1,700;1,800&family=STIX+Two+Text:wght@700&display=block';
})(typeof window !== 'undefined' ? window : globalThis);
