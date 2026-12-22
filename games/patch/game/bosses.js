// Patch's bosses and their arenas.
import { V, G, TAU, rng } from '../../twirl-engine/core.js';
import { arena, disc, HopBoss, ServeBoss, LureBoss, Lure } from '../../twirl-engine/bosses.js';
import { TH } from './themes.js';
import { Bucket, Granny, Molar } from './cast.js';

const arc = (n, f) => { for (let i = 0; i < n; i++) f(Math.PI * (.55 + i / (n - 1) * .9), i); };
export function buildBoss(id) {
  const R = rng(5);
  if (id === 'b1') return arena('blaze', { floor: {}, make: () => new HopBoss('Lord Bucket the Bottomless', new Bucket()), deco: b => {
    arc(30, (a, i) => { const r = 12.4 + (i % 3) * 1.5; b.inst(i % 5 === 4 ? 'maple' : 'corn', Math.sin(a) * r, i % 5 === 4 ? -2 : -.6, Math.cos(a) * r, i % 5 === 4 ? 1.1 : 1.3); }); for (const [x, z, s] of [[-8.6, -7.4, 1], [8.6, -7.4, 1]]) b.inst('jackBig', x, -.1, z, s, x < 0 ? .5 : -.5); b.inst('scarecrow', -4.6, -.1, -10.9, 1.5, .1); b.inst('scarecrow', 4.6, -.1, -10.9, 1.5, -.1); for (const [x, z] of [[-10.2, -3], [10.2, -3], [-6.6, -9.6], [6.6, -9.6]]) b.inst('hay', x, -.05, z, 1.1);
    for (let i = 0; i < 120; i++) { const a = R() * TAU, r = 9.7 + R() * 1.1; if (Math.cos(a) > .5 && R() < .6) continue; b.inst(['weed', 'pumpB', 'weed', 'daisy', 'weed'][i % 5], Math.sin(a) * r, -.05, Math.cos(a) * r, .8); }
  } });
  if (id === 'b2') return arena('brew', { floor: { path: 0x9dff6a }, cam: [8, 15.5], look: 2.1, make: () => new ServeBoss('Granny Ladle', new Granny()), deco: b => {
    disc(b, 0, 1.3, -10.6, 3.6, 5, { ...TH.brew.looks.wood, a: 0xa8845a }, { rough: .3 }); arc(20, (a, i) => { const r = 15 + R() * 7; b.inst(['gnarl', 'dead2', 'gnarl', 'mush'][i % 4], Math.sin(a) * r, -4.6, Math.cos(a) * r, i % 4 === 3 ? 5 : 1.25); }); b.inst('hut', -11.5, -4.4, -15, 1.5, .4); b.inst('hut', 11.5, -4.4, -15, 1.4, -.4); for (const s of [-1, 1]) { b.inst('cauldron', s * 5.4, -.05, -9.0, 1.7); b.inst('bottle', s * 7.4, -.05, -7.3, 1.6); b.inst('mush', s * 9.2, -.05, -4.8, 1.6); }
    for (let i = 0; i < 90; i++) { const a = R() * TAU, r = 9.8 + R() * 1.1; if (Math.cos(a) > .5 && R() < .6) continue; b.inst(['weedG', 'fern', 'weedG', 'mush', 'cattail'][i % 5], Math.sin(a) * r, -.05, Math.cos(a) * r, .7); }
  } });
  return arena('clinic', { floor: { path: 0xff6aa8 }, cam: [8.4, 16], look: 2.2, deco: b => {
    arc(26, (a, i) => b.inst(i % 2 ? 'manor' : 'spire', Math.sin(a) * (20 + R() * 18), -10 - R() * 8, Math.cos(a) * (18 + R() * 16), 1.1 + R() * .5, 0)); for (let i = 0; i < 5; i++) b.inst('cog', (i - 2) * 6, 1 + (i % 2) * 2.4, -13.5 - (i % 2), 1.3 + (i % 3) * .3, 0); for (const s of [-1, 1]) { b.inst('tooth', s * 11.4, -1.2, -6.4, 1.4, -s * .4); b.inst('brush', s * 8.2, -1, -10.4, 1.4, -s * .3); }
  }, make: () => { const L = [V(-7.6, 0, -3.4), V(7.6, 0, -3.4), V(0, 0, -8.8)].map(q => G.addEnt(new Lure(q))); G.gfx.lampPos = L.map(l => V(l.p.x, 3, l.p.z + 1)); return new LureBoss('Dr. Grimsby Molar', new Molar(), L); } });
}
