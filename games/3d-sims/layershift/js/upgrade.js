/* Layer Shift 2.0 — live showroom, Rush Hour, warmer light, menu and controller.
   Produced by Jack Orville Rose Jr. */
(function(g){
'use strict';
const LS=g.LS,W=LS.W,S=LS.S,G=LS.G,UI=LS.UI,h=UI.h,btn=UI.btn,THREE=g.THREE,D=g.SimDeck,PI=Math.PI;
const $=s=>document.querySelector(s),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
const css=document.createElement('style');css.textContent=`
#lastUpdateStamp,#m-tg{display:none!important}
#hud{padding-left:54px!important}
#c{background:#cfd6d2}
.btn.big{min-height:46px}
#select.show{background:linear-gradient(90deg,#e6ebe7 0,#e6ebe7f2 440px,#e6ebe700 640px),linear-gradient(0deg,#e6ebe7e6,#e6ebe700 260px);display:block;padding:0;overflow:hidden;pointer-events:none}
#sr{position:absolute;left:0;top:0;bottom:0;width:460px;display:flex;flex-direction:column;padding:16px 0 0 26px;gap:12px;pointer-events:auto}
#sr h1{margin:0 0 0 36px;font:900 34px/1 "Barlow Condensed",system-ui,sans-serif;letter-spacing:.02em;color:var(--tx)}#sr h1 i{font-style:normal;color:var(--ac-text)}
#sr .sv{display:flex;gap:10px;align-items:center;background:#dcefdf;padding:8px 10px;font-size:13px}#sr .sv span{flex:1}
#sr .go{display:grid;grid-template-columns:1fr 1fr;gap:8px}#sr .go button{min-height:54px;text-align:left;padding:8px 12px;border:1px solid var(--ln);background:#fafbf8;color:var(--tx);font-weight:700;font-size:15px;cursor:pointer}
#sr .go button small{display:block;font-weight:400;color:var(--mu);font-size:12px;margin-top:1px}#sr .go button:hover,#sr .go button:focus-visible{border-color:var(--ac);outline:none}
#sr .go .hot{background:var(--ac);color:#1a1006;border-color:var(--ac)}#sr .go .hot small{color:#4b2a08}
#sr .pickrow{display:flex;gap:8px}#sr select,#sr input{background:#fff!important;color:#1b2420;border:1px solid var(--ln);min-height:42px;font-size:15px;padding:6px 10px;min-width:0;flex:1}
#srl{overflow:auto;flex:1;padding:0 12px 20px 0;overscroll-behavior:contain}
#srl button{display:grid;grid-template-columns:1fr auto;gap:0 10px;width:100%;text-align:left;border:0;background:none;padding:9px 12px;cursor:pointer;color:#1b2420;min-height:44px}
#srl button b{font-size:15px}#srl button span{color:var(--mu);font-size:12.5px}#srl button em{font-style:normal;color:var(--mu);font-size:13px;grid-row:1/3;grid-column:2;align-self:center}
#srl button:hover{background:#0000000d}#srl button.on{background:#ffffffb0}#srl button:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
#srd{position:absolute;right:28px;bottom:22px;left:520px;pointer-events:auto;display:flex;gap:26px;align-items:flex-end;justify-content:space-between}
#srd h2{font:800 30px/1.05 "Barlow Condensed",system-ui,sans-serif;margin:0 0 4px}#srd p{margin:0 0 8px;color:#33403a;max-width:52ch}
#srd dl{display:flex;flex-wrap:wrap;gap:4px 22px;margin:0;font-size:13.5px}#srd dl div{display:flex;gap:6px}#srd dt{color:var(--mu)}#srd dd{margin:0;font-weight:600}
#srd .acts{display:flex;flex-direction:column;gap:8px;min-width:220px}
#select.show .farms{z-index:3;position:absolute;inset:0;overflow:auto;background:#e6ebe7;padding:70px 28px 28px;pointer-events:auto}
#rush{position:fixed;left:12px;top:60px;width:286px;z-index:9;display:none;flex-direction:column;gap:8px}#rush.on{display:flex}
#rush .top{background:#e6ebe7f7;padding:10px 12px;display:grid;grid-template-columns:1fr auto;border-top:0}#rush .top b{font:800 30px/1 system-ui;font-variant-numeric:tabular-nums}#rush .top span{color:var(--mu);font-size:12px}#rush .top .c{color:var(--ok);text-align:right}
#rush .tk{display:grid;grid-template-columns:22px 1fr auto;gap:2px 9px;text-align:left;border:1px solid var(--ln);background:#fafbf8;color:var(--tx);padding:9px 11px;cursor:pointer;position:relative;overflow:hidden}
#rush .tk:hover,#rush .tk:focus-visible{border-color:var(--ac);outline:none}#rush .tk.now{border-color:var(--ac2);background:#d3e9e6}#rush .tk u{width:20px;height:20px;grid-row:1/3;align-self:center;border:1px solid #0006}#rush .tk b{font-size:15px}#rush .tk span{grid-column:2;color:var(--mu);font-size:12.5px}#rush .tk em{font-style:normal;font-weight:700;color:var(--ok);grid-row:1/3;grid-column:3;align-self:center}#rush .tk i{position:absolute;left:0;bottom:0;height:4px;background:var(--ok)}
#rq{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9;display:none;gap:6px;background:#e6ebe7f7;padding:8px;align-items:center}#rq.on{display:flex}#rq button{min-height:46px;padding:4px 14px;border:1px solid var(--ln);background:#fafbf8;color:var(--tx);font-weight:700;cursor:pointer}#rq button small{display:block;font-weight:400;color:var(--mu);font-size:11.5px}#rq button.on{background:var(--ac);color:#1a1006;border-color:var(--ac)}#rq button.on small{color:#4b2a08}#rq p{margin:0 6px;color:var(--mu);font-size:13px}
#rt{position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:10;width:min(520px,92vw);background:#f9ddd7;border-top:0;padding:14px 16px;display:none}#rt.on{display:block}#rt h3{margin:0 0 10px;font-size:18px}#rt div{display:grid;gap:6px}#rt button{min-height:44px;text-align:left;padding:8px 12px;border:1px solid #1b242055;background:#fff6f3;color:var(--tx);font-weight:600;cursor:pointer}#rt button:hover,#rt button:focus-visible{background:#fff;outline:none}#rt>i{display:block;height:4px;background:var(--bd);margin:12px -16px -14px}
#re{position:fixed;inset:0;z-index:40;display:none;place-items:center;background:#1b2420b0}#re.on{display:grid}#re>div{background:#eef1ed;border-top:4px solid var(--ac);padding:26px 30px;width:min(520px,94vw)}#re h2{margin:0;font:800 34px/1.1 system-ui}#re .st{font-size:46px;letter-spacing:.1em;color:#3a4555;line-height:1.2}#re .st b{color:#ffc34d}#re dl{display:grid;grid-template-columns:1fr auto;gap:6px;margin:12px 0 18px}#re dd{margin:0;font-weight:700}
#task{bottom:92px!important}
body.rush #sd-tip{bottom:104px}body.rush #nav,body.rush #task,body.rush #help,body.rush #hud .sp~*{display:none!important}
#xh{position:fixed;left:50%;top:50%;width:12px;height:12px;margin:-6px;border:2px solid #fff;border-radius:50%!important;z-index:5;display:none;pointer-events:none;box-shadow:0 0 5px #000}.sd-pad body.walk #xh{display:block}
@media(max-width:900px){#sr{width:100%;padding:12px 12px 0;bottom:auto;height:62%}#sr h1{font-size:25px;line-height:36px;margin-left:44px}#select.show{background:linear-gradient(180deg,#e6ebe7 0,#e6ebe7ee 58%,#e6ebe700 70%,#e6ebe700 78%,#e6ebe7f0 90%)}#srd{left:12px;right:12px;bottom:10px;display:block}#srd h2{font-size:20px}#srd p,#srd dl{display:none}#srd .acts{flex-direction:row;margin-top:6px}#srd .acts .btn{flex:1;padding:6px}#sr .go button small{display:none}#sr .go button{min-height:44px;font-size:14px}
#rush{left:6px;right:6px;top:46px;width:auto;flex-direction:row;overflow-x:auto}#rush .top{flex:0 0 118px;display:block;padding:8px}#rush .top b{font-size:22px}#rush .top .c{text-align:left}#rush .tk{flex:0 0 176px;grid-template-columns:16px 1fr}#rush .tk em{grid-column:2;grid-row:3;font-size:13px}#rush .tk u{width:14px;height:14px}#rq{left:6px;right:6px;bottom:8px;transform:none;flex-wrap:wrap}#rq button{flex:1;padding:4px 6px}#rq p{order:9;width:100%}#rt{top:150px}html.m body.rush #m-joy,html.m body.rush #m-up,html.m body.rush #m-dn,html.m:has(#select.show) #m-joy,html.m:has(#select.show) #m-up,html.m:has(#select.show) #m-dn{display:none!important}}
`;document.head.append(css);
document.body.insertAdjacentHTML('beforeend','<div id="xh"></div><div id="rush"></div><div id="rq"></div><div id="rt" role="alert"></div><div id="re" role="dialog" aria-label="Results"></div>');

/* ---------- light and materials ---------- */
const init=W.init;W.init=function(c){
 init(c);const sc=W.scene,R=W.renderer;
 D.reflections(THREE,R,sc,{power:.62,wall:0x6f7a88,lamp:0xffe2b8,sky:0xb8d0ea});
 sc.traverse(o=>{if(o.isHemisphereLight){o.intensity=.34;o.groundColor.setHex(0x2a2119)}
  if(o.isDirectionalLight){o.intensity=.72;o.color.setHex(0xffe4c2);o.shadow.radius=3}
  if(o.isPointLight){o.intensity=.34;o.color.setHex(0xffd9a6);o.distance=9;o.decay=1.6}});
 // pools of light under the lamps, and a soft glow round each one
 const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d'),gr=x.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(255,232,196,.85)');gr.addColorStop(.35,'rgba(255,214,160,.25)');gr.addColorStop(1,'rgba(255,200,140,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);
 const gt=new THREE.CanvasTexture(cv);[[-3,-2],[3,-2],[-3,2],[3,2],[0,-3.4],[0,1]].forEach(([a,z])=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.55}));s.scale.set(2.6,1,1);s.position.set(a,3.2,z);sc.add(s)});
 const spot=new THREE.SpotLight(0xfff0da,.95,7,.62,.75,1.2);spot.position.set(1.1,3.35,.7);spot.target.position.set(0,1,-1.7);sc.add(spot,spot.target);W.spot=spot;
 W.setMachine(LS.machine('bambu-lab-a1'));return W};

