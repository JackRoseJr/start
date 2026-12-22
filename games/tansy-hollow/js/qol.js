// Small comforts: signs over people and things, marks on the field, picking things up as you walk, a line about whatever you are looking at,
// amounts, a find box, notes about where everybody is, and the page of recent messages.
import {T} from './util.js';
import {X} from './ctx.js';
import {ITEMS,CROPS,FISH,FISHCHANCE,FOLK,HOLLOW,SEASONS,DAYS,LEVEL,ANIMALS,QUAL} from './data.js';
import {MACHINES,BUGS,BIRTH,CRAFT,PLACES2} from './extra.js';
import {BAY,BIRTH2} from './folk2.js';
import {SPOTS,ground,OAK} from './world.js';
import * as st from './state.js';
import * as snd from './sound.js';
import * as ui from './ui.js';
import * as St from './story.js';
import * as Wi from './wild.js';
import * as Mi from './mine.js';
const {$,esc,fmt,toast,icon,img}=ui,low=s=>s.toLowerCase(),nm=id=>low(ITEMS[id].n),PI=Math.PI;
let C=null;export const setup=o=>{C=o};           // what main.js lends: OPT, tileAt, aim, tx, tz, dropM, grab, beasts, npc, W

// ================= amounts: one row of buttons used by every shop, box and stove =================
export const amt={shop:'1',ship:'all',chest:'all',make:'1',cook:'1'};
const AN={1:'One',5:'Five',10:'Ten',max:'As many as I can',all:'All',half:'Half',pin:'Follow this plan'};
export const seg=(k,L)=>`<div class="seg" role="group" aria-label="How many">${L.map(v=>`<button data-a="am" data-v="${v}" class="${amt[k]===String(v)?'on':''}" aria-pressed="${amt[k]===String(v)}">${AN[v]}</button>`).join('')}</div>`;
export const setAmt=(k,v)=>{amt[k]=v;snd.play('move')};
// how much of a pile of n the chosen amount means
export const part=(k,n)=>amt[k]==='half'?Math.ceil(n/2):amt[k]==='1'?1:n;
export const times=(k,most)=>Math.max(1,amt[k]==='max'?Math.min(99,most):Math.min(+amt[k]||1,Math.max(1,most)));
export const finder=(what='Find')=>`<input class="find" data-find placeholder="${what}" aria-label="${what}" autocomplete="off">`;

// ================= reading the field =================
export const daysLeft=t=>Math.max(0,CROPS[t.c].d-t.a);
// days of this and the following seasons in which a crop still lives, counted from tomorrow
export function span(S,id){const s=CROPS[id].s;if(!s.includes(S.season))return 0;let d=DAYS-S.day,q=S.season;for(let i=0;i<3&&s.includes((q+1)%4);i++){d+=DAYS;q=(q+1)%4}return d}
export function harvests(S,id){const c=CROPS[id],d=span(S,id);return d<c.d?0:c.re?1+Math.floor((d-c.d)/c.re):Math.floor(d/c.d)}
export const perDay=c=>{const h=c.re?1+Math.floor((DAYS-c.d)/c.re):1;return Math.max(0,Math.round((h*c.p*(c.q||1)-c.seed)/(c.re?DAYS:c.d)))};
export const season1=(S,id)=>{let q=S.season;for(let i=0;i<3&&CROPS[id].s.includes((q+1)%4);i++)q=(q+1)%4;return low(SEASONS[q])};
export function look(S,room){if(C.fishing()){const f=C.fishing();if(f.s!=='wait')return'';const L=biting(S,f.kind),n=L.filter(k=>!S.caught[k]).length,b=st.count(S,'bait');return`${L.length} kind${L.length===1?'':'s'} of fish here now${n?`, ${n} new to you`:''}${b?` · ${b} bait left`:''}`}
  const A=C.aim(),q=C.tileAt(A.x,A.z),t=q&&S.tiles[st.key(...q)];if(!t)return'';
  if(t.c){const c=CROPS[t.c],d=daysLeft(t);if(d<=0)return'';const late=q[0]<200&&d>span(S,t.c);return`${c.n} · ${d} day${d>1?'s':''} to go${t.w?'':' · needs water'}${late?` · will not ripen before ${season1(S,t.c)} ends`:''}`}
  if(t.t&&!t.o){const h=S.inv[S.sel];if(h&&(ITEMS[h.id].t==='seed'||h.id==='compost'))return t.f?'Composted soil':'Bare soil';return''}
  if(t.o&&/^sprinkler/.test(t.o))return`${ITEMS[t.o].n} · waters the marked squares each morning`;return''}
