// Speech bubbles over characters and captions on the screen. They are drawn
// inside the 3D picture, so they show up in snaps, pictures and videos.
import * as THREE from 'three';
import { button, closeSheet, dialog, sheetHead, el } from './ui.js';

const recent = []; // words typed this visit

export const BUBBLES = { talk: ['💬', 'Talk'], think: ['💭', 'Think'], shout: ['📣', 'Shout'] };
export const CAPTIONS = { top: ['⬆️', 'Top'], bottom: ['⬇️', 'Bottom'] };
export const QUICK = ['Hi! 👋', 'Wow!', 'Yay! 🎉', 'Help!', 'Oh no!', 'Look!', 'I ❤️ you', 'Ha ha! 😂', 'Let’s go!', 'Bye! 👋'];
const QUICK_WORDS = ['Once upon a time…', 'The next day…', 'Meanwhile…', 'Surprise! 🎉', 'The End', 'My Movie ⭐'];
const FONT = 'bold 56px -apple-system, "SF Pro Rounded", system-ui, sans-serif';

function wrap(g, text, max) {
  const lines = [''];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = lines.at(-1) ? lines.at(-1) + ' ' + word : word;
    if (g.measureText(next).width <= max) lines[lines.length - 1] = next;
    else if (!lines.at(-1)) { // one very long word: cut it
      for (const ch of word) {
        if (g.measureText(lines.at(-1) + ch).width > max) lines.push('');
        lines[lines.length - 1] += ch;
      }
    } else lines.push(word);
  }
  return lines.slice(0, 4);
}

// The bubble or caption as a canvas, used by both studios.
export function bubbleCanvas(text, kind) {
  const c = document.createElement('canvas'), g = c.getContext('2d');
  g.font = FONT;
  const lines = wrap(g, text, 460);
  const w = Math.ceil(Math.max(120, ...lines.map((l) => g.measureText(l).width)) + 80);
  const body = lines.length * 68 + 44, tail = kind in BUBBLES ? 44 : 0;
  c.width = w + 20;
  c.height = body + tail + 20;
  g.font = FONT;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineJoin = 'round';
  const mid = c.width / 2;
  g.lineWidth = 7;
  g.strokeStyle = '#1c1c1e';
  g.fillStyle = kind === 'shout' ? '#ffe45c' : kind in BUBBLES ? '#ffffff' : 'rgba(28,28,30,0.78)';
  if (kind === 'shout') {
    g.beginPath();
    const n = 26;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, k = i % 2 ? 0.9 : 1.02;
      g.lineTo(mid + Math.cos(a) * (w / 2 + 6) * k, 10 + body / 2 + Math.sin(a) * (body / 2 + 6) * k);
    }
    g.closePath();
    g.fill(); g.stroke();
  } else {
    g.beginPath();
    g.rect(10, 10, w, body);
    g.fill();
    if (kind in BUBBLES) g.stroke();
  }
  if (kind === 'talk' || kind === 'shout') {
    g.beginPath();
    g.moveTo(mid - 26, body + 4); g.lineTo(mid, body + tail + 12); g.lineTo(mid + 26, body + 4);
    g.fill(); g.stroke();
    g.fillRect(mid - 22, body - 4, 44, 10);
  }
  if (kind === 'think') {
    for (const [dx, dy, r] of [[-6, 22, 12], [4, 44, 7]]) {
      g.beginPath(); g.rect(mid + dx - r, body + dy - r, r * 2, r * 2); g.fill(); g.stroke();
    }
  }
  g.fillStyle = kind in BUBBLES ? '#1c1c1e' : '#ffffff';
  lines.forEach((l, i) => g.fillText(l, mid, 10 + 22 + 34 + i * 68));
  return c;
}

function draw(text, kind) {
  const c = bubbleCanvas(text, kind);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return { texture, w: c.width, h: c.height };
}

export class Labels {
  constructor(app) {
    this.app = app;
    this.group = new THREE.Group();
    app.engine.scene.add(this.group);
    this.slots = new Map();
    this.art = new Map();
  }

