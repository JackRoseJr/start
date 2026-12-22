/* ================= PART 5G: FIVE LAYERS OF POLISH ON EVERY FLOOR ================= Produced by Jack Orville Rose Jr. Square edges only. */
const PAL={'-2':0xd08a30,'-1':0xb09060,1:0xc9a24a,2:0x4a9a7a,3:0x4a8ad0,4:0xc04a6a,5:0x7a6ad0,6:0xd0a040,7:0x40c0c0};
const POL={1:0,2:0,3:0,4:0,5:0};
towerFlors.forEach(i=>{const f=FLR[i],H=spHeight(f),TW=TWF[i],C=PAL[i]||0xc9a24a,Rg=rng(i*19+5),dark=(i===4||i===5);
 const ok=(x,z,r)=>!(Math.abs(x-TW.x)<4.4+r&&Math.abs(z-TW.z)<4.4+r)&&!(x>20.5-r&&z>11-r);
 const B=(m,x,y,z,sx,sy,sz)=>f.box(m,x,y,z,sx,sy,sz,0);
 /* layer 1: accent light pools */
 for(let x=-20;x<=20;x+=10)for(let z=-12;z<=12;z+=12){if(!ok(x,z,2))continue;f.plane(4.2,4.2,GLS(GLOWT,{color:C,opacity:.32}),x,.045,z,0,-Math.PI/2);POL[1]++}
 /* layer 2: painted accent stripe and upper wash on every wall */
 [[0,-21.9,60,.04,0],[0,21.9,60,.04,Math.PI],[-29.9,0,44,.04,Math.PI/2],[29.9,0,44,.04,-Math.PI/2]].forEach(([x,z,L,t,ry],q)=>{const h=q<2,nx=h?0:(q===2?.05:-.05),nz=h?(q===0?.05:-.05):0;B(C,x+nx,2.05,z+nz,h?L:t,.1,h?t:L);B('brass',x+nx,2.14,z+nz,h?L:t+.02,.02,h?t+.02:L);f.plane(L,2.6,GLS(GRADT,{color:C,opacity:.35}),x+nx*2,H-2.5,z+nz*2,ry);POL[2]++});
 /* layer 3: ceiling shading and a tinted centre rosette */
 [[0,-19.6,60,4],[0,19.6,60,4],[-27.6,0,4,44],[27.6,0,4,44]].forEach(([x,z,a,b])=>f.plane(a,b,basic({color:0x000000,transparent:true,opacity:.22,depthWrite:false}),x,H-.07,z,0,Math.PI/2));
 if(!dark)f.plane(8,8,GLS(GLOWT,{color:C,opacity:.12}),0,H-.08,0,0,Math.PI/2);POL[3]++;
 /* layer 4: accent floor border in short pieces so it never crosses the stair tower */
 for(let x=-26;x<=26;x+=2){[-18,18].forEach(z=>{if(ok(x,z,.4))B(C,x,.024,z,2,.008,.12)})}
 for(let z=-18;z<=18;z+=2){[-26,26].forEach(x=>{if(ok(x,z,.4))B(C,x,.024,z,.12,.008,2)})}
 [[-26,-18],[26,-18],[-26,18],[26,18]].forEach(([x,z])=>{if(ok(x,z,.6)){B(C,x,.026,z,.7,.008,.7);B('brass',x,.03,z,.4,.006,.4)}});POL[4]++;
 /* layer 5: tinted drifting motes and slow haze sheets */
 const M=[];for(let k=0;k<45;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.06,.06),GLS(GLOWT,{color:C,opacity:.7}));m.position.set((Rg()-.5)*54,.6+Rg()*(H-1.4),(Rg()-.5)*38);m.userData.p=Rg()*6.28;f.g.add(m);M.push(m)}
 const HZ=[];for(let k=0;k<4;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(26,6),GLS(SHAFT,{color:C,opacity:.07}));m.position.set(-18+k*12,H*.45,(k%2?8:-8));m.rotation.y=k*.7;f.g.add(m);HZ.push(m)}
 f.upd.push((dt,t)=>{M.forEach(m=>{m.position.y+=Math.sin(t*.4+m.userData.p)*dt*.05;m.position.x+=Math.cos(t*.25+m.userData.p)*dt*.06;m.rotation.y=P.yaw});HZ.forEach((m,k)=>{m.position.x+=Math.sin(t*.1+k)*dt*.3;m.material.opacity=.06+Math.sin(t*.3+k)*.025})});POL[5]++});
F4('Polish layer 1: tinted accent light pools on every floor');
F4('Polish layer 2: painted accent stripe and warm upper-wall wash on every floor');
F4('Polish layer 3: ceiling edge shading and a centre glow on every floor');
F4('Polish layer 4: coloured floor border with brass corner studs on every floor');
F4('Polish layer 5: tinted drifting dust and slow haze sheets on every floor');
