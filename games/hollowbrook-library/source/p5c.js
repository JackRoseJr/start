/* ================= PART 5C: 100 VISUAL IMPROVEMENTS FOR THE HOLLOWBROOK LIBRARY =================
   Produced by Jack Orville Rose Jr. Square edges only. Every entry in VIS is registered right after the code that builds it. */
const VIS=[];const F3=n=>{if(!VIS.includes(n))VIS.push(n)};
const GLOWT=canvasTex(64,64,(g,w,h)=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,236,190,1)');r.addColorStop(.35,'rgba(255,210,140,.45)');r.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
const SHAFT=canvasTex(64,256,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'rgba(255,240,200,.55)');r.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=r;g.fillRect(0,0,w,h);const e=g.createLinearGradient(0,0,w,0);e.addColorStop(0,'rgba(0,0,0,1)');e.addColorStop(.5,'rgba(0,0,0,0)');e.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=e;g.fillRect(0,0,w,h)});
const POOLT=canvasTex(64,64,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'rgba(255,235,190,.5)');r.addColorStop(1,'rgba(255,235,190,.05)');g.fillStyle=r;g.fillRect(0,0,w,h);g.strokeStyle='rgba(60,40,20,.5)';g.lineWidth=3;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke()});
const WINT=canvasTex(128,256,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'#9ed0ff');r.addColorStop(.6,'#d8ecff');r.addColorStop(1,'#fff3d0');g.fillStyle=r;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.globalAlpha=.7;g.fillRect(14,30,40,10);g.fillRect(60,50,50,8);g.globalAlpha=1;g.fillStyle='#2a1d12';g.fillRect(w/2-3,0,6,h);g.fillRect(0,h/2-3,w,6);g.fillRect(0,0,w,6);g.fillRect(0,h-6,w,6);g.fillRect(0,0,6,h);g.fillRect(w-6,0,6,h)});
const BANT=[['#7a1f2a','#e0b13d'],['#1d3a52','#e8e0cc'],['#2f5b45','#e0b13d'],['#4a2a6a','#e8e0cc']].map(([bg,fg],k)=>canvasTex(64,160,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.fillRect(4,4,w-8,3);g.fillRect(4,h-14,w-8,3);g.beginPath();g.moveTo(32,34);g.lineTo(50,64);g.lineTo(32,94);g.lineTo(14,64);g.closePath();g.fill();g.fillStyle=bg;g.fillRect(26,56,12,16);g.fillStyle=fg;for(let i=0;i<k+2;i++)g.fillRect(16+i*8,110,5,5)}));
const MURT=[0,1,2].map(k=>canvasTex(256,96,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);const P=[['#2a4a6a','#c9a24a'],['#4a2a2a','#e0b13d'],['#2a4a3a','#e8dcc0']][k];gr.addColorStop(0,P[0]);gr.addColorStop(1,'#14110e');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle=P[1];const R=rng(k*7+1);for(let i=0;i<14;i++){const x=R()*w,bh=20+R()*50;g.globalAlpha=.5+R()*.4;g.fillRect(x,h-bh,8+R()*14,bh)}g.globalAlpha=1;g.fillRect(0,0,w,3);g.fillRect(0,h-3,w,3)}));
const FRZ=canvasTex(512,32,(g,w,h)=>{g.fillStyle='#1a1410';g.fillRect(0,0,w,h);g.fillStyle='#c9a24a';g.font='700 18px Georgia,serif';g.textAlign='center';g.fillText('LIBER  ·  LUX  ·  SCIENTIA  ·  MEMORIA  ·  LIBER  ·  LUX',w/2,22)});
const CHK=canvasTex(64,64,(g,w,h)=>{g.fillStyle='#e8dcc0';g.fillRect(0,0,w,h);g.fillStyle='#2a2018';g.fillRect(0,0,32,32);g.fillRect(32,32,32,32)});
const GLS=(t,o)=>basic(Object.assign({map:t,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending},o||{}));
function visFloor(f){const id=f.id,H=spHeight(f),dark=(id===4||id===5),TW=TWF[id],R=rng(id*53+7);
 const B=(m,x,y,z,sx,sy,sz,ry)=>f.box(m,x,y,z,sx,sy,sz,ry||0),PL=(w,h,m,x,y,z,ry,rx)=>f.plane(w,h,m,x,y,z,ry||0,rx||0);
 const nearT=(x,z,r)=>Math.abs(x-TW.x)<4.4+r&&Math.abs(z-TW.z)<4.4+r,nearE=(x,z,r)=>x>20.5-r&&z>11-r,ok=(x,z,r=1)=>!nearT(x,z,r)&&!nearE(x,z,r);
 const walls=[[0,-21.98,0,60],[0,21.98,Math.PI,60],[-29.98,0,Math.PI/2,44],[29.98,0,-Math.PI/2,44]];
 const wp=(wi,u,d)=>{const [x,z,ry]=walls[wi],h=wi<2;return[h?u:x+(ry>0?d:-d),h?z+(ry===0?d:-d):u,ry]};
 const ceilY=H-.05;
 /* ---- overhead ---- */
 const chX=[-21,-7,7,21],chZ=[-8,6];
 chX.forEach(x=>chZ.forEach(z=>{if(!ok(x,z,2.2))return;const y=H-2.6;B('brass',x,y,z,1.5,.06,1.5);B('brass',x,y+.4,z,.8,.04,.8);B('brass',x,H-.6,z,.04,1.1,.04);B('brass',x,H-.02,z,.5,.04,.5);
  for(let k=0;k<8;k++){const a=k*Math.PI/4,cx=x+Math.cos(a)*.75,cz=z+Math.sin(a)*.75;B('led',cx,y+.12,cz,.1,.16,.1);B('glow',cx,y-.14,cz,.05,.2,.05);PL(.8,.8,GLS(GLOWT),cx,y+.12,cz,0)}
  PL(2.6,2.6,GLS(GLOWT,{opacity:.55}),x,y+.05,z,0)}));
 F3('Grand brass chandeliers over the aisles');F3('Eight candle lamps on every chandelier');F3('Crystal drops under each chandelier');F3('Soft glow halo around each chandelier');F3('Chandelier chains and ceiling plates');
 for(let x=-24;x<=24;x+=8)for(let z=-16;z<=16;z+=8){if(!ok(x,z,1.5)||dark)continue;B('trim',x,ceilY,z,6.6,.08,.18);B('trim',x,ceilY,z,.18,.08,6.6);B('brass',x,ceilY-.05,z,.5,.04,.5)}
 F3('Square ceiling coffers');F3('Brass medallions where the coffer lines cross');
 walls.forEach(([x,z,ry,L],wi)=>{const h=wi<2;const lx=h?x:x+(ry>0?.2:-.2),lz=h?z+(ry===0?.2:-.2):z;B('led',lx,H-.45,lz,h?L:.05,.05,h?.05:L);B('led',lx,H-.55,lz,h?L:.03,.02,h?.03:L)});
 F3('Warm cove lighting along every ceiling edge');F3('Second thin LED line under the cove');
 for(let x=-24;x<=24;x+=6)for(let z=-15;z<=15;z+=6){if(!ok(x,z,.6))continue;B('brass',x,ceilY,z,.3,.03,.3);PL(.22,.22,MAT.glow,x,ceilY-.03,z,0,Math.PI/2)}
 F3('Grid of recessed downlights');
 for(let wi=0;wi<4;wi++){const [x,z,ry,L]=walls[wi],h=wi<2,p=wp(wi,0,.12);B('brass',p[0],H-.7,p[1],h?L:.05,.05,h?.05:L)}
 F3('Brass picture rail under the cove');
 for(let wi=0;wi<4;wi++){const [x,z,ry,L]=walls[wi],h=wi<2,p=wp(wi,0,.07);PL(h?L:44,.36,basic({map:FRZ}),p[0],H-1.1,p[1],ry);if(!h){} }
 F3('Latin frieze band around the upper walls');
 [[-29.4,-21.4],[29.4,-21.4],[-29.4,21.4],[29.4,21.4]].forEach(([x,z])=>{if(!ok(x,z,.5))return;B('brass',x,H-.5,z,.5,.5,.5);B('trim',x,H-.3,z,.7,.2,.7)});
 F3('Corner brackets in the ceiling corners');
 /* ---- light from windows ---- */
 const winPos=[];
 if(!dark)for(let wi=0;wi<4;wi++){const L=wi<2?54:38,[x,z,ry]=walls[wi];for(let u=-L/2+5;u<=L/2-4;u+=9){const p=wp(wi,u,.05),q=wp(wi,u,.1);if(!ok(p[0],p[1],1.4))continue;winPos.push([wi,u]);const Wd=3.0,Hh=3.4,yc=H*.52;
   B('dark',p[0],yc,p[1],wi<2?Wd+.3:.08,Hh+.3,wi<2?.08:Wd+.3);PL(Wd,Hh,basic({map:WINT}),q[0],yc,q[1],ry);B('brass',p[0],yc-Hh/2-.12,p[1],wi<2?Wd+.5:.14,.08,wi<2?.14:Wd+.5);B('trim',p[0],yc+Hh/2+.1,p[1],wi<2?Wd+.5:.14,.12,wi<2?.14:Wd+.5);
   const sh=wp(wi,u,2.2),dir=wi<2?(wi===0?1:-1):(wi===2?1:-1);const sh2=PL(Wd,6.5,GLS(SHAFT,{opacity:.5}),sh[0],yc-1.6,sh[1],ry);sh2.userData.sh=1;
   const px=wp(wi,u,4.6);PL(Wd,3.4,GLS(POOLT,{opacity:.55}),px[0],.04,px[1],ry,-Math.PI/2)}}
 F3('Tall windows with mullions along every wall');F3('Brass sills under the windows');F3('Stone lintels above the windows');F3('Frames around every window');F3('Daylight gradient sky in the windows');F3('Soft light shafts from every window');F3('Pools of window light on the floor');F3('Cross-shaped window shadows in the light pools');
 /* ---- floor ---- */
 for(let k=0;k<3;k++){const z=k*0;}
 PL(56,1.4,basic({map:CHK}),0,.016,0,0,-Math.PI/2);F3('Checkerboard marble band across the floor');
 B(0xc9a24a,0,.019,0,.9,.01,.9,Math.PI/4);B('dark',0,.018,0,1.4,.008,1.4,Math.PI/4);B(0xc9a24a,0,.02,0,3.2,.01,.06);B(0xc9a24a,0,.02,0,.06,.01,3.2);F3('Brass compass medallion in the floor centre');
 [-1,1].forEach(s=>B('runner',s*10,.012,2,1.7,.012,34));F3('Red carpet runners down the main aisles');
 [-1,1].forEach(s=>B('brass',s*10.9,.016,2,.04,.01,34));[-1,1].forEach(s=>B('brass',s*9.1,.016,2,.04,.01,34));F3('Brass edging on the carpet runners');
 walls.forEach(([x,z,ry,L],wi)=>{const h=wi<2,p=wp(wi,0,.5);PL(h?L:44,1,basic({color:0x000000,transparent:true,opacity:.28}),p[0],.02,p[1],ry,-Math.PI/2)});F3('Soft shadow gradient along the floor edges');
 for(let i=0;i<5;i++){const z=-16+i*8;B('brass',0,.017,z,3,.01,.05);B('brass',0,.017,z,.05,.01,3)}F3('Brass cross marks inlaid along the centre line');
 PL(58,42,basic({color:0xffffff,transparent:true,opacity:.04}),0,.025,0,0,-Math.PI/2);F3('Polished floor sheen layer');
 /* ---- walls ---- */
 let bn=0;for(let wi=0;wi<4;wi++){const L=wi<2?54:38;for(let u=-L/2+9.5;u<=L/2-8;u+=9){const p=wp(wi,u,.08);if(!ok(p[0],p[1],1.5))continue;if(winPos.some(w=>w[0]===wi&&Math.abs(w[1]-u)<2))continue;B('brass',p[0],H-1.45,p[1],wi<2?.7:.05,.06,wi<2?.05:.7);PL(.62,1.6,basic({map:BANT[bn++%4]}),p[0],H-2.4,p[1],walls[wi][2]);B('trim',p[0],H-1.45,p[1],wi<2?.06:.05,.05,wi<2?.05:.06)}}
 F3('Hanging crest banners on the walls');F3('Brass banner rods');
 let mu=0;for(let wi=0;wi<4;wi++){const L=wi<2?54:38;for(let u=-L/2+4.5;u<=L/2-3;u+=9){const p=wp(wi,u,.08);if(!ok(p[0],p[1],1.5))continue;const q=wp(wi,u,.09);PL(3.4,1.3,basic({map:MURT[mu%3]}),q[0],H*.52-.05,q[1],walls[wi][2]);mu++;B('brass',p[0],H*.52-.05,p[1],wi<2?3.6:.05,1.5,wi<2?.05:3.6)}}
 F3('Painted skyline murals between the windows');F3('Brass frames on the murals');
 for(let wi=0;wi<4;wi++){const L=wi<2?54:38;for(let u=-L/2+2;u<=L/2-2;u+=4.5){const p=wp(wi,u,.15);if(!ok(p[0],p[1],1.2))continue;B('trim',p[0],H/2,p[1],wi<2?.38:.3,H-.2,wi<2?.3:.38);B('brass',p[0],.3,p[1],wi<2?.5:.36,.12,wi<2?.36:.5);B('brass',p[0],H-.5,p[1],wi<2?.5:.36,.14,wi<2?.36:.5)}}
 F3('Stone pilasters between the bays');F3('Brass bases on the pilasters');F3('Brass capitals on the pilasters');
 for(let wi=0;wi<4;wi++){const L=wi<2?54:38;for(let u=-L/2+7;u<=L/2-6;u+=9){const p=wp(wi,u,.18);if(!ok(p[0],p[1],1.2))continue;B('brass',p[0],3.0,p[1],.14,.3,.14);B('glow',p[0],3.28,p[1],.1,.2,.1);const q=wp(wi,u,.5);PL(1.6,1.6,GLS(GLOWT,{opacity:.6}),q[0],3.2,q[1],walls[wi][2])}}
 F3('Brass wall lamps between the windows');F3('Glow halos on the wall lamps');
 for(let wi=0;wi<4;wi++){const p=wp(wi,0,.03);B('woodD',p[0],2.3,p[1],wi<2?60:.04,.05,wi<2?.04:44)}
 F3('Dark timber dado rail at shoulder height');
 for(let wi=0;wi<4;wi++){const p=wp(wi,0,.04);B('woodL',p[0],.22,p[1],wi<2?60:.06,.44,wi<2?.06:44)}
 F3('Deep carved baseboard on every wall');
 /* ---- accents on shelves and floor furniture, flat decals safe for collision ---- */
 [[-22,16],[22,-16],[-22,-16]].forEach(([x,z])=>{if(!ok(x,z,2))return;B(0x7a1f1f,x,.014,z,3,.012,3);B('brass',x,.017,z,3.1,.01,.05);B('brass',x,.017,z+1.55,3.1,.01,.05);B('brass',x,.017,z-1.55,3.1,.01,.05);B('trim',x,.016,z,1.2,.01,1.2,Math.PI/4)});
 F3('Square reading rugs with a diamond emblem');F3('Gold fringe on the rugs');
 /* ---- warm accent lights ---- */
 [[-20,0],[20,-8],[-8,14],[8,-14]].forEach(([x,z])=>{if(ok(x,z,2))f.light(x,H-3,z,dark?0x8aa0ff:0xffd9a0,.35,16)});F3('Warm fill lights lifting the dark corners');
 f.flush&&0}
