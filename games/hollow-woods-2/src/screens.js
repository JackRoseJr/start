// The screens around the game: the campfire, the map, the card at the end of a level.
(function (H) {
  'use strict';
  if (typeof document === 'undefined') return;
  const TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (k) => 1 - Math.pow(1 - clamp(k, 0, 1), 3);
  const now = () => performance.now() / 1000;
  const shade = (ctx, x0, y0, x1, y1, a, b, rect) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(rect[0], rect[1], rect[2], rect[3]); };

  // Text that stays readable over any picture.
  function cap(R, s, x, y, size, align, alpha, col) { const c = R.ctx; c.save(); c.globalAlpha = alpha === undefined ? 1 : alpha; c.shadowColor = 'rgba(0,0,0,.85)'; c.shadowBlur = size * 0.45; c.shadowOffsetY = 1; R.text(s, x, y, size, align, col || '#f4f2e8'); c.shadowBlur = 2; R.text(s, x, y, size, align, col || '#f4f2e8'); c.restore(); }

  // A list of lines at the left. Returns the areas that can be tapped.
  function list(R, items, sel, x, y, w, rowH) {
    const ctx = R.ctx, rects = [];
    items.forEach((it, i) => {
      const on = i === sel, h = it.sub ? rowH + 13 : rowH, r = { x: x - 18, y, w, h };
      if (on) { shade(ctx, r.x, 0, r.x + w, 0, 'rgba(255,214,140,.24)', 'rgba(255,214,140,0)', [r.x, y, w, h]); ctx.fillStyle = '#ffd98a'; ctx.fillRect(r.x, y + 5, 2.4, h - 10); }
      cap(R, it.label, x, y + (it.sub ? h / 2 - 9 : h / 2), it.big || (rowH < 32 ? 19.5 : 21), 'left', it.dim ? 0.45 : on ? 1 : 0.82, on ? '#fff6df' : '#e6e3d6');
      if (it.sub) cap(R, it.sub, x, y + h / 2 + 11, 13.5, 'left', on ? 0.85 : 0.6);
      if (it.draw) it.draw(ctx, r);
      rects.push(r); y += h + 2;
    });
    return rects;
  }

  // ------------------------------------------------------------------ the campfire
  let boy = null, bw = null, last = 0, sparks = null, ground = null, flyList = null;
  function campfire(R, store, t) {
    const ctx = R.ctx, V = H.VIEW, A = H.art, fx = V.W * 0.735, fy = 432;
    A.backdrop(ctx, 'night', t * 5, 0, t, 0, V.W, 2);
    if (!ground || ground.w !== V.W || ground.s !== A.scale) {
      const c = document.createElement('canvas'); c.width = V.W * A.scale; c.height = 200 * A.scale; const g = c.getContext('2d'), r = A.rng(4); g.scale(A.scale, A.scale); g.fillStyle = g.strokeStyle = '#06090a'; g.lineCap = 'round';
      const Y = (x) => 92 + Math.sin(x * 0.007 + 1) * 9 + Math.sin(x * 0.019) * 3 - 6 * Math.exp(-Math.pow((x - fx) / 260, 2)); g.beginPath(); g.moveTo(0, 200); for (let x = 0; x <= V.W + 8; x += 8) g.lineTo(x, Y(x)); g.lineTo(V.W, 200); g.fill();
      for (let i = 0; i < V.W / 5; i++) { const x = r() * V.W, near = Math.abs(x - fx) < 90; if (near && r() < 0.8) continue; g.lineWidth = 1 + r() * 1.5; const h = 6 + r() * 15, b = (r() - 0.5) * 12; g.beginPath(); g.moveTo(x, Y(x) + 3); g.quadraticCurveTo(x + b * 0.2, Y(x) - h * 0.5, x + b, Y(x) - h); g.stroke(); }
      A.deadTree(g, V.W * 0.955, 104, 0.1, r, false); ground = { c, w: V.W, s: A.scale, Y };
    }
    const gy = 340, by = gy + ground.Y(fx), fl = 0.8 + 0.12 * Math.sin(t * 9) * Math.sin(t * 6.1) + 0.08 * Math.sin(t * 23);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; A.glow(ctx, fx, by - 20, 330 * (0.94 + fl * 0.08), '#ff9a3c', 0.42 * fl); ctx.restore();
    ctx.drawImage(ground.c, 0, gy, V.W, 200);
    // light on the grass
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(fx, by + 4); ctx.scale(1, 0.14); A.glow(ctx, 0, 0, 210, '#ff8a30', 0.55 * fl); ctx.restore();
    // logs, flames and sparks
    ctx.strokeStyle = '#120c08'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(fx - 19, by + 1); ctx.lineTo(fx + 15, by - 7); ctx.moveTo(fx + 19, by + 1); ctx.lineTo(fx - 13, by - 8); ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const [w, h, c, a, q] of [[15, 48, '#ff5a1e', 0.75, 0], [11, 36, '#ff9a2e', 0.85, 1.7], [6.5, 23, '#ffe39a', 0.95, 3.1]]) { const H1 = h * (0.86 + 0.16 * Math.sin(t * 11 + q)), s = Math.sin(t * 5 + q) * 5; ctx.fillStyle = c; ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(fx - w, by - 5); ctx.bezierCurveTo(fx - w * 1.15, by - H1 * 0.45, fx - w * 0.2 + s, by - H1 * 0.55, fx + s, by - H1); ctx.bezierCurveTo(fx + w * 0.4 + s, by - H1 * 0.5, fx + w * 1.2, by - H1 * 0.4, fx + w, by - 5); ctx.quadraticCurveTo(fx, by + 3, fx - w, by - 5); ctx.fill(); }
    ctx.globalAlpha = 1; if (!sparks) sparks = Array.from({ length: 16 }, (_, i) => i / 16);
    for (const s of sparks) { const k = (t * 0.26 + s) % 1, x = fx + Math.sin(s * 40 + t * 1.6) * (6 + k * 34) + k * 24, y = by - 26 - k * 210; ctx.globalAlpha = (1 - k) * 0.9; ctx.fillStyle = '#ffb45a'; ctx.beginPath(); ctx.arc(x, y, 1.7 * (1 - k) + 0.3, 0, TAU); ctx.fill(); }
    ctx.restore();
    // the boy, sitting by it
    if (!boy) { boy = new H.Player(0, 0); bw = { time: 0, level: { world: 'forest' } }; }
    const x = fx - 74, feet = gy + ground.Y(x) + 1, dt = clamp(t - last, 0, 0.05); last = t;
    boy.x = boy.prevX = x - boy.w / 2; boy.y = boy.prevY = feet - boy.h; boy.state = 'ground'; boy.grounded = true; boy.vx = boy.vy = 0; boy.facing = 1; boy.crouch = true; bw.time = t; if (dt > 0) boy.tickAnim(bw, dt);
    ctx.fillStyle = '#0a0705'; ctx.beginPath(); ctx.ellipse(x - 3, feet + 2, 26, 7, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(x, feet); ctx.scale(1.5, 1.5); ctx.translate(-x, -feet); R.drawPlayer(boy, 1, t, null); ctx.restore();
    // every firefly you have found is here with you
    const n = Math.min(90, 9 + H.progress.most(store)); if (!flyList) flyList = Array.from({ length: 90 }, (_, i) => [H.fx.hash(i * 1.7), H.fx.hash(i * 3.1), H.fx.hash(i * 5.3)]);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const q = flyList[i], X = V.W * (0.34 + q[0] * 0.66) + Math.sin(t * (0.3 + q[2] * 0.3) + i) * 26, Y = 170 + q[1] * 270 + Math.cos(t * (0.4 + q[0] * 0.3) + i * 2) * 18, b = Math.pow(0.5 + 0.5 * Math.sin(t * (0.8 + q[2] * 1.4) + i * 1.9), 2); A.glow(ctx, X, Y, 9 + q[2] * 7, '#d6ff7a', 0.1 + 0.85 * b); } ctx.restore();
  }

  function title(g, t) {
    const R = g.renderer, ctx = R.ctx, V = H.VIEW, x = Math.max(56, V.W * 0.07);
    campfire(R, g.store, t);
    shade(ctx, 0, 0, V.W * 0.62, 0, 'rgba(3,6,8,.86)', 'rgba(3,6,8,0)', [0, 0, V.W * 0.62, V.H]);
    H.art.film(ctx, 1);
    cap(R, g.state === 'options' ? 'Options' : 'Hollow Woods II', x, 70, 58, 'left', 1, '#fffbe9');
    const opt = g.state === 'options', items = opt ? g.optionItems() : g.titleItems();
    const rects = list(R, items, opt ? g.optSel : g.sel, x, opt ? 112 : 124, Math.min(470, V.W * 0.5), opt ? 28 : 36);
    if (g.message && !opt) cap(R, g.message, x, V.H - 44, 15, 'left', 0.95, '#ffe6b0');
    cap(R, H.TOUCH ? 'Tap a line to choose it' : opt ? 'Enter changes a line  ·  Esc goes back' : 'Move A D   Jump Space   Run X   Grab E   Crouch S      Delete clears a journey', x, V.H - 20, 13.5, 'left', 0.55);
    if (!opt) cap(R, 'Produced by Jack Orville Rose Jr', V.W - 20, V.H - 20, 13.5, 'right', 0.75);
    return rects;
  }

  // ------------------------------------------------------------------ the map: the chosen world itself, torn down the middle
  let shown = -1, prev = -1, turnT = 0;
  const nodeX = (i) => { const V = H.VIEW, m = Math.max(66, V.W * 0.07); return m + i * (V.W - m * 2) / 9; }, nodeY = (i) => 286 + Math.sin(i * 1.15 + 0.4) * 17;
  const chipX = (i) => { const V = H.VIEW, w = Math.min(190, (V.W - 80) / 5); return V.W / 2 + (i - 2) * w; };
  function map(g, t) {
    const R = g.renderer, ctx = R.ctx, V = H.VIEW, A = H.art, W = H.WORLDS, slot = g.store.slot(g.slot), wi = Math.floor(g.mapSel / 10), wd = W[wi], max = g.unlocked(), id = wd.id, far = H.odd.UNIVERSE[id].name;
    if (wi !== shown) { prev = shown; shown = wi; turnT = t; }
    const mid = V.W / 2, edge = (y) => mid + (270 - y) * 0.16 + Math.sin(y * 0.05 + t * 1.6) * 5 + Math.sin(y * 0.13 - t * 2.4) * 3;
    const half = (n, right) => { ctx.save(); ctx.beginPath(); ctx.moveTo(right ? V.W : 0, 0); for (let y = 0; y <= V.H; y += 12) ctx.lineTo(edge(y), y); ctx.lineTo(right ? V.W : 0, V.H); ctx.clip(); A.backdrop(ctx, n, t * 9 + wi * 700, 0, t, right ? mid - 60 : 0, right ? V.W : mid + 60, wi); ctx.restore(); };
    half(id, false); half(id + '2', true);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = '#fff'; for (const [w, a] of [[16, 0.1], [6, 0.3], [1.8, 1]]) { ctx.lineWidth = w; ctx.globalAlpha = a; ctx.beginPath(); for (let y = -10; y <= V.H + 10; y += 12) ctx.lineTo(edge(y), y); ctx.stroke(); } ctx.restore();
    shade(ctx, 0, 0, 0, 170, 'rgba(4,7,9,.72)', 'rgba(4,7,9,0)', [0, 0, V.W, 170]); shade(ctx, 0, 215, 0, 400, 'rgba(4,7,9,0)', 'rgba(4,7,9,.9)', [0, 215, V.W, V.H - 215]);
    A.film(ctx, 1);
    cap(R, wd.name, 40, 92, 40, 'left', 1, '#fffbe9'); cap(R, far, V.W - 40, 92, 40, 'right', 1, '#fffbe9');
    cap(R, '‹ Back', 40, 34, 19, 'left', 0.85);
    const tot = H.progress.total(slot); H.icons.fly(ctx, V.W - 150, 33, true, t, 0); cap(R, `${tot} of 200`, V.W - 166, 34, 18, 'right', 0.95);
    { const x = V.W - 292; H.icons.medal(ctx, 0, x, 33, 9, true); cap(R, `${H.progress.medals(slot)} of 150`, x - 18, 34, 18, 'right', 0.95); }
    // the path
    ctx.save(); ctx.setLineDash([2, 9]); ctx.lineCap = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); for (let i = 0; i <= 90; i++) ctx.lineTo(nodeX(i / 10), nodeY(i / 10)); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 10; i++) {
      const idx = wi * 10 + i, x = nodeX(i), y = nodeY(i), locked = idx > max, sel = idx === g.mapSel, rec = H.progress.get(slot, H.LEVEL_ORDER[idx]), r = sel ? 25 : 19, done = rec.t !== null || idx < (slot && slot.unlocked || 0);
      ctx.save(); if (sel) { ctx.globalCompositeOperation = 'lighter'; A.glow(ctx, x, y, 66 + Math.sin(t * 3) * 5, '#ffb84d', 0.8); ctx.globalCompositeOperation = 'source-over'; }
      ctx.fillStyle = locked ? 'rgba(8,12,14,.6)' : sel ? '#ffe0a0' : done ? '#f3efe0' : '#0d1518'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = locked ? 'rgba(255,255,255,.28)' : sel ? '#fff' : done ? 'rgba(10,14,16,.7)' : '#f3efe0'; ctx.stroke(); ctx.restore();
      if (locked) H.icons.lock(ctx, x, y); else R.text(String(i + 1), x, y + 1, sel ? 25 : 20, 'center', sel || done ? '#10181a' : '#f3efe0');
      if (!locked) { for (let k = 0; k < 3; k++) if (rec.medals[k] || rec.t !== null) H.icons.medal(ctx, k, x + (k - 1) * 17, y + r + 16, 6.4, rec.medals[k]); }
    }
    // about the chosen level
    const lid = H.LEVEL_ORDER[g.mapSel], lvl = H.levels[lid], rec = H.progress.get(slot, lid), nf = H.progress.flies(lid);
    cap(R, lvl.name, 40, 384, 30, 'left', 1, '#fffbe9');
    cap(R, rec.t !== null ? `Best ${H.progress.fmt(rec.t)}  ·  ${rec.d ? `fewest falls ${rec.d}` : 'no falls'}  ·  swift under ${H.progress.fmt(H.progress.par(lid))}` : `Not finished yet  ·  swift under ${H.progress.fmt(H.progress.par(lid))}`, 40, 415, 16.5, 'left', 0.85);
    for (let i = 0; i < nf; i++) H.icons.fly(ctx, 46 + i * 21, 443, !!(rec.f >> i & 1), t, i);
    cap(R, 'fireflies', 46 + nf * 21, 444, 15, 'left', 0.7);
    const pr = { x: V.W - 40 - 170, y: 378, w: 170, h: 52 }; g.playRect = pr;
    ctx.fillStyle = '#ffd98a'; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(pr.x, pr.y, pr.w, pr.h, 26); else ctx.rect(pr.x, pr.y, pr.w, pr.h); ctx.fill(); R.text('Play', pr.x + pr.w / 2, pr.y + 27, 26, 'center', '#16120a');
    // the five worlds
    for (let i = 0; i < 5; i++) { const on = i === wi, open = i * 10 <= max, x = chipX(i); cap(R, W[i].name, x, V.H - 46, on ? 19 : 16.5, 'center', on ? 1 : open ? 0.68 : 0.32, on ? '#ffd98a' : '#e6e3d6'); if (on) { ctx.fillStyle = '#ffd98a'; ctx.fillRect(x - 22, V.H - 32, 44, 2); } }
    cap(R, H.TOUCH ? 'Tap a level, then Play' : g.store.data.settings.allUnlocked ? 'Every level is open  ·  R turns this off' : 'Arrows choose  ·  Enter plays  ·  Esc goes back  ·  R opens every level', mid, V.H - 14, 13.5, 'center', 0.5);
    const k = clamp((t - turnT) / 0.35, 0, 1); if (k < 1) { ctx.fillStyle = `rgba(4,7,9,${1 - k})`; ctx.fillRect(0, 60, V.W, V.H - 120); }
  }
  function mapTap(g, p) {
    const V = H.VIEW, max = g.unlocked(), wi = Math.floor(g.mapSel / 10), r = g.playRect;
    if (p.x < 150 && p.y < 62) return 'back';
    if (r && p.x > r.x - 8 && p.x < r.x + r.w + 8 && p.y > r.y - 8 && p.y < r.y + r.h + 8) return 'play';
    if (p.y > V.H - 70 && p.y < V.H - 24) { for (let i = 0; i < 5; i++) if (Math.abs(p.x - chipX(i)) < Math.min(190, (V.W - 80) / 5) / 2 && i * 10 <= max) return Math.min(max, i * 10 + (i === wi ? g.mapSel % 10 : 0)); return null; }
    for (let i = 0; i < 10; i++) if (Math.abs(p.x - nodeX(i)) < 34 && Math.abs(p.y - nodeY(i)) < 48) { const idx = wi * 10 + i; return idx > max ? null : idx === g.mapSel ? 'play' : idx; }
    return null;
  }

  // ------------------------------------------------------------------ the end of a level
  function results(g, t) {
    const R = g.renderer, ctx = R.ctx, V = H.VIEW, e = g.result, k = ease(t / 0.9), x = Math.max(56, V.W * 0.07) - (1 - k) * 60;
    ctx.fillStyle = `rgba(255,248,224,${0.5 * clamp(t / 0.5, 0, 1) * clamp(1.4 - t, 0, 1)})`; ctx.fillRect(0, 0, V.W, V.H);
    ctx.save(); ctx.globalAlpha = k; shade(ctx, V.W * 0.3, 0, V.W * 0.62, 0, 'rgba(4,8,10,.92)', 'rgba(4,8,10,0)', [0, 0, V.W * 0.62, V.H]); ctx.restore();
    if (k < 0.2) return [];
    cap(R, 'Out of the dark', x, 62, 18, 'left', k * 0.75); cap(R, e.name, x, 96, 34, 'left', k, '#fffbe9');
    const rows = [[`${e.count} of ${e.flies} fireflies`, e.medals[0], e.count >= e.flies ? 'Every firefly found' : 'Some are still out there'], [H.progress.fmt(e.time), e.medals[1], e.best ? 'Your fastest yet' : `Swift is under ${H.progress.fmt(e.par)}`], [e.falls === 0 ? 'No falls' : e.falls === 1 ? '1 fall' : `${e.falls} falls`, e.medals[2], e.falls === 0 ? 'Not once' : e.medals[2] ? 'You have done it with none' : 'Finish without falling for this one']];
    rows.forEach((r, i) => { const q = ease((t - 0.7 - i * 0.35) / 0.4); if (q <= 0) return; const y = 162 + i * 60; H.icons.medal(ctx, i, x + 18, y, 15 * (r[1] ? 1 + Math.sin(q * Math.PI) * 0.4 : 1), r[1], q); cap(R, r[0], x + 52, y - 8, 23, 'left', q); cap(R, r[2], x + 52, y + 15, 14.5, 'left', q * 0.65); });
    if (e.scarf) { const q = ease((t - 2) / 0.5); ctx.save(); ctx.globalAlpha = q; ctx.strokeStyle = H.progress.colour(e.scarf, now()); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 8, 340); ctx.quadraticCurveTo(x + 18, 330 + Math.sin(t * 3) * 3, x + 30, 340 + Math.sin(t * 3 + 1) * 4); ctx.stroke(); ctx.restore(); cap(R, `New scarf: ${e.scarf.name}`, x + 52, 337, 19, 'left', q, '#ffe6b0'); }
    if (t < 0.9) return [];
    return list(R, g.endItems(), g.endSel, x + 4, 372, 340, 38);
  }

  function pause(g) {
    const R = g.renderer, ctx = R.ctx, V = H.VIEW, x = Math.max(56, V.W * 0.07);
    ctx.fillStyle = 'rgba(4,7,9,.5)'; ctx.fillRect(0, 0, V.W, V.H); shade(ctx, 0, 0, V.W * 0.66, 0, 'rgba(4,7,9,.88)', 'rgba(4,7,9,0)', [0, 0, V.W * 0.66, V.H]);
    cap(R, 'Paused', x, 66, 52, 'left', 1, '#fffbe9');
    const w = g.world, sub = g.run ? `Endless Runner, ${w.level.name}` : `${w.level.name}  ·  ${H.progress.fmt(g.runT + w.time)}  ·  ${H.progress.bits(w.flies.reduce((n, f, i) => n | (f.got || f.had ? 1 << i : 0), 0))} of ${w.flies.length} fireflies`;
    cap(R, sub, x, 108, 17, 'left', 0.75);
    return list(R, g.pauseItems(), g.pauseSel, x, 134, Math.min(470, V.W * 0.5), 33);
  }

  // ------------------------------------------------------------------ the runner's maps, and the end of a run
  const rx = (k) => { const V = H.VIEW; return V.W * 0.5 + (k - 1) * Math.min(112, V.W * 0.105); }, ry = (wi) => 142 + wi * 66;
  function runner(g, t) {
    const R = g.renderer, ctx = R.ctx, V = H.VIEW, wd = H.WORLDS[Math.floor(g.rSel / 5)], x = Math.max(56, V.W * 0.07);
    H.art.backdrop(ctx, wd.id, t * 130, 0, t, 0, V.W, 3); ctx.fillStyle = 'rgba(4,7,9,.55)'; ctx.fillRect(0, 0, V.W, V.H); shade(ctx, 0, 0, V.W * 0.6, 0, 'rgba(4,7,9,.7)', 'rgba(4,7,9,0)', [0, 0, V.W * 0.6, V.H]); H.art.film(ctx, 1);
    cap(R, '‹ Back', 40, 34, 19, 'left', 0.85); cap(R, 'Endless Runner', x, 82, 42, 'left', 1, '#fffbe9');
    for (let wi = 0; wi < 5; wi++) {
      cap(R, H.WORLDS[wi].name, x, ry(wi), 23, 'left', wi === Math.floor(g.rSel / 5) ? 1 : 0.65);
      for (let k = 0; k < 5; k++) { const i = wi * 5 + k, sel = i === g.rSel, X = rx(k), y = ry(wi); if (sel) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; H.art.glow(ctx, X, y, 64, '#ffb84d', 0.8); ctx.restore(); } ctx.fillStyle = sel ? '#ffe0a0' : '#f3efe0'; ctx.beginPath(); ctx.arc(X, y, sel ? 24 : 18, 0, TAU); ctx.fill(); R.text(String(i + 1), X, y + 1, sel ? 24 : 19, 'center', '#10181a'); }
    }
    cap(R, `${H.runner.mapName(g.rSel)}  ·  your best run is ${Math.round(g.store.data.settings.runnerBest || 0)} m`, x, V.H - 58, 20, 'left', 1, '#ffe6b0');
    cap(R, H.TOUCH ? 'Tap a map, then tap it again to run' : 'You run on your own. Jump with Space, slide with S. Three lives, and one back for every map you finish.', x, V.H - 26, 15, 'left', 0.65);
  }
  function runnerTap(p) { if (p.x < 150 && p.y < 62) return 'back'; for (let i = 0; i < 25; i++) if (Math.abs(p.x - rx(i % 5)) < 44 && Math.abs(p.y - ry(Math.floor(i / 5))) < 31) return i; return null; }
  function ending(g, t, head, lines, items, sel) {
    const R = g.renderer, ctx = R.ctx, V = H.VIEW, x = Math.max(56, V.W * 0.07); campfire(R, g.store, t); shade(ctx, 0, 0, V.W * 0.62, 0, 'rgba(3,6,8,.86)', 'rgba(3,6,8,0)', [0, 0, V.W * 0.62, V.H]); H.art.film(ctx, 1);
    cap(R, head, x, 130, 58, 'left', 1, '#fffbe9'); lines.forEach((l, i) => cap(R, l, x, 188 + i * 28, 20, 'left', 0.85)); return list(R, items, sel, x, 214 + lines.length * 28, 380, 40);
  }

  H.screens = { pause, runner, runnerTap, ending, cap, list, title, map, mapTap, results, campfire };
})(globalThis.Hollow = globalThis.Hollow || {});
