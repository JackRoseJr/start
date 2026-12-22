// Controllers: reading the pad, driving menus with it, on-screen button prompts and vibration.
import { G, Input, Save, clamp } from './core.js';

const $ = s => document.querySelector(s);
// Standard-mapping button numbers for each action in play.
const BIND = { jump: [0], duck: [1, 4, 6], spin: [2, 5, 7], use: [3], pause: [9], map: [8] };
const bind = () => ({ ...BIND, ...Save.o.pad });
// What is printed on each button, by family.
const NAMES = {
  xbox: ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', '⧉', '☰', 'LS', 'RS', '↑', '↓', '←', '→', 'Home'],
  ps: ['✕', '○', '□', '△', 'L1', 'R1', 'L2', 'R2', '◧', '☰', 'L3', 'R3', '↑', '↓', '←', '→', 'PS'],
  nin: ['B', 'A', 'Y', 'X', 'L', 'R', 'ZL', 'ZR', '−', '+', 'LS', 'RS', '↑', '↓', '←', '→', 'Home'],
};
// Open menus, topmost first, with what the Back button does in each.
export const LAYERS = [['#opts', '#o-x'], ['#ext', '#e-x'], ['#ctl', '#k-x'], ['#map', '#m-x'], ['#pause', '#p-go'], ['#res', null], ['#over', null], ['#cred', null], ['#title', null]];
const stick = (x = 0, y = 0) => { const l = Math.hypot(x, y), DEAD = Save.o.dead / 100; if (l < DEAD) return [0, 0]; const m = Math.min(1, (l - DEAD) / (Math.max(.92, DEAD + .1) - DEAD)), k = (Save.o.curve ? m ** 1.9 : m) / l; return [x * k, y * k]; };

