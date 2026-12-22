/** The renderer's shared look: one lamp-light map for the whole city, weather that settles on every surface, sky-tinted reflections and fog,
 *  a painted sky, and the post-processing chain (ambient occlusion, wet-street reflections, bloom, grade). Import before making any material. */
import * as THREE from 'three';
import {RNG} from './core.js';

const V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),C3=()=>new THREE.Color(0,0,0);

/** Smooth, tiling cloud-like noise in four channels, made once. */
function noiseTex(n=256){
  const out=new Uint8Array(n*n*4),r=new RNG(4242);
  for(let ch=0;ch<4;ch++){
    const acc=new Float32Array(n*n);let amp=1,tot=0;
    for(let oct=ch===3?5:2;oct<8;oct++){const c=1<<oct,g=new Float32Array(c*c);for(let i=0;i<g.length;i++)g[i]=r.next();const k=c/n;
      for(let y=0;y<n;y++){const fy=y*k,y0=fy|0,ty=fy-y0,sy=ty*ty*(3-2*ty),ya=(y0%c)*c,yb=((y0+1)%c)*c;
        for(let x=0;x<n;x++){const fx=x*k,x0=fx|0,tx=fx-x0,sx=tx*tx*(3-2*tx),a=x0%c,b=(x0+1)%c;
          acc[y*n+x]+=amp*((g[ya+a]*(1-sx)+g[ya+b]*sx)*(1-sy)+(g[yb+a]*(1-sx)+g[yb+b]*sx)*sy);}}
      tot+=amp;amp*=.55;}
    let lo=1e9,hi=-1e9;for(const v of acc){if(v<lo)lo=v;if(v>hi)hi=v;}
    for(let i=0;i<acc.length;i++)out[i*4+ch]=255*(acc[i]-lo)/(hi-lo);
  }
  const t=new THREE.DataTexture(out,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;
}
const black=()=>{const t=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1);t.needsUpdate=true;return t;};

