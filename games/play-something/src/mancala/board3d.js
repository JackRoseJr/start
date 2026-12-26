/* Mancala: a board carved from one piece of wood, with glass stones (WebGL2).
   The board is a height field with a solid-wood texture, so the grain follows every hollow.  Its light is gathered
   over a few dozen quick passes (soft lamp, room light, light bouncing off the wood) and then kept in a texture.
   Each stone is traced per pixel: light bends going in and coming out, so the wood shows through in the colour of the glass.
   boards.js owns the game state and the counts; it calls M3.frame() with where every stone is. */
var M3=(function(){
'use strict';
var gl=null,cv=null,on=false,why='',P={},host=null,W=0,H=0,cw=0,ch=0,dpr=1,Q=1,geo=null,key='',k=1,ox=0,oy=0,T=46,D=1500,K=.30;
var G=null,A=null,B=null,pass=0,need=PASS0(),q0=null,vao=null,ib=null,FORCE=null,lv=0,mn=0,ms=0,slow=0,lt=0,sig='',cloth='linen';
function PASS0(){return 44}
var HD='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n';
var COM='uniform vec4 uA,uSt,uBd,uV;uniform vec3 uE;uniform vec2 uO;uniform float uAc,uVt,uRd,uT;const vec3 L=vec3(-.466,-.520,.716);\n'
+'float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}\n'
+'float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'
+'float f3(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n3(p);p=p*2.07+vec3(11.3,7.1,3.7);a*=.5;}return s/.9375;}\n'
/* carved height: 0 is the top of the board, -uT the table */
+'float hgt(vec2 p){vec2 c=(uBd.xy+uBd.zw)*.5,b=(uBd.zw-uBd.xy)*.5,q=abs(p-c)-b+uRd;float s=length(max(q,0.))+min(max(q.x,q.y),0.)-uRd;if(s>0.)return -uT;float e=-s,h=0.;if(e<15.)h=-15.+sqrt(max(0.,225.-(15.-e)*(15.-e)));\n'
+' vec2 g=uVt>.5?p.yx:p;float gv=abs(e-26.);h-=1.5*smoothstep(2.1,.6,gv);\n'
+' float i=clamp(floor((g.x-uA.x)/uA.y),0.,uA.z-1.);vec2 pc=vec2(uA.x+(i+.5)*uA.y,g.y>uAc*.5?uAc*.71:uAc*.29);float d=length(g-pc)/uA.w;if(d<1.)h=min(h,-uA.w*.60*pow(1.-d*d,.60));h-=1.7*exp(-pow((d-1.)*uA.w/2.4,2.));\n'
+' vec2 sc=vec2(g.x<(uSt.x+uSt.y)*.5?uSt.x:uSt.y,uAc*.5),o=abs(g-sc)-uSt.zw;float m=min(uSt.z,uSt.w),sd=length(max(o+m,0.))+min(max(o.x,o.y)+m,0.)-m,t=clamp(-sd/m,0.,1.);if(t>0.)h=min(h,-m*.80*pow(1.-(1.-t)*(1.-t),.56));h-=1.7*exp(-pow(sd/2.4,2.));return h;}\n'
+'vec2 lens(vec2 q,float z){return q+(uE.xy-q)*z/uE.z;}\n'
+'vec3 film(vec3 c){float m=max(c.r,max(c.g,c.b));c=mix(c,vec3(m),clamp((m-2.)/9.,0.,1.)*.5);c*=1.18;c=(c*(2.35*c+.03))/(c*(2.25*c+.52)+.10);return pow(clamp(c,0.,1.),vec3(1./2.2));}\n'
+'vec3 room(vec3 r){vec3 c=mix(vec3(.05,.035,.025),vec3(.17,.18,.20),smoothstep(-.1,.9,r.z));vec3 k=normalize(vec3(-.50,-.58,.64)),a=normalize(vec3(.76,-.655,0.)),b=cross(k,a);float d=dot(r,k);if(d>0.){vec2 q=vec2(dot(r,a),dot(r,b))/d;vec2 e=smoothstep(vec2(.42,.33),vec2(.35,.26),abs(q))*smoothstep(vec2(.013),vec2(.030),abs(q));c+=vec3(9.2,8.6,7.6)*e.x*e.y;}c+=vec3(1.2,1.5,1.9)*smoothstep(.91,.97,dot(r,normalize(vec3(.82,.12,.42))));return c;}\n';
var VQ=HD+'in vec2 p;out vec2 vU;void main(){vU=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
/* where each pixel lands: normal, height */
var FG=HD+COM+'in vec2 vU;out vec4 o;void main(){vec2 q=(vec2(vU.x,1.-vU.y)*uV.xy-uO)/uV.z;float z=1.,zl=1.;bool hit=false;for(int i=0;i<72;i++){zl=z;z=mix(1.,-uT,(float(i)+1.)/72.);if(hgt(lens(q,z))>=z){hit=true;break;}}if(hit){float a=zl,b=z;for(int i=0;i<9;i++){float m=(a+b)*.5;if(hgt(lens(q,m))>=m)b=m;else a=m;}z=b;}vec2 p=lens(q,z);float e=.55;vec2 g=vec2(hgt(p+vec2(e,0.))-hgt(p-vec2(e,0.)),hgt(p+vec2(0.,e))-hgt(p-vec2(0.,e)))/(2.*e);if(z>-uT+.5)g=clamp(g,-9.,9.);else g=vec2(0.);vec3 n=normalize(vec3(-g,1.));o=vec4(n.xy,z,1.);}';
/* one pass of light */
var FA=HD+COM+'in vec2 vU;out vec4 o;uniform sampler2D uG;uniform float uP;uint S;float rn(){S=S*747796405u+2891336453u;uint w=((S>>((S>>28u)+4u))^S)*277803737u;w=(w>>22u)^w;return float(w)/4294967295.;}\n'
+'bool blocked(vec3 p,vec3 d){float far=min(170.,(2.-p.z)/max(d.z,.02));float j=rn();for(int i=0;i<15;i++){float u=(float(i)+j)/15.;float t=1.4+far*u*u;vec3 q=p+d*t;if(q.z>1.5)return false;if(hgt(q.xy)>q.z)return true;}return false;}\n'
+'void main(){vec4 g=texture(uG,vU);vec2 q=(vec2(vU.x,1.-vU.y)*uV.xy-uO)/uV.z;vec3 p=vec3(lens(q,g.z),g.z),n=vec3(g.xy,sqrt(max(0.,1.-dot(g.xy,g.xy))));S=uint(gl_FragCoord.x)*1973u+uint(gl_FragCoord.y)*9277u+uint(uP)*26699u|1u;p+=n*.8;vec3 c=vec3(0.);vec3 tx=normalize(cross(L,vec3(0.,0.,1.))),ty=cross(L,tx);\n'
+' for(int i=0;i<2;i++){float a=rn()*6.2832,r=sqrt(rn())*.17;vec3 l=normalize(L+(tx*cos(a)+ty*sin(a))*r);float d=dot(n,l);if(d>0.&&!blocked(p,l))c+=vec3(1.,.915,.77)*2.15*d*.5;}\n'
+' vec3 u=normalize(abs(n.z)<.99?cross(n,vec3(0.,0.,1.)):vec3(1.,0.,0.)),v=cross(n,u);for(int i=0;i<3;i++){float a=rn()*6.2832,r2=rn(),r=sqrt(r2);vec3 d=normalize(u*cos(a)*r+v*sin(a)*r+n*sqrt(1.-r2));if(d.z<=0.||blocked(p,d))c+=(p.z<-uT+3.?vec3(.05,.045,.04):vec3(.115,.050,.021))/3.;else c+=mix(vec3(.30,.27,.24),vec3(.44,.47,.52),d.z)/3.;}o=vec4(c,1.);}';
/* wood and cloth, lit */
var FB=HD+COM+'in vec2 vU;out vec4 o;uniform sampler2D uG,uL;uniform float uCl;\n'
+'vec3 wood(vec3 p,out float gl){vec3 s=uVt>.5?p.yxz:p;vec3 w=s*vec3(.0042,.017,.017);float bend=(f3(w*vec3(1.,.8,.8)+4.)-.5)*46.+(f3(w*vec3(4.,1.,1.))-.5)*10.;float ry=s.y-uAc*.44+bend,rz=s.z*1.35+150.;float rad=length(vec2(ry,rz));float r=rad/6.4+f3(s*vec3(.010,.05,.05))*.8;float f=fract(r),id=floor(r);float late=smoothstep(.30,.93,f)*(1.-smoothstep(.93,1.,f));late*=.55+.75*h3(vec3(id,3.,7.));\n'
+' float fib=n3(s*vec3(.045,1.15,1.15)),fi2=n3(s*vec3(.02,3.1,3.1)+9.),po=smoothstep(.70,.86,n3(s*vec3(.075,1.9,1.9)+31.))*(1.-late*.5);float tone=f3(s*vec3(.0035,.02,.02)+17.);\n'
+' vec3 c=mix(vec3(.150,.062,.024),vec3(.265,.122,.050),smoothstep(.25,.75,tone));c=mix(c,vec3(.050,.018,.008),clamp(late*.66,0.,1.));c*=.76+.32*fib+.16*fi2;c=mix(c,vec3(.024,.009,.004),po*.60);gl=1.-po*.65;return c;}\n'
+'vec3 linen(vec2 p,inout vec3 n){vec2 w=p+vec2(sin(p.y*.013)*2.,sin(p.x*.011)*2.);vec2 t=w/2.5;float fd=smoothstep(3.,5.5,2.5*uV.z);vec2 id=floor(t),f=fract(t)-.5;float ov=mod(id.x+id.y,2.);float tw=ov>.5?f.y:f.x,al=ov>.5?f.x:f.y;float th=(ov>.5?h3(vec3(id.y,1.,0.)):h3(vec3(id.x,2.,0.)));float ht=sqrt(max(0.,1.-tw*tw*3.6))*(1.-al*al*1.4);ht=mix(.62,ht,fd);th=mix(.5,th,.35+.65*fd);vec2 g=(ov>.5?vec2(-al*1.1,-tw*1.7):vec2(-tw*1.7,-al*1.1))*fd;n=normalize(vec3(-g*.55+vec2(f3(vec3(p*.02,1.))-.5,f3(vec3(p*.02,5.))-.5)*.30,1.));vec3 c=uCl>.5?vec3(.030,.052,.060):vec3(.235,.200,.150);c*=.70+.42*th+.18*f3(vec3(p*.9,2.));return c*(.42+.62*ht);}\n'
+'void main(){vec4 g=texture(uG,vU),l=texture(uL,vU);vec3 ir=l.rgb/max(l.a,1.);vec2 q=(vec2(vU.x,1.-vU.y)*uV.xy-uO)/uV.z;vec3 p=vec3(lens(q,g.z),g.z),n=vec3(g.xy,sqrt(max(0.,1.-dot(g.xy,g.xy))));vec3 c;float w=0.;vec3 V=normalize(uE-p);\n'
+' if(g.z<-uT+.6){vec3 m=n;c=linen(p.xy,m);float d=max(dot(m,L),0.)/L.z;c*=ir*mix(1.,d,.75);}\n'
+' else{float gl;c=wood(p,gl);vec3 cc=c;vec2 ct=(uBd.xy+uBd.zw)*.5,b=(uBd.zw-uBd.xy)*.5,qq=abs(p.xy-ct)-b+uRd;float s=length(max(qq,0.))+min(max(qq.x,qq.y),0.)-uRd;float inl=smoothstep(1.7,1.0,abs(-s-26.))*smoothstep(-5.5,-4.,g.z);c*=ir;float e=.35;float b0=n3((uVt>.5?p.yxz:p)*vec3(.045,1.15,1.15));vec3 m=normalize(n+vec3(uVt>.5?(b0-.5)*.05:0.,uVt>.5?0.:(b0-.5)*.05,0.));vec3 R=reflect(-V,m);float F=.038+.96*pow(1.-max(dot(m,V),0.),5.);float ex=clamp(dot(ir,vec3(.33))/1.1,0.,1.);c+=room(R)*F*gl*.36*mix(.15,1.,ex);\n'
+'  if(inl>0.){vec3 a=vec3(.90,.56,.20);vec3 r2=reflect(-V,normalize(n+vec3((h3(floor(p*vec3(3.,3.,1.)))-.5)*.03)));c=mix(c,a*(room(r2)*.42+ir*.28)*(.8+.3*b0),inl);}}\n'
+' vec2 v=(vU-.5)*uV.xy/max(uV.x,uV.y);float pool=1./(1.+dot(v-vec2(-.06,.07),v-vec2(-.06,.07))*2.6);o=vec4(c*pool*pool*1.10,1.);}';
var FD=HD+COM+'in vec2 vU;out vec4 o;uniform sampler2D uX;void main(){o=vec4(film(texture(uX,vU).rgb),1.);}';
/* stones */
var VB=HD+COM+'in vec2 p;in vec4 a0,a1,a2;out vec2 vQ;flat out vec4 v0,v1,v2;void main(){vec3 c=a0.xyz;float s=c.z/(uE.z-c.z);vec2 m=c.xy+(c.xy-uE.xy)*s;float R=a0.w*(1.+s);vec2 sh=-L.xy/L.z*max(a2.x,0.);vec2 lo=min(vec2(-R*1.15),sh-R*1.9),hi=max(vec2(R*1.15),sh+R*2.0);vec2 q=m+mix(lo,hi,p*.5+.5);vQ=q;v0=a0;v1=a1;v2=a2;vec2 w=(q*uV.z+uO)/uV.xy;gl_Position=vec4(w.x*2.-1.,1.-w.y*2.,0.,1.);}';
/* a0: centre, radius   a1: tilt x, tilt y, turn, colour   a2: height above the wood, flatness, random, glow */
var FS=HD+COM+'in vec2 vQ;flat in vec4 v0,v1,v2;out vec4 o;uniform sampler2D uX;uniform vec3 uC[8],uGl[8];\n'
+'vec2 scr(vec3 p){vec2 q=p.xy+(p.xy-uE.xy)*p.z/(uE.z-p.z);vec2 w=(q*uV.z+uO)/uV.xy;return vec2(w.x,1.-w.y);}\n'
+'void main(){float R=v0.w,fl=v2.y,rd=v2.z;vec3 C=v0.xyz;int id=int(v1.w+.5);vec3 d=normalize(vec3(vQ,0.)-uE),ro=vec3(vQ,0.)+d*((C.z+R*2.5)/d.z);\n'
/* into the stone\'s own frame: tilt, turn, stretch */
+' vec3 zz=normalize(vec3(v1.xy,1.)),xx=normalize(cross(vec3(0.,1.,0.),zz)),yy=cross(zz,xx);float ct=cos(v1.z),st=sin(v1.z);vec3 ax=xx*ct+yy*st,ay=yy*ct-xx*st;vec3 el=vec3(R*(1.+.07*sin(rd*40.)),R*(1.-.07*sin(rd*40.)),R*fl);mat3 M=mat3(ax,ay,zz);\n'
+' vec3 lo=(ro-C)*M/el,ld=d*M/el;float a=dot(ld,ld),b=dot(lo,ld);vec3 nr=lo-ld*b/a;float h=a*(1.-dot(nr,nr));float edge=(1.-length(nr))/max(fwidth(length(nr)),1e-6);float cov=clamp(edge+.5,0.,1.);\n'
/* shadow on the wood, with the light the glass focuses in the middle of it */
+' vec3 g=uC[id];float up=max(v2.x,0.),lone=v2.x<-.5?0.:1.;vec2 sc=C.xy-L.xy/L.z*up*1.0;float zb=C.z-R*fl-up;vec2 qs=sc+(sc-uE.xy)*zb/(uE.z-zb);float so=R*(.30+up*.006),rr=length((vQ-qs)*vec2(1.,1.04))/R;float sh=(1.-smoothstep(1.02-so/R,1.12+so/R*1.4+up*.004,rr))*mix(.72,.36,clamp(up/60.,0.,1.));vec2 cq=(vQ-qs+L.xy*R*.58)/R;float ca=exp(-dot(cq,cq)*5.2)*lone*pow(1.-clamp(up/46.,0.,1.),2.);float ring=exp(-pow((length(cq*vec2(1.,1.))-.36)*6.,2.))*.5*lone*pow(1.-clamp(up/46.,0.,1.),2.);vec3 wood=texture(uX,scr(vec3(vQ,zb))).rgb;vec4 under=vec4(wood*g*(ca*2.6+ring*1.5),sh);\n'
+' if(cov<=0.){if(under.a<.004&&ca<.01)discard;o=under;return;}\n'
+' h=sqrt(max(h,0.));float t=(-b-h)/a;vec3 lp=lo+ld*t;vec3 N=normalize(M*(lp/el));vec3 p1=ro+d*t;\n'
+' vec3 r1=refract(d,N,1./1.50);vec3 l1=(p1-C)*M/el,m1=r1*M/el;float aa=dot(m1,m1),bb=dot(l1,m1);float t2=max(0.,-2.*bb/aa);vec3 p2=p1+r1*t2;vec3 l2=(p2-C)*M/el;vec3 N2=normalize(M*(l2/el));float len=t2/R;\n'
+' vec3 r2=refract(r1,-N2,1.50);vec3 seen;if(dot(r2,r2)<.01){vec3 r3=reflect(r1,-N2);seen=r3.z>0.?room(r3)*.55+.10:wood*.5;}else if(r2.z<-.02){float zf=C.z-R*fl-max(up,0.);float tt=clamp((zf-p2.z)/r2.z,0.,R*3.);vec3 pf=p2+r2*tt;seen=texture(uX,scr(pf)).rgb*(1.05+1.25*exp(-pow(length((pf.xy-C.xy)/R+L.xy*.45),2.)*3.));}else seen=room(r2)*.7;\n'
+' vec3 tint=pow(g,vec3(len*1.02+.12));vec3 col=seen*tint*1.25;\n'
/* lamp light gathered on the far side of the glass */
+' float gather=pow(max(dot(normalize(N2),-L),0.),2.6)*.95+pow(max(dot(normalize(p2-C),-L),0.),9.)*1.7;col+=uGl[id]*gather*pow(g,vec3(.5))*.46;col+=uGl[id]*.016;\n'
/* every third stone has a twisted ribbon of opaque glass inside */
+' if(rd>.80){float sw=0.;vec3 rc=mix(vec3(.93,.90,.82),uGl[id]*1.2+.15,step(.90,rd));for(int i=0;i<10;i++){vec3 q=mix(p1,p2,(float(i)+.5)/10.);vec3 u=(q-C)*M/R;float an=u.x*2.6+rd*20.;float y=u.y*cos(an)+u.z/fl*sin(an)*.8;sw+=exp(-y*y*150.)*smoothstep(.86,.45,length(vec2(u.x,u.y)))*.40;}sw=clamp(sw,0.,1.);float lit=.22+.62*max(dot(N,L),0.);col=mix(col,rc*lit*pow(g,vec3(.55)),sw*.80);}\n'
/* a few tiny bubbles */
+' vec3 bq=(mix(p1,p2,.5)-C)*M/R*4.+rd*30.;vec3 bi=floor(bq),bf=fract(bq)-.5;float bh=h3(bi);if(bh>.86){float br=length(bf-(vec3(fract(bh*17.),fract(bh*31.),fract(bh*53.))-.5)*.5);col+=smoothstep(.13,.09,br)*smoothstep(.05,.09,br)*.30*uGl[id]+smoothstep(.05,.02,br)*.12;}\n'
+' float F=.040+.96*pow(1.-max(dot(N,-d),0.),5.);vec3 Rr=reflect(d,N);vec3 rf=Rr.z<.05?texture(uX,scr(vec3(p1.xy+normalize(Rr.xy+1e-5)*R*.9,zb))).rgb*.9:room(Rr);col=col*(1.-F)*(1.-.34*pow(1.-max(dot(N,-d),0.),2.5))+rf*F*1.05;\n'
+' col+=uGl[id]*v2.w*.35;float bed=clamp((C.z-R*fl-p1.z+R*fl*1.0)/(R*fl),0.,1.);\n'
+' o=vec4(mix(under.rgb,col,cov),mix(under.a,1.,cov));}';
var CLR=[[.90,.055,.085],[.075,.33,.93],[.045,.72,.36],[.98,.60,.075],[.52,.13,.90],[.045,.70,.80],[.92,.93,.95],[.98,.30,.50]],GLW=[[.95,.05,.07],[.06,.26,.95],[.03,.70,.28],[1.,.50,.03],[.46,.08,.92],[.03,.62,.74],[.55,.57,.60],[.95,.18,.38]];

function prog(v,f,n){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(s){var h=gl.createShader(s[0]);gl.shaderSource(h,s[1]);gl.compileShader(h);gl.attachShader(p,h);p['s'+s[0]]=h});['p','a0','a1','a2'].forEach(function(a,i){gl.bindAttribLocation(p,i,a)});gl.linkProgram(p);p.n=n;return p}
function rdy(p){if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(p.n+': '+(gl.getShaderInfoLog(p['s'+gl.FRAGMENT_SHADER])||gl.getShaderInfoLog(p['s'+gl.VERTEX_SHADER])||gl.getProgramInfoLog(p)));var o={p:p},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var u=gl.getActiveUniform(p,i).name.replace('[0]','');o[u]=gl.getUniformLocation(p,u)}return o}
function setup(){
 if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))throw Error('no float targets');gl.getExtension('EXT_float_blend');
 var L={g:prog(VQ,FG,'shape'),a:prog(VQ,FA,'light'),b:prog(VQ,FB,'wood'),d:prog(VQ,FD,'show'),s:prog(VB,FS,'stone')};for(var i in L)P[i]=rdy(L[i]);
 q0=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q0);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);ib=gl.createBuffer();vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,ib);for(i=0;i<3;i++){gl.enableVertexAttribArray(i+1);gl.vertexAttribPointer(i+1,4,gl.FLOAT,false,48,i*16);gl.vertexAttribDivisor(i+1,1)}gl.disable(gl.DEPTH_TEST)}
