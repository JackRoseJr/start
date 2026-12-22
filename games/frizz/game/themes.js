// Three worlds: colour, light, ground materials and how scenery grows along the path.
import { nature, skyline, pit } from '../../twirl-engine/deco.js';

const jungle = nature({
  bank: [['fern', .55, .2, 3.5, .7, 1.25], ['broad', .42, .5, 4.5, .8, 1.5], ['broadP', .16, .4, 3, .7, 1.1], ['bush', .3, .4, 4, .8, 1.5], ['tuft', 2.6, 0, 3, .9, 1.7], ['flower', .8, .1, 2.6, .9, 1.5], ['rock', .12, .5, 4, .5, 1.3], ['shroom', .13, .3, 2, .6, 1.4]],
  back: [['tree', .13, 5, 13, .9, 1.35], ['palm', .13, 2.6, 9, .8, 1.2], ['treeB', .06, 5, 12, .9, 1.4], ['broad', .3, 5, 12, 1.4, 2.2]],
  floor: [['tuft', 3.4, 0, 1.2, .55, 1.15], ['flower', .5, 0, .8, .6, 1], ['rock', .05, -.1, .3, .25, .4]], post: 'pillar',
});
const ruins = nature({
  bank: [['fern', .4, .2, 3.5, .7, 1.2], ['tuft', 2.4, 0, 3, .9, 1.7], ['flower', .5, .1, 2.6, .9, 1.4], ['pillarB', .1, .6, 3, .8, 1.1], ['rock2', .2, .4, 3, .5, 1.2], ['broad', .25, .6, 4, .8, 1.4]],
  back: [['pillar', .14, 2, 7, 1, 1.5], ['idol', .035, 4, 8, 1.1, 1.6], ['tree', .12, 7, 15, 1, 1.5], ['palm', .1, 3, 10, .9, 1.3], ['broad', .3, 5, 12, 1.4, 2.2]],
  floor: [['tuft', 2.2, 0, 1, .5, 1]], post: 'pillar',
});
const snow = nature({
  bank: [['tuftS', 1.2, 0, 3, .8, 1.5], ['rockS', .3, .4, 5, .5, 1.5], ['cryB', .11, .4, 3.5, .45, 1], ['pine', .12, 2, 5, .6, .9], ['snowman', .025, .8, 2.2, .7, 1]],
  back: [['pine', .42, 4, 14, .9, 1.7], ['cryP', .05, 3, 9, 1, 2], ['rockS', .12, 6, 14, 1.6, 3]],
  floor: [['tuftS', .7, 0, .8, .5, .9]], post: 'cryB',
});
const works = skyline({ far: [['house', 'windows', .055], ['houseB', 'windowsB', .035]], back: 'gearS', side: 'pipe', lamp: ['lamp', 'lampG'] });