export const biting=(S,kind)=>Object.keys(FISH).filter(k=>FISHCHANCE(k,String(S.season),S.time/60,kind,S.weather==='rain'));
export const fishNow=(S,k)=>['r','l','s'].some(q=>FISHCHANCE(k,String(S.season),S.time/60,q,S.weather==='rain'));
export const bugNow=(S,k)=>{const b=BUGS[k],h=S.time/60;return String(b[2]).includes(String(S.season))&&(h>=b[3]&&h<b[4]||h+24>=b[3]&&h+24<b[4])&&(!b[9]||S.weather==='rain')};
export const kept=(S,id)=>!!S.lock?.[id];

// ================= marks on the field: dry plants, empty soil, what a sprinkler reaches =================
let mk=null,mkT=0;const mo=new T.Object3D(),mc=new T.Color();
function marks(dt,on){if(!mk){const g=new T.RingGeometry(.2,.3,4,1,PI/4).rotateX(-PI/2);mk=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.85,depthWrite:false}),140);mk.frustumCulled=false;mk.setColorAt(0,mc.set('#fff'));mk.count=0;mk.n=0;X.G.scene.add(mk)}
  mk.visible=on;if(!on||(mkT-=dt)>0)return;mkT=.14;const S=X.S,P=X.P,h=S.inv[S.sel],t=h&&ITEMS[h.id].t;let n=0;const put=(i,j,c,r=1)=>{if(n>=140||!C.okTile(i,j))return;const x=C.tx(i),z=C.tz(j);if(Math.hypot(x-P.pos.x,z-P.pos.z)>12)return;mo.position.set(x,(i>=200?.03:X.W?ground(x,z):0)+(r>1?.12:.34),z);mo.rotation.set(0,0,0);mo.scale.setScalar(r);mo.updateMatrix();mk.setMatrixAt(n,mo.matrix);mk.setColorAt(n++,mc.set(c))};
  const gh=X.room==='green',mine=k=>parseInt(k)>=200===gh;
  if(h&&(h.id==='can'||t==='seed'))for(const[k,q]of Object.entries(S.tiles)){if(!q.t||!mine(k))continue;const[i,j]=k.split(',').map(Number);if(h.id==='can'&&q.c&&!q.w&&st.stage(q)<4)put(i,j,'#7fd0ff');if(t==='seed'&&!q.c&&!q.o)put(i,j,'#c8f08a')}
  const A=C.aim(),q=C.tileAt(A.x,A.z),o=q&&S.tiles[st.key(...q)]?.o,id=h&&/^sprinkler/.test(h.id)?h.id:o&&/^sprinkler/.test(o)?o:null;
  if(q&&id){const R={sprinkler:1,sprinkler2:2,sprinkler3:3}[id];for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++)if(a||b)put(q[0]+a,q[1]+b,'#8fe0ff',1.15)}
  mk.count=mk.n=n;mk.instanceMatrix.needsUpdate=true;mk.instanceColor.needsUpdate=true}
export const markCount=()=>mk?.n||0;

