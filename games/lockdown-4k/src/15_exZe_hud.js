/* ==========================================================================
   SECTION 48: RELEASE 3.0 - THE HUD AND THE TITLE SIGN
   ========================================================================== */
const Hud = {
  pics: new WeakMap(),
  /* green, amber, red, by how much is left */
  col(v) { return v < 25 ? '#e4644a' : v < 50 ? '#e8ab4c' : '#8fbf8a'; },
  box(ctx, x, y, w, h) { ctx.fillStyle = 'rgba(9,12,24,0.78)'; ctx.fillRect(x, y, w, h); },
  meter(ctx, x, y, w, h, v, col) { v = clamp(num(v), 0, 100); ctx.fillStyle = 'rgba(255,255,255,0.13)'; ctx.fillRect(x, y, w, h); ctx.fillStyle = col || this.col(v); ctx.fillRect(x, y, Math.max(v > 0 ? 1.5 : 0, w * v / 100), h); if (Save.s.colorblind) { ctx.fillStyle = 'rgba(9,12,24,0.9)'; for (let i = 1; i < 4; i++) ctx.fillRect(x + w * i / 4, y, 1, h); } },
  /* a portrait, kept from the last time they stood up straight */
  face(ctx, s, x, y, r) {
    const C = s.hueC(), sat = s.sat(), P = 96, up = s.pose.lie < 0.3 && !s.hidden && !s.crouch && !s.cl && !s.busy && !s.down && s.pose.crouch !== 1;
    let q = this.pics.get(s); if (!q) { q = { cv: document.createElement('canvas'), n: 0, ok: false }; q.cv.width = q.cv.height = P; this.pics.set(s, q); }
    if ((up && q.n-- <= 0) || !q.ok) { const c = q.cv.getContext('2d'), k = P / 2 / 11 * 1.35, fx = s.face; q.n = 12; q.ok = true; c.clearRect(0, 0, P, P); s.face = 1; Rig.draw(c, s, P / 2 - 4, P / 2 + 37 * k * s.d.b.h - 4, { scale: k }); s.face = fx; }
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = hsl(C, sat * 0.5, -30); ctx.fill(); ctx.clip(); ctx.drawImage(q.cv, x - r, y - r, r * 2, r * 2); if (s.hidden) { ctx.fillStyle = 'rgba(9,12,24,0.6)'; ctx.fillRect(x - r, y - r, r * 2, r * 2); } ctx.restore();
    ctx.strokeStyle = hsl(C, Math.max(sat, 0.6), 12); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  },
  NEEDS: [['hunger', 'hunger'], ['thirst', 'water'], ['fatigue', 'fatigue'], ['cold', 'cold'], ['morale', 'morale']],
  card(ctx, s, x, y, idx) {
    const cw = 206, t = Game.time; ctx.globalAlpha = s.down ? 0.6 : 1; this.box(ctx, x, y, cw, 72); ctx.fillStyle = hsl(s.hueC(), Math.max(s.sat(), 0.6), 6); ctx.fillRect(x, y, 3, 72);
    this.face(ctx, s, x + 31, y + 36, 22);
    txt(ctx, s.name, x + 62, y + 17, 13, G.bone, 'left', { outline: false, fixed: true });
    const st = s.down ? 'Down' : s.statuses()[0] || (Game.players.length > 1 ? 'Player ' + (s.pl + 1) : ''); if (st) txt(ctx, st, x + cw - 8, y + 16, 9, G.pewter, 'right', { outline: false, normal: true, fixed: true });
    this.meter(ctx, x + 62, y + 24, 112, 8, s.health); txt(ctx, String(Math.round(s.health)), x + cw - 8, y + 32, 10.5, G.bone, 'right', { outline: false, fixed: true });
    this.NEEDS.forEach(([k, ic], i) => { const nx = x + 62 + i * 28, low = s[k] < CFG.needs.critical, j = low && !Save.s.reduce ? Math.sin(t * 30 + i) * 0.7 : 0; UI.icon(ctx, ic, nx + 11 + j, y + 48, 11, low ? '#ffb39c' : G.pewter); this.meter(ctx, nx, y + 59, 22, 5, s[k]); });
    ctx.globalAlpha = 1;
  },
  chip(ctx, s, x, y, idx) {
    ctx.globalAlpha = s.down ? 0.5 : 1; this.box(ctx, x, y, 88, 32); this.face(ctx, s, x + 17, y + 16, 11);
    txt(ctx, s.name.slice(0, 9), x + 33, y + 13, 10, s.active ? G.white : G.paper, 'left', { outline: false, fixed: true }); if (!Input.touch) txt(ctx, s.pl > 0 ? 'P' + (s.pl + 1) : String(idx + 1), x + 83, y + 13, 8.5, G.dust, 'right', { outline: false, fixed: true, normal: true });
    let worst = ['health', 'health'], v = s.health; for (const n of this.NEEDS) if (s[n[0]] < v) { v = s[n[0]]; worst = n; }
    UI.icon(ctx, worst[1], x + 37, y + 23, 7.5, v < CFG.needs.critical ? '#ffb39c' : G.pewter); this.meter(ctx, x + 45, y + 21, 38, 4, v); ctx.globalAlpha = 1;
  },
  /* the sky dial: where the sun or the moon is, the day, and the weather */
  dial(ctx, o, run, flip) {
    const x = W - 178 - (Input.touch ? 46 : 0), y = 8, day = (o.clockLabel || 'DAY') === 'DAY', k = clamp(num(o.clock), 0, 1), cx = x + 128, cy = y + 44, r = 32, late = k > 0.8, blink = late && Math.sin(Game.time * TAU * 1.5) > 0;
    this.box(ctx, x, y, 170, 56);
    ctx.save(); ctx.beginPath(); ctx.rect(x + 86, y, 84, 45); ctx.clip(); const g = ctx.createRadialGradient(cx, cy, 6, cx, cy, 52); g.addColorStop(0, day ? (late ? 'rgba(240,140,80,0.6)' : 'rgba(130,170,214,0.55)') : (late ? 'rgba(240,150,110,0.55)' : 'rgba(86,104,190,0.55)')); g.addColorStop(1, 'rgba(9,12,24,0)'); ctx.fillStyle = g; ctx.fillRect(x + 76, y, 94, 45); ctx.restore();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, TAU); ctx.stroke(); ctx.strokeStyle = blink ? G.white : '#f0a94e'; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, Math.PI * (1 + k)); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(cx - r - 6, cy, r * 2 + 12, 1); const a = Math.PI * (1 + k), sx = cx + Math.cos(a) * r, sy = cy + Math.sin(a) * r;
    ctx.fillStyle = day ? '#ffd27a' : '#e8ecff'; ctx.beginPath(); ctx.arc(sx, sy, 6, 0, TAU); ctx.fill(); if (!day) { ctx.fillStyle = 'rgb(20,24,48)'; ctx.beginPath(); ctx.arc(sx - 3, sy - 1.5, 5, 0, TAU); ctx.fill(); }
    ctx.save(); ctx.translate(x + 10, y + 32); ctx.scale(1, 1 - Math.sin(num(flip) * Math.PI) * 0.8); const s = (o.clockLabel || 'DAY') + ' ' + (o.day != null ? o.day : run.day); ctx.font = '900 30px ' + CFG.fonts.sign; ctx.fillStyle = G.bone; ctx.textAlign = 'left'; const tw = ctx.measureText(s).width; if (tw > 78) ctx.scale(78 / tw, 1); ctx.fillText(s, 0, 0); ctx.restore();
    const wi = { clear: day ? 'sun' : 'moon', rain: 'rain', snow: 'snow', fog: 'fog', coldsnap: 'snow' }[run.weather]; if (wi) UI.icon(ctx, wi, x + 16, y + 45, 9, G.pewter);
    txt(ctx, (run.temp > 0 ? '+' : '') + run.temp + '°  ' + ({ clear: 'clear', rain: 'rain', snow: 'snow', fog: 'fog', coldsnap: 'cold snap' }[run.weather] || ''), x + 26, y + 48, 9, G.pewter, 'left', { outline: false, normal: true, fixed: true });
  },
  stealth(ctx, sc) {
    const w = sc.w, s = sc.activeS(0), x = 8, y = H - 80 - (Input.touch ? 10 : 0), lab = (t, i) => txt(ctx, t, x + 9, y + 17 + i * 16, 9.5, G.pewter, 'left', { outline: false, normal: true, fixed: true }), nv = clamp(w.noiseLvl / 2.6, 0, 100), ev = s ? clamp(w.expo(s) / 1.5 * 100, 0, 100) : 0, warm = v => (v > 66 ? '#e4644a' : v > 33 ? '#e8ab4c' : '#8aa8d8');
    this.box(ctx, x, y, 150, 72); lab('Noise', 0); this.meter(ctx, x + 48, y + 10, 92, 7, nv, warm(nv)); lab('Seen', 1); this.meter(ctx, x + 48, y + 26, 92, 7, s && s.hidden ? 0 : ev, warm(ev));
    lab('Lamp', 2); if (w.battery != null) { this.meter(ctx, x + 48, y + 42, w.battery > 100 ? 74 : 92, 7, clamp((w.battery - 0.01) % 100 + 0.01, 0, 100), '#f0dca8'); if (w.battery > 100) txt(ctx, '+' + Math.floor((w.battery - 0.01) / 100), x + 140, y + 49, 9, G.bone, 'right', { outline: false, fixed: true }); }
    lab('Pack', 3); const n = w.packCount(), c = Math.max(1, w.pack.cap), bw = Math.min(8, 92 / c - 1.4); for (let i = 0; i < c; i++) { ctx.fillStyle = i < n ? '#f0a94e' : 'rgba(255,255,255,0.15)'; ctx.fillRect(x + 48 + i * (92 / c), y + 57, bw, 8); }
  },
  rations(ctx, run) {
    const x = 8, y = H - 40, cells = [['food', Run.food(run), 'food'], ['water', Run.count(run, 'water'), 'water'], ['ember', Run.count(run, 'fuel') + Math.floor(Run.count(run, 'wood') / 2), 'fuel'], ['health', Run.count(run, 'meds') + Run.count(run, 'bandage') + Run.count(run, 'antibio') + Run.count(run, 'syrup'), 'care']];
    this.box(ctx, x, y, 300, 32); cells.forEach(([ic, v, l], i) => { const cx = x + 10 + i * 73; UI.icon(ctx, ic, cx + 7, y + 16, 12, v <= 0 ? '#ffb39c' : '#f0a94e'); txt(ctx, String(v), cx + 18, y + 21, 13, v <= 0 ? '#ffb39c' : G.bone, 'left', { outline: false, fixed: true }); setFont(ctx, 13, { fixed: true }); txt(ctx, l, cx + 22 + ctx.measureText(String(v)).width, y + 20.5, 10, G.pewter, 'left', { outline: false, normal: true, fixed: true }); });
  },
  draw(ctx, sc, o) {
    const w = sc.w, run = sc.run, lead = Game.players.map((p, i) => sc.activeS(i)).filter(Boolean).slice(0, 2), html = document.documentElement.classList; let x = html.contains('mm-on') ? 78 : 8;
    for (const s of lead) { this.card(ctx, s, x, 8, w.surv.indexOf(s)); x += 212; }
    const rest = w.surv.filter(s => lead.indexOf(s) < 0); rest.forEach((s, i) => this.chip(ctx, s, x + (i % 4) * 92, 8 + Math.floor(i / 4) * 36, w.surv.indexOf(s)));
    if (sc.maxPlayers > Game.players.length && w.surv.some(s => s.pl < 0 && !s.down)) { let pads = 0; for (let k = 0; k < 4; k++) if (Input.dev['pad' + k].conn && Game.padOwner['pad' + k] == null && Game.p1Dev !== 'pad' + k) pads++; if (pads) txt(ctx, 'Press A to join', x + 2, 56, 11, G.bone, 'left'); }
    if (o.clock != null) this.dial(ctx, o, run, sc.calFlip);
    if (sc.objective) { const ls = wrapText(ctx, sc.objective, 470, 11.5); let tw = 0; for (const l of ls) tw = Math.max(tw, ctx.measureText(l).width); tw += 30; const lh = 16 * textScale(), oh = ls.length * lh + 9, ox = W / 2 - tw / 2; this.box(ctx, ox, 60, tw, oh); ctx.fillStyle = '#f0a94e'; ctx.fillRect(ox, 60, 3, oh); ls.forEach((l, i) => txt(ctx, l, W / 2 + 1, 60 + lh * (i + 0.86), 11.5, G.bone, 'center', { outline: false })); }
    if (o.stealth) this.stealth(ctx, sc);
    if (o.rations) this.rations(ctx, run);
  }
};
(function () {
  const old = PlayScene.prototype.renderHUD;
  PlayScene.prototype.renderHUD = function (ctx, o) {
    if (!Night.on()) return old.call(this, ctx, o); o = o || {};
    Hud.draw(ctx, this, o);
    // the old HUD still draws the world prompts, the progress rings and the touch pad
    const obj = this.objective, rm = this.renderMeters, w = this.w, all = w.surv, act = Game.players.map((p, i) => this.activeS(i)), me = this;
    this.objective = ''; this.renderMeters = () => { w.surv = all; }; this.maxPlayers2 = this.maxPlayers; this.maxPlayers = 0; w.surv = [];
    this.activeS = i => act[i || 0];
    try { old.call(this, ctx, { extra: o.extra }); } finally { delete this.activeS; delete this.renderMeters; this.objective = obj; this.maxPlayers = this.maxPlayers2; w.surv = all; }
  };
  // Hold the Door and the other night modes: their box sits under the card
  const hb = hudBox; hudBox = function (ctx, lines) {
    if (!Night.on()) return hb(ctx, lines);
    const y0 = 86, k = textScale(), lh = 16 * k; setFont(ctx, 10.5); let tw = 0; for (const l of lines) tw = Math.max(tw, ctx.measureText(l).width); Hud.box(ctx, 8, y0, Math.max(150, tw + 22), 12 + lines.length * lh); lines.forEach((l, i) => txt(ctx, l, 18, y0 + 5 + (i + 0.85) * lh, 10.5, G.bone, 'left', { outline: false }));
  };
})();

