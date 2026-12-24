// Renderer, orbit camera, touch gestures and picture capture.
import * as THREE from 'three';

export class Engine {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.ratio = Math.min(2, window.devicePixelRatio || 1);
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // studio look: filmic tone curve so bright paper keeps its folds and shadows stay soft
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 120);
    this.cam = { t: [0, 1, 0], theta: 0, phi: 1.2, dist: 10 };
    this.ray = new THREE.Raycaster();
    this.handler = null; // set by the app: down(ev) -> {move, up, cancel} | null ; tap(ev)
    this.slow = 0;
    this.frames = 0;
    this.bind();
    new ResizeObserver(() => this.resize()).observe(canvas.parentElement);
    this.resize();
  }

  // A set picture size for making video files.
  fixed(w, h) {
    this.isFixed = true;
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 0.8 ? 52 : 42;
    this.camera.updateProjectionMatrix();
  }

  unfix() {
    this.isFixed = false;
    this.renderer.setPixelRatio(this.ratio);
    this.resize();
  }

  resize() {
    if (this.isFixed) return;
    const { clientWidth: w, clientHeight: h } = this.canvas.parentElement;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep the stage visible on narrow portrait screens
    this.camera.fov = w / h < 0.8 ? 52 : 42;
    this.camera.updateProjectionMatrix();
    this.render();
  }

  setCam(c) { Object.assign(this.cam, { t: [...c.t], theta: c.theta, phi: c.phi, dist: c.dist }); this.place(); }
  getCam() { const c = this.cam; return { t: [...c.t], theta: c.theta, phi: c.phi, dist: c.dist }; }

  place() {
    const { t, theta, phi, dist } = this.cam;
    this.camera.position.set(
      t[0] + dist * Math.sin(phi) * Math.sin(theta),
      t[1] + dist * Math.cos(phi),
      t[2] + dist * Math.sin(phi) * Math.cos(theta));
    this.camera.lookAt(t[0], t[1], t[2]);
    this.camera.updateMatrixWorld();
  }

  render() { this.place(); this.before?.(); this.renderer.render(this.scene, this.camera); }

  // If a phone struggles, trade sharpness for smoothness.
  watch(dt) {
    if (dt > 0.5) return;
    this.slow += dt > 1 / 30 ? 1 : 0;
    if (++this.frames < 90) return;
    if (this.slow > 60 && this.ratio > 1) {
      this.ratio = Math.max(1, this.ratio - 0.5);
      this.renderer.setPixelRatio(this.ratio);
      this.resize();
    }
    this.slow = this.frames = 0;
  }

  point(ev) {
    const r = this.canvas.getBoundingClientRect();
    return { x: ev.clientX - r.left, y: ev.clientY - r.top, w: r.width, h: r.height, cx: ev.clientX, cy: ev.clientY };
  }

  aim(p) {
    this.place();
    this.ray.setFromCamera(new THREE.Vector2(p.x / p.w * 2 - 1, -(p.y / p.h) * 2 + 1), this.camera);
    return this.ray;
  }

  hit(p, objects) {
    return this.aim(p).intersectObjects(objects, true).find((h) => h.object.isMesh && visible(h.object)) || null;
  }

  onPlane(p, normal, through) {
    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(normal, through);
    return this.aim(p).ray.intersectPlane(plane, new THREE.Vector3());
  }

  toScreen(v) {
    this.place();
    const q = v.clone().project(this.camera);
    const r = this.canvas.getBoundingClientRect();
    return { x: (q.x + 1) / 2 * r.width, y: (1 - q.y) / 2 * r.height, cx: r.left + (q.x + 1) / 2 * r.width, cy: r.top + (1 - q.y) / 2 * r.height };
  }

  // One finger: drag a thing, or orbit. Two fingers: zoom and pan.
  bind() {
    const down = new Map();
    let drag = null, orbit = false, start = null, moved = false, pinch = null;
    const el = this.canvas;
    const two = () => {
      const [a, b] = [...down.values()];
      return { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    };
    el.addEventListener('pointerdown', (ev) => {
      try { el.setPointerCapture(ev.pointerId); } catch { /* synthetic events */ }
      const p = this.point(ev);
      down.set(ev.pointerId, p);
      if (down.size === 1) {
        start = p; moved = false;
        drag = this.handler?.down(p) || null;
        orbit = !drag;
      } else if (down.size === 2) {
        drag?.cancel?.();
        drag = null; orbit = false; moved = true;
        pinch = two();
      }
    });
    el.addEventListener('pointermove', (ev) => {
      const old = down.get(ev.pointerId);
      if (!old) return;
      const p = this.point(ev);
      down.set(ev.pointerId, p);
      if (down.size >= 2) {
        if (!pinch || this.handler?.locked) return;
        const now = two();
        const c = this.cam;
        c.dist = Math.max(2.5, Math.min(30, c.dist * pinch.d / Math.max(10, now.d)));
        const k = c.dist / p.h;
        const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0);
        const up = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 1);
        const t = new THREE.Vector3(...c.t).addScaledVector(right, -(now.x - pinch.x) * k).addScaledVector(up, (now.y - pinch.y) * k);
        c.t = [clamp(t.x, -12, 12), clamp(t.y, 0, 8), clamp(t.z, -12, 12)];
        pinch = now;
        return;
      }
      if (!start) return;
      if (Math.hypot(p.x - start.x, p.y - start.y) > 9) moved = true;
      if (!moved) return;
      if (drag) drag.move?.(p, p.x - old.x, p.y - old.y);
      else if (orbit && !this.handler?.locked) {
        this.cam.theta -= (p.x - old.x) * 0.008;
        this.cam.phi = clamp(this.cam.phi - (p.y - old.y) * 0.006, 0.25, 1.52);
      }
    });
    const end = (ev) => {
      if (!down.delete(ev.pointerId)) return;
      if (down.size) { if (down.size < 2) pinch = null; start = null; return; }
      const p = this.point(ev);
      if (ev.type === 'pointercancel') drag?.cancel?.();
      else {
        drag?.up?.(p, moved);
        if (!moved) this.handler?.tap?.(p);
      }
      drag = null; start = null; pinch = null;
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('wheel', (ev) => {
      this.cam.dist = clamp(this.cam.dist * (ev.deltaY > 0 ? 1.1 : 0.9), 2.5, 30);
      ev.preventDefault();
    }, { passive: false });
  }

  // Draw any scene into a small picture (for thumbnails).
  snapshot(scene, camera, w = 160, h = 120) {
    const target = new THREE.WebGLRenderTarget(w, h, { samples: 2 });
    target.texture.colorSpace = THREE.SRGBColorSpace;
    this.renderer.setRenderTarget(target);
    this.renderer.render(scene, camera);
    const px = new Uint8Array(w * h * 4);
    this.renderer.readRenderTargetPixels(target, 0, 0, w, h, px);
    this.renderer.setRenderTarget(null);
    target.dispose();
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d'), img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) img.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
    g.putImageData(img, 0, 0);
    return c.toDataURL('image/jpeg', 0.82);
  }

  // A small copy of what is on screen right now.
  grab(width = 96) {
    this.render();
    const src = this.canvas, c = document.createElement('canvas');
    c.width = width; c.height = Math.round(width * src.height / src.width);
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.75);
  }
}

const visible = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
