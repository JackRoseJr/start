// Cinderglaze - models: the Fired (porcelain automata), Cole's tools, the Magpie
import * as T from 'three';
import {photoMat} from './nature.js';
import {V3,box,lathe,cyl,tube,sphere,torus,prism,arch,rock,xf,merge,tint,Bag,rng,M4,sm,lerp,n3,isLite} from './kit.js';
import {surf,uvs,wrap,TEX,U} from './gfx.js';
// ------------------------------------------------ painted glazes
// glazed pottery: photographed surface, crazing that opens as it is hurt, chips that show the clay. aDmg=(crack glow, hit flash, heat), aCv=convexity
export function glaze(kind,o={}){const n='gz_'+kind;const hasM=!!TEX[n+'_m'];const m=new T.MeshStandardMaterial({color:o.color??0xffffff,roughness:1,metalness:hasM?1:0,envMapIntensity:o.env??1.25});const rk=o.rough!==undefined?o.rough/.15:1;
 const inst=o.inst!==false;m.userData.dmg={value:new T.Vector3()};
 return wrap(m,{u:{uDm:m.userData.dmg,uCS:{value:o.cs??1},tA:{value:TEX[n+'_a']},tN:{value:TEX[n+'_n']},tM:{value:TEX[n+'_m']||null},uRk:{value:kind==='terra'?1:Math.min(rk,2)}},key:'glz3'+inst+(hasM?1:0)+(kind==='terra'?'t':''),vp:(inst?'attribute vec3 aDmg;':'uniform vec3 uDm;')+'attribute float aCv;varying float vCv;varying vec3 vDm;varying vec2 vQ;varying vec3 vOb;',vm:`vDm=${inst?'aDmg':'uDm'};vQ=uv;vOb=position;vCv=aCv;`,fp:`varying float vCv;varying vec3 vDm;varying vec2 vQ;varying vec3 vOb;uniform sampler2D uCrack,tA,tN;${hasM?'uniform sampler2D tM;':''}uniform float uCS,uRk;float gCk,gChip,gDirt,gSnw;vec4 gN;float gHt;`,
 map:`{vec3 a=texture2D(tA,vQ).rgb;gN=texture2D(tN,vQ);vec4 n1=texture2D(uNoise,vQ*1.7+vOb.xy*.35),n2=texture2D(uNoise,vQ*6.3+vOb.zy*.9);
 float c1=texture2D(uCrack,vQ*2.2*uCS).r;gCk=smoothstep(1.02-vDm.x*.95,1.10-vDm.x*.55,c1+.10)*step(.02,vDm.x);
 // glaze knocked off the proud edges, and wherever it has been hit
 float ed=vCv*1.15+(n1.r-.5)*.9+(n2.g-.5)*.6;gChip=smoothstep(.60,.66,ed)${kind==='terra'?'*.55':''};gChip=max(gChip,smoothstep(1.12-vDm.x*.42,1.16-vDm.x*.42,n1.g*.62+n2.r*.42)*step(.12,vDm.x));float rim=smoothstep(.54,.60,ed)*(1.-gChip);
 vec3 clay=vec3(.40,.20,.12)*(.75+.5*n2.r);a=mix(a,a*.62,rim);a=mix(a,clay,gChip);
 gDirt=clamp(smoothstep(.02,-.55,vCv+(n1.b-.5)*.5)*.85+smoothstep(.58,.80,n1.g)*.35,0.,1.)*(1.-gChip*.5);a=mix(a,vec3(.105,.070,.050),gDirt*.62);
 a*=1.-gCk*.85;vec3 wn=normalize(vTN);weatherAt(vWP,wn.y);gSnw=gSn*.75;a=mix(a,snowCol(vWP),gSnw);diffuseColor.rgb*=a;}`,
 rough:`float roughnessFactor=clamp(gN.b*uRk+gChip*.8+gDirt*.5+gCk*.6,.05,1.);roughnessFactor=mix(roughnessFactor,.08,gWt*.7*(1.-gChip*.5));roughnessFactor=mix(roughnessFactor,.6,gSnw);`,
 metal:hasM?'float metalnessFactor=texture2D(tM,vQ).r*(1.-gChip)*(1.-gDirt*.6);':'float metalnessFactor=0.;',
 norm:`{vec3 t=hN(gN);t.y=-t.y;t.xy*=1.-gChip;if(gWt>.3){vec2 b=texture2D(uNoise,vWP.xy*3.1+vWP.z).rg-.5;t.xy+=b*.05*gWt;}normal=normalize(tFrame(-vViewPosition,normal,vQ)*t);vec3 dh=vec3(dFdx(gChip),dFdy(gChip),0.);normal=normalize(normal-dh*.9);}`,
 emis:`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.30,.05)*gCk*(1.2+vDm.x*4.5)*(.8+.2*sin(uTime*9.+vOb.y*7.))+vec3(1.,.55,.28)*vDm.y*.9+vec3(1.,.25,.04)*vDm.z;`})}
