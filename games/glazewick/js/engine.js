'use strict';
// The paint engine. A 3840 x 2160 sheet held on the GPU as two layers:
//   colour   (premultiplied RGBA)
//   material (height, gloss, metal-or-glow, coverage), so paint has thickness and catches light.
const GLSL_LIB=`
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
vec2 h2(vec2 p){return vec2(h1(p),h1(p+71.7));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
vec3 voro(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;float id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=h2(i+g);float d=length(g+o*.8+.1-f);if(d<a){b=a;a=d;id=h1(i+g+3.);}else if(d<b)b=d;}return vec3(a,b-a,id);}
// c colour, h height, g gloss, m .5 plain / 1 metal / 0 glowing
void pat(int id,vec2 p,inout vec3 c,inout float h,inout float g,inout float m){
 if(id==0)return;
 if(id<=3){float w=fbm(p*.012);vec3 v=voro(p*.011+w);c=id==1?vec3(.93,.66,.25):id==2?vec3(.80,.82,.85):vec3(.86,.47,.29);c*=.86+.22*v.z;h=.42+.2*w+.12*smoothstep(.0,.06,v.y);g=.82;m=1.;}
 else if(id==4){float x=p.y+18.*fbm(p*vec2(.0018,.01));float r=fract(x/46.+fbm(p*vec2(.002,.012))*1.5);float f=vn(p*vec2(.02,.6));c=mix(vec3(.60,.36,.17),vec3(.82,.57,.32),smoothstep(.1,.9,r)*.75+f*.25);h=.4+.12*r+.1*f;g=.4;}
 else if(id==5){vec2 q=p/vec2(120.,56.);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q),i=floor(q);float e=min(min(f.x,1.-f.x)*2.1,min(f.y,1.-f.y));float n=fbm(p*.05);float b=smoothstep(.05,.12,e+n*.03);c=mix(vec3(.72,.68,.61)*(.8+.3*n),mix(vec3(.62,.27,.18),vec3(.76,.40,.27),h1(i))*(.75+.45*n),b);h=mix(.18,.55+.2*n,b);g=.08;}
 else if(id==6){float n=fbm(p*.02),b=vn(p*vec2(.35,.07)+n*6.);vec3 v=voro(p*.045);c=mix(vec3(.13,.30,.10),vec3(.45,.62,.22),b*.7+v.z*.35);h=.2+.7*b*(1.-v.x);g=.12;}
 else if(id==7){float n=fbm(p*.004);float v=abs(sin((p.x*.5+p.y)*.008+n*9.));float t=1.-smoothstep(.0,.16,v);c=mix(vec3(.93,.92,.89),vec3(.45,.47,.50),t*.75+.12*fbm(p*.02));h=.4;g=.85;}
 else if(id==8){vec2 q=p/vec2(34.,30.);float s=mod(floor(q.x),2.);vec2 f=fract(q)-.5;f.y+=abs(f.x)*.9-.2;float y=fract(q.y+abs(fract(q.x)-.5)*.9);float r=sin(y*3.14159);c*=.62+.5*r;c*=.9+.2*vn(p*vec2(.5,.12));h=.18+.6*r*(1.-pow(abs(f.x)*2.,3.));g=.05;}
 else if(id==9){float a=0.;vec2 q=p*.012;for(int i=0;i<4;i++){q+=.7*vec2(sin(q.y*1.7+float(i)),cos(q.x*1.5+float(i)*1.3));a+=1./(1.+9.*abs(sin(q.x+q.y)));}a*=.5;c=mix(vec3(.04,.30,.42),vec3(.45,.83,.84),smoothstep(.2,1.4,a));h=.3+.3*a;g=.97;}
 else if(id==10){vec3 v=voro(p*.021);float d=smoothstep(.02,.35,v.y);c=mix(vec3(.23,.21,.19),mix(vec3(.55,.52,.48),vec3(.78,.70,.60),v.z)*(.85+.3*fbm(p*.07)),smoothstep(.0,.1,v.y));h=.1+.75*sqrt(d);g=.35;}
 else if(id==11){float n=fbm(p*.0035);c=mix(vec3(.02,.04,.12),vec3(.18,.13,.36),smoothstep(.35,.75,n));vec2 q=p/38.,i=floor(q);vec2 o=h2(i);float d=length(fract(q)-.15-o*.7);float s=step(.72,h1(i+9.))*smoothstep(.13*o.x+.03,.0,d);c+=vec3(1.,.92,.75)*s*1.4;h=.35+.2*s;g=.55;m=.5-.5*s;}
 else if(id==12){vec2 q=p/vec2(62.,40.);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);float d=length(vec2(f.x-.5,(f.y-.1)*.72));vec2 i=floor(q);float o=smoothstep(.56,.5,d);if(o<.5){i+=vec2(f.x<.5?-.5:.5,1.);}c=mix(vec3(.53,.20,.17),vec3(.75,.37,.25),h1(i+.3))*(.65+.6*d*o+.2*(1.-o));h=mix(.25,.75-.6*d,o);g=.5;}
 else if(id==13){c=mix(c,vec3(1.),.12);h=.35;g=.4;m=0.;}
 else if(id==14){float n=fbm(p*.014),k=fbm(p*.05+9.);c=mix(vec3(.28,.33,.34),mix(vec3(.50,.20,.08),vec3(.80,.42,.15),k),smoothstep(.40,.56,n));h=.35+.25*k*step(.45,n);g=mix(.6,.05,smoothstep(.4,.56,n));m=mix(.92,.5,smoothstep(.4,.56,n));}
 else if(id==15){float r=sin((p.y+22.*sin(p.x*.006)+16.*fbm(p*.008))*.11);c=mix(vec3(.78,.64,.42),vec3(.93,.82,.61),.5+.5*r)*(.9+.2*h1(floor(p*.5)));h=.35+.2*r+.12*h1(floor(p*.33));g=.03;}
 else if(id==16){vec2 q=floor(p/60.);float k=mod(q.x+q.y,2.);vec2 f=abs(fract(p/60.)-.5);float e=smoothstep(.5,.44,max(f.x,f.y));c=mix(vec3(.95,.92,.85),c,k);h=.2+.35*e;g=.85;}
 else if(id==17){vec2 q=p/64.;q.x+=.5*mod(floor(q.y),2.);float d=length(fract(q)-.5);float k=smoothstep(.31,.27,d);c=mix(vec3(.95,.92,.85),c,k);h=mix(.3,.6,k);g=.6;}
 else if(id==18){float k=smoothstep(.44,.5,abs(fract((p.x+p.y)/82.)-.5)*2.);c=mix(vec3(.95,.92,.85),c,k);h=.35+.1*k;g=.5;}
}`;
const VS_FULL=`#version 300 es
in vec2 q;out vec2 u;void main(){u=q*.5+.5;gl_Position=vec4(q,0,1);}`;
const VS_DAB=`#version 300 es
in vec2 q;in vec4 a;in vec4 b;uniform vec2 U;out vec2 u;out vec2 p;flat out vec4 v;
void main(){float s=sin(a.w),c=cos(a.w);vec2 r=q*vec2(a.z*b.w,a.z);r=vec2(c*r.x-s*r.y,s*r.x+c*r.y);p=a.xy+r;u=q;v=vec4(b.xyz,a.z);gl_Position=vec4(p/U*2.-1.,0,1);}`;
// b = distance along stroke, load, seed, length ratio
const FS_DAB=`#version 300 es
precision highp float;in vec2 u;in vec2 p;flat in vec4 v;uniform vec3 col;uniform int kind,mt;uniform float seed,op;layout(location=0)out vec4 oc;layout(location=1)out vec4 om;${GLSL_LIB}
void main(){float a=1.,h=.4,g=.45,m=.5;vec3 c=col;float R=v.w;
 if(kind==0){float bris=vn(vec2(u.y*R*.42+seed*31.,v.x*.004+seed));float fine=vn(vec2(u.y*R*.95+seed*77.,v.x*.012));float br=bris*.65+fine*.35;
  float edge=1.-smoothstep(.72,1.,length(vec2(u.x*.98,u.y))+.22*(br-.5));float dry=mix(.86,-.35,v.y);a=edge*smoothstep(dry,dry+.3,br);h=.26+.5*br+.2*smoothstep(.55,.92,abs(u.y))*v.y;g=.42+.16*br;c*=1.+(br-.5)*.2;}
 else if(kind==1){float d=length(u);if(d>1.)discard;float s=clamp(R*.05,3.,10.);float ra=v.z*40.;vec2 P2=mat2(cos(ra),sin(ra),-sin(ra),cos(ra))*p;vec2 cell=floor(P2/s);vec2 o=h2(cell+v.z*91.);float rr=s*mix(.12,.48,o.x*o.y);float k=length(P2-(cell+.25+.5*o)*s);float pr=pow(1.-d,1.4)*.34;a=step(h1(cell*1.7+v.z*53.),pr)*smoothstep(rr+.9,rr-.4,k);h=.3+.3*(1.-k/rr);g=.6;}
 else if(kind==2){float d=length(u)*R;a=smoothstep(R,R-1.6,d);h=.2;g=.62;}
 else if(kind==3){float d=length(u);if(d>1.)discard;a=pow(1.-d,2.)*.16;h=.16;g=.2;}
 else if(kind==4){float d=length(u);float n=fbm(p*.03);a=smoothstep(1.,.8,d+.2*(n-.5));}
 float keep=h;if(mt>0){pat(mt,p,c,h,g,m);h=mix(h,keep,.35);}
 a*=op;if(a<.004)discard;h+=(h1(p+v.z)-.5)/200.;oc=vec4(clamp(c,0.,1.)*a,a);om=vec4(clamp(vec3(h,g,m),0.,1.)*a,a);}`;
