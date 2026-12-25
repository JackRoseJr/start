/* The desert floor: rings of mesh that follow the camera, fine near and coarse far, shaded per pixel.
   Produced by Jack Orville Rose Jr. */
import { THREE, U, patch, lin, emptyTex } from './core.js';
const N = 128;
function ring(hole) { // a grid of N x N cells round the middle, with a hole for the finer ring inside
  const p = [], ix = [], id = new Map(), h = N / 2, at = (i, j) => { const k = i * 1000 + j; if (!id.has(k)) { id.set(k, p.length / 3); p.push(i - h, 0, j - h); } return id.get(k); };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = i - h, b = j - h; if (hole && a >= -hole && a < hole && b >= -hole && b < hole) continue; const q = at(i, j), r = at(i + 1, j), s = at(i, j + 1), t = at(i + 1, j + 1); ix.push(q, s, t, q, t, r); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); return g;
}
export const GROUND_VERT = /* glsl */`
uniform highp sampler2D uTH,uFH; uniform vec4 uTC,uFC;
float hFetch(sampler2D t, vec2 q, vec2 lim){ vec2 b=floor(q), f=q-b; ivec2 i=ivec2(clamp(b,vec2(0.),lim-2.)); f=clamp(q-vec2(i),0.,1.); float a=texelFetch(t,i,0).r,c=texelFetch(t,i+ivec2(1,0),0).r,d=texelFetch(t,i+ivec2(0,1),0).r,e=texelFetch(t,i+ivec2(1,1),0).r; return mix(mix(a,c,f.x),mix(d,e,f.x),f.y); }
float heightAt(vec2 p){ vec2 sz=vec2(textureSize(uTH,0)); vec2 lo=uTC.xy, hi=lo+uTC.z*(sz-1.); vec2 e=min(p-lo,hi-p); float w=smoothstep(4.,55.,min(e.x,e.y)); float f=0.; if(w<1.) f=hFetch(uFH,(p-uFC.xy)/uFC.z,vec2(textureSize(uFH,0))); if(w<=0.) return f; return mix(f,hFetch(uTH,(p-lo)/uTC.z,sz),w); }
`;
const FP = /* glsl */`
uniform sampler2D uRD,uRip,uSandC,uSandN,uRoadC,uRoadN,uAltC,uAltN; uniform vec3 uSand,uSand2,uRoadCol,uAltCol,uGreen; uniform vec4 uRoadP,uMix,uCar[4],uCarS[4]; uniform vec3 uShore; uniform float uMirage,uNear;
vec3 gN; float gR,gAO,gWet;
vec3 surf(vec2 P, float dist, out vec3 nW, out float rough, out float ao, out float wet){
  vec4 g=groundAt(P); vec3 Ng=normalize(vec3(g.x,sqrt(max(.02,1.-g.x*g.x-g.y*g.y)),g.y)); float s=1.-Ng.y; ao=g.w; wet=0.;
  vec4 n1=texture(uNoise,P*.0043), n2=texture(uNoise,P*.027+.3), n3=texture(uNoise,P*.19+.6); vec2 rd=vec2(99.,9.); if(nearW(P)>.01) rd=texture(uRD,(P-uTR.xy)*uTR.zw).rg; float al=abs(rd.x);
  vec2 wd=uWind, wp=vec2(-wd.y,wd.x); vec2 q=vec2(dot(P,wd),dot(P,wp)); vec2 qw=q+(n2.xy-.5)*3.4; float lee=smoothstep(.02,.35,dot(Ng.xz,wd));
  float open=smoothstep(uRoadP.x-.4,uRoadP.x+2.6,al); float rp=uMix.x*smoothstep(.30,.12,s*(1.+lee*1.4))*mix(.35,1.,smoothstep(.25,.62,n2.b))*open; float f1=exp(-dist*.030), f2=exp(-dist*.0052);
  vec3 r1=texture(uRip,qw*vec2(.235,.215)).xyz, r2=texture(uRip,(q+(n1.xy-.5)*13.+(n2.xy-.5)*3.)*vec2(.040,.030)+.37).xyz; vec2 gw=(r1.xy*2.-1.)*rp*.62*f1+(r2.xy*2.-1.)*rp*.20*f2*smoothstep(.35,.65,n1.a); vec2 d=wd*gw.x+wp*gw.y;
  vec3 sn=texture(uSandN,P*.62).xyz; d+=(sn.xy*2.-1.)*.42*exp(-dist*.05);
  float gr=mix(texture(uSandC,P*.62).g,texture(uSandC,P*.137+.2).g,.4)/.115; vec3 c=uSand*mix(1.,gr,.12+.42*exp(-dist*.035)); c=mix(c,uSand2,smoothstep(.40,.78,n1.g)*.55); c*=mix(.88,1.10,n1.r)*mix(.95,1.04,n2.g); c*=mix(1.,.80+.34*r1.z,rp*.85*f1)*mix(1.,.93+.12*r2.z,rp*.8*f2*smoothstep(.35,.65,n1.a)); c*=1.+.07*lee; rough=.97;
  // second kind of ground, on the flats or on the steeps
  float flatb=smoothstep(uMix.w,uMix.w*.35,s); float am=uMix.y*smoothstep(.36,.60,n1.b*.75+n2.r*.35)*flatb; am=max(am,uMix.z*smoothstep(.13,.30,s+(n2.r-.5)*.12)); am*=smoothstep(uRoadP.x+.6,uRoadP.x+3.5,al);
  if(am>.004){ vec2 aq=P*uRoadP.w; vec3 ac=texture(uAltC,aq).rgb, ab=texture(uAltC,aq*.23+.41).rgb; vec3 an=texture(uAltN,aq).xyz; ac=mix(ac,ab,.28+.35*(1.-exp(-dist*.012))); am=smoothstep(.0,1.,am*1.7-.35+(an.z-.5)*.9*exp(-dist*.03)); c=mix(c,ac*uAltCol,am); d=mix(d,(an.xy*2.-1.)*1.05*exp(-dist*.02),am); rough=mix(rough,.9,am); }
  // the road
  float el=al-uRoadP.x+(n2.b-.5)*1.9+(n3.r-.5)*1.1; float rm=smoothstep(.55,-.75,el); if(rm>.002){ float dr=smoothstep(.50,.92,texture(uNoise,vec2(q.x*.008,q.y*.060)).g*.80+.36*smoothstep(uRoadP.x*.30,uRoadP.x,al)+.22*(n3.g-.5)+.12*(n2.a-.5)); rm*=1.-dr*uRoadP.z;
   vec2 rq=P*uRoadP.y; vec3 rc=texture(uRoadC,rq).rgb, rb=texture(uRoadC,rq*.19+vec2(.31,.77)).rgb, rn=texture(uRoadN,rq).xyz; float far=1.-exp(-dist*.02); rc=mix(rc,rb,.25+.35*far); rm=smoothstep(0.,1.,rm*1.8-.4+(rn.z-.5)*1.1*(1.-far));
   float w=0.; for(int k=0;k<3;k++){ float o=(float(k)-1.)*uRoadP.x*.42; float a=abs(rd.x-o); w+=exp(-pow((a-.88)/.42,2.)); } w=min(w,1.)*(.55+.7*n2.r); vec3 rcol=rc*uRoadCol*mix(1.,.80,w); rcol=mix(rcol,uSand*.92,.22*smoothstep(.4,.9,n3.b)*(1.-w)); rcol*=mix(.90,1.08,n1.r);
   c=mix(c,rcol,rm); d=mix(d,(rn.xy*2.-1.)*(1.-.45*w)*.95*exp(-dist*.022),rm); rough=mix(rough,mix(.93,.80,w),rm); }
  // wet sand and green at the water
  if(uShore.x>.5&&rd.y<3.){ float e=rd.y+(n2.g-.5)*.10; wet=smoothstep(1.13,1.02,e); float gn=smoothstep(1.05,1.14,e)*smoothstep(uShore.y,1.25,e+(n3.r-.5)*.5); c=mix(c,uGreen*mix(.55,1.35,n3.g)*mix(.8,1.2,gr*.6),gn*.72*smoothstep(.25,.6,n2.r+.12)); c*=mix(1.,.42,wet); rough=mix(rough,.28,wet); d*=1.-.7*wet; }
  // sand on the move, close to the ground
  float t=uTime; float st=texture(uNoise,vec2(q.x*.030-t*.34,q.y*.32+n1.r)).r*texture(uNoise,vec2(q.x*.012-t*.17,q.y*.085)).g; st=smoothstep(.30,.62,st)*uShore.z*smoothstep(260.,40.,dist)*(1.-wet)*smoothstep(3.,30.,dist); c=mix(c,uSand*1.12,st*.5); d*=1.-st*.5;
  for(int i=0;i<4;i++){ vec4 k=uCar[i]; if(k.w==0.&&k.z==0.) continue; vec2 v=P-k.xy; if(dot(v,v)>25.) continue; vec2 l=vec2(dot(v,k.zw),dot(v,vec2(-k.w,k.z))); vec2 b=abs(l)-uCarS[i].xy*.86; float o=length(max(b,0.))+min(max(b.x,b.y),0.); float a=(1.-smoothstep(-.35,.75,o))*exp(-uCarS[i].z*2.2); ao*=1.-.86*a; }
  nW=normalize(vec3(Ng.x+d.x*Ng.y,Ng.y,Ng.z+d.y*Ng.y)); return c; }
`;
export class Terrain {
  constructor(scene) {
    this.u = { uRip: { value: emptyTex }, uSandC: { value: emptyTex }, uSandN: { value: emptyTex }, uRoadC: { value: emptyTex }, uRoadN: { value: emptyTex }, uAltC: { value: emptyTex }, uAltN: { value: emptyTex }, uSand: { value: lin('#d9a566') }, uSand2: { value: lin('#c98d50') }, uRoadCol: { value: lin('#fff') }, uAltCol: { value: lin('#fff') }, uGreen: { value: lin('#3d5220') }, uRoadP: { value: new THREE.Vector4(10, .3, .8, .3) }, uMix: { value: new THREE.Vector4(1, 0, 0, .05) }, uShore: { value: new THREE.Vector3(0, 1.8, .5) }, uMirage: { value: 0 }, uNear: { value: 1 }, uCar: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) }, uCarS: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) } };
    const m = this.mat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }); this.mat.envMapIntensity = 1;
    patch(m, {
      uniforms: this.u, vpars: GROUND_VERT, fpars: FP,
      vert: [['#include <begin_vertex>', /* glsl */`vec3 transformed=position; { float cell=modelMatrix[0][0]; vec2 o=modelMatrix[3].xz; vec2 w=o+position.xz*cell; vec2 r=abs(w-cameraPosition.xz)/(cell*${N / 2}.); float a=smoothstep(.68,.86,max(r.x,r.y)); vec2 od=mod(position.xz,2.); transformed.xz=position.xz-od*a; transformed.y=heightAt(o+transformed.xz*cell); }`]],
      frag: [['#include <map_fragment>', /* glsl */`vec3 tRel=-vViewPosition*mat3(viewMatrix); vec3 tNw; float tR,tAO,tWet; float tDist=length(tRel); vec3 tCol=surf(tRel.xz+cameraPosition.xz,tDist,tNw,tR,tAO,tWet); diffuseColor.rgb=tCol;`], ['#include <roughnessmap_fragment>', 'float roughnessFactor=tR;'], ['#include <normal_fragment_maps>', 'normal=normalize(mat3(viewMatrix)*tNw);'],
        ['#include <aomap_fragment>', /* glsl */`reflectedLight.indirectDiffuse*=tAO; reflectedLight.indirectSpecular*=tAO*mix(.25,1.,tWet); reflectedLight.directDiffuse*=mix(1.,tAO,.25);`],
        ['#include <opaque_fragment>', /* glsl */`if(uMirage>0.){ vec3 V=normalize(tRel); float gz=smoothstep(.030,.006,-V.y)*smoothstep(40.,110.,tDist)*smoothstep(.02,.004,1.-tNw.y+.004); float br=texture(uNoise,vec2(tRel.x+cameraPosition.x,tRel.z+cameraPosition.z)*.004+vec2(0.,uTime*.004)).g; vec3 up=normalize(vec3(V.x,abs(V.y)*2.+.012+.01*sin(uTime*2.+tDist*.2),V.z)); outgoingLight=mix(outgoingLight,atmAt(up),gz*smoothstep(.35,.6,br)*uMirage); }\n#include <opaque_fragment>`]],
    });
    this.group = new THREE.Group(); this.group.name = 'terrain'; scene.add(this.group); const g0 = ring(0), g1 = ring(N / 4 - 2); this.levels = []; for (let l = 0; l < 9; l++) { const k = new THREE.Mesh(l ? g1 : g0, m); k.frustumCulled = false; k.receiveShadow = true; k.matrixAutoUpdate = false; k.renderOrder = 10 + l; this.levels.push(k); this.group.add(k); } this.cell = .3;
  }
  use(g) { U.uTH.value = g.tH; U.uTN.value = g.tN; U.uRD.value = g.tR; U.uTC.value.set(g.x0, g.z0, g.cell, 0); U.uTR.value.set(g.x0 - g.cell / 2, g.z0 - g.cell / 2, 1 / (g.nx * g.cell), 1 / (g.nz * g.cell)); const f = g.far; U.uFH.value = g.tFH; U.uFN.value = g.tFN; U.uFC.value.set(f.x0, f.z0, f.cell, 0); U.uFR.value.set(f.x0 - f.cell / 2, f.z0 - f.cell / 2, 1 / (f.n * f.cell), 1 / (f.n * f.cell)); }
  follow(cam) { for (let l = 0; l < this.levels.length; l++) { const c = this.cell * 2 ** l, s = c * 2, x = Math.round(cam.x / s) * s, z = Math.round(cam.z / s) * s, m = this.levels[l]; m.matrix.makeScale(c, 1, c).setPosition(x, 0, z); m.matrixWorldNeedsUpdate = true; } }
}