// ================= signs that float over people and things =================
const texs={};function tex(k){if(texs[k])return texs[k];const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');const t=texs[k]=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  const disc=(f,s='#fffdf6')=>{x.fillStyle=s;x.beginPath();x.arc(48,48,44,0,7);x.fill();x.fillStyle=f;x.beginPath();x.arc(48,48,37,0,7);x.fill()};x.textAlign='center';x.textBaseline='middle';
  if(ITEMS[k]){disc('#fffdf6','#ffc83a');const im=new Image;im.onload=()=>{x.drawImage(im,14,14,68,68);t.needsUpdate=true};im.src=icon(k)}
  else if(k==='story'){disc('#e39c18');x.fillStyle='#fff';x.beginPath();for(let i=0;i<8;i++){const a=i*PI/4-PI/2,r=i%2?9:29;x.lineTo(48+Math.cos(a)*r,48+Math.sin(a)*r)}x.fill()}
  else if(k==='heart'||k==='bday'){disc(k==='bday'?'#d0432b':'#fffdf6',k==='bday'?'#fffdf6':'#f0a8a0');x.fillStyle=k==='bday'?'#fff':'#e0584a';x.beginPath();x.moveTo(48,72);x.bezierCurveTo(14,48,24,22,48,38);x.bezierCurveTo(72,22,82,48,48,72);x.fill()}
  else if(k==='mail'){disc('#4f86b0');x.fillStyle='#fff';x.fillRect(24,33,48,32);x.strokeStyle='#4f86b0';x.lineWidth=5;x.beginPath();x.moveTo(25,36);x.lineTo(48,53);x.lineTo(71,36);x.stroke()}
  else if(k==='down'){disc('#2f7a5c');x.fillStyle='#fff';x.beginPath();x.moveTo(48,72);x.lineTo(24,44);x.lineTo(39,44);x.lineTo(39,24);x.lineTo(57,24);x.lineTo(57,44);x.lineTo(72,44);x.fill()}
  else{disc('#d0432b');x.fillStyle='#fff';x.fillRect(43,24,10,30);x.beginPath();x.arc(48,66,6.5,0,7);x.fill()}
  t.needsUpdate=true;return t}
let signs=[],signT=0,want=[];
export const signList=()=>want.map(w=>w.k);
function wants(){const S=X.S,o=[],P=X.P,near=(x,z,r)=>Math.hypot(x-P.pos.x,z-P.pos.z)<r,room=X.room;
  for(const k in C.npc){const n=C.npc[k];if(!n.g.visible||n.gone)continue;const f=S.friends[k];if(S.time<1320&&f.met&&St.sceneFor(k))o.push({k:'story',o:n,y:2.25*(n.k.tall||1)});else if(f.met&&!f.gift&&st.isBday(S,k))o.push({k:'bday',o:n,y:2.25*(n.k.tall||1)})}
  for(const b of C.beasts())if(b.g.visible&&near(b.pos.x,b.pos.z,17)){const y={cow:2,sheep:1.6,goat:1.6,pig:1.35}[b.kind]||.95;if(b.a.ready)o.push({k:ANIMALS[b.a.k][3],o:b,y});else if(!b.a.pet)o.push({k:'heart',o:b,y,s:.7})}
  if(!room){if(S.mail.length)o.push({k:'mail',x:SPOTS.mail[0],z:SPOTS.mail[1],y:2.15});if(canAnswer(S).length)o.push({k:'todo',x:SPOTS.board[0],z:SPOTS.board[1],y:2.9})}
  if(room==='mine'&&Mi.mine.hole)o.push({k:'down',x:Mi.mine.hole.x,z:Mi.mine.hole.z,y:1.9,through:1});return o}
export const canAnswer=S=>S.reqs.filter(r=>r&&!r.done&&st.all(S,r.id)>=r.n);
function stepSigns(dt,on){if((signT-=dt)<0){signT=.3;want=on?wants():[]}if(!on)want=[];
  want.forEach((w,i)=>{let s=signs[i];if(!s){s=signs[i]=new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false}));s.renderOrder=5;X.G.scene.add(s)}const tx=tex(w.k);if(s.material.map!==tx){s.material.map=tx;s.material.needsUpdate=true}s.material.depthTest=!w.through;const x=w.o?w.o.pos.x:w.x,z=w.o?w.o.pos.z:w.z,y=(w.o?w.o.pos.y:ground(x,z))+w.y+(C.still()?0:Math.sin(X.t*2.2+i)*.05);s.position.set(x,y,z);s.scale.setScalar(.46*(w.s||1));s.visible=true});for(let i=want.length;i<signs.length;i++)signs[i].visible=false}

