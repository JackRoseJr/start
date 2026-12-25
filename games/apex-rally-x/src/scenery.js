// Apex Rally scenery: the surface detail of the ground, and the trees.
// Everything here is drawn in code when the game starts, so nothing extra is downloaded: the ground detail atlas
// (grass, soil and rock in one texture, with their relief in another), the foliage atlas (leaf clusters, conifer boughs,
// a whole-conifer silhouette and bark), and each kind of tree as a near model and a far model.
// Produced by Jack Orville Rose Jr
import * as THREE from 'three/webgpu';
import { mulberry32, clamp, lerp, makeCanvas } from './util.js';

// ---------- noise that repeats exactly, so textures tile without seams ----------
export function makePNoise(seed) {
  const r = mulberry32(seed), p = new Uint8Array(512);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0, t = p[i]; p[i] = p[j]; p[j] = t; }
  for (let i = 0; i < 256; i++) p[i + 256] = p[i];
  const g = (h, x, y) => { switch (h & 7) { case 0: return x + y; case 1: return x - y; case 2: return y - x; case 3: return -x - y; case 4: return x * 1.41; case 5: return -x * 1.41; case 6: return y * 1.41; default: return -y * 1.41; } };
  // x, y in lattice cells; px, py: how many cells before it repeats (up to 256)
  return (x, y, px, py = px) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const x0 = ((xi % px) + px) % px, y0 = ((yi % py) + py) % py, x1 = (x0 + 1) % px, y1 = (y0 + 1) % py;
    const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10), v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
    const a = g(p[p[x0] + y0], xf, yf), b = g(p[p[x1] + y0], xf - 1, yf), c = g(p[p[x0] + y1], xf, yf - 1), d = g(p[p[x1] + y1], xf - 1, yf - 1);
    return (a + (b - a) * u + (c + (d - c) * u - (a + (b - a) * u)) * v) * 0.72;
  };
}
// u, v in 0..1; f: cells across the tile at the first octave
function pfbm(n, u, v, f, oct, gain = 0.5) {
  let s = 0, a = 1, t = 0;
  for (let o = 0; o < oct && f <= 256; o++) { s += a * n(u * f, v * f, f); t += a; a *= gain; f *= 2; }
  return s / t;
}

// ---------- ground detail ----------
// detail: R grass, G soil and gravel, B rock, each centred on 0.5 so the shader can multiply two scales of it together;
// A is a slow blotchy value used to break up the edges between layers. relief: RG the slope of grass and soil, BA of rock.
let groundCache = null;
export function groundAtlas(aniso = 4) {
  if (groundCache) return groundCache;
  const W = 512, n = makePNoise(90210), n2 = makePNoise(4477), r = mulberry32(1337);
  const G = new Float32Array(W * W), S = new Float32Array(W * W), R = new Float32Array(W * W), A = new Float32Array(W * W);
  for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
    const u = x / W, v = y / W, k = y * W + x;
    const fine = n(u * 96, v * 96, 96) * 0.6 + n2(u * 200, v * 200, 200) * 0.4;
    // grass: clumps, then blades as short streaks running two ways
    const clump = pfbm(n, u, v, 7, 3), st = n2(u * 46, v * 190, 46, 190) * 0.6 + n(u * 170, v * 52, 170, 52) * 0.4;
    G[k] = 0.8 + clump * 0.3 + fine * 0.2 + st * 0.2;
    // soil: soft lumps and grit; the stones are stamped on below
    S[k] = 0.8 + pfbm(n2, u, v, 9, 3) * 0.26 + fine * 0.16 + n(u * 240, v * 240, 240) * 0.08;
    // rock: ridges, long strata and cracks
    const rd = 1 - Math.abs(pfbm(n, u + 0.31, v + 0.17, 5, 4, 0.55)) * 2.2, cr = Math.abs(n2(u * 11, v * 11, 11) + n(u * 23, v * 23, 23) * 0.4);
    R[k] = 0.62 + rd * 0.3 + n(u * 4, v * 44, 4, 44) * 0.13 + fine * 0.09 - (cr < 0.045 ? (1 - cr / 0.045) * 0.34 : 0);
    A[k] = 0.5 + pfbm(n2, u + 0.6, v + 0.2, 4, 4) * 0.75;
  }
  // stones pressed into the soil
  for (let s = 0; s < 1500; s++) {
    const cx = r() * W, cy = r() * W, rad = 1 + Math.pow(r(), 3) * 7, tone = r() < 0.6 ? 0.3 : -0.22, ax = 0.7 + r() * 0.6;
    for (let yy = Math.floor(cy - rad); yy <= cy + rad; yy++) for (let xx = Math.floor(cx - rad); xx <= cx + rad; xx++) {
      const d = Math.hypot((xx - cx) * ax, (yy - cy) / ax) / rad; if (d > 1) continue;
      const k = ((yy + W) % W) * W + ((xx + W) % W); S[k] += tone * (1 - d * d) * (0.6 + 0.4 * (1 - d));
    }
  }
  const norm = (F) => { let m = 0; for (let k = 0; k < F.length; k++) m += F[k]; m /= F.length; for (let k = 0; k < F.length; k++) F[k] = clamp(F[k] / m * 0.5, 0, 1); };
  norm(G); norm(S); norm(R);
  const det = new Uint8Array(W * W * 4), rel = new Uint8Array(W * W * 4);
  const soft = new Float32Array(W * W); for (let k = 0; k < W * W; k++) soft[k] = G[k] * 0.55 + S[k] * 0.45;
  const slope = (F, x, y, s) => {
    const xl = (x + W - 1) % W, xr = (x + 1) % W, yu = (y + W - 1) % W, yd = (y + 1) % W;
    const dx = (F[y * W + xr] - F[y * W + xl]) * s, dy = (F[yd * W + x] - F[yu * W + x]) * s, l = Math.hypot(dx, dy, 1);
    return [-dx / l, -dy / l];
  };
  for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
    const k = y * W + x, a = slope(soft, x, y, 5), b = slope(R, x, y, 9);
    det[k * 4] = G[k] * 255; det[k * 4 + 1] = S[k] * 255; det[k * 4 + 2] = R[k] * 255; det[k * 4 + 3] = clamp(A[k], 0, 1) * 255;
    rel[k * 4] = (a[0] * 0.5 + 0.5) * 255; rel[k * 4 + 1] = (a[1] * 0.5 + 0.5) * 255; rel[k * 4 + 2] = (b[0] * 0.5 + 0.5) * 255; rel[k * 4 + 3] = (b[1] * 0.5 + 0.5) * 255;
  }
  const mk = (d) => { const t = new THREE.DataTexture(d, W, W, THREE.RGBAFormat, THREE.UnsignedByteType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; t.needsUpdate = true; return t; };
  return (groundCache = { detail: mk(det), relief: mk(rel) });
}

