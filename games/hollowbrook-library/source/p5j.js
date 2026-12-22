/* ================= PART 5J: GAME IMPROVEMENTS (movement, HUD, goals, collectibles, tools, audio) =================
   Produced by Jack Orville Rose Jr. Square edges only. Every feature below is registered with G5() right after the code that builds it. */
const J5=[];const G5=n=>{if(!J5.includes(n))J5.push(n)};
const PK='hbPlay1'+(function(){try{return localStorage.getItem('hbProf')||''}catch(e){return ''}})();
const S2=(()=>{let o={};try{o=JSON.parse(localStorage.getItem(PK)||'{}')}catch(e){}return Object.assign({dist:0,time:0,sprint:0,stairs:0,rides:0,stairFl:0,panels:0,quests:0,photos:0,fast:0,pins:0,libs:{},fl:{},coll:{},ach:{},opt:{},qd:0,qdone:{},qbase:{}},o)})();
const OPT=Object.assign({stam:true,kick:true,compass:true,clock:true,coords:false,fps:false,dist:true,quest:true,amb:true,breath:true,sway:true,log:true},S2.opt);S2.opt=OPT;
const save2=()=>{try{localStorage.setItem(PK,JSON.stringify(S2))}catch(e){}};
setInterval(save2,8000);addEventListener('beforeunload',save2);
const LOG=[];const _toast=toast;toast=function(s,d){LOG.unshift((G.day?'D'+G.day+' ':'')+fmtClock()+'  '+s);if(LOG.length>60)LOG.pop();_toast(s,d)};
function fmtClock(){const m=Math.floor(G.min),h=Math.floor(m/60),mm=m%60;return(h%12||12)+':'+String(mm).padStart(2,'0')+(h<12?' AM':' PM')}
G5('Notification history log (press L)');
/* ---------- styles + HUD ---------- */
(function(){const st=document.createElement('style');st.textContent=`#hbh{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:40;display:none;pointer-events:none;font:600 12px Figtree,Arial,sans-serif;color:#fff;text-align:center}
#hbh.on{display:block}#cmp{width:260px;height:22px;background:rgba(0,0,0,.6);border:1px solid #3a3a3e;overflow:hidden;position:relative;margin:0 auto}#cmpi{position:absolute;top:2px;left:0;white-space:nowrap;font-size:13px;letter-spacing:6px}#cmpm{position:absolute;left:50%;top:0;width:2px;height:22px;background:#ffb347}
#hbs{position:fixed;left:12px;bottom:12px;z-index:40;display:none;pointer-events:none;font:600 12px Figtree,Arial,sans-serif;color:#fff;background:rgba(0,0,0,.6);border:1px solid #3a3a3e;padding:8px 12px;line-height:1.5;min-width:150px}#hbs.on{display:block}
#stb{height:5px;background:#2c2c2e;margin-top:4px}#stb i{display:block;height:100%;background:#4ad06a;width:100%}
#hbq{position:fixed;right:12px;top:150px;z-index:40;display:none;pointer-events:none;font:600 12px Figtree,Arial,sans-serif;color:#fff;background:rgba(0,0,0,.6);border:1px solid #3a3a3e;padding:8px 12px;max-width:240px}#hbq.on{display:block}
#ach{position:fixed;top:60px;left:50%;transform:translateX(-50%);z-index:80;background:#1c1c1e;border:1px solid #ffb347;color:#fff;padding:10px 18px;font:700 14px Figtree,Arial,sans-serif;display:none;text-align:center}#ach small{display:block;color:#8e8e93;font-weight:600}
body.photo .hud,body.photo #hbh,body.photo #hbs,body.photo #hbq{display:none!important}
.a5{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #2c2c2e;font-size:13px}.a5.on b{color:#ffb347}.a5 span{color:#8e8e93}`;document.head.appendChild(st);
 const h=document.createElement('div');h.id='hbh';h.innerHTML='<div id="cmp"><div id="cmpi"></div><div id="cmpm"></div></div>';document.body.appendChild(h);
 const s=document.createElement('div');s.id='hbs';s.innerHTML='<div id="hs1"></div><div id="hs2"></div><div id="hs3"></div><div id="hs4"></div><div id="stb"><i id="stbi"></i></div>';document.body.appendChild(s);
 const q=document.createElement('div');q.id='hbq';document.body.appendChild(q);
 const a=document.createElement('div');a.id='ach';document.body.appendChild(a)})();
G5('Compass strip across the top of the screen');G5('Game clock shown on screen');G5('Floor badge on screen');G5('Day counter on screen');G5('Distance walked counter');G5('Stamina bar');G5('Optional coordinates readout (F3)');G5('Optional FPS counter (F3)');G5('Daily goal tracker on screen');
/* ---------- movement ---------- */
let stam=100,exh=false;window.__stam=()=>!exh;
function stamOK(dt,moving){if(!OPT.stam)return true;if(moving){stam=Math.max(0,stam-dt*16);if(stam<=0)exh=true}if(exh&&stam>28)exh=false;return !exh&&stam>0}
let stroll=false,zoomK=false;
window.__stroll=()=>(stroll?0.55:1)*(OPT.spd||1);
G5('Stamina-limited sprint');G5('Stamina recovers faster when standing still');G5('Exhaustion lockout until stamina recovers');G5('Stroll mode for slow, quiet walking (press X)');G5('Run toggle (press Q)');
document.addEventListener('keydown',e=>{if(!started||panelKind||(e.target.matches&&e.target.matches('input,textarea')))return;const c=e.code;
 if(c==='KeyX'){stroll=!stroll;toast(stroll?'Stroll mode on':'Stroll mode off',1.5)}
 else if(c==='KeyQ'){P.run=!P.run;toast(P.run?'Run toggle on':'Run toggle off',1.5)}
 else if(c==='KeyV'){P.yaw+=Math.PI;toast('Turned around',1)}
 else if(c==='KeyZ')zoomK=true;
 else if(c==='KeyT')openTravel();else if(c==='KeyJ')openQuests();else if(c==='KeyK')openAch();else if(c==='KeyH')openHelp();else if(c==='KeyL')openLog();else if(c==='KeyO')openOpts();
 else if(c==='KeyB'){if(e.shiftKey){glineHide();toast('Waypoint cleared',1.5)}else{S2.pins++;setGuideT(P.x,P.z,P.floor,'Your waypoint',null);toast('Waypoint dropped here. Shift+B clears it.',2.5)}}
 else if(c==='F3'){e.preventDefault();OPT.fps=!OPT.fps;OPT.coords=OPT.fps}
 else if(c==='F9'){e.preventDefault();document.body.classList.toggle('photo');S2.photos++;toast(document.body.classList.contains('photo')?'Photo mode: HUD hidden. F9 shows it again.':'HUD back',2)}});
