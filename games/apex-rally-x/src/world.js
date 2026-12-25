// Procedural special stage: route, elevation, terrain, road, forest, props, grass.
import * as THREE from 'three/webgpu';
import { texture, textureLoad, uv, vec2, vec3, vec4, cameraViewMatrix, cameraPosition, normalize, float, ivec2, uniform, attribute, varying, positionLocal, positionGeometry, positionWorld, normalWorld, normalGeometry, instancedBufferAttribute, instanceIndex, hash, sin, cos, mod, floor, clamp as tclamp, mix, smoothstep, step, fract, length, max, min, dot, pow } from 'three/tsl';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, lerp, smooth, wrapAngle, mulberry32, makeNoise, fbm, ridge, makeCanvas, hexRgb } from './util.js';
import { gpuHeightfield } from './gpu.js';
import { trafficModels } from './traffic.js';
import { SpriteSet, flatTerrainMaterial, flatRoadMaterial, LAYER_HIDDEN, skyLight } from './sprites.js';
import { buildPeople, peopleFigures } from './people.js';
import { groundAtlas, foliageAtlas, treeModels, makePNoise, buildingTextures, addBuilding } from './scenery.js';
import { kitTree, kitHouse, kitHouses, kitPeople, kitDress } from './kitscene.js';
import { readDetail, levelWater, shore, bridgeRoad, carve, blockedAt, realBuildings, buildDetail } from './mapdetail.js';

const col = s => new THREE.Color(s);
const c3 = c => vec3(c.r, c.g, c.b); // a colour as a shader constant (vec3(colour) itself comes out black)
const pause = () => new Promise(r => setTimeout(r, 0));
const DS = 2; // metres between route samples

export class World {
  constructor(scene, renderer) {
    this.scene = scene; this.renderer = renderer; this.group = null;
    this.timeN = uniform(0);
    this.nightU = uniform(0);
    this.grassLight = uniform(new THREE.Vector3(0, 1, 0)); // direction of the sun or moon
    this.grassSun = uniform(new THREE.Color(1, 1, 1)); this.grassAmbC = uniform(new THREE.Color(0.3, 0.3, 0.3));
    this.aniso = 8;
    // trees: near models inside lodD of lodCam, far models beyond it; undergrowth only inside shrubD
    this.lodCam = uniform(new THREE.Vector3()); this.lodD = uniform(110); this.shrubD = uniform(70);
    // the sun's shadow map only reaches shadowR from shadowC: past that, the shade under trees comes from the baked light map
    this.shadowC = uniform(new THREE.Vector2()); this.shadowR = uniform(42);
    this.sunDir = new THREE.Vector3(0.3, 0.8, 0.5).normalize();
    this.sunU = uniform(new THREE.Vector3(0, 1, 0)); this.bounceU = uniform(new THREE.Color(0, 0, 0)); this.cloudK = uniform(0); // how dark the shadows of drifting clouds are on the land (0: none)
  }

  // the shadow of the clouds at a point of the world: slow blotches a few hundred metres across, drifting with the wind
  // light from the sky and off the land that reaches a face turned away from the sun (multiply by the surface's own colour)
  // and the sunlight thrown back up by the ground, which is most of what lights a wall, a bank or a rock on its shaded side
  fillNode() { return skyLight.mul(tclamp(float(0.55).sub(dot(normalWorld, this.sunU)), 0, 1)).mul(0.3).add(this.bounceU.mul(float(0.5).sub(normalWorld.y.mul(0.5)))); }

  cloudNode(wp) {
    const c = texture(groundAtlas(Math.min(8, this.aniso)).detail, wp.div(830).add(vec2(this.timeN.mul(0.004), this.timeN.mul(0.0015)))).a;
    return float(1).sub(smoothstep(0.5, 0.72, c).mul(this.cloudK));
  }

