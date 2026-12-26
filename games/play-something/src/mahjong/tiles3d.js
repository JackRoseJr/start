/* Mahjong Solitaire: real tiles, drawn with WebGL2.
   Every tile is a rounded solid, bone-white over a coloured back, with the design engraved and painted.
   The camera is a shifted lens: the table keeps its place on the page, taller stacks lean towards you.
   Light, soft shadows and the dark in the gaps all come from one height map of the stack, redrawn when a tile moves.
   The faces are in real/mj-faces.webp (src/mahjong/faces.py).  Without WebGL2 the drawn tiles show. */
var T3=(function(){
'use strict';
var gl=null,cv=null,on=false,why='',P={},vao=null,vn=0,ib=null,qv=null,face=null,wood=null,cloth=null,ht=null,hf=null,HW=0,HH=0;
var W=0,H=0,cw=0,ch=0,dpr=1,Q=1,w=50,ox=0,oy=0,D=1200,K=.37,DZ=.66,TH=1.3,mz=0,box=[0,0,1,1],T=[],fx=[],raf=0,last=0,need=0,ey=[0,0],es=[0,0],et=[0,0],t0=performance.now(),rm=false,host=null,ready=0;
var opt={back:'jade',table:'wood',labels:true,dim:true,hc:false},FORCE=null,mn=0,ms=0,slow=0,drew=false,lv=0;
function clamp(v,a,b){return v<a?a:v>b?b:v}
function mix(a,b,t){return a+(b-a)*t}
/* ------------------------------------------------ shaders */
var HD='#version 300 es\nprecision highp float;precision highp int;\n';
var CAM='uniform vec4 uV;uniform vec3 uE;vec4 proj(vec3 p){float k=p.z/(uE.z-p.z);vec2 s=p.xy+(p.xy-uE.xy)*k;return vec4(s.x/uV.x*2.-1.,1.-s.y/uV.y*2.,clamp(1.-p.z/(uE.z*.9)*2.,-1.,1.),1.);}\n';
var LIT='const vec3 L=vec3(-.452,-.498,.740);uniform sampler2D uH;uniform vec4 uB;uniform float uW,uZ,uTx;\n'
+'float hh(vec2 p,float l){vec2 u=(p-uB.xy)/uB.zw;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;return textureLod(uH,u,l).r*uZ;}\n'
+'float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}\n'
+'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}\n'
+'float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return s;}\n'
/* soft shadow: walk the height map towards the lamp, the further the blocker the wider the edge */
+'bool away(vec2 p){vec2 u=(p-uB.xy)/uB.zw;return u.x<-.01||u.y<-.01||u.x>1.01||u.y>1.01;}\n'
+'float shade(vec3 p,vec2 fc){if(away(p.xy))return 1.;float s=1.,far=max(uZ-p.z,0.)/L.z,j=.35+.30*h1(fc);for(int i=0;i<26;i++){float u=(float(i)+j)/26.;float t=uW*.03+far*u*u;float w=t*.17+uW*.045;float d=p.z+L.z*t-hh(p.xy+L.xy*t,clamp(log2(w*uTx*.55),0.,3.5));s=min(s,smoothstep(-1.,1.,d/w));}return s;}\n'
+'float occ(vec3 p,vec3 n){if(away(p.xy))return 1.;float o=0.,c=0.;for(int k=0;k<2;k++){float r=uW*(k==0?.18:.60);for(int i=0;i<8;i++){float a=(float(i)+float(k)*.5)*.7854;vec2 d=vec2(cos(a),sin(a));float g=n.z+max(dot(d,n.xy),-.2);if(g<=0.)continue;float q=clamp((hh(p.xy+n.xy*uW*.05+d*r,log2(max(1.,r*uTx*.35)))-p.z)/r,0.,1.4);o+=q*g;c+=g;}}return 1./(1.+1.9*o/max(c,.01));}\n'
+'vec3 room(vec3 r){float u=r.z*.5+.5;vec3 c=mix(vec3(.05,.035,.025),vec3(.20,.21,.23),smoothstep(-.1,.9,r.z));vec3 k=normalize(vec3(-.50,-.56,.66)),a=normalize(vec3(.75,-.66,0.)),b=cross(k,a);float d=dot(r,k);if(d>0.){vec2 q=vec2(dot(r,a),dot(r,b))/d;vec2 e=smoothstep(vec2(.46,.36),vec2(.38,.28),abs(q))*smoothstep(vec2(.014),vec2(.034),abs(q));c+=vec3(7.6,7.1,6.3)*e.x*e.y;}c+=vec3(1.1,1.35,1.7)*smoothstep(.90,.97,dot(r,normalize(vec3(.82,.10,.45))));return c;}\n'
+'vec3 film(vec3 c){float m=max(c.r,max(c.g,c.b));c=mix(c,vec3(m),clamp((m-2.2)/8.,0.,1.)*.5);c*=1.20;c=(c*(2.35*c+.03))/(c*(2.25*c+.52)+.10);return pow(clamp(c,0.,1.),vec3(1./2.2));}\n';
var VT=HD+CAM+'in vec3 p,n;in vec4 a0,a1,a2;out vec3 vL,vN,vW;flat out vec4 v1,v2;uniform vec3 uS;void main(){float c=cos(a1.x),s=sin(a1.x),cx=cos(a1.y),sx=sin(a1.y),cy=cos(a1.z),sy=sin(a1.z);vec3 q=p*uS*a0.w,m=n;vL=p;'
+'q=vec3(q.x*cy+q.z*sy,q.y,-q.x*sy+q.z*cy);m=vec3(m.x*cy+m.z*sy,m.y,-m.x*sy+m.z*cy);q=vec3(q.x,q.y*cx-q.z*sx,q.y*sx+q.z*cx);m=vec3(m.x,m.y*cx-m.z*sx,m.y*sx+m.z*cx);q.xy=vec2(q.x*c-q.y*s,q.x*s+q.y*c);m.xy=vec2(m.x*c-m.y*s,m.x*s+m.y*c);vW=q+a0.xyz;vN=m;v1=vec4(a1.w,a2.xyz);v2=vec4(a2.w,a0.xyz);gl_Position=proj(vW);}';
var FT=HD+LIT+'in vec3 vL,vN,vW;flat in vec4 v1,v2;out vec4 o;uniform sampler2D uF;uniform vec3 uE,uBk,uBk2,uTb;uniform float uLab,uHc,uTm;\n'
/* v1: face, dim, glow, seed   v2: alpha */
+'void main(){vec3 N=normalize(vN),V=normalize(uE-vW);vec2 f=vL.xy;float top=step(.985,vL.z);float sd=v1.w;\n'
+' vec2 u=(f/vec2(.905,.925))*.5+.5;float cell=v1.x;vec2 org=vec2(mod(cell,7.),floor(cell/7.));vec2 sz=vec2(2016.,3136.);vec2 dx=dFdx(u)*vec2(288.,374.)/sz,dy=dFdy(u)*vec2(288.,374.)/sz;\n'
+' vec4 k=vec4(0.);vec2 g=vec2(0.);if(top>.5&&u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.){vec2 cc=(org+clamp(u,vec2(.004),vec2(.996)))*vec2(288.,374.)/sz;k=textureGrad(uF,cc,dx,dy);vec2 e=max(vec2(1.6)/sz,vec2(length(dx),length(dy))*.9);g=vec2(textureGrad(uF,cc+vec2(e.x,0.),dx,dy).a-textureGrad(uF,cc-vec2(e.x,0.),dx,dy).a,textureGrad(uF,cc+vec2(0.,e.y),dx,dy).a-textureGrad(uF,cc-vec2(0.,e.y),dx,dy).a);}\n'
/* the small number in the corner */
+' float lab=v1.x>=9.&&v1.x<27.?mod(v1.x,9.):-1.;if(uLab>.5&&lab>=0.){vec2 q=(f-vec2(-.905,-.93))/vec2(.36,.277);vec2 dx2=dFdx(q)*144./sz,dy2=dFdy(q)*144./sz;if(top>.5&&q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){vec4 z=textureGrad(uF,(vec2(lab*144.,2992.)+q*144.)/sz,dx2,dy2);k=z+k*(1.-z.a);}}\n'
+' N=normalize(N+vec3(g.x,g.y,0.)*1.7*top+vec3(vn(vL.xy*3.+sd*40.)-.5,vn(vL.yx*3.+sd*70.)-.5,0.)*.030*top+vec3(sin(sd*91.),cos(sd*57.),0.)*.012);\n'
/* bone over a coloured back, with a fine glued line */
+' float z=vL.z,wv=.0;float jn=-.02+wv;float bone=smoothstep(jn-.012,jn+.012,z);vec3 q3=vec3(vL.xy*vec2(1.,1.3),vL.z*.66)*1.4+sd*13.;float gr=fb(vec2(q3.x*2.+q3.z*3.,q3.y*13.));float mo=fb(q3.xy*1.6+q3.z);\n'
+' vec3 iv=mix(vec3(.70,.585,.395),vec3(.83,.745,.580),.35+.65*mo);iv*=mix(.90,1.05,gr)*mix(.94,1.03,fract(sd*7.7));if(uHc>.5)iv=vec3(.90,.89,.86);\n'
+' vec3 bk=mix(uBk,uBk2,smoothstep(.3,.75,fb(vec2(q3.x*2.4+q3.z*1.7,q3.y*3.6+q3.z*2.))));vec3 alb=mix(bk,iv,bone);alb*=1.-.45*smoothstep(.028,.0,abs(z-jn));\n'
+' vec3 ink=k.a>.002?pow(k.rgb/k.a,vec3(2.2)):vec3(0.);alb=mix(alb,ink*.92,k.a*.985);float cav=(1.-.10*k.a)*(1.-clamp((g.x+g.y)*.55,-.12,.30)*top);\n'
+' float ndl=dot(N,L),sh=ndl>-.35?shade(vW+N*uW*.012,gl_FragCoord.xy):0.;float ao=occ(vW,N);\n'
+' float df=max(ndl,0.)*sh;vec3 key=vec3(1.,.93,.81)*1.22*df;vec3 sky=mix(vec3(.13,.12,.115),vec3(.235,.25,.275),N.z*.5+.5)*ao;vec3 bnc=uTb*(1.-N.z)*.50*exp(-max(vW.z,0.)/(uW*1.3))*mix(.4,1.,ao);\n'
/* light seeps through the edges of the bone and the resin */
+' float sss=smoothstep(.75,1.,max(abs(vL.x),abs(vL.y)))*(.5+.5*sh);vec3 col=alb*(key+sky+bnc)*cav+alb*vec3(1.,.72,.45)*sss*.10*(1.-k.a);\n'
+' vec3 R=reflect(-V,N);float F=.040+.96*pow(1.-max(dot(N,V),0.),5.);col+=room(R)*F*mix(.5,1.,sh)*mix(1.,.5,k.a)*mix(.35,1.,ao)*.62;\n'
+' float dim=v1.y;col=mix(col,(col*.70+dot(col,vec3(.3,.5,.2))*.30)*vec3(.40,.43,.47),dim);\n'
+' float ed=pow(clamp(max(abs(vL.x),abs(vL.y)),0.,1.),16.);if(v1.z>0.)col+=v1.z*(vec3(1.9,1.10,.26)*(ed*.62+.42*(1.-N.z)*step(.5,1.-top))+col*vec3(.16,.09,.0));else col*=1.-v1.z*1.6;\n'
+' o=vec4(film(col),1.)*v2.x;}';
var VP=HD+CAM+'in vec3 p;out vec2 vW;void main(){vW=(p.xy*.5+.5)*uV.xy;gl_Position=vec4(p.xy*vec2(1.,-1.),.9999,1.);}';
var FP=HD+LIT+'in vec2 vW;out vec4 o;uniform vec4 uV;uniform vec3 uE;uniform sampler2D uX;uniform float uTy;\n'
+'void main(){vec3 p=vec3(vW,0.),a,N=vec3(0.,0.,1.);float gl;vec2 c=(vW-uV.xy*.5)/max(uV.x,uV.y);\n'
+' if(uTy<.5){vec2 q=vW/max(uW,30.);float s=clamp(uW/58.,.8,1.5);vec2 t=vW/(900.*s);a=pow(texture(uX,t*vec2(.9,2.)).rgb,vec3(2.2));a=mix(vec3(.052,.0235,.0115),vec3(dot(a,vec3(.33)))*vec3(1.55,.86,.48),.52)*1.55;float e=1.6/uV.w;float h=dot(texture(uX,t*vec2(.9,2.)+vec2(.0012,0.)).rgb-texture(uX,t*vec2(.9,2.)-vec2(.0012,0.)).rgb,vec3(.33));float h2=dot(texture(uX,t*vec2(.9,2.)+vec2(0.,.0024)).rgb-texture(uX,t*vec2(.9,2.)-vec2(0.,.0024)).rgb,vec3(.33));N=normalize(vec3(-h*.35,-h2*.35,1.));gl=.55;}\n'
+' else{vec2 t=vW/430.;a=pow(texture(uX,t).rgb,vec3(2.2));float l=dot(a,vec3(.3,.6,.1));a=vec3(.010,.085,.046)*(.45+3.4*l);N=normalize(vec3(vn(vW*.9)-.5,vn(vW*.9+40.)-.5,2.2));gl=0.;}\n'
+' float sh=shade(vec3(vW,uW*.004),gl_FragCoord.xy),ao=occ(vec3(vW,0.),vec3(0.,0.,1.));float pool=1./(1.+dot(c-vec2(-.05,-.06),c-vec2(-.05,-.06))*4.6);pool*=pool;\n'
+' vec3 col=a*(vec3(1.,.93,.81)*1.85*max(dot(N,L),0.)*sh+vec3(.34,.35,.37)*ao)*mix(.22,1.12,pool);vec3 V=normalize(uE-p),R=reflect(-V,N);float F=.035+.9*pow(1.-V.z,5.);col+=room(R)*F*gl*mix(.25,1.,ao)*mix(.45,1.,sh)*pool*.55;\n'
+' o=vec4(film(col),1.);}';
var VH=HD+'in vec3 p;in vec4 a0,a1,a2;uniform vec4 uB;uniform vec3 uS;uniform float uZ;out float vZ;out vec2 vP;void main(){vP=p.xy;float c=cos(a1.x),s=sin(a1.x);vec2 q=p.xy*uS.xy*a0.w*1.0;q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)+a0.xy;vZ=(a0.z+uS.z*a0.w)/uZ;gl_Position=vec4((q-uB.xy)/uB.zw*2.-1.,0.,1.);}';
var FH=HD+'in float vZ;in vec2 vP;out vec4 o;void main(){float e=max(abs(vP.x),abs(vP.y));o=vec4(vZ*(1.-.06*smoothstep(.9,1.,e)),0.,0.,1.);}';
var VS=HD+CAM+'in vec3 p;in vec4 a0,a1,a2;out vec2 vP;flat out vec4 vC;void main(){vP=p.xy;vC=a1;vec4 c=proj(a0.xyz);c.xy+=p.xy*a0.w/uV.xy*2.;c.z=-1.;gl_Position=c;}';
var FS=HD+'in vec2 vP;flat in vec4 vC;out vec4 o;void main(){float r=length(vP),k=max(0.,1.-r);vec2 q=abs(vP);float s=k*k*.8+exp(-q.y*20.)*exp(-q.x*4.)*k+exp(-q.x*20.)*exp(-q.y*4.)*k;o=vec4(vC.rgb*s*vC.a,0.);}';

function prog(v,f,n){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(s){var h=gl.createShader(s[0]);gl.shaderSource(h,s[1]);gl.compileShader(h);gl.attachShader(p,h);p['s'+s[0]]=h});['p','n','a0','a1','a2'].forEach(function(a,i){gl.bindAttribLocation(p,i,a)});gl.linkProgram(p);p.n=n;return p}
function rdy(p){if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(p.n+': '+(gl.getShaderInfoLog(p['s'+gl.FRAGMENT_SHADER])||gl.getShaderInfoLog(p['s'+gl.VERTEX_SHADER])||gl.getProgramInfoLog(p)));var o={p:p},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var u=gl.getActiveUniform(p,i).name;o[u]=gl.getUniformLocation(p,u)}return o}
/* a box with rounded edges: r is the edge radius against a half width of 1 (the box is stretched afterwards, so radii are set per axis) */
function mesh(){var S=4,hx=.5,hy=.65,hz=.33,r=.055,v=[],ix=[],ax=[[0,1,2],[1,2,0],[2,0,1]],B=[hx-r,hy-r,hz-r],A=[],i;for(i=0;i<=S;i++)A.push([Math.tan((-45+45*i/S)*Math.PI/180),-1]);for(i=0;i<=S;i++)A.push([Math.tan(45*i/S*Math.PI/180),1]);
 ax.forEach(function(a){[-1,1].forEach(function(sg){var b0=v.length/6,M=A.length;for(var j=0;j<M;j++)for(var i=0;i<M;i++){var d=[0,0,0],c=[0,0,0];d[a[0]]=A[i][0];d[a[1]]=A[j][0];d[a[2]]=sg;var l=Math.hypot(d[0],d[1],d[2]);c[a[0]]=A[i][1]*B[a[0]];c[a[1]]=A[j][1]*B[a[1]];c[a[2]]=sg*B[a[2]];v.push((c[0]+d[0]/l*r)/hx,(c[1]+d[1]/l*r)/hy,(c[2]+d[2]/l*r)/hz,d[0]/l,d[1]/l,d[2]/l)}
  for(j=0;j<M-1;j++)for(i=0;i<M-1;i++){var q=b0+j*M+i;sg>0?ix.push(q,q+1,q+M,q+1,q+M+1,q+M):ix.push(q,q+M,q+1,q+1,q+M,q+M+1)}})});return[new Float32Array(v),new Uint16Array(ix)]}
