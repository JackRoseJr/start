// Three Halloween worlds: colour, moonlight, ground and what grows where.
import { nature, skyline, pit } from '../../twirl-engine/deco.js';
import { Save } from '../../twirl-engine/core.js';

/** The moon in the sky heals as moon drops come home. */
const found = re => Object.keys(Save.d.done).filter(k => re.test(k)).length;
/** Slices of the moon in the sky, out of 18. The mice eat half once the first story ends. */
export const moonCount = () => !Save.has('b3') ? Math.min(17, found(/^[jsw]\d/)) : Save.has('b6') ? 18 : 9 + Math.floor(found(/^[dcm]\d/) / 2.001);
export const moonBite = () => 1 - moonCount() / 18;
const bite = moonBite;
const acres = nature({
  bank: [['weed', 2.8, 0, 3.2, .9, 1.7], ['daisy', .7, .1, 2.6, .9, 1.5], ['pumpA', .22, .4, 3.6, .7, 1.4], ['pumpB', .26, .2, 2.6, .8, 1.3], ['pumpG', .1, .4, 3.4, .8, 1.3], ['jack', .16, .4, 3, .8, 1.35], ['bramble', .22, .5, 4, .8, 1.5], ['fence', .1, .35, .7, .95, 1.1, .02], ['eyes', .07, 1.6, 4.5, .9, 1.3, 0], ['rock', .07, .6, 4, .5, 1.1]],
  back: [['corn', 1.5, 3, 8, .9, 1.25], ['corn', .7, 6, 13, 1.1, 1.5], ['maple', .12, 5, 13, .9, 1.35], ['mapleR', .06, 5, 12, .9, 1.4], ['dead', .1, 3.4, 9, .9, 1.35], ['hay', .07, 1.8, 5, .85, 1.15, .05], ['scarecrow', .05, 1.8, 3.6, 1, 1.25, .02]],
  floor: [['weed', 3, 0, 1.2, .5, 1], ['daisy', .3, 0, .8, .6, 1], ['pumpB', .05, .1, .4, .5, .7]], post: 'dead',
});
const graves = nature({
  bank: [['weedG', 2.4, 0, 3, .9, 1.6], ['grave', .34, .3, 3.6, .9, 1.35, .04], ['grave2', .28, .3, 3.8, .9, 1.3, .04], ['iron', .16, .3, .6, .95, 1.1, .02], ['urn', .08, .5, 2.4, .8, 1.1], ['candles', .13, .2, 2, .9, 1.4, .02], ['bramble', .16, .6, 4, .8, 1.3], ['eyes', .05, 1.6, 4, .9, 1.3, 0]],
  back: [['obelisk', .09, 2.4, 7, .9, 1.4], ['crypt', .035, 5, 8, 1, 1.3], ['gargoyle', .04, 3.4, 7, .9, 1.4], ['dead', .13, 3, 11, 1, 1.5], ['dead2', .09, 6, 15, 1, 1.4], ['pillar', .06, 3, 8, .9, 1.3], ['pillarB', .08, 1.6, 6, .9, 1.2], ['coffin', .035, 1.4, 3, .9, 1.1, .1]],
  floor: [['weedG', 1.9, 0, 1, .5, .95], ['candles', .05, .05, .3, .7, 1]], post: 'pillarB',
});
const bog = nature({
  bank: [['weedG', 2.2, 0, 3, .9, 1.6], ['cattail', .5, .2, 3, .8, 1.25], ['fern', .45, .3, 4, .7, 1.25], ['mush', .3, .3, 3.4, .7, 1.6], ['cauldron', .07, .5, 2.4, .8, 1.2, .03], ['bottle', .09, .2, 1.8, .8, 1.3, .02], ['rockM', .16, .4, 4, .5, 1.4], ['slimeC', .1, .5, 3.6, .4, .9], ['eyes', .1, 1.4, 4.5, .9, 1.4, 0]],
  back: [['gnarl', .13, 4.5, 13, .8, 1.25], ['dead2', .12, 3.6, 11, .9, 1.3], ['hut', .022, 6.5, 10, 1, 1.25], ['ribs', .02, 5, 9, 1, 1.5], ['mush', .14, 4, 10, 2, 3.4], ['fern', .3, 4, 10, 1.3, 2]],
  floor: [['weedG', 1.4, 0, .9, .5, .9], ['mush', .06, .05, .4, .35, .55]], post: 'mush',
});
const heights = skyline({ far: [['manor', null, .06], ['spire', null, .034]], back: 'cog', side: 'pipe', lamp: ['lamp', 'lampG'], lampH: 1.9 });
const clinic = (b, f, o) => { heights(b, f, o); if (o.pit || o.corner) return; const n = o.cam === 'side' ? (f.d === 'E' ? -1 : 1) : 0; if (n) for (let s = 4; s < f.len; s += 9) { const p = f.at(s + b.R() * 3, n * (o.w / 2 + 2.6)); b.inst(b.R() < .5 ? 'tooth' : 'brush', p.x, p.y - 1.5, p.z, b.r(1.35, 1)); } };

