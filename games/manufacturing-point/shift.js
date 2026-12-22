// Produced by Jack Orville Rose Jr.
/* ===== Manufacturing Point: SHIFT BOSS =====
   Run one real plant for a four-minute shift. Machines break down, readings drift, parts need inspecting and people forget
   their protective gear. Every call uses the plant's own stations, tags, limits, hazards, energy sources and PPE lists.
   Sits on top of the simulator: it reads SIMDATA, drives SIM.st[...].fault / loto so the 3D machines react, and hides the rest of the UI. */
(function(){'use strict';
const S=window.SIM,D=window.SIMDATA,KPC=window.KPC;if(!S||!D||!KPC)return;
const $=(q,r)=>(r||document).querySelector(q),$$=(q,r)=>[...(r||document).querySelectorAll(q)];
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const def=id=>D.PLANTS.find(p=>p.id===id);
const num=(v,d)=>Number(v).toLocaleString('en-US',{minimumFractionDigits:d||0,maximumFractionDigits:d||0});
const SB=window.SBOSS={on:false,capture:false};

// ---------- save ----------
const KEY='mp.shift.v1';let sv={stars:{},best:{},credits:0,up:{},snd:true,n:0};
try{sv=Object.assign(sv,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(sv));}catch(e){}};
SB.save=sv;

// ---------- the career ----------
/* mix = chance of breakdown / drift / inspection / safety; gap = seconds between calls at the start and end; goal = share of full output needed */
const SHIFTS=[
 {id:'s1',pid:'valve',name:'First day',brief:'Your first shift as the boss. Problems come one at a time to begin with. When a marker appears over a machine, go and sort it out.',mix:[4,2,2,1],gap:[15,10],max:3,goal:.36},
 {id:'s2',pid:'flange',name:'Hot forgings',brief:'The hammers are loud and the furnaces are hot. Expect breakdowns.',mix:[5,2,1,2],gap:[13,9],max:3,goal:.42},
 {id:'s3',pid:'hdpe',name:'Drift season',brief:'It has rained all week and the extruders will not hold steady. Watch the readings.',mix:[2,6,1,1],gap:[13,8.5],max:4,goal:.54,wx:'rain'},
 {id:'s4',pid:'meter',name:'Tight tolerances',brief:'A gas utility is buying. They measure everything, so you will too.',mix:[2,2,6,1],gap:[13,8.5],max:4,goal:.55},
 {id:'s5',pid:'fitting',name:'New faces',brief:'Six people started today. Some of them left their gear in the locker.',mix:[3,2,1,5],gap:[12,8],max:4,goal:.55},
 {id:'s6',pid:'fab',name:'Night shift',brief:'Half the lights, half the crew, the same order book.',mix:[4,3,2,2],gap:[12,7.5],max:4,goal:.56,light:'night'},
 {id:'s7',pid:'fast',name:'Rush order',brief:'A bridge crew needs bolts by morning. The target is higher than usual.',mix:[4,3,2,1],gap:[11,7.5],max:4,goal:.54},
 {id:'s8',pid:'coat',name:'Before the storm',brief:'Snow is on the way and the trucks leave at the end of your shift, full or not.',mix:[4,3,2,2],gap:[11,7],max:5,goal:.58,wx:'snow'},
 {id:'s9',pid:'brg',name:'Microns',brief:'Bearings. A hair is seventy microns thick. Your limit is five.',mix:[2,4,5,1],gap:[11,7],max:5,goal:.58},
 {id:'s10',pid:'stl',name:'Melt shop',brief:'Liquid steel does not wait for anyone. Lock everything out, every time.',mix:[6,2,1,3],gap:[10.5,6.8],max:5,goal:.44,light:'dusk'},
 {id:'s11',pid:'util',name:'Old machines',brief:'The maintenance budget went somewhere else this year. You will notice.',mix:[8,2,1,1],gap:[10,6.6],max:5,goal:.36},
 {id:'s12',pid:'valve',name:'Audit day',brief:'Back where you started, with an auditor and the customer watching from the mezzanine. Everything counts.',mix:[4,4,4,4],gap:[9.5,5.8],max:6,goal:.6}];
const LEN=240;
const LEVELS=[{n:'Steady',mix:[4,3,2,2],gap:[14,10],max:3,goal:.42},{n:'Busy',mix:[4,3,3,2],gap:[11.5,7.5],max:4,goal:.56},{n:'Chaos',mix:[5,4,3,3],gap:[9,5.5],max:6,goal:.58}];
const UPS=[
 {id:'pm',n:'Preventive maintenance',d:'Fewer calls are breakdowns.',c:[250,500,900]},
 {id:'buf',n:'Parts buffer',d:'The line keeps running 4 seconds longer after a machine stops.',c:[200,450,800]},
 {id:'tool',n:'Better tools',d:'Repairs are easier: wider green zones, fewer bolts, shorter sequences.',c:[200,400,700]},
 {id:'crew',n:'Second mechanic',d:'Your crew finishes a call 3 seconds sooner and is ready again 8 seconds sooner.',c:[300,600]},
 {id:'sen',n:'Vibration sensors',d:'One wrong cause is crossed out for you.',c:[600]},
 {id:'loto',n:'Lockout trainer',d:'The first lockout step is done for you.',c:[350,650]},
 {id:'spd',n:'Faster drives',d:'The whole line runs 5% faster.',c:[300,600,1000]}];
const up=id=>sv.up[id]||0;
const starsTotal=()=>SHIFTS.reduce((a,s)=>a+(sv.stars[s.id]||0),0);
const unlocked=i=>i===0||(sv.stars[SHIFTS[i-1].id]||0)>0;
/* plants a shift can run in: they make something, have at least six machines and are not one of the special sites */
const runnable=p=>p&&p.rate>0&&p.id!=='llp'&&board(p).length>=6;
function board(p){return (p.stations||[]).filter(s=>(!s.lv||s.lv==='L1')&&!/office|ncrcage|control|stores/.test(s.k)&&s.t&&s.t.length);}
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
function cfgOf(q){const id=q.get('shift');let c=SHIFTS.find(s=>s.id===id);if(c)return Object.assign({kind:'career'},c);
 if(id==='daily'){const R=S.seeded('shift'+dayKey()),L=D.PLANTS.filter(runnable),p=L[Math.floor(R()*L.length)];return Object.assign({kind:'daily'},LEVELS[1],{id:'daily-'+dayKey(),pid:p.id,name:'Shift of the day',brief:'Everyone gets the same plant today. A new one arrives tomorrow.',wx:R()<.25?'rain':'',light:R()<.25?'dusk':''});}
 if(id==='free'){const p=def(q.get('plant')),l=cl(+q.get('level')||1,1,3)-1;if(runnable(p))return Object.assign({kind:'free',level:l+1},LEVELS[l],{id:'free-'+p.id+'-'+(l+1),pid:p.id,name:LEVELS[l].n+' shift',brief:'No strings attached. Pick a target, beat it, try a harder one.'});}
 return null;}
const urlOf=c=>'?'+(c.kind==='career'?'shift='+c.id:c.kind==='daily'?'shift=daily':'shift=free&plant='+c.pid+'&level='+c.level)+(/[?&]library\b/.test(location.search)?'&library':'');

// ---------- what goes wrong: [what you see, the real cause, wrong, wrong] ----------
const F={
 cut:[['The cut is rough and the spindle load keeps climbing.','Worn cutting tool','Low air pressure','Burnt-out work light'],['Smoke at the tool and dry chips. The coolant nozzle only drips.','Blocked coolant filter','Loose guard hinge','Wrong part number on the screen'],['It stopped mid-cycle and says the door is open, but the door is shut.','Door switch out of line','Dull tool','Low coolant'],['Every part is too big by exactly the same amount.','Wrong tool offset entered','Full chip bin','Flickering stack light']],
 press:[['The ram creeps down when it should hold still.','Leaking cylinder seal','Dirty light curtain','Dry die'],['Pressure builds slowly. The pump is noisy and the oil is foaming.','Air leaking into the pump suction','Cracked die','Blown lamp fuse'],['It will not cycle. The light curtain says blocked, but nobody is there.','Dirty light curtain lens','Low oil level','Worn ram guides'],['There is a burr on one side of every part.','Die out of line','Cold oil','Sticky start button']],
 heat:[['The burner lights, then trips out after a few seconds.','Dirty flame sensor','Worn conveyor belt','Too much cooling water'],['The display suddenly jumped far above any possible temperature.','Broken thermocouple','Blocked flue','Low gas pressure'],['One zone is cold while the others hold steady.','Failed heater in that zone','Loose door handle','Wrong load weight'],['The flame has turned yellow and sooty.','Not enough combustion air','Thermocouple in the wrong zone','Loose door hinge']],
 molten:[['Cooling water is coming back much hotter than usual.','Scaled-up water line','Dry sand','Worn crane hook'],['The ground-leak alarm is on and the metal level has dropped.','Worn furnace lining','Cold scrap','Dirty sight glass'],['Slag keeps building up and the melt is slow to heat.','Dirty scrap in the charge','Loose crane hook','Weak room lighting'],['The ladle tilts in jerks.','Low hydraulic pressure','Cold thermocouple','Blocked fume hood']],
 robot:[['The gripper keeps dropping parts halfway through the move.','Leaking vacuum cup','Loose floor bolt','Wrong shift calendar'],['The same arm joint overloads at the same point every time.','Cable snagged on the arm','Dirty camera lens','Low vacuum'],['Since the last changeover, every part is picked off-centre.','Fixture not seated on its pins','Low vacuum','Worn cooling fan'],['Every air tool on this cell has gone weak.','Air leak in the supply line','Wrong part tray','Loose cable tie']],
 weld:[['The welds are full of pinholes.','Shielding gas not flowing','Worn foot pedal','Tight cable tie'],['The arc sputters and the wire feeds in bursts.','Slipping wire feed rolls','Dirty viewing window','Full gas bottle'],['The arc is weak and the ground clamp is hot to the touch.','Loose ground clamp','Too much shielding gas','Worn gloves']],
 fluid:[['The pump rattles as if it were full of gravel, and pressure is jumping.','Blocked suction strainer','Too much grease','Faulty level lamp'],['Pressure drops slowly during the hold.','Leaking seal','Pump running too fast','Dirty gauge glass'],['The motor turns but nothing flows at all.','Broken pump coupling','Slightly dirty filter','Cold room'],['The alarm says the tank is full. It is half empty.','Stuck level float','Worn impeller','Blocked drain']],
 air:[['Pressure drop across the filters is far too high.','Clogged filters','Loose fan belt','Access door left open'],['Air flow has fallen and there is a burnt rubber smell.','Slipping fan belt','Brand-new filters','Full oil level'],['Pressure will not build and something is hissing.','Burst air hose','Tight drive belt','Clean filters'],['The finish is spotty, with water in the air line.','Blocked air dryer drain','Worn fan bearing','Low light in the booth']],
 plastic:[['Melt pressure is climbing while output falls.','Clogged screen pack','Worn cutter blade','Empty label printer'],['The wall is thicker on one side than the other.','Die off-centre','Low hopper level','Dirty control screen'],['Black specks are showing up in the product.','Burnt material in the barrel','Cold cooling water','Slow cutter'],['Line speed goes up and down by itself.','Slipping puller belt','Full hopper','Clean screen pack']],
 power:[['The breaker trips again the moment it is closed.','Short circuit downstream','Dusty nameplate','Low battery in the clock'],['On the thermal camera, one cable lug is far hotter than the other two.','Loose connection','Open window','Wrong meter label'],['Vibration jumped right after the last service.','Shafts out of line','Fresh oil','Low room temperature'],['The bearing is hot and the oil sight glass is empty.','Oil leak','Loose nameplate','Fast clock']],
 measure:[['The master piece reads high, by the same amount every time.','Needs calibration','Loose probe','Dirty floor'],['The same part gives a different reading every time.','Loose probe','Wrong date on the report','Full printer tray'],['Results have drifted since the air conditioning failed.','Room too warm','Loose guard','Worn keyboard'],['It will not start. The screen says the guard is open.','Guard switch not closing','Room too warm','Out of labels']],
 elec:[['Parts are missing at one position on every board.','Blocked pick-up nozzle','Warm room','Slow conveyor'],['The beam no longer cuts all the way through.','Dirty focus lens','Full scrap bin','Loud exhaust fan'],['Dust count jumped just after the shift change.','Door left open','Dirty focus lens','Low nitrogen bottle'],['The chamber will not pump down to vacuum.','Damaged door seal','Clean filters','Worn foot switch']],
 move:[['The belt has stopped but the motor is still turning.','Broken drive chain','Tripped breaker','Blocked sensor'],['Everything stops at the same spot and the sensor light stays on.','Dirty photo-eye','Broken drive chain','Worn motor'],['The motor is hot and tripped. A pallet is wedged under the belt.','Jammed load','Dirty photo-eye','Loose sign'],['The belt keeps wandering off to one side.','End roller out of line','Dirty photo-eye','Low battery in the scanner']]};
const FAM=[[/^(melt|eaf|ladle|caster|diecast|ismachine|glassblow|discharge)$/,'molten'],[/^(furnace|heater|rotkiln|dryer|temper|lehr|glassfurnace|quench|coolbed|preheater|cooler|curing|drykiln|hrsg|fcc|firelab|flare)$/,'heat'],[/^(cnc|saw|mill|cutter|grinder|threader|pipecut|router|planer|sander|edger|trimmer|headrig|edgeband|moulder|shear|polish|beller|chipper|drillrig|harvester|wiredraw)$/,'cut'],
 [/^(press|header|brake|ringroll|bender|roller|rollmill|crusher|shredder|precast|formation)$/,'press'],[/^(weld)$/,'weld'],[/^(robot|assembly|fitup|nailer|dismantle|meterset)$/,'robot'],[/^(extruder|imm|winder|hauloff|cooltank|pelletizer|calender|coilline)$/,'plastic'],
 [/^(blast|booth|coater|coatline|filter|silo|vacuum|compressor|vibscreen|screen)$/,'air'],[/^(xfmr|rectifier|genset|switchyard|steamturbine|gt|wind|solar|ups|datacenter|pole)$/,'power'],[/^(smt|cleanroom|laser|uv|pvd)$/,'elec'],
 [/^(inspect|lab|cmm|tensile|xray|hardlab|gauge|oes|charpy|eddy|scale)$/,'measure'],[/^(test|pumpstation|prover|reactor|column|vessel|tanks|filler|clarifier|separator|vat|plating|washer|mixer|blender|digester|basin|chiller|coolingtower|regulator|loop|wellhead|meterrun|slugcatcher|pig|bullet|lng|flotation|tailings|batch|am)$/,'fluid']];
const famKey=k=>{const f=FAM.find(r=>r[0].test(k));return f?f[1]:'move';},famOf=k=>F[famKey(k)];
/* the hands-on part of a repair depends on the machine: needle, bolts, pressure or sequence */
const JOB={cut:'needle',weld:'needle',molten:'needle',press:'bolts',power:'bolts',move:'bolts',fluid:'press',air:'press',heat:'press',plastic:'press',robot:'seq',elec:'seq',measure:'seq'};
const NAMES=['Rosa','Dev','Malik','Joan','Tomasz','Priya','Hank','Lena','Omar','Bea','Curtis','Mei','Sal','Ingrid','Theo','Wanda'];

// ---------- sound: everything is synthesised ----------
let AC=null,hum=null;
const snd={
 wake(){if(AC||!sv.snd)return;try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}},
 tone(f,t,o){if(!AC||!sv.snd)return;o=o||{};const n=AC.currentTime+(o.at||0),g=AC.createGain(),s=AC.createOscillator();s.type=o.type||'triangle';s.frequency.setValueAtTime(f,n);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,n+t);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(o.v||.12,n+.008);g.gain.exponentialRampToValueAtTime(.0008,n+t);s.connect(g).connect(AC.destination);s.start(n);s.stop(n+t+.03);},
 noise(t,o){if(!AC||!sv.snd)return;o=o||{};const L=Math.floor(AC.sampleRate*t),b=AC.createBuffer(1,L,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2);const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type=o.type||'bandpass';f.frequency.value=o.f||1200;f.Q.value=o.q||1;g.gain.value=o.v||.2;s.connect(f).connect(g).connect(AC.destination);s.start(AC.currentTime+(o.at||0));},
 call(){this.tone(620,.13,{type:'square',v:.045});this.tone(830,.18,{type:'square',v:.045,at:.13});},
 open(){this.tone(300,.07,{v:.08});},click(){this.noise(.05,{f:2600,v:.22});this.tone(180,.05,{v:.08});},
 good(){this.tone(523,.12,{v:.1});this.tone(784,.2,{v:.1,at:.08});},
 fixed(){this.noise(.14,{f:420,v:.3});[392,523,659,784].forEach((f,i)=>this.tone(f,.26,{v:.09,at:.05+i*.055}));},
 bad(){this.tone(170,.28,{type:'sawtooth',v:.09,to:95});},hurt(){this.tone(440,.5,{type:'square',v:.07,to:110});this.noise(.3,{f:300,v:.35});},
 wrench(){[0,.06,.12].forEach(t=>this.noise(.035,{f:1900,v:.25,at:t}));this.tone(240,.08,{v:.07,at:.16});},crew(){this.tone(440,.1,{v:.07});this.tone(587,.14,{v:.07,at:.1});},horn(){this.tone(233,.5,{type:'sawtooth',v:.05});this.tone(277,.5,{type:'sawtooth',v:.05});},
 star(i){this.tone([523,659,880][i],.5,{v:.13});this.tone([1046,1318,1760][i],.6,{v:.05,at:.03});},
 whistle(){this.noise(.9,{f:1500,q:6,v:.25});this.tone(690,.9,{type:'square',v:.035});this.tone(870,.9,{type:'square',v:.03});},
 line(k){if(!AC)return;if(!hum){const g=AC.createGain(),f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=240;g.gain.value=0;[55,82.5,110.6].forEach(q=>{const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=q;o.connect(f);o.start();});f.connect(g).connect(AC.destination);hum={g,f};}hum.g.gain.setTargetAtTime(sv.snd?.022*k:0,AC.currentTime,.4);}};