/* ---------- better-looking machines: rails, belts, screens, fans, spools and light bars on every filament printer ---------- */
const MC={};const mt=(c,o)=>{const k=c+JSON.stringify(o||0);return MC[k]||(MC[k]=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.45,metalness:.2},o||{})))};
function part(p,geo,m,x,y,z,rx,ry,rz){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function round(w,hh,d,r){const s=new THREE.Shape(),a=w/2,b=d/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);const g=new THREE.ExtrudeGeometry(s,{depth:hh,bevelEnabled:true,bevelSize:3,bevelThickness:3,bevelSegments:2,curveSegments:5});g.rotateX(-PI/2);return g}
const Cy=(r,hh,n)=>new THREE.CylinderGeometry(r,r,hh,n||24),Bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c);
let screenT;function screenTex(){if(screenT)return screenT;const c=document.createElement('canvas');c.width=256;c.height=160;const x=c.getContext('2d');x.fillStyle='#0b1420';x.fillRect(0,0,256,160);x.fillStyle='#ff8a2b';x.fillRect(16,18,70,70);x.fillStyle='#0b1420';x.beginPath();x.moveTo(51,30);x.lineTo(76,76);x.lineTo(26,76);x.fill();x.fillStyle='#e8f0fa';x.font='700 26px sans-serif';x.fillText('Printing',102,44);x.fillStyle='#7f93ab';x.font='20px sans-serif';x.fillText('205° · 60°',102,76);x.fillStyle='#24364c';x.fillRect(16,112,224,14);x.fillStyle='#35d0a0';x.fillRect(16,112,146,14);screenT=new THREE.CanvasTexture(c);return screenT}
let peiT;function pei(){if(peiT)return peiT;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);for(let i=0;i<9000;i++){x.fillStyle=Math.random()<.5?'rgba(0,0,0,.12)':'rgba(255,255,255,.35)';x.fillRect(Math.random()*256,Math.random()*256,1.6,1.6)}peiT=new THREE.CanvasTexture(c);peiT.wrapS=peiT.wrapT=THREE.RepeatWrapping;peiT.repeat.set(3,3);return peiT}
function spool(p,x,y,z,r,w,col,rx,rz){const g2=new THREE.Group();g2.position.set(x,y,z);g2.rotation.set(rx||0,0,rz||0);p.add(g2);const m=mt(0x15181d,{roughness:.55});part(g2,new THREE.TorusGeometry(r*.78,r*.24,8,36),m,0,-w/2,0,PI/2).scale.z=.12;part(g2,new THREE.TorusGeometry(r*.78,r*.24,8,36),m,0,w/2,0,PI/2).scale.z=.12;part(g2,Cy(r*.4,w*1.04),m,0,0,0);return part(g2,Cy(r*.86,w*.86,36),new THREE.MeshStandardMaterial({color:col,roughness:.5}),0,0,0)}
function dress(c,mc){const mm=c.mm,vx=c.vx,vy=c.vy,vz=c.vz,dark=mt(0x1b1f25,{roughness:.5,metalness:.35}),black=mt(0x101317,{roughness:.6}),steel=mt(0xc4cad2,{metalness:.95,roughness:.22}),alu=mt(0x8d959f,{metalness:.8,roughness:.34}),green=/Bambu/.test(mc.name)?0x22c06e:/Prusa/.test(mc.name)?0xff6a13:/Creality/.test(mc.name)?0x3c8bff:0xff8a2b,acc=mt(green,{roughness:.4});
 const led=new THREE.MeshBasicMaterial({color:0xfff4e0});
 // plate
 if(c.bedMat){c.bedMat.map=pei();c.bedMat.color.setHex(0x7a6230);c.bedMat.emissiveIntensity=.22;c.bedMat.roughness=.5;c.bedMat.metalness=.55;c.bedMat.needsUpdate=true}
 const bt=c.bedTop;part(c.bed,Bx(vx*.16,3,16),mt(0x7a6230,{metalness:.55}),0,bt-3,vy/2+10);[-1,1].forEach(a=>[-1,1].forEach(b=>part(c.bed,Cy(5,4,14),steel,a*(vx/2+8),bt-6,b*(vy/2+8))));
 if(c.kin==='bedY'){
  part(mm,round(vx+150,34,vy+150,26),dark,0,2,0);part(mm,round(vx+152,5,vy+152,27),acc,0,14,0);
  [-1,1].forEach(s=>{part(mm,Cy(6,vy+130,14),steel,s*vx*.28,50,0,PI/2);part(mm,Bx(30,18,vy+120),black,s*(vx/2+36),40,0);
   part(mm,Cy(6,vz+90,14),steel,s*(vx/2+30),(vz+90)/2+40,-vy/4);part(mm,Bx(44,12,58),black,s*(vx/2+55),vz+142,-vy/4)});
  part(mm,round(vx+156,20,44,10),black,0,vz+138,-vy/4);part(mm,Bx(vx+40,4,8),led,0,vz+134,-vy/4+14);
  part(c.gantry,Bx(vx+96,8,8),steel,0,6,-vy/4+22);part(c.gantry,Bx(vx+96,3,5),black,0,-8,-vy/4+22);[-1,1].forEach(s=>part(c.gantry,round(52,52,56,10),black,s*(vx/2+56),-26,-vy/4));
  const h2=c.carriage,z=-vy/4+40;part(h2,round(74,78,52,12),black,0,-52,z);part(h2,Bx(60,5,2),acc,0,10,z+27);part(h2,new THREE.TorusGeometry(17,3,8,28),steel,0,-14,z+28);for(let i=0;i<5;i++)part(h2,Bx(3,15,2),dark,Math.cos(i*1.257)*8,-14+Math.sin(i*1.257)*8,z+28,0,0,i*1.257);part(h2,Bx(26,14,22),steel,0,-44,-vy/4+20);part(h2,Bx(30,3,3),led,0,-54,z+22);
  const sc=part(mm,round(92,8,58,6),black,vx/2+40,42,vy/2+92,.9);part(mm,new THREE.PlaneGeometry(80,48),new THREE.MeshBasicMaterial({map:screenTex()}),vx/2+40,54,vy/2+99,-.67);
  c.spoolMesh=spool(mm,-(vx/2+128),vz*.72+70,-vy/4,92,58,0xe8e8e8,0,PI/2);part(mm,Bx(70,10,16),black,-(vx/2+92),vz*.72+70,-vy/4);
  const cv=new THREE.CatmullRomCurve3([new THREE.Vector3(-(vx/2+100),vz*.72+150,-vy/4),new THREE.Vector3(-vx*.3,vz+250,-vy/4),new THREE.Vector3(0,vz+110,-vy/4+16)]);part(mm,new THREE.TubeGeometry(cv,30,3,6),mt(0xdfe6ee,{transparent:true,opacity:.75}),0,0,0);
 }else{const W2=vx+146,H2=vz+232,D2=vy+146;
  part(mm,round(W2,30,D2,18),black,0,0,0);part(mm,round(W2,26,D2,18),black,0,H2+14,0);[-1,1].forEach(a=>part(mm,Bx(4,8,D2-60),led,a*(vx/2+42),H2+4,0));
  [-1,1].forEach(a=>[-1,1].forEach(b=>part(mm,round(34,H2-10,34,9),dark,a*(vx/2+58),24,b*(vy/2+58))));
  [-1,1].forEach(a=>part(mm,Cy(6,vz+120,14),steel,a*(vx/2+20),(vz+120)/2+40,-vy/2-20));
  part(mm,Bx(vx+60,8,8),steel,0,vz+146,-vy/2-10);part(c.head,Bx(vx+60,6,6),steel,0,12,14);part(c.head,round(76,74,66,12),black,0,-56,0);part(c.head,Bx(62,4,2),acc,0,4,34);part(c.head,new THREE.TorusGeometry(17,3,8,28),steel,0,-24,35);part(c.head,Bx(30,3,3),led,0,-60,30);
  part(mm,round(110,10,66,6),black,vx/2-18,H2+30,vy/2+74,1.05);part(mm,new THREE.PlaneGeometry(94,54),new THREE.MeshBasicMaterial({map:screenTex()}),vx/2-18,H2+46,vy/2+82,-.52);
  if(mc.enc){part(mm,Bx(8,90,14),steel,vx/2+34,H2*.55,vy/2+72)}
  if(mc.ams||mc.enc){part(mm,round(W2*.86,24,150,20),black,-10,H2+40,-vy*.12);const cols=[0xff7a2b,0x35c4b4,0xe8e2d2,0x3d7be0];cols.forEach((k,i)=>{const s=spool(mm,-10+(i-1.5)*W2*.2,H2+112,-vy*.12,52,W2*.15,k,0,PI/2);if(!i)c.spoolMesh=s});const gl=part(mm,Bx(W2*.86,92,150),mt(0xbcd6e4,{transparent:true,opacity:.2,roughness:.08,metalness:.1}),-10,H2+116,-vy*.12);gl.castShadow=false}
  else c.spoolMesh=spool(mm,vx/2+112,vz*.6,-vy*.2,92,58,0xe8e8e8,0,PI/2);
 }
 // keep the colour changer working on the new spool
 c.spoolColor=hex=>{if(c.spoolMesh)c.spoolMesh.material.color.set(hex)}}
