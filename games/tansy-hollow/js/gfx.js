// Renderer, post-processing, shared materials, sky and the light of the day.
import {T,clamp,lerp,smooth,noise,fbm,rng} from './util.js';
import {EffectComposer,RenderPass,ShaderPass,UnrealBloomPass,GTAOPass} from '../vendor/three.bundle.min.js';
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),col=c=>new T.Color(c);

// uniforms every patched material shares
export const U={uTime:{value:0},uWind:{value:1},uSnow:{value:0},uWet:{value:0},uNight:{value:0},uPl:{value:V()},uSee:{value:new T.Vector4(0,0,0,0)},
  uSunD:{value:V(0,1,0)},uSunC:{value:col('#fff')},uSkyC:{value:col('#9cf')},uFogC:{value:col('#cde')},uRim:{value:.35},
  uGA:{value:col('#6fae3a')},uGB:{value:col('#4d8f33')},uTip:{value:col('#b9dc62')},uNoise:{value:null},uMask:{value:null},uHgt:{value:null},uField:{value:null}};

// ---- tiling noise texture, four different patterns in its channels
function noiseTex(){const n=256,d=new Uint8Array(n*n*4),r=rng(7);
  const layer=(freq,oct)=>{const L=[];for(let o=0,f=freq;o<oct;o++,f*=2){const g=new Float32Array(f*f);for(let i=0;i<g.length;i++)g[i]=r();L.push([f,g])}
    return(x,y)=>{let s=0,a=.5,t=0;for(const[f,g]of L){const u=x/n*f,v=y/n*f,i=u|0,j=v|0;let p=u-i,q=v-j;p=p*p*(3-2*p);q=q*q*(3-2*q);const I=(i+1)%f,J=(j+1)%f;s+=a*lerp(lerp(g[j*f+i],g[j*f+I],p),lerp(g[J*f+i],g[J*f+I],p),q);t+=a;a*=.55}return s/t}};
  const A=layer(4,6),B=layer(8,5),C=layer(32,3),D=layer(64,2);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,s=(v,k)=>clamp((v-.5)*k+.5)*255;d[i]=s(A(x,y),2);d[i+1]=s(B(x,y),2);d[i+2]=s(C(x,y),1.7);d[i+3]=s(D(x,y),1.4)}
  const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
U.uNoise.value=noiseTex();