  dispose() {
    if (!this.group) return;
    this.usePictures(false); // hand the 3D materials back first, so everything is freed below
    if (this.pictures) { for (const s of this.pictures.sets) s.dispose(); this.pictures.terrain.dispose(); this.pictures.road.dispose(); this.pictures = null; }
    this.group.traverse(o => {
      if (o.geometry && !o.userData.keepGeo) o.geometry.dispose(); // (the kit's models are shared between stages)
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of ms) {
        for (const k of ['map', 'normalMap', 'roughnessMap', 'alphaMap']) if (m[k]) m[k].dispose();
        if (m.userData.extra) for (const t of m.userData.extra) t.dispose();
        m.dispose();
      }
    });
    if (this.picGeos) for (const g of this.picGeos.values()) g.geo.dispose();
    if (this.kitDress) { this.kitDress.dispose(); this.kitDress = null; } this.kitStat = null;
    this.scene.remove(this.group); this.group = null;
  }

  async build({ loc, seed, quality, route = null, relief = null, detail = null }, progress = () => {}) {
    this.dispose(); this.traffic = null; this.treeMeshes = []; this.nearTiles = []; this.farMeshes = []; this.treeList = []; this.flatOnly = []; this.ground = []; this.roads = []; this.standing = []; this.crowdMeshes = []; this.crowdData = null; this.pictures = null; this.art = '3d';
    this.picGeos = new Map(); this.flatOn = false; this.buildings = [];
    this.group = new THREE.Group(); this.scene.add(this.group);
    this.loc = loc; this.seed = seed; this.Q = quality;
    const rng = mulberry32(seed);
    const nA = makeNoise(seed ^ 0x9e3779b9), nB = makeNoise(seed * 31 + 7), nC = makeNoise(seed * 17 + 3);
    this.nD = makeNoise(seed * 5 + 11); this.nR = makeNoise(seed + 99); this.nT = makeNoise(seed * 3 + 1);
    const amp = loc.amp, sc = loc.scale, ra = loc.ridgeAmp || 0;
    this.low = (x, z) => amp * fbm(nA, x / sc, z / sc, 2) + ra * ridge(nB, x / (sc * 1.6), z / (sc * 1.6), 2);
    this.nat0 = (x, z) => amp * fbm(nA, x / sc, z / sc, 5) + ra * ridge(nB, x / (sc * 1.6), z / (sc * 1.6), 4);
    this.nat = (x, z) => this.nat0(x, z) + loc.detail * fbm(nC, x / 55, z / 55, 3);
    this.ridgeN = nB;
    // Apex Rally X: real hills. With a height for every place (relief.field) the land is that, plus the small detail the data is too coarse to hold.
    this.relief = relief && (relief.field || relief.profile) ? relief : null;
    if (this.relief && this.relief.field) {
      const f = this.relief.field, soft = Math.min(2.5, loc.amp * 0.035);
      this.low = f; this.nat0 = f;
      this.nat = (x, z) => f(x, z) + loc.detail * fbm(nC, x / 55, z / 55, 3) + soft * fbm(nA, x / 150, z / 150, 2);
    }
    this.detail = route && detail ? readDetail(detail) : null; this.blk = null; this.bridge = null;
    if (this.detail) { levelWater(this.detail, this.nat0); if (this.detail.open) { const D = this.detail; for (const k of ['nat0', 'nat', 'low']) { const f = this[k]; this[k] = (x, z) => shore(D, x, z, f(x, z)); } } }
    this.noisePerms = [nA.perm, nB.perm, nC.perm];
    this.hw = loc.roadW / 2; this.roadVlen = 2 * this.hw * 8; // metres of road before its surface picture repeats
    this.bare = loc.surface === 'snow' ? 0 : clamp(0.95 - (loc.grass.density || 0) * 0.75, 0.12, 0.8);

    progress(0.04, 'Surveying the route');
    if (route) this.routePath(route); else this.genPath(rng);
    if (this.relief && !this.relief.field) this.fitTrend();
    await pause();
    this.genElevation(rng);
    if (this.relief && this.relief.soft) this.easeLand();
    this.genNotes();
    progress(0.12, 'Shaping terrain');
    await this.genTerrain(progress);
    progress(0.62, 'Laying the road');
    this.buildRoad();
    if (loc.dual) this.buildRoad(-(2 * this.hw + loc.dual), true); // the opposite carriageway across the median
    await pause();
    this.buildFar();
    progress(0.72, 'Growing the forest');
    this.planBuildings();
    this.buildTrees(rng); await pause();
    progress(0.86, 'Placing marshals and fans');
    this.buildProps(rng);
    this.buildBuildings(); if (quality.ground !== 0 && !(loc.kitScene && loc.kitScene.fx)) this.buildFurniture();
    if (loc.kitScene) kitDress(this, loc.kitScene);
    if (this.detail) { progress(0.9, 'Laying out the real map'); buildDetail(this); }
    this.buildGrass();
    progress(0.95, 'Lighting the landscape');
    this.bakeStatic(); this.bakeSun(this.sunDir);
    this.lodD.value = this.flatOn ? 1e5 : (quality.treeLod || 110); this.shrubD.value = quality.shrubD || 70;
    this.update(0, { position: new THREE.Vector3(this.X[this.startIdx], this.Y[this.startIdx] + 2, this.Z[this.startIdx]) });
    progress(1, 'Ready');
  }

  // ---------- route ----------
  genPath(rng) {
    const loc = this.loc, cv = loc.curves;
    let best = null;
    for (let attempt = 0; attempt < 14; attempt++) {
      const L = loc.len[0] + rng() * (loc.len[1] - loc.len[0]);
      const Rlim = Math.sqrt(L) * 14;
      const xs = [0], zs = [0], hs = [];
      let x = 0, z = 0, h = rng() * Math.PI * 2, k = 0, kt = 0, left = 70, lastS = rng() < 0.5 ? 1 : -1, total = 0;
      hs.push(h);
      const cell = 40, hash = new Map();
      const key = (a, b) => (a + 4096) * 8192 + (b + 4096);
      const put = i => { const kk = key(Math.floor(xs[i] / cell), Math.floor(zs[i] / cell)); let a = hash.get(kk); if (!a) hash.set(kk, a = []); a.push(i); };
      const near = (px, pz, maxI) => {
        let b = 1e12; const cx = Math.floor(px / cell), cz = Math.floor(pz / cell);
        for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) {
          const arr = hash.get(key(cx + a, cz + c)); if (!arr) continue;
          for (const i of arr) { if (i > maxI) continue; const d = (xs[i] - px) ** 2 + (zs[i] - pz) ** 2; if (d < b) b = d; }
        }
        return Math.sqrt(b);
      };
      put(0);
      let n = 1;
      while (total < L) {
        if (left <= 0) {
          const r = rng();
          if (r < cv.straight) { kt = (rng() - 0.5) * 0.003; left = 40 + rng() * 200 * (cv.slen || 1); }
          else if (r < cv.straight + (cv.hairpin || 0)) { const R = 11 + rng() * 6; lastS = -lastS; kt = lastS / R; left = R * Math.PI * (0.82 + rng() * 0.15); }
          else { const R = cv.rmin + (cv.rmax - cv.rmin) * Math.pow(rng(), 1.5); if (rng() < 0.68) lastS = -lastS; kt = lastS / R; left = Math.max(16, R * (0.3 + rng() * 1.25)); }
        }
        const rad = Math.hypot(x, z);
        if (rad > Rlim) { const dh = wrapAngle(Math.atan2(-x, -z) - h); if (Math.abs(dh) > 0.35) { kt = Math.sign(dh) / 70; left = Math.max(left, 20); } }
        if (n > 80 && n % 3 === 0) {
          const la = 55;
          if (near(x + Math.sin(h) * la, z + Math.cos(h) * la, n - 70) < 50) {
            const dl = near(x + Math.sin(h + 0.9) * la, z + Math.cos(h + 0.9) * la, n - 70);
            const dr = near(x + Math.sin(h - 0.9) * la, z + Math.cos(h - 0.9) * la, n - 70);
            kt = (dl > dr ? 1 : -1) / 45; left = 36;
          }
        }
        const dk = Math.max(0.0012, Math.abs(kt) / 10);
        k += clamp(kt - k, -dk, dk);
        h += k * DS; x += Math.sin(h) * DS; z += Math.cos(h) * DS; total += DS; left -= DS;
        xs.push(x); zs.push(z); hs.push(h); put(n); n++;
      }
      // run-out straight after the finish
      for (let j = 0; j < 45; j++) { k *= 0.85; h += k * DS; x += Math.sin(h) * DS; z += Math.cos(h) * DS; xs.push(x); zs.push(z); hs.push(h); put(n); n++; }
      let minGap = 1e9;
      for (let i = 50; i < n; i += 2) minGap = Math.min(minGap, near(xs[i], zs[i], i - 45));
      const cand = { xs, zs, hs, n, gap: minGap };
      if (!best || cand.gap > best.gap) best = cand;
      if (minGap > 26) break;
    }
    const { xs, zs, hs, n } = best;
    this.n = n;
    this.X = Float32Array.from(xs); this.Z = Float32Array.from(zs); this.HD = Float32Array.from(hs);
    this.S = new Float32Array(n); for (let i = 0; i < n; i++) this.S[i] = i * DS;
    this.K = new Float32Array(n);
    for (let i = 0; i < n; i++) { const a = Math.max(0, i - 5), b = Math.min(n - 1, i + 5); this.K[i] = b > a ? wrapAngle(this.HD[b] - this.HD[a]) / ((b - a) * DS) : 0; }
    this.length = (n - 1) * DS;
  }

  // a real road: resample the surveyed polyline (metres, x west / z north) to the 2 m route spacing
  routePath(pts) {
    const xs = [pts[0][0]], zs = [pts[0][1]];
    let acc = 0;
    for (let k = 0; k < pts.length - 1; k++) {
      let ax = pts[k][0], az = pts[k][1]; const bx = pts[k + 1][0], bz = pts[k + 1][1];
      let d = Math.hypot(bx - ax, bz - az);
      while (acc + d >= DS) { const t = (DS - acc) / d; ax += (bx - ax) * t; az += (bz - az) * t; xs.push(ax); zs.push(az); d = Math.hypot(bx - ax, bz - az); acc = 0; }
      acc += d;
    }
    const n = xs.length; this.n = n;
    this.X = Float32Array.from(xs); this.Z = Float32Array.from(zs);
    this.HD = new Float32Array(n);
    let prev = 0;
    for (let i = 0; i < n; i++) {
      const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
      let h = Math.atan2(xs[b] - xs[a], zs[b] - zs[a]);
      if (i) h = prev + wrapAngle(h - prev);
      this.HD[i] = prev = h;
    }
    this.S = new Float32Array(n); for (let i = 0; i < n; i++) this.S[i] = i * DS;
    this.K = new Float32Array(n);
    for (let i = 0; i < n; i++) { const a = Math.max(0, i - 5), b = Math.min(n - 1, i + 5); this.K[i] = b > a ? wrapAngle(this.HD[b] - this.HD[a]) / ((b - a) * DS) : 0; }
    this.length = (n - 1) * DS;
  }

  // Apex Rally X: a fixed thing the car can hit: a post, a parapet, a wall
  solid(x, z, r) { const k = this.rkey(Math.floor(x / this.TC), Math.floor(z / this.TC)); let c = this.treeHash.get(k); if (!c) this.treeHash.set(k, c = []); c.push(x, z, r); }
  // the road was graded through hills it did not follow exactly, so the hillside is eased to it over 200 m: no walls beside the road
  easeLand() {
    const X = this.X, Z = this.Z, Y = this.Y, n = this.n, f = this.nat0, st = 5, S = 24, R = 200, m = Math.floor((n - 1) / st) + 1, d = new Float32Array(m);
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < n; i++) { x0 = Math.min(x0, X[i]); x1 = Math.max(x1, X[i]); z0 = Math.min(z0, Z[i]); z1 = Math.max(z1, Z[i]); }
    x0 -= R + S; z0 -= R + S; const w = Math.ceil((x1 + R + S - x0) / S) + 1, h = Math.ceil((z1 + R + S - z0) / S) + 1, G = new Float32Array(w * h), B = new Float32Array(w * h).fill(1e18);
    for (let k = 0; k < m; k++) { const i = k * st; d[k] = Y[i] - f(X[i], Z[i]); }
    for (let k = 0; k < m; k++) { const x = X[k * st], z = Z[k * st], q = (d[Math.max(0, k - 1)] + d[k] + d[Math.min(m - 1, k + 1)]) / 3; for (let j = Math.max(0, Math.floor((z - R - z0) / S)); j <= Math.min(h - 1, Math.ceil((z + R - z0) / S)); j++) for (let i = Math.max(0, Math.floor((x - R - x0) / S)); i <= Math.min(w - 1, Math.ceil((x + R - x0) / S)); i++) { const e = (x0 + i * S - x) ** 2 + (z0 + j * S - z) ** 2, c = j * w + i; if (e < B[c]) { B[c] = e; G[c] = q; } } }
    for (let c = 0; c < G.length; c++) G[c] *= 1 - smooth(26, 195, Math.sqrt(B[c]));
    const corr = (x, z) => { const u = (x - x0) / S, v = (z - z0) / S, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i >= w - 1 || j >= h - 1) return 0; const a = u - i, b = v - j, c = j * w + i; return lerp(lerp(G[c], G[c + 1], a), lerp(G[c + w], G[c + w + 1], a), b); };
    const n0 = this.nat, l0 = this.low; this.nat0 = (x, z) => f(x, z) + corr(x, z); this.nat = (x, z) => n0(x, z) + corr(x, z); this.low = (x, z) => l0(x, z) + corr(x, z);
  }
  // Apex Rally X: the road's own heights, one for each sample of the route
  profileY() {
    const P = this.relief.profile, n = this.n, m = P.length, out = new Float32Array(n);
    for (let i = 0; i < n; i++) { const f = i / (n - 1) * (m - 1), a = Math.min(m - 2, Math.floor(f)), t = f - a; out[i] = P[a] + (P[a + 1] - P[a]) * t; }
    return out;
  }
  // a road that knows its heights but not the land around it: the made-up land is lifted and lowered to meet it
  fitTrend() {
    const X = this.X, Z = this.Z, n = this.n, P = this.profileY(), step = Math.max(4, Math.round(44 / DS)), sx = [], sz = [], so = [];
    for (let i = 0; i < n; i += step) { sx.push(X[i]); sz.push(Z[i]); so.push(P[i] - this.nat0(X[i], Z[i])); }
    const m = sx.length, b0 = this.nat0, bN = this.nat, bL = this.low;
    const trend = (x, z) => { let sw = 0, sv = 0; for (let k = 0; k < m; k++) { const dx = x - sx[k], dz = z - sz[k], q = 1 / (dx * dx + dz * dz + 500), w2 = q * q; sw += w2; sv += w2 * so[k]; } return sv / sw; };
    this.nat0 = (x, z) => b0(x, z) + trend(x, z); this.nat = (x, z) => bN(x, z) + trend(x, z); this.low = (x, z) => bL(x, z) + trend(x, z);
  }

  genElevation(rng) {
    const loc = this.loc, n = this.n, X = this.X, Z = this.Z;
    let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
    for (let i = 0; i < n; i++) { minX = Math.min(minX, X[i]); maxX = Math.max(maxX, X[i]); minZ = Math.min(minZ, Z[i]); maxZ = Math.max(maxZ, Z[i]); }
    this.wl = -1e9;
    if (loc.water && !this.relief) {
      const r = mulberry32(this.seed + 5), s = [];
      for (let i = 0; i < 3000; i++) s.push(this.nat(lerp(minX - 300, maxX + 300, r()), lerp(minZ - 300, maxZ + 300, r())));
      s.sort((a, b) => a - b); this.wl = s[Math.floor(s.length * loc.water)];
    }
    let Y = new Float32Array(n);
    for (let i = 0; i < n; i++) Y[i] = Math.max(this.nat0(X[i], Z[i]), this.wl + 1.8);
    const rel = this.relief; if (rel && rel.profile) Y = this.profileY();
    const blur = (A, w) => { const B = new Float32Array(n); let acc = 0; const c = []; for (let i = 0; i < n; i++) { let s = 0, m = 0; for (let j = Math.max(0, i - w); j <= Math.min(n - 1, i + w); j++) { s += A[j]; m++; } B[i] = s / m; } return B; };
    // worked-out hills: grade the road through them as a road crew would, the way Wild & Wonderful does
    if (rel && rel.soft) { let a = Y, b = Y; for (let p = 0; p < 3; p++) { a = blur(a, 110); b = blur(b, 26); } Y = a.map((v, i) => v * 0.55 + b[i] * 0.45); }
    if (this.detail) { this.bridge = loc.dual ? null : bridgeRoad(this.detail, X, Z, Y); }
    const w = Math.max(2, Math.round((rel && !loc.dual ? Math.min(loc.smoothM, rel.profile ? 8 : 16) : loc.smoothM) / DS)); // an interstate stays as smooth as it was built
    for (let p = 0; p < 3; p++) Y = blur(Y, w);
    const g = (rel ? (loc.dual ? loc.maxGrade * 1.4 : Math.max(loc.maxGrade, 0.17)) : loc.maxGrade) * DS;
    for (let i = 1; i < n; i++) Y[i] = clamp(Y[i], Y[i - 1] - g, Y[i - 1] + g);
    for (let i = n - 2; i >= 0; i--) Y[i] = clamp(Y[i], Y[i + 1] - g, Y[i + 1] + g);
    for (let p = 0; p < 2; p++) Y = blur(Y, 3);
    // crests and jumps on straight bits
    this.crests = [];
    const count = Math.round((loc.crests || 0) * (rel && rel.field ? 0.5 : 1) * this.length / 1000);
    for (let c = 0; c < count; c++) {
      for (let tries = 0; tries < 25; tries++) {
        const i = 60 + Math.floor(rng() * (n - 140));
        let ok = true; for (let j = i - 14; j <= i + 14; j++) if (Math.abs(this.K[j]) > 1 / 150) { ok = false; break; }
        if (!ok || this.crests.some(cc => Math.abs(cc.i - i) < 40)) continue;
        const hgt = (0.6 + rng() * 1.2) * loc.crestH, half = 11 + rng() * 9;
        for (let j = Math.max(0, i - 15); j <= Math.min(n - 1, i + 15); j++) { const d = Math.abs(j - i) * DS; if (d < half) Y[j] += hgt * 0.5 * (1 + Math.cos(Math.PI * d / half)); }
        this.crests.push({ i, h: hgt }); break;
      }
    }
    for (let i = 0; i < n; i++) Y[i] = Math.max(Y[i], this.wl + 1.3);
    this.Y = Y;
    const B = new Float32Array(n);
    for (let i = 0; i < n; i++) { let s = 0, m = 0; for (let j = Math.max(0, i - 6); j <= Math.min(n - 1, i + 6); j++) { s += this.K[j]; m++; } B[i] = clamp((s / m) * (loc.bankK || 0), -0.07, 0.07); }
    this.B = B;
    this.startIdx = 35; this.finishIdx = n - 46;
    this.startS = this.S[this.startIdx]; this.finishS = this.S[this.finishIdx];
    const span = this.finishS - this.startS;
    this.splits = [this.startS + span / 3, this.startS + span * 2 / 3];
  }

  // pace notes from curvature and crests
  genNotes() {
    const n = this.n, K = this.K, th = 1 / 210, notes = [];
    let i = this.startIdx;
    while (i < this.finishIdx) {
      if (Math.abs(K[i]) > th) {
        const sg = Math.sign(K[i]); let j = i, minR = 1e9, minAt = i, ang = 0;
        while (j < n && K[j] * sg > th * 0.7) { const R = 1 / Math.abs(K[j]); if (R < minR) { minR = R; minAt = j; } ang += Math.abs(K[j]) * DS; j++; }
        if (ang > 0.2) {
          const sev = minR < 18 ? 0 : minR < 30 ? 1 : minR < 45 ? 2 : minR < 65 ? 3 : minR < 92 ? 4 : minR < 135 ? 5 : 6;
          const mods = [];
          if (ang > 1.9 && sev > 0) mods.push('long');
          const pos = (minAt - i) / Math.max(1, j - i);
          if (sev > 0 && j - i > 12) { if (pos > 0.72) mods.push('tightens'); else if (pos < 0.22 && ang > 0.8) mods.push('opens'); }
          notes.push({ i, s: this.S[i], end: this.S[j - 1], dir: sg > 0 ? 'L' : 'R', sev, mods });
        }
        i = j;
      } else i++;
    }
    for (const c of this.crests) notes.push({ i: c.i - 8, s: this.S[Math.max(0, c.i - 8)], end: this.S[c.i + 4], dir: 'C', sev: c.h > 1.3 ? 'jump' : 'crest', mods: [] });
    notes.sort((a, b) => a.s - b.s);
    for (let k = 0; k < notes.length; k++) {
      const a = notes[k], b = notes[k + 1];
      const gap = b ? b.s - a.end : 0;
      let txt = a.dir === 'C' ? (a.sev === 'jump' ? 'jump' : 'over crest') : a.sev === 0 ? `hairpin ${a.dir === 'L' ? 'left' : 'right'}` : `${a.dir === 'L' ? 'left' : 'right'} ${a.sev}`;
      if (a.mods.length) txt += ' ' + a.mods.join(' ');
      if (b && gap < 25) txt += ' into';
      else if (b && gap >= 85) txt += ', ' + Math.min(400, Math.round(gap / 50) * 50);
      a.text = txt; a.gap = gap;
    }
    this.notes = notes;
  }

  // ---------- road queries ----------
  buildRoadHash() {
    this.RC = 36; this.rhash = new Map();
    for (let i = 0; i < this.n; i++) {
      const k = this.rkey(Math.floor(this.X[i] / this.RC), Math.floor(this.Z[i] / this.RC));
      let a = this.rhash.get(k); if (!a) this.rhash.set(k, a = []); a.push(i);
    }
    this._q = { d: 0, lat: 0, i: 0, t: 0, y: 0 };
  }
  rkey(a, b) { return (a + 4096) * 8192 + (b + 4096); }

  roadNearest(x, z) {
    const X = this.X, Z = this.Z, cx = Math.floor(x / this.RC), cz = Math.floor(z / this.RC);
    let best = 1e18, bi = -1;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const arr = this.rhash.get(this.rkey(cx + a, cz + b)); if (!arr) continue;
      for (let k = 0; k < arr.length; k++) { const i = arr[k], dx = x - X[i], dz = z - Z[i], d = dx * dx + dz * dz; if (d < best) { best = d; bi = i; } }
    }
    if (bi < 0) return null;
    let bd = 1e18, bs = bi, bt = 0;
    for (let s = bi - 1; s <= bi; s++) {
      if (s < 0 || s >= this.n - 1) continue;
      const ax = X[s], az = Z[s], ex = X[s + 1] - ax, ez = Z[s + 1] - az;
      const t = clamp(((x - ax) * ex + (z - az) * ez) / (ex * ex + ez * ez), 0, 1);
      const px = ax + ex * t, pz = az + ez * t, d = (x - px) ** 2 + (z - pz) ** 2;
      if (d < bd) { bd = d; bs = s; bt = t; }
    }
    const q = this._q, h = this.HD[bs];
    const px = lerp(X[bs], X[bs + 1] ?? X[bs], bt), pz = lerp(Z[bs], Z[bs + 1] ?? Z[bs], bt);
    q.lat = (x - px) * -Math.cos(h) + (z - pz) * Math.sin(h);
    q.d = Math.sqrt(bd); q.i = bs; q.t = bt;
    q.y = lerp(this.Y[bs], this.Y[bs + 1] ?? this.Y[bs], bt) + q.lat * lerp(this.B[bs], this.B[bs + 1] ?? this.B[bs], bt);
    return q;
  }

  nearestIdx(x, z, hint, win = 40) {
    let best = 1e18, bi = hint;
    const a = Math.max(0, hint - win), b = Math.min(this.n - 1, hint + win);
    for (let i = a; i <= b; i++) { const dx = x - this.X[i], dz = z - this.Z[i], d = dx * dx + dz * dz; if (d < best) { best = d; bi = i; } }
    return bi;
  }
  globalNearest(x, z) { return this.nearestIdx(x, z, this.n >> 1, this.n); }
  lateral(x, z, i) { const h = this.HD[i]; return (x - this.X[i]) * -Math.cos(h) + (z - this.Z[i]) * Math.sin(h); }
  along(x, z, i) { const h = this.HD[i]; return this.S[i] + (x - this.X[i]) * Math.sin(h) + (z - this.Z[i]) * Math.cos(h); }

  // ---------- terrain ----------
  async genTerrain(progress) {
    const loc = this.loc, X = this.X, Z = this.Z, n = this.n, hw = this.hw;
    this.buildRoadHash();
    let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
    for (let i = 0; i < n; i++) { minX = Math.min(minX, X[i]); maxX = Math.max(maxX, X[i]); minZ = Math.min(minZ, Z[i]); maxZ = Math.max(maxZ, Z[i]); }
    const M = 380; minX -= M; maxX += M; minZ -= M; maxZ += M;
    let cs = 3;
    while (((maxX - minX) / cs) * ((maxZ - minZ) / cs) > this.Q.terrainVerts) cs *= 1.08;
    const nx = Math.ceil((maxX - minX) / cs) + 1, nz = Math.ceil((maxZ - minZ) / cs) + 1;
    maxX = minX + (nx - 1) * cs; maxZ = minZ + (nz - 1) * cs;
    const H = new Float32Array(nx * nz), D = new Float32Array(nx * nz);
    this.T = { x0: minX, z0: minZ, x1: maxX, z1: maxZ, cs, nx, nz, H, D };
    // the baked light map, one texel per point of the terrain: R sun past the hills, G sun past the trees, B open sky, A leaf litter
    this.bake = new Uint8Array(nx * nz * 4); for (let k = 0; k < nx * nz; k++) { this.bake[k * 4] = this.bake[k * 4 + 1] = this.bake[k * 4 + 2] = 255; }
    this.bakeTex = new THREE.DataTexture(this.bake, nx, nz, THREE.RGBAFormat, THREE.UnsignedByteType);
    this.bakeTex.magFilter = this.bakeTex.minFilter = THREE.LinearFilter; this.bakeTex.needsUpdate = true;
    const snowB = loc.snowBank || 0;
    const dual = loc.dual || 0;
    const wFlat = dual ? 3 * hw + dual + 3 : hw + (snowB ? 4.2 : 3.2), blendW = dual ? 40 : 24, EB = 160;
    const t0 = performance.now();
    let res = null;
    if (this.gpu && this.gpu.ok && !this.relief) {
      progress(0.2, 'Shaping terrain on the GPU');
      res = await gpuHeightfield(this.gpu, this, this.T, { amp: loc.amp, sc: loc.scale, ra: loc.ridgeAmp || 0, detail: loc.detail, hw, wFlat, blendW, snowB, EB, dual });
    }
    this.usedGPU = !!res;
    if (res) { H.set(res.H); D.set(res.D); }
    else for (let j = 0; j < nz; j++) {
      const z = minZ + j * cs;
      for (let i = 0; i < nx; i++) {
        const x = minX + i * cs, idx = j * nx + i;
        let h = this.nat(x, z);
        const e = Math.min(x - minX, maxX - x, z - minZ, maxZ - z);
        if (e < EB) h = lerp(this.low(x, z), h, smooth(0, EB, e));
        let d = 1e9;
        const q = this.roadNearest(x, z);
        if (q) {
          d = q.d;
          if (d < wFlat) {
            let hh = q.y;
            if (snowB) hh += snowB * Math.sin(Math.PI * clamp((d - (hw + 0.6)) / 3.6, 0, 1));
            else if (d > hw + 0.4 && !dual) hh -= 0.18 * smooth(hw + 0.4, wFlat, d);
            h = hh;
          } else if (d < wFlat + blendW) {
            h = lerp(q.y - (snowB ? 0 : 0.18), h, smooth(0, 1, (d - wFlat) / blendW));
          }
        }
        H[idx] = h; D[idx] = d;
      }
      if (j % 40 === 0) { progress(0.12 + 0.4 * j / nz, 'Shaping terrain'); await pause(); }
    }
    this.terrainMs = performance.now() - t0;
    // chamfer distance so every cell knows its distance to the road
    const s1 = cs, s2 = cs * Math.SQRT2;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i; let v = D[k];
      if (i > 0) v = Math.min(v, D[k - 1] + s1);
      if (j > 0) { v = Math.min(v, D[k - nx] + s1); if (i > 0) v = Math.min(v, D[k - nx - 1] + s2); if (i < nx - 1) v = Math.min(v, D[k - nx + 1] + s2); }
      D[k] = v;
    }
    for (let j = nz - 1; j >= 0; j--) for (let i = nx - 1; i >= 0; i--) {
      const k = j * nx + i; let v = D[k];
      if (i < nx - 1) v = Math.min(v, D[k + 1] + s1);
      if (j < nz - 1) { v = Math.min(v, D[k + nx] + s1); if (i < nx - 1) v = Math.min(v, D[k + nx + 1] + s2); if (i > 0) v = Math.min(v, D[k + nx - 1] + s2); }
      D[k] = v;
    }
    if (this.detail) carve(this);
    progress(0.54, 'Painting the landscape');
    await pause();
    this.buildTerrainMeshes();
  }

  height(x, z) {
    const T = this.T;
    let gx = (x - T.x0) / T.cs, gz = (z - T.z0) / T.cs;
    gx = clamp(gx, 0, T.nx - 1.001); gz = clamp(gz, 0, T.nz - 1.001);
    const i = gx | 0, j = gz | 0, fx = gx - i, fz = gz - j, H = T.H, k = j * T.nx + i;
    const ha = H[k], hb = H[k + 1], hc = H[k + T.nx], hd = H[k + T.nx + 1];
    return fx + fz < 1 ? ha + (hb - ha) * fx + (hc - ha) * fz : hd + (hc - hd) * (1 - fx) + (hb - hd) * (1 - fz);
  }
  normal(x, z, out) {
    const e = 0.9, hl = this.height(x - e, z), hr = this.height(x + e, z), hd = this.height(x, z - e), hu = this.height(x, z + e);
    return out.set(hl - hr, 2 * e, hd - hu).normalize();
  }
  // height of what you actually see: the road ribbon where there is road, the terrain elsewhere
  surfaceY(x, z, hint) {
    let i = this.nearestIdx(x, z, hint, 6);
    const th = this.height(x, z), lat = this.lateral(x, z, i);
    if (Math.abs(lat) > this.hw + 0.3) return th;
    const h = this.HD[i];
    let d = (x - this.X[i]) * Math.sin(h) + (z - this.Z[i]) * Math.cos(h);
    if (d < 0 && i > 0) { i--; d += DS; }
    const j = Math.min(i + 1, this.n - 1), t = clamp(d / DS, 0, 1);
    const ry = lerp(this.Y[i], this.Y[j], t) + lat * lerp(this.B[i], this.B[j], t) + 0.025;
    return Math.max(ry, th);
  }
  bump(x, z) { return this.nR(x * 0.31, z * 0.31) * 0.6 + this.nR(x * 1.4 + 40, z * 1.4) * 0.4; }
  roadDist(x, z) {
    const T = this.T; const i = clamp(Math.round((x - T.x0) / T.cs), 0, T.nx - 1), j = clamp(Math.round((z - T.z0) / T.cs), 0, T.nz - 1);
    return T.D[j * T.nx + i];
  }

  palette() {
    const c = this.loc.col;
    const t = this.loc.trees, woods = t.types.length && t.density > 0 && this.loc.surface !== 'snow' && !t.snowy;
    return { g1: col(c.g1), g2: col(c.g2), rock: col(c.rock), verge: col(c.verge), bed: col(c.bed || c.rock), snow: c.snow ? col(c.snow) : null, road: col(this.loc.road.base),
      wood: woods ? col(c.g1).multiplyScalar(0.55).lerp(col('#1f3a1c'), 0.35) : null, woodK: woods ? 0.6 * Math.min(1, t.density) : 0 };
  }

  // what the ground is at a point: the colour of the grass (or of the snow, on a snow rally) and how much rock, bare soil and snow lies over it
  groundAt(x, z, h, ny, d, P) {
    const loc = this.loc, hw = this.hw, nD = this.nD, G = this._g || (this._g = { grass: new THREE.Color(), rock: 0, soil: 0, snow: 0, road: false });
    const v = fbm(nD, x / 90, z / 90, 3) * 0.5 + 0.5, v2 = nD(x / 13, z / 13) * 0.5 + 0.5;
    G.grass.copy(P.g1).lerp(P.g2, clamp(v * 1.3 - 0.15, 0, 1)).multiplyScalar(0.84 + 0.3 * v2);
    const slope = 1 - ny;
    G.rock = smooth(0.2, 0.42, slope + (v2 - 0.5) * 0.12);
    G.snow = P.snow && loc.snowLine != null ? smooth(loc.snowLine - 10, loc.snowLine + 25, h + v * 25) * (1 - smooth(0.45, 0.7, slope)) : 0;
    // where the woods are thick the land itself is darker, so far hillsides read as forest and not as lawn with trees dotted on it
    if (P.wood) { const dens = clamp(fbm(this.nT, x / 260, z / 260, 3) * 0.9 + 0.55, 0, 1); G.grass.lerp(P.wood, dens * dens * P.woodK); }
    if (this.wl > -1e8 && h < this.wl + 1) G.grass.lerp(P.bed, smooth(this.wl + 1, this.wl - 1.2, h));
    // bare earth: worn patches out in the open, and the verge beside the road
    const bare = this.bare * smooth(0.5, 0.78, nD(x / 31 + 7, z / 31 - 3) * 0.5 + 0.5 + (v - 0.5) * 0.35);
    const verge = d < hw + 9 ? (1 - smooth(hw + 0.4, hw + 5 + v2 * 4, d)) * 0.92 : 0;
    G.soil = Math.max(bare, verge); G.rock *= Math.max(smooth(hw + 5, hw + 11, d), smooth(0.4, 0.58, slope)); // the banks right beside the road are earth (or snow), not bare rock, unless the road was cut through a cliff
    G.road = d < hw;
    return G;
  }

  // the same, as one colour: what 2D mode and the far mountains are painted with
  shadeVertex(out, x, z, h, ny, d, P) {
    const G = this.groundAt(x, z, h, ny, d, P);
    out.copy(G.grass).lerp(P.rock, G.rock); if (P.snow) out.lerp(P.snow, G.snow);
    out.lerp(P.verge, G.soil); if (G.road) out.copy(P.road);
    return out;
  }

  // the baked light map at a point of the world: (sun past the hills, sun past the trees, open sky, leaf litter)
  bakeNode(wp) {
    const T = this.T, q = wp.sub(vec2(T.x0, T.z0)).div(T.cs).add(0.5).div(vec2(T.nx, T.nz));
    const inside = step(0, q.x).mul(step(q.x, 1)).mul(step(0, q.y)).mul(step(q.y, 1));
    return mix(vec4(1, 1, 1, 0), texture(this.bakeTex, q), inside);
  }

  // Grass, soil, rock and snow, each with its own fine detail, laid over one another by the weights in each point of the terrain.
  // Where two meet, the detail itself decides the edge, so soil breaks up into the grass instead of fading across a triangle.
  terrainMaterial() {
    const { detail, relief } = groundAtlas(Math.min(8, this.aniso)), P = this.palette(), loc = this.loc, snowy = loc.surface === 'snow' || !!loc.trees.snowy, full = this.Q.ground !== 0; // snowy: a snow rally, or any rally in winter
    const m = new THREE.MeshStandardNodeMaterial({ roughness: 0.95, metalness: 0, envMapIntensity: 0.55 });
    const wp = positionWorld.xz, mixA = attribute('aMix', 'vec4'), g0 = attribute('aGrass', 'vec4').rgb, grass = g0.mul(g0);
    // two scales of the same detail multiplied together hide the repeat
    const uvN = wp.div(5.3), uvM = wp.div(47).add(vec2(0.37, 0.71));
    // On a steep bank or rock face a texture laid down from above smears into streaks, so there it is laid on from the side instead.
    const tri = this.Q.ground >= 2, nw = normalWorld, kx = nw.x.mul(nw.x).div(nw.x.mul(nw.x).add(nw.z.mul(nw.z)).add(1e-4)), steep = smoothstep(0.16, 0.38, float(1).sub(nw.y));
    const uvX = vec2(wp.y, positionWorld.y).div(5.3), uvZ = vec2(wp.x, positionWorld.y).div(5.3);
    const dTop = texture(detail, uvN), dN = tri ? mix(dTop, mix(texture(detail, uvZ), texture(detail, uvX), kx), steep) : dTop, dM = tri ? mix(texture(detail, uvM), vec4(0.5), steep) : texture(detail, uvM); // the wide pattern would streak down a cliff too, so it fades out there
    const d = mix(vec3(1), dN.rgb.mul(dM.rgb).mul(4), snowy ? 0.4 : 1);
    const brk = dM.a.sub(0.5);
    const sharp = (w, n) => smoothstep(0.3, 0.7, w.add(n.mul(w.mul(w.oneMinus())).mul(4)));
    const bk = this.bakeNode(wp);
    const soilN = brk.mul(0.6).add(dN.g.sub(0.5).mul(0.55));
    let wSoil = sharp(mixA.y, soilN), soilC = c3(P.verge);
    if (!snowy) {
      // under the trees: fallen leaves and bare, darker earth in place of grass
      const wLit = sharp(tri ? bk.a.mul(0.92).mul(float(1).sub(steep)) : bk.a.mul(0.92), soilN);
      const litter = P.verge.clone().lerp(P.g1, 0.25).multiplyScalar(0.55);
      soilC = mix(soilC, c3(litter), wLit.mul(float(1).sub(mixA.y)));
      wSoil = max(wSoil, wLit);
    }
    const wRock = sharp(mixA.x, brk.mul(0.45).add(dN.b.sub(0.5).mul(0.55)));
    let c = mix(grass.mul(d.r), soilC.mul(d.g), wSoil);
    // a rock face shows its beds: long level bands, lighter and darker, down the height of it
    const beds = tri ? mix(float(1), texture(detail, vec2(wp.x.mul(0.013).add(wp.y.mul(0.017)), positionWorld.y.div(2.6))).a.mul(0.7).add(0.65), steep) : float(1);
    c = mix(c, c3(P.rock).mul(d.b).mul(beds), wRock).mul(snowy ? 0.95 : 0.42); // the rallies' colours were chosen under the old, darker detail texture
    let wSnow = float(0);
    if (P.snow) { wSnow = sharp(mixA.z, brk.mul(0.4)); c = mix(c, c3(P.snow).mul(d.g.mul(0.18).add(0.82)), wSnow); }
    m.colorNode = vec4(c, 1);
    m.roughnessNode = mix(mix(float(snowy ? 0.68 : 0.95), float(loc.wet ? 0.62 : 0.92), wSoil), float(0.8), wRock);
    if (full) {
      const rN = texture(relief, uvN), rM = texture(relief, uvM);
      const soft = rN.xy.sub(0.5).mul(1.5).add(rM.xy.sub(0.5).mul(1.1)), hard = rN.zw.sub(0.5).mul(2.6).add(rM.zw.sub(0.5).mul(2.4));
      const b = mix(soft.mul(snowy ? 0.5 : 1), hard, wRock).mul(float(1).sub(wSnow.mul(0.6)));
      let bump = vec3(b.x, 0, b.y);
      if (tri) {
        const rS = mix(texture(relief, uvZ), texture(relief, uvX), kx);
        const bs = mix(rS.xy.sub(0.5).mul(1.5).mul(snowy ? 0.5 : 1), rS.zw.sub(0.5).mul(4.2), wRock).mul(float(1).sub(wSnow.mul(0.6)));
        bump = mix(bump, vec3(bs.x.mul(float(1).sub(kx)), bs.y, bs.x.mul(kx)), steep);
      }
      m.normalNode = normalize(cameraViewMatrix.mul(vec4(normalize(normalWorld.add(bump)), 0)).xyz);
    }
    m.aoNode = bk.b;
    // light bounced off the land and scattered from the sky fills the faces turned away from the sun: they are in shade, not in the dark
    m.emissiveNode = c.mul(bk.b).mul(this.fillNode());
    // the sun's own shadow map covers the trees near the car; past its edge their shade comes from the baked map
    // (on the tiers where trees cast no shadow of their own, the baked shade is all there is, so it is used everywhere)
    const farK = this.Q.treeShadow ? smoothstep(this.shadowR.mul(0.72), this.shadowR, length(wp.sub(this.shadowC))) : float(1);
    const cloud = this.cloudNode(wp);
    m.receivedShadowNode = (sh) => sh.mul(bk.r.mul(mix(float(1), bk.g, farK))).mul(cloud);
    m.userData.extra = [this.bakeTex];
    return m;
  }

  buildTerrainMeshes() {
    const T = this.T, { nx, nz, cs, x0, z0, H, D } = T;
    const N = new Float32Array(nx * nz * 3), Cc = new Float32Array(nx * nz * 3), Mx = new Uint8Array(nx * nz * 4), Gr = new Uint8Array(nx * nz * 4);
    const P = this.palette(), c = new THREE.Color();
    let maxH = -1e9;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i;
      const hl = H[j * nx + Math.max(0, i - 1)], hr = H[j * nx + Math.min(nx - 1, i + 1)];
      const hd = H[Math.max(0, j - 1) * nx + i], hu = H[Math.min(nz - 1, j + 1) * nx + i];
      let a = hl - hr, b = 2 * cs, e = hd - hu; const l = Math.hypot(a, b, e); a /= l; b /= l; e /= l;
      N[k * 3] = a; N[k * 3 + 1] = b; N[k * 3 + 2] = e;
      if (H[k] > maxH) maxH = H[k];
      const G = this.groundAt(x0 + i * cs, z0 + j * cs, H[k], b, D[k], P);
      c.copy(G.grass).lerp(P.rock, G.rock); if (P.snow) c.lerp(P.snow, G.snow); c.lerp(P.verge, G.soil); if (G.road) c.copy(P.road);
      Cc[k * 3] = c.r; Cc[k * 3 + 1] = c.g; Cc[k * 3 + 2] = c.b;
      const gc = G.road ? P.road : G.grass;
      Gr[k * 4] = Math.sqrt(clamp(gc.r, 0, 1)) * 255; Gr[k * 4 + 1] = Math.sqrt(clamp(gc.g, 0, 1)) * 255; Gr[k * 4 + 2] = Math.sqrt(clamp(gc.b, 0, 1)) * 255; Gr[k * 4 + 3] = 255;
      Mx[k * 4] = G.road ? 0 : G.rock * 255; Mx[k * 4 + 1] = G.road ? 0 : G.soil * 255; Mx[k * 4 + 2] = G.snow * 255; Mx[k * 4 + 3] = 255;
    }
    this.terrainN = N; this.maxH = maxH;
    const mat = this.terrainMat = this.terrainMaterial();
    const CH = 128; // big chunks: far fewer draw calls
    for (let cj = 0; cj < nz - 1; cj += CH) for (let ci = 0; ci < nx - 1; ci += CH) {
      const i1 = Math.min(ci + CH, nx - 1), j1 = Math.min(cj + CH, nz - 1);
      const w = i1 - ci + 1, hgt = j1 - cj + 1;
      const pos = new Float32Array(w * hgt * 3), nor = new Float32Array(w * hgt * 3), cl = new Float32Array(w * hgt * 3), uv = new Float32Array(w * hgt * 2), mx = new Uint8Array(w * hgt * 4), gr = new Uint8Array(w * hgt * 4);
      let p = 0;
      for (let j = cj; j <= j1; j++) for (let i = ci; i <= i1; i++) {
        const k = j * nx + i, x = x0 + i * cs, z = z0 + j * cs;
        pos[p * 3] = x; pos[p * 3 + 1] = H[k]; pos[p * 3 + 2] = z;
        nor[p * 3] = N[k * 3]; nor[p * 3 + 1] = N[k * 3 + 1]; nor[p * 3 + 2] = N[k * 3 + 2];
        cl[p * 3] = Cc[k * 3]; cl[p * 3 + 1] = Cc[k * 3 + 1]; cl[p * 3 + 2] = Cc[k * 3 + 2];
        mx[p * 4] = Mx[k * 4]; mx[p * 4 + 1] = Mx[k * 4 + 1]; mx[p * 4 + 2] = Mx[k * 4 + 2]; mx[p * 4 + 3] = 255;
        gr[p * 4] = Gr[k * 4]; gr[p * 4 + 1] = Gr[k * 4 + 1]; gr[p * 4 + 2] = Gr[k * 4 + 2]; gr[p * 4 + 3] = 255;
        uv[p * 2] = x / 7; uv[p * 2 + 1] = z / 7; p++;
      }
      const idx = new Uint32Array((w - 1) * (hgt - 1) * 6); let q = 0;
      for (let j = 0; j < hgt - 1; j++) for (let i = 0; i < w - 1; i++) {
        const a = j * w + i, b = a + 1, cc = a + w, d = cc + 1;
        idx[q++] = a; idx[q++] = cc; idx[q++] = b; idx[q++] = b; idx[q++] = cc; idx[q++] = d;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      g.setAttribute('color', new THREE.BufferAttribute(cl, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      g.setAttribute('aMix', new THREE.BufferAttribute(mx, 4, true));
      g.setAttribute('aGrass', new THREE.BufferAttribute(gr, 4, true));
      g.setIndex(new THREE.BufferAttribute(idx, 1));
      g.computeBoundingSphere();
      const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.matrixAutoUpdate = false;
      this.group.add(m); this.ground.push(m);
    }
  }

  // ---------- baked light ----------
  // what never changes with the time of day: how much open sky each point of the ground sees, and the leaf litter under trees
  bakeStatic() {
    const T = this.T, { nx, nz, cs, H } = T, B = this.bake, R = 3;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, i0 = Math.max(0, i - R), i1 = Math.min(nx - 1, i + R), j0 = Math.max(0, j - R), j1 = Math.min(nz - 1, j + R);
      const around = (H[j * nx + i0] + H[j * nx + i1] + H[j0 * nx + i] + H[j1 * nx + i] + H[j0 * nx + i0] + H[j0 * nx + i1] + H[j1 * nx + i0] + H[j1 * nx + i1]) / 8;
      B[k * 4 + 2] = clamp(1 - Math.max(0, around - H[k]) / (R * cs) * 1.2, 0.62, 1) * 255; B[k * 4 + 3] = 0;
    }
    const L = this.treeList;
    for (let t = 0; t < L.length; t += 4) {
      const rad = L[t + 2] * 1.5, gx = (L[t] - T.x0) / cs, gz = (L[t + 1] - T.z0) / cs, rc = Math.max(1, Math.ceil(rad / cs));
      for (let j = Math.max(0, Math.floor(gz) - rc); j <= Math.min(nz - 1, Math.ceil(gz) + rc); j++) for (let i = Math.max(0, Math.floor(gx) - rc); i <= Math.min(nx - 1, Math.ceil(gx) + rc); i++) {
        const dd = Math.hypot(i - gx, j - gz) * cs / (rad + cs * 0.6); if (dd >= 1) continue;
        const f = 1 - dd * dd, k = (j * nx + i) * 4;
        B[k + 2] = Math.min(B[k + 2], 255 * (1 - 0.42 * f)); B[k + 3] = Math.max(B[k + 3], 255 * Math.min(1, f * 1.5));
      }
    }
    this.bakeTex.needsUpdate = true;
  }

  // what moves with the sun or moon: the shadows the hills throw on the land, and the shade under and behind the trees
  bakeSun(dir) {
    this.sunDir.copy(dir); this.grassLight.value.copy(dir);
    const T = this.T; if (!T || !this.bake) return;
    const { nx, nz, cs, H } = T, B = this.bake, hl = Math.max(1e-4, Math.hypot(dir.x, dir.z)), ux = dir.x / hl, uz = dir.z / hl, rise = Math.max(dir.y, 0.03) / hl;
    const hx = Math.ceil(nx / 2), hz = Math.ceil(nz / 2), V = new Float32Array(hx * hz), maxH = this.maxH + 0.5;
    for (let j = 0; j < hz; j++) for (let i = 0; i < hx; i++) {
      const gi = Math.min(nx - 1, i * 2), gj = Math.min(nz - 1, j * 2), h0 = H[gj * nx + gi] + 0.5;
      let vis = 1, t = cs * 1.6;
      for (let s = 0; s < 36 && vis > 0; s++, t *= 1.2) {
        const y = h0 + t * rise; if (y > maxH) break;
        const x = Math.round(gi + ux * t / cs), z = Math.round(gj + uz * t / cs); if (x < 0 || z < 0 || x >= nx || z >= nz) break;
        const over = H[z * nx + x] - y; if (over > 0) vis = Math.min(vis, 1 - over / (t * 0.09 + 1.2));
      }
      V[j * hx + i] = vis < 0 ? 0 : vis;
    }
    for (let j = 0; j < nz; j++) { const fj = j / 2, j0 = Math.min(hz - 1, fj | 0), j1 = Math.min(hz - 1, j0 + 1), tj = fj - j0;
      for (let i = 0; i < nx; i++) { const fi = i / 2, i0 = Math.min(hx - 1, fi | 0), i1 = Math.min(hx - 1, i0 + 1), ti = fi - i0;
        const k = (j * nx + i) * 4;
        B[k] = 255 * (0.62 + 0.38 * lerp(lerp(V[j0 * hx + i0], V[j0 * hx + i1], ti), lerp(V[j1 * hx + i0], V[j1 * hx + i1], ti), tj)); B[k + 1] = 255;
      } }
    // each tree's crown shades a streak of ground away from the sun
    const L = this.treeList, reach = Math.min(1 / rise, 9);
    for (let t = 0; t < L.length; t += 4) {
      const rad = L[t + 2], hgt = L[t + 3], d0 = hgt * 0.4 * reach, d1 = Math.min(hgt * reach, d0 + 46), n = Math.min(6, Math.max(1, Math.ceil((d1 - d0) / (rad * 1.3))));
      for (let q = 0; q <= n; q++) {
        const dd = n ? lerp(d0, d1, q / n) : d0, gx = (L[t] - ux * dd - T.x0) / cs, gz = (L[t + 1] - uz * dd - T.z0) / cs, rr = rad + cs * 0.5, rc = Math.max(1, Math.ceil(rr / cs));
        for (let j = Math.max(0, Math.floor(gz) - rc); j <= Math.min(nz - 1, Math.ceil(gz) + rc); j++) for (let i = Math.max(0, Math.floor(gx) - rc); i <= Math.min(nx - 1, Math.ceil(gx) + rc); i++) {
          const e = Math.hypot(i - gx, j - gz) * cs / rr; if (e >= 1) continue;
          const k = (j * nx + i) * 4 + 1, v = 255 * (1 - 0.42 * (1 - e) * (1 - e) * (3 - 2 * (1 - e))); if (v < B[k]) B[k] = v;
        }
      }
    }
    this.bakeTex.needsUpdate = true;
  }

  // distant mountains around the playable square
  buildFar() {
    const T = this.T, loc = this.loc;
    const cx = (T.x0 + T.x1) / 2, cz = (T.z0 + T.z1) / 2;
    const S = Math.max(T.x1 - T.x0, T.z1 - T.z0) / 2 + 7500, G = this.Q.ground !== 0 && this.Q.treeLod >= 100 ? 210 : 150, M = loc.mountains;
    const dev = loc.amp * 0.4 + loc.detail * 1.3 + (loc.ridgeAmp || 0) * 0.35 + 1;
    const pos = new Float32Array(G * G * 3), cl = new Float32Array(G * G * 3), uv = new Float32Array(G * G * 2), mx = new Uint8Array(G * G * 4), gr = new Uint8Array(G * G * 4);
    const P = this.palette(), c = new THREE.Color(), H = new Float32Array(G * G), far = new Float32Array(G * G);
    const cell = 2 * S / (G - 1);
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
      const x = cx - S + i * cell, z = cz - S + j * cell, k = j * G + i;
      const inside = x >= T.x0 && x <= T.x1 && z >= T.z0 && z <= T.z1;
      let h;
      if (inside) {
        const e = Math.min(x - T.x0, T.x1 - x, z - T.z0, T.z1 - z);
        h = e < 160 ? this.low(x, z) - (0.8 + (e / 160) * dev) : this.low(x, z) - 400;
      } else {
        const dx = Math.max(T.x0 - x, 0, x - T.x1), dz = Math.max(T.z0 - z, 0, z - T.z1), o = Math.hypot(dx, dz);
        // the big ridges, then smaller spurs and gullies cut into them so a slope is never one smooth sheet
        const rise = smooth(0, 3800, o), big = ridge(this.ridgeN, x / 2600, z / 2600, 5);
        h = this.low(x, z) + M * rise * (0.25 + 0.75 * big) + M * rise * (0.2 + 0.8 * big) * 0.16 * (ridge(this.nR, x / 640, z / 640, 3) - 0.45);
        far[k] = smooth(0, 1100, o);
      }
      H[k] = h; pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z; uv[k * 2] = x / 7; uv[k * 2 + 1] = z / 7;
    }
    const baseRef = this.low(cx, cz);
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
      const k = j * G + i;
      const hl = H[j * G + Math.max(0, i - 1)], hr = H[j * G + Math.min(G - 1, i + 1)], hd = H[Math.max(0, j - 1) * G + i], hu = H[Math.min(G - 1, j + 1) * G + i];
      const ny = 2 * cell / Math.hypot(hl - hr, 2 * cell, hd - hu);
      const Gd = this.groundAt(pos[k * 3], pos[k * 3 + 2], H[k], ny, 1e9, P);
      let wr = Gd.rock, ws = Gd.snow;
      if (far[k] > 0) {
        // out in the mountains: rock breaks through wherever the face is steep, and snow lies from a line of its own, well above the stage, thinning on the steep faces
        const x = pos[k * 3], z = pos[k * 3 + 2], slope = 1 - ny, nz2 = this.nD(x / 900, z / 900), up = (H[k] - baseRef) / Math.max(1, M);
        const crag = smooth(0.1, 0.3, slope + nz2 * 0.05) * (0.25 + 0.75 * smooth(0.18, 0.62, up + nz2 * 0.08));
        wr = lerp(wr, Math.max(wr, crag, P.snow ? 0 : smooth(0.5, 1, up) * 0.6), far[k]);
        if (P.snow) {
          // the snow line climbs from the stage's own to the mountains' as the ground rises away from the stage, so no band of snow is left at the foot
          const near = loc.snowLine != null ? (loc.snowLine - baseRef) / Math.max(1, M) : 0, line = loc.snowLine != null ? lerp(near, clamp(near, 0.34, 0.5), far[k]) : 0;
          const lie = smooth(line - 0.01 - 0.05 * far[k], line + 0.02 + 0.18 * far[k], up + nz2 * 0.09 * far[k]) * (1 - 0.8 * smooth(0.14, 0.34, slope + nz2 * 0.04));
          ws = lerp(ws, loc.snowLine != null ? lie : Math.max(ws, lie), far[k]);
        }
      }
      c.copy(Gd.grass).lerp(P.rock, wr); if (P.snow) c.lerp(P.snow, ws); c.lerp(P.verge, Gd.soil);
      cl[k * 3] = c.r; cl[k * 3 + 1] = c.g; cl[k * 3 + 2] = c.b;
      gr[k * 4] = Math.sqrt(clamp(Gd.grass.r, 0, 1)) * 255; gr[k * 4 + 1] = Math.sqrt(clamp(Gd.grass.g, 0, 1)) * 255; gr[k * 4 + 2] = Math.sqrt(clamp(Gd.grass.b, 0, 1)) * 255; gr[k * 4 + 3] = 255;
      mx[k * 4] = wr * 255; mx[k * 4 + 1] = Gd.soil * 255; mx[k * 4 + 2] = ws * 255; mx[k * 4 + 3] = 255;
    }
    const idx = new Uint32Array((G - 1) * (G - 1) * 6); let q = 0;
    for (let j = 0; j < G - 1; j++) for (let i = 0; i < G - 1; i++) { const a = j * G + i, b = a + 1, cc = a + G, d = cc + 1; idx[q++] = a; idx[q++] = cc; idx[q++] = b; idx[q++] = b; idx[q++] = cc; idx[q++] = d; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(cl, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('aMix', new THREE.BufferAttribute(mx, 4, true));
    g.setAttribute('aGrass', new THREE.BufferAttribute(gr, 4, true));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, this.terrainMat); m.matrixAutoUpdate = false; m.receiveShadow = true;
    this.group.add(m); this.ground.push(m);
    if (this.wl > -1e8) {
      const wn = makeWaterNormal(this.seed), ice = !!loc.ice;
      // how deep the water is over each point of the stage (0 at the shore, 1 at three metres and beyond)
      const dd = new Uint8Array(T.nx * T.nz * 4);
      for (let k = 0; k < T.nx * T.nz; k++) { dd[k * 4] = clamp((this.wl - T.H[k]) / 3, 0, 1) * 255; dd[k * 4 + 3] = 255; }
      const dtex = this.depthTex = new THREE.DataTexture(dd, T.nx, T.nz, THREE.RGBAFormat); dtex.magFilter = dtex.minFilter = THREE.LinearFilter; dtex.needsUpdate = true;
      const wm = new THREE.MeshStandardNodeMaterial({ roughness: ice ? 0.22 : 0.05, metalness: 0, envMapIntensity: 1.25, transparent: true });
      const wp = positionWorld.xz, q = wp.sub(vec2(T.x0, T.z0)).div(T.cs).add(0.5).div(vec2(T.nx, T.nz));
      const inside = step(0, q.x).mul(step(q.x, 1)).mul(step(0, q.y)).mul(step(q.y, 1));
      const depth = mix(float(1), texture(dtex, q).r, inside);
      const tm = this.timeN, r1 = texture(wn, wp.div(14).add(vec2(tm.mul(ice ? 0 : 0.004), tm.mul(ice ? 0 : 0.0025)))), r2 = texture(wn, vec2(wp.y, wp.x.negate()).div(37).add(vec2(tm.mul(ice ? 0 : -0.0021), tm.mul(ice ? 0 : 0.0016))));
      const rip = r1.xy.sub(0.5).mul(0.95).add(r2.xy.sub(0.5).mul(0.7)).mul(ice ? 0.1 : 0.42);
      wm.normalNode = normalize(cameraViewMatrix.mul(vec4(normalize(vec3(rip.x, 1, rip.y)), 0)).xyz);
      const deep = col(ice ? '#c6d9e3' : '#173843'), shal = ice ? col('#dbe7ee') : col('#2f6a66').lerp(P.bed, 0.35);
      let wc = mix(c3(shal), c3(deep), smoothstep(0.04, 0.75, depth));
      if (!ice) {
        // a broken line of foam where the ripples meet the shore
        const lap = texture(wn, wp.div(7).add(vec2(tm.mul(0.011), tm.mul(-0.007)))).r.add(r2.g).sub(1);
        wc = mix(wc, vec3(0.55, 0.6, 0.6), smoothstep(0.05, 0.012, depth.add(lap.mul(0.06))).mul(0.5));
      }
      wm.colorNode = vec4(wc, 1);
      wm.opacityNode = smoothstep(0.0, 0.045, depth).mul(mix(float(ice ? 0.9 : 0.62), float(1), smoothstep(0.03, 0.5, depth)));
      wm.userData.extra = [dtex, wn];
      const water = new THREE.Mesh(new THREE.PlaneGeometry(2 * S, 2 * S), wm);
      water.rotation.x = -Math.PI / 2; water.position.set(cx, this.wl, cz); water.receiveShadow = true; water.renderOrder = -1;
      this.water = water; this.group.add(water);
    } else this.water = null;
  }

  // ---------- road ribbon ----------
  buildRoad(offset = 0, flip = false) {
    const hw = this.hw, n = this.n, soft = this.loc.surface === 'tarmac' ? 0.2 : 1.2; // tarmac ends sharply; a wide fade would mirror its edge line into a second one
    const cols = [-hw - soft, -hw, -hw * 0.35, hw * 0.35, hw, hw + soft].map(c => c + offset), al = [0, 1, 1, 1, 1, 0];
    if (this.roadMat && offset) return this.roadRibbon(cols, al, offset, flip);
    const tex = makeRoadTextures(this.loc, this.seed, this.Q.ground !== 0, 2 * hw, this.roadVlen);
    tex.map.anisotropy = tex.normal.anisotropy = tex.rough.anisotropy = this.aniso;
    const mat = new THREE.MeshStandardNodeMaterial({ map: tex.map, normalMap: tex.normal, roughnessMap: tex.rough, roughness: 1, metalness: 0, vertexColors: true, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -3, envMapIntensity: this.loc.wet ? 1.1 : 0.7, normalScale: new THREE.Vector2(1, 1) });
    // slow blotches in world space, so the surface is never the same twice even though its picture repeats
    { const blot = texture(groundAtlas(Math.min(8, this.aniso)).detail, positionWorld.xz.div(61)).a;
      mat.colorNode = vec4(texture(tex.map, uv()).rgb.mul(blot.mul(0.42).add(0.79)), 1); }
    this.roadMat = mat;
    return this.roadRibbon(cols, al, offset, flip);
  }

  roadRibbon(cols, al, offset, flip) {
    const hw = this.hw, n = this.n, mat = this.roadMat;
    const CH = 90, vlen = this.roadVlen;
    for (let s0 = 0; s0 < n - 1; s0 += CH) {
      const s1 = Math.min(n - 1, s0 + CH), rows = s1 - s0 + 1, nc = cols.length;
      const pos = new Float32Array(rows * nc * 3), uv = new Float32Array(rows * nc * 2), cl = new Float32Array(rows * nc * 4);
      let p = 0;
      for (let r = 0; r < rows; r++) {
        const i = s0 + r, h = this.HD[i], rx = -Math.cos(h), rz = Math.sin(h);
        for (let c = 0; c < nc; c++) {
          const lat = cols[c], x = this.X[i] + rx * lat, z = this.Z[i] + rz * lat;
          pos[p * 3] = x; pos[p * 3 + 1] = this.Y[i] + lat * this.B[i] + 0.025; pos[p * 3 + 2] = z;
          const u = (lat - offset + hw) / (2 * hw); uv[p * 2] = flip ? 1 - u : u; uv[p * 2 + 1] = this.S[i] / vlen;
          cl[p * 4] = cl[p * 4 + 1] = cl[p * 4 + 2] = 1; cl[p * 4 + 3] = al[c]; p++;
        }
      }
      const idx = []; for (let r = 0; r < rows - 1; r++) for (let c = 0; c < nc - 1; c++) { const a = r * nc + c, b = a + 1, cc = a + nc, d = cc + 1; idx.push(a, b, cc, b, d, cc); }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      g.setAttribute('color', new THREE.BufferAttribute(cl, 4));
      g.setIndex(idx); g.computeVertexNormals(); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.renderOrder = 1; m.matrixAutoUpdate = false;
      this.group.add(m); this.roads.push(m);
    }
  }

  // ---------- forest & rocks ----------
  // One material for every tree: the foliage atlas, cut out along the leaves, tinted by each tree's own colour.
  // 'near' models are drawn inside lodD of the camera and 'far' models beyond it; each tree shrinks to nothing in the other.
  treeMaterial(mode, plain = false) { // plain: solid models with their own colours, no leaf pictures
    const atlas = foliageAtlas(Math.min(4, this.aniso));
    const m = new THREE.MeshLambertNodeMaterial({ side: THREE.DoubleSide, alphaTest: plain ? 0 : 0.36, reflectivity: 0 }); // matte: a glossy model picks up the sky and turns dark needles grey
    const a = attribute('iA', 'vec4'), b = attribute('iB', 'vec4'), tint = attribute('iC', 'vec3'), fx = attribute('aFx', 'vec2'), p = positionGeometry, n = normalGeometry;
    const dist = length(a.xz.sub(this.lodCam.xz));
    const keep = mode === 'near' ? step(dist, this.lodD) : mode === 'far' ? step(this.lodD, dist) : float(1).sub(smoothstep(this.shrubD.mul(0.65), this.shrubD, dist));
    const c = cos(a.w), s = sin(a.w), lx = p.x.mul(b.x), ly = p.y.mul(b.y), lz = p.z.mul(b.x);
    // wind: the whole tree leans from the ground up, and the leaves shiver on top of that
    const t = this.timeN, ph = t.mul(1.3).add(a.x.mul(0.07)).add(a.z.mul(0.05)), sw = fx.x.mul(b.y);
    const fl = sin(t.mul(4.3).add(p.x.mul(2.1)).add(p.y.mul(1.7)).add(a.x)).mul(0.035).mul(fx.y);
    const local = vec3(c.mul(lx).add(s.mul(lz)).add(sin(ph).mul(sw)).add(fl), ly, c.mul(lz).sub(s.mul(lx)).add(cos(ph.mul(0.8)).mul(sw).mul(0.67)).add(fl.mul(0.7)));
    m.positionNode = a.xyz.add(local.mul(keep));
    m.normalNode = normalize(varying(cameraViewMatrix.mul(vec4(c.mul(n.x).add(s.mul(n.z)), n.y, c.mul(n.z).sub(s.mul(n.x)), 0)).xyz));
    const tex = plain ? vec4(1) : texture(atlas, uv()).bias(-0.6);
    const shade = varying(mix(vec3(1), tint, fx.y).mul(attribute('color', 'vec3')).mul(b.w));
    // far away the cut-out thins as the picture shrinks: let more of it through with distance
    const alpha = tex.a.mul(min(varying(dist).div(140).add(1), 2));
    const rgb = tex.rgb.mul(shade);
    m.colorNode = vec4(rgb, alpha);
    // sunlight coming through the leaves when the sun is behind them
    const vdir = normalize(positionWorld.sub(cameraPosition));
    // a matte material takes no light from the sky's reflection as the ground does, so the sky's share is added here
    const bkT = varying(this.bakeNode(a.xz));
    m.emissiveNode = rgb.mul(this.grassSun.mul(pow(max(dot(vdir, this.grassLight), 0), 4)).mul(varying(fx.y)).mul(0.55).add(skyLight.mul(bkT.b).mul(0.42)));
    const hill = bkT.r.mul(varying(this.cloudNode(a.xz)));
    m.receivedShadowNode = (sh) => sh.mul(hill);
    return m;
  }

  // items: [x, y, z, turn, width, height, shade, tint r, g, b]
  treeMesh(geo, items, mat) {
    const g = new THREE.InstancedBufferGeometry(), n = items.length;
    g.setIndex(geo.index); for (const k of Object.keys(geo.attributes)) g.setAttribute(k, geo.attributes[k]);
    const A = new Float32Array(n * 4), B = new Float32Array(n * 4), C = new Float32Array(n * 3);
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9, sm = 0;
    items.forEach((it, k) => {
      A.set([it[0], it[1], it[2], it[3]], k * 4); B.set([it[4], it[5], 0, it[6]], k * 4); C.set([it[7], it[8], it[9]], k * 3);
      x0 = Math.min(x0, it[0]); x1 = Math.max(x1, it[0]); y0 = Math.min(y0, it[1]); y1 = Math.max(y1, it[1]); z0 = Math.min(z0, it[2]); z1 = Math.max(z1, it[2]); sm = Math.max(sm, it[4], it[5]);
    });
    g.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(B, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(C, 3));
    g.instanceCount = n;
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 2 + (geo.boundingSphere.radius + geo.boundingSphere.center.length()) * sm + 1.5);
    const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; m.receiveShadow = true;
    this.group.add(m);
    return m;
  }

  // the simple solid tree shapes that 2D mode photographs for its flat pictures
  pictureGeo(kind) {
    let g = this.picGeos.get(kind);
    if (!g && kind.startsWith('k:')) this.picGeos.set(kind, g = { geo: kitTree(kind, !!this.loc.trees.snowy).near.clone() });
    if (!g) this.picGeos.set(kind, g = treeGeo(kind, !!this.loc.trees.snowy));
    return g.geo;
  }

  buildTrees(rng) {
    const loc = this.loc, T = this.T, hw = this.hw;
    this.treeHash = new Map(); this.TC = 10;
    const types = loc.trees.types, opt = { snowy: !!loc.trees.snowy, season: loc.trees.season || '' };
    const farSize = 480, nearSize = 80, far = new Map(), near = new Map(), models = {}, dims = {}, tintV = [1, 1, 1];
    const model = (kind) => {
      if (!models[kind]) { const M = models[kind] = kind.startsWith('k:') ? kitTree(kind, opt.snowy) : treeModels(kind, opt); M.near.computeBoundingBox(); const bb = M.near.boundingBox; dims[kind] = { h: bb.max.y, r: Math.max(bb.max.x, -bb.min.x, bb.max.z, -bb.min.z) * 0.8 }; }
      return models[kind];
    };
    const tiles = new Map(); // rocks, as before
    const addRock = (x, y, z, s, rot, tint, colR) => {
      const key = Math.floor(x / farSize) + ':' + Math.floor(z / farSize);
      let t = tiles.get(key); if (!t) tiles.set(key, t = { kind: 'rock', items: [] });
      t.items.push([x, y, z, s, rot, tint]);
      if (colR > 0) { const hk = this.rkey(Math.floor(x / this.TC), Math.floor(z / this.TC)); let a = this.treeHash.get(hk); if (!a) this.treeHash.set(hk, a = []); a.push(x, z, colR); }
    };
    const kitV = loc.kitScene ? (loc.kitScene.fx ? 3 : 2) : 0;
    const addTree = (kind, x, z, s, tintMul = null) => {
      if (kind.startsWith('k:')) kind += ':' + ((rng() * kitV) | 0);
      const M = model(kind), y = this.height(x, z) - 0.12, rot = rng() * 6.283, sy = s * (0.88 + rng() * 0.26), shade = 0.86 + rng() * 0.26;
      M.tint(rng, tintV); if (tintMul && opt.season !== 'autumn') { tintV[0] *= tintMul[0]; tintV[1] *= tintMul[1]; tintV[2] *= tintMul[2]; } // (autumn already recolours the undergrowth)
      for (let k = 0; k < 3; k++) tintV[k] = Math.min(tintV[k], 3.2); // never brighter than a leaf can be: an over-bright tint glowed in the headlights
      const it = [x, y, z, rot, s, sy, shade, tintV[0], tintV[1], tintV[2]];
      const nk = Math.floor(x / nearSize) + ':' + Math.floor(z / nearSize) + ':' + kind; let a = near.get(nk); if (!a) near.set(nk, a = { kind, items: [] }); a.items.push(it);
      if (M.far) {
        const fk = Math.floor(x / farSize) + ':' + Math.floor(z / farSize) + ':' + kind; let f = far.get(fk); if (!f) far.set(fk, f = { kind, items: [], pics: [] }); f.items.push(it); f.pics.push([x, y, z, s * 1.3, rot, shade]);
        this.treeList.push(x, z, dims[kind].r * s, dims[kind].h * sy);
      }
      if (M.r > 0) { const hk = this.rkey(Math.floor(x / this.TC), Math.floor(z / this.TC)); let c = this.treeHash.get(hk); if (!c) this.treeHash.set(hk, c = []); c.push(x, z, M.r * s); }
    };
    const nT = this.nT;
    const okSpot = (x, z, minD) => {
      const d = this.roadDist(x, z); if (d < minD) return -1;
      if (this.blk && blockedAt(this, x, z)) return -1;
      const h = this.height(x, z); if (h < this.wl + 0.6) return -1;
      for (const b of this.buildings) if ((x - b.x) ** 2 + (z - b.z) ** 2 < (b.clear + 3) ** 2) return -1;
      return d;
    };
    const steep = (x, z) => this.terrainN[(this.T.nx * clamp(Math.round((z - T.z0) / T.cs), 0, T.nz - 1) + clamp(Math.round((x - T.x0) / T.cs), 0, T.nx - 1)) * 3 + 1];
    if (types.length && loc.trees.density > 0) {
      const target = Math.round(this.Q.trees * loc.trees.density);
      let placed = 0;
      for (let a = 0; a < target * 5 && placed < target; a++) {
        const x = lerp(T.x0 + 30, T.x1 - 30, rng()), z = lerp(T.z0 + 30, T.z1 - 30, rng());
        const d = okSpot(x, z, (loc.dual ? hw + 9 : hw + 5) + rng() * 5); if (d < 0) continue;
        if (loc.dual) { const q = this.roadNearest(x, z); if (q && q.lat < hw + 9 && q.lat > -(3 * hw + loc.dual + 9)) continue; }
        const dens = clamp(fbm(nT, x / 260, z / 260, 3) * 0.9 + 0.55, 0, 1);
        const pr = dens * dens * (d < 90 ? 1 : loc.trees.far);
        if (rng() > pr) continue;
        if (steep(x, z) < 0.72) continue;
        // each kind keeps to its own stands, with some mixing at the edges, as woods do
        const stand = fbm(nT, x / 140 + 31, z / 140 - 17, 2) * 0.5 + 0.5, kind = types[clamp(Math.floor((stand * 1.5 - 0.25 + (rng() - 0.5) * 0.45) * types.length), 0, types.length - 1)];
        addTree(kind, x, z, 0.72 + rng() * 0.7);
        placed++;
      }
    }
    // interstates: a wooded verge on both sides, about ten metres past each shoulder
    if (loc.dual && types.length) {
      const nF = makeNoise(this.seed * 7 + 5), farLat = 3 * hw + loc.dual;
      for (let i = 0; i < this.n; i += 3) {
        const h = this.HD[i];
        for (const sd of [1, -1]) for (let k = 0; k < 2; k++) {
          const lat = sd > 0 ? hw + 10 + Math.pow(rng(), 1.6) * 70 : -(farLat + 10 + Math.pow(rng(), 1.6) * 70);
          const x = this.X[i] - Math.cos(h) * lat, z = this.Z[i] + Math.sin(h) * lat;
          if (fbm(nF, x / 180, z / 180, 2) < -0.35) continue; // occasional clearings and fields
          const q = this.roadNearest(x, z); if (q && q.lat < hw + 9 && q.lat > -(farLat + 9)) continue;
          addTree(types[(rng() * types.length) | 0], x, z, 0.75 + rng() * 0.6);
        }
      }
    }
    // undergrowth along the road: only ever drawn close to the camera, so it is placed where the car will pass
    const nShrub = loc.kitScene || loc.surface === 'snow' || loc.trees.snowy || loc.dual ? 0 : Math.round((this.Q.shrubs || 0) * clamp((loc.grass.density || 0) * 0.8 + loc.trees.density * 0.5, 0, 1.3) * this.length / 5000);
    if (nShrub) {
      const base = new THREE.Color('#587233'), want = new THREE.Color(loc.grass.tip || '#8a9a4a').lerp(new THREE.Color(loc.col.g1), 0.5), tm = [want.r / base.r, want.g / base.g, want.b / base.b];
      for (let a = 0, placed = 0; a < nShrub * 4 && placed < nShrub; a++) {
        const i = (rng() * this.n) | 0, side = rng() < 0.5 ? -1 : 1, lat = side * (hw + 2.4 + Math.pow(rng(), 1.7) * 30), h = this.HD[i];
        const x = this.X[i] - Math.cos(h) * lat, z = this.Z[i] + Math.sin(h) * lat;
        if (x < T.x0 + 10 || x > T.x1 - 10 || z < T.z0 + 10 || z > T.z1 - 10) continue;
        if (okSpot(x, z, hw + 2.2) < 0 || steep(x, z) < 0.8) continue;
        if (fbm(nT, x / 38 + 9, z / 38 + 4, 2) < -0.12) continue; // in drifts, with open grass between
        addTree('shrub', x, z, 0.6 + rng() * 1.1, tm);
        placed++;
      }
    }
    const matNear = this.treeMaterial('near'), matFar = this.treeMaterial('far'), matShrub = this.treeMaterial('shrub'), kNear = kitV ? this.treeMaterial('near', true) : null, kFar = kitV ? this.treeMaterial('far', true) : null;
    for (const t of near.values()) {
      const M = models[t.kind], m = this.treeMesh(M.near, t.items, M.plain ? kNear : M.far ? matNear : matShrub);
      m.userData.shrub = !M.far; m.castShadow = this.Q.treeShadow && !!M.far; m.visible = false;
      this.treeMeshes.push(m); this.nearTiles.push({ mesh: m, shrub: !M.far, c: m.geometry.boundingSphere.center, r: m.geometry.boundingSphere.radius });
    }
    for (const t of far.values()) {
      const m = this.treeMesh(models[t.kind].far, t.items, models[t.kind].plain ? kFar : matFar);
      this.farMeshes.push(m);
      this.standing.push({ kind: t.kind, items: t.pics, sphere: m.geometry.boundingSphere, mesh: m });
    }
    // rocks
    const rock = rockGeo(this.loc), rockV = this.Q.ground !== 0 ? [rock, rockGeo(this.loc, 1), rockGeo(this.loc, 2)] : [rock];
    const rc = loc.kitScene ? 0 : Math.round(this.Q.rocks * loc.rocks); // (the kit scatters its own)
    for (let a = 0, placed = 0; a < rc * 4 && placed < rc; a++) {
      const nearRoad = rng() < 0.55;
      let x, z;
      if (nearRoad) { const i = (rng() * this.n) | 0, side = rng() < 0.5 ? -1 : 1, lat = side * ((loc.dual ? 3 * hw + loc.dual + 6 : hw + 2) + rng() * 14), h = this.HD[i]; x = this.X[i] - Math.cos(h) * lat; z = this.Z[i] + Math.sin(h) * lat; }
      else { x = lerp(T.x0 + 30, T.x1 - 30, rng()); z = lerp(T.z0 + 30, T.z1 - 30, rng()); }
      const d = okSpot(x, z, loc.dual ? 3 * hw + loc.dual + 5 : hw + 2); if (d < 0) continue;
      const s = Math.pow(rng(), 2.2) * 2.4 + 0.25;
      addRock(x, this.height(x, z) - s * 0.25, z, s, rng() * 6.283, 0.75 + rng() * 0.45, s > 1.1 ? s * 0.8 : 0);
      placed++;
    }
    // rock faces: smooth shapes with the ground's own rock detail wrapped over them
    const { detail, relief } = groundAtlas(Math.min(8, this.aniso));
    const rockMat = this.rockMat = new THREE.MeshStandardNodeMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, envMapIntensity: 0.25 });
    { const wp = positionWorld, dA = texture(detail, wp.xz.div(2.9)).b, dB = texture(detail, wp.xy.add(wp.z).div(3.7)).b;
      rockMat.colorNode = vec4(vec3(dA.mul(dB).mul(4 * 0.42)), 1); // a little darker than the rally's rock colour, to sit with the ground's own rock
      rockMat.emissiveNode = c3(col(loc.col.rock)).mul(dA.mul(dB).mul(4 * 0.42)).mul(this.fillNode());
      if (this.Q.ground !== 0) { const rr = texture(relief, wp.xz.div(2.9)).zw.sub(0.5).mul(2.2); rockMat.normalNode = normalize(cameraViewMatrix.mul(vec4(normalize(normalWorld.add(vec3(rr.x, 0, rr.y))), 0)).xyz); } }
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(), cc = new THREE.Color(), Y = new THREE.Vector3(0, 1, 0);
    for (const t of tiles.values()) for (let vi = 0; vi < rockV.length; vi++) {
      const items = rockV.length > 1 ? t.items.filter((it, k) => k % rockV.length === vi) : t.items; if (!items.length) continue;
      const im = new THREE.InstancedMesh(rockV[vi].geo, rockMat, items.length);
      items.forEach((it, k) => {
        q.setFromAxisAngle(Y, it[4]);
        sc.set(it[3], it[3] * (0.55 + (k % 5) * 0.08), it[3] * (0.8 + (k % 3) * 0.15));
        m4.compose(v.set(it[0], it[1], it[2]), q, sc); im.setMatrixAt(k, m4);
        im.setColorAt(k, cc.setScalar(it[5]));
      });
      im.castShadow = this.Q.treeShadow; im.receiveShadow = true;
      im.computeBoundingSphere(); im.matrixAutoUpdate = false;
      this.group.add(im); this.treeMeshes.push(im);
      this.standing.push({ kind: 'rock', geo: rock.pic, items, sphere: im.boundingSphere, mesh: im });
    }
  }

  // 2D mode: a gantry is only a thin line from above, so its name is painted on the road just past it
  roadSign(i, text, color) {
    const hw = this.hw, rows = 4, cols = 5, pos = [], uvs = [], idx = [], nor = [];
    const cv = makeCanvas(1024, 512), ctx = cv.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1024, 512);
    ctx.fillStyle = '#141414'; for (let x = 0; x < 16; x++) for (let y = 0; y < 2; y++) if ((x + y) % 2) ctx.fillRect(x * 64, 384 + y * 64, 64, 64);
    ctx.fillStyle = color; ctx.fillRect(0, 0, 1024, 384);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let px = 300; do { ctx.font = `italic 800 ${px}px "Barlow Condensed", Arial Narrow, sans-serif`; px -= 10; } while (ctx.measureText(text).width > 940);
    ctx.fillText(text, 512, 205);
    for (let r = 0; r < rows; r++) { const k = Math.min(this.n - 1, i + r), h = this.HD[k]; for (let c = 0; c < cols; c++) {
      const u = c / (cols - 1), lat = (u * 2 - 1) * hw * 0.94;
      pos.push(this.X[k] - Math.cos(h) * lat, this.Y[k] + lat * this.B[k] + 0.06, this.Z[k] + Math.sin(h) * lat); uvs.push(u, r / (rows - 1)); nor.push(0, 1, 0);
      if (r < rows - 1 && c < cols - 1) { const a = r * cols + c, b = a + 1, d = a + cols; idx.push(a, b, d, b, d + 1, d); }
    } }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.06 }));
    m.renderOrder = 1.5; m.receiveShadow = true; m.visible = false;
    this.group.add(m); this.flatOnly.push(m);
  }

  // '3d': models. '2d': flat pictures of the same models, for the views shared with 3D. 'flat': seen straight from above
  setArt(art) {
    this.art = art;
    this.setFlat(art === 'flat');
    this.usePictures(art === '2d');
  }

  usePictures(on) {
    if (on && !this.pictures) this.makePictures();
    const P = this.pictures; if (!P) return;
    for (const m of P.meshes) m.visible = on;
    for (const m of P.models) m.layers.set(on ? LAYER_HIDDEN : 0); // hidden models still cast their shadows
    for (const m of this.ground) m.material = on ? P.terrain : this.terrainMat;
    for (const m of this.roads) m.material = on ? P.road : this.roadMat;
  }

  makePictures() {
    const P = this.pictures = { sets: [], meshes: [], models: [...this.treeMeshes, ...this.farMeshes, ...this.crowdMeshes], terrain: flatTerrainMaterial(), road: flatRoadMaterial(this.roadMat, this.roadVlen) };
    const add = m => { m.visible = false; this.group.add(m); P.meshes.push(m); };
    const set = (variants, opt) => { const s = new SpriteSet(this.renderer, variants, opt); P.sets.push(s); return s; };
    // trees and rocks: four different sides of each kind
    const kinds = new Map();
    for (const t of this.standing) {
      let s = kinds.get(t.kind);
      const pg = t.geo || this.pictureGeo(t.kind);
      if (!s) kinds.set(t.kind, s = set([0, 1, 2, 3].map(k => ({ geo: pg, yaw: k * 1.7 })), { cell: t.kind === 'rock' ? 128 : 256 }));
      const m = s.mesh(t.items.length), { A, B } = m.userData;
      t.items.forEach((it, k) => { const rock = t.kind === 'rock'; A.setXYZW(k, it[0], it[1] - (rock ? it[3] * 0.25 : 0), it[2], it[3] * (rock ? 0.88 : 1)); B.setXYZW(k, Math.floor(it[4] / 6.284 * 4), it[5], it[5], it[5]); });
      m.geometry.boundingSphere = t.sphere.clone(); m.geometry.boundingSphere.radius += s.R;
      add(m);
    }
    if (this.crowdData) {
      const s = set(this.crowdData.figures(), { cell: 128, rows: 4 }), pp = this.crowdData.people, tN = this.timeN;
      const m = s.mesh(pp.length), { A, B } = m.userData;
      pp.forEach((p, k) => { A.setXYZW(k, p[0], p[1], p[2], p[4]); B.setXYZW(k, k % s.cols, 1, 1, 1); });
      m.frustumCulled = false; add(m);
    }
    // cars on the interstates, from 16 sides. The long trucks stay as models: one flat picture can't stand in for 21 metres
    const T = this.traffic;
    if (T) {
      T.pics = {};
      for (const kind of ['sedan', 'suv', 'pickup']) if (T.meshes[kind]) {
        const s = set(Array.from({ length: 16 }, (_, k) => ({ geo: T.models[kind].geo, yaw: k * Math.PI / 8 })), { cell: 192, rows: 4, yaws: 16, glow: true });
        const m = s.mesh(T.meshes[kind].im.instanceMatrix.count, { night: this.nightU, dynamic: true });
        m.frustumCulled = false; T.pics[kind] = m; add(m); P.models.push(T.meshes[kind].im);
      }
    }
    // stripes: each point of the land near the road knows how far along the stage it is
    for (const m of this.ground) {
      const pos = m.geometry.attributes.position, b = new Float32Array(pos.count * 2);
      if (pos.count < 22500 || m !== this.ground[this.ground.length - 1]) for (let k = 0; k < pos.count; k++) {
        const x = pos.getX(k), z = pos.getZ(k); if (this.roadDist(x, z) > 60) continue;
        const q = this.roadNearest(x, z); if (q) { b[k * 2] = (q.i + q.t) * DS; b[k * 2 + 1] = 1 - smooth(22, 48, q.d); }
      }
      m.geometry.setAttribute('aBand', new THREE.BufferAttribute(b, 2));
    }
  }

  // seen from above: paint the gantry names on the road, always cast tree shadows, and leave out the grass blades around the 3D camera
  setFlat(on) {
    this.flatOn = on; this.lodD.value = on ? 1e5 : (this.Q.treeLod || 110); // from straight above, only the near models read as trees
    for (const m of this.flatOnly) m.visible = on;
    for (const m of this.treeMeshes) m.castShadow = (on || this.Q.treeShadow) && !m.userData.shrub;
    if (this.grass) this.grass.visible = !on;
  }

  // tree / rock collision against the car; returns impact speed
  collide(car) {
    if (!this.treeHash) return 0;
    let impact = 0;
    const fw = car.fwdFlat, CL = car.dims.L, offs = CL > 5 ? [CL * 0.34, 0, -CL * 0.34] : [1.25, -1.25], crad = CL > 5 ? car.dims.W * 0.48 : 0.95;
    for (const off of offs) {
      const cx = car.pos.x + fw.x * off, cz = car.pos.z + fw.z * off, rad = crad;
      const gx = Math.floor(cx / this.TC), gz = Math.floor(cz / this.TC);
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
        const arr = this.treeHash.get(this.rkey(gx + a, gz + b)); if (!arr) continue;
        for (let k = 0; k < arr.length; k += 3) {
          const dx = cx - arr[k], dz = cz - arr[k + 1], rr = rad + arr[k + 2], d2 = dx * dx + dz * dz;
          if (d2 < rr * rr && d2 > 1e-6) {
            const d = Math.sqrt(d2), nx = dx / d, nz = dz / d, pen = rr - d;
            car.pos.x += nx * pen; car.pos.z += nz * pen;
            const vn = car.vel.x * nx + car.vel.z * nz;
            if (vn < 0) {
              const j = -vn * 1.35;
              car.vel.x += nx * j; car.vel.z += nz * j;
              car.vel.x *= 0.82; car.vel.z *= 0.82;
              const rx = fw.x * off, rz = fw.z * off;
              car.ang.y += (rz * nx * j - rx * nz * j) * 0.28;
              impact = Math.max(impact, -vn);
            }
          }
        }
      }
    }
    return impact;
  }

  // ---------- props: gantries, poles, crowds ----------
  buildProps(rng) {
    const hw = this.hw, loc = this.loc;
    const at = (i, lat) => { const h = this.HD[i]; return [this.X[i] - Math.cos(h) * lat, this.Z[i] + Math.sin(h) * lat]; };
    const gantry = (i, text, color) => {
      const g = new THREE.Group(), h = this.HD[i];
      const postM = new THREE.MeshStandardMaterial({ color: '#2a2d33', roughness: 0.6, metalness: 0.4 });
      const W = 2 * hw + 3;
      for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.35, 5.4, 0.35), postM); p.position.set(s * W / 2, 2.7, 0); p.castShadow = true; g.add(p); }
      const cv = makeCanvas(1024, 128), ctx = cv.getContext('2d');
      ctx.fillStyle = color; ctx.fillRect(0, 0, 1024, 128);
      ctx.fillStyle = '#fff'; ctx.font = 'italic 800 86px "Barlow Condensed", Arial Narrow, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, 512, 68);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let x = 0; x < 1024; x += 64) { ctx.fillRect(x, 0, 32, 10); ctx.fillRect(x + 32, 118, 32, 10); }
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      const bm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.25 });
      const banner = new THREE.Mesh(new THREE.BoxGeometry(W + 0.4, 1.2, 0.12), bm); banner.position.y = 5.0; banner.castShadow = true; g.add(banner);
      g.position.set(this.X[i], this.Y[i], this.Z[i]); g.rotation.y = h + Math.PI;
      this.group.add(g);
      this.roadSign(i, text, color);
    };
    gantry(this.startIdx, 'START', '#d8341e');
    gantry(Math.round(this.splits[0] / DS), 'SPLIT 1', '#1f4fd6');
    gantry(Math.round(this.splits[1] / DS), 'SPLIT 2', '#1f4fd6');
    gantry(this.finishIdx, 'FLYING FINISH', '#141414');

    if (loc.dual) { this.buildTraffic(rng); return; } // interstates: no marker poles or crowds, but oncoming traffic
    // marker poles
    const poles = [];
    if (loc.surface === 'snow') {
      for (let i = this.startIdx; i < this.n; i += 12) for (const s of [-1, 1]) poles.push([...at(i, s * (hw + 3.8 + rng())), 2.0]);
    } else {
      for (const nt of this.notes) if (nt.dir !== 'C' && nt.sev <= 3) {
        const s = nt.dir === 'L' ? 1 : -1;
        for (let i = nt.i; i < Math.round(nt.end / DS); i += 6) poles.push([...at(i, s * (hw + 1.8)), 1.2]);
      }
    }
    if (poles.length) {
      const pg = new THREE.CylinderGeometry(0.045, 0.05, 1, 6); pg.translate(0, 0.5, 0);
      const cc = new Float32Array(pg.attributes.position.count * 3), pp = pg.attributes.position;
      const top = col(loc.surface === 'snow' ? '#ff6a00' : '#e0261b'), bot = col(loc.surface === 'snow' ? '#1a1a1a' : '#f4f4f4');
      for (let k = 0; k < pp.count; k++) { const c = pp.getY(k) > 0.7 ? top : bot; cc[k * 3] = c.r; cc[k * 3 + 1] = c.g; cc[k * 3 + 2] = c.b; }
      pg.setAttribute('color', new THREE.BufferAttribute(cc, 3));
      const im = new THREE.InstancedMesh(pg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }), poles.length);
      const m4 = new THREE.Matrix4();
      poles.forEach((p, k) => { m4.makeScale(1, p[2], 1); m4.setPosition(p[0], this.height(p[0], p[1]) - 0.05, p[1]); im.setMatrixAt(k, m4); });
      im.castShadow = true; im.computeBoundingSphere(); this.group.add(im);
    }

    // spectators: outside of tight corners, at crests and around the start
    const people = [];
    const crowd = (i, side, count, dmin, dmax, spread) => {
      for (let c = 0; c < count; c++) {
        const ii = clamp(i + Math.round((rng() - 0.5) * spread), 0, this.n - 1);
        const lat = side * (hw + dmin + rng() * (dmax - dmin));
        const [x, z] = at(ii, lat);
        if (this.roadDist(x, z) < hw + 4 || this.height(x, z) < this.wl + 0.4) continue;
        const face = Math.atan2(this.X[ii] - x, this.Z[ii] - z) + (rng() - 0.5) * 0.6;
        people.push([x, this.height(x, z), z, face, 0.9 + rng() * 0.2]);
      }
    };
    crowd(this.startIdx, 1, 26, 6, 13, 14); crowd(this.startIdx, -1, 22, 6, 12, 14);
    crowd(this.finishIdx, 1, 18, 7, 13, 10);
    for (const nt of this.notes) {
      if (nt.dir === 'C') { if (rng() < 0.6) crowd(nt.i + 8, rng() < 0.5 ? 1 : -1, 8 + (rng() * 14) | 0, 7, 14, 10); }
      else if (nt.sev <= 2 && rng() < 0.55) crowd(Math.round((nt.s + nt.end) / 2 / DS), nt.dir === 'L' ? 1 : -1, 6 + (rng() * 16) | 0, 9, 18, 12);
    }
    if (people.length) {
      for (const im of loc.kitScene ? kitPeople(this, people) : buildPeople(people, this.timeN, this.Q.treeShadow !== false || this.Q.ground !== 0)) { this.group.add(im); this.crowdMeshes.push(im); }
      this.crowdData = { people, figures: peopleFigures };
    }
  }

  // ---------- buildings: barns, houses and sheds near the road ----------
  // Chosen before the forest grows, so trees, rocks and grass keep clear; built once the ground is known to be gentle enough.
  planBuildings() {
    const loc = this.loc, hw = this.hw, T = this.T, list = this.buildings = [];
    const per = loc.dual ? 0 : { fin: 0.8, swe: 0.7, mon: 1.0, wal: 0.8, ken: 0.25, gre: 0.8, jap: 1.1, chl: 0.6, sar: 0.8, isl: 0.3, sd: 0.6, wy: 0.5, gl: 0.9, aq: 0, hi: 1.0 }[loc.id] ?? (loc.real ? 2.0 : 0.7);
    const r = mulberry32(this.seed * 23 + 9);
    const style = loc.surface === 'snow' || ['fin', 'swe', 'gl', 'isl'].includes(loc.id) ? 'cabin' : ['gre', 'sar', 'mon', 'hi'].includes(loc.id) ? 'stone' : ['wal', 'jap', 'chl', 'ken'].includes(loc.id) ? 'white' : 'barn';
    if (this.detail && this.detail.bld.length) for (const b of realBuildings(this, r, style)) list.push(b); // the real ones, at their true places
    const KS = loc.kitScene && !this.detail ? loc.kitScene : null;
    const real = list.length, want = real >= 4 ? real : real + Math.round(per * this.length / 1000); if (want <= real) return;
    for (let a = 0; a < want * 14 && list.length < want; a++) {
      const i = this.startIdx + 30 + ((r() * (this.finishIdx - this.startIdx - 60)) | 0), side = r() < 0.5 ? -1 : 1, lat = side * (hw + 13 + r() * 24), h = this.HD[i];
      const x = this.X[i] - Math.cos(h) * lat, z = this.Z[i] + Math.sin(h) * lat;
      if (x < T.x0 + 40 || x > T.x1 - 40 || z < T.z0 + 40 || z > T.z1 - 40) continue;
      if (this.roadDist(x, z) < Math.abs(lat) - 4) continue; // another part of the road comes too close
      const kind = style === 'barn' ? (r() < 0.45 ? 'barn' : r() < 0.7 ? 'house' : 'shed') : r() < 0.7 ? 'house' : 'shed', clear = KS ? kitHouse(KS.bld).clear : kind === 'barn' ? 9.5 : kind === 'house' ? 7 : 4;
      // level enough ground, and dry
      let lo = 1e9, hi = -1e9; for (const [dx, dz] of [[0, 0], [clear, 0], [-clear, 0], [0, clear], [0, -clear]]) { const y = this.height(x + dx * 0.8, z + dz * 0.8); lo = Math.min(lo, y); hi = Math.max(hi, y); }
      if (hi - lo > 1.3 || lo < this.wl + 1) continue;
      if (list.some(b => (b.x - x) ** 2 + (b.z - z) ** 2 < 30 * 30)) continue;
      // facing the road, give or take; a house's barn or shed may stand beside it
      list.push({ x, y: (lo + hi) / 2 + 0.05, z, yaw: h + (side > 0 ? -Math.PI / 2 : Math.PI / 2) + (r() - 0.5) * 0.5, kind, kit: KS && KS.bld, style: kind === 'house' || style !== 'barn' ? (style === 'barn' ? (r() < 0.5 ? 'white' : 'cabin') : style) : 'barn', clear });
    }
  }

  buildBuildings() {
    let list = this.buildings; if (!list || !list.length) return;
    const kits = list.filter(b => b.kit); if (kits.length) kitHouses(this, kits);
    const tex = buildingTextures(Math.min(4, this.aniso)), mk = () => ({ p: [], n: [], c: [], uv: [] }), out = { planks: mk(), stone: mk(), roof: mk(), detail: mk() };
    const r = mulberry32(this.seed * 29 + 1), snow = this.loc.surface === 'snow' || !!this.loc.trees.snowy;
    for (const b of list) {
      const dim = b.kit ? kitHouse(b.kit) : addBuilding(out, { ...b, snow, rnd: r });
      // solid to the car: a row of circles along the building; and it shades and wears the ground round it as a tree does
      const cy = Math.cos(b.yaw), sy = Math.sin(b.yaw), rad = dim.w / 2 + 0.2, nC = Math.max(1, Math.ceil(dim.d / (rad * 1.2)));
      for (let k = 0; k < nC; k++) { const t = nC > 1 ? (k / (nC - 1) - 0.5) * (dim.d - dim.w) : 0, x = b.x + t * sy, z = b.z + t * cy, hk = this.rkey(Math.floor(x / this.TC), Math.floor(z / this.TC)); let c = this.treeHash.get(hk); if (!c) this.treeHash.set(hk, c = []); c.push(x, z, rad); }
      this.treeList.push(b.x, b.z, Math.max(dim.w, dim.d) * 0.55, dim.h);
    }
    const mesh = (A, mat) => {
      if (!A.p.length) return;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(A.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(A.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(A.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(A.uv, 2));
      g.computeBoundingSphere();
      const m = new THREE.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; m.matrixAutoUpdate = false; m.frustumCulled = false; this.group.add(m);
    };
    // the pictures are shared between stages, so they are set through nodes: dispose() only frees what a material holds as .map
    const std = (t, o = {}) => { const m = new THREE.MeshStandardNodeMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, envMapIntensity: 0.3, ...o }); m.colorNode = texture(t, uv()); return m; };
    mesh(out.planks, std(tex.planks)); mesh(out.stone, std(tex.stone)); mesh(out.roof, std(tex.roof, { roughness: snow ? 0.7 : 0.55, metalness: snow ? 0 : 0.35, side: THREE.DoubleSide }));
    // windows: lit from inside after dark (the glass is the dark part of the right half of the picture)
    const dm = std(tex.detail, { roughness: 0.5 }), dt = texture(tex.detail, uv());
    dm.emissiveNode = vec3(1, 0.7, 0.36).mul(step(0.5, uv().x)).mul(float(1).sub(smoothstep(0.1, 0.35, dt.g))).mul(this.nightU).mul(2.2);
    mesh(out.detail, dm);
  }

  // ---------- roadside furniture: post-and-rail fences, dry-stone walls, power lines ----------
  // What lines a country road, in stretches with gaps between them. It stands back from the edge and is only for the eye.
  buildFurniture() {
    const loc = this.loc, hw = this.hw, n = this.n, T = this.T;
    if (loc.dual || loc.surface === 'snow' || !(loc.grass.density > 0.3) || ['isl', 'ken', 'gl', 'aq'].includes(loc.id)) return;
    const r = mulberry32(this.seed * 19 + 4), nF = makeNoise(this.seed * 11 + 3);
    const stone = ['gre', 'sar', 'mon', 'wal', 'ri', 'vt', 'nh'].includes(loc.id);
    const spot = (i, lat) => { const h = this.HD[i], x = this.X[i] - Math.cos(h) * lat, z = this.Z[i] + Math.sin(h) * lat; return [x, this.height(x, z), z]; };
    const ok = (p, lat) => p[0] > T.x0 + 20 && p[0] < T.x1 - 20 && p[2] > T.z0 + 20 && p[2] < T.z1 - 20 && p[1] > this.wl + 0.5 && this.roadDist(p[0], p[2]) > Math.abs(lat) - 1.2;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(), d = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), cc = new THREE.Color();
    const posts = [], spans = [];
    for (const side of [-1, 1]) {
      const lat = side * (hw + 4.3); let prev = null;
      for (let i = this.startIdx + 24; i < this.finishIdx - 12; i += 2) {
        const on = nF(i * DS / 170, side * 7.3) > 0.2 && Math.abs(this.K[i]) < 1 / 38;
        const p = on ? spot(i, lat) : null;
        if (!p || !ok(p, lat)) { prev = null; continue; }
        if (prev && Math.abs(p[1] - prev[1]) > 0.3 * Math.hypot(p[0] - prev[0], p[2] - prev[2])) { prev = null; continue; } // nobody builds a wall or a fence straight up a bank
        posts.push(p); if (prev) spans.push([prev, p]); prev = p;
      }
    }
    if (posts.length) {
      const wood = stone ? null : new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 });
      if (stone) {
        // a wall: one block per span, a little uneven along its top
        const g = new THREE.BoxGeometry(0.5, 1, 1); g.translate(0, 0.5, 0); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3));
        // stones a hand or two across, dark in the joints between them
        const { detail, relief } = groundAtlas(Math.min(8, this.aniso)), wp = positionWorld, wallMat = new THREE.MeshStandardNodeMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, envMapIntensity: 0.15 });
        const sA = texture(detail, wp.xz.add(wp.y).div(1.1)).b, sB = texture(detail, vec2(wp.x.add(wp.z), wp.y).div(0.47)).g, st = sA.mul(sB).mul(4);
        wallMat.colorNode = vec4(vec3(st.mul(st).mul(0.4).add(st.mul(0.1))), 1);
        wallMat.emissiveNode = c3(col(loc.col.rock)).mul(st.mul(st).mul(0.4).add(st.mul(0.1))).mul(this.fillNode());
        { const rr = texture(relief, vec2(wp.x.add(wp.z), wp.y).div(0.47)).xy.sub(0.5).mul(3); wallMat.normalNode = normalize(cameraViewMatrix.mul(vec4(normalize(normalWorld.add(vec3(rr.x, rr.y, rr.x.negate()))), 0)).xyz); }
        const im = new THREE.InstancedMesh(g, wallMat, spans.length), base = col(loc.col.rock);
        spans.forEach(([a, b], k) => {
          d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const len = d.length(); q.setFromUnitVectors(Z, d.normalize());
          m4.compose(v.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.12, (a[2] + b[2]) / 2), q, sc.set(1, 0.78 + r() * 0.22, len + 0.06)); im.setMatrixAt(k, m4);
          im.setColorAt(k, cc.copy(base).multiplyScalar(0.8 + r() * 0.35));
        });
        im.castShadow = this.Q.treeShadow; im.receiveShadow = true; im.computeBoundingSphere(); im.frustumCulled = false; this.group.add(im);
      } else {
        const pg = new THREE.BoxGeometry(0.11, 1.25, 0.11); pg.translate(0, 0.5, 0);
        const pim = new THREE.InstancedMesh(pg, wood, posts.length), tone = col('#7d6c57');
        posts.forEach((p, k) => { q.setFromAxisAngle(v.set(0, 1, 0), r() * 0.4); m4.compose(v.set(p[0], p[1], p[2]), q, sc.set(1, 0.92 + r() * 0.14, 1)); pim.setMatrixAt(k, m4); pim.setColorAt(k, cc.copy(tone).multiplyScalar(0.78 + r() * 0.4)); });
        const rg = new THREE.BoxGeometry(0.035, 0.1, 1);
        const rim = new THREE.InstancedMesh(rg, wood, spans.length * 2);
        spans.forEach(([a, b], k) => {
          d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const len = d.length(); q.setFromUnitVectors(Z, d.normalize());
          for (let j = 0; j < 2; j++) {
            m4.compose(v.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (j ? 0.98 : 0.56), (a[2] + b[2]) / 2), q, sc.set(1, 1, len + 0.1)); rim.setMatrixAt(k * 2 + j, m4);
            rim.setColorAt(k * 2 + j, cc.copy(tone).multiplyScalar(0.8 + r() * 0.4));
          }
        });
        for (const im of [pim, rim]) { im.castShadow = this.Q.treeShadow; im.receiveShadow = true; im.frustumCulled = false; this.group.add(im); }
      }
    }
    // power lines: along one side of paved roads, and of some of the real ones
    if (loc.surface === 'tarmac' || (loc.real && r() < 0.55)) {
      const side = r() < 0.5 ? -1 : 1, lat = side * (hw + 7.6), poles = [];
      for (let i = this.startIdx + 10; i < this.finishIdx; i += 22) { const p = spot(i, lat); poles.push(ok(p, lat) ? [...p, this.HD[i]] : null); }
      const live = poles.filter(Boolean);
      if (live.length > 1) {
        const pole = mergeGeometries([new THREE.CylinderGeometry(0.09, 0.14, 8.6, 7).translate(0, 4.1, 0), new THREE.BoxGeometry(1.9, 0.11, 0.11).translate(0, 7.9, 0), new THREE.CylinderGeometry(0.05, 0.05, 0.16, 5).translate(-0.8, 8.03, 0), new THREE.CylinderGeometry(0.05, 0.05, 0.16, 5).translate(0.8, 8.03, 0)]);
        const im = new THREE.InstancedMesh(pole, new THREE.MeshStandardMaterial({ color: '#4d4033', roughness: 0.92 }), live.length);
        live.forEach((p, k) => { q.setFromAxisAngle(v.set(0, 1, 0), p[3]); m4.compose(v.set(p[0], p[1], p[2]), q, sc.set(1, 1, 1)); im.setMatrixAt(k, m4); });
        im.castShadow = this.Q.treeShadow; im.frustumCulled = false; this.group.add(im);
        // two wires sagging from pole to pole
        const pts = [], SEG = 6;
        for (let k = 0; k < poles.length - 1; k++) {
          const a = poles[k], b = poles[k + 1]; if (!a || !b) continue;
          for (const e of [-0.8, 0.8]) {
            const ax = a[0] + Math.cos(a[3]) * e, az = a[2] - Math.sin(a[3]) * e, bx = b[0] + Math.cos(b[3]) * e, bz = b[2] - Math.sin(b[3]) * e;
            for (let j = 0; j < SEG; j++) for (const t of [j / SEG, (j + 1) / SEG]) pts.push(lerp(ax, bx, t), lerp(a[1], b[1], t) + 8.1 - 4 * t * (1 - t) * 0.9, lerp(az, bz, t));
          }
        }
        const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
        const wires = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: '#15171a', transparent: true, opacity: 0.85 })); wires.frustumCulled = false; this.group.add(wires);
      }
    }
  }

  // ---------- interstate traffic: oncoming lanes and the player's own lanes ----------
  buildTraffic(rng) {
    const hw = this.hw, L = this.S[this.n - 1], models = trafficModels();
    const mat = new THREE.MeshStandardNodeMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.25 });
    mat.emissiveNode = attribute('aGlow', 'vec3').mul(this.nightU);
    const PAL = ['#b11a1a', '#1d3f8a', '#f2f2f2', '#1b1b1b', '#8b8f95', '#c9c9c9', '#2c6b3a', '#d8b23a', '#6b1d3a', '#3a5f8a', '#efefef', '#5a5f66'];
    const TRUCK = ['#ffffff', '#ffffff', '#e8e8e8', '#b8bcc2', '#1d3f8a', '#b11a1a'];
    // who drives where: oncoming traffic spreads over the whole run; same-direction traffic starts ahead of the start line
    const opp = -(2 * hw + this.loc.dual);
    const plan = [];
    const add = (kind, count, dir) => { for (let k = 0; k < count; k++) plan.push({ kind, dir }); };
    const km = L / 1000;
    add('sedan', Math.round(km * 2.2), -1); add('suv', Math.round(km * 1.2), -1); add('pickup', Math.round(km * 0.7), -1); add('semi', Math.round(km * 1.1), -1);
    add('sedan', Math.round(km * 1.6), 1); add('suv', Math.round(km * 0.9), 1); add('pickup', Math.round(km * 0.5), 1); add('semi', Math.round(km * 0.9), 1);
    const meshes = {}, counts = {};
    for (const p of plan) counts[p.kind] = (counts[p.kind] || 0) + 1;
    for (const [kind, n] of Object.entries(counts)) {
      const im = new THREE.InstancedMesh(models[kind].geo, mat, n); im.frustumCulled = false; im.castShadow = true; im.receiveShadow = true;
      meshes[kind] = { im, next: 0 }; this.group.add(im);
    }
    const fleet = [], c = new THREE.Color();
    for (const p of plan) {
      const M = models[p.kind], slot = meshes[p.kind], k = slot.next++;
      slot.im.setColorAt(k, c.set(M.truck ? TRUCK[(rng() * TRUCK.length) | 0] : PAL[(rng() * PAL.length) | 0]));
      const slowLane = M.truck || rng() < 0.55;
      // lanes: each carriageway has a slow (outer) and a fast (median-side) lane
      const lat = p.dir > 0 ? (slowLane ? 1.85 : -1.85) : opp + (slowLane ? -1.85 : 1.85);
      const v = M.truck ? 23 + rng() * 4 : slowLane ? 26 + rng() * 4 : 30 + rng() * 5;
      const s = p.dir > 0 ? this.startS + 300 + rng() * (L - this.startS - 400) : rng() * L;
      fleet.push({ im: slot.im, k, kind: p.kind, dir: p.dir, lat, v, cur: v, s, r: M.r, rad: M.rad, truck: !!M.truck, x: 0, z: 0, h: 0, color: c.clone() });
    }
    this.traffic = { fleet, L, meshes, models, m4: new THREE.Matrix4(), q: new THREE.Quaternion(), p: new THREE.Vector3(), one: new THREE.Vector3(1, 1, 1), Y: new THREE.Vector3(0, 1, 0) };
    this.updateTraffic(0, this.startS, 0, 0, this.X[this.startIdx], this.Z[this.startIdx]);
  }

  // ps, plat, pv: the player's distance along the run, lateral offset and speed
  updateTraffic(dt, ps = 0, plat = 0, pv = 0, px = 0, pz = 0) {
    const T = this.traffic; if (!T) return;
    // keep a safe gap to whatever is ahead in the same lane, including the player
    const lanes = new Map();
    for (const v of T.fleet) { const key = v.dir + ':' + v.lat; let a = lanes.get(key); if (!a) lanes.set(key, a = []); a.push(v); }
    for (const a of lanes.values()) {
      a.sort((p, q) => (q.s - p.s) * p.dir); // leader first in its own direction of travel
      for (let i = 0; i < a.length; i++) {
        const v = a[i]; let cap = v.v;
        if (i > 0) { const gap = (a[i - 1].s - v.s) * v.dir - (v.truck || a[i - 1].truck ? 17 : 7); if (gap < 30) cap = Math.min(cap, a[i - 1].cur + (gap - 12) * 0.4); }
        if (v.dir > 0 && Math.abs(plat - v.lat) < 2.4) { const gap = ps - v.s - (v.truck ? 11 : 4); if (gap > -2 && gap < 45) cap = Math.min(cap, Math.max(0, pv) + (gap - 10) * 0.5); }
        v.cur += (Math.max(0, cap) - v.cur) * Math.min(1, dt * 2.5);
      }
    }
    const slots = new Map();
    for (const v of T.fleet) {
      v.s += v.dir * v.cur * dt;
      if (v.dir < 0 && v.s < 2) v.s += T.L - 4;
      if (v.dir > 0 && v.s > T.L - 25) { // leave at the end, come back somewhere ahead of the player (or well behind)
        const ahead = ps + 500 + Math.random() * 2500;
        v.s = ahead < T.L - 60 ? ahead : Math.max(this.startS + 50, ps - 400 - Math.random() * 1500); v.cur = v.v;
      }
      const f = v.s / DS, i = Math.min(this.n - 2, Math.max(0, f | 0)), t = f - i;
      const h = this.HD[i] + (this.HD[i + 1] - this.HD[i]) * t;
      v.x = lerp(this.X[i], this.X[i + 1], t) - Math.cos(h) * v.lat; v.z = lerp(this.Z[i], this.Z[i + 1], t) + Math.sin(h) * v.lat;
      v.h = v.dir > 0 ? h : h + Math.PI;
      if ((v.x - px) ** 2 + (v.z - pz) ** 2 > 1100 * 1100) continue; // far away: not drawn this frame
      T.q.setFromAxisAngle(T.Y, v.h);
      T.m4.compose(T.p.set(v.x, lerp(this.Y[i], this.Y[i + 1], t) + 0.03, v.z), T.q, T.one);
      const n = slots.get(v.im) || 0; slots.set(v.im, n + 1);
      v.im.setMatrixAt(n, T.m4); v.im.setColorAt(n, v.color);
      const pic = T.pics && T.pics[v.kind];
      if (pic) { const { A, B } = pic.userData; A.setXYZW(n, T.p.x, T.p.y, T.p.z, 1); B.setXYZW(n, v.h, v.color.r, v.color.g, v.color.b); }
    }
    for (const im of new Set(T.fleet.map(v => v.im))) {
      im.count = slots.get(im) || 0;
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    }
    if (T.pics) for (const [kind, pic] of Object.entries(T.pics)) { pic.geometry.instanceCount = slots.get(T.meshes[kind].im) || 0; pic.visible = pic.geometry.instanceCount > 0 && this.art === '2d'; pic.userData.A.needsUpdate = pic.userData.B.needsUpdate = true; }
  }

  // the player bounces off traffic; returns impact speed
  trafficHit(car) {
    const T = this.traffic; if (!T) return 0;
    let impact = 0;
    for (const v of T.fleet) {
      const dx0 = car.pos.x - v.x, dz0 = car.pos.z - v.z;
      if (dx0 * dx0 + dz0 * dz0 > 225) continue;
      for (const off of v.r) {
        const cx = v.x + Math.sin(v.h) * off, cz = v.z + Math.cos(v.h) * off, rr = v.rad + Math.min(1.3, car.dims.W * 0.6);
        const dx = car.pos.x - cx, dz = car.pos.z - cz, d2 = dx * dx + dz * dz;
        if (d2 < rr * rr && d2 > 1e-6) {
          const d = Math.sqrt(d2), nx = dx / d, nz = dz / d;
          car.pos.x += nx * (rr - d); car.pos.z += nz * (rr - d);
          const ovx = Math.sin(v.h) * v.cur, ovz = Math.cos(v.h) * v.cur;
          const rel = (car.vel.x - ovx) * nx + (car.vel.z - ovz) * nz;
          if (rel < 0) { car.vel.x -= nx * rel * 1.4; car.vel.z -= nz * rel * 1.4; car.ang.y += (Math.random() - 0.5) * rel * 0.12; impact = Math.max(impact, -rel); }
        }
      }
    }
    return impact;
  }

  // ---------- GPU grass field that wraps around the camera ----------
  buildGrass() {
    this.grass = null;
    const gq = this.Q.grass, gd = this.loc.grass.density || 0;
    if (!gq || gd <= 0) return;
    const T = this.T, { nx, nz, H, D } = T, hw = this.hw;
    const data = new Float32Array(nx * nz * 4), nG = makeNoise(this.seed * 13 + 2);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, x = T.x0 + i * T.cs, z = T.z0 + j * T.cs;
      const ny = this.terrainN[k * 3 + 1];
      let dens = gd * clamp(fbm(nG, x / 70, z / 70, 3) * 0.8 + 0.7, 0, 1) * smooth(0.78, 0.92, ny);
      const g0 = this.loc.dual ? 3 * hw + this.loc.dual + 2 : hw + 1.6;
      if (D[k] < g0) dens = 0; else dens *= smooth(g0, g0 + 1.9, D[k]);
      if (H[k] < this.wl + 0.4 || (this.blk && this.blk[k])) dens = 0;
      if (this.loc.snowLine != null && H[k] > this.loc.snowLine) dens = 0;
      for (const b of this.buildings) if ((x - b.x) ** 2 + (z - b.z) ** 2 < (b.clear + 1) ** 2) dens = 0;
      data[k * 4] = H[k]; data[k * 4 + 1] = D[k]; data[k * 4 + 2] = dens;
    }
    const tex = new THREE.DataTexture(data, nx, nz, THREE.RGBAFormat, THREE.FloatType);
    tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.needsUpdate = true;
    // tuft: five tapered blades of different lengths, fanning out from one root and leaning away from it
    const pos = [], idx = [];
    for (let b = 0; b < 5; b++) {
      const a = b * 1.2566 + 0.3, ca = Math.cos(a), sa = Math.sin(a), w = 0.034, base = pos.length / 3;
      const len = [1, 0.72, 0.88, 0.6, 0.8][b], lean = [0.1, 0.34, 0.2, 0.42, 0.26][b], ox = sa * 0.05 * (b ? 1 : 0), oz = -ca * 0.05 * (b ? 1 : 0);
      const pts = [[-w, 0], [w, 0], [-w * 0.62, 0.5], [w * 0.62, 0.5], [0, 1]];
      // lean grows with the square of the height, so a blade curves over rather than tilting
      for (const [px, py] of pts) pos.push(px * ca + ox + sa * lean * py * py * len, py * len, px * sa + oz - ca * lean * py * py * len);
      idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2, base + 2, base + 3, base + 4);
    }
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    const N = gq, side = Math.ceil(Math.sqrt(N)), F = this.Q.field, off = new Float32Array(side * side * 3), r = mulberry32(this.seed + 77);
    for (let j = 0; j < side; j++) for (let i = 0; i < side; i++) { const k = j * side + i; off[k * 3] = (i + r()) / side * F; off[k * 3 + 1] = (j + r()) / side * F; off[k * 3 + 2] = r(); }
    g.setAttribute('aOff', new THREE.InstancedBufferAttribute(off, 3));
    g.instanceCount = side * side;
    const offAttr = new THREE.InstancedBufferAttribute(off, 3);
    g.setAttribute('aOff', offAttr);
    const nrm = new Float32Array(pos.length); for (let k = 1; k < nrm.length; k += 3) nrm[k] = 1;
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    this.grassCam = uniform(new THREE.Vector3());
    // the car pushes the grass aside as it drives through, and a low helicopter's rotor wash flattens it: (x, z, strength)
    this.grassCar = uniform(new THREE.Vector3(0, 0, 0)); this.grassWash = uniform(new THREE.Vector3(0, 0, 0));
    const o = instancedBufferAttribute(offAttr), Fd = float(F), t = this.timeN;
    const camXZ = vec2(this.grassCam.x, this.grassCam.z);
    // each tuft has a fixed spot in a tile that wraps around the camera
    const w = camXZ.add(mod(o.xy.sub(camXZ).add(Fd.mul(0.5)), Fd).sub(Fd.mul(0.5)));
    const gg = w.sub(vec2(T.x0, T.z0)).div(T.cs), gi = floor(gg), f = gg.sub(gi);
    const a0 = ivec2(tclamp(gi, vec2(0, 0), vec2(nx - 2, nz - 2)));
    const L = (x, y) => textureLoad(tex, a0.add(ivec2(x, y)));
    const m = mix(mix(L(0, 0), L(1, 0), f.x), mix(L(0, 1), L(1, 1), f.x), f.y);
    const dist = length(w.sub(camXZ));
    const fade = float(1).sub(smoothstep(Fd.mul(0.3), Fd.mul(0.5), dist));
    const rnd = o.z;
    const keep = step(rnd, m.z).mul(step(0.02, fade));
    const hgt = fract(rnd.mul(7.13)).mul(0.46).add(0.26).mul(fade).mul(keep);
    const ang = rnd.mul(81.7), c = cos(ang), sn = sin(ang), p = positionGeometry;
    const wid = fract(rnd.mul(3.7)).mul(0.8).add(0.7);
    const wv = sin(t.mul(1.9).add(w.x.mul(0.23)).add(w.y.mul(0.11))).mul(0.6).add(sin(t.mul(0.7).add(w.x.mul(0.05)).sub(w.y.mul(0.04))).mul(0.4));
    const bend = p.y.mul(p.y).mul(hgt);
    const dc = w.sub(vec2(this.grassCar.x, this.grassCar.y)), kc = max(float(0), float(1).sub(length(dc).div(2.4))).mul(this.grassCar.z), pc = normalize(dc.add(vec2(0.001, 0))).mul(kc).mul(0.7);
    const dw = w.sub(vec2(this.grassWash.x, this.grassWash.y)), kw = max(float(0), float(1).sub(length(dw).div(16))).mul(this.grassWash.z), pw = normalize(dw.add(vec2(0.001, 0))).mul(kw).mul(0.9);
    const flat = float(1).sub(max(kc, kw).mul(0.55));
    const lp = vec3(
      c.mul(p.x).sub(sn.mul(p.z)).mul(wid).add(wv.mul(0.22).add(pc.x).add(pw.x).mul(bend)),
      p.y.mul(hgt).mul(flat),
      sn.mul(p.x).add(c.mul(p.z)).mul(wid).add(wv.mul(0.1).add(pc.y).add(pw.y).mul(bend)));
    // unlit material with its own cheap lighting: no per-blade shadow lookups
    const mat = new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide, reflectivity: 0 }); // reflectivity 0: otherwise the blades are multiplied by the sky's reflection and come out black
    mat.positionNode = vec3(w.x, m.x.sub(0.04), w.y).add(lp);
    const gcol = mix(c3(col(this.loc.grass.base)), c3(col(this.loc.grass.tip)), p.y).mul(fract(rnd.mul(11.7)).mul(0.44).add(0.78));
    const bk = varying(this.bakeNode(w)); // shade from the hills and the trees, and less sky in the hollows
    mat.colorNode = gcol.mul(this.grassAmbC.mul(bk.b.mul(0.5).add(0.5)).add(this.grassSun.mul(p.y.mul(0.55).add(0.45)).mul(bk.r.mul(bk.g).mul(varying(this.cloudNode(w))).mul(0.85).add(0.15))));
    mat.userData.extra = [tex];
    const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false;
    this.grass = mesh; this.group.add(mesh);
  }

  update(t, cam) {
    this.timeN.value = t;
    if (this.grass) this.grassCam.value.copy(cam.position);
    // near tree models: only the tiles within reach of the camera are drawn at all
    const cx = this.flatOn && this.flatFocus ? this.flatFocus.x : cam.position.x, cz = this.flatOn && this.flatFocus ? this.flatFocus.z : cam.position.z;
    this.lodCam.value.set(cx, cam.position.y, cz);
    const reach = Math.min(this.lodD.value, 420), sh = this.shrubD.value;
    if (this.kitDress) this.kitDress.update(t, { x: cx, z: cz });
    for (const n of this.nearTiles) { const d = Math.hypot(n.c.x - cx, n.c.z - cz) - n.r; n.mesh.visible = d < (n.shrub ? sh : reach); }
  }
}

