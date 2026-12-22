// Real-time 3D moveable book (three.js). Geometry, hinges, stacking heights and paper
// mechanics follow blender_scripts/build_scene.py, so the browser and the Blender renders agree.
// All book-space coordinates are Blender-style Z-up metres; the `world` group converts to Y-up.
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { PAGE_W as PW, PAGE_H as PH, layout, spreadParts, isLeft, tabPoint, smooth } from "./mechanics.js";
import { PopStage } from "../../shared/popstage.js";
import { artInfo, renderArt, renderBack, renderPage, renderCover, renderNamed, shade, mix } from "./art.js";

const BW = PW + 0.01, BH = PH + 0.014, BT = 0.003, LEAF_T = 0.0015, SPACING = 0.0035, Z0 = 0.0006;
const D2R = Math.PI / 180;

const LIGHTS = {
  nursery_window: { sky: 0xfff3e0, ground: 0x7a5a3a, hemi: 0.6, key: [[-0.9, -0.5, 1.1], 0xffe9cc, 2.6], fill: [[0.9, -0.8, 0.6], 0xdfe9ff, 0.5], env: 0.3 },
  warm_lamp: { sky: 0xffdfb8, ground: 0x4a3020, hemi: 0.55, key: [[0.6, -0.3, 0.7], 0xffc27a, 3.4], fill: [[-0.9, -0.6, 0.5], 0xffe0b5, 0.45], env: 0.18 },
  golden_hour: { sky: 0xf7c58d, ground: 0x6a4a2a, hemi: 0.5, key: [[-1.3, 0.4, 0.45], 0xffb35c, 3.6], fill: [[0.8, -0.9, 0.7], 0xc9d8ff, 0.6], env: 0.3 },
  moonlit: { sky: 0x6f86c8, ground: 0x3a2a2a, hemi: 0.7, key: [[-0.8, -0.3, 1.0], 0xbccbff, 2.7], fill: [[0.9, -0.7, 0.4], 0xffcf8a, 0.8], env: 0.2 },
};

function canvasTex(c, renderer, { repeat = null, mirrorU = false, mirrorV = false } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
  if (mirrorU || mirrorV) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(mirrorU ? -1 : 1, mirrorV ? -1 : 1); t.offset.set(mirrorU ? 1 : 0, mirrorV ? 1 : 0);
  }
  return t;
}

function tableCanvas(kind, size = 1024) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d");
  if (kind === "oak" || kind === "walnut") {
    const [a, b] = kind === "oak" ? ["#9a6436", "#c99560"] : ["#3f2717", "#704a33"];
    const planks = 6, ph = size / planks;
    for (let pk = 0; pk < planks; pk++) {
      const off = Math.random() * 1000, tone = 0.9 + Math.random() * 0.2;
      for (let y = 0; y < ph; y++) {
        const yy = pk * ph + y;
        for (let x = 0; x < size; x += 4) {
          const ring = Math.sin((y + Math.sin((x + off) * 0.006) * 14 + Math.sin((x + off) * 0.021) * 3) * 0.55) * 0.5 + 0.5;
          const fine = Math.sin((y * 3.1 + x * 0.002 + off) * 2.3) * 0.08 + Math.random() * 0.06;
          g.fillStyle = shade(mix(a, b, Math.min(1, ring * 0.7 + fine)), tone); g.fillRect(x, yy, 4, 1);
        }
      }
      g.fillStyle = shade(a, 0.45); g.fillRect(0, pk * ph, size, 2);                  // plank seam
    }
    g.globalAlpha = 0.1;
    for (let i = 0; i < 1600; i++) { g.fillStyle = Math.random() < 0.5 ? "#000" : "#fff"; g.fillRect(Math.random() * size, Math.random() * size, 30 + Math.random() * 200, 1); }
    g.globalAlpha = 1;
  } else {
    const [a, b] = kind === "linen" ? ["#cfc4b0", "#e9e2d2"] : ["#7a9cb8", "#e7d8c2"];
    g.fillStyle = b; g.fillRect(0, 0, size, size);
    const step = kind === "linen" ? 3 : 8;
    g.globalAlpha = kind === "linen" ? 0.35 : 0.55; g.fillStyle = a;
    for (let x = 0; x < size; x += step) g.fillRect(x, 0, 1 + (x % (step * 2) ? 0 : 1), size);
    for (let y = 0; y < size; y += step) g.fillRect(0, y, size, 1);
    if (kind === "rug") { g.globalAlpha = 0.25; g.fillStyle = "#c0392b"; for (let r = size / 2; r > 0; r -= size / 9) { g.beginPath(); g.arc(size / 2, size / 2, r, 0, 7); g.lineWidth = 10; g.strokeStyle = r % 2 ? "#c0392b" : "#f1c40f"; g.stroke(); } }
  }
  return c;
}