/** Uniforms every material shares. World and interiors write here once a frame. */
export const GU={
  uLampMap:{value:black()},uLampRect:{value:new THREE.Vector4(-1024,-1024,2048,2048)},uLampOn:{value:0},
  uWet:{value:0},uSnow:{value:0},uTime:{value:0},uNight:{value:0},uOut:{value:1},uWin:{value:0},uShop:{value:0},
  uSunDir:{value:V3(0,1,0)},uSunCol:{value:C3()},uMoonDir:{value:V3(0,-1,0)},uSkyTop:{value:C3()},uSkyHor:{value:C3()},uFogSun:{value:C3()},uRoomEnv:{value:C3()},
  uWind:{value:.04},uDetail:{value:130},uCloud:{value:0},uNoise:{value:noiseTex()},uMe:{value:V3()},uFire:{value:new THREE.Vector4(0,0,0,0)}
};
const DECL=`
uniform sampler2D uLampMap;uniform vec4 uLampRect;uniform float uLampOn,uWet,uSnow,uTime,uNight,uOut,uCloud;
uniform vec3 uSunDir,uSkyTop,uSkyHor,uRoomEnv;uniform vec4 uFire;
#ifndef HAS_NOISE
uniform sampler2D uNoise;
#endif
vec3 gfxLamp(vec3 p,vec3 n){
  vec2 uv=(p.xz+n.xz*1.8-uLampRect.xy)/uLampRect.zw;vec3 c=texture2D(uLampMap,uv).rgb;c*=c;
  float v=exp(-max(p.y-4.4,0.)*.42)*(.72+.28*clamp(p.y*.35,0.,1.));
  return c*v*(.62+.38*n.y)*uLampOn;
}
vec3 gfxSky(vec3 d,float r){
  float h=max(d.y,0.);vec3 s=mix(uSkyHor,uSkyTop,pow(h,.5));
  float city=1.-smoothstep(.06-.06*r,.34+.5*r,d.y);
  vec3 b=uSkyHor*(.34+.1*r)+uNight*vec3(.05,.034,.018);
  s=mix(s,b,city*.8);return mix(s,b*.55,smoothstep(.02,-.25,d.y));
}`;
const SC=THREE.ShaderChunk;
SC.fog_pars_vertex='#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vFogV;\n#endif';
SC.fog_vertex='#ifdef USE_FOG\nvFogDepth=-mvPosition.z;vFogV=mvPosition.xyz;\n#endif';
SC.fog_pars_fragment='#ifdef USE_FOG\nuniform vec3 fogColor;uniform vec3 uFogSun;uniform vec3 uFogDir;varying float vFogDepth;varying vec3 vFogV;\n#ifdef FOG_EXP2\nuniform float fogDensity;\n#else\nuniform float fogNear;uniform float fogFar;\n#endif\n#endif';
SC.fog_fragment=`#ifdef USE_FOG
#ifdef FOG_EXP2
{ vec3 fd=normalize(transpose(mat3(viewMatrix))*vFogV);
  float dd=length(vFogV),fogFactor=1.-exp(-fogDensity*fogDensity*dd*dd);
  fogFactor*=1.-.55*smoothstep(.0,.45,fd.y);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor+uFogSun*pow(max(dot(fd,uFogDir),0.),5.),fogFactor); }
#else
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,vFogDepth));
#endif
#endif`;
SC.lights_pars_begin=SC.lights_pars_begin+`\n#ifdef STANDARD${DECL}\n#endif\n`;
SC.lights_physical_fragment=`#ifdef STANDARD
vec3 gfxN=normalize(transpose(mat3(viewMatrix))*normal),gfxP=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
#ifndef NO_WEATHER
if(uOut>.5&&(uWet>.01||uSnow>.01)){
  float up=clamp(gfxN.y,0.,1.);
  if(uWet>.01){
    float w=uWet*(.3+.7*up),n=texture2D(uNoise,gfxP.xz*.031).r;
    float pud=smoothstep(.52,.66,n)*step(.94,up)*step(gfxP.y,.3)*smoothstep(.25,.8,uWet);
    diffuseColor.rgb*=mix(1.,.5,w*smoothstep(.3,.7,roughnessFactor));diffuseColor.rgb*=1.-.45*pud;
    roughnessFactor=mix(roughnessFactor,min(roughnessFactor,.34),w);roughnessFactor=mix(roughnessFactor,.05,pud);
    normal=normalize(mix(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz,pud));
  }
  if(uSnow>.01){
    float n=texture2D(uNoise,gfxP.xz*.05).r*.6+texture2D(uNoise,gfxP.xz*.31).g*.4;
    #ifdef ROAD_SURF
    float lim=1.05;
    #else
    float lim=.62;
    #endif
    float s=smoothstep(lim-.2,lim,uSnow*1.05+(n-.5)*.55)*smoothstep(.45,.8,up+(n-.5)*.3);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.84,.90)*(.93+.1*n),s);roughnessFactor=mix(roughnessFactor,.95,s);
    #ifdef USE_EMISSIVEMAP
    totalEmissiveRadiance*=1.-s;
    #endif
  }
}
#endif
#endif
`+SC.lights_physical_fragment;
SC.lights_fragment_maps=`#if defined(STANDARD)&&defined(RE_IndirectDiffuse)
irradiance+=gfxLamp(gfxP,gfxN)*uOut;
{ vec3 fl=uFire.xyz-gfxP;float fd2=dot(fl,fl);irradiance+=vec3(1.,.42,.13)*uFire.w*uOut*max(dot(normalize(fl),gfxN)*.6+.4,0.)/(1.9+fd2*.5); }
#endif
`+SC.lights_fragment_maps+`
#if defined(STANDARD)&&defined(RE_IndirectSpecular)
{ vec3 rw=transpose(mat3(viewMatrix))*reflect(-geometryViewDir,geometryNormal);
  radiance+=uOut>.5?gfxSky(rw,material.roughness)+gfxLamp(gfxP+rw*2.,gfxN)*.12:uRoomEnv*(.55+.45*rw.y); }
#endif
`;
GU.uFogDir=GU.uSunDir;
THREE.Material.prototype.onBeforeCompile=function(sh){Object.assign(sh.uniforms,GU);};
/** Add a material-specific shader edit on top of the shared one. */
export function patch(mat,key,fn){mat.onBeforeCompile=function(sh){Object.assign(sh.uniforms,GU);fn(sh);};mat.customProgramCacheKey=()=>'gfx-'+key;return mat;}

