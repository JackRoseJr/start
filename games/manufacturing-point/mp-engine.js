// Produced by Jack Orville Rose Jr.
/* ===== Manufacturing Point — simulation engine (no 3D dependency) ===== */
(function(){
'use strict';
const D = window.SIMDATA;
const $ = (s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc = s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
const fx=(v,d)=>v==null||isNaN(v)?'—':Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const pick=a=>a[Math.floor(Math.random()*a.length)];
function seeded(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19;}return function(){h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296;};}

const STATE_TXT={RUN:'Running',IDLE:'Idle — line waiting',FAULT:'Fault',LOTO:'Locked out',STOP:'Stopped',ESTOP:'E-stop'};
const FAULTS=window.KP_FAULTS={press:['Hydraulic pressure low','Accumulator pre-charge fault','Ram position encoder fault'],furnace:['Flame failure — burner tripped','Thermocouple open circuit','Combustion air fan trip'],
 cnc:['Spindle drive overload','Tool breakage detected','Coolant flow low','Guard door interlock open'],robot:['Servo axis 3 overload','Gripper vacuum lost','Safety fence door opened'],
 test:['Pump overload','Clamp pressure low','Pressure transmitter fault'],default:['Conveyor jam','Motor overload trip','PLC I/O module fault','Air pressure low','Guard interlock open']};

// ---------- state ----------
const S = window.SIM = {
 t: 9.5*3600, day:1, speed:1, estop:false, estopNeedsStart:false, tab:'plant', selSt:null, selPlant:'valve',
 autoMaint:true, alarms:[], log:[], orders:[], ncrs:[], permits:[], cal:[], train:{}, ppe:new Set(['hat','glasses','boots','vest']),
 safety:{ltiFree:412,nearMiss:3,obs:14,ppeChecks:0,ppeOk:0,violations:0,score:100}, scoreQ:100, view:null, zone:null,
 plants:{}, st:{}, lightMode:'auto', quality:'high', cutaway:true, mode:'orbit', tour:null, _aid:1, _ncr:140, _so:1040, _pm:300
};
/* graphics: the level the player chose to keep, otherwise a first guess from the graphics card. v2.js steps down if it runs slowly. */
S.quality=(()=>{try{const q=localStorage.getItem('kp.quality');if(q&&localStorage.getItem('kp.keepq')==='1'){S.gfxKept=true;return q;}}catch(e){}
 let r='';try{const c=document.createElement('canvas').getContext('webgl2');const x=c&&c.getExtension('WEBGL_debug_renderer_info');r=c?String(c.getParameter(x?x.UNMASKED_RENDERER_WEBGL:c.RENDERER)):'';const l=c&&c.getExtension('WEBGL_lose_context');if(l)l.loseContext();}catch(e){}
 const phone=matchMedia('(pointer:coarse)').matches;if(!r||/swiftshader|llvmpipe|basic render|software/i.test(r))return 'potato';if(/nvidia|geforce|rtx|gtx|quadro|radeon (rx|pro)|apple m\d|arc\(tm\)|intel\(r\) arc/i.test(r)&&!phone)return 'high';return /mali-[gt][1-6]\d\b|adreno \(tm\) [3-5]|powervr|hd graphics/i.test(r)?'potato':'low';})();

D.PLANTS.forEach(p=>{
 const pl=3.5*3600,rn=pl*(0.86+Math.random()*0.08),gd=Math.round(p.rate*rn/3600*(0.9+Math.random()*0.07)),bd=Math.round(gd*(0.004+Math.random()*0.012));
 S.plants[p.id]={def:p,running:true,good:gd,bad:bd,acc:0,runSec:rn,planSec:pl,idealUnits:0,badTimes:[],dGood:gd,dBad:bd,energy:0};
 p.stations.forEach((d,i)=>{
  S.st[d.id]={id:d.id,def:d,plant:p.id,idx:i,state:'RUN',fault:null,loto:null,repairT:0,cyc:Math.random(),cycles:Math.floor(Math.random()*4000+800),
   mtbf:90+Math.random()*80, hist:[], trend:[], manual:false,
   tags:d.t.map(t=>({tag:t[0],desc:t[1],unit:t[2],sp:t[3],sp0:t[3],pv:t[3],lo:t[4],hi:t[5],noise:t[6],min:t[7],max:t[8],dec:t[9],off:0,drift:0}))};
 });
});
const ST=S.st, PL=S.plants;S.allocate=(pid,n)=>allocate(pid,n);
S.stationList=()=>Object.values(ST);

// ---------- helpers ----------
S.clock=()=>{const s=S.t%86400;const h=Math.floor(s/3600),m=Math.floor(s%3600/60);const shift=h>=6&&h<14?'A':h>=14&&h<22?'B':'C';return {h,m,hh:s/3600,shift,txt:String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')};};
S.stamp=()=>{const c=S.clock();return 'D'+S.day+' '+c.txt;};
S.log1=(type,msg)=>{S.log.unshift({t:S.stamp(),type,msg});if(S.log.length>300)S.log.pop();};
S.toast=(msg,kind)=>{const box=$('#toasts');if(!box)return;const d=document.createElement('div');d.className='toast '+(kind||'');d.textContent=msg;box.appendChild(d);setTimeout(()=>d.classList.add('out'),3000);setTimeout(()=>d.remove(),3500);while(box.children.length>3)box.firstChild.remove();};
const oos=tg=>(tg.lo!=null&&tg.pv<tg.lo)||(tg.hi!=null&&tg.pv>tg.hi);
S.oos=oos;
S.skipShift=()=>{const c=S.clock();const h=c.hh;const nxt=h<6?6:h<14?14:h<22?22:30;let left=(nxt-h)*3600;if(left<60)left+=8*3600;const sp=S.speed,sp0=S._spd;S.speed=60;let n=0;while(left>0&&n<400){const d=Math.min(left,900);S.step(d/3600);left-=d;n++;}S.speed=sp||0;S._spd=sp0;S.dirtyPanel=true;S.toast('Skipped to shift '+S.clock().shift+' · '+S.clock().txt,'ok');};
S.morph=(el,html)=>{const t=document.createElement('div');t.innerHTML=html;const sync=(a,b)=>{if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName)return false;if(a.nodeType===3){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return true;}if(a.nodeType!==1)return true;if(a.tagName==='CANVAS')return true;const aa=a.attributes,ba=b.attributes;for(let i=aa.length-1;i>=0;i--){const n=aa[i].name;if(!b.hasAttribute(n))a.removeAttribute(n);}for(let i=0;i<ba.length;i++){const n=ba[i].name,v=ba[i].value;if(a.getAttribute(n)!==v)a.setAttribute(n,v);}if(/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)&&a===document.activeElement)return true;kids(a,b);return true;};const kids=(a,b)=>{const bc=Array.from(b.childNodes);for(let i=0;i<bc.length;i++){const x=a.childNodes[i],y=bc[i];if(!x){a.appendChild(y);continue;}if(!sync(x,y))a.replaceChild(y.cloneNode(true),x);}while(a.childNodes.length>bc.length)a.removeChild(a.lastChild);};kids(el,t);};
S.vis=id=>{const s=ST[id];if(!s)return 'STOP';if(S.estop)return 'ESTOP';if(s.loto)return 'LOTO';if(s.fault)return 'FAULT';if(s.state!=='RUN')return 'STOP';const p=PL[s.plant];if(!(p.def.lab||p.def.indep)&&!S.lineOk(s.plant))return 'IDLE';if(!p.running)return 'IDLE';if(S.short&&S.short[s.plant])return 'IDLE';return 'RUN';};
S.run=id=>S.vis(id)==='RUN'?1:0;
S.lineOk=pid=>{const p=PL[pid];if(S.estop||!p.running)return false;return p.def.stations.every(d=>{const s=ST[d.id];return s.state==='RUN'&&!s.fault&&!s.loto;});};
S.plantStatus=pid=>{const p=PL[pid];const sts=p.def.stations.map(d=>ST[d.id]);if(S.estop)return 'bad';if(sts.some(s=>s.fault))return 'bad';if((p.def.lab||p.def.indep)?sts.some(s=>s.state==='RUN'):S.lineOk(pid))return S.short&&S.short[pid]?'warn':'ok';return 'warn';};
function spc(s){const tg=s.tags[0];const h=s.hist;const n=h.length;if(n<8)return {n,mean:tg.pv,sd:0,cp:null,cpk:null};const mean=h.reduce((a,b)=>a+b,0)/n;const sd=Math.sqrt(h.reduce((a,b)=>a+(b-mean)**2,0)/(n-1))||1e-9;
 let cp=null,cpk=null;const cpu=tg.hi!=null?(tg.hi-mean)/(3*sd):null,cpl=tg.lo!=null?(mean-tg.lo)/(3*sd):null;
 if(tg.hi!=null&&tg.lo!=null)cp=(tg.hi-tg.lo)/(6*sd);cpk=cpu==null?cpl:cpl==null?cpu:Math.min(cpu,cpl);return {n,mean,sd,cp,cpk};}
S.spc=spc;
S.oee=pid=>{const p=PL[pid];const A=p.planSec?p.runSec/p.planSec:1;const tot=p.good+p.bad;const ideal=p.def.rate*(p.def.id==='hdpe'?1:1.04);const P=p.runSec?clamp(tot/(ideal*p.runSec/3600),0,1):1;const Q=tot?p.good/tot:1;return {A,P,Q,O:A*P*Q,tot};};

// ---------- alarms (ISA-18.2 style) ----------
S._everA=new Set();S.raise=(key,stId,tag,msg,pri)=>{S._everA.add(key);let a=S.alarms.find(x=>x.key===key);if(a){if(!a.active){a.active=true;a.ack=false;a.t=S.stamp();a.n++;}return a;}
 a={id:S._aid++,key,st:stId,tag,msg,pri,active:true,ack:false,t:S.stamp(),ts:S.t+S.day*86400,n:1};S.alarms.unshift(a);S.alarmTimes.push(a.ts);
 if(pri===1)S.toast(`${tag}: ${msg}`,'bad');S.log1('Alarm',`[P${pri}] ${tag} ${msg}`);S.dirtyAlarms=true;return a;};
S.alarmTimes=[];
S.clear=key=>{if(S._everA&&!S._everA.has(key))return;/* a key that was never raised has nothing to clear */const a=S.alarms.find(x=>x.key===key);if(!a||!a.active)return;a.active=false;if(a.ack)S.alarms=S.alarms.filter(x=>x!==a);S.dirtyAlarms=true;};
S.ack=id=>{const a=S.alarms.find(x=>x.id===id);if(!a)return;a.ack=true;if(!a.active)S.alarms=S.alarms.filter(x=>x!==a);S.dirtyAlarms=true;};
S.ackAll=()=>{S.alarms.forEach(a=>a.ack=true);S.alarms=S.alarms.filter(a=>a.active);S.dirtyAlarms=true;};

// ---------- orders ----------
const CUST=['Northgate Midstream','Harbor City Water Authority','Sierra Power & Light','Bluewater Gas Distribution','Copperline Refining','Tri-County Public Works','Eastfield Petrochemical'];
S.customers=CUST;
S.newOrder=(o)=>{const f=D.FAMILIES.find(x=>x.id===o.fam);const id='SO-26-'+(S._so++);const ord=Object.assign({id,name:f.name,std:f.std,plant:f.plant,done:0,status:'Queued',created:S.stamp(),heat:'H26-'+(4100+Math.floor(Math.random()*800)),lot:'L'+(S.day*100+Math.floor(Math.random()*99))},o);ord.dueDay=S.day+(o.days||7);S.orders.push(ord);return ord;};
[['gate','6','300','ASTM A216 WCB',24,CUST[0]],['wn','8','150','ASTM A105',240,CUST[4]],['elbow','12','STD','ASTM A234 WPB',120,CUST[5]],['g4','G4','Class 1.5','Aluminium die-cast housing',1200,CUST[3]],
 ['pe100w','315','SDR 11','PE100 black compound',1800,CUST[1]],['spool','8','Design 20 barg','ASTM A106 Gr.B',18,CUST[4]],['encl','600×400×250','IP66','Stainless 316L sheet',60,CUST[2]],
 ['ball','10','600','ASTM A352 LCC',8,CUST[0]],['wn','4','300','ASTM A350 LF2 Cl.1',400,CUST[6]],['emeter','5(100) A direct','Class 1','Polycarbonate case',600,CUST[2]],['tee','6','XS','ASTM A234 WPB',80,CUST[6]],['hydrant','5¼ in. valve','250 psi','ASTM A536 65-45-12',40,CUST[5]]]
 .forEach((r,i)=>{const o=S.newOrder({fam:r[0],size:r[1],rating:r[2],mat:r[3],qty:r[4],cust:r[5],insp:i%3?'Standard':'Client witness (TPI)',cert:i%3?'EN 10204 3.1':'EN 10204 3.2',days:3+i});o.done=Math.floor(o.qty*(i<3?0.55:i<6?0.2:0));o.status=o.done?'In production':'Queued';});
function allocate(pid,n){for(const o of S.orders){if(o.plant!==pid||o.status==='Complete')continue;o.status='In production';const take=Math.min(n,o.qty-o.done);o.done+=take;n-=take;
 if(o.done>=o.qty){o.status='Complete';o.doneDay=S.day;S.log1('Order',`${o.id} complete — ${o.qty} × ${o.name}`);S.toast(`${o.id} complete — certificate ready`,'ok');S.dirtyPanel=true;}if(n<=0)break;}}

// ---------- NCR & calibration ----------
const NCR_ST=['Open','Contained','Root cause','CAPA','Closed'];S.NCR_ST=NCR_ST;
S.newNcr=(pid,stId,title,desc,qty)=>{const n={id:'NCR-26-'+(S._ncr++),t:S.stamp(),ts:S.day*86400+S.t,plant:pid,st:stId,title,desc,qty:qty||1,status:0,disp:'',root:''};S.ncrs.unshift(n);S.log1('Quality',`${n.id} raised: ${title}`);S.toast(`${n.id} raised: ${title}`,'warn');S.dirtyPanel=true;return n;};
S.newNcr('fitting','T2','Ovality above shop limit on 3 elbows','Body ovality 3.4 % measured on lot L102 (limit 3.0 %).',3);S.ncrs[0].status=2;S.ncrs[0].root='Mandrel wear beyond limit';
S.newNcr('valve','V1','Casting porosity on bonnet','Shrinkage porosity on 2 bonnets found at machining.',2);S.ncrs[0].status=1;
$$('#toasts .toast').forEach(t=>t.remove());
S.cal=[['PG-161','Shell-test pressure gauge 0–160 bar','V6',180,-12],['PG-671','Spool hydrotest recorder 0–60 bar','S7',180,40],['CMM-281','Bridge CMM (ISO 10360)','F8',365,120],['UT-551','Ultrasonic wall gauge ring','H5',90,-3],
 ['BP-451','Bell prover 2 m³','M5',730,300],['OES-831','Spark OES','Q3',365,15],['UTM-811','Tensile tester load cell 600 kN','Q1',365,200],['TW-151','Torque transducer 1,000 N·m','V5',180,7],['DFT-181','Coating thickness gauge','V8',365,90],['CH-821','Charpy pendulum 300 J','Q2',365,64]]
 .map(r=>({id:r[0],desc:r[1],st:r[2],interval:r[3],dueIn:r[4]}));

// ---------- production / process step ----------
let tickAcc=0;
function procTick(dt){ // dt = sim seconds
 const tSec=S.day*86400+S.t;const STA=S._stA||(S._stA=Object.values(ST));
 for(const s of STA){
  const run=S.vis(s.id)==='RUN';
  // faults
  if(run&&!s.fault&&!/office|ncrcage/.test(s.def.k)&&Math.random()<dt/3600/s.mtbf){s.fault={desc:pick(FAULTS[s.def.k]||FAULTS.default),t:tSec};S.raise('F-'+s.id,s.id,s.id,'FAULT: '+s.fault.desc,1);S.dirtyPanel=true;}
  // auto maintenance
  if(s.fault&&S.autoMaint&&!s.manual){
   if(!s.loto&&tSec-s.fault.t>360){s.loto={by:'Maintenance crew',t:tSec,auto:true};s.repairT=900+Math.random()*1500;S.log1('LOTO',`${s.id} locked out by maintenance crew for: ${s.fault.desc}`);S.dirtyPanel=true;}
   if(s.loto&&s.loto.auto){s.repairT-=dt;if(s.repairT<=0){S.log1('Maintenance',`${s.id} repaired (${s.fault.desc}); locks removed, verified and restarted`);s.fault=null;s.loto=null;s.state='RUN';S.clear('F-'+s.id);S.dirtyPanel=true;}}
  }
  // disturbances
  const t0=s.tags[0];
  if(run&&!/office|ncrcage/.test(s.def.k)&&!t0.noise==0&&Math.random()<dt/3600/220&&!t0.drift&&(t0.lo!=null||t0.hi!=null)){
   const span=(t0.hi!=null&&t0.lo!=null)?(t0.hi-t0.lo)/2:Math.abs((t0.hi??t0.lo)-t0.sp)||Math.abs(t0.sp)*0.1||1;
   const dir=t0.hi==null?-1:t0.lo==null?1:(Math.random()<.5?-1:1);t0.drift=dir*span*(1.15+Math.random()*0.8);
   S.log1('Process',`${s.id} ${t0.tag} disturbance — ${t0.desc} drifting ${dir>0?'high':'low'}`);}
  for(const tg of s.tags){tg.drift*=Math.exp(-dt/600);if(Math.abs(tg.drift)<1e-4*(Math.abs(tg.sp)+1))tg.drift=0;
   const target=tg.sp+tg.drift+tg.off;const k=Math.exp(-dt/40);tg.pv=target+(tg.pv-target)*k+tg.noise*gauss()*(run?1:0.3);}
 }
 // derived tags
 if(S.derive)S.derive(dt);
 const s4=ST.S4.tags;s4[3].pv=s4[1].pv*s4[0].pv*60/(1000*Math.max(1,s4[2].pv))+s4[3].off;
 const h2=ST.H2.tags,h6=ST.H6.tags,h5=ST.H5.tags;h5[0].pv=29.6*(h2[1].pv/95)*(0.61/Math.max(0.1,h6[0].pv))+h5[0].off+h5[0].drift+h5[0].noise*gauss();
 ST.H1.tags[1].pv=900*h2[1].pv/95+ST.H1.tags[1].noise*gauss();ST.H2.tags[2].pv=280*(h2[1].pv/95)*(212/h2[0].pv)+ST.H2.tags[2].off+2*gauss();
 S.alarmTimes=S.alarmTimes.filter(x=>tSec-x<600);ST.Q5.tags[0].pv=S.alarmTimes.length;
 // alarms for limits + history
 for(const s of STA){const run=S.vis(s.id)==='RUN';
  s.tags.forEach((tg,i)=>{const key='L-'+s.id+'-'+i;if(oos(tg)){S.raise(key,s.id,tg.tag,`${tg.desc} ${tg.lo!=null&&tg.pv<tg.lo?'LOW':'HIGH'} (${fx(tg.pv,tg.dec)} ${tg.unit})`,i===0?2:3);}else S.clear(key);});
  if(run){s.hist.push(s.tags[0].pv);if(s.hist.length>120)s.hist.shift();}
  s.trend.push(s.tags[0].pv);if(s.trend.length>240)s.trend.shift();}
 // production
 for(const p of Object.values(PL)){const d=p.def;if(!d.rate)continue;p.planSec+=dt;
  const ok=d.lab?d.stations.some(x=>S.vis(x.id)==='RUN'):S.lineOk(d.id)&&!(S.short&&S.short[d.id]);
  if(!ok)continue;p.runSec+=dt;let rate=d.rate*(0.93+Math.random()*0.06);if(d.id==='hdpe')rate=ST.H6.tags[0].pv*60;
  p.acc+=rate*dt/3600;
  const anyOos=d.stations.some(x=>ST[x.id].tags.some(oos));
  let g=0;while(p.acc>=1){p.acc-=1;const bad=Math.random()<(anyOos?0.45:0.007);if(bad){p.bad++;p.dBad++;p.badTimes.push(tSec);}else{p.good++;p.dGood++;g++;}}
  if(g&&S.onProduce)S.onProduce(d.id,g);else if(g)allocate(d.id,g);
  p.badTimes=p.badTimes.filter(x=>tSec-x<1800);
  if(p.badTimes.length>=(d.id==='hdpe'||d.id==='meter'?30:d.rate<10?3:d.rate<20?4:9)){const recent=S.ncrs.find(n=>n.plant===d.id&&n.status<4&&tSec-n.ts<7200&&n.auto);
   if(!recent){const culprit=d.stations.find(x=>ST[x.id].tags.some(oos));const n=S.newNcr(d.id,culprit?culprit.id:null,`Defect cluster — ${p.badTimes.length} ${d.unit} rejected in 30 min`,culprit?`Out-of-spec ${ST[culprit.id].tags.find(oos).desc} at ${culprit.id} ${culprit.n}.`:'Defects found at final inspection.',p.badTimes.length);n.auto=true;}p.badTimes=[];}
 }
 // incoming demand: keep every plant loaded
 if(Math.random()<dt/3600/2){const pids=D.PLANTS.filter(x=>!x.lab&&x.rate&&!x.cont&&D.FAMILIES.some(f=>f.plant===x.id)).map(x=>x.id).filter(id=>S.orders.filter(o=>o.plant===id&&o.status!=='Complete').length<3);if(pids.length){const pid=pick(pids);const f=pick(D.FAMILIES.filter(x=>x.plant===pid));const q=f.plant==='hdpe'?pick([600,1200,2400]):f.plant==='meter'?pick([300,800,1500]):f.plant==='fab'?pick([6,12,20]):pick([10,24,60,120]);const o=S.newOrder({fam:f.id,size:pick(f.sizes),rating:pick(f.ratings),mat:pick(f.mats),qty:q,cust:pick(CUST),insp:pick(['Standard','Standard','Client witness (TPI)']),cert:pick(['EN 10204 3.1','EN 10204 3.1','EN 10204 3.2']),days:4+Math.floor(Math.random()*8)});S.log1('Order',`New order ${o.id} from ${o.cust}: ${o.qty} × ${o.name}`);S.dirtyPanel=S.tab==='orders'||S.dirtyPanel;}}
 // stations cycle counters
 for(const s of STA){if(S.vis(s.id)==='RUN')s.cycles+=dt/60*(0.5+Math.random());}
 // permits expiry
 S.permits.forEach(pm=>{if(pm.active&&tSec>pm.exp){pm.active=false;S.log1('Permit',`${pm.id} expired at end of shift`);}});
}
let lastDay=1;
/* nothing to simulate while the start screen or the loading bar covers the plant */
let _held=true;const held=()=>{if(!_held)return false;const st=$('#kp-start'),l=$('#loader');_held=(st&&!st.hidden)||(l&&!l.classList.contains('done')&&$('#nogl').hidden);return _held;};
S.step=(realDt)=>{
 if(held())return;
 if(S.vstep)S.vstep(realDt*(S.speed?Math.min(S.speed,3):0));
 if(!S.speed)return;const dt=Math.min(realDt,0.25)*60*S.speed;S.t+=dt;
 if(S.t>=86400){S.t-=86400;S.day++;S.safety.ltiFree++;S.cal.forEach(c=>c.dueIn--);Object.values(PL).forEach(p=>{p.dGood=0;p.dBad=0;});S.log1('Shift','New production day '+S.day);}
 const STA=S._stA||(S._stA=Object.values(ST));const cm=realDt*Math.min(S.speed,3);for(let i=0;i<STA.length;i++){const s=STA[i];if(S.vis(s.id)==='RUN')s.cyc=(s.cyc+cm/(s.def.ct||12))%1;}
 tickAcc+=dt;const nowP=performance.now();if(tickAcc>=5&&(S.speed<=3||nowP-(S._lastProc||0)>=100||tickAcc>=1800)){S._lastProc=nowP;procTick(tickAcc);tickAcc=0;}
};

// ---------- commands ----------
S.select=(id,fly=true)=>{if(!ST[id])return;S.selSt=id;S.selPlant=ST[id].plant;S.tab='station';S.dirtyPanel=true;if(fly&&S.view)S.view.focusStation(id);S.render();};
S.selectPlant=(pid,fly=true)=>{S.selPlant=pid;S.tab='plant';S.dirtyPanel=true;if(fly&&S.view)S.view.focusPlant(pid);S.render();};
S.start=id=>{const s=ST[id];if(S.estop)return S.toast('E-stop active — reset first','bad');if(s.loto)return S.toast(`${id}: remove lockout before starting`,'warn');if(s.fault)return S.toast(`${id}: fault active — lock out and repair first`,'warn');s.state='RUN';PL[s.plant].running=true;S.log1('Operator',`${id} started`);S.dirtyPanel=true;};
S.stop=id=>{const s=ST[id];s.state='STOP';s.manual=true;S.log1('Operator',`${id} stopped`);S.dirtyPanel=true;};
S.lineStart=pid=>{if(S.estop)return S.toast('E-stop active — reset first','bad');const p=PL[pid];p.running=true;let blocked=[];p.def.stations.forEach(d=>{const s=ST[d.id];if(s.loto||s.fault)blocked.push(d.id);else s.state='RUN';});S.log1('Operator',`${p.def.code} line start`);if(blocked.length)S.toast(`Line start: ${blocked.join(', ')} still locked out or faulted`,'warn');S.estopNeedsStart=Object.values(ST).some(s=>s.state==='STOP');S.dirtyPanel=true;};
S.lineStop=pid=>{const p=PL[pid];p.running=false;p.def.stations.forEach(d=>ST[d.id].state='STOP');S.log1('Operator',`${p.def.code} line stop`);S.dirtyPanel=true;};
S.startAll=()=>{Object.keys(PL).forEach(S.lineStart);S.estopNeedsStart=false;};
S.estopPress=()=>{if(S.estop)return;S.estop=true;S.raise('ESTOP',null,'ESD-001','Site emergency stop activated',1);S.log1('Safety','EMERGENCY STOP pressed — all machinery stopped (ISO 13850 category 0/1)');document.body.classList.add('estop');S.dirtyPanel=true;S.render();};
S.estopReset=()=>{S.estop=false;Object.values(ST).forEach(s=>s.state='STOP');S.clear('ESTOP');S.estopNeedsStart=true;document.body.classList.remove('estop');S.log1('Safety','E-stop reset. Machines remain stopped until deliberately restarted (ISO 13850).');S.toast('E-stop reset — machines stay stopped until you restart them','warn');S.dirtyPanel=true;S.render();};

// ---------- UI rendering ----------
S.dirtyPanel=true;S.dirtyAlarms=true;
const TABS=[['station','Station'],['plant','Plant'],['orders','Orders'],['quality','Quality'],['safety','Safety'],['tools','Engineering'],['standards','Standards'],['train','Training']];
S.render=()=>{if(S.visFlush)S.visFlush();renderTabs();renderPanel();renderNav();};
function renderTabs(){if(S.renderTabs2)return S.renderTabs2();$('#tabs').innerHTML=TABS.map(([k,n])=>`<button class="tab${S.tab===k?' on':''}" data-act="tab" data-v="${k}">${n}</button>`).join('');}
function chip(txt,cls){return `<span class="chip ${cls||''}">${esc(txt)}</span>`;}
function stdChips(list){return list.map(c=>`<button class="chip std" data-act="stdq" data-v="${esc(c)}">${esc(c)}</button>`).join('');}
function stateChip(v){const c={RUN:'ok',IDLE:'warn',FAULT:'bad',LOTO:'loto',STOP:'mute',ESTOP:'bad'}[v];return `<span class="state ${c}">${STATE_TXT[v]}</span>`;}
function ppeChips(list){return list.map(k=>{const have=S.ppe.has(k);return `<span class="chip ppe ${have?'have':'miss'}" title="${esc(D.PPE[k][1])}">${esc(D.PPE[k][0])}</span>`;}).join('');}
function renderNav(){if(S.renderNav2)return S.renderNav2();
 const c=S.clock();
 $('#navPlants').innerHTML=`<button class="navb${!S.selPlant?' on':''}" data-act="overview"><span class="dot"></span><span class="nm"><b>Campus</b><small>Overview</small></span></button>`+
  D.PLANTS.map(p=>{const o=S.oee(p.id);return `<button class="navb${S.selPlant===p.id&&S.tab!=='station'?' on':''}" data-act="plant" data-v="${p.id}"><span class="dot ${S.plantStatus(p.id)}"></span><span class="nm"><span><b>${p.code}</b> ${esc(p.short)}</span><small>${p.lab?'Laboratory':'OEE '+fx(o.O*100,0)+'%'}</small></span></button>`;}).join('');
 $('#ppe').innerHTML=Object.keys(D.PPE).map(k=>`<button class="ppeb${S.ppe.has(k)?' on':''}" data-act="ppe" data-v="${k}" title="${esc(D.PPE[k][1])}">${esc(D.PPE[k][0])}</button>`).join('');
 const z=S.zone?PL[S.zone].def:null;$('#zone').innerHTML=z?`<b>In ${esc(z.short)}</b> · ${z.noise} dBA<br>Required: ${ppeChips(z.ppe)}`:'<span class="muted">Walk into a plant to check its PPE rules.</span>';
}
function kpiTop(){
 const c=S.clock();let O=0,n=0,g=0,b=0;D.PLANTS.forEach(p=>{if(p.lab)return;const o=S.oee(p.id);O+=o.O;n++;g+=PL[p.id].good;b+=PL[p.id].bad;});
 const open=S.orders.filter(o=>o.status!=='Complete').length;const act=S.alarms.filter(a=>a.active).length;
 $('#kpis').innerHTML=`<div class="k"><small>Day ${S.day} · Shift ${c.shift}</small><b>${c.txt}</b></div><div class="k"><small>Site OEE</small><b>${fx(O/n*100,1)}%</b></div><div class="k"><small>First-pass yield</small><b>${fx(g/(g+b||1)*100,2)}%</b></div><div class="k"><small>Open orders</small><b>${open}</b></div><div class="k"><small>Days without LTI</small><b>${S.safety.ltiFree}</b></div><div class="k ${act?'alm':''}"><small>Active alarms</small><b>${act}</b></div>`;
 $$('[data-act="speed"]').forEach(b=>b.classList.toggle('on',+b.dataset.v===S.speed));
 $('#startAll').hidden=!S.estopNeedsStart||S.estop;$('#estop').classList.toggle('on',S.estop);$('#estop').textContent=S.estop?'RESET E-STOP':'E-STOP';
}
function renderAlarms(){
 const act=S.alarms.filter(a=>a.active),un=S.alarms.filter(a=>!a.ack);const p=[1,2,3].map(k=>act.filter(a=>a.pri===k).length);
 const top=S.alarms.slice().sort((a,b)=>(a.ack-b.ack)||(a.pri-b.pri)||(b.id-a.id))[0];
 $('#almSum').innerHTML=`<span class="ap p1">${p[0]}</span><span class="ap p2">${p[1]}</span><span class="ap p3">${p[2]}</span>`+(top?`<span class="alast ${top.active?'':'rtn'} ${top.ack?'':'un'}"><i class="p${top.pri}"></i>${esc(top.t)} · <b>${esc(top.tag)}</b> ${esc(top.msg)}</span>`:'<span class="alast muted">No alarms — normal operation</span>');
 $('#almList').innerHTML=S.alarms.length?`<table class="tbl alm"><thead><tr><th>Pri</th><th>Time</th><th>Tag</th><th>Message</th><th>State</th><th></th></tr></thead><tbody>${S.alarms.slice(0,60).sort((a,b)=>(a.ack-b.ack)||(a.pri-b.pri)||(b.id-a.id)).map(a=>`<tr class="${a.ack?'':'un'}"><td><i class="pri p${a.pri}">${['','High','Med','Low'][a.pri]}</i></td><td>${esc(a.t)}</td><td>${a.st?`<button class="lnk" data-act="sel" data-v="${a.st}">${esc(a.tag)}</button> <button class="lnk" data-act="walkTo" data-v="${a.st}" title="Walk to this alarm">🚶 Walk there</button>`:esc(a.tag)}</td><td>${esc(a.msg)}${a.n>1?` <small>×${a.n}</small>`:''}</td><td>${a.active?(a.ack?'Active, ack':'Active, unack'):'Cleared, unack'}</td><td>${a.ack?'':`<button class="btn sm" data-act="ack" data-v="${a.id}">Ack</button>`}</td></tr>`).join('')}</tbody></table>`:'<p class="muted pad">No active or unacknowledged alarms.</p>';
 $('#almCount').textContent=un.length?`${un.length} unacknowledged`:'';
 S.dirtyAlarms=false;
}

// ----- panels -----
const P={};
P.station=()=>{
 if(!S.selSt){const K=window.KPC,SEL=K&&K.sel&&['campaign','llp','campus'].includes(K.mode)?K.sel:null;const PL0=D.PLANTS.filter(p=>!SEL||SEL.has(p.id));const cur=S.selPlant&&PL0.find(p=>p.id===S.selPlant);const LIST=cur?[cur]:PL0.length<=12?PL0:[];return `<h2>Select a station</h2><p class="muted">Click any machine in the 3D view, or pick one here.</p>`+LIST.map(p=>`<div class="sec"><h4>${p.code} · ${esc(p.name)}</h4><div class="chips">${p.stations.map(d=>`<button class="chip btnchip" data-act="sel" data-v="${d.id}"><i class="dot ${S.vis(d.id)==='RUN'?'ok':S.vis(d.id)==='FAULT'?'bad':'warn'}"></i>${d.id} ${esc(d.n)}</button>`).join('')}</div></div>`).join('')+(LIST.length<PL0.length?`<div class="sec"><h4>${cur?'Other plants':'Pick a plant'}</h4><div class="chips">${PL0.filter(p=>p!==cur).map(p=>`<button class="chip btnchip" data-act="stPlant" data-v="${p.id}">${p.code} ${esc(p.short||p.name)}</button>`).join('')}</div></div>`:'');}
 const s=ST[S.selSt],d=s.def,p=PL[s.plant].def,v=S.vis(s.id),t0=s.tags[0];const en=D.ENERGY[d.k]||[];
 return `<div class="hd"><small>${p.code} · ${esc(p.name)}</small><h2>${d.id} · ${esc(d.n)}</h2><div class="row">${stateChip(v)}<span id="stLive"></span></div></div>
 ${s.fault?`<div class="note bad"><b>Fault:</b> ${esc(s.fault.desc)}. ${s.loto?(s.loto.auto?'Maintenance crew is repairing under lockout.':'Locked out — you can repair now.'):'Apply lockout/tagout before anyone works on it.'}</div>`:''}
 ${s.loto?`<div class="note loto"><b>Locked out</b> by ${esc(s.loto.by)}. Energy sources isolated and verified.</div>`:''}
 <div class="btns">
  <button class="btn ok" data-act="start" data-v="${s.id}" ${v==='RUN'?'disabled':''}>Start</button>
  <button class="btn" data-act="stop" data-v="${s.id}" ${s.state!=='RUN'?'disabled':''}>Stop</button>
  ${s.loto?(s.loto.auto?'':`<button class="btn loto" data-act="unloto" data-v="${s.id}">Remove LOTO…</button>`):`<button class="btn loto" data-act="loto" data-v="${s.id}">Lockout / tagout…</button>`}
  ${s.fault&&s.loto&&!s.loto.auto?`<button class="btn pri" data-act="repair" data-v="${s.id}">Repair fault</button>`:''}
  <button class="btn" data-act="focus" data-v="${s.id}">Camera</button>
  <button class="btn ghost" data-act="inject" data-v="${s.id}" title="Training: inject a process upset">Inject upset</button>
 </div>
 <p>${esc(d.d)}</p>
 <div class="sec"><h4>Live tags</h4><table class="tbl tags"><thead><tr><th>Tag</th><th>Description</th><th class="r">PV</th><th class="r">SP</th><th class="r">Spec</th></tr></thead><tbody id="tagBody"></tbody></table></div>
 <div class="sec"><h4>Set point · ${esc(t0.tag)} ${esc(t0.desc)}</h4>
  <div class="spRow"><input type="range" id="spIn" data-st="${s.id}" min="${t0.min}" max="${t0.max}" step="${Math.pow(10,-t0.dec)}" value="${t0.sp}" aria-label="Set point"><output id="spOut">${fx(t0.sp,t0.dec)} ${esc(t0.unit)}</output><button class="btn sm" data-act="spReset" data-v="${s.id}">Reset</button></div>
  <p class="muted sm">Spec ${t0.lo!=null?fx(t0.lo,t0.dec):'—'} to ${t0.hi!=null?fx(t0.hi,t0.dec):'—'} ${esc(t0.unit)}. Running outside spec produces rejects and raises NCRs.</p></div>
 <div class="sec"><h4>Trend & capability (SPC)</h4><div class="trend"><canvas id="trend"></canvas></div><div class="spcrow" id="spcRow"></div></div>
 <div class="sec"><h4>Sequence (SFC)</h4><div class="seq" id="seq">${d.seq.map((x,i)=>`<span data-i="${i}">${i+1}. ${esc(x)}</span>`).join('')}</div></div>
 ${d.fail&&d.fail.length?`<div class="sec two"><div><h4>What goes wrong</h4><ul class="list">${d.fail.map(h=>`<li>${esc(h)}</li>`).join('')}</ul></div><div><h4>What quality checks</h4><ul class="list">${(d.chk||[]).map(h=>`<li>${esc(h)}</li>`).join('')}</ul></div></div>`:''}
 <div class="sec"><h4>Standards applied</h4><div class="chips">${stdChips(d.std)}</div></div>
 <div class="sec two"><div><h4>Hazards</h4><ul class="list">${d.hz.map(h=>`<li>${esc(h)}</li>`).join('')}</ul></div><div><h4>Required PPE</h4><div class="chips">${ppeChips(d.ppe)}</div><h4 class="mt">Energy sources (LOTO)</h4><ul class="list">${en.map(e=>`<li>${esc(e)}</li>`).join('')}</ul></div></div>`;
};
function liveStation(){
 if(S.tab!=='station'||!S.selSt)return;const s=ST[S.selSt];const tb=$('#tagBody');if(!tb)return;
 tb.innerHTML=s.tags.map(tg=>`<tr class="${oos(tg)?'oos':''}"><td>${window.MPUI?MPUI.glyph(tg):''}${esc(tg.tag)}</td><td>${esc(tg.desc)}${window.MPUI?MPUI.spark(tg):''}</td><td class="r b">${fx(tg.pv,tg.dec)} <small>${esc(tg.unit)}</small></td><td class="r">${fx(tg.sp,tg.dec)}</td><td class="r sm">${tg.lo!=null?fx(tg.lo,tg.dec):'≤'} ${tg.lo!=null&&tg.hi!=null?'–':''} ${tg.hi!=null?fx(tg.hi,tg.dec):'min'}</td></tr>`).join('');
 const sp=spc(s);$('#spcRow').innerHTML=`<span>n <b>${sp.n}</b></span><span>Mean <b>${fx(sp.mean,s.tags[0].dec+1)}</b></span><span>σ <b>${fx(sp.sd,s.tags[0].dec+2)}</b></span><span>Cp <b>${sp.cp==null?'—':fx(sp.cp,2)}</b></span><span class="${sp.cpk!=null&&sp.cpk<1.33?(sp.cpk<1?'bad':'warn'):'ok'}">Cpk <b>${sp.cpk==null?'—':fx(sp.cpk,2)}</b></span><span>Cycles <b>${fx(s.cycles,0)}</b></span>`;
 const v=S.vis(s.id);const st=$('#stLive');if(st)st.innerHTML=v==='RUN'?`<small class="muted">step ${Math.floor(s.cyc*s.def.seq.length)+1}/${s.def.seq.length}</small>`:'';
 $$('#seq span').forEach(el=>el.classList.toggle('on',v==='RUN'&&+el.dataset.i===Math.floor(s.cyc*s.def.seq.length)));
 drawTrend(s);
}
function drawTrend(s){const c=$('#trend');if(!c)return;const w=c.clientWidth,h=c.clientHeight;if(!w)return;const r=devicePixelRatio||1;if(c.width!==w*r){c.width=w*r;c.height=h*r;}
 const g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);const tg=s.tags[0],d=s.trend;if(d.length<2)return;
 let lo=Math.min(...d,tg.sp),hi=Math.max(...d,tg.sp);if(tg.lo!=null)lo=Math.min(lo,tg.lo);if(tg.hi!=null)hi=Math.max(hi,tg.hi);const pad=(hi-lo||1)*0.12;lo-=pad;hi+=pad;
 const Y=v=>h-14-(v-lo)/(hi-lo)*(h-24),X=i=>34+i/(240-1)*(w-40);
 g.font='11px Barlow, sans-serif';g.fillStyle='#8b98a1';g.textAlign='right';
 const line=(v,col,dash,lab)=>{if(v==null)return;g.strokeStyle=col;g.setLineDash(dash);g.beginPath();g.moveTo(34,Y(v));g.lineTo(w-6,Y(v));g.stroke();g.setLineDash([]);g.fillStyle=col;g.fillText(lab,32,Y(v)+4);};
 line(tg.hi,'#e5483f',[4,3],'USL');line(tg.lo,'#e5483f',[4,3],'LSL');line(tg.sp,'#7d8a93',[2,3],'SP');
 g.strokeStyle='#ffd23f';g.lineWidth=1.6;g.beginPath();const off=240-d.length;d.forEach((v,i)=>{const x=X(i+off),y=Y(v);i?g.lineTo(x,y):g.moveTo(x,y);});g.stroke();g.lineWidth=1;
 g.fillStyle='#e9edf0';g.textAlign='left';g.fillText(`${fx(d[d.length-1],tg.dec)} ${tg.unit}`,36,12);}

P.plant=()=>{
 const pid=S.selPlant;if(!pid)return P.campus();const p=PL[pid],d=p.def,o=S.oee(pid);
 const bar=(l,v)=>`<div class="mrow"><span>${l}</span><div class="meter"><i style="width:${clamp(v*100,0,100)}%"></i></div><b>${fx(v*100,1)}%</b></div>`;
 return `<div class="hd"><small>${d.code} · ${esc(d.industries.join(' · '))}</small><h2>${esc(d.name)}</h2><div class="row"><span class="state ${S.plantStatus(pid)}">${S.plantStatus(pid)==='ok'?'Line running':S.plantStatus(pid)==='bad'?'Fault / stopped':'Line idle'}</span></div></div>
 <p>${esc(d.products)}.</p>
 <div class="btns"><button class="btn ok" data-act="linestart" data-v="${pid}">Start line</button><button class="btn" data-act="linestop" data-v="${pid}">Stop line</button><button class="btn" data-act="plantcam" data-v="${pid}">Camera</button><button class="btn pri" data-act="walkplant" data-v="${pid}">Walk in</button></div>
 <div class="tiles"><div class="tile"><small>OEE</small><b>${d.lab?'—':fx(o.O*100,1)+'%'}</b></div><div class="tile"><small>Good today</small><b>${fx(p.dGood,0)}</b><small>${esc(d.unit)}</small></div><div class="tile"><small>Rejects today</small><b>${fx(p.dBad,0)}</b></div><div class="tile"><small>Rate</small><b>${fx(d.id==='hdpe'?ST.H6.tags[0].pv*60:d.rate,1)}</b><small>${esc(d.unit)}/h</small></div></div>
 ${d.lab?'':`<div class="sec"><h4>OEE breakdown</h4>${bar('Availability',o.A)}${bar('Performance',o.P)}${bar('Quality',o.Q)}</div>`}
 <div class="sec"><h4>Stations ${d.lab?'':'(serial line — one stop halts the line)'}</h4><table class="tbl"><tbody>${d.stations.map(x=>{const s=ST[x.id],t=s.tags[0];return `<tr class="click" data-act="sel" data-v="${x.id}"><td><b>${x.id}</b></td><td>${esc(x.n)}</td><td class="r ${oos(t)?'bad':''}">${fx(t.pv,t.dec)} <small>${esc(t.unit)}</small></td><td>${stateChip(S.vis(x.id))}</td></tr>`;}).join('')}</tbody></table></div>
 <div class="sec"><h4>Entry PPE · noise ${d.noise} dBA</h4><div class="chips">${ppeChips(d.ppe)}</div></div>
 <div class="sec"><h4>Certifications (simulated)</h4><div class="chips">${d.certs.map(c=>chip(c)).join('')}</div></div>
 <div class="sec"><h4>Open orders</h4>${orderTable(S.orders.filter(x=>x.plant===pid&&x.status!=='Complete'))}</div>`;
};
P.campus=()=>`<h2>Manufacturing Point Industrial Complex</h2><p>Seven production halls, a QA laboratory and a central control room on one campus. Pick a plant on the left or click a hall in the 3D view.</p>
 <table class="tbl">${D.PLANTS.map(p=>{const o=S.oee(p.id);return `<tr class="click" data-act="plant" data-v="${p.id}"><td><span class="dot ${S.plantStatus(p.id)}"></span> <b>${p.code}</b></td><td>${esc(p.name)}</td><td class="r">${p.lab?'—':fx(o.O*100,1)+'%'}</td></tr>`;}).join('')}</table>`;

function orderTable(list,full){if(!list.length)return '<p class="muted">None.</p>';return `<table class="tbl"><thead><tr><th>Order</th><th>Product</th><th class="r">Progress</th>${full?'<th></th>':''}</tr></thead><tbody>${list.map(o=>`<tr><td><b>${esc(o.id)}</b><br><small>${esc(o.cust)}</small></td><td>${esc(o.name)}<br><small>${esc(o.size)} · ${esc(o.rating)} · ${esc(o.mat)}</small></td><td class="r"><div class="meter sm"><i style="width:${o.done/o.qty*100}%"></i></div><small>${fx(o.done,0)} / ${fx(o.qty,0)} · ${esc(o.status)}${o.status!=='Complete'?` · due D${o.dueDay}`:''}</small></td>${full?`<td>${o.done?`<button class="btn sm" data-act="cert" data-v="${o.id}">Certificate</button>`:''}${o.status==='Queued'?`<button class="btn sm ghost" data-act="expedite" data-v="${o.id}">Expedite</button>`:''}</td>`:''}</tr>`).join('')}</tbody></table>`;}
S.orderTable=orderTable;

P.orders=()=>{const f=D.FAMILIES;const cur=S.form||(S.form={fam:'gate',qty:10,cust:CUST[0],insp:'Standard',cert:'EN 10204 3.1'});const fam=f.find(x=>x.id===cur.fam);
 cur.size=fam.sizes.includes(cur.size)?cur.size:fam.sizes[Math.min(2,fam.sizes.length-1)];cur.rating=fam.ratings.includes(cur.rating)?cur.rating:fam.ratings[0];cur.mat=fam.mats.includes(cur.mat)?cur.mat:fam.mats[0];
 const opt=(arr,v)=>arr.map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('');
 const groups=D.PLANTS.filter(p=>!p.lab).map(p=>`<optgroup label="${esc(p.code+' '+p.short)}">${f.filter(x=>x.plant===p.id).map(x=>`<option value="${x.id}"${x.id===cur.fam?' selected':''}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('');
 return `<h2>Production orders</h2><p class="muted">Configure any product the complex can make. The engineering plan is worked out from the governing standard before the order is released.</p>
 <form class="form" id="ordForm"><label class="full">Product<select data-of="fam">${groups}</select></label>
 <label>Size${fam.id==='pe100w'||fam.id==='pegas'||fam.id==='conduit'?' (dn, mm)':fam.plant==='meter'||fam.plant==='univ'?'':' (NPS)'}<select data-of="size">${opt(fam.sizes,cur.size)}</select></label>
 <label>Rating / class<select data-of="rating">${opt(fam.ratings,cur.rating)}</select></label>
 <label class="full">Material<select data-of="mat">${opt(fam.mats,cur.mat)}</select></label>
 <label>Quantity${fam.plant==='hdpe'?' (m)':''}<input type="number" min="1" max="100000" data-of="qty" value="${cur.qty}"></label>
 <label>Customer<select data-of="cust">${opt(CUST,cur.cust)}</select></label>
 <label>Inspection<select data-of="insp">${opt(['Standard','Client witness (TPI)','Hold points + 100 % NDE'],cur.insp)}</select></label>
 <label>Certificate<select data-of="cert">${opt(['EN 10204 3.1','EN 10204 3.2','EN 10204 2.2'],cur.cert)}</select></label></form>
 <div class="plan" id="ordPlan">${S.planHTML(cur,fam)}</div>
 <div class="btns"><button class="btn pri" data-act="place">Release order to ${esc(PL[fam.plant].def.short)}</button></div>
 <div class="sec"><h4>Order book</h4>${orderTable(S.orders.slice().reverse(),true)}</div>`;};

P.quality=()=>{let g=0,b=0;D.PLANTS.forEach(p=>{g+=PL[p.id].good;b+=PL[p.id].bad;});
 const caps=Object.values(ST).filter(s=>s.tags[0].lo!=null||s.tags[0].hi!=null).map(s=>({s,c:spc(s)})).filter(x=>x.c.cpk!=null).sort((a,b)=>a.c.cpk-b.c.cpk).slice(0,8);
 const over=S.cal.filter(c=>c.dueIn<0);
 return `<h2>Quality management</h2><p class="muted">ISO 9001 · API Spec Q1 · ISO/IEC 17025 lab</p>
 <div class="tiles"><div class="tile"><small>Site FPY</small><b>${fx(g/(g+b||1)*100,2)}%</b></div><div class="tile"><small>Open NCRs</small><b>${S.ncrs.filter(n=>n.status<4).length}</b></div><div class="tile ${over.length?'bad':''}"><small>Overdue calibrations</small><b>${over.length}</b></div><div class="tile"><small>Rejects (total)</small><b>${fx(b,0)}</b></div></div>
 <div class="sec"><h4>Nonconformance register (ISO 9001 8.7 / 10.2)</h4>${S.ncrs.length?S.ncrs.slice(0,14).map(n=>`<div class="ncr"><div><b>${esc(n.id)}</b> · ${esc(PL[n.plant].def.code)}${n.st?' · '+n.st:''} · <small>${esc(n.t)}</small><br>${esc(n.title)}<br><small class="muted">${esc(n.desc)}${n.root?' Root cause: '+esc(n.root)+'.':''}${n.disp?' Disposition: '+esc(n.disp)+'.':''}</small></div><div class="ncrst"><div class="steps">${NCR_ST.map((x,i)=>`<i class="${i<=n.status?'on':''}" title="${x}"></i>`).join('')}</div><small>${NCR_ST[n.status]}</small>${n.status<4?`<button class="btn sm" data-act="ncr" data-v="${n.id}">${['Contain','Find root cause','Disposition & CAPA','Verify & close'][n.status]}</button>`:''}</div></div>`).join(''):'<p class="muted">No NCRs.</p>'}</div>
 <div class="sec"><h4>Lowest process capability (Cpk, target ≥ 1.33)</h4><table class="tbl"><tbody>${caps.map(x=>`<tr class="click" data-act="sel" data-v="${x.s.id}"><td><b>${x.s.id}</b></td><td>${esc(x.s.tags[0].desc)}</td><td class="r ${x.c.cpk<1?'bad':x.c.cpk<1.33?'warn':'ok'}">${fx(x.c.cpk,2)}</td></tr>`).join('')}</tbody></table></div>
 <div class="sec"><h4>Calibration register (ISO 9001 7.1.5 / ISO 10012)</h4><table class="tbl"><tbody>${S.cal.map(c=>`<tr><td><b>${esc(c.id)}</b><br><small>${esc(c.desc)}</small></td><td>${esc(c.st)}</td><td class="r ${c.dueIn<0?'bad':c.dueIn<14?'warn':''}">${c.dueIn<0?`Overdue ${-c.dueIn} d`:`Due in ${c.dueIn} d`}</td><td><button class="btn sm" data-act="cal" data-v="${c.id}">Calibrate</button></td></tr>`).join('')}</tbody></table>${over.length?'<p class="note warn">Measurements made with an overdue instrument are suspect: assess the validity of earlier results and recall product if needed (ISO 9001 7.1.5.2).</p>':''}</div>`;};

P.safety=()=>{const sf=S.safety;const loto=Object.values(ST).filter(s=>s.loto);const comp=sf.ppeChecks?sf.ppeOk/sf.ppeChecks*100:100;
 const det=[['GD-443','Leak-test area (P4)',ST.M4.tags[2].pv,'% LEL',10],['GD-182','Paint booth exhaust (P1)',ST.V8.tags[1].pv,'% LEL',25],['OX-751','LPBF room O₂ (P7)',20.9-ST.U5.tags[0].pv/4000,'% O₂',null],['RD-662','RT bay boundary (P6)',ST.S6.tags[1].pv,'µSv/h',2.5]];
 return `<h2>Health & safety</h2><p class="muted">ISO 45001 · OSHA 29 CFR 1910 · ISO 12100 / 13849 / 13850</p>
 <div class="tiles"><div class="tile"><small>Days without LTI</small><b>${sf.ltiFree}</b></div><div class="tile"><small>Near misses (YTD)</small><b>${sf.nearMiss}</b></div><div class="tile"><small>PPE compliance</small><b>${fx(comp,0)}%</b></div><div class="tile"><small>Safety score</small><b>${fx(sf.score,0)}</b></div></div>
 <div class="btns"><button class="btn ${S.estop?'ok':'danger'}" data-act="estop">${S.estop?'Reset emergency stop':'Site emergency stop'}</button><button class="btn" data-act="permit">Issue work permit…</button><button class="btn" data-act="nearmiss">Report near miss…</button></div>
 <div class="sec"><h4>Active lockouts (${loto.length})</h4>${loto.length?`<table class="tbl"><tbody>${loto.map(s=>`<tr class="click" data-act="sel" data-v="${s.id}"><td><b>${s.id}</b></td><td>${esc(s.def.n)}</td><td>${esc(s.loto.by)}</td></tr>`).join('')}</tbody></table>`:'<p class="muted">None.</p>'}</div>
 <div class="sec"><h4>Work permits</h4>${S.permits.length?`<table class="tbl"><tbody>${S.permits.slice().reverse().map(p=>`<tr><td><b>${esc(p.id)}</b><br><small>${esc(p.type)}</small></td><td>${esc(p.loc)}</td><td>${p.active?'<span class="state ok">Active</span>':'<span class="state mute">Closed</span>'}</td><td>${p.active?`<button class="btn sm" data-act="pclose" data-v="${p.id}">Close</button>`:''}</td></tr>`).join('')}</tbody></table>`:'<p class="muted">No permits issued this shift.</p>'}</div>
 <div class="sec"><h4>Fixed detectors</h4><table class="tbl"><tbody>${det.map(x=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td><td class="r ${x[4]!=null&&x[2]>x[4]?'bad':''}">${fx(Math.max(0,x[2]),1)} <small>${x[3]}</small></td></tr>`).join('')}</tbody></table></div>
 <div class="sec"><h4>Noise zones (hearing protection above 85 dBA)</h4><table class="tbl"><tbody>${D.PLANTS.map(p=>`<tr><td><b>${p.code}</b> ${esc(p.short)}</td><td class="r ${p.noise>=85?'warn':''}">${p.noise} dBA</td><td>${p.noise>=85?'Hearing protection':'—'}</td></tr>`).join('')}</tbody></table></div>
 <div class="sec"><h4>Safety log</h4><ul class="log">${S.log.filter(l=>/Safety|LOTO|Permit|PPE|Near/.test(l.type)).slice(0,14).map(l=>`<li><small>${esc(l.t)}</small> ${esc(l.msg)}</li>`).join('')||'<li class="muted">Nothing logged yet.</li>'}</ul></div>`;};

P.standards=()=>{const q=(S.stdQ||'').toLowerCase();const cats=[...new Set(D.STD.map(s=>s[2]))];const cat=S.stdCat||'';
 const list=D.STD.filter(s=>(!cat||s[2]===cat)&&(!q||(s[0]+' '+s[1]+' '+s[4]).toLowerCase().includes(q)));
 return `<h2>Standards library</h2><p class="muted">${D.STD.length} codes and standards used across the complex. Simplified training summaries — always check the current edition.</p>
 <input class="search" id="stdQ" placeholder="Search e.g. B16.5, LOTO, PE100, OIML" value="${esc(S.stdQ||'')}" aria-label="Search standards">
 <div class="chips scroll"><button class="chip btnchip${!cat?' on':''}" data-act="stdcat" data-v="">All</button>${cats.map(c=>`<button class="chip btnchip${cat===c?' on':''}" data-act="stdcat" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div>
 <div class="stdl">${list.map(s=>{const pl=s[3]==='all'?D.PLANTS:D.PLANTS.filter(p=>s[3].split(' ').includes(p.id));return `<div class="stdi"><b>${esc(s[0])}</b> <small class="muted">${esc(s[2])}</small><div>${esc(s[1])}</div><p class="muted sm">${esc(s[4])}</p><div class="chips">${pl.map(p=>`<button class="chip btnchip" data-act="plant" data-v="${p.id}">${p.code}</button>`).join('')}</div></div>`;}).join('')||'<p class="muted">No match.</p>'}</div>`;};

P.train=()=>{const done=Object.values(S.train);const ok=done.filter(x=>x).length;
 return `<h2>Training & scenarios</h2><p class="muted">Each scenario injects a real upset into the running plant, raises the alarm and asks for your decision. Feedback cites the governing standard.</p>
 <div class="tiles"><div class="tile"><small>Attempted</small><b>${done.length}/${D.SCEN.length}</b></div><div class="tile"><small>Correct</small><b>${ok}</b></div><div class="tile"><small>Score</small><b>${done.length?fx(ok/done.length*100,0)+'%':'—'}</b></div></div>
 <div class="btns"><button class="btn pri" data-act="tour">Start guided tour</button></div>
 <div class="sec"><h4>Scenarios</h4>${D.SCEN.map(sc=>{const r=S.train[sc.id];return `<div class="scen"><div><span class="chip ${sc.type==='Safety'?'bad':sc.type==='Quality'?'warn':''}">${sc.type}</span> <b>${esc(sc.title)}</b><br><small class="muted">${sc.st} · ${esc(ST[sc.st].def.n)}</small></div><div>${r==null?'':r?'<span class="state ok">Passed</span>':'<span class="state bad">Missed</span>'} <button class="btn sm" data-act="scen" data-v="${sc.id}">${r==null?'Start':'Retry'}</button></div></div>`;}).join('')}</div>
 <div class="sec"><h4>Also try</h4><ul class="list"><li>Lock out a machine: select it, then Lockout / tagout.</li><li>Press E-STOP, then reset — notice nothing restarts by itself.</li><li>Walk into a plant without hearing protection.</li><li>On the HDPE line, raise haul-off speed (H6) and watch the wall gauge (H5).</li><li>Issue a confined-space permit with a bad gas test.</li></ul></div>`;};

P.tools=()=>{const c=S.calc||'valve';const list=[['valve','Valve test pressures'],['flange','B16.5 flange'],['pipe','Pipe wall (B31.3 / B31.8)'],['hdpe','HDPE pipe'],['meter','Meter calibration'],['weld','Welding'],['oee','OEE & Cpk']];
 return `<h2>Engineering calculators</h2><div class="chips scroll">${list.map(([k,n])=>`<button class="chip btnchip${c===k?' on':''}" data-act="calc" data-v="${k}">${n}</button>`).join('')}</div><div id="calcBody">${S.calcs[c].form()}</div><div id="calcOut" class="calcout"></div><p class="muted sm">Simplified training calculators. Verify against the current edition before any real use.</p>`;};

function renderPanel(){const fn=P[S.tab]||(S.panelExt&&S.panelExt[S.tab])||P.plant;const pb=$('#panelBody');const html=fn();if(S._morph&&S.morph)S.morph(pb,html);else pb.innerHTML=html;S.dirtyPanel=false;if(S.tab==='tools')S.calcs[S.calc||'valve'].run();liveStation();renderTabs();}
S.renderPanel=renderPanel;

// ---------- UI tick ----------
let uiT=0;
function uiTick(){kpiTop();if(S.dirtyAlarms)renderAlarms();else if(uiT%4===2)renderAlarms();
 uiT++;if(S.dirtyPanel){const a=document.activeElement;const typing=a&&$('#panelBody').contains(a)&&(a.tagName==='INPUT'||a.tagName==='SELECT'||a.tagName==='TEXTAREA');if(!typing)renderPanel();}
 else{if(S.tab==='station')liveStation();else if(uiT%8===0&&['plant','quality','safety','ops','mat','energy','biz','people','iso'].includes(S.tab)){const a=document.activeElement;if(!(a&&$('#panelBody').contains(a)&&a.tagName!=='BUTTON')){const sc=$('#panel').scrollTop;S._morph=1;try{renderPanel();}finally{S._morph=0;}$('#panel').scrollTop=sc;}}}
 if(uiT%4===0)renderNav();
 if(S.view&&S.view.minimap&&uiT%2===0&&!document.hidden)S.view.minimap();
}

// ---------- sim loop (independent of 3D) ----------
let last=performance.now();
function loop(now){const dt=Math.min(0.1,(now-last)/1000);last=now;S.step(dt);requestAnimationFrame(loop);}
S.boot=()=>{renderTabs();renderNav();renderPanel();renderAlarms();kpiTop();setInterval(uiTick,250);requestAnimationFrame(loop);};
S.$=$;S.$$=$$;S.esc=esc;S.fx=fx;S.clamp=clamp;S.seeded=seeded;S.pick=pick;S.P=P;S.ST=ST;S.PL=PL;
})();