// ---------- foliage atlas ----------
// one 1024 x 1024 picture: leaf cluster | conifer bough / sparse sprigs | whole conifer, bark
const AT = 1024;
export const CELL = {
  leaf: [0, 0, 512, 512], bough: [512, 0, 512, 512], sprig: [0, 512, 512, 512], conifer: [522, 522, 236, 492], bark: [784, 520, 224, 496],
};
let foliageCache = null;
export function foliageAtlas(aniso = 4) {
  if (foliageCache) return foliageCache;
  const cv = makeCanvas(AT, AT), c = cv.getContext('2d'), r = mulberry32(2029);
  // near-white with a little colour of its own: each tree's tint is multiplied over it. warm 0: blue-green needles, 1: yellow-green leaves
  const tone = (l, warm = 0.5) => { const v = clamp(l, 0, 1) * 255; return `rgb(${Math.round(clamp(v * (0.84 + warm * 0.14), 0, 255))},${Math.round(v)},${Math.round(clamp(v * (0.9 - warm * 0.2), 0, 255))})`; };
  const leaf = (x, y, len, wid, ang, l, warm) => {
    c.save(); c.translate(x, y); c.rotate(ang);
    c.fillStyle = tone(l, warm); c.beginPath(); c.moveTo(-len, 0); c.quadraticCurveTo(0, -wid, len, 0); c.quadraticCurveTo(0, wid, -len, 0); c.fill();
    c.strokeStyle = tone(l * 1.18, warm); c.lineWidth = Math.max(0.6, wid * 0.12); c.beginPath(); c.moveTo(-len * 0.9, 0); c.lineTo(len * 0.9, 0); c.stroke();
    c.restore();
  };
  // dense broadleaf cluster: dark leaves deep inside first, bright ones last and on top
  { const [x0, y0, w] = CELL.leaf, cx = x0 + w / 2, cy = y0 + w / 2;
    for (let t = 0; t < 5; t++) { const a = r() * 6.283, l = 60 + r() * 120; c.strokeStyle = tone(0.34); c.lineWidth = 3 + r() * 4; c.beginPath(); c.moveTo(cx, cy); c.quadraticCurveTo(cx + Math.cos(a + 0.4) * l * 0.5, cy + Math.sin(a + 0.4) * l * 0.5, cx + Math.cos(a) * l, cy + Math.sin(a) * l); c.stroke(); }
    for (let k = 0; k < 1500; k++) {
      const d = k / 1500, a = r() * 6.283, rad = 232 * Math.pow(r(), 0.6) * (0.84 + 0.16 * Math.sin(a * 5 + 1)), x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad;
      leaf(x, y, 9 + r() * 8, 5 + r() * 5, r() * 6.283, 0.36 + d * 0.56 + (r() - 0.5) * 0.18 - (y - cy) / 1300, 0.4 + r() * 0.6);
    } }
  // sparse sprigs: twigs with long narrow leaves, a lot of sky between them
  { const [x0, y0, w] = CELL.sprig, cx = x0 + w / 2, cy = y0 + w / 2;
    for (let t = 0; t < 15; t++) {
      const a = t / 15 * 6.283 + r() * 0.5, L = 110 + r() * 110, bend = (r() - 0.5) * 1.1, ex = cx + Math.cos(a) * L, ey = cy + Math.sin(a) * L, mx = cx + Math.cos(a + bend) * L * 0.55, my = cy + Math.sin(a + bend) * L * 0.55;
      c.strokeStyle = tone(0.4); c.lineWidth = 2.5 + r() * 2; c.beginPath(); c.moveTo(cx, cy); c.quadraticCurveTo(mx, my, ex, ey); c.stroke();
      const nl = 16 + (r() * 12 | 0);
      for (let k = 0; k < nl; k++) {
        const u = 0.25 + 0.75 * (k / nl), q = 1 - u, px = q * q * cx + 2 * q * u * mx + u * u * ex, py = q * q * cy + 2 * q * u * my + u * u * ey;
        const la = a + (k % 2 ? 1 : -1) * (0.5 + r() * 0.7), ll = 15 + r() * 15;
        leaf(px + Math.cos(la) * ll, py + Math.sin(la) * ll, ll, 4 + r() * 4, la, 0.52 + r() * 0.45, 0.3 + r() * 0.7);
      }
    } }
  // conifer bough: a branch from the left edge to the right, side twigs thick with needles, shorter towards the tip
  const bough = (bx, by, L, wMax, ang, lum, dense = 1) => {
    c.save(); c.translate(bx, by); c.rotate(ang);
    c.strokeStyle = tone(0.3 * lum); c.lineWidth = Math.max(1.5, L * 0.014); c.beginPath(); c.moveTo(0, 0); c.lineTo(L, 0); c.stroke();
    const steps = Math.round(L / 9 * dense);
    for (let k = 0; k < steps; k++) {
      const u = (k + r()) / steps, x = u * L, tl = wMax * (0.18 + 0.82 * Math.pow(1 - u, 0.8)) * (0.75 + r() * 0.4);
      for (const sd of [-1, 1]) {
        const ta = sd * (0.75 + r() * 0.35), tx = x + Math.cos(ta) * tl, ty = Math.sin(ta) * tl + sd * tl * 0.12;
        const nn = Math.max(4, Math.round(tl / 3.2));
        for (let q = 0; q < nn; q++) {
          const w = (q + r()) / nn, px = x + (tx - x) * w, py = ty * w, na = ta + (r() - 0.5) * 1.9, nl = 5 + r() * 7;
          c.strokeStyle = tone((0.45 + r() * 0.5) * lum, r() * 0.35); c.lineWidth = 1.2 + r() * 1.3;
          c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(na) * nl, py + Math.sin(na) * nl); c.stroke();
        }
      }
    }
    c.restore();
  };
  { const [x0, y0, w] = CELL.bough; bough(x0 + 14, y0 + w / 2, w - 34, 190, 0, 0.82, 1.25); bough(x0 + 14, y0 + w / 2, w - 34, 150, 0, 1.05, 1); }
  // whole conifer, for the middle of a near tree and for the far model
  { const [x0, y0, w, h] = CELL.conifer, cx = x0 + w / 2, tiers = 13;
    c.strokeStyle = tone(0.3); c.lineWidth = 7; c.beginPath(); c.moveTo(cx, y0 + h); c.lineTo(cx, y0 + 30); c.stroke();
    for (let t = tiers - 1; t >= 0; t--) {
      const u = t / (tiers - 1), y = y0 + 12 + (h - 40) * Math.pow(u, 0.92), half = (w / 2 - 8) * (0.1 + 0.9 * Math.pow(u, 0.85));
      for (let k = 0; k < 7; k++) {
        const f = (k / 6) * 2 - 1, len = half * (0.55 + 0.45 * Math.sqrt(1 - f * f * 0.6)) * (0.85 + r() * 0.3);
        c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip();
        bough(cx, y, len, len * 0.42, (f > 0 ? 0 : Math.PI) + (f > 0 ? 1 : -1) * (0.18 + Math.abs(1 - Math.abs(f)) * 0.9) + (r() - 0.5) * 0.2, 0.55 + (1 - Math.abs(f)) * 0.2 + r() * 0.25, 0.8);
        c.restore();
      }
    } }
  const img = c.getImageData(0, 0, AT, AT), d = img.data;
  // where nothing was drawn, carry a mid foliage tone so the edges of leaves don't pick up a dark fringe when the picture is shrunk
  for (let k = 0; k < d.length; k += 4) if (d[k + 3] < 10) { d[k] = 170; d[k + 1] = 182; d[k + 2] = 140; d[k + 3] = 0; }
  // bark: furrows running up the trunk; repeats top to bottom
  { const [x0, y0, w, h] = CELL.bark, n = makePNoise(606);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x / w, v = y / h, fur = Math.abs(n(u * 14, v * 3, 14, 3) + n(u * 31, v * 7, 31, 7) * 0.5);
      const l = clamp(0.6 + fur * 0.55 + n(u * 60, v * 60, 60) * 0.12 - (fur < 0.07 ? 0.2 * (1 - fur / 0.07) : 0), 0.2, 1) * 255, k = ((y0 + y) * AT + x0 + x) * 4;
      d[k] = l; d[k + 1] = l * 0.97; d[k + 2] = l * 0.92; d[k + 3] = 255;
    } }
  const t = new THREE.DataTexture(new Uint8Array(d.buffer), AT, AT, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; t.needsUpdate = true;
  return (foliageCache = t);
}

