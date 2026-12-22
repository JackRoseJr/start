/* ================= PART 2C: GROUND ELEVATOR + FLOORS B1, 2, 3 ================= */
const GLASS=new THREE.MeshPhongMaterial({color:0x9fc4d8,transparent:true,opacity:.18,shininess:90,depthWrite:false});
MAT.scrG=basic({color:0x7fe0c0});MAT.scrB=basic({color:0x6aa8ff});MAT.scrA=basic({color:0xffb85c});MAT.led=basic({color:0x66ff99});
const RP=rng(4242),hexs=a=>a[Math.floor(RP()*a.length)];
const BPAL=[0x8a3b2e,0x2f5b45,0x24364f,0xb08a3a,0x6a4a7a,0x3a6a6a,0x7a2f3f,0x4a4a52];
function table3(f,x,z,w=3.2,d=1.1,h=.9,m='woodL'){f.box(m,x,h-.04,z,w,.08,d);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>f.box('woodD',x+a*(w/2-.1),h/2-.04,z+b*(d/2-.1),.1,h-.08,.1));f.colBox(x,z,w,d)}
function chair3(f,x,z,yaw=0,m=0x2f5b45){f.box(m,x,.45,z,.5,.08,.5,yaw);f.box(m,x+Math.sin(yaw+Math.PI)*.22*-1,.8,z+Math.cos(yaw)*.22*-1,.5,.7,.07,yaw);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>f.box('dark',x+a*.2,.22,z+b*.2,.05,.44,.05))}
function mkSeat(f,x,z,yaw,o={}){return f.proxy('seat',x,.7,z,.9,1.2,.9,{c:Object.assign({x,z,yaw,sx:x,sz:z+.9,y:0,pitch:-.12,fl:f.id},o)})}
function shelfBlock(f,x,z,len,h=2.6,axis='x'){const sx=axis==='x'?len:.7,sz=axis==='x'?.7:len;f.box('woodD',x,h/2,z,sx,h,sz);
  for(let L=0;L<4;L++){const n=Math.floor(len/1.2);for(let k=0;k<n;k++){const bx=axis==='x'?x-len/2+.6+k*1.2:x,bz=axis==='x'?z:z-len/2+.6+k*1.2;f.box(hexs(BPAL),bx,.5+L*.6,bz+(axis==='x'?.33:0),axis==='x'?1:.04,.4,axis==='x'?.04:1)}}
  f.colBox(x,z,sx,sz)}

/* ----- GROUND FLOOR: add the elevator to the existing library ----- */
const fG=mkFloor(1,FNAME['1'],{group:g1,shell:false});buildElevator(fG);fG.flush();

