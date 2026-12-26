/* Sculpts bodies, hair and cars from signed distance fields. Runs in a Worker or on the page. */
(function(G){
'use strict';
if(typeof window==='undefined'&&typeof importScripts==='function'&&!G.PlushSculpt)importScripts('plushsculpt.js');
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return (a<b?a:b)-h*h*k*.25};
const smax=(a,b,k)=>-smin(-a,-b,k);
const clamp=(x,a,b)=>x<a?a:x>b?b:x, sstep=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
/* prim: [type, op, k, ...]  type 0 ellipsoid cx cy cz rx ry rz [cosz sinz cosx sinx]; type 1 round cone ax ay az bx by bz r1 r2 */
function E(c,r,k=.02,op=0,rz=0,rx=0){return {t:0,op,k,cx:c[0],cy:c[1],cz:c[2],rx:r[0],ry:r[1],rz:r[2],a:Math.cos(rz),b:Math.sin(rz),c:Math.cos(rx),d:Math.sin(rx),rot:!!(rz||rx)}}
function C(a,b,r1,r2,k=.02,op=0){const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2];return {t:1,op,k,ax:a[0],ay:a[1],az:a[2],bx:x,by:y,bz:z,q:1/(x*x+y*y+z*z||1),r1,r2:r2??r1}}
function B(c,r,rad,k=.02,op=0){return {t:2,op,k,cx:c[0],cy:c[1],cz:c[2],rx:r[0]-rad,ry:r[1]-rad,rz:r[2]-rad,rad}}
function pd(p,x,y,z){
  if(p.t===0){x-=p.cx;y-=p.cy;z-=p.cz;
    if(p.rot){let u=x*p.a+y*p.b,v=-x*p.b+y*p.a;x=u;y=v;u=y*p.c+z*p.d;v=-y*p.d+z*p.c;y=u;z=v}
    const a=x/p.rx,b=y/p.ry,c=z/p.rz,k0=Math.sqrt(a*a+b*b+c*c);
    const e=a/p.rx,f=b/p.ry,g=c/p.rz,k1=Math.sqrt(e*e+f*f+g*g);
    return k1<1e-6?-Math.min(p.rx,p.ry,p.rz):k0*(k0-1)/k1}
  if(p.t===1){x-=p.ax;y-=p.ay;z-=p.az;let h=(x*p.bx+y*p.by+z*p.bz)*p.q;h=h<0?0:h>1?1:h;
    x-=p.bx*h;y-=p.by*h;z-=p.bz*h;return Math.sqrt(x*x+y*y+z*z)-(p.r1+(p.r2-p.r1)*h)}
  x=Math.abs(x-p.cx)-p.rx;y=Math.abs(y-p.cy)-p.ry;z=Math.abs(z-p.cz)-p.rz;
  const X=Math.max(x,0),Y=Math.max(y,0),Z=Math.max(z,0);
  return Math.sqrt(X*X+Y*Y+Z*Z)+Math.min(Math.max(x,y,z),0)-p.rad}
function group(prims,c,R,k){return{prims,c,R,k}}
function gd(g,x,y,z){let d=1e3;const a=g.prims;for(let i=0;i<a.length;i++){const p=a[i],e=pd(p,x,y,z);
  if(p.op===0)d=d>900?e:smin(d,e,p.k);else d=smax(d,-e,p.k)}return d}

/* ---------- skeleton: base body is 1.85 m, faces +z, its left is +x ---------- */
const DEF={mus:1,fat:0,sh:1,hip:1,fem:0,jaw:1,nose:1,brow:1,neck:1,arm:1,leg:1,cheek:1,garments:[],hair:'none',beard:0};
const AD=[Math.sin(.87),-Math.cos(.87),0];
function joints(b){b=Object.assign({},DEF,b);const sx=.190*b.sh-(b.fem?.020:0);
  const S=[sx,1.468,-.018],L=(p,l)=>[p[0]+AD[0]*l,p[1]+AD[1]*l,p[2]];
  const El=L(S,.285),W=L(El,.255),K=L(W,.100),F=L(K,.046),T=L(F,.05),hx=.102*b.hip;
  return{hips:[0,.99,-.005],spine:[0,1.10,-.012],chest:[0,1.25,-.02],neck:[0,1.53,-.025],head:[0,1.625,-.01],top:[0,1.86,0],
    clav:[.025,1.475,-.015],sh:S,el:El,wr:W,kn:K,fi:F,tip:T,
    hip:[hx,.945,-.005],knee:[hx+.026,.515,.008],ank:[hx+.040,.092,-.022],toe:[hx+.060,.03,.115]}}
const BONES=['hips','spine','chest','neck','head','clavL','uarmL','farmL','handL','f1L','f2L','clavR','uarmR','farmR','handR','f1R','f2R','thighL','shinL','footL','thighR','shinR','footR','hair1','hair2','uswL','uswR','tswL','tswR','earL','earR','tail'];

/* ---------- the cartooning pass: sculpt a neutral head, then push it into a character ----------
   works on the finished surface, so hair, hats, beards, glasses and paint all follow the face. every dial runs -1 to 1 */
/* paint, hats and hair are made on a neutral head. these tables carry points between it and the real one */
const HN=[1.50,1.597,1.6503,1.6775,1.7265,1.750,1.849],HR=[[1.50,1.582,1.6262,1.6465,1.6968,1.724,1.815],[1.50,1.592,1.632,1.653,1.699,1.727,1.821]];
const tab=(v,a,b)=>{if(v<=a[0])return v;let i=0;while(i<a.length-2&&v>a[i+1])i++;return b[i]+(v-a[i])*(b[i+1]-b[i])/(a[i+1]-a[i])};
const realHead=fe=>p=>{const t=sstep(1.50,1.60,p[1]);return[p[0],tab(p[1],HN,HR[fe]),p[2]+t*(.0245-.010*fe)]},neutHead=fe=>p=>{const y=tab(p[1],HR[fe],HN),t=sstep(1.50,1.60,y);return[p[0],y,p[2]-t*(.0245-.010*fe)]};
function faceWarp(b){const D=k=>+b[k]||0,fe=b.fem?1:0,G2=(a,b,c,ra,rb,rc)=>Math.exp(-(a*a/(ra*ra)+b*b/(rb*rb)+c*c/(rc*rc))),
    HS=1.035+.060*D('hd'),HW=1+.075*D('hw'),FL=1+.075*D('fl'),EY=1.7265,RL=realHead(fe);
  return p=>{const s=p[0]<0?-1:1;let x=Math.abs(p[0]),y=p[1],z=p[2];if(y<1.50)return[p[0],y,z];const t=sstep(1.545,1.640,y);const X0=x,Y0=y,Z0=z,fr=sstep(.015,.065,Z0);
    {const w=G2(X0-.0312,Y0-EY,Z0-.088,.0215,.0175,.045),k=(.05+.20*D('es'))*w,dx=X0-.0312;x+=dx*k*1.02;y+=(Y0-EY)*k*1.18;y+=dx*.26*D('et')*w;x+=.0044*D('ex')*G2(X0-.0312,Y0-EY,Z0-.088,.030,.030,.05)*Math.min(1,X0/.014)}
    {const w=G2(X0-.030,Y0-1.7480,Z0-.085,.036,.0125,.045);y+=.0046*D('bh')*w+(X0-.030)*.30*D('ba')*w;z+=.0040*D('bt')*w}
    {const w=G2(X0,Y0-1.692,Z0-.108,.021,.030,.038);x*=1+.34*D('nw')*w;y-=.0080*D('nl')*G2(X0,Y0-1.684,Z0-.108,.024,.017,.035);z+=.0050*D('nl')*G2(X0,Y0-1.688,Z0-.110,.018,.018,.03)+.0056*D('nb')*G2(X0,Y0-1.712,Z0-.102,.012,.012,.03)}
    {const w=G2(X0,Y0-1.650,Z0-.098,.036,.0175,.045);x*=1+.22*D('mw')*w;y+=(Y0-1.650)*.38*D('lf')*w;z+=.0022*D('lf')*w;y+=.0046*D('mc')*G2(X0-.0225,Y0-1.650,Z0-.094,.0120,.013,.045)}
    {const w=Math.exp(-(((Y0-1.610)/.026)**2))*sstep(.0,.075,Z0);y-=.0100*D('ch')*w;z+=.0080*D('cp')*w;x*=1+.10*D('jw')*w}
    x*=1+(.020*(1-fe)+.130*D('jw'))*Math.exp(-(((Y0-1.640)/.033)**2))*sstep(-.09,.0,Z0);
    x+=.0060*D('cb')*G2(X0-.056,Y0-1.700,Z0-.050,.022,.020,.036);z+=.0040*D('cb')*G2(X0-.044,Y0-1.698,Z0-.070,.018,.016,.036);
    {const w=G2(X0-.084,Y0-1.722,Z0+.008,.0130,.034,.026),e=.40*D('er');if(X0>.070){x+=(X0-.070)*e*w*1.3;y+=(Y0-1.722)*e*w;z+=(Z0+.008)*e*w*.8}}
    x*=1+(HW-1)*sstep(1.60,1.68,Y0);
    y=Y0<1.757||y<1.757?1.757+(y-1.757)*(1+(FL-1)*sstep(1.56,1.64,Y0)):y;
    const hx=x*HS,hy=1.592+(y-1.592)*HS,hz=-.018+(z+.018)*HS;return RL([s*(p[0]===0?0:X0+(hx-X0)*t),Y0+(hy-Y0)*t,Z0+(hz-Z0)*t])}}
function warpMesh(m,W,fit){if(fit){const q=m.pos;for(let i=0;i<q.length;i+=3){const k=.072*sstep(1.60,1.74,q[i+1]);q[i]*=1+k;q[i+1]+=(q[i+1]-1.757)*k*.75;q[i+2]+=(q[i+2]+.012)*k}}const n=m.pos.length/3,P=m.pos,N=m.nor;m.rest=P.slice();const e=.0016,q=[0,0,0];
  for(let i=0;i<n;i++){const a=i*3,p=[P[a],P[a+1],P[a+2]];if(p[1]<1.50)continue;const o=W(p),nx=N[a],ny=N[a+1],nz=N[a+2];
    let ux=Math.abs(ny)<.9?-nz:0,uy=Math.abs(ny)<.9?0:nz,uz=Math.abs(ny)<.9?nx:-ny,L=Math.hypot(ux,uy,uz)||1;ux/=L;uy/=L;uz/=L;const vx=ny*uz-nz*uy,vy=nz*ux-nx*uz,vz=nx*uy-ny*ux;
    const A=W([p[0]+ux*e,p[1]+uy*e,p[2]+uz*e]),B=W([p[0]+vx*e,p[1]+vy*e,p[2]+vz*e]),a0=A[0]-o[0],a1=A[1]-o[1],a2=A[2]-o[2],b0=B[0]-o[0],b1=B[1]-o[1],b2=B[2]-o[2];
    let cx=a1*b2-a2*b1,cy=a2*b0-a0*b2,cz=a0*b1-a1*b0;L=Math.hypot(cx,cy,cz)||1;const sg=cx*nx+cy*ny+cz*nz<0?-1:1;N[a]=sg*cx/L;N[a+1]=sg*cy/L;N[a+2]=sg*cz/L;P[a]=o[0];P[a+1]=o[1];P[a+2]=o[2]}return m}