function img(src,f,flags){var i=new Image();i.onload=function(){if(!gl)return;var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!flags);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);var e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);if(flags){gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);f(t);ready++;wake()};i.onerror=function(){if(flags)fail('faces missing');else ready++};i.src=src}
function blank(c){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(c));return t}
var SB,BBuf,ibuf,qb,nI=0;
function setup(){
 var L={t:prog(VT,FT,'tile'),p:prog(VP,FP,'table'),h:prog(VH,FH,'height'),s:prog(VS,FS,'spark')};for(var k in L)P[k]=rdy(L[k]);
 var m=mesh();nI=m[1].length;vao=gl.createVertexArray();gl.bindVertexArray(vao);BBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,BBuf);gl.bufferData(gl.ARRAY_BUFFER,m[0],gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
 var e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m[1],gl.STATIC_DRAW);ibuf=gl.createBuffer();inst();
 qv=gl.createVertexArray();gl.bindVertexArray(qv);qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);inst();
 function inst(){gl.bindBuffer(gl.ARRAY_BUFFER,ibuf);for(var i=0;i<3;i++){gl.enableVertexAttribArray(i+2);gl.vertexAttribPointer(i+2,4,gl.FLOAT,false,48,i*16);gl.vertexAttribDivisor(i+2,1)}}
 face=blank([0,0,0,0]);wood=blank([70,42,24,255]);cloth=blank([110,110,110,255]);img('real/mj-faces.webp',function(t){face=t},1);img('real/3-wood.webp',function(t){wood=t});img('real/3-felt.webp',function(t){cloth=t});
 gl.enable(gl.CULL_FACE);gl.frontFace(gl.CCW);gl.depthFunc(gl.LEQUAL);ht=null}
