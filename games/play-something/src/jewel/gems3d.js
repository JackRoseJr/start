/* Jewels Game: real cut stones, drawn with WebGL2.
   Each gem is a solid described by its facet planes. When a level opens, a ray is traced
   through every pixel of every stone (refraction, total internal reflection, path length)
   at the exact size it has on this screen; the results are kept in a texture. Each frame
   then only has to look up where that ray leaves the stone in a small lighting studio, so
   facets flash as the light moves. Cabochons, rocks, crates and ore are baked the same way
   as surfaces. Nothing is downloaded. Without WebGL2 the game keeps its drawn gems. */
var J3=(function(){
'use strict';
var gl=null,cv=null,on=false,host=null,P={},vao=null,qb=null,ib=null,why='';
var N=8,cs=40,dpr=1,Q=1,W=0,H=0,pad=0,mask=[],SZ=0,layers=0,atlas=null,envT=null,envS=null,slots={},slotN=0,cache={};
var fbo=null,fbT=null,b1=null,b2=null,bt=null,boardT=null,boardF=null,hdr=false,boardDirty=true;
var sprites=[],parts=[],lights=[],bolts=[],raf=0,last=0,T0=performance.now(),sway=[0,0],swT=[0,0],shk=0,shkT=0,rm=false,lvl=0,slow=0,fast=0,frames=0,sub=4,spd=function(){return 1};
var theme={tint:[.05,.42,.29],frame:'glow',set:[],skin:'granite'},fxl='flashy';
function clamp(v,a,b){return v<a?a:v>b?b:v}
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hx(c){if(typeof c!=='string')return c;var m=/^#(..?)(..?)(..?)$/.exec(c)||[0,'ff','ff','ff'];return[1,2,3].map(function(i){var h=m[i];if(h.length<2)h+=h;return Math.pow(parseInt(h,16)/255,2.2)})}

/* ---------------------------------------------------------------- outlines (x right, y down) */
function poly(n,r,rot,sx,sy){var a=[];for(var i=0;i<n;i++){var t=rot+i*Math.PI*2/n;a.push([Math.cos(t)*r*(sx||1),Math.sin(t)*r*(sy||1)])}return a}
function curve(f,n){var a=[];for(var i=0;i<n;i++)a.push(f(i/n*Math.PI*2));return a}
function soft(p,k,seg){/* round the corners of a convex outline */var o=[],n=p.length;for(var i=0;i<n;i++){var a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],u=[b[0]+(a[0]-b[0])*k,b[1]+(a[1]-b[1])*k],v=[b[0]+(c[0]-b[0])*k,b[1]+(c[1]-b[1])*k];for(var j=0;j<=seg;j++){var t=j/seg,s=1-t;o.push([s*s*u[0]+2*s*t*b[0]+t*t*v[0],s*s*u[1]+2*s*t*b[1]+t*t*v[1]])}}return o}
var UP=-Math.PI/2;
var OUT={
 kite:soft([[0,-1],[.86,-.30],[0,1],[-.86,-.30]],.10,3),
 hex:soft(poly(6,1.02,0,.98,.98),.10,3),
 step8:[[-.50,-.98],[.50,-.98],[.80,-.68],[.80,.68],[.50,.98],[-.50,.98],[-.80,.68],[-.80,-.68]],
 round:poly(40,.97,0),
 tri:curve(function(t){var a=t+UP,k=.80+.20*Math.pow(Math.abs(Math.cos(1.5*t)),1.25);return[Math.cos(a)*k*1.06,Math.sin(a)*k*1.06+.13]},48),
 cushion:curve(function(t){var c=Math.cos(t),s=Math.sin(t),q=Math.pow(Math.pow(Math.abs(c),3.4)+Math.pow(Math.abs(s),3.4),-1/3.4);return[c*q*.88,s*q*.88]},48),
 pear:curve(function(t){var s=Math.sin(t/2);return[Math.sin(t)*Math.pow(s,1.05)*.88,-Math.cos(t)*.99]},48),
 oval:curve(function(t){return[Math.cos(t)*.99,Math.sin(t)*.74]},48),
 ovalv:curve(function(t){return[Math.cos(t)*.74,Math.sin(t)*.98]},48),
 pent:soft(poly(5,1.03,UP),.12,3),
 marq:curve(function(t){var s=Math.sin(t);return[Math.cos(t)*Math.pow(Math.abs(Math.sin(t)),.35)*0+s*.60*(1-.10*Math.cos(2*t)),-Math.cos(t)*.99]},48),
 rhomb:soft([[0,-1],[.98,0],[0,1],[-.98,0]],.16,4),
 square:soft([[-.80,-.80],[.80,-.80],[.80,.80],[-.80,.80]],.06,2),
 bag:[[-.46,-.98],[.46,-.98],[.62,-.82],[.62,.82],[.46,.98],[-.46,.98],[-.62,.82],[-.62,-.82]],
 shield:soft([[-.86,-.80],[.86,-.80],[.90,-.10],[0,1],[-.90,-.10]],.16,4),
 blade:soft([[.10,-1],[.72,-.10],[.60,.86],[-.52,.90],[-.78,.02]],.10,3),
 barrel:[[-.60,-.88],[.60,-.88],[.90,-.50],[.90,.50],[.60,.88],[-.60,.88],[-.90,.50],[-.90,-.50]]
};
/* the marquise outline as a true lens */
OUT.marq=(function(){var a=[],i,n=22;for(i=0;i<n;i++){var y=-1+2*i/n;a.push([.70*Math.pow(1-y*y,.80),y*.99])}for(i=0;i<n;i++){var y2=1-2*i/n;a.push([-.70*Math.pow(1-y2*y2,.80),y2*.99])}return a})();

/* ---------------------------------------------------------------- the stones
   f: faceted  c: polished dome.  col: light left after one gem-radius of travel, body: glow of the stone itself */
var K={
 Ruby:{f:'kite',st:'b',m:8,n:1.80,col:[.95,.16,.20],body:[.80,.010,.030],fire:.030},
 Sapphire:{f:'hex',st:'b',m:12,n:1.80,col:[.20,.44,.97],body:[.012,.085,.74],fire:.030},
 Emerald:{f:'step8',st:'s',n:1.74,col:[.17,.90,.46],body:[.004,.46,.115],fire:.018},
 Topaz:{f:'round',st:'b',m:8,n:1.80,col:[1,.885,.34],body:[1.30,.76,.020],fire:.035},
 Amethyst:{f:'tri',st:'b',m:6,n:1.76,col:[.66,.26,.95],body:[.36,.022,.68],fire:.030},
 Citrine:{f:'barrel',st:'s',n:1.74,col:[1,.56,.17],body:[1.25,.27,.005],fire:.022},
 Aquamarine:{f:'pear',st:'b',m:8,n:1.76,col:[.40,.94,.93],body:[.010,.55,.54],fire:.032},
 Diamond:{f:'round',st:'b',m:8,n:2.30,col:[.97,.985,1],body:[.16,.20,.25],fire:.085},
 Garnet:{f:'oval',st:'b',m:10,n:1.80,col:[.86,.10,.13],body:[.44,.004,.018],fire:.028},
 Tanzanite:{f:'pent',st:'b',m:10,n:1.78,col:[.44,.37,.96],body:[.095,.055,.64],fire:.030},
 'Fire Opal':{f:'marq',st:'b',m:8,n:1.72,col:[.99,.42,.10],body:[.95,.125,.004],fire:.050},
 Peridot:{f:'pear',st:'b',m:8,n:1.76,col:[.70,.93,.17],body:[.32,.56,.006],fire:.028},
 Spinel:{f:'square',st:'p',n:1.80,col:[.96,.24,.72],body:[.74,.018,.33],fire:.032},
 Zircon:{f:'kite',st:'b',m:8,n:1.95,col:[.97,.70,.40],body:[.52,.215,.05],fire:.060},
 Tourmaline:{f:'bag',st:'s',n:1.74,col:[.96,.36,.58],col2:[.30,.86,.46],body:[.72,.055,.20],body2:[.02,.34,.10],fire:.022},
 Alexandrite:{f:'cushion',st:'b',m:8,n:1.80,col:[.36,.84,.74],col2:[.72,.32,.80],body:[.02,.31,.27],body2:[.26,.03,.38],fire:.034},
 Prism:{f:'round',st:'b',m:8,n:2.35,col:[.99,.99,1],body:[.24,.24,.28],fire:.16,rainbow:1},
 Opal:{c:'oval',p:'opal',body:[.62,.66,.70]},
 Pearl:{c:'round',p:'pearl',body:[.84,.78,.70],h:.96},
 Onyx:{c:'rhomb',p:'onyx',body:[.012,.013,.016],flat:1},
 Jade:{c:'ovalv',p:'jade',body:[.035,.36,.13]},
 Moonstone:{c:'round',p:'moon',body:[.42,.52,.70]},
 Turquoise:{c:'hex',p:'turq',body:[.025,.52,.50],flat:1},
 Obsidian:{c:'blade',p:'obsid',body:[.026,.016,.045],flat:1},
 'Rose Quartz':{c:'pear',p:'rose',body:[.85,.30,.42]},
 Lapis:{c:'cushion',p:'lapis',body:[.018,.055,.44],flat:1},
 Sunstone:{c:'shield',p:'sun',body:[.88,.30,.045],flat:1},
 Bloodstone:{c:'oval',p:'blood',body:[.014,.125,.050]}
};

/* ---------------------------------------------------------------- facet planes [nx,ny,nz,d] */
function facets(k){
 var o=OUT[k.f],n=o.length,pl=[],g=.035,i,T=.56,zt=.335,D=.80;
 function sup(a){var c=Math.cos(a),s=Math.sin(a),m=-9;for(var i=0;i<n;i++){var v=o[i][0]*c+o[i][1]*s;if(v>m)m=v}return m}
 function thr(a,r,z,sl){/* through radius r (along azimuth a) at height z, slope sl; sl<0 faces down */var s=Math.sin(Math.abs(sl)),c=Math.cos(sl)*(sl<0?-1:1);pl.push([Math.cos(a)*s,Math.sin(a)*s,c,r*s+z*c])}
 function via(a,r1,z1,r2,z2,up){/* through two heights at the same azimuth */var dr=r1-r2,dz=z2-z1,l=Math.hypot(dr,dz)||1,nr=Math.abs(dz)/l,nz=dr/l*(up?1:-1);pl.push([Math.cos(a)*nr,Math.sin(a)*nr,nz,r1*nr+z1*nz])}
 for(i=0;i<n;i++){var p=o[i],q=o[(i+1)%n],ex=q[0]-p[0],ey=q[1]-p[1],l=Math.hypot(ex,ey);if(l<1e-5)continue;var nx=ey/l,ny=-ex/l;if(nx*p[0]+ny*p[1]<0){nx=-nx;ny=-ny}pl.push([nx,ny,0,nx*p[0]+ny*p[1]])}
 if(k.st==='b'){
  var m=k.m;for(i=0;i<m;i++){var a=UP+i*2*Math.PI/m,b=a+Math.PI/m,q1=a+Math.PI/m/2,q2=a-Math.PI/m/2,h=sup(a),hb=sup(b);
   via(a,h,g,T*h*1.10,zt,true);thr(b,T*hb*.985,zt,.40);via(q1,sup(q1),g*1.15,T*sup(q1)*1.19,zt,true);via(q2,sup(q2),g*1.15,T*sup(q2)*1.19,zt,true);
   via(a,h,-g,0,-D,false);via(q1,sup(q1),-g,0,-D*1.10,false);via(q2,sup(q2),-g,0,-D*1.10,false);via(b,hb*.985,-g*1.6,0,-D*1.05,false)}
 }else{
  var az=[],e;for(i=0;i<n;i++){e=[o[(i+1)%n][0]-o[i][0],o[(i+1)%n][1]-o[i][1]];if(Math.hypot(e[0],e[1])<.12)continue;var na=Math.atan2(-e[0],e[1]);if(Math.cos(na)*o[i][0]+Math.sin(na)*o[i][1]<0)na+=Math.PI;az.push(na)}
  var mn=9;az.forEach(function(a){mn=Math.min(mn,sup(a))});
  az.forEach(function(a){var h=sup(a);thr(a,h,g,.98);thr(a,h-.105,g+.125,.72);thr(a,h-.225,g+.215,.44);
   thr(a,h,-g,-1.10);thr(a,h-.10,-g-.17,-.90);thr(a,h-.26,-g-.36,-.74);if(k.st==='p')thr(a,h-.42,-g-.50,-.62)});
  if(k.st==='p')for(i=0;i<4;i++){var d=Math.PI/4+i*Math.PI/2,hd=sup(d);via(d,hd,-g,0,-.86,false);via(d,hd,g,hd*.62,zt,true);[-.22,.22,-.42,.42].forEach(function(u,j){via(d+u,sup(d+u),-g,0,-.86*(j<2?1.05:1.10),false)})}
  zt=g+.27;D=.8}
 pl.push([0,0,1,zt]);pl.push([0,0,-1,D+.02]);return pl}

/* ---------------------------------------------------------------- bake one stone: three RGBA float layers */
var EXT=1.10;
function bakeGem(k,S){
 var pl=facets(k),n=pl.length,px=new Float64Array(n),py=new Float64Array(n),pz=new Float64Array(n),pd=new Float64Array(n),i;
 pl.forEach(function(p,i){px[i]=p[0];py[i]=p[1];pz[i]=p[2];pd[i]=p[3]});
 var A=new Float32Array(S*S*4),B=new Float32Array(S*S*4),C=new Float32Array(S*S*4),eta=1/k.n,CZ=8,half=S>>1;
 /* every cut is the same left and right: trace one half, mirror the other */
 for(var y=0;y<S;y++)for(var x=0;x<half;x++){
  var X=((x+.5)/S*2-1)*EXT,Y=((y+.5)/S*2-1)*EXT,l=1/Math.sqrt(X*X+Y*Y+CZ*CZ),dx=X*l,dy=Y*l,dz=-CZ*l,ti=-1e9,to=1e9,fi=-1,j=(y*S+x)*4;
  for(i=0;i<n;i++){var dn=px[i]*dx+py[i]*dy+pz[i]*dz,t=(pd[i]-pz[i]*CZ)/(dn||1e-12);if(dn<0){if(t>ti){ti=t;fi=i}}else if(dn>0){if(t<to)to=t}else if(pd[i]<pz[i]*CZ)to=-1e9}
  if(ti>=to||fi<0){C[j]=-1;continue}
  var nx=px[fi],ny=py[fi],nz=pz[fi],ci=-(nx*dx+ny*dy+nz*dz),ct=Math.sqrt(Math.max(0,1-eta*eta*(1-ci*ci))),r0=(ci-k.n*ct)/(ci+k.n*ct),r1=(k.n*ci-ct)/(k.n*ci+ct),F=(r0*r0+r1*r1)*.5,q=eta*ci-ct;
  var ox=dx*ti,oy=dy*ti,oz=CZ+dz*ti;dx=eta*dx+q*nx;dy=eta*dy+q*ny;dz=eta*dz+q*nz;
  var w=1-F,len=0,b1w=0,b2w=0,s1=0,s2=0,nn=k.n;
  for(var bo=0;bo<9&&w>.03;bo++){
   var tm=1e9,fo=-1;for(i=0;i<n;i++){var d2=px[i]*dx+py[i]*dy+pz[i]*dz;if(d2>1e-9){var t2=(pd[i]-px[i]*ox-py[i]*oy-pz[i]*oz)/d2;if(t2<tm){tm=t2;fo=i}}}
   if(fo<0)break;if(tm<0)tm=0;ox+=dx*tm;oy+=dy*tm;oz+=dz*tm;len+=tm;
   var mx=px[fo],my=py[fo],mz=pz[fo],co=mx*dx+my*dy+mz*dz,s=nn*nn*(1-co*co),R=1,cx=0;
   if(s<1){cx=Math.sqrt(1-s);var u=(nn*co-cx)/(nn*co+cx),v=(co-nn*cx)/(co+nn*cx);R=(u*u+v*v)*.5;
    var W1=w*(1-R),ex=nn*dx-(nn*co-cx)*mx,ey=nn*dy-(nn*co-cx)*my,ez=nn*dz-(nn*co-cx)*mz,sc=W1*(ez>0?1:.30);
    if(sc>s1){s2=s1;b2w=b1w;B[j]=A[j];B[j+1]=A[j+1];B[j+2]=A[j+2];B[j+3]=A[j+3];s1=sc;b1w=W1;A[j]=ex;A[j+1]=ey;A[j+2]=ez;A[j+3]=len}
    else if(sc>s2){s2=sc;b2w=W1;B[j]=ex;B[j+1]=ey;B[j+2]=ez;B[j+3]=len}}
   w*=R;dx-=2*co*mx;dy-=2*co*my;dz-=2*co*mz}
  if(!s1){A[j]=dx;A[j+1]=dy;A[j+2]=dz;A[j+3]=len;b1w=.5}
  C[j]=b1w;C[j+1]=b2w;C[j+2]=nx;C[j+3]=ny}
 for(y=0;y<S;y++)for(x=0;x<half;x++){var f=(y*S+x)*4,t0=(y*S+S-1-x)*4;for(i=0;i<4;i++){A[t0+i]=A[f+i];B[t0+i]=B[f+i];C[t0+i]=C[f+i]}A[t0]=-A[f];B[t0]=-B[f];C[t0+2]=-C[f+2]}
 return[A,B,C]}

/* ---------------------------------------------------------------- noise for the surfaces */
var PERM=(function(){var r=rng(77),p=[],i;for(i=0;i<256;i++)p[i]=i;for(i=255;i>0;i--){var j=Math.floor(r()*(i+1)),t=p[i];p[i]=p[j];p[j]=t}return p.concat(p)})();
function h2(x,y){return PERM[(PERM[x&255]+y)&255]/255}
function vn(x,y){var X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);var a=h2(X,Y),b=h2(X+1,Y),c=h2(X,Y+1),d=h2(X+1,Y+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,y,o){var s=0,a=.5,m=0;for(var i=0;i<o;i++){s+=a*vn(x,y);m+=a;x=x*2.03+17.1;y=y*2.03+9.7;a*=.5}return s/m}
var vr=[0,0,0,0];
function vor(x,y){/* nearest, second, cell id, id2 */var X=Math.floor(x),Y=Math.floor(y),a=9,b=9,id=0,i2=0;for(var j=-1;j<2;j++)for(var i=-1;i<2;i++){var cx=X+i,cy=Y+j,qx=cx+h2(cx,cy)-x,qy=cy+h2(cx+37,cy+11)-y,d=qx*qx+qy*qy;if(d<a){b=a;a=d;id=h2(cx+5,cy+91);i2=h2(cx+59,cy+23)}else if(d<b)b=d}vr[0]=Math.sqrt(a);vr[1]=Math.sqrt(b);vr[2]=id;vr[3]=i2;return vr}
function mix(a,b,t){return a+(b-a)*t}
function mix3(a,b,t){return[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]}
function sst(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
function edges(o){return o.map(function(p,i){var q=o[(i+1)%o.length],ex=q[0]-p[0],ey=q[1]-p[1],l=Math.hypot(ex,ey)||1,nx=ey/l,ny=-ex/l;if(nx*p[0]+ny*p[1]<0){nx=-nx;ny=-ny}return[nx,ny,nx*p[0]+ny*p[1]]})}
/* turn a height field + colour into layers.  A: normal, height   B: colour, gloss   C: kind, occlusion, emissive/phase, metal/phase */
function surface(S,code,hf,col,ao){
 var h=new Float32Array(S*S),A=new Float32Array(S*S*4),B=new Float32Array(S*S*4),C=new Float32Array(S*S*4),x,y,st=2*EXT/S,r=Math.max(2,Math.round(S*.045));
 for(y=0;y<S;y++)for(x=0;x<S;x++)h[y*S+x]=hf(((x+.5)/S*2-1)*EXT,((y+.5)/S*2-1)*EXT);
 function H(x,y){return x<0||y<0||x>=S||y>=S?-9:h[y*S+x]}
 for(y=0;y<S;y++)for(x=0;x<S;x++){var i=y*S+x,j=i*4,z=h[i];if(z<=-8){C[j]=-1;continue}
  var a=H(x-1,y),b=H(x+1,y),c=H(x,y-1),d=H(x,y+1);if(a<-8)a=z-st*1.6;if(b<-8)b=z-st*1.6;if(c<-8)c=z-st*1.6;if(d<-8)d=z-st*1.6;
  var gx=(a-b)/(2*st),gy=(c-d)/(2*st),l=1/Math.sqrt(gx*gx+gy*gy+1);A[j]=gx*l;A[j+1]=gy*l;A[j+2]=l;A[j+3]=z;
  var o=0;if(ao){for(var k=0;k<8;k++){var q=H(x+Math.round(Math.cos(k*.785)*r),y+Math.round(Math.sin(k*.785)*r));if(q>-8)o+=clamp((q-z)*3.2,0,.5)}}
  var X=((x+.5)/S*2-1)*EXT,Y=((y+.5)/S*2-1)*EXT,m=col(X,Y,z,l);
  B[j]=m[0];B[j+1]=m[1];B[j+2]=m[2];B[j+3]=m[3];C[j]=code;C[j+1]=1-Math.min(.75,o*.30);C[j+2]=m[4]||0;C[j+3]=m[5]||0}
 return[A,B,C]}
function bakeCab(k,S){
 var ed=edges(OUT[k.c]),hh=k.h||.52,fl=k.flat,b=k.body;
 function dist(x,y){var d=9;for(var i=0;i<ed.length;i++){var v=ed[i][2]-ed[i][0]*x-ed[i][1]*y;if(v<d)d=v}return d}
 function hf(x,y){var d=dist(x,y);if(d<=0)return-9;if(k.p==='pearl'){return Math.sqrt(Math.max(.0004,.945-x*x-y*y))}
  if(fl){var e=clamp(d/.40,0,1);return .36*Math.pow(1-Math.pow(1-e,2.3),.62)+.07*Math.sqrt(Math.max(0,1-(x*x+y*y)*.55))}
  /* a smooth dome over any outline: height from the smallest scaled radius */
  var m=0;for(var i=0;i<ed.length;i++){var v=(ed[i][0]*x+ed[i][1]*y)/ed[i][2];if(v>m)m=v}return hh*Math.sqrt(Math.max(.0004,1-m*m))}
 function col(x,y,z,nz){var p=k.p,t,u,v,c=b;
  if(p==='opal'){vor(x*3.1+3,y*3.1+7);t=vr[1]-vr[0];u=vr[2];vor(x*8.3+1,y*8.3+4);v=vr[2];var m=fbm(x*2+9,y*2,4);return[mix(.60,.80,m),mix(.66,.80,m),mix(.72,.86,m),.97,u*.7+v*.3,sst(.02,.12,t)*sst(.28,.62,fbm(x*3+1,y*3+5,3)*.55+v*.45)]}
  if(p==='pearl'){t=fbm(x*3,y*3,3);return[b[0],b[1],b[2]*mix(.96,1.05,t),.92,0,0]}
  if(p==='onyx'){t=y*.9+x*.35+.10*fbm(x*2,y*2,3);u=sst(.015,0,Math.abs(t-.10)-.035)+.55*sst(.010,0,Math.abs(t-.24)-.012);return[mix(b[0],.62,u),mix(b[1],.60,u),mix(b[2],.58,u),1,0,0]}
  if(p==='jade'){t=fbm(x*2.2+3,y*2.2,5);u=fbm(x*6,y*3+8,4);c=mix3([.016,.20,.060],[.12,.56,.27],sst(.28,.72,t));c=mix3(c,[.42,.74,.52],sst(.60,.82,u)*.5);return[c[0],c[1],c[2],.93,0,.62]}
  if(p==='moon'){t=fbm(x*2,y*2+4,4);return[mix(.40,.60,t),mix(.50,.66,t),mix(.68,.82,t),1,0,.75]}
  if(p==='turq'){vor(x*2.5+fbm(x*4,y*4,3)*.9,y*2.5+fbm(x*4+9,y*4,3)*.9);t=vr[1]-vr[0];u=sst(.085,.015,t)*sst(.35,.62,fbm(x*3+4,y*3,3)+.12);v=fbm(x*3,y*3,4);c=mix3([.012,.40,.41],[.06,.64,.58],v);c=mix3(c,[.045,.022,.010],u);return[c[0],c[1],c[2],mix(.80,.35,u),0,0]}
  if(p==='obsid'){t=fbm(x*1.4+y*3.2,y*1.1,4);u=sst(.52,.70,t);return[mix(.010,.085,u),mix(.008,.050,u),mix(.016,.165,u),1,0,0]}
  if(p==='rose'){t=fbm(x*2.6,y*2.6,5);u=sst(.55,.75,fbm(x*1.6+7,y*4,4));c=mix3([.80,.21,.33],[.95,.47,.56],t);c=mix3(c,[.99,.78,.80],u*.55);return[c[0],c[1],c[2],.98,0,.85]}
  if(p==='lapis'){t=fbm(x*3,y*3,5);u=fbm(x*13+2,y*13,3);v=sst(.74,.80,u);var w=sst(.60,.80,fbm(x*2+3,y*5+1,4))*.55;c=mix3([.008,.022,.24],[.030,.105,.66],t);c=mix3(c,[.46,.50,.62],w*.6);c=mix3(c,[.95,.62,.18],v);return[c[0],c[1],c[2],.85,0,v>.5?-1:0]}
  if(p==='sun'){t=fbm(x*2,y*2,4);vor(x*21,y*21);u=vr[2];return[mix(.80,.96,t),mix(.21,.40,t),mix(.022,.075,t),.97,u,-2]}
  if(p==='blood'){t=fbm(x*3,y*3,5);u=sst(.66,.72,fbm(x*7+5,y*7+3,3));c=mix3([.006,.060,.026],[.030,.20,.085],t);c=mix3(c,[.58,.012,.010],u);return[c[0],c[1],c[2],.93,0,0]}
  return[b[0],b[1],b[2],.9,0,0]}
 return surface(S,-2,hf,col,false)}

/* ---------------------------------------------------------------- rock, ore, dynamite and obsidian blocks */
var SK={
 granite:function(x,y){var t=fbm(x*3,y*3,4),v=vn(x*24,y*24),w=vn(x*31+7,y*31),c=mix3([.10,.10,.105],[.30,.295,.29],t);if(v>.70)c=mix3(c,[.030,.030,.034],.8);if(w>.74)c=mix3(c,[.62,.60,.57],.75);return[c[0],c[1],c[2],.34]},
 ice:function(x,y){var t=fbm(x*2.4,y*2.4,5),v=vor(x*3,y*3),c=v[1]-v[0],k=mix3([.13,.42,.60],[.60,.86,.95],t);k=mix3(k,[.93,.98,1],sst(.07,.0,c)*.75);return[k[0],k[1],k[2],.95,0,-3]},
 lava:function(x,y){var v=vor(x*2.6+fbm(x*4,y*4,3)*.5,y*2.6+fbm(x*4+3,y*4,3)*.5),c=v[1]-v[0],e=sst(.115,.0,c),t=fbm(x*7,y*7,4);return[mix(.018,.060,t),mix(.015,.045,t),mix(.014,.038,t),.30,e*1.0,0]},
 moss:function(x,y){var t=fbm(x*3,y*3,5),m=sst(.44,.58,fbm(x*2.1+4,y*2.1+8,5)),f=vn(x*36,y*36),c=mix3([.10,.10,.095],[.28,.275,.25],t);c=mix3(c,mix3([.030,.085,.012],[.17,.31,.045],f*.7+t*.3),m);return[c[0],c[1],c[2],.25*(1-m)+.02]},
 sand:function(x,y){var s=y*7+fbm(x*2,y*2,4)*2.4,b=.5+.5*Math.sin(s*2.2),g=vn(x*40,y*40),c=mix3([.44,.25,.105],[.80,.58,.32],b*.7+g*.3);return[c[0],c[1],c[2],.10]},
 midnight:function(x,y){var t=fbm(x*2.6,y*2.6,5);vor(x*11,y*11);return[mix(.008,.030,t),mix(.014,.060,t),mix(.050,.19,t),.72,vr[2],-2]},
 amber:function(x,y){var t=fbm(x*2,y*2,5),b=vor(x*4.3,y*4.3),bb=sst(.16,.10,b[0])*(b[2]>.55?1:0),c=mix3([.52,.130,.004],[.96,.46,.040],t);c=mix3(c,[1,.80,.34],bb*.5);return[c[0],c[1],c[2],.96,0,-3]},
 coral:function(x,y){var v=vor(x*5.4,y*5.4),p=sst(.22,.10,v[0]),t=fbm(x*5,y*5,3),c=mix3([.60,.125,.16],[.90,.38,.36],t);c=mix3(c,[.22,.026,.042],p);return[c[0],c[1],c[2],.18]}};
function rockH(seed,chip,porous,glass){
 var r=rng(seed),pl=[],i;for(i=0;i<9;i++){var a=i/9*Math.PI*2+r()*.42;pl.push([Math.cos(a),Math.sin(a),.05+r()*.10,.80+r()*.12])}
 for(i=0;i<13;i++){var a2=r()*Math.PI*2,s=.48+r()*.42;pl.push([Math.cos(a2)*s,Math.sin(a2)*s,Math.sqrt(1-s*s),.70+r()*.10])}
 pl.push([.05,.02,.998,.50]);
 return function(x,y){var wx=x+(fbm(x*3+seed,y*3,3)-.5)*.10,wy=y+(fbm(x*3,y*3+seed,3)-.5)*.10,z=9;for(var i=0;i<pl.length;i++){var p=pl[i],v=(p[3]-p[0]*wx-p[1]*wy)/p[2];if(v<z)z=v}
  if(z<0)return-9;z=Math.min(z,.62);z+=glass?(fbm(x*2.4+seed,y*2.4,3)-.5)*.10:(fbm(x*5+seed,y*5,5)-.5)*.13+(vn(x*26,y*26)-.5)*.016;
  if(chip){vor(x*1.9+3+(fbm(x*5,y*5,3)-.5)*.6,y*1.9+(fbm(x*5+9,y*5,3)-.5)*.6);z-=sst(.05*chip,0,vr[1]-vr[0])*.13}
  if(porous){vor(x*5.4,y*5.4);z-=sst(.22,.06,vr[0])*.09}
  return Math.max(z,.001)}}
function label(S,f){/* small painted decal, read back as colour + alpha */var c=document.createElement('canvas');c.width=c.height=S;var g=c.getContext('2d',{willReadFrequently:true});g.scale(S/2/EXT,S/2/EXT);g.translate(EXT,EXT);f(g);var d=g.getImageData(0,0,S,S).data;return function(x,y){var X=clamp(Math.floor((x/EXT+1)/2*S),0,S-1),Y=clamp(Math.floor((y/EXT+1)/2*S),0,S-1),j=(Y*S+X)*4;return[Math.pow(d[j]/255,2.2),Math.pow(d[j+1]/255,2.2),Math.pow(d[j+2]/255,2.2),d[j+3]/255]}}
function bakeRock(id,S){
 var m=id.split(':'),kind=m[1],hp=+m[2]||1,skin=m[3]||'granite';
 if(kind==='tnt'){var R=.265,lab=label(S,function(g){g.fillStyle='#1c1512';g.fillRect(-.52,-.30,1.04,.60);g.strokeStyle='#caa15a';g.lineWidth=.035;g.strokeRect(-.47,-.25,.94,.50);g.fillStyle='#f3d9a0';g.font='900 .47px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('TNT',0,.03)});
  return surface(S,-3,function(x,y){var i=clamp(Math.round(y/(R*1.94)),-1,1),q=y-i*R*1.94,w=.86+(i===0?.05:0)-Math.abs(i)*.02;if(Math.abs(x)>w||Math.abs(q)>R)return-9;var e=clamp((w-Math.abs(x))/.05,0,1),z=.12+Math.sqrt(Math.max(0,R*R-q*q))*(.90+.10*e)*(i===0?1.12:1);var b=Math.abs(Math.abs(x)-.62);if(b<.075)z+=.030;z+=(vn(x*9+i*7,q*30)-.5)*.008;if(Math.abs(x)<.52&&Math.abs(y)<.30)z=.12+Math.sqrt(Math.max(0,.42*.42-y*y*.55))*.80+.02;return z},
   function(x,y,z){var b=Math.abs(Math.abs(x)-.62),l=lab(x,y),i=clamp(Math.round(y/(R*1.94)),-1,1),t=fbm(x*3+i*9,y*8,4);if(l[3]>.5)return[l[0],l[1],l[2],.32,0,0];if(b<.075)return[.055,.045,.038,.45,0,0];if(Math.abs(x)>.80)return[mix(.45,.62,t),mix(.33,.45,t),mix(.20,.27,t),.10,0,0];return[mix(.46,.66,t),mix(.020,.045,t),mix(.014,.026,t),.42,0,0]},true)}
 if(kind==='obs'){var f=rockH(301,hp<3?(hp===2?1.0:1.7):0,0,1);
  return surface(S,-3,f,function(x,y){vor(x*1.9+3+(fbm(x*5,y*5,3)-.5)*.6,y*1.9+(fbm(x*5+9,y*5,3)-.5)*.6);var c=vr[1]-vr[0],e=hp>=3?sst(.016,.0,c)*.55:sst(hp===2?.055:.095,0,c),t=fbm(x*1.5+y*3,y,4);return[mix(.006,.030,t),mix(.005,.014,t),mix(.014,.062,t),1,e*(hp===1?1.3:.9)*-1,0]},true)}
 var sd=kind==='gold'?131:hp>=2?57:23,base=rockH(sd,kind==='gold'?0:.45,skin==='coral');
 if(kind==='gold'){var gr=SK[skin]||SK.granite;function ore(x,y){return sst(.50,.57,fbm(x*2.3+5,y*2.3+2,4)*.72+fbm(x*7,y*7+3,3)*.28)}
  return surface(S,-3,function(x,y){var z=base(x,y);if(z<-8)return z;return z+ore(x,y)*(.055+.030*vn(x*13,y*13))},function(x,y){var o=ore(x,y),g=SK.granite(x,y);return o>.4?[.98,.62,.16,.86,0,1]:[g[0]*.72,g[1]*.68,g[2]*.62,.30,0,0]},true)}
 if(hp>=2)return surface(S,-3,function(x,y){var z=base(x,y);if(z<-8)return z;var b=Math.abs(y*.97+x*.10),v=Math.abs(x*.97-y*.10);if(b<.125||v<.125){z=Math.max(z,.42)+.075-Math.max(0,.04-Math.min(.125-Math.min(b,v),.04))*.6;var rx=Math.abs(Math.abs(x)-.48),ry=Math.abs(Math.abs(y)-.48),d=b<.125?Math.hypot(rx,y+x*.10):Math.hypot(ry,x-y*.10);if(d<.062)z+=Math.sqrt(.062*.062-d*d)*.8}return z},
  function(x,y){var b=Math.abs(y*.97+x*.10),v=Math.abs(x*.97-y*.10);if(b<.125||v<.125){var t=fbm(x*6,y*6,4),ru=sst(.52,.70,t);return[mix(.36,.24,ru),mix(.35,.10,ru),mix(.36,.04,ru),mix(.62,.2,ru),0,1-ru*.8]}return SK[skin](x,y)},true);
 return surface(S,-3,base,SK[skin]||SK.granite,true)}
function bake(id,S){var k=id+'@'+S;if(cache[k])return cache[k];var r=id.charAt(0)===':'?bakeRock(id,S):K[id].f?bakeGem(K[id],S):bakeCab(K[id],S);cache[k]=r;return r}

/* ---------------------------------------------------------------- the lighting studio the stones look into */
function studio(pins){
 var S=256,d=new Float32Array(S*S*4),r=rng(9),L=[],i,x,y;
 function nrm(a){var l=Math.hypot(a[0],a[1],a[2]);return[a[0]/l,a[1]/l,a[2]/l]}
 for(i=0;i<(pins?46:0);i++){var a=r()*6.283,z=.10+.80*Math.pow(r(),.8),q=Math.sqrt(1-z*z);L.push([Math.cos(a)*q,Math.sin(a)*q,z,.020+.050*r()*r(),7+17*r(),r()])}
 var key=nrm([-.50,-.62,.62]),ku=nrm([.78,-.63,0]),kv=[key[1]*ku[2]-key[2]*ku[1],key[2]*ku[0]-key[0]*ku[2],key[0]*ku[1]-key[1]*ku[0]];
 var fil=nrm([.80,.16,.46]);
 for(y=0;y<S;y++)for(x=0;x<S;x++){var u=(x+.5)/S*2-1,v=(y+.5)/S*2-1,z2=1-Math.abs(u)-Math.abs(v),X=u,Y=v;if(z2<0){X=(1-Math.abs(v))*(u<0?-1:1);Y=(1-Math.abs(u))*(v<0?-1:1)}var n=nrm([X,Y,z2]),c=[0,0,0],j=(y*S+x)*4,up=n[2];
  /* room: soft, uneven, darkest where the viewer stands */
  var rm2=fbm(n[0]*3.2+5,n[1]*3.2+n[2]*2,3),b=up>0?(pins?.055+.50*sst(.40,.74,rm2):.07+.34*sst(.34,.74,rm2)):.022+.04*sst(-.5,0,up);b*=1-.72*sst(.955,.995,up);c=[b*1.02,b,b*.98];
  /* key softbox with a window cross, cool strip opposite */
  var kd=n[0]*key[0]+n[1]*key[1]+n[2]*key[2];if(kd>.2){var a1=(n[0]*ku[0]+n[1]*ku[1]+n[2]*ku[2])/kd,a2=(n[0]*kv[0]+n[1]*kv[1]+n[2]*kv[2])/kd,m=sst(.40,.35,Math.abs(a1))*sst(.31,.26,Math.abs(a2))*sst(.012,.030,Math.abs(a1))*sst(.012,.030,Math.abs(a2));c[0]+=8.2*m;c[1]+=7.8*m;c[2]+=7.0*m}
  var fd=n[0]*fil[0]+n[1]*fil[1]+n[2]*fil[2],m2=sst(.90,.965,fd);c[0]+=1.7*m2;c[1]+=2.1*m2;c[2]+=2.7*m2;
  for(i=0;i<L.length;i++){var l=L[i],dd=n[0]*l[0]+n[1]*l[1]+n[2]*l[2];if(dd<.9)continue;var an=Math.acos(Math.min(1,dd)),g=sst(l[3]*1.35,l[3]*.75,an)*l[4];c[0]+=g*(l[5]<.4?1:.90);c[1]+=g*.95;c[2]+=g*(l[5]<.4?.80:1.05)}
  d[j]=c[0];d[j+1]=c[1];d[j+2]=c[2];d[j+3]=1}
 return tex2(S,S,d)}
function tex2(w,h,d,fl){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,d instanceof Uint16Array?gl.HALF_FLOAT:gl.FLOAT,d);prm(gl.TEXTURE_2D,gl.LINEAR);return t}
function prm(t,f){gl.texParameteri(t,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(t,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(t,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(t,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
/* ---------------------------------------------------------------- shaders (linear light, tone-mapped at the end) */
var HD='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DArray;\n';
var COM='const vec3 LMP=vec3(-.451,-.612,.650);\n'
+'float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}\n'
+'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}\n'
+'float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return s;}\n'
+'uniform sampler2D uEnv,uEnS;vec2 oct(vec3 d){d/=abs(d.x)+abs(d.y)+abs(d.z);return(d.z>=0.?d.xy:(1.-abs(d.yx))*vec2(d.x<0.?-1.:1.,d.y<0.?-1.:1.))*.5+.5;}vec3 env(vec3 d){return textureLod(uEnv,oct(d),0.).rgb;}vec3 enS(vec3 d){return textureLod(uEnS,oct(d),0.).rgb;}\n'
+'vec3 pal(float h){return pow(clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.),vec3(1.6));}\n'
+'float sst(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}\n';
var VS=HD+'in vec2 p;in vec4 a0,a1,a2,a3;uniform vec2 uR,uOff;uniform float uEx;out vec2 vP;out vec2 vW;flat out vec4 v0,v1,v2,v3;\n'
+'void main(){float c=cos(a0.w),s=sin(a0.w);vec2 q=p*uEx;vP=q;v0=a0;v1=a1;v2=a2;v3=a3;float z=a0.z;\n'
+'#ifdef PW\n if(a2.z<.5&&a2.y<.01)z=0.;\n#endif\n'
+' q*=z*a3.xy;vec2 w=a0.xy+uOff+vec2(c*q.x-s*q.y,s*q.x+c*q.y);\n#ifdef SH\n w+=z*vec2(.10,.17)*(1.+a2.w);\n#endif\n vW=w;gl_Position=vec4(w.x/uR.x*2.-1.,1.-w.y/uR.y*2.,0.,1.);}';
/* the stones */
var FS_GEM=HD+COM+'in vec2 vP;in vec2 vW;flat in vec4 v0,v1,v2,v3;out vec4 o;uniform sampler2DArray uM;uniform float uS,uT;uniform int uSub;uniform vec2 uSw;uniform vec4 uAb[16],uAc[16],uBo[16],uBc[16];\n'
+'vec2 w;float cr,sr;vec3 turn(vec3 d){d.xy=vec2(cr*d.x-sr*d.y,sr*d.x+cr*d.y);return normalize(d+vec3(w.y*d.z,-w.x*d.z,w.x*d.y-w.y*d.x));}\n'
+'vec3 fire(vec3 d,float k){return vec3(env(normalize(d-vec3(d.y,-d.x,d.x)*k)).r,env(d).g,env(normalize(d+vec3(d.y,-d.x,d.x)*k)).b);}\n'
+'vec4 one(ivec2 t,int L){vec4 C=texelFetch(uM,ivec3(t,L*3+2),0);if(C.x<-.5&&C.x>-1.5)return vec4(0.);vec4 A=texelFetch(uM,ivec3(t,L*3),0),B=texelFetch(uM,ivec3(t,L*3+1),0);vec3 c;\n'
/* cut stone: two strongest light paths, coloured by how far they travelled */
+' if(C.x>=0.){vec2 lp=vec2(t)/uS*2.-1.;float two=uBc[L].a>.5?(uBc[L].a>1.5?.5+.5*sin(dot(w,vec2(7.,5.))+lp.x*2.2+v2.x*6.):sst(-.30,.34,lp.y+.04*sin(lp.x*9.))):0.;vec3 ab=mix(uAb[L].rgb,uAc[L].rgb,two),bo=mix(uBo[L].rgb,uBc[L].rgb,two);float k=uAb[L].a;\n'
+'  vec3 d1=turn(A.xyz),d2=turn(B.xyz);vec3 e1=fire(d1,k),e2=fire(d2,k*1.3);if(uAc[L].a>.5){e1*=.35+1.5*pal(d1.x*.9+d1.y*.6+uT*.09);e2*=.35+1.5*pal(d2.y*.9-d2.x*.5+.4+uT*.07);}\n'
+'  c=C.x*e1*pow(ab,vec3(A.w*.62))+C.y*e2*pow(ab,vec3(B.w*.62));vec3 n=vec3(C.zw,sqrt(max(0.,1.-dot(C.zw,C.zw))));vec3 nw=vec3(cr*n.x-sr*n.y,sr*n.x+cr*n.y,n.z);float df=max(dot(nw,LMP),0.);\n'
+'  c+=bo*(.055+.22*df);vec3 r=turn(vec3(2.*n.z*n.xy,2.*n.z*n.z-1.));c+=env(r)*(.052+.948*pow(1.-n.z,5.));return vec4(c,1.);}\n'
+' vec3 N=vec3(cr*A.x-sr*A.y,sr*A.x+cr*A.y,A.z);float df=max(dot(N,LMP),0.),g=B.a;vec3 a=B.rgb,R=vec3(2.*N.z*N.xy,2.*N.z*N.z-1.);R=normalize(R+vec3(w.y*R.z,-w.x*R.z,w.x*R.y-w.y*R.x));float F=.05+.95*pow(1.-N.z,5.);\n'
/* polished dome */
+' if(C.x>-2.5){float pt=uBo[L].a,back=pow(clamp(.5-dot(N.xy,normalize(LMP.xy))*.62,0.,1.),2.2);c=a*(.20+.98*df);if(C.w>0.&&pt<.5)c=mix(c,a*(.42+.30*df+1.05*back),C.w);\n'
+'  if(pt>2.5){float s=pow(max(dot(N,normalize(vec3(w*2.2+vec2(-.16,-.12),1.))),0.),9.);c=a*(.17+.40*df+.30*back)+vec3(.10,.42,1.5)*s*.85;}\n'
+'  else if(pt>1.5){c=a*(.30+.80*pow(df*.5+.5,1.6))*mix(vec3(1.),.72+.42*cos(6.283*(N.z*1.15+w.x*.6+vec3(0.,.36,.70))),.42);}\n'
+'  else if(pt>.5){float ph=C.z+dot(w,vec2(1.7,1.3))+dot(N.xy,vec2(.42,.30));float on=.35+.65*sin(ph*21.+C.z*40.);c=a*(.15+.42*df+.35*back)+pal(ph)*C.w*max(on,0.)*1.15;}\n'
+'  if(C.w<-1.5){float s=max(0.,sin(C.z*61.+dot(w,vec2(41.,33.))+dot(N.xy,vec2(5.,7.))));c+=a*pow(s,14.)*5.+vec3(1.,.72,.40)*pow(s,40.)*1.6;}\n'
+'  else if(C.w<-.5){c=a*(enS(R)*.62+.35*df);}\n'
+'  float dk=1.-sst(.015,.10,dot(a,vec3(.33)));c+=enS(R)*(F+dk*.10)*g*g*1.15+dk*(vec3(.30,.36,.46)*pow(1.-N.z,1.6)*.46+vec3(.012,.013,.018));return vec4(c*C.y,1.);}\n'
/* rough stone */
+' vec3 H=normalize(LMP+vec3(0.,0.,1.));float sp=pow(max(dot(N,H),0.),mix(7.,190.,g*g))*mix(.05,1.5,g*g);c=a*(.13+1.16*df)*C.y+vec3(1.,.95,.86)*sp*.55*C.y;\n'
+' if(C.w>.05)c=mix(c,a*(enS(R)*.95+.42*df+.05)*C.y,C.w);else if(C.w<-2.5){float back=pow(clamp(.5-dot(N.xy,normalize(LMP.xy))*.6,0.,1.),2.);c=a*(.30+.52*df+.85*back)*C.y;}else if(C.w<-1.5){float s=max(0.,sin(C.z*57.+dot(w,vec2(37.,29.))));c+=vec3(.30,.52,1.)*pow(s,60.)*1.5;}\n'
+' if(g>.6)c+=enS(R)*F*g*g*C.y;if(C.w>-1.5){float pu=.72+.28*sin(uT*2.3+v2.x*6.);if(C.z>.01)c+=vec3(6.5,1.25,.10)*C.z*C.z*pu;else if(C.z<-.01)c+=vec3(1.9,.35,4.6)*(-C.z)*pu;}\n'
+' return vec4(c,1.);}\n'
+'void main(){int L=int(v1.x+.5);if(max(abs(vP.x),abs(vP.y))>=1.)discard;cr=cos(v0.w);sr=sin(v0.w);w=uSw+v3.zw+(vec2(fract(v2.x*7.13),fract(v2.x*3.71))-.5)*.24;vec2 t=(vP*.5+.5)*uS;ivec2 mx=ivec2(uS)-1;vec4 c;\n'
+' vec2 dx=dFdx(t)*.25,dy=dFdy(t)*.25;if(uSub>2)c=(one(clamp(ivec2(t+dx+dy),ivec2(0),mx),L)+one(clamp(ivec2(t-dx-dy),ivec2(0),mx),L)+one(clamp(ivec2(t+dx-dy),ivec2(0),mx),L)+one(clamp(ivec2(t-dx+dy),ivec2(0),mx),L))*.25;else c=(one(clamp(ivec2(t+dx+dy),ivec2(0),mx),L)+one(clamp(ivec2(t-dx-dy),ivec2(0),mx),L))*.5;\n'
+' if(c.a<.01)discard;c.rgb*=v1.w<0.?1.+v1.w:1.;c.rgb=mix(c.rgb,c.rgb*2.2+c.a*vec3(.85,.82,.76),clamp(v1.w,0.,1.));o=c*v1.z;}';
/* contact shadow and the coloured light a stone throws on the tray */
var FS_SH=HD+COM+'in vec2 vP;flat in vec4 v0,v1,v2,v3;out vec4 o;uniform vec4 uBo[16];uniform vec2 uSw;void main(){float r=length(vP),lift=v2.w;float s=(1.-sst(.55-lift*.3,1.20+lift*.4,r))*(.80-.35*lift);vec3 c=vec3(0.);if(v1.y<.5){vec2 q=vP-vec2(.20,.26)+uSw*.7;float n=vn(q*5.+v2.x*20.+uSw*4.);float g=exp(-dot(q,q)*4.6)*(.25+1.5*n*n);c=uBo[int(v1.x+.5)].rgb*g*.17*sst(1.28,.62,r);}o=vec4(c,s)*v1.z;}';
/* gold and platinum settings that mark the power gems */
var FS_MT=HD+COM+'in vec2 vP;flat in vec4 v0,v1,v2,v3;out vec4 o;uniform float uT;uniform vec2 uSw;\n'
+'vec4 metal(float d,float w,vec2 g,vec3 a){/* d: distance to the wire centre, w: half width */float aa=fwidth(d);float al=sst(w+aa*.5,w-aa*.5,abs(d));if(al<=0.)return vec4(0.);float k=clamp(d/w,-1.,1.);vec3 N=normalize(vec3(g*k*.92,sqrt(max(.03,1.-k*k*.86))));vec3 R=vec3(2.*N.z*N.xy,2.*N.z*N.z-1.);R=normalize(R+vec3(uSw.y*R.z,-uSw.x*R.z,0.)*1.6);vec3 c=a*(enS(R)*.74+.20*max(dot(N,LMP),0.)+.02);return vec4(c,1.)*al;}\n'
+'float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.));}\n'
+'void main(){float sp=floor(v2.z+.5);vec4 c=vec4(0.);if(sp<.5||sp==4.)discard;vec3 G=vec3(1.,.56,.13),P=vec3(.70,.76,.86),RG=vec3(1.,.36,.26);vec2 q=vP;float r=length(q);vec2 u=q/max(r,1e-4);\n'
+' if(sp<2.5){vec2 a=sp<1.5?q:q.yx;a.x=abs(a.x);float e=max((a.x-1.075)*.62+abs(a.y)*.78,.83-a.x+abs(a.y)*.30);/* arrowheads */vec2 g=(a.x>.90?vec2(.75,.66*sign(a.y)):vec2(-.9,.3*sign(a.y)))*vec2(sign(sp<1.5?q.x:q.y),1.);if(sp>1.5)g=g.yx;c=metal(e+.045,.052,g,G);float in_=sst(.0,-.02,e);vec3 N=normalize(vec3(g*.55,.85));vec3 R=vec3(2.*N.z*N.xy+uSw*2.,2.*N.z*N.z-1.);c=mix(c,vec4(G*(enS(normalize(R))*.8+.35*max(dot(N,LMP),0.)+.10),1.),in_*(1.-c.a));}\n'
+' else{vec3 a=sp==3.?G:sp==5.?RG:sp==8.?P:G;float w=sp==3.?.085:.070,R0=.925;c=metal(r-R0,w,u,a);\n'
+'  float n=sp==3.?4.:sp==5.?12.:sp==8.?3.:4.,off=sp==6.?.7854:sp==3.?.7854:0.,an=atan(q.y,q.x)+off+(sp==5.?uT*.35:sp==8.?uT*-.5:0.),s=6.2832/n,t=(fract(an/s+.5)-.5)*s;vec2 b=vec2(cos(t),sin(t))*r-vec2(R0-(sp==5.?0.:.045),0.);\n'
+'  if(sp==5.){float bd=length(b);float al=sst(.082,.066,bd);vec3 N=normalize(vec3(b/.075,.8));c=mix(c,vec4(env(normalize(vec3(b*9.+uSw*3.+fract(floor(an/s+.5)*.37),1.)))*vec3(1.1,.95,1.1)+.35+pow(max(0.,sin(uT*3.+floor(an/s+.5)*2.4)),12.)*5.,1.),al);}\n'
+'  else{float ln=sp==3.?.10:.17;vec2 e=abs(b+vec2(ln*.35,0.))-vec2(ln,sp==3.?.070:.052);float bd=length(max(e,0.))+min(max(e.x,e.y),0.)-.030;float al=sst(.006,-.012,bd);vec3 N=normalize(vec3(cos(an-t)*sst(-.06,.0,bd)*.7,sin(an-t)*sst(-.06,.0,bd)*.7,1.));vec3 R=vec3(2.*N.z*N.xy+uSw*1.5,2.*N.z*N.z-1.);c=mix(c,vec4(a*(enS(normalize(R))*.8+.13),1.),al);}}\n'
+' if(c.a<.004)discard;c.rgb*=v1.w<0.?1.+v1.w:1.;o=c*v1.z;}';
/* light added on top: streaks, cores, comet, hint and selection rings */
var FS_OV=HD+COM+'in vec2 vP;flat in vec4 v0,v1,v2,v3;out vec4 o;uniform float uT;float ln(float d,float w){return exp(-d*d/(w*w));}\n'
+'void main(){float sp=floor(v2.z+.5),t=uT+v2.x*7.;vec2 q=vP;float r=length(q),fa=sst(1.30,.75,r);vec3 c=vec3(0.);\n'
+' if(sp==1.||sp==2.){vec2 a=sp<1.5?q:q.yx;float pu=.75+.25*sin(t*3.2);float s=ln(a.y,.050)*.95+ln(a.y,.17)*.30;s*=.60+.75*pow(.5+.5*sin(a.x*4.2-t*5.),3.);c=vec3(1.,.90,.70)*s*pu*sst(1.12,.40,abs(a.x))*1.05;}\n'
+' else if(sp==3.){float pu=.5+.5*sin(t*3.4);c=vec3(1.,.50,.10)*(ln(r,.34)*(.35+.65*pu)*1.1);c+=vec3(1.,.72,.30)*ln(r-.72,.05)*(.25+.45*pu);}\n'
+' else if(sp==4.){float a=atan(q.y,q.x);c=pal(a/6.2832+t*.16)*(ln(r-.98,.10)*.85+ln(r-.98,.035)*.9)*(.7+.3*sin(a*3.-t*4.));}\n'
+' else if(sp==5.){float a=atan(q.y,q.x);float sw=pow(.5+.5*sin(a*3.+log(r+.08)*5.-t*3.6),4.);c=vec3(1.5,.18,1.1)*sw*ln(r-.45,.36)*.42+vec3(1.4,.55,1.3)*ln(r,.16)*(.8+.4*sin(t*5.));}\n'
+' else if(sp==6.||sp==7.){vec2 a=sp==6.?vec2(q.x+q.y,q.x-q.y)*.7071:q;float pu=.72+.28*sin(t*3.6);float s=(ln(a.x,.042)+ln(a.y,.042))*.9+(ln(a.x,.15)+ln(a.y,.15))*.22;s*=.55+.8*pow(.5+.5*sin(r*6.-t*5.5),3.);c=vec3(.45,.85,1.25)*s*pu*sst(1.12,.3,r)*1.0;}\n'
+' else if(sp==8.){float a=atan(q.y,q.x),h=t*2.7,d=mod(h-a,6.2832);float tail=exp(-d*.95)*ln(r-.66,.085)*2.0;vec2 hd=vec2(cos(h),sin(h))*.66;c=vec3(.55,.80,1.4)*tail+vec3(1.3,1.5,1.7)*ln(length(q-hd),.10)*1.8;}\n'
+' c*=fa*step(0.,v1.w+.001);if(v2.y>2.5){/* lucky: a small green clover of light at the corner */vec2 k=(q-vec2(.66,-.66))/.34;float a=atan(k.y,k.x)+.35*sin(uT*1.6),l=length(k),e=l-(.55+.42*abs(cos(a*2.)));float pu=.8+.2*sin(uT*4.);c+=(vec3(.10,1.15,.28)*sst(.10,-.10,e)+vec3(.9,1.5,.7)*ln(e,.07)*.5+vec3(.05,.55,.16)*exp(-l*l*.8)*.9)*pu;}else if(v2.y>.01){float sel=step(1.5,v2.y),k=sel>.5?1.:v2.y;float a=atan(q.y,q.x);float pu=sel>.5?1.:.55+.45*sin(uT*7.);c+=(sel>.5?vec3(1.25,1.2,1.05):vec3(1.5,1.02,.30))*k*pu*(ln(r-1.10,.045)*1.5+ln(r-1.08,.16)*.42)*(sel>.5?.82+.18*sin(a*2.-uT*3.):1.);}\n'
+' o=vec4(c*v1.z,0.);}';
/* effects: glow, shard, shock ring, beam, lightning, dust, flare, stone chip */
var VS_FX=HD+'in vec2 p;in vec4 a0,a1,a2,a3;uniform vec2 uR,uOff;out vec2 vP;flat out vec4 v1,v2;void main(){float c=cos(a0.w),s=sin(a0.w);vec2 q=p*a0.z*a3.xy;vP=p;v1=a1;v2=a2;vec2 w=a0.xy+uOff+vec2(c*q.x-s*q.y,s*q.x+c*q.y);gl_Position=vec4(w.x/uR.x*2.-1.,1.-w.y/uR.y*2.,0.,1.);}';
var FS_FX=HD+COM+'in vec2 vP;flat in vec4 v1,v2;out vec4 o;uniform float uT;float g(float d,float w){return exp(-d*d/(w*w));}\n'
+'void main(){float t=v2.x,r=length(vP);vec3 c=v1.rgb;float a=v1.a;\n'
+' if(t<.5){float k=max(0.,1.-r);o=vec4(c*a*k*k*k,0.);}\n'
+' else if(t<1.5){/* a chip of the stone: three facets, each catching the light in turn */vec2 q=vP;float e=max(max(-q.y-.62,q.y*.5+abs(q.x)*.92-.52),-1.);float al=sst(.03,-.03,e);if(al<.01)discard;float f=q.x*.7+q.y*.4>.05?0.:(q.y>.1?1.:2.);float s=pow(abs(sin(v2.y*1.7+f*2.1+v2.z*6.)),7.);vec3 k=c*(.34+.42*abs(sin(v2.y+f)))+(c*2.4+.9)*s*2.2;o=vec4(k*al,al)*a;}\n'
+' else if(t<2.5){float w=(.020+.050*v2.y)*v2.z,s=g(r-.86,w)+.16*g(r-.72,w*3.);s*=sst(1.,.93,r);o=vec4(c*a*s*1.5,0.);}\n'
+' else if(t<3.5){float n=.65+.7*fb(vec2(vP.x*v2.w*3.-uT*9.,vP.y*2.+v2.z*9.));float s=g(vP.y,.085)*3.2+g(vP.y,.30)*.62*n;s*=sst(1.,.86,abs(vP.x));s*=sst(v2.y,v2.y-.12,abs(vP.x));o=vec4((c*s+vec3(1.)*g(vP.y,.055)*2.2*sst(v2.y,v2.y-.12,abs(vP.x)))*a,0.);}\n'
+' else if(t<4.5){float s=g(vP.y,.16)*2.6+g(vP.y,.55)*.38;o=vec4((c*s+g(vP.y,.10)*1.6)*a,0.);}\n'
+' else if(t<5.5){float n=fb(vP*1.6+v2.z*31.+vec2(0.,v2.y*.4));float k=sst(1.,.15,r+(n-.5)*.9)*a;o=vec4(c*(.5+.6*n)*k,k);}\n'
+' else if(t<6.5){vec2 q=abs(vP);float s=exp(-q.y*26.)*exp(-q.x*4.2)+exp(-q.x*26.)*exp(-q.y*4.2)+.5*exp(-r*11.);s*=sst(1.,.6,max(q.x,q.y));o=vec4(c*a*s*3.4,0.);}\n'
+' else{float e=max(abs(vP.x)*.9+abs(vP.y)*.45,abs(vP.y))-.72+.16*vn(vP*3.+v2.z*17.);float al=sst(.05,-.05,e);if(al<.01)discard;vec3 N=normalize(vec3(vP*.9+vec2(sin(v2.y),cos(v2.y))*.4,.8));o=vec4(c*(.18+1.1*max(dot(N,LMP),0.)),1.)*al*a;}}';
/* the tray: polished stone, carved wells and a metal rim that follows the board's outline */
var VS_Q=HD+'in vec2 p;out vec2 vP;void main(){vP=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
var FS_BD=HD+COM+'in vec2 vP;out vec4 o;uniform vec2 uR;uniform float uCs,uPad,uFr;uniform int uRow[12];uniform int uN;uniform vec3 uTint;\n'
+'bool act(ivec2 c){if(c.x<0||c.y<0||c.x>=uN||c.y>=uN)return false;return ((uRow[c.y]>>c.x)&1)==1;}\n'
+'float bx(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}\n'
+'float outl(vec2 g){ivec2 b=ivec2(floor(g));float d=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ivec2 c=b+ivec2(i,j);if(act(c)){float r=.16;bool h=act(c+ivec2(1,0))||act(c-ivec2(1,0)),v=act(c+ivec2(0,1))||act(c-ivec2(0,1));vec2 q=g-vec2(c)-.5;d=min(d,bx(q,vec2(.5),r));if(act(c+ivec2(1,0))&&true)d=min(d,bx(q-vec2(.5,0.),vec2(.5,.5),.0));if(act(c+ivec2(0,1)))d=min(d,bx(q-vec2(0.,.5),vec2(.5,.5),.0));if(act(c-ivec2(1,0)))d=min(d,bx(q+vec2(.5,0.),vec2(.5,.5),.0));if(act(c-ivec2(0,1)))d=min(d,bx(q+vec2(0.,.5),vec2(.5,.5),.0));}}return d;}\n'
+'vec3 slab(vec2 p){float v=fb(p*.9+fb(p*1.7)*1.4),k=fb(p*7.);float ve=sst(.020,.0,abs(v-.50))*.30+sst(.008,.0,abs(fb(p*1.6+4.)-.47))*.28;vec3 c=mix(vec3(.010,.011,.013),vec3(.027,.029,.034),v*.7+k*.4)+uTint*(.010+.026*v);return c+(vec3(.022,.024,.028)+uTint*.045)*ve;}\n'
+'void main(){vec2 px=vec2(vP.x,1.-vP.y)*uR,g=(px-uPad)/uCs;float e=.012,d=outl(g),aa=1./uCs;vec2 n=vec2(outl(g+vec2(e,0.))-outl(g-vec2(e,0.)),outl(g+vec2(0.,e))-outl(g-vec2(0.,e)))/(2.*e);n/=max(length(n),1e-3);\n'
+' float fw=uFr>2.5?.0:.135;vec3 c=vec3(0.);float al=0.;/* drop shadow */float sh=(1.-sst(0.,.62,outl(g-vec2(.05,.13))-fw+.05))*.62;al=sh;\n'
+' float glow=uFr<.5?exp(-max(d-fw,0.)*3.6)*.075:0.;c+=(uTint*1.5+vec3(.05,.045,.03))*glow;\n'
+' if(d<fw+aa&&fw>0.){float m=sst(fw+aa*.7,fw-aa*.7,d);float t=clamp(d/fw,0.,1.),k=t*2.-1.;/* rim: a rounded bar with a fine step */float st=sst(.10,.16,t)*sst(.95,.88,t);vec3 N=normalize(vec3(n*(k*1.05*st+(t<.12?-1.2:0.)),1.));vec3 R=vec3(2.*N.z*N.xy,2.*N.z*N.z-1.);float br=vn(vec2(dot(g,vec2(-n.y,n.x))*3.,dot(g,n)*90.))*.10;vec3 a=uFr<.5?vec3(.62,.40,.17):uFr<1.5?vec3(1.,.66,.22):vec3(.55,.72,.80);vec3 r=enS(normalize(R+vec3(br-.05,br-.05,0.)))*.62;vec3 f=a*(r+.24*max(dot(N,LMP),0.)+.035);if(uFr<.5)f=mix(f,vec3(.020,.017,.015)+r*.055,sst(.20,.26,t)*sst(.80,.74,t)*.85);if(uFr>1.5)f=f*.55+vec3(.05,.08,.09);c=mix(c,f,m);al=mix(al,uFr>1.5?.72:1.,m);}\n'
+' if(d<=0.){vec2 c0=floor(g),q=g-c0-.5;float w=bx(q,vec2(.455),.105);vec3 s=slab(g);vec2 l=normalize(LMP.xy);float ew=.045;vec2 wn=normalize(sign(q+vec2(1e-5,2e-5))*max(abs(q)-.35,vec2(.0005)));\n'
/* land between wells, chamfer, then the sunken floor */
+'  float df=.55;vec3 land=s*(1.7+.6*fb(g*3.));land+=vec3(.055)*sst(.0,-.02,abs(w)-.010)*max(0.,dot(wn,-l)+.35);float inn=sst(.004,-.004,w);float fl=sst(-ew*.4,-ew*1.6,w);float shd=sst(-.02,-.34,bx(q-l*-.10,vec2(.455),.105));\n'
+'  vec3 flo=s*(.42+.75*shd)+uTint*.030*shd;float ed=(1.-fl)*inn;float ll=dot(wn,l);vec3 ch=s*(.8+1.6*max(ll,0.))+vec3(.10,.095,.085)*pow(max(ll,0.),2.)*1.1+uTint*.10*max(ll,0.);\n'
+'  c=mix(land,mix(flo,ch,ed),inn);float vg=1.-.22*sst(2.,6.5,length(g-float(uN)*.5+vec2(1.2,1.4)));c*=vg;c*=mix(.45,1.,sst(0.,-.12,d));al=1.;}\n'
+' o=vec4(c,al);}';
var FS_BL=HD+'in vec2 vP;out vec4 o;uniform sampler2D uX;uniform vec4 uLt[10];uniform vec3 uLc[10];uniform int uLn;uniform vec2 uR,uOff;void main(){vec4 b=texture(uX,vP-vec2(uOff.x,-uOff.y)/uR);vec2 p=vec2(vP.x,1.-vP.y)*uR;vec3 l=vec3(0.);for(int i=0;i<10;i++){if(i>=uLn)break;vec2 d=(p-uLt[i].xy)/uLt[i].z;l+=uLc[i]*uLt[i].w*exp(-dot(d,d));}b.rgb+=(b.rgb*3.4+b.a*.018)*l*step(.95,b.a);o=b;}';
var FS_DN=HD+'in vec2 vP;out vec4 o;uniform sampler2D uX;uniform vec2 uD;void main(){vec3 s=vec3(0.);for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec3 c=min(texture(uX,vP+(vec2(i,j)*2.-1.)*uD).rgb,vec3(24.));float m=max(c.r,max(c.g,c.b));s+=c*max(0.,m-1.15)/max(m,.001);}o=vec4(s*.25,1.);}';
var FS_BR=HD+'in vec2 vP;out vec4 o;uniform sampler2D uX;uniform vec2 uD;void main(){vec3 s=texture(uX,vP).rgb*.227;s+=(texture(uX,vP+uD*1.385).rgb+texture(uX,vP-uD*1.385).rgb)*.316;s+=(texture(uX,vP+uD*3.231).rgb+texture(uX,vP-uD*3.231).rgb)*.0703;o=vec4(s,1.);}';
var FS_CP=HD+'in vec2 vP;out vec4 o;uniform sampler2D uX,uB;uniform float uK,uFlip;void main(){vec2 u=uFlip>.5?vec2(vP.x,1.-vP.y):vP;vec4 s=texture(uX,u);vec3 c=s.rgb+texture(uB,u).rgb*uK;float m=max(c.r,max(c.g,c.b));float a=clamp(max(s.a,m*.9),0.,1.);if(a<.002){o=vec4(0.);return;}c/=a;m=max(c.r,max(c.g,c.b));c=mix(c,vec3(m),sst_(m)*.62);c*=1.05;c=(c*(2.35*c+.03))/(c*(2.25*c+.55)+.12);c=pow(clamp(c,0.,1.),vec3(1./2.2));o=vec4(c*a,a);}';
FS_CP=FS_CP.replace('void main()','float sst_(float m){float t=clamp((m-2.2)/9.,0.,1.);return t*.80;}\nvoid main()');
/* ---------------------------------------------------------------- set-up */
function prog(v,f,n){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(s){var h=gl.createShader(s[0]);gl.shaderSource(h,s[1]);gl.compileShader(h);gl.attachShader(p,h);p['s'+s[0]]=h});['p','a0','a1','a2','a3'].forEach(function(a,i){gl.bindAttribLocation(p,i,a)});gl.linkProgram(p);p.n=n;return p}
function ready(p){if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(p.n+': '+(gl.getShaderInfoLog(p['s'+gl.FRAGMENT_SHADER])||gl.getShaderInfoLog(p['s'+gl.VERTEX_SHADER])||gl.getProgramInfoLog(p)));var o={p:p},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var u=gl.getActiveUniform(p,i).name.replace('[0]','');o[u]=gl.getUniformLocation(p,u)}return o}
function vs(d){return VS.replace(HD,HD+d.map(function(x){return'#define '+x+'\n'}).join(''))}
function setup(){
 var ex=gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float');hdr=!!ex;
 var L={sh:prog(vs(['SH']),FS_SH,'sh'),mt:prog(vs(['PW']),FS_MT,'mt'),gem:prog(vs([]),FS_GEM,'gem'),ov:prog(vs(['PW']),FS_OV,'ov'),fx:prog(VS_FX,FS_FX,'fx'),bd:prog(VS_Q,FS_BD,'bd'),bl:prog(VS_Q,FS_BL,'bl'),dn:prog(VS_Q,FS_DN,'dn'),br:prog(VS_Q,FS_BR,'br'),cp:prog(VS_Q,FS_CP,'cp')};
 for(var k in L)P[k]=ready(L[k]);
 qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 ib=gl.createBuffer();vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ARRAY_BUFFER,ib);for(var i=0;i<4;i++){gl.enableVertexAttribArray(i+1);gl.vertexAttribPointer(i+1,4,gl.FLOAT,false,64,i*16);gl.vertexAttribDivisor(i+1,1)}
 gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);envT=studio(true);envS=studio(false);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
function target(w,h){var t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,hdr?gl.RGBA16F:gl.RGBA8,w,h,0,gl.RGBA,hdr?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);prm(gl.TEXTURE_2D,gl.LINEAR);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
 if(hdr&&gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){hdr=false;gl.deleteTexture(t);gl.deleteFramebuffer(f);return target(w,h)}return{t:t,f:f,w:w,h:h}}
function drop(o){if(o){gl.deleteTexture(o.t);gl.deleteFramebuffer(o.f)}}
function targets(){[fbo,b1,b2,boardF].forEach(drop);fbo=target(W,H);var a=Math.max(8,W>>2),b=Math.max(8,H>>2);b1=target(a,b);b2=target(a,b);boardF=target(W,H);boardDirty=true}

/* one slot of the texture array per kind of stone in play */
var MAXS=16,queue=[];
function openAtlas(S){if(atlas)gl.deleteTexture(atlas);atlas=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,atlas);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.RGBA16F,S,S,MAXS*3);prm(gl.TEXTURE_2D_ARRAY,gl.NEAREST);SZ=S;slots={};slotN=0;queue=[]}
function up(i,id){var d=bake(id,SZ);gl.bindTexture(gl.TEXTURE_2D_ARRAY,atlas);for(var k=0;k<3;k++)gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i*3+k,SZ,SZ,1,gl.RGBA,gl.FLOAT,d[k])}
function slot(id){var s=slots[id];if(s)return s;var i;if(slotN<MAXS-1)i=slotN++;else{/* reuse the slot nobody is drawing */var use={};sprites.forEach(function(q){use[q.id]=1});i=-1;for(var k in slots)if(!use[k]){i=slots[k].i;delete slots[k];break}if(i<0)return slots[Object.keys(slots)[0]]}
 s=slots[id]={i:i,id:id,ok:false,t:0};queue.push(s);wake();return s}
function work(ms){var t=performance.now();while(queue.length&&performance.now()-t<ms){var s=queue.shift();if(slots[s.id]!==s)continue;up(s.i,s.id);s.ok=true;s.t=now()}}
function now(){return(performance.now()-T0)/1000}

var AB=new Float32Array(64),AC=new Float32Array(64),BO=new Float32Array(64),BC=new Float32Array(64);
var PT={opal:1,pearl:2,moon:3};
function tables(only){for(var id in only||slots){var i=(only||slots)[id].i*4,k=K[id];if(!k){AB[i]=AB[i+1]=AB[i+2]=1;BO[i]=BO[i+1]=BO[i+2]=.1;BO[i+3]=0;AC[i+3]=BC[i+3]=0;continue}
 var c=k.col||[1,1,1],c2=k.col2||c,b=k.body,b2=k.body2||b;for(var j=0;j<3;j++){AB[i+j]=c[j];AC[i+j]=c2[j];BO[i+j]=b[j];BC[i+j]=b2[j]}AB[i+3]=k.fire||0;AC[i+3]=k.rainbow?1:0;BO[i+3]=PT[k.p]||0;BC[i+3]=k.col2?(k.f==='bag'?1:2):0}}

/* ---------------------------------------------------------------- sprites: one per stone on the board */
function sid(o){if(o.stone)return':'+(o.kind||'rock')+':'+(o.kind==='rock'||o.kind==='obs'||!o.kind?Math.max(1,Math.min(o.kind==='obs'?3:2,o.hp)):1)+':'+theme.skin;return o.sp===4?'Prism':theme.set[o.t]||'Ruby'}
function add(o,r,c){var s=o.v={o:o,x:c,y:r,rot:0,sc:1,al:1,fl:0,seed:Math.random(),sel:0,hint:0,sx:1,sy:1,tx:0,ty:0,top:-9,w:0,fix:0};sprites.push(s);look(o);return s}
function look(o){var s=o.v;if(!s)return;s.id=sid(o);slot(s.id);s.st=o.stone?1:0;s.sp=o.stone?0:o.sp||0;if(o.stone&&!s.rs){s.rs=1;s.fix=(o.kind==='rock'||!o.kind)&&o.hp<2?Math.floor(s.seed*4)*1.5708:0}wake()}
function put(o,r,c){var s=o.v;if(!s)return;s.x=c;s.y=r;s.m=null;s.al=1;wake()}
function ez(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
var GR=40;/* cells per second per second */
function fallMs(d){return 1000*Math.sqrt(2*Math.max(0,d)/GR)}
/* how: 'swap' (o rides over the other stone), 'under', 'fall', 'ease' */
function move(o,r,c,ms,how,delay,top){var s=o.v;if(!s)return;s.m={h:how||'ease',x0:s.x,y0:s.y,x1:c,y1:r,t:-(delay||0)/1000,d:Math.max(.001,ms/1000)};s.al=1;s.top=top==null?-9:top;wake()}
function deal(o,q){var s=o.v;if(!s)return;s.m={h:'deal',x0:s.x+q.tx/cs,y0:s.y+q.ty/cs,x1:s.x,y1:s.y,r0:q.r,s0:q.s,t:-q.d/1000,d:q.ms/1000||.6};s.x=s.m.x0;s.y=s.m.y0;s.al=0;wake()}
function kill(o,how,delay){var s=o.v;if(!s)return;o.v=null;s.o=null;s.k={h:how||'pop',t:-(delay||0)/1000};wake()}
function clear(){sprites=[];parts=[];lights=[];bolts=[];wake()}
function act(o,k,v){var s=o&&o.v;if(!s)return;if(k==='sel')s.sel=v?1:0;else if(k==='hint')s.hint=v?1:0;else if(k==='no')s.no=.34;else if(k==='born'){s.bt=.5}else if(k==='hit'){s.ht=.28}else if(k==='flash')s.fl=v||1;wake()}
function step(dt){
 var alive=false,i,s,m,t;
 for(i=0;i<sprites.length;i++){s=sprites[i];s.rot=s.fix;s.sc=1;s.sx=s.sy=1;s.tx=s.ty=0;s.lift=0;if(s.fl>0){s.fl=Math.max(0,s.fl-dt*4);alive=true}
  if((m=s.m)){alive=true;m.t+=dt;t=clamp(m.t/m.d,0,1);
   if(m.h==='swap'||m.h==='under'){var e=ez(t),b=Math.sin(t*Math.PI);s.x=mix(m.x0,m.x1,e);s.y=mix(m.y0,m.y1,e);s.sc=m.h==='swap'?1+.13*b:1-.07*b;s.lift=m.h==='swap'?b:0;s.tx=(m.y1-m.y0)*b*.5;s.ty=(m.x1-m.x0)*b*.5;if(t>=1)s.m=null}
   else if(m.h==='fall'){var tt=Math.max(0,m.t),dist=m.y1-m.y0,y=m.y0+.5*GR*tt*tt;s.x=m.x1;if(y>=m.y1){if(!m.ld){m.ld=tt;s.w=1;if(API.onland)API.onland(dist)}var q=(tt-m.ld)/.24,am=Math.min(.10,.020+.016*dist);if(q>=1){s.y=m.y1;s.m=null}else{s.y=m.y1-am*Math.abs(Math.sin(q*Math.PI*1.5))*Math.pow(1-q,1.4);var sq=Math.max(0,1-q*3.2)*Math.min(.05,.012*dist);s.sx=1+sq;s.sy=1-sq;s.tx=Math.sin(q*9+s.seed*6)*(1-q)*.35;s.ty=Math.cos(q*8+s.seed*9)*(1-q)*.35}}else{s.y=y;s.sy=1+Math.min(.05,tt*.09);s.tx=tt*1.4*(s.seed-.5)}}
   else if(m.h==='deal'){var u=1-Math.pow(1-t,3),bk=1+2.1*Math.pow(t-1,3)+1.1*Math.pow(t-1,2);s.x=mix(m.x0,m.x1,u);s.y=mix(m.y0,m.y1,u);s.rot=s.fix+m.r0*(1-u);s.sc=mix(m.s0,1,bk);s.al=m.t<0?0:clamp(t*4,0,1);s.tx=(1-u)*2;if(t>=1){s.m=null;s.al=1}}
   else{var e2=1-Math.pow(1-t,3);s.x=mix(m.x0,m.x1,e2);s.y=mix(m.y0,m.y1,e2);if(t>=1)s.m=null}}
  if(s.no>0){s.no-=dt;alive=true;s.ox=Math.sin((.34-s.no)*44)*.075*(s.no/.34)}else s.ox=0;
  if(s.bt>0){s.bt-=dt;alive=true;t=1-Math.max(0,s.bt)/.5;s.sc*=1+.42*Math.sin(Math.min(1,t*1.15)*Math.PI)*(1-t*.4);s.fl=Math.max(s.fl,.9*(1-t));s.tx+=(1-t)*1.5}
  if(s.ht>0){s.ht-=dt;alive=true;t=1-Math.max(0,s.ht)/.28;s.ox+=Math.sin(t*30)*.05*(1-t);s.fl=Math.max(s.fl,.35*(1-t))}
  if(s.sel){s.sc*=1.09;s.lift=1;s.tx+=Math.sin(now()*3)*.22;s.ty+=Math.cos(now()*2.6)*.22;alive=true}
  if(s.hint){s.sc*=1.03+.05*Math.sin(now()*7);alive=true}
  if(s.k){alive=true;s.k.t+=dt;t=s.k.t/.20;if(t>=1){sprites.splice(i--,1);continue}if(t>0){s.sc*=s.k.h==='fly'?1-t:t<.35?1+t*.55:1.19*(1-(t-.35)/.65);s.fl=Math.max(s.fl,Math.min(1,t*2.6));s.al=clamp((1-t)*2.2,0,1)}}
  if(s.top>-9){s.cl=clamp((s.y-(s.top-1.05))/.75,0,1);if(!s.m)s.top=-9}else s.cl=1}
 for(i=0;i<parts.length;i++){var p=parts[i];p.t+=dt;if(p.t<0)continue;if(p.t>=p.d){parts.splice(i--,1);if(p.end)p.end();continue}p.vx*=1-Math.min(1,dt*(p.dr||0));p.vy*=1-Math.min(1,dt*(p.dr||0));p.vy+=(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=(p.vr||0)*dt;if(p.fn)p.fn(p,dt)}
 for(i=0;i<lights.length;i++){var l=lights[i];l.t+=dt;if(l.t>=l.d)lights.splice(i--,1)}
 if(shk>0){shkT+=dt;shk=Math.max(0,shk-dt*26*Math.max(.4,shk/9));alive=true}
 return alive||parts.length>0||lights.length>0}

/* ---------------------------------------------------------------- effects (cells for positions, linear light for colours) */
function part(o){if(parts.length>1100)return;o.t=-(o.dl||0);o.d=o.d||.6;o.vx=o.vx||0;o.vy=o.vy||0;o.r=o.r||0;o.a=o.a==null?1:o.a;o.sd=Math.random();parts.push(o);wake()}
function glow(x,y,c,k,d,s){if(lights.length<10)lights.push({x:x,y:y,c:c,k:k,d:d||.45,s:s||1.6,t:0});wake()}
function amt(n){return fxl==='low'?0:fxl==='normal'?Math.ceil(n*.55):n}
function gemCol(o){if(!o)return[1,1,1];if(o.stone)return o.kind==='gold'?[1,.62,.15]:o.kind==='obs'?[.42,.12,1]:o.kind==='tnt'?[1,.35,.06]:[.34,.34,.36];var k=K[sid(o)]||K.Ruby,b=k.body,m=Math.max(b[0],b[1],b[2],.05);return[b[0]/m*.85+.05,b[1]/m*.85+.05,b[2]/m*.85+.05]}
function burst(x,y,c,n,big){var m=amt(n),i,a,v;for(i=0;i<m;i++){a=Math.random()*6.283;v=(big?3.2:1.7)+Math.random()*(big?6.5:4.2);part({k:1,x:x+Math.cos(a)*.18,y:y+Math.sin(a)*.18,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2.2,g:17,dr:.9,vr:(Math.random()-.5)*16,r:a,s:.05+Math.random()*(big?.11:.08),c:c,d:.42+Math.random()*.5})}
 if(fxl!=='low'){if(parts.length<340)part({k:0,x:x,y:y,s:big?1.25:.85,c:[c[0]*.9+.12,c[1]*.9+.12,c[2]*.9+.12],d:.24,a:1.0});glow(x,y,c,big?.9:.5,.40,big?1.8:1.2);for(i=0;i<amt(big?4:2);i++)part({k:6,x:x+(Math.random()-.5)*.7,y:y+(Math.random()-.5)*.7,s:.22+Math.random()*.34,c:[1,.97,.9],d:.22+Math.random()*.3,dl:Math.random()*.12,vr:1.5})}}
function chips(x,y,c,n){var i,a,v;for(i=0;i<amt(n);i++){a=Math.random()*6.283;v=1.5+Math.random()*4.5;part({k:7,x:x+Math.cos(a)*.2,y:y+Math.sin(a)*.2,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2.5,g:21,dr:.5,vr:(Math.random()-.5)*14,s:.05+Math.random()*.11,c:[c[0]*(.6+Math.random()*.6),c[1]*(.6+Math.random()*.6),c[2]*(.6+Math.random()*.6)],d:.5+Math.random()*.4})}
 for(i=0;i<amt(4);i++)part({k:5,x:x+(Math.random()-.5)*.5,y:y+(Math.random()-.5)*.5,vx:(Math.random()-.5)*1.1,vy:-.3-Math.random()*.6,s:.40+Math.random()*.30,gr:.7,c:[.17,.165,.16],a:.5,d:.7+Math.random()*.4})}
function ring(x,y,c,R,d){if(fxl==='low')return;part({k:2,x:x,y:y,s:.1,R:R||2,c:c,d:d||.5});parts.length&&(parts[parts.length-1].sd=clamp(1.7/(R||2),.22,1));glow(x,y,c,.8,.45,(R||2)*.7)}
function beam(x,y,dir,c,len){if(fxl==='low')return;var L=len||N;part({k:3,x:x,y:y,r:dir==='h'?0:dir==='v'?1.5708:dir==='d1'?.7854:-.7854,s:1,w:L*1.25,h:.62,c:c,d:.42});for(var i=-3;i<4;i+=2){var u=i/3*L*.42,q=dir==='h'?[u,0]:dir==='v'?[0,u]:dir==='d1'?[u*.7,u*.7]:[u*.7,-u*.7];glow(x+q[0],y+q[1],c,1.1,.42,1.7)}for(i=0;i<amt(14);i++){var t=(Math.random()-.5)*L*1.4,e=dir==='h'?[t,0]:dir==='v'?[0,t]:dir==='d1'?[t*.7,t*.7]:[t*.7,-t*.7];part({k:6,x:x+e[0],y:y+e[1],vx:(Math.random()-.5)*1.6,vy:(Math.random()-.5)*1.6,s:.12+Math.random()*.22,c:[1,.95,.85],d:.3+Math.random()*.4,dl:Math.abs(t)*.018})}}
function bolt(x0,y0,x1,y1,c,dl){if(fxl==='low')return;var n=Math.max(3,Math.round(Math.hypot(x1-x0,y1-y0)*1.7)),px=x0,py=y0,L=Math.hypot(x1-x0,y1-y0)||1,ux=(y1-y0)/L,uy=-(x1-x0)/L;for(var i=1;i<=n;i++){var t=i/n,j=i===n?0:(Math.random()-.5)*.42,x=mix(x0,x1,t)+ux*j,y=mix(y0,y1,t)+uy*j;part({k:4,x:(px+x)/2,y:(py+y)/2,r:Math.atan2(y-py,x-px),s:1,w:Math.hypot(x-px,y-py)*.5+.02,h:.10,c:c,d:.24+Math.random()*.1,dl:dl||0,a:1.1});px=x;py=y}part({k:0,x:x1,y:y1,s:.9,c:c,d:.35,dl:dl||0,a:1.3})}
/* a comet flies an arc from one cell to another, then calls back */
function comet(x0,y0,x1,y1,ms,c,done){var dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,sd=Math.random()<.5?-1:1,mx=clamp((x0+x1)/2-dy/L*(.8+L*.18)*sd,.2,N-1.2),my=clamp((y0+y1)/2+dx/L*(.8+L*.18)*sd-.3,-.2,N-1.2),ac=0;
 part({k:0,x:x0,y:y0,s:.62,c:[c[0]+.4,c[1]+.4,c[2]+.4],d:ms/1000,a:2.4,hold:1,end:done,fn:function(p,dt){var t=ez(clamp(p.t/p.d,0,1))*.55+.45*clamp(p.t/p.d,0,1),s=1-t;p.x=s*s*x0+2*s*t*mx+t*t*x1;p.y=s*s*y0+2*s*t*my+t*t*y1;ac+=dt*(fxl==='low'?20:95);while(ac>1){ac--;part({k:Math.random()<.35?6:0,x:p.x+(Math.random()-.5)*.12,y:p.y+(Math.random()-.5)*.12,vx:(Math.random()-.5)*.7,vy:(Math.random()-.5)*.7,s:.13+Math.random()*.2,c:c,d:.25+Math.random()*.3,a:1.2})}}})}
function shake(n){if(rm||fxl==='low')return;shk=Math.max(shk,n);wake()}

/* ---------------------------------------------------------------- drawing */
var buf=new Float32Array(16*1400);
function use(p,ex){gl.useProgram(p.p);if(p.uR)gl.uniform2f(p.uR,W,H);if(p.uEx)gl.uniform1f(p.uEx,ex||1);if(p.uT)gl.uniform1f(p.uT,now()%1000);if(p.uSw)gl.uniform2f(p.uSw,sway[0],sway[1]);if(p.uEnv||p.uEnS){if(p.uEnv){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,envT);gl.uniform1i(p.uEnv,1)}if(p.uEnS){gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,envS);gl.uniform1i(p.uEnS,3)}gl.activeTexture(gl.TEXTURE0)}return p}
function quad(){gl.bindVertexArray(vao);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
function cell(x){return(pad+(x+.5)*cs)*dpr*Q}
function drawBoard(){boardDirty=false;gl.bindFramebuffer(gl.FRAMEBUFFER,boardF.f);gl.viewport(0,0,W,H);gl.disable(gl.BLEND);var p=use(P.bd);gl.uniform1f(p.uCs,cs*dpr*Q);gl.uniform1f(p.uPad,pad*dpr*Q);gl.uniform1i(p.uN,N);gl.uniform1iv(p.uRow,mask);gl.uniform3fv(p.uTint,theme.tint);gl.uniform1f(p.uFr,{glow:0,gold:1,glass:2,none:3}[theme.frame]||0);quad();gl.enable(gl.BLEND)}
function gems(n,list){var u=cs*dpr*Q,j=0;list.forEach(function(s){var sl=slots[s.id];if(!sl||!sl.ok)return;var a=s.al*(s.cl==null?1:s.cl)*clamp((now()-sl.t)*5,0,1);if(a<=.003)return;var ringed=s.sp&&s.sp!==4,sz=u*.5*(s.st?.985:ringed?.80:s.sp===4?.95:.925)*s.sc;
  buf[j++]=cell(s.x+(s.ox||0));buf[j++]=cell(s.y);buf[j++]=sz;buf[j++]=s.rot+(s.sp===4?now()*.35:0);buf[j++]=sl.i;buf[j++]=s.st;buf[j++]=a;buf[j++]=s.fl*.85-(s.dim||0);buf[j++]=s.seed;buf[j++]=s.sel?2:s.hint?1:s.lk?3:0;buf[j++]=s.sp;buf[j++]=s.lift||0;buf[j++]=s.sx*(ringed?1/.80*.955:1);buf[j++]=s.sy*(ringed?1/.80*.955:1);buf[j++]=s.tx;buf[j++]=s.ty});return j/16}
function drawSprites(list){var n=gems(0,list);if(!n)return;/* settings share the buffer, so ringed stones are stored at ring size and shrunk for the stone pass */
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,ib);var g2=null,i,any=false;for(i=0;i<n;i++)if(buf[i*16+10]>.5||buf[i*16+9]>.01)any=true;
 gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,n*16),gl.DYNAMIC_DRAW);
 var p=use(P.sh,1.35);gl.uniform2f(p.uOff,off[0],off[1]);gl.uniform4fv(p.uBo,BO);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);
 if(any){p=use(P.mt,1.12);gl.uniform2f(p.uOff,off[0],off[1]);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)}
 for(i=0;i<n;i++){var s=buf[i*16+10];if(s>.5&&s!==4){buf[i*16+12]*=.80/.955;buf[i*16+13]*=.80/.955}}
 gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,n*16),gl.DYNAMIC_DRAW);
 p=use(P.gem,1);gl.uniform2f(p.uOff,off[0],off[1]);gl.bindTexture(gl.TEXTURE_2D_ARRAY,atlas);gl.uniform1i(p.uM,0);gl.uniform1f(p.uS,SZ);gl.uniform1i(p.uSub,sub);gl.uniform4fv(p.uAb,AB);gl.uniform4fv(p.uAc,AC);gl.uniform4fv(p.uBo,BO);gl.uniform4fv(p.uBc,BC);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);
 if(any){for(i=0;i<n;i++){var s2=buf[i*16+10];if(s2>.5&&s2!==4){buf[i*16+12]*=.955/.80;buf[i*16+13]*=.955/.80}}gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,n*16),gl.DYNAMIC_DRAW);p=use(P.ov,1.30);gl.uniform2f(p.uOff,off[0],off[1]);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)}}