// fills, shapes and lettering: paint poured through a mask
const FS_MASK=`#version 300 es
precision highp float;in vec2 u;uniform sampler2D K;uniform vec4 box;uniform vec2 U;uniform vec3 col;uniform int mt;uniform float rel,op;uniform vec4 ring;uniform bool er;layout(location=0)out vec4 oc;layout(location=1)out vec4 om;${GLSL_LIB}
void main(){vec2 p=box.xy+u*box.zw;float a=texture(K,u).r;if(ring.w>0.){float d=distance(p,ring.xy)+30.*(vn(p*.02)-.5);if(d>ring.w)discard;}
 a=smoothstep(.25,.75,a)*op;if(a<.01)discard;vec3 c=col;float h=.34,g=.62,m=.5;
 if(rel>0.){float s=textureLod(K,u,2.).r*.35+textureLod(K,u,3.5).r*.35+textureLod(K,u,5.).r*.3;h=.18+.8*s*rel;g=.9;}else{h+=.05*(fbm(p*.01)-.5);}
 float b=h;if(mt>0){pat(mt,p,c,h,g,m);if(rel>0.)h=b*.75+h*.25;}
 h+=(h1(p)-.5)/200.;oc=vec4(c*a,a);om=vec4(vec3(h,g,m)*a,a);}`;
