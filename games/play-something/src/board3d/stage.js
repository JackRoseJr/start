/* The table for Chess, Checkers and Chinese Checkers, drawn with WebGL2.
   Pieces are solid models (real/ch-set.bin and real/ck-set.bin, made by pieces.py); marbles and boards are made here.
   While something moves, one quick frame at a time.  Once everything stands still the picture is built from a few dozen
   passes, each with the lamp, the sky and the camera moved a hair, so shadows, the dark under pieces and edges come out as in a photograph.
   One square, or the gap between two marbles, is 1 unit.  x right, y away from the player, z up. */
var S3=(function(){
'use strict';
var gl=null,cv=null,on=false,why='',P={},host=null,FORCE=null,kind='chess',half=4,FR=.62,TH=.42,N=8;
var W=0,H=0,cw=0,ch=0,dpr=1,Q=1,mq=1,lv=0,need=44,pass=0,ms4=4,raf=0,last=0,moving=0,dirty=true,ready=0,want=1,bakeKey='',lookKey='';
var E=[0,0,0],VP=new Float32Array(16),cam={f:1,sx:0,sy:0,d:24,el:.95,ty:0},az=0,azT=0,ins=[26,8,8,8],box=[0,0,0,0];
var T={},TY=[],O=[],byId={},look={},flags=null,FX=1,FY=1,mn=0,mt=0,slow=0,wood=null,LAMP=[-.60,.20,.775],tray=0;
function mix(a,b,t){return a+(b-a)*t}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function norm(v){var l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}

/* ------------------------------------------------ shaders */
var HD='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;\n';
var NZ='float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}\n'
+'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}\n'
+'float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return s/.97;}\n'
+'float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}\n'
+'float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'
+'float f3(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n3(p);p=p*2.07+vec3(11.3,7.1,3.7);a*=.5;}return s/.9375;}\n';
/* light.  uAz: turn of the board (cos, sin), 1 when standing still, pass number */
var LT='uniform vec3 uE,uL,uD,uBn;uniform vec4 uAz,uPn;uniform mat4 uSM,uSS;uniform sampler2D uKd,uB,uOc;uniform sampler2DShadow uKs,uSs;uniform vec4 uBs;uniform highp usampler2D uF;\n'
+'const vec3 KC=vec3(1.,.900,.755)*1.98;const vec3 SM=vec3(.318,.330,.360);\n'
+'float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}\n'
+'vec2 loc(vec2 p){return vec2(p.x*uAz.x+p.y*uAz.y,-p.x*uAz.y+p.y*uAz.x);}\n'
+'vec3 skyR(vec3 d){return mix(vec3(.225,.205,.185),vec3(.365,.392,.448),clamp(d.z,0.,1.));}\n'
+'float keyS(vec3 p,vec3 n){vec3 q=(uSM*vec4(p+n*.014,1.)).xyz*.5+.5;if(q.x<.001||q.y<.001||q.x>.999||q.y>.999)return 1.;if(uAz.z>.5)return texture(uKs,vec3(q.xy,q.z-uPn.w));\n'
+' float a0=ign(gl_FragCoord.xy)*6.2832,zb=0.,c=0.;for(int i=0;i<10;i++){float r=sqrt((float(i)+.5)*.1)*uPn.x,a=a0+float(i)*2.39996;float z=texture(uKd,q.xy+vec2(cos(a),sin(a))*r).r;if(z<q.z-uPn.w){zb+=z;c+=1.;}}if(c<.5)return 1.;\n'
+' float w=clamp((q.z-zb/c)*uPn.y,uPn.z,uPn.x),s=0.;for(int i=0;i<14;i++){float r=sqrt((float(i)+.5)/14.)*w,a=a0+1.1+float(i)*2.39996;s+=texture(uKs,vec3(q.xy+vec2(cos(a),sin(a))*r,q.z-uPn.w));}return s/14.;}\n'
+'float skyS(vec3 p,vec3 n){vec3 q=(uSS*vec4(p+n*.018,1.)).xyz*.5+.5;if(q.x<.001||q.y<.001||q.x>.999||q.y>.999)return 1.;return texture(uSs,vec3(q.xy,q.z-uPn.w*1.6));}\n'
/* what falls on a point; a is the share of sky it sees */
+'vec3 irr(vec3 p,vec3 n,float a,out float sh){float k=dot(n,uL);sh=k>0.?keyS(p,n):0.;vec3 e=KC*max(k,0.)*sh;if(uAz.z>.5){float d=dot(n,uD);if(d>0.)e+=2.*skyR(uD)*d*skyS(p,n);}else e+=SM*a;return e;}\n'
/* the room as a shiny thing sees it: a tall window, a pale wall, a dim ceiling */
+'vec3 room(vec3 r,float ro){vec3 c=mix(vec3(.050,.036,.027),vec3(.19,.195,.21),smoothstep(-.1,.9,r.z));vec3 k=normalize(vec3(-.60,.20,.775)),a=normalize(cross(vec3(0.,0.,1.),k)),b=cross(k,a);float d=dot(r,k);float w=.012+ro*.55;if(d>0.){vec2 q=vec2(dot(r,a),dot(r,b))/d;vec2 e=smoothstep(vec2(.27,.36)+w,vec2(.27,.36)-w,abs(q));float bars=smoothstep(.010,.024+ro*.02,abs(q.x))*smoothstep(.010,.024+ro*.02,abs(q.y-.02));c+=vec3(8.6,8.0,7.0)*e.x*e.y*mix(bars,.90,clamp(ro*7.,0.,1.))/(1.+ro*7.);}c+=vec3(.95,1.05,1.20)*smoothstep(.80-ro*.4,.97,dot(r,normalize(vec3(.70,-.50,.50))));return c;}\n'
+'vec3 film(vec3 c){float m=max(c.r,max(c.g,c.b));c=mix(c,vec3(m),clamp((m-2.)/9.,0.,1.)*.5);c*=1.06;return clamp((c*(2.35*c+.03))/(c*(2.25*c+.52)+.10),0.,1.);}\n'
/* sky kept from a point of the board by the pieces standing round it (only while things move) */
+'float near(vec2 q,float z,vec2 own){float a=1.;\n#ifdef STAR\n return 1.;\n#else\n vec2 c0=floor(q+uBs.z);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 c=c0+vec2(i,j);if(c.x<0.||c.y<0.||c.x>=uBs.z*2.||c.y>=uBs.z*2.||c==own)continue;uint t=texelFetch(uF,ivec2(c),0).g;if(t>0u){float d=length(q-(c-uBs.z+.5));a*=mix(texture(uOc,vec2(d/1.6,(float(t)-.5)/8.)).r,1.,clamp(z*.8,0.,1.));}}return a;\n#endif\n}\n'
+'vec3 floorC(vec3 p,vec3 r){float t=-p.z/min(r.z,-.02);vec2 q=loc(p.xy+r.xy*min(t,3.));vec2 u=q/uBs.xy*.5+.5;return textureLod(uB,u,4.5).rgb*1.15;}\n';
var VC='uniform mat4 uVP;uniform vec2 uJ;vec4 put(vec3 p){vec4 c=uVP*vec4(p,1.);c.xy+=uJ*c.w;return c;}\n';
/* pieces */
var VTX='in vec3 p,n;in float a;in vec4 i0,i1;out vec3 vP,vN,vO;out float vA;flat out vec4 vI,vC;\nvec3 rot(vec3 q){float c=cos(i1.y),s=sin(i1.y);q.yz=vec2(q.y*c-q.z*s,q.y*s+q.z*c);c=cos(i1.x);s=sin(i1.x);return vec3(q.x*c-q.y*s,q.x*s+q.y*c,q.z);}\nvec3 wpos(){return rot(p*uUn*i0.w)+i0.xyz;}\n';
var VT=HD+VC+'uniform float uUn;'+VTX+'void main(){vO=p*uUn;vP=wpos();vN=rot(n);vA=a;vI=i1;vC=i0;gl_Position=put(vP);}';
var VSH=HD+'uniform mat4 uSM;uniform float uUn;in vec3 p,n;in float a;in vec4 i0,i1;\nvec3 rot(vec3 q){float c=cos(i1.y),s=sin(i1.y);q.yz=vec2(q.y*c-q.z*s,q.y*s+q.z*c);c=cos(i1.x);s=sin(i1.x);return vec3(q.x*c-q.y*s,q.x*s+q.y*c,q.z);}\nvoid main(){gl_Position=uSM*vec4(rot(p*uUn*i0.w)+i0.xyz,1.);}';
var FSH=HD+'void main(){}';
/* mirrored in the varnish of the board */
var VM=HD+VC+'uniform float uUn;'+VTX+'void main(){vO=p*uUn;vP=wpos();vN=rot(n);vA=a;vI=i1;vC=i0;gl_Position=put(vec3(vP.xy,-vP.z));}';
var MAT='uniform vec3 uPa[2],uPb[2],uPl[2];uniform vec4 uPg;\n'
/* turned wood: rings round an axis that runs almost straight up through the piece */
+'vec3 timber(vec3 q,float sd,int k,out float gl){vec3 s=q+vec3(sd*3.1-1.4,sd*5.3+.9,sd*7.7);float bend=(f3(s*vec3(1.6,1.6,.5))-.5)*.34;float r=(length(s.xy*vec2(1.,.82)+s.z*vec2(.05,.03))+bend)*uPg.x;float f=fract(r),id=floor(r);float late=smoothstep(.22,.90,f)*(1.-smoothstep(.90,1.,f))*(.35+.9*h1(vec2(id,sd*9.)));float fib=n3(s*vec3(95.,95.,5.)),fi=n3(s*vec3(38.,38.,1.6)+9.);float po=smoothstep(.78,.92,n3(s*vec3(120.,120.,9.)+31.));vec3 c=mix(uPa[k],uPb[k],smoothstep(.25,.75,f3(s*vec3(2.2,2.2,.7)+17.)));c=mix(c,uPl[k],clamp(late*uPg.y,0.,1.));c*=.86+.17*fib+.13*fi;c=mix(c,uPl[k]*.6,po*.35);gl=1.-po*.4;return c;}\n'
+'vec3 marb(vec3 q,float sd,int k){vec3 s=q*2.1+sd*17.;vec3 w=vec3(f3(s*1.2),f3(s*1.2+7.),f3(s*1.2+13.));float v=1.-abs(2.*f3(s*1.05+w*2.3)-1.);v=pow(v,30.)+pow(v,8.)*.15;float v2=pow(1.-abs(2.*f3(s*2.6+w*2.)-1.),44.);vec3 c=mix(uPa[k],uPb[k],f3(s*1.7+w*1.6));return mix(c,uPl[k],clamp(v*.75+v2*.3,0.,1.));}\n';
var FT=HD+NZ+LT+MAT+'uniform float uCr,uHq;in vec3 vP,vN,vO;in float vA;flat in vec4 vI,vC;out vec4 o;\n'
/* vI: turn, tilt, colour, seed   vC: place, size */
+'float crown(vec2 p){p/=.205;float x=abs(p.x);float t=.02+.50*abs(cos(p.x*3.70));float d=max(max(x-.86,p.y-t),-.34-p.y);d=min(d,max(x-.80,abs(p.y+.55)-.085));for(int i=-1;i<=1;i++)d=min(d,length(p-vec2(float(i)*.85,.64))-.115);return d*.205;}\n'
+'void main(){vec3 n=normalize(vN),v=normalize(uE-vP);if(dot(n,v)<0.)n=normalize(n-v*dot(n,v)*1.02);int k=vI.z>.5?1:0;float gl=1.;vec3 c=uPg.w>.5?marb(vO,vI.w,k):timber(vO,vI.w,k,gl);float gold=0.;\n'
+' if(uCr>.5&&vO.z>.200&&dot(vO.xy,vO.xy)<.075){float d=crown(vO.xy),w=max(fwidth(d),1e-5);gold=clamp(.5-d/w,0.,1.);float e=.004;vec2 g=vec2(crown(vO.xy+vec2(e,0.))-crown(vO.xy-vec2(e,0.)),crown(vO.xy+vec2(0.,e))-crown(vO.xy-vec2(0.,e)))/(2.*e);n=normalize(n+vec3(g,0.)*smoothstep(.014,.0,abs(d+.003))*.55);}\n'
+' vec2 q=loc(vP.xy);float a=vA;if(uAz.z<.5&&vP.z<1.3)a*=near(q,vP.z,floor(loc(vC.xy)+uBs.z));float sh;vec3 ir=irr(vP,n,a,sh);float lo=.5-.5*n.z;vec3 fc=floorC(vP,vec3(0.,0.,-1.));ir+=fc*(KC*.42+SM*.7)*lo*(.30+.70*smoothstep(0.,.7,vP.z))*(.4+.6*vA);\n'
+' vec3 col=c*ir;vec3 r=reflect(-v,n);float nv=max(dot(n,v),0.),F=.042+.958*pow(1.-nv,5.);vec3 rf=r.z>0.?room(r,uPg.z):mix(room(vec3(r.xy,.0),.3),floorC(vP,r)*(KC*.5+SM),smoothstep(0.,-.12,r.z));float oc=mix(.30,1.,clamp(vA*1.3,0.,1.))*mix(.55,1.,sh);col=col*(1.-F*.8)+rf*F*gl*oc*.90;\n'
+' if(gold>0.){vec3 g=vec3(.92,.50,.135);col=mix(col,g*(min(room(r,.30),vec3(2.2))*.62+ir*.36),gold);}\n'
+' o=vec4(film(col),1.);}';
var FM=HD+NZ+LT+MAT+'in vec3 vP,vN,vO;in float vA;flat in vec4 vI,vC;out vec4 o;void main(){if(vP.z<-.01)discard;vec3 n=normalize(vN);int k=vI.z>.5?1:0;float kf=exp(-vP.z*1.15);vec3 c=mix(uPa[k],uPb[k],.5)*(KC*max(dot(n,normalize(vec3(-.60,.20,.775))),0.)*.6+SM*vA);o=vec4(film(c)*kf,kf);}';
/* marbles: light goes in, bends, comes out again */
var FG=HD+NZ+LT+'uniform vec3 uG[8],uW[8];uniform float uR;in vec3 vP,vN,vO;in float vA;flat in vec4 vI,vC;out vec4 o;\n'
+'vec3 wood(vec3 p,vec2 c,vec3 g){vec2 q=loc(p.xy);vec3 t=textureLod(uB,q/uBs.xy*.5+.5,1.).rgb;float d=length(p.xy-c)/uR;vec2 f=p.xy-c+uL.xy*uR*.62;return t*(mix(.34,.95,smoothstep(.55,1.3,d))+3.4*exp(-dot(f,f)/(uR*uR)*7.));}\n'
+'void main(){vec3 C=vC.xyz,d=normalize(vP-uE);vec3 oc=uE-C;float b=dot(oc,d),h=b*b-dot(oc,oc)+uR*uR;h=sqrt(max(h,0.));vec3 p1=uE+d*(-b-h),n=normalize(p1-C);int id=int(vI.z+.5);vec3 g=uG[id],w=uW[id];float nv=max(dot(n,-d),0.);\n'
+' float sh;vec3 ir=irr(p1,n,.5+.5*n.z,sh);vec3 col;\n'
+' if(id>5){vec3 s=(p1-C)*9.+vI.w*30.;float m=f3(s);col=mix(vec3(.10,.10,.105),vec3(.30,.295,.285),smoothstep(.3,.7,m))*(.8+.4*n3(s*6.))*ir;}\n'
+' else{vec3 r1=refract(d,n,1./1.5);float l=-2.*dot(r1,p1-C);vec3 p2=p1+r1*l,n2=(p2-C)/uR;vec3 r2=refract(r1,-n2,1.5),seen;if(dot(r2,r2)<.01)seen=vec3(.10);else if(r2.z<-.02){float t=clamp((-.06-p2.z)/r2.z,0.,3.);seen=wood(p2+r2*t,C.xy,g);}else seen=room(r2,.05)*.7;float ln=l/uR;col=seen*pow(g,vec3(ln*.92+.10))*1.25;\n'
+'  float ga=pow(max(dot(n2,-uL),0.),2.6)*.95+pow(max(dot(n2,-uL),0.),9.)*1.6;col+=w*ga*pow(g,vec3(.5))*.52*mix(.35,1.,sh)+w*.030;\n'
/* a twisted ribbon of milky glass */
+'  float ct=cos(vI.x+vI.w*40.),st=sin(vI.x+vI.w*40.),cx=cos(vI.y+vI.w*23.),sx=sin(vI.y+vI.w*23.);float sw=0.;for(int i=0;i<9;i++){vec3 u=(mix(p1,p2,(float(i)+.5)/9.)-C)/uR;u.yz=vec2(u.y*cx-u.z*sx,u.y*sx+u.z*cx);u.xy=vec2(u.x*ct-u.y*st,u.x*st+u.y*ct);float an=u.x*2.7+vI.w*20.,y=u.y*cos(an)+u.z*sin(an);sw+=exp(-y*y*120.)*smoothstep(.92,.5,length(u))*.36;}sw=clamp(sw,0.,1.);col=mix(col,mix(vec3(.93,.90,.84),w*1.3+.12,.62)*(.20+.55*ir)*pow(g,vec3(.42)),sw*.74);}\n'
+' float F=.040+.96*pow(1.-nv,5.);vec3 r=reflect(d,n);vec3 rf=r.z<.02?wood(p1+r*uR,C.xy+9.,g)*.7:room(r,.0);col=col*(1.-F)*(1.-.30*pow(1.-nv,2.5))+rf*F*mix(.7,1.,sh)*1.05;o=vec4(film(col),1.);}';
/* the board */
var VB=HD+VC+'uniform vec4 uAz;in vec3 p,n;out vec3 vP,vN;out vec2 vQ;void main(){vQ=p.xy;vP=vec3(p.x*uAz.x-p.y*uAz.y,p.x*uAz.y+p.y*uAz.x,p.z);vN=vec3(n.x*uAz.x-n.y*uAz.y,n.x*uAz.y+n.y*uAz.x,n.z);gl_Position=put(vP);}';
var VBS=HD+'uniform mat4 uSM;uniform vec4 uAz;in vec3 p,n;void main(){gl_Position=uSM*vec4(p.x*uAz.x-p.y*uAz.y,p.x*uAz.y+p.y*uAz.x,p.z,1.);}';
var FB=HD+NZ+LT+'in vec3 vP,vN;in vec2 vQ;out vec4 o;uniform sampler2D uRf;uniform vec4 uV;uniform float uMi,uGo,uR;uniform vec3 uG[8];\n'
+'vec4 mark(uint f,vec2 q,vec3 base){vec4 m=vec4(0.);float r=length(q),s=max(abs(q.x),abs(q.y)),w=max(fwidth(r),1e-4);\n'
+' if((f&128u)>0u){float e=smoothstep(.030,.018,abs(s-.40));m=vec4(vec3(.62,.40,.13),e*.8);}\n'
+' if((f&1u)>0u)m=mix(m,vec4(.92,.62,.10,1.),.42*(1.-.35*smoothstep(.5,.2,s)));\n'
+' if((f&2u)>0u)m=mix(m,vec4(1.,.74,.16,1.),.62*mix(.45,1.,smoothstep(.22,.5,s)));\n'
+' if((f&16u)>0u)m=mix(m,vec4(.18,.80,.36,1.),.60*mix(.5,1.,smoothstep(.22,.5,s)));\n'
+' if((f&4u)>0u)m=mix(m,vec4(.90,.05,.02,1.),.80*exp(-r*r*5.));\n'
+' if((f&64u)>0u){float e=clamp((.030-abs(r-.462))/w+.5,0.,1.);m=mix(m,vec4(1.,.74,.20,1.),e*.85);}\n'
+' if((f&8u)>0u){float d=clamp((.150-r)/w+.5,0.,1.),e=clamp((.172-r)/w+.5,0.,1.);m=mix(m,vec4(1.,.90,.58,1.),e*.85);m=mix(m,vec4(.030,.30,.135,1.),d);}\n'
+' if((f&32u)>0u){float d=clamp((.030-abs(r-.440))/w+.5,0.,1.),e=clamp((.048-abs(r-.440))/w+.5,0.,1.);m=mix(m,vec4(1.,.90,.58,1.),e*.85);m=mix(m,vec4(.030,.30,.135,1.),d);}return m;}\n'
+'void main(){vec3 n=normalize(vN),v=normalize(uE-vP),p=vP;vec2 q=vQ;vec4 t=texture(uB,q/uBs.xy*.5+.5);vec3 c=t.rgb;float gl=t.a,a=clamp(.5+.5*n.z,0.,1.),dk=1.,ring=0.;vec4 mk=vec4(0.);vec3 tint=vec3(1.);float block=0.;vec3 ca=vec3(0.);\n'
+'#ifdef STAR\n'
+' if(n.z>.9){float ry=q.y/.8660254;vec2 bc=vec2(0.),bi=vec2(-9.);float bd=9.;for(int j=0;j<2;j++){float r=floor(ry)+float(j);float x=2.*q.x,pr=mod(r+8.,2.);x=2.*floor((x-pr)*.5+.5)+pr;vec2 h=vec2(x*.5,r*.8660254);float d=length(q-h);if(d<bd){bd=d;bc=h;bi=vec2(x+12.,r+8.);}}uvec4 s=uvec4(0u);if(bi.x>=0.&&bi.x<25.&&bi.y>=0.&&bi.y<17.)s=texelFetch(uF,ivec2(bi),0);\n'
/* shadow and focused light of the marble towards the lamp */
+'  vec2 up=loc(uL.xy)/uL.z*uR*.72,qq=q+up;float r2=floor(qq.y/.8660254+.5),pr=mod(r2+8.,2.),x2=2.*floor((2.*qq.x-pr)*.5+.5)+pr;ivec2 ci=ivec2(int(x2)+12,int(r2)+8);if(ci.x>=0&&ci.x<25&&ci.y>=0&&ci.y<17){uint k=texelFetch(uF,ci,0).g;if(k>0u&&k<7u){vec3 g=uG[int(k)-1];tint=g;vec2 e=q-(vec2(x2*.5,r2*.8660254)-loc(uL.xy)/uL.z*uR*1.02);ca=g*2.1*exp(-dot(e,e)*26.)*step(.31,bd);}}\n'
+'  if(s.r>0u){float rh=.30,Rb=.36,zc=.199;if(bd<rh){vec3 d=-v;vec3 C=vec3(bc,zc);vec3 lp=vec3(q,0.),ld=vec3(loc(d.xy),d.z);vec3 oc=lp-C;float b=dot(oc,ld),h=b*b-dot(oc,oc)+Rb*Rb;float tt=-b+sqrt(max(h,0.));vec3 hp=lp+ld*tt;vec3 hn=(C-hp)/Rb;vec3 L=vec3(loc(uL.xy),uL.z);vec2 ex=hp.xy-L.xy*hp.z/L.z*1.;ex=hp.xy+L.xy*(-hp.z/L.z);float so=length(ex-bc);block=smoothstep(rh-.05,rh+.05,so);c=texture(uB,hp.xy/uBs.xy*.5+.5).rgb*.80;n=normalize(vec3(hn.x*uAz.x-hn.y*uAz.y,hn.x*uAz.y+hn.y*uAz.x,hn.z));p=vec3(p.xy+(hp.xy-q).x*uAz.xy+(hp.xy-q).y*vec2(-uAz.y,uAz.x),0.);dk=mix(.42,1.,smoothstep(-.16,.0,hp.z));gl*=.5;}\n'
+'   else{float e=smoothstep(rh+.045,rh,bd);vec2 g=normalize(q-bc)*-e*.75;g=vec2(g.x*uAz.x-g.y*uAz.y,g.x*uAz.y+g.y*uAz.x);n=normalize(vec3(g,1.));c*=1.+.12*e;}\n'
+'   float w=max(fwidth(bd),1e-4);if(s.b>0u&&s.g==0u){float k=s.b==1u?1.:.0;if(s.b==2u){float e=clamp((.016-abs(bd-.350))/w+.5,0.,1.);mk=vec4(1.,.86,.55,e*.42);}else{float d2=clamp((.050-abs(bd-.375))/w+.5,0.,1.),e2=clamp((.074-abs(bd-.375))/w+.5,0.,1.);mk=vec4(mix(vec3(.02,.012,.006),vec3(1.,.76,.26),d2),max(d2,e2*.55));if(bd<rh)mk=vec4(1.,.72,.24,.30);}}}}\n'
+'#else\n'
+' if(n.z>.9&&max(abs(q.x),abs(q.y))<uBs.z){vec2 ce=floor(q+uBs.z);mk=mark(texelFetch(uF,ivec2(ce),0).r,fract(q+uBs.z)-.5,c);}\n'
+' if(n.z>.9&&uAz.z<.5)a*=near(q,0.,vec2(-9.));\n'
+'#endif\n'
+' c=mix(c,mk.rgb*.62,mk.a);n=normalize(n+vec3(vn(q*vec2(9.,60.))-.5,vn(q*vec2(8.,55.)+40.)-.5,0.)*.010*uGo);float sh;vec3 ir;\n'
+'#ifdef STAR\n ir=irr(p,n,a*dk,sh);float kl=max(dot(n,uL),0.);ir-=KC*kl*sh*block;ir*=dk;ir+=KC*kl*(1.-sh)*tint*.20*(1.-block);ir+=ca*(1.-sh)*KC*.42;\n#else\n ir=irr(p,n,a,sh);\n#endif\n'
+' vec3 col=c*ir;vec3 r=reflect(-v,n);float F=.040+.96*pow(1.-max(dot(n,v),0.),5.);vec3 rf=min(room(r,.42),vec3(1.0))*.75;if(uMi>.5&&vN.z>.9){vec2 uv=gl_FragCoord.xy/uV.xy+vec2(vn(q*70.+uAz.w*3.7)-.5,vn(q*70.+uAz.w*5.1+9.)-.5)*.0030*uGo;vec4 m=textureLod(uRf,uv,1.);rf=rf*(1.-m.a)+m.rgb*1.4;}\n'
+' col=col*(1.-F*.6)+rf*F*gl*uGo*(1.-mk.a*.6)*mix(.5,1.,sh);o=vec4(film(col),1.);}';
/* the table under it */
var FP=HD+NZ+LT+'in vec3 vP,vN;in vec2 vQ;out vec4 o;uniform sampler2D uX;uniform vec4 uV;uniform vec2 uHf;\n'
+'void main(){vec2 t=vP.xy*.105+.31;vec3 s=pow(texture(uX,t*vec2(1.,2.),.4).rgb,vec3(2.2));vec3 c=mix(vec3(.036,.0165,.0085),vec3(dot(s,vec3(.33)))*vec3(1.35,.74,.41),.32)*1.15;vec3 n=vec3(0.,0.,1.),v=normalize(uE-vP);vec2 q=abs(loc(vP.xy))-uHf;float d=length(max(q,0.));float a=1.-.62*exp(-d*1.7);float sh;vec3 ir=irr(vP,n,a,sh);vec2 z=(gl_FragCoord.xy/uV.xy-.5)*vec2(uV.x/uV.y,1.);float pool=1./(1.+dot(z-vec2(-.10,.10),z-vec2(-.10,.10))*2.4);vec3 r=reflect(-v,n);float F=.03+.7*pow(1.-v.z,5.);vec3 col=c*ir+min(room(r,.5),vec3(.8))*F*.30*mix(.4,1.,sh);o=vec4(film(col*mix(.22,1.06,pool*pool)),1.);}';
/* the board\'s own wood, inlays and letters, painted once into a texture */
var VQ=HD+'in vec2 p;out vec2 vU;void main(){vU=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
var FK=HD+NZ+'in vec2 vU;out vec4 o;uniform vec4 uBs;uniform vec3 uC[9];uniform vec3 uS[6];uniform float uTy,uFr;uniform sampler2D uTx;\n'
+'vec4 ven(vec2 p,float sd,vec3 a,vec3 b,vec3 l,float fq){p+=vec2(h1(vec2(sd,1.7)),h1(vec2(sd,7.3)))*37.;float w=(fb(vec2(p.x*.42,p.y*1.1))-.5)*1.15+(fb(vec2(p.x*1.6,p.y*4.))-.5)*.13;float r=(p.y+w)*fq;float f=fract(r);float lt=smoothstep(.20,.90,f)*(1.-smoothstep(.90,1.,f))*(.25+.95*h1(vec2(floor(r),sd)));float fi=vn(vec2(p.x*6.,p.y*130.)),f2=vn(vec2(p.x*15.,p.y*290.)),po=smoothstep(.76,.90,vn(vec2(p.x*9.,p.y*105.)+31.));vec3 c=mix(a,b,smoothstep(.2,.8,fb(p*vec2(.7,2.6)+9.)));c=mix(c,l,lt*.50);c*=.84+.20*fi+.13*f2;c=mix(c,l*.55,po*.42);return vec4(c,1.-po*.55);}\n'
+'vec4 sto(vec2 p,float sd,vec3 a,vec3 b,vec3 l){p+=vec2(h1(vec2(sd,2.7)),h1(vec2(sd,8.3)))*31.;vec2 w=vec2(fb(p*1.2),fb(p*1.2+9.));float v=pow(1.-abs(2.*fb(p*.7+w*1.5+4.)-1.),46.),v0=pow(1.-abs(2.*fb(p*.7+w*1.5+4.)-1.),9.),v2=pow(1.-abs(2.*fb(p*2.1+w*1.7)-1.),60.);vec3 c=mix(a,b,fb(p*1.5+w*1.8));c*=.94+.12*vn(p*60.);return vec4(mix(c,l,clamp(v*.62+v2*.26+v0*.10,0.,1.)),1.2);}\n'
+'vec4 pick(vec2 p,float sd,int k,float fq){return uTy>.5?sto(p,sd,uC[k],uC[k+1],uC[k+2]):ven(p,sd,uC[k],uC[k+1],uC[k+2],fq);}\n'
+'float hexa(vec2 p,float r){const vec4 k=vec4(-.5,.8660254,.5773503,1.7320508);p=abs(p);p-=2.*min(dot(k.xy,p),0.)*k.xy;p-=2.*min(dot(k.yx,p),0.)*k.yx;p-=vec2(clamp(p.x,r*k.z,r*k.w),r);return length(p)*sign(p.y);}\n'
+'void main(){vec2 p=(vU*2.-1.)*uBs.xy;vec4 c;float px=fwidth(p.x);\n'
+'#ifdef STAR\n'
+' c=ven(p*vec2(.62,.62),floor((p.y+20.)/2.6)*3.7+1.,uC[0],uC[1],uC[2],3.2);float se=abs(fract((p.y+20.)/2.6)-.5);c.rgb*=1.-.40*smoothstep(.4975,.4995,se);int id=-1;float m=3.897;for(int k=0;k<6;k++){float a=(float(k)*60.-90.)*.01745329;vec2 d=vec2(cos(a),sin(a));if(dot(p,d)>m){id=k;}}\n'
+' float mm=9.;for(int k=0;k<3;k++){float a=(float(k)*60.-90.)*.01745329;mm=min(mm,abs(abs(dot(p,vec2(cos(a),sin(a))))-m));}float st=hexa(p,3.4641)-.72;float hd=9.;for(int j=0;j<2;j++){float r=floor(p.y/.8660254)+float(j),pr=mod(r+8.,2.),x=2.*floor((2.*p.x-pr)*.5+.5)+pr;hd=min(hd,length(p-vec2(x*.5,r*.8660254)));}if(id>=0){vec3 g=uS[id];c.rgb=mix(c.rgb,(c.rgb*1.55+.02)*g,.90);}c.rgb=mix(c.rgb,uC[6]*.6,smoothstep(.022+px,.022,mm)*smoothstep(-.1,-.2,st)*.85*smoothstep(.33,.36,hd));\n'
+' float gv=9.;for(int k=0;k<3;k++){float a=(float(k)*60.-90.)*.01745329;float y=dot(p,vec2(cos(a),sin(a)))/.8660254;gv=min(gv,abs(y-floor(y+.5))*.8660254);}c.rgb*=1.-.42*smoothstep(.016+px,.016,gv)*smoothstep(-.69,-.74,st)*smoothstep(.33,.36,hd);\n'
+' float ln=abs(st+.32);c.rgb=mix(c.rgb,uC[8],smoothstep(.030+px,.030,ln));if(st>-.27)c=ven(p.yx*.7,31.,uC[3],uC[4],uC[5],4.);\n'
+'#else\n'
+' float h=uBs.z;vec2 q=abs(p);float m=max(q.x,q.y);if(m<h){vec2 ce=floor(p+h),f=abs(fract(p+h)-.5);bool dk=mod(ce.x+ce.y,2.)<.5;float sd=ce.x*3.17+ce.y*7.31+1.;c=pick(p+0.,sd,dk?3:0,dk?6.5:5.);float e=.5-max(f.x,f.y);c.rgb*=(1.-.45*smoothstep(.007+px,.003,e))*(.94+.12*h1(ce+3.));}\n'
+' else{bool sx=q.x>q.y;vec2 s=sx?p.yx:p;c=pick(s*1.,sx?(p.x>0.?41.:43.):(p.y>0.?45.:47.),6,5.);float mi=abs(q.x-q.y);c.rgb*=1.-.45*smoothstep(.010+px,.004,mi);float e=m-h;vec3 il=uS[0];float a=smoothstep(.050-px,.050+px,e)*smoothstep(.092+px,.092-px,e);c.rgb=mix(c.rgb,vec3(.010,.006,.004),smoothstep(.052+px,.040,e)*.92);c.rgb=mix(c.rgb,il*(.8+.3*vn(p*90.)),a);c.rgb=mix(c.rgb,vec3(.010,.006,.004),smoothstep(.012+px,.010,abs(e-.104))*.85);float b=smoothstep(.012+px,.010,abs(e-uFr*.86));c.rgb=mix(c.rgb,il,b*.55);float tx=texture(uTx,vec2(vU.x,1.-vU.y)).a;c.rgb=mix(c.rgb,il*1.05,tx*.95);}\n'
+'#endif\n o=c;}';
var FSHOW=HD+'in vec2 vU;out vec4 o;uniform sampler2D uX;uniform vec4 uV;float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}void main(){vec3 c=texture(uX,vU*uV.zw).rgb;c=pow(max(c,0.),vec3(1./2.2));o=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1.);}';
var FCOPY=HD+'in vec2 vU;out vec4 o;uniform sampler2D uX;uniform vec4 uV;void main(){o=vec4(texture(uX,vU*uV.zw).rgb,1.);}';

/* ------------------------------------------------ WebGL */
function prog(v,f,n){if(kind==='chinese'){v=v.replace('300 es\n','300 es\n#define STAR 1\n');f=f.replace('300 es\n','300 es\n#define STAR 1\n')}var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(s){var h=gl.createShader(s[0]);gl.shaderSource(h,s[1]);gl.compileShader(h);gl.attachShader(p,h);p['s'+s[0]]=h});['p','n','a','i0','i1'].forEach(function(a,i){gl.bindAttribLocation(p,i,a)});gl.linkProgram(p);p.n=n;return p}
function rdy(p){if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(p.n+': '+(gl.getShaderInfoLog(p['s'+gl.FRAGMENT_SHADER])||gl.getShaderInfoLog(p['s'+gl.VERTEX_SHADER])||gl.getProgramInfoLog(p)));var o={p:p},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var u=gl.getActiveUniform(p,i).name.replace('[0]','');o[u]=gl.getUniformLocation(p,u)}return o}
function buf(d,t){var b=gl.createBuffer();gl.bindBuffer(t||gl.ARRAY_BUFFER,b);gl.bufferData(t||gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b}
function tx(fmt,w,h,o){o=o||{};var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,o.m||1,fmt,w,h);par(o.min||gl.LINEAR,o.mag||gl.LINEAR,o.wrap||gl.CLAMP_TO_EDGE);return t}
function par(a,b,w){gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,a);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,b);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w)}
function fbo(c,d){var f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);if(c)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,c,0);if(d)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,d,0);return f}
var qv=null,smp=null,K={},F={};
function setup(){
 if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))throw Error('no float targets');
 var L={t:prog(VT,kind==='chinese'?FG:FT,'piece'),b:prog(VB,FB,'board'),p:prog(VB,FP,'table'),s:prog(VSH,FSH,'shadow'),bs:prog(VBS,FSH,'board shadow'),k:prog(VQ,FK,'wood'),o:prog(VQ,FSHOW,'show'),c:prog(VQ,FCOPY,'copy')},i;if(kind!=='chinese')L.m=prog(VM,FM,'mirror');for(i in L)P[i]=rdy(L[i]);
 qv=gl.createVertexArray();gl.bindVertexArray(qv);buf(new Float32Array([-1,-1,1,-1,-1,1,1,1]));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 smp=gl.createSampler();gl.samplerParameteri(smp,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.samplerParameteri(smp,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);gl.samplerParameteri(smp,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.samplerParameteri(smp,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.samplerParameteri(smp,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.samplerParameteri(smp,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 K.n=lv>1?1024:2048;K.a=tx(gl.DEPTH_COMPONENT24,K.n,K.n,{min:gl.NEAREST,mag:gl.NEAREST});K.fa=fbo(null,K.a);K.b=tx(gl.DEPTH_COMPONENT24,K.n,K.n,{min:gl.NEAREST,mag:gl.NEAREST});K.fb=fbo(null,K.b);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);wood=blank([70,42,24,255]);photo();F={};bakeKey='';T.board=null;for(i in T)if(T[i]&&T[i].src)load(i,T[i].src)}
function blank(c){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(c));return t}
function photo(){var i=new Image();i.onload=function(){if(!gl)return;var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D);par(gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR,gl.MIRRORED_REPEAT);aniso();wood=t;wake()};i.src='real/3-wood.webp'}
function aniso(){var e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}
/* models: v [x,y,z int16, normal int8, sky uint8], triangles, sky kept from the board around */
function load(k,m){var o=T[k]={src:m,n:m.ix.length,un:m.un||1/16000,oc:m.oc,r:m.r,h:m.h};o.vao=gl.createVertexArray();gl.bindVertexArray(o.vao);buf(m.v);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.SHORT,false,10,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.BYTE,true,10,6);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,1,gl.UNSIGNED_BYTE,true,10,9);buf(m.ix,gl.ELEMENT_ARRAY_BUFFER);o.ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,o.ib);for(var i=0;i<2;i++){gl.enableVertexAttribArray(3+i);gl.vertexAttribPointer(3+i,4,gl.FLOAT,false,32,i*16);gl.vertexAttribDivisor(3+i,1)}gl.bindVertexArray(null);if(TY.indexOf(k)<0)TY.push(k)}
function unpack(b){var d=new DataView(b.buffer,b.byteOffset),n=d.getUint32(4,true),q=8,M=[],i,j,c;for(i=0;i<n;i++){var m={nv:d.getUint32(q,true),nf:d.getUint32(q+4,true),oc:b.slice(q+8,q+32)};M.push(m);q+=32}var L=[],at=q+20;for(i=0;i<5;i++){L.push(at);at+=d.getUint32(q+i*4,true)}
 M.forEach(function(m){var V=m.nv,v=new ArrayBuffer(V*10),s=new Int16Array(v),y=new Int8Array(v),u=new Uint8Array(v),x;for(c=0;c<3;c++){x=0;for(j=0;j<V;j++){var z=b[L[0]+c*V+j]|b[L[1]+c*V+j]<<8;x+=z>>>1^-(z&1);s[j*5+c]=x}}L[0]+=V*3;L[1]+=V*3;for(c=0;c<3;c++){x=0;for(j=0;j<V;j++){x=x+b[L[2]+c*V+j]&255;y[j*10+6+c]=x<<24>>24}}L[2]+=V*3;x=0;for(j=0;j<V;j++){x=x+b[L[3]+j]&255;u[j*10+9]=x}L[3]+=V;
  var ix=new Uint16Array(m.nf*3),hw=0,p=L[4];for(j=0;j<ix.length;j++){var a=0,sh=0,e;do{e=b[p++];a|=(e&127)<<sh;sh+=7}while(e&128);ix[j]=hw-a;if(!a)hw++}L[4]=p;m.v=v;m.ix=ix;var r=0,h=0;for(j=0;j<V;j++){r=Math.max(r,Math.hypot(s[j*5],s[j*5+1]));h=Math.max(h,s[j*5+2])}m.r=r/16000;m.h=h/16000});return M}
