/* Everything you see around the road: sky, terrain, road surface, trees, crowds, signs. */
const V3 = THREE.Vector3, Col = THREE.Color;

const ENV = {
  lake: {
    sky: ['#2c6fb5', '#a9cbe0', '#e9e3cf'], sun: [0.55, 0.40, -0.45], sunCol: '#ffe9c4', sunI: 3.6, hemi: ['#cfe2f4', '#8a8558', 2.0],
    fog: ['#bfd3da', 90, 460], cloud: 0.5, ground: ['#66803a', '#7f8a45', '#4d4a2b', '#7d766a'], road: '#a48b69', roadB: '#c0aa88', roadD: '#6f5b43',
    hills: ['#5f7f86', '#7d9da3', '#a3bdc2'], hillH: 90, trees: { spruce: 0.42, birch: 0.33, pine: 0.25 }, density: 1, dust: '#b9a487', dustA: 0.22, expo: 0.92,
    house: ['#8e2f22', '#efeae0', '#3f3a38'], houses: 6, grass: ['#6f8a3c', '#96a04e'],
  },
  alpine: {
    sky: ['#3b5f98', '#b3bfd2', '#f6cfa2'], sun: [-0.72, 0.30, 0.42], sunCol: '#ffd2a0', sunI: 3.4, hemi: ['#bccbe6', '#7d766c', 1.8],
    fog: ['#c3c4cc', 70, 470], cloud: 0.55, ground: ['#6d7a48', '#8b8a58', '#5a5340', '#86817a'], road: '#55565a', roadB: '#606166', roadD: '#3f4044',
    hills: ['#66748c', '#8694a9', '#aab2c2'], hillH: 420, snowcap: true, trees: { spruce: 0.8, birch: 0.2 }, density: 0.62, dust: '#9a9a98', dustA: 0.10, expo: 0.92,
    house: ['#6b4a30', '#e8dfcf', '#4a4442'], houses: 7, grass: ['#77853f', '#a19c5a'], rockSlope: 0.42,
  },
  snow: {
    sky: ['#4c7db4', '#c4d6e6', '#ffdcb8'], sun: [0.62, 0.24, 0.5], sunCol: '#ffdcae', sunI: 2.7, hemi: ['#b4cbec', '#b4bfd2', 1.55],
    fog: ['#d3dde7', 60, 420], cloud: 0.4, ground: ['#dfe7f0', '#e8eef5', '#cfdae8', '#9aa0a8'], road: '#cfd9e3', roadB: '#b4c1cf', roadD: '#e6edf4',
    hills: ['#8ea3b8', '#adbfd0', '#c6d3df'], hillH: 110, trees: { spruceSnow: 0.75, birchBare: 0.25 }, density: 1, dust: '#f2f6fb', dustA: 0.36, expo: 0.86,
    house: ['#8e2f22', '#f2efe8', '#e8eef4'], houses: 6, grass: ['#b5a67e', '#cdbd94'], grassN: 0.22, flakes: 0.35,
  },
  savannah: {
    sky: ['#2d73c0', '#a8cde4', '#f2e2bd'], sun: [0.34, 0.74, 0.3], sunCol: '#fff3d8', sunI: 3.6, hemi: ['#cfe0ee', '#b47c50', 1.6],
    fog: ['#e2d3b4', 120, 480], cloud: 0.35, ground: ['#c2a05a', '#b3854a', '#a85e34', '#8c6a50'], road: '#ad6238', roadB: '#c57a4b', roadD: '#8a4526',
    hills: ['#94806f', '#b39c84', '#cdb99c'], hillH: 170, trees: { acacia: 0.45, scrub: 0.55 }, density: 0.66, dust: '#cf8d5e', dustA: 0.36, expo: 0.86,
    house: ['#c98f5e', '#7a4a2c', '#8f7a50'], houses: 4, grass: ['#cbb062', '#dcc57e'], mounds: true,
  },
  night: {
    sky: ['#0a101c', '#121b2a', '#1c2636'], sun: [-0.4, 0.7, -0.5], sunCol: '#7f97c4', sunI: 1.1, hemi: ['#5b739c', '#2a2f2a', 1.25],
    fog: ['#101824', 25, 260], cloud: 0.9, ground: ['#4a5a30', '#5b6236', '#3a3422', '#5c574f'], road: '#594632', roadB: '#6d583f', roadD: '#3a2c1e',
    hills: ['#0c121c', '#0f1622', '#111a27'], hillH: 90, trees: { spruce: 0.7, birch: 0.3 }, density: 1.1, dust: '#8d95a0', dustA: 0.22, expo: 1.15,
    house: ['#6f6a62', '#3a3a38', '#33312f'], houses: 4, grass: ['#55682f', '#717a3c'], night: true, rain: true, wet: true,
  },
};

/* West Virginia, by season and weather. The ridges fade to blue behind hardwood forest. */
Object.assign(ENV, {
  wv_summer: { sky: ['#3a78bd', '#b4cfe0', '#e8e6d6'], sun: [0.5, 0.55, -0.42], sunCol: '#fff0d2', sunI: 3.5, hemi: ['#cfe2f4', '#7f8558', 1.9], fog: ['#bccfd6', 70, 430], cloud: 0.55, ground: ['#5c7a35', '#74863f', '#4b472a', '#7c756a'], road: '#a3917a', roadB: '#bcae98', roadD: '#6d5f4d', hills: ['#4f7078', '#6e8f9b', '#98b3c0'], hillH: 170, trees: { oak: 0.62, oakLight: 0.24, spruce: 0.08, scrub: 0.06 }, density: 0.95, dust: '#b9aa92', dustA: 0.24, expo: 0.92, grass: ['#6f8a3c', '#8f9d4a'], grassN: 0.8 },
  wv_autumn: { sky: ['#3f78ba', '#bcd0de', '#f3dfbe'], sun: [-0.6, 0.38, 0.45], sunCol: '#ffdfae', sunI: 3.5, hemi: ['#cbdcf0', '#94794c', 1.8], fog: ['#cdd0cd', 70, 440], cloud: 0.42, ground: ['#7d7a3a', '#94853f', '#6e4a25', '#7e766a'], road: '#a08c72', roadB: '#bba98f', roadD: '#6b5843', hills: ['#7d6660', '#8f8590', '#a9adbd'], hillH: 180, trees: { oakRed: 0.26, oakGold: 0.32, oakRust: 0.28, spruce: 0.09, scrubDry: 0.05 }, density: 0.92, dust: '#bba587', dustA: 0.24, expo: 0.92, grass: ['#9a8b45', '#b49d56'], grassN: 0.75 },
  wv_fog: { sky: ['#93a6b0', '#b9c4c7', '#d6d2c4'], sun: [0.66, 0.26, 0.4], sunCol: '#ffe9c6', sunI: 1.7, hemi: ['#d8e2e6', '#8a9074', 3.0], fog: ['#bcc6c6', 12, 215], cloud: 0.7, ground: ['#5a7440', '#6d8048', '#48462e', '#77736b'], road: '#8d8070', roadB: '#a3978a', roadD: '#5d5347', hills: ['#a7b4b6', '#b1bdbe', '#b8c3c3'], hillH: 170, trees: { oak: 0.55, oakLight: 0.25, spruce: 0.14, scrub: 0.06 }, density: 0.95, dust: '#a9a396', dustA: 0.18, expo: 0.95, grass: ['#6e8748', '#8a9755'], grassN: 0.8 },
  wv_winter: { sky: ['#5f87b2', '#c6d3df', '#f6dcc0'], sun: [-0.55, 0.28, -0.5], sunCol: '#ffe2ba', sunI: 2.6, hemi: ['#b9cdea', '#b3bccc', 1.6], fog: ['#d0d9e2', 50, 390], cloud: 0.6, ground: ['#dfe7f0', '#e8eef5', '#cdd5df', '#8f9094'], road: '#cfd9e3', roadB: '#b4c1cf', roadD: '#e6edf4', hills: ['#8a93a3', '#a4b0c0', '#c0ccd8'], hillH: 180, trees: { oakBare: 0.74, spruceSnow: 0.26 }, density: 0.95, dust: '#f2f6fb', dustA: 0.36, expo: 0.86, grass: ['#a8946a', '#bfac82'], grassN: 0.22, flakes: 1 },
  wv_night: Object.assign({}, ENV.night, { hillH: 170, rain: false, wet: false, cloud: 0.35, trees: { oak: 0.66, oakLight: 0.2, spruce: 0.14 }, density: 0.95, sunI: 1.5, grassN: 0.8, dust: '#a49a88' }),
  wv_storm: Object.assign({}, ENV.night, { hillH: 170, trees: { oak: 0.7, oakLight: 0.15, spruce: 0.15 }, density: 0.95, grassN: 0.8 }),
});

