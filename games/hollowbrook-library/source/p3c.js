/* ================= PART 3C: STAIR HALLS, VESTIBULE, ROMAN FACADE, MODERN ATRIA =================
   Produced by Jack Orville Rose Jr. */

/* ---------- Boston (court) / Widener (lobby): grand staircase halls ---------- */
BUILD.stair=(f,o,i)=>{
  const hx=28,hz=20,H=o.court?11:13,wm=ph(tStone(o.court?0xd8cdb0:0xd6cdb8),{sh:8}),gold=0xc9a24a,sit=[];
  flr(f,-hx,hx,-hz,hz,0,FLOORM('marble',0xdcd2bc,0x8a7a5a),2.6);rect(f,wm,-hx,hx,-hz,hz,H,{th:.6,t:3});
  /* grand staircase at the west end */
  const sx0=-15,n=20,rise=.22,run=.45;
  for(let k=0;k<n;k++){const w=9-(k<12?0:(k-12)*.2),x=sx0-k*run-run/2;mB(f,run,(k+1)*rise,w,ph(tMarble(0xe8e0d0,0x9a8a6a),{sh:60}),x,(k+1)*rise/2,0,0,2);}
  addRamp(f,sx0-n*run,sx0,-4.5,4.5,(x,z)=>Math.min(n,Math.max(0,Math.ceil((sx0-x)/run)))*rise);
  f.colBox(sx0-n*run/2,-4.8,n*run,.5);f.colBox(sx0-n*run/2,4.8,n*run,.5);
  const top=n*rise;mB(f,hx+sx0-n*run,.2,10,MC(0xe0d8c4),-hx+(hx+sx0-n*run)/2,top-.1,0);addRamp(f,-hx,sx0-n*run,-5,5,()=>top);
  [-1,1].forEach(s=>{mB(f,n*run,.4,.4,MC(0xe0d8c4),sx0-n*run/2,top*.5+.6,s*4.7,0);railRun(f,sx0,s*4.7,sx0-n*run,s*4.7,.1,0xe0d8c4,1.3)});
  /* murals on the staircase hall walls */
  [-1,1].forEach(s=>{for(let k=0;k<3;k++)framed(f,-hx+5+k*3.7,top+3.2,s*(hz-.35),3.2,2.2,s>0?Math.PI:0,tMural(i*3+k+(s>0?7:0)),gold)});framed(f,-hx+.4,top+3.4,0,8,3.2,Math.PI/2,tMural(i+19),gold);
  [-1,1].forEach(s=>{for(let k=0;k<2;k++){const x=-hx+8+k*5;lamp(f,x,top*.3,s*5,0,0xffe2a8)}});
  if(o.court){
    const cx0=-9,cx1=18,cz=8;
    flr(f,cx0,cx1,-cz,cz,.02,ph(tStone(0xc8bea4),{sh:6}),2);mG(f,gC(2.6,2.8,.6,24),ph(tStone(0xd8d0bc),{sh:30}),(cx0+cx1)/2,.3,0);mG(f,gC(2.3,2.3,.5,24),new THREE.MeshPhongMaterial({color:0x4a8ab8,shininess:100,transparent:true,opacity:.85}),(cx0+cx1)/2,.52,0);mG(f,gC(.2,.3,2,10),MC(0xd8d0bc),(cx0+cx1)/2,1.5,0);f.colBox((cx0+cx1)/2,0,5.4,5.4);
    [[cx0+2,-cz+2],[cx1-2,-cz+2],[cx0+2,cz-2],[cx1-2,cz-2]].forEach(p=>{mG(f,gC(.9,.9,.6,12),MC(0x9a5236),p[0],.3,p[1]);mG(f,new THREE.SphereGeometry(1.1,10,8),MC(0x3f7a3a),p[0],1.4,p[1]);f.colBox(p[0],p[1],1.8,1.8)});
    for(let k=0;k<2;k++)[-1,1].forEach(s=>{for(let x=cx0+1.5;x<=cx1-1;x+=3){colm(f,x,s*(cz+1.6),5.4,.3,ph(tMarble(0xd8cfbc,0x8a7a5a),{sh:50}));f.box(0xe0d8c4,x+1.5,5.7,s*(cz+1.6),3,.7,.6)}});
    [cx0-1.2,cx1+1.2].forEach(x=>{for(let z=-cz;z<=cz;z+=3){colm(f,x,z,5.4,.3,ph(tMarble(0xd8cfbc,0x8a7a5a),{sh:50}));f.box(0xe0d8c4,x,5.7,z+1.5,.6,.7,3)}});
    ceilP(f,-hx,hx,-hz,hz,H,ph(tCoffer(0xd6cbb0,gold),{sh:12}),2.6);
    mP(f,cx1-cx0+5,2*cz+5,bsm(null,{c:0xdceeff,tr:true,op:.55,fog:false,side:THREE.DoubleSide}),(cx0+cx1)/2,H-.5,0,0,Math.PI/2,1);mP(f,cx1-cx0+5,2*cz+5,bsm(tLattice(0x4a4a4a,64),{tr:true,side:THREE.DoubleSide}),(cx0+cx1)/2,H-.55,0,0,Math.PI/2,4);
    shaft(f,(cx0+cx1)/2,H-.5,0,0,8,4,0xf8fbff,.1);shaft(f,(cx0+cx1)/2,H-.5,0,Math.PI/2,8,4,0xf8fbff,.1);
    [-1,1].forEach(s=>{for(let k=0;k<3;k++){const x=cx0+6+k*6;framed(f,x,3.4,s*(hz-.35),3.4,2.4,s>0?Math.PI:0,tMural(i*5+k+(s>0?3:0)),gold)}});
    f.light(0,H-1.5,0,0xfff6e4,.9,36);f.light(-22,5,0,0xffe2b0,.6,20);f.light(20,5,0,0xffe2b0,.5,20)}
  else{
    ceilP(f,-hx,hx,-hz,hz,H,ph(tCoffer(0xd6cbb0,gold),{sh:12}),2.6);
    dome(f,0,H,0,10,6,ph(tClone(tFresco(FR3,i+13),2,1),{side:THREE.DoubleSide,sh:4}),28);mG(f,gC(10.2,10.2,.5,28,true),MC(0xc9a24a),0,H+.2,0);
    const oc=new THREE.Mesh(new THREE.CircleGeometry(2.2,20),bsm(null,{c:0xfff6e0,fog:false}));oc.rotation.x=Math.PI/2;oc.position.set(0,H+5.96,0);f.g.add(oc);shaft(f,0,H+5.8,0,0,6,5,0xfff6e0,.08);
    const md=new THREE.Mesh(new THREE.CircleGeometry(5.5,36),ph(tMarble(0xc9a24a,0x6a4a22),{sh:70}));md.rotation.x=-Math.PI/2;md.position.set(0,.03,0);f.g.add(md);
    [-1,1].forEach(s=>{for(let x=-8;x<=14;x+=5.5){colm(f,x,s*10.5,H-1,.55,ph(tMarble(0xe0d8c4,0x8a7a5a),{sh:60}));}for(let x=-4;x<=12;x+=8)chand(f,x,H-3.5,0,.9,10,0xffe2a8,x===4)});
    [-1,1].forEach(s=>{for(let x=-6;x<=12;x+=6){framed(f,x+1.5,5,s*(hz-.35),2.6,3,s>0?Math.PI:0,tMural(i*5+(x|0),0),gold)}});
    f.light(0,H-2,0,0xffe8c0,.9,34);f.light(14,4,0,0xffe2b0,.5,20);f.light(-8,6,0,0xffe2b0,.5,20)}
  dust(f,-hx+2,hx-2,.4,H*.8,-hz+2,hz-2,200);
  f.spawn0=[hx-3,0];plaque(f,hx-.4,-3.4,-Math.PI/2,i);crowd(f,7,[-hx+4,hx-3,-hz+2,hz-2],sit,0);return [hx-3,0,Math.PI/2]};

