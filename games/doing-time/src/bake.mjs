// Sculpts the people as smooth distance fields and saves them as meshes with bone weights.
import fs from 'fs';
const V=(x,y,z)=>[x,y,z],len=Math.hypot,cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t;
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25},smax=(a,b,k)=>-smin(-a,-b,k);
const ell=(p,c,r)=>{const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2],k0=len(x,y,z),k1=len(x/r[0],y/r[1],z/r[2]);return k1<1e-9?-Math.min(...r):k0*(k0-1)/k1};
const cap=(p,a,b,ra,rb=ra)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[p[0]-a[0],p[1]-a[1],p[2]-a[2]],t=cl((w[0]*u[0]+w[1]*u[1]+w[2]*u[2])/(u[0]**2+u[1]**2+u[2]**2),0,1);return len(w[0]-u[0]*t,w[1]-u[1]*t,w[2]-u[2]*t)-mix(ra,rb,t)};
const sph=(p,c,r)=>len(p[0]-c[0],p[1]-c[1],p[2]-c[2])-r;
const rbox=(p,c,h,r)=>{const q=[Math.abs(p[0]-c[0])-h[0]+r,Math.abs(p[1]-c[1])-h[1]+r,Math.abs(p[2]-c[2])-h[2]+r];return len(Math.max(q[0],0),Math.max(q[1],0),Math.max(q[2],0))+Math.min(Math.max(...q),0)-r};
const lut=(t,x)=>{if(x<=t[0][0])return t[0].slice(1);for(let i=1;i<t.length;i++)if(x<=t[i][0]){let k=(x-t[i-1][0])/(t[i][0]-t[i-1][0]);k=k*k*(3-2*k);return t[i].slice(1).map((v,j)=>mix(t[i-1][j+1],v,k))}return t[t.length-1].slice(1)};
// ---- the skeleton, in the pose the mesh is sculpted in (must match people3.js)
export const SK={hip:21.8,hz:2.35,th:10.4,sh:10.3,tor:.8,shY:10.6,shZ:5.35,arm:7.5,fore:6.7,nk:12.6,hd:4.35,hs:.735,sp:.5};
const HY=SK.hip,TY=HY+SK.tor,SY=TY+SK.shY,cs=Math.cos(SK.sp),sn=Math.sin(SK.sp);
const armP=d=>[0,SY-d*cs,SK.shZ+d*sn];            // a point down the right arm (z>0)
const knee=HY-.5-SK.th,ank=knee-SK.sh,HD=[.75,TY+SK.nk+SK.hd,0];
const F=f=>p=>f([p[0],p[1],Math.abs(p[2])]);       // everything is sculpted once and mirrored
// ---- torso profile: height, half width, half depth, how far forward
const TOR=[[-3.2,4.75,3.55,-.1],[-2.2,4.7,3.5,-.1],[0,4.5,3.35,0],[2.6,4.2,3.1,.1],[5.4,4.75,3.35,.2],[8,5.35,3.5,.15],[10.2,5.3,3.15,-.1],[11.6,3.9,2.6,-.2],[12.6,2.3,2.1,-.1],[14,1.9,1.9,.1]];
const torso=p=>{const h=p[1]-TY,[w,d,o]=lut(TOR,h),x=(p[0]-o)/d,z=p[2]/w,k=Math.pow(Math.abs(x)**2.35+Math.abs(z)**2.35,1/2.35);let e=(k-1)*Math.min(w,d)*.98;return smax(Math.max(e,-3.4-h),h-12.1,.5)};
const shirt=F(p=>{let d=torso(p);const s=armP(0),c=armP(5.3);let a=cap(p,[s[0],s[1]-.2,s[2]-.2],c,2.35,2.45);const u=(p[1]-SY)*-cs+(p[2]-SK.shZ)*sn;a=smax(a,u-5.5,.35);d=smin(d,a,2.6);
 d=smin(d,ell(p,[1.55,TY+8,2.2],[2.1,1.7,2.2]),1.4);d=smin(d,ell(p,[-1.6,TY+8.7,2.6],[1.8,2.4,2]),1.3);d=smin(d,cap(p,[-.2,TY+12.2,1],[-.1,SY+.5,4.2],1.55,1.7),1.6);
 const nk=cap(p,[.25,TY+12.1,0],[.5,TY+16,0],2.15);d=smax(d,-nk,.35);return smax(d,TY-3.1-p[1],.3)});