function handCanvas() {
  const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d");
  g.translate(128, 128); g.rotate(-0.5); g.translate(-128, -128);
  g.lineJoin = "round"; g.lineWidth = 7; g.strokeStyle = "#5a3825";
  const skin = g.createLinearGradient(60, 0, 200, 256); skin.addColorStop(0, "#ffd9b8"); skin.addColorStop(1, "#e8a87c");
  g.fillStyle = skin;
  g.beginPath();                       // pointing finger (tip at top centre)
  g.moveTo(112, 30); g.quadraticCurveTo(128, 6, 144, 30); g.lineTo(146, 120);
  g.quadraticCurveTo(200, 104, 206, 140); g.quadraticCurveTo(214, 200, 178, 232); g.lineTo(108, 236);
  g.quadraticCurveTo(70, 220, 66, 168); g.quadraticCurveTo(62, 140, 86, 132); g.lineTo(110, 130); g.closePath();
  g.fill(); g.stroke();
  g.lineWidth = 5; g.beginPath(); g.moveTo(146, 150); g.quadraticCurveTo(170, 146, 182, 156); g.moveTo(146, 180); g.quadraticCurveTo(170, 176, 186, 186); g.stroke();
  g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.ellipse(124, 34, 8, 12, 0, 0, 7); g.fill();
  return c;
}
function ringCanvas() {
  const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
  g.lineWidth = 10; g.strokeStyle = "rgba(255,214,90,.95)"; g.beginPath(); g.arc(64, 64, 48, 0, 7); g.stroke();
  g.lineWidth = 4; g.strokeStyle = "rgba(255,255,255,.9)"; g.beginPath(); g.arc(64, 64, 36, 0, 7); g.stroke();
  return c;
}

