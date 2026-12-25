// Shared GLSL: the two hours, their light, shadows, fog and sky.
export const NL = 14;
export const COMMON = /* glsl */`
#define PI 3.14159265
struct Hour { vec3 sunDir; vec3 sunCol; vec3 backDir; vec3 backCol; vec3 up; vec3 hor; vec3 gnd; vec3 top; vec3 bot; vec3 fog; vec4 fogP; float night; float block; float dawn; float dusk; vec2 sunP; vec2 moonP; float flash; };
uniform Hour H[2];
uniform vec4 uWave;      // centre xy (pixels / height), radius, mode 0 none 1 circle 2 line
uniform vec2 uLine; uniform vec2 uRes; uniform float uTime;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
float waveD(){ if(uWave.w<.5) return -1e3; vec2 q=gl_FragCoord.xy/uRes.y-uWave.xy;
  if(uWave.w>1.5) return dot(q,uLine)+(fbm(gl_FragCoord.xy/uRes.y*9.+uTime*.25)-.47)*.035;
  float a=atan(q.y,q.x); return length(q)-uWave.z+(vn(vec2(a*14.,uTime*3.))+vn(vec2(a*41.,uTime*5.))*.5-.75)*.022; }
`;
export const LIGHT = /* glsl */`
uniform highp sampler2DShadow sN0, sF0, sN1, sF1; uniform mat4 uSN[2]; uniform mat4 uSF[2]; uniform vec2 uSP;
uniform vec4 LP[${NL}]; uniform vec3 LC[${NL}]; uniform int LN; uniform vec3 uEye; uniform float uFocus;
float tap9(highp sampler2DShadow s, vec3 p, float px){ float r=0.; float a=h21(gl_FragCoord.xy)*6.283; mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a))*px;
  r+=texture(s,vec3(p.xy+m*vec2(.0,.25),p.z));r+=texture(s,vec3(p.xy+m*vec2(-.75,.3),p.z));r+=texture(s,vec3(p.xy+m*vec2(.6,-.55),p.z));r+=texture(s,vec3(p.xy+m*vec2(-.35,-.8),p.z));
  r+=texture(s,vec3(p.xy+m*vec2(.85,.45),p.z));r+=texture(s,vec3(p.xy+m*vec2(-.15,1.1),p.z));r+=texture(s,vec3(p.xy+m*vec2(1.25,-.1),p.z));r+=texture(s,vec3(p.xy+m*vec2(-1.2,-.45),p.z)); return r/8.; }
float shadowAt(vec3 wp, vec3 n, int h){
  vec3 q=wp+n*.075; vec4 c=(h==0?uSN[0]:uSN[1])*vec4(q,1.); vec3 p=c.xyz*.5+.5; vec2 e=min(p.xy,1.-p.xy); float k=smoothstep(0.,.05,min(e.x,e.y)); float s=1.;
  if(k>0.&&p.z<1.){ p.z-=.0014; s=h==0?tap9(sN0,p,uSP.x):tap9(sN1,p,uSP.x); }
  if(k<1.){ vec4 c2=(h==0?uSF[0]:uSF[1])*vec4(wp+n*.55,1.); vec3 f=c2.xyz*.5+.5; vec2 e2=min(f.xy,1.-f.xy); float k2=smoothstep(0.,.04,min(e2.x,e2.y)); float t=1.; if(k2>0.&&f.z<1.){f.z-=.0028;t=h==0?tap9(sF0,f,uSP.y):tap9(sF1,f,uSP.y);} s=mix(mix(1.,t,k2),s,k); }
  return s; }
vec3 skyDir(vec3 d, int h){ float y=d.y; vec3 c=mix(H[h].hor,H[h].up,smoothstep(-.05,.75,y)); c=mix(c,H[h].gnd,smoothstep(.04,-.45,y)); return c; }
vec3 ambient(vec3 n, int h){ vec3 c=mix(H[h].gnd,H[h].hor,smoothstep(-1.,.25,n.y)); c=mix(c,H[h].up,smoothstep(-.1,1.,n.y)*.75); return c*(.82+.18*n.z); }
float ggx(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(PI*d*d);}
vec3 shade(vec3 wp, vec3 N, vec3 Ng, vec3 V, vec3 alb, float rough, float metal, float ao, float trans, int h){
  float a=max(.035,rough*rough); vec3 F0=mix(vec3(.04),alb,metal); vec3 dif=alb*(1.-metal); float nv=clamp(dot(N,V),1e-3,1.);
  vec3 L=H[h].sunDir; float nl=dot(N,L); float sh=(nl>-.2||trans>0.)&&dot(H[h].sunCol,vec3(1))>.01?shadowAt(wp,Ng,h):1.;
  vec3 col=vec3(0.); float w=trans*.45; float dl=max(0.,(nl+w)/((1.+w)*(1.+w)));
  { vec3 hv=normalize(L+V); float nh=max(dot(N,hv),0.),vh=max(dot(V,hv),0.); vec3 F=F0+(1.-F0)*pow(max(0.,1.-vh),5.); float g=.25/mix(nv*max(nl,0.)*4.+.02,1.,a); float sp=min(ggx(nh,a)*g,40.);
    col+=H[h].sunCol*sh*(dif*dl+F*sp*max(nl,0.)); }
  { vec3 B=H[h].backDir; float nb=dot(N,B); col+=H[h].backCol*(dif*(max(nb,0.)*.9+trans*.8*max(0.,-nb*.5+.5)*pow(max(0.,dot(-V,B)),3.))*mix(.55,1.,sh)+F0*4.*pow(max(0.,1.-nv),4.)*max(nb*.5+.5,0.)*(1.-rough*.7)); }
  vec3 am=ambient(N,h)*ao; col+=dif*am*mix(1.,mix(.72,1.,sh),.7);
  vec3 R=reflect(-V,N); vec3 Fe=F0+(max(vec3(1.-rough),F0)-F0)*pow(max(0.,1.-nv),5.); vec3 env=mix(skyDir(R,h),ambient(N,h),rough*rough); col+=env*Fe*mix(ao,1.,.2)*(1.-rough*.35)*mix(1.,.12,trans);
  for(int i=0;i<LN;i++){ vec3 d=LP[i].xyz-wp; float r2=dot(d,d),R0=LP[i].w; if(r2>R0*R0) continue; float at=1.-r2/(R0*R0); at*=at; at/=(r2*.55+.35); vec3 l=d*inversesqrt(r2+1e-4); float n1=dot(N,l); float nn=max(0.,(n1+w+.12)/(1.12+w)); vec3 hv=normalize(l+V);
    float sp=min(ggx(max(dot(N,hv),0.),max(a,.09)),12.)*.25; float k=1.-.8*(1.-H[h].night)*step(LC[i].x+LC[i].y+LC[i].z,1e3); col+=LC[i]*k*at*(dif*nn+F0*sp*max(n1,0.)); }
  return col; }
vec3 fogged(vec3 c, vec3 wp, int h){ vec3 r=wp-uEye; float d=max(0.,length(r)-uFocus-3.); vec3 dir=normalize(r); float y=wp.y-H[h].fogP.z; float b=H[h].fogP.y;
  float den=H[h].fogP.x*(1.+H[h].fogP.w*exp(-max(y,0.)*b)); float f=1.-exp(-d*den); vec3 fc=H[h].fog; float s=pow(max(0.,dot(dir,H[h].backDir)),6.); fc+=H[h].backCol*s*.22; return mix(c,fc,clamp(f,0.,1.)); }
`;
// the material every solid thing is drawn with
export const UBER_V = /* glsl */`
in vec4 aCol; in vec4 aMat; out vec3 vW; out vec3 vP; out vec3 vN; out vec2 vUv; out vec4 vC; flat out vec4 vM; out vec3 vPN;
uniform float uTime; uniform float uWind;
void main(){ vec4 p=vec4(position,1.); vec3 n=normal; vP=position; vPN=normal; vC=aCol; vM=aMat; vUv=uv; int m=int(aMat.y+.5);
#ifdef USE_INSTANCING
  float sc=length(instanceMatrix[0].xyz); vP=position*sc+vec3(instanceMatrix[3].x*.37,0.,0.); p=instanceMatrix*p; n=mat3(instanceMatrix)*n;
#endif
#ifdef USE_INSTANCING_COLOR
  vC.rgb*=instanceColor*2.;
#endif
  vec4 w=modelMatrix*p; n=mat3(modelMatrix)*n;
  if((m&1)==1&&aMat.w>0.){ float s=aMat.w/255.; float g=sin(uTime*.7+w.x*.11)*.5+.6; vec2 f=vec2(sin(uTime*1.9+w.x*.9+w.z*.7)+.5*sin(uTime*4.3+w.x*2.3+w.y),cos(uTime*1.6+w.x*1.1+w.z)); w.x+=(f.x*.10+.05)*s*uWind*g; w.z+=f.y*.06*s*uWind*g; w.y-=abs(f.x)*.02*s*uWind; }
  vW=w.xyz; vN=n; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const UBER_F = COMMON + LIGHT + /* glsl */`
