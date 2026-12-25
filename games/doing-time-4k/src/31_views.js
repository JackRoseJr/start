/* ==========================================================================
   DOINGTIME 4K - WHERE THE CAMERAS STAND        Produced by Jack Orville Rose Jr
   ========================================================================== */
/* where the cameras stand now that there are walls to respect */
(() => {
  const place0 = FPV.place; FPV_VIEWS.find(v => v[0] === 'chase')[1] = 'Third person';
  FPV.place = function (id, me, t) {
    if (Game.scene && Game.scene.cam3) { const c3 = Game.scene.cam3(); if (c3) return Object.assign({ t, yaw: this.yaw, hide: false }, c3); } if (id === 'fight') return DTFight.cam(this);
    const v = place0.call(this, id, me, t), Y = this.yaw, P = this.pitch, c = Math.cos(Y), s = Math.sin(Y), cp = Math.cos(P), sp = Math.sin(P), X = me.x, Z = me.y + (id === 'first' || id === 'fish' ? 0 : 7), dt = Math.min(0.1, Game.rdt || 0.016), sc = Game.scene, shut = sc && sc.phase && sc.phase().locked, run = Input.dev.main.held.sprint ? 1 : 0;
    const at = (p, l, fov, o) => Object.assign({ p, l, fov, yaw: Y, hide: false }, o); let o = null;
    if (id === 'first' || id === 'fish') { const bob = Math.sin(num(me.walk)) * (Math.abs(num(Input.dev.main.mx)) + Math.abs(num(Input.dev.main.my)) > 0.1 && !Save.s.reduce ? 0.55 : 0); o = at([X, 38.6 + bob, Z], [X + c * cp * 10, 38.6 + bob + sp * 10, Z + s * cp * 10], id === 'fish' ? 118 : 70, { hide: true }); }
    else if (id === 'rat') { v.p[1] = 6; o = v; }
    else {
      const orb = { chase: [80, 9, 36, 54], far: [135, 0, 34, 54], shr: [50, 14, 37, 58], shl: [50, -14, 37, 58], hero: [66, 8, 22, 62], front: [-66, 0, 34, 52], dutch: [84, 9, 36, 58] }[id];
      if (orb) { const [r, side, hy, fov] = orb, e = clamp((id === 'far' ? 0.24 : id === 'hero' ? -0.16 : 0.16) - P, -0.32, 1.1), ce = Math.cos(e), se = Math.sin(e), hd = [X - s * side, hy, Z + c * side], full = [hd[0] - c * ce * r, hy + se * Math.abs(r), hd[2] - s * ce * r], hk = RX.clip(t, [X, 0, Z], hd, shut); hd[0] = lerp(X, hd[0], hk); hd[2] = lerp(Z, hd[2], hk); const k = RX.clip(t, hd, full, shut); RX.dist = RX.dist == null || this._id !== id ? k : k < RX.dist ? lerp(RX.dist, k, Math.min(1, dt * 22)) : lerp(RX.dist, k, Math.min(1, dt * 3)); this._id = id; const q = RX.dist, p = [lerp(hd[0], full[0], q), clamp(lerp(hd[1], full[1], q) + (1 - q) * (t >= 6 ? 34 : 17), 4, t === 10 ? 400 : t === 6 ? 180 : 57), lerp(hd[2], full[2], q)]; o = at(p, [hd[0] + c * 40, hy - se * 26 * (id === 'far' ? 1.2 : 1) + 1, hd[2] + s * 40], fov + run * 4, { hide: Math.abs(r) * q < 27, roll: id === 'dutch' ? 0.22 : 0 }); if (id === 'front') { o.l = [X, 32, Z]; o.yaw = Y + Math.PI; } }
      else if (id === 'sec') { const q = t === 10 ? [me.x < 700 ? 1330 : 70, 150, 90] : t === 6 ? [me.x < 700 ? 1380 : 20, 110, 20] : [me.x < 700 ? 1385 : 14, 55, 140]; o = Object.assign(v, { p: q, l: [X, 18, Z], fov: 58 }); }
      else if (id === 'door') { o = Object.assign(v, { p: [16, 44, 380] }); }
      else { o = v; o.roof = false; }
    }
    o.t = t; if (o.yaw == null) o.yaw = Y; return o;
  };
  FPV.usable = function (sc) { sc = sc || Game.scene; return !!(sc && sc.st && sc.st.me && sc instanceof PodScene && R3.on() && !sc.sleeping); };
})();