function bodyField(b0){
  const b=Object.assign({},DEF,b0),J=joints(b),m=b.mus,f=b.fat,fe=b.fem,a=b.arm*(fe?.86:1),l=b.leg*(fe?.98:1);
  const mk=.022+.05*f;                              // softer blends when heavier
  const w=.122+.012*m*.5+.091*f-(fe?.016:0);
  const T=[
    E([0,1.31,-.018],[.150+.012*m+.03*f,.195,.108+.012*m+.03*f],.03),
    E([0,1.12,-.008],[w,.17,.094+.07*f],.07),
    E([0,.985,-.012],[(.146+.03*f)*b.hip+(fe?.012:0),.115,.108+.03*f],.06),
    C([.03,1.555,-.032],[.150*b.sh,1.492,-.03],.046*(.75+.25*m)*b.neck,.036,.045),
    E([.118+.012*m,1.315,-.048],[.046+.018*m,.135,.062],.05,0,-.20),
    E([.075,1.37,-.098],[.075,.10,.03+.008*m],.035),
    C([.034,1.02,-.092-.02*f],[.036,1.30,-.108],.028+.006*m,.03,.03),
    E([.112+.05*f,1.10,.02],[.04,.085,.066+.03*f],.045),
    E([.074,.925,-.082],[.082*b.hip,.088,.066+.01*f+(fe?.008:0)],.03)];
  if(fe){T.push(E([.072,1.335,.078],[.066,.062,.056],.03),E([.09,1.385,.06],[.07,.05,.03],.04))}
  else T.push(E([.080,1.378,.072+.02*f],[.098,.064+.01*f,.026+.010*m+.016*f],.034+.02*f,0,.10),E([.088,1.350,.080+.03*f],[.074,.036,.020+.006*m+.018*f],.034,0,.10),E([.135*b.sh,1.420,.036],[.062,.052,.040+.006*m],.045));
  if(f>.15)T.push(E([0,1.085,.045+.05*f],[.115+.075*f,.125+.03*f,.07+.075*f],.08));
  if(f<.45){const q=(.45-f)/.45*(fe?.35:1)*m;for(const [y,z] of [[1.235,.092],[1.165,.09],[1.092,.086]])T.push(E([.036,y,z-.006+.03*f],[.034,.031,.010+.009*q],.012));
    T.push(E([.112,1.215,.055],[.026,.02,.02+.006*q],.018,0,.5),E([.121,1.175,.045],[.025,.018,.02+.006*q],.018,0,.5));
    T.push(C([0,1.06,.118+.05*f],[0,1.30,.128+.03*f],.006+.004*q,.006,.02,1))}
  T.push(C([0,1.30,.142+.052*f],[0,1.43,.108+.030*f],.007-.004*f,.006-.002*f,.022,1),C([0,1.02,-.143-.03*f],[0,1.42,-.150],.012,.012,.035,1));
  T.push(C([.03,1.462,.03],[.155*b.sh,1.482,.01],.014,.013,.02)); // collar bones
  const at=(p,q,t,o)=>[p[0]+(q[0]-p[0])*t+(o?.[0]||0),p[1]+(q[1]-p[1])*t+(o?.[1]||0),p[2]+(q[2]-p[2])*t+(o?.[2]||0)];
  const S=J.sh,El=J.el,W=J.wr,rz=.87,g=(.74+.30*m)*a+.22*f,ha=1+.16*(+b.hn||0),fo=1.10+.14*(+b.ft||0);
  const A=[
    C(S,El,.047*g+.004,.038*g,.02),
    E(at(S,El,.06,[.014,.010,0]),[.0625*g+.004,.084,.0655*g+.002],.022,0,rz),
    E(at(S,El,.13,[.012,.01,.024]),[.036*g,.074,.036*g],.018,0,rz),
    E(at(S,El,.58,[0,0,.021]),[.034*g,.080,.036*g],.016,0,rz),
    E(at(S,El,.50,[.006,.006,-.025]),[.036*g,.092,.036*g],.016,0,rz),
    C(El,W,.040*g+.004,.0262*a*(.5+.5*ha)+.005,.02),
    E(at(El,W,.24,[.013,.011,.009]),[.036*g,.080,.038*g],.018,0,rz),
    E(at(El,W,.26,[-.01,-.008,-.006]),[.028*g,.075,.030*g],.018,0,rz)];
  // hand: thumb forward, palm toward the thigh
  const hs=(fe?.96:1.16)*ha,H=[],hd=(t,n,z)=>[W[0]+AD[0]*t-AD[1]*n,W[1]+AD[1]*t+AD[0]*n,W[2]+z];
  H.push(C(hd(0,0,0),hd(.03,0,0),.024*hs+.003,.027*hs,.02),E(hd(.055,0,.002),[.017*hs,.050*hs,.041*hs],.018,0,rz));
  for(let i=0;i<4;i++){const z=(.030-.0195*i)*hs,ln=[.066,.076,.072,.056][i]*hs,r=[.0104,.0108,.0104,.0094][i]*hs;
    H.push(C(hd(.088,0,z),hd(.088+ln*.55,-.005,z*1.04),r+.0012,r,.007),C(hd(.088+ln*.55,-.005,z*1.04),hd(.088+ln,-.016,z*1.03),r,r*.86,.004))}
  H.push(C(hd(.025,-.004,.03*hs),hd(.062,-.014,.056*hs),.0135*hs,.0112*hs,.014),C(hd(.062,-.014,.056*hs),hd(.092,-.018,.062*hs),.011*hs,.0092*hs,.005));
  const h=J.hip,K=J.knee,An=J.ank,q=(.76+.24*m)*l+.26*f;
  const L=[
    C(h,K,.080*q+.006,.050*q+.004,.03),
    E(at(h,K,.40,[.016,0,.032]),[.056*q,.165,.054*q],.022),
    E(at(h,K,.66,[-.026,0,.026]),[.034*q,.082,.036*q],.02),
    E(at(h,K,.64,[.032,0,.026]),[.032*q,.095,.036*q],.02),
    E(at(h,K,.22,[-.024,0,.0]),[.052*q,.13,.066*q],.03),
    E(at(h,K,.50,[.004,0,-.034]),[.054*q,.16,.050*q],.025),
    E([K[0],K[1],K[2]+.034],[.034*l,.040,.026],.02),
    C(K,An,.047*q+.002,.033*l,.025),
    E(at(K,An,.27,[.014,0,-.030]),[.038*q,.098,.040*q],.02),
    E(at(K,An,.25,[-.018,0,-.028]),[.035*q,.108,.038*q],.02),
    C([An[0],An[1]-.02,An[2]-.022],[An[0]+.012,An[1]-.045,An[2]+.07],.038*fo,.041*fo,.03),
    E([An[0]+.022,An[1]-.050,An[2]+.116],[.046*fo,.034*(.4+.6*fo),.069*fo],.03),
    E([An[0],An[1]-.050,An[2]-.028],[.036,.036,.040],.02)];
  const j=1+(b.jaw-1)*.5,n=b.nose,br=b.brow,ck=b.cheek,Hd=[
    C([0,1.49,-.03],[0,1.665,-.018],(.057+.007*m+.012*f)*b.neck*(fe?.80:1),.055*(fe?.86:1)*(.4+.6*b.neck),.02),
    C([.012,1.488,.026],[.054,1.675,-.026],.014,.016,.022),
    E([0,1.757,-.012],[.0765,.092,.098],.02),
    E([0,1.703,.022],[.0635+.01*f,.083,.074],.03),
    C([.0475*j,1.659,.006],[.018*j,1.617,.070],.0215+.005*j+.007*f,.0185,.024),
    E([0,1.613,.081],[.023*j,.0165,.0180],.014),
    E([.043*ck,1.702,.056],[.024,.016,.022],.036),E([.040,1.672,.052],[.028,.030,.030],.03),
    C([.010,1.7475,.0905],[.049,1.7475,.0735],.0085*br+.0015,.0075*br+.001,.014),
    E([.031,1.727,.105],[.0185,.0105,.0175],.011,1),
    E([.0310,1.7265,.0785],[.0140,.0122,.0136],.004),
    C([.018,1.7345,.0905],[.044,1.7335,.081],.0028,.0026,.004),
    C([.018,1.7185,.0885],[.043,1.7185,.080],.0024,.0022,.005),
    C([0,1.737,.0905],[0,1.694,.1125+.006*(n-1)],.0078*n,.0112*n,.011),
    E([.0125*n,1.688,.1035],[.0088*n,.0075,.0105],.006),
    E([.0062*n,1.6805,.109],[.0035,.003,.005],.003,1),
    E([0,1.655,.0935],[.030,.021,.016],.018),
    C([0,1.6565,.1055],[.021,1.6515,.094],.0050+.0012*fe,.0026,.006),
    C([0,1.6440,.1035],[.017,1.6470,.095],.0058+.0012*fe,.0030,.006),
    C([0,1.6503,.1145],[.023,1.6493,.1015],.0022,.0014,.004,1),
    E([.0785,1.722,-.010],[.0085,.029,.0175],.006,0,-.12),
    E([.0855,1.724,-.006],[.005,.017,.0095],.005,1)];
  const gs=[group(T,[0,1.22,0],.42),group(A,at(S,W,.5),.42),group(H,at(W,J.tip,.55),.2),group(L,[J.knee[0],.5,0],.62),group(Hd,[0,1.68,0],.24)];
  const kk=[.02,.05,.018,.045,.03];
  const Gm=b.garments;
  function raw(x,y,z){x=Math.abs(x);let d=1e3;for(let i=0;i<5;i++){const g=gs[i],X=x-g.c[0],Y=y-g.c[1],Z=z-g.c[2],q=Math.sqrt(X*X+Y*Y+Z*Z)-g.R;
      if(q>Math.min(d,.6)+.06&&d<900)continue;const e=q>.35?q:gd(g,x,y,z);d=d>900?e:smin(d,e,kk[i])}return d}
  function gar(x,y,z){const ax=Math.abs(x);
    // t runs down the arm from the shoulder
    const t=(ax-S[0])*AD[0]+(y-S[1])*AD[1],arm=ax>S[0]-.02&&t>.02&&(ax-S[0])*-AD[1]+(y-S[1])*AD[0]>-.16+.0&&ax>.2&&y<1.56;
    let o=0;for(const g of Gm){let v=0;
      if(g.on==='arm'){if(arm)v=sstep(g.a-.006,g.a+.006,t)*(1-sstep(g.b-.006,g.b+.006,t))}
      else if(g.on==='leg'){if(ax<.36&&y<1.13&&!(ax>.3&&y>.8))v=sstep(g.a-.007,g.a+.007,y)*(1-sstep(g.b-.007,g.b+.007,y))}
      else if(g.on==='torso'){if(!arm||t<.02)v=sstep(g.a-.007,g.a+.007,y)*(1-sstep(g.b-.02,g.b+.02,y))*(g.open&&z>0?sstep(g.open-.006,g.open+.006,ax):1);else if(g.slv&&arm)v=1-sstep(g.slv-.008,g.slv+.008,t)}
      else if(g.on==='knee'){const Y=(y-K[1]-.004)/.078,Z2=(z-.03)/.09,X=(ax-K[0])/.09;v=ax<.36?1-sstep(.75,1.05,Math.sqrt(X*X+Y*Y+Z2*Z2)):0}
      if(v>0){let th=g.th;if(g.wr)th+=g.wr*(Math.sin(y*46+Math.sin(ax*31+z*24)*2.1)*.5+Math.sin(y*87+ax*50-z*30)*.28);if(g.puff)th+=g.puff*Math.max(0,1-Math.abs((y-(g.a+.09))/.1));o=Math.max(o,v*th)}}
    return o}
  function field(x,y,z){const d=raw(x,y,z);return d>.12||!Gm.length?d:d-gar(x,y,z)}
  function loose(x,y,z){const ax=Math.abs(x),t=(ax-S[0])*AD[0]+(y-S[1])*AD[1],arm=ax>S[0]-.02&&t>.02&&ax>.2&&y<1.56;let o=0;
    for(const g of Gm){const l=(g.wr||0)*95+(g.puff||0)*12;if(!l)continue;
      if(g.on==='leg'&&ax<.36&&y<1.0&&y>g.a-.02&&y<g.b)o=Math.max(o,l*(.25+.75*clamp((g.b-.15-y)/(g.b-g.a),0,1)));
      if(g.on==='torso'&&!arm&&y>g.a-.02&&y<g.b)o=Math.max(o,l*clamp((1.32-y)/(1.32-g.a),0,1)*1.1);
      if(g.on==='torso'&&arm&&g.slv&&t<g.slv+.02)o=Math.max(o,l*.7*clamp(t/g.slv,0,1))}
    return Math.min(1,o)}
  return{f:field,raw,gar,J,b,loose}}
