// Terrain: Copernicus DEM heightmaps -> chunked LOD meshes, normal maps,
// GPU-computed terrain shadows, and the shared GLSL used by every surface.
import * as THREE from 'three';

export const T = {
  half: 0, size: 0, n: 0, dx: 0, H: null,        // inner (30 m DEM resampled)
  fhalf: 80000, fn: 1025, fdx: 0, FH: null,       // far ring (90 m DEM)
};

// Shared uniforms (same objects referenced by every material)
export const U = {
  uHIn: { value: null }, uHFar: { value: null }, uSIn: { value: null }, uSFar: { value: null },
  uNIn: { value: null }, uNFar: { value: null }, uCover: { value: null },
  uHalfIn: { value: 1 }, uHalfFar: { value: 80000 }, uNumIn: { value: 2049 }, uNumFar: { value: 1025 },
  uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunI: { value: 1 }, uNight: { value: 0 },
  uTime: { value: 0 }, uSnowLine: { value: -60 }, uLakeIce: { value: 1 }, uSeason: { value: 0 },
};

export const GLSL_COMMON = /* glsl */`
uniform sampler2D uHIn, uHFar, uSIn, uSFar;
uniform float uHalfIn, uHalfFar, uNumIn, uNumFar;
uniform vec3 uSun; uniform float uSunI, uNight, uTime, uSnowLine, uLakeIce, uSeason;
float hBil(sampler2D t, float n, vec2 uv){
  vec2 p = clamp(uv, 0.0, 1.0) * (n - 1.0);
  ivec2 i = ivec2(floor(p)); vec2 f = p - vec2(i); int m = int(n) - 1;
  ivec2 j = min(i + 1, ivec2(m));
  float a = texelFetch(t, i, 0).r, b = texelFetch(t, ivec2(j.x, i.y), 0).r;
  float c = texelFetch(t, ivec2(i.x, j.y), 0).r, d = texelFetch(t, j, 0).r;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
bool inIn(vec2 uv){ return all(greaterThanEqual(uv, vec2(0.0))) && all(lessThanEqual(uv, vec2(1.0))); }
float worldH(vec2 xz){
  vec2 ui = (xz + uHalfIn) / (2.0 * uHalfIn);
  if (inIn(ui)) return hBil(uHIn, uNumIn, ui);
  vec2 uf = (xz + uHalfFar) / (2.0 * uHalfFar);
  if (!inIn(uf)) return -40.0;
  return hBil(uHFar, uNumFar, uf);
}
float sunShadow(vec3 wp){
  vec2 ui = (wp.xz + uHalfIn) / (2.0 * uHalfIn);
  if (inIn(ui)) return texture2D(uSIn, ui).r;
  vec2 uf = (wp.xz + uHalfFar) / (2.0 * uHalfFar);
  if (!inIn(uf)) return 1.0;
  return texture2D(uSFar, uf).r;
}
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash12(i), hash12(i+vec2(1,0)), u.x), mix(hash12(i+vec2(0,1)), hash12(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
`;

// ---------- loading ----------
export async function decodeHeightPNG(blob, n) {
  const bmp = await createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  const c = document.createElement('canvas'); c.width = n; c.height = n;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(bmp, 0, 0);
  const d = ctx.getImageData(0, 0, n, n).data;
  const H = new Float32Array(n * n);
  for (let i = 0, j = 0; i < H.length; i++, j += 4) H[i] = ((d[j] << 8) | d[j + 1]) * 0.1 - 500;
  return H;
}

function floatTex(H, n) {
  const t = new THREE.DataTexture(H, n, n, THREE.RedFormat, THREE.FloatType);
  t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true;
  return t;
}
function normalTex(H, n, dx) {
  const d = new Uint8Array(n * n * 4);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const l = H[j * n + Math.max(i - 1, 0)], r = H[j * n + Math.min(i + 1, n - 1)];
    const u = H[Math.max(j - 1, 0) * n + i], b = H[Math.min(j + 1, n - 1) * n + i];
    let nx = -(r - l) / (2 * dx), nz = -(b - u) / (2 * dx), ny = 1;
    const k = 1 / Math.hypot(nx, ny, nz); nx *= k; nz *= k;
    const o = (j * n + i) * 4;
    d[o] = Math.round((nx * 0.5 + 0.5) * 255); d[o + 1] = Math.round((nz * 0.5 + 0.5) * 255); d[o + 2] = 0; d[o + 3] = 255;
  }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true;
  t.anisotropy = 8; t.needsUpdate = true;
  return t;
}