// stamps and pasted pieces, placed with any turn, flip and size
const VS_PUT=`#version 300 es
in vec2 q;uniform mat3 T;uniform vec2 U;out vec2 u;out vec2 p;void main(){u=q*.5+.5;p=(T*vec3(u,1)).xy;gl_Position=vec4(p/U*2.-1.,0,1);}`;
const PUT_LIB=`
void sprite(int k,sampler2D FC,sampler2D FM,vec2 u,out vec4 c,out vec4 m){
 if(k==1){c=texture(FC,u);m=texture(FM,u);}
 else if(k==2){c=texture(FC,u);float d=textureLod(FC,u,3.).a*.4+textureLod(FC,u,5.).a*.6;m=vec4(.12+.5*d*c.a,.45,.5,1.)*c.a;}
 else{float n=float(textureSize(FC,0).x);vec2 g=u*n;c=texelFetch(FC,ivec2(clamp(g,vec2(0),vec2(n-1.))),0);vec2 f=abs(fract(g)-.5);float e=max(f.x,f.y);float a=smoothstep(.485,.455,e)*step(.5,c.a);float b=smoothstep(.5,.30,e);c=vec4(c.rgb*(.94+.12*h1(floor(g))),1.)*a;m=vec4(.2+.5*b,.92,.5,1.)*a;}
}`;
const FS_PUT=`#version 300 es
precision highp float;in vec2 u;in vec2 p;uniform sampler2D FC,FM;uniform int k;uniform float op;layout(location=0)out vec4 oc;layout(location=1)out vec4 om;${GLSL_LIB}${PUT_LIB}
void main(){vec4 c,m;sprite(k,FC,FM,u,c,m);oc=c*op;om=m*op;}`;
const FS_COPY=`#version 300 es
precision highp float;in vec2 u;uniform sampler2D C,M;uniform vec4 src;layout(location=0)out vec4 oc;layout(location=1)out vec4 om;void main(){vec2 p=src.xy+u*src.zw;oc=texture(C,p);om=texture(M,p);}`;
// palette knife: drags the paint under it
const FS_SMUDGE=`#version 300 es
precision highp float;in vec2 u;in vec2 p;flat in vec4 v;uniform sampler2D C,M;uniform vec4 box;uniform vec2 off;uniform float seed,op;layout(location=0)out vec4 oc;layout(location=1)out vec4 om;${GLSL_LIB}
void main(){float n=vn(vec2(u.y*9.+seed*9.,1.));float k=(1.-smoothstep(.7,1.,length(u)))*op*(.75+.25*n);vec2 a=(p-box.xy)/box.zw,b=(p-off-box.xy)/box.zw;vec4 c0=texture(C,a),c1=texture(C,b),m0=texture(M,a),m1=texture(M,b);oc=mix(c0,c1,k);om=mix(m0,m1,k);float e=smoothstep(.55,.95,abs(u.y))*(1.-smoothstep(.95,1.,length(u)));om.r=clamp(mix(om.r,om.a*(.22+.55*e+.12*n),k*.55),0.,1.);}`;
// clearing effects
const FS_WIPE=`#version 300 es
precision highp float;in vec2 u;uniform int k;uniform float t;out vec4 o;uniform vec2 U;${GLSL_LIB}
float field(vec2 p){float n=fbm(p*7.);
 if(k==0){float r=floor(p.y*5.);float x=mod(r,2.)<.5?p.x:1.-p.x;return (r+x)/5.+.012*(n-.5);}
 if(k==1)return p.x+.02*(n-.5)+.01*sin(p.y*40.);
 if(k==2)return 1.-p.y+.03*sin(p.x*22.)+.05*(n-.5);
 if(k==3)return clamp(n*1.25-.06,0.,1.);
 if(k==4){vec2 d=(p-.5)*vec2(1.78,1.);return fract(atan(d.y,d.x)/6.2832+.5+0.)*.24+.76*(1.-length(d)/1.03);}
 vec2 q=floor(p*vec2(24.,13.5));return h1(q+4.)*.75+.25*p.y;}
void main(){float f=field(u);float a=step(f,t);if(a<.5)discard;o=vec4(1);}`;
const FS_SHOW=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D C,M,L,FC,FM,G;uniform vec2 U;uniform vec4 V;uniform vec2 px;uniform vec3 lp;uniform float ln,dark,glow,fa,flat_;uniform int paper,fk;uniform mat3 Fi;uniform bool up;${GLSL_LIB}${PUT_LIB}
struct S{vec3 c;float h,g,m,e;};
float weave(vec2 p){if(paper==1){return .5*fbm(p*.045)+.25*vn(p*.21);}if(paper==2){return .25*fbm(p*.03)+.1*vn(p*.5);}vec2 q=p/12.+.35*vec2(vn(p*.02),vn(p*.02+40.));float X=.5+.5*cos(q.x*6.2832),Y=.5+.5*cos(q.y*6.2832),o=.5+.5*cos(q.x*3.14159)*cos(q.y*3.14159);float f=smoothstep(4.2,1.2,max(px.x,px.y));return .2*mix(X,Y,o)*(.75+.5*vn(p*.03))*f+.24*fbm(p*vec2(.05,.05));}
S at(vec2 p){S s;float w=weave(p);vec3 pc=paper==2?vec3(.085,.10,.105):paper==1?vec3(.955,.94,.905):paper==3?vec3(.70,.56,.40):vec3(.94,.925,.885);
 if(paper==3)pc*=.9+.2*vn(p*vec2(.01,.4));vec2 t=p/U;vec4 c=texture(C,t),m=texture(M,t);float sh=0.;
 if(fk>0){vec2 q=(Fi*vec3(p,1.)).xy;if(all(greaterThan(q,vec2(0)))&&all(lessThan(q,vec2(1)))){vec4 fc,fm;sprite(fk,FC,FM,q,fc,fm);fc*=fa;fm*=fa;c=c*(1.-fc.a)+fc;m=m*(1.-fm.a)+fm;}}
 float a=c.a;s.c=pc*(1.-a)+c.rgb;float q=max(m.a,1e-3);s.h=w*.35*(1.-m.a*.72)+m.r;s.g=mix(paper==2?.2:.05,m.g/q,m.a);float k=mix(.5,m.b/q,m.a);s.m=clamp(k*2.-1.,0.,1.);s.e=clamp(1.-k*2.,0.,1.);
 if(ln>0.){float l=texture(L,t).r*ln;s.c=mix(s.c,vec3(.055,.05,.06),l);s.h+=.1*l;s.g=mix(s.g,.5,l);s.m*=1.-l;s.e*=1.-l;}return s;}