const pants=F(p=>{const hj=[0,HY-.6,SK.hz],kn=[.1,knee,SK.hz+.1],an=[-.1,ank+.9,SK.hz+.1];let d=ell(p,[-.25,HY-.3,0],[3.35,3.4,4.35]);d=smin(d,ell(p,[-1.5,HY-1.6,1.9],[2.4,2.7,2.3]),1.2);let l=cap(p,hj,kn,2.75,2.15);l=smin(l,cap(p,kn,an,2.15,2.0),1);l=smin(l,ell(p,[-.7,knee-3,SK.hz+.1],[1.95,3.2,1.9]),1.2);d=smin(d,l,1.5);return smax(d,ank+.35-p[1],.35)});
const arm=F(p=>{const e=armP(SK.arm);let d=cap(p,armP(1),e,1.75,1.4);d=smin(d,ell(p,[.55,armP(4)[1],armP(4)[2]],[1.35,2.6,1.35]),.9);d=smin(d,cap(p,e,armP(SK.arm+SK.fore),1.42,.92),.7);const m=armP(SK.arm+2.1);d=smin(d,ell(p,[.15,m[1],m[2]],[1.35,2.5,1.5]),.8);return d});
const neck=p=>{let d=cap(p,[-.45,TY+10.4,0],[.35,HD[1]-1.2,0],1.55,1.7);d=smin(d,cap([p[0],p[1],Math.abs(p[2])],[.75,TY+12.1,.5],[-.2,HD[1]-1.6,1.5],.42,.6),.7);return d};
const collar=p=>{const nk=[p[0]+.05,p[1]-(TY+12.35)+p[0]*.28,p[2]],q=len(nk[0],nk[2]);return len(q-2.12,nk[1]*.8)-.3};
// ---- hand: palm, four fingers a little curled, thumb. Local frame: y down the arm, x forward, z out
const hw=SK.arm+SK.fore,toArm=p=>{const y=p[1]-SY,z=Math.abs(p[2])-SK.shZ;return[p[0],-(y*cs-z*sn)-hw,y*sn+z*cs]};
const hand=pp=>{const p=toArm(pp);let d=rbox(p,[.1,1.35,-.05],[.92,1.15,.42],.4);d=smin(d,cap(p,[0,-.9,0],[0,.6,0],.82,.75),.5);for(let i=0;i<4;i++){const x=-.72+i*.5,L=[1.15,1.5,1.62,1.45][i],a=[x,2.35,-.05],b=[x*1.05,2.35+L*.55,-.22],c=[x*1.02,2.3+L,-.66];d=smin(d,Math.min(cap(p,a,b,.27,.25),cap(p,b,c,.25,.21)),.16)}d=smin(d,cap(p,[.75,.55,-.1],[1.35,1.6,-.45],.36,.3),.35);d=smin(d,cap(p,[1.35,1.6,-.45],[1.45,2.45,-.75],.3,.23),.15);return d};
const shoe=F(p=>{const q=[p[0]-.5,p[1]-ank,p[2]-SK.hz-.1];let d=ell(q,[.9,.15,.08],[3.1,1.35,1.35]);d=smin(d,ell(q,[-1.1,.85,0],[1.45,1.7,1.2]),.8);d=smin(d,ell(q,[2.5,-.15,.12],[1.55,.95,1.3]),.6);const s=rbox(q,[.85,-.95,.08],[3.35,.42,1.42],.4);return Math.min(smax(d,-.75-q[1],.2),s)});
// ---- the head, sculpted large and scaled down: x forward, y up
const skull=q=>{let d=ell(q,[-.75,1.05,0],[4.75,4.35,3.75]);d=smin(d,ell(q,[1,-1.5,0],[3.15,4,2.95]),1.5);d=smin(d,ell(q,[1.35,-3.9,0],[2.5,1.55,2.05]),1.4);return d};
const face=q=>{const a=[q[0],q[1],Math.abs(q[2])];let d=skull(q);d=smin(d,ell(a,[2.45,-.95,1.95],[1.35,1.05,1.05]),1.1);d=smin(d,cap(a,[3.72,1.5,.2],[3.1,1.5,2.35],.62,.5),.9);d=smax(d,-ell(a,[4.35,.42,1.5],[1.05,.78,1.02]),.55);
 d=smin(d,cap(q,[3.7,1,0],[4.75,-.75,0],.36,.58),.55);d=smin(d,sph(a,[4.35,-.95,.48],.42),.32);d=smax(d,-sph(a,[4.75,-1.42,.3],.17),.12);
 d=smin(d,ell(q,[2.95,-2.55,0],[1.35,1.05,1.5]),.9);const up=cap(a,[4.02,-2.33,.12],[3.55,-2.5,1.12],.25,.12),lo=cap(a,[3.98,-2.86,0],[3.5,-2.62,1.05],.3,.12);d=smin(d,Math.min(up,lo),.22);d=smax(d,-cap(a,[4.35,-2.58,0],[3.75,-2.58,1.05],.09,.05),.1);
 d=smin(d,sph(q,[3.2,-4.2,0],.95),.9);d=smax(d,-ell(q,[3.95,-3.45,0],[.55,.35,1]),.4);
 // eyelids
 const e=[a[0]-3.02,a[1]-.42,a[2]-1.52],r=len(...e),up2=.30-.17*(e[2]+.08)**2-.04*e[2],lo2=-.33+.13*e[2]*e[2];d=smin(d,smax(smax(Math.abs(r-1.1)-.11,Math.min(up2-e[1],e[1]-lo2),.06),-.1-e[0],.05),.14);
 // ears
 const ear=[a[0]+.55,a[1]+.05,a[2]-3.72];let er=ell(ear,[0,0,.1],[.95,1.45,.42]);er=smax(er,-ell(ear,[.12,.12,.42],[.55,.95,.35]),.2);er=smin(er,ell(ear,[.1,-1.05,.05],[.45,.5,.3]),.2);return smin(d,er,.35)};