const setM=W.setMachine;W.setMachine=function(mc,o){const c=setM(mc,o);try{if(mc.eng==='fdm'&&!c.ender&&mc.vol[0]<700&&c.bed)dress(c,mc)}catch(e){console.warn(e)}W.scene.traverse(x=>{if(x.isMesh&&x.material&&x.material.color&&x.material.color.getHex()===0x8a6a48&&!x.material._w){x.material._w=1;x.material.color.setHex(0x5b3d28);x.material.roughness=.5}});return c};

/* ---------- live showroom ---------- */
const NAMES={};LS.GROUPS.forEach(x=>{const p=x.label.split(' — ');NAMES[x.key]=p[1]&&LS.GROUPS.filter(y=>y.label.split(' — ')[0]===p[0]).length>1?p[1]+' ('+p[0].toLowerCase()+')':p[0]});
{const seen={};LS.GROUPS.forEach(x=>{let n=NAMES[x.key];n=n[0].toUpperCase()+n.slice(1);if(seen[n]){const m=LS.MACHINES.find(k=>k.grp===x.key);n+=' · '+(m?m.name.split(' ')[0]:x.key)}seen[n]=1;NAMES[x.key]=n})}
const show={sel:null,sim:null,ctl:null,t:0,on:false,parsed:null};
const SHOWN=['vase','gear','stand','bracket','cube'];
function demoPrint(mc){show.sim=null;show.parsed=null;show.part=0;const ctl=show.ctl;
 try{if(mc.eng==='fdm'&&mc.vol[0]<700){const pla=LS.MATS.find(m=>m.name==='PLA'),cfg=LS.fdmCfg(mc,pla);cfg.infill=.12;cfg.lh=cfg.lh1=Math.max(cfg.lh,.28);const id=pick(SHOWN),r=LS.slicePath(LS.cloneScaled?LS.cloneScaled(id,2.4):id,mc,cfg);const P=LS.parseProgram(r.gcode,'fdm');ctl.beadH=cfg.lh;ctl.beadW=cfg.w;const col=pick(['#ff7a2b','#35c4b4','#3d7be0','#e8e2d2','#d8433b','#7cc24a']);ctl.initBeads(P,col,'fdm');ctl.spoolColor&&ctl.spoolColor(col);
   const sim=new LS.Sim(mc,LS.factoryCond(mc),{kind:'fdm'});sim.hot=205;sim.bed=60;let ptr=0;sim.log=[];sim.onEvent=e=>{if(e.t==='seg'){const i=P.lineSeg[e.line];if(i>=0){for(;ptr<i;ptr++)ctl.beadEvent(ptr,0);ctl.beadEvent(i,0);ptr=i+1}}else if(e.t==='done')show.hold=4};sim.opts={kind:'fdm',mat:pla};sim.load(r.gcode);sim.hot=205;sim.bed=60;show.sim=sim;show.parsed=P;show.rate=Math.max(20,r.stats.time/26);show.hold=0}
  else if(ctl.setPart&&['resin','powder','binder','jet'].includes(mc.eng)){ctl.setPart(pick(SHOWN),pick(['#ff7a2b','#c9d2da','#35c4b4']));ctl.setPartProgress(0);show.grow=0}}catch(e){show.sim=null}}