/* Hawaii, Delaware, Greenland and Antarctica */
Object.assign(ENV, {
  tropic: { sky: ['#1f74c4', '#9fd0ea', '#eaf0e2'], sun: [0.45, 0.62, 0.4], sunCol: '#fff3da', sunI: 3.7, hemi: ['#cfe8f7', '#6f8a4a', 1.9], fog: ['#c0dbe2', 110, 480], cloud: 0.6, ground: ['#4c7d2c', '#6a9438', '#5a3d24', '#5b4a3d'], road: '#8a6a52', roadB: '#a08066', roadD: '#5a4231', dirt: ['#93492a', '#aa5c38', '#5e2c18'], hills: ['#3d6b4d', '#5e8b77', '#8db1ad'], hillH: 330, trees: { palm: 0.30, oakLight: 0.36, oak: 0.24, scrub: 0.10 }, density: 0.95, dust: '#b98260', dustA: 0.22, expo: 0.92, grass: ['#5c9a34', '#8cba48'], grassN: 1.15 },
  lava: { sky: ['#1d62ad', '#a6c9e0', '#e8e6da'], sun: [-0.5, 0.55, 0.42], sunCol: '#fff1d6', sunI: 3.6, hemi: ['#cadff0', '#6b625a', 1.9], fog: ['#c3ced2', 120, 500], cloud: 0.45, ground: ['#3b3633', '#524840', '#2c2826', '#3a3532'], road: '#5b4d43', roadB: '#73635a', roadD: '#3a302a', dirt: ['#5d4a3e', '#76624f', '#3a2d26'], hills: ['#4a4a52', '#6a6c78', '#949cab'], hillH: 230, trees: { oak: 0.25, scrub: 0.4, scrubDry: 0.35 }, density: 0.8, dust: '#9a8878', dustA: 0.26, expo: 0.92, grass: ['#b0974f', '#cdb46c'], grassN: 0.45, rocks: 620 },
  dryhi: { sky: ['#1f6dbb', '#a4cee6', '#efe8d2'], sun: [0.55, 0.58, -0.4], sunCol: '#fff0d0', sunI: 3.7, hemi: ['#cfe3f2', '#a08050', 1.8], fog: ['#d2d8cd', 120, 490], cloud: 0.4, ground: ['#a28f4b', '#87863f', '#84492c', '#74513c'], road: '#96785c', roadB: '#ad8d70', roadD: '#61452f', dirt: ['#a04c2a', '#b7633c', '#6a2f18'], hills: ['#6c6c4a', '#8b8d74', '#adb5b0'], hillH: 280, trees: { acacia: 0.42, scrub: 0.26, scrubDry: 0.12, oakLight: 0.2 }, density: 0.85, dust: '#c08056', dustA: 0.30, expo: 0.9, grass: ['#bfa552', '#d6c070'], grassN: 1 },
  coastplain: { sky: ['#4a84bd', '#bcd3e0', '#ece6d4'], sun: [-0.5, 0.5, -0.45], sunCol: '#ffeccb', sunI: 3.4, hemi: ['#d2e3f0', '#85875a', 1.95], fog: ['#c6d2d3', 80, 450], cloud: 0.6, ground: ['#6d8a3d', '#8d9c4c', '#5a4f2f', '#7c756a'], road: '#a89a80', roadB: '#c0b296', roadD: '#75674f', hills: ['#6f8a7c', '#8da49b', '#a9bbb6'], hillH: 26, trees: { oak: 0.40, pine: 0.42, oakLight: 0.12, scrub: 0.06 }, density: 0.95, dust: '#c0b092', dustA: 0.26, expo: 0.92, grass: ['#8a9c48', '#b7ab5e'], grassN: 1.15 },
  tundra: { sky: ['#3d7ab8', '#b3cddd', '#f0e3cd'], sun: [0.62, 0.30, 0.45], sunCol: '#ffe6c2', sunI: 3.3, hemi: ['#c9dcef', '#847a5c', 1.8], fog: ['#c8d3da', 100, 480], cloud: 0.45, ground: ['#707548', '#877440', '#7c5732', '#7a766f'], road: '#968a7a', roadB: '#ada192', roadD: '#645a4d', hills: ['#66727f', '#8593a2', '#a9b6c4'], hillH: 400, snowcap: true, snowAt: [640, 900], rockSlope: 0.4, trees: { scrubDry: 0.7, scrub: 0.3 }, density: 0.5, dust: '#b3a894', dustA: 0.24, expo: 0.92, grass: ['#93894c', '#b09a5a'], grassN: 0.6, rocks: 760 },
  rockice: { sky: ['#3f7cbb', '#b9d2e4', '#f3ead9'], sun: [-0.62, 0.27, 0.42], sunCol: '#ffe9c8', sunI: 3.1, hemi: ['#cadcf0', '#8d8a88', 1.8], fog: ['#d0dce6', 90, 480], cloud: 0.35, ground: ['#6a5e55', '#7e7268', '#50463e', '#5c544d'], road: '#7b6f64', roadB: '#92867a', roadD: '#51483f', hills: ['#8fa6bd', '#adc0d3', '#cddae6'], hillH: 330, snowcap: true, snowAt: [150, 260], patch: 0.55, rockSlope: 0.4, trees: {}, density: 0.1, dust: '#a89c90', dustA: 0.24, expo: 0.88, grass: ['#93894c', '#b09a5a'], grassN: 0, rocks: 900, flakes: 0.3 },
  ice: { sky: ['#4585c6', '#bcd6ea', '#fbead2'], sun: [0.6, 0.24, -0.46], sunCol: '#ffe6bf', sunI: 2.7, hemi: ['#b8d0ee', '#b7c5d8', 1.6], fog: ['#d6e2ee', 90, 480], cloud: 0.3, ground: ['#e4edf6', '#eff4fa', '#d3e1ef', '#c4d5e6'], road: '#cfdce9', roadB: '#aebfd2', roadD: '#e8eff6', hills: ['#93adc8', '#b1c6da', '#d0deea'], hillH: 150, snowcap: true, trees: {}, density: 0.1, dust: '#f4f8fc', dustA: 0.4, expo: 0.85, grass: ['#93894c', '#b09a5a'], grassN: 0, rocks: 0, flakes: 1 },
});
/* The plains, the mountains, the South, New England and Puerto Rico (which shares Hawaii's greens) */
Object.assign(ENV, {
  prairie: { sky: ['#2a6fba', '#acd0e8', '#f1e8d2'], sun: [-0.5, 0.5, 0.45], sunCol: '#ffefcf', sunI: 3.6, hemi: ['#d2e4f4', '#94884f', 1.9], fog: ['#ccd6d6', 130, 520], cloud: 0.5, ground: ['#a09a50', '#87914a', '#6c6238', '#8d8472'], road: '#b5a78c', roadB: '#cabda3', roadD: '#837558', hills: ['#8b9a77', '#a2ae95', '#bcc6b9'], hillH: 34, trees: { oak: 0.46, oakLight: 0.30, scrub: 0.24 }, density: 0.9, dust: '#cbbd9f', dustA: 0.32, expo: 0.92, grass: ['#b7a653', '#cfbe6d'], grassN: 1.5 },
  sandhills: { sky: ['#2b72bf', '#b2d4ea', '#f3ead3'], sun: [0.55, 0.45, 0.4], sunCol: '#fff0d0', sunI: 3.6, hemi: ['#d2e5f5', '#a89a63', 1.9], fog: ['#d0d9d6', 130, 520], cloud: 0.45, ground: ['#aaa562', '#959d57', '#c0b083', '#b9a67d'], road: '#c2b18d', roadB: '#d3c4a2', roadD: '#948563', hills: ['#9fa673', '#b3b78f', '#c7cab0'], hillH: 78, trees: { oakLight: 0.3, scrub: 0.4, scrubDry: 0.3 }, density: 0.6, dust: '#d6c6a0', dustA: 0.34, expo: 0.9, grass: ['#b3ac62', '#cdc07b'], grassN: 1.5 },
  badlands: { sky: ['#2468b4', '#a9cde6', '#f2e6d2'], sun: [-0.6, 0.42, -0.4], sunCol: '#ffeac6', sunI: 3.6, hemi: ['#d0e2f2', '#a88768', 1.8], fog: ['#d5d4cb', 130, 510], cloud: 0.35, ground: ['#b39c78', '#a69468', '#8f6049', '#a98d78'], road: '#b1977d', roadB: '#c7af96', roadD: '#7c6450', hills: ['#a88a78', '#bba08f', '#cfbfb1'], hillH: 150, rockSlope: 0.3, trees: { scrub: 0.36, scrubDry: 0.5, pine: 0.14 }, density: 0.7, dust: '#cdb497', dustA: 0.32, expo: 0.9, grass: ['#b7a262', '#cbb97b'], grassN: 0.75, rocks: 420 },
  sage: { sky: ['#2467b3', '#a6cbe6', '#f0e6d2'], sun: [0.6, 0.42, -0.42], sunCol: '#ffedcb', sunI: 3.6, hemi: ['#cfe1f3', '#948862', 1.8], fog: ['#ccd5d8', 130, 520], cloud: 0.4, ground: ['#98916c', '#878c6a', '#7c694a', '#8e8375'], road: '#ae9e86', roadB: '#c3b49d', roadD: '#7b6d58', hills: ['#6f8096', '#8d9db1', '#b2becd'], hillH: 330, snowcap: true, snowAt: [90000, 90001], trees: { scrub: 0.5, scrubDry: 0.5 }, density: 0.8, dust: '#c9b99d', dustA: 0.32, expo: 0.92, grass: ['#949b78', '#b2ab80'], grassN: 1, rocks: 300 },
  pines: { sky: ['#2a6cb6', '#a9cde6', '#ede6d6'], sun: [0.5, 0.5, 0.42], sunCol: '#fff0d2', sunI: 3.5, hemi: ['#cee2f4', '#7d7a4c', 1.85], fog: ['#bfd0d8', 90, 470], cloud: 0.5, ground: ['#7f8245', '#6d783c', '#6a4b31', '#82766a'], road: '#a98570', roadB: '#c09c87', roadD: '#745746', hills: ['#48624f', '#69836f', '#93a89d'], hillH: 230, trees: { pine: 0.76, spruce: 0.16, scrub: 0.08 }, density: 0.95, dust: '#c2a28c', dustA: 0.28, expo: 0.92, grass: ['#8f9148', '#b1a65c'], grassN: 0.95, rocks: 260 },
  rockies: { sky: ['#2162af', '#9fc7e4', '#ece8dc'], sun: [-0.52, 0.48, 0.42], sunCol: '#fff0d4', sunI: 3.6, hemi: ['#cbe0f5', '#77804f', 1.85], fog: ['#bccfdc', 100, 490], cloud: 0.5, ground: ['#667c3f', '#7a8547', '#55472f', '#827d76'], road: '#9d9081', roadB: '#b4a898', roadD: '#6a5f52', hills: ['#5f7389', '#8196ab', '#aebccc'], hillH: 430, snowcap: true, snowAt: [90000, 90001], trees: { spruce: 0.56, pine: 0.3, birch: 0.14 }, density: 0.95, dust: '#b9ac9a', dustA: 0.24, expo: 0.92, grass: ['#7d9244', '#a5a055'], grassN: 0.95, rocks: 380 },
  dixie: { sky: ['#4585c2', '#bbd5e4', '#ece8d8'], sun: [0.48, 0.58, 0.4], sunCol: '#fff0d0', sunI: 3.5, hemi: ['#d2e5f2', '#7f8a4e', 2], fog: ['#c3d2d0', 75, 440], cloud: 0.6, ground: ['#5e7f34', '#78903d', '#6b4629', '#7a6554'], road: '#ab9079', roadB: '#c0a890', roadD: '#745b45', dirt: ['#a9582d', '#bf6e40', '#74381b'], hills: ['#547765', '#75958a', '#9db4ae'], hillH: 48, trees: { pine: 0.5, oak: 0.36, oakLight: 0.14 }, density: 0.95, dust: '#c08a63', dustA: 0.26, expo: 0.92, grass: ['#749838', '#9aa94a'], grassN: 1.2 },
  delta: { sky: ['#5a92c6', '#c4d9e4', '#eee7d3'], sun: [-0.55, 0.46, -0.42], sunCol: '#ffeccb', sunI: 3.4, hemi: ['#d6e6f0', '#8b8c50', 2], fog: ['#cbd6d2', 80, 450], cloud: 0.55, ground: ['#73893f', '#8b9649', '#5d4b2f', '#7a6b58'], road: '#a7967c', roadB: '#bcac92', roadD: '#71624c', hills: ['#6f8c74', '#8fa695', '#acbcb1'], hillH: 15, trees: { oak: 0.62, oakLight: 0.26, scrub: 0.12 }, density: 0.95, dust: '#bcab8d', dustA: 0.28, expo: 0.92, grass: ['#8da446', '#b3b058'], grassN: 1.5 },
  gulf: { sky: ['#3f87cb', '#b6d7e8', '#f0ebda'], sun: [0.5, 0.58, -0.4], sunCol: '#fff2d6', sunI: 3.6, hemi: ['#d4e8f4', '#8c9158', 2], fog: ['#c6d8da', 85, 460], cloud: 0.6, ground: ['#73883f', '#8f9a4e', '#6e5b3a', '#b3a27e'], road: '#c0b094', roadB: '#d1c3a9', roadD: '#8d7d62', hills: ['#5f836c', '#82a08f', '#a7bbb1'], hillH: 17, trees: { pine: 0.58, oak: 0.2, palm: 0.12, scrub: 0.10 }, density: 0.95, dust: '#cfc0a2', dustA: 0.26, expo: 0.92, grass: ['#8a9f48', '#b2b05e'], grassN: 1.3 },
  neweng: { sky: ['#3873b8', '#b2cee0', '#e9e7d9'], sun: [0.5, 0.52, 0.42], sunCol: '#fff0d4', sunI: 3.5, hemi: ['#cfe3f5', '#75854f', 1.9], fog: ['#bacdd5', 75, 440], cloud: 0.6, ground: ['#587a36', '#6f8540', '#47432a', '#7e7a74'], road: '#9b8c78', roadB: '#b3a591', roadD: '#665a4b', hills: ['#47695f', '#688a86', '#96b0b3'], hillH: 240, trees: { oak: 0.38, oakLight: 0.18, spruce: 0.28, birch: 0.16 }, density: 0.95, dust: '#b3a591', dustA: 0.22, expo: 0.92, grass: ['#6b8b3c', '#8f9f4b'], grassN: 0.85, rocks: 260 },
  downeast: { sky: ['#4a80b8', '#bcd2de', '#e8e4d8'], sun: [-0.55, 0.44, 0.42], sunCol: '#ffeed0', sunI: 3.3, hemi: ['#d2e2ee', '#7c835a', 1.95], fog: ['#c3d0d6', 65, 420], cloud: 0.65, ground: ['#63793d', '#7c8649', '#54492f', '#8f8c86'], road: '#a0968a', roadB: '#b5aca0', roadD: '#6c645a', hills: ['#4e6c68', '#6f8c8b', '#9cb1b3'], hillH: 62, trees: { spruce: 0.56, birch: 0.16, oak: 0.18, scrub: 0.10 }, density: 0.95, dust: '#b5aa9b', dustA: 0.2, expo: 0.92, grass: ['#7f9147', '#a8a35c'], grassN: 0.9, rocks: 480 },
  necoast: { sky: ['#4681bc', '#badada', '#ebe6d8'], sun: [0.52, 0.46, -0.44], sunCol: '#ffeccc', sunI: 3.4, hemi: ['#d3e4ef', '#808857', 1.95], fog: ['#c4d2d5', 75, 440], cloud: 0.55, ground: ['#638038', '#7d8c43', '#524630', '#8a857c'], road: '#a29582', roadB: '#b8ac99', roadD: '#6e6353', hills: ['#5f8073', '#7f9c93', '#a4b8b3'], hillH: 24, trees: { oak: 0.5, oakLight: 0.24, pine: 0.16, scrub: 0.10 }, density: 0.95, dust: '#b9ac98', dustA: 0.22, expo: 0.92, grass: ['#7b9441', '#a2a450'], grassN: 1, rocks: 340 },
});
/* Fog, snow and autumn versions, built from the daylight ones. */
for (const k of ['prairie', 'sandhills', 'badlands', 'sage', 'pines', 'rockies', 'dixie', 'delta', 'gulf', 'neweng', 'downeast', 'necoast']) {
  const b = ENV[k], sw = { oak: 'oakBare', oakLight: 'oakBare', birch: 'oakBare', scrub: 'scrubDry', scrubDry: 'scrubDry', pine: 'spruceSnow', spruce: 'spruceSnow', palm: 'oakBare' }, bare = {}, red = {};
  for (const [t, f] of Object.entries(b.trees)) { bare[sw[t]] = (bare[sw[t]] || 0) + f; if (t === 'oak' || t === 'oakLight' || t === 'birch') for (const [o, g] of [['oakRed', 0.32], ['oakGold', 0.40], ['oakRust', 0.28]]) red[o] = (red[o] || 0) + f * g; else red[t] = (red[t] || 0) + f; }
  const F = ENV.wv_fog, W = ENV.wv_winter, A = ENV.wv_autumn, take = (e, l) => Object.fromEntries(l.split(' ').map(n => [n, e[n]]));
  ENV[k + '_fog'] = Object.assign({}, b, take(F, 'sky sun sunCol sunI hemi fog cloud hills expo dustA'), { snowcap: false });
  ENV[k + '_winter'] = Object.assign({}, b, take(W, 'sky sun sunCol sunI hemi fog cloud ground road roadB roadD hills expo dust dustA grass flakes'), { trees: bare, grassN: Math.min(0.5, (b.grassN || 1) * 0.3), rocks: Math.round((b.rocks || 0) * 0.5) });
  ENV[k + '_autumn'] = Object.assign({}, b, take(A, 'sky sun sunCol hemi ground grass hills'), { trees: red });
}
/* The same places after dark; the far north and south get the aurora. */
for (const k of ['tropic', 'lava', 'dryhi', 'coastplain', 'tundra', 'rockice', 'ice', 'prairie', 'sandhills', 'badlands', 'sage', 'pines', 'rockies', 'dixie', 'delta', 'gulf', 'neweng', 'downeast', 'necoast']) {
  const b = ENV[k], polar = k === 'tundra' || k === 'rockice' || k === 'ice', snowy = k === 'ice', n = { sky: ['#0a1020', '#121d30', '#1b283b'], sun: [-0.4, 0.6, -0.5], sunCol: '#9db4e0', sunI: snowy ? 0.8 : 1.4, hemi: ['#5b739c', '#2a2f2a', snowy ? 0.75 : 1.2], fog: ['#101a28', 25, polar ? 330 : 270], cloud: polar ? 0.12 : 0.35, hills: ['#0e1622', '#121c2a', '#162231'], dustA: b.dustA * 0.8, expo: 1.1, night: true, aurora: polar ? 1 : 0, flakes: polar && b.flakes ? 0.4 : 0 };
  ENV[k + '_night'] = Object.assign({}, b, n); ENV[k + '_storm'] = Object.assign({}, b, n, { cloud: 0.9, rain: true, wet: true });
}

