// Renderer and camera. Positions are interpolated between physics steps so motion is smooth at any refresh rate.
// The scenery, terrain and light come from art.js; this file draws the things you touch, the boy, and the menus.
(function (H) {
  'use strict';
  const { TS } = H;
  H.FONT = '"IM Fell", Georgia, "Times New Roman", serif';
  let VIEW_W = 960;
  const VIEW_H = 540;
  H.VIEW = { W: VIEW_W, H: VIEW_H };
  // Mobile full screen: widen the view to the screen's shape (null = normal 16:9).
  H.setViewAspect = a => {
    VIEW_W = H.VIEW.W = a ? Math.max(960, Math.min(1300, Math.round(VIEW_H * a / 2) * 2)) : 960;
    if (H.setWeatherWidth) H.setWeatherWidth(VIEW_W);
    if (H.game && H.game.renderer) H.game.renderer.resize();
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  class Camera {
    constructor() { this.x = 0; this.y = 0; this.prevX = 0; this.prevY = 0; this.look = 0; this.shake = 0; this.peek = 0; }
    target(world) {
      const p = world.player;
      return { x: p.x + p.w / 2 + this.look - VIEW_W / 2, y: p.y + p.h / 2 - 78 - VIEW_H / 2 + this.peek };
    }
    clamp(world) {
      this.x = Math.max(0, Math.min(this.x, world.width - VIEW_W));
      this.y = Math.max(Math.min(0, world.height - VIEW_H), Math.min(this.y, world.height - VIEW_H));
    }
    snap(world) {
      this.look = world.player.facing * (world.runner ? 150 : 70);
      const t = this.target(world);
      this.x = t.x; this.y = t.y; this.clamp(world);
      this.prevX = this.x; this.prevY = this.y;
    }
    update(world, dt) {
      this.prevX = this.x; this.prevY = this.y;
      if (world.fadeInT > 0 && world.fade > 0.95) { this.snap(world); return; }
      this.look += (world.player.facing * (world.runner ? 150 : 70) - this.look) * (1 - Math.exp(-dt * 1.5));
      // lean down to see where a fall is going, or when crouching at an edge
      const p = world.player, down = p.state === 'air' && p.vy > 260 ? 70 : p.state === 'ladder' && p.vy > 0 ? 60 : 0;
      this.peek += (down - this.peek) * (1 - Math.exp(-dt * 2.5));
      this.shake = Math.max(0, this.shake - dt * (4 + this.shake * 3));
      const t = this.target(world);
      const k = 1 - Math.exp(-dt * 4);
      this.x += (t.x - this.x) * k;
      this.y += (t.y - this.y) * (1 - Math.exp(-dt * 3));
      this.clamp(world);
    }
  }

  class Renderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.scale = 1;
      this.resize();
    }

    resize() {
      const dpr = Math.min(2, globalThis.devicePixelRatio || 1);
      const s = Math.min(innerWidth / VIEW_W, innerHeight / VIEW_H);
      this.scale = s;
      this.canvas.style.width = Math.floor(VIEW_W * s) + 'px';
      this.canvas.style.height = Math.floor(VIEW_H * s) + 'px';
      this.canvas.width = Math.floor(VIEW_W * s * dpr);
      this.canvas.height = Math.floor(VIEW_H * s * dpr);
      this.ctx.setTransform(s * dpr, 0, 0, s * dpr, 0, 0);
      if (H.art) H.art.setScale(s * dpr);
    }

    // Canvas-space -> view-space (for mouse clicks on menus).
    toView(clientX, clientY) {
      const r = this.canvas.getBoundingClientRect();
      return { x: (clientX - r.left) / r.width * VIEW_W, y: (clientY - r.top) / r.height * VIEW_H };
    }

    drawWorld(world, cam, a, debug, weather, opts = {}) {
      const A = H.art, ctx = this.ctx, t = world.time, id = world.level.world || 'forest';
      world.odd = !!(world.rift && cam.x + VIEW_W / 2 > world.rift);
      const sh = opts.still ? 0 : cam.shake || 0;
      const cx = lerp(cam.prevX, cam.x, a) + (sh ? Math.sin(t * 91) * sh : 0), cy = lerp(cam.prevY, cam.y, a) + (sh ? Math.cos(t * 77) * sh * 0.8 : 0);

      // zoom: magnify around the player, never showing anything outside the normal view
      const z = world.runner ? 1 : H.ZOOMS.includes(opts.zoom) ? opts.zoom : 1, pl = world.player, half = (v) => v / (2 * z);
      const px = lerp(pl.prevX, pl.x, a) + pl.w / 2, py = lerp(pl.prevY, pl.y, a) + pl.h / 2;
      const fx = Math.max(half(VIEW_W), Math.min(VIEW_W - half(VIEW_W), px + cam.look * 0.6 - cx)), fy = Math.max(half(VIEW_H), Math.min(VIEW_H - half(VIEW_H), py - 26 - cy));
      this.view = { z, fx, fy, cx, cy };
      const sx = (x) => (x - cx - fx) * z + VIEW_W / 2, sy = (y) => (y - cy - fy) * z + VIEW_H / 2;

      // the two worlds meet at the tear, wherever it is on the screen
      const rx = world.rift ? Math.round(sx(world.rift)) : 1e9, near = id, far = id + '2';
      const each = (fn) => {
        if (rx >= VIEW_W) return fn(near, 0, VIEW_W); if (rx <= 0) return fn(far, 0, VIEW_W);
        for (const [n, x0, x1] of [[near, 0, rx], [far, rx, VIEW_W]]) { ctx.save(); ctx.beginPath(); ctx.moveTo(x0 ? VIEW_W : 0, 0); for (let y = 0; y <= VIEW_H; y += 12) ctx.lineTo(rx + Math.sin(y * 0.05 + t * 3) * 5 + Math.sin(y * 0.13 - t * 5) * 3, y); ctx.lineTo(x0 ? VIEW_W : 0, VIEW_H); ctx.closePath(); ctx.clip(); fn(n, Math.max(0, x0 - 9), Math.min(VIEW_W, x1 + 9)); ctx.restore(); }
      };
      each((n, x0, x1) => A.backdrop(ctx, n, cx + fx, cy, t, x0, x1, this.seed || 0));
      const palAt = (x) => A.palFor(id, world.rift && x > world.rift);
      const pal = palAt(px);
      const glowK = 0.55 + 0.45 * Math.sin(t * 3.2), spikes = [], lights = [];

      ctx.save();
      ctx.translate(VIEW_W / 2, VIEW_H / 2); ctx.scale(z, z); ctx.translate(-fx - cx, -fy - cy);
      const wx0 = cx + fx - half(VIEW_W), wx1 = cx + fx + half(VIEW_W), wy0 = cy + fy - half(VIEW_H), wy1 = cy + fy + half(VIEW_H);
      const seen = (x, m) => x > wx0 - (m || 60) && x < wx1 + (m || 60);
      const c0 = Math.max(0, Math.floor(wx0 / TS)), c1 = Math.min(world.cols - 1, Math.floor(wx1 / TS));
      const r0 = Math.max(0, Math.floor(wy0 / TS)), r1 = Math.min(world.rows - 1, Math.floor(wy1 / TS));
      for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) if (world.tiles[r * world.cols + c] === H.T.SPIKE) spikes.push(c * TS, r * TS);
      if (!world.terrain) world.terrain = new A.Terrain(world);

      this.drawExit(ctx, world, t, lights);
      this.drawLamps(ctx, world, t, seen, palAt, lights);
      world.lampT = t;
      world.terrain.draw(ctx, wx0, wx1);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const rim = (x, k) => A.rgba(palAt(x).rim, k), ink = (x) => palAt(x).ink, body = (x, k) => A.mix(palAt(x).ink, palAt(x).ground, k);

      // planks: a sagging board with grain and two nails
      for (const k of world.planks) {
        if (!seen(k.x, k.w + 80)) continue;
        if (!k.broken) {
          ctx.fillStyle = A.mix(ink(k.x), '#5a4632', 0.55); ctx.fillRect(k.x, k.y, k.w, k.h);
          ctx.fillStyle = rim(k.x, 0.5); ctx.fillRect(k.x, k.y, k.w, 1.4);
          ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 16; i < k.w; i += 16) { ctx.moveTo(k.x + i, k.y + 1); ctx.lineTo(k.x + i - 1, k.y + k.h); } ctx.moveTo(k.x + 2, k.y + 6); ctx.lineTo(k.x + k.w - 4, k.y + 5); ctx.stroke();
        } else if (k.breakT < 1.2) {
          const f = k.breakT; ctx.fillStyle = A.rgba(A.mix(ink(k.x), '#5a4632', 0.55), 1 - f / 1.2);
          for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(k.x + (i + 0.5) * k.w / 7 + (i - 3) * f * 22, k.y + f * f * 300 + (i % 3) * 6 * f - f * 40); ctx.rotate((i - 3) * f * 2.4); ctx.fillRect(-k.w / 15, -3, k.w / 7.5, 5); ctx.restore(); }
        }
      }

      // plates: a slab that sinks, with a light that comes on
      for (const q of world.plates) {
        if (!seen(q.x, q.w + 60)) continue; const d = q.pressed ? 3 : 0;
        ctx.fillStyle = body(q.x, 0.9); ctx.fillRect(q.x + 2, q.y - 5 + d, q.w - 4, 6 - d); ctx.fillStyle = rim(q.x, 0.8); ctx.fillRect(q.x + 2, q.y - 5 + d, q.w - 4, 1.4);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; A.glow(ctx, q.x + q.w / 2, q.y - 4, q.pressed ? 40 : 15, q.pressed ? '#ffe39a' : palAt(q.x).accent, q.pressed ? 0.6 : 0.24 + 0.12 * glowK); ctx.restore(); if (q.pressed) lights.push([q.x + q.w / 2, q.y - 10, 60, 0.7]);
      }

      // levers
      for (const l of world.levers) {
        if (!seen(l.x)) continue; const an = lerp(l.prevAnim, l.anim, a), bx = l.x + l.w / 2, by = l.y + l.h, ang = -0.7 + an * 1.4, ex = bx + Math.sin(ang) * 23, ey = by - 5 - Math.cos(ang) * 23, col = l.on ? '#ffe39a' : pal.accent;
        ctx.strokeStyle = ink(l.x); ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(bx, by - 5); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.fillStyle = body(l.x, 0.6); ctx.beginPath(); ctx.moveTo(bx - 11, by); ctx.lineTo(bx - 7, by - 9); ctx.lineTo(bx + 7, by - 9); ctx.lineTo(bx + 11, by); ctx.fill(); ctx.strokeStyle = rim(l.x, 0.6); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx - 7, by - 9); ctx.lineTo(bx + 7, by - 9); ctx.stroke();
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(ex, ey, 3.6, 0, 6.283); ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; A.glow(ctx, ex, ey, 22, col, 0.55 + 0.25 * glowK); ctx.restore(); lights.push([ex, ey, 60, 0.8]);
      }

      // movers: gates, lifts, bridges, crushers
      for (const m of world.movers) {
        const x = lerp(m.prevX, m.x, a), y = lerp(m.prevY, m.y, a); if (!seen(x, m.w + 80)) continue;
        if (m.kind === 'gate') { // an iron portcullis
          ctx.fillStyle = A.rgba(ink(x), 0.9); ctx.fillRect(x, y, m.w, m.h); ctx.fillStyle = body(x, 0.95);
          const n = Math.max(2, Math.round(m.w / 11)); for (let i = 0; i < n; i++) { const X = x + (i + 0.5) * m.w / n; ctx.fillRect(X - 1.8, y, 3.6, m.h); }
          for (let yy = y + 9; yy < y + m.h - 4; yy += 22) { ctx.fillRect(x, yy, m.w, 3.4); ctx.fillStyle = rim(x, 0.45); ctx.fillRect(x, yy, m.w, 1); ctx.fillStyle = body(x, 0.95); }
          ctx.beginPath(); for (let i = 0; i < n; i++) { const X = x + (i + 0.5) * m.w / n; ctx.moveTo(X - 3, y + m.h - 6); ctx.lineTo(X, y + m.h); ctx.lineTo(X + 3, y + m.h - 6); } ctx.fill();
        } else if (m.kind === 'crusher') {
          ctx.strokeStyle = body(x, 0.7); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x + m.w / 2, m.y0 - 26); ctx.lineTo(x + m.w / 2, y); ctx.stroke(); ctx.strokeStyle = rim(x, 0.35); ctx.lineWidth = 1; ctx.beginPath(); for (let yy = m.y0 - 20; yy < y; yy += 8) { ctx.moveTo(x + m.w / 2 - 4, yy); ctx.lineTo(x + m.w / 2 + 4, yy + 3); } ctx.stroke();
          const g = ctx.createLinearGradient(0, y, 0, y + m.h); g.addColorStop(0, body(x, 1)); g.addColorStop(1, ink(x)); ctx.fillStyle = g; ctx.fillRect(x, y, m.w, m.h);
          ctx.fillStyle = rim(x, 0.5); ctx.fillRect(x, y, m.w, 1.4); ctx.save(); ctx.beginPath(); ctx.rect(x, y + m.h - 9, m.w, 7); ctx.clip(); ctx.fillStyle = '#e9c46a'; ctx.globalAlpha = 0.75; ctx.beginPath(); for (let i = -10; i < m.w; i += 14) { ctx.moveTo(x + i, y + m.h); ctx.lineTo(x + i + 9, y + m.h - 10); ctx.lineTo(x + i + 16, y + m.h - 10); ctx.lineTo(x + i + 7, y + m.h); } ctx.fill(); ctx.restore();
          ctx.fillStyle = ink(x); for (const q of [6, m.w - 6]) { ctx.beginPath(); ctx.arc(x + q, y + 8, 2.4, 0, 6.283); ctx.fill(); }
        } else {
          if (m.kind === 'lift') { ctx.strokeStyle = A.rgba(ink(x), 0.8); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x + 6, y); ctx.lineTo(x + 6, y - 2000); ctx.moveTo(x + m.w - 6, y); ctx.lineTo(x + m.w - 6, y - 2000); ctx.stroke(); }
          ctx.fillStyle = body(x, 0.55); ctx.fillRect(x, y, m.w, m.h); ctx.fillStyle = rim(x, 0.75); ctx.fillRect(x, y, m.w, 1.6);
          ctx.strokeStyle = A.rgba(ink(x), 0.8); ctx.lineWidth = 1.2; ctx.beginPath(); for (let i = 14; i < m.w; i += 14) { ctx.moveTo(x + i, y + 2); ctx.lineTo(x + i, y + m.h); } ctx.stroke();
          if (m.kind === 'lift') for (const q of [6, m.w - 6]) { ctx.fillStyle = body(x, 0.9); ctx.beginPath(); ctx.arc(x + q, y + 1, 4, 0, 6.283); ctx.fill(); }
        }
      }

      // bear traps
      for (const q of world.traps) {
        if (!seen(q.x)) continue; const close = q.armed ? 0 : Math.min(1, q.snapT * 10 + (q.snapT > 0 ? 0.6 : 1)), mx = q.x + q.w / 2, by = q.y + 10, R = q.w / 2;
        ctx.strokeStyle = body(q.x, 0.8); ctx.fillStyle = body(q.x, 0.8); ctx.lineWidth = 2.4;
        for (const s of [-1, 1]) { ctx.save(); ctx.translate(mx, by - 1); ctx.rotate(s * (1.36 * (1 - close) + 0.08)); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -R); ctx.stroke(); ctx.beginPath(); for (let i = 0; i < 4; i++) { const yy = -2.5 - i * 3.1; ctx.moveTo(0, yy); ctx.lineTo(-s * 4.4, yy - 1.4); ctx.lineTo(0, yy - 2.9); } ctx.fill(); ctx.restore(); }
        ctx.fillRect(mx - 4, by - 3, 8, 3);
      }

      // saws
      for (const sw of world.saws) {
        const ret = lerp(sw.prevRetract, sw.retract, a), X = lerp(sw.prevCx, sw.cx, a), Y = lerp(sw.prevCy, sw.cy, a), rr = sw.r * (1 - ret); if (ret >= 1 || !seen(X)) continue;
        if (sw.dx || sw.dy) { ctx.strokeStyle = A.rgba(ink(X), 0.55); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sw.x0, sw.y0); ctx.lineTo(sw.x0 + sw.dx, sw.y0 + sw.dy); ctx.stroke(); }
        const g = ctx.createLinearGradient(X - rr, Y - rr, X + rr, Y + rr); g.addColorStop(0, A.mix(ink(X), palAt(X).rim, 0.5)); g.addColorStop(0.45, body(X, 0.7)); g.addColorStop(1, ink(X)); ctx.fillStyle = g;
        ctx.beginPath(); for (let i = 0; i < 16; i++) { const q = sw.spin + i / 16 * 6.283; ctx.lineTo(X + Math.cos(q) * rr * 0.8, Y + Math.sin(q) * rr * 0.8); ctx.lineTo(X + Math.cos(q + 0.3) * rr, Y + Math.sin(q + 0.3) * rr); } ctx.closePath(); ctx.fill();
        ctx.strokeStyle = A.rgba(ink(X), 0.7); ctx.lineWidth = 1.2; ctx.beginPath(); for (let i = 0; i < 5; i++) { const q = sw.spin + i * 1.2566; ctx.moveTo(X + Math.cos(q) * rr * 0.28, Y + Math.sin(q) * rr * 0.28); ctx.lineTo(X + Math.cos(q + 0.25) * rr * 0.66, Y + Math.sin(q + 0.25) * rr * 0.66); } ctx.stroke();
        ctx.fillStyle = ink(X); ctx.beginPath(); ctx.arc(X, Y, rr * 0.2, 0, 6.283); ctx.fill();
      }

      // ropes, wandering lights, stones and sleepers
      H.odd.drawWorld(ctx, world, a);

      // crates & boulders
      for (const k of world.bodies) {
        const x = lerp(k.prevX, k.x, a), y = lerp(k.prevY, k.y, a); if (!seen(x)) continue;
        if (k.kind === 'boulder') {
          const ang = lerp(k.prevAngle, k.angle, a), R = k.w / 2; ctx.save(); ctx.translate(x + R, y + R);
          const g = ctx.createRadialGradient(-R * 0.4, -R * 0.5, 2, 0, 0, R); g.addColorStop(0, A.mix(body(x, 1), palAt(x).rim, 0.2)); g.addColorStop(1, ink(x)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.283); ctx.fill();
          ctx.rotate(ang); ctx.strokeStyle = A.rgba(ink(x), 0.85); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-R * 0.8, -R * 0.2); ctx.lineTo(-R * 0.25, 0); ctx.lineTo(0, R * 0.55); ctx.lineTo(R * 0.4, R * 0.75); ctx.moveTo(-R * 0.25, 0); ctx.lineTo(R * 0.3, -R * 0.4); ctx.lineTo(R * 0.55, -R * 0.75); ctx.moveTo(R * 0.3, -R * 0.4); ctx.lineTo(R * 0.85, R * 0.05); ctx.stroke(); ctx.restore();
        } else {
          ctx.fillStyle = A.mix(ink(x), '#6b5236', 0.42); ctx.fillRect(x, y, k.w, k.h);
          ctx.strokeStyle = A.rgba(ink(x), 0.75); ctx.lineWidth = 1.2; ctx.beginPath(); for (let i = 8; i < k.h; i += 8) { ctx.moveTo(x + 3, y + i); ctx.lineTo(x + k.w - 3, y + i); } ctx.stroke();
          ctx.strokeStyle = A.mix(ink(x), '#8a6b48', 0.6); ctx.lineWidth = 4; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(x + 4, y + k.h - 4); ctx.lineTo(x + k.w - 4, y + 4); ctx.stroke(); ctx.strokeRect(x + 2, y + 2, k.w - 4, k.h - 4); ctx.lineCap = 'round';
          ctx.fillStyle = ink(x); for (const q of [[4, 4], [k.w - 4, 4], [4, k.h - 4], [k.w - 4, k.h - 4]]) { ctx.beginPath(); ctx.arc(x + q[0], y + q[1], 1.1, 0, 6.283); ctx.fill(); }
          ctx.fillStyle = rim(x, 0.55); ctx.fillRect(x, y, k.w, 1.2);
        }
      }

      for (const m of world.monsters) if (seen(m.x, 140)) H.monsters.draw(ctx, m, t, a, false);
      this.drawGlow(world, a, spikes, glowK);

      const p = world.player;
      if (world.extras) world.extras.api.draw(ctx, wx0, wx1);
      if (H.pickups) H.pickups.draw(ctx, world, t);
      if (opts.ghost) this.drawGhost(opts.ghost, a, world);
      if (world.invuln > 0 && Math.floor(t * 14) % 2) ctx.globalAlpha = 0.35;
      if (!p.dead || world.fade < 1) this.drawPlayer(p, a, t, world);
      ctx.globalAlpha = 1;
      if (H.pickups) H.pickups.drawShield(ctx, p, t);
      if (debug) this.drawDebug(world, a);

      // what gives off light
      lights.push([px, py - 6, 175, 1]);
      for (const q of world.pickups || []) if (!q.got && seen(q.x)) lights.push([q.x, q.y, 70, 0.8]);
      for (const l of [world.motes, world.flies]) for (const q of l || []) if (!q.got && seen(q.x)) lights.push([q.x, q.y, 95, 0.95]);
      for (const q of world.runes || []) if (seen(q.x)) lights.push([q.x, q.y - 24, q.lit ? 110 : 46, 0.8]);
      for (const q of world.sleepers || []) if (seen(q.x)) lights.push([q.x, q.y - 10, 60, 0.6]);
      for (const q of world.saws) if (seen(q.cx)) lights.push([q.cx, q.cy, 80, 0.75]);
      for (const m of world.movers) if (seen(m.x, 100)) lights.push([m.x + m.w / 2, m.y + m.h - 8, Math.max(70, m.w), 0.55]);
      for (const m of world.monsters) if (seen(m.x)) lights.push([m.x + m.w / 2, m.y + m.h / 2, 80, 0.8]);
      if (world.extras) for (const q of world.extras.api.list) if (!q.done && seen(q.x)) lights.push([q.x, q.y - 26, 85, 0.75]);
      for (let i = 0; i < spikes.length; i += 2) lights.push([spikes[i] + 16, spikes[i + 1] + 14, 40, 0.5]);
      ctx.restore();

      const sees = lights.map((l) => [sx(l[0]), sy(l[1]), l[2] * z, l[3]]), P0 = A.PAL[near], P1 = A.PAL[far] || P0;
      const edge = Math.max(0, Math.min(VIEW_W, rx));
      A.darkness(ctx, [[0, edge, P0.shade, P0.ink], [edge, VIEW_W, P1.shade, P1.ink]], sees);
      if (weather) { const drops = []; if (weather.type === 'rain') for (let i = 0; i < 16; i++) { const wx = wx0 + Math.random() * (wx1 - wx0), y = world.terrain.floor(wx, wy0); if (y !== null && y < wy1) drops.push([sx(wx), sy(y), Math.random()]); } weather.draw(ctx, opts, pal, drops); }
      each((n, x0, x1) => A.drawFront(ctx, n, cx + fx, t, x0, x1));
      if (world.rift && rx > -80 && rx < VIEW_W + 80) H.odd.drawTear(ctx, rx, t, P1);
      A.film(ctx, opts.grain == null ? 1 : opts.grain / 0.6);
      if (world.fade > 0) { // the dark closes in on you, and opens again
        const X = sx(px), Y = sy(py), R = Math.pow(1 - world.fade, 1.6) * VIEW_W * 0.75; ctx.fillStyle = '#000'; ctx.globalAlpha = Math.min(1, world.fade * 1.8); ctx.beginPath(); ctx.rect(0, 0, VIEW_W, VIEW_H); ctx.arc(X, Y, Math.max(0.1, R), 0, 6.283, true); ctx.fill('evenodd'); ctx.globalAlpha = 1;
      }
    }

    // A bent post with a lantern at every checkpoint: dark until you reach it.
    drawLamps(ctx, world, t, seen, palAt, lights) {
      const A = H.art; if (!world.lamps) world.lamps = world.checkpoints.map(() => 0);
      world.checkpoints.forEach((c, i) => {
        if (!seen(c.x, 90)) return; const on = i <= world.cpIndex, k = world.lamps[i] = Math.max(0, Math.min(1, world.lamps[i] + (on ? 1 : -1) * Math.max(0, Math.min(0.1, t - (world.lampT || 0))) * 2.2)), p = palAt(c.x), x = c.x - 15, y = c.y, sw = Math.sin(t * 1.4 + i) * 0.09;
        ctx.strokeStyle = p.ink; ctx.lineWidth = 3.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y + 4); ctx.bezierCurveTo(x - 4, y - 30, x + 3, y - 52, x - 1, y - 66); ctx.quadraticCurveTo(x + 4, y - 78, x + 18, y - 72); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 46); ctx.lineTo(x + 9, y - 71); ctx.stroke();
        ctx.save(); ctx.translate(x + 18, y - 72); ctx.rotate(sw); ctx.fillStyle = p.ink; ctx.fillRect(-0.7, 0, 1.4, 7); ctx.beginPath(); ctx.moveTo(-6, 10); ctx.lineTo(0, 5); ctx.lineTo(6, 10); ctx.fill(); ctx.fillRect(-5, 21, 10, 2.4);
        ctx.fillStyle = A.mix(p.ink, '#ffcf6e', 0.12 + 0.88 * k); ctx.fillRect(-4, 10, 8, 11); ctx.fillStyle = p.ink; ctx.fillRect(-0.6, 10, 1.2, 11); ctx.restore();
        if (k > 0.03) { const f = k * (0.86 + 0.14 * Math.sin(t * 11 + i * 3) * Math.sin(t * 7.3)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; A.glow(ctx, x + 18, y - 56, 74, '#ffb84d', 0.62 * f); ctx.restore(); lights.push([x + 18, y - 52, 190, f]); }
      });
    }
    // The way out: a doorway of light.
    drawExit(ctx, world, t, lights) {
      if (!Number.isFinite(world.endX) || Math.abs(world.endX - world.player.x) > 1100) return;
      const A = H.art, x = world.endX + 22, y = world.exitY === undefined ? (world.exitY = world.terrain.floor(x, Math.max(0, world.checkpoints[world.checkpoints.length - 1].y - 150)) || world.player.y) : world.exitY;
      const near = Math.max(0, 1 - Math.abs(world.player.x - x) / 500);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; A.glow(ctx, x, y - 42, 150 + near * 60 + Math.sin(t * 1.6) * 8, '#fff2c8', 0.75);
      ctx.save(); ctx.beginPath(); ctx.rect(x - 90, y - 620, 180, 620); ctx.clip(); ctx.translate(x, y); ctx.scale(0.1, 1); A.glow(ctx, 0, 0, 600, '#fff2c8', 0.95); ctx.restore(); ctx.restore();
      ctx.fillStyle = '#fffdf2'; ctx.beginPath(); ctx.moveTo(x - 17, y + 2); ctx.lineTo(x - 17, y - 52); ctx.arc(x, y - 52, 17, Math.PI, 0); ctx.lineTo(x + 17, y + 2); ctx.fill();
      for (let i = 0; i < 12; i++) { const k = (t * 0.35 + i / 12) % 1; ctx.fillStyle = `rgba(255,250,226,${0.9 * (1 - k)})`; ctx.beginPath(); ctx.arc(x + Math.sin(i * 4.1 + t) * (18 + k * 16), y - 6 - k * 120, 1.8 * (1 - k) + 0.4, 0, 6.283); ctx.fill(); }
      lights.push([x, y - 40, 260, 1]);
    }
    // Your best run, as a pale shape of light.
    drawGhost(gh, a, world) {
      if (!this.gc) { this.gc = document.createElement('canvas'); this.gc.width = this.gc.height = 220; }
      const g = this.gc.getContext('2d'), q = gh.p, S = 2, X = lerp(q.prevX, q.x, a) + q.w / 2, Y = lerp(q.prevY, q.y, a) + q.h / 2, main = this.ctx;
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 220, 220); g.setTransform(S, 0, 0, S, 110 - X * S, 110 - Y * S);
      this.ctx = g; try { this.drawPlayer(q, a, world.time, null); } finally { this.ctx = main; }
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(214,240,255,.86)'; g.fillRect(0, 0, 220, 220);
      main.save(); main.globalCompositeOperation = 'lighter'; H.art.glow(main, X, Y, 46, '#bfe4ff', 0.3); main.globalCompositeOperation = 'source-over'; main.globalAlpha = 0.62; main.drawImage(this.gc, X - 55, Y - 55, 110, 110); main.restore();
    }

    // Glowing, pulsing white outline around every obstacle and enemy.
    drawGlow(world, a, spikes, k) {
      const ctx = this.ctx;
      ctx.save();
      ctx.shadowColor = `rgba(255,255,255,${0.7 + 0.3 * k})`;
      ctx.shadowBlur = 6 + 6 * k;
      ctx.strokeStyle = `rgba(255,255,255,${0.45 + 0.4 * k})`;
      ctx.lineWidth = 1.4; ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let i = 0; i < spikes.length; i += 2) {
        const x = spikes[i], y = spikes[i + 1];
        ctx.moveTo(x, y + TS);
        for (let j = 0; j < 4; j++) { const sx = x + j * 8; ctx.lineTo(sx + 4, y + 12 + (j % 2) * 4); ctx.lineTo(sx + 8, y + TS); }
      }
      for (const t of world.traps) if (t.armed) ctx.rect(t.x - 1, t.y - 1, t.w + 2, t.h + 1);
      for (const m of world.movers) {
        if (m.kind !== 'crusher' && m.kind !== 'gate') continue;
        const x = lerp(m.prevX, m.x, a), y = lerp(m.prevY, m.y, a);
        if (m.h > 1) ctx.rect(x - 1, y - 1, m.w + 2, m.h + 2);
      }
      for (const b of world.bodies) {
        if (b.kind !== 'boulder' || !(b.held || Math.abs(b.vx) > 140)) continue;
        const x = lerp(b.prevX, b.x, a), y = lerp(b.prevY, b.y, a);
        ctx.moveTo(x + b.w + 1, y + b.h / 2); ctx.arc(x + b.w / 2, y + b.h / 2, b.w / 2 + 1, 0, Math.PI * 2);
      }
      for (const sw of world.saws) {
        const ret = lerp(sw.prevRetract, sw.retract, a);
        if (ret >= 0.95) continue;
        const sx = lerp(sw.prevCx, sw.cx, a), sy = lerp(sw.prevCy, sw.cy, a), rr = sw.r * (1 - ret) + 1;
        ctx.moveTo(sx + rr, sy); ctx.arc(sx, sy, rr, 0, Math.PI * 2);
      }
      ctx.stroke();
      const pcx = world.player.x;
      for (const m of world.monsters) if (Math.abs(m.x - pcx) < 760) H.monsters.draw(ctx, m, world.time, a, true);
      ctx.restore();
    }

    // Procedural character: two-segment limbs, per-state poses (run, idle, crouch, push,
    // pull, jump, fall, ladder, rope, lever, teeter, fidgets, joy, death by cause), squash and
    // stretch, lean (speed, acceleration, slopes), breathing, blinking, wandering and fearful
    // eyes, spring-driven hair and tunic, a cloth scarf, belt and folds, rim light, hands,
    // dust, snow footprints and cold breath.
    drawPlayer(p, a, time, world) {
      const ctx = this.ctx, an = p.ensureAnim();
      const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
      const mix = (u, v, t) => u + (v - u) * t;
      const x = lerp(p.prevX, p.x, a), y = lerp(p.prevY, p.y, a);
      const cx = x + p.w / 2, feet = y + p.h;
      const f = p.facing >= 0 ? 1 : -1;

      // world-space bits: snow prints, dust, breath
      for (const pr of an.prints) { ctx.fillStyle = `rgba(40,48,58,${0.34 * (1 - pr.t / 9)})`; ctx.beginPath(); ctx.ellipse(pr.x, pr.y - 0.5, 4, 1.3, 0, 0, 6.283); ctx.fill(); }
      for (const q of an.puffs) {
        const k = q.life / q.max;
        ctx.fillStyle = `rgba(214,214,206,${0.38 * k})`;
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (1.6 - k * 0.6), 0, 6.283); ctx.fill();
      }
      for (const b of an.breath) { const k = b.life / b.max; ctx.fillStyle = `rgba(255,255,255,${0.42 * k})`; ctx.beginPath(); ctx.arc(b.x, b.y, 2 + (1 - k) * 4, 0, 6.283); ctx.fill(); }

      const cause = p.deathCause || '';
      const dk = p.dead && world ? Math.min(1, world.deathT / 0.25) : 0;
      const flat = cause === 'crushed' || cause === 'boulder', stiff = cause === 'spikes' || cause === 'trap', spun = cause === 'saw';
      const st = p.state, crouch = p.crouch;
      const speed = Math.abs(p.vx), moving = st === 'ground' && speed > 8;
      const H = crouch ? 22 : 34;
      const ph = an.stride, amp = Math.min(1, speed / 100);
      const bob = moving && !crouch ? Math.abs(Math.sin(ph)) * 1.8 * amp : 0;
      const idle = !moving && st === 'ground' && !crouch && !p.grab && !p.pushing;
      const breathe = idle ? Math.sin(time * 2.1) * 0.7 : 0;
      const airT = clamp(p.vy / 320, -1, 1);
      const pushing = p.pushing || (p.grab && st === 'ground');
      const pulling = p.grab && p.vx * f < -5;
      const fid = an.fidget && idle ? an.fidget : null;
      const fe = fid ? Math.sin(Math.PI * clamp(fid.t / 1.6, 0, 1)) : 0;

      // scarf (behind the body)
      if (an.scarf) {
        const dx = x - p.x, dy = y - p.y, sc = an.scarf;
        ctx.fillStyle = globalThis.Hollow.scarf || '#c4212f';
        const L = [], R = [];
        for (let i = 0; i < sc.length; i++) {
          const a0 = sc[Math.max(0, i - 1)], b0 = sc[Math.min(sc.length - 1, i + 1)];
          let nx = -(b0.y - a0.y), ny = b0.x - a0.x; const d = Math.hypot(nx, ny) || 1; nx /= d; ny /= d;
          const w = (3.4 * (1 - i / sc.length) + 0.5) * (1 + 0.15 * Math.sin(time * 6 + i));
          L.push([sc[i].x + dx + nx * w, sc[i].y + dy + ny * w]); R.push([sc[i].x + dx - nx * w, sc[i].y + dy - ny * w]);
        }
        ctx.globalAlpha = 1 - dk * 0.5;
        ctx.beginPath(); L.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); R.reverse().forEach((q) => ctx.lineTo(q[0], q[1])); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1;
      }

      // soft ground shadow
      if (p.grounded && !p.dead) {
        ctx.fillStyle = 'rgba(0,0,0,.26)';
        ctx.beginPath(); ctx.ellipse(cx, feet + 0.6, 9 * (1 + an.landSq * 0.35), 2.2, 0, 0, 6.283); ctx.fill();
      }

      // body lean: speed, acceleration, slopes, task
      let lean = (moving ? 0.05 + amp * 0.1 : 0) + an.accLean + an.slopeLean;
      if (crouch) lean = 0.12;
      if (pushing) lean = pulling ? -0.14 : 0.27;
      if (st === 'air') lean = clamp(p.vx / 500, -0.2, 0.2) + airT * 0.04;
      if (p.leverT > 0) lean = 0.18;
      if (st === 'ladder') lean = 0;
      if (st === 'rope') lean = p.rope ? -p.rope.theta * 0.4 : 0;
      if (fid && fid.k === 'stretch') lean -= 0.12 * fe;
      if (fid && fid.k === 'peek') lean += 0.12 * fe;
      if (an.teeter > 0.5) lean += -0.1 + Math.sin(time * 12) * 0.04;
      let sy = 1 - an.landSq * 0.2 + an.stretch * 0.12 - an.hard * 0.25;
      let sx = (1 / sy) * (1 - an.turn * 0.25);
      let dRot = 0;
      if (p.dead) {
        if (flat) { sy = Math.max(0.16, 1 - dk * 0.85); sx = 1 + dk * 0.9; }
        else if (stiff) { sy = 1 - dk * 0.08; dRot = dk * 0.14; }
        else if (spun) { dRot = dk * 3.4; sy = 1 - dk * 0.2; }
        else { sy = 1 - dk * 0.5; dRot = dk; }
      }
      const shake = pushing && speed < 10 ? Math.sin(time * 40) * 0.45 : 0;

      ctx.save();
      ctx.translate(cx + shake, feet);
      ctx.scale(f * sx, sy);
      ctx.rotate(lean + dRot);
      ctx.globalAlpha = 1 - dk * (spun ? 0.8 : 0.45);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const NEAR = '#040404', FAR = '#171717';
      const crouchLike = crouch || an.hard > 0;

      // limb pose: [thigh, knee bend, shoulder, elbow bend]; angles from straight down, + = forward
      const pose = (side) => {
        const pp = ph + side * Math.PI;
        if (p.dead) return stiff ? [side ? 0.15 : -0.1, 0.05, 1.6 + side * 0.3, 0.05] : (side ? [0.5, 0.4, 0.4, 0.3] : [-0.25, 0.3, 0.7, 0.4]);
        if (an.joy > 0.2) return [side ? 0.1 : -0.1, 0.05, 2.5 + Math.sin(time * 9 + side * 2) * 0.35, 0.2];
        if (st === 'rope') {
          const sw = p.rope ? clamp(p.rope.omega * 0.12, -0.4, 0.4) : 0;
          return [0.15 + side * 0.12 - sw, 0.4 + side * 0.15, 2.35 - side * 0.2, 0.1];
        }
        if (st === 'ladder') {
          const c = an.climb + side * Math.PI, up = Math.max(0, Math.sin(c));
          return [0.3 + 0.5 * up, 0.35 + 0.9 * up, 2.2 + 0.3 * Math.sin(c), 0.25 + 0.2 * Math.cos(c)];
        }
        if (st === 'air' || !p.grounded) {
          const rise = side ? [-0.15, 0.6, 1.7, 0.3] : [0.8, 1.3, 2.0, 0.2];
          const fall = side ? [-0.45, 0.3, 2.3 + Math.sin(time * 14) * 0.12, 0.3] : [0.4, 0.4, 1.45 + Math.sin(time * 14 + 1) * 0.12, 0.3];
          return rise.map((v, i) => mix(v, fall[i], (airT + 1) / 2));
        }
        if (crouchLike) {
          const sw = crouch && moving ? Math.sin(pp) * 0.25 : 0;
          return [(side ? 1.05 : 1.15) + sw, 2.05, 0.7 + side * 0.2, 0.6];
        }
        if (an.teeter > 0.5) return [side ? -0.2 : 0.1, 0.05, 1.6 + Math.sin(time * 13 + side * 2) * 0.9, 0.25];
        if (pushing) {
          const sw = moving ? Math.sin(pp) * 0.25 : 0;
          return [(side ? -0.38 : 0.45) + sw, 0.15 + (moving ? Math.max(0, Math.cos(pp)) * 0.3 : 0), 1.5 - side * 0.1, 0.08];
        }
        if (moving) return [Math.sin(pp) * 0.8 * amp, 0.12 + Math.max(0, Math.cos(pp)) * 0.95 * amp, -Math.sin(pp) * 0.85 * amp - 0.05, 0.35 + 0.7 * amp];
        const base = [side ? -0.06 : 0.06, 0.04, 0.08 + Math.sin(time * 2.1 + side) * 0.04, 0.2];
        if (fid && fid.k === 'stretch') { base[2] = mix(base[2], 2.75, fe); base[3] = mix(base[3], 0.1, fe); }
        if (fid && fid.k === 'shrug') { base[2] = mix(base[2], 1.0 + side * 0.25, fe); base[3] = mix(base[3], 0.9, fe); }
        return base;
      };
      const P0 = pose(0), P1 = pose(1);
      if (p.leverT > 0 && !p.dead) { P0[2] = 1.1 + (1 - p.leverT / 0.25) * 1.0; P0[3] = 0.15; }

      const hipY = -(crouch ? 7 : 11) - bob * 0.5 + an.landSq * 1.5 + an.hard * 4;
      const topY = -H + 12.5 - breathe * 0.5 - bob * 0.3 - (fid && fid.k === 'shrug' ? 1.4 * fe : 0);
      const limb = (x0, y0, a0, bend, col, lw, len1, len2, back, hand) => {
        const x1 = x0 + Math.sin(a0) * len1, y1 = y0 + Math.cos(a0) * len1;
        const a1 = back ? a0 - bend : a0 + bend;
        const x2 = x1 + Math.sin(a1) * len2, y2 = y1 + Math.cos(a1) * len2;
        ctx.strokeStyle = col; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        if (hand) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x2, y2, 1.9, 0, 6.283); ctx.fill(); }
        return [x2, y2];
      };
      const leg = (P, col) => {
        const e = limb(0, hipY, P[0], P[1], col, 3.3, 5.6, 5.6, true, false);
        ctx.strokeStyle = col; ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(e[0] - 0.8, e[1] + 0.2); ctx.lineTo(e[0] + 3.6, e[1] + 0.4); ctx.stroke();
      };
      const shX = 0.4 + (moving ? Math.sin(ph) * 0.6 * amp : 0) + (st === 'ladder' ? Math.sin(an.climb) * 0.7 : 0);
      const arm = (P, col) => limb(shX, topY + 1.5, P[2], P[3], col, 2.7, 6.0, 6.2, false, true);

      arm(P1, FAR); leg(P1, FAR);

      // torso: tunic with spring-driven hem, belt and folds
      const trail = an.hem + Math.sin(time * 5) * 0.35 * amp;
      const hemY = hipY + 4.6 + (st === 'air' ? -airT * 1.2 : 0);
      ctx.fillStyle = NEAR;
      ctx.beginPath();
      ctx.moveTo(-4.6 + shX, topY); ctx.lineTo(4.6 + shX, topY);
      ctx.lineTo(5.2, hipY + 3.2); ctx.lineTo(5.0 + trail, hemY);
      ctx.lineTo(-5.0 + trail, hemY); ctx.lineTo(-5.2, hipY + 3.2);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#242424'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(-4.4, hipY - 1.2); ctx.lineTo(4.4, hipY - 1.2);
      ctx.moveTo(-1.5 + trail * 0.2, hipY + 1.6); ctx.lineTo(-2 + trail * 0.6, hemY - 0.6);
      ctx.moveTo(1.8 + trail * 0.2, hipY + 1.6); ctx.lineTo(2.2 + trail * 0.6, hemY - 0.6); ctx.stroke();

      leg(P0, NEAR);

      // head
      const lookY = p.dead ? 1 : (st === 'air' ? clamp(p.vy / 500, -1.2, 1) : 0) + (fid ? (fid.k === 'stretch' ? -1 : fid.k === 'peek' ? 1 : 0) * fe : 0);
      const lookXf = an.lookX + (fid && fid.k === 'look' ? Math.sin(time * 3) * 2 * fe : 0);
      const hx = 1.2 + amp * 1.2 + (pushing ? 1.5 : 0) + dk * 3 - an.accLean * 14;
      const hy = -H + 7.4 - breathe - bob * 0.55 - lookY * 0.5 * (st === 'air' ? 1 : -1) + (crouchLike ? 1 : 0) + an.hard * 2.5;
      ctx.fillStyle = NEAR;
      ctx.beginPath(); ctx.arc(hx, hy, 7.4, 0, 6.283); ctx.fill();
      ctx.fillRect(hx - 2.2, hy + 4, 4.4, 5);
      // rim light from the sky on the top and back of the head and shoulders
      ctx.strokeStyle = 'rgba(255,255,255,.13)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(hx, hy, 7.1, -2.7, -0.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-4.6 + shX, topY + 0.6); ctx.lineTo(-5.0, hipY + 2); ctx.stroke();

      // hair tufts that flutter against the direction of travel (spring-driven)
      ctx.strokeStyle = NEAR; ctx.lineWidth = 1.9;
      const wx = -0.6 + an.hair - (st === 'air' ? Math.abs(p.vx) / 200 : 0), wy = (st === 'air' ? -airT * 3 : 0);
      for (let i = 0; i < 3; i++) {
        const ang = -2.1 + i * 0.5, bx = hx + Math.cos(ang) * 7, by = hy + Math.sin(ang) * 7;
        const fl = Math.sin(time * 8 + i * 1.7) * 1.2 * (0.4 + amp + (st === 'air' ? 0.6 : 0));
        ctx.beginPath(); ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(bx + wx * 0.7, by - 1.4 + wy * 0.4 + fl * 0.6, bx + wx * 1.6 + Math.cos(ang) * 1.5, by - 0.2 + wy + fl + i * 0.6);
        ctx.stroke();
      }

      arm(P0, NEAR);

      // eyes: glow, blink, wander, widen when falling or scared, squint when happy
      const glow = 0.7 + 0.3 * Math.sin(time * 2.4);
      const ey = hy - 0.8 + lookY * 0.9 * (st === 'air' ? -1 : 1);
      const ex = hx + lookXf * 0.8 + Math.sin(time * 40) * 0.3 * an.fear;
      let open = p.dead ? 0.12 : (1 - an.blink * 0.92) * (st === 'air' && airT > 0.3 ? 1.2 : 1) * (crouchLike ? 0.85 : 1);
      open *= 1 + 0.28 * an.fear + 0.15 * an.teeter - 0.4 * an.joy;
      const halo = ctx.createRadialGradient(ex + 3.4, ey, 0, ex + 3.4, ey, 15);
      halo.addColorStop(0, `rgba(255,255,255,${0.18 * glow})`); halo.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = halo; ctx.fillRect(ex - 12, ey - 15, 30, 30);
      ctx.shadowColor = 'rgba(255,255,255,.9)'; ctx.shadowBlur = 4 + 3 * glow + 3 * an.fear;
      ctx.fillStyle = '#f7f7f1';
      const er = 1.6 * (1 + 0.1 * an.fear);
      ctx.beginPath(); ctx.ellipse(ex + 1.6, ey, er, 2.0 * open, 0, 0, 6.283); ctx.ellipse(ex + 5.2, ey, er, 2.0 * open, 0, 0, 6.283); ctx.fill();
      ctx.shadowBlur = 0;

      ctx.restore();
    }

    drawDebug(world, a) {
      const ctx = this.ctx;
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255,40,40,.9)';
      const p = world.player;
      ctx.strokeRect(p.x, p.y, p.w, p.h);
      ctx.strokeStyle = 'rgba(40,160,255,.9)';
      for (const k of world.bodies) ctx.strokeRect(k.x, k.y, k.w, k.h);
      for (const m of world.movers) ctx.strokeRect(m.x, m.y, m.w, m.h);
      ctx.strokeStyle = 'rgba(255,160,0,.9)';
      for (const t of world.traps) ctx.strokeRect(t.x, t.y, t.w, t.h);
      for (const sw of world.saws) { ctx.beginPath(); ctx.arc(sw.cx, sw.cy, sw.r * 0.86, 0, Math.PI * 2); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(40,200,80,.9)';
      world.checkpoints.forEach((cp, i) => {
        ctx.beginPath(); ctx.moveTo(cp.x, cp.y); ctx.lineTo(cp.x, cp.y - 60); ctx.stroke();
        ctx.fillStyle = i === world.cpIndex ? '#2c8' : 'rgba(40,200,80,.5)';
        ctx.fillText('K' + i, cp.x + 3, cp.y - 52);
      });
      if (Number.isFinite(world.endX)) { ctx.strokeStyle = '#c80'; ctx.beginPath(); ctx.moveTo(world.endX, 0); ctx.lineTo(world.endX, world.height); ctx.stroke(); }
    }

    text(str, x, y, size, align, color, font) {
      const ctx = this.ctx;
      if (size < 15 && !(font && !/system-ui/.test(font))) size *= 1.15;
      ctx.font = `${size}px ${font && !/system-ui/.test(font) ? font : H.FONT}`;
      ctx.textAlign = align || 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = color || '#eee';
      ctx.fillText(str, x, y);
    }

    // items: [{label, sub?, disabled?}], returns hit rects for mouse.
    drawMenu(title, subtitle, items, sel, opts = {}) {
      const ctx = this.ctx;
      ctx.fillStyle = opts.solid ? '#0b0b0b' : 'rgba(5,5,5,.78)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      let y = opts.top || 140;
      this.text(title, VIEW_W / 2, y, opts.titleSize || 54, 'center', '#e8e8e2');
      y += 46;
      if (subtitle) { this.text(subtitle, VIEW_W / 2, y, 15, 'center', '#888', 'system-ui, sans-serif'); }
      y += 44;
      const rects = [];
      // long menus tighten up, and only the highlighted row keeps its second line
      const room = VIEW_H - y - (opts.bottom || 44), tight = items.reduce((n, it) => n + (it.sub ? 52 : 40), 0) > room;
      const gap = tight ? 2 : 6, plain = tight ? Math.min(34, Math.floor((room - 16) / items.length) - gap) : 34;
      items.forEach((it0, i) => {
        const it = tight && i !== sel ? Object.assign({}, it0, { sub: null }) : it0;
        const h = it.sub ? (tight ? plain + 13 : 46) : plain;
        const r = { x: VIEW_W / 2 - 220, y, w: 440, h };
        if (i === sel) { ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(r.x, r.y, r.w, r.h); }
        const col = it.disabled ? '#555' : (i === sel ? '#fff' : '#aaa');
        this.text((i === sel ? '›  ' : '') + it.label, VIEW_W / 2, y + (it.sub ? (tight ? 11 : 15) : h / 2), tight ? 17 : 20, 'center', col);
        if (it.sub) this.text(it.sub, VIEW_W / 2, y + (tight ? h - 8 : 34), tight ? 11 : 12.5, 'center', '#777', 'system-ui, sans-serif');
        rects.push(r);
        y += h + gap;
      });
      if (opts.footer) this.text(opts.footer, VIEW_W / 2, VIEW_H - 28, 12.5, 'center', '#666', 'system-ui, sans-serif');
      if (opts.message) this.text(opts.message, VIEW_W / 2, VIEW_H - 54, 14, 'center', opts.messageColor || '#bbb', 'system-ui, sans-serif');
      return rects;
    }

    drawDebugHud(lines) {
      const ctx = this.ctx;
      ctx.fillStyle = 'rgba(0,0,0,.6)';
      ctx.fillRect(6, 6, 250, 14 * lines.length + 8);
      ctx.font = '11px ui-monospace, Menlo, Consolas, monospace';
      ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillStyle = '#9f9';
      lines.forEach((l, i) => ctx.fillText(l, 12, 10 + i * 14));
    }
  }

  H.Camera = Camera;
  H.ZOOMS = [1, 1.25, 1.5, 1.75];
  H.Renderer = Renderer;
})(globalThis.Hollow = globalThis.Hollow || {});