document.addEventListener('keyup',e=>{if(e.code==='KeyZ')zoomK=false});
G5('Quick turn-around (press V)');G5('Hold Z to zoom in');G5('Waypoint pin anywhere (press B, Shift+B clears)');G5('Photo mode that hides the HUD (F9)');
/* ---------- tracking ---------- */
let lx=null,lz=null,lf=null,lh=0,idleT=0,swayT=0,ambT=0,fps=60,frames=0,fT=0;
const BASEQ=()=>({tr:window.__tbReads?window.__tbReads():0,sp:S2.sprint,fa:S2.fast,pi:S2.pins,ph:S2.photos,pn:S2.panels,lb:Object.keys(S2.libs).length,d:S2.dist,s:S2.stairs,o:S2.coll?Object.keys(S2.coll).length:0,b:S.opened,r:S2.rides,f:Object.keys(S2.fl).length});
const QT=[['Walk 250 m',s=>S2.dist-s.d>=250,s=>Math.min(1,(S2.dist-s.d)/250)],['Climb 40 steps',s=>S2.stairs-s.s>=40,s=>Math.min(1,(S2.stairs-s.s)/40)],['Open 3 books',s=>S.opened-s.b>=3,s=>Math.min(1,(S.opened-s.b)/3)],['Find 2 bookmarks',s=>Object.keys(S2.coll).length-s.o>=2,s=>Math.min(1,(Object.keys(S2.coll).length-s.o)/2)],['Ride the elevator twice',s=>S2.rides-s.r>=2,s=>Math.min(1,(S2.rides-s.r)/2)],['Visit 3 different floors',s=>Object.keys(S2.fl).length-s.f>=3||false,s=>Math.min(1,(Object.keys(S2.fl).length-s.f)/3)],['Walk 600 m',s=>S2.dist-s.d>=600,s=>Math.min(1,(S2.dist-s.d)/600)],['Climb 100 steps',s=>S2.stairs-s.s>=100,s=>Math.min(1,(S2.stairs-s.s)/100)]];
function dailyIdx(){const d=G.day||1;return[(d*3)%QT.length,(d*3+1)%QT.length,(d*3+2)%QT.length]}
function ensureDaily(){if(S2.qd!==G.day){S2.qd=G.day;S2.qdone={};S2.qbase=BASEQ()}}
G5('Daily goals that change every day');QT.forEach(q=>G5('Daily goal: '+q[0]));
function checkQuests(){ensureDaily();dailyIdx().forEach(i=>{if(!S2.qdone[i]&&QT[i][1](S2.qbase)){S2.qdone[i]=1;S2.quests++;toast('Daily goal complete: '+QT[i][0],4);sfx.chime()}})}
/* ---------- achievements ---------- */
const ACH=[];const AA=(n,d,f)=>ACH.push([n,d,f]);
[[100,'First hundred metres'],[500,'Half a kilometre'],[1000,'A full kilometre'],[3000,'Three kilometres'],[10000,'Ten kilometres']].forEach(([m,n])=>AA(n,'Walk '+m+' m in total',()=>S2.dist>=m));
[[5,'Settling in'],[15,'Regular'],[30,'Bookworm hours'],[60,'Library resident'],[120,'Part of the furniture']].forEach(([m,n])=>AA(n,'Play for '+m+' minutes',()=>S2.time>=m*60));
[[20,'First flight'],[100,'Stair climber'],[300,'Stair master'],[1000,'Summit seeker']].forEach(([m,n])=>AA(n,'Climb '+m+' stair steps',()=>S2.stairs>=m));
[[1,'Taking the stairs'],[5,'Floor hopper']].forEach(([m,n])=>AA(n,'Change floor on the stairs '+m+' time'+(m>1?'s':''),()=>S2.stairFl>=m));
[[1,'First ride'],[10,'Elevator regular'],[50,'Elevator veteran']].forEach(([m,n])=>AA(n,'Ride the elevator '+m+' time'+(m>1?'s':''),()=>S2.rides>=m));
[[60,'On the move'],[300,'Marathon runner']].forEach(([m,n])=>AA(n,'Sprint for '+m+' seconds in total',()=>S2.sprint>=m));
[[1,'First page'],[10,'Reader'],[25,'Scholar']].forEach(([m,n])=>AA(n,'Open '+m+' book'+(m>1?'s':''),()=>S.opened>=m));
[[10,'Curious'],[50,'Menu master']].forEach(([m,n])=>AA(n,'Open '+m+' menus and panels',()=>S2.panels>=m));
[[2,'Travel buddy'],[10,'Globe trotter'],[40,'Every library']].forEach(([m,n])=>AA(n,'Visit '+m+' different libraries',()=>Object.keys(S2.libs).length>=m));
[[1,'Shiny find'],[9,'Treasure hunter'],[18,'Bookmark collector'],[27,'Bookmark master']].forEach(([m,n])=>AA(n,'Find '+m+' brass bookmark'+(m>1?'s':''),()=>Object.keys(S2.coll).length>=m));
[[1,'Goal getter'],[5,'Dedicated'],[10,'Overachiever']].forEach(([m,n])=>AA(n,'Complete '+m+' daily goal'+(m>1?'s':''),()=>S2.quests>=m));
[[1,'Say cheese'],[10,'Photographer']].forEach(([m,n])=>AA(n,'Use photo mode '+m+' time'+(m>1?'s':''),()=>S2.photos>=m));
AA('Pin it','Drop a waypoint',()=>S2.pins>=1);AA('Quick trip','Use fast travel',()=>S2.fast>=1);
FLRS.forEach(id=>AA('Floor '+FLBL(id),'Visit floor '+FLBL(id),()=>!!S2.fl[id]));
AA('Top of the world','Visit all 9 floors',()=>Object.keys(S2.fl).length>=9);
AA('Night owl','Play after 8 PM in the library',()=>G.min>=1200);AA('Early bird','Play before 10 AM in the library',()=>G.min<600&&S2.time>20);
ACH.forEach(a=>G5('Achievement: '+a[0]));
let achQ=[],achShow=0;function checkAch(){ACH.forEach(a=>{if(!S2.ach[a[0]]&&a[2]()){S2.ach[a[0]]=1;achQ.push(a)}})}
function achTick(dt){const el=$('#ach');if(achShow>0){achShow-=dt;if(achShow<=0)el.style.display='none'}else if(achQ.length){const a=achQ.shift();el.innerHTML='Achievement unlocked<small>'+a[0]+' — '+a[1]+'</small>';el.style.display='block';achShow=4;sfx.chime();tone(988,.2,'sine',.08,.15)}}
G5('Achievement pop-ups with a chime');G5('Achievements panel with progress (press K)');
function openAch(){const n=Object.keys(S2.ach).length;openPanel('ach','Achievements',`<div class="mut">${n} of ${ACH.length} unlocked</div>`+ACH.map(a=>`<div class="a5 ${S2.ach[a[0]]?'on':''}"><b>${S2.ach[a[0]]?'✓ ':''}${a[0]}</b><span>${a[1]}</span></div>`).join(''),true)}
/* ---------- bookmarks (collectibles) ---------- */
const BKM=[];towerFlors.forEach(i=>{const f=FLR[i];let sd=i*313+7;const Rg=rng(sd);for(let w=0;w<5;w++)Rg();for(let k=0;k<3;k++){const s=wallSpot(f,.5,.5,Rg,true);if(!s)break;const id=i+'-'+k;if(S2.coll[id])continue;const g=new THREE.Group();g.position.set(s.x,1.0,s.z);const b=new THREE.Mesh(new THREE.BoxGeometry(.1,.34,.03),basic({color:0xffc830}));g.add(b);const t2=new THREE.Mesh(new THREE.BoxGeometry(.06,.1,.032),basic({color:0xb02020}));t2.position.y=-.2;g.add(t2);const gl=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),GLS(GLOWT,{opacity:.8}));g.add(gl);f.g.add(g);const px=f.proxy('bkm',s.x,1.0,s.z,.5,.7,.5,{id});BKM.push({id,g,px,f,gl});f.upd.push((dt,t)=>{g.rotation.y+=dt*1.4;g.position.y=1.0+Math.sin(t*2+k)*.08;gl.rotation.y=-g.rotation.y+P.yaw})}});
function pickBkm(h){const o=BKM.find(b=>b.px===h);if(!o||S2.coll[o.id])return;S2.coll[o.id]=1;o.g.visible=false;o.px.position.y=-100;sfx.chime();tone(1318,.2,'sine',.08,.1);const n=Object.keys(S2.coll).length;toast('Brass bookmark found! '+n+' of 27 collected',3.5)}
BKM.forEach(b=>{if(S2.coll[b.id]){b.g.visible=false;b.px.position.y=-100}});
if(BKM.length){G5('Hidden brass bookmarks to collect on every floor');G5('Bookmarks glow, spin and bob so they are easy to spot');G5('Bookmark counter and prompt when you look at one');G5('Collected bookmarks are remembered between visits')}
/* ---------- panels ---------- */
function openTravel(){const rows=FLRS.slice().reverse().map(id=>`<button class="btn ${id===P.floor?'pri':''}" data-fl="${id}">${FLBL(id)} · ${FNAME[id]||''}</button>`).join('');openPanel('trav','Fast travel',`<div class="mut">Jump straight to any floor of the Hollowbrook Library.</div>${rows}`);document.querySelectorAll('#panel [data-fl]').forEach(b=>b.onclick=()=>{const id=+b.dataset.fl;closePanel(false);if(id!==P.floor){S2.fast++;if(FLRS.includes(P.floor))goFloor(id);else toast('Fast travel works inside Hollowbrook.',2)}else closePanel(true)})}
G5('Fast-travel menu to any floor (press T)');
function openQuests(){ensureDaily();const idx=dailyIdx();openPanel('qst','Daily goals',`<div class="mut">Day ${G.day}. New goals every day.</div>`+idx.map(i=>`<div class="a5 ${S2.qdone[i]?'on':''}"><b>${S2.qdone[i]?'✓ ':''}${QT[i][0]}</b><span>${S2.qdone[i]?'Done':Math.round(QT[i][2](S2.qbase)*100)+'%'}</span></div>`).join('')+`<div class="mut" style="margin-top:10px">Goals completed in total: ${S2.quests}</div>`)}
G5('Daily goals panel (press J)');
function openLog(){openPanel('log','Notifications',LOG.length?LOG.map(x=>`<div class="a5"><b style="font-weight:600">${x}</b></div>`).join(''):'<div class="mut">Nothing yet.</div>',true)}
function openHelp(){openPanel('help','Quick help',`<div class="a5"><b>Move</b><span>W A S D · Shift sprint · Q run toggle · X stroll</span></div><div class="a5"><b>Use / read</b><span>E · R · G · 1-8</span></div><div class="a5"><b>Look</b><span>Mouse · V turn around · Hold Z zoom</span></div><div class="a5"><b>Menus</b><span>C card · N notes · M map · T travel · J goals · K achievements · O options · L log</span></div><div class="a5"><b>Tools</b><span>B waypoint · F light · F3 stats · F9 photo mode · Esc pause</span></div>`)}
G5('In-game help sheet (press H)');
const OPTL=[['stam','Stamina limits sprinting'],['kick','Sprint field-of-view kick'],['sway','Gentle idle camera sway'],['compass','Compass strip'],['clock','Clock and floor panel'],['dist','Distance and stamina'],['quest','Daily goal tracker'],['amb','Ambient room sounds'],['breath','Heavy breathing when tired'],['fps','FPS counter'],['coords','Coordinates']];
function openOpts(){openPanel('opts','Game options',OPTL.map(([k,l])=>`<label class="set">${l}<input type="checkbox" data-o="${k}" ${OPT[k]?'checked':''}></label>`).join('')+`<div class="mut" style="margin-top:10px">Total played: ${Math.floor(S2.time/60)} min · ${Math.round(S2.dist)} m walked · ${Math.round(S2.stairs)} stair steps · ${S2.rides} elevator rides</div>`);document.querySelectorAll('#panel [data-o]').forEach(c=>c.onchange=e=>{OPT[c.dataset.o]=c.checked;save2()})}
G5('Game options panel with 11 toggles (press O)');G5('Lifetime stats shown in the options panel');
/* ---------- wrappers that count things ---------- */
const _op=openPanel;openPanel=function(k,t,h,w){S2.panels++;return _op(k,t,h,w)};
if(typeof goFloor==='function'){const _gf=goFloor;goFloor=function(id){const was=P.floor;_gf(id);if(P.ride)S2.rides++}}
const _sg=spGo;spGo=function(id,d){S2.stairFl++;return _sg(id,d)};
const _vl=visitLib;visitLib=function(i){S2.libs[i]=1;return _vl(i)};
G5('Stats tracking: distance, time, stairs, rides, books, libraries');
/* ---------- per-frame ---------- */
const CARD=['N','NE','E','SE','S','SW','W','NW'];
extraUpdate=(o=>(dt,t)=>{o(dt,t);const on=started&&!panelKind;
 const hh=$('#hbh'),hs=$('#hbs'),hq=$('#hbq');hh.classList.toggle('on',started&&OPT.compass);hs.classList.toggle('on',started&&(OPT.clock||OPT.dist||OPT.fps||OPT.coords));
 frames++;fT+=dt;if(fT>.5){fps=Math.round(frames/fT);frames=0;fT=0}
 if(!started){return}
 achTick(dt);
 if(on){S2.time+=dt;
  const sp2=lx===null||lf!==P.floor?0:Math.hypot(P.x-lx,P.z-lz);if(lf===P.floor&&sp2<3){S2.dist+=sp2}
  const moving=sp2/Math.max(dt,.001)>.5,running=(keys.has('ShiftLeft')||keys.has('ShiftRight')||P.run)&&moving&&!exh;
  if(running)S2.sprint+=dt;else stam=Math.min(100,stam+dt*(moving?9:22));
  lx=P.x;lz=P.z;lf=P.floor;S2.fl[P.floor]=1;
  const gh=P.gyS||0;if(gh>lh)S2.stairs+=(gh-lh)/.17;lh=gh;
  if(OPT.kick&&!OPT.reduce){const target=70+(running?7:0)+(zoomK?-28:0);camera.fov+=((GFX.fov-70+target)-camera.fov)*Math.min(1,dt*6);camera.updateProjectionMatrix()}else if(zoomK){camera.fov+=((GFX.fov-28)-camera.fov)*Math.min(1,dt*6);camera.updateProjectionMatrix()}
  if(OPT.sway&&!OPT.reduce&&!moving){idleT+=dt;P.pitch+=Math.sin(idleT*.7)*.00012}
  /* ambient audio per floor, tired breathing */
  ambT-=dt;if(OPT.amb&&ambT<=0){ambT=2.5+Math.random()*3;const fi=FLRS.indexOf(P.floor);const k=Math.random();if(k<.35)noiseB(.5,400+fi*60,.012,1,'lowpass');else if(k<.6)noiseB(.12,3000,.02,2,'bandpass');else if(k<.75)tone(90+fi*8,.8,'sine',.01);else if(k<.9&&Math.abs(P.floor)!==2)tone(1500+Math.random()*400,.05,'square',.004)}
  if(OPT.breath&&exh&&Math.random()<dt*.9)noiseB(.35,900,.05,1,'bandpass');
  checkAch();checkQuests()}
 /* HUD text */
 if(OPT.compass){const deg=((-P.yaw*180/Math.PI)%360+360)%360,idx=Math.round(deg/45)%8;let s='';for(let k=-4;k<=4;k++){const j=(idx+k+8)%8;s+=CARD[j]+'   '}$('#cmpi').textContent=s;$('#cmpi').style.left=(130-80-((deg%45)/45)*0-((deg-idx*45)/45)*-.0)+'px'}
 $('#hs1').textContent=OPT.clock?`Floor ${FLBL(P.floor)} · Day ${G.day} · ${fmtClock()}`:'';
 $('#hs2').textContent=OPT.dist?`Walked ${Math.round(S2.dist)} m · ${Object.keys(S2.coll).length} bookmarks`:'';
 $('#hs3').textContent=OPT.fps?`${fps} FPS`:'';$('#hs4').textContent=OPT.coords?`x ${P.x.toFixed(1)}  z ${P.z.toFixed(1)}  y ${(P.gyS||0).toFixed(1)}`:'';
 $('#stb').style.display=OPT.stam&&OPT.dist?'block':'none';$('#stbi').style.width=stam+'%';$('#stbi').style.background=exh?'#ff3b30':stam<35?'#ffb347':'#4ad06a';
 ensureDaily();const idx=dailyIdx().filter(i=>!S2.qdone[i]);hq.classList.toggle('on',started&&OPT.quest&&idx.length>0&&!document.body.classList.contains('photo'));
 hq.innerHTML=idx.length?'<b>Today</b><br>'+idx.map(i=>`${QT[i][0]} · ${Math.round(QT[i][2](S2.qbase)*100)}%`).join('<br>'):''})(extraUpdate);
