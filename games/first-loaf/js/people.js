// The cast: MakeHuman meshes (CC0) with painted skins, fabrics and groomed hair.
import * as THREE from 'three';

const TL = new THREE.TextureLoader();
export const LOOKS = {
  juno:  { rib:'#17322d', top:'#2f5148', topKind:'canvas', trim:'#c9562f', pants:'#27303f', pantsKind:'denim', shoe:'#e8e2d6', sole:'#f4f1ea', hat:'#ece4d2', hair:'#4a2513', zip:'#6f746c' },
  theo:  { rib:'#2a1614', top:'#7a2f26', topKind:'canvas', trim:'#d9a441', pants:'#2b2f33', pantsKind:'denim', shoe:'#d9d2c4', sole:'#f1ece0', hat:'#26323a', hair:'#1d120c', zip:'#8d857a' },
  ines:  { top:'#7c2f2c', topKind:'wool', pants:'#1c1d22', pantsKind:'denim', shoe:'#2b1b14', sole:'#17110e', hair:'#15100e', zip:'#2a1412' },
  tomas: { top:'#3a4a5c', topKind:'canvas', pants:'#6b5a43', pantsKind:'canvas', shoe:'#4a3325', sole:'#d8cfc0', hair:'#21150e', zip:'#b9b4a8' },
  edda:  { top:'#5d6b7d', topKind:'wool', trim:'#b7743a', pants:'#33302f', pantsKind:'canvas', shoe:'#3a2a22', sole:'#1a1512', hair:'#cfc9c2', zip:'#333' },
  bram:  { top:'#4d4a32', topKind:'canvas', pants:'#3a3834', pantsKind:'wool', shoe:'#38261b', sole:'#1c1613', hat:'#6a6152', hair:'#b9b4ad', zip:'#8d8468' },
  mei:   { top:'#c9b48f', topKind:'knit', pants:'#4c5b6e', pantsKind:'denim', shoe:'#f0ece3', sole:'#ffffff', hair:'#120d0c', zip:'#333' },
  osei:  { top:'#e6e1d6', topKind:'cotton', pants:'#2c3138', pantsKind:'canvas', shoe:'#1d1b1a', sole:'#0f0e0e', hair:'#0c0908', apron:'#2f4a63', zip:'#333' },
  arlo:  { top:'#b5622d', topKind:'nylon', trim:'#e4d9c2', pants:'#3c4450', pantsKind:'denim', shoe:'#5a4634', sole:'#e6dfd2', hat:'#2d3b4a', hair:'#33190e', zip:'#ddd' }
};

const cache = {};
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
function tex(c, srgb, rep) { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep, rep); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; }

