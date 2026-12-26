/* Puzzles as real objects (WebGL2).  Sudoku, Word Search and the Brain Teasers keep their own pages: rules, taps, menus.
   scenes.js says what lies on the table; this file draws it: tiles of wood, bone, stone, glass and metal with cut-in lettering,
   balls, bulbs, rods, carved queens.  The camera looks straight down through a shifted lens, so the table lines up with the page
   exactly and every tap lands where it always did, while everything that has height shows its front.
   While something moves, one quick frame at a time; at rest a few dozen passes add up to soft shadows and smooth edges.
   One cell of the puzzle is 1 unit.  x right, y up the page, z towards you. */
(function(){
'use strict';
var W=window,D=document;if(W.B3)return;
var gl=null,cv=null,on=false,why='',FORCE=null,P={},K={},F={},host=null,area=null,lost=0,again=0,bad=0,low=0,ups=0,raf=0,last=0,dirty=true,pass=0,need=40,lv=0,Q=1,mq=1,mn=0,mt=0,slow=0;
var cw=0,ch=0,dpr=1,cx=0,cy=0,S=60,E=[0,0,10],VP=new Float32Array(16),scn={g:'walnut',k:.36},O={},L=[],qm=null,photos={},LAMP=[-.47,.50,.725],top=1.2;
function clamp(v,a,b){return v<a?a:v>b?b:v}
function mix(a,b,t){return a+(b-a)*t}
function norm(v){var l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function calm(){try{return matchMedia('(prefers-reduced-motion:reduce)').matches||!!(JSON.parse(localStorage.getItem('deck.x')||'{}')||{}).rm}catch(e){return false}}

/* ------------------------------------------------ shaders */
var HD='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;\n';
var NZ='float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}\n'
+'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}\n'
+'float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return s/.9375;}\n'
+'float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}\n'
+'float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'
+'float f3(vec3 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*n3(p);p=p*2.07+vec3(11.3,7.1,3.7);a*=.5;}return s/.875;}\n';
/* light.  uM: 1 at rest, pass number, height of the tallest thing, unit in pixels */
var LT='uniform float uNt;uniform vec3 uE,uL,uD;uniform vec4 uM,uPn,uBx;uniform mat4 uSM,uSS;uniform sampler2D uKd,uH,uGw;uniform sampler2DShadow uKs,uSs;\n'
+'const vec3 KC=vec3(1.,.905,.765)*1.98;const vec3 SM=vec3(.330,.342,.370);\n'
+'float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}\n'
+'vec3 skyR(vec3 d){return mix(vec3(.235,.215,.195),vec3(.378,.405,.460),clamp(d.z,0.,1.));}\n'
+'float keyS(vec3 p,vec3 n){vec3 q=(uSM*vec4(p+n*.012,1.)).xyz*.5+.5;if(q.x<.001||q.y<.001||q.x>.999||q.y>.999)return 1.;if(uM.x>.5)return texture(uKs,vec3(q.xy,q.z-uPn.w));\n'
+' float a0=ign(gl_FragCoord.xy)*6.2832,zb=0.,c=0.;for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)*.125)*uPn.x,a=a0+float(i)*2.39996;float z=texture(uKd,q.xy+vec2(cos(a),sin(a))*r).r;if(z<q.z-uPn.w){zb+=z;c+=1.;}}if(c<.5)return 1.;\n'
+' float w=clamp((q.z-zb/c)*uPn.y,uPn.z,uPn.x),s=0.;for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*w,a=a0+1.1+float(i)*2.39996;s+=texture(uKs,vec3(q.xy+vec2(cos(a),sin(a))*r,q.z-uPn.w));}return s/12.;}\n'
+'float skyS(vec3 p,vec3 n){vec3 q=(uSS*vec4(p+n*.016,1.)).xyz*.5+.5;if(q.x<.001||q.y<.001||q.x>.999||q.y>.999)return 1.;return texture(uSs,vec3(q.xy,q.z-uPn.w*1.5));}\n'
/* while things move: how much sky a point sees, from a height map of the table */
+'float hh(vec2 p,float l){vec2 u=(p-uBx.xy)/uBx.zw;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;return textureLod(uH,u,l).r*uM.z;}\n'
+'float occ(vec3 p,vec3 n){float o=0.,c=0.;for(int k=0;k<2;k++){float r=k==0?.16:.52;for(int i=0;i<6;i++){float a=(float(i)+float(k)*.5)*1.0472;vec2 d=vec2(cos(a),sin(a));float g=n.z+max(dot(d,n.xy),-.2);if(g<=0.)continue;o+=clamp((hh(p.xy+n.xy*.04+d*r,k==0?1.:3.)-p.z-.01)/r,0.,1.4)*g;c+=g;}}return (.5+.5*n.z)/(1.+1.9*o/max(c,.01));}\n'
+'vec3 glow(vec3 p,vec3 n){vec2 u=(p.xy+n.xy*.18-uBx.xy)/uBx.zw;vec4 g=texture(uGw,u);return g.rgb*(.42+.58*max(n.z,0.)+.35*(1.-abs(n.z)));}\n'
+'vec3 irr(vec3 p,vec3 n,out float sh,out float ao){float k=dot(n,uL);sh=k>0.?keyS(p,n):0.;vec3 e=KC*max(k,0.)*sh;if(uM.x>.5){float d=dot(n,uD),v=d>0.?skyS(p,n):0.;e+=2.*skyR(uD)*max(d,0.)*v;ao=.62;}else{ao=occ(p,n);e+=SM*ao;}return e*uNt+glow(p,n);}\n'
+'vec3 room(vec3 r,float ro){vec3 c=mix(vec3(.050,.036,.027),vec3(.19,.195,.21),smoothstep(-.1,.9,r.z));vec3 k=normalize(vec3(-.47,.50,.725)),a=normalize(cross(vec3(0.,0.,1.),k)),b=cross(k,a);float d=dot(r,k);float w=.012+ro*.55;if(d>0.){vec2 q=vec2(dot(r,a),dot(r,b))/d;vec2 e=smoothstep(vec2(.27,.34)+w,vec2(.27,.34)-w,abs(q));float bars=smoothstep(.010,.024+ro*.02,abs(q.x))*smoothstep(.010,.024+ro*.02,abs(q.y-.02));c+=vec3(8.0,7.5,6.6)*e.x*e.y*mix(bars,.90,clamp(ro*7.,0.,1.))/(1.+ro*7.);}c+=vec3(.95,1.05,1.20)*smoothstep(.80-ro*.4,.97,dot(r,normalize(vec3(.70,-.50,.50))));return c*uNt;}\n'
+'vec3 film(vec3 c){float m=max(c.r,max(c.g,c.b));c=mix(c,vec3(m),clamp((m-2.)/9.,0.,1.)*.5);c*=.80;return clamp((c*(2.35*c+.03))/(c*(2.25*c+.52)+.10),0.,1.);}\n';
var VC='uniform mat4 uVP;uniform vec2 uJ;vec4 put(vec3 p){vec4 c=uVP*vec4(p,1.);c.xy+=uJ*c.w;return c;}\n';
/* a block: a rounded outline pushed up, with a soft top edge.  Discs, rods and pills are the same shape with other numbers.
   i0 place, turn   i1 width, depth, height, corner   i2 edge, taper, lying (1: its axis runs up the page), material
   i3 colour, seed   i4 letter, letter size, lit, tilt (turning over)   i5 two spare numbers, see-through, - */
var BLK='in vec4 a0;in vec3 a1;in vec4 i0,i1,i2,i3,i4,i5;\n'
+'void block(out vec3 q,out vec3 n,out vec3 l){vec2 hf=i1.xy*.5;float R=min(i1.w,min(hf.x,hf.y)),r=min(i2.x,min(R,i1.z));l=vec3(a0.xy*(hf-R)+a0.zw*(R-r+r*a1.y),a1.x*(i1.z-r)+r*a1.z);n=vec3(a0.zw*a1.y,a1.z);float tp=1.-i2.y*l.z/max(i1.z,.001);l.xy*=tp;n=normalize(n+vec3(0.,0.,i2.y*a1.y*hf.x/max(i1.z,.001)));q=l;\n'
+' if(i2.z>.5){q=vec3(q.x,q.z-i1.z*.5,-q.y);n=vec3(n.x,n.z,-n.y);}\n'
+' if(i4.w!=0.){float c=cos(i4.w),s=sin(i4.w),z=q.z-i1.z*.5;q=vec3(q.x,q.y*c-z*s,q.y*s+z*c+i1.z*.5);n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c);}\n'
+' float c=cos(i0.w),s=sin(i0.w);q.xy=vec2(q.x*c-q.y*s,q.x*s+q.y*c);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);q+=i0.xyz;}\n';
var VT=HD+VC+BLK+'out vec3 vP,vN,vL;flat out vec4 v1,v2,v3,v4,v5;void main(){block(vP,vN,vL);v1=i1;v2=i2;v3=i3;v4=i4;v5=i5;gl_Position=put(vP);}';
var VS=HD+BLK+'uniform mat4 uSM;void main(){vec3 q,n,l;block(q,n,l);gl_Position=i5.z>.01?vec4(2.,2.,2.,1.):uSM*vec4(q,1.);}';
/* balls: i1 radius   and carved pieces: i1 size */
var BAL='in vec3 a0,a1;in vec4 i0,i1,i2,i3,i4,i5;uniform float uUn;\nvoid block(out vec3 q,out vec3 n,out vec3 l){l=a0*uUn;vec3 sc=i2.x<0.?vec3(1.,i1.y,i1.z):vec3(1.);q=l*i1.x*sc;n=normalize(a1/sc);float c=cos(i4.w),s=sin(i4.w);q.yz=vec2(q.y*c-q.z*s,q.y*s+q.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);c=cos(i0.w);s=sin(i0.w);q.xy=vec2(q.x*c-q.y*s,q.x*s+q.y*c);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);q+=i0.xyz;}\n';
var VB=VT.replace(BLK,BAL),VBS=VS.replace(BLK,BAL);
var FN=HD+'void main(){}';
/* height map */
var VH=function(b){return HD+b+'uniform vec4 uBx;uniform vec4 uM;out float vZ;void main(){vec3 q,n,l;block(q,n,l);vZ=q.z/uM.z;gl_Position=i5.z>.01?vec4(2.,2.,2.,1.):vec4((q.xy-uBx.xy)/uBx.zw*2.-1.,1.-2.*clamp(vZ,0.,1.),1.);}'};
var FH=HD+'in float vZ;out vec4 o;void main(){o=vec4(clamp(vZ,0.,1.),0.,0.,1.);}';
/* light given off by lamps, lit pads and chosen tiles */
var VG=HD+'in vec4 a0;in vec4 i0,i1;uniform vec4 uBx;out vec2 vQ;flat out vec3 vC;void main(){vQ=a0.xy;vC=i1.xyz;gl_Position=vec4((i0.xy+a0.xy*i0.z*4.-uBx.xy)/uBx.zw*2.-1.,0.,1.);}';
var FG=HD+'in vec2 vQ;flat in vec3 vC;out vec4 o;void main(){float d=length(vQ)*4.;float a=1./(1.+d*d);o=vec4(vC*a*a*smoothstep(4.,2.4,d),0.);}';
var MT='uniform sampler2D uA;uniform vec4 uAt;\n'
+'vec3 wood(vec3 q,float sd,vec3 b,float fq,out float gl){vec3 s=q+vec3(sd*7.1,sd*13.3,sd*3.7);float w=(f3(s*vec3(.75,1.9,1.9))-.5)*.62+(f3(s*vec3(2.6,6.,6.)+5.)-.5)*.07;float r=length(vec2(s.y+w,q.z*1.1+1.4+fract(sd*5.7)*2.))*fq;float f=fract(r),lt=smoothstep(.18,.90,f)*(1.-smoothstep(.90,1.,f))*(.35+.85*h1(vec2(floor(r),sd*9.)));float fi=n3(s*vec3(5.,95.,95.)),f2=n3(s*vec3(13.,230.,230.)),po=smoothstep(.77,.91,n3(s*vec3(8.,82.,82.)+31.));vec3 c=b*mix(1.14,.84,smoothstep(.25,.75,f3(s*vec3(.6,2.,2.)+17.)));c=mix(c,b*b*vec3(1.1,.9,.8)*.9+b*.18,lt*.58);c*=.84+.20*fi+.12*f2;c=mix(c,b*b*.5,po*.40);gl=1.-po*.5;return c;}\n'
+'vec3 bone(vec3 q,float sd,vec3 b){vec3 s=q*vec3(1.,1.3,.7)*1.5+sd*13.;return b*mix(.84,1.05,fb(s.xy*1.6+s.z))*mix(.93,1.04,fb(vec2(s.x*2.+s.z*3.,s.y*15.)))*mix(.95,1.03,fract(sd*7.7));}\n'
+'vec3 stone(vec3 q,float sd,vec3 b){vec3 s=q*3.+sd*19.;float a=f3(s*1.3),c=n3(s*26.),d=n3(s*60.+7.);return b*(.72+.42*a)*(.86+.20*c)*(.90+.18*d)+b*smoothstep(.86,.95,n3(s*34.+3.))*.5;}\n'
+'vec3 marble(vec3 q,float sd,vec3 b){vec3 s=q*1.1+sd*17.;vec3 w=vec3(f3(s*1.2),f3(s*1.2+7.),f3(s*1.2+13.));float v=1.-abs(2.*f3(s*.8+w*1.3)-1.);float vv=pow(v,40.)*.55+pow(v,7.)*.20;vec3 cl=b*(.74+.46*f3(s*1.7+w));return mix(cl,mix(b*.45,vec3(.5),step(dot(b,vec3(.33)),.12)),clamp(vv,0.,1.)*.55);}\n';
/* materials: 0 wood 1 bone 2 stone 3 glass tile 4 metal 5 lacquer 6 crate 7 brick 8 floor 9 lit acrylic 10 bulb 11 marble 12 glass marble 13 liquid 14 clear glass 15 tower 16 sand 17 leaf ... 22 lamp glass 23 loose earth 24 fur */
var FT=HD+NZ+LT+MT+'in vec3 vP,vN,vL;flat in vec4 v1,v2,v3,v4,v5;out vec4 o;uniform float uBall,uTint;\n'
+'vec4 letter(vec2 u,vec2 dx,vec2 dy,float id){vec2 g=vec2(mod(id,uAt.x),floor(id/uAt.x));return textureGrad(uA,(g+clamp(u,.004,.996))/uAt.xy,dx/uAt.xy,dy/uAt.xy);}\n'
+'void main(){vec3 n=normalize(vN),v=normalize(uE-vP);int m=int(v2.w+.5);if(uTint>.5){if(m!=3)discard;float e=smoothstep(.80,1.,max(abs(vL.x)/v1.x,abs(vL.y)/v1.y)*2.);vec3 t=v3.rgb/max(v3.r,max(v3.g,max(v3.b,.001)));o=vec4(mix(mix(vec3(1.),t,.80),t*t*.8,e*.5),1.);return;}vec3 b=v3.rgb,l=vL;float sd=v3.w,gl=1.,ro=.09,sp=.040,met=0.,em=0.;vec3 c=b,add=vec3(0.);bool up=uBall<.5&&(vL.z>v1.z-v2.x*.7)&&v2.z<.5;vec2 hf=v1.xy*.5;\n'
+' vec3 q=v2.z>.5?vec3(l.x,l.z,l.y):l;q+=vec3(0.,0.,0.);\n'
+' if(m==0){c=wood(fract(sd*3.)>.5&&v5.x<.5?q.yxz:q,sd,b,v5.y>0.?v5.y:7.,gl);ro=.14;}\n'
+' else if(m==1){c=bone(q,sd,b);ro=.075;}\n'
+' else if(m==2){c=stone(q,sd,b);ro=.22;gl=.55;}\n'
+' else if(m==3){float e=smoothstep(.62,1.,max(abs(l.x)/hf.x,abs(l.y)/hf.y));float bb=n3(q*vec3(14.,14.,14.)+sd*30.);c=b*(.60+.34*f3(q*3.+sd*9.))*(1.+.40*e);add=b*(.05+.12*e);ro=.028;}\n'
+' else if(m==4){float br=n3(vec3(q.x*2.,q.y*90.,q.z*90.)+sd*9.);n=normalize(n+vec3(0.,(br-.5)*.10,0.));c=b;met=1.;ro=.17+.10*br;}\n'
+' else if(m==5){float g2;c=wood(q,sd,b,6.,g2);c=mix(b*(.93+.10*n3(q*9.+sd*7.)),c,.35);ro=.045;}\n'
+' else if(m==6){vec3 a=abs(n);vec2 f=a.z>.6?l.xy/hf:a.x>.6?vec2(l.y/hf.y,l.z/v1.z*2.-1.):vec2(l.x/hf.x,l.z/v1.z*2.-1.);float g2;c=wood((a.z>.6||a.y>a.x)?vec3(q.x,q.y+q.z,0.):vec3(q.y,q.z,0.),floor(f.y*2.+2.)*.37+sd,b,5.,g2);float fr=max(abs(f.x),abs(f.y));float gp=smoothstep(.03,.0,abs(fract(f.y*2.)-.0)*step(fr,.76))+smoothstep(.022,.0,abs(fr-.76));float dg=abs(f.x-f.y)*.7071;float br=step(dg,.15)*step(fr,.76);if(fr>.76||br>.5)c*=1.16;c*=1.-.65*clamp(gp,0.,1.)-.55*smoothstep(.02,.0,abs(dg-.15))*step(fr,.76);vec2 nl=abs(abs(f)-.88);c=mix(c,vec3(.12,.12,.13),smoothstep(.055,.035,length(nl)));if(fr<.76&&br<.5)n=normalize(n+vec3(0.));ro=.4;gl=.45;}\n'
+' else if(m==7){vec3 a=abs(n);vec2 f=a.z>.6?vP.xy:a.x>.6?vec2(vP.y,vP.z):vec2(vP.x,vP.z);f*=vec2(2.,4.);float rw=floor(f.y);f.x+=.5*mod(rw,2.);vec2 id=vec2(floor(f.x),rw),k=fract(f);vec2 e=min(k,1.-k)/vec2(1.,.52);float ed=min(e.x*1.0,e.y);float mo=smoothstep(.055,.085,ed);float t=h1(id+a.xy*7.);c=mix(vec3(.30,.285,.26)*(.8+.3*vn(vP.xy*40.+vP.z*31.)),b*(.62+.62*t)*(.75+.42*fb((f+id*3.1)*4.)),mo);n=normalize(n+vec3(vn(vP.xy*38.+vP.z*17.)-.5,vn(vP.yx*38.+9.)-.5,0.)*.24);ro=.6;gl=.25;}\n'
+' else if(m==8){c=b*(.72+.40*fb(vP.xy*2.3))*(.90+.18*vn(vP.xy*42.));vec2 j=abs(fract(vP.xy/2.+.25)-.5);c*=1.-.35*smoothstep(.492,.499,max(j.x,j.y));ro=.5;gl=.4;}\n'
+' else if(m==9){float e=max(abs(l.x)/hf.x,abs(l.y)/hf.y);float hot=v4.z;c=b*(.62+.20*(1.-e*e));add=b*(.05+hot*(2.3-1.1*e*e))+vec3(hot*.55)*exp(-e*e*3.);ro=.05;if(v5.x>.5){/* evenly lit: exactly the colour asked for, wherever the pane lies */vec3 y=min(b,vec3(.955)),A=2.35-2.25*y,B=.03-.52*y;add=(-B+sqrt(B*B+.4*A*y))/(1.6*A)*(.50+.50*n.z)*(1.-.10*smoothstep(.72,1.,e));c=b*.10*(1.-n.z);gl=1.-smoothstep(.86,.995,n.z);}}\n'
+' else if(m==10){vec3 d=-v;float R=1.;vec3 r1=refract(d,n,1./1.12);float hot=v4.z;vec3 cc=l;float fil=0.;for(int i=0;i<10;i++){vec3 s=n*1.+r1*(float(i)+.5)*.2;float a=abs(length(s.xy*vec2(1.,1.))-.0);float z=s.z-.12;float co=length(vec2(s.y+.035*sin(s.x*60.),z))+max(abs(s.x)-.34,0.);fil+=exp(-co*co*260.)*.26;float pst=length(vec2(abs(s.x)-.36,s.y))+max(z,0.)*2.;fil+=exp(-pst*pst*400.)*.10;}float ed=pow(1.-max(dot(n,v),0.),2.2);vec3 un=vec3(.055,.046,.038)*(.6+.6*n.z);c=mix(un,vec3(.42,.43,.45),ed*.55)+vec3(.50,.40,.26)*fil*(1.-hot);float hv=max(dot(n,v),0.);add=hot*(mix(vec3(.62,.20,.030),vec3(1.05,.55,.15),pow(hv,1.4))+vec3(1.5,1.12,.62)*(fil*1.6+exp(-dot(l.xy,l.xy)*4.6)*.95));ro=.0;sp=.05;}\n'
+' else if(m==11){c=marble(q,sd,b);ro=.035;}\n'
+' else if(m==12){float nv=max(dot(n,v),0.);vec3 r1=refract(-v,n,1./1.5);float ln=-2.*dot(r1,n);vec3 p2=n+r1*ln,n2=p2;vec3 g=b;c=vec3(0.);float a=0.;vec3 s0;float sw=0.;for(int i=0;i<8;i++){vec3 u=mix(n,p2,(float(i)+.5)/8.);float t=sd*20.;u.xy=vec2(u.x*cos(t)-u.y*sin(t),u.x*sin(t)+u.y*cos(t));u.yz=vec2(u.y*.8-u.z*.6,u.y*.6+u.z*.8);float an=u.x*2.7+t,y=u.y*cos(an)+u.z*sin(an);sw+=exp(-y*y*120.)*smoothstep(.92,.5,length(u))*.36;}float ga=pow(max(dot(n2,-uL),0.),2.6)*.95+pow(max(dot(n2,-uL),0.),9.)*1.6;c=mix(g*.42,mix(vec3(.93,.90,.84),g*1.3+.10,.62)*.62,clamp(sw,0.,1.)*.74);add=pow(g,vec3(.6))*ga*.42+g*.05;ro=.0;}\n'
/* liquid in a tube: brighter towards the lit side, a curved surface on top */
+' else if(m==13){float x=l.x/hf.x;if(v5.x>.5){vec2 k=vec2(l.x,l.y+hf.y-hf.x);if(k.y<0.&&length(k)>hf.x)discard;if(k.y<0.)x=length(k)/hf.x*(l.x<0.?-1.:1.);}n=normalize(vec3(x*.9,0.,sqrt(max(.02,1.-x*x*.8))));c=b*(.55+.35*sqrt(max(0.,1.-x*x)));add=b*(.10+.42*smoothstep(-.2,.95,x)*sqrt(max(0.,1.-x*x*.9)))+b*.18*smoothstep(.055,.0,abs(l.y-(hf.y-.035-.06*x*x*v5.y)))*v5.y;ro=.10;sp=.02;}\n'
+' else if(m==15){float h=v1.z;vec3 a=abs(n);c=b*(.85+.2*vn(vP.xy*9.));if(a.z<.6){vec2 f=vec2(a.x>.6?l.y/hf.y:l.x/hf.x,l.z);float cols=4.,rw=8.;vec2 g=vec2((f.x*.5+.5)*cols,f.y*rw),k=abs(fract(g)-.5);float wi=smoothstep(.36,.31,k.x)*smoothstep(.34,.28,k.y)*step(.35,f.y*rw)*step(f.y,h-.07);float lit=step(.62,h1(floor(g)+floor(sd*50.)+a.x*7.));c=mix(c,vec3(.020,.030,.045),wi);add=vec3(1.,.66,.28)*wi*lit*.55;gl=mix(.5,1.6,wi);ro=mix(.35,.03,wi);}else{float e=max(abs(l.x)/hf.x,abs(l.y)/hf.y);c*=1.-.35*smoothstep(.035,.0,abs(e-.84));ro=.3;gl=.6;}}\n'
+' else if(m==16){c=b*(.80+.32*fb(vP.xy*5.+sd))*(.86+.26*vn(vP.xy*46.));n=normalize(n+vec3(vn(vP.xy*30.)-.5,vn(vP.xy*30.+40.)-.5,0.)*.34+vec3(0.,cos(vP.y*22.+3.*fb(vP.xy*2.))*.07,0.));ro=.7;gl=.15;}\n'
+' else if(m==18){float e=length(l.xy)/hf.x;n=normalize(vec3(-l.xy/hf.x*(1.15*smoothstep(1.,.86,e))+l.xy/hf.x*2.2*smoothstep(.86,1.,e),1.));c=wood(q,sd,b,7.,gl)*mix(.10,1.,smoothstep(.62,1.,e));gl*=.35;ro=.3;}\n'
/* plastic, baize, dice */
+' else if(m==19){c=b*(.94+.08*n3(q*11.+sd*7.));ro=.06;}\n'
+' else if(m==20){float f=vn(vP.xy*62.)*.55+vn(vP.xy*130.+7.)*.45;c=b*(.66+.55*f)*(.90+.2*fb(vP.xy*1.7));n=normalize(n+vec3(vn(vP.xy*88.)-.5,vn(vP.xy*88.+40.)-.5,0.)*.30);ro=.8;gl=.06;}\n'
+' else if(m==21){vec3 e=vec3(l.xy/hf,l.z/v1.z*2.-1.),a=abs(e);float N=v5.x,k=e.z>0.?N:7.-N;vec2 f;float F1=mod(N,3.)+1.;if(F1==N||F1==7.-N)F1=mod(F1,6.)+1.;if(a.z>max(a.x,a.y))f=l.xy/hf;else if(a.y>a.x){f=vec2(l.x/hf.x,l.z/v1.z*2.-1.);k=e.y<0.?F1:7.-F1;}else{f=vec2(l.y/hf.y,l.z/v1.z*2.-1.);float F2=6.;for(float i=1.;i<7.;i+=1.)if(i!=N&&i!=7.-N&&i!=F1&&i!=7.-F1){F2=i;break;}k=e.x>0.?F2:7.-F2;}\n'
+'  float d=9.;if(N<.5)k=-1.;vec2 g=abs(f);if(k>0.&&mod(k,2.)>.5)d=length(f);if(k>1.5){d=min(d,min(length(f-vec2(.5,.5)),length(f+vec2(.5,.5))));}if(k>3.5)d=min(d,min(length(f-vec2(.5,-.5)),length(f+vec2(.5,-.5))));if(k>5.5)d=min(d,min(length(f-vec2(.5,0.)),length(f+vec2(.5,0.))));float pr=k<1.5?.24:.165,pp=smoothstep(pr,pr-.045,d);c=mix(v5.y>.5?b*(.94+.08*n3(q*11.+sd*7.)):bone(q,sd,b),v5.y>.5?vec3(.80,.77,.68):k<1.5?vec3(.50,.02,.02):vec3(.018,.015,.014),pp);gl=1.-.4*pp;ro=.06;}\n'
/* a coloured lamp glass, ribbed inside; lit says how strongly it burns */
+' else if(m==22){vec2 u=uBall>.5?l.xy:l.xy/hf;float R2=max(abs(u.x),abs(u.y)),R1=length(u),k=uBall>.5||v1.w>min(hf.x,hf.y)-.01?R1:R2,hot=v4.z,rb=.5+.5*cos(R1*34.);c=b*(.16+.16*rb+.10*k);add=b*hot*(1.05+.40*rb)*(1.22-.55*k*k)+(b*.5+vec3(.5))*hot*.55*exp(-k*k*5.)+b*.025;ro=.03;sp=.05;}\n'
+' else if(m==23){float g=vn(vP.xy*17.+vP.z*9.),g2=vn(vP.xy*41.+vP.z*23.);c=b*(.45+.75*g)*(.55+.85*g2)*(.8+.45*fb(vP.xy*3.));n=normalize(n+vec3(vn(vP.xy*15.+vP.z*11.)-.5,vn(vP.xy*15.+40.+vP.z*11.)-.5,0.)*1.05+vec3(vn(vP.xy*39.)-.5,vn(vP.xy*39.+20.)-.5,0.)*.55);ro=.8;gl=.05;}\n'
+' else if(m==24){float g=n3(vec3(l.xy*26.,l.z*7.)+sd*7.),g2=n3(vec3(l.xy*62.,l.z*13.)+3.),nv=1.-max(dot(n,v),0.);c=b*(.42+.66*g)*(.62+.72*g2)*(1.+.55*nv*nv);n=normalize(n+vec3(g2-.5,n3(vec3(l.xy*62.,l.z*13.)+31.)-.5,g-.5)*.75);ro=.75;gl=.10;}\n'
+' else if(m==17){c=b;met=1.;n=normalize(n+vec3(vn(vP.xy*24.)-.5,vn(vP.xy*24.+7.)-.5,0.)*.06);ro=.13;}\n'
/* cut-in lettering */
+' float ink=0.;if(v4.x>=0.&&(up||(uBall>.5&&n.z>.2))){float z=min(v1.x,uBall>.5?v1.x*2.:v1.y)*v4.y;vec2 u=(uBall>.5?l.xy*v1.x:l.xy)/z;u=vec2(u.x+.5,.5-u.y);vec2 dx=dFdx(u),dy=dFdy(u);if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.){vec4 k=letter(u,dx,dy,v4.x);vec2 e=max(vec2(1.5)/uAt.z,vec2(length(dx),length(dy))*.8);vec2 g=vec2(letter(u+vec2(e.x,0.),dx,dy,v4.x).a-letter(u-vec2(e.x,0.),dx,dy,v4.x).a,-(letter(u+vec2(0.,e.y),dx,dy,v4.x).a-letter(u-vec2(0.,e.y),dx,dy,v4.x).a));ink=k.a;float cut=v5.w>.5?0.:1.;n=normalize(n+vec3(g,0.)*1.15*cut);vec3 kc=ink>.002?pow(k.rgb/k.a,vec3(2.2)):vec3(0.);c=mix(c,kc,ink*.985);add*=1.-ink*(m==9||m==10?0.:m==22?.96:.9);met*=1.-ink;gl*=1.-.4*ink;}}\n'
+' float sh,ao;vec3 ir=irr(vP,n,sh,ao);float lo=.5-.5*n.z;ir+=vec3(.20,.125,.075)*lo*(.4+.6*ao)*uNt;vec3 r=reflect(-v,n);float nv=max(dot(n,v),0.),F=sp+(1.-sp)*pow(1.-nv,5.);vec3 rf=r.z>0.?room(r,ro):mix(room(vec3(r.xy,0.),.3),vec3(.10,.062,.038)*1.6,smoothstep(0.,-.12,r.z));float oc=mix(.35,1.,clamp(ao*1.5,0.,1.))*mix(.50,1.,sh);\n'
/* flat tops only show a hint of the window, so figures never drown in glare */
+' vec3 col;if(met>.0){vec3 mc=c*(rf*.80*mix(.45,1.,sh)+ir*.30);col=mix(c*ir+rf*F*gl*oc*.8,mc,met);}else col=c*ir*(1.-F*.8)+rf*F*gl*oc*.90*(uBall<.5||uBall>1.5?mix(1.,.28,smoothstep(.95,.995,n.z)):1.);col+=add;\n'
/* chosen or pointed at: the edge catches a gold light */
+' if(v4.z!=0.&&m!=9&&m!=10&&m!=22){float e=uBall>.5?pow(1.-nv,2.):v1.w>min(hf.x,hf.y)-.005?smoothstep(.88,1.,length(l.xy)/min(hf.x,hf.y)):smoothstep(.82,1.,max(abs(l.x)/hf.x,abs(l.y)/hf.y));float g=abs(v4.z);vec3 hc=v4.z>0.?vec3(1.9,1.12,.26):vec3(1.9,.14,.08);col+=hc*g*(e*.62+(n.z<.5?.09:.0))+col*hc*g*.16;}\n'
+' float al=1.;if(v5.z>.01){float ed=uBall>.5?1.-nv:pow(clamp(max(abs(l.x)/hf.x,0.),0.,1.),3.);if(m==14){float x=l.x/hf.x,f=pow(clamp(abs(x),0.,1.),7.);col=vec3(.62,.74,.80)*f*.36+rf*(.05+F)*1.05+vec3(.9)*smoothstep(.10,.0,abs(x+.56))*.34*smoothstep(hf.y,hf.y-.35,abs(l.y));al=clamp(f*.40+.05,0.,1.);}else if(m==3){al=0.;col=rf*F*.9+b*v5.x+b*.10*pow(clamp(max(abs(l.x)/hf.x,abs(l.y)/hf.y),0.,1.),6.);}else{al=v5.z;col=col*al+rf*F*.8;}}\n'
+' o=vec4(film(col),1.)*1.;if(v5.z>.01)o=vec4(film(col),al);}';
var VP0=HD+VC+'in vec4 a0;uniform vec4 uBx;out vec3 vP;void main(){vP=vec3(a0.xy*80.,0.);gl_Position=put(vP);}';
/* the table: 0 walnut 1 linen 2 slate 3 leather 4 concrete 5 felt   and for some games 6 lawn 7 road 8 wall.  uRd: half the road's width, lanes, how far it has rolled by, - */
var FP=HD+NZ+LT+'in vec3 vP;out vec4 o;uniform sampler2D uX;uniform vec4 uV,uRd;uniform int uTb;\n'
+'vec3 lawn(vec2 w,out vec3 n){float a=vn(vec2(w.x*.40+vn(w*.045)*5.,w.y*.105)),b=vn(vec2(w.x*.82-vn(w*.06+9.)*5.,w.y*.21)+30.),k=fb(w*.0075);n=normalize(vec3((vn(w*.55)-.5)*1.1,(a-.5)*.55,1.5));return mix(vec3(.012,.040,.006),vec3(.085,.175,.028),clamp(a*.62+b*.52-.08,0.,1.))*(.55+.75*k);}\n'
+'void main(){vec2 w=vP.xy*uM.w;vec3 n=vec3(0.,0.,1.),c;float gl=.3;\n'
+' if(uTb==1){vec2 t=(w+vec2(sin(w.y*.013)*2.,sin(w.x*.011)*2.))/2.5;vec2 id=floor(t),f=fract(t)-.5;float ov=mod(id.x+id.y,2.),tw=ov>.5?f.y:f.x,al=ov>.5?f.x:f.y;float th=ov>.5?h1(vec2(id.y,1.)):h1(vec2(id.x,2.));float ht=sqrt(max(0.,1.-tw*tw*3.6))*(1.-al*al*1.4);n=normalize(vec3((ov>.5?vec2(al*1.1,tw*1.7):vec2(tw*1.7,al*1.1))*.5,1.));c=vec3(.215,.188,.148)*(.70+.42*th)*(.42+.62*ht)*(.85+.3*fb(w*.012));gl=0.;}\n'
+' else if(uTb==2){c=vec3(.036,.040,.046)*(.75+.5*fb(w*.010))*(.85+.3*vn(w*.55));n=normalize(vec3(fb(w*.05)-.5,fb(w*.05+30.)-.5,3.));gl=.45;}\n'
+' else if(uTb==4){c=vec3(.150,.146,.138)*(.72+.45*fb(w*.012))*(.88+.22*vn(w*.8));n=normalize(vec3(vn(w*.4)-.5,vn(w*.4+9.)-.5,4.));gl=.15;}\n'
+' else if(uTb==5){vec3 f=texture(uX,w/330.).rgb;c=vec3(.012,.075,.070)*(.45+3.2*dot(f,vec3(.33)));n=normalize(vec3(vn(w*.9)-.5,vn(w*.9+40.)-.5,2.2));gl=0.;}\n'
+' else if(uTb==3){vec2 t=w/300.;vec3 f=texture(uX,t).rgb;float a=dot(f,vec3(.33)),e=1.4/300.;n=normalize(vec3((a-texture(uX,t+vec2(e,0.)).g)*5.,(a-texture(uX,t+vec2(0.,e)).g)*5.,1.));c=vec3(.042,.020,.013)*(.35+1.7*a);gl=.32;}\n'
+' else if(uTb==6){c=lawn(w,n);gl=.03;}\n'
+' else if(uTb==7){vec2 p=vec2(vP.x,vP.y+uRd.z);float ax=abs(p.x),hw=uRd.x,lw=2.*hw/uRd.y,f=fwidth(p.x)+.004;if(ax>hw+.13){c=lawn(p*uM.w,n);c*=1.-.45*smoothstep(.25,.0,ax-hw-.13);gl=.03;}else if(ax>hw){float k=step(.5,fract(p.y/.62));c=mix(vec3(.50,.035,.025),vec3(.62,.60,.55),k)*(.72+.4*fb(p*5.));c*=1.-.5*smoothstep(.02,.0,abs(fract(p.y/.31+.5)-.5)*.31);gl=.3;}\n'
+'  else{float g=vn(p*46.),l=fract((p.x+hw)/lw)-.5;c=vec3(.050,.050,.054)*(.66+.55*fb(p*1.4))*(.62+.72*g)+vec3(.080)*step(.66,h1(floor(p*36.)+3.))*smoothstep(.24,.12,length(fract(p*36.)-.5-.34*(vec2(h1(floor(p*36.)),h1(floor(p*36.)+7.7))-.5)));c*=1.-.30*exp(-pow((abs(l)-.23)/.075,2.));c*=1.-.55*smoothstep(.018,.004,abs(p.x-.31*sin(p.y*.55)-.12*vn(vec2(p.y*3.,1.))))*step(.62,vn(vec2(p.y*.35,4.)));n=normalize(vec3(g-.5,vn(p*46.+9.)-.5,2.6));gl=.12;float d=(.5-abs(l))*lw,wr=.62+.5*vn(p*19.);float mk=smoothstep(.024+f,.024,d)*step(fract(p.y/1.25),.52)*step(ax,hw-.25*lw);mk=max(mk,smoothstep(.022+f,.022,abs(ax-hw+.075)));c=mix(c,vec3(.60,.59,.54),clamp(mk*wr,0.,1.));}}\n'
+' else if(uTb==8){vec2 p=vec2(w.x,w.y+uRd.z*uM.w);c=vec3(.255,.335,.375)*(.86+.22*fb(p*.010))*(.955+.07*vn(p*.42));n=normalize(vec3(vn(p*.30)-.5,vn(p*.30+9.)-.5,7.));gl=.10;}\n'
+' else{vec2 t=w/760.+.31;vec3 s=pow(texture(uX,t*vec2(1.,2.)).rgb,vec3(2.2));c=mix(vec3(.040,.0185,.0095),vec3(dot(s,vec3(.33)))*vec3(1.35,.74,.41),.38)*1.12;}\n'
+' float sh,ao;vec3 ir=irr(vP,n,sh,ao);vec2 z=(gl_FragCoord.xy/uV.xy-.5)*vec2(uV.x/uV.y,1.);z/=max(1.,uV.x/uV.y*.62);float pool=1./(1.+dot(z-vec2(-.08,.10),z-vec2(-.08,.10))*2.6);vec3 v=normalize(uE-vP),r=reflect(-v,n);float F=.03+.7*pow(1.-max(v.z,0.),5.);vec3 col=c*ir+min(room(r,.5),vec3(.8))*F*gl*mix(.4,1.,sh);o=vec4(film(col*mix(.24,1.08,pool*pool)),1.);}';
var VQ=HD+'in vec4 a0;out vec2 vU;void main(){vU=a0.xy*.5+.5;gl_Position=vec4(a0.xy,0.,1.);}';
var FSHOW=HD+'in vec2 vU;out vec4 o;uniform sampler2D uX;uniform vec4 uV;void main(){vec3 c=pow(max(texture(uX,vU*uV.zw).rgb,0.),vec3(1./2.2));o=vec4(c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,1.);}';
var FCOPY=HD+'in vec2 vU;out vec4 o;uniform sampler2D uX;uniform vec4 uV;void main(){o=vec4(texture(uX,vU*uV.zw).rgb,1.);}';

/* ------------------------------------------------ WebGL */
var AT=['a0','a1','i0','i1','i2','i3','i4','i5'],NI=24;
function prog(v,f,n){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(s){var h=gl.createShader(s[0]);gl.shaderSource(h,s[1]);gl.compileShader(h);gl.attachShader(p,h);p['s'+s[0]]=h});AT.forEach(function(a,i){gl.bindAttribLocation(p,i,a)});gl.linkProgram(p);p.n=n;return p}
function rdy(p){if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(p.n+': '+(gl.getShaderInfoLog(p['s'+gl.FRAGMENT_SHADER])||gl.getShaderInfoLog(p['s'+gl.VERTEX_SHADER])||gl.getProgramInfoLog(p)));var o={p:p},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var u=gl.getActiveUniform(p,i).name.replace('[0]','');o[u]=gl.getUniformLocation(p,u)}return o}
function buf(d,t){var b=gl.createBuffer();gl.bindBuffer(t||gl.ARRAY_BUFFER,b);gl.bufferData(t||gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b}
function par(a,b,w){gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,a);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,b);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w)}
function tx(fmt,w,h,o){o=o||{};var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,o.m||1,fmt,w,h);par(o.min||gl.LINEAR,o.mag||gl.LINEAR,gl.CLAMP_TO_EDGE);return t}
function fbo(c,d){var f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);if(c)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,c,0);if(d)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,d,0);return f}
function blank(c){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(c));return t}
function aniso(){var e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}
var SH={};
function geo(k,v,ix,st,at,un){var o=SH[k]={n:ix.length,un:un||1,a:[]};o.v=gl.createVertexArray();gl.bindVertexArray(o.v);buf(v);at.forEach(function(q,i){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,q[0],q[1],q[2],st,q[3])});buf(ix,gl.ELEMENT_ARRAY_BUFFER);o.ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,o.ib);for(var i=0;i<6;i++){gl.enableVertexAttribArray(2+i);gl.vertexAttribPointer(2+i,4,gl.FLOAT,false,NI*4,i*16);gl.vertexAttribDivisor(2+i,1)}gl.bindVertexArray(null);return o}
function shapes(){
 /* the block */
 [['b',7],['d',15]].forEach(function(q){var M=q[1],v=[],ix=[],n=(M+1)*4,i,k,pr=[[0,1,0],[1,1,0]];for(i=1;i<=5;i++){var a=i/5*Math.PI/2;pr.push([1,Math.cos(a),Math.sin(a)])}
  pr.forEach(function(p){[[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]].forEach(function(c){for(k=0;k<=M;k++){var t=(c[2]+k/M*90)*Math.PI/180;v.push(c[0],c[1],Math.cos(t),Math.sin(t),p[0],p[1],p[2])}})});
  for(k=0;k<pr.length-1;k++)for(i=0;i<n;i++){var j=(i+1)%n;ix.push(k*n+i,k*n+j,k*n+n+i,k*n+j,k*n+n+j,k*n+n+i)}var c=v.length/7,b=(pr.length-1)*n;v.push(0,0,0,0,1,0,1);for(i=0;i<n;i++)ix.push(c,b+i,b+(i+1)%n);
  /* an underside, for things lying on their side or turning over */
  var e=v.length/7;for(i=0;i<n;i++){v.push(v[i*7],v[i*7+1],v[i*7+2],v[i*7+3],0,1,0)}v.push(0,0,0,0,0,0,-.0001);for(i=0;i<n;i++)ix.push(e+n,e+(i+1)%n,e+i);
  geo(q[0],new Float32Array(v),new Uint16Array(ix),28,[[4,gl.FLOAT,false,0],[3,gl.FLOAT,false,16]])});
 var A=40,B=24,v=[],ix=[],i,j;for(j=0;j<=B;j++)for(i=0;i<=A;i++){var t=Math.PI*j/B,f=2*Math.PI*i/A,x=Math.sin(t)*Math.cos(f),y=Math.sin(t)*Math.sin(f),z=Math.cos(t);v.push(x,y,z,x,y,z)}for(j=0;j<B;j++)for(i=0;i<A;i++){var a=j*(A+1)+i,b=a+A+1;ix.push(a,b,a+1,a+1,b,b+1)}
 geo('s',new Float32Array(v),new Uint16Array(ix),24,[[3,gl.FLOAT,false,0],[3,gl.FLOAT,false,12]]);SH.s.ball=1;if(qm)queen(qm)}
