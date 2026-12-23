// Rigid body rally car: four sprung wheels, load-sensitive tyres with combined slip, limited-slip rear axle.
import * as THREE from 'three';
import {clamp,lerp,smooth,noise} from './track.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
export const SPEC={mass:1105,I:[1480,1720,430],R:.31,track:.735,a:1.27,b:1.25,cg:.47,half:[.872,2.10],
  gears:[0,2.60,1.92,1.52,1.26,1.06],final:4.62,idle:1100,limit:7700};
// torque in Nm against rpm: 2.4 litre four on throttle bodies
const TQ=[[0,120],[1500,165],[2500,190],[3500,222],[4500,254],[5500,276],[6300,274],[7000,262],[7700,232],[8500,120]];
export const torque=r=>{for(let i=1;i<TQ.length;i++)if(r<TQ[i][0]){const a=TQ[i-1],b=TQ[i];return lerp(a[1],b[1],(r-a[0])/(b[0]-a[0]))}return 0};
const mf=(x,f)=>x<1?Math.sin(1.5708*Math.pow(x,.86)):1-f*(1-Math.exp(-(x-1)*.55));

// how each surface lets go: slip at peak grip, how much is lost past it, and what the verge is worth
const LOOSE=[{pk:.105,pa:.135,fall:.20,off:.52},{pk:.17,pa:.215,fall:.07,off:.70},{pk:.15,pa:.20,fall:.08,off:.78}];
export class Car{
  constructor(T){this.T=T;this.p=V();this.v=V();this.q=new THREE.Quaternion();this.w=V();this.m=new THREE.Matrix4();
    this.wh=[0,1,2,3].map(i=>({x:(i%2?1:-1)*SPEC.track,z:i<2?-SPEC.a:SPEC.b,om:0,c:.07,pc:.07,N:0,sx:0,sy:0,slip:0,rot:0,road:true,e:-1,on:true,fx:0,fy:0}));
    this.inp={steer:0,thr:0,brk:0,hb:0};this.assist=2;this.auto=true;this.mu=1.14;this.wetGrass=false;this.onHit=null;this.reset(T.start-4)}
  reset(i,keep=false){const T=this.T;i=clamp(i,2,T.n-4);const a=T.at(i,0),b=T.at(i+2,0),g=T.ground(a.x,a.z).y;this.p.set(a.x,g+SPEC.cg+.02,a.z);
    const e=new THREE.Euler(Math.atan2(b.y-a.y,2),-a.th,0,'YXZ');this.q.setFromEuler(e);this.v.set(0,0,0);this.w.set(0,0,0);this.i=i|0;this.steer=0;this.gear=1;this.rpm=SPEC.idle;this.shift=0;this.thr=0;this.ho=0;this.d=0;this.beta=0;this.speed=0;this.flip=0;
    for(const w of this.wh){w.om=0;w.c=w.pc=.07;w.N=2700;w.slip=0}
    if(!keep)this.damage={eng:0,steer:0,body:0};this.hitCool=0;this.lat=0;this.lon=0;this.air=0;this.gateMiss=null;this.load=0}
  shiftTo(g){if(g<-1||g>5||g===this.gear||this.shift>0)return;this.from=this.gear;this.gear=g;this.shift=.17;this.shifted=true}
  impulse(P,n,j){const r=_r.subVectors(P,this.p);this.v.addScaledVector(n,j/SPEC.mass);_t.crossVectors(r,n).multiplyScalar(j);this.angImp(_t)}
  angImp(t){_u.copy(t).applyQuaternion(_qi.copy(this.q).invert());this.w.x+=_u.x/SPEC.I[0];this.w.y+=_u.y/SPEC.I[1];this.w.z+=_u.z/SPEC.I[2]}
  velAt(P,o){_ww.copy(this.w).applyQuaternion(this.q);return o.crossVectors(_ww,_r2.subVectors(P,this.p)).add(this.v)}
  contact(P,n,pen,e,mu,kind){const vp=this.velAt(P,_v1),vn=vp.dot(n);this.p.addScaledVector(n,pen*.35);if(vn>=0)return 0;
    const r=_r.subVectors(P,this.p);const den=(ax)=>{_t.crossVectors(r,ax);_u.copy(_t).applyQuaternion(_qi.copy(this.q).invert());_u.set(_u.x/SPEC.I[0],_u.y/SPEC.I[1],_u.z/SPEC.I[2]).applyQuaternion(this.q).cross(r);return 1/SPEC.mass+_u.dot(ax)};
    const j=-(1+e)*vn/den(n);_tan.copy(vp).addScaledVector(n,-vn);const vt=_tan.length();let jt=0;if(vt>.05){_tan.multiplyScalar(-1/vt);jt=Math.min(mu*j,vt/den(_tan))}
    this.impulse(P,n,j);if(jt)this.impulse(P,_tan,jt);
    const sp=-vn;if(this.onHit)this.onHit(kind,sp,vt,P,n);if(sp>3&&kind!=='ground'){this.damage.body=Math.min(1,this.damage.body+sp*.018);if(sp>6){this.damage.eng=Math.min(.3,this.damage.eng+sp*.004);this.damage.steer=clamp(this.damage.steer+(Math.random()-.5)*sp*.0025,-.05,.05)}}
    return sp}
  step(dt){
    const T=this.T,S=SPEC,inp=this.inp,q=this.q;
    _f.set(0,0,-1).applyQuaternion(q);_rt.set(1,0,0).applyQuaternion(q);_up.set(0,1,0).applyQuaternion(q);
    const vf=this.v.dot(_f),vl=this.v.dot(_rt),sp=Math.hypot(vf,vl);this.speed=vf;this.beta=sp>3?Math.atan2(vl,Math.abs(vf)):0;
    const rate=-this.w.y;                       // yaw rate, + to the right
    // ---- steering
    let max=clamp(Math.atan(2.52*this.mu*9.81*1.05/Math.max(20,vf*vf))+(this.assist>1?.045:this.assist?.06:.08),.05,.56);if(inp.raw)max=.56;
    let tgt=inp.steer*max;if(this.assist>0&&vf>4&&!inp.raw)tgt+=clamp(this.beta*(this.assist>1?.72:.45)-rate*.018,-.42,.42)*smooth(4,11,vf);
    // full help also leans the wheel into the road's own shape, so taps on a keyboard are corrections rather than whole corners
    if(this.assist>1&&!inp.raw&&vf>3&&Math.abs(this.d)<7){const i0=this.i,j=clamp(i0+1.5+vf*.13|0,2,T.n-3),kk=(T.k[j-2]+T.k[j]+T.k[j+2])/3,hd=Math.atan2(_f.x,-_f.z);let he=T.th[clamp(i0+vf*.06|0,0,T.n-1)]-hd;he=Math.atan2(Math.sin(he),Math.cos(he));
      const w=smooth(3,9,vf)*(1-.35*Math.abs(inp.steer));tgt=tgt*.80+w*(Math.atan(2.52*kk)*(1+vf*vf*.0011)*.80+clamp(he,-.5,.5)*.55-clamp(this.d,-2,2)*.020)}
    tgt=clamp(tgt,-.58,.58)+this.damage.steer;const sr=(inp.raw?9:4.2)*dt;this.steer+=clamp(tgt-this.steer,-sr,sr);
    // ---- driver aids
    let thr=inp.thr,brk=inp.brk;const spin=Math.max(this.wh[2].sx,this.wh[3].sx);
    if(this.assist>1){thr*=1-smooth(.12,.34,spin)*.85;thr*=1-smooth(.22,.5,Math.abs(this.beta))*.55}
    else if(this.assist>0)thr*=1-smooth(.3,.7,spin)*.5;
    if(this.assist>1&&!inp.raw&&vf>10&&!this.hold){let ex=0;for(let a=4;a<70;a+=6){const j=Math.min(T.n-1,this.i+a),k=Math.abs(T.k[j]),vm=Math.sqrt(this.mu*9.81*.86/Math.max(k,1e-4)),vr=Math.sqrt(vm*vm+2*this.mu*9.81*.62*Math.max(0,a-3));ex=Math.max(ex,vf-vr)}if(ex>0){thr*=clamp(1-ex*.5,0,1);brk=Math.max(brk,clamp(ex*.16-.05,0,.75))}}
    if(this.shift>0){this.shift-=dt;thr=0}
    // ---- gearbox
    const G=this.gear===-1?-2.9:S.gears[Math.max(0,this.gear)],tot=G*S.final,wr=(this.wh[2].om+this.wh[3].om)/2,drpm=wr*tot*9.549;
    let locked=this.gear!==0&&this.shift<=0;let tgtRpm=drpm,slip=false;
    if(locked&&Math.abs(vf)<9&&drpm<(2600+thr*2700)){slip=true;tgtRpm=Math.max(drpm,S.idle+thr*(this.hold?5200:3600))}
    if(!locked)tgtRpm=this.gear===0||this.hold?S.idle+inp.thr*6000:Math.max(S.idle,drpm);
    if(this.hold)tgtRpm=S.idle+inp.thr*4600;
    this.rpm+=(clamp(tgtRpm,S.idle*.96,S.limit+250)-this.rpm)*Math.min(1,dt*(slip||this.hold?9:this.shift>0?16:60));
    this.cut=this.rpm>S.limit?.035:Math.max(0,(this.cut||0)-dt);
    let Te=this.cut>0?0:thr*torque(this.rpm)*(1-this.damage.eng);Te-=(1-thr)*(18+this.rpm*.0062)*(this.rpm>S.idle*1.15?1:0);if(slip&&thr>.02)Te=Math.max(Te,thr*200);if(slip&&thr<=.02)Te=0;
    if(!locked||this.hold)Te=0;const Td=Te*tot*.9;this.thr=thr;this.load=thr;
    const eI=locked&&!slip?.17*tot*tot*.5:locked?.05*tot*tot*.5:0;
    if(this.auto&&this.shift<=0&&!this.hold){const vr=Math.abs(vf)/S.R*Math.abs(tot)*9.549;
      if(this.gear>0){if(this.rpm>7350&&this.gear<5&&thr>.3&&vr>6500)this.shiftTo(this.gear+1);else if(this.gear>1){const dn=Math.max(vr,drpm*.9)*S.gears[this.gear-1]/S.gears[this.gear];if(dn<(thr>.6?6500:brk>.2?6700:5200)&&this.shift<=0)this.shiftTo(this.gear-1)}}
      if(inp.brk>.4&&vf<.8&&inp.thr<.1&&this.gear>0)this.gear=-1;if(this.gear===-1&&inp.thr>.1&&vf>-1.2)this.gear=1}
    if(this.auto&&this.gear===-1){const t=inp.brk;brk=inp.thr;this.rev=t}else this.rev=0;
    // ---- wheels
    _F.set(0,0,0);_Tq.set(0,0,0);let n0=0;const wh=this.wh,LO=LOOSE[this.loose||0];
    // limited-slip coupling
    const dw=wh[2].om-wh[3].om,lsd=clamp(dw*90,-(70+.42*Math.abs(Td)),70+.42*Math.abs(Td));
    for(let k=0;k<4;k++){const w=wh[k],fr=k<2;
      _A.set(w.x,.1,w.z).applyQuaternion(q).add(this.p);const g=T.ground(_A.x,_A.z,this.i);let gy=g.y;w.e=g.e;w.road=g.e<.12;const gi=g.i;
      if(!w.road)gy+=noise(_A.x*1.9,_A.z*1.9)*.035;
      const hx=T.ground(_A.x+.25,_A.z,gi).y,hz=T.ground(_A.x,_A.z+.25,gi).y;_n.set(-(hx-g.y)/.25,1,-(hz-g.y)/.25).normalize();
      if(_up.y<.25){w.on=false;w.N=0;continue}
      const L=(_A.y-gy)/_up.y-S.R;w.pc=w.c;w.c=clamp(.10+S.cg-S.R+.075-L,-.06,.30);const cd=clamp((w.c-w.pc)/dt,-6,6);
      if(w.c<=-.02){w.on=false;w.N=0;w.fx=w.fy=0;const br=fr?0:Td/2;w.om+=dt*(br+(k===2?-lsd:k===3?lsd:0)-w.om*.6-Math.sign(w.om)*brk*900*Math.min(1,Math.abs(w.om)))/(1.1+(fr?0:eI));w.sx*=.9;w.slip*=.9;w.rot+=w.om*dt;continue}
      w.on=true;n0++;const op=wh[k^1],K=fr?39000:35000,D=cd>0?2900:4300;
      let N=K*Math.max(0,w.c)+D*cd+(fr?17000:9000)*(w.c-op.c);if(w.c>.16)N+=(w.c-.16)*260000;N=clamp(N,0,26000);w.N=N;
      _C.copy(_A).addScaledVector(_up,-(L+S.R));this.velAt(_C,_v1);
      const st=fr?this.steer:0,cs=Math.cos(st),sn=Math.sin(st);_wf.copy(_f).multiplyScalar(cs).addScaledVector(_rt,sn);_wf.addScaledVector(_n,-_wf.dot(_n)).normalize();_wl.crossVectors(_wf,_n);
      const vx=_v1.dot(_wf),vy=_v1.dot(_wl),av=Math.max(Math.abs(vx),2.2);
      // surface grip, falling off with load
      let mu=this.mu*(w.road?1:LO.off)*(w.road&&g.e>-.28?.86:1);if(!w.road&&this.wetGrass)mu*=.8;mu*=1.07-.07*N/2700;
      const pk=w.road?LO.pk:.22,pa=w.road?LO.pa:.27;
      const sx=(w.om*S.R-vx)/av,sy=-vy/av,kx=sx/pk,ky=sy/pa,rho=Math.hypot(kx,ky)+1e-6,F=mu*N*mf(rho,LO.fall);
      let fx=F*kx/rho,fy=F*ky/rho;
      // wheel speed, integrated implicitly so it stays stable at walking pace
      let tb=brk*(fr?1750:1050);if(!fr)tb+=inp.hb*2600;if(this.hold)tb=4000;
      if(this.assist>0&&vf>4&&!inp.hb)tb*=1-smooth(.10,.20,-sx)*.8;
      const I=1.1+(fr?0:eI),dF=mu*N*(rho<1?1.45:.25)/pk*S.R/av;const drive=fr?0:Td/2+(k===2?-lsd:lsd);
      let om=w.om+dt*(drive-fx*S.R)/(I+dt*dF*S.R);const bd=dt*tb/(I+dt*dF*S.R);om=Math.abs(om)<=bd?0:om-Math.sign(om)*bd;w.om=clamp(om,-60,260);
      if(!fr&&this.rev)w.om+=dt*(-this.rev*14-w.om)*4*(vf>-7?1:0);
      w.sx=sx;w.sy=sy;w.slip=Math.max(0,rho-.95)*Math.min(1,Math.hypot(vx-w.om*S.R,vy)/3);w.fx=fx;w.fy=fy;w.rot+=w.om*dt;
      const rr=(w.road?.012:.055)*N*clamp(vx,-1,1);
      _v2.copy(_n).multiplyScalar(N).addScaledVector(_wf,fx-rr).addScaledVector(_wl,fy);_F.add(_v2);
      _r.subVectors(_C,this.p);_t.crossVectors(_r.addScaledVector(_up,.17),_v2);_Tq.add(_t)}
    this.air=n0===0?this.air+dt:0;
    _F.y-=9.81*S.mass;const V2=this.v.lengthSq();_F.addScaledVector(this.v,-.5*1.2*.80*Math.sqrt(V2));_F.addScaledVector(_up,-.5*1.2*.22*V2);
    this.lon=lerp(this.lon,_F.dot(_f)/S.mass,.08);this.lat=lerp(this.lat,_F.dot(_rt)/S.mass,.08);
    this.v.addScaledVector(_F,dt/S.mass);
    _u.copy(_Tq).applyQuaternion(_qi.copy(q).invert());
    if(this.assist>0&&!inp.raw&&n0>2&&vf>6){const K=this.assist>1?1:.45,hb=inp.hb>.1?.25:1;_u.y-=clamp(this.beta*(13000*K)-Math.sign(this.beta)*Math.min(Math.abs(this.beta),.10)*13000*K,-5200*K,5200*K)*hb;const want=clamp(vf*Math.tan(clamp(this.steer-this.beta*.9,-.4,.4))/2.52,-this.mu*9.81/vf,this.mu*9.81/vf);_u.y+=clamp((rate-want)*5200*K,-3600*K,3600*K)*hb}
    const w=this.w,I=S.I;w.x+=dt*(_u.x-(I[2]-I[1])*w.y*w.z)/I[0];w.y+=dt*(_u.y-(I[0]-I[2])*w.z*w.x)/I[1];w.z+=dt*(_u.z-(I[1]-I[0])*w.x*w.y)/I[2];
    const ad=1-dt*(n0?.25:.12);w.multiplyScalar(ad);if(w.length()>9)w.setLength(9);
    this.p.addScaledVector(this.v,dt);_ww.copy(w).applyQuaternion(q);const an=_ww.length()*dt;if(an>1e-7)q.premultiply(_q2.setFromAxisAngle(_ww.normalize(),an)).normalize();
    // ---- bodywork against the scenery
    const R0=T.nearest(this.p.x,this.p.z,this.i);if(!R0.ok||Math.abs(R0.d)>40){const z=T.nearest(this.p.x,this.p.z);this.lost=!z.ok;if(z.ok){this.i=z.i;this.d=z.d}}else{this.i=R0.i;this.d=R0.d;this.lost=false}
    this.s=T.R.s;const hwX=S.half[0],hl=S.half[1];
    for(let k=0;k<PTS.length;k++){const b=PTS[k];_P.set(b[0]*hwX,b[1]-S.cg,b[2]*hl).applyQuaternion(q).add(this.p);const g=T.ground(_P.x,_P.z,this.i),dd=g.d,gi=g.i,gf=g.f;
      const pen=g.y-_P.y;if(pen>0){_n.set(0,1,0);this.contact(_P,_n,Math.min(pen,.3),.08,.45,'ground')}
      const sg=dd>0?1:-1,W=(sg>0?T.wallR:T.wallL),o=W[gi];if(o){const of=W[gi+1]?lerp(o,W[gi+1],gf):o,x=Math.abs(dd)-of;if(x>0&&x<.5&&_P.y<g.y+1.02){const t=lerp(T.th[gi],T.th[gi+1],gf);_n.set(-sg*Math.cos(t),0,-sg*Math.sin(t));this.contact(_P,_n,x,.12,.32,'wall')}}}
    // round things: posts, trees, poles
    const s0=T.solidAt[clamp(this.i-6,0,T.n)],s1=T.solidAt[clamp(this.i+7,0,T.n)];_qi.copy(q).invert();
    for(let k=s0;k<s1;k++){const o=T.solids[k];_v2.set(o.x-this.p.x,0,o.z-this.p.z);if(_v2.lengthSq()>9)continue;_v2.applyQuaternion(_qc.copy(q).invert());
      const cx=clamp(_v2.x,-hwX,hwX),cz=clamp(_v2.z,-hl,hl);let dx=cx-_v2.x,dz=cz-_v2.z,ds=Math.hypot(dx,dz);if(ds>=o.r)continue;
      if(ds<1e-4){const a=hwX-Math.abs(_v2.x),b=hl-Math.abs(_v2.z);if(a<b){dx=-Math.sign(_v2.x);dz=0}else{dx=0;dz=-Math.sign(_v2.z)}ds=1;}
      _n.set(dx/ds,0,dz/ds).applyQuaternion(q);_n.y=0;_n.normalize();_P.set(cx,-.02,cz).applyQuaternion(q).add(this.p);this.contact(_P,_n,Math.min(o.r-(ds===1?0:ds),.2),.1,.3,o.kind)}
    this.flip=_up.y<.3&&this.v.length()<2.5?this.flip+dt:0}
  matrix(m){return m.compose(this.p,this.q,_one)}
}
const PTS=[];for(const x of[-1,1]){for(const z of[-1,-.5,0,.5,1])PTS.push([x,.42,z]);PTS.push([x*.72,1.30,-.02],[x*.72,1.30,.4])}PTS.push([0,.2,-1],[0,.2,1]);
const _r=V(),_r2=V(),_t=V(),_u=V(),_ww=V(),_v1=V(),_v2=V(),_tan=V(),_f=V(),_rt=V(),_up=V(),_F=V(),_Tq=V(),_A=V(),_C=V(),_n=V(),_wf=V(),_wl=V(),_P=V(),_one=V(1,1,1),_qi=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_qc=new THREE.Quaternion();