function drawParts(){var j=0,u=cs*dpr*Q,i;for(var pass=0;pass<2;pass++)for(i=0;i<parts.length&&j<buf.length-16;i++){var p=parts[i];if(p.t<0)continue;var solid=p.k===5||p.k===7;if((pass===0)!==solid)continue;var t=p.t/p.d,a=p.a,s=p.s,w=p.w||1,h=p.h||1,q=0;
  if(p.k===0)a*=p.hold?1:(1-t)*(1-t);else if(p.k===1){a*=clamp((1-t)*2.4,0,1);s*=1-t*.35}else if(p.k===2){var e=1-Math.pow(1-t,2.6);s=p.R*e;a*=Math.pow(1-t,1.5);q=1-t}else if(p.k===3){q=clamp(t*4.5,0,1)+.12;a*=t<.25?1:1-(t-.25)/.75;h*=1-t*.5}else if(p.k===4)a*=(1-t)*(.6+.4*Math.random());else if(p.k===5){s*=1+(p.gr||0)*t*1.6;a*=Math.sin(Math.min(1,t*1.1+.12)*Math.PI);q=t*3}else if(p.k===6){a*=Math.sin(Math.min(1,t)*Math.PI)}else a*=clamp((1-t)*3,0,1);
  if(p.k===1||p.k===7)q=p.r*1.3+p.t*9;
  buf[j++]=cell(p.x);buf[j++]=cell(p.y);buf[j++]=s*u;buf[j++]=p.r;buf[j++]=p.c[0];buf[j++]=p.c[1];buf[j++]=p.c[2];buf[j++]=Math.max(0,a);buf[j++]=p.k;buf[j++]=q;buf[j++]=p.sd;buf[j++]=w;buf[j++]=w;buf[j++]=h;buf[j++]=0;buf[j++]=0}
 if(!j)return;gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,j),gl.DYNAMIC_DRAW);var g=use(P.fx);gl.uniform2f(g.uOff,off[0],off[1]);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,j/16)}