function fetchSet(url,names){want++;if(typeof DecompressionStream==='undefined')return fail('old browser');fetch(url).then(function(r){if(!r.ok)throw Error(r.status);return new Response(r.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()}).then(function(a){if(!on&&!gl)return;unpack(new Uint8Array(a)).forEach(function(m,i){load(names[i],m)});occl();ready++;dirty=true;wake()}).catch(function(e){fail('pieces missing: '+e.message)})}
function occl(){var d=new Uint8Array(24*8).fill(255);TY.forEach(function(k,i){if(T[k].oc)d.set(T[k].oc,i*24)});K.oc=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,K.oc);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,24,8,0,gl.RED,gl.UNSIGNED_BYTE,d);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);par(gl.LINEAR,gl.LINEAR,gl.CLAMP_TO_EDGE)}
function sphere(R){var A=44,B=26,v=new ArrayBuffer((A+1)*(B+1)*10),s=new Int16Array(v),y=new Int8Array(v),u=new Uint8Array(v),ix=[],i,j,n=0;for(j=0;j<=B;j++)for(i=0;i<=A;i++){var t=Math.PI*j/B,f=2*Math.PI*i/A,q=[Math.sin(t)*Math.cos(f),Math.sin(t)*Math.sin(f),Math.cos(t)];for(var c=0;c<3;c++){s[n*5+c]=q[c]*R*1.003*16000;y[n*10+6+c]=q[c]*127}u[n*10+9]=255;n++}for(j=0;j<B;j++)for(i=0;i<A;i++){var a=j*(A+1)+i,b=a+A+1;ix.push(a,b,a+1,a+1,b,b+1)}return{v:v,ix:new Uint16Array(ix),r:R,h:R*2}}
/* a slab with a soft edge, from its outline */
function slab(out,th,bv){var n=out.length,v=[],ix=[],pr=[],i,k;pr.push([0,-th,1,0]);pr.push([0,-bv,1,0]);for(i=1;i<=6;i++){var a=i/6*Math.PI/2;pr.push([bv*(1-Math.cos(a)),-bv+bv*Math.sin(a),Math.cos(a),Math.sin(a)])}
 var nr=out.map(function(p,i){var a=out[(i+n-1)%n],b=out[(i+1)%n],x=b[1]-a[1],y=a[0]-b[0],l=Math.hypot(x,y);return[x/l,y/l]});
 pr.forEach(function(q){for(i=0;i<n;i++)v.push(out[i][0]-nr[i][0]*q[0],out[i][1]-nr[i][1]*q[0],q[1],nr[i][0]*q[2],nr[i][1]*q[2],q[3])});for(k=0;k<pr.length-1;k++)for(i=0;i<n;i++){var j=(i+1)%n;ix.push(k*n+i,k*n+j,k*n+n+i,k*n+j,k*n+n+j,k*n+n+i)}
 var c=v.length/6,b=(pr.length-1)*n;v.push(0,0,0,0,0,1);for(i=0;i<n;i++)v.push(v[(b+i)*6],v[(b+i)*6+1],0,0,0,1);for(i=0;i<n;i++)ix.push(c,c+1+i,c+1+(i+1)%n);
 var o={n:ix.length,vao:gl.createVertexArray()};gl.bindVertexArray(o.vao);buf(new Float32Array(v));for(i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}buf(new Uint16Array(ix),gl.ELEMENT_ARRAY_BUFFER);gl.bindVertexArray(null);return o}