/* ---------- the title: the block, with its name on the roof ---------- */
const Sign = {
  W: 372, HT: 86, word: 'LOCKDOWN', x: 86, y: 74, base: 182,
  /* one sheet with every letter lit and one with every letter dead, twice the drawn size */
  make() {
    if (this.lit) return; const k = 2, pad = 44, mk = () => { const c = document.createElement('canvas'); c.width = (this.W + pad * 2) * k; c.height = (this.HT + pad * 2) * k; return c; };
    const font = '900 ' + 116 + 'px ' + CFG.fonts.sign, a = mk().getContext('2d'), adv = []; a.font = font; let tot = 0; for (const ch of this.word) { const w = a.measureText(ch).width; adv.push(w); tot += w; } const gap = 3, sc = (this.W - gap * 7) / tot; this.pos = []; let x = 0; for (const w of adv) { this.pos.push([x, w * sc]); x += w * sc + gap; }
    const paint = (lit) => { const cv = mk(), c = cv.getContext('2d'); c.scale(k, k); c.translate(pad, pad); c.font = font; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
      [...this.word].forEach((ch, i) => { c.save(); c.translate(this.pos[i][0], this.HT); c.scale(sc, 1);
        if (lit) { for (const [b, col] of [[56, 'rgba(255,104,30,0.75)'], [22, 'rgba(255,150,60,0.9)']]) { c.shadowBlur = b; c.shadowColor = col; c.fillStyle = '#ffb05a'; c.fillText(ch, 0, 0); } c.shadowBlur = 0; const g = c.createLinearGradient(0, -this.HT, 0, 0); g.addColorStop(0, '#fff3d6'); g.addColorStop(1, '#ffc777'); c.fillStyle = g; c.fillText(ch, 0, 0); c.lineWidth = 1.6; c.strokeStyle = 'rgba(190,74,20,0.9)'; c.strokeText(ch, 0, 0); }
        else { c.fillStyle = '#12162c'; c.fillText(ch, 3, 3); c.fillStyle = '#343c63'; c.fillText(ch, 0, 0); c.lineWidth = 1.4; c.strokeStyle = '#6a74a4'; c.strokeText(ch, 0, 0); }
        c.restore(); });
      return cv; };
    this.lit = paint(true); this.dead = paint(false); this.pad = pad; this.k = k;
  },
  on(i, t) {
    if (Save.s.reduce) return 1; const s = t - 0.35 - i * 0.13; if (s < 0) return 0; if (s < 0.34) return Math.sin(s * 74 + i * 9) > 0.1 ? 0.9 : 0.12;
    if (i === 5) { const p = (t * 0.31) % 1; if (p > 0.9) return Math.sin(t * 61) > 0 ? 0.95 : 0.15; }                         // the second O has been like that for years
    return 0.94 + Math.sin(t * 2.1 + i * 1.7) * 0.06;
  },
  draw(ctx, t) {
    this.make(); const { x, y, pad, k } = this, w = this.W + pad * 2, h = this.HT + pad * 2, b = y + this.HT;
    // scaffold
    ctx.strokeStyle = '#0b0e20'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 8; i++) { const px = x + this.W * i / 8; ctx.moveTo(px, y + 26); ctx.lineTo(px, this.base + 4); if (i < 8) { ctx.moveTo(px, this.base); ctx.lineTo(px + this.W / 8, b + 1); } } ctx.moveTo(x - 8, b + 2); ctx.lineTo(x + this.W + 8, b + 2); ctx.moveTo(x - 8, y + 34); ctx.lineTo(x + this.W + 8, y + 34); ctx.stroke();
    let sum = 0; const on = this.pos.map((p, i) => { const v = this.on(i, t); sum += v / 8; return v; });
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x + this.W / 2, y + 50, 20, x + this.W / 2, y + 60, 330); g.addColorStop(0, 'rgba(255,120,44,' + 0.4 * sum + ')'); g.addColorStop(1, 'rgba(255,90,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 420); ctx.restore();
    ctx.drawImage(this.dead, x - pad, y - pad, w, h);
    this.pos.forEach((p, i) => { if (on[i] < 0.05) return; const l = i ? p[0] - 1.5 : -pad, r = i < 7 ? p[0] + p[1] + 1.5 : this.W + pad; ctx.globalAlpha = clamp(on[i], 0, 1); ctx.drawImage(this.lit, (l + pad) * k, 0, (r - l) * k, h * k, x + l, y - pad, r - l, h); }); ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(236,240,255,0.92)'; for (let i = 0; i < 26; i++) { const px = x - 6 + i * 14.8, n = 2 + Math.sin(i * 7.3) * 1.4; ctx.fillRect(px, b + 1 - n, 13, n); }                  // snow on the rail
  }
};
(function () {
  const en = TitleScene.prototype.enter;
  TitleScene.prototype.enter = function () { const r = en.apply(this, arguments); if (Night.on() && this.menu) { this.menu.y = 118; this.menu.maxRows = 10; } this.snap = 0; return r; };
})();
function hookTitle() {                                                    // after every other layer has wrapped the title
  const f = TitleScene.prototype.render;
  TitleScene.prototype.render = function (ctx) {
    if (!Night.on()) return f.call(this, ctx);
    const t = this.t, q = RAMP; RAMP = Night.R.skyNight; Render.backdrop(ctx, 200 + t * 4, true, {}); RAMP = q; Night.skyWash(ctx, { night: true, L: {}, cam: { x: 200 + t * 4 } });
    const bd = Render.backdrop; Render.backdrop = function () {}; ctx.save(); ctx.translate(-70, 62); ctx.scale(1.25, 1.25); try { Render.building(ctx, t, { x: 120 }); } finally { Render.backdrop = bd; ctx.restore(); }
    ctx.fillStyle = 'rgba(232,238,255,0.9)'; for (let i = 0; i < 30; i++) { const n = 3 + Math.sin(i * 5.1) * 2; ctx.fillRect(74 + i * 13, 173 - n, 12, n); }
    Sign.draw(ctx, t);
    const s = Sign.on(3, t); ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const g = ctx.createLinearGradient(0, 180, 0, 380); g.addColorStop(0, 'rgba(255,150,70,' + 0.75 * s + ')'); g.addColorStop(1, 'rgba(255,120,60,0)'); ctx.fillStyle = g; ctx.fillRect(80, 180, 376, 200); ctx.restore();
    txt(ctx, 'A quiet winter in Greywater', 613, 98, 18, G.bone, 'left', { serif: true, normal: true, outline: false });
    this.menu.render(ctx); drawTip(ctx, this.tip, H - 12);
    txt(ctx, (Real.on() ? 'Version 4.0, Realistic 4K' : 'Version 4.0'), W - 14, H - 12, 9.5, G.pewter, 'right', { normal: true, outline: false }); if (!Save.ok) txt(ctx, 'Playing without storage', W - 14, H - 26, 9.5, G.pewter, 'right', { normal: true, outline: false });
    const d = Save.data; txt(ctx, d.embers + ' embers', W - 14, 24, 11, G.bone, 'right', { outline: false }); setFont(ctx, 11); UI.icon(ctx, 'ember', W - 26 - ctx.measureText(d.embers + ' embers').width, 20, 11, '#f0a94e');
    Render.post(ctx, {});
  };
}