var off=[0,0],LT=new Float32Array(40),LC=new Float32Array(30);
function post(src,dst,flip){gl.disable(gl.BLEND);var bl=lvl<2&&hdr;
 if(bl){var p=use(P.dn);gl.bindFramebuffer(gl.FRAMEBUFFER,b1.f);gl.viewport(0,0,b1.w,b1.h);gl.bindTexture(gl.TEXTURE_2D,src.t);gl.uniform2f(p.uD,1/src.w,1/src.h);quad();p=use(P.br);var k=[1,2.4];for(var i=0;i<2;i++){gl.bindFramebuffer(gl.FRAMEBUFFER,b2.f);gl.bindTexture(gl.TEXTURE_2D,b1.t);gl.uniform2f(p.uD,k[i]/b1.w,0);quad();gl.bindFramebuffer(gl.FRAMEBUFFER,b1.f);gl.bindTexture(gl.TEXTURE_2D,b2.t);gl.uniform2f(p.uD,0,k[i]/b1.h);quad()}}
 p=use(P.cp);gl.bindFramebuffer(gl.FRAMEBUFFER,dst);gl.viewport(0,0,src.w,src.h);gl.bindTexture(gl.TEXTURE_2D,src.t);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,b1.t);gl.uniform1i(p.uB,2);gl.activeTexture(gl.TEXTURE0);gl.uniform1f(p.uK,bl?.30:0);gl.uniform1f(p.uFlip,flip?1:0);quad();gl.enable(gl.BLEND)}