/* ----- BASEMENT 1 : ARCHIVES ----- */
const ARCH1=[
['Charter ledger','A founding ledger, a copy of the first page signed by the early trustees of Hollowbrook. The ink has turned the colour of tea.'],
['Weather almanac','A hand-annotated almanac. Its margins hold decades of notes on frost dates, rainfall and one very large cabbage.'],
['Brass orrery','A tabletop model of the solar system with a crank. Donated by a retired surveyor who said it was “for the children and the curious”.'],
['First card drawer','The original drawer from the first card catalog. Cards are filed by hand and a few are still warm from the lamp.'],
['Reader’s ledger','A visitors’ book. Early entries list reasons for coming: “to dry out”, “to be quiet”, “to find my sister’s thesis”.'],
['Pressed-leaf bookmarks','Dozens of leaves pressed into thin cards, each marking a page in a book that has long since been returned.'],
['Portable typewriter','A grey portable with one sticky key, the letter “e”. Several late-night essays were typed on it. Please do not press the keys.'],
['Stamp collection','Round rubber date stamps, one for each year the library has been open. The ink pad is still faintly blue.']];
const f1=mkFloor(-1,FNAME['-1'],{floor:0x2b2420,ceil:0x161210,wall:0x2f2620,trim:0x3a2c20,H:6,shine:30,lights:[[-20,5,-12,0xffd9a0,.7,22],[0,5,-12,0xffd9a0,.7,22],[20,5,-12,0xffd9a0,.7,22],[-20,5,6,0xffd9a0,.7,22],[0,5,6,0xffd9a0,.7,22],[20,5,6,0xffd9a0,.6,22]]});
[-17,-12,-7].forEach(z=>{shelfBlock(f1,-16,z,20,3);shelfBlock(f1,16,z,20,3)});
ARCH1.forEach((a,i)=>{const x=-21+i*6,z=5;f1.box('woodD',x,.45,z,1.3,.9,.8);f1.mesh(new THREE.BoxGeometry(1.25,.85,.75),GLASS,x,1.35,z);f1.colBox(x,z,1.3,.8);
  const t=i%4;if(t===0){f1.box('white',x,.95,z,.7,.06,.5);f1.box('leather',x,1.0,z,.66,.04,.46)}else if(t===1){f1.box(0xb09050,x,1.0,z,.6,.12,.4);f1.box(0xece5d2,x,1.07,z,.5,.03,.3)}else if(t===2){f1.box('brass',x,1.3,z,.12,.7,.12);f1.box('brass',x,1.25,z,.7,.04,.04);f1.box('brass',x,1.4,z,.04,.04,.7)}else{f1.box(0x5a4a3a,x,1.05,z,.5,.25,.35)}
  f1.plane(.9,.28,basic({map:canvasTex(256,80,(g,w,h)=>{g.fillStyle='#17110c';g.fillRect(0,0,w,h);g.fillStyle='#ecd18c';g.font='700 22px Figtree, sans-serif';g.textAlign='center';g.fillText(a[0],w/2,34);g.fillStyle='#bba98a';g.font='15px Figtree, sans-serif';g.fillText('Special collection '+(i+1)+' of 8',w/2,60)})}),x,.55,z+.41);
  f1.proxy('display',x,1,z,1.5,1.4,1.1,{k:i})});
table3(f1,0,15,5,1.4);for(let i=0;i<4;i++){chair3(f1,-1.6+i*1.1,16.2,Math.PI,0x24364f);chair3(f1,-1.6+i*1.1,13.8,0,0x24364f)}
f1.box('brass',0,1.2,15,.1,.5,.1);f1.box('leaf',0,1.55,15,.5,.25,.5);
f1.sign('ARCHIVES','Special collections · handle with care',0,4.1,-21.8,7);
f1.box('woodD',-26,.8,18,1.4,1.6,.9);f1.colBox(-26,18,1.4,.9);f1.proxy('arch',-26,1.1,18,1.7,2,1.2);
addNPC(f1,-12,10,{yaw:.5});addNPC(f1,-3.4,15,{seat:true,y:.45,yaw:0});addNPC(f1,22,-3,{yaw:-1.8});
f1.flush();

/* ----- FLOOR 2 : QUIET STUDY ----- */
const f2=mkFloor(2,FNAME['2'],{floor:0x4a3a2c,ceil:0x2f241a,wall:0x3a4a42,trim:0x2a1e15,H:5.5,lights:[[-20,4.8,-12,0xffe0b0,.6,22],[-5,4.8,-12,0xffe0b0,.6,22],[10,4.8,-12,0xffe0b0,.6,22],[-20,4.8,6,0xffe0b0,.6,22],[-5,4.8,6,0xffe0b0,.6,22],[10,4.8,6,0xffe0b0,.6,22],[22,4.8,-4,0xffe0b0,.5,22]]});
const f2occ=new Set([2,9,16,21]);
for(let r=0;r<3;r++)for(let c=0;c<8;c++){const x=-24+c*4.4,z=-14+r*5.5,i=r*8+c;
  f2.box('woodL',x,.8,z,1.5,.07,.75);f2.box('woodD',x-.7,.4,z,.07,.8,.7);f2.box('woodD',x+.7,.4,z,.07,.8,.7);f2.box('wall',x,1.4,z-.38,1.5,1.2,.06);f2.box('wall',x-.76,1.2,z-.1,.06,.8,.7);f2.box('wall',x+.76,1.2,z-.1,.06,.8,.7);
  f2.box(0x2f8f5a,x+.45,.9,z-.15,.18,.18,.18);f2.colBox(x,z-.1,1.6,.9);
  if(f2occ.has(i)){addNPC(f2,x,z+.6,{seat:true,y:.45,yaw:Math.PI})}else{chair3(f2,x,z+.6,Math.PI,0x2f5b45);mkSeat(f2,x,z+.6,0,{sz:z+1.7,y:0,pitch:-.35})}}