let demoT=0;
function choose(m){show.sel=m;show.ctl=W.setMachine(m);if(show.ctl.revealAll)show.ctl.revealAll();show.grow=null;show.sim=null;clearTimeout(demoT);demoT=setTimeout(()=>{if(show.on&&show.sel===m)demoPrint(m)},260);detail(m)}
function detail(m){const d=$('#srd');if(!d)return;d.innerHTML='';const kit=/Ender-2/.test(m.name),fdm=m.eng==='fdm';
 const rows=[['Builds up to',m.vol.join(' × ')+' mm'],['Price',G.money(m.price)],m.tMax?['Nozzle and bed',m.tMax+' °C / '+m.bedMax+' °C']:null,m.rpmMax?['Spindle',m.rpmMax+' rpm']:null,['Starting cash',G.money(Math.round(500+Math.min(m.price,250000)*.12))]].filter(Boolean);
 d.append(h('div',null,h('h2',{text:m.name}),h('p',{text:kit?'A boxed kit. Bolt it together part by part, wire it, level it, then print a test cube before it will take paid work.':'Arrives in one piece. Commission it with a short guide, or skip straight to printing.'}),h('dl',null,...rows.map(r=>h('div',null,h('dt',{text:r[0]}),h('dd',{text:r[1]}))))),
  h('div',{class:'acts'},btn(kit?'Build this kit':'Open shop with it',()=>leaveShow(()=>G.newGame(m.id)),'primary big'),btn('Skip the setup, just print',()=>leaveShow(()=>G.quickStart(m.id)),'big'),...(fdm&&m.vol[0]<700?[btn('Rush Hour with this printer',()=>leaveShow(()=>rushStart(m.id)),'big')]:[])))}