export class Book3D {
  constructor(canvas, { quality = "high", preserve = false } = {}) {
    this.canvas = canvas; this.quality = quality;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: preserve });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality === "high" ? 2 : 1)); this.composerSamples = 4;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.toneMapping = THREE.NeutralToneMapping ?? THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
    r.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.01, 20);
    this.world = new THREE.Group(); this.world.rotation.x = -Math.PI / 2; this.scene.add(this.world);
    const pm = new THREE.PMREMGenerator(r);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    this.texCache = new Map(); this.matCache = new Map();
    this.bump = canvasTex(Object.assign(document.createElement("canvas"), { width: 4, height: 4 }), r);
    this._makeHand();
    this.composer = null; this.focusPoint = new THREE.Vector3(); this.fstop = 4;
    this.resize();
  }

  // ---------------------------------------------------------------- textures & materials
  tex(key, make, opts) {
    const k = key + JSON.stringify(opts || {});
    if (!this.texCache.has(k)) this.texCache.set(k, canvasTex(make(), this.renderer, opts));
    return this.texCache.get(k);
  }
  artCanvas(ref, width = 512) {
    const k = "c:" + ref + width;
    if (!this.texCache.has(k)) this.texCache.set(k, artInfo(ref) ? renderArt(artInfo(ref), width) : renderNamed("prop:flap", width));
    return this.texCache.get(k);
  }
  cardMaterials(part) {
    const foil = part.art === "scene:star" || part.art === "scene:moon" || part.art === "prop:star_big";
    const key = [part.art, part.back_art, part.back_flip].join("|");
    if (this.matCache.has(key)) return this.matCache.get(key);
    const front = this.artCanvas(part.art);
    const mk = (map) => {
      const m = new THREE.MeshStandardMaterial({ map, alphaTest: 0.5, roughness: foil ? 0.35 : 0.78, metalness: foil ? 0.55 : 0, side: THREE.FrontSide });
      return m;
    };
    const fm = mk(this.tex("f:" + part.art, () => front));
    const bm = mk(part.back_art ? this.tex("f:" + part.back_art, () => this.artCanvas(part.back_art)) : this.tex("b:" + part.art, () => renderBack(front)));
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: fm.map, alphaTest: 0.5 });
    const out = { fm, bm, depth };
    this.matCache.set(key, out);
    return out;
  }
  paperMaterial(color, opts = {}) {
    const key = "p:" + color + JSON.stringify(opts);
    if (!this.matCache.has(key)) this.matCache.set(key, new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.85, side: THREE.DoubleSide, ...opts }));
    return this.matCache.get(key);
  }

  // ---------------------------------------------------------------- scene setup
  _lights(name) {
    for (const o of this.lightObjs || []) this.scene.remove(o);
    const L = LIGHTS[name] || LIGHTS.nursery_window, toY = ([x, y, z]) => new THREE.Vector3(x, z, -y);
    const hemi = new THREE.HemisphereLight(L.sky, L.ground, L.hemi);
    const key = new THREE.DirectionalLight(L.key[1], L.key[2]);
    key.position.copy(toY(L.key[0]).multiplyScalar(1.5)); key.target.position.set(0, 0, 0);
    key.castShadow = true;
    const s = key.shadow; s.mapSize.set(this.quality === "high" ? 2048 : 1024, this.quality === "high" ? 2048 : 1024);
    Object.assign(s.camera, { left: -0.52, right: 0.52, top: 0.5, bottom: -0.5, near: 0.2, far: 5 });
    s.radius = 6; s.blurSamples = 16; s.bias = -0.0004; s.normalBias = 0.002;
    const fill = new THREE.DirectionalLight(L.fill[1], L.fill[2]); fill.position.copy(toY(L.fill[0]));
    this.lightObjs = [hemi, key, key.target, fill];
    this.lightObjs.forEach((o) => this.scene.add(o));
    this.scene.environmentIntensity = L.env;
    this.scene.background = new THREE.Color(name === "moonlit" ? 0x0b0f1c : name === "warm_lamp" ? 0x1a120c : 0x2b2119);
    this.scene.fog = new THREE.Fog(this.scene.background, 1.2, 3.2);
  }
  /* the study desk that every book is read on */
  _table(kind) {
    if (!this.desk) { const d = this.desk = Object.create(PopStage.prototype); d.scene = this.scene; d.soft = this.quality !== "high"; d.mood("study"); d.set.traverse((o) => { if (o.isDirectionalLight || o.isHemisphereLight) o.visible = false; }); }
    this.desk.surface(kind || "walnut"); this.scene.background = new THREE.Color("#33221d"); this.scene.fog = new THREE.Fog("#33221d", 1.7, 4.6);
  }
  _makeHand() {
    const hm = new THREE.SpriteMaterial({ map: canvasTex(handCanvas(), this.renderer), depthTest: false, transparent: true, opacity: 0.95 });
    this.hand = new THREE.Sprite(hm); this.hand.renderOrder = 999; this.hand.visible = false;
    this.hand.center.set(0.42, 0.95);                       // fingertip sits on the target
    const rm = new THREE.SpriteMaterial({ map: canvasTex(ringCanvas(), this.renderer), depthTest: false, transparent: true });
    this.ring = new THREE.Sprite(rm); this.ring.renderOrder = 998; this.ring.visible = false;
    this.scene.add(this.hand, this.ring);
  }

  clear() {
    if (this.root) { this.world.remove(this.root); this.root.traverse((o) => o.geometry && o.geometry.dispose()); }
    this.root = new THREE.Group(); this.world.add(this.root);
  }

  async load(book) {
    this.book = book; this.N = book.pages.length; this.clear();
    const N = this.N;
    this.Z_BASE = Z0 + BT + 0.0008; this.Z_TOP = this.Z_BASE + (N + 1) * SPACING; this.HINGE_C = (this.Z_TOP + BT + Z0) / 2;
    this._lights(book.lighting); this._table(book.table || "oak");
    const r = this.renderer, cov = book.cover || {}, cloth = cov.spine === "leather" ? "#3a2a20" : shade(cov.color || "#7b2d3a", 0.7);
    const clothMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(cloth), roughness: cov.spine === "leather" ? 0.5 : 0.92 });
    const coverTex = this.tex("cover:" + book.id, () => renderCover(book, 1024));
    const endTex = this.tex("end:" + book.id, () => renderNamed("endpaper:" + book.id, 512), { mirrorU: true });
    const board = (top) => {
      const mats = [clothMat, clothMat, clothMat, clothMat,
        top ? new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.55, metalness: 0.05 }) : clothMat,
        top ? new THREE.MeshStandardMaterial({ map: endTex, roughness: 0.8 }) : clothMat];
      const m = new THREE.Mesh(new THREE.BoxGeometry(BW, BH, BT), mats); m.castShadow = m.receiveShadow = true; return m;
    };
    const back = board(false); back.position.set(BW / 2 - 0.002, 0, Z0 + BT / 2); this.root.add(back);
    this.front = new THREE.Group(); this.front.position.set(0, 0, this.HINGE_C); this.root.add(this.front);
    const fb = board(true); fb.position.set(BW / 2 - 0.002, 0, this.Z_TOP + BT / 2 - this.HINGE_C); this.front.add(fb);
    // spine
    this.spine = new THREE.Group(); this.spine.position.set(0, 0, Z0 / 2); this.root.add(this.spine);
    const sh = this.Z_TOP + BT - Z0, sp = new THREE.Mesh(new THREE.BoxGeometry(sh, BH, 0.0012), clothMat);
    sp.position.set(sh / 2, 0, 0); sp.castShadow = true; this.spine.add(sp);
    // ribbon
    const rib = new THREE.Mesh(new THREE.PlaneGeometry(0.007, 0.12), this.paperMaterial("#9b1c2e", { roughness: 0.35 }));
    rib.position.set(0.02, -PH / 2 - 0.05, 0.0004); rib.rotation.z = 0.25; rib.receiveShadow = true; this.root.add(rib);
    // page blocks (grow/shrink as leaves move between stacks)
    const edge = this.paperMaterial("#f1ead9", { side: THREE.FrontSide });
    this.blockR = new THREE.Mesh(new THREE.BoxGeometry(PW, PH, 1), edge); this.blockL = this.blockR.clone();
    for (const b of [this.blockR, this.blockL]) { b.castShadow = b.receiveShadow = true; this.root.add(b); }
    // base page = last spread's right page
    const baseTex = this.tex(`page:${book.id}:${N - 1}:right`, () => this.pageCanvas(N - 1, "right"));
    this.base = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshStandardMaterial({ map: baseTex, roughness: 0.8 }));
    this.base.position.set(PW / 2, 0, this.Z_BASE); this.base.receiveShadow = true; this.root.add(this.base);
    // leaves
    this.leaves = [];
    for (let i = 0; i < N; i++) {
      const geo = new THREE.PlaneGeometry(PW, PH, 28, 1); geo.translate(PW / 2, 0, 0);
      geo.userData.rest = geo.attributes.position.array.slice();
      const fTex = i === 0 ? this.tex("title:" + book.id, () => renderNamed("title:" + book.id, 1024))
        : this.tex(`page:${book.id}:${i - 1}:right`, () => this.pageCanvas(i - 1, "right"));
      const bTex = this.tex(`page:${book.id}:${i}:left`, () => this.pageCanvas(i, "left"), { mirrorU: true });
      const g = new THREE.Group(); g.matrixAutoUpdate = false;
      const fmesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: fTex, roughness: 0.8 }));
      const bmesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: bTex, roughness: 0.8, side: THREE.BackSide }));
      fmesh.position.z = LEAF_T / 2; bmesh.position.z = -LEAF_T / 2;
      for (const m of [fmesh, bmesh]) { m.castShadow = m.receiveShadow = true; g.add(m); }
      this.root.add(g); this.leaves.push({ g, geo, curl: 0 });
    }
    // spreads
    this.spreads = book.pages.map((page) => ({ page, mechs: layout(page, book.aspects), objs: new Map() }));
  }

  pageCanvas(i, side) {
    const p = this.book.pages[i];
    return renderPage(p.spread_text[side], { sky: p.sky || "#dce8f2", ground: p.ground || "#a8c98a", night: p.background === "night", side, width: 1024 });
  }

  // ---------------------------------------------------------------- frames (Blender build_scene.py)
  zRight(i) { return this.Z_BASE + (this.N - i) * SPACING; }
  zLeft(i) { return Z0 + BT + 0.0008 + (i + 1) * SPACING; }
  leafZ(i, th) { return this.zRight(i) + (this.zLeft(i) - this.zRight(i)) * smooth(th / 180); }
  leafFrame(i, th) { return new THREE.Matrix4().makeTranslation(0, 0, this.leafZ(i, th)).multiply(new THREE.Matrix4().makeRotationY(-th * D2R)); }
  sideFrame(i, left, th) {
    if (left) return new THREE.Matrix4().makeTranslation(0, 0, this.leafZ(i, th[i]))
      .multiply(new THREE.Matrix4().makeRotationY((180 - th[i]) * D2R)).multiply(new THREE.Matrix4().makeTranslation(0, 0, LEAF_T / 2));
    if (i + 1 < this.N) return this.leafFrame(i + 1, th[i + 1]).multiply(new THREE.Matrix4().makeTranslation(0, 0, LEAF_T / 2));
    return new THREE.Matrix4().makeTranslation(0, 0, this.Z_BASE);
  }
  spreadOpen(i, th) { const nxt = i + 1 < this.N ? th[i + 1] : 0; return Math.min(1, Math.max(0, (th[i] - nxt) / 180)); }

  // ---------------------------------------------------------------- per-frame update
  /** state: {cover, leaves:[deg], t, control(i, mech) -> 0..1 | null (use timeline)} */
  update(state) {
    const th = state.leaves, N = this.N;
    this.front.rotation.y = -state.cover * D2R;
    this.spine.rotation.y = -Math.PI / 2 - state.cover * D2R / 2;
    this.leaves.forEach((lf, i) => {
      const ang = th[i], curl = 28 * Math.sin(Math.PI * ang / 180) * (1 - 0.4 * ang / 180);
      lf.g.matrix.copy(this.leafFrame(i, ang)); lf.g.matrixWorldNeedsUpdate = true;
      if (Math.abs(curl - lf.curl) > 0.01) { this._bend(lf.geo, curl * D2R); lf.curl = curl; }
    });
    // page blocks
    let top = this.Z_BASE, firstRight = th.findIndex((a) => a <= 0.5);
    if (firstRight >= 0) top = this.zRight(firstRight) - LEAF_T / 2 - 0.0002;
    this._block(this.blockR, PW / 2, Z0 + BT, top);
    let lastLeft = -1; th.forEach((a, i) => { if (a >= 179.5) lastLeft = i; });
    this._block(this.blockL, -PW / 2, Z0 + BT, lastLeft >= 0 ? this.zLeft(lastLeft) - LEAF_T / 2 - 0.0002 : Z0 + BT + 0.0004);
    this.blockL.visible = lastLeft >= 0 && state.cover > 170;
    // spreads
    this.spreads.forEach((sp, i) => {
      const u = this.spreadOpen(i, th), vis = u > 0.002;
      for (const o of sp.objs.values()) o.visible = false;
      if (!vis) return;
      const fl = this.sideFrame(i, true, th), fr = this.sideFrame(i, false, th);
      const ctl = state.control ? (m) => state.control(i, m) : null;
      const parts = spreadParts(sp.page, this.book.aspects, u, state.t - (state.pageStart ? state.pageStart(i) : 0), this.book.seed + i, sp.mechs, true, ctl);
      for (const p of parts) {
        const o = this._partObj(sp, p);
        o.visible = true;
        const r = p.right, up = p.up, n = p.normal, c = p.center;
        const M = new THREE.Matrix4().set(r[0] * p.w, up[0] * p.h, n[0], c[0], r[1] * p.w, up[1] * p.h, n[1], c[1], r[2] * p.w, up[2] * p.h, n[2], c[2], 0, 0, 0, 1);
        o.matrix.multiplyMatrices(p.on_left ? fl : fr, M); o.matrixWorldNeedsUpdate = true;
      }
    });
  }
  _block(b, x, z0, z1) { const h = Math.max(0.0002, z1 - z0); b.scale.set(1, 1, h); b.position.set(x, 0, z0 + h / 2); }
  _bend(geo, a) {
    const pos = geo.attributes.position, rest = geo.userData.rest;
    for (let k = 0; k < pos.count; k++) {
      const x = rest[k * 3], y = rest[k * 3 + 1];
      if (Math.abs(a) < 1e-4) { pos.setXYZ(k, x, y, 0); continue; }
      const R = PW / a, t = x / R;
      pos.setXYZ(k, R * Math.sin(t), y, -R * (1 - Math.cos(t)));
    }
    pos.needsUpdate = true; geo.computeVertexNormals();
  }
  _partObj(sp, p) {
    let o = sp.objs.get(p.name);
    if (o) return o;
    o = new THREE.Group(); o.matrixAutoUpdate = false;
    if (p.kind === "tissue") {
      const s = new THREE.Shape(); s.moveTo(-0.5, -0.5);
      for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 + Math.PI * i / 24; s.lineTo(-0.5 + Math.cos(a), 0.5 * Math.sin(a)); }
      const m = new THREE.Mesh(new THREE.ShapeGeometry(s), this.paperMaterial(p.color, { transparent: true, opacity: 0.88, roughness: 0.9 }));
      m.castShadow = true; o.add(m);
    } else if (p.kind === "string" || p.kind === "paper" || !p.art) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.paperMaterial(p.kind === "string" ? "#f2f2f2" : p.color));
      m.castShadow = m.receiveShadow = true; o.add(m);
    } else {
      const geo = new THREE.PlaneGeometry(1, 1);
      if (p.uv[1] !== 0 || p.uv[3] !== 1) {
        const uv = geo.attributes.uv;
        for (let k = 0; k < uv.count; k++) uv.setXY(k, p.uv[0] + (p.uv[2] - p.uv[0]) * uv.getX(k), p.uv[1] + (p.uv[3] - p.uv[1]) * uv.getY(k));
      }
      const { fm, bm, depth } = this.cardMaterials(p);
      const f = new THREE.Mesh(geo, fm), b = new THREE.Mesh(geo, bm);
      f.position.z = p.thick / 2; b.position.z = -p.thick / 2;
      if (p.back_flip === "v") b.rotation.x = Math.PI; else b.rotation.y = Math.PI;
      for (const m of [f, b]) { m.castShadow = m.receiveShadow = true; m.customDepthMaterial = depth; o.add(m); }
    }
    this.root.add(o); sp.objs.set(p.name, o);
    return o;
  }

  /** World (Blender coords) position of a mechanic's tab or centre, for the pointing hand. */
  mechPoint(i, m, th, c, t) {
    const u = this.spreadOpen(i, th);
    let pt = tabPoint(m, u, c, t, this.book.seed + i);
    if (!pt) { const ps = m.parts({ u, c, t, seed: 0 }); pt = ps[ps.length - 1].center; }
    return new THREE.Vector3(...pt).applyMatrix4(this.sideFrame(i, isLeft(m), th));
  }
  toThree(v) { return new THREE.Vector3(v.x, v.z, -v.y); }

  // ---------------------------------------------------------------- camera, hand, render
  setCamera(pos, target, lens = 50, fstop = 4, focus = null) {
    this.camera.position.copy(this.toThree(pos));
    this.camera.lookAt(this.toThree(target));
    const aspect = this.camera.aspect;
    this.camera.fov = 2 * Math.atan(36 / aspect / 2 / lens) / D2R;
    this.camera.updateProjectionMatrix();
    this.focusPoint.copy(this.toThree(focus || target)); this.fstop = fstop;
  }
  showHand(pointBlender, visible, time = 0) {
    this.hand.visible = this.ring.visible = !!visible;
    if (!visible) return;
    const p = this.toThree(pointBlender), d = this.camera.position.distanceTo(p);
    const bob = 1 + 0.06 * Math.sin(time * 5);
    this.hand.position.copy(p); this.hand.scale.setScalar(d * 0.16 * bob);
    this.hand.position.y += d * 0.004 * Math.sin(time * 5);
    this.ring.position.copy(p); const rs = d * (0.06 + 0.02 * ((time * 1.5) % 1)); this.ring.scale.setScalar(rs);
    this.ring.material.opacity = 1 - ((time * 1.5) % 1) * 0.8;
  }
  screenOf(pointBlender) {
    const v = this.toThree(pointBlender).project(this.camera), rect = this.canvas.getBoundingClientRect();
    return { x: (v.x + 1) / 2 * rect.width, y: (1 - v.y) / 2 * rect.height, behind: v.z > 1 };
  }
  resize(w, h) {
    w = w || this.canvas.clientWidth || this.canvas.width; h = h || this.canvas.clientHeight || this.canvas.height;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    if (this.quality === "high") {
      this.composer = new EffectComposer(this.renderer, new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 }));
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bokeh = new BokehPass(this.scene, this.camera, { focus: 0.6, aperture: 0.05, maxblur: 0.006 });
      this.composer.addPass(this.bokeh);
      this.composer.addPass(new OutputPass());
      this.composer.setSize(w, h);
    } else this.composer = null;
  }
  render() {
    if (this.composer) {
      this.camera.updateMatrixWorld();
      const d = -this.focusPoint.clone().applyMatrix4(this.camera.matrixWorldInverse).z;   // view-space depth
      this.bokeh.uniforms.focus.value = d;
      this.bokeh.uniforms.aperture.value = 0.07 * (2.8 / this.fstop);
      this.composer.render();
    } else this.renderer.render(this.scene, this.camera);
  }
}
