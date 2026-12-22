/* ================= PART 3B: CLASSICAL BUILDERS (long halls, rotundas, grand reading rooms) =================
   Produced by Jack Orville Rose Jr. */
const BUILD={};
function tClone(t,rx,ry){if(!t||!t.clone)return t;const c=t.clone();c.wrapS=c.wrapT=THREE.RepeatWrapping;if(c.repeat)c.repeat.set(rx,ry);c.needsUpdate=true;return c}
function wallMat(o){return o.wallT==='wood'?ph(tWood(o.wall),{sh:30}):(o.wallT==='stone'||o.gothic)?ph(tStone(o.wall),{sh:6}):ph(tPlaster(o.wall),{sh:6})}
function ceilFresco(f,x0,x1,z0,z1,y,pal,seed,rx,ry){const m=ph(tClone(tFresco(pal,seed),rx,ry),{sh:4,sp:0x111111});const p=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),m);p.position.set((x0+x1)/2,y,(z0+z1)/2);p.rotation.x=Math.PI/2;f.g.add(p);return p}
function lightsAt(f,pts,c,i,d){pts.forEach(p=>f.light(p[0],p[1],p[2],c,i,d))}
function crowd(f,n,b,sit,nSit){const r=rng(f.li*131+7);let k=0,t=0;const sp=f.spawn0||[0,0];
  while(k<n&&t++<400){const x=b[0]+r()*(b[1]-b[0]),z=b[2]+r()*(b[3]-b[2]);if([[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7]].some(d=>blocked(x+d[0],z+d[1],f.id))||Math.hypot(x-sp[0],z-sp[1])<3.5)continue;addNPC(f,x,z,{yaw:r()*6.28,y:f.gy?f.gy(x,z):0});k++}
  if(sit&&sit.length){const used=new Set();for(let j=0;j<nSit&&j<sit.length;j++){let q=(r()*sit.length)|0,tr=0;while(used.has(q)&&tr++<20)q=(r()*sit.length)|0;used.add(q);const s=sit[q];addNPC(f,s[0],s[1],{seat:true,yaw:s[2],y:f.gy?f.gy(s[0],s[1]):0})}}}
function railRun(f,x0,z0,x1,z1,y,c=0xc9a24a,posts=1.4){const L=Math.hypot(x1-x0,z1-z0),a=-Math.atan2(z1-z0,x1-x0);f.box(c,(x0+x1)/2,y+1,(z0+z1)/2,L,.07,.07,a);f.box(c,(x0+x1)/2,y+.45,(z0+z1)/2,L,.04,.04,a);const n=Math.max(1,Math.round(L/posts));for(let i=0;i<=n;i++){const t=i/n;f.box(c,x0+(x1-x0)*t,y+.5,z0+(z1-z0)*t,.05,1,.05)}}

