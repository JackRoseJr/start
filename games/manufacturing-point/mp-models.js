// Produced by Jack Orville Rose Jr.
/* Manufacturing Point — custom machine models for upgraded plants.
   Each builder is K[name](g, st) -> {h, anim(ph, k, t, dt)} like the models in mp-world.js.
   ph = cycle phase 0..1 (matches the station's seq steps), k = 0..1 running factor, t = time (s), dt = frame time.
   A station opts in with  m:'<name>'  in its data; stations without m keep the generic model of their kind. */
export function makeModels({THREE,M,G,B,C,mk,grp,DG,FLAT,PI,cabinet}){
 const mt=(c,r=.55,m=.4,e)=>{const x=new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});if(e){x.emissive=new THREE.Color(e);x.emissiveIntensity=.9;}return x;};
 const X={steel:mt(0x9aa3ab,.35,.8),steelD:mt(0x5d666e,.5,.7),dark:mt(0x1b1f24,.8,.3),blue:mt(0x2a5a9a),green:mt(0x2e8b57),red:mt(0xc4161c),yel:mt(0xf2b01e),white:mt(0xe9edf0,.6,.1),grey:mt(0x8b9298,.7,.3),sand:mt(0xc8b27a,.95,0),copper:mt(0xb87333,.35,.8),glass:new THREE.MeshStandardMaterial({color:0x9fd0e8,roughness:.1,metalness:.1,transparent:true,opacity:.35}),scr:mt(0x0a1a22,.3,.2,0x3fe0ff),lamp:mt(0x222222,.4,.1,0xff2a1a),lead:mt(0x4d5560,.6,.6),gran:mt(0x2b2e33,.25,.3),paint:mt(0x2f5d8c,.6,.4)};
 const cyl=(p,r,h,mat,x,y,z,rx=0,ry=0,rz=0,s=24)=>mk(G.cyl(r,r,h,s),mat,p,x,y,z,rx,ry,rz);
 const K={};
 // ---- V11 sand reclamation: muller, rotary screen, magnet and belt
 K.sandplant=(g)=>{B(g,7,.12,6.6,X.dark,0,0,0);
  C(g,1.4,.7,X.steel,-2,.1,-1.5,32);C(g,1.46,.12,X.yel,-2,.8,-1.5,32);cyl(g,.18,2.4,X.steelD,-2,1.3,-1.5);const plow=DG(g,-2,.55,-1.5);B(plow,2.3,.14,.22,X.steelD,0,0,0);B(plow,.22,.14,2.3,X.steelD,0,0,0);
  mk(G.cyl(.3,1.1,1,18),X.grey,g,-2,2.9,-1.5);C(g,1.1,1.2,X.grey,-2,3.3,-1.5,22);
  const scr=DG(g,1.4,1.3,-2.2);cyl(scr,.62,2.8,X.steel,0,0,0,0,0,PI/2,18);for(const a of [0,1,2,3])B(scr,2.8,.06,.06,X.steelD,0,Math.sin(a*PI/2)*.6-.03,Math.cos(a*PI/2)*.6);
  for(const sx of [-1.2,1.2])B(g,.12,1.3,.12,X.steelD,1.4+sx,0,-2.2);
  mk(G.box(5,.18,.9),X.dark,g,1.2,1.1,1.9,0,0,.3);for(const sx of [-1.8,.2,2.2])B(g,.1,1.1-sx*.1,.1,X.steelD,1.2+sx,0,2.3);
  const mag=cyl(g,.42,.95,mt(0xd2691e,.5,.5),3.4,1.9,1.9,PI/2,0,0,20);const cleats=[];for(let i=0;i<8;i++){const c=B(g,.08,.1,.7,X.steelD,0,0,0);cleats.push(c);}
  cyl(g,.28,2.2,X.steel,2.8,2.6,-2.6);cyl(g,.28,1.4,X.steel,2.2,3.5,-2.6,0,0,PI/2);cabinet(g,-3.3,2.6,PI/2,1.9,.9);
  return {h:4.2,anim(ph,k,t,dt){plow.rotation.y+=dt*1.6*k;scr.rotation.x+=dt*1.1*k;for(let i=0;i<cleats.length;i++){const u=((i/cleats.length)+t*.12*k)%1;cleats[i].position.set(-1.1+u*4.6,1.2+u*1.38*.3+.22,1.9);cleats[i].rotation.z=.3;}}};};
 // ---- V12 furnace cooling-water pumps and plate heat exchanger
 K.coolpump=(g)=>{B(g,7.4,.2,5.2,X.dark,0,0,0);
  const pumps=[];for(const z of [-1.2,1.2]){const p=grp(g,-1.2,.2,z);cyl(p,.4,.9,X.blue,.9,.6,0,0,0,PI/2,20);mk(G.cyl(.55,.55,.35,24),X.blue,p,1.5,.55,0,PI/2,0,0);cyl(p,.28,1.4,X.green,-.7,.55,0,0,0,PI/2);const cp=DG(p,.25,.6,0);cyl(cp,.14,.3,X.steelD,0,0,0,0,0,PI/2,10);pumps.push(cp);B(p,2.6,.18,.9,X.steelD,.3,0,0);}
  const hx=grp(g,2.1,.2,0);for(let i=0;i<14;i++)B(hx,.07,1.9,.9,i%2?X.steel:X.steelD,-.55+i*.085,.2,0);B(hx,.12,2.1,1.0,X.paint,-.64,.1,0);B(hx,.12,2.1,1.0,X.paint,.63,.1,0);cyl(hx,.35,.15,X.steelD,0,2.2,0);
  C(g,.65,1.9,X.white,-2.9,.2,-1.6,20);mk(G.cyl(.2,.65,.4,20),X.white,g,-2.9,2.3,-1.6);
  for(const z of [-.6,.6]){mk(G.cyl(.12,.12,4.2,12),z<0?X.blue:X.red,g,.6,1.55,z,0,0,PI/2);}for(const x of [-.3,1.6])mk(G.cyl(.1,.1,1.4,10),X.blue,g,x,.9,0);
  const fl=mk(G.sph?G.sph():new THREE.SphereGeometry(.12,10,8),X.glass,g,-2.2,1.5,1.9);cabinet(g,2.9,-2.3,0,2,1);
  return {h:2.9,anim(ph,k,t,dt){pumps.forEach(c=>c.rotation.x+=dt*14*k);fl.position.y=1.5+Math.sin(t*3)*.06*k;}};};
 // ---- F13 forging scale pit: grating, scale drag chain, settling tank with oil skimmer
 K.scalepit=(g)=>{B(g,7.4,.2,5.2,X.dark,0,0,0);
  B(g,3.6,.1,2.8,X.dark,-1.9,.2,0);for(let i=0;i<12;i++)B(g,.06,.1,2.8,X.steelD,-3.5+i*.3,.3,0);B(g,3.8,.5,.12,X.steelD,-1.9,.2,1.45);B(g,3.8,.5,.12,X.steelD,-1.9,.2,-1.45);
  const flights=[];for(let i=0;i<6;i++){const f=B(g,.1,.16,2.2,X.yel,-3.4+i*.6,.32,0);flights.push(f);}
  const tank=grp(g,1.7,.2,-.9);C(tank,1.25,2.3,X.steelD,0,0,0,28);mk(G.cyl(1.2,1.2,.05,28),mt(0x2b2418,.2,.1),tank,0,2.3,0);
  const skim=DG(tank,0,2.5,0);cyl(skim,.22,2.2,X.yel,0,0,0,0,0,PI/2,16);
  const tank2=grp(g,1.7,.2,1.6);C(tank2,.8,1.4,X.blue,0,0,0,24);
  mk(G.cyl(.1,.1,2.6,10),X.steel,g,-.1,1.5,.4,0,0,PI/2);mk(G.cyl(.08,.08,1.6,10),X.steel,g,1.7,1.1,.4,PI/2,0,0);
  cabinet(g,2.9,-2.3,2,2,1);
  return {h:2.9,anim(ph,k,t,dt){flights.forEach((f,i)=>{const u=((i/6)+t*.08*k)%1;f.position.x=-3.4+u*3.4;});skim.rotation.x+=dt*2.2*k;}};};
 // ---- V13 hydrotest pump, accumulator and sump
 K.hydropump=(g)=>{B(g,7.4,.2,5.4,X.dark,0,0,0);
  B(g,2.6,.55,1.6,X.paint,-1.6,.2,-1.2);const cross=DG(g,-1.6,.95,-1.2);const pl=[];for(const z of [-.45,0,.45]){const p=B(cross,.22,.22,.22,X.steel,0,0,z);cyl(cross,.05,1.2,X.steelD,.2,.11,z,0,0,PI/2,8);pl.push(p);}
  cyl(g,.48,.8,X.green,-3.4,.3,-1.2,0,0,PI/2,22);B(g,.9,.9,1.5,X.grey,-3.4,.2,-1.2);
  for(const x of [1,2]){C(g,.3,2.4,X.green,x,.2,-1.7,18);mk(G.cyl(.12,.3,.3,16),X.green,g,x,2.7,-1.7);}
  const sump=grp(g,.8,.2,1.4);B(sump,2.6,1.1,1.8,X.steelD,0,0,0);B(sump,2.5,.05,1.7,mt(0x3a7ab4,.15,.1),0,1.1,0);for(const x of [-.6,.6])C(g,.34,1.5,X.white,3 +x*.2,.2,x>0?1.2:-.1,20);
  mk(G.cyl(.09,.09,5,10),X.steel,g,-.2,1.65,-.4,0,0,PI/2);const gauge=mk(G.cyl(.22,.22,.06,20),X.white,g,2.8,1.9,-.55,PI/2,0,0);const ndl=B(g,.015,.17,.01,X.red,2.8,1.8,-.52);cabinet(g,3.1,-2.4,0,2,1);
  return {h:3.1,anim(ph,k,t,dt){const s=Math.sin(t*5)*k;pl.forEach((p,i)=>p.position.x=Math.sin(t*9+i*2.1)*.35*k);ndl.rotation.z=-1+Math.min(1,ph*1.2)*1.8*k;cross.position.x=-1.6+s*.0;}};};
 // ---- V18 radiography bunker: tube head on arm, turntable, interlocked door, warning lamp
 K.rtbunker=(g)=>{const W=8.4,D=6.4,H=3.3;B(g,W,.1,D,X.gran,0,0,0);
  const arm=grp(g,0,3.1,-2.2);B(arm,.25,.25,3,X.steelD,0,0,1.5);const head=DG(arm,0,0,2.9);cyl(head,.42,1.1,X.paint,0,-.4,0,0,0,0,18);cyl(head,.3,.3,X.steel,0,-1,0);
  const tt=DG(g,0,.1,.7);cyl(tt,1.1,.16,X.steelD,0,0,0);const part=grp(tt,0,.16,0);mk(new THREE.SphereGeometry(.55,16,12),X.paint,part,0,.55,0);C(part,.45,.5,X.paint,0,.9,0,16);
  const panel=grp(g,-W/2+.3,0,-D/2+1);B(panel,.5,1.7,.9,X.grey,0,0,0);mk(G.plane(.4,.3),X.scr,panel,.26,1.2,0,0,PI/2,0);
  const lamp=mk(new THREE.SphereGeometry(.18,12,8),X.lamp,g,-W/2+.4,3.0,-.4);
  const film=mk(G.plane(1.3,.9),mt(0xdfe6ea,.5,0,0x667788),g,W/2-.5,1.6,-1.3,0,-PI/2,0);
  return {h:H,anim(ph,k,t,dt){tt.rotation.y+=dt*.5*k;const on=ph>.35&&ph<.7&&k>.1;lamp.material.emissiveIntensity=on?1.8:.15;head.rotation.z=Math.sin(t*.4)*.12*k;}};};
 // ---- V15 traceability control room
 K.ctlroom=(g)=>{B(g,6,.1,4.8,X.gran,0,0,0);for(const [x,z,w,d] of [[-3,0,.12,4.8],[3,0,.12,4.8],[0,-2.4,6,.12]])B(g,w,2.6,d,X.white,x,0,z);mk(G.plane(6,1.9),X.glass,g,0,1.5,2.4);B(g,6.1,.18,.18,X.steelD,0,2.6,2.4);
  const scr=[];for(const x of [-1.8,0,1.8]){B(g,1.5,.75,.7,X.white,x,0,-.8);const s=mk(G.plane(.6,.38),X.scr.clone(),g,x,1.28,-1.0,-.18,0,0);scr.push(s);B(g,.45,.05,.3,X.dark,x,.78,-.75);}
  const wall=mk(G.plane(4.6,1.2),X.scr.clone(),g,0,1.7,-2.3);B(g,.7,.9,.7,X.dark,0,0,1.2);cyl(g,.22,.5,X.dark,.9,.4,1.1);
  return {h:2.8,anim(ph,k,t,dt){scr.forEach((s,i)=>s.material.emissiveIntensity=.7+Math.sin(t*2+i)*.2*k);wall.material.emissiveIntensity=.8+Math.sin(t*.7)*.15;}};};
 // ---- V16 universal tensile test frame
 K.tensile2=(g)=>{B(g,4.6,.5,3.4,X.paint,0,0,0);for(const x of [-.7,.7])B(g,.18,3,.18,X.steel,x,.5,0);B(g,1.8,.4,.5,X.steelD,0,3.4,0);const ch=DG(g,0,1.6,0);B(ch,1.8,.35,.5,X.paint,0,0,0);cyl(ch,.09,.9,X.steel,0,.3,0);cyl(g,.09,.8,X.steel,0,.55,0);
  const sp=cyl(g,.04,1.1,X.copper,0,1.0,0,0,0,0,10);B(g,.3,.15,.3,X.dark,0,.5,.5);cabinet(g,-2.6,1.1,PI/2,1.9,.8);const pc=grp(g,2.4,0,1.3);B(pc,1.1,.8,.7,X.white,0,0,0);mk(G.plane(.5,.4),X.scr,pc,0,1.2,.36);
  return {h:3.9,anim(ph,k,t,dt){const u=Math.min(1,Math.max(0,(ph-.3)/.5));ch.position.y=1.6+u*.55*k;sp.scale.y=1+u*.18*k;}};};
 // ---- V17 Charpy pendulum and cryogenic bath
 K.charpy2=(g)=>{B(g,4.4,.3,3.4,X.paint,0,0,0);for(const x of [-1.2,1.2])B(g,.22,3,.22,X.steel,x,.3,0);B(g,2.6,.22,.5,X.steelD,0,3.1,0);const pv=DG(g,0,3.1,0);B(pv,.1,2.3,.1,X.steel,0,-2.3,0);const hm=mk(G.cyl(.32,.32,.35,20),X.steelD,pv,0,-2.4,0,PI/2,0,0);B(g,.5,.5,.9,X.dark,0,.3,0);
  const bath=grp(g,2.6,.3,1.3);B(bath,1.2,.8,.8,X.white,0,0,0);mk(G.plane(.9,.5),mt(0x9fd0e8,.2,0,0x224455),bath,0,.82,0,-PI/2,0,0);const fog=mk(new THREE.SphereGeometry(.4,10,8),mt(0xffffff,1,0),bath,0,1.1,0);fog.material.transparent=true;fog.material.opacity=.18;
  mk(G.plane(2.2,1.9),X.glass,g,0,1.5,1.5);cabinet(g,-2.5,1.0,PI/2,1.8,.7);
  return {h:3.4,anim(ph,k,t,dt){const swing=ph<.3?-1.1*(ph/.3)*.0-1.1*Math.min(1,ph/.15):ph<.5?-1.1+(1.1+.2)*((ph-.3)/.2):.2*Math.max(0,1-(ph-.5)*3);pv.rotation.z=(k>.05?swing:-.02);fog.scale.setScalar(1+Math.sin(t*2)*.12);fog.position.y=1.1+Math.sin(t)*.05;}};};
 // ---- V19 CMM: granite table, moving bridge and probe, valve body under test
 K.cmm2=(g)=>{B(g,4.4,.9,3.6,X.dark,0,0,0);B(g,3.6,.5,2.8,X.gran,0,.9,0);for(const x of [-1.5,1.5])B(g,.25,.35,2.8,X.steelD,x,1.4,0);
  const br=DG(g,0,1.4,0);for(const x of [-1.5,1.5])B(br,.3,1.6,.3,X.white,x,0,0);B(br,3.4,.3,.3,X.white,0,1.6,0);const car=DG(br,0,1.5,0);B(car,.4,.4,.4,X.steelD,0,0,0);const probe=DG(car,0,0,0);cyl(probe,.04,.9,X.steel,0,-.7,0,0,0,0,8);mk(new THREE.SphereGeometry(.07,10,8),X.red,probe,0,-1.18,0);
  const part=grp(g,0,1.4,0);mk(new THREE.SphereGeometry(.45,16,12),X.paint,part,0,.45,0);for(const s of [-1,1])cyl(part,.4,.14,X.paint,s*.65,.45,0,0,0,PI/2);cabinet(g,-2.8,0,PI/2,1.8,.9);const pc=grp(g,2.7,0,1.1);B(pc,1.1,.8,.7,X.white,0,0,0);mk(G.plane(.5,.4),X.scr,pc,0,1.2,.36);
  return {h:3.5,anim(ph,k,t,dt){const u=ph*PI*2*3;br.position.x=Math.sin(u)*.9*k;car.position.z=Math.cos(u*1.3)*.7*k;probe.position.y=Math.max(-.35,Math.sin(u*2.1)*.25)*k;}};};
 // ---- V20 tool crib counter, tool boards, calibration bench and lockout board
 K.toolcrib=(g)=>{B(g,6,.1,4.8,X.gran,0,0,0);B(g,4.8,1.1,.8,X.paint,0,0,1.6);B(g,4.9,.08,.9,X.steel,0,1.1,1.6);
  for(const x of [-2.2,-.7,.8,2.3]){B(g,1.3,2.1,.5,X.grey,x,0,-2.1);for(let i=0;i<4;i++)B(g,1.1,.03,.4,X.steelD,x,.35+i*.45,-1.95);}
  const bd=mk(G.plane(1.4,1.0),mt(0xd24a2a,.7,0),g,2.8,1.5,-.5,0,-PI/2,0);for(let i=0;i<8;i++)cyl(g,.06,.08,i%2?X.yel:X.red,2.78,1.8-(i>>2)*.35,-.9+(i%4)*.3,0,0,PI/2,8);
  B(g,1.6,.9,.9,X.white,-2.4,0,1.0);cyl(g,.07,.35,X.steel,-2.4,.9,1.0);const lp=mk(new THREE.SphereGeometry(.1,8,6),mt(0x1e1e1e,.4,0,0x20ff60),g,2.6,2.4,1.6);
  return {h:2.5,anim(ph,k,t,dt){lp.material.emissiveIntensity=.5+.5*Math.abs(Math.sin(t*.8))*k;}};};
 // ---- V14 pulse-jet baghouse with hoppers, fan and stack
 K.baghouse2=(g)=>{for(const x of [-1.6,0,1.6]){B(g,1.5,.2,2.4,X.steelD,x,.1,0);mk(G.cyl(.5,.15,.9,4),X.grey,g,x,.8,0,0,PI/4,0);}B(g,5,2.2,2.6,X.grey,0,1.2,0);B(g,5.2,.2,2.8,X.steelD,0,3.4,0);
  const puff=[];for(let i=0;i<6;i++){const v=cyl(g,.1,.35,X.blue,-2+i*.8,3.6,0,0,0,0,10);const p=mk(new THREE.SphereGeometry(.2,8,6),mt(0xffffff,1,0),g,-2+i*.8,4.1,0);p.material.transparent=true;p.material.opacity=0;puff.push(p);}
  cyl(g,.18,5,X.blue,0,4.0,.9,0,0,PI/2,10);B(g,.8,1.1,.8,X.green,3.2,.1,1.2);cyl(g,.5,.5,X.steelD,3.2,.9,.4);const fan=DG(g,3.2,1.2,.4);for(let a=0;a<6;a++){const b=B(fan,.06,.8,.18,X.steel,0,0,0);b.rotation.x=a*PI/3;}
  cyl(g,.4,4,X.steel,3.2,1.2,-1);cyl(g,.35,2.6,X.steel,3.2,5.2,-1);
  return {h:7.8,anim(ph,k,t,dt){fan.rotation.x+=dt*18*k;puff.forEach((p,i)=>{const u=((t*.9+i*.33)%2);p.material.opacity=u<.25?(.45*(1-u/.25))*k:0;p.scale.setScalar(1+u*2);});}};};
 // ---- V21 cross-flow cooling tower
 K.ctower2=(g)=>{B(g,5.6,.7,3.6,X.paint,0,0,0);B(g,5.6,.2,3.6,mt(0x3a7ab4,.15,.1),0,.7,0);B(g,5.6,2.4,3.6,X.blue,0,.9,0);for(let i=0;i<7;i++)B(g,.05,2.1,3.7,X.white,-2.4+i*.8,1.05,0);B(g,5.7,.3,3.7,X.steelD,0,3.3,0);
  mk(G.cyl(1.5,1.5,1.2,24,1,true),X.steelD,g,0,4.2,0);const fan=DG(g,0,4.0,0);for(let a=0;a<6;a++){const b=B(fan,1.3,.05,.3,X.steel,.65,0,0);b.rotation.y=a*PI/3;}
  const pl=mk(new THREE.SphereGeometry(1.2,12,10),mt(0xffffff,1,0),g,0,5.9,0);pl.material.transparent=true;pl.material.opacity=.14;cyl(g,.16,2.2,X.blue,-2.9,.2,.8);cyl(g,.16,2.2,X.red,-2.9,.2,-.8);cabinet(g,3.1,-1.5,PI/2,1.8,.8);
  return {h:6.8,anim(ph,k,t,dt){fan.rotation.y+=dt*9*k;pl.scale.set(1+Math.sin(t*.7)*.1,1+Math.sin(t*.5)*.18,1+Math.sin(t*.9)*.1);pl.material.opacity=.05+.12*k;}};};
 return K;}