function tgt(w,h){var t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q[0],q[1])});gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('target');return{t:t,f:f}}
function kill(o){if(o){gl.deleteTexture(o.t);gl.deleteFramebuffer(o.f)}}
function use(p){gl.useProgram(p.p);var g=geo;gl.uniform4f(p.uV,W,H,k*dpr*Q,0);gl.uniform2f(p.uO,ox*dpr*Q,oy*dpr*Q);gl.uniform3f(p.uE,g.w/2,g.h/2+K*D,D);gl.uniform4f(p.uA,g.m,g.sp,g.n,g.r);gl.uniform4f(p.uSt,g.c0,g.c1,g.sa,g.sb);gl.uniform4f(p.uBd,14,12,g.w-14,g.h-22);gl.uniform1f(p.uAc,g.S);gl.uniform1f(p.uVt,g.V?1:0);gl.uniform1f(p.uRd,g.V?70:96);gl.uniform1f(p.uT,T);return p}
function tex(p,n,u,t){if(!p[n])return;gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(p[n],u);gl.activeTexture(gl.TEXTURE0)}
function quad(f){gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,W,H);gl.bindVertexArray(vao);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,1)}
function carve(){gl.disable(gl.BLEND);use(P.g);quad(G.f);gl.bindFramebuffer(gl.FRAMEBUFFER,A.f);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);pass=0}
function light(n){var p=use(P.a);tex(p,'uG',0,G.t);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(var i=0;i<n&&pass<need;i++){gl.uniform1f(p.uP,pass*7+3);quad(A.f);pass++}gl.disable(gl.BLEND);p=use(P.b);tex(p,'uG',0,G.t);tex(p,'uL',1,A.t);gl.uniform1f(p.uCl,cloth==='dark'?1:0);quad(B.f)}
var buf=new Float32Array(12*260);
/* g: geometry from boards.js   L: stones [x,y,z,R,tiltx,tilty,turn,colour,up,flat,random,glow]   s: 'signature' of the picture */
function frame(g,L,box,moving){
 if(!on)return false;try{
 var nk=[box.x,box.y,box.k,box.w,box.h,g.n,g.V,Q,window.devicePixelRatio,cloth].join();if(nk!==key){key=nk;geo=g;k=box.k;ox=box.x;oy=box.y;cw=box.w;ch=box.h;dpr=Math.min(4,window.devicePixelRatio||1);var q=Q;while(cw*ch*dpr*dpr*q*q>8.3e6)q*=.95;Q=q;var w=Math.max(8,Math.round(cw*dpr*Q)),h=Math.max(8,Math.round(ch*dpr*Q));cv.style.width=cw+'px';cv.style.height=ch+'px';if(w!==W||h!==H||!G){W=cv.width=w;H=cv.height=h;[G,A,B].forEach(kill);G=tgt(W,H);A=tgt(W,H);B=tgt(W,H)}carve();light(lv>1?6:8);sig=''}
 else if(pass<need){light(moving?1:lv>0?2:4);sig=''}
 var j=0,s='';L.sort(function(a,b){return a[2]-b[2]||a[1]-b[1]});for(var i=0;i<L.length&&i<260;i++)for(var c=0;c<12;c++)buf[j++]=L[i][c];for(i=0;i<j;i+=12)s+=(buf[i]*20|0)+','+(buf[i+1]*20|0)+','+(buf[i+2]*20|0)+','+(buf[i+11]*30|0)+';';
 var now=performance.now();if(s===sig&&pass>=need){lt=0;return true}sig=s;
 var p=use(P.d);tex(p,'uX',0,B.t);gl.disable(gl.BLEND);quad(null);
 if(j){/* stones are drawn in light, then tone-mapped with the board: draw into the light buffer copy */stones(j/12)}
 if(lt&&FORCE==null){var d=now-lt;if(d<2500){mn++;ms+=d;if(d>38)slow++;var av=ms/mn;if(mn>=(av>120?6:40)){if(slow>mn*.62&&lv<3){lv=av>120?Math.max(2,lv+1):lv+1;grade();key=''}mn=ms=slow=0}}}lt=now;return true}catch(e){return trouble(e.message)}}