/* other shapes.  lathe: turned from a profile of [radius, height]; prism: the same with flat sides; quads: any flat faces */
function mesh(k,v,ix){var o=geo(k,new Float32Array(v),new Uint16Array(ix),24,[[3,gl.FLOAT,false,0],[3,gl.FLOAT,false,12]]);o.ball=1;o.cut=1;return o}
function lathe(k,p,N){N=N||36;var v=[],ix=[],S=[],i,j;for(i=0;i<p.length-1;i++){var dx=p[i+1][0]-p[i][0],dz=p[i+1][1]-p[i][1],l=Math.hypot(dx,dz)||1;S.push([dz/l,-dx/l])}function nm(a,b){if(!b||a[0]*b[0]+a[1]*b[1]<.78)return a;var x=a[0]+b[0],z=a[1]+b[1],l=Math.hypot(x,z);return[x/l,z/l]}
 for(i=0;i<S.length;i++)[[p[i],nm(S[i],S[i-1])],[p[i+1],nm(S[i],S[i+1])]].forEach(function(q){for(j=0;j<=N;j++){var a=2*Math.PI*j/N,c=Math.cos(a),s=Math.sin(a);v.push(q[0][0]*c,q[0][0]*s,q[0][1],q[1][0]*c,q[1][0]*s,q[1][1])}});
 for(i=0;i<S.length;i++)for(j=0;j<N;j++){var a=i*2*(N+1)+j,b=a+N+1;ix.push(a,a+1,b,a+1,b+1,b)}return mesh(k,v,ix)}