// group rooms
for(let i=0;i<3;i++){const x=-18+i*8,z=15;f2.box('trim',x-3,1.4,z,.08,2.8,5);f2.box('trim',x+3,1.4,z,.08,2.8,5);f2.box('trim',x,1.4,z-2.5,6,2.8,.08);f2.mesh(new THREE.BoxGeometry(6,2.4,.04),GLASS,x,1.4,z+2.5);
  table3(f2,x,z,2.6,1.2,.8);for(let k=0;k<4;k++)chair3(f2,x-1+k*.66,z+(k%2?.9:-.9),k%2?Math.PI:0,0x3a6a6a);f2.box('white',x,1.6,z-2.44,2.6,1.2,.05)}
f2.sign('GROUP ROOMS','Whisper-level conversation only',-14,3.6,12.4,5);
// lounge + tea counter
[[-26,-1],[-26,2.5],[-26,6]].forEach(([x,z])=>{f2.box(0x7a4a3a,x,.35,z,1.3,.5,2.2);f2.box(0x7a4a3a,x-.5,.7,z,.3,.5,2.2);f2.colBox(x,z,1.3,2.2)});
f2.box(0x3a2a4a,-23.5,.02,2.5,2,.04,3.2);
f2.box('woodD',12,.55,-19,6,1.1,1.2);f2.box('brass',12,1.15,-19,6.1,.06,1.3);f2.colBox(12,-19,6,1.2);f2.box('dark',10.5,1.4,-19,.5,.5,.4);f2.box(0xdddddd,13.5,1.3,-19,.4,.3,.4);
f2.proxy('cafe',12,1.3,-19,6,1.6,1.8);f2.sign('TEA & QUIET','Cups stay at the counter',12,3.4,-21.75,4);
shelfBlock(f2,-28.5,-17,10,3,'z');shelfBlock(f2,-28.5,16,8,3,'z');
f2.sign('QUIET STUDY','Phones silent · whispers only',0,3.9,-21.8,6);
addNPC(f2,-26,16,{yaw:1.2});addNPC(f2,6,16,{yaw:-.5});addNPC(f2,14,-14,{yaw:.3});
f2.flush();