const NOISE3=`float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
// Patch a standard material: painterly grain, snow on top faces, soft rim light, wind, and fading in front of the player
export function patch(m,o={}){
  const k=JSON.stringify(o);m.customProgramCacheKey=()=>'th'+k;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
    s.vertexShader='varying vec3 vWP,vWN,vOP;uniform float uTime,uWind;uniform vec3 uPl;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vOP=position;
      ${o.sway?`{vec4 ip=vec4(0.,0.,0.,1.);
      #ifdef USE_INSTANCING
      ip=instanceMatrix*ip;
      #endif
      ip=modelMatrix*ip;float ph=ip.x*.35+ip.z*.27;float hh=max(position.y,0.);
      float b=(sin(uTime*1.3+ph)+.45*sin(uTime*2.9+ph*2.3))*uWind*${o.sway.toFixed(3)}*hh;transformed.x+=b;transformed.z+=b*.45;
      ${o.flutter?`vec3 q=position*2.1+ip.xyz;transformed+=vec3(sin(uTime*2.3+q.x+q.y),sin(uTime*2.7+q.z)*.6,cos(uTime*2.1+q.y+q.z))*${o.flutter.toFixed(3)}*uWind;`:''}
      ${o.push?`vec3 wq=ip.xyz+transformed;vec2 dp=wq.xz-uPl.xz;float dd=length(dp);transformed.xz+=dp/max(dd,.05)*smoothstep(.75,.1,dd)*.35*clamp(hh*2.,0.,1.);`:''}}`:''}`)
      .replace('#include <project_vertex>',`#include <project_vertex>
      {vec4 w=vec4(transformed,1.);vec3 wn=objectNormal;
      #ifdef USE_INSTANCING
      w=instanceMatrix*w;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*w).xyz;vWN=mat3(modelMatrix)*wn;}`);
    s.fragmentShader=`varying vec3 vWP,vWN,vOP;uniform float uSnow,uWet,uRim,uNight;uniform vec4 uSee;uniform vec3 uSunD,uSunC;\n${NOISE3}\n`+s.fragmentShader
      .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
      ${o.fade?`${o.fade?'if(uSee.w>=0.&&vViewPosition.z<7.&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(2.5,5.5,vViewPosition.z))discard;':''}if(uSee.w>0.&&vViewPosition.z<uSee.z-1.2){float q=length((gl_FragCoord.xy-uSee.xy)*vec2(1.,.8))/(uSee.w*${o.leaf?'1.5':'1.'});float d=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(d>smoothstep(.45,1.,q)+.12)discard;}`:''}`)
      .replace('#include <color_fragment>',`#include <color_fragment>
      vec3 wN=normalize(vWN);float gr=${o.leaf?'.5':`vn3(vOP*${(o.scale||7).toFixed(1)})*.6+vn3(vOP*${((o.scale||7)*3.3).toFixed(1)})*.4`};
      ${o.leaf?'{float lm=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lm)*vec3(.9,1.,.85),uNight*.65);}':`diffuseColor.rgb*=mix(${(1-(o.grain??.13)).toFixed(3)},${(1+(o.grain??.13)).toFixed(3)},gr);`}
      ${o.snow===0?'':`float sn=smoothstep(${o.leaf?'.1,.75':'.42,.7'},wN.y+(gr-.5)*.4)*uSnow*${(o.snow??1).toFixed(2)};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.86,.95),sn);`}
      ${o.wet===0?'':'diffuseColor.rgb*=1.-uWet*.22*smoothstep(-.2,.8,wN.y);'}`)
      .replace('#include <normal_fragment_begin>',o.leaf?`vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;`:'#include <normal_fragment_begin>')
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      ${o.wet===0||o.leaf?'':'roughnessFactor=mix(roughnessFactor,.35,uWet*.6*smoothstep(.2,.9,wN.y));'}`)
      .replace('#include <opaque_fragment>',`{vec3 vd=normalize(vViewPosition);float rim=pow(1.-clamp(dot(normal,vd),0.,1.),3.);outgoingLight+=rim*uRim*(.4+.6*max(wN.y,0.))*diffuseColor.rgb*uSunC;
      ${o.leaf?`vec3 sv=normalize((viewMatrix*vec4(uSunD,0.)).xyz);outgoingLight+=diffuseColor.rgb*uSunC*(pow(clamp(dot(-vd,-sv)*.5+.5,0.,1.),4.)*.22);`:''}}
      #include <opaque_fragment>`)};
  return m}
const std=(p,o)=>patch(new T.MeshStandardMaterial({roughness:.86,metalness:0,vertexColors:true,...p}),o);
export const M={
  prop:std({},{}),                                  // most solid things
  still:std({},{fade:1,scale:5}),                   // buildings: fade when they hide the player
  plant:std({side:T.DoubleSide,roughness:.72},{sway:.045,push:1,grain:.1}),
  skin:std({roughness:.74},{grain:.05,scale:14,snow:0,wet:0}),
  item:std({side:T.DoubleSide,roughness:.6},{grain:.08,snow:0,wet:0}),
  metal:std({roughness:.38,metalness:.55},{grain:.06,snow:0}),
  glow:patch(new T.MeshStandardMaterial({color:'#31424c',roughness:.2,emissive:'#ffb45a',emissiveIntensity:0}),{fade:1,snow:0,grain:0,wet:0}),
  lamp:patch(new T.MeshStandardMaterial({color:'#fff1cf',roughness:.4,emissive:'#ffb04a',emissiveIntensity:0}),{fade:1,snow:0,grain:0,wet:0}),
};