function quads(k,Q){var v=[],ix=[];Q.forEach(function(q){var a=q[0],n=norm(cross([q[1][0]-a[0],q[1][1]-a[1],q[1][2]-a[2]],[q[2][0]-a[0],q[2][1]-a[1],q[2][2]-a[2]])),b=v.length/6;q.forEach(function(p){v.push(p[0],p[1],p[2],n[0],n[1],n[2])});for(var i=1;i<q.length-1;i++)ix.push(b,b+i,b+i+1)});return mesh(k,v,ix)}
function prism(k,n,p,rot){var Q=[],i,j;function at(r,z,j){var a=rot+2*Math.PI*j/n;return[r*Math.cos(a),r*Math.sin(a),z]}for(j=0;j<n;j++)for(i=0;i<p.length-1;i++)Q.push([at(p[i][0],p[i][1],j),at(p[i][0],p[i][1],j+1),at(p[i+1][0],p[i+1][1],j+1),at(p[i+1][0],p[i+1][1],j)]);var t=[],e=p[p.length-1];if(e[0]>.001){for(j=0;j<n;j++)t.push(at(e[0],e[1],j));Q.push(t)}return quads(k,Q)}
var GP=[[1,0],[1,.30],[.975,.345],[.93,.36]];
var MAKE={
 pawn:function(k){lathe(k,[[0,0],[.40,0],[.42,.03],[.42,.09],[.38,.13],[.33,.15],[.33,.18],[.27,.23],[.19,.32],[.145,.44],[.13,.56],[.135,.60],[.235,.625],[.245,.655],[.20,.685],[.15,.70],[.19,.745],[.222,.80],[.23,.865],[.215,.93],[.17,.985],[.10,1.02],[0,1.032]])},
 man:function(k){lathe(k,[[0,0],[.47,0],[.495,.025],[.5,.06],[.5,.15],[.485,.185],[.45,.20],[.405,.20],[.39,.18],[.365,.18],[.35,.20],[.265,.20],[.245,.175],[.215,.175],[.195,.195],[.10,.205],[0,.208]],48)},
 cup:function(k){lathe(k,[[0,0],[.5,0],[.5,.05],[.47,.08],[0,.08]])},
 /* leather dice cup standing on its mouth, and a counter bell */
 dcup:function(k){lathe(k,[[0,0],[.485,0],[.50,.02],[.50,.07],[.475,.085],[.455,.40],[.425,.82],[.42,.88],[.385,.93],[.36,.93],[.35,.90],[0,.895]],44)},
 bell:function(k){lathe(k,[[0,0],[.5,0],[.505,.03],[.47,.06],[.46,.16],[.42,.30],[.33,.44],[.20,.53],[.07,.565],[.06,.60],[0,.605]],44)},
 con:function(k){lathe(k,[[.5,0],[.03,.96],[0,1]],24)},
 cyl:function(k){lathe(k,[[0,0],[.47,0],[.5,.03],[.5,.97],[.47,1],[0,1]],30)},
 hat:function(k){lathe(k,[[0,0],[.5,0],[.52,.03],[.5,.07],[.33,.10],[.30,.16],[.30,.62],[.33,.70],[.31,.73],[0,.73]],36)},
 roc:function(k){lathe(k,[[0,0],[.15,0],[.17,.05],[.12,.08],[.20,.16],[.25,.34],[.25,.50],[.20,.70],[.12,.86],[.04,.97],[0,1]],30)},
 tor:function(k){torus(k,.36,.125,44,18)},rng:function(k){torus(k,.5,.030,56,10)},rim:function(k){torus(k,.445,.055,60,14)},
 hx:function(k){prism(k,6,[[.98,0],[.98,.17],[.93,.225],[.88,.24]],Math.PI/6)},
 /* a piece of a wheel, pointing up the page: w24, w37 and w54 make a full turn with that many */
 w24:function(k){wedge(k,24,.40)},w37:function(k){wedge(k,37,.62)},w54:function(k){wedge(k,54,.48)},
 /* a roulette bowl with its ball track, and the raised middle of the wheel */
 bowl:function(k){lathe(k,[[.5,0],[.5,.125],[.492,.142],[.478,.148],[.462,.142],[.452,.120],[.425,.085],[.402,.060],[.390,.030],[.388,.004],[0,.004]],72)},
 dish:function(k){lathe(k,[[.5,.02],[.49,.045],[.44,.052],[.36,.060],[.25,.085],[.15,.125],[.12,.135],[0,.137]],60)},
 /* a star with a ridge along every point, and a cut stone lying on its table */
 star:function(k){var Q=[],i,p=[];for(i=0;i<10;i++){var a=Math.PI/2+i*Math.PI/5,r=i%2?.42:1;p.push([r*Math.cos(a),r*Math.sin(a)])}for(i=0;i<10;i++){var q=p[i],s=p[(i+1)%10];Q.push([[q[0],q[1],0],[s[0],s[1],0],[s[0],s[1],.14],[q[0],q[1],.14]]);Q.push([[q[0],q[1],.14],[s[0],s[1],.14],[0,0,.46]])}quads(k,Q)},
 gem:function(k){prism(k,8,[[.55,0],[1,.42],[1,.50],[.62,.72]],Math.PI/8)},
 /* flat shapes with three to twelve sides, a needle, a gear, a piece of cloth in the wind */
 g3:function(k){prism(k,3,GP,Math.PI/2)},g4:function(k){prism(k,4,GP,Math.PI/2)},g5:function(k){prism(k,5,GP,Math.PI/2)},g6:function(k){prism(k,6,GP,Math.PI/2)},g7:function(k){prism(k,7,GP,Math.PI/2)},g8:function(k){prism(k,8,GP,Math.PI/8)},g9:function(k){prism(k,9,GP,Math.PI/2)},g10:function(k){prism(k,10,GP,Math.PI/2)},
 ndl:function(k){quads(k,[[[-.5,0,.0],[.5,0,.0],[0,0,.5]],[[-.5,0,0],[0,0,.5],[0,1,.12],[0,1,0]],[[.5,0,0],[0,1,0],[0,1,.12],[0,0,.5]]])},
 gear:function(k){var Q=[],p=[],n=14,i;for(i=0;i<n;i++)[[.0,.80],[.22,.80],[.34,1],[.66,1],[.78,.80]].forEach(function(q){var a=2*Math.PI*(i+q[0])/n;p.push([q[1]*Math.cos(a),q[1]*Math.sin(a)])});for(i=0;i<p.length;i++){var a=p[i],b=p[(i+1)%p.length];Q.push([[a[0],a[1],0],[b[0],b[1],0],[b[0],b[1],.26],[a[0],a[1],.26]]);Q.push([[a[0],a[1],.26],[b[0],b[1],.26],[b[0]*.6,b[1]*.6,.30],[a[0]*.6,a[1]*.6,.30]]);Q.push([[a[0]*.6,a[1]*.6,.30],[b[0]*.6,b[1]*.6,.30],[0,0,.30]])}quads(k,Q)},
 clo:function(k){var v=[],ix=[],A=48,N=10,i,j;function z(x,y){return .085+.055*Math.sin(x*11.5+y*2.2)*(.35+.65*(x+.5))+.018*Math.sin(x*23+y*5)}for(j=0;j<=N;j++)for(i=0;i<=A;i++){var x=i/A-.5,y=(j/N-.5),e=.004,a=(z(x+e,y)-z(x-e,y))/(2*e),b=(z(x,y+e)-z(x,y-e))/(2*e),l=Math.hypot(a,b,1);v.push(x,y,z(x,y),-a/l,-b/l,1/l)}for(j=0;j<N;j++)for(i=0;i<A;i++){var p=j*(A+1)+i;ix.push(p,p+1,p+A+2,p,p+A+2,p+A+1)}mesh(k,v,ix)},
 hxb:function(k){prism(k,6,[[.985,0],[.985,.05],[.95,.07]],Math.PI/6)},
 hou:function(k){var a=.5,b=.42,h=.46,t=.86,e=.05;quads(k,[[[-a,-b,0],[a,-b,0],[a,-b,h],[-a,-b,h]],[[a,-b,0],[a,b,0],[a,b,h],[a,0,t],[a,-b,h]],[[a,b,0],[-a,b,0],[-a,b,h],[a,b,h]],[[-a,b,0],[-a,-b,0],[-a,-b,h],[-a,0,t],[-a,b,h]],[[-a-e,-b-e,h-.05],[a+e,-b-e,h-.05],[a+e,0,t+.03],[-a-e,0,t+.03]],[[a+e,b+e,h-.05],[-a-e,b+e,h-.05],[-a-e,0,t+.03],[a+e,0,t+.03]]])},
 /* one cell of a plate with a round hole */
 cel:function(k){var v=[],ix=[],N=56,R=.405,z=.20,j;function row(f,n){for(j=0;j<=N;j++){var a=2*Math.PI*j/N,c=Math.cos(a),s=Math.sin(a),p=f(c,s),q=n(c,s);v.push(p[0],p[1],p[2],q[0],q[1],q[2])}}var up=function(){return[0,0,1]};
  row(function(c,s){var m=.5/Math.max(Math.abs(c),Math.abs(s));return[c*m,s*m,z]},up);row(function(c,s){return[c*(R+.045),s*(R+.045),z]},up);row(function(c,s){return[c*(R+.045),s*(R+.045),z]},function(c,s){return[-c*.35,-s*.35,.93]});row(function(c,s){return[c*(R+.008),s*(R+.008),z-.035]},function(c,s){return[-c*.85,-s*.85,.5]});row(function(c,s){return[c*(R+.008),s*(R+.008),z-.035]},function(c,s){return[-c,-s,0]});row(function(c,s){return[c*R,s*R,0]},function(c,s){return[-c,-s,0]});
  [0,2,4].forEach(function(r){for(j=0;j<N;j++){var a=r*(N+1)+j,b=a+N+1;ix.push(a,a+1,b,a+1,b+1,b)}});mesh(k,v,ix)}};