function outline(){var o=[],i,k;if(kind==='chinese'){var m=.72,R=6.928;for(i=0;i<6;i++){var a=(i*60-90)*Math.PI/180,x=R*Math.cos(a),y=R*Math.sin(a);for(k=-8;k<=8;k++){var b=a+k/8*Math.PI/3;o.push([x+m*Math.cos(b),y+m*Math.sin(b)])}
  /* the notch between two points, with a small round */
  var c=a+Math.PI/6,rr=.42,D=(3.4641+m)/Math.cos(Math.PI/6)+rr/Math.cos(Math.PI/6);for(k=-5;k<=5;k++){var e=c+Math.PI+k/5*Math.PI/6*-1;o.push([D*Math.cos(c)+rr*Math.cos(e),D*Math.sin(c)+rr*Math.sin(e)])}}return o}
 var h=half+FR,r=.13;[[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]].forEach(function(q){for(k=0;k<=6;k++){var a=(q[2]+k*15)*Math.PI/180;o.push([q[0]*(h-r)+r*Math.cos(a),q[1]*(h-r)+r*Math.sin(a)])}});
 /* extra points along the sides keep the light even */
 var f=[];o.forEach(function(p,i){f.push(p);var q=o[(i+1)%o.length],d=Math.hypot(q[0]-p[0],q[1]-p[1]);for(k=1;k<d&&d>1;k++)f.push([mix(p[0],q[0],k/d),mix(p[1],q[1],k/d)])});return f}