document.addEventListener('pointerdown',()=>snd.wake());document.addEventListener('keydown',()=>snd.wake());

// ---------- small drawing set for the call types ----------
const I={b:'<path d="M14.5 5.5a4.5 4.5 0 0 0-5.7 5.7L3.5 16.5a2 2 0 0 0 0 2.8l1.2 1.2a2 2 0 0 0 2.8 0l5.3-5.3a4.5 4.5 0 0 0 5.7-5.7l-2.8 2.8-3-1-1-3z"/>',d:'<path d="M4 16a8 8 0 1 1 16 0"/><path d="m12 16 4-6"/><circle cx="12" cy="16" r="1.6"/>',i:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5M8 10.5l2 2 3.2-3.6"/>',s:'<path d="M4 16h16M6 16v-2a6 6 0 0 1 12 0v2M10 8.6V6h4v2.6"/>',
 crew:'<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M15 5.5a3 3 0 0 1 0 5.6M17.5 13.6a5.5 5.5 0 0 1 3.2 5.4"/>',truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M6.5 18.5h.01M17 18.5h.01"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',star:'<path d="m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/>',pause:'<path d="M9 6v12M15 6v12"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>'};
const ic=(k,c)=>`<svg class="sbi ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const TYPE={b:'Breakdown',d:'Drifting',i:'Inspection',s:'Safety'};

// ================= START SCREEN: choose a shift =================
let ptab='career',pq='';
const pk=document.createElement('div');pk.id='sb-pick';pk.hidden=true;document.body.appendChild(pk);
const starRow=n=>`<span class="sb-stars" role="img" aria-label="${n} of 3 stars">${[0,1,2].map(i=>ic('star',i<n?'on':'')).join('')}</span>`;
function drawPick(){const T=[['career','Career'],['any','Any plant'],['up','Upgrades']];let h='';
 if(ptab==='career'){h=`<ol class="sb-list">${SHIFTS.map((s,i)=>{const p=def(s.pid),u=unlocked(i),n=sv.stars[s.id]||0;return `<li><button class="sb-row${u?'':' lk'}" data-sb="run" data-v="${s.id}" ${u?'':'disabled'} style="--pc:${esc(p.color)}"><i>${i+1}</i><span><b>${esc(s.name)}</b><small>${esc(p.short.replace(' ★',''))}${u?'':' · finish shift '+i+' first'}</small></span>${u?starRow(n):ic('lock')}</button></li>`;}).join('')}</ol>`;}
 else if(ptab==='any'){const q=pq.toLowerCase().trim(),L=D.PLANTS.filter(p=>runnable(p)&&(!q||(p.code+' '+p.name+' '+(p.industries||[]).join(' ')).toLowerCase().includes(q)));
  const dc=cfgOf(new URLSearchParams('shift=daily'));h=`<button class="sb-row day" data-sb="daily" style="--pc:#ffcf1f"><i>${new Date().getDate()}</i><span><b>Shift of the day</b><small>${esc(def(dc.pid).name.replace(' ★',''))}${sv.best[dc.id]?' · your best '+num(sv.best[dc.id]):''}</small></span></button>
  <label class="sb-q"><span>Find a plant</span><input id="sb-q" type="search" value="${esc(pq)}" placeholder="brewery, tires, steel" autocomplete="off"></label><p class="sb-note">${L.length} plant${L.length===1?'':'s'}. Pick how busy the shift is.</p>
  <ul class="sb-list any">${L.slice(0,60).map(p=>`<li class="sb-row" style="--pc:${esc(p.color)}"><i>${esc(p.code)}</i><span><b>${esc(p.short.replace(' ★',''))}</b><small>${esc((p.industries||[p.unit])[0])}</small></span><span class="lv">${LEVELS.map((l,i)=>`<button data-sb="free" data-v="${p.id}" data-l="${i+1}">${l.n}${(sv.stars['free-'+p.id+'-'+(i+1)]||0)?' '+'★'.repeat(sv.stars['free-'+p.id+'-'+(i+1)]):''}</button>`).join('')}</span></li>`).join('')}</ul>${L.length>60?'<p class="sb-note">Search to see the rest.</p>':''}${L.length?'':'<p class="sb-note">No plant matches that. Try a product, such as “glass”.</p>'}`;}
 else h=`<p class="sb-note">You have <b>${num(sv.credits)}</b> credits. Finish shifts to earn more.</p>${upHTML()}`;
 pk.innerHTML=`<div class="sb-sheet" role="dialog" aria-modal="true" aria-label="Shift Boss"><header><h2>Shift Boss</h2><span class="tot">${starRow(3)} ${starsTotal()} of ${SHIFTS.length*3}</span><button class="sb-x" data-sb="close" aria-label="Back to the start screen">${ic('close')}</button></header><nav>${T.map(([k,n])=>`<button data-sb="tab" data-v="${k}" class="${ptab===k?'on':''}">${n}</button>`).join('')}</nav><div class="bd">${h}</div></div>`;}
function upHTML(){return `<ul class="sb-list ups">${UPS.map(u=>{const l=up(u.id),mx=u.c.length,c=u.c[l];return `<li class="sb-row" style="--pc:#ffcf1f"><i>${l}/${mx}</i><span><b>${u.n}</b><small>${u.d}</small></span>${l>=mx?'<em>Done</em>':`<button data-sb="buy" data-v="${u.id}" ${sv.credits<c?'disabled':''}>${num(c)}</button>`}</li>`;}).join('')}</ul>`;}
function openPick(tab){ptab=tab||'career';pk.hidden=false;SB.capture=true;drawPick();const f=$('.sb-row:not([disabled])',pk);const nxt=SHIFTS.findIndex((s,i)=>unlocked(i)&&!(sv.stars[s.id]));const t=ptab==='career'?$$('.sb-row',pk)[Math.max(0,nxt)]:f;t&&t.focus&&t.focus();}
function closePick(){pk.hidden=true;SB.capture=SB.on;const b=$('#kp-sb');b&&b.focus();}
pk.addEventListener('input',e=>{if(e.target.id==='sb-q'){pq=e.target.value;drawPick();const n=$('#sb-q');n.focus();n.setSelectionRange(pq.length,pq.length);}});
SB.open=openPick;
{const b=$('#kp-sb');if(b)b.onclick=()=>openPick('career');}

function launch(c){snd.wake();const built=S.view&&$('#loader').classList.contains('done');
 if(built){if(KPC.sel&&KPC.sel.size===1&&KPC.sel.has(c.pid)){pk.hidden=true;begin(c);return;}location.href=location.pathname+urlOf(c);return;}
 if(window.__mpPrebuilt||!$('#loader')||!KPC.startSingle){location.href=location.pathname+urlOf(c);return;}
 pk.hidden=true;KPC.startSingle(c.pid,{mode:'campus',toast:' '});waitWorld(c);}
function waitWorld(c){document.body.classList.add('sb-on');SB.capture=true;const t=setInterval(()=>{const L=$('#loader');if(L&&L.classList.contains('done')&&S.view&&window.__W&&__W.api){clearInterval(t);setTimeout(()=>begin(c),900);}
  else if(!$('#nogl').hidden&&!window.__W){clearInterval(t);document.body.classList.remove('sb-on');SB.capture=false;}},250);}
{const q=new URLSearchParams(location.search);if(q.has('shift')){const c=cfgOf(q);if(c){const st=$('#kp-start');if(st)st.hidden=true;setTimeout(()=>launch(c),0);}else setTimeout(()=>openPick('career'),50);}}

// ================= THE SHIFT =================
let G=null,raf=0,last=0;
const ui=document.createElement('div');ui.id='sb';ui.hidden=true;
ui.innerHTML=`<div id="sb-pins"></div>
<header id="sb-top"><div class="who"><b id="sb-nm"></b><span id="sb-clk">06:00</span></div>
 <div class="tgt"><div class="ln"><b id="sb-made">0</b><span id="sb-goal"></span><em id="sb-line"></em></div><div class="bar"><i id="sb-fill"></i><u id="sb-mark"></u></div></div>
 <div class="st"><div><span>Safety</span><b id="sb-saf">100</b></div><div><span>Quality</span><b id="sb-qual">100</b></div><div><span>Streak</span><b id="sb-str">0</b></div></div>
 <button id="sb-p" data-sb="pause" aria-label="Pause">${ic('pause')}</button></header>
<ul id="sb-calls" aria-label="Open calls"></ul><div id="sb-say" aria-live="polite"></div><section id="sb-work" hidden></section><button id="sb-crew" data-sb="crew">${ic('crew')}<span>Send the crew</span><kbd>C</kbd></button><div id="sb-rush" hidden></div><div id="sb-flash"></div>`;
document.body.appendChild(ui);
const ov=document.createElement('div');ov.id='sb-ov';ov.hidden=true;document.body.appendChild(ov);
const pins=$('#sb-pins'),work=$('#sb-work'),W=()=>window.__W,A=()=>window.__W.api;

function begin(c){const p=def(c.pid),B=board(p).filter(s=>W().st[s.id]);
 if(raf)cancelAnimationFrame(raf);clearBeams();clearPuffs();$('#sb-rush').hidden=true;
 const cap=p.rate*8;
 G={c,p,B,cap,dec:cap<40?1:0,t:0,state:'brief',good:0,bad:0,goal:0,safety:100,right:0,wrong:0,streak:0,best:0,score:0,calls:[],n:0,next:3.5,down:0,fixed:0,fixT:0,crew:0,crewT:0,rush:null,rushAt:LEN*rnd(.38,.55),lineK:1,sel:null,hurt:0,lastSt:[]};
 G.goal=cap*c.goal;G.goal=G.dec?Math.round(G.goal*10)/10:Math.round(G.goal);
 S.autoMaint=false;S.speed=1;S.tab='plant';S.selSt=null;S.selPlant=null;try{S.mclose&&S.mclose();}catch(e){}
 if(S.view.mode()!=='orbit')S.view.setMode('orbit',true);try{__POL.cutSnap(false);}catch(e){}/* the roof lifts off when the shift starts */
 S.lightMode=c.light||'day';try{window.MPPOL&&MPPOL.setWeather(c.wx||'clear');}catch(e){}
 frameCam();document.body.classList.add('sb-on');ui.hidden=false;SB.on=SB.capture=true;work.hidden=true;pins.innerHTML='';$('#sb-calls').innerHTML='';
 $('#sb-nm').textContent=p.short.replace(' ★','');hud(true);cam('home',2.2);
 const best=sv.best[c.id];
 show(`<p class="kk">${c.kind==='career'?'Shift '+(SHIFTS.findIndex(s=>s.id===c.id)+1)+' of '+SHIFTS.length:c.kind==='daily'?'Shift of the day':'Any plant'}</p><h2>${esc(c.name)}</h2><p>${esc(c.brief)}</p>
 <ul class="sb-goals"><li>${ic('star','on')}<span>Make <b>${num(G.goal,G.dec)}</b> ${esc(p.unit)}</span></li><li>${ic('star','on')}<span>Finish with safety at 90 or more</span></li><li>${ic('star','on')}<span>Get 90% of your calls right</span></li></ul>
 ${sv.n?'':'<p class="how">Tap a marker to go to that machine. A stopped machine soon stops the whole line, so deal with breakdowns first. When two things go wrong at once, send the crew to one of them.</p>'}${best?`<p class="how">Your best score here: ${num(best)}</p>`:''}
 <div class="bt"><button class="go" data-sb="go">Start the shift</button><button data-sb="quit">Leave</button></div>`);
 last=performance.now();raf=requestAnimationFrame(loop);}
function show(h,cls){ov.className=cls||'';ov.innerHTML=`<div class="sb-card" role="dialog" aria-modal="true">${h}</div>`;ov.hidden=false;const b=$('.go',ov)||$('button',ov);b&&b.focus({preventScroll:true});}
function hide(){ov.hidden=true;ov.innerHTML='';if(document.activeElement)document.activeElement.blur();}

// ---------- camera ----------
let HOME=null;
function frameCam(){const V=G.B.map(s=>A().stWorld(s.id,0));let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y=0;V.forEach(v=>{x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);z0=Math.min(z0,v.z);z1=Math.max(z1,v.z);y+=v.y/V.length;});
 const T=A().THREE,cx=(x0+x1)/2,cz=(z0+z1)/2,hw=(x1-x0)/2+5,hd=(z1-z0)/2,c=A().camera,tn=Math.tan(c.fov*Math.PI/360);const d=cl(hw/(tn*c.aspect)*.98+hd*.6,26,170);
 HOME=[new T.Vector3(cx+d*.07,y+d*.66,cz+hd*.3+d*.74),new T.Vector3(cx,y+1.5,cz+hd*.1-1)];}
/* the low front wall and its sign would fill the picture when a machine stands right behind them */
function lowFront(on){(W().frontsLow||[]).forEach(f=>{if(f.visible!==on){f.visible=on;W().wakeT=performance.now()+400;}});}
function cam(id,dur){lowFront(id==='home');if(id==='home'){A().flyTo(HOME[0],HOME[1],dur||.9);return;}
 const w=W().st[id],T=A().THREE,d=S.st[id].def,sz=Math.max(d.fw||8,d.fd||7),far=Math.max(6.5,sz*.95,(w.h||3)*1.5),por=innerHeight>innerWidth?1.45:1;
 const p=new T.Vector3(sz*.32,1.9+(w.h||3)*.2,(w.fcz||0)+(d.fd||7)*.5+far*.62*por),t=new T.Vector3(0,Math.min((w.h||3)*.36,4)-(innerHeight<700||por>1?.9:.45),(w.fcz||0)-.6);w.g.localToWorld(p);w.g.localToWorld(t);A().flyTo(p,t,dur||.85);}

// ---------- light beams over the machines that need you ----------
const beams=[];let ringG,beamG;
function beamFor(c){const T=A().THREE;if(!beamG){beamG=new T.CylinderGeometry(.9,1.5,11,20,1,true);beamG.translate(0,5.5,0);const a=beamG.attributes.position,col=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){const k=Math.pow(1-a.getY(i)/11,1.6);col[i*3]=col[i*3+1]=col[i*3+2]=k;}beamG.setAttribute('color',new T.BufferAttribute(col,3));ringG=new T.RingGeometry(2.6,3.1,40);ringG.rotateX(-Math.PI/2);}
 const g=new T.Group(),hex={b:0xff3b2a,d:0xffa51f,i:0x4aa3ff,s:0xffe14a}[c.type],m=k=>new T.MeshBasicMaterial({color:hex,transparent:true,opacity:k,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false,vertexColors:k<.5});
 const b=new T.Mesh(beamG,m(.42)),r=new T.Mesh(ringG,m(.8));r.position.y=.14;g.add(b,r);g.userData.keep=true;g.position.copy(A().stWorld(c.st,0));A().scene.add(g);c.beam={g,b,r};beams.push(c.beam);}
function dropBeam(c){if(!c.beam)return;A().scene.remove(c.beam.g);c.beam.b.material.dispose();c.beam.r.material.dispose();beams.splice(beams.indexOf(c.beam),1);c.beam=null;}
function clearBeams(){if(!window.__W||!W().api)return;beams.slice().forEach(b=>{A().scene.remove(b.g);});beams.length=0;}

// ---------- smoke and sparks at machines that stopped ----------
const puffs=[];let dotT=null;const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function dot(){if(dotT)return dotT;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return dotT=new (A().THREE.CanvasTexture)(c);}
function puff(st,kind){const T=A().THREE,n={smoke:22,spark:16,ok:34}[kind],g=new T.BufferGeometry(),P=new Float32Array(n*3),h=(W().st[st].h||3);g.setAttribute('position',new T.BufferAttribute(P,3));
 const m=new T.PointsMaterial({map:dot(),transparent:true,depthWrite:false,size:kind==='smoke'?3.4:kind==='ok'?.7:.5,color:{smoke:0x59636b,spark:0xffb545,ok:0x5dffa6}[kind],opacity:kind==='smoke'?.34:1,blending:kind==='smoke'?T.NormalBlending:T.AdditiveBlending,fog:false}),o=new T.Points(g,m);o.frustumCulled=false;o.userData.keep=true;o.position.copy(A().stWorld(st,0));o.updateMatrixWorld(true);A().scene.add(o);
 const e={o,P,n,h,kind,st,t:0,a:Array.from({length:n},(_,i)=>({t:kind==='ok'?0:-i*(kind==='smoke'?.16:.09),l:0,v:[0,0,0]}))};puffs.push(e);return e;}
function dropPuff(e){A().scene.remove(e.o);e.o.geometry.dispose();e.o.material.dispose();const i=puffs.indexOf(e);if(i>=0)puffs.splice(i,1);}
function burst(st){if(calm()||!W()||!W().api)return;puff(st,'ok');}
function puffStep(dt){if(!W()||!W().api)return;const want=calm()?[]:G.calls.filter(c=>c.type==='b').map(c=>c.st);for(const st of want)if(!puffs.some(e=>e.st===st&&e.kind!=='ok')){puff(st,'smoke');puff(st,'spark');}
 for(const e of puffs.slice()){e.t+=dt;if(e.kind==='ok'?e.t>1.1:!want.includes(e.st)){dropPuff(e);continue;}
  for(let i=0;i<e.n;i++){const q=e.a[i];q.t+=dt;const life=e.kind==='smoke'?3.4:e.kind==='spark'?.8:1.1;if(q.t>=0&&(!q.l||q.t>life)){q.l=1;if(q.t>life)q.t=e.kind==='spark'?-Math.random()*1.4:0;const a=Math.random()*6.283,s=e.kind==='ok'?rnd(2,6):e.kind==='spark'?rnd(1,3.4):rnd(.1,.5);q.v=[Math.cos(a)*s,e.kind==='ok'?rnd(3,8):e.kind==='spark'?rnd(2,5):rnd(1.1,1.9),Math.sin(a)*s];}
   const k=q.t<0?-50:0,t=Math.max(0,q.t),gr=e.kind==='smoke'?0:4.9;e.P[i*3]=q.v[0]*t;e.P[i*3+1]=k+e.h*.8+q.v[1]*t-gr*t*t;e.P[i*3+2]=q.v[2]*t;}
  if(e.kind==='ok')e.o.material.opacity=cl(1.1-e.t,0,1);e.o.geometry.attributes.position.needsUpdate=true;}}
function clearPuffs(){if(window.__W&&W().api)puffs.slice().forEach(dropPuff);puffs.length=0;}

// ---------- the crew: they take one call off your hands ----------
const crewTime=()=>13-3*up('crew'),crewWait=()=>34-8*up('crew');
function sendCrew(){if(!G||G.state!=='run')return;if(G.crew)return say('Your crew is already on a call.');if(G.crewT>0)return say('The crew is on its way back. '+Math.ceil(G.crewT)+' seconds.');
 const c=G.sel||G.calls.slice().sort((a,b)=>(b.type==='b')-(a.type==='b')||(b.t/(b.ttl||30))-(a.t/(a.ttl||30)))[0];if(!c)return say('Nothing to fix right now.');
 c.crew=crewTime();c.crew0=c.crew;G.crew=c.id;if(G.sel===c)closeCall();if(c.pin)c.pin.classList.add('cr');snd.crew();say('The crew is on its way to '+c.s.n+'.');list();}

// ---------- rush order ----------
function rushStep(dt,stop){const r=G.rush;if(!r){if(G.t>G.rushAt&&!G.rushed&&G.t<LEN-45){G.rushed=1;G.rush={hold:0,need:16,left:36};snd.horn();say('A truck is waiting. Keep the line running to fill it.');drawRush();}return;}
 r.left-=dt;if(!stop)r.hold+=dt;const e=$('#sb-rush');if(r.hold>=r.need){const v=350;G.score+=v;G.good+=G.cap*.02;G.rush=null;G.rushOk=1;e.hidden=true;snd.fixed();say('Truck loaded and gone. '+v+' points.','ok');}
 else if(r.left<=0){G.rush=null;e.hidden=true;say('The truck left without a full load.','bad');}
 else{$('i u',e).style.width=r.hold/r.need*100+'%';$('small',e).textContent='Leaves in '+Math.ceil(r.left)+' s';}}
function drawRush(){const e=$('#sb-rush');e.hidden=false;e.innerHTML=ic('truck')+'<span><b>Rush order</b><small></small></span><i><u></u></i>';}

// ---------- calls ----------
const lim=t=>t[4]!=null&&t[5]!=null;
const okD=s=>s.t.some(lim),PP=Object.keys(D.PPE);
const okS=s=>s.ppe&&s.ppe.length>=2&&PP.filter(k=>!s.ppe.includes(k)).length>=3&&s.hz&&s.hz.length;
const TTL={b:0,d:42,i:36,s:30};
function spawn(force){const free=G.B.filter(s=>!G.calls.some(c=>c.st===s.id)&&!G.lastSt.includes(s.id));if(!free.length)return;
 const mix=G.c.mix.slice();mix[0]*=1-.17*up('pm');let type=force;if(!type){let r=Math.random()*mix.reduce((a,b)=>a+b,0);type='bdis'[mix.findIndex(m=>(r-=m)<0)]||'b';}
 let L=type==='d'||type==='i'?free.filter(okD):type==='s'?free.filter(okS):free;if(!L.length){type='b';L=free;}
 const s=pick(L),c={id:++G.n,type,st:s.id,s,t:0,ttl:TTL[type],step:0,miss:0};G.lastSt.push(s.id);if(G.lastSt.length>2)G.lastSt.shift();
 if(type==='b')setFault(c);
 if(type==='d'){c.tag=s.t.find(lim);c.v=(Math.random()<.5?-1:1)*rnd(1.15,1.4);c.vel=0;c.hold=0;c.ctl=0;c.ph=Math.random()*9;c.need=2.2;}
 if(type==='i'){c.tag=pick(s.t.filter(lim));const [,,,sp,lo,hi,,,,dec]=c.tag,hs=(hi-lo)/2,mid=(hi+lo)/2,nb=pick([1,2,2,3]),bad=shuf([0,1,2,3,4]).slice(0,nb);
  c.parts=[0,1,2,3,4].map(i=>{const b=bad.includes(i),sg=Math.random()<.5?-1:1;let v=b?mid+sg*hs*rnd(1.06,1.45):mid+sg*hs*rnd(.05,.88);const q=Math.pow(10,dec||0),step=1/q;v=Math.round(v*q)/q;if(b&&v<=hi&&v>=lo)v=sg>0?hi+step:lo-step;if(!b){if(v>hi)v=hi;if(v<lo)v=lo;}return {v,b,dec};});c.res=[];}
 if(type==='s'){const m=pick(s.ppe);c.miss_=m;c.who=pick(NAMES);c.opts=shuf([m].concat(shuf(PP.filter(k=>!s.ppe.includes(k))).slice(0,3)));}
 G.calls.push(c);beamFor(c);pin(c);list();snd.call();if(G.calls.length===1&&!sv.n&&G.n<=1)say('First call. Tap the marker.');}
function setFault(c){c.job=JOB[famKey(c.s.k)];c.hits=0;c.zx=null;c.tight=null;c.seq=null;const f=pick(famOf(c.s.k));c.type='b';c.f=f;c.opts=shuf(f.slice(1));if(up('sen')){const w=c.opts.find(o=>o!==f[1]);c.x=[w];}else c.x=[];c.buf=6+4*up('buf');c.ttl=0;S.st[c.st].fault={desc:f[0],t:S.t,sb:true};
 const en=(D.ENERGY&&D.ENERGY[c.s.k]||['Electrical supply'])[0];const steps=['Shut it down','Isolate the power','Lock and tag it','Release stored energy','Try to start it'];c.en=en;c.loto=shuf(steps.map((n,i)=>({n,i})));c.lk=up('loto');}
function done(c,ok,pts,msg){G.calls.splice(G.calls.indexOf(c),1);dropBeam(c);if(ok)burst(c.st);if(c.crew){G.crew=0;G.crewT=crewWait();}const st=S.st[c.st];st.fault=null;st.loto=null;st.state='RUN';if(c.pin)c.pin.remove();if(G.sel===c){G.sel=null;work.hidden=true;cam('home');}
 if(ok){G.streak++;G.best=Math.max(G.best,G.streak);const m=1+Math.min(1.5,(G.streak-1)*.1),v=Math.round(pts*m);G.score+=v;G.fixed++;G.fixT+=c.t;pop(c,'+'+v);say(msg+(G.streak>=3?' Streak of '+G.streak+'.':''),'ok');}
 list();}
function err(msg){G.wrong++;G.streak=0;snd.bad();say(msg,'bad');work.classList.remove('no');void work.offsetWidth;work.classList.add('no');}
function hurt(c,msg,dmg){G.safety=Math.max(0,G.safety-dmg);G.hurt++;G.down=Math.max(G.down,9);G.streak=0;snd.hurt();flash('#ef4136');try{window.MPPOL&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&MPPOL.shake(.5);}catch(e){}say(msg,'bad');}
let sayT=0;function say(m,k){const e=$('#sb-say');e.textContent=m;e.className='on '+(k||'');clearTimeout(sayT);sayT=setTimeout(()=>e.className='',3200);}
function flash(c){const f=$('#sb-flash');f.style.background=c;f.classList.remove('on');void f.offsetWidth;f.classList.add('on');}
function pop(c,t){const e=document.createElement('b');e.className='sb-pop';e.textContent=t;const p=proj(c.st,3);e.style.left=p.x+'px';e.style.top=p.y+'px';pins.appendChild(e);setTimeout(()=>e.remove(),1300);}

// ---------- markers and list ----------
let V3=null;function proj(id,y){const v=A().stWorld(id,y==null?(W().st[id].h||3)+1.4:y);v.project(A().camera);return {x:(v.x+1)/2*innerWidth,y:(1-v.y)/2*innerHeight,b:v.z>1};}
function pin(c){const b=document.createElement('button');b.className='sb-pin '+c.type;b.dataset.sb='go2';b.dataset.v=c.id;b.innerHTML=`<svg class="rg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="21"/><circle class="p" cx="24" cy="24" r="21" pathLength="100"/></svg>${ic(c.type)}`;b.setAttribute('aria-label',TYPE[c.type]+' at '+c.s.n);c.pin=b;pins.appendChild(b);}
function list(){const L=$('#sb-calls');L.innerHTML=G.calls.map((c,i)=>`<li><button data-sb="go2" data-v="${c.id}" class="${c.type}${G.sel===c?' on':''}"><kbd>${i+1}</kbd>${ic(c.type)}<span><b>${c.crew?'Crew at work':TYPE[c.type]}</b><small>${esc(c.s.n)}</small></span><i><u></u></i></button></li>`).join('');$$('i u',L).forEach((u,i)=>G.calls[i].bar=u);}
function openCall(c){if(!c||G.state!=='run')return;if(c.crew)return say('Your crew has this one.');G.sel=c;work.hidden=false;work.className=c.type;snd.open();cam(c.st);draw();list();}
function closeCall(){if(G.sel)G.sel.hp=0;if(G.sel&&G.sel.type==='d')G.sel.ctl=0;G.sel=null;work.hidden=true;cam('home');list();}

// ---------- the work panel ----------
const optRow=(o,a)=>`<div class="ops">${o.map((x,i)=>`<button data-sb="${a}" data-v="${i}" ${x.d?'disabled':''} class="${x.c||''}"><kbd>${i+1}</kbd>${esc(x.n)}</button>`).join('')}</div>`;
function draw(){const c=G.sel;if(!c)return;const head=`<header>${ic(c.type)}<div><b>${TYPE[c.type]}</b><span>${esc(c.s.id)} · ${esc(c.s.n)}</span></div><button class="sb-x sb-cw" data-sb="crew" aria-label="Send the crew to this one" title="Send the crew to this one">${ic('crew')}</button><button class="sb-x" data-sb="back" aria-label="Leave this for now">${ic('close')}</button></header>`;let h='';
 if(c.type==='b'){
  if(c.step===0)h=`<p class="q">${esc(c.f[0])}</p><p class="s">What is wrong?</p>${optRow(c.opts.map(o=>({n:o,d:c.x.includes(o),c:c.x.includes(o)?'x':''})),'diag')}`;
  else if(c.step===1)h=`<p class="q">${esc(c.f[1])}. Before you reach in:</p><div class="ops two"><button data-sb="lock" class="pri"><kbd>1</kbd>Lock it out<small>Five quick steps. Safe.</small></button><button data-sb="skip"><kbd>2</kbd>Skip the lockout<small>Faster. Costs safety, and someone may get hurt.</small></button></div>`;
  else if(c.step===2)h=`<p class="q">Lock it out in the right order.</p><p class="s">Power here: ${esc(c.en)}</p>${optRow(c.loto.map(x=>({n:x.n,d:x.i<c.lk,c:x.i<c.lk?'ok':''})),'loto')}`;
  else{const q=`<p class="q">Finish the repair: ${esc(c.f[1].toLowerCase())}.</p>`,dots=(n,t)=>`<div class="dots">${Array.from({length:n},(_,i)=>`<b class="${i<(c.hits||0)?'on':''}"></b>`).join('')}<span>${t}</span></div>`;
   if(c.job==='bolts'){if(!c.tight){c.nb=up('tool')>=2?4:6;c.tight=Array(c.nb).fill(0);c.lastB=null;}const n=c.nb;h=q+`<p class="s">Tighten the bolts crosswise. After each one, go to the bolt straight across from it.</p><div class="bolts" style="--n:${n}">${c.tight.map((t,i)=>{const a=(i/n)*2*Math.PI-Math.PI/2;return `<button data-n data-sb="bolt" data-v="${i}" class="${t?'on':''}" ${t?'disabled':''} style="left:${50+38*Math.cos(a)}%;top:${50+38*Math.sin(a)}%" aria-label="Bolt ${i+1}${t?', tight':''}">${i+1}</button>`;}).join('')}<b>${c.tight.filter(Boolean).length} of ${n}</b></div>`;}
   else if(c.job==='seq'){const n=up('tool')>=2?3:4;if(!c.seq){c.seq=[];while(c.seq.length<n){const k=Math.floor(Math.random()*4);if(k!==c.seq[c.seq.length-1])c.seq.push(k);}c.si=0;c.show=-.6;}h=q+`<p class="s" id="sb-sq">Watch the start-up sequence, then repeat it.</p><div class="sq">${['▲','●','■','◆'].map((x,i)=>`<button data-n data-sb="sq" data-v="${i}" class="k${i}" aria-label="Light ${i+1}"><span>${x}</span><kbd>${i+1}</kbd></button>`).join('')}</div>${`<div class="dots">${c.seq.map((_,i)=>`<b class="${i<c.si?'on':''}"></b>`).join('')}</div>`}`;}
   else if(c.job==='press')h=q+`<p class="s">Hold to build pressure. Let go in the green, twice.</p><button class="tm pr" data-hp aria-label="Hold to build pressure"><em id="sb-pf"></em><i id="sb-zone"></i><span>Hold</span></button>`+dots(2,'Hold Space or press and hold');
   else h=q+`<p class="s">Stop the needle in the green, twice.</p><button class="tm" data-sb="hit" aria-label="Stop the needle"><i id="sb-zone"></i><u id="sb-ndl"></u></button>`+dots(2,'Space or tap');}}
 if(c.type==='d'){const t=c.tag;h=`<p class="q">${esc(t[1])} is out of control.</p><p class="s">Bring it into the green and hold it there.</p><div class="dr"><button data-hold="-1" aria-label="Lower">▼<small>Lower</small></button><div class="gz"><b id="sb-dv"></b><div class="gsc"><i class="lo">${num(t[4],t[9])}</i><i class="hi">${num(t[5],t[9])}</i><em></em><u id="sb-dn"></u></div><div class="hd"><i id="sb-dh"></i></div></div><button data-hold="1" aria-label="Raise">▲<small>Raise</small></button></div>`;}
 if(c.type==='i'){const t=c.tag,i=c.res.length,p=c.parts[i];h=`<p class="q">${esc(t[1])}: accept ${num(t[4],t[9])} to ${num(t[5],t[9])} ${esc(t[2])}</p><div class="pt"><div class="rd"><small>Check ${i+1} of 5</small><b>${num(p.v,p.dec)}</b><span>${esc(t[2])}</span></div><div class="dots">${c.parts.map((x,j)=>`<b class="${j<i?(c.res[j]?'on':'no'):j===i?'cur':''}"></b>`).join('')}</div></div><div class="ops two"><button data-sb="rej" class="rj"><kbd>←</kbd>Reject</button><button data-sb="acc" class="ac"><kbd>→</kbd>Accept</button></div>`;}
 if(c.type==='s'){const w=c.s.ppe.filter(k=>k!==c.miss_).map(k=>D.PPE[k][0].toLowerCase());h=`<p class="q">${esc(c.who)} is about to start work here wearing ${esc(w.slice(0,-1).join(', ')+(w.length>1?' and ':'')+w[w.length-1])}.</p><p class="s">Hazards: ${esc(c.s.hz.slice(0,3).join('; '))}</p><p class="s"><b>What is missing?</b></p>${optRow(c.opts.map(k=>({n:D.PPE[k][0],d:(c.x||[]).includes(k),c:(c.x||[]).includes(k)?'x':''})),'ppe')}`;}
 work.innerHTML=head+`<div class="bd">${h}</div>`;
 if(c.type==='b'&&c.step===3&&(c.job==='needle'||c.job==='press')){const pr=c.job==='press';c.zw=(pr?[.15,.19,.23,.28]:[.2,.25,.3,.36])[up('tool')];c.zx=c.zx==null?rnd(pr?.42:.12,(pr?.95:.86)-c.zw):c.zx;const z=$('#sb-zone');z.style.left=c.zx*100+'%';z.style.width=c.zw*100+'%';}}
const ACT={
 diag(v){const c=G.sel,o=c.opts[v];if(c.wait||c.x.includes(o))return;if(o===c.f[1]){G.right++;snd.good();c.step=1;draw();}else{c.x.push(o);c.miss++;err('No, it is not that. Look again.');draw();}},
 lock(){const c=G.sel;c.step=2;S.st[c.st].loto={by:'You',t:S.t};if(c.lk>=5)c.step=3;draw();snd.click();},
 skip(){const c=G.sel;G.safety=Math.max(0,G.safety-6);if(Math.random()<.35){hurt(c,'It started up while the guard was off. Someone is hurt.',24);G.wrong++;c.step=1;draw();if(G.safety<=0)return;return;}c.step=3;c.skip=1;say('You got away with it. This time.','bad');draw();},
 loto(v){const c=G.sel,x=c.loto[v];if(!x||x.i<c.lk)return;if(x.i===c.lk){c.lk++;snd.click();if(c.lk>=5){G.right++;c.step=3;snd.good();}draw();}else err('Not yet. '+['Shut it down first.','Isolate the power first.','Lock and tag it first.','Release stored energy first.',''][c.lk]);},
 fin(){const c=G.sel;snd.fixed();flash('#2fbf71');done(c,true,Math.max(60,Math.round(260+Math.max(0,20-c.t)*12-(c.miss*40))),'Running again.');},
 bolt(v){const c=G.sel;if(c.tight[v])return;const n=c.nb,op=c.lastB==null?null:(c.lastB+n/2)%n;if(op!=null&&!c.tight[op]&&v!==op){c.miss++;c.cool=.3;snd.bad();const b=$$('[data-n]',work)[v];b.classList.add('no');say('Go straight across: bolt '+(op+1)+'.','bad');setTimeout(()=>b.classList.remove('no'),350);return;}
  c.tight[v]=1;c.lastB=v;snd.wrench();if(c.tight.every(Boolean))ACT.fin();else{draw();const o=(v+n/2)%n;if(document.body.classList.contains('sb-pad')){const b=$$('[data-n]',work)[c.tight[o]?c.tight.indexOf(0):o];b&&b.focus();}}},
 sq(v){const c=G.sel;if(c.show!=null)return;snd.tone([392,494,587,740][v],.18,{v:.1});const b=$$('[data-n]',work)[v];b.classList.add('lit');setTimeout(()=>b.classList.remove('lit'),160);
  if(c.seq[c.si]===v){c.si++;$$('.dots b',work).forEach((d,i)=>d.classList.toggle('on',i<c.si));if(c.si>=c.seq.length)ACT.fin();}else{c.si=0;c.miss++;c.show=-.7;snd.bad();$('#sb-sq').textContent='Not quite. Watch it again.';$$('.dots b',work).forEach(d=>d.classList.remove('on'));}},
 hold(on){const c=G.sel;if(!c||c.job!=='press'||c.step!==3)return;if(on){if(c.cool>0||c.hp)return;c.hp=1;c.pv=0;snd.noise(.5,{f:900,v:.12});return;}if(!c.hp)return;c.hp=0;const p=c.pv,ok=p>=c.zx&&p<=c.zx+c.zw;c.pv=0;if(ok){c.hits=(c.hits||0)+1;c.zx=null;snd.good();if(c.hits>=2)ACT.fin();else draw();}else{c.cool=.45;snd.bad();const t=$('.tm',work);if(t){t.classList.add('no');setTimeout(()=>t.classList.remove('no'),350);}say(p<c.zx?'Not enough pressure. Hold a little longer.':'Too much. Let go sooner.','bad');}},
 hit(){const c=G.sel;if(c.job!=='needle'||c.cool>0)return;const n=c.np;if(n>=c.zx&&n<=c.zx+c.zw){c.hits=(c.hits||0)+1;c.zx=null;snd.click();snd.good();if(c.hits>=2)ACT.fin();else draw();}else{c.cool=.55;snd.bad();const t=$('.tm',work);t&&t.classList.add('no');setTimeout(()=>t&&t.classList.remove('no'),350);}},
 insp(acc){const c=G.sel,p=c.parts[c.res.length],ok=acc!==p.b;c.res.push(ok);if(ok){G.right++;snd.good();}else{G.wrong++;snd.bad();if(acc){G.good=Math.max(0,G.good-G.cap*.006);say('That one was out of limits. The customer sent it back.','bad');}else say('That one was fine. It went in the scrap bin.','bad');}
  if(c.res.length>=5){const n=c.res.filter(Boolean).length;G.good+=G.cap*.008*(n/5);if(n===5)snd.fixed();if(n<4)G.streak=0;const all=n>=4;done(c,all,n*50+(n===5?60:0),n===5?'Five out of five.':n+' of 5 right.');if(!all)say(n+' of 5 right. Check the limits.','bad');}else draw();},
 ppe(v){const c=G.sel,k=c.opts[v];c.x=c.x||[];if(c.x.includes(k))return;if(k===c.miss_){G.right++;G.safety=Math.min(100,G.safety+2);snd.fixed();done(c,true,170+Math.max(0,14-c.t)*8,D.PPE[k][0]+' on. Thank you.');}else{c.x.push(k);err('Not needed here. Read the hazards.');draw();}}};
function finishDrift(c){G.right++;snd.fixed();flash('#2fbf71');done(c,true,Math.round(200+Math.max(0,20-c.t)*8),'Holding steady.');}

// ---------- the loop ----------
function loop(now){raf=requestAnimationFrame(loop);const dt=Math.min(.1,(now-last)/1000);last=now;if(!G)return;if(G.state==='run')step(dt);puffStep(G.state==='run'?dt:0);place(now/1000);}
function step(dt){G.t+=dt;const k=G.t/LEN;
 // the plant stays under our control: no random faults from the background simulation
 for(const d of G.p.stations){const s=S.st[d.id];if(s.fault&&!s.fault.sb)s.fault=null;}
 if(G.down>0)G.down-=dt;let stop=G.down>0,scrap=0;
 if(!G.crew&&G.crewT>0)G.crewT-=dt;
 for(const c of G.calls.slice()){if(c.crew){c.crew-=dt;if(c.type==='b'){c.buf-=dt;if(c.buf<=0)stop=true;}if(c.crew<=0){G.fixT-=c.t;const st=G.streak;done(c,true,90,'The crew sorted out '+c.s.n+'.');G.streak=st;snd.good();}continue;}
  c.t+=dt;if(c.type==='b'){c.buf-=dt;if(c.buf<=0)stop=true;}
  else if(c.type==='d'){if(Math.abs(c.v)>1)scrap+=.4;}
  if(c.ttl&&c.t>c.ttl&&!(c===G.sel&&c.t<c.ttl+6)){
   if(c.type==='d'){G.wrong++;G.streak=0;dropBeam(c);setFault(c);c.t=0;c.step=0;beamFor(c);c.pin.remove();pin(c);list();if(G.sel===c)openCall(c);say(c.s.n+' ran out of limits and tripped.','bad');snd.bad();}
   else if(c.type==='i'){G.wrong+=2;G.streak=0;G.good=Math.max(0,G.good-G.cap*.012);done(c,false);say('That batch shipped without a check. The customer is not happy.','bad');snd.bad();}
   else{G.wrong++;done(c,false);hurt(c,c.who+' got hurt at '+c.s.n+'.',18);}}}
 rushStep(dt,stop);G.stop=stop;G.lineK+=((stop?0:1)-G.lineK)*Math.min(1,dt*3);snd.line(G.lineK);
 const made=G.cap/LEN*dt*(1+.05*up('spd'))*(stop?0:1);scrap=Math.min(.8,scrap);G.good+=made*(1-scrap);G.bad+=made*scrap;
 const c=G.sel;
 if(c&&c.type==='d'){c.ph+=dt;const push=Math.sin(c.ph*1.3)*.55+Math.sin(c.ph*2.9+1)*.35+(c.v>0?.12:-.12);c.vel+=(c.ctl*3.4+push)*dt;c.vel*=Math.exp(-dt*1.9);c.v=cl(c.v+c.vel*dt,-1.7,1.7);if(Math.abs(c.v)>=1.7)c.vel=0;c.hold=Math.abs(c.v)<.42?c.hold+dt:Math.max(0,c.hold-dt*1.5);const t=c.tag,mid=(t[4]+t[5])/2,hs=(t[5]-t[4])/2;
  $('#sb-dv').textContent=num(mid+c.v*hs,t[9])+' '+t[2];$('#sb-dn').style.left=(50+c.v/1.7*50)+'%';$('#sb-dh').style.width=Math.min(100,c.hold/c.need*100)+'%';$('#sb-dv').className=Math.abs(c.v)>1?'bad':Math.abs(c.v)<.42?'ok':'';if(c.hold>=c.need)finishDrift(c);}
 if(c&&c.type==='b'&&c.step===3&&G.sel===c&&c.job!=='needle'){if(c.cool>0)c.cool-=dt;
  if(c.job==='press'){if(c.hp){c.pv=Math.min(1,c.pv+dt*(.3+c.pv*.62));if(c.pv>=1)ACT.hold(false);}const f=$('#sb-pf');if(f)f.style.width=(c.pv||0)*100+'%';}
  if(c.job==='seq'&&c.show!=null){const o=Math.floor(c.show/.52);c.show+=dt;const i=Math.floor(c.show/.52),on=c.show>=0&&c.show%.52<.36;if(c.show>=0&&i!==o&&i<c.seq.length)snd.tone([392,494,587,740][c.seq[i]],.26,{v:.09});$$('[data-n]',work).forEach((b,j)=>b.classList.toggle('lit',on&&i<c.seq.length&&c.seq[i]===j));if(i>=c.seq.length){c.show=null;const q=$('#sb-sq');if(q)q.textContent='Your turn.';}}}
 if(c&&c.type==='b'&&c.step===3&&c.job==='needle'&&G.sel===c){if(c.cool>0)c.cool-=dt;else c.nt=(c.nt||0)+dt*(.8+.25*(c.hits||0));const s=c.nt%2;c.np=s<1?s:2-s;const n=$('#sb-ndl');if(n)n.style.left=c.np*100+'%';}
 G.next-=dt;const mx=G.c.max;if(G.calls.length===0)G.next-=dt*1.2;if(G.next<=0&&G.t<LEN-9){if(G.calls.length<mx)spawn(G.n===0&&G.c.id==='s1'?'b':G.n===1&&G.c.id==='s1'?'i':null);G.next=(G.c.gap[0]+(G.c.gap[1]-G.c.gap[0])*k)*rnd(.8,1.2);}
 G.ht=(G.ht||0)-dt;if(G.ht<=0){G.ht=.12;hud();}
 if(G.safety<=0)end('stop');else if(G.t>=LEN)end();}
function hud(all){const q=G.right+G.wrong?Math.round(100*G.right/(G.right+G.wrong)):100;G.qual=q;const m=6*60+Math.floor(G.t/LEN*480);$('#sb-clk').textContent=String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.floor(m%60/5)*5).padStart(2,'0');
 $('#sb-made').textContent=num(Math.floor(G.good*(G.dec?10:1))/(G.dec?10:1),G.dec);$('#sb-goal').textContent=' of '+num(G.goal,G.dec)+' '+G.p.unit;const mx=Math.max(G.goal*1.25,G.good);$('#sb-fill').style.width=G.good/mx*100+'%';$('#sb-mark').style.left=G.goal/mx*100+'%';$('#sb-fill').classList.toggle('ok',G.good>=G.goal);
 const l=$('#sb-line');const sc=G.calls.some(c=>c.type==='d'&&Math.abs(c.v)>1);l.textContent=G.stop?'Line stopped':sc?'Making scrap':'Line running';l.className=G.stop?'bad':sc?'warn':'ok';
 const s=$('#sb-saf');s.textContent=G.safety;s.className=G.safety<90?'bad':'';const e=$('#sb-qual');e.textContent=q;e.className=q<90?'bad':'';$('#sb-str').textContent=G.streak;const cb=$('#sb-crew'),ct=G.crew?'Crew at work':G.crewT>0?'Crew back in '+Math.ceil(G.crewT)+' s':'Send the crew';if(cb._t!==ct){cb._t=ct;$('span',cb).textContent=ct;cb.classList.toggle('rdy',!G.crew&&G.crewT<=0);}
 for(const c of G.calls)if(c.bar){const f=c.crew?cl(1-c.crew/c.crew0,0,1):c.type==='b'?cl(c.buf/(6+4*up('buf')),0,1):cl(1-c.t/c.ttl,0,1);c.bar.style.width=f*100+'%';if(c.pin)c.pin.querySelector('.p').style.strokeDashoffset=100-f*100;}}