/* a slice of a round cake: p7 is a seventh of it, pointing up the page */
for(var pn=2;pn<=60;pn++)(function(n){MAKE['p'+n]=function(k){wedge(k,n,.02)}})(pn);
function wedge(k,n,r0,h){var v=[],ix=[],M=Math.max(2,Math.ceil(72/n)),g=Math.PI/n*.985,i;function at(r,a,z,x,y,w){v.push(r*Math.sin(a),r*Math.cos(a),z,x,y,w);return v.length/6-1}
 for(i=0;i<=M;i++){var a=-g+2*g*i/M;at(r0,a,1,0,0,1);at(1,a,1,0,0,1);at(1,a,1,Math.sin(a),Math.cos(a),0);at(1,a,0,Math.sin(a),Math.cos(a),0)}for(i=0;i<M;i++){var b=i*4;ix.push(b,b+4,b+1,b+1,b+4,b+5,b+2,b+6,b+3,b+3,b+6,b+7)}
 [-1,1].forEach(function(s){var a=s*g,x=s*Math.cos(a),y=-s*Math.sin(a),b=at(r0,a,0,x,y,0);at(1,a,0,x,y,0);at(1,a,1,x,y,0);at(r0,a,1,x,y,0);ix.push(b,b+1,b+2,b,b+2,b+3)});return mesh(k,v,ix)}
