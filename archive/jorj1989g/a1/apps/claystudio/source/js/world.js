// A map (the "set"): ground, water, sky, time of day, light colour, weather and props.
import { THREE } from './three-loader.js';
import { clayMaterial, makeSky, setSkyColors, applyTime, dotTexture, TIMES } from './clay.js';
import { height, GROUND_SIZE, GROUND_SEGS } from './terrain.js';
import { lib, ensureMany, stockDef, buildModel, loadGroundGLB, b64, unb64, partsOf } from './models.js';

export const WEATHERS = { none: '🚫', rain: '🌧️', snow: '❄️', leaves: '🍂', bubbles: '🫧', stars: '✨', sparkles: '💫' };

let mapIndex = null;
export async function loadMapIndex() {
  if (!mapIndex) mapIndex = (await fetch('maps/index.json').then((r) => r.json())).maps;
  return mapIndex;
}
export async function loadMap(id) {
  return fetch('maps/' + id + '.json').then((r) => r.json());
}

export class World {
  constructor(stage) {
    this.stage = stage;
    this.root = new THREE.Group(); this.root.name = 'set';
    stage.scene.add(this.root);
    this.sky = makeSky(); stage.scene.add(this.sky);
    this.props = new THREE.Group(); this.props.name = 'props'; this.root.add(this.props);
    this.ground = null; this.water = null; this.weather = null;
    this.recipe = null;
    this.dot = dotTexture();
    stage.tickers.add(() => this.tickWeather());
  }

  heightAt(x, z) {
    // read the real (possibly sculpted) ground with a ray
    if (!this.ground) return 0;
    const r = new THREE.Raycaster(new THREE.Vector3(x, 50, z), new THREE.Vector3(0, -1, 0));
    const h = r.intersectObject(this.ground, false)[0];
    return h ? h.point.y : 0;
  }

  async setMap(recipe) {
    this.recipe = recipe;
    await ensureMany(recipe.props.map((p) => p.m));
    await this.buildGround();
    this.buildWater();
    this.applyLook();
    this.buildProps();
    this.stage.dirty = true;
  }