// ---------- tree models ----------
// A model is plain arrays until it is finished: position, normal, colour, uv and aFx (how much the wind moves it, how leafy it is).
class Builder {
  constructor(seed) { this.p = []; this.n = []; this.c = []; this.uv = []; this.fx = []; this.idx = []; this.r = mulberry32(seed); this.top = 1; }
  v(x, y, z, nx, ny, nz, col, u, v, leaf) {
    const l = Math.hypot(nx, ny, nz) || 1, h = Math.max(y - 1.2, 0);
    this.p.push(x, y, z); this.n.push(nx / l, ny / l, nz / l); this.c.push(col[0], col[1], col[2]); this.uv.push(u, v);
    this.fx.push(h * h * 0.011 * (leaf ? 1.25 : 1), leaf ? 1 : 0);
    return this.p.length / 3 - 1;
  }
  uvOf(cell, s, t) { return [(cell[0] + cell[2] * s) / AT, (cell[1] + cell[3] * t) / AT]; }
  // a flat card: centre, two half-axes, the picture, and a normal for each corner
  card(o, a, b, cell, colF, norF, flip = false) {
    const cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]], id = [];
    for (const [s, t] of cs) {
      const x = o[0] + a[0] * s + b[0] * t, y = o[1] + a[1] * s + b[1] * t, z = o[2] + a[2] * s + b[2] * t, nn = norF(x, y, z), uv = this.uvOf(cell, flip ? 0.5 - s * 0.5 : s * 0.5 + 0.5, 0.5 - t * 0.5);
      id.push(this.v(x, y, z, nn[0], nn[1], nn[2], colF(x, y, z), uv[0], uv[1], true));
    }
    this.idx.push(id[0], id[1], id[2], id[0], id[2], id[3]);
  }
  // far models: when the picture shrinks to a few pixels its cut-out fills in, so the card itself has the outline: a triangle
  // for a conifer (picture point up) and a six-sided card for a clump of leaves
  tri(o, a, b, cell, colF, norF) {
    const cs = [[-1, -1], [1, -1], [0, 1]], id = [];
    for (const [s, t] of cs) {
      const x = o[0] + a[0] * s + b[0] * t, y = o[1] + a[1] * s + b[1] * t, z = o[2] + a[2] * s + b[2] * t, nn = norF(x, y, z), uv = this.uvOf(cell, s * 0.5 + 0.5, 0.5 - t * 0.5);
      id.push(this.v(x, y, z, nn[0], nn[1], nn[2], colF(x, y, z), uv[0], uv[1], true));
    }
    this.idx.push(id[0], id[1], id[2]);
  }
  hex(o, a, b, cell, colF, norF) {
    const id = [];
    for (let k = 0; k < 6; k++) {
      const s = Math.cos(k * 1.0472 + 0.5236), t = Math.sin(k * 1.0472 + 0.5236), x = o[0] + a[0] * s + b[0] * t, y = o[1] + a[1] * s + b[1] * t, z = o[2] + a[2] * s + b[2] * t, nn = norF(x, y, z), uv = this.uvOf(cell, s * 0.5 + 0.5, 0.5 - t * 0.5);
      id.push(this.v(x, y, z, nn[0], nn[1], nn[2], colF(x, y, z), uv[0], uv[1], true));
    }
    this.idx.push(id[0], id[1], id[2], id[0], id[2], id[3], id[0], id[3], id[5], id[3], id[4], id[5]);
  }
  // a tapered, slightly bent tube with bark on it
  tube(pts, sides, col, vScale = 0.28) {
    let prev = null, acc = 0;
    for (let k = 0; k < pts.length; k++) {
      const [x, y, z, rad] = pts[k], ring = [];
      if (k) acc += Math.hypot(x - pts[k - 1][0], y - pts[k - 1][1], z - pts[k - 1][2]);
      for (let s = 0; s <= sides; s++) {
        const a = s / sides * 6.2832, cx = Math.cos(a), cz = Math.sin(a), uv = this.uvOf(CELL.bark, s / sides, (acc * vScale) % 1);
        ring.push(this.v(x + cx * rad, y, z + cz * rad, cx, 0.15, cz, col, uv[0], uv[1], false));
      }
      if (prev) for (let s = 0; s < sides; s++) this.idx.push(prev[s], ring[s], prev[s + 1], prev[s + 1], ring[s], ring[s + 1]);
      prev = ring;
    }
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('aFx', new THREE.Float32BufferAttribute(this.fx, 2)); g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}
const rgb = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
const WHITE = [1.5, 1.55, 1.6];
const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

