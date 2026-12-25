/* Pew!-Pew! 4K - surfaces.
   Every surface (concrete, steel, paint, brick, ice...) is generated on the graphics card when the game starts,
   as colour + height and normal + roughness + metal maps. Nothing is downloaded, and the size follows the quality setting. */
import * as THREE from 'three';

const NOISE = /* glsl */`
precision highp float; precision highp int;
uint hu(uvec2 q){ q *= uvec2(1597334673U, 3812015801U); uint n = (q.x ^ q.y) * 1597334673U; n ^= n >> 15; n *= 2246822519U; return n ^ (n >> 13); }
float H(ivec2 p, int s){ return float(hu(uvec2(p + ivec2(s * 37 + 9000, s * 91 + 9000)))) / 4294967295.0; }
ivec2 wrapi(ivec2 a, ivec2 f){ return ((a % f) + f) % f; }
float vn2(vec2 u, ivec2 f, int s){ vec2 p = u * vec2(f); ivec2 i = ivec2(floor(p)); vec2 w = fract(p); w = w*w*w*(w*(w*6.0-15.0)+10.0);
  return mix(mix(H(wrapi(i,f),s), H(wrapi(i+ivec2(1,0),f),s), w.x), mix(H(wrapi(i+ivec2(0,1),f),s), H(wrapi(i+ivec2(1,1),f),s), w.x), w.y); }
float vn(vec2 u, int f, int s){ return vn2(u, ivec2(f), s); }
float fbm(vec2 u, int f, int o, int s){ float a = 0.5, r = 0.0, t = 0.0; for (int i = 0; i < 9; i++) { if (i >= o) break; r += a * vn(u, f, s + i); t += a; a *= 0.5; f *= 2; } return r / t; }
vec3 wor(vec2 u, int f, int s){ vec2 p = u * float(f); ivec2 i = ivec2(floor(p)); vec2 w = fract(p); float a = 9.0, b = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 c = wrapi(i + ivec2(x,y), ivec2(f)); vec2 o = vec2(x,y) + vec2(H(c,s), H(c,s+1)) * 0.86 + 0.07 - w; float d = dot(o,o); if (d < a) { b = a; a = d; id = H(c,s+2); } else if (d < b) b = d; }
  return vec3(sqrt(a), sqrt(b), id); }
vec2 rotI(vec2 u, int k){ return k == 0 ? u : k == 1 ? vec2(u.x + 2.0*u.y, -2.0*u.x + u.y) : k == 2 ? vec2(3.0*u.x + u.y, -u.x + 3.0*u.y) : k == 3 ? vec2(u.y, -u.x) : k == 4 ? vec2(u.x - u.y, u.x + u.y) : vec2(2.0*u.x - 3.0*u.y, 3.0*u.x + 2.0*u.y); }
/* fine straight scratches in several directions; still tiles */
float scratch(vec2 u, int s, int f, float th){ float r = 0.0; for (int k = 0; k < 6; k++) { vec2 q = rotI(u, k); q += 0.02 * vec2(vn(u, 3, s + 40 + k), vn(u, 3, s + 50 + k)); float l = vn2(q, ivec2(3 + k % 3, f - k * 13), s + k * 7); float seg = smoothstep(0.55, 0.75, vn2(q, ivec2(7, 31), s + 70 + k)); r = max(r, smoothstep(th, 1.0, l) * seg); } return r; }
float sat(float x){ return clamp(x, 0.0, 1.0); }
`;