const TH = {
  jungle: {
    top: 0x1f6fd0, mid: 0x86d2f0, low: 0xffe6b8, ridge: 0x2c8a63, cloud: .62, sun: [.52, .62, -.42], sunCol: 0xffe9bd, sunI: 3.7, sunGlow: 1, fog: 0xa9dfe0, fogSun: 0xffe9b4, fogD: .0085, fogY: -6, fogH: 4, fogLow: .55, rim: 0xfff1c9, rimI: .42, hemi: [0xbfe9ff, 0x5a7a35], hemiI: 1.15, envI: .6, exp: 1.02, sat: 1.16, tint: [1.03, 1, .96], bloom: .28, rays: .8,
    motes: { n: 260, c: 0xffe99a, b: 1.4, v: [.25, .15, .1], s: .05 }, water: { a: 0x0d5f6e, b: 0x1fa79a, sky: 0xa9dff0, foam: '.55' }, waterY: -4.6,
    ground: { mat: ['grass', 'rock'], mo: { ts: .5, ss: .17, bump: .75 }, a: 0x4f9e35, b: 0x86c944, path: 0xd3a566, side: 0x9b7350, side2: 0x6f4c38, lip: 0x5aa83a }, bank: { mat: ['grass', 'grass'], mo: { ts: .5, ss: .5, bump: .7 }, a: 0x3c8a35, b: 0x74bb3f, side: 0x7a5a42 },
    block: { mat: ['brick', 'brick'], mo: { ts: .3, ss: .3, bump: .8 }, a: 0xd8c08e, b: 0xbfa36e, side: 0xcdb27f, side2: 0xa88b5c }, looks: { ruin: { mat: ['tile', 'brick'], mo: { ts: .22, ss: .24, bump: .75 }, a: 0xcdb98c, b: 0xaea070, path: 0xe3cd9c, side: 0xc9ad7a, side2: 0x9d8157, lip: 0x7fae4a }, wood: { mat: ['plank', 'bark'], mo: { ts: .5, ss: .5, bump: .8 }, a: 0xb98348, b: 0x9a6a38, side: 0x7e5430, side2: 0x66432a, lip: null, path: null } },
    deco: jungle, gapDeco: pit(jungle), music: 'jungle', jar: 0x9ff0ff, bridge: 'wood',
  },
  snow: {
    top: 0x16235f, mid: 0x5c7fd0, low: 0xffc3a6, ridge: 0x4a63a8, cloud: .35, stars: .8, aurora: .55, sun: [-.55, .4, -.5], sunCol: 0xffd9c0, sunI: 3.3, fog: 0xb3c6f2, fogSun: 0xffd0b8, fogD: .0088, fogY: -5, fogH: 4, fogLow: .7, rim: 0xbcd8ff, rimI: .5, hemi: [0xb8ccff, 0x8390c8], hemiI: 1.15, envI: .6, exp: .92, sat: 1.12, tint: [.98, 1, 1.05], bloom: .3, rays: .7,
    motes: { n: 700, c: 0xffffff, b: 1, v: [-.9, -1.6, .3], s: .055, snow: true }, water: { a: 0x0d2f66, b: 0x2a6fae, sky: 0xb9ccff, foam: '.8' }, waterY: -4.6,
    ground: { mat: ['snow', 'rock'], mo: { ts: .25, ss: .16, bump: .6, spark: 1, rough: .75 }, a: 0xdfeaff, b: 0xffffff, path: 0xc4d6f5, side: 0x7389b5, side2: 0x4f6494, lip: 0xffffff }, bank: { mat: ['snow', 'snow'], mo: { ts: .25, ss: .25, bump: .7, spark: 1, rough: .75 }, a: 0xd3e2ff, b: 0xffffff, side: 0x5f77a8 },
    block: { mat: ['ice', 'ice'], mo: { ts: .3, ss: .3, bump: .5, rough: .16, env: 1.3, rim: .5 }, a: 0x9fdcff, b: 0xd6f3ff, side: 0x6fbcf0, side2: 0x4a93d8 }, looks: { ice: { mat: ['ice', 'ice'], mo: { ts: .16, ss: .2, bump: .45, rough: .12, env: 1.4, rim: .4 }, a: 0x8fd4fb, b: 0xc3ecff, path: null, side: 0x5fa8e8, side2: 0x3d78c4, lip: 0xe6f7ff }, wood: { mat: ['plank', 'bark'], mo: { ts: .5, ss: .5, bump: .8 }, a: 0x9a7356, b: 0x80604a, side: 0x66483a, side2: 0x523a30, lip: 0xffffff, path: null } },
    deco: snow, gapDeco: pit(snow), music: 'snow', jar: 0xb8e6ff, bridge: 'wood',
  },
  works: {
    top: 0x0b0a2e, mid: 0x3a2272, low: 0xe0608a, ridge: 0x2a1a5c, cloud: .3, stars: 1, moon: 1, sun: [.36, .42, -.72], sunCol: 0xc9c2ff, sunI: 2.1, fog: 0x5a3a92, fogSun: 0xc48ad8, fogD: .0088, fogY: -10, fogH: 7, fogLow: .85, rim: 0xb79bff, rimI: .8, hemi: [0xa99cff, 0x7a4a80], hemiI: 1.75, envI: .75, exp: 1.12, sat: 1.16, tint: [1, .99, 1.02], bloom: .5, rays: .5, lamp: 0xffa84a, lampI: 34,
    motes: { n: 240, c: 0xffa04a, b: 2, v: [.2, .8, .1], s: .05 }, water: { kind: 'cloud', a: 0x3c2478, b: 0xa95fb0, sky: 0x000000 }, waterY: -11,
    ground: { mat: ['tile', 'brick'], mo: { ts: .2, ss: .2, bump: .7, rough: .7 }, a: 0x7d6fae, b: 0x9a86c4, path: 0xb39ac8, side: 0x6a4a86, side2: 0x4c3570, lip: 0xc98645, taper: .04, rough: .08 }, bank: { mat: ['tile', 'brick'], a: 0x6a5a9e, b: 0x8070b4, side: 0x4c3570 },
    block: { mat: ['plate', 'plate'], mo: { ts: .33, ss: .33, bump: .7, rough: .55, metal: .2, env: 1 }, a: 0xf0b468, b: 0xd9954e, side: 0xd08a4c, side2: 0xb06a3a }, looks: { metal: { mat: ['plate', 'plate'], mo: { ts: .22, ss: .25, bump: .8, rough: .58, metal: .2, env: 1 }, a: 0x9aa0cc, b: 0x8389ba, path: null, side: 0xc07a4c, side2: 0x965634, lip: 0xd19a5a }, wood: { mat: ['plank', 'bark'], mo: { ts: .5, ss: .5, bump: .8 }, a: 0x9c6a52, b: 0x7e523e, side: 0x5e3b30, side2: 0x4c2f28, lip: null, path: null } },
    deco: works, gapDeco: pit(works), music: 'works', jar: 0xd6b8ff, bridge: 'wood',
  },
};
TH.ruins = { ...TH.jungle, low: 0xffcf98, mid: 0x9fcfe0, sun: [-.6, .5, -.3], sunCol: 0xffd79a, fog: 0xe6d3ae, fogSun: 0xffd48a, fogD: .0075, deco: ruins, gapDeco: pit(ruins), music: 'ruins', ground: { ...TH.jungle.ground, ...TH.jungle.looks.ruin } };
TH.dusk = { ...TH.jungle, top: 0x2a2f86, mid: 0xd0708a, low: 0xffc27a, ridge: 0x3f5f6a, sun: [.5, .34, -.6], sunCol: 0xffb978, sunI: 3.8, fog: 0xd99a90, fogSun: 0xffc080, hemi: [0xffc6c0, 0x4a6a3a], hemiI: 1.1, music: 'chase' };
TH.dawn = { ...TH.snow, top: 0x2a6fc0, mid: 0xa6d2f2, low: 0xffe2cc, aurora: 0, stars: 0, cloud: .55, sun: [.5, .5, -.5], sunCol: 0xffe6cc, fog: 0xc6dcf6, fogSun: 0xffe3cc, sunI: 3.4, music: 'ride' };
TH.storm = { ...TH.snow, aurora: .9, stars: 1, top: 0x0c1440, mid: 0x3a5cae, low: 0x9fc4ea, sunCol: 0xcfe0ff, sunI: 2.7, fog: 0x86a4de, fogSun: 0xcfe0ff, music: 'chase', motes: { ...TH.snow.motes, n: 1000, v: [-3, -2.6, 1.5] } };
TH.factory = { ...TH.works, ground: { ...TH.works.ground, ...TH.works.looks.metal }, low: 0xff7a4a, mid: 0x5a2468, fog: 0x7a3a72, fogSun: 0xff9a6a, music: 'works' };
TH.sky = { ...TH.works, top: 0x14104a, mid: 0x5a3aa0, low: 0xff9a8a, cloud: .75, fogD: .006, sunI: 2.7, sunCol: 0xe0d2ff, fogLow: .4, waterY: -26, fogY: -24, music: 'air' };
TH.hub = { ...TH.jungle, top: 0x1a3f96, mid: 0x7fb6ea, low: 0xffd6ae, ridge: 0x3f7fa0, sun: [.55, .5, -.45], sunCol: 0xffe2b4, fog: 0xb6d8ee, fogSun: 0xffe2b8, fogD: .005, fogLow: .15, music: 'hub', water: { a: 0x0b4f7e, b: 0x1d97b8, sky: 0xbfe2f4, foam: '.7' }, waterY: -3.2, sunI: 3.5 };
TH.hubNight = { ...TH.hub, top: 0x080a2a, mid: 0x1f2f78, low: 0x6a5aa8, ridge: 0x1a2a5a, stars: 1, moon: 1, cloud: .25, sun: [-.45, .5, -.6], sunCol: 0xaac0ff, sunI: 1.6, fog: 0x33457f, fogSun: 0x7a8ad0, hemi: [0x7a8cff, 0x2a3a5a], hemiI: 1, exp: 1.1, water: { a: 0x061a3a, b: 0x123f6e, sky: 0x4a62a8, foam: '.25' }, bloom: .6, music: 'story', lampI: 30 };
export { TH };
