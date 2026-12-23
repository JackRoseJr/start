/* Clear: nobody walks, falls or gets thrown through a thing that is standing there. People go round furniture, bodies stay out of
   each other, hands and feet stop at a surface, and whoever falls into something that can break breaks it. */
'use strict';
{
const T3B=['hips','chest','head'].map(n=>BI[n]),HP=BI.hips,PAD=.36,inBox=(q,x,z,r)=>{const l=local(q,x,z);return Math.min(q.hx+r-Math.abs(l[0]),q.hz+r-Math.abs(l[1]))};
const solid=(y,s)=>World.props.filter(q=>!q.dead&&q!==s&&q.type!=='ladder'&&q.g?.visible!==false&&Math.abs((q.y||0)-y)<.4);
/* ---------- finding a way round ---------- */
const hits=(b,ax,az,bx,bz,r)=>{const p=local(b,ax,az),q=local(b,bx,bz),hx=b.hx+r,hz=b.hz+r;let t0=0,t1=1;for(const[a,d,h]of[[p[0],q[0]-p[0],hx],[p[1],q[1]-p[1],hz]]){if(Math.abs(d)<1e-6){if(Math.abs(a)>=h)return false;continue}let u=(-h-a)/d,v=(h-a)/d;if(u>v)[u,v]=[v,u];t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>=t1)return false}return true};
const okPt=(x,z)=>{if(World.kind==='back')return World.inside(x,z);const B=World.bound;return!B||Math.abs(x)<=B.x&&z<=B.z&&z>=(B.z0??-B.z)};
const okSeg=(ax,az,bx,bz)=>{if(World.kind!=='back')return true;const n=Math.ceil(Math.hypot(bx-ax,bz-az)/.3);for(let i=1;i<n;i++)if(!World.inside(lerp(ax,bx,i/n),lerp(az,bz,i/n)))return false;return true};
const memo=new Map();
function plan(ax,az,bx,bz){const y=World.floorAt(ax,az),K=[ax*5|0,az*5|0,bx*3|0,bz*3|0,y>1?1:0].join(),t=World.t,c=memo.get(K);if(c&&t-c.t<.35&&t>=c.t)return c.r||[bx,bz];if(memo.size>60)memo.clear();
 const S=solid(y);if(World.kind==='ring'&&y<.5)S.push({x:0,z:0,ry:0,hx:RA,hz:RA});const free=S.filter(b=>inBox(b,ax,az,PAD-.05)<=0&&inBox(b,bx,bz,PAD-.05)<=0),go=(x,z,X,Z)=>!free.some(b=>hits(b,x,z,X,Z,PAD-.06))&&okSeg(x,z,X,Z);let r=null;
 if(free.some(b=>hits(b,ax,az,bx,bz,PAD-.06))){const N=[[ax,az]];for(const b of S)for(const[u,v]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const w=world(b,u*(b.hx+PAD+.03),v*(b.hz+PAD+.03));if(okPt(w[0],w[1])&&!S.some(o=>o!==b&&inBox(o,w[0],w[1],PAD-.10)>0))N.push(w)}N.push([bx,bz]);const n=N.length,D=new Float32Array(n).fill(1e9),F=new Int16Array(n).fill(-1),done=new Uint8Array(n);D[0]=0;
  for(let it=0;it<n;it++){let i=-1,m=1e9;for(let j=0;j<n;j++)if(!done[j]&&D[j]<1e8){const e=D[j]+Math.hypot(N[j][0]-bx,N[j][1]-bz);if(e<m){m=e;i=j}}if(i<0||i===n-1)break;done[i]=1;for(let j=1;j<n;j++)if(!done[j]){const d=D[i]+Math.hypot(N[i][0]-N[j][0],N[i][1]-N[j][1]);if(d<D[j]&&d>D[i]+.02&&go(N[i][0],N[i][1],N[j][0],N[j][1])){D[j]=d;F[j]=i}}}
  if(F[n-1]>=0){let i=n-1;while(F[i]>0)i=F[i];r=N[i]}else r=0}
 memo.set(K,{t,r});return r||[bx,bz]}
const way0=World.way;World.way=function(ax,az,bx,bz){const w=way0.call(this,ax,az,bx,bz);return this.kind==='menu'?w:plan(ax,az,w[0],w[1])};
World.plan=plan;
/* ---------- hands, feet, knees and elbows stop at a surface ---------- */
Rig.prototype.stay=function(P,r){const L=this.obs;let m=0;if(L)for(const q of L){if(q.dead)continue;const top=(q.y||0)+q.h;if(P.y>top+r)continue;const c=Math.cos(q.ry||0),s=Math.sin(q.ry||0),dx=P.x-q.x,dz=P.z-q.z,lx=dx*c-dz*s,lz=dx*s+dz*c,ex=q.hx+r-Math.abs(lx),ez=q.hz+r-Math.abs(lz);if(ex<=0||ez<=0)continue;
 if(q.type==='table'){/* a board on legs: there is room underneath */const lo=top-.07-r;if(P.y<lo)continue;const up=top+r-P.y,dn=P.y-lo;if(Math.min(ex,ez)<Math.min(up,dn)){}else{if(up<dn){P.y+=up;m+=up}else{P.y-=dn;m+=dn}continue}}
 const up=top+r*.6-P.y;if(up<ex&&up<ez){if(up>0){P.y+=up;m+=up}continue}let X=lx,Z=lz;if(ex<ez)X+=Math.sign(lx||1)*ex;else Z+=Math.sign(lz||1)*ez;P.x=q.x+X*c+Z*s;P.z=q.z-X*s+Z*c;m+=Math.min(ex,ez)}return m};