/* each block fills: h (height 0..1), alb (linear colour), ro (roughness), me (metal), and uses uv in 0..1 */
const SURF = {
  concrete: `float big = fbm(uv, 3, 4, 1), mid = fbm(uv + 0.02 * vec2(vn(uv, 6, 9), vn(uv, 6, 10)), 14, 5, 5), fine = fbm(uv, 120, 3, 20);
    vec3 pit = wor(uv, 46, 30); float hole = smoothstep(0.13, 0.03, pit.x) * step(0.83, pit.z); vec3 pit2 = wor(uv, 130, 33); hole = max(hole, 0.6 * smoothstep(0.16, 0.05, pit2.x) * step(0.8, pit2.z));
    vec2 cw = uv + 0.045 * (vec2(fbm(uv, 7, 5, 60), fbm(uv, 7, 5, 66)) - 0.5); vec3 cr = wor(cw, 3, 71); float cm = smoothstep(0.46, 0.62, fbm(uv, 4, 3, 77)); float crack = smoothstep(0.016, 0.002, cr.y - cr.x) * cm;
    float sc = scratch(uv, 11, 420, 0.93);
    h = 0.62 + 0.10 * (mid - 0.5) + 0.05 * (fine - 0.5) - 0.42 * hole - 0.5 * crack - 0.02 * sc;
    float stain = smoothstep(0.48, 0.72, fbm(uv, 5, 5, 90)); float agg = smoothstep(0.32, 0.12, wor(uv, 95, 97).x) * step(0.55, wor(uv, 95, 97).z);
    alb = mix(vec3(0.30, 0.295, 0.285), vec3(0.42, 0.415, 0.40), big); alb *= 0.86 + 0.28 * mid; alb *= 0.94 + 0.12 * fine; alb = mix(alb, alb * vec3(0.62, 0.60, 0.58), stain * 0.55); alb = mix(alb, vec3(0.5, 0.49, 0.47), agg * 0.10); alb *= 1.0 - 0.72 * crack - 0.55 * hole; alb += 0.05 * sc;
    ro = 0.34 + 0.30 * smoothstep(0.35, 0.7, mid) + 0.18 * (big - 0.5) - 0.14 * stain + 0.3 * hole + 0.08 * sc; me = 0.0;`,
  steel: `float br = vn2(uv, ivec2(3, 700), 1) * 0.5 + vn2(uv, ivec2(7, 1300), 2) * 0.35 + vn2(uv, ivec2(18, 1700), 3) * 0.15; float sm = fbm(uv, 4, 5, 10); float sc = scratch(uv, 20, 520, 0.92); vec3 d = wor(uv + 0.02 * vn(uv, 9, 3), 5, 30); float dent = smoothstep(0.30, 0.0, d.x) * step(0.7, d.z);
    h = 0.6 + 0.045 * (br - 0.5) - 0.10 * dent - 0.10 * sc + 0.02 * sm; alb = mix(vec3(0.50, 0.495, 0.485), vec3(0.62, 0.61, 0.595), br * 0.6 + sm * 0.4); float grime = smoothstep(0.55, 0.8, fbm(uv, 6, 5, 44)); alb = mix(alb, vec3(0.20, 0.17, 0.14), grime * 0.45); alb += 0.10 * sc;
    ro = 0.27 + 0.16 * (sm - 0.3) + 0.12 * br + 0.30 * grime - 0.05 * sc; me = 1.0 - 0.35 * grime;`,
  tread: `vec2 g = uv * 14.0; ivec2 c = ivec2(floor(g)); vec2 q = fract(g) - 0.5; float a = ((c.x + c.y) % 2 == 0) ? 0.785398 : -0.785398; q = mat2(cos(a), -sin(a), sin(a), cos(a)) * q; float e = length(q * vec2(1.25, 4.6)); float bar = smoothstep(0.56, 0.36, e);
    float sm = fbm(uv, 5, 5, 10), sc = scratch(uv, 20, 460, 0.92), br = vn2(uv, ivec2(4, 800), 1);
    h = 0.30 + 0.50 * bar + 0.03 * (sm - 0.5) + 0.02 * br - 0.05 * sc; float grime = smoothstep(0.40, 0.75, fbm(uv, 6, 5, 44)) * (1.0 - 0.8 * bar); float rim = smoothstep(0.62, 0.54, e) * (1.0 - bar);
    alb = mix(vec3(0.34, 0.335, 0.33), vec3(0.62, 0.61, 0.59), bar * (0.6 + 0.4 * sm)); alb = mix(alb, vec3(0.10, 0.085, 0.07), grime * 0.6 + rim * 0.35); alb += 0.08 * sc; ro = mix(0.46, 0.24, bar) + 0.25 * grime; me = 1.0 - 0.5 * grime;`,
  brick: `vec2 g = uv * vec2(8.0, 20.0); float row = floor(g.y); g.x += mod(row, 2.0) * 0.5; ivec2 id = ivec2(int(mod(floor(g.x), 8.0)), int(row)); vec2 q = fract(g); vec2 ed = 0.018 * (vec2(fbm(uv, 40, 4, 3), fbm(uv, 40, 4, 8)) - 0.5) * 2.4; q += ed;
    vec2 dd = min(q, 1.0 - q) * vec2(0.25, 0.1) / 0.1; float edge = min(dd.x * 1.0, dd.y * 1.0); float mor = smoothstep(0.055, 0.105, edge); float tone = H(id, 5), tone2 = H(id, 6), fine = fbm(uv, 90, 4, 20), mid = fbm(uv, 16, 4, 14); vec3 pit = wor(uv, 90, 30); float hole = smoothstep(0.20, 0.05, pit.x) * step(0.78, pit.z);
    h = mix(0.22 + 0.10 * fine, 0.62 + 0.10 * (tone - 0.5) + 0.10 * (fine - 0.5) + 0.08 * (mid - 0.5) - 0.25 * hole, mor);
    vec3 b = mix(vec3(0.30, 0.105, 0.065), vec3(0.42, 0.17, 0.10), tone); b = mix(b, vec3(0.16, 0.085, 0.075), step(0.82, tone2)); b *= 0.75 + 0.5 * mid; b *= 0.85 + 0.3 * fine; b *= 1.0 - 0.4 * hole; vec3 m = vec3(0.36, 0.34, 0.31) * (0.7 + 0.5 * fine); alb = mix(m, b, mor); float soot = smoothstep(0.5, 0.8, fbm(uv, 4, 5, 60)); alb *= 1.0 - 0.45 * soot; ro = mix(0.95, 0.78 + 0.12 * fine, mor); me = 0.0;`,
  rubber: `float fine = fbm(uv, 160, 3, 1), mid = fbm(uv, 12, 5, 7); vec3 w = wor(uv, 170, 20); vec3 w2 = wor(uv, 60, 25); h = 0.5 + 0.25 * (0.6 - w.x) + 0.05 * mid; float fl = step(0.965, w2.z) * smoothstep(0.42, 0.30, w2.x); alb = vec3(0.045) * (0.7 + 0.7 * fine); alb = mix(alb, vec3(0.28, 0.29, 0.31), fl * 0.7); float dust = smoothstep(0.45, 0.8, mid); alb += vec3(0.035, 0.032, 0.028) * dust; ro = 0.72 + 0.16 * fine; me = 0.0;`,
  ice: `vec2 cw = uv + 0.05 * (vec2(fbm(uv, 6, 5, 60), fbm(uv, 6, 5, 66)) - 0.5); vec3 c = wor(cw, 4, 71), c2 = wor(cw * 1.0, 9, 75); float crack = smoothstep(0.045, 0.0, c.y - c.x) + 0.5 * smoothstep(0.05, 0.0, c2.y - c2.x) * smoothstep(0.4, 0.6, vn(uv, 5, 80)); float frost = smoothstep(0.42, 0.75, fbm(uv, 7, 6, 30)), fine = fbm(uv, 90, 4, 3), lump = fbm(uv, 5, 4, 14); vec3 bub = wor(uv, 40, 90); float bb = smoothstep(0.18, 0.08, bub.x) * step(0.75, bub.z);
    h = 0.5 + 0.30 * (lump - 0.5) + 0.05 * frost * fine + 0.03 * crack; alb = mix(vec3(0.16, 0.38, 0.50), vec3(0.30, 0.55, 0.66), lump); alb = mix(alb, vec3(0.72, 0.86, 0.93), clamp(frost * 0.45 + crack * 0.8 + bb * 0.35, 0.0, 1.0)); ro = 0.07 + 0.42 * frost + 0.15 * crack; me = 0.0;`,
  wood: `vec2 g = uv * vec2(1.0, 6.0); int id = int(floor(g.y)); vec2 q = vec2(uv.x, fract(g.y)); float off = H(ivec2(id, 3), 2); vec2 gu = vec2(uv.x + off, uv.y); float wob = fbm(vec2(gu.x, gu.y), 4, 4, 12 + id); float rings = sin((q.y * 9.0 + wob * 14.0 + off * 30.0)); float grain = vn2(uv, ivec2(6, 420), 3) * 0.6 + vn2(uv, ivec2(20, 900), 4) * 0.4; vec3 kn = wor(gu, 3, 40); float knot = smoothstep(0.16, 0.05, kn.x * 1.6) * step(0.62, kn.z);
    float gap = smoothstep(0.0, 0.035, min(q.y, 1.0 - q.y)); h = 0.15 + gap * (0.5 + 0.05 * rings + 0.12 * (grain - 0.5) - 0.1 * knot); alb = mix(vec3(0.30, 0.185, 0.095), vec3(0.50, 0.345, 0.19), 0.5 + 0.28 * rings + 0.5 * (grain - 0.5)); alb *= 0.8 + 0.4 * off; alb = mix(alb, vec3(0.13, 0.07, 0.035), knot * 0.8); alb *= mix(0.18, 1.0, gap); float dirt = smoothstep(0.5, 0.8, fbm(uv, 5, 5, 80)); alb *= 1.0 - 0.45 * dirt; ro = 0.66 + 0.2 * grain; me = 0.0;`,
  /* packed masks for paint wear: colour.r blotches, colour.g chips, colour.b fine speckle, height scratches */
  grunge: `float bl = fbm(uv, 4, 6, 1); float n = fbm(uv, 18, 6, 30), n2 = fbm(uv, 60, 4, 40); float sc = scratch(uv, 60, 300, 0.92); h = 0.5 - 0.35 * sc; alb = vec3(bl, clamp(n * 0.65 + n2 * 0.35, 0.0, 1.0), fbm(uv, 170, 3, 50)); alb *= alb; ro = sc; me = 0.0; `
};

