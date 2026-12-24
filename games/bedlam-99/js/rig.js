/* Skeleton, limb solving and keyframe playback. Every pose is hands, feet and hips; joints are solved. */
'use strict';
const D2R=Math.PI/180,_v=()=>new V3(),_q=()=>new Q4();
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
const angd=(a,b)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d};
const _e=new THREE.Euler();const eq=(q,p,y,r)=>q.setFromEuler(_e.set(p*D2R,y*D2R,r*D2R,'YXZ'));
/* pose vector: hips xyz, pitch yaw roll, bend twist side, head p y r, fists L R, handL, elbowL, handR, elbowR, footL, footR, knee splay L R, toe L R */
const NV=40,I={x:0,y:1,z:2,p:3,w:4,r:5,b:6,u:7,s:8,h:9,c:12,L:14,eL:17,R:20,eR:23,l:26,q:29,k:32,f:34,tw:36};
const BI={};Sculpt.BONES.forEach((n,i)=>BI[n]=i);
const EP=[.45,-1,-.35];
const REST=()=>{const v=new Float32Array(NV);v[1]=.93;v.set([.05,-.22,.30],I.L);v.set(EP,I.eL);v.set([.05,-.22,.30],I.R);v.set(EP,I.eR);v.set([.13,0,.10],I.l);v.set([.13,0,-.10],I.q);v[12]=v[13]=.35;return{v,F:{L:'c',R:'c',l:'r',q:'r'}}};
/* turn a list of readable keys into flat tracks; each key inherits from the one before */
function clip(keys,o={}){let cur=o.from?{v:o.from.v.slice(),F:Object.assign({},o.from.F)}:REST();const K=[];
  for(const k of keys){const v=cur.v.slice(),F=Object.assign({},cur.F);
    for(const n of['x','y','z','p','w','r','b','u','s'])if(n in k)v[I[n]]=k[n];
    if(k.h)v.set(k.h,I.h);if('c'in k){if(Array.isArray(k.c)){v[12]=k.c[0];v[13]=k.c[1]}else v[12]=v[13]=k.c}
    const H=k.H;for(const n of['L','R','l','q']){const a=k[n]||(H&&(n==='L'||n==='R')?H:0)||(k.G&&(n==='l'||n==='q')?k.G:0);if(a){F[n]=a[0];v.set(a[0][0]==='o'&&a[0].length>1?a.slice(1,4):a.slice(1,4),I[n])}}
    if(k.eL||k.E)v.set(k.eL||k.E,I.eL);if(k.eR||k.E)v.set(k.eR||k.E,I.eR);
    if(k.k)v.set(k.k,I.k);if(k.f)v.set(k.f,I.f);if(k.tw)v.set(k.tw,I.tw);
    K.push({t:k.t,v,F,X:!!k.X});cur={v,F}}
  const n=K.length;for(let i=0;i<n;i++){const a=K[Math.max(0,i-1)],b=K[i],c=K[Math.min(n-1,i+1)];b.mi=new Float32Array(NV);b.mo=new Float32Array(NV);
    if(i&&i<n-1)for(let j=0;j<NV;j++){const d0=(b.v[j]-a.v[j])/(b.t-a.t),d1=(c.v[j]-b.v[j])/(c.t-b.t);if(b.X){b.mi[j]=d0*1.6;continue}if(d0*d1>0){let m=(c.v[j]-a.v[j])/(c.t-a.t);const lim=2.6*Math.min(Math.abs(d0),Math.abs(d1));m=clamp(m,-lim,lim);b.mi[j]=b.mo[j]=m}}
    else if(b.X&&i)for(let j=0;j<NV;j++)b.mi[j]=(b.v[j]-a.v[j])/(b.t-a.t)*1.6}
  return{K,len:K[n-1].t,loop:!!o.loop,ev:o.ev||[]}}
const S0={v:new Float32Array(NV),a:null,b:null,u:0,wa:null,wb:null};
function sample(c,t,o){const K=c.K;if(c.loop)t=((t%c.len)+c.len)%c.len;t=clamp(t,0,c.len);let i=0;while(i<K.length-2&&t>=K[i+1].t)i++;const a=K[i],b=K[Math.min(i+1,K.length-1)],h=b.t-a.t||1,u=clamp((t-a.t)/h),u2=u*u,u3=u2*u,A=2*u3-3*u2+1,B=u3-2*u2+u,C=-2*u3+3*u2,D=u3-u2;
  for(let j=0;j<NV;j++)o.v[j]=A*a.v[j]+B*h*a.mo[j]+C*b.v[j]+D*h*b.mi[j];o.a=a;o.b=b;o.u=smooth(u);return o}

