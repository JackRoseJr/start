/* PrintFarm 2.0 — run the whole floor: contracts, jams, upgrades and four farms.
   Produced by Jack Orville Rose Jr. */
import * as THREE from '../printlab/three.module.min.js';
import {createFarm,CONFIGS} from '../printlab/farm.js';
const D=window.SimDeck,$=s=>document.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a),money=n=>(n<0?'−$':'$')+Math.abs(Math.round(n)).toLocaleString('en-US');
const DAY=100,KEY='pf.boss';
const KIND={gear:{n:'gears',s:9,v:6.5},planter:{n:'planters',s:12,v:8.5},rocket:{n:'rockets',s:14,v:10},vase:{n:'vases',s:16,v:11.5},robot:{n:'robots',s:19,v:14}};
const COL={'#2f86ea':'blue','#e2694a':'terracotta','#8fc36a':'green','#efe4c8':'cream','#f2b632':'yellow','#8d6be0':'purple','#36c3b2':'teal'};
const WHO=['Elm Street School','Hobby Barn','The Plant Lady','Orbit Toys','Harbor Museum','Uncle Ray','Tiny Town Games','Bright Gifts','Dr. Osei','County Fair','Mabel’s Florist','Robot Club'];
const FARM=[{id:'shelf',cost:0},{id:'rack',cost:900},{id:'wall',cost:2200},{id:'mega',cost:7500}].map(f=>({...f,...CONFIGS.find(c=>c.id===f.id)}));
const UPS=[{id:'eject',n:'Self-clearing plates',d:'Finished parts slide off by themselves after three seconds.',c:380},{id:'queue',n:'Job queue',d:'Idle printers pick up the selected contract without being asked.',c:520},{id:'fast',n:'High-flow nozzles',d:'Every part prints a quarter faster.',c:640},{id:'cam',n:'Jam cameras',d:'Half as many jams, and they clear themselves after eight seconds.',c:760},{id:'bulk',n:'Filament by the pallet',d:'Filament costs drop by 40 percent.',c:300},{id:'fast2',n:'Input shaping',d:'Another quarter off every print.',c:1900,need:'fast'},{id:'sales',n:'A salesperson',d:'Better contracts: every offer pays 25 percent more.',c:1400}];
/* ---------- picture ---------- */
const canvas=$('#c'),renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,140);
const hemi=new THREE.HemisphereLight('#eef4ff','#5b554c',1.1),sun=new THREE.DirectionalLight('#ffe9cc',2.4),rim=new THREE.DirectionalLight('#9cc4ff',.9);sun.position.set(-5,9,9);rim.position.set(7,5,-6);scene.add(hemi,sun,rim);
D.reflections(THREE,renderer,scene,{power:.8});
const farm=createFarm(scene);let orb={th:.2,ph:1.35,r:9.5},goal=null,tgt=new THREE.Vector3();
function cam(){camera.position.set(tgt.x+orb.r*Math.sin(orb.ph)*Math.sin(orb.th),tgt.y+orb.r*Math.cos(orb.ph),tgt.z+orb.r*Math.sin(orb.ph)*Math.cos(orb.th));camera.lookAt(tgt)}
function fit(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;const phone=w<820;if(S.on)camera.setViewOffset(w,h,phone?0:140,phone?-30:-14,w,h);else camera.setViewOffset(w,h,phone?0:-w*.2,phone?0:h*.03,w,h);camera.updateProjectionMatrix()}addEventListener('resize',fit);
/* ---------- state ---------- */
let S={on:false,t:0,day:1,cash:120,farm:'shelf',ups:{},jobs:[],sel:0,uid:1,today:null,best:0,total:0},M=[];
const fresh=()=>({on:true,t:0,day:1,cash:120,farm:'shelf',ups:{},jobs:[],offers:[],sel:0,uid:1,today:zero(),best:0,total:0,nextOffer:22,event:rnd(35,75)});
const zero=()=>({made:0,paid:0,fil:0,power:0,jams:0,bonus:0,up:0});
const save=()=>{if(S.on)D.store.set(KEY,{...S,on:true})};
function build(id){farm.build(id);farm.setVisible(true);const e=farm.env;scene.background=new THREE.Color(e.bg);scene.fog=new THREE.Fog(e.fog[0],e.fog[1]*1.2,e.fog[2]*1.4);hemi.intensity=1.05*Math.max(.7,e.sun);sun.intensity=2.4*Math.max(.7,e.sun);const c=e.cam,ph=innerWidth<820;tgt.set(...c.target);orb={th:c.theta,ph:c.phi,r:c.radius*(ph?1.75:id==='mega'?1:1.08)};goal=null;cam();farm.root.traverse(o=>{if(o.material&&o.material.isMeshStandardMaterial)o.material.envMapIntensity=.5});
 M=Array.from({length:farm.count},()=>({state:'ready',progress:0,color:pick(Object.keys(COL)),kind:'gear',spoolLeft:250,dur:10,job:0,w:0}));fit()}
