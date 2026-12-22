/* ==========================================================================
   THE JAIL IN 3D - Produced by Jack Orville Rose Jr
   The simulation stays on its flat map; this file draws that map as a lit 3D
   world. The camera is tilted but keeps the floor to scale, so every label,
   arrow and speech bubble the game already places still lands where it should.
   map (x, y) -> world (x, height, y).   One unit is about two inches.
   ========================================================================== */
const DTV = { z: 1.55, lift: 0, want: 0, K: 0.82 };
const DTZ = () => DTV.z, DTL = () => DTV.lift;
const DT_ZOOM = { far: 1.25, normal: 1.55, close: 1.95 };
const R3 = {
  ok: null, r: null, tiers: {}, order: [], tex: {},
  on() { return this.ok !== false && typeof THREE !== 'undefined' && Save.s.dtGfx !== '2d'; },
  q() { return RX.up && this.r ? RX.level().q : 'high'; },
  init() {
    if (this.r) return true; if (this.ok === false) return false;
    try {
      let r = null; for (const q of [{ powerPreference: 'high-performance' }, {}, { antialias: false, precision: 'mediump' }]) { try { r = new THREE.WebGLRenderer(Object.assign({ antialias: false, alpha: true }, q)); break; } catch (e) { /* ask for less */ } } if (!r) throw new Error('no WebGL'); this.r = r;
      r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.12; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.setPixelRatio(1);
      r.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); RX.lose(); }); r.domElement.addEventListener('webglcontextrestored', () => setTimeout(() => RX.regain(), 60));
      const sc = this.sc = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 2600);
      sc.add(this.hemi = new THREE.HemisphereLight('#dfe8ff', '#5a4c3c', 1)); sc.add(this.sun = new THREE.DirectionalLight('#fff0d8', 2)); sc.add(this.sun.target);
      this.sun.castShadow = true; this.sun.shadow.mapSize.set(Save.s.quality === 'high' ? 4096 : 2048, Save.s.quality === 'high' ? 4096 : 2048); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.6; this.sun.shadow.radius = 4;
      this.pts = [0, 1, 2, 3].map(() => { const p = new THREE.PointLight('#fff', 0, 330, 1.6); sc.add(p); return p; });
      this.mkEnv = () => {
      const env = new THREE.Scene(); env.background = new THREE.Color('#3a3f47'); for (const [x, y, z, w, h] of [[0, 8, 0, 9, 5], [8, 3, 0, 3, 6], [-8, 3, 3, 3, 6], [0, 2, 9, 8, 2]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: '#fff', side: THREE.DoubleSide })); p.position.set(x, y, z); p.lookAt(0, 0, 0); env.add(p); }
      const pm = new THREE.PMREMGenerator(r); this.env = pm.fromScene(env, 0.05).texture; pm.dispose(); };
      this.mkEnv(); sc.environment = this.env; sc.environmentIntensity = 0.35;
      this.mat = { paint: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 }), metal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.36, metalness: 0.65, envMapIntensity: 2 }), glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), glass: new THREE.MeshStandardMaterial({ color: '#bfe0f2', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.24, depthWrite: false, envMapIntensity: 3 }) };
      this.crowd = BODY3 ? new CrowdP(sc, 250) : new Crowd3(sc, 230); this.dyn = new THREE.Group(); sc.add(this.dyn);
      this.ring = new THREE.Mesh(new THREE.RingGeometry(13, 16, 40), new THREE.MeshBasicMaterial({ color: Look_E(), transparent: true, opacity: 0.9, depthWrite: false })); this.ring.rotation.x = -Math.PI / 2; sc.add(this.ring);
      this.ring2 = new THREE.Mesh(new THREE.RingGeometry(12, 14.5, 4, 1, Math.PI / 4), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8, depthWrite: false })); this.ring2.rotation.x = -Math.PI / 2; sc.add(this.ring2);
      this.puddles = [0, 1, 2, 3, 4].map(() => { const p = new THREE.Mesh(new THREE.CircleGeometry(17, 52), new THREE.MeshStandardMaterial({ color: '#9fc4d8', roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.55, envMapIntensity: 4 })); p.rotation.x = -Math.PI / 2; p.scale.y = 0.66; sc.add(p); return p; });
      const bars = new Build3(); for (let x = -19; x <= 19; x += 6.3) bars.box(x, 22, 0, 2, 44, 2, '#c3c9cf', 'metal'); bars.box(0, 43, 0, 44, 3, 3, '#8b929a', 'metal'); bars.box(0, 22, 0, 44, 4, 2.6, '#7c838b', 'metal'); bars.box(0, 2, 0, 44, 3, 3, '#8b929a', 'metal');
      this.doors = new THREE.InstancedMesh(bars.geo('metal'), this.mat.metal, 10); this.doors.castShadow = true; this.doors.frustumCulled = false; this.doorK = []; sc.add(this.doors);
      // portraits: one person, close up
      const ps = this.ps = new THREE.Scene(); ps.environment = this.env; ps.environmentIntensity = 0.6; this.pcam = new THREE.PerspectiveCamera(26, 1, 1, 400); ps.add(new THREE.HemisphereLight('#e8eeff', '#5a4a3a', 1.5)); const k = new THREE.DirectionalLight('#ffe9cc', 3); k.position.set(60, 70, 50); ps.add(k); const b = new THREE.DirectionalLight('#8fb8ff', 2.4); b.position.set(-60, 50, -50); ps.add(b); this.pcrowd = BODY3 ? new CrowdP(ps, 4) : new Crowd3(ps, 2);
      this.ok = true; return true;
    } catch (e) { console.warn('3D is off:', e); this.ok = false; return false; }
  },
  /* first person: a real perspective camera standing where you stand, with a ceiling over the dayroom */
  fpCam(f, w, h) {
    const sc = this.sc; if (!this.fcam) { this.fcam = new THREE.PerspectiveCamera(74, 1, 1.2, 3200); this.fpl = new THREE.PointLight('#fff1dc', 0, 520, 1.4); sc.add(this.fpl); this.ceil = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshStandardMaterial({ color: '#9a9ca0', emissive: '#34363a', roughness: 0.95, side: THREE.DoubleSide })); this.ceil.rotation.x = Math.PI / 2; this.ceil.position.set(700, 118, 380); sc.add(this.ceil); }
    const c = this.fcam; c.aspect = w / h; c.fov = f.fov || 74; c.up.set(0, 1, 0); c.position.set(f.p[0], f.p[1], f.p[2]); c.lookAt(f.l[0], f.l[1], f.l[2]); if (f.roll) c.rotateZ(f.roll); c.updateProjectionMatrix(); c.updateMatrixWorld();
    this.ceil.visible = !!f.ceil && f.t !== 7; this.fpl.position.set(f.lp[0], f.lp[1], f.lp[2]); this.fpl.intensity = 2600; return c;
  },
  size(w, h) { const r = this.r; if (this.w !== w || this.h !== h) { this.w = w; this.h = h; r.setSize(w, h, false); } },
  /* o: t, F, mine, people, cos, me, extra, cx, cy, Z, night, hr, shut, own, doorsOpen, spills, focus */
  draw(ctx, o) {
    if (!this.init()) return false;
    const q = this.q(), S0 = Render.S * (q === 'low' ? 1 : 1.5), S = Math.min(S0, 2560 / W), w = Math.max(2, Math.round(W * S)), h = Math.max(2, Math.round(H * S)), sc = this.sc, F = o.F, tm = Game.time; this.size(w, h);
    const vw = W / o.Z, vh = H / o.Z, mx = o.cx + vw / 2, my = o.cy + vh / 2, K = DTV.K, L = Math.sqrt(1 + K * K), c = this.cam;
    c.left = -vw / 2; c.right = vw / 2; c.top = vh / 2 / L; c.bottom = -vh / 2 / L; c.position.set(mx, 1000 / L, my + 1000 * K / L); c.up.set(0, 1, 0); c.lookAt(mx, 0, my); c.updateProjectionMatrix();
    const T = this.tier(o.t, F, o.mine); if (this.cur !== T) { if (this.cur) sc.remove(this.cur.g); sc.add(T.g); this.cur = T; this.doorK = []; }
    // ---- light
    const night = o.night, warm = !night && o.hr > 17 ? clamp((o.hr - 17) / 3, 0, 1) : 0, base = { county: 1, riverside: 0.86, northgate: 1.18, armoury: 0.72, harbour: 0.92 }[F.id] || 1, lamp = 'rgb(' + F.lamp + ')';
    this.hemi.intensity = night ? 0.42 : 1.15 * base; this.hemi.color.set(night ? '#5a72b8' : warm > 0.3 ? '#ffe0c0' : '#e6eeff'); this.hemi.groundColor.set(night ? '#161a2a' : '#6a5a48');
    const sa = night ? 0.5 : clamp((o.hr - 13) * 0.11, -0.8, 0.8); this.sun.intensity = night ? 0.5 : (o.t >= 6 ? 1.5 : 2.3) * base * (1 - warm * 0.25); this.sun.color.set(night ? '#8aa4ff' : warm > 0.2 ? '#ffb878' : '#fff0da');
    this.sun.position.set(mx - sa * 420, 520, my + 190); this.sun.target.position.set(mx, 0, my); const sh = this.sun.shadow.camera, ex = vw / 2 + 110; if (sh.right !== ex) { sh.left = -ex; sh.right = ex; sh.top = vh / 2 + 130; sh.bottom = -vh / 2 - 130; sh.near = 50; sh.far = 1300; sh.updateProjectionMatrix(); }
    this.sun.castShadow = q !== 'low'; sc.environmentIntensity = night ? 0.1 : 0.34 * base;
    const near = T.lamps.filter((l, i) => !night || i % 3 === 0).map(l => [Math.hypot(l[0] - mx, l[1] - my), l]).sort((a, b) => a[0] - b[0]);
    this.pts.forEach((p, i) => { const l = near[i]; if (!l || (q === 'low' && i > 1)) { p.intensity = 0; return; } const fl = (F.id === 'riverside' || F.id === 'armoury') && !Save.s.reduce ? 0.86 + 0.14 * Math.sin(tm * 7 + i * 2.3) : 1; p.position.set(l[1][0], 62, l[1][1]); p.color.set(lamp); p.intensity = (night ? 1500 : 760) * fl; });
    // ---- doors that roll
    if (o.doors) { const m = new THREE.Matrix4(); o.doors.forEach((d, i) => { const shut = o.shut && !(o.own === d); const k = this.doorK[i] == null ? (shut ? 0 : 1) : this.doorK[i]; this.doorK[i] = k + ((shut ? 0 : 1) - k) * Math.min(1, (Game.rdt || 0.016) * 5); m.makeTranslation(d.x + 22 + this.doorK[i] * 41, 0, d.y + (d.y < 380 ? 2 : 6)); this.doors.setMatrixAt(i, m); }); this.doors.count = o.doors.length; this.doors.instanceMatrix.needsUpdate = true; } else this.doors.count = 0;
    this.ring.visible = !!o.me && !o.noRing && !(o.fp && o.fp.hide); if (o.me) { this.ring.position.set(o.me.x, 0.7, o.me.y + 6); this.ring.material.color.set(Look_E()); }
    this.ring2.visible = !!o.focus; if (o.focus) { this.ring2.position.set(o.focus.x, 0.8, o.focus.y + 6); this.ring2.rotation.z = tm * 1.2; }
    this.puddles.forEach((p, i) => { const s = o.spills && o.spills[i]; p.visible = !!s; if (s) p.position.set(s.x, 0.6, s.y); });
    if (T.live) T.live(o, tm);
    // ---- people
    const C = this.crowd; C.begin(); const vis = p => p.x > o.cx - 40 && p.x < o.cx + vw + 40 && p.y > o.cy - 30 && p.y < o.cy + vh + 60;
    for (const n of o.people) if (vis(n)) C.person(n, F, {}); for (const n of o.cos || []) if (vis(n)) C.person(n, F, { co: true }); for (const n of o.extra || []) C.person(n, F, n.opt || {}); if (o.me && !(o.fp && o.fp.hide)) C.person(o.me, F, { me: true });
    if (o.below && q !== 'low') for (const n of o.below) if (n.x > 290 && n.x < 1150 && n.y > 130 && n.y < 560) C.person(n, F, { y: T.drop, dim: 0.5 });
    C.end(); this.r.setScissorTest(false); this.r.setViewport(0, 0, w, h); this.r.setClearColor('#07080a', 1); if (this.fpl && !o.fp) { this.fpl.intensity = 0; this.ceil.visible = false; } this.r.render(sc, o.fp ? this.fpCam(o.fp, w, h) : c); this.fcamOn = !!o.fp;
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(this.r.domElement, 0, 0, w, h, 0, 0, W, H); return true;
  },
  portrait(ctx, who, x, y, w, h, o) {
    if (!this.on() || !this.init()) return false; o = o || {}; let S = Render.S * 2; if (!this.w) this.size(Math.round(W * Render.S), Math.round(H * Render.S)); S = Math.min(S, this.w / w, this.h / h); const pw = Math.max(2, Math.round(w * S)), ph = Math.max(2, Math.round(h * S)); RX.dirty = true;
    const r = this.r, full = o.full, c = this.pcam; c.aspect = pw / ph; const hgt = num((dtWhoLook(who).look || {}).bh, 1); c.position.set(full ? 132 : 84, full ? 30 : 40 * hgt, 0); c.lookAt(0, full ? 24 : 36.5 * hgt, 0); c.updateProjectionMatrix();
    this.pcrowd.begin(); this.pcrowd.person(Object.assign({ x: 0, y: -8, ang: o.yaw == null ? Math.sin(Game.time * 0.8) * 0.45 : o.yaw, act: 'idle', id: 'p' + (who.cid || ''), pose: o.pose }, dtWhoLook(who)), o.F || FAC.county, { still: true }); this.pcrowd.end(); const ru = RX.up && RX.u, rs = ru && [ru.rxK.value.clone(), ru.rxAmb.value.clone(), ru.rxN.value]; if (ru) { ru.rxK.value.setRGB(0, 0, 0); ru.rxAmb.value.setRGB(0, 0, 0); ru.rxN.value = 0; }
    r.setScissorTest(true); r.setScissor(0, this.h - ph, pw, ph); r.setViewport(0, this.h - ph, pw, ph); r.setClearColor('#000000', 0); r.clear(); r.render(this.ps, c); r.setScissorTest(false); if (ru) { ru.rxK.value.copy(rs[0]); ru.rxAmb.value.copy(rs[1]); ru.rxN.value = rs[2]; }
    ctx.imageSmoothingQuality = 'high'; ctx.drawImage(r.domElement, 0, 0, pw, ph, x, y, w, h); return true;
  },
  tier(t, F, mine) {
    const lo = this.q() === 'low', k = t + '|' + F.id + '|' + mine + (lo ? 'l' : ''); if (this.tiers[k]) return this.tiers[k];
    const T = buildTier3(t, F, mine, lo); this.tiers[k] = T; this.order.push(k);
    while (this.order.length > 3) { const z = this.tiers[this.order[0]]; if (z === this.cur) { this.order.push(this.order.shift()); continue; } delete this.tiers[this.order.shift()]; z.g.traverse(m => { if (m.geometry) m.geometry.dispose(); }); for (const d of z.junk) d.dispose(); }
    return T;
  }
};
function dtWhoLook(w) { const c = DT_BY[w.cid] || DT_BY[w.id]; return c ? { look: dtDress({}, c).look } : { look: w.look, skin: w.skin, hair: w.hair }; }