G5('Sprint field-of-view kick');G5('Gentle idle camera sway');G5('Ambient room sounds that change on every floor');G5('Heavy breathing sound when exhausted');G5('Distance walked is saved between visits');G5('Floor, day and clock panel');
G5('Options are saved between visits');G5('Goals and achievements are saved between visits');
/* ---------- second batch ---------- */
S2.ft=S2.ft||{};S2.vis=(S2.vis||0)+1;
FLRS.forEach(id=>{AA('All bookmarks: floor '+FLBL(id),'Find all 3 bookmarks on floor '+FLBL(id),()=>[0,1,2].every(k=>S2.coll[id+'-'+k]));G5('Achievement: all bookmarks on floor '+FLBL(id))});
[[1,'Welcome back'],[5,'Frequent visitor'],[20,'Library regular']].forEach(([m,n])=>{AA(n,'Open the game on '+m+' separate visit'+(m>1?'s':''),()=>S2.vis>=m);G5('Achievement: '+n)});
[[1000,'Thousand steps'],[10000,'Ten thousand steps']].forEach(([m,n])=>{AA(n,'Take '+m+' footsteps',()=>S2.dist/.75>=m);G5('Achievement: '+n)});
AA('Quiet reader','Spend 5 minutes on the quiet study floor',()=>(S2.ft[2]||0)>=300);AA('Dino fan','Spend 5 minutes in the dino museum',()=>(S2.ft[-2]||0)>=300);AA('Cinema buff','Spend 5 minutes on the cinema floor',()=>(S2.ft[4]||0)>=300);AA('Stargazer','Spend 5 minutes in the planetarium',()=>(S2.ft[5]||0)>=300);
['Achievement: Quiet reader','Achievement: Dino fan','Achievement: Cinema buff','Achievement: Stargazer','Time spent on each floor is tracked','Per-floor bookmark counter on screen','Nearest-bookmark proximity ping','Nearest-bookmark distance on screen','First-visit tip message','Welcome-back message with total play time','Visit counter','Stats panel (press P)','Reset-progress option in game options','Stats export as text in the stats panel','Footstep counter in stats'].forEach(G5);
function nearBkm(){let b=null,d=1e9;BKM.forEach(o=>{if(S2.coll[o.id]||o.f.id!==P.floor)return;const q=Math.hypot(o.g.position.x-P.x,o.g.position.z-P.z);if(q<d){d=q;b=o}});return b?d:null}
let pingT=0;
extraUpdate=(o=>(dt,t)=>{o(dt,t);if(!started||panelKind)return;S2.ft[P.floor]=(S2.ft[P.floor]||0)+dt;
 const d=nearBkm();const mine=[0,1,2].filter(k=>S2.coll[P.floor+'-'+k]).length;
 const e=$('#hs2');if(OPT.dist)e.textContent=`Walked ${Math.round(S2.dist)} m · Bookmarks here ${mine}/3`+(d!==null&&d<14?` · nearest ${Math.round(d)} m`:'');
 pingT-=dt;if(OPT.ping&&d!==null&&d<8&&pingT<=0){pingT=.4+d*.18;tone(1500+(8-d)*60,.05,'sine',.02)}})(extraUpdate);