function draw(){
 if(boardDirty)drawBoard();tables();
 off[0]=shk?Math.sin(shkT*67)*shk*.5*dpr*Q:0;off[1]=shk?Math.cos(shkT*59)*shk*.5*dpr*Q:0;
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo.f);gl.viewport(0,0,W,H);gl.disable(gl.BLEND);
 var p=use(P.bl),n=Math.min(10,lights.length);for(var i=0;i<n;i++){var l=lights[i],q=Math.pow(1-l.t/l.d,1.6);LT[i*4]=cell(l.x);LT[i*4+1]=cell(l.y);LT[i*4+2]=l.s*cs*dpr*Q;LT[i*4+3]=l.k*q;LC[i*3]=l.c[0];LC[i*3+1]=l.c[1];LC[i*3+2]=l.c[2]}
 gl.bindTexture(gl.TEXTURE_2D,boardF.t);gl.uniform1i(p.uX,0);gl.uniform1i(p.uLn,n);if(n){gl.uniform4fv(p.uLt,LT);gl.uniform3fv(p.uLc,LC)}gl.uniform2f(p.uOff,off[0],off[1]);quad();gl.enable(gl.BLEND);
 var a=[],b=[];sprites.forEach(function(s){(s.sel||s.lift||s.k||s.bt>0?b:a).push(s)});b.sort(function(x,y){return(x.lift||0)-(y.lift||0)});drawSprites(a);drawSprites(b);drawParts();post(fbo,null,false)}
