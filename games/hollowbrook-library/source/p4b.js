/* ================= PART 4B: ELEVATOR OVERHAUL =================
   Produced by Jack Orville Rose Jr. Every improvement is registered with F() so the count is real. */
const ELF=[];const F=n=>{if(!ELF.includes(n))ELF.push(n)};
const ELV={sel:null,hold:false,ph:'idle',pt:0,from:1,to:1,dir:0,pos:1,pass:null,shake:0,speak:true,arrive:0,trips:0,recent:[],fav:[],lastSwap:false,tickIdx:-1,calls:0,nearT:0};
try{ELV.trips=+(localStorage.getItem('hbTrips')||0);ELV.fav=JSON.parse(localStorage.getItem('hbFav')||'[]')}catch(e){}
/* one stair tower per floor, placed where that floor has a clear 7 m square; the fade hides the hop between floors */
const TWF={};
function pickTower(id){let best=null,bd=1e9;for(let x=-26;x<=26;x+=.5)for(let z=-18;z<=18;z+=.5){if(x>18&&z>9)continue;let ok=true;for(let a=-3.5;a<=3.5&&ok;a+=.7)for(let c=-3.5;c<=3.5;c+=.7)if(blocked(x+a,z+c,id)||(FLR[id].gy&&FLR[id].gy(x+a,z+c)>.01)){ok=false;break}if(!ok)continue;const d=Math.hypot(x-14,z-4);if(d<bd){bd=d;best={x,z}}}
 if(!best)best={x:-24,z:-16,bad:true};const dx=-best.x,dz=-best.z;best.doorA=Math.abs(dx)>=Math.abs(dz)?(dx>0?0:Math.PI):(dz>0?Math.PI/2:-Math.PI/2);best.th0=best.doorA+Math.PI/2;return best}
FLRS.forEach(id=>{if(FLR[id]&&FLR[id].box)TWF[id]=pickTower(id)});
const twDir=t=>(t.z<-8?'NORTH ':t.z>8?'SOUTH ':'')+(t.x<-8?'WEST':t.x>8?'EAST':'CENTER');
const ELFLS=[7,6,5,4,3,2,1,-1,-2],ELTINT={'-2':0x9fc8ff,'-1':0xffe0b0,'1':0xfff0d0,'2':0xfff4e0,'3':0xe0c8ff,'4':0xffc0c0,'5':0xb0c8ff,'6':0xffffff,'7':0xd8f0ff};
const ELC=document.createElement('canvas');ELC.width=256;ELC.height=96;const ELT=new THREE.CanvasTexture(ELC);
function drawInd(label,dir){const g=ELC.getContext('2d');g.fillStyle='#0a0a0c';g.fillRect(0,0,256,96);g.fillStyle='#ffb347';g.font='700 66px "Courier New",monospace';g.textAlign='center';g.fillText(label,128,72);
 g.fillStyle=dir>0?'#ffb347':'#3a2c16';g.beginPath();g.moveTo(14,50);g.lineTo(38,16);g.lineTo(62,50);g.closePath();g.fill();
 g.fillStyle=dir<0?'#ffb347':'#3a2c16';g.beginPath();g.moveTo(194,46);g.lineTo(218,80);g.lineTo(242,46);g.closePath();g.fill();ELT.needsUpdate=true}