function torus(k,R,r,A,B){var v=[],ix=[],i,j;for(i=0;i<=A;i++)for(j=0;j<=B;j++){var a=2*Math.PI*i/A,b=2*Math.PI*j/B,c=Math.cos(b),n=[Math.cos(a)*c,Math.sin(a)*c,Math.sin(b)];v.push(Math.cos(a)*R+n[0]*r,Math.sin(a)*R+n[1]*r,n[2]*r+r,n[0],n[1],n[2])}for(i=0;i<A;i++)for(j=0;j<B;j++){var p=i*(B+1)+j,q=p+B+1;ix.push(p,q,p+1,q,q+1,p+1)}return mesh(k,v,ix)}
/* the chess set's queen, for the Queens puzzle */
function queen(m){qm=m;geo('q',m.v,m.ix,10,[[3,gl.SHORT,false,0],[3,gl.BYTE,true,6]],1/16000);SH.q.ball=1;SH.q.cut=1}
function loadQueen(){if(qm||SH.q||loadQueen.b||typeof DecompressionStream==='undefined')return;loadQueen.b=1;fetch('real/ch-set.bin').then(function(r){if(!r.ok)throw 0;return new Response(r.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()}).then(function(a){if(!gl)return;var b=new Uint8Array(a),d=new DataView(a),n=d.getUint32(4,true),q=8,M=[],i,j,c;for(i=0;i<n;i++){M.push([d.getUint32(q,true),d.getUint32(q+4,true)]);q+=32}var P0=[],at=q+20;for(i=0;i<5;i++){P0.push(at);at+=d.getUint32(q+i*4,true)}
 M.forEach(function(m,k){var V=m[0],v=new ArrayBuffer(V*10),s=new Int16Array(v),y=new Int8Array(v),x;for(c=0;c<3;c++){x=0;for(j=0;j<V;j++){var z=b[P0[0]+c*V+j]|b[P0[1]+c*V+j]<<8;x+=z>>>1^-(z&1);s[j*5+c]=x}}P0[0]+=V*3;P0[1]+=V*3;for(c=0;c<3;c++){x=0;for(j=0;j<V;j++){x=x+b[P0[2]+c*V+j]&255;y[j*10+6+c]=x<<24>>24}}P0[2]+=V*3;P0[3]+=V;var ix=new Uint16Array(m[1]*3),hw=0,p=P0[4];for(j=0;j<ix.length;j++){var a=0,sh=0,e;do{e=b[p++];a|=(e&127)<<sh;sh+=7}while(e&128);ix[j]=hw-a;if(!a)hw++}P0[4]=p;if(k===4)queen({v:v,ix:ix})});API.ready&&API.ready();stir()}).catch(function(){})}
function setup(){
 if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))throw Error('no float targets');
 var l={t:prog(VT,FT,'block'),b:prog(VB,FT,'ball'),ts:prog(VS,FN,'block shadow'),bs:prog(VBS,FN,'ball shadow'),th:prog(VH(BLK),FH,'block height'),bh:prog(VH(BAL),FH,'ball height'),g:prog(VG,FG,'glow'),p:prog(VP0,FP,'table'),o:prog(VQ,FSHOW,'show'),c:prog(VQ,FCOPY,'copy')},i;for(i in l)P[i]=rdy(l[i]);
 K={};F={};SH={};K.q=gl.createVertexArray();gl.bindVertexArray(K.q);buf(new Float32Array([-1,-1,0,0,1,-1,0,0,-1,1,0,0,1,1,0,0]));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);K.gi=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,K.gi);for(i=0;i<2;i++){gl.enableVertexAttribArray(2+i);gl.vertexAttribPointer(2+i,4,gl.FLOAT,false,32,i*16);gl.vertexAttribDivisor(2+i,1)}gl.bindVertexArray(null);
 K.smp=gl.createSampler();[[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(q){gl.samplerParameteri(K.smp,q[0],q[1])});
 K.n=lv>2?768:lv>1?1024:2048;K.a=tx(gl.DEPTH_COMPONENT24,K.n,K.n,{min:gl.NEAREST,mag:gl.NEAREST});K.fa=fbo(null,K.a);K.b=tx(gl.DEPTH_COMPONENT24,K.n,K.n,{min:gl.NEAREST,mag:gl.NEAREST});K.fb=fbo(null,K.b);
 K.hn=1024;K.h=tx(gl.RGBA8,K.hn,K.hn,{m:6,min:gl.LINEAR_MIPMAP_LINEAR});K.hd=tx(gl.DEPTH_COMPONENT24,K.hn,K.hn,{min:gl.NEAREST,mag:gl.NEAREST});K.fh=fbo(K.h,K.hd);K.g=tx(gl.RGBA16F,192,192);K.fg=fbo(K.g);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);shapes();K.wood=blank([70,42,24,255]);K.felt=blank([110,110,110,255]);K.leather=blank([110,110,110,255]);[['wood','real/3-wood.webp'],['felt','real/3-felt.webp'],['leather','real/3-leather.webp']].forEach(function(q){var i=new Image();i.onload=function(){if(!gl)return;var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D);par(gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR,gl.MIRRORED_REPEAT);aniso();K[q[0]]=t;stir()};i.src=q[1]});atlas(true)}