/* ---------- long barrel/beamed halls ---------- */
BUILD.long=(f,o,i)=>{
  const {len,wid,H}=o,hl=len/2,hw=wid/2,wm=wallMat(o),gold=o.gold?0xc9a24a:shadeC(o.case,1.6),cs=o.case,gal=o.gal||0,pitch=Math.min(3.4,(H-1.4)/(gal+1)),sit=[],pal=o.pal;
  flr(f,-hl,hl,-hw,hw,0,FLOORM(o.floor[0],o.floor[1],o.floor[2]),2.4);
  rect(f,wm,-hl,hl,-hw,hw,H,{th:.6,t:3});
  /* ceiling */
  const rep=Math.max(1,Math.round(len/(hw*1.6)));
  if(o.ceil==='barrel'){const m=o.fresco?ph(tClone(tFresco(o.fresco,i+3),1,rep),{side:THREE.DoubleSide,sh:4}):ph(tWood(shadeC(cs,1.2)),{side:THREE.DoubleSide,sh:20});barrel(f,0,H,0,len,hw,hw*.78,m);
    for(let x=-hl+2;x<hl;x+=4){const r=new THREE.Mesh(new THREE.TorusGeometry(hw,.09,6,24,Math.PI),MC(o.fresco?gold:cs));r.rotation.y=Math.PI/2;r.scale.y=.78;r.position.set(x,H,0);f.g.add(r)}}
  else if(o.ceil==='beam'){ceilP(f,-hl,hl,-hw,hw,H,ph(tWood(shadeC(cs,1.5)),{sh:12}),2.4);for(let x=-hl+1.6;x<hl;x+=3.4)f.box(cs,x,H-.22,0,.34,.44,wid,0);f.box(cs,0,H-.2,0,.4,.4,len);f.box(cs,0,H-.2,hw*.5,.3,.36,len);f.box(cs,0,H-.2,-hw*.5,.3,.36,len)}
  else if(o.ceil==='domes'){ceilFresco(f,-hl,hl,-hw,hw,H+.01,o.fresco,i+5,Math.max(1,Math.round(len/wid)),1);const n=7;for(let k=0;k<n;k++){const x=-hl+len*(k+.5)/n;dome(f,x,H,0,hw*.85,hw*.42,ph(tClone(tFresco(o.fresco,i+9+k%3),1,1),{side:THREE.DoubleSide,sh:4}),20);f.box(gold,x,H+.05,0,hw*1.75,.1,hw*1.75)}}
  else if(o.ceil==='skylight'){ceilP(f,-hl,hl,-hw,hw,H,bsm(null,{c:o.sky||0xdcecff}),2);mP(f,len,wid,bsm(tLattice(0x2a2a2a,64),{tr:true,side:THREE.DoubleSide}),0,H-.05,0,0,Math.PI/2,4);
    for(let x=-hl+4;x<hl;x+=9)shaft(f,x,H,0,0,3.2,5,0xfff4d8,.08)}
  else{ceilFresco(f,-hl,hl,-hw,hw,H,o.fresco||FR2,i+7,Math.max(1,Math.round(len/(wid*1.2))),1);for(let x=-hl+3;x<hl;x+=6)f.box(gold,x,H-.1,0,.3,.2,wid)}
  /* painted upper wall (cabinet halls) */
  if(o.style==='cabinet')[-1,1].forEach(s=>{const m=ph(tClone(tFresco(FR2,31+s),Math.max(1,Math.round(len/14)),1),{sh:6});mP(f,len-.8,H-2.5,m,0,2.5+(H-2.5)/2,s*(hw-.31),s>0?Math.PI:0)});
  /* galleries */
  for(let t=1;t<=gal;t++){const y=t*pitch;[-1,1].forEach(s=>{const z=s*(hw-.3-.8);mB(f,len-.6,.22,1.6,MC(cs),0,y-.11,z);railRun(f,-hl+.3,s*(hw-1.6),hl-.3,s*(hw-1.6),y,gold)})}
  /* walls: bookcases + window bays */
  const bay=o.style==='stall'?4.2:5.4,nb=Math.floor((len-4)/bay),x0=-nb*bay/2+bay/2;
  for(let k=0;k<nb;k++){const bx=x0+k*bay;
    [-1,1].forEach(s=>{
      if(o.style==='stall'){for(let t=0;t<=gal;t++){const y0=t*pitch,h=pitch-.32;[-1,1].forEach(q=>shelf(f,bx+q*.22,s*(hw-.3-1.5),3.0,h,q>0?Math.PI/2:-Math.PI/2,{pal,wood:cs,y:y0,d:.3,seed:t+k%3,col:t===0&&q>0,trim:q>0,prox:t===0&&q>0&&k%3===0?true:false}));
        if(gal===0)f.box(gold,bx,3.6,s*(hw-1.8),.14,.1,3.0)}
        winA(f,bx+bay/2,H*.5+.3,s*(hw-.31),1.9,Math.min(H-1.2,6.5),s>0?Math.PI:0,o.sky,gold)}
      else if(o.style==='cabinet'){const m=ph(tClone(tFresco(FR2,40+k),1,1),{sh:8});mB(f,3.6,2.3,.7,MC(cs),bx,1.15,s*(hw-.65));mP(f,3.3,1.9,m,bx,1.15,s*(hw-.65-.36)*1,s>0?Math.PI:0);f.box(gold,bx,2.34,s*(hw-.65),3.8,.08,.8);f.colBox(bx,s*(hw-.65),3.6,.7);
        winA(f,bx,H-1.5,s*(hw-.31),1.1,2.0,s>0?Math.PI:0,o.sky,gold)}
      else{for(let t=0;t<=gal;t++)shelf(f,bx-bay/2+1.7,s*(hw-.3-.23),3.2,pitch-.32,s>0?Math.PI:0,{pal,wood:cs,y:t*pitch,seed:t+k%3,col:t===0});
        if(gal===0)f.box(gold,bx-bay/2+1.7,pitch*1+.1,s*(hw-.3-.23),3.3,.08,.5);
        winA(f,bx+.6,H*.5+.4,s*(hw-.31),1.8,Math.min(H-1.2,6.5),s>0?Math.PI:0,o.sky,gold)}
      if(k%2===0&&Math.abs(bx)<hl-6)shaft(f,bx+(o.style==='stall'?bay/2:.6),H*.6,s*(hw-.4),s>0?Math.PI:0,1.6,hw*.8,0xfff0cc,.07)})}
  /* short walls */
  [-1,1].forEach(s=>{if(s<0&&o.altar){f.box(0xc9a24a,-hl+.7,H/2,0,.5,H-.4,wid-1.4);for(let k=0;k<3;k++)for(let q=0;q<3;q++)f.box(0x7a3a18,-hl+.98,1.6+q*2.2,(k-1)*3.2,.1,1.7,2.4);f.box(0xe8c25a,-hl+1.0,H-1.2,0,.12,1,3.2)}
    else if(s<0)framed(f,-hl+.35,Math.min(H*.45,3.4),0,Math.min(wid-4,8),Math.min(H*.5,3.4),Math.PI/2,tFresco(o.fresco||FR2,60+i),gold)});
  /* middle */
  const mid=o.mid;
  if(mid==='tables'||mid==='globes'||mid==='cases'){const rows=wid>13?2:1;for(let r=0;r<rows;r++){const z=rows===1?0:(r?1:-1)*2.6;for(let x=-hl+5;x<hl-8;x+=5.4){if(mid==='cases'){mB(f,2.6,.9,1.2,MC(cs),x,.45,z);const gl=mB(f,2.6,.26,1.2,new THREE.MeshPhongMaterial({color:0xcfe4ee,transparent:true,opacity:.28,shininess:90}),x,1.03,z);mP(f,2.2,.9,bsm(tFresco(FR3,17+((x+99)|0)),{side:THREE.DoubleSide}),x,.92,z,0,-Math.PI/2,1);f.colBox(x,z,2.6,1.2)}
    else desk(f,x,z,3.4,1.1,0,{wood:cs,shade:o.lamp,sitList:sit})}}}
  if(mid==='globes'){for(let x=-hl*.55;x<=hl*.55;x+=hl*.55)globeP(f,x,1.25,0,.55,i+(x|0))}
  if(mid==='busts'){for(let x=-hl+4;x<hl-5;x+=3.4)[-1,1].forEach((s,k)=>bust(f,x+(k?1.7:0),s*2.2,s>0?Math.PI:0,1.1,0xe8e2d4));for(let x=-hl+8;x<hl-6;x+=14){mB(f,.5,H*.55,.12,MC(cs),x,H*.275,hw*.5)}}
  if(mid==='piers'){for(let x=-hl+8;x<hl-6;x+=8)[-1,1].forEach(s=>{const m=ph(tClone(tFresco(FR2,70+(x|0)),1,1),{sh:8});mB(f,1.1,H*.62,1.1,m,x,H*.31,s*hw*.34,0,1.5);f.box(0xc9a24a,x,H*.62+.1,s*hw*.34,1.4,.22,1.4);f.colBox(x,s*hw*.34,1.1,1.1)})}
  if(o.ladder){[-1,1].forEach(s=>{const x=s*hl*.3;f.box(0x3a2414,x,pitch,s*(hw-.9),.06,pitch*2,.06);f.box(0x3a2414,x+.5,pitch,s*(hw-.9),.06,pitch*2,.06);for(let y=.3;y<pitch*2;y+=.35)f.box(0x3a2414,x+.25,y,s*(hw-.9),.5,.04,.04)})}
  /* lights + atmosphere */
  const lc=o.candle?0xffc880:0xffe2b0,L=[];for(let x=-hl+8;x<hl;x+=Math.max(10,len/4))L.push(f.light(x,Math.min(H-1.2,5.2),0,lc,.85,22));
  if(o.candle)f.upd.push((dt,t)=>L.forEach((l,k)=>l.intensity=.7+Math.sin(t*9+k*2)*.12+Math.sin(t*23+k)*.05));
  dust(f,-hl+2,hl-2,.4,H*.8,-hw+1,hw-1,200);
  if(o.bats){const bats=[];for(let k=0;k<7;k++){const b=new THREE.Group();const m=MC(0x1a1414);const bd=new THREE.Mesh(gB(.08,.06,.14,1),m),w1=new THREE.Mesh(gB(.2,.015,.1,1),m),w2=new THREE.Mesh(gB(.2,.015,.1,1),m);w1.position.x=-.12;w2.position.x=.12;b.add(bd,w1,w2);b.userData={ph:k*1.3,r:2+k*.9,y:pitch*1.5+(k%3)*.6};f.g.add(b);bats.push([b,w1,w2])}
    f.upd.push((dt,t)=>bats.forEach(([b,w1,w2])=>{const u=b.userData,a=t*.5+u.ph;b.position.set(Math.cos(a)*u.r*1.5,u.y+Math.sin(t*2+u.ph)*.2,Math.sin(a*1.3)*hw*.5);b.rotation.y=-a;w1.rotation.z=Math.sin(t*22+u.ph)*.6;w2.rotation.z=-Math.sin(t*22+u.ph)*.6}))}
  f.spawn0=[hl-3,0];plaque(f,hl-.4,-3.4,-Math.PI/2,i);crowd(f,5,[-hl+3,hl-3,-hw+2,hw-2],sit,5);
  return [hl-3,0,Math.PI/2]};