/* ---------- outer layers: coats, open shirts, robes and kilts, as their own swinging mesh ---------- */
function layerField(F,q){const J=F.J,S=J.sh,b=F.b,hx=(F.ex?F.ex[0]+.012:(.158+.05*b.fat)*b.hip)+q.th,hz=(F.ex?F.ex[1]+.014:.130+.075*b.fat)+q.th,fl=q.flare,f=(X,y,z)=>{const x=Math.abs(X),t=(x-S[0])*AD[0]+(y-S[1])*AD[1],arm=x>S[0]-.01&&x>.17&&y<1.58;
    let d=y>.88?F.f(X,y,z)-q.th-(q.loose||0)*(.5+.5*Math.sin(y*40+x*22+z*17))*.35:1;
    if(q.hem<1.0){const u=clamp((1.04-y)/(1.04-q.hem),0,1),fold=1+.045*u*Math.sin(Math.atan2(X,z)*(q.pleat||9)),rx=(hx+(fl)*u)*fold,rz=(hz+(fl*.9)*u)*fold,dc=(Math.hypot(x/rx,(z+.012)/rz)-1)*Math.min(rx,rz);if(y<1.06){const w=1-sstep(.90,1.06,y);d=w>=1?dc:d+(dc-d)*w;if(y<.96)d=Math.max(d,-(d+.017))}}
    if(q.top<1.2&&y>q.top-.05&&arm&&t>.05)d=1;
    d=Math.max(d,y-q.top,q.hem-y);
    if(q.top>1.2){if(arm||t>0&&x>S[0])d=Math.max(d,(t-q.slv)*.9);const nk=Math.hypot(x,(z+.02)*1.1);d=Math.max(d,-(nk-.074)*1+(y>1.47?0:-1));if(q.collar&&y>1.44){const c=Math.max(Math.abs(nk-.094)-.012,y-1.565,1.44-y,.03-(z<0?1:x));d=smin(d,c,.02)}}
    if(q.open)d=Math.max(d,z>0?(q.open+(q.vee?Math.max(0,1.48-y)*0+Math.max(0,y-1.2)*q.vee:0))-x:-1);
    if(q.slit&&y<.96)d=Math.max(d,z<0?.012-x:-1);return d};
  const lo=q.top<1.2?[-hx-fl-.06,q.hem-.03,-hz-fl-.07]:[-Math.max(S[0]+AD[0]*q.slv+.10,hx+fl+.06),q.hem-.03,-Math.max(.24+.05*b.fat,hz+fl+.06)],hi=[-lo[0],q.top+.03,-lo[2]];return{f,lo,hi}}
const LAYERS={vest:{th:.016,hem:.96,top:1.545,slv:.035,open:.075,flare:0,vee:.0,collar:0},duster:{th:.019,hem:.36,top:1.555,slv:.535,open:.070,flare:.115,vee:.15,collar:1,slit:1},flannel:{th:.015,hem:.86,top:1.55,slv:.40,open:.060,flare:.025,vee:.1,collar:1,loose:.006},robe:{th:.022,hem:.30,top:1.555,slv:.50,open:.045,flare:.10,vee:.30,collar:1,loose:.006,pleat:11},hoodvest:{th:.020,hem:.95,top:1.555,slv:.05,open:.045,flare:0,collar:1,loose:.005},tails:{th:.015,hem:.50,top:1.55,slv:.535,open:.055,flare:.035,vee:.25,collar:1,slit:1},kilt:{th:.012,hem:.56,top:1.045,slv:0,open:0,flare:.085,pleat:26},skirt:{th:.010,hem:.76,top:1.045,slv:0,open:0,flare:.055,pleat:14}};
function layerMesh(F,k,q){const L=LAYERS[k],G=layerField(F,L),h=(L.top<1.2?.0095:.0125)*q,m=net(G.f,G.lo,G.hi,h);if(!m.idx.length)return null;finish(m,G.f,h,1);weigh(m,F.J);const n=m.ao.length,p=m.pos;m.loose=new Float32Array(n);if(F.f.near)for(let i=0;i<n;i++){const w=F.f.near(p[i*3],p[i*3+1],p[i*3+2]);if(w){let T=0;for(const a of w)T+=a[1];for(let k=0;k<4;k++){m.si[i*4+k]=w[k]?w[k][0]:0;m.sw[i*4+k]=w[k]?w[k][1]/T:0}}}

  for(let i=0;i<n;i++){const y=p[i*3+1],x=p[i*3],z=p[i*3+2];const u=clamp((1.0-y)/Math.max(.2,1.0-L.hem),0,1);m.loose[i]=L.hem<.94?u*(L.top<1.2?.75:1.25):0;if(L.top>1.2&&y>.9&&z>0)m.loose[i]=Math.max(m.loose[i],.45*clamp(1-(Math.abs(x)-L.open)/.09,0,1)*clamp((1.40-y)/.3,0,1));
    if(y<.97&&L.hem<.94){const lr=sstep(-.09,.09,x),k2=(L.top<1.2?.42+.5*Math.sqrt(u):.36+.42*Math.sqrt(u))*sstep(.97,.93,y);m.si.set([0,27,28,0],i*4);m.sw.set([1-k2,k2*lr,k2*(1-lr),0],i*4)}}return m}

