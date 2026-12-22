import re
s=open('index.base.html').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a[:70],s.count(a))
    s=s.replace(a,b)
rep("*,*::before,*::after{border-radius:0!important}\n","")
rep('<div id="panel" hidden><div class="card" role="dialog" aria-modal="true"><div class="ph"><h2 id="ptitle"></h2><button id="pclose" aria-label="Close">✕</button></div><div id="pbody"></div></div></div>',
 '<div id="panel" hidden><div class="card" role="dialog" aria-modal="true"><div class="isl"></div><div class="sbar"><span id="sbt">9:41</span><span class="sbi"><span class="sg"><i style="height:4px"></i><i style="height:6px"></i><i style="height:8px"></i><i style="height:10px"></i></span><span class="bat"></span></span></div><div class="ph"><h2 id="ptitle"></h2><button id="pclose" aria-label="Close">Done</button></div><div id="pbody"></div><div class="hbar" id="hbar" title="Close"></div></div></div>\n<style>'+open('ios.css').read()+'</style>\n<div id="fade"></div><div id="notif"><div class="ni">C</div><div><div id="nt1"></div><div id="nt2"></div></div></div>')
rep('<div id="alarm" class="hud"></div>','<div id="alarm" class="hud"></div>\n<div id="music" class="hud"></div><div id="hcard" class="hud"></div>')
rep("scene.add(new THREE.HemisphereLight(0xfff1d6,0x3a2a1c,.62));","const hemi=new THREE.HemisphereLight(0xfff1d6,0x3a2a1c,.62);scene.add(hemi);")
rep("sun.shadow.camera.updateProjectionMatrix();scene.add(sun);","sun.shadow.camera.updateProjectionMatrix();scene.add(sun);const c0=scene.children.length;")
rep("const COL=[];const colBox=","const COL=[];const COLS={1:COL};const colBox=")
rep("const PROX=[],proxMat=","const PROX=[],PROXS={1:PROX},proxMat=")
rep("LIB.p.g.add(libProxy);PROX.push(libProxy);","LIB.p.g.add(libProxy);")
rep("/* ---------- MARKERS ---------- */","const FLR={};const g1=new THREE.Group();scene.children.slice(c0).forEach(o=>g1.add(o));scene.add(g1);FLR[1]={g:g1,name:'Ground'};LIB.floor=1;\n/* ---------- MARKERS ---------- */")
rep("stepT:0,lastZ:20.6};","stepT:0,lastZ:20.6,floor:1,runT:0,gyS:0};")
# guide hooks
rep("$('#guide').style.display='flex'}","$('#guide').style.display='flex';setGuideT(V.x,aisleZ(id),1,works[B.work[id]].title)}")
rep("$('#guide').style.display='none'}","$('#guide').style.display='none';glineHide()}")
# extra titles
extra="""[[6,'3D Graphics Programming','Algorithms'],[0,'1001 Calculus Problems','Calculus'],[2,'2nd-Year Organic Chemistry','Organic Chemistry'],[3,'Understanding Cells','Cell Biology'],[1,'Universe: A Physics Primer','Astrophysics'],[4,'Voices of the Ancient World','Ancient Civilizations'],[7,'Vocabulary Builder: Spanish','Spanish Grammar'],[5,'X Marks the Spot: Plot in Fiction','The Novel'],[1,'X-Rays and Waves','Optics'],[3,'Yeast, Fermentation and You','Microbiology'],[6,'Your First Algorithms','Algorithms'],[0,'Zero: A Number Story','Real Analysis'],[2,'#Chemistry Lab Notebook','Analytical Chemistry'],[6,'@Home with Networks','Computer Networks'],[5,'"Quoted" Poetry: Reading Closely','Poetry & Poetics'],[7,'&c. Latin Abbreviations','Latin Fundamentals'],[4,'(Re)Thinking History','World History'],[0,'$ and Sense: Math of Money','Probability & Statistics'],[1,'Kinetic Theory of Gases','Thermodynamics'],[5,'Writing Workshop','Creative Writing'],[1,'Waves and Oscillations','Optics'],[3,'Jungle Ecology Field Guide','Ecology'],[4,'Quest for the Silk Road','World History'],[0,'Quadratic Forms','Linear Algebra']].forEach(([s,title,topic],k)=>{const r=rng(5000+k*13),S=SUBJ[s],ln=pick(r,LN);const w={s,ti:0,pi:0,topic,title,author:pick(r,FN)+' '+ln,ed:1+Math.floor(r()*8),call:`${String(S.base).padStart(3,'0')}.9${k%9} ${ln.slice(0,3).toUpperCase()}`,col:new THREE.Color().setHSL((((S.hue+(r()-.5)*70)/360)+1)%1,.35+r()*.45,.2+r()*.38),w:.05+r()*.075,h:.27+r()*.15,d:.22+r()*.08,pop:.5+r()*1,copies:[]};w.id=works.length;works.push(w);subjWorks[s].push(w)});
"""
rep("const ROWZ=[-18,-13.5,-9,-4.5]",extra+"const ROWZ=[-18,-13.5,-9,-4.5]")
# cabinet
a=s.index("// card catalog cabinet\n");b=s.index("// circulation desk")
cab="""// card catalog cabinet (28 labelled drawers)
const LETS='ABCDEFGHIJKLMNOPQRSTUVWXYZ#@'.split('');
const cabTex=canvasTex(512,420,(g,w,h)=>{g.fillStyle='#6a3f20';g.fillRect(0,0,w,h);for(let r=0;r<4;r++)for(let c=0;c<7;c++){const x=6+c*72,y=6+r*102,i=r*7+c;g.fillStyle='#8d5c34';g.fillRect(x,y,66,96);g.strokeStyle='#4a2c14';g.lineWidth=3;g.strokeRect(x+1,y+1,64,94);g.fillStyle='#ead9a8';g.fillRect(x+10,y+14,46,32);g.fillStyle='#2a1a0c';g.font='700 26px Figtree, sans-serif';g.textAlign='center';g.fillText(LETS[i],x+33,y+39);g.fillStyle='#c9a24a';g.fillRect(x+23,y+62,20,10);g.fillStyle='#8a6a2a';g.fillRect(x+25,y+72,16,3)}});
box('woodD',-4.2,.1,9,2.6,.2,.8);box('woodL',-4.2,1.15,9,2.4,1.9,.6);plane(2.3,1.8,new THREE.MeshPhongMaterial({map:cabTex}),-4.2,1.15,9.302,0);colBox(-4.2,9,2.6,.8);proxy('cab',-4.2,1.1,9.1,2.4,2.1,.7);
"""
s=s[:a]+cab+s[b:]
# frame / input patches
rep("G.min+=dt;if(G.min>=1260)","lookStep(dt);G.min+=dt;if(G.min>=1260)")
rep("if(!P.seat){let f=0,s=0;if(keys.has('KeyW')||keys.has('ArrowUp'))f++;if(keys.has('KeyS')||keys.has('ArrowDown'))f--;if(keys.has('KeyD')||keys.has('ArrowRight'))s++;if(keys.has('KeyA')||keys.has('ArrowLeft'))s--;",
    "if(!P.seat&&!P.ride){let f=0,s=0;if(keys.has('KeyW'))f++;if(keys.has('KeyS'))f--;if(keys.has('KeyD'))s++;if(keys.has('KeyA'))s--;")
