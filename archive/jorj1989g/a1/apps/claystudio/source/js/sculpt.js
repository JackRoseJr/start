// Finger sculpting: Push, Pull, Smooth, Pinch, Flatten, with optional mirror (across x = 0).
import { THREE, mergeVertices } from './three-loader.js';

export const BRUSHES = [
  { id: 'push', icon: '👇', word: 'Push' },
  { id: 'pull', icon: '👆', word: 'Pull' },
  { id: 'smooth', icon: '🧽', word: 'Smooth' },
  { id: 'pinch', icon: '🤏', word: 'Pinch' },
  { id: 'flatten', icon: '🫓', word: 'Flatten' },
];

/** Give the mesh its own welded geometry before the first stroke. */
export function ownGeometry(mesh) {
  if (mesh.userData.sculpted && !mesh.geometry.userData.shared) return;
  let g = mesh.geometry.clone();
  if (!g.index) { g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4); }
  g.userData = {};
  g.computeVertexNormals();
  mesh.geometry = g;
  mesh.userData.sculpted = true;
}

function neighbours(g) {
  if (g.userData.nb) return g.userData.nb;
  const n = g.attributes.position.count;
  if (!g.index) return (g.userData.nb = Array.from({ length: n }, () => []));
  const idx = g.index.array, sets = Array.from({ length: n }, () => new Set());
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i], b = idx[i + 1], c = idx[i + 2];
    sets[a].add(b); sets[a].add(c); sets[b].add(a); sets[b].add(c); sets[c].add(a); sets[c].add(b);
  }
  g.userData.nb = sets.map((s) => [...s]);
  return g.userData.nb;
}

const inv = new THREE.Matrix4(), lp = new THREE.Vector3(), ln = new THREE.Vector3(), v = new THREE.Vector3(), tmp = new THREE.Vector3();
const nm = new THREE.Matrix3();

/**
 * One brush dab in world space on every mesh in `meshes` that the brush touches.
 * radius is in world units; strength ~0..1. opts.yOnly keeps vertices moving up/down (ground).
 */
export function dab(meshes, brush, pointW, normalW, radius, strength, opts = {}) {
  let changed = false;
  for (const mesh of meshes) {
    const g = mesh.geometry;
    if (!g.boundingSphere) g.computeBoundingSphere();
    const bs = g.boundingSphere.clone().applyMatrix4(mesh.matrixWorld);
    if (bs.center.distanceTo(pointW) > bs.radius + radius) continue;
    if (!opts.noOwn) ownGeometry(mesh);
    const geo = mesh.geometry;
    inv.copy(mesh.matrixWorld).invert();
    lp.copy(pointW).applyMatrix4(inv);
    nm.getNormalMatrix(inv); ln.copy(normalW).applyMatrix3(nm).normalize();
    const sc = mesh.matrixWorld.getMaxScaleOnAxis() || 1;
    const R = radius / sc, R2 = R * R, amt = strength * R * 0.35;
    const p = geo.attributes.position, a = p.array;
    const nb = brush === 'smooth' ? neighbours(geo) : null;
    const hit = [];
    for (let i = 0; i < p.count; i++) {
      const dx = a[i * 3] - lp.x, dy = a[i * 3 + 1] - lp.y, dz = a[i * 3 + 2] - lp.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 < R2) hit.push(i, 1 - Math.sqrt(d2) / R);
    }
    if (!hit.length) continue;
    changed = true;
    const moves = [];
    for (let h = 0; h < hit.length; h += 2) {
      const i = hit[h], f = hit[h + 1] * hit[h + 1] * (3 - 2 * hit[h + 1]);
      v.fromArray(a, i * 3);
      if (brush === 'push') v.addScaledVector(ln, -amt * f);
      else if (brush === 'pull') v.addScaledVector(ln, amt * f);
      else if (brush === 'pinch') { tmp.copy(lp).sub(v); tmp.addScaledVector(ln, -tmp.dot(ln)); v.addScaledVector(tmp, 0.25 * f * strength); }
      else if (brush === 'flatten') { tmp.copy(v).sub(lp); v.addScaledVector(ln, -tmp.dot(ln) * 0.4 * f * strength); }
      else if (brush === 'smooth') {
        const list = nb[i]; if (!list.length) continue;
        tmp.set(0, 0, 0); for (const j of list) tmp.x += a[j * 3], tmp.y += a[j * 3 + 1], tmp.z += a[j * 3 + 2];
        tmp.multiplyScalar(1 / list.length);
        v.lerp(tmp, 0.6 * f);
      }
      if (opts.yOnly) moves.push(i, a[i * 3], v.y, a[i * 3 + 2]);
      else moves.push(i, v.x, v.y, v.z);
    }
    for (let m = 0; m < moves.length; m += 4) { const i = moves[m]; a[i * 3] = moves[m + 1]; a[i * 3 + 1] = moves[m + 2]; a[i * 3 + 2] = moves[m + 3]; }
    p.needsUpdate = true;
    mesh.userData.dirtyNormals = true;
  }
  return changed;
}

export function finishStroke(meshes) {
  for (const m of meshes) if (m.userData.dirtyNormals) { m.geometry.computeVertexNormals(); m.geometry.computeBoundingSphere(); delete m.userData.dirtyNormals; }
}
export function refreshNormals(meshes) {
  for (const m of meshes) if (m.userData.dirtyNormals) m.geometry.computeVertexNormals();
}