// Broadleaf: a trunk, a limb to each clump of the crown, and the clump as crossed cards of leaves.
function broadleaf(B, o, far) {
  const r = B.r, bark = rgb(o.bark), leafC = rgb(o.leaf).map(v => v * 1.75), cell = CELL[o.cell || 'leaf'];
  const H = o.trunkH, R = o.trunkR, lean = o.lean || 0;
  if (H > 0) {
    if (far) B.tube([[0, -0.3, 0, R * 1.1], [lean, H, 0, R * 0.6]], 3, bark);
    else B.tube([[0, -0.3, 0, R * 1.45], [lean * 0.1, H * 0.12, 0, R], [lean * 0.55, H * 0.6, lean * 0.2, R * 0.8], [lean, H, 0, R * 0.58]], 6, bark);
  }
  let yMin = 1e9, yMax = -1e9;
  for (const b of o.blobs) { yMin = Math.min(yMin, b[1] - b[4]); yMax = Math.max(yMax, b[1] + b[4]); }
  const mid = [0, (yMin + yMax) / 2, 0];
  for (const b of o.blobs) {
    const [bx, by, bz, rx, ry, rz = rx] = b;
    const colF = (x, y, z) => { const h = clamp((y - yMin) / (yMax - yMin), 0, 1), out = clamp(Math.hypot((x - bx) / rx, (y - by) / ry, (z - bz) / rz), 0, 1.3); let c = leafC.map(v => v * lerp(0.5, 1.08, h) * (0.72 + 0.28 * out)); if (o.snow && h > 0.35) c = mixc(c, WHITE, 0.55 * h); return c; };
    // a rounded normal, as if the crown were one soft shape: this is what makes flat cards read as a volume
    const norF = (x, y, z) => [(x - bx) * 0.6 + (x - mid[0]) * 0.4, (y - by) * 0.6 + (y - mid[1]) * 0.4 + Math.max(rx, ry) * 0.75, (z - bz) * 0.6 + (z - mid[2]) * 0.4];
    if (H > 0 && !far) B.tube([[lean * 0.7, H * 0.7, 0, R * 0.5], [(lean + bx) / 2, (H * 0.7 + by) / 2 + 0.2, bz / 2, R * 0.34], [bx, by, bz, R * 0.14]], 4, bark);
    if (far) {
      // far model: two upright cards and one lying flat, sized to the clump
      const a0 = r() * 3.14;
      for (const a of [a0, a0 + 1.5708]) B.hex([bx, by, bz], [Math.cos(a) * rx * 1.15, 0, Math.sin(a) * rz * 1.15], [0, ry * 1.15, 0], cell, colF, norF);
      B.hex([bx, by + ry * 0.15, bz], [rx * 1.1, 0, 0], [0, 0, rz * 1.1], cell, colF, norF);
      continue;
    }
    const count = Math.max(3, Math.round((o.clusters || 7) * Math.cbrt(rx * ry * rz) / 1.6));
    for (let k = 0; k < count; k++) {
      // spread over the shell of the clump, a little more of them on top
      const th = r() * 6.283, ph = Math.acos(clamp(1 - 1.75 * r(), -1, 1)), q = 0.5 + 0.42 * r();
      const dx = Math.sin(ph) * Math.cos(th), dy = Math.cos(ph), dz = Math.sin(ph) * Math.sin(th);
      const c = [bx + dx * rx * q, by + dy * ry * q, bz + dz * rz * q], s = (o.card || 1.0) * (0.8 + r() * 0.45) * Math.min(1, 0.55 + Math.cbrt(rx * ry * rz) * 0.3);
      // one card across the line of sight from outside, one roughly along it, both tilted a little
      const t1 = [-dz, (r() - 0.5) * 0.5, dx], l1 = Math.hypot(t1[0], t1[1], t1[2]) || 1; t1[0] /= l1; t1[1] /= l1; t1[2] /= l1;
      const up = [dx * -0.3 + (r() - 0.5) * 0.3, 1, dz * -0.3 + (r() - 0.5) * 0.3], l2 = Math.hypot(up[0], up[1], up[2]); up[0] /= l2; up[1] /= l2; up[2] /= l2;
      B.card(c, t1.map(v => v * s), up.map(v => v * s), cell, colF, norF, r() < 0.5);
      const t2 = [dx + (r() - 0.5) * 0.6, (r() - 0.5) * 0.7, dz + (r() - 0.5) * 0.6], l3 = Math.hypot(t2[0], t2[1], t2[2]) || 1;
      const flatUp = r() < 0.4;
      B.card(c, t2.map(v => v / l3 * s), flatUp ? t1.map(v => v * s) : up.map(v => v * s * 0.95), cell, colF, norF, r() < 0.5);
    }
  }
}