const VS = /* glsl */`out vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const FS = body => NOISE + /* glsl */`
in vec2 vUv; layout(location=0) out vec4 oA; layout(location=1) out vec4 oN; uniform float uTexel, uBump;
void surf(vec2 uv, out float h, out vec3 alb, out float ro, out float me){ ${body} }
void main(){ float h, hx, hy, ro, me, t1, t2; vec3 a, b; surf(vUv, h, a, ro, me); surf(vUv + vec2(uTexel, 0.0), hx, b, t1, t2); surf(vUv + vec2(0.0, uTexel), hy, b, t1, t2);
  vec2 n = clamp(vec2(h - hx, h - hy) * uBump, -1.0, 1.0); oA = vec4(sqrt(clamp(a, 0.0, 1.0)), clamp(h, 0.0, 1.0)); oN = vec4(n * 0.5 + 0.5, clamp(ro, 0.03, 1.0), clamp(me, 0.0, 1.0)); }`;

/* physical size of one repeat in metres, and relief depth in metres */
const META = { concrete: [3.2, 0.012], steel: [1.7, 0.006], tread: [1.5, 0.014], brick: [2.0, 0.020], rubber: [1.0, 0.005], ice: [2.2, 0.030], wood: [1.1, 0.012], grunge: [1.0, 0.002] };

export const SETS = {};
let quad, cam, scn, job;
function begin(renderer, name, size) {
  if (!quad) { quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; scn = new THREE.Scene(); scn.add(quad); cam = new THREE.Camera(); }
  const [scale, depth] = META[name], rt = new THREE.WebGLRenderTarget(size, size, { count: 2, depthBuffer: false, type: THREE.UnsignedByteType, format: THREE.RGBAFormat, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: Math.min(16, renderer.capabilities.getMaxAnisotropy()) });
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS(SURF[name]), uniforms: { uTexel: { value: 1 / size }, uBump: { value: depth / (scale / size) } }, depthTest: false, depthWrite: false }); return { name, size, scale, rt, m, y: 0 };
}
function strip(renderer, j, rows) { j.rt.scissorTest = true; j.rt.scissor.set(0, j.y, j.size, rows); quad.material = j.m; const prev = renderer.getRenderTarget(); renderer.setRenderTarget(j.rt); renderer.render(scn, cam); renderer.setRenderTarget(prev); j.y += rows; }
function done(j) { const old = SETS[j.name]; j.rt.scissorTest = false; j.m.dispose(); SETS[j.name] = { size: j.size, scale: j.scale, a: j.rt.textures[0], n: j.rt.textures[1], rt: j.rt }; if (old) { freeSet(old); for (const f of users) f(j.name); } return SETS[j.name]; }
export function bakeSurface(renderer, name, size) { if (SETS[name] && SETS[name].size === size) return SETS[name]; const j = begin(renderer, name, size); strip(renderer, j, size); return done(j); }
/* the sharp versions are drawn a strip per frame, so nothing stutters; returns true when the surface is ready */
export function bakeStep(renderer, name, size) { if (SETS[name] && SETS[name].size === size) return true; if (!job || job.name !== name || job.size !== size) { if (job) { job.rt.dispose(); job.m.dispose(); } job = begin(renderer, name, size); } strip(renderer, job, size / (size > 1024 ? 16 : 8)); if (job.y >= size) { done(job); job = null; return true; } return false; }
const users = new Set();
export function putSet(n, set) { const old = SETS[n]; SETS[n] = set; if (old) { freeSet(old); for (const f of users) f(n); } }
export function dropSet(n) { const s = SETS[n]; if (s && s.rt) { s.rt.dispose(); s.rt = null; s.size = 0; } }
function freeSet(s) { if (s.rt) s.rt.dispose(); else if (s.a) { s.a.dispose(); s.n.dispose(); } }

/* what the weather and the lamps of a place do to every surface in it, shared by the floor, the walls and the robots */
const flat = c => { const t = new THREE.DataTexture(new Uint8Array(c), 1, 1); t.needsUpdate = true; return t; };
export const AIR = { uTopC: { value: new THREE.Color(1, 1, 1) }, uTopK: { value: new THREE.Vector4(0, .9, .5, .5) }, uRain: { value: 0 }, uLampT: { value: flat([0, 0, 0, 255]) }, uLampK: { value: 0 }, uLampR: { value: new THREE.Vector4(1 / 40, 1 / 26, 0.5, 0.5) }, uLampH: { value: 0 }, uDustC: { value: new THREE.Color('#6b6256') }, uLit: { value: 0 }, uClock: { value: 0 } };
export const AIR_GLSL = /* glsl */`uniform vec3 uTopC, uDustC; uniform vec4 uTopK; uniform float uRain, uLampK, uLampH, uLit, uClock; uniform vec4 uLampR; uniform sampler2D uLampT;
/* snow, dust or moss that settles on whatever faces up: amount, roughness, patchiness, how level it must be */
float topK(vec3 n, float ns){ return uTopK.x <= 0.0 ? 0.0 : clamp(smoothstep(uTopK.w, uTopK.w + 0.35, n.y) * smoothstep(1.0 - uTopK.x, 1.0 - uTopK.x + max(0.02, uTopK.z), ns + 0.25), 0.0, 1.0); }
vec3 lampF(vec3 p, vec3 n){ if (uLampK <= 0.0) return vec3(0.0); vec4 t = texture2D(uLampT, p.xz * uLampR.xy + uLampR.zw); return t.rgb * uLampK * (0.45 + 0.55 * max(n.y, 0.0)) * exp(-max(p.y - t.a * uLampH - 1.2, 0.0) * 0.35); }
`;


/* ---------- shared GLSL for sampling a surface on any shape, projected from three sides ---------- */
export const TRI = /* glsl */`
struct Srf { vec3 alb; float h; vec3 n; float ro; float me; };
Srf triS(sampler2D A, sampler2D N, vec3 p, vec3 n, float sc){
  vec3 w = pow(abs(n), vec3(5.0)); w /= (w.x + w.y + w.z); vec3 s = sign(n); vec2 ux = p.zy / sc, uy = p.xz / sc, uz = p.xy / sc; ux.x *= s.x; uz.x *= -s.z;
  vec4 a = texture2D(A, ux) * w.x + texture2D(A, uy) * w.y + texture2D(A, uz) * w.z; vec4 nx = texture2D(N, ux), ny = texture2D(N, uy), nz = texture2D(N, uz);
  vec2 tx = nx.xy * 2.0 - 1.0, ty = ny.xy * 2.0 - 1.0, tz = nz.xy * 2.0 - 1.0;
  vec3 r = normalize(vec3(0.0, tx.y, tx.x * s.x) * w.x + vec3(ty.x, 0.0, ty.y) * w.y + vec3(-tz.x * s.z, tz.y, 0.0) * w.z + n);
  Srf o; o.alb = a.rgb * a.rgb; o.h = a.a; o.n = r; o.ro = nx.z * w.x + ny.z * w.y + nz.z * w.z; o.me = nx.w * w.x + ny.w * w.y + nz.w * w.z; return o; }
