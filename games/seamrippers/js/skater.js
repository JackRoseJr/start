// Skating simulation. Fixed 120 Hz step, no rendering, deterministic for replays.
// The board has a heading and a velocity of its own. Wheels hold the two together with as much grip as the floor
// gives them, so a hard turn at speed breaks away into a slide. Ramps load the legs, which can push back for speed.
// Ghosts saved before this version are run by skater3.js, the engine they were recorded with.
import * as THREE from 'three';
import { FEELS } from './world.js';
import { VARIAL,FLIPS,FLIP2,GRABS,GRINDS,LIPS,SPECIALS,SEQ } from './tricks.js';
const V=THREE.Vector3; const Y=new V(0,1,0);
export const DT=1/120; const G=23;
// how hard you have to ride into something solid, square on, before you go over. rails use a lower number
const SLAM=5,CELL=4;
// what each kind of rail costs you, in speed lost each second
const RAILMU={metal:.32,rope:.6,wood:.9,stone:1,plastic:.55,cloth:1.1};
// input bits
export const B={u:1,d:2,l:4,r:8,jump:16,flip:32,grab:64,grind:128,sl:256,sr:512,soft:1024,half:2048};
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
const wrap=a=>{while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a;};
const rot=(v,ax,a)=>v.applyAxisAngle(ax,a);
const signed=(a,b,ax)=>Math.atan2(new V().crossVectors(a,b).dot(ax),a.dot(b));
export const dirOf=b=>((b&B.u)?'u':(b&B.d)?'d':'')+((b&B.l)?'l':(b&B.r)?'r':'');