/* ------------------------------------------------ lettering: every word, number or mark is drawn once and pressed into the tiles that use it */
var TX={c:null,q:null,n:0,ids:{},cell:0,gx:0,gy:0,dirty:false,seen:{}};
function atlas(again){if(!again&&TX.cell)return;var z=clamp(Math.ceil(S*dpr*Q*.95*(scn.tx||1)/32)*32,64,scn.tx>1?448:320),max=Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE)),g=Math.min(16,Math.floor(max/z));TX.cell=z;TX.gx=g;TX.gy=Math.min(z<=128?16:z<=192?11:8,Math.floor(max/z));TX.c=TX.c||D.createElement('canvas');TX.c.width=z*TX.gx;TX.c.height=z*TX.gy;TX.q=TX.c.getContext('2d',{willReadFrequently:true});TX.n=0;TX.ids={};TX.dirty=true}
function letter(t,font,col,fn){var k=t+'|'+font+'|'+col,i=TX.ids[k];if(i!=null)return i;if(TX.n>=TX.gx*TX.gy){TX.n=0;TX.ids={};TX.q.clearRect(0,0,TX.c.width,TX.c.height);TX.again=true}i=TX.ids[k]=TX.n++;var z=TX.cell,x=(i%TX.gx)*z,y=Math.floor(i/TX.gx)*z,q=TX.q;q.save();q.beginPath();q.rect(x,y,z,z);q.clip();q.clearRect(x,y,z,z);q.translate(x+z/2,y+z/2);q.scale(z/100,z/100);q.fillStyle=q.strokeStyle=col;q.lineCap=q.lineJoin='round';q.textAlign='center';q.textBaseline='alphabetic';
 if(fn)fn(q,t);else{var f=FONTS[font]||FONTS.num,s=f[1];q.font=f[0].replace('$',s);var w=q.measureText(t).width,mw=f[2]||88;if(w>mw){s*=mw/w;q.font=f[0].replace('$',s)}var m=q.measureText(t);q.fillText(t,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)}q.restore();TX.dirty=true;return i}
var FONTS={num:['700 $px "B3 Serif",Georgia,serif',86],let:['700 $px "B3 Serif",Georgia,serif',84],sans:['900 $px "DM Sans",Roboto,Arial,sans-serif',84]};
function upload(){TX.dirty=false;if(K.at)gl.deleteTexture(K.at);K.at=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,K.at);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,TX.c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);par(gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,4);aniso()}
var fonts=0;function font(){if(!W.FontFace||fonts)return;fonts=1;try{var f=new FontFace('B3 Serif','url(real/3-domine.woff2)',{weight:'400 700'});f.load().then(function(){D.fonts.add(f);fonts=2;if(gl){atlas(true);API.ready&&API.ready()}},function(){})}catch(e){}}

/* ------------------------------------------------ the camera: what lies on the table is exactly where the page has it */
function aim(){var d=1.75*Math.max(cw,ch,480)/S,k=scn.k==null?.36:scn.k,w=cw/S,h=ch/S;E=[0,-k*d,d];var X=2/w,Y=2/h,A=1/d,fr=1.6,B=1;
 /* x: X*(x-Ex)+X*Ex*w, w=1-z/d */
 var W0=[0,0,-A,1],r0=[X,0,X*E[0]*-A,0],r1=[0,Y,Y*E[1]*-A,0],r2=[0,0,-A*fr*1.0,.0];r2[3]=.9;for(var i=0;i<4;i++){VP[i*4]=r0[i];VP[i*4+1]=r1[i];VP[i*4+2]=r2[i];VP[i*4+3]=W0[i]}}
function wx(px){return(px-cw/2)/S}function wy(py){return(ch/2-py)/S}

/* ------------------------------------------------ things on the table */
var DEF={x:0,y:0,z:0,t:0,w:1,d:1,h:.2,R:.1,r:.03,tp:0,ax:0,m:0,c:[.5,.5,.5],s:0,l:null,ls:.8,g:0,p:0,p2:0,a:0,flat:0,o:1,rx:0,ox:0,oy:0,sh:'b'};
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return((h>>>0)%9973)/9973}
/* list: [{k: name, ...DEF}].  Things keep their identity by name and glide to where they are now wanted.
   in: drop, pop, none   out: pop, lift, none   hop: how high to jump when moved   turn: roll over when colour or letter changes   em: [r,g,b,reach] light given off */
function set(list,o){o=o||{};var seen={},now=calm(),n=0;list.forEach(function(t){seen[t.k]=1;var q=O[t.k];if(!q){q=O[t.k]={k:t.k,v:{},born:1};for(var k in DEF)q.v[k]=k==='c'?(t.c||DEF.c).slice():t[k]!==undefined?t[k]:DEF[k];if(q.v.s===0)q.v.s=hash(t.k);if(t.from&&!now)for(k in t.from)q.v[k]=t.from[k];q.fx=null;if(!now&&!o.still){var w=(t.wait!=null?t.wait:Math.min(.5,(n++)*(o.gap==null?.006:o.gap)));if(t.in==='drop')q.fx={k:'drop',t:-w,d:.34,h:t.fall||2.2};else if(t.in==='pop')q.fx={k:'pop',t:-w,d:.24};else if(t.in==='rise')q.fx={k:'rise',t:-w,d:.30};else if(t.in==='fall')q.fx={k:'fall',t:-w,d:Math.sqrt((t.top-t.y)/26),h:t.top-t.y};else if(t.in==='roll')q.fx={k:'roll',t:-w,d:.76,s:(hash(t.k+w)-.5)*3}}}
  else if(q.gone){q.gone=0;q.fx=null;q.hide=false}
  var T=q.T,was=T;q.T=T={};for(k in DEF)T[k]=t[k]!==undefined?t[k]:k==='s'?q.v.s:DEF[k];if(!T.s)T.s=q.v.s;q.em=t.em||null;q.sh=T.sh;q.rate=t.rate||13;q.mv=t.in==='drop';q.out=t.out;q.to=t.to;
  if(was&&!now&&!o.still){var mv=Math.hypot(T.x-was.x,T.y-was.y);if(mv>.05&&!q.dr){if(t.way)q.fx={k:'way',i:0,t:-(t.wait||0),d:t.way[0][4],w:t.way,x:q.v.x,y:q.v.y,z:q.v.z};else if(t.path||t.hop!=null||t.slide)q.fx={k:'go',t:-(t.wait||0),d:t.dur||Math.min(.5,.17+mv*.045),x:q.v.x,y:q.v.y,z:q.v.z,h:t.hop||0}}
   if(t.turn&&(T.l!==was.l||T.c.join()!==was.c.join()||T.m!==was.m)&&!q.fx)q.fx={k:'turn',t:-(t.wait||0),d:.32,sw:0,o:{c:q.v.c.slice(),l:was.l,m:was.m,ls:was.ls}}}
  if(t.roll!=null&&q.rl!==t.roll){if(q.rl!=null&&!now&&!o.still)q.fx={k:'roll',t:-(t.wait||0),d:.76,s:(hash(t.k+t.roll)-.5)*3};q.rl=t.roll}
  /* spin: lift, turn and set down, however many parts share the same centre */
  if(t.spin&&!now&&!o.still){var t0=was?was.t:t.t0;if(t0!=null&&Math.abs(t0-T.t)>.01)q.sp={a:was?q.v.t:t0,v:was?q.v.t:t0,t:-(t.sw||0),d:t.spin}}
  if(now||o.still){q.fx=null;q.sp=null;q.hide=false;for(k in DEF)q.v[k]=k==='c'?T.c.slice():T[k]}
  if(q.fx&&q.fx.k==='turn')return;q.v.l=T.l;q.v.m=T.m;q.v.ls=T.ls;q.v.p=T.p;q.v.p2=T.p2;q.v.a=T.a;q.v.ax=T.ax;q.v.ox=T.ox;q.v.oy=T.oy;q.v.sh=T.sh;q.v.flat=T.flat});
 for(var k in O)if(!seen[k]&&!O[k].gone){var q=O[k];if(now||o.still||!q.out||q.out==='none')delete O[k];else{q.gone=1;if(q.out==='to'){var e=typeof q.to==='function'?q.to():q.to;if(!e){delete O[k];continue}for(var j in e)q.T[j]=e[j];q.fx={k:'to',t:0,d:e.dur||.15,a:Object.assign({},q.v)}}else q.fx={k:q.out==='lift'?'lift':'out',t:-(q.owait||0),d:q.out==='lift'?.42:.18}}}
 stir()}
