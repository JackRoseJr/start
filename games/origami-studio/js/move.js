// Move the chosen thing with arrow buttons or the keyboard. R takes a picture.
import * as THREE from 'three';
import { el, $ } from './ui.js';
import { prefs, setPref } from './prefs.js';

const stepSize = () => (prefs.bigstep ? 0.6 : 0.2);
const clamp = (v, a, b) => Math.max(a, Math.min(b, Math.round(v * 1000) / 1000));

export class Mover {
  constructor(app) {
    this.app = app;
    this.dirty = false;
    this.pad = $('#pad');
    this.toggle = $('#padtoggle');
    const arrow = (face, label, id, d) => {
      const b = el('button', '', face);
      b.type = 'button';
      b.dataset.id = id;
      b.setAttribute('aria-label', label);
      let timer = 0;
      const stop = () => { clearTimeout(timer); this.done(); };
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const again = (wait) => { this.nudge(...d); timer = setTimeout(() => again(110), wait); };
        again(380);
      });
      for (const end of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(end, stop);
      b.addEventListener('click', (e) => { if (e.detail === 0) { this.nudge(...d); this.done(); } });
      b.addEventListener('contextmenu', (e) => e.preventDefault());
      return b;
    };
    this.pad.append(
      arrow('⤒', 'higher', 'move-higher', [0, 1, 0]), arrow('▲', 'back', 'move-back', [0, 0, 1]), arrow('⤓', 'lower', 'move-lower', [0, -1, 0]),
      arrow('◀', 'left', 'move-left', [-1, 0, 0]), arrow('▼', 'front', 'move-front', [0, 0, -1]), arrow('▶', 'right', 'move-right', [1, 0, 0]));
    this.name = el('div', 'pad-name');
    this.toggle.addEventListener('click', () => { setPref('arrows', !prefs.arrows); this.show(); });
    window.addEventListener('keydown', (e) => this.key(e));
    window.addEventListener('keyup', (e) => { if (e.key.startsWith('Arrow') || e.key.startsWith('Page')) this.done(); });
  }

  // The thing the arrows would move right now, or null.
  target() {
    const app = this.app, d = app.doc;
    if (app.mode === app.modes.animate) {
      const actor = d.actors.find((a) => a.id === app.sel) || (d.actors.length === 1 ? d.actors[0] : null);
      return actor && { actor };
    }
    if (app.mode === app.modes.set) {
      const prop = app.modes.set.prop;
      return prop ? { prop } : null;
    }
    if (app.mode === app.modes.make && !app.modes.make.folding) {
      const piece = app.modes.make.piece;
      return piece ? { piece } : null;
    }
    return null;
  }

  show() {
    const app = this.app;
    const has = !app.player.playing && !app.exporting && !app.tutorial.running && !!this.target();
    this.toggle.hidden = !has;
    this.pad.hidden = !has || !prefs.arrows;
    this.toggle.classList.toggle('on', !!prefs.arrows);
    if (has) {
      const t = this.target();
      const text = t.actor ? t.actor.def.name || 'Friend' : t.prop ? app.library.nameOf(t.prop.k) || 'Thing' : 'Piece';
      if (this.name.textContent !== text) this.name.textContent = text;
    }
  }

  // right, up, away: steps as the child sees them on screen
  nudge(right, up, away) {
    const app = this.app, t = this.target();
    if (!t || app.player.playing || app.exporting) return false;
    const th = app.engine.cam.theta;
    const delta = new THREE.Vector3(Math.cos(th) * right - Math.sin(th) * away, up, -Math.sin(th) * right - Math.cos(th) * away).multiplyScalar(stepSize());
    if (t.actor) {
      const a = t.actor, rec = app.actors.get(a.id);
      app.sel = a.id;
      const part = app.modes.animate.selectedPart();
      if (part) {
        // express the step in the part's parent so "left" stays left
        rec.obj.updateMatrixWorld(true);
        const parent = part.group.parent;
        const q = parent.getWorldQuaternion(new THREE.Quaternion()).invert();
        const s = parent.getWorldScale(new THREE.Vector3());
        delta.multiplyScalar(0.4).applyQuaternion(q).divide(s);
        const tweak = app.modes.animate.tweak(a, part.key);
        tweak.p = tweak.p.map((v, i) => clamp(v + delta.getComponent(i), -4, 4));
      } else {
        a.pose.p = [clamp(a.pose.p[0] + delta.x, -12, 12), clamp(a.pose.p[1] + delta.y, 0, 6), clamp(a.pose.p[2] + delta.z, -12, 12)];
      }
      app.applyPose(rec, a.pose);
      app.modes.animate.markPart();
    } else if (t.prop) {
      const p = t.prop.p;
      t.prop.p = [clamp(p[0] + delta.x, -19, 19), clamp(p[1] + delta.y, -1, 10), clamp(p[2] + delta.z, -19, 19)];
      const mesh = app.world.propMeshes.find((m) => m.userData.prop === t.prop.id);
      if (mesh) app.world.placeProp(mesh, t.prop);
      app.modes.set.mark();
    } else {
      const p = t.piece.p;
      t.piece.p = [clamp(p[0] + delta.x, -5, 5), clamp(p[1] + delta.y, -0.3, 6), clamp(p[2] + delta.z, -5, 5)];
      const make = app.modes.make;
      make.holder()?.position.set(...t.piece.p);
      make.mark();
    }
    this.dirty = true;
    return true;
  }

  // One undo step per press (or per held button).
  done() {
    if (!this.dirty) return;
    this.dirty = false;
    this.app.commit();
    if (this.app.mode === this.app.modes.animate) {
      this.app.modes.animate.onion();
      this.app.emit('moved');
    }
  }

  key(e) {
    const app = this.app;
    const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
    if (typing || !app.ready || app.flat.open || !$('#sheet').hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    if (app.exporting || app.player.playing || app.menus.open) return;
    if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      if (!e.repeat && app.mode === app.modes.animate) app.modes.animate.snap();
      return;
    }
    const step = {
      ArrowLeft: [-1, 0, 0], ArrowRight: [1, 0, 0], PageUp: [0, 1, 0], PageDown: [0, -1, 0],
      ArrowUp: e.shiftKey ? [0, 1, 0] : [0, 0, 1], ArrowDown: e.shiftKey ? [0, -1, 0] : [0, 0, -1],
    }[e.key];
    if (!step) return;
    e.preventDefault();
    this.nudge(...step);
  }
}