in vec3 vW; in vec3 vP; in vec3 vN; in vec2 vUv; in vec4 vC; flat in vec4 vM; in vec3 vPN; out vec4 o;
uniform highp sampler2DArray tC, tN; uniform float uSnow; uniform float uWet; uniform float uBake; uniform vec3 uSnowCol;
void tri(vec3 p, vec3 n, float L, inout vec4 c, inout vec3 dn, inout float r, float k){ vec3 w=pow(abs(n),vec3(7.)); w/=w.x+w.y+w.z; vec3 dx=dFdx(p),dy=dFdy(p); vec4 q; vec3 t;
  if(w.z>.03){vec2 u=vec2(p.x,-p.y),gx=vec2(dx.x,-dx.y),gy=vec2(dy.x,-dy.y);q=textureGrad(tC,vec3(u,L),gx,gy);t=textureGrad(tN,vec3(u,L),gx,gy).xyz; float mk=smoothstep(.40,.60,vn(p.xy*1.35+L*3.)+(q.a-.5)*.25); if(mk>.01){ vec2 u2=u*vec2(.83,.83)+vec2(.37,.61); vec4 q2=textureGrad(tC,vec3(u2,L),gx*.83,gy*.83); vec3 t2=textureGrad(tN,vec3(u2,L),gx*.83,gy*.83).xyz; q=mix(q,q2,mk); t=mix(t,t2,mk);} c+=q*w.z*k;vec2 e=t.xy*2.-1.;dn+=vec3(e.x,e.y,0.)*w.z*k;r+=t.z*w.z*k;}
  if(w.y>.03){vec2 u=p.xz;q=textureGrad(tC,vec3(u,L),dx.xz,dy.xz);t=textureGrad(tN,vec3(u,L),dx.xz,dy.xz).xyz;c+=q*w.y*k;vec2 e=t.xy*2.-1.;dn+=vec3(e.x,0.,-e.y)*w.y*k;r+=t.z*w.y*k;}
  if(w.x>.03){vec2 u=vec2(p.z,-p.y);q=textureGrad(tC,vec3(u,L),vec2(dx.z,-dx.y),vec2(dy.z,-dy.y));t=textureGrad(tN,vec3(u,L),vec2(dx.z,-dx.y),vec2(dy.z,-dy.y)).xyz;c+=q*w.x*k;vec2 e=t.xy*2.-1.;dn+=vec3(0.,e.y,e.x)*w.x*k;r+=t.z*w.x*k;} }
