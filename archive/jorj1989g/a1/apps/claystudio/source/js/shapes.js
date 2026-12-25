// Clay primitives: ball, sausage, slab, cone, ring, cyl, smile.
// Geometry is built with the part's offset and rotation baked in, so the
// mesh origin sits at the joint (same as the Blender-built GLBs).
import { THREE, mergeVertices, mergeGeometries } from './three-loader.js';

export const SHAPES = ['ball', 'sausage', 'slab', 'cone', 'ring', 'cyl', 'smile', 'block', 'brick'];
const cache = new Map();
const D2R = Math.PI / 180;

function detail(z) {
  const m = Math.max(z[0], z[1], z[2]);
  return m < 0.12 ? 0.5 : m < 0.35 ? 0.8 : 1;
}

function roundedBox(sx, sy, sz, segs, round = 0.3) {
  const g = new THREE.BoxGeometry(sx, sy, sz, segs, segs, segs);
  const r = Math.min(sx, sy, sz) * round;
  const p = g.attributes.position, v = new THREE.Vector3(), inner = new THREE.Vector3();
  const hx = sx / 2 - r, hy = sy / 2 - r, hz = sz / 2 - r;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    inner.set(THREE.MathUtils.clamp(v.x, -hx, hx), THREE.MathUtils.clamp(v.y, -hy, hy), THREE.MathUtils.clamp(v.z, -hz, hz));
    v.sub(inner);
    if (v.lengthSq() > 1e-9) v.setLength(r);
    v.add(inner);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

function lathe(points, segs) {
  return new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(Math.max(x, 0.0001), y)), segs);
}

function roundedCyl(rad, h, segs) {
  const rr = Math.min(rad * 0.35, h * 0.3), pts = [[0, -h / 2]];
  for (let i = 0; i <= 4; i++) { const a = -Math.PI / 2 + (i / 4) * Math.PI / 2; pts.push([rad - rr + Math.cos(a) * rr, -h / 2 + rr + Math.sin(a) * rr]); }
  for (let i = 0; i <= 4; i++) { const a = (i / 4) * Math.PI / 2; pts.push([rad - rr + Math.cos(a) * rr, h / 2 - rr + Math.sin(a) * rr]); }
  pts.push([0, h / 2]);
  return lathe(pts, segs);
}

function roundedCone(rad, h, segs) {
  const rr = Math.min(rad * 0.3, h * 0.2), pts = [[0, -h / 2]];
  for (let i = 0; i <= 3; i++) { const a = -Math.PI / 2 + (i / 3) * Math.PI / 2; pts.push([rad - rr + Math.cos(a) * rr, -h / 2 + rr + Math.sin(a) * rr]); }
  pts.push([rad * 0.5, 0]); pts.push([rad * 0.12, h / 2 - rad * 0.06]); pts.push([0, h / 2]);
  return lathe(pts, segs);
}

/** A toy brick: a crisp block with round studs on top. */
function brick(z) {
  const parts = [roundedBox(z[0], z[1], z[2], 2, 0.07)];
  let pitch = 0.08;
  while (Math.round(z[0] / pitch) * Math.round(z[2] / pitch) > 40) pitch *= 1.5;
  const nx = Math.max(1, Math.round(z[0] / pitch)), nz = Math.max(1, Math.round(z[2] / pitch));
  const r = Math.min(z[0] / nx, z[2] / nz) * 0.3, h = r * 0.7;
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
    const st = new THREE.CylinderGeometry(r, r, h, 12, 1);
    st.translate(-z[0] / 2 + (i + 0.5) * z[0] / nx, z[1] / 2 + h / 2, -z[2] / 2 + (k + 0.5) * z[2] / nz);
    parts.push(st);
  }
  for (const p of parts) { p.deleteAttribute('uv'); p.deleteAttribute('normal'); }
  const merged = mergeGeometries(parts.map((p) => (p.index ? p.toNonIndexed() : p)), false);
  return merged;
}

/** Build (or reuse) the geometry for a recipe part. */
export function shapeGeometry(rec) {
  const z = rec.z || [0.3, 0.3, 0.3], o = rec.o || [0, 0, 0], r = rec.r || [0, 0, 0];
  const key = [rec.s, ...z, ...o, ...r].join(',');
  let g = cache.get(key);
  if (g) return g;
  const q = detail(z);
  const S = (n) => Math.max(6, Math.round(n * q));
  switch (rec.s) {
    case 'sausage': {
      const rad = Math.min(z[0], z[2]) / 2;
      g = new THREE.CapsuleGeometry(rad, Math.max(z[1] - 2 * rad, 0.001), S(5), S(16));
      g.scale(z[0] / (2 * rad), 1, z[2] / (2 * rad));
      break;
    }
    case 'slab': g = roundedBox(z[0], z[1], z[2], S(5)); break;
    case 'block': g = roundedBox(z[0], z[1], z[2], 2, 0.07); break;
    case 'brick': g = brick(z); break;
    case 'cone': g = roundedCone(0.5, 1, S(18)); g.scale(z[0], z[1], z[2]); break;
    case 'cyl': g = roundedCyl(0.5, 1, S(20)); g.scale(z[0], z[1], z[2]); break;
    case 'ring': case 'smile': {
      const t = z[1] / 2, R = Math.max(z[0] / 2 - t, 0.01);
      g = new THREE.TorusGeometry(R, t, S(10), S(26), rec.s === 'smile' ? Math.PI : Math.PI * 2);
      if (rec.s === 'smile') g.rotateZ(Math.PI); // a smile curves upwards
      g.rotateX(Math.PI / 2);
      g.scale(1, 1, z[2] / z[0]);
      break;
    }
    default: g = new THREE.SphereGeometry(0.5, S(22), S(16)); g.scale(z[0], z[1], z[2]);
  }
  if (r[0] || r[1] || r[2]) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(r[0] * D2R, r[1] * D2R, r[2] * D2R)));
  g.translate(o[0], o[1], o[2]);
  g = (rec.s === 'block' || rec.s === 'brick') ? crisp(g) : weld(g);
  g.userData.shared = true;
  cache.set(key, g);
  return g;
}

/** Crisp plastic edges: flat normals. */
function crisp(g) {
  g.deleteAttribute('uv');
  if (g.index) g = g.toNonIndexed();
  g.deleteAttribute('normal');
  g.computeVertexNormals(); g.computeBoundingSphere();
  return g;
}

/** Merge duplicate seam vertices so sculpting never tears the clay. */
export function weld(g) {
  g.deleteAttribute('uv'); g.deleteAttribute('normal');
  const m = mergeVertices(g, 1e-4);
  m.computeVertexNormals();
  m.computeBoundingSphere();
  return m;
}