export function setupTerrainData(world, H, FH, coverTex) {
  T.size = world.size; T.half = world.size / 2; T.n = world.n; T.dx = world.size / (world.n - 1); T.H = H;
  T.FH = FH; T.fdx = 2 * T.fhalf / (T.fn - 1);
  U.uHIn.value = floatTex(H, T.n); U.uHFar.value = floatTex(FH, T.fn);
  U.uNIn.value = normalTex(H, T.n, T.dx); U.uNFar.value = normalTex(FH, T.fn, T.fdx);
  U.uHalfIn.value = T.half; U.uHalfFar.value = T.fhalf; U.uNumIn.value = T.n; U.uNumFar.value = T.fn;
  coverTex.flipY = false; coverTex.colorSpace = THREE.NoColorSpace; coverTex.needsUpdate = true;
  U.uCover.value = coverTex;
}

// Exact height at a point, matching the LOD0 triangulation of the inner mesh
export function heightAt(x, z) {
  const fx = (x + T.half) / T.dx, fz = (z + T.half) / T.dx;
  if (fx < 0 || fz < 0 || fx > T.n - 1 || fz > T.n - 1) return farHeightAt(x, z);
  const i = Math.min(Math.floor(fx), T.n - 2), j = Math.min(Math.floor(fz), T.n - 2);
  const u = fx - i, v = fz - j, H = T.H, n = T.n;
  const a = H[j * n + i], b = H[j * n + i + 1], c = H[(j + 1) * n + i], d = H[(j + 1) * n + i + 1];
  if (u + v <= 1) return a + (b - a) * u + (c - a) * v;
  return d + (c - d) * (1 - u) + (b - d) * (1 - v);
}
export function farHeightAt(x, z) {
  const fx = (x + T.fhalf) / T.fdx, fz = (z + T.fhalf) / T.fdx;
  if (fx < 0 || fz < 0 || fx >= T.fn - 1 || fz >= T.fn - 1) return -40;
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, n = T.fn, H = T.FH;
  return (H[j * n + i] * (1 - u) + H[j * n + i + 1] * u) * (1 - v) + (H[(j + 1) * n + i] * (1 - u) + H[(j + 1) * n + i + 1] * u) * v;
}
export function insideInner(x, z, m = 0) { return Math.abs(x) < T.half - m && Math.abs(z) < T.half - m; }
export function isWater(x, z) { return heightAt(x, z) < 0; }

// ---------- material ----------
export function makeTerrainMaterial(far) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.defines = s.defines || {}; if (far) s.defines.FAR = '';
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;\nuniform sampler2D uNIn, uNFar, uCover;\n' + GLSL_COMMON)
      .replace('#include <color_fragment>', TERRAIN_COLOR)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = tRough;')
      .replace('#include <normal_fragment_begin>', `float faceDirection = 1.0; vec3 normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz); vec3 nonPerturbedNormal = normal;`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += tGlint;')
      .replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\nreflectedLight.directDiffuse *= tSh; reflectedLight.directSpecular *= tSh;');
  };
  m.customProgramCacheKey = () => far ? 'terrain-far' : 'terrain';
  return m;
}