// how proud each vertex stands of its neighbours: +1 sharp rim, -1 deep groove
export function convexity(g,k=1){const P=g.attributes.position,N=g.attributes.normal,ix=g.index;const id=new Map(),K=new Int32Array(P.count);let c=0;for(let i=0;i<P.count;i++){const s=(P.getX(i)*4096|0)+','+(P.getY(i)*4096|0)+','+(P.getZ(i)*4096|0);let j=id.get(s);if(j===undefined){j=c++;id.set(s,j)}K[i]=j}const S=new Float32Array(c),C=new Float32Array(c),nn=new Float32Array(c*3);for(let i=0;i<P.count;i++){const j=K[i];nn[j*3]+=N.getX(i);nn[j*3+1]+=N.getY(i);nn[j*3+2]+=N.getZ(i)}for(let j=0;j<c;j++){const l=Math.hypot(nn[j*3],nn[j*3+1],nn[j*3+2])||1;nn[j*3]/=l;nn[j*3+1]/=l;nn[j*3+2]/=l}
 const E=(a,b)=>{const dx=P.getX(b)-P.getX(a),dy=P.getY(b)-P.getY(a),dz=P.getZ(b)-P.getZ(a),l=Math.hypot(dx,dy,dz);if(l<1e-6)return;const j=K[a];S[j]+=-(dx*nn[j*3]+dy*nn[j*3+1]+dz*nn[j*3+2])/l;C[j]++};const n=ix?ix.count:P.count;for(let i=0;i<n;i+=3){const a=ix?ix.getX(i):i,b=ix?ix.getX(i+1):i+1,d=ix?ix.getX(i+2):i+2;E(a,b);E(b,d);E(d,a);E(b,a);E(d,b);E(a,d)}const A=new Float32Array(P.count);for(let i=0;i<P.count;i++){const j=K[i];A[i]=Math.max(-1,Math.min(1,S[j]/(C[j]||1)*2.6*k))}g.setAttribute('aCv',new T.BufferAttribute(A,1));return g}
// potter's relief: vertical flutes or lobes pressed into a turned form between two heights (0 bottom, 1 top of the profile)
export function flute(g,n,amp,v0=0,v1=1,o={}){const P=g.attributes.position,uv=g.attributes.uv;const u0=o.uv||(i=>uv.getY(i));for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),r=Math.hypot(x,z);if(r<1e-4)continue;const t=u0(i);const w=sm(v0,v0+.07,t)*sm(v1,v1-.07,t);if(w<=0)continue;const a=Math.atan2(x,z);const s=o.lobe?Math.pow(Math.abs(Math.cos(a*n/2)),.55)-.62:.5-Math.pow(Math.abs(Math.cos(a*n/2)),1.6);const k=1+amp*s*w;P.setX(i,x*k);P.setZ(i,z*k)}g.computeVertexNormals();
 // close the seam where the surface meets itself
 const N=g.attributes.normal,M=new Map();for(let i=0;i<P.count;i++){const s=(P.getX(i)*8192|0)+','+(P.getY(i)*8192|0)+','+(P.getZ(i)*8192|0);const q=M.get(s);if(q)q.push(i);else M.set(s,[i])}for(const q of M.values())if(q.length>1){let a=0,b=0,c=0;for(const i of q){a+=N.getX(i);b+=N.getY(i);c+=N.getZ(i)}const l=Math.hypot(a,b,c)||1;for(const i of q)N.setXYZ(i,a/l,b/l,c/l)}return g}