/* ---------- hair, beards, hats ---------- */
function hairField(b){const s=b.hair,P=[],cut=[];let low=1.66;
  const cap=t=>E([0,1.762,-.014],[.0765+t,.092+t,.098+t],.02);
  const face=(y,w,z)=>{cut.push([y,w,z])};
  if(s==='short'){P.push(cap(.011));face(1.795,.064,.03)}
  if(s==='flat'){P.push(cap(.007),B([0,1.838,.000],[.0675,.036,.088],.022,.035));face(1.80,.062,.03)}
  if(s==='mohawk'){P.push(C([0,1.80,.085],[0,1.885,.05],.012,.016,.02),C([0,1.885,.05],[0,1.90,-.04],.018,.020,.03),C([0,1.90,-.04],[0,1.80,-.125],.020,.016,.03),C([0,1.80,-.125],[0,1.70,-.118],.016,.010,.03));face(1.70,.0,.2)}
  if(s==='long'||s==='pony'||s==='dreads'||s==='bob'){P.push(cap(.010))}
  if(s==='long'){P.push(C([0,1.75,-.075],[0,1.44,-.115],.062,.052,.05),C([.066,1.77,-.02],[.082,1.50,-.055],.024,.024,.04),C([.045,1.74,-.09],[.055,1.40,-.12],.034,.016,.03));face(1.80,.060,.015);low=1.4}
  if(s==='bob'){P.push(C([.068,1.79,-.02],[.082,1.635,.012],.024,.021,.03),C([.03,1.76,-.08],[.04,1.60,-.085],.045,.036,.04),C([.0,1.835,.062],[.045,1.80,.082],.016,.012,.02));face(1.785,.058,.02);low=1.57}
  if(s==='pony'){P.push(C([0,1.80,-.10],[0,1.77,-.150],.020,.024,.015),C([0,1.77,-.150],[0,1.60,-.165],.028,.028,.02),C([0,1.60,-.165],[0,1.42,-.145],.028,.007,.02));face(1.80,.062,.02);low=1.42}
  if(s==='mullet'){P.push(cap(.011),C([0,1.74,-.085],[0,1.49,-.105],.054,.036,.04),C([.040,1.72,-.080],[.050,1.52,-.095],.028,.016,.03));face(1.795,.064,.03);low=1.46}
  if(s==='afro'){P.push(E([0,1.812,-.030],[.138,.118,.140],.03));face(1.800,.064,.02);low=1.62}
  if(s==='topknot'){P.push(cap(.007),E([0,1.878,-.050],[.036,.034,.036],.02));face(1.800,.062,.03)}
  if(s==='spikes'){P.push(cap(.008));for(let i=0;i<5;i++)for(const q of [0,1,2]){const a=.35+i*.5,x=[.0,.034,.062][q],y=1.842-q*q*.012,z=.066-i*.036;P.push(C([x,y-.01,z],[x*1.5,y+.055-q*.014,z*1.28-.004],.015,.0018,.006))}face(1.80,.062,.03)}
  if(s==='curls'){P.push(cap(.024),E([.06,1.70,-.05],[.034,.05,.05],.03));face(1.795,.060,.025);low=1.60}
  if(s==='braids'){P.push(cap(.009));for(let i=0;i<9;i++)P.push(E([.082+i*.0012,1.71-i*.029,-.035+i*.007],[.0145,.0185,.0145],.004));face(1.80,.061,.02);low=1.43}
  if(s==='undercut'){P.push(E([0,1.838,.004],[.058,.036,.088],.02),E([.022,1.852,.052],[.040,.026,.034],.02));face(1.812,.075,-.2)}
  if(s==='ring'){P.push(cap(.010));face(1.80,.064,.03)}
  if(s==='dreads'){for(let i=0;i<9;i++){const a=.35+i*.33,x=Math.sin(a)*.078,z=-Math.cos(a-.0)*.0-.02-Math.sin(a*.5)*.09;P.push(C([x,1.80,z*.9+.01],[x*1.32,1.47+.03*(i%3),z*1.15],.0125,.0095,.004))}face(1.80,.060,.02);low=1.45}
  const bd=b.beard;
  const D=[];if(bd){const L=bd;D.push(C([.060,1.69,.012],[.045,1.640,.045],.012,.017,.02),C([.045,1.640,.045],[.0,1.612,.090],.018,.022,.025),C([.0,1.612,.088],[0,1.612-.10*L,.085],.024,.012+.01*L,.03),C([0,1.6665,.111],[.030,1.650,.094],.0062,.0058,.006),C([.030,1.650,.094],[.032,1.618,.082],.0065,.012,.012));low=Math.min(low,1.5)}
  const M=[];if(b.stache)M.push(C([0,1.6680,.1135],[.026,1.6590,.100],.0072,.0068,.006),C([.026,1.6590,.100],[.034,1.636,.088],.0068,.0045,.006));
  const hat=[];
  if(b.hat==='cap'){hat.push(E([0,1.792,-.012],[.090,.092,.110],.01),C([0,1.808,.085],[0,1.795,.150],.030,.026,.02))}
  if(b.hat==='rain'){hat.push(E([0,1.80,-.012],[.090,.090,.110],.01),E([0,1.786,-.03],[.150,.013,.175],.02))}
  if(b.hat==='band'){hat.push(E([0,1.778,-.012],[.0850,.0175,.1070],.01))}
  const HT=b.hat;
  if(HT==='cowboy')hat.push(E([0,1.822,-.012],[.088,.092,.112],.01),E([0,1.800,-.012],[.186,.011,.215],.018));
  if(HT==='beanie')hat.push(E([0,1.792,-.013],[.088,.098,.110],.01),C([0,1.783,.092],[.088,1.783,-.01],.0085,.0085,.02),C([.088,1.783,-.01],[0,1.783,-.118],.0085,.0085,.02));
  if(HT==='hardhat'||HT==='miner')hat.push(E([0,1.800,-.012],[.098,.094,.122],.01),C([0,1.898,-.11],[0,1.898,.09],.010,.010,.02),E([0,1.795,.055],[.104,.009,.120],.012));
  if(HT==='miner')hat.push(C([0,1.846,.098],[0,1.850,.128],.021,.024,.006));
  if(HT==='tophat')hat.push(B([0,1.880,-.012],[.084,.088,.104],.03,.01),E([0,1.800,-.012],[.142,.010,.168],.012));
  if(HT==='crown')hat.push(E([0,1.818,-.012],[.096,.040,.116],.01));
  if(HT==='helmet')hat.push(E([0,1.785,-.014],[.098,.104,.122],.01),C([.092,1.76,-.012],[.090,1.70,-.004],.016,.010,.02));
  if(HT==='bandana')hat.push(E([0,1.786,-.013],[.0835,.094,.1055],.01),C([0,1.782,.092],[.080,1.776,.004],.0080,.0080,.008),C([.080,1.776,.004],[0,1.768,-.116],.0080,.0085,.008),E([0,1.766,-.126],[.017,.014,.014],.006),C([.006,1.762,-.130],[.028,1.690,-.146],.011,.0065,.006));
  // things that grow out of a mask
  if(HT==='horns')hat.push(C([.048,1.800,.030],[.100,1.835,.050],.022,.017,.01),C([.100,1.835,.050],[.122,1.890,.050],.017,.010,.01),C([.122,1.890,.050],[.108,1.930,.040],.010,.003,.01));
  if(HT==='bullhorns')hat.push(C([.070,1.790,.005],[.135,1.795,.015],.021,.018,.01),C([.135,1.795,.015],[.182,1.830,.030],.018,.012,.012),C([.182,1.830,.030],[.186,1.885,.045],.012,.003,.012));
  if(HT==='ears')hat.push(C([.048,1.812,-.005],[.066,1.878,-.005],.030,.005,.01),C([.030,1.820,-.005],[.062,1.872,-.005],.016,.005,.02));
  if(HT==='batears')hat.push(C([.046,1.806,-.008],[.074,1.935,-.018],.030,.004,.01),C([.062,1.800,-.008],[.080,1.915,-.018],.020,.004,.02));
  if(HT==='fin')hat.push(C([0,1.800,.030],[0,1.905,-.075],.016,.005,.01),C([0,1.800,-.045],[0,1.905,-.075],.016,.005,.05),E([0,1.830,-.020],[.010,.045,.050],.02));
  if(HT==='crest')hat.push(E([0,1.822,-.020],[.012,.074,.104],.01),C([0,1.812,.080],[0,1.800,-.110],.017,.017,.012));
  if(HT==='antennae')hat.push(C([.026,1.825,.030],[.052,1.905,.055],.0060,.0050,.006),C([.052,1.905,.055],[.092,1.945,.085],.0050,.0045,.006),E([.095,1.948,.088],[.014,.014,.014],.006));
  if(HT==='rays')for(let i=0;i<5;i++){const a=i*.40,s=Math.sin(a),c=Math.cos(a);hat.push(C([s*.078,1.765+c*.078,-.012],[s*(.150+.018*(i%2)),1.765+c*(.158+.022*(i%2)),-.020],.017,.003,.006))}
  if(HT==='comb')for(let i=0;i<4;i++)hat.push(E([0,1.852-.010*Math.abs(i-1),.060-i*.045],[.012,.034,.026],.012));
  if(HT==='spines')for(let i=0;i<6;i++){const a=-.55+i*.42,y=1.760+Math.cos(a)*.094,z=-.012-Math.sin(a)*.112;hat.push(C([0,y-.006,z],[0,1.760+Math.cos(a)*.150,-.012-Math.sin(a)*.168],.014,.003,.004));if(i<5&&i>0)hat.push(C([.052,1.762+Math.cos(a)*.070,-.012-Math.sin(a)*.090],[.086,1.762+Math.cos(a)*.118,-.012-Math.sin(a)*.130],.011,.003,.004))}
  if(HT==='plume')for(let i=0;i<4;i++){const a=.10+i*.30,L=.215-i*.030;hat.push(C([.012+i*.012,1.822,-.045],[.012+Math.sin(a)*L*.6,1.822+Math.cos(a)*L*.6,-.075],.012,.020,.006),C([.012+Math.sin(a)*L*.6,1.822+Math.cos(a)*L*.6,-.075],[.012+Math.sin(a)*L,1.822+Math.cos(a)*L,-.100],.020,.005,.006))}
  if(HT==='gills')for(let i=0;i<3;i++){const a=1.10-i*.55,y=1.745+(1-i)*.030,X=.080+.03*(i===1);hat.push(C([.072,y,-.020],[.072+Math.sin(1.57-(1-i)*.5)*.085,y+(1-i)*.040+.012,-.040],.014,.010,.006),E([.150,y+(1-i)*.036+.012,-.040],[.022,.018,.010],.014))}
  if(HT==='witch')hat.push(E([0,1.800,-.012],[.195,.010,.210],.012),C([0,1.800,-.012],[0,1.985,-.045],.098,.040,.012),C([0,1.985,-.045],[0,2.085,-.115],.040,.006,.01));
  if(HT==='stem')hat.push(C([0,1.838,-.012],[0,1.880,-.020],.032,.017,.014),C([0,1.880,-.020],[0,1.925,-.055],.017,.014,.01),C([.02,1.846,-.012],[.052,1.838,.012],.010,.004,.01));
  if(HT==='spiderlegs')for(let i=0;i<4;i++){const z=.052-i*.044,o=(1.5-i)*.045;hat.push(C([.052,1.806,z],[.118,1.892-.008*i,z+o],.010,.0075,.006),C([.118,1.892-.008*i,z+o],[.186,1.846-.01*i,z+o*2.1],.0075,.0035,.004))}
  if(HT==='ramhorns'){let p=null;for(let i=0;i<=9;i++){const t=.25+i*.62,q=.066-.0042*i,c=[.074+.0085*i,1.800+Math.sin(t+1.2)*q,-.040-Math.cos(t+1.2)*q],R=.024-.0021*i;if(p)hat.push(C(p[0],c,p[1],R,.004));p=[c,R]}}
  if(HT==='candle')hat.push(C([0,1.836,-.012],[0,1.945,-.012],.024,.021,.012),E([0,1.842,-.012],[.052,.016,.056],.012),C([.022,1.915,-.012],[.026,1.870,-.012],.007,.009,.005),C([0,1.945,-.012],[0,1.962,-.012],.0032,.0028,.002),E([0,1.982,-.012],[.0085,.020,.0085],.003));
  if(HT==='chef')hat.push(C([0,1.812,-.012],[0,1.868,-.012],.092,.090,.012),E([0,1.925,-.014],[.128,.060,.128],.03),E([.062,1.945,.030],[.060,.045,.060],.03),E([-.062,1.945,.030],[.060,.045,.060],.03),E([0,1.950,-.070],[.075,.045,.060],.03));
  if(HT==='mane')for(let i=0;i<13;i++){const a=i*.262,s=Math.sin(a),c=Math.cos(a);hat.push(C([s*.078,1.742+c*.092,-.018],[s*(.150+.014*(i%2)),1.742+c*(.160+.014*(i%2)),-.050],.036,.012,.016))}
  if(HT==='snakes')for(let i=0;i<7;i++){const a=i*.40,s=Math.sin(a),c=Math.cos(a),k=(i%2?1:-1),z=-.012+.030*(i%3-1),A=[s*.070,1.770+c*.076,z],Bq=[s*.105+c*.018*k,1.770+c*.118-s*.018*k,z+.018],D2=[s*.150-c*.014*k,1.770+c*.156+s*.014*k,z+.006];hat.push(C(A,Bq,.014,.012,.008),C(Bq,D2,.012,.010,.008),E([D2[0]+s*.012,D2[1]+c*.012,D2[2]+.012],[.013,.013,.019],.006))}
  if(HT==='jesterhat')hat.push(E([0,1.800,-.012],[.088,.066,.108],.012),C([.040,1.830,-.012],[.120,1.905,-.010],.040,.022,.02),C([.120,1.905,-.010],[.178,1.850,-.005],.022,.010,.012),E([.182,1.836,-.005],[.017,.017,.017],.003),C([0,1.850,-.030],[0,1.935,-.090],.036,.020,.02),C([0,1.935,-.090],[0,1.890,-.150],.020,.010,.012),E([0,1.876,-.153],[.017,.017,.017],.003));
  if(HT==='antlers')hat.push(C([.036,1.824,-.010],[.098,1.915,-.030],.013,.010,.006),C([.098,1.915,-.030],[.150,2.010,-.010],.010,.006,.004),C([.072,1.878,-.022],[.070,1.955,.030],.008,.004,.004),C([.108,1.930,-.028],[.172,1.935,.010],.008,.004,.004),C([.128,1.968,-.020],[.108,2.030,.005],.007,.004,.004));
  if(HT==='propeller')hat.push(E([0,1.798,-.013],[.086,.082,.107],.01),C([0,1.872,-.012],[0,1.905,-.012],.006,.006,.004),C([.012,1.908,-.012],[.110,1.912,-.012],.012,.016,.006),E([0,1.910,-.012],[.012,.012,.012],.004));
  if(HT==='laurel')for(let i=0;i<9;i++){const a=.35+i*.30,s=Math.sin(a),c=Math.cos(a);hat.push(C([s*.086,1.790,-.012+c*.108],[s*.098,1.818,-.012+c*.118-.014],.013,.004,.006))}
  if(HT==='tentacles')for(let i=0;i<6;i++){const a=.95+i*.44,s=Math.sin(a),c=Math.cos(a),k=i%2?.018:-.012;hat.push(C([s*.066,1.800,-.012+c*.082],[s*.098,1.742,-.020+c*.120],.028,.024,.016),C([s*.098,1.742,-.020+c*.120],[s*.108+k,1.660,-.030+c*.128],.024,.017,.014),C([s*.108+k,1.660,-.030+c*.128],[s*.124-k,1.585,-.040+c*.140],.017,.007,.012))}
  if(HT==='tentacles')hat.push(E([0,1.800,-.020],[.080,.064,.100],.02));
  if(HT==='plunger')hat.push(E([0,1.850,-.012],[.056,.034,.056],.012),C([0,1.880,-.012],[0,2.110,-.012],.0115,.0115,.008));
  if(HT==='eyestalks')hat.push(C([.036,1.822,.020],[.066,1.905,.040],.0110,.0085,.008),E([.070,1.922,.045],[.024,.024,.024],.006));
  if(HT==='knobs')hat.push(C([.080,1.760,-.010],[.122,1.768,-.010],.016,.013,.006),E([.128,1.769,-.010],[.012,.026,.026],.005),C([0,1.845,-.012],[0,1.880,-.012],.024,.018,.006));
  if(HT==='tricorn')hat.push(E([0,1.812,-.012],[.090,.072,.110],.01));
  if(HT==='hood')hat.push(E([0,1.745,-.020],[.104,.128,.126],.03),C([0,1.66,-.040],[0,1.610,-.050],.098,.108,.04));
  const field=(X,y,z)=>{const x=Math.abs(X);let d=1e3;
    if(P.length){for(const p of P)d=d>900?pd(p,x,y,z):smin(d,pd(p,x,y,z),p.k);
      const st={flat:.001,short:.001,topknot:.001,undercut:.0014,spikes:.0008,braids:.0012,afro:.0042,curls:.0060}[s]??.0022;
      d+=st*(Math.sin(X*210+Math.sin(y*38)*1.3)+Math.sin(z*190+X*70+Math.sin(y*30+1)*1.4))*(s==='dreads'?.3:1);
      for(const c of cut){ // carve the face opening
        const wp=Math.min(1,x/.022),q=smax(smax(y-c[0]+.0045*(1-wp*wp)+.0012*Math.sin(X*330+1.7*Math.sin(X*120)),Math.abs(x)-c[1],.030),c[2]-z,.004);d=smax(d,-q,.012)}
      if(s==='ring')d=Math.max(d,y-1.772);if(b.hatcut)d=smax(d,y-1.782,.006);
      if(s!=='mohawk'&&s!=='undercut'&&s!=='afro'&&s!=='curls'){const q2=Math.max(Math.abs(y-1.715)-.028,Math.abs(x-.085)-.03,Math.abs(z+.005)-.022);if(['short','flat','mullet','topknot','spikes','ring'].includes(s))d=smax(d,-q2,.008);
        if(['short','flat','topknot','spikes','ring'].includes(s))d=Math.max(d,1.665-y)}
      d=Math.max(d,-(z-(-.012))*0-1)}
    if(D.length){let e=1e3;for(const p of D)e=e>900?pd(p,x,y,z):smin(e,pd(p,x,y,z),p.k);e+=.002*(Math.sin(X*260+y*40)+Math.sin(X*140+z*200+y*60));
      e=smax(e,-pd(E([0,1.650,.108],[.021,.0085,.02],.01),x,y,z),.006);d=Math.min(d,e)}
    if(M.length){let e=1e3;for(const p of M)e=e>900?pd(p,x,y,z):smin(e,pd(p,x,y,z),p.k);d=Math.min(d,e+.0008*Math.sin(X*500+y*200))}
    return d};
  const hf=(x,y,z)=>{const X=Math.abs(x);let e=1e3;for(const p of hat)e=e>900?pd(p,X,y,z):smin(e,pd(p,X,y,z),p.k);
    if(b.hat==='cap'){const bill=smax(Math.abs(y-(1.797-(z-.08)*.30-x*x*4.2))-.0074,(Math.hypot(x/.078,(z-.085)/.108)-1)*.078,.006);e=Math.min(pd(hat[0],X,y,z),bill);e=Math.max(e,1.776-(z>.06?.01:0)-y)}
    if(b.hat==='rain')e=Math.max(e,1.768-y);if(HT==='witch')e=Math.max(e,1.782-y);if(HT==='jesterhat')e=Math.max(e,y<1.79&&x<.12?1.790-y:-1);if(HT==='propeller')e=Math.max(e,1.780-y);if(HT==='chef')e=Math.max(e,1.788-y);
    if(HT==='tricorn'){const a=Math.atan2(X,z+.012),r=Math.hypot(x,(z+.012)*.94),up=.100*sstep(.095,.185,r)*Math.pow(Math.abs(Math.cos(a*1.5)),.7);e=Math.max(e,1.780-y);e=Math.min(e,Math.max(Math.abs(y-(1.795+up))-.0058,r-.176-.020*(1-Math.abs(Math.cos(a*1.5))))*.72)}
    if(HT==='hood'){e=Math.abs(e+.004)-.0062;const o=(Math.hypot(x/.070,(y-1.712)/.106)-1)*.070;e=smax(e,z>-.02?-o:-1,.006);e=Math.max(e,1.600-y)}
    if(HT==='cowboy'){e=smin(e,1e2,.01);const br=Math.abs(y-(1.796+x*x*3.4-Math.max(0,z)*.10))-.0055,rr=(Math.hypot(x/.172,(z+.012)/.205)-1)*.17;e=Math.min(pd(hat[0],X,y,z),Math.max(br,rr));e=smax(e,-(Math.hypot(x,(y-1.925)*1.0)-.020),.02);e=Math.max(e,1.784-y)}
    if(HT==='beanie')e=Math.max(e,1.768-y);if(HT==='hardhat'||HT==='miner'||HT==='tophat')e=Math.max(e,1.780-y);
    if(HT==='crown'){const a=Math.atan2(X,z+.012);e=Math.max(e,1.788-y,y-(1.816+.034*Math.abs(Math.cos(a*4))));e=Math.max(e,-(Math.hypot(x/.079,(z+.012)/.098)-1)*.09)}
    if(HT==='helmet')e=Math.max(e,-(Math.max(y-1.755,.062-x)*-1<0&&z>.035&&y<1.785&&x<.074?-.02:1),z>.03?1.772-y:(x>.07&&z>-.05?1.688-y:1.705-y));
    if(HT==='bandana')e=Math.max(e,1.768-y+(z<-.09?-.05:0));return e};
  // things worn on the face
  const gr=[],GT=b.gear;
  if(GT==='shades'||GT==='round'||GT==='visor'){if(GT==='visor')gr.push(E([.026,1.7275,.098],[.046,.0135,.0095],.006));else gr.push(E([.0315,1.7265,.1005],GT==='round'?[.0185,.0175,.0055]:[.0245,.0150,.0060],.003));gr.push(C([0,1.733,.108],[.014,1.731,.104],.0032,.0032,.004),C([.054,1.731,.088],[.084,1.732,-.005],.0034,.0034,.004))}
  if(GT==='goggles')gr.push(E([.031,1.728,.098],[.0275,.0225,.0140],.004),C([0,1.731,.108],[.012,1.731,.105],.005,.005,.004),C([.055,1.729,.082],[.086,1.733,-.01],.0075,.0075,.004),C([.086,1.733,-.01],[0,1.738,-.112],.0075,.0075,.01));
  if(GT==='horn')gr.push(C([0,1.688,.105],[0,1.716,.165],.024,.017,.010),C([0,1.716,.165],[0,1.772,.200],.017,.003,.010));
  if(GT==='tusks')gr.push(C([.026,1.640,.098],[.040,1.644,.132],.0095,.0085,.006),C([.040,1.644,.132],[.046,1.688,.142],.0085,.0025,.006));
  if(GT==='filter')gr.push(C([0,1.660,.095],[0,1.645,.135],.027,.027,.006),C([0,1.645,.135],[0,1.640,.150],.031,.031,.004));
  if(GT==='phones')gr.push(E([.086,1.722,-.010],[.020,.034,.032],.010),C([0,1.862,-.012],[.052,1.846,-.012],.010,.010,.006),C([.052,1.846,-.012],[.088,1.790,-.012],.010,.010,.006),C([.088,1.790,-.012],[.092,1.740,-.012],.010,.012,.006));
  if(GT==='beak')gr.push(C([0,1.706,.092],[0,1.690,.175],.036,.020,.012),C([0,1.690,.175],[0,1.640,.262],.020,.0045,.012));
  if(GT==='snout')gr.push(E([0,1.672,.108],[.028,.021,.046],.012),E([0,1.683,.150],[.0125,.0095,.0095],.006));
  if(GT==='headset')gr.push(E([.086,1.722,-.006],[.011,.026,.024],.004),C([.084,1.735,-.006],[.062,1.862,-.006],.005,.005,.01),C([.062,1.862,-.006],[0,1.888,-.006],.005,.005,.01));
  const gf=(X,y,z)=>{const x=Math.abs(X);let e=1e3;for(const p of gr)e=e>900?pd(p,x,y,z):smin(e,pd(p,x,y,z),p.k);
    if(GT==='headset'){const m=pd(C([.088,1.712,.0],[.052,1.652,.092],.0032,.0032),X,y,z);e=Math.min(e,m,pd(E([.040,1.650,.104],[.011,.008,.009]),X,y,z))}
    if(GT==='patch'){e=Math.min(pd(E([.0315,1.7265,.0995],[.0215,.0185,.0060]),X,y,z),1e3);const st=Math.abs((y-1.742)-X*.42)-.0035,R=E([0,1.742,-.010],[.0790,.090,.1045]);e=Math.min(e,Math.max(st,Math.abs(pd(R,X,y,z))-.0032,y-1.80,1.69-y))}
    if(GT==='bandit'){e=Math.max(Math.abs(b.raw(X,y,z)-.004)-.0038,y-1.698-(z>.09?.004:0),1.585-y+Math.max(0,.05-z)*.3)}return e};
  const gear=GT&&GT!=='none'?gf:null;
  return{f:field,gear,hat:hat.length?hf:null,has:P.length+D.length+M.length>0,low,hatBox:{witch:[[-.24,1.76,-.27],[.24,2.12,.25]],hood:[[-.15,1.58,-.21],[.15,1.90,.15]],chef:[[-.17,1.76,-.17],[.17,2.03,.14]],mane:[[-.21,1.55,-.12],[.21,1.95,.05]],snakes:[[-.20,1.68,-.08],[.20,1.98,.08]],jesterhat:[[-.21,1.76,-.19],[.21,1.98,.12]],antlers:[[-.20,1.79,-.07],[.20,2.06,.06]],plunger:[[-.08,1.80,-.09],[.08,2.14,.07]],eyestalks:[[-.12,1.79,-.02],[.12,1.97,.09]],tentacles:[[-.19,1.56,-.22],[.19,1.89,.11]],spiderlegs:[[-.21,1.76,-.24],[.21,1.93,.25]]}[HT],gearBox:{beak:[[-.10,1.60,.02],[.10,1.79,.30]],horn:[[-.05,1.64,.05],[.05,1.80,.23]],tusks:[[-.08,1.60,.06],[.08,1.71,.17]],filter:[[-.05,1.59,.05],[.05,1.71,.17]],phones:[[-.13,1.66,-.08],[.13,1.89,.05]],snout:[[-.06,1.60,.04],[.06,1.72,.19]]}[GT]}}

