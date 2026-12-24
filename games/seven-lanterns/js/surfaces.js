/* Seven Lanterns - materials. Photo-scanned stone (CC0, Poly Haven and ambientCG) lit by baked directional light plus live lamps. */
(function (root) {
'use strict';
const T = THREE, C = h => new T.Color(h);
const S = { time: { value: 0 }, level: { value: -999 }, pulse: { value: 0 }, caust: { value: C('#9fe0ea') } };
const NOISE = 'float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);} float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}\n';
/* light gathered from the baked colour and its main direction */
const BAKED = `{ vec3 Lb = normalize((viewMatrix * vec4(BD.xyz, 0.)).xyz + vec3(1e-4)); float dk = clamp(length(BD.xyz), 0., 1.); float ng = max(dot(GN, Lb), .22), nl = max(dot(normal, Lb), 0.);
  vec3 E = BK * mix(1., min(nl / ng, 1.9), dk * DK); reflectedLight.indirectDiffuse += material.diffuseColor * E; vec3 Hb = normalize(Lb + normalize(vViewPosition)); float rr = clamp(material.roughness, .08, 1.), sp = pow(max(dot(normal, Hb), 0.), 2. / (rr * rr * rr + .004)); reflectedLight.directSpecular += BK * sp * (material.specularColor + .03) * (1.4 - rr) * dk * 2.6; }\n`;

/* walls, floors and rock */
function stone(set, o, small) {
  const rep = 1 / o.tile, tx = [set.c, set.n, set.p]; for (const t of tx) t.repeat.set(rep, rep);
  const m = new T.MeshStandardMaterial({ map: set.c, normalMap: set.n, color: C(o.tint || '#fff'), roughness: 1, metalness: 0, envMapIntensity: o.env === undefined ? .35 : o.env, normalScale: new T.Vector2(o.ns || 1, o.ns || 1) });
  if (o.pom && !small) m.defines.POM = 1; if (o.cover) m.defines.COVER = 1; if (o.crack) m.defines.CRACK = 1; if (o.wet) m.defines.WET = 1;
  const U = { tP: { value: set.p }, tC: { value: o.cover ? o.cover.tex.c : null }, uH: { value: (o.pom || 0) * rep }, uCov: { value: o.cover ? o.cover.k : 0 }, uCovT: { value: o.cover ? 3 / o.cover.tile : 1 }, uCovB: { value: o.cover ? o.cover.b || 0 : 0 }, uWet: { value: o.wet || 0 }, uCrack: { value: C(o.crack || '#000') }, uRough: { value: o.rough || 1 }, uT: S.time, uWL: S.level, uPulse: S.pulse, uCa: S.caust };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 bake; attribute vec4 bdir; varying vec3 vBake; varying vec4 vBd; varying vec3 vWP; varying vec3 vWN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBake = bake; vBd = bdir; vWP = (modelMatrix * vec4(position, 1.)).xyz; vWN = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBake; varying vec4 vBd; varying vec3 vWP; varying vec3 vWN; uniform sampler2D tP, tC; uniform float uH, uCov, uCovB, uCovT, uWet, uT, uWL, uPulse, uRough; uniform vec3 uCrack, uCa;\n#define GN normalize(vNormal)\n' + NOISE)
      .replace('#include <map_fragment>', `
        vec2 pu = vMapUv, gx = dFdx(vMapUv), gy = dFdy(vMapUv); float pd = length(vViewPosition);
        #ifdef POM
        if (pd < 10.) { mat3 pT = getTangentFrame(-vViewPosition, normalize(vNormal), vMapUv); vec3 pv = normalize(normalize(vViewPosition) * pT); vec2 dir = pv.xy / max(pv.z, .3) * uH * smoothstep(10., 5., pd); float st = 1. / 10., d = 0., h = 1. - textureGrad(tP, pu, gx, gy).b, h0 = h; vec2 u = pu;
          for (int i = 0; i < 10; i++) { if (d >= h) break; u -= dir * st; h0 = h; h = 1. - textureGrad(tP, u, gx, gy).b; d += st; } float a = h - d, b = h0 - d + st; pu = mix(u, u + dir * st, clamp(a / min(a - b, -1e-4), 0., 1.)); }
        #endif
        vec3 orm = textureGrad(tP, pu, gx, gy).rgb; vec3 alb = textureGrad(map, pu, gx, gy).rgb;
        vec2 mu = vMapUv * .173 + .31; float mac = texture2D(map, mu).g / max(.02, texture2D(map, mu, 8.).g); float big = n3(vWP * .35);
        alb *= mix(1., clamp(mac, .45, 1.7), .5) * (.72 + .5 * big); float gr = vBd.w < -5. ? vBd.w + 10. : vBd.w; alb *= mix(vec3(1.), vec3(.62, .56, .5), gr * (.5 + .5 * n3(vWP * 1.7)));
        diffuseColor.rgb *= alb;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(roughness * orm.g * uRough, .05, 1.);')
      .replace('#include <normal_fragment_maps>', `
        vec3 mapN = textureGrad(normalMap, pu, gx, gy).xyz * 2. - 1.; mapN.xy *= normalScale; normal = normalize(tbn * mapN); vec3 wn = inverseTransformDirection(normal, viewMatrix), gwn = normalize(vWN);
        float expo = orm.b;
        #ifdef COVER
        { float k = smoothstep(.38, .72, mix(gwn.y, wn.y, .6) + uCovB + (n3(vWP * 2.3) - .5) * .5 + (n3(vWP * .55 + 9.) - .5) * .7 + (orm.b - .5) * .45) * uCov; vec2 cu = vWP.xz * uCovT / 3.; vec3 cc = texture2D(tC, cu).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, cc * .9, k); roughnessFactor = mix(roughnessFactor, .9, k); normal = normalize(mix(normal, normalize(vNormal), k * .55)); orm.r = mix(orm.r, 1., k); }
        #endif
        #ifdef WET
        { float pn = n3(vWP * .55) * .65 + n3(vWP * 1.9) * .35, damp = clamp(uWet * (.55 + pn * .8), 0., 1.), pud = smoothstep(.42, .30, orm.b * .5 + pn * .5) * uWet * smoothstep(.75, .95, gwn.y); diffuseColor.rgb *= mix(1., .55, damp); roughnessFactor = mix(roughnessFactor, roughnessFactor * .42, damp); roughnessFactor = mix(roughnessFactor, .045, pud); normal = normalize(mix(normal, normalize(vNormal), pud * .9)); }
        #endif`)
      .replace('#include <emissivemap_fragment>', `
        #ifdef CRACK
        { float rg = 1. - abs(n3(vWP * .85 + n3(vWP * 2.3) * .9) * 2. - 1.); float ck = smoothstep(.93, 1., rg) * smoothstep(.44, .72, n3(vWP * .33 + 3.)) * smoothstep(.95, .35, orm.b); float fl = .55 + .45 * sin(uT * 1.1 + n3(vWP * .3) * 9.); totalEmissiveRadiance += uCrack * vec3(1., 1. + ck * 9., 1.) * ck * (.35 + fl * .5 + uPulse) * 1.5; }
        #endif`)
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n#define BK vBake\n#define BD vBd\n#define DK .85\n' + BAKED + `
        if (vWP.y < uWL && vBd.w > -5.) { vec2 q = vWP.xz * 1.1 + vWP.y * .4; vec2 w = q; float c = 1., t0 = uT * .7; for (int n = 0; n < 4; n++) { float t = t0 * (1. - 3.5 / float(n + 1)); w = q + vec2(cos(t - w.x) + sin(t + w.y), sin(t - w.y) + cos(t + w.x)); c += 1. / length(vec2(q.x / (sin(w.x + t) / .006), q.y / (cos(w.y + t) / .006))); } c = 1.17 - pow(c / 4., 1.4); c = pow(abs(c), 7.); float dw = uWL - vWP.y; reflectedLight.indirectDiffuse += material.diffuseColor * uCa * min(c, 2.2) * (.35 + .65 * max(gwn.y, 0.)) * exp(-dw * .28) * .8; }`)
      .replace('#include <aomap_fragment>', 'float aoK = mix(1., orm.r, .9); reflectedLight.indirectDiffuse *= aoK; reflectedLight.directDiffuse *= mix(1., orm.r, .5); reflectedLight.indirectSpecular *= aoK * clamp(dot(vBake, vec3(.6)) * 2., .06, 1.); reflectedLight.directSpecular *= orm.r;');
  };
  return m;
}
/* everything else: static batches (attribute light), scattered copies (instanced light) and moving things (one probe) */
function lit(m, kind, probe) {
  m.defines = Object.assign({}, m.defines); m.defines[kind] = 1; if (m.envMapIntensity === 1) m.envMapIntensity = .8; const P = probe || { c: { value: new T.Vector3(.3, .3, .3) }, d: { value: new T.Vector3(0, .5, 0) }, f: { value: 0 } }; m.userData.probe = P;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uPB: P.c, uPD: P.d, uFlash: P.f, uT: S.time });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBake; varying vec3 vBdr; uniform vec3 uPB, uPD; uniform float uT;\n#ifdef INST\nattribute vec3 iB, iD;\n#endif\n#ifdef STAT\nattribute vec3 bake; attribute vec4 bdir;\n#endif\n')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n vBake = uPB; vBdr = uPD;\n#ifdef INST\n vBake = iB; vBdr = iD;\n#endif\n#ifdef STAT\n vBake = bake; vBdr = bdir.xyz;\n#endif\n
        #ifdef SWAY
        { float sw = position.y * position.y * .10; vec3 ow = vec3(0.);\n#ifdef INST\n ow = instanceMatrix[3].xyz;\n#endif\n transformed.x += sin(uT * 1.3 + ow.x * 1.7 + position.y * 2.) * sw; transformed.z += cos(uT * 1.05 + ow.z * 1.3) * sw * .8; }
        #endif
        #ifdef BEND
        { float bz = -position.z; float a = max(0., bz + .1); transformed.x += sin(uT * 6.5 - bz * 3.1 + uPD.x) * .085 * a; }
        #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBake; varying vec3 vBdr; uniform float uFlash;\n#define GN normalize(vNormal)\n')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n#define BK vBake\n#define BD vBdr\n#define DK .9\n#ifdef THIN\n vec3 Nk = normal; normal = normalize(mix(normal, (viewMatrix * vec4(0.,1.,0.,0.)).xyz, .45));\n#endif\n' + BAKED + '\n reflectedLight.indirectSpecular *= clamp(dot(vBake, vec3(.6)) * 1.8, .08, 1.); totalEmissiveRadiance += vec3(1., .8, .5) * uFlash;');
  };
  return m;
}
/* rippling water: real reflections of the lamps, darker with depth */
function water(th, nrm) {
  nrm.wrapS = nrm.wrapT = T.RepeatWrapping; const m = new T.MeshStandardMaterial({ color: C(th.water[0]), roughness: .06, metalness: 0, transparent: true, opacity: 1, side: T.DoubleSide, depthWrite: false, normalMap: nrm, envMapIntensity: 1.6 });
  m.onBeforeCompile = s => {
    s.uniforms.uT = S.time; s.uniforms.uSh = { value: C(th.water[1]) };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 wd; varying vec4 vWd; varying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWd = wd; vWP = (modelMatrix * vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vWd; varying vec3 vWP; uniform float uT; uniform vec3 uSh;\n' + NOISE)
      .replace('#include <normal_fragment_maps>', `vec2 q = vWP.xz; vec3 a = texture2D(normalMap, q * .21 + uT * vec2(.017, .011)).xyz * 2. - 1., b = texture2D(normalMap, q * .47 - uT * vec2(.013, .024)).xyz * 2. - 1.; vec3 nw = normalize(vec3((a.x + b.x) * .28, 1., (a.y + b.y) * .28)); float up = cameraPosition.y > vWP.y ? 1. : -1.; normal = normalize((viewMatrix * vec4(nw.x, nw.y * up, nw.z, 0.)).xyz);`)
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n float fr = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 4.); reflectedLight.indirectDiffuse += vWd.rgb * mix(diffuseColor.rgb, uSh * .16, .2 + .3 * n3(vec3(vWP.xz * .5, uT * .1)));')
      .replace('#include <opaque_fragment>', 'float dp = clamp(vWd.a / 2.2, 0., 1.); diffuseColor.a = up > 0. ? clamp(mix(.22, .90, dp) + fr * .6, 0., 1.) : .55;\n outgoingLight += uSh * pow(clamp(fr, 0., 1.), 1.5) * dot(vWd.rgb, vec3(.33)) * .5;\n#include <opaque_fragment>');
  };
  return m;
}
function lava(set, fog, fd) {
  return new T.ShaderMaterial({ uniforms: { t: S.time, m: { value: set.c }, p: { value: set.p }, fc: { value: C(fog) }, fd: { value: fd } }, vertexShader: 'varying vec3 wp; void main(){ vec4 q = modelMatrix * vec4(position,1.); wp = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }',
    fragmentShader: NOISE + `uniform sampler2D m, p; uniform float t, fd; uniform vec3 fc; varying vec3 wp; float fb(vec2 u){ return n3(vec3(u, t*.05))*.55 + n3(vec3(u*2.3, t*.08))*.28 + n3(vec3(u*5.1, t*.1))*.17; }
      void main(){ vec2 u = wp.xz * .32; vec2 w = u + vec2(fb(u*1.4 + t*.02), fb(u*1.4 + 7. - t*.017)) * .9; float h = texture2D(p, w * .55).b; vec3 c = texture2D(m, w * .55).rgb; float r = abs(fb(w * 1.7) - .5) * 5.; float heat = smoothstep(.62, .0, r) * .85 + smoothstep(.45, .1, h) * .55 * smoothstep(1.3, .2, r); heat *= .75 + .35 * n3(vec3(u * 1.2, t * .25)); heat = clamp(heat, 0., 1.3);
      vec3 hot = vec3(1.9, .25, .02) * heat * heat + vec3(3.4, 1.35, .22) * pow(heat, 5.) + vec3(2., 1.8, 1.) * pow(max(0., heat - .72), 2.) * 5.; vec3 col = c * vec3(.16, .11, .1) + hot + vec3(.35, .05, .01) * .5; float d = distance(cameraPosition, wp); gl_FragColor = vec4(mix(col, fc, (1. - exp(-fd*fd*d*d)) * .75), 1.); }` });
}
root.SURF = { S, stone, lit, water, lava, NOISE };
})(window);