/** Bake every street lamp, shop window and sign into one top-down light map, so thousands of lights cost one texture read.
 *  lights: [{x,z,r,c:[r,g,b],k}] in metres. */
export function bakeLamps(lights,res=2048){
  const size=2048,s=res/size,buf=new Float32Array(res*res*3);
  for(const L of lights){
    const r=L.r*s,cx=(L.x+1024)*s,cz=(L.z+1024)*s,x0=Math.max(0,Math.floor(cx-r)),x1=Math.min(res-1,Math.ceil(cx+r)),z0=Math.max(0,Math.floor(cz-r)),z1=Math.min(res-1,Math.ceil(cz+r));
    for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
      const dx=(x+.5-cx)/r,dz=(z+.5-cz)/r,d=dx*dx+dz*dz;if(d>=1)continue;
      if(L.nx!==undefined&&dx*L.nx+dz*L.nz<-.08)continue;          // a shop window only throws light into the street
      const q=1-d,v=L.k*q*q*q/(.16+d*2.2),i=(z*res+x)*3;buf[i]+=v*L.c[0];buf[i+1]+=v*L.c[1];buf[i+2]+=v*L.c[2];
    }
  }
  const out=new Uint8Array(res*res*4);for(let i=0;i<res*res;i++){for(let k=0;k<3;k++){const v=buf[i*3+k];out[i*4+k]=255*Math.sqrt(Math.min(1,v/(1+v*.55)));}out[i*4+3]=255;}
  const t=new THREE.DataTexture(out,res,res,THREE.RGBAFormat);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;
  if(GU.uLampMap.value)GU.uLampMap.value.dispose();GU.uLampMap.value=t;return t;
}