/* ---------- surface nets ---------- */
function net(f,lo,hi,h){
  const nx=Math.ceil((hi[0]-lo[0])/h)+1,ny=Math.ceil((hi[1]-lo[1])/h)+1,nz=Math.ceil((hi[2]-lo[2])/h)+1,sy=nx,sz=nx*ny;
  const V=new Float32Array(nx*ny*nz).fill(1e9),id=new Int32Array(nx*ny*nz).fill(-1),pos=[],idx=[],BL=4,cells=[];
  for(let k=0;k<nz-1;k+=BL)for(let j=0;j<ny-1;j+=BL)for(let i=0;i<nx-1;i+=BL){
    const d=f(lo[0]+(i+2)*h,lo[1]+(j+2)*h,lo[2]+(k+2)*h);if(Math.abs(d)>h*BL*1.45)continue;
    for(let c=k;c<=Math.min(k+BL,nz-1);c++)for(let b=j;b<=Math.min(j+BL,ny-1);b++)for(let a=i;a<=Math.min(i+BL,nx-1);a++){const q=a+b*sy+c*sz;if(V[q]>1e8)V[q]=f(lo[0]+a*h,lo[1]+b*h,lo[2]+c*h)}
    cells.push(i,j,k)}
  const off=[0,1,sy,sy+1,sz,sz+1,sz+sy,sz+sy+1],ed=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let n=0;n<cells.length;n+=3)for(let k=cells[n+2];k<Math.min(cells[n+2]+BL,nz-1);k++)for(let j=cells[n+1];j<Math.min(cells[n+1]+BL,ny-1);j++)for(let i=cells[n];i<Math.min(cells[n]+BL,nx-1);i++){
    const q=i+j*sy+k*sz;let s=0,bad=0;for(let e=0;e<8;e++){const v=V[q+off[e]];if(v>1e8)bad=1;if(v<0)s|=1<<e}if(bad||s===0||s===255)continue;
    let x=0,y=0,z=0,c=0;for(const [a,b] of ed){const A=(s>>a)&1,Bq=(s>>b)&1;if(A===Bq)continue;const va=V[q+off[a]],vb=V[q+off[b]],t=va/(va-vb);
      x+=(a&1)+((b&1)-(a&1))*t;y+=((a>>1)&1)+(((b>>1)&1)-((a>>1)&1))*t;z+=((a>>2)&1)+(((b>>2)&1)-((a>>2)&1))*t;c++}
    id[q]=pos.length/3;pos.push(lo[0]+(i+x/c)*h,lo[1]+(j+y/c)*h,lo[2]+(k+z/c)*h)}
  const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?idx.push(a,b,c,a,c,d):idx.push(a,c,b,a,d,c)};
  for(let n=0;n<cells.length;n+=3)for(let k=cells[n+2];k<Math.min(cells[n+2]+BL,nz-1);k++)for(let j=cells[n+1];j<Math.min(cells[n+1]+BL,ny-1);j++)for(let i=cells[n];i<Math.min(cells[n]+BL,nx-1);i++){
    const q=i+j*sy+k*sz,v=V[q]<0;if(V[q]>1e8)continue;
    if(j&&k&&V[q+1]<1e8&&v!==(V[q+1]<0))quad(id[q-sy-sz],id[q-sz],id[q],id[q-sy],v);
    if(i&&k&&V[q+sy]<1e8&&v!==(V[q+sy]<0))quad(id[q-1-sz],id[q-1],id[q],id[q-sz],v);
    if(i&&j&&V[q+sz]<1e8&&v!==(V[q+sz]<0))quad(id[q-1-sy],id[q-sy],id[q],id[q-1],v)}
  return{pos:new Float32Array(pos),idx:new Uint32Array(idx)}}
