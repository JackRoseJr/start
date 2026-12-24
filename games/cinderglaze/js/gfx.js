// Cinderglaze - rendering: materials, sky, post-processing
import * as T from 'three';
import {TS as SMT,MS as SMM} from './small.js';
export const U={uTime:{value:0},uWet:{value:0},uDust:{value:new T.Vector4(.75,.45,.28,.35)},uNoise:{value:null},uCrack:{value:null},uWaterN:{value:null},
 uBake:{value:null},uBk:{value:new T.Vector4(0,0,1,0)},uSunDir:{value:new T.Vector3(.4,.5,.3).normalize()},uSunCol:{value:new T.Color(1,.8,.6)},uSkyTop:{value:new T.Color(.2,.35,.6)},uSkyHor:{value:new T.Color(.8,.6,.45)},uGround:{value:new T.Color(.4,.25,.16)},
 uFog:{value:new T.Vector4(.004,.02,0,1)},uFogCol:{value:new T.Color(.8,.55,.4)},uCloud:{value:new T.Vector4(.5,.5,.02,0)},uCloudCol:{value:new T.Color(1,.9,.8)},uCloudDark:{value:new T.Color(.35,.3,.35)},uStorm:{value:new T.Vector4(0,0,1,0)},uStars:{value:0},uFlash:{value:new T.Vector4(0,1,0,0)},uInterior:{value:0},uWind:{value:new T.Vector2(1,.3)},
 uSnow:{value:0},uRain:{value:0},uSunK:{value:1},uCov:{value:null},uCk:{value:new T.Vector4(0,0,1,0)},uSkyA:{value:null},uSkyB:{value:null},uSkyK:{value:0},uSkyTA:{value:new T.Vector4(1,1,1,0)},uSkyTB:{value:new T.Vector4(1,1,1,0)},uSkyE:{value:new T.Vector4(.13,.6,.4,0)}};
const TEX={},loader=new T.TextureLoader();
export const NAMES=['clay','sand','rock','gravel','salt','brick','adobe','rooftile','wood','copper','paint','steel','porcelain','slab','canvas','leather','moss','ash','walnut','brass','gunmetal'];
export const MODELS=['r_b2','r_b3','r_b4','r_b5','r_b6','r_c1','r_c2','r_f1','r_f2','r_ms','r_st','r_rk','p_trunk','p_branch','p_quiver','p_grass','p_bush','q_barrel','q_crate1','q_crate2','q_cask','q_can','q_toolbox','q_comp','t_rifle','t_rifacc','t_pistol','t_torch','t_drill','t_pwr','t_plane'];
const METAL=['copper','paint','steel','brass','gunmetal','p_grass','p_bush','q_barrel','q_crate1','q_crate2','q_cask','q_can','q_toolbox','q_comp','t_rifle','t_rifacc','t_pistol','t_torch','t_drill','t_pwr','t_plane'];
const PEOPLE=['h_cole','h_hand','h_fore','glovel','denim','bare','odpaint','blued','h_tobi','h_min1','h_min2','h_min3','h_cole_s','h_tobi_s','h_min1_s','h_min2_s','h_min3_s','h_boots','h_brow','h_lash','h_cole_h','h_grey_h','h_dark_h'];
const RELF=['clay','sand','rock','gravel','salt','moss','ash'];
// where the sun sits in each photographed sky (elevation, azimuth in degrees) and its horizon colour
export const SKIES={sunset:{el:7.6,az:218.6,hor:[.51,.416,.361]},day:{el:12.7,az:229.7,hor:[.8,.92,.98]},storm:{el:34.9,az:169.2,hor:[.26,.25,.25]},dusk:{el:4,az:218.8,hor:[.62,.46,.42]},mist:{el:48.1,az:217.4,hor:[.242,.24,.252]}};
let maxAniso=8,texK=(typeof window!=='undefined'&&window.TEXK)||1;// large ground photographs are only kept on the graphics card while a mission uses them
export const freeBig=()=>{for(const n in TEX){const i=TEX[n].image;if(i&&i.width>=2048&&!n.startsWith('sky'))TEX[n].dispose()}};
let small=false;export const setSmall=b=>{small=b};
// fetch that survives a patchy connection
export async function getJSON(name){const u='assets/'+(small&&SMM.has(name)?'models_s/':'models/')+name+'.json';for(let i=0;;i++){try{const r=await fetch(u);if(!r.ok)throw new Error('status '+r.status);return await r.json()}catch(e){if(i>3)throw new Error('a model did not arrive ('+name+')');await new Promise(q=>setTimeout(q,500*(i+1)*(i+1)))}}}
export function loadTex(name,srgb,go=0){return new Promise((res,rej)=>loader.load('assets/'+(small&&SMT.has(name)?'tex_s/':'tex/')+name+'.jpg',t=>{if(texK<1&&t.image.width>=1024&&!name.startsWith('sky_')){const c=document.createElement('canvas');c.width=t.image.width*texK;c.height=t.image.height*texK;c.getContext('2d').drawImage(t.image,0,0,c.width,c.height);t.image=c}t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=maxAniso;t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;TEX[name]=t;if(t.image.width<2048&&!name.endsWith('_h'))t.onUpdate=()=>{const i=t.image;t.onUpdate=null;t.source.data={width:i.width,height:i.height};if(i.close)i.close()};res(t)},undefined,()=>go<4?setTimeout(()=>loadTex(name,srgb,go+1).then(res,rej),500*(go+1)*(go+1)):rej(new Error('a picture did not arrive ('+name+')'))))}
export async function loadTextures(onP){const L=[];for(const n of NAMES)L.push([n+'_a',1],[n+'_n',0]);for(const n of MODELS)L.push([n+'_a',1],[n+'_n',0]);for(const n of METAL)L.push([n+'_m',0]);for(const n of RELF)L.push([n+'_h',0]);for(const n of PEOPLE)L.push([n+'_a',1],[n+'_n',0]);for(const n of['h_brow','h_lash','h_cole_h','h_grey_h','h_dark_h','bare','odpaint','blued'])L.push([n+'_m',0]);L.push(['h_eye_a',1]);for(const n of['cobalt','iron','celadon','oxblood','mender','terra','hand'])L.push(['gz_'+n+'_a',1],['gz_'+n+'_n',0]);for(const n of['iron','mender','hand'])L.push(['gz_'+n+'_m',0]);for(const n in SKIES)L.push(['sky_'+n,0]);for(const n of['smoke','fire','flame'])L.push(['fx_'+n+'_l',0],['fx_'+n+'_e',0]);L.push(['noise',0],['water_n',0],['crack',0]);let d=0;await Promise.all(L.map(([n,s])=>loadTex(n,s).then(()=>onP(++d/L.length))));for(const n in SKIES){const t=TEX['sky_'+n];t.wrapT=T.ClampToEdgeWrapping;t.generateMipmaps=false;t.minFilter=T.LinearFilter;t.needsUpdate=true}for(const n of['smoke','fire','flame'])for(const k of['_l','_e']){const t=TEX['fx_'+n+k];t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.generateMipmaps=false;t.minFilter=T.LinearFilter;t.anisotropy=1;t.needsUpdate=true}U.uSkyA.value=TEX.sky_sunset;U.uSkyB.value=TEX.sky_storm;U.uNoise.value=TEX.noise;U.uCrack.value=TEX.crack;U.uWaterN.value=TEX.water_n;return TEX}
export {TEX};
const LFB=T.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );','getDirectionalLightInfo( directionalLight, directLight );\n if(UNROLLED_LOOP_INDEX==0) directLight.color*=gTS;');
const COMMON=`
uniform float uTime,uWet,uInterior,uSnow,uRain;uniform vec4 uDust,uBk,uCk;uniform sampler2D uNoise,uBake,uCov;
varying vec3 vTP,vTN,vWP;float gWt,gSn,gOpen;
float tShadow(vec3 p){if(uBk.w<.5)return 1.;vec2 q=(p.xz-uBk.xy)*uBk.z;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return 1.;vec2 b=texture2D(uBake,q).rg;return smoothstep(-1.2,1.2,p.y-b.r);}
float tSkyAO(vec3 p){if(uBk.w<.5)return 1.;vec2 q=clamp((p.xz-uBk.xy)*uBk.z,0.,1.);vec2 b=texture2D(uBake,q).rg;return b.g;}
// is there open sky over this point? (roof-height map drawn once per mission)
float openSky(vec3 p){if(uInterior>.5)return 0.;if(uCk.w<.5)return 1.;vec2 q=(p.xz-uCk.xy)*uCk.z;if(q.x<.002||q.y<.002||q.x>.998||q.y>.998)return 1.;return smoothstep(-1.5,-.5,p.y-textureLod(uCov,q,0.).r);}
void weatherAt(vec3 p,float up){gOpen=(uWet+uSnow+uRain)>.001?openSky(p):1.;gWt=uWet*(uInterior>.5?1.:mix(.22,1.,gOpen));float a=uSnow*gOpen;gSn=0.;if(a>.004){vec2 nq=p.xz*.17;float n=texture2D(uNoise,nq).r*.6+texture2D(uNoise,nq*5.3).g*.4;float fn=texture2D(uNoise,p.xz*2.7+p.y*.6).g;float c=smoothstep(.40-.08*a,.68,up+(n-.5)*.16+(fn-.5)*.20);gSn=c*smoothstep(1.02-a*1.05,1.24-a*1.05,n*.62+fn*.16+c*.30);}}
vec3 snowCol(vec3 p){float n=texture2D(uNoise,p.xz*.9).r;return vec3(.70,.75,.83)*(.88+.2*n);}
vec2 h22(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.xx+a.yz)*a.zy);}
vec2 ripples(vec2 p){vec2 o=vec2(0.);for(int k=0;k<3;k++){vec2 q=p*(1.6+float(k)*.7)+float(k)*7.3;vec2 i=floor(q);vec2 h=h22(i+float(k)*13.);float ph=fract(uTime*(1.1+.5*h.x)+h.y);vec2 f=fract(q)-.5-(h-.5)*.45;float r=length(f);float w=sin((r-ph*.42)*52.)*exp(-abs(r-ph*.42)*22.)*(1.-ph)*step(h.y,uRain);o+=f/max(r,.02)*w;}return o;}
vec3 hN(vec4 s){vec2 n=s.rg*2.-1.;return vec3(n,sqrt(max(0.,1.-dot(n,n))));}
mat3 tFrame(vec3 e,vec3 n,vec2 uv){vec3 a=dFdx(e),b=dFdy(e);vec2 c=dFdx(uv),d=dFdy(uv);vec3 p=cross(b,n),q=cross(n,a);vec3 t=p*c.x+q*d.x,s=p*c.y+q*d.y;float k=inversesqrt(max(max(dot(t,t),dot(s,s)),1e-12));return mat3(t*k,s*k,n);}
`;
const VPARS=`varying vec3 vTP,vTN,vWP;`;
const VMAIN=`
{vec4 wp_=vec4(transformed,1.);vec3 n_=objectNormal;
#ifdef USE_INSTANCING
wp_=instanceMatrix*wp_;n_=mat3(instanceMatrix)*n_;
#endif
#ifdef LOCALMAP
vTP=position;vTN=normal;vWP=(modelMatrix*wp_).xyz;
#else
vTP=(modelMatrix*wp_).xyz;vTN=normalize(mat3(modelMatrix)*n_);vWP=vTP;
#endif
}`;
function inject(m,extra={}){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,extra.u||{});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VPARS+(extra.vp||'')).replace('#include <project_vertex>',(extra.vm||'')+VMAIN+'\n#include <project_vertex>');
 let f=s.fragmentShader.replace('#include <common>','#include <common>\nfloat gTS;\n'+COMMON+(extra.fp||''));
 f=f.replace('#include <map_fragment>',extra.map||'#include <map_fragment>').replace('#include <roughnessmap_fragment>',extra.rough||'#include <roughnessmap_fragment>').replace('#include <metalnessmap_fragment>',extra.metal||'#include <metalnessmap_fragment>').replace('#include <normal_fragment_maps>',extra.norm||'#include <normal_fragment_maps>');
 f=f.replace('#include <emissivemap_fragment>',(extra.emis||'#include <emissivemap_fragment>')+'\n gTS=tShadow(vWP);');
 f=f.replace('#include <lights_fragment_begin>',LFB).replace('#include <aomap_fragment>',`#include <aomap_fragment>
 {float sa=tSkyAO(vWP);reflectedLight.indirectDiffuse*=sa;reflectedLight.indirectSpecular*=mix(.25,1.,sa);}
 ${extra.ao||''}`);
 s.fragmentShader=f};
 m.customProgramCacheKey=()=>extra.key||'x';return m}