rep("const run=keys.has('ShiftLeft')||keys.has('ShiftRight')||P.run;","const run=(keys.has('ShiftLeft')||keys.has('ShiftRight')||P.run)&&(window.__stam?window.__stam():true);")
rep("const sp=(run?5.4:2.6)*dt","const sp=(run?5.4:2.6)*dt*(window.__stroll?window.__stroll():1)")
rep("P.stepT+=dt*(run?11:7);","P.stepT+=dt*(run?11:7);P.runT=run?(P.runT||0)+dt:0;")
rep("}else P.noise=Math.max(0,P.noise-30*dt)}","}else{P.noise=Math.max(0,P.noise-30*dt);P.runT=0}}")
rep("camera.position.set(P.x,(P.seat?sitH:1.62)+bob,P.z);","camera.position.set(P.x,(P.seat?sitH+(P.seat.y||0):1.62+(P.gyS||0))+bob,P.z);")
rep("if(V.z<1&&dist<26){","if(V.z<1&&dist<26&&LIB.floor===P.floor){")
rep("renderer.render(scene,camera)}","extraUpdate(dt,t);renderer.render(scene,camera)}")
rep("const hit=ray.intersectObjects(PROX,false)[0];","const hit=ray.intersectObjects(hoverList(),false)[0];")
rep("if(hover){const t=hover.type;","if(hover){const t=hover.type;const xp=extraPrompt(hover);if(xp!=null)h=xp;else")
rep("function interact(){if(panelKind)return;audio();const t=hover&&hover.type;","function interact(){if(panelKind)return;audio();if(extraInteract(hover))return;const t=hover&&hover.type;")
rep("function blocked(x,z){","function blocked(x,z,f=P.floor){")
rep("for(const c of COL){const cx=","for(const c of (COLS[f]||[])){const cx=")
rep("function area(){const x=P.x,z=P.z;","function area(){const x=P.x,z=P.z;if(P.floor!==1)return FLR[P.floor].name;")
rep("function drawMap(g,sc,big){const W=60*sc","function drawMap(g,sc,big){if(P.floor!==1)return drawMapF(g,sc,big);const W=60*sc")
rep("const t=TABLES[c.t];P.z=c.z+(c.z<t[1]?-.62:.62);$('#timer').style.display='none'}","if(c.sx!==undefined){P.x=c.sx;P.z=c.sz;P.pitch=0}else{const t=TABLES[c.t];P.z=c.z+(c.z<t[1]?-.62:.62)}$('#timer').style.display='none'}")
rep("if(k==='talk')LIB.talk=false;save();if(relock)lock()}","if(k==='talk')LIB.talk=false;onPanelClose(k);save();if(relock)lock()}")
rep("function openPanel(kind,title,html,wide){panelKind=kind;","function openPanel(kind,title,html,wide){panelKind=kind;$('#sbt').textContent=fmt(G.min).replace(/ ?[AP]M/,'');")
rep("if(started&&!panelKind)openPause()}}","if(started&&!panelKind)openPauseMenu()}}")
rep("$('#bMenu').onclick=()=>openPause();","$('#bMenu').onclick=()=>openPauseMenu();")
rep("go.onclick=()=>{audio();started=true;","const goOld=()=>{audio();MUS.start();started=true;")
# librarian
rep("const dp=Math.hypot(P.x-L.x,P.z-L.z);","const dp=L.floor===P.floor?Math.hypot(P.x-L.x,P.z-L.z):999;")
rep("if(L.talk){L.face=Math.atan2(P.x-L.x,P.z-L.z)}","if(L.mv){libMove(dt,t)}else if(L.talk){L.face=Math.atan2(P.x-L.x,P.z-L.z)}")
rep("const moving=L.path.length&&!L.talk;","const moving=(L.path.length&&!L.talk)||L.mvWalk;")
rep("P.pitch-dy*.0022*settings.sens","P.pitch-dy*.0022*settings.sens*(window.__invY||1)")
rep("P.pitch-(t.clientY-look.y)*.005*settings.sens","P.pitch-(t.clientY-look.y)*.005*settings.sens*(window.__invY||1)")
rep("camera.position.set(P.x,(P.seat?sitH+(P.seat.y||0):1.62+(P.gyS||0))+bob,P.z);","camera.position.set(P.x,(P.seat?sitH+(P.seat.y||0):(window.__eye?window.__eye():1.62)+(P.gyS||0))+bob,P.z);")
# parts
parts=''.join(open(f).read()+'\n' for f in ['p2a.js','p2b.js','p2c.js','p2e.js','p2f.js','p2g.js','p3a.js','p3b.js','p3c.js','p3d.js','p3e.js'])
parts=parts.replace("P.pitch=0;dOpen=0;clearGuide()},1250);","P.pitch=0;dOpen=0},1250);")
parts=parts.replace("    case'elev':return`<kbd>E</kbd>Use the elevator","    case'mall':return`<kbd>E</kbd>Read the building directory<small>You are here</small>`;case'ebtn':return elBtnPrompt(h);case'ectl':return elCtlPrompt(h);\n    case'elev':return`<kbd>E</kbd>Use the elevator")
parts=parts.replace("    case'elev':openElevator();return true;","    case'mall':openMall(h.fl);return true;case'ebtn':elBtn(h);return true;case'ectl':elCtl(h);return true;case'elev':openElevator();return true;")
parts=parts.replace("function goFloor(id){","function goFloorOld(id){").replace("function openElevator(){","function openElevatorOld(){")
parts=parts.replace("    case'elev':return`<kbd>E</kbd>Use the elevator","    case'bkm':return`<kbd>E</kbd>Pick up brass bookmark`;case'tbpc':return`<kbd>E</kbd>Read textbooks on this PC<small>Digital Textbook Wing</small>`;\n    case'elev':return`<kbd>E</kbd>Use the elevator")
parts=parts.replace("case'mall':openMall(h.fl);return true;","case'mall':openMall(h.fl);return true;case'bkm':pickBkm(h);return true;case'tbpc':openTBOS(h.b);return true;")
parts+=''.join(open(f).read()+'\n' for f in ['p4a.js','p4b.js','p4c.js','p4d.js','p5a.js','p5b.js','p5c.js','p5d.js','p5e.js','p5f.js','p5g.js','p5h.js','p5i.js','p5j.js','p5k.js','p5l.js','p5m.js','p5n.js','p5o.js'])
parts+="\nfunction nextSong(){MUS.next()}\n"
rep("/* ---------- START ---------- */",parts+"\n/* ---------- START ---------- */")

