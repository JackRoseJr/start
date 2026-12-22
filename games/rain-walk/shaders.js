// All GLSL for the walk. Colours are linear; tone mapping happens in FINAL.
const GLSL = {};

GLSL.common = `
precision highp float;
uniform float uTime,uRain,uFog,uTorch,uWet,uGlow,uOpen;
uniform vec4 uLamp[3];
uniform vec3 uCam,uFwd,uSky,uFogLo,uFogHi,uGnd;
uniform sampler2D uNoise;
float hash1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 hash2(vec2 p){return vec2(hash1(p),hash1(p+17.17));}
vec3 fogColor(vec3 V){
  float u=smoothstep(-.12,.6,V.y);
  vec3 c=mix(uFogLo,uFogHi,u);
  return c*(1.+.22*V.x);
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
const vec3 LAMP=vec3(1.,.66,.34);
vec3 lampHalo(vec3 V,float dist){
  vec3 h=vec3(0.);if(uGlow<.01)return h;
  for(int i=0;i<3;i++){vec3 l=uLamp[i].xyz-uCam;float t=clamp(dot(l,V),0.,dist);float d=length(V*t-l);
    h+=uLamp[i].w*LAMP*(.010/(.02+d*d)+.012/(.6+d))*exp(-length(l)*.04);}
  return h;}
vec3 lampSpec(vec3 w,vec3 R,float pw){
  vec3 h=vec3(0.);if(uGlow<.01)return h;
  for(int i=0;i<3;i++){vec3 l=uLamp[i].xyz-w;float d=length(l);h+=uLamp[i].w*LAMP*pow(max(dot(R,l/d),0.),pw)*10./(4.+d);}
  return h;}
vec3 torch(vec3 w,vec3 N){
  vec3 g=vec3(0.);
  if(uGlow>.01)for(int i=0;i<3;i++){vec3 l=uLamp[i].xyz-w;float q=dot(l,l);g+=uLamp[i].w*LAMP*(max(dot(N,l/sqrt(q)),0.)*.8+.2)*11./(3.+q);}
  if(uTorch<.01)return g;
  vec3 r=w-uCam;float d=length(r);r/=d;
  float c=dot(r,uFwd);
  float cone=smoothstep(.80,.985,c)+.12*smoothstep(.45,.9,c);
  return g+uTorch*vec3(1.,.90,.74)*cone*(max(dot(N,-r),0.)*.75+.25)*5./(1.+d*d*.10);
}
vec3 applyFog(vec3 c,vec3 w){
  vec3 r=w-uCam;float dist=length(r);vec3 V=r/max(dist,.001);
  float n=texture2D(uNoise,w.xz*.011+vec2(uTime*.005,uTime*.009)+w.y*.021).r;
  float dens=uFog*(.45+1.15*n)*mix(.85,1.7,smoothstep(1.,15.,w.y));
  float f=1.-exp(-pow(dist*dens,1.25));
  vec3 fc=fogColor(V);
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
precision highp float;varying vec2 vUv;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){return vec2(h1(p),h1(p+17.17));}
float vn(vec2 p,float per){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  float a=h1(mod(i,per)),b=h1(mod(i+vec2(1,0),per)),c=h1(mod(i+vec2(0,1),per)),d=h1(mod(i+vec2(1,1),per));
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
float fbm(vec2 p,float per){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p,per);p=p*2.+0.;per*=2.;a*=.5;}return s/.984;}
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
    float r=1.-abs(fbm(u*9.,9.)*2.-1.);return w*.9+r*.45+cr*.05+fbm(u*34.,34.)*.24;}
  void main(){float e=1./1024.;vec2 x=vec2(e,0.),y=vec2(0.,e);
    vec2 a=vec2(A(vUv-x)-A(vUv+x),A(vUv-y)-A(vUv+y))*38.;
    vec2 b=vec2(B(vUv-x)-B(vUv+x),B(vUv-y)-B(vUv+y))*22.;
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
  else{float e=1./1024.;vec2 x=vec2(e,0.),y=vec2(0.,e);
    vec2 a=vec2(G(vUv-x).a-G(vUv+x).a,G(vUv-y).a-G(vUv+y).a)*11.;
    gl_FragColor=vec4(clamp(a*.5+.5,0.,1.),0.,1.);}
}`;