export const wrap=inject;
// photographs of one patch repeat; these are the true sizes (metres) relative to the old hand-made tiles
const TS={brick:1.15,adobe:.9,rooftile:1.25,wood:.62,slab:.8,steel:.9,copper:.8,paint:.95,canvas:.55,leather:.8};
// weather on a surface: a=albedo, n=world normal. sets gDu dust, gPud puddle, gWt wet, gSn snow
const WXA=(du)=>`weatherAt(vWP,n.y);${du}
 gPud=gWt*smoothstep(.985,1.,n.y)*smoothstep(.50,.60,texture2D(uNoise,vWP.xz*.045).r+uRain*.03);a*=mix(1.,.52,gWt*.85);a*=mix(1.,.6,gPud);a=mix(a,snowCol(vWP),gSn);gPud*=1.-gSn;`;
const WXR=`roughnessFactor=mix(roughnessFactor,.95,gDu*(1.-gWt));roughnessFactor=mix(roughnessFactor,roughnessFactor*.36+.03,gWt*.88);roughnessFactor=mix(roughnessFactor,.04,gPud);roughnessFactor=mix(roughnessFactor,.62,gSn);roughnessFactor=clamp(roughnessFactor,.04,1.);`;
// triplanar surface material (no UVs needed)
export function surf(name,o={}){const m=new T.MeshStandardMaterial({color:o.color??0xffffff,roughness:o.rough??1,metalness:o.metal??0,vertexColors:!!o.vc,side:o.side??T.FrontSide,emissive:o.emissive??0,emissiveIntensity:o.ei??1});
 if(o.local)m.defines={...m.defines,LOCALMAP:1};const mask=TEX[name+'_m'];const u={tA:{value:TEX[name+'_a']},tN:{value:TEX[name+'_n']},uSc:{value:1/((o.scale??3)*(TS[name]||1))},uNs:{value:o.ns??1},uDu:{value:o.dust??1}};if(mask)u.tM={value:mask};
 return inject(m,{u,key:'surf'+(o.local?1:0)+(mask?1:0)+(o.nowet?1:0),fp:`uniform sampler2D tA,tN;${mask?'uniform sampler2D tM;':''}uniform float uSc,uNs,uDu;uniform mat3 normalMatrix;vec4 gNR;vec3 gBW;vec2 qx,qy,qz;float gDu,gPud;`,
 map:`{vec3 n=normalize(vTN);gBW=pow(abs(n),vec3(6.));gBW/=gBW.x+gBW.y+gBW.z;vec3 p=vTP*uSc;qx=vec2(-p.z*sign(n.x),p.y);qy=p.xz;qz=vec2(p.x*sign(n.z),p.y);
 vec3 a=vec3(0.);if(gBW.x>.02)a+=texture2D(tA,qx).rgb*gBW.x;if(gBW.y>.02)a+=texture2D(tA,qy).rgb*gBW.y;if(gBW.z>.02)a+=texture2D(tA,qz).rgb*gBW.z;
 #ifndef LOCALMAP
 vec4 mv=texture2D(uNoise,vWP.xz*.013+vWP.y*.009);a*=.78+.44*mv.r;
 ${WXA(`float up=smoothstep(.35,.9,n.y);gDu=up*uDu*uDust.a*smoothstep(.25,.75,texture2D(uNoise,vWP.xz*.11).g+up*.25);a=mix(a,uDust.rgb*(.8+.4*mv.g),gDu*(1.-gWt));`)}
 #else
 gDu=0.;gPud=0.;gSn=0.;gWt=uWet;a*=.86+.28*texture2D(uNoise,vTP.xy*.7+vTP.z*.6).r;a*=mix(1.,.72,uWet*.6);
 #endif
 diffuseColor.rgb*=a;}`,
 rough:`vec4 nx=texture2D(tN,qx),ny=texture2D(tN,qy),nz=texture2D(tN,qz);float rr=nx.b*gBW.x+ny.b*gBW.y+nz.b*gBW.z;float roughnessFactor=roughness*rr;${WXR}`,
 metal:mask?`float metalnessFactor=(texture2D(tM,qx).r*gBW.x+texture2D(tM,qy).r*gBW.y+texture2D(tM,qz).r*gBW.z)*(1.-gDu)*(1.-gSn);`:`float metalnessFactor=metalness*(1.-gDu)*(1.-gSn);`,
 norm:`{vec3 n=normalize(vTN);float k=uNs*(1.-gPud*.95)*(1.-gSn*.75);vec3 a=hN(nx),b=hN(ny),c=hN(nz);a.xy*=k;b.xy*=k;c.xy*=k;
 // tangent frames per plane; image v runs down
 vec3 na=normalize(vec3(a.z*sign(n.x),-a.y,-a.x*sign(n.x)));vec3 nb=normalize(vec3(b.x,b.z*sign(n.y),-b.y));vec3 nc=normalize(vec3(c.x*sign(n.z),-c.y,c.z*sign(n.z)));
 na=normalize(vec3(n.x,na.y+n.y,na.z+n.z));nb=normalize(vec3(nb.x+n.x,n.y,nb.z+n.z));nc=normalize(vec3(nc.x+n.x,nc.y+n.y,n.z));
 vec3 w=normalize(na*gBW.x+nb*gBW.y+nc*gBW.z);
 #ifdef LOCALMAP
 normal=normalize(normalMatrix*w);
 #else
 if(uRain>.01&&gPud>.15&&length(vWP-cameraPosition)<22.)w=normalize(w+vec3(ripples(vWP.xz),0.).xzy*.16*gPud*gOpen);
 normal=normalize((viewMatrix*vec4(w,0.)).xyz);
 #endif
 #ifdef DOUBLE_SIDED
 normal*=faceDirection;
 #endif
 }`})}
