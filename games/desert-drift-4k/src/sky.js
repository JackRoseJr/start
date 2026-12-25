/* Air, sun, clouds, stars. The air is worked out from how light scatters in it, once per course, on the graphics card.
   Produced by Jack Orville Rose Jr. */
import { THREE, U, GL_SHARED, noiseTex, emptyTex } from './core.js';
const FS = `out vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
const ATM = /* glsl */`precision highp float; in vec2 vUv; out vec4 o; uniform vec3 uSun; uniform vec4 uAir; uniform vec3 uDust;
const float RG=6360., RT=6460.; const vec3 BR=vec3(5.8,13.5,33.1)*1e-3;
vec2 sph(vec3 p, vec3 d, float r){ float b=dot(p,d), c=dot(p,p)-r*r, h=b*b-c; if(h<0.) return vec2(1e9,-1e9); h=sqrt(h); return vec2(-b-h,-b+h); }
vec3 dens(float h){ return vec3(exp(-h/8.), exp(-h/uAir.y), max(0.,1.-abs(h-25.)/15.)); }
vec3 ext(vec3 d){ return BR*d.x + uAir.x*(vec3(1.)+uDust)*4.4e-3*d.y + vec3(.65,1.88,.085)*1e-3*d.z; }
vec3 toSun(vec3 p){ float t=sph(p,uSun,RT).y; vec2 g=sph(p,uSun,RG-2.); if(g.x>0.&&g.x<1e8) return vec3(0.); vec3 a=vec3(0.); for(int i=0;i<10;i++){ vec3 q=p+uSun*t*(float(i)+.5)/10.; a+=dens(length(q)-RG)*t/10.; } return exp(-ext(vec3(1.,0.,0.))*a.x-uAir.x*(vec3(1.)+uDust)*4.4e-3*a.y-vec3(.65,1.88,.085)*1e-3*a.z); }
void main(){ float v=vUv.y*2.-1.; float el=max(sign(v)*v*v*1.5707963,.0015); float az=(vUv.x-.5)*6.2831853; vec3 d=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az)); vec3 p=vec3(0.,RG+.35,0.); float t=sph(p,d,RT).y; float mu=dot(d,uSun);
 float pr=.0596831*(1.+mu*mu), g=uAir.z, pm=.0795775*(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5); pm=mix(pm,.0795775*(1.-.09)/pow(1.09-.6*mu,1.5),.35);
 vec3 T=vec3(1.),L=vec3(0.); float prev=0.; for(int i=0;i<40;i++){ float x=(float(i)+1.)/40.; float s=t*x*x; float ds=s-prev; float m=(s+prev)*.5; prev=s; vec3 q=p+d*m; vec3 dn=dens(length(q)-RG); vec3 e=ext(dn); vec3 st=exp(-e*ds); vec3 S=toSun(q); vec3 sc=BR*dn.x*pr+uAir.x*4.4e-3*dn.y*pm*vec3(1.,.97,.9); vec3 ms=(BR*dn.x+uAir.x*4.4e-3*dn.y*vec3(1.,.95,.86))*.0795775*uAir.w; vec3 li=S*sc+(S*.55+.45*toSun(vec3(0.,length(q)+6.,0.)))*ms; L+=T*li*(1.-st)/max(e,1e-6); T*=st; }
 o=vec4(L,1.); }`;
const DOME = /* glsl */`precision highp float; precision highp sampler2D; in vec3 vD; out vec4 o; uniform sampler2D uCloud,uMilky; uniform float uE,uSunAz,uStars,uDisc,uCloudAmt,uCloudHaze,uForEnv; uniform vec3 uSunC,uSkyAmb,uGroundC,uHigh; ${GL_SHARED}
float h13(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
vec3 stars(vec3 d, float K, float th){ vec3 p=d*K; vec3 b=floor(p); vec3 s=vec3(0.); for(int i=0;i<8;i++){ vec3 c=b+vec3(i&1,(i>>1)&1,(i>>2)&1)-.0; vec3 h=h33(c+K); if(h.x<th) continue; vec3 q=normalize(c+h.yzx*.8-.4); float a=length(q-d)*K; float m=pow((h.x-th)/(1.-th),5.); float px=length(fwidth(d))*K; float r=max(.030+.030*m,px*.62); float e=exp(-a*a/(r*r))*(.10+2.6*m)*min(1.,.0022/(r*r)); float tw=1.+.35*sin(uTime*(3.+5.*h.y)+h.z*40.)*(1.-.6*q.y); s+=e*tw*mix(vec3(1.,.78,.58),vec3(.68,.82,1.15),h.z); } return s; }
void main(){ vec3 d=normalize(vD); vec3 c=atmAt(d); float el=asin(clamp(d.y,-1.,1.)); float az=atan(d.z,d.x);
 float mu=dot(d,uSunDir);
 if(d.y>-.02&&uStars>0.){ float ext=smoothstep(-.01,.35,d.y); vec2 mv=vec2(fract((az)*.15915494+.5+.12), 1.-pow(max(el,0.)*.63661977,1./1.55)); vec3 mw=textureLod(uMilky,mv,0.).rgb; mw*=mw; c+=(stars(d,90.,.955)*1.25+stars(d,210.,.91)*.75+mw*vec3(.62,.68,.85)*.24)*uStars*ext; }
 if(uDisc>0.&&uForEnv<.5){ if(uStars>0.){ float r=.0125; vec3 x=normalize(cross(uSunDir,vec3(0.,1.,0.))), y=cross(x,uSunDir); vec2 q=vec2(dot(d,x),dot(d,y))/r; float l=length(q); float m=smoothstep(1.02,.97,l)*step(0.,mu); if(m>0.){ float n=texture(uNoise,q*.11+.3).r, n2=texture(uNoise,q*.45).g; float mare=smoothstep(.45,.62,n); vec3 mc=vec3(1.,.97,.9)*(1.-.42*mare)*(.82+.3*n2)*(1.-.18*l*l); c=mix(c,mc*uDisc,m); } c+=uSunC*.0016*(pow(max(mu,0.),900.)*5.+pow(max(mu,0.),90.)*.8); }
  else { float a=acos(min(mu,1.)); float s=smoothstep(.0088,.0066,a); c+=uSunC*uDisc*s*step(-.02,d.y); c+=uSunC*(.34*exp(-a*70.)+.060*exp(-a*20.)+.010*exp(-a*8.)); } }
 if(el>0.&&uCloudAmt>0.){ float vv=1.-pow(el*.63661977,1./1.55); float u=fract((az-uSunAz)*.15915494+.5); vec4 k=textureLod(uCloud,vec2(u,vv),0.); k.r*=k.r; k.g=k.b*k.b; float a=k.a*uCloudAmt; float haze=smoothstep(.02,.22,el); a*=mix(1.-uCloudHaze,1.,haze);
   float hg=.35+.9*pow(max(mu,0.),4.)+2.6*pow(max(mu,0.),40.); vec3 lit=uHigh*k.r*1.108*hg*.62+mix(uSkyAmb,vec3(dot(uSkyAmb,vec3(.34))),.45)*k.g*1.9; lit=mix(mix(lit,c,.72),lit,haze); c=mix(c,lit,a); }
 if(uForEnv>.5&&d.y<0.) c=mix(c,uGroundC,smoothstep(0.,-.06,d.y)); if(uForEnv>.5) c=min(c,vec3(14.));
 o=vec4(c*uE,1.); }`;
export class Sky {
  constructor(r) {
    this.r = r; this.rt = new THREE.WebGLRenderTarget(512, 384, { type: THREE.HalfFloatType, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter, depthBuffer: false }); this.rt.texture.wrapS = THREE.RepeatWrapping; this.rt.texture.generateMipmaps = false;
    this.atm = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'in vec3 position; in vec2 uv;' + FS, fragmentShader: ATM, uniforms: { uSun: { value: new THREE.Vector3() }, uAir: { value: new THREE.Vector4() }, uDust: { value: new THREE.Vector3() } }, depthTest: false, depthWrite: false });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.atm); this.quad.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(this.quad); this.qc = new THREE.Camera();
    this.u = { uCloud: { value: emptyTex }, uMilky: { value: emptyTex }, uE: { value: 1 }, uSunAz: { value: 0 }, uStars: { value: 0 }, uDisc: { value: 1 }, uCloudAmt: { value: 0 }, uCloudHaze: { value: .8 }, uForEnv: { value: 0 }, uSunC: { value: new THREE.Vector3() }, uHigh: { value: new THREE.Vector3() }, uSkyAmb: { value: new THREE.Vector3() }, uGroundC: { value: new THREE.Vector3() } };
    const vs = 'in vec3 position; uniform mat4 projectionMatrix, viewMatrix; out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }';
    this.mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vs, fragmentShader: DOME, uniforms: { ...U, ...this.u }, side: THREE.BackSide, depthWrite: false, depthFunc: THREE.LessEqualDepth });
    this.dome = new THREE.Mesh(new THREE.IcosahedronGeometry(10, 5), this.mat); this.dome.frustumCulled = false; this.dome.renderOrder = 50; this.pm = new THREE.PMREMGenerator(r); this.cache = {};
  }
  /* L: the course's light. Returns the sun's colour at the ground */
  set(L, sunDir, cloud, milky) {
    const a = this.atm.uniforms; a.uSun.value.copy(sunDir); a.uAir.value.set(L.dusty, L.dustH || 1.6, .78, L.multi || 1.1); a.uDust.value.fromArray(L.dustTint || [0, .12, .35]);
    const keep = this.r.getRenderTarget(); this.r.setRenderTarget(this.rt); this.quad.material = this.atm; this.r.render(this.qs, this.qc); this.r.setRenderTarget(keep); U.uAtm.value = this.rt.texture;
    // read it back to know the light
    const W = 512, H = 384, px = new Uint16Array(W * H * 4); this.r.readRenderTargetPixels(this.rt, 0, 0, W, H, px); const f = THREE.DataUtils.fromHalfFloat, amb = [0, 0, 0]; let ws = 0; for (let j = H / 2; j < H; j += 6) for (let i = 0; i < W; i += 16) { const v = (j + .5) / H * 2 - 1, el = v * v * Math.PI / 2, w = Math.cos(el) * Math.sin(el) * v; ws += w; for (let c = 0; c < 3; c++) amb[c] += f(px[(j * W + i) * 4 + c]) * w; } for (let c = 0; c < 3; c++) amb[c] /= ws;
    const T = this.sunThrough(sunDir, L), E = L.sunE, sun = T.map((v, i) => v * E * (L.sunTint ? L.sunTint[i] : 1)); this.amb = amb; this.sunC = sun; const lum = E; 
    // the picture in uAtm is per unit of sunlight: scale it once here by drawing it again
    this.scale(lum, L.skyTint || [1, 1, 1], L.airglow || [0, 0, 0]); for (let c = 0; c < 3; c++) this.amb[c] = amb[c] * lum * (L.skyTint ? L.skyTint[c] : 1) + (L.airglow ? L.airglow[c] : 0);
    const u = this.u; u.uCloud.value = cloud || emptyTex; u.uCloudAmt.value = cloud ? L.clouds : 0; u.uCloudHaze.value = L.cloudHaze ?? .85; u.uMilky.value = milky || emptyTex; u.uStars.value = L.stars || 0; u.uDisc.value = L.disc ?? 14; u.uSunC.value.fromArray(sun); u.uHigh.value.fromArray(sun.map((v, i) => E * (L.sunTint ? L.sunTint[i] : 1) * Math.pow(T[i], L.high ?? .45))); u.uSkyAmb.value.fromArray(this.amb); u.uSunAz.value = Math.atan2(sunDir.z, sunDir.x);
    return sun;
  }
  scale(k, tint, glow) {
    if (!this.rt2) { this.rt2 = this.rt.clone(); this.rt2.texture.wrapS = THREE.RepeatWrapping; this.sm = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'in vec3 position; in vec2 uv;' + FS, fragmentShader: 'precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t; uniform vec3 k,g; void main(){ float v=max(vUv.y*2.-1.,0.); o=vec4(texture(t,vUv).rgb*k+g*(.35+1.2*exp(-v*v*9.)),1.); }', uniforms: { t: { value: null }, k: { value: new THREE.Vector3() }, g: { value: new THREE.Vector3() } }, depthTest: false, depthWrite: false }); }
    this.sm.uniforms.t.value = this.rt.texture; this.sm.uniforms.k.value.set(k * tint[0], k * tint[1], k * tint[2]); this.sm.uniforms.g.value.fromArray(glow); this.quad.material = this.sm; const keep = this.r.getRenderTarget(); this.r.setRenderTarget(this.rt2); this.r.render(this.qs, this.qc); this.r.setRenderTarget(keep); U.uAtm.value = this.rt2.texture;
  }
  sunThrough(s, L) { // same sums as the shader, straight up the sun's line
    const RG = 6360, RT = 6460, h0 = .35; const b = (RG + h0) * s.y, t = -b + Math.sqrt(b * b + RT * RT - (RG + h0) ** 2), d = [0, 0, 0]; for (let i = 0; i < 40; i++) { const m = t * (i + .5) / 40, y = RG + h0 + s.y * m, r = Math.sqrt(y * y + (m * m) * (1 - s.y * s.y)) - RG; d[0] += Math.exp(-r / 8) * t / 40; d[1] += Math.exp(-r / (L.dustH || 1.6)) * t / 40; d[2] += Math.max(0, 1 - Math.abs(r - 25) / 15) * t / 40; }
    const D = L.dustTint || [0, .12, .35]; return [5.8, 13.5, 33.1].map((v, i) => Math.exp(-v * 1e-3 * d[0] - L.dusty * (1 + D[i]) * 4.4e-3 * d[1] - [.65, 1.88, .085][i] * 1e-3 * d[2]));
  }
  environment(ground) { const s = new THREE.Scene(), u = this.u; u.uGroundC.value.fromArray(ground); u.uForEnv.value = 1; const m = this.dome.clone(); s.add(m); const e = this.pm.fromScene(s, 0, .1, 100); u.uForEnv.value = 0; if (this.env) this.env.dispose(); this.env = e; return e.texture; }
}