const MT=_v(),MW=_v(),MQ=_q(),T1=_v(),T2=_v(),T3=_v(),T4=_v(),T5=_v(),U1=_v(),U2=_v(),U3=_v(),QA=_q(),QB=_q(),QC=_q(),MB=new THREE.Matrix4(),ONE=new V3(1,1,1),HZ=new V3(0,0,1);
class Rig{
  constructor(J,s){this.s=s;const S=a=>new V3(a[0]*s,a[1]*s,a[2]*s),M=a=>new V3(-a[0]*s,a[1]*s,a[2]*s);
    const m={hips:J.hips,spine:J.spine,chest:J.chest,neck:J.neck,head:J.head,clavL:J.clav,uarmL:J.sh,farmL:J.el,handL:J.wr,f1L:J.kn,f2L:J.fi,thighL:J.hip,shinL:J.knee,footL:J.ank,hair1:[0,1.68,-.07],hair2:[0,1.56,-.09],uswL:J.sh,tswL:J.hip};
    this.rest=Sculpt.BONES.map(n=>m[n]?S(m[n]):M(m[n.slice(0,-1)+'L']));
    this.bones=Sculpt.BONES.map((n,i)=>{const b=new THREE.Bone();b.matrixAutoUpdate=false;b.matrixWorldAutoUpdate=false;b.name=n;return b});
    this.pos=this.rest.map(v=>v.clone());this.rot=this.rest.map(()=>_q());
    this.skel=new THREE.Skeleton(this.bones,this.rest.map(v=>new THREE.Matrix4().makeTranslation(-v.x,-v.y,-v.z)));
    const sub=(a,b)=>this.rest[BI[a]].clone().sub(this.rest[BI[b]]);
    this.o={spine:sub('spine','hips'),chest:sub('chest','spine'),neck:sub('neck','chest'),head:sub('head','neck'),hair1:sub('hair1','head'),hair2:sub('hair2','hair1')};
    this.arm=[],this.legs=[];for(const c of'LR'){const u=sub('farm'+c,'uarm'+c),f=sub('hand'+c,'farm'+c),d0=u.clone().normalize(),p0=new V3(0,0,-1),h0=d0.clone().cross(p0).normalize();
      this.arm.push({c,cl:sub('clav'+c,'chest'),sh:sub('uarm'+c,'clav'+c),l1:u.length(),l2:f.length(),d0,ri:this.basis(d0,h0,_q()).invert(),k:sub('f1'+c,'hand'+c),k2:sub('f2'+c,'f1'+c),sg:c==='L'?1:-1});
      const t=sub('shin'+c,'thigh'+c),b=sub('foot'+c,'shin'+c),d1=t.clone().normalize(),h1=d1.clone().cross(new V3(0,0,1)).normalize(),d2=b.clone().normalize();
      this.legs.push({c,hp:sub('thigh'+c,'hips'),l1:t.length(),l2:b.length(),d0:d1,ri:this.basis(d1,h1,_q()).invert(),ri2:this.basis(d2,h1.clone(),_q()).invert(),sg:c==='L'?1:-1})}
    this.wr=[_v(),_v()];this.an=[_v(),_v()];this.smp={v:new Float32Array(NV)};this.fade=null;this.fT=0;this.fD=0;this.floor=0;this.hairV=[_v(),_v()];this.hairP=[null,null];
    this.sw={uSway:{value:new V3()},uFl:{value:0},uTm:{value:0}};this.lp=null;this.add={b:0,t:0,s:0,hp:0,hy:0,y:0};this.wg={P:null,V:_v(),p:[0,0,0],v:[0,0,0]};this.br=Math.random()*6;this.mo={ok:0,P:_v(),Q:_q(),W:[_v(),_v()],A:[_v(),_v()],E:new Float32Array(8),vP:_v(),vW:[_v(),_v()],vA:[_v(),_v()],vE:new Float32Array(8),ax:new V3(0,1,0),wv:0};this.look=0;this.lookP=0;this.st={P:_v(),Q:_q(),e:new Float32Array(8),wl:[_v(),_v()],pl:[_v(),_v()],al:[_v(),_v()],k:[0,0],f:[0,0]};this.J=J}
  basis(d,h,q){const y=U1.copy(h).cross(d).normalize();const z=U2.copy(d).cross(y).normalize();MB.makeBasis(d,y,z);return q.setFromRotationMatrix(MB)}
  set(n,p,q){const i=typeof n==='number'?n:BI[n];this.pos[i].copy(p);this.rot[i].copy(q)}
  /* change pose without a stop: the old motion keeps its speed and dies away while the new one takes over */
  snap(d){if(!this.ok)return;const s=this.st,m=this.mo;this.fade={P:s.P.clone(),Q:s.Q.clone(),e:s.e.slice(),wl:s.wl.map(v=>v.clone()),pl:s.pl.map(v=>v.clone()),al:s.al.map(v=>v.clone()),k:s.k.slice(),f:s.f.slice(),vP:m.vP.clone().clampLength(0,7),vW:m.vW.map(v=>v.clone().clampLength(0,9)),vA:m.vA.map(v=>v.clone().clampLength(0,9)),vE:m.vE.map(v=>clamp(v,-700,700)),ax:m.ax.clone(),wv:clamp(m.wv,-11,11)};this.fT=0;this.fD=Math.max(d*1.3,.10)}
  /* how fast everything is moving, kept for the next change of pose */
  track(dt){const s=this.st,m=this.mo;if(dt>1e-4){if(m.ok&&m.P.distanceToSquared(s.P)<.5){const i=1/dt,a=.6;m.vP.lerp(MT.copy(s.P).sub(m.P).multiplyScalar(i),a);for(let j=0;j<2;j++){m.vW[j].lerp(MT.copy(s.wl[j]).sub(m.W[j]).multiplyScalar(i),a);m.vA[j].lerp(MT.copy(s.al[j]).sub(m.A[j]).multiplyScalar(i),a)}for(let j=0;j<8;j++)m.vE[j]=lerp(m.vE[j],(s.e[j]-m.E[j])*i,a);
      MQ.copy(m.Q).invert().premultiply(s.Q);if(MQ.w<0)MQ.set(-MQ.x,-MQ.y,-MQ.z,-MQ.w);const h=Math.sqrt(Math.max(0,1-MQ.w*MQ.w));if(h>1e-4){m.ax.set(MQ.x/h,MQ.y/h,MQ.z/h);m.wv=2*Math.acos(Math.min(1,MQ.w))*i}else m.wv=0}else{m.vP.set(0,0,0);m.wv=0;for(let j=0;j<2;j++){m.vW[j].set(0,0,0);m.vA[j].set(0,0,0)}m.vE.fill(0)}
      m.P.copy(s.P);m.Q.copy(s.Q);for(let j=0;j<2;j++){m.W[j].copy(s.wl[j]);m.A[j].copy(s.al[j])}m.E.set(s.e);m.ok=1}}
  /* weight: the spine and head give a little when the hips speed up or stop */
  sway(dt,P,qr){const w=this.wg;if(!(dt>1e-4))return w;if(!w.P){w.P=P.clone();return w}MT.copy(P).sub(w.P);w.P.copy(P);if(MT.lengthSq()>.3){w.V.set(0,0,0);w.p.fill(0);w.v.fill(0);return w}MT.divideScalar(dt);const a=MW.copy(MT).sub(w.V).divideScalar(Math.max(dt,.008));w.V.lerp(MT,.5);a.clampLength(0,38).applyQuaternion(MQ.copy(qr).invert());const A=[a.x,a.y,a.z],n=Math.ceil(dt/.012),h=dt/n;for(let q=0;q<n;q++)for(let j=0;j<3;j++){w.v[j]+=(-230*w.p[j]-17*w.v[j]+A[j]*.5)*h;w.p[j]+=w.v[j]*h}return w}
  bonePt(n,off,out){const i=BI[n];return out.copy(off).multiplyScalar(this.s).applyQuaternion(this.rot[i]).add(this.pos[i])}
  /* rp,ry: root (or shared move frame) position and heading */
  solve(o,rp,ry,dt,opp,floorAt){this.ok=1;const v=o.v,s=this.s,st=this.st,ad=this.add;const qr=QA.setFromAxisAngle(T1.set(0,1,0),ry).clone();
    const P=st.P.set(v[0]*s,v[1]*s,v[2]*s).applyQuaternion(qr).add(rp),Q=st.Q.copy(qr).multiply(eq(QB,v[3],v[4],v[5]));P.y+=ad.y*s;const SX=this.springs?this.springs(dt):null;if(SX){P.x+=SX[6]*s;P.z+=SX[7]*s;P.y+=SX[8]*s*.6}if(this.off)P.add(this.off);if(this.bo)P.y+=this.bo;if(this.lf)P.y+=this.lf;if(this.rb)P.y+=this.rb;
    const e=st.e;e[0]=v[6]+ad.b;e[1]=v[7]+ad.t;e[2]=v[8]+ad.s;e[3]=v[9]+ad.hp+this.lookP;e[4]=v[10]+ad.hy+this.look;e[5]=v[11];e[6]=v[12];e[7]=v[13];if(SX){e[0]+=SX[0];e[1]+=SX[1];e[2]+=SX[2];e[3]+=SX[3];e[4]+=SX[4];e[5]+=SX[5]}
    let fu=1,F=this.fade;if(F){this.fT+=dt;fu=smooth(this.fT/this.fD);if(this.fT>=this.fD){F=this.fade=null;fu=1}else{const K=.075*(1-Math.exp(-this.fT/.075));F.K=K;P.lerp(MT.copy(F.P).addScaledVector(F.vP,K),1-fu);Q.slerp(MQ.setFromAxisAngle(F.ax,F.wv*K).multiply(F.Q),1-fu);for(let i=0;i<8;i++)e[i]=lerp(F.e[i]+F.vE[i]*K,e[i],fu)}}
    const wg=this.sway(dt,P,qr).p;const ex=this.ex||0;this.br+=dt*(2.1+2.6*ex);const bz=clamp(wg[2]*58,-11,11),bx=clamp(wg[0]*50,-9,9),bq=Math.sin(this.br)*(.9+2.4*ex),E0=[e[0],e[2],e[3]];
    /* people fold at the hips: the pelvis tips first and slides back over the heels, and the back only curves for what is left */
    const Q0=Q.clone(),P0=P.clone();let lift=0;const upr=clamp(T1.set(0,1,0).applyQuaternion(Q).y*1.25),B0=e[0],hs=B0>0?lerp(.16,.30+.34*smooth(B0/75),upr):lerp(.10,.30,upr),pb=B0*hs,pt=e[1]*.20*upr,ps=e[2]*.22*upr;let Qp=Q;
    if(Math.abs(pb)+Math.abs(pt)+Math.abs(ps)>.05){const hc=T2.set(0,-.045*s,0).applyQuaternion(Q).clone();Qp=Q.clone().multiply(eq(QB,pb,pt,ps));const back=(B0>0?.0024:.0016)*B0*upr*s;P.add(hc).sub(T2.set(0,-.045*s,0).applyQuaternion(Qp)).add(T2.set(-e[2]*.0016*upr*s,-Math.abs(back)*.10,-back).applyQuaternion(Q))}Q.copy(Qp);
    const rb=B0-pb,rt=e[1]-pt,rs=e[2]-ps;this.bend=rb;this.bside=rs;
    let p1,q1,p2,q2;const E1=eq(_q(),(rb-bz+bq)*.48,rt*.4,(rs+bx)*.5),E2=eq(_q(),(rb-bz+bq)*.52,rt*.6,(rs+bx)*.5),fy=this.cap&&!this.noRest?(floorAt?floorAt(P.x,P.z):rp.y):null;
    /* a trunk rests on its own thickness: heavy people lie higher than thin ones and nobody sinks into the mat */
    for(let it=0;it<3;it++){this.set('hips',P,Q);p1=T1.copy(this.o.spine).applyQuaternion(Q).add(P).clone();q1=Q.clone().multiply(E1);this.set('spine',p1,q1);p2=T1.copy(this.o.chest).applyQuaternion(q1).add(p1).clone();q2=q1.clone().multiply(E2);this.set('chest',p2,q2);if(fy==null||P.y-fy>.62*s&&p2.y-fy>.62*s)break;let up=0;const G=floorAt||(()=>fy);for(const n of['hips','spine','chest']){const c=this.cap[n],R=this.rot[c.b],d=T3.set(0,-1,0).applyQuaternion(MQ.copy(R).invert()),sp=c.r*.98*s*Math.hypot(d.x*c.k,d.y*.55,d.z),y=T4.copy(c.e).multiplyScalar(.5*s).applyQuaternion(R).add(this.pos[c.b]);up=Math.max(up,G(y.x,y.z)+sp+.010*s-y.y)}for(let i=0;i<2;i++){const a=this.arm[i],b=this.legs[i],h=T4.copy(a.cl).add(a.sh).applyQuaternion(q2).add(p2);up=Math.max(up,G(h.x,h.z)+this.cap.uarmL.r*1.22*s-h.y);const t=T4.copy(b.hp).applyQuaternion(Q).add(P);up=Math.max(up,G(t.x,t.z)+this.cap.thighL.r*1.08*s-t.y)}if(up<.003)break;P.y+=up;lift+=up}
    const p3=T1.copy(this.o.neck).applyQuaternion(q2).add(p2).clone(),q3=q2.clone().multiply(eq(QB,(e[3]-bz*1.1-clamp(wg[1]*60,-10,10))*.45,e[4]*.4,e[5]*.45));this.set('neck',p3,q3);
    const p4=T1.copy(this.o.head).applyQuaternion(q3).add(p3).clone(),q4=q3.clone().multiply(eq(QB,e[3]*.55,e[4]*.6,e[5]*.55));this.set('head',p4,q4);if(fy!=null&&this.cap){const c=T3.set(0,.105*s,.012*s).applyQuaternion(q4).add(p4),r=this.cap.head.r*.98*s,G=floorAt||(()=>fy),dy=G(c.x,c.z)+r-c.y;if(dy>.002){const v=T4.copy(c).sub(p3),L=v.length(),hx=Math.hypot(v.x,v.z);if(L>1e-3&&hx>1e-3){const a0=Math.atan2(v.y,hx),a1=Math.asin(clamp((v.y+dy)/L,-1,1)),qx=QB.setFromAxisAngle(T5.set(v.z/hx,0,-v.x/hx),-(a1-a0));q3.premultiply(qx);this.set('neck',p3,q3);q4.premultiply(qx);p4.sub(p3).applyQuaternion(qx).add(p3);this.set('head',p4,q4)}}}
    const yawQ=QC.setFromAxisAngle(T1.set(0,1,0),ry+v[4]*D2R).clone(),qi=q2.clone().invert();
    const place=(F0,c,sg,arm,sh,out)=>{ // a limb target, in whichever frame the key named
      if(F0==='c')return out.set(c[0]*sg*s,c[1]*s,c[2]*s).applyQuaternion(q2).add(sh);
      if(F0==='p')return out.set(c[0]*sg*s,c[1]*s,c[2]*s).applyQuaternion(Q0).add(sh);
      if(F0==='r')return out.set(c[0]*sg*s,(c[1]+(arm?0:.092))*s,c[2]*s).applyQuaternion(qr).add(rp);
      if(F0==='g'){out.set(c[0]*sg*s,0,c[2]*s).applyQuaternion(yawQ);out.x+=P.x;out.z+=P.z;out.y=rp.y+(c[1]+(arm?0:.092))*s;return out}
      if(opp&&F0[0]==='o'){opp.bonePt(F0.slice(2),out.set(c[0],c[1],c[2]).clone(),out);if(arm&&this.cap)CT.grip(this,opp,F0.slice(2),out,sh,GP);return out}
      return out.set(.05*sg*s,-.4*s,.1*s).applyQuaternion(q2).add(sh)};
    const mix=(k,at,sg,arm,sh,out)=>{GP.on=0;const fa=o.a.F[k],fb=o.b.F[k];if(fa===fb)return place(fa,[v[at],v[at+1],v[at+2]],sg,arm,sh,out);
      place(fa,o.a.v.subarray(at,at+3),sg,arm,sh,T4);const A=T4.clone(),ga=GP.on;GP.on=0;place(fb,o.b.v.subarray(at,at+3),sg,arm,sh,T5);GP.on=(ga?1-o.u:0)+(GP.on?o.u:0);return out.copy(A).lerp(T5,o.u)};
    const nr=this.near&&this.near.ok&&this.near.cap?this.near:null,me=this.cap?this:null,lm=this.limp||0;
    const fl=(x,z)=>floorAt?floorAt(x,z):rp.y;
    for(let i=0;i<2;i++){const a=this.arm[i],k=i?'R':'L',sg=a.sg,cp=T1.copy(a.cl).applyQuaternion(q2).add(p2).clone(),s0=T1.copy(a.sh).applyQuaternion(q2).add(cp).clone();
      const W=mix(k,I[k],sg,1,s0,_v());let pl=_v().set(v[I['e'+k]]*sg,v[I['e'+k]+1],v[I['e'+k]+2]);
      let loc=W.clone().sub(s0).applyQuaternion(qi);if(F){loc.lerp(MT.copy(F.wl[i]).addScaledVector(F.vW[i],F.K),1-fu);pl.lerp(F.pl[i],1-fu);W.copy(loc).applyQuaternion(q2).add(s0)}st.wl[i].copy(loc);st.pl[i].copy(pl);const gr=GP.on;GR.n.copy(GP.n);GR.ax.copy(GP.ax);if(gr<.5&&(me||lm>.02))this.hang(i,W,lm,dt);if(gr<.4&&me){CT.push(this,W,.030*s,TK);if(nr)CT.push(nr,W,.036*s,CT.MOST)}const am=this.aim;if(am&&am.w>.001&&(am.k===i||am.two&&am.k<2))W.lerp(am.P,am.w);
      const gy=fl(W.x,W.z)+.045*s;if(W.y<gy){W.y=gy}if(this.obs)this.stay(W,.035*s);
      const L=a.l1+a.l2,up=clamp(loc.y/L,-.35,1),fw=clamp(loc.z/L,-.6,1),qc=q2.clone().multiply(eq(QB,0,-fw*sg*14,sg*((up>0?up*30:up*8)+(Math.sin(this.br)*.5+.5)*(1.2+4.5*ex))));this.set('clav'+a.c,cp,qc);
      const S=T1.copy(a.sh).applyQuaternion(qc).add(cp).clone();
      if(up>.35)pl.add(T2.set(sg*.9*up,0,.25*up));pl.applyQuaternion(q2);
      T4.copy(W);const tw0=(this.tw||(this.tw=[_v(),_v()]))[i].copy(W);if(me)this.drag(i,S,W,pl,dt);this.limb(S,W,pl,a,'uarm'+a.c,'farm'+a.c,a.ri,a.ri,qc,'usw'+a.c,me?(E,n)=>{let m=CT.push(this,E,.034*s,TK);if(nr)m+=CT.push(nr,E,.040*s,CT.TRUNK);const y=fl(E.x,E.z)+Math.max(.045,this.cap.uarmL.r*1.02)*s;if(E.y<y){m+=y-E.y;E.y=y}if(this.obs)m+=this.stay(E,.045*s);return m}:null);
      const hi=BI['hand'+a.c],qh=this.rot[BI['farm'+a.c]].clone().multiply(QB.setFromAxisAngle(a.d0,(v[I.tw+i]||0)*D2R*sg));if(me&&this.eg)this.trail(i,this.pos[BI['farm'+a.c]],dt);(this.miss||(this.miss=[_v(),_v()]))[i].copy(tw0).sub(W).multiplyScalar(gr>.5?1:0);if(gr>.02&&this.cap){/* palm to the skin, fingers along it */const fd=T2.copy(a.d0).applyQuaternion(this.rot[BI['farm'+a.c]]);T3.copy(fd).addScaledVector(GR.n,-fd.dot(GR.n));if(T3.lengthSq()<.06)T3.copy(GR.ax).cross(GR.n);T3.normalize();const pn=T4.copy(HZ).cross(a.d0).multiplyScalar(-sg).normalize();/* rest palm */MB.makeBasis(a.d0,pn,T5.copy(a.d0).cross(pn));QG.setFromRotationMatrix(MB).invert();const w=T1.copy(GR.n).negate();MB.makeBasis(T3,w,T5.copy(T3).cross(w));QH.setFromRotationMatrix(MB).multiply(QG);const an=qh.angleTo(QH);qh.slerp(QH,Math.min(1,1.25/Math.max(an,.001))*Math.min(1,gr))}{const g=fl(W.x,W.z),h=W.y-g,L=.175*s;if(h<L+.03*s&&gr<.3){const fd=T2.copy(a.d0).applyQuaternion(qh),mn=(.030*s-h)/L;if(fd.y<mn){const hx=Math.hypot(fd.x,fd.z);if(hx>1e-3){const an=Math.asin(clamp(mn,-1,1))-Math.asin(clamp(fd.y,-1,1));qh.premultiply(QB.setFromAxisAngle(T3.set(fd.z/hx,0,-fd.x/hx),-an))}}}this.flatH=clamp((h-.03*s)/(.12*s))}this.set(hi,W,qh);this.wr[i].copy(W);
      const cu=(clamp(lerp(clamp(e[6+i],0,1),.52,Math.min(1,gr)*.75),0,1)*.92+.08)*(gr<.3?this.flatH:1);const kp=T1.copy(a.k).applyQuaternion(qh).add(W).clone(),kq=qh.clone().multiply(QB.setFromAxisAngle(HZ,-sg*cu*1.45));this.set('f1'+a.c,kp,kq);
      this.set('f2'+a.c,T1.copy(a.k2).applyQuaternion(kq).add(kp),kq.clone().multiply(QB.setFromAxisAngle(HZ,-sg*cu*1.75)))}
    for(let i=0;i<2;i++){const a=this.legs[i],k=i?'q':'l',sg=a.sg,H=T1.copy(a.hp).applyQuaternion(Q).add(P).clone(),A=mix(k,I[k],sg,0,H,_v());
      if(F)A.lerp(MT.copy(F.al[i]).addScaledVector(F.vA[i],F.K),1-fu);st.al[i].copy(A);
      const g=fl(A.x,A.z),gy=g+.088*s,on=clamp(1-(A.y-gy)/(.16*s));if(A.y<gy)A.y=gy;if(me&&on<.35)this.hang(2+i,A,lm*.8,dt);else if(this.hg)this.hg[2+i].ok=0;if(this.plant)this.foot(i,A,on,gy,dt);if(nr)CT.push(nr,A,.052*s,CT.TRUNK);const am=this.aim;if(am&&am.w>.001&&(am.k===2+i||am.two&&am.k>1)){MT.copy(am.P);if(am.two)MT.addScaledVector(T5.set(sg*.085*s,0,0).applyQuaternion(qr),1);A.lerp(MT,am.w)}if(A.y<gy)A.y=gy;if(this.obs)this.stay(A,.060*s);if(i&&this.cap){const B=this.an[0],w=.150*s,dy=Math.abs(A.y-B.y);if(dy<.26*s){const r=T4.set(-1,0,0).applyQuaternion(Q);r.y=0;if(r.lengthSq()>.2){r.normalize();const x=A.x-B.x,z=A.z-B.z,al=x*r.x+z*r.z,ot=Math.sqrt(Math.max(0,x*x+z*z-al*al)),nd=ot<.30*s?w*Math.sqrt(1-(ot/(.30*s))**2)*(1-dy/(.26*s)*.5):0;if(al<nd&&al>-.34*s){A.x+=r.x*(nd-al);A.z+=r.z*(nd-al)}}}}
      let sp=v[I.k+i],tp=v[I.f+i];if(F){sp=lerp(F.k[i],sp,fu);tp=lerp(F.f[i],tp,fu)}st.k[i]=sp;st.f[i]=tp;
      const pl=_v().set(Math.sin((sp+5)*D2R)*sg,.0,Math.cos((sp+5)*D2R)).applyQuaternion(Q0);if(me)this.drag(2+i,H,A,pl,dt);
      this.hipTurn(H,A,pl,Q,a);
      this.limb(H,A,pl,a,'thigh'+a.c,'shin'+a.c,a.ri,a.ri2,Q,'tsw'+a.c,me?Object.assign(E=>{let m=nr?CT.push(nr,E,.060*s,CT.TRUNK):0;const y=fl(E.x,E.z)+this.cap.shinL.r*1.12*s;if(E.y<y){m+=y-E.y;E.y=y}if(i)m+=this.kneeOff(E);if(this.obs)m+=this.stay(E,.060*s);return m},{n:2}):null);
      if(me&&this.eg)this.trail(2+i,this.pos[BI['shin'+a.c]],dt);const qs=this.rot[BI['shin'+a.c]],fw=T2.set(0,0,1).applyQuaternion(qs);fw.y=0;const up=T3.set(0,1,0).applyQuaternion(qs).y;
      /* standing on it, the sole is flat and the toes go where the knee goes; off the floor it hangs from the ankle */
      const qf=qs.clone().multiply(eq(QB,28+tp,0,0)),ow=on*smooth(clamp((up-.15)/.35)),fk=this.plant&&this.fk&&this.fk[i];if(ow>0&&fw.lengthSq()>.004){let yw=Math.atan2(fw.x,fw.z),hv=null;{const h=T4.set(0,0,1).applyQuaternion(Q),hh=Math.hypot(h.x,h.z);if(hh>.3){const hy=Math.atan2(h.x,h.z);if(hh>.6)hv=hy;const d=angd(hy,yw),m=Math.abs(d);if(m<2){const out=d*sg>0,e=Math.min(out?.85:.45,m*m/(m+.30));yw=hy+lerp(d,Math.sign(d)*e,smooth(clamp((hh-.3)/.4)))}}}if(fk&&fk.m&&dt>0){if(fk.w==null||!isFinite(fk.w))fk.w=yw;const e=angd(fk.w,yw),k=fk.go?1-Math.exp(-16*dt):0;fk.w+=e*k;const r=angd(fk.w,yw);if(Math.abs(r)>.33){fk.w=yw-Math.sign(r)*.33;if(!fk.go&&!(this.fk[1-i]&&this.fk[1-i].go)){fk.go=1;fk.t=0;fk.sx=fk.x;fk.sz=fk.z}}yw=fk.w}else if(fk)fk.w=yw;if(hv!=null){const d=angd(hv,yw)*sg;yw=hv+sg*clamp(d,-.35,.80)*(1-smooth(clamp((Math.abs(d)-1.7)/.8)))}qf.slerp(QB.setFromAxisAngle(T3.set(0,1,0),yw).multiply(eq(QC,tp,0,0)),ow)}else if(fk)fk.w=null;
      /* toes do not go through the floor: the ankle gives whichever way is shorter */
      {const fy=T3.set(0,0,1).applyQuaternion(qf).y,uy=T4.set(0,1,0).applyQuaternion(qf).y,mn=(g+.030*s-A.y+uy*.045*s)/(.185*s);if(fy<mn){const R=Math.hypot(fy,uy);if(R>.05){const al=Math.atan2(uy,fy),b=Math.acos(clamp(mn/R,-1,1)),n1=angd(0,-al+b),n2=angd(0,-al-b);let th=Math.abs(n1)<Math.abs(n2)?n1:n2;if(up<.3&&th<0)th=Math.max(n1,n2);qf.multiply(QB.setFromAxisAngle(T3.set(1,0,0),clamp(th,-1.1,1.4)))}}}
      this.set('foot'+a.c,A,qf);this.an[i].copy(A)}
    /* the pose keeps its own idea of where the root is; the pelvis tilt is only for show */
    P.copy(P0);P.y+=lift;Q.copy(Q0);this.track(dt);
    // hair trails behind the head
    const g1=T1.copy(this.o.hair1).applyQuaternion(q4).add(p4).clone(),tip=T2.set(0,-.22*s,-.03*s).applyQuaternion(q4).add(g1).clone();tip.y-=.05*s;
    if(!this.hp||this.hp.distanceToSquared(tip)>1){this.hp=tip.clone();this.hv=_v()}if(dt>0){const n=Math.min(dt,.033);this.hv.addScaledVector(T3.copy(tip).sub(this.hp),130*n).multiplyScalar(Math.exp(-7*n));this.hp.addScaledVector(this.hv,n)}
    const hd=T3.copy(this.hp).sub(g1).normalize().clone(),hr=T4.copy(tip).sub(g1).normalize().clone(),lim=hd.dot(hr);if(lim<.3)hd.lerp(hr,.5).normalize();const hq=QB.setFromUnitVectors(hr,hd).clone(),h1=_q().slerp(hq,.55).multiply(q4);this.set('hair1',g1,h1);this.set('hair2',T1.copy(this.o.hair2).applyQuaternion(h1).add(g1),hq.multiply(q4));
    for(let i=0;i<this.bones.length;i++)this.bones[i].matrixWorld.compose(this.pos[i],this.rot[i],ONE);
    // loose clothing trails the hips and hangs toward the floor
    const lp=this.lp||=P.clone();if(lp.distanceToSquared(P)>1)lp.copy(P);const vx=dt>0?Math.min(1,P.distanceTo(this.pp||P)/dt/4):0;this.pp=(this.pp||new V3()).copy(P);lp.lerp(P,1-Math.exp(-7*dt));const sw=this.sw.uSway.value;sw.copy(lp).sub(P);const m=sw.length(),mx=.13*s;if(m>mx)sw.multiplyScalar(mx/m);sw.y-=.05*s*(1-Math.max(0,T1.set(0,1,0).applyQuaternion(Q).y));this.sw.uFl.value+=((.0015+.011*vx)-this.sw.uFl.value)*Math.min(1,dt*8);this.sw.uTm.value+=dt;if(this.after)this.after(dt,floorAt)}
  limb(S,W,pl,a,n1,n2,r1,r2,qpar,sw,avoid){const n=T2.copy(W).sub(S);let L=n.length()||.001;n.divideScalar(L);const mx=(a.l1+a.l2)*.9985,mn=Math.abs(a.l1-a.l2)+.06*this.s;if(L>mx){L=mx;W.copy(S).addScaledVector(n,L)}if(L<mn){L=mn;W.copy(S).addScaledVector(n,L)}
    const x=(a.l1*a.l1-a.l2*a.l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,a.l1*a.l1-x*x));pl.addScaledVector(n,-pl.dot(n));if(pl.lengthSq()<1e-6)pl.set(n.y,-n.x,.01);pl.normalize();
    const n0=n.clone(),E=T3.copy(S).addScaledVector(n,x).addScaledVector(pl,h).clone();for(let z=0;avoid&&h>.02&&z<(avoid.n||4)&&avoid(E,n0)>.004;z++){/* the elbow or knee swings round whatever is in its way */const q=U3.copy(E).sub(S);q.addScaledVector(n0,-q.dot(n0));if(q.lengthSq()>1e-6){q.normalize();const u=pl.dot(q);pl.lerp(q,u>.35?.85:u>-.3?.55:.25).normalize();E.copy(S).addScaledVector(n0,x).addScaledVector(pl,h)}}if(avoid&&avoid.n&&h>.004){/* a hip only turns so far, whatever is under the knee */const f=U3.set(0,0,1).applyQuaternion(MQ.setFromUnitVectors(T4.copy(a.d0).applyQuaternion(qpar),T5.copy(E).sub(S).normalize()).multiply(qpar));f.addScaledVector(n0,-f.dot(n0));if(f.lengthSq()>.01){f.normalize();const an=Math.atan2(T5.copy(f).cross(pl).dot(n0),f.dot(pl)),mx=1.08;if(Math.abs(an)>mx){pl.applyAxisAngle(n0,Math.sign(an)*mx-an);E.copy(S).addScaledVector(n0,x).addScaledVector(pl,h)}}}
    n.copy(n0);const hg=T4.copy(n).cross(pl).normalize().clone();const d1=T5.copy(E).sub(S).normalize().clone(),d2=_v().copy(W).sub(E).normalize();
    this.set(n1,S,this.basis(d1,hg,QB).multiply(r1));this.set(n2,E,this.basis(d2,hg,QB).multiply(r2));
    const cur=U3.copy(a.d0).applyQuaternion(qpar);this.set(sw,S,QB.setFromUnitVectors(cur,d1).multiply(qpar))}
}

