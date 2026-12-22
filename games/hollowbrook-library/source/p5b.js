/* ================= PART 5B: MORE STAIR DETAIL + WAYFINDING SIGNS + MALL DIRECTORY =================
   Produced by Jack Orville Rose Jr. Square edges only. */
/* ================= WAYFINDING SIGNS ================= */
const SIGN={};
const FL_INFO={7:'Computer lab · 3D printers · Digital Textbook Wing (10 textbooks on PCs)',6:'Generative art gallery',5:'Planetarium',4:'Cinema',3:'Games · media · console stations',2:'Quiet study',1:'Stacks · card catalog · digital catalog · circulation · reading room','-1':'Archives','-2':'Dinosaur museum'};
const SPAWN={x:0,z:20.6};
function elevPos(){return{x:28,z:17.75}}
function towerDoor(fl){const T=TWF[fl];if(!T)return null;return{x:T.x+Math.cos(T.doorA)*4.4,z:T.z+Math.sin(T.doorA)*4.4}}
const TARGETS=()=>{const td=towerDoor(1),e=elevPos();return[
 {k:'card',t:'CARD CATALOG',x:-4.2,z:9.1,c:'#ffb347'},
 {k:'dig',t:'DIGITAL CATALOG',x:7,z:11,c:'#4aa8ff'},
 {k:'stair',t:'STAIRS',x:td.x,z:td.z,c:'#4ad06a'},
 {k:'elev',t:'ELEVATOR',x:e.x,z:e.z,c:'#e06a6a'}]};
function signBoard(ox,oz,y,rows,viewerFacing){/* viewerFacing: board faces +z, readers look toward -z */
 const w=1024,h=130*rows.length+40,tex=canvasTex(w,h,(g)=>{g.fillStyle='#17191c';g.fillRect(0,0,w,h);g.fillStyle='#2e3236';g.fillRect(0,0,w,6);g.fillRect(0,h-6,w,6);
  rows.forEach((r,i)=>{const yy=20+i*130;g.fillStyle=r.c;g.fillRect(24,yy+10,10,100);g.fillStyle='#222529';g.fillRect(44,yy+10,w-68,100);
   g.save();g.translate(110,yy+60);g.rotate(r.deg*Math.PI/180);g.fillStyle=r.c;g.beginPath();g.moveTo(0,-40);g.lineTo(36,0);g.lineTo(14,0);g.lineTo(14,38);g.lineTo(-14,38);g.lineTo(-14,0);g.lineTo(-36,0);g.closePath();g.fill();g.restore();
   g.fillStyle='#f2efe6';g.font='700 56px Figtree,Arial,sans-serif';g.textAlign='left';g.fillText(r.t,190,yy+78);g.fillStyle='#8e8e93';g.font='600 30px Figtree,Arial,sans-serif';g.textAlign='right';g.fillText(r.d+' m',w-50,yy+72)})});
 const f=FLR[1],ww=3.6,hh=ww*h/w;
 f.box('dark',ox,y,oz-.03,ww+.1,hh+.1,.06);f.plane(ww,hh,basic({map:tex}),ox,y,oz,0);
 const g2=f.plane(ww,hh,basic({map:tex}),ox,y,oz-.07,Math.PI);
 [-1.5,1.5].forEach(o=>f.box('brass',ox+o,y+hh/2+.9,oz-.03,.03,1.8,.03));f.box('brass',ox,y+hh/2+1.8,oz-.03,3.4,.04,.04)}