// ---------- procedural textures ----------
function tileNoise(n, x, y, W, H, sc, oct) {
  const fx = x / W, fy = y / H;
  const a = fbm(n, x * sc, y * sc, oct), b = fbm(n, (x - W) * sc, y * sc, oct), c = fbm(n, x * sc, (y - H) * sc, oct), d = fbm(n, (x - W) * sc, (y - H) * sc, oct);
  return lerp(lerp(a, b, fx), lerp(c, d, fx), fy);
}

function normalFromHeight(hgt, W, H, strength, wrapX) {
  const cv = makeCanvas(W, H), ctx = cv.getContext('2d'), img = ctx.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const xl = wrapX ? (x - 1 + W) % W : Math.max(0, x - 1), xr = wrapX ? (x + 1) % W : Math.min(W - 1, x + 1);
    const yu = (y - 1 + H) % H, yd = (y + 1) % H;
    const dx = (hgt[y * W + xr] - hgt[y * W + xl]) * strength, dy = (hgt[yd * W + x] - hgt[yu * W + x]) * strength;
    const l = Math.hypot(dx, dy, 1), k = (y * W + x) * 4;
    img.data[k] = (-dx / l * 0.5 + 0.5) * 255; img.data[k + 1] = (dy / l * 0.5 + 0.5) * 255; img.data[k + 2] = (1 / l * 0.5 + 0.5) * 255; img.data[k + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.wrapS = wrapX ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping;
  return t;
}

function makeDetailTextures(seed, loc) {
  const W = 256, n = makeNoise(seed + 1234), hgt = new Float32Array(W * W);
  const cv = makeCanvas(W, W), ctx = cv.getContext('2d'), img = ctx.createImageData(W, W);
  const snow = loc.surface === 'snow';
  for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
    const a = tileNoise(n, x, y, W, W, 0.035, 3), b = tileNoise(n, x + 91, y + 37, W, W, 0.16, 2);
    const h = a * 0.6 + b * 0.4; hgt[y * W + x] = h;
    const v = snow ? 0.9 + h * 0.06 : 0.72 + h * 0.2 + b * 0.06;
    const k = (y * W + x) * 4; img.data[k] = img.data[k + 1] = img.data[k + 2] = clamp(v, 0, 1) * 255; img.data[k + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const map = new THREE.CanvasTexture(cv); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.colorSpace = THREE.SRGBColorSpace;
  const normal = normalFromHeight(hgt, W, W, snow ? 2 : 5, true);
  return { map, normal };
}

function makeWaterNormal(seed) {
  const W = 256, n = makeNoise(seed + 777), hgt = new Float32Array(W * W);
  for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) hgt[y * W + x] = tileNoise(n, x, y, W, W, 0.05, 3);
  return normalFromHeight(hgt, W, W, 6, true);
}

// The road surface, painted in metres so stones, cracks and paint come out the right size whatever the road's width.
// One tile is Wm wide and Lm long and repeats along the road. Three maps: colour, relief and how shiny it is.
function makeRoadTextures(loc, seed, big, Wm, Lm) {
  const W = big ? 512 : 256, H = big ? 2048 : 1024, n = makePNoise(seed + 4321), n2 = makePNoise(seed * 3 + 17), r = mulberry32(seed + 99);
  const base = hexRgb(loc.road.base), dark = hexRgb(loc.road.dark), light = hexRgb(loc.road.light);
  const surf = loc.surface, wet = !!loc.wet, hgt = new Float32Array(W * H), rough = new Float32Array(W * H);
  const cv = makeCanvas(W, H), ctx = cv.getContext('2d'), img = ctx.createImageData(W, H), d = img.data;
  const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  // noise at f cycles a metre, stretched sx across and sy along; repeats exactly along the road
  const N = (nn, xm, v, f, sx = 1, sy = 1) => { const py = Math.max(1, Math.round(Lm * f * sy)); return nn(xm * f * sx + 3.7, v * py, 256, py); };
  const track = 0.82, sig = 0.3; // each wheel runs this far either side of the line the cars take
  const px = Wm / W; // metres a pixel
  for (let y = 0; y < H; y++) {
    const v = y / H, wander = Math.sin(v * 6.2832) * 0.22 + Math.sin(v * 6.2832 * 3 + 1.3) * 0.1; // the line wanders a little along the road
    for (let x = 0; x < W; x++) {
      const u = x / W, xm = u * Wm, cx = xm - Wm / 2 - wander, k = y * W + x;
      const big = N(n, xm, v, 0.16) * 0.65 + N(n2, xm, v, 0.4) * 0.35, mid = N(n2, xm, v, 1.3), fine = N(n, xm, v, 7) * 0.55 + N(n2, xm, v, 17) * 0.45, grain = r() - 0.5;
      const rut = Math.exp(-(((cx - track) / sig) ** 2)) + Math.exp(-(((cx + track) / sig) ** 2));
      const eIn = Math.min(xm, Wm - xm), edge = clamp(1 - eIn / 0.55, 0, 1); // 1 at the very edge
      let c, h = 0, ro = 0.9;
      if (surf === 'tarmac') {
        // aggregate in bitumen: speckled, polished darker where the wheels run, greyer and rougher outside
        c = mix3(base, dark, clamp(0.3 + big * 0.45 + rut * 0.3, 0, 1));
        c = mix3(c, light, clamp(0.12 + fine * 0.35 + grain * 0.5 + (1 - rut) * 0.08, 0, 0.6));
        if (r() < 0.012) c = mix3(c, [205, 200, 190], 0.55); // a pale chip of stone
        h = fine * 0.35 + grain * 0.5 + big * 0.15; ro = 0.86 - rut * 0.2 + grain * 0.08;
        // cracks: thin wandering lines, where two layers of noise cross zero together
        const ck = Math.abs(N(n, xm, v, 0.55, 1, 0.5) + mid * 0.18), cm = N(n2, xm, v, 0.12);
        if (cm > 0.05 && ck < 0.02) { const f = 1 - ck / 0.02; c = mix3(c, [18, 18, 20], f * 0.85); h -= f * 1.6; ro = lerp(ro, 0.95, f); }
        // sealed joints: a glossy line of tar across the road now and then
        const jt = Math.abs(((v * Lm / 9.7 + N(n, xm, v, 0.3) * 0.02) % 1) - 0.5); if (jt < 0.0016 * 9.7 / 1 && N(n2, 0, v, 0.11) > 0.1) { c = mix3(c, [14, 14, 16], 0.8); ro = 0.38; }
        // the edge crumbles and collects grit
        if (edge > 0) { const eb = clamp(edge * 1.5 + mid * 0.5 + fine * 0.3 - 0.55, 0, 1); c = mix3(c, mix3(dark, [120, 110, 96], 0.5), eb * 0.75); h += eb * (fine + grain) * 0.9; ro = lerp(ro, 0.95, eb); }
        const worn = (m) => clamp(m * (0.68 + big * 0.3 + mid * 0.2) - (grain + 0.5 < 0.16 ? 0.5 : 0), 0, 1); // paint, thinner where it has been driven over
        if (loc.road.lines === 'interstate') {
          const yel = xm > 0.32 && xm < 0.47, wht = Wm - xm > 0.32 && Wm - xm < 0.47, dash = Math.abs(xm - Wm / 2) < 0.075 && ((v * Lm / 12) % 1) < 0.25;
          if (yel) { const f = worn(1); c = mix3(c, [226, 178, 40], f * 0.92); ro = lerp(ro, 0.58, f); h += f * 0.25; }
          else if (wht || dash) { const f = worn(1); c = mix3(c, [236, 236, 230], f * 0.92); ro = lerp(ro, 0.58, f); h += f * 0.25; }
        } else if (loc.road.lines) {
          const line = (xm > 0.22 && xm < 0.34) || (Wm - xm > 0.22 && Wm - xm < 0.34);
          const center = loc.road.lines === 'center' && Math.abs(xm - Wm / 2) < 0.06 && ((v * Lm / 9) % 1) < 0.5;
          if (line || center) { const f = worn(line ? 0.82 : 1); c = mix3(c, [232, 232, 226], f * 0.9); ro = lerp(ro, 0.58, f); h += f * 0.25; }
        }
        if (wet) {
          // rain: the whole surface darkens and shines, and water stands in the wheel tracks and the low patches
          const pud = clamp((rut * 0.55 + big * 1.0 + mid * 0.3 - 0.55) * 4, 0, 1);
          c = mix3(c, [c[0] * 0.55, c[1] * 0.56, c[2] * 0.6], 0.7 + pud * 0.3); ro = lerp(ro * 0.5, 0.04, pud); h *= 1 - pud * 0.85;
        }
      } else if (surf === 'snow') {
        // packed snow, polished to ice where the wheels run, with tread marks pressed into it; soft and bright elsewhere
        const ice = clamp(rut * 1.15 + big * 0.35 - 0.1, 0, 1);
        const tread = rut > 0.25 ? Math.sin((v * Lm + Math.abs(cx - Math.sign(cx) * track) * 1.6) * 6.2832 / 0.11) * 0.5 + 0.5 : 0;
        c = mix3(base, dark, ice * 0.5);
        c = mix3(c, [150, 178, 200], ice * ice * 0.3);
        c = mix3(c, light, clamp(fine * 0.35 + (1 - rut) * 0.35 + grain * 0.15, 0, 0.7));
        if (r() < 0.004 * (0.3 + rut)) c = mix3(c, dark, 0.5); // grit thrown up from under the snow
        h = (1 - ice) * (0.5 + fine * 0.4 + mid * 0.3) + tread * ice * 0.35 + grain * 0.1; ro = 0.7 - ice * 0.5 + tread * 0.08;
      } else {
        // gravel: hard, dark and smooth where the wheels run; loose and pale between them and along the edges
        const loose = clamp(1 - rut * 1.05 + big * 0.45 + edge * 0.5 + mid * 0.15, 0, 1);
        c = mix3(dark, base, clamp(0.35 + loose * 0.55 + big * 0.25, 0, 1));
        c = mix3(c, light, clamp((fine * 0.45 + grain * 0.6) * (0.25 + loose * 0.75) + 0.05, 0, 0.65));
        h = (fine * 0.5 + grain * 0.7) * (0.2 + loose * 0.8) + loose * 0.5 - rut * 0.25; ro = 0.97 - rut * 0.14;
        if (wet) {
          // standing water in the ruts and hollows
          const pud = clamp((rut * 0.7 + big * 0.9 + mid * 0.25 - 0.62) * 5, 0, 1);
          c = mix3(c, mix3(dark, [40, 44, 46], 0.5), rut * 0.25 + pud * 0.6); ro = lerp(ro - rut * 0.3, 0.05, pud); h = lerp(h, -0.35, pud);
        }
      }
      const kk = k * 4; d[kk] = c[0]; d[kk + 1] = c[1]; d[kk + 2] = c[2]; d[kk + 3] = 255;
      hgt[k] = h; rough[k] = ro;
    }
  }
  // stones lying on the surface, each lit from one side so it reads as a pebble and not a dot
  if (surf !== 'tarmac') {
    const count = Math.round((surf === 'snow' ? 500 : 3400) * (W * H) / (256 * 1024) * Math.min(1.6, Wm * Lm / 220));
    for (let s = 0; s < count; s++) {
      const cx = r() * W, cy = r() * H, rad = (0.008 + Math.pow(r(), 2.6) * 0.045) / px, xm = cx / W * Wm - Wm / 2;
      const rutW = Math.exp(-(((xm - track) / 0.34) ** 2)) + Math.exp(-(((xm + track) / 0.34) ** 2));
      if (r() < rutW * 0.85) continue;
      const tone = r() < 0.55 ? light : r() < 0.6 ? [96, 92, 88] : dark, a = 0.55 + r() * 0.45, ax = 0.75 + r() * 0.5;
      for (let yy = Math.floor(cy - rad - 1); yy <= cy + rad + 1; yy++) for (let xx = Math.floor(cx - rad - 1); xx <= cx + rad + 1; xx++) {
        if (xx < 0 || xx >= W) continue;
        const ex = (xx - cx) * ax, ey = (yy - cy) / ax, dd = Math.hypot(ex, ey) / rad; if (dd > 1) continue;
        const y2 = (yy + H) % H, k = (y2 * W + xx) * 4, f = a * (1 - dd * dd * dd), sh = 1 + (-(ex + ey) / rad) * 0.22;
        d[k] = clamp(lerp(d[k], tone[0] * sh, f), 0, 255); d[k + 1] = clamp(lerp(d[k + 1], tone[1] * sh, f), 0, 255); d[k + 2] = clamp(lerp(d[k + 2], tone[2] * sh, f), 0, 255);
        hgt[y2 * W + xx] += f * (0.9 + rad * 0.25); if (rough[y2 * W + xx] < 0.3) rough[y2 * W + xx] = 0.6;
      }
    }
  }
  ctx.putImageData(img, 0, 0);
  const map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = THREE.ClampToEdgeWrapping; map.wrapT = THREE.RepeatWrapping;
  const normal = normalFromHeight(hgt, W, H, surf === 'tarmac' ? 2.2 : 4.5, false);
  const rc = makeCanvas(W, H), rctx = rc.getContext('2d'), rimg = rctx.createImageData(W, H);
  for (let k = 0; k < W * H; k++) { const v = clamp(rough[k], 0.05, 1) * 255; rimg.data[k * 4] = rimg.data[k * 4 + 1] = rimg.data[k * 4 + 2] = v; rimg.data[k * 4 + 3] = 255; }
  rctx.putImageData(rimg, 0, 0);
  const roughT = new THREE.CanvasTexture(rc); roughT.wrapS = THREE.ClampToEdgeWrapping; roughT.wrapT = THREE.RepeatWrapping;
  // the surface mirrors past the road's edge, so the soft verge shows gravel, snow or broken tarmac instead of one stretched pixel
  map.wrapS = normal.wrapS = roughT.wrapS = THREE.MirroredRepeatWrapping; // tarmac as well: clamped, its edge smeared out into stripes
  return { map, normal, rough: roughT };
}

// ---------- vegetation geometry ----------
function hash3(x, y, z) { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); }

