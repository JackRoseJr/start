// Procedural PBR textures, synthesised on the GPU at load (up to 2048 x 2048 each).
import * as THREE from 'three';

const FRAG = /* glsl */`
precision highp float; uniform int T,P; uniform float N,Lo,Hi; uniform sampler2D Hm; varying vec2 vUv;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p,vec2 per){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 float a=h21(mod(i,per)),b=h21(mod(i+vec2(1,0),per)),c=h21(mod(i+vec2(0,1),per)),d=h21(mod(i+vec2(1,1),per));
 return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
float fbm(vec2 p,vec2 per){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p,per);p*=2.;per*=2.;a*=.5;}return s;}
vec3 vor(vec2 p,vec2 per){vec2 i=floor(p),f=fract(p);float d1=9.,d2=9.,id=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 c=mod(i+g,per);vec2 o=vec2(h21(c),h21(c+17.3));
  float d=length(g+o-f);if(d<d1){d2=d1;d1=d;id=h21(c+5.1);}else if(d<d2)d2=d;}return vec3(d1,d2,id);}
float edge(float f,float w){return smoothstep(0.,w,f)*smoothstep(0.,w,1.-f);}
float wood(vec2 u,vec2 s,float k){vec2 per=s;vec2 q=u*s+floor(k*50.);float w=fbm(q,per);
 float fine=vn(vec2(u.x*s.x*14.,u.y*s.y*1.),vec2(s.x*14.,s.y));
 float a=sin((w*4.2+u.x*s.x*.7)*6.28318);return .5+.34*a*(.55+.45*vn(q*.5+3.,max(vec2(1.),floor(per*.5))))+(fine-.5)*.62;}
void M(vec2 u,out vec3 c,out float h,out float r,out float m){
 c=vec3(.6);h=0.;r=.7;m=0.;
 float dirt=fbm(u*6.,vec2(6.));
 if(T==0||T==1){ // floor boards: 0 varnished oak, 1 dry attic boards
  float n=T==0?10.:7.;float px=u.x*n,id=floor(px),fx=fract(px);float py=u.y*(T==0?2.:1.)+h21(vec2(id,3.));
  float iy=mod(floor(py),T==0?2.:1.),fy=fract(py);float k=h21(vec2(id,iy)+7.);
  float g=wood(u,vec2(n*2.,2.),k);
  float gap=edge(fx,T==0?.018:.035)*edge(fy,T==0?.004:.006);
  if(T==0){c=mix(vec3(.30,.155,.07),vec3(.56,.335,.17),clamp(g,0.,1.))*(.78+.4*k);r=.34+.18*g+.2*(dirt-.4);}
  else{c=mix(vec3(.19,.135,.10),vec3(.46,.36,.27),clamp(g,0.,1.))*(.65+.55*k);c=mix(c,vec3(.36,.33,.30),dirt*.45);r=.78+.12*g;}
  float nail=smoothstep(.05,.03,length(vec2(fx-.5,(fy-.03)*(T==0?5.:8.))));if(T==1){c*=1.-.7*nail;gap-=nail*.4;}
  c*=mix(.25,1.,gap);h=gap*.8+g*(T==0?.05:.16);}
 else if(T==2){ // painted plaster
  float f=fbm(u*24.,vec2(24.)),g=vn(u*180.,vec2(180.));float tw=fbm(vec2(u.x*5.+f*.6,u.y*16.),vec2(5.,16.));vec3 k=vor(u*5.+f*.35,vec2(5.));float cr=smoothstep(.022,.0,k.y-k.x)*step(.55,fbm(u*3.,vec2(3.)));c=vec3(.80)*(.90+.1*f+.10*tw)*(1.-.30*cr);h=f*.35+g*.12+tw*.5-cr*.5;r=.80+.12*tw;}
 else if(T==3){ // striped wallpaper with small sprigs
  float s=fract(u.x*8.);float st=smoothstep(.03,.05,s)*smoothstep(.5,.48,s);c=mix(vec3(.78,.80,.78),vec3(.93),st);
  vec2 q=vec2(u.x*8.-.25,u.y*8.+floor(u.x*8.)*.5);vec2 f=fract(q)-.5;f.x=fract(u.x*8.)-.75;float d=length(f*vec2(1.,1.));
  float pet=smoothstep(.02,.0,d-.09-.035*cos(atan(f.y,f.x)*5.));c=mix(c,vec3(.55,.60,.56),pet);
  c*=.92+.12*dirt;h=st*.1+pet*.14+vn(u*220.,vec2(220.))*.1;r=.82;}
 else if(T==4){ // brick
  float ny=16.;float y=u.y*ny,iy=floor(y);float x=u.x*8.+mod(iy,2.)*.5;float ix=mod(floor(x),8.);float k=h21(vec2(ix,iy));
  float n=fbm(u*48.,vec2(48.));float e=smoothstep(.02,.07,min(min(fract(x),1.-fract(x))*2.,min(fract(y),1.-fract(y)))+(n-.5)*.06);
  vec3 b=mix(vec3(.36,.15,.105),vec3(.58,.29,.20),k)*(.7+.6*n);c=mix(vec3(.52,.49,.45)*(.7+.5*n),b,e);h=e*.8+n*.25;r=.88;}
 else if(T==5){ // worn concrete
  float n=fbm(u*10.,vec2(10.)),g=fbm(u*64.,vec2(64.));vec3 v=vor(u*40.,vec2(40.));float pit=smoothstep(.13,.04,v.x)*step(.72,v.z);
  c=mix(vec3(.38,.375,.365),vec3(.62,.61,.59),n)*(.85+.3*g);c*=1.-.45*pit;h=g*.28-pit*.5;r=.62+.3*g;}
 else if(T==6){ // glazed square tile
  float n=8.;vec2 q=u*n,f=fract(q),i=floor(q);float k=h21(i);vec2 a=min(f,1.-f);float e=smoothstep(.02,.055,min(a.x,a.y));
  c=mix(vec3(.50,.49,.47)*(.7+.5*fbm(u*60.,vec2(60.))),vec3(.90)*(.93+.09*k),e);h=e*1.1+vn(q*1.5,vec2(12.))*.06;r=mix(.9,.09+.08*k,e);}
 else if(T==7){ // honed marble
  vec2 w=vec2(fbm(u*4.,vec2(4.)),fbm(u*4.+9.,vec2(4.)));float v=abs(fbm(u*3.+floor(w*0.)+w*1.6,vec2(3.))-.5);
  float n=fbm(u*5.+w,vec2(5.));float ve=smoothstep(.055,.0,v);c=mix(vec3(.88,.88,.87),vec3(.76,.77,.78),n);c=mix(c,vec3(.42,.43,.45),ve*.75);h=0.;r=.13+.08*n;}
 else if(T==8){ // corduroy
  float w=fract(u.x*32.);float ri=pow(sin(w*3.14159),.7);float n=fbm(u*vec2(128.,128.),vec2(128.));c=vec3(.80)*(.38+.62*ri)*(.75+.5*n);h=ri*1.+n*.3;r=.95;}
 else if(T==9){ // woven denim/canvas
  vec2 q=u*128.;float t=mod(floor(q.x)+floor(q.y)*1.,3.);vec2 f=fract(q);float wv=t<1.?sin(f.x*3.14159):sin(f.y*3.14159);
  float n=fbm(u*20.,vec2(20.));c=mix(vec3(.45),vec3(.95),wv*(t<1.?1.:.62))*(.75+.45*n);h=wv*.8;r=.92;}
 else if(T==10){ // knit wool: rows of V stitches
  vec2 q=u*vec2(24.,32.);float sx=fract(q.x)-.5;float y=fract(q.y+abs(sx)*1.1);float yarn=pow(max(0.,sin(y*3.14159)),.6)*smoothstep(.5,.36,abs(sx))*smoothstep(.0,.09,abs(sx));
  float n=vn(u*vec2(300.),vec2(300.));c=vec3(.88)*(.30+.7*yarn)*(.8+.35*n);h=yarn*1.2+n*.15;r=.96;}
 else if(T==11){ // cardboard
  float fl=.5+.5*sin(u.x*3.14159*2.*72.);float n=fbm(u*vec2(70.,14.),vec2(70.,14.));float n2=fbm(u*5.,vec2(5.));
  c=mix(vec3(.47,.325,.20),vec3(.66,.48,.315),n)*(.85+.25*n2);h=fl*.07+n*.12;r=.86;}
 else if(T==12){ // brushed steel
  float n=vn(vec2(u.x*3.,u.y*420.),vec2(3.,420.));float s=fbm(u*8.,vec2(8.));c=vec3(.74,.745,.76)*(.86+.2*n);h=n*.05;r=.24+.16*n+.16*s;m=1.;}
 else if(T==13){ // enamel paint with chips
  vec3 v=vor(u*22.,vec2(22.));float n=fbm(u*48.,vec2(48.));float bs=vn(vec2(u.x*150.,u.y*5.),vec2(150.,5.))*.6+vn(vec2(u.x*320.,u.y*9.),vec2(320.,9.))*.4;float ch=smoothstep(.13,.08,v.x+(n-.5)*.22)*step(.93,v.z)*.7;c=mix(vec3(.88)*(.95+.08*n),vec3(.33,.30,.28),ch);c*=.95+.09*bs;h=-ch*.5+n*.03+bs*.10;r=mix(.22+.12*n+.08*bs,.62,ch);m=ch*.8;}
 else if(T==14){ // snow
  float n=fbm(u*8.,vec2(8.)),g=fbm(u*90.,vec2(90.));c=mix(vec3(.82,.87,.95),vec3(.97),n*.6+g*.5);h=n*1.4+g*.55;r=.62+.25*g-.45*step(.93,h21(floor(u*900.)));}
 else if(T==15){ // soil and moss
  float n=fbm(u*7.,vec2(7.)),g=fbm(u*60.,vec2(60.));vec3 v=vor(u*36.,vec2(36.));c=mix(vec3(.16,.105,.07),vec3(.17,.23,.075),smoothstep(.42,.6,n))*(.55+.9*g);c=mix(c,vec3(.42,.40,.36)*(.6+.6*v.z),step(.86,v.z)*smoothstep(.32,.25,v.x));h=g*.9+(1.-v.x)*.35;r=.95;}
 else if(T==16){ // slate shingles
  float ny=8.;float y=u.y*ny,iy=floor(y);float x=u.x*8.+mod(iy,2.)*.5;float ix=mod(floor(x),8.);float k=h21(vec2(ix,iy)+3.);vec2 f=vec2(fract(x),fract(y));
  float n=fbm(u*vec2(40.,20.),vec2(40.,20.));float e=smoothstep(.0,.035,min(f.x,1.-f.x))*smoothstep(0.,.05,f.y);c=mix(vec3(.135,.15,.18),vec3(.26,.27,.30),k)*(.6+.8*n);c*=mix(.2,1.,e);h=(1.-f.y)*1.6*e+n*.35;r=.42+.3*n;}
 else if(T==17){ // wool felt
  float a=fbm(u*90.,vec2(90.)),b=vn(vec2(u.x*40.+a*6.,u.y*240.),vec2(40.,240.)),d=vn(vec2(u.x*240.,u.y*40.),vec2(240.,40.));c=vec3(.86)*(.72+.2*a+.12*b+.12*d);h=a*.6+b*.2+d*.2;r=.97;}
 else if(T==18){ // dark varnished walnut
  float g=wood(u,vec2(6.,2.),.3);float n=vn(u*vec2(260.,14.),vec2(260.,14.));float br=u.x*6.;c=mix(vec3(.10,.062,.042),vec3(.255,.165,.105),clamp(g*.75+.12,0.,1.))*(.82+.3*n);h=g*.03+n*.02;r=.2+.12*n+.1*dirt;}
 else if(T==19){ // page edges
  float n=vn(vec2(u.x*6.,u.y*400.),vec2(6.,400.));c=mix(vec3(.62,.55,.43),vec3(.93,.89,.79),n);h=n*.6;r=.9;}
 else if(T==20){ // sand
  float n=fbm(u*9.,vec2(9.)),g=fbm(u*150.,vec2(150.));c=mix(vec3(.55,.43,.28),vec3(.80,.68,.49),n*.4+g*.7);h=n*1.2+g*.5;r=.94;}
 else if(T==21){ // pebbled leather
  vec3 v=vor(u*44.,vec2(44.));float n=fbm(u*8.,vec2(8.));float e=smoothstep(.0,.2,v.y-v.x);c=vec3(.75)*(.62+.38*e)*(.8+.35*n);h=e*.6;r=.46+.2*(1.-e)+.12*n;}
 else if(T==22){ // light plywood / birch
  float g=wood(u,vec2(5.,2.),.6);float n=vn(u*vec2(300.,10.),vec2(300.,10.));c=mix(vec3(.60,.43,.26),vec3(.80,.64,.44),clamp(g*.7+.3*n,0.,1.))*(.9+.16*dirt);h=g*.03+n*.05;r=.46+.14*n;}
 else if(T==23){ // green baize / turf
  float a=fbm(u*120.,vec2(120.)),n=fbm(u*6.,vec2(6.));c=mix(vec3(.10,.19,.05),vec3(.26,.40,.12),a)*(.7+.6*n);h=a*1.3;r=.95;}
 else if(T==24){ // smooth plastic, faint scuffs
  float n=vn(u*vec2(12.,300.),vec2(12.,300.));float s=fbm(u*10.,vec2(10.));c=vec3(.9);h=0.;r=.2+.12*s+.08*n;}
 else if(T==29){ // mattress ticking: woven stripes with buttons pressed in
  vec2 q=u*96.;float wv=sin(fract(q.x)*3.14159)*sin(fract(q.y)*3.14159);float s=fract(u.x*6.);float st=smoothstep(.10,.12,s)*smoothstep(.30,.28,s)+smoothstep(.36,.37,s)*smoothstep(.41,.40,s)+smoothstep(.0,.01,s)*smoothstep(.05,.04,s);vec2 b=fract(u*3.)-.5;float d=length(b);float puff=smoothstep(0.,.42,d);c=mix(vec3(.93,.92,.88),vec3(.30,.43,.66),clamp(st,0.,1.)*.85)*(.72+.34*wv)*(.72+.28*puff);h=puff*2.6+wv*.3;r=.93;}
 else if(T==30){ // moon dust
  float n=fbm(u*8.,vec2(8.)),g=fbm(u*110.,vec2(110.));vec3 a=vor(u*9.,vec2(9.)),b2=vor(u*26.+3.,vec2(26.));float cr=smoothstep(.34,.26,a.x)*step(.6,a.z),rm=smoothstep(.08,.0,abs(a.x-.31))*step(.6,a.z);float c2=smoothstep(.3,.2,b2.x)*step(.7,b2.z);c=mix(vec3(.40,.40,.42),vec3(.66,.65,.64),n)*(.78+.4*g)*(1.-.22*cr)*(1.-.15*c2)+rm*.08;h=n*1.2+g*.4-cr*1.8+rm*1.1-c2*.7;r=.95;}
 else if(T==31){ // honeycomb wax
  vec2 s=vec2(1.,1.7320508);vec2 p=u*vec2(12.,12.)*vec2(1.,1.7320508)/1.7320508*1.7320508;p=vec2(u.x*12.,u.y*7.*1.7320508);vec2 a=mod(p,s)-s*.5,b=mod(p-s*.5,s)-s*.5;vec2 g=dot(a,a)<dot(b,b)?a:b;vec2 id=p-g;float hx=max(abs(g.x),dot(abs(g),vec2(.5,.8660254)));float wl=smoothstep(.40,.46,hx);float k=h21(floor(id*3.+.5));float n=fbm(u*30.,vec2(30.));c=mix(mix(vec3(.72,.36,.05),vec3(.93,.60,.12),k)*(.8+.3*n),vec3(.86,.62,.26),wl);h=wl*1.7+n*.15;r=mix(.16,.62,wl);}
 else if(T==32){ // a printed page: lines of made-up type
  float n=fbm(u*60.,vec2(60.)),g=vn(u*260.,vec2(260.));c=vec3(.93,.90,.82)*(.92+.10*n);vec2 q=u*vec2(3.,34.);float col=fract(q.x),li=fract(q.y),iy=floor(q.y),ix=floor(q.x);float inl=smoothstep(.06,.07,col)*smoothstep(.95-.35*step(.86,h21(vec2(ix,iy)))-.02*h21(vec2(iy,ix)),.93-.35*step(.86,h21(vec2(ix,iy)))-.02*h21(vec2(iy,ix)),col)*step(.3,li)*step(li,.62);float w=vn(vec2(u.x*170.,iy*7.+.5),vec2(170.,1000.));float lt=step(.36,fract(u.x*420.+w*3.));inl*=step(.24,w)*mix(.6,1.,lt)*step(.10,h21(vec2(iy+3.,ix)));c=mix(c,vec3(.20,.19,.22),inl*.72);h=n*.2+g*.1;r=.9;}
 else if(T==33){ // paving slabs, a little uneven, moss in the joints
  float ny=5.;float y=u.y*ny,iy=floor(y);float x=u.x*4.+mod(iy,2.)*.5;float ix=mod(floor(x),4.);float k=h21(vec2(ix,iy)+11.);float n=fbm(u*22.,vec2(22.)),g=fbm(u*110.,vec2(110.));float e=min(min(fract(x),1.-fract(x))*1.25,min(fract(y),1.-fract(y)));float s=smoothstep(.012,.035,e+(n-.5)*.018);c=mix(vec3(.40,.385,.355),vec3(.60,.575,.53),k*.7+n*.4)*(.78+.34*g);c=mix(mix(vec3(.10,.12,.055),vec3(.24,.22,.18),n),c,s);h=s*1.2+k*.5+g*.32;r=.86;}
 else if(T==34){ // terry towelling
  float a=vn(u*230.,vec2(230.)),b=fbm(u*70.,vec2(70.)),l=fbm(u*7.,vec2(7.));float bd=smoothstep(.90,.905,fract(u.y*2.))*smoothstep(.985,.98,fract(u.y*2.));c=vec3(.88)*(.52+.34*a+.26*b)*(.86+.24*l);c=mix(c,vec3(.94)*(.8+.2*sin(u.y*1800.)),bd);h=mix(a*1.5+b*.9,.15,bd);r=.98;}
 else if(T==35){ // corrugated iron, a little rust
  float w=sin(u.x*6.28318*16.);float n=fbm(u*9.,vec2(9.)),g=fbm(u*vec2(60.,16.),vec2(60.,16.));float ru=smoothstep(.56,.74,n+.12*g);c=mix(vec3(.66,.68,.70)*(.82+.2*g),vec3(.40,.20,.10)*(.6+.8*g),ru);h=w*2.6+ru*g*.3;r=mix(.36,.85,ru);m=1.-ru;}
 else if(T==36){ // cobbles
  vec2 q=u*vec2(14.,18.);q.x+=mod(floor(q.y),2.)*.5;vec2 i=vec2(mod(floor(q.x),14.),floor(q.y)),f=fract(q)-.5;float k=h21(i+4.);float n=fbm(u*50.,vec2(50.));float d=pow(pow(abs(f.x)*2.,3.2)+pow(abs(f.y)*2.,3.2),.3125);float s=smoothstep(1.,.72,d+(n-.5)*.12);c=mix(vec3(.09,.085,.075),mix(vec3(.26,.265,.28),vec3(.46,.44,.41),k)*(.7+.6*n),s);h=s*2.4+n*.25;r=mix(.95,.6,s);}
 else if(T==37){ // running water
  float a=fbm(u*vec2(9.,5.)+.3*fbm(u*7.,vec2(7.)),vec2(9.,5.)),b=vn(u*vec2(40.,14.),vec2(40.,14.));float fo=smoothstep(.62,.78,a+.18*b);c=mix(vec3(.05,.13,.15),vec3(.12,.26,.28),a);c=mix(c,vec3(.72,.82,.84),fo*.7);h=a*1.6+b*.5;r=.06+.4*fo;}
 else if(T==26){ // ribbed conveyor belt
  float ri=fract(u.y*16.);float b=smoothstep(.0,.12,ri)*smoothstep(.62,.5,ri);float g=fbm(u*70.,vec2(70.));float st=step(.93,abs(fract(u.x+.5)-.5)*2.);c=mix(vec3(.09,.095,.10),vec3(.17,.175,.18),b)*(.8+.4*g);float ar=step(abs(fract(u.y*2.)-.5+abs(fract(u.x*1.)-.5)*.9),.07)*step(abs(fract(u.x)-.5),.22);c=mix(c,vec3(.95,.72,.12)*(.7+.4*g),ar);h=b*.8+g*.2;r=.8;}
 else if(T==27){ // woven wicker
  vec2 q=u*vec2(20.,40.);float o=mod(floor(q.y),2.);float a=fract(q.x*.5+o*.5);float hx=sin(a*3.14159);float hy=sin(fract(q.y)*3.14159);float n=fbm(u*vec2(90.,20.),vec2(90.,20.));float w=pow(hx,.5)*pow(hy,.6);c=mix(vec3(.17,.09,.04),vec3(.72,.50,.28),w)*(.72+.5*n);h=w*1.3+n*.2;r=.72;}
 else if(T==28){ // terracotta
  float n=fbm(u*12.,vec2(12.)),g=fbm(u*80.,vec2(80.));c=mix(vec3(.52,.25,.15),vec3(.70,.40,.26),n)*(.82+.3*g);c=mix(c,vec3(.72,.66,.58),smoothstep(.58,.75,n)*.5);h=g*.25+.05*sin(u.y*300.);r=.86;}
 else if(T==25){ // asphalt / play rubber
  float g=fbm(u*80.,vec2(80.));vec3 v=vor(u*70.,vec2(70.));c=mix(vec3(.40),vec3(.80),v.z*.55+g*.4)*(.8+.3*dirt);h=(1.-v.x)*.5+g*.4;r=.85;}
}
void main(){vec3 c;float h,r,m;M(vUv,c,h,r,m);
 if(P==0)gl_FragColor=vec4(c,1.);
 else if(P==1){float h0=texture2D(Hm,vUv).a,b1=textureLod(Hm,vUv,2.6).a,b2=textureLod(Hm,vUv,4.6).a;float ca=clamp(1.-max(0.,b1-h0)*2.6-max(0.,b2-h0)*1.5,.22,1.);gl_FragColor=vec4(ca,clamp(r-max(0.,h0-b2)*.10,.04,1.),m,1.);}
 else{float e=1./N;vec3 q;float hx,hy,a,b;M(fract(vUv+vec2(e,0.)),q,hx,a,b);M(fract(vUv+vec2(0.,e)),q,hy,a,b);
  vec3 n=normalize(vec3((h-hx)*N/512.*2.2,(h-hy)*N/512.*2.2,1.));gl_FragColor=vec4(n*.5+.5,clamp((h-Lo)/(Hi-Lo),0.,1.));}
}`;