/* ===== Manufacturing Point — sim v2: logistics, materials, energy & emissions, people, business, ISO, catalogs ===== */
(function(){
'use strict';
const S=window.SIM,D=window.SIMDATA,ST=S.st,PL=S.plants,fx=S.fx,pick=S.pick;
const now=()=>S.day*86400+S.t;
const R=S.seeded('manufacturing-v2');const rint=(a,b)=>a+Math.floor(R()*(b-a+1));
const svc=pid=>PL[pid]&&(PL[pid].def.svc||!PL[pid].def.rate);
S.prodPlants=()=>D.PLANTS.filter(p=>p.rate>0).map(p=>p.id);
// unit weights (kg per plant unit)
const UNITKG={valve:180,flange:18,fitting:22,meter:3,hdpe:24.7,fab:900,univ:25,fast:3.5,coat:886,util:0.8,va:650,ve:400,am:2,mod:15,brg:0.12,mtl:3};
S.UNITKG=UNITKG;

// ======================= ROUTES (shared with 3D) =======================
const CROSS=[-275,-165,-55,55,165,275];
S.DC_ENTRY=[176,52];S.PY_ENTRY=[-104,318];
S.TT_LANES=[0,1,2,3,4,5,6,7].map(i=>15+i*9);S.PY_LANES=[0,1,2,3,4,5,6,7].map(i=>-330+i*30);
const HILL=[[165,100],[165,206],[150,218],[40,280],[40,290]];S.HILL=HILL;
function door(pid){const p=PL[pid].def;const [cx]=p.pos,[L]=p.size;if(p.park){const s=cx<450?1:-1;return {d:0,x:cx+s*70,dx:cx+s*(L/2+4),park:true};}let best=null;for(const x of CROSS)for(const s of [-1,1]){const dx=cx+s*(L/2+4);const d=Math.abs(x-dx)+(Math.sign(x-cx)!==s?999:0);if(!best||d<best.d)best={d,x,dx};}return best;}
S.door=door;
const PYPL=new Set(['hdpe','fab','coat','pvc','mod','pmill']);S.toPY=pid=>PYPL.has(pid);
S.route=(pid,dest)=>{const p=PL[pid].def;const [,cz]=p.pos;const b=door(pid);if(p.park){const B=D.PARK.z0;const head=[[b.dx,cz],[b.x,cz],[b.x,B]];if((dest||'DC')==='PY')return head.concat([[-450,B],[-450,100]],HILL,[[-104,290],S.PY_ENTRY]);return head.concat([[450,B],[450,23],[165,23],[165,52],S.DC_ENTRY]);}if((dest||(S.toPY(pid)?'PY':'DC'))==='PY')return [[b.dx,cz],[b.x,cz],[b.x,100]].concat(HILL,[[-104,290],S.PY_ENTRY]);
 const pts=[[b.dx,cz],[b.x,cz],[b.x,23]];if(b.x!==165)pts.push([165,23]);pts.push([165,52],S.DC_ENTRY);return pts;};
S.routeLen=pts=>{let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return L;};
S.downRoute=lane=>[[220,90],[220,100]].concat(HILL,[[S.TT_LANES[lane],290],[S.TT_LANES[lane],318]]);
S.truckRoute=(lane,py)=>{const x=py?S.PY_LANES[lane]:S.TT_LANES[lane];return [[470,400],[x,400],[x,py?372:366]];};
S.truckOut=(lane,py)=>{const x=py?S.PY_LANES[lane]:S.TT_LANES[lane];return py?[[x,372],[x,400],[-470,400]]:[[x,366],[x,384],[120,384],[120,400],[-470,400]];};
S.rmRoute=()=>[[-430,-190],[-96,-190],[-96,-170]];
S.TT_SCALE=[120,384];

// ======================= MATERIALS =======================
const RM={};S.rm=RM;S.ledger=[];S.pos=[];S._po=4100;S._lot=58000;
const dailyUse={};
S.prodPlants().forEach(pid=>{const p=PL[pid].def;const hrs=/3x8|24/.test(p.shifts||'')?24:p.shifts==='Days'?9:16;(D.BOM[pid]||[]).forEach(([id,q])=>{dailyUse[id]=(dailyUse[id]||0)+q*p.rate*hrs*0.85;});});
D.RAWMAT.forEach(r=>{const [id,name,unit,cost,,,,lead,sup,loc,uses]=r;const du=Math.max(dailyUse[id]||0,1e-6);const rop=du*(lead+2),roq=du*Math.max(7,lead);const oh=rop+roq*0.55;
 RM[id]={id,name,unit,cost,lead,sup,loc,uses,du,rop,roq,onHand:oh,used:0,usedYTD:du*330,onOrder:0,lots:[{lot:'L'+(S._lot++),heat:'H25-'+rint(1000,9999),qty:oh,recv:'D-'+rint(3,25)}]};});
const isoDate=()=>'D'+S.day;
function consume(pid,units,ord){const short=[];for(const [id,q] of (D.BOM[pid]||[])){const m=RM[id];if(!m)continue;let need=q*units;const cost=need*m.cost;if(m.onHand<need){short.push(id);need=m.onHand;}
  m.onHand-=need;m.used+=need;S.cost.mat+=cost;S.bu[pid].mat+=cost;let left=need;while(left>1e-9&&m.lots.length){const l=m.lots[0];const t=Math.min(l.qty,left);l.qty-=t;left-=t;if(ord){ord.lots=ord.lots||{};ord.lots[id]=l.heat;}if(l.qty<=1e-9)m.lots.shift();}
  S.use[pid]=S.use[pid]||{};S.use[pid][id]=(S.use[pid][id]||0)+need;}
 return short;}
S.consume=consume;S.use={};
function purchasing(){for(const m of Object.values(RM)){if(m.onHand+m.onOrder<=m.rop){const q=m.roq;m.onOrder+=q;const po={id:'PO-26-'+(S._po++),rm:m.id,qty:q,sup:m.sup,due:now()+m.lead*86400*(0.9+R()*0.2),state:'Open',val:q*m.cost};S.pos.unshift(po);S.log1('Purchasing',`${po.id} raised: ${fx(q,m.unit==='t'?1:0)} ${m.unit} ${m.name} from ${m.sup} (ROP reached)`);S.ap+=po.val;}}
 for(const po of S.pos){if(po.state==='Open'&&now()>=po.due){po.state='In transit';S.inbound.push({po,t:0,dur:S.routeLen(S.rmRoute())/9,phase:'in'});}}}
function receive(po){const m=RM[po.rm];const rej=R()<0.025;m.onOrder-=po.qty;if(rej){po.state='Rejected';const n=S.newNcr('rm','I1',`Supplier NCR — ${m.name}`,`Receiving inspection rejected ${po.id} from ${po.sup}: MTR values did not match the material specification. Lot quarantined; return to vendor and replacement PO raised.`,1);n.type='Supplier';n.req='ISO 9001 8.4.3 / EN 10204';S.sup[po.sup]&&(S.sup[po.sup].ncr++);S.qcount('rm');return;}
 const lot={lot:'L'+(S._lot++),heat:'H26-'+rint(1000,9999),qty:po.qty,recv:isoDate()};m.lots.push(lot);m.onHand+=po.qty;po.state='Received';S.log1('Receiving',`${po.id} received: ${fx(po.qty,1)} ${m.unit} ${m.name}, lot ${lot.lot} / heat ${lot.heat} — MTR verified at I1`);}
S.inbound=[];

// ======================= HANDLING UNITS & LOGISTICS =======================
S.hus=[];S._hu=200500;S.shuttles=[];S.trucks=[];S.shipments=[];S._bol=88010;S._trk=600;S.regdc={};
D.REGDC.forEach(r=>{S.regdc[r[0]]={id:r[0],city:r[1],lat:r[2],lon:r[3],staff:r[4],stockValue:rint(8,22)*1e6,inbound:0,outbound:0};});
const packOf=pid=>PL[pid].def.pack||['pallet',20];
function makeHU(pid,qty,ord){const [type]=packOf(pid);const h={id:'SSCC-'+(S._hu++),plant:pid,order:ord?ord.id:null,type,qty,kg:qty*(UNITKG[pid]||10)*(ord&&ord.per?1/ord.per:1),loc:'P:'+pid,t:now()};S.hus.push(h);return h;}
S.atPlant=pid=>S.hus.filter(h=>h.loc==='P:'+pid);S.inDC=()=>S.hus.filter(h=>h.loc==='DC');
// production hook — replaces simple allocation
S.onProduce=(pid,n)=>{const short=consume(pid,n,null);if(short.length){S.short=S.short||{};if(!S.short[pid]){S.short[pid]=short[0];S.raise('SH-'+pid,null,PL[pid].def.code,`Material shortage: ${RM[short[0]].name}`,1);S.log1('Materials',`${PL[pid].def.code} starved — ${RM[short[0]].name} out of stock`);}}
 const [,size]=packOf(pid);S.bu[pid].units+=n;
 for(const o of S.orders){if(o.plant!==pid||o.status==='Complete'||n<=0)continue;o.status='In production';const per=o.per||1;const need=Math.ceil((o.qty-o.done)/per);const take=Math.min(n,need);o.done=Math.min(o.qty,o.done+take*per);n-=take;o.packAcc=(o.packAcc||0)+take;
  if(!o.lots){consume(pid,0,o);}while(o.packAcc>=size||(o.done>=o.qty&&o.packAcc>0)){const q=Math.min(size,o.packAcc);makeHU(pid,q,o);o.packAcc-=q;o.hus=(o.hus||0)+1;}
  if(o.done>=o.qty){o.status='Complete';o.ship='Awaiting pickup';o.doneDay=S.day;S.log1('Order',`${o.id} produced — ${fx(o.qty,0)} × ${o.name}`);S.toast(`${o.id} produced — moving to the DC`,'ok');S.dirtyPanel=true;}}
 if(n>0){PL[pid].stockAcc=(PL[pid].stockAcc||0)+n;while(PL[pid].stockAcc>=size){makeHU(pid,size,null);PL[pid].stockAcc-=size;}}};
// clear shortages when stock returns
function checkShort(){if(!S.short)return;for(const pid of Object.keys(S.short)){const id=S.short[pid];if(RM[id]&&RM[id].onHand>RM[id].rop*0.3){delete S.short[pid];S.clear('SH-'+pid);S.log1('Materials',`${PL[pid].def.code} restarted — ${RM[id].name} replenished`);}}}
// shuttles (plant -> DC or covered pipe yard)
for(let i=0;i<6;i++)S.shuttles.push({id:'YT-0'+(i+1),state:'idle',pid:null,t:0,dur:1,load:[],route:null,dest:'DC'});
const SPD=11;
function dispatchShuttles(dt){for(const sh of S.shuttles){
 if(sh.state==='idle'){let best=null,bs=0;for(const pid of S.prodPlants()){const hs=S.atPlant(pid).filter(h=>!h.claim);if(!hs.length)continue;const old=now()-Math.min(...hs.map(h=>h.t));const score=hs.length*10+old/60;if(score>bs){bs=score;best=pid;}}
  if(best&&(bs>=20||S.atPlant(best).length>=2)){sh.state='toPlant';sh.pid=best;sh.dest=S.toPY(best)?'PY':'DC';sh.route=S.route(best,sh.dest);sh.dur=S.routeLen(sh.route)/SPD;sh.t=0;S.atPlant(best).filter(h=>!h.claim).slice(0,sh.dest==='PY'?4:6).forEach(h=>h.claim=sh.id);}}
 else{sh.t+=dt;if(sh.t<sh.dur)continue;sh.t=0;
  if(sh.state==='toPlant'){sh.state='load';sh.dur=8;}
  else if(sh.state==='load'){sh.load=S.hus.filter(h=>h.claim===sh.id&&h.loc==='P:'+sh.pid);sh.load.forEach(h=>h.loc='SH:'+sh.id);sh.state='toDest';sh.dur=S.routeLen(sh.route)/SPD;S.diesel+=S.routeLen(sh.route)*2/1000*0.35;}
  else if(sh.state==='toDest'){sh.state='unload';sh.dur=8;}
  else if(sh.state==='unload'){const L=sh.dest;sh.load.forEach(h=>{h.loc=L;h.claim=null;h.tdc=now();const o=S.orders.find(x=>x.id===h.order);if(o&&o.status==='Complete'&&S.hus.filter(x=>x.order===o.id).every(x=>x.loc===L))o.ship=L==='PY'?'In pipe yard':'In DC';});
   S.log1('Logistics',`${sh.id} delivered ${sh.load.length} HU from ${PL[sh.pid].def.code} to ${L==='PY'?'the covered pipe yard':'DC1 goods-in'}`);sh.load=[];sh.state='back';sh.dur=S.routeLen(sh.route)/SPD;S.dcIn+=1;}
  else if(sh.state==='back'){sh.state='idle';sh.pid=null;}}}}
S.inPY=()=>S.hus.filter(h=>h.loc==='PY');
// yard tractors (DC -> truck terminal down the hill)
S.yard=[];for(let i=0;i<3;i++)S.yard.push({id:'YT-1'+(i+1),state:'idle',t:0,dur:1,job:null,load:[]});S.downJobs=[];
function runYard(dt){for(const y of S.yard){if(y.state==='idle'){const j=S.downJobs.find(j=>!j.taken);if(j){j.taken=y.id;y.job=j;y.state='up';y.t=0;y.dur=S.routeLen(S.downRoute(j.lane))/SPD;}continue;}
 y.t+=dt;if(y.t<y.dur)continue;y.t=0;const j=y.job;
 if(y.state==='up'){y.state='load';y.dur=10;}
 else if(y.state==='load'){y.load=j.hus.filter(h=>h.loc==='DC');y.load.forEach(h=>h.loc='YT:'+y.id);y.state='down';y.dur=S.routeLen(S.downRoute(j.lane))/SPD;S.diesel+=0.5;}
 else if(y.state==='down'){y.state='drop';y.dur=10;}
 else if(y.state==='drop'){y.load.forEach(h=>h.loc='TS:'+j.truck);y.load=[];if(j.hus.every(h=>h.loc==='TS:'+j.truck)){j.done=true;S.downJobs=S.downJobs.filter(x=>x!==j);}else j.taken=null;y.job=null;y.state='idle';}}}
// outbound trucks — pick up at the terminal (DC loads) or the pipe yard (pipe loads)
const busy=py=>S.trucks.filter(t=>t.state!=='gone'&&t.py===py).map(t=>t.lane);
function planShipments(){if(S.cat&&S.cat.noTrucks)return;if(S.trucks.filter(t=>t.state!=='gone').length>=8)return;
 for(const py of [false,true]){const where=py?'PY':'DC';const ready=S.orders.filter(o=>o.status==='Complete'&&o.ship===(py?'In pipe yard':'In DC'));const loose=S.hus.filter(h=>h.loc===where&&!h.order&&!h.claim);if(!ready.length&&loose.length<(py?12:30))continue;
  const lane=[0,1,2,3,4,5,6,7].find(i=>!busy(py).includes(i));if(lane==null)continue;
  let load=[],cust=null,orders=[];
  if(ready.length){cust=ready[0].cust;for(const o of ready.filter(x=>x.cust===cust)){const h=S.hus.filter(x=>x.order===o.id&&x.loc===where);if(load.reduce((a,x)=>a+x.kg,0)+h.reduce((a,x)=>a+x.kg,0)>22000&&load.length)break;load=load.concat(h);orders.push(o);}}
  else{const reg=pick(D.REGDC);cust='Transfer to '+reg[0]+' '+reg[1];load=loose.slice(0,py?8:14);}
  if(!load.length)continue;
  const t={id:'TRK-'+(S._trk++),carrier:pick(D.CARRIERS),lane,py,state:'inbound',t:0,dur:S.routeLen(S.truckRoute(lane,py))/SPD,load,cust,orders:orders.map(o=>o.id),bol:'BOL-'+(S._bol++),kg:load.reduce((a,h)=>a+h.kg,0)};
  load.forEach(h=>h.claim=t.id);orders.forEach(o=>o.ship='Truck booked');S.trucks.push(t);if(!py)S.downJobs.push({truck:t.id,lane,hus:load.slice()});
  S.log1('Logistics',`${t.bol}: ${t.carrier} ${t.id} booked to ${py?'pipe-yard lane':'terminal lane'} ${lane+1} for ${cust} (${load.length} HU, ${fx(t.kg/1000,1)} t)`);}}
function runTrucks(dt){for(const t of S.trucks){if(t.state==='gone')continue;t.t+=dt;if(t.t<t.dur)continue;t.t=0;
 if(t.state==='inbound'){t.state='waiting';t.dur=2;t.orders.forEach(id=>{const o=S.orders.find(x=>x.id===id);if(o)o.ship='Truck waiting';});}
 else if(t.state==='waiting'){const ready=t.py?t.load.every(h=>h.loc==='PY'):t.load.every(h=>h.loc==='TS:'+t.id);if(ready){t.state='loading';t.dur=14+t.load.length*2;t.orders.forEach(id=>{const o=S.orders.find(x=>x.id===id);if(o)o.ship='Loading';});}else t.dur=2;}
 else if(t.state==='loading'){t.load.forEach(h=>h.loc='TR:'+t.id);t.state='weigh';t.dur=S.routeLen(S.truckOut(t.lane,t.py).slice(0,3))/SPD+5;const gvw=14500+t.kg;ST.TT2&&(ST.TT2.tags[0].pv=gvw*2.2046);}
 else if(t.state==='weigh'){t.state='outbound';t.dur=S.routeLen(S.truckOut(t.lane,t.py))/SPD;S.diesel+=2.5;
  const sh={bol:t.bol,truck:t.id,carrier:t.carrier,cust:t.cust,hus:t.load.length,kg:t.kg,orders:t.orders.slice(),day:S.day,t:S.stamp(),eta:S.day+1+Math.floor(R()*3),state:'In transit',onTime:R()>0.04,from:t.py?'Pipe yard':'Truck terminal'};S.shipments.unshift(sh);
  t.orders.forEach(id=>{const o=S.orders.find(x=>x.id===id);if(!o)return;o.ship='In transit';o.bol=t.bol;const val=(o.price||D.FAMPRICE[o.fam]||100)*o.qty;o.value=val;S.invoice(o,val);});
  if(!t.orders.length){const r=t.cust.split(' ')[2];if(S.regdc[r]){S.regdc[r].inbound+=1;S.regdc[r].stockValue+=t.load.reduce((a,h)=>a+h.qty*(D.FAMPRICE[S.famOf(h.plant)]||50)*0.7,0);}}
  S.log1('Shipping',`${t.bol} departed ${sh.from}: ${t.carrier} ${t.id} → ${t.cust}, ${t.load.length} HU, ${fx(t.kg/1000,1)} t (49 CFR 393 securement checked)`);S.toast(`${t.bol} shipped to ${t.cust}`,'ok');}
 else if(t.state==='outbound'){t.state='gone';t.load.forEach(h=>h.loc='GONE');S.hus=S.hus.filter(h=>h.loc!=='GONE'||now()-h.t<86400);}}
 S.trucks=S.trucks.filter(t=>t.state!=='gone'||S.trucks.indexOf(t)>S.trucks.length-8);}
function deliveries(){for(const sh of S.shipments){if(sh.state==='In transit'&&S.day>=sh.eta){sh.state='Delivered';sh.orders.forEach(id=>{const o=S.orders.find(x=>x.id===id);if(o){o.ship='Delivered';o.delivered=S.day;}});const c=S.custMap[sh.cust];if(c){c.deliveries++;if(!sh.onTime)c.late++;}}}}
S.famOf=pid=>(D.FAMILIES.find(f=>f.plant===pid)||{}).id;
// raw material inbound trucks (visual + receiving)
function runInbound(dt){for(const ib of S.inbound){ib.t+=dt;if(ib.phase==='in'&&ib.t>=ib.dur){ib.phase='unload';ib.t=0;ib.dur=12;}else if(ib.phase==='unload'&&ib.t>=ib.dur){receive(ib.po);ib.phase='out';ib.t=0;ib.dur=S.routeLen(S.rmRoute())/9;}else if(ib.phase==='out'&&ib.t>=ib.dur)ib.phase='gone';}S.inbound=S.inbound.filter(i=>i.phase!=='gone');}
// manual (player-driven) transfers
S.pickHU=pid=>{const h=S.atPlant(pid).find(x=>!x.claim);if(!h)return null;h.loc='VEH';h.claim='player';return h;};
S.dropHU=(h,where)=>{if(!h)return false;if(where==='DC'){h.loc='DC';h.claim=null;h.tdc=now();S.log1('Logistics',`${h.id} delivered to DC1 by forklift (player)`);S.toast(`${h.id} delivered to DC1`,'ok');return true;}h.loc='P:'+h.plant;h.claim=null;return true;};

// ======================= ENERGY & EMISSIONS =======================
S.en={kW:0,gasNm3h:0,kWh:0,gas:0,water:0,co2s1:0,co2s2:0,nox:0,voc:0,pm:0,solarKWh:0,solarKW:0,cost:0,prof:new Array(24).fill(0),byPlant:{},ytdKWh:131.6e6,ytdGas:8.9e6,ytdS1:18200,ytdS2:48700};S.diesel=0;
function energy(dt){let kw=0,gas=0;const by={};for(const s of Object.values(ST)){const run=S.vis(s.id)==='RUN';const base=D.KW[s.def.k]||10;const k=s.def.k==='office'?base:run?base:base*0.25;kw+=k;by[s.plant]=(by[s.plant]||0)+k;if(run&&D.GAS[s.id])gas+=D.GAS[s.id];}
 D.PLANTS.forEach(p=>{const b=p.bld==='outdoor'||p.bld==='canopy'?40:p.bld==='office'?D.BASEKW.office*(p.id==='hq'?3:1):p.bld==='warehouse'?D.BASEKW.warehouse:p.lab?D.BASEKW.lab:D.BASEKW.hall;kw+=b;by[p.id]=(by[p.id]||0)+b;});
 const c=S.clock();const camp=Object.entries(D.BASEKW.campus).reduce((a,[k,v])=>a+(k.includes('night')?(c.hh<6||c.hh>19?v:0):v),0);kw+=camp;
 const sol=Math.max(0,Math.sin(Math.PI*(c.hh-6)/12))*2400*(c.hh>6&&c.hh<18?1:0);const e=S.en;e.solarKW=sol;e.kW=kw;e.gasNm3h=gas;e.byPlant=by;
 const h=dt/3600;const own=S.ownGenKW?S.ownGenKW():0;e.ownKW=own;const grid=Math.max(0,kw-sol-own)*h;e.kWh+=kw*h;e.solarKWh+=sol*h;e.gas+=gas*h;e.water+=(kw/1000)*0.9*h;e.co2s2+=grid*D.EF.kWh;e.co2s1+=gas*h*D.EF.gasNm3;e.nox+=gas*h*D.EF.noxGasG/1000;
 e.prof[c.h]=kw;const ec=grid*D.PRICE.elec+gas*h*D.PRICE.gas;e.cost+=ec;S.cost.energy+=ec;D.PLANTS.forEach(p=>{if(S.bu[p.id])S.bu[p.id].energy+=(by[p.id]||0)*h*D.PRICE.elec;});}
S.vocFromPaint=()=>(RM.RM19?RM.RM19.used*D.EF.vocPerL:0);

// ======================= PEOPLE =======================
const shiftOf=h=>h>=6&&h<14?0:h>=14&&h<22?1:2;
S.onShift=pid=>{const H=D.HEAD[pid];if(!H)return 0;const c=S.clock();const day=c.hh>=8&&c.hh<17;return H[shiftOf(c.hh)]+(day?H[3]:0);};
S.headTotal=()=>Object.values(D.HEAD).reduce((a,h)=>a+h.reduce((x,y)=>x+y,0),0)+D.REGDC.reduce((a,r)=>a+r[4],0);
const nm=i=>{const r=S.seeded('emp'+i);return D.FIRST[Math.floor(r()*D.FIRST.length)]+' '+D.LAST[Math.floor(r()*D.LAST.length)];};S.nameOf=nm;
S.exec=[['Chief Executive Officer','CEO'],['Chief Operating Officer','COO'],['Chief Financial Officer','CFO'],['Chief Commercial Officer','CCO'],['VP Quality, Health, Safety & Environment','VP QHSE'],['VP Human Resources','VP HR'],['VP Engineering & Technology','VP Eng'],['VP Supply Chain & Logistics','VP SCM']].map((r,i)=>({title:r[0],abbr:r[1],name:nm(9000+i)}));
const ROLE_MIX=[['Operator',0.56,31],['Skilled trades (machinist / welder / technician)',0.16,38],['Maintenance technician',0.09,37],['Quality inspector',0.07,36],['Team lead',0.07,40],['Material handler',0.05,29]];
S.roster=pid=>{const H=D.HEAD[pid];if(!H)return [];const p=PL[pid]?PL[pid].def:{name:pid};let id=0;const list=[];const base=(D.PLANTS.findIndex(x=>x.id===pid)+1)*1000;
 const push=(role,shift,wage,sup)=>list.push({id:base+id,name:nm(base+id++),role,shift,wage,sup});
 const mgr=pid==='hq'?'Chief Operating Officer':pid==='so'?'Chief Commercial Officer':'Plant / area manager';push(pid==='hq'?'Corporate staff lead':mgr,'Day',75,null);
 if(H[3]){const day=H[3]-1;const dr=pid==='hq'?[['Finance & accounting',38],['Human resources',22],['Marketing',18],['IT / OT',26],['Legal & compliance',10],['Supply chain & purchasing',34],['Corporate engineering',40],['Corporate HSE',12],['Corporate quality',11],['Facilities',10],['Executive office',8]]:pid==='so'?[['Inside sales',18],['Key-account management',14],['Estimating & quoting',16],['Customer service',14],['Technical sales',12]]:[['Engineers (process / quality)',Math.ceil(day*0.4)],['Planners & schedulers',Math.ceil(day*0.2)],['HSE coordinator',1],['Administration',Math.max(1,day-Math.ceil(day*0.4)-Math.ceil(day*0.2)-1)]];
  dr.forEach(([r,n])=>{for(let i=0;i<n&&list.length<1+H[3];i++)push(r,'Day',r.includes('Engineer')||r.includes('engineering')?58:44,list[0].id);});}
 ['A','B','C'].forEach((sh,si)=>{const n=H[si];if(!n)return;push('Shift supervisor',sh,48,list[0].id);const supId=list[list.length-1].id;let left=n-1;for(const [r,f,w] of ROLE_MIX){const k=r==='Operator'?left-Math.round((n-1)*(1-f)):Math.round((n-1)*f);for(let i=0;i<k&&left>0;i++,left--)push(r,sh,w,supId);}while(left-->0)push('Operator',sh,31,supId);});
 return list;};
S.laborRate=()=>{let c=0;for(const pid of Object.keys(D.HEAD)){const H=D.HEAD[pid];c+=S.onShift(pid)*(pid==='hq'||pid==='so'?52:37);}return c;}; // $/h loaded
S.hr={turnover:11.8,absent:3.1,overtime:6.4,training:94,reqs:[['Welder (ISO 9606-1 / ASME IX)','P6 Pipe fab',4],['NDT technician Level 2 (UT/PAUT)','Inspection & NDE',2],['CNC machinist','P1 Valves',3],['Maintenance electrician','Site',2],['Extrusion operator','P5 HDPE',2],['Heat-treat technician (CQI-9)','P8 Fasteners',1],['Account manager — Gulf Coast','Sales',1],['Cost accountant','Finance',1],['Metal AM engineer','P11 3D printing',1]],
 certs:[['Welder qualifications (ISO 9606-1 / ASME IX) due in 30 days',12],['NDT certifications (ISO 9712 / SNT-TC-1A) due',4],['Forklift operator evaluations (OSHA 1910.178) due',9],['Crane operator certifications (ASME B30.2) due',3],['First-aid / CPR refreshers due',14],['Confined-space entrant training due',5]]};

// ======================= BUSINESS =======================
const BUY=0.85;
const BU_YTD={valve:118,flange:54,fitting:47,meter:82,hdpe:61,fab:69,univ:29,fast:34,coat:41,util:57,va:23,ve:19,am:8,mod:16,brg:21,mtl:12};
const COGSR={valve:0.71,flange:0.74,fitting:0.75,meter:0.69,hdpe:0.78,fab:0.76,univ:0.73,fast:0.72,coat:0.77,util:0.7,va:0.66,ve:0.62,am:0.64,mod:0.71,brg:0.68,mtl:0.55};
S.bu={};D.PLANTS.forEach(p=>{S.bu[p.id]={rev:0,mat:0,labor:0,energy:0,units:0,ytdRev:(BU_YTD[p.id]||0)*1e6*BUY,cogsR:COGSR[p.id]||0.7};});
S.months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'].map((m,i)=>({m,rev:Object.values(BU_YTD).reduce((a,b)=>a+b,0)*1e6*BUY/11*(0.9+0.2*Math.sin(i/1.8)+R()*0.05)}));
S.cost={mat:0,labor:0,energy:0,overhead:0};S.ar=[];S.ap=4.8e6;S.cash=38.5e6;S.dcIn=0;
S.invoice=(o,val)=>{const c=S.custMap[o.cust];const terms=c?c.terms:45;S.ar.push({inv:'INV-'+(26000+S.ar.length),cust:o.cust,val,day:S.day,due:S.day+terms,paid:false});S.bu[o.plant].rev+=val;if(c){c.mtd+=val;}S.revMTD+=val;};
S.revMTD=0;
function accrue(dt){const h=dt/3600;const l=S.laborRate()*h;S.cost.labor+=l;D.PLANTS.forEach(p=>{if(S.bu[p.id])S.bu[p.id].labor+=S.onShift(p.id)*37*h;});S.cost.overhead+=(2.35e6/30/24)*h; // depreciation, insurance, rent, SG&A fixed
 for(const a of S.ar){if(!a.paid&&S.day>=a.due-2+Math.floor(R()*6)){a.paid=true;S.cash+=a.val;}}}
S.customers.push('Gulf Coast Energy Partners','Prairie Natural Gas','Metro Water & Sewer District','Cascade EPC Contractors','Summit Power Cooperative','Riverbend Municipal Utilities','Atlas LNG Terminal','Westline Pipeline Co.','Northern Plains Distributors');
const SEG=['Pipeline operator','Water utility','Electric utility','Gas utility','Refinery','Public works','Petrochemical','Energy EPC','Gas utility','EPC contractor','Electric co-op','Municipal utility','LNG','Pipeline operator','PVF distributor'];
const REG=['DC2','DC1','DC5','DC4','DC2','DC1','DC2','DC2','DC3','DC5','DC3','DC4','DC2','DC3','DC1'];
S.custList=S.customers.map((n,i)=>({name:n,seg:SEG[i%SEG.length],dc:REG[i%REG.length],am:nm(5000+i),terms:[30,45,60][i%3],ytd:(8+R()*42)*1e6,mtd:0,csat:Math.round(78+R()*18),nps:Math.round(18+R()*50),complaints:0,deliveries:0,late:0,limit:(5+R()*20)*1e6}));
S.custMap={};S.custList.forEach(c=>S.custMap[c.name]=c);
S.opps=[];const STAGES=[['Lead',0.1],['Qualified',0.25],['Proposal',0.45],['Negotiation',0.7],['Verbal award',0.9]];
for(let i=0;i<26;i++){const f=pick(D.FAMILIES);const st=STAGES[Math.floor(R()*STAGES.length)];const c=pick(S.custList);S.opps.push({id:'OPP-'+(4400+i),cust:c.name,prod:f.name,plant:f.plant,val:Math.round((0.05+R()*R()*4.5)*1e6),stage:st[0],p:st[1],close:'D'+(S.day+rint(5,90)),owner:c.am});}
S.campaigns=[['Gas-utility EFV & riser webinar series','Webinar',38000,412,96,31,6],['Water utility hydrant & valve replacement','Direct mail + digital',52000,268,74,22,4],['Refinery turnaround valve repair (VE center)','Account-based marketing',64000,95,41,18,5],['Gulf Coast PVF trade show booth','Trade show',145000,860,190,48,9],['Coated line pipe — pipeline operators','Paid search',29000,520,88,20,3],['Smart meter & AMI testing services','LinkedIn',22000,310,64,15,2],['3D-printed obsolete spares','Content + case studies',18000,240,58,12,3],['Fastener & bolting kits (PCC-1) distributor program','Distributor co-op',41000,180,52,26,7]]
 .map(r=>({name:r[0],ch:r[1],spend:r[2],leads:r[3],mql:r[4],sql:r[5],won:r[6]}));
S.complaints=[];
[['Copperline Refining','valve','Gate valve seat leakage at site hydrotest (2 of 24)','Product','D6 — permanent corrective action'],['Harbor City Water Authority','hdpe','PE pipe ovality above limit on 3 coils','Product','D8 — closed'],['Bluewater Gas Distribution','meter','Meter index fogging after cold snap','Product','D4 — root cause'],['Northgate Midstream','fab','Spool late by 6 days','Delivery','D7 — prevent recurrence'],
 ['Eastfield Petrochemical','flange','Missing EN 10204 3.1 certificates with shipment','Documentation','D8 — closed'],['Tri-County Public Works','univ','Hydrant paint chipped in transit','Transport damage','D5 — corrective action selected'],['Sierra Power & Light','meter','Smart meter comms dropouts on firmware 4.2','Product','D3 — containment'],['Prairie Natural Gas','util','EF coupler barcode unreadable on 1 carton','Labelling','D8 — closed'],
 ['Gulf Coast Energy Partners','coat','Coating holiday found in field (1 joint)','Product','D4 — root cause'],['Metro Water & Sewer District','util','Curb stops delivered without NSF 61 marking','Marking','D6 — permanent corrective action'],['Westline Pipeline Co.','mod','Induction bend angle out by 1.2°','Product','D2 — problem described'],['Atlas LNG Terminal','ve','Cryogenic test report missing helium leak data','Documentation','D7 — prevent recurrence']]
 .forEach((r,i)=>{S.complaints.push({id:'CC-26-'+(110+i),cust:r[0],plant:r[1],desc:r[2],cat:r[3],d8:r[4],day:S.day-rint(1,40),sev:pick(['Minor','Major','Minor'])});if(S.custMap[r[0]])S.custMap[r[0]].complaints++;});
S.sup={};D.RAWMAT.forEach(r=>{if(!S.sup[r[8]])S.sup[r[8]]={name:r[8],ppm:Math.round(R()*R()*2400),otd:Math.round(86+R()*13),ncr:Math.floor(R()*4)};});
Object.values(S.sup).forEach(s=>s.rating=s.ppm<500&&s.otd>=95?'A':s.ppm<1500&&s.otd>=90?'B':'C');
S.targets={oee:0.85,fpy:0.985,otif:0.95,trir:1.0,ncrppm:500,csat:85,nps:40,dso:45,turns:6,scrap:0.015};
S.dailyTarget=pid=>{const p=PL[pid].def;const hrs=/3x8|24/.test(p.shifts||'')?24:p.shifts&&p.shifts.includes('2x10')?20:16;return p.rate*hrs*0.85;};

// ======================= NCR SEEDS (all plants & areas) =======================
const NCRS=[['valve','V1','Product','Shrinkage porosity in bonnet castings','ASTM A216 / MSS SP-55','Radiography of 3 bonnets from heat H26-2231 shows shrinkage beyond MSS SP-55 reference.','Heat quarantined; 100 % RT on remaining bonnets','Riser size inadequate after pattern change (MOC not followed)','Repair per qualified procedure & re-RT; 2 scrapped','Pattern redesign with solidification simulation; MOC training',3,2],
 ['valve','V6','Product','Seat leakage above API 598 limit on 6" gate valves','API 598 Table 6','2 of 24 valves leaked 18 drops/min (limit 12).','Lot held; 100 % retest','Wedge lapping time reduced on night shift','Rework: re-lap wedges, retest','Lapping time locked in work instruction; layered audit',4,2],
 ['flange','F3','Process','Finish-forge temperature below 850 °C on 14 flanges','ASTM A105 / internal WI','Pyrometer log shows 812–840 °C on lot L4471.','Lot held','Transfer delay due to manipulator fault','Normalize again and test hardness/impact','Interlock press cycle on billet temperature',4,14],
 ['flange','F7','Product','Bolt-circle out of tolerance','ASME B16.5 tolerance ± 1.5 mm','NPS 8 Class 300 flanges measured BC +2.1 mm on CMM.','Stop line, 100 % gauge','Fixture locating pin worn','Scrap 6 flanges','Pin replaced; fixture added to PM plan (ISO 55001)',4,6],
 ['fitting','T8','Product','Elbow extrados wall below 87.5 % of nominal','ASME B16.9','UT map 84 % at extrados on 12" STD elbows.','Quarantine lot','Push speed increased beyond qualified window','Scrap','Speed limit in PLC recipe',4,3],
 ['meter','M5','Calibration','Bell prover temperature compensation drift','ISO/IEC 17025 6.4 / OIML R137','Lab 23 °C vs 20 °C reference; corrections not applied for 2 h.','Results since last good check suspect','HVAC set-point changed by contractor','Re-test 340 meters','Lab temperature alarm to SCADA',3,340],
 ['meter','M2','Product','Solder voids above IPC-A-610 Class 2','IPC-A-610','X-ray shows voiding > 25 % on QFN thermal pads.','AOI program tightened','Stencil aperture reduced on revision B','Rework 120 boards','Stencil revision approval step added',2,120],
 ['hdpe','H5','Product','Minimum wall below e(min) at 6 o\'clock','ISO 4427-2','27.9 mm vs 28.6 mm min on 315 SDR 11.','Cut out 24 m','Melt sag — melt temperature high','Scrap 24 m (regrind)','Melt temperature limit lowered; die centring check each start-up',2,24],
 ['fab','S6','Product','Rejectable porosity on RT, weld W-17','ASME B31.3 Table 341.3.2','Cluster porosity on root pass.','Repair + progressive examination','Shielding gas flow low (leaking hose)','Repair & re-RT; 2 extra welds RT\'d — acceptable','Gas flow monitored by weld controller',3,1],
 ['fab','S4','Process','Heat input above qualified range','ASME BPVC IX QW-409.1','2.1 kJ/mm on impact-tested WPS (max 1.5).','Welds identified','Travel speed encoder slipping','Engineering evaluation: cut-out and re-weld 3 joints','Encoder added to PM; heat-input alarm',4,3],
 ['univ','U7','Product','Powder-coat adhesion failure (cross-cut 3)','ISO 2409','Cross-cut classification 3 on enclosure lot.','Lot held','Pretreatment bath conductivity out of range','Strip & recoat 40 enclosures','Bath titration twice per shift',2,40],
 ['fast','B4','Product','Decarburization on M16 studs','ASTM F2328','Partial decarburization 0.12 mm (limit 0.075 mm).','Lot held','Furnace carbon potential low (probe failure)','Scrap lot','Redundant carbon probe; CQI-9 re-assessment',4,1200],
 ['fast','B5','Product','Zinc thickness below 5 µm','ISO 4042','Average 3.8 µm on hex bolts lot.','Hold','Rectifier current drift','Re-plate','Rectifier added to calibration register',2,800],
 ['coat','C7','Product','Holidays at 25 kV on 2 joints','ISO 21809-1','2 holidays per joint (limit 0).','Joints held','Low PE melt temperature at start-up','Repair per ISO 21809-1 patch procedure','Start-up checklist',3,2],
 ['coat','C4','Process','Soluble salts above 20 mg/m²','ISO 8502-9','Measured 34 mg/m² on pipe from coastal storage.','Stop coating on lot','Raw pipe stored near salt spray','Pre-wash with acid wash; re-blast','Raw pipe storage relocated; salt test added at receiving',3,40],
 ['util','G2','Product','Coil resistance out of range','ASTM F1055 / internal spec','1.31 Ω (spec 1.14–1.26) on 63 mm couplers.','100 % test','Wrong wire gauge loaded','Scrap 300 couplers','Wire spool barcode check',3,300],
 ['util','G7','Product','Mg anode potential less negative than spec','ASTM B843','−1.62 V CSE (spec ≤ −1.70 V).','Lot held','Alloy contamination from returned scrap','Re-melt with new ingot','Scrap segregation',3,140],
 ['ic','I1','Supplier','MTR does not match heat stamp','EN 10204 / ISO 9001 8.4','A105 bar heat 4421 vs MTR 4412.','Lot quarantined in NCR cage','Supplier clerical error','Return to vendor','Supplier corrective action request (SCAR)',3,1],
 ['ic','I3','Calibration','UT calibration block missing traceability','ISO 10012 / ISO/IEC 17025 6.5','Block certificate expired.','Inspections since last valid cert reviewed','Certificate not tracked in register','Re-certify block; re-inspect 12 parts','Blocks added to calibration register',2,12],
 ['dc','D6','Transport','Load shift damaged 3 crates','49 CFR 393 Subpart I','Insufficient tie-downs on flatbed.','Customer notified; crates replaced','Driver used 4 straps (required 6)','Replace product','Securement checklist with photo before release',3,3],
 ['dc','D2','Inventory','Rack beam impact — overloaded bay','EN 15635','Beam deflection > L/200 in bay 14.','Bay unloaded & tagged red','Forklift impact not reported','Beam replaced by rack supplier','Impact reporting training; rack guards',2,1],
 ['rm','R3','Environmental','Secondary containment below 110 %','ISO 14001 8.1 / SPCC','New IBC exceeded bund capacity.','IBC moved','Change not assessed (MOC)','None (no release)','MOC for storage changes',3,1],
 ['va','A5','Product','Stroke time above datasheet','Customer datasheet / ISA-75.25','Close stroke 17 s (max 15 s).','Package held','Undersized exhaust port on solenoid','Fit quick-exhaust valve','Design review checklist updated',2,1],
 ['ve','E7','Product','Helium leakage above BS 6364 limit','BS 6364','Seat leak 55 ml/min at −196 °C.','Valve held','Seat insert material cold-flow','Replace seat with PCTFE; retest','Material selection guide updated',3,1],
 ['am','Y8','Product','Lack-of-fusion porosity in Ti-6Al-4V build','ISO/ASTM 52904','CT shows pores up to 380 µm (limit 150).','Build quarantined','Recoater blade damage','Scrap build','Blade inspection every build',4,8],
 ['mod','N2','Product','Flattening above 8 % on cold bends','ASME B31.3 332.2.1','11 % on NPS 4 bends.','Hold','Worn mandrel','Scrap 5 bends','Mandrel wear gauge',3,5],
 ['brg','W8','Product','Vibration above limit on 6205-2RS','ISO 15242-2','140 µm/s (limit 120).','100 % test','Grinding chatter (wheel unbalanced)','Scrap 2,300 bearings','Wheel balancing on each dress',3,2300],
 ['mtl','L4','Calibration','Water bench scale out of tolerance','ISO/IEC 17025 6.4 / ISO 4064-2','Check weight error 0.12 % (limit 0.05 %).','Bench removed from service','Load cell drift','Re-test 96 meters','Daily check-weight verification',3,96],
 ['qa','Q2','Calibration','Charpy specimen temperature out of ± 1 °C','ASTM E23','Transfer time 8 s (max 5 s).','Re-test','New technician not trained','Re-test 9 specimens','Competence check (ISO 17025 6.2)',2,9],
 ['hq','X7','System','Internal audit programme behind schedule','ISO 9001 9.2 / ISO 19011','3 of 22 audits overdue.','Auditors reassigned','Auditor resignations','—','Train 4 additional auditors',2,0],
 ['so','K1','System','Contract review missed special NDE requirement','ISO 9001 8.2.3','Customer spec required 100 % UT; order entered as standard.','Order held','Checklist did not capture customer specs','—','Contract-review checklist revised',3,0],
 ['fast','LIB','Engineering','Screw-pack hex bolts M10/M12 match DIN 933, not ISO 4017','ISO 4017 / DIN 933','Automated model check: across flats 17 / 19 mm vs ISO 4017 16 / 18 mm.','Catalog items flagged','Library models drawn to superseded DIN 933 dimensions','Use-as-is for DIN orders; re-model for ISO orders','Library review against current ISO editions',2,0],
 ['univ','LIB','Engineering','Helical gear models built on transverse module','ISO 53 / ISO 21771','Tip diameter 27.0 mm vs 27.85 mm expected for mn = 1.5, β = 15°.','Catalog items flagged','Generator used mt = mn','Re-model before production use','Design check rule added',2,0],
 ['flange','LIB','Engineering','DIN PN16 flat gasket models undersized vs EN 1514-1 IBC','EN 1514-1','Model OD 4–6 mm below reference values.','Catalog items flagged','Reference table mismatch (verify edition / type)','Hold for engineering confirmation','Verify against the current EN 1514-1 edition',1,0]];
NCRS.slice().reverse().forEach((r,i)=>{const n={id:'NCR-26-'+(S._ncr++),t:'D'+(S.day-rint(0,35)),ts:now()-rint(1,35)*86400,plant:r[0],st:r[1],title:r[3],desc:r[5],qty:r[11],status:Math.min(4,Math.floor(R()*5)),type:r[2],req:r[4],contain:r[6],root:r[7],disp:r[8],capa:r[9],sev:r[10],cost:Math.round((r[11]||1)*(UNITKG[r[0]]||10)*(4+R()*10)+R()*3000)};if(n.status<2){n.root='';}if(n.status<3){n.disp='';}S.ncrs.push(n);});
S.qcount=pid=>{};
S.ncrStats=()=>{const by={};S.ncrs.forEach(n=>{const b=by[n.plant]=by[n.plant]||{open:0,closed:0,cost:0,n:0};b.n++;b.cost+=n.cost||0;n.status<4?b.open++:b.closed++;});return by;};

// ======================= ISO COMPLIANCE =======================
const ISO=[
 ['ISO 9001:2015','Quality',[['4.1–4.4','Context, interested parties, scope and process map'],['5.2','Quality policy communicated'],['6.1','Risks and opportunities addressed'],['6.2','Quality objectives measured'],['7.1.5','Monitoring & measuring resources calibrated'],['7.2','Competence of personnel'],['7.5','Documented information controlled'],['8.2.3','Contract review'],['8.4','Control of external providers'],['8.5.1','Controlled production conditions'],['8.5.2','Identification and traceability'],['8.5.4','Preservation'],['8.6','Release of products'],['8.7','Control of nonconforming outputs'],['9.1.2','Customer satisfaction'],['9.2','Internal audit'],['9.3','Management review'],['10.2','Nonconformity & corrective action']]],
 ['ISO 14001:2015','Environment',[['5.2','Environmental policy'],['6.1.2','Environmental aspects & significance'],['6.1.3','Compliance obligations (permits)'],['6.2','Environmental objectives'],['8.1','Operational control incl. life-cycle'],['8.2','Emergency preparedness & response'],['9.1.1','Monitoring & measurement'],['9.1.2','Evaluation of compliance'],['10.2','Nonconformity & corrective action']]],
 ['ISO 45001:2018','Health & safety',[['5.4','Consultation & participation of workers'],['6.1.2','Hazard identification & risk assessment'],['6.1.3','Legal requirements'],['8.1.2','Eliminating hazards — hierarchy of controls'],['8.1.3','Management of change'],['8.1.4','Procurement & contractors'],['8.2','Emergency preparedness'],['9.1','Performance monitoring'],['10.2','Incidents & corrective action']]],
 ['ISO 50001:2018','Energy',[['6.3','Energy review & significant energy uses'],['6.4','Energy performance indicators'],['6.5','Energy baseline'],['6.6','Data collection plan'],['8.1','Operational control of SEUs'],['8.3','Energy-efficient procurement']]],
 ['ISO/IEC 17025:2017','Laboratories',[['6.2','Personnel competence'],['6.4','Equipment'],['6.5','Metrological traceability'],['7.2','Method validation'],['7.6','Measurement uncertainty'],['7.7','Ensuring validity (PT / ILC)'],['7.8','Reporting results']]],
 ['ISO 3834-2','Welding',[['7','Review of requirements & technical review'],['8','Welding coordination (ISO 14731)'],['9','Welder & operator qualification (ISO 9606)'],['10','WPS / WPQR (ISO 15614)'],['14','Inspection & testing'],['15','Nonconformity'],['16','Calibration'],['17','Identification & traceability']]],
 ['ISO 10012:2003','Measurement',[['7.1','Metrological confirmation'],['7.2','Measurement processes'],['7.3','Measurement uncertainty & traceability']]],
 ['ISO 55001:2014','Assets',[['6.2','Asset management objectives'],['8.1','Operational planning (PM)'],['9.1','Monitoring (MTBF / MTTR)']]],
 ['ISO 14064-1:2018','GHG',[['5','GHG inventory boundaries'],['6','Quantification (Scope 1 & 2)'],['9','GHG report']]],
 ['ISO 28000:2022','Supply-chain security',[['6.1','Security risk assessment'],['8.1','Operational control (seals, gate)']]]
];
S.ISO=ISO;
S.isoEval=()=>{const over=S.cal.filter(c=>c.dueIn<0).length;const openOld=S.ncrs.filter(n=>n.status<4&&now()-n.ts>30*86400).length;const oos=S.stationList().filter(s=>s.tags.some(S.oos)).length;const csat=S.custList.reduce((a,c)=>a+c.csat,0)/S.custList.length;
 const supC=Object.values(S.sup).filter(s=>s.rating==='C').length;const permits=S.permits.filter(p=>p.active).length;const loto=S.stationList().filter(s=>s.loto&&!s.loto.auto).length;
 const st=(ok,warn)=>ok?'ok':warn?'due':'gap';
 const R={'ISO 9001:2015':{'7.1.5':[st(!over,over<=1),over?`${over} instrument(s) overdue`:'All instruments within interval'],'8.4':[st(!supC,supC<=1),`${supC} supplier(s) rated C — SCAR open`],'8.5.1':[st(oos===0,oos<4),`${oos} station(s) with a tag outside spec`],'8.7':[st(openOld===0,openOld<3),`${S.ncrs.filter(n=>n.status<4).length} open NCRs, ${openOld} older than 30 days`],'9.1.2':[st(csat>=S.targets.csat,csat>=80),`CSAT ${fx(csat,0)} % (target ${S.targets.csat} %)`],'9.2':['due','19 of 22 audits complete this cycle'],'10.2':[st(true),'CAPA effectiveness verified on closed NCRs']},
  'ISO 14001:2015':{'6.1.3':['ok','Title V air, NPDES stormwater, RCRA generator permits current'],'8.1':[st(S.en.nox<900,true),`NOx today ${fx(S.en.nox,0)} kg (permit 1,200 kg/day)`],'9.1.1':['ok','Stack, wastewater and waste data logged daily']},
  'ISO 45001:2018':{'8.1.2':[st(S.safety.violations===0,S.safety.violations<3),`${S.safety.violations} PPE violation(s) recorded this session`],'8.2':['ok','Drills on schedule; muster points per area'],'9.1':['ok',`${S.safety.ltiFree} days without lost-time injury`]},
  'ISO 50001:2018':{'6.4':['ok',`Site load ${fx(S.en.kW/1000,1)} MW; EnPIs tracked per plant`],'8.1':[st(true),'SEU idle-shutdown rules active']},
  'ISO/IEC 17025:2017':{'6.4':[st(!over,over<=1),'Equipment calibration status from the register'],'7.7':['ok','Proficiency testing round passed (simulated)']}};
 return ISO.map(([std,area,cl])=>{const r=R[std]||{};const rows=cl.map(([c,t])=>{const v=r[c]||['ok','Evidence on file (simulated)'];return {c,t,s:v[0],e:v[1]};});const ok=rows.filter(x=>x.s==='ok').length;return {std,area,rows,pct:ok/rows.length};});};
// station-level ISO steps
const ASPECT={melt:'Air emissions (PM, NOx) via baghouse; slag & sand recycled',furnace:'Combustion NOx & CO₂; burner tuning per ISO 50001',press:'Hydraulic oil leaks; drip trays',blast:'Dust to baghouse; spent abrasive recycled',booth:'VOC from coatings; filters disposed as hazardous waste',plating:'Wastewater (zinc, acids) to WWTP; sludge as hazardous waste',cnc:'Coolant recycled, swarf segregated & sold',extruder:'Plastic regrind returned to process',imm:'Sprues & runners reground',coatline:'Powder overspray recovered',wrap:'PE purge recycled',weld:'Fume extraction; wire spools recycled',xray:'Digital imaging — no film chemicals',lab:'Test water reused; samples recycled',test:'Hydrotest water reused, discharged after pH check',office:'Paper & e-waste recycling',dock:'Diesel idling limited (no-idle zone)',pipeyard:'Stormwater runoff to oil separator',chemstore:'Bunded storage ≥ 110 %, spill kits',am:'Metal powder recycled; argon consumption',bender:'Induction energy; quench water recycled',saw:'Coolant & chips recycled',laser:'Fume filtration',diecast:'Aluminium returns re-melted',smt:'Solder dross recycled; ESD packaging reused',header:'Wire-drawing lubricant recovered',wiredraw:'Acid & phosphate sludge to licensed disposal',quench:'Quench water recirculated',grinder:'Grinding swarf briquetted & recycled',loop:'Test gas recovered (no venting)'};
S.isoSteps=id=>{const s=ST[id],d=s.def,k=d.k;const calDue=S.cal.find(c=>c.st===id);const openN=S.ncrs.filter(n=>n.st===id&&n.status<4).length;const out=[];
 out.push(['ISO 9001','8.5.1',`Work instruction WI-${id}-01 at point of use; set points per recipe`,s.tags.some(S.oos)?'gap':'ok',s.tags.some(S.oos)?'Tag outside spec now':'All tags in spec']);
 out.push(['ISO 9001','7.1.5',`Measuring equipment calibrated (ISO 10012)${calDue?' — '+calDue.id:''}`,calDue&&calDue.dueIn<0?'gap':calDue&&calDue.dueIn<14?'due':'ok',calDue?(calDue.dueIn<0?`Overdue ${-calDue.dueIn} d`:`Due in ${calDue.dueIn} d`):'Gauges on site register']);
 out.push(['ISO 9001','8.5.2','Lot / heat traceability label carried to next operation','ok','Lot ID on traveller']);
 out.push(['ISO 9001','8.7','Rejects segregated to red bin, NCR raised',openN?'due':'ok',openN?`${openN} open NCR(s) for this station`:'No open NCRs']);
 out.push(['ISO 9001','7.2','Operators qualified on skills matrix','ok','Skills matrix current']);
 out.push(['ISO 14001','6.1.2',ASPECT[k]||'Energy use and general waste segregation','ok','Aspect in register; controls in place']);
 out.push(['ISO 45001','6.1.2 / 8.1.2',`Hazards: ${d.hz.slice(0,2).join('; ')} — engineering controls + ${d.ppe.length?'PPE':'admin controls'}`,s.loto&&!s.loto.auto?'ok':'ok','Risk assessment RA-'+id]);
 if(D.ENERGY[k])out.push(['ISO 45001','8.1.2',`LOTO procedure LOTO-${id} covers ${D.ENERGY[k].length} energy sources`,'ok','OSHA 1910.147 annual review done']);
 if((D.KW[k]||0)>=150||D.GAS[id])out.push(['ISO 50001','6.3 / 6.4',`Significant energy use: ${D.KW[k]||0} kW${D.GAS[id]?` + ${D.GAS[id]} Nm³/h gas`:''}; idle shutdown`,'ok','EnPI kWh per unit tracked']);
 if(/lab|tensile|charpy|oes|hardlab|prover|loop|rack/.test(k))out.push(['ISO/IEC 17025','6.5 / 7.6','Traceable references and uncertainty budget','ok','Uncertainty budget on file']);
 if(/weld/.test(k)||d.std.some(x=>/IX|3834|1104/.test(x)))out.push(['ISO 3834-2','9 / 10','Welders qualified (ISO 9606 / ASME IX); WPS at station','ok','WPQ records current']);
 out.push(['ISO 55001','8.1','Preventive maintenance on schedule',s.fault?'due':'ok',s.fault?'Unplanned failure — review PM':'PM compliance 96 %']);
 return out;};
S.audits=[];{const areas=D.PLANTS.map(p=>p.id);const stds=['ISO 9001','ISO 14001','ISO 45001','ISO 50001','ISO/IEC 17025','ISO 3834-2'];for(let i=0;i<22;i++){const a=areas[i%areas.length];S.audits.push({id:'IA-26-'+(i+1),area:a,std:stds[i%stds.length],day:S.day-60+i*4,auditor:nm(7000+i),state:i<19?'Complete':'Planned',maj:i<19&&R()<0.1?1:0,min:i<19?Math.floor(R()*3):0,ofi:i<19?Math.floor(R()*4):0});}}
S.runAudit=pid=>{const p=PL[pid].def;const ev=S.isoEval();const gaps=[];p.stations.forEach(s=>S.isoSteps(s.id).forEach(r=>{if(r[3]!=='ok')gaps.push([s.id].concat(r));}));
 const a={id:'IA-26-'+(S.audits.length+1),area:pid,std:'Integrated (9001/14001/45001/50001)',day:S.day,auditor:nm(7100+S.audits.length),state:'Complete',maj:gaps.filter(g=>g[4]==='gap').length?1:0,min:gaps.filter(g=>g[4]==='gap').length,ofi:gaps.filter(g=>g[4]==='due').length};S.audits.push(a);
 gaps.filter(g=>g[4]==='gap').slice(0,3).forEach(g=>{const n=S.newNcr(pid,g[0],`Audit finding — ${g[1]} ${g[2]}`,`${g[3]}: ${g[5]}`,0);n.type='System';n.req=`${g[1]} ${g[2]}`;});
 S.log1('Audit',`${a.id} at ${p.code}: ${a.maj} major, ${a.min} minor, ${a.ofi} OFI`);return a;};
S.aspects=[['Air emissions — foundry & forging furnaces','P1, P2, P8, P13','Air quality','High',4,4,'Baghouse, low-NOx burners, stack testing'],['VOC from paint & coating lines','P1, P6, P7, P9','Air quality','High',4,3,'High-solids coatings, booth filters, VOC log'],['Process wastewater (plating, pickling)','P8, P12','Water','High',4,3,'On-site WWTP, pH & metals monitoring'],
 ['Hazardous waste (sludge, spent solvents, filters)','All','Land','Medium',3,3,'Licensed hauler, manifests (RCRA)'],['Electricity consumption','All','Climate / resources','High',3,5,'ISO 50001 programme, 2.4 MW solar'],['Natural gas combustion','P1, P2, P3, P8, P13','Climate','High',3,5,'Recuperative burners, scheduling'],
 ['Metal scrap & swarf','All machining','Resources','Positive',2,5,'Segregated, sold for recycling'],['Plastic scrap','P5, P10','Resources','Low',2,4,'Regrind in closed loop'],['Stormwater runoff from yards','DC, RM, P9','Water','Medium',3,3,'Oil separators, covered storage'],['Noise at fence line','P2, P8','Community','Low',2,3,'Night-time limits, enclosures'],
 ['Diesel from trucks & yard vehicles','DC, RM','Air / climate','Medium',3,4,'No-idle policy, route optimization'],['Refrigerant & SF₆ (substation)','Utilities','Climate','Low',4,1,'Leak checks, certified technicians']];
S.legal=[['Clean Air Act Title V operating permit','Air emissions','Current','Annual compliance certification'],['NPDES industrial stormwater permit','Stormwater','Current','Quarterly visual monitoring'],['RCRA large-quantity generator','Hazardous waste','Current','Biennial report'],['EPCRA Tier II / TRI','Chemical inventory','Current','Annual filing'],['OSHA 29 CFR 1910 (general industry)','Worker safety','Current','Continuous'],['49 CFR 393 (cargo securement)','Transport','Current','Every load'],['49 CFR 192 (customer gas systems)','Product compliance','Current','Design reviews'],['NFPA 13/20/22/25 fire protection','Fire','Current','Inspection & testing per NFPA 25'],['State boiler & pressure vessel act','Pressure vessels','Current','Annual inspection'],['SPCC plan (40 CFR 112)','Oil storage','Current','5-year review']];

// ======================= CATALOGS =======================
S.lib=null;S.catalog={};
function buildCatalogs(){for(const pid of Object.keys(D.CATGEN)){const p=PL[pid].def;let items=[];if(S.lib){for(const [pl,pack,re,max] of D.CATLIB){if(pl!==pid)continue;let k=0;for(const m of S.lib){if(m.pack!==pack||!re.test(m.name))continue;if(k>=max)break;items.push({pid,pn:m.name.toUpperCase().replace(/[^A-Z0-9]+/g,'-').slice(0,22),name:m.title,std:m.std.join(' / '),mat:m.mat,size:'',rating:'',wt:+(m.mass/1000).toFixed(3),price:Math.max(1,Math.round(m.mass/1000*(m.dens>6?14:m.dens>2?22:9)+2)),lead:5,type:'lib',lib:m.id,meta:m});k++;}}}
 const gen=D.CATGEN[pid]();for(const g of gen){if(items.length>=100)break;items.push(g);}items.slice(0,100).forEach((x,i)=>x.sku=`${p.code}-${String(i+1).padStart(3,'0')}`);S.catalog[pid]=items.slice(0,100);}}
buildCatalogs();S.buildCatalogs=buildCatalogs;
S.loadLib=async()=>{if(S.lib)return S.lib;if(S._libP)return S._libP;S._libP=(async()=>{const buf=await S.fetchPacked('assets/catalog.gz.bin');const txt=await S.gunzipText(buf);S.lib=JSON.parse(txt);buildCatalogs();S.dirtyPanel=true;return S.lib;})();return S._libP;};
S.gunzip=async buf=>{if(typeof DecompressionStream==='undefined')throw new Error('This browser cannot decompress the model packs');const ds=new DecompressionStream('gzip');const st=new Blob([buf]).stream().pipeThrough(ds);return await new Response(st).arrayBuffer();};
S.fetchPacked=async url=>{const r=await fetch(url);if(!r.ok)throw new Error(url+' '+r.status);return await r.arrayBuffer();};
S.gunzipText=async buf=>new TextDecoder().decode(await S.gunzip(buf));
S.packs={};S.loadPack=pack=>{if(S.packs[pack])return S.packs[pack];S.packs[pack]=(async()=>{const b=await S.gunzip(await S.fetchPacked('assets/'+pack+'.gz.bin'));const dv=new DataView(b);const jl=dv.getUint32(4,true);const head=JSON.parse(new TextDecoder().decode(new Uint8Array(b,8,jl)));return {buf:b,base:8+jl,head};})();return S.packs[pack];};
S.orderSku=(sku,qty)=>{const pid=sku.pid;const fam=(D.FAMILIES.find(f=>f.plant===pid)||{}).id||'gate';const per=sku.type==='lib'?(sku.meta&&sku.meta.per)||1:(pid==='hdpe'&&sku.type==='pipe'?1/12:1);const o=S.newOrder({fam,size:sku.size||sku.sku,rating:sku.rating||'',mat:sku.mat,qty,cust:S.customers[0],insp:'Standard',cert:'EN 10204 3.1',days:Math.max(3,sku.lead||7)});o.name=sku.name;o.std=sku.std;o.sku=sku.sku;o.per=pid==='hdpe'&&sku.type==='pipe'?1/12:sku.type==='lib'?Math.max(1,(sku.meta&&sku.meta.per)||1):1;o.price=sku.price;o.plant=pid;S.log1('Order',`${o.id} released: ${qty} × ${sku.sku} ${sku.name}`);S.toast(`${o.id} released to ${PL[pid].def.short}`,'ok');S.dirtyPanel=true;return o;};

// ======================= WATCH-BUILD MODE =======================
S.watch=null;
S.startWatch=sku=>{const r=D.ROUTE[sku.pid]||[];S.watch={sku,ops:r,i:0,t:0,dur:7,done:false};S.log1('Watch',`Following ${sku.sku} ${sku.name} through ${PL[sku.pid].def.code}`);if(S.view&&S.view.watchStep)S.view.watchStep();S.renderWatch&&S.renderWatch();};
S.stopWatch=()=>{S.watch=null;if(S.view&&S.view.watchEnd)S.view.watchEnd();S.renderWatch&&S.renderWatch();};
S.watchNext=d=>{const w=S.watch;if(!w)return;w.i=Math.max(0,Math.min(w.ops.length,w.i+(d||1)));w.t=0;if(w.i>=w.ops.length){w.done=true;}if(S.view&&S.view.watchStep)S.view.watchStep();S.renderWatch&&S.renderWatch();};

// ======================= DERIVED TAGS & STEPPING =======================
S.derive=dt=>{const q=ST.I8;if(q){const open=S.ncrs.filter(n=>n.status<4);q.tags[0].pv=open.reduce((a,n)=>a+Math.min(n.qty||1,5),0);q.tags[1].pv=open.length?Math.round((now()-Math.min(...open.map(n=>n.ts)))/86400):0;}
 const sh=S.shipments.slice(0,40);if(ST.D8&&sh.length)ST.D8.tags[0].pv=100*sh.filter(s=>s.onTime).length/sh.length;
 if(ST.D1)ST.D1.tags[0].pv=25+S.inDC().length*0.15+Math.random()*3;if(ST.D2)ST.D2.tags[1].pv=Math.min(99,40+S.inDC().length*0.6);
 if(ST.X2)ST.X2.tags[0].pv=S.dso();if(ST.K2){ST.K2.tags[0].pv=S.custList.reduce((a,c)=>a+c.csat,0)/S.custList.length;}
 energy(dt);accrue(dt);};
S.dso=()=>{const open=S.ar.filter(a=>!a.paid).reduce((a,x)=>a+x.val,0)+42e6;const daily=(S.months.reduce((a,m)=>a+m.rev,0)/334);return open/daily;};
let pAcc=0;
S.vstep=vdt=>{if(!vdt)return;dispatchShuttles(vdt);runYard(vdt);runTrucks(vdt);runInbound(vdt);if(S.vhook)S.vhook(vdt);if(S.watch&&!S.watch.done){S.watch.t+=vdt/Math.max(1,Math.min(S.speed,3))*1;if(S.watch.t>=S.watch.dur){S.watchNext(1);}}};
setInterval(()=>{if(!S.speed)return;purchasing();planShipments();deliveries();checkShort();},1000);
S.inventoryValue=()=>{const rmv=Object.values(RM).reduce((a,m)=>a+m.onHand*m.cost,0);const fg=S.hus.filter(h=>h.loc!=='GONE').reduce((a,h)=>a+h.qty*(D.FAMPRICE[S.famOf(h.plant)]||40)*0.7*(PL[h.plant].def.id==='hdpe'?0.08:1),0);return {rm:rmv,fg,reg:Object.values(S.regdc).reduce((a,r)=>a+r.stockValue,0)};};
})();