  async buildGround() {
    const g = this.recipe.ground;
    if (this.ground) { this.root.remove(this.ground); if (!this.ground.geometry.userData.shared) this.ground.geometry.dispose(); }
    let geo = null;
    const glb = this.recipe.base ? await loadGroundGLB(this.recipe.base) : await loadGroundGLB(this.recipe.id);
    if (glb && glb.attributes.position.count === (GROUND_SEGS + 1) ** 2) geo = glb.clone();
    if (!geo) {
      geo = new THREE.PlaneGeometry(GROUND_SIZE, GROUND_SIZE, GROUND_SEGS, GROUND_SEGS);
      geo.rotateX(-Math.PI / 2);
      geo.deleteAttribute('uv');
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, height(g.kind, p.getX(i), p.getZ(i), g.seed));
    }
    if (g.edits) applyEdits(geo, g.edits);
    this.colorGround(geo);
    geo.computeVertexNormals(); geo.computeBoundingSphere();
    const m = new THREE.Mesh(geo, clayMaterial('#ffffff', true));
    m.receiveShadow = true; m.name = 'ground'; m.userData.ground = true;
    this.ground = m; this.root.add(m);
  }

  colorGround(geo) {
    const g = this.recipe.ground, a = new THREE.Color(g.color), b = new THREE.Color(g.color2 || g.color);
    const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), y = p.getY(i);
      const f = 0.5 + 0.5 * Math.sin(x * 1.3 + z * 0.7 + Math.sin(z * 2.1)) * Math.cos(z * 0.9 - x * 0.4);
      c.copy(a).lerp(b, THREE.MathUtils.clamp(f + y * 0.08, 0, 1));
      if (g.kind === 'table' && Math.abs(x) > 9.6 || g.kind === 'table' && Math.abs(z) > 9.6) c.multiplyScalar(0.8);
      if (g.kind === 'city' && Math.abs(z) < 1.6) c.set('#4a4a52');
      if (g.kind === 'city' && Math.abs(z) < 0.08 && Math.floor(x) % 2 === 0) c.set('#f5d23a');
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    // vertex colours are linear; the clay material base is white
    for (let i = 0; i < col.length; i++) col[i] = Math.pow(col[i], 1.0);
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }

  recolorGround(color) {
    const c = new THREE.Color(color);
    this.recipe.ground.color = '#' + c.getHexString();
    this.recipe.ground.color2 = '#' + c.clone().multiplyScalar(0.85).getHexString();
    this.colorGround(this.ground.geometry);
    this.stage.dirty = true;
  }

  saveGroundEdits() {
    this.recipe.ground.edits = captureEdits(this.ground.geometry, this.recipe.ground);
  }

  buildWater() {
    if (this.water) { this.root.remove(this.water); this.water = null; }
    const w = this.recipe.water;
    if (!w) return;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(GROUND_SIZE * 3, GROUND_SIZE * 3, 1, 1).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: w.color, roughness: 0.25, metalness: 0, transparent: true, opacity: 0.75 }));
    m.position.y = w.y; m.name = 'water'; m.userData.noPick = true; m.receiveShadow = true;
    this.water = m; this.root.add(m);
  }

  applyLook() {
    const r = this.recipe;
    setSkyColors(this.sky, r.sky.top, r.sky.bottom);
    this.stage.scene.fog = new THREE.Fog(new THREE.Color(r.sky.bottom), 26, 60);
    applyTime(this.stage.lights, r.time, r.light);
    this.setWeather(r.weather);
    this.stage.dirty = true;
  }

  setTime(t) { this.recipe.time = t; const p = TIMES[t]; this.recipe.sky = { top: p.sky[0], bottom: p.sky[1] }; this.applyLook(); }

  buildProps() {
    this.props.clear();
    for (const p of this.recipe.props) this.props.add(this.makeProp(p));
  }

  makeProp(p) {
    if (!lib.byId[p.m] && !p.def) return new THREE.Group();
    const model = buildModel(p.def || stockDef(p.m));
    model.position.set(p.x, (p.y || 0) + this.heightAt(p.x, p.z), p.z);
    model.rotation.y = (p.ry || 0) * Math.PI / 180;
    model.scale.setScalar(p.s || 1);
    if (p.c) for (const part of partsOf(model)) if (p.c[part.name]) { part.material = clayMaterial(p.c[part.name]); part.userData.color = p.c[part.name]; }
    model.userData.prop = p;
    return model;
  }

  /** Write a prop's live transform back into the recipe. */
  syncProp(model) {
    const p = model.userData.prop;
    p.x = r2(model.position.x); p.z = r2(model.position.z);
    p.y = r2(model.position.y - this.heightAt(p.x, p.z));
    if (Math.abs(p.y) < 0.02) delete p.y;
    p.s = r2(model.scale.x); p.ry = Math.round(model.rotation.y * 180 / Math.PI);
  }

  settleProps() {
    for (const m of this.props.children) { const p = m.userData.prop; if (p) m.position.y = (p.y || 0) + this.heightAt(m.position.x, m.position.z); }
  }

  setWeather(kind) {
    this.recipe.weather = kind;
    if (this.weather) { this.stage.scene.remove(this.weather); this.weather.geometry.dispose(); this.weather = null; }
    if (!kind || kind === 'none') return;
    const N = kind === 'stars' ? 260 : 420;
    const pos = new Float32Array(N * 3), vel = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 22; pos[i * 3 + 1] = Math.random() * 10; pos[i * 3 + 2] = (Math.random() - 0.5) * 22;
      vel[i] = 0.5 + Math.random();
      if (kind === 'stars') { const a = Math.random() * Math.PI * 2, e = 0.15 + Math.random() * 1.2; pos[i * 3] = Math.cos(a) * Math.cos(e) * 50; pos[i * 3 + 1] = Math.sin(e) * 50; pos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 50; }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const look = { rain: ['#9cc8ff', 0.09], snow: ['#ffffff', 0.18], leaves: ['#e8822a', 0.22], bubbles: ['#d8f4ff', 0.2], stars: ['#fffbe0', 0.9], sparkles: ['#fff2a8', 0.16] }[kind];
    const mat = new THREE.PointsMaterial({ color: look[0], size: look[1], map: this.dot, transparent: true, depthWrite: false, fog: kind !== 'stars' });
    const pts = new THREE.Points(geo, mat);
    pts.userData = { kind, vel, noPick: true, noExport: true }; pts.frustumCulled = false;
    this.weather = pts; this.stage.scene.add(pts);
  }

  tickWeather() {
    const w = this.weather; if (!w) return;
    const { kind, vel } = w.userData, p = w.geometry.attributes.position, a = p.array, t = performance.now() / 1000;
    if (kind === 'stars') { w.material.opacity = 0.75 + 0.25 * Math.sin(t * 3); this.stage.dirty = true; return; }
    for (let i = 0; i < vel.length; i++) {
      const j = i * 3;
      if (kind === 'rain') a[j + 1] -= 0.9 * vel[i];
      else if (kind === 'snow') { a[j + 1] -= 0.08 * vel[i]; a[j] += Math.sin(t + i) * 0.03; }
      else if (kind === 'leaves') { a[j + 1] -= 0.06 * vel[i]; a[j] += Math.sin(t * 2 + i) * 0.06; a[j + 2] += Math.cos(t * 2 + i) * 0.04; }
      else if (kind === 'bubbles') { a[j + 1] += 0.07 * vel[i]; a[j] += Math.sin(t * 3 + i) * 0.02; }
      else if (kind === 'sparkles') { if (Math.random() < 0.08) { a[j] = (Math.random() - 0.5) * 18; a[j + 1] = Math.random() * 4; a[j + 2] = (Math.random() - 0.5) * 18; } }
      if (a[j + 1] < -0.5) a[j + 1] = 10; if (a[j + 1] > 10) a[j + 1] = -0.4;
    }
    p.needsUpdate = true;
    this.stage.dirty = true;
  }
}

const r2 = (v) => Math.round(v * 100) / 100;

// ground edits are stored as a height grid, so they work on any ground mesh
// (stand-in or Blender-built) with vertices on the same grid
function gridIndex(x, z) {
  const step = GROUND_SIZE / GROUND_SEGS;
  const i = Math.round((x + GROUND_SIZE / 2) / step), j = Math.round((z + GROUND_SIZE / 2) / step);
  if (i < 0 || j < 0 || i > GROUND_SEGS || j > GROUND_SEGS) return -1;
  return j * (GROUND_SEGS + 1) + i;
}
function captureEdits(geo, g) {
  const n = (GROUND_SEGS + 1) ** 2, d = new Float32Array(n), p = geo.attributes.position;
  let any = false;
  for (let v = 0; v < p.count; v++) {
    const k = gridIndex(p.getX(v), p.getZ(v)); if (k < 0) continue;
    d[k] = p.getY(v) - height(g.kind, p.getX(v), p.getZ(v), g.seed);
    if (Math.abs(d[k]) > 1e-3) any = true;
  }
  return any ? b64(d) : undefined;
}
function applyEdits(geo, edits) {
  const d = unb64(edits, Float32Array), p = geo.attributes.position;
  for (let v = 0; v < p.count; v++) { const k = gridIndex(p.getX(v), p.getZ(v)); if (k >= 0) p.setY(v, p.getY(v) + d[k]); }
}