/* ---------- boxes by the hundred, joined into a few meshes ---------- */
class Build3 {
  constructor() { this.b = {}; this.junk = []; }
  get(k) { return this.b[k] || (this.b[k] = { p: [], n: [], c: [], u: [], i: [] }); }
  /* centre x, centre height, centre z, width, height, depth */
  box(x, y, z, w, h, d, col, k, o) {
    const B = this.get(k || 'paint'), C = new THREE.Color(col), ao = o && o.ao != null ? o.ao : (k === 'glow' ? 1 : 0.62), x0 = x - w / 2, x1 = x + w / 2, y0 = y - h / 2, y1 = y + h / 2, z0 = z - d / 2, z1 = z + d / 2, U = 64;
    const f = (v, n, uv, lo) => { const s = B.p.length / 3; v.forEach((q, i) => { B.p.push(...q); B.n.push(...n); const m = lo[i] ? ao : 1; B.c.push(C.r * m, C.g * m, C.b * m); B.u.push(uv[i][0] / U, uv[i][1] / U); }); B.i.push(s, s + 1, s + 2, s, s + 2, s + 3); };
    f([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], [1, 1, 0, 0]);
    f([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [0, 0, -1], [[x1, y0], [x0, y0], [x0, y1], [x1, y1]], [1, 1, 0, 0]);
    f([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [1, 0, 0], [[z1, y0], [z0, y0], [z0, y1], [z1, y1]], [1, 1, 0, 0]);
    f([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0], [[z0, y0], [z1, y0], [z1, y1], [z0, y1]], [1, 1, 0, 0]);
    f([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], [0, 1, 0], [[x0, z1], [x1, z1], [x1, z0], [x0, z0]], [0, 0, 0, 0]);
    return this;
  }
  /* any three.js shape */
  add(g, x, y, z, col, k, rx, ry, rz, s) {
    const B = this.get(k || 'paint'), C = new THREE.Color(col), m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0)), s ? new THREE.Vector3(...s) : new THREE.Vector3(1, 1, 1)); const q = g.clone().applyMatrix4(m), st = B.p.length / 3, P = q.attributes.position, N = q.attributes.normal, V = q.attributes.uv;
    for (let i = 0; i < P.count; i++) { B.p.push(P.getX(i), P.getY(i), P.getZ(i)); B.n.push(N.getX(i), N.getY(i), N.getZ(i)); B.c.push(C.r, C.g, C.b); B.u.push(V ? V.getX(i) : 0, V ? V.getY(i) : 0); }
    if (q.index) for (let i = 0; i < q.index.count; i++) B.i.push(st + q.index.getX(i)); else for (let i = 0; i < P.count; i++) B.i.push(st + i); q.dispose(); return this;
  }
  soft(x, y, z, w, h, d, r, col, k, ry, puff) { const g = new THREE.BoxGeometry(w, h, d, 10, 5, 8), P = g.attributes.position, v = new THREE.Vector3(); r = Math.min(r, w / 2, h / 2, d / 2); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const c = [clamp(v.x, -w / 2 + r, w / 2 - r), clamp(v.y, -h / 2 + r, h / 2 - r), clamp(v.z, -d / 2 + r, d / 2 - r)], q = [v.x - c[0], v.y - c[1], v.z - c[2]], l = Math.hypot(...q); if (l > 0) v.set(c[0] + q[0] / l * r, c[1] + q[1] / l * r, c[2] + q[2] / l * r); if (puff && v.y > 0) v.y += puff * (1 - Math.pow(2 * v.x / w, 2)) * (1 - Math.pow(2 * v.z / d, 2)) + puff * 0.18 * Math.sin(v.x * 1.1 + z) * Math.sin(v.z * 0.9 + x); P.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return this.add(g, x, y, z, col, k, 0, ry || 0, 0); }
  cyl(x, y, z, r, h, col, k, r2) { return this.add(new THREE.CylinderGeometry(r2 == null ? r : r2, r, h, 28), x, y, z, col, k); }
  geo(k) { const B = this.b[k], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(B.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(B.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(B.u, 2)); g.setIndex(B.i); return g; }
  into(g, mats) { for (const k in this.b) { const m = new THREE.Mesh(this.geo(k), mats[k]); m.castShadow = k !== 'glow' && k !== 'glass'; m.receiveShadow = k !== 'glow'; m.frustumCulled = false; if (k === 'glass') m.renderOrder = 5; g.add(m); } return g; }
}

