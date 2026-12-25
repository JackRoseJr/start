// Chat bubbles and text in the scene. They are drawn inside the 3D view (as sprites),
// so they also appear in saved videos. Each snapped frame remembers its own texts.
import { THREE } from './three-loader.js';

export const TEXT_STYLES = [
  { id: 'talk', icon: '💬', word: 'Talk' },
  { id: 'think', icon: '💭', word: 'Think' },
  { id: 'shout', icon: '🗯️', word: 'Shout' },
  { id: 'caption', icon: '🎞️', word: 'Caption' },
  { id: 'sign', icon: '🔤', word: 'Words' },
];
export const QUICK = ['Hi!', 'Wow!', 'Oh no!', 'Ha ha!', 'Help!', 'Yum!', 'Zzz…', 'Let\'s go!', 'I love you ❤️', 'Bye!', 'The End', 'Once upon a time…'];
export const TEXT_COLORS = ['#222222', '#e8413a', '#3a7bd5', '#2f7a3a', '#8a5bc4', '#ff7b54'];

function wrap(ctx, text, max) {
  const words = String(text).split(/\s+/), lines = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (ctx.measureText(t).width > max && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 5);
}

function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

/** Draw one text item onto a canvas. Returns { canvas, anchor: [u, v] }. */
export function drawText(item) {
  const c = document.createElement('canvas'), g = c.getContext('2d');
  const font = '700 56px -apple-system, "SF Pro Rounded", "Segoe UI", system-ui, sans-serif';
  g.font = font;
  const lines = wrap(g, item.text || '…', item.style === 'caption' ? 900 : 520);
  const tw = Math.max(...lines.map((l) => g.measureText(l).width), 60), lh = 64;
  const padX = 44, padY = 30, tail = item.style === 'caption' || item.style === 'sign' ? 0 : 70;
  const W = Math.ceil(tw + padX * 2 + 20), H = Math.ceil(lines.length * lh + padY * 2 + tail + 20);
  c.width = W; c.height = H;
  g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const bx = 10, by = 10, bw = W - 20, bh = H - 20 - tail;
  const col = item.color || '#222222';
  if (item.style === 'talk') {
    rrect(g, bx, by, bw, bh, 44);
    g.moveTo(bx + 70, by + bh - 2); g.lineTo(bx + 40, by + bh + tail - 6); g.lineTo(bx + 130, by + bh - 2);
    g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#222'; g.stroke();
    g.fillStyle = '#ffffff'; g.fillRect(bx + 74, by + bh - 9, 52, 12);
  } else if (item.style === 'think') {
    g.beginPath(); g.ellipse(W / 2, by + bh / 2, bw / 2, bh / 2, 0, 0, Math.PI * 2);
    g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#222'; g.stroke();
    for (const [x, y, r] of [[bx + 80, by + bh + 18, 18], [bx + 52, by + bh + 46, 11]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.stroke(); }
  } else if (item.style === 'shout') {
    g.beginPath();
    const cx = W / 2, cy = by + bh / 2, n = 18;
    for (let i = 0; i <= n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, k = i % 2 ? 0.86 : 1.08; g.lineTo(cx + Math.cos(a) * bw / 2 * k, cy + Math.sin(a) * bh / 2 * k); }
    g.moveTo(bx + 60, by + bh - 6); g.lineTo(bx + 30, by + bh + tail - 6); g.lineTo(bx + 120, by + bh - 6);
    g.fillStyle = '#fff36b'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#222'; g.stroke();
  } else if (item.style === 'caption') {
    rrect(g, bx, by, bw, bh, 28); g.fillStyle = 'rgba(20,20,24,0.78)'; g.fill();
  }
  lines.forEach((l, i) => {
    const y = by + padY + lh / 2 + i * lh;
    if (item.style === 'sign') { g.lineWidth = 14; g.strokeStyle = '#ffffff'; g.strokeText(l, W / 2, y); }
    g.fillStyle = item.style === 'caption' ? '#ffffff' : col;
    g.fillText(l, W / 2, y);
  });
  const anchor = tail ? [(bx + 40) / W, 0.02] : [0.5, 0.5];
  return { canvas: c, anchor };
}

const box = new THREE.Box3(), v = new THREE.Vector3();

export class TextLayer {
  constructor(app) {
    this.app = app;
    this.group = new THREE.Group(); this.group.name = 'texts'; this.group.userData.noExport = true;
    app.stage.scene.add(this.group);
    app.stage.scene.add(app.stage.camera);
    this.sprites = new Map();
    this.items = [];
    app.stage.before.push(() => this.update());
  }

  sync(items) {
    this.items = items || [];
    const keep = new Set();
    for (const it of this.items) {
      const key = it.id + '|' + it.style + '|' + it.text + '|' + it.color;
      keep.add(it.id);
      let s = this.sprites.get(it.id);
      if (s && s.userData.key !== key) { this.drop(it.id); s = null; }
      if (!s) {
        const { canvas, anchor } = drawText(it);
        const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace;
        s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, depthWrite: false, transparent: true, fog: false, toneMapped: false }));
        s.center.set(anchor[0], anchor[1]);
        s.renderOrder = 1000;
        s.userData = { key, aspect: canvas.width / canvas.height, textId: it.id, lines: canvas.height };
        this.sprites.set(it.id, s);
        if (it.style === 'caption') this.app.stage.camera.add(s); else this.group.add(s);
      }
    }
    for (const id of [...this.sprites.keys()]) if (!keep.has(id)) this.drop(id);
    this.app.stage.dirty = true;
  }

  drop(id) {
    const s = this.sprites.get(id); if (!s) return;
    s.parent && s.parent.remove(s); this.sprites.delete(id);
    try { s.material.map.dispose(); s.material.dispose(); } catch (e) { /* already gone */ }
  }

  update() {
    const cam = this.app.stage.camera;
    for (const it of this.items) {
      const s = this.sprites.get(it.id); if (!s) continue;
      const a = s.userData.aspect;
      if (it.style === 'caption') {
        const h = 2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2), w = h * cam.aspect;
        let sh = h * 0.13 * Math.max(1, s.userData.lines / 160), sw = sh * a;
        if (sw > w * 0.94) { sw = w * 0.94; sh = sw / a; }
        s.scale.set(sw, sh, 1);
        s.position.set(0, it.top ? h / 2 - sh / 2 - h * 0.08 : -h / 2 + sh / 2 + h * 0.04, -1);
        s.visible = true;
        continue;
      }
      const size = (it.size || 1) * (it.style === 'sign' ? 0.35 : 0.42) * Math.max(1, s.userData.lines / 190);
      s.scale.set(size * a, size, 1);
      const actor = it.uid ? this.app.actors.get(it.uid) : null;
      if (actor) {
        s.visible = actor.visible;
        box.setFromObject(actor);
        v.set((box.min.x + box.max.x) / 2 + 0.12, box.max.y + 0.08, (box.min.z + box.max.z) / 2);
        s.position.copy(v);
      } else {
        s.visible = true;
        s.position.fromArray(it.pos || [0, 1, 0]);
      }
    }
  }

  pick(stage, x, y) {
    stage.setRay(x, y);
    const hits = stage.ray.intersectObjects([...this.sprites.values()].filter((s) => s.visible), false);
    return hits.length ? hits[0].object.userData.textId : null;
  }
}