// ---- the works driver: drives the attract mode and sets the target time
export class Pilot{
  constructor(T,mu,pace=1){this.T=T;const n=T.n,v=this.v=new Float32Array(n);
    for(let i=0;i<n;i++){let k=0;for(let j=-3;j<=3;j++)k=Math.max(k,Math.abs(T.k[clamp(i+j,0,n-1)]));let vv=(T.py[Math.min(n-1,i+4)]-2*T.py[i]+T.py[Math.max(0,i-4)])/16;
      v[i]=Math.min(54,Math.sqrt(mu*9.81*.66*pace/Math.max(k,1e-4)));if(vv<-.004)v[i]=Math.min(v[i],Math.sqrt(9.81*1.15/-vv)+2)}
    for(const g of T.gates)for(let j=g.i-6;j<g.i+3;j++)v[j]=Math.min(v[j],36*pace);
    for(let i=T.finish+20;i<n;i++)v[i]=Math.max(1,Math.min(v[i],(T.finish+105-i)*.45));
    for(let i=n-2;i>=0;i--)v[i]=Math.min(v[i],Math.sqrt(v[i+1]**2+2*mu*9.81*.5*pace));this.mu=mu}
  drive(c){const T=this.T,vf=Math.max(0,c.speed),i=c.i,la=1.5+vf*.13,j=clamp(i+la|0,0,T.n-2);
    _v1.set(0,0,-1).applyQuaternion(c.q);const hd=Math.atan2(_v1.x,-_v1.z);                     // heading, + right
    const p0=this.line(i),p1=this.line(i+6),lt=(p1-p0)/6;let he=T.th[clamp(i+vf*.05|0,0,T.n-1)]+lt-hd;he=Math.atan2(Math.sin(he),Math.cos(he));
    const k=(T.k[j]+T.k[Math.max(0,j-2)]+T.k[Math.min(T.n-1,j+2)])/3,ct=p0-c.d;
    c.inp.raw=true;c.inp.steer=clamp((Math.atan(2.52*k)*(1+vf*vf*.0011)+he*1.05+Math.atan(ct*1.15/(5+vf*.55))+c.w.y*.05+k*vf*.05)/.56,-1,1);
    const t=this.v[Math.min(T.n-1,i+3+(vf*.12|0))],e=t-vf;c.inp.thr=clamp(e*.5+.25,0,1)*(1-smooth(.12,.3,Math.abs(c.beta)));c.inp.brk=e<-.6?clamp(-e*.28,0,1):0;c.inp.hb=0;if(i>T.finish+100||(t<1.6&&vf<2)){c.inp.thr=0;c.inp.brk=vf>.6?.6:0;c.hold=vf<1}}
  line(i){const T=this.T;i=clamp(i|0,0,T.n-1);let g=1;for(const q of T.gates)g=Math.min(g,smooth(4,45,Math.abs(q.i-i)));return clamp(T.cam[i]*30,-.6,.6)*g}
}