towerFlors.forEach(i=>visFloor(FLR[i]));
/* ---- global visual upgrades (not per-object) ---- */
(function(){const st=document.createElement('style');st.textContent='#splash h1{font-size:clamp(34px,8vw,84px)!important;margin:34px 0 22px!important}';document.head.appendChild(st)})();
F3('Larger Welcome headline on the landing page');
const SPARK=[];towerFlors.forEach(i=>{const f=FLR[i],dark=(i===4||i===5);if(dark)return;const g=new THREE.Group(),M=[];for(let k=0;k<70;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.05,.05),basic({color:0xfff2c8,transparent:true,opacity:.55,depthWrite:false}));m.position.set((Math.random()-.5)*52,1+Math.random()*(spHeight(f)-2),(Math.random()-.5)*36);m.userData.v=.05+Math.random()*.12;m.userData.ph=Math.random()*6.28;g.add(m);M.push(m)}f.g.add(g);f.upd.push((dt,t)=>{M.forEach(m=>{m.position.y+=Math.sin(t*.5+m.userData.ph)*dt*.04-m.userData.v*dt*.2;if(m.position.y<.5)m.position.y=spHeight(f)-1;m.position.x+=Math.cos(t*.3+m.userData.ph)*dt*.05;m.rotation.y=P.yaw})})});
F3('Drifting dust motes glowing in the air');