const eye=q=>sph([q[0],q[1],Math.abs(q[2])],[3.02,.42,1.52],1.0);
const toHead=p=>[(p[0]-HD[0])/SK.hs,(p[1]-HD[1])/SK.hs,p[2]/SK.hs];
// ---- hair, in head space
const line=x=>lut([[-6,-2.9],[-3.6,-2.5],[-2.2,-.9],[-1.5,1.1],[.1,1.5],[.55,-.5],[1.0,-.6],[1.5,1.7],[2.4,3.0],[3.2,3.25],[5,3.35]],x)[0],hl=q=>line(q[0])+.42*cl((Math.abs(q[2])-1.3)/1.4,0,1)*cl((q[0]-1.4)/1,0,1);
const shell=(q,t,lift=0)=>smax(skull(q)-t,hl(q)+lift-q[1],.3),nz=(p,f)=>Math.sin(p[0]*f+1.3*Math.sin(p[2]*f*.7))*Math.sin(p[1]*f*1.1+p[2]*f*.6)*Math.sin(p[2]*f+p[0]*f*.4);
const HAIR={short:q=>{const u=cl((q[1]-1.6)/2.6,0,1);return shell(q,.12+.62*u*u*(3-2*u)+(.05+.16*u)*nz(q,2.1)+.12*u*Math.sin(q[2]*2.3+q[0]*.8))},buzz:q=>shell(q,.14),
 curly:q=>{let d=shell(q,.9+.25*cl((q[1]-1)/3,0,1));return d-.34*Math.abs(nz(q,1.9))-.15},
 long:q=>{let d=shell(q,.42+.1*nz(q,2.2)+.1*Math.sin(q[2]*3.1));const b=smax(ell(q,[-2.6,-3,0],[2.5,5.6,4.3]),-skull(q)+.1,.3);return smax(smin(d,b,1),q[0]-1.2-Math.max(0,q[1])*3,.5)},
 mohawk:q=>{const u=cl((q[0]+5.5)/2.5,0,1)*cl((4.6-q[0])/2.4,0,1),a=Math.atan2(q[1]-.6,q[0]+.6);return smax(smax(Math.abs(q[2])-.42-.12*nz(q,2.4),skull(q)-(.5+1.55*u+.22*Math.sin(a*17)),.3),smax(line(q[0])+.1-q[1],-skull(q)-.5,.2),.25)},
 bun:q=>Math.min(shell(q,.26+.05*nz(q,2.4)),smin(sph(q,[-4.9,2.6,0],1.75)-.12*nz(q,2.6),cap(q,[-3.8,2,0],[-4.9,2.6,0],.8),.4)),
 locs:q=>{let d=shell(q,.45+.18*Math.abs(nz(q,2)));for(let i=-4;i<=4;i++){const a=Math.PI+i*.33,x=Math.cos(a)*3.9-.5,z=Math.sin(a)*3.9;d=smin(d,cap(q,[x*.8,2,z*.85],[x*1.12,-4.6+Math.abs(i)*.25,z*1.08],.62,.42),.2)}return d},
 braids:q=>{const rows=Math.abs(((q[2]+7.2)%1.2)-.6),r=.42*Math.sqrt(Math.max(0,1-(rows/.6)**2));let d=shell(q,.12+r+.08*Math.sin((q[0]*Math.cos(.4)+q[1])*5));for(let i=-2;i<=2;i++)d=smin(d,cap(q,[-3.6,-1.2,i*1.2],[-4.1,-4.2,i*1.15],.42,.26),.15);return d},
 beard:q=>{const a=[q[0],q[1],Math.abs(q[2])],s=face(q),top=lut([[-1.4,1.2],[.8,.4],[1.6,-1.1],[3,-1.75],[6,-1.75]],q[0])[0];let d=smax(s-.38-.08*nz(q,3),q[1]-top,.3);d=smax(d,.35-q[0]-.5*cl(-q[1]-2.5,0,1.5),.35);d=smax(d,-cap(a,[4.4,-2.58,0],[3.8,-2.58,.95],.52,.3),.15);return smax(d,-ell(a,[4.4,-.7,.0],[1.2,.75,1.1]),.2)},
 beanie:q=>{let d=smax(skull(q)-.62-.05*Math.sin(Math.atan2(q[2],q[0]+.7)*34),2.2-.22*(q[0]+1)-q[1],.3);const y=q[1]-(2.1-.22*(q[0]+1));d=smin(d,smax(skull(q)-1.02-.06*Math.sin(Math.atan2(q[2],q[0]+.7)*34),Math.abs(y)-.95,.4),.12);return d},
 cap:q=>{let d=smax(skull(q)-.55,2-.1*q[0]-q[1],.2);const b=[q[0]-4.4,q[1]-1.95-.08*q[2]*q[2]*-.5,q[2]],br=smax(Math.max(len(b[0]*.95,b[2]*1.02)-3.4,Math.abs(b[1]+.02*b[2]*b[2]*2)-.16),-1-b[0],.2);return Math.min(d,br,sph(q,[-.7,6,0],.35))},
 cocap:q=>{const x=q[0]+.6;let d=smax(len(x/1.03,q[2])-4.75,Math.abs(q[1]-2.7)-.75,.2);const top=ell(q,[-.4,4.15,0],[6.1,1.35,5.5]);d=smin(d,top,.5);d=smax(d,-(skull(q)+.05),.05);const b=[q[0]-4.1,q[1]-1.95+.28*(q[0]-4.1),q[2]];return Math.min(d,smax(smax(len(b[0],b[2]*.95)-3.1,Math.abs(b[1])-.16,.1),-.6-b[0],.1))}};
