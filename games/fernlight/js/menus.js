// Every screen by controller or arrow keys. Produced by Jack Orville Rose Jr
import { sound } from './audio.js';
const $ = s => document.querySelector(s), ui = () => $('#ui').lastElementChild;
let cur = null, hold = '', next = 0, was = [], G = null;
const seen = e => { if (e.disabled || e.hidden) return false; const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; const m = e.closest('.more'); return !m || m.parentElement.parentElement.classList.contains('on'); };
const all = () => { const s = ui(); return s ? [...s.querySelectorAll('button,[role=button],select,input')].filter(seen) : []; };
const pick = (e, quiet) => { if (cur && cur !== e) cur.classList.remove('sel'); cur = e; if (!e) return; e.classList.add('sel'); e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); if (!quiet) sound.ui('tick', .35); };
const first = () => { const a = all(); return a.find(e => e.matches('.go')) || a.find(e => e.matches('.btn.r')) || a.find(e => e.id === 'p1') || a.find(e => e.matches('.bed.on')) || a.find(e => !e.matches('.back')) || a[0]; };
const change = (e, d) => { // sliders, lists and switches answer to left and right
  if (e.type === 'range') { const s = +e.step || 1, n = Math.min(+e.max, Math.max(+e.min, +e.value + d * s * 2)); if (n !== +e.value) { e.value = n; e.dispatchEvent(new Event('input', { bubbles: true })); } return true; }
  if (e.tagName === 'SELECT') { const n = e.selectedIndex + d; if (n >= 0 && n < e.options.length) { const id = e.id; e.selectedIndex = n; e.dispatchEvent(new Event('change', { bubbles: true })); if (id && !e.isConnected) pick($('#' + id), 1); } return true; }
  return false;
};
export function move(d) {
  if (!cur || !cur.isConnected || !seen(cur)) { pick(first()); return; }
  if ((d === 'l' || d === 'r') && change(cur, d === 'r' ? 1 : -1)) { sound.ui('tick', .35); return; }
  const a = cur.getBoundingClientRect(), v = d === 'u' || d === 'd', s = d === 'd' || d === 'r' ? 1 : -1; let best = null, bs = 1e9;
  for (const e of all()) { if (e === cur || e.contains(cur) && !v) continue; const b = e.getBoundingClientRect(); const main = v ? (s > 0 ? b.top - a.top : a.top - b.top) : (s > 0 ? b.left - a.left : a.left - b.left); if (main < 3) continue; const gap = v ? Math.max(0, b.left - a.right, a.left - b.right) : Math.max(0, b.top - a.bottom, a.top - b.bottom), off = Math.abs(v ? (b.left + b.width / 2) - (a.left + a.width / 2) : (b.top + b.height / 2) - (a.top + a.height / 2)); if (!v && gap > 2) continue; const q = main + gap * 3 + off * .12; if (q < bs) { bs = q; best = e; } }
  if (best) pick(best); else { const p = ui(); p && (v ? p.scrollBy({ top: s * 140 }) : 0); }
}
export function act() { if (!cur || !cur.isConnected || !seen(cur)) { pick(first()); return; } const e = cur; if (e.matches('.bed.on')) e.querySelector('.go')?.click(); else if (e.tagName === 'SELECT') change(e, e.selectedIndex === e.options.length - 1 ? -e.selectedIndex : 1); else e.click(); if (e.matches('.bed')) setTimeout(() => { const g = e.querySelector('.go'); if (g && e.classList.contains('on')) pick(g, 1); }, 340); else if (!e.isConnected) cur = null; }
export function back() { const s = ui(), b = s && s.querySelector('.back,#p1,#mp'); if (b) { b.click(); cur = null; return true; } return false; }
const open = () => { const s = ui(); return G.state !== 'play' && !!s && !(s.classList.contains('load') && !s.querySelector('button')); };
export function menus(game) {
  G = game;
  addEventListener('mousemove', e => { if (cur && Math.abs(e.movementX) + Math.abs(e.movementY) > 2) { cur.classList.remove('sel'); cur = null; } });
  addEventListener('keydown', e => { if (!open() || e.ctrlKey || e.metaKey || e.altKey) return; const d = { ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r' }[e.code]; if (d) { e.preventDefault(); move(d); } else if ((e.code === 'Escape' || e.code === 'Backspace') && !e.repeat) { if (back()) e.preventDefault(); } else if ((e.code === 'Enter' || e.code === 'Space') && cur?.isConnected && document.activeElement === cur && !e.repeat) { e.preventDefault(); e.stopPropagation(); act(); } }, true);
  const tick = t => {
    requestAnimationFrame(tick); const p = navigator.getGamepads ? [...navigator.getGamepads()].find(g => g && g.connected && g.buttons.length > 9) : null; if (!p) return; const on = p.buttons.map(b => b.pressed || b.value > .5), hit = i => on[i] && !was[i];
    if (open()) {
      const x = p.axes[0] || 0, y = p.axes[1] || 0; const d = on[12] || y < -.55 ? 'u' : on[13] || y > .55 ? 'd' : on[14] || x < -.55 ? 'l' : on[15] || x > .55 ? 'r' : '';
      if (d || on.some(Boolean)) { game.I.mode = 'pad'; }
      if (d !== hold) { hold = d; next = t + 380; if (d) move(d); } else if (d && t > next) { next = t + 120; move(d); }
      if (hit(0)) act(); else if (hit(1)) back(); else if (hit(9) && game.state === 'pause') $('#p1')?.click();
      const r = p.axes[3] || 0; if (Math.abs(r) > .2) ui()?.scrollBy(0, r * 22);
    } else hold = 'x';
    was = on;
  }; requestAnimationFrame(tick);
}
