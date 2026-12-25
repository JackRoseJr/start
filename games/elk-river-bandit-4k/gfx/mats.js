/* Surfaces: photographs wrapped onto any shape from three sides, wetted by rain, dusted by snow. Produced by Jack Orville Rose Jr. */
import { THREE, AIR, NOISE, AIRP } from './base.js';
export let BASE = new URL('./data/', import.meta.url).href; const TL = new THREE.TextureLoader(), T = new Map(), pend = new Set(); let maxA = 8; export const setAniso = a => maxA = a;
export function tex(f, srgb, o = {}) { const k = f + (srgb ? 1 : 0); if (T.has(k)) return T.get(k); const t = new THREE.Texture(); t.wrapS = t.wrapT = o.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.anisotropy = maxA; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.image = blank(srgb, f); t.needsUpdate = true; const p = new Promise(r => TL.load(BASE + 't/' + f, q => { t.dispose(); t.image = q.image; t.needsUpdate = true; r(); }, undefined, () => { console.warn('no picture', f); r(); })); pend.add(p); p.finally(() => pend.delete(p)); T.set(k, t); return t; }
export const texReady = () => Promise.all([...pend]); const bl = {}; function blank(s, f) { const k = s ? 'c' : 'n'; if (bl[k]) return bl[k]; const c = document.createElement('canvas'); c.width = c.height = 4; const x = c.getContext('2d'); x.fillStyle = s ? '#777' : '#8080ff'; x.fillRect(0, 0, 4, 4); return bl[k] = c; }
/* name: photo. opt: sc (repeats per metre), tint, rough, metal, bump, local (follow the object), alt/altA (second photo by noise), topmix (photo that lies on top), wet, snow, glow, vcol, two, wind */
const cache = new Map();
export function surf(name, o = {}) { const key = name + JSON.stringify(o, (k, v) => v && v.isColor ? v.getHexString() : v); if (cache.has(key)) return cache.get(key);
  const win = o.win; const m = new THREE.MeshStandardMaterial({ color: o.tint || '#ffffff', roughness: 1, metalness: o.metal || 0, side: o.two ? THREE.DoubleSide : THREE.FrontSide, vertexColors: !!o.vcol, emissive: o.glow || '#000000', emissiveIntensity: o.glowA || 1 }), top = o.top, alt = o.alt; if (o.gain) m.color.multiplyScalar(o.gain); if (o.poly) { m.polygonOffset = true; m.polygonOffsetFactor = m.polygonOffsetUnits = -o.poly; }
  const U = { tC: { value: tex(name + '_c.webp', true) }, tN: { value: tex(name + '_n.webp') }, uSc: { value: o.sc || .5 }, uRo: { value: o.rough === undefined ? .85 : o.rough }, uBu: { value: o.bump === undefined ? 1 : o.bump }, uSnA: { value: o.snow === undefined ? 1 : o.snow }, uWeA: { value: o.wet === undefined ? 1 : o.wet }, uMac: { value: o.mac === undefined ? .35 : o.mac }, uGr: { value: o.grime === undefined ? .3 : o.grime } };
  if (top) { U.tC2 = { value: tex(top + '_c.webp', true) }; U.tN2 = { value: tex(top + '_n.webp') }; U.uSc2 = { value: o.sc2 || .5 }; U.uTop = { value: new THREE.Vector2(...(o.topr || [.55, .8])) }; U.uTin2 = { value: new THREE.Color(o.tint2 || '#fff') }; } if (alt) { U.tC3 = { value: tex(alt + '_c.webp', true) }; U.tN3 = { value: tex(alt + '_n.webp') }; U.uAl = { value: new THREE.Vector3(o.altS || .2, o.altE || .5, o.altW || .15) }; U.uTin3 = { value: new THREE.Color(o.tint3 || '#fff') }; }
  if (win) { U.uWin = { value: new THREE.Vector4(win.w || 1.5, win.h || 2.2, win.fx || .55, win.fy || .62) }; U.uWinL = { value: new THREE.Vector4(win.lit === undefined ? .45 : win.lit, win.glow || 2.4, win.y0 || 0, win.cool || .15) }; U.uWinC = { value: new THREE.Color(win.c || '#ffb765') }; }
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.defines ||= {}; if (o.carve) s.defines.CARVE = 1; if (o.local) s.defines.LOCALP = 1; if (o.flatuv) s.defines.FLATUV = 1;
    s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n#ifdef CARVE\nvCv=0.;for(int i=0;i<8;i++){if(float(i)>=uGapN)break;vec2 g=uGap[i];float wob=.16*sin(position.z*2.3+g.x*3.)+.08*sin(position.z*5.1);float k=smoothstep(g.x-.34,g.x+.10,position.x+wob)*smoothstep(g.y+.34,g.y-.10,position.x+wob);vCv=max(vCv,k*smoothstep(8.5,3.6,abs(position.z+.6)));}transformed.y-=vCv*(1.9+.25*sin(position.x*7.+position.z*3.));\n#endif`).replace('#include <common>', `#include <common>\n#ifdef CARVE\nuniform float uGapN;uniform vec2 uGap[8];varying float vCv;\n#endif\nvarying vec3 vWP,vWN,vLP,vLN;${AIRP.replace('uniform vec3 uFogA,uFogS,uSunDir;', '')}`).replace('#include <project_vertex>', `#include <project_vertex>\n{vec4 w=vec4(transformed,1.);vec3 n=objectNormal;vLP=transformed;vLN=normal;
#ifdef USE_INSTANCING
w=instanceMatrix*w;n=mat3(instanceMatrix)*n;vLP=transformed*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz))+fract(instanceMatrix[3].xyz*.137)*7.;
#endif
vWP=(modelMatrix*w).xyz;vWN=normalize(mat3(modelMatrix)*n);}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWP,vWN,vLP,vLN;uniform sampler2D tC,tN;uniform float uSc,uRo,uBu,uSnA,uWeA,uMac,uGr;${top ? 'uniform sampler2D tC2,tN2;uniform float uSc2;uniform vec2 uTop;uniform vec3 uTin2;' : ''}${alt ? 'uniform sampler2D tC3,tN3;uniform vec3 uAl,uTin3;' : ''}
#ifndef USE_FOG\n${AIRP}\n#endif\n${NOISE}
vec3 gN,gP,gPN;float gH,gSn,gPud;vec3 gEm=vec3(0.);float gWi=0.;
#ifdef CARVE\nvarying float vCv;\n#endif
${win ? 'uniform vec4 uWin,uWinL;uniform vec3 uWinC;uniform float uNightA;' : ''}
/* colour and bumps from the three sides of the world, weighted by which way the surface looks */
void tri(sampler2D c,sampler2D n,vec3 p,vec3 N,out vec3 co,out vec3 no,out float h){vec3 w=pow(abs(N),vec3(6.));w/=w.x+w.y+w.z;vec3 dx=dFdx(p),dy=dFdy(p);co=vec3(0.);vec3 g=vec3(0.);h=0.;
if(w.x>.02){vec2 u=p.zy,a=dx.zy,b=dy.zy;co+=w.x*textureGrad(c,u,a,b).rgb;vec3 t=textureGrad(n,u,a,b).rgb;h+=w.x*t.b;vec2 q=t.rg*2.-1.;g+=w.x*vec3(0.,q.y,q.x);}
if(w.y>.02){vec2 u=p.xz,a=dx.xz,b=dy.xz;co+=w.y*textureGrad(c,u,a,b).rgb;vec3 t=textureGrad(n,u,a,b).rgb;h+=w.y*t.b;vec2 q=t.rg*2.-1.;g+=w.y*vec3(q.x,0.,q.y);}
if(w.z>.02){vec2 u=p.xy,a=dx.xy,b=dy.xy;co+=w.z*textureGrad(c,u,a,b).rgb;vec3 t=textureGrad(n,u,a,b).rgb;h+=w.z*t.b;vec2 q=t.rg*2.-1.;g+=w.z*vec3(q.x,q.y,0.);}no=g;}`)
      .replace('#include <map_fragment>', `