// eight strand clumps side by side: root at the bottom of the image, tapering tips at the top
export function hairTexture() {
  if (cache.hair) return cache.hair;
  const c = canvas(1024, 512, (g, W, H) => {
    let s = 5; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const cw = W / 8;
    for (let k = 0; k < 8; k++) for (let i = 0; i < 120; i++) {
      const u = R(), x0 = k * cw + 6 + u * (cw - 12), mid = k * cw + cw / 2, len = H * (.55 + .45 * Math.sqrt(R())) * (1 - .35 * Math.abs(u - .5) * 2);
      const x1 = mid + (x0 - mid) * (.15 + .6 * R()), b = 120 + R() * 135 | 0;
      g.strokeStyle = `rgba(${b},${b},${b},1)`; g.lineWidth = .8 + R() * 1.5;
      g.beginPath(); g.moveTo(x0, H); g.bezierCurveTo(x0 + (R() - .5) * 14, H - len * .4, x1 + (R() - .5) * 18, H - len * .7, x1, H - len); g.stroke();
    }
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return cache.hair = t;
}
function strandMap() {
  return cache.strand ||= tex(canvas(512, 512, (g, W, H) => {
    let s = 9; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
    g.fillStyle = '#8a8a8a'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 900; i++) { const b = 70 + R() * 185 | 0, x = R() * W; g.strokeStyle = `rgba(${b},${b},${b},.55)`; g.lineWidth = .6 + R() * 1.6; g.beginPath(); g.moveTo(x, -5); g.bezierCurveTo(x + (R() - .5) * 16, H * .3, x + (R() - .5) * 16, H * .7, x, H + 5); g.stroke(); }
  }), true);
}
// woven / knitted cloth: height field -> normal map
function cloth(kind) {
  if (cache[kind]) return cache[kind];
  const N = 256, h = new Float32Array(N * N), col = new Float32Array(N * N);
  let s = 3; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const nz = new Float32Array(N * N).map(() => R());
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x; let v = 0, c = 1; const T = Math.PI * 2 / N;
    if (kind === 'denim') { const d = (x + y) & 7; v = d < 4 ? .8 : .15; v += .3 * Math.sin(x * T * 64); c = d < 4 ? 1.06 : .86; c *= .93 + .14 * nz[(y >> 3) * N + x]; }
    else if (kind === 'canvas') { v = .5 + .5 * Math.sin(x * T * 64) * Math.sin(y * T * 64) * ((x >> 2) + (y >> 2) & 1 ? 1 : -1); c = .94 + .12 * v; }
    else if (kind === 'cotton') { v = .5 + .25 * Math.sin(x * T * 64) + .25 * Math.sin(y * T * 64); c = .98 + .03 * v; }
    else if (kind === 'nylon') { v = .5 + .2 * Math.sin(x * T * 80) * Math.sin(y * T * 80); const g = x % 32 < 2 || y % 32 < 2; v += g ? .3 : 0; c = g ? 1.05 : 1; }
    else if (kind === 'wool') { v = .5 * nz[i] + .5 * nz[(y >> 1) * N + (x >> 1)]; c = .82 + .36 * nz[(y >> 1) * N + (x >> 1)]; }
    else { const cx = x % 16 / 16, cy = (y + (cx < .5 ? cx : 1 - cx) * 14) % 12 / 12; v = Math.sin(cy * Math.PI) * Math.abs(Math.sin(cx * Math.PI * 2)); c = .74 + .34 * v; }
    h[i] = v; col[i] = c;
  }
  const n = canvas(N, N, g => { const d = g.createImageData(N, N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, a = h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N], b = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]; d.data.set([128 - a * 90, 128 + b * 90, 255, 255], i * 4); } g.putImageData(d, 0, 0); });
  const m = canvas(N, N, g => { const d = g.createImageData(N, N); for (let i = 0; i < N * N; i++) { const v = Math.min(255, 215 * col[i]); d.data.set([v, v, v, 255], i * 4); } g.putImageData(d, 0, 0); });
  const rep = { denim: 9, canvas: 8, cotton: 14, nylon: 5, wool: 5, knit: 7 }[kind] || 8;
  return cache[kind] = { normalMap: tex(n, false, rep), map: tex(m, true, rep) };
}
const FAB = { denim: { roughness: .82, ns: .5 }, canvas: { roughness: .86, ns: .45 }, cotton: { roughness: .9, ns: .3, sheen: .25 }, nylon: { roughness: .66, ns: .22 }, wool: { roughness: 1, ns: .5, sheen: .6 }, knit: { roughness: .95, ns: .9, sheen: .5 } };
function fabric(col, kind) {
  const k = kind + col; if (cache[k]) return cache[k];
  const f = FAB[kind], c = cloth(kind), m = new THREE.MeshPhysicalMaterial({ color: col, roughness: f.roughness, map: c.map, normalMap: c.normalMap, normalScale: new THREE.Vector2(f.ns, f.ns), side: THREE.DoubleSide, envMapIntensity: .9 });
  creases(m, kind);
  if (f.sheen) { m.sheen = f.sheen; m.sheenRoughness = .55; m.sheenColor = new THREE.Color(col).lerp(new THREE.Color('#fff'), .35); }
  return cache[k] = m;
}
// broad creases on top of the weave, sampled in garment metres
let wrinkle; const W = () => { if (!wrinkle) { wrinkle = TL.load('assets/wrinkle.jpg'); wrinkle.wrapS = wrinkle.wrapT = THREE.RepeatWrapping; } return wrinkle; };
function creases(m, kind) {
  const amt = { denim: .5, canvas: .6, cotton: .6, nylon: .75, wool: .28, knit: .18 }[kind], rep = m.map.repeat.x;
  m.onBeforeCompile = s => {
    s.uniforms.uWr = { value: W() };
    s.fragmentShader = 'uniform sampler2D uWr;\n' + s.fragmentShader.replace('#include <normal_fragment_maps>', THREE.ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;', `mapN.xy *= normalScale; mapN.xy += ( texture2D( uWr, vNormalMapUv * ${(1.7 / rep).toFixed(4)} ).xy * 2. - 1. ) * ${amt.toFixed(2)};`));
  };
  m.customProgramCacheKey = () => 'cr' + kind;
}
// wrap light around skin and let a little red through the terminator
function skinShader(m) {
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = mix( vec3( dot( diffuseColor.rgb, vec3( .3, .55, .15 ) ) ), diffuseColor.rgb, .70 );').replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT', 'RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t{ float nl = dot( geometryNormal, directLight.direction ); float w = clamp( ( nl + .35 ) / 1.35, 0., 1. ) - clamp( nl, 0., 1. ); reflectedLight.directDiffuse += directLight.color * w * diffuseColor.rgb * vec3( .13, .045, .03 ); }\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT'));
  };
  return m;
}
async function image(url) { return cache[url] ||= TL.loadAsync(url).then(t => { t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 8; return t; }); }
export async function preloadPerson(name) { await Promise.all([image(`assets/skin_${name}.jpg`), image('assets/eye.jpg')]); }