var idleN=0,drew=false;
function loop(t){raf=0;if(!on)return;if(drew&&!meter(t-last))return;drew=false;var dt=Math.min(.25,(t-last)/1000||.016);last=t;var sp=spd()||1;
 try{work(queue.length>3?40:14);var a=false,left=dt/sp;while(left>0){a=step(Math.min(.05,left))||a;left-=.05}
  sway[0]+=(swT[0]-sway[0])*Math.min(1,dt*3);sway[1]+=(swT[1]-sway[1])*Math.min(1,dt*3);
  var still=rm||fxl==='low';if(!still){var u=now();sway[2]=0;swT[0]=Math.sin(u*.50)*.13+ptr[0]*.30;swT[1]=Math.cos(u*.41)*.13+ptr[1]*.30}
  idleN++;if(a||queue.length||boardDirty||need>0||(!still&&idleN%(lvl>1?4:2)===0)){draw();drew=true;if(need>0)need--}
  if(on&&(a||queue.length||need>0||!still))raf=requestAnimationFrame(loop)}
 catch(e){trouble(e.message)}}
var need=3,ptr=[0,0],mn=0,ms=0;
function meter(d){/* called after every drawn frame.  Slow device: drop bloom, then samples, then resolution, and at last give the drawn gems back */
 if(FORCE!=null||d>2500)return true;mn++;ms+=d;if(d>37)slow++;var av=ms/mn;if(mn<(av>110?6:50))return true;
 if(slow>mn*.64&&lvl<4){lvl=av>110?Math.max(3,lvl+1):lvl+1;quality()}mn=0;slow=0;ms=0;return true}