/* ---------- small geometry and texture helpers ---------- */
function mergeGeos(list) {
  let n = 0; const gs = list.map(g => { const h = g.index ? g.toNonIndexed() : g; n += h.attributes.position.count; return h; });
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), C = new Float32Array(n * 3).fill(1);
  let o = 0;
  for (const g of gs) {
    const c = g.attributes.position.count;
    P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) U.set(g.attributes.uv.array, o * 2);
    if (g.attributes.color) C.set(g.attributes.color.array, o * 3);
    o += c;
  }
  const r = new THREE.BufferGeometry();
  r.setAttribute('position', new THREE.BufferAttribute(P, 3)); r.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  r.setAttribute('uv', new THREE.BufferAttribute(U, 2)); r.setAttribute('color', new THREE.BufferAttribute(C, 3));
  return r;
}
function tint(g, col, col2) {
  const a = new Col(col), b = new Col(col2 || col), p = g.attributes.position, n = p.count, c = new Float32Array(n * 3);
  g.computeBoundingBox(); const y0 = g.boundingBox.min.y, h = g.boundingBox.max.y - y0 || 1;
  for (let i = 0; i < n; i++) { const t = (p.getY(i) - y0) / h; c[i * 3] = lerp(a.r, b.r, t); c[i * 3 + 1] = lerp(a.g, b.g, t); c[i * 3 + 2] = lerp(a.b, b.b, t); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g;
}
const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
const cyl = (r1, r2, h, s, x = 0, y = 0, z = 0) => new THREE.CylinderGeometry(r1, r2, h, s).translate(x, y, z);
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d', { willReadFrequently: false }), w, h); return c; }
function canvasTex(w, h, draw, o = {}) {
  const t = new THREE.CanvasTexture(canvas(w, h, draw));
  if (o.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  if (o.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = o.aniso || 4; return t;
}

/* Tileable noise field shared by the texture painters. */
const NF = 256; let noiseField = null;
function field() {
  if (noiseField) return noiseField;
  const f = new Float32Array(NF * NF);
  for (const [cells, amp] of [[8, 0.42], [16, 0.27], [32, 0.17], [64, 0.09], [128, 0.05]]) {
    const st = NF / cells;
    for (let y = 0; y < NF; y++) for (let x = 0; x < NF; x++) {
      const gx = x / st, gy = y / st, ix = gx | 0, iy = gy | 0; let u = gx - ix, v = gy - iy; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
      const h = (a, b) => hash2(a % cells, b % cells, cells);
      f[y * NF + x] += amp * lerp(lerp(h(ix, iy), h(ix + 1, iy), u), lerp(h(ix, iy + 1), h(ix + 1, iy + 1), u), v);
    }
  }
  return noiseField = f;
}
const nf = (x, y) => noiseField[((y | 0) & 255) * NF + ((x | 0) & 255)];

function detailTexture(soft) {
  field();
  return canvasTex(256, 256, (g, w, h) => {
    const im = g.createImageData(w, h), rng = makeRng(4);
    for (let i = 0; i < w * h; i++) { const x = i % w, y = i / w | 0; const v = 150 + (nf(x, y) - 0.5) * 150 + (nf(x * 3 + 40, y * 3) - 0.5) * 80 + (rng() - 0.5) * 46; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = clamp(soft ? 205 + (v - 150) * 0.24 : v + 40, 0, 255); im.data[i * 4 + 3] = 255; }
    g.putImageData(im, 0, 0);
  }, { repeat: true });
}

/* One texture spans the road and both verges; the outer edge fades into the terrain. */
function roadTexture(stage, env, icy) {
  field();
  const W = 1024, H = 1024, full = 2 * (stage.hw + 5), def = stage.def, tar = def.surface === 'tarmac', snow = def.surface === 'snow';
  const c = x => new Col(x).convertLinearToSRGB();
  const own = !def.real || snow ? [env.road, env.roadB, env.roadD] : tar ? ['#55575b', '#636569', '#404246'] : (def.surface === 'dirt' || def.surface === 'mud') && env.dirt ? env.dirt : def.surface === 'mud' ? ['#6d5b47', '#7f6c56', '#48392b'] : def.surface === 'dirt' ? ['#9a7450', '#b08a63', '#64462d'] : [env.road, env.roadB, env.roadD], A = c(own[0]), B = c(own[1]), D = c(own[2]), G = c(env.ground[0]), G2 = c(env.ground[2]);
  const col = canvas(W, H, g => {
    const im = g.createImageData(W, H), d = im.data, rng = makeRng(9);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const m = (x / W - 0.5) * full, am = Math.abs(m), i = (y * W + x) * 4;
      const n1 = nf(x / 4, y / 4), n2 = nf(x, y), n3 = nf(x * 2 + 70, y * 2 + 9), gr = rng();
      let r, gg, b, a = 1;
      const edge = stage.hw + (n1 - 0.5) * (tar ? 0.25 : 1.5) + (n3 - 0.5) * (tar ? 0.12 : 0.6);
      // Two worn wheel tracks
      const rut = Math.exp(-(((am - 1.35 + (n1 - 0.5) * 0.5) / 0.52) ** 2));
      const mid = Math.exp(-((m / 0.55) ** 2));
      let t = clamp(rut * 0.85 + (n2 - 0.5) * 0.7, 0, 1), k = clamp((mid * 0.5 + smooth(stage.hw - 1.4, stage.hw, am) * 0.75) + (n1 - 0.5) * 0.9, 0, 1);
      if (tar) { t = clamp(rut * 0.6 + (n1 - 0.5) * 0.7, 0, 1); k = clamp((n1 - 0.55) * 1.6, 0, 0.8); }
      r = lerp(lerp(A.r, B.r, t), D.r, k * 0.7); gg = lerp(lerp(A.g, B.g, t), D.g, k * 0.7); b = lerp(lerp(A.b, B.b, t), D.b, k * 0.7);
      const grit = (gr - 0.5) * (tar ? 0.07 : snow ? 0.035 : 0.13) + (n3 - 0.5) * (snow ? 0.06 : 0.14);
      r += grit; gg += grit; b += grit;
      if (tar) {
        const crack = Math.abs(nf(x / 2 + 30, y / 2 + 90) - 0.5) < 0.004 ? 0.12 : 0; r -= crack; gg -= crack; b -= crack;
        if (am > stage.hw - 0.34 && am < stage.hw - 0.2 && n3 > 0.36) r = gg = b = 0.80 + (n2 - 0.5) * 0.2;
        if (def.lines === false) { /* unmarked road */ } else if (def.real) { if (am > 0.07 && am < 0.17 && n3 > 0.36) { r = 0.83; gg = 0.62; b = 0.12; } } else if (am < 0.07 && (y % 512) < 230 && n3 > 0.38) r = gg = b = 0.78;
      }
      if (icy && am < edge) { const f = clamp(0.62 + (n1 - 0.5) * 2.4, 0.1, 0.95); r = lerp(r, 0.80, f); gg = lerp(gg, 0.88, f); b = lerp(b, 0.96, f); }
      const ov = smooth(edge - 0.12, edge + 0.25, am);
      if (ov > 0) {
        const gm = clamp((n2 - 0.42) * 3, 0, 1) * (am > stage.hw + 1.6 ? 0.45 : 1), sh = (n3 - 0.5) * 0.22 + (gr - 0.5) * 0.08;
        r = lerp(r, lerp(G.r, G2.r, gm) + sh, ov); gg = lerp(gg, lerp(G.g, G2.g, gm) + sh, ov); b = lerp(b, lerp(G.b, G2.b, gm) + sh * 0.8, ov);
      }
      const out = am - stage.hw - 2.9 + (n1 - 0.5) * 2; if (out > 0) a = 1 - smooth(0, 1.5, out);
      d[i] = clamp(r, 0, 1) * 255; d[i + 1] = clamp(gg, 0, 1) * 255; d[i + 2] = clamp(b, 0, 1) * 255; d[i + 3] = a * 255;
    }
    g.putImageData(im, 0, 0);
  });
  const t = new THREE.CanvasTexture(col); t.colorSpace = THREE.SRGBColorSpace; t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
}
function bumpTexture() {
  field();
  return canvasTex(256, 256, (g, w, h) => {
    const im = g.createImageData(w, h), rng = makeRng(14);
    for (let i = 0; i < w * h; i++) { const x = i % w, y = i / w | 0, v = 128 + (nf(x * 2, y * 2) - 0.5) * 190 + (rng() - 0.5) * 90; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = clamp(v, 0, 255); im.data[i * 4 + 3] = 255; }
    g.putImageData(im, 0, 0);
  }, { repeat: true, srgb: false });
}

/* ---------- vegetation ---------- */
/* Each species has one atlas: foliage on the left half, bark on the right. */
function foliageAtlas(kind) {
  return canvasTex(1024, 512, (g) => {
    const rng = makeRng(kind.length * 97 + kind.charCodeAt(0)), R = (a, b) => a + rng() * (b - a);
    g.clearRect(0, 0, 1024, 512);
    g.save(); g.beginPath(); g.rect(0, 0, 504, 512); g.clip();
    const hsl = (h, s, l) => `hsl(${h} ${s}% ${l}%)`;
    if (kind === 'spruce' || kind === 'spruceSnow') {
      g.fillStyle = hsl(120, 26, 13); g.fillRect(0, 0, 504, 250);
      for (let i = 0; i < 1500; i++) {
        const x = R(-10, 514), y = R(0, 390), l = R(40, 118), t = y / 390;
        g.strokeStyle = hsl(R(95, 135), R(26, 40), R(14, 24) + t * 14); g.lineWidth = R(2, 5);
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + R(-22, 22), y + l); g.stroke();
      }
      if (kind === 'spruceSnow') for (let i = 0; i < 620; i++) {
        const x = R(-10, 514), y = R(-10, 340), w = R(14, 46);
        g.fillStyle = `hsl(212 ${R(22, 40)}% ${R(80, 97)}%)`; g.beginPath(); g.ellipse(x, y, w, R(5, 14), R(-0.2, 0.2), 0, 7); g.fill();
      }
    } else if (kind === 'birchBare' || kind === 'oakBare') {
      const wood = kind === 'oakBare'; const br = (x, y, a, l, w) => { if (l < 9) return; const nx = x + Math.cos(a) * l, ny = y + Math.sin(a) * l; g.strokeStyle = wood ? hsl(25, 12, R(20, 40)) : hsl(215, 14, R(46, 70)); g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); for (let i = 0; i < 3; i++) br(nx, ny, a + R(-0.6, 0.6), l * R(0.6, 0.85), w * 0.66); };
      br(252, 500, -Math.PI / 2, 120, 9); br(252, 470, -2.0, 95, 7); br(252, 470, -1.1, 95, 7);
    } else if (kind === 'palm') {
      // One feather-shaped frond, stem at the bottom
      for (let i = 0; i < 92; i++) { const t = i / 92, y = 500 - t * 470, len = 150 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.13)) + 14; for (const s of [-1, 1]) { g.strokeStyle = hsl(R(82, 108), R(38, 56), R(26, 46)); g.lineWidth = R(6, 10); g.beginPath(); g.moveTo(252, y); g.quadraticCurveTo(252 + s * len * 0.6, y - 18, 252 + s * len, y + R(4, 34)); g.stroke(); } } g.strokeStyle = hsl(62, 40, 42); g.lineWidth = 10; g.beginPath(); g.moveTo(252, 512); g.lineTo(252, 26); g.stroke();
    } else if (kind === 'pine') {
      for (let k = 0; k < 85; k++) {
        const a0 = R(0, 7), r0 = Math.sqrt(rng()) * 195, cx = 252 + Math.cos(a0) * r0, cy = 256 + Math.sin(a0) * r0 * 0.86, L = R(24, 42) + (cy < 256 ? 7 : 0);
        for (let i = 0; i < 40; i++) { const a = R(0, 7), l = R(18, 46); g.strokeStyle = hsl(R(85, 125), R(24, 36), L * R(0.6, 1.1)); g.lineWidth = R(1.6, 3.2); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * l, cy + Math.sin(a) * l); g.stroke(); }
      }
    } else {
      const pal = { birch: [[70, 100], [38, 55], [32, 54]], acacia: [[64, 88], [26, 40], [30, 50]], scrub: [[52, 80], [22, 36], [28, 46]], scrubDry: [[30, 48], [30, 48], [30, 48]], oak: [[84, 118], [32, 48], [24, 44]], oakLight: [[70, 96], [38, 54], [32, 54]], oakRed: [[4, 24], [58, 80], [30, 50]], oakGold: [[36, 50], [70, 90], [42, 60]], oakRust: [[18, 36], [58, 78], [32, 52]] }[kind];
      const N = kind === 'acacia' ? 1900 : 1150;
      for (let i = 0; i < N; i++) {
        const a = R(0, 7), r = Math.pow(rng(), 0.6) * 232, x = 252 + Math.cos(a) * r, y = 256 + Math.sin(a) * r, lit = (1 - y / 512) * 0.6 + 0.55;
        g.fillStyle = hsl(R(...pal[0]), R(...pal[1]), R(...pal[2]) * lit);
        g.beginPath(); g.ellipse(x, y, kind === 'acacia' ? R(5, 11) : R(8, 17), kind === 'acacia' ? R(3, 6) : R(5, 10), R(0, 7), 0, 7); g.fill();
      }
    }
    g.restore();
    const bark = { palm: '#8a7a66', birch: '#e2ded2', birchBare: '#d9d8d3', pine: '#9a5a34', spruce: '#4b3a2c', spruceSnow: '#50443b', scrubDry: '#6b573f', oak: '#5b4c40', oakLight: '#6d6055', oakRed: '#594a40', oakGold: '#6a5b4f', oakRust: '#54463c', oakBare: '#62564c', acacia: '#6d5a44', scrub: '#6b573f' }[kind];
    g.fillStyle = bark; g.fillRect(520, 0, 504, 512);
    for (let i = 0; i < 420; i++) {
      const wh = kind.startsWith('birch');
      g.fillStyle = wh ? `rgba(35,32,30,${R(0.1, 0.8)})` : `rgba(${rng() < 0.5 ? '20,12,8' : '230,200,170'},${R(0.05, 0.3)})`;
      wh ? g.fillRect(R(520, 1000), R(0, 512), R(8, 60), R(1, 5)) : g.fillRect(R(520, 1016), R(-40, 512), R(2, 7), R(20, 110));
    }
  }, { aniso: 4 });
}
function halfUV(g, off, sx = 0.485, bottom = 0, top = 1) {
  const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, off + 0.004 + u.getX(i) * sx, bottom + u.getY(i) * (top - bottom)); return g;
}
function leafCard(w, h, pos, centre, rng, flat) {
  const g = new THREE.PlaneGeometry(w, h);
  if (flat) g.rotateX(-Math.PI / 2 + (rng() - 0.5) * 0.5); else g.rotateX((rng() - 0.5) * 1.1);
  g.rotateY(rng() * 6.3); g.translate(pos.x, pos.y, pos.z);
  // Normals point away from the crown so the whole tree shades like a volume.
  const p = g.attributes.position, n = g.attributes.normal, v = new V3();
  for (let i = 0; i < p.count; i++) { v.set(p.getX(i) - centre.x, (p.getY(i) - centre.y) * 0.9 + 0.7, p.getZ(i) - centre.z).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
  halfUV(g, 0);
  const s = clamp(0.62 + (pos.y - centre.y) * 0.13 + (pos.distanceTo(centre)) * 0.09, 0.45, 1.08); return tint(g, new Col(s, s, s));
}
function treeGeo(kind, seed) {
  const rng = makeRng(seed), parts = [], R = (a, b) => a + rng() * (b - a);
  const trunk = (r1, r2, h, x = 0, z = 0, tx = 0, tz = 0) => {
    const g = halfUV(new THREE.CylinderGeometry(r2, r1, h, 6, 1, true), 0.508); g.translate(0, h / 2, 0); g.rotateZ(tx); g.rotateX(tz); g.translate(x, 0, z); return tint(g, '#8a8a8a', '#ffffff');
  };
  if (kind.startsWith('spruce')) {
    const H = 11.5, tiers = 9; parts.push(trunk(0.2, 0.05, H * 0.9));
    for (let i = 0; i < tiers; i++) {
      const t = i / (tiers - 1), y = lerp(1.7, H - 1.0, Math.pow(t, 0.92)), r = lerp(2.35, 0.42, Math.pow(t, 0.85)) * R(0.9, 1.08), h = lerp(2.5, 1.5, t);
      const g = new THREE.ConeGeometry(r, h, 9, 1, true); g.rotateY(R(0, 3)); g.translate(0, y, 0);
      const u = g.attributes.uv, n = g.attributes.normal, p = g.attributes.position;
      for (let k = 0; k < u.count; k++) u.setXY(k, 0.004 + ((u.getX(k) * 2.0 + i * 0.37) % 1) * 0.0 + (k % 2 ? 0.02 : 0.47) * 1, u.getY(k));
      // Even wrap without crossing into the bark half
      for (let k = 0; k < u.count; k++) { const c = k % 10; u.setX(k, 0.01 + Math.abs(((c * 0.31 + i * 0.13) % 1) * 2 - 1) * 0.47); }
      const q = new V3(); for (let k = 0; k < n.count; k++) { q.set(p.getX(k), 0.75, p.getZ(k)).normalize(); n.setXYZ(k, q.x, q.y, q.z); }
      parts.push(tint(g, '#ffffff', '#6a6a6a'));
    }
  } else if (kind === 'birch') {
    parts.push(trunk(0.15, 0.05, 8, 0, 0, 0.03, 0.02)); const c = new V3(0, 6.6, 0);
    for (let i = 0; i < 20; i++) { const a = R(0, 6.3), y = R(-1, 1), r = Math.sqrt(1 - y * y * 0.8) * R(0.45, 1) * 1.75; parts.push(leafCard(R(2.1, 2.9), R(2.1, 2.9), new V3(Math.cos(a) * r, c.y + y * 3.3, Math.sin(a) * r), c, rng)); }
  } else if (kind === 'oakBare') {
    parts.push(trunk(0.24, 0.10, 6.2, 0, 0, 0.02, -0.02));
    for (let i = 0; i < 5; i++) { const g = halfUV(new THREE.PlaneGeometry(R(6.6, 8), R(7.4, 9)), 0); g.rotateY(i * Math.PI / 5 + 0.2); g.translate(0, 7.4, 0); parts.push(tint(g, '#dddddd')); }
  } else if (kind.startsWith('oak')) {
    parts.push(trunk(0.27, 0.12, 7, 0, 0, 0.02, -0.02)); for (let i = 0; i < 3; i++) parts.push(trunk(0.11, 0.04, 4.6, 0, 0, Math.cos(i * 2.1) * 0.5, Math.sin(i * 2.1) * 0.5).translate(0, 3.6, 0)); const c = new V3(0, 7.4, 0);
    for (let i = 0; i < 30; i++) { const a = R(0, 6.3), y = R(-1, 1), r = Math.sqrt(Math.max(0.1, 1 - y * y * 0.8)) * R(0.45, 1) * 2.9; parts.push(leafCard(R(2.6, 3.7), R(2.4, 3.3), new V3(Math.cos(a) * r, c.y + y * 3.5, Math.sin(a) * r), c, rng)); }
  } else if (kind === 'birchBare') {
    parts.push(trunk(0.13, 0.05, 4.2));
    for (let i = 0; i < 4; i++) { const g = halfUV(new THREE.PlaneGeometry(5.4, 7), 0); g.rotateY(i * Math.PI / 4 + 0.2); g.translate(0, 5.2, 0); parts.push(tint(g, '#dddddd')); }
  } else if (kind === 'palm') {
    // Leaning trunk in short sections, then a crown of drooping fronds
    let x = 0; const seg = 7, H = 8.2; for (let i = 0; i < seg; i++) { const lean = 0.06 + i * 0.035, h = H / seg, g = halfUV(new THREE.CylinderGeometry(0.13 - i * 0.005, 0.145 - i * 0.005, h * 1.06, 6, 1, true), 0.508); g.rotateZ(-lean); g.translate(x + Math.sin(lean) * h / 2, (i + 0.5) * h * 0.99, 0); x += Math.sin(lean) * h; parts.push(tint(g, '#9a9a9a', '#ffffff')); }
    for (let i = 0; i < 15; i++) { const g = new THREE.PlaneGeometry(1.25, 3.5, 1, 5), p = g.attributes.position, up = R(0.35, 1.0) - (i % 3) * 0.32, yaw = i / 15 * 6.283 * 2 + R(-0.15, 0.15), q = new V3(); halfUV(g, 0); for (let k = 0; k < p.count; k++) { const t = p.getY(k) + 1.75, w = p.getX(k), a = up - t * 0.42; let r = 0, y = 0; for (let s = 0; s < 6; s++) { const u = t * (s + 0.5) / 6, b = up - u * 0.42; r += Math.cos(b) * t / 6; y += Math.sin(b) * t / 6; } p.setXYZ(k, x + Math.cos(yaw) * r - Math.sin(yaw) * w, H + 0.05 + y - Math.abs(w) * 0.28, Math.sin(yaw) * r + Math.cos(yaw) * w); q.set(Math.cos(yaw) * 0.45, 1, Math.sin(yaw) * 0.45).normalize(); g.attributes.normal.setXYZ(k, q.x, q.y, q.z); void a; } parts.push(tint(g, '#8f8f8f', '#ffffff')); }
  } else if (kind === 'pine') {
    parts.push(trunk(0.22, 0.09, 10.5, 0, 0, -0.02, 0.03)); const c = new V3(0, 10.2, 0);
    for (let i = 0; i < 15; i++) { const a = R(0, 6.3), y = R(-1.2, 1), r = R(0.3, 1.9) * (y > 0.5 ? 0.6 : 1); parts.push(leafCard(R(2.2, 3.1), R(1.7, 2.3), new V3(Math.cos(a) * r, c.y + y * 2, Math.sin(a) * r), c, rng)); }
  } else if (kind === 'acacia') {
    for (let i = 0; i < 4; i++) parts.push(trunk(0.17, 0.05, 5.4, 0, 0, Math.cos(i * 1.6 + 0.3) * 0.5, Math.sin(i * 1.6 + 0.3) * 0.5)); const c = new V3(0, 3.4, 0);
    for (let i = 0; i < 17; i++) { const a = R(0, 6.3), r = Math.sqrt(rng()) * 3.6; parts.push(leafCard(R(3, 4.2), R(3, 4.2), new V3(Math.cos(a) * r, 5.3 + R(-0.35, 0.5) - r * 0.06, Math.sin(a) * r), c, rng, true)); }
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, r = R(2.2, 3.7); const g = leafCard(3.1, 1.15, new V3(Math.cos(a) * r, 5.15, Math.sin(a) * r), c, rng); parts.push(g); }
  } else if (kind.startsWith('scrub')) {
    const c = new V3(0, 0.3, 0);
    for (let i = 0; i < 9; i++) { const a = R(0, 6.3), r = R(0.1, 0.85); parts.push(leafCard(R(1.3, 1.9), R(1.1, 1.5), new V3(Math.cos(a) * r, R(0.45, 1.0), Math.sin(a) * r), c, rng)); }
  }
  const g = mergeGeos(parts);
  if (kind.startsWith('oak')) { g.userData = { h: 12.6, w: kind === 'oakBare' ? 8 : 9.4 }; return g; } if (kind === 'scrubDry') { g.userData = { h: 1.9, w: 3.6 }; return g; }
  g.userData = { h: { spruce: 12.6, spruceSnow: 12.6, birch: 11, birchBare: 9, pine: 13, acacia: 7, scrub: 1.9, palm: 11.5 }[kind], w: { palm: 8.4, spruce: 5, spruceSnow: 5, birch: 6, birchBare: 5.6, pine: 6, acacia: 12, scrub: 3.6 }[kind] };
  return g;
}

