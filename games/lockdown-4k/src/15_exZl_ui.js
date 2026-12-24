/* ==========================================================================
   SECTION 55: LOCKDOWN 4K - PICTURES IN THE INTERFACE
   Every item has its own picture, shown beside its name wherever a list,
   a trade, a recipe or a find mentions it. Faces in the HUD are real close-ups.
   ========================================================================== */
const Pics = {
  map: null, seen: new Map(),
  names() { if (this.map) return this.map; const m = this.map = {}; for (const k in ITEMS) m[ITEMS[k].n.toLowerCase()] = k; Object.assign(m, { buttons: 'button' }); return m; },
  /* "Sell Canned food", "3  Cloth", "+ Water", "Bread x2": which item, and what stands before its name */
  find(str) {
    let r = this.seen.get(str); if (r !== undefined) return r; r = null;
    if (str.length < 48) { const q = /^((?:Sell |Buy |Store |Take |Give |LUCKY FIND: |WANTED: |\+ |\d+ {1,2})?)([A-Z][A-Za-z ]*?)((?: x\d+)?(?: +\(.*\))?)$/.exec(str); if (q) { const id = this.names()[q[2].toLowerCase()]; if (id && !(id === 'meds' && !q[1] && !q[3])) r = { id, pre: q[1] }; } }
    if (this.seen.size > 1500) this.seen.clear(); this.seen.set(str, r); return r;
  }
};
(function () {
  const t0 = txt;
  txt = function (ctx, str, x, y, size, col, align, o) {
    if (typeof str === 'string' && Save.data && Real.on() && !(o && (o.pic === false || o.rot && Math.abs(o.rot) > 0.2)) && size < 24) {
      const f = Pics.find(str), id = f && f.id; if (id && ART_INDEX['i_' + id]) {
        const s = Math.max(13, size * 1.62) * Math.min(1.2, textScale()), w = s + 2, al = align || 'left';
        if (al === 'left') { if (Real.icon(ctx, id, x + s / 2 - 1, y - size * 0.36, s)) return t0(ctx, str, x + w, y, size, col, align, o); }
        else if (al === 'center') { ctx.save(); setFont(ctx, size, o); const tw = ctx.measureText(str).width; ctx.restore(); if (Real.icon(ctx, id, x - tw / 2 - s / 2 + 1, y - size * 0.36, s)) return t0(ctx, str, x + s * 0.35, y, size, col, align, o); }
      }
    }
    return t0.apply(this, arguments);
  };
})();
Object.assign(Real, {
  /* a close-up of a face, r = half the picture, in game units */
  portrait(ctx, s, x, y, r, o) {
    o = o || {}; const px = this.scaleOf(ctx), id = SURV_ORDER.includes(s.id) ? s.id : null, m = id && Folk.get(id); if (!m) return false; const span = o.span || 0.44, ppm = px * r * 2 / span, P = this.stillPose || (this.stillPose = Object.fromEntries(POSE_KEYS.map(k => [k, 0]))); P.alpha = 1; P.elbA = P.elbB = 0.2;
    const mk = () => ({ o: m, ppm, span, mid: m.h.eye - 0.055 + (o.dy || 0), yaw: Math.PI + (o.turn == null ? 0.42 : o.turn), pitch: 0.03, flip: false, pose: P, look: 0, face: Object.assign(FolkCast.face(s), s.down ? { blink: 1 } : null), lit: o.lit || FolkLight.menu, sat: o.mono ? 0 : 0.42 + 0.6 * Math.min(1, s.sat()), skinSat: o.mono ? 0 : 0.8, tint: [] });
    const q = Folk.use(s, 'F' + Math.round(r) + (o.mono ? 'm' : ''), mk); if (!q) return false; ctx.drawImage(Folk.cv, q.sx, q.sy, q.vs, q.vs, x - r, y - r, r * 2, r * 2); return true;
  }
});
(function () {
  const ic0 = UI.icon; UI.icon = function (ctx, kind, x, y, s, col) { if (kind === 'ember' && Real.on() && Real.has('i_ember') && Real.icon(ctx, 'ember', x, y, s * 1.7)) return; return ic0.apply(this, arguments); };   // embers are embers, not drops
  const face = Hud.face; Hud.face = function (ctx, s, x, y, r) {
    if (!Real.on() || !Folk.get(s.id)) return face.apply(this, arguments); const C = s.hueC(), sat = s.sat(), P = 224; let q = this.pics.get(s); if (!q || q.cv.width !== P) { q = { cv: document.createElement('canvas'), n: 0, ok: false }; q.cv.width = q.cv.height = P; this.pics.set(s, q); }
    if (q.n-- <= 0 || !q.ok) { const c = q.cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, P, P); q.n = 7 + (s.id.length % 4); q.ok = Real.portrait(c, s, P / 2, P / 2, P / 2, { span: 0.40 }); }
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); const g = ctx.createRadialGradient(x, y - r * 0.4, r * 0.1, x, y, r * 1.1); g.addColorStop(0, hsl(C, sat * 0.45, -14)); g.addColorStop(1, hsl(C, sat * 0.4, -42)); ctx.fillStyle = g; ctx.fill(); ctx.clip(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(q.cv, x - r, y - r, r * 2, r * 2); if (s.hidden) { ctx.fillStyle = 'rgba(9,12,24,0.6)'; ctx.fillRect(x - r, y - r, r * 2, r * 2); } ctx.restore();
    ctx.strokeStyle = hsl(C, Math.max(sat, 0.6), 12); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  };
  const RT = { food: 'can', water: 'water', ember: 'wood', health: 'bandage' };
  Hud.rations = (function (old) { return function (ctx, run) { if (!Real.on() || !Real.has('i_can')) return old.apply(this, arguments); const ic = UI.icon; UI.icon = function (c, k, x, y, s, col) { if (RT[k] && Real.icon(c, RT[k], x - 3, y - 0.5, 20)) return; return ic.apply(this, arguments); }; try { return old.apply(this, arguments); } finally { UI.icon = ic; } }; })(Hud.rations);
  // what is in the pack, seen in the pack
  const st = Hud.stealth; Hud.stealth = function (ctx, sc) {
    st.apply(this, arguments); if (!Real.on() || !Real.has('i_can')) return; const w = sc.w, y = H - 80 - (Input.touch ? 10 : 0), c = Math.max(1, w.pack.cap), step = 92 / c; let i = 0; ctx.fillStyle = 'rgba(9,12,24,0.92)'; ctx.fillRect(54, y + 53, 96, 15); for (let k = 0; k < c; k++) { ctx.fillStyle = 'rgba(255,255,255,0.09)'; rrect(ctx, 56 + k * step, y + 54, step - 1.2, 13, 1.5); ctx.fill(); }
    for (const id in w.pack.items) for (let n = num(w.pack.items[id]); n > 0 && i < c; n--, i++) if (!Real.icon(ctx, id, 56 + (i + 0.47) * step, y + 60.5, Math.min(14.5, step * 1.55))) { ctx.fillStyle = '#f0a94e'; ctx.fillRect(57 + i * step, y + 57, step - 3, 7); }
  };
})();