const TERRAIN_COLOR = /* glsl */`
vec3 nW; vec3 albedo; float tRough; float tSh = sunShadow(vWP); vec3 tGlint = vec3(0.0);
{
  float dist = length(cameraPosition - vWP);
  vec2 ui = (vWP.xz + uHalfIn) / (2.0 * uHalfIn);
  vec3 cov = vec3(0.0);
  #ifdef FAR
    vec2 uf = (vWP.xz + uHalfFar) / (2.0 * uHalfFar);
    vec2 nn = texture2D(uNFar, uf).rg * 2.0 - 1.0;
  #else
    vec2 nn = texture2D(uNIn, ui).rg * 2.0 - 1.0;
    cov = texture2D(uCover, ui).rgb;
  #endif
  nW = vec3(nn.x, sqrt(max(1.0 - dot(nn, nn), 0.0)), nn.y);
  float h = vWP.y;
  // fine detail the 30 m DEM cannot carry: two octaves of slope noise, faded with distance
  float fade = 1.0 - smoothstep(300.0, 4000.0, dist);
  vec2 e = vec2(0.6, 0.0);
  vec2 p1 = vWP.xz / 9.0, p2 = vWP.xz / 41.0;
  float n0 = fbm(p1) * 0.6 + fbm(p2);
  float gx = (fbm(p1 + e.xy) * 0.6 + fbm(p2 + e.xy / 4.5)) - n0;
  float gz = (fbm(p1 + e.yx) * 0.6 + fbm(p2 + e.yx / 4.5)) - n0;
  float slope0 = 1.0 - nW.y;
  nW = normalize(nW + vec3(-gx, 0.0, -gz) * (0.9 + 1.6 * slope0) * fade);
  float slope = 1.0 - nW.y;
  float big = fbm(vWP.xz / 180.0);
  // rock: dark gneiss with lighter bands
  vec3 rock = mix(vec3(0.20, 0.19, 0.18), vec3(0.36, 0.34, 0.31), smoothstep(0.3, 0.8, fbm(vec2(vWP.x * 0.02 + vWP.y * 0.09, vWP.z * 0.02))));
  rock = mix(rock, vec3(0.27, 0.22, 0.17), 0.35 * vnoise(vWP.xz / 60.0));
  vec3 tundra = mix(vec3(0.31, 0.29, 0.17), vec3(0.42, 0.36, 0.22), big);
  tundra = mix(tundra, vec3(0.24, 0.30, 0.16), smoothstep(0.55, 0.8, fbm(vWP.xz / 70.0)) * (1.0 - smoothstep(150.0, 400.0, h)));
  vec3 snow = vec3(0.93, 0.95, 0.97);
  vec3 ground = mix(tundra, rock, smoothstep(0.18, 0.45, slope + (big - 0.5) * 0.3) );
  ground = mix(ground, rock, smoothstep(350.0, 700.0, h));
  // snow: holds below ~50 degrees, thins on steep faces and on wind-scoured ridges
  float sn = 1.0 - smoothstep(0.30, 0.48, slope + (n0 - 0.75) * 0.22);
  sn *= smoothstep(uSnowLine - 60.0, uSnowLine + 120.0, h + (big - 0.5) * 220.0);
  albedo = mix(ground, snow, sn);
  float rough = mix(0.9, 0.72, sn);
  // shore: wet dark rock and the ice foot in the tide zone
  float shore = 1.0 - smoothstep(0.4, 3.0, h);
  albedo = mix(albedo, mix(vec3(0.12, 0.12, 0.12), vec3(0.75, 0.80, 0.84), sn * 0.6), shore * 0.85);
  #ifndef FAR
    // glaciers (OSM)
    albedo = mix(albedo, mix(vec3(0.80, 0.88, 0.93), snow, uSeason > 0.5 ? 0.0 : 0.8), cov.g);
    rough = mix(rough, 0.45, cov.g * (1.0 - sn));
    // developed land (OSM landuse): ploughed gravel lots, cleared ground
    vec3 dev = mix(vec3(0.45, 0.43, 0.40), vec3(0.58, 0.56, 0.52), vnoise(vWP.xz / 7.0));
    albedo = mix(albedo, mix(dev, albedo, 0.55 * sn), cov.b * 0.8);
    // lakes: snow-covered ice in winter, dark water in summer
    float lake = step(0.5, cov.r) * step(cov.r, 0.8);
    vec3 lk = mix(vec3(0.05, 0.10, 0.12), vec3(0.88, 0.92, 0.95), uLakeIce);
    albedo = mix(albedo, lk, lake);
    rough = mix(rough, mix(0.06, 0.55, uLakeIce), lake);
    if (lake > 0.5) nW = normalize(mix(nW, vec3(0.0, 1.0, 0.0), 0.9));
  #endif
  // glints in fresh snow when the sun is on it
  if (dist < 90.0 && sn > 0.5) {
    vec3 V = normalize(cameraPosition - vWP);
    float g = hash12(floor(vWP.xz * 7.0) + floor(dot(V, vec3(31.0, 17.0, 23.0)) * 3.0));
    tGlint = vec3(1.0, 0.97, 0.9) * step(0.9975, g) * 6.0 * uSunI * tSh * max(uSun.y, 0.0) * (1.0 - dist / 90.0);
  }
  tRough = rough;
  diffuseColor.rgb = albedo;
}
`;