/* ---------- Laurentian: Michelangelo's staircase vestibule + reading room ---------- */
BUILD.vest=(f,o,i)=>{
  const gold=0xc9a24a,stone=ph(tStone(0x8d9296),{sh:12}),plast=ph(tPlaster(0xe8e2d6),{sh:6}),sit=[],fy=3.4;
  flr(f,10,29,-9,9,0,FLOORM('check',0xe0d8c8,0xb0603a),2.4);wl(f,plast,10,-9,29,-9,14,{th:.6,t:3});wl(f,plast,10,9,29,9,14,{th:.6,t:3});wl(f,plast,29,-9,29,9,14,{th:.6,t:3});wl(f,plast,10,-9,10,-2.7,14,{th:.6,t:3});wl(f,plast,10,2.7,10,9,14,{th:.6,t:3});mB(f,.6,10.6,5.4,plast,10,8.7,0);
  /* pilasters + blind windows */
  [-1,1].forEach(s=>{for(let x=12.2;x<=27;x+=2.45){mB(f,.55,13,.4,stone,x,6.5,s*8.6);mB(f,1.4,.9,.5,stone,x+1.2,3.2,s*8.6);if(x<26){framed(f,x+1.2,4.6,s*8.68,1.2,2.4,s>0?Math.PI:0,tSky(0x20242a,0x3a3e44),0x8d9296);framed(f,x+1.2,9.5,s*8.68,1.2,2.2,s>0?Math.PI:0,tSky(0x20242a,0x3a3e44),0x8d9296)}}});
  mB(f,.6,13,.4,stone,28.6,6.5,0);[-1,1].forEach(s=>{for(let z=-7;z<=7;z+=2.3)mB(f,.4,13,.55,stone,28.6,6.5,z)});
  ceilP(f,10,29,-9,9,14,ph(tCoffer(0xece6d8,0x8d9296),{sh:6}),2.2);[0,1].forEach(k=>{const x=15+k*8;mP(f,2.8,5,bsm(null,{c:0xf4f8ff,fog:false}),x,13.9,0,0,Math.PI/2,1);shaft(f,x,13.6,0,0,2.4,3,0xf4f8ff,.1)});
  /* high windows */
  [-1,1].forEach(s=>{for(let x=14;x<=26;x+=6)winA(f,x,12.4,s*8.3,1.4,2.8,s>0?Math.PI:0,0xdcecff,0x8d9296)});
  /* the staircase: convex steps that pour out of the doorway */
  const n=16,rise=.2125,run=.68,sx=23;
  for(let k=0;k<n;k++){const w=10-k*.3,x=sx-k*run-run/2,h=(k+1)*rise;mB(f,run,h,w,ph(tStone(0xa4a8ac),{sh:20}),x,h/2,0,0,1.6);f.box(0x6a6e72,x+run/2-.02,h-.02,0,.04,.04,w)}
  addRamp(f,10,sx+.001,-5,5,(x,z)=>{const k=Math.min(n,Math.max(0,Math.ceil((sx-x)/run)));if(k<=0)return 0;const w=10-(k-1)*.3;return Math.abs(z)<Math.max(w/2,2.7)?k*rise:0});
  const top=n*rise;f.colBox(sx-n*run/2,-5.2,n*run,.5);f.colBox(sx-n*run/2,5.2,n*run,.5);
  /* reading room beyond */
  flr(f,-29,10,-5.8,5.8,fy,FLOORM('check',0xd8c8b0,0xb0603a),2.2);addRamp(f,-29.6,10,-5.8,5.8,()=>fy);wl(f,plast,-29,-5.8,10,-5.8,6.6,{th:.6,t:3,y:fy});wl(f,plast,-29,5.8,10,5.8,6.6,{th:.6,t:3,y:fy});wl(f,plast,-29,-5.8,-29,5.8,6.6,{th:.6,t:3,y:fy});
  ceilP(f,-29,10,-5.8,5.8,fy+6.4,ph(tCoffer(0x8a5a30,gold),{sh:14}),2.4);
  mB(f,.6,3.5,.5,stone,10.3,fy+1.75,-3);mB(f,.6,3.5,.5,stone,10.3,fy+1.75,3);mB(f,.6,1,6.6,stone,10.3,fy+3.9,0);
  for(let x=-26;x<8;x+=2.8)[-1,1].forEach(s=>{winA(f,x,fy+4.2,s*5.4,1.3,2.8,s>0?Math.PI:0,0xdcecff,0x8d9296);if(x%2<.5)shaft(f,x,fy+4.2,s*5.3,s>0?Math.PI:0,1.1,3,0xfff4d8,.07)});
  for(let k=0;k<13;k++){const x=-26+k*2.45;[-1,1].forEach(s=>{const m=ph(tWood(0x5a3a22),{sh:30});mB(f,2.1,.12,1.1,m,x,fy+.9,s*2.2,0,1);mB(f,2.1,.8,.08,m,x,fy+.45,s*2.7,0);mB(f,.1,.9,1.1,m,x-1.0,fy+.45,s*2.2);mB(f,.1,.9,1.1,m,x+1.0,fy+.45,s*2.2);f.colBox(x,s*2.2,2.1,1.1);lamp(f,x,fy+.95,s*2.2,0,0x1f7a45);if(k%3===0)sit.push([x,s*2.2+(s>0?.95:-.95),s>0?Math.PI:0])})}
  f.box(0x4a2e1a,-28.4,fy+1.5,0,.5,3,5);framed(f,-28.5,fy+3.2,0,4.4,1.8,Math.PI/2,tFresco(FR3,88),gold);
  f.light(18,6,0,0xfff0d4,.9,26);f.light(3,fy+4.6,0,0xffe2b0,.7,22);f.light(-16,fy+4.6,0,0xffe2b0,.7,22);
  dust(f,12,28,.5,12,-8,8,160);dust(f,-27,9,fy+.5,fy+5.5,-5,5,120);
  f.spawn0=[26,0];plaque(f,28.4,-3.6,-Math.PI/2,i);crowd(f,3,[12,22,-6,6],[],0);
  [[-8,0],[-16,0.5],[-23,-0.5]].forEach(p=>addNPC(f,p[0],p[1],{y:fy,yaw:2}));
  sit.forEach((s,k)=>{if(k%3===1)addNPC(f,s[0],s[1],{seat:true,yaw:s[2],y:fy})});return [26,0,Math.PI/2]};