// how high the bumps of each surface go: [lowest, highest, depth in world units]. No third number: bumps are only shaded, not raised
const HT={0:[0,.85,.022],1:[0,.96,.05],2:[0,1.0],4:[.02,1.05,.11],5:[-.5,.3],6:[0,1.17,.035],8:[0,1.3,.05],9:[0,.8,.018],10:[0,1.4,.07],11:[0,.2],13:[-.5,.14],14:[.2,1.9],15:[.2,1.2,.08],16:[0,1.9,.10],17:[0,1],19:[0,.6],20:[.2,1.6],21:[0,.6,.02],23:[0,1.3],25:[-.6,1.8],26:[0,1,.06],27:[0,1.5,.10],28:[0,.3],29:[0,2.9,.10],30:[-1.8,3,.18],31:[0,1.85,.10],32:[0,.3],33:[0,2,.07],34:[0,2.4],35:[-2.6,2.9,.16],36:[0,2.65,.18],37:[0,2.1]};
const FAB={felt:1,canvas:1,knit:1,towel:1,cord:1,ticking:1};

// name: [shader id, world units covered by one tile, extra material settings]
export const MATS = {
  oak:[0,12], attic:[1,11], plaster:[2,14], paper:[3,16], brick:[4,14], concrete:[5,14], tile:[6,14], marble:[7,20],
  cord:[8,7], canvas:[9,4], knit:[10,5], card:[11,7], steel:[12,5], enamel:[13,10], snow:[14,16], soil:[15,16],
  slate:[16,14], felt:[17,7], walnut:[18,10], pages:[19,2.4], sand:[20,12], leather:[21,5], birch:[22,8], turf:[23,14],
  plastic:[24,8], rubber:[25,10],
  ticking:[29,9], moon:[30,16], wax:[31,10], page:[32,16], cloud:[14,20,{color:0xffffff}],
  paving:[33,12], towel:[34,7], corr:[35,8], cobble:[36,9], stream:[37,6],
  belt:[26,4], wicker:[27,4], terra:[28,8], glass:[24,8,{glass:1}],
  brass:[12,5,{color:0xd9a441,rough:.8}], copper:[12,5,{color:0xe59a68,metal:.55}], gold:[12,5,{color:0xffc04a,rough:.55}],
  porcelain:[24,8,{physical:1}], ice:[7,9,{physical:1}], lacquer:[24,8,{physical:1}],
};