/* ---------- sculpting service: workers with a page fallback ---------- */
const Forge={ws:[],q:new Map(),n:0,
  init(){try{for(let i=0;i<Math.min(3,Math.max(1,(navigator.hardwareConcurrency||2)-1));i++){const w=new Worker('js/sculpt.js');w.jobs=0;w.t0=performance.now();w.onmessage=e=>{w.up=1;const c=this.q.get(e.data.id);if(!c)return;this.done(e.data.id);e.data.err?c.no(new Error(e.data.err)):c.ok(e.data.r)};w.onerror=()=>this.drop(w);w.postMessage({id:-1,op:'hello'});this.ws.push(w)}}catch(e){this.ws=[]}},
  done(id){const c=this.q.get(id);if(c){this.q.delete(id);c.w.jobs--;clearTimeout(c.tm)}},
  drop(w){this.ws=this.ws.filter(x=>x!==w);for(const[id,c]of[...this.q])if(c.w===w){this.done(id);c.local()}},
  get idle(){return this.q.size===0},
  /* the least busy helper gets the job; if none answers in good time the page does it itself */
  run(op,arg,q){return new Promise((ok,no)=>{const local=()=>setTimeout(()=>{try{ok(op==='car'?Sculpt.sculptCar(arg):op==='over'?Sculpt.sculptOver(arg,q):Sculpt.sculptBody(arg,q))}catch(e){no(e)}},0);if(!this.ws.length)return local();const up=this.ws.filter(w=>w.up),w=(up.length?up:this.ws).slice().sort((a,b)=>a.jobs-b.jobs)[0],id=++this.n,c={ok,no,local,w};w.jobs++;this.q.set(id,c);
    c.tm=setTimeout(()=>{if(!this.q.has(id))return;if(!w.up||performance.now()-w.t0>4000)this.drop(w);else{this.done(id);local()}},w.up?1800+w.jobs*700:1200);w.t0=performance.now();w.postMessage({id,op,arg,q})})}};
