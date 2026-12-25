/* ==========================================================================
   DOINGTIME 4K - LIGHT
   Every map is lit by light that was traced ahead of time and stored in small
   3D grids: one for the lamps, one for daylight, one for what is left on at
   night. Walls, floors, objects and people all read the same grids, so a
   person walks into the light the room really has.
   Produced by Jack Orville Rose Jr
   ========================================================================== */
const C4 = s => new THREE.Color(s), V3 = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0);
const LT = {
  u: null, now: null, vol: {},
  init() {
    if (this.u) return this.u; const d3 = () => { const t = new THREE.Data3DTexture(new Uint8Array([128, 128, 128, 90]), 1, 1, 1); t.needsUpdate = true; return t; }, d2 = v => { const t = new THREE.DataTexture(new Uint8Array(v), 1, 1); t.needsUpdate = true; return t; };
    this.none = d3(); this.black = d2([0, 0, 0, 255]); this.white = d2([255, 255, 255, 255]); const V4 = () => new THREE.Vector4(0, 0, 0, 1), arr = f => Array.from({ length: 8 }, f);
    this.cube0 = new THREE.WebGLCubeRenderTarget(4, { type: THREE.HalfFloatType });
    return (this.u = {
      gL: { value: this.none }, gD: { value: this.none }, gN: { value: this.none }, gO: { value: V3() }, gI: { value: V3(1, 1, 1) }, gS: { value: V3(1, 1, 1) }, gM: { value: V3(1, 1, 1) }, kL: { value: C4('#fff') }, kD: { value: C4('#000') }, kN: { value: C4('#000') }, kA: { value: V3(.02, .02, .02) },
      mode: { value: 0 }, rxN: { value: 0 }, rxP: { value: arr(V4) }, rxD: { value: arr(V4) }, rxC: { value: arr(() => V3()) }, sB: { value: this.white }, sBm: { value: [new THREE.Matrix4(), new THREE.Matrix4()] }, sBn: { value: 0 },
      topM: { value: this.white }, topV: { value: new THREE.Matrix4() }, topK: { value: new THREE.Vector4(0, 1 / 2048, 600, 0) }, sunD: { value: V3(0, 1, 0) }, sunC: { value: C4('#000') },
      envT: { value: this.cube0.texture }, envP: { value: V3() }, envA: { value: V3(-1e4, -1e4, -1e4) }, envB: { value: V3(1e4, 1e4, 1e4) }, envK: { value: 1 }, envE: { value: 1 },
      fogC: { value: C4('#000') }, fogK: { value: 0 }, tmK: { value: 0 }, eye: { value: V3() }, tm: { value: 0 }, nz: { value: this.white }, lvl: { value: 0 }
    });
  },
  glsl: `
precision highp sampler3D; precision highp sampler2DArray; precision highp samplerCube;
uniform sampler3D gL, gD, gN; uniform vec3 gO, gI, gS, gM, kL, kD, kN, kA; uniform float mode;
uniform int rxN; uniform vec4 rxP[8]; uniform vec4 rxD[8]; uniform vec3 rxC[8]; uniform highp sampler2D sB; uniform mat4 sBm[2]; uniform int sBn;
uniform highp sampler2D topM; uniform mat4 topV; uniform vec4 topK; uniform vec3 sunD, sunC;
uniform samplerCube envT; uniform vec3 envP, envA, envB; uniform float envK, envE; uniform vec3 fogC, eye; uniform float fogK, tm, lvl, tmK; uniform sampler2D nz;
vec3 pk(vec3 c){ c = max(c, vec3(0.)); return c / (1. + tmK * max(c.r, max(c.g, c.b))); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
vec2 vog(int i, int n, float r){ float a = float(i) * 2.399963 + r; return vec2(cos(a), sin(a)) * sqrt((float(i) + .5) / float(n)); }
// light arriving from every side, kept as an average and a direction
float shI(vec4 t, vec3 n, float M, inout vec4 dom){ float R0 = t.a * t.a * M; vec3 r = t.rgb * 2. - 1.; float l = clamp(length(r), 1e-4, .985); float q = .5 * (1. + dot(n, r) / l), p = 1. + 2. * l, a = (1. - l) / (1. + l); dom.xyz += r * R0; dom.w += R0; return R0 * (a + (1. - a) * (p + 1.) * pow(max(q, 0.), p)); }
vec3 irr(vec3 w, vec3 n, vec3 g, out vec4 dom){
  dom = vec4(0., 0., 0., 1e-5);
  if (mode > .5) { vec3 e = mix(vec3(.10, .09, .085), vec3(.40, .42, .46), n.y * .5 + .5); float k = max(dot(n, normalize(vec3(.62, .55, .56))), 0.), b = max(dot(n, normalize(vec3(-.75, .35, -.55))), 0.); dom = vec4(.62, .55, .56, 1.) * .8; return e * .75 + vec3(1.25, 1.12, .98) * k + vec3(.34, .44, .62) * b; }
  vec3 u = clamp((w + g * 7.5 - gO) * gI, .5 / gS, 1. - .5 / gS);
  return kL * shI(texture(gL, u), n, gM.x, dom) + kD * shI(texture(gD, u), n, gM.y, dom) + kN * shI(texture(gN, u), n, gM.z, dom) + kA * (.65 + .35 * n.y);
}
float topS(vec3 w, vec3 n, float px){ // the shadow of whatever stands between you and the light overhead, softer the higher it is
  if (topK.x <= 0.) return 1.; vec3 q = (topV * vec4(w + n * (topK.w > .5 ? .55 : .9), 1.)).xyz * .5 + .5; if (q.x < .01 || q.x > .99 || q.y < .01 || q.y > .99 || q.z > .999) return 1.; float r = ign(gl_FragCoord.xy) * 6.283, b = 0., c = 0.; float wd = topK.w > .5 ? .0022 : .016;
  for (int i = 0; i < 8; i++) { float d = textureLod(topM, q.xy + vog(i, 8, r) * wd, 0.).r; if (d < q.z - .0006) { b += d; c += 1.; } } if (c < .5) return 1.; b /= c; float pn = topK.w > .5 ? clamp((q.z - b) * topK.z * .00006, topK.y * 1.1, .006) : clamp((q.z - b) * topK.z * .00036, topK.y * 1.5, .022), s = 0.;
  for (int i = 0; i < 14; i++) s += step(q.z - .0006, textureLod(topM, q.xy + vog(i, 14, r + 1.7) * pn, 0.).r); s /= 14.; vec2 e = smoothstep(vec2(0.), vec2(.08), q.xy) * smoothstep(vec2(0.), vec2(.08), 1. - q.xy); return mix(1., s, e.x * e.y); }
vec3 beamsAt(vec3 w, vec3 n, out vec3 sp, vec3 V, float a2){ vec3 o = vec3(0.); sp = vec3(0.);
  for (int i = 0; i < 8; i++) { if (i >= rxN) break; vec3 d = w - rxP[i].xyz; float L = length(d); d /= max(L, .001); float c = dot(d, rxD[i].xyz), a = smoothstep(rxD[i].w, mix(rxD[i].w, 1., .4), c); if (a <= 0.) continue; float t = L / rxP[i].w, f = clamp(1. - t * t * t * t, 0., 1.); f = f * f / (1. + 26. * t * t) * 10.; a *= .55 + .75 * smoothstep(mix(rxD[i].w, 1., .55), 1., c);
    if (i < sBn) { vec4 s = sBm[i] * vec4(w + n * .5, 1.); vec3 q = s.xyz / s.w * .5 + .5; if (q.z < 1. && s.w > 0.) { float v = 0., r = ign(gl_FragCoord.xy) * 6.283; for (int k = 0; k < 6; k++) { vec2 z = clamp(q.xy + vog(k, 6, r) * .006, .002, .998); v += step(q.z - .00025, textureLod(sB, vec2((z.x + float(i)) * .5, z.y), 0.).r); } a *= v / 6.; } }
    float nl = max(dot(-d, n), 0.); vec3 H = normalize(V - d); float nh = max(dot(n, H), 0.), D = a2 / max(3.14159 * pow(nh * nh * (a2 - 1.) + 1., 2.), 1e-5); o += rxC[i] * a * f * nl; sp += rxC[i] * a * f * nl * D * .25; }
  return o; }
vec3 envAt(vec3 w, vec3 R, float rough){ vec3 a = (envB - w) / R, b = (envA - w) / R, m = max(a, b); float t = max(min(m.x, min(m.y, m.z)), 0.); vec3 d = mode > .5 ? R : w + R * t - envP; return textureLod(envT, vec3(-d.x, d.yz), rough * (1.7 - .7 * rough) * 6.5).rgb; }
vec2 brdfA(float r, float nv){ vec4 c = r * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float a = min(c.x * c.x, exp2(-9.28 * nv)) * c.x + c.y; return vec2(-1.04, 1.04) * a + c.zw; }
vec3 agx(vec3 c){ // a film response: bright colours pale toward white instead of clipping
  c = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104) * max(c, vec3(0.)); c = clamp((log2(max(c, vec3(1e-10))) + 12.47393) / 16.5, 0., 1.); vec3 x2 = c * c, x4 = x2 * x2;
  c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + .4298 * x2 + .1191 * c - .00232; float l = dot(c, vec3(.2126, .7152, .0722)); c = pow(max(c, vec3(0.)), vec3(1.30)); c = l + 1.20 * (c - l);
  c = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116) * c; return clamp(c, 0., 1.); }
vec3 hazeOn(vec3 c, vec3 w){ float d = length(w - eye); return pk(mix(fogC, c, exp(-d * fogK))); }
`,
  /* light grids: header, then three layers of rgba bytes */
  async load(k) {
    if (this.vol[k]) return this.vol[k]; const q = this.vol[k] = { k, ok: false }; q.wait = (async () => {
      const buf = await Real.bin('light_' + k + '.bin'), n = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), o = 4 + n, [X, Y, Z] = h.n, sz = X * Y * Z * 4; q.h = h; q.raw = [0, 1, 2].map(i => new Uint8Array(buf, o + i * sz, sz)); q.t = q.raw.map(a => { const t = new THREE.Data3DTexture(a, X, Y, Z); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.ClampToEdgeWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return t; });
      if (h.floor) { q.f = await Promise.all(h.floor.map(async f => { const im = await Real.pic(f.n), t = new THREE.Texture(im); t.flipY = false; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true; return { t, f }; })); } q.ok = true; return q;
    })(); return q.wait.then(() => q);
  },
  use(q, dy) { dy = dy || 0; if (this.now === q && this.dy === dy) return; this.now = q; this.dy = dy; const u = this.u, h = q && q.h; if (!h) { u.gL.value = u.gD.value = u.gN.value = this.none; return; } u.gL.value = q.t[0]; u.gD.value = q.t[1]; u.gN.value = q.t[2]; u.gO.value.set(h.o[0] - h.d[0] / 2, h.o[1] - h.d[1] / 2 + dy, h.o[2] - h.d[2] / 2); u.gS.value.set(...h.n); u.gI.value.set(1 / (h.n[0] * h.d[0]), 1 / (h.n[1] * h.d[1]), 1 / (h.n[2] * h.d[2])); u.gM.value.set(...h.m); },
  /* how bright it is at a point, for the camera's exposure */
  at(x, y, z) { y -= num(this.dy); const q = this.now, h = q && q.h; if (!h) return [1, 0, 0]; const c = (v, i) => clamp(Math.round((v - h.o[i]) / h.d[i]), 0, h.n[i] - 1), p = ((c(z, 2) * h.n[1] + c(y, 1)) * h.n[0] + c(x, 0)) * 4 + 3; return q.raw.map((r, i) => (r[p] / 255) ** 2 * h.m[i]); }
};
/* files: everything the picture is made of, fetched once and counted for the loading bar */
const Real = {
  base: 'gfx/', got: 0, want: 0, bad: 0,
  async get(n) { this.want++; for (let k = 0; ; k++) { try { const r = await fetch(this.base + n); if (!r.ok) throw new Error(n + ' ' + r.status); const b = await r.arrayBuffer(); this.got++; return b; } catch (e) { if (k > 2) { this.bad++; throw e; } await new Promise(q => setTimeout(q, 500 * (k + 1))); } } },
  async bin(n) { const b = await this.get(n); return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); },
  async pic(n) { const b = await this.get(n); return createImageBitmap(new Blob([b], { type: 'image/webp' }), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); },
  /* a pack is a list of pictures in one file */
  async pack(n) { const b = await this.get(n), k = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, k))), o = 4 + k, out = {}; await Promise.all(h.map(async ([id, at, len]) => { out[id] = await createImageBitmap(new Blob([new Uint8Array(b, o + at, len)], { type: 'image/webp' }), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); })); return out; },
  /* pictures of one size stacked into one texture. f(rgba, i) may touch the pixels first */
  stack(list, S, srgb, f) {
    const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d', { willReadFrequently: true }), d = new Uint8Array(S * S * 4 * list.length); x.imageSmoothingQuality = 'high';
    list.forEach((im, i) => { if (!im) return; x.globalCompositeOperation = 'copy'; x.drawImage(im, 0, 0, S, S); const p = x.getImageData(0, 0, S, S).data; if (f) f(p, i, x, S); d.set(p, S * S * 4 * i); if (im.close) im.close(); });
    const t = new THREE.DataArrayTexture(d, S, S, list.length); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.unpackAlignment = 4; t.needsUpdate = true; t.onUpdate = () => { if (t.image) t.image.data = null; t.onUpdate = null; }; t.keep = d; return t;
  }
};
