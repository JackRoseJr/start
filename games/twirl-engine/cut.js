// Cutscenes: who stands where, what they say, and how the camera frames them.
import { V, G, Input, Save, damp } from './core.js';
const TALK = { slow: 26, normal: 42, fast: 90, instant: 1e6 };
import { GAME } from './game.js';

const hush = () => { try { window.speechSynthesis?.cancel(); } catch { /* no voices */ } };
/** Say a line with the browser's own voice, pitched to suit whoever is speaking. */
function aloud(who, t) { hush(); const o = Save.o; if (!o.aloud || o.mute || !window.speechSynthesis) return; try { const u = new SpeechSynthesisUtterance(t), f = GAME.voices[who]?.f ?? 300; u.lang = 'en'; u.pitch = Math.min(1.9, Math.max(.3, f / 300)); u.rate = { slow: .8, normal: 1, fast: 1.25, instant: 1.4 }[o.talk] ?? 1; u.volume = Math.min(1, o.voice * o.master); window.speechSynthesis.speak(u); } catch { /* no voices */ } }
export class Cut {
  constructor(actors = {}) { this.a = actors; this.done = false; this.cp = G.gfx.cam.position.clone(); this.cl = V(); this.snap = true; }
  /** Actor: {g, h(eye height), talk(sec), face(yaw)} */
  pos(n) { const a = this.a[n]; return V(a.g.position.x, a.g.position.y + (a.h ?? 1.2), a.g.position.z); }
  play(lines) { this.L = lines; this.i = -1; G.mode = 'cut'; G.cut = this; G.ui.cut(true); Input.clear(); return new Promise(r => { this.res = r; this.next(); }); }
  next() {
    if (this.done) return; const prev = this.L[this.i]; prev?.out?.(this); this.i++; const l = this.L[this.i]; if (!l) return this.finish(); l.do?.(this); this.n = 0; this.rest = 0; this.hold = l.t ? 0 : l.wait ?? 1; this.shot(l); G.ui.say(l.who, ''); this.back = null; if (l.t) { if (this.i === 0 || !this.told) G.log = []; this.told = true; G.log.push([l.who, l.t]); aloud(l.who, l.t); }
  }
  /** Skipping loses the scene, so it takes two presses. */
  trySkip() { if (this.arm > 0) return this.finish(true); this.arm = 3; G.ui.skip(true); }
  /** Step back and forth through lines already spoken. */
  look(d) { let j = this.back ?? this.i; do j += d; while (j >= 0 && j < this.i && !this.L[j].t); if (j < 0) return; const l = this.L[Math.min(j, this.i)]; if (j >= this.i) { this.back = null; G.ui.say(l.who, (l.t ?? '').slice(0, Math.floor(this.n))); } else { this.back = j; G.ui.say(l.who, l.t, true); } }
  shot(l) { const cur = l.cam ?? (l.who && this.a[l.who] ? 'auto' : null); if (!cur) return; this.auto = cur === 'auto' ? l : null; if (cur === 'auto') { const p = this.pos(l.who), a = this.a[l.who], y = a.g.rotation.y, d = a.d ?? 2.9, s = l.side ?? .45; this.tp = V(p.x + Math.sin(y + s) * d, p.y + .15, p.z + Math.cos(y + s) * d); this.tl = V(p.x, p.y - .12, p.z); } else { this.tp = V(...cur[0]); this.tl = V(...cur[1]); } this.drift = l.drift; if (!l.ease) { this.cp.copy(this.tp); this.cl.copy(this.tl); } }
  update(dt) {
    const l = this.L[this.i]; if (!l || this.done) return; let go = Input.take('jump') || Input.take('use') || Input.take('spin') || this.tap; this.tap = false; if (Input.take('pause')) return this.trySkip(); if (this.arm > 0 && (this.arm -= dt) <= 0) G.ui.skip(false); this.t = (this.t ?? 0) + dt;
    const x = Input.x < -.6 || this.earlier ? -1 : Input.x > .6 ? 1 : 0; this.earlier = false; if (x !== this.px) { this.px = x; if (x) this.look(x); } if (this.back != null) { if (go) this.look(1); go = false; }
    if (this.back != null) { /* reading an earlier line */ } else if (l.t) { if (this.n < l.t.length) { const was = Math.floor(this.n); this.n = go ? l.t.length : Math.min(l.t.length, this.n + dt * TALK[Save.o.talk]); const k = Math.floor(this.n); if (k !== was) { G.ui.say(l.who, l.t.slice(0, k)); if (k % 3 === 0 && /[a-z]/i.test(l.t[k - 1] ?? '')) G.audio.fx('say', GAME.voices[l.who]); this.a[l.who]?.talk?.(.16); } } else if (go) this.next(); else if (Save.o.auto && !(Save.o.aloud && window.speechSynthesis?.speaking) && (this.rest = (this.rest ?? 0) + dt) > 1.5 + l.t.length * .035) this.next(); } else { this.hold -= dt; if (this.hold <= 0 || go) this.next(); }
    if (this.done) return; if (this.auto) { const c = this.cp.clone(), q = this.cl.clone(), m = this.tp.clone(); this.shot({ ...this.auto, cam: 'auto', ease: 1 }); if (m.distanceTo(this.tp) < 1.5) { this.cp.copy(c); this.cl.copy(q); } else { this.cp.copy(this.tp); this.cl.copy(this.tl); } } if (this.drift) this.tp.addScaledVector(V(...this.drift), dt); for (const c of ['x', 'y', 'z']) { this.cp[c] = damp(this.cp[c], this.tp[c], 2.4, dt); this.cl[c] = damp(this.cl[c], this.tl[c], 2.8, dt); }
  }
  finish(skip) { if (this.done) return; if (skip) for (let j = this.i; j < this.L.length; j++) { if (j > this.i) this.L[j].do?.(this); this.L[j].out?.(this); } this.done = true; G.cut = null; hush(); G.ui.skip(false); G.ui.cut(false); Input.clear(); this.res(); }
}
export const hero = () => { const p = G.player; return { g: p.g, h: 1.22, d: 2.7, talk: s => { p.m.talk = s; } }; };
export const buddy = () => { const w = G.player.w; return { g: w.g, h: .02, d: 2.1, talk: s => { w.talk = s; } }; };
export const place = (x, y, z, yaw) => { const p = G.player; p.pos.set(x, y, z); p.vel.set(0, 0, 0); p.yaw = yaw; p.face = yaw; p.g.position.copy(p.pos); p.g.rotation.y = yaw; };
export const buddyAt = (x, y, z, f = 0) => { const p = G.player; p.wickTo = V(x, y, z); p.wickFace = f; };
export const release = () => { const p = G.player; p.anim = null; p.face = null; p.wickTo = null; p.wickFace = null; };
/** Put a flying or floating character on set. Move it by setting .to. */
export const actor = (m, x, y, z, ry, o = {}) => { m.g.position.set(x, y, z); m.g.rotation.y = ry; G.scene.add(m.g); const h = { g: m.g, h: 1.55, d: 3.7, talk: s => { m.talk = s; }, m, to: null, ...o }; const e = G.addEnt({ update(dt) { m.anim(dt, 0); if (h.to) { for (const c of ['x', 'y', 'z']) m.g.position[c] = damp(m.g.position[c], h.to[c], 2.2, dt); m.g.position.y += Math.sin(G.time * 2) * .003; } }, reset() { } }); h.kill = () => { e.rm = true; G.scene.remove(m.g); }; return h; };
/** Boss scenes: lines may use who: 'boss'. frame = {h, d} for close-ups. */
export async function bossScene(boss, key, frame, lines) {
  const p = G.player; place(0, .02, 4.2, Math.PI); buddyAt(1.2, 1.9, 4.2, Math.PI); p.wp.set(1.2, 1.9, 4.2);
  await new Cut({ hero: hero(), buddy: buddy(), [key]: { g: boss.g, ...frame, talk: s => { boss.m.talk = s; } } }).play([{ cam: [[7, 5, 12], [0, 2, -4]], wait: 1.4, drift: [-1.4, 0, -.5] }, ...lines.map(l => l.who === 'boss' ? { ...l, who: key } : l)]); release();
}
export async function winScene(lines) { const p = G.player; place(0, .02, 2, 0); buddyAt(1.1, 1.8, 2.1, 0); p.wp.set(1.1, 1.8, 2.1); await new Cut({ hero: hero(), buddy: buddy() }).play([{ cam: [[2.8, 2, 7], [.4, 1.2, 2]], wait: 1.6, do: () => { p.anim = 'dance'; } }, ...lines]); release(); }