const wood = { mat: ['plank', 'plank'], mo: { ts: .45, ss: .45, bump: .8 }, a: 0xa8744a, b: 0x8a5a3a, side: 0x6a4632, side2: 0x563a2c, lip: null, path: null };
const crypt = { mat: ['tile', 'brick'], mo: { ts: .22, ss: .24, bump: .75 }, a: 0x9a9abc, b: 0x8080a6, path: 0xb0b0ce, side: 0x74749a, side2: 0x5a5a82, lip: 0x6a8a5a };
const TH = {
  acres: {
    top: 0x1d1148, mid: 0x7a3280, low: 0xffa04a, ridge: 0x3a2060, cloud: .5, stars: .8, moon: 1, moonSize: .9885, bite, sun: [.42, .36, -.7], sunCol: 0xffd6a0, sunI: 3, sunGlow: .9, fog: 0xc06a6a, fogSun: 0xffb060, fogD: .0082, fogY: -6, fogH: 4.5, fogLow: .7, rim: 0xffc890, rimI: .55, hemi: [0xd0a8ff, 0x7a5a42], hemiI: 1.75, envI: .75, exp: 1.06, sat: 1.18, tint: [1.02, .99, 1], bloom: .42, rays: .6,
    motes: { n: 300, c: 0xffa040, b: 1.5, v: [.4, -.35, .2], s: .05 }, water: { kind: 'cloud', a: 0x2c1650, b: 0x8a4a7a, sky: 0 }, waterY: -4.8, dust: 0xd8a878, splash: 0xd0a0c8, fire: { c: [0x8dff5a, 0xe0ff9a], b: 2, kind: 0 },
    ground: { mat: ['grass', 'rock'], mo: { ts: .5, ss: .17, bump: .75 }, a: 0x8a7a2c, b: 0xb89a3a, path: 0x9a6240, side: 0x7a4a48, side2: 0x563040, lip: 0xa08a34 }, bank: { mat: ['grass', 'grass'], mo: { ts: .5, ss: .5, bump: .7 }, a: 0x76702c, b: 0xa88a38, side: 0x5a3a3c },
    block: { ...wood }, looks: { crypt, wood }, deco: acres, gapDeco: pit(acres), music: 'acres',
  },
  bog: {
    top: 0x0a1232, mid: 0x1f5a5e, low: 0xa6e07a, ridge: 0x1c4448, cloud: .35, stars: .9, aurora: .35, moon: 1, moonSize: .991, bite, sun: [-.5, .42, -.62], sunCol: 0xe4ffc0, sunI: 2.7, fog: 0x4a8f7c, fogSun: 0xb8f090, fogD: .0092, fogY: -4.5, fogH: 4, fogLow: .8, rim: 0xb8ffc8, rimI: .6, hemi: [0xa8d8ff, 0x6a8a5a], hemiI: 2.15, envI: .85, exp: 1.16, sat: 1.16, tint: [.99, 1.01, 1], bloom: .45, rays: .5,
    motes: { n: 320, c: 0xa8ff6a, b: 1.8, v: [.2, .3, .1], s: .055 }, water: { a: 0x1a4a34, b: 0x4f8a3a, sky: 0x8fd0a0, foam: '.35' }, waterY: -4.2, dust: 0x9ac08a, splash: 0xb8ff8a, fire: { c: [0x6affc8, 0xd8fff0], b: 2, kind: 0 },
    ground: { mat: ['grass', 'rock'], mo: { ts: .5, ss: .17, bump: .75 }, a: 0x3f7a48, b: 0x6aa04a, path: 0x7a6a4a, side: 0x5a5a52, side2: 0x3e4444, lip: 0x5a9a4a }, bank: { mat: ['grass', 'grass'], mo: { ts: .5, ss: .5, bump: .7 }, a: 0x346a44, b: 0x5a9248, side: 0x3e4a3e },
    block: { ...wood, a: 0xd0a878, b: 0xb08a5c, side: 0xa87a54, side2: 0x8a6244 }, looks: { slime: { mat: ['soft', 'rock'], mo: { ts: .12, ss: .2, bump: .5, rough: .08, env: 1.5, rim: .6 }, a: 0x6af04a, b: 0xa8ff5a, path: null, side: 0x3aa84a, side2: 0x2a6a4a, lip: 0x8dff5a }, wood: { ...wood, a: 0xc09a6a, b: 0x9e7a50, side: 0x9a7050, side2: 0x7e5a40 } }, deco: bog, gapDeco: pit(bog), music: 'bog',
  },
  heights: {
    top: 0x120726, mid: 0x5a1a4a, low: 0xff7a3a, ridge: 0x3a1638, cloud: .32, stars: 1, moon: 1, moonSize: .984, bite, sun: [.34, .4, -.74], sunCol: 0xffc8b0, sunI: 2.3, fog: 0x7a2e5a, fogSun: 0xff9a6a, fogD: .0084, fogY: -10, fogH: 7, fogLow: .85, rim: 0xffa8c0, rimI: .7, hemi: [0xd0a8ff, 0x8a4a6a], hemiI: 1.85, envI: .8, exp: 1.12, sat: 1.15, tint: [1.01, .99, 1.01], bloom: .5, rays: .5, lamp: 0xff9a3a, lampI: 34,
    motes: { n: 240, c: 0xffb050, b: 2, v: [.2, .8, .1], s: .05 }, water: { kind: 'cloud', a: 0x3a1450, b: 0xb0507a, sky: 0 }, waterY: -11, dust: 0xc8a0c0, splash: 0xe0a0c8, fire: { c: [0x6affc8, 0xd8fff0], b: 2, kind: 0 },
    ground: { mat: ['tile', 'brick'], mo: { ts: .2, ss: .2, bump: .7, rough: .7 }, a: 0x8a6a94, b: 0xa07ea8, path: 0xb89ac0, side: 0x7a4a72, side2: 0x583658, lip: 0xd8a04a, taper: .04, rough: .08 }, bank: { mat: ['tile', 'brick'], a: 0x7a5a84, b: 0x907098, side: 0x5a3a5a },
    block: { mat: ['plate', 'plate'], mo: { ts: .33, ss: .33, bump: .7, rough: .5, metal: .2, env: 1 }, a: 0x9af0d4, b: 0x74d0b4, side: 0x6ac4a8, side2: 0x4a9a88 }, looks: { metal: { mat: ['plate', 'plate'], mo: { ts: .22, ss: .25, bump: .8, rough: .5, metal: .2, env: 1 }, a: 0xe0ecf0, b: 0xc0d4dc, path: null, side: 0x6ac4a8, side2: 0x4a9488, lip: 0x9af0d4 }, wood: { ...wood } }, deco: heights, gapDeco: pit(heights), music: 'heights',
  },
};
TH.graves = { ...TH.acres, top: 0x0a1040, mid: 0x2a4a90, low: 0x9ad0c8, ridge: 0x24386a, sun: [-.5, .42, -.6], sunCol: 0xdce8ff, sunI: 2.9, fog: 0x6a90b0, fogSun: 0xc8f0e0, fogD: .0074, rim: 0xb8d8ff, hemi: [0xb0c4ff, 0x5f7a6a], hemiI: 2.2, exp: 1.18, motes: { n: 260, c: 0x8affd0, b: 1.6, v: [.15, .25, .1], s: .05 }, water: { kind: 'cloud', a: 0x1a2a5a, b: 0x5a9a9a, sky: 0 }, dust: 0xb0b8d0, tint: [.99, 1, 1.02], ground: { ...TH.acres.ground, ...crypt }, bank: { ...TH.acres.bank, a: 0x3a6a4a, b: 0x5f8f56, side: 0x3e4a56 }, block: { mat: ['brick', 'brick'], mo: { ts: .3, ss: .3, bump: .8 }, a: 0xa8a8c8, b: 0x8c8cb0, side: 0x9090b2, side2: 0x72729a }, deco: graves, gapDeco: pit(graves), music: 'graves' };
TH.blaze = { ...TH.acres, top: 0x3a1450, mid: 0xd04a4a, low: 0xffc04a, ridge: 0x5a2448, sun: [.45, .3, -.66], sunCol: 0xffc27a, sunI: 3.5, fog: 0xe08a5a, fogSun: 0xffd070, hemi: [0xffc0b0, 0x7a5a3a], hemiI: 1.45, music: 'chase' };
TH.woods = { ...TH.acres, top: 0x120c3a, mid: 0x4a3aa0, low: 0xff9a7a, ridge: 0x2c2468, fog: 0x8a6ab8, fogSun: 0xffb890, sunCol: 0xffe0c8, sunI: 2.9, hemi: [0xb8b0ff, 0x6a4a5a], music: 'ride' };
TH.brew = { ...TH.bog, top: 0x1a0c3a, mid: 0x4a2a7a, low: 0x9dff6a, ridge: 0x3a2466, fog: 0x7a7ab0, fogSun: 0xc8ff9a, sunCol: 0xf0e8ff, sunI: 2.8, hemi: [0xc8b0ff, 0x4f8a4a], hemiI: 1.65, aurora: .7, music: 'chase' };
TH.clinic = { ...TH.heights, low: 0x5affc0, mid: 0x3a2a6a, fog: 0x5a5a92, fogSun: 0x9affd8, sunCol: 0xe0f4ff, sunI: 2.4, ground: { ...TH.heights.ground, ...TH.heights.looks.metal }, deco: clinic, gapDeco: pit(clinic), hemi: [0xc0d0ff, 0x6a5a8a] };
TH.sky = { ...TH.heights, top: 0x100a34, mid: 0x5a2a7a, low: 0xffa86a, cloud: .7, fogD: .006, sunI: 2.8, moonSize: .975, fogLow: .4, waterY: -26, fogY: -24, music: 'air' };
TH.hub = { ...TH.acres, top: 0x22124e, mid: 0xa0488a, low: 0xffb060, fogD: .0048, fogLow: .2, moon: 1, moonSize: .9995, bite: 0, sun: [.5, .52, -.42], sunCol: 0xffdcb0, sunI: 3.3, fog: 0xd08a80, fogSun: 0xffc080, music: 'hub', water: { kind: 'cloud', a: 0x3a1e62, b: 0xc0709a, sky: 0 }, waterY: -3.4, hemiI: 1.6 };
TH.hubNight = { ...TH.hub, top: 0x070820, mid: 0x1c1c5a, low: 0x4a3a8a, ridge: 0x1a1844, sun: [-.45, .5, -.6], sunCol: 0xa8b8ff, sunI: 1.7, fog: 0x2e2c66, fogSun: 0x6a6ac0, hemi: [0x8a8cff, 0x3a2f5a], hemiI: 1.25, exp: 1.12, water: { kind: 'cloud', a: 0x12103a, b: 0x3a3a80, sky: 0 }, bloom: .6, music: 'story', lampI: 30 };

