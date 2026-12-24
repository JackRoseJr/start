'use strict';
/* Light. Four things work together:
   1. a low coloured sun or moon, with cool air in the shade and long shadows;
   2. a light map for every place, painted once from its lamps, fires, windows and lava, that falls on ground and people alike;
   3. four lights that can move: Posy's lantern, whoever is acting, and the flash of a hit;
   4. shade that drifts: leaves over a wood, ripples over a cave, cloud over a hill. */
const blackPx = (() => { const t = new T3.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1, T3.RGBAFormat); t.needsUpdate = true; return t; })();
Object.assign(FXU, { uLit: { value: blackPx }, uLitG: { value: new T3.Vector4(0, 0, 0, 0) }, uFlk: { value: 1 }, uDim: { value: 1 }, uDP: { value: [0, 1, 2, 3].map(() => new T3.Vector4(0, -99, 0, 1)) }, uDC: { value: [0, 1, 2, 3].map(() => new T3.Color(0, 0, 0)) }, uGob: { value: new T3.Vector4(0, .05, 0, 1) }, uSunD: { value: new T3.Vector2(.35, -.7) } });
const LITE = {
  head: 'uniform sampler2D uLit;uniform vec4 uLitG,uGob;uniform float uFlk;uniform vec4 uDP[4];uniform vec3 uDC[4];uniform vec2 uSunD;vec3 lampMap(vec2 p){vec2 q=(p-uLitG.xy)*uLitG.zw;if(uLitG.z<=0.||q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec3(0.);vec3 c=texture2D(uLit,q).rgb;return c*c*3.2*uFlk;}',
  // shade thrown by leaves (kind 1) or light bent by water (kind 2)
  shade: 'float gb=1.;if(uGob.z>.5){vec2 gp=vW.xz-uSunD*vW.y;float gt=uT*uGob.w;if(uGob.z<1.5){float g1=texture2D(uN,gp*uGob.y+vec2(gt*.004+sin(uT*.6)*.003,sin(uT*.43)*.004)).r,g2=texture2D(uN,gp*uGob.y*2.7-vec2(gt*.006,.3)).g;gb=1.-uGob.x*ss(.40,.58,g1*.68+g2*.32);}else{float w1=texture2D(uN,gp*uGob.y+vec2(gt*.012,gt*.007)).a,w2=texture2D(uN,gp*uGob.y*1.37-vec2(gt*.009,-gt*.011)+.4).a;gb=1.-uGob.x*.55+uGob.x*2.6*(ss(.24,.0,w1)*.5+ss(.2,.0,w2)*.5);}}',
  add: 'vec3 upV=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 lamp=lampMap(vW.xz)*(.40+.60*clamp(dot(normal,upV)*.8+normal.z*.45,0.,1.));for(int i=0;i<4;i++){vec3 dl=uDP[i].xyz-vW;float da=max(0.,1.-dot(dl,dl)/(uDP[i].w*uDP[i].w));vec3 dn=normalize((viewMatrix*vec4(dl,0.)).xyz);lamp+=uDC[i]*da*da*(.22+.78*max(0.,dot(normal,dn)));}outgoingLight+=diffuseColor.rgb*lamp;'
};
/* what shines, how far, in what colour, how strongly */
const LAMPS = {
  lantern: [5.2, '#ffc070', 1.25], torch: [6, '#ff7a30', 1.5], glow: [2.8, '#5fe0c0', .8], crystal: [3.2, '#6f9cff', .8], star: [3, '#ffe08a', .8], ember: [2.6, '#ff5a1a', 1], house: [4.6, '#ffb860', .95, 0, 2.1], hall: [5.6, '#ffb860', 1, 0, 2], tower: [4, '#ffb860', .8, 0, 1.9], keepw: [6, '#ff9a50', 1, 0, 2.6], dormer: [2.6, '#ffb860', .8, 0, .8], mushhouse: [3.6, '#ffb860', .8, 0, 1.4], patchhut: [4, '#ffb860', .9, 0, 1.6], candles: [3.8, '#ffb860', 1], window: [3.4, '#b8c8ff', .55, 0, .8], porthole: [3.2, '#5fd8c0', .7, 0, .7], camp: [5.6, '#ff8030', 1.5], minebeam: [5, '#ffb860', 1.1], buoy: [3, '#ffe08a', .7], honey: [2, '#ffb030', .5], basalt: [0], cragD: [2.4, '#ff5a1a', .6], shroom: [1.8, '#d080ff', .35], moon: [5, '#fff0b0', .5], bellbig: [2, '#ffd070', .4], lamp0: [5, '#ffc070', 1.2], cauldron: [2.6, '#8fff7a', .6],
  torchfire: [6, '#ff7a30', 1.6], hearthfire: [7.5, '#ff7a30', 1.7], kiln: [5.6, '#ff7a30', 1.5, 0, 1.6], chandelier: [7, '#ffc070', 1.25], bulbs: [4.8, '#ffcf80', .8], cauldronb: [5.4, '#ff8030', 1.4], jelly: [3.8, 0, .95], lighthouse: [5, '#ffe08a', .8], aurora: [10, 0, .55], floatlamps: [6.5, '#ffc070', .55], statuehead: [3.6, '#ffa030', .7, 0, 1.2], bees: [0], eyes: [0]
};
function lightMap(g, lamps) { // lamps: [x, z, reach, colour, strength]
  const r = 3, W0 = g.w * r, D0 = g.d * r, f = new Float32Array(W0 * D0 * 3), px = new Uint8Array(W0 * D0 * 4);
  for (const [x, z, R0, c, k] of lamps) { if (!R0 || !k) continue; const q = col(c), x0 = Math.max(0, Math.floor((x - R0 - g.ox) * r)), x1 = Math.min(W0 - 1, Math.ceil((x + R0 - g.ox) * r)), z0 = Math.max(0, Math.floor((z - R0 - g.oz) * r)), z1 = Math.min(D0 - 1, Math.ceil((z + R0 - g.oz) * r)); for (let b = z0; b <= z1; b++) for (let a = x0; a <= x1; a++) { const dx = (a + .5) / r + g.ox - x, dz = (b + .5) / r + g.oz - z, e = 1 - (dx * dx + dz * dz) / (R0 * R0); if (e <= 0) continue; const v = e * e * (.55 + .45 * e) * k, o = (b * W0 + a) * 3; f[o] += q.r * v; f[o + 1] += q.g * v; f[o + 2] += q.b * v; } }
  for (let o = 0; o < W0 * D0; o++) { for (let q = 0; q < 3; q++) px[o * 4 + q] = Math.min(255, Math.sqrt(f[o * 3 + q] / 3.2) * 255); px[o * 4 + 3] = 255; }
  const t = new T3.DataTexture(px, W0, D0, T3.RGBAFormat); t.magFilter = t.minFilter = T3.LinearFilter; t.needsUpdate = true; return t;
}
/* turn a list of things into a list of lamps: [name, x, z, turn, size, colour] */
const lampOf = (n, x, z, ry = 0, s = 1, c) => { const L = LAMPS[n]; if (!L || !L[0]) return null; const f = L[4] || 0; return [x + Math.sin(ry) * f * s, z + Math.cos(ry) * f * s, L[0] * (.5 + .5 * s), c || L[1] || '#ffffff', L[2]]; };
const Lite = {
  /* paint a scene's light map; call again when a lamp is lit */
  paint(scene, root, g, lamps, liqY, lava) {
    if (Bot) return; const l = lamps.filter(Boolean); if (lava) for (let j = 0; j < g.d; j += 2) for (let i = 0; i < g.w; i += 2) { const k = j * g.w + i, x = i + g.ox + .5, z = j + g.oz + .5, K = g.K[k]; if ((K === 0 || K === 2 && g.hAt(x, z) < liqY) && [[2, 0], [-2, 0], [0, 2], [0, -2]].some(([a, b]) => { const q = g.at(x + a, z + b); return q >= 0 && g.K[q]; })) l.push([x, z, 3.4, '#ff5a1a', .42]); }
    const u = scene.userData; if (root.userData.lit) root.userData.lit.dispose(); u.lit = root.userData.lit = lightMap(g, l); u.litG = u.litG || new T3.Vector4(); u.litG.set(g.ox, g.oz, 1 / g.w, 1 / g.d);
  },
  /* moving lights, by slot: 0 lantern, 1 key light, 2 and 3 flashes */
  slot(scene, i, x, y, z, r, c, k) { const u = scene.userData; u.dyn = u.dyn || [0, 1, 2, 3].map(() => ({ p: new T3.Vector4(0, -99, 0, 1), c: new T3.Color(0, 0, 0), k: 0 })); const d = u.dyn[i]; d.p.set(x, y, z, r); if (c) d.c.copy(lin(c)); d.k = k; return d; },
  flash(scene, x, y, z, c = '#fff2b0', r = 6, k = 3, ms = 320) { if (Bot) return; const u = scene.userData; u.nf = u.nf === 2 ? 3 : 2; const d = Lite.slot(scene, u.nf, x, y, z, r, c, k); d.fade = ms / 1000; d.k0 = k; d.t = 0; },
  step(scene, dt) { for (const d of scene.userData.dyn || []) if (d.fade) { d.t += dt; const q = d.t / d.fade; d.k = q >= 1 ? 0 : d.k0 * (1 - q) * (1 - q); if (q >= 1) d.fade = 0; } },
  /* hand everything to the painter just before a picture is drawn */
  use(u) { FXU.uLit.value = u && u.lit || blackPx; if (u && u.lit) FXU.uLitG.value.copy(u.litG); else FXU.uLitG.value.set(0, 0, 0, 0); const t = FXU.uT.value; FXU.uFlk.value = 1 + .045 * Math.sin(t * 7.3) + .03 * Math.sin(t * 17.1) + .02 * Math.sin(t * 29.7); if (u && u.lampK != null) FXU.uFlk.value *= u.lampK; for (let i = 0; i < 4; i++) { const d = u && u.dyn && u.dyn[i]; if (d && d.k > .001) { FXU.uDP.value[i].copy(d.p); FXU.uDC.value[i].copy(d.c).multiplyScalar(d.k); } else { FXU.uDP.value[i].set(0, -99, 0, 1); FXU.uDC.value[i].setRGB(0, 0, 0); } } FXU.uDim.value = u && u.th && u.th.dim || 1; if (!u) FXU.uGob.value.z = 0; }
};
/* ---------- the hour and weather of every place ----------
   amb: sky shade, ground shade, how much. sun: colour, how much. lo: how low it hangs. gob: drifting shade [strength, scale, 1 leaves or 2 water]. dim: how dark the water and distance are. lan: Posy's lantern. */