/* ----- FLOOR 3 : GAMES & MEDIA ----- */
const STN=[
['DVD','Digital Versatile Disc',1997,'Sony, Philips, Toshiba, Panasonic','media','A 12 cm disc holding about 4.7 GB on a single layer. Movies on DVD brought crisp video, menus and chapters.',['#12182c','#3b6fb0','#e8d9a8','#ffffff'],0xdcdcdc,[160,120]],
['CD','Compact Disc',1982,'Sony and Philips','media','Digital audio on a shiny disc: about 74–80 minutes of music with no tape hiss.',['#1a1a24','#c9a24a','#7fd6e8','#ffffff'],0xc9c9d0,[160,120]],
['Cassette','Compact Cassette',1963,'Philips','media','Magnetic tape in a pocket-sized case. The Walkman (1979) put it in everyone’s headphones; mixtapes were love letters.',['#2a1c10','#d9a25a','#b0462f','#f2e3c2'],0x3a3a3a,[160,120]],
['Atari 2600','Atari Video Computer System',1977,'Atari','game','Wood-grain panel, joystick, cartridges. A simple chip drew the whole screen one line at a time.',['#000000','#d84a2a','#2a8ae0','#f0d030'],0x2a2018,[160,192]],
['NES','Nintendo Entertainment System',1985,'Nintendo','game','The Famicom’s Western cousin. A cartridge slot, a plus-shaped D-pad and the revival of home video games.',['#000000','#b82818','#fca044','#fcfcfc'],0xb8b8b0,[256,240]],
['SNES','Super Nintendo',1991,'Nintendo','game','A 16-bit machine with brighter colours, richer sound and the shoulder buttons that changed controllers.',['#18142a','#5a4fc0','#d8c8f0','#f8f0a0'],0xc4c0cc,[256,224]],
['Game Boy','Game Boy',1989,'Nintendo','game','A pocket console with a four-shade green screen and a battery life measured in weeks of boredom.',['#0f380f','#306230','#8bac0f','#9bbc0f'],0xb4b0a0,[160,144]],
['GBA','Game Boy Advance',2001,'Nintendo','game','A 32-bit handheld with a landscape screen and shoulder buttons. It ran new games and a huge catalog of SNES ports.',['#1a1030','#5a38c0','#e070d0','#f8e0f8'],0x6a4fa8,[240,160]],
['N64','Nintendo 64',1996,'Nintendo','game','Cartridges, four controller ports and a three-pronged controller with an analog stick for real 3D movement.',['#101018','#2a60c0','#e03a30','#f0d040'],0x3a3a42,[320,240]],
['PlayStation','Sony PlayStation',1994,'Sony','game','Games on CD-ROM, polygon 3D and a gray box that sat under many televisions for a decade.',['#14141c','#8a8a98','#d0d0e0','#3a60d0'],0x9a9aa0,[320,240]],
['Genesis','Sega Genesis / Mega Drive',1989,'Sega','game','A 16-bit black box with a fast processor, a distinctive chime at startup and a three-button pad.',['#080810','#2060d0','#e03030','#f0e040'],0x161620,[320,224]],
['Saturn','Sega Saturn',1994,'Sega','game','Dual processors made it powerful and tricky. A cult classic with 2D fighters and strong arcade ports.',['#101018','#6a6a78','#d84a4a','#e8e8f0'],0x6a6a74,[320,224]],
['Dreamcast','Sega Dreamcast',1998,'Sega','game','A white box with a built-in modem and the VMU, a controller memory card with its own tiny screen.',['#101828','#2a8ae0','#f07830','#fcfcfc'],0xe8e8ea,[320,240]],
['Game Gear','Sega Game Gear',1990,'Sega','game','A colour handheld with a backlit screen, big and bright and very hungry for batteries.',['#101010','#20a0d0','#e04040','#f0e060'],0x1a1a1e,[160,144]],
['PlayStation 2','Sony PlayStation 2',2000,'Sony','game','The best-selling home console of all time. It played DVDs and a library of thousands of games.',['#08080c','#2848a8','#6a80e0','#f0f0ff'],0x15151a,[320,240]],
['Xbox','Microsoft Xbox',2001,'Microsoft','game','A big black box with an internal hard drive and built-in Ethernet, a very early step toward online console play.',['#0a1008','#3a9a30','#9ae070','#e8ffe0'],0x16181a,[320,240]]];
const STNPOS=STN.map((s,i)=>({x:-21+(i%4)*14,z:-15+Math.floor(i/4)*9}));
const f3=mkFloor(3,FNAME['3'],{floor:0x1c1626,ceil:0x0c0a12,wall:0x241a36,trim:0x3a2a50,H:5.5,shine:45,lights:[[-14,4.6,-12,0xd0b0ff,.65,24],[14,4.6,-12,0xd0b0ff,.65,24],[-14,4.6,0,0xffc080,.65,24],[14,4.6,0,0xffc080,.65,24],[-14,4.6,9,0xb0d8ff,.65,24],[14,4.6,9,0xb0d8ff,.65,24]]});
function stationArt(s,i,stn){return canvasTex(256,192,(g,w,h)=>{const P4=s[6],px=Math.max(4,Math.round(w/(s[8][0]/4)));g.fillStyle=P4[0];g.fillRect(0,0,w,h);const r=rng(i*31+5);
  if(s[4]==='media'){g.fillStyle=P4[1];g.fillRect(0,h*.62,w,h*.38);g.fillStyle=P4[2];g.font='700 28px Figtree, sans-serif';g.textAlign='center';g.fillText(s[0].toUpperCase(),w/2,h*.4);g.fillStyle=P4[3];g.font='14px Figtree, sans-serif';g.fillText(s[1],w/2,h*.55);return}
  for(let y=0;y<h;y+=px)for(let x=0;x<w;x+=px){const hh=h*.62+Math.sin(x*.04+i)*10+Math.sin(x*.11)*5;if(y>hh){g.fillStyle=P4[(((x/px)+(y/px))&1)?1:2];g.fillRect(x,y,px,px)}}
  for(let k=0;k<5;k++){g.fillStyle=P4[3];g.fillRect(Math.floor(r()*w/px)*px,Math.floor(r()*h*.4/px)*px,px,px)}
  g.fillStyle=P4[3];g.fillRect(w*.3,h*.5,px*3,px*4);g.fillStyle=P4[2];g.fillRect(w*.3,h*.5-px,px*3,px);g.fillRect(w*.62,h*.58,px*2,px*2)})}