function geo(m,s=1){const g=new THREE.BufferGeometry(),p=m.pos;if(s!==1&&!m.sc){m.sc=1;for(let i=0;i<p.length;i++)p[i]*=s}g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(m.nor,3));if(m.rest)g.setAttribute('rest',new THREE.BufferAttribute(m.rest,3));if(m.fx)g.setAttribute('flx',new THREE.BufferAttribute(m.fx,3));g.setAttribute('ao',new THREE.BufferAttribute(m.ao,1));g.setAttribute('part',new THREE.BufferAttribute(m.part,1));g.setAttribute('loose',new THREE.BufferAttribute(m.loose,1));g.setAttribute('skinIndex',new THREE.BufferAttribute(m.si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(m.sw,4));g.setIndex(new THREE.BufferAttribute(m.idx,1));g.boundingSphere=new THREE.Sphere(new V3(),1e5);return g}
const TK=['spine','chest','hips'],GP={on:0,n:new V3(),ax:new V3()},GR={n:new V3(),ax:new V3()},QG=new Q4(),QH=new Q4();
/* loose limbs have weight: they lag, swing and drop */
Rig.prototype.hang=function(i,W,lm,dt){const H=this.hg||(this.hg=[0,1,2,3].map(()=>({q:_v(),v:_v(),ok:0}))),h=H[i];if(!h.ok||h.q.distanceToSquared(W)>.8||!(dt>0)){h.q.copy(W);h.v.set(0,0,0);h.ok=1;return}const n=Math.ceil(dt/.009),e=dt/n,k=lerp(1050,95,Math.min(1,lm*1.5)),c=lerp(42,7.5,Math.min(1,lm*1.5));for(let q=0;q<n;q++){h.v.x+=((W.x-h.q.x)*k-h.v.x*c)*e;h.v.y+=((W.y-h.q.y)*k-h.v.y*c-6.5*lm)*e;h.v.z+=((W.z-h.q.z)*k-h.v.z*c)*e;h.q.addScaledVector(h.v,e)}W.lerp(h.q,Math.min(1,.55+lm))};
/* elbows and knees arrive a beat after the hand or foot, and swing past before they settle */
Rig.prototype.drag=function(i,S,W,pl,dt){const G=this.eg||(this.eg=[0,1,2,3].map(()=>({q:_v(),v:_v(),ok:0}))),h=G[i];if(!h.ok||!(dt>0))return;const n=U1.copy(W).sub(S).normalize(),d=U2.copy(h.q).sub(S);d.addScaledVector(n,-d.dot(n));if(d.lengthSq()<4e-4*this.s)return;d.normalize();const p=U3.copy(pl).addScaledVector(n,-pl.dot(n)).normalize();if(d.dot(p)<-.2)return;pl.copy(p).lerp(d,i<2?.62:.40)};
Rig.prototype.trail=function(i,E,dt){const h=this.eg[i];if(!h.ok||h.q.distanceToSquared(E)>.35){h.q.copy(E);h.v.set(0,0,0);h.ok=1;return}if(!(dt>0))return;const n=Math.ceil(dt/.009),e=dt/n,k=i<2?330:620,c=i<2?17:30;for(let q=0;q<n;q++){h.v.x+=((E.x-h.q.x)*k-h.v.x*c)*e;h.v.y+=((E.y-h.q.y)*k-h.v.y*c)*e;h.v.z+=((E.z-h.q.z)*k-h.v.z*c)*e;h.q.addScaledVector(h.v,e)}};
/* a planted foot stays where it is until the body has moved far enough to need a step */
Rig.prototype.foot=function(i,A,on,gy,dt){const L=this.fk||(this.fk=[{},{}]),f=L[i],o=L[1-i],s=this.s;if(on<.75){f.m=0;return}if(!f.m||!isFinite(f.x)){f.m=1;f.x=A.x;f.z=A.z;f.t=0;f.go=0;return}const d=Math.hypot(A.x-f.x,A.z-f.z);if(d>.75*s){f.x=A.x;f.z=A.z;f.go=0;return}if(!f.go&&d>.115*s&&!(o.go&&d<.24*s)){f.go=1;f.t=0;f.sx=f.x;f.sz=f.z}if(f.go){f.t+=dt/lerp(.24,.13,clamp(d/(.4*s)));const u=smooth(f.t);f.x=lerp(f.sx,A.x,u);f.z=lerp(f.sz,A.z,u);A.y=Math.max(A.y,gy+Math.sin(clamp(f.t)*Math.PI)*.055*s);if(f.t>=1)f.go=0}A.x=f.x;A.z=f.z};
/* the second knee goes round the first leg, not through it */
Rig.prototype.kneeOff=function(E){let m=0;const p=this.pos,s=this.s,R=(this.cap.thighL.r+this.cap.shinL.r)*.80*s;for(const[a,b,k]of[[BI.thighL,BI.shinL,1],[BI.shinL,BI.footL,.85]]){const A=p[a],B=p[b],d=U1.copy(B).sub(A),t=clamp(U2.copy(E).sub(A).dot(d)/(d.lengthSq()||1),a===BI.thighL?.45:0,1),o=U2.copy(E).sub(U3.copy(A).addScaledVector(d,t)),l=o.length(),r=R*k;if(l<r&&l>1e-4){E.addScaledVector(o,(r-l)/l);m+=r-l}}return m};
/* a hip only turns so far. the knee may point out or a little in, never sideways past that and never backwards */
Rig.prototype.hipTurn=function(H,A,pl,Q,a){const n=U1.copy(A).sub(H),L=n.length();if(L<1e-4)return;n.divideScalar(L);const d=U2.copy(a.d0).applyQuaternion(Q),c=d.dot(n);if(c<-.94)return;
  const f=U3.set(0,0,1).applyQuaternion(Q).applyQuaternion(QG.setFromUnitVectors(d,n));f.addScaledVector(n,-f.dot(n)).normalize();
  const px=pl.dot(n);pl.addScaledVector(n,-px);const l=pl.length(),w0=smooth(clamp((l-.12)/.3));/* a pole along the leg says nothing */if(l>1e-4)pl.divideScalar(l);else pl.copy(f);
  const sx=T4.copy(n).cross(f),x=pl.dot(f),y=pl.dot(sx);/* + is towards the left of the body looking down the leg */let t=Math.atan2(y,x)*-a.sg;/* + is out */const m=Math.abs(t);const fx=clamp((1-L/(a.l1+a.l2))*2.2);let q=clamp(t,-lerp(.18,.40,fx),lerp(.42,1.0,fx));if(m>1.6)q*=1-smooth(clamp((m-1.6)/1.3));q*=w0;q*=-a.sg;pl.copy(f).multiplyScalar(Math.cos(q)).addScaledVector(sx,Math.sin(q))};