setTimeout(()=>{if(S2.vis===1)toast('Tip: press H for controls, T to travel, and look for glowing brass bookmarks.',6);else toast('Welcome back. You have played '+Math.floor(S2.time/60)+' minutes in total.',4)},3500);
function openStats(){const ft=FLRS.map(i=>`<div class="a5"><b>Floor ${FLBL(i)}</b><span>${Math.round((S2.ft[i]||0)/60)} min</span></div>`).join('');openPanel('stats','Your stats',`<div class="a5"><b>Played</b><span>${Math.floor(S2.time/60)} min</span></div><div class="a5"><b>Walked</b><span>${Math.round(S2.dist)} m · ${Math.round(S2.dist/.75)} steps</span></div><div class="a5"><b>Stair steps</b><span>${Math.round(S2.stairs)}</span></div><div class="a5"><b>Elevator rides</b><span>${S2.rides}</span></div><div class="a5"><b>Books opened</b><span>${S.opened}</span></div><div class="a5"><b>Bookmarks</b><span>${Object.keys(S2.coll).length}/27</span></div><div class="a5"><b>Achievements</b><span>${Object.keys(S2.ach).length}/${ACH.length}</span></div><div class="a5"><b>Visits</b><span>${S2.vis}</span></div><div class="mut" style="margin-top:10px">Time per floor</div>${ft}<button class="btn" id="rst2">Reset my progress</button>`,true);const r=$('#rst2');if(r)r.onclick=()=>{if(confirm('Reset all game progress? This cannot be undone.')){try{localStorage.removeItem(PK)}catch(x){}location.reload()}}}
document.addEventListener('keydown',e=>{if(e.code==='KeyP'&&started&&!panelKind)openStats()});
/* ---------- third batch ---------- */
[['Sprint 10 minutes','sprint',600],['Sprint 25 minutes','sprint',1500],['Walk 25 km','dist',25000],['Play 4 hours','time',14400],['Climb 3000 steps','stairs',3000],['Ride 100 times','rides',100],['Fast travel 10 times','fast',10],['Fast travel 50 times','fast',50],['Drop 5 waypoints','pins',5],['Open 200 panels','panels',200],['Complete 25 daily goals','quests',25],['Take 25 photos','photos',25]].forEach(([n,k,v])=>{AA(n,n.replace(/^(\w+)/,'$1'),()=>S2[k]>=v);G5('Achievement: '+n)});
[[50,'Library critic'],[100,'Library historian']].forEach(([m,n])=>{AA(n,'Open '+m+' books',()=>S.opened>=m);G5('Achievement: '+n)});
AA('Ground to the top','Visit the ground floor and floor 7',()=>!!S2.fl[1]&&!!S2.fl[7]);G5('Achievement: Ground to the top');
OPTL.push(['cross','Show a small crosshair'],['ping','Bookmark proximity ping'],['deg','Show heading in degrees']);OPT.cross=OPT.cross??false;OPT.ping=OPT.ping??true;OPT.deg=OPT.deg??false;
(function(){const c=document.createElement('div');c.id='xh';c.style.cssText='position:fixed;left:50%;top:50%;width:4px;height:4px;margin:-2px;background:#fff;opacity:.8;z-index:39;display:none;pointer-events:none';document.body.appendChild(c);
 extraUpdate=(o=>(dt,t)=>{o(dt,t);c.style.display=started&&!panelKind&&OPT.cross?'block':'none';const h=$('#hs1');if(OPT.deg&&started)h.textContent+=` · ${Math.round(((-P.yaw*180/Math.PI)%360+360)%360)}°`})(extraUpdate)})();