function colorize(g, c, opt = {}) {
  g = g.index ? g.toNonIndexed() : g;
  const p = g.attributes.position, a = new Float32Array(p.count * 3), base = col(c), w = col('#f4f7fa'), t = new THREE.Color();
  if (opt.jitter) for (let k = 0; k < p.count; k++) {
    const x = p.getX(k), y = p.getY(k), z = p.getZ(k);
    p.setXYZ(k, x + (hash3(x, y, z) - 0.5) * opt.jitter, y + (hash3(y, z, x) - 0.5) * opt.jitter, z + (hash3(z, x, y) - 0.5) * opt.jitter);
  }
  g.computeVertexNormals();
  const nrm = g.attributes.normal;
  for (let k = 0; k < p.count; k++) {
    t.copy(base).multiplyScalar(0.85 + hash3(p.getX(k), p.getY(k), p.getZ(k)) * 0.3);
    if (opt.dark) t.multiplyScalar(lerp(0.65, 1.1, clamp(p.getY(k) / opt.dark, 0, 1)));
    if (opt.snow && nrm.getY(k) > 0.25) t.lerp(w, 0.85);
    a[k * 3] = t.r; a[k * 3 + 1] = t.g; a[k * 3 + 2] = t.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  const sw = new Float32Array(p.count);
  for (let k = 0; k < p.count; k++) { const h = Math.max(p.getY(k) - 1.2, 0); sw[k] = h * h * 0.012; }
  g.setAttribute('aSway', new THREE.BufferAttribute(sw, 1));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}

const TREE_LIKE = { palm: 'eucalyptus', jungle: 'oak', cactus: 'cedar', cypress: 'cedar', heather: 'bush', shroom: 'acacia', fae: 'birch', crystal: 'spruce' }; // Apex Rally X: the simple far-off shapes of the newer trees
function treeGeo(kind, snowy) {
  kind = TREE_LIKE[kind] || kind;
  const parts = [];
  const trunk = (h, r0, r1, c) => { const g = new THREE.CylinderGeometry(r1, r0, h, 6); g.translate(0, h / 2, 0); parts.push(colorize(g, c)); };
  const cone = (r, h, y, c, seg = 8) => { const g = new THREE.ConeGeometry(r, h, seg, 1); g.translate(0, y + h / 2, 0); parts.push(colorize(g, c, { jitter: r * 0.25, dark: y + h, snow: snowy })); };
  const blob = (r, x, y, z, c, sy = 1) => { const g = new THREE.IcosahedronGeometry(r, 1); g.scale(1, sy, 1); g.translate(x, y, z); parts.push(colorize(g, c, { jitter: r * 0.35, dark: y + r, snow: snowy })); };
  let r = 0.3;
  switch (kind) {
    case 'pine': trunk(5, 0.2, 0.1, '#4a3726'); for (let k = 0; k < 4; k++) cone(2.1 - k * 0.42, 3.0 - k * 0.3, 2.0 + k * 1.75, '#24421f'); r = 0.3; break;
    case 'spruce': trunk(3, 0.22, 0.12, '#3d2d20'); for (let k = 0; k < 6; k++) cone(1.9 - k * 0.27, 2.6 - k * 0.15, 0.9 + k * 1.45, '#1b3420', 9); r = 0.32; break;
    case 'cedar': trunk(7, 0.28, 0.14, '#4d3424'); for (let k = 0; k < 5; k++) cone(1.6 - k * 0.22, 3.2 - k * 0.3, 3.6 + k * 1.9, '#27482a', 9); r = 0.35; break;
    case 'birch': trunk(7.5, 0.14, 0.07, '#ded9cf'); blob(1.5, 0.2, 6.2, 0, '#6f9038'); blob(1.2, -0.6, 7.3, 0.3, '#7d9a40'); blob(1.1, 0.5, 5.3, -0.5, '#678a34'); r = 0.22; break;
    case 'oak': trunk(3.6, 0.32, 0.2, '#4a3a2a'); blob(2.3, 0, 5.2, 0, '#3f6a2a'); blob(1.8, 1.4, 4.6, 0.6, '#47722e'); blob(1.7, -1.3, 4.8, -0.5, '#3a6227'); blob(1.5, 0.2, 6.4, -0.9, '#4b7630'); r = 0.4; break;
    case 'acacia': { trunk(3.2, 0.22, 0.12, '#4b3826'); const b = new THREE.CylinderGeometry(0.06, 0.1, 1.8, 5); b.rotateZ(0.7); b.translate(0.6, 3.4, 0); parts.push(colorize(b, '#4b3826')); blob(3.6, 0.3, 4.4, 0, '#5d6b2c', 0.28); blob(2.4, -1.6, 4.0, 1.0, '#66752f', 0.3); r = 0.3; break; }
    case 'olive': trunk(1.7, 0.3, 0.18, '#5b4b3a'); blob(1.4, 0, 2.6, 0, '#6d7a4a'); blob(1.1, 0.9, 2.2, 0.4, '#77845a'); blob(1.0, -0.8, 2.4, -0.3, '#66734a'); r = 0.35; break;
    case 'eucalyptus': trunk(9, 0.26, 0.12, '#c4b49a'); blob(1.8, 0.4, 8.6, 0, '#5f7a4a', 1.5); blob(1.4, -0.9, 7.2, 0.5, '#6a8352', 1.4); blob(1.3, 0.8, 10.2, -0.4, '#58714a', 1.3); r = 0.3; break;
    case 'bush': blob(1.0, 0, 0.6, 0, '#4a5a2a', 0.8); blob(0.8, 0.8, 0.5, 0.3, '#55652f', 0.8); blob(0.7, -0.6, 0.45, -0.4, '#43532a', 0.8); r = 0; break;
  }
  return { geo: mergeGeometries(parts), r };
}

function rockGeo(loc, variant = 0) {
  // pic: the old faceted boulder, for 2D mode's flat pictures
  const pic = colorize(new THREE.IcosahedronGeometry(1, 1), loc.col.rock, { jitter: 0.45, snow: loc.surface === 'snow' });
  // geo: a rounded boulder, lumpy, flat underneath, weathered darker low down and mossy or snowy on top
  let g = new THREE.IcosahedronGeometry(1, 2); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-3);
  const p = g.attributes.position, n = p.count, base = col(loc.col.rock), top = loc.surface === 'snow' ? col('#f4f7fa') : col(loc.col.g1).multiplyScalar(0.8), t = new THREE.Color();
  // flat faces struck off at odd angles: a boulder is broken rock, with planes and edges, not a ball of dough
  const rr = mulberry32(977 + variant * 131), cuts = [], sx = 1 + (variant % 3) * 0.16, sz = 1 - (variant % 2) * 0.14;
  for (let i = 0; i < 7 + variant; i++) { const u = rr() * 1.5 - 0.5, a = rr() * 6.283, w = Math.sqrt(Math.max(0, 1 - u * u)); cuts.push([w * Math.cos(a), u, w * Math.sin(a), 0.4 + rr() * 0.3]); }
  for (let k = 0; k < n; k++) {
    let x = p.getX(k), y = p.getY(k), z = p.getZ(k);
    const o = variant * 3.7, f = 0.84 + hash3(Math.round(x * 2.1 + o), Math.round(y * 2.1), Math.round(z * 2.1)) * 0.22 + hash3(x + o, y, z) * 0.1;
    x *= f; y *= f; z *= f;
    for (const c of cuts) { const d = x * c[0] + y * c[1] + z * c[2] - c[3]; if (d > 0) { x -= c[0] * d * 0.94; y -= c[1] * d * 0.94; z -= c[2] * d * 0.94; } }
    x *= sx; z *= sz; if (y < -0.35) y = -0.35 + (y + 0.35) * 0.3;
    p.setXYZ(k, x, y, z);
  }
  // Normals that keep the edges: each corner is smoothed only with the neighbouring faces that lie nearly in its own plane,
  // so a struck face shades flat and the edge between two faces stays sharp.
  const ix = g.index.array, nf = ix.length / 3, fn = new Float32Array(nf * 3), byV = Array.from({ length: n }, () => []);
  const A = new THREE.Vector3(), Bv = new THREE.Vector3(), Cv = new THREE.Vector3();
  for (let f = 0; f < nf; f++) {
    A.fromBufferAttribute(p, ix[f * 3]); Bv.fromBufferAttribute(p, ix[f * 3 + 1]); Cv.fromBufferAttribute(p, ix[f * 3 + 2]);
    Bv.sub(A); Cv.sub(A); Bv.cross(Cv).normalize(); fn[f * 3] = Bv.x; fn[f * 3 + 1] = Bv.y; fn[f * 3 + 2] = Bv.z;
    for (let e = 0; e < 3; e++) byV[ix[f * 3 + e]].push(f);
  }
  const P2 = new Float32Array(nf * 9), N2 = new Float32Array(nf * 9), C2 = new Float32Array(nf * 9);
  for (let f = 0; f < nf; f++) for (let e = 0; e < 3; e++) {
    const v = ix[f * 3 + e], o = (f * 3 + e) * 3; let nx = 0, ny = 0, nz = 0;
    for (const h of byV[v]) if (fn[h * 3] * fn[f * 3] + fn[h * 3 + 1] * fn[f * 3 + 1] + fn[h * 3 + 2] * fn[f * 3 + 2] > 0.8) { nx += fn[h * 3]; ny += fn[h * 3 + 1]; nz += fn[h * 3 + 2]; }
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    P2[o] = p.getX(v); P2[o + 1] = p.getY(v); P2[o + 2] = p.getZ(v); N2[o] = nx; N2[o + 1] = ny; N2[o + 2] = nz;
    t.copy(base).multiplyScalar(0.72 + 0.34 * clamp(p.getY(v) * 0.5 + 0.5, 0, 1) + hash3(p.getX(v), p.getY(v), p.getZ(v)) * 0.12);
    const up = clamp((ny - 0.55) / 0.35, 0, 1); if (up > 0) t.lerp(top, up * (loc.surface === 'snow' ? 0.9 : 0.5));
    C2[o] = t.r; C2[o + 1] = t.g; C2[o + 2] = t.b;
  }
  const g2 = new THREE.BufferGeometry();
  g2.setAttribute('position', new THREE.BufferAttribute(P2, 3)); g2.setAttribute('normal', new THREE.BufferAttribute(N2, 3)); g2.setAttribute('color', new THREE.BufferAttribute(C2, 3));
  g.dispose();
  return { geo: g2, pic, r: 0 };
}