/* Leaves and grass are lit by their given normals on both sides, not flipped on the back. */
function leafy(mat, extra) {
  mat.onBeforeCompile = s => { if (extra) extra(s); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal = normalize(vNormal);'); }; return mat;
}
/* Draw a tree once into a small picture; distant trees use crossed copies of it. */
function impostor(renderer, geo, mat, env) {
  const { h, w } = geo.userData, rt = new THREE.WebGLRenderTarget(256, 256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-w / 2, w / 2, h, 0, 0.1, 60); cam.position.set(0, 0, 30);
  sc.add(new THREE.Mesh(geo, mat));
  sc.add(new THREE.HemisphereLight(env.hemi[0], env.hemi[1], env.hemi[2])); const l = new THREE.DirectionalLight(env.sunCol, env.sunI * 0.62); l.position.set(0.5, 0.9, 0.7); sc.add(l);
  const a = renderer.getClearAlpha(), c = renderer.getClearColor(new Col()); renderer.setClearColor(0x000000, 0);
  renderer.setRenderTarget(rt); renderer.clear(); renderer.render(sc, cam); renderer.setRenderTarget(null); renderer.setClearColor(c, a);
  const m = new THREE.MeshBasicMaterial({ map: rt.texture, alphaTest: 0.32, side: THREE.DoubleSide });
  const q = [0, 1].map(i => new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0).rotateY(i * Math.PI / 2));
  return { geo: mergeGeos(q), mat: m, rt };
}

