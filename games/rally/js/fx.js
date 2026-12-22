/* Dust, spray, skid marks, rain and snow. */
class Particles {
  constructor(scene, max, fog, night) {
    this.max = max; this.n = 0; this.head = 0; this.items = Array.from({ length: max }, () => ({ life: 0 }));
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.a = new Float32Array(max * 4); this.b = new Float32Array(max * 4);
    g.setAttribute('ia', this.ia = new THREE.InstancedBufferAttribute(this.a, 4).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('ib', this.ib = new THREE.InstancedBufferAttribute(this.b, 4).setUsage(THREE.DynamicDrawUsage)); g.instanceCount = 0;
    const tex = canvasTex(128, 128, (c) => { field(); const im = c.createImageData(128, 128); for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const r = Math.hypot(x - 64, y - 64) / 64, n = nf(x * 1.4, y * 1.4) * 0.8 + nf(x * 4, y * 4) * 0.4, a = clamp((1 - r * r) * 1.3 * smooth(0.25, 0.8, n + (1 - r) * 0.42), 0, 1); im.data.set([255, 255, 255, a * smooth(1, 0.75, r) * 255], (y * 128 + x) * 4); } c.putImageData(im, 0, 0); }, { srgb: false });
    const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { m: { value: tex }, fc: { value: new Col(fog[0]) }, fr: { value: new THREE.Vector2(fog[1], fog[2]) }, night: { value: night ? 1 : 0 }, head: { value: new V3() }, hdir: { value: new V3(0, 0, 1) } },
      vertexShader: `attribute vec4 ia, ib; varying vec2 u; varying vec4 c; varying float d; varying vec3 wp;
        void main(){ float s = ia.w, r = ib.w * 6.28 + ia.x * .1; vec2 p = mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy; u = position.xy * .5 + .5; c = vec4(ib.xyz, fract(ib.w * 97.) ); 
        vec4 mv = viewMatrix * vec4(ia.xyz, 1.); wp = ia.xyz; mv.xy += p * s; d = -mv.z; c.a = ib.w; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform sampler2D m; uniform vec3 fc, head, hdir; uniform vec2 fr; uniform float night; varying vec2 u; varying vec4 c; varying float d; varying vec3 wp;
        void main(){ float a = texture2D(m, u).a * c.a; a *= smoothstep(.4, 3., d); vec3 k = c.rgb * (.86 + .28 * u.y); if (night > .5) { vec3 v = wp - head; float l = length(v); float lit = smoothstep(.80, .97, dot(v / max(l, .1), hdir)) * exp(-l * .03); k *= .06 + lit * 1.5; } k = mix(k, fc, smoothstep(fr.x, fr.y, d)); gl_FragColor = vec4(k, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }` });
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; scene.add(this.mesh); this.geo = g; this.mat = mat;
  }
  add(x, y, z, vx, vy, vz, size, grow, life, alpha, col, grav = 0) { const p = this.items[this.head]; this.head = (this.head + 1) % this.max; Object.assign(p, { x, y, z, vx, vy, vz, size, grow, life, max: life, alpha, r: col.r, g: col.g, b: col.b, grav }); }
  update(dt, cam) {
    const live = []; const drag = Math.exp(-1.7 * dt);
    for (const p of this.items) if (p.life > 0) { p.life -= dt; if (p.life <= 0) continue; if (p.grav) p.vy -= p.grav * dt; else { p.vx *= drag; p.vz *= drag; p.vy *= drag; } p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.size += p.grow * dt; p.d = (p.x - cam.x) ** 2 + (p.y - cam.y) ** 2 + (p.z - cam.z) ** 2; live.push(p); }
    live.sort((a, b) => b.d - a.d); let i = 0;
    for (const p of live) { const t = p.life / p.max, a = p.alpha * Math.min(1, t * 1.6) * Math.min(1, (1 - t) * 9 + 0.15); this.a.set([p.x, p.y, p.z, p.size], i * 4); this.b.set([p.r, p.g, p.b, a], i * 4); i++; }
    this.geo.instanceCount = i; this.ia.needsUpdate = this.ib.needsUpdate = true;
  }
  clear() { for (const p of this.items) p.life = 0; }
}

