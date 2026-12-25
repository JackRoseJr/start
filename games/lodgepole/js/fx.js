// Fire, smoke, sparks, rain, snow, falling leaves.
import * as THREE from 'three';
import { U, COMMON } from './gfx.js';
import { rng, lerp, clamp } from './util.js';
const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
export class Particles { // kinds: 0 smoke, 1 spark, 2 chip, 3 snow or dust puff, 4 drop, 5 fly
  constructor(scene, cap = 900) {
    this.cap = cap; this.p = []; const g = quad(); this.a = new Float32Array(cap * 4); this.b = new Float32Array(cap * 4); this.c = new Float32Array(cap * 2); this.A = new THREE.InstancedBufferAttribute(this.a, 4); this.B = new THREE.InstancedBufferAttribute(this.b, 4); this.C = new THREE.InstancedBufferAttribute(this.c, 2); g.setAttribute('a', this.A); g.setAttribute('b', this.B); g.setAttribute('c', this.C); this.g = g;
    const m = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: COMMON + 'attribute vec4 a,b;attribute vec2 c;varying vec2 u;varying vec4 vB;varying vec2 vC;varying vec3 vWP;varying vec3 vL;void main(){u=position.xy;vB=b;vC=c;vec4 mv=viewMatrix*vec4(a.xyz,1.);float cs=cos(c.y),sn=sin(c.y);mv.xy+=mat2(cs,sn,-sn,cs)*position.xy*a.w;vWP=a.xyz;float i=inCab(a.xyz);vL=mix(textureLod(uSky,vec2(.5,.93),0.).rgb*1.2+uSunCol*.16*cloudShade(a.xyz),vec3(cabAmb(a.xyz)*.6),i);gl_Position=projectionMatrix*mv;}', fragmentShader: COMMON + 'varying vec2 u;varying vec4 vB;varying vec2 vC;varying vec3 vWP,vL;void main(){float r=length(u);if(r>1.)discard;float k=vC.x;vec3 col=vB.rgb;float a=vB.a;if(k<.5||(k>2.5&&k<3.5)){float n=textureLod(uNoise,u*.16+vC.y*.31,0.).r*.7+textureLod(uNoise,u*.42+vC.y,0.).g*.3;a*=smoothstep(1.,.15,r+(n-.5)*.9);col*=vL;}else if(k<1.5){a*=smoothstep(1.,0.,r);gl_FragColor=vec4(col*a,a*.2);return;}else{a*=step(max(abs(u.x),abs(u.y)*(k>3.5?.4:1.8)),.7);col*=vL;}if(a<.003)discard;col=fogIt(col,vWP);gl_FragColor=vec4(col*a,a);}' }); this.m = new THREE.Mesh(g, m); this.m.frustumCulled = false; this.m.renderOrder = 30; scene.add(this.m);
  }
  add(o) { if (this.p.length >= this.cap) this.p.shift(); this.p.push({ k: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: .1, gs: 0, life: 1, t: 0, r: .5, g: .5, b: .5, a: .5, rot: Math.random() * 6.28, vr: 0, gr: 0, dr: .6, wind: 0, ...o }); }
  burst(n, f) { for (let i = 0; i < n; i++) this.add(f(i)); }
  update(dt, cam) { const w = U.uWind.value; let n = 0; const q = this.p; for (let i = q.length - 1; i >= 0; i--) { const p = q[i]; p.t += dt; if (p.t > p.life) { q.splice(i, 1); continue; } const d = Math.exp(-p.dr * dt); p.vx *= d; p.vz *= d; p.vy = p.vy * d - p.gr * dt; p.x += (p.vx + w.x * w.z * p.wind) * dt; p.y += p.vy * dt; p.z += (p.vz + w.y * w.z * p.wind) * dt; p.s += p.gs * dt; p.rot += p.vr * dt; p.d = (p.x - cam.x) ** 2 + (p.y - cam.y) ** 2 + (p.z - cam.z) ** 2; } q.sort((a, b) => b.d - a.d); for (const p of q) { const f = p.t / p.life, al = p.a * Math.min(1, f * (p.k === 0 ? 6 : 30)) * (1 - f * f); this.a.set([p.x, p.y, p.z, p.s], n * 4); this.b.set([p.r, p.g, p.b, al], n * 4); this.c[n * 2] = p.k; this.c[n * 2 + 1] = p.rot; n++; } this.g.instanceCount = n; this.m.visible = n > 0; for (const [A, s] of [[this.A, 4], [this.B, 4], [this.C, 2]]) { A.clearUpdateRanges(); A.addUpdateRange(0, n * s); A.needsUpdate = true; } }
}
const FB = { value: 4 }; export { FB };
export function flame(w, h) { // upright flame facing the camera
  const u = { uTime: U.uTime, uI: { value: 1 }, uB: FB, uS: { value: Math.random() * 50 }, uNoise: U.uNoise }; const g = new THREE.PlaneGeometry(1, 1); g.translate(0, .5, 0); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: `varying vec2 v;void main(){v=uv;vec4 o=modelMatrix*vec4(0.,0.,0.,1.);vec3 r=normalize(vec3(viewMatrix[0].x,0.,viewMatrix[2].x));vec3 p=o.xyz+r*position.x*${w.toFixed(3)}+vec3(0.,position.y*${h.toFixed(3)},0.);vec3 t=normalize(cameraPosition-o.xyz);p+=t*.03;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `varying vec2 v;uniform float uTime,uI,uS,uB;uniform sampler2D uNoise;void main(){vec2 p=vec2(v.x-.5,v.y);float t=uTime+uS;float n=texture2D(uNoise,vec2(p.x*.42+uS*.1,p.y*.30-t*.42)).r*.6+texture2D(uNoise,vec2(p.x*.9+uS*.3,p.y*.62-t*.80)).g*.4;p.x+=(n-.5)*.62*p.y;float hh=.62+.38*uI;float y=p.y/hh;float wd=.30*pow(max(1.-y,0.),.72)*(1.-exp(-y*9.-.35));float d=1.-abs(p.x)/max(wd,.001);float f=clamp(d*1.6,0.,1.)*smoothstep(.12,.62,n+.42*(1.-y))*step(0.,y)*smoothstep(0.,.06,y+.03);float c=clamp(f*(1.35-y*.75),0.,1.);vec3 col=mix(vec3(1.,.10,.012),vec3(1.,.42,.07),smoothstep(.12,.5,c));col=mix(col,vec3(1.,.78,.34),smoothstep(.5,.95,c));gl_FragColor=vec4(col*f*c*uI*uB,1.);}` })); m.userData.u = u; m.renderOrder = 28; m.frustumCulled = false; return m; }
export class Fire { // logs plus flames plus smoke and sparks
  constructor(size = 1) { this.g = new THREE.Group(); this.f = []; this.size = size; const n = 4; for (let i = 0; i < n; i++) { const f = flame(.62 * size * (i ? .72 : 1), .95 * size * (i ? .62 : 1)); const a = i * 2.1; f.position.set(i ? Math.cos(a) * .15 * size : 0, .02, i ? Math.sin(a) * .15 * size : 0); this.f.push(f); this.g.add(f); } this.acc = 0; this.set(0); }
  set(v) { this.v = v; this.g.visible = v > .01; this.f.forEach((f, i) => { f.userData.u.uI.value = clamp(v * (i ? .9 : 1.05)); f.visible = v > i * .18; }); }
  emit(ps, pos, dt, smoke = 1) { if (this.v <= .01) return; this.acc += dt * this.v; while (this.acc > .11) { this.acc -= .11; const s = this.size; if (smoke) ps.add({ k: 0, x: pos.x + (Math.random() - .5) * .2 * s, y: pos.y + .75 * s, z: pos.z + (Math.random() - .5) * .2 * s, vy: .75 + Math.random() * .4, vx: (Math.random() - .5) * .15, vz: (Math.random() - .5) * .15, s: .10 * s, gs: .24, life: 4.5, r: .36, g: .36, b: .38, a: .17 * smoke, wind: 1.6, vr: .3, dr: .12 }); if (Math.random() < .35) ps.add({ k: 1, x: pos.x + (Math.random() - .5) * .25 * s, y: pos.y + .3 * s, z: pos.z + (Math.random() - .5) * .25 * s, vy: 1.1 + Math.random() * 1.2, vx: (Math.random() - .5) * .6, vz: (Math.random() - .5) * .6, s: .010 + Math.random() * .008, life: .8 + Math.random() * 1.3, r: 3.2, g: 1.1, b: .2, a: 1, wind: 1, dr: .4, gr: -.2 }); } }
}
export class Weather { // rain streaks, snowflakes, drifting leaves; wraps around the camera
  constructor(scene) {
    const mk = (n, R, H, kind) => { const g = quad(); const o = new Float32Array(n * 4), r = rng(kind * 31 + 5); for (let i = 0; i < n * 4; i++) o[i] = r(); g.setAttribute('o', new THREE.InstancedBufferAttribute(o, 4)); g.instanceCount = 0; const u = { ...U, uAmt: { value: 0 }, uT: { value: 0 }, uOff: { value: new THREE.Vector3() } }; const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, defines: { K: kind }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: COMMON + `attribute vec4 o;uniform float uT;uniform vec3 uOff;varying vec2 u;varying float vA,vR;varying vec3 vWP,vL;void main(){u=position.xy;vR=o.w;vec3 B=vec3(${R}.*2.,${H}.,${R}.*2.);vec3 p=o.xyz*B+uOff*(.8+.4*o.w);
#if K==1
p.xz+=vec2(sin(uT*1.1+o.w*40.),cos(uT*.9+o.x*40.))*.35;
#elif K==2
p.xz+=vec2(sin(uT*1.6+o.w*40.),cos(uT*1.3+o.x*40.))*.55;
#endif
vec3 c=cameraPosition-vec3(${R}.,${H}.*.45,${R}.);p=mod(p-c,B)+c;vWP=p;vec3 d=p-cameraPosition;float L=length(d);vA=smoothstep(${R}.,${R}.*.55,L)*smoothstep(.25,.9,L);if(p.y<uCabB.w+.4){vec2 q=p.xz-uCab.xy;q=vec2(uCab.z*q.x-uCab.w*q.y,uCab.w*q.x+uCab.z*q.y);if(abs(q.x)<2.3&&q.y<4.4&&q.y>-2.4)vA=0.;}
vL=textureLod(uSky,vec2(.5,.93),0.).rgb*1.1+uSunCol*.18*cloudShade(p);
#if K==0
vec3 v=normalize(vec3(uWind.x*uWind.z*.22,-1.,uWind.y*uWind.z*.22));vec3 s=normalize(cross(v,d));p+=s*position.x*.0042*(1.+L*.06)+v*position.y*.26;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
#elif K==1
vec4 mv=viewMatrix*vec4(p,1.);mv.xy+=position.xy*(.009+.014*o.w)*(1.+L*.03);gl_Position=projectionMatrix*mv;
#else
float a=uT*(1.5+o.w*2.)+o.x*20.,b=uT*(1.2+o.y*2.)+o.z*20.;vec3 X=vec3(cos(a),sin(a)*.4,sin(a)),Y=normalize(cross(X,vec3(sin(b),cos(b),.3)));vec4 q=texture2D(uCanopy,p.xz/1024.+.5);vA*=smoothstep(.12,.5,q.g+textureLod(uCanopy,(p.xz+6.)/1024.+.5,2.).g);p+=(normalize(X)*position.x+Y*position.y)*.028;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
#endif
if(vA<.01)gl_Position=vec4(2.,2.,2.,1.);}`, fragmentShader: COMMON + `varying vec2 u;varying float vA,vR;varying vec3 vWP,vL;uniform vec3 uLeaf;void main(){
#if K==0
float a=(1.-abs(u.x))*(1.-u.y*u.y)*.42*vA;vec3 c=vL*1.45;
#elif K==1
float a=smoothstep(1.,.25,length(u))*.85*vA;vec3 c=vL*1.45;
#else
float e=length(u*vec2(1.15,1.));if(e>.95)discard;float a=step(.02,vA);vec3 c=uLeaf*(.6+.6*vR)*vL*.8*(1.-.25*smoothstep(.06,.0,abs(u.x)));
#endif
c=fogIt(c,vWP);gl_FragColor=vec4(c*a,a);}` })); m.frustumCulled = false; m.renderOrder = 35; m.visible = false; scene.add(m); return { m, g, u, n }; };
    this.rain = mk(5200, 14, 13, 0); this.snow = mk(9500, 13, 12, 1); this.leaf = mk(420, 16, 9, 2);
  }
  update(dt, rain, snow, leaves) { const w = U.uWind.value; const s = (q, a, vy, wk) => { q.m.visible = a > .01; q.g.instanceCount = Math.round(q.n * clamp(a)); q.u.uT.value += dt; const o = q.u.uOff.value; o.y -= vy * dt; o.x += w.x * w.z * wk * dt; o.z += w.y * w.z * wk * dt; }; s(this.rain, rain, 9.5, 2.1); s(this.snow, snow, 1.15 + snow * .5, 2.2); s(this.leaf, leaves * (.35 + w.z), .75, 1.5); }
}
