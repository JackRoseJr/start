// Draws 2D items and backgrounds on a canvas, and finds what a finger touched.
import { WIDTH, HEIGHT } from './library.js';

const paths = new WeakMap();

function pathOf(shape) {
  let p = paths.get(shape);
  if (p) return p;
  const [kind, d] = shape;
  p = new Path2D();
  if (kind === 'l') { p.moveTo(d[0], d[1]); p.lineTo(d[2], d[3]); }
  else if (kind === 'c') p.arc(d[0], d[1], d[2], 0, Math.PI * 2);
  else if (kind === 'e') p.ellipse(d[0], d[1], d[2], d[3], 0, 0, Math.PI * 2);
  else if (kind === 'r') p.rect(d[0], d[1], d[2], d[3]);
  else {
    p.moveTo(d[0], d[1]);
    for (let i = 2; i < d.length; i += 2) p.lineTo(d[i], d[i + 1]);
    if (kind === 'p') p.closePath();
  }
  paths.set(shape, p);
  return p;
}

const colour = (c, cfg, over) => (c === 'M' ? over || cfg.color : c === 'A' ? cfg.accent : c === 'S' ? cfg.ink : c);
const FILLED = new Set(['c', 'e', 'r', 'p']);

export const newPose = (x = 450, y = 1020) => ({ x, y, a: 0, s: 1.4, flip: 1, z: 0, parts: {} });

// Little effects move by themselves while a movie plays.
function alive(def, name, i, tick) {
  if (def.kind !== 'sprites' || tick === null || !name.startsWith('bit')) return null;
  const k = tick * 0.55 + i * 2.1;
  return { dy: Math.sin(k) * 9, s: 1 + Math.sin(k * 1.7) * 0.16, a: Math.sin(k * 0.8) * 0.14 };
}

// Where every part ends up: name -> matrix from part space to picture space.
export function matrices(built, pose, tick = null) {
  const out = new Map();
  const root = new DOMMatrix().translate(pose.x, pose.y).rotate(pose.a * 180 / Math.PI).scale(pose.s * pose.flip, pose.s);
  built.parts.forEach((part, i) => {
    const t = pose.parts[part.n] || {};
    const live = alive(built.def, part.n, i, tick);
    const m = DOMMatrix.fromMatrix(part.p ? out.get(part.p) : root)
      .translate(part.j[0] + (t.dx || 0), part.j[1] + (t.dy || 0) + (live?.dy || 0))
      .rotate((part.a + (t.a || 0) + (live?.a || 0)) * 180 / Math.PI)
      .scale((t.s || 1) * (live?.s || 1));
    out.set(part.n, m);
  });
  return out;
}

const hiddenParts = (built, pose) => {
  const gone = new Set();
  for (const p of built.parts) if (pose.parts[p.n]?.hide || gone.has(p.p)) gone.add(p.n);
  return gone;
};

export const ordered = (built) => built.parts.map((p, i) => [p, i]).sort((a, b) => a[0].z - b[0].z || a[1] - b[1]).map((x) => x[0]);

// view: matrix from picture space to the canvas
export function drawItem(g, built, pose, { view = new DOMMatrix(), tick = null, alpha = 1, halo = null } = {}) {
  if (pose.hide) return;
  const all = matrices(built, pose, tick);
  const gone = hiddenParts(built, pose);
  g.save();
  g.globalAlpha = alpha;
  g.lineCap = g.lineJoin = 'round';
  if (halo) { // a light edge so dark lines show on dark places
    g.strokeStyle = halo;
    for (const part of built.parts) {
      if (gone.has(part.n)) continue;
      g.setTransform(view.multiply(all.get(part.n)));
      g.lineWidth = Math.max(1, built.cfg.line + (pose.parts[part.n]?.w || 0)) + 7;
      for (const shape of part.s) if (shape[3]) g.stroke(pathOf(shape));
    }
  }
  for (const part of ordered(built)) {
    if (gone.has(part.n) || !part.s.length) continue;
    const t = pose.parts[part.n] || {};
    g.setTransform(view.multiply(all.get(part.n)));
    const width = Math.max(1, built.cfg.line + (t.w || 0));
    for (const shape of part.s) {
      const [kind, , fill, stroke] = shape;
      const path = pathOf(shape);
      if (fill && FILLED.has(kind)) { g.fillStyle = colour(fill, built.cfg, t.c); g.fill(path); }
      if (stroke) {
        g.lineWidth = width;
        // a part's own colour paints unfilled lines too
        g.strokeStyle = t.c && !fill && stroke === 'S' ? t.c : colour(stroke, built.cfg, t.c);
        g.stroke(path);
      }
    }
  }
  g.restore();
}

