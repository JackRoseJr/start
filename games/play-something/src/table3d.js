/* The card table in 3D. The game's own page elements stay where they are, take every tap and drag, and are simply not painted;
   this layer looks at where each card, pile and chip is and draws it as a real object: card stock with thickness and a linen finish,
   clay chips, cloth, a padded or polished rail, one warm lamp overhead, soft shadows that grow as a card is lifted.
   The camera sits on the player's side of the table and looks through a shifted lens, so the table top lines up with the page
   exactly (nothing to re-aim) while everything that has height shows its front.
   window.__t3.start({fam,cur,root,look,svg,back,ink}) ; .wake() ; .win(from) ; .stop() ; .on */
(function(){
var W=window,D=document,H=D.documentElement;if(W.__t3)return;
var T=W.__t3={on:false},gl=null,cv=null,o=null,P={},B={},X={},raf=0,until=0,scanD=true,box={x:0,y:0,w:0,h:0},Q=1,cam=[0,0,1],sway=[0,0],swayT=[0,0],lamp=[0,0,1],list=[],chips=[],seen=new Map(),keyd={},gen=0,last=0,poseSum='',tableD=true,printSig='',tex={},pend=0,shown=false,slow=0,level=1,TW=0,dead=false,frameN=0,err=0;
var coarse=false;try{coarse=matchMedia('(pointer:coarse)').matches}catch(e){}
function calm(){try{return matchMedia('(prefers-reduced-motion:reduce)').matches||!!(JSON.parse(localStorage.getItem('deck.x')||'{}')||{}).rm}catch(e){return false}}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function smooth(t){t=clamp(t,0,1);return t*t*(3-2*t)}
function now(){return performance.now()}
function hash(i){var x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)}
/* =============================== shaders =============================== */
var HEAD='#version 300 es\nprecision highp float;precision highp int;\n';
var VCOM='uniform vec4 uBox;uniform vec3 uCam;\nvec4 proj(vec3 p){float w=(uCam.z-p.z)/uCam.z;vec2 s=uCam.xy+(p.xy-uCam.xy)/w;vec2 n=((s-uBox.xy)/uBox.zw*2.-1.)*vec2(1.,-1.);return vec4(n*w,0.,w);}\n';
var LIGHT='uniform vec3 uCam,uLamp;uniform vec4 uTab;\n'
 +'float pool(vec2 p){vec2 q=(p-uTab.xy-uTab.zw*vec2(.47,.36))/(vec2(.50,.62)*uTab.zw+vec2(140.));float k=1./(1.+dot(q,q)*1.15);return k*sqrt(k)*1.08;}\n'
 +'vec3 film(vec3 c){c*=1.06;c=(c*(2.35*c+.03))/(c*(2.25*c+.52)+.10);return pow(clamp(c,0.,1.),vec3(1./2.2));}\n'
 +'float ggx(vec3 N,vec3 V,vec3 L,float r){vec3 h=normalize(V+L);float a=r*r,d=max(dot(N,h),0.),k=d*d*(a*a-1.)+1.;float nv=max(dot(N,V),.04),nl=max(dot(N,L),0.);return a*a/(3.1416*k*k)*nl/(4.*mix(nv,1.,a*.5)*mix(nl,1.,a*.5)+.02);}\n'
 +'const vec3 KEY=vec3(1.,.925,.80),SKY=vec3(.80,.90,1.);\n';
var S={};
S.tableV=HEAD+'in vec2 a;out vec2 vP;uniform vec4 uBox;void main(){vP=uBox.xy+a*uBox.zw;gl_Position=vec4((a*2.-1.)*vec2(1.,-1.),0.,1.);}';
S.tableF=HEAD+LIGHT+'in vec2 vP;out vec4 oC;uniform vec4 uBox;uniform vec3 uC1,uRoom;uniform vec4 uRail;uniform float uSeed,uQ;uniform sampler2D uFelt,uWood,uLeather,uPrint;\n'
 +'float sd(vec2 p){vec2 h=uTab.zw*.5,q=abs(p-uTab.xy-h)-h+uRail.y;return length(max(q,0.))+min(max(q.x,q.y),0.)-uRail.y;}\n'
 +'vec2 gr(vec2 p){vec2 e=vec2(.75,0.);return normalize(vec2(sd(p+e.xy)-sd(p-e.xy),sd(p+e.yx)-sd(p-e.yx))+1e-5);}\n'
 +'float prof(float d){float t=clamp(d/uRail.x,0.,1.);if(uRail.w<.5){float a=smoothstep(0.,.17,t)*smoothstep(1.,.80,t);return uRail.z*(a*(.80+.20*sin(t*3.1416)));}t=t*2.-1.;return uRail.z*sqrt(max(0.,1.-t*t*t*t));}\n'
 +'float along(vec2 p){vec2 h=uTab.zw*.5,q=p-uTab.xy-h,c=h-uRail.y,a=abs(q);if(a.x>c.x&&a.y>c.y){float g=atan(a.y-c.y,a.x-c.x)*uRail.y;return q.x*q.y>0.?g+37.:-g+11.;}return a.x>c.x?q.y:q.x;}\n'
 +'void main(){vec2 p=vP;float d0=sd(p);vec3 V=normalize(uCam-vec3(p,0.)),col;float rw=uRail.x,rh=uRail.z,hitz=0.;bool rail=false;vec2 rp=p;\n'
 +' if(rw>.5&&d0>-rh*1.6-2.&&d0<rw+rh*1.6+2.){float pz=rh;for(int i=0;i<=22;i++){float z=rh*(1.-float(i)/22.);vec2 q=uCam.xy+(p-uCam.xy)*(uCam.z-z)/uCam.z;float d=sd(q);if(d>0.&&d<rw&&prof(d)>=z){float lo=z,hi=pz;for(int k=0;k<5;k++){float m=(lo+hi)*.5;vec2 qm=uCam.xy+(p-uCam.xy)*(uCam.z-m)/uCam.z;float dm=sd(qm);if(dm>0.&&dm<rw&&prof(dm)>=m)lo=m;else hi=m;}hitz=lo;rp=uCam.xy+(p-uCam.xy)*(uCam.z-lo)/uCam.z;rail=true;break;}pz=z;}}\n'
 +' float pl=pool(p);\n'
 +' if(rail){float d=sd(rp);vec2 g=gr(rp);float e=.35,dh=(prof(d+e)-prof(d-e))/(2.*e);vec3 N=normalize(vec3(-g*dh,1.));float s=along(rp),t=d/rw;vec3 alb;float ro,sp=.045;\n'
 +'  if(uRail.w<.5){vec2 uv=abs(g.x)>abs(g.y)?rp.yx:rp;vec3 w=texture(uWood,uv/vec2(620.,310.)+uSeed).rgb;alb=pow(w,vec3(2.2))*1.7+.004;ro=.20;sp=.05;float gv=smoothstep(2.6,1.1,abs(t-.36)*rw)+smoothstep(.05,.0,abs(t-.84));alb*=1.-.6*min(gv,1.);N=normalize(N+vec3((texture(uWood,uv/vec2(620.,310.)+uSeed).rg-.2)*.05,0.));}\n'
 +'  else{vec3 l=texture(uLeather,rp/230.).rgb;N=normalize(N+vec3(l.rg-.5,0.)*vec3(1.5,1.5,1.)*smoothstep(1.4,.5,fwidth(rp.x)));alb=uRoom*(.62+.76*l.b);ro=.40-.1*l.b;sp=.05;float st=abs(t-.24)*rw;float seam=smoothstep(1.7,.2,st);float da=smoothstep(.08,.16,fract(s/8.))*smoothstep(.82,.72,fract(s/8.));alb=mix(alb,alb*.4,seam*.8);alb=mix(alb,vec3(.55,.36,.16),smoothstep(1.05,.45,st)*da);}\n'
 +'  float bl=abs(t-(uRail.w<.5?.36:.10))*rw;if(uRail.w<.5&&bl<1.15){alb=vec3(.50,.29,.095);ro=.30;sp=.34;}alb*=mix(.35,1.,smoothstep(.0,.10,t));\n'
 +'  vec3 P=vec3(rp,hitz),Lv=normalize(uLamp-P),VV=normalize(uCam-P);float a=pool(rp);float df=max(dot(N,Lv),0.);vec3 R=reflect(-VV,N);float env=smoothstep(-.1,.9,R.z)*.35+smoothstep(.55,.98,dot(R,normalize(vec3(-.25,-.55,.8))))*1.2;\n'
 +'  float fr=sp+(1.-sp)*pow(1.-max(dot(N,VV),0.),5.);float occ=mix(.45,1.,smoothstep(0.,rh*.6,hitz));col=alb*(.30*SKY*occ+KEY*df*1.05*a)+KEY*ggx(N,VV,Lv,ro)*fr*(sp>.3?.9*vec3(1.,.74,.42):vec3(1.))*.8*a+env*fr*mix(vec3(1.),alb*1.6,step(.3,sp))*.55*(.4+a);}\n'
 +' else if(d0<=0.){vec3 f=texture(uFelt,p/340.).rgb,f2=texture(uFelt,p.yx/91.+.37).rgb;float fine=smoothstep(1.2,.35,fwidth(p.x));vec3 N=normalize(vec3((f.rg-.5)*.95+(f2.rg-.5)*.55*fine,1.));float sh=f.b*.62+f2.b*.38;\n'
 +'  vec3 alb=uC1*(.30+.86*sh*sh+.30*sh)*.88;vec4 pr=texture(uPrint,(p-uBox.xy)/uBox.zw);if(pr.a>.003)alb=mix(alb,pow(pr.rgb/pr.a,vec3(2.2))*(.45+1.1*sh),clamp(pr.a*(.66+.62*sh),0.,1.));\n'
 +'  vec3 P=vec3(p,0.),Lv=normalize(uLamp-P);float df=max(dot(N,Lv),0.);float ao=1.;if(rw>.5){ao=1.-.62*exp(d0/(rh*.55+2.))-.20*exp(d0/(rh*2.6+8.));float so=sd(p-(p-uLamp.xy)/(uLamp.z)*rh*1.25);ao*=1.-.50*smoothstep(-rh*.5-2.,rh*.32+1.,so);}\n'
 +'  float vel=pow(1.-max(dot(N,V),0.),2.6);col=alb*(.21*SKY+KEY*df*1.12*pl)*ao+uC1*KEY*vel*.55*pl*ao+alb*pow(max(dot(normalize(Lv+V),N),0.),14.)*.16*pl*ao;}\n'
 +' else{vec3 w=texture(uWood,p.yx/vec2(900.,420.)).rgb;float ao=rw>.5?1.-.75*exp(-(d0-rw)/16.):1.;col=(pow(w,vec3(2.2))*.16+uRoom*.10)*(.25+.75*pl)*ao;}\n'
 +' float gn=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;oC=vec4(film(col)+gn*.009,1.);}';
S.shadV=HEAD+VCOM+'in vec2 a;out vec2 vQ;uniform vec4 uS,uK;uniform vec2 uHalf;uniform float uPad,uZ;void main(){vec2 h=uHalf+uPad;vQ=(a*2.-1.)*h;vec2 r=vec2(vQ.x*uS.z-vQ.y*uS.w,vQ.x*uS.w+vQ.y*uS.z);gl_Position=proj(vec3(uS.xy+r,uZ));}';
S.shadF=HEAD+'in vec2 vQ;out vec4 oC;uniform vec2 uHalf;uniform vec4 uK,uAO;uniform float uR,uFade;\n'
 +'float bx(vec2 p,vec2 h,float s){vec2 q=abs(p)-h+uR;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-uR;float t=clamp(.5-d/(2.*s),0.,1.);t=t*t*(3.-2.*t);vec2 e=clamp(h*2./(s*1.6),0.,1.);return t*mix(.35,1.,e.x)*mix(.35,1.,e.y);}\n'
 +'void main(){float a=1.-(1.-bx(vQ-uK.xy,uHalf,uK.z)*uK.w)*(1.-bx(vQ-uAO.xy,uHalf,uAO.z)*uAO.w);a*=uFade;oC=vec4(vec3(.012,.008,.006)*a,a);}';
S.cardV=HEAD+VCOM+'in vec2 a;out vec2 vUV;out vec3 vP,vN,vT;uniform vec3 uC;uniform vec2 uS;uniform vec4 uR,uM;\n'
 +'void main(){vUV=a;vec2 u=a*2.-1.,p=u*uS*.5;float z=uM.z*uS.x*(1.-u.x*u.x)+uM.w*uS.y*(1.-u.y*u.y)*-1.;vec2 g=vec2(uM.z*uS.x*-2.*u.x/(uS.x*.5),uM.w*uS.y*2.*u.y/(uS.y*.5));\n'
 +' vec3 q=vec3(p.x*uR.z+z*uR.w,p.y,-p.x*uR.w+z*uR.z),n=normalize(vec3(-g,1.));n=vec3(n.x*uR.z+n.z*uR.w,n.y,-n.x*uR.w+n.z*uR.z);q.z+=q.x*uM.x+q.y*uM.y;n=normalize(n-vec3(uM.xy,0.)*n.z);\n'
 +' vec3 w=vec3(q.x*uR.x-q.y*uR.y,q.x*uR.y+q.y*uR.x,q.z);vN=vec3(n.x*uR.x-n.y*uR.y,n.x*uR.y+n.y*uR.x,n.z);vT=vec3(uR.x,uR.y,0.);vP=uC+w;gl_Position=proj(vP);}';
S.cardF=HEAD+LIGHT+'in vec2 vUV;in vec3 vP,vN,vT;out vec4 oC;uniform vec2 uS;uniform float uRad,uSeed;uniform vec4 uFx,uGlow;uniform sampler2D uFace,uBack;\n'
 +'void main(){vec2 q=abs(vUV-.5)*uS-uS*.5+uRad;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-uRad;float fw=max(length(vec2(dFdx(d),dFdy(d))),1e-4);float al=clamp(.5-d/fw,0.,1.);if(al<.004)discard;\n'
 +' vec3 V=normalize(uCam-vP),N=normalize(vN);bool front=dot(N,V)>0.;vec2 uv=vUV;vec3 c;if(front)c=texture(uFace,uv).rgb;else{uv.x=1.-uv.x;c=texture(uBack,uv).rgb;N=-N;}\n'
 /* linen finish, a very slight warp to the card, a soft rolled edge */
 +' vec2 lp=vUV*uS/uS.x*vec2(104.);float lf=max(fwidth(lp.x),fwidth(lp.y));float la=smoothstep(.62,.22,lf);vec3 Tn=normalize(vT),Bn=vec3(-Tn.y,Tn.x,0.);vec2 li=vec2(sin(lp.x*6.2832),sin(lp.y*6.2832))*(.5+.5*vec2(cos(lp.y*6.2832),cos(lp.x*6.2832)));N=normalize(N+(Tn*li.x+Bn*li.y)*.060*la);\n'
 +' float ed=-d;float lip=1.-smoothstep(0.,1.5,ed);vec2 dir=normalize(max(q,vec2(.0001)))*sign(vUV-.5);N=normalize(N+(Tn*dir.x+Bn*dir.y)*lip*.55);\n'
 +' vec3 L=normalize(uLamp-vP);float a=mix(pool(vP.xy),1.,.55);float df=max(dot(N,L),0.);vec3 alb=pow(c,vec3(1.22))*.98;vec3 col=alb*(.31*SKY+KEY*df*.86*a);\n'
 +' float fr=.042+.958*pow(1.-max(dot(N,V),0.),5.);col+=KEY*min(ggx(N,V,L,.46),1.6)*fr*.085*a;vec3 R=reflect(-V,N);col+=SKY*fr*.035*a;\n'
 +' col*=mix(.80,1.,smoothstep(0.,1.1,ed));col*=uFx.x;col+=uGlow.rgb*uGlow.a*(1.-smoothstep(1.2,3.2,ed))*1.1;col+=vec3(1.,.93,.8)*uFx.y*.05;oC=vec4(film(col)*al,al);}';
/* the side of a pile: a rounded box, each card its own fine line */
S.wallV=HEAD+VCOM+'in vec4 a;in float b;out vec3 vP,vN;out float vH,vA;uniform vec4 uC,uR;uniform vec2 uS;uniform float uRad,uTop;void main(){vec2 p=a.xy*(uS*.5-uRad)+a.zw*uRad;vN=vec3(a.z*uR.x-a.w*uR.y,a.z*uR.y+a.w*uR.x,0.);vH=b*uTop;vA=p.x+p.y;vP=vec3(uC.xy+vec2(p.x*uR.x-p.y*uR.y,p.x*uR.y+p.y*uR.x),uC.z+vH);gl_Position=proj(vP);}';
S.wallF=HEAD+LIGHT+'in vec3 vP,vN;in float vH,vA;out vec4 oC;uniform float uTh,uDim,uTop;void main(){vec3 V=normalize(uCam-vP),N=normalize(vN);if(dot(N,V)<=0.)discard;float k=vH/uTh,i=floor(k),f=fract(k),w=fwidth(k);float r=fract(sin(i*91.7)*4375.5);float ln=mix(smoothstep(.0,.34,f)*smoothstep(1.,.66,f),.72,smoothstep(.4,.95,w));vec3 alb=vec3(.86,.83,.76)*(.62+.38*r)*(.42+.62*ln);vec3 L=normalize(uLamp-vP);float df=max(dot(normalize(N+vec3(0.,0.,.25)),L),0.);float ao=mix(.42,1.,smoothstep(0.,uTop*.7+1.,vH));vec3 col=alb*(.30*SKY+KEY*(df*.55+.36)*pool(vP.xy))*ao*uDim;oC=vec4(film(col),1.);}';
/* chips */
S.chipV=HEAD+VCOM+'in vec4 a;in vec2 b;out vec3 vP,vN;out vec4 vL;uniform vec4 uC;uniform vec3 uK;void main(){float cs=cos(uK.x),sn=sin(uK.x);vec2 d=vec2(a.x*cs-a.y*sn,a.x*sn+a.y*cs);vP=vec3(uC.xy+d*a.z*uC.w,uC.z+a.w*uC.w);vN=vec3(d*b.x,b.y);vL=vec4(a.xy*a.z,a.z,a.w);gl_Position=proj(vP);}';
S.chipF=HEAD+LIGHT+'in vec3 vP,vN;in vec4 vL;out vec4 oC;uniform vec3 uA,uE,uK;uniform vec4 uLab;uniform float uR,uDim,uTk;uniform sampler2D uInlay,uLeather;uniform vec4 uGlow;\n'
 +'void main(){vec3 V=normalize(uCam-vP),N=normalize(vN);if(dot(N,V)<=0.)discard;float th=atan(vL.y,vL.x),r=vL.z,px=fwidth(r)+1e-4;float s=fract(th/6.2832*uK.y+.5)-.5;float aw=max(fwidth(th/6.2832*uK.y),1e-4);aw=min(aw,.1);float sp=1.-smoothstep(.168-aw,.168+aw,abs(s));float inr=1.-smoothstep(.085-aw,.085+aw,abs(s));vec3 ed=mix(uE,uA,inr*uK.z);vec3 alb=uA;bool top=N.z>.6&&r<.985;float ro=.46;\n'
 +' if(top){float rg=smoothstep(.700-px,.700+px,r);alb=mix(alb,ed,sp*rg);float g1=smoothstep(.035,.0,abs(r-.675));alb*=1.-.35*g1;vec2 dir=vL.xy/max(r,.001);N=normalize(N+vec3(dir*(smoothstep(.028,.0,abs(r-.69))-smoothstep(.028,.0,abs(r-.655)))*.7,0.));float mk=fract(th/6.2832*36.);float mb=smoothstep(.2,.3,mk)*smoothstep(.8,.7,mk)*smoothstep(.02,.0,abs(r-.86)-.045)*(1.-sp)*smoothstep(.5,.2,fwidth(th/6.2832*36.));alb*=1.-.22*mb;\n'
 +'  if(r<.635+px){vec2 uv=vL.xy/.635*.5+.5;uv.y=uv.y;vec4 t=texture(uInlay,uLab.xy+uv*uLab.zw);alb=mix(alb,t.rgb,smoothstep(.635+px,.635-px,r));ro=.30;}}\n'
 +' else{float k=vL.w/uTk;float bd=smoothstep(.10,.20,k)*smoothstep(.90,.80,k);alb=mix(alb,ed,sp);alb*=mix(.72,1.,bd);}\n'
 +' vec3 l=texture(uLeather,vP.xy/150.+vL.w).rgb;N=normalize(N+vec3(l.rg-.5,0.)*.35);alb*=.9+.2*l.b;vec3 L=normalize(uLamp-vP);float a=mix(pool(vP.xy),1.,.30),df=max(dot(N,L),0.),fr=.045+.955*pow(1.-max(dot(N,V),0.),5.);float ao=top?1.:mix(.55,1.,smoothstep(0.,1.,vL.w/uTk));vec3 col=alb*(.30*SKY+KEY*(df*.95+(top?0.:.30))*a)*ao+KEY*min(ggx(N,V,L,ro),2.2)*fr*(top?.22:.8)*a;col*=uDim;col+=uGlow.rgb*uGlow.a*smoothstep(.93,1.,r);oC=vec4(film(col),1.);}';
S.glowF=HEAD+'in vec2 vQ;out vec4 oC;uniform vec2 uHalf;uniform vec4 uK,uAO;uniform float uR,uFade;void main(){vec2 q=abs(vQ)-uHalf+uR;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-uR;float a=exp(-max(d,0.)/uK.z)*uFade*smoothstep(-6.,1.,d)*smoothstep(uK.w,0.,d);oC=vec4(uAO.rgb*a,0.);}';
S.blitF=HEAD+'in vec2 vP;out vec4 oC;uniform vec4 uBox;uniform sampler2D uT;void main(){vec2 u=(vP-uBox.xy)/uBox.zw;oC=vec4(texture(uT,vec2(u.x,1.-u.y)).rgb,1.);}';
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)&&!gl.isContextLost())throw new Error('shader: '+gl.getShaderInfoLog(x)+'\n'+s.split('\n').map(function(l,i){return(i+1)+' '+l.slice(0,160)}).join('\n').slice(0,600));return x}
function prog(v,f,at){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,S[v]));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,S[f]));at.forEach(function(n,i){gl.bindAttribLocation(p,i,n)});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw new Error('link: '+gl.getProgramInfoLog(p));var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;for(var i=0;i<n;i++){var q=gl.getActiveUniform(p,i);u[q.name]=gl.getUniformLocation(p,q.name)}return{p:p,u:u}}
function vao(data,sizes,idx){var v=gl.createVertexArray(),st=sizes.reduce(function(a,b){return a+b},0)*4,off=0;gl.bindVertexArray(v);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);sizes.forEach(function(n,i){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,st,off);off+=n*4});var ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);gl.bindVertexArray(null);return{v:v,n:idx.length}}
function build(){
 P.table=prog('tableV','tableF',['a']);P.blit=prog('tableV','blitF',['a']);P.shad=prog('shadV','shadF',['a']);P.glow=prog('shadV','glowF',['a']);P.card=prog('cardV','cardF',['a']);P.wall=prog('wallV','wallF',['a','b']);P.chip=prog('chipV','chipF',['a','b']);
 B.quad=vao([0,0,1,0,0,1,1,1],[2],[0,1,2,1,3,2]);
 var N=12,v=[],x=[],i,j;for(j=0;j<=N;j++)for(i=0;i<=N;i++)v.push(i/N,j/N);for(j=0;j<N;j++)for(i=0;i<N;i++){var q=j*(N+1)+i;x.push(q,q+1,q+N+1,q+1,q+N+2,q+N+1)}B.grid=vao(v,[2],x);
 v=[];x=[];var pts=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(function(c){for(var k=0;k<=8;k++){var a=(c[2]+k/8)*Math.PI/2;pts.push([c[0],c[1],Math.cos(a),Math.sin(a)])}});pts.push(pts[0]);
 pts.forEach(function(p){v.push(p[0],p[1],p[2],p[3],0,p[0],p[1],p[2],p[3],1)});for(i=0;i<pts.length-1;i++)x.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);B.wall=vao(v,[4,1],x);
 /* a chip in profile: r, z, then the normal */
 var t=.172,pr=[[.975,0,.8,-.6],[1,.022,1,0],[1,t-.022,1,0],[.993,t-.007,.8,.6],[.975,t,.3,.95],[.95,t,0,1],[0,t,0,1]],M=72;v=[];x=[];X.chipT=t;
 for(i=0;i<=M;i++){var a=i/M*2*Math.PI;pr.forEach(function(q){v.push(Math.cos(a),Math.sin(a),q[0],q[1],q[2],q[3])})}
 for(i=0;i<M;i++)for(j=0;j<pr.length-1;j++){var c=i*pr.length+j,e=c+pr.length;x.push(c,c+1,e,c+1,e+1,e)}B.chip=vao(v,[4,2],x);
 X.white=solid([253,251,245]);X.none=solid([0,0,0,0])}