var GL=['x','y','z','t','w','d','h','R','r','tp','g','o','rx'];
function step(dt){var live=false,k,i,q,v,T,f,u;var e;for(k in O){q=O[k];v=q.v;T=q.T;q.dz=0;q.dy=0;q.dx=0;q.rt=0;q.sc=1;q.rx=0;q.sz=0;f=q.fx;if(!f)q.hide=false;
  if(q.sp){var sp=q.sp;live=true;sp.t+=dt;u=clamp(sp.t/sp.d,0,1);v.t=sp.v=mix(sp.a,T.t,u*u*(3-2*u));q.sz=Math.pow(Math.sin(u*Math.PI),.7)*.42;if(u>=1)q.sp=null}
  if(f){live=true;f.t+=dt;if(f.t<0){q.hide=f.k==='drop'||f.k==='pop'||f.k==='rise'||f.k==='fall';if(f.k!=='turn'&&f.k!=='go'&&f.k!=='hop'&&f.k!=='way'&&f.k!=='roll'){for(i=0;i<GL.length;i++)v[GL[i]]=T[GL[i]];v.c=T.c.slice()}if(q.sp)v.t=q.sp.v;continue}q.hide=false;u=clamp(f.t/f.d,0,1);
   if(f.k==='drop'){q.dz=f.h*(1-u*u);if(u>=1){q.fx={k:'set',t:0,d:.14};API.onland&&API.onland(q)}}
   else if(f.k==='fall'){q.dy=f.h*(1-u*u);if(u>=1){q.fx={k:'bnc',t:0,d:.30,h:f.h*.07};API.onland&&API.onland(q)}}
   else if(f.k==='bnc'){q.dy=f.h*4*u*(1-u);if(u>=1)q.fx=null}
   else if(f.k==='roll'){e=(1-u)*(1-u);var sz=Math.max(.5,v.w);q.dz=Math.abs(Math.sin(u*Math.PI*2.5))*(1-u)*1.45*sz;q.rx=e*-9.4247;q.rt=e*(f.s||0);var dl=e*2.1*sz;q.dx=Math.sin(T.t+q.rt)*dl;q.dy=-Math.cos(T.t+q.rt)*dl;if(u>=1)q.fx=null}
   else if(f.k==='set'){q.dz=Math.sin(u*Math.PI)*.05*(1-u);if(u>=1)q.fx=null}
   else if(f.k==='pop'){q.sc=u<1?1+2.7*Math.pow(u-1,3)+1.7*Math.pow(u-1,2):1;if(u>=1)q.fx=null}
   else if(f.k==='rise'){q.dz=-(1-u)*(1-u)*(T.h+.02);if(u>=1)q.fx=null}
   else if(f.k==='hop'){q.dz=Math.sin(u*Math.PI)*f.h;if(u>=1)q.fx=null}
   else if(f.k==='to'){e=1-(1-u)*(1-u);for(i=0;i<GL.length;i++)v[GL[i]]=mix(f.a[GL[i]],T[GL[i]],e);if(u>=1){delete O[k];continue}}
   else if(f.k==='out'){q.sc=1-u*u;if(u>=1){delete O[k];continue}}
   else if(f.k==='lift'){q.dz=u*u*3.2;q.sc=1-.75*u*u;q.rx=u*.9;if(u>=1){delete O[k];continue}}
   else if(f.k==='go'){e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;v.x=mix(f.x,T.x,e);v.y=mix(f.y,T.y,e);v.z=mix(f.z,T.z,e);q.dz=f.h*4*u*(1-u);if(u>=1){q.fx=null;v.x=T.x;v.y=T.y;v.z=T.z;API.onland&&API.onland(q)}}
   else if(f.k==='way'){var wq=f.w[f.i];e=u*u*(3-2*u);v.x=mix(f.x,wq[0],e);v.y=mix(f.y,wq[1],e);v.z=mix(f.z,wq[2],e);q.dz=wq[3]*4*u*(1-u);if(u>=1){f.i++;f.x=v.x;f.y=v.y;f.z=v.z;f.t=0;if(f.i>=f.w.length)q.fx=null;else f.d=f.w[f.i][4]}}
   else if(f.k==='turn'){q.dz=Math.sin(u*Math.PI)*.42*Math.max(v.w,v.d);if(u<.5)q.rx=-u*Math.PI;else{q.rx=(1-u)*Math.PI;if(!f.sw){f.sw=1;v.c=T.c.slice();v.l=T.l;v.m=T.m;v.ls=T.ls;v.p=T.p;v.p2=T.p2;v.a=T.a;v.flat=T.flat}}if(u>=1){q.fx=null;API.onland&&API.onland(q)}}}
  if(q.gone)continue;var a=1-Math.exp(-dt*q.rate),mvg=q.fx&&(q.fx.k==='go'||q.fx.k==='way');for(i=0;i<GL.length;i++){var g=GL[i];if(mvg&&i<3||i===3&&q.sp)continue;var dd=T[g]-v[g];if(Math.abs(dd)>.0015){v[g]+=dd*a;live=true}else v[g]=T[g]}
  if(!(q.fx&&q.fx.k==='turn'))for(i=0;i<3;i++){dd=T.c[i]-v.c[i];if(Math.abs(dd)>.002){v.c[i]+=dd*a;live=true}else v.c[i]=T.c[i]}
  if(q.pr){q.pr=Math.max(0,q.pr-dt*5);q.dz-=Math.sin(q.pr*Math.PI)*.10*Math.min(1,v.h*3);live=true}}
 return live}
/* solved: a wave runs through the pieces */
function wave(){if(calm())return;var x=1e9,y=-1e9,k,v;for(k in O){v=O[k].v;if(O[k].mv){x=Math.min(x,v.x);y=Math.max(y,v.y)}}for(k in O){v=O[k].v;if(O[k].mv&&!O[k].fx&&!O[k].gone)O[k].fx={k:'hop',t:-.045*Math.hypot(v.x-x,v.y-y),d:.42,h:.55}}stir()}
/* a tap pushes the piece down for a moment */
function press(k){if(O[k]&&!calm()){O[k].pr=1;stir()}}
function fill(deep){L={b:[],d:[],s:[],q:[],B:[],D:[],S:[]};top=.6;var G=[],cs,sn;for(var k in O){var q=O[k],v=q.v;if(q.hide||q.sc<=.01||v.o<.01)continue;var ball=q.sh!=='b'&&q.sh!=='d',s=q.sc*v.o,z=v.z+q.dz+(q.sz||0),li=v.l==null?-1:typeof v.l==='object'?letter(v.l.t,v.l.f,v.l.c,v.l.fn):letter(v.l,'num','#1a1512');
  var vt=v.t+(q.rt||0);cs=Math.cos(vt);sn=Math.sin(vt);if(!SH[q.sh]&&MAKE[q.sh])MAKE[q.sh](q.sh);var kk=v.a>.01?(q.sh==='s'?'S':q.sh==='d'?'D':'B'):SH[q.sh]?q.sh:'b',l=L[kk]||(L[kk]=[]);l.push(v.x+(q.dx||0)+(v.ox*cs-v.oy*sn)*s,v.y+(q.dy||0)+(v.ox*sn+v.oy*cs)*s,z,vt,v.w*s,v.d*s,v.h*(ball?1:s),v.R*s,v.r*s,v.tp,v.ax,v.m,v.c[0],v.c[1],v.c[2],v.s,li,v.ls,v.g,q.rx+v.rx,v.p,v.p2,v.a,v.flat);top=Math.max(top,z+(q.sh==='q'?1.5*v.w:ball?v.w*1.05*(v.r<0?Math.max(.3,v.h):1):v.h)+.05);
  if(q.em&&v.o>.01)G.push(v.x,v.y,q.em[3],0,q.em[0]*v.o,q.em[1]*v.o,q.em[2]*v.o,0);if(v.g>.05&&v.m!==9&&v.m!==10&&v.m!==22)G.push(v.x,v.y,.62*Math.max(v.w,.6),0,.42*v.g,.24*v.g,.05*v.g,0)}
 if(TX.again){TX.again=false;if(!deep)return fill(1)}if(TX.dirty)upload();
 Object.keys(L).forEach(function(k){var o=SH[{B:'b',D:'d',S:'s'}[k]||k],a=L[k];if(!o)return;L[k].n=a.length/NI;if(a.length){o.up=k;gl.bindBuffer(gl.ARRAY_BUFFER,o.ib)}});return G}
function each(kind,L0,fn){for(var k in SH){var o=SH[k],a=L[k];if(a&&a.length)fn(o,a)}}
function draws(o,a){if(o.cur!==a){gl.bindBuffer(gl.ARRAY_BUFFER,o.ib);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.DYNAMIC_DRAW);o.cur=a}gl.bindVertexArray(o.v);gl.drawElementsInstanced(gl.TRIANGLES,o.n,gl.UNSIGNED_SHORT,0,a.length/NI)}

/* ------------------------------------------------ drawing */
function from(d){var tx=norm(cross(Math.abs(d[2])>.98?[0,1,0]:[0,0,1],d)),ty=cross(d,tx),lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9],X=cw/S*.5+.3,Y=ch/S*.5+.3,b=K.bb;for(var i=0;i<8;i++){var p=[i&1?Math.min(X,b[2]):Math.max(-X,b[0]),i&2?Math.min(Y,b[3]):Math.max(-Y,b[1]),i&4?top:0];[tx,ty,d].forEach(function(a,k){var v=dot(p,a);lo[k]=Math.min(lo[k],v);hi[k]=Math.max(hi[k],v)})}
 var m=new Float32Array(16),s=[2/(hi[0]-lo[0]),2/(hi[1]-lo[1]),-2/(hi[2]-lo[2]+.4)];for(i=0;i<3;i++){m[i*4]=tx[i]*s[0];m[i*4+1]=ty[i]*s[1];m[i*4+2]=d[i]*s[2]}m[12]=-(hi[0]+lo[0])/2*s[0];m[13]=-(hi[1]+lo[1])/2*s[1];m[14]=-(hi[2]+lo[2])/2*s[2];m[15]=1;return{m:m,w:Math.max(hi[0]-lo[0],hi[1]-lo[1]),d:hi[2]-lo[2]+.4}}
function bounds(){var b=[1e9,1e9,-1e9,-1e9];for(var k in O){var v=O[k].v,r=Math.max(v.w,v.d)*.75+.1;b[0]=Math.min(b[0],v.x-r);b[1]=Math.min(b[1],v.y-r);b[2]=Math.max(b[2],v.x+r);b[3]=Math.max(b[3],v.y+r)}if(b[0]>1e8)b=[-1,-1,1,1];K.bb=[b[0]-top*.9-.5,b[1]-top*.9-.5,b[2]+top*.9+.5,b[3]+top*.9+.5];var w=cw/S*1.1,h=ch/S*1.1;K.bx=[-w/2,-h/2,w,h]}
function bind(p,n,u,t,s){if(!p[n])return;gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.bindSampler(u,s||null);gl.uniform1i(p[n],u)}
function use(p,q){gl.useProgram(p.p);if(p.uVP)gl.uniformMatrix4fv(p.uVP,false,VP);if(p.uJ)gl.uniform2f(p.uJ,q.j[0],q.j[1]);if(p.uE)gl.uniform3fv(p.uE,E);if(p.uNt)gl.uniform1f(p.uNt,scn.nt==null?1:scn.nt);if(p.uRd)gl.uniform4fv(p.uRd,scn.rd||[1,1,0,0]);if(p.uL)gl.uniform3fv(p.uL,q.k);if(p.uD)gl.uniform3fv(p.uD,q.s);if(p.uM)gl.uniform4f(p.uM,q.still?1:0,q.n,top,S);if(p.uBx)gl.uniform4fv(p.uBx,K.bx);if(p.uSM&&q.a)gl.uniformMatrix4fv(p.uSM,false,q.a.m);if(p.uSS)gl.uniformMatrix4fv(p.uSS,false,(q.b||q.a).m);if(p.uPn)gl.uniform4f(p.uPn,Math.min(.35,top)*.24/q.a.w+.10/q.a.w,q.a.d*.17/q.a.w,1.2/K.n,.008/q.a.d);if(p.uV)gl.uniform4f(p.uV,q.w,q.h,0,0);
 bind(p,'uKd',1,K.a);bind(p,'uKs',2,K.a,K.smp);bind(p,'uSs',3,K.b,K.smp);bind(p,'uH',4,K.h);bind(p,'uGw',5,K.g);bind(p,'uA',6,K.at);bind(p,'uX',7,scn.g==='felt'?K.felt:scn.g==='leather'?K.leather:K.wood);if(p.uAt)gl.uniform4f(p.uAt,TX.gx,TX.gy,TX.cell,0);gl.activeTexture(gl.TEXTURE0);return p}
function shadow(f,v){gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,K.n,K.n);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);each('',L,function(o,a){var p=o.ball?P.bs:P.ts;gl.useProgram(p.p);gl.uniformMatrix4fv(p.uSM,false,v.m);if(p.uUn)gl.uniform1f(p.uUn,o.un);draws(o,a)});gl.disable(gl.POLYGON_OFFSET_FILL)}
function targets(){var w=Math.max(8,Math.round(cw*dpr*Q)),h=Math.max(8,Math.round(ch*dpr*Q));if(F.w===w&&F.h===h)return;['t','ac'].forEach(function(k){if(F[k])gl.deleteTexture(F[k])});['f','fr','fa'].forEach(function(k){if(F[k])gl.deleteFramebuffer(F[k])});['rc','rd'].forEach(function(k){if(F[k])gl.deleteRenderbuffer(F[k])});F={w:w,h:h};cv.width=w;cv.height=h;var s=Math.min(gl.getParameter(gl.MAX_SAMPLES),w*h>4.6e6?2:lv>1?2:4);
 function rb(s,f,a){var r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,f,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,r);return r}
 F.f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,F.f);F.rc=rb(s,gl.SRGB8_ALPHA8,gl.COLOR_ATTACHMENT0);F.rd=rb(s,gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('target');F.t=tx(gl.SRGB8_ALPHA8,w,h);F.fr=fbo(F.t);F.ac=tx(gl.RGBA16F,w,h);F.fa=fbo(F.ac);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('target')}