// uv-mapped surface (uv in metres). photo:true = a scanned model with its own unwrap
export function uvs(name,o={}){const m=new T.MeshStandardMaterial({color:o.color??0xffffff,roughness:o.rough??1,metalness:o.metal??0,vertexColors:!!o.vc,side:o.side??T.FrontSide,emissive:o.emissive??0,emissiveIntensity:o.ei??1,transparent:!!o.transparent,opacity:o.opacity??1});
 if(o.local)m.defines={...m.defines,LOCALMAP:1};if(o.wear)m.defines={...m.defines,WEAR:1};if(o.edge)m.defines={...m.defines,EDGE:o.edge.toFixed(2)};const mask=TEX[name+'_m'];const u={tA:{value:TEX[name+'_a']},tN:{value:TEX[name+'_n']},uSc:{value:o.photo?1:1/((o.scale??3)*(TS[name]||1))},uNs:{value:o.ns??1},uDu:{value:o.dust??1}};if(mask)u.tM={value:mask};
 return inject(m,{u,key:'uvs'+(o.local?1:0)+(mask?1:0)+(o.photo?1:0)+(o.wear?1:0)+(o.edge?'e':''),vp:'varying vec2 vQ;'+(o.wear?'attribute float aWear;varying float vW;':''),vm:'vQ=uv;'+(o.wear?'vW=aWear;':''),fp:`varying vec2 vQ;${o.wear?'varying float vW;float gWr;':''}uniform sampler2D tA,tN;${mask?'uniform sampler2D tM;':''}uniform float uSc,uNs,uDu;float gDu,gPud,gEd;vec4 gN;`,
 map:`{gEd=0.;vec2 q=vQ*uSc;vec3 a=texture2D(tA,q).rgb;gN=texture2D(tN,q);
 #ifndef LOCALMAP
 vec3 n=normalize(vTN);vec4 mv=texture2D(uNoise,vWP.xz*.021+vWP.y*.017);a*=${o.photo?'.9+.2*mv.r':'.74+.52*mv.r'};
 ${WXA(`float up=smoothstep(.35,.9,n.y);gDu=up*uDu*uDust.a*smoothstep(.25,.75,texture2D(uNoise,vWP.xz*.11).g+up*.25);a=mix(a,uDust.rgb*(.8+.4*mv.g),gDu*(1.-gWt));`)}
 #else
 gDu=0.;gPud=0.;gSn=0.;gWt=uWet;a*=${o.photo?'1.':'.86+.28*texture2D(uNoise,q*.31).r'};a*=mix(1.,.78,uWet*.5);
 #endif
 diffuseColor.rgb*=a;
 #ifdef WEAR
 gWr=smoothstep(.38,.72,vW+(texture2D(uNoise,vTP.xy*9.+vTP.zz*7.).r-.5)*.9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.56,.50),gWr*.85);diffuseColor.rgb*=1.-.55*smoothstep(-.05,-.8,vW);
 #endif
 #ifdef EDGE
 // corners rub down to bright steel, inside corners collect grime (curvature measured from the surface itself)
 {vec3 n0=normalize(vTN);vec3 px=dFdx(vTP),py=dFdy(vTP),nx_=dFdx(n0),ny_=dFdy(n0);float cv=(dot(nx_,px)+dot(ny_,py))/max(dot(px,px)+dot(py,py),1e-12);float n1=texture2D(uNoise,vTP.xy*6.3+vTP.zz*4.1).r,n2=texture2D(uNoise,vTP.yz*23.+vTP.xx*17.).g;gEd=smoothstep(150.,520.,cv*(.45+1.1*n1)*(.6+.8*n2))*EDGE;gEd=max(gEd,smoothstep(.80,.97,n1*.62+n2*.42)*.55*EDGE);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.49,.47),gEd*.80);float gm=smoothstep(-60.,-420.,cv)*.55+smoothstep(.60,.15,n1)*.16;diffuseColor.rgb*=1.-gm;gN.b=clamp(gN.b+gm*.35,0.,1.);}
 #endif
 }`,
 rough:`float roughnessFactor=roughness*gN.b;${WXR}\n#ifdef WEAR\nroughnessFactor=mix(roughnessFactor,.34,gWr*.8);\n#endif\n#ifdef EDGE\nroughnessFactor=mix(roughnessFactor,.30,gEd*.75);\n#endif\n`,
 metal:(mask?`float metalnessFactor=texture2D(tM,vQ*uSc).r*(1.-gDu)*(1.-gSn);`:`float metalnessFactor=metalness*(1.-gDu)*(1.-gSn);`)+`\n#ifdef WEAR\nmetalnessFactor=mix(metalnessFactor,1.,gWr);\n#endif\n#ifdef EDGE\nmetalnessFactor=mix(metalnessFactor,1.,gEd);\n#endif\n`,
 norm:`{vec3 t=hN(gN);t.y=-t.y;t.xy*=uNs*(1.-gPud*.95)*(1.-gSn*.7);normal=normalize(tFrame(-vViewPosition,normal,vQ)*t);
 #ifndef LOCALMAP
 if(uRain>.01&&gPud>.15&&length(vWP-cameraPosition)<22.)normal=normalize(normal+(viewMatrix*vec4(vec3(ripples(vWP.xz),0.).xzy*.16*gPud*gOpen,0.)).xyz);
 #endif
 }`})}
// thin leaves and blades cut out of a photograph, lit through from behind, moved by the wind
export function leafy(name,o={}){const m=new T.MeshStandardMaterial({color:o.color??0xffffff,roughness:.8,metalness:0,side:T.DoubleSide,alphaTest:.5});m.alphaToCoverage=true;m.forceSinglePass=true;const u={tA:{value:TEX[name+'_a']},tN:{value:TEX[name+'_n']},tM:{value:TEX[name+'_m']},uSw:{value:o.sway??.35},uTr:{value:o.trans??.55}};
 return inject(m,{u,key:'leafy',vp:'varying vec2 vQ;varying float vHt;uniform float uTime,uSw;uniform vec2 uWind;',vm:`vQ=uv;vHt=position.y;{float b=position.y*position.y;
 #ifdef USE_INSTANCING
 float a=uTime*2.0+instanceMatrix[3].x*.31+instanceMatrix[3].z*.24;float w=length(uWind);
 transformed.xz+=(uWind*(sin(a)*.5+.55+.3*sin(a*2.7+position.x*9.))+vec2(sin(a*3.7+position.z*14.),cos(a*4.1+position.x*13.))*.12*w)*b*uSw;
 #endif
 }`,fp:'varying vec2 vQ;varying float vHt;uniform sampler2D tA,tN,tM;uniform float uTr,uSunK;uniform vec3 uSunDir,uSunCol;float gDu,gPud;vec3 gAl;',
 map:`{float al=texture2D(tM,vQ).r;float w=max(fwidth(al),.02);diffuseColor.a=clamp((al-.42)/w+.5,0.,1.);vec3 a=texture2D(tA,vQ).rgb;vec3 n=vec3(0.,.8,0.);weatherAt(vWP,.8);gDu=gPud=0.;a*=.80+.45*texture2D(uNoise,vWP.xz*.09).r;a*=mix(1.,.62,gWt*.7);a=mix(a,snowCol(vWP),gSn*.8*smoothstep(.1,.3,vHt));diffuseColor.rgb*=a;gAl=diffuseColor.rgb;}`,
 rough:'float roughnessFactor=mix(.85,.42,gWt);',metal:'float metalnessFactor=0.;',norm:'normal=normalize(mix(normal,normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),.45));',
 ao:`{float th=max(dot(normalize(vWP-cameraPosition),normalize(uSunDir)),0.);reflectedLight.directDiffuse+=gAl*uSunCol*uTr*(.25+pow(th,4.)*1.6)*gTS*uSunK;}`})}
