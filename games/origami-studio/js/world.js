// Ground, props, sky, backdrop, light and weather for one map.
// groundHeight must match tools/paperlib.py.
import * as THREE from 'three';
import { materials, geometry, shapesGeometry, rng, PALETTE } from './paper.js';

export const SIZE = 40, CELLS = 40;

export function groundHeight(shape, seed, x, z) {
  const r = Math.hypot(x, z);
  const edge = Math.min(1, Math.max(0, (r - 4.5) / 5));
  const s = seed * 1.7;
  switch (shape) {
    case 'hills': return edge * (Math.sin(x * 0.28 + s) + Math.cos(z * 0.33 + s * 2)) * 0.8;
    case 'bumpy': return (0.15 + edge) * (Math.sin(x * 0.9 + s) * Math.cos(z * 0.8 - s)) * 0.45;
    case 'dunes': return edge * Math.sin(x * 0.35 + z * 0.18 + s) * 1.1;
    case 'crater': {
      const d = Math.sin(x * 0.45 + s) * Math.sin(z * 0.45 + s * 3);
      return edge * (-1 * Math.max(0, d - 0.35) * 2 + 0.25 * Math.max(0, d));
    }
    case 'island': return -Math.max(0, r - 10) * 0.45;
    case 'valley': return Math.max(0, r - 8) * 0.38 - (1 - edge) * 0.12;
    case 'mountains': return Math.max(0, r - 9) * 0.35 * (1.2 + Math.sin(x * 0.6 + s) * Math.cos(z * 0.55 + s));
    case 'waves': return Math.sin(x * 0.8 + s) * Math.sin(z * 0.7) * 0.18;
    default: return 0;
  }
}

export const TIMES = {
  morning: { sun: '#ffdcb0', power: 2.0, hemi: 1.1, dir: [8, 6, 5], dim: 1 },
  noon: { sun: '#fff4e0', power: 2.2, hemi: 1.2, dir: [4, 11, 6], dim: 1 },
  evening: { sun: '#ffab6b', power: 1.9, hemi: 0.95, dir: [-9, 4.5, 4], dim: 0.85 },
  night: { sun: '#9fb6ff', power: 1.1, hemi: 0.7, dir: [-5, 8, 6], dim: 0.5 },
};
export const WEATHER = ['none', 'snow', 'rain', 'leaves', 'confetti', 'bubbles', 'stars'];
export const BACKDROPS = ['none', 'hills', 'mountains', 'city', 'waves', 'stars'];

// A map recipe becomes the editable world kept in the project.
export function worldFrom(recipe) {
  const w = JSON.parse(JSON.stringify(recipe));
  w.map = recipe.id;
  w.heights = {};
  w.props = w.props.map((p, i) => ({ id: i + 1, ...p }));
  return w;
}

