// The save game and what happens overnight. No drawing here, so it can be tested on its own.
import {CROPS,ITEMS,FISH,FOLK,FORAGE,SEASONS,DAYS,ANIMALS,LEVEL,LANTERNS,QMUL,RECIPES,COMB,HOLLOW} from './data.js';
import {MACHINES,XPLV,PERKS,ORDERS,GOODS,BIRTH,LETTERS2} from './extra.js';
import {PANES,BAY,BIRTH2,SEA} from './folk2.js';
const FRUIT=[['cherry'],['peach'],['apple','pear'],[]];export const fruitOf=(S,i)=>{const f=FRUIT[S.season];return f.length?f[i%f.length]:null};
export const FW=26,FH=18,START=360,LATE=1560,key=(i,j)=>i+','+j;
export const chance=p=>Math.random()<p,ri=n=>Math.random()*n|0,pickA=a=>a[ri(a.length)];
export function fresh(o){const S={v:1,name:o.name||'Robin',farm:o.farm||'Tansy',look:o.look,pet:o.pet||'dog',day:1,season:0,year:1,time:START,gold:500,energy:100,sel:0,inv:Array(20).fill(null),tiles:{},trees:{},rocks:{},cut:{},forage:[],drops:[],ship:[],animals:[],build:{},tools:{hoe:0,can:0,scythe:0,axe:0,pick:0,rod:0,net:0},friends:{},stats:{},shipped:{},caught:{},cooked:{},lit:Array(12).fill(false),queue:[],hay:0,weather:'clear',next:'clear',step:0,mail:[1],read:{},req:null,fest:null,played:0,pos:[-38.3,-3.2]};
  for(const k in FOLK)S.friends[k]={p:0};['hoe','can','scythe','axe','pick','rod'].forEach((t,i)=>S.inv[i]={id:t,n:1});S.inv[6]={id:'seed_radish',n:12};
  for(let j=0;j<FH;j++)for(let i=0;i<FW;i++){const clear=i>5&&i<15&&j<5,r=Math.random();if(clear?r<.0:r>.46)continue;if(clear)continue;S.tiles[key(i,j)]={d:r<.24?'weed':r<.35?'rock':'branch'}}
  for(let i=0;i<24;i++)S.rocks[i]=rock(S);S.forage=forage(S);S.v3=1;upgrade(S);S.reqs=[0,1,2].map(()=>request(S));S.dig=digs(S);return S}