export async function dressPerson(root, name, look = {}) {
  const L = { ...LOOKS[name], ...look };
  const lin = async u => { const t = await image(u); t.colorSpace = THREE.NoColorSpace; return t; }; const skin = await image(`assets/skin_${name}.jpg`), skN = await lin(`assets/skin_${name}_n.webp`), skR = await lin(`assets/skin_${name}_r.webp`), eye = await image('assets/eye.jpg');
  const std = o => { const k = 's' + JSON.stringify(o); return cache[k] ||= new THREE.MeshStandardMaterial(o); };
  const mats = {
    skin: cache['skin' + name] ||= skinShader(new THREE.MeshPhysicalMaterial({ map: skin, normalMap: skN, normalScale: new THREE.Vector2(.55, .55), roughnessMap: skR, roughness: 1, color: '#efe2dc', specularIntensity: .5, sheen: .12, sheenRoughness: .4, sheenColor: '#ffd8c4' })),
    eye: cache.eyeM ||= new THREE.MeshPhysicalMaterial({ map: eye, roughness: .12, clearcoat: 1, clearcoatRoughness: .03 }),
    lash: std({ color: '#1c120d', roughness: .8, side: 2, transparent: true, opacity: .55, depthWrite: false }),
    hairbase: cache['hb' + L.hair] ||= new THREE.MeshPhysicalMaterial({ color: L.hair, map: strandMap(), roughness: .62, specularIntensity: .4, side: 2, sheen: .12, sheenColor: new THREE.Color(L.hair).lerp(new THREE.Color('#ffd9b0'), .4), sheenRoughness: .4 }),
    hair: cache['h' + L.hair] ||= new THREE.MeshPhysicalMaterial({ color: new THREE.Color(L.hair).multiplyScalar(1.25), map: hairTexture(), roughness: .62, side: 2, alphaTest: .42, alphaToCoverage: true, specularIntensity: .35, envMapIntensity: .7 }),
    top: fabric(L.top, L.topKind), pants: fabric(L.pants, L.pantsKind), trim: fabric(L.trim || '#a44', 'knit'), knit: fabric(L.hat || '#333', 'knit'), apron: fabric(L.apron || '#345', 'canvas'),
    rib: fabric(L.rib || L.top, 'knit'), bag: fabric('#a98a5c', 'canvas'), strapb: fabric('#6b4a2c', 'canvas'), leather: std({ color: '#5a3520', roughness: .5 }), buckle: std({ color: '#c9a25a', roughness: .28, metalness: 1 }), badge: std({ color: '#f0e2bd', roughness: .8 }), reflect: std({ color: '#cfd3d2', roughness: .35, metalness: .35 }), glove: fabric('#4a3020', 'cotton'),
    zip: std({ color: L.zip, roughness: .45, metalness: .4, side: 2 }), shoe: std({ color: L.shoe, roughness: .6 }), sole: std({ color: L.sole, roughness: .85 }),
    hat: name === 'juno' || name === 'theo' ? (cache['helmet' + name] ||= new THREE.MeshPhysicalMaterial({ color: L.hat, roughness: .35, clearcoat: .7, clearcoatRoughness: .2, side: 2 })) : fabric(L.hat || '#444', 'wool'),
    vent: std({ color: '#141414', roughness: .95, side: 2 }), strap: std({ color: '#1b1b1b', roughness: .9, side: 2 })
  };
  root.traverse(o => { if (o.isMesh) { o.material = mats[o.material.name] || o.material; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; if (o.material === mats.lash) o.castShadow = false; } });
  return root;
}
