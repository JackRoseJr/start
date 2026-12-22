/* ==========================================================================
   THE BIG HOUSE - the renderer for every view that stands inside the jail.
   Light is baked per tier from the real lamps, with walls that block it. The
   cell block goes all the way up: galleries, railings, a roof and a skylight.
   Then ambient shade, bloom, a filmic grade and a camera that stays out of the
   walls.        Produced by Jack Orville Rose Jr
   ========================================================================== */
const RX = {
  SH: 70, tex: null, cones: [], shake: 0, dist: null, envs: {},
  u: { rxLamp: { value: null }, rxK: { value: null }, rxOpen: { value: 0 }, rxN: { value: 0 }, rxP: { value: [] }, rxD: { value: [] }, rxC: { value: [] }, rxAmb: { value: null } },
  boot() {
    if (this.up) return; this.up = true; const V = () => new THREE.Vector4(0, 0, 0, 1), u = this.u; u.rxK.value = new THREE.Color(0, 0, 0); u.rxAmb.value = new THREE.Color(0, 0, 0);
    for (let i = 0; i < 8; i++) { u.rxP.value.push(V()); u.rxD.value.push(V()); u.rxC.value.push(new THREE.Vector3()); }
    const b = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); b.needsUpdate = true; u.rxLamp.value = b;
    for (const k of ['paint', 'metal']) this.patch(R3.mat[k]);
    const seen = new Set(); for (const k in R3.crowd.p) { const m = R3.crowd.p[k].material; if (!seen.has(m)) { seen.add(m); this.patch(m); } }
    R3.sc.fog = new THREE.FogExp2('#8d97a4', 0); this.posts();
  },
  /* every lit surface also reads the baked lamps and up to eight moving beams */
  patch(m) {
    if (!m || !m.isMeshStandardMaterial || m.userData.rx) return m; m.userData.rx = 1; m.onBeforeCompile = RX.hook; m.needsUpdate = true; return m;
  },
  hook(s) {
    Object.assign(s.uniforms, RX.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRx;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvec4 rxw = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\nrxw = instanceMatrix * rxw;\n#endif\nvRx = (modelMatrix * rxw).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRx;\nuniform sampler2D rxLamp; uniform vec3 rxK, rxAmb; uniform float rxOpen; uniform int rxN; uniform vec4 rxP[8]; uniform vec4 rxD[8]; uniform vec3 rxC[8];')
      .replace('#include <aomap_fragment>', `{
        vec3 wn = inverseTransformDirection(normal, viewMatrix); float lv = rxOpen > .5 ? 0. : floor(max(vRx.y, 0.) / 70.), hy = vRx.y - lv * 70.;
        vec3 e = texture2D(rxLamp, clamp((vRx.xz + wn.xz * 8.) / vec2(1400., 760.), .003, .997)).rgb; e = e * e * 4.;
        float k = wn.y > 0. ? mix(.58, 1., wn.y) : mix(.58, .30, -wn.y); k *= mix(.82, 1.25, clamp(hy / 62., 0., 1.)); if (vRx.y < -4.) k *= .55;
        vec3 irr = e * k * rxK + rxAmb * (.6 + .4 * wn.y);
        for (int i = 0; i < 8; i++) { if (i >= rxN) break; vec3 d = vRx - rxP[i].xyz; float L = length(d); d /= max(L, .001); float a = smoothstep(rxD[i].w, mix(rxD[i].w, 1., .55), dot(d, rxD[i].xyz)), f = clamp(1. - L / rxP[i].w, 0., 1.); irr += rxC[i] * a * f * f * (.25 + .75 * max(dot(-d, wn), 0.)) * 3.; }
        irr = irr / (1. + irr * .22); reflectedLight.directDiffuse += irr * min(material.diffuseColor, vec3(.82)); reflectedLight.directSpecular += irr * material.specularColor * .22;
      }
      #include <aomap_fragment>`);
  },
  /* the lamps of one tier, painted onto a map of its floor */
  bake(T, t) {
    if (T.bake) return T.bake; const N = 8, w = 175, h = 95, a = new Float32Array(w * h), PT = PodMap.tiers[t], big = PT.solid.filter(q => q.x >= 0 && q.y >= 0 && q.x < 1400 && q.y < 760 && (q.h > 100 || (q.w > 80 && q.h > 11 && t > 5)) && q.w < 800), L = T.lamps.map(l => [l[0], l[1], 1, 230]);
    for (const c of PT.cells || []) L.push([(c.x0 + c.x1) / 2 + 8, c.top ? 66 : 694, 0.72, 128]); for (const l of T.lamps2 || []) L.push(l);
    const cut = (x0, y0, x1, y1) => { const dx = x1 - x0, dy = y1 - y0; for (const q of big) { let lo = 0, hi = 1; if (Math.abs(dx) < 1e-6) { if (x0 < q.x + 1 || x0 > q.x + q.w - 1) continue; } else { let p = (q.x + 1 - x0) / dx, r = (q.x + q.w - 1 - x0) / dx; if (p > r) { const z = p; p = r; r = z; } lo = Math.max(lo, p); hi = Math.min(hi, r); } if (Math.abs(dy) < 1e-6) { if (y0 < q.y + 1 || y0 > q.y + q.h - 1) continue; } else { let p = (q.y + 1 - y0) / dy, r = (q.y + q.h - 1 - y0) / dy; if (p > r) { const z = p; p = r; r = z; } lo = Math.max(lo, p); hi = Math.min(hi, r); } if (lo < hi) return true; } return false; };
    for (const [lx, ly, k, r] of L) for (let j = Math.max(0, ((ly - r) / N) | 0); j < Math.min(h, (ly + r) / N); j++) for (let i = Math.max(0, ((lx - r) / N) | 0); i < Math.min(w, (lx + r) / N); i++) { const x = i * N + 4, y = j * N + 4, d = Math.hypot(x - lx, y - ly); if (d > r || cut(x, y, lx, ly)) continue; const f = 1 - d / r; a[j * w + i] += k * f * f * 3600 / (3600 + d * d) * 1.5; }
    // light finds its way round corners a little
    const b = new Float32Array(a); for (let p = 0; p < 2; p++) { for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) { const q = j * w + i; b[q] = a[q] * 0.5 + (a[q - 1] + a[q + 1] + a[q - w] + a[q + w]) * 0.125; } a.set(b); }
    const px = new Uint8Array(w * h * 4); for (let i = 0; i < w * h; i++) { const v = clamp(Math.sqrt((a[i] + 0.05) / 4), 0, 1) * 255; px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = v; px[i * 4 + 3] = 255; }
    const tx = T.bake = new THREE.DataTexture(px, w, h); tx.minFilter = tx.magFilter = THREE.LinearFilter; tx.needsUpdate = true; T.junk.push(tx); return tx;
  },
  /* ---------- after the picture is drawn: shade, bloom, grade ---------- */
  posts() {
    const cam = this.qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), g = new THREE.PlaneGeometry(2, 2), sc = this.qs = new THREE.Scene(), me = this.qm = new THREE.Mesh(g); me.frustumCulled = false; sc.add(me); void cam;
    const vs = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', M = (fs, u) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 v;\n' + fs, uniforms: Object.fromEntries(Object.entries(u).map(([k, x]) => [k, { value: x }])), depthTest: false, depthWrite: false, toneMapped: false });
    this.mAO = M(`uniform highp sampler2D d; uniform mat4 pi; uniform vec2 px; uniform float near, far, tanF, asp;
      float lz(vec2 u){ float z = texture2D(d, u).r * 2. - 1.; return 2. * near * far / (far + near - z * (far - near)); }
      vec3 P(vec2 u){ float z = lz(u); return vec3((u * 2. - 1.) * vec2(tanF * asp, tanF) * z, -z); }
      void main(){ vec3 p = P(v); if (-p.z > 1500.) { gl_FragColor = vec4(1., 1., 0., 1.); return; }
        vec3 a = P(v + vec2(px.x, 0.)) - p, b = p - P(v - vec2(px.x, 0.)), c = P(v + vec2(0., px.y)) - p, e = p - P(v - vec2(0., px.y)); float jm = 1.2 - p.z * .035; if (min(abs(a.z), abs(b.z)) > jm || min(abs(c.z), abs(e.z)) > jm) { gl_FragColor = vec4(1., clamp(-p.z / 1500., 0., 1.), 0., 1.); return; } vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(e.z) ? c : e));
        float R = 17., s = min(R / (-p.z * tanF * 2.), .18), r = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) * 6.283, o = 0.;
        for (int i = 0; i < 12; i++) { float f = (float(i) + .5) / 12., an = r + float(i) * 2.4; vec2 u = v + vec2(cos(an) / asp, sin(an)) * s * sqrt(f); vec3 q = P(u) - p; float l = length(q); o += max(0., dot(q / max(l, .01), n) - .08) * smoothstep(R * 1.4, R * .3, l); }
        gl_FragColor = vec4(clamp(1. - o / 12. * 2.1, 0., 1.), clamp(-p.z / 1500., 0., 1.), 0., 1.); }`, { d: null, pi: new THREE.Matrix4(), px: new THREE.Vector2(), near: 1, far: 3000, tanF: 1, asp: 1 });
    // the waxed floor: follow each reflected ray across the picture until it meets something
    this.mSR = M(`uniform highp sampler2D d; uniform sampler2D t; uniform mat4 cw, vp; uniform float near, far, tanF, asp, gl;
      float lz(float r){ float z = r * 2. - 1.; return 2. * near * far / (far + near - z * (far - near)); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
      void main(){ gl_FragColor = vec4(0.); float z = lz(texture2D(d, v).r); if (z > 1300.) return; vec3 vw = vec3((v * 2. - 1.) * vec2(tanF * asp, tanF) * z, -z), w = (cw * vec4(vw, 1.)).xyz, c = cw[3].xyz; if (abs(w.y) > .5 + z * .0016) return;
        vec3 V = normalize(w - c); vec2 q = w.xz; vec3 N = normalize(vec3((n(q * .05) - .5) * .007 + (n(q * .9) - .5) * .005, 1., (n(q * .05 + 40.) - .5) * .007 + (n(q * .9 + 9.) - .5) * .005)); vec3 R = reflect(V, N); float F = .05 + .75 * pow(1. - max(dot(-V, N), 0.), 3.2); float wax = mix(.7, 1.05, smoothstep(.2, .75, n(q * .021) * .6 + n(q * .06) * .4));
        float s = 2. + z * .012, j = h(gl_FragCoord.xy) ; float L = s * j + .8; vec2 hit = vec2(-1.); float pl = 0.; for (int i = 0; i < 34; i++) { vec3 p = w + R * L; vec4 k = vp * vec4(p, 1.); if (k.w < near) break; vec2 u = k.xy / k.w * .5 + .5; if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) break; float dz = k.w - lz(textureLod(d, u, 0.).r); if (dz > 0. && dz < s * 1.7 + 3.) { float a = pl, b = L; for (int m = 0; m < 4; m++) { float e = (a + b) * .5; vec4 g = vp * vec4(w + R * e, 1.); vec2 gu = g.xy / g.w * .5 + .5; if (g.w - lz(textureLod(d, gu, 0.).r) > 0.) { b = e; u = gu; } else a = e; } hit = u; break; } pl = L; L += s; s *= 1.11; }
        if (hit.x < 0.) return; vec2 e = smoothstep(vec2(0.), vec2(.12), hit) * smoothstep(vec2(0.), vec2(.12), 1. - hit); float a = F * wax * gl * e.x * e.y * smoothstep(620., 160., L); gl_FragColor = vec4(min(textureLod(t, hit, 0.).rgb, vec3(6.)) * a, a); }`, { d: null, t: null, cw: new THREE.Matrix4(), vp: new THREE.Matrix4(), near: 1, far: 3000, tanF: 1, asp: 1, gl: 1 });
    this.mBr = M(`uniform sampler2D t; uniform vec2 px; uniform float th; void main(){ vec3 c = vec3(0.); for (int i = -1; i <= 2; i++) for (int j = -1; j <= 2; j++) { vec3 s = min(texture2D(t, v + (vec2(float(i), float(j)) - .5) * px).rgb, vec3(9.)); c += s; } c /= 16.; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(th, th * 2.4, l), 1.); }`, { t: null, px: new THREE.Vector2(), th: 1.15 });
    this.mBl = M(`uniform sampler2D t; uniform vec2 d; void main(){ vec3 c = texture2D(t, v).rgb * .1964; c += (texture2D(t, v + d * 1.41).rgb + texture2D(t, v - d * 1.41).rgb) * .2969; c += (texture2D(t, v + d * 3.29).rgb + texture2D(t, v - d * 3.29).rgb) * .0945; c += (texture2D(t, v + d * 5.18).rgb + texture2D(t, v - d * 5.18).rgb) * .0104; gl_FragColor = vec4(c, 1.); }`, { t: null, d: new THREE.Vector2() });
    this.mFin = M(`uniform sampler2D t, b1, b2, ao, sr; uniform vec2 px, apx, spx; uniform float hasSR, shp, ex, bl, hasAO, tm, gr, vg, red, desat; uniform vec3 lift, gain;
      vec3 aces(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
      void main(){ vec2 q = v - .5; vec3 c = texture2D(t, v).rgb; { vec3 av = (texture2D(t, v + vec2(px.x, 0.)).rgb + texture2D(t, v - vec2(px.x, 0.)).rgb + texture2D(t, v + vec2(0., px.y)).rgb + texture2D(t, v - vec2(0., px.y)).rgb) * .25; vec3 dl = (c - av) * shp, lm = min(c, av) * .32 + .004; c = max(c + clamp(dl, -lm, lm), 0.); }
        if (hasAO > .5) { float z = texture2D(ao, v).g, a = 0., w = 0.; for (int i = -1; i <= 2; i++) for (int j = -1; j <= 2; j++) { vec2 s = texture2D(ao, v + (vec2(float(i), float(j)) - .5) * apx).rg; float k = exp(-abs(s.g - z) * 260.); a += s.r * k; w += k; } a = (a + .03) / (w + .03); c *= mix(vec3(1.), mix(vec3(.16, .15, .2), vec3(1.), a), .92); }
        if (hasSR > .5) { vec4 r = texture2D(sr, v) * .2; r += (texture2D(sr, v + spx * vec2(1.4, .9)) + texture2D(sr, v - spx * vec2(1.4, .9)) + texture2D(sr, v + spx * vec2(-1., 2.6)) + texture2D(sr, v - spx * vec2(-1., 2.6))) * .125 + (texture2D(sr, v + spx * vec2(2.2, -2.)) + texture2D(sr, v - spx * vec2(2.2, -2.)) + texture2D(sr, v + spx * vec2(0., 4.6)) + texture2D(sr, v - spx * vec2(0., 4.6))) * .075; c = c * (1. - r.a * .55) + r.rgb; }
        c += texture2D(b1, v).rgb * bl + texture2D(b2, v).rgb * bl * .8; c *= ex; c *= 1. - dot(q, q) * vg;
        c *= gain; { float m = max(c.r, max(c.g, c.b)); if (m > .62) { float k = .62 + (m - .62) / (1. + (m - .62) * 1.35); c *= mix(1., k / m, .95); } } c = aces(c); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.14 - desat); c = c + lift * (1. - l) * (1. - l); c = mix(c, c * c * (3. - 2. * c), .42); c *= mix(vec3(.955, 1., 1.05), vec3(1.03, 1.005, .965), smoothstep(.08, .65, l)); c.r += red * dot(q, q) * 1.6; c.gb *= 1. - red * dot(q, q) * 1.8;
        c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, c)); float n = fract(sin(dot(gl_FragCoord.xy + tm * 61.7, vec2(12.9898, 78.233))) * 43758.5453) - .5; c += n * gr; gl_FragColor = vec4(c, 1.); }`,
      { t: null, b1: null, b2: null, ao: null, sr: null, hasSR: 0, shp: 0.4, spx: new THREE.Vector2(), px: new THREE.Vector2(), apx: new THREE.Vector2(), ex: 1, bl: 0.5, hasAO: 0, tm: 0, gr: 0.03, vg: 0.9, red: 0, desat: 0, lift: new THREE.Vector3(0.004, 0.008, 0.018), gain: new THREE.Vector3(1.03, 1, 0.95) });
  },
  pass(m, rt) { this.qm.material = m; R3.r.setRenderTarget(rt); R3.r.render(this.qs, this.qc); },
  targets(w, h, q, lv) {
    const k = w + 'x' + h + q + lv.aa + lv.ao + lv.ssr; if (this.rk === k) return; this.rk = k; for (const n of ['rt', 'ra', 'rs', 'b1', 'b1b', 'b2', 'b2b']) if (this[n]) { if (this[n].depthTexture) this[n].depthTexture.dispose(); this[n].dispose(); this[n] = null; }
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }, mk = d => new THREE.WebGLRenderTarget(Math.max(2, w / d | 0), Math.max(2, h / d | 0), o);
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: lv.aa }); if (lv.ao || lv.ssr) { this.rt.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); this.ra = new THREE.WebGLRenderTarget(w >> 1, h >> 1, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }); if (lv.ssr) this.rs = mk(2); }
    if (q !== 'low') { this.b1 = mk(4); this.b1b = mk(4); this.b2 = mk(12); this.b2b = mk(12); }
  },
  finish(cam, w, h, q, o) {
    const r = R3.r, V = (m, k, x, y) => m.uniforms[k].value.set(x, y), rt = this.rt, F = this.mFin.uniforms, lv = o.lv || {};
    if (lv.ao && this.ra) { const u = this.mAO.uniforms; u.d.value = rt.depthTexture; V(this.mAO, 'px', 1.5 / w, 1.5 / h); u.near.value = cam.near; u.far.value = cam.far; u.tanF.value = Math.tan(cam.fov * Math.PI / 360); u.asp.value = cam.aspect; this.pass(this.mAO, this.ra); F.ao.value = this.ra.texture; F.hasAO.value = 1; V(this.mFin, 'apx', 1 / this.ra.width, 1 / this.ra.height); } else F.hasAO.value = 0;
    F.hasSR.value = 0; if (lv.ssr && this.rs && o.gloss > 0) { const u = this.mSR.uniforms; u.d.value = rt.depthTexture; u.t.value = rt.texture; u.near.value = cam.near; u.far.value = cam.far; u.tanF.value = Math.tan(cam.fov * Math.PI / 360); u.asp.value = cam.aspect; u.cw.value.copy(cam.matrixWorld); u.vp.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); u.gl.value = o.gloss; this.pass(this.mSR, this.rs); F.sr.value = this.rs.texture; F.hasSR.value = 1; V(this.mFin, 'spx', 1 / this.rs.width, 1 / this.rs.height); }
    V(this.mFin, 'px', 1 / w, 1 / h); F.shp.value = lv.sc < 1 ? 0.75 : 0.45;
    if (this.b1) { const B = this.mBl.uniforms; this.mBr.uniforms.t.value = rt.texture; V(this.mBr, 'px', 1 / w, 1 / h); this.pass(this.mBr, this.b1); B.t.value = this.b1.texture; V(this.mBl, 'd', 1 / this.b1.width, 0); this.pass(this.mBl, this.b1b); B.t.value = this.b1b.texture; V(this.mBl, 'd', 0, 1 / this.b1.height); this.pass(this.mBl, this.b1); B.t.value = this.b1.texture; V(this.mBl, 'd', 1.4 / this.b2.width, 0); this.pass(this.mBl, this.b2b); B.t.value = this.b2b.texture; V(this.mBl, 'd', 0, 1.4 / this.b2.height); this.pass(this.mBl, this.b2); F.b1.value = this.b1.texture; F.b2.value = this.b2.texture; F.bl.value = o.bloom == null ? 0.42 : o.bloom; } else F.bl.value = 0;
    F.t.value = rt.texture; F.ex.value = o.ex; F.tm.value = Game.time % 10; F.gr.value = Save.s.lowfx ? 0 : 0.028; F.red.value = num(o.red); F.desat.value = num(o.desat); F.vg.value = o.vg == null ? 0.95 : o.vg; F.lift.value.set(...(o.lift || [0.004, 0.008, 0.018])); F.gain.value.set(...(o.gain || [1.03, 1, 0.95])); this.pass(this.mFin, null);
  },
  /* what the room itself looks like, for the shine on floors and rails */
  room(T, t, night, key) {
    const k = night ? 'n' : 'd'; T.env = T.env || {}; if (T.env[k]) return T.env[k]; if (R3.q() === 'low') return R3.env;
    const r = R3.r, sc = R3.sc, rt = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType }), cc = new THREE.CubeCamera(2, 3000, rt), hid = []; cc.position.set(...(T.eye || [700, 30, 380])); for (const k2 in R3.crowd.p) { const m = R3.crowd.p[k2]; if (m.visible) { hid.push(m); m.visible = false; } }
    const bg = this.beamG, bv = bg && bg.visible, xn = this.u.rxN.value; if (bg) bg.visible = false; this.u.rxN.value = 0; sc.add(cc); cc.update(r, sc); if (bg) bg.visible = bv; this.u.rxN.value = xn; sc.remove(cc); const pm = new THREE.PMREMGenerator(r), e = pm.fromCubemap(rt.texture); pm.dispose(); rt.dispose(); for (const m of hid) m.visible = true; T.junk.push(e); r.setRenderTarget(null); return (T.env[k] = e.texture);
  },
  /* keep the camera out of the walls: slide it in along the line to your head */
  clip(t, a, b, shut) {
    const T = PodMap.tiers[t]; if (!T) return 1; const dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz); let k = 1; if (L < 1) return 1; const pad = 5;
    const R = q => { let lo = 0, hi = 1; for (const [s, d, m0, m1] of [[a[0], dx, q.x - pad, q.x + q.w + pad], [a[2], dz, q.y - pad, q.y + q.h + pad]]) { if (Math.abs(d) < 1e-6) { if (s < m0 || s > m1) return; } else { let p = (m0 - s) / d, r = (m1 - s) / d; if (p > r) { const z = p; p = r; r = z; } lo = Math.max(lo, p); hi = Math.min(hi, r); } } if (lo <= hi && lo > 0 && lo < k) k = lo; };
    for (const q of T.solid) { if (q.w > 800 && q.y > 100 && q.y < 600) continue; if (t <= 5 && q.h < 100 && q.h !== 8 && q.x >= 0 && q.y >= 0) continue; if (t > 5 && num(q.low)) continue; if (t > 5 && t < 10 && q.x > 0 && q.y > 0 && q.w < 90 && q.h < 90) continue; R(q); }
    for (const d of T.doors || []) R(d); return Math.max(0.05, k - 0.02);
  }
};