/* ---------- octagonal rotundas ---------- */
BUILD.octa=(f,o,i)=>{
  const R=o.R,H=o.H,ap=R*Math.cos(Math.PI/8),wl8=2*R*Math.sin(Math.PI/8),wm=o.gothic?ph(tStone(o.wall),{sh:6}):ph(tPlaster(o.wall),{sh:6}),gold=0xc9a24a,tiers=o.tiers,pitch=(H-2.3)/tiers,sit=[];
  const fl=new THREE.Mesh(new THREE.CircleGeometry(R+.6,8),FLOORM(o.floor[0],o.floor[1],o.floor[2]));fl.rotation.x=-Math.PI/2;f.g.add(fl);
  const fc=a=>Math.atan2(-Math.cos(a),-Math.sin(a));
  for(let k=0;k<8;k++){const a0=k*Math.PI/4,a1=(k+1)*Math.PI/4,phi=a0+Math.PI/8;wl(f,wm,R*Math.cos(a0),R*Math.sin(a0),R*Math.cos(a1),R*Math.sin(a1),H,{th:1.4,t:3});
    const ry=fc(phi),cx=(ap-.35)*Math.cos(phi),cz=(ap-.35)*Math.sin(phi);
    for(let t=0;t<tiers;t++){shelf(f,cx,cz,wl8-1.0,pitch-.3,ry,{pal:LEATH,wood:o.gothic?0x3a2414:0x5a4430,y:t*pitch,seed:t+k%3,col:false,prox:t===0&&k%2===0});
      if(t>0){const [sx,sz]=rot(ry,0,.9);mB(f,wl8-.8,.22,1.7,MC(o.gothic?0x3a2414:0xcfc4a8),(ap-1.1)*Math.cos(phi),t*pitch-.11,(ap-1.1)*Math.sin(phi),ry);
        const rr=ap-1.9;railRun(f,rr*Math.cos(phi)-Math.sin(phi)*wl8*.45,rr*Math.sin(phi)+Math.cos(phi)*wl8*.45,rr*Math.cos(phi)+Math.sin(phi)*wl8*.45,rr*Math.sin(phi)-Math.cos(phi)*wl8*.45,t*pitch,gold,1.6)}}
    const wy=tiers*pitch+(H-tiers*pitch)/2+.1,[wx,wz]=[(ap-.38)*Math.cos(phi),(ap-.38)*Math.sin(phi)];
    winA(f,wx,wy,wz,1.7,H-tiers*pitch-.3,ry,o.sky,gold,o.stain);if(k%2===0)shaft(f,wx*.97,wy,wz*.97,ry,1.3,R*.55,0xfff0cc,.08)}
  if(o.col)for(let k=0;k<8;k++){const a=k*Math.PI/4;colm(f,(R-1.3)*Math.cos(a),(R-1.3)*Math.sin(a),H-.6,.5,ph(tMarble(o.col,0x8a7a5a),{sh:60}))}
  /* dome + oculus */
  const dh=R*.78;dome(f,0,H,0,R*1.02,dh,ph(tClone(tFresco(o.dome,i+11),2,1),{side:THREE.DoubleSide,sh:4}),32);
  mP(f,5,5,bsm(null,{c:0xfffbea}),0,H+dh-.05,0,0,Math.PI/2,1);const oc=new THREE.Mesh(new THREE.CircleGeometry(2.4,24),bsm(null,{c:0xfffbea,fog:false}));oc.rotation.x=Math.PI/2;oc.position.set(0,H+dh-.04,0);f.g.add(oc);
  mG(f,gC(2.4,3.9,H+dh,20,true),new THREE.MeshBasicMaterial({color:0xfff0cc,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}),0,(H+dh)/2,0);
  f.light(0,H+dh*.6,0,0xfff0d0,.95,34);f.light(0,3.2,-R*.5,0xffe2b0,.5,20);f.light(0,3.2,R*.5,0xffe2b0,.5,20);
  /* desks */
  const dw=ph(tWood(0x5a3a22),{sh:30});
  if(o.desk){[[5.2,8],[8.9,14]].forEach(([r,n])=>{for(let k=0;k<n;k++){const a=k/n*Math.PI*2;if(Math.abs(Math.cos(a))<.16||Math.abs(Math.sin(a))<.16)continue;const x=r*Math.cos(a),z=r*Math.sin(a);desk(f,x,z,r<6?2.6:3.3,1.1,fc(a),{wood:0x5a3a22,shade:o.lamp,sitList:sit,lamps:2,cn:2})}});
    mG(f,gC(1.7,1.7,1.1,24),ph(tWood(0x4a2c18),{sh:40}),0,.55,0);f.box(0xc9a24a,0,1.12,0,3.6,.06,3.6);lamp(f,0,1.1,0,0,o.lamp);f.colBox(0,0,3.6,3.6)}
  if(o.pillar){mG(f,gC(1.2,1.5,H+dh*.6,18),ph(tStone(0xb8a888),{sh:10}),0,(H+dh*.6)/2,0);f.colBox(0,0,3.2,3.2);f.box(0xe8e2d4,0,2.2,2.0,.6,1.6,.4);f.box(0xe8e2d4,0,3.2,2.0,.4,.4,.3)}
  if(o.stat){for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8;const x=(ap-1.1)*Math.cos(a),z=(ap-1.1)*Math.sin(a);if(k%2===0){f.box(0xe8e2d4,x,pitch+.5,z,.5,1,.5);mG(f,new THREE.SphereGeometry(.22,10,8),MC(0xf0eadc),x,pitch+1.25,z)}}}
  const sp=[0,R-2.8];f.spawn0=sp;const pa=Math.PI*.5-.25;plaque(f,(ap-1.4)*Math.cos(pa),(ap-1.4)*Math.sin(pa),fc(pa),i);dust(f,-R+2,R-2,.4,H*.8,-R+2,R-2,220);
  crowd(f,6,[-R+2,R-2,-R+2,R-2],sit,6);return [0,R-2.8,0]};

