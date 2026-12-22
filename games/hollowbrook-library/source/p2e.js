/* ================= PART 2E: FLOORS 4 (CINEMA), 5 (PLANETARIUM), 6 (GALLERY), 7 (LAB) ================= */
/* ----- FLOOR 4 : CINEMA ----- */
const stepTop=k=>(k+1)*.2;
function cinGy(x,z){if(Math.abs(x)>15.1||z<-8.6)return 0;if(z<7.5){const k=Math.max(0,Math.min(13,Math.floor((z+8.6)/1.15)));return stepTop(k)}if(z<10)return 2.8;if(z<13.6){const j=Math.floor((z-10)/.45);return Math.max(0,2.8-(j+1)*.35)}return 0}
const f4=mkFloor(4,FNAME['4'],{floor:0x1a0d10,ceil:0x08040a,wall:0x1c0e14,trim:0x2a1018,H:10,shine:20,gy:cinGy,lights:[[-10,8,-4,0xff9a70,.5,22],[10,8,-4,0xff9a70,.5,22],[0,8,10,0xffc090,.45,22],[0,4,-16,0xffffff,.35,20]]});
const f4L=f4.g.children.filter(c=>c.isLight);
for(let k=0;k<14;k++){const top=stepTop(k),zc=-8.6+k*1.15+.575;f4.box(0x2a1218,0,top/2,zc,30.2,top,1.15);f4.box(0x3a1a22,0,top+.01,zc+.5,30,.02,.1);
  for(const sd of[-1,1])for(let i=0;i<12;i++){const x=sd*(1.5+.95*i);f4.box(0x7a1a2a,x,top+.4,zc,.68,.14,.62);f4.box(0x7a1a2a,x,top+.8,zc-.28,.68,.8,.1);f4.box(0x4a0f18,x-.36,top+.5,zc,.06,.3,.62);}
  for(const sd of[-1,1])f4.proxy('cseat',sd*7.5,top+.5,zc,12.6,1,.9,{k,sd,top,zc})}