/* ---------- contracts ---------- */
function offer(rush){const k=pick(Object.keys(KIND)),c=pick(Object.keys(COL)),K=KIND[k],cap=farm.count*DAY/K.s*.55,n=rush?Math.max(5,Math.round(farm.count*rnd(.6,1.1))):Math.max(6,Math.round(cap*rnd(.3,.75)*(S.day<2?.7:1))),days=rush?0:n>cap*.55?2:1;
 return{id:S.uid++,kind:k,color:c,who:pick(WHO),n,made:0,rush:!!rush,left:rush?55:(DAY-S.t)+DAY*(days-(S.t<DAY*.3?1:0))+(S.t<DAY*.3?0:0),pay:Math.round(n*K.v*(rush?1.7:rnd(.95,1.2))*(S.ups.sales?1.25:1)/5)*5}}
const busyFor=j=>M.reduce((a,m)=>a+(m.job===j.id&&(m.state==='printing'||m.state==='complete'||m.state==='fault')?1:0),0),need=j=>j.n-j.made-busyFor(j);
const selJob=()=>{const a=S.jobs.find(j=>j.id===S.sel&&need(j)>0);return a||S.jobs.find(j=>need(j)>0)};
function drawJobs(){const b=$('#jobs');b.innerHTML='';S.offers.forEach(o=>{const d=el('div','job offer');d.style.setProperty('--c',o.color);d.append(el('b','',(o.rush?'Rush: ':'')+o.n+' '+COL[o.color]+' '+KIND[o.kind].n),el('em','',money(o.pay)),el('span','',o.who),el('span','',due(o)));const r=el('div','r'),y=el('button','','Take it'),n=el('button','','Pass');y.type=n.type='button';y.onclick=()=>{if(S.jobs.length>=4){say('Four contracts is all you can carry. Finish one first.');return}S.offers=S.offers.filter(x=>x!==o);S.jobs.push(o);if(o.rush||S.jobs.length===1)S.sel=o.id;D.chime([523,659],.08);drawJobs()};n.onclick=()=>{S.offers=S.offers.filter(x=>x!==o);drawJobs()};r.append(y,n);d.append(r);b.append(d)});
 S.jobs.forEach(j=>{const x=el('button','job'+(j.id===S.sel?' on':''));x.type='button';x.style.setProperty('--c',j.color);const l=el('span','',due(j)),bar=el('i'),u=el('u'),s=el('s');x.append(el('b','',COL[j.color][0].toUpperCase()+COL[j.color].slice(1)+' '+KIND[j.kind].n),el('em','',money(j.pay)),el('span','q',''),l,bar);bar.append(u,s);x.onclick=()=>{S.sel=j.id;drawJobs()};j._=[x,l,u,s,x.querySelector('.q')];Object.defineProperty(j,'_',{enumerable:false,value:j._,configurable:true,writable:true});b.append(x)});hud()}