export class Skater{
  constructor(world,o={}){ this.w=world; this.o=o; const s=o.stats||[5,5,5,5,5]; this.s={pop:s[0],speed:s[1],air:s[2],bal:s[3],spin:s[4]}; this.turn=o.turn||1; this.baseSw=o.goofy?1:0; this.ev=[]; this.hit={n:new V(),p:new V()}; this.hit2={n:new V(),p:new V()}; this.seed=1; this.spawn(world.spawns[0]||{p:[0,0,0],a:0}); this.resetScore(); }
  rnd(){ this.seed=(this.seed*16807)%2147483647; return this.seed/2147483647; }
  resetScore(){ this.score=0; this.special=0; this.used={}; this.combo=null; this.bails=0; this.best=0; this.stats={air:0,grind:0,tricks:0,long:0}; }
  spawn(sp){ const p=Array.isArray(sp.p)?new V(...sp.p):sp.p.clone(); this.p=p; this.f=new V(Math.sin(sp.a||0),0,Math.cos(sp.a||0)); this.v=this.f.clone().multiplyScalar(sp.v||0); this.up=Y.clone(); this.vu=Y.clone(); this.st='ground'; this.sw=0; this.t=0; this.air=0; this.crouch=0; this.trick=null; this.grab=null; this.grabT=0; this.spin=0; this.spinV=0; this.vert=null; this.bal=0; this.balV=0; this.man=0; this.combo=null; this.prev=0; this.hist=[]; this.push=0; this.safe={p:p.clone(),f:this.f.clone()}; this.safeT=0; this.vl=9; this.glT=0; this.gliding=false; this.cool=0; this.lastGr=9; this.land=0; this.endT=0; this.bt=0; this.noPush=0; this.railHit=null; this.buf={flip:9,grab:9,grind:9,jump:9}; this.yawJump=0; this.pcTouched=new Set(); this.gapFrom=null; this.apex=p.y; this.launchY=p.y; this.tw=0; this.lipR=null; this.hang=0; this.tr=null; this.pawT=0; this.lean=0; this.slip=0; this.sliding=false; this.slT=0; this.slD=0; this.kap=0; this.load=1; this.sus=0; this.susV=0; this.lat=0; this.pit=0; this.mat=0; this.wob=0; this.mst=0; }
  emit(t,d){ this.ev.push({t,...d}); }
  get speed(){ return this.v.length(); }
  // --- scoring
  add(name,pts,o={}){ if(!this.combo)this.combo={l:[],pts:0,mult:0,t:0}; const key=o.key||name; const n=this.used[key]||0; const f=o.raw?1:[1,.75,.5,.35,.25,.15][Math.min(n,5)]; if(!o.raw)this.used[key]=n+1; const e={n:name,p:Math.round(pts*f),gap:!!o.gap,sp:!!o.sp}; this.combo.l.push(e); this.combo.pts+=e.p; if(!o.nomult)this.combo.mult++; this.stats.tricks++; this.emit('trick',{name,gap:o.gap,sp:o.sp}); return e; }
  more(p){ if(this.combo&&this.combo.l.length){ this.combo.l[this.combo.l.length-1].p+=p; this.combo.pts+=p; } }
  bank(){ const c=this.combo; if(!c)return; this.combo=null; const tot=Math.round(c.pts*Math.max(1,c.mult)); if(tot>0){ this.score+=tot; this.best=Math.max(this.best,tot); this.special=Math.min(1,this.special+tot/5200); this.emit('bank',{pts:tot,n:c.l.length,l:c.l,touched:[...this.pcTouched]}); } this.pcTouched.clear(); }
  drop(){ if(this.combo){this.emit('lost',{pts:Math.round(this.combo.pts*Math.max(1,this.combo.mult))});this.combo=null;} this.pcTouched.clear(); }
  get full(){ return this.special>=.995||this.hot; }
  // --- bail
  bail(why){ if(this.st==='bail')return; this.drop(); this.special=0; this.hot=false; this.bails++; this.st='bail'; this.bt=0; this.restT=0; this.why=why; this.trick=null; this.grab=null; this.man=0; this.vert=null; this.up.copy(Y); this.v.multiplyScalar(why==='wall'?.6:.82); if(this.v.y>4)this.v.y=4; if(why!=='tilt'&&why!=='trick'&&why!=='grab'&&why!=='sideways')this.v.y+=2.2; this.emit('bail',{why,speed:this.v.length()}); }
  // a tumbling plush: it bounces, slides down slopes and is slowed by whatever it lands on
  bailStep(dt){ this.bt+=dt; const v=this.v,p=this.p,w=this.w; v.y-=G*dt*(w.grav||1); const L=Math.hypot(v.x,v.z); if(L>.25){ const h=w.ray(p.x,p.y+.45,p.z,v.x/L,0,v.z/L,.42+L*dt,this.hit2); if(h&&h.n.y<.5){ const k=v.dot(h.n); if(k<0){ v.addScaledVector(h.n,-k*1.38); if(k<-3)this.emit('thud',{s:-k}); } } }
    p.addScaledVector(v,dt); const h=w.ray(p.x,p.y+.7,p.z,0,-1,0,.72-Math.min(0,v.y*dt),this.hit); if(h&&p.y<=h.p.y+.02){ p.y=h.p.y+.01; const n=h.n,k=v.dot(n); let N=G*n.y*dt; if(k<0){ const e=k<-3?.34:0; v.addScaledVector(n,-k*(1+e)); N+=-k*.35; if(k<-3)this.emit('thud',{s:-k}); } const t=v.clone().addScaledVector(n,-v.dot(n)),s=t.length(); if(s>1e-4){ const f=FEELS[h.m||0]; const d=Math.min(s,N*(.42+.16*f[0])); v.addScaledVector(t,-d/s); } if(h.s===13&&k<-2)v.y=Math.max(v.y,-k*.8); this.gnd=1; if(n.y>.9&&v.length()<1.1)this.restT+=dt; } else this.gnd=0;
    if(p.y<w.kill||(w.bounds&&this.bt>2.6)||this.bt>2.6){ this.respawn(); return; } if(this.restT>.32&&this.bt>.95)this.rise(); }
  // riding straight into something solid: the board stops, the plush does not
  slam(n,im){ const v=this.v; this.bail('wall'); if(this.o.soft)return; v.addScaledVector(n,im*.9); v.y=Math.max(v.y,1.6+Math.min(1.8,im*.16)); this.emit('thud',{s:im}); }
  // rails are thin, so they are checked by which side of the line you were on a moment ago
  trip(x0,z0){ if(this.o.soft||this.vert||this.lastGr<.35||this.cool>.05)return; const p=this.p,v=this.v,air=this.st==='air'; if(air&&((this.bits&B.grind)||this.buf.grind<.3))return; const l=this.w.rgrid.get(Math.floor(p.x/CELL)*4096+Math.floor(p.z/CELL)); if(!l)return;
    for(const [r,j] of l){ if(r.inn||r.inns||(r.w>=0&&r.w!==this.w.flip))continue; const s=r.seg[j],h=Math.hypot(s.d.x,s.d.z); if(h<.35)continue; const nx=-s.d.z/h,nz=s.d.x/h; const a=(x0-s.a.x)*nx+(z0-s.a.z)*nz,b=(p.x-s.a.x)*nx+(p.z-s.a.z)*nz; if(a*b>0||a===b)continue; const k=a/(a-b),cx=x0+(p.x-x0)*k,cz=z0+(p.z-z0)*k; const t=((cx-s.a.x)*s.d.x+(cz-s.a.z)*s.d.z)/(h*h); if(t<-.04||t>s.l+.04)continue; const dy=s.a.y+s.d.y*t-p.y; if(dy<(air?.30:.17)||dy>.98)continue;
      const sg=a>=0?1:-1,im=-(v.x*nx+v.z*nz)*sg; if(im<=0)continue; p.x=cx+nx*sg*.12; p.z=cz+nz*sg*.12; if(im>3.4&&!this.o.noSlam){ this.bail('rail'); v.x+=nx*sg*im*.55; v.z+=nz*sg*im*.55; v.y=Math.max(v.y,dy<.6?3.2:1.6); this.emit('clang',{s:im}); this.emit('thud',{s:im}); } else { v.x+=nx*sg*im*1.25; v.z+=nz*sg*im*1.25; this.emit('bump',{s:im}); } return; } }
  // stand up where you fell if there is room, otherwise go back to the last good spot
  rise(){ const p=this.p,w=this.w; let ok=true; const h=w.ray(p.x,p.y+.8,p.z,0,-1,0,1.4,this.hit); if(!h||h.n.y<.97||h.s>=13)ok=false; else for(const [x,z] of [[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]]){ const q=w.ray(p.x+x,h.p.y+.9,p.z+z,0,-1,0,1.4,this.hit2); if(!q||Math.abs(q.p.y-h.p.y)>.3){ok=false;break;} } if(ok){ const y=h.p.y; let best=null,bd=-1; const a0=Math.atan2(this.f.x,this.f.z); for(let i=0;i<8;i++){ const a=a0+[0,.785,-.785,1.571,-1.571,2.356,-2.356,3.1416][i]; const q=w.ray(p.x,y+.45,p.z,Math.sin(a),0,Math.cos(a),7,this.hit2); const d=(q&&q.n.y<.4?q.t:7)-i*.35; if(d>bd){bd=d;best=a;} } this.safe.p.set(p.x,y,p.z); this.safe.f.set(Math.sin(best),0,Math.cos(best)); } this.near0=ok; this.respawn(ok); }
  respawn(near){ const s=this.safe,sc=this.score,used=this.used,hot=this.hot; const keep={score:sc,used,special:this.special,bails:this.bails,best:this.best,stats:this.stats,seed:this.seed}; this.spawn({p:s.p,a:Math.atan2(s.f.x,s.f.z)}); Object.assign(this,keep); this.emit('respawn',{near:!!near}); }
  // --- main step
  step(bits){ const dt=DT; const pr=this.prev,dn=bits&~pr; this.prev=bits; this.t+=dt; this.cool-=dt; this.lastGr+=dt; this.land=Math.max(0,this.land-dt*4); for(const k in this.buf)this.buf[k]+=dt;
    const dirs=dn&15; if(dirs){for(const k of ['u','d','l','r'])if(dirs&B[k]){this.hist.push([k,this.t]);if(this.hist.length>5)this.hist.shift();}}
    for(const k of ['flip','grab','grind','jump'])if(dn&B[k])this.buf[k]=0;
    this.rel=(pr&B.jump)&&!(bits&B.jump); this.relT=this.rel?0:(this.relT??9)+dt; this.bits=bits; this.dn=dn;
    if(this.special>0&&!this.combo&&this.st!=='bail')this.special=Math.max(0,this.special-dt*(this.full?.03:.022)); this.hot=this.special>.995||(this.hot&&this.special>.02);
    const st=this.st; const hv0=st==='bail'?0:Math.atan2(this.v.x,this.v.z); const x0=this.p.x,z0=this.p.z; if(st==='ground')this.ground(dt);else if(st==='air')this.airStep(dt);else if(st==='grind')this.grindStep(dt);else if(st==='lip')this.lipStep(dt);else if(st==='wall')this.wallStep(dt);else this.bailStep(dt);
    if(this.p.y<this.w.kill&&this.st!=='bail'){this.drop();this.special=0;this.bails++;this.emit('fell',{});this.respawn();}
    if((st==='ground'||st==='air')&&(this.st==='ground'||this.st==='air'))this.trip(x0,z0);
    this.fence(); if(this.w.bumps.length&&this.st!=='bail')this.bumpers(); if(this.w.fans.length)this.updraft(dt);
    const k=1-Math.exp(-dt*(this.st==='air'?7:18)); this.vu.lerp(this.up,k).normalize();
    // the legs are a spring: load squashes it, and it pushes back
    if(this.st!=='ground'){ this.load=this.st==='air'?0:1; this.slip=0; this.sliding=false; this.kap=0; this.pit*=Math.exp(-dt*9); } this.wob=Math.max(0,this.wob-dt*1.6); const tg=clamp((this.load-1)*.2,-.22,.85); this.susV+=((tg-this.sus)*250-this.susV*19)*dt; this.sus=clamp(this.sus+this.susV*dt,-.3,1.15);
    let w=wrap(Math.atan2(this.v.x,this.v.z)-hv0); if(this.st==='bail'||this.st==='lip'||Math.abs(w)>.3)w=0; const la=clamp(w/dt*Math.hypot(this.v.x,this.v.z),-60,60); this.lat+=(la-this.lat)*(1-Math.exp(-dt*11)); }
  // trampolines keep a combo going
  bounce(vy){ this.up.copy(Y); this.crouch=0; const T=(this.bits&B.jump)?1.22:1; this.v.y=0; this.st='ground'; this.launch(false); this.v.y=Math.min(17,vy*T); this.p.y+=.04; this.airT=[]; this.add('Bounce',80,{key:'bounce'}); this.emit('bounce',{}); }
  updraft(dt){ const p=this.p; for(const f of this.w.fans){ if(f.w>=0&&f.w!==this.w.flip)continue; const dx=p.x-f.p.x,dz=p.z-f.p.z; if(dx*dx+dz*dz>f.r*f.r||p.y<f.p.y-.5||p.y>f.p.y+f.h)continue; const k=1-Math.max(0,(p.y-f.p.y)/f.h-.6)*1.6; if(this.st==='ground'&&this.up.y>.7&&!this.man){ this.st='ground'; this.launch(false); this.v.y=Math.max(this.v.y,3.4); this.airT=[]; this.emit('updraft',{}); } if(this.st==='air'){ if(this.v.y<12)this.v.y+=(f.pw*1.55*k+(this.v.y<0?16:0))*dt; const q=Math.exp(-1.7*dt); this.v.x*=q; this.v.z*=q; } } }
  // pinball bumpers: kick outward and up, and count as a trick
  bumpers(){ const p=this.p; for(const b of this.w.bumps){ const dx=p.x-b.p.x,dz=p.z-b.p.z,d=Math.hypot(dx,dz); if(d>b.r+.3||p.y>b.p.y+b.h||p.y<b.p.y-.4)continue; const nx=d>.01?dx/d:1,nz=d>.01?dz/d:0; const v=this.v; const sp=Math.max(9.5,Math.hypot(v.x,v.z)*.95); const dot=v.x*nx+v.z*nz; let x=v.x-2*Math.min(0,dot)*nx,z=v.z-2*Math.min(0,dot)*nz; const l=Math.hypot(x,z)||1; x=x/l*.45+nx;z=z/l*.45+nz; const m=Math.hypot(x,z)||1; p.x=b.p.x+nx*(b.r+.34);p.z=b.p.z+nz*(b.r+.34); v.set(x/m*sp,6.2,z/m*sp); const T=this.airT||[]; this.up.copy(Y); this.crouch=0; this.vert=null; this.st='ground'; this.launch(false); this.f.set(v.x,0,v.z).normalize(); this.v.y=6.2; this.airT=T.slice(0,0); this.add('Bumper',150,{key:'bumper'}); this.emit('bumper',{i:b.i}); return; } }
  // keep riders inside the level, and catch falls into nothing quickly
  fence(){ const p=this.p,v=this.v,w=this.w; let b=w.bounds; if(w.lane){ const l=w.lane; for(let i=0;i<l.length-1;i++){ const a=l[i],c=l[i+1]; if(p.z>=a[0]&&p.z<=c[0]){ const t=(p.z-a[0])/(c[0]-a[0]||1),x=a[1]+(c[1]-a[1])*t,h=a[2]+(c[2]-a[2])*t; b=[x-h,-1e4,x+h,1e4]; break; } } }
    if(b){ if(p.x<b[0]){p.x=b[0];if(v.x<0)v.x*=-.35;} if(p.x>b[2]){p.x=b[2];if(v.x>0)v.x*=-.35;} if(p.z<b[1]){p.z=b[1];if(v.z<0)v.z*=-.35;} if(p.z>b[3]){p.z=b[3];if(v.z>0)v.z*=-.35;} }
    if(this.st==='air'&&v.y<-6&&!w.ray(p.x,p.y+1,p.z,0,-1,0,60,this.hit2)){ this.voidT=(this.voidT||0)+DT; if(this.voidT>.5){ this.voidT=0; this.drop(); this.special=0; this.hot=false; this.bails++; this.emit('fell',{}); this.respawn(); } } else this.voidT=0; }
  seqHit(kind){ const q=SEQ[kind],h=this.hist; if(h.length<2)return false; const a=h[h.length-2],b=h[h.length-1]; return a[0]===q[0]&&b[0]===q[1]&&this.t-a[1]<.75; }
  spec(kind){ if(!this.full)return null; const l=this.o.specials||['tumble','belly']; const id=l.find(i=>SPECIALS[i].kind===kind); return id&&this.seqHit(kind)?SPECIALS[id]:null; }
  touch(pc){ if(pc>=0)this.pcTouched.add(pc); }
  ground(dt){ const b=this.bits,w=this.w; const v=this.v,up=this.up; const raw=(((b&B.r)?1:0)-((b&B.l)?1:0))*(b&B.soft?.34:b&B.half?.66:1); // weight takes a moment to shift from edge to edge
    this.lean+=(raw-this.lean)*(1-Math.exp(-dt*(raw?17:21))); if(Math.abs(this.lean)<.004)this.lean=0; const tx=this.lean; let sp=v.length(); const flat=up.y>.86; const down=b&B.d,fl=FEELS[this.mat]||FEELS[0];
    if(b&B.jump)this.crouch=Math.min(1,this.crouch+dt*2.6);
    // gravity along the surface
    const gt=new V(0,-G,0); gt.addScaledVector(up,G*up.y); v.addScaledVector(gt,dt*(flat?.8:this.surfId===11?.25:.42));
    const wet=this.w.wetK&&flat?this.w.wetK:0; const top=(12.2+this.s.speed*.42+wet*1.3)*(this.hot?1.12:1)*(b&B.jump?1.08:1)*(flat?fl[2]:1); sp=v.length();
    if(flat&&!this.man){ if(down){ if(sp>2.2&&!raw)v.multiplyScalar(Math.exp(-(2.1*(.45+.55*fl[0])-wet*.7)*dt)); this.push=0; } else if(sp<top&&!this.sliding){ const a=((b&B.u)?10.8:7.7)*(1-sp/top*.75); if(sp<.2)v.addScaledVector(this.f,a*dt*4);else v.addScaledVector(v.clone().normalize(),a*dt); this.push+=dt; } else this.push=0; } else this.push=0;
    // pumping: push against a curve while it presses on you and it gives the work back as speed
    if((b&B.u)&&!flat&&this.kap>.03&&sp>3&&sp<top*1.2){ v.multiplyScalar(1+Math.min(4.2,this.kap*sp*sp*.115)*dt/sp); this.pump=1; } else this.pump=0;
    v.multiplyScalar(Math.exp(-((flat?.046-wet*.025+fl[1]:.02)+(sp>top?.32:0))*dt)); sp=v.length(); if(sp>25){v.multiplyScalar(25/sp);sp=25;}
    // steering turns the board. The wheels then drag the direction of travel round after it, as hard as the floor allows
    const N=Math.max(G*.8,G*up.y+Math.max(0,this.kap)*sp*sp); this.load=clamp((G*up.y+this.kap*sp*sp)/G,-.2,4.5); let kick=0;
    if(sp>.35){ const d=v.clone().multiplyScalar(1/sp); let sl=signed(this.f,d,up); if(Math.abs(sl)>Math.PI/2+.12){ this.f.negate(); this.flipSw(); sl=signed(this.f,d,up); }
      kick=down&&flat&&Math.abs(tx)>.3&&sp>4.4&&!this.man?1:0; const rate=(kick?5.6:down&&flat?4.3:2.42)*this.turn*(this.man?.5:1)*clamp(sp/5,.35,1)*(sp>15?.84:1); let a=-tx*rate*dt; const lead=-sl*Math.sign(-tx); if(kick){ if(lead>1.18)a=0; } else if(lead>.5&&a){ const li=1.95*fl[0]*(1-wet*.42)*N/sp*dt; a=Math.sign(a)*Math.min(Math.abs(a),li*.96); } if(a){ rot(this.f,up,a); sl-=a; }
      const mu=1.95*fl[0]*(1-wet*.42)*(kick?.56:1); const lim=mu*N/Math.max(sp,1.5)*dt; const c=clamp(-sl,-lim,lim); rot(v,up,c); const rest=sl+c; this.slip=rest; const ar=Math.abs(rest); if(ar>.02){ const dec=Math.min(sp*.6,mu*N*Math.sin(Math.min(ar,1.5))*.42*dt); v.multiplyScalar(1-dec/sp); sp=v.length(); } this.sliding=ar>.34&&sp>3.6;
      this.f.addScaledVector(up,-this.f.dot(up)).normalize(); }
    else { this.slip=0; this.sliding=false; if(tx)rot(this.f,up,-tx*2.8*dt); if(sp>.02&&sp<=.35){ const q=v.dot(this.f); v.lerp(this.f.clone().multiplyScalar(Math.abs(q)),Math.min(1,dt*14)); } }
    this.tw=tx;
    if(kick&&this.combo&&!this.slN)this.combo.t=Math.min(this.combo.t,0);
    if(this.sliding&&flat){ if(this.slT===0)this.emit('slide',{}); this.slT+=dt; this.slD+=sp*dt; if(this.slT>.3&&!this.slN&&sp>4){ this.slN=1; this.add('Power slide',120,{key:'pslide'}); } if(this.slN&&this.combo){ this.combo.t=-.3; this.more(70*dt); } } else if(this.slT>0){ this.slT-=dt*4; if(this.slT<=0){ this.slT=0; this.slN=0; this.slD=0; } }
    // walls ahead
    sp=v.length(); if(sp>.05){ const d=v.clone().multiplyScalar(1/sp); const o=this.p.clone().addScaledVector(up,.34); const h=w.ray(o.x,o.y,o.z,d.x,d.y,d.z,sp*dt+.42,this.hit2);
      if(h&&h.n.dot(up)<.45){ const im=-v.dot(h.n); if(im>0){
          if(im>(this.o.soft?15.5:SLAM)&&!this.o.noSlam){ this.slam(h.n,im); return; } const flatN=h.n.clone().addScaledVector(up,-h.n.dot(up)).normalize(); const k=im/Math.max(sp,.01); v.addScaledVector(flatN,im); v.multiplyScalar(1-.22*k*k); v.addScaledVector(flatN,im*(im>5?.34:.10)); const q=v.length(); if(q>.3){ if(v.dot(this.f)<-.1*q)this.flipSw(); this.f.copy(v).multiplyScalar(1/q); } this.susV+=Math.min(3,im*.2); this.slip=0; if(im>3){ this.wob=Math.min(1,im*.07); this.emit('bump',{s:im}); } this.man=0; } } }
    const np=this.p.clone().addScaledVector(v,dt); const h=w.ray(np.x+up.x*.7,np.y+up.y*.7,np.z+up.z*.7,-up.x,-up.y,-up.z,1.25,this.hit);
    // ollie
    let olly=this.rel&&this.crouch>0; if(this.pend){this.pend=0;if(!olly&&!(b&B.jump)){olly=true;this.crouch=.3;}} if(!(b&B.jump)&&!olly)this.crouch=0;
    if(olly){ this.ollie(dt); return; }
    if(!h){ this.p.copy(np); this.launch(false); return; }
    const gap=h.t-.7,conv=v.dot(h.n),dn=h.n.dot(up); if((gap>.03&&conv>1.5)||gap>.42){ this.p.copy(np); this.launch(false); return; }
    if(dn<.5){ const im=-conv; if(im>0){v.addScaledVector(h.n,im);} }
    { const an=Math.acos(clamp(dn,-1,1)),ds=Math.max(.02,sp*dt),c=conv<0?1:-1; const kk=clamp(c*an/ds,-1.2,1.2); this.kap+=((sp>1?kk:0)-this.kap)*(1-Math.exp(-dt*26)); if(dn<.985&&conv<-.6)this.susV+=Math.min(5,-conv*.34); }
    // the edge of a rug, a book, a paving slab: the wheels knock up over it, and it costs a little speed
    if(gap<-.022&&up.y>.96&&h.n.y>.96&&sp>1){ const e=-gap; v.multiplyScalar(1-Math.min(.22,e*.5)); this.susV+=e*17; this.pit=-Math.min(.34,e*1.9); this.emit('step',{e}); }
    this.p.copy(h.p); this.up.copy(h.n); this.mat=h.m||0; this.f.addScaledVector(h.n,-this.f.dot(h.n)).normalize(); const s0=v.length(); v.addScaledVector(h.n,-v.dot(h.n)); const s1=v.length(); if(s1>.01&&dn>.8)v.multiplyScalar(s0/s1); this.surfId=h.s; this.pcOn=h.pc;
    // front and back wheels find their own height, which tips the board over edges and bumps
    if((++this.mst&1)===0){ const n=h.n,o=(k)=>{ const x=this.p.x+this.f.x*k+n.x*.4,y=this.p.y+this.f.y*k+n.y*.4,z=this.p.z+this.f.z*k+n.z*.4; const q=w.ray(x,y,z,-n.x,-n.y,-n.z,.62,this.hit2); return q?.4-q.t:-.16; }; const a=o(.3),c=o(-.3); const want=clamp(Math.atan2(c-a,.6),-.42,.42); this.pit+=(want-this.pit)*.42; }
    // revert: a quick turn as you come off a ramp keeps the combo alive long enough to manual
    this.vl+=dt; if(this.o.revert&&this.vl<.42&&(this.dn&(B.sl|B.sr))&&this.combo){ this.vl=9; this.flipSw(); this.yawJump-=Math.PI*2; this.add('Revert',100,{key:'revert'}); this.combo.t=-.75; this.emit('revert',{}); }
    // manual
    if(!this.man&&up.y>(this.combo&&this.combo.t<0?.55:.86)){ const hh=this.hist; if(hh.length>1){ const a=hh[hh.length-2],c=hh[hh.length-1]; if(this.t-c[1]<.34&&c[1]-a[1]<.44&&((a[0]==='u'&&c[0]==='d')||(a[0]==='d'&&c[0]==='u'))&&this.cool<0){ this.man=c[0]==='d'?-1:1; this.bal=0; this.balV=(this.rnd()-.5)*.16+this.lean*.1; this.manT=0; this.add(this.man<0?'Manual':'Nose manual',100,{key:'manual'}); this.hist.length=0; } } }
    if(this.man){ this.manT+=dt; { const gs=-G*this.f.y*up.y; this.balV+=clamp(gs,-9,9)*.012*dt*60*.12; } this.balance(dt,((b&B.u)?1:0)-((b&B.d)?1:0),1.0); this.more(1.4*dt*60*.6|0); this.combo&&(this.combo.t=0); { this.pawT-=dt; if(this.pawT<=0&&this.buf.flip<.12){ this.buf.flip=9; this.pawT=.55; this.add('Paw flip',180,{key:'pawflip'}); this.trick={n:'Paw flip',t:.42,k:0,roll:1,ground:1}; this.balV+=(this.rnd()-.5)*1.1; this.emit('flip',{}); } else if(this.pawT<=0&&this.buf.grab<.12){ this.buf.grab=9; this.pawT=.6; this.add('Heel turn',150,{key:'heelturn'}); this.flipSw(); this.man=-this.man; this.balV+=(this.rnd()-.5)*1.3; this.emit('revert',{}); } } if(this.trick){this.trick.k+=dt/this.trick.t;if(this.trick.k>=1)this.trick=null;} if(this.manT>.12&&this.buf.grind<.1){this.buf.grind=9;this.man=0;this.combo&&(this.combo.t=0);this.emit('down',{});} if(sp<1.2||up.y<.5){this.man=0;} if(Math.abs(this.bal)>=1){ this.bail('manual'); return; } }
    else { if(this.trick)this.trick=null; if(this.combo){ this.combo.t+=dt; if(this.combo.t>.16)this.bank(); } }
    // moving belts carry you
    const tt=h.s>=60&&this.w.tops[h.s-60]; if(tt){ const om=tt.om*(this.w.flip?this.w.spinUp||1:1),rx=this.p.x-tt.x,rz=this.p.z-tt.z; this.p.x+=om*rz*dt; this.p.z-=om*rx*dt; rot(this.f,Y,om*dt); rot(v,Y,om*dt); }
    if(h.s===13){ this.bounce(9.4); return; }
    const bl=h.s>=20&&h.s<60&&this.w.belts[h.s-20]; if(bl){ this.p.x+=bl.x*dt; this.p.z+=bl.z*dt; v.x+=bl.x*dt*.9; v.z+=bl.z*dt*.9; }
    if(up.y<-.15&&v.length()<6.5){ this.p.addScaledVector(up,.3); this.up.copy(Y).multiplyScalar(1); this.st='air'; this.vert=null; this.air=0; this.airT=[]; this.spin=0; this.spinV=0; this.trick=null; this.grab=null; this.f.set(v.x,0,v.z); if(this.f.lengthSq()<.01)this.f.set(0,0,1); this.f.normalize(); this.launchY=this.p.y; this.from=this.p.clone(); return; }
    // safe spot memory
    this.safeT+=dt; if(this.safeT>.4&&flat&&up.y>.98&&!this.man&&sp>2){ this.safeT=0; const a=this.p; let ok=true; for(const [x,z] of [[1.2,0],[-1.2,0],[0,1.2],[0,-1.2]]){const q=w.ray(a.x+x,a.y+.8,a.z+z,0,-1,0,1.2,this.hit2);if(!q||Math.abs(q.p.y-a.y)>.3)ok=false;} if(ok){this.safe.p.copy(a);this.safe.f.copy(this.f);} } }
  flipSw(){ this.sw^=1; this.yawJump+=Math.PI; this.emit('switch',{}); }
  ollie(dt){ const c=this.crouch; this.crouch=0; const J=(6.6+this.s.pop*.27)*(.72+.28*Math.min(1,c*1.6))*(this.hot?1.08:1); const up=this.up; const b=this.bits;
    if(up.y<.55&&this.v.y>.5){ this.v.y+=J*.42*(.7+this.s.air*.06); this.launch(true); }
    else { const d=up.clone().lerp(Y,.65).normalize(); const vn=this.v.dot(up); if(vn<0)this.v.addScaledVector(up,-vn); this.v.addScaledVector(d,J); this.p.addScaledVector(up,.05); this.launch(true); }
    this.emit('ollie',{s:J}); { const q=this.hist,n=q.length; if(n>1&&q[n-1][0]==='u'&&q[n-2][0]==='u'&&this.t-q[n-2][1]<.75){ this.v.y+=1.5; this.hist.length=0; this.airT.push(this.add('Boneless',150,{key:'boneless'})); this.emit('boneless',{}); return; } } if((b&B.u)&&!this.vert)this.nol=1; }
  launch(oll){ this.st='air'; this.air=0; this.man=0; this.tr=null; this.trick=null; this.grab=null; this.spin=0; this.spinV=0; this.airT=[]; this.glT=0; this.gliding=false; this.oll=oll; this.launchY=this.p.y; this.apex=this.p.y; this.nol=0; this.from=this.p.clone(); this.crouch=0; const up=this.up; if(this.combo)this.combo.t=0;
    if(up.y<(oll?.56:.32)&&this.v.y>1.6){ const n=new V(up.x,0,up.z).normalize(); if(oll&&(this.bits&B.u)&&(this.bits&(B.jump))===0&&this.near(1.6)){ this.vert=null; this.v.addScaledVector(n,-5.2-this.v.dot(n)); this.up.copy(Y); this.auto=0; return; } this.vert={n,t:0,T:Math.max(.35,2*this.v.y/(G*(this.w.grav||1))),turn:0}; this.v.addScaledVector(n,-this.v.dot(n)); this.p.addScaledVector(n,.1); this.up.copy(n); const s=this.v.dot(new V().crossVectors(n,Y)); this.vert.dir=s>=0?1:-1; this.vert.vy=this.v.y; }
    else { this.vert=null; } }
  near(d){ const r=this.w.nearRail(this.p,d); return r&&(r.r.inn||r.r.inns); }
  dirKey(){ return dirOf(this.bits); }
  // over the top: find somewhere to come down behind the lip, then turn the whole flight round to suit it
  transfer(){ const n=this.vert.n,p=this.p,v=this.v,w=this.w,g=G*(w.grav||1)*(1.0-this.s.air*.012),out={n:new V(),p:new V()}; let best=null; for(let d=.7;d<9;d+=.35){ const h=w.ray(p.x-n.x*d,p.y+2.2,p.z-n.z*d,0,-1,0,16,out); if(!h)continue; const y=h.p.y,s=-h.n.dot(n); if(w.bounds&&(h.p.x<w.bounds[0]+.4||h.p.x>w.bounds[2]-.4||h.p.z<w.bounds[1]+.4||h.p.z>w.bounds[3]-.4))break; const q=v.y*v.y+2*g*(p.y-y); if(q<0)continue; const T=(v.y+Math.sqrt(q))/g; if(T<.32)continue; const need=d/T; if(need>11)break; if(s>.45&&h.n.y<.8){ best={d,T,steep:1,y}; break; } if(!best&&h.n.y>.9&&d>1.1&&d<4.5)best={d,T,steep:0,y}; else if(best&&!best.steep&&h.n.y>.9&&d<4.5&&y<best.y-.8)best={d,T,steep:0,y}; }
    if(!best)return false; const c=w.ray(p.x,p.y+.6,p.z,-n.x,0,-n.z,Math.min(best.d,2.2),out); if(c)return false; this.tr={n:n.clone(),t:0,T:best.T*.94,sp:(best.d+(best.steep?.25:0))/best.T,steep:best.steep,a:0,ax:new V().crossVectors(n,Y).normalize()}; this.vert=null; this.f.copy(Y); this.up.copy(n); this.airT.push(this.add('Transfer',400,{key:'transfer'})); this.emit('transfer',{}); return true; }
  trStep(dt){ const r=this.tr,v=this.v; r.t+=dt; const q=clamp(r.t/r.T,0,1),e=q*q*(3-2*q)*(r.steep?Math.PI*.96:Math.PI/2); const da=e-r.a; r.a=e; rot(this.up,r.ax,da); rot(this.f,r.ax,da); const h=-v.dot(r.n); v.addScaledVector(r.n,-(r.sp-h)*Math.min(1,dt*10)); if(q>=1){ this.tr=null; if(r.steep){ const m=r.n.clone().negate(); this.vert={n:m,t:9,T:1,turn:Math.PI,dir:1}; this.v.addScaledVector(m,-this.v.dot(m)*.75); this.up.copy(m); this.f.set(0,-1,0); } else { this.up.copy(Y); this.f.copy(r.n).negate(); } } }
  airStep(dt){ const b=this.bits,w=this.w,v=this.v; this.air+=dt; const up=this.up; { if(this.vert&&!this.tr&&this.vert.t>.06&&this.vert.t<this.vert.T*1.2&&this.buf.jump<.1){ this.buf.jump=9; this.transfer(); } if(!this.vert&&!this.tr&&(w.wx||w.wz)){ const k=(this.gliding?.75:.16)*dt; v.x+=w.wx*k; v.z+=w.wz*k; } }
    if(b&B.jump)this.crouch=Math.min(1,this.crouch+dt*2.6);else this.crouch=0;
    // spins
    const tx=this.gliding?0:(((b&B.sr)||(b&B.r&&!this.trick))?1:0)-(((b&B.sl)||(b&B.l&&!this.trick))?1:0); const sr=(6.1+this.s.spin*.34)*(this.grab?1.16:1)*(1+.10*Math.min(1,this.crouch))*(this.hot?1.1:1); const tgt=-tx*sr; this.spinV+=(tgt-this.spinV)*Math.min(1,dt*(tx?9.5:tx===0&&Math.abs(this.spinV)>2?9:13)); const da=this.spinV*dt; this.spin+=da; rot(this.f,up,da);
    if(this.tr)this.trStep(dt); else if(this.vert){ this.vert.t+=dt; const q=clamp(this.vert.t/(this.vert.T*.9),0,1); const e=q*q*(3-2*q)*Math.PI*this.vert.dir; rot(this.f,up,e-this.vert.turn); this.vert.turn=e; }
    else { // level out, then settle to nearest valid heading
      const q=new V().crossVectors(up,Y); const l=q.length(); if(l>1e-3){const a=Math.min(Math.asin(Math.min(1,l)),2.6*dt);q.multiplyScalar(1/l);rot(up,q,a);rot(this.f,q,a);up.normalize();} }
    this.f.addScaledVector(up,-this.f.dot(up)).normalize();
    if(!tx&&!this.tr){ const hv=this.vert?new V(0,this.vert.t>this.vert.T*.45?-1:1,0):new V(v.x,0,v.z); if(this.vert&&this.vert.t<this.vert.T*.45){}else if(hv.lengthSq()>1){ hv.addScaledVector(up,-hv.dot(up)); if(hv.lengthSq()>.5){hv.normalize(); let e=signed(this.f,hv,up); if(Math.abs(e)>Math.PI/2)e=wrap(e-Math.PI); if(Math.abs(e)<1.15&&(!this.vert||v.y<1)){const a=clamp(e,-3.4*dt,3.4*dt);rot(this.f,up,a);this.spin+=a;}} } }
    // gravity
    const gl=this.o.glide&&!this.vert&&!this.tr&&!this.trick&&!this.grab&&this.air>.22&&(b&B.jump)&&(b&B.u)&&v.y<1.5&&this.glT<1.5; if(gl){ if(!this.gliding)this.emit('glide',{}); this.glT+=dt; v.y+=(Math.max(v.y,-2.6)-v.y)*Math.min(1,dt*9)+G*dt*.9*(w.grav||1); const hv=Math.hypot(v.x,v.z); const sg=((b&B.r)?1:0)-((b&B.l)?1:0); if(sg){rot(v,Y,-sg*2.1*dt);rot(this.f,up,-sg*2.1*dt);} if(hv>.5&&hv<13){v.x+=v.x/hv*4*dt;v.z+=v.z/hv*4*dt;} if(this.combo)this.more(90*dt); } this.gliding=gl;
    v.y-=G*dt*(w.grav||1)*(this.vert?(.93-this.s.air*.018):(1.02-this.s.air*.012)); this.apex=Math.max(this.apex,this.p.y);
    // tricks
    if(this.trick){ this.trick.k+=dt/this.trick.t; if(this.trick.k<.45&&this.buf.flip<.05&&FLIP2[this.trick.n]&&!this.trick.sp){ const q=FLIP2[this.trick.n]; const e=this.trick.e; this.buf.flip=9; if(e){e.n=q.n;this.combo.pts+=q.p-e.p;e.p=q.p;} this.trick={...q,k:this.trick.k*this.trick.t/q.t,e}; this.emit('flip',{}); } else if(this.trick.k>=1)this.trick=null; }
    // flip and grab together, in either order and near enough at once, is the rider's own move
    if(this.o.sig){ const S=this.o.sig.air,T=this.trick,g=this.grab; const f=T&&!T.sp&&!T.sig&&T.k*T.t<.2&&this.buf.grab<.2,h=g&&!g.sp&&this.grabT<.2&&this.buf.flip<.2; if(f||h){ const e=f?T.e||this.airT[this.airT.length-1]:g.e; if(e&&this.combo){ this.used[S.n]=(this.used[S.n]||0)+1; const p=Math.round(S.p*(this.sw?1.2:1)*[1,.75,.5,.35,.25,.15][Math.min(this.used[S.n]-1,5)]); this.combo.pts+=p-e.p; e.p=p; e.n=(this.sw?'Switch ':'')+S.n; } this.grab=null;this.grabDone=1;this.buf.grab=this.buf.flip=9; this.trick={...S,k:0,e,sig:S}; this.emit('trick',{name:S.n}); this.emit('flip',{sp:true}); } }
    if(!this.trick&&!this.grab&&this.air>.04){ if(this.buf.flip<.18){ this.buf.flip=9; const s=this.spec('flip'); const f=s||(this.dirKey()==='l'?VARIAL:FLIPS[this.dirKey()])||FLIPS['']; const e=this.add((this.sw?'Switch ':'')+f.n,f.p*(this.sw?1.2:1),{key:f.n,sp:!!s}); e.n=e.n; this.trick={...f,k:0,e:this.sw?null:e,sp:!!s}; this.airT.push(e); this.emit('flip',{sp:!!s}); }
      else if(this.buf.grab<.18||(b&B.grab&&this.air>.1&&!this.grabDone)){ this.buf.grab=9; const s=this.spec('grab'); const g=s||GRABS[this.dirKey()]||GRABS['']; const e=this.add(g.n,g.p,{sp:!!s}); this.grab={...g,sp:!!s,e}; this.grabT=0; this.airT.push(e); this.emit('grab',{sp:!!s}); } }
    if(this.grab){ this.grabT+=dt; if(this.grabT>.2)this.more((this.grab.sp?22:7)*dt*60*.5); if(!(b&B.grab)&&this.grabT>.18){this.grab=null;this.grabDone=0;} }
    // grind, lip, wallride
    if((b&B.grind||this.buf.grind<.15)&&this.cool<0&&!(this.tr&&this.tr.t<.12)&&!(this.trick&&this.trick.k<.55)){ const r=w.nearRail(this.p,v.y>5?.7:1.25); if(r){ const s=r.r.seg[r.j]; const inn=r.r.inns?this.innAt(r.r,r.s):r.r.inn; const along=Math.abs(v.dot(s.d)); if(this.vert&&inn&&along<v.length()*.5+1&&v.y>-15&&this.p.y>=s.a.y-.7){ if(v.y<7||this.air>.035){ this.enterLip(r,inn); return; } } else if(v.y<7.5){ this.enterGrind(r,inn); return; } } }
    // motion
    const L=v.length(); const hx=Math.hypot(v.x,v.z);
    if(this.vert){ const n=this.vert.n; this.p.addScaledVector(v,dt); // look for the wall to come back to
      const o=this.p; const h=w.ray(o.x+n.x*.7,o.y,o.z+n.z*.7,-n.x,0,-n.z,2.4,this.hit); if(h&&v.y<.5&&h.n.y<.75){ const g=h.t-.7; if(g<.16+(-v.y)*dt){ this.touchDown(h); return; } if(g<1.5){const k=Math.min(g,dt*(g>.5?6:3));this.p.addScaledVector(n,-k);} if(h.n.y<.4){const nn=new V(h.n.x,0,h.n.z).normalize(); if(nn.dot(n)>.6){n.lerp(nn,Math.min(1,dt*8)).normalize();this.up.copy(n);v.addScaledVector(n,-v.dot(n));}} }
      if(v.y<0){ const q=w.ray(o.x,o.y+.6,o.z,0,-1,0,.75-v.y*dt,this.hit2); if(q&&q.n.y>.3){ const steep=q.n.y<.8; if(steep||this.p.y<q.p.y+.05){ this.touchDown(q); return; } } }
      if(this.vert.t>this.vert.T*2.2){this.vert=null;} return; }
    if(hx>.2){ const d=[v.x/hx,v.z/hx]; const h=w.ray(this.p.x,this.p.y+.4,this.p.z,d[0],0,d[1],hx*dt+.42,this.hit2); if(h&&h.n.y<.3){ const im=-v.dot(h.n);
        if(im>0){ const along=Math.sqrt(Math.max(0,hx*hx-im*im)); if(!this.tr&&this.buf.jump<.22&&im>2.4&&this.air>.08){ this.buf.jump=9; const k=1.75; v.x+=h.n.x*im*k; v.z+=h.n.z*im*k; v.y=7.2+this.s.pop*.16; this.trick=null; this.grab=null; this.f.set(v.x,0,v.z).normalize(); this.airT.push(this.add('Wall plant',320,{key:'plant'})); this.plantT=this.t; this.launchY=this.p.y; this.apex=this.p.y; this.air=.05; this.spin=0; this.emit('plant',{pc:h.pc}); this.touch(h.pc); return; } if((b&B.grind)&&along>3.2&&this.cool<0){ this.enterWall(h); return; } if(this.o.soft?im>16&&this.air>.25:im>SLAM+.8&&this.air>.06){ if(!this.o.noSlam){this.slam(h.n,im);return;} } v.x+=h.n.x*im*1.25; v.z+=h.n.z*im*1.25; this.emit('bump',{s:im}); if(this.near(1.2)&&v.y>-6){v.y=Math.max(v.y,3);} } } }
    const dy=v.y*dt; const h=w.ray(this.p.x+v.x*dt,this.p.y+.75,this.p.z+v.z*dt,0,-1,0,.75-Math.min(0,dy)+.02,this.hit); this.p.addScaledVector(v,dt);
    if(h&&h.n.y>.12&&v.dot(h.n)<.3){ if(h.t<.05&&v.y>0)return; this.touchDown(h); return; }
    if(v.y>0){ const c=w.ray(this.p.x,this.p.y+.6,this.p.z,0,1,0,.7+dy,this.hit2); if(c)v.y=-.5; } }
  innAt(r,s){ let j=0; while(j<r.seg.length-1&&r.seg[j+1].s<=s)j++; return r.inns[Math.min(j,r.inns.length-1)]; }
  touchDown(h){ if(this.tr){ this.up.copy(h.n); this.f.addScaledVector(h.n,-this.f.dot(h.n)); if(this.f.lengthSq()<.02)this.f.copy(this.tr.n).negate(); this.f.normalize(); this.spin=0; this.tr=null; } const v=this.v,n=h.n; const im=-v.dot(n); this.p.copy(h.p); const t=v.clone().addScaledVector(n,-v.dot(n)); const sp=t.length(); const wasV=!!this.vert; const air=this.air;
    if(this.trick&&this.trick.k<(this.trick.sp?.86:.74)){ this.p.addScaledVector(n,.05); this.bail('trick'); return; }
    if(this.grab&&this.grabT>.25&&(this.bits&B.grab)){ this.p.addScaledVector(n,.05); this.bail('grab'); return; }
    if(!wasV&&this.up.dot(n)<.25&&im>6){ this.bail('tilt'); return; }
    let f=this.f.clone(); f.addScaledVector(n,-f.dot(n)); if(f.lengthSq()<.01)f.copy(t); f.normalize(); const vd=sp>1.2?t.clone().normalize():f.clone(); const a=Math.abs(signed(f,vd,n));
    const off=Math.min(a,Math.PI-a); if(off>1.2&&sp>4.5&&Math.abs(this.spin)>.4&&(im>4||sp>9)){ this.bail('sideways'); return; }
    const sketchy=off>.62&&Math.abs(this.spin)>.4;
    // name the spin
    const sp180=Math.round(Math.abs(this.spin)/Math.PI); const hgt=this.apex-Math.min(this.launchY,this.p.y);
    if(sp180>0&&(this.airT.length||sp180>=1&&air>.3)){ const deg=sp180*180; if(this.airT.length&&this.combo){ const e=this.airT[0]; const bonus=Math.round(e.p*(.35*sp180)+60*sp180); e.n=deg+' '+e.n; e.p+=bonus; this.combo.pts+=bonus; if(sp180>=2)this.combo.mult+=Math.floor(sp180/2)*.5; } else this.add(deg+(this.sw?' switch ollie':' ollie'),90*sp180,{key:'spin'+deg}); }
    else if(this.nol&&air>.35&&!this.airT.length&&this.oll)this.add('Nollie',100,{key:'nollie'});
    if(wasV&&hgt>2.6&&(this.airT.length||this.combo)){ const e=Math.round(hgt*40); this.add('Big air',e,{key:'bigair',nomult:true}); }
    if(this.combo&&!sketchy&&a<.1&&this.airT.length){ this.more(50); this.emit('clean',{}); } if(sketchy)this.emit('sketchy',{});
    this.stats.air=Math.max(this.stats.air,air); if(a>Math.PI/2){this.flipSw();f.negate();} this.f.copy(sp>.5&&off<.16?vd:f); this.up.copy(n); const hard=n.y>.9?clamp((im-15)*.03,0,.3)*((this.bits&B.jump)?.4:1):0; this.v.copy(t).multiplyScalar(1-hard); this.lean=0; this.kap=0; this.susV+=clamp(im*.42,.6,8)*((this.bits&B.jump)?.7:1); this.wob=sketchy?1:clamp((im-13)*.06,0,.8); this.mat=h.m||0; const conv=clamp(im*.12*(n.y<.95&&n.y>.3?1:0),0,2.5); if(sp>.5)this.v.addScaledVector(vd,conv);
    this.vl=wasV?0:9; if(h.s===13){ this.bounce(Math.max(8.6,im*.96)); return; }
    this.st='ground'; this.vert=null; this.trick=null; this.grab=null; this.grabDone=0; this.land=clamp(im/12,.25,1); this.touch(h.pc); if(this.combo)this.combo.t=0; this.emit('land',{s:im,surf:h.s,mat:h.m||0,off,air,from:this.from,to:this.p.clone()}); this.surfId=h.s; this.pcOn=h.pc; this.crouch=(this.bits&B.jump)?.3:0; this.pend=!(this.bits&B.jump)&&this.relT<.13&&this.buf.jump<.6?1:0; }
  // --- balance: unstable pendulum
  balance(dt,inp,k){ const t=(this.man?this.manT:this.gt)||0; const st=this.s.bal+(this.o.bal||0); const grow=(2.3+t*.55)*k*(1.25-st*.055)*(this.hot?.75:1); this.balV+=(this.bal*grow*2.1+(this.rnd()-.5)*5.5*k+inp*(5.6+st*.12))*dt; this.balV*=Math.exp(-1.3*dt); this.bal+=this.balV*dt; }
  enterGrind(r,inn){ const s=r.r.seg[r.j],v=this.v; let sp=v.dot(s.d); const cr=Math.hypot(v.x,v.z)>.5?(v.x*-s.d.z+v.z*s.d.x):0; const sg=Math.abs(sp)>1?Math.sign(sp):(this.f.dot(s.d)>=0?1:-1); const full=Math.hypot(v.x,v.z); sp=Math.max(Math.abs(sp),full*.72,5.2); const spn=Math.round(Math.abs(this.spin)/Math.PI); if(spn>0&&this.airT.length&&this.combo){const e=this.airT[0];e.n=spn*180+' '+e.n;const q=60*spn+Math.round(e.p*.3*spn);e.p+=q;this.combo.pts+=q;}
    const hg=r.r.hang; const sg2=hg?null:this.spec('grind')||(this.o.sig&&(this.bits&B.grab)?this.o.sig.rail:null); const g=hg?{n:'Line hang',p:170,yaw:0,pitch:0,h:0,hang:1}:sg2||GRINDS[this.dirKey()]||GRINDS['']; const rel=this.f.dot(s.d)*sg; if(rel<0)this.flipSw(); this.gr={r:r.r,j:r.j,s:r.s,sp,sg,g,inn}; this.gt=0; this.st='grind'; this.trick=null; this.grab=null; this.vert=null; this.bal=0; this.balV=clamp(cr*sg*.045,-.42,.42)+(this.rnd()-.5)*.22; this.gd=null; this.buf.grind=9; this.up.copy(Y); this.touch(r.r.pc); this.railHit=r.r; const nm=(this.sw?'Switch ':'')+g.n+(sg2||/slide|0|Smith|Feeble/.test(g.n)&&!/grind/.test(g.n)&&/50|5-0|Smith|Feeble/.test(g.n)?(sg2?'':' grind'):/Crooked/.test(g.n)?' grind':''); this.add(nm,g.p*(this.sw?1.2:1),{key:g.n,sp:!!sg2&&!g.sig}); if(r.r.name&&r.r.name!=='Coping'&&!this.named?.has(r.r.id)){ (this.named||(this.named=new Set())).add(r.r.id); this.add(r.r.name,250,{gap:true,nomult:true,raw:true}); } this.emit('grind',{k:r.r.k,rail:r.r}); this.grindStep(0); }
  grindStep(dt){ const g=this.gr,r=g.r,b=this.bits; this.gt+=dt; if(b&B.jump)this.crouch=Math.min(1,this.crouch+dt*2.6);
    let s=r.seg[g.j]; const dir=()=>s.d.clone().multiplyScalar(g.sg); g.sp-=G*s.d.y*g.sg*dt*.88; g.sp-=(RAILMU[r.k]??.5)*(/slide|Tail|Nose/.test(g.g.n)?1.45:1)*dt; g.sp=clamp(g.sp,0,22); g.s+=g.sg*g.sp*dt; let end=false;
    if(g.s>r.L){ if(r.loop)g.s-=r.L;else{end=true;g.s=r.L;} } if(g.s<0){ if(r.loop)g.s+=r.L;else{end=true;g.s=0;} } while(g.s>r.seg[g.j].s+r.seg[g.j].l+1e-6&&g.j<r.seg.length-1)g.j++; while(g.s<r.seg[g.j].s-1e-6&&g.j>0)g.j--; if(r.loop&&g.s<r.seg[0].l&&g.j===r.seg.length-1&&g.sg>0)g.j=0; if(r.loop&&g.sg<0&&g.s>r.seg[r.seg.length-1].s)g.j=r.seg.length-1;
    s=r.seg[g.j]; const q=clamp(g.s-s.s,0,s.l); this.p.set(s.a.x+s.d.x*q,s.a.y+s.d.y*q+.02,s.a.z+s.d.z*q); const d=dir(); this.v.copy(d).multiplyScalar(g.sp); this.f.copy(new V(d.x,0,d.z).normalize());
    // a bend in the rail throws your weight to the outside
    if(this.gd&&!r.hang){ const w=wrap(Math.atan2(d.x,d.z)-this.gd.a); if(Math.abs(w)>1e-5&&Math.abs(w)<1)this.balV+=clamp(w*g.sp*.05,-.16,.16); this.gd.a=Math.atan2(d.x,d.z); } else this.gd={a:Math.atan2(d.x,d.z)};
    if(r.inns)g.inn=this.innAt(r,g.s);
    if(r.hang){ this.bal=.5*Math.sin(this.gt*4.2)*Math.min(1,this.gt); this.balV=0; if(b&B.u)g.sp=Math.min(15,g.sp+4*dt); if(b&B.d)g.sp=Math.max(1.4,g.sp-7*dt); this.hangT=(this.hangT||0)+dt; } else this.balance(dt,((b&B.r)?1:0)-((b&B.l)?1:0),.95); this.more(g.g.p*dt*(g.g.kind?.9:1.5)); this.stats.grind=Math.max(this.stats.grind,this.gt); if(this.combo)this.combo.t=0;
    if(Math.abs(this.bal)>=1){ this.p.addScaledVector(g.inn||new V(-d.z,0,d.x),.4); this.bail('grind'); return; }
    if(this.rel){ const J=(6.4+this.s.pop*.25)*(.75+.25*Math.min(1,this.crouch*1.5)); this.offRail(J); this.emit('ollie',{s:J}); return; }
    if(end||g.sp<.8){ this.offRail(end?1.6:1); } }
  offRail(vy){ const g=this.gr,b=this.bits; this.cool=.22; this.lastGr=0; this.v.y=clamp(this.v.y,-3,9)*(this.v.y>0?.85:.4)+vy; const side=((b&B.r)?1:0)-((b&B.l)?1:0); this.launch(true); this.airT=[]; if(g.inn&&!(b&B.u)){ this.vert={n:g.inn.clone(),t:0,T:Math.max(.3,2*vy/(G*(this.w.grav||1))),turn:0,dir:1}; const n=this.vert.n; this.v.addScaledVector(n,-this.v.dot(n)); this.p.addScaledVector(n,.12); this.up.copy(Y).lerp(n,.9).normalize(); this.up.copy(n); this.f.copy(Y); const sd=new V().crossVectors(n,Y); this.vert.dir=this.v.dot(sd)>=0?1:-1; } else if(side){ const d=this.f; this.v.x+=-d.z*side*2.6; this.v.z+=d.x*side*2.6; } this.gr=null; }
  enterLip(r,inn){ const s=r.r.seg[r.j]; const k=LIPS[this.dirKey()]||LIPS['']; this.st='lip'; this.gt=0; this.lip={k,inn:inn.clone()}; this.bal=0; this.balV=(this.rnd()-.5)*.6; const q=r.s-s.s; this.p.set(s.a.x+s.d.x*q,s.a.y+s.d.y*q+.02,s.a.z+s.d.z*q); this.v.set(0,0,0); this.up.copy(Y); this.f.copy(inn).negate(); this.trick=null; this.grab=null; this.vert=null; this.touch(r.r.pc); this.add(k.n,k.p); this.railHit=r.r; this.emit('lip',{}); }
  lipStep(dt){ this.gt+=dt; this.balance(dt,((this.bits&B.r)?1:0)-((this.bits&B.l)?1:0),1.1); this.more(260*dt); if(this.combo)this.combo.t=0; if(Math.abs(this.bal)>=1){this.p.addScaledVector(this.lip.inn,.5);this.bail('lip');return;}
    if(this.rel||(this.gt>.3&&!(this.bits&B.grind))||this.gt>4){ const n=this.lip.inn; this.cool=.5; this.launch(true); this.airT=[]; this.vert={n:n.clone(),t:.3,T:.35,turn:0,dir:1}; this.v.set(0,1.2,0); this.p.addScaledVector(n,.14); this.up.copy(n); this.f.set(0,1,0); this.vert.turn=0; } }
  enterWall(h){ const n=new V(h.n.x,0,h.n.z).normalize(),v=this.v; v.addScaledVector(n,-v.dot(n)); v.y=clamp(v.y*.4+1.8,.5,4); this.st='wall'; this.wl={n,t:0}; this.up.copy(n); this.p.copy(h.p).addScaledVector(n,.03); this.p.y-=0; this.f.copy(v).normalize(); this.trick=null; this.grab=null; this.touch(h.pc); this.add('Wallride',200); this.emit('wall',{}); }
  wallStep(dt){ const w=this.wl,v=this.v; w.t+=dt; v.y-=G*.36*dt; this.more(180*dt); if(this.combo)this.combo.t=0; this.p.addScaledVector(v,dt); this.f.copy(v).normalize(); const h=this.w.ray(this.p.x+w.n.x*.5,this.p.y,this.p.z+w.n.z*.5,-w.n.x,0,-w.n.z,.9,this.hit); const out=()=>{ this.cool=.3; const f=new V(v.x,0,v.z).normalize(); this.up.copy(w.n); this.launch(true); this.vert=null; this.up.copy(w.n).lerp(Y,.35).normalize(); this.f.copy(f).addScaledVector(this.up,-f.dot(this.up)).normalize(); this.airT=[]; };
    if(this.bits&B.jump)this.crouch=Math.min(1,this.crouch+dt*2.6); if(this.rel){ v.addScaledVector(w.n,4.2); v.y=6+this.s.pop*.2; out(); this.add('Wallie',150); this.emit('ollie',{s:6}); return; }
    const g=this.w.ray(this.p.x+w.n.x*.3,this.p.y+.3,this.p.z+w.n.z*.3,0,-1,0,.5,this.hit2); if(!h||w.t>1.15||!(this.bits&B.grind)||(g&&v.y<0)){ v.addScaledVector(w.n,1.8); out(); return; } this.p.copy(h.p).addScaledVector(w.n,.03); }
}