#ifdef LOCALP
gP=vLP;gPN=normalize(vLN);
#else
gP=vWP+vec3(uOffX,0.,0.);gPN=normalize(vWN);
#endif
#ifdef CARVE
if(vCv>.02){vec3 q=normalize(cross(dFdx(vWP),dFdy(vWP)));if(dot(q,cameraPosition-vWP)<0.)q=-q;gPN=normalize(mix(gPN,q,smoothstep(.02,.12,vCv)));}
#endif
vec3 cc,gg;tri(tC,tN,gP*uSc,gPN,cc,gg,gH);float big=fb2(gP.xz*.21+gP.y*.13);cc*=mix(1.,.62+.76*big,uMac);diffuseColor.rgb*=cc;
${alt ? `{vec3 c3,g3;float h3;float k=${o.path ? 'smoothstep(uAl.y+.45,uAl.y-.35,abs(gP.z+.05+(fb2(gP.xz*.42)-.5)*1.5+(gH-.5)*.5))' : 'smoothstep(uAl.y-uAl.z,uAl.y+uAl.z,fb2(gP.xz*uAl.x+gP.y*uAl.x*.6)+(gH-.5)*.25)'};if(k>.01){tri(tC3,tN3,gP*uSc*1.0,gPN,c3,g3,h3);diffuseColor.rgb=mix(diffuseColor.rgb,c3*uTin3,k);gg=mix(gg,g3,k);gH=mix(gH,h3,k);}}` : ''}
${top ? `{float k=smoothstep(uTop.x,uTop.y,gPN.y+(gH-.5)*.35+(big-.5)*.5);if(k>.01){vec3 c2,g2;float h2;tri(tC2,tN2,gP*uSc2,gPN,c2,g2,h2);diffuseColor.rgb=mix(diffuseColor.rgb,c2*uTin2,k);gg=mix(gg,g2,k);gH=mix(gH,h2,k);}}` : ''}
gN=gg;diffuseColor.rgb*=mix(1.,.55+.75*gH,uGr);
#ifdef CARVE\nif(vCv>.02){vec3 q=normalize(cross(dFdx(vWP),dFdy(vWP)));gPN=normalize(mix(gPN,q,smoothstep(.02,.12,vCv)));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.50,.42,.34),smoothstep(.03,.22,vCv));}\n#endif
${win ? `if(abs(gPN.y)<.35){vec2 q=vec2(abs(gPN.x)>abs(gPN.z)?gP.z:gP.x,gP.y-uWinL.z);vec2 id=floor(q/uWin.xy);vec2 f=abs(fract(q/uWin.xy)-.5)*2.;vec2 e=fwidth(q/uWin.xy)*2.;float in1=smoothstep(uWin.z+e.x,uWin.z-e.x,f.x)*smoothstep(uWin.w+e.y,uWin.w-e.y,f.y)*step(0.,q.y);float in0=smoothstep(uWin.z+.12+e.x,uWin.z+.12-e.x,f.x)*smoothstep(uWin.w+.09+e.y,uWin.w+.09-e.y,f.y)*step(0.,q.y);float bar=max(smoothstep(.05+e.x,.02,f.x),smoothstep(.035+e.y,.01,abs(f.y-.12)));float far=clamp(1.-max(e.x,e.y)*.9,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.55+.05,in0*(1.-in1)*far);gWi=in1*(1.-bar*.85*far);float r1=h21(id+floor(gP.xz*.05).x*7.),r2=h21(id+17.3);float on=step(1.-uWinL.x,r1);vec3 lc=mix(uWinC,vec3(.75,.88,1.),step(1.-uWinL.w,r2));vec2 fq=fract(q/uWin.xy);float cur=.55+.45*smoothstep(.0,.8,fq.y)*(.6+.4*step(.4,fract(fq.x*2.+r2)));gEm+=lc*on*gWi*uWinL.y*uNightA*(.35+.9*r2)*cur;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.024,.030),gWi*.96);gN*=1.-gWi;}` : ''}
{vec3 WN=normalize(vWN);float up=smoothstep(.45,.85,WN.y+(gH-.5)*.3);gSn=uSnow*uSnA*smoothstep(.30,.62,WN.y*.9+(fb2(vWP.xz*1.7)-.5)*.5+(gH-.5)*.3);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.94),gSn);
float w=uWet*uWeA;gPud=w*smoothstep(.93,.985,WN.y)*smoothstep(.50,.62,fb2(vWP.xz*.55+3.)-(gH-.5)*.22);diffuseColor.rgb*=mix(1.,mix(.72,.50,up),w*(1.-gSn));if(uUnder>0.){vec2 q=vWP.xz*.55+vWP.y*.3;float t=uT*.55;vec2 a=q+vec2(sin(q.y*1.7+t),cos(q.x*1.5-t*1.1))*.45;float c1=abs(sin(a.x*2.3+t)+sin(a.y*2.1-t*.8)+sin((a.x+a.y)*1.6+t*.6));float ca=pow(1.-clamp(c1*.62,0.,1.),4.);gEm+=diffuseColor.rgb*ca*uUnder*(.25+.9*max(WN.y,0.))*vec3(1.6,2.3,2.2)*max(uFogA.b*2.6,.02);}}`)
      .replace('uniform vec3 diffuse;', 'uniform vec3 diffuse;uniform float uOffX;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(uRo+(.5-gH)*.35,.05,1.);roughnessFactor=mix(roughnessFactor,roughnessFactor*.42,uWet*uWeA);roughnessFactor=mix(roughnessFactor,.04,gPud);roughnessFactor=mix(roughnessFactor,.72,gSn);roughnessFactor=mix(roughnessFactor,.08,gWi);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gEm;')
      .replace('#include <normal_fragment_maps>', `{vec3 g=gN*uBu*(1.-.8*gSn)*(1.-gPud);
#ifdef LOCALP
vec3 q1=dFdx(vLP),q2=dFdy(vLP);vec3 v1=dFdx(vViewPosition),v2=dFdy(vViewPosition);/* carry the bump from object to eye by matching how both change across the screen */vec3 r1=cross(q2,gPN),r2=cross(gPN,q1);float dt=dot(q1,r1);vec2 t=vec2(dot(g,r1),dot(g,r2))/max(abs(dt),1e-9)*sign(dt);vec3 gv=-(v1*t.x+v2*t.y);normal=normalize(normal+gv);
#else
#ifdef CARVE
if(vCv>.02)normal=normalize(mix(normal,(viewMatrix*vec4(gPN,0.)).xyz,smoothstep(.02,.12,vCv)));
#endif
normal=normalize(normal+(viewMatrix*vec4(g,0.)).xyz);
#endif
}`);
    s.uniforms.uOffX = AIR.uOff; };
  m.customProgramCacheKey = () => 'surf' + (o.local ? 1 : 0) + (top ? 2 : 0) + (alt ? 4 : 0) + (win ? 8 : 0) + (o.carve ? 16 : 0) + (o.path ? 32 : 0) + (o.flat ? 64 : 0); m.userData.surf = 1; cache.set(key, m); return m; }
/* glass that remembers rain, flat glowing things, and lamps */
export const plain = (c, r = .6, me = 0, o = {}) => { const k = 'pl' + c + r + me + JSON.stringify(o); if (cache.has(k)) return cache.get(k); const m = new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: me }, o)); cache.set(k, m); return m; };
export const glow = (c, a = 4, o = {}) => { const k = 'gl' + c + a + JSON.stringify(o); if (cache.has(k)) return cache.get(k); const m = new THREE.MeshBasicMaterial(Object.assign({ color: new THREE.Color(c).multiplyScalar(a) }, o)); cache.set(k, m); return m; };