  sprite(slot, text, kind) {
    const key = kind + '|' + text;
    let art = this.art.get(key);
    if (!art) {
      if (this.art.size > 60) {
        for (const a of this.art.values()) a.texture.dispose();
        this.art.clear();
        for (const s of this.slots.values()) s.userData.key = null;
      }
      this.art.set(key, (art = draw(text, kind)));
    }
    let s = this.slots.get(slot);
    if (!s) {
      s = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, sizeAttenuation: false, toneMapped: false, fog: false }));
      s.renderOrder = 999;
      s.center.set(0.5, 0);
      s.raycast = () => {};
      this.slots.set(slot, s);
      this.group.add(s);
    }
    if (s.userData.key !== key) {
      s.userData = { key, art };
      s.material.map = art.texture;
      s.material.needsUpdate = true;
    }
    s.visible = true;
    return s;
  }

  // Size the label and keep it fully on screen. x, y are -1..1 screen spots.
  put(s, x, y, depth) {
    const camera = this.app.engine.camera;
    const view = 2 * Math.tan(camera.fov * Math.PI / 360);
    const { w, h } = s.userData.art;
    let tall = h / 1250; // fraction of the screen height
    const wide = () => tall * w / h / camera.aspect;
    if (wide() > 0.92) tall *= 0.92 / wide();
    s.scale.set(tall * view * w / h, tall * view, 1);
    const cx = Math.max(-1 + wide(), Math.min(1 - wide(), x));
    const cy = Math.max(-0.98, Math.min(0.98 - tall * 2, y));
    s.position.set(cx, cy, depth).unproject(camera);
  }

  update() {
    const app = this.app;
    for (const s of this.slots.values()) s.visible = false;
    if (app.mode === app.modes?.make && !app.player.playing) return;
    const camera = app.engine.camera;
    camera.updateMatrixWorld();
    for (const [id, rec] of app.actors) {
      if (!rec.say?.t || !rec.obj.visible || !app.stage.visible) continue;
      const at = rec.obj.position.clone();
      at.y += (rec.height - rec.lift) * rec.obj.scale.y + 0.12;
      const p = at.project(camera);
      if (p.z > 1) continue;
      this.put(this.sprite(id, rec.say.t, rec.say.k), p.x, p.y, p.z);
    }
    const caption = app.captionOverride !== undefined ? app.captionOverride : app.doc.text;
    if (caption?.t) {
      const s = this.sprite('caption', caption.t, 'caption');
      const tall = s.userData.art.h / 1250 * 2;
      this.put(s, 0, caption.at === 'bottom' ? -0.95 : 0.95 - tall, 0.5);
    }
  }
}

// A big, simple "type or tap" box.
export function textSheet({ title, current, styles, style, onDone }) {
  let chosen = style;
  const body = el('div', 'sheet-body');
  const input = el('input', 'type');
  Object.assign(input, { type: 'text', maxLength: 60, value: current || '', placeholder: 'Type here', enterKeyHint: 'done' });
  input.setAttribute('aria-label', 'words');
  const left = el('div', 'counter');
  const count = () => { left.textContent = `${input.value.length} / 60`; };
  input.addEventListener('input', count);
  count();
  const kinds = el('div', 'segment');
  const paint = () => kinds.replaceChildren(...Object.entries(styles).map(([k, [icon, word]]) => button(icon, word, () => { chosen = k; paint(); }, { on: chosen === k, id: 'style-' + k })));
  paint();
  const done = (text) => {
    const words = text.trim();
    if (words && !QUICK.includes(words) && !QUICK_WORDS.includes(words) && !recent.includes(words)) recent.unshift(words);
    recent.length = Math.min(recent.length, 4);
    closeSheet();
    onDone(words, chosen);
  };
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') done(input.value); });
  const grid = (list, id) => {
    const g = el('div', 'grid wide');
    g.append(...list.map((t, i) => button('', t, () => done(t), { label: t, id: id + i })));
    return g;
  };
  const actions = el('div', 'ask-row');
  actions.append(button('🗑️', 'Erase', () => done(''), { id: 'text-erase' }), button('✅', 'OK', () => done(input.value), { id: 'text-ok' }));
  body.append(kinds, input, left, actions);
  if (recent.length) body.append(el('h3', '', 'You wrote'), grid(recent, 'recent-'));
  body.append(el('h3', '', 'Quick words'), grid(styles === CAPTIONS ? QUICK_WORDS : QUICK, 'quick-'));
  dialog(title, sheetHead(title), body);
  if (matchMedia('(pointer: fine)').matches) input.focus();
}