// older saves gain whatever was added since they were made
export function upgrade(S){const d={furn:null,paper:'w_cream',boards:'b_oak',chest:Array(40).fill(null),mine:0,fruit:{},seen:{},sweet:null,spouse:null,since:0,wed:0,kid:null,fests:{},said:{},best:{},look2:0,sk:{},skl:{},perk:{},hall:{},bugs:{},found:{},proj:{},badge:{},order:null,buff:null,panes:Array(12).fill(0),pq:[],dig:[],comb:[],horse:null,reqs:[],gl:{},pin:null,plan:null,follow:null,marks:{},fits:[null,null,null],petName:'',lock:{},bday:0,soak:0,cal:{},hg:0};for(const k in d)if(S[k]===undefined)S[k]=d[k];if(!S.furn)S.furn=[{id:'f_rug1',x:.2,z:.7,r:0},{id:'f_table',x:2.1,z:-.5,r:0},{id:'f_chair',x:1.2,z:-.5,r:1.57},{id:'f_lamp',x:-1.9,z:-2.5,r:0},{id:'f_pic1',x:1.4,z:-9,r:0}];for(const k in FOLK)S.friends[k]||={p:0};S.tools.net??=0;CUR=S;if(!S.v3){S.v3=1;if(S.req&&!S.req.done)S.reqs=[S.req];while(S.reqs.length<3)S.reqs.push(request(S));S.dig=digs(S);S.mail.push(40)}if(S.build.store)while(S.chest.length<80)S.chest.push(null);return S}
let CUR=null;
// ---- skills. Experience comes from the same counters the lanterns use
const XP={harvest:['farm',6],plant:['farm',1.5],produce:['ranch',9],petted:['ranch',2],wild:['forage',9],trees:['forage',12],bug:['forage',11],comb:['forage',6],rocks:['mine',4],dig:['mine',12],cook:['cook',11],craft:['cook',4],made:['cook',13]};
export const xp=(S,k,n)=>{if(!S.sk)return;S.sk[k]=(S.sk[k]||0)+n};
export const lvOf=(S,k)=>{const x=S.sk?.[k]||0;let l=0;while(l<10&&x>=XPLV[l+1])l++;return l};
export const perk=(S,p)=>!!S?.perk?.[p];
// each level makes that kind of work a little lighter
export const ease=(S,k)=>(1-lvOf(S,k)*.025)*(S.buff?.k==='strong'?.5:1);
export const here=(S,k)=>!FOLK[k].late||S.year>1;
export const digs=S=>Array.from({length:4+(perk(S,'eye')?1:0)},()=>ri(400));
export const isBday=(S,k)=>{const b=BIRTH[k]||BIRTH2[k];return b&&b[0]===S.season&&b[1]===S.day};
const rock=S=>{const r=Math.random();return r<.62?'stone':r<.86?'copper':r<.975?'silver':'glimmer'};
const forage=S=>Array.from({length:12+(perk(S,'eye')?4:0)},()=>({id:pickA(FORAGE[S.season]),s:ri(400)}));
export function request(S){const c=Object.keys(CROPS).filter(k=>CROPS[k].s.includes(S.season)&&(CROPS[k].y||1)<=S.year&&(CROPS[k].d<S.day+1||S.stats.shipCrop>5)),o=[...c,...FORAGE[S.season],'wood','stone',...Object.keys(FISH).filter(k=>FISH[k][2].includes(String(S.season))&&FISH[k][1]<130&&!SEA.includes(k)&&!FISH[k][10])],id=pickA(o),big=['wood','stone'].includes(id),n=big?10+ri(3)*5:1+ri(ITEMS[id].p<50?4:2),who=pickA((S.seen?.bay&&chance(.35)?Object.keys(BAY):HOLLOW).filter(k=>here(S,k)&&!FOLK[k].bad.includes(id)&&!(S.reqs||[]).some(r=>r&&!r.done&&r.who===k)));return{who,id,n,pay:Math.round((ITEMS[id].p*n*(S.year>1?2:1.7)+40)/5)*5,till:S.day+3}}
// ---- pockets
export const cap=S=>(S.build.pack?30:20)+(S.build.pack2?10:0);
export function add(S,id,n=1,q=0){if(S.found&&/^[grb]_/.test(id))S.found[id]=1;for(const s of S.inv)if(s&&s.id===id&&(s.q||0)===q&&s.n<99){const k=Math.min(n,99-s.n);s.n+=k;n-=k;if(!n)return 0}while(S.inv.length<cap(S))S.inv.push(null);for(let i=0;i<S.inv.length&&n;i++)if(!S.inv[i]){const k=Math.min(n,99);S.inv[i]={id,n:k,...(q?{q}:{})};n-=k}return n}
export const room=(S,id,q=0)=>S.inv.length<cap(S)||S.inv.some(s=>!s||(s.id===id&&(s.q||0)===q&&s.n<99));
export const count=(S,id)=>S.inv.reduce((a,s)=>a+(s&&s.id===id?s.n:0),0);
export function take(S,id,n=1){if(count(S,id)<n)return false;for(const q of[0,1,2])for(let i=0;i<S.inv.length&&n;i++){const s=S.inv[i];if(s&&s.id===id&&(s.q||0)===q){const k=Math.min(n,s.n);s.n-=k;n-=k;if(!s.n)S.inv[i]=null}}return true}
// when a belt pocket runs out, more of the same comes up from the pack
export const refill=(S,i,s)=>{S.inv[i]=null;if(i>9)return;let j=S.inv.findIndex((q,z)=>z>9&&q&&q.id===s.id&&(q.q||0)===(s.q||0));if(j<0)j=S.inv.findIndex((q,z)=>z>9&&q&&q.id===s.id);if(j>=0){S.inv[i]=S.inv[j];S.inv[j]=null}};
export const useSel=(S,n=1)=>{const s=S.inv[S.sel];if(!s)return;s.n-=n;if(s.n<=0)refill(S,S.sel,s)};
// making, cooking, building and requests also use what is in the chest at home, after what is in the pack
export const inChest=(S,id)=>(S.chest||[]).reduce((a,s)=>a+(s&&s.id===id?s.n:0),0),all=(S,id)=>count(S,id)+inChest(S,id);
export function takeAll(S,id,n){if(all(S,id)<n)return false;const a=Math.min(n,count(S,id));if(a)take(S,id,a);n-=a;for(const q of[0,1,2])for(let i=0;i<S.chest.length&&n;i++){const s=S.chest[i];if(s&&s.id===id&&(s.q||0)===q){const k=Math.min(n,s.n);s.n-=k;n-=k;if(!s.n)S.chest[i]=null}}return true}
export const has=(S,need)=>Object.entries(need).every(([k,n])=>all(S,k)>=n),pay=(S,need)=>Object.entries(need).forEach(([k,n])=>takeAll(S,k,n)),most=(S,need)=>Math.min(...Object.entries(need).map(([k,n])=>Math.floor(all(S,k)/n)));
const DAIRY=['cheese','goatcheese','yarn','softyarn','mayo','richmayo'];
export const worth=s=>{const i=ITEMS[s.id],S=CUR;let m=QMUL[s.q||0];if(S?.perk){if(i.t==='crop'&&S.perk.sell)m*=1.1;if(i.t==='fish'&&S.perk.monger)m*=1.25;if((i.t==='animal'||DAIRY.includes(s.id))&&S.perk.dairy)m*=1.2;if((i.t==='dish'||i.t==='goods')&&S.perk.table)m*=1.2}return Math.round(i.p*m)};
export const energyOf=(S,id)=>Math.round(ITEMS[id].e*(perk(S,'hearty')?1.33:1));
export const bump=(S,k,n=1)=>{if(XP[k])xp(S,XP[k][0],XP[k][1]*n);return S.stats[k]=(S.stats[k]||0)+n};
export const level=S=>k=>LEVEL.filter(l=>S.friends[k].p>=l).length-1;
export const stage=t=>{const c=CROPS[t.c];if(t.a>=c.d)return 4;return t.re?3:Math.min(3,Math.floor(t.a/c.d*4))};
export const grade=t=>{const S=CUR,l=S?lvOf(S,'farm'):0,b=l*.008+(perk(S,'prize')?.16:0)+(S?.buff?.k==='luck'?.12:0),r=Math.random(),s=(t.f?.26:.06)+b,f=(t.f?.6:.26)+b*1.5;return r<s?2:r<f?1:0};
export const absDay=S=>((S.year-1)*4+S.season)*DAYS+S.day,weekday=S=>(absDay(S)-1)%7;
const roll=(s,d)=>{if(d===DAYS)return'clear';const r=Math.random();return s===3?(r<.42?'snow':r<.62?'cloud':'clear'):s===1?(r<.17?'rain':r<.28?'cloud':'clear'):(r<.26?'rain':r<.42?'cloud':r<.52?'wind':'clear')};
export const hayFed=S=>S.weather==='rain'||S.weather==='snow'||S.season===3;
export function lanterns(S){let n=0;LANTERNS.forEach((l,i)=>{if(!S.lit[i]&&l[2](S)){S.lit[i]=true;S.queue.push(i);n++}});return n}
// ---- night: sell, grow, change the day. Returns what to show on the summary page
// ---- machines standing in the field: t.m = what is inside, what comes out, and how long to go
export function load(S,t,id){const it=ITEMS[id],r=MACHINES[t.o]?.[2](id,it);if(!r)return null;const need=r[2]||1;if(count(S,id)<need)return{need};take(S,id,need);t.m={i:id,o:r[0],n:(r[3]||1)+(t.o==='saver'&&chance(.4)?1:0),d:Math.max(1,r[1]-(perk(S,'hands')?1:0))};return{ok:1,...t.m}}
export const panes=S=>{PANES.forEach((p,i)=>{if(!S.panes[i]&&p[2](S)>=p[3]&&(S.seen.bay||i===0)){S.panes[i]=1;S.pq.push(i)}})};
export function order(S){const o=ORDERS[(Math.floor(absDay(S)/7)*3+S.year)%ORDERS.length];S.order={i:ORDERS.indexOf(o),from:S.stats[o[3]]||0,till:absDay(S)+7}}
export function night(S,late){const R={sold:[],total:0,notes:[],season:false,late};
  for(const s of S.ship){const v=worth(s)*s.n;if(s.q===2)bump(S,'shipSuperb',s.n);R.total+=v;const e=R.sold.find(x=>x.id===s.id&&(x.q||0)===(s.q||0));e?(e.n+=s.n,e.v+=v):R.sold.push({...s,v});S.shipped[s.id]=(S.shipped[s.id]||0)+s.n;if(ITEMS[s.id].t==='crop')bump(S,'shipCrop',s.n)}S.ship=[];S.gold+=R.total;bump(S,'earned',R.total);
  if(late){const l=Math.min(500,Math.round(S.gold*.08));S.gold-=l;R.notes.push(`You fell asleep outside. Someone carried you home, and ${l} coins fell out of your pocket.`)}
  lanterns(S);panes(S);const rained=S.weather==='rain',ate=hayFed(S);
  S.day++;if(S.day>DAYS){S.day=1;S.season=(S.season+1)%4;if(!S.season)S.year++;R.season=true}
  let lost=0,plants=0;for(const[k,t]of Object.entries(S.tiles)){if(t.c){const c=CROPS[t.c],gh=parseInt(k)>=200;if(!gh&&!c.s.includes(S.season)){delete t.c;delete t.a;delete t.re;lost++}else{plants++;if((t.w||(rained&&!gh))&&t.a<c.d)t.a++}}const mulch=perk(S,'wet')&&t.w&&chance(.33);t.w=0;if(mulch)t.w=1;if(parseInt(k)<200&&(t.t&&!t.c&&!t.f&&!t.o&&chance(.14)||R.season&&t.t&&!t.c)){delete t.t;delete t.f}if(!Object.keys(t).some(q=>q!=='w'&&t[q]))delete S.tiles[k]}
  if(lost)R.notes.push(`${lost} plant${lost>1?'s':''} could not live past the end of ${SEASONS[(S.season+3)%4].toLowerCase()}.`);
  if(plants>14&&!Object.values(S.tiles).some(t=>t.o==='scare')&&!S.nocrow&&chance(.3)){const v=Object.entries(S.tiles).filter(([k,t])=>t.c&&t.a>1&&parseInt(k)<200);if(v.length){const[k,t]=pickA(v);delete t.c;delete t.a;delete t.re;R.notes.push('Crows took one of your plants. A scarecrow would help.')}}
  S.weather=S.next;if(S.season===3&&S.weather==='rain')S.weather='snow';if(S.season!==3&&S.weather==='snow')S.weather='rain';if(S.day===DAYS)S.weather='clear';S.next=roll(S.day===DAYS?(S.season+1)%4:S.season,S.day+1>DAYS?1:S.day+1);
  for(const[k,t]of Object.entries(S.tiles)){if(t.t&&S.weather==='rain'&&parseInt(k)<200)t.w=1;if(t.m&&t.m.d>0)t.m.d--;const SP={sprinkler:1,sprinkler2:2,sprinkler3:3}[t.o];if(SP){const[i,j]=k.split(',').map(Number);for(let a=-SP;a<=SP;a++)for(let b=-SP;b<=SP;b++){const q=S.tiles[key(i+a,j+b)];if(q&&q.t)q.w=1}}if(t.o==='hive'&&S.season!==3){t.h=(t.h||0)+1+(S.proj.bees&&(t.h||0)<1?1:0)}}
  for(let i=0;i<2+(S.season<3?1:0);i++){const k=key(ri(FW),ri(FH));const[gi,gj]=k.split(',').map(Number),hare=Object.entries(S.tiles).some(([q,t])=>{if(t.o!=='gnome')return false;const[a,b]=q.split(',').map(Number);return Math.max(Math.abs(a-gi),Math.abs(b-gj))<=2});if(!hare&&!S.tiles[k]&&chance(S.season===3?.25:.7))S.tiles[k]={d:pickA(['weed','weed','branch','rock'])}}
  let hungry=0;for(const a of S.animals){let ok=!ate;if(ate){if(perk(S,'thrift')&&chance(.5))ok=true;else if(S.hay>0){S.hay--;ok=true}else hungry++}a.love=Math.max(0,Math.min(100,(a.love||0)+(ok?2:-6)+(a.pet?(perk(S,'kind')?8:4):-1)));a.pet=false;a.days=(a.days||0)+1;const every=ANIMALS[a.k][4];if(ok&&a.days>=1){a.prog=(a.prog||0)+1;if(a.prog>=every&&!a.ready){a.prog=0;const q=a.love>80&&chance(.45)?2:a.love>45&&chance(.5)?1:0,two=perk(S,'double')&&chance(.25)?2:1;if(a.k==='hen'||a.k==='duck'){for(let z=0;z<two;z++)if(S.drops.length<24)S.drops.push({id:ANIMALS[a.k][3],q,x:-13.6+Math.random()*5.2,z:-4.9+Math.random()*1.3})}else if(a.k==='pig'&&S.season===3){}else a.ready={q,n:two}}}}
  if(hungry)R.notes.push(`${hungry} animal${hungry>1?'s':''} went without hay. Fill the trough before bad weather and winter.`);
  const d=absDay(S);for(const k in S.trees)if(S.trees[k].gone&&d-S.trees[k].gone>12)delete S.trees[k];for(let i=0;i<24;i++)if(!S.rocks[i]&&chance(.3))S.rocks[i]=rock(S);for(const k in S.cut)if(S.season!==3&&d-S.cut[k]>5)delete S.cut[k];
  S.forage=forage(S);S.dig=[...S.dig.slice(-3),...digs(S).slice(0,3)];S.reqs=S.reqs.map(r=>!r||r.done||S.day>r.till||S.day===1?null:r);for(let i=0;i<3;i++)if(!S.reqs[i])S.reqs[i]=request(S);S.comb=[...S.comb.filter(()=>chance(.4)),...Array.from({length:9},()=>({id:pickA(COMB),x:ri(1000)/1000,z:ri(1000)/1000}))].slice(-14);if(S.buff)S.buff=null;for(const k in S.friends){const f=S.friends[k];f.talk=f.gift=false}S.fest=null;S.derby=null;if(S.order&&(S.order.done||absDay(S)>=S.order.till))S.order=null;if(!S.order&&weekday(S)===0&&absDay(S)>7)order(S);
  for(const n of[2,3,5,7])if(S.year===1&&S.season===0&&S.day===n)S.mail.push(n);if(S.day===12){const n=[12,21,22,23][S.season];if(!S.read[n]&&!S.mail.includes(n))S.mail.push(n)}
  for(const[n,y,s,dd]of[[26,1,1,2],[24,1,2,1],[27,1,2,6],[25,2,0,1]])if(!S.read[n]&&!S.mail.includes(n)&&((S.year-y)*56+(S.season-s)*14+S.day-dd)>=0)S.mail.push(n);
  const ad=absDay(S);for(const[n,when]of[[42,2],[41,4],[40,6],[46,8],[43,9],[45,11],[44,16],[60,18],[47,30],[48,31],[49,35]])if(ad>=when&&!S.read[n]&&!S.mail.includes(n)){S.mail.push(n);break}if(S.seen.bay)for(const[n,ok]of[[61,1],[62,S.friends.tilly.p>=60],[63,S.friends.mina.p>=60],[64,S.friends.gus.p>=60],[65,S.friends.ysolde.p>=60]])if(ok&&!S.read[n]&&!S.mail.includes(n))S.mail.push(n);if(S.season===1&&S.day===5&&S.bday!==S.year){S.bday=S.year;S.mail.push(50)}
  for(const i in S.fruit)if(d-S.fruit[i]>=3)delete S.fruit[i];S.time=START;S.energy=late?70:maxE(S);return R}
export const maxE=S=>(S.build.kitchen?130:100)+(S.seen?.root?20:0)+(S.seen?.long?20:0);
const K='tansy-hollow:';export const store={get(k){try{return JSON.parse(localStorage.getItem(K+k))}catch{return null}},set(k,v){try{localStorage.setItem(K+k,JSON.stringify(v));return true}catch{return false}},has(k){try{return!!localStorage.getItem(K+k)}catch{return false}},del(k){try{localStorage.removeItem(K+k)}catch{}}};