/* ---------- grand reading rooms ---------- */
function viewTex(kind,seed){return wtex('vw'+kind,512,256,(g,w,h)=>{const q=rng(seed+kind.length);const sk=g.createLinearGradient(0,0,0,h);sk.addColorStop(0,'#78b6f0');sk.addColorStop(1,'#d8ecff');g.fillStyle=sk;g.fillRect(0,0,w,h);
  if(kind==='garden'){g.fillStyle='#4a7a3a';g.fillRect(0,h*.55,w,h*.45);for(let i=0;i<24;i++){g.fillStyle=`hsl(${95+q()*30},45%,${24+q()*16}%)`;g.beginPath();g.ellipse(q()*w,h*.5+q()*h*.2,26+q()*40,18+q()*28,0,0,7);g.fill()}g.fillStyle='#d8d0b8';g.fillRect(w*.42,h*.62,w*.16,h*.3);g.fillStyle='#9ac8e8';g.fillRect(w*.44,h*.64,w*.12,h*.08)}
  else if(kind==='river'){g.fillStyle='#8a9aa8';g.fillRect(0,h*.45,w,h*.12);g.fillStyle='#3a6a98';g.fillRect(0,h*.58,w,h*.42);g.strokeStyle='rgba(255,255,255,.3)';for(let i=0;i<30;i++){g.beginPath();g.moveTo(q()*w,h*.6+q()*h*.38);g.lineTo(q()*w+30,h*.6+q()*h*.38);g.stroke()}g.fillStyle='#c8b890';for(let i=0;i<14;i++)g.fillRect(i*38,h*.36+q()*30,26,h*.14)}
  else{g.fillStyle='#cfc2a2';g.fillRect(0,h*.4,w,h*.6);g.fillStyle='#8a7a5a';for(let i=0;i<8;i++){g.fillRect(i*64+10,h*.4,44,h*.6);g.fillStyle='#b8a888';g.beginPath();g.arc(i*64+32,h*.4,22,Math.PI,0);g.fill();g.fillStyle='#8a7a5a'}g.fillStyle='#d8d0b8';g.fillRect(0,h*.9,w,h*.1)}},false)}
