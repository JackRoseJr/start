// Level doorways for a hub world: locked or open, name card, entering. The game draws them.
import { G, Save, Input } from './core.js';
import { GAME } from './game.js';

/** A level opens when the previous world's boss is beaten; a boss, last in its row, opens when the rest of its world is done. */
export const unlocked = id => { const l = GAME.levels[id]; if (l?.act) return !l.needs || Save.has(l.needs); for (let w = 0; w < GAME.order.length; w++) { const row = GAME.order[w], i = row.indexOf(id); if (i < 0) continue; if (w > 0 && !Save.has('b' + w)) return false; return i < row.length - 1 || row.slice(0, -1).every(x => Save.past(x)); } return false; };
export class Portal {
  constructor(p, id, w, big) {
    this.p = p.clone(); this.id = id; this.s = big ? 1.3 : 1; this.open = unlocked(id); this.m = GAME.skins.portal(p, w, { open: this.open, done: Save.has(id), big, s: this.s, id }); this.g = this.m.g; G.scene.add(this.g);
    const r = .7 * this.s, z = this.m.back ?? .3; G.world.add({ x0: p.x - (this.m.hw ?? r), x1: p.x + (this.m.hw ?? r), z0: p.z - r - z, z1: p.z + r - z, y0: p.y, y1: p.y + 4 * this.s });
  }
  update(dt) { this.m.update?.(this, dt); const p = G.player; if (G.mode !== 'play') return; const d = Math.hypot(p.pos.x - this.p.x, p.pos.z - this.p.z - 1); this.d = d; if (d < 2.3 * this.s && !G.ents.some(e => e !== this && e instanceof Portal && e.d < d)) { G.near = this; if ((Input.take('use') || p.spinT > .38) && this.open) G.game.enter(this.id, this); else if (!this.open && p.spinT > .38) G.audio.fx('bonk'); } }
  reset() { }
}