const HOURS = {
  gold: { amb: ['#7f8cd0', '#4a3658', .78], sun: ['#ffb878', .62], lo: 1, gob: [.42, .035, 1], dim: .62, lan: .22 },
  dusk: { amb: ['#6472c4', '#3a2850', .82], sun: ['#ff9468', .44], lo: 1.2, gob: [.34, .035, 1], dim: .48, lan: .5 },
  night: { amb: ['#4763c0', '#1c2148', .92], sun: ['#8fb0ff', .34], lo: .7, gob: [.4, .035, 1], dim: .4, lan: .75 },
  room: { amb: ['#8088b8', '#3c2c40', .52], sun: ['#ffc890', .2], lo: .3, dim: .55, lan: .6 },
  deep: { amb: ['#5a78a8', '#22304a', .5], sun: ['#bfe0ff', .16], lo: 0, dim: .5, lan: .8 }
};
const MOOD = {
  hedge: ['gold'], village: ['gold', { gob: [.28, .035, 1] }], city: ['dusk', { sun: ['#ff9a5c', .5] }], dusk: ['night', { sun: ['#ff8a68', .22], lan: .55, path: '#8d8a90', top: '#4c7a62' }], slip: ['gold', { sun: ['#ffb060', .6] }], pass: ['gold', { gob: [.3, .02, 1], sun: ['#ffb070', .64] }], falls: ['dusk', { amb: ['#6f8cc8', '#34384e', .9], sun: ['#ffc8a0', .46], gob: 0, top: '#86867e', path: '#b0a498', side: '#6a6068' }], hive: ['room', { amb: ['#9c8c9c', '#4a3830', .66], sun: ['#ffc888', .36], lo: .8, lan: .3, dim: .7, top: '#d09a3e', path: '#d8b468' }], bramble: ['dusk', { sun: ['#ffa078', .42] }], thistle: ['dusk', { amb: ['#7474b0', '#3a2c40', .8], sun: ['#ffa468', .46], path: '#b89a84' }], wood: ['night', { amb: ['#3f7a80', '#14282c', .88], sun: ['#a8f0c0', .32], gob: [.7, .05, 1], lan: .85 }],
  isle: ['gold', { sun: ['#ff9a60', .62], amb: ['#7a86d8', '#5a3a5c', .84] }], cockle: ['dusk', { sun: ['#ff9a68', .54], amb: ['#6a80d0', '#403058', .88], gob: 0 }], cliff: ['gold', { sun: ['#ffbe88', .6], amb: ['#7090d4', '#443c58', .82], gob: 0 }], hill: ['gold', { sun: ['#ffb070', .58], amb: ['#8088cc', '#4e3a4e', .8], gob: 0, top: '#d8b880' }], dune: ['gold', { sun: ['#ffae70', .58], amb: ['#7c80cc', '#503850', .84], gob: 0, top: '#dcbc8c' }], kiln: ['dusk', { sun: ['#ffa870', .5], amb: ['#7480c8', '#40304a', .86], gob: 0 }], field: ['night', { amb: ['#6c78ac', '#30304e', .86], sun: ['#c0d0ff', .3], gob: 0, dim: .6, path: '#a8b4e0', top: '#5f76b8' }], oddment: ['night', { amb: ['#6a5cc0', '#2a1c48', .92], sun: ['#ffb080', .24] }], topiary: ['gold', { gob: [.5, .04, 1] }], volcano: ['room', { amb: ['#9a6a7a', '#5a2018', .76], sun: ['#ffa070', .3], lo: .5, dim: 1, lan: .45 }],
  keep: ['room', { amb: ['#7078b0', '#30263c', .5] }], drains: ['deep', { amb: ['#4a9088', '#163432', .56], sun: ['#b8ffe0', .16], gob: [.5, .06, 2] }], cave: ['deep', { amb: ['#4a7cc0', '#142c50', .58], sun: ['#a0e0ff', .24], gob: [.8, .055, 2] }], wreck: ['deep', { amb: ['#50808c', '#241c28', .52], sun: ['#90e0d8', .16], gob: [.5, .06, 2] }], mine: ['room', { amb: ['#6c6c98', '#30242c', .5], sun: ['#ffc090', .11] }], play: ['room', { amb: ['#7c6498', '#3c2430', .58], sun: ['#ffb878', .16] }], opera: ['room', { amb: ['#8a6c98', '#44202c', .5], sun: ['#ffc080', .18], chk: ['#c4b4a4', '#9c8a80'], wall: '#b89c78' }], temple: ['room', { amb: ['#7a78a8', '#3c2c20', .5], sun: ['#ffcf98', .15], chk: ['#b09a74', '#9a8464'] }], palace: ['room', { amb: ['#9080d0', '#4a3058', .6], sun: ['#ffc8a0', .22], dim: .8, chk: ['#b0bccc', '#8c9ab4'], sky: '#2a2a5c', liq: ['#38387c', '#9a7ab8', 2] }], inside: ['room', { amb: ['#8078a8', '#44302c', .54], sun: ['#ffc080', .22] }], count: ['room', { amb: ['#6c80a0', '#2c2834', .54], sun: ['#ffb070', .2] }],
  tube: ['room', { amb: ['#8a84a0', '#3c2c1c', .56], sun: ['#ffc880', .3], lo: .6 }], roof: ['night', { amb: ['#5668d0', '#282450', .92], sun: ['#ffb890', .24], gob: 0, dim: .5 }], lamp: ['night', { amb: ['#8078d8', '#5a4488', .8], sun: ['#ffb0a8', .3], gob: 0, dim: .8, lan: .35, chk: ['#c9bce8', '#a898d0'], side: '#7a68a8', sky: '#3a3478', liq: ['#3a3a86', '#a886c8', 2] }], void: ['night', { amb: ['#7c78c8', '#3c3464', .84], sun: ['#fff0d8', .22], gob: 0, dim: .8, lan: .4, chk: ['#d6cad6', '#bfb0c4'], side: '#8a7a98' }]
};
/* the finished picture, darker at the edges and richer in the middle */
const GRADE = { vig: .56, sat: 1.04, ex: [.78, .94, 1.24] };