var F2=null;
function stones(n){if(!F2||F2.w!==W||F2.h!==H){kill(F2);F2=tgt(W,H);F2.w=W;F2.h=H}
 gl.bindFramebuffer(gl.READ_FRAMEBUFFER,B.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,F2.f);gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.COLOR_BUFFER_BIT,gl.NEAREST);
 gl.bindFramebuffer(gl.FRAMEBUFFER,F2.f);gl.viewport(0,0,W,H);var p=use(P.s);tex(p,'uX',0,B.t);gl.uniform3fv(p.uC,[].concat.apply([],CLR));gl.uniform3fv(p.uGl,[].concat.apply([],GLW));gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,n*12),gl.DYNAMIC_DRAW);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);gl.disable(gl.BLEND);p=use(P.d);tex(p,'uX',0,F2.t);quad(null)}
/* a lost or broken surface is replaced by a new one */
var lost=0,bad=0,tries=0;
function grade(){Q=[1,.8,.6,.42][lv];need=[44,34,24,10][lv]}
function trouble(m){try{console.warn('Mancala 3D: '+m)}catch(e){}if(++bad>4)return fail(m);if(!(gl&&gl.isContextLost()))lv=Math.min(3,lv+1);grade();on=false;lost=performance.now()-900;return false}
function ears(){cv.addEventListener('webglcontextlost',function(e){e.preventDefault();if(this!==cv)return;on=false;lost=performance.now()});cv.addEventListener('webglcontextrestored',function(){if(this!==cv||on)return;try{G=A=B=F2=null;setup();key='';on=true;lost=0}catch(e){trouble(e.message)}})}
function surface(){cv=document.createElement('canvas');cv.id='mcv';cv.setAttribute('aria-hidden','true');gl=window.__ctx(cv,{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});if(!gl)throw Error('no WebGL2');if(window.__softgl&&FORCE==null){lv=3;grade()}}
function revive(){if(!lost||on||why||document.hidden||!host||!host.offsetWidth||performance.now()-lost<(tries>3?6000:1200))return;lost=performance.now();tries++;try{cv.remove();surface();G=A=B=F2=null;setup();key='';ears();host.insertBefore(cv,host.firstChild);on=true;lost=0}catch(e){on=false}}
function fail(m){why=m||'';on=false;if(cv)cv.style.display='none';try{console.warn('Mancala 3D off: '+why)}catch(e){}if(API.onfail)API.onfail(why);return false}
function start(h){if(on)return true;if(why)return false;host=h;try{FORCE=sessionStorage.getItem('jw.q')}catch(e){}
 try{surface();setup()}catch(e){why=e.message;gl=null;return false}
 if(FORCE!=null&&+FORCE){lv=Math.min(2,+FORCE);Q=lv>1?.6:.8;need=lv>1?24:34}
 ears();setInterval(revive,900);
 host.insertBefore(cv,host.firstChild);on=true;return true}