// ---- turn a distance field into a mesh (surface nets)
function nets(f,lo,hi,s){const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/s)+1),[X,Y,Z]=n,g=new Float32Array(X*Y*Z),I=(i,j,k)=>i+X*(j+Y*k);for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)g[I(i,j,k)]=f([lo[0]+i*s,lo[1]+j*s,lo[2]+k*s]);
 const id=new Int32Array(X*Y*Z).fill(-1),P=[],T=[];for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){let m=0;const c=[];for(let q=0;q<8;q++){const v=g[I(i+(q&1),j+(q>>1&1),k+(q>>2))];c.push(v);if(v<0)m|=1<<q}if(m===0||m===255)continue;let x=0,y=0,z=0,w=0;for(let a=0;a<8;a++)for(const b of[a|1,a|2,a|4]){if(b===a)continue;if((c[a]<0)===(c[b]<0))continue;const t=c[a]/(c[a]-c[b]),A=[a&1,a>>1&1,a>>2],B=[b&1,b>>1&1,b>>2];x+=mix(A[0],B[0],t);y+=mix(A[1],B[1],t);z+=mix(A[2],B[2],t);w++}id[I(i,j,k)]=P.length;P.push([lo[0]+(i+x/w)*s,lo[1]+(j+y/w)*s,lo[2]+(k+z/w)*s])}
 const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?T.push(a,b,c,a,c,d):T.push(a,c,b,a,d,c)};for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const a=g[I(i,j,k)]<0;if(a!==g[I(i+1,j,k)]<0)quad(id[I(i,j-1,k-1)],id[I(i,j,k-1)],id[I(i,j,k)],id[I(i,j-1,k)],a);if(a!==g[I(i,j+1,k)]<0)quad(id[I(i-1,j,k-1)],id[I(i-1,j,k)],id[I(i,j,k)],id[I(i,j,k-1)],a);if(a!==g[I(i,j,k+1)]<0)quad(id[I(i-1,j-1,k)],id[I(i,j-1,k)],id[I(i,j,k)],id[I(i-1,j,k)],a)}
 // settle every point onto the surface, then read the slope for its normal
 const e=.02,G=p=>{const q=[f([p[0]+e,p[1],p[2]])-f([p[0]-e,p[1],p[2]]),f([p[0],p[1]+e,p[2]])-f([p[0],p[1]-e,p[2]]),f([p[0],p[1],p[2]+e])-f([p[0],p[1],p[2]-e])],l=len(...q)||1;return q.map(v=>v/l)};const N=P.map(p=>{for(let r=0;r<2;r++){const d=cl(f(p),-s*.6,s*.6),q=G(p);p[0]-=q[0]*d*.8;p[1]-=q[1]*d*.8;p[2]-=q[2]*d*.8}return G(p)});return{P,N,T}}