/** The sky: gradient, sun and glow, moon with a phase, stars, and lit, drifting clouds. */
export function makeSky(){
  const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:GU.uSkyTop,bot:GU.uSkyHor,sunDir:GU.uSunDir,moonDir:GU.uMoonDir,sunCol:GU.uSunCol,night:GU.uNight,cloud:GU.uCloud,time:GU.uTime,noise:GU.uNoise,phase:{value:.3},glow:{value:1}},
    vertexShader:'varying vec3 vP;void main(){vP=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.0);gl_Position=p.xyww;}',
    fragmentShader:`uniform vec3 top,bot,sunDir,moonDir,sunCol;uniform float night,cloud,time,phase,glow;uniform sampler2D noise;varying vec3 vP;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float cl(vec2 u){float t=time*.0016;float a=texture2D(noise,u*.045+vec2(t,t*.4)).r,b=texture2D(noise,u*.13+vec2(t*1.7,-t*.6)).g,c=texture2D(noise,u*.42-vec2(t*2.,t)).b;return a*.58+b*.29+c*.13;}
void main(){
  vec3 d=normalize(vP);float h=max(d.y,0.),sd=max(dot(d,sunDir),0.),md=dot(d,moonDir);
  vec3 c=mix(bot,top,pow(h,.5));
  float clear=1.-cloud;
  c+=sunCol*(pow(sd,6.)*.10+pow(sd,48.)*.35)*clear;
  c+=night*glow*vec3(.075,.047,.028)*exp(-h*5.5);                      // the city's own glow on the haze
  // stars
  if(night>.02&&d.y>0.){vec3 q=d*210.,id=floor(q);float r=h31(id);if(r>.9885){vec3 f=fract(q)-.5;float s=smoothstep(.34,0.,length(f))*(.35+.65*fract(r*731.));s*=.75+.25*sin(time*2.+r*900.);c+=night*night*s*clear*smoothstep(0.,.25,d.y)*mix(vec3(1.,.82,.65),vec3(.7,.82,1.),fract(r*97.))*1.1;}}
  // sun disc, moon disc
  c+=sunCol*smoothstep(.99955,.99975,dot(d,sunDir))*14.*clear;
  if(md>.996&&night>.05){vec3 r=normalize(cross(moonDir,vec3(0.,1.,0.))),u=cross(r,moonDir);vec2 p=vec2(dot(d,r),dot(d,u))/.034;float l=length(p);
    float disc=smoothstep(1.,.93,l);float shade=smoothstep(-.12,.12,p.x*sign(phase+.0001)+(abs(phase)*2.-1.)*sqrt(max(0.,1.-p.y*p.y)));
    c=mix(c,vec3(1.05,1.02,.92)*(.72+.4*texture2D(noise,p*.18+.3).r)*shade*1.25+c*.4,disc*clear*night);}
  c+=night*vec3(.10,.12,.17)*pow(max(md,0.),60.)*clear;
  // clouds on a flat layer
  if(d.y>.015){vec2 u=d.xz/(d.y+.16)*3.;float n=cl(u),cov=mix(.63,.30,cloud),a=smoothstep(cov,cov+.24,n)*smoothstep(.015,.16,d.y);
    vec2 sh=normalize(sunDir.xz+1e-4)*.35;float n2=cl(u+sh),lit=clamp(.62+(n-n2)*3.2,0.,1.);
    vec3 dark=mix(top,bot,.6)*mix(.95,.62,cloud)+night*vec3(.012,.010,.011),bright=mix(bot,vec3(dot(bot,vec3(.33))),.4)*1.35+sunCol*(.16+.9*pow(sd,10.))*(1.-cloud*.75)+night*vec3(.012,.013,.017);
    c=mix(c,mix(dark,bright,lit),a*mix(.82,.97,cloud));}
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`});
  const mesh=new THREE.Mesh(new THREE.SphereGeometry(100,32,20),m);mesh.frustumCulled=false;mesh.renderOrder=-10;return mesh;
}

