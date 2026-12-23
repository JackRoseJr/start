// All GLSL for the walk. Colours are linear; tone mapping happens in FINAL.
const GLSL = {};

GLSL.common = `
precision highp float;
uniform float uTime,uRain,uFog,uTorch,uWet,uGlow,uOpen;
uniform vec4 uLamp[6];uniform vec3 uLampC[6];
uniform float uLava,uStrata,uCaus,uLow,uFarK,uSand,uSea,uAurora,uSnow,uDap,uRidge,uReflOn,uUmb,uAir,uDapK;uniform vec3 uSunD,uSunC,uBlue;uniform mat4 uReflM;uniform sampler2D uRefl;
#define NL 6
uniform vec3 uCam,uFwd,uSky,uFogLo,uFogHi,uGnd;
uniform sampler2D uNoise;
float hash1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 hash2(vec2 p){return vec2(hash1(p),hash1(p+17.17));}
vec3 fogColor(vec3 V){
  float u=smoothstep(-.12,.6,V.y);
  vec3 c=mix(uFogLo,uFogHi,u)*(1.+.22*V.x*uAir);
  float s=max(dot(V,uSunD),0.);
  return c+uSunC*(pow(s,5.)*.10+pow(s,40.)*.22)*smoothstep(.002,.03,uFogHi.z);
}
// Overhead: a pale gap in the canopy above the river, dark leaves either side.
vec3 env(vec3 d,float rough){
  vec2 q=d.xz/(abs(d.y)+.35);
  float n=texture2D(uNoise,q*.10+.37,rough*5.).r;
  float m=texture2D(uNoise,q*.42,rough*5.).g;
  float open=smoothstep(.22,.22+.35+rough*.4,d.y*.72+d.x*.16+(n-.5)*1.3*(1.-uOpen)+(m-.5)*.8*(1.-uOpen)+uOpen);
  vec3 dark=mix(uFogLo*.22,uFogLo*.75,smoothstep(-.2,.8,d.y));
  vec3 c=mix(dark,uSky*1.55,open);
  c=mix(c,fogColor(d),smoothstep(.4,.0,d.y)*.65);
  return c*mix(1.,.38,step(.01,uOpen)*smoothstep(.25,.85,abs(d.x))*smoothstep(.62,.15,d.y));
}
vec3 ambient(vec3 N){
  vec3 a=mix(uGnd,uSky,smoothstep(-.7,1.,N.y));
  return a*(.86+.24*N.x+.12*N.z);
}

// sunlight broken by trunks and leaves: long streaks on the ground, coins of light between
float dapple(vec3 w){
  if(uCaus>.5){vec2 q=w.xz+w.y*.35;float a=texture2D(uNoise,q*.085+vec2(uTime*.011,uTime*.007)).g,b=texture2D(uNoise,q*.078-vec2(uTime*.009,-uTime*.012)).g;float c=1.-abs(a-b)*5.;return .25+2.6*pow(clamp(c,0.,1.),5.);}
  if(uDap<.01)return 1.;
  vec2 h=normalize(uSunD.xz+vec2(.0001));vec2 p=w.xz-uSunD.xz/max(uSunD.y,.12)*w.y;
  float al=dot(p,h),ac=dot(p,vec2(-h.y,h.x));
  float s=texture2D(uNoise,vec2(ac*.16,al*.012)).g*.62+texture2D(uNoise,vec2(ac*.52+.3,al*.05)).r*.38;
  float c=texture2D(uNoise,p*.055+.2).r*.55+texture2D(uNoise,p*.37).g*.45;
  return mix(1.,smoothstep(.50,.60,s*.55+c*.50),uDap*uDapK);}
float snowOn(vec3 N,vec3 w){return uSnow*smoothstep(.18,.55,N.y+(texture2D(uNoise,w.xz*.8+w.y*.5).g-.5)*.5);}
// mirror image of the world in level water or a wet street, smeared upright by roughness
vec3 mirror(vec3 w,vec2 n,float rough){
  vec4 q=uReflM*vec4(w.x,0.,w.z,1.);vec2 u=q.xy/q.w+n;
  float st=rough*.055;
  vec3 c=texture2D(uRefl,clamp(u,.002,.998)).rgb*.30;
  c+=texture2D(uRefl,clamp(u+vec2(0.,st),.002,.998)).rgb*.22+texture2D(uRefl,clamp(u-vec2(0.,st),.002,.998)).rgb*.22;
  c+=texture2D(uRefl,clamp(u+vec2(st*.12,st*2.3),.002,.998)).rgb*.13+texture2D(uRefl,clamp(u-vec2(st*.12,st*2.3),.002,.998)).rgb*.13;
  return c;}
vec3 lampHalo(vec3 V,float dist){
  vec3 h=vec3(0.);if(uGlow<.01)return h;
  for(int i=0;i<NL;i++){vec3 l=uLamp[i].xyz-uCam;float t=clamp(dot(l,V),0.,dist);float d=length(V*t-l);
    h+=uLamp[i].w*uLampC[i]*(.010/(.02+d*d)+.012/(.6+d))*exp(-length(l)*.04);}
  return h;}
vec3 lampSpec(vec3 w,vec3 R,float pw){
  vec3 h=vec3(0.);if(uGlow<.01)return h;
  for(int i=0;i<NL;i++){vec3 l=uLamp[i].xyz-w;float d=length(l);h+=uLamp[i].w*uLampC[i]*pow(max(dot(R,l/d),0.),pw)*10./(4.+d);}
  return h;}
#ifdef FRAG
// Shadows cast by everything standing: hard-edged from the sun, a wide soft pool under a grey sky
uniform highp sampler2DShadow uShadow;uniform mat4 uShM;uniform vec4 uShP; // sun strength, sky strength, texel, blur
float shCast(vec3 w,vec3 N,float rad,int n){
  vec3 s=(uShM*vec4(w+N*.05,1.)).xyz;vec2 e=abs(s.xy-.5)*2.;float fade=smoothstep(1.,.78,max(e.x,e.y));if(fade<.004||s.z>.999||s.z<.001)return 1.;
  float a=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),o=0.;
  for(int i=0;i<14;i++){if(i>=n)break;float r=sqrt((float(i)+.5)/float(n)),t=a+float(i)*2.39996;o+=texture(uShadow,vec3(s.xy+vec2(cos(t),sin(t))*r*rad,s.z-.0006));}
  return mix(1.,o/float(n),fade);}
float sunSh(vec3 w,vec3 N){return uShP.x<.01?1.:mix(1.,shCast(w,N,uShP.z*uShP.w,9),uShP.x)*1.22;}
float skySh(vec3 w,vec3 N){return uShP.y<.01?1.:mix(1.+uShP.y*.30,1.-uShP.y*.70,1.-shCast(w,N,.011,14));}
#else
float sunSh(vec3 w,vec3 N){return 1.;}
float skySh(vec3 w,vec3 N){return 1.;}
#endif
vec3 torch(vec3 w,vec3 N){
  float nl=max(dot(N,uSunD),0.);vec3 g=uSunC*nl;if(uSunC.x>.001&&nl>0.)g*=dapple(w)*sunSh(w,N);
  if(uGlow>.01)for(int i=0;i<NL;i++){vec3 l=uLamp[i].xyz-w;float q=dot(l,l);g+=uLamp[i].w*uLampC[i]*(max(dot(N,l/sqrt(q)),0.)*.8+.2)*5.2/(2.2+q);}
  if(uTorch<.01)return g;
  vec3 r=w-uCam;float d=length(r);r/=d;
  float c=dot(r,uFwd);
  float cone=smoothstep(.80,.985,c)+.12*smoothstep(.45,.9,c);
  return g+uTorch*vec3(1.,.90,.74)*cone*(max(dot(N,-r),0.)*.75+.25)*5./(1.+d*d*.10);
}
vec3 applyFog(vec3 c,vec3 w){
  vec3 r=w-uCam;float dist=length(r);vec3 V=r/max(dist,.001);
  float n=texture2D(uNoise,w.xz*.011+vec2(uTime*.005,uTime*.009)+w.y*.021).r;
  n=mix(n,.5,smoothstep(60.,130.,dist));
  float dens=uFog*(.45+1.15*n)*mix(.85,1.7,smoothstep(1.,15.,w.y)*(1.-uOpen*1.6));
  float de=min(dist,70.)+max(dist-70.,0.)*uFarK;float f=1.-exp(-pow(de*dens,1.25));
  vec3 fc=fogColor(V);
  if(uLow>-50.){float cl=texture2D(uNoise,w.xz*.006+uTime*.0009).r*9.+texture2D(uNoise,w.xz*.03).g*2.5-5.5;float lf=smoothstep(uLow+cl+2.6,uLow+cl-2.2,w.y);fc=mix(fc,mix(mix(uFogLo,uFogHi,.25)*vec3(.62,.70,.82),uSky*.95,smoothstep(.35,.68,texture2D(uNoise,w.xz*.03+uTime*.0009).g)),lf);f=max(f,lf);}
  float cone=smoothstep(.86,1.,dot(V,uFwd));
  fc+=uTorch*vec3(.05,.048,.042)*cone*min(1.,dist*.08);
  return mix(c,fc,f)+lampHalo(V,dist);
}
vec2 ripples(vec2 p,float amt){
  vec2 g=vec2(0.);
  for(int i=0;i<2;i++){
    p=p*1.27+7.3*float(i);
    vec2 c=floor(p),f=fract(p)-.5;
    float h=hash1(c+float(i)*17.);
    float tt=uTime*1.5+h*9.,ph=fract(tt),k=floor(tt);
    float on=step(hash1(c+k*3.17),amt);
    vec2 d=f-(hash2(c+k)-.5)*.45;
    float r=length(d)+.0001,e=r-ph*.42;
    g+=d/r*sin(e*70.)*smoothstep(.075,.0,abs(e))*(1.-ph)*on;
  }
  return g;
}
`;

// ---------- baked textures ----------
GLSL.bakeV=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
GLSL.bakeCommon=`
precision highp float;varying vec2 vUv;uniform float uPx;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){return vec2(h1(p),h1(p+17.17));}
float vn(vec2 p,float per){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  float a=h1(mod(i,per)),b=h1(mod(i+vec2(1,0),per)),c=h1(mod(i+vec2(0,1),per)),d=h1(mod(i+vec2(1,1),per));
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
float fbm(vec2 p,float per){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p,per);p=p*2.+0.;per*=2.;a*=.5;}return s/.984;}
float fbh(vec2 p,float per){float s=0.,a=.5;for(int i=0;i<9;i++){s+=a*vn(p,per);p=p*2.;per*=2.;a*=.54;}return s/1.08;}
vec3 wor(vec2 p,float per){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;float id=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 c=mod(i+g,per);vec2 o=h2(c)*.8+.1;float d=length(g+o-f);
  if(d<a){b=a;a=d;id=h1(c+3.7);}else if(d<b)b=d;}return vec3(a,b,id);}
`;
GLSL.bakeNoise=GLSL.bakeCommon+`void main(){
  float r=fbm(vUv*8.,8.),g=fbm(vUv*16.+.0,16.),b=fbm(vUv*32.,32.);
  vec3 w=wor(vUv*12.,12.);
  gl_FragColor=vec4(smoothstep(.2,.8,r),smoothstep(.2,.8,g),smoothstep(.2,.8,b),clamp(w.y-w.x,0.,1.));}`;
GLSL.bakeNormal=GLSL.bakeCommon+`
  float A(vec2 u){return fbm(u*6.,6.);}
  float B(vec2 u){float w=fbm(u*5.,5.);vec3 c=wor(u*7.+0.,7.);float cr=smoothstep(.0,.10,c.y-c.x);
    float r=1.-abs(fbm(u*9.,9.)*2.-1.);return w*.9+r*.45+cr*.05+(uPx>1500.?fbh(u*34.,34.):fbm(u*34.,34.))*.24;}
  void main(){float e=1./uPx,q=uPx/1024.;vec2 x=vec2(e,0.),y=vec2(0.,e);
    vec2 a=vec2(A(vUv-x)-A(vUv+x),A(vUv-y)-A(vUv+y))*38.*q;
    vec2 b=vec2(B(vUv-x)-B(vUv+x),B(vUv-y)-B(vUv+y))*22.*q;
    gl_FragColor=vec4(clamp(a*.5+.5,0.,1.),clamp(b*.5+.5,0.,1.));}`;
// Trail: red clay with pebbles. Floor: dark soil with fallen leaves.
GLSL.bakeGround=GLSL.bakeCommon+`
uniform float uMode;
vec4 clay(vec2 u){
  float n=fbm(u*5.,5.),m=fbm(u*22.,22.),f=fbm(u*90.,90.);
  float h=n*.32+m*.14+f*.05;
  vec3 c=mix(vec3(.085,.040,.022),vec3(.255,.112,.056),smoothstep(.25,.75,n*.6+m*.4));
  c*=.75+.5*f;
  for(int k=0;k<3;k++){
    float S=k==0?16.:k==1?34.:70.;
    vec2 q=u*S+vec2(3.3*float(k),1.7*float(k));q+= (vec2(vn(u*S*2.,S*2.),vn(u*S*2.+5.,S*2.))-.5)*.35;
    vec3 w=wor(q,S);
    float on=step(w.z,k==0?.22:k==1?.36:.42);
    float edge=(w.y-w.x);
    float dome=smoothstep(.02,.38,edge)*on;
    float t=fract(w.z*37.7);
    vec3 sc=mix(vec3(.10,.085,.075),vec3(.30,.25,.20),t*t);sc=mix(sc,vec3(.22,.095,.055),step(.62,fract(w.z*91.3)));
    sc*=.7+.6*m;
    float a=smoothstep(.02,.12,edge)*on;
    c=mix(c*(1.-.55*on*smoothstep(.0,.10,edge)*(1.-a)),sc,a);
    h+=dome*(k==0?.26:k==1?.15:.07);
  }
  return vec4(c,h);
}
vec4 leaves(vec2 u){
  float n=fbm(u*7.,7.),m=fbm(u*40.,40.);
  vec3 c=mix(vec3(.022,.015,.009),vec3(.075,.045,.024),n*.7+m*.4);
  float h=n*.28+m*.12;
  float g=smoothstep(.50,.68,fbm(u*6.+0.,6.));
  c=mix(c,vec3(.050,.085,.014)*(.5+m),g*.8);h+=g*.08*m;
  for(int k=0;k<5;k++){
    float S=9.+4.*float(k);vec2 q=u*S;vec2 i=floor(q);
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      vec2 ce=mod(i+vec2(x,y),S);float r=h1(ce+float(k)*7.1);if(r>.62)continue;
      vec2 o=h2(ce+float(k)*3.3);vec2 d=q-(i+vec2(x,y)+o);float a=r*31.;
      d=mat2(cos(a),-sin(a),sin(a),cos(a))*d;
      float L=.62,W=.21*(1.-pow(abs(d.x)/L,2.));
      float e=W-abs(d.y);if(e<0.||abs(d.x)>L)continue;
      float t=fract(r*53.);
      vec3 lc=t<.35?vec3(.10,.045,.018):t<.6?vec3(.20,.085,.024):t<.75?vec3(.26,.16,.045):t<.9?vec3(.045,.028,.018):vec3(.085,.14,.025);
      lc=mix(vec3(dot(lc,vec3(.4,.5,.1))),lc,.72)*.8;lc*=.55+.45*smoothstep(.0,.03,abs(d.y))+.25*m;
      float aa=smoothstep(0.,.03,e);
      c=mix(c,lc,aa);h=mix(h,.34+.05*float(k)+W*.35,aa);
    }
  }
  return vec4(c,h);
}
vec4 G(vec2 u){return uMode<.5||uMode>1.5&&uMode<2.5?clay(u):leaves(u);}
void main(){
  if(uMode<1.5){vec4 g=G(vUv);gl_FragColor=vec4(sqrt(g.rgb),g.a);}
  else{float e=1./uPx;vec2 x=vec2(e,0.),y=vec2(0.,e);
    vec2 a=vec2(G(vUv-x).a-G(vUv+x).a,G(vUv-y).a-G(vUv+y).a)*11.*uPx/1024.;
    gl_FragColor=vec4(clamp(a*.5+.5,0.,1.),0.,1.);}
}`;

