// Light in the landscape: mountain shadows, sunbeams and glow in the air, contact shadows, firelight shadows.
import * as THREE from 'three';
import { U, COMMON, pass, blit, RT } from './gfx.js';
import { clamp, ss } from './util.js';

// ------------------------------------------------------------------ how high the shadow of the range reaches, everywhere
export class Horizon {
  constructor(r, mt) {
    this.r = r; const n = mt.n, a = new Uint16Array(n * n); for (let i = 0; i < n * n; i++) a[i] = THREE.DataUtils.toHalfFloat(mt.h[i]); const t = new THREE.DataTexture(a, n, n, THREE.RedFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
    this.rt = RT(512, 512, { format: THREE.RedFormat }); U.uHz.value = this.rt.texture; this.y = 0; this.d = new THREE.Vector3(9, 9, 9);
    this.m = pass(`uniform sampler2D uH;uniform vec4 uL;void main(){vec2 p=(vUv*2.-1.)*6144.;float r=length(p);float tn=uL.z+uL.w*(1.-smoothstep(1000.,2300.,r));float m=-900.,t=26.;for(int i=0;i<84;i++){vec2 q=(p+uL.xy*t)/12288.+.5;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)break;m=max(m,textureLod(uH,q,0.).r-t*tn);t*=1.067;}o=vec4(m,0.,0.,1.);}`, { uH: { value: t }, uL: { value: new THREE.Vector4() } });
  }
  update(dir, force) { // a slice per frame; the sun moves slowly
    const S = 8, l = Math.hypot(dir.x, dir.z) || 1, el = Math.asin(clamp(dir.y, -1, 1)); this.m.uniforms.uL.value.set(dir.x / l, dir.z / l, Math.tan(Math.max(el, .006)), .40); // the valley floor keeps its light until the sun is nearly down
    const t = this.rt, n = 512, k = force ? S : 1; for (let i = 0; i < k; i++) { t.scissorTest = true; t.scissor.set(0, this.y * n / S, n, n / S); blit(this.r, this.m, t); this.y = (this.y + 1) % S; } t.scissorTest = false;
  }
}

const VIEW = `uniform sampler2D uD,uSh;uniform vec2 uNF,uPx,uTan;uniform mat4 uCW,uShM;
float lz(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
vec3 P(vec2 u){float z=lz(textureLod(uD,u,0.).r);return vec3((u*2.-1.)*uTan*z,-z);}
float ups(vec4 v){return dot(v,vec4(255./256.,255./65536.,255./16777216.,1./16777216.));}
float sunAt(vec3 w){vec3 s=(uShM*vec4(w,1.)).xyz;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998||s.z>1.)return 1.;return step(s.z,ups(textureLod(uSh,s.xy,0.)));}
float ignv(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`;
export class NearLight { // the three half and third size passes that read depth
  constructor(DU) {
    const I = new THREE.Matrix4(); this.S = { uSh: { value: null }, uTan: { value: new THREE.Vector2() }, uCW: { value: I.clone() }, uShM: { value: I.clone() } }; const S = this.S;
    // r: ambient occlusion, g: depth, b: how much light is left after contact and firelight shadows
    this.ao = pass(VIEW + `uniform vec3 uLv,uE;uniform vec4 uFp;uniform float uFi;
void main(){vec3 p=P(vUv);if(-p.z>220.){o=vec4(1.,1.,1.,1.);return;}vec3 a=P(vUv+vec2(uPx.x,0.))-p,b=p-P(vUv-vec2(uPx.x,0.)),c=P(vUv+vec2(0.,uPx.y))-p,d=p-P(vUv-vec2(0.,uPx.y));vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(d.z)?c:d;vec3 n=normalize(cross(dx,dy));
 float j=ignv(gl_FragCoord.xy),an=j*6.2831,s=0.,s2=0.;float R=mix(.55,1.6,smoothstep(3.,40.,-p.z));float rp=clamp(R/(-p.z*uTan.y)*.5,uPx.y*3.,.16);
 for(int i=0;i<14;i++){float f=(float(i)+.6)/14.;float t=an+float(i)*2.39996;vec2 u=vUv+vec2(cos(t)*uTan.y/uTan.x,sin(t))*rp*sqrt(f);vec3 v=P(u)-p;float vv=dot(v,v);float w=max(0.,1.-vv/(R*R));s+=max(0.,dot(v,n)-.025-.0012*-p.z)/(sqrt(vv)+.03)*w;}
 float ao=pow(clamp(1.-s/14.*2.2,0.,1.),1.35);float f=1.;
 if(uE.z>0.&&-p.z<56.&&-p.z>.55){float nl=max(dot(n,uLv),.30);vec3 w=(uCW*vec4(p+n*.035,1.)).xyz;if(dot(n,uLv)>-.25&&sunAt(w)>.5){float len=mix(.20,1.5,smoothstep(1.,30.,-p.z)),bi=.010+.0022*-p.z,th=.16+.022*-p.z,oc=0.;for(int i=0;i<12;i++){float k=(float(i)+j)/12.;vec3 q=p+uLv*len*k*k+uLv*bi;vec2 u=q.xy/(-q.z*uTan)*.5+.5;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)break;float dz=-q.z-lz(textureLod(uD,u,0.).r);if(dz>bi*.6&&dz<th){oc=1.-k*.55;break;}}f*=mix(1.,uE.y/(uE.y+uE.x*nl),oc*.9*(1.-smoothstep(40.,56.,-p.z)));}}
 if(uFi>0.){vec3 r=uFp.xyz-p;float D=length(r);if(D<uFp.w&&D>.3){r/=D;float nl=.25+.75*max(dot(n,r),0.),Ef=uFi*nl*pow(D,-1.6)*(1.-smoothstep(uFp.w*.6,uFp.w,D)),oc=0.;float bi=.02+.004*-p.z;for(int i=0;i<16;i++){float k=(float(i)+j)/16.;k=.03+k*.90;vec3 q=p+r*D*k+n*bi;if(q.z>-.1)break;vec2 u=q.xy/(-q.z*uTan)*.5+.5;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)break;float dz=-q.z-lz(textureLod(uD,u,0.).r);if(dz>bi&&dz<.42){oc=1.-smoothstep(.55,1.,k)*.7;break;}}f*=mix(1.,(uE.y+.02)/(uE.y+.02+Ef),oc*.88);}}
 o=vec4(ao,-p.z/220.,f,1.);}`, { ...DU, ...S, uLv: { value: new THREE.Vector3(0, 1, 0) }, uE: { value: new THREE.Vector3() }, uFp: { value: new THREE.Vector4() }, uFi: { value: 0 } });
    this.blur = pass(`uniform sampler2D uT;uniform vec2 uS;void main(){vec4 c=textureLod(uT,vUv,0.);vec2 s=c.rb;float w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec4 q=textureLod(uT,vUv+uS*float(i),0.);float k=exp(-abs(q.g-c.g)/(c.g*.03+.0004))*(1.-abs(float(i))*.18);s+=q.rb*k;w+=k;}o=vec4(s.x/w,c.g,s.y/w,1.);}`, { uT: { value: null }, uS: { value: new THREE.Vector2() } });
    // light scattered on its way to the eye: sunbeams from the shadow map, halos round fires and lamps
    this.vol = pass('uniform vec3 uCP;\n#define cameraPosition uCP\n' + COMMON + VIEW + `uniform vec4 uV,uPL[3];uniform vec3 uPC[3];uniform float uN,uPG;
void main(){float z=lz(textureLod(uD,vUv,0.).r);vec3 rv=vec3((vUv*2.-1.)*uTan,-1.);float L=z*length(rv);vec3 rd=normalize(mat3(uCW)*rv);float cab=inCab(uCP);
 float Lm=min(L,58.);float j=ignv(gl_FragCoord.xy);float mu=dot(rd,uLightDir);float ph=.05+.34*pow(.5+.5*mu,4.)+.70*pow(max(mu,0.),18.);float S=0.,C=0.,T=1.;vec3 sun=uSunCol;float cl=cloudShade(uCP+rd*min(Lm,30.));
 if(uV.x+uV.y+uV.w>0.&&sun.g>.002){float pt=0.;for(float i=0.;i<uN;i++){float k=(i+j)/uN;float t=Lm*pow(k,1.35);float dt=t-pt;pt=t;vec3 p=uCP+rd*t;float ic=inCab(p);float nz=textureLod(uNoise,p.xz*.017+vec2(p.y*.021,uTime*.0035),0.).r;float d=uV.x+uV.y*exp(-max(p.y-uV.z,0.)*.17)*(.15+1.7*nz*nz)+uV.w*textureLod(uCanopy,p.xz/1024.+.5,3.).r*(.35+1.3*nz);d=mix(d,.085*(.35+1.3*nz),ic);float v=sunAt(p)*(1.-smoothstep(38.,58.,t)*.75);S+=d*v*dt*T;C+=d*dt*T;T*=exp(-d*dt*.6);}float r=S/max(C,1e-5);S*=mix(1.,.30+1.15*r,smoothstep(.0,.05,uV.w)*(1.-cab));}
 vec3 c=sun*ph*S*cl*.55;
 for(int i=0;i<3;i++){if(uPC[i].r<=0.)continue;vec3 q=uCP-uPL[i].xyz;float b=dot(rd,q),h=sqrt(max(dot(q,q)-b*b,.0025));float I=(atan((L+b)/h)-atan(b/h))/h;float sm=abs(uPIn[i]-cab)>.5?.10:1.;c+=uPC[i]*I*uPG*sm*exp(-h*h*.16)*smoothstep(uPL[i].w*3.2,uPL[i].w,length(q));}
 o=vec4(min(c,vec3(20.)),z/220.);}`, { ...U, ...DU, ...S, uCP: { value: new THREE.Vector3() }, uV: { value: new THREE.Vector4() }, uPL: { value: [0, 1, 2].map(() => new THREE.Vector4()) }, uPC: { value: [0, 1, 2].map(() => new THREE.Vector3()) }, uN: { value: 24 }, uPG: { value: .004 } });
    this.vblur = pass(`uniform sampler2D uT;uniform vec2 uS;void main(){vec4 c=textureLod(uT,vUv,0.);vec3 s=c.rgb;float w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec4 q=textureLod(uT,vUv+uS*float(i),0.);float k=exp(-abs(q.a-c.a)/(c.a*.10+.002))*exp(-float(i*i)*.14);s+=q.rgb*k;w+=k;}o=vec4(s/w,c.a);}`, { uT: { value: null }, uS: { value: new THREE.Vector2() } });
  }
  dispose() { for (const k of ['a1', 'a2', 'v1', 'v2']) this[k]?.dispose(); }
  resize(W, H, vd) { this.dispose(); const hw = W >> 1, hh = H >> 1; this.a1 = RT(hw, hh); this.a2 = RT(hw, hh); const vw = Math.max(8, Math.round(W / vd)), vh = Math.max(8, Math.round(H / vd)); this.v1 = RT(vw, vh); this.v2 = RT(vw, vh); }
  render(r, cam, D, env) { // env: { L: DirectionalLight, sunV, E, fire, vol, lights }
    const T = Math.tan(cam.fov * Math.PI / 360), S = this.S; S.uTan.value.set(T * cam.aspect, T); S.uCW.value.copy(cam.matrixWorld); const sh = env.L.shadow; S.uSh.value = sh.map?.texture || null; S.uShM.value.copy(sh.matrix); const { a1, a2, v1, v2 } = this; D.uPx.value.set(1 / a1.width, 1 / a1.height);
    if (env.ao) { const m = this.ao.uniforms; m.uLv.value.copy(env.sunV); m.uE.value.copy(env.E); if (!S.uSh.value) m.uE.value.z = 0; m.uFp.value.copy(env.fire); m.uFi.value = env.fireI; blit(r, this.ao, a1); const q = this.blur.uniforms; q.uT.value = a1.texture; q.uS.value.set(1 / a1.width, 0); blit(r, this.blur, a2); q.uT.value = a2.texture; q.uS.value.set(0, 1 / a1.height); blit(r, this.blur, a1); }
    if (env.steps && S.uSh.value) { const u = this.vol.uniforms; u.uCP.value.copy(cam.position); u.uV.value.copy(env.vol); u.uN.value = env.steps; u.uPG.value = env.glow; env.lights.forEach((l, i) => { u.uPL.value[i].set(l.position.x, l.position.y, l.position.z, l.distance); u.uPC.value[i].set(l.color.r, l.color.g, l.color.b).multiplyScalar(l.intensity); }); D.uPx.value.set(1 / v1.width, 1 / v1.height); blit(r, this.vol, v1); const q = this.vblur.uniforms; for (const s of [1, 2.2]) { q.uT.value = v1.texture; q.uS.value.set(s / v1.width, 0); blit(r, this.vblur, v2); q.uT.value = v2.texture; q.uS.value.set(0, s / v1.height); blit(r, this.vblur, v1); } return v1.texture; }
    return null;
  }
}