/* ---------- Library of Celsus ---------- */
BUILD.celsus=(f,o,i)=>{
  const mar=ph(tMarble(0xeae2d0,0xa09070),{sh:50}),mar2=ph(tStone(0xdcd2bc),{sh:12}),sit=[];
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(400,300),ph(tStone(0xa8966a),{sh:2}));gr.rotation.x=-Math.PI/2;gr.position.y=-.02;f.g.add(gr);if(gr.material.map&&gr.material.map.repeat)gr.material.map.repeat.set(60,45);
  flr(f,-29.4,29.4,-21.4,21.4,0,ph(tMarble(0xd8cfba,0x8a7a5a),{sh:50}),3);
  [[-90,-110,40,18],[-30,-130,55,24],[50,-120,50,20],[110,-100,45,16],[-100,-60,38,12]].forEach(h=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),new THREE.MeshPhongMaterial({color:0x7a8a56,shininess:2}));m.scale.set(h[2],h[3],h[2]*.8);m.position.set(h[0],0,h[1]);f.g.add(m)});
  /* podium steps */
  for(let k=0;k<3;k++)mB(f,22-k*.6,.18*(3-k),2.4-k*.2+.3,mar,0,.09*(3-k),-5.9+(2-k)*.1,0,2);
  /* lower storey */
  const zf=-8.2,zb=-11;
  const seg=(x0,x1)=>{mB(f,x1-x0,5.2,2.6,mar2,(x0+x1)/2,2.6,-9.8,0,2.4);f.colBox((x0+x1)/2,-9.8,x1-x0,2.6)};seg(-9.2,-5.9);seg(-4.1,-1.0);seg(1.0,4.1);seg(5.9,9.2);
  [[-5,'d'],[0,'d'],[5,'d']].forEach(d=>{mB(f,d[0]===0?2:1.8,3.4,.4,MC(0x14100c),d[0],1.7,-8.4);mB(f,d[0]===0?2.6:2.4,.5,.6,mar,d[0],3.55,-8.35)});
  for(let k=0;k<8;k++){const x=-7.7+k*2.2;if(Math.abs(x)<1.2||Math.abs(Math.abs(x)-5)<1.1)continue;colm(f,x,-7.6,4.6,.36,mar,{trim:0xeae2d0})}
  mB(f,19,1,2.2,mar,0,5.7,-8.8);mB(f,19.4,.25,2.5,mar,0,6.35,-8.8);
  [-2.6,2.6,-7.4,7.4].forEach(x=>{mB(f,1.1,2.1,.35,MC(0x2a2218),x,2.1,-8.4);mG(f,new THREE.SphereGeometry(.2,10,8),MC(0xf0eadc),x,2.6,-8.3);f.box(0xf0eadc,x,1.7,-8.3,.5,1.3,.3)});
  /* upper storey */
  for(let k=0;k<6;k++){const x=-6.25+k*2.5;colm(f,x,-8.2,3.9,.33,mar,{y:6.4,trim:0xeae2d0,col:false})}
  mB(f,17,.9,2,mar,0,10.7,-8.8);mB(f,17.4,.3,2.4,mar,0,11.3,-8.8);
  const tri=new THREE.Mesh(new THREE.ConeGeometry(2.6,1.5,3),mar);tri.rotation.y=Math.PI/6;tri.scale.set(1,1,.35);tri.position.set(0,12.1,-8.2);f.g.add(tri);[-4.4,4.4].forEach(x=>{const t2=new THREE.Mesh(new THREE.ConeGeometry(1.5,.9,3),mar);t2.rotation.y=Math.PI/6;t2.scale.set(1,1,.35);t2.position.set(x,11.8,-8.2);f.g.add(t2)});
  mB(f,17,3.6,.7,mar2,0,8.2,-9.4);[-6.2,-2.1,2.1,6.2].forEach(x=>{mB(f,1.2,2.4,.3,MC(0x2a2218),x,8.1,-8.98);mG(f,new THREE.SphereGeometry(.2,10,8),MC(0xf0eadc),x,8.9,-8.86)});
  /* ruined hall behind the facade */
  [-1,1].forEach(s=>{for(let z=-13;z>-21;z-=2.6){const h=3+((Math.sin(z*7+s)+1)*2.2);mB(f,1.2,h,2.5,mar2,s*8.7,h/2,z+1);mB(f,.5,1.8,1.6,MC(0x241c14),s*8.05,1.6,z+1)}f.colBox(s*8.7,-17,1.2,9)});
  mB(f,17.6,7,1.2,mar2,0,3.5,-21.1);f.colBox(0,-21.1,17.6,1.2);mB(f,5,3.2,.4,MC(0x241c14),0,2.2,-20.4);[-4,4].forEach(x=>{mB(f,2,2.4,.4,MC(0x241c14),x*1.3,2,-20.4)});
  [[-6,-14],[5,-17],[-2,-12.5],[7,-13],[-7.5,-19]].forEach(p=>{const h=.5+((Math.abs(p[0]*p[1])%1.4));mG(f,gC(.4,.42,h,10),mar,p[0],h/2,p[1]);f.colBox(p[0],p[1],.9,.9)});
  /* street, fragments, olives */
  for(let k=0;k<10;k++){const x=-22+k*4.6,z=-3+((k*37)%5)*2.2;mB(f,.8,.5,.6,mar2,x,.25,z,k);}
  [[-18,-4],[17,-2],[-24,4],[22,6],[-12,-18],[13,-16]].forEach(p=>{mG(f,gC(.2,.3,2,6),MC(0x5a4030),p[0],1,p[1]);const c=new THREE.Mesh(new THREE.SphereGeometry(1.6,8,6),MC(0x6a7a4a));c.position.set(p[0],3,p[1]);c.scale.y=.75;f.g.add(c);f.colBox(p[0],p[1],.7,.7)});
  [[-26,-12],[26,-12],[-26,10],[26,12]].forEach(p=>{colm(f,p[0],p[1],5,.42,mar,{col:true})});
  for(let x=-26;x<=26;x+=4.2){const h=1.2+Math.abs(Math.sin(x*2))*2.2;mB(f,.9,h,.9,mar2,x,h/2,-20.3+(x%2?0:.3));}
  f.light(0,14,2,0xfff0d0,.35,40);f.spawn0=[0,14];plaque(f,-4,12.6,0,i);
  crowd(f,7,[-20,20,-4,18],[],0);
  [[-3,-14],[3,-15.5]].forEach(p=>addNPC(f,p[0],p[1],{yaw:3}));dust(f,-20,20,.5,6,-8,16,90);
  return [0,16,0]};