// ---------- ground ----------
GLSL.groundV=GLSL.common+`
attribute vec4 aG;varying vec4 vG;varying vec3 vW,vN;
void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normal;vG=aG;gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.groundF=GLSL.common+`
uniform sampler2D uClay,uFloor,uClayN,uFloorN,uNrm;uniform vec4 uPathC,uFloorC;uniform float uLeafy,uGrass;
varying vec4 vG;varying vec3 vW,vN;
void main(){
  vec3 V=normalize(vW-uCam);float dist=length(vW-uCam);
  vec2 p=vW.xz;
  vec4 n0=texture2D(uNoise,p*.045),n1=texture2D(uNoise,p*.21);
  float path=vG.x,shade=vG.y,moss=vG.z,depth=vG.w;
  vec2 u1=p*.42,u2=mat2(.8,.6,-.6,.8)*p*.19+.3;
  float bl=smoothstep(.35,.65,n1.r);
  vec4 c1=texture2D(uClay,u1),c2=texture2D(uClay,u2);
  vec4 clay=mix(c1,c2,bl*.6);
  vec4 fl=mix(texture2D(uFloor,p*.62),texture2D(uFloor,u2*2.1),bl*.5);
  vec2 nc=mix(texture2D(uClayN,u1).rg,texture2D(uClayN,u2).rg,bl*.6)*2.-1.;
  vec2 nf=texture2D(uFloorN,p*.62).rg*2.-1.;
  float k=smoothstep(.35,.65,path+(clay.a-fl.a)*.9+(n1.g-.5)*.5-uLeafy*(.25+.75*n1.r)*step(.01,uLeafy));
  vec3 ca=clay.rgb*clay.rgb,fa=fl.rgb*fl.rgb;
  ca=mix(vec3(dot(ca,vec3(.4,.45,.15))),ca,uPathC.a)*uPathC.rgb;fa=mix(vec3(dot(fa,vec3(.4,.45,.15))),fa,uFloorC.a)*uFloorC.rgb;
  vec3 alb=mix(fa,ca,k);
  float h=mix(fl.a,clay.a,k);
  vec2 bump=mix(nf,nc,k);
  // clay swings between brick red and grey-brown along the trail
  alb=mix(alb,alb*vec3(.62,.80,1.05),smoothstep(.35,.75,n0.r)*k*.8);
  float ms=smoothstep(.45,.75,moss+(n1.b-.5)*.7+(n0.g-.5)*.5)*(1.-k*.75);
  alb=mix(alb,mix(vec3(.050,.088,.018),vec3(.062,.112,.026),uGrass)*(.45+1.1*n1.b)*(1.+uGrass*.6*(texture2D(uNoise,p*2.7).b-.5)),ms*.85);
  // standing water collects in the low parts of the trail
  float low=n0.g*.55+n1.r*.35+(1.-h)*.42+vG.x*.10;
  float pud=smoothstep(.80,.88,low)*smoothstep(.55,.95,path)*smoothstep(.55,.9,vN.y)*uWet;
  float under=smoothstep(.02,-.10,vW.y);
  pud=max(pud,0.);
  float calm=mix(1.,.25,smoothstep(3.,22.,dist));
  vec3 N=normalize(vN+vec3(bump.x,0.,bump.y)*(1.-pud)*.85*calm);
  vec2 rp=ripples(p*5.5,uRain*.95)*smoothstep(14.,3.,dist);
  N=normalize(N+vec3(rp.x,0.,rp.y)*(pud*.42+.008));
  alb*=mix(1.,.62,uWet);
  alb=mix(alb,mix(vec3(.150,.092,.056),ca,.4),pud*.72);
  if(uStrata>.01){float yb=vW.y*.115+(n0.g-.5)*.16+(n1.r-.5)*.05;float b1=texture2D(uNoise,vec2(.31,yb)).g,b2=texture2D(uNoise,vec2(.77,yb*2.7)).b;vec3 sc=mix(vec3(.36,.150,.090),vec3(.60,.470,.340),smoothstep(.35,.65,b1));sc=mix(sc,vec3(.25,.165,.175),smoothstep(.60,.75,b2)*.7);sc=mix(sc,vec3(.62,.58,.50),smoothstep(.72,.80,b1));alb=mix(alb,sc*(.72+.4*n1.b)*(.8+.4*h),uStrata*(1.-k*.55));}
  if(uSand>.01){
    float wd=texture2D(uNoise,p*.06).r;vec2 rd=normalize(vec2(1.,.35+.5*(wd-.5)));float rw=dot(p,rd)*13.+n1.g*3.+wd*3.5;float am=step(.1,uOpen)*smoothstep(.25,.65,n0.g+.15)*(1.-path*.6)*smoothstep(30.,6.,dist);
    vec3 sc=uPathC.rgb*(.72+.42*n1.b+.22*n1.r);float dmp=smoothstep(.75,.05,vW.y)*uSea;sc*=mix(1.,.45,dmp);
    N=normalize(mix(N,normalize(vN+vec3(rd.x,0.,rd.y)*cos(rw)*.20*am*(1.-dmp)+vec3(bump.x,0.,bump.y)*.10),uSand));
    float al=-vW.z/.70,row=floor(al),sd=mod(row,2.)*2.-1.;vec2 ft=vec2(vG.w*8.-sd*.15-(hash1(vec2(row,3.))-.5)*.2,(fract(al)-.5)*.70)*vec2(7.5,3.4);float pr=smoothstep(1.,.5,length(ft))*step(.35,hash1(vec2(row,8.)));
    alb=mix(alb,sc*(1.-.22*pr*path)*(1.+.10*sin(rw)*am),uSand*(1.-ms));pud*=1.-uSand*(1.-dmp*.8);h=mix(h,.6,uSand);}
  if(uSnow>.01){
    vec2 sb=(texture2D(uNrm,p*.35).rg*2.-1.)*.5+(texture2D(uNrm,p*1.3).ba*2.-1.)*.22*calm;
    // trodden prints, left and right of the middle
    float al=-vW.z/.68,row=floor(al),sd=mod(row,2.)*2.-1.;vec2 ft=vec2(vG.w*8.-sd*.15-(hash1(vec2(row,3.))-.5)*.14,(fract(al)-.5)*.68)*vec2(8.,3.5);
    float e=length(ft),pr=smoothstep(1.,.55,e);
    float al2=-vW.z/.61+.4,r2=floor(al2);vec2 f2=vec2(vG.w*8.-.55-(hash1(vec2(r2,9.))-.5)*.5,(fract(al2)-.5)*.61)*vec2(8.5,3.8);float e2=length(f2);pr=max(pr,smoothstep(1.,.6,e2)*.8);
    vec2 rim=normalize(ft+.001)*smoothstep(.45,.9,e)*smoothstep(1.25,.95,e)+normalize(f2+.001)*smoothstep(.45,.9,e2)*smoothstep(1.25,.95,e2);
    float lump=smoothstep(.45,.8,path)*(n1.b-.5)*.5;
    N=normalize(mix(N,normalize(vN+vec3(sb.x-rim.x*.55*path,0.,sb.y-rim.y*.55*path)),uSnow));
    alb=mix(alb,vec3(.78,.83,.90)*(1.-.30*pr*path)*(.92+.16*n1.b+lump*.2),uSnow*.97);pud*=1.-uSnow;}
  alb*=mix(1.,.6,under);
  vec3 L=ambient(N)*skySh(vW,N)*shade*mix(mix(.55+.75*h,1.,pud),1.,uSnow)+torch(vW,N);
  vec3 col=alb*L;
  float NoV=max(dot(N,-V),0.);
  float rough=mix(.55,.03,pud);
  float F=.035+.965*pow(1.-NoV,5.);
  F*=mix(mix(.10,.62,k)*(1.-ms*.8),1.,pud)*uWet*(1.-uSnow*.9)*(1.-uSand*.85*step(.75*uSea,vW.y));
  vec3 R=reflect(V,N);R.y=abs(R.y);
  col+=env(R,rough)*F*mix(shade,1.,.5);
  col+=uTorch*pow(NoV,40.)*pud*.25;
  if(uLava>.01){float cr=texture2D(uNoise,p*.050+(n1.rg-.5)*.055).a,cf=texture2D(uNoise,p*.17+n1.gb*.03).a;float hot=smoothstep(.115,.0,cr)+.35*smoothstep(.05,.0,cf);hot*=smoothstep(.75,.30,path)*(.55+.6*texture2D(uNoise,p*.03+uTime*.006).r)*(.9+.1*sin(uTime*.8+p.x));col=mix(col,vec3(0.),min(1.,hot));col+=uLava*(vec3(2.6,.42,.035)*hot+vec3(1.6,1.0,.25)*pow(min(hot,1.2),4.)+vec3(.30,.040,.004)*smoothstep(.34,.0,cr)*smoothstep(.75,.3,path));}
  gl_FragColor=vec4(applyFog(col,vW),1.);
}`;

// ---------- rocks, logs ----------
GLSL.rockV=GLSL.common+`
varying vec3 vW,vN,vO,vI,vS;
void main(){
  mat4 im=modelMatrix*instanceMatrix;vec4 w=im*vec4(position,1.);vW=w.xyz;
  vec3 s=vec3(dot(im[0].xyz,im[0].xyz),dot(im[1].xyz,im[1].xyz),dot(im[2].xyz,im[2].xyz));
  vN=normalize(mat3(im)*(normal/s));vS=sqrt(s);
  vO=position*vS;vI=instanceColor;gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.rockF=GLSL.common+`
uniform sampler2D uNrm;uniform vec4 uRockC;
varying vec3 vW,vN,vO,vI,vS;
void main(){
  vec3 V=normalize(vW-uCam);vec3 N0=normalize(vN);
  vec3 bw=pow(abs(N0),vec3(4.));bw/=bw.x+bw.y+bw.z;
  float sc=.55;vec3 q=vO*sc+vI.y*7.;
  vec2 a=texture2D(uNrm,q.zy).ba*2.-1.,b=texture2D(uNrm,q.xz).ba*2.-1.,c=texture2D(uNrm,q.xy).ba*2.-1.;
  vec3 bump=vec3(0.,a.y,a.x)*bw.x+vec3(b.x,0.,b.y)*bw.y+vec3(c.x,c.y,0.)*bw.z;
  vec4 n=texture2D(uNoise,q.zy*.7)*bw.x+texture2D(uNoise,q.xz*.7)*bw.y+texture2D(uNoise,q.xy*.7)*bw.z;
  vec4 m=texture2D(uNoise,vW.zy*.9)*bw.x+texture2D(uNoise,vW.xz*.9)*bw.y+texture2D(uNoise,vW.xy*.9)*bw.z;
  vec3 N=normalize(N0+bump*.75);
  float moss=smoothstep(.42,.72,vI.z*1.05-.35+N0.y*.30+(n.r-.5)*.9+(m.g-.5)*.35);
  vec3 alb=mix(vec3(.035,.030,.027),vec3(.135,.110,.092),n.g*n.g*1.3);
  alb=mix(alb,vec3(.16,.075,.042),smoothstep(.55,.85,n.r)*.45*vI.y);
  alb*=mix(1.,.7,uWet);
  {vec4 gn=texture2D(uNoise,q.zy*4.1)*bw.x+texture2D(uNoise,q.xz*4.1)*bw.y+texture2D(uNoise,q.xy*4.1)*bw.z;n.g=n.g*.55+gn.g*.45;n.b=n.b*.4+gn.b*.6;}
  alb=mix(alb,uRockC.rgb*(.45+1.0*n.g)*(.75+.5*m.r)*mix(1.,.72,uWet),uRockC.a);
  alb=mix(alb,vec3(.50,.52,.44),uRockC.a*smoothstep(.62,.72,m.g*.5+n.b*.5)*.5);
  vec3 mc=mix(vec3(.030,.060,.008),vec3(.125,.195,.022),m.b*.75+n.b*.45);
  alb=mix(alb,mc,moss);
  N=normalize(mix(N,normalize(N0+(m.xyz-.5)*1.1+bump*.35),moss));
  float sn=snowOn(N,vW);alb=mix(alb,vec3(.78,.83,.90),sn);moss=max(moss,sn);
  float ground=smoothstep(-.45,.25,vO.y/max(vS.y,.01));
  vec3 L=ambient(N)*skySh(vW,N)*vI.x*mix(.38,1.,ground)+torch(vW,N);
  vec3 col=alb*L*(1.+moss*.25);
  float NoV=max(dot(N,-V),0.);
  float F=(.05+.95*pow(1.-NoV,5.))*(1.-moss*.9)*uWet;
  vec3 R=reflect(V,N);
  float film=smoothstep(.35,.7,n.b);
  col+=env(R,.14+.3*film)*F*vI.x*step(-.2,R.y);
  // rainwater sheeting over upward faces catches the sky as hard white patches
  float sheet=smoothstep(.55,1.05,N0.y+(n.g-.5)*.9)*smoothstep(.35,.62,n.b*.6+m.r*.45)*(1.-moss)*uWet;
  vec2 rp=ripples(vW.xz*8.,uRain);
  vec3 Rs=reflect(V,normalize(N0+bump*.45+vec3(rp.x,0.,rp.y)*.18));
  col+=env(Rs,.03)*sheet*(.05+.95*pow(1.-max(dot(N0,-V),0.),3.5))*.80*vI.x;
  gl_FragColor=vec4(applyFog(col,vW),1.);
}`;

// ---------- foliage and bark ----------
GLSL.leafV=GLSL.common+`
attribute vec4 aC;varying vec3 vW,vN,vI;varying vec2 vUv;varying vec4 vC;varying vec3 vO;
uniform float uWind;
void main(){
  mat4 im=modelMatrix*instanceMatrix;vec4 w=im*vec4(position,1.);
  float ph=dot(w.xz,vec2(.7,.9));
  float s=aC.y;
  float gust=.5+.5*sin(uTime*.23+w.x*.05+w.z*.03);
  w.x+=s*uWind*(sin(uTime*.9+ph)*.05*(.4+gust)+sin(uTime*7.3+ph*5.)*.010*uRain);
  w.y+=s*(sin(uTime*8.7+ph*9.+uv.x*4.)*.013*uRain);
  w.z+=s*uWind*sin(uTime*.7+ph*1.3)*.045*(.4+gust);
  vW=w.xyz;vN=mat3(im)*normal;vI=instanceColor;vUv=uv;vC=aC;vO=position;
  gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.leafF=GLSL.common+`
uniform sampler2D uAtlas,uNrm;
varying vec3 vW,vN,vI;varying vec2 vUv;varying vec4 vC;varying vec3 vO;
uniform float uAlien;
void main(){vec3 alien=vec3(0.);
  vec4 t=texture2D(uAtlas,vUv);
  vec2 dx=dFdx(vUv)*2048.,dy=dFdy(vUv)*2048.;
  float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));
  vec3 r=vW-uCam;float dist=length(r);vec3 V=r/dist;
  vec3 N=normalize(vN);
  float a=1.;vec3 alb;float gloss,trans;
  if(vC.z>.5){
    vec2 q=vec2(vUv.x*2.,vUv.y);
    vec4 n=texture2D(uNoise,q*vec2(.5,.16)),m=texture2D(uNoise,vW.xz*.3+vW.y*.21);
    vec2 b=texture2D(uNrm,q*vec2(1.,.35)).ba*2.-1.;
    vec3 T=normalize(cross(vec3(0.,1.,0.),N)+vec3(.001));
    N=normalize(N+T*b.x*.8+vec3(0.,b.y*.35,0.));
    alb=mix(vec3(.020,.016,.013),vec3(.080,.062,.046),n.g);
    float ms=smoothstep(.42,.68,m.r*.7+m.g*.35+vC.w*.25-.05);
    alb=mix(alb,vec3(.045,.082,.014)*(.5+n.b),ms);
    gloss=.35*(1.-ms);trans=0.;
    if(vI.y>2.2&&vI.y<2.52&&abs(vC.w-.35)<.02){float mk=texture2D(uNoise,vec2(vUv.x*.35,vUv.y*2.3)).g*.6+texture2D(uNoise,vec2(vUv.x*1.1,vUv.y*7.)).b*.4;alb=mix(vec3(.60,.58,.54)*(.75+.35*n.r),vec3(.045,.040,.038),smoothstep(.60,.70,mk));gloss=.15;}
    if((vI.y>8.99&&vI.y<10.)||(vI.y>14.99&&vI.y<16.)){float pk=texture2D(uNoise,vec2(vUv.x*.6,vUv.y*.22)).r;alb=mix(vec3(.42,.39,.34),vec3(.62,.60,.55),n.g)*(.75+.35*n.r);alb=mix(alb,vec3(.30,.17,.10),smoothstep(.55,.72,pk)*.75);gloss=.2;}
    if(vI.y>9.99&&vI.y<11.){float ck=texture2D(uNoise,vec2(vUv.x*1.4,vUv.y*1.1)).a;alb=vec3(.010,.009,.009)+vec3(.045,.042,.040)*smoothstep(.02,.22,ck)*n.g;gloss=.35;}
    if(vI.y>6.99&&vI.y<7.99){alb=mix(vec3(.050,.095,.040),vec3(.13,.18,.075),n.g)*(.7+.5*n.r);gloss=.3;}
    if(vI.y>5.5&&vI.y<6.99&&vC.w>.95){float nd=fract(vUv.y/.34);alb=mix(vec3(.075,.150,.035),vec3(.19,.22,.055),fract(vI.y*7.)*.7+n.g*.3)*(.8+.3*n.r);alb=mix(alb,vec3(.26,.27,.18),smoothstep(.06,.0,abs(nd-.05)));alb*=1.-.5*smoothstep(.03,.0,abs(nd-.0));gloss=.8;}
  }else{
    bool tw=vUv.y>.5&&vUv.y<.625&&vUv.x>.5;
    a=t.a*(1.+lod*(tw?.10:.28));
    a*=smoothstep(.28,.75,dist);
#ifdef A2C
    a=tw?mix(clamp((a-.42)/max(fwidth(a),.0001)+.5,0.,1.),smoothstep(.04,.75,a),smoothstep(.8,2.2,lod)):clamp((a-.42)/max(fwidth(a),.0001)+.5,0.,1.);if(a<.03)discard;
#else
    if(a<(tw?.15+.6*hash1(floor(gl_FragCoord.xy)):.42))discard;
#endif
    vec3 tint=mix(vec3(.80,.98,.92),vec3(1.22,1.10,.72),fract(vI.y+vC.w*.35));tint=mix(tint,vec3(1.02,1.02,1.04),uSnow);
    alb=t.rgb*tint;if(vI.y>1.5&&vI.y<5.5){float hh=fract(vI.y)+(vC.w-.5)*.22;float lu=dot(t.rgb,vec3(.3,.6,.1));
      vec3 ac=mix(vec3(.26,.32,.045),vec3(.78,.50,.05),smoothstep(.08,.38,hh));ac=mix(ac,vec3(.70,.24,.04),smoothstep(.46,.70,hh));ac=mix(ac,vec3(.45,.06,.035),smoothstep(.76,.96,hh));alb=ac*(.25+lu*4.);if(vI.y>3.5)alb=mix(vec3(.46,.15,.23),vec3(.80,.50,.58),clamp(lu*2.4+hh*.35-.25,0.,1.));}
    if(vI.y>7.99&&vI.y<9.){float fh=vI.y-8.,lu=dot(t.rgb,vec3(.3,.6,.1));if(t.r>t.g*1.1){vec3 pc=fh<.1?vec3(.72,.045,.035):fh<.3?vec3(.85,.28,.42):fh<.5?vec3(.92,.62,.04):fh<.7?vec3(.90,.88,.84):fh<.9?vec3(.30,.05,.34):vec3(.90,.26,.03);alb=pc*(.35+lu*2.6);}else alb=t.rgb;}
    if(vI.y>10.99&&vI.y<16.){float lu=dot(t.rgb,vec3(.3,.6,.1)),fh=fract(vI.y);
      if(vI.y<12.)alb=mix(vec3(.23,.12,.50),vec3(.74,.58,.93),clamp(lu*3.4+fh*.3-.1,0.,1.));
      else if(vI.y<13.){if(!(t.g>t.r*1.06&&t.g>t.b*1.2))alb=mix(vec3(.42,.006,.005),vec3(.74,.030,.012),clamp(lu*1.3+fh*.3-.2,0.,1.));}
      else if(vI.y<14.){if(t.b>t.g*1.02)alb=vec3(.70,.52,.020)*(.30+lu*3.4);}
      else if(vI.y<15.){if(t.b>t.g*1.02)alb=mix(vec3(.62,.09,.34),vec3(.80,.30,.55),clamp(lu*3.0,0.,1.))*(.45+lu*1.9);}
      else alb=mix(vec3(.11,.14,.085),vec3(.36,.41,.31),clamp(lu*3.2,0.,1.))*(.8+.4*fh);}
    if(vI.y>15.99&&vI.y<20.){float lu=dot(t.rgb,vec3(.3,.6,.1)),fh=fract(vI.y); // growth from somewhere else: teal, violet, silver, crimson
      vec3 A=vI.y<17.?vec3(.006,.10,.11):vI.y<18.?vec3(.13,.030,.22):vI.y<19.?vec3(.22,.27,.33):vec3(.24,.020,.045),B=vI.y<17.?vec3(.10,.72,.60):vI.y<18.?vec3(.72,.24,.84):vI.y<19.?vec3(.74,.84,.94):vec3(.88,.20,.16);
      alb=mix(A,B,clamp(lu*3.2+fh*.35-.15,0.,1.));alien=alb;}
    alb=mix(vec3(dot(alb,vec3(.3,.6,.1))),alb,vI.y>7.99&&vI.y<15.||vI.y>15.99?.97:.80)*.86;gloss=vI.z;trans=.45;
    if(dot(N,V)>0.)N=mix(N,-N,.35);
    N=normalize(N);
  }
  float lit=vC.x*vI.x;lit*=mix(1.,.55+.9*texture2D(uNoise,vW.xz*.23+vW.y*.17).r,(1.-vC.z)*(1.-uSnow*.7));
  vec3 L=ambient(N)*skySh(vW,N)*lit;
  L+=uSky*vec3(.75,1.,.35)*trans*max(0.,V.y*.7+.25)*lit;
  L+=torch(vW,N);
  if(uSunC.x>.001)L+=uSunC*dapple(vW)*sunSh(vW,uSunD)*trans*vC.x*(.35+1.5*pow(max(dot(V,uSunD),0.),3.))*vec3(.95,1.,.38);
  if(vC.z>.5)alb=mix(alb,vec3(.78,.83,.90),snowOn(N,vW)*.95);
  vec3 col=alb*L;
  float lum=dot(t.rgb,vec3(.3,.6,.1));
  vec3 Ng=normalize(N+(vec3(t.g,t.r,t.b)*3.-.6)*.35);
  float F=.03+.6*pow(1.-abs(dot(Ng,V)),5.);
  col+=env(reflect(V,Ng),.35)*F*gloss*lit*max(uWet,.35)*.55*(1.-uSnow*.8);
  col+=alien*uAlien*(.35+.65*smoothstep(.30,.75,texture2D(uNoise,vW.xz*.05+vW.y*.09+uTime*.012).g));
  gl_FragColor=vec4(applyFog(col,vW),a);
}`;

// ---------- river ----------
GLSL.riverV=GLSL.common+`uniform float uStill;
attribute vec4 aR;varying vec4 vR;varying vec3 vW;
void main(){vec4 w=modelMatrix*vec4(position,1.);
  vec2 f=vec2(aR.x,aR.y+uTime*2.1);
  float a=texture2D(uNoise,f*vec2(.06,.035)).r-.5;
  w.y+=(1.-uStill)*a*.26*smoothstep(.0,.5,aR.z)*(.6+aR.w);
  vR=aR;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.riverF=GLSL.common+`
uniform sampler2D uNrm;uniform vec3 uDeep,uMud;uniform float uStill,uMurk,uGlowSea;
varying vec4 vR;varying vec3 vW; // lateral metres, trail metres, depth, foam
void main(){
  vec3 V=normalize(vW-uCam);float dist=length(vW-uCam);
  float T=uTime*(1.-uStill*.93);vec2 f=uSea>.5?vec2(vW.x*.55,-vW.z*.55):uStill>.5?vec2(vW.x,-vW.z):vR.xy;
  float wob=(texture2D(uNoise,vec2(f.x*.05,(f.y+T*.7)*.03)).g-.5)*2.4;
  vec2 p1=vec2(f.x+wob,f.y+T*2.0),p2=vec2(f.x-wob*.6,f.y+T*3.1);
  vec2 n1=texture2D(uNrm,p1*vec2(.20,.085)).rg*2.-1.;
  vec2 n2=texture2D(uNrm,p2*vec2(.47,.21)+.4).rg*2.-1.;
  vec2 n3=texture2D(uNrm,p1*vec2(1.1,.6)+.1).rg*2.-1.;
  float still=smoothstep(.02,.45,vR.z);
  float chop=mix(.25,1.,still)*(.55+vR.w*.8);
  vec2 n=(n1*.9+n2*.6+n3*.30)*chop*mix(1.,.16,uStill);
  n+=ripples(vW.xz*3.6,uRain)*.30*smoothstep(16.,4.,dist);
  vec3 N=normalize(vec3(n.x*.42,1.,n.y*.42));
  N=normalize(mix(N,vec3(0.,1.,0.),smoothstep(10.,70.,dist)*.6));
  float reach=texture2D(uNoise,vec2(.31,f.y*.0045)).r;
  vec3 mud=uMud,deep=uDeep;
  float murk=uMurk*smoothstep(.45,.75,reach+(texture2D(uNoise,p1*vec2(.03,.008)).r-.5)*.5);
  vec3 body=mix(mix(deep,mud*.9,murk),mud,smoothstep(.55,.08,vR.z)*.85);
  body*=.75+.7*smoothstep(-.6,.7,n1.x+n2.y*.6);
  vec3 col=body*(ambient(vec3(0.,1.,0.))*.95+torch(vW,N));
  float NoV=max(dot(N,-V),0.02);
  float F=.02+.98*pow(1.-NoV,5.);
  vec3 R=reflect(V,N);R.y=abs(R.y)+.02;
  vec3 rc=env(normalize(R),.18);
  if(uReflOn>.5&&uStill>.5)rc=mirror(vW,vec2(N.x,N.z)*.16*(1.-exp(-dist*.2)),.25);
  col=mix(col,rc,mix(F*.85,uReflOn>.5?clamp(F*1.1+.42,0.,.96):clamp(F*.80+.07,0.,.8),uStill));
  // broken water: streaks drawn out along the current, thick below rocks
  float s1=texture2D(uNoise,p1*vec2(.16,.030)).r,s2=texture2D(uNoise,p2*vec2(.52,.11)).g,s3=texture2D(uNoise,p2*vec2(1.5,.55)).b;
  float ft=s1*.50+s2*.36+s3*.24;
  float th=.80-vR.w*.33;
  float foam=(1.-uStill)*smoothstep(th,th+.13,ft)*smoothstep(.0,.12,vR.z);
  float lace=smoothstep(.25,.75,s3+s2*.3);
  foam*=mix(.45,1.,lace);
  float shore=smoothstep(.16,.03,vR.z)*smoothstep(.42,.6,s2*.6+s3*.5)*.55*(1.-uStill*.8);
  foam=max(foam,shore);
  col=mix(col,(ambient(vec3(0.,1.,0.))+torch(vW,N))*vec3(.72,.76,.74),foam*.85);
  float al=smoothstep(.0,.30,vR.z)*.90+foam;
  al=max(al,F*smoothstep(.0,.05,vR.z));
  if(uSea>.5){ // swell, breakers rolling in, and the wash sliding up the beach
    vec2 q=vW.xz;float t1=uTime;vec2 s1n=texture2D(uNrm,q*.035+vec2(-t1*.010,t1*.006)).rg*2.-1.,s2n=texture2D(uNrm,q*.13+vec2(t1*.022,-t1*.015)).rg*2.-1.,s3n=texture2D(uNrm,q*.45+vec2(-t1*.05,t1*.03)).rg*2.-1.;
    float fdd=smoothstep(20.,240.,dist);vec3 Ns=normalize(vec3((s1n.x*.34+s2n.x*.30+s3n.x*.22)*(1.-fdd*.75),1.,(s1n.y*.34+s2n.y*.30+s3n.y*.22)*(1.-fdd*.75)));
    float dep=vR.z;vec3 bd=mix(uMud,uDeep*2.2,smoothstep(.10,1.1,dep));bd=mix(bd,uDeep,smoothstep(1.0,5.5,dep));
    float Fs=.02+.98*pow(1.-max(dot(Ns,-V),.02),5.);vec3 Rs=reflect(V,Ns);Rs.y=abs(Rs.y)+.02;col=bd*(ambient(vec3(0.,1.,0.))+torch(vW,Ns)*.7);col=mix(col,mix(uFogHi,uBlue,uBlue.z*.6*smoothstep(.0,.6,Rs.y)),Fs*.9);col+=uSunC*pow(max(dot(Rs,uSunD),0.),180.)*3.;
    float ph=vR.x*.23+texture2D(uNoise,vec2(vW.z*.012,.3)).r*5.+t1*.42;float cr=fract(ph);float lac=texture2D(uNoise,q*.55+vec2(t1*.03,0.)).g*.55+texture2D(uNoise,q*1.9).b*.45;
    float brk=smoothstep(.0,.10,cr)*smoothstep(.55,.10,cr)*smoothstep(2.6,.8,dep)*smoothstep(.02,.15,dep);float fm=brk*smoothstep(.62-.45*smoothstep(.40,.06,cr),.80,lac);
    float wash=smoothstep(.55,.05,dep)*smoothstep(.42,.70,lac+.18*sin(t1*.5+vW.z*.05));fm=max(fm,wash*.85);fm=max(fm,smoothstep(.80,.90,lac)*.35*smoothstep(1.,4.,dep)*uMurk);
    col=mix(col,(ambient(vec3(0.,1.,0.))+torch(vW,vec3(0.,1.,0.))*.6)*vec3(.80,.84,.85),clamp(fm,0.,1.)*.92);col+=uGlowSea*(vec3(.02,.75,1.)*fm*1.5+vec3(.01,.20,.30)*smoothstep(1.6,.2,dep)*lac);al=max(smoothstep(.0,.55,dep)*.95,fm);}
  gl_FragColor=vec4(applyFog(col,vW),clamp(al,0.,1.));
}`;

// ---------- backdrop: ghosted trunks in the fog ----------
GLSL.domeV=`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`;
GLSL.domeF=GLSL.common+`uniform float uCloud,uLine,uStars;varying vec3 vD;void main(){
  vec3 V=normalize(vD);vec3 c=fogColor(V);
  float az=atan(V.x,-V.z);
  float e=V.y;
  float t=texture2D(uNoise,vec2(az*1.27,.13+e*.05)).g,t2=texture2D(uNoise,vec2(az*.6+.4,e*.55)).r;
  float trees=smoothstep(.45,.7,t*.6+t2*.5)*smoothstep(.75,.1,e);
  c*=1.-.16*trees;
  float leaf=texture2D(uNoise,vec2(az*.8,e*1.3)).r*.6+texture2D(uNoise,vec2(az*2.9,e*4.)).g*.4;
  c=mix(c,uSky*.98,smoothstep(.25,.9,e)*.55);
  c=mix(c,uFogLo*.55,smoothstep(.50,.66,leaf)*smoothstep(.35,.8,e)*.5);
  if(uOpen>.01){ // open sky: broken cloud, and ridgelines or a far treeline where the place has them
    c=fogColor(V);float cl=texture2D(uNoise,vec2(az*.3+uTime*.0012,e*.9)).r;
    vec2 cp=V.xz/(e+.16);float cc=texture2D(uNoise,cp*.045+uTime*.0008).r*.6+texture2D(uNoise,cp*.15+uTime*.0011).g*.4;
    c=mix(c,uSky,smoothstep(.05,.6,e)*.7);c*=mix(.93+.12*cl,.70+.60*smoothstep(.25,.75,cc),uCloud*smoothstep(.02,.25,e));
    c=mix(c,uBlue,min(1.,uBlue.z*1.5)*smoothstep(.28,.62,cc*.6+e*.55)*smoothstep(-.02,.22,e));
    float hide=smoothstep(.75,.3,cl+uFog*9.);
    float r1=.10+.16*texture2D(uNoise,vec2(az*.16+.2,.3)).r+.02*texture2D(uNoise,vec2(az*1.3,.6)).g,r2=.03+.13*texture2D(uNoise,vec2(az*.32+.6,.8)).r+.03*texture2D(uNoise,vec2(az*2.1,.1)).g;
    c=mix(c,mix(uFogLo,uFogHi,.62)*vec3(.92,1.,1.03),smoothstep(r1+.012,r1-.012,e)*.42*hide*uRidge);
    c=mix(c,mix(uFogLo,uFogHi,.38)*vec3(.92,1.,.98),smoothstep(r2+.01,r2-.01,e)*.5*uRidge);
    float tl=.05+.05*texture2D(uNoise,vec2(az*.9,.4)).r+.045*texture2D(uNoise,vec2(az*7.3,.7)).b;
    c=mix(c,uFogLo*.55,smoothstep(tl+.012,tl-.012,e)*uLine);
    c+=lampHalo(V,60.);}
  if(uAurora>.01&&e>.01){ // folded curtains: a hard lower hem, rays fading upward, drifting along their length
    vec3 au=vec3(0.);for(int i=0;i<4;i++){float fi=float(i);float a1=az*(.24+.05*fi)+fi*.37;
      float hem=.10+.115*fi+.26*(texture2D(uNoise,vec2(a1+uTime*.0011,fi*.21+uTime*.0006)).r-.5)+.05*sin(az*(3.+fi)+uTime*.05+fi*2.);float up=e-hem;
      float live=smoothstep(.32,.72,texture2D(uNoise,vec2(az*.21+fi*.29-uTime*.0016,.4+uTime*.0009)).g);
      float ray=.35+1.0*texture2D(uNoise,vec2(az*2.6+fi*.5+uTime*.002,.2+up*.10)).b*texture2D(uNoise,vec2(az*8.+fi,.7)).g*1.6;
      float cur=smoothstep(-.012,.022,up)*exp(-max(up,0.)*(5.6-.6*fi))*ray*live;
      au+=cur*mix(vec3(.07,.95,.42),vec3(.50,.13,.55),smoothstep(.10,.42,up))*(1.-.16*fi);}
    c+=au*uAurora*.62;}
  if(uStars>.01&&(e>-.05||uFarK<.0001)){ // Milky Way, stars and the odd meteor
    vec3 bn=normalize(vec3(.62,.30,-.18));float bd=dot(V,bn);float band=exp(-bd*bd*14.);
    vec3 bt=normalize(cross(bn,vec3(0.,1.,0.))),bu=cross(bn,bt);float ta=dot(V,bt),ua=dot(V,bu),w=smoothstep(.35,.65,ta*ta);vec2 g=vec2(ta,bd),k=vec2(ua+.31,bd);
    #define MW(S,O,C) mix(texture2D(uNoise,g*S+O).C,texture2D(uNoise,k*S+O).C,w)
    float n1=MW(vec2(.42,.6),.1,r),n2=MW(vec2(1.2,1.7),.4,g),n3=MW(vec2(3.3,4.2),.0,b),n4=MW(vec2(9.,11.),.2,r);
    float wide=exp(-bd*bd*20.),core=exp(-bd*bd*85.),lane=smoothstep(.42,.66,n2*.55+n3*.45)*exp(-(bd+.035)*(bd+.035)*70.);
    vec3 neb=(vec3(.055,.090,.200)*wide*(.45+1.1*n1)+vec3(.40,.34,.36)*core*(.35+1.1*n2)*(.6+.8*n3))*(1.-.80*lane)*(.72+.56*n4)*1.5;
    float up=smoothstep(.0,.30,e);neb+=vec3(.010,.050,.090)*smoothstep(.55,.02,e);
    vec3 st=vec3(0.);for(int i=0;i<3;i++){float S=i==0?46.:i==1?90.:170.;vec3 q=V*S;vec3 cl=floor(q);vec2 id=vec2(cl.x+cl.z*57.,cl.y+cl.z*13.);float h=hash1(id);
      if(h>(i==0?.94:i==1?.90:.80-.25*band)){vec3 o=vec3(hash1(id+3.),hash1(id+7.),hash1(id+11.))*.6+.2;float dd=length(q-cl-o);float tw=.7+.3*sin(uTime*(1.5+h*3.)+h*90.);
        st+=mix(vec3(.65,.78,1.),vec3(1.,.80,.62),step(.75,fract(h*57.)))*smoothstep(i==0?.13:.17,.0,dd)*tw*(i==0?2.6:i==1?1.2:.55);}}
    float mt=uTime/6.5,mk=floor(mt),mf=fract(mt)*6.5;vec3 ma=normalize(vec3(hash1(vec2(mk,1.))*1.6-.8,.35+.4*hash1(vec2(mk,2.)),-1.)),mv=normalize(vec3(hash1(vec2(mk,5.))-.5,-.45,0.));vec3 mp=ma+mv*mf*.75;vec3 rl=V/max(.05,dot(V,ma))-mp;float al=dot(rl,-mv),ac=length(rl+mv*al);
    float met=smoothstep(.0035,.0,ac)*smoothstep(.0,.01,al)*smoothstep(.16,.0,al)*smoothstep(.75,.35,mf)*step(mf,.8);
    c+=(neb*.26+st*up+vec3(.8,.9,1.)*met*2.)*uStars*mix(1.,.15,smoothstep(.2,.8,uRain));}
  if(uLow>-50.&&e<.02){float h=max(uCam.y-uLow,3.);vec2 q=V.xz/max(-e,.012)*h+uCam.xz;float n1=texture2D(uNoise,q*.0045+uTime*.0006).r,n2=texture2D(uNoise,q*.019+uTime*.0009).g,n3=texture2D(uNoise,q*.07).b;float t=n1*.38+n2*.44+n3*.18;vec3 cs=mix(mix(uFogLo,uFogHi,.25)*vec3(.62,.70,.82),uSky*.95,smoothstep(.40,.62,t))+uSunC*.14*smoothstep(.48,.70,t);c=mix(c,mix(cs,uFogHi*.92,smoothstep(-.055,-.002,e)*.8),smoothstep(.02,-.015,e));}
  float sd=max(dot(V,uSunD),0.);float at=smoothstep(.002,.03,uFogHi.z);c+=uSunC*(pow(sd,900.)*9.+(pow(sd,60.)*.55+pow(sd,8.)*.10)*at);
  gl_FragColor=vec4(c,1.);}`;

// ---------- rain ----------
GLSL.rainV=GLSL.common+`
attribute vec4 aS;varying vec2 vQ;varying float vA;uniform vec3 uVel;uniform float uAspect;
void main(){
  float big=step(.72,aS.w);
  vec3 box=mix(vec3(9.,8.,9.),vec3(34.,18.,34.),big);
  float sp=mix(7.5,10.,fract(aS.w*7.));
  vec3 dir=vec3(.55+sin(uTime*.2)*.35,-sp,.3);
  vec3 p=aS.xyz*box+dir*uTime;
  vec3 rel=mod(p-uCam+box*.5,box)-box*.5;
  vec3 a=uCam+rel;
  vec3 b=a-(dir-uVel*.6)*mix(.024,.036,big);
  vec4 ca=projectionMatrix*viewMatrix*vec4(a,1.),cb=projectionMatrix*viewMatrix*vec4(b,1.);
  vec4 c=mix(ca,cb,position.y);
  vec2 d=(cb.xy/max(cb.w,.05)-ca.xy/max(ca.w,.05))*vec2(uAspect,1.);
  d=normalize(d+vec2(0.,1e-5));
  float w=mix(.0016,.0042,big);
  c.xy+=vec2(-d.y/uAspect,d.x)*position.x*max(w*1.6,c.w*.0021);
  vQ=vec2(position.x,position.y);
  float dist=length(rel);
  vA=smoothstep(.35,1.4,dist)*smoothstep(box.x*.5,box.x*.25,dist);
  vA*=step(.05,ca.w)*step(.05,cb.w)*(1.-uUmb*step(length(rel.xz-uFwd.xz*.12),.72)*step(rel.y,.45));
  vA*=mix(.30,.26,big);
  vA*=min(1.,w*1.6/(c.w*.0021));
  gl_Position=c;}`;
GLSL.rainF=GLSL.common+`varying vec2 vQ;varying float vA;
void main(){float a=max(0.,1.-vQ.x*vQ.x)*smoothstep(0.,.25,vQ.y)*smoothstep(1.,.5,vQ.y)*vA;
  gl_FragColor=vec4(mix(uFogHi,uSky,.65)*1.15+uTorch*vec3(.55,.52,.46),a);}`;
GLSL.splashV=GLSL.common+`
attribute vec4 aP;varying vec2 vQ;varying float vT;
void main(){float t=(uTime-aP.w)/.26;vT=t;
  vec3 r=normalize(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]));
  float s=.035+.03*fract(aP.x*17.3);
  vec3 w=aP.xyz+r*position.x*s+vec3(0.,1.,0.)*(position.y*1.1)*s;
  if(t<0.||t>1.)w=vec3(0.,-99.,0.);
  vQ=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
GLSL.splashF=GLSL.common+`varying vec2 vQ;varying float vT;
void main(){
  float a=0.;
  for(int i=0;i<5;i++){float f=float(i)/4.*2.-1.;
    vec2 p=vec2(f*vT*.95,.08+(1.7-abs(f)*.6)*vT-1.75*vT*vT);
    a+=smoothstep(.15,.03,length(vQ-p));}
  a+=smoothstep(.16,.02,abs(length(vec2(vQ.x,(vQ.y-.04)*4.))-vT*.85))*(1.-vT)*.6;
  gl_FragColor=vec4(mix(uFogHi,uSky,.6)*1.1+uTorch*.4,min(a,1.)*(1.-vT)*.6);}`;

// ---------- screen passes ----------
GLSL.aoF=`precision highp float;varying vec2 vUv;uniform sampler2D tDepth;uniform mat4 uPI;uniform vec2 uRes;uniform float uScale;
vec3 P(vec2 u){float d=texture2D(tDepth,u).r;vec4 q=uPI*vec4(vec3(u,d)*2.-1.,1.);return q.xyz/q.w;}
void main(){
  vec3 p=P(vUv);if(p.z<-45.){gl_FragColor=vec4(1.);return;}
  vec2 e=1./uRes;
  vec3 r=P(vUv+vec2(e.x,0.)),l=P(vUv-vec2(e.x,0.)),u=P(vUv+vec2(0.,e.y)),d=P(vUv-vec2(0.,e.y));
  vec3 dx=abs(r.z-p.z)<abs(l.z-p.z)?r-p:p-l,dy=abs(u.z-p.z)<abs(d.z-p.z)?u-p:p-d;
  vec3 n=normalize(cross(dx,dy));
  float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
  float R=.55,o=0.;float rad=min(R*uScale/-p.z,.16);
  for(int i=0;i<10;i++){float k=(float(i)+.5)/10.;float t=a+float(i)*2.39996;
    vec2 s=vec2(cos(t),sin(t)*uRes.x/uRes.y)*rad*sqrt(k);
    vec3 v=P(vUv+s)-p;float vv=dot(v,v);
    o+=max(0.,dot(v,n)-.02-.004*-p.z)/(vv+.03)*max(0.,1.-vv/(R*R*2.));}
  gl_FragColor=vec4(vec3(pow(clamp(1.-o*.072,0.,1.),1.25)),1.);}`;
GLSL.brightF=`precision highp float;varying vec2 vUv;uniform sampler2D tA;uniform vec2 uRes;
void main(){vec3 c=vec3(0.);for(int y=0;y<2;y++)for(int x=0;x<2;x++){vec3 s=min(texture2D(tA,vUv+(vec2(x,y)*2.-1.)/uRes).rgb,vec3(3.));c+=s;}
  gl_FragColor=vec4(c*.25,1.);}`;
GLSL.blurF=`precision highp float;varying vec2 vUv;uniform sampler2D tA;uniform vec2 uDir;
void main(){vec3 c=texture2D(tA,vUv).rgb*.227;
  c+=(texture2D(tA,vUv+uDir*1.385).rgb+texture2D(tA,vUv-uDir*1.385).rgb)*.316;
  c+=(texture2D(tA,vUv+uDir*3.231).rgb+texture2D(tA,vUv-uDir*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`;
GLSL.finalF=`precision highp float;varying vec2 vUv;
uniform sampler2D tA,tAO,tB,tDepth,tR;uniform float uRay;uniform mat4 uPI;uniform vec2 uRes;uniform float uTime,uLens,uAO,uExp,uSpeed,uTorch,uSat,uSharp;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 drops(vec2 uv,float S,float rate,float dens){
  vec2 a=vec2(uRes.x/uRes.y,1.);vec2 p=uv*a*S;p.x+=.37*S;vec2 c=floor(p),f=fract(p)-.5;
  float h=h1(c),t=uTime*rate+h*13.,k=floor(t),ph=fract(t);
  float on=step(h1(c+k*1.7),dens);
  vec2 o=vec2(h1(c+k+.3),h1(c+k+.7))-.5;o*=.5;o.y-=ph*ph*.12;
  vec2 d=f-o;d.y*=.85;float r=(.06+.15*h1(c+k*2.3))*smoothstep(0.,.03,ph)*smoothstep(1.,.55,ph)*on;
  float m=smoothstep(r,r*.72,length(d))*step(.004,r);
  return vec3(d/max(r,.001)*m,m);}
vec3 slide(vec2 uv,float dens){
  vec2 a=vec2(uRes.x/uRes.y,1.);vec2 p=uv*a*vec2(7.,1.3);float col=floor(p.x);float h=h1(vec2(col,3.));
  float t=uTime*(.10+.07*h)+h*7.;float k=floor(t),ph=fract(t);
  float on=step(h1(vec2(col,k)),dens*.45);
  float y=1.15-ph*1.5-.03*sin(ph*40.+h*9.);float x=.5+.22*sin(uv.y*17.+h*20.)*.6;
  vec2 d=vec2((fract(p.x)-x)/7.,uv.y-y);d.y*=.75;
  float m=smoothstep(.016,.011,length(d))*on;
  float tr=smoothstep(.006,.002,abs(d.x))*smoothstep(0.,.02,uv.y-y)*smoothstep(.35,.0,uv.y-y)*on*.35;
  return vec3(d/.016*m+vec2(d.x/.006*tr,0.),max(m,tr));}
void main(){
  vec2 uv=vUv;vec3 L=vec3(0.);
  if(uLens>.01){L=drops(uv,9.,.16,uLens*.55);vec3 b=drops(uv+.31,20.,.3,uLens*.5);L=b.z>L.z?b:L;vec3 s=slide(uv,uLens);L=s.z>L.z?s:L;}
  uv=clamp(uv-L.xy*vec2(uRes.y/uRes.x,1.)*.075,vec2(.002),vec2(.998));
  // wide-lens smear toward the edges while moving, as in the footage
  vec2 q=vUv-vec2(.5,.60);float e=dot(q,q);
  vec2 st=q*e*uSpeed*mix(.085,.022,step(.01,uSharp));
  vec3 c=vec3(0.);float j=h1(vUv*uRes+fract(uTime));
  for(int i=0;i<5;i++)c+=min(texture2D(tA,uv-st*((float(i)+j)/5.)).rgb,vec3(4.));c/=5.;
  if(uSharp>.01){vec2 px=1./uRes;vec3 n=min(texture2D(tA,uv+vec2(0.,px.y)).rgb,vec3(4.)),s=min(texture2D(tA,uv-vec2(0.,px.y)).rgb,vec3(4.)),w=min(texture2D(tA,uv-vec2(px.x,0.)).rgb,vec3(4.)),r=min(texture2D(tA,uv+vec2(px.x,0.)).rgb,vec3(4.));
    vec3 lo=min(c,min(min(n,s),min(w,r))),hi=max(c,max(max(n,s),max(w,r)));c=clamp(c+(c*4.-n-s-w-r)*uSharp*.25,lo*.85,hi*1.12);}
  if(uAO>.5){float d=texture2D(tDepth,uv).r;vec4 z=uPI*vec4(0.,0.,d*2.-1.,1.);float zz=-z.z/z.w;
    vec2 px=1.6/uRes;float ao=(texture2D(tAO,uv+px*vec2(1.,.4)).r+texture2D(tAO,uv+px*vec2(-.4,1.)).r+texture2D(tAO,uv+px*vec2(-1.,-.4)).r+texture2D(tAO,uv+px*vec2(.4,-1.)).r)*.25;
    c*=mix(1.,ao,exp(-zz*.055));}
  vec3 b=texture2D(tB,uv).rgb;
  c=mix(c,b,mix(mix(.13,.055,step(.01,uSharp)),.32,L.z));
  c+=max(b-.55,0.)*.16;
  if(uRay>.001)c+=texture2D(tR,uv).rgb*uRay;
  c*=1.+L.z*.10-L.z*max(0.,L.y)*.28;
  c*=uExp;
  c*=1.-.55*smoothstep(.12,.62,e);
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  float l=dot(c,vec3(.25,.65,.10));c=max(mix(vec3(l),c,uSat),0.);
  c=mix(c,c*vec3(.94,1.01,1.02)+vec3(0.,.004,.006),1.-l);
  c=pow(clamp(c,0.,1.),vec3(1./2.2));
  c+=(h1(vUv*uRes+uTime)-.5)*mix(.018,.008,step(.01,uSharp));
  gl_FragColor=vec4(c,1.);}`;

// ---------- village lane ----------
GLSL.streetV=GLSL.groundV;
GLSL.streetF=GLSL.common+`
uniform sampler2D uFloor,uFloorN,uNrm;
varying vec4 vG;varying vec3 vW,vN; // paver share, shade, moss, metres from the crown
void main(){
  vec3 V=normalize(vW-uCam);float dist=length(vW-uCam);vec2 p=vW.xz;float d=vG.w,ad=abs(d);
  vec4 n0=texture2D(uNoise,p*.05),n1=texture2D(uNoise,p*.23),n2=texture2D(uNoise,p*1.7);
  vec2 bump=vec2(0.);vec3 alb;float h;
  // asphalt
  vec4 gr=texture2D(uNoise,p*4.3);
  vec3 asph=mix(vec3(.062,.062,.062),vec3(.150,.146,.138),gr.b*.6+n1.g*.5);
  asph=mix(asph,vec3(.17,.15,.125),smoothstep(.5,.8,n1.r)*.45);
  float crack=smoothstep(.035,.0,texture2D(uNoise,p*.13+n2.rg*.02).a)*smoothstep(.45,.6,n0.g);asph*=1.-.6*crack;
  vec2 ab=(texture2D(uNrm,p*1.9).ba*2.-1.)*.35;
  // paving blocks in running bond with a red diamond course
  vec2 q=vec2(d,-vW.z)/vec2(.21,.105);q.x+=.5*mod(floor(q.y),2.);vec2 c=floor(q),f=fract(q)-.5;
  float rd=hash1(c),eg=max(abs(f.x)*2.*1.0,1.-(1.-abs(f.y)*2.)*.5*1.0);
  vec2 ed=vec2(smoothstep(.40,.5,abs(f.x))*sign(f.x),smoothstep(.36,.5,abs(f.y))*sign(f.y));
  float gap=max(smoothstep(.455,.49,abs(f.x)),smoothstep(.41,.48,abs(f.y)));
  vec3 pav=mix(vec3(.105,.092,.080),vec3(.215,.190,.165),rd*.7+n2.g*.4);
  float dia=abs(fract((-vW.z)/2.4)-.5)*2.4+ad;pav=mix(pav,vec3(.225,.075,.055)*(.7+.5*rd),step(.52,dia)*step(dia,.80));
  pav=mix(pav,vec3(.030,.032,.022),gap*.85);pav=mix(pav,vec3(.05,.075,.02),gap*smoothstep(.5,.8,n1.r));
  vec2 pb=ed*.55+(vec2(rd,fract(rd*7.3))-.5)*.10;
  float far=smoothstep(7.,26.,dist);pb*=1.-far;
  float k=smoothstep(.45,.55,vG.x+(n1.g-.5)*.12);
  alb=mix(asph,pav,k);bump=mix(ab*(1.-far*.7),pb,k);h=mix(gr.b*.5+.25,1.-gap,k);
  // concrete gutter, then packed earth
  float gut=smoothstep(1.98,2.02,ad)*smoothstep(2.50,2.46,ad);
  vec3 con=mix(vec3(.12,.118,.108),vec3(.26,.25,.23),n1.g*.7+n2.b*.35);con*=1.-.8*smoothstep(.10,.07,abs(ad-2.24));
  con*=1.-.5*smoothstep(.02,.0,abs(fract(-vW.z/1.2)-.5)*1.2);
  alb=mix(alb,con,gut);bump*=1.-gut*.7;
  vec4 fl=texture2D(uFloor,p*.62);vec3 soil=mix(vec3(.085,.060,.040),fl.rgb*fl.rgb,smoothstep(.35,.7,n0.g+vG.z*.4));
  soil=mix(soil,vec3(.050,.095,.018)*(.5+n2.b),smoothstep(.45,.7,vG.z+(n1.b-.5)*.8));
  float out_=smoothstep(2.46,2.52,ad+(n1.g-.5)*.06);alb=mix(alb,soil,out_);bump=mix(bump,texture2D(uFloorN,p*.62).rg*2.-1.,out_*(1.-far));
  float low=n0.g*.50+n1.r*.42+(1.-h)*.16+smoothstep(1.2,2.,ad)*.20;
  float pud=smoothstep(.60,.80,low)*(1.-out_*.6)*uWet;pud=max(pud,gut*smoothstep(.12,.06,abs(ad-2.24)));
  alb*=mix(1.,.58,uWet);alb=mix(alb,alb*.75+vec3(.022,.018,.013),pud*.6);
  // runoff sliding along the lane
  float fw=texture2D(uNoise,vec2(d*.55,(-vW.z)*.10+uTime*.16)).g-texture2D(uNoise,vec2(d*.55+.02,(-vW.z)*.10+uTime*.16)).g;
  vec2 rp=ripples(p*4.6,uRain)*smoothstep(15.,3.,dist);
  vec3 N=normalize(vN+vec3(bump.x,0.,bump.y)*mix(.75,.16,pud)+vec3(rp.x,0.,rp.y)*mix(.06,.36,pud)+vec3(fw*.55*pud,0.,0.));
  vec3 col=alb*(ambient(N)*skySh(vW,N)*vG.y*(.7+.4*h)+torch(vW,N));
  float NoV=max(dot(N,-V),0.);float F=.03+.97*pow(1.-NoV,5.);F*=mix(.50,1.,pud)*uWet*(1.-out_*.55);
  vec3 R=reflect(V,N);R.y=abs(R.y);
  col+=env(R,mix(.45,.05,pud))*F*mix(vG.y,1.,.4);
  col+=lampSpec(vW,R,mix(24.,160.,pud))*(.05+F)*mix(.35,1.3,pud);
  gl_FragColor=vec4(applyFog(col,vW),1.);
}`;

// ---------- buildings and street things ----------
GLSL.solidV=GLSL.common+`attribute vec4 aT,aK;varying float vSl;varying vec4 vT,vK;varying vec3 vW,vN;
void main(){vec4 w=modelMatrix*vec4(position,1.);float kd=aT.z;vSl=modelMatrix[1][1]>1.0002?modelMatrix[3].z:0.; // moving things carry their own surface with them
  if(kd>10.5&&kd<11.5){float s=sin(uTime*2.1+aT.x*3.+w.z)*.05*aT.x;w.xyz+=normal*s;} // cloth
  if(kd>22.5&&kd<23.5){float R=abs(aT.x),dr=sign(aT.x);w.x+=dr*(fract(uTime*(.7+aT.w)/R*.9+aT.w*7.)*2.-1.)*R;w.y+=aT.y*sin(uTime*(6.+aT.w*5.)+aT.w*30.)+sin(uTime*.6+aT.w*20.)*.3;w.z+=sin(uTime*.3+aT.w*50.)*1.5;}
  if(kd>11.5&&kd<12.5){float s=aT.w*40.;w.x+=sin(uTime*.11+s)*1.3;w.z+=cos(uTime*.09+s*1.7)*1.1;w.y+=sin(uTime*1.3+s)*.012;}
  vW=w.xyz;vN=mat3(modelMatrix)*normal;vT=aT;vK=aK;gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.solidF=GLSL.common+`
uniform sampler2D uNrm;uniform float uClean;varying float vSl;varying vec4 vT,vK;varying vec3 vW,vN;
// kinds: 0 paint 1 plaster 2 brick 3 roof tile 4 corrugated 5 planks 6 glass 7 concrete 8 lamp 9 dark inside 10 metal gate 11 cloth
void main(){
  vec3 V=normalize(vW-uCam);float dist=length(vW-uCam);vec3 N=normalize(vN);if(dot(N,V)>0.)N=-N;
  float kd=floor(vT.z+.5),sd=floor(vT.w*2048.+.5)/2048.;vec2 u=vT.xy;bool lit0=false;
  vec3 up=abs(N.y)>.9?vec3(0.,0.,1.):vec3(0.,1.,0.);vec3 Tn=normalize(cross(up,N)),B=cross(N,Tn);
  vec3 wl=vec3(vW.xy,vW.z-vSl);vec2 wp=abs(N.y)>.7?wl.xz:abs(N.x)>abs(N.z)?wl.zy:wl.xy;
  vec4 n0=texture2D(uNoise,wp*.07+sd),n1=texture2D(uNoise,wp*.31+sd),n2=texture2D(uNoise,wp*1.7);
  vec3 alb=vK.rgb;vec2 b=vec2(0.);float gloss=.12,rough=.5;vec3 emit=vec3(0.);float fd=smoothstep(8.,30.,dist);
  if(kd>12.5&&kd<13.5){ // brick warehouse front: rows of tall windows, some lit
    vec2 cs=vec2(1.72,3.05),q=u/cs,c=floor(q),f=(fract(q)-.5)*cs;float r=hash1(c+sd*31.);
    vec2 w=vec2(.56,.98);vec2 a=abs(f)-w;float inw=step(max(a.x,a.y),0.)*step(0.,u.y-.2);
    float arch=step(0.,u.y);
    vec2 bq=u/vec2(.23,.075);bq.x+=.5*mod(floor(bq.y),2.);float br=hash1(floor(bq)+sd);float aa=smoothstep(26.,7.,dist);
    alb*=mix(1.,.7+.6*br,aa)*(.75+.5*n0.r);alb=mix(alb,vK.rgb*1.5+.03,step(abs(f.y+w.y+.09),.08)*step(abs(f.x),w.x+.14));alb=mix(alb,vK.rgb*1.25+.02,step(abs(f.y-w.y-.12),.11)*step(abs(f.x),w.x+.1));
    float fr=max(step(-.055,max(a.x,a.y)),max(step(abs(f.x),.025),step(abs(f.y-.08),.035)));
    vec2 vp=vec2(dot(V,Tn),dot(V,B))/max(abs(dot(V,N)),.15);vec2 bk=f+vp*.9;
    float on=step(.60,r)*step(.25,fract(r*7.7+sd));vec3 rm=mix(vec3(1.05,.66,.34),vec3(.78,.86,.95),step(.72,fract(r*13.)))*(.35+.8*smoothstep(-1.2,1.,bk.y))*(.7+.6*texture2D(uNoise,bk*.35+r).r);
    vec3 gl=vec3(.010,.013,.016);alb=mix(alb,mix(gl,vec3(.035),fr),inw);gloss=mix(.10,mix(1.5,.3,fr),inw);rough=mix(.5,.05,inw);
    emit=uGlow*rm*on*inw*(1.-fr)*.85;}
  else if(kd>13.5&&kd<14.5){ // shop window: a lit room with shelves, seen through the glass
    vec2 vp=vec2(dot(V,Tn),dot(V,B))/max(abs(dot(V,N)),.2);vec2 k=u+vp*vec2(1.,1.)*1.1;
    float sh=smoothstep(.05,.02,abs(fract(k.y*2.1)-.12));vec2 jc=floor(vec2(k.x*6.,k.y*2.1)+sd*9.);float jr=hash1(jc);vec2 jf=vec2(fract(k.x*6.+sd*9.)-.5,fract(k.y*2.1));
    float jar=step(abs(jf.x),.30+.12*jr)*step(.14,jf.y)*step(jf.y,.42+.45*fract(jr*5.))*step(.25,jr);
    vec3 wl=vec3(1.0,.62,.27)*(.55+.55*smoothstep(-.4,2.2,k.y));wl*=1.-.55*sh;
    vec3 jcol=mix(mix(vec3(.75,.30,.10),vec3(.25,.30,.16),step(.4,fract(jr*9.))),vec3(.95,.80,.55),step(.7,fract(jr*3.)));
    float shp=step(.45,fract(sd*11.3));wl=mix(vec3(.95,.60,.30)*(.35+.65*smoothstep(-.6,2.,k.y))*(.75+.35*texture2D(uNoise,k*.21+sd).r),wl,shp);wl=mix(wl,jcol*(.45+.5*smoothstep(-.5,.5,jf.x)),jar*.85*shp);
    wl+=vec3(1.,.75,.4)*.9*exp(-9.*length((k-vec2(floor(k.x/1.4+.5)*1.4,1.75))*vec2(1.,1.3)));
    alb=vec3(.02);gloss=1.2;rough=.03;emit=wl*mix(.30,.62,uGlow);}
  else if(kd>14.5&&kd<15.5){gloss=1.9;rough=.06;vec2 rn=ripples(vW.xz*7.,uRain*.8);b=rn*.05;} // car paint
  else if(kd>15.5&&kd<16.5){emit=vK.rgb*vK.a*mix(.25,1.,uGlow);alb=vK.rgb*.4;} // lit sign, lamp, tail light
  else if(kd>16.5&&kd<17.5){ // coursed stone
    vec2 q=u/vec2(.46,.27);q.x+=hash1(vec2(floor(q.y),sd))*3.;vec2 c=floor(q),f=fract(q)-.5;float r=hash1(c+sd);
    float m=max(smoothstep(.42,.49,abs(f.x)),smoothstep(.38,.48,abs(f.y)));alb*=(.55+.75*r)*(.6+.8*n2.g);alb=mix(alb,vK.rgb*.35,m*.8);
    b=(f*.30+vec2(smoothstep(.34,.5,abs(f.x))*sign(f.x),smoothstep(.3,.5,abs(f.y))*sign(f.y))*.5+(texture2D(uNrm,wp*1.3).ba*2.-1.)*.4)*(1.-fd);
    alb=mix(alb,vec3(.045,.065,.022),smoothstep(.6,.85,n0.g+.3*smoothstep(1.2,0.,u.y))*.6*(1.-uClean));alb*=mix(1.,.62,uWet);gloss=.35;}
  else if(kd>17.5&&kd<18.5){ // glass tower
    vec2 cs=vec2(1.5+2.*fract(sd*5.),3.6);vec2 q=u/cs;vec2 f=fract(q);float r=hash1(floor(q)+sd);
    float bar=max(step(f.y,.24),step(f.x,.10)*step(.45,fract(sd*3.)));alb=mix(vK.rgb*(.55+.5*r)*.6,vK.rgb*1.3+.05,bar);gloss=.8;rough=.12;
    float fw=clamp((fwidth(q.x)+fwidth(q.y))*1.3-.25,0.,1.),fl=hash1(vec2(floor(q.y),sd*7.)),lt=mix(step(mix(.97,.70,fl*fl),r),.12+.12*fl,fw);emit=uGlow*lt*(1.-bar*(1.-fw))*mix(vec3(1.,.75,.45),vec3(.75,.88,1.),step(.6,fract(r*9.)))*.55;}
  else if(kd>22.5&&kd<23.5){gloss=.25;rough=.4;}
  else if(kd>24.5&&kd<25.5){float fr=pow(1.-abs(dot(N,V)),2.);float v=texture2D(uNoise,vec2(u.x*.4+sd,u.y*.13)).g,w=texture2D(uNoise,wp*.9+sd).a;alb=vK.rgb*(.62+.22*v);emit=vK.rgb*vK.a*(.16+.75*fr+.35*smoothstep(.55,.8,v)+.25*smoothstep(.10,.0,w));gloss=1.8;rough=.05;b=vec2((v-.5)*.25,0.);}
  else if(kd>30.5&&kd<31.5){float w0=texture2D(uNoise,wp*.055+.3).g,w1=texture2D(uNoise,wp*.21).r;float y=vW.y*1.0+(w0-.5)*1.5+(w1-.5)*.18;float l1=texture2D(uNoise,vec2(.21,y*.16)).g,l2=texture2D(uNoise,vec2(.63,y*.9)).b;alb=vK.rgb*(.72+.55*l1)*(.92+.16*l2);alb=mix(alb,vec3(.50,.27,.15),smoothstep(.58,.75,l1)*.4);alb*=.92+.16*texture2D(uNoise,wp*2.9).r;b=vec2((l2-.5)*.20,(w1-.5)*.35)*(1.-fd);gloss=.05;}
  else if(kd>25.5&&kd<26.5){float rw=floor(u.y/.36),ry=fract(u.y/.36)*.36;float x=u.x*22.+hash1(vec2(rw,sd))*40.;float c=floor(x),f=fract(x);float r=hash1(vec2(c,rw+sd*9.)),r2=hash1(vec2(c+5.,rw+3.));float hh=.21+.10*r2;float bk=step(ry,hh)*step(.02,ry)*step(.06,f)*step(.04,r2);vec3 bc=r<.22?vec3(.16,.030,.022):r<.42?vec3(.035,.060,.035):r<.60?vec3(.030,.040,.085):r<.82?vec3(.14,.080,.035):vec3(.26,.20,.12);bc*=.65+.6*r2;bc=mix(bc,vec3(.45,.32,.10),step(abs(ry-hh*.80),.006)+step(abs(ry-hh*.22),.004));float sh=step(.325,ry);alb=mix(vec3(.012,.009,.007),bc,bk);alb=mix(alb,vK.rgb*(.7+.5*n1.g),sh);alb*=.75+.25*smoothstep(.0,.2,.36-ry);b=vec2((f-.5)*.9*bk,0.);gloss=.25;}
  else if(kd>26.5&&kd<27.5){vec2 q=u/vec2(.15,.075);float ff=clamp((fwidth(q.x)+fwidth(q.y))*1.1-.25,0.,1.);q.x+=.5*mod(floor(q.y),2.);vec2 c=floor(q),f=abs(fract(q)-.5);float r=hash1(c+sd);float gp=max(smoothstep(.45,.485,f.x),smoothstep(.41,.47,f.y))*(1.-ff)+.16*ff;alb*=(.80+.22*mix(r,.5,ff))*(.78+.3*n1.r);alb=mix(alb,vec3(.10,.095,.085),gp*.8);alb*=1.-.35*smoothstep(.5,.8,n0.g)*(1.-uClean*.8);b=(vec2(r,fract(r*7.))-.5)*.05*(1.-fd);gloss=mix(1.2,.1,gp);rough=.12;}
  else if(kd>28.5&&kd<29.5){vec4 h1=texture2D(uNoise,wp*1.6),h2=texture2D(uNoise,wp*5.1);float l=h1.b*.35+h2.g*.55+texture2D(uNoise,wp*.23).g*.25;alb=vK.rgb*(.30+1.05*l);alb=mix(alb,vec3(.02,.03,.01),smoothstep(.42,.28,l)*.8);b=(vec2(h2.r,h2.b)-.5)*1.5*(1.-fd*.6)+(h1.rg-.5)*.7;gloss=.12;}
  else if(kd>29.5&&kd<30.5){float q=u.x/.17;float r=hash1(vec2(floor(q),floor(u.y/1.9+hash1(vec2(floor(q),1.))*3.)+sd));alb*=(.62+.55*r)*(.75+.4*texture2D(uNoise,vec2(u.x*2.2,u.y*.10)).g);alb*=1.-.75*smoothstep(.46,.495,abs(fract(q)-.5));gloss=.9;rough=.16;b=vec2((r-.5)*.03,0.);}
  else if(kd>23.5&&kd<24.5&&sd>.6){vec3 n3=normalize(vN);float la=n3.y+.012*sin(atan(n3.x,n3.z)*9.);float bd=texture2D(uNoise,vec2(atan(n3.x,n3.z)*.05,la*.42)).g*.6+texture2D(uNoise,vec2(atan(n3.x,n3.z)*.22,la*1.7)).r*.4;alb=mix(vec3(.42,.22,.12),vec3(.86,.74,.58),smoothstep(.34,.66,bd));vec2 gs=(vec2(atan(n3.x,n3.z)-uSunD.x*2.2,n3.y+.32))*vec2(1.,2.2);alb=mix(alb,vec3(.62,.16,.07),smoothstep(.34,.18,length(gs)));emit=alb*1.7*max(dot(n3,uSunD)+.08,.0);alb*=.02;gloss=0.;}
  else if(kd>23.5&&kd<24.5){vec3 n3=normalize(vN);float a=texture2D(uNoise,vec2(atan(n3.x,n3.z)*.16+sd,n3.y*.33)).r,cw=texture2D(uNoise,vec2(atan(n3.x,n3.z)*.22-n3.y*.2,n3.y*.6+.4)).g;alb=mix(vec3(.012,.055,.17),mix(vec3(.07,.13,.04),vec3(.26,.19,.10),smoothstep(.45,.7,cw)),smoothstep(.54,.60,a));alb=mix(alb,vec3(.8),smoothstep(.50,.72,cw+.10*abs(n3.y)));emit=alb*2.4*max(dot(n3,uSunD),.0)+vec3(.02,.05,.10)*pow(1.-abs(dot(n3,V)),3.);alb*=.02;gloss=0.;}
  else if(kd>21.5&&kd<22.5){alb=vK.rgb;float rb=abs(fract(u.y*14.)-.5);float cg=.55+.65*smoothstep(1.,.0,abs(u.x));emit=vK.rgb*vK.a*cg*(.72+.5*rb)*mix(.25,1.,uGlow);b=vec2(0.,(fract(u.y*14.)-.5)*.6);gloss=.05;}
  else if(kd>20.5&&kd<21.5){ // mountainside: rock ribs, snow lying on the easier slopes above a line
    vec2 m0=vec2(vW.x,vW.z-uCam.z);vec2 mz=vec2(atan(m0.x,-m0.y)*170.,length(m0)*.55-vW.y*.9);vec4 g1=texture2D(uNoise,mz*.004+vW.y*.002+sd),g2=texture2D(uNoise,mz*.013),g3=texture2D(uNoise,mz*.047);
    b=(vec2(g2.r,g2.g)-.5)*1.1+(vec2(g3.g,g3.b)-.5)*.7;float sn=smoothstep(-.06,.10,(vW.y/max(vT.x,1.)-vT.y)*.8+(N.y-.55)*.55+(g2.g-.5)*.55+(g3.r-.5)*.25);
    alb=vK.rgb*(.55+.7*g2.b)*(.75+.5*g1.r);alb=mix(alb,vec3(.055,.085,.035)*(.6+.8*g3.g),smoothstep(.30,.12,vW.y/max(vT.x,1.)+(g2.r-.5)*.2)*vK.a);alb=mix(alb,vec3(.82,.86,.92),sn*step(vT.y,.98));gloss=.04;}
  else if(kd>19.5&&kd<20.5){ // bare rock face with bedding and water stains
    wp=mix(vec2(vW.z+vW.x*.55,vW.y),vec2(vW.z,vW.x),smoothstep(.72,.88,abs(N.y)));
    vec4 g1=texture2D(uNoise,wp*.045+sd),g2=texture2D(uNoise,wp*vec2(.13,.40)),g3=texture2D(uNoise,wp*.62);vec2 n1b=texture2D(uNrm,wp*.16).ba*2.-1.,n2b=texture2D(uNrm,wp*.55).ba*2.-1.;
    b=(n1b*1.0+n2b*.65)*(1.-fd*.4);float bed=texture2D(uNoise,vec2(wp.x*.02,wp.y*.33+g1.r*.5)).g;
    alb=vK.rgb*(.62+.55*g2.g)*(.72+.45*g3.g)*(.80+.45*bed);alb*=1.-.42*smoothstep(.55,.80,texture2D(uNoise,vec2(wp.x*.22,wp.y*.018)).r);alb=mix(alb,alb*vec3(1.25,.85,.62),smoothstep(.5,.8,g1.g)*.6);
    alb=mix(alb,vec3(.050,.085,.020)*(.5+n2.b),smoothstep(.62,.86,N.y+g3.r*.4)*vK.a);alb*=mix(1.,.62,uWet*smoothstep(.35,.7,g1.r));if(vK.b>vK.r*1.3){alb=mix(vec3(.50,.76,.90),vK.rgb*.80,smoothstep(.25,.75,g1.g*.6+bed*.5))*(.80+.35*g2.g);b*=.55;}gloss=mix(vK.b>vK.r*1.3?.8:.08,.5,uWet*smoothstep(.4,.7,g1.r));rough=.4;}
  else if(kd>18.5&&kd<19.5){ // weathered timber
    alb*=.6+.55*texture2D(uNoise,vec2(u.x*.35+sd*7.,u.y*3.1+sd*3.)).g+.25*n2.b;b=vec2(0.,(texture2D(uNoise,vec2(u.x*.5,u.y*9.)).g-.5)*.6)*(1.-fd);
    alb=mix(alb,vec3(.34,.34,.29),smoothstep(.70,.86,texture2D(uNoise,u*vec2(1.6,3.)+sd).g*.7+n1.b*.4)*.45*(1.-uClean));alb=mix(alb,vec3(.05,.08,.025),smoothstep(.6,.8,n0.g)*.45*(1.-uClean)*clamp(N.y+.3,0.,1.));alb*=mix(1.,.55,uWet);gloss=.35;rough=.4;}
  else if(kd<.5||kd>11.5){gloss=.55;rough=.3;alb*=mix(.85+.25*n1.g,.98,uClean);}
  else if(kd<1.5||kd>6.5&&kd<7.5){
    alb*=mix(.80+.34*n1.r,.97,uClean);b=(texture2D(uNrm,wp*.8).ba*2.-1.)*.16;
    // rain streaks from the top, splash and algae at the foot
    float st=texture2D(uNoise,vec2(wp.x*.42+sd,wp.y*.045)).g*.6+texture2D(uNoise,vec2(wp.x*1.3+sd,wp.y*.09)).r*.4;
    float wt=1.-.78*smoothstep(.66,.80,vK.r)*smoothstep(.60,.74,vK.b);wt*=1.-uClean;alb*=1.-.34*wt*smoothstep(.46,.80,st)*smoothstep(.2,2.6,u.y+n1.g);
    float foot=smoothstep(.85,.0,u.y+(n1.g-.5)*.8);alb=mix(alb,alb*vec3(.42,.40,.33),foot*.75*wt);
    alb=mix(alb,vec3(.040,.060,.022),smoothstep(.55,.85,n0.g+foot*.45)*.55*wt);
    alb*=mix(1.,.72,smoothstep(.45,.7,n0.r)*uWet);gloss=.22+.2*smoothstep(.45,.7,n0.r);
  }else if(kd<2.5){vec2 q=u/vec2(.23,.075);q.x+=.5*mod(floor(q.y),2.);vec2 c=floor(q),f=fract(q)-.5;float r=hash1(c+sd);
    float m=max(smoothstep(.44,.48,abs(f.x)),smoothstep(.34,.44,abs(f.y)));
    alb=mix(alb*(.55+.75*r)*(.8+.4*n2.g),vec3(.21,.195,.175)*(.7+.5*n2.b),m);b=vec2(smoothstep(.36,.5,abs(f.x))*sign(f.x),smoothstep(.25,.5,abs(f.y))*sign(f.y))*.5*(1.-m)*(1.-fd);
    alb=mix(alb,vec3(.045,.07,.02),smoothstep(.6,.85,n0.g+.35*smoothstep(1.,0.,u.y))*.6*(1.-uClean));alb*=mix(1.,.65,uWet);
  }else if(kd<3.5){vec2 q=u/vec2(.21,.27);float r=hash1(floor(q)+sd);vec2 f=fract(q);
    float w=sin(f.x*6.2832);alb*=(.55+.6*r)*(.72+.28*smoothstep(.0,.16,f.y))*(.75+.4*n1.g);alb=mix(alb,vec3(.055,.060,.040),smoothstep(.5,.75,n0.g)*.55);
    float aa=smoothstep(.6,.12,max(fwidth(u.x)/.21,fwidth(u.y)/.27));b=vec2(cos(f.x*6.2832)*.5,(f.y-.5)*.35)*aa;alb*=1.-.25*(1.-abs(w))*step(w,0.)*aa;alb*=mix(.86,1.,aa);gloss=.55;rough=.3;
  }else if(kd<4.5){float s=u.x*6.2832/.14,aa=smoothstep(.55,.12,fwidth(u.x)/.14);b=vec2(cos(s)*.6,0.)*aa;alb*=.80+.20*sin(s)*aa;
    alb=mix(alb,vec3(.13,.055,.028)*(.5+n2.g),smoothstep(.52,.75,n1.r*.7+texture2D(uNoise,vec2(u.x*.9+sd,u.y*.1)).g*.4)*.75);gloss=.7;rough=.25;
  }else if(kd<5.5){float q=u.x/.16;float r=hash1(vec2(floor(q),sd));float f=fract(q)-.5;alb*=(.55+.6*r)*(.7+.5*texture2D(uNoise,vec2(u.x*2.3,u.y*.12)).g);alb*=1.-.8*smoothstep(.42,.49,abs(f));gloss=.35;
  }else if(kd<6.5){alb=vec3(.012,.016,.018);gloss=1.6;rough=.02;b=(texture2D(uNrm,wp*.35).rg*2.-1.)*.03;
    float on=step(.42,fract(sd*7.31));vec2 q=u;emit=uGlow*on*vec3(1.05,.60,.26)*(.55+.45*n1.g)*(.5+.5*smoothstep(-.6,.9,q.y));
  }else if(kd<8.5){emit=vec3(1.,.74,.45)*uGlow*5.+vec3(.55)*(1.-uGlow);
  }else if(kd<9.5){alb*=.5;gloss=.02;emit=uGlow*vec3(.06,.03,.012)*step(.5,fract(sd*3.7));
  }else if(kd<10.5){alb*=.8+.3*n1.g;b=vec2(cos(u.x*6.2832/.22)*.35,0.)*(1.-fd);gloss=.6;rough=.3;alb=mix(alb,vec3(.11,.05,.028),smoothstep(.62,.8,n1.r)*.6);
  }else{gloss=.10;b=vec2(sin(u.x*9.+uTime*2.),0.)*.25;}
  {float cl=smoothstep(9.,1.5,dist);if(cl>.01&&(kd>.5&&kd<5.5||kd>6.5&&kd<7.5||kd>16.5&&kd<17.5||kd>18.5&&kd<20.5||kd>30.5)){vec2 m=texture2D(uNrm,wp*1.15+sd).ba*2.-1.;b+=m*.20*cl;float f=texture2D(uNoise,wp*9.).b*.6+texture2D(uNoise,wp*23.).g*.4;alb*=1.+(f-.5)*.42*cl;}}
  N=normalize(N+Tn*b.x+B*b.y);
  {float sn=snowOn(N,vW);alb=mix(alb,vec3(.78,.83,.90),sn);gloss*=1.-sn;}
  float eave=mix(1.,vK.a,.95);if(kd>13.5&&kd<14.5||kd>15.5&&kd<16.5||kd>19.5)eave=1.;
  vec3 L=ambient(N)*skySh(vW,N)*eave+torch(vW,N);
  if(kd>10.5&&kd<11.5)L=L*.75+ambient(-N)*.55+uSunC*sunSh(vW,uSunD)*.42; // cloth and petals let the light through
  vec3 col=alb*L;float NoV=max(dot(N,-V),0.);float F=.04+.96*pow(1.-NoV,5.);
  vec3 R=reflect(V,N);col+=env(R,rough)*F*gloss*eave*mix(.3,1.,uWet);
  col+=lampSpec(vW,R,30.)*F*gloss+emit;
  gl_FragColor=vec4(applyFog(col,vW),1.);
}`;

// ---------- water pouring off the eaves ----------
GLSL.runoffV=GLSL.common+`attribute vec4 aT;varying vec4 vT;varying vec3 vW;
void main(){vec4 w=modelMatrix*vec4(position,1.);vT=aT;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.runoffF=GLSL.common+`varying vec4 vT;varying vec3 vW; // along eave, metres fallen, drop height, seed
void main(){
  float q=vT.x/.14,c=floor(q);float r=hash1(vec2(c,vT.w)),r2=hash1(vec2(c+9.,vT.w+3.));
  float fall=sqrt(max(vT.y,0.)*.204);                     // seconds since leaving the edge
  float s=fract(fall*2.6-uTime*(1.5+r*.6)+r*9.);
  float heavy=smoothstep(.25,.95,uRain*1.1-r2*.55);
  float x=abs(fract(q)-.5-(r-.5)*.3-sin(uTime*7.+c)*.02*vT.y);
  float len=mix(.35,1.,heavy)*(.6+.6*r2);float drop=smoothstep(.0,.18,s)*smoothstep(len,.02,s);drop*=.35+.65*texture2D(uNoise,vec2(c*.13,fall*1.1-uTime*.7)).g;
  float w=mix(.05,.12,heavy)*(.6+.8*r);
  float a=smoothstep(w,w*.25,x)*drop;
  float jet=smoothstep(.07,.02,x)*heavy*smoothstep(.55,.0,vT.y)*.6;
  a=max(a,jet)*step(r2,uRain*1.35);
  a+=.06*heavy*smoothstep(.75,1.,vT.y/max(vT.z,.1));
  gl_FragColor=vec4(applyFog(mix(uFogHi,uSky,.8)*1.12+torch(vW,normalize(uCam-vW))*.35,vW),clamp(a,0.,1.)*(abs(vT.z-1.5)<.001?.38:1.)*mix(.46,.30,smoothstep(1.,14.,length(vW-uCam))));
}`;

// ---------- paved places: 1 old town setts, 2 New York blocks, 3 country road, 4 city pavement
GLSL.paveF=GLSL.common+`
uniform sampler2D uFloor,uNrm;uniform float uPave;uniform vec3 uPaveC;
varying vec4 vG;varying vec3 vW,vN; // -, shade, grass, metres right of centre
vec4 sett(vec2 p,vec2 sz,float seed,out float gap){ // bump xy, tone, dome
  p.y+=.05*sin(p.x*1.7+seed)+.035*sin(p.x*4.3+p.y*.7);vec2 q=p/sz;float row=floor(q.y);q.x+=hash1(vec2(row,seed))*1.7;q.x+=.10*sin(q.y*1.9+row);vec2 c=floor(q),f=fract(q)-.5;float r=hash1(c+seed);
  f+=(vec2(r,fract(r*17.))-.5)*.09;f=mat2(1.,.10*(r-.5),.16*(fract(r*7.)-.5),1.)*f;vec2 a=abs(f);vec2 e=vec2(smoothstep(.30,.49,a.x),smoothstep(.27,.48,a.y));
  gap=smoothstep(.62,1.02,length(max(a-vec2(.36,.33),0.)/vec2(.14,.17))+max(e.x,e.y)*.35);
  return vec4(f*vec2(.75,.60)+e*sign(f)*vec2(.60,.36)+(vec2(fract(r*5.),fract(r*9.))-.5)*.34+(texture2D(uNrm,p*.9).ba*2.-1.)*.55,r,1.-dot(f,f)*1.6);}
void main(){
  vec3 V=normalize(vW-uCam);float dist=length(vW-uCam);vec2 p=vW.xz;float d=vG.w,ad=abs(d),al=-vW.z;
  vec4 n0=texture2D(uNoise,p*.05),n1=texture2D(uNoise,p*.23),n2=texture2D(uNoise,p*1.7),gr=texture2D(uNoise,p*4.3);
  float fd=smoothstep(9.,34.,dist),gap=0.,grass=0.,pudK=0.,flat_=0.;vec2 bump=vec2(0.);vec3 alb;float paint=0.;vec3 pc=vec3(.62);float lowb=0.;
  vec3 asph=mix(vec3(.040,.041,.043),vec3(.105,.104,.102),gr.b*.6+n1.g*.5);asph=mix(asph,asph*1.35,smoothstep(.5,.75,n0.r)*.5);
  vec2 ab=(texture2D(uNrm,p*1.9).ba*2.-1.)*.30;
  if(uPave<1.5){
    vec4 s=sett(vec2(d,al),vec2(.30,.185),2.,gap);bump=s.xy;alb=mix(vec3(.040,.034,.030),vec3(.120,.098,.080),s.z*.6+n1.g*.4)*(.7+.5*n2.g);lowb=1.-s.w;
    float ch=smoothstep(1.86,1.88,ad)*smoothstep(2.06,2.04,ad);if(ch>.5){float g2;vec4 k=sett(vec2(al,ad),vec2(.62,.20),5.,g2);gap=g2;bump=k.yx;alb=vec3(.135,.120,.104)*(.6+.6*k.z);}
    if(ad>2.05){float g2;vec4 k=sett(vec2(al,ad),vec2(.80,.46),7.,g2);gap=g2;bump=k.yx*.6;alb=mix(vec3(.075,.066,.058),vec3(.150,.132,.112),k.z)*(.7+.5*n2.g);}
    pudK=smoothstep(1.2,1.95,ad)*.18;
  }else if(uPave<2.5){
    vec4 s=sett(vec2(al,d).yx,vec2(.27,.145),3.,gap);bump=s.xy*.9;alb=mix(vec3(.055,.050,.046),vec3(.165,.148,.128),s.z*.6+n1.g*.4)*(.7+.5*n2.g);lowb=1.-s.w;
    float sc=mod(al,14.);float bx=max(abs(ad-3.4)-1.1,abs(sc-7.)-4.6);float ln=step(.99,uPaveC.x)*smoothstep(.045,.03,abs(bx))*step(.25,n2.b+.35*gap*-1.+.2);
    pc=mix(vec3(.80,.07,.22),vec3(.05,.55,.18),step(.5,hash1(vec2(floor(al/14.),sign(d)))));paint=ln*.85;
    float mh=length(vec2(d-.6,mod(al,31.)-9.));if(mh<.40){gap=smoothstep(.36,.39,mh);bump=vec2(sin(d*70.),sin(al*70.))*.25;alb=vec3(.05,.045,.042);}
    if(ad>5.){vec2 q=vec2(al,ad-5.)/1.5;vec2 f=abs(fract(q)-.5);gap=smoothstep(.488,.497,max(f.x,f.y));bump=ab*.4;alb=mix(vec3(.13,.127,.12),vec3(.23,.225,.21),n1.g*.6+hash1(floor(q))*.4);if(ad<5.16){alb=vec3(.24,.23,.215)*(.7+.5*n2.g);gap=smoothstep(.49,.5,abs(fract(al/2.4)-.5));}flat_=.4;}
    pudK=.05;
  }else if(uPave<3.5){
    alb=asph;bump=ab;flat_=.8;float cr=smoothstep(.03,.0,texture2D(uNoise,p*.11+n2.rg*.02).a)*smoothstep(.5,.65,n0.g);alb*=1.-.6*cr;
    float wear=.35+.65*smoothstep(.25,.5,gr.r*.5+n2.g*.5);
    paint=smoothstep(.065,.05,abs(d-1.05))*step(fract(al/6.),.42)*wear;paint=max(paint,smoothstep(.055,.04,min(abs(d+2.75),abs(d-4.85)))*wear*.85);
    float ou=max(-3.05-d,d-5.15);grass=smoothstep(-.10,.16,ou+(n1.b-.5)*.35+(n2.g-.5)*.2);
    float gv=smoothstep(.0,.55,grass)*smoothstep(.55,.0,ou);pudK=.02;
    vec4 fl=texture2D(uFloor,p*.5);vec3 g=mix(vec3(.055,.095,.022)*(.4+1.2*n2.b),fl.rgb*fl.rgb,smoothstep(.55,.35,n1.g)*.55);if(uSand>.01)g=mix(vec3(.17,.105,.065),vec3(.30,.19,.12),n2.b*.6+n1.g*.4)*(.7+.5*gr.r);alb=mix(alb,g,grass);alb=mix(alb,vec3(.14,.12,.09)*(.6+.6*gr.b),gv*.5);
  }else{
    if(d<1.62||uPave>4.5){vec2 q=vec2(d+1.95,al)/vec2(.60,.60);vec2 c=floor(q),f=abs(fract(q)-.5);gap=smoothstep(.485,.495,max(f.x,f.y));alb=mix(vec3(.145,.142,.135),vec3(.265,.255,.235),hash1(c)*.45+gr.b*.55);alb*=.8+.35*n1.g;bump=ab*.55+(vec2(hash1(c+3.),hash1(c+5.))-.5)*.02;
      vec2 mq=vec2(d-.55,mod(al,17.)-6.);float fr=max(abs(mq.x)-.52,abs(mq.y)-.72);if(fr<0.){float e=max(step(-.045,fr),max(step(abs(mq.x),.015),step(abs(abs(mq.y)-.24),.012)));gap=e;alb*=mix(.80,1.,e);}
      grass=smoothstep(-2.0,-2.1,d)*step(uPave,4.1);if(d>1.40&&uPave<4.5){alb=vec3(.27,.265,.25)*(.75+.4*n2.g);gap=smoothstep(.49,.5,abs(fract(al/1.8)-.5));}flat_=.5;}
    else{alb=asph*1.15;bump=ab;flat_=.75;float z1=1.98+.20*abs(fract(al/3.4)*2.-1.),z2=z1+.26;paint=smoothstep(.055,.04,min(abs(d-z1),abs(d-z2)));pc=vec3(.80,.50,.035);
      float ln=smoothstep(.07,.05,abs(mod(d-5.4,3.4)))*step(fract(al/7.),.38)*step(5.,d)*step(d,14.);if(ln>paint){paint=ln;pc=vec3(.65);}
      if(d>1.66&&d<1.86){float g=mod(al,22.);if(g<.9){alb=vec3(.02);gap=1.-step(.5,fract(al*9.));}}}
    vec4 fl=texture2D(uFloor,p*.5);alb=mix(alb,vec3(.05,.085,.02)*(.5+n2.b),grass);
  }
  bump*=1.-fd*.75;gap*=1.-fd*.7;alb*=mix(uPaveC,vec3(1.),paint);
  alb=mix(alb,vec3(.018,.016,.014),gap*.85*(1.-grass));alb=mix(alb,pc*(.7+.4*gr.b),paint*(1.-gap*.6));
  float low=n0.g*.42+n1.r*.40+lowb*.22+gap*.10+pudK;
  float pud=smoothstep(.56,.80,low+flat_*.09)*uWet*(1.-grass)*smoothstep(.15,.6,uWet);
  alb*=mix(1.,.52,uWet);
  vec2 rp=ripples(p*4.6,uRain)*smoothstep(16.,3.,dist);
  vec3 N=normalize(vN+vec3(bump.x,0.,-bump.y)*mix(.62,.10,pud)*(1.-grass*.5)+vec3(rp.x,0.,rp.y)*mix(.06,.30,pud));
  float sn=snowOn(N,vW);alb=mix(alb,vec3(.78,.83,.90),sn);
  vec3 col=alb*(ambient(N)*skySh(vW,N)*vG.y*(1.-.35*gap)+torch(vW,N));
  float NoV=max(dot(N,-V),0.02);float F=.035+.965*pow(1.-NoV,4.6);F*=mix(.55,1.,pud)*uWet*(1.-grass*.85)*(1.-sn)*(1.-gap*.5);
  vec3 R=reflect(V,N);R.y=abs(R.y);
  vec3 rc=env(R,mix(.45,.05,pud));
  if(uReflOn>.5)rc=mirror(vW,vec2(N.x,-N.z*.9)*mix(.20,.12,pud)*(1.-exp(-dist*.25)),mix(1.,.35,pud));
  col+=rc*F*mix(1.25,1.,pud);
  col+=lampSpec(vW,R,mix(20.,130.,pud))*(.03+F)*mix(.45,1.,pud)*(1.-grass*.8);
  gl_FragColor=vec4(applyFog(col,vW),1.);
}`;

// ---------- waterfall ----------
GLSL.fallF=GLSL.common+`varying vec4 vT;varying vec3 vW; // across 0..1, metres fallen, drop, seed
void main(){
  float s=sqrt(max(vT.y,0.)+.15);float x=vT.x+(texture2D(uNoise,vec2(vT.x*.6+vT.w,s*.4)).r-.5)*.18;
  float a=texture2D(uNoise,vec2(x*1.1+vT.w,s*.55-uTime*.62)).g,b=texture2D(uNoise,vec2(x*3.3,s*1.4-uTime*1.15)).b,c=texture2D(uNoise,vec2(x*.5+.3,s*.3-uTime*.45)).r;
  float edge=smoothstep(0.,.22,x+(a-.5)*.22)*smoothstep(1.,.78,x+(b-.5)*.22);
  float al=edge*smoothstep(.22,.62,a*.5+b*.35+c*.3+.25*smoothstep(.6,1.,vT.y/vT.z));
  float foot=smoothstep(.75,1.,vT.y/vT.z);
  vec3 col=mix(vec3(.30,.36,.36),vec3(.82,.88,.88),smoothstep(.3,.75,a*.5+b*.6))*(uSky*.95+uGnd)+torch(vW,normalize(uCam-vW))*.7;
  gl_FragColor=vec4(applyFog(col,vW),clamp(al*.92+foot*edge*.2,0.,1.));}`;

// ---------- snowflakes, and leaves coming down in the park ----------
GLSL.flakeV=GLSL.common+`uniform float uFlake;attribute vec4 aS;varying vec2 vQ;varying float vA,vH;
void main(){
  vec3 box=vec3(15.,9.,15.);float sp=mix(.75,.55,uFlake)*(.7+.6*fract(aS.w*7.));
  vec3 p=aS.xyz*box+vec3(.35*uTime+sin(uTime*.7+aS.w*40.)*.35,-sp*uTime,.15*uTime+cos(uTime*.55+aS.x*30.)*.35);
  vec3 rel=mod(p-uCam+box*.5,box)-box*.5;
  vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  float a=uTime*(1.+2.*aS.x)+aS.w*30.;vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy;q.y*=mix(1.,.35+.65*abs(sin(a*1.7)),uFlake);
  float s=mix(.007+.013*aS.x,.030+.028*aS.x,uFlake);
  vec3 w=uCam+rel+(rt*q.x+up*q.y)*s;float dist=length(rel);
  vQ=position.xy;vH=aS.z;vA=smoothstep(.25,.9,dist)*smoothstep(7.5,4.5,dist);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
GLSL.flakeF=GLSL.common+`uniform float uFlake;uniform vec4 uFlakeC;varying vec2 vQ;varying float vA,vH;
void main(){
  float a=mix(smoothstep(1.,.25,length(vQ)),smoothstep(.0,.12,.55*(1.-vQ.x*vQ.x)-abs(vQ.y)),uFlake)*vA;
  vec3 lf=mix(vec3(.62,.38,.04),vec3(.45,.10,.03),smoothstep(.4,.9,vH));lf=mix(lf,uFlakeC.rgb*(.8+.3*vH),uFlakeC.a)*(uSky*.6+uGnd+uSunC*.4);
  if(uFlakeC.a>1.5){float bl=pow(.5+.5*sin(uTime*(1.2+vH*1.6)+vH*60.),3.);gl_FragColor=vec4(uFlakeC.rgb*2.6,smoothstep(1.,.0,length(vQ))*vA*bl);return;}
  gl_FragColor=vec4(mix(max(uSky,uFogHi)*1.02,lf,uFlake),a*mix(.85,1.,uFlake));}`;

// ---------- umbrella, from underneath ----------
GLSL.umbV=GLSL.common+`varying vec2 vUv;varying vec3 vW,vN;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.umbF=GLSL.common+`uniform vec3 uUmbC;varying vec2 vUv;varying vec3 vW,vN; // across the panel 0..1, apex to rim 0..1
void main(){
  float e=min(vUv.x,1.-vUv.x);vec4 n=texture2D(uNoise,vUv*vec2(1.3,2.)+floor(vUv.x));
  float lum=dot(uUmbC,vec3(.3,.6,.1));
  vec3 thru=uUmbC*(uSky*mix(.42,.95,smoothstep(.02,.4,lum))+uGnd)*(.72+.45*vUv.y)*(.88+.24*n.r);
  thru+=uUmbC*torch(vW,vN)*.5;
  // drops landing on the other side
  vec2 g=vUv*vec2(9.,13.),c=floor(g);float t=uTime*2.4+hash1(c)*7.,k=floor(t),ph=fract(t);vec2 o=g-c-.5-(hash2(c+k)-.5)*.6;
  float hit=step(hash1(c+k*2.3),uRain*.8)*smoothstep(.34,.0,length(o))*(1.-ph);
  thru*=1.+hit*mix(1.2,.5,smoothstep(.02,.4,lum));
  float rib=smoothstep(.022,.012,e*vUv.y);vec3 col=mix(thru,thru*.25+uSky*.006,rib*.8);
  float hem=smoothstep(.965,.98,vUv.y);col*=1.-.35*hem;
  col+=uSky*.05*smoothstep(.6,1.,vUv.y)*(1.-rib);
  gl_FragColor=vec4(col,1.);}`;

GLSL.raysF=`precision highp float;varying vec2 vUv;uniform sampler2D tA;uniform vec2 uSun;
void main(){vec2 d=(uSun-vUv)/22.;vec2 p=vUv;vec3 c=vec3(0.);float w=1.;float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));p+=d*j;
  for(int i=0;i<22;i++){c+=min(max(texture2D(tA,clamp(p,.002,.998)).rgb-.75,0.),2.5)*w;p+=d;w*=.955;}
  gl_FragColor=vec4(c/22.,1.);}`;

// ---------- fire: 0 flames, 1 sparks, 2 glowing bed, 3 smoke or steam ----------
GLSL.fireV=GLSL.common+`attribute vec4 aT;attribute vec2 aZ;varying vec2 vQ;varying float vK,vS;varying vec3 vW;
void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
  if(aT.z>1.5&&aT.z<2.5)w.xyz+=vec3(aT.x*aZ.x,0.,aT.y*aZ.y);else w.xyz+=r*aT.x*aZ.x+vec3(0.,aT.y*aZ.y,0.);
  vQ=aT.xy;vK=aT.z;vS=aT.w;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.fireF=GLSL.common+`varying vec2 vQ;varying float vK,vS;varying vec3 vW;
void main(){float t=uTime+vS*17.;float gust=.85+.15*sin(t*1.7)+.10*sin(t*4.3);vec3 col=vec3(0.);float a=0.;
  if(vK<.5){vec2 p=vQ;p.x+=(texture2D(uNoise,vec2(p.y*.22+vS,-t*.16+p.y*.12)).r-.5)*.62*p.y;p.y/=gust;
    float n=texture2D(uNoise,vec2(p.x*.22+vS,p.y*.16-t*.42)).r*.55+texture2D(uNoise,vec2(p.x*.60,p.y*.38-t*.85)).g*.45;
    float lick=texture2D(uNoise,vec2(p.x*.42+vS*3.,-t*.30)).g;
    float wd=.62*sqrt(max(0.,p.y+.02))*exp(-p.y*1.35)*2.25;float f=(1.-abs(p.x)/max(wd,.02))+(n-.55)*1.7-p.y*.80+lick*.35;f*=smoothstep(0.,.06,p.y);
    col=vec3(1.7,.34,.045)*smoothstep(.02,.35,f)+vec3(1.6,.95,.16)*smoothstep(.28,.75,f)+vec3(1.3,1.25,.75)*smoothstep(.75,1.35,f);a=1.;}
  else if(vK<1.5){vec2 g=vec2(9.,7.);for(int k=0;k<2;k++){float sp=.34+.12*float(k);vec2 q=vec2(vQ.x*.5+.5,vQ.y-t*sp+float(k)*.37);q.x+=sin(q.y*9.+float(k)*2.+vS*9.)*.05*vQ.y+sin(t*.6+vQ.y*5.)*.06*vQ.y;vec2 c=floor(q*g),f=fract(q*g)-.5;float h=hash1(c+vS*9.+float(k)*5.);
      vec2 o=(hash2(c+2.)-.5)*.6;float on=step(.70,h)*step(vQ.y,.25+.8*fract(h*7.));float sx=.30+.25*vQ.y;on*=step(abs(vQ.x),sx*1.3);
      col+=vec3(2.6,.85,.16)*on*smoothstep(.085,.0,length((f-o)*vec2(1.,.55)))*(1.-vQ.y)*(.6+.4*sin(t*30.+h*50.));}a=1.;}
  else if(vK<2.5){float r=length(vQ);float n=texture2D(uNoise,vQ*.35+vS).g;col=vec3(1.5,.30,.03)*smoothstep(1.,.1,r)*(.25+.9*n)*gust;a=1.;}
  else{float n=texture2D(uNoise,vec2(vQ.x*.16+vS,vQ.y*.20-t*.055)).r*.6+texture2D(uNoise,vec2(vQ.x*.4,vQ.y*.42-t*.10)).g*.4;float wd=.25+.75*vQ.y;float m=smoothstep(1.,.2,abs(vQ.x+(n-.5)*.9*vQ.y)/wd)*smoothstep(0.,.12,vQ.y)*smoothstep(1.,.35,vQ.y);
    col=(uFogHi*.55+torch(vW,vec3(0.,1.,0.))*.18+vec3(.02))*m*smoothstep(.35,.75,n)*.55;a=1.;}
  float dist=length(vW-uCam);col*=exp(-pow(dist*uFog*.7,1.3));if(vK>.5&&vK<2.5||vK<.5)col*=max(uGlow,.75);
  gl_FragColor=vec4(col,a);}`;

// ---------- shadow casters: the same shapes, depth only ----------
GLSL.castF='void main(){gl_FragColor=vec4(1.);}';
GLSL.castLeafF=`precision highp float;uniform sampler2D uAtlas;varying vec2 vUv;varying vec4 vC;void main(){if(vC.z<.5){vec2 dx=dFdx(vUv)*2048.,dy=dFdy(vUv)*2048.;float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));if(texture2D(uAtlas,vUv).a*(1.+lod*.22)<.40)discard;}gl_FragColor=vec4(1.);}`;