function finish(m,f,h,ao=1){const p=m.pos,n=p.length/3,N=new Float32Array(p.length),A=new Float32Array(n),e=h*.35;
  for(let i=0;i<n;i++){let x=p[i*3],y=p[i*3+1],z=p[i*3+2],a,b,c,L;
    for(let q=0;q<2;q++){const d=f(x,y,z);a=f(x+e,y,z)-f(x-e,y,z);b=f(x,y+e,z)-f(x,y-e,z);c=f(x,y,z+e)-f(x,y,z-e);L=Math.hypot(a,b,c)||1;a/=L;b/=L;c/=L;const s=clamp(d,-h*.5,h*.5)*(q?1:.9);if(q===0){x-=a*s;y-=b*s;z-=c*s}}
    p[i*3]=x;p[i*3+1]=y;p[i*3+2]=z;N[i*3]=a;N[i*3+1]=b;N[i*3+2]=c;
    if(ao){let o=0;for(const t of [.008,.02,.045,.09]){o+=Math.max(0,t-f(x+a*t,y+b*t,z+c*t))/t}A[i]=clamp(1-o*.30,.12,1)}else A[i]=1}
  m.nor=N;m.ao=A;return m}
function weigh(m,J,only){const n=m.pos.length/3,p=m.pos,nb=BONES.length,W=new Float32Array(n*nb);
  const mir=v=>[-v[0],v[1],v[2]],seg=[];const add=(i,a,b,r)=>seg.push({i,a,b,r});
  add(0,[-.05,.96,0],[.05,.96,0],.10);add(0,[0,.94,0],[0,1.04,0],.11);add(1,[0,1.08,0],[0,1.21,0],.12);add(2,[0,1.28,-.01],[0,1.42,-.02],.15);add(3,[0,1.52,-.025],[0,1.60,-.02],.055);add(4,[0,1.68,.0],[0,1.80,0],.09);
  for(const s of[0,1]){const q=s?mir:v=>v,o=s?6:0,mid=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
    add(5+o,q([.07,1.475,-.02]),q(mid([.07,1.475,-.02],J.sh,.72)),.055);
    add(25+s,q(mid(J.sh,J.el,.05)),q(mid(J.sh,J.el,.34)),.06);add(6+o,q(mid(J.sh,J.el,.55)),q(mid(J.sh,J.el,.94)),.05);
    add(7+o,q(mid(J.el,J.wr,.07)),q(mid(J.el,J.wr,.92)),.036);add(8+o,q(mid(J.wr,J.kn,.12)),q(mid(J.wr,J.kn,.85)),.030);add(9+o,q(mid(J.kn,J.fi,.12)),q(mid(J.kn,J.fi,.85)),.012);add(10+o,q(mid(J.fi,J.tip,.15)),q(J.tip),.010);
    const k=s*3;add(27+s,q(mid(J.hip,J.knee,.10)),q(mid(J.hip,J.knee,.36)),.08);add(17+k,q(mid(J.hip,J.knee,.55)),q(mid(J.hip,J.knee,.95)),.06);add(18+k,q(mid(J.knee,J.ank,.05)),q(mid(J.knee,J.ank,.93)),.045);add(19+k,q([J.ank[0],.05,-.03]),q(J.toe),.035)}
  for(let i=0;i<n;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2];let sum=0;
    if(only==='hair'){const h=clamp((1.70-y)/.16,0,1),h2=clamp((1.58-y)/.12,0,1);W[i*nb+4]=1-h;W[i*nb+23]=h*(1-h2);W[i*nb+24]=h*h2;continue}
    for(const s of seg){if((x>.03&&s.a[0]<-.04&&s.i>4)||(x<-.03&&s.a[0]>.04&&s.i>4))continue;
      const bx=s.b[0]-s.a[0],by=s.b[1]-s.a[1],bz=s.b[2]-s.a[2],X=x-s.a[0],Y=y-s.a[1],Z=z-s.a[2];let h=clamp((X*bx+Y*by+Z*bz)/(bx*bx+by*by+bz*bz),0,1);
      const d=Math.hypot(X-bx*h,Y-by*h,Z-bz*h)/s.r,w=1/(d*d*d*d*d+.02);W[i*nb+s.i]=Math.max(W[i*nb+s.i],w)}
    if(y>1.60&&Math.abs(x)<.13){const t=sstep(1.605,1.66,y);for(let b=0;b<nb;b++)if(b!==3&&b!==4)W[i*nb+b]*=1-t;if(y>1.64){W[i*nb+4]+=40*t}}
    for(let b=0;b<nb;b++)sum+=W[i*nb+b];for(let b=0;b<nb;b++)W[i*nb+b]/=sum}
  if(only!=='hair'){ // relax weights across the surface so joints bend smoothly
    const I=m.idx;let A=W;for(let it=0;it<5;it++){const S=new Float32Array(A.length),c=new Float32Array(n);
      for(let t=0;t<I.length;t+=3)for(let e=0;e<3;e++){const a=I[t+e],b=I[t+(e+1)%3];c[a]++;for(let q=0,u=a*nb,v=b*nb;q<nb;q++)S[u+q]+=A[v+q]}
      for(let i=0;i<n;i++)if(c[i])for(let q=0;q<nb;q++){const u=i*nb+q;A[u]=A[u]*.45+S[u]/c[i]*.55}}}
  const si=new Uint8Array(n*4),sw=new Float32Array(n*4);
  for(let i=0;i<n;i++){let t=0;for(let k=0;k<4;k++){let bi=0,bv=-1;for(let q=0;q<nb;q++)if(W[i*nb+q]>bv){bv=W[i*nb+q];bi=q}si[i*4+k]=bi;sw[i*4+k]=Math.max(bv,0);t+=Math.max(bv,0);W[i*nb+bi]=-2}for(let k=0;k<4;k++)sw[i*4+k]/=t}
  m.si=si;m.sw=sw;return m}
function merge(ms){let n=0,q=0;for(const m of ms){n+=m.pos.length/3;q+=m.idx.length}
  const o={pos:new Float32Array(n*3),nor:new Float32Array(n*3),ao:new Float32Array(n),loose:new Float32Array(n),part:new Float32Array(n),si:new Uint8Array(n*4),sw:new Float32Array(n*4),idx:new Uint32Array(q)};let a=0,b=0;
  for(const m of ms){o.pos.set(m.pos,a*3);o.nor.set(m.nor,a*3);o.ao.set(m.ao,a);o.part.fill(m.part||0,a,a+m.ao.length);if(m.loose)o.loose.set(m.loose,a);if(m.si){o.si.set(m.si,a*4);o.sw.set(m.sw,a*4)}for(let i=0;i<m.idx.length;i++)o.idx[b+i]=m.idx[i]+a;a+=m.ao.length;b+=m.idx.length}return o}