export function emberMat(c=0xff6a1c,i=6){return new T.MeshStandardMaterial({color:0x120804,emissive:c,emissiveIntensity:i,roughness:.6})}
export function moltenMat(o={}){const m=new T.MeshStandardMaterial({color:0x2a0e05,roughness:.35});return wrap(m,{key:'molt',fp:'',map:`float mf;{vec2 q=vWP.xz*${(o.sc??.12).toFixed(3)}+vec2(uTime*${(o.sp??.02).toFixed(3)},uTime*.006);float a=texture2D(uNoise,q+.12*texture2D(uNoise,q*.6-uTime*.008).rg).r;float b=texture2D(uNoise,q*2.3-uTime*.013).g;mf=smoothstep(.30,.72,a*.7+b*.35);diffuseColor.rgb=mix(vec3(.05,.02,.012),vec3(.6,.2,.05),mf);}`,emis:`totalEmissiveRadiance+=mix(vec3(.25,.02,.0),mix(vec3(2.2,.36,.03),vec3(4.6,1.6,.22),smoothstep(.55,1.,mf)),mf)*${(o.k??1).toFixed(2)};`})}
// ------------------------------------------------ shared materials
export const MAT={};
export function makeMats(){const M=MAT;const add=(k,m)=>M[k]=m;
 for(const n of['brick','adobe','rooftile','wood','steel','paint','slab','canvas','leather','porcelain'])add(n,uvs(n,{scale:{brick:2.4,adobe:4,rooftile:3.2,wood:1.8,steel:3.2,paint:2.6,slab:4,canvas:1.4,leather:.8,porcelain:1.6}[n],metal:n==='steel'?.85:0,dust:n==='porcelain'?.3:1}));
 add('copper',uvs('copper',{scale:2.2,metal:1}));add('iron',uvs('steel',{scale:2.4,metal:.9,color:0x6b625c}));add('adobe2',uvs('adobe',{scale:4,color:0xe9c9a4}));add('adobe3',uvs('adobe',{scale:4,color:0xb7a596}));add('adobe4',uvs('adobe',{scale:4,color:0x9fb0a0}));add('soot',uvs('brick',{scale:2.4,color:0x6a5a55}));add('brickdark',uvs('brick',{scale:2.4,color:0x9a8078}));
 add('rock',surf('rock',{scale:7}));add('rockpale',surf('rock',{scale:7,color:0xd8d2cc}));add('ashrock',surf('ash',{scale:4}));add('saltrock',surf('salt',{scale:5}));add('clayrock',surf('clay',{scale:5}));add('biscuit',uvs('porcelain',{scale:2,color:0xd6b496,rough:4}));
 add('teal',new T.MeshPhysicalMaterial({color:0x2f9c92,roughness:.08,metalness:0,transmission:0,clearcoat:1,emissive:0x0c4f4a,emissiveIntensity:.8}));
 add('tealGlow',new T.MeshStandardMaterial({color:0x134a46,emissive:0x35f0d8,emissiveIntensity:2.6,roughness:.2}));add('lamp',new T.MeshStandardMaterial({color:0x40260c,emissive:0xffb35a,emissiveIntensity:9,roughness:.4}));add('lampdim',new T.MeshStandardMaterial({color:0x40260c,emissive:0xffa040,emissiveIntensity:2.2,roughness:.4}));
 add('ember',emberMat(0xff5a14,7));add('white',new T.MeshStandardMaterial({color:0xf1eee6,roughness:.18}));add('dark',new T.MeshStandardMaterial({color:0x0c0a09,roughness:.9}));add('molten',moltenMat());
 for(const n of['q_barrel','q_crate1','q_crate2','q_cask','q_can','q_toolbox','q_comp','p_trunk','p_quiver','r_b3'])add('ph_'+n,photoMat(n));
 // tools
 add('w_brass',new T.MeshStandardMaterial({color:0xc79a52,metalness:1,roughness:.27}));M.w_brass=uvs('copper',{scale:.5,metal:1,local:true,color:0xf0dca0,ns:.3});add('w_steel',uvs('steel',{scale:.55,metal:1,local:true,color:0xb8b4b0,rough:.8,ns:.35}));add('w_dark',uvs('steel',{scale:.4,metal:.9,local:true,color:0x55504c,rough:.9,ns:.3}));add('w_paint',uvs('paint',{scale:.42,local:true,ns:.8}));add('w_wood',uvs('wood',{scale:.42,local:true,color:0xb07a50,rough:.6,ns:.5}));add('w_leather',uvs('leather',{scale:.22,local:true,ns:.8}));add('w_glass',new T.MeshStandardMaterial({color:0x0e3a36,emissive:0x2be0c8,emissiveIntensity:.7,roughness:.1}));add('w_red',new T.MeshStandardMaterial({color:0x7a1c10,emissive:0xff4a18,emissiveIntensity:1.2,roughness:.3}));add('w_porc',new T.MeshStandardMaterial({color:0xf3f0e8,roughness:.14}));add('v_canvas',uvs('canvas',{scale:1.2,local:true,color:0xd9a860,side:T.DoubleSide}));add('v_paint',uvs('paint',{scale:.95,local:true,ns:1.1,edge:.8,color:0xe6dccd}));add('v_rubber',uvs('leather',{scale:.3,local:true,color:0x6a625c,rough:1.25}));add('v_steel',uvs('steel',{scale:1.5,metal:.9,local:true,color:0x9a9490}));add('v_copper',uvs('copper',{scale:1.2,metal:1,local:true}));add('v_wood',uvs('wood',{scale:1,local:true}));add('v_leather',uvs('leather',{scale:.5,local:true}));
 // glazes
 for(const k of['cobalt','iron','celadon','oxblood','mender','terra'])add('g_'+k,glaze(k,{rough:k==='terra'?.62:.15}));
 add('g_gold',uvs('brass',{local:true,scale:.4,color:0xd9b06a,ns:.6}));add('g_joint',uvs('gunmetal',{local:true,scale:.5,color:0x9a938c,ns:.7}));add('g_ember',emberMat(0xff6418,8));add('g_blue',emberMat(0x4aa8ff,6));
 return M}
