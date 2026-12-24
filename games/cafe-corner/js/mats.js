// Every surface in the cafe. Names match the ones used when the models were built.
import * as THREE from 'three';
import {gi,GI} from './gi.js';
const TL=new THREE.TextureLoader(),TC=new Map();export const base={tex:'assets/tex/',aniso:8,max:4096};
export const waiting=[];
export function tex(n,srgb=true,rep=1,ext='webp'){const k=n+srgb+rep;if(TC.has(k))return TC.get(k);let ok;waiting.push(new Promise(r=>ok=r));const t=TL.load(base.tex+n+'.'+ext,()=>{if(t.image.width>base.max){const c=document.createElement('canvas'),s=base.max/t.image.width;c.width=base.max;c.height=Math.round(t.image.height*s);c.getContext('2d').drawImage(t.image,0,0,c.width,c.height);t.image=c;t.needsUpdate=true;}ok();},undefined,()=>{console.warn('texture',n);ok();});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);t.anisotropy=base.aniso;if(srgb)t.colorSpace=THREE.SRGBColorSpace;TC.set(k,t);return t;}
export const NOISE=`float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
// fine relief from noise in the object's own space: [frequency, strength, colour mottling]
function grain(m,[f,a,c=0]){const was=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{was.call(m,s,r);s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLp=position;').replace('void main() {','varying vec3 vLp;\nvoid main() {');
    s.fragmentShader=s.fragmentShader.replace('void main() {','varying vec3 vLp;\n'+NOISE+'\nvoid main() {').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      {vec3 q=vLp*${f.toFixed(1)};float e=.35,k=1.-smoothstep(.6,2.2,length(fwidth(q))),n0=vn3(q)+.5*vn3(q*2.7);vec3 g=vec3(vn3(q+vec3(e,0,0))+.5*vn3((q+vec3(e,0,0))*2.7),vn3(q+vec3(0,e,0))+.5*vn3((q+vec3(0,e,0))*2.7),vn3(q+vec3(0,0,e))+.5*vn3((q+vec3(0,0,e))*2.7))-n0;normal=normalize(normal-normalMatrix_f*g*${a.toFixed(3)}*k);}`).replace('#include <color_fragment>',`#include <color_fragment>\n{float n=vn3(vLp*${(f*.31).toFixed(1)});diffuseColor.rgb*=1.+${c.toFixed(3)}*(n-.5);}`).replace('varying vec3 vLp;','varying vec3 vLp;uniform mat3 normalMatrix_f;');s.uniforms.normalMatrix_f=NMF;};
  const k=m.customProgramCacheKey();m.customProgramCacheKey=()=>k+'gr'+f+a+c;return m;}