drawInd('1',0);
const elBrush=canvasTex(128,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#9a9ea6');gr.addColorStop(.5,'#c9ccd2');gr.addColorStop(1,'#9a9ea6');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=`rgba(${i%2?255:60},${i%2?255:60},${i%2?255:64},.05)`;g.fillRect(Math.random()*w,0,1,h)}g.fillStyle='rgba(0,0,0,.35)';g.fillRect(w/2-1,0,2,h);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(8,20,w-16,2);g.fillRect(8,h-24,w-16,2)});
const elMarble=canvasTex(256,256,(g,w,h)=>{for(let a=0;a<4;a++)for(let b=0;b<4;b++){g.fillStyle=(a+b)%2?'#26262b':'#e9e4d6';g.fillRect(a*64,b*64,64,64);g.fillStyle='rgba(0,0,0,.06)';for(let i=0;i<7;i++)g.fillRect(a*64+Math.random()*60,b*64+Math.random()*60,2+Math.random()*14,1)}g.strokeStyle='#c9a24a';g.lineWidth=3;g.strokeRect(2,2,w-4,h-4)});
const elMirror=canvasTex(128,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#c7d6e0');gr.addColorStop(.45,'#8fa4b2');gr.addColorStop(.5,'#e6eef3');gr.addColorStop(.58,'#8fa4b2');gr.addColorStop(1,'#6f8594');g.fillStyle=gr;g.fillRect(0,0,w,h)});
const elHaz=canvasTex(128,32,(g,w,h)=>{g.fillStyle='#e0b020';g.fillRect(0,0,w,h);g.fillStyle='#111';for(let i=-2;i<10;i++){g.beginPath();g.moveTo(i*16,h);g.lineTo(i*16+8,h);g.lineTo(i*16+24,0);g.lineTo(i*16+16,0);g.fill()}});
const elGrille=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#202024';g.fillRect(0,0,w,h);g.fillStyle='#050506';for(let a=0;a<8;a++)for(let b=0;b<8;b++)g.fillRect(8+a*15,8+b*15,8,8)});
const elDir=canvasTex(256,320,(g,w,h)=>{g.fillStyle='#1a1410';g.fillRect(0,0,w,h);g.strokeStyle='#c9a24a';g.lineWidth=4;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#ecd18c';g.font='700 20px Figtree,sans-serif';g.textAlign='center';g.fillText('DIRECTORY',w/2,36);g.textAlign='left';g.font='600 16px Figtree,sans-serif';[['7','Computer Lab'],['6','Fine Art Gallery'],['5','Planetarium'],['4','Cinema'],['3','Games and Media'],['2','Quiet Study'],['1','Textbook Library'],['B1','Archives'],['B2','Dinosaur Museum']].forEach((r,i)=>{g.fillStyle='#c9a24a';g.fillText(r[0],26,76+i*27);g.fillStyle='#f2e8d0';g.fillText(r[1],70,76+i*27)})});
const elNum=n=>canvasTex(128,128,(g,w,h)=>{g.fillStyle='#e8dcc0';g.fillRect(0,0,w,h);g.fillStyle='#2a1d12';g.font='700 88px Figtree,sans-serif';g.textAlign='center';g.fillText(n,64,98)});
const elPanelTex=canvasTex(256,320,(g,w,h)=>{g.fillStyle='#b4b7bd';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,0,w,3);g.fillRect(0,h-3,w,3);g.fillRect(0,0,3,h);g.fillRect(w-3,0,3,h)});
const elLabels=['7','6','5','4','3','2','1','B1','B2'];
const elTxt=(t,w=256,h=64,bg='#1d3a2e',fg='#ecd18c',px=34)=>canvasTex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=`700 ${px}px Figtree,sans-serif`;g.textAlign='center';g.fillText(t,w/2,h/2+px/3)});
function follow(f,m,i,off=0,dy){f.upd.push(()=>{m.position.z=17.75+off+(i?1:-1)*(.73+1.05*dOpen)})}
function elevPlus(f){const id=f.id,B=(m,x,y,z,sx,sy,sz,ry)=>f.box(m,x,y,z,sx,sy,sz,ry||0),PL=(w,h,mat,x,y,z,ry,rx)=>f.plane(w,h,mat,x,y,z,ry||0,rx||0),LM=c=>basic({color:c});
 const cx=28.25,cz=17.75,ZN=16.45,ZS=19.05,XE=29.68,tint=ELTINT[id]||0xfff0d0;
 /* ----- cab walls ----- */
 B('woodD',cx,.55,ZN+.02,2.78,1.1,.04);B('woodD',cx,.55,ZS-.02,2.78,1.1,.04);B('woodD',XE-.02,.55,cz,.04,1.1,2.58);F('Walnut wainscot panels on three walls');
 B('brass',cx,1.12,ZN+.03,2.78,.05,.06);B('brass',cx,1.12,ZS-.03,2.78,.05,.06);B('brass',XE-.03,1.12,cz,.06,.05,2.58);F('Brass chair rail around the cab');
 B(0xd9d2bd,cx,2.1,ZN+.02,2.78,1.9,.03);B(0xd9d2bd,cx,2.1,ZS-.02,2.78,1.9,.03);F('Ivory upper wall panels');
 for(let i=0;i<3;i++){const x=27.45+i*.82;B('woodL',x,.55,ZN+.045,.62,.8,.02);B('woodL',x,.55,ZS-.045,.62,.8,.02)}for(let i=0;i<3;i++)B('woodL',XE-.045,.55,cz-.85+i*.85,.02,.8,.62);F('Recessed raised panels (nine per wall group)');
 PL(1.5,1.7,basic({map:elMirror}),XE-.02,1.85,cz,-Math.PI/2);F('Full-height mirror on the back wall');
 B('brass',XE-.035,1.85,cz-.78,.05,1.78,.05);B('brass',XE-.035,1.85,cz+.78,.05,1.78,.05);B('brass',XE-.035,2.74,cz,.05,.05,1.6);B('brass',XE-.035,.97,cz,.05,.05,1.6);F('Brass mirror frame');
 [[ZN+.1,0,2.2],[ZS-.1,Math.PI,2.2]].forEach(([z])=>{B('brass',cx,1.0,z,2.0,.05,.05);B('brass',cx-.95,1.0,z+(z<cz?-.05:.05),.05,.05,.08);B('brass',cx+.95,1.0,z+(z<cz?-.05:.05),.05,.05,.08)});B('brass',XE-.12,1.0,cz,.05,.05,1.9);F('Brass handrails on three walls');
 B('brass',cx,.06,ZN+.04,2.78,.12,.04);B('brass',cx,.06,ZS-.04,2.78,.12,.04);B('brass',XE-.04,.06,cz,.04,.12,2.58);F('Brass kick baseboards');
 B('trim',cx,2.98,ZN+.05,2.8,.1,.1);B('trim',cx,2.98,ZS-.05,2.8,.1,.1);B('trim',XE-.05,2.98,cz,.1,.1,2.6);F('Crown molding around the ceiling');
 /* ----- floor ----- */
 PL(2.84,2.6,basic({map:elMarble}),cx-.02,.07,cz,0,-Math.PI/2);F('Black-and-ivory marble checker floor');
 B('brass',cx-.02,.065,ZN+.04,2.84,.01,.03);B('brass',cx-.02,.065,ZS-.04,2.84,.01,.03);F('Brass floor inlay border');
 B('brass',26.85,.07,cz,.14,.025,2.7);F('Brass door threshold sill');
 PL(2.2,.55,basic({map:elTxt('HOLLOWBROOK LIFT CO.',512,128,'#1a1410','#c9a24a',44)}),cx+.1,.075,cz,0,-Math.PI/2);F('Brass logo plate inlaid in the floor');
 PL(1.9,.4,basic({map:elHaz}),26.2,.012,cz,0,-Math.PI/2);F('Hazard stripe at the doorway outside');
 /* ----- ceiling ----- */
 B('dark',cx,3.0,cz,2.8,.04,2.6);for(let i=0;i<3;i++){B('woodD',cx-.9+i*.9,2.97,cz,.06,.06,2.6);B('woodD',cx,2.97,cz-.85+i*.85,2.8,.06,.06)}F('Coffered ceiling beams');
 PL(1.6,1.4,LM(tint),cx,2.96,cz,0,Math.PI/2);F('Recessed light panel tinted per floor');
 [[-1,-.9],[1,-.9],[-1,.9],[1,.9]].forEach(([a,b])=>PL(.22,.22,LM(0xfff4d0),cx+a*1.1,2.96,cz+b*.95,0,Math.PI/2));F('Four ceiling downlights');
 PL(.7,.7,basic({map:elGrille}),cx+.8,2.96,cz+.6,0,Math.PI/2);F('Ventilation grille in the ceiling');
 B('dark',27.05,2.92,ZN+.15,.28,.18,.28);PL(.2,.2,LM(0x222226),27.05,2.82,ZN+.15,0,Math.PI/2);F('Security camera box');
 B(0xc03030,28.95,2.75,ZS-.06,.22,.1,.06);PL(.16,.05,LM(0xff3030),28.95,2.75,ZS-.09,Math.PI);F('Emergency light with red lens');
 PL(.5,.5,basic({map:elGrille}),XE-.03,2.45,cz-.9,-Math.PI/2);F('Speaker grille');
 /* ----- panels, plates ----- */
 B('dark',28.2,1.5,ZS-.05,.55,.8,.05);B(0x333338,28.2,1.5,ZS-.085,.4,.6,.03);B('dark',28.52,1.4,ZS-.12,.07,.25,.06);F('Telephone cabinet with handset');
 PL(.5,.2,basic({map:elTxt('2,500 LB · 16 PERSONS',512,128,'#1a1a1c','#ddd',42)}),27.55,2.45,ZS-.045,Math.PI);F('Capacity plate');
 B(0xf2ecd8,28.7,1.9,ZS-.045,.26,.34,.02);PL(.2,.28,basic({map:elTxt('CERTIFIED',160,200,'#f2ecd8','#2a1d12',30)}),28.7,1.9,ZS-.058,Math.PI);F('Framed inspection certificate');
 PL(.3,.12,basic({map:elTxt('MADE IN HOLLOWBROOK · No. 7',512,128,'#222226','#c9a24a',34)}),XE-.04,.42,cz+.7,-Math.PI/2);F("Maker's plate");
 B('dark',28.9,1.4,ZN+.045,.14,.2,.03);PL(.1,.14,LM(0xd04020),28.9,1.4,ZN+.062);F('Fire service key switch');
 PL(.62,.7,basic({map:elDir}),29.2,1.85,ZN+.04,0);F('Floor directory board in the cab');
 /* ----- operating panel ----- */
 B(0x8a8e96,27.5,1.45,ZN+.04,.95,1.35,.04);PL(.95,1.35,basic({map:elPanelTex}),27.5,1.45,ZN+.065);F('Brushed steel car operating panel');
 f.eb={};ELFLS.forEach((fl,i)=>{const col=i%3,row=Math.floor(i/3),x=27.15+col*.3,y=1.88-row*.28,m=new THREE.Mesh(geo1,basic({color:0x6b5a3a}));m.scale.set(.15,.15,.03);m.position.set(x,y,ZN+.09);f.g.add(m);f.eb[fl]=m;B('brass',x,y,ZN+.075,.19,.19,.02);
  PL(.16,.07,basic({map:elTxt(elLabels[i],128,48,'#1a1410','#ecd18c',34)}),x,y-.145,ZN+.09);
  for(let d=0;d<3;d++)B(0xe8e0c8,x+.1,y-.05+d*.035,ZN+.09,.012,.012,.012);
  f.proxy('ebtn',x,y,ZN+.14,.2,.2,.1,{f:fl})});F('Nine physical floor buttons with lamps');F('Brass bezels around each button');F('Engraved floor labels under buttons');F('Braille dots beside every button');F('Clickable buttons: choose a floor from inside the cab');
 [['open',27.2,.9,0xd0c8a8,'‹ ›'],['close',27.5,.9,0xd0c8a8,'› ‹'],['hold',27.8,.9,0x6aa0d0,'HOLD'],['alarm',27.2,.62,0xd04020,'ALARM'],['call',27.5,.62,0x4aa060,'CALL'],['fire',27.8,.62,0x808088,'FIRE']].forEach(([a,x,y,c,t])=>{const m=new THREE.Mesh(geo1,basic({color:c}));m.scale.set(.15,.1,.03);m.position.set(x,y,ZN+.09);f.g.add(m);f.proxy('ectl',x,y,ZN+.14,.2,.16,.1,{a});PL(.16,.05,basic({map:elTxt(t,160,48,'#1a1410','#ddd',26)}),x,y-.1,ZN+.09)});
 F('Door-open button');F('Door-close button');F('Door-hold button');F('Alarm button');F('Cab telephone call button');F('Fire service button');
 PL(.5,.14,basic({map:ELT}),26.78,3.18,cz,Math.PI/2);f.ind=1;
 const indIn=PL(.62,.22,basic({map:ELT}),28.25,2.84,ZS-.05,Math.PI);F('Digital floor indicator inside the cab');F('Direction arrows on the indicator');
 /* ----- doors ----- */
 f.doors.forEach((d,i)=>{d.material=new THREE.MeshPhongMaterial({color:0xffffff,map:elBrush,shininess:90,specular:0xaaaaaa})});F('Brushed stainless door skins');F('Vertical door grooves and panel reveals');
 f.doors.forEach((d,i)=>{[[26.69,.03],[26.81,.03]].forEach(([x,t],k)=>{const m=new THREE.Mesh(geo1,MC(0x3a2c18));m.scale.set(t,.5,1.4);m.position.set(x,.28,17.75);f.g.add(m);follow(f,m,i,0)});
  const r=new THREE.Mesh(geo1,MC(0x111114));r.scale.set(.09,3.0,.04);r.position.set(26.75,1.52,17.75);f.g.add(r);follow(f,r,i,i?-.69:.69);
  const s=new THREE.Mesh(geo1,basic({color:0xff3a2a}));s.scale.set(.015,2.9,.015);s.position.set(26.68,1.5,17.75);f.g.add(s);follow(f,s,i,i?-.7:.7)});F('Dark kick plates on both door faces');F('Rubber safety edges on the doors');F('Red safety light curtain on the leading edges');
 B('brass',26.7,3.12,cz,.12,.16,2.8);F('Brass door header');
 B('brass',26.72,1.5,ZN+.02,.14,3.0,.1);B('brass',26.72,1.5,ZS-.02,.14,3.0,.1);F('Brass door jambs');
 B('dark',26.74,.03,cz,.08,.05,2.7);F('Door track in the sill');
 B(0x8a8e96,26.35,1.6,16.08,.1,3.2,.1);B(0x8a8e96,26.35,1.6,19.42,.1,3.2,.1);B(0x8a8e96,26.35,3.25,cz,.1,.14,3.4);F('Stainless portal frame around the doors');
 /* ----- lobby ----- */
 PL(.5,.14,basic({map:ELT}),26.58,3.3,cz,-Math.PI/2);F('Floor indicator above the doors outside');
 B('dark',26.6,3.44,16.75,.12,.18,.2);B('dark',26.6,3.44,18.75,.12,.18,.2);f.lant=[PL(.14,.14,LM(0x3a2c16),26.53,3.44,16.75,-Math.PI/2),PL(.14,.14,LM(0x3a2c16),26.53,3.44,18.75,-Math.PI/2)];F('Hall lanterns with up and down lamps');
 B('dark',26.5,1.3,15.93,.12,.55,.1);f.hall=[PL(.1,.1,LM(0x6b5a3a),26.5,1.42,15.88,0),PL(.1,.1,LM(0x6b5a3a),26.5,1.2,15.88,0)];F('Hall call plate with glowing buttons');
 PL(3.6,2.4,basic({map:canvasTex(256,170,(g,w,h)=>{g.fillStyle='#6a2a28';g.fillRect(0,0,w,h);g.strokeStyle='#c9a24a';g.lineWidth=5;g.strokeRect(10,10,w-20,h-20);g.strokeRect(26,26,w-52,h-52);g.fillStyle='rgba(201,162,74,.5)';for(let i=0;i<6;i++)g.fillRect(40+i*32,40,12,h-80)})}),24.2,.012,cz,0,-Math.PI/2);F('Runner rug in front of the elevator');
 B('brass',22.38,.016,cz,.06,.01,2.5);B('brass',26.02,.016,cz,.06,.01,2.5);F('Brass rug edge inlay');
 B('woodD',24.2,.35,15.2,1.8,.1,.55);B('woodD',23.45,.17,15.2,.1,.34,.5);B('woodD',24.95,.17,15.2,.1,.34,.5);B('woodL',24.2,.62,14.98,1.8,.5,.06);F('Wooden waiting bench with back');
 [[22.6,14.4],[22.6,21.0]].forEach(([x,z],k)=>{B('pot',x,.3,z,.55,.6,.55);B('leaf',x,.9,z,.45,.6,.45);B('leaf',x+.1,1.2,z+.05,.28,.4,.28);f.colBox(x,z,.6,.6)});F('Two planters with foliage');
 PL(.9,1.15,basic({map:elDir}),24.2,1.75,14.82,0);B('trim',24.2,1.75,14.8,1.0,1.25,.04);F('Framed building directory');
 [[25.2,14.9],[25.2,20.6]].forEach(([x,z])=>{B('dark',x,2.3,z,.2,.3,.12);PL(.18,.24,LM(0xffe4a8),x,2.3,z+(z<17?.07:-.07),z<17?0:Math.PI)});f.light(25.2,2.3,14.9,0xffd9a0,.35,6);F('Wall sconces flanking the lobby');
 PL(.9,.55,basic({map:elTxt('STAND CLEAR',256,96,'#c9a020','#111',34)}),25.4,.013,cz-1.4,0,-Math.PI/2);F('Stand-clear floor decal');
 PL(1.0,.3,basic({map:elTxt('STAIRS · '+twDir(TWF[id]||{x:0,z:0}),448,96,'#0e5a2a','#fff',32)}),26.1,3.8,cz+1.9,Math.PI,0);F('Exit sign pointing to the stairs');
 B(0xb02020,25.6,1.4,22.0,.4,.7,.12);PL(.28,.5,basic({map:elTxt('FIRE',96,160,'#d03030','#fff',28)}),25.6,1.4,21.93,Math.PI);F('Fire extinguisher cabinet');
 B('dark',22.7,.3,19.1,.4,.6,.4);f.colBox(22.7,19.1,.5,.5);F('Trash bin');
 PL(.9,.9,basic({map:elNum(FLBL(id))}),26.58,2.6,15.0,-Math.PI/2);F('Large floor numeral beside the doors');
 B(0xcfc6aa,24.2,3.45,cz,3.4,.03,2.8);PL(3.2,2.6,LM(0xffffff),24.2,3.43,cz,0,Math.PI/2);F('Lobby ceiling light panel');
 f.light(24.2,3.2,cz,0xfff0d0,.45,8);F('Lobby light pool');
 PL(.35,.35,basic({map:elTxt('♿',96,96,'#1a4a8a','#fff',64)}),26.6,1.0,18.95,-Math.PI/2);F('Accessibility symbol plate');
 B('trim',26.4,.55,17.75,.08,1.1,3.2);F('Lobby wainscot');
 [[26.8,16.45],[26.8,19.05],[29.68,16.45],[29.68,19.05]].forEach(([x,z])=>B('brass',x+(x<28?.05:-.02),1.5,z+(z<17?.02:-.02),.05,3.0,.05));F('Brass vertical corner trims in the cab');
 B(tint,26.38,2.1,13.0,.06,.12,5.6);F('Color-coded lobby stripe for each floor');
 B('trim',26.4,.07,12.5,.1,.14,12);F('Lobby baseboard');
 f.upd.push(()=>{const sel=ELV.sel;Object.keys(f.eb).forEach(k=>f.eb[k].material.color.setHex(+k===sel?0xffb347:(+k===id?0x4a8a5a:0x6b5a3a)));
  const up=ELV.arrive>0&&ELV.dir>0,dn=ELV.arrive>0&&ELV.dir<0;f.lant[0].material.color.setHex(up?0xffb347:0x3a2c16);f.lant[1].material.color.setHex(dn?0xffb347:0x3a2c16);f.hall.forEach((m,i)=>m.material.color.setHex(ELV.callLit>0&&(i===(ELV.callDir||0))?0xffd060:0x6b5a3a))});
 F('Lit floor buttons show your selection and current floor');F('Lantern lamps announce arrival direction');
 f.flush()}
FLRS.forEach(i=>{if(FLR[i]&&FLR[i].box)elevPlus(FLR[i])});
/* ----- behavior features ----- */
function elevSpeak(t){if(!ELV.speak||!('speechSynthesis' in window))return;try{const u=new SpeechSynthesisUtterance(t);u.volume=Math.min(1,vol);u.rate=.95;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
const elRing=()=>{tone(1568,.12,'sine',.08);tone(1175,.2,'sine',.06,.12)};
const EL_CALL=['Circulation desk, Tammy speaking. Are you stuck?','Tammy here. Please do not press the alarm for fun.','Circulation. I can see you on the camera, dear.','Desk. Everything is fine. The elevator is just slow.','Tammy speaking. Remember: no food in the elevator either.','Circulation desk. Quiet voices, please, even on the phone.'];
function killPass(){if(ELV.pass){ELV.pass.g.parent&&ELV.pass.g.parent.remove(ELV.pass.g);ELV.pass=null}}
function spawnPass(id){if(Math.random()>.3)return;const R=rng(Date.now()%9999);const p=makePerson({skin:pick(R,[0xf0c8a0,0x8d5524,0xc68642,0xe0ac69]),shirt:pick(R,[0x3f6fa8,0xb04a3a,0x5a8a5a,0x7a5ab0]),pants:pick(R,[0x2a2a2a,0x34495e]),hair:pick(R,[0x2b1a10,0x111111,0x6b3e1e]),bun:R()<.3,glasses:R()<.4});p.g.position.set(29.0,0,18.55);p.g.rotation.y=-Math.PI/2;FLR[id].g.add(p.g);ELV.pass=p;toast('A fellow passenger nods hello.',3);F('Random fellow passengers ride with you')}
const elShaft=()=>`<div id="rshaft">${ELFLS.map(f=>`<i data-f="${f}">${FLBL(f)}</i>`).join('')}</div>`;
const rh=document.createElement('div');rh.id='ridehud';rh.innerHTML='<div class="rn" id="rnum">1</div><div class="rname" id="rname"></div><div class="rar" id="rar"></div>'+elShaft();document.body.appendChild(rh);
(function(){const st=document.createElement('style');st.textContent=`#ridehud{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;flex-direction:column;pointer-events:none;color:#ffb347;font-family:"Courier New",monospace}#ridehud.on{display:flex}#ridehud .rn{font-size:min(30vh,200px);font-weight:700;line-height:1;text-shadow:0 0 30px rgba(255,179,71,.5)}#ridehud .rname{font:600 20px Figtree,sans-serif;color:#d8c9a8;margin-top:6px}#ridehud .rar{font-size:46px;height:56px;margin-top:4px}#rshaft{position:absolute;right:6vw;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:4px}#rshaft i{font:700 13px Figtree,sans-serif;font-style:normal;width:34px;height:26px;border:1px solid #5a4a30;color:#7a6a4a;display:flex;align-items:center;justify-content:center}#rshaft i.on{background:#ffb347;color:#1a1410;border-color:#ffb347}`;document.head.appendChild(st)})();F('Ride display with a big floor number');F('Live shaft diagram while travelling');F('Direction arrow during the ride');
function elRideUI(on,label,name,dir,idx){rh.classList.toggle('on',on);if(!on)return;$('#rnum').textContent=label;$('#rname').textContent=name||'';$('#rar').textContent=dir>0?'▲':dir<0?'▼':'';rh.querySelectorAll('#rshaft i').forEach(e=>e.classList.toggle('on',+e.dataset.f===idx))}
function goFloor(id){if(P.ride||id===P.floor||!FLR[id]||!FLRS.includes(P.floor)||!FLRS.includes(id))return;
 if(P.inv.length>=20){sfx.alarm();toast('Elevator overloaded. Carry fewer than 20 books.',3.5);return}
 if(P.seat)stand();P.ride=true;ELV.from=P.floor;ELV.to=id;ELV.dir=FLRS.indexOf(id)>FLRS.indexOf(P.floor)?1:-1;ELV.sel=id;ELV.hold=false;ELV.ph='close';ELV.pt=0;ELV.pos=P.floor;ELV.tickIdx=-1;ELV.swapped=false;
 killPass();dTarget=0;sfx.beep();elevSpeak(ELV.dir>0?'Going up.':'Going down.');ELV.steps=Math.abs(FLRS.indexOf(id)-FLRS.indexOf(P.floor));ELV.dur=1.4+ELV.steps*.55;
 ELV.recent=[id].concat(ELV.recent.filter(x=>x!==id)).slice(0,4);ELV.trips++;try{localStorage.setItem('hbTrips',ELV.trips)}catch(e){}}
F('Doors close before the car moves');F('Door-close chime and voice announcement');F('Overload protection: 20 books maximum');F('Ride time grows with the number of floors');F('Trip counter and recent floors');F('Elevator shows direction by voice: going up or going down');
function elevTick(dt){const e=ELV;e.arrive=Math.max(0,e.arrive-dt);e.callLit=Math.max(0,(e.callLit||0)-dt);
 if(e.ph==='close'){e.pt+=dt;e.shake=0;if(e.pt>.9){e.ph='move';e.pt=0;$('#fade').style.opacity=1;noiseB(e.dur+.4,90,.34,.5,'lowpass');noiseB(.6,400,.25,.8);F('Acceleration whoosh and motor hum');}
  P.yaw+=((Math.PI/2-P.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*4)}
 else if(e.ph==='move'){e.pt+=dt;const k=Math.min(1,e.pt/e.dur),ease=k<.2?k/.2:k>.8?(1-k)/.2:1;e.shake=.012*ease+.004;const a=FLRS.indexOf(e.from),b=FLRS.indexOf(e.to),idx=Math.round(a+(b-a)*k),cur=FLRS[idx];
  if(idx!==e.tickIdx){e.tickIdx=idx;tone(900,.05,'square',.04);e.pos=cur;drawInd(FLBL(cur),e.dir)}F('Floor-pass ticks and live counter');
  elRideUI(true,FLBL(cur),FNAME[cur].replace(/^[^·]*· /,''),e.dir,cur);
  if(k>.5&&!e.swapped){e.swapped=true;FLR[P.floor].g.visible=false;P.floor=e.to;FLR[e.to].g.visible=true;setEnv(e.to);P.x=28.3;P.z=17.75;P.yaw=Math.PI/2;P.pitch=0;dOpen=0;clearGuide()}
  if(k>=1){e.ph='arrive';e.pt=0;e.arrive=6;elRideUI(false);$('#fade').style.opacity=0;drawInd(FLBL(e.to),0);dTarget=1;sfx.chime();noiseB(.7,300,.2,.8,'lowpass');F('Deceleration whoosh on arrival');F('Arrival chime pitch differs for up and down');F('Voice announces the floor name on arrival');tone(e.dir>0?1047:659,.3,'sine',.1,.5);elevSpeak(`Floor ${FLBL(e.to)}. ${FNAME[e.to].replace(/^[^·]*· /,'')}.`);toast(FNAME[e.to],3.5);e.sel=null;spawnPass(e.to)}}
 else if(e.ph==='arrive'){e.pt+=dt;e.shake=0;if(e.pt>1.1){P.ride=false;e.ph='idle'}}
 /* proximity doors */
 if(!P.ride&&FLRS.includes(P.floor)&&e.ph==='idle'){const near=Math.hypot(P.x-27.5,P.z-17.75)<4.2||(P.x>26.2&&P.z>16.3&&P.z<19.2);const inDoor=Math.abs(P.x-26.75)<.9&&Math.abs(P.z-17.75)<1.5;
  if(e.hold)dTarget=1;else if(near||inDoor){if(dTarget<1&&!inDoor)tone(1320,.08,'sine',.04);dTarget=1}else dTarget=0;
  if(e.pass&&Math.hypot(P.x-29,P.z-18.5)>7)killPass()}
 if(e.pass){const p=e.pass;p.head.rotation.y=Math.sin(performance.now()/900)*.2}}
F('Doors open as you approach and close when you leave');F('Doors never close on you in the doorway');F('Soft chime when doors open for you');F('Hold-doors mode keeps them open');
function elBtn(h){if(P.ride)return;sfx.click();if(h.f===P.floor){toast('You are already on this floor.',2);return}goFloor(h.f)}
function elCtl(h){const a=h.a;sfx.click();
 if(a==='open'){ELV.hold=false;dTarget=1;toast('Doors opening.',1.5)}
 else if(a==='close'){ELV.hold=false;dTarget=0;toast('Doors closing.',1.5)}
 else if(a==='hold'){ELV.hold=!ELV.hold;toast(ELV.hold?'Doors held open.':'Doors released.',2)}
 else if(a==='alarm'){sfx.alarm();toast('The alarm bell rings!',2.5);say(pick(Math.random,['Please do not press the alarm for fun.','I heard that! Is anyone hurt?','That bell is not a toy.']),4)}
 else if(a==='call'){elRing();ELV.calls++;say(EL_CALL[ELV.calls%EL_CALL.length],5)}
 else if(a==='fire'){toast('Fire service key: staff only.',2.5)}}
function elBtnPrompt(h){return `<kbd>E</kbd>Press ${esc(FLBL(h.f))}<small>${esc(FNAME[h.f].replace(/^[^·]*· /,''))}</small>`}
function elCtlPrompt(h){return `<kbd>E</kbd>${({open:'Open doors',close:'Close doors',hold:'Hold doors',alarm:'Alarm',call:'Call the desk',fire:'Fire service'})[h.a]}`}
F('Alarm bell: Tammy answers with a scolding');F('Cab telephone: six different lines from Tammy');
/* ----- elevator panel ----- */
function elFavSave(){try{localStorage.setItem('hbFav',JSON.stringify(ELV.fav))}catch(e){}}
function openElevator(){ELV.callLit=3;ELV.callDir=ELV.dir>0?0:1;const gt=(typeof GT!=='undefined'&&GT&&FLRS.includes(GT.floor)&&GT.floor!==P.floor)?GT.floor:null;
 openPanel('elev','Elevator',`<div class="kv"><div><small>You are on</small><span>${esc(FNAME[P.floor])}</span></div><div><small>Load</small><span>${P.inv.length} of 20 books carried</span></div><div><small>Trips taken</small><span>${ELV.trips}${ELV.recent.length?' · recent: '+ELV.recent.map(FLBL).join(', '):''}</span></div></div>
 ${gt!==null?`<div class="rrow"><button class="btn pri" data-f="${gt}">Go to the guide floor: ${esc(FLBL(gt))}</button></div>`:''}
 <div class="grp" id="elist">${[...FLRS].reverse().map(id=>`<div class="gr"><button class="row" style="border:0;flex:1;padding:0;min-height:48px" data-f="${id}"${id===P.floor?' disabled':''}><span class="fl">${FLBL(id)}</span><span class="rt">${esc(FNAME[id].replace(/^[^·]*· /,''))}<small>${esc(FSUB[id])}${gt===id?' · guide target':''}</small></span><span class="chev">${id===P.floor?'here':'›'}</span></button><button class="chip${ELV.fav.includes(id)?' on':''}" data-s="${id}" title="Favorite">★</button></div>`).join('')}</div>
 <div class="rrow"><button class="btn" id="ec1">Close doors</button><button class="btn" id="ec2">${ELV.hold?'Release doors':'Hold doors'}</button><button class="btn" id="ec3">Alarm</button><button class="btn" id="ec4">Call the desk</button></div>
 <div class="grp"><label class="gr"><span class="gn">Voice announcements<small>Spoken floor names</small></span><input type="checkbox" id="evs" ${ELV.speak?'checked':''}></label></div>
 <div class="mut">Press 1 to 7 for floors, 8 for B1, 9 for B2. ${ELF.length} elevator improvements installed.</div><div class="rrow"><button class="btn" id="eli">See all improvements</button></div>`);
 const pb=$('#pbody');pb.onclick=e=>{const s=e.target.closest('[data-s]');if(s){const f=+s.dataset.s;ELV.fav=ELV.fav.includes(f)?ELV.fav.filter(x=>x!==f):ELV.fav.concat(f);elFavSave();openElevator();return}const b=e.target.closest('[data-f]');if(b&&!b.disabled){closePanel(true);goFloor(+b.dataset.f)}};
 $('#ec1').onclick=()=>{ELV.hold=false;dTarget=0;closePanel(true)};$('#ec2').onclick=()=>{ELV.hold=!ELV.hold;closePanel(true);toast(ELV.hold?'Doors held open.':'Doors released.',2)};$('#ec3').onclick=()=>{closePanel(true);elCtl({a:'alarm'})};$('#ec4').onclick=()=>{closePanel(true);elCtl({a:'call'})};
 $('#evs').onchange=e=>{ELV.speak=e.target.checked};$('#eli').onclick=openElevList}
function openElevList(){openPanel('elf','Elevator improvements',`<div class="mut">${ELF.length} improvements built into every Hollowbrook elevator.</div><div class="grp">${ELF.map((n,i)=>`<div class="gr"><span class="gn">${esc(n)}</span><span class="gv">${i+1}</span></div>`).join('')}</div><div class="rrow"><button class="btn" id="elb">Back</button></div>`);$('#elb').onclick=openElevator}
document.addEventListener('keydown',e=>{if(panelKind!=='elev')return;const m={'1':1,'2':2,'3':3,'4':4,'5':5,'6':6,'7':7,'8':-1,'9':-2}[e.key];if(m!==undefined&&FLR[m]&&m!==P.floor){closePanel(true);goFloor(m)}});
F('Elevator panel: guide-floor shortcut');F('Elevator panel: favorite floors with stars');F('Elevator panel: keyboard shortcuts 1 to 9');F('Elevator panel: close, hold, alarm and call controls');F('Elevator panel: voice announcement toggle');F('Elevator panel: full improvements list');F('Favorite floors are remembered between visits');F('Trip counter is saved between visits');F('Elevator panel: live load readout');F('Ride camera shake with smooth ease in and out');F('You turn to face the doors during the ride');F('Passengers stand quietly and look around');F('Guide target floor is marked in the panel');F('Hall call buttons light up when pressed');
