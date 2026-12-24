// The paper look: shared material, grain texture, and shape geometry.
// unitTris/shapeTris must match tools/paperlib.py.
import * as THREE from 'three';

export const PALETTE = [
  '#e8483f', '#f58a2e', '#f9d13c', '#9ccc45', '#3f9e5a', '#2fb5a8', '#68c3ef', '#3d6fd1',
  '#33407a', '#8a5cc7', '#f58bb4', '#d6456f', '#8c5a3b', '#d9b07c', '#f6c9a0', '#a86b45',
  '#f7f4ec', '#f2e4c4', '#a9adb5', '#5d616b', '#2b2a30', '#e3ad2f', '#cfeaf7', '#bfe8cf',
];

export function rng(seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

function grainTexture(bump) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const r = rng(bump ? 7 : 3);
  g.fillStyle = bump ? '#808080' : '#fbfbfb';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) { // paper fibres
    const x = r() * 256, y = r() * 256, a = r() * Math.PI, len = 2 + r() * 7;
    const v = bump ? Math.floor(80 + r() * 100) : Math.floor(225 + r() * 30);
    g.strokeStyle = `rgba(${v},${v},${v},${bump ? 0.55 : 0.5})`;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke();
  }
  if (bump) { // soft creases
    for (let i = 0; i < 7; i++) {
      g.strokeStyle = i % 2 ? 'rgba(200,200,200,0.5)' : 'rgba(60,60,60,0.45)';
      g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(r() * 256, 0); g.lineTo(r() * 256, 256); g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (!bump) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export const wobble = { value: 0 }; // 0 = still; any other number = a new flutter shape

function addWobble(material) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWobble = wobble;
    shader.vertexShader = 'uniform float uWobble;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       if (uWobble > 0.0) transformed += 0.009 * sin(position.yzx * 23.0 + position.zxy * 11.0 + uWobble * 17.0);`);
  };
  return material;
}

let shared = null;
export function materials() {
  if (shared) return shared;
  const map = grainTexture(false), bumpMap = grainTexture(true);
  shared = {
    paper: addWobble(new THREE.MeshStandardMaterial({
      vertexColors: true, map, bumpMap, bumpScale: 1.6, roughness: 0.95, metalness: 0, flatShading: true,
    })),
    brick: addWobble(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0, flatShading: true })),
    ghost: new THREE.MeshBasicMaterial({ color: 0x4466ff, transparent: true, opacity: 0.22, depthWrite: false }),
    line: new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22 }),
  };
  return shared;
}

// ---------- unit shapes (Y up, counter-clockwise from outside) ----------
function quad(out, a, b, c, d) { out.push([a, b, c], [a, c, d]); }

export function unitTris(kind, opt = {}) {
  let out = [];
  if (kind === 'box') {
    const t = opt.t ?? 1;
    const b = [[-.5, -.5, -.5], [.5, -.5, -.5], [.5, -.5, .5], [-.5, -.5, .5]];
    const u = b.map(([x, , z]) => [x * t, .5, z * t]);
    quad(out, b[0], b[1], b[2], b[3]);
    quad(out, u[3], u[2], u[1], u[0]);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(out, b[j], b[i], u[i], u[j]); }
  } else if (kind === 'prism') {
    const n = opt.n ?? 6, t = opt.t ?? 1;
    const off = n === 4 ? Math.PI / 4 : 0, rad = 0.5 * (n === 4 ? Math.SQRT2 : 1);
    const ring = (i, y, k) => {
      const a = off + Math.PI * 2 * i / n;
      return [Math.sin(a) * rad * k, y, Math.cos(a) * rad * k];
    };
    for (let i = 0; i < n; i++) {
      const a = ring(i, -.5, 1), b = ring(i + 1, -.5, 1);
      out.push([[0, -.5, 0], b, a]);
      if (t === 0) out.push([a, b, [0, .5, 0]]);
      else {
        const c = ring(i + 1, .5, t), d = ring(i, .5, t);
        quad(out, a, b, c, d);
        out.push([[0, .5, 0], d, c]);
      }
    }
  } else if (kind === 'gem') {
    const p = (1 + Math.sqrt(5)) / 2;
    const v = [[-1, p, 0], [1, p, 0], [-1, -p, 0], [1, -p, 0], [0, -1, p], [0, 1, p],
      [0, -1, -p], [0, 1, -p], [p, 0, -1], [p, 0, 1], [-p, 0, -1], [-p, 0, 1]];
    const f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4],
      [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8],
      [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    const norm = (q) => { const l = Math.hypot(...q); return q.map((c) => 0.5 * c / l); };
    const mid = (a, b) => norm([0, 1, 2].map((i) => (a[i] + b[i]) / 2));
    out = f.map((face) => face.map((i) => norm(v[i])));
    for (let d = 0; d < (opt.d ?? 0); d++) {
      out = out.flatMap(([a, b, c]) => {
        const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
        return [[a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]];
      });
    }
  } else if (kind === 'stud') { // the bump on a toy brick (no hidden underside)
    for (let i = 0; i < 6; i++) {
      const at = (k, y) => [Math.sin(k * Math.PI / 3) * 0.5, y, Math.cos(k * Math.PI / 3) * 0.5];
      quad(out, at(i, -.5), at(i + 1, -.5), at(i + 1, .5), at(i, .5));
      out.push([[0, .5, 0], at(i, .5), at(i + 1, .5)]);
    }
  } else if (kind === 'tri') {
    const f = [[-.5, -.5, .5], [.5, -.5, .5], [0, .5, .5]];
    const k = f.map(([x, y]) => [x, y, -.5]);
    out.push(f, [k[1], k[0], k[2]]);
    for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; quad(out, f[j], f[i], k[i], k[j]); }
  }
  return out;
}