function place(t){if(!W()||!W().api)return;const tp=innerWidth>820?$('#sb-top').offsetHeight+34:$('#sb-calls').getBoundingClientRect().bottom+38;for(const c of G.calls){if(!c.pin)continue;const p=proj(c.st);const lst=innerWidth>820&&p.x<296&&p.y<100+G.calls.length*62;const hid=G.sel===c||p.b||lst;c.pin.hidden=hid;if(!hid)c.pin.style.transform=`translate(${cl(p.x,34,innerWidth-34).toFixed(1)}px,${cl(p.y,tp,innerHeight-40).toFixed(1)}px)`;
  if(c.beam){const k=.6+.4*Math.sin(t*4+c.id);c.beam.b.material.opacity=(G.sel===c?.1:.34)*k+.06;const r=1+((t*.9+c.id*.3)%1)*.35;c.beam.r.scale.set(r,1,r);c.beam.r.material.opacity=.9*(1.35-r)/.35;}}}

// ---------- pause, end ----------
function pause(){if(!G||G.state!=='run')return;G.state='pause';S.speed=0;snd.line(0);show(`<h2>Paused</h2><p>${esc(G.c.name)}, ${$('#sb-clk').textContent}</p><div class="bt col"><button class="go" data-sb="go">Back to work</button><button data-sb="again">Start this shift again</button><button data-sb="snd">Sound: ${sv.snd?'on':'off'}</button><button data-sb="qual">Graphics: ${S.quality}</button><button data-sb="quit">Leave the shift</button></div>
 <dl class="keys"><dt>1 to 6</dt><dd>Go to a call, or pick an answer</dd><dt>Space</dt><dd>Stop the needle, or hold to build pressure</dd><dt>C</dt><dd>Send the crew</dd><dt>↑ ↓</dt><dd>Adjust a reading</dd><dt>← →</dt><dd>Reject, accept</dd><dt>Esc</dt><dd>Step back, pause</dd></dl>`);}