f4.box(0x2a1218,0,1.4,8.75,30.2,2.8,2.5);
for(let j=0;j<8;j++){const top=2.8-(j+1)*.35;f4.box(0x2a1218,0,top/2,10.225+j*.45,30.2,Math.max(.01,top),.45)}
f4.box(0x4a2a30,-15.3,1.6,.7,.3,3.2,18.6);f4.box(0x4a2a30,15.3,1.6,.7,.3,3.2,18.6);f4.colBox(-15.3,.7,.5,19);f4.colBox(15.3,.7,.5,19);
f4.box(0x0a0508,0,3.4,-21.7,18,6.4,.3);const CINW=512,CINH=224,cinC=document.createElement('canvas');cinC.width=CINW;cinC.height=CINH;const cinG=cinC.getContext('2d'),cinT=new THREE.CanvasTexture(cinC);
f4.plane(16,7,basic({map:cinT}),0,3.5,-21.5);f4.box(0x6a1a28,-9.2,3.5,-21.4,.8,7.6,.4);f4.box(0x6a1a28,9.2,3.5,-21.4,.8,7.6,.4);f4.box(0x6a1a28,0,7.4,-21.4,19.6,.8,.4);
f4.box('woodD',-5.5,.55,15.5,1.2,1.1,.8);f4.box('dark',-5.5,1.2,15.4,1,.25,.5);f4.colBox(-5.5,15.5,1.2,.8);f4.proxy('ticket',-5.5,1.1,15.5,1.5,1.5,1.2);
f4.sign('NOW SHOWING','Five short films · tap the kiosk',-5.5,2.6,15.95,2.6,Math.PI);
f4.box(0xd04a30,5.5,.9,15.5,1.1,1.8,.9);f4.box(0xf2e3c2,5.5,1.9,15.5,1.0,.3,.8);f4.colBox(5.5,15.5,1.1,.9);
f4.sign('FLOOR 4 · CINEMA','Please silence your phone',0,9.2,-21.8,8);
addNPC(f4,-4.5,.4+.6,{seat:true,y:stepTop(8)+.5,yaw:Math.PI});addNPC(f4,3.3,-1.7,{seat:true,y:stepTop(6)+.5,yaw:Math.PI});addNPC(f4,-8.7,-4.6,{seat:true,y:stepTop(3)+.5,yaw:Math.PI});
const FILMS=[['Rain on Glass','Neon bokeh behind a rainy window.'],['Neon Drive','A synthwave road trip at sunset.'],['Paper Boats','Little boats race across a pond.'],['Snow Globe','A tiny village in a winter storm.'],['Orbit','A clockwork solar system.']];
const FS={on:false,k:0,t:0};
const hsh=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
function drawFilm(g,w,h,t,k){
  if(k<0){g.fillStyle='#08040a';g.fillRect(0,0,w,h);g.fillStyle='#d9b45f';g.textAlign='center';g.font='700 34px Spectral, serif';g.fillText('HOLLOWBROOK CINEMA',w/2,h*.45);g.font='16px Figtree, sans-serif';g.fillStyle='#bba98a';g.fillText('Please take a seat. The next film begins at the kiosk.',w/2,h*.6);return}
  if(k===0){g.fillStyle='#0c1420';g.fillRect(0,0,w,h);for(let i=0;i<26;i++){const x=hsh(i)*w+Math.sin(t*.2+i)*14,y=hsh(i+50)*h*.9,r=14+hsh(i+9)*34;const gr=g.createRadialGradient(x,y,0,x,y,r);const c=['255,80,140','80,180,255','255,190,70','160,255,200'][i%4];gr.addColorStop(0,`rgba(${c},.55)`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
    g.strokeStyle='rgba(200,225,255,.35)';g.lineWidth=1;g.beginPath();for(let i=0;i<110;i++){const x=hsh(i+200)*w,y=((hsh(i+300)*h)+t*(180+hsh(i)*120))%(h+30)-15;g.moveTo(x,y);g.lineTo(x-2,y+12)}g.stroke();
    g.fillStyle='rgba(180,210,255,.3)';for(let i=0;i<14;i++){const x=hsh(i+400)*w,y=((hsh(i+450)*h)+t*(20+hsh(i+7)*16))%h;g.beginPath();g.arc(x,y,3,0,7);g.fill()}}
  else if(k===1){const gr=g.createLinearGradient(0,0,0,h*.6);gr.addColorStop(0,'#1a0a40');gr.addColorStop(1,'#ff4a8a');g.fillStyle=gr;g.fillRect(0,0,w,h*.6);g.fillStyle='#ffd24a';g.beginPath();g.arc(w/2,h*.38,50,0,7);g.fill();g.fillStyle='#ff4a8a';for(let i=0;i<6;i++)g.fillRect(w/2-52,h*.38+i*9-2,104,2+i);
    g.fillStyle='#120828';g.fillRect(0,h*.6,w,h*.4);g.strokeStyle='#ff6ad0';g.lineWidth=1.2;g.beginPath();for(let i=-12;i<=12;i++){g.moveTo(w/2+i*8,h*.6);g.lineTo(w/2+i*60,h)}for(let j=0;j<8;j++){const y=h*.6+Math.pow(((j+(t*.8%1))/8),2)*h*.4;g.moveTo(0,y);g.lineTo(w,y)}g.stroke();
    g.fillStyle='#0a0418';g.beginPath();g.moveTo(0,h*.6);for(let x=0;x<=w;x+=16)g.lineTo(x,h*.6-18-Math.abs(Math.sin(x*.03))*34);g.lineTo(w,h*.6);g.fill()}
  else if(k===2){const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#bfe6e0');gr.addColorStop(.4,'#3a9a9a');gr.addColorStop(1,'#16506a');g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.22)';for(let j=0;j<12;j++){g.beginPath();for(let x=0;x<=w;x+=8){const y=h*.35+j*14+Math.sin(x*.03+t*1.2+j)*3;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
    for(let b=0;b<4;b++){const bx=((t*20*(1+b*.3)+b*140)%(w+80))-40,by=h*.55+b*18+Math.sin(t*2+b)*3;g.fillStyle=['#ffffff','#ffd0a0','#f0a0c0','#c0e0ff'][b];g.beginPath();g.moveTo(bx-18,by);g.lineTo(bx+18,by);g.lineTo(bx+8,by+9);g.lineTo(bx-8,by+9);g.fill();g.beginPath();g.moveTo(bx,by-24);g.lineTo(bx+14,by-2);g.lineTo(bx,by-2);g.fill()}}
  else if(k===3){g.fillStyle='#0a1430';g.fillRect(0,0,w,h);g.fillStyle='#16284e';g.beginPath();g.arc(w/2,h*.55,h*.45,0,7);g.fill();g.fillStyle='#eef4ff';g.fillRect(w/2-90,h*.88,180,10);g.fillStyle='#4a2a1a';g.fillRect(w/2-26,h*.62,52,40);g.fillStyle='#8a3a2a';g.beginPath();g.moveTo(w/2-34,h*.62);g.lineTo(w/2,h*.46);g.lineTo(w/2+34,h*.62);g.fill();g.fillStyle='#ffd070';g.fillRect(w/2-12,h*.7,10,14);g.fillRect(w/2+4,h*.7,10,14);
    g.fillStyle='#fff';for(let i=0;i<110;i++){const x=(hsh(i)*w+Math.sin(t+i)*14+w)%w,y=((hsh(i+60)*h)+t*(26+hsh(i+8)*40))%h;g.beginPath();g.arc(x,y,1+hsh(i+3)*1.8,0,7);g.fill()}}
  else{g.fillStyle='#04050c';g.fillRect(0,0,w,h);g.fillStyle='#fff';for(let i=0;i<60;i++)g.fillRect(hsh(i)*w,hsh(i+90)*h,1,1);g.fillStyle='#ffcc50';g.beginPath();g.arc(w/2,h/2,20,0,7);g.fill();
    [[40,'#9a8a7a',4,1.6],[62,'#e0b070',6,1.2],[86,'#4a8ae0',7,1],[110,'#d0603a',5,.8],[150,'#d8a870',13,.5],[185,'#e8d090',11,.4],[215,'#7ad0e0',8,.3]].forEach(([r,c,sz,sp],i)=>{g.strokeStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(w/2,h/2,r*1.9,r*.8,0,0,7);g.stroke();const a=t*sp+i*1.3;g.fillStyle=c;g.beginPath();g.arc(w/2+Math.cos(a)*r*1.9,h/2+Math.sin(a)*r*.8,sz*.6,0,7);g.fill()})}
  if(t<3.2){g.globalAlpha=Math.min(1,(3.2-t));g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,h*.4,w,h*.2);g.globalAlpha=Math.min(1,(3.2-t));g.fillStyle='#fff';g.textAlign='center';g.font='700 32px Spectral, serif';g.fillText(FILMS[k][0].toUpperCase(),w/2,h*.54);g.globalAlpha=1}}
drawFilm(cinG,CINW,CINH,0,-1);cinT.needsUpdate=true;
f4.upd.push((dt,t)=>{if(FS.on)FS.t+=dt;drawFilm(cinG,CINW,CINH,FS.on?FS.t:0,FS.on?FS.k:-1);cinT.needsUpdate=true;const tgt=FS.on?.12:1;f4L.forEach((l,i)=>{if(l.userData.b===undefined)l.userData.b=l.intensity;l.intensity+=(l.userData.b*tgt-l.intensity)*Math.min(1,dt*3)})});
f4.flush();
function playFilm(k){FS.on=true;FS.k=k;FS.t=0;if(typeof MUS!=='undefined')MUS.duck(.3);toast(`Now showing: ${FILMS[k][0]}. Sit back and enjoy.`,4)}
function stopFilm(){FS.on=false;if(typeof MUS!=='undefined')MUS.duck(1)}

/* ----- FLOOR 5 : PLANETARIUM ----- */
const f5=mkFloor(5,FNAME['5'],{floor:0x14161e,ceil:0x05060a,wall:0x0d0f16,trim:0x1a1d28,H:21,shine:20,lights:[[0,10,0,0x7a9aff,.35,36],[-22,6,-18,0xbcd4ff,.6,24],[22,6,-18,0xbcd4ff,.6,24],[0,6,19,0xbcd4ff,.5,24]]});
const CONS=[['Big Dipper',[[110,48],[117,52],[124,55],[130,57],[133,64],[140,70],[149,66]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[3,6]]],
['Orion',[[210,38],[216,40],[222,41],[218,52],[224,55],[213,63],[225,65],[236,50],[203,57]],[[0,1],[1,2],[0,3],[2,4],[3,5],[4,6],[3,4],[5,6],[3,8],[4,7]]],
['Cassiopeia',[[300,52],[308,60],[316,56],[323,64],[331,58]],[[0,1],[1,2],[2,3],[3,4]]],
['Cygnus',[[20,62],[28,66],[36,62],[28,56],[28,72]],[[0,1],[1,2],[1,3],[1,4]]],
['Scorpius',[[70,18],[76,24],[82,28],[86,20],[90,14],[96,10],[101,13],[106,19],[110,26]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8]]],
['Leo',[[170,50],[176,54],[182,58],[188,56],[184,50],[178,46],[194,48]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[4,6],[3,6]]],
['Lyra',[[250,60],[255,63],[258,58],[252,55],[256,53]],[[0,1],[1,2],[2,4],[3,4],[0,3]]],
['Southern Cross',[[330,30],[334,38],[338,28],[333,32],[334,24]],[[0,1],[2,4],[3,3]]]];
function skyTexture(){return canvasTex(2048,1024,(g,w,h)=>{g.fillStyle='#02030a';g.fillRect(0,0,w,h);const r=rng(99);const tilt=[.3,.8,.5],nm=Math.hypot(...tilt),n=tilt.map(v=>v/nm);
  for(let i=0;i<9000;i++){const z=r(),ph=r()*Math.PI*2,sT=Math.sqrt(1-z*z),d=[sT*Math.cos(ph),z,sT*Math.sin(ph)];const dd=d[0]*n[0]+d[1]*n[1]+d[2]*n[2],wgt=Math.exp(-Math.pow(dd/.22,2));if(r()<wgt*.65){g.fillStyle=`rgba(190,200,255,${.05+r()*.12})`;const x=ph/(Math.PI*2)*w,y=Math.acos(z)/Math.PI*h;g.fillRect(x,y,1.6,1.6)}}
  for(let i=0;i<2600;i++){const z=r(),ph=r()*Math.PI*2,x=ph/(Math.PI*2)*w,y=Math.acos(z)/Math.PI*h,b=Math.pow(r(),3);g.fillStyle=`rgba(${220+r()*35|0},${225+r()*30|0},255,${.25+b*.75})`;g.beginPath();g.arc(x,y,.5+b*1.7,0,7);g.fill()}
  CONS.forEach(c=>c[1].forEach(([az,alt])=>{const x=az/360*w,y=(90-alt)/180*h;g.fillStyle='#fff';g.beginPath();g.arc(x,y,2.2,0,7);g.fill()}))})}