const lookScale=l=>l.h/1.85;
class Body{ // one visible brawler: meshes + rig
  /* the body and the coat are separate jobs, so two helpers can share the work */
  static part(op,l,q){const p=bodyParams(l);if(op==='body')p.over=null;const k=op+JSON.stringify(p)+l.h+q,M=Forge.C||=new Map();let r=M.get(k);if(r){M.delete(k);M.set(k,r);return r}r=Forge.run(op,p,q);M.set(k,r);r.then(()=>r.ok=1,()=>M.delete(k));if(M.size>(View.mobile?14:34))M.delete(M.keys().next().value);return r}
  static coat(l){return!!(l.over&&Sculpt.LAYERS[l.over])}
  static async make(l,q=1){const c=Body.coat(l)?Body.part('over',l,q):null,r=await Body.part('body',l,q),o=c?await c:null;return new Body(l,o&&o.over?{...r,over:o.over}:r,q>1.9)}
  /* for the menus: whoever is picked is on screen as soon as the body is ready */
  static async quick(l){const r=await Body.part('body',l,1);return new Body(l,r,false,true)}
  dress(o){if(!o||this.gone||this.over)return;this.over=this.add(o,layerMaterial(this.look,this.look.over,this.s,this.rig));this.over.visible=!!this.worn;this.tuck()}
  constructor(l,r,plain,late){this.look=l;const s=this.s=lookScale(l);this.rig=new Rig(r.J,s);if(!plain)this.rig.cap=CT.measure(r,this.rig);this.tex=makeSkin(l,r.J,plain,late);this.group=new THREE.Group();this.mats=[];
    const add=(m,mat)=>{const k=new THREE.SkinnedMesh(geo(m,s),mat);k.bindMode='detached';k.bind(this.rig.skel,new THREE.Matrix4());k.frustumCulled=false;k.castShadow=true;k.receiveShadow=true;k.matrixAutoUpdate=false;this.group.add(k);this.mats.push(mat);if(!plain){const o=new THREE.SkinnedMesh(k.geometry,inkMaterial(m.loose&&(mat===this.mat||mat.userData.t)?this.rig:null,s,mat===this.mat?this.u.uJaw:null));o.bindMode='detached';o.bind(this.rig.skel,new THREE.Matrix4());o.frustumCulled=false;o.castShadow=o.receiveShadow=false;o.matrixAutoUpdate=false;o.isInk=true;k.ink=o;o.visible=INK.on;k.add(o);INK.all.add(o)}return k};
    this.add=add;this.mat=bodyMaterial(this.tex,s,this.rig);this.u=this.mat.userData.u;if(l.glow)this.u.uEye.value.set(l.glow).multiplyScalar(2.4);this.mesh=add(r.body,this.mat);if(r.hair)this.hair=add(r.hair,hairMaterial(l.hairC,s));if(r.hat){this.hat=add(r.hat,hairMaterial(l.hatC,s,true,['hardhat','miner','helmet','crown'].includes(l.hat)?.28:null,l.hat==='bandana'));if(l.hat==='crown')this.hat.material.metalness=.9}
    if(r.gear){this.gear=add(r.gear,hairMaterial(l.gearC||'#141416',s,true,l.gear==='bandit'||l.gear==='patch'?.8:.12))}
    if(r.over){this.over=add(r.over,layerMaterial(l,l.over,s,this.rig))}if(r.skirt)this.skirt=add(r.skirt,layerMaterial(l,l.low,s,this.rig));
    if(l.over==='cape'){this.cape=new Cape(l,this.rig);this.group.add(this.cape.m);this.over=this.cape.m}
    this.fx={cur:-1,t:0,bl:1+Math.random()*3,talk:0,jaw:0};this.rig.after=(dt,fl)=>{if(this.cape&&this.cape.m.visible)this.cape.step(dt,fl);this.tick(dt)};this.wear(l.overOn==='match')}
  wear(v){if(this.over)this.over.visible=!!v;this.worn=!!v;this.tuck()}
  /* legs draw in a little under a long coat so they never poke through it */
  tuck(){const L=Sculpt.LAYERS[this.look.over];this.u.uCoat.value=this.worn&&this.over&&L&&L.hem<.9?L.hem:0}
  face(n){this.want=n}
  /* muscles swell as joints bend, and softer parts lag behind when the body moves */
  flex(dt){const r=this.rig,P=r.pos,F=this.u.uFx.value,k=1-Math.exp(-14*dt),bend=(a,b,c)=>{MT.copy(P[a]).sub(P[b]).normalize();MW.copy(P[c]).sub(P[b]).normalize();return 1-clamp(Math.acos(clamp(MT.dot(MW),-1,1))/Math.PI,0,1)};if(!r.ok)return;
    for(let i=0;i<2;i++){const c='LR'[i],e=bend(BI['uarm'+c],BI['farm'+c],BI['hand'+c]),n=bend(BI['thigh'+c],BI['shin'+c],BI['foot'+c]),z=[smooth((e-.10)/.55),1-smooth(e/.35),.35+.65*smooth((.42-n)/.35)*(.4+.6*smooth(n/.12)),smooth((n-.05)/.5)];F[1+i]+=(z[0]-F[1+i])*k;F[3+i]+=(z[1]*.8-F[3+i])*k;F[5+i]+=(z[2]*.7-F[5+i])*k;F[7+i]+=(z[3]-F[7+i])*k}
    MQ.copy(r.rot[2]).invert();const a=MT.copy(P[8]).sub(P[2]).applyQuaternion(MQ),b=MW.copy(P[14]).sub(P[2]).applyQuaternion(MQ),sq=clamp((.62*r.s-Math.abs(a.x-b.x))/(.6*r.s));F[9]+=(sq*.9-F[9])*k;
    const j=this.jg||(this.jg={p:_v(),v:_v(),l:_v(),lv:_v(),ok:0});if(dt>1e-4){MT.copy(P[0]).add(P[2]).multiplyScalar(.5);if(!j.ok||j.l.distanceToSquared(MT)>.4){j.l.copy(MT);j.lv.set(0,0,0);j.v.set(0,0,0);j.p.set(0,0,0);j.ok=1}else{const h=Math.min(dt,.033);MW.copy(MT).sub(j.l).divideScalar(dt);j.l.copy(MT);T5.copy(MW).sub(j.lv).divideScalar(Math.max(dt,.008)).clampLength(0,45);j.lv.copy(MW);for(let q=0;q<2;q++){j.v.addScaledVector(j.p,-260*h/2).addScaledVector(j.v,-9*h/2).addScaledVector(T5,-h/2*.9);j.p.addScaledVector(j.v,h/2)}j.p.clampLength(0,.075)}
      this.u.uJg.value.copy(j.p).applyQuaternion(MQ)}}
  tick(dt){this.flex(dt);{const g=this.rig,u=this.u;if(u.uBd){u.uBd.value=clamp((g.bend||0)/42,-.4,1);u.uBs.value=clamp((g.bside||0)/30,-1,1)}}const f=this.fx,u=this.u;f.bl-=dt;f.gz=(f.gz??2)-dt;if(f.gz<0){f.gz=.5+Math.random()*2.6;f.lk=Math.random()<.55?-1:6+(Math.random()*2.35|0)}let w=this.tex.late?-1:this.want?EXN.indexOf(this.want):f.talk>0?-1:f.lk??-1;if((w<0||w>5)&&f.bl<0&&!this.tex.late){w=0;if(f.bl<-.11)f.bl=1.6+Math.random()*3.4}if(w!==f.cur){u.uFA.value=f.cur;u.uFB.value=w;u.uFM.value=0;f.cur=w}u.uFM.value=Math.min(1,u.uFM.value+dt*(w===0||u.uFA.value===0?22:9));
    let j={shout:1,hurt:.35,out:.55,grit:.12,smug:.05}[this.want]||0;if(f.talk>0){f.talk-=dt;f.tp=(f.tp||0)+dt*(9+4*Math.sin(f.tp*1.7||0));j=Math.max(j,.15+.75*Math.abs(Math.sin(f.tp)*Math.sin(f.tp*.37+1)))}f.jaw+=(j-f.jaw)*Math.min(1,dt*18);u.uJaw.value=f.jaw}
  dispose(){this.gone=1;clearTimeout(this.tex.lt);this.group.removeFromParent();if(this.bl){this.bl.removeFromParent();this.bl=null}this.group.children.slice().forEach(m=>{if(!m.isMesh)return;if(m.ink){INK.all.delete(m.ink);}m.geometry.dispose();m.material.userData.t?.dispose();m.material.map?.dispose()/* the material itself is let go quietly, so its compiled shader stays ready for the next brawler */});for(const k of['tb','tm','th','tf','thm'])this.tex[k].dispose();this.rig.skel.dispose()}}