// Conifer: a trunk, rings of boughs that shorten towards the top, and a whole-tree picture through the middle for depth.
function conifer(B, o, far) {
  const r = B.r, bark = rgb(o.bark), leafC = rgb(o.leaf).map(v => v * 1.9), H = o.H, y0 = o.clear, R = o.R;
  const colAt = (y, rad, k = 1) => { const h = clamp((y - y0) / (H - y0), 0, 1); let c = leafC.map(v => v * lerp(0.56, 1.05, h) * (0.7 + 0.3 * clamp(rad / R, 0, 1)) * k); if (o.snow) c = mixc(c, WHITE, 0.5 + 0.2 * h); return c; };
  const sil = (a, k) => {
    const ax = [Math.cos(a) * R * 1.04, 0, Math.sin(a) * R * 1.04], hh = (H - y0 * 0.85) / 2;
    B[far ? 'tri' : 'card']([0, y0 * 0.85 + hh, 0], far ? ax.map(v => v * 1.08) : ax, [0, hh, 0], CELL.conifer, (x, y, z) => colAt(y, Math.hypot(x, z), k), (x, y, z) => [x, R * 0.55, z], r() < 0.5);
  };
  if (far) { const a0 = r() * 3.14; for (let k = 0; k < 3; k++) sil(a0 + k * 1.0472, 0.95); return; }
  B.tube([[0, -0.3, 0, o.trunkR * 1.4], [0, H * 0.14, 0, o.trunkR], [0, H * 0.97, 0, o.trunkR * 0.12]], 5, bark);
  const a0 = r() * 3.14; sil(a0, 0.7); sil(a0 + 1.5708, 0.7);
  for (let t = 0; t < o.tiers; t++) {
    const u = t / (o.tiers - 1), y = lerp(y0, H * 0.94, Math.pow(u, 0.92)), L = R * (0.16 + 0.84 * Math.pow(1 - u, o.taper || 0.85)), n = Math.max(3, Math.round(o.per * (0.6 + 0.4 * (1 - u)))), off = r() * 6.283;
    for (let k = 0; k < n; k++) {
      const a = off + k / n * 6.283 + (r() - 0.5) * 0.5, len = L * (0.82 + r() * 0.36), dr = o.droop * (0.7 + r() * 0.6), dx = Math.cos(a), dz = Math.sin(a), roll = (r() - 0.5) * 0.7;
      // along the bough (drooping) and across it (rolled a little so they are not all level)
      const al = [dx * len * 0.5, -dr * len * 0.5, dz * len * 0.5], w = len * 0.42, ac = [-dz * w * Math.cos(roll), w * Math.sin(roll), dx * w * Math.cos(roll)];
      const c = [dx * len * 0.47, y - dr * len * 0.47, dz * len * 0.47];
      B.card(c, al, ac, CELL.bough, (x, yy, z) => colAt(yy + 0.6, Math.hypot(x, z), 1), (x, yy, z) => [x * 0.55, len * 0.8, z * 0.55]);
    }
  }
}