// ---------- ground ----------
GLSL.groundV=GLSL.common+`
attribute vec4 aG;varying vec4 vG;varying vec3 vW,vN;
void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normal;vG=aG;gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.groundF=GLSL.common+`
uniform sampler2D uClay,uFloor,uClayN,uFloorN,uNrm;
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
  float k=smoothstep(.35,.65,path+(clay.a-fl.a)*.9+(n1.g-.5)*.5);
  vec3 alb=mix(fl.rgb*fl.rgb,clay.rgb*clay.rgb,k);
  float h=mix(fl.a,clay.a,k);
  vec2 bump=mix(nf,nc,k);
  // clay swings between brick red and grey-brown along the trail
  alb=mix(alb,alb*vec3(.62,.80,1.05),smoothstep(.35,.75,n0.r)*k*.8);
  float ms=smoothstep(.45,.75,moss+(n1.b-.5)*.7+(n0.g-.5)*.5)*(1.-k*.75);
  alb=mix(alb,vec3(.055,.105,.016)*(.45+1.1*n1.b),ms*.85);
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
  alb=mix(alb,vec3(.150,.092,.056),pud*.72);
  alb*=mix(1.,.6,under);
  vec3 L=ambient(N)*shade*mix(.55+.75*h,1.,pud)+torch(vW,N);
  vec3 col=alb*L;
  float NoV=max(dot(N,-V),0.);
  float rough=mix(.55,.03,pud);
  float F=.035+.965*pow(1.-NoV,5.);
  F*=mix(mix(.10,.62,k)*(1.-ms*.8),1.,pud)*uWet;
  vec3 R=reflect(V,N);R.y=abs(R.y);
  col+=env(R,rough)*F*mix(shade,1.,.5);
  col+=uTorch*pow(NoV,40.)*pud*.25;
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
uniform sampler2D uNrm;
varying vec3 vW,vN,vO,vI,vS;
void main(){
  vec3 V=normalize(vW-uCam);vec3 N0=normalize(vN);
  vec3 bw=pow(abs(N0),vec3(4.));bw/=bw.x+bw.y+bw.z;
  float sc=.55;vec3 q=vO*sc+vI.y*7.;
  vec2 a=texture2D(uNrm,q.zy).ba*2.-1.,b=texture2D(uNrm,q.xz).ba*2.-1.,c=texture2D(uNrm,q.xy).ba*2.-1.;
  vec3 bump=vec3(0.,a.y,a.x)*bw.x+vec3(b.x,0.,b.y)*bw.y+vec3(c.x,c.y,0.)*bw.z;
  vec4 n=texture2D(uNoise,q.zy*.7)*bw.x+texture2D(uNoise,q.xz*.7)*bw.y+texture2D(uNoise,q.xy*.7)*bw.z;
  vec4 m=texture2D(uNoise,vW.xz*.9+vW.y*.4);
  vec3 N=normalize(N0+bump*.75);
  float moss=smoothstep(.42,.72,vI.z*1.05-.35+N0.y*.30+(n.r-.5)*.9+(m.g-.5)*.35);
  vec3 alb=mix(vec3(.035,.030,.027),vec3(.135,.110,.092),n.g*n.g*1.3);
  alb=mix(alb,vec3(.16,.075,.042),smoothstep(.55,.85,n.r)*.45*vI.y);
  alb*=mix(1.,.7,uWet);
  vec3 mc=mix(vec3(.030,.060,.008),vec3(.125,.195,.022),m.b*.75+n.b*.45);
  alb=mix(alb,mc,moss);
  N=normalize(mix(N,normalize(N0+(m.xyz-.5)*1.1+bump*.35),moss));
  float ground=smoothstep(-.45,.25,vO.y/max(vS.y,.01));
  vec3 L=ambient(N)*vI.x*mix(.38,1.,ground)+torch(vW,N);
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
void main(){
  mat4 im=modelMatrix*instanceMatrix;vec4 w=im*vec4(position,1.);
  float ph=dot(w.xz,vec2(.7,.9));
  float s=aC.y;
  float gust=.5+.5*sin(uTime*.23+w.x*.05+w.z*.03);
  w.x+=s*(sin(uTime*.9+ph)*.05*(.4+gust)+sin(uTime*7.3+ph*5.)*.010*uRain);
  w.y+=s*(sin(uTime*8.7+ph*9.+uv.x*4.)*.013*uRain);
  w.z+=s*sin(uTime*.7+ph*1.3)*.045*(.4+gust);
  vW=w.xyz;vN=mat3(im)*normal;vI=instanceColor;vUv=uv;vC=aC;vO=position;
  gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.leafF=GLSL.common+`
uniform sampler2D uAtlas,uNrm;
varying vec3 vW,vN,vI;varying vec2 vUv;varying vec4 vC;varying vec3 vO;
void main(){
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
  }else{
    a=t.a*(1.+lod*.28);
    a*=smoothstep(.28,.75,dist);
#ifdef A2C
    a=clamp((a-.42)/max(fwidth(a),.0001)+.5,0.,1.);if(a<.03)discard;
#else
    if(a<.42)discard;
#endif
    vec3 tint=mix(vec3(.80,.98,.92),vec3(1.22,1.10,.72),fract(vI.y+vC.w*.35));
    alb=t.rgb*tint;alb=mix(vec3(dot(alb,vec3(.3,.6,.1))),alb,.80)*.86;gloss=vI.z;trans=.45;
    if(dot(N,V)>0.)N=mix(N,-N,.35);
    N=normalize(N);
  }
  float lit=vC.x*vI.x;lit*=mix(1.,.55+.9*texture2D(uNoise,vW.xz*.23+vW.y*.17).r,1.-vC.z);
  vec3 L=ambient(N)*lit;
  L+=uSky*vec3(.75,1.,.35)*trans*max(0.,V.y*.7+.25)*lit;
  L+=torch(vW,N);
  vec3 col=alb*L;
  float lum=dot(t.rgb,vec3(.3,.6,.1));
  vec3 Ng=normalize(N+(vec3(t.g,t.r,t.b)*3.-.6)*.35);
  float F=.03+.6*pow(1.-abs(dot(Ng,V)),5.);
  col+=env(reflect(V,Ng),.35)*F*gloss*lit*uWet*.55;
  gl_FragColor=vec4(applyFog(col,vW),a);
}`;

// ---------- river ----------
GLSL.riverV=GLSL.common+`
attribute vec4 aR;varying vec4 vR;varying vec3 vW;
void main(){vec4 w=modelMatrix*vec4(position,1.);
  vec2 f=vec2(aR.x,aR.y+uTime*2.1);
  float a=texture2D(uNoise,f*vec2(.06,.035)).r-.5;
  w.y+=a*.26*smoothstep(.0,.5,aR.z)*(.6+aR.w);
  vR=aR;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.riverF=GLSL.common+`
uniform sampler2D uNrm;uniform vec3 uDeep;
varying vec4 vR;varying vec3 vW; // lateral metres, trail metres, depth, foam
void main(){
  vec3 V=normalize(vW-uCam);float dist=length(vW-uCam);
  float T=uTime;vec2 f=vR.xy;
  float wob=(texture2D(uNoise,vec2(f.x*.05,(f.y+T*.7)*.03)).g-.5)*2.4;
  vec2 p1=vec2(f.x+wob,f.y+T*2.0),p2=vec2(f.x-wob*.6,f.y+T*3.1);
  vec2 n1=texture2D(uNrm,p1*vec2(.20,.085)).rg*2.-1.;
  vec2 n2=texture2D(uNrm,p2*vec2(.47,.21)+.4).rg*2.-1.;
  vec2 n3=texture2D(uNrm,p1*vec2(1.1,.6)+.1).rg*2.-1.;
  float still=smoothstep(.02,.45,vR.z);
  float chop=mix(.25,1.,still)*(.55+vR.w*.8);
  vec2 n=(n1*.9+n2*.6+n3*.30)*chop;
  n+=ripples(vW.xz*3.6,uRain)*.30*smoothstep(16.,4.,dist);
  vec3 N=normalize(vec3(n.x*.42,1.,n.y*.42));
  N=normalize(mix(N,vec3(0.,1.,0.),smoothstep(10.,70.,dist)*.6));
  float reach=texture2D(uNoise,vec2(.31,f.y*.0045)).r;
  vec3 mud=vec3(.205,.150,.098),deep=uDeep;
  float murk=smoothstep(.45,.75,reach+(texture2D(uNoise,p1*vec2(.03,.008)).r-.5)*.5);
  vec3 body=mix(mix(deep,mud*.9,murk),mud,smoothstep(.55,.08,vR.z)*.85);
  body*=.75+.7*smoothstep(-.6,.7,n1.x+n2.y*.6);
  vec3 col=body*(ambient(vec3(0.,1.,0.))*.95+torch(vW,N));
  float NoV=max(dot(N,-V),0.02);
  float F=.02+.98*pow(1.-NoV,5.);
  vec3 R=reflect(V,N);R.y=abs(R.y)+.02;
  col=mix(col,env(normalize(R),.18),F*.85);
  // broken water: streaks drawn out along the current, thick below rocks
  float s1=texture2D(uNoise,p1*vec2(.16,.030)).r,s2=texture2D(uNoise,p2*vec2(.52,.11)).g,s3=texture2D(uNoise,p2*vec2(1.5,.55)).b;
  float ft=s1*.50+s2*.36+s3*.24;
  float th=.80-vR.w*.33;
  float foam=smoothstep(th,th+.13,ft)*smoothstep(.0,.12,vR.z);
  float lace=smoothstep(.25,.75,s3+s2*.3);
  foam*=mix(.45,1.,lace);
  float shore=smoothstep(.16,.03,vR.z)*smoothstep(.42,.6,s2*.6+s3*.5)*.55;
  foam=max(foam,shore);
  col=mix(col,(ambient(vec3(0.,1.,0.))+torch(vW,N))*vec3(.72,.76,.74),foam*.85);
  float al=smoothstep(.0,.30,vR.z)*.90+foam;
  al=max(al,F*smoothstep(.0,.05,vR.z));
  gl_FragColor=vec4(applyFog(col,vW),clamp(al,0.,1.));
}`;

// ---------- backdrop: ghosted trunks in the fog ----------
GLSL.domeV=`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`;
GLSL.domeF=GLSL.common+`varying vec3 vD;void main(){
  vec3 V=normalize(vD);vec3 c=fogColor(V);
  float az=atan(V.x,-V.z);
  float e=V.y;
  float t=texture2D(uNoise,vec2(az*1.27,.13+e*.05)).g,t2=texture2D(uNoise,vec2(az*.6+.4,e*.55)).r;
  float trees=smoothstep(.45,.7,t*.6+t2*.5)*smoothstep(.75,.1,e);
  c*=1.-.16*trees;
  float leaf=texture2D(uNoise,vec2(az*.8,e*1.3)).r*.6+texture2D(uNoise,vec2(az*2.9,e*4.)).g*.4;
  c=mix(c,uSky*.98,smoothstep(.25,.9,e)*.55);
  c=mix(c,uFogLo*.55,smoothstep(.50,.66,leaf)*smoothstep(.35,.8,e)*.5);
  if(uOpen>.01){ // village: two ridgelines behind the mist, no canopy
    c=fogColor(V);float r1=.10+.16*texture2D(uNoise,vec2(az*.16+.2,.3)).r+.02*texture2D(uNoise,vec2(az*1.3,.6)).g,r2=.03+.13*texture2D(uNoise,vec2(az*.32+.6,.8)).r+.03*texture2D(uNoise,vec2(az*2.1,.1)).g;
    float cl=texture2D(uNoise,vec2(az*.3+uTime*.0012,e*.9)).r;
    c=mix(c,uSky,smoothstep(.05,.6,e)*.7);c*=.93+.12*cl;
    float hide=smoothstep(.75,.3,cl+uFog*9.);
    c=mix(c,mix(uFogLo,uFogHi,.62)*vec3(.92,1.,1.03),smoothstep(r1+.012,r1-.012,e)*.42*hide);
    c=mix(c,mix(uFogLo,uFogHi,.38)*vec3(.92,1.,.98),smoothstep(r2+.01,r2-.01,e)*.5);
    c+=lampHalo(V,60.);}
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
  vA*=step(.05,ca.w)*step(.05,cb.w);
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
uniform sampler2D tA,tAO,tB,tDepth;uniform mat4 uPI;uniform vec2 uRes;uniform float uTime,uLens,uAO,uExp,uSpeed,uTorch,uSat;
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
  vec2 st=q*e*uSpeed*.085;
  vec3 c=vec3(0.);float j=h1(vUv*uRes+fract(uTime));
  for(int i=0;i<5;i++)c+=min(texture2D(tA,uv-st*((float(i)+j)/5.)).rgb,vec3(4.));c/=5.;
  if(uAO>.5){float d=texture2D(tDepth,uv).r;vec4 z=uPI*vec4(0.,0.,d*2.-1.,1.);float zz=-z.z/z.w;
    vec2 px=1.6/uRes;float ao=(texture2D(tAO,uv+px*vec2(1.,.4)).r+texture2D(tAO,uv+px*vec2(-.4,1.)).r+texture2D(tAO,uv+px*vec2(-1.,-.4)).r+texture2D(tAO,uv+px*vec2(.4,-1.)).r)*.25;
    c*=mix(1.,ao,exp(-zz*.055));}
  vec3 b=texture2D(tB,uv).rgb;
  c=mix(c,b,mix(.13,.32,L.z));
  c+=max(b-.55,0.)*.16;
  c*=1.+L.z*.10-L.z*max(0.,L.y)*.28;
  c*=uExp;
  c*=1.-.55*smoothstep(.12,.62,e);
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  float l=dot(c,vec3(.25,.65,.10));c=max(mix(vec3(l),c,uSat),0.);
  c=mix(c,c*vec3(.94,1.01,1.02)+vec3(0.,.004,.006),1.-l);
  c=pow(clamp(c,0.,1.),vec3(1./2.2));
  c+=(h1(vUv*uRes+uTime)-.5)*.018;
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
  vec3 col=alb*(ambient(N)*vG.y*(.7+.4*h)+torch(vW,N));
  float NoV=max(dot(N,-V),0.);float F=.03+.97*pow(1.-NoV,5.);F*=mix(.50,1.,pud)*uWet*(1.-out_*.55);
  vec3 R=reflect(V,N);R.y=abs(R.y);
  col+=env(R,mix(.45,.05,pud))*F*mix(vG.y,1.,.4);
  col+=lampSpec(vW,R,mix(24.,160.,pud))*(.05+F)*mix(.35,1.3,pud);
  gl_FragColor=vec4(applyFog(col,vW),1.);
}`;

// ---------- buildings and street things ----------
GLSL.solidV=GLSL.common+`attribute vec4 aT,aK;varying vec4 vT,vK;varying vec3 vW,vN;
void main(){vec4 w=modelMatrix*vec4(position,1.);float kd=aT.z;
  if(kd>10.5){float s=sin(uTime*2.1+aT.x*3.+w.z)*.05*aT.x;w.xyz+=normal*s;} // cloth
  vW=w.xyz;vN=normal;vT=aT;vK=aK;gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.solidF=GLSL.common+`
uniform sampler2D uNrm;varying vec4 vT,vK;varying vec3 vW,vN;
// kinds: 0 paint 1 plaster 2 brick 3 roof tile 4 corrugated 5 planks 6 glass 7 concrete 8 lamp 9 dark inside 10 metal gate 11 cloth
void main(){
  vec3 V=normalize(vW-uCam);float dist=length(vW-uCam);vec3 N=normalize(vN);if(dot(N,V)>0.)N=-N;
  float kd=floor(vT.z+.5),sd=vT.w;vec2 u=vT.xy;
  vec3 up=abs(N.y)>.9?vec3(0.,0.,1.):vec3(0.,1.,0.);vec3 Tn=normalize(cross(up,N)),B=cross(N,Tn);
  vec2 wp=abs(N.y)>.7?vW.xz:vec2(dot(vW,Tn),vW.y);
  vec4 n0=texture2D(uNoise,wp*.07+sd),n1=texture2D(uNoise,wp*.31+sd),n2=texture2D(uNoise,wp*1.7);
  vec3 alb=vK.rgb;vec2 b=vec2(0.);float gloss=.12,rough=.5;vec3 emit=vec3(0.);float fd=smoothstep(8.,30.,dist);
  if(kd<.5){gloss=.55;rough=.3;alb*=.85+.25*n1.g;}
  else if(kd<1.5||kd>6.5&&kd<7.5){
    alb*=.80+.34*n1.r;b=(texture2D(uNrm,wp*.8).ba*2.-1.)*.16;
    // rain streaks from the top, splash and algae at the foot
    float st=texture2D(uNoise,vec2(wp.x*.42+sd,wp.y*.045)).g*.6+texture2D(uNoise,vec2(wp.x*1.3+sd,wp.y*.09)).r*.4;
    alb*=1.-.34*smoothstep(.46,.80,st)*smoothstep(.2,2.6,u.y+n1.g);
    float foot=smoothstep(.85,.0,u.y+(n1.g-.5)*.8);alb=mix(alb,alb*vec3(.42,.40,.33),foot*.75);
    alb=mix(alb,vec3(.040,.060,.022),smoothstep(.55,.85,n0.g+foot*.45)*.55);
    alb*=mix(1.,.72,smoothstep(.45,.7,n0.r)*uWet);gloss=.22+.2*smoothstep(.45,.7,n0.r);
  }else if(kd<2.5){vec2 q=u/vec2(.23,.075);q.x+=.5*mod(floor(q.y),2.);vec2 c=floor(q),f=fract(q)-.5;float r=hash1(c+sd);
    float m=max(smoothstep(.44,.48,abs(f.x)),smoothstep(.34,.44,abs(f.y)));
    alb=mix(alb*(.55+.75*r)*(.8+.4*n2.g),vec3(.21,.195,.175)*(.7+.5*n2.b),m);b=vec2(smoothstep(.36,.5,abs(f.x))*sign(f.x),smoothstep(.25,.5,abs(f.y))*sign(f.y))*.5*(1.-m)*(1.-fd);
    alb=mix(alb,vec3(.045,.07,.02),smoothstep(.6,.85,n0.g+.35*smoothstep(1.,0.,u.y))*.6);alb*=mix(1.,.65,uWet);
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
  N=normalize(N+Tn*b.x+B*b.y);
  float eave=mix(1.,vK.a,.95);
  vec3 L=ambient(N)*eave+torch(vW,N);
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
  gl_FragColor=vec4(applyFog(mix(uFogHi,uSky,.8)*1.12+torch(vW,normalize(uCam-vW))*.35,vW),clamp(a,0.,1.)*mix(.46,.30,smoothstep(1.,14.,length(vW-uCam))));
}`;