function conTexture(){return canvasTex(2048,1024,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='rgba(120,190,255,.7)';g.lineWidth=1.6;g.fillStyle='rgba(170,215,255,.9)';g.font='600 22px Figtree, sans-serif';g.textAlign='center';
  CONS.forEach(c=>{const P=c[1].map(([az,alt])=>[az/360*w,(90-alt)/180*h]);c[2].forEach(([a,b])=>{g.beginPath();g.moveTo(...P[a]);g.lineTo(...P[b]);g.stroke()});g.fillText(c[0],P[0][0],P[0][1]-14)})})}
const skyGrp=new THREE.Group(),skyM=new THREE.Mesh(new THREE.SphereGeometry(17.5,48,32),new THREE.MeshBasicMaterial({map:skyTexture(),side:THREE.BackSide}));
const conM=new THREE.Mesh(new THREE.SphereGeometry(17.3,48,32),new THREE.MeshBasicMaterial({map:conTexture(),side:THREE.BackSide,transparent:true,depthWrite:false}));conM.visible=false;
skyGrp.add(skyM);skyGrp.add(conM);skyGrp.rotation.x=.7;const skyPivot=new THREE.Group();skyPivot.add(skyGrp);f5.g.add(skyPivot);
const domeShell=new THREE.Mesh(new THREE.SphereGeometry(18,48,24,Math.PI/2+.12,Math.PI*2-.24,0,Math.PI/2),new THREE.MeshPhongMaterial({color:0x171a24,shininess:30}));f5.g.add(domeShell);
const pfl=f5.mesh(new THREE.CircleGeometry(17.4,40),new THREE.MeshPhongMaterial({color:0x1a1c28,shininess:15}),0,.02,0);pfl.rotation.x=-Math.PI/2;
for(let i=0;i<40;i++){const a=i/40*Math.PI*2+Math.PI/2;const gap=Math.abs(Math.atan2(Math.sin(a-Math.PI/2),Math.cos(a-Math.PI/2)));if(gap<.18)continue;f5.colBox(Math.cos(a)*17.9,Math.sin(a)*17.9,2.4,2.4)}
f5.box(0x2a2c3a,0,.3,0,1.8,.6,1.8);f5.mesh(new THREE.SphereGeometry(.55,12,10),MC(0x3a3d50),0,1.1,0);f5.mesh(new THREE.SphereGeometry(.4,12,10),MC(0x50546a),0,1.9,0);f5.box(0x3a3d50,0,1.5,0,.18,1.2,.18);f5.colBox(0,0,2,2);f5.proxy('pconsole',0,1,0,2.4,2.4,2.4);
for(let i=0;i<14;i++){const a=i/14*Math.PI*2,x=Math.sin(a)*6.2,z=Math.cos(a)*6.2,yaw=Math.atan2(x,z);if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.0)continue;
  f5.box(0x2a3a5a,x,.35,z,.8,.5,1.1,yaw+Math.PI);f5.box(0x2a3a5a,x+Math.sin(yaw)*.5,.7,z+Math.cos(yaw)*.5,.8,.8,.15,yaw);
  if(i!==3&&i!==9)mkSeat(f5,x,z,yaw,{y:-.3,pitch:1.0,sx:Math.sin(a)*7.6,sz:Math.cos(a)*7.6});}