const SPEC = {
  pine: (s) => ({ type: 'b', cell: 'sprig', bark: '#8a5a3c', leaf: s.snow ? '#3f5a3a' : '#3d6632', trunkH: 9.5, trunkR: 0.2, lean: 0.35, clusters: 9, card: 1.25, r: 0.3,
    blobs: [[0.3, 10.4, 0, 2.3, 1.5], [-1.2, 9.1, 0.8, 1.7, 1.2], [1.4, 8.6, -0.7, 1.6, 1.1], [0, 11.6, -0.3, 1.5, 1.0], [-0.4, 7.4, -1.2, 1.2, 0.9]] }),
  spruce: (s) => ({ type: 'c', bark: '#4a382a', leaf: '#2f5a34', H: 12.5, clear: 1.1, R: 2.5, trunkR: 0.2, tiers: 9, per: 6, droop: 0.42, taper: 0.9, r: 0.32 }),
  cedar: (s) => ({ type: 'c', bark: '#6a4630', leaf: '#34632f', H: 17, clear: 4.2, R: 2.1, trunkR: 0.27, tiers: 10, per: 5, droop: 0.22, taper: 0.7, r: 0.36 }),
  birch: (s) => ({ type: 'b', cell: 'leaf', bark: '#e9e5db', leaf: '#74953a', trunkH: 8.2, trunkR: 0.13, lean: 0.25, clusters: 6, card: 0.95, r: 0.22,
    blobs: [[0.2, 8.6, 0, 1.5, 2.2], [-0.7, 10.4, 0.3, 1.1, 1.5], [0.6, 6.6, -0.4, 1.2, 1.4], [0.1, 11.6, 0, 0.8, 1.0]] }),
  oak: (s) => ({ type: 'b', cell: 'leaf', bark: '#4f4234', leaf: '#426c2c', trunkH: 4.4, trunkR: 0.34, lean: 0.2, clusters: 7, card: 1.3, r: 0.42,
    blobs: [[0, 7.2, 0, 2.9, 2.3], [2.2, 6.1, 0.8, 2.1, 1.7], [-2.1, 6.3, -0.6, 2.0, 1.7], [0.3, 8.8, -1.2, 1.9, 1.5], [-0.5, 5.6, 1.9, 1.7, 1.4]] }),
  acacia: (s) => ({ type: 'b', cell: 'sprig', bark: '#5a4530', leaf: '#6a7a34', trunkH: 3.6, trunkR: 0.22, lean: 0.6, clusters: 9, card: 1.35, r: 0.3,
    blobs: [[0.6, 5.0, 0, 3.9, 0.7], [-2.2, 4.6, 1.4, 2.6, 0.6], [2.6, 4.5, -1.5, 2.4, 0.55]] }),
  olive: (s) => ({ type: 'b', cell: 'leaf', bark: '#6a5a48', leaf: '#75845a', trunkH: 1.9, trunkR: 0.3, lean: 0.3, clusters: 6, card: 0.85, r: 0.35,
    blobs: [[0, 3.1, 0, 1.6, 1.2], [1.1, 2.7, 0.5, 1.2, 1.0], [-1.0, 2.9, -0.4, 1.2, 1.0]] }),
  eucalyptus: (s) => ({ type: 'b', cell: 'sprig', bark: '#cbbda4', leaf: '#62804c', trunkH: 10.5, trunkR: 0.25, lean: 0.5, clusters: 7, card: 1.3, r: 0.3,
    blobs: [[0.5, 11.2, 0, 2.0, 2.4], [-1.1, 9.0, 0.6, 1.5, 1.9], [1.0, 13.4, -0.4, 1.5, 1.8], [-0.2, 7.0, -0.9, 1.1, 1.3]] }),
  bush: (s) => ({ type: 'b', cell: 'leaf', bark: '#4a3a2a', leaf: '#4f6230', trunkH: 0, trunkR: 0, clusters: 6, card: 0.8, r: 0,
    blobs: [[0, 0.75, 0, 1.15, 0.85], [0.9, 0.6, 0.3, 0.85, 0.65], [-0.7, 0.55, -0.4, 0.8, 0.6]] }),
  // Apex Rally X: trees for the countries the other rally games brought with them
  palm: (s) => ({ type: 'b', cell: 'sprig', bark: '#8a7458', leaf: '#4f8a3a', trunkH: 8.6, trunkR: 0.2, lean: 0.9, clusters: 9, card: 1.7, r: 0.26,
    blobs: [[0.4, 9.3, 0, 2.7, 0.55], [-1.4, 9.0, 0.9, 1.9, 0.45], [1.6, 8.9, -1.0, 1.9, 0.45], [0.1, 9.9, 0.2, 1.3, 0.5]] }),
  jungle: (s) => ({ type: 'b', cell: 'leaf', bark: '#5a4a38', leaf: '#2f6a2a', trunkH: 9.5, trunkR: 0.42, lean: 0.25, clusters: 9, card: 1.6, r: 0.5,
    blobs: [[0, 13.0, 0, 4.2, 2.4], [3.0, 11.4, 1.0, 2.8, 1.9], [-2.9, 11.8, -0.8, 2.8, 1.9], [0.4, 15.2, -1.4, 2.4, 1.6], [-0.6, 9.6, 2.4, 2.2, 1.5]] }),
  cactus: (s) => ({ type: 'c', bark: '#4f7a3e', leaf: '#5a8a48', H: 5.2, clear: 0.2, R: 0.62, trunkR: 0.34, tiers: 7, per: 4, droop: -0.5, taper: 0.25, r: 0.4 }),
  cypress: (s) => ({ type: 'c', bark: '#5a4636', leaf: '#2c4f2e', H: 11, clear: 0.6, R: 0.95, trunkR: 0.16, tiers: 12, per: 5, droop: -0.75, taper: 0.55, r: 0.3 }),
  heather: (s) => ({ type: 'b', cell: 'sprig', bark: '#4a3a2a', leaf: '#8a5a8a', trunkH: 0, trunkR: 0, clusters: 6, card: 0.7, r: 0,
    blobs: [[0, 0.4, 0, 1.0, 0.5], [0.8, 0.3, 0.3, 0.7, 0.4], [-0.7, 0.32, -0.4, 0.7, 0.4]] }),
  shroom: (s) => ({ type: 'b', cell: 'leaf', bark: '#efe6d8', leaf: '#c8324a', trunkH: 5.2, trunkR: 0.5, lean: 0.15, clusters: 10, card: 1.5, r: 0.55,
    blobs: [[0, 6.2, 0, 3.6, 0.9], [0, 7.0, 0, 2.2, 0.7]] }),
  fae: (s) => ({ type: 'b', cell: 'leaf', bark: '#d8d0e8', leaf: '#c060d0', trunkH: 7.4, trunkR: 0.16, lean: 0.4, clusters: 7, card: 1.1, r: 0.24,
    blobs: [[0.2, 8.4, 0, 1.9, 2.2], [-0.9, 10.0, 0.3, 1.3, 1.5], [0.8, 6.6, -0.4, 1.4, 1.4]] }),
  crystal: (s) => ({ type: 'c', bark: '#8fd8f0', leaf: '#5fe0f0', H: 8.5, clear: 0, R: 1.3, trunkR: 0.3, tiers: 5, per: 4, droop: -0.9, taper: 0.3, r: 0.4 }),
  // undergrowth: only ever drawn near the camera
  shrub: (s) => ({ type: 'b', cell: 'sprig', bark: '#4a3a2a', leaf: '#587233', trunkH: 0, trunkR: 0, clusters: 4, card: 0.62, r: 0, nearOnly: true,
    blobs: [[0, 0.5, 0, 0.75, 0.55], [0.45, 0.38, 0.2, 0.5, 0.4]] }),
};
// what each kind of tree looks like through the year: [tints it may take, how strongly]
const AUTUMN = { birch: ['#e3b12c', '#d9a21f', '#c8b23a'], oak: ['#b8551c', '#c9772a', '#8a4a22', '#a8892e'], olive: null, bush: ['#a8642a', '#8a7a30'], shrub: ['#b06a28', '#9a8a34', '#7a8234'], acacia: ['#a88a3a'], eucalyptus: null, pine: null, spruce: null, cedar: null };
const DECID = new Set(['birch', 'oak', 'bush', 'shrub', 'acacia']);

// -> { near, far, r, tint(rng) }: far is null for undergrowth
export function treeModels(kind, { snowy = false, season = '' } = {}) {
  const f = SPEC[kind] || SPEC.oak, o = f({ snow: snowy });
  o.snow = snowy;
  if (snowy && DECID.has(kind)) { o.cell = 'sprig'; o.leaf = '#8a7a66'; o.clusters = Math.max(3, Math.round((o.clusters || 6) * 0.7)); } // winter: mostly bare twigs under the snow
  const make = (far) => { const B = new Builder(far ? 7 : 3); (o.type === 'c' ? conifer : broadleaf)(B, o, far); return B.geo(); };
  const base = new THREE.Color(o.leaf), au = !snowy && season === 'autumn' ? AUTUMN[kind] : null, spring = !snowy && season === 'spring' && DECID.has(kind);
  const tmp = new THREE.Color();
  return {
    near: make(false), far: o.nearOnly ? null : make(true), r: o.r,
    // a per-tree tint, relative to the model's own leaf colour
    tint(rng, out) {
      const v = 0.82 + rng() * 0.36;
      if (au) { tmp.set(au[(rng() * au.length) | 0]).lerp(base, rng() * 0.35); out[0] = tmp.r / base.r * v; out[1] = tmp.g / base.g * v; out[2] = tmp.b / base.b * v; }
      else if (spring) { out[0] = v * 1.12; out[1] = v * 1.16; out[2] = v * 0.86; }
      else { out[0] = v * (0.94 + rng() * 0.12); out[1] = v; out[2] = v * (0.9 + rng() * 0.2); }
      return out;
    },
  };
}