// rain on every surface: darker, shinier, with puddles that gather on flat ground, drop rings and passing cloud shade.
// How mirror-like a pixel is goes into alpha, for the reflection pass.
function wetten(s,U,dep){ Object.assign(s.uniforms,U);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP,vWN;').replace('#include <project_vertex>','#include <project_vertex>\n vWP=(modelMatrix*vec4(transformed,1.)).xyz; vWN=normalize(mat3(modelMatrix)*objectNormal);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vWP,vWN;uniform sampler2D uGT;uniform vec4 uGB;uniform float uGK;uniform float uCau,uWet,uPud,uRain,uT,uCl,uPol,uDet;
float wh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float wn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wh(i),wh(i+vec2(1,0)),f.x),mix(wh(i+vec2(0,1)),wh(i+vec2(1,1)),f.x),f.y);}
vec2 drop(vec2 p,float t){vec2 i=floor(p),f=fract(p)-.5,o=vec2(0.);float k=wh(i),q=fract(t*(.7+.5*k)+k*9.);vec2 c=(vec2(wh(i+3.1),wh(i+7.7))-.5)*.5;vec2 d=f-c;float l=length(d);float w=(l-q*.42);o=d/(l+.001)*sin(w*62.)*smoothstep(.07,.0,abs(w))*(1.-q)*(1.-q);return o;}
float mirror=0.;`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 { float upD=normalize(vWN).y; float ds=length(vViewPosition); if(uDet>.01){ float mv=wn(vWP.xz*.085+vWP.y*.11)*.6+wn(vWP.xz*.29+vWP.yy*.2+3.)*.4; diffuseColor.rgb*=1.+(mv-.5)*.20*uDet; roughnessFactor=clamp(roughnessFactor+(mv-.5)*.10*uDet,.03,1.);
   float nr=smoothstep(8.,1.6,ds)*uDet; if(nr>.01){ vec3 an=abs(vWN); vec2 dp=an.y>.6?vWP.xz:an.x>an.z?vWP.zy:vWP.xy; float g0=wn(dp*46.)*.6+wn(dp*113.+5.)*.4; vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal),r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gr=sign(dt)*(dFdx(g0)*r1+dFdy(g0)*r2); normal=normalize(abs(dt)*normal-gr*.0035*nr); diffuseColor.rgb*=1.+(g0-.5)*.16*nr; roughnessFactor=clamp(roughnessFactor+(g0-.5)*.16*nr,.03,1.); } }
  mirror=uPol*smoothstep(.52,.10,roughnessFactor)*smoothstep(.93,.995,upD)*.55; }
 if(uWet>.001){ float up=normalize(vWN).y; float ex=smoothstep(.25,.95,up); vec2 wp=vWP.xz; float n1=wn(wp*.15)*.58+wn(wp*.41+7.)*.3+wn(wp*1.9)*.12; float pu=smoothstep(.63-.22*uPud,.67-.18*uPud,n1)*smoothstep(.982,.998,up)*step(.01,uPud); float w=uWet*mix(.45,1.,ex); float por=(1.-metalnessFactor)*smoothstep(.12,.6,roughnessFactor);
  float pk2=smoothstep(.02,.22,uWet); w=max(w,pu*pk2); diffuseColor.rgb*=mix(1.,mix(.55,.36,pu),w*por); roughnessFactor=mix(roughnessFactor,roughnessFactor*.38+.05,w); roughnessFactor=mix(roughnessFactor,.04,pu*pk2);
  vec2 rp=vec2(0.); if(uRain>.01&&up>.9){ rp=(drop(wp*1.7,uT)+drop(wp*2.3+4.,uT*1.13+.4)*.8)*uRain; } rp+=vec2(wn(wp*2.4+uT*.8)-.5,wn(wp*2.4-uT*.7+9.)-.5)*.02;
  vec3 pn=normalize((viewMatrix*vec4(rp.x*.5,1.,rp.y*.5,0.)).xyz); normal=normalize(mix(normal,pn,clamp(pu*pk2,0.,.97))); if(uRain>.01)normal=normalize(normal+(viewMatrix*vec4(rp.x,0.,rp.y,0.)).xyz*.35*ex*(1.-pu));
  mirror=max(mirror,mix(uWet*.30*ex*ex,.94*pk2,pu)*smoothstep(.55,.9,up)); }`).replace('#include <opaque_fragment>',`if(uCl>.001){ float cs=wn(vWP.xz*.021+vec2(uT*.05,uT*.031))*.65+wn(vWP.xz*.06+vec2(uT*.05,uT*.03))*.35; outgoingLight*=1.-uCl*.36*smoothstep(.44,.62,cs); }
if(uCau>.01){ float cu=smoothstep(.1,.9,normalize(vWN).y); vec2 cp=vWP.xz*.42; vec2 cw=vec2(wn(cp*.7+uT*.16),wn(cp*.7+9.-uT*.13))*2.6; float c1=1.-abs(wn(cp+cw+uT*.11)*2.-1.),c2=1.-abs(wn(cp*1.27-cw.yx+5.-uT*.14)*2.-1.); float cc=pow(c1*c2,3.4); outgoingLight*=1.+uCau*cu*(cc*3.4-.28); }
#include <opaque_fragment>
 gl_FragColor.a=1.-mirror;`).replace('#include <aomap_fragment>',`#include <aomap_fragment>
 if(uGK>.01){ vec2 gq=(vWP.xz-uGB.xy)*uGB.zw; vec2 ge=smoothstep(vec2(0.),vec2(.04),gq)*smoothstep(vec2(0.),vec2(.04),1.-gq); float gm=ge.x*ge.y*uGK; if(gm>.01){ vec4 g=texture2D(uGT,gq); float up=normalize(vWN).y; float a1=mix(1.,g.r,smoothstep(1.1,.2,abs(vWP.y-g.g))*smoothstep(.15,.8,up)); float a2=1.-.45*exp(-max(vWP.y-g.b,0.)*.8)*smoothstep(.75,.1,abs(up)); float ga=mix(1.,a1*a2,gm); reflectedLight.indirectDiffuse*=ga; reflectedLight.directDiffuse*=mix(1.,ga,.42); reflectedLight.indirectSpecular*=mix(1.,ga,.7); } }`);
  // depth: slide the lookup along the view until it meets the bumps, then read every map from there
  if(dep){ const C=THREE.ShaderChunk,G=t=>t.replace(/texture2D\( (\w+), v\w+Uv \)/g,'textureGrad( $1, pUv, pDx, pDy )'); s.uniforms.uDep={value:dep}; s.uniforms.uPom=U.uPom; s.fragmentShader='uniform float uDep,uPom;\n'+s.fragmentShader.replace('#include <map_fragment>',`vec2 pUv=vMapUv,pDx=dFdx(vMapUv),pDy=dFdy(vMapUv);
 { float pd=length(vViewPosition),pk=smoothstep(30.,7.,pd)*uPom; if(pk>.02){ vec3 pn=normalize(vNormal); mat3 tb=getTangentFrame(-vViewPosition,pn,vMapUv); vec3 ev=normalize(vViewPosition); vec3 vt=vec3(dot(ev,tb[0]),dot(ev,tb[1]),max(dot(ev,pn),.16)); vec2 sl=-vt.xy/vt.z*uDep*pk; const float NS=14.; float hy=1.,la=0.,ph=1.; vec2 u0=pUv; float jt=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*.6;
  for(float i=0.;i<NS;i++){ float t=(i+jt)/NS; hy=1.-t; vec2 q=u0+sl*t; float hh=textureGrad(normalMap,q,pDx,pDy).a; if(hh>=hy){ float b=hh-hy,a=ph-la; float w=a/(a+b+1e-4); pUv=u0+sl*mix(max(t-1./NS,0.),t,w); break; } ph=hy; la=hh; pUv=q; } } }
`+G(C.map_fragment)).replace('#include <roughnessmap_fragment>',G(C.roughnessmap_fragment)).replace('#include <metalnessmap_fragment>',G(C.metalnessmap_fragment)).replace('#include <normal_fragment_maps>',G(C.normal_fragment_maps)).replace('#include <aomap_fragment>',G(C.aomap_fragment)); } }

