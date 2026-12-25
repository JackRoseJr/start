/* ==========================================================================
   FIRST PERSON - walk the jail with your own eyes. V toggles it (Select on a pad).
   V cycles 22 views (Shift+V back, Select on a pad). In every view W/S walk where the camera looks, A/D strafe. Look with the mouse (click to capture it),
   the right stick, a touch drag on the right half of the screen, or , and . keys.
   Produced by Jack Orville Rose Jr
   ========================================================================== */
const FPV_VIEWS = [
  ['top', 'Top-down'], ['first', 'First person'], ['chase', 'Behind you'], ['far', 'Behind you, far back'], ['shr', 'Over the right shoulder'], ['shl', 'Over the left shoulder'],
  ['plan', 'Straight down'], ['iso', 'High angle'], ['hero', 'Hero angle, low behind'], ['side', 'Side on'], ['front', 'In front of you'], ['sec', 'Security camera'],
  ['orbit', 'Slow orbit'], ['bird', "Bird's eye"], ['fish', 'Fisheye first person'], ['tele', 'Long lens'], ['dutch', 'Tilted chase'], ['rat', 'Floor level'],
  ['giant', 'Giant'], ['door', 'Doorway camera'], ['free', 'Free orbit (mouse)'], ['retro', 'Flat side-scroller']
];
const FPV = {
  yaw: -Math.PI / 2, pitch: 0, last: null, active: false, padSel: false,
  id() { const v = Save.s.dtView || 'chase'; if (DTF.on) return v === 'top' ? 'top' : 'fight'; const sc = typeof Game !== 'undefined' && Game.scene; return sc && sc.sneak && !/^(first|chase|far|shr|shl|hero|free)$/.test(v) ? 'chase' : v; },
  idx() { const i = FPV_VIEWS.findIndex(v => v[0] === this.id()); return i < 0 ? 0 : i; },
  want() { return this.id() !== 'top'; },
  usable(sc) { sc = sc || Game.scene; return !!(sc && sc.st && sc.st.me && sc instanceof PodScene && R3.on() && !DTF.on && !sc.sleeping && !(sc.curVisit && sc.curVisit() && sc.curVisit().state === 'live' && sc.curVisit().seated)); },
  on() { return this.want() && this.usable(); },
  /* where the camera stands for each view. Walking goes the way the camera looks (my). */
  place(id, me, t) {
    const x = me.x, y = me.y, Y = this.yaw, P = this.pitch, c = Math.cos(Y), s = Math.sin(Y), cp = Math.cos(P), sp = Math.sin(P), tm = Game.time, bob = Math.sin((me.walk || 0)) * (Input.dev.main && (Input.dev.main.mx || Input.dev.main.my) ? 0.7 : 0.15);
    const at = (p, l, o) => Object.assign({ p, l, fov: 62, yaw: Y, hide: false, ceil: false }, o);
    const fp = (h, fov, o) => at([x, h + bob, y], [x + c * cp, h + bob + sp, y + s * cp], Object.assign({ fov, hide: true, ceil: true }, o));
    switch (id) {
      case 'first': return fp(31, 74);
      case 'fish': return fp(31, 120);
      case 'rat': return fp(7, 80);
      case 'giant': return at([x, 80, y], [x + c * 60, 30 + 80 * sp, y + s * 60], { fov: 70, hide: true });
      case 'chase': return at([x - c * 70, 48, y - s * 70], [x + c * 30, 24 + P * 40, y + s * 30], { fov: 62 });
      case 'far': return at([x - c * 150, 110, y - s * 150], [x, 22, y], { fov: 55 });
      case 'shr': return at([x - c * 46 - s * 14, 42, y - s * 46 + c * 14], [x + c * 90 - s * 10, 30, y + s * 90 + c * 10], { fov: 66 });
      case 'shl': return at([x - c * 46 + s * 14, 42, y - s * 46 - c * 14], [x + c * 90 + s * 10, 30, y + s * 90 - c * 10], { fov: 66 });
      case 'plan': return at([x, 440, y + 50], [x, 0, y], { fov: 50, yaw: -Math.PI / 2 });
      case 'iso': return at([x, 300, y + 300], [x, 10, y], { fov: 45, yaw: -Math.PI / 2 });
      case 'hero': return at([x - c * 60, 14, y - s * 60], [x + c * 40, 36, y + s * 40], { fov: 70 });
      case 'side': return at([x, 40, y + 190], [x, 30, y], { fov: 50, yaw: -Math.PI / 2 });
      case 'front': return at([x + c * 62, 34, y + s * 62], [x, 32, y], { fov: 60, yaw: Y + Math.PI });
      case 'sec': return at([x < 700 ? 1330 : 70, 104, 36], [x, 18, y], { fov: 62, yaw: -Math.PI / 2, rec: 'CAM 0' + (1 + (t % 5)) });
      case 'orbit': { const a = tm * 0.3; return at([x + Math.cos(a) * 150, 92, y + Math.sin(a) * 150], [x, 22, y], { fov: 58, yaw: a + Math.PI }); }
      case 'bird': return at([x, 520, y + 260], [x, 0, y], { fov: 60, yaw: -Math.PI / 2 });
      case 'tele': return at([x - c * 380, 60, y - s * 380], [x, 26, y], { fov: 22 });
      case 'dutch': return at([x - c * 70, 48, y - s * 70], [x + c * 30, 24, y + s * 30], { fov: 66, roll: 0.3 });
      case 'door': return at([40, 56, 380], [x, 22, y], { fov: 70, yaw: -Math.PI / 2 });
      case 'free': { const e = 0.35 + P, r = 130; return at([x - c * Math.cos(e) * r, 24 + Math.sin(e) * r, y - s * Math.cos(e) * r], [x, 24, y], { fov: 60 }); }
      case 'retro': return at([x, 34, y + 230], [x, 34, y], { fov: 38, yaw: -Math.PI / 2 });
    }
    return fp(31, 74);
  },
  cam(sc) {
    if (!this.on()) { this.last = null; this.active = false; return null; } const me = sc.st.me, t = me.t;
    if (!this.active) { this.active = true; this.yaw = num(me.ang, -Math.PI / 2); this.pitch = 0; }
    const v = this.place(this.id(), me, t); v.t = t; v.lp = [me.x, 70, me.y]; v.my = v.yaw; this.last = v; return v;
  },
  cycle(dir) {
    const n = FPV_VIEWS.length, i = (this.idx() + (dir || 1) + n) % n; Save.s.dtView = FPV_VIEWS[i][0]; this.active = false; Save.write();
    if (!this.want() && document.pointerLockElement) document.exitPointerLock();
    Game.note('View ' + (i + 1) + '/' + n + ': ' + FPV_VIEWS[i][1], 3.5);
  },
  /* names and speech over the people you are looking at */
  overlay(ctx, sc) {
    const f = this.last, cam = R3.fcam, st = sc.st; if (!f || !cam) return; const v = new THREE.Vector3(), t = st.me.t;
    const pr = (x, y, z) => { v.set(x, z, y).project(cam); return v.z < 1 && v.z > -1 ? [(v.x * 0.5 + 0.5) * W, (-v.y * 0.5 + 0.5) * H] : null; };
    const list = st.people.filter(n => n.t === t && n.act !== 'sleep').concat(st.cos.filter(c => c.t === t)); if (!f.hide) list.push(st.me);
    for (const n of list) { const d = Math.hypot(n.x - f.p[0], n.y - f.p[2]); if ((n !== st.me && d > 420) || (f.hide && d < 8)) continue; const p = pr(n.x, n.y, 44 * num((n.look || n.look3 || {}).bh, 1)); if (!p) continue; ctx.globalAlpha = n === st.me ? 1 : clamp(1.3 - d / 420, 0.25, 1);
      if (n.bub && n.bub.text) UI.bubble(ctx, n.bub.text, p[0], p[1] - 14, 1); else if (n === st.me) txt(ctx, n.name || '', p[0], p[1], 7, Look_E(), 'center'); else if (n.met || n.name) txt(ctx, n.name || '', p[0], p[1], 7, n.co ? '#9ac4ff' : num(n.anger) >= 2 ? '#ff9a88' : 'rgba(244,240,232,0.92)', 'center', { normal: true }); ctx.globalAlpha = 1; }
    if (f.hide) { if (sc.myBub) UI.bubble(ctx, sc.myBub.text, W / 2, H - 120, 1); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(W / 2, H / 2, 3, 0, TAU); ctx.stroke(); }
    if (f.rec) { txt(ctx, f.rec + '   REC', 40, H - 48, 9, '#ff6a5a', 'left'); if (Math.sin(Game.time * 4) > 0) { ctx.fillStyle = '#ff3a2a'; ctx.beginPath(); ctx.arc(28, H - 51, 4, 0, TAU); ctx.fill(); } }
  }
};
(function () {
  // walking goes where you look: the same keys, turned by your heading
  const st0 = Input.state;
  Input.state = function () {
    const o = st0.apply(this, arguments); if (!FPV.on() || (Game.ov.length && !DTF.on) || Game.scene.cook) return o;
    const my = FPV.last ? FPV.last.my : FPV.yaw, f = -o.my, s = o.mx, c = Math.cos(my), n = Math.sin(my); o.mx = f * c - s * n; o.my = f * n + s * c; return o;
  };
  // looking
  const lock = () => { const cv = Input.canvas; if (FPV.on() && !Game.ov.length && !document.pointerLockElement && cv && cv.requestPointerLock && !Input.touch) try { const r = cv.requestPointerLock(); if (r && r.catch) r.catch(() => { }); } catch (e) { } };
  addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') lock(); });
  addEventListener('mousemove', e => { if (document.pointerLockElement && FPV.on() && !Game.ov.length) { FPV.yaw += e.movementX * 0.0026; FPV.pitch = clamp(FPV.pitch - e.movementY * 0.002, -0.7, 0.7); } });
  let tx = null; addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && e.clientX > innerWidth / 2) tx = [e.pointerId, e.clientX, e.clientY]; });
  addEventListener('pointermove', e => { if (tx && e.pointerId === tx[0] && FPV.on() && !Game.ov.length) { FPV.yaw += (e.clientX - tx[1]) * 0.006; FPV.pitch = clamp(FPV.pitch - (e.clientY - tx[2]) * 0.004, -0.7, 0.7); tx[1] = e.clientX; tx[2] = e.clientY; } });
  addEventListener('pointerup', e => { if (tx && e.pointerId === tx[0]) tx = null; });
  addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.metaKey) return; const sc = Game.scene; if (!sc || !(sc instanceof PodScene) || !sc.st || !sc.st.me || Game.ov.length) return; if (e.code === 'KeyV') FPV.cycle(e.shiftKey ? -1 : 1); });
  const P = PodScene.prototype, up = P.update;
  FPV.look = function (sc, dt) {
    if (Game.scene === sc && sc.st && sc.st.me) {
      const on = FPV.on();
      if (!on) { FPV.active = false; if (document.pointerLockElement) document.exitPointerLock(); }
      else {
        if (Game.ov.length && document.pointerLockElement) document.exitPointerLock();
        if (!Game.ov.length) { const k = Input.keys; if (k.Comma) FPV.yaw -= 2.1 * dt; if (k.Period) FPV.yaw += 2.1 * dt; }
        try { const gp = (navigator.getGamepads && navigator.getGamepads()) || []; for (const p of gp) if (p && p.connected) { const rx = p.axes[2] || 0, ry = p.axes[3] || 0; if (!Game.ov.length) { if (Math.abs(rx) > 0.18) FPV.yaw += rx * 2.6 * dt; if (Math.abs(ry) > 0.18) FPV.pitch = clamp(FPV.pitch - ry * 1.6 * dt, -0.7, 0.7); } } } catch (e) { }
      }
      try { const gp = (navigator.getGamepads && navigator.getGamepads()) || []; let sel = false; for (const p of gp) if (p && p.connected && p.buttons[8] && p.buttons[8].pressed) sel = true; if (sel && !FPV.padSel && !Game.ov.length) FPV.cycle(1); FPV.padSel = sel; } catch (e) { }
    }
  };
  P.update = function (dt) { FPV.look(this, dt); return up.call(this, dt);
  };
})();