const near=(w,y,skip)=>{const p=w.rig.pos[0],L=[];for(const q of World.props){if(q.dead||q===skip||q.type==='ladder'||Math.abs((q.y||0)-y)>.5)continue;const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<Math.hypot(q.hx,q.hz)+1.25)L.push(q)}return L.length?L:null};
/* ---------- bodies ---------- */
const NO=new Set(['out','gone','apron','ladder','cage','perch','climb','cross','walk','throwB']);
/* how far, and which way, a trunk has to go to be out of the furniture */
const need=(g,L,y,lying)=>{let bx=0,bz=0,bm=0,bq=null;for(const q of L){const top=(q.y||0)+q.h;let m=0,X=0,Z=0;for(const i of T3B){const b=g.pos[i];if(b.y>top+.03||q.type==='table'&&b.y<top-.26)continue;const r=i===HP?.17:.14,l=local(q,b.x,b.z),ex=q.hx+r-Math.abs(l[0]),ez=q.hz+r-Math.abs(l[1]);if(ex<=0||ez<=0)continue;const e=Math.min(ex,ez);if(e>m){m=e;const c=Math.cos(q.ry||0),s=Math.sin(q.ry||0),u=ex<ez?Math.sign(l[0]||1)*ex:0,v=ex<ez?0:Math.sign(l[1]||1)*ez;X=u*c+v*s;Z=-u*s+v*c}}if(m>bm){bm=m;bx=X;bz=Z;bq=q}}return bm>.004?{x:bx,z:bz,m:bm,q:bq}:null};
const move=(w,x,z)=>{Game._shift(w.rig,x,z);w.pos.x+=x;w.pos.z+=z;if(w.x0!=null)w.x0+=x;if(w.z0!=null)w.z0+=z};
const P0=Game.pose,S0=Game.pairStep,C0=Game.collide,T0=Game.throwIt,F0=Game.refStep,K0=Game.climb;
Object.assign(Game,{
 pose(w,dt){const g=w.rig,on=!w.pair&&!w.show&&g.ok&&dt&&!NO.has(w.state)&&!w.over&&!w.jack;g.obs=on||w.ctl==='ref'?near(w,w.gy||0):null;P0.call(this,w,dt);if(!on||!g.obs||w.ctl==='ref'||w.state==='dive'||w.air!=null&&w.state!=='leave')return;
  const n=need(g,g.obs,w.gy||0);if(!n)return;
  /* falling into something breakable breaks it there and then */
  if(w.state==='react'&&n.q.break&&w.clip.ev&&w.clip.ev.some(e=>e[0]>w.t-.05)&&n.m>.10&&this.fight&&!this.over){const P=g.pos[BI.chest].clone();this.crash(n.q,w,P,1,w.foe);this.damage(w,n.q.dmg*.7,'body',w.foe);return}
  const k=Math.min(1,Math.max(8*dt,n.m*(1-Math.exp(-30*dt)))/n.m);move(w,n.x*k,n.z*k)},
 pairStep(p,dt){const y=p.O.y,ex=p.prop&&p.t>p.it-.30?p.prop:null;for(const w of[p.a,p.v,p.b])if(w)w.rig.obs=near(w,y,ex);S0.call(this,p,dt);if(p.a.pair!==p||p.m.over||!dt)return;let x=0,z=0,n=0;for(const w of[p.a,p.v]){if(!w.rig.obs)continue;const L=p.prop?w.rig.obs.filter(q=>q!==p.prop):w.rig.obs,e=L.length&&need(w.rig,L,y);if(e){x+=e.x;z+=e.z;n=Math.max(n,e.m)}}if(!n)return;const d=Math.hypot(x,z);if(d<.004)return;const k=Math.min(1,Math.max(6*dt,d*(1-Math.exp(-24*dt)))/d);x*=k;z*=k;p.O.x+=x;p.O.z+=z;for(const w of[p.a,p.v,p.b])if(w&&w.rig.ok){this._shift(w.rig,x,z);w.pos.x+=x;w.pos.z+=z}},
 /* two trunks, one space: somebody gives */
 collide(dt){C0.call(this,dt);if(this.ws.some(w=>w.show)||!dt)return;const L=this.ws.filter(w=>!w.pair&&w.rig.ok&&!NO.has(w.state)&&!w.over&&!w.jack&&!(this.pin&&(w===this.pin.a||w===this.pin.v)));for(const w of L)w.lfT=0;
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],A=a.rig.pos,B=b.rig.pos;if(A[0].distanceToSquared(B[0])>2.4)continue;const D=.34*(a.s+b.s)/2*(1+(a.l.fat+b.l.fat)*.12);let m=0,hx=0,hz=0,lift=0;for(const u of T3B)for(const v of T3B){const x=B[v].x-A[u].x,y=B[v].y-A[u].y,z=B[v].z-A[u].z,d=Math.sqrt(x*x+y*y+z*z),q=D*(u===T3B[2]||v===T3B[2]?.82:1);if(d<q){const h=Math.hypot(x,z);if(q-d>m){m=q-d;const l=h||.01;hx=x/l;hz=z/l;lift=Math.sqrt(Math.max(0,q*q-h*h))-Math.abs(y)}}}
   if(m<.008)continue;const da=a.lying||a.state==='down',db=b.lying||b.state==='down',ta=A[0].y>B[0].y+.04;
   if(da!==db||(a.state==='atk'&&a.gt===b)||(b.state==='atk'&&b.gt===a)){const w=da!==db?(da?b:a):ta?a:b,o=w===a?b:a,on=w.state==='atk'&&w.gt===o;if(w.rig.pos[0].y-(w.gy||0)<.62*w.s)w.lfT=Math.max(w.lfT,Math.min(.34,lift));if(!on){const s=w===a?-1:1,k=Math.min(m,2.2*dt);move(w,hx*s*k,hz*s*k)}continue}
   if(!Math.hypot(hx,hz)){hx=1}const k=Math.min(m,6*dt),ra=a.state==='atk'?.35:b.state==='atk'||b.state==='corner'?.65:.5;move(a,-hx*k*ra,-hz*k*ra);move(b,hx*k*(1-ra),hz*k*(1-ra))}
  /* anybody loose near a grapple steps back from it */
  for(const p of this.pairs)for(const u of[p.a,p.v])if(u.rig.ok)for(const w of L){let m=0,hx=0,hz=0;for(const i of T3B)for(const v of T3B){const A=w.rig.pos[i],B=u.rig.pos[v],x=A.x-B.x,y=A.y-B.y,z=A.z-B.z,d=Math.sqrt(x*x+y*y+z*z),q=.36*(w.s+u.s)/2;if(q-d>m){m=q-d;const l=Math.hypot(x,z)||.01;hx=x/l;hz=z/l}}if(m>.008){const k=Math.min(m,5*dt);move(w,hx*k,hz*k)}}
  for(const w of this.ws){const g=w.rig,t=L.includes(w)?w.lfT:0;g.lf=lerp(g.lf||0,t,1-Math.exp(-(t>(g.lf||0)?34:7)*dt));if(g.lf<.002)g.lf=0}},
 climb(w,c){if(this.ws.some(o=>o!==w&&o.co===c&&(o.state==='perch'||o.state==='climb')))return;return K0.call(this,w,c)},
 /* the referee keeps out of it */
 refStep(dt){F0.call(this,dt);const r=this.ref;if(!r||!r.rig.ok||!dt)return;const Q=r.rig.pos;for(const w of this.ws){if(NO.has(w.state)||!w.rig.ok)continue;for(const i of T3B){const b=w.rig.pos[i],c=b.y-(r.gy||0)>1.0?Q[BI.chest]:Q[0],x=r.pos.x-b.x,z=r.pos.z-b.z,d=Math.hypot(x,z)||.01;if(d<.46&&Math.abs(b.y-c.y)<.75){const k=Math.min(.46-d,5*dt);r.pos.x+=x/d*k;r.pos.z+=z/d*k}}}},
 /* stuck behind something: shove through it if it breaks, and only then look for another way */
 unstick(w){let b=null,m=.8;for(const q of solid(w.gy||0)){const c=closest(q,w.pos.x,w.pos.z,0),d=Math.hypot(c[0]-w.pos.x,c[1]-w.pos.z);if(d<m&&q.break){m=d;b=q}}memo.clear();if(b&&!(this.R.tables&&b.type==='table')){this.crash(b,null,new V3(b.x,(b.y||0)+b.h,b.z),1,null);return 1}return 0},
 /* pick the spot on the table that leaves the thrower standing beside it, not inside it */
 landAt(q,x,z,m,a,tr,it){const ins=q.type==='car'?.28:.05,hx=Math.max(0,q.hx-ins),hz=Math.max(0,q.hz-ins);let bc=1e9,bp=null,be=0;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const w=world(q,i/2*hx,j/2*hz),ox=w[0]-x,oz=w[1]-z;let e=0;for(const k of m.A.K)if(k.t<it+.02){const[X,Z]=tr(k,a.s);e=Math.max(e,inBox(q,X+ox,Z+oz,.17))}for(const k of m.V.K)if(k.t<it-.14&&k.v[1]*1.05<q.h+.22){const[X,Z]=tr(k,1);e=Math.max(e,inBox(q,X+ox,Z+oz,.10))}const c=Math.hypot(ox,oz)*.45+e*4;if(c<bc){bc=c;bp=w;be=e}}return[bp,be]}});
}