/* ------------------------------------------------ materials */
var c3=function(s){return s.map(function(v){return Math.pow(v/255,2.2)})};
var BOARDS={ /* light a b line, dark a b line, frame a b line, inlay, stone, gloss */
 chess:{l:[[.49,.345,.190],[.415,.280,.142],[.265,.150,.066]],d:[[.150,.066,.029],[.105,.042,.018],[.036,.013,.006]],f:[[.074,.029,.0140],[.048,.0180,.0088],[.016,.006,.003]],i:[.56,.36,.155],g:.9},
 wood:{l:[[.445,.310,.172],[.375,.248,.125],[.25,.140,.062]],d:[[.125,.036,.0135],[.086,.0225,.0085],[.030,.007,.003]],f:[[.078,.0225,.0088],[.051,.0135,.0056],[.018,.005,.0022]],i:[.58,.40,.20],g:.95},
 green:{l:[[.43,.405,.325],[.37,.340,.260],[.24,.20,.13]],d:[[.0115,.0520,.0310],[.0052,.0280,.0175],[.30,.40,.32]],f:[[.0110,.0340,.0220],[.0060,.0190,.0130],[.16,.22,.18]],i:[.78,.56,.22],s:1,g:1.25},
 blue:{l:[[.42,.435,.450],[.355,.370,.390],[.16,.18,.22]],d:[[.0120,.0340,.0860],[.0052,.0165,.0460],[.36,.40,.46]],f:[[.0090,.0170,.0420],[.0055,.0100,.0250],[.18,.22,.28]],i:[.78,.60,.28],s:1,g:1.25},
 gray:{l:[[.43,.427,.418],[.365,.362,.354],[.16,.158,.155]],d:[[.030,.031,.034],[.016,.0165,.018],[.42,.41,.39]],f:[[.085,.085,.088],[.055,.055,.057],[.30,.30,.30]],i:[.62,.62,.62],s:1,g:1.25},
 rose:{l:[[.45,.375,.330],[.39,.310,.270],[.24,.150,.125]],d:[[.130,.027,.027],[.080,.0145,.0155],[.42,.25,.22]],f:[[.080,.018,.018],[.050,.011,.011],[.30,.16,.14]],i:[.80,.54,.30],s:1,g:1.25},
 night:{l:[[.225,.250,.290],[.165,.188,.225],[.38,.41,.46]],d:[[.022,.026,.036],[.013,.0155,.022],[.12,.14,.18]],f:[[.0125,.013,.016],[.0085,.009,.011],[.05,.055,.065]],i:[.62,.66,.74],s:1,g:1.15},
 star:{l:[[.44,.265,.120],[.355,.200,.082],[.20,.092,.033]],d:[[.130,.052,.022],[.086,.032,.014],[.030,.011,.005]],f:[[.085,.030,.014],[.055,.019,.009],[.48,.30,.12]],i:[.56,.36,.155],g:.9}};