var FORCE=null;
function quality(){sub=lvl>0?2:4;var q=lvl>=4?.40:lvl>=3?.55:lvl>=2?.75:1;if(q!==Q){Q=q;size()}}
function wake(){need=Math.max(need,2);if(on&&!raf&&!document.hidden){last=performance.now();drew=false;raf=requestAnimationFrame(loop)}}
function size(){if(!on)return;dpr=Math.min(4,window.devicePixelRatio||1);var side=cs*N+pad*2;while((side*dpr*Q)*(side*dpr*Q)>7.4e6)Q*=.94;W=H=Math.max(16,Math.round(side*dpr*Q));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;targets()}
 cv.style.width=cv.style.height=side+'px';var S=clamp(Math.round(cs*dpr*Q*1.9/8)*8,96,352);if(Math.abs(S-SZ)>Math.max(8,SZ*.10)){clearTimeout(size.t);var go=function(){cache={};openAtlas(S);sprites.forEach(function(s){slot(s.id)});wake()};if(!SZ)go();else size.t=setTimeout(go,160)}boardDirty=true;wake()}
/* a lost or broken surface is replaced by a new one */
var lost=0,bad=0,tries=0;
function trouble(m){try{console.warn('Jewels 3D: '+m)}catch(e){}if(++bad>4)return fail(m);if(!(gl&&gl.isContextLost()))lvl=Math.min(4,lvl+1);on=false;cancelAnimationFrame(raf);raf=0;lost=performance.now()-900}
function anew(){fbo=b1=b2=boardF=null;atlas=null;icons={};setup();on=true;lost=0;SZ=0;Q=lvl>=4?.40:lvl>=3?.55:lvl>=2?.75:1;targets();size()}
function ears(){cv.addEventListener('webglcontextlost',function(e){e.preventDefault();if(this!==cv)return;cancelAnimationFrame(raf);raf=0;on=false;lost=performance.now()});cv.addEventListener('webglcontextrestored',function(){if(this!==cv||on)return;try{anew()}catch(e){trouble(e.message)}})}
function surface(){cv=document.createElement('canvas');cv.id='jcv';cv.setAttribute('aria-hidden','true');gl=window.__ctx(cv,{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,powerPreference:'high-performance'});if(!gl)throw Error('no WebGL2');if(window.__softgl&&FORCE==null){lvl=4;sub=2;Q=.40}}
function revive(){if(!lost||on||why||document.hidden||!host||!host.offsetWidth||performance.now()-lost<(tries>3?6000:1200))return;lost=performance.now();tries++;try{var s=cv.style.cssText;cv.remove();surface();cv.style.cssText=s;ears();host.insertBefore(cv,host.firstChild);anew()}catch(e){on=false}}
function fail(m){why=m||'';on=false;cancelAnimationFrame(raf);raf=0;if(cv)cv.style.display='none';try{console.warn('Jewels 3D off: '+why)}catch(e){}if(API.onfail)API.onfail(why)}
/* a finished picture of one stone, for the goals bar and the gem list */
var icons={};
function icon(id,px){var k=id+px;if(icons[k])return icons[k];if(!on)return'';try{var i=MAXS-1,o={};o[id]={i:i};var S0=SZ;up(i,id);var sAB=AB.slice(i*4),sBO=BO.slice(i*4);tables(o);
  var f=target(px,px),W0=W,H0=H,bb1=b1,bb2=b2;W=H=px;b1=target(px>>2,px>>2);b2=target(px>>2,px>>2);gl.bindFramebuffer(gl.FRAMEBUFFER,f.f);gl.viewport(0,0,px,px);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  buf.set([px/2,px/2,px*.47,0,i,id.charAt(0)===':'?1:0,1,0,.35,0,0,0,1,1,0,0]);gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,16),gl.DYNAMIC_DRAW);var p=use(P.gem,1);gl.uniform2f(p.uOff,0,0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,atlas);gl.uniform1i(p.uM,0);gl.uniform1f(p.uS,SZ);gl.uniform1i(p.uSub,4);gl.uniform4fv(p.uAb,AB);gl.uniform4fv(p.uAc,AC);gl.uniform4fv(p.uBo,BO);gl.uniform4fv(p.uBc,BC);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,1);
  var h=hdr;hdr=false;var out=target(px,px);hdr=h;post(f,out.f,true);var d=new Uint8Array(px*px*4);gl.bindFramebuffer(gl.FRAMEBUFFER,out.f);gl.readPixels(0,0,px,px,gl.RGBA,gl.UNSIGNED_BYTE,d);[f,out,b1,b2].forEach(drop);W=W0;H=H0;b1=bb1;b2=bb2;
  var c=document.createElement('canvas');c.width=c.height=px;var g=c.getContext('2d'),im=g.createImageData(px,px);for(var y=0;y<px*px*4;y+=4){var a=d[y+3]/255||1;im.data[y]=d[y]/a;im.data[y+1]=d[y+1]/a;im.data[y+2]=d[y+2]/a;im.data[y+3]=d[y+3]}g.putImageData(im,0,0);AB.set(sAB,i*4);BO.set(sBO,i*4);need=2;wake();return icons[k]=c.toDataURL()}catch(e){return''}}