/* the same hollows, for boards.js to rest the stones on */
function height(g,x,y){var a=g.V?y:x,b=g.V?x:y,i=Math.max(0,Math.min(g.n-1,Math.floor((a-g.m)/g.sp))),h=0;if(a>g.m&&a<g.m+g.n*g.sp){var d=Math.hypot(a-(g.m+(i+.5)*g.sp),b-(b>g.S*.5?g.S*.71:g.S*.29))/g.r;if(d<1)h=-g.r*.6*Math.pow(1-d*d,.6)}
 var c=a<(g.c0+g.c1)/2?g.c0:g.c1,m=Math.min(g.sa,g.sb),oa=Math.abs(a-c)-g.sa,ob=Math.abs(b-g.S/2)-g.sb,sd=Math.hypot(Math.max(oa+m,0),Math.max(ob+m,0))+Math.min(Math.max(oa,ob)+m,0)-m,t=Math.max(0,Math.min(1,-sd/m));if(t>0)h=Math.min(h,-m*.8*Math.pow(1-(1-t)*(1-t),.56));return h}
var API={start:start,retry:function(){if(!on)why=''},get on(){return on},get why(){return why},frame:frame,height:height,D:D,K:K,set:function(o){if(o.cloth&&o.cloth!==cloth){cloth=o.cloth;key=''}},wake:function(){},show:function(v){if(cv)cv.style.display=v?'':'none';key=''},_:function(){return{pass:pass,need:need,lv:lv,Q:Q,W:W,H:H}}};
return API})();
