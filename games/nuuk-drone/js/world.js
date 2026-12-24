// OpenStreetMap features draped on the terrain: roads, runway, buildings,
// street lights, plus icebergs (placed procedurally) and collision helpers.
import * as THREE from 'three';
import { T, U, GLSL_COMMON, heightAt } from './terrain.js';

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

function patchCommon(s, extraVert = '', extraFragHead = '') {
  Object.assign(s.uniforms, U);
  s.vertexShader = s.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vWP;\n' + extraVert)
    .replace('#include <project_vertex>', '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
  s.fragmentShader = s.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vWP;\n' + GLSL_COMMON + extraFragHead)
    .replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\nreflectedLight.directDiffuse *= tSh; reflectedLight.directSpecular *= tSh;');
}

// ---------------- roads ----------------
export function buildRoads(world) {
  const pos = [], ar = [], ac = [], idx = [];
  const W = world.roadW;
  for (const [cls, flat] of world.roads) {
    const n = flat.length / 2;
    if (n < 2) continue;
    const w = W[cls] / 2;
    let along = 0;
    const base = pos.length / 3;
    for (let i = 0; i < n; i++) {
      const x = flat[2 * i], z = flat[2 * i + 1];
      const i0 = Math.max(i - 1, 0), i1 = Math.min(i + 1, n - 1);
      let tx = flat[2 * i1] - flat[2 * i0], tz = flat[2 * i1 + 1] - flat[2 * i0 + 1];
      const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
      if (i > 0) along += Math.hypot(x - flat[2 * i - 2], z - flat[2 * i - 1]);
      const nx = -tz, nz = tx;
      for (const sgn of [-1, 1]) {
        const px = x + nx * w * sgn, pz = z + nz * w * sgn;
        pos.push(px, heightAt(px, pz) + 0.18 + (cls < 4 ? 0.05 : 0), pz);
        ar.push(sgn, along); ac.push(cls);
      }
      if (i < n - 1) { const a = base + 2 * i; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aR', new THREE.Float32BufferAttribute(ar, 2));
  g.setAttribute('aC', new THREE.Float32BufferAttribute(ac, 1));
  g.setIndex(idx.length > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));
  fixWinding(g);
  g.computeBoundingSphere();
  const m = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
  m.onBeforeCompile = (s) => {
    patchCommon(s, 'attribute vec2 aR; attribute float aC; varying vec2 vR; varying float vC;', 'varying vec2 vR; varying float vC;');
    s.vertexShader = s.vertexShader
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvR = aR; vC = aC;');
    s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', /* glsl */`
      float tSh = sunShadow(vWP);
      {
      float c = floor(vC + 0.5);
      float winter = 1.0 - smoothstep(-60.0, 150.0, uSnowLine);
      bool major = c < 4.5;          // secondary .. living_street
      bool foot = c > 8.5;           // footway, path, cycleway, steps
      float a = abs(vR.x);
      vec3 asph = vec3(0.13, 0.13, 0.135) + 0.03 * vnoise(vWP.xz * 3.0);
      vec3 grav = vec3(0.42, 0.39, 0.34) * (0.85 + 0.3 * vnoise(vWP.xz * 2.0));
      vec3 summer = (c > 6.5) ? grav : asph;
      if (major && c < 1.5 && a < 0.03 && fract(vR.y / 9.0) < 0.5) summer = vec3(0.75, 0.74, 0.7);
      // winter: ploughed, packed snow with darker wheel tracks; paths stay snowy
      float track = smoothstep(0.12, 0.0, abs(a - 0.45)) * (major ? 1.0 : 0.5);
      vec3 packed = mix(vec3(0.70, 0.70, 0.71), vec3(0.42, 0.41, 0.40), track * 0.8);
      packed = mix(packed, vec3(0.86, 0.88, 0.9), foot ? 0.75 : smoothstep(0.75, 1.0, a) * 0.8);
      diffuseColor.rgb = mix(summer, packed, winter);
      diffuseColor.a = 1.0;
      }
    `).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = 0.85;');
  };
  m.customProgramCacheKey = () => 'roads';
  const mesh = new THREE.Mesh(g, m);
  mesh.receiveShadow = true;
  return mesh;
}

// make every triangle face up
function fixWinding(g) {
  const p = g.attributes.position.array, ix = g.index.array;
  for (let i = 0; i < ix.length; i += 3) {
    const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3;
    const ux = p[b] - p[a], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vz = p[c + 2] - p[a + 2];
    if (uz * vx - ux * vz < 0) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
  }
}

// ---------------- runway / taxiways ----------------
export function buildAirfield(world) {
  const group = new THREE.Group();
  let runway = null;
  for (const a of world.aero) {
    if (a.k !== 'runway' && a.k !== 'taxiway') continue;
    const flat = a.pts, n = flat.length / 2;
    let len = 0; for (let i = 1; i < n; i++) len += Math.hypot(flat[2 * i] - flat[2 * i - 2], flat[2 * i + 1] - flat[2 * i - 1]);
    const isR = a.k === 'runway';
    const w = isR ? (len > 1500 ? 45 : 30) : 18;
    const pos = [], ar = [], idx = [];
    let along = 0;
    for (let i = 0; i < n; i++) {
      const x = flat[2 * i], z = flat[2 * i + 1];
      const i0 = Math.max(i - 1, 0), i1 = Math.min(i + 1, n - 1);
      let tx = flat[2 * i1] - flat[2 * i0], tz = flat[2 * i1 + 1] - flat[2 * i0 + 1];
      const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
      if (i > 0) along += Math.hypot(x - flat[2 * i - 2], z - flat[2 * i - 1]);
      for (const sgn of [-1, 1]) {
        const px = x - tz * w / 2 * sgn, pz = z + tx * w / 2 * sgn;
        pos.push(px, heightAt(px, pz) + (isR ? 0.32 : 0.28), pz); ar.push(sgn, along);
      }
      if (i < n - 1) { const b = 2 * i; idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aR', new THREE.Float32BufferAttribute(ar, 2));
    g.setIndex(idx); fixWinding(g); g.computeBoundingSphere();
    const m = new THREE.MeshStandardMaterial({ roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
    m.onBeforeCompile = (s) => {
      s.uniforms.uLen = { value: len }; s.uniforms.uRw = { value: isR ? 1 : 0 }; s.uniforms.uW = { value: w };
      patchCommon(s, 'attribute vec2 aR; varying vec2 vR;', 'varying vec2 vR; uniform float uLen, uRw, uW;');
      s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvR = aR;');
      s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', /* glsl */`
        float tSh = sunShadow(vWP);
        {
        float xm = vR.x * uW * 0.5;          // metres from centreline
        float d0 = vR.y, d1 = uLen - vR.y;   // metres from each end
        vec3 c = vec3(0.12, 0.12, 0.125) + 0.025 * vnoise(vWP.xz * 2.5);
        float paint = 0.0;
        if (uRw > 0.5) {
          float dend = min(d0, d1);
          paint += step(abs(xm), 0.45) * step(fract(d0 / 50.0), 0.6) * step(60.0, dend);       // centreline dashes
          paint += step(uW * 0.5 - 1.4, abs(xm)) * step(abs(xm), uW * 0.5 - 0.5);              // edge lines
          float key = step(6.0, dend) * step(dend, 36.0) * step(abs(xm), uW * 0.5 - 3.0) * step(0.45, fract(abs(xm) / 3.6)); // threshold bars
          paint += key;
          paint += step(150.0, dend) * step(dend, 195.0) * step(5.0, abs(xm)) * step(abs(xm), 9.5);  // aiming points
          paint = min(paint, 1.0);
          c = mix(c, vec3(0.86, 0.86, 0.84), paint);
        } else {
          paint = step(abs(xm), 0.25);
          c = mix(c, vec3(0.82, 0.62, 0.12), paint);
        }
        float winter = 1.0 - smoothstep(-60.0, 150.0, uSnowLine);
        // cleared in winter, but a light dusting and snow banks at the edges
        c = mix(c, vec3(0.85, 0.87, 0.9), winter * (0.12 * vnoise(vWP.xz * 0.7) + smoothstep(0.82, 1.0, abs(vR.x)) * 0.9));
        diffuseColor.rgb = c;
        }
      `).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = 0.75;');
    };
    m.customProgramCacheKey = () => 'aero' + (isR ? 'R' : 'T');
    const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true;
    group.add(mesh);
    if (isR && (!runway || len > runway.len)) {
      runway = { len, x0: flat[0], z0: flat[1], x1: flat[flat.length - 2], z1: flat[flat.length - 1], ref: a.ref };
    }
  }
  return { group, runway };
}

// ---------------- buildings ----------------
const PAL = {
  0: ['#d9d4c9', '#c4cdd1', '#a9bcc6', '#c9b99c', '#e3ded3', '#b5544a', '#5c7f95'],    // apartments
  1: ['#b3322a', '#1f4e79', '#d9a521', '#3d6e4a', '#8a2f2a', '#e8e4da', '#2b2b2b', '#5b88a8', '#c8642a'], // houses
  2: ['#9c3a2c', '#2d5a7b', '#c99b2e', '#4b6b46', '#6b2f28'],                          // cabins
  3: ['#8f8f8c', '#6f7a80', '#a7a39a', '#5d6a63'],                                     // industrial
  4: ['#cfc9bf', '#8c3b32', '#3e5a6b', '#b8b2a6'],                                     // commercial / public
  5: ['#a52a1e'], 6: ['#7d7f80', '#9a968e'], 7: ['#c9c3b8', '#b3322a', '#2f5f80', '#d4a52a', '#8b8f8c'],
};

export function buildBuildings(world) {
  const P = [], N = [], C = [], A = [];
  const col = new THREE.Color();
  const rand = rng(7);
  const coll = [];
  const tri = (a, b, c, out, cc, aw) => {
    // a,b,c: [x,y,z]; flip so the normal points along `out`
    let ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    if (nx * out[0] + ny * out[1] + nz * out[2] < 0) { const t = b; b = c; c = t; nx = -nx; ny = -ny; nz = -nz; const t2 = aw[1]; aw = [aw[0], aw[2], t2]; }
    const l = Math.hypot(nx, ny, nz) || 1;
    for (const [p, w] of [[a, aw[0]], [b, aw[1]], [c, aw[2]]]) {
      P.push(p[0], p[1], p[2]); N.push(nx / l, ny / l, nz / l); C.push(cc.r, cc.g, cc.b); A.push(w[0], w[1], w[2], w[3]);
    }
  };
  for (const [t, base, hgt, flat] of world.buildings) {
    const n = flat.length / 2;
    const pts = []; for (let i = 0; i < n; i++) pts.push([flat[2 * i], flat[2 * i + 1]]);
    const pal = PAL[t] || PAL[7];
    col.set(pal[Math.floor(rand() * pal.length)]).convertSRGBToLinear();
    const top = base + hgt;
    let cx = 0, cz = 0; pts.forEach(p => { cx += p[0]; cz += p[1]; }); cx /= n; cz /= n;
    let u = 0;
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[(i + 1) % n];
      const dx = q[0] - p[0], dz = q[1] - p[1], len = Math.hypot(dx, dz);
      const out = [dz, 0, -dx];
      const b0 = [p[0], base, p[1]], b1 = [q[0], base, q[1]], t0 = [p[0], top, p[1]], t1 = [q[0], top, q[1]];
      const vb = 0, vt = hgt;
      const wb0 = [u, vb - (hgt - (top - base)), 0, t], wb1 = [u + len, vb, 0, t], wt0 = [u, vt, 0, t], wt1 = [u + len, vt, 0, t];
      wb0[1] = 0;
      tri(b0, t1, b1, out, col, [wb0, wt1, wb1]);
      tri(b0, t0, t1, out, col, [wb0, wt0, wt1]);
      u += len;
    }
    const roofCol = new THREE.Color(t === 0 || t === 3 || t === 4 ? '#3a3c3e' : '#2a2b2d').convertSRGBToLinear();
    const gable = (t === 1 || t === 2 || t === 7) && n === 4 && hgt < 9;
    if (gable) {
      const e0 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]), e1 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1]);
      const q = e0 >= e1 ? pts : [pts[1], pts[2], pts[3], pts[0]];
      const wS = Math.min(e0, e1), r = Math.min(0.38 * wS, 4.5);
      const m0 = [(q[3][0] + q[0][0]) / 2, top + r, (q[3][1] + q[0][1]) / 2], m1 = [(q[1][0] + q[2][0]) / 2, top + r, (q[1][1] + q[2][1]) / 2];
      const Q = q.map(p => [p[0], top, p[1]]);
      const ra = [0, 0, 1, t];
      const up = (a, b) => { const mx = (a[0] + b[0]) / 2 - cx, mz = (a[2] + b[2]) / 2 - cz; return [mx, 1.5, mz]; };
      tri(Q[0], Q[1], m1, up(Q[0], Q[1]), roofCol, [ra, ra, ra]); tri(Q[0], m1, m0, up(Q[0], Q[1]), roofCol, [ra, ra, ra]);
      tri(Q[2], Q[3], m0, up(Q[2], Q[3]), roofCol, [ra, ra, ra]); tri(Q[2], m0, m1, up(Q[2], Q[3]), roofCol, [ra, ra, ra]);
      const gw = [0, hgt, 0, t];
      tri(Q[1], Q[2], m1, [m1[0] - cx, 0, m1[2] - cz], col, [gw, gw, [0, hgt + r, 0, t]]);
      tri(Q[3], Q[0], m0, [m0[0] - cx, 0, m0[2] - cz], col, [gw, gw, [0, hgt + r, 0, t]]);
      coll.push({ pts, base, top: top + r * 0.6 });
    } else {
      const contour = pts.map(p => new THREE.Vector2(p[0], p[1]));
      let faces;
      try { faces = THREE.ShapeUtils.triangulateShape(contour, []); } catch (e) { faces = []; }
      const ra = [0, 0, 1, t];
      for (const f of faces) tri([pts[f[0]][0], top, pts[f[0]][1]], [pts[f[1]][0], top, pts[f[1]][1]], [pts[f[2]][0], top, pts[f[2]][1]], [0, 1, 0], roofCol, [ra, ra, ra]);
      coll.push({ pts, base, top });
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setAttribute('aW', new THREE.Float32BufferAttribute(A, 4));
  g.computeBoundingSphere();
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0 });
  m.onBeforeCompile = (s) => {
    patchCommon(s, 'attribute vec4 aW; varying vec4 vW;', 'varying vec4 vW;');
    s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvW = aW;');
    s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', /* glsl */`
      #include <color_fragment>
      float tSh = sunShadow(vWP); vec3 bEm = vec3(0.0); float bRough = 0.82;
      float winter = 1.0 - smoothstep(-60.0, 150.0, uSnowLine);
      float kind = floor(vW.w + 0.5);
      if (vW.z > 0.5) {
        // snow lies on roofs through the winter
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.88, 0.9, 0.93), winter * (0.75 + 0.2 * vnoise(vWP.xz * 0.8)));
      } else {
        float sp = kind < 0.5 ? 3.0 : (kind > 2.5 && kind < 3.5 ? 7.0 : 3.4);
        float fy = (vW.y - 0.9) / 2.9;
        vec2 cell = vec2(floor(vW.x / sp), floor(fy));
        vec2 f = vec2(fract(vW.x / sp), fract(fy));
        float ww = kind < 0.5 ? 0.62 : 0.42;
        float win = step(0.5 - ww * 0.5, f.x) * step(f.x, 0.5 + ww * 0.5) * step(0.18, f.y) * step(f.y, 0.66) * step(0.0, fy);
        if (kind > 5.5 && kind < 6.5) win = 0.0;
        if (win > 0.5) {
          float hh = hash12(cell + floor(vWP.xz / 23.0) * 7.31);
          diffuseColor.rgb = vec3(0.035, 0.045, 0.055);
          bRough = 0.12;
          float lit = step(hh, 0.55) * uNight;
          bEm = vec3(1.0, 0.72, 0.42) * lit * (1.4 + 1.2 * hash12(cell.yx + 3.1));
        }
        // trim at the base where the house meets the ground
        diffuseColor.rgb *= mix(0.55, 1.0, smoothstep(0.0, 0.6, vW.y));
      }
    `).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = bRough;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += bEm;');
  };
  m.customProgramCacheKey = () => 'bld';
  const mesh = new THREE.Mesh(g, m);
  mesh.castShadow = true; mesh.receiveShadow = true;
  return { mesh, coll: buildGrid(coll) };
}

function buildGrid(list) {
  const cell = 60, grid = new Map();
  list.forEach((b, i) => {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const p of b.pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }
    b.bb = [x0, x1, z0, z1];
    for (let gx = Math.floor(x0 / cell); gx <= Math.floor(x1 / cell); gx++)
      for (let gz = Math.floor(z0 / cell); gz <= Math.floor(z1 / cell); gz++) {
        const k = gx * 100000 + gz; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i);
      }
  });
  return { cell, grid, list };
}
function pip(pts, x, z) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[i], b = pts[j];
    if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
// returns roof height if (x,z) is inside a building footprint, else null
export function buildingAt(coll, x, z, pad = 0) {
  const k = Math.floor(x / coll.cell) * 100000 + Math.floor(z / coll.cell);
  const ids = coll.grid.get(k); if (!ids) return null;
  for (const i of ids) {
    const b = coll.list[i];
    if (x < b.bb[0] - pad || x > b.bb[1] + pad || z < b.bb[2] - pad || z > b.bb[3] + pad) continue;
    if (pip(b.pts, x, z) || (pad > 0 && (pip(b.pts, x + pad, z) || pip(b.pts, x - pad, z) || pip(b.pts, x, z + pad) || pip(b.pts, x, z - pad)))) return b.top;
  }
  return null;
}

// ---------------- street lights ----------------
export function buildStreetLights(world) {
  const P = [], H = [];
  const W = world.roadW;
  const keep = new Set([0, 1, 2, 3, 4, 5, 8]);
  for (const [cls, flat] of world.roads) {
    if (!keep.has(cls)) continue;
    let acc = 0, side = 1;
    for (let i = 1; i < flat.length / 2; i++) {
      const x0 = flat[2 * i - 2], z0 = flat[2 * i - 1], x1 = flat[2 * i], z1 = flat[2 * i + 1];
      const L = Math.hypot(x1 - x0, z1 - z0); acc += L;
      if (acc > 34) {
        acc = 0; side = -side;
        const nx = -(z1 - z0) / L, nz = (x1 - x0) / L, o = W[cls] / 2 + 1.2;
        const x = x1 + nx * o * side, z = z1 + nz * o * side;
        P.push(x, heightAt(x, z) + 8, z); H.push(Math.random());
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('aH', new THREE.Float32BufferAttribute(H, 1));
  g.computeBoundingSphere();
  const m = new THREE.ShaderMaterial({
    uniforms: { uNight: U.uNight, uScale: { value: 800 } },
    vertexShader: /* glsl */`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float aH; varying float vA; uniform float uNight, uScale;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = -mv.z;
        gl_PointSize = clamp(uScale * 3.0 / d, 1.5, 40.0);
        vA = uNight * (0.75 + 0.25 * aH) * clamp(1.6 - d / 9000.0, 0.0, 1.0);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: /* glsl */`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying float vA;
      void main(){
        #include <logdepthbuf_fragment>
        vec2 c = gl_PointCoord - 0.5; float r = length(c) * 2.0;
        float a = exp(-r * r * 5.0) * vA;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vec3(1.0, 0.78, 0.5) * a * 2.0, a);
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const pts = new THREE.Points(g, m);
  pts.userData.mat = m;
  return pts;
}

// ---------------- icebergs (approximated: placed procedurally in deep fjord water) ----------------
export function buildIcebergs() {
  const rand = rng(1234);
  const list = [];
  let tries = 0;
  while (list.length < 170 && tries < 40000) {
    tries++;
    const x = (rand() * 2 - 1) * (T.half - 300), z = (rand() * 2 - 1) * (T.half - 300);
    const d = -heightAt(x, z);
    if (d < 30) continue;
    // more ice up-fjord (east), fewer out at the open coast
    if (rand() > 0.15 + 0.85 * Math.max(0, (x + T.half) / T.size) ** 2) continue;
    if (list.some(b => Math.hypot(b.x - x, b.z - z) < b.r + 60)) continue;
    const big = rand() < 0.12;
    const r = big ? 30 + rand() * 50 : 4 + rand() * 18;
    list.push({ x, z, r, h: r * (0.35 + rand() * 0.5), tab: rand() < 0.35, rot: rand() * 6.28 });
  }
  const P = [], N = [], C = [];
  const base = new THREE.IcosahedronGeometry(1, 3);
  const bp = base.attributes.position;
  const v = new THREE.Vector3();
  for (const b of list) {
    const g = base.clone();
    const p = g.attributes.position;
    const sx = 0.7 + rand() * 0.6, sz = 0.7 + rand() * 0.6, ph = rand() * 10;
    for (let i = 0; i < p.count; i++) {
      v.set(bp.getX(i), bp.getY(i), bp.getZ(i));
      const n = 1 + 0.22 * Math.sin(v.x * 3.1 + ph) * Math.cos(v.z * 2.7 + ph) + 0.12 * Math.sin(v.y * 5.3 + v.x * 4.1 + ph);
      let y = v.y;
      if (y > 0) y = b.tab ? Math.min(y * 1.6, 0.55 + 0.05 * Math.sin(v.x * 9.0)) : y * (1.0 + 0.4 * Math.sin(v.x * 2 + ph));
      else y *= 2.4;
      const c = Math.cos(b.rot), s = Math.sin(b.rot);
      const lx = v.x * n * sx * b.r, lz = v.z * n * sz * b.r;
      p.setXYZ(i, b.x + lx * c - lz * s, y * b.h * 1.4, b.z + lx * s + lz * c);
    }
    g.computeVertexNormals();
    const ng = g;
    P.push(...ng.attributes.position.array); N.push(...ng.attributes.normal.array);
    for (let i = 0; i < ng.attributes.position.count; i++) {
      const yy = ng.attributes.position.getY(i);
      const blue = yy < 0 ? 1 : (rand() < 0.08 ? 0.6 : 0);
      C.push(0.82 - 0.35 * blue, 0.9 - 0.12 * blue, 0.96);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.computeBoundingSphere();
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0, emissive: new THREE.Color(0x0a2a3a), emissiveIntensity: 0.35, flatShading: false });
  m.onBeforeCompile = (s) => {
    patchCommon(s);
    s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nfloat tSh = sunShadow(vWP);');
  };
  m.customProgramCacheKey = () => 'ice';
  const mesh = new THREE.Mesh(g, m);
  mesh.castShadow = true; mesh.receiveShadow = true;
  return { mesh, list };
}