// ---------- buildings ----------
// Barns, cottages and sheds beside the road. Four small pictures, drawn here: boards, stonework, roofing, and a door and a
// window side by side. They are near white, and each building's own colours are multiplied over them.
let buildCache = null;
export function buildingTextures(aniso = 4) {
  if (buildCache) return buildCache;
  const S = 256, r = mulberry32(5150);
  const make = (draw, repeat = true) => {
    const cv = makeCanvas(S, S), c = cv.getContext('2d'); draw(c);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const g = (l) => { const v = Math.round(clamp(l, 0, 1) * 255); return `rgb(${v},${v},${v})`; };
  const grain = (c, n, a) => { for (let k = 0; k < n; k++) { c.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${a * r()})`; c.fillRect(r() * S, r() * S, 1 + r() * 2, 4 + r() * 26); } };
  const planks = make((c) => {
    for (let x = 0; x < S; x += 16) { c.fillStyle = g(0.72 + r() * 0.24); c.fillRect(x, 0, 16, S); c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(x, 0, 1.5, S); c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(x + 2, 0, 1, S); }
    grain(c, 900, 0.16);
    for (let k = 0; k < 40; k++) { c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(((r() * 16) | 0) * 16 + 7, r() * S, 2, 2); }
  });
  const stone = make((c) => {
    c.fillStyle = g(0.4); c.fillRect(0, 0, S, S);
    for (let row = 0, y = 0; y < S; row++) {
      const h = 22 + ((r() * 3) | 0) * 5, hh = Math.min(h, S - y); let x = -((r() * 40) | 0);
      while (x < S) { const w = 26 + r() * 44; c.fillStyle = g(0.66 + r() * 0.3); c.beginPath(); c.roundRect(x + 2, y + 2, w - 3, hh - 3, 4); c.fill(); x += w; }
      y += h;
    }
    grain(c, 500, 0.1);
  });
  const roof = make((c) => {
    for (let x = 0; x < S; x++) { const s = Math.sin(x / S * Math.PI * 2 * 16); c.fillStyle = g(0.72 + s * 0.2); c.fillRect(x, 0, 1, S); }
    for (let y = 0; y < S; y += 64) { c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(0, y, S, 2); c.fillStyle = 'rgba(255,255,255,0.14)'; c.fillRect(0, y + 2, S, 1); }
    for (let k = 0; k < 60; k++) { c.fillStyle = `rgba(90,50,20,${0.05 + r() * 0.14})`; c.fillRect(r() * S, r() * S, 3 + r() * 10, 20 + r() * 70); }
  });
  // left half: a boarded door. right half: a four-pane window. The window's glass is dark, which is how the shader finds it to light it at night
  const detail = make((c) => {
    c.fillStyle = g(0.82); c.fillRect(0, 0, 128, S); c.fillStyle = g(0.55); c.fillRect(8, 8, 112, S - 8);
    for (let x = 8; x < 120; x += 16) { c.fillStyle = g(0.5 + r() * 0.16); c.fillRect(x, 8, 15, S - 8); }
    c.fillStyle = g(0.34); c.fillRect(8, 70, 112, 8); c.fillRect(8, 190, 112, 8); c.fillStyle = g(0.15); c.fillRect(100, 128, 8, 16);
    c.fillStyle = g(0.92); c.fillRect(128, 0, 128, S);
    for (const [x, y] of [[142, 14], [196, 14], [142, 134], [196, 134]]) { const gr = c.createLinearGradient(x, y, x + 48, y + 108); gr.addColorStop(0, '#39424c'); gr.addColorStop(0.5, '#1b2026'); gr.addColorStop(1, '#2a3038'); c.fillStyle = gr; c.fillRect(x, y, 48, 108); }
  }, false);
  return (buildCache = { planks, stone, roof, detail });
}

// what a rally's buildings are made of: [walls, wall tints, roof tints]
const STYLE = {
  barn: { wall: 'planks', walls: ['#8a2f22', '#7a2a20', '#a89a86', '#5c4a3a'], roofs: ['#8d9196', '#6f7377', '#7a4a34'] },
  stone: { wall: 'stone', walls: ['#cfc6b4', '#b9b0a0', '#e6e0d2'], roofs: ['#9a5238', '#a85e40', '#7d4a36'] },
  white: { wall: 'stone', walls: ['#e9e6dd', '#dfdacd', '#f2efe8'], roofs: ['#4a4d54', '#3c4047', '#5a4a40'] },
  cabin: { wall: 'planks', walls: ['#9a2a20', '#b0342a', '#c9a23a', '#2f5a7a', '#3a6a4a'], roofs: ['#3a3d42', '#55585e'] },
};
// out: { planks: arrays, stone: arrays, roof: arrays, detail: arrays } where arrays = { p: [], n: [], c: [], uv: [] }
// b: { x, y, z, yaw, kind: 'barn' | 'house' | 'shed', style, snow, rnd: () => number }
export function addBuilding(out, b) {
  const r = b.rnd, st = STYLE[b.style] || STYLE.barn, K = { barn: [9, 14, 4.4, 3.4], house: [7, 9.5, 2.9, 2.5], shed: [4, 5.2, 2.3, 1.1] }[b.kind];
  const dm = b.dim, w = dm ? dm[0] : K[0] * (0.9 + r() * 0.2), d = dm ? dm[1] : K[1] * (0.88 + r() * 0.24), wh = dm ? dm[2] : K[2], rh = dm ? dm[3] : K[3], ov = 0.45, base = dm ? dm[4] : -1.6;
  const tint = (list, k = 1) => { const c = new THREE.Color(list[(r() * list.length) | 0]); return [c.r * k, c.g * k, c.b * k]; };
  const wallC = tint(st.walls), roofC = b.snow ? [0.9, 0.93, 0.96] : tint(st.roofs), trim = [0.8, 0.8, 0.78];
  const cy = Math.cos(b.yaw), sy = Math.sin(b.yaw);
  const W = (x, y, z) => [b.x + x * cy + z * sy, b.y + y, b.z - x * sy + z * cy];
  const quad = (A, pts, uvs, col) => {
    const P = pts.map(p => W(p[0], p[1], p[2])), ux = P[1][0] - P[0][0], uy = P[1][1] - P[0][1], uz = P[1][2] - P[0][2], vx = P[2][0] - P[0][0], vy = P[2][1] - P[0][1], vz = P[2][2] - P[0][2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const idx = pts.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2];
    for (const k of idx) { A.p.push(P[k][0], P[k][1], P[k][2]); A.n.push(nx, ny, nz); A.c.push(col[0], col[1], col[2]); A.uv.push(uvs[k][0], uvs[k][1]); }
  };
  const wall = out[st.wall], T = 2.6, hw = w / 2, hd = d / 2, top = wh + rh;
  // four walls, from below the ground (so a slope never shows under them) to the eaves; then the two gable ends
  quad(wall, [[-hw, base, hd], [hw, base, hd], [hw, wh, hd], [-hw, wh, hd]], [[0, base / T], [w / T, base / T], [w / T, wh / T], [0, wh / T]], wallC);
  quad(wall, [[hw, base, -hd], [-hw, base, -hd], [-hw, wh, -hd], [hw, wh, -hd]], [[0, base / T], [w / T, base / T], [w / T, wh / T], [0, wh / T]], wallC);
  quad(wall, [[hw, base, hd], [hw, base, -hd], [hw, wh, -hd], [hw, wh, hd]], [[0, base / T], [d / T, base / T], [d / T, wh / T], [0, wh / T]], wallC);
  quad(wall, [[-hw, base, -hd], [-hw, base, hd], [-hw, wh, hd], [-hw, wh, -hd]], [[0, base / T], [d / T, base / T], [d / T, wh / T], [0, wh / T]], wallC);
  quad(wall, [[-hw, wh, hd], [hw, wh, hd], [0, top, hd]], [[0, wh / T], [w / T, wh / T], [w / 2 / T, top / T]], wallC);
  quad(wall, [[hw, wh, -hd], [-hw, wh, -hd], [0, top, -hd]], [[0, wh / T], [w / T, wh / T], [w / 2 / T, top / T]], wallC);
  // roof: two slopes, past the walls on every side
  const sl = rh / hw, ex = hw + ov, ey = wh - ov * sl, ez = hd + ov, run = Math.hypot(ex, top - ey), RT = 2.2;
  quad(out.roof, [[ex, ey, ez], [ex, ey, -ez], [0, top, -ez], [0, top, ez]], [[0, 0], [2 * ez / RT, 0], [2 * ez / RT, run / RT], [0, run / RT]], roofC);
  quad(out.roof, [[-ex, ey, -ez], [-ex, ey, ez], [0, top, ez], [0, top, -ez]], [[0, 0], [2 * ez / RT, 0], [2 * ez / RT, run / RT], [0, run / RT]], roofC);
  // door and windows, just proud of the wall
  const e = 0.04, D = out.detail;
  const door = (dw, dh) => quad(D, [[-dw / 2, 0, hd + e], [dw / 2, 0, hd + e], [dw / 2, dh, hd + e], [-dw / 2, dh, hd + e]], [[0.02, 0], [0.48, 0], [0.48, 1], [0.02, 1]], b.kind === 'barn' ? wallC.map(v => v * 0.55) : [0.5, 0.42, 0.34]);
  const win = (x, y, z, face, ww = 0.95, hh = 1.15) => { // face: 0 = +z wall, 1 = +x wall, 2 = -x wall
    const pts = face === 0 ? [[x - ww / 2, y, hd + e], [x + ww / 2, y, hd + e], [x + ww / 2, y + hh, hd + e], [x - ww / 2, y + hh, hd + e]]
      : face === 1 ? [[hw + e, y, z + ww / 2], [hw + e, y, z - ww / 2], [hw + e, y + hh, z - ww / 2], [hw + e, y + hh, z + ww / 2]]
      : [[-hw - e, y, z - ww / 2], [-hw - e, y, z + ww / 2], [-hw - e, y + hh, z + ww / 2], [-hw - e, y + hh, z - ww / 2]];
    quad(D, pts, [[0.52, 0], [0.98, 0], [0.98, 1], [0.52, 1]], trim);
  };
  if (b.kind === 'barn') { door(3.2, 3.5); win(0, wh + rh * 0.3, 0, 0, 0.9, 0.9); for (const z of [-d * 0.28, d * 0.28]) { win(0, 1.9, z, 1, 0.8, 0.8); win(0, 1.9, z, 2, 0.8, 0.8); } }
  else if (b.kind === 'house') {
    door(1.0, 2.05); win(-w * 0.3, 1.0, 0, 0); win(w * 0.3, 1.0, 0, 0);
    for (const z of [-d * 0.26, d * 0.26]) { win(0, 1.0, z, 1); win(0, 1.0, z, 2); }
    // chimney
    const cx = w * 0.18, cz = -d * 0.2, c0 = top - Math.abs(cx) * sl - 0.4, c1 = top + 0.7, h = 0.33, cc = wallC.map(v => v * 0.8);
    quad(wall, [[cx - h, c0, cz + h], [cx + h, c0, cz + h], [cx + h, c1, cz + h], [cx - h, c1, cz + h]], [[0, 0], [0.25, 0], [0.25, 0.5], [0, 0.5]], cc);
    quad(wall, [[cx + h, c0, cz - h], [cx - h, c0, cz - h], [cx - h, c1, cz - h], [cx + h, c1, cz - h]], [[0, 0], [0.25, 0], [0.25, 0.5], [0, 0.5]], cc);
    quad(wall, [[cx + h, c0, cz + h], [cx + h, c0, cz - h], [cx + h, c1, cz - h], [cx + h, c1, cz + h]], [[0, 0], [0.25, 0], [0.25, 0.5], [0, 0.5]], cc);
    quad(wall, [[cx - h, c0, cz - h], [cx - h, c0, cz + h], [cx - h, c1, cz + h], [cx - h, c1, cz - h]], [[0, 0], [0.25, 0], [0.25, 0.5], [0, 0.5]], cc);
  } else door(1.1, 1.95);
  return { w, d, h: top };
}