function solid(c){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([c[0],c[1],c[2],c[3]==null?255:c[3]]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);return t}
function upload(t,src,srgb,rep){gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,srgb?gl.SRGB8_ALPHA8:gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);var w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);if(X.an)gl.texParameterf(gl.TEXTURE_2D,X.an.TEXTURE_MAX_ANISOTROPY_EXT,X.anm)}
function letters(){try{var g=gen,f=new FontFace('PS Domine','url(real/3-domine.woff2)',{weight:'700'});pend++;f.load().then(function(x){D.fonts.add(x);pend--;if(g===gen&&gl){inlay();printSig='';scanD=true;X.dirty=true;T.wake()}},function(){pend--})}catch(e){}}
function photo(k,src){X[k]=solid(k==='felt'?[128,128,128]:k==='wood'?[70,34,18]:[128,128,128]);var g=gen,im=new Image();pend++;im.onload=function(){if(g===gen&&gl){var t=gl.createTexture();upload(t,im,false,true);X[k]=t;tableD=true}pend--;T.wake()};im.onerror=function(){pend--;T.wake()};im.src=src}
/* =============================== pictures on the cards =============================== */
function need(){var m=0;list.forEach(function(c){if(c.w>m)m=c.w});var px=m*Q*1.12,t=px<=150?160:px<=210?224:px<=300?320:px<=400?448:px<=560?608:px<=760?800:1024;if(coarse)t=Math.min(t,512);return t}
function pic(k){var t=tex[k];if(t&&!t.stale)return t.t||t.o||X.white;t=tex[k]={t:null,o:t&&t.o};var g=gen,w=TW,h=Math.round(TW*1.4),done=function(src){if(g!==gen||!gl||tex[k]!==t)return;var x=gl.createTexture();upload(x,src,true,false);if(t.o)gl.deleteTexture(t.o);t.o=null;t.t=x;X.dirty=true};
 var c=D.createElement('canvas');c.width=w;c.height=h;var q=c.getContext('2d');
 if(k.slice(0,2)==='e:'){q.fillStyle='#fdfbf5';q.fillRect(0,0,w,h);q.strokeStyle='#b98b3f';q.lineWidth=w*.012;q.strokeRect(w*.07,w*.07,w*.86,h-w*.14);q.font=w*.56+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';q.textAlign='center';q.textBaseline='middle';q.shadowColor='rgba(0,0,0,.3)';q.shadowBlur=w*.03;q.shadowOffsetY=w*.012;q.fillStyle='#222';q.fillText(k.slice(2),w/2,h*.52);done(c);return t.t}
 var s=k==='back'?o.back():o.svg(k);if(!s){t.t=X.white;return X.white}
 pend++;s=s.replace(/ width="\d+" height="\d+"/,' width="'+w+'" height="'+h+'"');var im=new Image();im.onload=function(){try{q.drawImage(im,0,0,w,h);done(c)}catch(e){}pend--;T.wake()};im.onerror=function(){pend--;T.wake()};im.src='data:image/svg+xml,'+encodeURIComponent(s);return t.o||X.white}
T.fresh=function(){for(var k in tex){var v=tex[k].t||tex[k].o;if(v===X.white)v=null;tex[k]={t:null,o:v,stale:1}}scanD=true;X.dirty=true;T.wake()};
/* the label in the middle of each chip */
var DEN=[1,5,10,25,50,100,500,1000,'D'],CC={1:['#e9e4d6','#24549c',1],5:['#a81722','#f3ecdc',1],10:['#1d4b9e','#f3ecdc',1],25:['#0f6a3d','#f3ecdc',1],50:['#c2591a','#f3ecdc',1],100:['#1a181c','#f3ecdc',1],500:['#55237f','#f0c75a',1],1000:['#c99a1f','#1a181c',1],D:['#efe9da','#efe9da',0]};
function lin(h){var n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255].map(function(v){return Math.pow(v/255,2.2)})}
function inlay(){var s=256,c=D.createElement('canvas');c.width=s*3;c.height=s*3;var q=c.getContext('2d');DEN.forEach(function(d,i){var x=(i%3)*s+s/2,y=(i/3|0)*s+s/2,col=CC[d][0],R=s/2;q.save();q.translate(x,y);q.beginPath();q.arc(0,0,R,0,7);q.clip();q.fillStyle='#f4eedf';q.fillRect(-R,-R,s,s);
  if(d==='D'){q.fillStyle='#1c191d';q.font='700 150px "PS Domine",Georgia,serif';q.textAlign='center';q.textBaseline='middle';q.fillText('D',4,8);q.lineWidth=4;q.strokeStyle='#1c191d';q.beginPath();q.arc(0,0,R*.93,0,7);q.stroke()}
  else{if(d===1)col='#24549c';q.strokeStyle=col;q.lineWidth=1.3;for(var k=0;k<7;k++){q.beginPath();for(var a=0;a<=360;a++){var t=a*Math.PI/180,r=R*(.80+.075*Math.cos(18*t+k*.9));q.lineTo(r*Math.cos(t),r*Math.sin(t))}q.stroke()}
   q.lineWidth=5;q.beginPath();q.arc(0,0,R*.955,0,7);q.stroke();q.lineWidth=3;q.beginPath();q.arc(0,0,R*.66,0,7);q.stroke();q.fillStyle=col;q.textAlign='center';q.textBaseline='middle';var tx=d>=1000?'1000':''+d;q.font='700 '+(tx.length>3?66:tx.length>2?84:tx.length>1?100:112)+'px "PS Domine",Georgia,"Times New Roman",serif';q.fillText(tx,0,6)}q.restore()});
 if(!X.inlay)X.inlay=gl.createTexture();upload(X.inlay,c,true,false)}
