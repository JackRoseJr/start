// What people do with their hands and legs in a cafe: sit, sip, serve, brew, wipe, write and play. These poses are solved on
// top of the motion capture, so shoulders, breathing and glances stay alive underneath.
import * as THREE from 'three';
const {sin,cos,PI,min,max,abs,hypot,sqrt}=Math,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);},D=PI/180;
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Q=()=>new THREE.Quaternion(),v0=V(),v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),q0=Q(),q1=Q(),E=new THREE.Euler(),M0=new THREE.Matrix4(),M1=new THREE.Matrix4();
const ARM={L:6,R:10},LEG={L:13,R:17};
// swing a two-bone limb so its end reaches a point, bending toward the pole
function reach(m,i,target,pole,k){if(k<=.001)return;const R=m.R,P=m.P,s=P[i],L1=m.off[i+1].length(),L2=m.off[i+2].length();v0.copy(P[i+2]).lerp(target,k);v1.copy(v0).sub(s);let d=v1.length();const mx=(L1+L2)*.998,mn=abs(L1-L2)+.02;if(d>mx){v1.multiplyScalar(mx/d);d=mx;}if(d<mn){v1.multiplyScalar(mn/d);d=mn;}v0.copy(s).add(v1);v1.divideScalar(d);
  v2.copy(P[i+1]).sub(s);v2.addScaledVector(v1,-v2.dot(v1));if(v2.lengthSq()>1e-8)v2.normalize();v3.copy(pole);v3.addScaledVector(v1,-v3.dot(v1)).normalize();v2.lerp(v3,k);v2.addScaledVector(v1,-v2.dot(v1)).normalize();const c=cl((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1),h=sqrt(1-c*c);v4.copy(s).addScaledVector(v1,L1*c).addScaledVector(v2,L1*h);
  v3.copy(m.off[i+1]).normalize().applyQuaternion(R[i]);q0.setFromUnitVectors(v3,v5.copy(v4).sub(s).normalize());R[i].premultiply(q0);R[i+1].premultiply(q0);v3.copy(m.off[i+2]).normalize().applyQuaternion(R[i+1]);q1.setFromUnitVectors(v3,v5.copy(v0).sub(v4).normalize());R[i+1].premultiply(q1);R[i+2].premultiply(q0).premultiply(q1);if(i>12)R[i+3].premultiply(q0).premultiply(q1);P[i+1].copy(v4);P[i+2].copy(v0);if(i>12)P[i+3].copy(m.off[i+3]).applyQuaternion(R[i+2]).add(P[i+2]);}
// turn a hand: where the fingers point and where the palm faces
function palm(m,S,f,p,k){if(k<=.001)return;const i=ARM[S]+2,sd=S==='L'?-1:1;v0.copy(f).normalize().negate();v1.copy(p);v1.addScaledVector(v0,-v1.dot(v0)).normalize();v2.crossVectors(v1,v0);M0.makeBasis(v1,v0,v2);v3.set(sd,0,0);v4.set(0,1,0);v5.crossVectors(v3,v4);M1.makeBasis(v3,v4,v5).invert();M0.multiply(M1);q0.setFromRotationMatrix(M0).multiply(m.fix[i]);m.R[i].slerp(q0,k);}
const FWD=V(0,0,1),UP=V(0,1,0),DN=V(0,-1,0);
export class Acts{
  constructor(h,seed=0){this.h=h;this.s=seed;this.w={sit:0,tray:0,work:0,order:0,clean:0,give:0,sip:0,phone:0,chin:0,table:0,guitar:0,clasp:0,menu:0,box:0};this.to={};this.t=seed*3.7;this.seat=.535;this.sipT=seed*2.3%5;this.grip=V();this.gripQ=0;this.trayP=V();this.lean=0;h.act=(m,dt,o)=>this.pose(m,dt,o);}
  set(o){this.to=o;}
  pose(m,dt,{place,y}){const w=this.w,T=this.to,h=this.h;this.t+=dt;const t=this.t,s=this.s;for(const k in w){const g=T[k]||0,r=k==='sit'?3.2:k==='give'||k==='work'?9:6;w[k]+=(g-w[k])*(1-Math.exp(-r*dt));if(abs(g-w[k])<.002)w[k]=g;}
    const R=m.R,P=m.P,sc=h.L.sc||1,sit=ss(0,1,w.sit),bend=(i,x,yy,z)=>{q0.setFromEuler(E.set(x*D,yy*D,z*D));R[i].premultiply(q0);};
    let any=0;for(const k in w)any=max(any,w[k]);if(any<.002)return;
    const lean=17*w.clean+9*w.give+5*w.work+4*w.order+sit*(3+4*w.menu+7*w.chin+3*w.phone)+9*w.guitar;
    for(const[i,k]of[[0,.12],[1,.45],[2,.75],[3,.82],[4,.86]])bend(i,lean*k-(i===0?sit*7:0),0,0);
    for(let i=5;i<13;i++)bend(i,lean*.6,0,0);
    const down=16*w.order+22*w.phone+18*w.menu+10*w.work+12*w.clean+20*w.guitar+7*w.sip*(1-this.up||0);if(down>.1){bend(3,down*.35,0,0);bend(4,down*.75,0,0);}
    const seatY=this.seat/sc,yy=y*(1-sit)+seatY*sit;place(yy);if(sit>.001){P[0].z-=.02*sit;m.refresh();}
    if(sit>.001){const back=(s%3)*.05,cr=(s%4===1)?1:0,hi=this.seat>.65?1:0;for(const S of'LR'){const i=LEG[S],sd=S==='L'?1:-1;v5.set(0,0,0);const tx=sd*(.115+.03*(s%2))+(cr?-sd*.09:0),tz=(hi?.30:.36)-back+(cr&&S==='L'?.05:0),ty=m.ankle+(hi&&S==='L'?.24:0);const tg=V(tx,ty,tz);reach(m,i,tg,V(sd*.25,.7,1),sit);const f=i+2;q0.copy(m.fix[f]);q1.setFromEuler(E.set(0,sd*9*D,0));q0.premultiply(q1);R[f].slerp(q0,sit);q0.copy(m.fix[f+1]).premultiply(q1);R[f+1].slerp(q0,sit);}m.refresh();}
    const hd=P[4],at=m.at,mouth=V(0,at.eyeL[1]-.066-at.head[1],at.eyeL[2]-at.head[2]+.022).applyQuaternion(R[4]).add(hd),chest=P[2].y,top=.758/sc;
    const L=V(),Rr=V(),pL=V(.6,-.7,-.55),pR=V(-.6,-.7,-.55);
    const arm=(S,tg,k,pole)=>reach(m,ARM[S],tg,pole||(S==='L'?pL:pR),k);
    // seated, hands resting on the table
    if(w.table>.001){const tap=max(0,sin(t*.7+s))*.0;arm('L',L.set(.15,top+.025,.295+.02*sin(t*.31+s)),w.table);palm(m,'L',V(-.5,-.12,1),DN,w.table);arm('R',Rr.set(-.13,top+.025,.305+.02*sin(t*.27+s*2)),w.table);palm(m,'R',V(.5,-.12,1),DN,w.table);}
    if(w.chin>.001){arm('R',Rr.copy(mouth).add(v0.set(-.045,-.062,.0)),w.chin,V(-.35,-1,.35));palm(m,'R',V(.25,.9,-.2),V(.4,.35,-.9),w.chin);}
    if(w.phone>.001){const st=1-sit;arm('L',L.set(.05,(top+.20)*sit+st*(chest+.02),.33),w.phone);palm(m,'L',V(-.35,.75,.5),V(-.35,.35,-.85),w.phone);arm('R',Rr.set(-.055,(top+.19)*sit+st*(chest+.0),.33+.006*sin(t*5)),w.phone);palm(m,'R',V(.4,.75,.5),V(.35,.35,-.85),w.phone);}
    if(w.menu>.001){arm('L',L.set(.115,top+.15,.31),w.menu);palm(m,'L',V(-.1,.6,.7),V(-1,0,-.2),w.menu);arm('R',Rr.set(-.115,top+.15,.31),w.menu);palm(m,'R',V(.1,.6,.7),V(1,0,-.2),w.menu);}
    // a sip: reach, lift, tilt, put down
    if(w.sip>.001){this.sipT+=dt;const c=5.6,p=(this.sipT%c)/c,cup=this.cup||V(-.13,top+.05,.43),up=ss(.10,.26,p)*(1-ss(.46,.62,p)),rc=ss(0,.10,p)*(1-ss(.66,.80,p));this.up=up;Rr.copy(cup).lerp(v1.copy(mouth).add(v2.set(-.055,-.050,.055)),up);const rest=V(-.17,top+.025,.36);rest.lerp(Rr,rc);arm('R',rest,w.sip,V(-.6,-1,-.25));arm('L',L.set(.15,top+.025,.30),w.sip);palm(m,'L',V(-.5,-.12,1),DN,w.sip);palm(m,'R',V(.55,.15,.8).lerp(V(.75,.35,.35),up),V(.85,0,-.3),w.sip);this.held=rc>.92&&p<.66?1:0;this.tilt=ss(.24,.32,p)*(1-ss(.42,.50,p));this.gripAt=v3.copy(rest).add(v4.set(.052,.0,.020)).clone();}else{this.held=0;}
    if(w.clasp>.001){arm('L',L.set(.03,chest-.20,.20),w.clasp);palm(m,'L',V(-.9,-.3,.2),V(0,.2,-1),w.clasp);arm('R',Rr.set(-.03,chest-.19,.23),w.clasp);palm(m,'R',V(.9,-.3,.1),V(0,.2,-1),w.clasp);}
    // the tray rides on the left hand
    if(w.tray>.001){const b=(P[0].y-at.hip[1])*.6;arm('L',L.set(.235,chest-.075+b,.285),w.tray,V(.55,-.9,-.35));palm(m,'L',V(-.25,.02,1),UP,w.tray);m.refresh();}
    this.trayP.copy(P[ARM.L+2]).add(v0.set(-.045,.040,.075));
    if(w.work>.001){const a=t*3.1+s,r=.05;arm('L',L.set(.15+.03*sin(a*.7),1.07/sc+.03*sin(a*.9),.43+.03*cos(a*.8)),w.work*(1-w.tray));palm(m,'L',V(-.3,-.1,1),V(-.6,-.7,0),w.work*(1-w.tray));arm('R',Rr.set(-.13+r*cos(a),1.09/sc+.05*max(0,sin(a*.5)),.47+r*sin(a)),w.work);palm(m,'R',V(.25,-.1,1),V(.6,-.7,0),w.work);}
    if(w.order>.001){arm('L',L.set(.09,chest+.02,.27),w.order*(1-w.tray));palm(m,'L',V(-.55,.15,.8),V(-.1,.9,-.4),w.order*(1-w.tray));arm('R',Rr.set(-.005+.022*sin(t*9),chest+.045+.006*sin(t*21),.285),w.order);palm(m,'R',V(.5,-.25,.75),V(.6,-.7,.1),w.order);}
    if(w.clean>.001){const a=t*6.4;arm('R',Rr.set(-.02+.15*cos(a),top+.024,.50+.10*sin(a)),w.clean);palm(m,'R',V(.2,0,1),DN,w.clean);arm('L',L.set(.24,top+.025,.33),w.clean*(1-w.tray));palm(m,'L',V(-.2,0,1),DN,w.clean*(1-w.tray));}
    if(w.give>.001){arm('R',Rr.set(-.06,top+.10,.52),w.give);palm(m,'R',V(.2,0,1),V(.8,-.2,0),w.give);}
    if(w.guitar>.001){const g=this.gt||(this.gt=V()),a=60*D;g.set(-.07,seatY+.235,.205);const st=t*5.2,sw=sin(st)*(.6+.4*sin(t*.9));const n=.385+.035*sin(t*.55)*1+.03*(Math.floor(t*.5)%3);arm('L',L.set(g.x+n*sin(a),g.y+n*cos(a)-.02,g.z+.015),w.guitar,V(.9,-.8,.1));palm(m,'L',V(-.35,.55,-.45),V(-.35,.35,-.55),w.guitar);arm('R',Rr.set(g.x-.045+.01*sw,g.y-.02+.045*sw,g.z+.055),w.guitar,V(-1,.05,.25));palm(m,'R',V(.75,-.55,.1),V(.1,-.1,-1),w.guitar);bend(4,0,8*sin(t*.4)*w.guitar,3*sin(t*2.6)*w.guitar);}
    m.refresh();}
}