addNPC(f5,Math.sin(3/14*Math.PI*2)*6.2,Math.cos(3/14*Math.PI*2)*6.2,{seat:true,y:.5,yaw:Math.atan2(Math.sin(3/14*Math.PI*2),Math.cos(3/14*Math.PI*2))});
addNPC(f5,Math.sin(9/14*Math.PI*2)*6.2,Math.cos(9/14*Math.PI*2)*6.2,{seat:true,y:.5,yaw:Math.atan2(Math.sin(9/14*Math.PI*2),Math.cos(9/14*Math.PI*2))});
const PLN=[['Sun','Star',1.39e6,'#ffcf4a',1.6,'A star about 4.6 billion years old. It holds 99.86% of the mass of the solar system.'],['Mercury','Planet',4879,'#9a8f84',.3,'The smallest planet. A year lasts only 88 Earth days and there is almost no air.'],['Venus','Planet',12104,'#e6c27a',.5,'The hottest planet, around 465°C, with thick clouds. It turns backward and very slowly.'],['Earth','Planet',12742,'#3a78c8',.5,'The only place known to have life. Its surface is about 71% water.'],['Moon','Moon',3474,'#b8b8b8',.28,'About 384,400 km away. The same face always looks toward Earth.'],['Mars','Planet',6779,'#c0583a',.4,'Home to Olympus Mons, a volcano roughly 22 km tall. A year lasts 687 Earth days.'],['Jupiter','Planet',139820,'#d0a070',1.15,'The largest planet, with a storm called the Great Red Spot and more than ninety known moons.'],['Saturn','Planet',116460,'#e0cc90',1,'Famous for its rings of ice and rock. It is less dense than water.'],['Uranus','Planet',50724,'#8adbe0',.7,'An ice giant tipped almost onto its side, with an axis tilt of about 98°.'],['Neptune','Planet',49244,'#3a58d0',.7,'The windiest planet, with gusts above 2,000 km/h. A year lasts about 165 Earth years.']];
PLN.forEach((p,i)=>{const x=-27+i*6,z=-19.5;f5.box(0x2a2c3a,x,.4,z,.5,.8,.5);f5.mesh(new THREE.SphereGeometry(p[4],20,14),new THREE.MeshPhongMaterial({color:new THREE.Color(p[3]),emissive:new THREE.Color(p[3]).multiplyScalar(i?.08:.7),shininess:10}),x,1.1+p[4],z);
  if(p[0]==='Saturn'){const r=f5.mesh(new THREE.TorusGeometry(1.6,.12,4,32),MC(0xcdb77a),x,1.1+p[4],z);r.rotation.x=1.35}
  f5.sign(p[0],p[1],x,3.8,-21.75,2.2);f5.proxy('planet',x,1.6,z,2.6,2.6,1.4,{p:i});f5.colBox(x,z,.8,.8)});