`;

/** patch a standard/physical material: o = { uniforms, vHead, vBody, fHead, fSurf, fEnd, key } */
export function patch(mat, o) {
  mat.userData.u = o.uniforms || {};
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, mat.userData.u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + (o.vHead || '')).replace('#include <project_vertex>', (o.vBody || '') + '\n#include <project_vertex>');
    let f = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + (o.fHead || ''));
    f = f.replace('#include <map_fragment>', (o.fSurf || ''));
    if (o.fSurf) f = f.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = sRo;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = sMe;').replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(sNw, 0.0)).xyz); if (!gl_FrontFacing) normal = -normal;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += sEm;');
    if (o.ownColor) f = f.replace('#include <color_fragment>', ''); if (o.coat) f = f.replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat *= sCc;');
    if (o.ao) f = f.replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= sAo; reflectedLight.indirectSpecular *= mix(1.0, sAo, 0.7)' + (o.aoX ? ' * (' + o.aoX + ')' : '') + ';');
    if (o.fEnd) f = f.replace('#include <opaque_fragment>', o.fEnd + '\n#include <opaque_fragment>');
    sh.fragmentShader = f; mat.userData.shader = sh;
  };
  mat.customProgramCacheKey = () => o.key; return mat;
}

/** world-projected surface material for walls and props. o: { set, tint, scale, metal, rough, wear, key } */
export function surfMat(set, o = {}) {
  const S = SETS[set], G = SETS.grunge;
  const u = Object.assign({ uA: { value: S.a }, uN: { value: S.n }, uG: { value: G.a }, uSc: { value: S.scale * (o.scale || 1) }, uTint: { value: new THREE.Color(o.tint || '#ffffff') }, uTintK: { value: o.tintK === undefined ? 0 : o.tintK }, uRoK: { value: o.rough || 1 }, uPaint: { value: o.paint || 0 }, uWear: { value: o.wear === undefined ? 0.5 : o.wear }, uGlow: { value: new THREE.Color(o.glow || '#000000') }, uDirt: { value: o.dirt === undefined ? 0.5 : o.dirt }, uBr: { value: o.bright || 1 } }, AIR);
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, clearcoat: o.coat || 0, clearcoatRoughness: 0.2, envMapIntensity: o.env || 1, side: o.side || THREE.FrontSide });
  const f = n => { if (n === set) { u.uA.value = SETS[n].a; u.uN.value = SETS[n].n; } if (n === 'grunge') u.uG.value = SETS[n].a; }; users.add(f); m.addEventListener('dispose', () => users.delete(f));
  return patch(m, {
    uniforms: u, key: 'surf2' + (o.coat ? 'c' : ''), ownColor: 1, coat: !!o.coat, ao: true,
    vHead: 'attribute vec4 aP; attribute vec4 aT; varying vec4 vAP, vT; varying vec3 vWp, vWn;',
    vBody: 'vAP = aP; vT = aT; if (aT.r + aT.g + aT.b <= 0.0) vT = vec4(1.0, 1.0, 1.0, 0.0); vec4 wpT = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n wpT = instanceMatrix * wpT;\n#endif\n vWp = (modelMatrix * wpT).xyz; vec3 wnT = objectNormal;\n#ifdef USE_INSTANCING\n wnT = mat3(instanceMatrix) * wnT;\n#ifdef USE_INSTANCING_COLOR\n vT.rgb *= instanceColor;\n#endif\n#endif\n vWn = normalize(mat3(modelMatrix) * wnT);',
    fHead: 'varying vec4 vAP, vT; varying vec3 vWp, vWn; uniform sampler2D uA, uN, uG; uniform float uSc, uTintK, uRoK, uPaint, uWear, uDirt, uBr; uniform vec3 uTint, uGlow;\n' + TRI + AIR_GLSL + `float h1(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`,
    /* aP: x edge wear, y paint slot (0 bare, 1 painted, 2 hazard stripe, 3 dark trim, 4 painted in its own colour, 5 a wall with windows, 6 red and white bands), z occlusion, w glow; aT: own tint, and a number that gives each block its own patch of the photograph */
    fSurf: `vec3 gn = normalize(vWn) * (gl_FrontFacing ? 1.0 : -1.0); Srf s = triS(uA, uN, vWp + vT.a * vec3(7.31, 3.17, 5.93), gn, uSc); vec4 g = texture2D(uG, (abs(gn.y) > 0.6 ? vWp.xz : vec2(vWp.x + vWp.z, vWp.y)) * 0.55); g.rgb = sqrt(g.rgb); g.rgb *= g.rgb; g.g = sqrt(texture2D(uG, (abs(gn.y) > 0.6 ? vWp.xz : vec2(vWp.x + vWp.z, vWp.y)) * 1.3).g); float g0 = sqrt(texture2D(uG, (abs(gn.y) > 0.6 ? vWp.xz : vec2(vWp.x + vWp.z, vWp.y)) * 0.13).r);
      vec3 tn = vT.rgb; float slot = floor(vAP.y + 0.5); if (slot > 3.5 && slot < 4.5) tn = vec3(1.0);
      vec3 col = mix(s.alb, s.alb * uTint * 2.2, uTintK) * tn * uBr; col *= 1.0 + 0.36 * (fract(vT.a * 13.73) - 0.5) * step(0.001, vT.a); col *= 0.80 + 0.40 * g0; float sRo = clamp(s.ro * uRoK, 0.04, 1.0), sMe = s.me; vec3 sNw = s.n; float sAo = mix(1.0, vAP.z, 0.9), sCc = 1.0; vec3 sEm = uGlow * vAP.w; float edgeW = vAP.x;
      if (slot < 0.5) { col *= 1.0 + 0.30 * edgeW * smoothstep(0.35, 0.65, g.g); }
      else if (slot < 4.5 || slot > 5.5) { vec3 pc = slot > 3.5 ? vT.rgb : uTint; if (slot > 5.5) pc = mix(vec3(0.50, 0.022, 0.018), vec3(0.60, 0.59, 0.56), step(0.5, fract((abs(gn.x) > 0.6 ? vWp.z : vWp.x) * 0.667))); else if (slot > 2.5 && slot < 3.5) pc = vec3(0.018, 0.019, 0.022); else if (slot > 1.5 && slot < 2.5) { float d = (abs(gn.y) > 0.6 ? vWp.x + vWp.z : (vWp.x + vWp.z) + vWp.y) * 3.1; float st = smoothstep(0.47, 0.5, abs(fract(d) - 0.5) * 2.0 * 0.5 + 0.25); pc = mix(vec3(0.62, 0.36, 0.015), vec3(0.016), st); }
        float th = 0.335 + 0.24 * uWear * vAP.x + 0.07 * uWear * smoothstep(0.4, 0.75, g.r); float chip = smoothstep(0.012, -0.012, g.g - th), ring = smoothstep(0.05, 0.0, g.g - th) * (1.0 - chip); vec4 sg = texture2D(uG, (abs(gn.y) > 0.6 ? vWp.zx : vec2(vWp.y, vWp.x - vWp.z)) * 0.42 + 0.31); float scf = smoothstep(0.42, 0.30, sg.a) * (1.0 - chip);
        pc *= 0.70 + 0.55 * g.r; pc = mix(pc, vec3(dot(pc, vec3(0.33))) * 1.2 + 0.02, 0.26 * smoothstep(0.3, 0.7, g0)); pc = mix(pc, vec3(0.13, 0.055, 0.025), ring * 0.55); pc = mix(pc, pc * 1.5 + 0.06, scf * 0.6); float run = smoothstep(0.52, 0.72, sqrt(texture2D(uG, vec2((vWp.x + vWp.z) * 0.9, vWp.y * 0.06)).r)) * step(abs(gn.y), 0.5); pc = mix(pc, pc * vec3(0.52, 0.40, 0.30), run * 0.75); col = mix(pc, s.alb * 0.8, chip); sRo = mix(0.34 + 0.38 * g.r + 0.2 * scf, max(0.38, s.ro), chip); sMe = mix(0.0, max(0.4, s.me), chip); sNw = normalize(mix(mix(normalize(vWn), s.n, 0.35), s.n, chip * 0.8)); sCc = 1.0 - chip; }
      else if (abs(gn.y) < 0.4) { /* windows */ float hx = abs(gn.x) > 0.6 ? vWp.z : vWp.x; vec2 cs = vec2(2.3, 3.1), wp = vec2(hx, vWp.y - 0.55 + 400.0 * 0.0) / cs, id = floor(wp), q = (fract(wp) - 0.5) * cs; vec2 hf = vec2(0.58, 0.92); vec2 a = abs(q) - hf; float ins = max(a.x, a.y); float fw = max(fwidth(q.x), 0.004); float w = smoothstep(fw, -fw, ins), fr = smoothstep(fw, -fw, abs(ins + 0.05) - 0.05); fr = max(fr, w * smoothstep(fw, -fw, min(abs(q.x), abs(q.y - 0.22)) - 0.026)); float glass = w * (1.0 - fr); float sill = smoothstep(fw, -fw, max(abs(q.x) - 0.70, abs(q.y + hf.y + 0.06) - 0.07)); float rev = smoothstep(0.16, 0.0, ins) * (1.0 - w);
        col = mix(col, vec3(0.40, 0.385, 0.35) * (0.7 + 0.5 * g.r), sill); col *= 1.0 - 0.35 * rev; col = mix(col, vec3(0.30, 0.29, 0.27) * (0.6 + 0.6 * g.r), fr); float r1 = h1(id + floor(vT.a * 91.0)); vec3 room = mix(vec3(0.016, 0.020, 0.024), vec3(0.12, 0.11, 0.095), step(0.62, h1(id + 3.7)) * step(q.y, 0.92 - 1.5 * h1(id + 5.1))); col = mix(col, room, glass); sRo = mix(sRo, mix(0.6, 0.05, glass), max(fr, glass)); sMe *= 1.0 - max(fr, glass); sNw = normalize(mix(sNw, gn + 0.012 * vec3(h1(id) - 0.5, h1(id + 1.0) - 0.5, h1(id + 2.0) - 0.5), max(glass, fr))); sEm += glass * step(r1, uLit) * mix(vec3(1.0, 0.55, 0.22), vec3(0.75, 0.85, 1.0), step(0.8, h1(id + 9.1))) * (0.5 + 0.9 * h1(id + 4.2)) * (0.55 + 0.45 * smoothstep(-0.9, 0.9, q.y)); sCc = 0.0; }
      float dirt = uDirt * (smoothstep(0.40, 0.0, vWp.y) * 0.7 + 0.35 * smoothstep(0.35, 0.75, g.r)); col = mix(col, uDustC * 0.55, dirt * 0.55); sRo = mix(sRo, 0.88, dirt * 0.6); sMe *= 1.0 - dirt * 0.6; sCc *= 1.0 - dirt;
      float wt = uRain * (0.45 + 0.55 * smoothstep(0.2, 0.6, g0 + 0.3 * max(gn.y, 0.0))); col *= 1.0 - 0.42 * wt * (1.0 - sMe); sRo = mix(sRo, sRo * 0.30 + 0.03, wt);
      float tk = topK(normalize(mix(gn, sNw, 0.4)), mix(g0, g.g, 0.35)); tk = max(tk, uTopK.x * 0.8 * smoothstep(0.16 + 0.12 * g.r, 0.0, vWp.y) * step(0.001, uTopK.x)); col = mix(col, uTopC * (0.78 + 0.4 * g.g), tk); sRo = mix(sRo, uTopK.y, tk); sMe *= 1.0 - tk; sCc *= 1.0 - tk; sNw = normalize(mix(sNw, gn, tk * 0.6));
      sEm += col * (1.0 - sMe * 0.6) * lampF(vWp, gn) * sAo; diffuseColor.rgb = col;`
  });
}
export function onRebake(f) { users.add(f); return () => users.delete(f); }