const due=j=>{const s=Math.max(0,j.left);return s>DAY?'due in '+Math.ceil(s/DAY)+' days':Math.ceil(s)+' s left'};
/* ---------- working a machine: tap or sweep ---------- */
const V=new THREE.Vector3();function spot(i){const p=farm.slotPos(i);V.set(p.x,p.y+.7,p.z).project(camera);return[(V.x+1)/2*innerWidth,(1-V.y)/2*innerHeight]}
function pop(i,t,c){const[x,y]=spot(i),b=el('b',c||'',t);b.style.left=x-14+'px';b.style.top=y-10+'px';$('#pops').append(b);setTimeout(()=>b.remove(),1000)}
let note=0;
function work(i,auto){const m=M[i];if(!m||!S.on)return;
 if(m.state==='complete')return collect(i,auto);
 if(m.state==='fault'){m.state='ready';m.progress=0;m.job=0;S.cash-=3;S.today.bonus-=3;pop(i,'Cleared','go');D.chime([392,523],.07);if(!auto)load(i);return}
 if(m.state==='ready')load(i,auto)}
function load(i,auto){const m=M[i],j=selJob();if(!j){if(!auto)say(S.jobs.length?'Every contract has enough printers on it.':'Take a contract first, on the right.');return}
 const f=(S.ups.bulk?.9:1.5);S.cash-=f;S.today.fil+=f;Object.assign(m,{state:'printing',progress:0,job:j.id,kind:j.kind,color:j.color,dur:KIND[j.kind].s*rnd(.92,1.1)*(S.ups.fast?.75:1)*(S.ups.fast2?.75:1),jam:Math.random()<(S.ups.cam?.045:.09)?rnd(.25,.8):9,w:0});if(!auto)pop(i,'Printing','go')}
function collect(i,auto){const m=M[i],j=S.jobs.find(x=>x.id===m.job);m.state='ready';m.progress=0;m.job=0;m.spoolLeft=m.spoolLeft<40?250:m.spoolLeft-14;S.today.made++;S.total++;if(j){j.made++;pop(i,j.made+'/'+j.n);if(!auto||note<4){D.chime([520+j.made/j.n*520],.05)}if(j.made>=j.n)finish(j)}else{S.cash+=2;pop(i,'+$2')}load(i,true)}
function finish(j){const quick=j.left>DAY*.5&&!j.rush?Math.round(j.pay*.12/5)*5:0;S.jobs=S.jobs.filter(x=>x!==j);S.cash+=j.pay+quick;S.today.paid+=j.pay;S.today.bonus+=quick;D.chime([523,659,784,1047],.12);say(j.who+' paid '+money(j.pay)+(quick?', plus '+money(quick)+' for being early':'')+'.');if(S.sel===j.id)S.sel=S.jobs[0]?S.jobs[0].id:0;drawJobs();save()}
let sayT=0;function say(t){const e=$('#say');e.textContent=t;e.classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>e.classList.remove('on'),3400)}
/* ---------- the day ---------- */
function tick(dt){S.t+=dt;note=Math.max(0,note-dt*5);let changed=false;
 const pw=farm.count*.022*dt;S.cash-=pw;S.today.power+=pw;
 for(let i=0;i<M.length;i++){const m=M[i];if(m.state==='printing'){m.progress+=dt/m.dur;if(m.progress>m.jam){m.state='fault';m.w=0;S.today.jams++;pop(i,'Jam','bad');if(S.today.jams<4&&S.day<3)say('A printer jammed. Tap the red one to clear it.')}else if(m.progress>=1){m.progress=1;m.state='complete';m.w=0}}
  else if(m.state==='complete'){m.w+=dt;if(S.ups.eject&&m.w>3){note++;collect(i,true)}}else if(m.state==='fault'){m.w+=dt;if(S.ups.cam&&m.w>8)work(i,true)}else if(S.ups.queue){m.w+=dt;if(m.w>1.2){m.w=0;load(i,true)}}}
 for(const j of[...S.jobs]){j.left-=dt;if(j.left<=0){S.jobs=S.jobs.filter(x=>x!==j);const part=Math.round(j.pay*.4*j.made/j.n);S.cash+=part;S.today.paid+=part;D.chime([233,175],.1);say(j.who+' ran out of time with '+j.made+' of '+j.n+' made. They paid '+money(part)+'.');changed=true}}
 for(const o of[...S.offers]){o.left-=dt;if(o.rush&&o.left<=20||o.left<=0){S.offers=S.offers.filter(x=>x!==o);changed=true}}
 S.nextOffer-=dt;if(S.nextOffer<=0&&S.offers.length<2&&S.t<DAY-15){S.nextOffer=rnd(16,30);S.offers.push(offer());changed=true}
 if(S.event>0&&S.t>S.event){S.event=0;if(S.day>1&&Math.random()<.35){let n=0;M.forEach((m,i)=>{if(m.state==='printing'&&Math.random()<.4){m.state='fault';m.w=0;n++}});if(n)say('The power flickered. '+n+' printers stopped. Clear them quickly.')}else{S.offers.unshift(offer(true));if(S.offers.length>3)S.offers.length=3;D.chime([784,784,988],.09);say('A rush order just came in. It pays well, if you can fill it.');changed=true}}
 if(changed)drawJobs();if(S.t>=DAY)endDay()}