// ---------------------------------------------------------------- post-processing
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const mkPass=(fs,u,def)=>new THREE.ShaderMaterial({vertexShader:fs.includes('vUv0')?VS.replace(/vUv/g,'vUv0'):VS,fragmentShader:fs,uniforms:u,defines:def||{},depthTest:false,depthWrite:false,fog:false,toneMapped:false});
const DEPTH=`uniform sampler2D tD;uniform mat4 iP;
vec3 vp(vec2 uv){float z=texture2D(tD,uv).x;vec4 p=iP*vec4(uv*2.-1.,z*2.-1.,1.);return p.xyz/p.w;}`;
export class Post{
  constructor(renderer){
    this.r=renderer;this.w=this.h=0;this.level='high';this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    this.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));this.quad.frustumCulled=false;this.sc=new THREE.Scene();this.sc.add(this.quad);
    this.grade={sat:1,tint:new THREE.Color(1,1,1),con:.10,bright:1,blur:0,vig:.34,exposure:1,cold:0};
    const T=()=>({value:null}),v2=()=>({value:new THREE.Vector2()});
    this.ao=mkPass(`${DEPTH}
uniform vec2 px;uniform float rad;uniform mat4 P;varying vec2 vUv0;
void main(){
  vec2 vUv=(floor(vUv0/px)+.5)*px;vec3 p=vp(vUv);if(p.z<-140.){gl_FragColor=vec4(1.);return;}
  vec3 a=vp(vUv+vec2(px.x,0.))-p,b=p-vp(vUv-vec2(px.x,0.)),c=vp(vUv+vec2(0.,px.y))-p,d=p-vp(vUv-vec2(0.,px.y));
  vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
  float rnd=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831,o=0.;
  float sr=clamp(rad*P[1][1]*.5/-p.z,2.*px.y,.22);
  for(int i=0;i<11;i++){float f=(float(i)+.6)/11.,an=rnd+float(i)*2.39996;vec2 u=vUv+vec2(cos(an)*px.x/px.y,sin(an))*sr*f;
    vec3 q=vp(u)-p;float l2=dot(q,q),nd=dot(q,n);o+=max(0.,nd-.02-.004*-p.z)/(l2+.035)*smoothstep(rad*rad,0.,l2);}
  gl_FragColor=vec4(clamp(1.-o*rad*.23,0.,1.),-p.z,0.,1.);}`,{tD:T(),iP:{value:new THREE.Matrix4()},P:{value:new THREE.Matrix4()},px:v2(),rad:{value:.85}});
    this.comp=mkPass(`${DEPTH}
uniform sampler2D tC,tA,noise;uniform vec2 px,apx;uniform mat4 P,V,iV;uniform float useAO,useSSR,wet,out_,time,water,gloss;varying vec2 vUv;
void main(){
  vec4 col=texture2D(tC,vUv);vec3 p=vp(vUv);
  if(useAO>.5&&p.z>-140.){float s=0.,w=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 t=texture2D(tA,vUv+vec2(x,y)*apx).xy;float k=exp(-abs(t.y+p.z)*2.5)+.0001;s+=t.x*k;w+=k;}
    float a=s/w,l=dot(col.rgb,vec3(.3,.6,.1));col.rgb*=mix(1.,a,(1.-smoothstep(.7,1.6,l))*smoothstep(140.,70.,-p.z));}
  if(useSSR>.5&&p.z>-120.){
    vec3 wp=(iV*vec4(p,1.)).xyz;float road=(1.-smoothstep(.16,.24,abs(wp.y-.02)))*wet*out_,riv=water*(1.-smoothstep(.02,.1,abs(wp.y+1.1))),fl=gloss*(1.-smoothstep(.01,.03,abs(wp.y)));
    float m=max(max(road,riv),fl);
    if(m>.02){
      vec3 vd=normalize(p);float n=texture2D(noise,wp.xz*.031).r,pud=max(smoothstep(.52,.66,n)*smoothstep(.25,.8,wet),max(riv,step(.01,fl)));
      vec2 rip=(texture2D(noise,wp.xz*.9+vec2(time*.05,time*.03)).rg-.5)*mix(.13,.012,pud)*(1.-step(.01,fl)*.5)+(texture2D(noise,wp.xz*.16+vec2(time*.02)).ba-.5)*riv*.10;
      vec3 nr=normalize((V*vec4(rip.x,1.,rip.y,0.)).xyz),R=reflect(vd,nr);
      float fr=.05+.95*pow(1.-max(dot(-vd,nr),0.),4.);vec3 q=p;float st=.25,hit=0.;vec2 hu=vec2(0.);
      float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));q+=R*st*j;
      for(int i=0;i<26;i++){q+=R*st;st*=1.19;vec4 c=P*vec4(q,1.);vec2 u=c.xy/c.w*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;
        float dz=vp(u).z-q.z;if(dz>0.&&dz<st*2.2+.3){hit=1.;hu=u;break;}}
      if(hit>.5){vec2 e=smoothstep(0.,.12,hu)*smoothstep(1.,.88,hu);float k=e.x*e.y*m*fr*mix(.55,1.15,pud);
        vec3 r=texture2D(tC,hu).rgb*.4;for(int i=1;i<4;i++)r+=texture2D(tC,hu+vec2(0.,float(i)*px.y*mix(9.,1.5,pud))).rgb*.2;col.rgb=col.rgb*(1.-k*.6)+min(r,vec3(6.))*k*1.5;}
    }}
  gl_FragColor=vec4(min(col.rgb,vec3(40.)),1.);}`,{tC:T(),tD:T(),tA:T(),noise:GU.uNoise,iP:{value:new THREE.Matrix4()},P:{value:new THREE.Matrix4()},V:{value:new THREE.Matrix4()},iV:{value:new THREE.Matrix4()},px:v2(),apx:v2(),useAO:{value:1},useSSR:{value:1},wet:GU.uWet,out_:GU.uOut,time:GU.uTime,water:{value:1},gloss:{value:0}});
    this.down=mkPass('uniform sampler2D t;uniform vec2 px;uniform float first;varying vec2 vUv;void main(){vec3 a=texture2D(t,vUv+px*vec2(-1.,-1.)).rgb,b=texture2D(t,vUv+px*vec2(1.,-1.)).rgb,c=texture2D(t,vUv+px*vec2(-1.,1.)).rgb,d=texture2D(t,vUv+px*vec2(1.,1.)).rgb;if(first>.5){a=min(a,vec3(12.));b=min(b,vec3(12.));c=min(c,vec3(12.));d=min(d,vec3(12.));}vec3 s=(a+b+c+d)*.25;if(first>.5){float l=max(s.r,max(s.g,s.b));s*=clamp((l-.62)/max(l,.001),0.,1.);}gl_FragColor=vec4(s,1.);}',{t:T(),px:v2(),first:{value:0}});
    this.up=mkPass('uniform sampler2D t,b;uniform vec2 px;uniform float k;varying vec2 vUv;void main(){vec3 s=texture2D(t,vUv).rgb*4.;s+=(texture2D(t,vUv+vec2(px.x,0.)).rgb+texture2D(t,vUv-vec2(px.x,0.)).rgb+texture2D(t,vUv+vec2(0.,px.y)).rgb+texture2D(t,vUv-vec2(0.,px.y)).rgb)*2.;s+=texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(texture2D(b,vUv).rgb+s/16.*k,1.);}',{t:T(),b:T(),px:v2(),k:{value:.9}});
    this.fin=mkPass(`uniform sampler2D tC,tB,tS;uniform float bloom,sat,con,bright,blur,vig,exposure,time,cold,asp,fade;uniform vec3 tint;varying vec2 vUv;
vec3 rrt(vec3 v){vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return a/b;}
vec3 aces(vec3 c){const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);return clamp(B*rrt(A*c),0.,1.);}
void main(){vec3 c=texture2D(tC,vUv).rgb;if(blur>.01)c=mix(c,texture2D(tS,vUv).rgb,blur);c+=texture2D(tB,vUv).rgb*bloom;
  c*=exposure*bright;c=mix(c,c*vec3(.86,.97,1.14),cold);
  c=aces(c/.6*.78);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat)*tint;c=clamp(c,0.,1.);
  vec2 q=(vUv-.5)*vec2(mix(1.,asp,.4),1.);c*=1.-vig*smoothstep(.28,.95,length(q)*1.25);
  c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));c=mix(c,c*c*(3.-2.*c),con)*fade;
  float g=fract(52.9829189*fract(dot(gl_FragCoord.xy+fract(time*7.)*60.,vec2(.06711056,.00583715))));c+=(g-.5)*(.016-.008*l);
  gl_FragColor=vec4(c,1.);}`,{tC:T(),tB:T(),tS:T(),bloom:{value:.55},fade:{value:1},sat:{value:1},con:{value:.2},bright:{value:1},blur:{value:0},vig:{value:.4},exposure:{value:1},time:GU.uTime,cold:{value:0},asp:{value:1.7},tint:{value:new THREE.Color(1,1,1)}});
  }
  setLevel(l){if(l!==this.level){this.level=l;this.free();}}
  free(){for(const k of ['rt','aoT','c2'])if(this[k]){this[k].dispose();if(this[k].depthTexture)this[k].depthTexture.dispose();this[k]=null;}if(this.mips)for(const m of this.mips){m.a.dispose();m.b.dispose();}this.mips=null;this.w=0;}
  size(w,h){
    if(w===this.w&&h===this.h)return;this.free();this.w=w;this.h=h;
    const o={type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};
    this.rt=new THREE.WebGLRenderTarget(w,h,Object.assign({},o,{depthBuffer:true,samples:this.level==='high'?4:2}));
    if(this.level==='high'){const d=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);this.rt.depthTexture=d;
      this.aoT=new THREE.WebGLRenderTarget(Math.ceil(w/2),Math.ceil(h/2),Object.assign({},o,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter}));this.c2=new THREE.WebGLRenderTarget(w,h,o);}
    this.mips=[];let a=w,b=h;for(let i=0;i<5;i++){a=Math.max(2,Math.ceil(a/2));b=Math.max(2,Math.ceil(b/2));this.mips.push({w:a,h:b,a:new THREE.WebGLRenderTarget(a,b,o),b:new THREE.WebGLRenderTarget(a,b,o)});}
  }
  pass(mat,rt){this.quad.material=mat;this.r.setRenderTarget(rt);this.r.render(this.sc,this.cam);}
  render(scene,camera){
    const r=this.r,v=r.getDrawingBufferSize(this._v||(this._v=new THREE.Vector2()));this.size(v.x,v.y);
    const ac=r.autoClear;r.autoClear=true;r.setRenderTarget(this.rt);r.render(scene,camera);
    r.autoClear=false;let src=this.rt.texture;const sh=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;
    if(this.level==='high'){
      const A=this.ao.uniforms,C=this.comp.uniforms;A.tD.value=C.tD.value=this.rt.depthTexture;A.iP.value.copy(camera.projectionMatrixInverse);C.iP.value.copy(camera.projectionMatrixInverse);A.P.value.copy(camera.projectionMatrix);C.P.value.copy(camera.projectionMatrix);C.V.value.copy(camera.matrixWorldInverse);C.iV.value.copy(camera.matrixWorld);
      A.px.value.set(1/this.w,1/this.h);this.pass(this.ao,this.aoT);
      C.tC.value=src;C.tA.value=this.aoT.texture;C.px.value.set(1/this.w,1/this.h);C.apx.value.set(2/this.w,2/this.h);C.useSSR.value=(GU.uWet.value>.03||C.water.value>.5||C.gloss.value>.01)?1:0;this.pass(this.comp,this.c2);src=this.c2.texture;
    }
    const D=this.down.uniforms,U=this.up.uniforms,M=this.mips;
    M.forEach((m,i)=>{D.t.value=i?M[i-1].a.texture:src;D.px.value.set(.5/m.w,.5/m.h);D.first.value=i?0:1;this.pass(this.down,m.a);});
    for(let i=M.length-2;i>=0;i--){U.t.value=i===M.length-2?M[i+1].a.texture:M[i+1].b.texture;U.b.value=M[i].a.texture;U.px.value.set(1/M[i+1].w,1/M[i+1].h);this.pass(this.up,M[i].b);}
    const F=this.fin.uniforms,G=this.grade;F.tC.value=src;F.tB.value=M[0].b.texture;F.tS.value=M[1].b.texture;F.sat.value=G.sat;F.con.value=G.con;F.bright.value=G.bright;F.vig.value=G.vig;F.exposure.value=G.exposure;F.cold.value=G.cold;F.blur.value=0;F.tint.value.copy(G.tint);F.asp.value=this.w/this.h;F.fade.value=this.fade===undefined?1:this.fade;
    this.pass(this.fin,null);r.autoClear=ac;r.shadowMap.autoUpdate=sh;
  }
}