let probe = null;
// Which part is under the picture point (x, y)? slack: finger size in picture units.
export function hitItem(built, pose, x, y, slack = 22) {
  if (pose.hide) return null;
  probe ||= document.createElement('canvas').getContext('2d');
  const all = matrices(built, pose);
  const gone = hiddenParts(built, pose);
  const parts = ordered(built).reverse();
  for (const wide of [6, slack * 2]) { // exact touches win over near misses
    for (const part of parts) {
      if (gone.has(part.n)) continue;
      const m = all.get(part.n);
      const p = m.inverse().transformPoint(new DOMPoint(x, y));
      probe.lineWidth = wide / (Math.hypot(m.a, m.b) || 1);
      for (const shape of part.s) {
        const path = pathOf(shape);
        if ((shape[2] && probe.isPointInPath(path, p.x, p.y)) || probe.isPointInStroke(path, p.x, p.y)) return part;
      }
    }
  }
  return null;
}

function extent([kind, d]) {
  if (kind === 'c') return [d[0] - d[2], d[1] - d[2], d[0] + d[2], d[1] + d[2]];
  if (kind === 'e') return [d[0] - d[2], d[1] - d[3], d[0] + d[2], d[1] + d[3]];
  if (kind === 'r') return [d[0], d[1], d[0] + d[2], d[1] + d[3]];
  const xs = d.filter((_, i) => !(i % 2)), ys = d.filter((_, i) => i % 2);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

export function bounds(built, pose, only) {
  const all = matrices(built, pose);
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  for (const part of built.parts) {
    if (only && part.n !== only) continue;
    const m = all.get(part.n);
    for (const shape of part.s) {
      const [x1, y1, x2, y2] = extent(shape);
      for (const [x, y] of [[x1, y1], [x2, y1], [x1, y2], [x2, y2]]) {
        const p = m.transformPoint(new DOMPoint(x, y));
        box[0] = Math.min(box[0], p.x); box[1] = Math.min(box[1], p.y); box[2] = Math.max(box[2], p.x); box[3] = Math.max(box[3], p.y);
      }
    }
  }
  return box[0] === Infinity ? [pose.x - 20, pose.y - 20, pose.x + 20, pose.y + 20] : box;
}

// hide: { layerName: true }
export const isDark = (scene) => {
  const n = parseInt(scene.sky[0].slice(1, 7), 16);
  return (n >> 16) * 0.3 + ((n >> 8) & 255) * 0.6 + (n & 255) * 0.1 < 80;
};

export function drawBackground(g, scene, hide = {}, view = new DOMMatrix()) {
  g.save();
  g.setTransform(view);
  const sky = g.createLinearGradient(0, 0, 0, HEIGHT);
  sky.addColorStop(0, scene.sky[0]);
  sky.addColorStop(1, scene.sky[1]);
  g.fillStyle = sky;
  g.fillRect(0, 0, WIDTH, HEIGHT);
  g.beginPath();
  g.rect(0, 0, WIDTH, HEIGHT);
  g.clip();
  g.lineCap = g.lineJoin = 'round';
  g.lineWidth = 8;
  for (const layer of scene.layers) {
    if (hide[layer.n]) continue;
    for (const shape of layer.s) {
      const [kind, , fill, stroke] = shape;
      if (fill && FILLED.has(kind)) { g.fillStyle = fill; g.fill(pathOf(shape)); }
      if (stroke && stroke !== 'S') { g.strokeStyle = stroke; g.stroke(pathOf(shape)); }
      else if (stroke === 'S' && !fill) { g.strokeStyle = '#1c1c1e'; g.stroke(pathOf(shape)); }
    }
  }
  g.restore();
}

// A little picture of one item or background.
const thumbs = new Map();
export function thumb(built, key, size = 128) {
  const id = key + '|' + size;
  if (thumbs.has(id)) return thumbs.get(id);
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  if (built.scene) {
    c.width = size * 0.75;
    drawBackground(g, built.scene, {}, new DOMMatrix().scale(c.width / WIDTH));
  } else {
    const pose = { ...newPose(0, 0), s: 1 };
    const [x1, y1, x2, y2] = bounds(built, pose);
    const k = (size - 12) / Math.max(x2 - x1, y2 - y1, 1);
    drawItem(g, built, pose, { view: new DOMMatrix().translate(size / 2, size / 2).scale(k).translate(-(x1 + x2) / 2, -(y1 + y2) / 2) });
  }
  const url = c.toDataURL();
  thumbs.set(id, url);
  return url;
}
