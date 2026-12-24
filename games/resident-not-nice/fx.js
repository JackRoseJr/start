// Post-processing for Resident Not Nice: one screen-space pass (TSL) that does all of these, each switchable:
// desaturation, green/yellow tint, a single red accent, film grain, heavy vignette, chromatic aberration,
// VHS/CRT artifacts, blurred edges, bloom/halation, lens dirt + water droplets + blood, PS1 pixelation,
// and screen distortion that grows with danger.
import * as THREE from 'three';
import { pass, uniform, screenUV, vec2, vec3, vec4, float, mix, smoothstep, clamp, dot, length, floor, fract,
         sin, cos, pow, max, abs, step, texture, renderOutput, interleavedGradientNoise, luminance, oneMinus } from 'three/tsl';

export const FX_LIST = [
  ['desat', 'Desaturated palette'],
  ['tint', 'Green / yellow tint'],
  ['red', 'Single red accent'],
  ['grain', 'Film grain'],
  ['vignette', 'Heavy vignette'],
  ['chroma', 'Chromatic aberration'],
  ['vhs', 'VHS / CRT artifacts'],
  ['blur', 'Blurred edges'],
  ['bloom', 'Bloom / halation'],
  ['lens', 'Lens dirt, droplets, blood'],
  ['ps1', 'PS1 pixelation'],
  ['distort', 'Distortion that grows with danger'],
];

function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// R = grime on the lens, G = a field the blood threshold grows through (blobs + drips + spatter)
function makeDirtTexture() {
  const S = 512, R = rng(77);
  const a = document.createElement('canvas'); a.width = a.height = S; const ga = a.getContext('2d');
  ga.fillStyle = '#000'; ga.fillRect(0, 0, S, S);
  for (let i = 0; i < 46; i++) {                                  // smudges and fingerprints of grease
    const x = R() * S, y = R() * S, r = 16 + R() * 70, g = ga.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${0.12 + R() * 0.28})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ga.fillStyle = g; ga.beginPath(); ga.arc(x, y, r, 0, 6.2832); ga.fill();
  }
  for (let i = 0; i < 260; i++) { ga.fillStyle = `rgba(255,255,255,${0.25 + R() * 0.6})`; ga.beginPath(); ga.arc(R() * S, R() * S, 0.6 + R() * 1.8, 0, 6.2832); ga.fill(); }   // specks of dust
  const b = document.createElement('canvas'); b.width = b.height = S; const gb = b.getContext('2d');
  gb.fillStyle = '#000'; gb.fillRect(0, 0, S, S); gb.globalCompositeOperation = 'lighter';
  const blobs = [];
  for (let i = 0; i < 9; i++) blobs.push([R() * S, R() * S, 30 + R() * 55]);
  for (const [x, y, r] of blobs) {
    const g = gb.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.55, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    gb.fillStyle = g; gb.beginPath(); gb.arc(x, y, r, 0, 6.2832); gb.fill();
    for (let k = 0; k < 3; k++) {                                 // drips running down from each splash
      const dx = x + (R() - 0.5) * r * 1.1, len = 60 + R() * 170, w = 3 + R() * 6, g2 = gb.createLinearGradient(0, y, 0, y + len);
      g2.addColorStop(0, 'rgba(255,255,255,0.7)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); gb.fillStyle = g2; gb.fillRect(dx - w / 2, y, w, len);
      gb.fillStyle = 'rgba(255,255,255,0.55)'; gb.beginPath(); gb.arc(dx, y + len * 0.92, w * 0.9, 0, 6.2832); gb.fill();
    }
  }
  for (let i = 0; i < 160; i++) { const x = R() * S, y = R() * S, r = 1 + R() * 4, g = gb.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,0.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); gb.fillStyle = g; gb.beginPath(); gb.arc(x, y, r, 0, 6.2832); gb.fill(); }
  const da = ga.getImageData(0, 0, S, S), db = gb.getImageData(0, 0, S, S), out = ga.createImageData(S, S);
  for (let i = 0; i < S * S * 4; i += 4) { out.data[i] = da.data[i]; out.data[i + 1] = db.data[i]; out.data[i + 2] = 0; out.data[i + 3] = 255; }
  const c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').putImageData(out, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.NoColorSpace; return t;
}
// RG = refraction offset (0.5 = none) of each water droplet, B = the glint on it
function makeDropsTexture() {
  const S = 512, R = rng(21), d = new Uint8ClampedArray(S * S * 4);
  for (let i = 0; i < S * S; i++) { d[i * 4] = 128; d[i * 4 + 1] = 128; d[i * 4 + 2] = 0; d[i * 4 + 3] = 255; }
  const drop = (cx, cy, rx, ry) => {
    for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++) for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) {
      const nx = (x - cx) / rx, ny = (y - cy) / ry, q = nx * nx + ny * ny; if (q >= 1) continue;
      const xx = (x + S) % S, yy = (y + S) % S, i = (yy * S + xx) * 4, z = Math.sqrt(1 - q), edge = Math.pow(1 - z, 0.8);
      d[i] = Math.max(0, Math.min(255, 128 - nx * 120 * (0.35 + edge))); d[i + 1] = Math.max(0, Math.min(255, 128 - ny * 120 * (0.35 + edge)));
      d[i + 2] = Math.max(d[i + 2], Math.min(255, Math.pow(Math.max(0, -nx * 0.55 - ny * 0.75), 3) * 420 * z));
    }
  };
  for (let i = 0; i < 34; i++) { const r = 3 + Math.pow(R(), 2.6) * 12; drop(R() * S, R() * S, r * 0.9, r * (1 + R() * 0.25)); }
  for (let i = 0; i < 9; i++) { const x = R() * S, y = R() * S, len = 20 + R() * 50, r = 2 + R() * 2; for (let k = 0; k < len; k += 3) drop(x + Math.sin(k * 0.2) * 1.5, y + k, r * 0.7, r * 1.1); drop(x, y + len, r * 1.3, r * 1.6); }  // droplets that have run
  const c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').putImageData(new ImageData(d, S, S), 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.NoColorSpace; return t;
}