/* ---------- modern atria ---------- */
function glassWall(f,x,y,z,w,h,ry,sky,lat=0x1a1a1a){mP(f,w,h,bsm(tSky(sky[0],sky[1]),{fog:false}),x,y,z,ry,0,1);const [ox,oz]=rot(ry,0,.05);mP(f,w,h,bsm(tLattice(lat,64),{tr:true,side:THREE.DoubleSide}),x+ox,y,z+oz,ry,0,4)}
function terraces(f,o){const {n,rise,run,z0,hw,top,riser,shelves,pal}=o,tm=ph(top,{sh:o.sh||14}),rm=riser?ph(riser,{sh:6}):tm;
  for(let k=0;k<n;k++){const z=z0-k*run,h=(k+1)*rise;mB(f,hw*2,h,run,rm,0,h/2,z-run/2,0,2.4);mP(f,hw*2,run,tm,0,h+.002,z-run/2,0,-Math.PI/2,2.4);
    if(shelves)shelf(f,0,z+.15,hw*2-.4,rise*.9,0,{pal,wood:0xe8e8e4,y:k*rise+.05,d:.2,seed:k%4,col:false,trim:false,prox:k%3===0});
    addRamp(f,-hw,hw,z-run,z,()=>h)}}
BUILD.modern=(f,o,i)=>{
  const sh=o.shape,sit=[];let spawn=[0,17,0];
  const setLights=(y,c=0xfff6e8,k=.8)=>lightsAt(f,[[-14,y,8],[14,y,8],[-14,y,-10],[14,y,-10]],c,k,34);
  if(sh==='tower'){
    const brick=ph(tStone(0x9a5a3e),{sh:6}),conc=ph(tConcrete(0xb4b4b0),{sh:10});
    flr(f,-29,29,-21,21,0,FLOORM('stone',0xcfc8bc),2.6);rect(f,brick,-29,29,-21,21,15,{th:.7,t:3});ceilP(f,-29,29,-21,21,15,ph(tConcrete(0xc8c8c4),{sh:6}),3);
    mP(f,30,12,bsm(null,{c:0xeaf4ff,fog:false}),-8,14.95,6,0,Math.PI/2,1);mP(f,30,12,bsm(tLattice(0x2a2a2a,64),{tr:true,side:THREE.DoubleSide}),-8,14.9,6,0,Math.PI/2,4);shaft(f,-8,14.8,6,0,10,5,0xf4f8ff,.1);
    /* King's Library tower */
    const tx=6,tz=-6,tr=4;mG(f,gC(tr,tr,15,28,true),new THREE.MeshPhongMaterial({color:0xaad8e8,transparent:true,opacity:.22,side:THREE.DoubleSide,shininess:120}),tx,7.5,tz);
    const core=new THREE.MeshPhongMaterial({map:tClone(tSpines(LEATH,9),5,3),emissive:0x3a2208,shininess:6,side:THREE.DoubleSide});mG(f,gC(3.2,3.2,13.5,24,true),core,tx,7.2,tz);
    for(let y=0;y<=14;y+=1.9){mG(f,gC(tr,tr,.14,28),MC(0x6a6258),tx,y+.05,tz)}mG(f,gC(tr,tr,.3,28),MC(0x3a3028),tx,15,tz);f.light(tx,6,tz,0xffd8a0,.9,24);f.light(tx,12,tz,0xffd8a0,.6,20);f.colBox(tx,tz,tr*2,tr*2);
    /* concrete columns, mezzanines, desks */
    [[-20,-12],[-20,2],[-8,12],[20,10],[20,-14],[-20,14]].forEach(p=>{mB(f,1.1,15,1.1,conc,p[0],7.5,p[1],0,2);f.colBox(p[0],p[1],1.1,1.1)});
    mB(f,18,.4,5,conc,-16,6.6,-18);railRun(f,-25,-15.6,-7,-15.6,6.6,0x4a4a48);for(let x=-24;x<-8;x+=2)shelf(f,x,-20.5,1.8,2.6,0,{pal:LEATH,wood:0x3a2a1c,y:6.8,seed:x|0,col:false,prox:false});for(let x=-24;x<-8;x+=2)shelf(f,x,-20.5,1.8,3.2,0,{pal:LEATH,wood:0x3a2a1c,y:0,seed:(x|0)+2,col:true,prox:(x%4===0)});
    for(let r=0;r<3;r++)for(let x=-25;x<-4;x+=5.2)desk(f,x,-6+r*5.5,4.2,1.2,0,{wood:0x5a3a22,shade:0x2a5a8a,sitList:sit,lamps:2,cn:3});
    for(let z=-18;z<18;z+=5)[1].forEach(s=>{f.box(0x3a3a3a,26,.5,z,1.6,1,1.6);mP(f,1.2,.7,bsm(null,{c:0xc23a2a}),26,1.2,z,-Math.PI/2,0,1)});
    framed(f,-28.6,5,-8,5,3.4,Math.PI/2,tFresco(FR3,i),0x3a3a3a);setLights(11,0xfff2dc,.8);f.spawn0=[0,17];spawn=[0,17,0];plaque(f,3.6,19.4,Math.PI,i);dust(f,-25,25,.5,13,-18,18,220)}
  else if(sh==='seattle'){
    const col=0x2a2a2e;flr(f,-29,29,-21,21,0,FLOORM('concrete',0x6a6a70),2.6);ceilP(f,-29,29,-21,21,16,bsm(null,{c:0xe4f0fa,fog:false}),2);mP(f,58,42,bsm(tLattice(col,96),{tr:true,side:THREE.DoubleSide}),0,15.95,0,0,Math.PI/2,6);
    [[0,-21.3,0],[0,21.3,Math.PI],[-29.3,0,Math.PI/2],[29.3,0,-Math.PI/2]].forEach(w=>glassWall(f,w[0],8,w[1],Math.abs(w[2])===Math.PI/2?42:58,16,w[2],[0x78b6f0,0xe4f0ff],col));
    wl(f,MC(0x2a2a2e),-29.6,-21.6,29.6,-21.6,.3,{th:.3});f.colBox(0,-21.6,60,.5);
    flr(f,-12,12,2,15,.015,FLOORM('carpet',0xc0262a),3);[[-8,6],[-3,9],[5,5],[9,10],[0,4]].forEach(p=>{f.box(0xf0c020,p[0],.3,p[1],1.8,.6,1.2,p[0]);f.colBox(p[0],p[1],1.8,1.2)});
    terraces(f,{n:9,rise:.42,run:2.6,z0:0,hw:26,top:tConcrete(0x8a8a90),riser:tCarpet(0x2a2a2e),shelves:true,pal:BRIGHT,sh:6});
    for(let k=0;k<9;k++)[-12,0,12].forEach(x=>{const h=(k+1)*.42;if(k%2===0)desk(f,x+(k%4?3:-3),-k*2.6-1.3,3,1,0,{wood:0xd8d0c0,shade:0xf0c020,sitList:sit,lamps:1,cn:2,chairs:true})});
    const sp=bsm(null,{c:0xf0c020});for(let k=0;k<12;k++)f.box(0xf0c020,-27+k*.3,.3+k*.5,-18.5,.3,.5,1.2);
    f.box(0xc0262a,-24,12,17,3,1,3);setLights(12,0xf8f4ec,.75);spawn=[0,17,0];f.spawn0=[0,17];plaque(f,3.6,19.2,Math.PI,i);dust(f,-25,25,.5,14,-18,18,160)}
  else if(sh==='disc'){
    flr(f,-29,29,-21,21,0,FLOORM('stone',0xa89878),2.6);const g=ph(tGlyph(0x8a7a62,0x2a2218),{sh:8});rect(f,g,-29,29,-21,21,13,{th:.7,t:3});
    const dsc=new THREE.Mesh(new THREE.CircleGeometry(46,56),ph(tCoffer(0xe8e0d0,0xb8a888),{side:THREE.DoubleSide,sh:6}));dsc.rotation.x=Math.PI/2+.1;dsc.position.set(0,14,0);f.g.add(dsc);
    for(let k=0;k<6;k++){const x=-24+k*9.6;mP(f,2.6,40,bsm(null,{c:0xf4f8ff,fog:false}),x,13.5,0,0,Math.PI/2+.1,1);shaft(f,x,13.4,-6,0,2.4,6,0xfff4d8,.12);shaft(f,x,13.4,8,0,2.4,6,0xfff4d8,.12)}
    for(let a=0;a<5;a++)for(let b=0;b<3;b++){const x=-20+a*10,z=-12+b*12;if(b===2&&Math.abs(x)<4)continue;mG(f,gC(.33,.4,13.4,12),ph(tConcrete(0xcfc8bc),{sh:8}),x,6.7,z);f.colBox(x,z,.8,.8)}
    terraces(f,{n:8,rise:.4,run:3,z0:2,hw:27,top:tWood(0xb8905a),riser:tStone(0xa89878),shelves:false,sh:30});
    for(let k=0;k<8;k++){const z=2-k*3-1.5;[-18,-6,6,18].forEach(x=>desk(f,x,z,4.2,1.1,0,{wood:0x6a4a2a,shade:0xffe0a0,sitList:sit,lamps:2,cn:3}));if(k%2===0)for(let x=-27;x<27;x+=3)shelf(f,x+1.5,-21.4+.22,3,3.4+k*.3,0,{pal:LEATH,wood:0x3a2a1c,y:0,seed:k+(x|0),col:false,prox:false})}
    for(let k=-1;k<=1;k+=2)mP(f,6,3.4,bsm(tGlyph(0x6a5a46,0xe8d8b0)),k*14,2,21.3,Math.PI,0,2);
    setLights(10,0xfff2d8,.9);spawn=[0,17,0];f.spawn0=[0,17];plaque(f,3.6,19.2,Math.PI,i);dust(f,-25,25,.5,12,-18,18,260)}
  else if(sh==='diamond'){
    flr(f,-29,29,-21,21,0,FLOORM('wood',0xb8905a),2.6);rect(f,ph(tPlaster(0xe8e4dc),{sh:6}),-29,29,-21,21,16,{th:.7,t:3});
    ceilP(f,-29,29,-21,21,16,bsm(null,{c:0xe8f2fc,fog:false}),2);mP(f,58,42,bsm(tLattice(0x2a2a2a,96),{tr:true,side:THREE.DoubleSide}),0,15.95,0,0,Math.PI/2,6);
    const bk=new THREE.Mesh(new THREE.PlaneGeometry(40,18),new THREE.MeshPhongMaterial({color:0x08080a,shininess:140,specular:0x667788,side:THREE.DoubleSide}));bk.position.set(22,8,0);bk.rotation.y=-Math.PI/2+.0;bk.rotation.z=0;f.g.add(bk);
    const sl=new THREE.Mesh(new THREE.BoxGeometry(2,16,40),new THREE.MeshPhongMaterial({color:0x0a0a0c,shininess:130,specular:0x8899aa}));sl.position.set(27,8,0);sl.rotation.z=.32;f.g.add(sl);f.colBox(27,0,4,40);
    glassWall(f,-28.9,8,0,42,16,Math.PI/2,[0x78b6f0,0xd8ecff],0x2a2a2e);const w=mP(f,60,30,bsm(tWater(0x3a6a98,0x8ab8d8),{fog:false}),-60,.2,0,Math.PI/2,-Math.PI/2,12);
    for(let k=0;k<2;k++){const z=-8+k*16;mB(f,48,.3,2.4,MC(0xe8e8e8),-2,5,z);railRun(f,-26,z-1.2,22,z-1.2,5,0xcfcfcf,2);railRun(f,-26,z+1.2,22,z+1.2,5,0xcfcfcf,2)}
    mB(f,2.4,.3,30,MC(0xe8e8e8),-8,9,0);
    for(let r=0;r<3;r++)for(let x=-24;x<14;x+=5.4)desk(f,x,-12+r*8+((x|0)%2),4.2,1.2,0,{wood:0xcfa870,shade:0xffe0a0,sitList:sit,lamps:2,cn:3});
    for(let z=-18;z<18;z+=3)shelf(f,20.5,z,3,3.4,-Math.PI/2,{pal:NAVY,wood:0x1a1a1c,y:0,seed:z|0,col:true,prox:z%2===0,d:.4});
    setLights(12,0xf4f8ff,.85);spawn=[0,17,0];f.spawn0=[0,17];plaque(f,3.6,19.2,Math.PI,i);dust(f,-25,25,.5,14,-18,18,200)}
  else if(sh==='cube'){
    flr(f,-29,29,-21,21,0,FLOORM('stone',0xeeeeea),2.6);const wm=ph(tPlaster(0xf6f6f4),{sh:6});rect(f,wm,-29,29,-21,21,17,{th:.7,t:3});ceilP(f,-29,29,-21,21,17,ph(tPlaster(0xfafaf8),{sh:2}),3);
    mP(f,24,18,bsm(null,{c:0xf4f8ff,fog:false}),0,16.95,-4,0,Math.PI/2,1);mP(f,24,18,bsm(tLattice(0xd0d0d0,32),{tr:true,side:THREE.DoubleSide}),0,16.9,-4,0,Math.PI/2,2);shaft(f,0,16.8,-4,0,12,7,0xf8fbff,.1);shaft(f,0,16.8,-4,Math.PI/2,12,7,0xf8fbff,.1);
    mB(f,10,.2,10,MC(0xf4f4f2),0,5,-4);[[-5,-9],[5,-9],[-5,1],[5,1]].forEach(p=>{mB(f,.25,5,.25,MC(0xf4f4f2),p[0],2.5,p[1])});for(let k=0;k<4;k++){const a=k*Math.PI/2;mB(f,k%2?.06:10,5,k%2?10:.06,new THREE.MeshPhongMaterial({color:0xcfe4ee,transparent:true,opacity:.25,shininess:100}),Math.sin(a)*5,2.5,-4-Math.cos(a)*5)}f.colBox(0,-4,10.4,10.4);f.light(0,3.4,-4,0xffffff,.6,14);
    for(let t=1;t<=3;t++){const y=t*4.2;[-1,1].forEach(s=>{mB(f,58,.25,2.6,MC(0xf6f6f4),0,y-.12,s*19.7);railRun(f,-28.6,s*18.4,28.6,s*18.4,y,0xfafaf8,2)});mB(f,2.6,.25,36,MC(0xf6f6f4),-27.6,y-.12,0);railRun(f,-26.3,-18.4,-26.3,18.4,y,0xfafaf8,2)}
    for(let t=0;t<3;t++)for(let x=-26;x<26;x+=3.6)[-1,1].forEach(s=>shelf(f,x+1.8,s*(20.9),3.4,3.8,s>0?Math.PI:0,{pal:MONO,wood:0xf0f0ee,y:t*4.2,seed:t+(x|0),col:t===0,prox:false}));
    for(let r=0;r<2;r++)for(let x=-24;x<22;x+=5.6)desk(f,x,[9,-16][r],4.4,1.2,0,{wood:0xe8e8e4,shade:0xffffff,sitList:sit,lamps:2,cn:3});
    for(let k=0;k<4;k++){const x=-20+k*13;framed(f,x,6,-20.7,5,3,0,tFresco(MONO,i+k),0xf0f0ee)}
    setLights(13,0xffffff,.9);spawn=[0,17,0];f.spawn0=[0,17];plaque(f,3.6,19.6,Math.PI,i);dust(f,-25,25,.5,15,-18,18,200)}
  else if(sh==='mountain'){
    flr(f,-29,29,-21,21,0,FLOORM('stone',0xf0f0ee),2.6);const wm=ph(tPlaster(0xf8f8f6),{sh:6});rect(f,wm,-29,29,-21,21,18,{th:.7,t:3});
    const dm=new THREE.Mesh(gC(30,30,30,36,true,0,Math.PI),bsm(tLattice(0xd8d8d8,48),{tr:true,side:THREE.DoubleSide}));dm.rotation.z=Math.PI/2;dm.scale.x=.55;dm.position.set(0,18,0);f.g.add(dm);ceilP(f,-29,29,-21,21,18,bsm(null,{c:0xf4f8ff,fog:false}),2);shaft(f,0,17,-6,0,18,8,0xf8fbff,.09);
    const cz=-20,Rm=19,st=2.2,rs=.8,sm=ph(tSpines(BRIGHT.slice(0,5).concat(MONO),4),{sh:8});
    for(let k=0;k<8;k++){const r=Rm-k*st,h=rs;const o=new THREE.Mesh(gC(r,r,rs,40,true,-Math.PI/2,Math.PI),sm);o.position.set(0,k*rs+rs/2,cz);f.g.add(o);const top=new THREE.Mesh(new THREE.RingGeometry(r-st,r,40,1,-Math.PI/2,Math.PI),ph(tPlaster(0xf6f6f4),{sh:20,side:THREE.DoubleSide}));top.rotation.x=-Math.PI/2;top.position.set(0,(k+1)*rs+.003,cz);f.g.add(top)}
    f.gy=null;f.ramps=null;addRamp(f,-30,30,-22,-1,(x,z)=>{const r=Math.hypot(x,z-cz);if(r>Rm||z<cz)return 0;return Math.min(8,Math.floor((Rm-r)/st)+1)*rs});
    const eye=new THREE.Mesh(new THREE.SphereGeometry(3.6,28,18),new THREE.MeshPhongMaterial({color:0xffffff,emissive:0x555560,shininess:60}));eye.position.set(0,3.6,-1);f.g.add(eye);f.colBox(0,-1,6.4,6.4);f.light(0,5,-1,0xf4f8ff,.6,16);
    for(let k=0;k<5;k++)desk(f,-18+k*9,9+((k%2)*2),3.6,1.1,0,{wood:0xf0f0ee,shade:0xffffff,sitList:sit,lamps:2,cn:3});
    setLights(14,0xffffff,.9);spawn=[0,17,0];f.spawn0=[0,17];plaque(f,3.6,19.4,Math.PI,i);dust(f,-25,25,.5,15,-18,18,200)}
  else if(sh==='ribbon'){
    flr(f,-29,29,-21,21,0,FLOORM('stone',0xf2f2ee),2.6);rect(f,ph(tPlaster(0xf4f6f4),{sh:6}),-29,29,-21,21,14,{th:.7,t:3});ceilP(f,-29,29,-21,21,14,ph(tPlaster(0xf8f8f6),{sh:4}),3);
    for(let k=0;k<7;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(8+k*1.6,.25,8,36,Math.PI),ph(null,{c:0xfafaf8,sh:40}));r.rotation.y=Math.PI/2;r.rotation.x=0;r.scale.y=.9;r.position.set(-24+k*8,0,0);r.rotation.z=0;f.g.add(r)}
    mP(f,28,16,bsm(tLattice(0xffffff,64),{tr:true,side:THREE.DoubleSide}),0,13.9,-2,0,Math.PI/2,2);for(let k=0;k<3;k++)shaft(f,-16+k*16,13.8,-2,0,6,5,0xf4f8ff,.1);
    const mg=new THREE.Mesh(new THREE.TorusGeometry(4.5,.35,10,40),MC(0xfafaf8));mg.position.set(0,6,-20.8);f.g.add(mg);mP(f,8.4,8.4,bsm(viewTex('garden',i),{fog:false}),0,6,-20.9,0,0,1);
    terraces(f,{n:7,rise:.45,run:2.8,z0:6,hw:26,top:tWood(0xcfa070),riser:tPlaster(0xf6f6f2),shelves:false,sh:30});
    for(let k=0;k<7;k++){const z=6-k*2.8-1.4;const x0=Math.sin(k*1.1)*8;[-1,1].forEach(s=>desk(f,x0+s*10,z,4,1.1,0,{wood:0xe8d8c0,shade:0xffffff,sitList:sit,lamps:2,cn:3}));if(k%2===1)for(let x=-26;x<26;x+=3.4)shelf(f,x+1.7,-21+.22,3.2,3.8+k*.2,0,{pal:MONO,wood:0xf0f0ee,y:0,seed:k+(x|0),col:false,prox:false})}
    setLights(11,0xfff8f0,.85);spawn=[0,17,0];f.spawn0=[0,17];plaque(f,3.6,19.4,Math.PI,i);dust(f,-25,25,.5,12,-18,18,180)}
  else if(sh==='qatar'){
    flr(f,-29,29,-21,21,0,FLOORM('stone',0xe8e0d0),2.6);rect(f,ph(tPlaster(0xf2eee6),{sh:6}),-29,29,-21,21,16,{th:.7,t:3});ceilP(f,-29,29,-21,21,16,bsm(null,{c:0xf8f2e4,fog:false}),2);mP(f,58,42,bsm(tLattice(0xf4f0e8,64),{tr:true,side:THREE.DoubleSide}),0,15.95,0,0,Math.PI/2,6);
    for(let k=0;k<5;k++)shaft(f,-20+k*10,15.8,-4,0,5,6,0xfff4dc,.1);
    [[-29.3,0,Math.PI/2],[29.3,0,-Math.PI/2]].forEach(w=>glassWall(f,w[0],7,w[1],42,14,w[2],[0xf0c890,0xfff4e0],0x4a3a2a));
    terraces(f,{n:10,rise:.7,run:2.2,z0:4,hw:27,top:tCarpet(0xe8e0d0),riser:null,shelves:true,pal:BRIGHT.slice(0,4).concat(VELL),sh:8});
    for(let k=0;k<10;k++){if(k%2===0)[-14,0,14].forEach(x=>desk(f,x,4-k*2.2-1.1,3.6,1,0,{wood:0xf0e8d8,shade:0xffe0a0,sitList:sit,lamps:1,cn:2}))}
    for(let k=0;k<3;k++){const x=-18+k*18;mB(f,.5,10,.5,MC(0xf4f4f2),x,8,12);}
    setLights(12,0xfff8ec,.85);spawn=[0,17,0];f.spawn0=[0,17];plaque(f,3.6,19.4,Math.PI,i);dust(f,-25,25,.5,14,-18,18,180)}
  else if(sh==='vault'){
    flr(f,-29,29,-21,21,0,FLOORM('marble',0xd8d0c0,0x8a7a5a),2.6);ceilP(f,-29,29,-21,21,10,ph(tCoffer(0x2a2622,0x6a5a42),{sh:8}),2.4);
    const am=bsm(wtex('amb',256,256,(g,w,h)=>{const q=rng(5);for(let a=0;a<4;a++)for(let b=0;b<4;b++){const gr=g.createRadialGradient(a*64+32,b*64+32,4,a*64+32,b*64+32,60);gr.addColorStop(0,'#ffe6b0');gr.addColorStop(1,'#d89a50');g.fillStyle=gr;g.fillRect(a*64,b*64,64,64);g.strokeStyle='rgba(120,70,20,.5)';g.lineWidth=1;for(let j=0;j<6;j++){g.beginPath();g.moveTo(a*64+q()*64,b*64+q()*64);g.lineTo(a*64+q()*64,b*64+q()*64);g.stroke()}}g.strokeStyle='#2a2622';g.lineWidth=5;g.strokeRect(0,0,w,h);g.beginPath();g.moveTo(128,0);g.lineTo(128,h);g.moveTo(0,128);g.lineTo(w,128);g.stroke()}));
    [[0,-21.2,0,58],[0,21.2,Math.PI,58],[-29.2,0,Math.PI/2,42],[29.2,0,-Math.PI/2,42]].forEach(w=>mP(f,w[3],10,am,w[0],5,w[1],w[2],0,0,4));
    rect(f,MC(0x2a2622),-29,29,-21,21,10,{th:.6,t:3});
    const tr=new THREE.MeshPhongMaterial({color:0xcfe4ee,transparent:true,opacity:.2,shininess:120});mB(f,10,10,10,tr,0,5,-4);const bk=new THREE.MeshPhongMaterial({map:tClone(tSpines(LEATH,12),6,4),emissive:0x2a1a08,shininess:6});mB(f,8.6,9.4,8.6,bk,0,4.9,-4,0,1);f.colBox(0,-4,10.4,10.4);for(let y=0;y<=10;y+=1.7)f.box(0x6a5a42,0,y,-4,10.4,.1,10.4);f.light(0,4,-4,0xffd8a0,.9,20);f.light(0,8,-4,0xffd8a0,.6,16);
    mB(f,46,.3,3,MC(0x2a2622),0,4.5,17);railRun(f,-23,15.5,23,15.5,4.5,0x6a5a42,2);
    for(let r=0;r<2;r++)for(let x=-24;x<24;x+=5.6){if(Math.abs(x)<8&&r===0)continue;desk(f,x,[10,-14][r],4.4,1.2,0,{wood:0x4a3a2a,shade:0xc9a24a,sitList:sit,lamps:2,cn:3})}
    mP(f,6,4,bsm(tFresco(FR2,i),{}),-16,3,-20.9,0,0,1);setLights(8,0xffe2b8,.8);spawn=[0,17,0];f.spawn0=[0,17];plaque(f,3.6,19.6,Math.PI,i);dust(f,-25,25,.5,9,-18,18,200)}
  crowd(f,6,[-26,26,-18,18],sit,6);return spawn};