/* ---------- lettering: every sign in the place on one sheet ---------- */
class Signs3 {
  constructor() { this.c = document.createElement('canvas'); this.c.width = this.c.height = 2048; this.x = this.c.getContext('2d'); this.at = [0, 0, 0]; this.p = []; this.n = []; this.u = []; this.i = []; }
  /* draw(ctx,w,h) in pixels; then a quad w x h units facing (nx,nz) */
  put(draw, pw, ph, x, y, z, w, h, nx, nz, up) {
    if (this.at[0] + pw > 2048) { this.at[0] = 0; this.at[1] += this.at[2] + 2; this.at[2] = 0; } if (this.at[1] + ph > 2048) return; const [X, Y] = this.at; this.at[0] += pw + 2; this.at[2] = Math.max(this.at[2], ph);
    const c = this.x; c.save(); c.translate(X, Y); c.beginPath(); c.rect(0, 0, pw, ph); c.clip(); draw(c, pw, ph); c.restore(); this.quad([X / 2048, 1 - (Y + ph) / 2048, (X + pw) / 2048, 1 - Y / 2048], x, y, z, w, h, nx, nz, up);
  }
  quad(uv, x, y, z, w, h, nx, nz, up) {
    const s = this.p.length / 3, rx = up ? 1 : nz, rz = up ? 0 : -nx, a = w / 2, b = h / 2; const V = up ? [[-a, 0, b], [a, 0, b], [a, 0, -b], [-a, 0, -b]] : [[-a * rx, -b, -a * rz], [a * rx, -b, a * rz], [a * rx, b, a * rz], [-a * rx, b, -a * rz]];
    V.forEach((q, i) => { this.p.push(x + q[0], y + q[1], z + q[2]); this.n.push(up ? 0 : nx, up ? 1 : 0, up ? 0 : nz); this.u.push(uv[i === 0 || i === 3 ? 0 : 2], uv[i < 2 ? 1 : 3]); }); this.i.push(s, s + 1, s + 2, s, s + 2, s + 3);
  }
  text(s, o, x, y, z, h, nx, nz, up) {
    const px = o.px || 64, c = this.x; c.font = (o.w || 700) + ' ' + px + 'px ' + (o.f || CFG.fonts.serif); const tw = Math.ceil(c.measureText(s).width + px * (o.pad == null ? 0.7 : o.pad)), th = Math.ceil(px * (o.lh || 1.35));
    this.put((k, w, h2) => { if (o.bg) { k.fillStyle = o.bg; k.fillRect(0, 0, w, h2); } if (o.line) { k.strokeStyle = o.line; k.lineWidth = px * 0.06; k.strokeRect(px * 0.07, px * 0.07, w - px * 0.14, h2 - px * 0.14); } k.font = (o.w || 700) + ' ' + px + 'px ' + (o.f || CFG.fonts.serif); k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillStyle = o.c || '#fff'; k.globalAlpha = o.a || 1; k.fillText(s, w / 2, h2 / 2 + px * 0.05); }, tw, th, x, y, z, h * tw / th, h, nx, nz, up);
  }
  mesh(junk) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i);
    const t = tex3(this.c), m = RX.patch(new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false })); junk.push(t, m); const q = new THREE.Mesh(g, m); q.receiveShadow = true; q.frustumCulled = false; q.renderOrder = 1; return q;
  }
}
