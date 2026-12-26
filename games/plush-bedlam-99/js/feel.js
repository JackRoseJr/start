/* Feel: weight, contact and follow-through, laid over every strike, throw, hold and fall in the game. */
'use strict';
(()=>{
const Q={pose:Game.pose,pair:Game.pairStep,react:Game.react,impact:Game.impact,collide:Game.collide,unpair:Game.unpair,bodyHit:Game.bodyHit,strike:Game.strike},A0=new V3(),A1=new V3(),A2=new V3(),A3=new V3(),A4=new V3(),OV=new V3();
const FALLS=new Set(['fallB','flip','spin','gutfall','stagger','crash','hitby','timber','sitfall','twistfall','stumblefall','kneefall','insideout','corkscrew','reelback']),nameOf=c=>{if(!nameOf.m){nameOf.m=new Map();for(const k in CL)nameOf.m.set(CL[k],k)}return nameOf.m.get(c)};
const calm=w=>w.pair||w.lying||w.air!=null||w.show;
/* who is close enough to touch */
function nearest(G,w){let b=null,bd=2.0;for(const o of G.ws)if(o!==w&&o.state!=='out'&&o.state!=='gone'&&o.rig.ok&&o.b.group.visible!==false&&Math.abs((o.gy||0)-(w.gy||0))<.5){const d=w.dist(o);if(d<bd){bd=d;b=o}}return b}
/* the fist or foot is drawn onto the target for the instant it matters */
function aim(G,w,dt){const g=w.rig,m=w.move,a=g.aim||(g.aim={w:0,P:new V3(),k:0,two:0});let want=0;
  if(w.state==='atk'&&m&&m.kind==='strike'&&!m.run&&!w.pair&&m.A===w.clip){const L=CT.limbOf(m),v=w.aimV&&w.aimT===w.clip&&w.t>.02?w.aimV:(w.aimT=w.clip,w.aimV=(()=>{let b=null,bd=9;for(const o of G.ws)if(o!==w&&o.team!==w.team&&!o.pair&&o.state!=='out'&&!o.lying){const d=w.dist(o);if(d<bd&&Math.abs(angd(w.yaw,w.facing(o)))<1){bd=d;b=o}}return bd<m.reach*w.s*1.2+.25?b:null})());
    if(v&&v.rig.cap&&v.rig.ok&&!v.lying&&L.k<4){const h=m.hit[0],t=w.t,r=.13;want=t<h-r?0:t<h?smooth((t-h+r)/r):t<h+.07?1:1-smooth((t-h-.07)/.16);
      if(want>0&&(!w.done||a.k===L.k)){a.k=L.k;a.two=L.two;const V=v.rig,y=(w.gy||0)+L.y*w.s;let part=m.part==='leg'?(L.k%2?'thighL':'thighR'):'head';if(m.part!=='leg'){let b=9;for(const[n,o]of[['head',.0],['chest',.10],['spine',.05],['hips',.02]]){const c=V.cap[n];A0.copy(c.e).multiplyScalar(n==='head'?V.s:.55*V.s).applyQuaternion(V.rot[c.b]).add(V.pos[c.b]);const d=Math.abs(A0.y-y)-(n==='head'&&m.part==='head'?.30:0);if(d<b){b=d;part=n}}}
        const c=V.cap[part];A0.copy(c.e).multiplyScalar(part==='head'?V.s:.55*V.s).applyQuaternion(V.rot[c.b]).add(V.pos[c.b]);const S=g.pos[L.k<2?BI[L.k?'uarmR':'uarmL']:BI[L.k===3?'thighR':'thighL']];A1.copy(S).sub(A0);A1.y*=.4;A1.normalize();const q=CT.probe(V,c,A2.copy(A0).addScaledVector(A1,.02*V.s),0,A1.clone().multiplyScalar(.4).add(A0));A2.copy(S).sub(q.o).normalize();const P=A0.copy(q.o).addScaledVector(A2,(L.k<2?.088:.062)*w.s);
        if(w.done&&w.aimed)P.lerp(a.P,.6);a.P.copy(P);if(w.done)w.aimed=1}else if(!w.done)w.aimed=0}}
  if(w.pk&&w.clip===CL.pickup&&w.state==='react'&&!w.pair){a.k=1;a.two=0;a.P.set(w.pk.x,w.pk.y+.10,w.pk.z);want=smooth(w.t/.22)*(w.weapon?0:1);a.w=want;return}
  a.w=want>a.w?want:lerp(a.w,want,1-Math.exp(-22*dt));if(w.state!=='atk')a.w=a.w<.02?0:a.w*Math.exp(-16*dt)}
Object.assign(Game,{
 pose(w,dt){const g=w.rig;if(!w.pair&&g.cap){const o=w.ctl==='ref'?null:nearest(this,w);g.near=o&&!o.pair?o.rig:null;g.plant=!calm(w)&&(w.state==='atk'||w.state==='react'||w.state==='stun'||w.state==='corner'||w.state==='free'&&(w.mvk||0)<.10)&&!(w.move&&w.state==='atk'&&w.move.run);if(!g.plant&&g.fk)g.fk[0].m=g.fk[1].m=0;
   const n=w.state==='react'?nameOf(w.clip):'',L=w.state==='down'?.55:w.state==='pinV'?.4:n&&FALLS.has(n)?.42:w.state==='stun'||w.state==='corner'?.30:w.over?.5:w.state==='free'||w.state==='run'?.10:0;g.limp=lerp(g.limp||0,L,1-Math.exp(-8*dt));aim(this,w,dt);if(g.off){g.off.multiplyScalar(Math.exp(-9*dt));if(g.off.lengthSq()<1e-6)g.off=null}}
  Q.pose.call(this,w,dt)},
 pairStep(p,dt){const{a,v,m}=p,ga=a.rig,gv=v.rig;if(!ga.cap||!gv.cap)return Q.pair.call(this,p,dt);
  ga.near=gv;gv.near=ga;ga.aim&&(ga.aim.w=0);gv.aim&&(gv.aim.w=0);ga.plant=m.kind!=='hold'&&!m.over;gv.plant=false;ga.limp=0;if(p.b){p.b.rig.near=gv}
  const P=gv.st.P,s=gv.s,y=P.y-p.O.y,first=m.ev&&m.ev.find(e=>e[1]==='slam'),land=first?first[0]:9;const up=Math.abs(((v.o.v[3]%360)+540)%360-180);
  /* heavy people come up slowly and go down fast */
  const R=clamp((v.wt/(66+a.l.pow*11)-.5)/1.1);p.vy=lerp(p.vy||0,dt>0?(y-(p.y0??y))/dt:0,.35);p.y0=y;let k=1;if(m.kind==='throw'&&p.t<land){if(p.vy>.25&&y>.8*s){k=lerp(1.06,.74,R);const T=this.time;ga.add.s+=Math.sin(T*34)*.55*R;ga.add.b+=Math.sin(T*27+1)*.45*R}else if(p.vy<-1.2)k=clamp(7.6/Math.max(.1,-p.vy/(p.k||1)),.80,1.04)}if(p.fall)k=1;p.k=lerp(p.k??1,k,1-Math.exp(-(p.fall?40:12)*dt));
  const loose=m.kind==='throw'?(p.t>land-.02?.62:y>1.12*s||up>38?.46:.12):(m.kind==='hold'?.10:.2);gv.limp=lerp(gv.limp||0,loose,1-Math.exp(-(p.t>land-.02?26:9)*dt));
  if(p.b)p.b.rig.plant=true;
  Q.pair.call(this,p,dt*p.k);
  if(v.pair!==p||m.over){return}
  /* two trunks cannot share one space */
  const o=p.sv||(p.sv=new V3()),low=gv.st.P.y-p.O.y-o.y*(p.sw?0:1)<.34*s,want=OV;/* arms that cannot quite reach pull the two together */const rc=p.rc||(p.rc=new V3()),M=ga.miss;if(M){A1.set(0,0,0);let n=0;for(const q of M)if(q.lengthSq()>1e-5){A1.add(q);n++}if(n)A1.divideScalar(n);rc.multiplyScalar(Math.exp(-(n?1.2:6)*dt)).addScaledVector(A1,-Math.min(1,14*dt)).clampLength(0,.30*s);if(p.prop&&p.t>p.it-.3)rc.multiplyScalar(.8);}CT.apart(gv,ga,A0.copy(o),want,low?A2.copy(rc).setY(0):rc);if(p.prop&&p.t>p.it-.35)want.multiplyScalar(.25);if(low&&want.y<0)want.y=0;const e=1-Math.exp(-(want.lengthSq()>o.lengthSq()?30:9)*dt);
  if(ga.pl&&low&&!p.prop){/* toys are thick: whoever is on top rides on the one underneath, and nobody sinks in */const q=ga.off||(ga.off=new V3()),w=CT.apart(ga,gv,A3.copy(q),A4,null),e2=1-Math.exp(-(w.lengthSq()>q.lengthSq()?34:9)*dt);if(w.y<0)w.y=0;q.lerp(w,e2);o.lerp(A3.set(0,0,0),e)}
  else if(low&&ga.st.P.y-p.O.y>.0){/* somebody lying down stays on the mat; whoever is on top rides on them */const up=clamp(-0+Math.hypot(want.x,want.z)*.35+Math.max(0,want.y),0,.16*s);o.x=lerp(o.x,want.x*.55,e);o.z=lerp(o.z,want.z*.55,e);o.y=lerp(o.y,0,e);const q=ga.off||(ga.off=new V3());q.x=lerp(q.x,-want.x*.45,e);q.z=lerp(q.z,-want.z*.45,e);q.y=lerp(q.y,up*(ga.st.P.y-p.O.y<.55*s?1:0),e)}
  else{o.lerp(want,e);if(ga.off){ga.off.multiplyScalar(Math.exp(-7*dt))}}
  gv.off=o},
 unpair(p){Q.unpair.call(this,p);for(const w of[p.a,p.v,p.b])if(w){w.rig.near=null;if(w.rig.off)w.rig.off=null}},
 react(v,r,a,big){Q.react.call(this,v,r,a,big);const g=v.rig;if(!g.kick)return;let dx=0,dz=0;if(a){dx=v.pos.x-a.pos.x;dz=v.pos.z-a.pos.z;const d=Math.hypot(dx,dz)||1;dx/=d;dz/=d}else{dx=-Math.sin(v.yaw);dz=-Math.cos(v.yaw)}const side=r==='headL'?-1:r==='headR'?1:r==='spin'?1.2:0,X=dx*.8+dz*side*.7,Z=dz*.8-dx*side*.7,m=a&&a.move,pw=clamp(.42+(m&&m.dmg||8)*.055+(a?a.l.pow*.02:0)-v.l.tgh*.018+(big?.25:0),.35,1.7);g.kick(r==='gut'||r==='gutfall'||m&&m.part==='body'?'body':m&&m.part==='leg'?'leg':'head',X,Z,v.yaw,pw);
  if(g.hg)for(let i=0;i<2;i++){g.hg[i].v.x+=X*2.2*pw;g.hg[i].v.z+=Z*2.2*pw;g.hg[i].v.y+=1.1*pw}g.limp=Math.max(g.limp||0,.30)},
 impact(p,ev){Q.impact.call(this,p,ev);const k=ev[2]||1,g=p.v.rig,a=p.a.rig;if(ev[1]==='slam'||ev[1]==='fall'){const S=g.sp||(g.kick('body',0,0,0,0),g.sp);S.v[3]-=420*k;S.v[0]+=180*k;if(g.hg)for(const h of g.hg){h.v.y+=(1.5+Math.random()*1.3)*k;h.v.x+=(Math.random()-.5)*1.6*k;h.v.z+=(Math.random()-.5)*1.6*k}a.kick('leg',0,0,p.a.yaw,.35*k)}
  else if(ev[1]==='hit'){const dx=g.pos[2].x-a.pos[2].x,dz=g.pos[2].z-a.pos[2].z,d=Math.hypot(dx,dz)||1;g.kick(ev[3]||p.m.part||'body',dx/d,dz/d,p.v.o?p.ry+(p.v.o.v[4]||0)*D2R:p.ry,.55*k+.2)}},
 /* step in exactly as far as this fist, foot, elbow or knee needs */
 strike(w,id){Q.strike.call(this,w,id);const m=w.move,f=w.foe;if(!f||!m||m.kind!=='strike'||m.run||m.self||!f.rig.cap)return;const d=w.dist(f);if(d>2.4)return;const L=CT.limbOf(m),want=Math.max(.50,(L.z+(L.k<2?.05:L.k<4?.03:.0))*w.s+(m.part==='head'?.085:f.rig.cap.chest.r*.92)*f.s),k=clamp(d-want,-.28,.85);w.px=Math.sin(w.yaw)*k;w.pz=Math.cos(w.yaw)*k},
 /* people on their feet walk round people on the floor instead of through them */
 collide(dt){Q.collide.call(this,dt);const L=this.ws.filter(w=>!w.pair&&w.air==null&&!w.over&&!w.show&&w.rig.ok&&!['out','gone','apron','ladder','cage','leave','perch','climb','cross','dive','walk','pinA','pinV'].includes(w.state));for(const v of L)if(v.lying||v.state==='down')for(const w of L){if(w===v||w.lying||Math.abs((w.gy||0)-(v.gy||0))>.4)continue;if(w.state==='atk'&&w.gt===v||w.state==='run'||w.state==='react'&&w.gettingUp)continue;const g=v.rig,a=g.pos[BI.head],b=g.pos[BI.shinL],c=g.pos[BI.shinR],bx=(b.x+c.x)/2,bz=(b.z+c.z)/2,ex=bx-a.x,ez=bz-a.z,t=clamp(((w.pos.x-a.x)*ex+(w.pos.z-a.z)*ez)/(ex*ex+ez*ez||1)),x=w.pos.x-a.x-ex*t,z=w.pos.z-a.z-ez*t,d=Math.hypot(x,z)||.001,r=.36*v.s;if(d<r){const k=Math.min(r-d,2.6*dt);w.pos.x+=x/d*k;w.pos.z+=z/d*k}}
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(!a.lying||!b.lying||Math.abs((a.gy||0)-(b.gy||0))>.3)continue;const d=a.dist(b);if(d<.55&&d>.001){const k=Math.min((.55-d)*.5,.8*dt),x=(b.pos.x-a.pos.x)/d,z=(b.pos.z-a.pos.z)/d;a.pos.x-=x*k;a.pos.z-=z*k;b.pos.x+=x*k;b.pos.z+=z*k}}},
});
})();
/* ---------- standing, walking and running like a person ---------- */
(()=>{
const L0=W.prototype.loco,P0=Game.pose,n1=(t,s)=>Math.sin(t*1.13+s)*.5+Math.sin(t*2.41+s*1.7)*.3+Math.sin(t*4.7+s*2.3)*.12;
W.prototype.loco=function(dt){L0.call(this,dt);live.call(this,dt);this.o.v.set(this.key.v)};
function live(dt){if(this.ctl==='ref'&&!this.rig.cap)return;const v=this.key.v,t=Game.time,s=this.id*2.37,k=this.mvk||0,r=this.rnk||0,q=1-k,ref=this.ctl==='ref',o=this.foe,d=o&&!ref?this.dist(o):9,hv=this.l.giant?.75:1;
  /* near an opponent the guard is up; with room to breathe the arms come down and swing */
  const w0=this.weapon?0:clamp((d-2.1)/1.5)*(1-r),gd=this.gdk=lerp(this.gdk??0,w0,1-Math.exp(-3.5*dt)),ph=this.ph*6.283,sw=Math.sin(ph);
  /* weight moves from one leg to the other; hips tip, the trunk answers */
  const sh=(Math.sin(t*.83*hv+s)*.75+Math.sin(t*.37*hv+s*3)*.45)*q;v[0]+=sh*.036;v[5]+=-sh*2.6;v[8]+=sh*3.4;v[1]-=Math.abs(sh)*.010;v[4]+=n1(t*.55,s)*5*q+sw*7*k*(1-r*.35);v[7]+=n1(t*.5,s+4)*4*q-sw*9*k*(1-r*.2);v[5]+=Math.cos(ph)*2.6*k;v[10]+=n1(t*.45,s+8)*6*q+sw*4*k;v[9]+=n1(t*.7,s+2)*2.5*q;v[6]+=n1(t*.9,s+1)*1.6*q;
  /* feet are never set exactly square, and every so often one is moved */
  if(!this.stq||t>this.stt){this.stt=t+1.6+Math.random()*3.2;const a=this.stq||[0,0,0,0];this.stq=Math.random()<.5?[(Math.random()-.35)*.07,(Math.random()-.5)*.13,a[2],a[3]]:[a[0],a[1],(Math.random()-.35)*.07,(Math.random()-.5)*.13]}if(!ref){v[26]+=this.stq[0]*q;v[28]+=this.stq[1]*q;v[29]+=this.stq[2]*q;v[31]+=this.stq[3]*q}
  /* heel first, then the toe */
  if(k>.05)for(let i=0;i<2;i++){const u=((this.ph+(i?.5:0))%1+1)%1,st=lerp(.60,.40,r);if(u<st*.16)v[34+i]-=lerp(15,5,r)*k*(1-u/(st*.16));else if(u>.90)v[34+i]-=lerp(15,5,r)*k*((u-.90)/.10)}
  if(ref)return;const S=(i,x,y,z,m)=>{v[i]=lerp(v[i],x,m);v[i+1]=lerp(v[i+1],y,m);v[i+2]=lerp(v[i+2],z,m)};
  if(!this.weapon){const big=clamp(this.l.mus-.9,0,.5)*.09+this.l.fat*.05;S(14,.045+big,-.500,.050-sw*.17*k,gd);S(20,.045+big,-.500,.050+sw*.17*k,gd);if(k>.05&&r<.5){v[15]+=Math.max(0,-sw)*.05*k*gd;v[21]+=Math.max(0,sw)*.05*k*gd}
    /* the two hands never do the same thing at the same time */
    const a=(1-gd)*(1-r);v[14]+=n1(t*1.5,s+11)*.030*a;v[15]+=n1(t*1.7,s+5)*.038*a;v[16]+=n1(t*1.3,s+7)*.045*a;v[20]+=n1(t*1.45,s+21)*.030*a;v[21]+=n1(t*1.65,s+15)*.038*a+.02*a;v[22]+=n1(t*1.35,s+17)*.045*a-.03*a;
    v[12]=clamp(lerp(v[12]+n1(t*1.1,s+31)*.22,.34,gd));v[13]=clamp(lerp(v[13]+n1(t*1.2,s+41)*.22,.34,gd));
    if(r>.02){/* running: elbows bent, fists drive from hip to chin */const a=sw*r;S(14,.05,-.20+Math.max(0,-a)*.17,.10-a*.30,r*.8);S(20,.05,-.20+Math.max(0,a)*.17,.10+a*.30,r*.8)}}}
Game.pose=function(w,dt){const g=w.rig;if(g.cap)g.ex=lerp(g.ex||0,clamp(w.dmg/120+(1-(w.stam??1))*.6+(w.state==='down'?.25:0)),1-Math.exp(-1.2*dt));P0.call(this,w,dt)};
})();