// terrain: splat attribute x=ground B, y=path, z=wear  (rock by slope). four photographed layers blended by their real relief
const RELIEF={};
function relief(names){const k=names.join();if(RELIEF[k])return RELIEF[k];const N=512,D=new Uint8Array(N*N*4);const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});names.forEach((n,i)=>{const im=TEX[n+'_h']&&TEX[n+'_h'].image;if(!im){for(let j=0;j<N*N;j++)D[j*4+i]=128;return}x.setTransform(1,0,0,-1,0,N);x.drawImage(im,0,0,N,N);const d=x.getImageData(0,0,N,N).data;for(let j=0;j<N*N;j++)D[j*4+i]=d[j*4]});const t=new T.DataTexture(D,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return RELIEF[k]=t}
export function terrainMat(A,B,R,P,sc=[4,5,9,4],o={}){const m=new T.MeshStandardMaterial({color:0xffffff,roughness:1,metalness:0});
 const G={clay:.85,sand:.8,gravel:1.1,salt:.75,moss:.95,ash:.9,rock:.72},g=n=>G[n]||1;
 const u={aA:{value:TEX[A+'_a']},aN:{value:TEX[A+'_n']},bA:{value:TEX[B+'_a']},bN:{value:TEX[B+'_n']},rA:{value:TEX[R+'_a']},rN:{value:TEX[R+'_n']},pA:{value:TEX[P+'_a']},pN:{value:TEX[P+'_n']},tHt:{value:relief([A,B,P,R])},uS4:{value:new T.Vector4(1/(sc[0]*g(A)),1/(sc[1]*g(B)),1/(sc[2]*g(R)),1/(sc[3]*g(P)))},uRt:{value:new T.Color(...(o.rt||[1,1,1]))}};
 return inject(m,{u,key:'terr2',vp:'attribute vec3 splat;varying vec3 vSp;',vm:'vSp=splat;',fp:`uniform sampler2D aA,aN,bA,bN,rA,rN,pA,pN,tHt;uniform vec4 uS4;uniform vec3 uRt;varying vec3 vSp;float gPud;vec4 gNr;vec3 gNw;
 vec2 rotq(vec2 p){return mat2(.8,.6,-.6,.8)*p;}`,
 map:`{vec3 n=normalize(vTN);vec4 m1=texture2D(uNoise,vWP.xz*.011),m2=texture2D(uNoise,vWP.xz*.07),m3=texture2D(uNoise,vWP.xz*.0037),m4=texture2D(uNoise,vWP.xz*.41);
 float slope=1.-n.y;float rk=smoothstep(.17,.40,slope+(m2.r-.5)*.22+(m4.g-.5)*.08);float b=smoothstep(.25,.75,vSp.x+(m1.r-.5)*.9+(m2.g-.5)*.6);float pw=smoothstep(.2,.8,vSp.y+(m2.r-.5)*.6);
 vec4 wt=vec4((1.-b)*(1.-pw)*(1.-rk),b*(1.-pw)*(1.-rk),pw*(1.-rk),rk);
 vec3 vd=cameraPosition-vWP;float dist=length(vd);vd/=dist;float far=smoothstep(14.,80.,dist),nr0=smoothstep(24.,5.,dist);
 vec2 po=vd.xz/max(vd.y,.30)*nr0;
 vec2 ga=vWP.xz*uS4.x,gb=rotq(vWP.xz)*uS4.y,gp=vWP.xz*uS4.w;
 vec3 p=vWP*uS4.z;p.y+=(textureLod(uNoise,vWP.xz*.0043,5.).r-.5)*.8;float band=floor(p.y*3.);vec2 x_=vec2(-p.z*sign(n.x)+.31*band*0.,p.y),z_=vec2(p.x*sign(n.z),p.y);
 vec3 tw=pow(abs(n),vec3(7.));tw.y*=.5;tw/=tw.x+tw.y+tw.z;
 vec4 H=vec4(texture2D(tHt,ga).r,texture2D(tHt,gb).g,texture2D(tHt,gp).b,texture2D(tHt,x_).a*tw.x+texture2D(tHt,z_).a*tw.z+.5*tw.y);
 // step the view ray into the relief so stones stand up from the ground
 if(nr0>.01){float dp=.055;ga+=po*(H.x-.55)*dp*uS4.x;gb+=rotq(po)*(H.y-.55)*dp*uS4.y;gp+=po*(H.z-.55)*dp*uS4.w;H.x=texture2D(tHt,ga).r;H.y=texture2D(tHt,gb).g;H.z=texture2D(tHt,gp).b;ga+=po*(H.x-.55)*dp*.6*uS4.x;gp+=po*(H.z-.55)*dp*.6*uS4.w;}
 {vec4 q=(wt+H*.55)*step(vec4(.004),wt);float mx=max(max(q.x,q.y),max(q.z,q.w))-.20;q=max(q-mx,0.);q/=q.x+q.y+q.z+q.w;wt=mix(q,wt,far*.5);}
 vec3 c=vec3(0.);float ro=0.,hh=dot(H,wt);vec3 nw=vec3(0.);
 #define LAY(tA_,tN_,uv_,w_) if(w_>.01){vec3 k=texture2D(tA_,uv_).rgb,k2=texture2D(tA_,rotq(uv_)*.31+.37).rgb;k=mix(k,k2,.22+.45*far);vec4 q=mix(texture2D(tN_,uv_),texture2D(tN_,uv_*.23),far*.4);c+=k*w_;ro+=q.b*w_;vec3 t=hN(q);t.xy*=1.15;nw+=normalize(vec3(t.x+n.x,n.y,n.z-t.y))*w_;}
 LAY(aA,aN,ga,wt.x) LAY(bA,bN,gb,wt.y) LAY(pA,pN,gp,wt.z)
 if(wt.w>.01){vec2 xb=x_*vec2(.27,.31)+.13,zb=z_*vec2(.27,.31)+.41,yb=p.xz*.9;
  vec3 k=texture2D(rA,x_).rgb*tw.x+texture2D(rA,z_).rgb*tw.z+texture2D(aA,yb).rgb*tw.y;vec3 k2=texture2D(rA,xb).rgb*tw.x+texture2D(rA,zb).rgb*tw.z+texture2D(aA,yb*.31).rgb*tw.y;float mb=smoothstep(.35,.65,texture2D(uNoise,vec2(vWP.x+vWP.z,vWP.y)*.021).r);float mk=clamp(mb*.9+.25*far,0.,1.);k=mix(k,k2,mk)*uRt;
  // bedding planes: each stratum keeps its own tint right across the canyon
  float st=texture2D(uNoise,vec2(vWP.y*.062+(m3.r-.5)*.25,.37)).r*.6+texture2D(uNoise,vec2(vWP.y*.23+(m3.g-.5)*.2,.71)).g*.4;k*=mix(vec3(.80,.77,.76),vec3(1.18,1.13,1.08),smoothstep(.25,.75,st));
  vec4 na=texture2D(rN,x_),nc=texture2D(rN,z_),nb=texture2D(aN,yb);vec4 na2=texture2D(rN,xb),nc2=texture2D(rN,zb);ro+=(na.b*tw.x+nc.b*tw.z+nb.b*tw.y)*wt.w;vec3 a=hN(na),cc=hN(nc),bb=hN(nb),a2=hN(na2),c2=hN(nc2);a.xy=mix(a.xy,a2.xy,mk)*1.35+a2.xy*.35;cc.xy=mix(cc.xy,c2.xy,mk)*1.35+c2.xy*.35;
  vec3 q=normalize(vec3(n.x,-a.y+n.y,-a.x*sign(n.x)+n.z))*tw.x+normalize(vec3(cc.x*sign(n.z)+n.x,-cc.y+n.y,n.z))*tw.z+normalize(vec3(bb.x+n.x,n.y,n.z-bb.y))*tw.y;c+=k*wt.w;nw+=q*wt.w;}
 c*=(.70+.60*m1.r)*(.82+.36*m3.g)*mix(.72,1.14,smoothstep(.1,.75,hh));
 weatherAt(vWP,n.y);float low=smoothstep(.62,.34,hh);
 gPud=gWt*smoothstep(.955,.99,n.y)*smoothstep(.44,.56,m2.r*.55+m1.g*.35+low*.16+uRain*.05);c*=mix(1.,.46,gWt*.85);c*=mix(1.,.55,gPud);
 float sn=clamp(gSn*(.75+.5*(1.-hh))+gSn*gSn*.4,0.,1.);gSn=sn;c=mix(c,snowCol(vWP),sn);gPud*=1.-sn;
 nw=normalize(mix(normalize(nw),n,max(gPud*.96,sn*.72)));if(sn>.05){vec2 e=vec2(.03,0.);float s0=texture2D(uNoise,vWP.xz*.35).r;nw=normalize(nw+vec3(s0-texture2D(uNoise,(vWP.xz+e.xy*4.)*.35).r,0.,s0-texture2D(uNoise,(vWP.xz+e.yx*4.)*.35).r)*1.6*sn);}
 if(uRain>.01&&gPud>.12&&dist<24.)nw=normalize(nw+vec3(ripples(vWP.xz),0.).xzy*.18*gPud*gOpen);
 diffuseColor.rgb=c;gNr=vec4(ro,0.,0.,0.);gNw=nw;}`,
 rough:`float roughnessFactor=mix(gNr.r,gNr.r*.40,gWt*.85);roughnessFactor=mix(roughnessFactor,.05,gPud);roughnessFactor=clamp(mix(roughnessFactor,.6,gSn),.04,1.);`,metal:'float metalnessFactor=0.;',norm:'normal=normalize((viewMatrix*vec4(gNw,0.)).xyz);'})}