# ---- front: splash, select, credits ----
rep("<title>Hollowbrook Textbook Library</title>","<title>Hollowbrook · Libraries of the World</title>\n<meta name=\"author\" content=\"Jack Orville Rose Jr.\">\n<meta name=\"description\" content=\"Hollowbrook Library Simulator. Produced by Jack Orville Rose Jr.\">\n<meta name=\"generator\" content=\"Hollowbrook Library Simulator · Produced by Jack Orville Rose Jr.\">")
rep("<!DOCTYPE html>\n","<!DOCTYPE html>\n<!-- Hollowbrook Library Simulator. Release 1. Produced by Jack Orville Rose Jr. (no copyright registration or publishing filed yet) -->\n")
rep('<div id="start"><div class="in">',open('front.html').read()+'<div id="start" style="display:none"><div class="in">')
rep("if(!window.THREE){$('#go').textContent='Could not load the 3D engine';","if(!window.THREE){const sp0=$('#spl');if(sp0)sp0.textContent='Could not load the 3D engine. Check your connection and reload.';$('#go').textContent='Could not load the 3D engine';")
rep("const go=$('#go');go.disabled=false;","const go=$('#go');go.disabled=false;initFront();")

# ---- Tammy + click toggle ----
rep("else if(L.state==='desk'){L.timer-=dt;if(dp<4)L.face=Math.atan2(P.x-L.x,P.z-L.z);else L.face=Math.PI;if(L.timer<=0&&!L.talk)libStartTask()}","else if(L.state==='desk'){L.timer-=dt;if(dp<4)L.face=Math.atan2(P.x-L.x,P.z-L.z);else L.face=Math.PI;if(L.timer<=0&&!L.talk)libStartTask()}\n  else if(L.state==='idle'){if(dp<7)L.face=Math.atan2(P.x-L.x,P.z-L.z)}")
rep("say('Welcome to Hollowbrook! Catalog terminals are by the reading room.',5)","say(FLR[P.floor]&&FLR[P.floor].world?'Welcome to the '+FNAME[P.floor]+'! I\\u2019m Tammy. The computer catalog and card drawers are by the entrance.':'Welcome to Hollowbrook! Catalog terminals are by the reading room.',5)")
rep("welcome to Hollowbrook. I'm Ms. Calloway, the head librarian.","welcome to ${FLR[P.floor]&&FLR[P.floor].world?FNAME[P.floor]:'Hollowbrook'}. I'm Tammy, the head librarian.")
rep("canvas.addEventListener('mousedown',e=>{if(!started||panelKind||coarse)return;if(!locked())lock();drag=","canvas.addEventListener('mousedown',e=>{if(!started||panelKind||coarse)return;if(locked()){unlock();drag=null;return}lock();drag=")

