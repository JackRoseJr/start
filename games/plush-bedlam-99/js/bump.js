/* Solid toys: nobody passes through anybody. Every toy is a stack of round shapes; two that meet push each other out,
   squash, and bounce apart, whether they are walking, running, thrown, pinned or lying on the mat. Loads last. */
'use strict';
{
const S1=[['hips',.5],['chest',.5],['head',1]],S2=[['hips',.5],['chest',.5],['head',1],['thighL',.6],['thighR',.6]],a0=new V3(),b0=new V3(),d0=new V3(),t0=new V3(),Z=new V3();
const at=(g,n,k,o)=>{const c=g.cap[n];return o.copy(c.e).multiplyScalar(k*g.s).applyQuaternion(g.rot[c.b]).add(g.pos[c.b])};
/* how far, and which way, the first has to move to be clear of the second */
CT.apart=function(v,a,off,out,start){if(start)out.copy(start);else out.set(0,0,0);if(!v.cap||!a.cap||!v.ok||!a.ok)return out;for(let it=0;it<7;it++){let worst=0;for(const[n,k]of S2)for(const[m,j]of S2){at(v,n,k,a0).sub(off).add(out);at(a,m,j,b0);const R=(v.cap[n].r*v.s+a.cap[m].r*a.s)*.90;d0.copy(a0).sub(b0);const d=d0.length();if(d<R){if(d<.02)d0.set(0,1,0);else d0.divideScalar(d);out.addScaledVector(d0,(R-d)*.62);worst=Math.max(worst,R-d)}}if(worst<.012)break}return out.clampLength(0,.95*v.s)};
const SKIP=new Set(['out','gone','apron','ladder','cage','leave','perch','climb','cross','walk']);
const low=w=>w.lying||w.state==='down'||w.state==='pinV';
/* flat distance two toys still have to give, using every pair of shapes */
function meet(A,B){let m=0,nx=0,nz=0;for(const[n,k]of S1){at(A,n,k,a0);const ra=A.cap[n].r*A.s;for(const[q,j]of S1){at(B,q,j,b0);const R=(ra+B.cap[q].r*B.s)*.93,y=a0.y-b0.y,h2=R*R-y*y;if(h2<=0)continue;const x=b0.x-a0.x,z=b0.z-a0.z,h=Math.hypot(x,z),p=Math.sqrt(h2)-h;if(p>m){m=p;if(h>.03){nx=x/h;nz=z/h}else{const u=B.pos[0].x-A.pos[0].x,v=B.pos[0].z-A.pos[0].z,l=Math.hypot(u,v)||1;nx=u/l||1;nz=v/l}}}}return m>0?(meet.x=nx,meet.z=nz,m):0}
const d1=new V3(),lift=(g,q)=>{for(const p of g.pos)p.add(q);for(const p of g.wr||[])p.add(q);for(const m of g.bones){const e=m.matrixWorld.elements;e[12]+=q.x;e[13]+=q.y;e[14]+=q.z}};
const shove=(w,x,z)=>{Game._shift(w.rig,x,z);w.pos.x+=x;w.pos.z+=z;if(w.x0!=null)w.x0+=x;if(w.z0!=null)w.z0+=z};
const C0=Game.collide,P0=Game.pinStep,Z0=Game.pose,Y0=Game.pairStep;
Object.assign(Game,{
 collide(dt){C0.call(this,dt);if(!dt||this.ws.some(w=>w.show))return;const L=this.ws.filter(w=>w.rig.ok&&w.rig.cap&&!SKIP.has(w.state)&&!w.jack&&!(w.over&&w.over.hs));if(this.ref&&this.ref.rig.ok&&this.ref.rig.cap&&this.ref.down!==1)L.push(this.ref);
  for(let pass=0;pass<2;pass++)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a.pair&&a.pair===b.pair||this.pin&&[a,b].every(w=>w===this.pin.a||w===this.pin.v))continue;if(a.rig.pos[0].distanceToSquared(b.rig.pos[0])>3.2)continue;
   /* an elbow drop or a splash is meant to land on them: they ride up instead, below */
   const onto=(p,q)=>low(q)&&(p.state==='atk'||p.state==='dive'||p.air!=null||p.fallH!=null);if(onto(a,b)||onto(b,a))continue;
   const m=meet(a.rig,b.rig);if(m<.006)continue;const nx=meet.x,nz=meet.z,fa=a.ctl==='ref'?1:b.ctl==='ref'?0:a.pair||a.state==='corner'?0:b.pair||b.state==='corner'?1:a.state==='atk'&&b.state!=='atk'?.35:b.state==='atk'&&a.state!=='atk'?.65:low(a)&&!low(b)?.25:low(b)&&!low(a)?.75:clamp(b.s/(a.s+b.s)*1.15-.075),k=Math.min(m,pass?m:m*.9);
   if(a.pair&&b.pair){const h=k*.5;for(const[w,q]of[[a,-1],[b,1]]){const p=w.pair;p.O.x+=nx*h*q;p.O.z+=nz*h*q;for(const o of[p.a,p.v,p.b])if(o&&o.rig.ok)shove(o,nx*h*q,nz*h*q)}continue}
   shove(a,-nx*k*fa,-nz*k*fa);shove(b,nx*k*(1-fa),nz*k*(1-fa));if(pass)continue;
   /* and they bounce: how hard depends on how fast they came together */
   const va=a.rig.mo.vP,vb=b.rig.mo.vP,vr=(va.x-vb.x)*nx+(va.z-vb.z)*nz;const key=Math.min(a.id,b.id)+'|'+Math.max(a.id,b.id),T=this.bmp||(this.bmp={});if(vr>.9&&!(T[key]>this.time)&&a.ctl!=='ref'&&b.ctl!=='ref'){T[key]=this.time+.35;const p=Math.min(3.4,vr*.75+.5);if(!a.pair&&!low(a)){a.kx=(a.kx||0)-nx*p*(.35+.65*fa);a.kz=(a.kz||0)-nz*p*(.35+.65*fa)}if(!b.pair&&!low(b)){b.kx=(b.kx||0)+nx*p*(.35+.65*(1-fa));b.kz=(b.kz||0)+nz*p*(.35+.65*(1-fa))}
    a.rig.squash=b.rig.squash=-Math.min(.20,.05+vr*.035);a.rig.kick&&a.rig.kick('body',-nx,-nz,a.yaw,Math.min(1.3,vr*.35));b.rig.kick&&b.rig.kick('body',nx,nz,b.yaw,Math.min(1.3,vr*.35));Snd.fwump&&Snd.fwump(Math.min(.9,.25+vr*.12));if(vr>2.4&&Snd.squeak)Snd.squeak(.4);
    for(const w of[a,b])if(w.state==='run'&&vr>2.2&&!w.whipped){w.free();w.vx=w.vz=0}}}},
 pose(w,dt){Z0.call(this,w,dt);if(!dt||!w.rig.cap||!w.rig.ok||w.show)return;
  /* on top of somebody: rest on them */
  let b=null;const pin=this.pin;if(pin&&w===pin.a)b=pin.v;else if(!w.pair&&w.ctl!=='ref'&&(w.state==='atk'||w.state==='react'||w.state==='dive'||w.fallH!=null||low(w)))for(const o of this.ws)if(o!==w&&!o.pair&&low(o)&&(!low(w)||o.id<w.id)&&o.rig.ok&&o.rig.cap&&!SKIP.has(o.state)&&o.rig.pos[0].distanceToSquared(w.rig.pos[0])<2.2){b=o;break}
  const g=w.rig,q=g.ride||(g.ride=new V3());if(b){CT.apart(g,b.rig,Z,t0,null);if(t0.y<0)t0.y=0;if(!pin||w!==pin.a){t0.x*=.6;t0.z*=.6}q.lerp(t0,1-Math.exp(-(t0.lengthSq()>q.lengthSq()?40:8)*dt))}else if(q.lengthSq()>1e-6)q.multiplyScalar(Math.exp(-9*dt));else q.set(0,0,0);
  if(q.lengthSq()>1e-6)lift(g,q)},
 /* throws and holds: the move has already tried to keep them apart; whatever is left over is taken up here */
 pairStep(p,dt){Y0.call(this,p,dt);if(!dt||p.a.pair!==p||!p.a.rig.cap||!p.v.rig.cap)return;const ga=p.a.rig,gv=p.v.rig,q=p.fix||(p.fix=new V3());CT.apart(gv,ga,Z,t0,null);t0.multiplyScalar(.85);const fl=gv.pos[0].y-p.O.y;if(fl<.45*gv.s&&t0.y<0)t0.y=0;q.lerp(t0,1-Math.exp(-(t0.lengthSq()>q.lengthSq()?26:10)*dt));if(q.lengthSq()<1e-6)return;const k=p.m.kind==='hold'||p.prop?.5:.62;d1.copy(q).multiplyScalar(k);lift(gv,d1);d1.copy(q).multiplyScalar(k-1);if(d1.y<0)d1.y=0;lift(ga,d1)}});
}