vec3 env(vec3 r){float y=r.y*.5+.5;vec3 c=mix(vec3(.16,.12,.10),vec3(.62,.60,.58),y);vec2 q=r.xy-vec2(-.42,.42);c+=vec3(1.5,1.35,1.1)*smoothstep(.34,.26,max(abs(q.x),abs(q.y)));q=r.xy-vec2(.55,-.1);c+=vec3(.35,.45,.6)*smoothstep(.4,.2,length(q));return c;}
void main(){vec2 s=vec2(u.x,up?1.-u.y:u.y);vec2 p=V.xy+s*V.zw;vec2 d=max(px,vec2(1.))*.5;
 S a=at(p+vec2(-d.x,-d.y)),b=at(p+vec2(d.x,-d.y)),c=at(p+vec2(-d.x,d.y)),e=at(p+d);
 vec3 al=(a.c+b.c+c.c+e.c)*.25;al*=al;float g=(a.g+b.g+c.g+e.g)*.25,mt=(a.m+b.m+c.m+e.m)*.25,em=(a.e+b.e+c.e+e.e)*.25;
 vec2 gr=vec2(b.h+e.h-a.h-c.h,c.h+e.h-a.h-b.h)*.5;float K=11./(d.x*2.)*mix(1.,1.7,clamp((d.x*2.-1.)/3.,0.,1.));vec3 n=normalize(vec3(-gr*K,1.));
 if(flat_>0.)n=normalize(mix(n,vec3(0,0,1),flat_));
 vec2 w=p/U.x;vec3 l=vec3(lp.xy-w,lp.z);float r2=dot(l,l);l/=sqrt(r2);vec3 view=vec3(0,0,1);
 float fall=lp.z*lp.z/r2;float lit=max(dot(n,l),0.);float flatlit=max(l.z,.05);
 float power=mix(1.,.16,dark);vec3 lc=mix(vec3(1.,.985,.95),vec3(1.,.72,.42),dark)*power*mix(.86+.16*fall,.4+.7*fall,dark);
 float rough=mix(.75,.1,g);float al2=rough*rough;al2*=al2;vec3 h=normalize(l+view);float nh=max(dot(n,h),0.);float D=al2/(3.14159*pow(nh*nh*(al2-1.)+1.,2.));float F=.04+.96*pow(1.-max(dot(h,view),0.),5.);
 vec3 f0=mix(vec3(F),al,mt);vec3 sp=f0*D*.25*max(lit,0.)*(.35+g);vec3 rf=reflect(-view,n);rf.y=-rf.y;vec3 ev=env(rf)*mix(1.,.2,dark);
 vec3 dif=al*(1.-mt*.92)*(.36*(.8+.2*n.z)+.64*lit/flatlit);vec3 x=(dif+sp*1.6)*lc+al*mt*ev*1.5*power+ev*g*g*.045*(1.-mt);
 x=mix(x,al*(1.25+.9*dark)+.04,em);if(glow>0.)x+=texture(G,p/U).rgb*glow*(.55+1.3*dark);
 x=x/(1.+max(x-1.,0.)*.7);o=vec4(sqrt(clamp(x,0.,1.)),1.);}`;
const FS_GLOW=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D C,M;uniform int stage;uniform vec2 s;void main(){if(stage==0){vec4 c=texture(C,u),m=texture(M,u);float k=clamp(1.-2.*m.b/max(m.a,1e-3),0.,1.)*m.a;vec3 a=c.rgb/max(c.a,1e-3);o=vec4(a*a*k,1);}else{vec3 a=vec3(0);float w=0.;for(int i=-8;i<=8;i++){float g=exp(-float(i*i)/26.);a+=texture(C,u+s*float(i)).rgb*g;w+=g;}o=vec4(a/w,1);}}`;

