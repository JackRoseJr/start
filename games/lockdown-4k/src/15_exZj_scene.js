/* ==========================================================================
   SECTION 53: LOCKDOWN 4K - LIGHT, PEOPLE ON THE SCENE, ANIMALS, SETTINGS
   ========================================================================== */
/* ---------- a sheet of figures, drawn once per frame and shared ---------- */
Object.assign(Folk, {
  tick: 0, epoch: 0, asked: [], now: [], cx: 0, cy: 0, ch: 0,
  begin() { this.tick++; this.asked = this.now.filter((k, i, a) => a.indexOf(k) === i).slice(0, 80); this.now = []; this.fresh = true; },
  /* put a list of figures on a clean sheet */
  lay(list) {
    if (!list.length || !this.start()) return; const gl = this.gl; for (const q of list) q.vs = Math.max(24, Math.min(1600, Math.ceil(q.ppm * q.span / 4) * 4)); list.sort((p, q) => q.vs - p.vs);
    const area = list.reduce((n, q) => n + (q.vs + 2) * (q.vs + 2), 0); let w = Math.max(this.cv.width, 512); while (w < this.maxCv && (w * w < area * 1.3 || w < list[0].vs + 2)) w *= 2; let x = 0, y = 0, rh = 0, h = 0;
    for (const q of list) { if (q.vs > w - 2) q.vs = w - 2; if (x + q.vs + 2 > w) { x = 0; y += rh; rh = 0; } q.sx = x + 1; q.sy = y + 1; x += q.vs + 2; rh = Math.max(rh, q.vs + 2); h = y + rh; }
    let hh = 256; while (hh < h && hh < this.maxCv) hh *= 2; hh = Math.max(hh, this.cv.height); if (this.cv.width !== w || this.cv.height !== hh) { this.cv.width = w; this.cv.height = hh; }
    this.bound = null; this.epoch++; gl.useProgram(this.p); gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.viewport(0, 0, w, hh); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST);
    for (const q of list) { if (q.sy + q.vs > hh) { q.ep = -1; continue; } this.one(q); } this.cx = x; this.cy = y; this.ch = rh; gl.flush();
  },
  one(q) { const s = q.ppm; q.ppm = q.vs / q.span; this.figure(q.o, q, q.sx, this.cv.height - q.sy - q.vs, q.vs); q.want = s; q.ep = this.epoch; q.tk = this.tick; },
  add(q) {
    if (!this.start()) return false; q.vs = Math.max(24, Math.min(1600, Math.ceil(q.ppm * q.span / 4) * 4)); const n = q.vs + 2, W0 = this.cv.width, H0 = this.cv.height; if (this.cx + n > W0) { this.cx = 0; this.cy += this.ch; this.ch = 0; }
    if (n > W0 || this.cy + n > H0) { this.lay([q]); return q.ep === this.epoch; } const gl = this.gl; q.sx = this.cx + 1; q.sy = this.cy + 1; this.cx += n; this.ch = Math.max(this.ch, n); gl.useProgram(this.p); gl.enable(gl.SCISSOR_TEST); gl.scissor(q.sx, H0 - q.sy - q.vs, q.vs, q.vs); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); this.bound = null; this.one(q); gl.flush(); return true;
  },
  /* the picture of this figure for this frame, drawing it (and everybody seen last frame) if it is not there yet */
  use(key, mode, make) {
    const f = key._fk || (Object.defineProperty(key, '_fk', { value: {}, enumerable: false, configurable: true }), key._fk), q0 = f[mode]; this.now.push(f[mode + '$'] || (f[mode + '$'] = { f, mode, make })); f[mode + '$'].make = make;
    if (q0 && q0.ep === this.epoch && q0.tk === this.tick) { const m = make(); if (m && q0.o === m.o && q0.want >= m.ppm * 0.7) return q0; }
    const q = make(); if (!q) return null;
    if (this.fresh) { this.fresh = false; const list = [q]; f[mode] = q; for (const a of this.asked) { if (a.f === f && a.mode === mode) continue; let r = null; try { r = a.make(); } catch (e) { r = null; } if (r) { a.f[a.mode] = r; list.push(r); } } this.lay(list); }
    else { f[mode] = q; this.add(q); } return q.ep === this.epoch ? q : null;
  },
  /* lay the picture down with the feet at (0, 0); u = game units per metre of figure */
  put(ctx, q, u) { const s = q.span * u, off = (0.5 + q.mid * Math.cos(q.pitch) / q.span) * s; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(this.cv, q.sx, q.sy, q.vs, q.vs, -s / 2, -off, s, s); }
});