function leaveShow(fn){show.on=false;show.sim=null;clearTimeout(demoT);$('#select').classList.remove('show');W._fit='';fn()}
const base=UI.buildSelect;
UI.buildSelect=function(){
 base();const root=$('#select'),farms=root.querySelector('.farms'),fbtn=[...root.querySelectorAll('.modes .btn')].find(b=>/Farm/.test(b.textContent));
 [...root.children].forEach(e=>{if(e!==farms)e.style.display='none'});root.classList.add('show');
 const sv=G.hasSave(),best=D.store.get('ls.rush',0);
 const list=h('div',{id:'srl'}),cat=h('select',{'aria-label':'Kind of machine'}),q=h('input',{type:'search',placeholder:'Search '+LS.MACHINES.length+' machines','aria-label':'Search machines'});
 LS.GROUPS.forEach(x=>cat.append(h('option',{value:x.key,text:NAMES[x.key]+' ('+LS.MACHINES.filter(m=>m.grp===x.key).length+')'})));cat.value=S.selGrp||'fdm';
 const draw=()=>{list.innerHTML='';const t=q.value.trim().toLowerCase();S.selGrp=cat.value;const ms=LS.MACHINES.filter(m=>t?(m.name+' '+m.grpLabel).toLowerCase().includes(t):m.grp===cat.value);
  ms.forEach(m=>{const b=h('button',{type:'button',class:show.sel===m?'on':''},h('b',{text:m.name}),h('span',{text:m.vol.join(' × ')+' mm'+(/Ender-2/.test(m.name)?' · build it yourself':'')}),h('em',{text:G.money(m.price)}));b.onclick=()=>{choose(m);[...list.children].forEach(c=>c.classList.toggle('on',c===b))};list.append(b)});
  if(!ms.length)list.append(h('p',{class:'muted',text:'No machine by that name. Try a maker, such as Prusa.'}))};
 cat.onchange=()=>{q.value='';draw();const f=LS.MACHINES.find(m=>m.grp===cat.value);if(f){choose(f);draw()}};q.oninput=draw;
 const big=(t,s,fn,c)=>{const b=h('button',{type:'button',class:c||''});b.append(t,h('small',{text:s}));b.onclick=fn;return b};
 const sr=h('div',{id:'sr'},h('h1',null));sr.firstChild.innerHTML='Layer <i>Shift</i>';sr.append(h('p',{class:'muted',style:'margin:0 0 0 36px;font-size:13px',text:'Produced by Jack Orville Rose Jr'}));
 if(sv)sr.append(h('div',{class:'sv'},h('span',{text:'Your shop: '+(sv.farm?LS.FARMS.find(f=>f.id===sv.farm).name:LS.machine(sv.mcId).name)+', '+G.money(sv.cash)}),btn('Continue',()=>leaveShow(()=>G.continueGame(sv)),'primary')));
 sr.append(h('div',{class:'go'},big('Rush Hour',best?'Best shift '+G.money(best):'Five minutes, a queue at the door',()=>leaveShow(()=>rushStart(show.sel&&show.sel.eng==='fdm'&&show.sel.vol[0]<700?show.sel.id:'bambu-lab-a1')),'hot'),big('Print farm','Run 9 to 18 machines at once',()=>{fbtn&&fbtn.click();const back=[...farms.querySelectorAll('.btn')].pop();back.addEventListener('click',e=>{e.stopImmediatePropagation();farms.style.display='none'},true);farms.querySelectorAll('.fcard .btn').forEach(b=>b.addEventListener('click',()=>leaveShow(()=>{}),true))}),big('Watch a build','The kit goes together by itself',()=>leaveShow(()=>G.demo())),big('Just print','Ready-made shop, no setup',()=>leaveShow(()=>G.quickStart('bambu-lab-a1')))),
  h('div',{class:'pickrow'},cat,q),list);
 root.append(sr,h('div',{id:'srd'}));show.on=true;show.t=0;draw();choose(show.sel||LS.machine('bambu-lab-a1'));draw();const on=list.querySelector('.on');on&&on.scrollIntoView({block:'nearest'})};
