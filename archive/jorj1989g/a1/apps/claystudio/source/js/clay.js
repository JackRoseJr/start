// The clay look: matte material with procedural fingerprints and dents,
// a tiny per-frame surface wobble (12 fps), warm soft lights and soft shadows.
import { THREE } from './three-loader.js';

export const clayUniforms = {
  uWobbleSeed: { value: 0 },
  uWobbleAmp: { value: 0.006 },
  uClayBump: { value: 1.0 },
};

const NOISE = /* glsl */`
float clayHash(vec3 p){ p = fract(p*0.3183099+0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float clayNoise(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(clayHash(i+vec3(0,0,0)),clayHash(i+vec3(1,0,0)),f.x),
                 mix(clayHash(i+vec3(0,1,0)),clayHash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(clayHash(i+vec3(0,0,1)),clayHash(i+vec3(1,0,1)),f.x),
                 mix(clayHash(i+vec3(0,1,1)),clayHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}`;

function patch(shader) {
  Object.assign(shader.uniforms, clayUniforms);
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>
uniform float uWobbleSeed; uniform float uWobbleAmp; varying vec3 vClayPos;
${NOISE}`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>
vClayPos = position;
transformed += objectNormal * uWobbleAmp * (clayNoise(position*4.0 + vec3(uWobbleSeed*1.7)) - 0.5);`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>
uniform float uClayBump; varying vec3 vClayPos;
${NOISE}
float clayHeight(vec3 p){
  float h = clayNoise(p*7.0)*0.55 + clayNoise(p*17.0)*0.25 + clayNoise(p*38.0)*0.08;
  vec3 c = floor(p*3.0);
  vec3 f = fract(p*3.0) - 0.5 - (vec3(clayHash(c), clayHash(c+7.1), clayHash(c+3.3)) - 0.5)*0.4;
  float d = length(f);
  float print = sin(d*95.0) * smoothstep(0.34, 0.06, d) * step(0.6, clayHash(c+1.7));
  return h + print*0.22;
}
vec3 clayPerturb(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float fd){
  vec3 sx = normalize(dFdx(surf_pos)); vec3 sy = normalize(dFdy(surf_pos));
  vec3 r1 = cross(sy, surf_norm); vec3 r2 = cross(surf_norm, sx);
  float det = dot(sx, r1) * fd;
  vec3 grad = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  return normalize(abs(det) * surf_norm - grad);
}`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ float ch = clayHeight(vClayPos);
  vec2 dh = vec2(dFdx(ch), dFdy(ch)) * 0.012 * uClayBump;
  normal = clayPerturb(-vViewPosition, normal, dh, faceDirection); }`);
}

const cache = new Map();
/** Shared clay material for a colour (parts with the same colour share one material). */
export function clayMaterial(color, vertexColors = false) {
  const key = color + (vertexColors ? 'v' : '');
  let m = cache.get(key);
  if (m) return m;
  m = new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.92, metalness: 0, vertexColors });
  m.onBeforeCompile = patch;
  m.customProgramCacheKey = () => 'clay' + (vertexColors ? 'v' : '');
  m.userData.clay = true;
  cache.set(key, m);
  return m;
}

export const ghostMaterial = new THREE.MeshBasicMaterial({ color: 0x7fd0ff, transparent: true, opacity: 0.28, depthWrite: false });
export const selectMaterialTint = new THREE.Color(0x3399ff);

export function makeRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}

export const TIMES = {
  morning: { sun: [6, 4, 6], color: '#ffd9a8', i: 2.2, hs: '#cfe6ff', hg: '#8a7a5a', hi: 1.0, sky: ['#ffc79a', '#fff0dc'] },
  day: { sun: [4, 10, 5], color: '#fff4e6', i: 2.6, hs: '#d8ecff', hg: '#9a8466', hi: 1.15, sky: ['#6fb8ff', '#d8f0ff'] },
  sunset: { sun: [-7, 3, 4], color: '#ff9a5a', i: 2.2, hs: '#ffb48a', hg: '#5a3a4a', hi: 0.85, sky: ['#ff7a59', '#ffd29a'] },
  night: { sun: [-4, 8, 3], color: '#9fb4ff', i: 0.9, hs: '#33407a', hg: '#14141c', hi: 0.55, sky: ['#05061a', '#1c1f45'] },
};

export function makeLights(scene) {
  const hemi = new THREE.HemisphereLight(0xd8ecff, 0x9a8466, 1.1);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff4e6, 2.6);
  sun.position.set(4, 10, 5);
  sun.castShadow = true;
  const big = Math.min(window.screen.width, window.screen.height) > 700;
  sun.shadow.mapSize.set(big ? 2048 : 1024, big ? 2048 : 1024);
  const c = sun.shadow.camera; c.left = -13; c.right = 13; c.top = 13; c.bottom = -13; c.near = 0.5; c.far = 50;
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight(0xffe2c4, 0.5);
  fill.position.set(-6, 4, 8);
  scene.add(fill);
  return { hemi, sun, fill };
}

export function applyTime(lights, time, lightColor) {
  const t = TIMES[time] || TIMES.day;
  lights.sun.position.set(...t.sun).multiplyScalar(1.4);
  lights.sun.color.set(t.color).multiply(new THREE.Color(lightColor || '#ffffff'));
  lights.sun.intensity = t.i;
  lights.hemi.color.set(t.hs); lights.hemi.groundColor.set(t.hg); lights.hemi.intensity = t.hi;
  lights.fill.intensity = time === 'night' ? 0.25 : 0.5;
}

/** Gradient sky dome: plain vertex colours (no custom shader, so it works on every GPU). */
export function makeSky() {
  const geo = new THREE.SphereGeometry(60, 24, 12);
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3));
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false });
  const sky = new THREE.Mesh(geo, mat);
  sky.name = 'sky'; sky.userData.noExport = true; sky.userData.noPick = true;
  sky.renderOrder = -1;
  setSkyColors(sky, '#6fb8ff', '#d8f0ff');
  return sky;
}
export function setSkyColors(sky, top, bottom) {
  const p = sky.geometry.attributes.position, c = sky.geometry.attributes.color;
  const a = new THREE.Color(bottom), b = new THREE.Color(top), t = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const h = Math.min(1, Math.max(0, (p.getY(i) / 60) * 1.4 + 0.15));
    t.copy(a).lerp(b, h); c.setXYZ(i, t.r, t.g, t.b);
  }
  c.needsUpdate = true;
}

/** Shiny plastic for brick models (no clay wobble or fingerprints). */
const plastic = new Map();
export function plasticMaterial(color) {
  let m = plastic.get(color);
  if (!m) { m = new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.32, metalness: 0 }); m.userData.plastic = true; plastic.set(color, m); }
  return m;
}

/** Soft round sprite for weather particles. */
export function dotTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.6, 'rgba(255,255,255,.8)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 32, 32);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