export class World {
  constructor(scene, library) {
    this.scene = scene;
    this.library = library;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.hemi = new THREE.HemisphereLight('#fff8ee', '#8a7a66', 1.2);
    this.sun = new THREE.DirectionalLight('#fff4e0', 2.2);
    this.sun.castShadow = true;
    const big = Math.min(screen.width, screen.height) > 700;
    this.sun.shadow.mapSize.set(big ? 2048 : 1024, big ? 2048 : 1024);
    Object.assign(this.sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, far: 45 });
    this.sun.shadow.radius = 4;
    this.sun.shadow.bias = -0.0008;
    this.sun.shadow.normalBias = 0.03;
    scene.add(this.hemi, this.sun);
    this.propCache = new Map();
    this.propMeshes = [];
    this.data = null;
    this.terrain = new Map(); // map id -> GLB geometry
  }

  async loadTerrain(id) {
    const file = this.library.manifest.terrain[id];
    if (!file || this.terrain.has(id)) return;
    try {
      const gltf = await this.library.loader.loadAsync('assets/' + file);
      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse((o) => {
        if (!o.isMesh || this.terrain.has(id)) return;
        const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
        g.applyMatrix4(o.matrixWorld);
        const c = g.attributes.color, col = [];
        for (let i = 0; i < g.attributes.position.count; i++) {
          col.push(c ? c.getX(i) : 1, c ? c.getY(i) : 1, c ? c.getZ(i) : 1);
        }
        this.terrain.set(id, { pos: Array.from(g.attributes.position.array), col });
      });
    } catch (e) { console.warn('using stand-in ground for', id, e); }
  }

  offset(x, z) {
    const h = this.data?.heights;
    if (!h) return 0;
    const fx = (x + SIZE / 2) / SIZE * CELLS, fz = (z + SIZE / 2) / SIZE * CELLS;
    const i = Math.floor(fx), j = Math.floor(fz), tx = fx - i, tz = fz - j;
    const at = (a, b) => h[b * (CELLS + 1) + a] || 0;
    return (at(i, j) * (1 - tx) + at(i + 1, j) * tx) * (1 - tz) + (at(i, j + 1) * (1 - tx) + at(i + 1, j + 1) * tx) * tz;
  }

  height(x, z) {
    const g = this.data?.ground;
    return g ? groundHeight(g.shape, g.seed, x, z) + this.offset(x, z) : 0;
  }

  apply(data) {
    this.data = data;
    const key = JSON.stringify([data.map, data.ground]);
    if (key !== this.groundKey) { this.groundKey = key; this.buildGround(); }
    this.shapeGround();
    this.buildProps();
    this.buildBackdrop();
    this.light();
    this.buildWeather();
  }

  buildGround() {
    const g = this.data.ground;
    let pos = [], col = [];
    const glb = this.terrain.get(this.data.map);
    if (glb) {
      pos = glb.pos.slice(); col = glb.col.slice();
      this.baked = pos.filter((_, i) => i % 3 === 1);
    } else {
      this.baked = null;
      const r = rng(g.seed + 1), c1 = new THREE.Color(g.color), c2 = new THREE.Color(g.color2);
      const pt = (i, j) => {
        const x = -SIZE / 2 + SIZE * i / CELLS, z = -SIZE / 2 + SIZE * j / CELLS;
        return [x, groundHeight(g.shape, g.seed, x, z), z];
      };
      for (let j = 0; j < CELLS; j++) {
        for (let i = 0; i < CELLS; i++) {
          const a = pt(i, j), b = pt(i, j + 1), c = pt(i + 1, j + 1), d = pt(i + 1, j);
          for (const tri of ((i + j) % 2 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]])) {
            const base = g.shape === 'checker'
              ? ((Math.floor(i / 3) + Math.floor(j / 3)) % 2 ? c1 : c2) : (r() < 0.22 ? c2 : c1);
            const k = 0.93 + r() * 0.1;
            for (const p of tri) { pos.push(...p); col.push(base.r * k, base.g * k, base.b * k); }
          }
        }
      }
    }
    if (g.paint) {
      const c = new THREE.Color(g.paint), r = rng(4);
      let k = 1;
      for (let i = 0; i < col.length; i += 3) {
        if (i % 9 === 0) k = 0.9 + r() * 0.13;
        col[i] = c.r * k; col[i + 1] = c.g * k; col[i + 2] = c.b * k;
      }
    }
    if (this.ground) { this.group.remove(this.ground); this.ground.geometry.dispose(); }
    if (this.water) this.group.remove(this.water);
    this.ground = new THREE.Mesh(geometry(pos, col), materials().paper);
    this.flat = pos;
    this.ground.receiveShadow = true;
    this.ground.userData.ground = true;
    this.group.add(this.ground);
    this.water = null;
    if (g.shape === 'island') {
      this.water = new THREE.Mesh(shapesGeometry([['box', '#2f86c4', [0, -1.6, 0], [60, 1, 60], [0, 0, 0]]]), materials().paper);
      this.group.add(this.water);
    }
  }

  // Add the child's hills and holes on top of the base ground.
  shapeGround() {
    const a = this.ground.geometry.attributes.position;
    const g = this.data.ground;
    for (let i = 0; i < a.count; i++) {
      const x = this.flat[i * 3], z = this.flat[i * 3 + 2];
      const base = this.baked ? this.baked[i] : groundHeight(g.shape, g.seed, x, z);
      a.setY(i, base + this.offset(x, z));
    }
    a.needsUpdate = true;
    this.ground.geometry.computeVertexNormals();
    this.ground.geometry.computeBoundingSphere();
    this.ground.geometry.computeBoundingBox();
  }

  // One merged mesh per prop kind and colour, so a busy map stays fast.
  propGeometry(kind, color) {
    const key = kind + (color || '');
    if (this.propCache.has(key)) return this.propCache.get(key);
    const t = this.library.templates.get(kind);
    if (!t) return null;
    const pos = [], col = [], at = {}, c = color ? new THREE.Color(color) : null, r = rng(8);
    for (const p of t.parts) {
      at[p.name] = p.pos.map((v, k) => v + (p.parent ? at[p.parent][k] : 0));
      for (const { geo } of p.geos) {
        const gp = geo.attributes.position, gc = geo.attributes.color;
        let k = 1;
        for (let i = 0; i < gp.count; i++) {
          if (i % 3 === 0) k = 0.9 + r() * 0.14;
          pos.push(gp.getX(i) + at[p.name][0], gp.getY(i) + at[p.name][1], gp.getZ(i) + at[p.name][2]);
          const dark = gc.getX(i) + gc.getY(i) + gc.getZ(i) < 0.1;
          if (c && !dark) col.push(c.r * k, c.g * k, c.b * k);
          else col.push(gc.getX(i), gc.getY(i), gc.getZ(i));
        }
      }
    }
    const g = geometry(pos, col);
    this.propCache.set(key, g);
    return g;
  }

  buildProps() {
    for (const m of this.propMeshes) this.group.remove(m);
    this.propMeshes = [];
    for (const p of this.data.props) {
      const g = this.propGeometry(p.k, p.color);
      if (!g) continue;
      const m = new THREE.Mesh(g, materials().paper);
      m.userData.prop = p.id;
      m.castShadow = m.receiveShadow = true;
      this.placeProp(m, p);
      this.group.add(m);
      this.propMeshes.push(m);
    }
  }

  placeProp(m, p) {
    m.position.set(p.p[0], this.height(p.p[0], p.p[2]) + p.p[1] - 0.04, p.p[2]);
    m.rotation.y = p.ry;
    m.scale.setScalar(p.s);
  }

  buildBackdrop() {
    const { kind, color } = this.data.backdrop;
    const key = kind + color;
    if (key === this.backKey) return;
    this.backKey = key;
    if (this.back) { this.group.remove(this.back); this.back.geometry.dispose(); }
    this.back = null;
    if (kind === 'none') return;
    const shapes = [], r = rng(kind.length * 13);
    const count = kind === 'stars' ? 90 : 34;
    for (let i = 0; i < count; i++) {
      const a = i / count * Math.PI * 2 + (kind === 'stars' ? r() * 0.3 : 0);
      const d = 25 + r() * 2;
      const at = (y) => [Math.sin(a) * d, y, Math.cos(a) * d];
      const face = [0, a * 180 / Math.PI, 0];
      if (kind === 'hills') shapes.push(['prism', color, at(-0.5), [9, 4 + r() * 4, 1], face, { n: 7, t: 0.3 }]);
      if (kind === 'mountains') shapes.push(['tri', color, at(2), [8 + r() * 4, 7 + r() * 7, 0.2], face]);
      if (kind === 'city') {
        const tall = 5 + r() * 9, wide = 2.5 + r() * 2;
        shapes.push(['box', color, at(2), [wide, tall, 1], face]);
        for (let y = 1; y < 1.5 + tall / 2; y += 1.5) {
          const inner = d - 0.56;
          for (const side of [-0.6, 0.6]) {
            shapes.push(['box', '#ffe9a0', [Math.sin(a) * inner + Math.cos(a) * side, y, Math.cos(a) * inner - Math.sin(a) * side], [0.5, 0.6, 0.05], face]);
          }
        }
      }
      if (kind === 'waves') shapes.push(['tri', color, at(0.2), [6, 2.5 + r(), 0.2], face]);
      if (kind === 'stars') shapes.push(['gem', color, at(2 + r() * 20), [0.25 + r() * 0.2, 0.25 + r() * 0.2, 0.2], face]);
    }
    this.back = new THREE.Mesh(shapesGeometry(shapes, 2), materials().paper);
    this.group.add(this.back);
  }

  light() {
    const t = TIMES[this.data.time] || TIMES.noon;
    this.sun.color.set(t.sun).multiply(new THREE.Color(this.data.light));
    this.sun.intensity = t.power;
    this.sun.position.set(...t.dir);
    this.hemi.intensity = t.hemi;
    this.hemi.color.set('#fff8ee').lerp(new THREE.Color(this.data.light), 0.5);
    const key = this.data.sky.join() + this.data.time;
    if (key === this.skyKey) return;
    this.skyKey = key;
    const c = document.createElement('canvas');
    c.width = 4; c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, this.data.sky[0]);
    grad.addColorStop(0.65, this.data.sky[1]);
    g.fillStyle = grad;
    g.fillRect(0, 0, 4, 256);
    if (t.dim < 1) { g.fillStyle = `rgba(20,16,50,${(1 - t.dim) * 0.6})`; g.fillRect(0, 0, 4, 256); }
    this.sky?.dispose();
    this.sky = new THREE.CanvasTexture(c);
    this.sky.colorSpace = THREE.SRGBColorSpace;
    this.fog = new THREE.Fog(new THREE.Color(this.data.sky[1]).multiplyScalar(t.dim), 28, 60);
  }

  // Show this world's sky (the Make table uses a plain backdrop instead).
  attach() {
    this.group.visible = true;
    this.scene.background = this.sky;
    this.scene.fog = this.fog;
    this.light();
  }

  workshop() {
    this.group.visible = false;
    this.scene.background = this.table ||= new THREE.Color('#e9dcc3');
    this.scene.fog = null;
    this.sun.color.set(TIMES.noon.sun);
    this.sun.intensity = TIMES.noon.power;
    this.sun.position.set(...TIMES.noon.dir);
    this.hemi.intensity = TIMES.noon.hemi;
    this.hemi.color.set('#fff8ee');
  }

  buildWeather() {
    const kind = this.data.weather;
    if (kind === this.weatherKind) return;
    this.weatherKind = kind;
    if (this.flakes) { this.group.remove(this.flakes); this.flakes.geometry.dispose(); this.flakes.dispose(); }
    this.flakes = null;
    if (kind === 'none') return;
    const look = {
      snow: ['prism', [0.12, 0.02, 0.12], ['#ffffff']], rain: ['box', [0.025, 0.4, 0.025], ['#9fd0ff']],
      leaves: ['tri', [0.16, 0.22, 0.02], ['#f58a2e', '#e8483f', '#f9d13c']], confetti: ['box', [0.14, 0.09, 0.02], PALETTE.slice(0, 11)],
      bubbles: ['gem', [0.16, 0.16, 0.16], ['#cfeaf7']], stars: ['gem', [0.1, 0.1, 0.1], ['#fff3b0']],
    }[kind];
    const geo = shapesGeometry([[look[0], '#ffffff', [0, 0, 0], look[1], [0, 0, 0], { n: 6 }]]);
    const mesh = new THREE.InstancedMesh(geo, materials().paper, 110);
    const r = rng(99), c = new THREE.Color();
    this.seeds = Array.from({ length: 110 }, (_, i) => {
      mesh.setColorAt(i, c.set(look[2][i % look[2].length]));
      return [r() * 20 - 10, r() * 9, r() * 20 - 12, r()];
    });
    mesh.frustumCulled = false;
    this.flakes = mesh;
    this.group.add(mesh);
    this.step(0);
  }

  // Weather moves in 12-per-second steps like everything else.
  step(tick) {
    if (!this.flakes) return;
    const kind = this.weatherKind, m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    const speed = { snow: 0.08, rain: 0.9, leaves: 0.09, confetti: 0.12, bubbles: -0.07, stars: 0 }[kind];
    const one = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
    this.seeds.forEach(([x, y, z, s], i) => {
      const yy = (((y - tick * speed * (0.7 + s * 0.6)) % 9) + 9) % 9;
      const sway = kind === 'rain' ? 0 : Math.sin(tick * 0.2 + s * 9) * 0.3;
      if (kind === 'rain') e.set(0, 0, 0.1); else e.set(tick * 0.2 * s, s * 6 + tick * 0.1, s * 3);
      one.setScalar(kind === 'stars' ? 0.4 + Math.abs(Math.sin(tick * 0.15 + s * 20)) : 1);
      m.compose(p.set(x + sway, yy + 0.2, z), q.setFromEuler(e), one);
      this.flakes.setMatrixAt(i, m);
    });
    this.flakes.instanceMatrix.needsUpdate = true;
  }

  // Push the ground up or down, or smooth it, around a point.
  sculpt(x, z, amount, radius, smooth) {
    const h = this.data.heights, step = SIZE / CELLS;
    const before = { ...h };
    for (let j = 0; j <= CELLS; j++) {
      for (let i = 0; i <= CELLS; i++) {
        const d = Math.hypot(-SIZE / 2 + i * step - x, -SIZE / 2 + j * step - z);
        if (d > radius) continue;
        const k = j * (CELLS + 1) + i, fall = (1 - d / radius) ** 2;
        let v = h[k] || 0;
        if (smooth) {
          const avg = ((before[k - 1] || 0) + (before[k + 1] || 0) + (before[k - CELLS - 1] || 0) + (before[k + CELLS + 1] || 0)) / 4;
          v += (avg - v) * Math.min(1, fall * 2);
        } else v = Math.max(-3, Math.min(4, v + amount * fall));
        h[k] = Math.round(v * 1000) / 1000;
      }
    }
    this.shapeGround();
    this.propMeshes.forEach((m) => {
      const p = this.data.props.find((q) => q.id === m.userData.prop);
      if (p) this.placeProp(m, p);
    });
  }
}