function rad(b,i){var f=1/b,r=0;while(i>0){r+=f*(i%b);i=Math.floor(i/b);f/=b}return r}
function draw(still){var n=still?pass:0,q=still?1:mq,w=Math.max(8,Math.round(F.w*q)),h=Math.max(8,Math.round(F.h*q)),V={still:still,n:n,w:w,h:h,j:[0,0],k:norm(LAMP),s:[0,0,1]},i,p;
 if(still){var k=V.k,a=norm(cross([0,0,1],k)),b=cross(k,a),u=(rad(2,n+1)-.5)*.25,v=(rad(3,n+1)-.5)*.32;V.k=norm([0,1,2].map(function(i){return k[i]+a[i]*u+b[i]*v}));var z=.06+.94*((n*.61803399+.31)%1),t=n*2.39996,r=Math.sqrt(1-z*z);V.s=[r*Math.cos(t),r*Math.sin(t),z];V.j=[(rad(5,n+1)-.5)*2.2/w,(rad(7,n+1)-.5)*2.2/h]}
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);gl.clearDepth(1);for(i=0;i<8;i++)gl.bindSampler(i,null);
 if(!still||!n){for(i in SH)SH[i].cur=null;var G=fill();bounds();
  /* the height map and the light given off */
  gl.bindFramebuffer(gl.FRAMEBUFFER,K.fh);gl.viewport(0,0,K.hn,K.hn);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);each('',L,function(o,a){p=use(o.ball?P.bh:P.th,V);if(p.uUn)gl.uniform1f(p.uUn,o.un);draws(o,a)});gl.bindTexture(gl.TEXTURE_2D,K.h);gl.generateMipmap(gl.TEXTURE_2D);
  gl.bindFramebuffer(gl.FRAMEBUFFER,K.fg);gl.viewport(0,0,192,192);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(G.length){gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);use(P.g,V);gl.bindVertexArray(K.q);gl.bindBuffer(gl.ARRAY_BUFFER,K.gi);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(G),gl.DYNAMIC_DRAW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,G.length/8);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST)}}
 V.a=from(V.k);shadow(K.fa,V.a);if(still){V.b=from(V.s);shadow(K.fb,V.b)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,F.f);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 each('',L,function(o,a){p=use(o.ball?P.b:P.t,V);if(p.uUn)gl.uniform1f(p.uUn,o.un);if(p.uBall)gl.uniform1f(p.uBall,o.cut?2:o.ball?1:0);draws(o,a)});
 p=use(P.p,V);if(p.uTb)gl.uniform1i(p.uTb,{walnut:0,linen:1,slate:2,leather:3,concrete:4,felt:5,lawn:6,road:7,wall:8}[scn.g]||0);gl.bindVertexArray(K.q);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,1);
 /* see-through things last */
 ['B','D','S'].forEach(function(k){var a=L[k];if(!a||!a.length)return;var o=SH[k.toLowerCase()];gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);p=use(o.ball?P.b:P.t,V);if(p.uUn)gl.uniform1f(p.uUn,o.un);if(p.uBall)gl.uniform1f(p.uBall,o.ball?1:0);if(k!=='S'){gl.uniform1f(p.uTint,1);gl.blendFunc(gl.ZERO,gl.SRC_COLOR);draws(o,a);gl.uniform1f(p.uTint,0);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}draws(o,a);gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE)});
 gl.bindFramebuffer(gl.READ_FRAMEBUFFER,F.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,F.fr);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);
 gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(K.q);var src=F.t;for(i=0;i<8;i++)gl.bindSampler(i,null);
 if(still){gl.bindFramebuffer(gl.FRAMEBUFFER,F.fa);gl.viewport(0,0,F.w,F.h);p=P.c;gl.useProgram(p.p);bind(p,'uX',0,F.t);gl.uniform4f(p.uV,0,0,1,1);if(n){gl.enable(gl.BLEND);gl.blendColor(0,0,0,1/(n+1));gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA)}gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,1);gl.disable(gl.BLEND);src=F.ac;pass++;if(pass<Math.min(need,10)&&F.seen)return}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,F.w,F.h);p=P.o;gl.useProgram(p.p);bind(p,'uX',0,src);gl.uniform4f(p.uV,F.w,F.h,still?1:w/F.w,still?1:h/F.h);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,1);F.seen=true}
function loop(t){raf=0;if(!on)return;size();if(!cw)return;var gap=t-last,dt=Math.min(.10,gap/1000||.016);last=t;try{var live=step(dt);if(live||dirty){if(dirty)targets();dirty=false;pass=0;draw(false);if(live)meter(gap);raf=requestAnimationFrame(loop)}else if(pass<need){draw(true);if(pass>2)meter(gap,1);raf=requestAnimationFrame(loop)}else mn=mt=slow=0}catch(e){trouble(e.message)}}
function meter(d,st){if(FORCE!=null||d>2500)return;mn++;mt+=d;if(d>(scn.fast?26:40))slow++;var av=mt/mn;if(mn<(av>120?6:26))return;if(slow>mn*.6){low=performance.now();if(mq>.55&&!st)mq=mq>.8?.72:.5;else if(lv<3){lv++;keepLv();mq=Math.min(mq,.72);grade();cw=0;size()}else if(mq>.36)mq=.36}
 /* a slow start (pictures loading, shaders being built) should not blur the whole session: try the finer picture again */
 else if(st&&lv&&av<19&&ups<2&&performance.now()-low>9000){ups++;lv--;low=performance.now();keepLv();grade();cw=0;size()}mn=mt=slow=0}
function keepLv(){try{sessionStorage.setItem(scn.fast?'b3.lvf':'b3.lv',lv)}catch(e){}}
function stir(){dirty=true;wake()}
/* how large and how smooth: 0 best .. 3 for the slowest devices */
function grade(){Q=[1,.8,.62,.46][lv];need=FORCE==='3'?2:FORCE==='4'?7:[40,30,20,8][lv]}
function wake(){if(on&&!raf&&!D.hidden){last=performance.now();raf=requestAnimationFrame(loop)}}
function size(){var host=area;if(!on||!host)return false;var z=parseFloat(getComputedStyle(host).zoom)||1,a=host.offsetWidth,b=host.offsetHeight;if(!a||!b)return false;cv.style.zoom=z===1?'':z;cv.style.width=a+'px';cv.style.height=b+'px';var r=host.getBoundingClientRect(),p=cv.getBoundingClientRect(),u=a/(r.width||a),x=(parseFloat(cv.style.left)||0)+(r.left-p.left)*u,y=(parseFloat(cv.style.top)||0)+(r.top-p.top)*u;if(Math.abs(r.left-p.left)>.3)cv.style.left=x+'px';if(Math.abs(r.top-p.top)>.3)cv.style.top=y+'px';var d=Math.min(4,W.devicePixelRatio||1);a*=z;b*=z;var chg=Math.abs(a-cw)>.5||Math.abs(b-ch)>.5||d!==dpr;if(!chg)return false;cw=a;ch=b;dpr=d;grade();while(cw*ch*dpr*dpr*Q*Q>8.8e6)Q*=.96;aim();stir();return true}
/* something went wrong while drawing: a lost surface comes back by itself, anything else gets a fresh surface and a smaller picture */
function trouble(m){try{console.warn('3D puzzle: '+m)}catch(e){}if(++bad>4)return fail(m);if(!(gl&&gl.isContextLost()))lv=Math.min(3,lv+1);on=false;cancelAnimationFrame(raf);raf=0;lost=performance.now()-900;return false}
function fail(m){why=m||'?';on=false;cancelAnimationFrame(raf);raf=0;if(cv)cv.style.display='none';try{console.warn('3D puzzle off: '+why)}catch(e){}if(API.onfail)API.onfail(why);return false}
/* the browser may take the drawing surface away when many games are open: make a new one when this game is looked at again */
function revive(){if(!lost||on||why||D.hidden||!area.offsetWidth||performance.now()-lost<(again>3?6000:1200))return;lost=performance.now();again++;cv.remove();F={};K={};P={};SH={};gl=null;D.body.dataset.b3again=again;if(!start(host,area)){on=false;why='';return}lost=0;API.ready&&API.ready()}
function start(h,full){if(on)return true;if(why)return false;host=h;area=full||h;try{FORCE=sessionStorage.getItem('jw.q')}catch(e){}if(FORCE!=null&&+FORCE){/* for tests: 1, 2 smaller pictures, 3 the same but quick, 4 full size but quick */lv=+FORCE===4?0:Math.min(2,+FORCE);grade()}else if(FORCE==null&&!again)try{/* what this device managed in the last puzzle */lv=Math.min(3,+sessionStorage.getItem('b3.lv')||0);if(lv)mq=.72;grade()}catch(e){}cv=D.createElement('canvas');cv.id='bcv';cv.setAttribute('aria-hidden','true');cw=0;ch=0;dpr=Math.min(4,W.devicePixelRatio||1);
 try{gl=W.__ctx(cv,{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});if(!gl)throw Error('no WebGL2');if(W.__softgl&&FORCE==null){lv=3;mq=.5;grade()}setup()}catch(e){why=e.message;gl=null;return false}cv.style.cssText='position:absolute;left:0;top:0;pointer-events:none;z-index:0;display:block;transition:none!important;animation:none!important';
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();if(this!==cv)return;cancelAnimationFrame(raf);raf=0;on=false;lost=performance.now()});cv.addEventListener('webglcontextrestored',function(){if(this!==cv||on)return;try{setup();on=true;lost=0;cw=0;size();stir();API.ready&&API.ready()}catch(e){trouble(e.message)}});
 if(area!==h)cv.style.zIndex=-1;h.parentNode.insertBefore(cv,h);on=true;size();font();if(again)return true;D.addEventListener('visibilitychange',function(){wake()});setInterval(revive,900);setInterval(function(){if(on&&!raf&&!D.hidden&&cv.style.display!=='none')size()},700);return true}
var API=W.B3={start:start,get on(){return on},get why(){return why},get hasQueen(){return !!SH.q},set:set,press:press,wave:wave,size:size,stir:stir,wx:wx,wy:wy,queen:loadQueen,letter:letter,FONTS:FONTS,get S(){return S},get w(){return cw},get h(){return ch},fail:fail,
 /* a second try after the browser refused a surface */
 retry:function(){if(!on)why=''},trouble:trouble,
 scene:function(o){var c=false;/* a game of reaction: start with what this device managed in the last one */if(o.fast&&!scn.fast&&FORCE==null)try{var l=Math.min(3,+sessionStorage.getItem('b3.lvf')||0);if(l>lv){lv=l;grade();mq=Math.min(mq,.72);cw=0;size()}}catch(e){}var tx=scn.tx;for(var k in o)if(scn[k]!==o[k]){scn[k]=o[k];c=true}if(o.S&&(Math.abs(o.S-S)>.5||tx!==scn.tx)){var f=S/o.S;S=o.S;for(k in O)delete O[k];if(gl){atlas(true)}c=true}if(c){aim();stir()}},
 filter:function(f){if(cv&&cv.style.filter!==f)cv.style.filter=f},show:function(v){if(cv)cv.style.display=v?'':'none';if(v)stir()},clear:function(){O={};stir()},busy:function(){for(var k in O)if(O[k].fx||O[k].sp)return true;return false},get:function(k){return O[k]},
 _:function(){return{pass:pass,need:need,lv:lv,Q:Q,mq:mq,O:O,L:L,F:F,S:S,top:top,E:E,TX:TX}},_need:function(n){need=n;pass=0;wake()}};
})();