// ================= every moment =================
let autoT=0,glT=0,lastT='',sel=0,was=0,lowE=false;
export const lastSel=()=>was;
export function step(dt){const S=X.S,O=C.OPT,room=X.room,free=!X.busy()&&!C.fishing();
  if(S.sel!==sel){was=sel;sel=S.sel}
  if(O.auto&&(autoT-=dt)<0&&free){autoT=.1;const P=X.P.pos;if(!room)for(const m of C.dropM())if(Math.hypot(m.position.x-P.x,m.position.z-P.z)<.95&&st.room(S,m.id2,m.o.q)){C.grab(m);break}Wi.autoShell(P)}
  if(!C.still()&&!room&&(glT-=dt)<0){glT=.45;const P=X.P.pos,L=[];for(const[k,t]of Object.entries(S.tiles))if(t.c&&parseInt(k)<200&&st.stage(t)===4){const[i,j]=k.split(',').map(Number),x=C.tx(i),z=C.tz(j);if(Math.hypot(x-P.x,z-P.z)<16)L.push([x,z])}for(let n=0;n<Math.min(3,L.length);n++){const[x,z]=L[Math.random()*L.length|0];X.glint(x+(Math.random()-.5)*.5,ground(x,z)+.5+Math.random()*.5,z+(Math.random()-.5)*.5)}}
  const e=S.energy/X.maxE();if(e<.2&&!lowE&&S.energy>0){lowE=true;toast('You are getting tired. A bite to eat would help.')}if(e>.4)lowE=false;
  const tx=C.near()&&!C.fishing()?'':look(S,room);if(tx!==lastT){lastT=tx;const l=$('look');l.textContent=tx;l.hidden=!tx}
  const lv=$('lvl'),lt=room==='mine'?(Mi.mine.f===60?'The Quiet Lake':`Level ${Mi.mine.f} of 60`):'';if(lv.textContent!==lt){lv.textContent=lt;lv.hidden=!lt}}
export function draw(dt,on){marks(dt,on&&C.OPT.grid&&(!X.room||X.room==='green'));stepSigns(dt,on&&C.OPT.signs)}
export const reset=()=>{lastT='';$('look').hidden=true;$('lvl').hidden=true;$('lvl').textContent='';want=[];signs.forEach(s=>s.visible=false);if(mk)mk.visible=false;lowE=false};

// ================= what is worth saying about people =================
// [when outdoors there, when inside]
const PL={shop:['Outside Quill Seed and Sundry','In Quill Seed and Sundry'],forge:['Outside Tolliver Works','In Tolliver Works'],ranch:['At the ranch','In the ranch house'],ranchE:['At the ranch'],barn:['By the pasture on your farm'],bake:['Outside the bakery'],bakery:['','In the bakery'],hut:['By the hut in the woods','In the hut in the woods'],hutS:['In the woods'],woods:['In the woods'],o1:['On the path up to the oak'],o2:['On the path up to the oak'],oak:['At the Lantern Oak'],bw:['By the bridge'],be:['By the bridge'],dock:['On the dock'],shack:['Outside the cottage by the lake'],cottage:['','In the cottage by the lake'],wagon:['By the wagon in the square','In the wagon in the square'],cross:['At the crossroads'],hall:['Outside the Hall','In the Hall'],orch:['In the orchard'],obs:['Outside the observatory','In the observatory'],home:['Outside your house','In your house']},SQ=['In the square'];
export function where(k){if(FOLK[k].bay)return'At Tansy Bay';const n=C.npc[k];if(!n||n.gone||!n.plan)return'';if(n.path)return'Walking through the hollow';return(PL[n.room]?.[1])||(PL[n.plan.at]||SQ)[0]}
export const bday=k=>{const b=BIRTH[k]||BIRTH2[k];return b?`${SEASONS[b[0]]} ${b[1]}`:''};
export function leaf(S,k){const p=S.friends[k].p,l=st.level(S)(k),a=LEVEL[l]??0,b=LEVEL[l+1];return b===undefined?'':`<meter min="${a}" max="${b}" value="${p}" class="lfm" title="To the next leaf"></meter>`}
export const feel=(f,id)=>({2:' (a favourite)',1:' (likes it)','-1':' (does not like it)'})[f.know?.[id]]||'';