// ---- bones: 0 hip 1 thighL 2 shinL 3 footL 4 thighR 5 shinR 6 footR 7 torso 8 armL 9 foreL 10 handL 11 armR 12 foreR 13 handR 14 neck 15 head
const seg=(p,a,b)=>cap(p,a,b,0),M=(a)=>[a[0],a[1],-a[2]];
const BN=[[0,[0,HY+1,0],[0,HY-1,0],3.2]];for(const[r,o]of[[1,4],[-1,1]]){const z=v=>[v[0],v[1],v[2]*r];BN.push([o,z([0,HY-1.6,SK.hz]),z([0,knee+.4,SK.hz]),2.5],[o+1,z([0,knee-.4,SK.hz]),z([0,ank+1,SK.hz]),2],[o+2,z([-1,ank,SK.hz]),z([3,ank,SK.hz]),1.2]);const a=r>0?11:8;BN.push([a,z(armP(.8)),z(armP(SK.arm-.4)),1.9],[a+1,z(armP(SK.arm+.4)),z(armP(hw-.5)),1.2],[a+2,z(armP(hw+.3)),z(armP(hw+3)),.8])}BN.push([7,[0,TY+1,0],[0,TY+9.5,0],4.4],[14,[-.1,TY+12.6,0],[.4,HD[1]-2.6,0],1.6]);
const skin=(p,only,soft)=>{if(only!=null)return[[only,0,0,0],[255,0,0,0]];let w=BN.filter(b=>!(b[0]>=1&&b[0]<=6&&p[1]>HY+2)&&!(b[0]>=8&&b[0]<=13&&Math.sign(b[1][2])!==Math.sign(p[2]))&&!(b[0]>=1&&b[0]<=6&&Math.abs(p[2])>.9&&Math.sign(b[1][2])!==Math.sign(p[2]))).map(b=>[b[0],Math.exp(-(seg(p,b[1],b[2])-b[3])/soft)]).sort((a,b)=>b[1]-a[1]).slice(0,4);while(w.length<4)w.push([0,0]);const s=w.reduce((a,b)=>a+b[1],0);let q=w.map(v=>Math.round(v[1]/s*255));q[0]+=255-q.reduce((a,b)=>a+b,0);return[w.map(v=>v[0]),q]};
// regions: 0 skin 1 top 2 trousers 3 shoe 4 sole 5 undershirt 6 eye 7 forearm(skin or sleeve) 8 hand 9 face
const out={};function part(list){const P=[],N=[],B=[],Wt=[],R=[],T=[];for(const[m,reg,only,soft]of list){const o=P.length;m.P.forEach((p,i)=>{P.push(p);N.push(m.N[i]);const b=skin(p,typeof only==='function'?only(p):only,soft||.62);B.push(b[0]);Wt.push(b[1]);R.push(typeof reg==='function'?reg(p):reg)});for(const t of m.T)T.push(t+o)}return{P,N,B,W:Wt,R,T}}
const both=[-12,12],lim=(z0,z1)=>z0;
function lod(b,h,hn,s){const z=b*.5;const sh=nets(shirt,[-5,TY-4.2,-12.4],[5.2,TY+15,12.4],b),pn=nets(pants,[-5.5,ank-.6,-7.6],[5,HY+4,7.6],b),ar=nets(arm,[-2.6,armP(hw+.8)[1]-1.5,-15.5],[2.9,SY+2.4,15.5],b*.9),nk=nets(neck,[-3,TY+8.5,-3.2],[3.2,HD[1]+.8,3.2],b*.8),co=nets(collar,[-3.4,TY+10.8,-3.4],[3.4,TY+14.2,3.4],Math.min(b*.6,.45));void z;
 const hy=armP(hw)[1],hz=armP(hw)[2],hR=nets(hand,[-1.8,hy-4.4,hz-1.4],[2.4,hy+1.6,hz+3.6],hn),hL={P:hR.P.map(M),N:hR.N.map(M),T:hR.T.map((_,i)=>hR.T[i-i%3+[0,2,1][i%3]])},fo=nets(shoe,[-3.2,ank-1.6,.4],[5.2,ank+3,4.6],s),fL={P:fo.P.map(M),N:fo.N.map(M),T:fo.T.map((_,i)=>fo.T[i-i%3+[0,2,1][i%3]])};
 const H=f=>{const m=nets(f,[-6.8,-6.2,-5],[6,6.4,5],h);return{P:m.P.map(p=>[p[0]*SK.hs+HD[0],p[1]*SK.hs+HD[1],p[2]*SK.hs]),N:m.N,T:m.T}},he=H(face),ey=H(eye);
 return part([[sh,1],[pn,2,null,.55],[ar,p=>{const u=(p[1]-SY)*-cs+(Math.abs(p[2])-SK.shZ)*sn;return u>5?7:0}],[nk,0],[co,5],[hR,8,13],[hL,8,10],[fo,p=>p[1]<ank-.62?4:3,6],[fL,p=>p[1]<ank-.62?4:3,3],[he,9,15],[ey,6,15]])}