var SETS={ /* two colours: a, b, line; rings, line strength, roughness, stone */
 ebony:{a:[[.495,.270,.088],[.0195,.0145,.0125]],b:[[.405,.205,.060],[.0125,.0092,.0080]],l:[[.255,.108,.028],[.0045,.0032,.0028]],g:[9,.50,.055,0]},
 rosewood:{a:[[.495,.270,.088],[.120,.022,.0110]],b:[[.405,.205,.060],[.074,.012,.0065]],l:[[.255,.108,.028],[.016,.0035,.0022]],g:[9,.62,.055,0]},
 stone:{a:[[.56,.54,.505],[.0230,.0240,.0260]],b:[[.48,.46,.42],[.0130,.0135,.0150]],l:[[.29,.265,.23],[.15,.147,.14]],g:[9,.5,.03,1]},
 draughts:{a:[[.255,.0105,.0065],[.0190,.0150,.0135]],b:[[.180,.0062,.0040],[.0120,.0094,.0085]],l:[[.085,.0022,.0016],[.0045,.0035,.0030]],g:[8,.55,.050,0]}};
var GC=[[.95,.050,.055],[1.,.36,.030],[1.,.80,.060],[.060,.70,.22],[.060,.34,.95],[.50,.13,.90]],GW=[[.98,.045,.05],[1.,.30,.02],[1.,.72,.05],[.03,.62,.16],[.05,.25,.98],[.46,.08,.94]];
function pal(){return BOARDS[kind==='chinese'?'star':look.theme]||BOARDS.chess}
/* letters and numbers on the frame */
function letters(z){var c=document.createElement('canvas');c.width=c.height=z;var x=c.getContext('2d'),S=z/((half+FR)*2),i,m=half+.10+(FR-.18)/2+.02;if(kind!=='chess'||!look.coords)return c;x.translate(z/2,z/2);x.scale(S,S);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';x.font='600 .27px "S3 Serif",Georgia,serif';for(var k=0;k<2;k++){for(i=0;i<8;i++){var q=k?7-i:i;x.fillText('abcdefgh'[q],i-3.5,m+.075);x.fillText(''+(k?q+1:8-i),-m,i-3.5+.095)}x.rotate(Math.PI)}return c}
function bake(){var px=project(half+0,0,0)[0]-project(half-1,0,0)[0],b=pal(),hs=ext(),z=Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE),Math.max(512,Math.pow(2,Math.ceil(Math.log(px*dpr*Q*hs*2*1.15)/Math.LN2))));if(lv>1)z=Math.min(z,1024);else if(cw*ch*dpr*dpr<2.6e6)z=Math.min(z,2048);
 var k=[z,look.theme,look.coords,kind,N,fontOK].join();if(k===bakeKey)return;if(K.wt)gl.deleteTexture(K.wt);bakeKey=k;T.board=slab(outline(),TH,kind==='chinese'?.10:.06);K.wt=tx(gl.SRGB8_ALPHA8,z,z,{m:Math.floor(Math.log(z)/Math.LN2)+1,min:gl.LINEAR_MIPMAP_LINEAR});aniso();var f=fbo(K.wt),p;
 var lt=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,lt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,letters(Math.min(2048,z)));par(gl.LINEAR,gl.LINEAR,gl.CLAMP_TO_EDGE);
 gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,z,z);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);p=P.k;gl.useProgram(p.p);gl.uniform4f(p.uBs,hs,hs,half,0);gl.uniform3fv(p.uC,[].concat.apply([],b.l.concat(b.d,b.f)));if(p.uS)gl.uniform3fv(p.uS,kind==='chinese'?[].concat.apply([],[[.80,.050,.030],[.92,.270,.020],[1.,.66,.05],[.07,.40,.10],[.035,.20,.62],[.27,.060,.50]]):b.i.concat(b.i,b.i,b.i,b.i,b.i));if(p.uTy)gl.uniform1f(p.uTy,b.s?1:0);if(p.uFr)gl.uniform1f(p.uFr,FR);if(p.uTx)gl.uniform1i(p.uTx,0);gl.bindVertexArray(qv);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 gl.bindTexture(gl.TEXTURE_2D,K.wt);gl.generateMipmap(gl.TEXTURE_2D);gl.deleteFramebuffer(f);gl.deleteTexture(lt)}