let paused=false;
function endDay(){paused=true;const t=S.today,net=t.paid+t.bonus-t.fil-t.power,nb=net>S.best&&S.day>0;if(nb)S.best=net;const b=sheet();b.append(el('h2','','Day '+S.day+' is done'),el('p','',t.made+' parts off the plates'+(t.jams?', '+t.jams+' jam'+(t.jams>1?'s':'')+' cleared or waiting':', and not one jam')+'.'));const d=el('dl');const row=(a,v,c)=>{const x=el('dt',c||'',a),y=el('dd',c||'',v);d.append(x,y)};row('Contracts',money(t.paid));row('Early bonuses, less repairs',money(t.bonus));row('Filament',money(-t.fil));row('Power',money(-t.power));row('Today',money(net),'t');row('In the bank',money(S.cash));b.append(d);if(nb&&S.day>1)b.append(el('p','','Your best day so far.'));
 const nx=FARM[FARM.findIndex(f=>f.id===S.farm)+1];if(nx)b.append(el('p','','Next up: the '+nx.name+', '+nx.count+' printers for '+money(nx.cost)+'.'));
 const r=el('div','r'),go=el('button','','Start day '+(S.day+1)),sh=el('button','','Upgrades');go.type=sh.type='button';const next=()=>{S.day++;S.t=0;S.today=zero();S.nextOffer=4;S.event=rnd(25,75);if(S.offers.length<2)S.offers.push(offer());close();save();drawJobs()};go.onclick=next;sh.onclick=()=>shop(endAgain);const endAgain=()=>{S.day--;S.day++;close();paused=true;endView()};const endView=()=>{const s2=sheet();s2.append(...kids)};const kids=[...b.childNodes,r];r.append(go,sh);b.append(r);go.focus();if(S.cash<0){S.cash=60;b.insertBefore(el('p','','You were in the red, so the bank lent you enough to open tomorrow.'),r)}save();D.chime([392,523,659],.09)}
