/* ==========================================================================
   DRAWING IT - one pass for every camera that stands in the world, and where
   those cameras stand.        Produced by Jack Orville Rose Jr
   ========================================================================== */
const IN_VIEW = /^(first|fish|rat|chase|shr|shl|hero|front|dutch|door|sec|fight|sneak)$/;
(() => {
  const draw0 = R3.draw, init0 = R3.init, C3 = s => new THREE.Color(s);
  R3.init = function () { const was = !!this.r, ok = init0.call(this); if (ok && !was) RX.boot(); return ok; };
  R3.draw = function (ctx, o) {
    if (!this.init()) return false; const u = RX.u;
    if (!o.fp) { u.rxK.value.setRGB(0, 0, 0); u.rxAmb.value.setRGB(0, 0, 0); u.rxN.value = 0; this.sc.fog.density = 0; this.sc.environment = this.env; for (const p of this.pts) p.visible = true; const T = this.tier(o.t, o.F, o.mine); if (T.hi) T.hi.visible = false; if (T.sky) Sky3.set(T, o, true); if (RX.beamG) RX.beamG.visible = false; return draw0.call(this, ctx, o); }
    const f = o.fp; RX.pace(); const q0 = this.q(), q = q0 === 'high' && RX.sc < 0.72 ? 'medium' : q0, k0 = Render.S * RX.sc * (q === 'low' ? 0.6 : q0 === 'medium' ? 0.85 : 1), S = Math.min(k0, (q === 'high' ? 2560 : 1920) / W), w = Math.max(2, Math.round(W * S)), h = Math.max(2, Math.round(H * S)), sc = this.sc, F = o.F, tm = Game.time, r = this.r, t = o.t, yard = t === 10, night = !!o.night, roof = !yard && f.roof !== false; this.size(w, h); RX.targets(w, h, q);
    const T = this.tier(t, F, o.mine); if (this.cur !== T) { if (this.cur) sc.remove(this.cur.g); sc.add(T.g); this.cur = T; this.doorK = []; } if (!T.hi && !yard) HI.build(T, t, F, o.mine); if (T.hi) T.hi.visible = roof;
    // ---- light
    const fx = o.fx || {}, base = (t > 5 ? 1.12 : 1) * ({ county: 1, riverside: 0.82, northgate: 1.15, armoury: 0.68, harbour: 0.9 }[F.id] || 1), lamp = C3('rgb(' + F.lamp + ')').lerp(C3('#fff4e6'), 0.5), alarm = num(fx.alarm), flick = (F.id === 'riverside' || F.id === 'armoury') && !Save.s.reduce ? (Math.sin(tm * 13) * Math.sin(tm * 3.1) > 0.86 ? 0.72 : 1) : 1, dark = fx.dark == null ? (night ? 1 : 0) : fx.dark, mx = o.me ? o.me.x : 700, my = o.me ? o.me.y : 380;
    u.rxLamp.value = RX.bake(T, t); u.rxOpen.value = t > 5 ? 1 : 0; for (const p of this.pts) { p.visible = false; } if (this.fpl) this.fpl.visible = false; if (this.ceil) this.ceil.visible = false;
    const L = lerp(2.05 * base, yard ? 0.75 : 0.25, dark) * flick; u.rxK.value.copy(lamp).lerp(C3(yard ? '#ffd9a0' : '#7f9cff'), yard ? 0 : dark * 0.7).multiplyScalar(yard && !dark ? 0 : L); if (alarm) { const p = 0.5 + 0.5 * Math.sin(tm * 6); u.rxK.value.r += alarm * p * 0.7; }
    const amb = lerp(0.14 * base, 0.05, dark); u.rxAmb.value.setRGB(amb * lerp(1, 0.55, dark), amb * lerp(1, 0.75, dark), amb * lerp(1.06, 1.7, dark)); this.hemi.intensity = yard ? 0 : lerp(0.32, 0.05, dark); this.hemi.color.set(dark > 0.5 ? '#6a80c8' : '#fff4e4'); this.hemi.groundColor.set(dark > 0.5 ? '#0c0e18' : '#7a6e60');
    let env = lerp(0.6, 0.85, dark), ex = 1.02, fogC = C3(dark > 0.5 ? '#0b1020' : '#b0aca2').multiplyScalar(dark > 0.5 ? 0.6 : 0.42), fogD = 0.00042; const sun = this.sun;
    if (yard) { const y = Sky3.set(T, o, false, dark); env = y.env; ex = y.ex; fogC = y.fog; fogD = y.fd; sun.intensity = y.si; sun.color.copy(y.sc); sun.position.set(mx + y.d.x * 700, Math.max(90, y.d.y * 700), my + y.d.z * 700); this.hemi.intensity = y.hi; this.hemi.color.copy(y.hc); this.hemi.groundColor.set(dark > 0.5 ? '#0a0c12' : '#7a6a48'); }
    else { sun.intensity = lerp(0.42, 0.12, dark) * base; sun.color.copy(lamp).lerp(C3('#8aa4ff'), dark * 0.8); sun.position.set(mx + 70, 520, my + 90); T.mLamp.color.copy(lamp).multiplyScalar(lerp(1.5, 0.16, dark) * flick * (0.6 + 0.4 * base)); const sk = Sky3.glass(o.hr, dark); T.mSky.color.copy(sk); if (T.shaft) { T.shaft.color.copy(sk); T.shaft.opacity = lerp(0.075, 0.05, dark) * (o.hr > 6.5 && o.hr < 20 || dark ? 1 : 0.2); } if (T.pend) { T.pend.color.copy(lamp); T.pend.opacity = lerp(0.075, 0.012, dark); } }
    sun.target.position.set(mx, 0, my); sun.castShadow = q !== 'low'; const sh = sun.shadow.camera, e2 = yard ? 560 : 360; if (sh.right !== e2 || sh.top !== e2) { sh.left = sh.bottom = -e2; sh.right = sh.top = e2; sh.near = 50; sh.far = 1900; sh.updateProjectionMatrix(); } sun.shadow.radius = yard ? 2 : 5;
    sc.fog.color.copy(fogC); sc.fog.density = fogD * num(fx.fog, 1); this.mat.glow.color.setScalar(1.25);
    // ---- beams
    const bm = o.beams || []; u.rxN.value = Math.min(8, bm.length); bm.slice(0, 8).forEach((b, i) => { u.rxP.value[i].set(b.p[0], b.p[1], b.p[2], b.r); const v = new THREE.Vector3(b.d[0], b.d[1], b.d[2]).normalize(); u.rxD.value[i].set(v.x, v.y, v.z, Math.cos(b.a)); u.rxC.value[i].set(...b.c); }); RX.beams(bm, q);
    // ---- doors
    if (o.doors) { const m = new THREE.Matrix4(); o.doors.forEach((d, i) => { const shut = o.shut && !(o.own === d), k = this.doorK[i] == null ? (shut ? 0 : 1) : this.doorK[i]; this.doorK[i] = k + ((shut ? 0 : 1) - k) * Math.min(1, (Game.rdt || 0.016) * 5); m.makeTranslation(d.x + 22 + this.doorK[i] * 41, 0, d.y + (d.y < 380 ? 2 : 6)); this.doors.setMatrixAt(i, m); }); this.doors.count = o.doors.length; this.doors.instanceMatrix.needsUpdate = true; } else this.doors.count = 0;
    this.ring.visible = false; this.ring2.visible = !!o.focus; if (o.focus) { this.ring2.position.set(o.focus.x, 0.8, o.focus.y + 6); this.ring2.rotation.z = tm * 1.2; } this.puddles.forEach((p, i) => { const s = o.spills && o.spills[i]; p.visible = !!s; if (s) p.position.set(s.x, 0.6, s.y); }); if (T.live) T.live(o, tm);
    // ---- people
    const C = this.crowd; C.begin(); const sk = num(f.skip); for (const n of o.people) if (!sk || n === f.keep || Math.hypot(n.x - f.p[0], n.y + 7 - f.p[2]) > sk) C.person(n, F, n.opt || {}); for (const n of o.cos || []) C.person(n, F, { co: true }); for (const n of o.extra || []) C.person(n, F, n.opt || {}); if (o.me && !f.hide) C.person(o.me, F, { me: true }); if (o.below && q !== 'low') for (const n of o.below) if (n.x > 290 && n.x < 1150 && n.y > 130 && n.y < 560) C.person(n, F, { y: T.drop, dim: 0.5 }); C.end();
    // ---- camera
    if (!this.fcam) { this.fcam = new THREE.PerspectiveCamera(74, 1, 1.2, 6000); } const c = this.fcam; c.near = 1.6; c.far = 6000; c.aspect = w / h; c.fov = f.fov || 74; c.up.set(0, 1, 0); const j = Save.s.reduce ? 0 : RX.shake; RX.shake = Math.max(0, RX.shake - (Game.rdt || 0.016) * 3.4); const jx = Math.sin(tm * 71) * j * 1.6, jy = Math.sin(tm * 83 + 1) * j * 1.3; c.position.set(f.p[0] + jx, f.p[1] + jy, f.p[2]); c.lookAt(f.l[0] + jx * 1.6, f.l[1] - jy, f.l[2]); if (f.roll) c.rotateZ(f.roll); c.updateProjectionMatrix(); c.updateMatrixWorld();
    sc.environment = this.env; sc.environmentIntensity = 0.3; if (q !== 'low') { const e = RX.room(T, t, dark > 0.5); sc.environment = e; sc.environmentIntensity = env; } this.r.setClearColor(fogC, 1); r.setScissorTest(false); r.setViewport(0, 0, w, h);
    r.setRenderTarget(RX.rt); r.clear(); r.render(sc, c); r.setRenderTarget(null); RX.finish(c, w, h, q, { ex: ex * num(fx.ex, 1), red: num(fx.red), desat: num(fx.desat) + (F.id === 'armoury' ? 0.12 : 0) + dark * 0.12, bloom: yard && !dark ? 0.22 : lerp(0.34, 0.7, dark), gain: dark > 0.5 ? [0.94, 0.99, 1.1] : F.id === 'northgate' ? [0.98, 1, 1.05] : [1.04, 1, 0.94] }); this.fcamOn = true;
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(r.domElement, 0, 0, w, h, 0, 0, W, H); return true;
  };
  /* keep it moving: when frames run long, draw fewer pixels; when there is room, give them back */
  RX.sc = 1; RX.pt = 0; RX.pn = 0; RX.pace = function () { const n = performance.now(), d = n - num(this.pl, n); this.pl = n; if (d <= 0 || d > 500) return; this.pt += d; if (++this.pn < 70 && this.pt < 2600) return; const a = this.pt / this.pn; this.pt = this.pn = 0; if (a > 23 && this.sc > 0.5) { this.sc = Math.max(0.5, this.sc * 0.86); this.hold = 8; } else if (a < 17.6 && this.sc < 1 && --this.hold <= 0) { this.sc = Math.min(1, this.sc * 1.08); this.hold = 6; } };
  // the cones you can see in the air
  RX.beams = function (list, q) {
    if (!this.beamG) { this.beamG = new THREE.Group(); R3.sc.add(this.beamG); this.beamM = []; const g = new THREE.ConeGeometry(1, 1, 36, 1, true); g.translate(0, -0.5, 0); g.rotateX(-Math.PI / 2); for (let i = 0; i < 8; i++) { const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false, uniforms: { c: { value: new THREE.Vector3() } }, vertexShader: 'varying float z, e; void main(){ z = position.z; vec4 p = modelViewMatrix * vec4(position, 1.); vec3 n0 = normalMatrix * vec3(position.xy, 0.), n = n0 / max(length(n0), 1e-6); e = abs(dot(n, p.xyz / max(length(p.xyz), .01))); gl_Position = projectionMatrix * p; }', fragmentShader: 'varying float z, e; uniform vec3 c; void main(){ float l = clamp(abs(z), 0., 1.); gl_FragColor = vec4(c * pow(max(1. - l, .0001), 1.6) * e * e * (.35 + .65 * smoothstep(0., .05, l)), 1.); }' }); const q2 = new THREE.Mesh(g, m); q2.frustumCulled = false; q2.renderOrder = 9; this.beamG.add(q2); this.beamM.push(q2); } }
    this.beamG.visible = true; this.beamM.forEach((m, i) => { const b = list[i]; m.visible = !!b && !b.novol; if (!b) return; m.position.set(...b.p); m.lookAt(b.p[0] + b.d[0], b.p[1] + b.d[1], b.p[2] + b.d[2]); const R = b.r * 0.82, s = Math.tan(b.a * 0.8) * R; m.scale.set(s, s, R); m.material.uniforms.c.value.set(...b.c).multiplyScalar(num(b.v, 0.16)); }); void q;
  };
})();
/* the sky: colour, sun and exposure for the hour */
const Sky3 = {
  keys: [[0, '#070b1c', '#141c38', '#000000'], [5.6, '#141c40', '#3a3550', '#201020'], [6.6, '#4a6ab0', '#ffb070', '#ff9040'], [8.5, '#3f7fd0', '#c8dcec', '#fff0d0'], [13, '#2f74d0', '#bcd8ee', '#fff6e4'], [17, '#3f78c8', '#f0d4ac', '#ffdca0'], [19, '#46508c', '#ff9450', '#ff7a30'], [20.4, '#161c42', '#5a3a58', '#301830'], [21.5, '#070b1c', '#141c38', '#000000'], [24, '#070b1c', '#141c38', '#000000']],
  at(h) { const K = this.keys; let i = 0; while (i < K.length - 2 && K[i + 1][0] <= h) i++; const a = K[i], b = K[i + 1], k = clamp((h - a[0]) / (b[0] - a[0]), 0, 1); return [1, 2, 3].map(j => new THREE.Color(a[j]).lerp(new THREE.Color(b[j]), k)); },
  glass(h, dark) { const [a, b] = this.at(dark > 0.5 ? 23 : h); return a.clone().lerp(b, 0.6).multiplyScalar(dark > 0.5 ? 1.1 : 1.5); },
  set(T, o, flat, dk) {
    const dark = dk == null ? (o.night ? 1 : 0) : dk, h = dark > 0.5 ? 0 : o.hr, [a, b, sc] = this.at(h), k = (h - 6.2) / 13.6, el = Math.sin(clamp(k, 0.03, 0.97) * Math.PI), nt = dark > 0.5 ? 1 : 0, d = nt ? new THREE.Vector3(-0.45, 0.62, -0.75).normalize() : new THREE.Vector3(Math.cos(clamp(k, 0, 1) * Math.PI) * 0.95, Math.max(0.12, el * 0.85), -0.55).normalize(), u = T.sky.uniforms;
    u.a.value.copy(a); u.b.value.copy(b); u.sd.value.copy(d); u.sc.value.copy(nt ? new THREE.Color('#9fb4e8') : sc); u.tm.value = Game.time; u.nt.value = nt; T.hill.color.copy(b).lerp(a, 0.45).multiplyScalar(nt ? 0.7 : 0.62); T.mLamp.color.set(nt ? '#ffe2b0' : '#8a8f94').multiplyScalar(nt ? 3 : 0.9); T.mWin.color.set(nt ? '#6a5430' : '#7f95aa').multiplyScalar(nt ? 0.8 : 0.9); T.mTown.color.set(nt || h > 18.6 ? '#ffc070' : '#59636c').multiplyScalar(nt || h > 18.6 ? 1.5 : 0.8); void flat;
    return { d, si: nt ? 0.5 : 3.1 * clamp(el * 1.6, 0.2, 1), sc: nt ? new THREE.Color('#9db4ff') : sc.clone().lerp(new THREE.Color('#fff'), 0.35), hi: nt ? 0.3 : 0.95, hc: a.clone().lerp(b, 0.5).lerp(new THREE.Color('#fff'), nt ? 0 : 0.2), env: nt ? 0.45 : 0.5, ex: nt ? 1.15 : 0.82, fog: b.clone().multiplyScalar(nt ? 1 : 0.85), fd: nt ? 0.0004 : 0.00022 };
  }
};
/* where the cameras stand now that there are walls to respect */
(() => {
  const place0 = FPV.place; FPV_VIEWS.find(v => v[0] === 'chase')[1] = 'Third person';
  FPV.place = function (id, me, t) {
    if (Game.scene && Game.scene.cam3) { const c3 = Game.scene.cam3(); if (c3) return Object.assign({ t, yaw: this.yaw, hide: false }, c3); } if (id === 'fight') return DTFight.cam(this);
    const v = place0.call(this, id, me, t), Y = this.yaw, P = this.pitch, c = Math.cos(Y), s = Math.sin(Y), cp = Math.cos(P), sp = Math.sin(P), X = me.x, Z = me.y + (id === 'first' || id === 'fish' ? 0 : 7), dt = Math.min(0.1, Game.rdt || 0.016), sc = Game.scene, shut = sc && sc.phase && sc.phase().locked, run = Input.dev.main.held.sprint ? 1 : 0;
    const at = (p, l, fov, o) => Object.assign({ p, l, fov, yaw: Y, hide: false }, o); let o = null;
    if (id === 'first' || id === 'fish') { const bob = Math.sin(num(me.walk)) * (Math.abs(num(Input.dev.main.mx)) + Math.abs(num(Input.dev.main.my)) > 0.1 && !Save.s.reduce ? 0.55 : 0); o = at([X, 36 + bob, Z], [X + c * cp * 10, 36 + bob + sp * 10, Z + s * cp * 10], id === 'fish' ? 118 : 72, { hide: true }); }
    else if (id === 'rat') { v.p[1] = 6; o = v; }
    else {
      const orb = { chase: [84, 9, 36, 60], far: [175, 0, 34, 54], shr: [50, 14, 37, 62], shl: [50, -14, 37, 62], hero: [66, 8, 22, 66], front: [-66, 0, 34, 56], dutch: [84, 9, 36, 62] }[id];
      if (orb) { const [r, side, hy, fov] = orb, e = clamp((id === 'far' ? 0.42 : id === 'hero' ? -0.16 : 0.2) - P, -0.32, 1.1), ce = Math.cos(e), se = Math.sin(e), hd = [X - s * side, hy, Z + c * side], full = [hd[0] - c * ce * r, hy + se * Math.abs(r), hd[2] - s * ce * r], hk = RX.clip(t, [X, 0, Z], hd, shut); hd[0] = lerp(X, hd[0], hk); hd[2] = lerp(Z, hd[2], hk); const k = RX.clip(t, hd, full, shut); RX.dist = RX.dist == null || this._id !== id ? k : k < RX.dist ? lerp(RX.dist, k, Math.min(1, dt * 22)) : lerp(RX.dist, k, Math.min(1, dt * 3)); this._id = id; const q = RX.dist, p = [lerp(hd[0], full[0], q), clamp(lerp(hd[1], full[1], q) + (1 - q) * (t >= 6 ? 34 : 17), 4, t === 10 ? 400 : t === 6 ? 180 : id === 'far' ? 400 : 57), lerp(hd[2], full[2], q)]; o = at(p, [hd[0] + c * 40, hy - se * 26 * (id === 'far' ? 1.6 : 1) + 1, hd[2] + s * 40], fov + run * 4, { hide: Math.abs(r) * q < 27, roll: id === 'dutch' ? 0.22 : 0 }); if (id === 'front') { o.l = [X, 32, Z]; o.yaw = Y + Math.PI; } if (id === 'far') o.roof = t === 10; }
      else if (id === 'sec') { const q = t === 10 ? [me.x < 700 ? 1330 : 70, 150, 90] : t === 6 ? [me.x < 700 ? 1380 : 20, 110, 20] : [me.x < 700 ? 1385 : 14, 55, 140]; o = Object.assign(v, { p: q, l: [X, 18, Z], fov: 58 }); }
      else if (id === 'door') { o = Object.assign(v, { p: [16, 44, 380] }); }
      else { o = v; o.roof = false; }
    }
    o.t = t; if (o.yaw == null) o.yaw = Y; return o;
  };
  FPV.usable = function (sc) { sc = sc || Game.scene; return !!(sc && sc.st && sc.st.me && sc instanceof PodScene && R3.on() && !sc.sleeping); };
})();