// ---- leaves: a card covered in painted leaves, lit as if the whole crown were one round shape
export function leafTexture(kind){const n=256,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),r=rng(kind==='pine'?5:kind==='oak'?9:3);
  if(kind==='pine'){for(let i=0;i<150;i++){const a=r()*6.283,l=30+r()*88,g=130+r()*125|0;x.strokeStyle=`rgb(${g},${g},${g})`;x.lineWidth=2.5+r()*3;x.lineCap='round';x.beginPath();const q=r()*28;x.moveTo(128+Math.cos(a)*q,128+Math.sin(a)*q);x.lineTo(128+Math.cos(a+.1)*l,128+Math.sin(a+.1)*l);x.stroke()}}
  else for(let i=0;i<(kind==='oak'?84:74);i++){const a=r()*6.283,d=Math.sqrt(r())*94,g=120+(i/84)*95+r()*40|0,L=(kind==='oak'?17:19)+r()*13,w=L*(.42+r()*.16);x.save();x.translate(128+Math.cos(a)*d,128+Math.sin(a)*d);x.rotate(a+(r()-.5)*2);x.fillStyle=`rgb(${g},${g},${g})`;x.beginPath();x.moveTo(-L,0);x.quadraticCurveTo(-L*.2,-w*1.25,L,0);x.quadraticCurveTo(-L*.2,w*1.25,-L,0);x.fill();
    x.strokeStyle=`rgba(${g*.72|0},${g*.72|0},${g*.72|0},.8)`;x.lineWidth=1.6;x.beginPath();x.moveTo(-L*.8,0);x.lineTo(L*.8,0);x.stroke();x.restore()}
  // bleed colour outwards so edges stay clean when the texture is scaled down
  const im=x.getImageData(0,0,n,n),d=im.data;for(let i=0;i<d.length;i+=4)if(d[i+3]<8)d[i]=d[i+1]=d[i+2]=150;
  const t=new T.DataTexture(new Uint8Array(d.buffer),n,n);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=4;t.needsUpdate=true;return t}
export const leafMat=kind=>patch(new T.MeshStandardMaterial({map:leafTexture(kind),alphaTest:.42,side:T.DoubleSide,roughness:.8,vertexColors:true}),{leaf:1,sway:.012,flutter:.035,fade:1,snow:kind==='pine'?.95:.6,wet:0});
// crowns: blobs=[[x,y,z,r],...], n cards spread over them
export function crown(blobs,n,size,seed=1,o={}){const r=rng(seed),pos=[],nor=[],uv=[],co=[],idx=[],q=new T.Quaternion(),v=V(),w=V(),pw=o.even?1:2,tot=blobs.reduce((s,b)=>s+b[3]**pw,0);
  let ymin=1e9,ymax=-1e9;for(const b of blobs){ymin=Math.min(ymin,b[1]-b[3]);ymax=Math.max(ymax,b[1]+b[3])}
  const cc=V();for(const b of blobs)cc.add(v.set(b[0],b[1],b[2]).multiplyScalar(b[3]**pw/tot));
  for(const b of blobs){const k=Math.round(n*b[3]**pw/tot);for(let i=0;i<k;i++){
    const y=1-2*(i+.5)/k,a=i*2.39996+r()*.5,s=Math.sqrt(1-y*y),R=b[3]*(.62+r()*.38);w.set(Math.cos(a)*s,y,Math.sin(a)*s);const sq=o.flat||.88;
    const px=b[0]+w.x*R,py=b[1]+w.y*R*sq,pz=b[2]+w.z*R;q.setFromEuler(new T.Euler(r()*6.3,r()*6.3,r()*6.3));if(o.lay){q.setFromEuler(new T.Euler(-1.57+(r()-.5)*.9,0,r()*6.3))}
    const S=size*(.75+r()*.5),st=pos.length/3,ao=lerp(.5,1.08,smooth(0,1,(py-ymin)/(ymax-ymin)))*lerp(.72,1,(R/b[3]-.62)/.38),nn=V(px-cc.x,(py-cc.y)*1.15+.4*b[3],pz-cc.z).normalize().lerp(w,.45).normalize();
    for(const[cx,cy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){v.set(cx*S*.5,cy*S*.5,0).applyQuaternion(q);pos.push(px+v.x,py+v.y,pz+v.z);nor.push(nn.x,nn.y,nn.z);uv.push(cx*.5+.5,cy*.5+.5);co.push(ao,ao,ao)}
    idx.push(st,st+1,st+2,st,st+2,st+3)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(co,3));g.setIndex(idx);g.computeBoundingSphere();return g}

// ---- sky dome: gradient, sun or moon glow, drifting clouds, stars
export const SKY={uTop:{value:col('#3f8fd8')},uHor:{value:col('#cfe8f2')},uCloud:{value:.45},uStar:{value:0}};
export function makeSky(){const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{...SKY,uTime:U.uTime,uSunD:U.uSunD,uSunC:U.uSunC,uNoise:U.uNoise,uNight:U.uNight},
  vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
  fragmentShader:`varying vec3 d;uniform vec3 uTop,uHor,uSunD,uSunC;uniform float uCloud,uStar,uTime,uNight;uniform sampler2D uNoise;
  float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(uHor,uTop,pow(h,.55));float s=max(dot(n,uSunD),0.);
  c+=uSunC*(pow(s,8.)*.16+pow(s,64.)*.3);c+=uSunC*smoothstep(mix(.9992,.9985,uNight),mix(.9996,.9991,uNight),s)*mix(6.,2.2,uNight);
  vec3 g=floor(n*170.);float st=step(.9968,hh(g))*uStar*smoothstep(.03,.3,h);vec3 f=fract(n*170.)-.5;c+=st*smoothstep(.4,.0,length(f))*(.7+.6*sin(uTime*2.+hh(g+3.)*40.))*vec3(.9,.95,1.)*1.6;
  vec2 p=n.xz/(n.y+.18);float a=texture2D(uNoise,p*.055+uTime*.0011).r*.65+texture2D(uNoise,p*.17-uTime*.0017).g*.35;float b=texture2D(uNoise,p*.055+uTime*.0011+uSunD.xz*.02).r*.65+texture2D(uNoise,p*.17-uTime*.0017).g*.35;
  float cl=smoothstep(1.-uCloud,1.25-uCloud,a)*smoothstep(.0,.16,n.y);vec3 cc=mix(uHor*.82,vec3(1.)*(.25+.75*(1.-uNight))+uSunC*.12,clamp(.55+(a-b)*4.,0.,1.));c=mix(c,cc*mix(1.,.16,uNight),cl*.85);
  gl_FragColor=vec4(c,1.);}`});
  const s=new T.Mesh(new T.SphereGeometry(500,32,20),m);s.frustumCulled=false;s.renderOrder=-10;return s}