function rowsFor(ox,oz,list){return list.map(T=>{const dx=T.x-ox,dz=T.z-oz;return{t:T.t,c:T.c,d:Math.round(Math.hypot(dx,dz)),deg:Math.round(Math.atan2(dx,-dz)*180/Math.PI)}})}
{const T=TARGETS(),bx=[[0,17.2,[0,1,2,3]],[9,17.2,[1,2,3]],[18.5,17.4,[2,3]]];
 bx.forEach(([x,z,idx],q)=>{signBoard(x,z,5.4,rowsFor(x,z,idx.map(i=>T[i])))});
 F2('Spawn-point direction board: card catalog, digital catalog, stairs, elevator');F2('Follow-on board by the main aisle: digital catalog, stairs, elevator');F2('Stair and elevator board near the lobby');
 /* floor arrows from spawn toward each target */
 const f=FLR[1];[[0,-1,T[0],'#ffb347'],[1,-1,T[1],'#4aa8ff'],[2,-1,T[2],'#4ad06a'],[3,-1,T[3],'#e06a6a']].forEach(([i,_,t,c],q)=>{const dx=t.x-SPAWN.x,dz=t.z-SPAWN.z,L=Math.hypot(dx,dz);for(let s=2.5;s<Math.min(L-2,9);s+=2.2){const x=SPAWN.x+dx/L*s+(q-1.5)*.5,z=SPAWN.z+dz/L*s+(q-1.5)*.5,deg=Math.atan2(dx,-dz);const tx_=canvasTex(64,64,(g)=>{g.fillStyle=c;g.save();g.translate(32,32);g.rotate(0);g.beginPath();g.moveTo(0,-26);g.lineTo(22,6);g.lineTo(8,6);g.lineTo(8,26);g.lineTo(-8,26);g.lineTo(-8,6);g.lineTo(-22,6);g.closePath();g.fill();g.restore()});const p=f.plane(.4,.4,basic({map:tx_,transparent:true,opacity:.85}),x,.03,z,0,-Math.PI/2);p.rotation.order='XYZ';p.rotation.set(-Math.PI/2,0,-deg)}});
 F2('Coloured floor arrows leading from spawn to each destination')}

/* ================= YOU ARE HERE MALL DIRECTORY ================= */
function planCanvas(g,fl,W,H,here,marks){const sc=Math.min(W/60,H/44),ox=(W-60*sc)/2,oy=(H-44*sc)/2,X=x=>ox+(x+30)*sc,Z=z=>oy+(z+22)*sc;
 g.fillStyle='#14110e';g.fillRect(0,0,W,H);g.fillStyle='#1c1a17';g.fillRect(X(-30),Z(-22),60*sc,44*sc);
 g.fillStyle='#4a443a';(COLS[fl]||[]).forEach(c=>g.fillRect(X(c[0]),Z(c[2]),Math.max(1,(c[1]-c[0])*sc),Math.max(1,(c[3]-c[2])*sc)));
 g.strokeStyle='#8a7a5a';g.lineWidth=2;g.strokeRect(X(-30),Z(-22),60*sc,44*sc);
 const T=TWF[fl];if(T){g.fillStyle='rgba(74,208,106,.35)';g.fillRect(X(T.x-3.5),Z(T.z-3.5),7*sc,7*sc);g.strokeStyle='#4ad06a';g.strokeRect(X(T.x-3.5),Z(T.z-3.5),7*sc,7*sc);g.fillStyle='#4ad06a';g.font=`700 ${Math.max(11,sc*1.1)}px Figtree,Arial`;g.textAlign='center';g.fillText('STAIRS',X(T.x),Z(T.z)+4)}
 const e=elevPos();g.fillStyle='#e06a6a';g.fillRect(X(e.x-1.8),Z(e.z-2),3.6*sc,4*sc);g.fillStyle='#fff';g.font=`700 ${Math.max(10,sc)}px Figtree,Arial`;g.textAlign='center';g.fillText('ELEV',X(e.x),Z(e.z)+4);
 (marks||[]).forEach(m=>{g.fillStyle=m.c;g.fillRect(X(m.x)-5,Z(m.z)-5,10,10);g.fillStyle='#f2efe6';g.font=`700 ${Math.max(10,sc*.95)}px Figtree,Arial`;g.textAlign='center';g.fillText(m.t,X(m.x),Z(m.z)-9)});
 if(here){const x=X(here.x),z=Z(here.z);g.fillStyle='#ff3b30';g.fillRect(x-7,z-7,14,14);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(x-7,z-7,14,14);g.fillStyle='#fff';g.font=`800 ${Math.max(11,sc*1.05)}px Figtree,Arial`;g.textAlign='left';g.fillText('YOU ARE HERE',x+12,z+4)}}
const FMARKS={1:[{t:'CARD CATALOG',x:-4.2,z:9.1,c:'#ffb347'},{t:'DIGITAL',x:-7,z:11,c:'#4aa8ff'},{t:'DIGITAL',x:7,z:11,c:'#4aa8ff'}]};
function dirTex(fl,here){return canvasTex(1024,640,(g)=>{g.fillStyle='#17191c';g.fillRect(0,0,1024,640);g.fillStyle='#ecd18c';g.font='800 38px Figtree,Arial';g.textAlign='left';g.fillText('HOLLOWBROOK · BUILDING DIRECTORY',30,52);
 g.save();g.translate(24,76);planCanvas(g,fl,640,540,here,FMARKS[fl]);g.restore();
 g.fillStyle='#8e8e93';g.font='700 22px Figtree,Arial';g.fillText('FLOOR '+FLBL(fl)+' PLAN',34,100);
 FLRS.slice().reverse().forEach((id,i)=>{const y=96+i*58;g.fillStyle=id===fl?'#ff3b30':'#2a2d31';g.fillRect(690,y,310,50);g.fillStyle='#f2efe6';g.font='800 26px Figtree,Arial';g.textAlign='left';g.fillText((id<0?'B'+(-id):id)+'',704,y+34);g.font='600 17px Figtree,Arial';g.fillText((FL_INFO[id]||'').slice(0,28),748,y+31)})})}