export function createFX({ renderer, scene, camera, low = false }) {
  const U = {}; for (const [k] of FX_LIST) U[k] = uniform(1);
  const uTime = uniform(0), uDanger = uniform(0), uBlood = uniform(0), uPulse = uniform(0);
  const uRes = uniform(new THREE.Vector2(1280, 720)), uGrid = uniform(new THREE.Vector2(480, 270)), uAspect = uniform(1.78);
  const dirtTex = makeDirtTexture(), dropsTex = makeDropsTexture();

  const scenePass = pass(scene, camera, { samples: low ? 0 : 4 });
  const sceneTex = scenePass.getTextureNode();
  const S = uvN => sceneTex.sample(uvN);

  // ---- where each pixel comes from: CRT curvature, danger ripple + heartbeat, VHS jitter and tracking band, PS1 grid
  const uv0 = screenUV, c0 = uv0.sub(0.5), r2 = dot(c0, c0);
  const dist = U.distort.mul(uDanger);
  const k = U.vhs.mul(0.05).add(dist.mul(0.2));
  const zoom = float(1).sub(uPulse.mul(dist).mul(0.014));
  const warped = c0.mul(float(1).add(r2.mul(k))).mul(zoom).add(0.5);
  const ripple = sin(uv0.y.mul(22).add(uTime.mul(2.7))).mul(dist.mul(dist).mul(0.005)).add(sin(uv0.y.mul(5.3).sub(uTime.mul(1.3))).mul(dist.mul(0.003)));
  const row = floor(uv0.y.mul(240)), tn = floor(uTime.mul(14));
  const rnd = fract(sin(row.mul(12.9898).add(tn.mul(78.233))).mul(43758.5453));
  const burst = step(0.965, fract(sin(floor(uTime.mul(2.5)).mul(91.3)).mul(437.5453)));
  const jit = rnd.sub(0.5).mul(float(0.0008).add(burst.mul(0.008))).mul(U.vhs);
  const bandY = fract(uTime.mul(0.06)), band = smoothstep(0.035, 0.0, abs(uv0.y.sub(bandY)));
  const bandShift = sin(uv0.y.mul(120).add(uTime.mul(40))).mul(band).mul(0.0035).mul(U.vhs);
  const uv1 = vec2(warped.x.add(ripple).add(jit).add(bandShift), warped.y);
  const snapped = floor(uv1.mul(uGrid)).add(0.5).div(uGrid);
  const uv2 = mix(uv1, snapped, U.ps1);

  // ---- water droplets refract what's behind them
  const drop = texture(dropsTex, vec2(uv0.x, fract(uv0.y.add(uTime.mul(0.003)))));
  const refr = drop.rg.sub(0.5).mul(0.05).mul(U.lens);
  const uv3 = clamp(uv2.add(refr), 0.001, 0.999);

  // ---- sample with chromatic aberration (+ VHS colour bleed), blur towards the edges
  const rad = length(c0.mul(vec2(uAspect, 1)));
  const caK = U.chroma.mul(float(0.01).add(uDanger.mul(0.03)));
  const bleed = vec2(U.vhs.mul(0.0018), 0);
  const dv = uv3.sub(0.5);
  let col = vec3(S(uv3.add(dv.mul(caK)).add(bleed)).r, S(uv3).g, S(uv3.sub(dv.mul(caK)).sub(bleed)).b);
  const blurAmt = U.blur.mul(smoothstep(0.28, 0.8, rad)).mul(float(1).add(uDanger.mul(1.2)));
  const br = blurAmt.mul(0.006), invA = float(1).div(uAspect), NB = low ? 4 : 8;
  let acc = vec3(0, 0, 0);
  for (let i = 0; i < NB; i++) { const a = (i / NB) * Math.PI * 2; acc = acc.add(S(uv3.add(vec2(Math.cos(a), Math.sin(a)).mul(vec2(invA, 1)).mul(br))).rgb); }
  col = mix(col, acc.div(NB), clamp(blurAmt.mul(1.4), 0, 1));

  // ---- bloom / halation (in linear light, before tone mapping): bright things bleed warm light into their surroundings
  const rings = low ? [[0.012, 4], [0.034, 6]] : [[0.010, 6], [0.032, 8]];
  let glow = vec3(0, 0, 0), nTaps = 0;
  for (const [r, n] of rings) for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + r * 40; glow = glow.add(max(S(uv3.add(vec2(Math.cos(a), Math.sin(a)).mul(vec2(invA, 1)).mul(r))).rgb.sub(0.55), 0)); nTaps++; }
  glow = glow.div(nTaps).mul(2.4);
  col = col.add(glow.mul(vec3(1.0, 0.72, 0.52)).mul(U.bloom).mul(1.15));
  col = col.add(max(col.sub(0.85), 0).mul(0.25).mul(U.bloom));

  // ---- lens grime lights up near bright lights; blood spreads as its amount rises
  const dirt = texture(dirtTex, uv0);
  const gl = luminance(glow);
  col = col.add(vec3(1.0, 0.9, 0.75).mul(dirt.r.mul(gl).mul(5)).mul(U.lens));
  col = col.mul(oneMinus(dirt.r.mul(0.1).mul(U.lens)));
  col = col.add(vec3(1, 1, 1).mul(drop.b).mul(0.35).mul(gl.add(luminance(col)).add(0.04)).mul(U.lens));
  const edge0 = oneMinus(uBlood), bloodMask = smoothstep(edge0, edge0.add(0.12), dirt.g).mul(step(0.002, uBlood)).mul(U.lens);
  col = mix(col, vec3(0.34, 0.012, 0.008).mul(luminance(col).mul(1.1).add(0.3)), bloodMask.mul(0.9));

  // ---- into display space for the grade
  let c = renderOutput(vec4(col, 1)).rgb;
  const luma = dot(c, vec3(0.299, 0.587, 0.114));
  const redMask = smoothstep(0.035, 0.2, c.r.sub(max(c.g, c.b))).mul(U.red);
  let g1 = mix(vec3(luma, luma, luma), c, float(1).sub(U.desat.mul(0.72)));
  g1 = mix(g1, g1.mul(vec3(0.86, 1.0, 0.72)).add(vec3(0, 0.012, 0).mul(oneMinus(luma))), U.tint.mul(0.85));
  g1 = mix(g1, mix(vec3(luma, luma, luma), c, 1.5).mul(vec3(1.05, 0.9, 0.9)), redMask.mul(0.85));
  const nz = fract(sin(dot(uv0.mul(uRes).add(vec2(uTime.mul(37.1), uTime.mul(91.7))), vec2(12.9898, 78.233))).mul(43758.5453));
  g1 = g1.add(nz.sub(0.5).mul(0.13).mul(oneMinus(luma.mul(0.55))).mul(U.grain));
  const vig = oneMinus(smoothstep(0.28, 0.95, rad.mul(1.25)));
  g1 = g1.mul(mix(float(1), vig, U.vignette.mul(float(0.82).add(uDanger.mul(0.15)))));
  g1 = g1.mul(oneMinus(sin(uv0.y.mul(uRes.y).mul(3.14159)).mul(0.5).add(0.5).mul(0.12).mul(U.vhs)));      // scanlines
  g1 = g1.add(vec3(band.mul(nz).mul(0.3).mul(U.vhs)));                                                       // tracking-noise streak
  const dith = interleavedGradientNoise(floor(uv2.mul(uGrid)));
  g1 = mix(g1, floor(g1.mul(22).add(dith)).div(22), U.ps1);                                                  // PS1 colour depth + dither
  const inside = step(0, uv1.x).mul(step(uv1.x, 1)).mul(step(0, uv1.y)).mul(step(uv1.y, 1));
  g1 = g1.mul(mix(float(1), inside, max(U.vhs.mul(0.5), dist)));                                              // black outside the curved screen

  const pipeline = new THREE.RenderPipeline(renderer, vec4(g1, 1));
  pipeline.outputColorTransform = false;                                                                      // already converted above

  const fx = {
    active: true, enabled: {}, time: 0, hb: 0, pipeline,
    set(key, on) { this.enabled[key] = !!on; U[key].value = on ? 1 : 0; },
    resize() {
      const dpr = renderer.getPixelRatio(), w = innerWidth * dpr, h = innerHeight * dpr, cell = Math.max(2, Math.round(h / (low ? 200 : 270)));
      uRes.value.set(w, h); uGrid.value.set(Math.round(w / cell), Math.round(h / cell)); uAspect.value = w / h;
    },
    update(dt, danger, blood) {
      this.time += dt; uTime.value = this.time; uDanger.value = danger; uBlood.value = blood;
      this.hb = (this.hb + dt * (1.0 + danger * 1.6)) % 1; uPulse.value = Math.pow(Math.max(0, Math.sin(this.hb * Math.PI * 2)), 6);    // heartbeat thump in the warp
    },
    render() { pipeline.render(); },
  };
  for (const [key] of FX_LIST) fx.set(key, true);
  fx.resize();
  return fx;
}
