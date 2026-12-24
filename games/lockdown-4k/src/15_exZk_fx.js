/* ==========================================================================
   SECTION 54: LOCKDOWN 4K - SMOKE, STEAM, SPARKS AND WEATHER
   ========================================================================== */
const FxReal = {
  puff(ctx, x, y, r, a, k, dark) { const im = Real.img('smoke'); if (!im) return false; ctx.globalAlpha = clamp(a, 0, 1); ctx.drawImage(im, (k & 3) * 256 + 1, dark ? 257 : 1, 254, 254, x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; return true; },
  dot(ctx, x, y, r, col) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + col + ',1)'); g.addColorStop(0.25, 'rgba(' + col + ',0.45)'); g.addColorStop(1, 'rgba(' + col + ',0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); },
  parts(ctx, screen) {
    ctx.save();
    for (let i = 0; i < Parts.pool.length; i++) {
      const p = Parts.pool[i]; if (!p.a || p.screen !== screen) continue; const k = p.t / p.max, a = 1 - k;
      switch (p.type) {
        case 'steam': this.puff(ctx, p.x + Math.sin(p.t * 5 + p.rot) * 3, p.y, p.size * (2.2 + k * 5), a * Math.min(1, k * 6) * 0.42, i); break;
        case 'puff': case 'smoke': case 'breath': this.puff(ctx, p.x, p.y, p.size * (2 + k * 4), a * Math.min(1, k * 8) * (p.type === 'breath' ? 0.4 : 0.6), i, p.v < 100); break;
        case 'dust': ctx.fillStyle = 'rgba(178,164,142,' + a * 0.75 + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.5, 0, TAU); ctx.fill(); if (i % 3 === 0) this.puff(ctx, p.x, p.y, p.size * (2 + k * 5), a * 0.16, i); break;
        case 'ember': ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a * (0.6 + 0.4 * Math.sin(p.t * 30)); this.dot(ctx, p.x, p.y, p.size * 3, '255,140,50'); ctx.fillStyle = '#ffe2a8'; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.42, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; break;
        case 'spark': ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,226,170,' + a + ')'; ctx.lineWidth = 0.8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.022, p.y - p.vy * 0.022); ctx.stroke(); ctx.globalAlpha = a; this.dot(ctx, p.x, p.y, 3, '255,190,110'); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; break;
        case 'drop': case 'splash': ctx.fillStyle = 'rgba(196,220,232,' + a * 0.9 + ')'; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.size * 0.36, p.size * (0.6 + Math.min(1, Math.abs(p.vy) / 160)), 0, 0, TAU); ctx.fill(); break;
        case 'rain': ctx.strokeStyle = 'rgba(200,216,230,0.35)'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.size * 0.14, p.y - p.size); ctx.stroke(); break;
        case 'snow': case 'ash': case 'mote': { const r = p.size * (p.type === 'snow' ? 1.1 : 0.8), g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r), c = p.type === 'ash' ? '150,146,142' : p.type === 'mote' ? '255,240,214' : '240,246,255'; g.addColorStop(0, 'rgba(' + c + ',' + a * 0.9 + ')'); g.addColorStop(0.5, 'rgba(' + c + ',' + a * 0.6 + ')'); g.addColorStop(1, 'rgba(' + c + ',0)'); ctx.fillStyle = g; ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2); break; }
        case 'glint': Real.star(ctx, p.x, p.y, p.size * Math.sin(k * Math.PI) * 0.5 + 0.01); break;
        case 'land': this.puff(ctx, p.x - p.size * k, p.y - 1, 2 + p.size * 0.5 * k, a * 0.4, i); this.puff(ctx, p.x + p.size * k, p.y - 1, 2 + p.size * 0.5 * k, a * 0.4, i + 1); break;
        case 'ripple': ctx.strokeStyle = p.col ? hsl(p.col, 1, 8, a * 0.8) : 'rgba(236,240,250,' + a * 0.45 + ')'; ctx.lineWidth = 1.6 * a + 0.3; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * Ease.outCubic(k), 0, TAU); ctx.stroke(); break;
        case 'zzz': ctx.fillStyle = 'rgba(226,230,240,' + a + ')'; ctx.font = '700 ' + Math.round(p.size + k * 4) + 'px ' + CFG.fonts.type; ctx.fillText('z', p.x, p.y); break;
        default: ctx.fillStyle = 'rgba(' + p.v + ',' + p.v + ',' + p.v + ',' + a * 0.8 + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.5, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();
  }
};
(function () {
  const d0 = Parts.draw; Parts.draw = function (ctx, screen) { if (Real.on() && Real.img('smoke')) return FxReal.parts(ctx, screen); return d0.apply(this, arguments); };
  const s0 = smokeColumn;
  smokeColumn = function (c, x, y, t, o) {
    if (!Real.on() || !Real.img('smoke')) return s0(c, x, y, t, o); o = o || {}; const n = Math.round((o.n || 12) * 0.9), top = o.top == null ? -9999 : o.top, sc = o.sc || 1, wind = o.wind == null ? 1 : o.wind, rise = o.rise || 220;
    for (let j = 0; j < n; j++) { const a = (((t * (o.rate || 0.1) + j / n) % 1) + 1) % 1; let py = y - a * rise * sc, px = x + wind * a * a * 120 * sc + Math.sin(t * 0.7 + j * 1.7) * 5 * a * sc; if (py < top) { const over = top - py; py = top + Math.sin(j + t) * 3; px += wind * over * 0.9 + (j % 2 ? 1 : -1) * over * 0.4; } FxReal.puff(c, px, py, (9 + a * 52) * sc, (o.al || 0.16) * 2.4 * (1 - a) * Math.min(1, a * 6), j, true); }
  };
  // rain and snow stay outside the house
  const ov = V12.over; V12.over = function (ctx, w) { if (!Real.on() || !w.L.home) return ov.apply(this, arguments); ctx.save(); const x0 = w.sx(70), x1 = w.sx(892), y0 = w.sy(CFG.home.floorsY[0] + 2), y1 = w.sy(CFG.home.floorsY[4] + 24); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip('evenodd'); ctx.beginPath(); ctx.rect(0, 0, W, w.sy(CFG.home.floorsY[3] + 6)); ctx.clip(); try { ov.apply(this, arguments); } finally { ctx.restore(); } };
})();
