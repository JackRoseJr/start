// Vesperine — materials. One physically based surface set, with moss, wet, frost and macro variation shared by all.
import * as T from '../lib/three.js';
import {G,time} from './gfx.js';
const L=new T.TextureLoader(),cache={},texs=[];let left=0,total=0;export const load={get p(){return total?1-left/total:1}};
export function tex(f,srgb,rep=true){const k=f+srgb;if(cache[k])return cache[k];total++;left++;const t=L.load('assets/tex/'+f,()=>left--,undefined,()=>{left--;console.warn('missing texture',f)});if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;texs.push(t);return cache[k]=t;}
G.aniso=n=>{for(const t of texs){if(t.anisotropy!==n){t.anisotropy=n;if(t.image)t.needsUpdate=true;}}};
export const env={moss:{value:.0},wet:{value:0},snow:{value:0},wind:{value:1},mossC:{value:new T.Color(.075,.125,.028)}};
// tile = how many game units one texture repeat covers
export const S={walnut:{t:7,r:.75,wood:1},plank:{t:11,r:1,wood:1},pine:{t:6,r:1,wood:1},terracotta:{t:7,r:1},tile:{t:10,r:.8},brick:{t:7.5,r:1},iron:{t:8,r:1},copper:{t:7,r:1},brass:{t:4,r:1},moss:{t:3.2,r:1,n:1.3},soil:{t:3.4,r:1,n:1.3},stone:{t:9,r:1},plaster:{t:11,r:1},linen:{t:3,r:1},paper:{t:2.4,r:1},wax:{t:5,r:1},bark:{t:5,r:1},snow:{t:8,r:1}};
const made={};
const HEAD=`uniform sampler2D uNz;uniform float uMoss,uWet,uSnow,uMossK;uniform vec3 uMossC;varying vec3 wP;varying vec3 wN;`;
function patch(m,o={}){
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uNz:{value:G.noise},uMoss:env.moss,uWet:env.wet,uSnow:env.snow,uMossC:env.mossC,uMossK:{value:o.moss??1},uTime:time,uWind:env.wind});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP;varying vec3 wN;'+(o.sway?'attribute float sway;uniform float uTime,uWind;':''))
     .replace('#include <begin_vertex>',`#include <begin_vertex>\n${o.sway?`{vec3 w0=(modelMatrix*vec4(position,1.)).xyz;float a=uTime*1.1+w0.x*.55+w0.z*.4;transformed+=vec3(sin(a)+.45*sin(a*2.7+w0.y),.35*sin(a*1.6+w0.x),cos(a*.8+w0.y*.6)+.3*sin(a*3.1))*sway*uWind*.085;}`:''}`)
     .replace('#include <project_vertex>',`#include <project_vertex>\n{vec4 q=vec4(transformed,1.);vec3 nn=objectNormal;\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;nn=mat3(instanceMatrix)*nn;\n#endif\nwP=(modelMatrix*q).xyz;wN=normalize(mat3(modelMatrix)*nn);}`);
    let f=s.fragmentShader.replace('#include <common>','#include <common>\n'+HEAD);
    f=f.replace('#include <map_fragment>',`#include <map_fragment>\n${o.leaf?'':`vec3 nzA=texture2D(uNz,wP.xz*.043+wP.y*.031).rgb;vec3 nzB=texture2D(uNz,vec2(wP.x+wP.z*.7,wP.y)*.19).rgb;float up=normalize(wN).y;
      diffuseColor.rgb*=.80+.42*nzA.r;float mk=smoothstep(.45,.95,up*.62+nzA.g*.55+nzB.g*.35-.30+uMoss*.5)*uMoss*uMossK;float mk2=smoothstep(.62,.9,nzA.g*.7+nzB.r*.5)*uMoss*uMossK*.55*step(up,.4);mk=clamp(mk+mk2,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,uMossC*(.45+1.5*nzB.b),mk*.92);
      float wt=uWet*clamp(.35+up*.9,0.,1.);float pud=smoothstep(.52,.60,nzA.b)*smoothstep(.8,.98,up)*uWet;diffuseColor.rgb*=1.-.42*wt-.15*pud;float sn=smoothstep(.55,.85,up+nzB.g*.35-.12)*smoothstep(.35,.6,nzA.r+uSnow*.55)*uSnow;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.87,.94),sn);`}`)
     .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>\n${o.leaf?'roughnessFactor=mix(roughnessFactor,.28,uWet*.7);':'roughnessFactor=mix(roughnessFactor,.95,mk);roughnessFactor=mix(roughnessFactor,roughnessFactor*.45,wt);roughnessFactor=mix(roughnessFactor,.06,pud);roughnessFactor=mix(roughnessFactor,.75,sn);'}`)
     .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>\n${o.leaf?'':'metalnessFactor*=1.-max(mk,sn);'}`)
     .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n${o.leaf?'':'normal=normalize(mix(normal,nonPerturbedNormal,max(pud,sn*.7)));'}`);
    if(o.trans)f=f.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS>0
      {DirectionalLight dl=directionalLights[0];float shd=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
      shd=receiveShadow?getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowIntensity,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]):1.;
      #endif
      float tb=pow(clamp(dot(-normal,dl.direction)*.75+.25,0.,1.),1.4);vec3 tc=diffuseColor.rgb*vec3(1.25,1.35,.45)+diffuseColor.rgb*diffuseColor.rgb*2.;reflectedLight.directDiffuse+=dl.color*tc*tb*shd*${o.trans.toFixed(2)};}
      #endif`);
    s.fragmentShader=f;};
  m.customProgramCacheKey=()=>'v'+JSON.stringify(o)+(m.normalMap?1:0); return m;
}
export function mat(n){
  if(made[n])return made[n]; let m; const [b,opt]=n.split(':'); const s=S[b];
  if(s){m=new T.MeshStandardMaterial({map:tex(b+'_a.jpg',1),normalMap:tex(b+'_n.jpg'),roughnessMap:tex(b+'_r.jpg'),metalnessMap:tex(b+'_r.jpg'),aoMap:tex(b+'_r.jpg'),roughness:s.r,metalness:1,vertexColors:true});m.aoMap.channel=0;m.normalScale.set(s.n||1,s.n||1);patch(m,{moss:opt==='clean'||b==='wax'||b==='soil'?0:b==='moss'?0:1});}
  else if(b.startsWith('leaf')||b==='petal'){m=new T.MeshStandardMaterial({map:tex(b+'_a.webp',1,false),normalMap:tex(b+'_n.jpg',0,false),roughness:.5,metalness:0,alphaTest:.45,side:T.DoubleSide,vertexColors:true});m.alphaToCoverage=true;patch(m,{sway:1,leaf:1,trans:b==='petal'?.55:.6});m.userData.sway=1;m.shadowSide=T.DoubleSide;}
  else if(b==='stem'){m=new T.MeshStandardMaterial({color:0xffffff,roughness:.6,vertexColors:true,normalMap:tex('bark_n.jpg'),normalScale:new T.Vector2(.35,.35)});patch(m,{sway:1,leaf:1,trans:.2});m.userData.sway=1;}
  else if(b==='plain'){m=new T.MeshStandardMaterial({color:0xffffff,roughness:.62,vertexColors:true});patch(m,{});}
  else if(b==='gloss'){m=new T.MeshStandardMaterial({color:0xffffff,roughness:.16,vertexColors:true});patch(m,{moss:0});}
  else if(b==='flesh'){m=new T.MeshStandardMaterial({color:0xffffff,roughness:.45,vertexColors:true,normalMap:tex('linen_n.jpg'),normalScale:new T.Vector2(.25,.25)});patch(m,{sway:1,leaf:1,trans:.7});m.userData.sway=1;}
  else if(b==='glow'){m=new T.MeshBasicMaterial({color:0xffffff,vertexColors:true});}
  else if(b==='glass'){m=new T.MeshStandardMaterial({color:0xdfeee8,roughness:.07,metalness:0,transparent:true,opacity:.16,normalMap:tex('drops_n.jpg'),normalScale:new T.Vector2(.18,.18),side:T.DoubleSide,depthWrite:false,envMapIntensity:2.2,vertexColors:true});m.userData.noShadow=1;}
  else if(b==='pane'){m=new T.MeshStandardMaterial({color:0xcfe2e2,roughness:.22,metalness:0,transparent:true,opacity:.17,normalMap:tex('drops_n.jpg'),normalScale:new T.Vector2(.5,.5),alphaMap:tex('frost.jpg'),depthWrite:false,side:T.DoubleSide,envMapIntensity:1.6,vertexColors:true,emissive:0x9fc0cc,emissiveIntensity:0});m.userData.noShadow=1;}
  else if(b==='honey'){m=new T.MeshPhysicalMaterial({color:0x8a6200,roughness:.10,metalness:0,clearcoat:.6,clearcoatRoughness:.05,emissive:0x3a2600,emissiveIntensity:.3,vertexColors:true,envMapIntensity:.55});}
  else throw new Error('no material '+n);
  m.name=n; return made[n]=m;
}
export {patch,made};
// water: animated ripples, sky reflection, depth tint
export function waterMat(col=0x1b3a36,op=.86,flow=.02){const nm=tex('drops_n.jpg');const m=new T.MeshPhysicalMaterial({color:col,roughness:.05,metalness:0,transparent:true,opacity:op,envMapIntensity:1.8,depthWrite:false});m.onBeforeCompile=s=>{s.uniforms.uTime=time;s.uniforms.uNz={value:G.noise};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP;').replace('#include <project_vertex>','#include <project_vertex>\nwP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wP;uniform float uTime;uniform sampler2D uNz;').replace('#include <normal_fragment_maps>',`{vec2 q=wP.xz;float e=.45;vec2 a=q*.028+uTime*vec2(${flow.toFixed(3)},.013),b=q*.047-uTime*vec2(.017,.021);
  #define HH(o) (texture2D(uNz,a+(o)*.028).r+texture2D(uNz,b+(o)*.047).g*.6)
  float h0=HH(vec2(0.)),hx=HH(vec2(e,0.)),hz=HH(vec2(0.,e));vec3 wn=normalize(vec3(-(hx-h0)*.9,1.,-(hz-h0)*.9));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`);};m.customProgramCacheKey=()=>'water'+flow;return m;}