Object.assign(Real, {
  PITCH: 0.14, TURN: 0.97,
  scaleOf(ctx) { const m = ctx.getTransform ? ctx.getTransform() : { a: Render.S, b: 0 }; return Math.max(0.2, Math.hypot(m.a, m.b)); },
  yaw(e, dir) { const k = e._yw == null || Math.abs(num(e._yt) - Game.time) > 0.4 ? dir : e._yw + (dir - e._yw) * Math.min(1, num(Game.rdt, 0.016) * 13); if (e._yf !== Folk.tick || e._yw == null) { Object.defineProperty(e, '_yw', { value: k, writable: true, configurable: true, enumerable: false }); Object.defineProperty(e, '_yt', { value: Game.time, writable: true, configurable: true, enumerable: false }); Object.defineProperty(e, '_yf', { value: Folk.tick, writable: true, configurable: true, enumerable: false }); } return Math.PI + e._yw * this.TURN; },
  survFig(s, o, px, x, y) {
    const id = Folk.m[s.id] || SURV_ORDER.includes(s.id) ? s.id : null; if (!id) return null; const m = Folk.get(id); if (!m) return null; const w = this.w, inW = w && 'pack' in o, sat = o.mono ? 0 : 0.42 + 0.6 * Math.min(1, s.sat()), cl = Save.data.equip.clothes[s.id], C = s.hueC(), v = s.variant || 0;
    const tint = []; if (v && !o.mono) { const c = this.rgb(hsl(C, 0.8, 0)); tint[1] = [c[0], c[1], c[2], 0.75]; } if (cl === 'mitts' && !o.mono) tint[4] = null;
    return { o: m, ppm: px * Folk.MPU ** -1, span: 2.5, mid: 0.98, yaw: this.yaw(s, s.face || 1), pitch: this.PITCH, flip: (s.face || 1) < 0, pose: s.pose, look: num(s.glance) * 0.4, sit: s.anim === 'sit', face: FolkCast.face(s), lit: inW ? FolkLight.world(w, x, y, true) : o.lit || this.menuLit || FolkLight.menu, sat, skinSat: o.mono ? 0 : 0.75, tint, pack: !!o.pack, flash: s.prot > 0 && Math.sin(Game.time * TAU * 3) > 0 ? 0.12 : 0 };
  },
  rgb(s) { const c = this._rc || (this._rc = {}); if (c[s]) return c[s]; const v = this._rv || (this._rv = document.createElement('canvas').getContext('2d', { willReadFrequently: true })); v.canvas.width = v.canvas.height = 1; v.fillStyle = s; v.fillRect(0, 0, 1, 1); const d = v.getImageData(0, 0, 1, 1).data; return (c[s] = [d[0] / 255, d[1] / 255, d[2] / 255]); },
  survivor(ctx, s, x, y, o) {
    const P = s.pose, sc = o.scale || 1, t = Game.time, dir = s.face || 1, u = sc / Folk.MPU, quiet = Save.s.reduce; for (const k of POSE_KEYS) if (P[k] == null) P[k] = 0;
    const mode = (o.pack ? 'w' : 'p') + (o.mono ? 'm' : '') + (sc > 1.7 ? 'L' : ''), px = this.scaleOf(ctx) * sc, q = Folk.use(s, mode, () => this.survFig(s, o, px, x, y)); if (!q) return false;
    const al = (o.alpha == null ? 1 : o.alpha) * clamp(P.alpha, 0, 1), base = ctx.globalAlpha; ctx.save(); ctx.translate(x, y);
    if (P.lie < 0.3) { this.soft(ctx, 0, -0.6, 13 * sc * s.d.b.w * (1 - clamp(num(s.jz) / 60, 0, 0.6)), 3.2 * sc, 0.6 * al * base); } else this.soft(ctx, -dir * 18 * sc, -1, 30 * sc, 3.6 * sc, 0.55 * al * base); ctx.globalAlpha = base;
    ctx.translate(0, -(s.jz || 0)); if (!o.mono && s.flare > 0.05) { const r = 34 * sc * (1 + s.flare), g = ctx.createRadialGradient(0, -24 * sc, 2, 0, -24 * sc, r); g.addColorStop(0, hsl(s.hueC(), 1, 12, s.flare * 0.35)); g.addColorStop(1, hsl(s.hueC(), 1, 12, 0)); ctx.fillStyle = g; ctx.fillRect(-r, -24 * sc - r, r * 2, r * 2); }
    ctx.globalAlpha = al * base; if (s.hurtT > 0.25 && !quiet) ctx.translate(Math.sin(t * 70) * 1.2 * s.hurtT, 0); if (P.shake > 0.05) ctx.translate(Math.sin(t * 38) * P.shake * 0.5, 0);
    const sq = quiet ? 0 : clamp(num(s.land) * 0.05 + P.sq * 0.3, -0.05, 0.07); ctx.scale(1 + sq, 1 - sq); if (P.lie > 0.02) { ctx.translate(-8 * P.lie * dir * sc, -5 * P.lie * sc); ctx.rotate(-Math.PI / 2 * P.lie * 0.97 * dir); }
    Folk.put(ctx, q, u); const H = [q.hand[0] * u, -q.hand[1] * u], E = [q.elb[0] * u, -q.elb[1] * u], fa = Math.atan2(H[1] - E[1], H[0] - E[0]);
    if (s.light && !s.hidden) { ctx.save(); ctx.translate(H[0], H[1]); ctx.rotate(dir > 0 ? 0 : Math.PI); this.torch(ctx, sc); ctx.restore(); }
    if (s.anim === 'use' && (s.id === 'pavel' || s.hasPan)) { ctx.save(); ctx.translate(H[0], H[1]); ctx.rotate(fa); const g = ctx.createLinearGradient(0, -1.4 * sc, 0, 1.4 * sc); g.addColorStop(0, '#9a9c98'); g.addColorStop(0.5, '#5a5c5a'); g.addColorStop(1, '#242422'); ctx.fillStyle = g; ctx.fillRect(-2 * sc, -1.1 * sc, 17 * sc, 2.2 * sc); ctx.restore(); }
    if (s.id === 'lamp' && P.lie < 0.2 && !s.light) { ctx.strokeStyle = '#6a4a22'; ctx.lineWidth = 1.1 * sc; ctx.beginPath(); ctx.moveTo(H[0], H[1] + 14 * sc); ctx.lineTo(H[0] + dir * 1.5 * sc, H[1] - 30 * sc); ctx.stroke(); if (!o.mono) this.candle(ctx, H[0] + dir * 1.5 * sc, H[1] - 30 * sc, 0.8 * sc); }
    ctx.restore();
    if (!o.mono && s.cold < 45 && !quiet && P.lie < 0.3) { const k = (t * 0.45 + s.x * 0.01) % 1; if (k < 0.5) { const bx = x + (q.nose[0] * u + dir * k * 12 * sc), by = y - (s.jz || 0) - q.nose[1] * u - k * 4 * sc, r = (2.5 + k * 9) * sc, g = ctx.createRadialGradient(bx, by, 0, bx, by, r); g.addColorStop(0, 'rgba(226,234,244,' + 0.3 * (1 - k * 2) + ')'); g.addColorStop(1, 'rgba(226,234,244,0)'); ctx.fillStyle = g; ctx.fillRect(bx - r, by - r, r * 2, r * 2); } }
    try { V11.survivor(ctx, s, x, y, o); } catch (e) { if (DEBUG) console.warn(e); } return true;
  },
  torch(ctx, k) { let g = ctx.createLinearGradient(0, -1.6 * k, 0, 1.6 * k); g.addColorStop(0, '#54565a'); g.addColorStop(0.4, '#c2c6c8'); g.addColorStop(1, '#1c1d20'); ctx.fillStyle = g; ctx.fillRect(-3 * k, -1.1 * k, 7 * k, 2.2 * k); ctx.fillRect(3.4 * k, -1.8 * k, 2.6 * k, 3.6 * k); ctx.save(); ctx.globalCompositeOperation = 'lighter'; g = ctx.createRadialGradient(6.4 * k, 0, 0, 6.4 * k, 0, 9 * k); g.addColorStop(0, 'rgba(255,252,236,1)'); g.addColorStop(0.2, 'rgba(255,238,196,0.55)'); g.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = g; ctx.fillRect(-3 * k, -9 * k, 19 * k, 18 * k); ctx.restore(); },
  npcFig(n, id, px, x, y) {
    const m = Folk.get(id); if (!m) return null; const w = this.w, inW = w && w.npcs && w.npcs.includes(n), P = FolkCast.pose(n), hot = n.st === 'chase' || n.st === 'hostile';
    return { o: m, ppm: px / Folk.MPU, span: 2.5, mid: 0.98, yaw: this.yaw(n, n.face || 1), pitch: this.PITCH, flip: (n.face || 1) < 0, pose: P, look: 0, face: { blink: (Game.time * 0.37 + num(n.x) * 0.013) % 1 < 0.03 ? 1 : 0.08, angry: hot ? 0.9 : 0.15, open: hot ? 0.35 + 0.3 * Math.abs(Math.sin(Game.time * 9)) : 0, sad: n.type === 'civ' ? 0.6 : 0 }, lit: inW ? FolkLight.world(w, x, y, false) : this.menuLit || FolkLight.menu, sat: 0.92, skinSat: 0.9, tint: [], flash: n.st === 'stun' && Math.sin(Game.time * 20) > 0 ? 0.08 : 0 };
  },
  npc(ctx, n, x, y, a) {
    if (n.type === 'dog' || n.type === 'cat') return Beasts.draw(ctx, n, x, y, a); const id = FolkCast.npc(n); if (!id) return false; const px = this.scaleOf(ctx), q = Folk.use(n, 'n', () => this.npcFig(n, id, px, x, y)); if (!q) return false;
    const u = 1 / Folk.MPU, dir = n.face || 1; ctx.save(); ctx.translate(x, y); const al = a == null ? 1 : a; this.soft(ctx, 0, -0.6, 13, 3.2, 0.55 * al); ctx.globalAlpha = al; if (n.st === 'stun') ctx.rotate(Math.sin(Game.time * 20) * 0.03);
    Folk.put(ctx, q, u); const H = [q.hand[0] * u, -q.hand[1] * u]; if (n.type === 'patrol' && n.st !== 'stun' && !n.tame) { ctx.translate(H[0], H[1]); ctx.rotate(dir > 0 ? 0.03 : Math.PI - 0.03); this.torch(ctx, 1.05); } ctx.restore();
    if (Math.abs(num(n.vx)) > 90 && !Save.s.reduce && Math.random() < 0.1 * Render.rk()) Parts.emit('dust', x - dir * 4, y - 2, 1, { sx: 4 }); return true;
  },

  /* ---------- light: the same lamps and shadows as before, tuned for photographs ---------- */
  light(cw, w, shx, shy) {
    const l = Render.lctx, ls = Render.ls, c = w.cam, z = c.zoom, L = w.L, night = w.night || !L.home, X = x => (x - c.x + shx) * z + W / 2, Y = y => (y - c.y + shy) * z + H / 2, rgb = a => 'rgb(' + a.map(v => Math.round(clamp(v, 0, 1) * 255)).join(',') + ')';
    const am0 = Night.ambient(w), am = night ? { in: L.home ? [am0.in[0] * 0.86, am0.in[1] * 0.92, am0.in[2] * 0.80] : [am0.in[0] * 1.26, am0.in[1] * 1.30, am0.in[2] * 1.14], out: [0.34, 0.39, 0.52] } : { in: am0.in.map(v => v * 0.60), out: am0.out.map(v => v * 0.68) }; w._amb = am;
    l.setTransform(ls, 0, 0, ls, 0, 0); l.globalCompositeOperation = 'source-over'; l.globalAlpha = 1; l.fillStyle = 'rgb(172,172,172)'; l.fillRect(0, 0, W, H); l.fillStyle = rgb(am.in);
    if (L.home) { const fy = CFG.home.floorsY; const og = l.createLinearGradient(0, Math.max(0, Y(-60)), 0, Math.max(40, Y(fy[0] - 10))); og.addColorStop(0, 'rgb(172,172,172)'); og.addColorStop(1, rgb(am.out)); l.fillStyle = og; l.fillRect(0, 0, W, H); l.fillStyle = rgb(am.in); l.fillRect(X(78), Y(fy[0] + 10), 804 * z, (fy[4] - fy[0]) * z); }
    else if (L.bg !== 'open') { const top = L.floors[0].y - 100; l.fillRect(X(-18), Y(top), (L.w + 36) * z, H * 3); l.fillRect(0, Y(w.floorY(L.floors.length - 1) - 6), W, H * 2); }
    else { const gy = Y(w.floorY(L.floors.length - 1)), lo = am.out.map((v, i) => (v + am.in[i]) * 0.72), g = l.createLinearGradient(0, Math.min(gy - 240, 120), 0, gy); g.addColorStop(0, 'rgb(172,172,172)'); g.addColorStop(1, rgb(lo)); l.fillStyle = g; l.fillRect(0, 0, W, H); }
    l.globalCompositeOperation = 'lighter';
    if (L.home) {
      const fy = CFG.home.floorsY, k = Night.dayK(w), d = clamp((k - 0.6) / 0.4, 0, 1), col = night ? '84,112,176' : d > 0.05 ? '255,' + Math.round(222 - d * 60) + ',' + Math.round(186 - d * 88) : '246,240,226', a = night ? 0.34 : 0.5 * Night.dull(w);
      for (const f of [1, 2]) { const g = l.createLinearGradient(X(78), 0, X(350), 0); g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); l.fillStyle = g; l.beginPath(); l.moveTo(X(78), Y(fy[f] - 72)); l.lineTo(X(350), Y(fy[f] - 8)); l.lineTo(X(350), Y(fy[f] + 6)); l.lineTo(X(116), Y(fy[f] + 6)); l.lineTo(X(78), Y(fy[f] - 26)); l.fill(); }
      if (!night) { const g = l.createLinearGradient(0, Y(fy[0] - 60), 0, Y(fy[0] + 6)); g.addColorStop(0, 'rgba(255,250,240,0.18)'); g.addColorStop(0.6, 'rgba(255,250,240,0.12)'); g.addColorStop(1, 'rgba(255,250,240,0)'); l.fillStyle = g; l.fillRect(0, 0, W, Math.max(0, Y(fy[0] + 6))); }
    } else if (L.bg !== 'tunnel' && L.bg !== 'open') {
      const a = w.run.weather === 'fog' ? 0.2 : 0.42; Night.panes(w, c.x - W / 2 / z - 160, c.x + W / 2 / z + 100, (x, y, fl) => { l.fillStyle = 'rgba(116,146,206,0.62)'; l.fillRect(X(x), Y(y - 4), 36 * z, 46 * z); const g = l.createLinearGradient(0, Y(y + 10), 0, Y(fl.y + 6)); g.addColorStop(0, 'rgba(96,126,190,' + a + ')'); g.addColorStop(1, 'rgba(80,106,170,' + a * 0.3 + ')'); l.fillStyle = g; l.beginPath(); l.moveTo(X(x), Y(y)); l.lineTo(X(x + 34), Y(y)); l.lineTo(X(x + 104), Y(fl.y + 8)); l.lineTo(X(x + 34), Y(fl.y + 8)); l.fill(); });
    }
    const WARM = { '255,176,82': '255,206,148', '255,146,66': '255,180,110', '255,176,92': '255,184,108', '255,120,54': '255,138,66', '255,136,60': '255,152,78', '255,120,48': '255,142,66', '255,116,48': '255,132,62', '255,184,104': '255,196,126', '255,186,104': '255,198,130' }, FILL = { '150,176,230': 1, '190,160,170': 1, '220,190,150': 1 };
    const list = Night.lamps(w).filter(q => { const x = X(q.x), y = Y(q.y), r = q.r * z; return x > -r && x < W + r && y > -r && y < H + r; }); for (const q of list) { q.self = !!FILL[q.col]; if (q.self) q.a *= 0.42; q.col = WARM[q.col] || q.col; }
    const path = (g, q) => { const p = q.p; g.beginPath(); if (q.a0 != null) g.moveTo(X(q.x), Y(q.y)); for (let i = 0; i < p.length; i += 2) g.lineTo(X(p[i]), Y(p[i + 1])); g.closePath(); }; Night.segs(w);
    for (const q of list) {
      const o = q.o; if (o && o._p && o._pv === w._sv && o._pr === Math.round(q.r / 6) && o._px === q.x) q.p = o._p; else { q.p = Night.seen(w, q.x, q.y, q.r, q.a0, q.a1); if (o) { o._p = q.p; o._pv = w._sv; o._pr = Math.round(q.r / 6); o._px = q.x; } }
      const x = X(q.x), y = Y(q.y), r = q.r * z, g = l.createRadialGradient(x, y, 0, x, y, r), a = q.a; g.addColorStop(0, 'rgba(' + q.col + ',' + clamp(a, 0, 1) + ')'); g.addColorStop(0.16, 'rgba(' + q.col + ',' + clamp(a * 0.8, 0, 1) + ')'); g.addColorStop(0.42, 'rgba(' + q.col + ',' + clamp(a * 0.40, 0, 1) + ')'); g.addColorStop(0.7, 'rgba(' + q.col + ',' + clamp(a * 0.13, 0, 1) + ')'); g.addColorStop(1, 'rgba(' + q.col + ',0)'); l.fillStyle = g; path(l, q); l.fill();
    }
    l.globalCompositeOperation = 'source-over'; w._lamps = list;
    // multiply the picture by its light; it is laid down a little brighter afterwards, so lamps can burn past white
    cw.save(); cw.setTransform(Render.S, 0, 0, Render.S, 0, 0); cw.globalCompositeOperation = 'multiply'; cw.imageSmoothingEnabled = true; cw.imageSmoothingQuality = 'medium'; cw.drawImage(Render.lc, 0, 0, W, H); cw.restore(); this._path = path; this._XY = [X, Y];
  },
  air(ctx, w) {                                                          // light hanging in dusty air
    if (Save.s.lowfx || !w._lamps) return; const [X, Y] = this._XY, z = w.cam.zoom, night = w.night || !w.L.home, t = Game.time; ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (const q of w._lamps) { if (!q.hz) continue; const x = X(q.x), y = Y(q.y), r = q.r * z * 0.8, h = q.hz * 0.62, g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + q.col + ',' + h * Math.min(1, q.a) + ')'); g.addColorStop(0.3, 'rgba(' + q.col + ',' + h * 0.34 * q.a + ')'); g.addColorStop(1, 'rgba(' + q.col + ',0)'); ctx.fillStyle = g; this._path(ctx, q); ctx.fill();
      if (q.o && night && Parts.quality > 0.5 && !Save.s.reduce) { ctx.fillStyle = 'rgba(255,236,204,0.6)'; for (let i = 0; i < 12; i++) { const k = Math.sin(q.x * 1.7 + i * 12.9) * 0.5 + 0.5, dx = Math.sin(t * (0.12 + k * 0.1) + i * 2.4) * q.r * 0.34, dy = ((t * (3 + k * 4) + i * 11 + k * 60) % 62) - 6; ctx.globalAlpha = 0.2 + 0.45 * k * Math.abs(Math.sin(t * 0.9 + i)); ctx.beginPath(); ctx.arc(X(q.x + dx), Y(q.y + dy), 0.35 + k * 0.5, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; } }
    ctx.restore();
  },
  glows(ctx, w, X, Y) {                                                  // bulbs, beams and embers that bloom
    if (Save.s.lowfx) return; const L = w.L, t = Game.time, z = w.cam.zoom, run = w.run, bulbs = !(run.mods.blackout || w.o.blackout); ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const halo = (x, y, r, col, a) => { if (x < -r || x > W + r || y < -r || y > H + r) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(0.18, 'rgba(' + col + ',' + a * 0.42 + ')'); g.addColorStop(0.5, 'rgba(' + col + ',' + a * 0.1 + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
    for (const li of L.lights) { if (li.on === false || (li.bulb && !bulbs && w.night)) continue; const by = w.floorY(li.f) - (L.home ? 66 : 74), fl = li.flick && !Save.s.reduce && Math.sin(t * 19 + li.x) > 0.93 ? 0.35 : 1, k = w.night || !L.home ? 1 : 0.5; halo(X(li.x), Y(by), 34 * z, '255,214,150', 0.75 * fl * k); halo(X(li.x), Y(by), 6 * z, '255,246,224', 0.95 * fl); }
    for (const s of w.surv) { if (!s.light || s.hidden) continue; const sy = w.entY(s) - 32, d = s.face, len = CFG.light.cone * 1.05, x0 = X(s.x + d * 14), y0 = Y(sy), x1 = X(s.x + d * len), sp = Math.tan(CFG.light.half) * len * z, g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, 'rgba(226,234,255,0.20)'); g.addColorStop(0.4, 'rgba(210,222,255,0.07)'); g.addColorStop(1, 'rgba(200,216,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, y0 - 2 * z); ctx.lineTo(x1, y0 - sp * 0.9); ctx.lineTo(x1, y0 + sp * 0.9); ctx.lineTo(x0, y0 + 2 * z); ctx.fill();
      if (!Save.s.reduce) for (let i = 0; i < 16; i++) { const k = ((PH(i, 101) + t * 0.05 * (0.5 + PH(i, 102))) % 1), dx = k * len * z * d, dy = (PH(i, 103) - 0.5) * sp * 1.4 * k + Math.sin(t + i) * 3; ctx.fillStyle = 'rgba(236,240,255,' + 0.4 * (1 - k) + ')'; ctx.beginPath(); ctx.arc(x0 + dx, y0 + dy, 0.4 + PH(i, 104) * 0.7, 0, TAU); ctx.fill(); } }
    for (const s of w.surv) if (s.lantern) halo(X(s.x + s.face * 11), Y(w.entY(s) - 22), 44 * z, '255,190,110', 0.45);
    if (L.home && !w.night && !Save.s.reduce) for (let i = 0; i < 30; i++) { const f = 1 + (i % 2), fy = CFG.home.floorsY[f], px = 90 + (PH(i, 71) * 190 + t * (4 + PH(i, 72) * 6)) % 190, py = fy - 66 + (PH(i, 73) * 60 + Math.sin(t * 0.7 + i) * 4); ctx.fillStyle = 'rgba(255,248,230,' + (0.25 + 0.2 * Math.sin(t * 2 + i)) + ')'; ctx.beginPath(); ctx.arc(X(px), Y(py), 0.5 + PH(i, 74) * 0.5, 0, TAU); ctx.fill(); }
    ctx.restore(); try { V12.glows(ctx, w, X, Y); } catch (e) { if (DEBUG) console.warn(e); }
    if (Glow.on()) this.outline(ctx, w, X, Y);
  },
  /* the helpful white outline, cut from the pictures themselves */
  edge(n) {
    const c = this._ed || (this._ed = {}); if (c[n]) return c[n]; const a = ART_INDEX[n], im = a && this.img(a[0]); if (!im) return null; const k = 0.5, w = Math.ceil(a[3] * k) + 24, h = Math.ceil(a[4] * k) + 24, A = document.createElement('canvas'), B = document.createElement('canvas'); A.width = B.width = w; A.height = B.height = h; const p = A.getContext('2d'), q = B.getContext('2d');
    p.drawImage(im, a[1], a[2], a[3], a[4], 12, 12, a[3] * k, a[4] * k); p.globalCompositeOperation = 'source-in'; p.fillStyle = '#fff'; p.fillRect(0, 0, w, h); q.shadowColor = '#fff'; q.shadowBlur = 5; for (let i = 0; i < 12; i++) q.drawImage(A, Math.cos(i * TAU / 12) * 3.2, Math.sin(i * TAU / 12) * 3.2); q.shadowBlur = 0; q.globalCompositeOperation = 'destination-out'; q.drawImage(A, 0, 0); return (c[n] = { cv: B, k: 1 / (a[7] * k), ox: a[5] - 12 / (a[7] * k), oy: a[6] - 12 / (a[7] * k) });
  },
  outline(ctx, w, X, Y) {
    const t = Game.time, z = w.cam.zoom, L = w.L, put = (n, x, y, ph, k) => { const e = this.edge(n); if (!e) return; ctx.globalAlpha = Glow.a(t, ph) * (k || 1); ctx.drawImage(e.cv, X(x + e.ox), Y(y + e.oy), e.cv.width * e.k * z, e.cv.height * e.k * z); };
    const HZ = { glass: 'glassbits', nails: 'nailboard', weak: 'weakfloor', hole: 'hole' }; ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const o of L.objs) if (HZ[o.type]) { const x = X(o.x); if (x > -60 && x < W + 60) put(HZ[o.type], o.x, w.floorY(o.f), o.x * 0.01); }
    const act = w.surv.find(s => s.active && !s.down);
    if (act) for (const b of L.blockers) if (!b.open && !b.home && b.type === 'door' && b.f === act.f && Math.abs(act.x - b.x) < 120) put('door_closed', b.x, w.floorY(b.f), b.x * 0.01, 0.8);
    ctx.globalAlpha = 1; ctx.restore();
    for (const n of w.npcs) { if (!n.T || !n.T.hostile || n.dead || n.gone) continue; const x = X(n.x), y = Y(w.entY(n)); if (x < -80 || x > W + 80) continue; this.halo(ctx, n, x, y, z, t); }
  },
  /* a rim of light behind whoever is hunting you, so they read in the dark */
  halo(ctx, n, x, y, z, t) { const hot = n.st === 'chase' || n.st === 'hostile', a = Glow.a(t, n.x * 0.01) * (hot ? 0.5 : 0.26), h = (n.type === 'dog' ? 22 : 50) * z, g = ctx.createRadialGradient(x, y - h * 0.55, h * 0.1, x, y - h * 0.55, h * 0.85); ctx.save(); ctx.globalCompositeOperation = 'lighter'; g.addColorStop(0, hot ? 'rgba(255,110,80,' + a + ')' : 'rgba(210,220,240,' + a + ')'); g.addColorStop(1, 'rgba(200,210,235,0)'); ctx.fillStyle = g; ctx.fillRect(x - h, y - h * 1.5, h * 2, h * 2); ctx.restore(); },
  /* the whole scene has been lit: lay it on the screen, with a second soft pass for highlights */
  develop(ctx) { ctx.save(); ctx.drawImage(Render.wc, 0, 0, W, H); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.48; ctx.drawImage(Render.wc, 0, 0, W, H); ctx.restore(); }
});

/* ---------- animals: painted frame by frame ---------- */
const Beasts = {
  f(c, n, x, y, o) { return Real.spr(c, n, x, y, o); },
  draw(ctx, n, x, y, a) {
    const k = n.type, v = Math.abs(num(n.vx)), run = v > 95 || n.st === 'chase' && v > 3, t = Game.time; let f; if (!Real.has(k + '_w0')) return false;
    if (v > 3) { const p = ((num(n.ph) / TAU) % 1 + 1) % 1; f = k + (run && k === 'dog' ? '_r' + Math.floor(p * 8) % 8 : '_w' + Math.floor(p * 8) % 8); } else f = n.st === 'hostile' || n.st === 'chase' || num(n.aw) > 0.3 ? k + '_a' + (Math.sin(t * 9) > 0 ? 1 : 0) : k + '_s' + (Math.sin(t * 2.4 + num(n.x)) > 0.2 ? 1 : 0); if (!ART_INDEX[f]) f = k + '_w0';
    const w = Real.w, own = n.L || w && w.npcs && w.npcs.includes(n); ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a == null ? 1 : a; if (own) { const q = this.lit(w, n, f, x, y); if (q) { ctx.scale((n.face || 1) < 0 ? -1 : 1, 1); const e = ART_INDEX[f], s = 1 / e[7]; ctx.drawImage(q, 0, 0, e[3], e[4], e[5], e[6], e[3] * s, e[4] * s); ctx.restore(); return true; } } const r = Real.spr(ctx, f, 0, 0, { f: (n.face || 1) < 0, a: a == null ? 1 : a }); ctx.restore(); return r;
  },
  /* fur takes the colour of the nearest lamp */
  lit(w, n, f, x, y) { const e = ART_INDEX[f], im = Real.img(e[0]); if (!im) return null; const c = this.cv || (this.cv = document.createElement('canvas')); if (c.width < e[3] || c.height < e[4]) { c.width = Math.max(c.width, e[3]); c.height = Math.max(c.height, e[4]); } const g = c.getContext('2d'), L = n.L || FolkLight.world(w, x, y, false), m = [0, 1, 2].map(i => Math.sqrt(clamp(L.up[i] * 0.8 + L.c1[i] * 0.8 + L.c2[i] * 0.35, 0.004, 1))); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, c.width, c.height); g.drawImage(im, e[1], e[2], e[3], e[4], 0, 0, e[3], e[4]); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(' + m.map(v => Math.round(v * 255)).join(',') + ')'; g.fillRect(0, 0, e[3], e[4]); g.globalCompositeOperation = 'destination-in'; g.drawImage(im, e[1], e[2], e[3], e[4], 0, 0, e[3], e[4]); g.globalCompositeOperation = 'source-over'; return c; },
  mouse(c, x, y, t) { return Real.spr(c, 'mouse_' + (Math.sin(t * 3) > 0.3 ? 1 : 0), x, y); }
};

/* ---------- wiring ---------- */
(function () {
  const dr = Rig.draw, dn = Rig.drawNPC;
  Rig.draw = function (ctx, s, x, y, o) { o = o || {}; if (Real.on() && Real.survivor(ctx, s, x, y, o)) return; return dr.apply(this, arguments); };
  Rig.drawNPC = function (ctx, n, x, y, a) { if (Real.on() && Real.npc(ctx, n, x, y, a)) return; return dn.apply(this, arguments); };
  const gs = Glow.sprite; Glow.sprite = function (ctx, draw, x, y, z, t, ph) { if (Real.on()) return; return gs.apply(this, arguments); };
})();
function hookReal() {
  const render = Game.render; Game.render = function () { Folk.begin(); return render.call(this); };
  const si = settingsItems;
  settingsItems = function () {
    const a = si.apply(this, arguments), i = a.findIndex(q => q.label === 'Visual style'), LK = ['real', 'night', 'ember', 'classic'];
    if (i >= 0) { a[i] = { type: 'choice', label: 'Visual style', choices: LK, get: () => (LK.includes(Save.s.look) ? Save.s.look : 'real'), set: v => { Save.s.look = v; Save.write(); if (v === 'real') Real.start(); }, fmt: v => ({ classic: 'Classic', ember: 'Ember (2.0)', night: 'Nightfall (3.0)' }[v] || 'Realistic 4K'), sub: 'Realistic: rooms, objects and people modelled and lit in 3D. The three drawn styles from the original game are still here.' };
      a.splice(i + 1, 0, { type: 'choice', label: 'Resolution', choices: ['auto', '4k', '1440', '1080'], get: () => Save.s.res || 'auto', set: v => { Save.s.res = v; Render.resScale = 1; Render.cheap = false; Save.write(); Render.resize(); }, fmt: v => ({ '4k': '4K (3840 x 2160)', 1440: '1440p', 1080: '1080p' }[v] || 'Automatic'), sub: 'Automatic starts at 4K and steps down only if this device cannot keep up. Now drawing at ' + Render.canvas.width + ' x ' + Render.canvas.height + '.' }); }
    return a;
  };
}