void main(){ int m=int(vM.y+.5); int h=waveD()<0.?0:1; float bn=H[h].block;
  if(uBake<.5&&(((m&32)!=0&&bn>.5)||((m&64)!=0&&bn<.5))) discard;
  vec3 Ng=normalize(vN); vec3 V=normalize(uEye-vW); vec3 N=Ng; vec4 c=vec4(1.); float r=vM.z/255.; float L=vM.x; float al=1.; float ao=1.;
  if(L<250.){ if((m&1)==1){ c=texture(tC,vec3(vUv,L)); vec3 t=texture(tN,vec3(vUv,L)).xyz; vec2 e=t.xy*2.-1.; vec3 q1=dFdx(vW),q2=dFdy(vW); vec2 s1=dFdx(vUv),s2=dFdy(vUv); vec3 T=normalize(q1*s2.y-q2*s1.y+1e-6),B=-normalize(q2*s1.x-q1*s2.x+1e-6); float dt=s1.x*s2.y-s2.x*s1.y; if(dt<0.){T=-T;B=-B;} N=normalize(N+T*e.x-B*(-e.y)); r*=t.z*1.25; if((m&4)!=0){ vec2 tx=vUv*float(textureSize(tC,0).x); float ml=max(0.,.5*log2(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx))))); al=c.a*(1.+ml*.38); } }
    else { vec3 p=vP*vUv.x; vec4 cc=vec4(0.); vec3 dn=vec3(0.); float rr=0.; float b=vUv.y; vec3 pn=normalize(vPN); float mac=texture(tC,vec3(p.xz*.13+p.y*.11,L)).a;
      if(b<.985) tri(p,pn,L,cc,dn,rr,1.); if(b>.015){ vec4 c2=vec4(0.); vec3 d2=vec3(0.); float r2=0.; tri(p,pn,vM.w,c2,d2,r2,1.); if(b<.985){ float k=clamp((c2.a*.5+b*2.-1.)-(cc.a*.5+(1.-b)*2.-1.),-.18,.18)/.36+.5; cc=mix(cc,c2,k); dn=mix(dn,d2,k); rr=mix(rr,r2,k);} else {cc=c2;dn=d2;rr=r2;} }
      c=cc; c.rgb*=.72+.56*mac; ao=.62+.38*smoothstep(0.,.55,cc.a); N=normalize(N+mat3(1.)*dn*1.15); r*=rr*1.25; } }
  if((m&4)!=0){ if(al<.1) discard; al=clamp((al-.42)/max(fwidth(al),.02)+.5,0.,1.); if(al<.02) discard; }
  vec3 alb=c.rgb*vC.rgb*2.;
  if(uBake>.5){ if(uBake<1.5) o=vec4(pow(clamp(alb,0.,1.),vec3(1./2.2)),al>.5?1.:0.); else o=vec4(N.xy*.5+.5,.8,1.); return; }
  if(uSnow>0.&&(m&(2|32|64|128))==0){ float s=smoothstep(.45,.8,N.y+(vn(vW.xz*3.)-.5)*.3+((m&4)!=0?.12:0.))*uSnow; alb=mix(alb,uSnowCol,s); r=mix(r,.75,s); }
  if(uWet>0.){ float s=uWet*smoothstep(.2,.9,Ng.y); alb*=1.-.35*uWet; r=mix(r,.18+.3*vn(vW.xz*2.),s*.85); }
  float metal=(m&2)!=0?1.:0.; if(metal>.5) alb=mix(alb,sqrt(max(alb,0.)),.55); float tr=(m&8)!=0?1.:0.;
  vec3 col=shade(vW,N,Ng,V,clamp(alb,0.,1.),clamp(r,.04,1.),metal,ao,tr,h);
  if((m&128)!=0){ float nv=clamp(dot(N,V),0.,1.); vec3 tc=vC.rgb*2.; vec3 rf=refract(-V,N,.7); float gl=fbm(rf.xy*2.6+vW.xy*.55+vPN.xz*1.7)*1.25; col=col*.35+tc*(skyDir(-rf,h)*.9+H[h].sunCol*.10*gl)+skyDir(reflect(-V,N),h)*pow(1.-nv,3.)*1.2+tc*vC.a*(.25+gl*.5+pow(1.-nv,2.))*mix(.8,2.2,H[h].night); }
  else { float em=vC.a*((m&16)!=0?H[h].night:1.); col+=vC.rgb*2.*em*em*6.*(L<250.?c.rgb*1.6:vec3(1.)); }
  col=fogged(col,vW,h); if(!(col.x+col.y+col.z<1e4)) col=vec3(0.); o=vec4(max(col,0.),al); }`;
export const DEPTH_F = /* glsl */`in vec2 vUv; flat in vec4 vM; in vec3 vW; in vec3 vP; in vec3 vN; in vec4 vC; in vec3 vPN; uniform highp sampler2DArray tC; uniform float uBlock; out vec4 o;
void main(){ int m=int(vM.y+.5); if(((m&32)!=0&&uBlock>.5)||((m&64)!=0&&uBlock<.5)) discard; if((m&4)!=0){ vec2 tx=vUv*float(textureSize(tC,0).x); float ml=max(0.,.5*log2(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx))))); if(texture(tC,vec3(vUv,vM.x)).a*(1.+ml*.38)<.45) discard; } o=vec4(1.); }`;
export const FSQ_V = `out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
export const SKY_F = COMMON + /* glsl */`
in vec2 vUv; out vec4 o; uniform sampler2D tMoon, tCloudA, tCloudB; uniform vec4 uCl; uniform float uHorizon, uAspect, uPar, uAurora, uStorm, uShafts; uniform vec4 uShoot; uniform vec3 uCloudT;
vec3 aur(vec2 p){ vec3 s=vec3(0.); for(int i=0;i<3;i++){ float f=float(i); vec2 q=vec2(p.x*(1.1+f*.35)+f*3.1+uPar*.3,p.y); float w=sin(q.x*2.1+uTime*.11+f*1.9)*.10+sin(q.x*5.3-uTime*.17)*.035+(fbm(vec2(q.x*2.+uTime*.05,f))-.5)*.16; float b=.14+f*.085+w; float d=p.y-b; float ray=.35+.65*pow(vn(vec2(q.x*38.+sin(d*9.)*.6,uTime*.35+f)),1.6); float g=d>0.?exp(-d*(5.5-f)):exp(d*70.); float br=.45+.55*vn(vec2(q.x*1.7+uTime*.07,f*7.)); s+=mix(vec3(.12,1.,.48),vec3(.55,.2,.95),clamp(d*3.4,0.,1.))*g*ray*br*(1.-f*.22);} return s; }
vec4 cl(sampler2D t, vec2 p, float sc, float off, int h){ vec2 u=vec2(p.x*.5*sc+off,1.-clamp(p.y*sc*2.+.02,0.,.995)); vec4 c=texture(t,vec2(u.x,u.y)); float k=smoothstep(-.6,.6,(H[h].night>.5?H[h].moonP.x:H[h].sunP.x)/1.4); float lit=mix(c.r,c.g,k); vec3 sun=H[h].sunCol, am=mix(H[h].hor,H[h].up,.45); vec2 lp=H[h].night>.5?H[h].moonP:H[h].sunP; float g=exp(-length(p-lp)*3.2); vec3 col=sun*(pow(lit,1.5)*.78*uCloudT.x)+am*(c.b*.42+.10)*uCloudT.y+H[h].backCol*g*(1.-c.a)*(.9+lit)*1.3; col=mix(col,H[h].bot,exp(-max(p.y,0.)*11.)*.7); float a=smoothstep(.12,.95,c.a)*smoothstep(.0,.07,p.y); return vec4(col,a); }
vec3 sky(vec2 p,int h){ float y=max(p.y,0.); float t=1.-exp(-y*3.1); vec3 c=mix(H[h].bot,H[h].top,clamp(t*1.12,0.,1.)); float n=H[h].night;
  vec2 sd=p-H[h].sunP; float d=length(sd); float vis=smoothstep(-.12,.02,H[h].sunP.y)*(1.-n);
  float low=1.-smoothstep(.05,.42,H[h].sunP.y); vec3 sc=mix(vec3(1.,.93,.78),vec3(1.,.42,.14),low); c+=sc*vis*(exp(-d*2.6)*.38+exp(-d*7.5)*.55+exp(-d*24.)*1.3)*(1.-uStorm*.85); c+=sc*vis*smoothstep(.036,.031,d)*26.*(1.-uStorm*.97);
  c+=vec3(1.,.40,.13)*(H[h].dusk+H[h].dawn*.6)*exp(-y*5.)*exp(-abs(sd.x)*.8)*.95*(1.-n*.7);
  if(n>.02){ vec2 q=p*vec2(1.)+vec2(uPar*.12,0.); vec3 st=vec3(0.); for(int i=0;i<3;i++){ float s=34.+float(i)*46.; vec2 g=q*s; vec2 id=floor(g); vec2 r=h22(id+float(i)*71.); vec2 f=fract(g)-.15-r*.7; float b=h21(id+9.1); b=b<.93?0.:pow((b-.93)*14.3,3.2-float(i)*.6)+.05; float tw=.75+.25*sin(uTime*(2.+r.x*4.)+r.y*40.); float px=uRes.y/s; float w=max(1.1/px,.018*b); vec3 tint=mix(vec3(.7,.82,1.),vec3(1.,.84,.66),h21(id+3.7)); st+=tint*b*tw*smoothstep(w*1.5,0.,length(f))*(5.-float(i)); }
    float mw=fbm(vec2(q.x*1.6+q.y*2.2,q.y*3.-q.x*1.3)); float band=exp(-pow((q.y-.42+q.x*.32)*3.4,2.)); st+=vec3(.42,.47,.68)*band*pow(mw,2.4)*.62*(1.-uStorm); st+=vec3(.9,.92,1.)*band*pow(h21(floor(q*420.)),60.)*.8;
    float ex=smoothstep(0.,.2,p.y); c+=st*n*n*ex*(1.-uStorm*.8);
    vec2 md=(p-H[h].moonP); float R=.062; float mv=n; vec4 mo=texture(tMoon,vec2(md.x,-md.y)/R*.5+.5); float in_=step(max(abs(md.x),abs(md.y)),R)*mo.a; vec3 mc=mo.rgb*mo.rgb*vec3(2.3,2.25,2.1); c=mix(c,mc,in_*mv*(1.-uStorm*.7)); float ml=length(md); c+=vec3(.5,.62,1.)*mv*(exp(-ml*5.)*.10+exp(-ml*16.)*.22)*(1.-in_*.8);
    if(uAurora>.5) c+=aur(p)*n*.55;
    if(uShoot.w>0.){ vec2 a=uShoot.xy; vec2 dd=vec2(-.93,-.36); float k=dot(p-a,dd); vec2 cr=p-a-dd*k; float hd=uShoot.z; float tl=clamp((k-(hd-.22))/.22,0.,1.)*step(k,hd); c+=vec3(.9,.95,1.)*exp(-dot(cr,cr)*9e5)*tl*tl*uShoot.w*3.; } }
  vec4 b=cl(tCloudB,p,uCl.y,uCl.w,h); c=mix(c,b.rgb,b.a*uCl.z*mix(1.,.8,n)); vec4 a=cl(tCloudA,p,uCl.x,uCl.w*1.6+.37,h); c=mix(c,a.rgb,a.a*mix(1.,.9,n)); c+=vec3(.75,.8,1.)*H[h].flash*(.35+a.a*1.4);
  return c; }
void main(){ int h=waveD()<0.?0:1; vec2 p=vec2((vUv.x-.5)*uAspect,vUv.y-uHorizon); vec3 c=sky(p,h); if(p.y<0.) c=mix(c,H[h].fog,smoothstep(0.,-.02,p.y)); o=vec4(max(c,0.),1.); }`;
