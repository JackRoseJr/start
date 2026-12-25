/* ==========================================================================
   DOINGTIME 4K - THE POD
   Hands the renderer everybody on this floor, then letters the picture with
   names, signs and speech.        Produced by Jack Orville Rose Jr
   ========================================================================== */
(function () {
  const P = PodScene.prototype, old = P.artRender;
  P.artRender = function (ctx) {
    const st = this.st, me = st.me, t = me.t, T = PodMap.tiers[t], ph = this.phase(), ck = podClock(st), night = ph.id === 'lock', F = st.fac || FAC.county, tm = this.blink, fight = DTF.on;
    const base = DT_ZOOM[Save.s.dtZoom] || DT_ZOOM.normal, want = fight ? 2.35 : base; DTV.z += (want - DTV.z) * Math.min(1, (Game.rdt || 0.016) * 4); if (Math.abs(want - DTV.z) < 0.003) DTV.z = want;
    DTV.lift = 0; if (!R3.on()) return old.call(this, ctx);
    const Z = DTV.z, vw = W / Z, vh = H / Z, cx = clamp(me.x - vw / 2, Math.min(0, POD.MW - vw), Math.max(0, POD.MW - vw)), cy = clamp(me.y - vh / 2 - 10, -50, POD.MH - vh + 40), v = this.curVisit && this.curVisit();
    for (const n of st.people) if (!n.look || (n.cid && !n.look.skin)) n.look = this.lookFor(n);
    const ppl = st.people.filter(n => n.t === t), extra = [], civ = h => 'hsl(' + Math.round(h) + ',42%,42%)';
    for (const c of st.cos) c.act = c.path && c.path.length ? 'walk' : 'idle';
    if (t === 7) for (const p of st.segPeople || []) extra.push({ x: p.x, y: p.y, ang: p.ang + Math.sin(Game.time * 0.3 + p.i) * 0.6, skin: p.skin, hair: p.hair, id: 's' + p.i, look: p.look3 || (p.look3 = { style: ['short', 'bald', 'curly', 'long'][p.i % 4], bw: 1, bh: 1, hairL: p.hair, skin: [24, 40, p.skin], beard: p.i % 2 }) });
    if (t === 8) extra.push({ x: 700, y: 385, ang: Math.PI / 2, id: 'nurse', look: { style: 'bun', bw: 0.95, bh: 0.98, hairL: 30, skin: [22, 44, 46] }, opt: { civ: '#4aa3a8' } });
    if (t === 9) { extra.push({ x: 700, y: 636, ang: -Math.PI / 2, id: 'pod', skin: 52, opt: { co: true } }); for (const p of st.vroom || []) { const k = p.kid ? 0.68 : 1; extra.push({ x: p.vx, y: p.contact ? p.vy - 2 : 268, ang: Math.PI / 2, act: 'sit', id: 'v' + p.vx, bub: p.bub && p.bub.vis ? p.bub : null, look: { style: ['short', 'bun', 'pony', 'cap', 'grey'][p.vhair % 5], bw: k, bh: k, hairL: p.vhair, skin: [24, 40, p.vskin] }, opt: { civ: civ(p.vhue) } }, { x: p.x, y: p.y, ang: -Math.PI / 2, act: 'sit', id: 'w' + p.x, skin: p.skin, look: p.look, bub: p.bub && !p.bub.vis ? p.bub : null }); }
      if (v && v.vp && (v.state === 'live' || (v.state === 'over' && !v.gone))) { const who = st.outside[v.k], L = this.visLook(who), mv = Math.hypot((v.state === 'over' ? v.door.x : v.seat.x) - v.vp.x, (v.state === 'over' ? v.door.y : v.seat.y) - v.vp.y) > 2; extra.push({ x: v.vp.x, y: v.vp.y - (mv ? 0 : v.kind === 'contact' ? 2 : 32), ang: v.vp.ang, act: mv ? 'walk' : 'sit', walk: v.vp.walk, id: 'vis', look: { style: L.style, bw: 1, bh: 1, hairL: L.hair, skin: L.skin }, opt: { civ: civ(who.hue) } }); } }
    me.look3 = me.look3 && me.look3._id === me.id ? me.look3 : Object.assign(dtDress({}, DT_BY[me.id] || DT_CAST[5]).look, { _id: me.id }); const mate = this.act && this.act.who, T1 = T.doors && T.doors.length ? T.doors : null;
    const seated = v && v.state === 'live' && v.seated && t === 9, mp = { x: me.x, y: me.y, ang: me.ang, walk: me.walk, look: me.look3, pose: me.pose, act: this.sleeping ? 'sleep' : seated ? 'sit' : 'idle', bub: this.myBub };
    if (this.sleeping) { const c = this.myCell(); mp.x = c.bunk[1].x; mp.y = c.bunk[1].y; }
    const fpv = FPV.cam(this), ok = R3.draw(ctx, { fp: fpv, t, F, mine: t === st.cell.t ? st.cell.c : -1, people: ppl, cos: st.cos.filter(c => c.t === t), extra, me: mp, noRing: this.sleeping || fight, focus: mate && !fight ? mate : null, cx, cy, Z, night, hr: ck.m / 60, shut: ph.locked, doors: T1, own: (st.released || st.late || this.sneak) && t === st.cell.t ? this.myCell().door : null, spills: st.mop ? st.mop.spots.filter(s => !s.done && s.t === t) : null, visit: v && v.state === 'called', beams: this.beams3 ? this.beams3(t, night) : [], fx: this.fx3 ? this.fx3(t, night) : null, below: t > 1 && t < 6 ? st.people.filter(n => n.t === 1) : null });
    if (!ok) return old.call(this, ctx); DTV.lift = 24 * Z;
    ctx.save(); const zk = fpv ? 1e-4 : 1; ctx.scale(Z * zk, Z * zk); ctx.translate(-cx, -cy); const K = DTV.K, up = (y, h) => y - h * K, lab = (s, x, y, h, px, c) => txt(ctx, s, x, up(y, h), px || 6.5, c || '#f4ead6', 'center', { outline: true, fixed: true });
    if (!fight) {
      if (t === 1) { lab('COMMISSARY', 140, 12, 54, 7.5, '#fff0d0'); lab('HOT WATER', 1250, 12, 50); lab('PHONES', 130, 744, 46); lab(st.released ? 'OUT' : 'SALLY PORT', 34, 390, 60, 6, st.released ? Look_E() : '#f4ead6'); lab('VISITS', 26, 560, 54, 6); lab('GYM', 1240, 744, 12, 7, ph.rec ? Look_E() : '#d8d0c0'); lab('CO DESK', 140, 350, 4, 6); lab('CHOW', 1075, 400, 4, 6); if (!this.tabOneOff) lab('TABLE ONE', 470, 340, 17, 5); }
      if (t <= 5) for (const o of T.objs) if (o.type === 'up' || o.type === 'down') lab(o.type === 'up' ? 'UP' : 'DOWN', o.x, o.y + 30, 2, 7.5, '#ffd98a'); else if (o.type === 'vent' && podN(st.inv, 'spoon')) lab('LOOSE VENT', 40, 380, 40, 6, Look_E());
      if (t === 6) { const g = st.gymScore || [0, 0]; lab(g[0] + ' - ' + g[1], 700, 2, 43, 11, '#ff9a4a'); lab('DAYROOM', 700, 744, 8); } if (t === 7) lab('REC CAGE', 1220, 252, 48); if (t === 8) { lab('NURSE', 700, 350, 44); lab('INFIRMARY', 700, 2, 44, 9); }
      if (t === 9) { lab('NO PHYSICAL CONTACT  ·  30 MINUTES  ·  KEEP THE PHONE AT YOUR EAR', 530, 336, 58, 6.5); lab('CONTACT VISITS', 1200, 76, 8, 8); lab('TO THE POD', 60, 744, 8); if (v && v.state === 'live' && !v.seated) { const b = Math.sin(Game.time * 5) * 3; ctx.strokeStyle = '#ffc94a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(v.mine.x, v.mine.y, 18 + b, 0, TAU); ctx.stroke(); } if (v && v.vp) txt(ctx, st.outside[v.k].name, v.vp.x, v.vp.y - 36, 7, G.white, 'center'); for (const p of st.vroom || []) if (p.bub) UI.bubble(ctx, p.bub.text, p.bub.vis ? p.vx : p.x, (p.bub.vis ? p.vy : p.y) - 34, 1); }
      if (t === 1 && v && v.state === 'called') { const b = Math.sin(Game.time * 5) * 3; ctx.fillStyle = '#ffc94a'; ctx.beginPath(); ctx.arc(40 + b, 548, 7, 0, TAU); ctx.fill(); txt(ctx, '!', 40 + b, 551.5, 9, '#1a1a1a', 'center', { outline: false }); }
      if (st.search && st.search.phase === 'toss' && st.search.cell.t === t) { const c = st.search.cell; lab('SEARCH', c.dx, c.top ? 60 : 700, 30, 9, '#ff7a66'); }
      for (const n of ppl) if (n.met && n.act !== 'sleep' && Math.hypot(n.x - me.x, n.y - me.y) < 190) txt(ctx, n.name, n.x, n.y - 35 * num(n.look.bh, 1) - (n.bub ? 14 : 0), 6.5, num(n.anger) >= 2 ? '#ff9a88' : 'rgba(244,240,232,0.92)', 'center', { normal: true });
      if (!this.sleeping) txt(ctx, me.name, me.x, me.y - 37 * num(me.look3.bh, 1), 7, Look_E(), 'center');
    }
    if (this.sleeping) { const c = this.myCell(); txt(ctx, 'z z z', c.bunk[1].x - 8, c.bunk[1].y - 22 - 3 * Math.sin(tm * 3), 9, G.white, 'left'); }
    for (const f of this.fl) if (f.t === t) { ctx.globalAlpha = clamp(1.6 - f.a, 0, 1); txt(ctx, f.text, f.x, f.y - 12 - f.a * 20, 8, G.white, 'center'); ctx.globalAlpha = 1; }
    ctx.restore();
    if (!fpv) { const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 1.02); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(4,5,10,' + (night ? 0.62 : 0.42) + ')'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); }
    if (this.fade > 0) { ctx.fillStyle = grey(0, this.fade); ctx.fillRect(0, 0, W, H); }
    if (fpv) FPV.overlay(ctx, this);
    this.hud(ctx, st, ph, ck);
  };
})();

/* Sharper picture: the 3D bloom pass only smears an already lit scene, so it stays off while the 3D art is on. */
(() => { const b = Look.bloom; Look.bloom = function (ctx) { if (R3.on && R3.on()) return; return b.apply(this, arguments); }; })();