// ---------------- sky
export const SKYFN=`
uniform vec3 uSunDir,uSunCol,uSkyTop,uSkyHor,uGround,uFogCol,uCloudCol,uCloudDark;uniform vec4 uCloud,uStorm,uFlash;uniform float uStars,uSunK;
vec3 hazeCol(vec3 d){float s=max(dot(d,uSunDir),0.);vec3 c=uFogCol;c+=uSunCol*(pow(s,6.)*.22+pow(s,40.)*.30)*(.12+.88*uSunK);c*=.82+.18*smoothstep(-.3,.5,d.y);c+=uFlash.w*vec3(.55,.65,.9)*(.25+.75*pow(max(dot(d,uFlash.xyz),0.),3.));return c;}
`;
const SKYF=`precision highp float;uniform float uTime;uniform sampler2D uNoise,uSkyA,uSkyB;uniform vec4 uSkyTA,uSkyTB,uSkyE;uniform float uSkyK;uniform vec2 uWind;varying vec3 vD;uniform float uEnv;${SKYFN}
float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float cl(vec2 p){float w=textureLod(uNoise,p*.31+.2,2.).r-.5;p+=w*.10;float a=textureLod(uNoise,p*.42,3.).r*.60+textureLod(uNoise,p*1.05+.3,3.).r*.25+textureLod(uNoise,p*2.3+.7,2.5).r*.10+textureLod(uNoise,p*5.1,2.).r*.05;return smoothstep(.18,.82,a);}
// photographed skies: real clouds, stored with a soft shoulder, sun lined up with the game's sun
vec3 dec(vec3 t){t=pow(t,vec3(2.2))*2.857;return t/max(1.-.35*max(t.r,max(t.g,t.b)),.12);}
vec3 ph1(sampler2D s,vec3 d,float yaw,float pe){float el=asin(clamp(d.y,-.08,1.));float se=uSkyE.z;float e=el<se?el*pe/se:pe+(el-se)*(1.5708-pe)/(1.5708-se);float u=atan(d.z,d.x)*.1591549+.5+yaw;return dec(textureLod(s,vec2(u,(e+.0873)/1.658),0.).rgb);}
vec3 photo(sampler2D s,vec3 d,vec4 t,float pe,float sp){vec2 pq=d.xz/(d.y+.22);vec3 fa=textureLod(uNoise,pq*.55+uTime*.0016,0.).rgb,fb=textureLod(uNoise,pq*1.9-uTime*.0024,0.).rgb;vec2 fw=(fa.rg-.5)*.011+(fb.rg-.5)*.0045;d=normalize(d+vec3(fw.x,fw.y*.55,fw.y)*smoothstep(.0,.12,d.y));float fd=(fa.g-.5)*.6+(fb.r-.5)*.4;vec3 w=vec3(uWind.x,0.,uWind.y);w/=max(length(w),.01);float a=fract(uTime*sp),b=fract(a+.5);float k=abs(a*2.-1.);vec3 p=ph1(s,normalize(d+w*(a-.5)*.16*smoothstep(0.,.3,d.y)),t.w,pe),q=ph1(s,normalize(d+w*(b-.5)*.16*smoothstep(0.,.3,d.y)),t.w,pe);vec3 c=mix(p,q,k);float l=dot(c,vec3(.3,.55,.15)),mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));float cm=smoothstep(.62,.25,(mx-mn)/max(mx,.01));c*=1.+fd*.34*cm;c=mix(vec3(l),c,1.18);return max(c,0.)*t.rgb;}
void main(){vec3 d=normalize(vD);float s=max(dot(d,uSunDir),0.);vec3 q0=vec3(d.x,max(d.y,.012),d.z);vec3 c=vec3(0.);
 if(uSkyK<.999)c+=photo(uSkyA,q0,uSkyTA,uSkyE.x,.007)*(1.-uSkyK);if(uSkyK>.001)c+=photo(uSkyB,q0,uSkyTB,uSkyE.y,.012)*uSkyK;
 float lum=dot(c,vec3(.3,.5,.2));float clear=1.-smoothstep(.0,.9,uSkyK);
 c+=uSunCol*(pow(s,8.)*.10+pow(s,90.)*.35)*uSunK;c+=uSunCol*smoothstep(.99962,.99985,s)*26.*(1.-uEnv)*uSunK*uSunK;c+=uSunCol*pow(s,900.)*2.*(1.-uEnv)*uSunK;
 if(uStars>0.&&d.y>0.){vec3 q=d*190.;vec3 i=floor(q);float h=h31(i);vec3 o=fract(q)-.5;float st=smoothstep(.12,.0,length(o))*step(.993,h);c+=st*uStars*clear*(.4+.6*fract(h*77.))*vec3(.9,.95,1.1)*1.6;}
 // a cracked pale moon, seen through the day like ours
 {vec3 m=normalize(vec3(-.55,.42,-.72));float r=dot(d,m);float R=.9965;if(r>R){vec3 t=normalize(cross(m,vec3(0.,1.,0.))),b=cross(t,m);vec2 q=vec2(dot(d,t),dot(d,b))/sqrt(1.-R*R);float z=sqrt(max(0.,1.-dot(q,q)));vec3 n=q.x*t+q.y*b-z*m;float l=max(dot(n,uSunDir),0.);float k=texture2D(uNoise,q*.22+.5).r*.6+texture2D(uNoise,q*.9+.1).g*.4;float ed=smoothstep(1.,.96,length(q));c+=vec3(.95,.86,.76)*l*(.35+.9*k)*.30*ed*clear*(1.-smoothstep(.25,1.4,lum)*.8);}}
 // lightning lights the cloud base from inside
 if(uFlash.w>0.){float f=pow(max(dot(d,uFlash.xyz),0.),5.);c+=vec3(.70,.80,1.)*uFlash.w*(f*1.3+.10)*(.35+lum*1.4);}
 // storm wall
 if(uStorm.w>0.){vec2 dn=normalize(d.xz+1e-4);float az=dot(dn,uStorm.xy);float edge=smoothstep(-.15,.80,az);vec2 p=vec2(dot(dn,vec2(-uStorm.y,uStorm.x)),d.y);float n=textureLod(uNoise,p*vec2(.16,.30)+uTime*.0005,4.).r*.65+textureLod(uNoise,p*vec2(.5,.8)-uTime*.0009,3.).g*.35;float n2=textureLod(uNoise,p*vec2(1.3,2.4)+uTime*.001,2.).r;float hgt=uStorm.z*edge*(.86+.34*n);float y=d.y+(n2-.5)*.035;float k=smoothstep(hgt*1.28+.05,hgt*.72,y)*edge*uStorm.w;
  vec3 sc=photo(uSkyB,normalize(vec3(d.x,max(d.y*1.35,.02),d.z)),uSkyTB,uSkyE.y,.012);float sl=dot(sc,vec3(.3,.55,.15));sc=mix(vec3(sl),sc,.6)*mix(vec3(.50,.55,.66),vec3(1.),smoothstep(hgt*.2,hgt*1.15,y))*mix(.62,.40,uStorm.w);sc+=uSunCol*uSunK*.05*smoothstep(hgt*.80,hgt*1.10,y)*smoothstep(hgt*1.35,hgt*1.05,y);
  float rn=textureLod(uNoise,vec2(p.x*2.6+p.y*.5+uTime*.002,p.y*.10),2.).r;sc=mix(sc,hazeCol(d)*.62,smoothstep(hgt*.62,.0,y)*(.35+.45*rn));sc+=vec3(.6,.7,1.)*uFlash.w*pow(max(dot(d,uFlash.xyz),0.),4.)*1.6;c=mix(c,sc,k*.94);}
 c=mix(hazeCol(d),c,smoothstep(-.01,.13+uSkyE.w,d.y)*.92+.08*step(.0,d.y));
 if(d.y<0.)c=mix(hazeCol(d),uGround*(.35+.9*max(uSunDir.y,.08)),uEnv*smoothstep(0.,-.25,d.y));
 gl_FragColor=vec4(max(c,0.),1.);}`;