/* ---------- sky ---------- */
function makeSky(env) {
  const u = { top: { value: new Col(env.sky[0]) }, mid: { value: new Col(env.sky[1]) }, low: { value: new Col(env.sky[2]) }, fogc: { value: new Col(env.fog[0]) },
    sun: { value: new V3(...env.sun).normalize() }, sunc: { value: new Col(env.sunCol) }, cloud: { value: env.cloud }, night: { value: env.night ? 1 : 0 }, aur: { value: env.aurora || 0 }, t: { value: 0 } };
  const m = new THREE.ShaderMaterial({
    uniforms: u, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
    fragmentShader: `varying vec3 d;uniform vec3 top,mid,low,sun,sunc,fogc;uniform float cloud,night,t,aur;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.07+3.1;a*=.5;}return s;}
      void main(){vec3 v=normalize(d);float y=max(v.y,0.);float s=max(dot(v,sun),0.);
        vec3 c=mix(mid,top,pow(smoothstep(0.,.75,y),.62));
        c=mix(c,mix(low,mid,1.-pow(s,1.5)*.9),exp(-y*7.));
        c+=sunc*(pow(s,900.)*14.+pow(s,60.)*.35+pow(s,7.)*.16)*(1.-night*.9);
        if(night>.5){vec3 g=floor(v*240.);float st=step(.9982,h(g.xy+g.z*7.13));c+=vec3(.75,.82,1.)*st*(1.-cloud)*smoothstep(.02,.2,v.y);}
        if(aur>0.&&v.y>.02){vec2 p=v.xz/(v.y+.22);float w=fb(p*.9+vec2(t*.012,0.));float b=fract(p.y*.42+w*1.25+.2);float band=exp(-pow((b-.42)*5.2,2.));float cur=n(vec2(p.x*7.+w*9.,t*.22))*.7+.3;
          vec3 k=mix(vec3(.08,.95,.48),vec3(.55,.25,.95),smoothstep(.22,.72,v.y));c+=aur*k*band*cur*smoothstep(.05,.26,v.y)*smoothstep(1.,.45,v.y)*.62;}
        if(v.y>.01){vec2 p=v.xz/(v.y+.12)*1.25+t*.004;float f=fb(p);float k=smoothstep(1.-cloud*.95,1.25-cloud*.55,f+.22);float k2=fb(p+sun.xz*.16);
          vec3 cc=mix(mix(mid,vec3(1),.62),sunc,.35)*(1.05-.55*smoothstep(.35,.8,k2));cc=mix(cc,vec3(.035,.045,.065),night);c=mix(c,cc,k*smoothstep(.01,.2,v.y)*.86);}
        c=mix(fogc,c,smoothstep(-.02,.1,v.y));gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const s = new THREE.Mesh(new THREE.SphereGeometry(1900, 32, 20), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}
function makeHills(env, seed, sea) {
  const g = new THREE.Group(), fog = new Col(env.fog[0]);
  [[1500, 1, 2], [1150, 0.62, 1], [820, 0.34, 0]].forEach(([rad, k, ci], L) => {
    const N = 220, P = [], C = [], I = [], cBase = fog.clone(), cTop = new Col(env.hills[ci]), snow = new Col('#eef1f6');
    for (let i = 0; i <= N; i++) {
      const a = i / N * Math.PI * 2, q = i % N / N * Math.PI * 2, nx = Math.cos(q) * 2.6 + L * 9, nz = Math.sin(q) * 2.6;
      let h = 0.5 + 0.5 * fbm(nx, nz, seed + L, 3) * 1.6;
      if (env.snowcap) h = 0.35 + (1 - Math.abs(noise2(nx * 1.7, nz * 1.7, seed + L))) * 0.5 + fbm(nx * 6, nz * 6, seed, 3) * 0.32;
      h = Math.max(0.12, h) * env.hillH * k; if (sea !== undefined && sea !== null) { const d = Math.atan2(Math.cos(a), Math.sin(a)) - sea; h *= smooth(0.75, 1.5, Math.abs(Math.atan2(Math.sin(d), Math.cos(d)))); }
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      for (let j = 0; j < 4; j++) {
        const t = [0, 0.3, 0.72, 1][j], jag = j && j < 3 ? fbm(nx * 9 + j * 5, nz * 9, seed + 3, 2) * 0.22 : 0;
        P.push(x, -90 + (90 + h) * clamp(t + jag, 0, 1), z);
        const c = cBase.clone().lerp(cTop, [0, 0.45, 1, 1][j]);
        if (env.snowcap && t + jag > 0.66 && ci) c.lerp(env.night ? new Col('#31425c') : snow, 0.75);
        C.push(c.r, c.g, c.b);
      }
      if (i < N) for (let j = 0; j < 3; j++) { const o = i * 4 + j; I.push(o, o + 1, o + 4, o + 1, o + 5, o + 4); }
    }
    const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); m.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); m.setIndex(I);
    const mesh = new THREE.Mesh(m, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide, depthWrite: false })); mesh.renderOrder = -9 + L; mesh.frustumCulled = false; g.add(mesh);
  });
  return g;
}

/* ---------- the world ---------- */
class World {
  constructor(stage, renderer, quality) {
    this.stage = stage; this.env = ENV[stage.def.env]; this.renderer = renderer; this.q = quality;
    this.scene = new THREE.Scene(); this.colliders = new Map(); this.groups = []; this.trash = []; this.time = { value: 0 }; this.carPos = { value: new V3() };
    this.flying = []; this.soft = [];
  }
  /* Built in steps so the loading bar can move. */
  *build() {
    const { env, scene } = this;
    scene.fog = new THREE.Fog(env.fog[0], env.fog[1], env.fog[2]);
    this.sky = makeSky(env); this.hills = makeHills(env, this.stage.seed & 255, this.stage.def.real && this.stage.def.real.sea); scene.add(this.sky, this.hills);
    this.hemi = new THREE.HemisphereLight(env.hemi[0], env.hemi[1], env.hemi[2]); scene.add(this.hemi);
    const sun = this.sun = new THREE.DirectionalLight(env.sunCol, env.sunI); this.sunDir = new V3(...env.sun).normalize();
    sun.castShadow = !env.night && this.q.shadow > 0; sun.shadow.mapSize.set(this.q.shadow || 512, this.q.shadow || 512);
    const c = sun.shadow.camera; c.left = c.bottom = -46; c.right = c.top = 46; c.near = 10; c.far = 260; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.06;
    scene.add(sun, sun.target);
    const pm = new THREE.PMREMGenerator(this.renderer), es = new THREE.Scene(); es.add(this.sky.clone());
    const gd = new THREE.Mesh(new THREE.CircleGeometry(1800, 24).rotateX(-Math.PI / 2).translate(0, -40, 0), new THREE.MeshBasicMaterial({ color: new Col(env.ground[0]).multiplyScalar(env.night ? 0.05 : 0.7) })); es.add(gd);
    this.envRT = pm.fromScene(es, 0.02, 0.1, 3000); this.envMap = this.envRT.texture; pm.dispose();
    yield 'Shaping the terrain'; this.terrain();
    yield 'Grading the road'; this.road();
    yield 'Planting trees'; this.vegetation();
    yield 'Growing grass'; this.grass();
    yield 'Building the start and finish'; this.furniture();
    if (this.stage.def.real) { yield 'Placing houses, barns and creeks'; this.places(); }
    yield 'Letting the crowd in'; this.crowd(); this.parked();
  }

  addCollider(x, z, r, h, y, extra) {
    const c = Object.assign({ x, z, r, h, y }, extra);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const k = (Math.floor(x / 16) + a + 4096) * 8192 + Math.floor(z / 16) + b + 4096;
      let l = this.colliders.get(k); if (!l) this.colliders.set(k, l = []); l.push(c);
    }
    return c;
  }
  at(i, lat) { const s = this.stage; return [s.X[i] + s.RX[i] * lat, s.Z[i] + s.RZ[i] * lat]; }

  terrain() {
    const { stage: st, env, scene } = this, g0 = env.ground.map(c => new Col(c)), tmp = new Col(), snow = new Col('#e9eef5');
    const det = detailTexture(env.ground[0] === '#e4edf6'); const mat = this.groundMat = new THREE.MeshLambertMaterial({ vertexColors: true, map: det });
    this.trash.push(mat, det);
    for (const c of st.chunks.values()) {
      const n = c.res, m = n + 1, s = CHUNK / n, ox = c.cx * CHUNK, oz = c.cz * CHUNK, tot = m * m + 4 * m;
      const P = new Float32Array(tot * 3), N = new Float32Array(tot * 3), C = new Float32Array(tot * 3), U = new Float32Array(tot * 2), I = [];
      let lo = 1e9, hi = -1e9;
      for (let b = 0; b < m; b++) for (let a = 0; a < m; a++) {
        const i = b * m + a, x = ox + a * s, z = oz + b * s, h = c.h[i]; lo = Math.min(lo, h); hi = Math.max(hi, h);
        const hx = (a < n ? c.h[i + 1] : st.gridH(x + s, z)) - (a ? c.h[i - 1] : st.gridH(x - s, z)), hz = (b < n ? c.h[i + m] : st.gridH(x, z + s)) - (b ? c.h[i - m] : st.gridH(x, z - s));
        const l = 1 / Math.hypot(hx, 2 * s, hz); P.set([x, h, z], i * 3); N.set([-hx * l, 2 * s * l, -hz * l], i * 3); U.set([(x + h * 0.8) / 6.4, (z + h * 0.8) / 6.4], i * 2);
        const k = fbm(x / 46, z / 46, 21, 3) + 0.5, d = c.dist ? c.dist[i] : 200, slope = 1 - 2 * s * l;
        tmp.copy(g0[0]).lerp(g0[1], clamp(k, 0, 1)).lerp(g0[2], this.woodland(x, z) * 0.75 * smooth(st.hw + 5, st.hw + 14, d));
        tmp.lerp(g0[3], smooth(env.rockSlope ? 0.10 : 0.14, env.rockSlope ? 0.24 : 0.32, slope));
        if (env.snowcap) tmp.lerp(snow, smooth(...(env.snowAt || [95, 150]), h + k * 30) * (1 - smooth(0.2, 0.4, slope))); if (env.patch) tmp.lerp(snow, smooth(0.52, 0.72, k + env.patch * 0.25 + 0.3 * noise2(x / 17, z / 17, 6)) * smooth(st.hw + 1, st.hw + 7, d));
        if (st.def.water !== undefined) tmp.lerp(g0[2], smooth(st.def.water + 1.4, st.def.water + 0.2, h));
        const v = 1.12 + (hash2(a + c.cx * 20, b + c.cz * 20, 5) - 0.5) * 0.16; C.set([tmp.r * v, tmp.g * v, tmp.b * v], i * 3);
      }
      for (let b = 0; b < n; b++) for (let a = 0; a < n; a++) { const i = b * m + a; I.push(i, i + m, i + 1, i + 1, i + m, i + m + 1); }
      // Skirts hide seams between detailed and coarse chunks.
      let o = m * m; const skirt = (f, rev) => { for (let k = 0; k < m; k++) { const i = f(k), j = o + k; P.set([P[i * 3], P[i * 3 + 1] - 7, P[i * 3 + 2]], j * 3); N.set(N.subarray(i * 3, i * 3 + 3), j * 3); C.set(C.subarray(i * 3, i * 3 + 3), j * 3); U.set(U.subarray(i * 2, i * 2 + 2), j * 2); if (k < n) { const p = f(k + 1); rev ? I.push(i, p, j, p, j + 1, j) : I.push(i, j, p, p, j, j + 1); } } o += m; };
      skirt(k => k, true); skirt(k => n * m + k, false); skirt(k => k * m, false); skirt(k => k * m + n, true);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(I);
      const q = new THREE.Mesh(g, mat); q.receiveShadow = n > 4; q.matrixAutoUpdate = false;
      this.group(q, ox + CHUNK / 2, oz + CHUNK / 2, env.fog[2] + CHUNK); scene.add(q);
    }
    if (st.def.water !== undefined) {
      const nm = canvasTex(256, 256, (g, w, h) => { field(); const im = g.createImageData(w, h); for (let i = 0; i < w * h; i++) { const x = i % w, y = i / w | 0, dx = nf(x + 1, y) - nf(x - 1, y), dy = nf(x, y + 1) - nf(x, y - 1); im.data.set([128 + dx * 620, 128 + dy * 620, 255, 255], i * 4); } g.putImageData(im, 0, 0); }, { repeat: true, srgb: false });
      nm.repeat.set(160, 160); const wm = new THREE.MeshStandardMaterial({ color: '#17333d', roughness: 0.09, metalness: 0.1, envMap: this.envMap, envMapIntensity: 1.1, normalMap: nm, normalScale: new THREE.Vector2(0.35, 0.35) });
      const mid = st.n >> 1; this.water = new THREE.Mesh(new THREE.PlaneGeometry(6400, 6400).rotateX(-Math.PI / 2), wm); this.water.position.set(st.X[mid], st.def.water, st.Z[mid]); this.waterN = nm; scene.add(this.water);
    }
  }
  /* Things that switch off beyond a distance. */
  group(obj, x, z, far, near = 0) { this.groups.push({ obj, x, z, far, near }); }

  road() {
    const { stage: st, env, scene } = this, hw = st.hw;
    const off = st.def.banks ? [0, 1.4, 2.6, hw - 0.3, hw + 0.35, hw + 1.3, hw + 2.4, hw + 3.6, hw + 5] : [0, 1.4, 2.6, hw - 0.3, hw + 0.7, hw + 1.5, hw + 2.4, hw + 3.6, hw + 5];
    const L = [...off.slice(1).reverse().map(v => -v), ...off], w = L.length, full = 2 * (hw + 5), out = { i: 0, lat: 0, s: 0 };
    const bump = bumpTexture(); bump.repeat.set(5, 6);
    const mk = icy => new THREE.MeshStandardMaterial({ map: roadTexture(st, env, icy), roughness: icy ? 0.22 : env.wet ? 0.42 : st.def.surface === 'tarmac' ? 0.82 : 0.96, metalness: 0, envMap: this.envMap, envMapIntensity: icy ? 0.8 : env.wet ? 0.7 : 0.25,
      bumpMap: bump, bumpScale: icy ? 0.4 : env.wet ? 0.3 : st.def.surface === 'tarmac' ? 0.4 : 0.9, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const mats = [mk(false), st.ice.length ? mk(true) : null]; this.roadMat = mats[0];
    const SEG = 40;
    for (let a = 0; a < st.n - 1; a += SEG) {
      const e = Math.min(st.n - 1, a + SEG), rows = e - a + 1, P = [], N = [], U = [], I = [[], []], v = new V3();
      for (let i = a; i <= e; i++) for (let l of L) {
        const deck = st.isBridge && st.isBridge[i]; if (deck) l = clamp(l, -hw - 1.02, hw + 1.02); const x = st.X[i] + st.RX[i] * l, z = st.Z[i] + st.RZ[i] * l, al = Math.abs(l), ee = deck ? 0 : al - hw;
        const road = st.Y[i] + clamp(l, -hw - 2, hw + 2) * st.B[i] + st.verge(ee);
        const y = ee < 2.41 ? road : lerp(road, st.gridH(x, z) + 0.06, (ee - 2.4) / 2.6);
        P.push(x, y, z); U.push(0.5 + l / full, i * DS / 21); N.push(0, 1, 0);
      }
      for (let r = 0; r < rows; r++) for (let k = 0; k < w; k++) {
        const g = (rr, kk) => { rr = clamp(rr, 0, rows - 1); kk = clamp(kk, 0, w - 1); const o = (rr * w + kk) * 3; return [P[o], P[o + 1], P[o + 2]]; };
        const p1 = g(r + 1, k), p0 = g(r - 1, k), q1 = g(r, k + 1), q0 = g(r, k - 1);
        v.set(q1[0] - q0[0], q1[1] - q0[1], q1[2] - q0[2]).cross(new V3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2])); if (v.y < 0) v.negate(); v.normalize(); N.splice((r * w + k) * 3, 3, v.x, v.y, v.z);
      }
      for (let r = 0; r < rows - 1; r++) for (let k = 0; k < w - 1; k++) { const o = r * w + k, t = st.isIce[a + r] ? 1 : 0; I[t].push(o, o + 1, o + w, o + 1, o + w + 1, o + w); }
      const base = new THREE.BufferGeometry(); base.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); base.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); base.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
      for (const t of [0, 1]) if (I[t].length) {
        const g = new THREE.BufferGeometry(); g.attributes = base.attributes; g.setIndex(I[t]);
        const m = new THREE.Mesh(g, mats[t]); m.receiveShadow = true; m.renderOrder = 1; m.matrixAutoUpdate = false; const c = (a + e) >> 1; this.group(m, st.X[c], st.Z[c], env.fog[2] + 60); scene.add(m);
      }
    }
    if (st.hasWalls) this.rails(); if (st.bridges && st.bridges.length) this.bridge();
  }

  /* Steel truss on concrete piers */
  bridge() {
    const { stage: st, scene } = this, hw = st.hw + 1.05, con = [], steel = [];
    const beam = (a, b, w, h, list) => { const A = new V3(...a), Q = new V3(...b), g = new THREE.BoxGeometry(w, h, A.distanceTo(Q)), m = new THREE.Matrix4().lookAt(Q, A, new V3(0, 1, 0)); g.applyMatrix4(m); g.translate((A.x + Q.x) / 2, (A.y + Q.y) / 2, (A.z + Q.z) / 2); list.push(g); };
    for (const b of st.bridges) {
      const at = (i, l, dy) => { const [x, z] = this.at(i, l); return [x, st.Y[i] + l * st.B[i] + dy, z]; }, a = Math.max(0, b.a - 1), e = Math.min(st.n - 1, b.b + 1), tall = b.wide >= 30 ? 5.6 : 0, st3 = 3;
      for (let i = a; i < e; i += st3) { const j = Math.min(e, i + st3); beam(at(i, 0, -0.62), at(j, 0, -0.62), hw * 2, 0.7, con); for (const s of [-1, 1]) beam(at(i, s * hw, -0.5), at(j, s * hw, -0.5), 0.3, 1.3, steel); }
      if (tall) { const P = []; for (let i = a; i <= e; i += st3) P.push(i); P.forEach((i, k) => { const end = k === 0 || k === P.length - 1, n = P[k + 1]; for (const s of [-1, 1]) { if (!end) beam(at(i, s * hw, 0), at(i, s * hw, tall), 0.2, 0.2, steel); if (n !== undefined) { const last = k + 1 === P.length - 1; if (!end && !last) beam(at(i, s * hw, tall), at(n, s * hw, tall), 0.28, 0.3, steel); beam(at(i, s * hw, end || !(k % 2) ? 0.1 : tall), at(n, s * hw, last ? 0.1 : end || !(k % 2) ? tall : 0.1), 0.2, 0.2, steel); } } if (!end) beam(at(i, -hw, tall), at(i, hw, tall), 0.18, 0.24, steel); }); }
      for (let i = a + 9; i < e - 4; i += 12) { const [x, y, z] = at(i, 0, -1), g = st.gridH(x, z) - 1.5; if (y - g > 1.5) { const q = new THREE.BoxGeometry(hw * 1.7, y - g, 1.3); q.rotateY(st.H[i]); q.translate(x, (y + g) / 2, z); con.push(q); } }
      const c = (a + e) >> 1, mk = (l, m) => { if (!l.length) return; const o = new THREE.Mesh(mergeGeos(l), m); o.castShadow = o.receiveShadow = true; this.group(o, st.X[c], st.Z[c], 420); scene.add(o); }; mk(con.splice(0), new THREE.MeshLambertMaterial({ color: '#a7a59d' })); mk(steel.splice(0), new THREE.MeshStandardMaterial({ color: '#5f7d78', roughness: 0.6, metalness: 0.4, envMap: this.envMap }));
    }
  }

  rails() {
    const { stage: st, scene, env } = this, mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.45, envMap: this.envMap, side: THREE.DoubleSide });
    const prof = [[0, 0.42], [0.05, 0.5], [0, 0.58], [0.05, 0.66], [0, 0.74]], posts = [];
    for (const w of st.walls) {
      const P = [], C = [], I = []; const n = w.b - w.a + 1, s = -w.side * -1;      // rail stands on the outside
      for (let i = w.a; i <= w.b; i++) {
        const lat = w.side * (st.hw + 0.85);
        for (const [o, h] of prof) { const [x, z] = this.at(i, lat - w.side * o); P.push(x, st.Y[i] + lat * st.B[i] + h, z); const c = 0.62 + (o ? 0.12 : 0); C.push(c, c, c * 1.03); }
        if (i % 2 === 0) { const [x, z] = this.at(i, lat + w.side * 0.12); posts.push([x, st.Y[i] + lat * st.B[i] + 0.2, z, st.H[i]]); }
      }
      for (let r = 0; r < n - 1; r++) for (let k = 0; k < 4; k++) { const o = r * 5 + k; I.push(o, o + 1, o + 5, o + 1, o + 6, o + 5); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat); m.castShadow = true; const c = (w.a + w.b) >> 1; this.group(m, st.X[c], st.Z[c], 330); scene.add(m);
    }
    this.scatter(tint(box(0.09, 1.1, 0.12), '#8b8d90'), new THREE.MeshLambertMaterial({ vertexColors: true }), posts.map(([x, y, z, h]) => ({ x, y, z, ry: h, s: 1 })), 240);
  }

  /* Instanced copies, split into clusters so off-screen ones are skipped. */
  scatter(geo, mat, items, far, o = {}) {
    const cells = new Map(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), p = new V3(), s = new V3(), size = o.cell || 72;
    for (const t of items) { const k = Math.floor(t.x / size) + ',' + Math.floor(t.z / size); (cells.get(k) || cells.set(k, []).get(k)).push(t); }
    const made = [];
    for (const l of cells.values()) {
      const m = new THREE.InstancedMesh(geo, mat, l.length); let cx = 0, cz = 0;
      l.forEach((t, i) => {
        E.set(t.rx || 0, t.ry || 0, t.rz || 0); M.compose(p.set(t.x, t.y, t.z), t.q || Q.setFromEuler(E), s.set(t.sx || t.s, t.sy || t.s, t.sz || t.s)); m.setMatrixAt(i, M);
        if (t.c) m.setColorAt(i, t.c); cx += t.x; cz += t.z; if (t.ref) t.ref.inst = { m, i };
      });
      m.castShadow = o.shadow !== false; m.receiveShadow = !!o.receive; m.computeBoundingSphere(); m.matrixAutoUpdate = false;
      this.group(m, cx / l.length, cz / l.length, far, o.near || 0); this.scene.add(m); made.push(m);
    }
    return made;
  }

  woodland(x, z) { if (this.stage.def.real) { const c = this.stage.forest(x, z); return clamp(c * 1.25 - 0.08 + 0.35 * fbm(x / 60, z / 60, 41, 2), 0.03, 1); } return this._w ? this._w(x, z) : (this._w = (x, z) => clamp(0.55 + 1.7 * fbm(x / 95, z / 95, 41, 3) + (this.env.density - 0.75), 0, 1))(x, z); }

  /* Spots kept free of trees on real stages: water, side roads, buildings. */
  blocked(x, z) { const l = this.clear.get(Math.floor(x / 12) * 9973 + Math.floor(z / 12)); if (l) for (const [a, b, r] of l) if ((a - x) ** 2 + (b - z) ** 2 < r * r) return true; return false; }
  keepClear(x, z, r) { const n = Math.ceil(r / 12); for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) { const k = (Math.floor(x / 12) + a) * 9973 + Math.floor(z / 12) + b; let l = this.clear.get(k); if (!l) this.clear.set(k, l = []); l.push([x, z, r]); } }

  vegetation() {
    const real = this.stage.def.real;
    if (real) {
      this.clear = new Map(); for (const w of this.stage.waters) for (const p of w.P) if (p.half > 0) this.keepClear(p.x, p.z, p.half + (w.river ? 4 : 1.6));
      this.sides = real.side.map(([paved, c]) => { const P = []; for (let i = 0; i < c.length; i += 2) { const x = -c[i] / 10, z = c[i + 1] / 10, q = P[P.length - 1]; if (q) { const d = Math.hypot(x - q[0], z - q[1]), k = Math.max(1, Math.round(d / 3)); for (let j = 1; j <= k; j++) P.push([lerp(q[0], x, j / k), lerp(q[1], z, j / k)]); } else P.push([x, z]); } return { paved, P }; });
      for (const s of this.sides) for (const [x, z] of s.P) this.keepClear(x, z, 4.4); for (const b of real.bld) this.keepClear(-b[0] / 10, b[1] / 10, Math.hypot(b[2], b[3]) / 20 + 3.5);
    }
    const { stage: st, env } = this, rng = makeRng(st.seed + 3), R = (a, b) => a + rng() * (b - a), kinds = Object.entries(env.trees), sets = {};
    const wy = st.def.water, put = (kind, x, z, d, k) => {
      const y = st.gridH(x, z); if (wy !== undefined && y < wy + 0.5) return;
      const s = R(0.75, 1.3) * (kind.startsWith('scrub') ? R(0.8, 1.3) : 1), v = R(0.78, 1.12);
      (sets[kind] = sets[kind] || []).push({ x, y: y - 0.12, z, ry: R(0, 6.3), rx: R(-0.03, 0.03), rz: R(-0.03, 0.03), s, sy: s * R(0.9, 1.15), c: new Col(v * R(0.94, 1.08), v, v * R(0.88, 1)) });
      if (d < st.hw + 22 && !kind.startsWith('scrub')) this.addCollider(x, z, kind === 'acacia' ? 0.32 : 0.26 * s, 8, y);
    };
    const N = Math.floor(st.n * 2.3 * env.density * this.q.trees);
    for (let i = 0; kinds.length && i < N * 1.6; i++) {
      const at = Math.floor(rng() * st.n), side = rng() < 0.5 ? -1 : 1, d = st.hw + 4.6 + Math.pow(rng(), 1.55) * 125;
      const [x, z] = this.at(at, side * d), rd = st.roadDist(x, z); if (rd < st.hw + 4.2) continue;
      if (rng() > this.woodland(x, z)) continue; if (this.clear && this.blocked(x, z)) continue;
      let t = rng(), k = kinds[0][0]; for (const [n, w] of kinds) if ((t -= w) <= 0) { k = n; break; }
      put(k, x, z, rd);
    }
    for (const k in sets) {
      const g = treeGeo(k, 7), g2 = treeGeo(k, 23), tex = foliageAtlas(k);
      const mat = leafy(new THREE.MeshLambertMaterial({ map: tex, vertexColors: true, alphaTest: 0.38, side: THREE.DoubleSide }));
      const im = impostor(this.renderer, g, mat, env); this.trash.push(tex, mat, im.rt, im.mat);
      const near = this.q.lod, far = env.fog[2] + 30, a = sets[k].filter((_, i) => i % 2), b = sets[k].filter((_, i) => !(i % 2));
      this.scatter(g, mat, a, near); this.scatter(g2, mat, b, near);
      if (!k.startsWith('scrub')) this.scatter(im.geo, im.mat, sets[k], far, { near, shadow: false });
    }
    // Rocks
    const rocks = [], rg = [1, 2, 3].map(s => { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.35 * noise2(x * 1.7 + s * 9, z * 1.7 + y * 2.3, s); p.setXYZ(i, x * n * 1.2, y * n * 0.75, z * n); } g.computeVertexNormals(); return tint(g, new Col(env.ground[3]).multiplyScalar(0.72), new Col(env.ground[3]).lerp(new Col('#ffffff'), st.def.env === 'snow' ? 0.8 : 0.1)); });
    const nr = env.rocks !== undefined ? env.rocks : env.mounds ? 520 : st.def.env === 'alpine' ? 480 : 220;
    for (let i = 0; i < nr; i++) {
      const at = Math.floor(rng() * st.n), sd = rng() < 0.5 ? -1 : 1, d = st.hw + 2.6 + Math.pow(rng(), 2) * 55, [x, z] = this.at(at, sd * d), rd = st.roadDist(x, z); if (rd < st.hw + 2 || (this.clear && this.blocked(x, z))) continue;
      const s = Math.min(R(0.3, 1.5) * (rd > st.hw + 9 ? 1.8 : 1), (rd - st.hw) * 0.4), y = this.ground(x, z, at); if (wy !== undefined && y < wy) continue;
      rocks.push({ x, y: y + s * 0.1, z, ry: R(0, 6), rx: R(-0.4, 0.4), s, k: i % 3 }); if (rd < st.hw + 18 && s > 0.42) this.addCollider(x, z, s * 0.92, 1.2, y);
    }
    // A rock inside every "don't cut" corner
    for (const n of st.notes) if (n.cut) { const i = ((n.s + n.e) / 2 / DS) | 0, [x, z] = this.at(i, -n.dir * (st.hw + 1.25)); if (st.roadDist(x, z) < st.hw + 0.5) continue; const y = this.ground(x, z, i); rocks.push({ x, y: y + 0.12, z, ry: R(0, 6), s: 0.72, k: 0 }); this.addCollider(x, z, 0.68, 1.2, y); }
    const rm = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    rg.forEach((g, k) => this.scatter(g, rm, rocks.filter(r => r.k === k), 260));
    if (env.mounds) { const m = []; for (let i = 0; i < 70; i++) { const at = Math.floor(rng() * st.n), [x, z] = this.at(at, (rng() < 0.5 ? -1 : 1) * (st.hw + R(5, 40))); if (st.roadDist(x, z) < st.hw + 4) continue; const y = st.gridH(x, z), s = R(0.7, 1.5); m.push({ x, y: y - 0.1, z, ry: R(0, 6), s }); this.addCollider(x, z, 0.6 * s, 2, y); }
      const g = new THREE.ConeGeometry(0.8, 2.6, 7, 4), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), n = 1 + 0.4 * noise2(p.getX(i) * 3 + 5, y * 2 + p.getZ(i) * 3, 4); p.setX(i, p.getX(i) * n + y * 0.08); p.setZ(i, p.getZ(i) * n); } g.translate(0, 1.2, 0); g.computeVertexNormals(); this.scatter(tint(g, '#8f4726', '#b9683e'), rm, m, 240); }
  }
  ground(x, z, i) { return this.stage.height(x, z, i, this._o || (this._o = { i: 0, lat: 0, s: 0 })); }

  grass() {
    const { stage: st, env } = this, rng = makeRng(st.seed + 8), R = (a, b) => a + rng() * (b - a);
    const tex = canvasTex(256, 128, (g) => { for (let i = 0; i < 150; i++) { const x = R(8, 248), h = R(45, 124), l = R(32, 74); g.strokeStyle = `rgb(${l * 3.2},${l * 3.2},${l * 3.0})`; g.lineWidth = R(1.5, 3.6); g.beginPath(); g.moveTo(x, 130); g.quadraticCurveTo(x + R(-6, 6), 128 - h * 0.6, x + R(-26, 26), 128 - h); g.stroke(); } });
    const q = [0, 1].map(i => { const g = new THREE.PlaneGeometry(1.5, 0.62).translate(0, 0.27, 0).rotateY(i * 1.6); g.attributes.normal.array.forEach((_, k, a) => a[k] = k % 3 === 1 ? 1 : 0); return tint(g, '#9a9a9a', '#ffffff'); });
    const mat = new THREE.MeshLambertMaterial({ map: tex, vertexColors: true, alphaTest: 0.35, side: THREE.DoubleSide });
    this.sway(mat, 0.09, 0.62); this.trash.push(tex, mat);
    const items = [], A = new Col(env.grass[0]), B = new Col(env.grass[1]), N = st.n * 9 * this.q.grass * (env.grassN ?? 1), wy = st.def.water;
    for (let i = 0; i < N; i++) {
      const at = Math.floor(rng() * st.n), sd = rng() < 0.5 ? -1 : 1, d = st.hw + (st.def.banks ? 2.6 : 0.7) + Math.pow(rng(), 1.8) * 17, [x, z] = this.at(at, sd * d); if (st.roadDist(x, z) < st.hw + 0.4) continue;
      if (this.clear && this.blocked(x, z)) continue; const y = this.ground(x, z, at); if (wy !== undefined && y < wy) continue; const s = R(0.55, 1.35) * (d < st.hw + 2 ? 0.7 : 1);
      items.push({ x, y, z, ry: R(0, 6), s, c: new Col().lerpColors(A, B, rng()).multiplyScalar(R(1.5, 2.2)) });
    }
    if (items.length) this.scatter(mergeGeos(q), mat, items, this.q.grassFar, { shadow: false, cell: 40, receive: true });
  }
  sway(mat, amt, h) {
    const t = this.time; leafy(mat, s => { s.uniforms.uT = t; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      { vec3 ip = instanceMatrix[3].xyz; float k = clamp(position.y / ${h.toFixed(2)}, 0., 1.); transformed.x += sin(uT * 2.1 + ip.x * .6 + ip.z * .35) * ${amt.toFixed(3)} * k; }`); });
  }

  /* ---------- roadside ---------- */
  sign(text, bg, fg, w = 2.4, h = 0.9, o = {}) {
    const t = canvasTex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); if (o.edge) { g.strokeStyle = o.edge; g.lineWidth = 14; g.strokeRect(7, 7, W - 14, H - 14); } g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; let fs = H * 0.62; do { g.font = `italic 800 ${fs}px "Saira Condensed", "Arial Narrow", sans-serif`; fs -= 4; } while (g.measureText(text).width > W * 0.9); g.fillText(text, W / 2, H * 0.54); });
    this.trash.push(t); return t;
  }
  board(i, lat, tex, w, h, y0 = 0.5, faceBack = true) {
    const st = this.stage, [x, z] = this.at(i, lat), y = this.ground(x, z, i), g = new THREE.Group();
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: this.env.night ? 0.35 : 0.06 })); p.position.y = y0 + h / 2; p.castShadow = true;
    const legs = new THREE.Mesh(mergeGeos([box(0.06, y0 + h, 0.06, -w / 2 + 0.1, (y0 + h) / 2, -0.05), box(0.06, y0 + h, 0.06, w / 2 - 0.1, (y0 + h) / 2, -0.05)]), new THREE.MeshLambertMaterial({ color: '#444a50' }));
    g.add(p, legs); g.position.set(x, y, z); g.rotation.y = st.H[i] + (faceBack ? Math.PI : 0); this.scene.add(g); this.group(g, x, z, 300); return g;
  }
  arch(i, title, col) {
    const st = this.stage, w = st.hw + 1.6, H = 5.2, g = new THREE.Group(), c = new Col(col);
    const tube = mergeGeos([box(1.0, H, 1.0, -w, H / 2, 0), box(1.0, H, 1.0, w, H / 2, 0)]);
    const tex = canvasTex(1024, 128, (x, W, T) => { x.fillStyle = col; x.fillRect(0, 0, W, T); x.fillStyle = '#fff'; x.fillRect(0, 0, W, 9); x.fillRect(0, T - 9, W, 9); x.font = 'italic 800 92px "Saira Condensed", "Arial Narrow", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(title, W / 2, T * 0.54); });
    const top = new THREE.Mesh(new THREE.BoxGeometry(w * 2 + 1, 1.25, 1.02), [0, 1, 2, 3, 4, 5].map(k => new THREE.MeshLambertMaterial(k > 3 ? { map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: this.env.night ? 0.7 : 0.12 } : { color: c })));
    top.position.y = H; const m = new THREE.Mesh(tube, new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: this.env.night ? 0.35 : 0 })); m.castShadow = top.castShadow = true;
    g.add(m, top); const y = st.Y[i]; g.position.set(st.X[i], y - 0.15, st.Z[i]); g.rotation.y = st.H[i]; this.scene.add(g); this.group(g, st.X[i], st.Z[i], 420);
    for (const s of [-1, 1]) { const [x, z] = this.at(i, s * w); this.addCollider(x, z, 0.62, 6, y); }
  }
  furniture() {
    const { stage: st, env } = this, rng = makeRng(st.seed + 12), R = (a, b) => a + rng() * (b - a);
    const BL = '#1746d1', RD = '#f0452f'; if (st.def.real) { const t = this.sign(st.def.name, '#0b6b3a', '#ffffff', 3.2, 0.6, { edge: '#ffffff' }); this.board(27, st.hw + 2.6, t, 3.2, 0.6, 1.7); const c = this.sign(st.def.id === 'clendenin' ? 'Welcome to Clendenin' : st.def.region, '#ffffff', '#14181f', 2.2, 0.7, { edge: '#14181f' }); this.board(34, st.hw + 2.6, c, 2.2, 0.7, 1.2); }
    this.startI = 14; this.arch(17, 'START', BL); this.arch((st.finishS / DS) | 0, 'FINISH', RD);
    const mk = (t, b, f, o) => this.sign(t, b, f, 1.5, 0.8, o);
    st.splits.forEach((s, k) => { const i = s / DS | 0, t = mk('SPLIT ' + (k + 1), '#ffd60a', '#14181f'); this.board(i, st.hw + 1.9, t, 1.5, 0.8); this.board(i, -st.hw - 1.9, t, 1.5, 0.8); });
    const f = st.finishS / DS | 0, t1 = mk('100', '#ffffff', '#14181f', { edge: RD }), t2 = mk('200', '#ffffff', '#14181f', { edge: RD });
    for (const s of [-1, 1]) { this.board(f - 50, s * (st.hw + 1.9), t1, 1.5, 0.8); this.board(f - 100, s * (st.hw + 1.9), t2, 1.5, 0.8); }
    // Invented sponsors
    const ads = [['NORDVAL', BL, '#fff'], ['Kestrel Oils', '#ffffff', RD], ['TARN TYRES', '#14181f', '#fff'], ['Hexa Radio', '#ffd60a', '#14181f'], ['LUMO', RD, '#fff']].map(a => this.sign(a[0], a[1], a[2], 3.4, 0.95));
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) { const i = 18 + k * 2 + (k > 2 ? 1 : 0); if (k < 5) this.banner(8 + k * 2, s * (st.hw + 2.1), ads[(k + (s > 0 ? 2 : 0)) % 5]); this.banner(f - 6 + k * 2, s * (st.hw + 2.1), ads[(k + (s > 0 ? 1 : 3)) % 5]); }
    // Chevrons on the outside of tight corners, hay bales inside hairpins
    const chev = canvasTex(256, 128, (g, W, H) => { g.fillStyle = '#d8261c'; g.fillRect(0, 0, W, H); g.strokeStyle = '#fff'; g.lineWidth = 26; for (const x of [40, 120, 200]) { g.beginPath(); g.moveTo(x - 20, 8); g.lineTo(x + 26, 64); g.lineTo(x - 20, 120); g.stroke(); } });
    const chevL = chev.clone(); chevL.wrapS = THREE.RepeatWrapping; chevL.repeat.x = -1; chevL.needsUpdate = true;
    const bales = [];
    for (const n of st.notes) if (n.kind === 'corner') {
      const mid = ((n.s * 0.55 + n.e * 0.45) / DS) | 0;
      if (n.sev === 'h' || n.sev <= '3') for (const k of [-3, 1, 5]) { const i = clamp(mid + k, 0, st.n - 1), g = this.board(i, n.dir * (st.hw + 2.3), n.dir > 0 ? chevL : chev, 1.3, 0.65, 0.75); g.rotation.y += n.dir * 0.45; }
      if (n.sev === 'h' || n.sev === '1') for (let k = -4; k <= 4; k++) { const i = mid + k * 1, [x, z] = this.at(i, -n.dir * (st.hw + 0.7)); if (k % 2 === 0) { const y = this.ground(x, z, i); const c = this.addCollider(x, z, 0.5, 1, y, { soft: 1 }); bales.push({ x, y: y + 0.32, z, ry: st.H[i] + Math.PI / 2, s: 1, ref: c }); } }
    }
    this.scatter(tint(box(1.15, 0.7, 0.62), '#a9873c', '#d9bb66'), new THREE.MeshLambertMaterial({ vertexColors: true }), bales, 220);
    // Marker posts
    const posts = [], pole = st.def.banks, flag = st.def.flags;
    for (let i = 30; i < st.n - 20; i += pole ? 13 : 21) for (const s of [-1, 1]) {
      if ((s > 0 ? st.wallR : st.wallL)[i]) continue; const lat = s * (st.hw + (pole ? 1.6 : 1.0)), [x, z] = this.at(i, lat); if (st.roadDist(x, z) < st.hw - 0.4) continue; const y = this.ground(x, z, i);
      const c = this.addCollider(x, z, 0.1, 1.2, y, { soft: 1 }); posts.push({ x, y, z, ry: st.H[i], rx: R(-0.06, 0.06), rz: R(-0.06, 0.06), s: 1, ref: c });
    }
    const pg = flag ? mergeGeos([tint(cyl(0.022, 0.026, 2.1, 5, 0, 1.0), '#2b2a28'), tint(box(0.5, 0.32, 0.02, 0.26, 1.85, 0), '#d8261c')]) : pole ? mergeGeos([tint(cyl(0.03, 0.04, 1.5, 5, 0, 0.75), '#e8641f'), tint(cyl(0.045, 0.045, 0.22, 5, 0, 1.25), '#f4f4f4')]) : mergeGeos([tint(box(0.11, 0.95, 0.07, 0, 0.47), '#f2f2ee'), tint(box(0.115, 0.17, 0.075, 0, 0.76), '#c92b1d')]);
    this.scatter(pg, new THREE.MeshLambertMaterial({ vertexColors: true, emissive: '#ffffff', emissiveIntensity: env.night ? 0.10 : 0 }), posts, 230);
    if (st.def.real) return;
    // Houses
    const H = env.house, W = 7, D = 5.4, h = 3, roof = new THREE.CylinderGeometry(0.01, D * 0.62 + 0.5, 2.3, 4, 1); roof.rotateY(Math.PI / 4); roof.scale(1.25, 1, 0.86); roof.translate(0, h + 1.13, 0);
    const parts = [tint(box(W, h, D, 0, h / 2, 0), H[0]), tint(roof.toNonIndexed(), H[2]), tint(box(0.8, 1.6, 0.8, 1.8, h + 1.6, 0.6), '#6e625a')]; parts[1].computeVertexNormals();
    for (const s of [-1, 1]) { for (const x of [-2.2, 0.1, 2.3]) parts.push(tint(box(1.15, 1.2, 0.08, x, 1.75, s * D / 2), H[1]), tint(box(0.95, 1.0, 0.1, x, 1.75, s * D / 2), env.night ? '#ffcf7a' : '#2b3640')); for (const z of [-D / 2, D / 2]) parts.push(tint(box(0.16, h, 0.16, s * W / 2, h / 2, z), H[1])); }
    const hs = []; for (let t = 0; t < 400 && hs.length < env.houses; t++) { const i = 60 + Math.floor(rng() * (st.n - 160)), s = rng() < 0.5 ? -1 : 1, d = R(15, 24), [x, z] = this.at(i, s * d); if (st.roadDist(x, z) < st.hw + 7 || hs.some(o => (o.x - x) ** 2 + (o.z - z) ** 2 < 6400)) continue; const y = Math.min(st.gridH(x - 3, z - 3), st.gridH(x + 3, z + 3), st.gridH(x + 3, z - 3), st.gridH(x - 3, z + 3)); if (st.def.water !== undefined && y < st.def.water + 1) continue; hs.push({ x, y: y - 0.2, z, ry: st.H[i] + Math.PI / 2 + R(-0.2, 0.2), s: 1 }); this.addCollider(x, z, 3.5, 6, y); }
    this.clearTrees(hs);
    this.scatter(mergeGeos(parts), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), hs, 400, { receive: true });
  }
  clearTrees(spots) {
    const M = new THREE.Matrix4(), p = new V3(), z0 = new THREE.Matrix4().makeScale(0, 0, 0);
    for (const g of this.groups) if (g.obj.isInstancedMesh) { let ch = false; if (!spots.some(s => (g.x - s.x) ** 2 + (g.z - s.z) ** 2 < 8000)) continue; for (let i = 0; i < g.obj.count; i++) { g.obj.getMatrixAt(i, M); p.setFromMatrixPosition(M); if (spots.some(s => (p.x - s.x) ** 2 + (p.z - s.z) ** 2 < 36)) { g.obj.setMatrixAt(i, z0); ch = true; } } if (ch) g.obj.instanceMatrix.needsUpdate = true; }
  }
  banner(i, lat, tex) {
    const [x, z] = this.at(i, lat), y = this.ground(x, z, i);
    const m = new THREE.Mesh(this._bg || (this._bg = new THREE.PlaneGeometry(3.4, 0.95).rotateY(-Math.PI / 2).translate(0, 0.52, 0)), new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: this.env.night ? 0.25 : 0.04 }));
    m.position.set(x, y, z); m.rotation.y = this.stage.H[i] + (lat > 0 ? Math.PI : 0) + Math.PI; m.castShadow = true; this.scene.add(m); this.group(m, x, z, 260);
  }

  crowd() {
    const { stage: st, env } = this, rng = makeRng(st.seed + 19), R = (a, b) => a + rng() * (b - a), K = [2, 2, 2];
    const mk = up => { const skin = '#c99474', parts = [tint(box(0.13, 0.8, 0.15, -0.09, 0.4), '#2c3344'), tint(box(0.13, 0.8, 0.15, 0.09, 0.4), '#2c3344'), tint(box(0.42, 0.62, 0.24, 0, 1.1), '#ffffff'), tint(new THREE.IcosahedronGeometry(0.135, 1).translate(0, 1.58, 0), skin), tint(new THREE.SphereGeometry(0.145, 6, 3, 0, 7, 0, 1.5).translate(0, 1.61, 0), '#3b2a22')];
      for (const s of [-1, 1]) { const a = box(0.11, 0.58, 0.13, 0, up ? 0.29 : -0.29, 0); a.rotateZ(up ? -s * 0.35 : s * 0.14); a.translate(s * 0.27, 1.36, 0); parts.push(tint(a, '#ffffff')); }
      const g = mergeGeos(parts), c = g.attributes.color; for (let i = 0; i < c.count; i++) if (c.getX(i) > 0.99) c.setXYZ(i, ...K); return g; };
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), t = this.time, car = this.carPos;
    // Fans bounce, and step back when the car comes at them.
    mat.onBeforeCompile = s => { s.uniforms.uT = t; s.uniforms.uCar = car; s.vertexShader = 'uniform float uT; uniform vec3 uCar;\n' + s.vertexShader
      .replace('#include <color_vertex>', 'vColor = color.x > 1.5 ? instanceColor.xyz : color;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        { vec3 ip = instanceMatrix[3].xyz; float near = 1. - smoothstep(10., 60., distance(ip, uCar)); transformed.y += abs(sin(uT * 6. + ip.x * 3.7 + ip.z)) * .22 * near; }`)
      .replace('#include <project_vertex>', `vec4 mvPosition = instanceMatrix * vec4(transformed, 1.);
        { vec3 ip = instanceMatrix[3].xyz; vec2 d = ip.xz - uCar.xz; float l = max(length(d), .1); mvPosition.xz += d / l * max(0., 3.4 - l); }
        mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`); };
    const pal = ['#1746d1', '#f0452f', '#ffd60a', '#f4f4f0', '#1f7a4d', '#e97a1f', '#5a3f8c', '#1d2a3a', '#d64d86', '#4aa3d6'].map(c => new Col(c)), all = [], tape = [];
    const cluster = (i, side, n, len, near) => {
      for (let k = 0; k < n; k++) { const j = clamp(Math.round(i + R(-len, len) / DS), 1, st.n - 2), lat = side * (st.hw + near + Math.pow(rng(), 1.4) * 5.5), [x, z] = this.at(j, lat); if (st.roadDist(x, z) < st.hw + near - 1) continue; if (st.isBridge && st.isBridge[j]) continue; const y = this.ground(x, z, j); if (st.def.water !== undefined && y < st.def.water + 0.3) continue; const s = R(0.88, 1.12); all.push({ x, y: y - 0.03, z, ry: st.H[j] + (side > 0 ? 1 : -1) * Math.PI / 2 + R(-0.7, 0.7) + 0, s, c: pal[rng() * pal.length | 0] }); }
      tape.push([Math.max(1, Math.round(i - len / DS)), Math.min(st.n - 2, Math.round(i + len / DS)), side * (st.hw + near - 0.7)]);
    };
    const birds = st.def.pack === 'aq';
    const penguin = () => { const blob = (r, sx, sy, sz, x, y, z, c) => tint(new THREE.SphereGeometry(r, 9, 7).scale(sx, sy, sz).translate(x, y, z), c), p = [blob(0.23, 1, 1.75, 0.95, 0, 0.48, 0, '#15181d'), blob(0.2, 0.92, 1.72, 0.9, 0, 0.46, 0.065, '#f4f3ee'), blob(0.125, 1, 1.05, 1.05, 0, 0.98, 0.02, '#15181d'), blob(0.05, 1.5, 0.9, 1, 0, 0.90, 0.09, '#e9b23a'), tint(new THREE.ConeGeometry(0.03, 0.14, 5).rotateX(Math.PI / 2).translate(0, 0.98, 0.18), '#d98a2b')]; for (const s of [-1, 1]) { p.push(tint(box(0.035, 0.42, 0.13).rotateZ(s * 0.28).translate(s * 0.255, 0.56, 0), '#15181d'), tint(box(0.1, 0.05, 0.17, s * 0.09, 0.03, 0.08), '#d98a2b')); } return mergeGeos(p); };
    const q = this.q.crowd * (birds ? 1.35 : 1); cluster(16, 1, 46 * q, 22, 4.2); cluster(16, -1, 46 * q, 22, 4.2); const f = st.finishS / DS | 0; cluster(f, 1, 60 * q, 30, 4.2); cluster(f, -1, 60 * q, 30, 4.2);
    for (const n of st.notes) { if (n.kind === 'corner' && (n.sev === 'h' || (n.sev <= '3' && rng() < 0.6))) cluster(((n.s + n.e) / 2 / DS) | 0, -n.dir, (n.sev === 'h' ? 30 : 18) * q, 13, 4.6); if (n.kind === 'jump') { cluster((n.s + 26) / DS | 0, rng() < 0.5 ? 1 : -1, 26 * q, 18, 5); } }
    if (birds) { for (const a of all) { a.s *= 0.95; a.c = new Col('#ffffff'); } tape.length = 0; this.scatter(penguin(), mat, all, 210, { cell: 60 }); return; }
    this.clearTrees(all.filter((_, i) => i % 6 === 0));
    this.scatter(mk(true), mat, all.filter((_, i) => i % 3 === 0), 210, { cell: 60 }); this.scatter(mk(false), mat, all.filter((_, i) => i % 3), 210, { cell: 60 });
    const tt = canvasTex(64, 16, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 16); g.fillStyle = '#e0301e'; for (const x of [0, 32]) { g.beginPath(); g.moveTo(x, 16); g.lineTo(x + 10, 0); g.lineTo(x + 26, 0); g.lineTo(x + 16, 16); g.fill(); } }, { repeat: true });
    const tm = new THREE.MeshLambertMaterial({ map: tt, side: THREE.DoubleSide }), stakes = [];
    for (const [a, b, lat] of tape) { const P = [], U = [], I = []; for (let i = a, r = 0; i <= b; i++, r++) { const [x, z] = this.at(i, lat), y = this.ground(x, z, i) + 0.9 - 0.09 * Math.abs(Math.sin(r * 0.8)); P.push(x, y, z, x, y + 0.09, z); U.push(r * 2.4, 0, r * 2.4, 1); if (r % 4 === 0) stakes.push({ x, y: y - 0.85, z, s: 1 }); if (i < b) { const o = r * 2; I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); const m = new THREE.Mesh(g, tm), c = (a + b) >> 1; this.group(m, st.X[c], st.Z[c], 200); this.scene.add(m); }
    this.scatter(tint(cyl(0.025, 0.025, 1.05, 4, 0, 0.5), '#6b5236'), new THREE.MeshLambertMaterial({ vertexColors: true }), stakes, 160, { shadow: false });
  }

  /* Real features from the map: water, side roads, buildings */
  places() {
    const { stage: st, scene, env } = this, real = st.def.real, out = { i: 0, lat: 0, s: 0 }, rng = makeRng(st.seed + 55), R = (a, b) => a + rng() * (b - a);
    const strip = (rows, mat, far, uvk) => { if (rows.length < 2) return; const P = [], U = [], I = [], m = rows[0].length; let cx = 0, cz = 0, v = 0; rows.forEach((r, i) => { if (i) v += Math.hypot(r[0][0] - rows[i - 1][0][0], r[0][2] - rows[i - 1][0][2]); r.forEach((q, k) => { P.push(...q); U.push(k / (m - 1), v / uvk); }); cx += r[0][0]; cz += r[0][2]; if (i) for (let k = 0; k < m - 1; k++) { const o = (i - 1) * m + k; I.push(o, o + 1, o + m, o + 1, o + m + 1, o + m); } }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); if (g.attributes.normal.getY(0) < 0) { for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } g.setIndex(I); g.computeVertexNormals(); } const q = new THREE.Mesh(g, mat); q.receiveShadow = true; q.renderOrder = 1; this.group(q, cx / rows.length, cz / rows.length, far); scene.add(q); };
    const perp = (P, i, x, z) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[x] - a[x], dz = b[z] - a[z], l = Math.hypot(dx, dz) || 1; return [dz / l, -dx / l]; };
    // Water
    const nm = canvasTex(256, 256, (g, w, h) => { field(); const im = g.createImageData(w, h); for (let i = 0; i < w * h; i++) { const x = i % w, y = i / w | 0; im.data.set([128 + (nf(x + 1, y) - nf(x - 1, y)) * 620, 128 + (nf(x, y + 1) - nf(x, y - 1)) * 620, 255, 255], i * 4); } g.putImageData(im, 0, 0); }, { repeat: true, srgb: false }); this.waterN = nm;
    const wm = new THREE.MeshStandardMaterial({ color: st.def.cond === 'winter' ? '#5b7482' : '#2b3f3a', roughness: 0.12, metalness: 0.1, envMap: this.envMap, envMapIntensity: 1, normalMap: nm, normalScale: new THREE.Vector2(0.4, 0.4), side: THREE.DoubleSide });
    for (const w of st.waters) { let rows = []; const flush = () => { strip(rows, wm, w.river ? env.fog[2] + 60 : 190, w.river ? 14 : 5); rows = []; }; w.P.forEach((p, i) => { if (p.half < 1) return flush(); const [a, b] = perp(w.P, i, 'x', 'z'), h = p.half + (w.river ? 4 : 0.5); rows.push([[p.x + a * h, p.y, p.z + b * h], [p.x - a * h, p.y, p.z - b * h]]); if (rows.length > 26) { const l = rows[rows.length - 1]; flush(); rows.push(l); } }); flush(); }
    // Side roads
    const mk = (c, d) => { const t = canvasTex(128, 256, (g, W, H) => { field(); const im = g.createImageData(W, H), a = new Col(c).convertLinearToSRGB(), b = new Col(d).convertLinearToSRGB(); for (let i = 0; i < W * H; i++) { const x = i % W, y = i / W | 0, u = Math.abs(x / W - 0.5) * 2, k = clamp(nf(x, y) * 1.1 - 0.2 + 0.3 * Math.exp(-(((u - 0.5) / 0.2) ** 2)), 0, 1), n = (nf(x * 3, y * 3) - 0.5) * 0.2; im.data.set([(lerp(a.r, b.r, k) + n) * 255, (lerp(a.g, b.g, k) + n) * 255, (lerp(a.b, b.b, k) + n) * 255, smooth(1, 0.72, u + (nf(x * 2, y * 2) - 0.5) * 0.4) * 255], i * 4); } g.putImageData(im, 0, 0); }, {}); t.wrapT = THREE.RepeatWrapping; return new THREE.MeshLambertMaterial({ map: t, transparent: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, side: THREE.DoubleSide }); };
    const snow = st.def.cond === 'winter' || st.def.flags, gm = mk(snow ? '#cfd9e3' : '#9b8a73', snow ? '#b4c1cf' : '#b8a891'), pm = snow ? gm : mk('#55565a', '#626368');
    for (const s of this.sides) {
      const P = s.P.slice(), near = P.map(([x, z]) => st.roadDist(x, z)); for (const end of [0, 1]) { const i = end ? P.length - 1 : 0, j = end ? P.length - 2 : 1; if (near[i] < 9 && P[j]) { const dx = P[i][0] - P[j][0], dz = P[i][1] - P[j][1], l = Math.hypot(dx, dz) || 1, q = [P[i][0] + dx / l * 2.6, P[i][1] + dz / l * 2.6]; end ? P.push(q) : P.unshift(q); } }
      const w = s.paved ? 2.9 : 2.3; let hint = -1; strip(P.map(([x, z], i) => { const [a, b] = perp(P, i, 0, 1); return [-1, -0.5, 0, 0.5, 1].map(k => { const X = x + a * w * k, Z = z + b * w * k; hint = st.nearest(X, Z, -1); return [X, st.height(X, Z, hint, out) + 0.07, Z]; }); }), s.paved ? pm : gm, 260, 8);
    }
    // Buildings at their mapped place, size and angle
    const wall = [2, 2, 2], paintAll = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(c, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }, rgb = c => { const q = new Col(c); return [q.r, q.g, q.b]; };
    const gable = (h, rise, over, roofC) => { const p = [], q = (a, b, c, d) => p.push(...a, ...b, ...c, ...a, ...c, ...d), x = 0.5 + over, z = 0.5 + over; q([-x, h - 0.12, z], [x, h - 0.12, z], [x, h + rise, 0], [-x, h + rise, 0]); q([x, h - 0.12, -z], [-x, h - 0.12, -z], [-x, h + rise, 0], [x, h + rise, 0]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.Float32BufferAttribute([0.5, h, 0.5, 0.5, h, -0.5, 0.5, h + rise * 0.92, 0, -0.5, h, -0.5, -0.5, h, 0.5, -0.5, h + rise * 0.92, 0], 3)); e.computeVertexNormals(); return [paintAll(g, rgb(roofC)), paintAll(e, wall)]; };
    const lit = env.night ? '#ffcf7a' : '#2b3640', roofS = snow ? '#e4ebf2' : null;
    const house = (h, rise, cols, roofC, door) => { const p = [paintAll(box(1, h + 0.8, 1, 0, h / 2 - 0.4, 0), wall), ...gable(h, rise, 0.045, roofS || roofC)]; for (const s of [-1, 1]) for (const x of cols) p.push(paintAll(box(0.13, 1.15, 0.012, x, 1.65, s * 0.503), rgb('#efeae0')), paintAll(box(0.10, 0.95, 0.018, x, 1.65, s * 0.503), rgb(lit))); if (door) p.push(paintAll(box(0.09, 2.0, 0.02, 0.02, 1.0, 0.505), rgb(door))); return mergeGeos(p); };
    // Downtown: brick fronts with a shop window, an awning and a flat roof
    const sp = [paintAll(box(1, 7.4, 1, 0, 2.9, 0), wall), paintAll(box(1.02, 0.35, 1.02, 0, 6.55, 0), rgb('#d9d2c3')), paintAll(box(0.96, 0.1, 0.96, 0, 6.62, 0), rgb(roofS || '#55534f'))]; for (const s of [-1, 1]) { sp.push(paintAll(box(0.86, 1.9, 0.02, 0, 1.3, s * 0.502), rgb(env.night ? '#ffd890' : '#26323a')), paintAll(box(0.94, 0.42, 0.09, 0, 2.62, s * 0.54), rgb(s > 0 ? '#2d5a46' : '#7a2a22')), paintAll(box(0.09, 2.2, 0.03, 0.1, 1.1, s * 0.503), rgb('#e6dfd0'))); for (const x of [-0.36, -0.12, 0.12, 0.36]) sp.push(paintAll(box(0.11, 1.5, 0.02, x, 4.5, s * 0.502), rgb('#d9d2c3')), paintAll(box(0.085, 1.3, 0.03, x, 4.5, s * 0.503), rgb(lit))); } const store = mergeGeos(sp);
    const kinds = [house(2.9, 1.9, [-0.34, -0.14, 0.2, 0.37], '#4a4643', '#6d2a22'), mergeGeos([paintAll(box(1, 4.6, 1, 0, 1.9, 0), wall), ...gable(4.2, 2.4, 0.04, roofS || '#8c8f92'), paintAll(box(0.3, 3.2, 0.02, 0, 1.6, 0.505), rgb('#e9e4da')), paintAll(box(0.27, 3.0, 0.03, 0, 1.55, 0.505), rgb('#3a2c24'))]), mergeGeos([house(4.0, 3.0, [-0.3, 0, 0.3], '#4a4643'), paintAll(box(0.2, 7.5, 0.34, 0.42, 3.6, 0), wall), paintAll(new THREE.ConeGeometry(0.2, 4, 4).rotateY(Math.PI / 4).translate(0.42, 9.2, 0), rgb(roofS || '#4a4643'))]), house(2.5, 0.7, [-0.38, -0.2, 0.0, 0.22, 0.4], '#a3a6a8', '#e9e4da'), store];
    const cols = [['#e9e6de', '#d8d2c2', '#9fb0b8', '#c9b48e', '#8f3a30', '#7f8f7a', '#e2ddd0'], ['#8e2f22', '#7a2a1f', '#8a8078', '#9b9a94'], ['#f1efe9'], ['#dcd9cf', '#c5cdd0', '#d9cfae'], ['#8c4433', '#7a3a2c', '#9b5a42', '#a9836a', '#6f3b33', '#b8a68e']], sets = [[], [], [], [], []]; this.homes = []; if (st.def.pack === 'gl' || st.def.pack === 'aq') { const c = st.def.pack === 'gl' ? ['#a8322a', '#2f5f8f', '#d9a93a', '#3f7a52', '#8a3a4a', '#d8d4ca'] : ['#a8322a', '#2e6b4f', '#2f5f8f', '#9aa0a6', '#c9602a']; for (const k of [0, 1, 3, 4]) cols[k] = c; } else if (st.def.pack === 'hi' || st.def.pack === 'pr') cols[0] = ['#e9e6de', '#9cc0b0', '#e3cf9a', '#a9c4d2', '#d9a58c', '#cfd8b8'];
    for (const [bx, bz, l, w, ang, kind] of real.bld) { const x = -bx / 10, z = bz / 10, L = l / 10, W = Math.max(w / 10, 2.6), rot = ang * Math.PI / 180, r = st.roadDist(x, z); if (r < st.hw + W * 0.5 + 1.2) continue; const k = kind === 0 && W < 5.2 && L > 10 ? 3 : kind, ux = -Math.cos(rot), uz = Math.sin(rot); let y = 1e9; for (const a of [-0.45, 0, 0.45]) for (const b of [-0.45, 0.45]) y = Math.min(y, st.gridH(x + ux * L * a - uz * W * b, z + uz * L * a + ux * W * b)); y = lerp(y, st.gridH(x, z), 0.55); const c = cols[k][hash2(bx, bz, 3) * cols[k].length | 0], hs = kind === 1 && L * W < 45 ? 0.55 : 1; sets[k].push({ x, y: y + 0.12, z, ry: Math.atan2(-uz, ux), sx: L, sz: W, s: 1, sy: hs, c: new Col(c) }); const n = Math.max(1, Math.round(L / W)); for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n - 0.5) * L; this.addCollider(x + ux * t, z + uz * t, Math.min(W, L / n) * 0.52, 5, y); } if (kind === 0) this.homes.push({ x, z, ux, uz, L, W }); }
    const bm = this.masked(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); kinds.forEach((g, i) => sets[i].length && this.scatter(g, bm, sets[i], 380, { receive: true }));
    if (env.night) for (const [i, h] of this.homes.slice(0, 40).entries()) void i, h;
  }
  /* Vertex colours brighter than white take the copy's own colour. */
  masked(mat) { mat.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <color_vertex>', 'vColor = color.x > 1.5 ? instanceColor.xyz : color;'); }; return mat; }

  /* Everyday cars and trucks left at the roadside by fans and locals */
  parked() {
    const st = this.stage, rng = makeRng(st.seed + 71), R = (a, b) => a + rng() * (b - a), use = ['pickup', 'sedan', 'suv', 'farm', 'wagon', 'compact', 'van', 'crawler', 'delivery'].map(i => VEHICLES.find(v => v.id === i)), sets = use.map(() => []), spots = [];
    const pick = () => { if (st.def.pack === 'aq' || st.def.pack === 'gl') return rng() < 0.55 ? 7 : rng() < 0.7 ? 0 : 2; const w = [5, 4, 4, 2, 3, 3, 2, 2, 1]; let t = rng() * 26; for (let i = 0; i < w.length; i++) if ((t -= w[i]) < 0) return i; return 0; };
    const put = (x, z, h, k) => { const v = use[k]; if (st.roadDist(x, z) < st.hw + 2.4 + v.W / 2 || spots.some(p => (p[0] - x) ** 2 + (p[1] - z) ** 2 < 42)) return false; const fx = Math.sin(h), fz = Math.cos(h), e = v.wb / 2, hf = st.gridH(x + fx * e, z + fz * e), hb = st.gridH(x - fx * e, z - fz * e), hl = st.gridH(x + fz * v.track, z - fx * v.track), hr = st.gridH(x - fz * v.track, z + fx * v.track); if (Math.abs(hf - hb) > 1 || Math.abs(hl - hr) > 0.7 || (st.def.water !== undefined && hf < st.def.water + 0.6)) return false; spots.push([x, z]); const y = (hf + hb + hl + hr) / 4; const c = PAINTS[rng() * PAINTS.length | 0][1]; sets[k].push({ x, y, z, h, pitch: -Math.atan2(hf - hb, v.wb), roll: Math.atan2(hl - hr, v.track * 2), s: 1, c: new Col(c) }); for (const d of [-0.28, 0.28]) this.addCollider(x + fx * v.L * d, z + fz * v.L * d, v.W * 0.52, v.H, y); return true; };
    const q = this.q.crowd, row = (i, side, n, off) => { for (let k = 0; k < n; k++) { const j = clamp(i + k * 3, 2, st.n - 3), [x, z] = this.at(j, side * (st.hw + off + R(-0.4, 0.8))); put(x, z, st.H[j] + (rng() < 0.75 ? 0 : Math.PI) + R(-0.12, 0.12), pick()); } };
    const f = st.finishS / DS | 0; for (const s of [-1, 1]) { row(4, s, 8 * q | 0, 11.5); row(f - 10, s, 9 * q | 0, 11.5); }
    for (const n of st.notes) if ((n.sev === 'h' || n.sev === '1' || n.kind === 'jump') && rng() < 0.7) row(((n.s + n.e) / 2 / DS | 0) - 8, n.kind === 'jump' ? (rng() < 0.5 ? 1 : -1) : -n.dir, 2 + rng() * 4 * q | 0, 11.8);
    if (this.homes) for (const h of this.homes) if (rng() < 0.75) { const n = rng() < 0.4 ? 2 : 1, s = rng() < 0.5 ? 1 : -1; for (let i = 0; i < n; i++) { const a = R(-0.3, 0.3) * h.L, b = s * (h.W / 2 + 2.6 + i * 2.8); put(h.x + h.ux * a - h.uz * b, h.z + h.uz * a + h.ux * b, Math.atan2(h.ux, h.uz) + (rng() < 0.5 ? Math.PI : 0) + R(-0.2, 0.2), pick()); } }
    if (this.sides) for (const s of this.sides) if (rng() < 0.45) for (let k = 0; k < s.P.length - 1; k++) { const [x, z] = s.P[k], d = st.roadDist(x, z); if (d > st.hw + 9 && d < st.hw + 22) { const [x2, z2] = s.P[k + 1]; put(x, z, Math.atan2(x2 - x, z2 - z), pick()); break; } }
    this.clearTrees(spots.map(([x, z]) => ({ x, z }))); const mat = this.masked(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); use.forEach((v, k) => { if (sets[k].length) this.scatter(parkedGeo(v), mat, sets[k].map(t => ({ x: t.x, y: t.y, z: t.z, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(t.pitch, t.h, t.roll, 'YXZ')), s: 1, c: t.c })), 200, { receive: false }); });
  }

  /* Draw everything once in a tiny corner, so every shape, texture and shader is on the graphics card before the start.
     Done in small batches with pauses: one huge burst can make a graphics driver give up. */
  async warm(renderer, cam, pause, alive) {
    if (renderer.compileAsync) await Promise.race([renderer.compileAsync(this.scene, cam).catch(() => {}), new Promise(r => setTimeout(r, 12000))]);
    if (!alive()) return; const all = [], hid = []; this.scene.traverse(o => { if (o.isMesh || o.isPoints || o.isLine) all.push([o, o.visible, o.frustumCulled]); else if (!o.visible) hid.push(o); });
    for (const [o] of all) o.visible = false; for (const o of hid) o.visible = true; const s = renderer.getSize(new THREE.Vector2());
    try {
      for (let i = 0, n = 70; i < all.length;) {
        const part = all.slice(i, i + n), t = performance.now(); for (const [o] of part) { o.visible = true; o.frustumCulled = false; }
        renderer.setViewport(0, 0, 4, 4); renderer.setScissor(0, 0, 4, 4); renderer.setScissorTest(true); renderer.render(this.scene, cam); renderer.setScissorTest(false); renderer.setViewport(0, 0, s.x, s.y);
        for (const [o] of part) o.visible = false; i += part.length; await pause(i / all.length); if (!alive()) return; n = clamp(Math.round(n * (performance.now() - t > 60 ? 0.6 : 1.3)), 20, 160);
      }
    } finally { renderer.setScissorTest(false); renderer.setViewport(0, 0, s.x, s.y); for (const [o, v, f] of all) { o.visible = v; o.frustumCulled = f; } for (const o of hid) o.visible = false; }
  }

  /* ---------- per frame ---------- */
  knock(c) {     // a post or bale the car hit
    if (!c.inst) return; const M = new THREE.Matrix4(), p = new V3(), q = new THREE.Quaternion(), s = new V3(); c.inst.m.getMatrixAt(c.inst.i, M); M.decompose(p, q, s);
    this.flying.push({ c, p, q, s, v: new V3(c.kick[0] * 0.75 + (Math.random() - 0.5) * 4, 2.5 + Math.random() * 3.5, c.kick[1] * 0.75 + (Math.random() - 0.5) * 4), w: new V3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize(), t: 0, y: c.y });
  }
  update(dt, cam, focus) {
    this.time.value += dt; this.sky.position.copy(cam); this.hills.position.set(cam.x, cam.y * 0.85, cam.z); this.sky.material.uniforms.t.value += dt;
    this.carPos.value.copy(focus);
    if (this.waterN) this.waterN.offset.set(this.time.value * 0.004, this.time.value * 0.006);
    for (const g of this.groups) { const d = Math.hypot(g.x - cam.x, g.z - cam.z); g.obj.visible = d < g.far && d >= g.near; }
    // Snap the shadow box to whole texels so shadows don't crawl.
    const sz = 92 / this.sun.shadow.mapSize.x * 4; this.sun.target.position.set(Math.round(focus.x / sz) * sz, focus.y, Math.round(focus.z / sz) * sz); this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir, 120);
    const M = new THREE.Matrix4(), dq = new THREE.Quaternion();
    for (let i = this.flying.length; i--;) { const f = this.flying[i]; f.t += dt; f.v.y -= 9.8 * dt; f.p.addScaledVector(f.v, dt); if (f.p.y < f.y + 0.08) { f.p.y = f.y + 0.08; f.v.multiplyScalar(0.5); f.v.y = Math.abs(f.v.y) * 0.4; } f.q.premultiply(dq.setFromAxisAngle(f.w, dt * f.v.length() * 1.2)); f.c.inst.m.setMatrixAt(f.c.inst.i, M.compose(f.p, f.q, f.s)); f.c.inst.m.instanceMatrix.needsUpdate = true; if (f.t > 3) this.flying.splice(i, 1); }
  }
  dispose() {
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach(x => { for (const k of ['map', 'bumpMap', 'normalMap']) if (x[k]) x[k].dispose(); x.dispose(); }); });
    this.trash.forEach(t => t.dispose()); this.envRT && this.envRT.dispose(); if (this.sun) this.sun.shadow.dispose(); this.groups = [];
  }
}