const q=(a,T,k)=>{const o=new T(a.length*a[0].length);let i=0;for(const v of a)for(const x of v)o[i++]=Math.round(x*k);return Buffer.from(o.buffer).toString('base64')};
const pack=(m,body)=>{const o={n:m.P.length,p:q(m.P,Int16Array,600),q:q(m.N,Int8Array,127),t:Buffer.from((m.P.length<65536?Uint16Array:Uint32Array).from(m.T).buffer).toString('base64')};if(body){o.b=q(m.B,Uint8Array,1);o.w=q(m.W,Uint8Array,1);o.r=Buffer.from(Uint8Array.from(m.R)).toString('base64')}return o};
const L0=lod(.52,.25,.26,.36),L1=lod(.95,.62,.6,.75),L2=lod(1.5,1.15,.95,1.2);console.log([L0,L1,L2].map(l=>[l.P.length,l.T.length/3]));out.body=[pack(L0,1),pack(L1,1),pack(L2,1)];out.hair={};
for(const k in HAIR){const fine={curly:.34,locs:.34,braids:.26,beard:.3,cap:.26,cocap:.26,beanie:.34}[k]||.36,m=nets(HAIR[k],[-8.2,-10,-7],[8.4,8.6,7],fine);out.hair[k]=pack(m);console.log(k,m.P.length)}
out.sk=SK;const {gzipSync}=await import('zlib');const B2=[],dir=JSON.parse(JSON.stringify(out,(k,v)=>typeof v==='string'&&v.length>200?(()=>{const b=Buffer.from(v,'base64'),pad=(4-b.length%4)%4,o=B2.reduce((a,x)=>a+x.length,0);B2.push(b,Buffer.alloc(pad));return[o,b.length]})():v)),hd=Buffer.from(JSON.stringify(dir)),L=Buffer.alloc(4);L.writeUInt32LE(hd.length);const pad0=Buffer.alloc((4-(hd.length%4))%4);const js='/* The people, sculpted by body/bake.mjs. Produced by Jack Orville Rose Jr */\nconst BODY3Z = "'+gzipSync(Buffer.concat([L,hd,pad0,...B2]),{level:9}).toString('base64')+'";\nlet BODY3 = null;\n';fs.writeFileSync('bodydata.js',js);console.log((js.length/1024|0)+' KB');