STN.forEach((s,i)=>{const {x,z}=STNPOS[i],cc=s[7],kind=s[4];
  table3(f3,x,z,3.2,1.1,.9,'woodD');f3.colBox(x,z-.7,2.2,1.4);
  f3.box(0x2a2a30,x,.25,z-1.0,1.8,.5,.6);f3.box(0x1a1a1c,x,1.05,z-1.1,1.5,1.1,.8);f3.box(0x0e0e10,x,1.05,z-1.0,1.35,.95,.6);
  f3.plane(1.2,.9,basic({map:stationArt(s,i)}),x,1.08,z-.69);
  f3.sign(s[0],`${s[2]} · ${s[3]}`,x,2.5,z-1.15,2.4);f3.box('dark',x,1.9,z-1.15,.05,.7,.05);
  const T=.94;
  const B=(dx,dy,dz,sx,sy,sz,c)=>f3.box(c,x+dx,T+dy,z+dz,sx,sy,sz);
  if(s[0]==='Atari 2600'){B(0,.08,0,.9,.14,.55,cc);B(0,.16,.1,.7,.02,.3,0x6a4a2a);for(let k=0;k<4;k++)B(-.3+k*.2,.17,-.2,.08,.04,.06,0xcccccc)}
  else if(s[0]==='NES'){B(0,.08,0,.85,.16,.55,cc);B(0,.19,0,.6,.06,.4,0x1a1a1a);B(.1,.12,.28,.3,.02,.02,0xb8281a);B(-.25,.14,.15,.2,.1,.02,0x333333)}
  else if(s[0]==='SNES'){B(0,.07,0,.85,.12,.5,cc);B(0,.15,0,.4,.06,.3,0x8a8aa0);B(.3,.15,.12,.1,.04,.1,0x8a50c0);B(.22,.15,.2,.1,.04,.1,0x4a9a60)}
  else if(s[0]==='Game Boy'){B(.9,.04,0,.5,.07,.8,cc);B(.9,.1,-.12,.34,.01,.3,0x9bbc0f);B(.8,.1,.22,.12,.02,.04,0x303030);B(1,.1,.24,.06,.02,.06,0xa02060)}
  else if(s[0]==='GBA'){B(.9,.04,0,.85,.06,.5,cc);B(.9,.08,0,.34,.01,.24,0x8bac0f);B(.58,.08,0,.18,.02,.04,0x303030);B(1.25,.08,.1,.06,.02,.06,0x303030)}
  else if(s[0]==='N64'){B(0,.1,0,.75,.2,.7,cc);B(0,.25,0,.4,.1,.35,0x2a2a30);B(.2,.15,.35,.2,.03,.02,0xcc3030);B(-.2,.15,.35,.2,.03,.02,0x2a8030)}
  else if(s[0]==='PlayStation'){B(0,.08,0,.9,.16,.8,cc);f3.mesh(new THREE.CylinderGeometry(.22,.22,.02,16),MC(0x3a3a40),x,T+.18,z)}
  else if(s[0]==='Genesis'){B(0,.08,0,.85,.16,.7,cc);f3.mesh(new THREE.CylinderGeometry(.24,.24,.04,16),MC(0x050505),x-.1,T+.18,z);B(.35,.14,.2,.1,.02,.08,0xcc2020)}
  else if(s[0]==='Saturn'){B(0,.07,0,.9,.14,.7,cc);B(.1,.16,0,.5,.05,.3,0x4a4a54);B(-.3,.15,.2,.08,.03,.05,0xcc3030)}
  else if(s[0]==='Dreamcast'){B(0,.08,0,.9,.16,.85,cc);f3.mesh(new THREE.CylinderGeometry(.25,.25,.04,16),MC(0xcccccc),x,T+.18,z);B(-.2,.17,.35,.14,.02,.04,0xe07a30)}
  else if(s[0]==='Game Gear'){B(.9,.04,0,.9,.07,.45,cc);B(.9,.09,0,.34,.01,.22,0x2a5a7a)}
  else if(s[0]==='PlayStation 2'){B(0,.28,0,.32,.56,.8,cc);B(0,.57,.1,.24,.02,.5,0x2848a8)}
  else if(s[0]==='Xbox'){B(0,.1,0,.9,.2,.75,cc);f3.mesh(new THREE.CylinderGeometry(.2,.2,.02,5),MC(0x3a9a30),x,T+.21,z)}
  else if(s[0]==='DVD'){B(0,.04,0,.85,.08,.45,0x22222a);for(let k=0;k<4;k++)B(-.5+k*.3,.1,.4,.26,.02,.26,[0x2a60b0,0xb03030,0x30a050,0xc0a030][k])}
  else if(s[0]==='CD'){B(0,.05,0,.8,.1,.5,0x2a2a30);f3.mesh(new THREE.CylinderGeometry(.17,.17,.01,18),MC(0xc8c8d0),x,T+.11,z);for(let k=0;k<5;k++)B(-.7+k*.18,.07,.4,.14,.14,.01,hexs(BPAL))}
  else if(s[0]==='Cassette'){B(0,.05,0,.8,.1,.45,0x3a3a3a);B(0,.12,.05,.5,.04,.34,0x1a1a1a);for(let k=0;k<5;k++)B(-.6+k*.3,.08,.45,.26,.04,.17,hexs(BPAL))}
  if(kind==='game'){B(-1.1,.03,.28,.28,.05,.18,0x303038);B(-1.1,.06,.2,.06,.02,.06,0xdd2020);B(-.7,.03,.4,.28,.05,.18,0x303038);for(let k=0;k<3;k++)B(1.1,.04+k*.0,-.3+k*.22,.28,.05,.2,hexs(BPAL))}
  f3.proxy('station',x,1,z-.3,3.2,1.8,1.8,{i});
});
// media shelves along the walls
for(let k=0;k<3;k++){shelfBlock(f3,-29.2,-12+k*10,8,3,'z')}
f3.sign('GAMES & MEDIA','Cartridges · discs · tapes · 16 stations',0,3.8,-21.8,7);
f3.box(0x2a1a40,0,.02,16,12,.04,5);f3.box(0x6a3a90,-4,.45,17,2.2,.9,1.6);f3.box(0x6a3a90,4,.45,17,2.2,.9,1.6);f3.colBox(-4,17,2.2,1.6);f3.colBox(4,17,2.2,1.6);
addNPC(f3,-13.4,-8,{yaw:2.8});addNPC(f3,0,6,{yaw:0});addNPC(f3,13,-1.4,{yaw:-2.5});
f3.flush();