f5.sign('PLANETARIUM','Lie back · look up',-13,6.5,19.5,6);
const PS={cons:false,spin:.01,lat:.7,meteor:false};
const MET=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.05),basic({color:0xffffff,transparent:true,opacity:0}));m.visible=false;skyPivot.add(m);return {m,t:-1,az:0,alt:0,dz:0,wait:Math.random()*6}});
f5.upd.push((dt,t)=>{skyGrp.rotation.y+=PS.spin*dt;skyGrp.rotation.x+=(PS.lat-skyGrp.rotation.x)*Math.min(1,dt*2);conM.visible=PS.cons;
  MET.forEach(o=>{if(o.t<0){o.wait-=dt;if(PS.meteor&&o.wait<=0){o.t=0;o.az=Math.random()*6.28;o.alt=.5+Math.random()*.8;o.dz=(Math.random()-.5)*.4;o.m.visible=true}return}
    o.t+=dt;o.az+=dt*.35;o.alt+=o.dz*dt-dt*.25;const r=17.1,c=Math.cos(o.alt);o.m.position.set(Math.sin(o.az)*c*r,Math.sin(o.alt)*r,Math.cos(o.az)*c*r);o.m.lookAt(0,0,0);o.m.rotateZ(-.8);o.m.material.opacity=Math.sin(Math.min(1,o.t/.9)*Math.PI);if(o.t>.9||o.alt<.05){o.t=-1;o.wait=2+Math.random()*7;o.m.visible=false}})});
f5.flush();