function sheet(){const s=$('#sheet');s.classList.add('on');s.firstElementChild.innerHTML='';return s.firstElementChild}
function close(){$('#sheet').classList.remove('on');paused=false}
function shop(back){paused=true;const b=sheet();b.append(el('h2','','Upgrades'),el('p','','You have '+money(S.cash)+'.'));const g=el('div','up');
 const i0=FARM.findIndex(f=>f.id===S.farm);FARM.forEach((f,i)=>{if(i<i0)return;const x=card(f.name,f.count+' printers. '+f.blurb+'.',i===i0?'You are here':money(f.cost),i===i0,i!==i0+1||S.cash<f.cost,()=>{S.cash-=f.cost;S.today.up+=f.cost;S.farm=f.id;build(f.id);S.jobs.forEach(j=>{});D.chime([392,523,659,784,1047],.12);save();if(back)shop(back);else{close();say('Welcome to the '+f.name+'. '+f.count+' printers, all yours.')}drawJobs()});g.append(x)});
 UPS.forEach(u=>{const own=S.ups[u.id];g.append(card(u.n,u.d,own?'Installed':u.need&&!S.ups[u.need]?'Needs '+UPS.find(q=>q.id===u.need).n.toLowerCase():money(u.c),own,own||S.cash<u.c||(u.need&&!S.ups[u.need]),()=>{S.cash-=u.c;S.today.up+=u.c;S.ups[u.id]=1;D.chime([523,784],.1);save();shop(back)}))});
 b.append(g);const r=el('div','r'),c=el('button','','Back to the floor');c.type='button';c.onclick=()=>back?back():close();r.append(c);b.append(r);c.focus()}
function card(n,d,p,own,dis,fn){const x=el('button',own?'own':'');x.type='button';x.disabled=dis;x.append(el('b','',n),el('span','',d),el('em','',p));x.onclick=fn;return x}
function hud(){$('#cash').textContent=money(S.cash);$('#made').textContent=S.today.made+' part'+(S.today.made===1?'':'s')+' today';$('#day').textContent='Day '+S.day;$('#clock u').style.width=clamp(S.t/DAY*100,0,100)+'%';const n={ready:0,printing:0,complete:0,fault:0};M.forEach(m=>n[m.state]++);$('#np').textContent=n.printing;$('#ni').textContent=n.ready;$('#nd').textContent=n.complete;$('#nf').textContent=n.fault;
 S.jobs.forEach(j=>{if(!j._)return;const[x,l,u,s,q]=j._,b=busyFor(j);l.textContent=due(j);q.textContent=j.made+' of '+j.n+(b?', '+b+' on':'');u.style.width=j.made/j.n*100+'%';s.style.left=j.made/j.n*100+'%';s.style.width=b/j.n*100+'%';x.classList.toggle('late',j.left<25)});
 const i=FARM.findIndex(f=>f.id===S.farm),nx=FARM[i+1];$('#bshop').classList.toggle('hot',!!(nx&&S.cash>=nx.cost||UPS.some(u=>!S.ups[u.id]&&S.cash>=u.c&&(!u.need||S.ups[u.need]))))}
/* ---------- hands ---------- */
const ray=new THREE.Raycaster(),nd=new THREE.Vector2();const hit=(x,y)=>{nd.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);if(camera.view&&camera.view.enabled){}ray.setFromCamera(nd,camera);return farm.pick(ray)};
let drag=null,pts=new Map(),pinch=0;
canvas.addEventListener('pointerdown',e=>{try{canvas.setPointerCapture(e.pointerId)}catch(x){}pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){drag=null;pinch=0;return}const i=S.on&&!paused&&e.button===0?hit(e.clientX,e.clientY):-1;drag={x:e.clientX,y:e.clientY,sweep:i>=0,seen:new Set(),pan:e.shiftKey||e.button===2};if(i>=0){drag.seen.add(i);farm.setSelected(i);work(i)}});
canvas.addEventListener('pointermove',e=>{if(pts.has(e.pointerId))pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom((pinch-d)*.03);pinch=d;return}
 if(!drag){if(S.on&&!paused)farm.setHover(hit(e.clientX,e.clientY));return}const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;
 if(drag.sweep){const i=hit(e.clientX,e.clientY);if(i>=0&&!drag.seen.has(i)){drag.seen.add(i);farm.setSelected(i);if(M[i].state!=='printing')work(i)}return}
 if(drag.pan)slide(-dx*.012,dy*.012);else{orb.th=orb.th-dx*.005;orb.ph=clamp(orb.ph-dy*.004,.55,1.54)}goal=null;cam()});
