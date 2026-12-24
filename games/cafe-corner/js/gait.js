// From Wanderkith, with the cafe's sitting, serving and working poses added in acts.js.
// Moves people with motion capture (Carnegie Mellon, mocap.cs.cmu.edu). Clips hold body-independent bone
// rotations; this fits them to each body, matches step length to real ground speed and plants the feet.
import * as THREE from 'three';
const u16=s=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<a.length;i++)a[i]=b.charCodeAt(i);return new Int16Array(a.buffer);};
let M=null;export async function loadMotion(url){const d=await(await fetch(url)).json();const C={};for(const k in d.clips){const c=d.clips[k];C[k]={n:c.n,dur:c.dur,sp:c.sp,q:u16(c.q),p:u16(c.p),f:c.f};}M={B:d.bones,C};}
export const ready=()=>!!M;
const B=['hip','spine','chest','neck','head','clavL','armL','foreL','handL','clavR','armR','foreR','handR','legL','shinL','footL','toeL','legR','shinR','footR','toeR'],I=Object.fromEntries(B.map((b,i)=>[b,i])),N=B.length;
const PAR=[-1,0,1,2,3,2,5,6,7,2,9,10,11,0,13,14,15,0,17,18,19];
const NEXT={armL:'foreL',foreL:'handL',armR:'foreR',foreR:'handR',legL:'shinL',shinL:'footL',legR:'shinR',shinR:'footR'};
const Q=()=>new THREE.Quaternion(),V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),DN=V(0,-1,0),q0=Q(),q1=Q(),q2=Q(),v0=V(),v1=V(),v2=V(),v3=V(),v4=V(),E=new THREE.Euler();
const {sin,cos,min,max,abs,PI,exp,hypot}=Math,D=PI/180,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
class Pose{constructor(){this.q=new Float32Array(N*4);this.p=[0,0,0];this.f=0;}}
function sample(c,t,o){const u=((t%1)+1)%1*c.n,i=Math.floor(u)%c.n,j=(i+1)%c.n,f=u-Math.floor(u),q=c.q,a=i*N*4,b=j*N*4;for(let k=0;k<N*4;k+=4){let s=q[a+k]*q[b+k]+q[a+k+1]*q[b+k+1]+q[a+k+2]*q[b+k+2]+q[a+k+3]*q[b+k+3]<0?-1:1;for(let m=0;m<4;m++)o.q[k+m]=(q[a+k+m]*(1-f)+q[b+k+m]*f*s)/32767;}for(let m=0;m<3;m++)o.p[m]=(c.p[i*3+m]*(1-f)+c.p[j*3+m]*f)/16000;o.f=c.f?c.f[i]*(1-f)+c.f[j]*f:0;return o;}
function blend(a,b,w,from=0,to=N){if(w<=0)return a;for(let k=from*4;k<to*4;k+=4){const s=a.q[k]*b.q[k]+a.q[k+1]*b.q[k+1]+a.q[k+2]*b.q[k+2]+a.q[k+3]*b.q[k+3]<0?-1:1;let l=0;for(let m=0;m<4;m++){a.q[k+m]=a.q[k+m]*(1-w)+b.q[k+m]*w*s;l+=a.q[k+m]**2;}l=Math.sqrt(l)||1;for(let m=0;m<4;m++)a.q[k+m]/=l;}if(from===0)for(let m=0;m<3;m++)a.p[m]=a.p[m]*(1-w)+b.p[m]*w;if(from===0)a.f=a.f*(1-w)+b.f*w;return a;}
const A=new Pose(),T1=new Pose(),T2=new Pose();
const get=(P,i,q)=>q.set(P.q[i*4],P.q[i*4+1],P.q[i*4+2],P.q[i*4+3]).normalize(),put=(P,i,q)=>{P.q[i*4]=q.x;P.q[i*4+1]=q.y;P.q[i*4+2]=q.z;P.q[i*4+3]=q.w;};
// how a person of this build tends to carry themselves
export function styleOf(L){const f=/female/.test(L.skin),old=/^skin?_?old|^old/.test(L.skin),h=[...(L.id||'a')].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0;return{f,old,walk:old?(f?'walkOld':'walkOld'):f?['walkD','walkE','walkC'][h%3]:['walkA','walkC','walkB'][h%3],idle:old?'idleOld':f?['idleC','idleD','idleE'][h%3]:['idleA','idleB','idleE'][h%3],alt:f?'idleB':'idleA',talk:h%2?'talkA':'talkB',arm:f?-1:0,rate:.97+(h%7)*.01};}
export class Mover{
  constructor(h,at,L,torso){this.torso=torso;this.ab=[0,0];this.lx0=0;this.h=h;this.s=styleOf(L);this.at=at;const d=(a,b)=>V(at[b][0]-at[a][0],at[b][1]-at[a][1],at[b][2]-at[a][2]);this.fix=B.map(b=>{const q=Q();if(NEXT[b])q.setFromUnitVectors(d(b,NEXT[b]).normalize(),DN);else if(b==='handL'||b==='handR')q.setFromUnitVectors(d('fore'+b[4],b).normalize(),DN);return q;});
    this.off=B.map((b,i)=>PAR[i]<0?V(...at[b]):d(B[PAR[i]],b));this.leg=(d('legL','shinL').length()+d('shinL','footL').length());this.hipOff=V((at.legL[0]+at.legR[0])/2-at.hip[0],at.legL[1]-at.hip[1],at.legL[2]-at.hip[2]);this.ankle=at.footL[1];this.toeH=at.toeL[1];this.heel=.045;
    this.ph=Math.random();this.it=Math.random();this.w=0;this.gt=0;this.tk=0;this.tt=Math.random();this.wv=0;this.act=0;this.g=[0,0];this.drop=0;this.nrm=[0,0];this.R=B.map(Q);this.P=B.map(()=>V());this.v=0;this.lx=0;this.lz=0;this.fl=[0,0];this.py=0;this.sw=Math.random()*40;}
  tick(dt,v,o){const C=M.C,s=this.s,h=this.h,R=this.R,P=this.P;/* turning on the spot takes little steps */if(v<.25)v=max(v,min(.42,abs(o.turn||0)*.3-.12));const acc=(v-this.v)/max(dt,.001);this.v=v;const leg=this.leg,u=v/leg;
    // which gait: walk, brisk walk, jog, run, each played at the rate that keeps the feet still on the ground
    const W=C[s.walk],Bk=C.brisk,J=C.jog,Jb=C.jogB,Rn=C.run,Sp=C.sprint;let a=W,b=W,f=0;if(u<W.sp){}else if(u<Bk.sp*1.12){b=Bk;f=ss(W.sp,Bk.sp*1.12,u);}else if(u<J.sp){a=Bk;b=J;f=ss(Bk.sp*1.12,J.sp*.95,u);}else if(u<Jb.sp){a=J;b=Jb;f=(u-J.sp)/(Jb.sp-J.sp);}else if(u<Rn.sp){a=Jb;b=Rn;f=cl((u-Jb.sp)/(Rn.sp-Jb.sp));}else{a=Rn;b=Sp;f=cl((u-Rn.sp)/(Sp.sp-Rn.sp));}
    const st=(a.sp*a.dur)*(1-f)+(b.sp*b.dur)*f,small=u<W.sp?Math.sqrt(max(.1,u/W.sp)):1,rate=u/(st*small);this.ph+=dt*rate;this.gt+=((v>.12?1:0)-this.gt)*(1-exp(-(v>.12?9:7)*dt));const w=this.gt*this.gt*(3-2*this.gt)*small;
    this.it+=dt/C[s.idle].dur;this.sw+=dt;
    if(w<.999){sample(C[s.idle],this.it,A);const k=ss(.35,.65,.5+.5*sin(this.sw*.11));if(k>0)blend(A,sample(C[s.alt],this.it*.8+.3,T1),k*(s.old?0:1));if(w>.001){sample(a,this.ph,T1);if(f>0)blend(T1,sample(b,this.ph,T2),f);blend(A,T1,w);}}else{sample(a,this.ph,A);if(f>0)blend(A,sample(b,this.ph,T2),f);}
    // conversation and greetings borrow only the upper body
    this.tk+=((o.talk?1:0)-this.tk)*(1-exp(-3.2*dt));if(this.tk>.01){this.tt+=dt/C[s.talk].dur;sample(C[s.talk],this.tt,T1);blend(A,T1,this.tk*.86*(1-w),1,13);}
    if(o.state==='wave'){const e=ss(0,.55,o.st)*(1-ss(2.0,2.7,o.st));sample(C.wave,(o.st*.9+.35)/C.wave.dur,T1);blend(A,T1,e*.92,3,5);blend(A,T1,e,9,13);if(o.st>2.7)h.play('idle');}
    for(let i=0;i<N;i++){get(A,i,R[i]);R[i].multiply(this.fix[i]);}
    // extra intent on top: pointing a Kith forward, cheering, looking at someone, leaning into turns
    const bend=(i,x,y,z)=>{q0.setFromEuler(E.set(x*D,y*D,z*D));R[i].premultiply(q0);};const aim=(i,dir,k)=>{if(k<=0)return;const n=NEXT[B[i]];v0.copy(this.off[I[n]]).normalize().applyQuaternion(R[i]);q0.setFromUnitVectors(v0,v1.set(...dir).normalize());q1.identity().slerp(q0,k);R[i].premultiply(q1);if(B[i].startsWith('arm')){const F=i+1;R[F].premultiply(q1);R[F+1].premultiply(q1);}else R[i+1].premultiply(q1);};
    if(o.state==='cast'){const e=ss(0,.32,o.st)*(1-ss(.95,1.5,o.st)),k=ss(.12,.3,o.st);aim(10,[-.12,-.22+.2*k,1],e);aim(11,[-.02,.02+.1*k,1],e);for(const i of [1,2])bend(i,3*e,14*e,0);bend(4,0,-10*e,0);if(o.st>1.5)h.play('idle');}
    if(o.state==='happy'){const e=ss(0,.25,o.st)*(1-ss(1.05,1.6,o.st)),p=sin(o.st*13)*.5+.5;aim(10,[-.25,-.55,.55],e);aim(11,[.12,.86,.3+.25*p],e);aim(6,[.22,-.8,.35],e*.7);aim(7,[-.2,.35,.8],e*.7);bend(2,-4*e,0,0);bend(4,-6*e+5*p*e,0,0);if(o.st>1.6)h.play('idle');}
    this.fc=(this.fc||0)+((o.face?1:0)-(this.fc||0))*(1-exp(-4*dt));if(this.fc>.01){q0.identity();for(const i of [3,4]){q1.setFromEuler(E.set(sin(this.sw*2.1+i)*1.6*D,0,sin(this.sw*1.3)*1.2*D));R[i].slerp(q1,this.fc*.82);}}const lk=o.look*50,gz=sin(this.sw*.31)*sin(this.sw*.17+2)*9*(1-w)*(1-this.tk)*(1-this.fc);bend(3,0,(lk+gz)*.45,0);bend(4,0,lk+gz,0);
    this.lx+=((cl(acc*.9,-7,8)*(v>.3?1:.4))-this.lx)*(1-exp(-6*dt));this.lz+=(cl(-(o.turn||0)*v*1.9,-13,13)-this.lz)*(1-exp(-6*dt));if(abs(this.lx)+abs(this.lz)>.05){const c=[.45,.35,.2];for(let i=0;i<3;i++)bend(i,this.lx*(1-.0*i),0,this.lz*(1-.12*i));for(const i of [5,6,7,8,9,10,11,12])bend(i,this.lx*.6,0,this.lz*.7);bend(3,-this.lx*.2,0,this.lz*.3);bend(4,-this.lx*.4,0,-this.lz*.15);}
    const br=sin(this.sw*1.45);bend(2,-br*.8,0,0);bend(5,0,0,br*.5);bend(9,0,0,-br*.5);if(s.arm)for(const [i,k] of [[6,1],[10,-1]])for(let j=0;j<3;j++)bend(i+j,0,0,s.arm*k);
    // hips: height and sway come from the performer, scaled to this leg length
    const hx=A.p[0]*leg*(1-.35*(1-w)),hz=A.p[2]*leg;const place=(y)=>{v0.copy(this.hipOff).applyQuaternion(R[0]);P[0].set(hx-v0.x,y,hz-v0.z+this.at.legL[2]*.6);for(let i=1;i<N;i++){P[i].copy(this.off[i]).applyQuaternion(R[PAR[i]]).add(P[PAR[i]]);}};
    let y=0;place(0);
    // arms hang and swing outside the clothes: open the shoulder until elbow, forearm and hand clear the torso outline
    if(this.torso&&!o.noAb)[[6,1],[10,-1]].forEach(([i,sd],k)=>{let need=0;const sh=P[i],T=this.torso,test=(p,r)=>{const yy=p.y-P[0].y+this.at.hip[1];let a=T[0];for(const t of T)if(abs(t[0]-yy)<abs(a[0]-yy))a=t;const cz=(a[2]+a[3])/2+P[0].z-this.at.hip[2],bz=(a[3]-a[2])/2+r,ax=min(a[1],.24)+r,z=(p.z-cz)/bz;if(abs(z)>=1)return;const lim=ax*Math.sqrt(1-z*z),x=(p.x-P[0].x)*sd;if(x<lim)need=max(need,Math.atan2(lim-x,max(.1,sh.y-p.y)));};test(P[i+1],.012);test(v1.copy(P[i+1]).lerp(P[i+2],.55),.02);test(P[i+2],.024);test(v1.set(0,-.07,0).applyQuaternion(R[i+2]).add(P[i+2]),.02);need=min(need,.3);this.ab[k]+=(need-this.ab[k])*(1-exp(-(need>this.ab[k]?22:9)*dt));if(this.ab[k]>.003){q0.setFromAxisAngle(v1.set(0,0,1),this.ab[k]*sd);R[i].premultiply(q0);q0.setFromAxisAngle(v1,this.ab[k]*sd*.8);R[i+1].premultiply(q0);R[i+2].premultiply(q0);}});
    place(0);
    // lowest point of each shoe, from heel, ball and toe tip
    const sole=(i)=>{const f=P[i],q=R[i],t=P[i+1],tq=R[i+1];v1.set(0,-this.ankle,-this.heel).applyQuaternion(q);let m=f.y+v1.y;v1.set(0,-this.toeH,0).applyQuaternion(q);m=min(m,t.y+v1.y);v1.set(0,-this.toeH*.9,.075).applyQuaternion(tq);return min(m,t.y+v1.y);};
    const sL=sole(15),sR=sole(19),lo=min(sL,sR);/* the performer's own flight height lifts a runner off the ground between steps */y=-lo+A.f*leg*1.05;this.py+=(y-this.py)*(1-exp(-40*dt));y=this.pyi?this.py:(this.pyi=1,this.py=y);place(y);
    // uneven ground: drop the hips to the lower foot, lift the other ankle, tilt the shoes with the slope
    if(o.ground&&w+1>0){const G=o.ground;const c=cos(o.yaw),sn=sin(o.yaw),gy=(p)=>G(o.x+p.x*c+p.z*sn,o.z-p.x*sn+p.z*c)-o.y;const K=1-exp(-18*dt),Kg=1-exp(-70*dt),g=this.g;[15,19].forEach((i,k)=>{const n=cl(gy(P[i]),-.42,.42);g[k]+=(n-g[k])*Kg;});const lowest=min(g[0],g[1],0);this.drop+=(max(lowest,-.32)-this.drop)*K;place(y+this.drop);[15,19].forEach((i,k)=>{const up=g[k]-this.drop;const e=.12,sx=(gy(v2.copy(P[i]).setZ(P[i].z+e))-gy(v2.copy(P[i]).setZ(P[i].z-e)))/(2*e),pt=cl(Math.atan(sx),-.5,.5),sole2=(k?sR:sL)-lo,ct=1-ss(.02,.14,sole2);this.nrm[k]+=(pt*ct-this.nrm[k])*K;if(abs(up)>.002)this.ik(i,up);if(abs(this.nrm[k])>.01){q0.setFromAxisAngle(v1.set(1,0,0),-this.nrm[k]);R[i].premultiply(q0);R[i+1].premultiply(q0);}});}
    if(o.act)o.act(this,dt,{I,B,N,PAR,off:this.off,place,y});
    // to local rotations
    const b2=h.b;for(let i=0;i<N;i++){const o2=b2[B[i]];if(PAR[i]<0)o2.quaternion.copy(R[i]);else o2.quaternion.copy(R[PAR[i]]).invert().multiply(R[i]);}
    // the wrist's twist is shared along the forearm, as the two bones do in a real arm
    for(const S of 'LR'){const t=b2['twist'+S];if(t){const q=b2['hand'+S].quaternion;const ax=v0.copy(this.off[I['hand'+S]]).normalize(),d=q.x*ax.x+q.y*ax.y+q.z*ax.z;q1.set(ax.x*d,ax.y*d,ax.z*d,q.w).normalize();t.quaternion.identity().slerp(q1,.5);}}
    b2.hip.position.copy(P[0]);return P;}
  // set every joint from the current rotations
  refresh(){const R=this.R,P=this.P;for(let i=1;i<N;i++)P[i].copy(this.off[i]).applyQuaternion(R[PAR[i]]).add(P[PAR[i]]);}
  // two-bone solve: raise the ankle by dy and let the knee bend where it already points
  ik(f,dy){const R=this.R,P=this.P,h=P[f-2],k=P[f-1],a=P[f];const t=v3.copy(a);t.y+=dy;const L1=k.distanceTo(h),L2=a.distanceTo(k);v0.copy(t).sub(h);let d=v0.length();const mx=(L1+L2)*.9995;if(d>mx){v0.multiplyScalar(mx/d);d=mx;t.copy(h).add(v0);}v0.divideScalar(d);const c1=cl((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1),s1=Math.sqrt(1-c1*c1);v1.copy(k).sub(h);v1.addScaledVector(v0,-v1.dot(v0));if(v1.lengthSq()<1e-6)v1.set(0,0,1).applyQuaternion(R[f-2]);v1.normalize();v2.copy(h).addScaledVector(v0,L1*c1).addScaledVector(v1,L1*s1);
    q0.setFromUnitVectors(v4.copy(k).sub(h).normalize(),v0.copy(v2).sub(h).normalize());R[f-2].premultiply(q0);q0.setFromUnitVectors(v4.copy(a).sub(k).normalize(),v0.copy(t).sub(v2).normalize());R[f-1].premultiply(q0);k.copy(v2);const dx=v0.copy(t).sub(a);P[f+1].add(dx);a.copy(t);}
}