class Engine{
 constructor(cv,{w=3840,h=2160}={}){this.cv=cv;const gl=this.gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true});if(!gl)throw Error('webgl2');
  const max=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));if(max<w){h=Math.round(h*2048/w);w=2048}
  this.w=w;this.h=h;this.UW=3840;this.UH=2160;this.k=w/3840;this.undoS=[];this.redoS=[];this.budget=matchMedia('(pointer:coarse)').matches?160e6:420e6;
  this.view={x:0,y:0,w:3840,h:2160};this.lamp=[.16,.02,.5];this.dark=0;this.paper=0;this.lineOn=0;this.hasGlow=false;this.float=null;this.dirty=null;this.need=true;
  this.qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);this.ib=gl.createBuffer();
  this.P={dab:this.prog(VS_DAB,FS_DAB),mask:this.prog(VS_FULL.replace('in vec2 q;','in vec2 q;uniform vec4 box;uniform vec2 U;').replace('gl_Position=vec4(q,0,1)','gl_Position=vec4((box.xy+u*box.zw)/U*2.-1.,0,1)'),FS_MASK),put:this.prog(VS_PUT,FS_PUT),copy:this.prog(VS_FULL,FS_COPY),smudge:this.prog(VS_DAB,FS_SMUDGE),wipe:this.prog(VS_FULL,FS_WIPE),show:this.prog(VS_FULL,FS_SHOW),glow:this.prog(VS_FULL,FS_GLOW)};
  this.vq=gl.createVertexArray();gl.bindVertexArray(this.vq);gl.bindBuffer(gl.ARRAY_BUFFER,this.qb);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  this.vd=gl.createVertexArray();gl.bindVertexArray(this.vd);gl.bindBuffer(gl.ARRAY_BUFFER,this.qb);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,this.ib);for(const i of[1,2]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,(i-1)*16);gl.vertexAttribDivisor(i,1)}
  this.cur=this.layer(w,h);this.prev=this.layer(w,h);this.lineT=this.tex(1,1,'r');this.none=this.tex(1,1);this.g1=this.target(480,270);this.g2=this.target(480,270);this.tmp=this.layer(1024,1024);gl.clearColor(0,0,0,0);for(const l of[this.cur,this.prev]){gl.bindFramebuffer(gl.FRAMEBUFFER,l.f);gl.clear(gl.COLOR_BUFFER_BIT)}}
 prog(v,f){const gl=this.gl,p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}
  ['q','a','b'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=[gl.getUniformLocation(p,a.name),a.type]}return{p,u}}
 use(P,o={}){const gl=this.gl;gl.useProgram(P.p);let unit=0;for(const k in o){const e=P.u[k];if(!e)continue;const[l,t]=e,v=o[k];
  if(t===gl.SAMPLER_2D){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,v);gl.uniform1i(l,unit++)}else if(t===gl.FLOAT)gl.uniform1f(l,v);else if(t===gl.INT||t===gl.BOOL)gl.uniform1i(l,v);else if(t===gl.FLOAT_VEC2)gl.uniform2fv(l,v);else if(t===gl.FLOAT_VEC3)gl.uniform3fv(l,v);else if(t===gl.FLOAT_VEC4)gl.uniform4fv(l,v);else if(t===gl.FLOAT_MAT3)gl.uniformMatrix3fv(l,false,v)}}
 tex(w,h,kind='c',data=null,near){const gl=this.gl,t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);if(kind==='r')gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,w,h,0,gl.RED,gl.UNSIGNED_BYTE,data||new Uint8Array(w*h));else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
  for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,near?gl.NEAREST:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,near?gl.NEAREST:gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t}
 fbo(...ts){const gl=this.gl,f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);ts.forEach((t,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0));gl.drawBuffers(ts.map((_,i)=>gl.COLOR_ATTACHMENT0+i));return f}
 target(w,h){const t=this.tex(w,h);return{t,f:this.fbo(t),w,h}}
 layer(w,h){const c=this.tex(w,h),m=this.tex(w,h);return{c,m,w,h,f:this.fbo(c,m),fc:this.fbo(c),fm:this.fbo(m)}}
 free(l){const gl=this.gl;gl.deleteTexture(l.c);gl.deleteTexture(l.m);for(const f of[l.f,l.fc,l.fm])gl.deleteFramebuffer(f)}
 imgTex(src,mip=true){const gl=this.gl,t=this.tex(1,1);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(mip){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}return t}
 blit(from,to,sx,sy,w,h,dx=sx,dy=sy){const gl=this.gl;for(const k of['fc','fm']){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,from[k]);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,to[k]);gl.blitFramebuffer(sx,sy,sx+w,sy+h,dx,dy,dx+w,dy+h,gl.COLOR_BUFFER_BIT,gl.NEAREST)}}
 mark(x0,y0,x1,y1){const d=this.dirty;this.dirty=d?[Math.min(d[0],x0),Math.min(d[1],y0),Math.max(d[2],x1),Math.max(d[3],y1)]:[x0,y0,x1,y1];this.need=true;this.changed=true}
 onto(l=this.cur,erase){const gl=this.gl;gl.bindFramebuffer(gl.FRAMEBUFFER,l.f);gl.viewport(0,0,l.w,l.h);gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);erase?gl.blendFunc(gl.ZERO,gl.ONE_MINUS_SRC_ALPHA):gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
 dabs(list,o){if(!list.length)return;const gl=this.gl,a=new Float32Array(list.length*8);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;list.forEach((d,i)=>{a.set([d.x,d.y,d.r,d.a||0,d.d||0,d.load??1,d.s??Math.random(),d.l||1],i*8);const R=d.r*1.5+3;x0=Math.min(x0,d.x-R);y0=Math.min(y0,d.y-R);x1=Math.max(x1,d.x+R);y1=Math.max(y1,d.y+R)});
  gl.bindVertexArray(this.vd);gl.bindBuffer(gl.ARRAY_BUFFER,this.ib);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STREAM_DRAW);
  if(o.kind===5){for(let i=0;i<list.length;i++)this.smear(list[i],o);}
  else{this.onto(o.to,o.erase);this.use(this.P.dab,{U:[this.UW,this.UH],col:o.col||[0,0,0],kind:o.kind,mt:o.erase?0:o.mt||0,seed:o.seed||0,op:o.op??1});gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,list.length);gl.disable(gl.BLEND)}
  if(o.mt===13||o.mt===11)this.hasGlow=true;if(!o.to)this.mark(x0,y0,x1,y1)}
 smear(d,o){const gl=this.gl,k=this.k,R=d.r*1.2+Math.hypot(d.ox,d.oy)+4;let x=Math.floor((d.x-R)*k),y=Math.floor((d.y-R)*k),w=Math.min(1024,Math.ceil(R*2*k)),h=w;const cx=clamp(x,0,this.w-1),cy=clamp(y,0,this.h-1);w=Math.min(w-(cx-x),this.w-cx);h=Math.min(h-(cy-y),this.h-cy);if(w<2||h<2)return;this.blit(this.cur,this.tmp,cx,cy,w,h,0,0);
  gl.bindFramebuffer(gl.FRAMEBUFFER,this.cur.f);gl.viewport(0,0,this.w,this.h);gl.disable(gl.BLEND);gl.bindVertexArray(this.vd);gl.bindBuffer(gl.ARRAY_BUFFER,this.ib);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([d.x,d.y,d.r,d.a,d.d,1,d.s||0,d.l||1]),gl.STREAM_DRAW);this.use(this.P.smudge,{U:[this.UW,this.UH],C:this.tmp.c,M:this.tmp.m,box:[cx/k,cy/k,1024/k,1024/k],off:[d.ox,d.oy],seed:o.seed,op:o.op??.8});gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,1)}
 // mask: {w,h,data:Uint8Array} or canvas; box in sheet units
 mask(src,box,o){const gl=this.gl;let t;if(src.data){t=this.tex(src.w,src.h,'r',src.data)}else{t=this.tex(1,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,src)}if(o.rel){gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
  const draw=ring=>{this.onto(o.to);gl.bindVertexArray(this.vq);this.use(this.P.mask,{K:t,box,U:[this.UW,this.UH],col:o.col,mt:o.mt||0,rel:o.rel||0,op:o.op??1,ring:ring||[0,0,0,0]});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disable(gl.BLEND);if(!o.to)this.mark(box[0],box[1],box[0]+box[2],box[1]+box[3])};if(o.mt===13||o.mt===11)this.hasGlow=true;return{draw,done:()=>gl.deleteTexture(t)}}
 mat(f){const c=Math.cos(f.rot||0),s=Math.sin(f.rot||0),w=f.w*(f.fx?-1:1),h=f.h*(f.fy?-1:1);return[c*w,s*w,0,-s*h,c*h,0,f.x-c*w/2+s*h/2,f.y-s*w/2-c*h/2,1]}
 inv(m){const[a,b,,c,d,,e,f]=m,D=a*d-b*c;return[d/D,-b/D,0,-c/D,a/D,0,(c*f-d*e)/D,(b*e-a*f)/D,1]}
 put(f,op=1,to){const gl=this.gl;this.onto(to);gl.bindVertexArray(this.vq);this.use(this.P.put,{T:this.mat(f),U:[this.UW,this.UH],FC:f.c,FM:f.m||this.none,k:f.k,op});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disable(gl.BLEND);const R=Math.hypot(f.w,f.h)/2+4;this.mark(f.x-R,f.y-R,f.x+R,f.y+R)}
 lift(x,y,w,h){const k=this.k,l=this.layer(Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))),gl=this.gl;gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,l.f);gl.viewport(0,0,l.w,l.h);gl.bindVertexArray(this.vq);this.use(this.P.copy,{C:this.cur.c,M:this.cur.m,src:[x/this.UW,y/this.UH,w/this.UW,h/this.UH]});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return l}
 clearRect(x,y,w,h){const gl=this.gl,k=this.k;gl.bindFramebuffer(gl.FRAMEBUFFER,this.cur.f);gl.enable(gl.SCISSOR_TEST);gl.scissor(Math.round(x*k),Math.round(y*k),Math.round(w*k),Math.round(h*k));gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.SCISSOR_TEST);this.mark(x,y,x+w,y+h)}
 wipe(kind,t){const gl=this.gl;this.onto(this.cur,true);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);for(const f of[this.cur.fc,this.cur.fm]){gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.bindVertexArray(this.vq);this.use(this.P.wipe,{k:kind,t,U:[this.UW,this.UH]});gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}gl.disable(gl.BLEND);this.mark(0,0,this.UW,this.UH)}
 // undo keeps only the changed rectangle of each action
 commit(){const d=this.dirty;if(!d)return;this.dirty=null;const k=this.k,x=clamp(Math.floor(d[0]*k),0,this.w),y=clamp(Math.floor(d[1]*k),0,this.h),w=clamp(Math.ceil(d[2]*k),0,this.w)-x,h=clamp(Math.ceil(d[3]*k),0,this.h)-y;if(w<1||h<1)return;const l=this.layer(w,h);this.blit(this.prev,l,x,y,w,h,0,0);this.blit(this.cur,this.prev,x,y,w,h);this.undoS.push({l,x,y,n:w*h*8});this.redoS.forEach(e=>this.free(e.l));this.redoS=[];let s=0;for(let i=this.undoS.length-1;i>=0;i--){s+=this.undoS[i].n;if((s>this.budget&&i<this.undoS.length-1)||this.undoS.length-i>60){this.undoS.splice(0,i+1).forEach(e=>this.free(e.l));break}}}
 step(from,to){const e=from.pop();if(!e)return false;const{l,x,y}=e,b=this.layer(l.w,l.h);this.blit(this.cur,b,x,y,l.w,l.h,0,0);this.blit(l,this.cur,0,0,l.w,l.h,x,y);this.blit(l,this.prev,0,0,l.w,l.h,x,y);this.free(l);to.push({l:b,x,y,n:e.n});this.need=true;this.changed=true;return true}
 undo(){return this.step(this.undoS,this.redoS)}redo(){return this.step(this.redoS,this.undoS)}
 setLine(src){const gl=this.gl;gl.deleteTexture(this.lineT);if(!src){this.lineT=this.tex(1,1,'r');this.lineOn=0;this.lineSrc=null}else{const t=this.lineT=this.tex(1,1);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,src);this.lineOn=1;this.lineSrc=src}this.need=true}
 glowPass(){const gl=this.gl;gl.disable(gl.BLEND);gl.bindVertexArray(this.vq);gl.viewport(0,0,480,270);const run=(to,o)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,to.f);this.use(this.P.glow,o);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};run(this.g1,{C:this.cur.c,M:this.cur.m,stage:0,s:[0,0]});for(const r of[1,2.6]){run(this.g2,{C:this.g1.t,M:this.none,stage:1,s:[r/480,0]});run(this.g1,{C:this.g2.t,M:this.none,stage:1,s:[0,r/270]})}}
 show(o={}){const gl=this.gl,to=o.to,W=to?to.w:this.cv.width,H=to?to.h:this.cv.height,V=o.view||this.view,F=o.clean?null:this.float,L=o.layer||this.cur;if(this.hasGlow&&!o.layer)this.glowPass();gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,to?to.f:null);gl.viewport(0,0,W,H);gl.bindVertexArray(this.vq);
  this.use(this.P.show,{C:L.c,M:L.m,L:this.lineT,FC:F?.c||this.none,FM:F?.m||this.none,G:this.g1.t,U:o.U||[this.UW,this.UH],V:[V.x,V.y,V.w,V.h],px:[V.w/W,V.h/H],lp:o.lamp||this.lamp,ln:o.layer?0:this.lineOn,dark:o.dark??this.dark,glow:this.hasGlow&&!o.layer?1:0,fa:F?.op??1,flat_:0,paper:o.paper??this.paper,fk:F?F.k:0,Fi:F?this.inv(this.mat(F)):[1,0,0,0,1,0,0,0,1],up:!to});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!to)this.need=false}
 // a small lit sample of a material, for the palette
 swatch(mt,col,n=128){const gl=this.gl,s=this.sw??={l:this.layer(n,n),t:this.target(n,n)},U=[this.UW,this.UH];this.UW=this.UH=260;gl.bindFramebuffer(gl.FRAMEBUFFER,s.l.f);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);const m=this.mask({w:1,h:1,data:new Uint8Array([255])},[0,0,260,260],{col,mt,to:s.l});m.draw();m.done();[this.UW,this.UH]=U;this.show({to:s.t,layer:s.l,U:[260,260],view:{x:0,y:0,w:260,h:260},lamp:[.25,.1,.7],dark:0,paper:0,clean:true});const b=new Uint8ClampedArray(n*n*4);gl.readPixels(0,0,n,n,gl.RGBA,gl.UNSIGNED_BYTE,b);const c=el('canvas',{width:n,height:n});c.getContext('2d').putImageData(new ImageData(b,n,n),0,0);return c}
 // the finished picture, relit at any size up to full 4K
 picture(w=this.w,h=this.h,o={}){const gl=this.gl,t=this.target(w,h);this.show({to:t,view:{x:0,y:0,w:this.UW,h:this.UH},clean:true,...o});const b=new Uint8ClampedArray(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b);gl.deleteTexture(t.t);gl.deleteFramebuffer(t.f);const c=el('canvas',{width:w,height:h});c.getContext('2d').putImageData(new ImageData(b,w,h),0,0);this.need=true;return c}
 read(f,x=0,y=0,w=this.w,h=this.h){const gl=this.gl,b=new Uint8Array(w*h*4);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.readPixels(x,y,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b);return b}
 async dump(){const gl=this.gl,out=[];for(const f of[this.cur.fc,this.cur.fm]){const pb=gl.createBuffer(),n=this.w*this.h*4;gl.bindBuffer(gl.PIXEL_PACK_BUFFER,pb);gl.bufferData(gl.PIXEL_PACK_BUFFER,n,gl.STREAM_READ);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.readPixels(0,0,this.w,this.h,gl.RGBA,gl.UNSIGNED_BYTE,0);const s=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);for(;;){const r=gl.clientWaitSync(s,0,0);if(r===gl.ALREADY_SIGNALED||r===gl.CONDITION_SATISFIED||r===gl.WAIT_FAILED)break;await new Promise(r=>setTimeout(r,8))}gl.deleteSync(s);const b=new Uint8Array(n);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,pb);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,b);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);gl.deleteBuffer(pb);out.push(await squash(b))}return{w:this.w,h:this.h,c:out[0],m:out[1],paper:this.paper,glow:this.hasGlow}}
 async load(d){const gl=this.gl,[c,m]=[await unsquash(d.c),await unsquash(d.m)];if(d.w===this.w&&d.h===this.h)[[this.cur.c,c],[this.cur.m,m]].forEach(([t,b])=>{gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,d.w,d.h,gl.RGBA,gl.UNSIGNED_BYTE,b)});else{const s={c:this.tex(d.w,d.h,'c',c),m:this.tex(d.w,d.h,'c',m)};gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,this.cur.f);gl.viewport(0,0,this.w,this.h);gl.bindVertexArray(this.vq);this.use(this.P.copy,{C:s.c,M:s.m,src:[0,0,1,1]});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.deleteTexture(s.c);gl.deleteTexture(s.m)}this.paper=d.paper||0;this.hasGlow=!!d.glow;this.mark(0,0,this.UW,this.UH);this.commit()}
 // flood fill on the full sheet. With a colouring page loaded, only its ink lines stop the paint.
 flood(ux,uy){const W=this.w,H=this.h,sx=clamp(ux*this.k|0,0,W-1),sy=clamp(uy*this.k|0,0,H-1),out=new Uint8Array(W*H);let stop;
  if(this.lineOn&&this.lineSrc){if(!this.lineBits||this.lineBits.src!==this.lineSrc){const c=new OffscreenCanvas(W,H),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(this.lineSrc,0,0,W,H);const d=x.getImageData(0,0,W,H).data,b=new Uint8Array(W*H);for(let i=0;i<b.length;i++)b[i]=d[i*4]>90?1:0;this.lineBits={src:this.lineSrc,b}}const b=this.lineBits.b;if(b[sy*W+sx])return null;stop=i=>b[i]}
  else{const px=this.read(this.cur.fc),s=(sy*W+sx)*4,r=px[s],g=px[s+1],b=px[s+2],a=px[s+3];stop=i=>{i*=4;return Math.abs(px[i]-r)+Math.abs(px[i+1]-g)+Math.abs(px[i+2]-b)+Math.abs(px[i+3]-a)*1.5>150}}
  const st=[sx,sy];let n=0;while(st.length){let y=st.pop(),x=st.pop(),i=y*W+x;if(out[i]||stop(i))continue;while(x>0&&!out[i-1]&&!stop(i-1)){x--;i--}let up=false,dn=false;for(;x<W&&!out[i]&&!stop(i);x++,i++){out[i]=255;n++;if(y>0){const k=!out[i-W]&&!stop(i-W);if(k&&!up)st.push(x,y-1);up=k}if(y<H-1){const k=!out[i+W]&&!stop(i+W);if(k&&!dn)st.push(x,y+1);dn=k}}}
  if(!n)return null;const g=this.lineOn?5:2;for(let k=0;k<g;k++){const add=[];for(let y=1;y<H-1;y++){const o=y*W;for(let x=1;x<W-1;x++){const i=o+x;if(!out[i]&&(out[i-1]===255||out[i+1]===255||out[i-W]===255||out[i+W]===255))add.push(i)}}for(const i of add)out[i]=255}
  return{w:W,h:H,data:out,n}}
}