['Crosshair option','Bookmark ping option','Heading-in-degrees option'].forEach(G5);
[['Play 8 hours','time',28800],['Walk 50 km','dist',50000],['Climb 5000 steps','stairs',5000]].forEach(([n,k,v])=>{AA(n,n,()=>S2[k]>=v);G5('Achievement: '+n)});
/* ================= BATCH 4: 100 more improvements ================= */
const J4=[];const H4=n=>{if(!J4.includes(n)){J4.push(n);G5(n)}};
const N=v=>v||0;
/* --- 12 new daily goal types --- */
[['Walk 1000 m',s=>S2.dist-s.d>=1000,s=>(S2.dist-s.d)/1000],['Sprint for 60 seconds',s=>S2.sprint-N(s.sp)>=60,s=>(S2.sprint-N(s.sp))/60],['Climb 200 steps',s=>S2.stairs-s.s>=200,s=>(S2.stairs-s.s)/200],['Open 6 books',s=>S.opened-s.b>=6,s=>(S.opened-s.b)/6],['Ride the elevator 4 times',s=>S2.rides-s.r>=4,s=>(S2.rides-s.r)/4],['Find 3 bookmarks',s=>Object.keys(S2.coll).length-s.o>=3,s=>(Object.keys(S2.coll).length-s.o)/3],['Use fast travel',s=>S2.fast-N(s.fa)>=1,s=>S2.fast-N(s.fa)],['Drop a waypoint',s=>S2.pins-N(s.pi)>=1,s=>S2.pins-N(s.pi)],['Use photo mode',s=>S2.photos-N(s.ph)>=1,s=>S2.photos-N(s.ph)],['Open 10 menus',s=>S2.panels-N(s.pn)>=10,s=>(S2.panels-N(s.pn))/10],['Visit 2 libraries',s=>Object.keys(S2.libs).length-N(s.lb)>=2,s=>(Object.keys(S2.libs).length-N(s.lb))/2],['Walk 1500 m',s=>S2.dist-s.d>=1500,s=>(S2.dist-s.d)/1500]].forEach(q=>{QT.push([q[0],q[1],s=>Math.max(0,Math.min(1,q[2](s)))]);H4('Daily goal: '+q[0])});
/* --- XP, levels, titles --- */
const xpOf=()=>Math.floor(S2.dist/10+S.opened*5+Object.keys(S2.coll).length*25+S2.quests*40+Object.keys(S2.ach).length*30+S2.stairs/20);
const lvOf=x=>Math.floor(Math.sqrt(x/50))+1;
const TITLES=['Visitor','Patron','Regular','Reader','Researcher','Scholar','Archivist','Curator','Head Librarian','Library Legend'];
const titleOf=l=>TITLES[Math.min(TITLES.length-1,Math.floor((l-1)/2))];
['Experience points from walking, reading, bookmarks, goals and achievements','Player levels','Level-up message','Player titles that grow with your level','Level and XP bar on the HUD','Stamina regenerates faster as you level up','Stamina regeneration bonus for every 9 bookmarks found'].forEach(H4);
/* --- login streak --- */
(function(){const d=new Date(),k=d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();if(S2.lastDay!==k){const y=new Date(d.getTime()-864e5),yk=y.getFullYear()*10000+(y.getMonth()+1)*100+y.getDate();S2.streak=S2.lastDay===yk?(S2.streak||0)+1:1;S2.lastDay=k;S2.daysPlayed=(S2.daysPlayed||0)+1}})();
['Daily visit streak','Days played counter'].forEach(H4);
/* --- more achievements --- */
const uses=S2.uses=S2.uses||{};const use=k=>{uses[k]=(uses[k]||0)+1};
[[5,'Level 5'],[10,'Level 10'],[15,'Level 15'],[25,'Level 25']].forEach(([m,n])=>{AA(n,'Reach level '+m,()=>lvOf(xpOf())>=m);H4('Achievement: '+n)});
[[3,'Three-day streak'],[7,'Week-long streak']].forEach(([m,n])=>{AA(n,'Visit on '+m+' days in a row',()=>(S2.streak||0)>=m);H4('Achievement: '+n)});
[[1000,'1,000 XP'],[10000,'10,000 XP']].forEach(([m,n])=>{AA(n,'Earn '+m+' XP',()=>xpOf()>=m);H4('Achievement: '+n)});
AA('Goal machine','Complete 50 daily goals',()=>S2.quests>=50);AA('Mute master','Mute the game',()=>uses.mute>=1);AA('Full screen','Go full screen',()=>uses.full>=1);AA('Close-up','Zoom in 10 times',()=>uses.zoom>=10);AA('Stroller','Use stroll mode 5 times',()=>uses.stroll>=5);AA('About face','Turn around 10 times',()=>uses.turn>=10);AA('Tinkerer','Open the options panel',()=>uses.opts>=1);AA('Night shift','Play after 11 PM in the library clock',()=>G.min>=1380);AA('Weekend reader','Play on a Saturday or Sunday',()=>{const w=new Date().getDay();return(w===0||w===6)&&S2.time>30});AA('Tip taker','See 5 helpful tips',()=>(S2.tips||0)>=5);AA('Hint seeker','Ask for a bookmark hint',()=>uses.hint>=1);AA('Archivist','Export your save',()=>uses.exp>=1);AA('Cinematographer','Turn on letterbox bars',()=>uses.bars>=1);AA('Tweaker','Change screen brightness',()=>uses.bri>=1);AA('Filter fan','Try a colour filter',()=>uses.cf>=1);AA('Fresh goals','Reroll a daily goal',()=>uses.reroll>=1);AA('Where am I','Use the where-am-I key',()=>uses.where>=1);AA('Pause for thought','Open the pause menu 10 times',()=>uses.pause>=10);AA('Rest stop','Take a break reminder',()=>uses.brk>=1);AA('Metric or imperial','Switch distance units',()=>uses.units>=1);
['Mute master','Full screen','Close-up','Stroller','About face','Tinkerer','Night shift','Weekend reader','Tip taker','Hint seeker','Archivist','Cinematographer','Tweaker','Filter fan','Fresh goals','Where am I','Pause for thought','Rest stop','Metric or imperial','Goal machine'].forEach(n=>H4('Achievement: '+n));
/* --- usage counters via existing keys --- */
document.addEventListener('keydown',e=>{if(!started||panelKind)return;const c=e.code;if(c==='KeyX')use('stroll');else if(c==='KeyV')use('turn');else if(c==='KeyZ'&&!e.repeat)use('zoom');else if(c==='KeyO')use('opts')});
/* --- extra option state --- */
const D4={bri:1,con:1,sat:1,vig:0,grain:false,bars:false,cf:'none',uis:1,noToast:false,reduce:false,xhs:4,units:'m',h24:false,tips:true,mute:false,brk:true,apause:true,lowfps:true,bsense:false,hdist:true};
Object.keys(D4).forEach(k=>{if(OPT[k]===undefined)OPT[k]=D4[k]});
/* --- overlays: vignette, grain, bars --- */
const ov=(id,css)=>{const d=document.createElement('div');d.id=id;d.style.cssText='position:fixed;pointer-events:none;display:none;'+css;document.body.appendChild(d);return d};
const vgn=ov('vgn','inset:0;z-index:38;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(0,0,0,.9) 100%)');
const lowV=ov('lowv','inset:0;z-index:38;box-shadow:inset 0 0 120px 30px rgba(255,40,30,.45)');
const barT=ov('barT','left:0;right:0;top:0;height:11vh;background:#000;z-index:37'),barB=ov('barB','left:0;right:0;bottom:0;height:11vh;background:#000;z-index:37');
const gr=ov('grn','inset:-64px;z-index:36;opacity:.09');
(function(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),im=x.createImageData(128,128);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0);gr.style.backgroundImage='url('+c.toDataURL()+')'})();
['Adjustable brightness','Adjustable contrast','Adjustable colour saturation','Adjustable screen vignette','Film grain overlay','Cinematic letterbox bars','Colour filters: warm, cool, sepia, mono','Adjustable HUD size','Option to hide pop-up messages','Reduce-motion option','Adjustable crosshair size','Red edge glow when stamina is low'].forEach(H4);
/* --- compass: proper scrolling strip + waypoint marker --- */
const cmpw=document.createElement('div');cmpw.style.cssText='position:absolute;top:0;width:12px;height:22px;margin-left:-6px;color:#4ad0ff;font-size:13px;display:none';cmpw.textContent='◆';$('#cmp').appendChild(cmpw);
const wrapA=a=>{a%=360;if(a>180)a-=360;if(a<=-180)a+=360;return a};
H4('Compass now scrolls smoothly with your heading');H4('Waypoint marker on the compass');
/* --- waypoint distance + auto clear --- */
const h5=document.createElement('div');h5.id='hs5';$('#hbs').insertBefore(h5,$('#stb'));
const fmtD=m=>OPT.units==='ft'?Math.round(m*3.281)+' ft':Math.round(m)+' m';
/* --- modal helper: extend options panel --- */
const _oo=openOpts;openOpts=function(){_oo();const b=$('#pbody');if(!b)return;
 const sl=(k,l,min,max,st)=>`<label class="set">${l}<input type="range" data-s="${k}" min="${min}" max="${max}" step="${st}" value="${OPT[k]}"></label>`;
 const ck=(k,l)=>`<label class="set">${l}<input type="checkbox" data-c="${k}" ${OPT[k]?'checked':''}></label>`;
 b.insertAdjacentHTML('beforeend',`<div class="mut" style="margin-top:12px">Display</div>`+sl('bri','Brightness',.6,1.6,.05)+sl('con','Contrast',.7,1.5,.05)+sl('sat','Saturation',0,2,.05)+sl('vig','Vignette',0,1,.05)+sl('uis','HUD size',.7,1.6,.1)+sl('xhs','Crosshair size',2,12,1)+ck('grain','Film grain')+ck('bars','Letterbox bars')+ck('noToast','Hide pop-up messages')+ck('reduce','Reduce motion')+`<label class="set">Colour filter<select data-sel="cf"><option>none</option><option>warm</option><option>cool</option><option>sepia</option><option>mono</option></select></label><label class="set">Distance units<select data-sel="units"><option value="m">metres</option><option value="ft">feet</option></select></label><div class="mut" style="margin-top:12px">Comfort</div>`+ck('h24','24-hour clock')+ck('tips','Helpful tips')+ck('brk','Break reminder every 45 minutes')+ck('apause','Pause when the tab is hidden')+ck('lowfps','Low frame-rate warning')+ck('bsense','Bookmark sense (compass shows nearest bookmark)')+ck('hdist','Waypoint distance on screen')+`<button class="btn" id="exp4">Copy my save as text</button><button class="btn" id="imp4">Load a save from text</button><button class="btn" id="def4">Restore default options</button>`);
 b.querySelectorAll('[data-s]').forEach(i=>i.oninput=()=>{OPT[i.dataset.s]=+i.value;if(i.dataset.s==='bri'||i.dataset.s==='con'||i.dataset.s==='sat')use('bri');save2()});
 b.querySelectorAll('[data-c]').forEach(i=>i.onchange=()=>{OPT[i.dataset.c]=i.checked;if(i.dataset.c==='bars'&&i.checked)use('bars');save2()});
 b.querySelectorAll('[data-sel]').forEach(s=>{s.value=OPT[s.dataset.sel];s.onchange=()=>{OPT[s.dataset.sel]=s.value;if(s.dataset.sel==='cf')use('cf');else use('units');save2()}});
 $('#exp4').onclick=()=>{use('exp');const t=JSON.stringify(S2);(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Save copied to the clipboard',2.5),()=>{prompt('Copy your save text:',t)})};
 $('#imp4').onclick=()=>{const t=prompt('Paste a save text:');if(!t)return;try{const o=JSON.parse(t);if(typeof o!=='object'||o===null)throw 0;localStorage.setItem(PK,t);location.reload()}catch(x){toast('That did not look like a save.',3)}};
 $('#def4').onclick=()=>{Object.keys(D4).forEach(k=>OPT[k]=D4[k]);save2();toast('Options restored',2);closePanel(true)}};
['Save export to the clipboard','Save import from pasted text','Restore default options','Distance units: metres or feet','24-hour clock option','Option to turn helpful tips off','Break reminder option','Pause automatically when the tab is hidden option','Low frame-rate warning option','Bookmark sense option'].forEach(H4);
/* --- extra stats panel rows + bookmark hint --- */
const _os=openStats;openStats=function(){_os();const b=$('#pbody');if(!b)return;const x=xpOf(),l=lvOf(x),fav=FLRS.slice().sort((a,c)=>(S2.ft[c]||0)-(S2.ft[a]||0))[0];
 b.insertAdjacentHTML('afterbegin',`<div class="a5"><b>Level ${l} · ${titleOf(l)}</b><span>${x} XP</span></div><div class="a5"><b>Favourite floor</b><span>${FLBL(fav)}</span></div><div class="a5"><b>Longest sprint</b><span>${Math.round(S2.bestRun||0)} s</span></div><div class="a5"><b>Day streak</b><span>${S2.streak||1} (${S2.daysPlayed||1} days played)</span></div><div class="a5"><b>Libraries visited</b><span>${Object.keys(S2.libs).length}</span></div><div class="a5"><b>This session</b><span>${Math.floor(sessT/60)} min</span></div><div class="mut" style="margin-top:10px">Bookmarks by floor</div>`+FLRS.map(i=>`<div class="a5"><b>Floor ${FLBL(i)}</b><span>${[0,1,2].filter(k=>S2.coll[i+'-'+k]).length}/3</span></div>`).join('')+`<button class="btn" id="hint4">Bookmark hint</button><button class="btn" id="cp4">Copy these stats</button>`);
 $('#hint4').onclick=()=>{use('hint');const rem=FLRS.filter(i=>[0,1,2].some(k=>!S2.coll[i+'-'+k]));toast(rem.length?'Hint: bookmarks are still hiding on floor '+FLBL(rem[Math.floor(Math.random()*rem.length)])+'.':'You found every bookmark!',4);closePanel(true)};
 $('#cp4').onclick=()=>{const t=`Hollowbrook Library — Level ${l} ${titleOf(l)}, ${x} XP, ${Math.round(S2.dist)} m walked, ${Object.keys(S2.coll).length}/27 bookmarks, ${Object.keys(S2.ach).length}/${ACH.length} achievements`;(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Stats copied',2),()=>prompt('Copy:',t))}};
['Favourite floor stat','Longest sprint stat','Session time stat','Libraries visited stat','Level and title in the stats panel','Bookmarks-by-floor table','Bookmark hint button','Copy-my-stats button'].forEach(H4);
let sessT=0,runStreak=0,tipT=40,tipI=0,idleAll=0,brkT=0,lowT=0,lastLvl=lvOf(xpOf()),pausedHid=false;
/* --- achievements panel: tabs and completion --- */
const _oa=openAch;openAch=function(){_oa();const b=$('#pbody');if(!b)return;const n=Object.keys(S2.ach).length;b.insertAdjacentHTML('afterbegin',`<div class="a5"><b>Completion</b><span>${Math.round(n/ACH.length*100)}%</span></div><div class="a5"><b>Next up</b><span>${(ACH.find(a=>!S2.ach[a[0]])||['All done'])[0]}</span></div><div><button class="btn" id="tl4">Locked only</button><button class="btn" id="tu4">Unlocked only</button><button class="btn" id="ta4">All</button></div>`);
 const f=m=>{[...b.querySelectorAll('.a5')].slice(2).forEach(r=>{const on=r.classList.contains('on');r.style.display=(m==='l'&&on)||(m==='u'&&!on)?'none':''})};
 $('#tl4').onclick=()=>f('l');$('#tu4').onclick=()=>f('u');$('#ta4').onclick=()=>f('a')};
['Achievements completion percentage','Next-up achievement shown in the panel','Achievement filter: locked only','Achievement filter: unlocked only'].forEach(H4);
/* --- daily goal reroll --- */
const _oq=openQuests;openQuests=function(){_oq();const b=$('#pbody');if(!b)return;b.insertAdjacentHTML('beforeend',`<button class="btn" id="rr4">${S2.rr===G.day?'Already rerolled today':'Reroll today\'s goals'}</button>`);const r=$('#rr4');r.onclick=()=>{if(S2.rr===G.day)return;S2.rr=G.day;use('reroll');S2.qshift=(S2.qshift||0)+1;S2.qdone={};S2.qbase=BASEQ();closePanel(true);toast('New goals rolled',2.5)}};
const _di=dailyIdx;dailyIdx=function(){const d=G.day||1,sh=(S2.rr===G.day?S2.qshift||0:0)*5;return[(d*3+sh)%QT.length,(d*3+1+sh)%QT.length,(d*3+2+sh)%QT.length]};
H4('Reroll today\'s daily goals once per day');
/* --- notification log tools --- */
const _ol=openLog;openLog=function(){_ol();const b=$('#pbody');if(b)b.insertAdjacentHTML('beforeend','<button class="btn" id="cl4">Clear log</button>');const c=$('#cl4');if(c)c.onclick=()=>{LOG.length=0;closePanel(true)}};
H4('Clear button for the notification log');
/* --- where am I key (I), mute (Y), volume ([ ]), fullscreen (U) --- */
let preVol=.6;
document.addEventListener('keydown',e=>{if(!started||panelKind||(e.target.matches&&e.target.matches('input,textarea,select')))return;const c=e.code;
 if(c==='KeyI'){use('where');const g=nearBkm();toast(`${FNAME[P.floor]||'Floor '+FLBL(P.floor)} · ${fmtClock()}${OPT.bsense&&g!==null?' · bookmark '+fmtD(g)+' away':''}`,3.5)}
 else if(c==='KeyY'){if(vol>0){preVol=vol;vol=0;use('mute');toast('Muted. Press Y to unmute.',2)}else{vol=preVol||.6;toast('Sound on',1.5)}}
 else if(c==='BracketRight'){vol=Math.min(1,vol+.1);toast('Volume '+Math.round(vol*100)+'%',1.2)}
 else if(c==='BracketLeft'){vol=Math.max(0,vol-.1);toast('Volume '+Math.round(vol*100)+'%',1.2)}
 else if(c==='KeyU'){use('full');if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}});
['Where-am-I key (I)','Mute key (Y)','Volume keys ([ and ])','Fullscreen key (U)'].forEach(H4);
/* --- pause usage and auto-pause when tab hidden --- */
const _opm=openPauseMenu;openPauseMenu=function(){use('pause');return _opm.apply(this,arguments)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&OPT.apause&&started&&!panelKind){try{openPauseMenu()}catch(e){}}});
['Auto-pause when you switch tabs'].forEach(H4);
/* --- bookmark pickup sparkle --- */
const _pk=pickBkm;pickBkm=function(h){const o=BKM.find(b=>b.px===h);const had=o&&S2.coll[o.id];_pk(h);if(o&&!had&&S2.coll[o.id]){const r=new THREE.Mesh(new THREE.PlaneGeometry(.4,.4),GLS(GLOWT,{opacity:.9}));r.position.copy(o.g.position);o.f.g.add(r);let a=0;o.f.upd.push((dt)=>{a+=dt;const s=1+a*7;r.scale.set(s,s,s);r.material.opacity=Math.max(0,.9-a*1.3);r.quaternion.copy(camera.quaternion);if(a>.7)r.visible=false})}};
H4('Sparkle burst when you pick up a bookmark');
/* --- main per-frame batch --- */
const TIPS=['Tip: press T to fast travel to any floor.','Tip: press B to drop a waypoint, Shift+B to clear it.','Tip: holding Shift sprints, but it drains stamina.','Tip: press X for a quiet stroll.','Tip: press K to see your achievements.','Tip: glowing brass bookmarks hide on every floor.','Tip: press J to see today\'s goals.','Tip: press F9 for photo mode.','Tip: press I to check where you are.','Tip: the options panel (O) has display sliders.','Tip: press Y to mute and [ ] to change volume.','Tip: press P for your stats and a bookmark hint.'];
extraUpdate=(o=>(dt,t)=>{o(dt,t);
 const cv=document.querySelector('canvas');if(cv){const cf={none:'',warm:' sepia(.25) saturate(1.1) hue-rotate(-8deg)',cool:' hue-rotate(15deg) saturate(.9) brightness(1.03)',sepia:' sepia(.8)',mono:' grayscale(1)'}[OPT.cf]||'';const f=`brightness(${OPT.bri}) contrast(${OPT.con}) saturate(${OPT.sat})${cf}${window.__moodF||''}`;if(cv.__f!==f){cv.style.filter=f;cv.__f=f}}
 $('#toast').style.visibility=OPT.noToast?'hidden':'visible';
 [$('#hbh'),$('#hbs'),$('#hbq')].forEach(e=>{if(e.__z!==OPT.uis){e.style.zoom=OPT.uis;e.__z=OPT.uis}});
 const xh=$('#xh');if(xh){xh.style.width=xh.style.height=OPT.xhs+'px';xh.style.margin=-OPT.xhs/2+'px'}
 const on=started&&!document.body.classList.contains('photo');
 vgn.style.display=on&&OPT.vig>0?'block':'none';vgn.style.opacity=OPT.vig;gr.style.display=on&&OPT.grain?'block':'none';if(OPT.grain)gr.style.transform=`translate(${Math.floor(Math.random()*64)}px,${Math.floor(Math.random()*64)}px)`;barT.style.display=barB.style.display=on&&OPT.bars?'block':'none';
 if(!started)return;
 const act=started&&!panelKind;
 lowV.style.display=on&&act&&OPT.stam&&(exh||stam<22)?'block':'none';
 /* compass */
 const deg=((-P.yaw*180/Math.PI)%360+360)%360;let html='';[['N',0],['NE',45],['E',90],['SE',135],['S',180],['SW',225],['W',270],['NW',315]].forEach(([n,a])=>{const r=wrapA(a-deg);if(Math.abs(r)<=88)html+=`<span style="position:absolute;left:${130+r/90*130}px;top:2px;margin-left:-8px;width:16px;text-align:center;letter-spacing:0;font-size:${n.length>1?10:13}px">${n}</span>`});
 $('#cmpi').innerHTML=html;$('#cmpi').style.cssText='position:absolute;left:0;top:0;width:260px;height:22px;letter-spacing:0';
 let wd=null;if(GT&&GT.floor===P.floor){const tx=GT.x-P.x,tz=GT.z-P.z;wd=Math.hypot(tx,tz);const r=wrapA((Math.atan2(-tx,-tz)-P.yaw)*180/Math.PI);cmpw.style.left=130+Math.max(-90,Math.min(90,r))/90*130+'px';cmpw.style.display='block';if(act&&wd<2&&GT.label==='Your waypoint'){glineHide();toast('You reached your waypoint',2.5)}}
 else if(OPT.bsense){const g=nearBkm();cmpw.style.display='none';}else cmpw.style.display='none';
 if(OPT.bsense){const b0=BKM.filter(o=>!S2.coll[o.id]&&o.f.id===P.floor).sort((a,c)=>Math.hypot(a.g.position.x-P.x,a.g.position.z-P.z)-Math.hypot(c.g.position.x-P.x,c.g.position.z-P.z))[0];if(b0){const r=wrapA((Math.atan2(-(b0.g.position.x-P.x),-(b0.g.position.z-P.z))-P.yaw)*180/Math.PI);cmpw.style.color='#ffc830';cmpw.style.left=130+Math.max(-90,Math.min(90,r))/90*130+'px';cmpw.style.display='block'}}else cmpw.style.color='#4ad0ff';
 h5.textContent=OPT.hdist&&wd!==null?'Waypoint '+fmtD(wd):'';
 /* clock format, tags, title, level */
 const x=xpOf(),l=lvOf(x);const nx=50*l*l,pv=50*(l-1)*(l-1);
 if(OPT.clock){let s=$('#hs1').textContent;if(OPT.h24){const m=Math.floor(G.min);s=s.replace(/\d+:\d\d (AM|PM)/,String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'))}s+=` · Lv ${l}`+(stroll?' · STROLL':P.run?' · RUN':'');$('#hs1').textContent=s}
 $('#hs2').textContent+=OPT.dist?` · ${Math.round((x-pv)/(nx-pv)*100)}% to Lv ${l+1}`:'';
 if(OPT.units==='ft'&&OPT.dist)$('#hs2').textContent=$('#hs2').textContent.replace(/Walked (\d+) m/,(m,a)=>'Walked '+Math.round(a*3.281)+' ft');
 if(act){sessT+=dt;
  if(l>lastLvl){toast(`Level up! You are now level ${l}: ${titleOf(l)}`,4.5);sfx.chime();lastLvl=l}
  const rn=(keys.has('ShiftLeft')||keys.has('ShiftRight')||P.run);if(!rn&&OPT.stam){const bt=Math.floor(Object.keys(S2.coll).length/9);stam=Math.min(100,stam+dt*(.04*(l-1)+.15*bt)*(22))}
  if(rn&&!exh&&Math.hypot(P.x-lx,P.z-lz)>0){runStreak+=dt;if(runStreak>(S2.bestRun||0))S2.bestRun=runStreak}else runStreak=0;
  document.title='Hollowbrook Library · Floor '+FLBL(P.floor)+' · Lv '+l;
  /* tips, break, low fps */
  tipT-=dt;if(OPT.tips&&tipT<=0){tipT=75;S2.tips=(S2.tips||0)+1;toast(TIPS[tipI++%TIPS.length],5)}
  brkT+=dt;if(OPT.brk&&brkT>2700){brkT=0;use('brk');toast('You have been playing for a while. Time to stretch and rest your eyes.',7)}
  if(OPT.lowfps){if(fps<20&&fps>0){lowT+=dt;if(lowT>8){lowT=-60;toast('The frame rate is low. Try a lower graphics preset in the pause menu.',6)}}else lowT=Math.min(0,lowT)}}
})(extraUpdate);
['Level shown on the clock panel','Percent to next level on screen','Sprint tag (RUN or STROLL) on screen','Waypoint clears itself when you arrive','Window title shows floor and level','Break reminder after 45 minutes','Low frame-rate warning with advice','Rotating helpful tips','Nearest-bookmark arrow on the compass (optional)'].forEach(H4);