function end(why){G.state='end';snd.line(0);if(G.sel){G.sel=null;work.hidden=true;}G.calls.slice().forEach(c=>{dropBeam(c);const s=S.st[c.st];s.fault=s.loto=null;c.pin&&c.pin.remove();});G.calls=[];clearPuffs();$('#sb-rush').hidden=true;list();hud();cam('home',1.6);snd.whistle();
 const st=[G.good>=G.goal,G.safety>=90,G.qual>=90],hit=why?false:st[0],n=why?0:hit?st.filter(Boolean).length:0,c=G.c,old=sv.stars[c.id]||0,score=G.score+Math.round(Math.max(0,G.good/G.goal)*500);
 const pay=Math.round(score/20)+n*60+(n>old?(n-old)*80:0);sv.credits+=pay;sv.n++;if(n>old)sv.stars[c.id]=n;const rec=score>(sv.best[c.id]||0);if(rec)sv.best[c.id]=score;save();
 const i=SHIFTS.findIndex(s=>s.id===c.id),nx=c.kind==='career'&&i>=0&&SHIFTS[i+1]&&unlocked(i+1)?SHIFTS[i+1]:null;
 const row=(ok,t,v)=>`<li class="${ok?'y':'n'}">${ic('star',ok?'on':'')}<span>${t}</span><b>${v}</b></li>`;
 setTimeout(()=>{show(`<p class="kk">${esc(c.name)}</p><h2>${why?'Shift stopped':n===3?'Perfect shift':n?'Shift done':'Target missed'}</h2><p>${why?'Too many people got hurt. The safety manager shut you down.':!hit?`You were ${num(Math.max(0,G.goal-G.good),G.dec)} ${esc(G.p.unit)} short. Stopped machines cost the most, so go to breakdowns first.`:n===3?'Nothing late, nobody hurt, nothing sent back.':'You hit the target. '+(!st[1]?'Lock out every repair to keep your safety star.':'Slow down on the calls to earn the quality star.')}</p>
  <ul class="sb-goals end">${row(hit&&st[0],'Made',num(Math.floor(G.good*(G.dec?10:1))/(G.dec?10:1),G.dec)+' of '+num(G.goal,G.dec))}${row(hit&&st[1],'Safety',G.safety)}${row(hit&&st[2],'Quality',G.qual+'%')}</ul>
  <dl class="nums"><div><dt>Score</dt><dd>${num(score)}${rec?' <small>best yet</small>':''}</dd></div><div><dt>Calls handled</dt><dd>${G.fixed}</dd></div><div><dt>Average time</dt><dd>${G.fixed?(G.fixT/G.fixed).toFixed(0)+' s':'—'}</dd></div><div><dt>Longest streak</dt><dd>${G.best}</dd></div><div><dt>Credits earned</dt><dd>${num(pay)}</dd></div></dl>
  <div class="bt">${nx?`<button class="go" data-sb="run" data-v="${nx.id}">Next: ${esc(nx.name)}</button>`:''}<button class="${nx?'':'go'}" data-sb="again">Run it again</button><button data-sb="shop">Upgrades</button><button data-sb="quit">Leave</button></div>`,'end');
  [0,1,2].forEach(j=>{if(hit&&st[j])setTimeout(()=>snd.star(j),350+j*330);});},900);}