// Computer rider: used for the computer opponent, the title screen and automated tests
export class Bot{
  constructor(sk,seed=7,skill=.8){ this.k=sk; this.seed=seed; this.t=0; this.bits=0; this.plan=null; this.skill=skill; this.steer=0; this.st=0; this.stuck=0; this.last=new V(); }
  r(){ this.seed=(this.seed*48271)%2147483647; return this.seed/2147483647; }
  think(target){ const k=this.k; let b=0; this.t+=DT; this.st-=DT; const w=k.w;
    if(k.st==='ground'){ if(this.st<=0){ this.st=.25+this.r()*.5; const o=k.p.clone().addScaledVector(k.up,.5); const probe=a=>{const d=k.f.clone().applyAxisAngle(k.up,a);const h=w.ray(o.x,o.y,o.z,d.x,d.y,d.z,9,{n:new V(),p:new V()});return h&&h.n.dot(k.up)<.3?h.t:9;}; const c=probe(0),l=probe(.6),r=probe(-.6); this.steer=0; if(c<7)this.steer=l>r?-1:1; else if(target){ const to=target.clone().sub(k.p); to.addScaledVector(k.up,-to.dot(k.up)); if(to.lengthSq()>1){const a=signed(k.f,to.normalize(),k.up); this.steer=Math.abs(a)<.12?0:a>0?-1:1;} } else if(this.r()<.35)this.steer=this.r()<.5?-1:1; }
      if(this.steer<0)b|=B.l;if(this.steer>0)b|=B.r; b|=B.u; if(this.last.distanceTo(k.p)<.012)this.stuck+=DT;else this.stuck=0; if(this.stuck>.8){b=B.d|B.r;}
      this.hold=(this.hold||0)+DT; const steep=k.up.y<.6&&k.v.y>2; if(this.hold>.35&&(steep?this.r()<.12:this.r()<.006*this.skill)){ this.hold=0; this.act=null; } else b|=B.jump; }
    else if(k.st==='air'){ if(!this.act){ const q=this.r(); const room=k.vert?k.vert.T:.6; this.act=q<.35?'flip':q<.6&&room>.8?'grab':'none'; this.spinD=room>.9&&this.r()<.5?(this.r()<.5?B.sl:B.sr):0; this.dir=[0,B.u,B.d,B.l,B.r,B.d|B.l][Math.floor(this.r()*6)]; this.hold=0; }
      const tl=k.v.y/23+.12; if(this.act==='flip'&&k.v.y>-1)b|=((k.air*10|0)%6<2?B.flip:0)|this.dir; if(this.act==='grab'&&k.v.y>-4.5)b|=B.grab|this.dir; if(this.spinD&&k.v.y>-3)b|=this.spinD; if(k.v.y<5&&this.act!=='flip'&&this.act!=='grab')b|=B.grind; }
    else if(k.st==='grind'||k.st==='lip'){ if(k.bal+k.balV*.3>.06)b|=B.l;else if(k.bal+k.balV*.3<-.06)b|=B.r; if(k.st==='lip')b|=k.gt<1?B.grind:0; this.act=null; if(k.gt>1.4&&this.r()<.02){}else b|=B.jump; }
    else if(k.st==='wall')b|=B.grind;
    this.last.copy(k.p); this.bits=b; return b; } }