function heightTarget(){var a=box[2]/box[3],m=1536,x=a>1?m:Math.round(m*a),y=a>1?Math.round(m/a):m;x=Math.max(16,x);y=Math.max(16,y);if(ht&&HW===x&&HH===y)return;if(ht){gl.deleteTexture(ht);gl.deleteFramebuffer(hf)}HW=x;HH=y;ht=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,ht);gl.texStorage2D(gl.TEXTURE_2D,6,gl.RGBA8,x,y);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);hf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,hf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,ht,0)}

/* ------------------------------------------------ tiles */
var BACK={jade:[[.006,.120,.062],[.020,.260,.130]],bamboo:[[.42,.235,.070],[.66,.43,.165]],night:[[.010,.016,.060],[.030,.050,.170]],coral:[[.30,.022,.018],[.52,.060,.040]]};
var ORD=['c','d','b'];
function cellOf(k){var s=k.charAt(0),n=k.slice(1);if(s==='c')return(opt.labels?42:0)+(+n-1);if(s==='d')return 8+ +n;if(s==='b')return 17+ +n;if(s==='w')return(opt.labels?51:27)+'ESWN'.indexOf(n);if(s==='g')return 31+'RGW'.indexOf(n);return 34+ +n}
function home(t){t.hx=ox+(t.s.x/2+.5)*w;t.hy=oy+(t.s.y/2+.5)*w*TH;t.hz=(t.s.z+.5)*DZ*w}
function add(i,s,k,a){var t={i:i,s:s,k:k,sd:(Math.sin(i*127.1+s.x*3.7+s.y*9.1)*43758.5453)%1,dim:0,dT:0,lift:0,sel:0,hint:0,hov:0,rz:0,rx:0,ry:0,sc:1,al:1,gw:0,sh:0};t.sd=Math.abs(t.sd);home(t);t.x=t.hx;t.y=t.hy;t.z=t.hz;T[i]=t;t.jz=(t.sd-.5)*.022;
 if(a){var q=a.style,dx=0,dy=0,h=6.5,r=(t.sd-.5)*1.2;if(q==='slideL'||q==='rows')dx=-9;else if(q==='slideR')dx=9;else if(q==='rise')dy=7;else if(q==='cols')dy=-7;else if(q==='diag'||q==='cornerTL'){dx=-8;dy=-8}else if(q==='cornerBR'){dx=8;dy=8}else if(q==='zigzag')dx=i%2?9:-9;else if(q==='scatter'||q==='tumble'){dx=(Math.random()-.5)*12;dy=(Math.random()-.5)*10;r=(Math.random()-.5)*9}else if(q==='spin'||q==='swirl')r=5;else if(q==='flip')r=3.14;
  if(a.back){h=2.4;r=(t.sd-.5)*.8}t.mv={k:'in',t:-a.delay/1000,d:a.back?.34:.52,x:dx*w,y:dy*w,z:h*w,r:r}}wake()}