/* ----- FLOOR 6 : FINE ART GALLERY (original, generated) ----- */
const ART=[];
const ARTISTS=['M. Alder','J. Okafor','T. Valencia','R. Lindqvist','S. Haruka','D. Moreau','P. Vasquez','A. Novak','C. Idowu','L. Bergström','E. Marlowe','K. Tanaka'];
const ARTK=[
['Flow Field','Thousands of tiny currents trace a hidden wind across the canvas.',(g,w,h,r)=>{g.fillStyle='#10142a';g.fillRect(0,0,w,h);const hue=r()*360;for(let i=0;i<650;i++){let x=r()*w,y=r()*h;g.strokeStyle=`hsla(${hue+r()*70},75%,${55+r()*25}%,.55)`;g.lineWidth=1+r()*1.4;g.beginPath();g.moveTo(x,y);for(let s=0;s<40;s++){const a=Math.sin(x*.01+hue)*2+Math.cos(y*.012)*2;x+=Math.cos(a)*5;y+=Math.sin(a)*5;g.lineTo(x,y)}g.stroke()}}],
['Color Fields','Soft rectangles of colour hover on a quiet ground.',(g,w,h,r)=>{g.fillStyle=`hsl(${r()*360},25%,${20+r()*50}%)`;g.fillRect(0,0,w,h);for(let i=0;i<3;i++){g.fillStyle=`hsla(${r()*360},60%,${35+r()*30}%,.9)`;g.shadowColor='rgba(0,0,0,.25)';g.shadowBlur=30;g.fillRect(w*.1,h*(.08+i*.3),w*.8,h*.25)}g.shadowBlur=0}],
['Packed Circles','Circles pack the surface until no room remains.',(g,w,h,r)=>{g.fillStyle='#f0e8d8';g.fillRect(0,0,w,h);const cs=[];const hue=r()*360;for(let n=0;n<4000&&cs.length<180;n++){const x=r()*w,y=r()*h;let m=Math.min(x,y,w-x,h-y);cs.forEach(c=>{m=Math.min(m,Math.hypot(c[0]-x,c[1]-y)-c[2]-2)});if(m>5){cs.push([x,y,Math.min(m,70)]);g.fillStyle=`hsl(${hue+r()*90},${40+r()*40}%,${35+r()*35}%)`;g.beginPath();g.arc(x,y,Math.min(m,70),0,7);g.fill()}}}],
['Stripe Study','Vertical bars negotiate rhythm and rest.',(g,w,h,r)=>{let x=0;const hue=r()*360;while(x<w){const bw=6+r()*60;g.fillStyle=`hsl(${hue+r()*40},${30+r()*50}%,${25+r()*55}%)`;g.fillRect(x,0,bw,h);x+=bw}}],
['Wave Lines','Layered tides in a single colour family.',(g,w,h,r)=>{g.fillStyle='#fbf6ea';g.fillRect(0,0,w,h);const hue=r()*360,ph=r()*6;for(let j=0;j<34;j++){g.strokeStyle=`hsl(${hue},55%,${25+j*1.5}%)`;g.lineWidth=2;g.beginPath();for(let x=0;x<=w;x+=6){const y=h*.1+j*h*.025+Math.sin(x*.015+j*.2+ph)*h*.04+Math.sin(x*.04+ph)*h*.01;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}}],
['Constellation','Points connect into a map of nowhere.',(g,w,h,r)=>{g.fillStyle='#0c1020';g.fillRect(0,0,w,h);const p=[];for(let i=0;i<60;i++)p.push([r()*w,r()*h]);g.strokeStyle='rgba(255,220,150,.5)';p.forEach((a,i)=>{p.forEach((b,j)=>{if(j>i&&Math.hypot(a[0]-b[0],a[1]-b[1])<w*.14){g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}})});g.fillStyle='#ffe8b0';p.forEach(a=>{g.beginPath();g.arc(a[0],a[1],2+r()*3,0,7);g.fill()})}],
['Bauhaus Play','Triangles, circles and squares at play.',(g,w,h,r)=>{g.fillStyle='#efe6d0';g.fillRect(0,0,w,h);const C=['#d83a2a','#f0c030','#2a58b0','#1a1a1a','#3a8a5a'];for(let i=0;i<9;i++){g.fillStyle=C[Math.floor(r()*5)];const x=r()*w*.8,y=r()*h*.8,s=40+r()*140,t=r();g.beginPath();if(t<.33)g.arc(x+s/2,y+s/2,s/2,0,7);else if(t<.66)g.rect(x,y,s,s*.7);else{g.moveTo(x,y+s);g.lineTo(x+s/2,y);g.lineTo(x+s,y+s)}g.fill()}}],
['Grid Weave','A woven grid of colour and shadow.',(g,w,h,r)=>{g.fillStyle='#1a1a1a';g.fillRect(0,0,w,h);const n=14,cw=w/n,ch=h/n,hue=r()*360;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=`hsl(${hue+((i+j)%3)*40+r()*20},60%,${30+r()*40}%)`;g.fillRect(i*cw+2,j*ch+2,cw-4,ch-4)}}],
['Dune','Layered dunes under a single hot sun.',(g,w,h,r)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#f6c88a');gr.addColorStop(1,'#d27a4a');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#fff4d2';g.beginPath();g.arc(w*(.3+r()*.4),h*.28,w*.07,0,7);g.fill();for(let j=0;j<6;j++){g.fillStyle=`hsl(${18+j*4},${55-j*4}%,${50-j*7}%)`;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=8)g.lineTo(x,h*(.45+j*.09)+Math.sin(x*.012+j*2+r())*h*.05);g.lineTo(w,h);g.fill()}}],
['Spiral Garden','A single line spirals outward in colour.',(g,w,h,r)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);const hue=r()*360;g.lineWidth=3;for(let k=0;k<4;k++){g.strokeStyle=`hsl(${hue+k*40},80%,60%)`;g.beginPath();for(let a=0;a<60;a+=.05){const rr=a*w*.007+k*3,x=w/2+Math.cos(a+k*1.6)*rr,y=h/2+Math.sin(a+k*1.6)*rr;a?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}}],
['Pixel Sunset','A coarse grid remembers a sunset.',(g,w,h,r)=>{const n=24,cw=w/n,ch=h/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const t=j/n+(r()-.5)*.12;g.fillStyle=`hsl(${260-t*240},${70}%,${25+t*45}%)`;g.fillRect(i*cw,j*ch,cw+1,ch+1)}}],
['Ink Drift','Ink diffuses across a washed page.',(g,w,h,r)=>{g.fillStyle='#f4efe4';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){const x=r()*w,y=r()*h,rr=20+r()*120,gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,`rgba(${20+r()*40|0},${40+r()*60|0},${80+r()*90|0},.25)`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-rr,y-rr,rr*2,rr*2)}}]];
const ARTT=['Untitled Current','Quiet Hour','Seventeen Circles','Rest Between','Low Tide Count','Map of Nowhere','Afternoon Blocks','Loom','Heat Haze','Slow Bloom','Evening Pixels','Drift No. 4','After Rain','Corner Light','Counting Backward','The Long Way','Margin Notes','Still Water','Orange Study','Night Index','Hallway','Small Weather','Ledger of Light','Paper Garden'];
const ARTM=['Generated digital print','Algorithmic pigment study','Procedural canvas','Code on cotton paper','Digital ink on linen'];
const f6=mkFloor(6,FNAME['6'],{floor:0xcdb48a,ceil:0xf4f1ea,wall:0xf2eee4,trim:0xd8d2c2,H:6,shine:60,lights:[[-20,5.2,-14,0xfff4e0,.7,24],[0,5.2,-14,0xfff4e0,.7,24],[20,5.2,-14,0xfff4e0,.7,24],[-20,5.2,4,0xfff4e0,.7,24],[0,5.2,4,0xfff4e0,.7,24],[20,5.2,4,0xfff4e0,.7,24],[-10,5.2,16,0xfff4e0,.6,24]]});
f6.box(0xf2eee4,0,1.5,-8,32,3,.25);f6.colBox(0,-8,32,.4);f6.box(0xf2eee4,0,1.5,6,32,3,.25);f6.colBox(0,6,32,.4);
const WALLPOS=[];for(let i=0;i<7;i++)WALLPOS.push([-24+i*8,-21.9,0]);for(let i=0;i<4;i++)WALLPOS.push([-29.9,-14+i*9,Math.PI/2]);for(let i=0;i<4;i++)WALLPOS.push([-24+i*8,21.9,Math.PI]);
for(let i=0;i<5;i++)WALLPOS.push([-12+i*6,-8.14,Math.PI]);for(let i=0;i<4;i++)WALLPOS.push([-12+i*8,6.14,0]);
WALLPOS.slice(0,24).forEach((wp,i)=>{const k=ARTK[i%ARTK.length],seed=i*7+3,rr=rng(seed),w=2.3,h=1.7,ry=wp[2];
  const tex=canvasTex(512,384,(g,cw,ch)=>k[2](g,cw,ch,rng(seed)));const cx=wp[0],cz=wp[1],nx=Math.sin(ry),nz=Math.cos(ry);
  f6.box(0x2a2018,cx+nx*.03,2.2,cz+nz*.03,w+.2,h+.2,.05,ry);f6.plane(w,h,basic({map:tex}),cx+nx*.07,2.2,cz+nz*.07,ry);
  f6.box(0x222222,cx+nx*.06,1.05,cz+nz*.06,.7,.22,.03,ry);
  const pl=f6.plane(.62,.17,basic({map:canvasTex(256,70,(g,cw,ch)=>{g.fillStyle='#f8f4ea';g.fillRect(0,0,cw,ch);g.fillStyle='#222';g.font='700 18px Figtree, sans-serif';g.textAlign='center';g.fillText(ARTT[i],cw/2,28);g.font='14px Figtree, sans-serif';g.fillStyle='#555';g.fillText(ARTISTS[i%12],cw/2,52)})}),cx+nx*.085,1.05,cz+nz*.085,ry);
  f6.proxy('art',cx+nx*.4,2.1,cz+nz*.4,Math.abs(nz)>.5?w:1.2,h+.6,Math.abs(nx)>.5?w:1.2,{a:i});
  ART.push({i,seed,k:ARTK[i%ARTK.length],t:ARTT[i],by:ARTISTS[i%12],yr:2024+(i%3),med:ARTM[i%5]})});