export const Pad = {
  gp: null, id: null, kind: 'xbox', was: {}, held: {}, rep: null, repT: 0, buzz: 0, buzzT: 0,
  init(onLost) {
    this.onLost = onLost;
    addEventListener('gamepadconnected', e => { this.kind = this.family(e.gamepad.id); this.prompts(); G.ui.toast('Controller connected', this.name(e.gamepad.id)); this.status(); });
    addEventListener('gamepaddisconnected', e => { if (this.id !== e.gamepad.index) return; this.id = null; this.letGo(); this.use(false); this.status(); G.ui.toast('Controller disconnected', 'Reconnect it, or use the keyboard'); this.onLost(); });
    addEventListener('keydown', () => this.use(false)); addEventListener('pointerdown', () => this.use(false)); this.prompts(); this.status();
  },
  family(id) { return /054c|dual ?(sense|shock)|playstation|^wireless controller/i.test(id) ? 'ps' : /057e|switch|joy-?con|pro controller/i.test(id) ? 'nin' : 'xbox'; },
  name(id) { return { ps: 'PlayStation buttons', nin: 'Nintendo buttons' }[this.family(id)] ?? 'Xbox-style buttons'; },
  status() { const e = $('#o-c'); if (e) e.textContent = this.gp || this.id != null ? 'Connected' : 'Press any button on it'; },
  /** Swap between controller and keyboard prompts. */
  use(on) { if (this.on === on) return; this.on = on; Input.last = on ? 'pad' : 'key'; document.body.classList.toggle('gp', on); if (!on) this.letGo(); G.ui?.remind?.(); },
  prompts() { document.body.dataset.pad = this.kind; document.body.classList.toggle('padown', Object.keys(Save.o.pad).length > 0); document.querySelectorAll('[data-g]').forEach(e => { e.textContent = this.label(e.dataset.g); }); G.ui?.remind?.(); },
  label(a) { const i = a === 'ok' ? 0 : a === 'back' ? 1 : bind()[a]?.[0]; return NAMES[this.kind][i] ?? 'Button ' + (i + 1); },
  /** Give an action one button; whatever had it before takes the old one. */
  rebind(a, i) { const b = bind(), old = b[a][0]; for (const k in b) if (k !== a && b[k].includes(i)) { const r = b[k].filter(q => q !== i); Save.o.pad[k] = r.length ? r : [old]; } Save.o.pad[a] = [i]; Save.store(); this.prompts(); },
  letGo() { for (const a in this.held) if (this.held[a]) Input.release(a); this.held = {}; Input.pad.x = Input.pad.y = 0; },

  poll(now) {
    let all; try { all = [...(navigator.getGamepads?.() ?? [])].filter(p => p?.connected); } catch { return; } // blocked by the host page
    if (!all.length) { this.gp = null; return; }
    // Follow whichever controller was touched last.
    const busy = p => p.buttons.some(b => b.pressed) || Math.hypot(p.axes[0] || 0, p.axes[1] || 0) > .5 || Math.hypot(p.axes[2] || 0, p.axes[3] || 0) > .5;
    const g = this.gp = all.find(busy) ?? all.find(p => p.index === this.id) ?? all[0];
    if (g.index !== this.id) { this.id = g.index; this.kind = this.family(g.id); this.prompts(); this.status(); }
    if (busy(g)) this.use(true);
    const b = i => { const q = g.buttons[i]; return !!q && (q.pressed || q.value > .4); };
    const sw = Save.o.swap ? 2 : 0; let [x, y] = stick(g.axes[sw], g.axes[sw + 1]); y = -y; [this.lx, this.ly] = Save.o.look ? stick(g.axes[2 - sw], g.axes[3 - sw]) : [0, 0]; this.live(g);
    if (b(14)) x = -1; if (b(15)) x = 1; if (b(12)) y = 1; if (b(13)) y = -1;
    if (g.mapping !== 'standard' && g.axes.length > 9 && Math.abs(g.axes[9]) <= 1.01) { const a = Math.round((g.axes[9] + 1) * 3.5) * Math.PI / 4; x = Math.sin(a); y = Math.cos(a); } // hat-switch d-pads
    const down = g.buttons.map((_, i) => b(i)), fresh = down.findIndex((d, i) => d && !this.down?.[i]); this.down = down; if (this.grab) { this.letGo(); if (fresh >= 0) { const f = this.grab; this.grab = null; this.quiet = true; f(fresh); } return; } if (this.quiet) { if (down.some(Boolean)) return; this.quiet = false; }
    const B = bind(), act = {}, hit = {}; for (const a in B) { act[a] = B[a].some(b); hit[a] = act[a] && !this.was[a]; } act.ok = b(0); act.back = b(1); hit.ok = act.ok && !this.was.ok; hit.back = act.back && !this.was.back; this.was = act;
    if (Object.values(hit).some(Boolean)) { G.audio.start(); if (G.audio.c?.state === 'suspended' && !this.told) { this.told = true; setTimeout(() => { if (G.audio.c.state !== 'running') G.ui.toast('Sound is off', 'Click the game once to turn it on'); }, 600); } }
    const layer = LAYERS.find(([s]) => $(s)?.hidden === false);
    if (layer) { this.letGo(); if (fresh === 4 || fresh === 5) this.turn($(layer[0]), fresh === 4 ? -1 : 1); this.menu(layer, x, y, hit, now); return; }
    this.rep = null; Input.pad.x = x; Input.pad.y = y;
    for (const a in B) { if (hit[a]) { Input.press(a); this.held[a] = true; } else if (!act[a] && this.held[a]) { Input.release(a); this.held[a] = false; } }
  },

  /** Shoulder buttons turn to the next page of a menu. */
  turn(root, d) { const t = [...root.querySelectorAll('[role=tab]')], i = t.findIndex(e => e.getAttribute('aria-selected') === 'true'); if (t.length) t[(i + d + t.length) % t.length].click(); },
  /** What the controller is sending, for the Controls page. */
  live(g) { const e = $('#o-live'); if (!e || e.offsetParent === null) return; const n = v => (Math.abs(v) < .005 ? 0 : v).toFixed(2), on = g.buttons.map((b, i) => b.pressed || b.value > .1 ? NAMES[this.kind][i] ?? 'Button ' + (i + 1) : 0).filter(Boolean); e.textContent = `${on.length ? on.join(', ') : 'No buttons'}. Left ${n(g.axes[0] ?? 0)}, ${n(g.axes[1] ?? 0)}. Right ${n(g.axes[2] ?? 0)}, ${n(g.axes[3] ?? 0)}`; },
  items(root) { return [...root.querySelectorAll('button,select,input:not([type=file])')].filter(e => !e.disabled && e.offsetParent !== null); },
  menu([sel, back], x, y, hit, now) {
    const root = $(sel), items = this.items(root); if (!items.length) return;
    let f = items.includes(document.activeElement) ? document.activeElement : null; const go = e => { e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'nearest' }); };
    if (!f && this.on) { f = root.querySelector('.go:not(:disabled)') ?? items[0]; if (f.offsetParent === null) f = items[0]; go(f); }
    const d = Math.abs(x) > .55 && Math.abs(x) > Math.abs(y) ? (x > 0 ? 'r' : 'l') : Math.abs(y) > .55 ? (y > 0 ? 'u' : 'd') : null;
    if (d !== this.rep) { this.rep = d; this.repT = now + 380; this.repN = 0; if (d) this.move(f, d, items, go); } else if (d && ++this.repN > 5 && now > this.repT) { this.repT = now + 120; this.move(f, d, items, go); }
    if (hit.ok) { if (f?.tagName === 'SELECT') this.move(f, 'r', items, go); else f?.click(); }
    else if (hit.back && back) { $(back).click(); }
    else if (hit.pause) { if (sel === '#pause') $('#p-go').click(); else if (sel === '#title') $('#t-go').click(); }
  },
  move(f, d, items, go) {
    if (!f) return; const s = d === 'r' ? 1 : -1, side = d === 'l' || d === 'r';
    if (side && f.tagName === 'SELECT') { const n = clamp(f.selectedIndex + s, 0, f.options.length - 1); if (n !== f.selectedIndex) { f.selectedIndex = n; f.dispatchEvent(new Event('change', { bubbles: true })); G.audio.fx('ui'); } return; }
    if (side && f.type === 'range') { f.value = +f.value + s * Math.max(5, +f.step || 1); f.dispatchEvent(new Event('input', { bubbles: true })); G.audio.fx('ui'); return; }
    // Nearest control in that direction.
    const a = f.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2; let best = null, bs = 1e9;
    for (const e of items) { if (e === f) continue; const r = e.getBoundingClientRect(), dx = r.left + r.width / 2 - ax, dy = r.top + r.height / 2 - ay, al = { l: -dx, r: dx, u: -dy, d: dy }[d]; if (al < 6) continue; const gap = side ? Math.max(0, r.top - a.bottom, a.top - r.bottom) : Math.max(0, r.left - a.right, a.left - r.right), q = al + gap * 3 + (side ? Math.abs(dy) : Math.abs(dx)) * .2; if (side && gap > 0) continue; if (q < bs) { bs = q; best = e; } }
    // Off the bottom, start again at the top, and the other way about.
    if (!best && !side) { const up = d === 'u'; for (const e of items) { if (e === f) continue; const r = e.getBoundingClientRect(), y = r.top + r.height / 2; if (up ? y <= ay + 6 : y >= ay - 6) continue; const gap = Math.max(0, r.left - a.right, a.left - r.right), q = (up ? -y : y) + gap * 6; if (q < bs) { bs = q; best = e; } } }
    if (best) { go(best); G.audio.fx('tick', 0); }
  },

  /** Every hit, slam and boom already shakes the camera, so vibration follows the shake. */
  rumble(now) {
    const m = G.mode === 'play' || G.mode === 'cut' || G.mode === 'win' ? G.shake : 0; this.buzz = Math.max(this.buzz, Save.o.vibhurt ? 0 : m, G.buzz ?? 0); G.buzz = 0; if (now < this.buzzT) return; const v = this.buzz; this.buzz = 0; this.buzzT = now + 90;
    if (v < .04 || !this.on || !Save.o.vib) return; const s = clamp(v * 1.3) * Save.o.vib; try { this.gp?.vibrationActuator?.playEffect?.('dual-rumble', { duration: 130, strongMagnitude: s, weakMagnitude: Math.min(1, s * .7 + .1 * Save.o.vib) })?.catch?.(() => {}); } catch { /* no motors */ }
  },
};