// ------------------------------------------------ enemy part sets.  geometry pivots at the joint, limb hangs along -Y
const L1=(p,s=28)=>lathe(p,Math.round(s*1.5),{unit:true,div:p.length*6});
const lobed=(p,n,amp,v0,v1,o)=>flute(lathe(p,n*(isLite()?6:8),{unit:true,div:p.length*7}),n,amp,v0,v1,o);
const spindle=(l,r,k=.55,n=9)=>{const g=lathe([[.001,0],[r*.55,-l*.02],[r*.62,-l*.06],[r*.9,-l*.16],[r,-l*.30],[r*.86,-l*.5],[r*k,-l*.72],[r*.42,-l*.86],[r*.56,-l*.92],[r*.5,-l*.97],[.001,-l]],n*6,{unit:true,div:62});return flute(g,n,.13,.20,.72)};
// a riveted brass hinge where two fired pieces meet
const LK=(p,s)=>flute(lathe(p,132,{unit:true,div:p.length*7}),22,.045,.12,.42,{lobe:1});
const LB=(p,s)=>flute(lathe(p,120,{unit:true,div:p.length*7}),20,.05,.10,.55,{lobe:1});
const hinge=(r)=>merge([sphere(r*.92,22,14),xf(cyl(r*.72,r*.72,r*2.16,22),0,0,0,0,0,Math.PI/2),xf(cyl(r*.40,r*.40,r*2.40,14),0,0,0,0,0,Math.PI/2),...[0,1,2,3,4,5].flatMap(i=>[1,-1].map(s=>xf(sphere(r*.09,6,5),s*r*1.09,Math.sin(i*1.047)*r*.55,Math.cos(i*1.047)*r*.55)))]);
const ring=(r,t)=>torus(r,t,8,24);
export function enemyRigs(){const R={};
 // EWER - the line soldier: jug head whose spout is the gun
 {const P=[];const a=(n,par,mat,geo)=>P.push({n,par,mat,geo});
  a('hips',null,'g_cobalt',merge([lobed([[.001,-.17],[.10,-.165],[.17,-.10],[.20,0],[.15,.09],[.08,.12],[.001,.12]],14,.10,.12,.62),...[1,-1].map(q=>xf(L1([[.001,-.05],[.05,-.045],[.085,-.01],[.092,.02],[.06,.045],[.001,.05]],20),q*.115,-.06,.0,0,0,q*1.1))]));
  a('torso',null,'g_cobalt',merge([lobed([[.001,0],[.09,.005],[.115,.05],[.17,.17],[.26,.36],[.29,.50],[.25,.62],[.14,.69],[.09,.72],[.001,.725]],18,.085,.12,.52,{lobe:1}),...[1,-1].flatMap(q=>[xf(tube([[.20,.655,0],[.30,.700,0],[.365,.640,0],[.350,.545,0],[.285,.500,0]],t=>.024-.006*Math.sin(t*3.14),14,{div:30}),0,0,0,0,q>0?0:Math.PI),xf(L1([[.001,-.02],[.06,-.018],[.115,.005],[.125,.03],[.10,.055],[.04,.07],[.001,.072]],24),q*.255,.585,0,0,0,-q*.75)])]));
  a('torsoG',null,'g_gold',merge([xf(torus(.062,.011,10,34),0,.415,.306,-.10),xf(torus(.078,.006,8,34),0,.415,.298,-.10),...[-.036,-.012,.012,.036].map(x=>xf(cyl(.0045,.0045,Math.sqrt(.0038-x*x)*2,8),x,.415,.312,-.10)),...[0,1,2,3,4,5,6,7].map(i=>xf(sphere(.0062,8,6),Math.sin(i*.785)*.070,.415+Math.cos(i*.785)*.070,.304-Math.cos(i*.785)*.007))]));a('torsoF',null,'g_ember',xf(sphere(.056,16,10),0,.415,.286,0,0,0,[1,1,.40]));
  a('torsoR',null,'g_gold',merge([xf(ring(.115,.018),0,.045,0,Math.PI/2),xf(ring(.105,.016),0,.705,0,Math.PI/2)]));
  a('head',null,'g_cobalt',merge([L1([[.001,0],[.075,.004],[.085,.03],[.075,.06],[.13,.13],[.175,.24],[.16,.35],[.10,.43],[.085,.47],[.12,.53],[.125,.545],[.10,.54],[.07,.47],[.001,.44]],36),
   xf(tube([[0,.0,0],[0,.03,.10],[0,.11,.20],[0,.17,.30],[0,.175,.36]],t=>.062-.03*t+(t>.92?.012:0),14,{div:22}),0,.20,.10),
   xf(tube([[0,.50,-.09],[0,.55,-.19],[0,.44,-.28],[0,.28,-.27],[0,.17,-.16]],.020,10,{div:26}),0,0,0)]));
  a('eyes',null,'g_ember',merge([xf(sphere(.026,12,8),.085,.30,.135),xf(sphere(.026,12,8),-.085,.30,.135),xf(cyl(.024,.024,.02,12),0,.375,.462,1.52),xf(cyl(.075,.075,.01,16),0,.505,0)]));
  for(const s of['L','R']){a('ua'+s,null,'g_cobalt',spindle(.36,.075));a('sh'+s,null,'g_gold',hinge(.056));
   a('la'+s,null,'g_cobalt',s==='R'?merge([spindle(.34,.062),xf(L1([[.001,0],[.03,-.01],[.045,-.06],[.05,-.12],[.085,-.19],[.09,-.20],[.07,-.19],[.03,-.10],[.001,-.09]],20),0,-.32,0)]):merge([spindle(.34,.062),...[-.05,-.017,.017,.05].map((x,i)=>xf(spindle(.13,.016),x,-.33,.02,-.25,0,x*2)),xf(spindle(.10,.018),.05,-.31,.03,-.5,0,.9)]));
   a('ul'+s,null,'g_cobalt',spindle(.46,.098));a('ll'+s,null,'g_cobalt',merge([spindle(.46,.08),xf(L1([[.001,.085],[.032,.08],[.046,.04],[.070,.012],[.080,-.010],[.084,-.030],[.078,-.036],[.001,-.036]],28),0,-.455,.035,0,0,0,[.92,1,1.55])]));
   a('kn'+s,null,'g_gold',hinge(.047))}
  R.ewer={P,ul:.46,ll:.46,ua:.36,la:.36,hip:.10,hipY:.95,sh:[.27,.57],torsoY:.10,headY:.72,h:1.95,rad:.34,glz:'g_cobalt',shard:0xeef0f0}}
 // PIPKIN - three-legged pot
 {const P=[];const a=(n,mat,geo)=>P.push({n,mat,geo});
  a('pot','g_celadon',lobed([[.001,-.17],[.10,-.165],[.19,-.10],[.225,.0],[.20,.10],[.14,.155],[.155,.185],[.17,.19],[.13,.185],[.001,.14]],14,.075,.10,.52,{lobe:1}));
  a('lid','g_celadon',L1([[.17,-.01],[.172,.005],[.13,.045],[.06,.07],[.025,.075],[.035,.10],[.04,.12],[.02,.14],[.001,.142]],28));
  a('mouth','g_ember',merge([xf(sphere(.035,12,8),.08,.04,.195),xf(sphere(.035,12,8),-.08,.04,.195),xf(cyl(.135,.135,.02,20),0,.165,0)]));
  for(const i of[0,1,2])a('leg'+i,'g_celadon',merge([spindle(.20,.05),xf(sphere(.028,10,8),0,-.2,0)]));
  a('ear','g_gold',merge([xf(torus(.06,.014,8,18),.225,.08,0,0,0,0),xf(torus(.06,.014,8,18),-.225,.08,0)]));
  R.pipkin={P,h:.62,rad:.27,glz:'g_celadon',shard:0xa9c4ae}}
 // PLATTERER - two great platters as shields, amphora body
 {const P=[];const a=(n,mat,geo)=>P.push({n,mat,geo});
  a('hips','g_iron',lobed([[.001,-.2],[.14,-.19],[.23,-.10],[.26,.02],[.18,.12],[.001,.14]],16,.10,.14,.70));
  a('torso','g_iron',merge([lobed([[.001,0],[.12,.005],[.15,.06],[.27,.24],[.40,.52],[.42,.68],[.33,.84],[.17,.92],[.13,.98],[.15,1.02],[.001,1.02]],20,.07,.10,.50,{lobe:1}),xf(tube([[.30,.86,0],[.46,.98,0],[.50,.82,0],[.41,.66,0]],.032,10),0,0,0),xf(tube([[-.30,.86,0],[-.46,.98,0],[-.50,.82,0],[-.41,.66,0]],.032,10),0,0,0)]));
  a('head','g_iron',L1([[.001,0],[.12,.01],[.17,.08],[.16,.18],[.19,.24],[.20,.25],[.15,.24],[.001,.17]],32));
  a('eyes','g_ember',merge([xf(box(.20,.035,.03,.012),0,.11,.155),xf(cyl(.14,.14,.01,18),0,.215,0)]));a('trim','g_gold',merge([xf(ring(.15,.022),0,.055,0,Math.PI/2),xf(ring(.155,.02),0,.99,0,Math.PI/2)]));
  for(const s of['L','R']){a('ua'+s,'g_iron',spindle(.42,.11));a('la'+s,'g_iron',spindle(.42,.095));a('sh'+s,'g_gold',hinge(.085));a('ul'+s,'g_iron',spindle(.46,.15));a('ll'+s,'g_iron',merge([spindle(.46,.13),xf(L1([[.001,.08],[.05,.07],[.12,-.02],[.125,-.04],[.001,-.04]],20),0,-.455,.04,0,0,0,[1,1,1.3])]));a('kn'+s,'g_gold',hinge(.070));
   a('pl'+s,'g_iron',xf(L1([[.001,.0],[.28,.005],[.42,.03],[.56,.085],[.60,.095],[.61,.085],[.57,.06],[.42,.0],[.24,-.045],[.22,-.07],[.18,-.07],[.17,-.045],[.001,-.04]],48),0,0,0,Math.PI/2,0,0))}
  R.platter={P,ul:.46,ll:.46,ua:.42,la:.42,hip:.16,hipY:.98,sh:[.42,.78],torsoY:.12,headY:1.0,h:2.35,rad:.5,glz:'g_iron',shard:0xefe6d6}}
 // MENDER - gold-seamed, broken once already. blade arms
 {const P=[];const a=(n,mat,geo)=>P.push({n,mat,geo});const blade=(l,w)=>{const g=new T.BufferGeometry();const p=[],u=[];const pr=t=>w*(1-t)*(.9+.35*Math.sin(t*9))+.002;const N=7;for(let i=0;i<N;i++){const t0=i/N,t1=(i+1)/N,y0=-l*t0,y1=-l*t1,a_=pr(t0),b=pr(t1),h=.02*(1-t0),k=.02*(1-t1);const F=(A,B,C)=>{for(const q of[A,B,C]){p.push(...q);u.push(q[0]*3+.5,-q[1])}};F([0,y0,h],[-a_,y0,0],[-b,y1,0]);F([0,y0,h],[-b,y1,0],[0,y1,k]);F([a_*.45,y0,0],[0,y0,h],[0,y1,k]);F([a_*.45,y0,0],[0,y1,k],[b*.45,y1,0]);F([-a_,y0,0],[0,y0,-h],[-b,y1,0]);F([0,y0,-h],[0,y1,-k],[-b,y1,0]);F([0,y0,-h],[a_*.45,y0,0],[0,y1,-k]);F([a_*.45,y0,0],[b*.45,y1,0],[0,y1,-k])}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.computeVertexNormals();return g};
  a('hips','g_mender',L1([[.001,-.15],[.08,-.145],[.14,-.08],[.15,0],[.10,.09],[.001,.11]]));
  a('torso','g_mender',L1([[.001,0],[.07,.005],[.085,.06],[.10,.14],[.19,.34],[.23,.48],[.18,.60],[.09,.67],[.06,.71],[.001,.715]],36));
  a('head','g_mender',merge([L1([[.001,-.02],[.05,-.01],[.085,.05],[.115,.15],[.11,.24],[.07,.31],[.001,.335]],30),xf(blade(.34,.05),0,.24,-.05,2.2),xf(blade(.24,.04),.06,.23,-.04,2.35,.3),xf(blade(.24,.04),-.06,.23,-.04,2.35,-.3)]));
  a('eyes','g_ember',merge([xf(box(.012,.17,.02,.005),0,.15,.112),xf(box(.09,.012,.02,.005),0,.18,.108)]));a('core','g_ember',xf(sphere(.05,14,10),0,.42,.185));
  for(const s of['L','R']){a('ua'+s,'g_mender',spindle(.36,.055));a('la'+s,'g_mender',merge([spindle(.26,.045),xf(blade(.78,.085),0,-.2,0,0,s==='L'?0:Math.PI)]));a('sh'+s,'g_gold',hinge(.046));a('ul'+s,'g_mender',spindle(.50,.075));a('ll'+s,'g_mender',merge([spindle(.40,.06),xf(blade(.30,.05),0,-.34,0,-.35)]));a('kn'+s,'g_gold',hinge(.040))}
  R.mender={P,ul:.50,ll:.52,ua:.36,la:.55,hip:.09,hipY:.98,sh:[.21,.55],torsoY:.10,headY:.72,h:1.95,rad:.3,glz:'g_mender',shard:0xf4f1ea}}
 // CENSER - flying bell with a turning ring of cups
 {const P=[];const a=(n,mat,geo)=>P.push({n,mat,geo});
  a('bell','g_oxblood',LB([[.001,.48],[.05,.47],[.07,.42],[.10,.36],[.24,.28],[.33,.12],[.36,-.06],[.40,-.22],[.46,-.30],[.47,-.32],[.42,-.31],[.34,-.18],[.001,-.02]],44));
  a('trim','g_gold',merge([xf(ring(.46,.022),0,-.31,0,Math.PI/2),xf(ring(.10,.02),0,.365,0,Math.PI/2),xf(torus(.07,.016,8,20),0,.53,0)]));
  a('fire','g_ember',merge([xf(sphere(.17,18,12),0,-.18,0),xf(cyl(.30,.30,.01,24),0,-.12,0)]));
  a('ring','g_gold',merge([xf(torus(.72,.016,8,48),0,0,0,Math.PI/2),...[0,1,2,3,4,5].map(i=>{const q=i*Math.PI/3;return xf(cyl(.008,.008,.42,6),Math.cos(q)*.52,.05,Math.sin(q)*.52,0,-q,1.42)})]));
  a('cups','g_oxblood',merge([0,1,2,3,4,5].map(i=>{const q=i*Math.PI/3;return xf(L1([[.001,-.09],[.05,-.085],[.045,-.07],[.075,-.03],[.09,.04],[.095,.05],[.07,.03],[.001,-.03]],18),Math.cos(q)*.72,-.05,Math.sin(q)*.72)})));
  a('chain','g_joint',merge([0,1,2,3,4].map(i=>xf(torus(.035,.009,6,12),0,-.36-i*.075,0,0,i%2?1.57:0,0,[1,1.4,1])).concat([xf(L1([[.001,-.12],[.03,-.09],[.05,0],[.02,.06],[.001,.07]],14),0,-.78,0)])));
  R.censer={P,h:1.1,rad:.52,glz:'g_oxblood',shard:0x8a2018}}
 // KILNBACK - walking bottle kiln
 {const P=[];const a=(n,mat,geo)=>P.push({n,mat,geo});
  a('hips','g_terra',LK([[.001,-.42],[.32,-.40],[.52,-.2],[.56,.05],[.42,.25],[.001,.28]],36));
  a('torso','g_terra',LK([[.001,0],[.42,.01],[.55,.12],[.82,.55],[1.02,1.05],[1.05,1.45],[.90,1.78],[.62,1.98],[.40,2.12],[.001,2.14]],52));
  a('stack','g_terra',merge([xf(L1([[.001,0],[.42,0],[.40,.25],[.24,.7],[.17,1.05],[.20,1.12],[.21,1.15],[.12,1.12],[.001,1.0]],32),0,1.55,-.55,-.32),xf(L1([[.001,0],[.16,0],[.13,.3],[.10,.55],[.13,.6],[.07,.58],[.001,.5]],20),.48,1.62,-.42,-.3,0,-.3),xf(L1([[.001,0],[.16,0],[.13,.3],[.10,.55],[.13,.6],[.07,.58],[.001,.5]],20),-.48,1.62,-.42,-.3,0,.3)]));
  a('head','g_terra',merge([L1([[.001,-.05],[.22,-.02],[.30,.12],[.28,.30],[.17,.42],[.001,.46]],32),xf(tube([[-.24,.24,.1],[0,.36,.27],[.24,.24,.1]],.05,10),0,-.02,.02)]));
  a('eyes','g_ember',merge([xf(sphere(.05,12,8),.12,.17,.255),xf(sphere(.05,12,8),-.12,.17,.255)]));
  a('doorF','g_joint',merge([xf(torus(.36,.06,12,40),0,1.05,1.05,-.10),...[-.2,-.07,.07,.2].map(x=>xf(cyl(.018,.018,.62,8),x,1.05,1.08,-.10))]));
  a('fire','g_ember',xf(sphere(.33,24,16),0,1.05,.96,0,0,0,[1,1,.45]));
  for(const s of['L','R']){a('ua'+s,'g_terra',spindle(.95,.29));a('la'+s,'g_terra',merge([spindle(.85,.27,.7),xf(L1([[.001,.16],[.16,.12],[.30,-.04],[.34,-.20],[.26,-.36],[.10,-.42],[.001,-.42]],28),0,-.86,0)]));a('sh'+s,'g_joint',hinge(.24));a('ul'+s,'g_terra',spindle(.75,.33));a('ll'+s,'g_terra',merge([spindle(.75,.30,.75),xf(L1([[.001,.16],[.14,.15],[.30,-.04],[.32,-.10],[.001,-.10]],24),0,-.74,.08,0,0,0,[1,1,1.3])]));a('kn'+s,'g_joint',hinge(.185))}
  R.kiln={P,ul:.75,ll:.80,ua:.95,la:1.15,hip:.42,hipY:1.62,sh:[1.08,1.45],torsoY:.22,headY:2.12,h:4.3,rad:1.15,glz:'g_terra',shard:0xb9653f}}
 // DRAYAGE - an eight-legged walking kiln (boss)
 {const P=[];const a=(n,mat,geo)=>P.push({n,mat,geo});
  a('body','g_terra',merge([xf(L1([[.001,-1.5],[1.6,-1.45],[2.6,-.7],[2.9,.4],[2.5,1.6],[1.7,2.7],[1.0,4.1],[.75,5.4],[.9,5.7],[.95,5.8],[.6,5.7],[.001,5.0]],64),0,0,0,0,0,0,[1,1,1.35]),...[-2,2].flatMap(z=>[1,-1].map(s=>xf(L1([[.001,0],[.5,0],[.42,.8],[.28,1.7],[.36,1.85],[.2,1.8],[.001,1.5]],24),s*1.4,1.7,z,z>0?.18:-.18,0,-s*.22)))]));
  a('bands','g_gold',merge([-.6,.5,1.7].map((y,i)=>xf(torus([2.68,2.92,2.48][i],.07,8,64),0,y,0,Math.PI/2,0,0,[1,1.35,1]))));
  a('doors','g_joint',merge([1,-1].flatMap(s=>[-1.5,1.5].map(z=>xf(torus(.62,.12,10,28),s*2.62,.35,z,0,Math.PI/2)).concat(...[-1.5,1.5].map(z=>[-.3,0,.3].map(q=>xf(cyl(.035,.035,1.2,8),s*2.68,.35,z+q)))))));
  a('fire','g_ember',merge([1,-1].flatMap(s=>[-1.5,1.5].map(z=>xf(sphere(.58,20,14),s*2.45,.35,z,0,0,0,[.4,1,1]))).concat([xf(sphere(.7,20,14),0,5.5,0,0,0,0,[1,.5,1])])));
  a('face','g_terra',merge([xf(L1([[.001,-.7],[.5,-.6],[.75,0],[.6,.7],[.001,.95]],36),0,.9,3.7,.35),xf(tube([[-.62,1.35,4.1],[0,1.65,4.42],[.62,1.35,4.1]],.12,12),0,0,0)]));a('eyes','g_ember',merge([.28,-.28].map(x=>xf(sphere(.14,16,10),x,1.12,4.34))));
  for(let i=0;i<8;i++){a('ul'+i,'g_terra',spindle(2.3,.36));a('ll'+i,'g_terra',merge([spindle(2.9,.30,.5),xf(sphere(.18,14,10),0,-2.88,0)]));a('kn'+i,'g_gold',hinge(.25))}
  R.dray={P,ul:2.3,ll:2.9,h:6,rad:3.4,glz:'g_terra',shard:0xb9653f}}
 for(const k in R)for(const p of R[k].P)convexity(p.geo,p.mat==='g_terra'?.7:1);
 return R}