/* =============================== what is on the table =============================== */
function rc(e){return e.getBoundingClientRect()}
function rotOf(e){var r=0,k,c=getComputedStyle(e).rotate;if(c&&c!=='none'){k=/(-?[\d.]+)deg/.exec(c);if(k)r=+k[1]}return r*Math.PI/180}
function faceOf(e){
 if(e.classList.contains('card')){var f=e.querySelector('.face'),k=f&&f.getAttribute('data-f');if(!k&&e.classList.contains('joker'))k='e:🃏';return{f:k||null,b:e.classList.contains('down')}}
 if(e.classList.contains('pc')){if(e.classList.contains('dn'))return{f:null,b:true};if(e.classList.contains('jk'))return{f:'e:🃏',b:false};return{f:e.getAttribute('data-f'),b:false}}
 if(e.classList.contains('pic'))return{f:'e:'+e.textContent.trim(),b:false};
 return{f:e.getAttribute('data-f'),b:!e.getAttribute('data-f')}}
var GOLD=[1,.62,.17];
function cls(c,e){var k=e.classList,g=null,dim=1,up=0;
 function h(n){return k.contains(n)}
 if(h('covered')||h('dim'))dim=.52;if(h('shade'))dim=.50;if(h('under'))dim=.84;
 if(h('can')||h('ok')||h('playable')||h('glow'))g=[GOLD,.55,4,.55];if((h('tap')||h('act'))&&!e.closest('.pmem'))g=[GOLD,.6,5,.7];if(h('held')||h('sel')||h('gold')||h('win')||h('got'))g=[GOLD,1,8,1];if(h('hint'))g=[[1,.90,.55],1.15,11,1.1];
 if(h('sel')||h('held'))up=9;if(h('win'))up=6;if(!up&&o.fam==='kit'&&e.closest('.phand'))up=5.5;if(h('drag'))up=26;
 var p=e.closest('.off,.fold,.out');if(p)dim*=.45;c.g=g;c.dim=dim;c.up=up;c.drag=h('drag')}