const up=e=>{pts.delete(e.pointerId);drag=null;pinch=0};canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);canvas.addEventListener('contextmenu',e=>e.preventDefault());
function zoom(d){const c=farm.env.cam;orb.r=clamp(orb.r+d,c.minR,c.maxR*1.3);goal=null;cam()}
function slide(x,y){tgt.x=clamp(tgt.x+Math.cos(orb.th)*x,-9,9);tgt.z=clamp(tgt.z-Math.sin(orb.th)*x,-9,9);tgt.y=clamp(tgt.y+y,.4,6)}
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY*.01)},{passive:false});
const keys={};addEventListener('keydown',e=>{if(e.simdeck||D.isOpen)return;keys[e.key.toLowerCase()]=1;if(!S.on)return;const k=e.key.toLowerCase();if(k==='u'&&!paused)shop();if(k==='v')view();if(/^[1-4]$/.test(k)&&S.jobs[k-1]){S.sel=S.jobs[k-1].id;drawJobs()}if(e.key==='Escape'&&$('#sheet').classList.contains('on')&&$('#sheet .up'))$('#sheet .r button').click()});addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});
let vi=0;function view(){vi=(vi+1)%3;const c=farm.env.cam,ph=innerWidth<820?1.75:1.08;goal=[{th:c.theta,ph:c.phi,r:c.radius*ph,t:c.target},{th:S.farm==='mega'?Math.PI/2-.2:.02,ph:1.42,r:S.farm==='mega'?6.4:c.radius*.62,t:S.farm==='mega'?[-2.4,2.6,0]:c.target},{th:c.theta-.5,ph:1.05,r:c.radius*1.25*ph,t:c.target}][vi];$('#bcam').textContent=['Aisle view','High view','Front view'][vi]}
$('#bcam').onclick=view;$('#bshop').onclick=()=>shop();
/* ---------- start ---------- */
function start(sv){S=sv?{...fresh(),...sv,on:true}:fresh();S.jobs.forEach(j=>{delete j._});build(S.farm);if(!sv){S.offers=[offer(),offer()];while(S.offers[1].kind===S.offers[0].kind)S.offers[1]=offer()}M.forEach(m=>{m.state='ready'});$('#title').classList.add('off');['#top','#jobs','#act'].forEach(s=>$(s).hidden=false);paused=false;fit();drawJobs();if(S.t>=DAY-1)S.t=DAY-1;if(!sv)say('Take a contract, then tap or sweep across the printers to start them.')}
function title(){S.on&&save();S={...S,on:false};const sv=D.store.get(KEY,null),c=$('#cont');c.hidden=!sv;if(sv)c.textContent='Continue: day '+sv.day+', '+money(sv.cash);['#top','#jobs','#act'].forEach(s=>$(s).hidden=true);$('#sheet').classList.remove('on');$('#title').classList.remove('off');build(sv&&sv.farm!=='shelf'?sv.farm:'shelf');M.forEach((m,i)=>{const k=pick(Object.keys(KIND));Object.assign(m,{state:'printing',kind:k,progress:Math.random(),dur:rnd(14,30)})})}
$('#new').onclick=()=>start(null);$('#cont').onclick=()=>start(D.store.get(KEY,null));
let last=performance.now(),ht=0;
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.1,(now-last)/1000);last=now;if(D.isOpen)return;
 if(S.on){if(!paused)tick(dt);const sp=dt*4;if(!paused&&(keys.a||keys.d||keys.w||keys.s||keys.arrowleft||keys.arrowright||keys.arrowup||keys.arrowdown)){slide(((keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0))*sp,((keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0))*sp);goal=null;cam()}}
 else{orb.th=farm.env.cam.theta+Math.sin(now*.00016)*.42;cam();M.forEach(m=>{m.progress+=dt/m.dur;if(m.progress>1.15){m.progress=0;m.kind=pick(Object.keys(KIND));m.color=pick(Object.keys(COL))}})}
 if(goal){const k=1-Math.exp(-dt*5);orb.th+=(goal.th-orb.th)*k;orb.ph+=(goal.ph-orb.ph)*k;orb.r+=(goal.r-orb.r)*k;tgt.lerp(V.set(...goal.t),k);cam()}
 farm.update(M,now/1000);renderer.render(scene,camera);ht+=dt;if(ht>.2&&S.on){ht=0;hud()}}