const NMF={value:new THREE.Matrix3()};export function frame(cam){NMF.value.setFromMatrix4(cam.matrixWorldInverse);}
// glass that adds its reflections on top of what is behind it
function glassy(m,amt){m.transparent=true;m.depthWrite=false;m.premultipliedAlpha=true;const was=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{was.call(m,s,r);s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float gA=clamp(diffuseColor.a+dot(totalSpecular,vec3(.33))*.25,0.,1.);gl_FragColor=vec4(totalDiffuse*diffuseColor.a+totalSpecular*${amt.toFixed(2)}+totalEmissiveRadiance,gA);`).replace('#include <premultiplied_alpha_fragment>','');};const k=m.customProgramCacheKey();m.customProgramCacheKey=()=>k+'gl'+amt;return m;}
const c=(h)=>new THREE.Color(h);
const S=o=>new THREE.MeshStandardMaterial(o),P=o=>new THREE.MeshPhysicalMaterial(o),DS=THREE.DoubleSide;
const pbr=(n,rep,o={},r=true)=>S({map:tex(n+'_c',true,rep),normalMap:tex(n+'_n',false,rep),...(r?{roughnessMap:tex(n+'_r',false,rep),roughness:1}:{}),...o});
const V=true;
export const live={winday:{value:.4}};           // materials whose glow follows the lamps, the fire or the clock
const DEF={
  white:()=>S({color:'#f4f1ea',roughness:.16,envMapIntensity:1}),
  ceramic:()=>S({roughness:.24}),
  steel:()=>S({map:tex('steel_c',true,1.6),roughnessMap:tex('steel_r',false,1.6),color:'#d3d5d8',metalness:1,roughness:.95}),
  chrome:()=>S({color:'#e9ebed',metalness:1,roughness:.10}),
  acc:()=>S({color:c('#d3a259'),metalness:1,roughness:.30}),
  copper:()=>S({color:c('#e08a5e'),metalness:1,roughness:.22}),
  gold:()=>S({color:c('#e9b550'),metalness:1,roughness:.30}),
  black:()=>S({color:'#1a1b1d',roughness:.46}),
  cast:()=>grain(S({color:'#202224',roughness:.58,metalness:.35}),[260,.10,.2]),
  enamel:()=>P({color:'#21584d',roughness:.34,clearcoat:1,clearcoatRoughness:.09}),
  paint:()=>S({roughness:.42}),carpaint:()=>P({roughness:.42,metalness:.15,clearcoat:1,clearcoatRoughness:.05}),
  walnut:()=>pbr('walnut',1.25,{envMapIntensity:.9,color:'#c4b1a4',normalScale:new THREE.Vector2(.4,.4)}),
  oakv:()=>S({map:tex('oakv_c',true,1.1),normalMap:tex('oakv_n',false,1.1),roughness:.5}),
  oakb:()=>S({map:tex('oakv_c',true,.7),normalMap:tex('oakv_n',false,.7),roughness:.62,color:'#8d6a4a'}),
  spruce:()=>S({map:tex('oakv_c',true,2.2),color:'#ffd79a',roughness:.28}),
  cane:()=>grain(S({color:'#c79a5c',roughness:.62}),[320,.35,.7]),cork:()=>grain(S({color:'#b98a58',roughness:.9}),[300,.3,.6]),wicker:()=>grain(S({color:'#a9743c',roughness:.75}),[150,.7,.7]),
  marble:()=>S({map:tex('slab_c',true,1.1),roughness:.16}),slab2:()=>S({map:tex('plaster_c',true,.6),color:'#8a8780',roughness:.7}),
  glass:()=>glassy(P({color:'#e9f4f2',roughness:.03,opacity:.07,envMapIntensity:1.3}),1),
  glassw:()=>glassy(P({color:'#8fa5a0',roughness:.02,opacity:.05,envMapIntensity:.55,side:DS}),.6),
  glassd:()=>glassy(P({color:'#0c0f10',roughness:.05,opacity:.34,envMapIntensity:1.2,side:DS}),1),
  glassp:()=>glassy(P({color:'#ffffff',roughness:.04,opacity:.02,envMapIntensity:.7}),.7),
  glassl:()=>glassy(P({color:'#ffe2ae',roughness:.2,opacity:.35,side:DS}),1),
  glassk:()=>S({color:'#08090a',roughness:.07}),
  bottle:()=>S({roughness:.08,envMapIntensity:1.2}),
  ice:()=>glassy(P({color:'#f2fbff',roughness:.08,opacity:.38,envMapIntensity:1.4}),1),
  liquid:()=>S({roughness:.13}),
  water:()=>glassy(P({color:'#6fc3c8',roughness:.02,opacity:.17,envMapIntensity:.6}),.5),
  food:()=>grain(S({roughness:.52}),[420,.16,.28]),crust:()=>grain(S({roughness:.58}),[560,.34,.35]),cream:()=>grain(S({roughness:.42,emissive:'#fff4e2',emissiveIntensity:.03}),[260,.10]),icing:()=>S({roughness:.28,emissive:'#fff4e2',emissiveIntensity:.03}),cheese:()=>S({roughness:.30}),peel:()=>grain(S({roughness:.36}),[700,.30,.12]),
  leaf2:()=>S({roughness:.48,side:DS}),petal:()=>S({roughness:.6,side:DS}),
  paper:()=>S({roughness:.88,side:DS}),cloth:()=>S({roughness:.72}),
  fabric:()=>S({map:tex('fabric_c',true,5),normalMap:tex('fabric_n',false,5),roughness:.92,color:'#ffffff'}),cotton:()=>grain(P({roughness:.95,sheen:.4,sheenColor:c('#ffffff'),sheenRoughness:.6}),[900,.2]),
  canvas:()=>S({roughness:.88,side:DS}),curtain:()=>S({roughness:.95}),
  leather:()=>S({map:tex('leather_c',true,2.2),normalMap:tex('leather_n',false,2.2),normalScale:new THREE.Vector2(.55,.55),roughness:.46}),
  beans:()=>S({map:tex('beans_c',true,9),normalMap:tex('beans_n',false,9),roughness:.42}),
  gravel:()=>grain(S({color:'#cbb690',roughness:.8}),[120,.9,.9]),rock:()=>grain(S({color:'#7b7670',roughness:.85}),[60,.6,.6]),soil:()=>grain(S({color:'#38281c',roughness:.98}),[90,.8,.8]),bark:()=>grain(S({color:'#5e4937',roughness:.95}),[38,.9,.8]),
  ovenin:()=>S({color:'#2b2a28',roughness:.35,metalness:.6,emissive:'#ffb060',emissiveIntensity:.10}),
  soot:()=>S({map:tex('brickd_c',true,1.6),normalMap:tex('brickd_n',false,1.6),color:'#4a4644',roughness:.95}),
  ember:()=>live.ember=S({color:'#1a0f0a',emissive:'#ff5a14',emissiveIntensity:2.4,roughness:1}),
  emit:()=>live.emit=new THREE.MeshBasicMaterial({color:c('#ffffff').multiplyScalar(2.6)}),
  bulb:()=>live.bulb=new THREE.MeshBasicMaterial({color:c('#ffd9a0').multiplyScalar(6)}),
  opal:()=>live.opal=S({color:'#fff6e6',roughness:.22,emissive:'#ffd29a',emissiveIntensity:1.5}),
  neon:()=>live.neon=new THREE.MeshBasicMaterial({color:c('#ffffff').multiplyScalar(4)}),
  screen:()=>S({color:'#0b1a1c',emissive:'#5fc7b4',emissiveIntensity:.35,roughness:.12}),
  vinyl:()=>S({color:'#101012',roughness:.22}),rubber:()=>S({color:'#18181a',roughness:.9}),tyre:()=>S({color:'#19191b',roughness:.86}),
  mat:()=>grain(S({color:'#4c3a28',roughness:1}),[340,1.1,.9]),
  board:()=>S({color:'#ffffff',roughness:.86}),aboard:()=>S({color:'#ffffff',roughness:.86}),art:()=>S({map:tex('art'),roughness:.7}),
  trimw:()=>S({color:'#efe8d8',roughness:.36}),bead2:()=>S({color:'#23463f',roughness:.40}),barpaint:()=>S({color:'#1c3d37',roughness:.36}),doorp:()=>P({color:'#1d6b5d',roughness:.4,clearcoat:.8,clearcoatRoughness:.14}),sign:()=>S({color:'#132a26',roughness:.4}),
  brickx:()=>S({map:tex('brick_c',true,.62),normalMap:tex('brick_n',false,.62),roughness:.92,color:'#c9b9ae',normalScale:new THREE.Vector2(.75,.75)}),brickp:()=>S({map:tex('brickd_c',true,.9),normalMap:tex('brickd_n',false,.9),roughness:.92,color:'#f0d6c8'}),brickd:()=>S({map:tex('brickd_c',true,.55),normalMap:tex('brickd_n',false,.55),roughness:.92}),brickw:()=>S({map:tex('brickw_c',true,.45),normalMap:tex('brickw_n',false,.45),roughness:.92}),
  stone:()=>S({map:tex('plaster_c',true,.5),normalMap:tex('plaster_n',false,.5),color:'#cbbfa8',roughness:.88}),
  winlit:()=>{const m=S({color:'#ffffff',roughness:.06,emissive:'#ffc27a',emissiveIntensity:0,envMapIntensity:1.25});m.onBeforeCompile=s=>{s.uniforms.uDay=live.winday;s.fragmentShader='uniform float uDay;\n'+s.fragmentShader.replace('#include <color_fragment>','').replace('vec4 diffuseColor = vec4( diffuse, opacity );','vec4 diffuseColor = vec4(vec3(.010,.014,.016),1.);').replace('#include <emissivemap_fragment>',`
{vec3 D=inverseTransformDirection(-vViewPosition,viewMatrix),wp=cameraPosition+D*length(vViewPosition),N=inverseTransformDirection(normal,viewMatrix);N=abs(N.x)>abs(N.z)?vec3(sign(N.x),0.,0.):vec3(0.,0.,sign(N.z));vec3 T=cross(vec3(0.,1.,0.),N);
 vec2 sz=vec2(2.9,3.3);vec2 uv=vec2(dot(wp,T)+dot(wp,N)*.37,wp.y+.02),cell=floor(uv/sz);vec2 f=uv-cell*sz;float h1=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.55),h2=fract(h1*91.7),h3=fract(h1*37.3);
 vec3 d=vec3(dot(D,T),D.y,max(-dot(D,N),.02));float dep=3.1;float tx=(d.x>0.?sz.x-f.x:-f.x)/(abs(d.x)<1e-4?1e-4:d.x),ty=(d.y>0.?sz.y-.35-f.y:-f.y)/(abs(d.y)<1e-4?1e-4:d.y),tz=dep/d.z,t=min(min(abs(tx),abs(ty)),tz);vec3 q=vec3(f,0.)+d*t;
 vec3 wall=mix(mix(vec3(.62,.50,.36),vec3(.38,.46,.40),step(.4,h2)),vec3(.58,.40,.32),step(.75,h2)),col=wall;
 if(t==tz){float art=step(abs(q.x-sz.x*(.3+.4*h3)),.42)*step(abs(q.y-1.75),.30),fr=step(abs(q.x-sz.x*(.3+.4*h3)),.47)*step(abs(q.y-1.75),.35);col=mix(col,vec3(.10,.07,.05),fr);col=mix(col,mix(vec3(.55,.42,.25),vec3(.22,.34,.42),h1),art);float shelf=step(q.x,.95)*step(q.y,2.25)*step(.5,h1);vec3 bk=vec3(.32,.18,.10)+.30*fract(sin(vec3(floor(q.x*17.)+floor(q.y*2.8)*7.)*vec3(3.1,5.7,9.3))*917.);col=mix(col,mix(vec3(.16,.09,.05),bk,step(.12,fract(q.y*2.8))*step(fract(q.y*2.8),.80)),shelf);col=mix(col,vec3(.16,.13,.12),step(q.y,.85)*step(1.1,q.x)*step(q.x,2.5));}
 else if(t==abs(ty))col=d.y>0.?vec3(.70,.64,.54):mix(vec3(.26,.15,.08),vec3(.40,.16,.12),step(abs(q.x-1.45),.9)*step(abs(q.z-1.6),1.0));
 vec3 L=vec3(sz.x*.5,2.35,1.7)-q;float lit=.10+1.55/(1.+1.5*dot(L,L));col*=lit;float gl=max(0.,dot(normalize(vec3(sz.x*.5,2.35,1.7)-vec3(f,0.)),d));col+=vec3(1.,.82,.55)*(smoothstep(.9950,.9985,gl)*1.4+pow(gl,40.)*.12);
 float cu=step(.35,h3)*(step(f.x,.62+.05*sin(f.y*3.))+step(sz.x-.62,f.x));float fold=.62+.38*sin(f.x*62.);col=mix(col,mix(vec3(.66,.56,.42),vec3(.44,.26,.20),h2)*fold*(.55+.3*h1),min(cu,1.)*.92);
 vec3 on=totalEmissiveRadiance;
#ifdef USE_COLOR
 on*=vColor.rgb;
#endif
 totalEmissiveRadiance=col*(on*1.5+vec3(.9,.98,1.06)*uDay);}
`);};return m;},
  roofm:()=>S({color:'#3a3a3c',roughness:.95}),
  pave:()=>live.pave=pbr('pavers',.36,{color:'#d8d2c6'}),road:()=>live.road=S({map:tex('asphalt_c',true,.24),normalMap:tex('asphalt_n',false,.24),roughness:.9,color:'#b8b8bc'}),kerb:()=>S({map:tex('plaster_c',true,.6),color:'#a7a196',roughness:.9}),line:()=>S({color:'#d9d6cc',roughness:.8}),
  grass:()=>S({map:tex('grass_c',true,.45),normalMap:tex('grass_n',false,.45),roughness:.95,color:'#c4d6a8'}),
  foliage:()=>{const m=S({map:tex('foliage_c'),alphaTest:.42,side:DS,roughness:.72});return m;},
  carglass:()=>S({color:'#0d1214',roughness:.05,envMapIntensity:1.4}),lens:()=>S({color:'#dfe6e8',roughness:.08,metalness:.4,emissive:'#fff2d0',emissiveIntensity:.2}),lensr:()=>S({color:'#8f1612',roughness:.12,emissive:'#ff2010',emissiveIntensity:.15}),
  // the room's own planes, lit by the light map
  floor:()=>S({}),wall:()=>S({}),ceil:()=>S({map:tex('plaster_c',true,.35),color:'#f3eee2',roughness:.95}),bead:()=>S({normalMap:tex('bead_n',false,1.05),color:'#23463f',roughness:.42}),barfront:()=>S({normalMap:tex('bead_n',false,1.05),color:'#1c3d37',roughness:.38}),zellige:()=>pbr('zellige',.62),slab:()=>S({map:tex('slab_c',true,1.1),roughness:.15}),bayplug:()=>null,
};
for(const n of['anthurium_botany_01','fern_02','shrub_04'])DEF['ph_'+n]=()=>S({map:tex('ph_'+n+'_c'),normalMap:tex('ph_'+n+'_n',false),roughness:.52,side:DS,alphaTest:.4});
DEF.ph_planter_pot_clay=()=>S({map:tex('ph_planter_pot_clay_c'),normalMap:tex('ph_planter_pot_clay_n',false),roughness:.8});
const LM=new Set(['floor','wall','ceil','bead','barfront','zellige','slab']),MC=new Map();export const all=new Set();
// zone: 'in' uses the room's light, 'out' the street's. vc: has vertex colours, ao: has baked corner shade
export function mat(n,zone='in',vc=false,ao=false,own=''){const k=[n,zone,vc?1:0,ao?1:0,own].join('|');if(MC.has(k))return MC.get(k);if(!DEF[n]){console.warn('no material',n);return MC.get('paint|in|0|0|')||mat('paint');}
  if(n==='bayplug'){const w=mat('wall',zone,false,false);MC.set(k,w);return w;}
  const m=DEF[n]();m.name=n;m.vertexColors=vc;if(m.isMeshStandardMaterial){if(zone==='in')gi(m,{lm:LM.has(n),ao});else{const was=m.onBeforeCompile;}all.add(m);}m.userData.zone=zone;MC.set(k,m);return m;}
// fetch the finishes and pictures nobody has bought yet, so they are ready when they are
export function warm(){for(const k in FLOOR){const[n]=FLOOR[k];tex(n+'_c',true,FLOOR[k][1]);tex(n+'_n',false,FLOOR[k][1]);}for(const k in WALL){const n=WALL[k][0],r=n==='brick'?.62:n==='stripes'?.55:n==='floral'?.75:.4;tex(n+'_c',true,r);tex(n+'_n',false,r);}mat('art');mat('art','in',false,true);tex('rug_c');tex('rug_n',false);for(const n of['anthurium_botany_01','planter_pot_clay'])mat('ph_'+n);return Promise.all(waiting);}
// wall and floor finishes
const FLOOR={wood:['oak',.36,{}],checker:['checker',.42,{}],terracotta:['terracotta',.40,{}],herringbone:['herring',.42,{}],marble:['marble',.30,{}],bluetile:['azulejo',.50,{}]};
const WALL={cream:['plaster','#f1e3c8'],sage:['plaster','#b9cba9'],rose:['plaster','#e8bfb6'],navy:['plaster','#2e3d5c'],butter:['plaster','#f2d88f'],brick:['brick','#f2d9cc'],mint:['stripes','#ffffff'],floral:['floral','#ffffff']};
export function setFloor(id){const[n,rep]=FLOOR[id]||FLOOR.wood,m=mat('floor');m.map=tex(n+'_c',true,rep);m.normalMap=tex(n+'_n',false,rep);m.roughnessMap=tex(n+'_r',false,rep);m.roughness=1;m.normalScale.setScalar(.7);m.color.set(id==='wood'||id==='herringbone'?'#dfe2e4':'#ffffff');m.needsUpdate=true;}
export function setWall(id){const[n,col]=WALL[id]||WALL.cream,m=mat('wall');const rep=n==='brick'?.62:n==='stripes'?.55:n==='floral'?.75:.4;m.map=tex(n+'_c',true,rep);m.normalMap=tex(n+'_n',false,rep);m.normalScale.setScalar(n==='brick'?1:.5);m.roughness=n==='brick'?.9:.86;m.color.set(col);m.needsUpdate=true;}
export function setEnv(room,sky){for(const m of all){const t=m.userData.zone==='in'?room:sky;if(t&&m.envMap!==t){const first=!m.envMap;m.envMap=t;if(first)m.needsUpdate=true;}}}
export function adopt(m,zone='in'){m.userData.zone=zone;all.add(m);return m;}