var place={};
function scan(){scanD=false;var root=o.root(),els=[],i,L=[],g=new Map(),ng=0;if(!root)return;
 els=[].slice.call(root.querySelectorAll('.card,.pc,.cd'));var mine=new Map(),old=seen,nk={},used={},t=now(),first=!shown,off=calm()||(o.noDeal&&o.noDeal());
 for(i=0;i<els.length;i++){var e=els[i];if(e.classList.contains('empty')||e.style.opacity==='.12'||e.style.opacity==='0.12')continue;var ow=e.offsetWidth,oh=e.offsetHeight;if(!ow||!oh)continue;
  if(e.closest('#pscpop,#decksheet'))continue;var pa=e.parentNode,k=e.getAttribute('data-k')||'',fb=faceOf(e),c=old.get(e);
  if(!c&&k&&keyd[k]&&!used[k])c=keyd[k];
  if(k){used[k]=1}
  var fresh=!c;if(!c)c={x:0,y:0,z:0,lx:null,tx:0,ty:0,fp:fb.b?0:1,ft:null,seed:hash(++ng+els.length*3+(t|0)%977),born:t,of:null};
  c.e=e;c.ow=ow;c.oh=oh;c.rot=rotOf(e);c.zi=+(e.style.zIndex||0)||0;if(o.fam==='kit'&&e.matches('.pfan .cd:hover'))c.zi=3;c.pack=e.classList.contains('pack')?+(e.getAttribute('data-n')||12):0;
  if(!g.has(pa))g.set(pa,g.size);c.gi=g.get(pa);c.i=i;cls(c,e);
  if(fresh&&o.fam==='pk'){var r=rc(e),m=match(old,mine,e,r);if(m){c=adopt(m,c)}else if(!first&&!off&&!e.closest('.slotc')){var w=o.shoe();c.of={x:w.x-(r.left+r.width/2),y:w.y-(r.top+r.height/2),t:t+(used.n=(used.n||0)+1)*95-95,d:430,r:.9};c.fp=0;if(!fb.b)c.late=c.of.t+230}}
  if(fresh&&o.fam==='kit'&&!first&&!off&&!fb.b&&e.hasAttribute('data-turn')&&e.getAttribute('data-from')){c.fp=0;c.late=t+(+(e.getAttribute('data-dl')||0))*90+40}
  /* which way up */
  if(fb.f)c.f=fb.f;else if(!fb.b)c.f=null;var side=fb.b?0:1;if(c.side!==side){if(c.side!=null||c.late){if(off)c.fp=side;else c.ft={a:c.fp,b:side,t:c.late||t,d:c.late?330:400};c.late=0}else c.fp=side;c.side=side}
  if(off){c.ft=null;c.of=null;c.fp=side}
  mine.set(c.e,c);if(k)nk[k]=c;L.push(c)}
 L.sort(function(a,b){return a.gi-b.gi||a.zi-b.zi||a.i-b.i});seen=mine;keyd=nk;list=L;
 scanChips(root,t,first);X.items=[];print(root);place=L;
 var F=[];chips.concat(X.items.slice(0,2),X.items.slice(-1)).forEach(function(q){if(q&&q.e&&q.e.isConnected){var r=rc(q.e);F.push({e:q.e,x:r.left,y:r.top})}});X.fix=F;
 var tw=need();if(tw!==TW){TW=tw;T.fresh();scanD=false}
 list.forEach(function(c){if(c.f)pic(c.f)});pic('back')}