// ------------------------------------------------ the Magpie: a three-wheeled land yacht
export function magpieModel(){const root=new T.Group();const b=new Bag();
 // hull: canoe-like tube frame with painted panels.  +Z forward
 b.add('v_paint',lathe([[.001,-1.9],[.20,-1.75],[.42,-1.1],[.50,-.2],[.46,.7],[.30,1.5],[.12,2.05],[.001,2.15]],28),0,.62,0,Math.PI/2,0,0,[1,1,.72]);
 b.add('v_wood',box(.72,.05,1.5,.02),0,.90,-.35);b.add('v_leather',box(.52,.16,.50,.06),0,.98,-.70);b.add('v_leather',box(.52,.62,.14,.06),0,1.28,-.98,-.22);b.add('v_paint',box(.86,.34,.10,.04),0,1.08,.52,.5);b.add('v_copper',torus(.17,.022,10,30),0,1.18,.26,.9);b.add('v_steel',cyl(.018,.018,.4,8),0,1.08,.40,-.7);
 for(const s of[1,-1]){b.add('v_steel',tube([[s*.40,.72,-1.2],[s*.52,.95,-.4],[s*.44,.92,.7],[s*.2,.72,1.6]],.032,10),0,0,0);b.add('v_steel',tube([[s*.30,.55,-1.05],[s*.8,.62,-1.05],[s*1.25,.55,-1.05]],.045,10),0,0,0);b.add('v_steel',tube([[s*.34,.85,-.9],[s*.8,.80,-1.0],[s*1.2,.58,-1.05]],.028,8),0,0,0);b.add('v_copper',xf(cyl(.09,.09,.16,18),0,0,0,0,0,Math.PI/2),s*1.27,.55,-1.05);
  b.add('v_wood',box(.22,.24,.46,.03),s*.52,.84,-1.25);b.add('v_leather',box(.24,.03,.05,.01),s*.52,.90,-1.25)}
 b.add('v_steel',tube([[0,.75,1.7],[0,.95,2.0],[0,.80,2.25]],.05,10),0,0,0);b.add('v_steel',tube([[.13,.52,2.35],[.13,.80,2.2],[0,.95,2.02]],.03,8),0,0,0);b.add('v_steel',tube([[-.13,.52,2.35],[-.13,.80,2.2],[0,.95,2.02]],.03,8),0,0,0);
 // rear engine coil and exhaust
 b.add('v_copper',xf(cyl(.20,.24,.42,24),0,0,0,Math.PI/2),0,.92,-1.55);for(let i=0;i<6;i++)b.add('v_steel',torus(.235,.014,8,28),0,.92,-1.38-i*.062);b.add('tealGlow',sphere(.13,18,12),0,.92,-1.80);for(const s of[1,-1])b.add('v_copper',tube([[s*.14,.98,-1.4],[s*.26,1.12,-1.6],[s*.28,1.10,-2.0]],.04,10),0,0,0);
 // lantern
 b.add('v_copper',xf(cyl(.11,.14,.12,18),0,0,0,Math.PI/2),0,1.05,1.32);b.add('lamp',xf(cyl(.10,.10,.02,18),0,0,0,Math.PI/2),0,1.05,1.39);
 // mast
 b.add('v_steel',cyl(.035,.05,3.3,12),0,2.45,-.25);b.add('v_copper',sphere(.08,14,10),0,4.14,-.25);b.add('v_copper',cyl(.008,.012,.5,6),0,4.4,-.25);for(const s of[1,-1])b.add('v_steel',tube([[s*.05,4.0,-.25],[s*.9,.65,-1.05]],.006,5),0,0,0);b.add('v_steel',tube([[0,4.0,-.25],[0,.98,1.75]],.006,5),0,0,0);
 const body=b.group(MAT);root.add(body);
 // sail on boom
 const boom=new T.Group();boom.position.set(0,2.02,-.25);boom.scale.y=.92;{const N=12,Mn=10,p=[],u=[],ix=[];for(let j=0;j<=Mn;j++)for(let i=0;i<=N;i++){const a=i/N,v=j/Mn;const w=(1-v)*1.9+.12;p.push(.38*Math.sin(a*Math.PI*.9)*(1-v*.75),v*2.15+.04*Math.sin(a*3.14),-a*w);u.push(a*w,v*2.1)}for(let j=0;j<Mn;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,c=a+N+1;ix.push(a,a+1,c,a+1,c+1,c)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();const s=new T.Mesh(g,MAT.v_canvas);s.castShadow=s.receiveShadow=true;boom.add(s);const bb=new Bag();bb.add('v_wood',xf(cyl(.03,.03,2.1,10),0,0,0,Math.PI/2),0,-.02,-1.0);for(let k=1;k<5;k++)bb.add('v_copper',tube([[.02,.42*k,0],[.38*(1-k*.17)*.9+.02,.42*k,-.9*(1-k*.19)],[.12*(1-k*.17),.42*k,-(1.9*(1-k*.195)+.1)]],.012,6),0,0,0);boom.add(bb.group(MAT))}root.add(boom);
 // guns
 const guns=new T.Group();guns.position.set(0,1.12,1.02);{const g=new Bag();for(const s of[1,-1]){g.add('v_steel',xf(cyl(.035,.035,.9,14),0,0,0,Math.PI/2),s*.14,0,.35);g.add('v_copper',xf(cyl(.05,.05,.12,14),0,0,0,Math.PI/2),s*.14,0,.80);g.add('v_paint',box(.12,.14,.34,.02),s*.14,0,0);g.add('v_copper',xf(cyl(.10,.10,.09,20),0,0,0,0,0,Math.PI/2),s*.27,0,.02)}g.add('v_steel',cyl(.05,.06,.2,12),0,-.12,0);guns.add(g.group(MAT))}root.add(guns);
 const wheels=[];const wh=(r,w)=>{const g=new Bag();g.add('v_rubber',xf(torus(r-.06,.075,10,40),0,0,0,0,Math.PI/2,0,[1,1,w]),0,0,0);g.add('v_steel',xf(torus(r-.13,.022,8,36),0,0,0,0,Math.PI/2),0,0,0);for(let i=0;i<14;i++){const a=i/14*6.283;g.add('v_steel',xf(cyl(.009,.009,r-.12,5),0,0,0,a),(i%2?.03:-.03),Math.cos(a)*(r-.12)/2,Math.sin(a)*(r-.12)/2)}g.add('v_copper',xf(cyl(.09,.09,.18,18),0,0,0,0,0,Math.PI/2),0,0,0);return g.group(MAT)};
 for(const[x,y,z,r]of[[1.42,.55,-1.05,.56],[-1.42,.55,-1.05,.56],[0,.48,2.35,.50]]){const g=new T.Group();const w=wh(r,1.25);g.add(w);g.position.set(x,y,z);root.add(g);wheels.push({g,w,r,y})}
 root.userData={boom,guns,wheels,seat:V3(0,1.06,-.72),bar:V3(0,1.2,.22)};return root}