// ---------- meshes ----------
const CH = 128;           // cells per chunk side
const LODS = [1, 2, 4, 8];
const LOD_DIST = [0, 3200, 7000, 14000];

export function buildInnerTerrain(material) {
  const group = new THREE.Group();
  const nC = (T.n - 1) / CH, V = CH + 1, H = T.H, n = T.n, dx = T.dx;
  const skirt = 60;
  const idxCache = LODS.map(s => lodIndex(s, V));
  for (let cz = 0; cz < nC; cz++) for (let cx = 0; cx < nC; cx++) {
    const cxw = -T.half + (cx * CH + CH / 2) * dx, czw = -T.half + (cz * CH + CH / 2) * dx;
    const pos = new Float32Array((V * V + 4 * V) * 3);
    let k = 0, minY = 1e9, maxY = -1e9;
    for (let j = 0; j < V; j++) for (let i = 0; i < V; i++) {
      const y = H[(cz * CH + j) * n + cx * CH + i];
      pos[k++] = (i - CH / 2) * dx; pos[k++] = y; pos[k++] = (j - CH / 2) * dx;
      minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
    const edge = (i, j) => { const o = (j * V + i) * 3; pos[k++] = pos[o]; pos[k++] = pos[o + 1] - skirt; pos[k++] = pos[o + 2]; };
    for (let i = 0; i < V; i++) edge(i, 0);
    for (let i = 0; i < V; i++) edge(i, V - 1);
    for (let j = 0; j < V; j++) edge(0, j);
    for (let j = 0; j < V; j++) edge(V - 1, j);
    const attr = new THREE.BufferAttribute(pos, 3);
    const lod = new THREE.LOD();
    lod.position.set(cxw, 0, czw);
    const sphere = new THREE.Sphere(new THREE.Vector3(0, (minY + maxY) / 2, 0), Math.hypot(CH * dx * 0.71, (maxY - minY) / 2 + skirt));
    LODS.forEach((s, li) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', attr);
      g.setIndex(idxCache[li]);
      g.boundingSphere = sphere;
      g.boundingBox = new THREE.Box3(new THREE.Vector3(-CH * dx / 2, minY - skirt, -CH * dx / 2), new THREE.Vector3(CH * dx / 2, maxY, CH * dx / 2));
      const mesh = new THREE.Mesh(g, material);
      mesh.receiveShadow = true; mesh.matrixAutoUpdate = false;
      lod.addLevel(mesh, LOD_DIST[li], 0.06);
    });
    lod.matrixAutoUpdate = false; lod.updateMatrix();
    lod.levels.forEach(l => l.object.updateMatrix());
    group.add(lod);
  }
  return group;
}

function lodIndex(s, V) {
  const idx = [];
  const g = (i, j) => j * V + i;
  const base = V * V, T0 = base, B0 = base + V, L0 = base + 2 * V, R0 = base + 3 * V;
  for (let j = 0; j < V - 1; j += s) for (let i = 0; i < V - 1; i += s) {
    const a = g(i, j), b = g(i + s, j), c = g(i, j + s), d = g(i + s, j + s);
    idx.push(a, c, b, b, c, d);
  }
  for (let i = 0; i < V - 1; i += s) {
    let a = g(i, 0), b = g(i + s, 0), sa = T0 + i, sb = T0 + i + s;
    idx.push(a, b, sa, b, sb, sa);
    a = g(i, V - 1); b = g(i + s, V - 1); sa = B0 + i; sb = B0 + i + s;
    idx.push(a, sa, b, b, sa, sb);
  }
  for (let j = 0; j < V - 1; j += s) {
    let a = g(0, j), b = g(0, j + s), sa = L0 + j, sb = L0 + j + s;
    idx.push(a, sa, b, b, sa, sb);
    a = g(V - 1, j); b = g(V - 1, j + s); sa = R0 + j; sb = R0 + j + s;
    idx.push(a, b, sa, b, sb, sa);
  }
  return new THREE.BufferAttribute(V * V + 4 * V > 65535 ? new Uint32Array(idx) : new Uint16Array(idx), 1);
}