export class Tex {
  constructor(renderer, size, lv=2){ this.wet={uWet:{value:0},uPud:{value:0},uRain:{value:0},uT:{value:0},uCl:{value:0},uPol:{value:1},uDet:{value:1},uGT:{value:null},uGB:{value:new THREE.Vector4(0,0,1,1)},uGK:{value:0},uPom:{value:1},uCau:{value:0}}; this.hq=lv>1; this.r=renderer; this.size=size; this.cache={}; this.mats={};
    this.scene=new THREE.Scene(); this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    this.mat=new THREE.ShaderMaterial({uniforms:{T:{value:0},P:{value:0},N:{value:size},Lo:{value:0},Hi:{value:1},Hm:{value:null}},fragmentShader:FRAG,depthTest:false,
      vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}'});
    this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.mat)); }
  maps(id){ if(this.cache[id])return this.cache[id]; const out=[]; const old=this.r.getRenderTarget(),ht=HT[id]||[0,1]; this.mat.uniforms.Lo.value=ht[0]; this.mat.uniforms.Hi.value=ht[1];
    for(const p of [0,2,1]){ const rt=new THREE.WebGLRenderTarget(this.size,this.size,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,
        wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,depthBuffer:false,anisotropy:Math.min(12,this.r.capabilities.getMaxAnisotropy()),colorSpace:p===0?THREE.SRGBColorSpace:THREE.NoColorSpace});
      this.mat.uniforms.T.value=id; this.mat.uniforms.P.value=p; this.mat.uniforms.N.value=this.size; this.mat.uniforms.Hm.value=p===1?out[2]:null;
      this.r.setRenderTarget(rt); this.r.render(this.scene,this.cam); out[p]=rt.texture; }
    this.r.setRenderTarget(old); return this.cache[id]=out; }
  get(name){ if(this.mats[name])return this.mats[name]; const d=MATS[name]||MATS.oak; const [c,o,n]=this.maps(d[0]); const x=d[2]||{};
    const m=x.glass?new THREE.MeshPhysicalMaterial({transparent:true,opacity:.22,clearcoat:1,clearcoatRoughness:.02,depthWrite:false,side:THREE.DoubleSide}):x.physical?new THREE.MeshPhysicalMaterial({clearcoat:1,clearcoatRoughness:.04}):FAB[name]&&this.hq?new THREE.MeshPhysicalMaterial({sheen:1,sheenRoughness:.48,sheenColor:new THREE.Color(.20,.19,.18)}):new THREE.MeshStandardMaterial();
    m.map=c; m.roughnessMap=o; m.metalnessMap=o; m.normalMap=n; m.aoMap=o; m.aoMapIntensity=1; const dep=this.hq&&!x.glass&&HT[d[0]]?.[2]?HT[d[0]][2]/d[1]:0; m.roughness=x.rough||1; m.metalness=x.metal??1; m.vertexColors=true; if(x.color)m.color.set(x.color);
    m.name=name; if(!x.glass)m.onBeforeCompile=s=>wetten(s,this.wet,dep); const ck=(x.glass?'g':'w')+(dep>0?'d':'')+(name==='belt'||name==='stream'?'b':''); m.customProgramCacheKey=()=>ck; if(name==='belt'||name==='stream'){ this.scroll=this.scroll||{value:0}; m.onBeforeCompile=s=>{ wetten(s,this.wet,0); s.uniforms.uSc=this.scroll; s.vertexShader='uniform float uSc;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n vMapUv.y-=uSc; vNormalMapUv.y-=uSc; vRoughnessMapUv.y-=uSc; vMetalnessMapUv.y-=uSc; vAoMapUv.y-=uSc;'); }; } if(x.glass){m.metalnessMap=null;m.metalness=0;m.roughnessMap=null;m.roughness=.05;m.map=null;m.aoMap=null;} return this.mats[name]=m; }
}
export const tileOf = n => (MATS[n]||MATS.oak)[1];