/* ---------- the people ---------- */
const SK3 = { hip: 18, th: 9, sh: 9.2, arm: 8.2, fore: 7.6 };
class Crowd3 {
  constructor(scene, max) {
    this.max = max; this.p = {}; this.ang = {}; this.m = []; this.mi = 0; this.c = new THREE.Color();
    const cloth = new THREE.MeshStandardMaterial({ roughness: 0.92 }), skin = new THREE.MeshStandardMaterial({ roughness: 0.58 }), hair = new THREE.MeshStandardMaterial({ roughness: 0.8 }), shiny = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.5 });
    const cap = (r, l) => { const g = new THREE.CapsuleGeometry(r, Math.max(0.1, l - r), 10, 24); g.translate(0, -l / 2, 0); return g; }, sph = (r, x, y, z, a, b, c) => { const g = new THREE.SphereGeometry(r, 36, 28); g.scale(a || 1, b || 1, c || 1); g.translate(x || 0, y || 0, z || 0); return g; }, bx = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x || 0, y || 0, z || 0); return g; };
    const join = l => { const B = new Build3(); for (const g of l) B.add(g, 0, 0, 0, '#fff', 'a'); const g = B.geo('a'); g.deleteAttribute('color'); return g; };
    const half = (r, from, sx) => { const g = new THREE.SphereGeometry(r, 40, 24, 0, TAU, 0, from); g.scale(sx || 1, 1, 1); return g; };
    const add = (k, g, m) => { const q = new THREE.InstancedMesh(g, m, max * (/^(thigh|shin|shoe|sleeve|fore|hand)$/.test(k) ? 2 : 1)); q.count = 0; q.castShadow = true; q.receiveShadow = true; q.frustumCulled = false; q.setColorAt(0, new THREE.Color('#fff')); scene.add(q); this.p[k] = q; };
    const chest = new THREE.CylinderGeometry(6.1, 5, 12.5, 36); chest.scale(0.74, 1, 1); chest.translate(0, 6.2, 0); const yoke = new THREE.CapsuleGeometry(3.3, 7.4, 10, 24); yoke.rotateX(Math.PI / 2); yoke.scale(1.12, 1, 1); yoke.translate(0, 11.6, 0); const hem = new THREE.CylinderGeometry(5.1, 5.7, 3.4, 36, 1, true); hem.scale(0.8, 1, 1); hem.translate(0, 0.2, 0);
    add('torso', join([chest, yoke, hem]), cloth); add('pelvis', sph(5, 0, 0, 0, 0.82, 0.8, 1.02), cloth); add('belly', sph(5.4, 1.5, 4, 0, 0.9, 0.95, 1), cloth);
    add('thigh', cap(2.75, SK3.th + 2), cloth); add('shin', cap(2.35, SK3.sh + 0.6), cloth); add('shoe', join([sph(2.5, 1.2, 0, 0, 1.55, 0.66, 0.95), bx(6.6, 0.9, 4, 1.2, -1.5, 0)]), hair);
    add('sleeve', cap(2.35, SK3.arm), cloth); add('fore', cap(1.75, SK3.fore), skin); add('hand', sph(2.1, 0, -0.6, 0, 0.95, 1.12, 0.8), skin); add('foreco', cap(2.05, SK3.fore), cloth);
    add('neck', new THREE.CylinderGeometry(2.1, 2.5, 4, 24), skin); const col = new THREE.TorusGeometry(2.7, 0.75, 12, 32); col.rotateX(Math.PI / 2); add('collar', col, cloth);
    add('head', join([sph(4.9, 0, 0, 0, 0.95, 1.1, 0.9), sph(3.9, 1, -2.6, 0, 0.85, 0.9, 0.86), sph(0.95, 4.7, -0.6, 0, 1, 1.05, 0.9), sph(1.1, 0, -0.3, 4.4, 0.8, 1.2, 0.5), sph(1.1, 0, -0.3, -4.4, 0.8, 1.2, 0.5)]), skin);
    add('whites', join([sph(0.98, 3.85, 0.9, 1.75, 0.6, 0.85, 1), sph(0.98, 3.85, 0.9, -1.75, 0.6, 0.85, 1)]), skin); add('eyes', join([sph(0.58, 4.3, 0.85, 1.75, 0.6, 1, 1), sph(0.58, 4.3, 0.85, -1.75, 0.6, 1, 1)]), shiny); add('mouth', bx(0.4, 0.42, 2.1, 4.35, -2.7, 0), hair); add('brow', join([bx(0.7, 0.55, 2, 4.3, 2.35, 1.8), bx(0.7, 0.55, 2, 4.3, 2.35, -1.8)]), hair);
    const H0 = half(5.15, Math.PI * 0.5), tilt = (g, a) => { g.rotateZ(a); g.translate(-0.2, 0.7, 0); return g; };
    add('short', join([tilt(half(5.2, Math.PI * 0.5), 0.42), sph(3, -2.6, 0.4, 0, 0.9, 1.1, 1.45)]), hair); add('buzz', tilt(half(5.02, Math.PI * 0.48), 0.4), hair); H0.dispose();
    const cur = []; for (let i = 0; i < 26; i++) { const a = i * 2.4, b = 0.12 + (i / 26) * 1.5; const x = Math.sin(b) * Math.cos(a), z = Math.sin(b) * Math.sin(a), y = Math.cos(b); if (x > 0.62 && y < 0.5) continue; cur.push(sph(1.75, x * 4.6 - 0.4, y * 5 + 0.7, z * 4.5)); } add('curly', join(cur), hair);
    const loc = [tilt(half(5.2, Math.PI * 0.5), 0.42)]; for (let i = -4; i <= 4; i++) { const a = Math.PI + i * 0.34, g = new THREE.CapsuleGeometry(0.85, 7, 6, 12); g.translate(Math.cos(a) * 4.7 - 0.3, -2.4, Math.sin(a) * 4.6); loc.push(g); } add('locs', join(loc), hair);
    const brd = []; for (let i = -2; i <= 2; i++) { const g = new THREE.TorusGeometry(5, 0.72, 10, 28, Math.PI * 0.92); g.translate(-0.3, 0.6, i * 1.75); const s = 1 - Math.abs(i) * 0.07; g.scale(s, s, 1); brd.push(g); const t = new THREE.CapsuleGeometry(0.7, 3, 6, 12); t.translate(-5, -1.6, i * 1.6); brd.push(t); } add('braids', join(brd), hair);
    add('long', join([tilt(half(5.35, Math.PI * 0.52), 0.42), sph(4, -2.2, -3.2, 0, 0.75, 1.55, 1.18)]), hair); const mo = []; for (let i = 0; i < 8; i++) { const a = 0.35 + i * 0.36; mo.push(sph(1.7, Math.cos(a) * 5.1, Math.sin(a) * 5.4 + 0.4, 0, 1.1, 1.25, 0.55)); } add('mohawk', join(mo), hair);
    const brim = new THREE.CylinderGeometry(3.9, 3.9, 0.55, 36); brim.scale(1.15, 1, 1); brim.translate(4.4, 2.2, 0); add('cap', join([tilt(half(5.4, Math.PI * 0.46), 0.12), brim]), cloth); const roll = new THREE.TorusGeometry(4.75, 0.95, 14, 44); roll.rotateX(Math.PI / 2); roll.translate(0, 2, 0); add('beanie', join([tilt(half(5.35, Math.PI * 0.47), 0.1), roll, sph(1.4, -0.4, 6.1, 0)]), cloth);
    add('bun', join([tilt(half(5.2, Math.PI * 0.5), 0.42), sph(2.5, -4.6, 3.4, 0)]), hair);
    const bd = new THREE.SphereGeometry(4.5, 32, 20, 0, TAU, Math.PI * 0.55, Math.PI * 0.45); bd.scale(0.92, 1.12, 0.92); bd.translate(0.9, -0.9, 0); add('beard', join([bd, bx(0.8, 0.8, 3, 4.3, -1.75, 0)]), hair);
    const gl = [1.8, -1.8].map(z => { const g = new THREE.TorusGeometry(1.45, 0.28, 12, 28); g.rotateY(Math.PI / 2); g.translate(4.75, 0.8, z); return g; }); add('glasses', join(gl.concat([bx(0.4, 0.4, 1, 4.9, 1, 0), bx(4.6, 0.35, 0.35, 2.4, 1, 4.3), bx(4.6, 0.35, 0.35, 2.4, 1, -4.3)])), shiny);
    const peak = new THREE.CylinderGeometry(3.6, 3.6, 0.5, 36); peak.scale(1.1, 1, 1); peak.translate(3.8, 2.3, 0); const crown = new THREE.CylinderGeometry(6.1, 4.9, 2.8, 40); crown.translate(0, 4.2, 0); add('cocap', join([crown, peak]), cloth); add('gold', join([sph(0.9, 4.9, 4.2, 0, 0.5, 1.2, 1)]), shiny); add('vest', join([(() => { const g = new THREE.CylinderGeometry(6.5, 5.7, 10.6, 36); g.scale(0.8, 1, 1); g.translate(0, 6, 0); return g; })(), bx(2, 3, 3, 4.6, 7.4, 3), bx(2, 2.4, 2.4, 4.4, 3.6, -3)]), cloth); add('badge', join([bx(0.6, 1.8, 1.6, 5.2, 9, -2.9)]), shiny); add('belt', (() => { const g = new THREE.CylinderGeometry(5.6, 5.6, 1.9, 36); g.scale(0.84, 1, 1); return g; })(), shiny);
    add('patch', join([bx(0.5, 1.9, 3.4, 4.6, 8.8, -2.7), bx(0.5, 3, 7.4, -4.55, 8.6, 0)]), cloth); add('ink', join([bx(0.2, 0.7, 2.5, 4.9, 8.8, -2.7), bx(0.2, 1.3, 5.4, -4.85, 8.6, 0)]), cloth); add('tat', new THREE.CylinderGeometry(1.86, 1.8, 2.6, 24), skin);
    add('blanket', (() => { const g = new THREE.SphereGeometry(1, 36, 24); g.scale(15, 5.4, 8.6); return g; })(), cloth); add('stripe', join([bx(0.5, 7.6, 0.9, 0, -5, 2.6)]), cloth);
  }
  begin() { for (const k in this.p) this.p[k].count = 0; }
  end() { for (const k in this.p) { const q = this.p[k]; if (q.count) { q.instanceMatrix.needsUpdate = true; q.instanceColor.needsUpdate = true; } q.visible = q.count > 0; } }
  put(k, M, col) { const q = this.p[k]; if (q.count >= q.instanceMatrix.count) return; if (this.dim !== 1) col = this.c2.copy(col).multiplyScalar(this.dim); q.setMatrixAt(q.count, M); q.setColorAt(q.count, col); q.count++; }
  get c2() { return this._c2 || (this._c2 = new THREE.Color()); }
  col(s) { const C = Crowd3.cols; return C[s] || (C[s] = new THREE.Color(s)); }
  /* a joint: parent matrix, offset, then turns about z (swing) and x (spread) and y (twist) */
  j(P, x, y, z, rz, rx, ry) { const M = this.m[this.mi] || (this.m[this.mi] = new THREE.Matrix4()); this.mi++; const e = Crowd3.e; e.set(rx || 0, ry || 0, rz || 0, 'ZXY'); M.makeRotationFromEuler(e); M.setPosition(x, y, z); return M.premultiply(P); }
  person(n, F, o) { let pull = 0;
    this.mi = 0; this.dim = o.dim || 1; const L = n.look || { style: 'short', bw: 1, bh: 1, hairL: num(n.hair, 20) }, bw = num(L.bw, 1), bh = num(L.bh, 1), co = !!o.co, tm = Game.time, id = o.me ? 'me' : n.id != null ? n.id : n.name || 'x', seed = (typeof id === 'number' ? id : hashStr(String(id)) % 997) * 1.7;
    const sk = L.skin ? 'hsl(' + L.skin[0] + ',' + L.skin[1] + '%,' + L.skin[2] + '%)' : 'hsl(24,38%,' + num(n.skin, 50) + '%)', skin = this.col(sk), suitS = o.civ || (co ? F.co : o.me ? F.suitMe : 'hsl(' + F.suit[0] + ',' + F.suit[1] + '%,' + (F.suit[2] + (seed % 5) - 2) + '%)'), suit = this.col(suitS), pants = o.civ ? this.col('hsl(220,18%,' + (22 + seed % 14 | 0) + '%)') : suit, shoe = this.col(co ? '#15161a' : o.civ ? '#3a2c22' : '#e9e6df'), hair = this.col(L.style === 'grey' ? 'hsl(34,8%,78%)' : 'hsl(' + (num(L.hairL, 18) > 40 ? 34 : 22) + ',' + (num(L.hairL, 18) > 40 ? 34 : 30) + '%,' + clamp(num(L.hairL, 18), 7, 72) + '%)');
    // ---- pose
    const act = n.act, sleep = act === 'sleep', sit = act === 'sit', ps = n.pose, kind = ps && ps.k, p = ps ? clamp(num(ps.p), 0, 1) : 0; let walk = act === 'walk' || (o.me && Math.abs(num(n.walk) - num(this._mw)) > 0.0005);
    if (o.me && !o.still) this._mw = n.walk;
    let a = num(n.ang); if (!o.still) { const b = this.ang[id]; if (b != null) { let d = a - b; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; a = b + d * Math.min(1, (Game.rdt || 0.016) * (kind ? 18 : 10)); } this.ang[id] = a; }
    const sw = walk ? Math.sin(num(n.walk)) : 0, sw2 = walk ? Math.cos(num(n.walk)) : 0, br = Math.sin(tm * 1.9 + seed) * 0.5 + 0.5, run = walk && o.me && Input.dev.main.held.sprint ? 1.45 : 1, talk = n.bub ? 1 : 0;
    let hip = SK3.hip - (walk ? Math.abs(sw2) * 0.9 - 0.3 : 0) + 1.2, lean = walk ? -0.09 * run : 0, twist = sw * 0.12, tl = sw * 0.62 * run, tr = -sw * 0.62 * run, kl = walk ? -Math.max(0, -sw2) * 1.1 * run : -0.04, kr = walk ? -Math.max(0, sw2) * 1.1 * run : -0.04, al = -sw * 0.6 * run, ar = sw * 0.6 * run, el = 0.25 + (walk ? 0.35 * run : 0.05), er = el, xl = 0.1, xr = 0.1, hx = 0, hz = Math.sin(tm * 0.5 + seed) * 0.1 * (walk ? 0 : 1), headY = walk ? 0 : Math.sin(tm * 0.37 + seed * 2) * 0.35, spread = 0.06;
    if (!walk && !kind && !sit) { const st = seed % 5 | 0; if (st === 1) { al = ar = 0.55; el = er = 1.75; xl = xr = -0.15; } else if (st === 2) { ar = 0.1; er = 0.4; xr = 0.35; } else if (st === 3) { al = ar = -0.25; el = er = 0.5; xl = xr = 0.3; } }
    if (talk && !kind) { ar = 0.7 + Math.sin(tm * 6 + seed) * 0.3; er = 1.1 + Math.sin(tm * 7.3 + seed) * 0.4; headY = 0; }
    if (sit) { hip = 12.4; tl = tr = 1.42; kl = kr = -1.42; al = ar = 0.75 + Math.sin(tm * 0.9 + seed) * 0.08; el = er = 0.75; lean = -0.12; spread = 0.14; }
    let drop = 0, roll = 0, ry = 0;
    if (kind === 'guard') { const b = Math.sin(tm * 7 + seed) * 0.5; hip -= 1.6 - b * 0.4; lean = -0.16; tl = 0.45; kl = -0.5; tr = -0.3; kr = -0.35; al = 0.95 + b * 0.06; el = 1.75; ar = 0.75 - b * 0.06; er = 2; xl = xr = -0.1; twist = 0.35; if (walk) { tl += sw * 0.3; tr -= sw * 0.3; } headY = 0; hz = 0; }
    else if (kind === 'jab') { const e = p < 0.35 ? p / 0.35 : 1 - (p - 0.35) / 0.65; hip -= 1.5; lean = -0.2 - e * 0.12; twist = 0.35 - e * 0.75; tl = 0.5; kl = -0.5; tr = -0.4; kr = -0.2; if (ps.s) { ar = lerp(0.75, 1.6, e); er = lerp(2, 0.05, e); al = 0.85; el = 1.9; } else { al = lerp(0.95, 1.6, e); el = lerp(1.75, 0.05, e); ar = 0.75; er = 2; twist = 0.35 + e * 0.45; } xl = xr = -0.08; headY = 0; hz = 0; }
    else if (kind === 'heavy') { const w = p < 0.6 ? p / 0.6 : 1, e = p < 0.6 ? 0 : p < 0.72 ? (p - 0.6) / 0.12 : 1 - (p - 0.72) / 0.28; hip -= 2.2; twist = 0.4 + w * 0.5 * (1 - e) - e * 1.15; lean = -0.1 - e * 0.35; tl = 0.6; kl = -0.6; tr = -0.5; kr = -0.2; ar = e ? lerp(0.6, 1.75, e) : lerp(0.75, -0.5, w); er = e ? lerp(1.9, 0.35, e) : 1.9; al = 0.95; el = 1.9; xr = 0.15; xl = -0.1; headY = 0; hz = 0; }
    else if (kind === 'block') { hip -= 3; lean = -0.24; tl = 0.55; kl = -0.8; tr = -0.25; kr = -0.6; al = ar = 1.35; el = er = 2.15; xl = xr = -0.32; headY = 0; hz = -0.2; }
    else if (kind === 'hit') { const e = 1 - p; lean = 0.38 * e; hip -= 1.5 * e; twist = ps.s ? 0.6 * e : -0.6 * e; hz = 0.5 * e; al = ar = 0.5; el = er = 1.2; xl = xr = 0.4 * e; tr = -0.4 * e; tl = 0.25; headY = twist; }
    else if (kind === 'dodge') { const e = Math.sin(p * Math.PI); hip -= 6 * e; roll = 0.45 * e * (ps.s ? 1 : -1); lean = -0.2; tl = 0.7 * e; kl = -1.1 * e; tr = -0.2; kr = -0.9 * e; al = ar = 0.9; el = er = 1.9; }
    else if (kind === 'down') { const e = Ease.outCubic(Math.min(1, p * 1.6)); drop = e; al = 0.6 * e; ar = -0.5; el = er = 0.4; xl = 0.9 * e; xr = 1.1 * e; tl = 0.3 * e; kl = -0.6 * e; tr = 0.05; spread = 0.16; headY = 0.4 * e; }
    else if (kind === 'cheer') { const b = Math.sin(tm * 8 + seed); hip += Math.max(0, b) * 1.6; al = 2.75 + b * 0.25; ar = 2.6 - b * 0.25; el = er = 0.5; xl = xr = 0.25; headY = 0; }
    else if (kind === 'shout') { ar = 1.5 + Math.sin(tm * 9 + seed) * 0.25; er = 0.3; al = 0.4; el = 0.8; lean = -0.12; headY = 0; }
    else if (kind === 'sneak') { const c = Math.sin(tm * 2 + seed) * 0.03; hip -= 6.2; lean = -0.5 + c; tl = 1.15 + sw * 0.35; kl = -1.75 + Math.max(0, -sw2) * -0.35; tr = 0.55 - sw * 0.35; kr = -1.6; al = 0.75 - sw * 0.3; ar = 0.6 + sw * 0.3; el = er = 1.2; xl = xr = 0.12; hz = 0.35; headY = 0; }
    else if (kind === 'pull') { const sc = 0.98 * bh, B = 7.9, dx = 3.6, dy = lerp(14.4, 2.6, p), d = Math.min(SK3.arm + B - 0.05, Math.hypot(dx, dy)); hip = 54.8 / sc - dy - 11.4; lean = 0.04; tl = 0.35; kl = -0.9; tr = 0.2; kr = -0.7; el = er = Math.acos(clamp((d * d - SK3.arm * SK3.arm - B * B) / (2 * SK3.arm * B), -1, 1)); al = ar = Math.atan2(dx, -dy) - Math.atan2(B * Math.sin(el), SK3.arm + B * Math.cos(el)); xl = xr = 0.1; hz = 0.2 * p; headY = 0; pull = 3.2; }
    else if (kind === 'win') { al = ar = 2.9; el = er = 0.35; xl = xr = 0.45; lean = 0.08; headY = 0; hz = 0.2; }
    if (n.x == null) return; this.P = { L, co, suit, pants, skin, seed, sleep, kind };
    // feet on the floor, whatever the knees are doing
    if (!sit && !sleep && kind !== 'pull' && kind !== 'down') { const leg = (a, b) => Math.cos(a) * SK3.th + Math.cos(a + b) * SK3.sh; hip = Math.max(leg(tl, kl), leg(tr, kr)) + 0.75 + (walk && run > 1 ? Math.abs(sw2) * 1.1 : 0); }
    // ---- root
    const root = this.m[this.mi] || (this.m[this.mi] = new THREE.Matrix4()); this.mi++; const s = 0.98 * bh, y0 = num(o.y);
    if (sleep) { root.makeRotationZ(Math.PI / 2); root.setPosition(n.x + 19, 10.5 + y0, n.y); hip = SK3.hip + 1; tl = tr = 0.05; kl = kr = -0.05; al = ar = 0.1; el = er = 0.2; lean = twist = headY = hz = 0; }
    else { root.makeRotationY(-a); root.setPosition(n.x - Math.cos(a) * pull, y0 + (sit ? 0 : 0.2), n.y + (sit ? 0 : 7) - Math.sin(a) * pull); if (drop) { const M = Crowd3.t.makeRotationZ(drop * 1.5); root.multiply(M); root.elements[13] += drop * 4.5; } if (roll) root.multiply(Crowd3.t.makeRotationX(roll)); }
    root.scale(Crowd3.v.set(s * Math.sqrt(bw), s, s * Math.sqrt(bw))); void ry;
    const hipM = this.j(root, 0, hip, 0, 0, 0, twist * -0.35); this.put('pelvis', hipM, pants);
    for (const [z, th, kn] of [[-2.7, tl, kl], [2.7, tr, kr]]) { const T = this.j(hipM, 0, -0.5, z * (0.87 + (bw - 1) * 0.35), th, z > 0 ? -spread : spread); this.put('thigh', T, pants); const K = this.j(T, 0, -SK3.th, 0, kn); this.put('shin', K, pants); if (!o.civ && !co) this.put('stripe', K, this.col('#f1ede4')); this.put('shoe', this.j(K, 0.4, -SK3.sh, 0, -(th + kn) * 0.75), shoe); }
    const tor = this.j(hipM, 0, 0.8, 0, lean, 0, twist), tb = this.j(tor, 0, 0, 0, 0, 0, 0); tb.scale(Crowd3.v.set(1 + (bw - 1) * 0.75, 1 + br * 0.012, 1 + (bw - 1) * 0.5)); this.put('torso', tb, suit); if (bw > 1.15) this.put('belly', tb, suit);
    if (co) { this.put('vest', tb, this.col(shadeHex(F.co, -16))); this.put('badge', tb, this.col('#e8c25a')); this.put('belt', this.j(hipM, 0, 1.4, 0), this.col('#17181c')); } else if (!o.civ) { this.put('patch', tb, this.col('#efece4')); this.put('ink', tb, this.col('#23252b')); }
    const shZ = 5.35 * (1 + (bw - 1) * 0.42);
    for (const [z, sh, eb, sp, r] of [[-shZ, al, el, xl, 0], [shZ, ar, er, xr, 1]]) { const A = this.j(tor, 0, 10.6, z, sh, z > 0 ? -sp : sp); if (bw > 1.1) A.scale(Crowd3.v.set(1.14, 1, 1.14)); this.put('sleeve', A, suit); const E = this.j(A, 0, -SK3.arm, 0, eb); if (co || o.civ) this.put('foreco', E, suit); else { this.put('fore', E, skin); if (L.tat && r) this.put('tat', this.j(E, 0, -3.4, 0), this.col('#33495e')); } this.put('hand', this.j(E, 0, -SK3.fore, 0), skin); }
    const nk = this.j(tor, 0.3, 12.6, 0, -lean * 0.8); this.put('neck', nk, skin); this.put('collar', this.j(tor, 0.2, 14.2, 0), co || o.civ ? suit : this.col('#f4f1ea'));
    const hd = this.j(nk, 0.45, 4.35, 0, hz + hx, 0, headY - twist * 0.8); hd.scale(Crowd3.v.set(0.735, 0.735, 0.735)); this.put('head', hd, skin); this.put('mouth', hd, this.col(sleep ? '#5a3a30' : '#4a2420')); this.put('brow', hd, L.style === 'bald' && !L.beard ? this.col('#4a3a2c') : hair); if (!sleep && kind !== 'down') { this.put('whites', hd, this.col('#f6f3ec')); this.put('eyes', hd, this.col('#17120f')); }
    if (co) { this.put('cocap', hd, this.col(F.coCap)); this.put('gold', hd, this.col('#e8c25a')); }
    else { const st = L.style === 'pony' || L.style === 'bun' ? 'bun' : L.style === 'grey' ? 'short' : L.style; if (this.p[st] && st !== 'head') this.put(st, hd, st === 'cap' ? this.col('hsl(' + (num(L.hairL) * 37 % 360) + ',38%,34%)') : st === 'beanie' ? this.col('hsl(' + (num(L.hairL) * 53 % 360) + ',34%,32%)') : hair); if (L.beard) this.put('beard', hd, hair); if (L.glasses) this.put('glasses', hd, this.col('#1b1c20')); }
    if (sleep) { const B = this.j(Crowd3.id, n.x + 9, 11.5 + y0 + br * 0.5, n.y); this.put('blanket', B, this.col(shadeHex(F.sheet, (seed % 5 | 0) * 4 - 8))); }
  }
}
if (typeof THREE !== 'undefined') { Crowd3.cols = {}; Crowd3.e = new THREE.Euler(); Crowd3.v = new THREE.Vector3(); Crowd3.t = new THREE.Matrix4(); Crowd3.id = new THREE.Matrix4(); }