title();requestAnimationFrame(loop);setInterval(()=>S.on&&!paused&&save(),5000);
window.PF={get S(){return S},get M(){return M},work,start,endDay,shop,build,hud:drawJobs};
/* ---------- menu and controller ---------- */
let sel=0;const near=(dx,dy)=>{const[x,y]=spot(sel);let b=-1,bs=1e9;for(let i=0;i<M.length;i++){if(i===sel)continue;const[a,c]=spot(i),f=(a-x)*dx+(c-y)*dy;if(f<6)continue;const o=Math.abs((a-x)*dy)+Math.abs((c-y)*dx),s=f+o*2.5;if(s<bs){bs=s;b=i}}if(b>=0){sel=b;farm.setSelected(b)}};
const cyc=n=>{if(!S.jobs.length)return;const i=S.jobs.findIndex(j=>j.id===S.sel);S.sel=S.jobs[(i+n+S.jobs.length)%S.jobs.length].id;drawJobs()};
const sweep=f=>{if(paused)return;let n=0;M.forEach((m,i)=>{if(f(m)&&n<4){n++;work(i)}})};
D.init({title:'PrintFarm',version:'2.0, now a business to run',accent:'#ff9d50',at:'left:12px;top:10px',file:'printfarm',home:'../../../index.html',esc:()=>!$('#sheet').classList.contains('on'),onPause:v=>{if(v)save()},onLeave:save,
 items:()=>S.on?[{label:'Save and go to the title',fn:title},{label:'Open PrintLab',sub:'One printer up close, with the slicer, multicam and service tools',fn:()=>{save();location.href='../printlab/index.html'+location.search}}]:[{label:'Open PrintLab',sub:'One printer up close, with the slicer, multicam and service tools',fn:()=>{location.href='../printlab/index.html'+location.search}}],
 quality:r=>{renderer.setPixelRatio(r);fit()},shot:()=>{renderer.render(scene,camera);return canvas},
 help:[['Start, collect or clear a printer','A on the one with the green frame','Click or tap it'],['Do a whole row','X works up to four at once','Press and sweep across them'],['Choose a printer','D-pad','Point'],['Choose a contract','LB and RB','1 to 4, or click it'],['Turn and zoom','Right stick, LT and RT','Drag empty space, scroll wheel'],['Slide along the racks','Left stick','A and D, or Shift and drag'],['Upgrades','Y','U'],['Change view','R3','V'],['Menu','Start','Esc']],
 pad:{ui:()=>!S.on||paused||S.offers.length>0&&!!D._ptr,walk:true,hello:'Controller ready. D-pad picks a printer, A works it, X does four at once, Y opens upgrades.',look:(x,y)=>{orb.th+=x*.0035;orb.ph=clamp(orb.ph+y*.003,.55,1.54);goal=null;cam()},view:'#c',back:()=>{D._ptr=0;if($('#sheet .up'))$('#sheet .r button').click()},
  map:{0:()=>work(sel),1:()=>{D._ptr=1;D.tip('Pointer on: choose with the left stick, press A, then B to go back.',2600)},2:()=>sweep(m=>m.state!=='printing'),3:()=>shop(),4:()=>cyc(-1),5:()=>cyc(1),6:()=>zoom(1.2),7:()=>zoom(-1.2),11:view,12:()=>near(0,-1),13:()=>near(0,1),14:()=>near(-1,0),15:()=>near(1,0)}}});