/* ---------- the body itself: a real human mesh, blended between build shapes, dressed, and refined where cloth and muscle need it ---------- */
let HM=null;function human(){if(HM)return HM;const S=typeof HUMAN!=='undefined'?HUMAN:G.HUMAN;if(!S)return null;const raw=t=>{const b=atob(t),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a},i16=t=>new Int16Array(raw(t).buffer),bit=(a,i)=>a[i>>3]>>(i&7)&1,n=S.n,Q=new Uint16Array(raw(S.q).buffer),mid=raw(S.mid),eye=raw(S.eye),si=raw(S.si),sw=raw(S.sw);
  // both halves, sharing the middle
  const R=new Int32Array(n);let N=n;for(let i=0;i<n;i++)R[i]=bit(mid,i)&&!bit(eye,i)?i:N++;const F=[];for(let f=0;f<S.nq;f++){const a=Q[f*4],b=Q[f*4+1],c=Q[f*4+2],d=Q[f*4+3];F.push([a,b,c,d],[R[a],R[d],R[c],R[b]])}
  const fl=k=>k>=5&&k<=10?k+6:k>=17&&k<=19?k+3:k===25?26:k===27?28:k>=11&&k<=16?k-6:k>=20&&k<=22?k-3:k===26?25:k===28?27:k;
  const src=new Int32Array(N),sg=new Float32Array(N),SI=new Uint8Array(N*4),SW=new Float32Array(N*4),EY=new Uint8Array(N);for(let i=0;i<n;i++)for(const m of R[i]===i?[0]:[0,1]){const v=m?R[i]:i;src[v]=i;sg[v]=m?-1:1;EY[v]=bit(eye,i);for(let k=0;k<4;k++){SI[v*4+k]=m?fl(si[i*4+k]):si[i*4+k];SW[v*4+k]=sw[i*4+k]/(sw[i*4]+sw[i*4+1]+sw[i*4+2]+sw[i*4+3])}}
  // split faces on the trunk and limbs into four; the head, hands and feet are fine already
  const keep=new Uint8Array(N);for(let i=0;i<N;i++){let w=0;for(let k=0;k<4;k++){const b=SI[i*4+k];if(b===4||b>=8&&b<=10||b>=14&&b<=16||b===19||b===22)w+=SW[i*4+k]}keep[i]=w>.55||EY[i]?1:0}
  const E=new Map(),pa=[];let M=N;const key=(a,b)=>a<b?a*65536+b:b*65536+a,sp=F.map(f=>!f.some(v=>keep[v]));F.forEach((f,i)=>{if(sp[i])for(let k=0;k<4;k++){const q=key(f[k],f[(k+1)%4]);if(!E.has(q)){E.set(q,M++);pa.push([f[k],f[(k+1)%4]])}}});
  const T=[],tri=(a,b,c)=>T.push(a,b,c);F.forEach((f,i)=>{const e=[0,1,2,3].map(k=>E.get(key(f[k],f[(k+1)%4]))??-1);if(sp[i]){const c=M++;pa.push(f);for(let k=0;k<4;k++){const a=f[k],b=e[k],d=e[(k+3)%4];tri(a,b,c);tri(a,c,d)}}else{const p=[];for(let k=0;k<4;k++){p.push(f[k]);if(e[k]>=0)p.push(e[k])}if(p.length===4){tri(p[0],p[1],p[2]);tri(p[0],p[2],p[3])}else{let o=p.findIndex((v,k)=>v>=N);for(let k=1;k<p.length-1;k++)tri(p[o],p[(o+k)%p.length],p[(o+k+1)%p.length])}}});
  const sh={};for(const g of'mf')sh[g]={b:i16(S.g[g].b),d:S.g[g].d.map(i16)};
  return HM={n,N,M,T:new Uint32Array(T),pa,src,sg,SI,SW,EY,sh,sc:S.sc,ao:S.ao.map(raw),F}}
/* how much of each build shape: thin, heavy, ripped, strong, huge and strong, soft and heavy */
function buildMix(b){const f=b.fat,m=b.mus;let mu=clamp((m-.72)/(b.fem?.62:.56),-.4,1.25),wt=clamp((f-.16)*1.45+(m-1)*.55,-1,1.35);if(f>.45)mu*=1-.62*sstep(.45,.95,f);
  const U=clamp(mu,0,1.25),D=clamp(-mu,0,1),up=clamp(wt,0,1.35),dn=clamp(-wt,0,1),fl=wt>=0?1-up:1-dn;/* bilinear over muscle and weight */
  const o=[0,0,0,0,0,0];o[0]+=(1-U)*dn;o[1]+=(1-U)*up;o[2]+=U*dn;o[3]+=U*fl;o[4]+=U*up;const so=sstep(.42,.95,f)*(b.fem?.75:.70)*(1-U*.55);for(let i=0;i<6;i++)o[i]*=1-so;o[5]=so*(1+.25*clamp(f-.7,0,.4));return o}
function vnorm(p,T,n){const N=new Float32Array(n*3);for(let t=0;t<T.length;t+=3){const a=T[t]*3,b=T[t+1]*3,c=T[t+2]*3,x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2],X=y*w-z*v,Y=z*u-x*w,Z=x*v-y*u;for(const i of[a,b,c]){N[i]+=X;N[i+1]+=Y;N[i+2]+=Z}}for(let i=0;i<n*3;i+=3){const l=Math.hypot(N[i],N[i+1],N[i+2])||1;N[i]/=l;N[i+1]/=l;N[i+2]/=l}return N}
function humanBody(F,FW){const H=human();if(!H)return null;const b=F.b,J=F.J,J0=joints({fem:b.fem}),fe=b.fem?1:0,S=H.sh[fe?'f':'m'],mx=buildMix(b),n=H.N,M=H.M,p=new Float32Array(M*3),si=H.SI,sw=H.SW,k=1/H.sc;
  const dS=J.sh[0]-J0.sh[0],dH=J.hip[0]-J0.hip[0],aS=(b.arm-1)*.8,lS=(b.leg-1)*.8,nS=(b.neck-1)*.75,L=Math.hypot(J.wr[0]-J.sh[0],J.wr[1]-J.sh[1]);
  for(let i=0;i<n;i++){const s=H.src[i]*3;let x=S.b[s],y=S.b[s+1],z=S.b[s+2];for(let q=0;q<6;q++)if(mx[q]){const d=S.d[q];x+=d[s]*mx[q];y+=d[s+1]*mx[q];z+=d[s+2]*mx[q]}x*=k;y*=k;z*=k;
    let wa=0,wl=0,wc=0,wu=0,wt=0,wn=0,wk=0;for(let q=0;q<4;q++){const B=si[i*4+q],w=sw[i*4+q];if(B===5||B===11)wk+=w;else if(B===25||B===26||B===6||B===12||B===7||B===13){wa+=w;wu+=w}else if(B>=8&&B<=10||B>=14&&B<=16)wa+=w;else if(B>=17&&B<=22||B>=27)wl+=w;else if(B===2)wc+=w;else if(B<2)wt+=w;else if(B===3)wn+=w}
    x+=dS*(wa+wk*clamp(x/J0.sh[0],0,1))+x*(b.sh-1)*.75*wc;x+=dH*wl*clamp(x/.09,0,1)+x*(b.hip-1)*wt*.8;
    if(wu>0&&aS){const t=(x-J.sh[0])*AD[0]+(y-J.sh[1])*AD[1],cx=J.sh[0]+AD[0]*t,cy=J.sh[1]+AD[1]*t,g=1+aS*wu*(1-sstep(.38,.53,t));x=cx+(x-cx)*g;y=cy+(y-cy)*g;z=-.018+(z+.018)*g}
    if(wl>0&&lS&&y>.12){const u=y>J.knee[1]?(y-J.knee[1])/(J.hip[1]-J.knee[1]):(y-J.ank[1])/(J.knee[1]-J.ank[1]),A=y>J.knee[1]?J.knee:J.ank,Bq=y>J.knee[1]?J.hip:J.knee,cx=A[0]+(Bq[0]-A[0])*u,cz=A[2]+(Bq[2]-A[2])*u,g=1+lS*wl*sstep(.12,.24,y);x=Math.max(.001,cx+(x-cx)*g);z=cz+(z-cz)*g}
    if(wn>0&&nS){const g=1+nS*wn;x*=g;z=-.02+(z+.02)*g}
    p[i*3]=x*H.sg[i];p[i*3+1]=y;p[i*3+2]=z}
  // new points sit on the curve between their neighbours, not on the flat
  {const f=H.F,T=new Uint32Array(f.length*6);f.forEach((q,i)=>T.set([q[0],q[1],q[2],q[0],q[2],q[3]],i*6));const N=vnorm(p,T,n);H.pa.forEach((q,i)=>{const o=(n+i)*3,m=q.length;let x=0,y=0,z=0;for(const v of q){x+=p[v*3];y+=p[v*3+1];z+=p[v*3+2]}x/=m;y/=m;z/=m;let X=0,Y=0,Z=0;for(const v of q){const a=v*3,d=(x-p[a])*N[a]+(y-p[a+1])*N[a+1]+(z-p[a+2])*N[a+2];X-=d*N[a];Y-=d*N[a+1];Z-=d*N[a+2]}p[o]=x+X/m*.72;p[o+1]=y+Y/m*.72;p[o+2]=z+Z/m*.72})}
  const I=H.T,SIx=new Uint8Array(M*4),SWx=new Float32Array(M*4),ao=new Float32Array(M),lo=new Float32Array(M),fx=new Float32Array(M*3),part=new Float32Array(M),rest=new Float32Array(M*3),A0=H.ao[fe];SIx.set(si);SWx.set(sw);for(let i=0;i<n;i++)ao[i]=A0[H.src[i]]/255;
  const ac=new Float32Array(29);H.pa.forEach((q,i)=>{const v=n+i;ac.fill(0);let a=0;for(const u of q){a+=ao[u];for(let c=0;c<4;c++)ac[si[u*4+c]]+=sw[u*4+c]}ao[v]=a/q.length;let t=0;for(let c=0;c<4;c++){let B=0,w=-1;for(let z=0;z<29;z++)if(ac[z]>w){w=ac[z];B=z}SIx[v*4+c]=B;SWx[v*4+c]=w;t+=w;ac[B]=-1}for(let c=0;c<4;c++)SWx[v*4+c]=Math.max(0,SWx[v*4+c])/t});
  // which muscle a point belongs to, how much it swells, and how much it wobbles
  const g1=(v,c,r)=>{const q=(v-c)/r;return Math.exp(-q*q)},lean=1-sstep(.35,.8,b.fat),pw=.55+.45*b.mus;
  for(let i=0;i<M;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2],ax=Math.abs(x),R=x<0?1:0;let c=0,w=0;const put=(k,v)=>{if(v>w){c=k;w=v}},t=(ax-J.sh[0])*AD[0]+(y-J.sh[1])*AD[1],off=(ax-J.sh[0])*-AD[1]+(y-J.sh[1])*AD[0],arm=t>0&&Math.abs(off)<.11&&ax>.2;
    if(arm){put(1+R,g1(t,.165,.062)*sstep(-.035,.02,z)*pw);put(3+R,g1(t,.135,.075)*sstep(.01,-.045,z)*.8*pw);put(1+R,g1(t,.335,.045)*.35*pw)}
    else if(y<.90&&y>.52&&ax<.30){put(5+R,g1(y,.70,.095)*sstep(-.01,.05,z)*pw)}else if(y<=.52&&y>.2&&ax<.30)put(7+R,g1(y,.385,.065)*sstep(.005,-.045,z)*pw);
    else if(y>1.26&&y<1.47&&ax<.2&&z>.03)put(9,g1(y,1.365,.05)*g1(ax,.10,.06)*pw*(fe?.2:1));
    fx[i*3]=c;fx[i*3+1]=w;
    let q=0;if(!arm){q=.95*b.fat*g1(y,1.07,.12)*sstep(.02,.12,z);q=Math.max(q,(fe?.42:.16+.55*b.fat)*g1(y,1.345,.055)*g1(ax,.095,.06)*sstep(.05,.10,z));q=Math.max(q,(.16+.45*b.fat)*g1(y,.90,.075)*sstep(-.05,-.11,z)*g1(ax,.08,.07));q=Math.max(q,.45*b.fat*g1(y,.76,.09)*(ax<.28?1:0))}
    fx[i*3+2]=q}
  // clothes: push the surface out by the thickness of whatever is worn there
  let N=vnorm(p,I,M);const bare=!b.garments.some(g=>g.on==='leg'&&g.a<0),TN=neutHead(fe),e=.004;
  for(let i=0;i<M;i++){const a=i*3;let x=p[a],y=p[a+1],z=p[a+2];const eye=i<n&&H.EY[i];
    if(y<1.56&&!eye){const o=F.gar(x,y,z);if(o){x+=N[a]*o;y+=N[a+1]*o;z+=N[a+2]*o}lo[i]=F.loose(x,y,z)}
    if(!bare&&y<.19){let X=x,Y=y,Z=z;for(let q=0;q<5;q++){const d=F.f(X,Y,Z),g=[F.f(X+e,Y,Z)-F.f(X-e,Y,Z),F.f(X,Y+e,Z)-F.f(X,Y-e,Z),F.f(X,Y,Z+e)-F.f(X,Y,Z-e)],l=Math.hypot(...g)||1;X-=g[0]/l*d;Y-=g[1]/l*d;Z-=g[2]/l*d}const w=1-sstep(.105,.185,y);x+=(X-x)*w;y+=(Y-y)*w;z+=(Z-z)*w;ao[i]=ao[i]+(Math.max(.8,ao[i])-ao[i])*w}
    p[a]=x;p[a+1]=y;p[a+2]=z;const r=y>1.5?TN([x,y,z]):[x,y,z];rest[a]=r[0];rest[a+1]=r[1];rest[a+2]=r[2];part[i]=eye?1:clamp(.5+(r[1]-(1.556+.10*Math.max(0,-r[2]-.02)))/.05,0,1);if(y>1.5){const o=FW(r);p[a]=o[0];p[a+1]=o[1];p[a+2]=o[2]}}
  N=vnorm(p,I,M);return{pos:p,nor:N,ao,loose:lo,part,rest,fx,si:SIx,sw:SWx,idx:I.slice()}}