// ---------- the second half of each world ----------
const maize = nature({
  bank: [['weed', 2.4, 0, 2.4, .9, 1.7], ['corn', 1, .3, 3, .95, 1.3], ['jack', .13, .2, 1.6, .8, 1.3], ['pumpA', .14, .2, 2, .7, 1.2], ['scarecrow', .05, .4, 1.4, 1, 1.2, .02], ['hay', .09, .5, 1.8, .8, 1, .05], ['candles', .07, .1, .8, .9, 1.3, .02]],
  back: [['corn', 1.4, 2.6, 8, 1.2, 1.7], ['corn', .45, 8, 12, 1.6, 2.1], ['tent', .035, 7, 11, 1, 1.4, .5], ['mill', .02, 9, 13, .8, 1.1, 2], ['dead', .05, 6, 12, 1, 1.4]],
  floor: [['weed', 2.2, 0, .8, .5, .9]], post: 'corn',
});
const crypts = nature({
  bank: [['weedG', 1.2, 0, 2.6, .8, 1.3], ['bones', .28, .1, 3, .8, 1.4, .03], ['candles', .4, .1, 2.6, .9, 1.7, .02], ['urn', .16, .3, 3, .9, 1.3], ['coffin', .08, .8, 3.4, .9, 1.15, .06], ['grave', .12, .4, 3.4, .9, 1.3, .04], ['eyes', .06, 1.4, 4, .9, 1.3, 0]],
  back: [['pillar', .16, 2.2, 6, 1, 1.5], ['pillarB', .1, 1.6, 6, .9, 1.3], ['crypt', .07, 4, 8, 1.1, 1.5], ['gargoyle', .07, 3, 6, 1, 1.5], ['obelisk', .08, 3, 8, 1, 1.6], ['dead2', .05, 7, 14, 1, 1.4]],
  floor: [['weedG', .7, 0, .8, .4, .8], ['candles', .09, .05, .35, .7, 1.1], ['bones', .05, .05, .4, .5, .8]], post: 'pillar',
});
const works = nature({
  bank: [['weedG', 1.6, 0, 3, .8, 1.4], ['bottle', .4, .1, 2.6, .9, 1.7, .02], ['cauldron', .16, .5, 3, .9, 1.4, .03], ['mush', .2, .4, 3.4, .7, 1.5], ['slimeC', .14, .4, 3.4, .5, 1.1], ['candles', .12, .2, 2, .9, 1.3, .02]],
  back: [['vat', .09, 3, 6.5, .9, 1.25, .03], ['shelf', .12, 2.4, 5, 1, 1.35, .02], ['gnarl', .09, 6, 14, .9, 1.3], ['hut', .035, 7, 10, 1, 1.3], ['mush', .14, 4, 10, 2, 3.6]],
  floor: [['weedG', .8, 0, .8, .4, .8], ['bottle', .05, .05, .35, .6, .9]], post: 'mush',
});
const mire = nature({
  bank: [['weedR', 2.4, 0, 3, .9, 1.6], ['cattail', .6, .1, 2.6, .8, 1.3], ['mush', .3, .3, 3.4, .8, 1.8], ['bones', .1, .3, 3, .9, 1.5, .03], ['rockM', .16, .4, 4, .5, 1.4], ['cauldron', .06, .5, 2.4, .8, 1.2, .03], ['eyes', .14, 1.2, 4.5, .9, 1.5, 0]],
  back: [['dead2', .2, 3.4, 12, 1, 1.5], ['dead', .12, 4, 12, 1, 1.5], ['ribs', .05, 4, 9, 1.2, 2.2], ['hut', .03, 6, 10, 1, 1.3], ['mush', .12, 4, 10, 2.4, 4]],
  floor: [['weedR', 1.6, 0, .9, .5, .9], ['mush', .05, .05, .4, .35, .55]], post: 'dead2',
});
const syrup = skyline({ far: [['manor', null, .05], ['spire', null, .03], ['lolly', null, .05]], back: 'lolly', side: 'lolly', lamp: ['lamp', 'lampG'], lampH: 1.9 });
const surgery = (b, f, o) => { clinic(b, f, o); if (o.pit || o.corner || o.cam === 'side') return; for (let s = 5; s < f.len; s += 12) for (const u of [-1, 1]) { const p = f.at(s, u * (o.w / 2 + 2.4)); b.inst((s | 0) % 2 ? 'tooth' : 'brush', p.x, p.y - 1.6, p.z, b.r(1.5, 1.1)); } };
TH.maize = { ...TH.acres, top: 0x0a1238, mid: 0x2f5a86, low: 0xffc868, ridge: 0x1e3058, sun: [.38, .3, -.74], sunCol: 0xffe2a8, sunI: 3.1, moonSize: .982, fog: 0x7a8a8a, fogSun: 0xffd08a, fogD: .0076, rim: 0xffe0a0, hemi: [0xa8c8ff, 0x8a7a3a], hemiI: 1.7, exp: 1.1, motes: { n: 340, c: 0xffd860, b: 2, v: [.3, .15, .2], s: .055 }, water: { kind: 'cloud', a: 0x16284a, b: 0x6a8a8a, sky: 0 }, ground: { ...TH.acres.ground, a: 0x9a8a30, b: 0xcaaa44, path: 0xa87a48, side: 0x6a4a3a, side2: 0x4a3230, lip: 0xb89a3a }, bank: { ...TH.acres.bank, a: 0x7a7a30, b: 0xb09a40 }, deco: maize, gapDeco: pit(maize) };
TH.crypts = { ...TH.graves, top: 0x160a30, mid: 0x5a2a70, low: 0xff9a5a, ridge: 0x2a1840, sun: [-.45, .46, -.6], sunCol: 0xffe0c8, sunI: 2.5, aurora: 0, fog: 0x7a4a78, fogSun: 0xffb080, fogD: .0098, rim: 0xffc8a0, hemi: [0xd0a8ff, 0x5a4a4a], hemiI: 1.95, exp: 1.14, motes: { n: 280, c: 0xffa860, b: 1.8, v: [.1, .35, .1], s: .05 }, water: { kind: 'cloud', a: 0x1a2a3a, b: 0x3a9a7a, sky: 0 }, ground: { ...TH.graves.ground, a: 0xa08a98, b: 0x86708a, path: 0xc0a8b0, side: 0x7a6480, side2: 0x5a4664 }, bank: { ...TH.acres.bank, a: 0x5a5a4a, b: 0x7a7a5a, side: 0x4a3a4a }, block: { ...TH.graves.block, a: 0xb8a0b0, b: 0x9a8498, side: 0x9a8098, side2: 0x7a6280 }, deco: crypts, gapDeco: pit(crypts) };
TH.fields = { ...TH.acres, top: 0x241458, mid: 0xb0508a, low: 0xffb85a, cloud: .75, fogD: .0052, fogLow: .35, waterY: -26, fogY: -24, fogH: 7, moonSize: .98, sun: [.3, .26, -.8], exp: 1.08, water: { kind: 'cloud', a: 0x4a2a70, b: 0xe08a7a, sky: 0 }, music: 'air' };
TH.works = { ...TH.bog, top: 0x120a30, mid: 0x3a3a7a, low: 0xc8ff6a, ridge: 0x24305a, aurora: .5, fog: 0x4a6a8a, fogSun: 0xd0ff8a, fogD: .0086, sunCol: 0xf0ffd0, sunI: 2.8, hemi: [0xb8c0ff, 0x5a8a4a], hemiI: 2, motes: { n: 360, c: 0x9aff5a, b: 2.2, v: [.1, .7, .1], s: .06 }, ground: { ...TH.bog.ground, mat: ['tile', 'rock'], mo: { ts: .24, ss: .18, bump: .8 }, a: 0x6a7a72, b: 0x86968a, path: 0x9aa89a, side: 0x565a66, side2: 0x3c404e, lip: 0x6a9a4a }, deco: works, gapDeco: pit(works) };
TH.canopy = { ...TH.bog, top: 0x081028, mid: 0x1f6a6a, low: 0xd8ff8a, cloud: .7, aurora: .8, fog: 0x3f8a7a, fogSun: 0xd0ff9a, fogD: .0066, fogLow: .5, waterY: -26, fogY: -23, fogH: 8, moonSize: .984, water: { kind: 'cloud', a: 0x123a3a, b: 0x5ab08a, sky: 0 }, music: 'air' };
TH.mire = { ...TH.bog, top: 0x1c0820, mid: 0x7a2444, low: 0xffa04a, ridge: 0x3a1430, aurora: 0, sun: [.44, .34, -.66], sunCol: 0xffc090, sunI: 3, moonSize: .983, fog: 0x9a4a4a, fogSun: 0xffb060, fogD: .0088, rim: 0xffb088, hemi: [0xffb0b8, 0x6a5a3a], hemiI: 1.7, exp: 1.1, motes: { n: 340, c: 0xff8a4a, b: 2, v: [.3, .5, .1], s: .055 }, water: { a: 0x4a1a22, b: 0x8a3a2a, sky: 0xffa070, foam: '.3' }, splash: 0xffa080, dust: 0xc89a7a, ground: { ...TH.bog.ground, a: 0x7a5a2c, b: 0x9a7a34, path: 0x8a5a40, side: 0x5a3a3e, side2: 0x40282e, lip: 0x9a7a34 }, bank: { ...TH.bog.bank, a: 0x6a4a2a, b: 0x8f6a34, side: 0x3e2a2a }, deco: mire, gapDeco: pit(mire) };
TH.tiles = { ...TH.heights, top: 0x050c2a, mid: 0x1f4a8a, low: 0x9ae0ff, ridge: 0x14285a, sun: [-.36, .42, -.72], sunCol: 0xd8ecff, sunI: 2.9, fog: 0x3a6a9a, fogSun: 0xb8e8ff, rim: 0xb0dcff, hemi: [0xa8ccff, 0x5a5a8a], hemiI: 2, exp: 1.14, motes: { n: 220, c: 0xbfe8ff, b: 1.6, v: [.4, -.2, .2], s: .05 }, water: { kind: 'cloud', a: 0x12264a, b: 0x5a8ab8, sky: 0 }, dust: 0xb0c8e0, ground: { ...TH.heights.ground, a: 0x5a6a9a, b: 0x7488b0, path: 0x92a8cc, side: 0x44507a, side2: 0x303a60, lip: 0xffc26a }, music: 'ride' };
TH.syrup = { ...TH.heights, top: 0x3a0a4c, mid: 0xd84a90, low: 0xffd8a0, ridge: 0x6a2058, sun: [.42, .34, -.66], sunCol: 0xffe0d0, sunI: 3, fog: 0xe07aa8, fogSun: 0xffd0b0, fogD: .0074, rim: 0xffd0e8, hemi: [0xffc8f0, 0x9a5a7a], hemiI: 1.7, exp: 1.04, motes: { n: 260, c: 0xffc0e8, b: 1.8, v: [.2, .4, .1], s: .06 }, water: { kind: 'cloud', a: 0x7a1f5a, b: 0xffa0c8, sky: 0 }, dust: 0xffc8e0, ground: { ...TH.heights.ground, mat: ['tile', 'soft'], mo: { ts: .2, ss: .3, bump: .55, rough: .38, env: 1 }, a: 0xffb0cc, b: 0xff94ba, path: 0xffe0ea, side: 0xc04a86, side2: 0x9a3270, lip: 0xffffff, taper: .05 }, block: { mat: ['soft', 'soft'], mo: { ts: .4, ss: .4, bump: .4, rough: .3, env: 1.1 }, a: 0xfff0d8, b: 0xffd8b0, side: 0xffa0c8, side2: 0xe07aa8 }, deco: syrup, gapDeco: pit(syrup), music: 'chase' };
TH.surgery = { ...TH.clinic, top: 0x12041c, mid: 0x4a1440, low: 0xff5a5a, ridge: 0x2a0c28, sun: [.32, .42, -.72], sunCol: 0xffd8d0, sunI: 2.5, fog: 0x7a2a4a, fogSun: 0xff8a7a, rim: 0xffa8a8, hemi: [0xffc0d8, 0x5a5a7a], hemiI: 1.9, exp: 1.13, motes: { n: 260, c: 0xff6a5a, b: 2.2, v: [.1, .8, .1], s: .05 }, water: { kind: 'cloud', a: 0x3a0c2a, b: 0xb03a4a, sky: 0 }, lamp: 0xff6a5a, deco: surgery, gapDeco: pit(surgery), music: 'heights' };
export { TH };