const MALLP=[];
function freeNear(f,id,x,z){for(let r=0;r<10;r+=.5)for(let a=0;a<12;a++){const px=x+r*Math.cos(a*.5236),pz=z+r*Math.sin(a*.5236);let ok=true;for(let dx=-1.2;dx<=1.2&&ok;dx+=.6)for(let dz=-.6;dz<=.6;dz+=.6)if(blocked(px+dx,pz+dz,id))ok=false;if(ok&&!(f.gy&&f.gy(px,pz)>.01))return[px,pz]}return null}
FLRS.forEach(fl=>{const f=FLR[fl];if(!f||!f.box)return;const here=fl===1?[SPAWN.x+3.2,SPAWN.z-.8]:[27,15.6];const sp=freeNear(f,fl,here[0],here[1]);if(!sp)return;const [x,z]=sp;
 f.box('dark',x,1.3,z-.05,2.3,1.9,.1);f.box('brass',x,.15,z-.05,2.5,.3,.18);f.box('brass',x,2.3,z-.05,2.4,.06,.14);
 f.plane(2.1,1.31,basic({map:dirTex(fl,{x,z})}),x,1.35,z+.01,0);f.proxy('mall',x,1.3,z,2.4,2.2,.6,{fl});MALLP.push([fl,x,z]);
 f.light(x,2.4,z+.8,0xffe8c0,.4,6)});
F2('Old-school "You are here" mall directory on every floor');F2('Floor plan with a red YOU ARE HERE marker');F2('Index of every floor and what it offers');F2('Directory panel with all-floor tabs');F2('Guide-me route buttons to catalogs, stairs and elevator');
function openMall(fl0){fl0=FLRS.includes(fl0)?fl0:P.floor;
 const tabs=FLRS.slice().reverse().map(id=>`<button class="btn" data-fl="${id}" style="${id===fl0?'background:#ff3b30;color:#fff':''}">${FLBL(id)}</button>`).join('');
 openPanel('mall','Building directory',`<div class="mut">Every floor, what is on it, and a button to lead you there.</div><div class="rrow">${tabs}</div><canvas id="mcv" width="620" height="420" style="width:100%;max-width:460px;display:block;margin:0 auto;background:#14110e;border:1px solid #3a3a3e"></canvas><div id="minfo" class="mut" style="margin:8px 0"></div><div id="mbtn" class="rrow"></div>`,true);
 const draw=fl=>{const c=$('#mcv'),g=c.getContext('2d');planCanvas(g,fl,620,420,fl===P.floor?{x:P.x,z:P.z}:null,FMARKS[fl]);$('#minfo').textContent='Floor '+FLBL(fl)+' · '+FNAME[fl]+' — '+(FL_INFO[fl]||'');
  let b='';if(fl===1)b+=`<button class="btn" data-g="card">Card catalog</button><button class="btn" data-g="dig">Digital catalog</button>`;b+=`<button class="btn" data-g="stair">Stairs</button><button class="btn" data-g="elev">Elevator</button>`;$('#mbtn').innerHTML=b;
  $('#mbtn').onclick=e=>{const k=e.target.closest('[data-g]');if(!k)return;const q=k.dataset.g;let t;if(q==='card')t=[-4.2,9.1,'Card catalog'];else if(q==='dig')t=[P.x<0?-7:7,11,'Digital catalog'];else if(q==='stair'){const d=towerDoor(fl);t=[d.x,d.z,'Stairs']}else t=[elevPos().x,elevPos().z,'Elevator'];setGuideT(t[0],t[1],fl,t[2]);closePanel(true);toast('Guide line set: '+t[2],3)}};
 draw(fl0);document.querySelectorAll('[data-fl]').forEach(b=>b.onclick=()=>openMall(+b.dataset.fl))}