function start(h){
 if(on)return true;host=h;try{FORCE=sessionStorage.getItem('jw.q')}catch(e){}
 try{surface();setup()}catch(e){why=e.message;gl=null;cv=null;return false}
 ears();setInterval(revive,900);
 host.insertBefore(cv,host.firstChild);on=true;if(FORCE!=null){lvl=+FORCE||0;sub=lvl>0?2:4}
 var mq=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)');rm=!!(mq&&mq.matches);if(mq&&mq.addEventListener)mq.addEventListener('change',function(){rm=mq.matches;wake()});
 document.addEventListener('visibilitychange',wake);window.addEventListener('pointermove',function(e){ptr=[(e.clientY/innerHeight-.5),(e.clientX/innerWidth-.5)]},{passive:true});
 return true}
var API={start:start,retry:function(){if(!on)why=''},get on(){return on},get why(){return why},K:K,add:add,look:look,put:put,move:move,deal:deal,kill:kill,act:act,clear:clear,fallMs:fallMs,burst:burst,chips:chips,ring:ring,beam:beam,bolt:bolt,comet:comet,glow:glow,shake:shake,part:part,col:gemCol,icon:icon,wake:wake,
 layout:function(n,c,rows,left,top){N=n;cs=c;pad=Math.round(c*.62);mask=new Int32Array(12);rows.forEach(function(r,i){for(var j=0;j<r.length;j++)if(r.charAt(j)==='#')mask[i]|=1<<j});if(!on)return;cv.style.left=(left-pad)+'px';cv.style.top=(top-pad)+'px';size()},
 theme:function(t){for(var k in t)theme[k]=t[k];boardDirty=true;if(t.set||t.skin)sprites.forEach(function(s){if(s.o)look(s.o)});wake()},
 level:function(v){fxl=v;wake()},speed:function(f){spd=f},hex:hx,
 _:function(){return{lvl:lvl,Q:Q,W:W,SZ:SZ,slots:Object.keys(slots).length,queue:queue.length,sprites:sprites.length,parts:parts.length,hdr:hdr,raf:raf,sp:sprites}}};
return API})();