const fit=W.fit;W.fit=function(){if(!show.on)return fit();const w=innerWidth,hh=innerHeight,small=w<=900,k='show'+w+'/'+hh;if(W._fit===k)return;W._fit=k;if(small)W.camera.setViewOffset(w,hh,0,-hh*.24,w,hh);else W.camera.setViewOffset(w,hh,-215,26,w,hh);W.camera.updateProjectionMatrix()};
let lt=performance.now();
const render=W.render;W.render=function(){const n=performance.now(),dt=Math.min(.05,(n-lt)/1000);lt=n;
 if(show.on&&!D.isOpen){show.t+=dt;const m=show.sel,fl=m&&m.floor,enc=m&&m.eng==='fdm'&&(m.enc||show.ctl&&show.ctl.kin==='bedZ')&&!fl,r=(fl?3.3:enc?1.95:1.62)*(innerWidth<=900?1.25:1),a=.35+Math.sin(show.t*.16)*.75,y=fl?1.75:1.72,tx=0,ty=fl?1.0:enc?1.42:1.27,tz=-1.7,c=G.cam;
  c.tw=null;c.x=tx+Math.sin(a)*r;c.z=clamp(tz+Math.cos(a)*r,-4.4,4.6);c.y=y;c.yaw=Math.atan2(c.x-tx,c.z-tz);c.pitch=Math.atan2(ty-y,Math.hypot(c.x-tx,c.z-tz));
  const cam=W.camera;cam.position.set(c.x,c.y,c.z);cam.rotation.order='YXZ';cam.rotation.set(c.pitch,c.yaw,0);
  if(show.sim&&show.ctl){if(show.hold>0){show.hold-=dt;if(show.hold<=0){show.ctl.clearBeads();demoPrint(show.sel)}}else show.sim.update(dt*show.rate);show.sim&&show.ctl.sync(show.sim,dt,n/1000)}
  else if(show.grow!=null&&show.ctl){show.grow=(show.grow+dt*.09)%1.35;show.ctl.setPartProgress(Math.min(1,show.grow))}}
 if(R)rushTick(dt);render()};

/* ---------- Rush Hour ---------- */
const WHO=['Maya','Dev','Ottoline','Sam','Priya','Gus','Nan Ruth','Coach Bell','Theo','Ines','Mr. Okafor','Lena'],COLS=['White','Black','Red','Blue','Green','Orange','Yellow'];
const QUAL=[{id:'draft',n:'Draft',s:'fast, up to 70',lh:.32,cap:70,sec:9},{id:'std',n:'Standard',s:'up to 86',lh:.2,cap:86,sec:15},{id:'fine',n:'Fine',s:'slow, up to 99',lh:.12,cap:99,sec:23}];
const TROUBLE=[['One corner of the first layer is peeling off the plate.','Warm the bed by 10 °C',['Speed the print up','Turn the fan to full']],
['Fine hairs are stretching between the tall parts.','Cool the nozzle by 10 °C',['Heat the nozzle by 10 °C','Switch retraction off']],
['The extruder is clicking and the lines have gaps.','Slow down and heat the nozzle a little',['Raise the fan speed','Tighten the bed springs']],
['Every layer has started landing 2 mm to the left.','Tighten the X belt',['Lower the bed temperature','Add more infill']],
['The overhang is drooping into the air below it.','Turn the part fan up',['Turn the part fan off','Raise the nozzle temperature']],
['The filament is popping and spitting steam.','Swap in a dry spool',['Print faster','Lower the bed']],
['The nozzle is scraping the plate on the first layer.','Raise the Z offset a touch',['Lower the Z offset','Raise the flow']],
['The spool has a loop crossed over and is starting to bind.','Pause and free the spool',['Increase the retraction','Heat the bed']],
['Layers are splitting apart on a tall ABS-style part.','Close the draughts and cut the fan',['Open a window','Print it cold']],
['Corners are bulging where the head changes direction.','Slow down at the corners',['Raise the flow','Heat the bed']]];
let R=null;
/* close-up places to watch a print from */
const VIEW=[[[-.55,1.66,-.75],[-.14,1.2,-1.72]],[[.42,1.74,-.7],[-.1,1.2,-1.72]],[[-.12,1.86,-.62],[-.12,1.18,-1.72]]];
function close(){const v=pick(VIEW),dx=v[1][0]-v[0][0],dz=v[1][2]-v[0][2],c=G.cam;let y=Math.atan2(-dx,-dz)-c.yaw;while(y>PI)y-=2*PI;while(y<-PI)y+=2*PI;c.tw={t:0,x0:c.x,z0:c.z,y0:c.y,yaw0:c.yaw,x1:v[0][0],z1:v[0][2],y1:v[0][1],yaw1:c.yaw+y,p0:c.pitch,p1:Math.atan2(v[1][1]-v[0][1],Math.hypot(dx,dz))}}
function rushStart(id){
 S.demo=true;G.quickStart(id);UI.open(null);document.body.classList.add('rush');$('#toasts').innerHTML='';
 const pla=LS.MATS.find(m=>m.name==='PLA');COLS.forEach(c=>S.inv[pla.id+'|'+c]=5000);
 R={id,t:300,cash:0,q:1,tk:[],next:0,served:0,lost:0,score:[],streak:0,job:null,tr:null,pla,n:0,last:[]};$('#rush').classList.add('on');$('#rq').classList.add('on');
 addTicket();addTicket();drawQ();close();D.tip('Pick an order, choose how fine to print it, and fix whatever goes wrong before the clock runs out.',7000)}