function drop(i){delete T[i];wake()}
/* a matched pair lifts, meets with a click and leaves together */
function pair(a,b){var A=T[a],B=T[b];if(!A||!B)return;delete T[a];delete T[b];var mx=(A.hx+B.hx)/2,my=(A.hy+B.hy)/2,top=(mz+1.9)*DZ*w;mx=clamp(mx,w*1.6,cw-w*1.6);my=clamp(my,w*1.6+K*top,ch-w*1.6);if(A.hx>B.hx||A.hx===B.hx&&a>b){var q=A;A=B;B=q}fx.push({k:'pair',A:A,B:B,t:0,d:.92,mx:mx,my:my,top:top,x0:A.x,y0:A.y,z0:A.z,x1:B.x,y1:B.y,z1:B.z,hit:0});A.sel=B.sel=A.hint=B.hint=0;wake()}
function shuffle(ks){Object.keys(ks).forEach(function(i){var t=T[i];if(!t)return;t.mv={k:'mix',t:-Math.random()*.10,d:.86,nk:ks[i],r:(Math.random()-.5)*7,a:Math.random()*6.283,o:.5+Math.random()*1.1}});wake()}
function flag(i,f){var t=T[i];if(!t)return;t.dT=f.blk&&opt.dim?1:0;t.sel=f.sel?1:0;t.hint=f.hint?1:0;wake()}
function step(dt){
 var live=false,i,t,k,e;for(i in T){t=T[i];var m=t.mv;t.rx=t.ry=0;t.rz=t.jz;t.sc=1;t.al=1;
  if(m){live=true;m.t+=dt;var u=clamp(m.t/m.d,0,1);
   if(m.k==='in'){if(m.t<0){t.al=0}else{e=1-Math.pow(1-u,2.4);var fall=1-u*u;t.x=t.hx+m.x*(1-e);t.y=t.hy+m.y*(1-e);t.z=t.hz+m.z*fall;t.rz=t.jz+m.r*(1-e);t.rx=(1-e)*(t.sd-.5)*1.3;t.ry=(1-e)*(t.sd*3%1-.5)*1.3}if(u>=1){t.mv={k:'set',t:0,d:.16,a:m.z>w*4?.045:.03};knock(t)}}
   else if(m.k==='set'){t.x=t.hx;t.y=t.hy;t.z=t.hz+Math.sin(u*Math.PI)*m.a*w*(1-u);if(u>=1)t.mv=null}
   else if(m.k==='mix'){if(m.t>=0){var s=Math.sin(u*Math.PI);e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;t.z=t.hz+s*w*(1.6+m.o*2);t.x=t.hx+Math.cos(m.a+u*5)*s*w*m.o*1.5;t.y=t.hy+Math.sin(m.a+u*5)*s*w*m.o*1.2;t.rz=t.jz+m.r*s;t.ry=Math.PI*2*e;if(u>.27&&m.nk){t.k=m.nk;m.nk=null}if(u>=1){t.mv={k:'set',t:0,d:.16,a:.03};knock(t)}}}}
  else{t.x=t.hx;t.y=t.hy;t.z=t.hz}
  var L=t.sel?.42:t.hint?.10+.09*Math.sin((performance.now()-t0)/1000*6.5):t.hov?.075:0;if(t.hint)live=true;if(Math.abs(L-t.lift)>.002){t.lift+=(L-t.lift)*Math.min(1,dt*18);live=true}else t.lift=L;t.z+=t.lift*w;
  if(Math.abs(t.dT-t.dim)>.004){t.dim+=(t.dT-t.dim)*Math.min(1,dt*9);live=true}else t.dim=t.dT;
  var G=t.sel?1:t.hint?.55+.45*Math.sin((performance.now()-t0)/1000*6.5):t.hov?.16:0;if(Math.abs(G-t.gw)>.004){t.gw+=(G-t.gw)*Math.min(1,dt*16);live=true}else t.gw=G;
  if(t.sh>0){t.sh-=dt;live=true;k=Math.max(0,t.sh)/.34;t.x+=Math.sin(t.sh*62)*.055*w*k;t.rz+=Math.sin(t.sh*50)*.03*k}}
 for(i=0;i<fx.length;i++){var f=fx[i];f.t+=dt;live=true;if(f.k==='pair'){u=clamp(f.t/f.d,0,1);[[f.A,f.x0,f.y0,f.z0,-1],[f.B,f.x1,f.y1,f.z1,1]].forEach(function(q){var t=q[0],s=q[4],a=clamp(u/.46,0,1),b=clamp((u-.56)/.44,0,1);var r=a<.5?2*a*a:1-Math.pow(-2*a+2,2)/2,up=1-Math.pow(1-clamp(a*1.7,0,1),3);
   t.x=mix(q[1],f.mx+s*w*.505,r);t.y=mix(q[2],f.my,r);t.z=mix(q[3],f.top,up);t.rz=Math.sin(a*Math.PI)*.10*s;t.gw=.55*(1-b);t.dim=0;var kn=u>.46?Math.exp(-(u-.46)*16)*Math.sin((u-.46)*46)*.05:0;t.x+=s*kn*w;if(b>0){var g=b*b;t.x+=g*(cw*.9-f.mx+w*3);t.y+=g*(ch*.35)-Math.sin(b*Math.PI)*w*.8;t.z+=g*w*2;t.rz=g*.9*s*.3+g*1.1;t.al=clamp((1-b)*4,0,1)}});
   if(u>.46&&!f.hit){f.hit=1;for(k=0;k<14;k++){var an=Math.random()*6.283,v=w*(1.5+Math.random()*4);fx.push({k:'sp',x:f.mx,y:f.my+(Math.random()-.5)*w,z:f.top+w*.4,vx:Math.cos(an)*v,vy:Math.sin(an)*v,t:0,d:.30+Math.random()*.35,s:w*(.10+Math.random()*.16)})}if(API.onclick)API.onclick()}
   if(u>=1)fx.splice(i--,1)}
  else{f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=1-dt*3;f.vy*=1-dt*3;if(f.t>=f.d)fx.splice(i--,1)}}
 return live}