function leave(){save();const lib=/[?&]library\b/.test(location.search);location.href=location.pathname+(lib?'?library':'');}

// ---------- input ----------
function act(a,v,el){
 if(a==='close')closePick();else if(a==='tab'){ptab=v;drawPick();$('nav .on',pk).focus();}
 else if(a==='run')launch(Object.assign({kind:'career'},SHIFTS.find(s=>s.id===v)));else if(a==='daily')launch(cfgOf(new URLSearchParams('shift=daily')));else if(a==='free')launch(cfgOf(new URLSearchParams('shift=free&plant='+v+'&level='+el.dataset.l)));
 else if(a==='buy'){const u=UPS.find(x=>x.id===v),c=u.c[up(v)];if(sv.credits>=c){sv.credits-=c;sv.up[v]=up(v)+1;save();snd.fixed();if(!pk.hidden)drawPick();else shop();}}
 else if(a==='go'){hide();G.state='run';S.speed=1;last=performance.now();if(!G.t){S.selPlant=null;S.selSt=null;snd.whistle();S.view.setCutaway(true);(W().fl||[]).forEach(f=>f.visible=true);}}
 else if(a==='again'){hide();G.calls.forEach(c=>{const s=S.st[c.st];s.fault=s.loto=null;});begin(G.c);}
 else if(a==='quit')leave();else if(a==='pause')pause();else if(a==='shop')shop();
 else if(a==='snd'){sv.snd=!sv.snd;save();snd.wake();el.textContent='Sound: '+(sv.snd?'on':'off');}
 else if(a==='qual'){const Q=['potato','low','high','ultra'],n=Q[(Q.indexOf(S.quality)+1)%Q.length];S.view.setQuality(n);try{localStorage.setItem('kp.quality',n);localStorage.setItem('kp.keepq','1');}catch(e){}el.textContent='Graphics: '+n;}
 else if(a==='go2'){const c=G.calls.find(x=>x.id===+v);if(G.sel===c)return;openCall(c);}
 else if(a==='back')closeCall();else if(a==='crew')sendCrew();
 else if(G&&G.state==='run'&&G.sel){if(a==='rej')ACT.insp(false);else if(a==='acc')ACT.insp(true);else if(ACT[a])ACT[a](+v);}}