function match(old,mine,e,r){var x=r.left+r.width/2,y=r.top+r.height/2,b=null,bd=70;old.forEach(function(c){if(c.e.isConnected||c.took===gen+':'+frameN)return;var d=Math.abs(c.x-x)+Math.abs(c.y-y);if(d<bd&&Math.abs(c.ow-e.offsetWidth)<e.offsetWidth*.6){bd=d;b=c}});if(b)b.took=gen+':'+frameN;return b}
function adopt(m,c){['fp','z','tx','ty','seed','f','side','ft','of','lx','ly','x','y'].forEach(function(k){c[k]=m[k]});return c}
/* money: the chips you tap, the bets and the pot */
function amount(s){var m=/\$?\s*([\d,]+(?:\.\d+)?)\s*(K)?/i.exec(s||'');return m?parseFloat(m[1].replace(/,/g,''))*(m[2]?1000:1):0}
function stackOf(v,max){var out=[],k,DD=[1000,500,100,25,5,1];for(k=0;k<DD.length&&out.length<max;k++){while(v>=DD[k]&&out.length<max){out.push(DD[k]);v-=DD[k]}}return out}
function scanChips(root,t,first){var was={},L=[];chips.forEach(function(c){was[c.k]=c});
 function add(k,x,y,R,vals,q){q=q||{};var c=was[k]||{k:k,born:first||calm()?-1e6:t,z:0};c.x=x;c.y=y;c.R=R;c.n=vals;c.up=q.up||0;c.g=q.g||null;c.dim=q.dim||1;c.e=q.e;c.d=q.d;L.push(c);return c}
 [].forEach.call(root.querySelectorAll('.pchip'),function(e,i){var r=rc(e),m=/\bv(\d+)/.exec(e.className),v=m?+m[1]:10,bet=e.closest('em');if(!r.width)return;var d=DEN.indexOf(v)>=0?[v]:stackOf(v,5);if(!d.length)d=[5];if(bet){add('b'+i+':'+v,r.left+r.width/2,r.top+r.height/2,r.width*.48,d.concat(d.length<2?[d[0]]:[]).reverse(),{e:e})}else add('c'+v,r.left+r.width/2,r.top+r.height/2,r.width*.49,[v,v,v,v],{e:e,up:0,g:e.classList.contains('on')?[GOLD,1]:null})});
 [].forEach.call(root.querySelectorAll('.chips2 .ch'),function(e){var r=rc(e),v=+(e.getAttribute('data-v')||0);if(!r.width||DEN.indexOf(v)<0)return;add('c'+v,r.left+r.width/2,r.top+r.height/2,r.width*.49,[v,v,v,v,v],{e:e,dim:e.disabled?.4:1})});
 if(o.fam==='pk'){var big=innerWidth>=900,R=big?17:10;
  [].forEach.call(root.querySelectorAll('.seat'),function(s,i){var b=s.querySelector('.bt'),v=amount(b&&b.textContent);if(!v||!/bet/i.test(b.textContent))return;var r=rc(b);var q=stackOf(v,7).reverse();add('s'+i+':'+v,r.right+R+4,r.top+r.height/2+2,R,q,{e:b,d:'in'})});
  var pt=D.getElementById('potl');if(pt){var v=amount(pt.textContent),r=rc(pt);if(v&&r.width){var q=stackOf(v,16),n=Math.max(1,Math.min(4,Math.ceil(q.length/4)+(v>=60?1:0))),k,pr=big?20:12;for(k=0;k<n;k++){var part=q.filter(function(_,j){return j%n===k});if(!part.length)continue;var sd=k%2?1:-1,ro=k>>1;add('p'+k+':'+part.join(),(sd<0?r.left-pr-7:r.right+pr+7)+sd*ro*pr*2.06,r.top+r.height/2-(ro?pr*.45:0),pr,part.reverse(),{e:pt,d:'in'})}}}
  var me=D.querySelector('#me .nm'),mv=me&&/bet/i.test(me.textContent)?amount(me.textContent.split(/bet/i)[1]):0;if(mv){var mr=rc(me);add('me:'+mv,mr.right+R+8,mr.top+mr.height/2-2,R,stackOf(mv,8).reverse(),{e:me,d:'in'})}
  [].forEach.call(root.querySelectorAll('.hand .hb'),function(e,i){var v=amount(e.textContent),r=rc(e);if(v&&r.width)add('h'+i+':'+v,r.left-(big?26:18),r.top+r.height/2,big?22:14,stackOf(v,8).reverse(),{e:e,d:'in'})});
  [].forEach.call(root.querySelectorAll('.dl'),function(e){var r=rc(e);if(r.width)add('D',r.left+r.width/2,r.top+r.height/2,Math.max(10,r.width*.72),['D'],{e:e})})}
 L.sort(function(a,b){return a.y-b.y});chips=L}
/* =============================== printing on the cloth =============================== */
function rr(q,x,y,w,h,r){q.beginPath();if(q.roundRect)q.roundRect(x,y,w,h,r);else q.rect(x,y,w,h)}
function print(root){var k,s='',items=[];
 function put(e,t){var r=rc(e);if(!r.width)return;items.push([t,r.left,r.top,r.width,r.height,e]);X.items.push({e:e});s+=t+(r.left|0)+','+(r.top|0)+','+(r.width|0)+','+(r.height|0)+(e.textContent||'').slice(0,6)+(e.className||'')+';'}
 [].forEach.call(root.querySelectorAll('.slot'),function(e){put(e,'slot')});[].forEach.call(root.querySelectorAll('.pile'),function(e){put(e,'pile')});
 [].forEach.call(root.querySelectorAll('.cd.empty'),function(e){put(e,'empty')});[].forEach.call(root.querySelectorAll('#comm .pc'),function(e){if(/^0?\.12$/.test(e.style.opacity))put(e,'comm')});
 [].forEach.call(root.querySelectorAll('.pspot'),function(e){put(e,'spot')});[].forEach.call(root.querySelectorAll('.pbac'),function(e){put(e,'area')});[].forEach.call(root.querySelectorAll('.pclk>i'),function(e){put(e,'ring')});
 s+=o.words?JSON.stringify(o.words()):'';s+=[box.x,box.y,box.w,box.h,Q].join();if(s===printSig&&X.print)return;printSig=s;tableD=true;
 var c=X.pc||(X.pc=D.createElement('canvas')),k2=Math.min(Q,2,3000/box.w);c.width=Math.max(2,Math.round(box.w*k2));c.height=Math.max(2,Math.round(box.h*k2));var q=c.getContext('2d');q.setTransform(k2,0,0,k2,-box.x*k2,-box.y*k2);
 var ink='rgba(255,226,158,',tb=tabRect();
 if(o.pattern)o.pattern(q,tb);
 items.forEach(function(m){var t=m[0],x=m[1],y=m[2],w=m[3],h=m[4],e=m[5],r=w*.07;q.lineJoin='round';
  if(t==='slot'||t==='pile'||t==='comm'||t==='empty'){var tiny=w<44,key=e.classList.contains('key'),fnd=e.classList.contains('f'),tx=(e.textContent||'').trim();
   q.fillStyle='rgba(0,0,0,.10)';rr(q,x,y,w,h,r);q.fill();q.strokeStyle=ink+(key?.85:fnd?.52:tiny?.24:.36)+')';q.lineWidth=tiny?.9:Math.max(1.1,w*.013);rr(q,x+1,y+1,w-2,h-2,r);q.stroke();
   if(!tiny){q.lineWidth=.8;q.strokeStyle=ink+'.24)';rr(q,x+w*.055,y+w*.055,w*.89,h-w*.11,r*.7);q.stroke()}
   var si='♠♥♦♣'.indexOf(tx.slice(-1));if(t==='slot'&&tx||tiny&&tx){q.fillStyle=ink+(key?.9:tiny?.38:.30)+')';if(si>=0&&tx.length===1&&o.path&&o.path('SHDC'.charAt(si))){q.save();q.translate(x+w/2,y+h/2);var z=w*.44/1000;q.scale(z,z);q.fill(new Path2D(o.path('SHDC'.charAt(si))));q.restore()}
    else if(!/[\u{1F000}-\u{1FFFF}♛♔👑]/u.test(tx)){q.font='700 '+(tiny?Math.max(9,w*.40):w*.46)+'px "PS Domine",Georgia,serif';q.textAlign='center';q.textBaseline='middle';q.fillText(tx,x+w/2,y+h/2+w*.02)}
    else{q.save();q.translate(x+w/2,y+h/2);q.scale(w/100,w/100);q.beginPath();q.moveTo(-20,14);q.lineTo(-26,-14);q.lineTo(-12,-1);q.lineTo(0,-20);q.lineTo(12,-1);q.lineTo(26,-14);q.lineTo(20,14);q.closePath();q.fill();q.fillRect(-20,18,40,5);q.restore()}}}
  else if(t==='spot'||t==='area'){var on=e.classList.contains('on'),R=t==='spot'?Math.min(h/2,18):20;q.strokeStyle=ink+(on?.95:.5)+')';q.lineWidth=on?2.6:1.6;if(on){q.fillStyle=ink+'.03)';rr(q,x,y,w,h,R);q.fill()}rr(q,x+1.5,y+1.5,w-3,h-3,R);q.stroke();q.lineWidth=.8;q.strokeStyle=ink+(on?.5:.24)+')';rr(q,x+6,y+6,w-12,h-12,R-4);q.stroke()}
  else if(t==='ring'){q.strokeStyle=ink+'.30)';q.lineWidth=1.6;q.beginPath();q.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,7);q.stroke();q.lineWidth=.8;q.beginPath();q.ellipse(x+w/2,y+h/2,w/2-6,h/2-6,0,0,7);q.stroke()}});
 if(!X.print)X.print=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,X.print);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
