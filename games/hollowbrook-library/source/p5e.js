/* ================= PART 5E: OVERHEAD AND ATMOSPHERE (14 more) ================= Produced by Jack Orville Rose Jr. */
const GRADT=canvasTex(8,64,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'rgba(255,214,150,.55)');r.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
const AOT=canvasTex(8,64,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'rgba(0,0,0,.5)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
const STAIN=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#14110e';g.fillRect(0,0,w,h);const C=['#c0392b','#2e86c1','#d4ac0d','#27ae60','#8e44ad'];for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=C[(x+y*2)%5];g.fillRect(6+x*29,6+y*29,25,25)}g.fillStyle='#14110e';g.fillRect(w/2-3,0,6,h);g.fillRect(0,h/2-3,w,6)});
const ZNAME=['FICTION','SCIENCE','HISTORY','ARTS','MATH','TRAVEL'];
const SIGT=ZNAME.map(n=>canvasTex(256,64,(g,w,h)=>{g.fillStyle='#1d3a2e';g.fillRect(0,0,w,h);g.strokeStyle='#d9b45f';g.lineWidth=3;g.strokeRect(4,4,w-8,h-8);g.fillStyle='#ecd18c';g.font='700 30px Georgia,serif';g.textAlign='center';g.fillText(n,w/2,42)}));
const FANS=[],TWK=[];
towerFlors.forEach(i=>{const f=FLR[i],H=spHeight(f),dark=(i===4||i===5),TW=TWF[i],B=(m,x,y,z,sx,sy,sz,ry)=>f.box(m,x,y,z,sx,sy,sz,ry||0),ok=(x,z,r)=>!(Math.abs(x-TW.x)<4.4+r&&Math.abs(z-TW.z)<4.4+r)&&!(x>20.5-r&&z>11-r);
 for(let x=-24;x<=24;x+=12){if(!ok(x,0,1.2))continue;for(let q=0;q<3;q++){const z=-12+q*12;if(!ok(x,z,1.2))continue;const y=H-1.8;B('brass',x,H-.9,z,.03,1.8,.03);B(0xfff0d0,x,y,z,.4,.4,.4);B('brass',x,y+.25,z,.3,.05,.3);f.plane(1.6,1.6,GLS(GLOWT,{opacity:.5}),x,y,z,0)}}
 F3('Hanging globe pendant lights');
 if(!dark){for(let x=-24;x<=24;x+=16)for(let z=-12;z<=12;z+=12){if(!ok(x+3,z+4,1.2))continue;const g=new THREE.Group();g.position.set(x+3,H-.5,z+4);B('brass',x+3,H-.25,z+4,.05,.5,.05);[0,1,2,3].forEach(k=>{const bl=new THREE.Mesh(new THREE.BoxGeometry(.9,.02,.16),MAT.woodD);bl.rotation.y=k*Math.PI/2;g.add(bl)});f.g.add(g);FANS.push(g);f.upd.push((dt)=>{g.rotation.y+=dt*1.6})}F3('Slowly turning timber ceiling fans')}
 if(!dark)for(let wi=0;wi<2;wi++){const z=wi?21.9:-21.9,ry=wi?Math.PI:0,s=wi?-1:1;f.plane(56,.9,basic({color:0x9ed0ff,transparent:true,opacity:.7}),0,H-.9,z+s*.05,ry);for(let x=-27;x<=27;x+=3)B('dark',x,H-.9,z+s*.06,.06,.95,.04)}
 if(!dark)F3('Clerestory glass band along the long walls');
 if(!dark)for(let x=-24;x<=24;x+=8)for(let z=-16;z<=16;z+=8){if(!ok(x,z,2.6))continue;f.plane(5.4,5.4,basic({map:DART[(Math.abs(x)+Math.abs(z))%6|0]}),x,H-.07,z,0,Math.PI/2)}
 if(!dark)F3('Painted ceiling panels inside the coffers');
 [-1,1].forEach(s=>{f.plane(3,3,GLS(STAIN,{opacity:.9}),s*29.9,H*.7,0,s>0?-Math.PI/2:Math.PI/2);B('brass',s*29.92,H*.7,0,.05,3.2,3.2);if(!dark)f.plane(3,5,GLS(STAIN,{opacity:.25}),s*27,.05,0,s>0?-Math.PI/2:Math.PI/2,-Math.PI/2)});
 F3('Stained-glass square windows on the short walls');F3('Coloured light cast on the floor by the stained glass');
 [-18,0,18].forEach((x,k)=>{if(!ok(x,-17,1))return;B('brass',x-1.2,H-.9,-17,.03,1.8,.03);B('brass',x+1.2,H-.9,-17,.03,1.8,.03);f.plane(2.6,.65,basic({map:SIGT[(k+i+3)%6]}),x,H-1.9,-17,0);f.plane(2.6,.65,basic({map:SIGT[(k+i+3)%6]}),x,H-1.9,-17.02,Math.PI)});
 F3('Hanging zone signs at the aisle heads');
 for(let wi=0;wi<4;wi++){const h=wi<2,L=h?60:44,x=h?0:(wi===2?-29.8:29.8),z=h?(wi===0?-21.8:21.8):0;f.plane(L,.6,basic({map:AOT,transparent:true,depthWrite:false}),x,H-.35,z,h?(wi?Math.PI:0):(wi===2?Math.PI/2:-Math.PI/2),Math.PI*0)}
 F3('Soft shadow gradient where walls meet the ceiling');
 for(let wi=0;wi<4;wi++){const h=wi<2,L=h?60:44,x=h?0:(wi===2?-29.7:29.7),z=h?(wi===0?-21.7:21.7):0;f.plane(L,3,GLS(GRADT,{opacity:.6}),x,H-1.6,z,h?(wi?Math.PI:0):(wi===2?Math.PI/2:-Math.PI/2))}
 F3('Warm wall-wash glow on the upper walls');
 if(!dark)[-21,-7,7,21].forEach(x=>[-8,6].forEach(z=>{if(!ok(x,z,2.2))return;f.plane(4.5,4.5,GLS(GLOWT,{opacity:.35}),x,H-.06,z,0,Math.PI/2)}));
 if(!dark)F3('Warm glow reflected on the ceiling above the chandeliers');
 const TWL=[];if(!dark)for(let k=0;k<40;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.12,.12),GLS(GLOWT,{opacity:.8}));m.position.set((Math.random()-.5)*50,H-2.2+Math.random()*1.4,(Math.random()-.5)*30);m.userData.ph=Math.random()*6.28;f.g.add(m);TWL.push(m)}
 if(TWL.length){f.upd.push((dt,t)=>{TWL.forEach(m=>{const k=.5+.5*Math.sin(t*2.2+m.userData.ph);m.scale.set(k+.3,k+.3,1);m.rotation.y=P.yaw})});F3('Twinkling sparkles near the chandeliers')}
 for(let x=-24;x<=24;x+=6){if(!ok(x,-17,.5))continue;B(0xc0392b,x,H-1.2,-17,.3,.5,.02,.0);B(0x2e86c1,x+1.5,H-1.2,-17,.3,.5,.02,.0);B(0xd4ac0d,x+3,H-1.2,-17,.3,.5,.02,.0)}
 F3('Strings of coloured pennants across the north aisle');
 [-1,1].forEach(s=>{B('brass',s*14,H-.5,0,.06,.06,43);B('led',s*14,H-.56,0,.03,.02,43)});F3('Brass light tracks running the length of the hall');
});
towerFlors.forEach(i=>{const f=FLR[i],H=spHeight(f);[[0,-21.6,60,.06],[0,21.6,60,.06],[-29.6,0,.06,44],[29.6,0,.06,44]].forEach(([x,z,a,b])=>{f.box('brass',x,.018,z,a,.01,b,0);f.box('dark',x,.014,z,a+.2,.008,b+.2,0)});if(i!==4&&i!==5)for(let x=-28;x<=28;x+=4){f.box('trim',x,H-.7,-21.7,.14,.6,.14,0);f.box('trim',x,H-.7,21.7,.14,.6,.14,0)}});
F3('Brass and dark inlay border around the whole floor');F3('Timber rafter ends along the long walls');