function knock(t){if(API.onset&&performance.now()-(knock.l||0)>45){knock.l=performance.now();API.onset()}}

/* ------------------------------------------------ drawing */
var buf=new Float32Array(12*420);
function put(j,t){buf[j]=t.x;buf[j+1]=t.y;buf[j+2]=t.z;buf[j+3]=t.sc;buf[j+4]=t.rz;buf[j+5]=t.rx;buf[j+6]=t.ry;buf[j+7]=cellOf(t.k);buf[j+8]=t.dim;buf[j+9]=t.gw;buf[j+10]=t.sd;buf[j+11]=1;return j+12}
function use(p,S){gl.useProgram(p.p);if(p.uV)gl.uniform4f(p.uV,cw,ch,0,dpr*Q);if(p.uE)gl.uniform3f(p.uE,ey[0]+es[0],ey[1]+es[1],D);if(p.uB)gl.uniform4f(p.uB,box[0],box[1],box[2],box[3]);if(p.uW)gl.uniform1f(p.uW,w);if(p.uZ)gl.uniform1f(p.uZ,ZM);if(p.uTx)gl.uniform1f(p.uTx,HW/box[2]);if(p.uS)gl.uniform3f(p.uS,w*.5*.988,w*.5*TH*.988,w*DZ*.5*.992);if(p.uH){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,ht);gl.uniform1i(p.uH,1);gl.activeTexture(gl.TEXTURE0)}return p}
var ZM=1;
function draw(){
 ZM=(mz+2.2)*DZ*w;heightTarget();var L=[],i,j=0,n;for(i in T)L.push(T[i]);
 /* height map: tiles at rest, plus those only just lifted */
 L.forEach(function(t){if(t.al>.5&&t.z-t.hz<DZ*w*.8)j=put(j,t)});n=j/12;gl.bindFramebuffer(gl.FRAMEBUFFER,hf);gl.viewport(0,0,HW,HH);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);
 if(n){gl.bindVertexArray(qv);gl.bindBuffer(gl.ARRAY_BUFFER,ibuf);gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,j),gl.DYNAMIC_DRAW);gl.enable(gl.BLEND);gl.blendEquation(gl.MAX);gl.blendFunc(gl.ONE,gl.ONE);use(P.h);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);gl.blendEquation(gl.FUNC_ADD);gl.disable(gl.BLEND)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,ht);gl.generateMipmap(gl.TEXTURE_2D);
 gl.viewport(0,0,W,H);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clearDepth(1);gl.clear(gl.DEPTH_BUFFER_BIT);
 var p=use(P.p);gl.bindTexture(gl.TEXTURE_2D,opt.table==='cloth'?cloth:wood);gl.uniform1i(p.uX,0);gl.uniform1f(p.uTy,opt.table==='cloth'?1:0);gl.bindVertexArray(qv);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,1);
 j=0;L.forEach(function(t){if(t.al>.01)j=put(j,t)});fx.forEach(function(f){if(f.k==='pair'){[f.A,f.B].forEach(function(t){if(t.al>.02)j=put(j,t)})}});n=j/12;gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);
 if(n){gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,ibuf);gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,j),gl.DYNAMIC_DRAW);p=use(P.t);var b=BACK[opt.back]||BACK.jade,c=opt.table==='cloth'?[.02,.16,.08]:[.20,.095,.045];gl.bindTexture(gl.TEXTURE_2D,face);gl.uniform1i(p.uF,0);gl.uniform3fv(p.uBk,b[0]);gl.uniform3fv(p.uBk2,b[1]);gl.uniform3fv(p.uTb,c);gl.uniform1f(p.uLab,opt.labels?1:0);gl.uniform1f(p.uHc,opt.hc?1:0);gl.drawElementsInstanced(gl.TRIANGLES,nI,gl.UNSIGNED_SHORT,0,n)}
 j=0;fx.forEach(function(f){if(f.k!=='sp')return;var q=1-f.t/f.d;buf[j]=f.x;buf[j+1]=f.y;buf[j+2]=f.z;buf[j+3]=f.s;buf[j+4]=1;buf[j+5]=.82;buf[j+6]=.45;buf[j+7]=q;j+=12});if(j){gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);use(P.s);gl.bindVertexArray(qv);gl.bindBuffer(gl.ARRAY_BUFFER,ibuf);gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,j),gl.DYNAMIC_DRAW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,j/12);gl.disable(gl.BLEND)}}