BUILD.grand=(f,o,i)=>{
  const {W,D,H}=o,hx=W/2,hz=D/2,wm=wallMat(o),gold=0xc9a24a,gal=o.gal||0,pitch=Math.min(3.4,(H-1.4)/(gal+1)),sit=[],ck=o.cols;
  flr(f,-hx,hx,-hz,hz,0,FLOORM(o.floor[0],o.floor[1],o.floor[2]),2.4);rect(f,wm,-hx,hx,-hz,hz,H,{th:.6,t:3});
  const cf=o.cf||0xd0c0a0;
  if(o.ceil==='coffer')ceilP(f,-hx,hx,-hz,hz,H,ph(tCoffer(cf,o.gold===false?0x8a7a5a:gold),{sh:20}),2.6);
  else if(o.ceil==='beam'){ceilP(f,-hx,hx,-hz,hz,H,ph(tWood(shadeC(0x5a3a22,1.3)),{sh:12}),2.4);for(let x=-hx+2;x<hx;x+=4)f.box(0x3a2414,x,H-.3,0,.4,.6,D);f.box(0x3a2414,0,H-.3,0,.5,.6,W)}
  else if(o.ceil==='domes'){const [nx,nz]=o.dn,cw=W/nx,cd=D/nz;ceilP(f,-hx,hx,-hz,hz,H,ph(tPlaster(0xeee8d8),{sh:6}),3);for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){const x=-hx+cw*(a+.5),z=-hz+cd*(b+.5),r=Math.min(cw,cd)*.46;dome(f,x,H,z,r,r*.5,ph(tPlaster(0xf4eee0),{side:THREE.DoubleSide,sh:30}),18);const oc=new THREE.Mesh(new THREE.CircleGeometry(r*.28,16),bsm(null,{c:0xeaf4ff,fog:false}));oc.rotation.x=Math.PI/2;oc.position.set(x,H+r*.5-.04,z);f.g.add(oc);if((a+b)%2===0)shaft(f,x,H+.3,z,0,r*.5,3,0xf4f8ff,.1)}
    for(let a=1;a<nx;a++)for(let b=1;b<nz;b++)colm(f,-hx+cw*a,-hz+cd*b,H-.4,.2,ph(null,{c:0x2e4a3a,sh:60}),{trim:0x2e4a3a});for(let a=1;a<nx;a++)f.box(0x2e4a3a,-hx+cw*a,H-.35,0,.22,.5,D);for(let b=1;b<nz;b++)f.box(0x2e4a3a,0,H-.35,-hz+cd*b,W,.5,.22)}
  else if(o.ceil==='glassvault'){const rise=D/2*.7;barrel(f,0,H,0,W,hz,rise,bsm(null,{c:0xdfeaff,tr:true,op:.55,side:THREE.DoubleSide,fog:false}));for(let x=-hx+1.5;x<hx;x+=3){const r=new THREE.Mesh(new THREE.TorusGeometry(hz,.07,6,24,Math.PI),MC(0x2a3a2e));r.rotation.y=Math.PI/2;r.scale.y=.7;r.position.set(x,H,0);f.g.add(r)}for(let k=0;k<5;k++){const a=Math.PI*k/4;f.box(0x2a3a2e,0,H+Math.sin(a)*rise,Math.cos(a)*hz,W,.08,.08)}
    [-1,1].forEach(s=>{for(let x=-hx+3;x<hx-2;x+=3){colm(f,x,s*hz*.3,H-.3,.16,ph(null,{c:0x2e4a3a,sh:60}),{trim:0x2e4a3a})}f.box(0x2e4a3a,0,H-.25,s*hz*.3,W,.4,.2)});for(let x=-hx+8;x<hx;x+=14)shaft(f,x,H+rise*.7,0,0,D*.5,4,0xf4f8ff,.1)}
  else if(o.ceil==='sky'){ceilP(f,-hx,hx,-hz,hz,H,ph(tPlaster(0xeee8dc),{sh:4}),3);for(let a=0;a<3;a++)for(let b=0;b<2;b++){const x=-hx+W*(a+.5)/3,z=-hz+D*(b+.5)/2;const p=mP(f,W/3-4,D/2-4,bsm(null,{c:0xeaf6ff,fog:false}),x,H-.03,z,0,Math.PI/2,1);mP(f,W/3-4,D/2-4,bsm(tLattice(0x6a6a6a,64),{tr:true,side:THREE.DoubleSide}),x,H-.06,z,0,Math.PI/2,1);shaft(f,x,H,z,0,4,3,0xf4f8ff,.09)}}
  else{ceilP(f,-hx,hx,-hz,hz,H,ph(tPlaster(0xf0e8d8),{sh:6}),3);for(let x=-hx+4;x<hx;x+=6)f.box(0xd8d0bc,x,H-.12,0,.3,.24,D)}
  /* columns */
  if(ck==='marble'||ck==='stone'){const cm=ph(ck==='marble'?tMarble(o.floor[1]||0xd8cfbc,0x8a7a5a):tStone(0xcfc4b0),{sh:ck==='marble'?60:8});[-1,1].forEach(s=>{for(let x=-hx+5;x<hx-3;x+=6)colm(f,x,s*(hz-2.6),H-.6,.5,cm)})}
  if(ck==='iron'&&o.dn===undefined){}
  /* galleries + shelves */
  const segs=[];[-1,1].forEach(s=>{for(let x=-hx+3;x<hx-2;x+=4.6)segs.push([x+2.3,s*(hz-.55),s>0?Math.PI:0,4.4,s*(hz-.32),'z'])});for(let z=-hz+3;z<hz-2;z+=4.6)segs.push([-(hx-.55),z+2.3,Math.PI/2,4.4,-(hx-.32),'x']);
  const gs=o.gold===false?0x4a3a2a:0x4a2e1a;
  for(let t=1;t<=gal;t++){const y=t*pitch;mB(f,W-.6,.22,1.4,MC(gs),0,y-.11,-hz+1);mB(f,W-.6,.22,1.4,MC(gs),0,y-.11,hz-1);mB(f,1.4,.22,D-3,MC(gs),-hx+1,y-.11,0);railRun(f,-hx+.4,-hz+1.7,hx-.4,-hz+1.7,y,gold);railRun(f,-hx+.4,hz-1.7,hx-.4,hz-1.7,y,gold);railRun(f,-hx+1.7,-hz+1.7,-hx+1.7,hz-1.7,y,gold)}
  segs.forEach((s,k)=>{if(k%3===2){const wx=s[5]==='x'?s[4]:s[0],wz=s[5]==='x'?s[1]:s[4];winA(f,wx,H*.55,wz,2.0,Math.min(H-1.2,7),s[2],o.sky,gold,o.gothic?[0xc9a24a,0x4a6a9a,0x9a3a3a,0x2a6a4a]:null);if(k%2===0)shaft(f,wx,H*.6,wz,s[2],1.8,D*.35,0xfff2d4,.07);return}
    for(let t=0;t<=gal;t++)shelf(f,s[0],s[1],s[3],pitch-.32,s[2],{pal:o.pal,wood:o.wallT==='wood'?0x4a2e1a:0x3a2a1c,y:t*pitch,seed:t+k%3,col:t===0})});
  /* view window */
  if(o.view){const vt=viewTex(o.view,i);mP(f,W*.46,H*.5,bsm(vt,{fog:false}),0,H*.5,-hz+.32,0,0,1);for(let k=-3;k<=3;k++)f.box(0x3a3028,k*W*.46/6,H*.5,-hz+.34,.12,H*.5,.06);f.box(0x3a3028,0,H*.75,-hz+.34,W*.46,.12,.06);f.box(0x3a3028,0,H*.5,-hz+.34,W*.46,.08,.06);shaft(f,0,H*.6,-hz+.4,0,W*.4,D*.4,0xfff6e0,.09)}
  /* fireplace + cases */
  if(o.fire){f.box(0x2a1a10,hx-1.1,1.2,0,1.6,2.4,4.6);f.box(0x120a06,hx-1.9,.9,0,.1,1.3,2.2);mP(f,2,1.1,bsm(null,{c:0xff7a22}),hx-1.93,.8,0,-Math.PI/2,0,1);f.light(hx-3,1.2,0,0xff8a3a,.6,10);f.colBox(hx-1.2,0,1.8,4.6)}
  if(o.cases)for(let z=-hz+5;z<hz-4;z+=Math.max(5,D/3)){mB(f,2.4,.9,1.2,MC(0x3a2414),-hx*.25,.45,z*.6);mB(f,2.4,.26,1.2,new THREE.MeshPhongMaterial({color:0xcfe4ee,transparent:true,opacity:.28,shininess:90}),-hx*.25,1.03,z*.6);mP(f,2.2,.9,bsm(tFresco(FR3,23),{side:THREE.DoubleSide}),-hx*.25,.92,z*.6,0,-Math.PI/2,1);f.colBox(-hx*.25,z*.6,2.4,1.2)}
  /* desks */
  const rows=o.desk||0,dwood=o.wallT==='wood'?0x4a2e1a:0x5a3a22;
  if(rows)for(let r=0;r<rows;r++){const z=rows===1?0:-hz+5+r*(D-10)/(rows-1);for(let x=-hx+4.5;x<hx-9;x+=5.4)desk(f,x,z,4.4,1.2,0,{wood:dwood,shade:o.lamp,sitList:sit,lamps:2,cn:3})}
  if(o.chand)for(let k=0;k<o.chand;k++)chand(f,-hx+W*(k+.5)/o.chand,H-2.8,0,.8,8,0xffe2a8,k%2===0);
  if(o.pend)for(let x=-hx+5;x<hx-6;x+=5.4)for(let r=0;r<rows;r++){const z=-hz+5+r*(D-10)/Math.max(1,rows-1);f.box(0x2a2018,x,H-1.8,z,.03,3.6,.03);mG(f,new THREE.SphereGeometry(.28,10,8),new THREE.MeshPhongMaterial({color:0xffe8b8,emissive:0xffc070}),x,H-3.7,z)}
  lightsAt(f,[[-hx*.5,H*.7,0],[hx*.15,H*.7,0],[-hx*.5,H*.5,hz*.5],[hx*.15,H*.5,-hz*.5]],0xffe6c0,.7,28);
  if(o.sky>0x888888&&!o.cases)dust(f,-hx+2,hx-2,.4,H*.8,-hz+2,hz-2,180);else dust(f,-hx+2,hx-2,.4,H*.8,-hz+2,hz-2,140);
  f.spawn0=[hx-3,0];plaque(f,hx-.4,-3.4,-Math.PI/2,i);crowd(f,6,[-hx+3,hx-3,-hz+2,hz-2],sit,6);return [hx-3,0,Math.PI/2]};