export function shapeTris(shape) {
  const [kind, color, centre, size, rot, opt] = shape;
  const e = new THREE.Euler(...rot.map(THREE.MathUtils.degToRad), 'XYZ');
  const v = new THREE.Vector3();
  const tris = unitTris(kind, opt).map((tri) => tri.map((p) => {
    v.set(p[0] * size[0], p[1] * size[1], p[2] * size[2]).applyEuler(e);
    return [v.x + centre[0], v.y + centre[1], v.z + centre[2]];
  }));
  return { color, tris };
}

// positions/colors are flat arrays, 9 numbers per triangle.
export function geometry(positions, colors) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  finish(g);
  return g;
}

// Normals plus box-projected UVs so the grain sits right on every face.
export function finish(g) {
  g.computeVertexNormals();
  const p = g.attributes.position.array, n = g.attributes.normal.array;
  const uv = new Float32Array(p.length / 3 * 2);
  for (let i = 0; i < p.length / 3; i++) {
    const ax = Math.abs(n[i * 3]), ay = Math.abs(n[i * 3 + 1]), az = Math.abs(n[i * 3 + 2]);
    const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2];
    const [u, v] = ax >= ay && ax >= az ? [z, y] : ay >= az ? [x, z] : [x, y];
    uv[i * 2] = u * 0.7; uv[i * 2 + 1] = v * 0.7;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.computeBoundingSphere();
  g.computeBoundingBox();
  return g;
}

export function shapesGeometry(shapes, seed = 1) {
  const pos = [], col = [], r = rng(seed), c = new THREE.Color();
  for (const s of shapes) {
    const { color, tris } = shapeTris(s);
    for (const tri of tris) {
      const k = 0.92 + r() * 0.13; // facet-to-facet shade so folds read
      c.set(color);
      for (const p of tri) { pos.push(...p); col.push(c.r * k, c.g * k, c.b * k); }
    }
  }
  return geometry(pos, col);
}

// Split every triangle in four until edges are short enough to bend.
export function subdivide(src, maxEdge = 0.22, maxTris = 2400) {
  let pos = Array.from(src.attributes.position.array), col = Array.from(src.attributes.color.array);
  for (let pass = 0; pass < 4; pass++) {
    if (pos.length / 9 * 4 > maxTris) break;
    let long = false;
    for (let t = 0; t < pos.length && !long; t += 9) {
      for (let e = 0; e < 3; e++) {
        const a = t + e * 3, b = t + ((e + 1) % 3) * 3;
        if (Math.hypot(pos[a] - pos[b], pos[a + 1] - pos[b + 1], pos[a + 2] - pos[b + 2]) > maxEdge) long = true;
      }
    }
    if (!long) break;
    const np = [], nc = [];
    for (let t = 0; t < pos.length; t += 9) {
      const v = [0, 3, 6].map((o) => pos.slice(t + o, t + o + 3));
      const m = [0, 1, 2].map((i) => v[i].map((x, k) => (x + v[(i + 1) % 3][k]) / 2));
      for (const tri of [[v[0], m[0], m[2]], [m[0], v[1], m[1]], [m[2], m[1], v[2]], [m[0], m[1], m[2]]]) {
        for (const p of tri) { np.push(...p); nc.push(col[t], col[t + 1], col[t + 2]); }
      }
    }
    pos = np; col = nc;
  }
  return geometry(pos, col);
}
