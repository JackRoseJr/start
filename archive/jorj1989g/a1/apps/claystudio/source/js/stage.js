// Scene, camera and touch: one finger drags things or orbits empty space,
// two fingers zoom and pan. Renders on demand; the clay "boils" at 12 fps.
import { THREE } from './three-loader.js';
import { makeRenderer, makeLights, clayUniforms } from './clay.js';

export class Stage {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = makeRenderer(canvas);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
    this.lights = makeLights(this.scene);
    this.orbit = { target: new THREE.Vector3(0, 0.6, 0), dist: 7, yaw: 0, pitch: 0.42, minDist: 1.2, maxDist: 30 };
    this.handler = null;
    this.pointers = new Map();
    this.ray = new THREE.Raycaster();
    this.dirty = true;
    this.tickers = new Set();
    this.before = [];
    this.lastStep = -1;
    this.wobble = true;
    this.frameStep = 0;
    this._resize = () => this.resize();
    window.addEventListener('resize', this._resize);
    window.addEventListener('orientationchange', () => setTimeout(this._resize, 200));
    this.resize();
    this.bindPointers();
    this.updateCamera();
    const loop = (t) => { requestAnimationFrame(loop); this.frame(t); };
    requestAnimationFrame(loop);
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // portrait phones: widen the view a little so the stage fits
    this.camera.fov = w < h ? 55 : 45;
    this.camera.updateProjectionMatrix();
    this.dirty = true;
  }

  updateCamera() {
    const o = this.orbit;
    o.pitch = THREE.MathUtils.clamp(o.pitch, -0.15, 1.45);
    o.dist = THREE.MathUtils.clamp(o.dist, o.minDist, o.maxDist);
    const c = Math.cos(o.pitch);
    this.camera.position.set(o.target.x + o.dist * c * Math.sin(o.yaw), o.target.y + o.dist * Math.sin(o.pitch), o.target.z + o.dist * c * Math.cos(o.yaw));
    this.camera.lookAt(o.target);
    this.dirty = true;
  }

  getView() { const o = this.orbit; return { t: o.target.toArray(), d: o.dist, y: o.yaw, p: o.pitch }; }
  setView(v) { if (!v) return; const o = this.orbit; o.target.fromArray(v.t); o.dist = v.d; o.yaw = v.y; o.pitch = v.p; this.updateCamera(); }

  frame(t) {
    // stepped clay time: 12 steps per second
    const step = Math.floor(t / (1000 / 12));
    if (step !== this.lastStep) {
      this.lastStep = step;
      if (this.wobble) { clayUniforms.uWobbleSeed.value = (step % 997) * 0.37; this.dirty = true; }
      this.frameStep++;
      for (const f of this.tickers) f(step);
    }
    if (this.dirty && !this.paused) { this.dirty = false; this.render(); }
  }

  render() { for (const f of this.before) f(); this.renderer.render(this.scene, this.camera); }

  // ---------- picking
  setRay(x, y) {
    const r = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(ndc, this.camera);
    this.ray.camera = this.camera;
    return this.ray;
  }
  pick(x, y, objects, recursive = true) {
    this.setRay(x, y);
    const hits = this.ray.intersectObjects(objects, recursive);
    return hits.find((h) => h.object.visible && !h.object.userData.noPick) || null;
  }
  rayPlane(x, y, plane) {
    this.setRay(x, y);
    const p = new THREE.Vector3();
    return this.ray.ray.intersectPlane(plane, p) ? p : null;
  }

  // ---------- touch
  bindPointers() {
    const el = this.canvas;
    el.addEventListener('pointerdown', (e) => this.down(e));
    el.addEventListener('pointermove', (e) => this.move(e));
    el.addEventListener('pointerup', (e) => this.up(e));
    el.addEventListener('pointercancel', (e) => this.up(e, true));
    el.addEventListener('wheel', (e) => { e.preventDefault(); this.orbit.dist *= e.deltaY > 0 ? 1.1 : 0.9; this.updateCamera(); }, { passive: false });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  down(e) {
    this.canvas.setPointerCapture(e.pointerId);
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() });
    if (this.pointers.size === 1) {
      this.gesture = { kind: 'pending', moved: false };
      const info = this.info(e);
      if (this.handler && this.handler.onDown && this.handler.onDown(info)) this.gesture.kind = 'handler';
      else this.gesture.kind = 'orbit';
    } else if (this.pointers.size === 2) {
      if (this.gesture && this.gesture.kind === 'handler' && this.gesture.moved && this.handler.onDragEnd) this.handler.onDragEnd(this.info(e));
      const [a, b] = [...this.pointers.values()];
      this.gesture = { kind: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, moved: true };
    }
  }

  move(e) {
    const p = this.pointers.get(e.pointerId);
    if (!p || !this.gesture) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    const g = this.gesture;
    if (g.kind === 'pinch' && this.pointers.size >= 2) {
      const [a, b] = [...this.pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      if (d > 10) this.orbit.dist *= g.d / d;
      this.pan(mx - g.mx, my - g.my);
      g.d = d; g.mx = mx; g.my = my;
      this.updateCamera();
      return;
    }
    if (!g.moved && Math.hypot(e.clientX - p.sx, e.clientY - p.sy) < 8) return;
    const first = !g.moved; g.moved = true;
    if (g.kind === 'handler') {
      const info = this.info(e); info.dx = dx; info.dy = dy;
      if (first && this.handler.onDragStart) this.handler.onDragStart(info);
      if (this.handler.onDrag) this.handler.onDrag(info);
      this.dirty = true;
    } else if (g.kind === 'orbit') {
      this.orbit.yaw -= dx * 0.008; this.orbit.pitch += dy * 0.006; this.updateCamera();
    }
  }

  up(e, cancel) {
    const p = this.pointers.get(e.pointerId);
    this.pointers.delete(e.pointerId);
    if (!p || !this.gesture) return;
    const g = this.gesture;
    if (g.kind === 'pinch') { if (this.pointers.size === 0) this.gesture = null; return; }
    if (this.pointers.size > 0) return;
    const info = this.info(e);
    if (!g.moved && !cancel) { if (this.handler && this.handler.onTap) this.handler.onTap(info); }
    else if (g.kind === 'handler' && this.handler.onDragEnd) this.handler.onDragEnd(info);
    this.gesture = null;
    this.dirty = true;
  }

  info(e) { return { x: e.clientX, y: e.clientY, e }; }

  pan(dx, dy) {
    const o = this.orbit, k = o.dist * 0.0016;
    const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrix, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(this.camera.matrix, 1);
    o.target.addScaledVector(right, -dx * k).addScaledVector(up, dy * k);
    o.target.y = THREE.MathUtils.clamp(o.target.y, -2, 8);
  }

  /** Snapshot of the canvas as a small JPEG data URL. */
  thumb(w = 72, h = 96) {
    this.render();
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const src = this.canvas, sw = src.width, sh = src.height;
    const s = Math.min(sw / w, sh / h);
    c.getContext('2d').drawImage(src, (sw - w * s) / 2, (sh - h * s) / 2, w * s, h * s, 0, 0, w, h);
    return c.toDataURL('image/jpeg', 0.7);
  }
}

// ---------- selection glow (materials are shared, so swap to a glowing copy)
const glowCache = new Map();
export function setGlow(obj, on) {
  if (!obj) return;
  obj.traverse((m) => {
    if (!m.isMesh || m.userData.noGlow) return;
    if (on) {
      if (m.userData.baseMat) return;
      m.userData.baseMat = m.material;
      let g = glowCache.get(m.material.uuid);
      if (!g) { g = m.material.clone(); g.onBeforeCompile = m.material.onBeforeCompile; g.customProgramCacheKey = m.material.customProgramCacheKey; g.emissive = new THREE.Color(0x2277ff); g.emissiveIntensity = 0.45; glowCache.set(m.material.uuid, g); }
      m.material = g;
    } else if (m.userData.baseMat) { m.material = m.userData.baseMat; delete m.userData.baseMat; }
  });
}
export function glowOne(mesh, on) {
  if (!mesh || !mesh.isMesh) return;
  // only this mesh (not its children)
  const kids = mesh.children; mesh.children = [];
  setGlow(mesh, on); mesh.children = kids;
}