class Skids {
  constructor(scene, color, opacity) {
    this.max = 900; this.P = new Float32Array(this.max * 12); this.A = new Float32Array(this.max * 4); this.i = 0; this.last = [null, null, null, null];
    const g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', this.pa = new THREE.BufferAttribute(this.P, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('al', this.aa = new THREE.BufferAttribute(this.A, 1).setUsage(THREE.DynamicDrawUsage)); const I = []; for (let k = 0; k < this.max; k++) I.push(k * 4, k * 4 + 1, k * 4 + 2, k * 4 + 1, k * 4 + 3, k * 4 + 2); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: { c: { value: new Col(color) }, o: { value: opacity } }, vertexShader: 'attribute float al; varying float a; void main(){ a = al; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying float a; uniform vec3 c; uniform float o; void main(){ gl_FragColor = vec4(c, a * o);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; scene.add(this.mesh);
  }
  mark(w, x, y, z, rx, rz, a) {
    const L = this.last[w]; if (a < 0.03) { this.last[w] = null; return; }
    const c = [x - rx * 0.1, y + 0.03, z - rz * 0.1, x + rx * 0.1, y + 0.03, z + rz * 0.1];
    if (!L) { this.last[w] = { c, a: 0, x, z }; return; }
    const d = (x - L.x) ** 2 + (z - L.z) ** 2; if (d < 0.2) return; if (d > 16) { this.last[w] = null; return; }
    const o = this.i * 12; this.P.set(L.c, o); this.P.set(c, o + 6); this.A.set([L.a, L.a, a, a], this.i * 4); this.i = (this.i + 1) % this.max; this.last[w] = { c, a, x, z }; this.dirty = true;
  }
  flush() { if (this.dirty) { this.pa.needsUpdate = this.aa.needsUpdate = true; this.dirty = false; } }
  clear() { this.A.fill(0); this.dirty = true; this.last.fill(null); }
}

/* Rain or snow in a box that wraps around the camera. */
class Weather {
  constructor(scene, kind, count) {
    this.kind = kind; const P = [], E = []; const R = 34; const rng = makeRng(2);
    for (let i = 0; i < count; i++) { const x = rng() * R, y = rng() * 18, z = rng() * R; if (kind === 'rain') { P.push(x, y, z, x, y, z); E.push(0, 1); } else { P.push(x, y, z); E.push(rng()); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('e', new THREE.Float32BufferAttribute(E, 1));
    const u = this.u = { cam: { value: new V3() }, t: { value: 0 }, vel: { value: new V3() }, head: { value: new V3() }, hdir: { value: new V3(0, 0, 1) } };
    const wrap = `vec3 B = vec3(${R}., 18., ${R}.); vec3 q = mod(p - cam + B * .5, B) - B * .5 + cam;`;
    const m = kind === 'rain' ? new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: `attribute float e; uniform vec3 cam, vel, head, hdir; uniform float t; varying float a; void main(){ vec3 p = position + vec3(1.5, -15., .8) * t; ${wrap} q += (vec3(1.5, -15., .8) - vel) * e * .028; vec3 v = q - head; float l = length(v); a = .10 + .55 * smoothstep(.72, .97, dot(v / max(l, .1), hdir)) * exp(-l * .045); a *= 1. - e * .5; gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); }`, fragmentShader: 'varying float a; void main(){ gl_FragColor = vec4(.72, .80, .92, a); }' })
      : new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: `attribute float e; uniform vec3 cam; uniform float t; varying float a; void main(){ vec3 p = position + vec3(.9 + sin(t * .7 + e * 9.) * .5, -1.6 - e, .5) * t; ${wrap} vec4 mv = viewMatrix * vec4(q, 1.); gl_PointSize = clamp(${innerHeight * 0.03 | 0}. * (.6 + e) / -mv.z, 1., 9.); a = smoothstep(.6, 2.5, -mv.z) * .8; gl_Position = projectionMatrix * mv; }`, fragmentShader: 'varying float a; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(1., 1., 1., a * smoothstep(.5, .2, d)); }' });
    this.mesh = kind === 'rain' ? new THREE.LineSegments(g, m) : new THREE.Points(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; scene.add(this.mesh);
  }
  update(dt, cam, vel, head, dir) { this.u.t.value += dt; this.u.cam.value.copy(cam); this.u.vel.value.copy(vel); this.u.head.value.copy(head); this.u.hdir.value.copy(dir); }
}