// Far ring: every 2nd sample of the 1025 grid (312 m), interior hollowed.
export function buildFarTerrain(material) {
  const step = 2, n = T.fn, m = (n - 1) / step + 1, d = T.fdx * step;
  const pos = new Float32Array(m * m * 3);
  let k = 0;
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const x = -T.fhalf + i * d, z = -T.fhalf + j * d;
    let y = T.FH[(j * step) * n + i * step];
    if (Math.abs(x) < T.half - 1 && Math.abs(z) < T.half - 1) y = Math.min(y, -5) - 80;
    pos[k++] = x; pos[k++] = y; pos[k++] = z;
  }
  const idx = [];
  const inner = T.half - d;
  for (let j = 0; j < m - 1; j++) for (let i = 0; i < m - 1; i++) {
    const x0 = -T.fhalf + i * d, z0 = -T.fhalf + j * d;
    if (x0 > -inner && x0 + d < inner && z0 > -inner && z0 + d < inner) continue;
    const a = j * m + i, b = a + 1, c = a + m, e = c + 1;
    idx.push(a, c, b, b, c, e);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx), 1));
  g.computeBoundingSphere();
  const mesh = new THREE.Mesh(g, material);
  mesh.receiveShadow = false;
  return mesh;
}

// ---------- terrain shadow (GPU ray march toward the sun) ----------
let shadowRT = null, shadowRTF = null, shadowScene, shadowCam, shadowMat;
export function initShadowCompute(renderer) {
  shadowRT = new THREE.WebGLRenderTarget(2048, 2048, { type: THREE.UnsignedByteType, depthBuffer: false });
  shadowRTF = new THREE.WebGLRenderTarget(1024, 1024, { type: THREE.UnsignedByteType, depthBuffer: false });
  for (const rt of [shadowRT, shadowRTF]) {
    rt.texture.minFilter = rt.texture.magFilter = THREE.LinearFilter; rt.texture.generateMipmaps = false;
  }
  U.uSIn.value = shadowRT.texture; U.uSFar.value = shadowRTF.texture;
  shadowMat = new THREE.ShaderMaterial({
    uniforms: Object.assign({}, U, { uHalfT: { value: 1 }, uSIn: { value: null }, uSFar: { value: null } }),
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: GLSL_COMMON + /* glsl */`
      uniform float uHalfT; varying vec2 vUv;
      void main(){
        vec2 xz = (vUv * 2.0 - 1.0) * uHalfT;
        float h0 = worldH(xz) + 2.0;
        h0 = max(h0, 0.5);
        if (uSun.y < -0.02) { gl_FragColor = vec4(0.0); return; }
        float hl = length(uSun.xz);
        vec2 d = uSun.xz / max(hl, 1e-4);
        float tanE = uSun.y / max(hl, 1e-4);
        float s = 1.0, t = 6.0;
        for (int k = 0; k < 200; k++) {
          vec2 p = xz + d * t;
          float rh = h0 + t * tanE;
          if (rh > 1900.0) break;
          float th = worldH(p);
          s = min(s, clamp(0.5 + (rh - th) / (t * 0.012 + 1.0), 0.0, 1.0));
          if (s <= 0.0) break;
          t = t * 1.035 + 3.0;
          if (t > 90000.0) break;
        }
        // sun below the true horizon still lights high ground through refraction a little
        s *= smoothstep(-0.02, 0.01, uSun.y);
        gl_FragColor = vec4(s, s, s, 1.0);
      }`,
    depthTest: false, depthWrite: false,
  });
  shadowScene = new THREE.Scene();
  shadowCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), shadowMat);
  quad.frustumCulled = false;
  shadowScene.add(quad);
}
export function computeShadows(renderer) {
  const prev = renderer.getRenderTarget();
  shadowMat.uniforms.uHalfT.value = T.half;
  renderer.setRenderTarget(shadowRT); renderer.render(shadowScene, shadowCam);
  shadowMat.uniforms.uHalfT.value = T.fhalf;
  renderer.setRenderTarget(shadowRTF); renderer.render(shadowScene, shadowCam);
  renderer.setRenderTarget(prev);
}
