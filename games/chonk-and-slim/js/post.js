// Screen finishing: glow, colour, vignette, and the ripple a roar sends through the picture.
import * as THREE from 'three';
const clamp01 = x => Math.max(0, Math.min(1, x));
const vs = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
export class Post {
  constructor(r) {
    this.r = r; this.on = r.capabilities.isWebGL2 && (r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float'));
    const o = { type: THREE.HalfFloatType, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter }; this.main = new THREE.WebGLRenderTarget(4, 4, { ...o, samples: 4 }); const m = () => new THREE.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false }); this.a = m(); this.b = m(); this.c = m(); this.d = m();
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.quad);
    const M = (u, f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: 'varying vec2 v;' + f, depthTest: false, depthWrite: false });
    this.bright = M({ t: { value: null }, px: { value: new THREE.Vector2() } }, 'uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.)*px; vec3 k=min(texture2D(t,v+o).rgb,vec3(6.)); float l=max(k.r,max(k.g,k.b)); c+=k*smoothstep(.95,2.1,l); } gl_FragColor=vec4(c*.25,1.); }');
    this.blur = M({ t: { value: null }, d: { value: new THREE.Vector2() } }, 'uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=texture2D(t,v).rgb*.227; c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316; c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.0703; gl_FragColor=vec4(c,1.); }');
    this.rays = M({ t: { value: null }, s: { value: new THREE.Vector2() }, k: { value: 0 } }, 'uniform sampler2D t; uniform vec2 s; uniform float k; void main(){ vec2 p=v,d=(s-v)/26.; vec3 c=vec3(0.); float w=1.; for(int i=0;i<24;i++){ p+=d; c+=texture2D(t,p).rgb*w; w*=.94; } gl_FragColor=vec4(texture2D(t,v).rgb+c*k*smoothstep(1.3,.1,length(s-v)),1.); }'); this.sunV = new THREE.Vector3(); this.rayK = 0;
    this.u = { t: { value: null }, b1: { value: null }, b2: { value: null }, sh: { value: [new THREE.Vector4(), new THREE.Vector4()] }, asp: { value: 1 }, rad: { value: 0 }, hurt: { value: 0 }, dream: { value: 0 }, ex: { value: 1.16 } };
    this.comp = M(this.u, `uniform sampler2D t,b1,b2; uniform vec4 sh[2]; uniform float asp,rad,hurt,dream,ex;
      vec3 tone(vec3 c){ float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<.72) return c; float d=1.-.72; float n=1.-d*d/(p+d-.72); c*=n/p; float g=1.-1./(.18*(p-n)+1.); return mix(c,vec3(n),g); }
      void main(){ vec2 p=v; for(int i=0;i<2;i++) if(sh[i].w>.001){ vec2 q=(v-sh[i].xy)*vec2(asp,1.); float d=length(q); float k=exp(-pow((d-sh[i].z)*13.,2.))*sh[i].w; p-=q/(d+1e-3)*k*vec2(1./asp,1.)*.07; }
        vec2 e=v-.5; vec3 c; if(rad>.01){ c=vec3(0.); for(int i=0;i<6;i++) c+=texture2D(t,p-e*float(i)*rad*.022*dot(e,e)*4.).rgb; c/=6.; } else c=texture2D(t,p).rgb;
        c+=texture2D(b1,p).rgb*.45+texture2D(b2,p).rgb*.55; c*=ex; float r=dot(e,e); c*=1.-r*.75; c=mix(c,c*vec3(.55,.62,1.05),dream*.5); c=tone(c); float l=dot(c,vec3(.25,.62,.13)); c=mix(vec3(l),c,1.05); c=mix(c,c*c*(3.-2.*c),.22); c*=mix(vec3(.94,.99,1.09),vec3(1.05,1.01,.94),smoothstep(.05,.7,l)); c=mix(c,vec3(.75,.04,.06),hurt*smoothstep(.1,.5,r)*.85);
        c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5); gl_FragColor=vec4(c+(g-.5)/255.,1.); }`);
    this.shocks = [{ t: 9 }, { t: 9 }]; this.glow = true;
  }
  size(w, h) { this.main.setSize(w, h); const q = Math.max(2, w >> 2), z = Math.max(2, h >> 2); this.a.setSize(q, z); this.b.setSize(q, z); this.c.setSize(Math.max(2, q >> 1), Math.max(2, z >> 1)); this.d.setSize(Math.max(2, q >> 1), Math.max(2, z >> 1)); this.w = w; this.h = h; }
  shock(world, cam, power = 1) { const p = world.clone().project(cam); if (p.z > 1) return; const s = this.shocks[0].t > this.shocks[1].t ? this.shocks[0] : this.shocks[1]; s.t = 0; s.x = p.x * .5 + .5; s.y = p.y * .5 + .5; s.p = power; }
  pass(m, to) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.sc, this.cam); }
  render(scene, cam, dt) {
    const r = this.r; if (!this.on) { r.setRenderTarget(null); r.toneMapping = THREE.NeutralToneMapping; r.render(scene, cam); return; }
    r.setRenderTarget(this.main); r.render(scene, cam); const B = this.blur.uniforms;
    if (this.glow) { this.bright.uniforms.t.value = this.main.texture; this.bright.uniforms.px.value.set(1.2 / this.w, 1.2 / this.h); this.pass(this.bright, this.a); B.t.value = this.a.texture; B.d.value.set(1 / this.a.width, 0); this.pass(this.blur, this.b); B.t.value = this.b.texture; B.d.value.set(0, 1 / this.a.height); this.pass(this.blur, this.a); const R = this.rays.uniforms, sv = this.sunV.clone().multiplyScalar(100).add(cam.position).project(cam); R.k.value = sv.z < 1 && this.rayK ? this.rayK * clamp01(1.5 - Math.hypot(sv.x, sv.y) * .8) : 0; if (R.k.value > .001) { R.t.value = this.a.texture; R.s.value.set(sv.x * .5 + .5, sv.y * .5 + .5); this.pass(this.rays, this.b); B.t.value = this.b.texture; } else B.t.value = this.a.texture; B.d.value.set(1.3 / this.c.width, 0); this.pass(this.blur, this.c); B.t.value = this.c.texture; B.d.value.set(0, 1.3 / this.c.height); this.pass(this.blur, this.d); }
    this.shocks.forEach((s, i) => { s.t += dt; const k = Math.max(0, 1 - s.t / .55); this.u.sh.value[i].set(s.x || 0, s.y || 0, s.t * 1.9, k * k * (s.p || 0)); });
    this.u.t.value = this.main.texture; this.u.b1.value = this.a.texture; this.u.b2.value = this.d.texture; this.u.asp.value = this.w / this.h; this.pass(this.comp, null);
  }
}