export function makeSky(){const m=new T.ShaderMaterial({uniforms:{...U,uEnv:{value:0}},vertexShader:'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',fragmentShader:SKYF,side:T.BackSide,depthWrite:false,depthTest:true});const s=new T.Mesh(new T.IcosahedronGeometry(10,3),m);s.frustumCulled=false;s.renderOrder=10;return s}
// ---------------- renderer + post
const FS=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const pass=(f,u,d)=>new T.ShaderMaterial({uniforms:u,vertexShader:FS,fragmentShader:f,depthTest:false,depthWrite:false,defines:d||{}});
export class Gfx{
 constructor(canvas){const r=this.r=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false,depth:true});maxAniso=Math.min(8,r.capabilities.getMaxAnisotropy());r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.NoToneMapping;r.outputColorSpace=T.LinearSRGBColorSpace;r.info.autoReset=false;this.floatLin=!!r.extensions.get('OES_texture_float_linear')&&!window.NOFLOAT;
  this.scene=new T.Scene();this.cam=new T.PerspectiveCamera(75,1,.03,1600);this.scene.add(this.cam);
  // a tall, narrow picture (a phone held upright) sees further up and down, so that it still sees enough to the sides
  this.cam.updateProjectionMatrix=function(){const f=this.fov,k=Math.min(1.42,Math.max(1,1.2/this.aspect));if(k>1)this.fov=Math.atan(Math.tan(f*Math.PI/360)*k)*360/Math.PI;T.PerspectiveCamera.prototype.updateProjectionMatrix.call(this);this.fov=f};
  this.sky=makeSky();this.scene.add(this.sky);
  this.sun=new T.DirectionalLight(0xffffff,3);this.sun.castShadow=true;this.scene.add(this.sun,this.sun.target);this.flash=new T.DirectionalLight(0xaec4ff,0);this.scene.add(this.flash,this.flash.target);
  this.fill=new T.HemisphereLight(0xffffff,0x888888,0);this.scene.add(this.fill);this.pool=[];this.lights=[];this.q={shadow:2048,ao:1,vol:1,bloom:1,lights:6,msaa:4,scale:1,range:62};
  this.fsq=new T.Mesh(new T.PlaneGeometry(2,2));this.fsq.frustumCulled=false;this.fs=new T.Scene();this.fs.add(this.fsq);this.oc=new T.OrthographicCamera(-1,1,1,-1,0,1);
  this.grade={exp:1,sat:1.06,con:1.06,tint:new T.Color(1,1,1),shadow:new T.Color(.0,.0,.0),vig:.34};this.hit=0;this.flashW=0;this.low=0;this.fade=0;this.fadeCol=new T.Color(0,0,0);this.bars=0;
  this.buildPasses();this.setQuality('high')}
 buildPasses(){const u=this.u={tD:{value:null},tC:{value:null},tAO:{value:null},tV:{value:null},tB:{value:null},res:{value:new T.Vector2()},iP:{value:new T.Matrix4()},iV:{value:new T.Matrix4()},P:{value:new T.Matrix4()},cP:{value:new T.Vector3()},tS:{value:null},sM:{value:new T.Matrix4()},frame:{value:0},dir:{value:new T.Vector2()},texel:{value:new T.Vector2()},uEx:{value:1},sat:{value:1},con:{value:1},tint:{value:new T.Color()},shd:{value:new T.Color()},vig:{value:.3},hit:{value:0},low:{value:0},fade:{value:0},fadeCol:{value:this.fadeCol},bars:{value:0},aoK:{value:1},volK:{value:1},bloomK:{value:.06},near:{value:.03},far:{value:1600},rain:{value:0}};
  const V=`precision highp float;varying vec2 vUv;uniform sampler2D tD;uniform mat4 iP,iV,P;uniform vec2 res;vec3 vp(vec2 q){float d=texture2D(tD,q).r;vec4 p=iP*vec4(vec3(q,d)*2.-1.,1.);return p.xyz/p.w;}float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;
  this.pAO=pass(V+`void main(){vec3 p=vp(vUv);if(-p.z>220.||-p.z<.45){gl_FragColor=vec4(1.);return;}vec2 t=1./res;vec3 r=vp(vUv+vec2(t.x,0.)),l=vp(vUv-vec2(t.x,0.)),u_=vp(vUv+vec2(0.,t.y)),d=vp(vUv-vec2(0.,t.y));vec3 dx=abs(r.z-p.z)<abs(p.z-l.z)?r-p:p-l,dy=abs(u_.z-p.z)<abs(p.z-d.z)?u_-p:p-d;vec3 n=normalize(cross(dx,dy));
   float a0=ign(gl_FragCoord.xy)*6.283;float R=mix(.55,1.6,smoothstep(4.,40.,-p.z));float pr=R*P[1][1]*.5/(-p.z);pr=clamp(pr,.004,.16);float o=0.;for(int i=0;i<12;i++){float f=(float(i)+.5)/12.;float a=a0+float(i)*2.39996;vec2 q=vUv+vec2(cos(a),sin(a)*res.x/res.y)*pr*sqrt(f)*vec2(res.y/res.x,res.y/res.x);vec3 s=vp(q)-p;float L=length(s);float c=max(dot(s/max(L,1e-4),n)-.10,0.);o+=c*smoothstep(R*1.6,R*.25,L);}
   float ao=clamp(1.-o/12.*2.3,0.,1.);gl_FragColor=vec4(ao*ao*.6+ao*.4,0.,0.,1.);}`,u);
  this.pBlur=pass(V+`uniform sampler2D tC;uniform vec2 dir;float lz(vec2 q){return -vp(q).z;}void main(){float z=lz(vUv);vec4 s=texture2D(tC,vUv);float w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 q=vUv+dir*float(i);float k=exp(-abs(lz(q)-z)*3./(1.+z*.12))*(1.-abs(float(i))*.2);s+=texture2D(tC,q)*k;w+=k;}gl_FragColor=s/w;}`,u);
  this.pVol=pass(V+SKYFN.replace('uniform vec3 uSunDir,uSunCol','uniform vec3 uSunDir,uSunCol')+`uniform mat4 sM;uniform sampler2DShadow tS;uniform sampler2D uBake,uNoise;uniform vec4 uBk,uFog;uniform vec3 cP;uniform float uTime,frame;
   float sh(vec3 p){float t=1.;if(uBk.w>.5){vec2 q=(p.xz-uBk.xy)*uBk.z;if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.))))t=smoothstep(-2.,2.,p.y-texture2D(uBake,q).r);}vec4 c=sM*vec4(p,1.);if(all(greaterThan(c.xyz,vec3(0.)))&&all(lessThan(c.xyz,vec3(1.))))t*=texture(tS,vec3(c.xy,c.z-.0006));return t;}
   void main(){vec3 v=vp(vUv);vec3 w=(iV*vec4(v,1.)).xyz-cP;float L=min(length(w),130.);vec3 d=normalize(w);float j=ign(gl_FragCoord.xy+frame*5.588);float a=0.,m=0.;const int N=14;for(int i=0;i<N;i++){float f=(float(i)+j)/float(N);f=f*f;float t=f*L;vec3 p=cP+d*t;float dn=exp(-max(p.y-uFog.z,0.)*uFog.y)*(.55+.9*texture2D(uNoise,p.xz*.018+vec2(uTime*.012,p.y*.03)).r);float dt=L*(2.*(float(i)+.5)/float(N))/float(N);a+=sh(p)*dn*dt;m+=dn*dt;}
   gl_FragColor=vec4(a,m,0.,1.);}`,{...u,...U});
  this.pComp=pass(V+SKYFN+`uniform sampler2D tC,tAO,tV,uNoise;uniform vec4 uFog;uniform vec3 cP;uniform float aoK,volK,uTime;
   void main(){vec4 c=texture2D(tC,vUv);float dd=texture2D(tD,vUv).r;vec3 col=c.rgb;vec3 v=vp(vUv);vec3 wd=(iV*vec4(v,1.)).xyz-cP;float L=length(wd);vec3 d=wd/max(L,1e-4);float s=max(dot(d,uSunDir),0.);
    if(dd<.99999){float ao=mix(1.,texture2D(tAO,vUv).r,aoK);col*=ao;
     float hy=uFog.y;float a=cP.y-uFog.z,b=d.y*L;float od=uFog.x*exp(-max(a,0.)*hy)*(abs(b*hy)>.001?(1.-exp(-b*hy))/(b*hy):1.)*L;od=clamp(od,0.,20.);float f=1.-exp(-od);f*=uFog.w;col=mix(col,hazeCol(d),f);}
    vec2 vv=texture2D(tV,vUv).rg;col+=uSunCol*vv.r*uFog.x*volK*(.10+.9*pow(s,5.)*.8+.35*pow(s,2.)*.4);
    gl_FragColor=vec4(min(col,vec3(60.)),1.);}`,{...u,...U});
  this.pDown=pass(`precision highp float;varying vec2 vUv;uniform sampler2D tC;uniform vec2 texel;uniform float frame;void main(){vec2 t=texel;vec3 a=texture2D(tC,vUv).rgb*.25;vec3 s=a;
   vec3 q1=texture2D(tC,vUv+t*vec2(-1.,-1.)).rgb,q2=texture2D(tC,vUv+t*vec2(1.,-1.)).rgb,q3=texture2D(tC,vUv+t*vec2(-1.,1.)).rgb,q4=texture2D(tC,vUv+t*vec2(1.,1.)).rgb;s+=(q1+q2+q3+q4)*.1875;
   if(frame>.5){float l=max(s.r,max(s.g,s.b));s*=smoothstep(.75,2.6,l);s=min(s,vec3(22.));}gl_FragColor=vec4(s,1.);}`,u);
  this.pUp=pass(`precision highp float;varying vec2 vUv;uniform sampler2D tC;uniform vec2 texel;void main(){vec2 t=texel;vec3 s=texture2D(tC,vUv).rgb*4.;s+=(texture2D(tC,vUv+vec2(t.x,0.)).rgb+texture2D(tC,vUv-vec2(t.x,0.)).rgb+texture2D(tC,vUv+vec2(0.,t.y)).rgb+texture2D(tC,vUv-vec2(0.,t.y)).rgb)*2.;s+=texture2D(tC,vUv+t).rgb+texture2D(tC,vUv-t).rgb+texture2D(tC,vUv+vec2(t.x,-t.y)).rgb+texture2D(tC,vUv+vec2(-t.x,t.y)).rgb;gl_FragColor=vec4(s/16.*.82,1.);}`,u);this.pUp.blending=T.AdditiveBlending;this.pUp.transparent=true;
  this.pTone=pass(`precision highp float;varying vec2 vUv;uniform sampler2D tC,tB,uNoise;uniform float uEx,sat,con,vig,hit,low,fade,bars,bloomK,uTime,rain;uniform vec3 tint,shd,fadeCol;uniform vec2 res;
   vec3 agx(vec3 v){const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=A*v;v=clamp(log2(max(v,1e-10)),-12.47393,4.026069);v=(v+12.47393)/16.5;vec3 x2=v*v,x4=x2*x2;return 15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;}
   vec3 agxE(vec3 v){const mat3 B=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);v=B*v;return v;}
   void main(){vec2 q=vUv;vec2 o=q-.5;
    if(rain>0.){vec2 g=vec2(14.,9.);vec2 u_=q*g;vec2 id=floor(u_);float h=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5);float ph=fract(uTime*(.10+.12*h)+h*7.);vec2 c=vec2(.25+.5*fract(h*13.),1.-ph);vec2 dd=(fract(u_)-c)*vec2(1.,1.4);float dr=smoothstep(.13*(1.-ph*.5),.0,length(dd))*step(.62,h)*rain*smoothstep(0.,.1,ph)*smoothstep(1.,.7,ph);q-=dd*dr*.10;}
    float ca=(.0011+.006*hit)*dot(o,o)*4.;vec3 c=vec3(texture2D(tC,q-o*ca).r,texture2D(tC,q).g,texture2D(tC,q+o*ca).b);vec3 b=texture2D(tB,q).rgb;c=c+b*bloomK;c*=uEx*tint;
    c*=1.-vig*smoothstep(.12,.72,dot(o,o)*1.55);c=agx(c);c=clamp(c,0.,1.);{float q=dot(c,vec3(.2126,.7152,.0722));c=pow(c,vec3(1.28));q=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),q+1.34*(c-q));}c=mix(vec3(.45),c,con);c+=shd*(1.-c)*(1.-c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat*(1.-low*.55));c=agxE(c);
    float e=smoothstep(.10,.62,dot(o,o)*1.7);c=mix(c,vec3(.55,.09,.03),e*clamp(hit*.75+low*.35*(.7+.3*sin(uTime*7.)),0.,.8));
    float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*91.7,vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*.022*(1.-l*.6);
    c=mix(c,fadeCol,fade);float bh=.115*bars;if(vUv.y<bh||vUv.y>1.-bh)c=vec3(0.);gl_FragColor=vec4(clamp(c,0.,1.),1.);}`,{...u,...U});
  this.pFX=pass(`precision highp float;varying vec2 vUv;uniform sampler2D tC;uniform vec2 texel;uniform float con;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
   void main(){vec3 m=texture2D(tC,vUv).rgb;vec3 nw=texture2D(tC,vUv+vec2(-1.,-1.)*texel).rgb,ne=texture2D(tC,vUv+vec2(1.,-1.)*texel).rgb,sw=texture2D(tC,vUv+vec2(-1.,1.)*texel).rgb,se=texture2D(tC,vUv+texel).rgb;float lm=L(m),a=L(nw),b=L(ne),c=L(sw),d=L(se);float mn=min(lm,min(min(a,b),min(c,d))),mx=max(lm,max(max(a,b),max(c,d)));vec3 o=m;
    if(mx-mn>max(.04,mx*.12)){vec2 dr=vec2(-((a+b)-(c+d)),((a+c)-(b+d)));float rd=max((a+b+c+d)*.03125,.0078125);float rm=1./(min(abs(dr.x),abs(dr.y))+rd);dr=clamp(dr*rm,-8.,8.)*texel;vec3 A=.5*(texture2D(tC,vUv+dr*(1./3.-.5)).rgb+texture2D(tC,vUv+dr*(2./3.-.5)).rgb);vec3 B=A*.5+.25*(texture2D(tC,vUv+dr*-.5).rgb+texture2D(tC,vUv+dr*.5).rgb);float lb=L(B);o=(lb<mn||lb>mx)?A:B;}
    else{vec3 bl=(nw+ne+sw+se)*.25;o=clamp(m+(m-bl)*.55,min(m,min(min(nw,ne),min(sw,se))),max(m,max(max(nw,ne),max(sw,se))));}
    gl_FragColor=vec4(o,1.);}`,u);}
 setQuality(q){const Q={ultra:{shadow:4096,ao:1,vol:1,lights:8,msaa:4,range:75,far:1},high:{shadow:3072,ao:1,vol:1,lights:6,msaa:4,range:62,far:1},medium:{shadow:2048,ao:1,vol:1,lights:5,msaa:2,range:50,far:.8},low:{shadow:1024,ao:0,vol:0,lights:3,msaa:0,range:36,far:.6},phone:{shadow:1024,ao:0,vol:0,lights:3,msaa:0,range:30,far:.6}}[q];Object.assign(this.q,Q,{det:{ultra:1.25,high:1,medium:.85,low:.7,phone:.45}[q]});this.qName=q;this.r.shadowMap.autoUpdate=this.q.det>=.8;
  while(this.pool.length>this.q.lights){this.scene.remove(this.pool.pop())}while(this.pool.length<this.q.lights){const l=new T.PointLight(0xffffff,0,20,1.6);this.pool.push(l);this.scene.add(l)}
  const s=this.sun.shadow;s.mapSize.set(this.q.shadow,this.q.shadow);if(s.map){s.map.depthTexture&&s.map.depthTexture.dispose();s.map.dispose();s.map=null}s.radius=1.6;s.bias=-.0004;s.normalBias=.05;const R=this.q.range,c=s.camera;c.left=c.bottom=-R;c.right=c.top=R;c.near=1;c.far=420;c.updateProjectionMatrix();if(this.w)this.resize(this.w,this.h)}
 resize(w,h){this.w=w;this.h=h;const r=this.r;r.setPixelRatio(1);r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();for(const k of['rM','rC','rL','rA','rA2','rVo','rVo2'])this[k]&&this[k].dispose();if(this.bl)this.bl.forEach(b=>b.dispose());
  const HF={type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter};
  this.rM=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:this.q.msaa,depthBuffer:true});this.rM.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);
  this.rC=new T.WebGLRenderTarget(w,h,HF);this.rL=new T.WebGLRenderTarget(w,h,{depthBuffer:false});const hw=w>>1,hh=h>>1;this.rA=new T.WebGLRenderTarget(hw,hh,{depthBuffer:false});this.rA2=new T.WebGLRenderTarget(hw,hh,{depthBuffer:false});this.rVo=new T.WebGLRenderTarget(w>>2,h>>2,HF);this.rVo2=new T.WebGLRenderTarget(w>>2,h>>2,HF);
  this.bl=[];const s0=this.q.det<.6?2:1;let a=w>>s0,b=h>>s0;for(let i=0;i<8-s0&&a>4&&b>4;i++){this.bl.push(new T.WebGLRenderTarget(a,b,HF));a>>=1;b>>=1}
  if(!this.white){this.white=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);this.white.needsUpdate=true;this.black=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);this.black.needsUpdate=true}}
 q_(m,t){this.fsq.material=m;this.r.setRenderTarget(t);this.r.render(this.fs,this.oc)}
 // choose the most important placed lights for the pool
 pickLights(p,dt){const L=this.lights;for(const l of L)l.s_=l.on===false?0:(l.i*(l.imp||1))/(1+((l.x-p.x)**2+(l.y-p.y)**2+(l.z-p.z)**2)/(l.r*l.r*.35));L.sort((a,b)=>b.s_-a.s_);const n=this.pool.length;const want=L.slice(0,n).filter(l=>l.s_>.01);
  for(const o of this.pool){if(o.src&&!want.includes(o.src)){o.k=(o.k||0)-dt*5;if(o.k<=0)o.src=null}}
  for(const w of want){if(!this.pool.some(o=>o.src===w)){const o=this.pool.find(o=>!o.src);if(o){o.src=w;o.k=w.fast?1:0}}}
  for(const o of this.pool){const s=o.src;if(!s){o.intensity=0;continue}if(want.includes(s))o.k=Math.min(1,(o.k||0)+dt*5);o.position.set(s.x,s.y,s.z);o.color.set(s.c);o.distance=s.r;const f=s.fl?1-s.fl*(.5+.5*Math.sin(U.uTime.value*11+s.x*3)*Math.sin(U.uTime.value*7.3+s.z)):1;o.intensity=s.i*o.k*f*(s.k??1)*4}}
 envFrom(hide){const s=new T.Scene();this.sky.material.uniforms.uEnv.value=1;const p=this.sky.parent;s.add(this.sky);const g=new T.PMREMGenerator(this.r);const t=g.fromScene(s,0,.1,100);p.add(this.sky);this.sky.material.uniforms.uEnv.value=0;if(this.env)this.env.dispose();this.env=t;this.scene.environment=t.texture;g.dispose()}
 envProbe(pos){const c=new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType}),cc=new T.CubeCamera(.1,300,c);cc.position.copy(pos);const old=this.scene.environment;this.scene.environment=null;const e=this.scene.environmentIntensity;cc.update(this.r,this.scene);const g=new T.PMREMGenerator(this.r);const t=g.fromCubemap(c.texture);if(this.env)this.env.dispose();this.env=t;this.scene.environment=t.texture;g.dispose();c.dispose()}
 // roof-height map: what rain, snow and wetness can reach
 bakeCover(w){const ck=U.uCk.value;if(!w.H||this.noSun){ck.w=0;return}const S=w.S,n=1024,c=new T.OrthographicCamera(-S/2,S/2,-S/2,S/2,1,1400);const x=w.x0+S/2,z=w.z0+S/2;c.position.set(x,700,z);c.up.set(0,0,-1);c.lookAt(x,0,z);c.updateMatrixWorld();
  if(!this.rCov){this.rCov=new T.WebGLRenderTarget(n,n,{type:this.floatLin?T.FloatType:T.HalfFloatType,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false});this.covM=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:'varying float vY;void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\np=modelMatrix*p;vY=p.y;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying float vY;void main(){gl_FragColor=vec4(vY,0.,0.,1.);}'})}
  const hid=[];this.scene.traverse(o=>{if(o.visible&&(o.userData.noCov||o===this.sky||o.isLight&&0||(o.isMesh&&o.frustumCulled===false&&!o.userData.terr))){o.visible=false;hid.push(o)}});w.root.traverse(o=>{if(o.isMesh&&!o.visible&&!o.userData.noCov&&!o.userData.lod1){o.visible=true;(o.userData.tv=1)}});
  const r=this.r,bg=new T.Color();r.getClearColor(bg);const ba=r.getClearAlpha();r.setClearColor(new T.Color(-900,0,0),1);const sh=r.shadowMap.enabled;r.shadowMap.enabled=false;this.scene.overrideMaterial=this.covM;r.setRenderTarget(this.rCov);r.clear();r.render(this.scene,c);r.setRenderTarget(null);this.scene.overrideMaterial=null;r.shadowMap.enabled=sh;r.setClearColor(bg,ba);
  {if(!this.rCo2){this.rCo2=this.rCov.clone();this.covF=new T.ShaderMaterial({uniforms:{t:{value:null},m:{value:1}},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D t;uniform float m;void main(){ivec2 p=ivec2(gl_FragCoord.xy);float v=texelFetch(t,p,0).r;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){float a=texelFetch(t,clamp(p+ivec2(x,y),ivec2(0),ivec2(1023)),0).r;v=m>0.?min(v,a):max(v,a);}gl_FragColor=vec4(v,0.,0.,1.);}'});this.covQ=new T.Mesh(new T.PlaneGeometry(2,2),this.covF);this.covQ.frustumCulled=false}const oc=new T.Camera();this.covF.uniforms.t.value=this.rCov.texture;this.covF.uniforms.m.value=1;r.setRenderTarget(this.rCo2);r.render(this.covQ,oc);this.covF.uniforms.t.value=this.rCo2.texture;this.covF.uniforms.m.value=-1;r.setRenderTarget(this.rCov);r.render(this.covQ,oc);r.setRenderTarget(null)}
  hid.forEach(o=>o.visible=true);w.root.traverse(o=>{if(o.userData.tv){o.visible=false;delete o.userData.tv}});U.uCov.value=this.rCov.texture;ck.set(w.x0,w.z0,1/S,1)}
 render(dt,focus){const r=this.r,u=this.u,cam=this.cam;r.info.reset();u.frame.value=(u.frame.value+1)%64;
  const sd=U.uSunDir.value,R=this.q.range;const f=focus||cam.position;const fw=new T.Vector3();cam.getWorldDirection(fw);const cx=f.x+fw.x*R*.55,cz=f.z+fw.z*R*.55,cy=f.y;const tx=2*R/this.q.shadow;
  // snap to texels in light space
  const lm=this.lm||(this.lm=new T.Matrix4()),lv=new T.Vector3(cx,cy,cz);lm.lookAt(sd,new T.Vector3(),new T.Vector3(0,1,0));const li=lm.clone().invert();lv.applyMatrix4(li);lv.x=Math.round(lv.x/tx)*tx;lv.y=Math.round(lv.y/tx)*tx;lv.applyMatrix4(lm);
  this.sun.target.position.copy(lv);this.sun.position.copy(lv).addScaledVector(sd,200);this.sun.target.updateMatrixWorld();this.sun.updateMatrixWorld();
  this.pickLights(f,dt);const fl=U.uFlash.value;this.flash.intensity=fl.w*2.2*(1-U.uInterior.value);this.flash.position.copy(f).add(new T.Vector3(fl.x,Math.max(.35,fl.y),fl.z).multiplyScalar(50));this.flash.target.position.copy(f);
  if(this.q.det<.8)r.shadowMap.needsUpdate=u.frame.value%2===0||!this.sun.shadow.map;cam.updateMatrixWorld();r.setRenderTarget(this.rM);r.render(this.scene,cam);this.calls=r.info.render.calls;this.tris=r.info.render.triangles;
  u.tD.value=this.rM.depthTexture;u.iP.value.copy(cam.projectionMatrixInverse);u.P.value.copy(cam.projectionMatrix);u.iV.value.copy(cam.matrixWorld);u.cP.value.setFromMatrixPosition(cam.matrixWorld);
  if(this.q.ao){u.res.value.set(this.rA.width,this.rA.height);this.q_(this.pAO,this.rA);u.tC.value=this.rA.texture;u.dir.value.set(1/this.rA.width,0);this.q_(this.pBlur,this.rA2);u.tC.value=this.rA2.texture;u.dir.value.set(0,1/this.rA.height);this.q_(this.pBlur,this.rA);u.tAO.value=this.rA.texture}else u.tAO.value=this.white;
  const sm=this.sun.shadow.map;if(this.q.vol&&sm&&this.sun.visible&&this.sun.intensity>.05){u.tS.value=sm.depthTexture;u.sM.value.copy(this.sun.shadow.matrix);this.q_(this.pVol,this.rVo);u.tC.value=this.rVo.texture;u.dir.value.set(1.5/this.rVo.width,0);this.q_(this.pBlur,this.rVo2);u.tC.value=this.rVo2.texture;u.dir.value.set(0,1.5/this.rVo.height);this.q_(this.pBlur,this.rVo);u.tV.value=this.rVo.texture}else u.tV.value=this.black;
  u.tC.value=this.rM.texture;this.q_(this.pComp,this.rC);
  let src=this.rC;const fr=u.frame.value;for(let i=0;i<this.bl.length;i++){u.tC.value=src.texture;u.texel.value.set(1/src.width,1/src.height);u.frame.value=i===0?1:0;this.q_(this.pDown,this.bl[i]);src=this.bl[i]}
  r.autoClear=false;for(let i=this.bl.length-1;i>0;i--){u.tC.value=this.bl[i].texture;u.texel.value.set(1/this.bl[i].width,1/this.bl[i].height);this.q_(this.pUp,this.bl[i-1])}r.autoClear=true;u.frame.value=fr;
  const g=this.grade;u.tC.value=this.rC.texture;u.tB.value=this.bl[0].texture;u.uEx.value=g.exp;u.sat.value=g.sat;u.con.value=g.con;u.tint.value.copy(g.tint);u.shd.value.copy(g.shadow);u.vig.value=g.vig;u.hit.value=this.hit;u.low.value=this.low;u.fade.value=this.fade;u.bars.value=this.bars;u.res.value.set(this.w,this.h);
  this.q_(this.pTone,this.rL);u.tC.value=this.rL.texture;u.texel.value.set(1/this.w,1/this.h);this.q_(this.pFX,null)}
}