function girth(m){const p=m.pos;let X=0,Z=0;for(let i=0;i<p.length;i+=3)if(p[i+1]>.80&&p[i+1]<1.02&&Math.abs(p[i])<.30){X=Math.max(X,Math.abs(p[i]));Z=Math.max(Z,Math.abs(p[i+2]+.012))}return[X,Z]}
/* distance to the finished body, for hanging coats and kilts on it */
function meshField(m,F){const h=.035,p=m.pos,N=m.nor,n=p.length/3,g=new Map(),K=(a,b,c)=>(a+64)*16384+(b+8)*128+(c+64),q=v=>Math.floor(v/h);for(let i=0;i<n;i++){if(p[i*3+1]>1.60)continue;const k=K(q(p[i*3]),q(p[i*3+1]),q(p[i*3+2]));let a=g.get(k);if(!a)g.set(k,a=[]);a.push(i)}
  const near=(x,y,z)=>{const a=q(x),b=q(y),c=q(z);let W=0;const w=new Map();for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let k=-1;k<2;k++){const L=g.get(K(a+i,b+j,c+k));if(L)for(const v of L){const o=v*3,X=x-p[o],Y=y-p[o+1],Z=z-p[o+2],d2=X*X+Y*Y+Z*Z,e=1/(d2*d2+1e-8);W+=e;for(let n=0;n<4;n++){const s=m.sw[v*4+n];if(s>0)w.set(m.si[v*4+n],(w.get(m.si[v*4+n])||0)+s*e)}}}return W?[...w].sort((a,b)=>b[1]-a[1]).slice(0,4):null};
  // the points around each cell are gathered once and reused
  const G=new Map(),E0=[],P=new Float32Array(n*6);for(let v=0;v<n;v++)for(let k=0;k<3;k++){P[v*6+k]=p[v*3+k];P[v*6+3+k]=N[v*3+k]}
  let lk=NaN,L=E0;const fn=(x,y,z)=>{const a=q(x),b=q(y),c=q(z),k0=K(a,b,c);if(k0!==lk){lk=k0;L=G.get(k0);if(!L){const o=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let k=-1;k<2;k++){const A=g.get(K(a+i,b+j,c+k));if(A)for(const v of A)if(!(v&1))for(let e=0;e<6;e++)o.push(P[v*6+e])}G.set(k0,L=o.length?new Float32Array(o):E0)}}
    let W=0,D=0,near=1e9;for(let o=0;o<L.length;o+=6){const X=x-L[o],Y=y-L[o+1],Z=z-L[o+2],d2=X*X+Y*Y+Z*Z;if(d2<near)near=d2;const w=1/(d2*d2+2e-9);W+=w;D+=w*(X*L[o+3]+Y*L[o+4]+Z*L[o+5])}
    if(!W)return F.raw(x,y,z)>0?.06:-.06;const d=D/W,r=Math.sqrt(near);return d>0?Math.max(d,r*.55):d};fn.near=near;return fn}
function sculptBody(b,q=1){
  const F=bodyField(b),J=F.J,W=J.wr,hb=.0125*q,hd=.0056*q,hh=.0068*q,wx=(J.wr[0]+J.kn[0])/2-.035;
const FW=faceWarp(F.b),J_=J,body=humanBody(F,FW),out={body,J,hair:null,hat:null};
  F.b.raw=F.raw;const H=hairField(F.b);if(H.has){const m=net(H.f,[-.19,H.low-.06,-.23],[.19,1.97,.19],.0066*q);if(m.idx.length){finish(m,H.f,.0066*q,1);weigh(m,J,'hair');m.part=0;out.hair=merge([m])}}
  if(H.hat){const m=net(H.hat,H.hatBox?H.hatBox[0]:[-.215,1.675,-.25],H.hatBox?H.hatBox[1]:[.215,2.0,.23],.006*q);finish(m,H.hat,.006,0);weigh(m,J,'hair');for(let i=0;i<m.si.length;i+=4){m.si[i]=4;m.sw[i]=1;m.sw[i+1]=m.sw[i+2]=m.sw[i+3]=0}out.hat=merge([m])}
  if(H.gear){const m=net(H.gear,H.gearBox?H.gearBox[0]:[-.115,1.56,-.135],H.gearBox?H.gearBox[1]:[.115,1.91,.135],.0046*q);if(m.idx.length){finish(m,H.gear,.0046,0);weigh(m,J,'hair');for(let i=0;i<m.si.length;i+=4){m.si[i]=4;m.sw[i]=1;m.sw[i+1]=m.sw[i+2]=m.sw[i+3]=0}out.gear=merge([m])}}
  const FM=b.over||b.skirt?Object.assign({},F,{f:meshField(body,F),ex:girth(body)}):F;if(b.over&&LAYERS[b.over]){const m=layerMesh(FM,b.over,q);if(m)out.over=merge([m])}if(b.skirt&&LAYERS[b.skirt]){const L=LAYERS[b.skirt],m=layerMesh(FM,b.skirt,q);if(m)out.skirt=merge([m]);
    // legs hidden by the skirt are slimmed a little so they never poke through it
    const p=body.pos,A=J.hip,K=J.knee;for(let i=0;i<p.length;i+=3){const y=p[i+1];if(y>.97||y<L.hem+.02||Math.abs(p[i])>A[0]+.16)continue;const u=clamp((A[1]-y)/(A[1]-K[1]),0,1),k=.24*sstep(L.hem+.02,L.hem+.12,y)*(1-sstep(.90,.97,y)),cx=(A[0]+(K[0]-A[0])*u)*(p[i]<0?-1:1),cz=A[2]+(K[2]-A[2])*u;p[i]-=(p[i]-cx)*k;p[i+2]-=(p[i+2]-cz)*k}}
  for(const k of['hair','hat','gear'])if(out[k])warpMesh(out[k],FW,k!=='gear');
  return out}

/* ---------- cars: x across, y up, z forward ---------- */
function sculptCar(kind){
  const box=(x,y,z,c,r,q)=>{x=Math.abs(x-c[0])-r[0]+q;y=Math.abs(y-c[1])-r[1]+q;z=Math.abs(z-c[2])-r[2]+q;const X=Math.max(x,0),Y=Math.max(y,0),Z=Math.max(z,0);return Math.hypot(X,Y,Z)+Math.min(Math.max(x,y,z),0)-q};
  let S;
  if(kind==='sedan')S={L:2.28,W:.90,hood:.93,cab:[-.28,1.18],top:1.40,sill:.24,fw:1.36,rw:-1.32,wr:.34};
  else if(kind==='pickup')S={L:2.55,W:.97,hood:1.12,cab:[.12,.82],top:1.80,sill:.36,fw:1.55,rw:-1.50,wr:.40,bed:1};
  else S={L:2.45,W:.98,hood:1.10,cab:[-.55,1.75],top:2.05,sill:.32,fw:1.60,rw:-1.45,wr:.37};
  const f=(X,y,z)=>{const x=Math.abs(X);
    let hoodDrop=z>.6?(z-.6)*.07:0;
    let d=box(x,y,z,[0,(S.sill+S.hood)/2,0],[S.W-.03*sstep(.7,1.1,y)-(Math.abs(z)>1.6?(Math.abs(z)-1.6)*.10:0),(S.hood-S.sill)/2-hoodDrop*.5,S.L],.11);
    const t=clamp((y-S.hood)/(S.top-S.hood),0,1.2),zc=S.cab[0]-(kind==='van'?0:0),hl=S.cab[1]+(1-t)*(kind==='van'?.18:.42)-.12;
    const cab=box(x,y,z-zc,[0,(S.hood+S.top)/2-.08,0],[S.W-.07-.15*t,(S.top-S.hood)/2+.08,hl],.10);
    d=smin(d,cab,.05);
    d=smin(d,box(x,y,z,[0,S.hood-.20,0],[S.W+.018,.028,S.L-.18],.02),.05);         // body crease
    if(S.bed)d=smax(d,-box(x,y,z,[0,S.hood+.14,-1.62],[S.W-.11,.52,.80],.03),.02);
    for(const wz of[S.fw,S.rw]){const r=Math.hypot(y-S.wr,z-wz);d=smin(d,Math.max(r-S.wr-.11,Math.abs(x-S.W+.01)-.035),.03);d=smax(d,-Math.max(r-S.wr-.055,.52-x),.02)}
    d=smin(d,box(x,y,z,[0,S.sill+.16,S.L-.02],[S.W-.04,.085,.09],.04),.015);d=smin(d,box(x,y,z,[0,S.sill+.16,-S.L+.02],[S.W-.04,.085,.09],.04),.015);
    d=smin(d,box(x,y,z-(zc+hl*.80),[S.W+.06,S.hood+.10,0],[.085,.06,.045],.03),.01);
    return d};
  const h=.036,m=net(f,[-S.W-.25,.1,-S.L-.2],[S.W+.25,S.top+.15,S.L+.2],h);finish(m,f,h,1);
  return{body:merge([m]),S,kind}}

/* only the coat, so the brawler can walk out first and put it on a moment later */
function sculptOver(b,q=1){const F=bodyField(b);if(!b.over||!LAYERS[b.over])return{over:null};const body=humanBody(F,faceWarp(F.b)),m=layerMesh(Object.assign({},F,{f:meshField(body,F),ex:girth(body)}),b.over,q);return{over:m?merge([m]):null}}
const API={LAYERS,sculptBody,sculptOver,sculptCar,joints,BONES,AD,DEF};
if(typeof window==='undefined'&&typeof self!=='undefined'&&typeof postMessage==='function'){
  self.onmessage=e=>{const{id,op,arg,q}=e.data;let r;if(op==='hello'){postMessage({id:-1});return}try{r=op==='toy'?G.PlushSculpt.sculpt(arg,q):op==='car'?sculptCar(arg):op==='over'?sculptOver(arg,q):sculptBody(arg,q)}catch(err){postMessage({id,err:String(err.stack||err)});return}
    const tr=[],eat=o=>{for(const a of Object.values(o||{}))if(a&&a.buffer)tr.push(a.buffer)};for(const k of['body','hair','hat','gear','over','skirt','trim','badge'])eat(r[k]);for(const o of Object.values(r.eyes||{}))eat(o);postMessage({id,r},tr)}}
G.Sculpt=API;if(typeof module!=='undefined')module.exports=API;
})(typeof self!=='undefined'?self:globalThis);