function ext(){return kind==='chinese'?8.0:half+FR}
var fontOK=0;function font(){if(kind!=='chess'||!window.FontFace)return;try{var f=new FontFace('S3 Serif','url(real/3-domine.woff2)',{weight:'400 700'});f.load().then(function(){document.fonts.add(f);fontOK=1;dirty=true;wake()},function(){})}catch(e){}}

/* ------------------------------------------------ camera */
function aim(){
 var c=Math.cos(cam.el),s=Math.sin(cam.el),d=cam.d,hs=ext(),pts=[],i,q;E=[0,-d*c,d*s];var up=[0,s,c],fw=[0,c,-s];
 function raw(p){var x=p[0]-E[0],y=p[1]-E[1],z=p[2]-E[2],w=y*fw[1]+z*fw[2];return[x/w,(y*up[1]+z*up[2])/w]}
 if(kind==='chinese')for(i=0;i<6;i++){q=(i*60-90)*Math.PI/180;pts.push([7.65*Math.cos(q),7.65*Math.sin(q),0],[7.65*Math.cos(q),7.65*Math.sin(q),-TH])}else{var tp=kind==='chess'?1.42:.3;pts=[[-hs,-hs,-TH],[hs,-hs,-TH],[-hs,hs,0],[hs,hs,0],[-half+.5,half-.5,tp],[half-.5,half-.5,tp]]}
 var a=1e9,b=-1e9,e=1e9,f=-1e9;pts.forEach(function(p){q=raw(p);a=Math.min(a,q[0]);b=Math.max(b,q[0]);e=Math.min(e,q[1]);f=Math.max(f,q[1])});
 var aw=cw-ins[1]-ins[3],ah=ch-ins[0]-ins[2],k=Math.min(aw/(b-a),ah/(f-e)),cx=(ins[3]+cw-ins[1])/2,cy=(ins[0]+ch-ins[2])/2+(tray&&cw<ch*1.1?0:0);
 /* k: pixels per unit of slope */
 cam.k=k;cam.px=cx-(a+b)/2*k;cam.py=cy+(e+f)/2*k;var nr=d-hs*1.6-2,fr=d*3+30,A=(fr+nr)/(fr-nr),B=-2*fr*nr/(fr-nr),X=2*k/cw,Y=2*k/ch,ox=cam.px*2/cw-1,oy=1-cam.py*2/ch;
 var w=[0,fw[1],fw[2],-(fw[1]*E[1]+fw[2]*E[2])],r0=[X+w[0]*ox,w[1]*ox,w[2]*ox,w[3]*ox-X*E[0]],r1=[w[0]*oy,Y*up[1]+w[1]*oy,Y*up[2]+w[2]*oy,-Y*(up[1]*E[1]+up[2]*E[2])+w[3]*oy],r2=[w[0]*A,w[1]*A,w[2]*A,w[3]*A+B];
 for(i=0;i<4;i++){VP[i*4]=r0[i];VP[i*4+1]=r1[i];VP[i*4+2]=r2[i];VP[i*4+3]=w[i]}cam.up=up;cam.fw=fw;box=[(-hs)*1,0,hs,0]}
function project(x,y,z){var w=VP[3]*x+VP[7]*y+VP[11]*z+VP[15];return[(VP[0]*x+VP[4]*y+VP[8]*z+VP[12])/w*.5*cw+cw/2,ch/2-(VP[1]*x+VP[5]*y+VP[9]*z+VP[13])/w*.5*ch,w]}
function ray(x,y){var a=(x-cam.px)/cam.k,b=-(y-cam.py)/cam.k;return norm([a+cam.fw[0],cam.up[1]*b+cam.fw[1],cam.up[2]*b+cam.fw[2]])}
function toLoc(x,y){var c=Math.cos(az),s=Math.sin(az);return[x*c+y*s,-x*s+y*c]}
function toW(x,y){var c=Math.cos(az),s=Math.sin(az);return[x*c-y*s,x*s+y*c]}
/* what is under a point of the page: the nearest piece, and the place on the board */
function pick(x,y,dz){var d=ray(x,y),t=((dz||0)-E[2])/d[2],p=toLoc(E[0]+d[0]*t,E[1]+d[1]*t),best=null,bt=1e9;O.forEach(function(o){if(o.off||o.tr!=null||!T[o.t])return;var m=T[o.t],w=o.w||[0,0,0],R=m.r,h=o.h||m.h;if(kind==='chinese'){var a=[w[0]-E[0],w[1]-E[1],w[2]-E[2]],q=dot(a,d),r2=dot(a,a)-q*q;if(r2<R*R*1.25&&q<bt){bt=q;best=o}return}
  for(var i=0;i<=8;i++){var z=w[2]+h*i/8,s=(z-E[2])/d[2],dx=E[0]+d[0]*s-w[0],dy=E[1]+d[1]*s-w[1],r=R*(i<2?1:.66);if(dx*dx+dy*dy<r*r&&s<bt){bt=s;best=o;break}}});return{o:best,x:p[0],y:p[1]}}
/* CSS matrix that lays a page element of s by s pixels over the playing squares */
function lay(s){var h=half,a=2*h/s,m=[],i,q=[[a,0,0],[0,-a,0],[-h,h,1]];for(i=0;i<3;i++){var x=q[i][0],y=q[i][1],o=q[i][2];var w=VP[3]*x+VP[7]*y+VP[15]*o,X=(VP[0]*x+VP[4]*y+VP[12]*o)*cw/2+w*cw/2,Y=-(VP[1]*x+VP[5]*y+VP[13]*o)*ch/2+w*ch/2;m.push([X,Y,w])}var k=1/m[2][2];return'matrix3d('+[m[0][0],m[0][1],0,m[0][2],m[1][0],m[1][1],0,m[1][2],0,0,1/k,0,m[2][0],m[2][1],0,m[2][2]].map(function(v){return(v*k).toFixed(9)}).join()+')'}