// ================= the best plain thing to eat right now =================
export function bite(S){let b=-1,bs=1e9;S.inv.forEach((s,i)=>{if(!s||kept(S,s.id))return;const it=ITEMS[s.id];if(!(it.e>0)||it.t==='love')return;const sc=st.worth(s)/st.energyOf(S,s.id)+(it.t==='fish'&&!S.hall[s.id]?50:0)+(it.buff?20:0);if(sc<bs){bs=sc;b=i}});return b}

// ================= machines =================
export const tileOf=(S,t)=>Object.entries(S.tiles).find(([,v])=>v===t)?.[0].split(',').map(Number);
export const around=(S,t,ok,R=3)=>{const a=tileOf(S,t);if(!a)return[];return Object.entries(S.tiles).filter(([k,v])=>{if(v===t||!v.o||!MACHINES[v.o]||!ok(v))return false;const[i,j]=k.split(',').map(Number);return Math.max(Math.abs(i-a[0]),Math.abs(j-a[1]))<=R}).map(([k,v])=>[k.split(',').map(Number),v])};
export const takes=(S,o)=>{const L=[];for(const s of S.inv)if(s&&!kept(S,s.id)&&!L.some(q=>q[0]===s.id)){const r=MACHINES[o][2](s.id,ITEMS[s.id]);if(r&&st.count(S,s.id)>=(r[2]||1))L.push([s.id,r])}return L};

// ================= the plan you are following =================
export function plan(S){const c=S.plan&&CRAFT[S.plan];if(!c)return'';return` ${ITEMS[S.plan].n}: ${Object.entries(c[0]).map(([i,n])=>`${nm(i)} ${Math.min(n,st.all(S,i))} of ${n}`).join(', ')}.`}

// ================= the page of recent messages, and names =================
export const log=()=>`<div class="rows">${ui.LOG.slice().reverse().map(l=>`<div class="row lg">${l.id?img(l.id):'<span></span>'}<div><b>${esc(l.t)}</b></div><span>${l.w}</span></div>`).join('')||'<p>Nothing yet today.</p>'}</div>`;

// ================= lines for the morning =================
const SKY={clear:'clear',cloud:'cloudy',rain:'rain',wind:'breezy',snow:'snow'};
export function morning(S){const o=[`Today: ${SKY[S.weather]}. Tomorrow looks ${{...SKY,rain:'rainy',snow:'snowy'}[S.next]}.`],who=r=>FOLK[r.who].n.split(' ').at(FOLK[r.who].n.startsWith('Captain')||FOLK[r.who].n.startsWith('Doctor')?1:0);
  if(S.marks?.[S.season+'-'+S.day])o.push('You marked today on the calendar.');
  for(const r of canAnswer(S))o.push(`You already have what ${who(r)} asked for: ${r.n} ${nm(r.id)}.`);
  const end=S.reqs.filter(r=>r&&!r.done&&r.till===S.day&&!canAnswer(S).includes(r));if(end.length)o.push(`${end.length>1?'Requests':'A request'} on the board end${end.length>1?'':'s'} today: ${end.map(who).join(' and ')}.`);
  const n=S.animals.length;if(n&&S.hay<n*2&&(S.season===3||[S.weather,S.next].some(w=>w==='rain'||w==='snow')||S.season===2&&S.day>10))o.push(!S.hay?`There is no hay in the trough, and ${n} animal${n>1?'s':''} to feed.`:S.hay<n?`Only ${S.hay} hay in the trough, for ${n} animal${n>1?'s':''}.`:'There is hay for one more day.');return o}