// ---- light through the day: [hour, sun colour, sun power, sky light, ground light, ambient power, sky top, horizon/fog]
const K=[[0,'#a8b9e6',.7,'#4b5c86','#242f3a',1.4,'#060d24','#16264a'],[4,'#a8b9e6',.7,'#4b5c86','#242f3a',1.4,'#0a1433','#1d2f57'],[5,'#ff9e76',1.3,'#9a94c0','#544a40',1.4,'#3a5596','#f0a98c'],[6.1,'#ffd3a0',2.6,'#aec4e6','#6f6444',1.5,'#4d8fd6','#ffdcb0'],[9.5,'#fff0d2',3.2,'#b4d6f7','#77703f',1.4,'#3f8fdc','#cfe9f4'],[13,'#fff6e2',3.4,'#b9daf8','#7c7543',1.45,'#378bdc','#cbe8f6'],[16.3,'#ffe6b4',3.4,'#bdd2ec','#83714a',1.6,'#4a90d4','#f0e2c4'],[18.3,'#ffbe84',3.1,'#c4b4cc','#806148',1.85,'#4b6fb8','#ffb880'],[19.5,'#ff8a62',1.3,'#8a86b8','#50454f',1.5,'#33478c','#e88a78'],[20.7,'#a3b2e6',.6,'#46599c','#22304a',1.25,'#101c46','#3b4680'],[24,'#a8b9e6',.7,'#4b5c86','#242f3a',1.4,'#060d24','#16264a']];
const KC=K.map(k=>[k[0],col(k[1]),k[2],col(k[3]),col(k[4]),k[5],col(k[6]),col(k[7])]);
export const day={h:9,night:0,cloud:0};
export class Gfx{
  constructor(canvas){
    this.r=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});this.r.shadowMap.enabled=true;this.r.shadowMap.type=T.PCFShadowMap;this.r.setClearColor('#cfe8f2');
    this.scene=new T.Scene();this.scene.fog=new T.Fog('#cde',60,190);this.cam=new T.PerspectiveCamera(38,16/9,.3,700);
    this.sun=new T.DirectionalLight('#fff',3);this.sun.castShadow=true;const s=this.sun.shadow;s.mapSize.set(2048,2048);s.bias=-.0006;s.normalBias=.035;s.radius=2.2;s.camera.near=1;s.camera.far=170;
    this.hemi=new T.HemisphereLight('#bde','#775',1.4);this.scene.add(this.sun,this.sun.target,this.hemi);this.sky=makeSky();this.scene.add(this.sky);
    this.lights=[];for(let i=0;i<6;i++){const l=new T.PointLight('#ffb765',0,13,1.6);this.lights.push(l);this.scene.add(l)}
    this.lampPos=[];this.tune('high');this.shadowR=26}
  tune(q){this.q=q;const o={low:[.7,1024,0,0,0],medium:[1,2048,2,1,0],high:[1.5,2048,4,1,0],ultra:[2,4096,4,1,1]}[q]||[1.5,2048,4,1,0];this.opt=o;
    const s=this.sun.shadow;if(s.mapSize.x!==o[1]){s.mapSize.set(o[1],o[1]);s.map?.dispose();s.map=null}
    this.comp?.renderTarget1.dispose();this.comp?.renderTarget2.dispose();
    const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:o[2]});this.comp=new EffectComposer(this.r,rt);this.comp.addPass(new RenderPass(this.scene,this.cam));
    if(o[4]){this.ao=new GTAOPass(this.scene,this.cam,4,4);this.ao.updateGtaoMaterial({radius:.7,distanceExponent:1.4,thickness:1,scale:1.1,samples:12,distanceFallOff:1});this.ao.blendIntensity=.8;this.comp.addPass(this.ao)}else this.ao=null;
    this.bloom=o[3]?new UnrealBloomPass(new T.Vector2(256,256),.32,.65,.92):null;if(this.bloom)this.comp.addPass(this.bloom);
    this.fin=new ShaderPass({uniforms:{tDiffuse:{value:null},uRes:{value:new T.Vector2()},uNight:U.uNight,uTilt:{value:o[3]?1:0},uFade:{value:0},uSat:{value:1.06},uExp:{value:1},uLift:{value:V(0,0,0)}},
      vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;uniform vec2 uRes;uniform float uNight,uTilt,uFade,uSat,uExp;uniform vec3 uLift;
      vec3 neutral(vec3 c){float s=.8-.04,d=.15;float x=min(c.r,min(c.g,c.b));float o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<s)return c;float dd=1.-s;float np=1.-dd*dd/(p+dd-s);c*=np/p;float g=1.-1./(d*(p-np)+1.);return mix(c,vec3(np),g);}
      void main(){vec2 px=1./uRes;float b=smoothstep(.22,.55,abs(vUv.y-.47))*uTilt*uRes.y*.0021;vec3 c=texture2D(tDiffuse,vUv).rgb;
      if(b>.35){c*=1.;float w=1.;for(int i=0;i<8;i++){float a=float(i)*.7854+.3;vec2 o=vec2(cos(a),sin(a))*px*b;c+=min(texture2D(tDiffuse,vUv+o).rgb,vec3(4.))+min(texture2D(tDiffuse,vUv+o*.5).rgb,vec3(4.));w+=2.;}c/=w;}
      c*=uExp;float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);c+=uLift*(1.-smoothstep(0.,.5,l));c=neutral(max(c,0.));
      vec2 q=vUv-.5;c*=1.-dot(q,q)*.42;c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.16);
      float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)/255.;gl_FragColor=vec4(c*(1.-uFade),1.);}`});
    this.comp.addPass(this.fin);this.size()}
  size(w=innerWidth,h=innerHeight,ratio){const p=ratio||Math.min(devicePixelRatio||1,this.opt[0])*(this.scale||1);this.r.setPixelRatio(p);this.r.setSize(w,h,false);this.comp.setPixelRatio(p);this.comp.setSize(w,h);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.fin.uniforms.uRes.value.set(w*p,h*p);this.W=w*p;this.H=h*p}
  // hour 0..26, weather, season tint
  light(h,w){h=((h%24)+24)%24;let i=0;while(i<KC.length-2&&KC[i+1][0]<=h)i++;const a=KC[i],b=KC[i+1],t=smooth(a[0],b[0],h),g=w.gloom;
    const c=(k,o)=>o.copy(a[k]).lerp(b[k],t),n=(k)=>lerp(a[k],b[k],t),up=h>4.5&&h<20.1;
    c(1,this.sun.color);this.sun.intensity=n(2)*lerp(1,.32,g);c(3,this.hemi.color);c(4,this.hemi.groundColor);this.hemi.intensity=n(5)*lerp(1,1.15,g);
    const grey=col('#8b99a8');c(6,SKY.uTop.value);c(7,SKY.uHor.value);const nt=clamp(smooth(18.8,20.6,h)+1-smooth(3.9,5.4,h));day.night=nt;day.h=h;
    grey.multiplyScalar(lerp(.95,.1,nt));SKY.uTop.value.lerp(grey,g*.85);SKY.uHor.value.lerp(grey,g*.75);SKY.uCloud.value=lerp(w.cloud,.85,g);SKY.uStar.value=nt*(1-g);
    if(w.tint){this.sun.color.lerp(w.tint,.18*(1-nt));this.hemi.color.lerp(w.tint,.1)}
    // the sun crosses east to west; at night the moon takes its place
    const e=up?(h-4.5)/15.6:((h<4.5?h+24:h)-20.1)/8.4,A=Math.PI*(up?lerp(.13,.87,e):lerp(.25,.75,e));U.uSunD.value.set(Math.cos(A)*.85,Math.sin(A)*.9+.12,up?.52:.4).normalize();
    const dip=smooth(0,.05,e)*smooth(1,.95,e);this.sun.intensity*=dip;
    U.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/3.2);U.uSkyC.value.copy(SKY.uHor.value).lerp(SKY.uTop.value,.62);U.uNight.value=nt;
    this.scene.fog.color.copy(SKY.uHor.value).lerp(SKY.uTop.value,.12);U.uFogC.value.copy(this.scene.fog.color);const f=w.fog||0;this.scene.fog.near=lerp(55,18,f);this.scene.fog.far=lerp(210,95,f);
    M.glow.emissiveIntensity=nt*2.6;M.lamp.emissiveIntensity=.15+nt*5;U.uRim.value=lerp(.4,.7,nt);this.fin.uniforms.uExp.value=lerp(1.0,1.12,nt);this.fin.uniforms.uSat.value=lerp(1.0,1.02,Math.max(nt,g*.8));this.fin.uniforms.uLift.value.set(0,.002*nt,.012*nt);if(this.bloom)this.bloom.strength=lerp(.2*(1-U.uSnow.value*.9),.36,nt)}
  // inside, the sun is replaced by soft light from above the open side, and the lamps do the rest
  room(o){const n=day.night,d=1-n;this.sky.visible=false;this.scene.fog.near=400;this.scene.fog.far=900;this.r.setClearColor(o.dark?'#0b0908':'#1f1815');this.sun.color.set(o.dark?'#9fb0c8':'#fff0d8').lerp(col('#9fb0e6'),o.dark?0:n*.7);this.sun.intensity=o.dark?.6:lerp(2.05,.5,n);this.hemi.color.set(o.dark?'#8a8478':'#fff6ea');this.hemi.groundColor.set(o.dark?'#3a3230':'#9a7a5c');this.hemi.intensity=o.dark?1.5:lerp(1.75,1.0,n);U.uSunD.value.set(-.36,.84,.42).normalize();U.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/3.2);U.uRim.value=.35;this.fin.uniforms.uExp.value=1;if(this.bloom)this.bloom.strength=.16}
  outside(){this.sky.visible=true;this.r.setClearColor('#cfe8f2')}
  follow(p){const R=this.shadowR,s=this.sun.shadow.camera;if(s.right!==R){s.left=-R;s.right=R;s.top=R;s.bottom=-R;s.updateProjectionMatrix()}
    // snap the shadow box to whole texels so edges do not crawl as you walk
    const d=U.uSunD.value,tx=2*R/this.sun.shadow.mapSize.x,x=V().crossVectors(V(0,1,0),d).normalize(),y=V().crossVectors(d,x),a=Math.round(p.dot(x)/tx)*tx,b=Math.round(p.dot(y)/tx)*tx,c=p.dot(d);
    const q=V().addScaledVector(x,a).addScaledVector(y,b).addScaledVector(d,c);this.sun.target.position.copy(q);this.sun.position.copy(q).addScaledVector(d,80);
    // six real lights go to the nearest lamps
    const on=this.indoor?this.indoor.lamps:day.night;if(on>.02){const L=(this.indoor?this.indoor.list():this.lampPos).map(l=>[l,(l.x-p.x)**2+(l.z-p.z)**2]).sort((a,b)=>a[1]-b[1]);this.lights.forEach((l,i)=>{const k=L[i];if(k&&k[1]<1600){l.position.set(k[0].x,k[0].y,k[0].z);l.intensity=(k[0].i||16)*on*smooth(1600,900,k[1]);l.color.set(k[0].c||'#ffb765')}else l.intensity=0})}else for(const l of this.lights)l.intensity=0}
  render(){this.comp.render()}
}
