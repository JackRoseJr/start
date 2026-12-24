// Small DOM helpers: big picture buttons, rows, pickers, messages.
import * as THREE from 'three';
import { buildCreation, lowestY, stockCreation } from './models.js';
import { FAMILY_ICONS } from './bricks.js';

export const $ = (s) => document.querySelector(s);

export function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

// button(picture, one word, action, { on, id, cls, img, color })
export function button(icon, word, action, opt = {}) {
  const b = el('button', 'btn' + (opt.on ? ' on' : '') + (opt.cls ? ' ' + opt.cls : ''));
  b.type = 'button';
  if (opt.id) b.dataset.id = opt.id;
  b.setAttribute('aria-label', word || opt.label || icon);
  b.title = word || opt.label || ''; // mouse users get a tooltip
  if (opt.color) {
    const s = el('span', 'swatch');
    s.style.background = opt.color;
    b.append(s);
  } else if (opt.img) {
    const i = el('img');
    i.alt = '';
    i.src = opt.img;
    b.append(i);
  } else b.append(el('span', 'ico', icon));
  if (word) b.append(el('span', 'word', word));
  b.addEventListener('click', (ev) => { ev.stopPropagation(); action(b); });
  return b;
}

export function row(sel, buttons) {
  const r = $(sel);
  const x = r.scrollLeft;
  r.replaceChildren(...buttons.filter(Boolean));
  r.hidden = !r.childElementCount;
  r.scrollLeft = x;
}

export function slider(icon, value, min, max, onInput, onDone) {
  const wrap = el('label', 'slider');
  const input = el('input');
  Object.assign(input, { type: 'range', min, max, step: (max - min) / 100, value });
  input.addEventListener('input', () => onInput(Number(input.value)));
  input.addEventListener('change', () => onDone?.(Number(input.value)));
  wrap.append(el('span', 'ico', icon), input);
  return wrap;
}

let toastTimer = 0;
// action: [word, fn] adds a button such as Undo. Tap the message to dismiss it.
export function toast(message, action) {
  const t = $('#toast');
  t.replaceChildren(el('span', '', message));
  if (action) t.append(button('', action[0], () => { t.hidden = true; action[1](); }, { id: 'toast-action' }));
  t.onclick = () => { t.hidden = true; };
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, action ? 5000 : 2600);
}

let opener = null;
// nothing behind a sheet or menu can be pressed
export const behind = (blocked) => { for (const id of ['#app', '#flat']) $(id).inert = blocked; };
const scrolled = new Map(); // title -> where you were

export function closeSheet() {
  const s = $('#sheet');
  if (s.hidden) return;
  const body = s.querySelector('.sheet-body');
  if (body) scrolled.set(s.getAttribute('aria-label'), body.scrollTop);
  s.hidden = true;
  s.replaceChildren();
  behind(!$('#home').hidden || !$('#menu').hidden); // a menu may still be up
  opener?.focus?.({ preventScroll: true });
  opener = null;
}

// Show something in the sheet layer as a proper dialog.
export function dialog(label, ...kids) {
  const s = $('#sheet');
  if (s.hidden) opener = document.activeElement;
  s.replaceChildren(...kids);
  s.classList.remove('mini');
  s.setAttribute('aria-label', label);
  s.hidden = false;
  s.onclick = (e) => { if (e.target === s && !s.querySelector('progress')) closeSheet(); };
  behind(true);
  (s.querySelector('[data-id="no"], [data-id="close"], button'))?.focus({ preventScroll: true });
}

// Shrink a menu to a little bar, to look at what is behind it.
export function minimise(box, more = []) {
  box.classList.add('mini');
  const bar = el('div', 'restore');
  const back = () => { box.classList.remove('mini'); bar.remove(); };
  bar.append(button('⌃', 'Show menu', back, { id: 'restore' }), ...more);
  box.append(bar);
  bar.querySelector('button').focus({ preventScroll: true });
}

// A heading that folds its section away when pressed.
const folded = new Set();
export function foldable(h, key = h.textContent) {
  const box = h.parentElement;
  const set = (on) => { box.classList.toggle('folded', on); h.setAttribute('aria-expanded', String(!on)); };
  const flip = () => { const on = !box.classList.contains('folded'); folded[on ? 'add' : 'delete'](key); set(on); };
  h.tabIndex = 0;
  h.setAttribute('role', 'button');
  h.classList.add('fold');
  h.addEventListener('click', flip);
  h.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); flip(); } });
  set(folded.has(key));
}

export function sheetHead(title) {
  const head = el('div', 'sheet-head');
  const tools = el('div', 'head-tools');
  tools.append(button('⌄', 'Hide', () => minimise($('#sheet')), { id: 'sheet-hide' }), button('✖️', 'Close', closeSheet, { id: 'close' }));
  head.append(el('h2', '', title), tools);
  return head;
}