/* ------------------------------------------------ pieces on the move */
function ease(u){return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2}
function add(o){o.sd=o.sd==null?Math.random():o.sd;o.x=o.x||0;o.y=o.y||0;o.z=o.z||0;o.s=o.s==null?1:o.s;o.lift=0;o.up=0;o.jx=(Math.random()-.5)*(o.j==null?.05:o.j);o.jy=(Math.random()-.5)*(o.j==null?.05:o.j);O.push(o);byId[o.id]=o;stir();return o}
function drop(o){var i=O.indexOf(o);if(i>=0)O.splice(i,1);if(byId[o.id]===o)delete byId[o.id];stir()}
/* path: places to touch in turn, [x,y,z] on the board or {tray:i,side:s}.  o: d seconds a hop, h height, wait, end() */
function go(o,path,q){q=q||{};var c=here(o);if(calm())q={d:.001,h:0,end:q.end,wait:0};o.a={p:[c].concat(path),i:0,t:-(q.wait||0),d:q.d||.42,h:q.h==null?.55:q.h,end:q.end,hit:q.hit};stir()}
function calm(){return API.calm}
function here(o){return[o.x,o.y,o.z+(o.up||0)]}
/* captured pieces wait beside the board, or in front and behind on a tall screen */
function slot(p){var sd=p.side,i=p.tray,wide=cw>ch*1.12,hs=ext(),st=p.gap||.80,x,y,z=-TH;if(p.pile){var k=Math.floor(i/p.pile);z+=(i%p.pile)*.205;i=k}if(wide){var per=p.per||6,c=Math.floor(i/per);x=hs+.72+c*st;y=-hs+.55+(i%per)*st*.95;if(sd){x=-x;y=-y-.3}}else{per=p.row||12;c=Math.floor(i/per);x=-hs+.5+(i%per)*(2*hs-1)/(per-1);y=-hs-.62-c*.74;if(sd){x=-x;y=-y+.12}}var l=toLoc(x,y);return[l[0],l[1],z]}
function where(p){return p.tray!=null?slot(p):p}
function step(dt){var live=false,i,o,a,u;if(Math.abs(azT-az)>.0004){var da=azT-az,k=Math.min(1,dt*4.2);az+=Math.abs(da)<.004?da:da*k;live=true}
 for(i=0;i<O.length;i++){o=O[i];a=o.a;if(a){live=true;a.t+=dt;if(a.t<0)continue;while(a.t>=a.d&&a.i<a.p.length-2){a.t-=a.d;a.i++;if(API.onhop)API.onhop(o,a.i)}u=clamp(a.t/a.d,0,1);var p=where(a.p[a.i]),q=where(a.p[a.i+1]),e=ease(u),h=a.h*(a.i?1:1);o.x=mix(p[0],q[0],e);o.y=mix(p[1],q[1],e);o.z=mix(p[2],q[2],u<.5?Math.max(0,2*u*u):1-2*(1-u)*(1-u))+h*4*u*(1-u)*(1-.25*u);if(o.roll){var l=toW(q[0]-p[0],q[1]-p[1]);o.rx=(o.rx||0)+dt*8*Math.hypot(l[0],l[1])/(a.d*6)}
   if(u>=1){o.x=q[0];o.y=q[1];o.z=q[2];o.up=0;o.lift=0;if(a.p[a.p.length-1].tray!=null){o.tr=a.p[a.p.length-1]}else o.tr=null;o.a=null;o.bn=.12;if(API.onland)API.onland(o);if(a.end)a.end(o)}}
  else if(o.tr){p=slot(o.tr);o.x=p[0];o.y=p[1];o.z=p[2]}
  if(o.dr){live=true;p=toLoc(o.dr[0],o.dr[1]);o.x+=(p[0]-o.x)*Math.min(1,dt*22);o.y+=(p[1]-o.y)*Math.min(1,dt*22)}
  if(o.fall>0){live=true;o.fall-=dt;if(o.fall<=0){o.fall=0;o.fv=.4}}if(o.fv){live=true;o.fv+=dt*9;o.rx=(o.rx||0)+o.fv*dt;if(o.rx>=1.52){o.rx=1.52;o.fv=o.fv>1.2?-o.fv*.22:0;if(!o.fv&&API.onland)API.onland(o)}o.tp=1}
  if(o.cr>0){live=true;o.cv=(o.cv||0)+dt*9.8;o.cr=Math.max(0,o.cr-o.cv*dt);if(!o.cr){o.cv=0;if(API.onland)API.onland(o)}if(o.parts&&o.parts[1])o.parts[1][1]=.205+o.cr}
  if(!o.a){k=(o.lift||0)-(o.up||0);if(Math.abs(k)>.002){o.up=(o.up||0)+k*Math.min(1,dt*16);live=true}else o.up=o.lift||0}
  if(o.st!=null&&o.st!==o.s){k=o.st-o.s;o.s=Math.abs(k)<.01?o.st:o.s+k*Math.min(1,dt*10);live=true;if(o.s===0&&o.st===0){drop(o);i--;continue}}
  if(o.bn>0){o.bn-=dt;live=true}}
 return live}
function stir(){dirty=true;wake()}
function wpos(o){var j=o.tr||o.a||o.dr?0:1,q=toW(o.x+(j?o.jx:0),o.y+(j?o.jy:0));return[q[0],q[1],o.z+(o.up||0)+(o.bn>0?Math.sin(o.bn/.12*Math.PI)*.012:0)+(o.tp?Math.sin(o.rx)*.365:0)]}

/* ------------------------------------------------ drawing */
var ibuf={};
function fill(){TY.forEach(function(k){var t=T[k],n=0,L=[];O.forEach(function(o){if(o.off)return;var w=o.w=wpos(o);(o.parts||[[o.t,0]]).forEach(function(q){if(q[0]!==k)return;L.push(w[0],w[1],w[2]+q[1]*o.s,o.s*(o.tr&&kind==='chess'?.86:1),k==='C'?0:(o.rz||0)+az,o.rx||0,o.c,o.sd);n++})});t.c=n;if(n){gl.bindBuffer(gl.ARRAY_BUFFER,t.ib);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(L),gl.DYNAMIC_DRAW)}})}
function each(p){TY.forEach(function(k){var t=T[k];if(!t.c)return;if(p.uUn)gl.uniform1f(p.uUn,t.un);if(p.uCr)gl.uniform1f(p.uCr,k==='C'?1:0);gl.bindVertexArray(t.vao);gl.drawElementsInstanced(gl.TRIANGLES,t.n,gl.UNSIGNED_SHORT,0,t.c)})}
/* a view from the lamp (or from one spot of the sky), just wide enough */
function from(L){var tx=norm(cross(Math.abs(L[2])>.98?[0,1,0]:[0,0,1],L)),ty=cross(L,tx),lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9],hs=ext()*(kind==='chinese'?.96:1.0),c=Math.abs(Math.cos(az)),s=Math.abs(Math.sin(az)),e=hs*(kind==='chinese'?1:c+s),X=e,Y=e,top=kind==='chess'?2.0:1.0;O.forEach(function(o){if(o.off||!o.w)return;X=Math.max(X,Math.abs(o.w[0])+.45);Y=Math.max(Y,Math.abs(o.w[1])+.45);top=Math.max(top,o.w[2]+(kind==='chess'?1.75:.5))});
 for(var i=0;i<8;i++){var p=[i&1?X:-X,i&2?Y:-Y,i&4?top:-TH];[tx,ty,L].forEach(function(a,k){var d=dot(p,a);lo[k]=Math.min(lo[k],d);hi[k]=Math.max(hi[k],d)})}
 var m=new Float32Array(16),S=[2/(hi[0]-lo[0]),2/(hi[1]-lo[1]),-2/(hi[2]-lo[2]+.4)];for(i=0;i<3;i++){m[i*4]=tx[i]*S[0];m[i*4+1]=ty[i]*S[1];m[i*4+2]=L[i]*S[2]}m[12]=-(hi[0]+lo[0])/2*S[0];m[13]=-(hi[1]+lo[1])/2*S[1];m[14]=-(hi[2]+lo[2])/2*S[2];m[15]=1;return{m:m,w:Math.max(hi[0]-lo[0],hi[1]-lo[1]),d:hi[2]-lo[2]+.4}}
function shadow(f,v){gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,K.n,K.n);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);var p=P.s;gl.useProgram(p.p);gl.uniformMatrix4fv(p.uSM,false,v.m);each(p);p=P.bs;gl.useProgram(p.p);gl.uniformMatrix4fv(p.uSM,false,v.m);gl.uniform4f(p.uAz,Math.cos(az),Math.sin(az),0,0);gl.bindVertexArray(T.board.vao);gl.drawElements(gl.TRIANGLES,T.board.n,gl.UNSIGNED_SHORT,0);gl.disable(gl.POLYGON_OFFSET_FILL)}
function bind(p,n,u,t,s){if(!p[n])return;gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.bindSampler(u,s||null);gl.uniform1i(p[n],u)}
function use(p,L){gl.useProgram(p.p);gl.uniformMatrix4fv(p.uVP,false,VP);gl.uniform2f(p.uJ,L.j[0],L.j[1]);gl.uniform3fv(p.uE,E);if(p.uL)gl.uniform3fv(p.uL,L.k);if(p.uD)gl.uniform3fv(p.uD,L.s);gl.uniform4f(p.uAz,Math.cos(az),Math.sin(az),L.still?1:0,L.n);
 if(p.uSM)gl.uniformMatrix4fv(p.uSM,false,L.a.m);if(p.uSS)gl.uniformMatrix4fv(p.uSS,false,(L.b||L.a).m);if(p.uPn)gl.uniform4f(p.uPn,.34/L.a.w,L.a.d*.17/L.a.w,1.2/K.n,.010/L.a.d);if(p.uBs)gl.uniform4f(p.uBs,ext(),ext(),half,0);if(p.uV)gl.uniform4f(p.uV,L.w,L.h,0,0);
 bind(p,'uB',0,K.wt);bind(p,'uKd',1,K.a);bind(p,'uKs',2,K.a,smp);bind(p,'uSs',3,K.b,smp);bind(p,'uF',4,K.fl);bind(p,'uOc',5,K.oc);bind(p,'uRf',6,F.mt||K.wt);bind(p,'uX',7,wood);gl.activeTexture(gl.TEXTURE0);
 if(p.uPa){var s=SETS[kind==='checkers'?'draughts':look.set]||SETS.ebony;gl.uniform3fv(p.uPa,s.a[0].concat(s.a[1]));gl.uniform3fv(p.uPb,s.b[0].concat(s.b[1]));if(p.uPl)gl.uniform3fv(p.uPl,s.l[0].concat(s.l[1]));if(p.uPg)gl.uniform4fv(p.uPg,s.g)}
 if(p.uG)gl.uniform3fv(p.uG,[].concat.apply([],GC.concat([[.5,.5,.5],[.5,.5,.5]])));if(p.uW)gl.uniform3fv(p.uW,[].concat.apply([],GW.concat([[.5,.5,.5],[.5,.5,.5]])));if(p.uR)gl.uniform1f(p.uR,RM);if(p.uGo)gl.uniform1f(p.uGo,pal().g||1);if(p.uMi)gl.uniform1f(p.uMi,F.mt&&kind!=='chinese'?1:0);return p}
var RM=.41;
function targets(){var w=Math.max(8,Math.round(cw*dpr*Q)),h=Math.max(8,Math.round(ch*dpr*Q));if(F.w===w&&F.h===h)return;['t','ac','mt'].forEach(function(k){if(F[k])gl.deleteTexture(F[k])});['f','fr','fa','fm'].forEach(function(k){if(F[k])gl.deleteFramebuffer(F[k])});['rc','rd','rm'].forEach(function(k){if(F[k])gl.deleteRenderbuffer(F[k])});F={w:w,h:h};W=cv.width=w;H=cv.height=h;var s=Math.min(gl.getParameter(gl.MAX_SAMPLES),w*h>4.6e6?2:lv>1?2:4);
 function rb(f,s,a,w,h){var r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,f,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,r);return r}
 F.f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,F.f);F.rc=rb(gl.SRGB8_ALPHA8,s,gl.COLOR_ATTACHMENT0,w,h);F.rd=rb(gl.DEPTH_COMPONENT24,s,gl.DEPTH_ATTACHMENT,w,h);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('target');
 F.t=tx(gl.SRGB8_ALPHA8,w,h);F.fr=fbo(F.t);F.ac=tx(gl.RGBA16F,w,h);F.fa=fbo(F.ac);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('target');
 if(kind!=='chinese'&&lv<2){F.mw=w>>1;F.mh=h>>1;F.mt=tx(gl.RGBA8,F.mw,F.mh,{m:3,min:gl.LINEAR_MIPMAP_LINEAR});F.fm=fbo(F.mt);F.rm=rb(gl.DEPTH_COMPONENT16,0,gl.DEPTH_ATTACHMENT,F.mw,F.mh)}}