const SCU=[['Knot of Hours','A twisting loop in polished steel.',x=>new THREE.TorusKnotGeometry(.5,.16,80,10),0xb0b8c8],['Stacked Moons','Five spheres in a careful balance.',null,0xe8e0d0],['Spiral Stair','Stacked blocks rotate toward the sky.',null,0x9a6a4a],['Open Ring','A thick circle, tilted to catch light.',x=>new THREE.TorusGeometry(.55,.14,12,40),0xd8a040],['Pale Pyramids','Three cones rise from a single base.',null,0xc8d8e0],['Cube Garden','Cubes, each with a different turn.',null,0x6a8a6a]];
SCU.forEach((s,i)=>{const x=-18+i*7.2,z=i%2?-14:13,top=1.1;f6.box(0xd0cbbd,x,.55,z,1.2,1.1,1.2);f6.colBox(x,z,1.2,1.2);const mat=new THREE.MeshPhongMaterial({color:s[3],shininess:90,specular:0x666666});
  if(s[2]){const m=f6.mesh(s[2](),mat,x,top+.8,z);if(i===0)f6.upd.push((dt)=>{m.rotation.y+=dt*.4;m.rotation.x+=dt*.2});else m.rotation.x=1.1}
  else if(i===1)for(let k=0;k<5;k++)f6.mesh(new THREE.SphereGeometry(.5-k*.07,16,12),mat,x,top+.45+k*.7,z);
  else if(i===2)for(let k=0;k<7;k++){const m=f6.mesh(new THREE.BoxGeometry(1,.22,.4),mat,x,top+.2+k*.28,z);m.rotation.y=k*.45}
  else if(i===4)[0,1,2].forEach(k=>f6.mesh(new THREE.ConeGeometry(.45-k*.1,1.2+k*.5,6),mat,x+(k-1)*.5,top+.7+k*.25,z));
  else for(let k=0;k<5;k++){const m=f6.mesh(new THREE.BoxGeometry(.5,.5,.5),mat,x+Math.sin(k*1.2)*.5,top+.4+k*.4,z+Math.cos(k*1.2)*.4);m.rotation.set(k*.5,k*.7,k*.3)}
  f6.proxy('sculpt',x,1.7,z,1.8,2.6,1.8,{s:i})});
