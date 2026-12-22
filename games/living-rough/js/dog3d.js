/** The dog: a lofted model with a proper gait that follows you, waits outside doors, sits, sniffs and wags. */
import * as THREE from 'three';
import {loft,ball,paint,merge} from './shapes.js';
import {collide} from './citygen.js';
export function makeDog(col=0x776049,scale=1){
  const g=new THREE.Group(),M=c=>{const m=new THREE.MeshStandardMaterial({color:c,roughness:.95,vertexColors:true});m.defines.NO_WEATHER='';return m;},coat=M(col),PI=Math.PI;
  const put=(q,p,x=0,y=0,z=0)=>{const m=new THREE.Mesh(q,coat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m;},grp=(p,x,y,z)=>{const k=new THREE.Group();k.position.set(x,y,z);p.add(k);return k;};
  const body=grp(g,0,.40,0);
  put(paint(loft([[-.30,.045,.060,0,.015],[-.27,.078,.092,0,.012],[-.14,.082,.092,0,.012],[.02,.080,.090,0,.0],[.16,.094,.118,0,-.008],[.26,.080,.108,0,.004],[.31,.050,.070,0,.03]],14,'z'),1,(x,y,z)=>y<-.055?1.35:y>.075?.72:null),body);
  const neck=grp(body,0,.06,.25);put(paint(loft([[-.05,.068,.078,0,-.02],[.06,.056,.064,0,.03],[.16,.048,.054,0,.07]],12),1),neck);
  const head=grp(neck,0,.17,.08);
  put(merge([paint(loft([[-.085,.030,.034,0,.012],[-.06,.062,.062,0,.012],[.0,.068,.066,0,.010],[.05,.056,.052,0,-.002],[.075,.036,.034,0,-.016],[.15,.028,.026,0,-.022],[.165,.016,.014,0,-.022]],14,'z'),1,(x,y,z)=>z>.09?.62:null),paint(ball(.013,.010,.010,0,-.010,.168,8,6),.06),...[-1,1].flatMap(s=>[paint(ball(.0095,.0105,.008,s*.034,.022,.060,8,6),.03)])]),head);
  const ears=[-1,1].map(s=>{const e=grp(head,s*.048,.045,-.012);const q=loft([[0,.026,.012],[s>0?.045:.05,.022,.009],[s>0?.085:.10,.006,.004]],8);if(s>0)q.rotateX(2.2);q.rotateZ(-s*.35);put(paint(q,.6),e);return e;});
  const tail=grp(body,0,.055,-.28);{const q=loft([[0,.020,.020],[.12,.017,.017,0,-.02],[.25,.007,.007,0,-.01]],8);q.rotateX(-.9);put(paint(q,1),tail);}
  const legs=[[-.058,.20],[.058,.20],[-.056,-.21],[.056,-.21]].map(([x,z],i)=>{const h=grp(body,x,-.03,z),back=i>1;put(paint(loft([[.03,.028,.040],[-.04,.034,back?.052:.040],[-.18,.021,.024,0,back?-.02:0]],9),1),h);const k=grp(h,0,-.17,back?-.02:0);put(merge([paint(loft([[.02,.019,.022],[-.06,.016,.018],[-.165,.015,.017]],8),1),paint(ball(.021,.014,.032,0,-.178,.012,8,6),1.3)]),k);return [h,k];});
  const col2=new THREE.Mesh(paint(loft([[-.012,.066,.072,0,0],[.012,.064,.070,0,.004]],14),1),M(0xb03028));col2.position.set(0,.055,.022);neck.add(col2);
  const cape=new THREE.Mesh(paint(loft([[-.24,.086,.098,0,.016],[.17,.101,.124,0,-.004]],14,'z',-1.75,1.75),1),M(0x7a4a6a));body.add(cape);cape.visible=false;col2.visible=false;
  g.scale.setScalar(scale);
  return {g,body,neck,head,ears,tail,legs,collar:col2,cape,t:Math.random()*9,sit:0,ph:0,
    /** speed m/s; mood: 0 calm, 1 delighted; sitting: true to sit */
    pose(dt,speed,mood,sitting){
      this.t+=dt;const t=this.t;this.ph+=dt*(3+speed*3.1);this.sit+=((sitting?1:0)-this.sit)*Math.min(1,dt*5);const k=this.sit,a=Math.min(1,speed/2.2)*.62*(1-k),run=speed>4.2;
      legs.forEach(([h,q],i)=>{const back=i>1,o=run?(back?PI:0)+(i%2)*.5:(i===0||i===3?0:PI),w=Math.sin(this.ph+o)*a;h.rotation.x=w+(back?k*-.80:k*.50);q.rotation.x=Math.max(0,-Math.cos(this.ph+o))*a*1.1*(back?1:-1)+(back?.22+k*1.72:0);});
      body.position.y=.40+Math.abs(Math.sin(this.ph))*.018*a-k*.075+.003*Math.sin(t*3);body.rotation.x=-k*.52;neck.rotation.x=k*.42+(speed>.3?.10:0)+.02*Math.sin(t*1.3);head.rotation.x=k*.1;head.rotation.y=.22*Math.sin(t*.55)*(speed<.3?1:.2);head.rotation.z=mood>.5?.16*Math.sin(t*.8):0;
      tail.rotation.y=Math.sin(t*(mood>.3?15:3))*(mood>.3?.75:.22);tail.rotation.x=mood>.3?.25:-.35+k*.5;ears[0].rotation.x=.1*Math.sin(t*2.1);
    }};
}
/** Runs your dog, or the stray that may become your dog. */
export class DogPack{
  constructor(W,city){this.W=W;this.city=city;this.d=makeDog();this.d.g.visible=false;W.scene.add(this.d.g);this.x=this.z=0;this.ry=0;this.placed=false;this.wait=0;this.tx=this.tz=0;this.v=0;this.home=null;}
  /** Where the stray hangs about: near the park fountain or the camp, wherever the town has one. */
  den(){if(this.home)return this.home;const c=this.city,b=c.services.outreach||Object.values(c.services)[0],q=c.benches.slice().sort((a,e)=>((a.x-b.x)**2+(a.z-b.z)**2)-((e.x-b.x)**2+(e.z-b.z)**2))[2]||c.fountain;return this.home={x:q.x+1.4,z:q.z+1.2};}
  update(dt,sim,p,inside,out,ride){
    const s=sim.s,st=s.dog,D=this.d,mine=!!(st&&st.with);D.collar.visible=mine;D.cape.visible=mine&&sim.has('dogcoat');
    if(ride){D.g.visible=false;this.placed=false;return;}
    const f=inside?out:p,hr=sim.hour();
    if(!mine){const h=this.den();if(!this.placed||this.was){this.x=h.x;this.z=h.z;this.tx=h.x;this.tz=h.z;this.placed=true;this.was=false;}
      const day=hr>=6&&hr<22;D.g.visible=day&&!inside;if(!day)return;this.wait-=dt;const d=Math.hypot(p.x-this.x,p.z-this.z),tr=st?st.trust:0;
      if(this.wait<=0){this.wait=4+Math.random()*6;const a=Math.random()*6.3,r=Math.random()*5;this.tx=h.x+Math.cos(a)*r;this.tz=h.z+Math.sin(a)*r;}
      if(d<4-tr){if(tr<1){const a=Math.atan2(this.z-p.z,this.x-p.x);this.tx=this.x+Math.cos(a)*1.4;this.tz=this.z+Math.sin(a)*1.4;}else{this.tx=this.x;this.tz=this.z;}}
      this.go(dt,1.5,.3);if(this.v<.1&&d<9)this.face(dt,p);D.pose(dt,this.v,d<6&&tr>=1?1:0,this.v<.1&&d<9);
    }else{
      this.was=true;if(!this.placed||Math.hypot(f.x-this.x,f.z-this.z)>26){this.x=f.x-Math.sin(f.heading||0)*1.6;this.z=f.z-Math.cos(f.heading||0)*1.6;this.placed=true;}
      D.g.visible=!inside;if(inside)return;const h=p.heading,side=.95,bx=p.x-Math.sin(h)*.55+Math.cos(h)*side,bz=p.z-Math.cos(h)*.55-Math.sin(h)*side,d=Math.hypot(bx-this.x,bz-this.z),a=s.activity;
      this.wait-=dt;if(d>1.5||p.v>1){this.tx=bx;this.tz=bz;this.wait=3;}else if(this.wait<=0&&!a){this.wait=5+Math.random()*6;const q=Math.random()*6.3,r=1.2+Math.random()*2;this.tx=p.x+Math.cos(q)*r;this.tz=p.z+Math.sin(q)*r;}
      this.go(dt,Math.min(8.4,Math.max(1.6,d*1.9)),.35);if(this.v<.1)this.face(dt,p);D.pose(dt,this.v,d<4?1:0,this.v<.1&&(this.wait>1.5||!!a));
    }
    D.g.position.set(this.x,0,this.z);D.g.rotation.y=this.ry;
  }
  face(dt,p){let d=Math.atan2(p.x-this.x,p.z-this.z)-this.ry;d=Math.atan2(Math.sin(d),Math.cos(d));this.ry+=d*Math.min(1,dt*3);}
  go(dt,sp,stop){const dx=this.tx-this.x,dz=this.tz-this.z,l=Math.hypot(dx,dz);if(l<stop){this.v*=Math.max(0,1-dt*8);return;}this.v+=(sp-this.v)*Math.min(1,dt*6);const m=Math.min(l,this.v*dt),q={x:this.x+dx/l*m,z:this.z+dz/l*m};collide(this.city,q,.22);this.x=q.x;this.z=q.z;let d=Math.atan2(dx,dz)-this.ry;d=Math.atan2(Math.sin(d),Math.cos(d));this.ry+=d*Math.min(1,dt*9);}
}