function loop(t){raf=0;if(!on)return;if(drew&&!meter(t-last))return;drew=false;var dt=Math.min(.25,(t-last)/1000||.016);last=t;try{var a=false,l=dt;while(l>0){a=step(Math.min(.05,l))||a;l-=.05}
  var ax=et[0]-es[0],ay=et[1]-es[1];if(Math.abs(ax)+Math.abs(ay)>.6){es[0]+=ax*Math.min(1,dt*5);es[1]+=ay*Math.min(1,dt*5);a=true}
  if(ready&&(a||need>0)){draw();drew=true;if(need>0)need--}if(on&&(a||need>0))raf=requestAnimationFrame(loop)}catch(e){trouble(e.message)}}
function meter(d){if(FORCE!=null||d>2500)return true;mn++;ms+=d;if(d>37)slow++;var av=ms/mn;if(mn<(av>110?6:45))return true;if(slow>mn*.62&&lv<3){lv=av>110?Math.max(2,lv+1):lv+1;Q=[1,.8,.6,.42][lv];size()}mn=0;slow=0;ms=0;return true}
function wake(n){need=Math.max(need,n||2);if(on&&!raf&&!document.hidden){last=performance.now();drew=false;raf=requestAnimationFrame(loop)}}
function size(){if(!on)return;cw=host.clientWidth;ch=host.clientHeight;if(!cw||!ch)return;dpr=Math.min(4,window.devicePixelRatio||1);var q=Q;while(cw*ch*dpr*dpr*q*q>9.2e6)q*=.95;W=Math.round(cw*dpr*q);H=Math.round(ch*dpr*q);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}cv.style.width=cw+'px';cv.style.height=ch+'px';wake(3)}
/* a lost or broken surface is replaced by a new one */
var lost=0,bad=0,tries=0;
function trouble(m){try{console.warn('Mahjong 3D: '+m)}catch(e){}if(++bad>4)return fail(m);if(!(gl&&gl.isContextLost()))lv=Math.min(3,lv+1);Q=[1,.8,.6,.42][lv];on=false;cancelAnimationFrame(raf);raf=0;lost=performance.now()-900}
function ears(){cv.addEventListener('webglcontextlost',function(e){e.preventDefault();if(this!==cv)return;cancelAnimationFrame(raf);raf=0;on=false;lost=performance.now()});cv.addEventListener('webglcontextrestored',function(){if(this!==cv||on)return;try{ready=0;setup();on=true;lost=0;size()}catch(e){trouble(e.message)}})}
function surface(){cv=document.createElement('canvas');cv.id='tcv';cv.setAttribute('aria-hidden','true');gl=window.__ctx(cv,{alpha:false,antialias:true,depth:true,stencil:false,powerPreference:'high-performance'});if(!gl)throw Error('no WebGL2');if(window.__softgl&&FORCE==null){lv=3;Q=.42}}
function revive(){if(!lost||on||why||document.hidden||!host||!host.offsetWidth||performance.now()-lost<(tries>3?6000:1200))return;lost=performance.now();tries++;try{cv.remove();surface();ready=0;setup();ears();host.insertBefore(cv,host.firstChild);on=true;lost=0;size()}catch(e){on=false}}
function fail(m){why=m||'';on=false;cancelAnimationFrame(raf);raf=0;if(cv)cv.style.display='none';try{console.warn('Mahjong 3D off: '+why)}catch(e){}if(API.onfail)API.onfail(why)}
/* which tile is under a point of the page: tops first, then the sides that face you */
function pick(x,y){var best=-1,bz=-1e9;var E=[ey[0]+es[0],ey[1]+es[1]];for(var i in T){var t=T[i];if(t.mv&&t.mv.k==='in'&&t.mv.t<t.mv.d*.6)continue;var hz=DZ*w/2;for(var q=0;q<5;q++){var z=t.hz+hz-q*hz*.5,px=x+(E[0]-x)*z/D,py=y+(E[1]-y)*z/D;if(Math.abs(px-t.hx)<=w*.5&&Math.abs(py-t.hy)<=w*TH*.5+(q?1:0)){if(z>bz){bz=z;best=+i}break}}}return best}
function start(h){if(on)return true;if(cv&&why){return false}host=h;try{FORCE=sessionStorage.getItem('jw.q')}catch(e){}
 try{surface();setup()}catch(e){why=e.message;gl=null;return false}
 if(FORCE!=null&&+FORCE){lv=+FORCE;Q=lv>1?.6:.8}
 ears();setInterval(revive,900);
 host.insertBefore(cv,host.firstChild);on=true;var mq=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)');rm=!!(mq&&mq.matches);document.addEventListener('visibilitychange',function(){wake()});
 window.addEventListener('pointermove',function(e){if(rm||e.pointerType==='touch')return;et=[(e.clientX/innerWidth-.5)*D*.10,(e.clientY/innerHeight-.5)*D*.05];wake(1)},{passive:true});return true}