shim="""<style>*,*::before,*::after,#go,#start *,#panel *,#sel *{border-radius:0!important}#start .ctl,#load{display:none!important}#start .in{display:flex!important;flex-direction:column!important;justify-content:center!important;align-items:center!important;gap:18px}#start .in #go{width:100%}#start .in #crest{margin:0}#start .in h1{margin:0}#go{font:600 17px Figtree,-apple-system,system-ui,sans-serif!important}#start kbd{font-family:Figtree,-apple-system,system-ui,sans-serif!important;font-weight:600!important}</style>
<script>/* Square-edge rule: no rounded edges anywhere. Produced by Jack Orville Rose Jr. */
(function(){if(!window.THREE)return;const T=THREE,C=T.CylinderGeometry,S=T.SphereGeometry,R=T.TorusGeometry;
T.CylinderGeometry=function(a,b,h,seg,hs,open,ts,tl){const g=new C(a,b,h,4,hs||1,open,ts,tl);g.rotateY(Math.PI/4);return g};
T.SphereGeometry=function(r,w,h,ps,pl,ts,tl){return new S(r,4,2,ps,pl,ts,tl)};
T.TorusGeometry=function(r,t,rs,ts,arc){return new R(r,t,2,4,arc)};
T.CylinderGeometry.prototype=C.prototype;T.SphereGeometry.prototype=S.prototype;T.TorusGeometry.prototype=R.prototype})();</script>"""
s=s.replace('three.min.js"></script>','three.min.js"></script>'+shim,1)

