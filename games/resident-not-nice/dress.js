// Environment and set dressing (items 28-50): mist, dust, rain and lightning, dead trees, peeling wallpaper, webs, mould, vines,
// dolls, mirrors, portraits, doors, things that move when unseen, writing, blood trails, corridors, long halls, impossible rooms,
// off-scale rooms, rotting food and flies, swinging lamps, crows, dripping water.
//
// The main room stays empty; most of this lives in three side "wings" (a long hall, a cramped corridor, an impossible room) built far
// outside the room and reached through free-standing door frames. Walls in the wings are line segments (see collide()).
import { mulberry } from './textures.js';
import * as DT from './dress_tex.js';
import { createThings } from './dress_things.js';
import { reflector } from 'three/tsl';

export function createDress(D) {
  const { THREE, scene, camera, player, params, isTouch, WH, AU, TX } = D;
  const low = isTouch;
  const T = createThings(THREE);
  const R = mulberry(2468);
  const rnd = (a, b) => a + (b - a) * R();
  const V3 = THREE.Vector3;
  const M = o => new THREE.MeshStandardMaterial(o);
  const add = o => { scene.add(o); return o; };
  const dress = { danger: 0, segs: [], portals: [], doors: [], mirrors: [], portraits: [], movers: [], crows: [], drips: [], lamps: [], swings: [], flies: [], leaves: [], T, time: 0 };
  const ups = [];                                   // per-frame callbacks (dt, t)
  let time = 0;
  const fadeEl = document.createElement('div');
  fadeEl.style.cssText = 'position:fixed;inset:0;background:#000;pointer-events:none;z-index:9;opacity:0';
  document.body.appendChild(fadeEl);
  function blink() { fadeEl.style.transition = 'none'; fadeEl.style.opacity = '1'; void fadeEl.offsetWidth; fadeEl.style.transition = 'opacity .7s'; fadeEl.style.opacity = '0'; }

  // ---------------------------------------------------------------- geometry helpers
  const yawFor = (fx, fz) => Math.atan2(-fx, -fz);                      // player.yaw that faces (fx, fz)
  function seg(ax, az, bx, bz, o = {}) { const s = Object.assign({ ax, az, bx, bz, on: true }, o); dress.segs.push(s); return s; }
  dress.collide = (p, rad) => {
    if (p.x < 60) return;                                                // the wings only
    for (const s of dress.segs) {
      if (!s.on) continue;
      const dx = s.bx - s.ax, dz = s.bz - s.az, l2 = dx * dx + dz * dz;
      let t = ((p.x - s.ax) * dx + (p.z - s.az) * dz) / l2; t = Math.max(0, Math.min(1, t));
      const ex = p.x - (s.ax + dx * t), ez = p.z - (s.az + dz * t), d2 = ex * ex + ez * ez, r = rad + 0.12;
      if (d2 < r * r) { if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (r - d) / d; p.x += ex * k; p.z += ez * k; } else p.x += r; }
    }
  };
  const wallTex = {};
  function wallMat(hue, sat, li, seed, len) {
    const k = `${hue}${sat}${li}${seed}`; if (!wallTex[k]) wallTex[k] = TX.wallTexture(hue, sat, li, seed);
    const t = wallTex[k].clone(); t.repeat.set(Math.max(1, len / 3.4), 1); t.needsUpdate = true; return M({ map: t, roughness: 0.9 });
  }
  function wallBox(ax, az, bx, bz, y0, h, mat, solid = true) {                 // a thin wall between two points
    const L = Math.hypot(bx - ax, bz - az); if (L < 0.01) return null;
    const m = new THREE.Mesh(new THREE.BoxGeometry(L, h, 0.22), mat);
    m.position.set((ax + bx) / 2, y0 + h / 2, (az + bz) / 2); m.rotation.y = -Math.atan2(bz - az, bx - ax);
    m.castShadow = true; m.receiveShadow = true; add(m);
    if (solid) seg(ax, az, bx, bz);
    return m;
  }
  function slab(x0, z0, x1, z1, y, up, mat) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), mat); m.rotation.x = up ? -Math.PI / 2 : Math.PI / 2;
    m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; add(m); return m;
  }
  function floorMat(w, d) { return M({ map: TX.floorTexture(Math.max(1, w / 4), Math.max(1, d / 4)), roughness: 0.75 }); }
  function ceilMat(w, d) { return M({ map: TX.ceilingTexture(Math.max(1, w / 4), Math.max(1, d / 4)), roughness: 1 }); }
  function decal(tex, w, h, x, y, z, rotY, rotX = 0, o = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M({ map: tex, transparent: true, depthWrite: false, roughness: o.rough ?? 0.9, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, opacity: o.opacity ?? 1 }));
    m.rotation.order = 'YXZ'; m.rotation.set(rotX, rotY, 0); m.position.set(x, y, z); m.receiveShadow = true; add(m); return m;
  }
  // wall descriptors: {a:[x,z], b:[x,z], n:[nx,nz]} with n pointing into the open space
  const wl = w => Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]);
  const wp = (w, u, y, off = 0.03) => { const L = wl(w), dx = (w.b[0] - w.a[0]) / L, dz = (w.b[1] - w.a[1]) / L; return new V3(w.a[0] + dx * u + w.n[0] * off, y, w.a[1] + dz * u + w.n[1] * off); };
  const wrot = w => Math.atan2(w.n[0], w.n[1]);
  const rectWalls = r => [{ a: [r.x0, r.z0], b: [r.x0, r.z1], n: [1, 0] }, { a: [r.x1, r.z0], b: [r.x1, r.z1], n: [-1, 0] }, { a: [r.x0, r.z0], b: [r.x1, r.z0], n: [0, 1] }, { a: [r.x0, r.z1], b: [r.x1, r.z1], n: [0, -1] }];

  // ---------------------------------------------------------------- the surfaces of a place: peeling wallpaper, webs, mould, vines, writing, portraits
  function makeZone(name, walls, h, free, paper, U = 1) {
    const taken = walls.map(() => []);
    const ok = (wi, u, half) => free(wi, u) && free(wi, u - half) && free(wi, u + half) && !taken[wi].some(([a, b]) => Math.abs(a - u) < b + half + 0.1);
    const pick = (wi, half) => { const L = wl(walls[wi]); if (L < 2 * half + 0.1) return null; for (let k = 0; k < 16; k++) { const u = half + 0.05 + R() * (L - 2 * half - 0.1); if (ok(wi, u, half)) { taken[wi].push([u, half]); return u; } } return null; };
    const rand = () => Math.floor(R() * walls.length);
    const leafPts = [];
    const Z = { name, walls, h, pick, reserve: (wi, u, half) => taken[wi].push([u, half]) };

    Z.marks = n => { const kinds = ['writing', 'hands', 'scratch', 'sigil', 'writing', 'scratch', 'hands']; for (let i = 0; i < n; i++) { const wi = rand(), u = pick(wi, 1.2 * U); if (u == null) continue; const k = kinds[i % kinds.length], p = wp(walls[wi], u, h * (0.34 + R() * 0.24), 0.02); decal(DT.markTexture(k, 1 + Math.floor(R() * 40)), 2.4 * U, 1.2 * U, p.x, p.y, p.z, wrot(walls[wi]), 0, { opacity: 0.92 }); } };
    Z.stains = n => {
      for (let i = 0; i < n; i++) {
        const wi = rand(), kind = ['water', 'mold', 'water', 'rot'][i % 4], u = pick(wi, 1.1 * U); if (u == null) continue;
        const sz = (1.5 + R() * 1.8) * U, y = kind === 'mold' ? (0.5 + R() * 0.6) * U : h - (0.6 + R() * 0.8) * U, p = wp(walls[wi], u, y, 0.015);
        decal(DT.stainTexture(kind, 1 + Math.floor(R() * 6)), sz, sz * (kind === 'water' ? 1.5 : 1), p.x, p.y, p.z, wrot(walls[wi]), 0, { opacity: kind === 'rot' ? 0.9 : 1 });
      }
    };
    Z.ceilingStains = (x0, z0, x1, z1, n) => { for (let i = 0; i < n; i++) { const s = 2 + R() * 2.4; decal(DT.stainTexture(i % 3 === 2 ? 'mold' : 'water', 1 + Math.floor(R() * 6)), s, s, x0 + R() * (x1 - x0), h - 0.012, z0 + R() * (z1 - z0), R() * 6, Math.PI / 2); } };
    Z.floorMold = (x0, z0, x1, z1, n) => { for (let i = 0; i < n; i++) { const s = 1 + R() * 1.6; decal(DT.stainTexture(i % 2 ? 'mold' : 'rot', 1 + Math.floor(R() * 6)), s, s, x0 + R() * (x1 - x0), 0.013, z0 + R() * (z1 - z0), R() * 6, -Math.PI / 2, { opacity: 0.85 }); } };
    Z.peels = n => {
      const strip = paper || M({ map: TX.wallTexture(8, 32, 20, 12), roughness: 0.9, side: THREE.DoubleSide });
      for (let i = 0; i < n; i++) {
        const wi = rand(), u = pick(wi, 0.9 * U); if (u == null) continue;
        const L = (2 + R() * 0.9) * Math.min(U, 1.6), W = (0.8 + R() * 0.5) * U, geo = new THREE.PlaneGeometry(W, L, 2, 12), p = geo.attributes.position, curl = 0.45 + R() * 0.8, sway = (R() - 0.5) * 0.4;
        for (let k = 0; k < p.count; k++) { const t = (L / 2 - p.getY(k)) / L; p.setZ(k, 0.012 + curl * t * t); p.setX(k, p.getX(k) + sway * t * t * 0.4); }
        geo.computeVertexNormals();
        const m = new THREE.Mesh(geo, strip.clone()); const tp = m.material.map ? m.material.map.clone() : null; if (tp) { tp.repeat.set(0.25, 0.6); tp.offset.set(R() * 0.7, R() * 0.4); tp.needsUpdate = true; m.material.map = tp; }
        const top = h - 0.1 - R() * 0.25, c = wp(walls[wi], u, top - L / 2, 0.02);
        m.position.copy(c); m.rotation.y = wrot(walls[wi]); m.castShadow = false; m.receiveShadow = true; add(m);
        const r = wp(walls[wi], u, top - L * 0.52, 0.012);
        decal(DT.stainTexture('rot', 1 + Math.floor(R() * 6)), W * 1.5, L * 1.05, r.x, r.y, r.z, wrot(walls[wi]));
        if (R() < 0.6) decal(DT.stainTexture('mold', 1 + Math.floor(R() * 6)), W * 1.3, L * 0.7, r.x, r.y - L * 0.2, r.z, wrot(walls[wi]), 0, { opacity: 0.8 });
      }
    };
    Z.webs = () => {                                                      // cobwebs in every top corner of every wall
      const tex = i => DT.webTexture(false, 1 + (i % 4));
      walls.forEach((w, wi) => {
        for (const end of [0, 1]) {
          if (R() < 0.15) continue;
          const s = (1.3 + R() * 0.6) * U, L = wl(w), u = end ? L - s / 2 : s / 2, p = wp(w, u, h - s / 2, 0.02);
          const m = decal(tex(wi * 2 + end), s, s, p.x, p.y, p.z, wrot(w), 0, { opacity: 0.85 }); if (!end) m.scale.x = -1;
        }
      });
    };
    Z.vine = (wi, u0, H, seed) => {
      const w = walls[wi], pts = [], n = 9;
      for (let k = 0; k <= n; k++) { const t = k / n; pts.push(wp(w, u0 + Math.sin(t * 5 + seed) * 0.4 + t * (R() - 0.5) * 1.4, t * H, 0.03 + 0.05 * Math.abs(Math.sin(t * 7 + seed)))); }
      const curve = new THREE.CatmullRomCurve3(pts), tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 44, 0.018 + R() * 0.012, 4, false), M({ color: 0x1a2310, roughness: 1 }));
      tube.castShadow = true; add(tube);
      const cnt = 26 + Math.floor(R() * 20);
      for (let i = 0; i < cnt; i++) { const c = curve.getPoint(R()); leafPts.push({ x: c.x, y: c.y, z: c.z, ry: wrot(w), tilt: -0.2 - R() * 0.9, spin: R() * 6.28, s: 0.7 + R() * 0.9 }); }
    };
    Z.vines = n => { for (let i = 0; i < n; i++) { const wi = rand(), u = pick(wi, 0.7 * U); if (u == null) continue; Z.vine(wi, u, h * (0.5 + R() * 0.5), 1 + i * 3.1); } };
    Z.hangingVines = (x0, z0, x1, z1, n) => {
      for (let i = 0; i < n; i++) {
        const x = x0 + R() * (x1 - x0), z = z0 + R() * (z1 - z0), len = 0.8 + R() * 1.7, pts = [];
        for (let k = 0; k <= 6; k++) pts.push(new V3(x + Math.sin(k * 1.3 + i) * 0.08, h - k / 6 * len, z + Math.cos(k * 1.1 + i) * 0.08));
        const curve = new THREE.CatmullRomCurve3(pts); add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.012, 3, false), M({ color: 0x1a2310, roughness: 1 })));
        for (let j = 0; j < 8; j++) { const c = curve.getPoint(R()); leafPts.push({ x: c.x, y: c.y, z: c.z, ry: R() * 6.28, tilt: -0.5 - R() * 0.8, spin: R() * 6.28, s: 0.6 + R() * 0.7 }); }
      }
    };
    Z.flushLeaves = () => {
      if (!leafPts.length) return;
      const g = new THREE.PlaneGeometry(0.17, 0.17); g.translate(0, 0.085, 0);
      const mat = M({ map: DT.leafTexture(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1, color: 0xc0cdb0 });
      const im = new THREE.InstancedMesh(g, mat, leafPts.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
      leafPts.forEach((l, i) => { e.set(l.tilt, l.ry, l.spin, 'YXZ'); q.setFromEuler(e); m4.compose(new V3(l.x, l.y, l.z), q, new V3(l.s, l.s, l.s)); im.setMatrixAt(i, m4); });
      im.castShadow = false; add(im); leafPts.length = 0;
    };
    Z.portraits = n => {
      for (let i = 0; i < n; i++) { const wi = rand(), u = pick(wi, 0.55 * U); if (u == null) continue; hangPortrait(walls[wi], u, h * 0.5, 1 + Math.floor(R() * 9), U); }
    };
    Z.mirror = (wi, wid = 1.3, hei = 2.1) => { const u = pick(wi, wid / 2 + 0.2); if (u == null) return null; return hangMirror(walls[wi], u, 1.45, wid, hei); };
    return Z;
  }

  // ---------------------------------------------------------------- portraits whose eyes follow you
  function hangPortrait(w, u, y, seed, sc = 1) {
    const g = new THREE.Group(), pw = 0.7, ph = 0.875, p = wp(w, u, y, 0.05 * sc);
    g.scale.setScalar(sc); g.position.copy(p); g.rotation.y = wrot(w); g.rotation.z = (R() - 0.5) * 0.05; add(g);
    const frame = M({ color: 0x2c1d10, roughness: 0.7, metalness: 0.2 });
    for (const [bw, bh, ox, oy] of [[pw + 0.16, 0.08, 0, ph / 2 + 0.04], [pw + 0.16, 0.08, 0, -ph / 2 - 0.04], [0.08, ph, -pw / 2 - 0.04, 0], [0.08, ph, pw / 2 + 0.04, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.06), frame); b.position.set(ox, oy, 0); b.castShadow = true; g.add(b); }
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), M({ map: DT.portraitTexture(seed), roughness: 0.6 })); pic.position.z = 0.003; g.add(pic);
    const pupils = DT.PORTRAIT_EYES.map(([u2, v2]) => { const pm = new THREE.Mesh(new THREE.CircleGeometry(0.0155, 10), new THREE.MeshBasicMaterial({ color: 0x050403 })); pm.position.set((u2 - 0.5) * pw, (0.5 - v2) * ph, 0.006); pm.userData.home = pm.position.clone(); g.add(pm); return pm; });
    dress.portraits.push({ g, pupils });
  }
  ups.push(() => {
    for (const P of dress.portraits) {
      if (P.g.position.distanceToSquared(camera.position) > 400) continue;
      const l = P.g.worldToLocal(camera.position.clone()), k = Math.max(0.4, Math.hypot(l.x, l.y, l.z));
      for (const pm of P.pupils) { const hm = pm.userData.home; pm.position.x = hm.x + Math.max(-1, Math.min(1, (l.x - hm.x) / k * 2.2)) * 0.017; pm.position.y = hm.y + Math.max(-1, Math.min(1, (l.y - hm.y) / k * 2.2)) * 0.007; }
    }
  });

  // ---------------------------------------------------------------- mirrors: real reflections, plus a double that only the mirror shows
  const history = [];                                                    // [t, x, z, yaw]
  function hangMirror(w, u, y, wid, hei) {
    const g = new THREE.Group(); g.position.copy(wp(w, u, y, 0.07)); g.rotation.y = wrot(w); add(g);
    const frame = M({ color: 0x1c130b, roughness: 0.6, metalness: 0.3 });
    for (const [bw, bh, ox, oy] of [[wid + 0.2, 0.1, 0, hei / 2 + 0.05], [wid + 0.2, 0.1, 0, -hei / 2 - 0.05], [0.1, hei, -wid / 2 - 0.05, 0], [0.1, hei, wid / 2 + 0.05, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.08), frame); b.position.set(ox, oy, -0.02); b.castShadow = true; g.add(b); }
    let glass = null, refl = null;
    if (!low && !params.has('nomirror')) {
      try {
        refl = reflector({ resolutionScale: 0.5 });
        const mat = new THREE.MeshBasicNodeMaterial(); mat.colorNode = refl.mul(0.8);
        glass = new THREE.Mesh(new THREE.PlaneGeometry(wid, hei), mat); g.add(refl.target);
        const vc = refl._reflectorBaseNode.getVirtualCamera(camera); vc.layers.enable(1);
      } catch (e) { console.warn('mirror: reflector unavailable, using dark glass', e); glass = null; refl = null; }
    }
    if (!glass) glass = new THREE.Mesh(new THREE.PlaneGeometry(wid, hei), M({ color: 0x07090a, roughness: 0.04, metalness: 0.85 }));
    g.add(glass);
    const rec = { g, glass, refl };
    dress.mirrors.push(rec);
    return rec;
  }
  const figure = T.makeFigure(0); scene.add(figure); figure.visible = true;
  const figure2 = T.makeFigure(1); scene.add(figure2); figure2.visible = false;
  const fig = { mode: 'mimic', t: 0, next: 14, frozen: new V3(), yaw: 0 };
  function histAt(tt) { for (let i = history.length - 1; i >= 0; i--) if (history[i][0] <= tt) return history[i]; return history[0] || [0, player.pos.x, player.pos.z, player.yaw]; }
  ups.push(dt => {
    history.push([time, player.pos.x, player.pos.z, player.yaw]); while (history.length > 2 && history[0][0] < time - 4) history.shift();
    fig.t += dt; fig.next -= dt;
    if (fig.next <= 0) { fig.next = 9 + R() * 12; const modes = ['mimic', 'mimic', 'still', 'turn', 'behind', 'close']; fig.mode = modes[Math.floor(R() * modes.length)]; fig.t = 0; fig.frozen.set(player.pos.x, 0, player.pos.z); fig.yaw = player.yaw; }
    let x, z, yaw, delay = 1.4;
    if (fig.mode === 'still') { x = fig.frozen.x; z = fig.frozen.z; yaw = fig.yaw; }
    else if (fig.mode === 'close') { const h = histAt(time - 0.35); x = h[1]; z = h[2]; yaw = h[3]; }
    else if (fig.mode === 'turn') { const h = histAt(time - delay); x = h[1]; z = h[2]; yaw = Math.atan2(-(player.pos.x - x), -(player.pos.z - z)) + Math.PI; }   // it turns to face you instead of copying
    else if (fig.mode === 'behind') { x = player.pos.x + Math.sin(player.yaw) * 1.3; z = player.pos.z + Math.cos(player.yaw) * 1.3; yaw = player.yaw + Math.PI; }
    else { const h = histAt(time - delay); x = h[1]; z = h[2]; yaw = h[3]; }
    figure.position.set(x, 0, z); figure.rotation.y = yaw;
    const hd = figure.userData.head; hd.rotation.z = fig.mode === 'still' ? 0.35 : Math.sin(time * 0.7) * 0.04; figure.userData.mouth.scale.x = fig.mode === 'turn' || fig.mode === 'behind' ? 1.9 : 1;
    figure2.visible = fig.mode === 'mimic' && fig.t > 5;                // a second one, standing a pace behind the first
    if (figure2.visible) { const h = histAt(time - delay - 0.8); figure2.position.set(h[1] + Math.sin(h[3]) * 1.2, 0, h[2] + Math.cos(h[3]) * 1.2); figure2.rotation.y = h[3]; }
    if (fig.mode === 'behind' || fig.mode === 'close') dress.danger = Math.max(dress.danger, 0.25);
    for (const m of dress.mirrors) {                                    // only render reflections that can be seen
      const p = m.g.position, dx = p.x - camera.position.x, dz = p.z - camera.position.z, d = Math.hypot(dx, dz);
      const fw = -Math.sin(player.yaw) * dx - Math.cos(player.yaw) * dz;
      m.glass.visible = d < 18 && fw > -1.5;
    }
  });

  // ---------------------------------------------------------------- portals: free-standing frames and the doors in the wings
  function buildFrame(p, w = 1.1, h = 2.2, ajar = true) {
    const g = new THREE.Group(); g.position.set(p.x, 0, p.z); g.rotation.y = Math.atan2(p.nx, p.nz); add(g);
    const wood = M({ map: TX.doorTexture(), roughness: 0.8 });
    for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.14, h, 0.24), wood); b.position.set(sx * (w / 2 + 0.07), h / 2, 0); b.castShadow = true; g.add(b); }
    const lin = new THREE.Mesh(new THREE.BoxGeometry(w + 0.28, 0.16, 0.24), wood); lin.position.set(0, h + 0.08, 0); lin.castShadow = true; g.add(lin);
    const dark = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide })); dark.position.set(0, h / 2, 0); g.add(dark);
    if (ajar) { const pv = new THREE.Group(); pv.position.set(-w / 2, 0, 0.02); pv.rotation.y = 1.15; const leaf = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.05, 0.05), wood); leaf.position.set(w / 2, (h - 0.05) / 2, 0); leaf.castShadow = true; pv.add(leaf); g.add(pv); }
    return g;
  }
  function portal(o) {                                                    // o: {x,z,nx,nz,w,h, to:{x,z,yaw}|twin, frame:true}
    const p = Object.assign({ w: 1.1, h: 2.2, prev: 1, cool: 0, frame: true }, o);
    if (p.frame) buildFrame(p, p.w, p.h, p.ajar !== false);
    dress.portals.push(p); return p;
  }
  function link(a, b) { a.twin = b; b.twin = a; }
  function portalDest(p) {
    if (p.to) return p.to;
    const t = p.twin; return { x: t.x + t.nx * 0.9, z: t.z + t.nz * 0.9, yaw: yawFor(t.nx, t.nz) };
  }
  ups.push(dt => {
    for (const p of dress.portals) {
      p.cool = Math.max(0, p.cool - dt);
      const rx = player.pos.x - p.x, rz = player.pos.z - p.z, s = rx * p.nx + rz * p.nz, lat = rx * p.nz - rz * p.nx;
      if (p.cool <= 0 && p.prev > 0 && s <= 0 && s > -0.7 && Math.abs(lat) < p.w / 2 + 0.05 && rx * rx + rz * rz < 4) {
        const d = portalDest(p); blink();
        player.pos.x = d.x; player.pos.z = d.z; player.yaw = d.yaw; player.pitch = Math.max(-0.4, Math.min(0.4, player.pitch));
        p.cool = 0.8; if (p.twin) p.twin.cool = 0.8; p.prev = 1;
        if (D.onTeleport) D.onTeleport();
        continue;
      }
      p.prev = s;
    }
  });

  // ---------------------------------------------------------------- doors: left ajar, swinging, creaking open
  function makeDoor(x, z, side, state) {                                  // door set into an x-aligned wall; side +1 opens towards +x
    const pv = new THREE.Group(); pv.position.set(x, 0, z - 0.5); add(pv);
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.1, 1.0), M({ map: TX.doorTexture(), roughness: 0.75 })); leaf.position.set(0, 1.05, 0.5); leaf.castShadow = true; leaf.receiveShadow = true; pv.add(leaf);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), M({ color: 0x8a6a2a, metalness: 0.9, roughness: 0.3 })); knob.position.set(-0.04 * side, 1.0, 0.88); pv.add(knob);
    const D2 = { pv, side, ang: 0, target: 0, state, x, z, cool: 6 + R() * 10, dz: null };
    if (state === 'closed' || state === 'creak') D2.sg = seg(x, z - 0.5, x, z + 0.5);
    if (state === 'ajar') { D2.ang = D2.target = 0.35 + R() * 0.4; }
    if (state === 'swing') { D2.ang = 0.25; }
    pv.rotation.y = D2.ang * side;
    dress.doors.push(D2); return D2;
  }
  ups.push(dt => {
    for (const d of dress.doors) {
      if (d.state === 'swing') { d.ang = 0.22 + Math.sin(time * 0.6 + d.z) * 0.09; }
      else if (d.state === 'creak') {
        d.cool -= dt;
        const dist = Math.hypot(player.pos.x - d.x, player.pos.z - d.z), seen = viewDot(d.x, 1.1, d.z) > 0.55;
        if (d.cool <= 0 && d.target < 0.1 && dist > 3 && dist < 13 && !seen) { d.target = 1.25; d.cool = 20 + R() * 20; AU.doorCreak(true); if (d.sg) d.sg.on = false; }
        else if (d.cool <= 0 && d.target > 0.5 && dist > 6 && !seen) { d.target = 0.05; d.cool = 12 + R() * 15; AU.doorCreak(false); }
        if (d.sg && d.ang < 0.2 && d.target < 0.1) d.sg.on = true;
        d.ang += (d.target - d.ang) * Math.min(1, dt * 0.55);
      } else d.ang += (d.target - d.ang) * Math.min(1, dt * 1.5);
      d.pv.rotation.y = d.ang * d.side;
    }
  });

  // ---------------------------------------------------------------- sight test used by everything that moves when you look away
  function viewDot(x, y, z) {
    const rx = x - camera.position.x, ry = y - camera.position.y, rz = z - camera.position.z, l = Math.hypot(rx, ry, rz) || 1;
    const fx = -Math.sin(player.yaw) * Math.cos(player.pitch), fy = Math.sin(player.pitch), fz = -Math.cos(player.yaw) * Math.cos(player.pitch);
    return (rx * fx + ry * fy + rz * fz) / l;
  }
  const SEEN = 0.5;                                                       // cos 60 degrees: a margin past the screen edge

  // ---------------------------------------------------------------- dolls and toys in the wrong places; the ones that move when you look away
  function placeDoll(x, z, yaw, o = {}) {
    const d = o.teddy ? T.makeTeddy() : T.makeDoll(Math.floor(R() * 4)); d.position.set(x, o.y || 0, z); d.rotation.y = yaw; if (o.upside) d.rotation.x = Math.PI;
    d.scale.setScalar(o.scale || 1); add(d);
    if (o.mover) dress.movers.push({ obj: d, kind: o.mover, home: new V3(x, 0, z), spots: o.spots || [], t: R() * 5, min: o.min || 2.4 });
    return d;
  }
  ups.push(dt => {
    let dg = 0;
    for (const m of dress.movers) {
      const o = m.obj, dx = player.pos.x - o.position.x, dz = player.pos.z - o.position.z, dist = Math.hypot(dx, dz);
      if (dist > 60) continue;
      const seen = viewDot(o.position.x, 0.3, o.position.z) > SEEN && dist < 30;
      if (m.kind === 'creep' && !seen) {
        if (dist > m.min) { const k = Math.min(0.85 * dt, dist - m.min) / dist; o.position.x += dx * k; o.position.z += dz * k; }
        o.rotation.y = Math.atan2(dx, dz);
      } else if (m.kind === 'turn' && !seen && dist < 12) {
        const want = Math.atan2(dx, dz); let dy = want - o.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); o.rotation.y += dy * Math.min(1, dt * 8);
      } else if (m.kind === 'hop' && !seen) {
        m.t -= dt;
        if (m.t <= 0 && dist > 4) { m.t = 5 + R() * 8; const s = m.spots[Math.floor(R() * m.spots.length)]; if (s && viewDot(s[0], 0.3, s[1]) < SEEN) { o.position.x = s[0]; o.position.z = s[1]; o.rotation.y = Math.atan2(player.pos.x - s[0], player.pos.z - s[1]); AU.thump(0.15); } }
      }
      if (m.kind === 'creep') dg = Math.max(dg, 0.55 * (1 - Math.min(1, (dist - 2) / 7)));
    }
    dress.danger = Math.max(dg, dress.danger * 0.92);
  });

  // ---------------------------------------------------------------- crows
  function perchCrow(x, y, z, yaw) {
    const c = T.makeCrow(); c.position.set(x, y, z); c.rotation.y = yaw; add(c);
    dress.crows.push({ c, base: yaw, flap: 4 + R() * 20, caw: 12 + R() * 30, ph: R() * 9, wait: 0 }); return c;
  }
  ups.push(dt => {
    for (const k of dress.crows) {
      const c = k.c, dx = player.pos.x - c.position.x, dz = player.pos.z - c.position.z, dist = Math.hypot(dx, dz);
      if (dist > 40) continue;
      let want = Math.atan2(dx, dz) - c.rotation.y; want = Math.atan2(Math.sin(want), Math.cos(want)); want = Math.max(-1.9, Math.min(1.9, want));
      const n = c.userData.neck; n.rotation.y += (want - n.rotation.y) * Math.min(1, dt * 3.5); n.rotation.z = Math.sin(time * 0.9 + k.ph) * 0.05 + (Math.sin(time * 7 + k.ph) > 0.97 ? 0.4 : 0);
      c.rotation.y += (Math.abs(want) > 1.7 ? 0.9 : 0) * dt * Math.sign(want);                         // shuffles round to keep you in view
      k.flap -= dt; k.caw -= dt;
      if (k.flap <= 0) { k.flap = 10 + R() * 25; k.fl = 0.7; if (dist < 14) AU.wingFlap(0.3 / (1 + dist * 0.15)); }
      if (k.fl > 0) { k.fl -= dt; for (const w of c.userData.wings) w.rotation.z = Math.sin(time * 40) * 0.7 * Math.min(1, k.fl * 2) * Math.sign(w.position.x); }
      if (k.caw <= 0) { k.caw = 18 + R() * 40; if (dist < 16) AU.caw(0.8 / (1 + dist * 0.12), Math.max(-1, Math.min(1, dx / (dist + 1)))); }
    }
  });
  dress.crowsScare = () => { for (const k of dress.crows) { k.fl = 1.4; } AU.wingFlap(0.8); };

  // ---------------------------------------------------------------- drips from the ceiling, with rings in a puddle and a ping
  const dropMat = new THREE.MeshBasicMaterial({ color: 0xaabdd0, transparent: true, opacity: 0.8 });
  const dropGeo = new THREE.SphereGeometry(0.018, 6, 5), ringGeo = new THREE.PlaneGeometry(1, 1);
  function leak(x, z, h) {
    const drop = new THREE.Mesh(dropGeo, dropMat); drop.scale.y = 1.8; drop.visible = false; add(drop);
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ map: DT.ringTexture(), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.018, z); add(ring);
    const pud = new THREE.Mesh(new THREE.CircleGeometry(0.55 + R() * 0.4, 20), M({ color: 0x050709, roughness: 0.06, metalness: 0.2, transparent: true, opacity: 0.9 })); pud.rotation.x = -Math.PI / 2; pud.position.set(x, 0.014, z); pud.receiveShadow = true; add(pud);
    decal(DT.stainTexture('water', 1 + Math.floor(R() * 6)), 1.8, 1.8, x, h - 0.012, z, R() * 6, Math.PI / 2);
    dress.drips.push({ x, z, h, drop, ring, y: h, vy: 0, wait: R() * 3, ring_t: 9 });
  }
  ups.push(dt => {
    for (const d of dress.drips) {
      const dist = Math.hypot(player.pos.x - d.x, player.pos.z - d.z); if (dist > 45) continue;
      if (d.wait > 0) { d.wait -= dt; if (d.wait <= 0) { d.y = d.h - 0.05; d.vy = 0; d.drop.visible = true; } }
      else { d.vy -= 9.8 * dt; d.y += d.vy * dt; d.drop.position.set(d.x, d.y, d.z);
        if (d.y <= 0.02) { d.drop.visible = false; d.wait = 1.4 + R() * 3.5; d.ring_t = 0; const dx = d.x - camera.position.x, dz = d.z - camera.position.z; const side = (dx * Math.cos(player.yaw) - dz * Math.sin(player.yaw)); AU.drip(Math.min(1, 1.2 / (1 + dist * 0.25)), Math.max(-1, Math.min(1, side / (dist + 1)))); } }
      d.ring_t += dt; const k = d.ring_t / 1.1;
      if (k < 1) { d.ring.scale.setScalar(0.1 + k * 0.7); d.ring.material.opacity = (1 - k) * 0.5; } else d.ring.material.opacity = 0;
    }
  });

  // ---------------------------------------------------------------- mist sheets
  function mistField(x0, z0, x1, z1, n, ymax = 0.75, op = 0.5) {
    const sheets = [];
    for (let i = 0; i < n; i++) {
      const s = 6 + R() * 6, m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), M({ map: DT.mistTexture(i % 5), transparent: true, opacity: op * (0.6 + R() * 0.5), depthWrite: false, color: 0x8a94a2, roughness: 1, side: THREE.DoubleSide }));
      m.rotation.x = -Math.PI / 2; m.position.set(x0 + R() * (x1 - x0), 0.1 + R() * ymax, z0 + R() * (z1 - z0)); m.rotation.z = R() * 6; add(m);
      sheets.push({ m, vx: (R() - 0.5) * 0.12, vz: (R() - 0.5) * 0.12, ph: R() * 9, base: m.material.opacity, y0: m.position.y });
    }
    ups.push(dt => {
      for (const s of sheets) {
        if (Math.abs(s.m.position.x - player.pos.x) > 60) continue;
        s.m.position.x += s.vx * dt; s.m.position.z += s.vz * dt; s.m.rotation.z += dt * 0.02; s.m.position.y = s.y0 + Math.sin(time * 0.2 + s.ph) * 0.06;
        if (s.m.position.x < x0 - 3 || s.m.position.x > x1 + 3) s.vx = -s.vx; if (s.m.position.z < z0 - 3 || s.m.position.z > z1 + 3) s.vz = -s.vz;
        s.m.material.opacity = s.base * (0.75 + 0.25 * Math.sin(time * 0.3 + s.ph));
      }
    });
  }

  // ---------------------------------------------------------------- dust motes that only show where light falls
  const DUST_N = low ? 160 : 380, dustPos = new Float32Array(DUST_N * 3), dustCol = new Float32Array(DUST_N * 3), dustVel = [];
  for (let i = 0; i < DUST_N; i++) { dustPos.set([player.pos.x + (R() - 0.5) * 18, 0.2 + R() * 3, player.pos.z + (R() - 0.5) * 18], i * 3); dustVel.push([(R() - 0.5) * 0.12, -0.01 - R() * 0.04, (R() - 0.5) * 0.12, R() * 9]); }
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3)); dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true }));
  dust.frustumCulled = false; add(dust);
  const dustLights = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];                                                  // [x, y, z, strength] updated by the zones
  dress.dustLights = dustLights;
  ups.push(dt => {
    const fx = -Math.sin(player.yaw) * Math.cos(player.pitch), fy = Math.sin(player.pitch), fz = -Math.cos(player.yaw) * Math.cos(player.pitch), cp = camera.position;
    const bulb = D.getBulbLevel ? D.getBulbLevel() : 0, flash = player.light ? 1 : 0;
    for (let i = 0; i < DUST_N; i++) {
      const v = dustVel[i]; let x = dustPos[i * 3], y = dustPos[i * 3 + 1], z = dustPos[i * 3 + 2];
      x += (v[0] + Math.sin(time * 0.4 + v[3]) * 0.03) * dt; y += v[1] * dt; z += (v[2] + Math.cos(time * 0.37 + v[3]) * 0.03) * dt;
      if (y < 0.1) y = 3.2; if (y > 3.3) y = 0.15;
      if (x < cp.x - 9) x += 18; else if (x > cp.x + 9) x -= 18; if (z < cp.z - 9) z += 18; else if (z > cp.z + 9) z -= 18;
      dustPos[i * 3] = x; dustPos[i * 3 + 1] = y; dustPos[i * 3 + 2] = z;
      let b = 0; const rx = x - cp.x, ry = y - cp.y, rz = z - cp.z, d = Math.hypot(rx, ry, rz) || 1, c = (rx * fx + ry * fy + rz * fz) / d;
      if (flash && c > 0.9 && d < 20) b += ((c - 0.9) / 0.1) * 1.3 / (1 + d * 0.15);
      b += bulb * 1.6 / (1 + 0.15 * ((x - 24) ** 2 + (y - 2.1) ** 2 + (z - 24) ** 2));
      for (const L of dustLights) b += L[3] * 1.4 / (1 + 0.2 * ((x - L[0]) ** 2 + (y - L[1]) ** 2 + (z - L[2]) ** 2));
      b = Math.min(1, b);
      dustCol[i * 3] = b * 0.95; dustCol[i * 3 + 1] = b * 0.92; dustCol[i * 3 + 2] = b * 0.82;
    }
    dustGeo.attributes.position.needsUpdate = true; dustGeo.attributes.color.needsUpdate = true;
  });

  const sky = { patch: null, lines: null, ripples: [], x: 0, z: 0, flash: 0, pend: -1, bolt: null, next: 14 + R() * 10, vol: 0 };
  // ================================================================ MAIN ROOM (x, z in 4..44)
  const ROOMH = WH;
  const main = {};
  (function buildMain() {
    const walls = rectWalls({ x0: 4, z0: 4, x1: 44, z1: 44 });
    const freeMain = (wi, u) => !((wi === 0 && [14, 34, 24, 16].some(z => Math.abs(u - z) < 1.8)) || (wi === 1 && [24, 32].some(z => Math.abs(u - z) < 1.8)) || (wi === 2 && u > 11 && u < 38) || (wi === 3 && [14, 24].some(x => Math.abs(u - x) < 1.6)));
    const Z = makeZone('main', walls, ROOMH, freeMain);
    main.zone = Z;
    Z.peels(14); Z.webs(); Z.stains(16); Z.marks(14); Z.vines(10); Z.portraits(5);
    Z.ceilingStains(5, 5, 43, 43, 9); Z.floorMold(5, 5, 43, 43, 12);
    Z.hangingVines(6, 6, 42, 42, 10); Z.flushLeaves();
    Z.mirror(3, 1.3, 2.1); Z.mirror(1, 1.2, 2.0);
    mistField(5, 5, 43, 43, low ? 7 : 14);
    // free-standing doors
    const F1 = portal({ x: 41, z: 40, nx: -1, nz: 0 }), F2 = portal({ x: 7, z: 10, nx: 1, nz: 0 }), F3 = portal({ x: 41, z: 8, nx: -1, nz: 0 });
    main.F = [F1, F2, F3];
    // a trail of dragged blood and drops leading to the first door
    const pts = [[19, 29], [23, 32], [28, 33.5], [33, 36], [38, 38.6], [40.4, 40]];
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(bx - ax, bz - az);
      decal(DT.smearTexture(1 + i), 0.9, L + 0.6, (ax + bx) / 2, 0.012, (az + bz) / 2, a, -Math.PI / 2, { opacity: 0.9 });
      if (i % 2 === 0) decal(DT.splatTexture(1 + i), 0.6, 0.6, (ax + bx) / 2 + 0.55 * Math.cos(a), 0.013, (az + bz) / 2 - 0.55 * Math.sin(a), R() * 6, -Math.PI / 2);
    }
    for (let i = 0; i < 9; i++) decal(DT.splatTexture(10 + i), 0.35 + R() * 0.3, 0.35 + R() * 0.3, 12 + R() * 28, 0.013, 14 + R() * 26, R() * 6, -Math.PI / 2, { opacity: 0.85 });
    // dolls and toys that should not be here
    placeDoll(16, 20, 0.3, { mover: 'creep', min: 2.6 });                 // creeps closer when you look away
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; placeDoll(11 + Math.cos(a) * 1.6, 30 + Math.sin(a) * 1.6, a + Math.PI, { mover: 'turn' }); }   // a ring that turns to watch you
    placeDoll(6.3, 10, -Math.PI / 2, { teddy: true, mover: 'hop', spots: [[9, 12], [12, 18], [6.5, 30], [20, 8], [30, 20], [38, 30]] });
    placeDoll(30, 12, 0, { y: ROOMH, upside: true, scale: 1.1 });          // sitting on the ceiling
    // the banquet nobody ate
    const table = T.makeTable(); table.position.set(14, 0, 12); table.rotation.y = 0.2; add(table);
    const flies = flySwarm(14, 1.0, 12, 0.5, low ? 14 : 30);
    // crossbeams with crows; chains and a swinging lamp hang from them
    const beamMat = M({ color: 0x1a120c, roughness: 1 });
    for (const bz of [9, 17, 31, 39]) { const b = new THREE.Mesh(new THREE.BoxGeometry(39.6, 0.34, 0.3), beamMat); b.position.set(24, ROOMH - 0.5, bz); b.castShadow = true; add(b); }
    for (const [bx, bz, yaw] of [[9, 9, 2.2], [20, 17, 4], [31, 17, 0.4], [14, 31, 3.3], [37, 31, 1], [24, 39, 5.2]]) perchCrow(bx, ROOMH - 0.33, bz, yaw);
    for (const [hx, hz, k] of [[12, 17, 0], [34, 31, 1], [22, 39, 2]]) hangThing(hx, ROOMH - 0.67, hz, k);
    // wet floors
    for (const [lx, lz] of [[20, 14], [30, 22], [10, 36], [38, 26], [26, 34]]) leak(lx, lz, ROOMH);
    // trees growing through a hole in the roof, rain coming down it
    buildBreach(35, 36);
    // thunder and lightning
    for (const t of [[33, 33.6, 0], [36.8, 34.3, 1], [33.4, 38.4, 2], [37.2, 38.2, 3]]) { const tr = T.deadTree(t[2] + 1, 5.2, 1); tr.position.set(t[0], 0, t[1]); tr.scale.setScalar(0.9 + R() * 0.3); add(tr); }
    decal(DT.stainTexture('rot', 3), 5, 5, 35, 0.013, 36, 0, -Math.PI / 2);        // wet soil under them
  })();

  // swinging chains with a hook, and a hanging lamp
  function hangThing(x, y, z, kind) {
    const pv = new THREE.Group(); pv.position.set(x, y, z); add(pv);
    const iron = M({ color: 0x0d0c0b, roughness: 0.6, metalness: 0.6 }), L = kind === 2 ? 0.9 : 1.2 + R() * 0.5;
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, L, 4), iron); chain.position.y = -L / 2; chain.castShadow = true; pv.add(chain);
    if (kind === 0) { const hk = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 5, 12, Math.PI * 1.5), iron); hk.position.y = -L - 0.08; pv.add(hk); }
    else if (kind === 1) { const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), new THREE.MeshBasicMaterial({ color: 0xc89a5a })); lamp.position.y = -L - 0.05; pv.add(lamp); const cap = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.12, 10), iron); cap.position.y = -L + 0.08; cap.castShadow = true; pv.add(cap); dress.swings.push({ pv, lamp, ph: R() * 9, amp: 0.05, glow: lamp }); return; }
    else { const mob = new THREE.Group(); mob.position.y = -L; pv.add(mob); for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.01), M({ color: 0x8a8070, roughness: 0.6 })); s.position.set(Math.cos(i * 1.3) * 0.18, -0.08 - (i % 2) * 0.1, Math.sin(i * 1.3) * 0.18); mob.add(s); } }
    dress.swings.push({ pv, ph: R() * 9, amp: 0.05 });
  }
  ups.push(dt => {
    const wind = 1 + 2.2 * dress.danger + (dress.gust || 0);
    for (const s of dress.swings) { s.pv.rotation.z = Math.sin(time * 1.1 + s.ph) * s.amp * wind; s.pv.rotation.x = Math.cos(time * 0.8 + s.ph * 1.7) * s.amp * 0.7 * wind; }
    dress.gust = Math.max(0, (dress.gust || 0) - dt * 0.4);
  });

  // flies: a few specks on erratic orbits and a hum that swells as you near
  function flySwarm(x, y, z, r, n) {
    const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.028, color: 0x9a9a90, transparent: true, opacity: 0.9, sizeAttenuation: true })); pts.frustumCulled = false; add(pts);
    const ph = Array.from({ length: n }, () => [R() * 9, 1.5 + R() * 3, 0.4 + R() * 0.9, R() * 9]);
    const sw = { x, y, z, r, n, pos, geo, ph }; dress.flies.push(sw); return sw;
  }
  ups.push(dt => {
    let near = 0;
    for (const s of dress.flies) {
      const d = Math.hypot(player.pos.x - s.x, player.pos.z - s.z); near = Math.max(near, 1 / (1 + d * d * 0.05));
      if (d > 30) continue;
      for (let i = 0; i < s.n; i++) { const p = s.ph[i], t = time * p[1] + p[0]; s.pos[i * 3] = s.x + Math.sin(t) * s.r * p[2] + Math.sin(t * 3.1) * 0.08; s.pos[i * 3 + 1] = s.y + Math.sin(t * 1.7 + p[3]) * 0.3 * p[2] + Math.sin(t * 5) * 0.05; s.pos[i * 3 + 2] = s.z + Math.cos(t * 1.3) * s.r * p[2] + Math.cos(t * 3.7) * 0.08; }
      s.geo.attributes.position.needsUpdate = true;
    }
    AU.setFlies(near * 1.2);
  });

  // ---------------------------------------------------------------- a hole in the roof: sky, rain, ripples, thunder and lightning
    function buildBreach(x, z) {
    sky.x = x; sky.z = z;
    sky.patch = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ color: 0x0b1018, fog: false })); sky.patch.rotation.x = Math.PI / 2; sky.patch.position.set(x, WH - 0.014, z); add(sky.patch);
    const N = low ? 40 : 90, pos = new Float32Array(N * 6), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    sky.lines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0x9fb3cc, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })); sky.lines.frustumCulled = false; add(sky.lines);
    sky.drops = Array.from({ length: N }, () => ({ x: (R() - 0.5) * 3.1, z: (R() - 0.5) * 3.1, y: R() * WH, v: 8 + R() * 3 })); sky.pos = pos; sky.geo = geo;
    const pud = new THREE.Mesh(new THREE.CircleGeometry(2.0, 28), M({ color: 0x04060a, roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.92 })); pud.rotation.x = -Math.PI / 2; pud.position.set(x, 0.012, z); pud.receiveShadow = true; add(pud);
    for (let i = 0; i < (low ? 6 : 12); i++) { const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ map: DT.ringTexture(), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); m.rotation.x = -Math.PI / 2; add(m); sky.ripples.push({ m, t: R(), x: 0, z: 0 }); }
    sky.amb = []; scene.traverse(o => { if (o.isAmbientLight || o.isHemisphereLight) sky.amb.push({ o, base: o.intensity, col: o.color.clone() }); });
  }
  const BOLT_STRONG = [[1, 0.07], [0.12, 0.09], [0.8, 0.1], [0.2, 0.18]], BOLT_SOFT = [[0.22, 0.9], [0, 0.6]];     // the soft one is used when flashing lights are off
  ups.push(dt => {
    if (!sky.patch) return;
    const inMain = player.pos.x < 60, dx = player.pos.x - sky.x, dz = player.pos.z - sky.z, dist = Math.hypot(dx, dz);
    AU.setRain(inMain ? 0.25 + 1.3 / (1 + dist * 0.3) : 0.12);
    if (inMain || sky.flash > 0) {
      for (let i = 0; i < sky.drops.length; i++) {
        const d = sky.drops[i]; d.y -= d.v * dt; if (d.y < 0) { d.y = WH - 0.05; if (R() < 0.15) { const rp = sky.ripples[Math.floor(R() * sky.ripples.length)]; rp.t = 0; rp.x = sky.x + d.x * 0.9; rp.z = sky.z + d.z * 0.9; } }
        sky.pos.set([sky.x + d.x, d.y, sky.z + d.z, sky.x + d.x, d.y + 0.5, sky.z + d.z], i * 6);
      }
      sky.geo.attributes.position.needsUpdate = true;
      sky.lines.material.opacity = 0.3 + 0.5 * sky.flash;
      for (const rp of sky.ripples) { rp.t += dt * 1.4; if (rp.t < 1) { rp.m.position.set(rp.x, 0.02, rp.z); rp.m.scale.setScalar(0.05 + rp.t * 0.5); rp.m.material.opacity = (1 - rp.t) * 0.55; } else rp.m.material.opacity = 0; }
    }
    // lightning: wait for the flashing lights to be quiet, then one brief double flash (or a slow soft one), then thunder
    if (sky.pend >= 0) {
      sky.pend -= dt;
      if (sky.pend <= 0 && !D.flashQuiet()) sky.pend = 0.15;
      else if (sky.pend <= 0) { sky.pend = -1; sky.bolt = { q: D.strobeOk() ? BOLT_STRONG : BOLT_SOFT, i: 0, t: 0 }; D.holdFlashes(1.6); setTimeout(() => AU.thunder(), 500 + Math.random() * 2200); dress.gust = 1.2; if (dress.crowsScare && R() < 0.4) dress.crowsScare(); }
    } else if (!sky.bolt) {
      sky.next -= dt;
      if (sky.next <= 0) { sky.next = 16 + R() * 28; sky.pend = 1.1; D.holdFlashes(1.1 + 1.4); }
    }
    let lvl = 0;
    if (sky.bolt) {
      const b = sky.bolt, [target, dur] = b.q[b.i]; b.t += dt;
      const prev = b.i ? b.q[b.i - 1][0] : 0, k = Math.min(1, b.t / dur); lvl = D.strobeOk() ? target : prev + (target - prev) * k;
      if (b.t >= dur) { b.i++; b.t = 0; if (b.i >= b.q.length) sky.bolt = null; }
    }
    sky.flash += (lvl - sky.flash) * Math.min(1, dt * (D.strobeOk() ? 60 : 6));
    const f = inMain ? sky.flash : 0;
    for (const a of sky.amb) a.o.intensity = a.base + f * (a.o.isAmbientLight ? 0.9 : 0.7);
    sky.patch.material.color.setRGB(0.04 + f * 0.8, 0.06 + f * 0.85, 0.09 + f * 1.0);
    dress.lightning = f;
  });

  // ================================================================ WING A: the long hall (x 100..103.4, z 100..160)
  const hall = { x0: 100, x1: 103.4, z0: 100, z1: 160, doorsW: [108, 117, 126, 135, 144, 153], lampZ: [106, 118, 130, 142, 154] };
  (function buildHall() {
    const { x0, x1, z0, z1 } = hall, midx = (x0 + x1) / 2, W = x1 - x0, L = z1 - z0;
    slab(x0, z0, x1, z1, 0, true, floorMat(W, L)); slab(x0, z0, x1, z1, WH, false, ceilMat(W, L));
    const runner = new THREE.Mesh(new THREE.PlaneGeometry(1.3, L - 2), M({ color: 0x3a0e13, roughness: 1 })); runner.rotation.x = -Math.PI / 2; runner.position.set(midx, 0.012, (z0 + z1) / 2); runner.receiveShadow = true; add(runner);
    const mat = wallMat(35, 22, 22, 13, 9);
    const east = z => z + 4.5, states = ['closed', 'ajar', 'creak', 'swing', 'creak', 'ajar'];
    const opens = [[], []];
    hall.doorsW.forEach((dz, i) => { opens[0].push([dz, states[i]]); opens[1].push([east(dz), states[(i + 3) % 6]]); });
    const niche = [M({ color: 0x070605, roughness: 1 }), M({ map: TX.wallTexture(150, 18, 14, 11), roughness: 1 })];
    for (const side of [0, 1]) {
      const x = side ? x1 : x0, nx = side ? 1 : -1;                         // niche opens away from the hall: nx is the direction the niche extends
      let cur = z0;
      for (const [dz, st] of opens[side]) {
        wallBox(x, cur, x, dz - 0.55, 0, WH, mat); wallBox(x, dz - 0.55, x, dz + 0.55, 2.2, WH - 2.2, mat, false); cur = dz + 0.55;
        wallBox(x, dz - 0.55, x + nx * 2, dz - 0.55, 0, WH, niche[1]); wallBox(x, dz + 0.55, x + nx * 2, dz + 0.55, 0, WH, niche[1]); wallBox(x + nx * 2, dz - 0.55, x + nx * 2, dz + 0.55, 0, WH, niche[1]);
        slab(Math.min(x, x + nx * 2), dz - 0.55, Math.max(x, x + nx * 2), dz + 0.55, 0.005, true, niche[0]); slab(Math.min(x, x + nx * 2), dz - 0.55, Math.max(x, x + nx * 2), dz + 0.55, WH - 0.005, false, niche[0]);
        const d = makeDoor(x, dz, -nx, st); d.pv.position.z = dz - 0.5;
        const k = (dz | 0) % 5;                                                // what is waiting in the closet
        if (k === 0) placeDoll(x + nx * 1.4, dz, nx > 0 ? -Math.PI / 2 : Math.PI / 2, {});
        else if (k === 1) perchCrow(x + nx * 1.4, 1.0, dz, nx > 0 ? -Math.PI / 2 : Math.PI / 2);
        else if (k === 2) decal(DT.markTexture('hands', (dz | 0) + 3), 1.0, 0.5, x + nx * 1.98 - nx * 0.02, 1.2, dz, Math.atan2(-nx, 0));
        else if (k === 3) placeDoll(x + nx * 1.3, dz + 0.2, 0.3, { teddy: true });
      }
      wallBox(x, cur, x, z1, 0, WH, mat);
    }
    wallBox(x0, z0, x1, z0, 0, WH, mat); wallBox(x0, z1, midx - 0.7, z1, 0, WH, mat); wallBox(midx + 0.7, z1, x1, z1, 0, WH, mat); wallBox(midx - 0.7, z1, midx + 0.7, z1, 2.4, WH - 2.4, mat, false);
    // surfaces (inward walls), leaving the doorways, mirrors and lamps clear
    const walls = [{ a: [x0, z0], b: [x0, z1], n: [1, 0] }, { a: [x1, z0], b: [x1, z1], n: [-1, 0] }];
    const free = (wi, u) => { const zz = z0 + u; return !(opens[wi].some(([dz]) => Math.abs(zz - dz) < 1.1)); };
    const Z = makeZone('hall', walls, WH, free, M({ map: TX.wallTexture(35, 22, 22, 13), roughness: 0.9, side: THREE.DoubleSide }));
    for (const [wi, zz] of [[0, 130.5], [1, 139.5]]) { const u = zz - z0; Z.reserve(wi, u, 0.75); hangMirror(walls[wi], u, 1.45, 1.1, 1.9); }
    Z.portraits(16); Z.marks(8); Z.stains(10); Z.peels(10); Z.vines(5); Z.webs(); Z.ceilingStains(x0, z0, x1, z1, 8); Z.hangingVines(x0 + 0.3, z0, x1 - 0.3, z1, 7); Z.flushLeaves();
    mistField(x0 - 1, z0, x1 + 1, z1, low ? 3 : 7, 0.5, 0.45);
    for (const lz of [112, 128, 146]) leak(midx + (R() - 0.5) * 1.5, lz, WH);
    // hanging lamps with two real lights that slide between them so there are never more than two
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
    hall.lampZ.forEach((lz, i) => {
      const pv = new THREE.Group(); pv.position.set(midx, WH, lz); add(pv);
      const iron = M({ color: 0x0d0c0b, roughness: 0.6, metalness: 0.6 }), ch = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.7, 4), iron); ch.position.y = -0.35; pv.add(ch);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), lampMat.clone()); b.position.y = -0.78; pv.add(b);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.14, 12), iron); cap.position.y = -0.62; cap.castShadow = true; pv.add(cap);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.softDotTexture(), color: 0xffb060, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.55, fog: false })); halo.scale.set(1.8, 1.8, 1); halo.position.y = -0.78; pv.add(halo);
      dress.swings.push({ pv, ph: i * 1.7, amp: 0.035 }); dress.lamps.push({ pv, b, halo, z: lz, i });
    });
    hall.lights = [0, 1].map(() => { const l = new THREE.PointLight(0xffb870, 0, 16, 2); l.position.set(midx, WH - 0.9, z0); add(l); return l; });
    // ceiling ribs with crows
    for (const bz of [112, 124, 136, 148]) { const b = new THREE.Mesh(new THREE.BoxGeometry(W, 0.3, 0.28), M({ color: 0x1a120c, roughness: 1 })); b.position.set(midx, WH - 0.45, bz); b.castShadow = true; add(b); if (R() < 0.8) perchCrow(midx + (R() - 0.5) * 1.6, WH - 0.3, bz, R() * 6); }
    // things in the wrong place, all down the middle of the carpet
    placeDoll(midx, 122.5, 0, { mover: 'turn' }); placeDoll(midx - 0.6, 140, Math.PI, { mover: 'creep', min: 3 }); placeDoll(x1 - 0.35, 114, -Math.PI / 2, { teddy: true, mover: 'hop', spots: [[x0 + 0.4, 120], [x1 - 0.4, 150], [midx, 108], [x0 + 0.5, 138]] });
    // drag marks on the carpet, from one closet to the other side
    const tr = [[midx - 0.2, 126], [midx, 123], [midx + 0.3, 119], [midx + 0.2, 115], [midx - 0.1, 111]];
    for (let i = 0; i < tr.length - 1; i++) { const [ax, az] = tr[i], [bx, bz] = tr[i + 1], Ll = Math.hypot(bx - ax, bz - az); decal(DT.smearTexture(20 + i), 0.8, Ll + 0.5, (ax + bx) / 2, 0.016, (az + bz) / 2, Math.atan2(bx - ax, bz - az), -Math.PI / 2, { opacity: 0.9 }); }
    // portals: in from the main room (south end), and a door at the north end that puts you back at the start
    const E = portal({ x: midx, z: z1 - 0.7, nx: 0, nz: -1, w: 1.3, h: 2.3 }); link(main.F[0], E);
    portal({ x: midx, z: z0 + 1.1, nx: 0, nz: 1, w: 1.5, h: 2.4, to: { x: midx, z: z1 - 3, yaw: 0 } });
    hall.entry = { x: midx, z: z1 - 1.3 };
  })();
  ups.push(dt => {
    if (!hall.lights) return;
    const pz = player.pos.z, inHall = player.pos.x > 95 && player.pos.x < 106 && pz > 95 && pz < 165;
    for (const par of [0, 1]) {
      let best = null; for (const l of dress.lamps) if (l.i % 2 === par && (!best || Math.abs(l.z - pz) < Math.abs(best.z - pz))) best = l;
      const L = hall.lights[par]; if (!best) continue;
      const k = inHall ? Math.max(0, 1 - Math.abs(best.z - pz) / 12) : 0;
      L.position.set(best.pv.position.x + best.pv.rotation.z * 0.8, WH - 0.9, best.z + best.pv.rotation.x * 0.8); L.intensity = 90 * k * (0.9 + 0.1 * Math.sin(time * 9 + par * 3));
      D.dustLights && (dustLights[par] = [L.position.x, WH - 0.9, L.position.z, 0.8 * k]);
    }
  });

  // ================================================================ WING B: the cramped corridor (cells 1.4 m, 2.0 m ceiling)
  const corr = { cs: 1.4, ox: 160, oz: 160, h: 2.0 };
  (function buildCorridor() {
    const { cs, ox, oz, h } = corr, cells = new Set(), list = [];
    let cx = 0, cz = 0; const step = (dx, dz, n) => { for (let i = 0; i < n; i++) { cx += dx; cz += dz; cells.add(`${cx},${cz}`); list.push([cx, cz]); } };
    cells.add('0,0'); list.push([0, 0]);
    step(0, -1, 10); step(1, 0, 8); step(0, -1, 9); step(-1, 0, 6); step(0, -1, 10); step(1, 0, 9);
    const ctr = c => [ox + c[0] * cs, oz + c[1] * cs];
    const mat = wallMat(150, 18, 20, 11, 1.4), floorM = M({ map: TX.floorTexture(0.35, 0.35), roughness: 0.8 }), ceilM = M({ map: TX.ceilingTexture(0.35, 0.35), roughness: 1 });
    const fl = new THREE.InstancedMesh(new THREE.PlaneGeometry(cs, cs), floorM, list.length), cl = new THREE.InstancedMesh(new THREE.PlaneGeometry(cs, cs), ceilM, list.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), qa = new THREE.Quaternion().setFromAxisAngle(new V3(1, 0, 0), -Math.PI / 2), qb = new THREE.Quaternion().setFromAxisAngle(new V3(1, 0, 0), Math.PI / 2), one = new V3(1, 1, 1);
    list.forEach((c, i) => { const [x, z] = ctr(c); m4.compose(new V3(x, 0, z), qa, one); fl.setMatrixAt(i, m4); m4.compose(new V3(x, h, z), qb, one); cl.setMatrixAt(i, m4); });
    fl.receiveShadow = true; cl.receiveShadow = true; add(fl); add(cl);
    const edges = [];
    for (const c of list) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (cells.has(`${c[0] + dx},${c[1] + dz}`)) continue;
      const [x, z] = ctr(c), ex = x + dx * cs / 2, ez = z + dz * cs / 2, a = dx ? [ex, ez - cs / 2] : [ex - cs / 2, ez], b = dx ? [ex, ez + cs / 2] : [ex + cs / 2, ez];
      wallBox(a[0], a[1], b[0], b[1], 0, h, mat); edges.push({ a, b, n: [-dx, -dz] });
    }
    // the start frame, hanging webs across the passage, marks and mould, a drip or three
    const [sx, sz] = ctr([0, 0]); const E2 = portal({ x: sx, z: sz + 0.05, nx: 0, nz: -1, w: 1.1, h: 1.95 }); link(main.F[1], E2);
    corr.entry = { x: sx, z: sz };
    const Zc = makeZone('corr', edges, h, () => true, M({ map: TX.wallTexture(150, 18, 20, 11), roughness: 0.9, side: THREE.DoubleSide }), 0.45);
    Zc.marks(10); Zc.stains(10); Zc.vines(6); Zc.flushLeaves();
    for (let i = 4; i < list.length - 2; i += 6) { const [x, z] = ctr(list[i]); const nx = list[i + 1][0] - list[i][0]; const w = decal(DT.webTexture(true, i), 1.3, 1.3, x, 1.2, z, nx ? Math.PI / 2 : 0, 0, { opacity: 0.8 }); w.material.side = THREE.DoubleSide; }
    for (let i = 3; i < list.length; i += 9) { const [x, z] = ctr(list[i]); leak(x, z, h); }
    mistField(ox - 6, oz - 40, ox + 20, oz + 2, low ? 3 : 5, 0.3, 0.55);
    // fresh drag marks all the way down, and a doll in a corner of the passage
    for (let i = 1; i < list.length - 1; i += 2) { const [ax, az] = ctr(list[i]), [bx, bz] = ctr(list[i + 1]); decal(DT.smearTexture(30 + i), 0.7, cs + 0.3, (ax + bx) / 2, 0.014, (az + bz) / 2, Math.atan2(bx - ax, bz - az), -Math.PI / 2, { opacity: 0.85 }); }
    const [dx0, dz0] = ctr(list[22]); placeDoll(dx0 - 0.3, dz0, Math.PI / 2, { mover: 'turn' });
    const [dx1, dz1] = ctr(list[39]); placeDoll(dx1 + 0.2, dz1, 0, { mover: 'creep', min: 2.0 });
    const [px, pz] = ctr(list[30]); placeDoll(px, pz, 0, { teddy: true, mover: 'hop', spots: list.slice(8, 50).filter((_, i) => i % 5 === 0).map(ctr) });
    const [fx, fz] = ctr(list[45]); const tab = T.makeTable(); tab.scale.set(0.5, 0.5, 0.5); tab.position.set(fx, 0, fz); tab.rotation.y = Math.PI / 2; add(tab); flySwarm(fx, 0.5, fz, 0.35, low ? 10 : 20);
    for (const i of [14, 26, 44]) { const [x, z] = ctr(list[i]); perchCrow(x - 0.55, 1.5, z, 1.6); }
    // dead end: a mirror on the last wall
    const last = list[list.length - 1], [lx, lz] = ctr(last); const dead = { a: [lx + cs / 2, lz - 0.7], b: [lx + cs / 2, lz + 0.7], n: [-1, 0] };
    hangMirror(dead, 0.7, 1.15, 0.9, 1.7);
    corr.light = new THREE.PointLight(0xc88a60, 0, 12, 2); add(corr.light);
    corr.cells = list.map(ctr);
  })();
  ups.push(dt => {
    if (!corr.light) return;
    const near = corr.cells.reduce((b, c) => { const d = Math.hypot(c[0] - player.pos.x, c[1] - player.pos.z); return d < b.d ? { d, c } : b; }, { d: 99, c: null });
    const inC = near.d < 4 && player.pos.x > 140;
    if (inC) corr.light.position.set(near.c[0], 1.7, near.c[1]);
    corr.light.intensity += ((inC ? 14 * (0.85 + 0.15 * Math.sin(time * 13) * Math.sin(time * 3.1)) : 0) - corr.light.intensity) * Math.min(1, dt * 6);
  });

  // ================================================================ WING C: the impossible, off-scale room
  const room = { poly: [[200, 100], [240, 103], [237, 140], [204, 136]], H: 9.5 };
  (function buildRoom() {
    const P = room.poly, H = room.H, mat = wallMat(35, 22, 22, 13, 14);
    const walls = [];
    for (let i = 0; i < 4; i++) {
      const a = P[i], b = P[(i + 1) % 4]; wallBox(a[0], a[1], b[0], b[1], 0, H, mat);
      const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); walls.push({ a, b, n: [dz / l, -dx / l] });
    }
    // make every normal point inward (the centre is inside)
    const cx = (P[0][0] + P[2][0]) / 2, cz = (P[0][1] + P[2][1]) / 2;
    for (const w of walls) { const m = wp(w, wl(w) / 2, 0, 0); if ((cx - m.x) * w.n[0] + (cz - m.z) * w.n[1] < 0) w.n = [-w.n[0], -w.n[1]]; }
    const fm = floorMat(40, 40); const f = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(P.map(p => new THREE.Vector2(p[0], -p[1])))), fm); f.rotation.x = -Math.PI / 2; f.position.y = 0; f.receiveShadow = true; add(f);
    const cm = ceilMat(40, 40); cm.side = THREE.DoubleSide; const c = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(P.map(p => new THREE.Vector2(p[0], -p[1])))), cm); c.rotation.x = -Math.PI / 2; c.position.y = H; add(c);
    // the doors: a normal one you came in by, a giant one, and a tiny one at floor level
    const south = walls[2], north = walls[0], west = walls[3];
    const pS = wp(south, wl(south) / 2, 0, 0.8), E3 = portal({ x: pS.x, z: pS.z, nx: south.n[0], nz: south.n[1], w: 1.1, h: 2.2 }); link(main.F[2], E3);
    const pG = wp(north, wl(north) * 0.6, 0, 0.8), G = portal({ x: pG.x, z: pG.z, nx: north.n[0], nz: north.n[1], w: 2.6, h: 6.6 });
    const pM = wp(west, wl(west) * 0.5, 0, 0.8), Mouse = portal({ x: pM.x, z: pM.z, nx: west.n[0], nz: west.n[1], w: 0.6, h: 0.72, ajar: false });
    G.to = { x: pM.x + west.n[0] * 1.0, z: pM.z + west.n[1] * 1.0, yaw: yawFor(west.n[0], west.n[1]) };
    Mouse.to = { x: main.F[2].x + main.F[2].nx * 0.9, z: main.F[2].z + main.F[2].nz * 0.9, yaw: yawFor(main.F[2].nx, main.F[2].nz) };
    room.entry = { x: pS.x + south.n[0], z: pS.z + south.n[1] };
    // off-scale furniture: a giant chair, a tiny table set for tea, stairs bolted to the ceiling
    const wood = M({ color: 0x3a2517, roughness: 0.8 }), S = 3.4, ch = new THREE.Group(); ch.position.set(cx - 5, 0, cz - 2); ch.rotation.y = 0.7; add(ch);
    const part = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w * S, h * S, d * S), wood); m.position.set(x * S, y * S, z * S); m.castShadow = true; m.receiveShadow = true; ch.add(m); };
    part(0.5, 0.45, 0.5, 0, 0.48, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) part(0.06, 0.45, 0.06, sx * 0.22, 0.22, sz * 0.22); part(0.5, 0.7, 0.05, 0, 0.95, -0.22);
    const tb = new THREE.Group(); tb.position.set(cx + 7, 0, cz + 6); add(tb); tb.scale.setScalar(0.34);
    const tt = T.makeTable(); tb.add(tt);
    placeDoll(cx + 7.4, cz + 5.2, Math.PI, { scale: 0.7 });
    for (let i = 0; i < 9; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.3, 0.7), wood); s.position.set(cx + 3 + i * 0.5, H - 0.15 - i * 0.3, cz - 6 + i * 0.7); s.castShadow = true; add(s); }
    // writing on the walls at giant size, a long drift of rotting petals, drips from 9 metres up
    const Zr = makeZone('room', walls, H, (wi, u) => !(wi === 0 && Math.abs(u / wl(walls[0]) - 0.6) < 0.12) && !(wi === 3 && Math.abs(u / wl(walls[3]) - 0.5) < 0.05), M({ map: TX.wallTexture(35, 22, 22, 13), roughness: 0.9, side: THREE.DoubleSide }), 2.2);
    Zr.marks(6); Zr.stains(10); Zr.peels(8); Zr.vines(5); Zr.webs(); Zr.flushLeaves(); Zr.portraits(4);
    for (let i = 0; i < 3; i++) leak(cx - 8 + i * 8, cz + R() * 8, H);
    mistField(P[0][0], P[0][1], P[2][0], P[2][1], low ? 3 : 6, 1.2, 0.5);
    hangThing(cx, H, cz, 1);
    const L = new THREE.PointLight(0xffd9a8, 0, 60, 2); L.position.set(cx, 5.5, cz); add(L); room.light = L; room.cx = cx; room.cz = cz;
    for (const [rx, rz] of [[205, 108], [233, 110], [208, 132], [232, 134]]) perchCrow(rx, 0.0 + 2.2, rz, R() * 6);
  })();
  ups.push(dt => {
    if (!room.light) return;
    const inR = player.pos.x > 190 && player.pos.x < 250;
    room.light.intensity += ((inR ? 380 * (0.9 + 0.1 * Math.sin(time * 5.3)) : 0) - room.light.intensity) * Math.min(1, dt * 4);
    if (inR) dustLights[2] = [room.cx, 5.5, room.cz, 0.6]; else dustLights[2] = [0, 0, 0, 0];
  });

  // ---------------------------------------------------------------- fog thickness by place; the bulb's pendulum
  let fogK = 0.02;
  ups.push(dt => {
    const x = player.pos.x, want = x < 90 ? 0.02 : x < 150 ? 0.027 : x < 190 ? 0.05 : 0.016;
    fogK += (want - fogK) * Math.min(1, dt * 0.8);
    if (scene.fog) scene.fog.density = fogK * (1 + 0.22 * Math.sin(time * 0.17) + 0.08 * Math.sin(time * 0.53)) * (x < 90 ? 1 : 1);
    const B = D.getBulb && D.getBulb();
    if (B && B.cord) {
      const wind = 1 + 2.2 * dress.danger + (dress.gust || 0), a = Math.sin(time * 0.95) * 0.04 * wind + Math.sin(time * 2.3) * 0.01, b2 = Math.cos(time * 0.8) * 0.035 * wind;
      const dir = new V3(Math.sin(a), -1, Math.sin(b2)).normalize(), piv = new V3(B.x, WH, B.z);
      B.bulb.position.copy(piv).addScaledVector(dir, 1.25); B.light.position.copy(piv).addScaledVector(dir, 1.35);
      B.cord.position.copy(piv).addScaledVector(dir, 0.6); B.cord.quaternion.setFromUnitVectors(new V3(0, -1, 0), dir);
    }
  });

  dress.update = dt => { time += dt; dress.time = time; for (const f of ups) f(dt, time); };
  dress.main = main; dress.hall = hall; dress.corr = corr; dress.room = room; dress.sky = sky; dress.fig = fig;
  dress.goto = name => {                                                  // test helper: stand at a wing
    const P = { hall: [hall.entry.x, hall.entry.z, 0], corr: [corr.entry.x, corr.entry.z - 1.0, 0], room: [room.entry.x, room.entry.z, yawFor(0, -1)] }[name];
    if (P) { player.pos.x = P[0]; player.pos.z = P[1]; player.yaw = P[2]; }
  };
  return dress;
}