var API={start:start,retry:function(){if(!on)why=''},get on(){return on},get why(){return why},K:K,DZ:DZ,add:add,drop:drop,pair:pair,shuffle:shuffle,flag:flag,pick:pick,wake:wake,BACK:Object.keys(BACK),
 clear:function(){T=[];fx=[];wake()},shake:function(i){if(T[i])T[i].sh=.34;wake()},hover:function(i){var c=false;for(var k in T){var h=+k===i?1:0;if(T[k].hov!==h){T[k].hov=h;c=true}}if(c)wake()},
 set:function(o){for(var k in o)opt[k]=o[k];wake()},busy:function(){for(var i in T)if(T[i].mv)return true;return fx.length>0},
 layout:function(W0,x,y,bw,bh,z){w=W0;ox=x;oy=y;mz=z;size();D=Math.max(cw,ch,700)*1.75;ey=[cw/2,ch/2+K*D];box=[x-w*2.2,y-w*2.2,bw+w*4.4,bh+w*4.4];for(var i in T){home(T[i]);if(!T[i].mv){T[i].x=T[i].hx;T[i].y=T[i].hy;T[i].z=T[i].hz}}wake(3)},
 _:function(){return{T:T,fx:fx,lv:lv,Q:Q,W:W,H:H,ready:ready,raf:raf,w:w}}};
return API})();