let shopBack='';function shop(){if(!ov.classList.contains('shop'))shopBack=ov.innerHTML;show(`<h2>Upgrades</h2><p>You have <b>${num(sv.credits)}</b> credits.</p>${upHTML()}<div class="bt"><button class="go" data-sb="unshop">Back</button></div>`,'shop');}
const onTap=e=>{const b=e.target.closest('[data-sb]');if(!b||b.disabled)return;e.preventDefault();e.stopPropagation();if(b.dataset.sb==='unshop'){ov.innerHTML=shopBack;ov.className='end';$('.go',ov).focus();return;}act(b.dataset.sb,b.dataset.v,b);};
[pk,ui,ov].forEach(r=>r.addEventListener('click',onTap));
/* the needle answers on press, not on release */
ui.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-hold]');if(h&&G.sel){e.preventDefault();G.sel.ctl=+h.dataset.hold;h.classList.add('dn');try{h.setPointerCapture(e.pointerId);}catch(x){}}const hp=e.target.closest('[data-hp]');if(hp&&G.sel){e.preventDefault();try{hp.setPointerCapture(e.pointerId);}catch(x){}ACT.hold(true);return;}const t=e.target.closest('.tm');if(t&&G.sel){e.preventDefault();ACT.hit();t.dataset.p='1';}});
const rel=()=>{if(G&&G.sel&&G.sel.hp)ACT.hold(false);if(G&&G.sel&&G.sel.type==='d')G.sel.ctl=0;$$('[data-hold].dn').forEach(b=>b.classList.remove('dn'));};addEventListener('pointerup',rel);addEventListener('pointercancel',rel);
ui.addEventListener('click',e=>{const t=e.target.closest('.tm');if(t&&t.dataset.p){delete t.dataset.p;e.stopImmediatePropagation();e.preventDefault();}},true);
const nav=(root,d,sel)=>{const L=$$(sel||'button:not([disabled]),input',root).filter(b=>b.offsetParent);if(!L.length)return;const i=L.indexOf(document.activeElement);L[i<0?0:(i+d+L.length)%L.length].focus();};
const nth=(n)=>{if(G.sel){const c=G.sel,b=$$('.ops button,[data-n]',work)[n];if(c.type!=='d'&&b&&!b.disabled)act(b.dataset.sb,b.dataset.v,b);}else openCall(G.calls[n]);};
addEventListener('keydown',e=>{if(!SB.capture)return;const k=e.key,typing=/INPUT/.test((document.activeElement||{}).tagName||'');
 const eat=()=>{e.preventDefault();e.stopImmediatePropagation();};
 if(!pk.hidden){if(k==='Escape'){eat();closePick();}else if(!typing&&(k==='ArrowDown'||k==='ArrowUp')){eat();nav(pk,k==='ArrowDown'?1:-1);}else e.stopImmediatePropagation();return;}
 if(!ov.hidden){if(k==='Escape'){eat();if(G.state==='pause')act('go');}else if(/^Arrow/.test(k)){eat();nav(ov,k==='ArrowDown'||k==='ArrowRight'?1:-1);}else if(k==='Tab'){eat();nav(ov,e.shiftKey?-1:1);}else e.stopImmediatePropagation();return;}
 if(!SB.on)return;
 if(k==='Escape'){eat();if(G.sel)closeCall();else pause();return;}
 const c=G.sel;if(/^[1-9]$/.test(k)){eat();if(!e.repeat)nth(+k-1);return;}
 if(c&&c.type==='d'&&/^(ArrowUp|ArrowDown|w|s|W|S)$/.test(k)){eat();c.ctl=/Up|w/i.test(k)&&!/Down/.test(k)?1:-1;return;}
 if(c&&c.type==='i'&&(k==='ArrowLeft'||k==='ArrowRight')){eat();if(!e.repeat)ACT.insp(k==='ArrowRight');return;}
 if((k==='c'||k==='C')&&!e.repeat){eat();sendCrew();return;}
 if(c&&c.type==='b'&&c.step===3&&(c.job==='needle'||c.job==='press')&&(k===' '||k==='Enter')){eat();if(!e.repeat){if(c.job==='press')ACT.hold(true);else ACT.hit();}return;}
 if(k==='Tab'||((k==='Enter'||k===' ')&&document.activeElement&&ui.contains(document.activeElement))){e.stopImmediatePropagation();return;}
 e.stopImmediatePropagation();},true);