/* =============================== size, camera =============================== */
function tabRect(){var r=X.tr||{x:0,y:0,w:1,h:1};return r}
function fit(){var e=o.table();if(!e||!cv)return false;var r=rc(e),cs=getComputedStyle(e),bw=parseFloat(cs.borderTopWidth)||0,rad=parseFloat(cs.borderTopLeftRadius)||0;if(!r.width||!r.height)return false;
 var hb=D.getElementById('homebar'),x=0,w=innerWidth,y=Math.min(r.top,Math.max(0,hb?Math.floor(rc(hb).bottom):0)),h=innerHeight-y;
 var dpr=W.devicePixelRatio||1,phone=coarse&&Math.min(screen.width,screen.height)<820,bud=(phone?5.4e6:9.2e6)*level,s=Math.min(Math.max(dpr,phone?dpr:2),Math.sqrt(bud/(w*h)),4096/Math.max(w,h)*1.0);if(W.__t3q)s=W.__t3q;s=Math.max(.45,s);
 var cw=Math.round(w*s),ch=Math.round(h*s),chg=cv.width!==cw||cv.height!==ch;
 if(box.x!==x||box.y!==y||box.w!==w||box.h!==h||chg){box={x:x,y:y,w:w,h:h};Q=cw/w;cv.style.left=x+'px';cv.style.top=y+'px';cv.style.width=w+'px';cv.style.height=h+'px';if(chg){cv.width=cw;cv.height=ch}tableD=true;scanD=true;
  if(X.fb){gl.deleteFramebuffer(X.fb);gl.deleteTexture(X.ft)}X.ft=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,X.ft);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,cw,ch,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);X.fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,X.fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,X.ft,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
 var tr={x:r.left+bw,y:r.top+bw,w:r.width-2*bw,h:r.height-2*bw,b:bw,rad:Math.max(0,rad-bw)};if(!X.tr||X.tr.x!==tr.x||X.tr.y!==tr.y||X.tr.w!==tr.w||X.tr.h!==tr.h||X.tr.b!==tr.b){X.tr=tr;tableD=true;scanD=true}
 var S0=Math.max(tr.w*.72,tr.h*1.05,460);X.S=S0;cam[2]=1.55*S0;lamp=[tr.x+tr.w*.30,tr.y-tr.h*.34,1.16*S0];return true}
function camAt(){var t=X.tr;cam[0]=t.x+t.w*(.5+sway[0]*.16);cam[1]=t.y+t.h*(1.62+sway[1]*.22)}
/* =============================== drawing =============================== */
var cur=null;function use(p){if(cur!==p){gl.useProgram(p.p);cur=p;var u=p.u;if(u.uBox)gl.uniform4f(u.uBox,box.x,box.y,box.w,box.h);if(u.uCam)gl.uniform3fv(u.uCam,cam);if(u.uLamp)gl.uniform3fv(u.uLamp,lamp);var t=X.tr;if(u.uTab)gl.uniform4f(u.uTab,t.x,t.y,t.w,t.h)}return p.u}
function bindT(i,t,loc){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);if(loc)gl.uniform1i(loc,i)}
function mesh(m){gl.bindVertexArray(m.v);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0)}
function table(){tableD=false;var s=sway;sway=[0,0];camAt();cur=null;gl.bindFramebuffer(gl.FRAMEBUFFER,X.fb);gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.BLEND);var u=use(P.table),L=o.look(),t=X.tr;
 gl.uniform3fv(u.uC1,lin(L.cloth));gl.uniform3fv(u.uRoom,lin(L.rail));var rw=t.b?t.b+9:0;gl.uniform4f(u.uRail,rw,t.rad+2,rw*(L.wood?.52:.62),L.wood?0:1);gl.uniform1f(u.uSeed,L.seed||.13);bindT(0,X.felt,u.uFelt);bindT(1,X.wood,u.uWood);bindT(2,X.leather,u.uLeather);bindT(3,X.print||X.none,u.uPrint);mesh(B.quad);gl.bindFramebuffer(gl.FRAMEBUFFER,null);sway=s;cur=null}
function shadow(x,y,hw,hh,rad,cs,sn,z,base,fade,tall){ /* z: height of the underside above what is below it */
 var u=use(P.shad),k=1/(lamp[2]-z),wx=(x-lamp[0])*k*z,wy=(y-lamp[1])*k*z,lx=wx*cs+wy*sn,ly=-wx*sn+wy*cs,bl=1.3+z*.34,ab=2.2+z*.62,pad=Math.abs(lx)+Math.abs(ly)+bl*2+ab*2+3;
 gl.uniform4f(u.uS,x,y,cs,sn);gl.uniform2f(u.uHalf,hw,hh);gl.uniform1f(u.uPad,pad);gl.uniform1f(u.uZ,base||0);gl.uniform1f(u.uR,Math.min(rad+z*.1,hw,hh));gl.uniform4f(u.uK,lx,ly,bl,.66/(1+z*.012));gl.uniform4f(u.uAO,lx*.25,ly*.25+.6,ab+2.4,.44/(1+z*.05));gl.uniform1f(u.uFade,fade==null?1:fade);mesh(B.quad)}