// A full-screen grid to pick from. sections: [{ title, items:[element], wide, strip, list }]
export function sheet(title, sections, opt = {}) {
  const old = $('#sheet').querySelector('.sheet-body');
  if (old) scrolled.set($('#sheet').getAttribute('aria-label'), old.scrollTop);
  const head = sheetHead(title);
  const body = el('div', 'sheet-body');
  const groups = [];
  for (const sec of sections) {
    if (!sec.items.length) continue;
    const box = el('section');
    if (sec.title) {
      const h = el('h3', '', sec.title);
      h.append(el('span', 'count', String(sec.items.length)));
      box.append(h);
      foldable(h, title + '/' + sec.title);
    }
    const g = el('div', sec.strip ? 'strip-pick' : sec.list ? 'list' : 'grid' + (sec.wide ? ' wide' : ''));
    g.append(...sec.items);
    box.append(g);
    if (sec.strip) box.classList.add('pinned');
    else groups.push([box, sec]);
    body.append(box);
  }
  if (opt.search) {
    const find = el('input', 'type search');
    Object.assign(find, { type: 'search', placeholder: '🔍 Find' });
    find.setAttribute('aria-label', 'Find');
    const none = el('p', 'none', 'Nothing by that name');
    none.hidden = true;
    find.addEventListener('input', () => {
      const q = find.value.trim().toLowerCase();
      body.classList.toggle('searching', !!q);
      let any = false;
      for (const [box, sec] of groups) {
        let found = 0;
        for (const item of sec.items) {
          const match = `${item.getAttribute('aria-label')} ${sec.title || ''}`.toLowerCase().includes(q);
          item.hidden = !match;
          if (match) found++;
        }
        box.hidden = !found;
        any ||= !!found;
      }
      none.hidden = any;
    });
    body.prepend(find, none);
  }
  const top = button('⬆️', 'Top', () => body.scrollTo({ top: 0, behavior: 'smooth' }), { id: 'to-top', cls: 'to-top' });
  top.hidden = true;
  body.addEventListener('scroll', () => { top.hidden = body.scrollTop < 500; }, { passive: true });
  dialog(title, head, body, top);
  body.scrollTop = scrolled.get(title) || 0;
}

export function ask(icon, question, yes) {
  const box = el('div', 'ask');
  const line = el('div', 'ask-row');
  line.append(button('✖️', 'No', closeSheet, { id: 'no' }), button('✅', 'Yes', () => { closeSheet(); yes(); }, { id: 'yes', cls: 'danger' }));
  box.append(el('div', 'big', icon), el('h2', '', question), line);
  dialog(question, box);
}

// ---------- model thumbnails ----------
const thumbs = new Map();
let studio = null;

export function creationThumb(app, def) {
  const key = JSON.stringify(def.pieces) + (def.stickers?.length || 0);
  if (thumbs.has(key)) return thumbs.get(key);
  if (!studio) {
    studio = { scene: new THREE.Scene(), cam: new THREE.PerspectiveCamera(35, 1, 0.1, 100) };
    studio.scene.background = new THREE.Color('#fdf6e8');
    const sun = new THREE.DirectionalLight('#fff4e0', 2);
    sun.position.set(3, 6, 5);
    studio.scene.add(sun, new THREE.HemisphereLight('#ffffff', '#9a8a76', 1.4));
  }
  const obj = buildCreation(app.library, def);
  lowestY(obj);
  const box = new THREE.Box3().setFromObject(obj);
  const c = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3()).length() || 1;
  studio.scene.add(obj);
  studio.cam.position.set(c.x + size * 0.7, c.y + size * 0.5, c.z + size * 1.6);
  studio.cam.lookAt(c);
  const url = app.engine.snapshot(studio.scene, studio.cam, 128, 128);
  studio.scene.remove(obj);
  thumbs.set(key, url);
  return url;
}

// 500 brick models: pick a family, then a model.
let lastFamily = 'Person';
function brickSheet(app, pick, family = lastFamily) {
  lastFamily = family;
  const families = [...new Set(app.library.bricks.map((b) => b.family))];
  const choose = (b) => { closeSheet(); pick(stockCreation(b)); };
  const step = (by) => brickSheet(app, pick, families[(families.indexOf(family) + by + families.length) % families.length]);
  const chips = families.map((f) => button(FAMILY_ICONS[f], f, () => brickSheet(app, pick, f), { on: f === family, id: 'family-' + f }));
  const items = app.library.bricks.filter((b) => b.family === family).map((b) => {
    const item = button('🧱', b.name, () => choose(b), { id: b.id, cls: 'later' });
    item.thumb = () => creationThumb(app, stockCreation(b));
    return item;
  });
  const more = [
    button('◀', 'Back a kind', () => step(-1), { id: 'family-prev' }),
    button('🎲', 'Surprise me', () => choose(app.library.bricks[Math.floor(Math.random() * app.library.bricks.length)]), { id: 'brick-random' }),
    button('▶', 'Next kind', () => step(1), { id: 'family-next' }),
  ];
  sheet(`${app.library.bricks.length} Bricks`, [{ items: chips, strip: true }, { title: family, items }, { items: more }]);
  document.querySelector('.strip-pick .on')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  // draw the little pictures a few at a time so the list opens at once
  const draw = () => {
    const todo = items.filter((i) => i.isConnected && i.thumb).slice(0, 4);
    if (!todo.length) return;
    for (const i of todo) {
      const img = el('img');
      img.alt = '';
      img.src = i.thumb();
      i.querySelector('.ico').replaceWith(img);
      i.thumb = null;
    }
    setTimeout(draw, 16);
  };
  setTimeout(draw, 16);
}

export const brickButton = (app, pick) => button('🧱', `${app.library.bricks.length} Bricks`, () => brickSheet(app, pick), { id: 'bricks', cls: 'demo' });