addEventListener('keyup',e=>{if(!SB.capture)return;if(G&&G.sel&&G.sel.type==='d'&&/^(ArrowUp|ArrowDown|w|s)$/i.test(e.key))G.sel.ctl=0;if((e.key===' '||e.key==='Enter')&&G&&G.sel&&G.sel.hp)ACT.hold(false);e.stopImmediatePropagation();},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&SB.on)pause();});
addEventListener('resize',()=>{if(SB.on&&G){frameCam();if(!G.sel)cam('home',.3);}});

// ---------- controller ----------
let pb=[],pt=0,ps=false;(function pad(){requestAnimationFrame(pad);if(!SB.capture||!navigator.getGamepads)return;const g=[...navigator.getGamepads()].find(x=>x&&x.connected);if(!g)return;
 const B=g.buttons.map(b=>b.pressed),ed=i=>B[i]&&!pb[i],now=performance.now(),y=Math.abs(g.axes[1])>.45?Math.sign(g.axes[1]):0,x=Math.abs(g.axes[0])>.45?Math.sign(g.axes[0]):0;const dy=B[13]?1:B[12]?-1:y,dx=B[15]?1:B[14]?-1:x;if(!dx&&!dy)pt=0;const mv=()=>{if((dx||dy)&&now>pt){pt=now+(pt?170:330);return dy||dx;}return 0;};
 if(B.some(Boolean)||dx||dy)document.body.classList.add('sb-pad');
 const menu=!pk.hidden?pk:!ov.hidden?ov:null;
 if(menu){const d=mv();if(d)nav(menu,d);if(ed(0)&&document.activeElement&&menu.contains(document.activeElement)&&document.activeElement.click)document.activeElement.click();if(ed(1)){if(menu===pk)closePick();else if(G.state==='pause')act('go');}if(ed(9)&&menu===ov&&(G.state==='pause'||G.state==='brief'))act('go');if(menu===pk&&(ed(4)||ed(5))){const T=['career','any','up'];act('tab',T[(T.indexOf(ptab)+(ed(5)?1:2))%3]);}}
 else if(SB.on){const c=G.sel;if(ed(9))pause();else if(ed(1)){if(c)closeCall();}
  else if(ed(4)||ed(5)){if(G.calls.length){const i=G.calls.indexOf(c);openCall(G.calls[(i+(ed(5)?1:G.calls.length-1)+G.calls.length)%G.calls.length]);}}
  else if(c&&c.type==='d'){c.ctl=-dy;ps=true;}
  else if(c&&c.type==='i'){if(ed(15)||(x>0&&!pb.x))ACT.insp(true);else if(ed(14)||(x<0&&!pb.x))ACT.insp(false);}
  else if(ed(3))sendCrew();
  else if(c&&c.type==='b'&&c.step===3&&c.job==='needle'){if(ed(0))ACT.hit();}
  else if(c&&c.type==='b'&&c.step===3&&c.job==='press'){if(ed(0))ACT.hold(true);else if(!B[0]&&c.hp)ACT.hold(false);}
  else if(c){const d=mv();if(d||!work.contains(document.activeElement))nav(work,d||0,'.ops button:not([disabled]),[data-n]:not([disabled])');if(ed(0)&&work.contains(document.activeElement))document.activeElement.click();}
  else if(ed(0)&&G.calls.length)openCall(G.calls[0]);}
 pb=B;pb.x=x;})();
SB.dbg={get G(){return G;},spawn,openCall,ACT,step,end,begin,cfgOf,board,runnable,SHIFTS,F,FAM,famOf,hud};
})();
