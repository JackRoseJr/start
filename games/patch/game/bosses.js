// Patch's bosses and their arenas.
import { V, G, TAU, rng } from '../../twirl-engine/core.js';
import { arena, disc, HopBoss, ServeBoss, LureBoss, Lure } from '../../twirl-engine/bosses.js';
import { TH } from './themes.js';
import { Bucket, Granny, Molar } from './cast.js';
import { Inkwell, Jumbles, King } from './cast2.js';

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
  if (id === 'b4') return arena('bay', { floor: { ...TH.bay.looks.wood, path: 0x7af0e0 }, cam: [8, 15.5], look: 2.1, make: () => new ServeBoss('Admiral Inkwell', new Inkwell(), 5), deco: b => {
    disc(b, 0, 1.3, -10.6, 3.6, 5, TH.bay.ground, { rough: .5 }); arc(18, (a, i) => { const r = 16 + R() * 8; b.inst(['stack', 'mast', 'stack', 'wreck'][i % 4], Math.sin(a) * r, -4.8, Math.cos(a) * r, 1.3 + R() * .6); }); b.inst('light', -15, -4, -20, 1, 0); for (const s of [-1, 1]) { b.inst('barrel', s * 5.6, -.05, -8.8, 1.3); b.inst('crates', s * 7.6, -.05, -7.2, 1.1); b.inst('anchor', s * 9.4, -.05, -4.4, 1.2); b.inst('dockL', s * 9.9, -.05, .6, 1.1); }
    for (let i = 0; i < 70; i++) { const a = R() * TAU, r = 9.8 + R() * 1.1; if (Math.cos(a) > .5 && R() < .6) continue; b.inst(['weedS', 'star5', 'weedS', 'coralB', 'coral'][i % 5], Math.sin(a) * r, -.05, Math.cos(a) * r, .7); }
  } });
  if (id === 'b5') return arena('fair', { floor: { ...TH.bigtop.ground, path: 0xff5a7a }, make: () => new HopBoss('Jolly Jumbles', new Jumbles(), 5), deco: b => {
    arc(16, (a, i) => { const r = 15 + (i % 3) * 3; b.inst(['tent', 'lolly', 'tent', 'booth'][i % 4], Math.sin(a) * r, -1.4, Math.cos(a) * r, 1.3); }); b.inst('ferris', 13, -2, -20, 1.1, -.2); b.inst('tentBig', -13, -2, -20, 1, .2); for (const s of [-1, 1]) { b.inst('cane', s * 8.8, -.05, -6.8, 1.2); b.inst('horseP', s * 6.4, -.05, -9.4, 1.1); b.inst('balloons', s * 10, -.05, -3, 1.2); b.inst('bunting', s * 3.6, -.05, -10.4, 1.1, 0); }
    for (let i = 0; i < 90; i++) { const a = R() * TAU, r = 9.7 + R() * 1.1; if (Math.cos(a) > .5 && R() < .6) continue; b.inst(['weedC', 'daisy', 'weedC', 'pumpB', 'weedC'][i % 5], Math.sin(a) * r, -.05, Math.cos(a) * r, .8); }
  } });
  if (id === 'b6') return arena('palace', { floor: { path: 0xc05a7a }, cam: [8.4, 16], look: 2.2, deco: b => {
    arc(24, (a, i) => b.inst(['dome', 'crag', 'dome', 'rocket'][i % 4], Math.sin(a) * (19 + R() * 16), -6 - R() * 7, Math.cos(a) * (17 + R() * 15), 1.5 + R() * .7)); for (const s of [-1, 1]) { b.inst('wedge', s * 9.4, -.1, -7.2, 1.1, s < 0 ? .4 : 2.5); b.inst('sugar', s * 10.2, -.2, -3.2, 1.3); b.inst('flag', s * 4, -.05, -10.3, 1.4, 0); }
  }, make: () => { const L = [V(-7.6, 0, -3.4), V(7.6, 0, -3.4), V(0, 0, -8.8)].map(q => G.addEnt(new Lure(q))); G.gfx.lampPos = L.map(l => V(l.p.x, 3, l.p.z + 1)); return new LureBoss('King Nibbleton XIII', new King(), L, 6); } });
  return arena('clinic', { floor: { path: 0xff6aa8 }, cam: [8.4, 16], look: 2.2, deco: b => {
    arc(26, (a, i) => b.inst(i % 2 ? 'manor' : 'spire', Math.sin(a) * (20 + R() * 18), -10 - R() * 8, Math.cos(a) * (18 + R() * 16), 1.1 + R() * .5, 0)); for (let i = 0; i < 5; i++) b.inst('cog', (i - 2) * 6, 1 + (i % 2) * 2.4, -13.5 - (i % 2), 1.3 + (i % 3) * .3, 0); for (const s of [-1, 1]) { b.inst('tooth', s * 11.4, -1.2, -6.4, 1.4, -s * .4); b.inst('brush', s * 8.2, -1, -10.4, 1.4, -s * .3); }
  }, make: () => { const L = [V(-7.6, 0, -3.4), V(7.6, 0, -3.4), V(0, 0, -8.8)].map(q => G.addEnt(new Lure(q))); G.gfx.lampPos = L.map(l => V(l.p.x, 3, l.p.z + 1)); return new LureBoss('Dr. Grimsby Molar', new Molar(), L); } });
}
