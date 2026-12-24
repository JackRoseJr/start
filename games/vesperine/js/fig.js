// Vesperine — Fig, the gecko: movement, wall-climbing, planted feet, verlet tail, carrying.
import * as T from '../lib/three.js';
import {G,time} from './gfx.js';
import {tex,patch} from './mats.js';
import {loadBin,skeleton,fk,setWorld,ik2,aim} from './rig.js';
import {I} from './input.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Qn=()=>new T.Quaternion,UP=V(0,1,0),clamp=T.MathUtils.clamp,damp=T.MathUtils.damp;
export const R=.26,RUN=6.2,SNK=2.4,GR=27,JV=10.7;
let H,geo,skinMat,eyeMat,corneaMat;
export async function loadFig(){H=await loadBin('fig.bin');geo=H.geo[0];
  skinMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.46,metalness:0,normalMap:tex('scale_n.jpg'),normalScale:new T.Vector2(.9,.9)});
  skinMat.onBeforeCompile=s=>{s.uniforms.uNz={value:tex('scale_h.jpg')};s.uniforms.uScale={value:tex('scale_n.jpg')};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 oP;varying vec3 oN;').replace('#include <begin_vertex>','#include <begin_vertex>\noP=position;oN=normal;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 oP;varying vec3 oN;uniform sampler2D uNz,uScale;')
     .replace('#include <map_fragment>',`vec3 bw=pow(abs(normalize(oN)),vec3(4.));bw/=bw.x+bw.y+bw.z;float hs=texture2D(uNz,oP.zy*2.6).r*bw.x+texture2D(uNz,oP.xz*2.6).r*bw.y+texture2D(uNz,oP.xy*2.6).r*bw.z;diffuseColor.rgb*=.72+.5*hs;`)
     .replace('#include <normal_fragment_maps>',`{vec3 q=oP*2.6;vec2 e=vec2(.006,0.);float hx=dFdx(hs),hy=dFdy(hs);vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition);vec3 r1=cross(dpy,normal),r2=cross(normal,dpx);float dt=dot(dpx,r1);normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*.012*smoothstep(.05,.006,length(fwidth(oP))));}`)
     .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>\nfloat rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.55,.35)*rm*.35+diffuseColor.rgb*.13;`);};
  skinMat.customProgramCacheKey=()=>'figskin';
  const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');let g=x.createRadialGradient(256,256,20,256,256,256);g.addColorStop(0,'#ffcf6a');g.addColorStop(.45,'#e08a2a');g.addColorStop(.8,'#8a3f16');g.addColorStop(.93,'#2a0f08');g.addColorStop(1,'#120705');x.fillStyle=g;x.fillRect(0,0,512,512);
  for(let k=0;k<420;k++){const a=Math.random()*6.283,r0=30+Math.random()*60,r1=r0+40+Math.random()*130;x.strokeStyle=`rgba(${Math.random()<.5?'60,20,8':'255,225,150'},${.12+Math.random()*.25})`;x.lineWidth=1+Math.random()*2.5;x.beginPath();x.moveTo(256+Math.cos(a)*r0,256+Math.sin(a)*r0);x.quadraticCurveTo(256+Math.cos(a+.06)*(r0+r1)/2,256+Math.sin(a+.06)*(r0+r1)/2,256+Math.cos(a)*r1,256+Math.sin(a)*r1);x.stroke();}
  x.fillStyle='#050203';x.beginPath();const w=44;x.moveTo(256,70);for(let k=0;k<=8;k++){const y=70+372*k/8;x.quadraticCurveTo(256+w+(k%2?10:-6),y-23,256+w*Math.sin(k/8*3.14)*.95,y);}for(let k=8;k>=0;k--){const y=70+372*k/8;x.quadraticCurveTo(256-w-(k%2?10:-6),y+23,256-w*Math.sin(k/8*3.14)*.95,y);}x.fill();
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;eyeMat=new T.MeshPhysicalMaterial({map:t,roughness:.12,clearcoat:1,clearcoatRoughness:.02,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.10});corneaMat=eyeMat;}
const eyeGeo=(()=>{const g=new T.SphereGeometry(.056,28,20),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const z=p.getZ(i)/.056,x=p.getX(i)/.056,y=p.getY(i)/.056,r=Math.acos(clamp(z,-1,1))/1.45,l=Math.hypot(x,y)||1;u.setXY(i,.5+x/l*Math.min(.5,r*.5),.5+y/l*Math.min(.5,r*.5));}return g;})();
export function makeBody(scale=1){const s=skeleton(H),m=new T.SkinnedMesh(geo,skinMat),root=new T.Group();m.add(s.list[0]);m.updateMatrixWorld(true);m.bind(new T.Skeleton(s.list),new T.Matrix4());m.castShadow=m.receiveShadow=true;m.frustumCulled=false;root.add(m);root.scale.setScalar(scale);const eyes=[];for(const k of[1,-1]){const e=new T.Mesh(eyeGeo,eyeMat);e.position.set(k*.078,.313,.592).sub(s.B.head.rest);e.rotation.set(-.12,k*1.12,0);e.castShadow=false;s.B.head.add(e);eyes.push(e);}
  const tg=new T.Mesh(new T.SphereGeometry(.02,10,8),new T.MeshStandardMaterial({color:0xd8485a,roughness:.3}));tg.scale.set(1,.4,4);tg.visible=false;tg.position.set(0,.262,.80).sub(s.B.head.rest);s.B.head.add(tg);return{root,mesh:m,...s,eyes,tongue:tg};}
const LG=['fl','fr','bl','br'];
export class Fig{
  constructor(){Object.assign(this,makeBody());G.scene.add(this.root);this.p=V(0,2,0);this.v=V();this.up=V(0,1,0);this.fwd=V(1,0,0);this.sup=V(0,1,0);this.sf=V(1,0,0);this.mode='air';this.legs=LG.map((n,i)=>{const f=this.B[n+'f'].rest;return{n,u:this.B[n+'u'],l:this.B[n+'l'],f:this.B[n+'f'],home:V(f.x,0,f.z),at:V(),from:V(),to:V(),t:1,pair:(i===0||i===3)?0:1,side:f.x>0?1:-1,front:i<2};});
    this.tail=Array.from({length:9},()=>V());this.tp=Array.from({length:9},()=>V());this.phase=0;this.turn=0;this.idle=0;this.hasTail=true;this.regrow=0;this.warmth=1;this.coy=0;this.buf=0;this.look=V();this.lookW=0;this.carry=null;this.squash=0;this.wave=0;this.ev=[];this.pl=null;this.mouth=0;this.lick=0;this.reset(V(0,2,0));}
  reset(p,dir=1){this.p.copy(p);this.v.set(0,0,0);this.up.set(0,1,0);this.sup.set(0,1,0);this.fwd.set(dir,0,0);this.sf.copy(this.fwd);this.mode='air';this.cl=null;this.pl=null;this.carry=null;this.hold=null;this.setTail(true);this.warmth=1;this.hidden=0;this.caught=0;this.dead=false;this.snap=true;this.slow=1;this.wind=0;this.noJump=0;this.lookAt=null;this.root.visible=true;}
  setTail(on){this.hasTail=on;this.B.t1.scale.setScalar(on?1:.001);if(on)this.regrow=0;}
  say(k,...a){this.ev.push([k,...a]);}
  // ---- one fixed step of movement
  step(dt,W){
    const p=this.p,v=this.v;this.buf=I.pj?.13:Math.max(0,this.buf-dt);this.t=(this.t||0)+dt;const cold=.45+.55*clamp(this.warmth*2.2,0,1);
    if(this.mode==='held'||this.frozen){v.set(0,0,0);return;}
    if(this.mode==='mantle'){const m=this.m;m.t+=dt/m.d;const e=Math.min(1,m.t),s=e*e*(3-2*e);p.lerpVectors(m.a,m.b,s);p.y=T.MathUtils.lerp(m.a.y,m.b.y,Math.min(1,s*1.45));this.up.lerpVectors(m.u,UP,s).normalize();if(e>=1){this.mode='ground';this.pl=m.c;v.copy(this.fwd).multiplyScalar(1.6);}return;}
    if(this.mode==='climb')return this.climb(dt,W,cold);
    let sp=(I.sneak?SNK:RUN)*cold*this.slow*(this.carry&&this.carry.heavy?.62:1);if(this.hold)sp=Math.min(sp,1.9);const tx=I.x*sp+this.wind*(I.sneak&&this.mode==='ground'?.02:1),tz=I.z*sp,ac=this.mode==='ground'?62:24;
    const dx=tx-v.x,dz=tz-v.z,l=Math.hypot(dx,dz),k=l>0?Math.min(1,ac*dt/l):0;v.x+=dx*k;v.z+=dz*k;
    if((I.x||I.z)&&!this.hold){this.turnTo(this._a||(this._a=V()),I.x,I.z,dt,this.mode==='ground'?11:6);}
    if(this.hold){const h=this.hold;const g=h.grab(this,dt,v);if(!g){this.hold=null;}}
    if(this.mode==='ground')this.coy=.11;else this.coy-=dt;
    if(this.buf>0&&this.coy>0&&!this.noJump&&!this.hold){v.y=JV*(this.slow<.8?.62:1)*(.75+.25*cold);this.mode='air';this.coy=0;this.buf=0;this.jh=true;this.pl=null;this.squash=-.5;this.say('jump');}
    if(this.jh&&!I.jump&&v.y>4&&this.mode==='air'){v.y*=.55;this.jh=false;}if(v.y<=0)this.jh=false;
    v.y-=(v.y<0?GR*1.28:GR)*dt;if(v.y<-26)v.y=-26;
    const pl=this.pl;if(pl&&pl.vel&&this.mode==='ground')p.addScaledVector(pl.vel,dt);
    const was=this.mode,vy=v.y;let gnd=null,wall=null,wn=null;const st=Math.max(1,Math.ceil(v.length()*dt/.16));
    for(let i=0;i<st;i++){p.addScaledVector(v,dt/st);W.sphere(p,R,(c,n)=>{if(n.y>.62){gnd=c;if(v.y<0)v.y=0;}else if(n.y<-.6){if(v.y>0)v.y=0;if(c.onTop)c.onTop(this);}else{wall=c;wn=wn||V();wn.copy(n);const d=v.x*n.x+v.z*n.z;if(d<0){v.x-=n.x*d;v.z-=n.z*d;}}c.touch&&c.touch(this,n);});}
    if(gnd){if(was!=='ground'){this.squash=Math.min(1,-vy/16);this.say('land',-vy);}this.mode='ground';this.pl=gnd;this.surf=gnd.mat;if(gnd.bounce&&(vy<-1||was!=='ground')){v.y=gnd.bounce;this.mode='air';this.pl=null;this.squash=-1;this.coy=0;this.say('bounce',gnd);gnd.onBounce&&gnd.onBounce();}}
    else{if(was==='ground'&&v.y<=0){const h=W.ray(p,V(0,-1,0),R+.34);if(h&&h.n.y>.62){p.y=h.p.y+R;gnd=h.c;this.pl=h.c;v.y=0;}else{this.mode='air';}}else this.mode='air';if(!gnd)this.pl=null;}
    this.up.copy(UP);
    if(gnd&&gnd.k===0&&Math.abs(gnd.ay.y)<.999&&gnd.ay.y>.62)this.up.copy(gnd.ay);
    // climbable? mantle?
    if(!this.hold){const push=wall?-(I.x*wn.x+I.z*wn.z):0;const cw=this.findClimb(W,wall&&wall.climb?wn:null);
      if(cw&&(this.mode==='air'?(push>.2||-(I.x*cw.n.x+I.z*cw.n.z)>.2||(I.z<-.2&&Math.abs(cw.n.z)>.7)):(-(I.x*cw.n.x+I.z*cw.n.z)>.45))&&!(this.noClimb>this.t)){this.enterClimb(cw);return;}
      if(wall&&push>.35&&!wall.pushable){const hi=this.mode==='air'?.95:.62;if(v.y<6)this.tryMantle(W,wn,hi);}
      if(wall&&wall.pushable&&push>.35&&this.mode==='ground'){this.pushing=.15;wall.pushable.shove(this,wn,dt);}}
    this.pushing=Math.max(0,(this.pushing||0)-dt);
    const s=Math.hypot(v.x,v.z);this.spd=s;if(this.mode==='ground'&&s>.4){this.phase+=dt*s;if(!I.sneak&&s>3.5&&this.t>(this.nz||0)){this.nz=this.t+.4;this.say('noise',4.2);}}
  }
  turnTo(a,x,z,dt,k){a.set(x,0,z).normalize();const c=Math.atan2(this.fwd.x,this.fwd.z),t=Math.atan2(a.x,a.z);let d=t-c;d=Math.atan2(Math.sin(d),Math.cos(d));const s=clamp(d,-k*dt*Math.max(.35,Math.abs(d)),k*dt*Math.max(.35,Math.abs(d)));this.turn=damp(this.turn,clamp(d,-1.2,1.2),10,dt);const n=c+s;this.fwd.set(Math.sin(n),0,Math.cos(n));}
  findClimb(W,n){const p=this.p,dirs=n?[V(-n.x,0,-n.z)]:[V(0,0,-1),V(1,0,0),V(-1,0,0)];for(const d of dirs){const h=W.ray(p,d,R+.16,c=>c.climb&&(d.x?c.h.x<.2:c.h.z<.2));if(h&&Math.abs(h.n.y)<.4)return h;}return null;}
  enterClimb(h){this.mode='climb';this.cl=h.c;this.cn=h.n.clone();this.v.set(0,0,0);this.p.copy(h.p).addScaledVector(h.n,R*.92);this.up.copy(h.n);this.fwd.set(0,1,0);this.coy=0;this.pl=null;this.say('cling');}
  climb(dt,W,cold){const p=this.p,n=this.cn,front=Math.abs(n.z)>.7,rt=front?V(1,0,0):V(0,0,0),sp=(I.sneak?1.7:3.5)*cold;let uy=-I.z,ux=I.x;if(!front){uy=clamp(-I.z-Math.sign(n.x)*I.x,-1,1);ux=0;}
    if(this.buf>0){this.buf=0;this.mode='air';this.noClimb=this.t+.28;this.v.set(n.x*5+I.x*3.5,JV*.82,n.z*4);if(!front&&-Math.sign(n.x)*I.x>.3){this.v.x=n.x*3;}this.fwd.set(this.v.x,0,this.v.z).normalize();if(this.fwd.lengthSq()<.1)this.fwd.set(1,0,0);this.say('jump');return;}
    const mv=V(0,uy,0).addScaledVector(rt,ux);const l=mv.length();if(l>.05){mv.multiplyScalar(sp/Math.max(1,l));const q=p.clone().addScaledVector(mv,dt),d=n.clone().negate(),h=W.ray(q,d,R*2.4,c=>c.climb&&(front?c.h.z<.2:c.h.x<.2));
      if(h){p.copy(h.p).addScaledVector(h.n,R*.92);W.sphere(p,R*.8,(c,nn)=>{if(nn.y>.6&&uy<0){this.mode='ground';this.fwd.set(front?0:n.x,0,front?1:0);this.up.copy(UP);}});this.phase+=l*sp*dt;}
      else if(uy>.2){const o=p.clone().addScaledVector(d,R*2.2);o.y+=1.0;const f=W.ray(o,V(0,-1,0),1.5);if(f&&f.n.y>.6){this.mantleTo(V(f.p.x,f.p.y+R,f.p.z).addScaledVector(d,.12),f.c,.3);return;}if(this.sideLedge(W,front,n))return;}
      else if(Math.abs(ux)>.3&&this.sideLedge(W,front,n,Math.sign(ux)))return;
      else if(uy<-.2){const f=W.ray(p,V(0,-1,0),.6);if(!f){this.mode='air';this.noClimb=this.t+.3;}else{this.mode='ground';this.up.copy(UP);this.fwd.set(front?0:n.x,0,front?1:0);}}
      const t=mv.normalize();this.fwd.lerp(t,1-Math.exp(-12*dt)).normalize();}
    this.spd=l*sp;this.v.copy(mv).multiplyScalar(0);}
  sideLedge(W,front,n,only){for(const s of only?[only]:[1,-1])for(const r of[.7,1.2,1.7,2.2]){const o=this.p.clone();if(front){o.x+=s*r;o.z+=n.z*.45;}else{o.z+=s*r;o.x+=n.x*.45;}o.y+=.75;const f=W.ray(o,V(0,-1,0),1.5,c=>!c.climb);if(f&&f.n.y>.6&&!W.overlap(V(o.x,f.p.y+R+.03,o.z),R*.7)){this.mantleTo(V(o.x,f.p.y+R,o.z),f.c,.3);return true;}}return false;}
  tryMantle(W,n,hi){const p=this.p,d=V(-n.x,0,-n.z).normalize(),o=p.clone().addScaledVector(d,R+.2);o.y+=hi+.35;if(W.overlap(o,.1))return;const h=W.ray(o,V(0,-1,0),hi+.35+.2);if(!h||h.n.y<.62||h.c.pushable&&false)return;const rise=h.p.y-(p.y-R);if(rise<.06||rise>hi+R+.1)return;const t=V(h.p.x,h.p.y+R+.01,h.p.z).addScaledVector(d,.06);if(W.overlap(t,R*.7))return;this.mantleTo(t,h.c,.10+rise*.13);}
  mantleTo(b,c,d){this.m={a:this.p.clone(),b,c,t:0,d,u:this.up.clone()};this.mode='mantle';this.fwd.set(b.x-this.p.x,0,b.z-this.p.z);if(this.fwd.lengthSq()<1e-4)this.fwd.set(1,0,0);this.fwd.normalize();this.say('step');}
  // ---- pose the skeleton to what the body is doing
  pose(dt,W){
    const B=this.B,sm=1-Math.exp(-16*dt);if(this.snap){this.sup.copy(this.up);this.sf.copy(this.fwd);}this.sup.lerp(this.up,sm).normalize();this.sf.lerp(this.fwd,1-Math.exp(-14*dt));this.sf.addScaledVector(this.sup,-this.sf.dot(this.sup));if(this.sf.lengthSq()<1e-3)this.sf.set(1,0,0).addScaledVector(this.sup,-this.sup.x);this.sf.normalize();
    const x=V().crossVectors(this.sup,this.sf).normalize(),q=Qn().setFromRotationMatrix(new T.Matrix4().makeBasis(x,this.sup,this.sf)),rp=this.p.clone().addScaledVector(this.sup,-R);this.root.position.copy(rp);this.root.quaternion.copy(q);
    this.squash=damp(this.squash,0,9,dt);const s=this.spd||0,mvg=clamp(s/RUN,0,1),air=this.mode==='air',tt=time.value;this.idle=s>.2||air?0:this.idle+dt;this.turn=damp(this.turn,0,5,dt);
    const br=Math.sin(tt*2.6)*.004,low=I.sneak&&!air?-.05:0;for(const b of this.list){b.quaternion.identity();b.position.copy(b.home);}
    const w=this.phase*2.75,sw=mvg*.30+.02,bend=this.turn*.32;B.root.position.y+=br+low-this.squash*.07+(air?.02:0);B.root.rotation.set(air?clamp(-this.v.y*.022,-.3,.3):-.02*mvg,Math.sin(w)*sw*.8-bend*.5,0);
    B.sp1.rotation.y=-Math.sin(w-.5)*sw*.8+bend*.7;B.sp2.rotation.y=-Math.sin(w-.9)*sw*.75+bend*.8;B.chest.rotation.y=Math.sin(w-1.4)*sw*.5+bend*.7;B.neck.rotation.set(-.10-(low?-.08:0),Math.sin(w-1.8)*sw*.45+bend*.4,0);B.sp2.scale.setScalar(1);
    // head: look
    let ly=0,lp=0;if(this.lookAt){const d=this.lookAt.clone().sub(this.p).applyQuaternion(q.clone().invert());ly=clamp(Math.atan2(d.x,d.z),-1,1);lp=clamp(-Math.atan2(d.y-.1,Math.hypot(d.x,d.z)),-.7,.5);}else if(this.idle>1.5){ly=Math.sin(tt*.55)*.55*Math.sign(Math.sin(tt*.21));lp=Math.sin(tt*.4)*.15-.05;}
    this.hy=damp(this.hy||0,ly,6,dt);this.hp=damp(this.hp||0,lp,6,dt);B.head.rotation.set(this.hp*.7,this.hy*.7,this.hy*-.12,'YXZ');B.neck.rotation.y+=this.hy*.35;B.neck.rotation.x+=this.hp*.35;
    const mo=this.carry?.26:this.mouth;this.mouth=damp(this.mouth,0,7,dt);B.jaw.rotation.x=mo+Math.max(0,Math.sin(tt*2.6))*.012;
    if(this.idle>4){this.lick=(this.lick||0)+dt;const c=this.lick%6;this.tongue.visible=c<.5;if(c<.5){const e=Math.sin(c/.5*3.14);B.jaw.rotation.x=.22*e;this.tongue.rotation.set(-1.1*e,.55*e,0);this.tongue.scale.set(1.1,.4,5*e+.1);}}else this.tongue.visible=false;
    for(const n of['root','sp1','sp2','chest','neck','head','jaw'])fk(B[n]);
    // legs
    const iq=q.clone().invert(),sc=1,toL=v=>v.sub(rp).applyQuaternion(iq);const vel=V(this.v.x,0,this.v.z);if(this.mode==='climb')vel.copy(this.sf).multiplyScalar(s);const gait=clamp(.21-.017*s,.085,.2);
    for(const L of this.legs){const par=L.front?B.chest:B.root;fk(L.u);const hx=L.home.x*(air?1.05:1),hz=L.home.z+(air?(L.front?.10:-.14):0);const home=V(hx,0,hz).applyQuaternion(q).add(rp);
      if(this.snap){L.at.copy(home);L.t=1;}
      if(air||this.mode==='mantle'){home.addScaledVector(this.sup,air?(L.front?.07:-.02):.02);L.at.lerp(home,1-Math.exp(-18*dt));L.t=1;L.air=true;}
      else{const lead=home.clone().addScaledVector(vel,gait*.75);const d=L.at.distanceTo(home);const other=this.legs.some(o=>o.pair!==L.pair&&o.t<.72);
        if(L.t>=1&&(L.air||d>(s>.3?.10+.012*s:.055)&&(!other||d>.42))){L.t=0;L.from.copy(L.at);L.to.copy(this.ground(W,lead));L.air=false;}
        if(L.t<1){L.t=Math.min(1,L.t+dt/gait);const e=L.t*L.t*(3-2*L.t);if(s>.3&&L.t<.6)L.to.lerp(this.ground(W,lead),.3);L.at.lerpVectors(L.from,L.to,e).addScaledVector(this.sup,Math.sin(L.t*Math.PI)*(.05+.055*mvg));if(L.t>=1)this.say('foot',s);}
        if(L.at.distanceTo(home)>.62){L.at.copy(home);L.t=1;}}
      const tg=toL(L.at.clone());tg.y+=L.f.rest.y;const pole=V(L.side*.8,.75,L.front?-.45:.5);ik2(L.u,L.l,L.f,tg,pole);const fy=Qn().setFromAxisAngle(UP,(L.t<1?0:0)+this.turn*.2);setWorld(L.f,fy);if(L.t<1&&!air){L.f.quaternion.multiply(Qn().setFromAxisAngle(V(1,0,0),Math.sin(L.t*3.14)*.5));}}
    this.tailSim(dt,q,rp,iq,W,w,mvg);this.snap=false;
  }
  ground(W,p){const o=p.clone().addScaledVector(this.sup,.34),h=W.ray(o,this.sup.clone().negate(),.75);return h?h.p.clone().addScaledVector(this.sup,.004):p;}
  tailSim(dt,q,rp,iq,W,w,mvg){const B=this.B,P=this.tail,O=this.tp,N=8;const base=B.t0;base.wq.copy(B.root.wq);fk(base);const wp=V().copy(base.wp).applyQuaternion(q).add(rp);const len=i=>i<7?this.list[7+i+1].home.length():.08;const back=V(0,0,-1).applyQuaternion(B.root.wq).applyQuaternion(q);
    if(this.snap){let c=wp.clone();for(let i=0;i<=N;i++){P[i].copy(c);O[i].copy(c);c.addScaledVector(back,.09);}}
    P[0].copy(wp);const g=this.mode==='climb'?.4:3.4,t=time.value;for(let i=1;i<=N;i++){const vx=P[i].clone().sub(O[i]).multiplyScalar(Math.pow(.02,dt));O[i].copy(P[i]);P[i].add(vx);P[i].y-=g*dt*dt*8;const want=P[i-1].clone().addScaledVector(back,.09);if(i>1){const dir=P[i-1].clone().sub(P[i-2]).normalize();want.copy(P[i-1]).addScaledVector(dir,.09);}
      const side=V().crossVectors(this.sup,back);want.addScaledVector(side,(Math.sin(w-1.2-i*.55)*.012*mvg*2+Math.sin(t*1.3-i*.5)*.006)*(i*.5));want.addScaledVector(this.sup,i>4?.016*(i-4)*(1-mvg*.5):0);P[i].lerp(want,1-Math.exp(-(i<3?26:11)*dt));
      const d=P[i].clone().sub(P[i-1]),l=d.length()||1;P[i].copy(P[i-1]).addScaledVector(d,len(i-1)/l);const rel=P[i].clone().sub(rp).dot(this.sup),mn=.03;if(rel<mn&&(this.mode==='ground'||this.mode==='climb'))P[i].addScaledVector(this.sup,mn-rel);}
    for(let i=0;i<N;i++){const b=B['t'+i];fk(b);const dir=P[i+1].clone().sub(P[i]).applyQuaternion(iq).normalize();aim(b,i<7?B['t'+(i+1)].home:V(0,-.01,-.09),dir);}}
  mouthPos(o=V()){this.root.updateMatrixWorld(true);return o.set(0,.245,.86).sub(this.B.head.rest).applyMatrix4(this.B.head.matrixWorld);}
}
// the shed tail: same mesh with everything but the tail folded away
export class Decoy{constructor(){Object.assign(this,makeBody());this.eyes.forEach(e=>e.visible=false);for(const n of['sp1'])this.B[n].scale.setScalar(.001);for(const n of['blu','bru'])this.B[n].scale.setScalar(.001);this.B.root.scale.setScalar(1);this.root.visible=false;this.on=0;G.scene.add(this.root);}
  drop(p,f){this.root.position.copy(p);this.root.position.y-=R;this.root.rotation.set(0,Math.atan2(f.x,f.z),0);this.root.visible=true;this.on=9;this.p=p.clone();}
  update(dt){if(this.on<=0)return;this.on-=dt;const a=clamp(this.on/2,0,1)*.9+.1,t=time.value;this.B.root.position.copy(this.B.root.home).setY(.07);for(let i=0;i<8;i++)this.B['t'+i].rotation.set(.12,Math.sin(t*17-i*1.1)*.55*a,Math.sin(t*11+i)*.2*a);this.root.position.y+=0;if(this.on<=0){this.root.visible=false;}}}
// rescued siblings
export class Hatchling{constructor(tint){Object.assign(this,makeBody(.46));this.off=Math.random()*9;G.scene.add(this.root);this.hue=tint;}
  update(dt,look){const t=time.value+this.off,B=this.B;for(const b of this.list){b.quaternion.identity();}B.root.rotation.y=Math.sin(t*1.7)*.1;B.sp2.rotation.y=Math.sin(t*1.7+1)*.15;B.head.rotation.set(-.15+Math.sin(t*1.1)*.12,Math.sin(t*.8)*.4,Math.sin(t*2.1)*.1);B.jaw.rotation.x=Math.max(0,Math.sin(t*5))*.10*(Math.sin(t*.9)>0?1:0);for(let i=0;i<8;i++)B['t'+i].rotation.y=Math.sin(t*2.4-i*.6)*.18;}}
