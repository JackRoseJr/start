// Version 5: the light every place shares. Lit clouds, shafts through mist, blades of grass, mountains, glow and grade.
{
const swap=(k,a,b,n=1)=>{const s=GLSL[k],c=s.split(a).length-1;if(c<1||n&&c!=n)console.warn('light.js: '+k+' has '+c+' of '+a.slice(0,60));GLSL[k]=s.split(a).join(b)};

// ---------- sky ----------
swap('domeF','varying vec3 vD;void main(){',`varying vec3 vD;
float puff(vec2 p){vec2 q=p+(texture2D(uNoise,p*.21+.1).gr-.5)*.9;return texture2D(uNoise,q*.036+uTime*.0004).r*.60+texture2D(uNoise,q*.105+.3+uTime*.0006).r*.28+texture2D(uNoise,q*.33+.6).r*.12;}
// heaped cloud with a lit side, a shaded belly and a bright rim where the sun is behind it
vec3 clouds(vec3 V,vec3 base,float cover){
  float e=max(V.y,0.);vec2 cp=V.xz/(e+.16)*2.2;vec2 sd=normalize(uSunD.xz+vec2(.0001,.0002));float sun=smoothstep(.02,.5,uSunC.x);
  float n=puff(cp)+(texture2D(uNoise,cp*.62).g-.5)*.05+(texture2D(uNoise,cp*1.7).b-.5)*.022,th=mix(.62,.20,cover);float d=smoothstep(th,th+.13,n);
  float o=0.;for(int i=1;i<5;i++)o+=max(puff(cp+sd*.55*float(i))-th,0.);o*=.25;
  float thick=smoothstep(th+.02,th+.42,n);float lit=exp(-o*6.5);
  float mu=max(dot(V,uSunD),0.);vec3 hot=uSunC*(.36+.40*pow(mu,4.))+uSky*.52;vec3 belly=mix(uFogHi,uSky,.35)*mix(vec3(.80,.82,.87),vec3(.44,.47,.54),thick);
  vec3 c=mix(belly,hot,lit*mix(.35,1.,sun));c*=.90+.20*smoothstep(th,th+.5,puff(cp*1.9+5.));
  c+=uSunC*pow(mu,16.)*(1.-thick)*1.3;
  float fade=smoothstep(.01,.16,e);return mix(base,c,d*fade*.94);}
void main(){`);
swap('domeF','c=mix(c,uSky,smoothstep(.05,.6,e)*.7);c*=mix(.93+.12*cl,.70+.60*smoothstep(.25,.75,cc),uCloud*smoothstep(.02,.25,e));',
 'c=mix(c,uSky,smoothstep(.05,.6,e)*.7);float day=smoothstep(.10,.30,dot(uSky,vec3(.333)));c*=mix(1.,mix(.93+.12*cl,.70+.60*smoothstep(.25,.75,cc),uCloud*smoothstep(.02,.25,e)),1.-day*.75);');
swap('domeF','c=mix(c,uBlue,min(1.,uBlue.z*1.5)*smoothstep(.28,.62,cc*.6+e*.55)*smoothstep(-.02,.22,e));',
 `c=mix(c,uBlue*(1.05-.35*e),min(1.,uBlue.z*1.9)*smoothstep(-.03,.24,e));{float mu=max(dot(V,uSunD),0.);c+=uSunC*(pow(mu,900.)*9.+pow(mu,60.)*.30+pow(mu,9.)*.12)*smoothstep(-.02,.06,e);}
    if(day>.01&&uStars<.5&&uCloud>.02)c=mix(c,clouds(V,c,clamp(uCloud*.62+uRain*.42+.06*(1.-uBlue.z),0.,1.)),day);`);

// ---------- mountains: ribs of rock, snow that lies where it can ----------
{const s=GLSL.solidF,a=s.indexOf('else if(kd>20.5&&kd<21.5){'),b=s.indexOf('else if(kd>19.5&&kd<20.5){');
GLSL.solidF=s.slice(0,a)+`else if(kd>20.5&&kd<21.5){
    vec2 m0=vec2(vW.x,vW.z-uCam.z);float az=atan(m0.x,-m0.y);vec2 mz=vec2(az*170.,vW.y+length(m0)*.35);float hh=vW.y/max(vT.x,1.);
    vec4 g1=texture2D(uNoise,mz*.0045+sd),g2=texture2D(uNoise,mz*vec2(.022,.011)),g3=texture2D(uNoise,mz*vec2(.085,.040)),g4=texture2D(uNoise,mz*vec2(.26,.13));
    b=(vec2(g2.r,g2.g)-.5)*.85+(vec2(g3.g,g3.b)-.5)*.75+(vec2(g4.g,g4.r)-.5)*.35;
    float rib=1.-abs(g2.r*2.-1.),lay=texture2D(uNoise,vec2(mz.x*.003,mz.y*.050+g2.g*.4)).g;
    float slope=N.y+(g3.g-.5)*.26-(rib-.5)*.16;float sn=smoothstep(.0,.16,(hh-vT.y)*.95+(slope-.56)*.62+(g2.g-.5)*.20+(g4.g-.5)*.10);
    alb=vK.rgb*(.50+.65*lay)*(.70+.55*g3.g)*(.75+.45*rib);alb=mix(alb,vec3(dot(alb,vec3(.35,.5,.15))),.25);
    float fr=smoothstep(.40,.10,hh+(g2.r-.5)*.26+(.62-slope)*.35)*vK.a;alb=mix(alb,mix(vec3(.020,.042,.018),vec3(.075,.120,.036),g4.g)*(.55+.9*g3.b),fr);
    alb=mix(alb,vec3(.88,.91,.96)*(.86+.18*g3.b),sn*step(vT.y,.98));b*=1.-.45*sn;gloss=.04;}
  `+s.slice(b);}

// ---------- shafts of light: march through the mist and ask the shadow map who can see the sun ----------
GLSL.volF=GLSL.common.replace('#ifdef FRAG','#if 1').replace('#else\nfloat sunSh','#else\nfloat sunShX')+`varying vec2 vUv;uniform sampler2D tDepth;uniform mat4 uPI,uCW;uniform float uVol;
void main(){vec4 q=uPI*vec4(vec3(vUv,texture2D(tDepth,vUv).r)*2.-1.,1.);vec3 p=(uCW*vec4(q.xyz/q.w,1.)).xyz,r=p-uCam;float L=min(length(r),42.);r=normalize(r);
  float st=L/18.,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),g=0.,sk=0.;
  for(int i=0;i<18;i++){float t=st*(float(i)+j);vec3 w=uCam+r*t;vec3 s=(uShM*vec4(w,1.)).xyz;vec2 e=abs(s.xy-.5);float li=max(e.x,e.y)>.49||s.z>.999?.6:texture(uShadow,vec3(s.xy,s.z-.0008));
    float dn=.55+.9*texture2D(uNoise,w.xz*.045+vec2(uTime*.006,w.y*.05)).r;dn*=exp(-max(w.y-uCam.y,0.)*.05);g+=li*dn*exp(-t*uFog*.9);}
  float mu=dot(r,uSunD),ph=.18+.55*pow(max(mu*.5+.5,0.),3.)+.75*pow(max(mu,0.),10.);
  gl_FragColor=vec4(uSunC*g*st*uFog*uVol*ph,1.);}`;

// ---------- blades of grass, grown wherever the ground is green ----------
// a small map of the ground under your feet, seen from above: height, how green, how trodden, daylight
GLSL.plotV=GLSL.common+`attribute vec4 aG;varying vec4 vG;varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normal;vG=aG;gl_Position=projectionMatrix*viewMatrix*w;}`;
GLSL.plotF=GLSL.common+`uniform float uGrass,uLeafy;varying vec4 vG;varying vec3 vW,vN;void main(){vec2 p=vW.xz;vec4 n0=texture2D(uNoise,p*.045),n1=texture2D(uNoise,p*.21);
  float k=smoothstep(.30,.60,vG.x+(n1.g-.5)*.5);float ms=smoothstep(.40,.72,vG.z+(n1.b-.5)*.7+(n0.g-.5)*.5)*(1.-k);gl_FragColor=vec4(vW.y,ms*smoothstep(.72,.86,vN.y),k,vG.y);}`;
GLSL.bladeV=GLSL.common+`uniform float uWind;attribute vec4 aB;uniform highp sampler2D uPlot;uniform vec3 uPlotC;uniform vec4 uLawn;uniform float uR,uN,uFar;varying vec3 vW,vN;varying vec4 vB;varying float vT;
void main(){float id=float(gl_InstanceID);vec2 g=vec2(mod(id,uN),floor(id/uN)),st=vec2(2.*uR/uN);vec2 o=floor(uCam.xz/st)*st;vec2 c=(g-uN*.5)*st;vec2 cell=o+c;
  vec2 h=hash2(floor(cell/st+.5)*.731);float an=h.x*6.2832+aB.w*2.4,r=st.x*.85*sqrt(fract(aB.z*7.31+h.y));vec2 root=cell+(h-.5)*st+vec2(cos(an),sin(an))*r;
  vec2 u=(root-uPlotC.xz)/uPlotC.y*vec2(1.,-1.)+.5;vec4 m=texture2D(uPlot,u);float ed=max(abs(u.x-.5),abs(u.y-.5));
  float seed=hash1(root*3.17),d=length(root-uCam.xz);float keep=step(seed*.92+.06,m.g)*step(ed,.49)*(1.-smoothstep(uR*.80,uR*.98,d))*(uFar>.5?smoothstep(8.,12.,d):1.);
  float n=texture2D(uNoise,root*.11).r,n2=texture2D(uNoise,root*.6).g;float H=uLawn.x*(.45+.75*n+.35*n2)*(.65+.6*fract(seed*17.))*(.55+.45*m.g)*mix(1.,.55,smoothstep(.0,.4,m.b))*keep;
  float t=aB.y,a2=seed*6.2832+aB.z*9.;vec2 dir=vec2(cos(a2),sin(a2)),sid=vec2(-dir.y,dir.x);
  float gust=.5+.5*sin(uTime*.55+root.x*.12+root.y*.09+3.*texture2D(uNoise,root*.012+uTime*.008).r);float ben=(.18+.55*fract(seed*5.3))*t*t*H;vec2 wd=uWind*vec2(.8,.35)*(gust*.30+.05*sin(uTime*3.3+seed*40.))*t*t*H;
  vec2 xz=root+dir*ben+wd+sid*aB.x*(1.-pow(t,1.6)*.92)*uLawn.y*(uFar>.5?2.1:1.)*(.7+.6*fract(seed*11.));
  vec3 w=vec3(xz.x,m.r-.02+H*t*(1.-.20*fract(seed*5.3)),xz.y);if(H<.01)w=vec3(0.,-999.,0.);
  vec2 away=(root-uCam.xz)/max(d,.01);w.xz+=away*smoothstep(.55,.15,d)*H*t*.8;
  vN=normalize(vec3(dir.x*(.35+.5*t)+sid.x*aB.x*.5,1.,dir.y*(.35+.5*t)+sid.y*aB.x*.5));vW=w;vT=t;vB=vec4(n,fract(seed*23.),m.a,seed);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
GLSL.bladeF=GLSL.common+`uniform vec4 uLawn;uniform vec3 uLawnC,uLawnT;varying vec3 vW,vN;varying vec4 vB;varying float vT;
void main(){vec3 r=vW-uCam;float dist=length(r);vec3 V=r/dist,N=normalize(vN);vec3 al=mix(uLawnC,uLawnT,clamp(vT*.75+(vB.x-.5)*.7+(vB.y-.5)*.35,0.,1.));al*=.62+.62*vB.y;al=mix(al,al*vec3(1.5,1.12,.55),step(.90,vB.w)*.8);
  float ao=mix(.30,1.,smoothstep(.0,.75,vT));float sh=1.;if(uShP.x>.01||uShP.y>.01)sh=shCast(vW,N,uShP.x>.01?uShP.z*uShP.w:.011,5);float sk=uShP.y<.01?1.:mix(1.,1.-uShP.y*.7,1.-sh);
  vec3 L=ambient(N)*sk*ao*vB.z;float s2=uShP.x>.01?mix(1.,sh,uShP.x)*1.2:1.;if(uSunC.x>.001){float dp=dapple(vW)*s2;L+=uSunC*dp*ao*(max(dot(N,uSunD),0.)*.75+.10);L+=uSunC*dp*pow(max(dot(V,uSunD),0.),3.)*vT*1.5*vec3(1.05,1.,.40);}
  if(uGlow>.01)for(int i=0;i<NL;i++){vec3 l=uLamp[i].xyz-vW;float q=dot(l,l);L+=uLamp[i].w*uLampC[i]*(max(dot(N,l/sqrt(q)),0.)*.6+.3)*ao*5.2/(2.2+q);}
  if(uTorch>.01){float d2=dist,cn=smoothstep(.80,.985,dot(V,uFwd))+.12*smoothstep(.45,.9,dot(V,uFwd));L+=uTorch*vec3(1.,.90,.74)*cn*.8*ao*5./(1.+d2*d2*.10);}
  L+=uSky*vec3(.6,.9,.3)*.10*vT;vec3 c=al*L;float F=pow(1.-max(dot(N,-V),0.),4.);c+=env(reflect(V,N),.4)*F*(.05+.10*uWet)*ao*vT;
  c=mix(c,c*.5+vec3(.78,.83,.90)*L*.6,uSnow*smoothstep(.5,1.,vT));gl_FragColor=vec4(applyFog(c,vW),1.);}`;

// ---------- contact shadows read each point of the depth picture dead centre ----------
swap('aoF','vec3 P(vec2 u){float d=','vec3 P(vec2 u){vec2 z=.5/uRes;u=(floor(u/z+.01)+.5)*z;float d=');

// ---------- finish: glow in layers, shafts, clarity, a richer curve ----------
swap('finalF','uniform sampler2D tA,tAO,tB,tDepth,tR;','uniform sampler2D tA,tAO,tB,tDepth,tR,tV;uniform float uVolOn,uClear,uGlowK,uWarm,uCon;uniform vec4 uLook;uniform vec3 uTintA,uTintB;');
swap('finalF','vec3 b=texture2D(tB,uv).rgb;\n  c=mix(c,b,mix(mix(.13,.055,step(.01,uSharp)),.32,L.z));\n  c+=max(b-.55,0.)*.16;',
`vec3 b=texture2D(tB,uv).rgb;c=mix(c,b,mix(.02,.32,L.z));
  if(uVolOn>.5){vec2 px=1.5/uRes;vec3 v=texture2D(tV,uv+px).rgb+texture2D(tV,uv-px).rgb+texture2D(tV,uv+px*vec2(-1.,1.)).rgb+texture2D(tV,uv+px*vec2(1.,-1.)).rgb+texture2D(tV,uv).rgb*2.;c+=v/6.;}
  {float lc=dot(c,vec3(.3,.55,.15)),lb=dot(textureLod(tB,uv,2.).rgb,vec3(.3,.55,.15));c*=clamp(1.+(lc-lb)/(lb+.12)*uClear,.72,1.45);}
  {vec3 g=vec3(0.);g+=max(textureLod(tB,uv,0.).rgb-.75,0.)*.34;g+=max(textureLod(tB,uv,2.).rgb-.65,0.)*.30;g+=max(textureLod(tB,uv,3.6).rgb-.55,0.)*.26;g+=max(textureLod(tB,uv,5.).rgb-.5,0.)*.22;c+=g*uGlowK;}`);
swap('finalF','c=mix(c,c*vec3(.94,1.01,1.02)+vec3(0.,.004,.006),1.-l);',
`{float s=l*l*(3.-2.*l);vec3 k=c*c*(3.-2.*c);c=mix(c,k,uCon);float sa=max(max(c.r,c.g),c.b)-min(min(c.r,c.g),c.b);float l2=dot(c,vec3(.25,.65,.10));c=mix(vec3(l2),c,1.+uLook.x*(1.-sa));
  c*=mix(uTintA,uTintB,s);c+=(1.-l)*(1.-l)*(uTintA-1.)*.035;c=max(c,0.);}`);

swap('finalF','uniform vec4 uLook;','uniform vec4 uLook,uFx,uDof,uMono;uniform float uStyle;');
swap('finalF','  // wide-lens smear toward the edges','  if(uStyle>.5&&uStyle<1.5){vec2 g=uRes/max(3.,uRes.y/190.);uv=(floor(uv*g)+.5)/g;}\n  // wide-lens smear toward the edges');
swap('finalF','  if(uAO>.5){float d=texture2D(tDepth,uv).r;',`  if(uStyle>1.5&&uStyle<2.5){vec2 px=vec2(uRes.y/uRes.x,1.)*.0024;vec3 best=c;float bv=9.; // watercolour: the calmest of four neighbourhoods
    for(int q=0;q<4;q++){vec2 sg=vec2(q==0||q==2?-1.:1.,q<2?-1.:1.);vec3 m=vec3(0.);float m2=0.;for(int i=0;i<3;i++)for(int k=0;k<3;k++){vec3 t=min(texture2D(tA,uv+sg*px*vec2(float(i),float(k))).rgb,vec3(3.));m+=t;float l=dot(t,vec3(.3,.6,.1));m2+=l*l;}m/=9.;float l=dot(m,vec3(.3,.6,.1)),v=m2/9.-l*l;if(v<bv){bv=v;best=m;}}
    c=best*(.9+.22*h1(floor(vUv*uRes/2.)));}
  if(uDof.y>.001){vec4 zf=uPI*vec4(0.,0.,texture2D(tDepth,uv).r*2.-1.,1.);float z0=-zf.z/zf.w,co=clamp(abs(1./uDof.x-1./z0)*uDof.y*uDof.x,0.,1.);vec3 s=c;float w=1.;float a=h1(vUv*uRes)*6.28;for(int i=1;i<26;i++){float fi=float(i),r=sqrt(fi/26.)*.020*uDof.y;vec2 o=vec2(cos(a),sin(a))*r*vec2(uRes.y/uRes.x,1.);a+=2.39996;vec4 zq=uPI*vec4(0.,0.,texture2D(tDepth,uv+o).r*2.-1.,1.);float z1=-zq.z/zq.w,c1=clamp(abs(1./uDof.x-1./z1)*uDof.y*uDof.x,0.,1.);float ww=z1>z0?min(co,c1):c1;ww=smoothstep(sqrt(fi/26.)-.12,sqrt(fi/26.)+.02,max(ww,co*step(z1,z0+.5)*0.+ww));s+=min(texture2D(tA,uv+o).rgb,vec3(6.))*ww;w+=ww;}c=s/w;}
  if(uStyle>6.5&&uStyle<7.5){float gr=clamp((c.g-max(c.r*.92,c.b))*5./(c.g+.02),0.,1.);c=mix(c,vec3(c.g*1.9,c.r*.75+c.g*.25,c.g*.85+c.b*.4),gr);}
  if(uAO>.5){float d=texture2D(tDepth,uv).r;`);
swap('finalF','  c*=1.-.55*smoothstep(.12,.62,e);','  c*=1.-.55*smoothstep(.12,.62,e);c*=mix(1.,smoothstep(.85,.10,dot(vUv-.5,vUv-.5)*2.1),uFx.x);');
const e=GLSL.finalF.lastIndexOf('  gl_FragColor=vec4(c,1.);}');GLSL.finalF=GLSL.finalF.slice(0,e)+`
  {float g=dot(c,vec3(.28,.62,.10));c=mix(c,mix(g*uMono.rgb,vec3(g),.25*g),uMono.a);c=mix(c,c*(1.-uFx.z)+uFx.z*vec3(.93,.90,.86),.42);}
  if(uStyle>2.5&&uStyle<3.5){vec2 px=1.4/uRes;float E=0.;for(int i=0;i<4;i++){vec2 o=i==0?vec2(px.x,0.):i==1?vec2(-px.x,0.):i==2?vec2(0.,px.y):vec2(0.,-px.y);vec4 a=uPI*vec4(0.,0.,texture2D(tDepth,uv).r*2.-1.,1.),b2=uPI*vec4(0.,0.,texture2D(tDepth,uv+o).r*2.-1.,1.);float za=-a.z/a.w,zb=-b2.z/b2.w;E+=smoothstep(.03,.10,abs(za-zb)/min(za,zb));}
    float l=dot(c,vec3(.3,.6,.1)),hx=step(.5,fract((vUv.x*uRes.x+vUv.y*uRes.y)/6.))*smoothstep(.30,.12,l)*.55;vec3 pap=vec3(.955,.935,.89)*(1.-.03*h1(floor(vUv*uRes/2.)));vec3 wash=mix(pap,floor(c*5.+.5)/5.,.42);c=mix(wash,vec3(.09,.10,.13),clamp(E*.6+hx,0.,1.));}
  if(uStyle>3.5&&uStyle<4.5){float sz=max(4.,uRes.y/150.);vec2 p=mat2(.82,.57,-.57,.82)*(vUv*uRes)/sz,f=fract(p)-.5;float l=dot(c,vec3(.3,.6,.1));vec3 flat_=clamp(floor(c*4.+.6)/4.*1.12,0.,1.);c=mix(flat_,flat_*.45,smoothstep(.05,-.05,length(f)-sqrt(1.-l)*.62));}
  if(uStyle>4.5&&uStyle<5.5){float t=floor(uTime*14.);float g=dot(c,vec3(.3,.6,.1));c=vec3(1.05,.92,.72)*pow(g,.92)*(.93+.09*h1(vec2(t,2.)));float sx=h1(vec2(floor(t/3.),7.));c+=.22*smoothstep(.0012,.0,abs(vUv.x-sx))*step(.5,h1(vec2(t,5.)));c+=(h1(vUv*uRes+t)-.5)*.13;c*=1.-.7*smoothstep(.12,.55,dot(vUv-.5,vUv-.5));}
  if(uStyle>5.5&&uStyle<6.5){float g=dot(c,vec3(.35,.55,.10));g=pow(g/(g+.12),1.6)*1.1;c=vec3(.16,1.,.36)*g*1.05*(.90+.10*step(.5,fract(vUv.y*uRes.y/4.)))+(h1(vUv*uRes+uTime)-.5)*.10;c*=smoothstep(.36,.20,dot((vUv-.5)*vec2(uRes.x/uRes.y*.72,1.),(vUv-.5)*vec2(uRes.x/uRes.y*.72,1.)));}
  if(uStyle>.5&&uStyle<1.5)c=floor(c*14.+.5)/14.;
  c+=(h1(vUv*uRes*.7+fract(uTime*7.))-.5)*uFx.y*.22;
  gl_FragColor=vec4(clamp(c,0.,1.),1.);}`;
}