[[-8,-4],[8,-4],[0,12]].forEach(([x,z])=>{f6.box(0x3a2f26,x,.4,z,2.4,.1,.7);f6.box(0x3a2f26,x-1.1,.2,z,.1,.4,.6);f6.box(0x3a2f26,x+1.1,.2,z,.1,.4,.6);f6.colBox(x,z,2.4,.7)});
f6.sign('FINE ART GALLERY','Original generated works · tap a frame',0,4.9,-21.8,7);
addNPC(f6,-8,-2.6,{yaw:0});addNPC(f6,14,0,{yaw:2});addNPC(f6,-2,14,{yaw:-1});
f6.flush();

/* ----- FLOOR 7 : COMPUTER LAB ----- */
const f7=mkFloor(7,FNAME['7'],{floor:0x8a8f98,ceil:0xe8ebef,wall:0xdfe3e8,trim:0x9aa0aa,H:5,shine:50,lights:[[-18,4.4,-14,0xf0f6ff,.75,24],[0,4.4,-14,0xf0f6ff,.75,24],[18,4.4,-14,0xf0f6ff,.75,24],[-18,4.4,2,0xf0f6ff,.75,24],[0,4.4,2,0xf0f6ff,.75,24],[18,4.4,2,0xf0f6ff,.75,24]]});
for(let r=0;r<4;r++)for(let c=0;c<4;c++){const bx=(c<2?-17:7)+(c%2)*10,bz=-12+r*6;
  f7.box(0xcfd4dc,bx,.75,bz,7,.07,1.1);f7.box(0x3a3f4a,bx-3.3,.37,bz,.08,.74,1);f7.box(0x3a3f4a,bx+3.3,.37,bz,.08,.74,1);f7.colBox(bx,bz,7,1.2);
  for(let k=0;k<4;k++){const mx=bx-2.55+k*1.7;f7.box(0x1b1d22,mx,1.2,bz-.25,.95,.6,.06);f7.box(['scrG','scrB','scrA'][(r+c+k)%3],mx,1.2,bz-.21,.85,.5,.01);f7.box(0x1b1d22,mx,.95,bz-.25,.12,.2,.1);f7.box(0x2a2d34,mx,.8,bz+.12,.6,.03,.2);chair3(f7,mx,bz+.9,Math.PI,0x3a4a6a)}
  f7.proxy('pc',bx,1.1,bz,7,1.4,1.6,{b:r*4+c})}
for(let i=0;i<6;i++){const x=10+i*2.1;f7.box(0x1f2228,x,1.1,-20.4,1.2,2.2,.8);f7.colBox(x,-20.4,1.2,.8)}
const LEDN=6*14,ledM=new THREE.InstancedMesh(geo1,new THREE.MeshBasicMaterial({color:0xffffff}),LEDN);const LC=[new THREE.Color(0x4aff8a),new THREE.Color(0xffb84a),new THREE.Color(0x4a9aff),new THREE.Color(0x222222)];
for(let i=0;i<6;i++)for(let j=0;j<14;j++){const n=i*14+j;V.set(10+i*2.1,.35+j*.15,-19.97);Q.identity();SV.set(.8,.04,.02);M4.compose(V,Q,SV);ledM.setMatrixAt(n,M4);ledM.setColorAt(n,LC[(n*7)%4])}
ledM.frustumCulled=false;f7.g.add(ledM);let ledT=0;f7.upd.push((dt)=>{ledT+=dt;if(ledT>.25){ledT=0;for(let n=0;n<LEDN;n++)if(Math.random()<.15){ledM.setColorAt(n,LC[Math.floor(Math.random()*4)])}ledM.instanceColor.needsUpdate=true}});
const PRT=[];[[-26,18],[-22,18]].forEach(([x,z],i)=>{f7.box(0x5a5f6a,x,.45,z,2,.9,1.2);f7.colBox(x,z,2,1.2);f7.box(0x20242c,x,1.4,z,1.5,1,1);f7.box(0xe08030,x,1.0,z,.4,.1,.4);const hd=f7.mesh(new THREE.BoxGeometry(.3,.15,.15),MC(0x30343c),x,1.4,z);f7.proxy('printer',x,1,z,2.2,1.6,1.4,{i});PRT.push({hd,x,z,sk:f7.mesh(new THREE.BoxGeometry(.35,.1,.35),MC(0xe08030),x,1.0,z)})});
f7.upd.push((dt,t)=>PRT.forEach((p,i)=>{p.hd.position.x=p.x+Math.sin(t*3+i)*.4;p.hd.position.z=p.z+Math.cos(t*2.3+i)*.3;const h=.1+((t*.05+i*.3)%1)*.45;p.sk.scale.y=h*10;p.sk.position.y=.95+h*.5}));
f7.box('white',0,2.5,21.8,10,2,.1);f7.box(0xb0b8c0,0,1.4,21.75,10.2,.1,.15);f7.sign('COMPUTER LAB','Terminals · servers · 3D printers',0,4.2,-21.8,7);
addNPC(f7,-2,-8.6,{yaw:Math.PI,seat:true,y:.45});addNPC(f7,14,0,{yaw:1});addNPC(f7,-14,10,{yaw:.3});
f7.flush();