function addTicket(){if(R.tk.length>=3)return;const ids=['cube','cyl','tube','vase','cone','sphere','gear','bracket','stand','torus'].filter(i=>LS.MODELS[i]&&!R.last.includes(i)),m=pick(ids);R.last=R.last.concat(m).slice(-4);
 const min=pick(R.n<2?[50,60]:[50,60,75,80,90]);const life=min>=90?78:min>=75?68:56;R.tk.push({k:++R.n,m,name:LS.MODELS[m].name.replace(/\s*\(.*|\s\d.*mm.*/,''),who:pick(WHO),col:pick(COLS),min,pay:Math.round(14+min*.28+Math.random()*12),life,left:life});R.next=7+Math.random()*7;drawT()}
function drawQ(){const b=$('#rq');b.innerHTML='';QUAL.forEach((q,i)=>{const x=h('button',{type:'button',class:R.q===i?'on':''},q.n,h('small',{text:q.s}));x.onclick=()=>{R.q=i;drawQ()};b.append(x)});R.msg=h('p',{text:''});b.append(R.msg);say()}
function say(t){if(!R||!R.msg)return;R.msg.textContent=t||(R.job?'Printing for '+R.job.who:'Pick an order from the queue')}
function drawT(){const b=$('#rush');b.innerHTML='';R.el={};b.append(h('div',{class:'top'},h('div',null,h('b',{id:'rtm'}),h('div',null,h('span',{text:'until closing'}))),h('div',{class:'c'},h('b',{id:'rca'}),h('div',null,h('span',{id:'rst',text:''})))));
 R.tk.forEach(t=>{const x=h('button',{type:'button',class:'tk'+(R.job===t?' now':'')},h('u',{style:{background:LS.colorHex(t.col)}}),h('b',{text:t.name}),h('span',{text:t.who+' wants '+t.col.toLowerCase()+', quality '+t.min}),h('em',{text:'$'+t.pay}),h('i'));x.onclick=()=>take(t);b.append(x);R.el[t.k]=x.lastChild});rushHud()}
function rushHud(){const s=Math.max(0,Math.ceil(R.t)),a=$('#rtm'),b=$('#rca'),c=$('#rst');if(a)a.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(b)b.textContent='$'+R.cash;if(c)c.textContent=R.streak>1?R.streak+' happy in a row':'taken so far';R.tk.forEach(t=>{const e=R.el[t.k];if(e){const f=t.left/t.life;e.style.width=f*100+'%';e.style.background=f>.5?'#4cd689':f>.22?'#f2c14e':'#ff6b5e'}})}
function take(t){if(!R||R.job||R.swap){say('The printer is busy. Finish this one first.');return}
 const key=R.pla.id+'|'+t.col;R.job=t;t.held=true;const go=()=>{if(!R||R.job!==t)return;R.swap=0;S.loaded={id:R.pla.id,color:t.col,key};S.useKey=key;const c=W.ctl();c.spoolColor&&c.spoolColor(LS.colorHex(t.col));
   const q=QUAL[R.q],cfg=LS.fdmCfg(S.mc,R.pla);cfg.lh=Math.min(q.lh,(S.mc.nozzle||.4)*.8);cfg.lh1=Math.max(.2,cfg.lh);if(q.id==='draft')cfg.infill=.1;t.q=q;t.pen=0;let r;const id=LS.cloneScaled(t.m,Math.min(2,.42*S.mc.vol[0]/60));try{r=LS.slicePath(id,S.mc,cfg)}catch(e){R.job=null;t.held=false;say('That one would not slice. Try another.');return}
   S.bedBusy=false;S.run=null;S.sim.hot=205;S.sim.bed=60;if(!G.start({kind:'fdm',mode:'fdm',text:r.gcode,stats:r.stats,modelId:id,modelBase:t.m,gate:t.m,cfg,mat:R.pla,matKey:key,label:t.name,color:LS.colorHex(t.col)})){R.job=null;t.held=false;drawT();return}
   S.sim.hot=cfg.tN;S.sim.bed=cfg.tB;S.warp=Math.max(30,r.stats.time/q.sec);UI.open(null);close();R.trAt=Math.random()<.78?.2+Math.random()*.5:9;say()};
 if(!S.loaded||S.loaded.key!==key){R.swap=1.8;R.go=go;say('Changing to '+t.col.toLowerCase()+' filament');}else go();drawT()}
function trouble(){const t=pick(TROUBLE),o=[t[1],...t[2]].sort(()=>Math.random()-.5),b=$('#rt');b.innerHTML='';b.append(h('h3',{text:t[0]}));const w=h('div');o.forEach(x=>{const k=h('button',{type:'button',text:x});k.onclick=()=>fix(x===t[1],t[1]);w.append(k)});b.append(w,h('i'));b.classList.add('on');R.tr={left:9,ok:t[1]};D.chime([330,262],.1)}
function fix(ok,right){$('#rt').classList.remove('on');R.tr=null;if(ok){D.chime([660,880],.1);D.tip('Good call. The print is saved.',1800)}else{R.job&&(R.job.pen+=24);D.chime([196,156],.12);D.tip('That needed: '+right.toLowerCase()+'.',3600)}}
function done(p){const t=R.job;if(!t)return;$('#rt').classList.remove('on');R.tr=null;const q=clamp(Math.round(Math.min(p.score+4,t.q.cap)-t.pen-Math.random()*3),5,99);R.job=null;R.tk=R.tk.filter(x=>x!==t);
 try{p.onBed=false;S.bedBusy=false;S.lastRun=null;const c=W.ctl();setTimeout(()=>{if(!S.run){c.clearBeads()}},500)}catch(e){}
 if(q>=t.min){R.streak++;const tip=R.streak>=3?Math.min(12,R.streak*2):0,pay=Math.round(t.pay*(.65+.35*t.left/t.life)*(.7+.3*q/100))+tip;R.cash+=pay;R.served++;R.score.push(q);D.chime([523,659,784,1047],.11);D.tip(t.who+': quality '+q+', paid $'+pay+(tip?' with a $'+tip+' streak tip':''),2800)}
 else{R.lost++;R.streak=0;D.chime([233,175],.12);D.tip(t.who+' handed it back: quality '+q+', wanted '+t.min+'.',3400)}
 drawT();say();if(R.tk.length<2)R.next=Math.min(R.next,1.2)}
const fin=G.finishRun;G.finishRun=function(ab,why){fin.apply(this,arguments);if(R&&!G._bg)done(S.lastPart)};
const toast=G.toast;G.toast=function(m,k){if(R||(show.on&&!/save|Delete/.test(m)))return;toast(m,k)};
function rushTick(dt){if(D.isOpen||R.over)return;R.t-=dt;if(R.swap){R.swap-=dt;if(R.swap<=0){R.swap=0;R.go()}}
 R.next-=dt;if(R.next<=0&&R.t>25)addTicket();let gone=false;R.tk.forEach(t=>{t.left-=dt*(t.held?.45:1);if(t.left<=0&&!t.held){gone=true;R.lost++;R.streak=0;D.tip(t.who+' got tired of waiting and left.',2600)}t.left=Math.max(0,t.left)});if(gone){R.tk=R.tk.filter(t=>t.left>0||t.held);drawT()}
 if(R.job&&S.run&&!R.tr&&S.sim.progress()>R.trAt){R.trAt=9;trouble()}if(R.tr){R.tr.left-=dt;$('#rt').lastChild.style.width=clamp(R.tr.left/9*100,0,100)+'%';if(R.tr.left<=0)fix(false,R.tr.ok)}
 rushHud();if(R.t<=0)rushEnd()}
function rushEnd(){R.over=true;$('#rt').classList.remove('on');S.run=null;S.sim&&S.sim.stop();const st=R.cash>=560?3:R.cash>=360?2:R.cash>=160?1:0,old=D.store.get('ls.rush',0),nb=R.cash>old;if(nb)D.store.set('ls.rush',R.cash);
 const b=$('#re'),av=R.score.length?Math.round(R.score.reduce((a,c)=>a+c,0)/R.score.length):0,row=(a,c)=>[h('dt',{text:a}),h('dd',{text:c})],id=R.id;b.innerHTML='';
 const s=h('div',{class:'st'});s.innerHTML='<b>'+'★'.repeat(st)+'</b>'+'★'.repeat(3-st);s.setAttribute('aria-label',st+' of 3 stars');
 b.append(h('div',null,h('h2',{text:st===3?'What a shift':st===2?'Solid shift':st===1?'You kept the lights on':'Tough crowd today'}),s,h('dl',null,...row('Taken','$'+R.cash),...row('Orders delivered',String(R.served)),...row('Customers lost',String(R.lost)),...row('Average quality',av?av+' of 100':'none'),...row(nb?'New best shift':'Best shift','$'+Math.max(old,R.cash))),h('div',{class:'row'},btn('Work another shift',()=>{rushOff();rushStart(id)},'primary big'),btn('Back to the showroom',()=>{rushOff();G.menu()},'big'))));b.classList.add('on');D.chime(st>1?[523,659,784,1047,1319]:[392,330],.12);b.querySelector('button').focus()}
function rushOff(){R=null;document.body.classList.remove('rush');['#rush','#rq','#rt','#re'].forEach(x=>$(x).classList.remove('on'));S.run=null;S.demo=false;S.mcId=null}
const menu=G.menu;G.menu=function(){if(R)rushOff();$('#re').classList.remove('on');menu.apply(this,arguments)};
LS.rush={start:rushStart,get s(){return R},take,fix,end:rushEnd};LS.show=show;

/* ---------- menu, controller, picture ---------- */
const uiOpen=()=>show.on||!!R||!!S.panel||S.demo||!!document.querySelector('.modal')||!S.sim||!!document.querySelector('.sup-ov,#sup,[data-supplies]');
setInterval(()=>document.body.classList.toggle('walk',!uiOpen()),300);
const use=()=>{const k=W.pick(innerWidth/2,innerHeight/2);if(k){if(k.entry.type==='unit')G.switchUnit(k.entry.idx);else UI.openStation(k.entry.type)}else D.tip('Point at the printer, computer, shelf, bench or job board, then press A.',2600)};
addEventListener('DOMContentLoaded',start);if(document.readyState!=='loading')start();
let did=0;function start(){if(did++)return;D.init({title:'Layer Shift',version:'2.0, with Rush Hour',accent:'#ff8a2b',at:'left:2px;top:2px',home:'../../../index.html',file:'layer-shift',
 esc:()=>!S.panel&&!document.querySelector('.modal')&&!$('#re').classList.contains('on'),
 items:()=>show.on?[]:[{label:R?'Leave the shift':'Save and go to the showroom',fn:()=>{G.menu()}}],
 quality:(r,q)=>{const n=W.renderer;if(!n)return;n.setPixelRatio(r);n.shadowMap.enabled=q!=='low';n.shadowMap.needsUpdate=true;W.scene.traverse(o=>{if(o.material)o.material.needsUpdate=true});W.resize()},
 shot:()=>{W.renderer.render(W.scene,W.camera);return W.renderer.domElement},
 help:[['Walk','Left stick','W A S D or arrows'],['Look','Right stick','Drag'],['Use what you point at','A','Click it'],['Go to a station','D-pad: guide, computer, machine, shelf','G  C  M  T'],['Workbench, job board','X, Y','B, J'],['Slow or speed up time','LB / RB','The − and + at the top'],['Pointer in any panel','Left stick moves it, A presses, B closes','Mouse'],['Menu','Start','Esc, or the button top left']],
 pad:{ui:uiOpen,walk:true,view:'#c',look:(x,y)=>{const c=G.cam;c.tw=null;c.yaw-=x*.0026;c.pitch=clamp(c.pitch-y*.0024,-1.2,1.2)},run:['Shift','ShiftLeft'],hello:'Controller ready. Left stick walks, A uses what you point at, Start opens the menu.',
  map:{0:use,2:()=>UI.openStation('bench'),3:()=>UI.openStation('board'),4:()=>$('#wdn').click(),5:()=>$('#wup').click(),12:()=>UI.openStation('guide'),13:()=>UI.openStation('machine'),14:()=>UI.openStation('shelf'),15:()=>UI.openStation('comp')},back:()=>{if(S.panel)UI.open(null);else D.tapKey('Escape','Escape')}}})}
})(window);