# ---- part 4 wiring ----
rep("<h1>Hollowbrook Textbook Library</h1>","<h1>Welcome</h1>")
s=re.sub(r'<p>Walk the stacks[^<]*</p>','',s,count=1)
rep("g.fillText('Returns',X(-9.3),Z(14.4))","g.fillText('Returns',X(-7.2),Z(14.4))")
rep("function frame(now){requestAnimationFrame(frame);","function frame(now){requestAnimationFrame(frame);if(!gfxTick(now))return;")
rep("extraUpdate(dt,t);renderer.render(scene,camera)}","extraUpdate(dt,t);gfxRender()}")
rep("Math.sin(P.stepT)*.035:0","Math.sin(P.stepT)*.035*(GFX.bob?GFX.bobs:0)*(window.__bobK===undefined?1:window.__bobK):0")
rep("<button class=\"btn\" id=\"reset\">Reset progress</button>","<button class=\"btn\" id=\"libb\">Choose a library</button><button class=\"btn\" id=\"gfxb\">Graphics settings</button><button class=\"btn\" id=\"reset\">Reset progress</button>")
rep("$('#resume').onclick=()=>closePanel(true);","$('#resume').onclick=()=>closePanel(true);$('#gfxb').onclick=()=>openGfx();$('#libb').onclick=()=>showSelect(true);")

s=s.replace('Ms. Calloway','Tammy')
open('index.html','w').write(s)
print(len(s))