/* ===== Manufacturing Point — sim v3: staffing, continuous ops, Make Something!, ISO 9001:2026 guide, audit, courses, work-a-shift, PPE cart ===== */
(function(){
'use strict';
const S=window.SIM,D=window.SIMDATA,ST=S.st,PL=S.plants,fx=S.fx,esc=S.esc;
const now=()=>S.day*86400+S.t;const R=S.seeded('kestrel-v3');const rint=(a,b)=>a+Math.floor(R()*(b-a+1));
const def=pid=>PL[pid]&&PL[pid].def;const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
Object.assign(S.UNITKG,{pmill:1100,evc:1,eva:2600,eng:900,veh:5000,svc:1,lum:1040,pvc:18,hw:5,prs:0.8,drl:0.3,wwk:25,gls:0.25});
{const dc={};S.divOf=pid=>dc[pid]||(dc[pid]=(D.COMPANY.divs.find(d=>d[3].includes(pid))||['corp'])[0]);}
// ---------------- economics for new plants ----------------
const COGS={up:0.45,mid:0.7,ref:0.88,gu:0.62,wt:0.55,ww:0.6,pg:0.72,td:0.5,lum:0.78,cem:0.68,con:0.82,pvc:0.74,hw:0.7,prs:0.72,drl:0.6,wwk:0.76,gls:0.74};
const hrs=p=>/3x8|24|2x12/.test(p.shifts||'')?24:/2x10/.test(p.shifts||'')?20:p.shifts==='Days'?9:16;
D.PLANTS.forEach(p=>{const b=S.bu[p.id];if(!b||b.ytdRev||!p.rate)return;const price=p.cont?(D.CONTPRICE[p.id]||50):(D.FAMPRICE[S.famOf(p.id)]||50);b.ytdRev=p.rate*hrs(p)*334*0.88*price;b.cogsR=COGS[p.id]||0.72;});
S.contOut={};S.en.co2proc=0;
// ---------------- staffing (pause menu) ----------------
S.staff={};Object.keys(D.HEAD).forEach(k=>S.staff[k]=D.HEAD[k].slice());S.mgr={};D.PLANTS.forEach(p=>S.mgr[p.id]=1);
S.exec.push({title:'Chief Information Officer',abbr:'CIO',name:S.nameOf(9100)});S.execOn=S.exec.map(()=>true);
S.divHeads=D.COMPANY.divs.map((d,i)=>({div:d[0],title:d[2],name:S.nameOf(9200+i),on:true}));
const si=()=>{const h=S.clock().hh;return h>=6&&h<14?0:h>=14&&h<22?1:2;};
S.onShift=pid=>{const H=S.staff[pid];if(!H)return 0;const h=S.clock().hh;return H[si()]+(h>=8&&h<17?H[3]:0);};
S.staffFactor=pid=>{const H=S.staff[pid],P=D.HEAD[pid];if(!H||!P)return 1;const i=si();const plan=P[i]||P[3],have=P[i]?H[i]:H[3];if(!plan)return 1;let f=Math.min(1.1,have/plan);if(!S.mgr[pid])f*=0.9;const dv=S._allHeads?0:S.divHeads.find(d=>d.div===S.divOf(pid));if(dv&&!dv.on)f*=0.95;if(!S.execOn[0])f*=0.97;return Math.max(0,f);};
S.headNow=()=>Object.values(S.staff).reduce((a,h)=>a+h.reduce((x,y)=>x+y,0),0)+Object.values(S.mgr).filter(Boolean).length+S.execOn.filter(Boolean).length+S.divHeads.filter(d=>d.on).length;
S.headPlan=()=>Object.values(D.HEAD).reduce((a,h)=>a+h.reduce((x,y)=>x+y,0),0)+D.PLANTS.length+S.exec.length+S.divHeads.length;
S.fireAll=()=>{Object.keys(S.staff).forEach(k=>S.staff[k]=[0,0,0,0]);Object.keys(S.mgr).forEach(k=>S.mgr[k]=0);S.execOn=S.execOn.map(()=>false);S.divHeads.forEach(d=>d.on=false);S.log1('HR','Entire workforce terminated from the pause menu. All plants, utilities and offices are unstaffed.');S.toast('Everyone has been let go — every site is now idle','bad');S.dirtyPanel=true;};
S.rehireAll=()=>{Object.keys(D.HEAD).forEach(k=>S.staff[k]=D.HEAD[k].slice());Object.keys(S.mgr).forEach(k=>S.mgr[k]=1);S.execOn=S.execOn.map(()=>true);S.divHeads.forEach(d=>d.on=true);S.log1('HR','Workforce restored to plan');S.toast('Staffing restored to the approved plan','ok');S.dirtyPanel=true;};
S.setStaff=(pid,i,v)=>{if(!S.staff[pid])S.staff[pid]=[0,0,0,0];S.staff[pid][i]=Math.max(0,Math.min(999,Math.round(v)||0));S.dirtyPanel=true;};
S.scaleStaff=(pids,f)=>{pids.forEach(pid=>{const P=D.HEAD[pid];if(P)S.staff[pid]=P.map(x=>Math.round(x*f));});S.dirtyPanel=true;};
const vis0=S.vis;const visRaw=id=>{const v=vis0(id);if(v==='RUN'&&S.staffFactor(ST[id].plant)<=0.001)return 'IDLE';return v;};S._vc=Object.create(null);S._vt=0;S.visFlush=()=>{S._vc=Object.create(null);S._vt=performance.now();};S.vis=id=>{const t=performance.now();if(t-S._vt>100||t<S._vt){S._vc=Object.create(null);S._vt=t;}const c=S._vc[id];if(c!==undefined)return c;return S._vc[id]=visRaw(id);};
// production hook: staffing scale, continuous operations, process CO2
const prod0=S.onProduce;
S.onProduce=(pid,n)=>{const f=S.staffFactor(pid);let m=Math.floor(n*f+Math.random()*(n*f%1));if(m<=0)return;const d=def(pid);
 if(D.PROCCO2[pid])S.en.co2proc+=m*D.PROCCO2[pid];
 if(d.cont){S.consume(pid,m,null);const v=m*(D.CONTPRICE[pid]||0);S.bu[pid].rev+=v;S.bu[pid].units+=m;S.revMTD+=v;S.contOut[pid]=(S.contOut[pid]||0)+m;return;}
 prod0(pid,m);};
S.ownGenKW=()=>{let k=0;['PG2','PG4'].forEach(id=>{if(ST[id]&&S.vis(id)==='RUN')k+=ST[id].tags[0].pv*1000;});if(ST.PG7)k+=Math.max(0,ST.PG7.tags[0].pv)*1000*(S.clock().hh>6&&S.clock().hh<19?1:0);if(ST.PG8&&S.vis('PG8')==='RUN')k+=Math.max(0,ST.PG8.tags[1].pv)*1000;return k;};
// internal value chain (flows per hour, for the energy panel)
S.chain=()=>{const r=p=>def(p)&&S.vis(def(p).stations[0].id)==='RUN'?def(p).rate*S.staffFactor(p):0;return [['UP → Refinery','Crude oil',r('up'),'bbl/h'],['UP → Midstream','Associated gas',r('up')*1.2,'Mscf/h'],['Midstream → Gas utility','Residue gas',r('mid')*0.35,'MMscf/h'],['Midstream → Power plant','Fuel gas',r('pg')*5.67/1035*1000,'Mscf/h'],['Power plant → T&D','Electricity',r('pg'),'MWh/h'],['T&D → Campus','Electricity',S.en.kW/1000,'MWh/h'],['Cement → Concrete','Cement',r('con')*0.32,'t/h'],['Sawmill → Woodworking','Lumber',r('wwk')*0.03,'MBF/h'],['Water plant → Campus','Potable water',0.03,'MG/h'],['Campus → Wastewater','Sewage',0.025,'MG/h']];};

// ---------------- MAKE SOMETHING! ----------------
const PIPEISH=new Set(['pipe','joint','spool','bend','lumber']);
const MODS={cut:['Cut to length',[['N1','Cut to length on CNC tube laser / cold saw',8,'Length ± 1 mm']]],thread:['Thread ends (NPT / API)',[['N4','Cut threads and check with L1 ring gauge',6,'L1 gauge ± 1 turn']]],bend:['Bend (cold or induction)',[['N2','Rotary-draw bend to radius',8,'Flattening ≤ 8 %, wall thinning']]],groove:['Roll groove',[['N5','Roll-groove ends',3,'Groove diameter']]],
 fbe:['FBE / 3LPE coating',[['C4','Blast to Sa 2½ and check salts',12,'ISO 8501-1 / ISO 8502-9'],['C5','Induction heat and apply FBE',10,'DFT 350–500 µm'],['C7','Quench and holiday test',6,'Zero holidays']]],galv:['Galvanize / zinc finish',[['N7','Clean, pickle and zinc coat',45,'ASTM A123 coating mass']]],
 act:['Automate (actuator, controls & FAT)',[['A1','Size actuator from valve torque',20,'Torque × safety factor'],['A3','Mount bracket, coupling & actuator',40,'Alignment'],['A4','Pneumatic & electrical hook-up',60,'Tubing leak check'],['A5','Stroke & torque test',30,'Stroke time'],['A8','FAT with dossier',60,'IEC 62381 FAT signed']]],
 eng:['Engineering modification (VE center)',[['E1','Design review & B16.34 calculation',120,'Design verification'],['E5','Convert / modify',180,'Drawing match'],['E6','Re-test hydrostatic & seat',60,'API 598']]],
 face:['Re-face / machine',[['N6','Machine & drill to drawing',25,'Position ± 1.5 mm']]],ht:['ISPM 15 heat treatment',[['LM8','Heat-treat to 56 °C core for 30 min and stamp',60,'Core temperature log']]],
 crate:['Export crate (ISPM 15)',[['WK5','Build export crate',40,'ASTM D6039'],['WK8','Heat-treat and IPPC stamp',45,'ISPM 15']]]};
S.MODS=MODS;
S.makeOpts=sku=>{const p=sku.pid,t=sku.type;const o=[];if(def(p).cont||t==='flow')return o;
 if(['fab','coat','mod'].includes(p)||t==='joint'||t==='spool')o.push('cut','thread','bend','groove','fbe','galv');
 else if(p==='hdpe'||p==='pvc')o.push('cut');
 if(['valve','ve','va'].includes(p))o.push('act','eng');if(['flange','fitting','prs'].includes(p))o.push('face','galv');if(['fast','hw'].includes(p))o.push('galv');if(p==='lum')o.push('ht');
 if(!['lum','wwk'].includes(p)&&(S.UNITKG[p]||10)>20)o.push('crate');return [...new Set(o)];};
const rmStation=m=>!m?'R4':/resin|powder|chemical|glycol|amine|odorant|hypochlorite|alum|polymer|admix|paint|finish|stabilizer|soda|gas/i.test(m.name)?'R3':/bar|pipe|coil|plate|scrap|rod|billet|steel|wire/i.test(m.name)?'R2':'R4';
const INTERNAL={con:'cem',wwk:'lum'};
const packSt=pid=>{const st=def(pid).stations;const k=st.find(s=>/pack|crating/.test(s.k))||st[st.length-1];return k.id;};
const testsFor=(pid,route)=>{const ids=new Set(def(pid).stations.map(s=>s.id).concat(route.map(r=>r[0])));const t=D.TESTS.filter(x=>x[6].split(' ').some(w=>ids.has(w)));return (t.length?t:D.TESTS.filter(x=>x[2]==='Metrology')).slice(0,5);};
const storeRule=(pid,type)=>{const fam=(D.FAMILIES.find(f=>f.plant===pid)||{}).name||'';const m=D.WHSTORE.find(w=>new RegExp(w[0].split(/[ (&,]/)[0],'i').test(fam+' '+type+' '+def(pid).name))||D.WHSTORE[0];return m;};
S.destinations=()=>S.custList.map(c=>({name:c.name,kind:'Customer',seg:c.seg,dc:c.dc})).concat(D.REGDC.map(r=>({name:`Manufacturing DC ${r[0]} ${r[1]}`,kind:'Distributor / regional DC',dc:r[0]})));
const CONTDEL={up:['Pipeline (LACT) to the refinery tank farm','RF1'],mid:['Transmission pipeline to the city gate and the power plant','GU1'],ref:['Truck rack loading to customer terminals','RF8'],gu:['Distribution mains and service line to the customer meter','GU8'],wt:['Distribution mains to the customer tap','WT7'],ww:['Treated effluent to the river outfall / reuse line','WW7'],pg:['345 kV tie to the switchyard','TD1'],td:['13.8 kV feeder to the customer AMI meter','TD8'],cem:['Bulk tanker down the hill to the customer','TT2'],con:['Mixer truck to the jobsite','CC8']};
S.makeBuild=(sku,qty,mods,dest)=>{const pid=sku.pid,d=def(pid);const cont=d.cont||sku.type==='flow';const ph=[];const route=D.ROUTE[pid]||d.stations.map(s=>[s.id,s.n,10,(s.t[0]||[])[1]||'Visual']);
 const bom=D.BOM[pid]||[];
 if(bom.length&&!cont){const m=S.rm[bom[0][0]];const lot=m&&m.lots[0];const src=INTERNAL[pid];ph.push({k:'rm',title:src?`Transfer ${m.name} from ${def(src).short}`:'Issue raw material from stores',where:src?def(src).stations[def(src).stations.length-1].id:rmStation(m),move:'fork',mins:25,
  txt:`${m.name}: ${fx(bom[0][1]*qty,bom[0][1]*qty<10?2:0)} ${m.unit} issued first-in-first-out from lot ${lot?lot.lot:'—'} (heat / batch ${lot?lot.heat:'—'}). ${bom.length>1?'Also: '+bom.slice(1).map(b=>S.rm[b[0]]?S.rm[b[0]].name:b[0]).join(', ')+'.':''}`,checks:['Material certificate matched to the PO at receiving (ISO 9001 8.4.3)','Lot label scanned to the traveller (8.5.2)'],cost:bom.reduce((a,[id,q])=>a+(S.rm[id]?S.rm[id].cost*q*qty:0),0)});}
 else if(cont){ph.push({k:'rm',title:'Inputs',where:route[0][0],move:'none',mins:5,txt:bom.length?`Inputs per unit: ${bom.map(([id,q])=>`${q} ${S.rm[id]?S.rm[id].unit+' '+S.rm[id].name:id}`).join('; ')}.`:'Feed from upstream operations.',checks:['Feed quality monitored on line'],cost:bom.reduce((a,[id,q])=>a+(S.rm[id]?S.rm[id].cost*q*qty:0),0)});}
 route.forEach(r=>{const s=ST[r[0]];ph.push({k:'op',title:r[1],where:r[0],move:'walk',mins:r[2]*(cont?1:Math.max(1,Math.sqrt(qty))),fin:r[4],txt:s?s.def.d:'',checks:[r[3]].concat(s?s.def.std.slice(0,2).map(x=>'Standard: '+x):[]),tags:s?s.tags.slice(0,2):[]});});
 (mods||[]).forEach(mk=>{const M=MODS[mk];if(!M)return;M[1].forEach(r=>ph.push({k:'mod',title:`${M[0]} — ${r[1]}`,where:r[0],move:'fork',mins:r[2],txt:ST[r[0]]?ST[r[0]].def.d:'',checks:[r[3]]}));});
 const tests=testsFor(pid,route);
 if(!cont){const insp=['valve','flange','fitting','fab','coat','mod','ve','va','prs','drl','am','brg'].includes(pid)?'I6':packSt(pid);
  ph.push({k:'test',title:'Inspection & test before release',where:insp,move:'fork',mins:30,txt:`Tests for this item: ${tests.map(t=>t[1]).join('; ')}.`,tests,checks:['Results reviewed and signed by an authorized inspector (ISO 9001 8.6)']});
  ph.push({k:'cert',title:'Release & certificate',where:insp,move:'none',mins:10,txt:`Release note and ${/steel|forg|cast|alloy|A10|A21|A35|X\d\d/i.test(sku.mat)?'EN 10204 3.1 inspection certificate':'certificate of conformance'} issued against ${sku.std}.`,checks:['Certificate matches heat / lot and order']});
  const sr=storeRule(pid,sku.type);ph.push({k:'pack',title:'Pack & preserve',where:packSt(pid),move:'walk',mins:15,txt:`${sr[2]}.`,checks:[`Reference: ${sr[4]}`,'SSCC label applied (GS1)']});
  const py=S.toPY(pid)||PIPEISH.has(sku.type)&&pid!=='lum';
  ph.push({k:'move',title:py?'Shuttle to the covered pipe yard':'Shuttle to the distribution center',where:py?'PY2':'D1',move:'shuttle',from:pid,mins:20,txt:py?'Down the hill road to the covered pipe yard.':'Across campus to DC1 goods-in.',checks:['Load secured on the yard truck']});
  ph.push({k:'store',title:py?'Store in a pipe-yard bay':'Put away in high-bay racking',where:py?(/PE|PVC/i.test(sku.mat+sku.name)?'PY4':/coat|FBE|3LPE/i.test(sku.name)?'PY3':'PY2'):'D2',move:'fork',mins:30,txt:`Storage: ${sr[1]}. Inspection: ${sr[3]}.`,checks:['Location scanned in WMS','Status = released']});
  if(!py){ph.push({k:'pick',title:'Pick, kit & document',where:'D3',move:'fork',mins:20,txt:'Picked FIFO, packed with packing list, certificates and BOL.',checks:['Pick verified by scan']});ph.push({k:'move',title:'Yard tractor down the hill to the truck terminal',where:'TT3',move:'downhill',mins:15,txt:'Staged in a pickup lane at the truck terminal.',checks:['Seal number recorded']});}
  else ph.push({k:'load',title:'Gantry-crane load-out',where:'PY6',move:'crane',mins:30,txt:'Loaded on padded bunks with edge protection and nylon straps.',checks:['49 CFR 393: tie-down count & WLL']});
  ph.push({k:'scale',title:'Weigh & release at the terminal scale',where:'TT2',move:'truck',mins:10,txt:'Gross and axle weights verified (NIST Handbook 44 scale).',checks:['Within legal weight limits']});
  ph.push({k:'ship',title:`Highway to ${dest.name}`,where:'hwy',move:'truck',mins:60*rint(6,40),txt:`Carrier ${S.pick(D.CARRIERS)} departs on BOL-${88000+rint(100,999)}.`,checks:['Shipping documents complete (ISO 9001 8.6)']});
  ph.push({k:'deliver',title:`Delivered to ${dest.name}`,where:'map',move:'none',mins:15,txt:`${dest.kind} receives the goods, signs proof of delivery and reports any damage.`,checks:['POD captured','Customer satisfaction survey sent (ISO 9001 9.1.2)']});}
 else{const cd=CONTDEL[pid]||['Delivered by pipeline / line',route[route.length-1][0]];ph.push({k:'test',title:'Quality & compliance checks',where:route[route.length-1][0],move:'none',mins:10,txt:`Checks: ${tests.map(t=>t[1]).join('; ')||'on-line analysers'}.`,tests,checks:['Results within limits']});ph.push({k:'ship',title:cd[0],where:cd[1],move:'flow',mins:30,txt:`Product moves by ${cd[0].toLowerCase()}.`,checks:['Custody / billing meter recorded']});ph.push({k:'deliver',title:`Delivered to ${dest.name}`,where:'map',move:'none',mins:5,txt:`${dest.kind} receives the product.`,checks:['Billing determinant recorded']});}
 return ph;};
S.make=null;
S.makeStart=(sku,qty,mods,destName)=>{const dest=S.destinations().find(d=>d.name===destName)||S.destinations()[0];const ph=S.makeBuild(sku,qty,mods||[],dest);const rm=ph.find(p=>p.k==='rm');
 let mins=0,lab=0,en=0;ph.forEach(p=>{if(p.k==='ship')return;mins+=p.mins;const s=ST[p.where];lab+=p.mins/60*42*(p.k==='op'?2:1);en+=p.mins/60*(s?(D.KW[s.def.k]||10):10)*D.PRICE.elec*(p.k==='op'?1:0.2);});
 const mat=rm?rm.cost:0;const kg=(sku.wt||S.UNITKG[sku.pid]||1)*qty;
 S.make={sku,qty,mods:mods||[],dest,ph,i:0,t:0,auto:true,id:'MK-'+(1000+rint(0,8999)),heat:'H26-'+rint(1000,9999),lot:'L'+rint(58000,59999),cost:{mat,lab,en,oh:(mat+lab)*0.18},kg,mins,co2:en/D.PRICE.elec*D.EF.kWh+(D.PROCCO2[sku.pid]||0)*qty*1000,dur:6.5};
 S.log1('Make',`${S.make.id}: making ${qty} × ${sku.sku} ${sku.name} for ${dest.name}`);if(S.view&&S.view.makePhase)S.view.makePhase(0);S.renderHud&&S.renderHud();};
S.makeGo=i=>{const m=S.make;if(!m)return;m.i=Math.max(0,Math.min(m.ph.length-1,i));m.t=0;if(S.view&&S.view.makePhase)S.view.makePhase(m.i);S.renderHud&&S.renderHud();};
S.makeStop=()=>{S.make=null;if(S.view&&S.view.makeEnd)S.view.makeEnd();S.renderHud&&S.renderHud();};

// ---------------- ISO 9001:2026 GUIDED MODE ----------------
const REP={name:'Dana Whitfield',title:'Quality Systems Manager & ISO 9001 lead auditor'};S.REP=REP;
const typeOf=pid=>{const d=def(pid);if(pid==='hq')return 'hq';if(pid==='so')return 'so';if(d.cont||['py','tt'].includes(pid)&&false)return 'util';if(['qa','ic','mtl'].includes(pid))return 'lab';if(['dc','rm','py','tt'].includes(pid))return 'wh';if(['it','is'].includes(pid))return 'itx';return 'prod';};
S.liveEvidence=pid=>{const d=def(pid);const out=[];const o=S.oee(pid);if(d.rate)out.push(`OEE now ${fx(o.O*100,1)} % · staffing ${fx(S.staffFactor(pid)*100,0)} % of plan`);
 const nc=S.ncrs.filter(n=>n.plant===pid&&n.status<4);out.push(nc.length?`${nc.length} open NCR(s): ${nc.slice(0,2).map(n=>n.id+' '+n.title).join('; ')}`:'No open NCRs');
 const cal=S.cal.filter(c=>d.stations.some(s=>s.id===c.st));const due=cal.filter(c=>c.dueIn<14);out.push(cal.length?`${cal.length} instrument(s) on the calibration register, ${due.length} due within 14 days`:'Gauges registered at site level');
 const oos=d.stations.filter(s=>ST[s.id].tags.some(S.oos));out.push(oos.length?`Out-of-spec right now: ${oos.map(s=>s.id).join(', ')}`:'All process tags within specification');
 const cc=S.complaints.filter(c=>c.plant===pid);if(cc.length)out.push(`${cc.length} customer complaint(s): ${cc[0].desc} (${cc[0].d8})`);return out;};
S.isoStops=()=>{const st=[{pid:'hq',st:'X1',title:'ISO 9001:2026 — what changed',cards:D.ISO26.changes.map(c=>[c[0],`${c[1]}: ${c[2]}`]),intro:true}];
 st.push({pid:'hq',st:'X1',title:'Corporate HQ — leadership, context & management review',cards:D.ISO26.area.hq});st.push({pid:'hq',st:'X3',title:'Human resources — competence & awareness',cards:D.ISO26.area.hr});st.push({pid:'hq',st:'X4',title:'Marketing — customer communication',cards:D.ISO26.area.mkt});st.push({pid:'hq',st:'X2',title:'Finance — analysis & resources',cards:D.ISO26.area.fin});
 D.COMPANY.divs.forEach(dv=>dv[3].forEach(pid=>{if(pid==='hq'||!def(pid))return;const t=typeOf(pid);const cards=D.ISO26.area[pid]||(t==='util'?D.ISO26.area.util:t==='lab'?D.ISO26.area.qa:t==='wh'?D.ISO26.area.dc:D.ISO26.prod);st.push({pid,st:def(pid).stations[0].id,title:`${def(pid).code} ${def(pid).name}`,cards,div:dv[1]});}));return st;};
S.iso=null;S.isoStart=()=>{S.iso={stops:S.isoStops(),i:0};S.isoGo(0);};
S.isoGo=i=>{const t=S.iso;if(!t)return;t.i=Math.max(0,Math.min(t.stops.length-1,i));const s=t.stops[t.i];s.ev=S.liveEvidence(s.pid);s.ask=shuffle(D.ISO26.ask.slice()).slice(0,2);if(S.view&&S.view.isoStop)S.view.isoStop(s);S.renderHud&&S.renderHud();};
S.isoStop=()=>{S.iso=null;if(S.view&&S.view.isoEnd)S.view.isoEnd();S.renderHud&&S.renderHud();};

// ---------------- AUDITOR MODE ----------------
S.auditAreas=()=>D.PLANTS.map(p=>p.id);
const tmplFor=(pid,stId)=>{const m=D.AUDITMAP[pid];if(m&&typeof m==='object')return D.AUDITCK[m[stId]||'exec'];if(m)return D.AUDITCK[m];const t=typeOf(pid);return D.AUDITCK[t==='util'?'util':t==='lab'?'lab':t==='wh'?'wh':t==='so'?'sales':'prod'];};
S.auditStart=scope=>{const items=[];scope.forEach(pid=>{const d=def(pid);const sts=pid==='hq'?['X1','X3','X4','X2','X5']:[S.pick(d.stations).id];
 sts.forEach(stId=>{const tm=tmplFor(pid,stId);const pickN=pid==='hq'?2:Math.min(tm.length,4);shuffle(tm.slice()).slice(0,pickN).forEach(t=>{let bad=R()<0.27;
  if(t[0]==='7.1.5'){const c=S.cal.find(c=>d.stations.some(s=>s.id===c.st)&&c.dueIn<0);if(c)bad=true;}if(t[0]==='8.7'&&S.ncrs.some(n=>n.plant===pid&&n.status<4&&now()-n.ts>30*86400))bad=true;
  const sev=bad?t[5]:'C';items.push({pid,st:stId,clause:t[0],q:t[1],ev:t[2],good:t[3].replace('{st}',stId),bad:t[4].replace('{st}',stId),truth:sev,verdict:null,note:'',seen:false});});});});
 S.audit={id:'IA-26-'+(S.audits.length+1),items,i:0,started:S.stamp(),scope,done:false};S.log1('Audit',`${S.audit.id} started by you (scope: ${scope.length} area(s), ${items.length} checklist items)`);S.auditGo(0);};
S.auditGo=i=>{const a=S.audit;if(!a)return;a.i=Math.max(0,Math.min(a.items.length-1,i));const it=a.items[a.i];if(S.view){if(S.view.auditGo)S.view.auditGo(it);else S.view.focusStation(it.st);}S.renderHud&&S.renderHud();};
S.auditSet=(v,note)=>{const a=S.audit;if(!a)return;const it=a.items[a.i];it.verdict=v;if(note!=null)it.note=note;S.renderHud&&S.renderHud();};
S.auditFinish=()=>{const a=S.audit;if(!a)return;let right=0,grade=0;const fnd=[];a.items.forEach(it=>{const pnc=it.verdict&&it.verdict!=='C';const tnc=it.truth!=='C';if(it.verdict&&pnc===tnc)right++;if(pnc&&tnc&&it.verdict===it.truth)grade++;if(pnc)fnd.push(it);});
 const score=Math.round(100*(right/a.items.length)*0.8+100*(grade/Math.max(1,a.items.filter(x=>x.truth!=='C').length))*0.2);a.done=true;a.score=score;a.right=right;
 const maj=fnd.filter(f=>f.verdict==='major').length,min=fnd.filter(f=>f.verdict==='minor').length,ofi=fnd.filter(f=>f.verdict==='ofi').length;
 S.audits.push({id:a.id,area:a.scope.length===1?a.scope[0]:'multi',std:'ISO 9001:2026',day:S.day,auditor:'You (player)',state:'Complete',maj,min,ofi});
 fnd.filter(f=>f.verdict!=='ofi'&&f.truth!=='C').forEach(f=>{const n=S.newNcr(f.pid,f.st,`Audit finding ${a.id} — ISO 9001:2026 ${f.clause}`,`${f.bad}${f.note?' Auditor note: '+f.note:''}`,0);n.type='System';n.req='ISO 9001:2026 '+f.clause;n.sev=f.verdict==='major'?4:2;});
 S.log1('Audit',`${a.id} closed: ${maj} major, ${min} minor, ${ofi} OFI. Auditor accuracy ${score} %`);S.renderHud&&S.renderHud();return a;};
S.auditStop=()=>{S.audit=null;S.renderHud&&S.renderHud();};

// ---------------- COURSES (slideshows + knowledge checks) ----------------
S.coursesDone=S.coursesDone||{};
S.course=pid=>{const d=def(pid);const route=D.ROUTE[pid]||d.stations.map(s=>[s.id,s.n,10,(s.t[0]||[])[1]||'Visual check']);const sl=[];
 sl.push({k:'intro',title:d.name,body:`<p>${esc(d.products)}.</p><div class="kv"><span>Output</span><b>${d.rate?fx(d.rate,d.rate<10?2:0)+' '+esc(d.unit)+' / h':esc(d.unit)}</b><span>Shifts</span><b>${esc(d.shifts||'—')}</b><span>People</span><b>${(D.HEAD[pid]||[]).reduce((a,b)=>a+b,0)}</b><span>Division</span><b>${esc((D.COMPANY.divs.find(x=>x[0]===S.divOf(pid))||[0,'Corporate'])[1])}</b><span>Serves</span><b>${esc((d.industries||[]).join(', '))}</b><span>Certifications</span><b>${esc((d.certs||[]).join(' · '))}</b></div>`});
 sl.push({k:'safety',title:'Safety first',body:`<p><b>Required PPE:</b> ${d.ppe.length?d.ppe.map(k=>esc(D.PPE[k][0])).join(', '):'none beyond site rules'}.</p><p><b>Main hazards:</b></p><ul>${[...new Set(d.stations.flatMap(s=>s.hz||[]))].slice(0,6).map(h=>`<li>${esc(h)}</li>`).join('')}</ul><p>Lock out every energy source before maintenance (OSHA 1910.147). Stop work if anything looks unsafe.</p>`});
 if(d.levels){sl.push({k:'levels',title:'Levels of the plant',body:`<p>This plant is built on several levels. Walk mode has stairs between them, and the level you are on is shown at the bottom of the screen.</p><ul>${d.levels.map(l=>`<li><b>${esc(l.id)} · ${esc(l.n)}</b> (${l.y>0?'+':''}${l.y} m) — ${esc(l.sub||'')}. Stations: ${d.stations.filter(s=>(s.lv||'L1')===l.id).map(s=>esc(s.id)).join(', ')}.</li>`).join('')}</ul><p>Use the stairs and keep a hand on the rail. Never climb or lean over a guardrail. The roof deck is a fall-hazard area, so carry no loose items there. Basement pits and sumps can hold dust, water or poor air, so follow the confined-space rules (OSHA 1910.146) before entering any tank or hopper.</p>`});}
 route.forEach((r,i)=>{const s=ST[r[0]];const sd=s?s.def:null;sl.push({k:'step',st:r[0],title:`Step ${i+1}: ${r[1]}`,body:`<p class="muted">${esc(r[0])} · ${esc(sd?sd.n:'')}${s&&s.plant!==pid?' ('+esc(def(s.plant).short)+')':''}</p><p>${esc(sd?sd.d:'')}</p><div class="kv"><span>Typical time</span><b>${r[2]>=60?fx(r[2]/60,1)+' h':fx(r[2],r[2]<1?1:0)+' min'}</b><span>Check</span><b>${esc(r[3])}</b>${r[4]?'<span>Finishing step</span><b>Yes</b>':''}<span>Standards</span><b>${esc(sd?sd.std.join(' · '):'')}</b></div>${s?`<table class="tbl"><thead><tr><th>Tag</th><th>Measurement</th><th>Set point</th><th>Limits</th></tr></thead><tbody>${s.tags.map(t=>`<tr><td>${esc(t.tag)}</td><td>${esc(t.desc)}</td><td>${fx(t.sp,t.dec)} ${esc(t.unit)}</td><td>${t.lo!=null?fx(t.lo,t.dec):'—'} … ${t.hi!=null?fx(t.hi,t.dec):'—'}</td></tr>`).join('')}</tbody></table>`:''}${sd&&sd.hz?`<p><b>Hazards:</b> ${esc(sd.hz.join('; '))}</p>`:''}${sd?`<div class="card" style="background:#ffffff0d;border-radius:8px;padding:8px;margin-top:6px"><b>How this machine works:</b> ${esc(D.kindTxt(sd.k)[0])}<br><b>What quality watches:</b> ${esc(D.kindTxt(sd.k)[1])}</div>`:''}`});});
 const tests=testsFor(pid,route);sl.push({k:'quality',title:'Quality checks & tests',body:`<ul>${tests.map(t=>`<li><b>${esc(t[1])}</b> — ${esc(t[3])}. ${esc(t[5])}.</li>`).join('')}</ul><p>Nonconforming output is segregated and an NCR is raised (ISO 9001 8.7).</p>`});
 const kw=d.stations.reduce((a,s)=>a+(D.KW[s.k]||0),0),gas=d.stations.reduce((a,s)=>a+(D.GAS[s.id]||0),0);sl.push({k:'env',title:'Environment & energy',body:`<p>Connected load about <b>${fx(kw/1000,2)} MW</b>${gas?`; natural gas <b>${fx(gas,0)} Nm³/h</b> (≈ ${fx(gas*D.EF.gasNm3/1000,1)} t CO₂/h)`:''}${D.PROCCO2[pid]?`; process CO₂ ≈ ${fx(D.PROCCO2[pid],2)} t per ${esc(d.unit)}`:''}.</p><p>Environmental aspects are in the ISO 14001 register; energy uses are tracked under ISO 50001.</p>`});
 return {pid,title:d.name,slides:sl,quiz:quiz(pid),route};};
function quiz(pid){const d=def(pid);const qs=[];const others=D.PLANTS.filter(p=>p.id!==pid);const st=S.pick(d.stations);
 const wrongStd=shuffle([...new Set(others.flatMap(p=>p.stations.flatMap(s=>s.std)))].filter(x=>!st.std.includes(x))).slice(0,3);qs.push(mcq(`Which standard applies to “${st.n}”?`,st.std[0],wrongStd,`${st.id} works to ${st.std.join(', ')}.`));
 const s2=d.stations.find(s=>s.t.some(t=>t[5]!=null||t[4]!=null))||st;const t=s2.t.find(t=>t[5]!=null)||s2.t[0];const isHi=t[5]!=null;const lim=isHi?t[5]:t[4];const v=x=>`${fx(x,t[9])} ${t[2]}`;
 qs.push(mcq(`What is the ${isHi?'upper':'lower'} specification limit for “${t[1]}” at ${s2.id}?`,v(lim),[v(lim*1.25+(lim===0?1:0)),v(lim*0.75-(lim===0?1:0)),v(t[3])].filter((x,i,a)=>x!==v(lim)&&a.indexOf(x)===i),`The limit is ${v(lim)}; the set point is ${v(t[3])} so normal variation stays inside it.`));
 const notPpe=Object.keys(D.PPE).filter(k=>!d.ppe.includes(k));if(d.ppe.length&&notPpe.length>=3){const c=S.pick(d.ppe);qs.push(mcq(`Which of these PPE items is required in ${d.short}?`,D.PPE[c][0],shuffle(notPpe).slice(0,3).map(k=>D.PPE[k][0]),`Required here: ${d.ppe.map(k=>D.PPE[k][0]).join(', ')}.`));}
 else{const s3=S.pick(d.stations.filter(s=>s.hz&&s.hz.length))||st;const wrong=shuffle([...new Set(others.flatMap(p=>p.stations.flatMap(s=>s.hz||[])))].filter(h=>!(s3.hz||[]).includes(h))).slice(0,3);qs.push(mcq(`Which hazard is associated with “${s3.n}”?`,(s3.hz||['—'])[0],wrong,`Listed hazards: ${(s3.hz||[]).join('; ')}.`));}
 if(d.levels){const s4=S.pick(d.stations.filter(s=>s.lv&&s.lv!=='L1'));if(s4){const nm=l=>l.id+' · '+l.n;const lv=d.levels.find(l=>l.id===s4.lv);qs.push(mcq(`On which level is “${s4.n}”?`,nm(lv),d.levels.filter(l=>l.id!==s4.lv).map(nm),`${s4.id} is on ${nm(lv)}.`));}}
 return qs;}
function mcq(q,right,wrong,why){const opts=shuffle([right].concat(wrong.slice(0,3)));return {q,opts,a:opts.indexOf(right),why};}
S.courseList=()=>D.COMPANY.divs.map(dv=>({div:dv[1],items:dv[3].filter(def).map(pid=>({pid,name:def(pid).name,code:def(pid).code,done:!!S.coursesDone[pid]}))}));

// ---------------- WORK A SHIFT ----------------
S.shift=null;
const SHIFT_LEN=8*3600;
S.shiftStart=pid=>{const d=def(pid);S.shift={pid,t0:now(),tasks:[],done:0,missed:0,carry:null,brk:{b15:'due',lunch:'due'},on:null,score:0,log:[],qual:0,ppeOk:d.ppe.every(k=>S.ppe.has(k))};S.speed=1;S.shiftNext();S.log1('Shift',`You clocked in at ${d.short} (${S.clock().txt}). 8-hour shift with a 15-minute break and a 30-minute lunch.`);if(S.view&&S.view.walkPlant)S.view.walkPlant(pid);S.renderHud&&S.renderHud();};
S.shiftNext=()=>{const sh=S.shift;if(!sh)return;const d=def(sh.pid);const sts=d.stations;const route=D.ROUTE[sh.pid]||sts.map(s=>[s.id,s.n]);const bom=D.BOM[sh.pid]||[];const rm=bom.length&&S.rm[bom[0][0]];
 const kinds=['fetch','move','operate','inspect','ship','respond'];const k=S.pick(kinds);let t;
 const a=S.pick(route),i=route.indexOf(a),b=route[Math.min(route.length-1,i+1)];
 if(k==='fetch')t={k,txt:`Pick up ${rm?rm.name:'supplies'} at the ${d.short} staging area and deliver it to ${a[0]} (${ST[a[0]]?ST[a[0]].def.n:''})`,steps:['stage',a[0]],item:rm?rm.name:'Supplies'};
 else if(k==='move')t={k,txt:`Move work-in-process from ${a[0]} to ${b[0]}`,steps:[a[0],b[0]],item:'WIP tote / cart'};
 else if(k==='operate')t={k,txt:`Run “${a[1]}” at ${a[0]} — hold E until the cycle completes`,steps:[a[0]],hold:4};
 else if(k==='inspect'){const s=ST[a[0]];const tg=s&&S.pick(s.tags);t={k,txt:`Take a reading of ${tg?tg.desc:'the gauge'} at ${a[0]} and decide if it is in spec`,steps:[a[0]],tag:tg?tg.tag:null,st:a[0]};}
 else if(k==='ship'){const last=route[route.length-1];t={k,txt:`Take finished product from ${last[0]} to the ${d.short} outbound staging area`,steps:[last[0],'stage'],item:'Finished goods'};}
 else{const s=S.pick(sts);t={k,txt:`Respond to the alarm at ${s.id} (${s.n}) — inspect and reset (hold E)`,steps:[s.id],hold:3,alarm:s.id};S.raise('SH-'+s.id,s.id,s.t[0]?s.t[0][0]:s.id,'Operator call — check equipment',3);}
 t.step=0;t.due=now()+45*60;t.id='TK'+(sh.tasks.length+1);sh.tasks.push(t);sh.cur=t;S.renderHud&&S.renderHud();};
S.shiftTarget=()=>{const sh=S.shift;if(!sh)return null;if(sh.on&&sh.on.go)return 'break';const t=sh.cur;return t?t.steps[t.step]:null;};
S.shiftInteract=target=>{const sh=S.shift;if(!sh)return;if(sh.on&&sh.on.go&&target==='break'){sh.on.go=false;sh.on.start=now();S.toast(`${sh.on.kind==='lunch'?'Lunch':'Break'} started — enjoy it`,'ok');S.renderHud&&S.renderHud();return;}
 const t=sh.cur;if(!t||t.steps[t.step]!==target)return;
 if(t.k==='inspect'){const s=ST[t.st];const tg=s&&s.tags.find(x=>x.tag===t.tag);if(tg){const ok=!S.oos(tg);S.modal('Take a reading',`<p>${esc(tg.tag)} · ${esc(tg.desc)}: <b>${fx(tg.pv,tg.dec)} ${esc(tg.unit)}</b></p><p class="muted">Specification ${tg.lo!=null?fx(tg.lo,tg.dec):'—'} … ${tg.hi!=null?fx(tg.hi,tg.dec):'—'} ${esc(tg.unit)}</p><div class="row"><button class="btn ok" data-act="shiftAns" data-v="${ok?1:0}:1">In spec</button><button class="btn danger" data-act="shiftAns" data-v="${ok?1:0}:0">Out of spec — raise NCR</button></div>`);return;}}
 t.step++;if(t.step<t.steps.length){sh.carry=t.item||null;S.toast(t.item?`Picked up: ${t.item}`:'Step done','ok');}else{sh.carry=null;sh.done++;sh.score+=now()<=t.due?10:5;if(t.alarm)S.clear('SH-'+t.alarm);S.toast(`Task complete (+${now()<=t.due?10:5})`,'ok');S.shiftNext();}S.renderHud&&S.renderHud();};
S.shiftAnswer=(truthOk,saidOk)=>{const sh=S.shift;if(!sh)return;const right=truthOk===saidOk;sh.qual+=right?1:0;sh.score+=right?15:-5;S.mclose&&S.mclose();S.toast(right?'Correct call (+15)':'That reading was '+(truthOk?'in spec':'OUT of spec')+' (−5)',right?'ok':'bad');if(!truthOk&&!saidOk)S.newNcr(sh.pid,sh.cur.st,'Operator-detected out-of-spec reading','Reading outside specification found during the shift round.',1);sh.cur.step++;sh.done++;S.shiftNext();};
S.shiftTick=()=>{const sh=S.shift;if(!sh||sh.end)return;const el=now()-sh.t0;
 if(sh.on){if(!sh.on.go&&now()-sh.on.start>=sh.on.len){S.toast(`${sh.on.kind==='lunch'?'Lunch':'Break'} over — back to work`,'warn');sh.brk[sh.on.kind]='taken';sh.score+=5;sh.on=null;}else if(sh.on.go&&now()-sh.on.called>20*60){sh.brk[sh.on.kind]='missed';sh.on=null;S.toast('You missed your break window','bad');}}
 else if(sh.brk.b15==='due'&&el>=2*3600){sh.on={kind:'b15',len:15*60,go:true,called:now()};S.toast('Time for your 15-minute break — head to the break room marker','ok');}
 else if(sh.brk.lunch==='due'&&el>=4*3600){sh.on={kind:'lunch',len:30*60,go:true,called:now()};S.toast('Lunch — 30 minutes. Go to the break room marker','ok');}
 if(sh.cur&&!sh.on&&now()>sh.cur.due+30*60){sh.missed++;sh.score-=5;S.toast('Task timed out (−5)','bad');if(sh.cur.alarm)S.clear('SH-'+sh.cur.alarm);S.shiftNext();}
 if(el>=SHIFT_LEN+(sh.brk.lunch==='taken'?30*60:0)){sh.end=true;S.log1('Shift',`Shift complete at ${def(sh.pid).short}: ${sh.done} tasks, score ${sh.score}`);S.renderHud&&S.renderHud();}};
S.shiftStop=()=>{S.shift=null;S.renderHud&&S.renderHud();};

// ---------------- PPE: golf cart + safety video ----------------
S.installPPE=()=>{const enter0=S.enterZone;S.enterZone=pid=>{const was=S.zone;enter0(pid);if(!pid||pid===was)return;const d=def(pid);const miss=d.ppe.filter(k=>!S.ppe.has(k));if(miss.length&&!S.cart&&!S.videoOn){S.cart={pid,miss,t0:performance.now()};S.toast('A safety coordinator is on the way in a golf cart…','warn');if(S.view&&S.view.cartCome)S.view.cartCome(pid);else setTimeout(()=>S.safetyVideo(pid,miss),2500);}};};
S.safetyVideo=(pid,miss)=>{S.cart=null;S.videoOn=true;const d=def(pid);const prevSpeed=S.speed;S.speed=0;const coord=S.nameOf(7777);
 S.modal('Mandatory safety video',`<p><b>${esc(coord)}</b>, site safety coordinator: “You entered <b>${esc(d.short)}</b> without ${esc(miss.map(k=>D.PPE[k][0]).join(', '))}. Before you go back in, watch this short video.”</p><canvas id="svid" width="640" height="300" style="width:100%;border-radius:8px;background:#0e1418"></canvas><div class="row" style="margin-top:8px"><span id="svT" class="muted">Playing…</span><button class="btn" id="svOk" data-act="videoDone" data-v="${pid}" disabled>I understand — issue my PPE</button></div>`,true);
 const cv=document.getElementById('svid');if(!cv)return;const g=cv.getContext('2d');const frames=[['STOP','You are entering a '+d.noise+' dBA area: '+d.short],['WHY PPE?','PPE is the last line of defence after elimination, substitution, engineering and administrative controls (ISO 45001 8.1.2).'],['HAZARDS HERE',(d.stations.flatMap(s=>s.hz||[]).slice(0,3).join(' · '))||'General industrial hazards'],['YOUR PPE',d.ppe.map(k=>D.PPE[k][0]).join(' · ')],['THE RULE','No PPE, no entry. OSHA 29 CFR 1910.132 requires employers to assess hazards and provide PPE — and you to wear it.'],['THANK YOU','Your PPE is being issued now. Stay safe.']];const T0=performance.now(),LEN=frames.length*3500;
 const close=()=>{const m=document.getElementById('modal');if(m)m.dataset.lock='';};const m=document.getElementById('modal');if(m)m.dataset.lock='1';
 (function draw(){const el=performance.now()-T0;const fi=Math.min(frames.length-1,Math.floor(el/3500));const f=frames[fi];const k=(el%3500)/3500;g.fillStyle='#0e1418';g.fillRect(0,0,640,300);g.fillStyle='#f5c400';g.fillRect(0,0,640,10);g.fillRect(0,290,640*Math.min(1,el/LEN),10);
  g.globalAlpha=Math.min(1,k*4,(1-k)*6);g.fillStyle='#ffcf1f';g.font='700 46px Barlow, sans-serif';g.fillText(f[0],34,92);g.fillStyle='#e7ecef';g.font='500 21px Barlow, sans-serif';const words=f[1].split(' ');let line='',y=140;for(const w of words){if(g.measureText(line+w).width>570){g.fillText(line,34,y);line='';y+=30;}line+=w+' ';}g.fillText(line,34,y);g.globalAlpha=1;
  g.strokeStyle='#ffcf1f';g.lineWidth=4;g.beginPath();g.arc(580,60,30,0,Math.PI*2*Math.min(1,el/LEN));g.stroke();
  const tEl=document.getElementById('svT');if(tEl)tEl.textContent=el<LEN?`Video ${Math.ceil((LEN-el)/1000)} s`:'Video complete';
  if(el<LEN&&document.getElementById('svid'))requestAnimationFrame(draw);else{const b=document.getElementById('svOk');if(b)b.disabled=false;close();}})();
 S._vidPrev=prevSpeed;};
S.videoDone=pid=>{const d=def(pid);d.ppe.forEach(k=>S.ppe.add(k));S.videoOn=false;S.speed=S._vidPrev||1;S.train['ppe-'+pid]=true;S.log1('Safety',`Safety video completed for ${d.short}; PPE issued (${d.ppe.map(k=>D.PPE[k][0]).join(', ')})`);S.toast('PPE issued — you may enter','ok');S.mclose&&S.mclose();S.dirtyPanel=true;};
setInterval(()=>{if(S.shift)S.shiftTick();},500);
})();
/* ---- v3b: diesel fleet emissions, process-utility needs, walk-to-alarm ---- */
(function(){const S=window.SIM,D=window.SIMDATA,ST=S.st,PL=S.plants;
const d0=S.derive;S.derive=dt=>{d0(dt);let L=0;for(const id in (D.DIESEL||{})){if(ST[id]&&S.vis(id)==='RUN')L+=D.DIESEL[id]*S.staffFactor(ST[id].plant);}const l=L*dt/3600;S.diesel+=l;S.en.co2s1+=l*D.EF.dieselL/1000;S.en.dieselLh=L;};
S.needs=pid=>{const out={cw:0,air:0,water:0,gas:[]};PL[pid].def.stations.forEach(s=>{const n=D.NEEDS[s.k];if(!n)return;const run=S.vis(s.id)==='RUN'?1:.15;out.cw+=n[0]*run;out.air+=n[1]*run;out.water+=n[2]*run;if(n[3]&&!out.gas.includes(n[3]))out.gas.push(n[3]);});return out;};
S.needsAll=()=>{const t={cw:0,air:0,water:0};const rows=D.PLANTS.map(p=>{const n=S.needs(p.id);t.cw+=n.cw;t.air+=n.air;t.water+=n.water;return [p.id,n];}).filter(r=>r[1].cw+r[1].air+r[1].water>0);return {t,rows};};
setInterval(()=>{if(!S.speed)return;const a=S.needsAll().t,c=D.UTILCAP;if(a.cw>c.cw*.95)S.raise('UT-CW',null,'CW-HDR','Cooling-water demand near capacity',2);else S.clear('UT-CW');if(a.air>c.air*.95)S.raise('UT-AIR',null,'PI-AIR','Compressed-air demand near capacity',2);else S.clear('UT-AIR');},5000);
})();
(function(){const S=window.SIM,D=window.SIMDATA,PL=S.plants;
S.z14=n=>D.Z14.find(r=>n<=r[0]);S.whqaType=pid=>D.WHQA.find(w=>w[1].split(' ').includes(pid))||D.WHQA[1];S.whqaLog=[];
S.whqaInspect=(pid,qty,src)=>{qty=Math.max(2,Math.round(qty));const z=S.z14(qty);const t=S.whqaType(pid);const n=Math.min(qty,z[2]);let def=0;for(let i=0;i<n;i++)if(Math.random()<0.004)def++;const alloy=/Alloy/.test(t[0])||(pid==='fast'&&Math.random()<.5);const pmi=alloy?(pid==='fast'?1:qty):0;const pmiFail=pmi&&Math.random()<0.012?1:0;const ac=Math.floor(n*0.01);const res=def>ac||pmiFail?'Reject':'Accept';
 const rec={t:S.stamp(),pid,qty,code:z[1],n,ac,def,pmi,pmiFail,res,type:t[0],src:src||'manual'};S.whqaLog.unshift(rec);if(S.whqaLog.length>80)S.whqaLog.pop();
 if(res==='Reject'){const nc=S.newNcr('dc',pmiFail?'D10':'D9',pmiFail?'PMI mismatch at distribution QA':'Lot rejected at distribution QA sampling',`${def} defect(s) in a sample of ${n} (Z1.4 code ${z[1]}) from a lot of ${qty} ${PL[pid].def.short} units${pmiFail?'; XRF alloy reading did not match the heat certificate':''}. Lot quarantined to the NCR cage (I8).`,def||1);nc.type='Product';nc.req=pmiFail?'API RP 578':'ANSI/ASQ Z1.4';}return rec;};
setInterval(()=>{if(!S.speed)return;for(const h of S.hus){if((h.loc==='DC'||h.loc==='PY')&&!h.qa){h.qa=1;S.whqaInspect(h.plant,h.qty,h.id);}}},2000);})();
/* ---- v3c: opening stock ($1B warehouse + $1B pipe yard), ship-from-stock, alarm-acknowledgement teaching ---- */
(function(){const S=window.SIM,D=window.SIMDATA,ST=S.st,PL=S.plants,fx=S.fx;const R=S.seeded('stock');
S.stock=[];let sid=1;
function fill(loc,budget,pids){const lines=[];pids.forEach(pid=>{const cat=(S.catalog[pid]||[]).filter(x=>x.price>0&&x.type!=='flow');if(!cat.length)return;const n=Math.min(cat.length,loc==='PY'?14:9);for(let i=0;i<n;i++){const it=cat[Math.floor(R()*cat.length)];if(lines.some(l=>l.sku===it.sku))continue;lines.push({it,w:.5+R()});}});
 const W=lines.reduce((a,l)=>a+l.w,0);lines.forEach((l,i)=>{const val=budget*l.w/W;const qty=Math.max(1,Math.round(val/l.it.price));S.stock.push({id:'STK-'+(sid++),sku:l.it.sku,pid:l.it.pid,name:l.it.name,std:l.it.std,mat:l.it.mat,price:l.it.price,qty,qty0:qty,loc,bin:loc==='PY'?`Bay ${1+i%8}-${String.fromCharCode(65+(i>>3)%6)}`:`${String.fromCharCode(65+i%12)}-${String(1+(i*7)%40).padStart(2,'0')}-${1+i%6}`,heat:'H26-'+(1000+Math.floor(R()*8999)),age:Math.floor(R()*180)});});}
const pipePids=['pmill','coat','hdpe','pvc','fab'],whPids=D.PLANTS.filter(p=>p.rate&&!p.cont&&!pipePids.includes(p.id)&&S.catalog[p.id]).map(p=>p.id);
fill('WH2',D.OPENING.wh2,whPids);fill('PY',D.OPENING.py,pipePids);
S.stockValue=loc=>S.stock.filter(l=>!loc||l.loc===loc).reduce((a,l)=>a+l.qty*l.price,0);
const iv0=S.inventoryValue;S.inventoryValue=()=>{const v=iv0();v.wh2=S.stockValue('WH2');v.py=S.stockValue('PY');return v;};
S.log1('Inventory',`Opening stock: ${S.stock.filter(l=>l.loc==='WH2').length} lines worth $${fx(S.stockValue('WH2')/1e9,3)}B in WH2 and ${S.stock.filter(l=>l.loc==='PY').length} pipe lines worth $${fx(S.stockValue('PY')/1e9,3)}B in the covered pipe yard`);
// customers buy from stock: an order is released from WH2 / the pipe yard, HUs go to DC1 or the pipe-yard load-out
S.shipFromStock=(line,qty,cust)=>{qty=Math.min(qty,line.qty);if(qty<=0)return null;line.qty-=qty;const pid=line.pid;const f=(D.FAMILIES.find(x=>x.plant===pid)||{}).id||'gate';
 const o=S.newOrder({fam:f,size:line.sku,rating:'',mat:line.mat,qty,cust:cust||S.pick(S.customers),insp:'Standard',cert:'EN 10204 3.1',days:3});o.name=line.name;o.sku=line.sku;o.plant=pid;o.price=line.price;o.done=qty;o.status='Complete';o.fromStock=line.loc;const dest=line.loc==='PY'?'PY':'DC';o.ship=dest==='PY'?'In pipe yard':'In DC';
 const per=Math.max(1,Math.ceil(qty/Math.max(1,Math.ceil(qty*S.UNITKG[pid]/900||1))));let left=qty;while(left>0){const q=Math.min(left,per);S.hus.push({id:'SSCC-'+(S._hu++),plant:pid,order:o.id,type:(PL[pid].def.pack||['pallet'])[0],qty:q,kg:q*(S.UNITKG[pid]||10),loc:dest,t:S.day*86400+S.t,qa:1});left-=q;}
 S.log1('Stock',`${o.id}: ${qty} × ${line.sku} shipped from ${line.loc==='PY'?'the pipe yard':'WH2'} (bin ${line.bin}) for ${o.cust}`);return o;};
setInterval(()=>{if(!S.speed)return;if(Math.random()<.35){const pool=S.stock.filter(l=>l.qty>0);if(!pool.length)return;const l=pool[Math.floor(Math.random()*pool.length)];const q=Math.max(1,Math.round(l.qty0*(.002+Math.random()*.01)));S.shipFromStock(l,q);}},4000);
// ---- teach on alarm acknowledgement ----
const KIND={TT:['temperature','Temperature drives metallurgy, viscosity, curing and reaction rates. Too hot or too cold changes how the material forms, welds, melts or cures.','Out-of-range temperature can change grain structure, hardness, dimensions or chemistry, so affected product must be held and evaluated (ISO 9001 8.7).'],PT:['pressure','Pressure sets forming force, flow, seal integrity and safe operation of vessels and lines.','Wrong pressure means a pressure test may be invalid, a seal may leak or a part may be under-formed — results are re-verified before release (8.6).'],FT:['flow','Flow controls throughput, mixing ratios, cooling and dosing.','Flow deviations change coating thickness, dose, cooling rate or blend ratio — the product made during the deviation is traced and checked.'],AT:['analysis / composition','Analysers confirm chemistry, purity, moisture or emissions while the process runs.','Composition defines whether material meets its specification; an off-spec reading puts the heat or lot on hold for lab confirmation.'],LT:['level','Levels keep tanks, vats, hoppers and vessels from running dry or overflowing.','A level excursion can starve a process (defects) or spill chemicals (environmental aspect, ISO 14001).'],DT:['dimension','Dimensional gauges check the geometry that fit, function and standards depend on.','Out-of-tolerance dimensions are nonconforming outputs: segregate, measure 100 % back to the last good check, and raise an NCR.'],WT:['weight / load','Weight and load verify charge, fill, payload or force.','Wrong weight can mean wrong chemistry, short fill or overload — check the lot and the scale calibration (7.1.5).'],ST:['speed / rate','Speed sets cycle time, line rate and residence time.','Speed changes residence time and therefore heat treatment, cure, cooling or weld quality.'],QT:['quality / performance metric','This KPI summarizes how well the process or service is performing.','A KPI outside its limit triggers analysis and corrective action (ISO 9001 9.1.3 and 10.2).'],ET:['electrical / potential','Voltage, potential or resistance indicate electrical health or corrosion protection.','Electrical deviations can mean test results, cathodic protection or insulation no longer meet requirements.'],JT:['power','Power shows energy input or generation.','Energy input determines weld, melt or heat-treat quality; generation deviations affect supply reliability.'],IT:['current','Current indicates load, weld energy or plating rate.','Current changes plating thickness, weld penetration or motor health.'],VT:['vibration','Vibration reveals bearing, alignment or imbalance problems.','High vibration degrades surface finish, accuracy and machine life — schedule maintenance (ISO 55001).'],ZT:['position / fill','Position and fill describe how completely the equipment is working.','Incomplete fill or travel can produce partial or variable product.']};
S.explainAlarm=a=>{if(!a)return null;const pre=(a.tag||'').split('-')[0];const k=KIND[pre]||KIND.QT;const s=a.st&&ST[a.st];const tg=s&&s.tags.find(t=>t.tag===a.tag);const route=s&&(D.ROUTE[s.plant]||[]).find(r=>r[0]===a.st);
 return {title:`${a.tag} — ${a.msg}`,what:`This is a ${['','high','medium','low'][a.pri]||''}-priority ${k[0]} alarm${s?` at ${a.st} (${s.def.n}, ${PL[s.plant].def.short})`:''}.${tg?` The reading is ${fx(tg.pv,tg.dec)} ${tg.unit}; set point ${fx(tg.sp,tg.dec)}, limits ${tg.lo!=null?fx(tg.lo,tg.dec):'—'} … ${tg.hi!=null?fx(tg.hi,tg.dec):'—'} ${tg.unit}.`:''} Acknowledging it (ISA-18.2) means you have seen it and own the response — it does not fix the cause.`,
  process:`${k[1]}${s?` At this station: ${s.def.d}`:''}${route?` In the process route this is “${route[1]}”, checked by: ${route[3]}.`:''}`,quality:`${k[2]}${s?` Standards here: ${s.def.std.slice(0,3).join(', ')}.`:''}`,act:'Confirm the reading, find the cause, return the process to its set point, decide what happens to product made during the excursion, and record it (NCR / CAPA if product was affected).'};};
S.learnAck=true;const ack0=S.ack;S.ack=id=>{const a=S.alarms.find(x=>x.id===id);const ex=S.learnAck&&S.explainAlarm(a);ack0(id);if(ex&&S.showAckCard)S.showAckCard(ex);};
})();
/* ---- v3d: catastrophes, audit evidence, safety audits ---- */
(function(){const S=window.SIM,D=window.SIMDATA,ST=S.st,PL=S.plants,fx=S.fx;const now=()=>S.day*86400+S.t;const def=pid=>PL[pid]&&PL[pid].def;
// ===== CATASTROPHES =====
S.cat=null;S.incidents=S.incidents||[];
const sitesFor=rule=>{const all=D.PLANTS.map(p=>p.id);if(rule==='path'){const x0=-500+Math.random()*300,dx=900;return all.filter(pid=>{const p=def(pid);const t=(p.pos[0]-x0)/dx;const zc=-400+t*700;return t>=0&&t<=1&&Math.abs(p.pos[1]-zc)<120;});}
 if(rule==='low')return all.filter(pid=>(def(pid).y||0)<0||['wt','ww'].includes(pid));if(rule==='power')return all.filter(pid=>!['it','pg'].includes(pid));if(rule==='cyber')return all.filter(pid=>def(pid).rate>0||['dc','py','tt','wh2'].includes(pid));if(rule==='supply')return ['pmill','prs','pvc','evc','eva','veh'];
 const [k,v]=rule.split(':');if(k==='all'||k==='staff')return all;return v.split(',').filter(def);};
S.catStart=id=>{if(S.cat)S.catEnd(true);const c=D.CATS.find(x=>x[0]===id);if(!c)return;const [cid,name,icon,rule,desc,std,dmg,hrs]=c;const sites=sitesFor(rule);const frac=rule.startsWith('all:')?+rule.split(':')[1]:rule.startsWith('staff:')?0:1;
 const cat={id:cid,name,icon,rule,desc,std,sites,t0:now(),hrs,prog:0,down:new Set(),staff:{},injuries:Math.random()<.5?Math.floor(Math.random()*3):0,damage:(dmg[0]+Math.random()*(dmg[1]-dmg[0]))*1e6,noTrucks:['tornado','flood','hurricane','cyber','quake','blackout'].includes(cid),actions:[]};
 if(rule.startsWith('staff:')||['hurricane','wildfire','chlorine','h2s','tailings','refire','flood','tornado'].includes(cid)){const f=rule.startsWith('staff:')?+rule.split(':')[1]:.35;sites.forEach(pid=>{if(S.staff[pid]){cat.staff[pid]=S.staff[pid].slice();S.staff[pid]=S.staff[pid].map(x=>Math.round(x*f));}});}
 if(cid==='supply'){cat.short=['RM62','RM46','RM78'];cat.short.forEach(id=>{if(S.rm[id]){cat.rmSave=cat.rmSave||{};cat.rmSave[id]=S.rm[id].onHand;S.rm[id].onHand*=.05;}});}
 else if(cid!=='pandemic'){sites.forEach(pid=>{const sts=def(pid).stations;sts.forEach(s=>{if(Math.random()<(frac===1?(cid==='cyber'?.5:.9):frac)){ST[s.id].fault={desc:`${name} — damage / safe shutdown`,t:S.t,cat:true};cat.down.add(s.id);}});});}
 if(cid==='blackout'){cat.light=S.lightMode;S.lightMode='night';}
 cat.actions=[['Alarm raised & site emergency declared (ISO 45001 8.2)',true],['Evacuation / shelter-in-place; headcount at muster points',true],['Emergency response team & fire brigade dispatched',true],['Business-continuity plan activated (ISO 22301)',true],[cat.injuries?`${cat.injuries} injur${cat.injuries>1?'ies':'y'} treated at the occupational health clinic; OSHA reporting reviewed (29 CFR 1904.39)`:'No injuries reported — near-miss review opened',true],[/chlorine|h2s|refire|pipeline|tailings/.test(cid)?'Regulators notified (National Response Center / PHMSA / state agency)':'Insurers and customers notified',true],['Damage assessment & safe-restart inspections',false],['Root-cause investigation & CAPA (ISO 9001 10.2 / ISO 45001 10.2)',false]];
 S.cat=cat;S.cost.cat=(S.cost.cat||0)+cat.damage;S.cash-=cat.damage*.15;if(cat.injuries)S.safety.ltiFree=0;S.safety.nearMiss+=1;
 S.incidents.unshift({id:'INC-26-'+(100+S.incidents.length),name,t:S.stamp(),sites:sites.length,damage:cat.damage,injuries:cat.injuries});
 sites.slice(0,8).forEach((pid,i)=>S.raise('CAT-'+pid,null,def(pid).code,`${icon} ${name}`,1));
 const n=S.newNcr(sites[0]||'hq',def(sites[0]||'hq').stations[0].id,`Incident — ${name}`,`${desc} Sites affected: ${sites.map(p=>def(p).code).join(', ')}. Estimated damage $${fx(cat.damage/1e6,1)}M.`,0);n.type='Incident';n.req=std;
 S.log1('Emergency',`${name}: ${sites.length} site(s) affected, ${cat.down.size} stations down, damage ≈ $${fx(cat.damage/1e6,1)}M`);S.toast(`${icon} ${name} — emergency response under way`,'bad');
 if(S.view&&S.view.catFX)S.view.catFX(cat);S.renderHud&&S.renderHud();S.dirtyPanel=true;};
S.catEnd=(silent)=>{const c=S.cat;if(!c)return;c.down.forEach(id=>{if(ST[id]&&ST[id].fault&&ST[id].fault.cat)ST[id].fault=null;});Object.entries(c.staff).forEach(([pid,v])=>S.staff[pid]=v);if(c.rmSave)Object.entries(c.rmSave).forEach(([id,v])=>{S.rm[id].onHand=Math.max(S.rm[id].onHand,v);});if(c.light!=null)S.lightMode=c.light;
 c.sites.forEach(pid=>S.clear('CAT-'+pid));S.cat=null;if(!silent){S.log1('Emergency',`${c.name}: recovery complete — all sites restarted after inspection`);S.toast(`Recovery complete — ${c.name}`,'ok');}if(S.view&&S.view.catEnd)S.view.catEnd();S.renderHud&&S.renderHud();S.dirtyPanel=true;};
S.catRecoverNow=()=>{if(!S.cat)return;S.cost.cat+=S.cat.damage*.2;S.catEnd();S.toast('Expedited recovery: contractors on overtime (+20 % cost)','warn');};
setInterval(()=>{const c=S.cat;if(!c||!S.speed)return;c.prog=Math.min(1,(now()-c.t0)/(c.hrs*3600));const arr=[...c.down];const keep=Math.ceil(arr.length*(1-c.prog));arr.forEach((id,i)=>{if(i<keep){if(!ST[id].fault)ST[id].fault={desc:`${c.name} — repairs in progress`,t:S.t,cat:true};}else if(ST[id].fault&&ST[id].fault.cat)ST[id].fault=null;});
 if(c.prog>.3)c.actions[6][1]=true;if(c.prog>.8)c.actions[7][1]=true;if(c.prog>=1)S.catEnd();else S.renderHud&&S.renderHud();},1000);
// ===== AUDIT EVIDENCE (3 per question) =====
const ev3=(clause,good,bad,isBad,st)=>{const E=D.evidFor(clause);const badAt=Math.floor(Math.random()*3);const ref=()=>['QF-','REC-','WI-'][Math.floor(Math.random()*3)]+(1000+Math.floor(Math.random()*8999));
 return E.map((e,i)=>({type:e[0],title:e[1],ref:ref(),date:'Day '+Math.max(1,S.day-Math.floor(Math.random()*40)),text:isBad&&i===badAt?bad:i===0?good:['Reviewed — content consistent with the requirement.','Sampled three entries; all complete and signed.','Matches the controlled master and current revision.','Observed directly; practice matches the procedure.'][Math.floor(Math.random()*4)]+(st?` (${st})`:''),flag:isBad&&i===badAt}));};
const as0=S.auditStart;S.auditStart=scope=>{as0(scope);if(S.audit)S.audit.items.forEach(it=>{it.evid=ev3(it.clause,it.good,it.bad,it.truth!=='C',it.st);it.seenN=[false,false,false];});S.renderHud&&S.renderHud();};
// ===== SAFETY AUDIT (OSHA + ISO 45001 + machinery safety ISO, SAE where vehicles) =====
S.safeAuditStart=scope=>{const items=[];scope.forEach(pid=>{const p=def(pid);const sets=D.safeSets(p);const pool=sets.flatMap(k=>D.SAFECK[k]);const pickN=Math.min(pool.length,5+Math.floor(Math.random()*2));const chosen=pool.slice().sort(()=>Math.random()-.5).slice(0,pickN);
 chosen.forEach(t=>{const st=S.pick(p.stations).id;let bad=Math.random()<.3;if(/1910.132/.test(t[0])&&S.safety.violations>0)bad=true;if(/1910.147/.test(t[0])&&p.stations.some(s=>ST[s.id].loto&&!ST[s.id].loto.auto))bad=false;const sev=bad?t[4]:'C';
  const it={pid,st,clause:t[0],q:t[1],ev:'Evidence presented by the site',good:t[2].replace(/{st}/g,st),bad:t[3].replace(/{st}/g,st),truth:sev,verdict:null,note:'',seen:false,safety:true};it.evid=ev3('OSHA',it.good,it.bad,bad,st).map((e,i)=>Object.assign(e,{title:['Written program / procedure — '+t[0],'Inspection & training records','Walk-through observation at '+st][i]}));it.seenN=[false,false,false];items.push(it);});});
 S.audit={id:'SA-26-'+(S.audits.length+1),items,i:0,started:S.stamp(),scope,done:false,safety:true};S.log1('Audit',`${S.audit.id} safety audit started (OSHA 29 CFR 1910 / ISO 45001 / machinery-safety ISO standards): ${items.length} items`);S.auditGo(0);};
const af0=S.auditFinish;S.auditFinish=()=>{const a=S.audit;if(!a||!a.safety)return af0();
 const map={C:'C',minor:'other',major:'serious',ofi:'ofi',other:'other',serious:'serious'};let right=0;a.items.forEach(it=>{const v=it.verdict?map[it.verdict]:null;if(v&&((v==='C')===(it.truth==='C')))right++;});a.right=right;a.score=Math.round(100*right/a.items.length);a.done=true;
 const F=a.items.filter(it=>it.verdict&&it.verdict!=='C');S.audits.push({id:a.id,area:a.scope.length===1?a.scope[0]:'multi',std:'OSHA / ISO 45001 safety audit',day:S.day,auditor:'You (player)',state:'Complete',maj:F.filter(f=>map[f.verdict]==='serious').length,min:F.filter(f=>map[f.verdict]==='other').length,ofi:F.filter(f=>f.verdict==='ofi').length});
 F.filter(f=>f.truth!=='C'&&f.verdict!=='ofi').forEach(f=>{const n=S.newNcr(f.pid,f.st,`Safety finding ${a.id} — ${f.clause}`,f.bad+(f.note?' Auditor note: '+f.note:''),0);n.type='Safety';n.req=f.clause;});S.safety.obs+=F.length;
 S.log1('Audit',`${a.id} closed: ${F.length} findings; auditor accuracy ${a.score} %`);S.renderHud&&S.renderHud();return a;};
})();
/* ---- v3e: Inspect Something! — the inspection & test plan of any item, shown station by station ---- */
(function(){const S=window.SIM,D=window.SIMDATA,ST=S.st,PL=S.plants,fx=S.fx;const def=pid=>PL[pid]&&PL[pid].def;const rnd=(a,b)=>a+Math.random()*(b-a);
const reading=s=>{if(!s||!s.tags.length)return null;const t=s.tags[0];const ok=!S.oos(t);return {txt:`${t.tag} ${t.desc}: ${fx(t.pv,t.dec)} ${t.unit} (limits ${t.lo!=null?fx(t.lo,t.dec):'—'} … ${t.hi!=null?fx(t.hi,t.dec):'—'})`,ok};};
S.inspectBuild=(sku,qty)=>{const pid=sku.pid,d=def(pid);const cont=d.cont||sku.type==='flow';const route=D.ROUTE[pid]||d.stations.map(s=>[s.id,s.n,10,(s.t[0]||[])[1]||'Visual']);const ph=[];const bom=D.BOM[pid]||[];const m=bom.length&&S.rm[bom[0][0]];
 const alloy=/A182|A217|A351|F22|F91|316|304|Cr|Mo|alloy|stainless|Inconel|duplex|B7|B16|L7/i.test(sku.mat+' '+sku.name);
 if(m&&!cont)ph.push({k:'insp',title:'Receiving inspection of raw material',where:'I1',move:'fork',mins:20,txt:`${m.name}: certificate (EN 10204 3.1 / CoC) checked against the PO and specification, heat number matched to the material, visual and dimensional check.`,checks:['Method: document review + visual + gauge','Sample: every heat / lot','Record: receiving inspection report (ISO 9001 8.4.3)'],result:{txt:`Heat ${m.lots[0]?m.lots[0].heat:'—'} — certificate values within specification`,ok:Math.random()>.03}});
 if(alloy&&!cont)ph.push({k:'insp',title:'PMI of incoming alloy',where:'I2',move:'fork',mins:10,txt:'Handheld XRF confirms the alloy grade before the material is released to production (API RP 578).',checks:['Instrument: XRF, verified daily on a certified reference material','Sample: 100 % of alloy pressure parts','Record: PMI log linked to heat number'],result:{txt:`Cr ${fx(rnd(16.6,17.4),2)} %, Ni ${fx(rnd(10.1,10.9),2)} %, Mo ${fx(rnd(2.05,2.45),2)} % — matches the grade`,ok:Math.random()>.02}});
 route.forEach(r=>{const s=ST[r[0]];const rd=reading(s);ph.push({k:'insp',title:`In-process check — ${r[1]}`,where:r[0],move:'walk',mins:3,txt:`Characteristic: ${r[3]}. Checked by the operator and audited by quality on a set frequency (control plan).`,checks:[`Standard: ${s?s.def.std.slice(0,2).join(', '):'—'}`,`Frequency: first-off, then ${r[4]?'every piece':'per control plan (e.g. 1 in 10)'}`,'Record: traveller / SPC chart'],result:rd,tags:s?s.tags.slice(0,2):[]});});
 const ids=new Set(d.stations.map(s=>s.id).concat(route.map(r=>r[0])));D.TESTS.filter(t=>t[6].split(' ').some(w=>ids.has(w))).slice(0,6).forEach(t=>{const at=t[6].split(' ').find(w=>ST[w])||route[route.length-1][0];ph.push({k:'insp',title:`${t[7]?'Destructive':'Non-destructive'} test — ${t[1]}`,where:at,move:'walk',mins:t[7]?45:15,txt:`${t[4]}. Standard: ${t[3]}.`,checks:[`Acceptance: ${t[5]}`,t[7]?'Sample: per heat / lot (specimens destroyed)':'Sample: per standard / order (often 100 %)','Record: signed test report'],result:{txt:Math.random()>.04?'Result within acceptance criteria':'Result outside acceptance — retest / NCR',ok:null}});});
 if(!cont){const insp=['valve','flange','fitting','fab','coat','mod','ve','va','prs','drl','am','brg','pmill'].includes(pid)?'I6':route[route.length-1][0];ph.push({k:'insp',title:'Final inspection & release',where:insp,move:'fork',mins:20,txt:'Dimensions, marking (MSS SP-25 / product standard), visual, and review of every record before release (ISO 9001 8.6).',checks:['Who: authorized inspector','Output: release note and inspection certificate','Hold point: customer / third-party witness if ordered'],result:{txt:'All records complete — released',ok:true}});
  const z=S.z14(Math.max(2,qty));const t=S.whqaType(pid);const py=S.toPY(pid);ph.push({k:'insp',title:'Distribution QA sampling (ANSI/ASQ Z1.4)',where:py?'PY7':'D9',move:'shuttle',from:pid,mins:30,txt:`Lot of ${qty}: code letter ${z[1]}, sample of ${Math.min(qty,z[2])}. ${t[2]}.`,checks:[`Sampling: ${t[3]}`,`PMI: ${t[4]}`,`Standards: ${t[5]}`],result:{txt:`${Math.min(qty,z[2])} sampled — 0 defects — lot accepted`,ok:true}});
  if(alloy)ph.push({k:'insp',title:'Pre-shipment PMI',where:'D10',move:'fork',mins:10,txt:'Alloy items are PMI-verified again before shipment so mix-ups in storage cannot reach the customer.',checks:['100 % of alloy items','Record linked to SSCC and heat'],result:{txt:'Alloy confirmed on all items',ok:true}});
  ph.push({k:'insp',title:'Pre-shipment inspection & documents',where:py?'PY6':'D9',move:'fork',mins:15,txt:'Order, quantity, preservation, packaging, labels and certificate pack checked; load securement inspected (49 CFR 393).',checks:['Packing list & BOL match','Certificates (EN 10204 3.1 / CoC) included','Securement: tie-down count & WLL'],result:{txt:'Shipment released',ok:true}});}
 ph.push({k:'insp',title:'Customer receiving inspection',where:'map',move:'none',mins:10,txt:'The customer checks quantity, damage and certificates on arrival; any problem becomes a complaint handled by 8D.',checks:['Feedback to customer satisfaction (ISO 9001 9.1.2)'],result:{txt:'Accepted by the customer',ok:true}});
 return ph;};
S.inspectStart=(sku,qty,destName)=>{S.makeStart(sku,qty,[],destName);if(!S.make)return;const ph=S.inspectBuild(sku,qty);const mins=ph.reduce((a,p)=>a+p.mins,0);Object.assign(S.make,{ph,i:0,inspect:true,mins,cost:{mat:0,lab:mins/60*65,en:0,oh:mins/60*15},co2:0});S.log1('Inspect',`${S.make.id}: inspection & test plan for ${sku.sku} (${ph.length} inspection points)`);if(S.view&&S.view.makePhase)S.view.makePhase(0);S.renderHud&&S.renderHud();};
})();
