// Loads one expedition and keeps it alive. Produced by Jack Orville Rose Jr
import { T, clamp, lerp, json, tex, damp } from './util.js';
import { G, U, Sky } from './gfx.js';
import { Land, Water } from './land.js';
import { Flora } from './flora.js';
import { LEVELS } from './levels.js';
let SJ = null; export const world = { cur: null };
export class World {
  async load(id, o = {}) {
    world.cur = this; this.id = id; const L = this.L = { ...LEVELS[id], ...(LEVELS[id].alt?.[o.weather] || {}) }; const P = o.onp || (() => { }); this.animals = []; SJ ||= await json('assets/sky/sky.json'); U.uNoise.value ||= await tex('assets/tex/noise.jpg');
    P(.05, 'Reading the light'); G.sky ||= new Sky(); const info = L.night ? L.night : SJ[L.sky]; await G.sky.set(L.sky, info, { gain: L.gain, sun: L.sun, ground: L.ground0, night: !!L.night, sunTint: L.sunTint }); U.uAmb.value = L.ambK ?? 1; U.uCloud.value = L.cloud ?? 0; U.uWet.value = L.wet ?? 0; U.uSnow.value = L.snow ?? 0; U.uWind.value.set(.86, .5, L.wind, .5); G.post.key = L.key ?? .16; G.post.sat = L.sat ?? 1; G.post.con = L.con ?? 1; G.post.auto = L.auto ?? .55; G.post.ref = L.ref ?? 1; G.post.tint.set(...(L.tint || [1, 1, 1]));
    const f = L.fog; G.fu.uFog.value.set(f[0], f[1], f[2], f[3]); G.fu.uFog2.value.set(...L.fog2); G.fu.uFogAmb.value.set(...L.amb); G.fu.uAur.value = L.night ? 1 : 0;
    P(.12, 'Laying out the ground'); await 0; this.land = new Land(L); await this.land.build(); this.water = this.land.w !== null ? new Water(L.waterO || {}, this.land) : null; await this.water?.load(G.sky);
    this.flora = new Flora(this.land); let k = 0; await this.flora.build(L.flora, n => P(.2 + .5 * (++k / L.flora.length), 'Growing ' + n));
    G.farC = new T.Vector3(0, 0, 0); G.farR = L.farR ?? 300; G.dirtyFar = 2; G.onOver = (c, cam) => { this.water?.over(c, cam); this.onOver?.(c, cam); }; G.snap = 4;
    if (o.animals !== false && L.cast) { const { Fauna } = await import('./brain.js'); this.fauna = new Fauna(this); await this.fauna.load((a, n) => P(.7 + .28 * a, n)); }
    P(1, 'Ready');
  }
  place(dt, cm) { const c = cm || G.cam; c.updateMatrixWorld(); this.land.update(c); this.flora.update(c); }
  update(dt) { U.uTime.value += dt; this.fauna?.update(dt); this.place(dt); }
  dispose() { this.fauna?.dispose(); this.water?.dispose(); this.flora.dispose(); this.land.dispose(); world.cur = null; }
}