function glow(x,y,hw,hh,rad,cs,sn,g,a){var u=use(P.glow);gl.blendFunc(gl.ONE,gl.ONE);gl.uniform4f(u.uS,x,y,cs,sn);gl.uniform2f(u.uHalf,hw,hh);gl.uniform1f(u.uPad,g[2]*4);gl.uniform1f(u.uZ,0);gl.uniform1f(u.uR,rad);gl.uniform4f(u.uK,0,0,g[2],g[2]*3.8);gl.uniform4f(u.uAO,g[0][0],g[0][1]*.92,g[0][2]*.7,0);gl.uniform1f(u.uFade,g[1]*.34*a);mesh(B.quad);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
var TH=.0052;
function drawCard(c,t){var w=c.w,h=w*1.4,rad=w*.058,cs=Math.cos(c.r),sn=Math.sin(c.r),n=Math.max(1,c.n||1),th=Math.max(.35,w*TH),top=n*th,z=c.z,x=c.x,y=c.y;
 var F=(1-c.fp)*Math.PI,cf=Math.cos(F),sf=Math.sin(F);if(z>.4){var q=1-z/cam[2];x=cam[0]+(x-cam[0])*q;y=cam[1]+(y-cam[1])*q}
 var hw=w/2*Math.max(.05,Math.abs(cf)),lift=z+Math.abs(sf)*w*.30;
 if(z<.4&&n>2){/* a pile throws its shadow from its full height */shadow(x,y,w/2,h/2,rad,cs,sn,Math.min(top*.9,22),0,1)}
 shadow(x,y,hw,h/2,rad,cs,sn,lift+Math.max(th*.6,w*.019),0,1);
 if(c.g)glow(x,y,hw,h/2,rad,cs,sn,c.g,c.g[3]>1?.86+.14*Math.sin(t*.006):1);
 var zc=z+(n>1?top:th)+Math.abs(sf)*w*.5,u;
 if(n>1||z>1&&Math.abs(cf)>.9){u=use(P.wall);gl.uniform4f(u.uC,x,y,z,0);gl.uniform4f(u.uR,cs,sn,0,0);gl.uniform2f(u.uS,w,h);gl.uniform1f(u.uRad,rad);gl.uniform1f(u.uTop,n>1?top:th);gl.uniform1f(u.uTh,th);gl.uniform1f(u.uDim,c.dim);mesh(B.wall)}
 u=use(P.card);gl.uniform3f(u.uC,x,y,zc);gl.uniform2f(u.uS,w,h);gl.uniform4f(u.uR,cs,sn,cf,sf);var bow=.004+.006*(c.seed||0);gl.uniform4f(u.uM,c.tx,c.ty,bow+Math.abs(sf)*.05,-(.002+Math.min(.03,(Math.abs(c.tx)+Math.abs(c.ty))*.08)));
 gl.uniform1f(u.uRad,rad);gl.uniform1f(u.uSeed,c.seed||0);gl.uniform4f(u.uFx,c.dim,c.hv||0,0,0);var g=c.g;gl.uniform4f(u.uGlow,g?g[0][0]:0,g?g[0][1]:0,g?g[0][2]:0,g?g[3]*.9:0);
 bindT(0,c.f?pic(c.f):X.white,u.uFace);bindT(1,pic('back'),u.uBack);mesh(B.grid)}
function drawChips(c,t){var a=clamp((t-c.born)/420,0,1),R=c.R,T1=X.chipT*R,k,fall=(1-smooth(a))*46,m=c.n.length;c.live=a<1;if(a<=0&&c.born>0&&t<c.born)return;
 shadow(c.x,c.y,R*.985,R*.985,R,1,0,fall+Math.min(m*T1*.6,14),0,.4+.6*a);if(m>1)shadow(c.x,c.y,R*.985,R*.985,R,1,0,fall+1,0,.8*a);if(c.g)glow(c.x,c.y,R,R,R,1,0,[c.g[0],1,9],1);
 var u=use(P.chip);bindT(0,X.inlay,u.uInlay);bindT(1,X.leather,u.uLeather);gl.uniform1f(u.uTk,X.chipT);gl.uniform1f(u.uDim,c.dim);
 for(k=0;k<m;k++){var v=c.n[k],q=CC[v]||CC[5],i=DEN.indexOf(v),j=hash(k*7+R*3+c.x*.01),f=fall*(1+k*.25)*(a<1?1:0),x=c.x+(j-.5)*R*.07*(k?1:0),y=c.y+(hash(k*13+5)-.5)*R*.07*(k?1:0);gl.uniform4f(u.uC,x,y,k*T1+f,R);gl.uniform3f(u.uK,(v==='D'||k===m-1?0:j*6.28)+(k===m-1&&v!=='D'?(j-.5)*.5:0),v==='D'?1:8,q[2]?.0:0);var A=lin(q[0]),E=lin(q[1]);gl.uniform3fv(u.uA,A);gl.uniform3fv(u.uE,v==='D'?A:E);gl.uniform4f(u.uLab,(i%3)/3,(i/3|0)/3,1/3,1/3);gl.uniform4f(u.uGlow,1,.72,.26,c.g?.8:0);mesh(B.chip)}}
/* =============================== every frame =============================== */
function pose(c,t,dt){var e=c.e,r=rc(e),turned=0;if(!r.width&&!r.height){c.gone=1;return 0}c.gone=0;
 /* the deal turns cards as it moves them, so read the turn every frame, not only when the table changes */
 var ro=rotOf(e);var fly=null;if(e.style.transitionDuration&&e.offsetParent){/* dealt cards fly straight to their place and tilt only while they travel: a card already in its place, like the stock, lies straight */var to=/translate\((-?[\d.]+)px, ?(-?[\d.]+)px/.exec(e.style.transform),cs=to&&getComputedStyle(e),mt=cs&&cs.transform.match(/-?[\d.]+(?:e-?\d+)?/g);if(mt&&mt.length===6){ro=clamp(Math.atan2(Math.sin(ro),Math.cos(ro)),-.32,.32)*Math.min(1,Math.hypot(mt[4]-to[1],mt[5]-to[2])/(c.ow*1.2));var pr=rc(e.offsetParent),sc=parseFloat(cs.scale);fly=[pr.left+e.offsetParent.clientLeft+e.offsetLeft+c.ow/2+ +mt[4],pr.top+e.offsetParent.clientTop+e.offsetTop+c.oh/2+ +mt[5],sc===sc?sc:1]}}if(Math.abs(ro-c.rot)>.0004){c.rot=ro;turned=1}var ca=Math.abs(Math.cos(c.rot)),sa=Math.abs(Math.sin(c.rot)),x=r.left+r.width/2,y=r.top+r.height/2,s=clamp((c.rot?(r.width+r.height)/((c.ow+c.oh)*(ca+sa)):r.height/c.oh),.05,3),mv=turned,air=0;if(fly){x=fly[0];y=fly[1];s=clamp(fly[2],.05,3)}
 c.r=c.rot+(c.pack||c.drag?0:(c.seed-.5)*.016);c.w=c.ow*s;
 if(c.of){var k=clamp((t-c.of.t)/c.of.d,0,1),q=1-Math.pow(1-k,3);x+=c.of.x*(1-q);y+=c.of.y*(1-q);c.r=c.rot+c.of.r*(1-q);air=Math.sin(k*Math.PI)*22+(k<=0?0:0);c.hide=t<c.of.t;if(k>=1)c.of=null;mv=1}else c.hide=false;
 /* a card still waiting for its turn in the deal is not on the table yet */
 if(e.style.transitionDuration){if(+getComputedStyle(e).opacity<.04)c.hide=true;if(c.hide!==c.wh){c.wh=c.hide;mv=1}}else c.wh=false;
 if(c.ft){var f=clamp((t-c.ft.t)/c.ft.d,0,1);c.fp=c.ft.a+(c.ft.b-c.ft.a)*smooth(f);air=Math.max(air,Math.sin(f*Math.PI)*c.w*.16);if(f>=1){c.fp=c.ft.b;c.ft=null}mv=1}
 var vx=0,vy=0;if(c.lx!=null&&dt>0){vx=(x-c.lx)/dt;vy=(y-c.ly)/dt}if(Math.abs(x-(c.lx==null?x:c.lx))+Math.abs(y-(c.ly==null?y:c.ly))>.05)mv=1;c.lx=c.x=x;c.ly=c.y=y;
 var sp=Math.min(1,Math.hypot(vx,vy)/900),goal=c.up+air+(c.of?0:sp*16)+(c.hv?4:0),ez=1-Math.exp(-dt*(goal>c.z?16:11)),et=1-Math.exp(-dt*12),still=calm();
 if(still){c.z=c.up?4:0;c.tx=c.ty=0}else{c.z+=(goal-c.z)*ez;if(Math.abs(goal-c.z)<.12)c.z=goal;else mv=1;var gx=clamp(-vx*.00016,-.20,.20)*(c.up||sp>.05?1:0),gy=clamp(-vy*.00016,-.20,.20)*(c.up||sp>.05?1:0);c.tx+=(gx-c.tx)*et;c.ty+=(gy-c.ty)*et;if(Math.abs(c.tx)+Math.abs(c.ty)<.002&&!gx&&!gy)c.tx=c.ty=0;else mv=1}
 return mv}
function frame(){raf=0;if(!T.on||!gl)return;var t=now(),dt=last?Math.min(.09,(t-last)/1000):.016,idt=last?t-last:16;last=t;frameN++;
 try{if(gl.isContextLost())return;if(!fit()){if(t<until)raf=requestAnimationFrame(frame);return}
 if(!scanD&&moved())scanD=true;if(scanD)scan();var mv=0,i,c;for(i=0;i<list.length;i++)mv+=pose(list[i],t,dt);
 var k=calm()?1:1-Math.exp(-dt*5),dx=swayT[0]-sway[0],dy=swayT[1]-sway[1];if(Math.abs(dx)+Math.abs(dy)>.002){sway[0]+=dx*k;sway[1]+=dy*k;mv++}
 if(fountain)mv+=fountain.step(t,dt)?1:0;
 for(i=0;i<chips.length;i++)if(t-chips[i].born<480)mv++;var pulse=list.some(function(c){return c.g&&c.g[3]>1});
 if(mv||pend||tableD)until=Math.max(until,t+260);if(!X.at||t-X.at>300){X.at=t;var an=D.getAnimations?D.getAnimations():[];for(i=0;i<an.length;i++){var ef=an[i].effect;if(an[i].playState==='running'&&ef&&ef.getTiming&&ef.getTiming().iterations!==Infinity&&ef.target&&ef.target.closest&&ef.target.closest('.card,.pc,.cd,.pchip,.ch')){until=Math.max(until,t+400);break}}}
 if(!pend||t-X.t0>2600)reveal();
 if(shown&&(mv||tableD||X.dirty||pulse||pend||frameN<4)){X.dirty=false;draw(t)}
 /* a slow machine: fewer pixels, never the flat table */
 if(mv&&shown&&idt<400&&t-X.t0>3500){slow=slow*.93+idt*.07;if(slow>34&&level>.13&&!W.__t3q){level*=.62;slow=16;keep();fit()}}
 }catch(e){console.error('3d table',e);if(++err>4)T.stop('error');else setTimeout(function(){if(T.on&&vis())revive()},250);return}
 if(t<until||fountain)raf=requestAnimationFrame(frame);else{last=0}}
function moved(){var i,r,c,A=X.fix||[];for(i=0;i<A.length;i++){r=rc(A[i].e);if(Math.abs(r.left-A[i].x)+Math.abs(r.top-A[i].y)>.6)return true}return false}
function keep(){try{sessionStorage.setItem('t3.level',level)}catch(e){}}
function reveal(){if(shown)return;shown=true;X.dirty=true;cv.style.opacity=1;H.classList.add('t3-in')}
function draw(t){if(tableD)table();camAt();cur=null;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.BLEND);var u=use(P.blit);bindT(0,X.ft,u.uT);mesh(B.quad);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 var L=[],A=[],at={},i,c,k;
 for(i=0;i<list.length;i++){c=list[i];if(c.gone||c.hide)continue;c.n=c.pack?Math.min(52,c.pack):1;
  /* cards lying (or sliding) exactly on top of each other are one block with one shadow */
  var G=c.z<7&&!c.ft&&!c.of&&!c.drag?L:A;if(!c.pack&&!c.ft&&!c.of&&!c.drag&&!c.hv){k=(G===L?'':'a')+Math.round(c.x)+','+Math.round(c.y)+','+Math.round(c.z)+','+Math.round(c.rot*60);if(at[k]!=null&&G[at[k]]){c.n=G[at[k]].n+1;G[at[k]]=null}at[k]=G.length}G.push(c)}
 A=A.filter(Boolean);
 for(i=0;i<L.length;i++)if(L[i])drawCard(L[i],t);for(i=0;i<chips.length;i++)drawChips(chips[i],t);
 A.sort(function(a,b){return(a.drag?1:0)-(b.drag?1:0)||(a.drag?a.zi-b.zi:0)||(Math.abs(a.z-b.z)>5?a.z-b.z:0)||a.gi-b.gi||a.zi-b.zi||a.i-b.i});for(i=0;i<A.length;i++)drawCard(A[i],t);if(fountain)fountain.draw(t);gl.bindVertexArray(null)}
/* =============================== winning: the deck comes tumbling off the piles =============================== */
var fountain=null;
T.win=function(from,faces,done){if(!T.on||fountain||!from.length)return false;var w=from[0].width,C=[],n=0,t0=now(),g=2300,F=X.tr.y+X.tr.h,every=95;
 faces.forEach(function(k){pic(k)});var hold=true;
 fountain={step:function(t,dt){if(hold){if(pend&&t-t0<1200)return true;hold=false;t0=t}while(n<faces.length&&t-t0>n*every){var q=from[n%from.length],d=hash(n*3.3)<.5?-1:1;C.push({x:q.left+q.width/2,y:q.top+q.height/2,z:6,w:w,r:0,vx:d*(120+hash(n*1.7)*340),vy:-hash(n*2.9)*430,vr:d*(.4+hash(n*5.1)*2.2),vf:(hash(n*7.7)-.5)*3.2,fp:1,ph:0,tx:0,ty:0,seed:hash(n),f:faces[n],dim:1,g:null,n:1});n++}
   for(var k=0;k<2;k++)C=C.filter(function(p){var e=dt/2;p.vy+=g*e;p.x+=p.vx*e;p.y+=p.vy*e;p.r+=p.vr*e;p.ph+=p.vf*e;p.fp=1+p.ph/Math.PI;p.z=Math.max(4,Math.min(70,p.z+e*60));if(p.y+p.w*.7>F){p.y=F-p.w*.7;p.vy*=-.78;p.vr*=-.7;p.vf*=.8}return p.x>box.x-p.w&&p.x<box.x+box.w+p.w});
   if(!C.length&&n>=faces.length||t-t0>14000){fountain=null;X.dirty=true;done&&done();return true}return true},draw:function(t){C.forEach(function(p){drawCard(p,t)})},stop:function(){fountain=null;X.dirty=true;done&&done();T.wake()}};
 T.wake();return true};
T.endWin=function(){fountain&&fountain.stop()};
/* =============================== life =============================== */
T.wake=function(ms){until=Math.max(until,now()+(ms||900));if(T.on&&!raf&&gl)raf=requestAnimationFrame(frame)};
T.rescan=function(){scanD=true;X.dirty=true;T.wake()};
T.restyle=function(){tableD=true;printSig='';if(tex.back)tex.back={t:null,o:tex.back.t===X.white?null:tex.back.t||tex.back.o,stale:1};scanD=true;X.dirty=true;T.wake()};
function boot(){cv=D.createElement('canvas');cv.id='t3cv';cv.setAttribute('aria-hidden','true');var g=o.host();if(!g)return false;g.insertBefore(cv,g.firstChild);
 gl=cv.getContext('webgl2',{alpha:false,antialias:true,depth:false,stencil:false,powerPreference:'high-performance',desynchronized:false});if(!gl){cv.remove();cv=null;return false}
 gen++;tex={};cur=null;tableD=true;scanD=true;printSig='';box={x:0,y:0,w:0,h:0};shown=false;last=0;frameN=0;P={};B={};X={t0:now()};seen=new Map();keyd={};list=[];chips=[];
 X.an=gl.getExtension('EXT_texture_filter_anisotropic');if(X.an)X.anm=Math.min(8,gl.getParameter(X.an.MAX_TEXTURE_MAX_ANISOTROPY_EXT));
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();if(cv===e.target&&!dead)setTimeout(function(){if(!dead&&T.on&&vis())revive()},400)});
 build();photo('felt','real/3-felt.webp');photo('wood','real/3-wood.webp');photo('leather','real/3-leather.webp');inlay();letters();return true}