function rad(b,i){var f=1/b,r=0;while(i>0){r+=f*(i%b);i=Math.floor(i/b);f/=b}return r}
function draw(still){var n=still?pass:0,q=still?1:mq,w=Math.max(8,Math.round(W*q)),h=Math.max(8,Math.round(H*q)),L={still:still,n:n,w:w,h:h,j:[0,0],k:norm(LAMP),s:[0,0,1]};
 if(still){var k=L.k,a=norm(cross([0,0,1],k)),b=cross(k,a),u=(rad(2,n+1)-.5)*.40,v=(rad(3,n+1)-.5)*.52,i;L.k=norm([0,1,2].map(function(i){return k[i]+a[i]*u*.62+b[i]*v*.62}));var z=.06+.94*((n*.61803399+.31)%1),t=n*2.39996,r=Math.sqrt(1-z*z);L.s=[r*Math.cos(t),r*Math.sin(t),z];L.j=[(rad(5,n+1)-.5)*2.2/w,(rad(7,n+1)-.5)*2.2/h]}
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);gl.clearDepth(1);for(i=0;i<8;i++)gl.bindSampler(i,null);
 if(!still||!n)fill();L.a=from(L.k);shadow(K.fa,L.a);if(still){L.b=from(L.s);shadow(K.fb,L.b)}
 if(F.fm&&(!still||!n)){gl.bindFramebuffer(gl.FRAMEBUFFER,F.fm);gl.viewport(0,0,F.mw,F.mh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);each(use(P.m,L));gl.bindTexture(gl.TEXTURE_2D,F.mt);gl.generateMipmap(gl.TEXTURE_2D)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,F.f);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 each(use(P.t,L));var p=use(P.b,L);gl.bindVertexArray(T.board.vao);gl.drawElements(gl.TRIANGLES,T.board.n,gl.UNSIGNED_SHORT,0);
 p=use(P.p,L);if(p.uHf)gl.uniform2f(p.uHf,ext()*(kind==='chinese'?.72:1),ext()*(kind==='chinese'?.72:1));gl.bindVertexArray(T.plane);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 gl.bindFramebuffer(gl.READ_FRAMEBUFFER,F.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,F.fr);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);
 gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(qv);var src=F.t;for(i=0;i<8;i++)gl.bindSampler(i,null);
 if(still){gl.bindFramebuffer(gl.FRAMEBUFFER,F.fa);gl.viewport(0,0,W,H);p=P.c;gl.useProgram(p.p);bind(p,'uX',0,F.t);gl.uniform4f(p.uV,0,0,1,1);if(n){gl.enable(gl.BLEND);gl.blendColor(0,0,0,1/(n+1));gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA)}gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disable(gl.BLEND);src=F.ac;pass++;
  /* the first few passes are still rough, so the quick frame stays on screen until they are better than it */
  if(pass<Math.min(need,10)&&F.seen)return}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);p=P.o;gl.useProgram(p.p);bind(p,'uX',0,src);gl.uniform4f(p.uV,W,H,still?1:w/W,still?1:h/H);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);F.seen=true}
function setFlags(){if(!flags||!gl)return;if(!K.fl||K.fw!==FX||K.fh!==FY){if(K.fl)gl.deleteTexture(K.fl);K.fl=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,K.fl);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8UI,FX,FY);par(gl.NEAREST,gl.NEAREST,gl.CLAMP_TO_EDGE);K.fw=FX;K.fh=FY}gl.bindTexture(gl.TEXTURE_2D,K.fl);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,FX,FY,gl.RGBA_INTEGER,gl.UNSIGNED_BYTE,flags)}
function loop(t){raf=0;if(!on)return;var gap=t-last,dt=Math.min(.10,gap/1000||.016);last=t;try{if(ready<want||!cw){return}
  var live=step(dt);if(live||dirty){if(API.onmove)API.onmove(live);if(dirty){targets();bake();setFlags()}dirty=false;pass=0;moving=live?1:0;if(live||!F.seen){draw(false);meter(gap)}else{draw(false)}if(!live)pass=0;raf=requestAnimationFrame(loop)}
  else if(pass<need){draw(true);if(pass>2)meter(gap,1);raf=requestAnimationFrame(loop)}else mn=mt=slow=0}catch(e){trouble(e.message)}}
/* too slow: first draw moving frames smaller, then everything.  The board stays 3D however slow the device is */
function grade(){Q=[1,.8,.62,.46][lv];need=FORCE==='3'?2:[44,32,22,8][lv]}
function meter(d,st){if(FORCE!=null||d>2500)return;mn++;mt+=d;if(d>40)slow++;var av=mt/mn;if(mn<(av>120?6:26))return;if(slow>mn*.6){if(mq>.55&&!st)mq=mq>.8?.72:.5;else if(lv<3){lv++;grade();mq=Math.min(mq,.72);size()}else if(mq>.36)mq=.36}mn=mt=slow=0}
function wake(){if(on&&!raf&&!document.hidden){last=performance.now();raf=requestAnimationFrame(loop)}}
function size(){if(!on||!host)return;var a=host.clientWidth,b=host.clientHeight;if(!a||!b)return;cw=a;ch=b;dpr=Math.min(4,window.devicePixelRatio||1);grade();while(cw*ch*dpr*dpr*Q*Q>8.8e6)Q*=.96;cv.style.width=cw+'px';cv.style.height=ch+'px';aim();stir();if(API.onsize)API.onsize()}
/* a lost or broken surface is replaced by a new one */
var lost=0,bad=0,tries=0;
function trouble(m){try{console.warn('3D board: '+m)}catch(e){}if(++bad>4)return fail(m);if(!(gl&&gl.isContextLost()))lv=Math.min(3,lv+1);on=false;cancelAnimationFrame(raf);raf=0;lost=performance.now()-900;return false}
function ears(){cv.addEventListener('webglcontextlost',function(e){e.preventDefault();if(this!==cv)return;cancelAnimationFrame(raf);raf=0;on=false;lost=performance.now()});cv.addEventListener('webglcontextrestored',function(){if(this!==cv||on)return;try{K={};F={};boot(1);on=true;lost=0;size()}catch(e){trouble(e.message)}})}
function surface(){cv=document.createElement('canvas');cv.id='scv';cv.setAttribute('aria-hidden','true');gl=window.__ctx(cv,{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});if(!gl)throw Error('no WebGL2');if(window.__softgl&&FORCE==null){lv=3;mq=.5}grade()}
function revive(){if(!lost||on||why||document.hidden||!host||!host.offsetWidth||performance.now()-lost<(tries>3?6000:1200))return;lost=performance.now();tries++;try{cv.remove();surface();K={};F={};boot(1);ears();host.insertBefore(cv,host.firstChild);on=true;lost=0;size()}catch(e){on=false}}
function fail(m){why=m||'?';on=false;cancelAnimationFrame(raf);raf=0;if(cv)cv.style.display='none';try{console.warn('3D board off: '+why)}catch(e){}if(API.onfail)API.onfail(why);return false}
function start(h,k){if(on)return true;if(why)return false;host=h;kind=k;if(k==='chinese'){half=6;TH=.62}try{FORCE=sessionStorage.getItem('jw.q')}catch(e){}if(FORCE!=null&&+FORCE)lv=Math.min(2,+FORCE);
 try{surface();boot()}catch(e){why=e.message;gl=null;return false}
 ears();setInterval(revive,900);
 host.insertBefore(cv,host.firstChild);on=true;document.addEventListener('visibilitychange',function(){wake()});return true}
function boot(again){setup();T.plane=gl.createVertexArray();gl.bindVertexArray(T.plane);var s=60,z=-TH;buf(new Float32Array([-s,-s,z,0,0,1,s,-s,z,0,0,1,-s,s,z,0,0,1,s,s,z,0,0,1]));for(var i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}gl.bindVertexArray(null);
 if(again){occl();setFlags();return}ready=0;want=0;if(kind==='chess')fetchSet('real/ch-set.bin','PNBRQK'.split(''));else if(kind==='checkers')fetchSet('real/ck-set.bin','DC'.split(''));else{load('M',sphere(RM));occl()}font()}
var API={show:function(v){if(cv)cv.style.display=v?'':'none';if(v)stir()},start:start,retry:function(){if(!on)why=''},get on(){return on},get why(){return why},size:size,add:add,drop:drop,go:go,get:function(i){return byId[i]},all:function(){return O},pick:pick,ray:ray,project:project,lay:lay,wake:wake,stir:stir,toW:toW,toLoc:toLoc,TH:function(){return TH},R:RM,calm:false,types:function(k){return TY.indexOf(k)+1},
 look:function(o){var c=false;for(var k in o)if(look[k]!==o[k]){look[k]=o[k];c=true}if(c)stir()},
 board:function(n){if(N!==n){N=n;half=n/2;bakeKey='';aim();stir()}},
 view:function(o){var c=false;for(var k in o){if(k==='ins'){if(ins.join()!==o.ins.join()){ins=o.ins;c=true}}else if(cam[k]!==o[k]){cam[k]=o[k];c=true}}if(c&&cw){aim();stir()}},
 turn:function(a,now){if(azT===a&&!now)return;azT=a;if(now)az=a;stir()},turning:function(){return Math.abs(azT-az)>.001},busy:function(){return O.some(function(o){return!!o.a})},
 flags:function(d,w,h){var s=!flags||FX!==w||FY!==h;if(!s)for(var i=0;i<d.length;i++)if(d[i]!==flags[i]){s=true;break}if(!s)return;flags=d;FX=w;FY=h;setFlags();stir()},
 _:function(){return{pass:pass,need:need,lv:lv,Q:Q,mq:mq,W:W,H:H,ready:ready,want:want,E:E,O:O,az:az,cam:cam,T:T,step:step,draw:draw}},_need:function(n){need=n}};
return API})();