function vis(){try{var f=W.frameElement;return !f||f.style.display!=='none'}catch(e){return true}}
function drop(){if(!gl)return;gen++;var x=gl.getExtension('WEBGL_lose_context');dead=true;try{x&&x.loseContext()}catch(e){}gl=null;cv&&cv.remove();cv=null;if(raf)cancelAnimationFrame(raf);raf=0;dead=false}
/* a surface can be refused for a moment after the graphics chip was reset: keep asking, the flat table is only for browsers without WebGL2 */
var asks=0;function revive(){drop();try{if(!boot())throw Error('no surface')}catch(e){try{console.warn('3D table: '+e.message)}catch(x){}cv&&cv.remove();gl=null;if(++asks>9){T.stop('no webgl');return}setTimeout(function(){if(T.on&&!gl&&vis())revive()},500+400*asks);return}asks=0;T.wake(1500)}
T.start=function(opt){o=opt;if(T.on)return true;try{level=+(sessionStorage.getItem('t3.level')||1)||1}catch(e){}
 try{if(!boot())return false}catch(e){console.error('3d table',e);cv&&cv.remove();gl=null;return false}
 T.on=true;H.classList.add('t3');var game=o.host();
 T.mo=new MutationObserver(function(L){var hard=false,i;for(i=0;i<L.length;i++){var m=L[i];if(m.target===cv)continue;if(m.type==='childList'||m.attributeName!=='style'||m.target.id==='table'||m.target.id==='felt')hard=true;else{var c=m.target===o.root()?null:seen.get(m.target);if(c){var z=+(m.target.style.zIndex||0)||0;if(z!==c.zi)hard=true}else hard=true}}if(hard)scanD=true;X.dirty=true;T.wake()});if(W.ResizeObserver){T.ro=new ResizeObserver(function(){scanD=true;T.wake(700)});T.ro.observe(o.root())}T.mo.observe(o.root(),{subtree:true,childList:true,attributes:true,attributeFilter:['class','style','data-f'],characterData:true});
 T.ev=[[W,'resize',function(){scanD=true;T.wake(1200)}],[W,'pointermove',function(e){if(e.pointerType!=='touch'&&!calm()){swayT[0]=clamp(e.clientX/innerWidth*2-1,-1,1);swayT[1]=clamp(e.clientY/innerHeight*2-1,-1,1);T.wake(300);hover(e)}}],[W,'pointerdown',function(){T.wake(600)}],[W,'pointerup',function(){T.wake(900)}],[W,'deviceorientation',function(e){if(calm()||e.gamma==null)return;if(!T.g0)T.g0=[e.gamma,e.beta];T.g0[0]+=(e.gamma-T.g0[0])*.02;T.g0[1]+=(e.beta-T.g0[1])*.02;var a=clamp((e.gamma-T.g0[0])/16,-1,1),b=clamp((e.beta-T.g0[1])/16,-1,1);if(Math.abs(a-swayT[0])+Math.abs(b-swayT[1])>.05){swayT=[a,b];T.wake(250)}}],[D,'visibilitychange',function(){if(!D.hidden){X.dirty=true;T.wake()}}]];
 T.ev.forEach(function(v){v[0].addEventListener(v[1],v[2],{passive:true})});
 /* games you leave stay loaded but hidden: hand the graphics memory back until you return */
 try{var f=W.frameElement;if(f&&W.parent.MutationObserver){T.fo=new MutationObserver(function(){if(!T.on)return;if(!vis()){clearTimeout(T.ft);T.ft=setTimeout(function(){if(!vis())drop()},700)}else if(!gl)revive();else{X.dirty=true;T.wake()}});T.fo.observe(f,{attributes:true,attributeFilter:['style','class']})}}catch(e){}
 T.wake(2500);return true};
function hover(e){if(coarse)return;var el=e.target&&e.target.closest&&e.target.closest('.card,.cd,.pc'),c=el&&seen.get(el);if(c&&(c.dim<.7||c.side===0&&!c.g&&!c.e.matches('.tap,.back.tap')||o.fam==='pk'))c=null;if(T.hv!==c){if(T.hv)T.hv.hv=0;if(c)c.hv=1;T.hv=c;X.dirty=true;T.wake()}}
T.stop=function(why){if(!T.on)return;T.on=false;T.why=why;H.classList.remove('t3','t3-in');T.mo&&T.mo.disconnect();T.fo&&T.fo.disconnect();T.ro&&T.ro.disconnect();(T.ev||[]).forEach(function(v){v[0].removeEventListener(v[1],v[2])});drop();o.off&&o.off(why)};
T._=function(){return{list:list,chips:chips,box:box,Q:Q,cam:cam,level:level,pend:pend,tex:Object.keys(tex).length,TW:TW,slow:slow,shown:shown}};
})();
