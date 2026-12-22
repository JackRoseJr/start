// Plays the scenes in talk.js, and looks after courtship, the wedding, the child and the ending.
import {T,Geo,lerp,clamp,damp,smooth,sleepMs,cyl,cone,rbox,sph,mat} from './util.js';
import {Animal} from './people.js';
import {FU,rock} from './models.js';
import {X} from './ctx.js';
import {V,M} from './gfx.js';
import {N,height,ground,OAK} from './world.js';
import {ROOMS} from './rooms.js';
import {SCENES,DATES,PROPOSE,VOWS,FINALE,EPI,MORE,SWEET,WED} from './talk.js';
import {FOLK,LEVEL,LANTERNS,COURT,SEASONS,FURN,ITEMS} from './data.js';
import {absDay,here,add} from './state.js';
import * as ui from './ui.js';
import * as snd from './sound.js';
const PI=Math.PI,{$,say,big,face,fade,toast}=ui,first=k=>FOLK[k].n.split(' ')[0];
export const sceneFor=k=>{const S=X.S,f=S.friends[k];if(!f||!f.met||S.scd===absDay(S))return null;const lv=X.level(k);return SCENES.find(s=>s.w===k&&!S.seen[s.w+s.lv]&&lv>=s.lv&&(s.lv===1||SCENES.every(q=>q.w!==k||q.lv>=s.lv||S.seen[q.w+q.lv])))||null};
// a camera that glides between speakers instead of cutting hard
function director(){const p=V(),a=V(),tp=V(),ta=V();let init=true;return{to(pos,at,cut){tp.copy(pos);ta.copy(at);if(cut||init){p.copy(tp);a.copy(ta);init=false}},f:()=>{const k=1-Math.exp(-(1/60)*2.6*(X.dt||.016)*60);p.lerp(tp,k);a.lerp(ta,k);return[p,a]}}}
const spot=(sc,o)=>{if(sc.room){const r=ROOMS[sc.room];return[r.x+o[0],1000+o[1]]}const b=N[sc.at[0]];return[b[0]+sc.at[1]+o[0],b[1]+sc.at[2]+o[1]]};
export async function play(sc,o={}){const S=X.S,keep={t:S.time,w:S.weather,room:X.room,px:X.P.pos.x,pz:X.P.pos.z,f:X.face};X.lock(true);snd.play('ok');await fade(true,600);$('hud').classList.remove('on');
  if(sc.room)X.setRoom(sc.room);else if(X.room)X.setRoom(null);S.time=(sc.h||18)*60;if(!sc.room&&(S.weather==='rain'||S.weather==='snow'&&S.season!==3))S.weather='clear';X.snapLight();
  const cast={...sc.cast};if(sc.w&&!cast[sc.w])cast[sc.w]=[-.7,-.2,.9];const people={};for(const k in X.npc)if(!cast[k])X.npc[k].g.visible=false;if(X.pet)X.pet.g.visible=false;X.hideVisitor?.();
  for(const k in cast){const n=X.npc[k];if(!n)continue;const[x,z]=spot(sc,cast[k]);n.pos.set(x,ground(x,z),z);n.path=null;n.sp=0;n.yaw=n.g.rotation.y=cast[k][2];n.g.visible=true;n.setTool(null);n.fish=n.play1=false;n.sit=false;if(n.inst)n.inst.visible=false;n.look=undefined;n.happy=false;people[k]=n}
  if(sc.play){X.lute(X.npc[sc.play],true);X.npc[sc.play].play1=true}
  const me=spot(sc,sc.me||[.8,.4,-2]);X.P.pos.set(me[0],ground(me[0],me[1]),me[1]);X.P.g.visible=true;X.P.setTool(null);X.P.setCarry(null);X.P.sp=0;X.setFace((sc.me||[0,0,-2])[2]);X.P.g.rotation.y=X.face;
  const props=stage(sc,spot);
  const all=[...Object.values(people),X.P],mid=V();for(const p of all)mid.add(V(p.pos.x,p.pos.y,p.pos.z));mid.multiplyScalar(1/all.length);const dir=director(),inR=!!sc.room;let side=1;
  const wide=cut=>{const d=inR?5.2:Math.max(5.6,3.4+all.length*.75);dir.to(V(mid.x+(inR?.9:1.6),mid.y+(inR?2.5:2.3),mid.z+d),V(mid.x,mid.y+.75,mid.z),cut)};
  // look for an angle, near the way the speaker faces, where nobody else stands in the way
  const on=(p,cut)=>{const h=p.k.tall||1,hx=p.pos.x,hz=p.pos.z,L=2.75;let best=null;for(const da of[0,.45,-.45,.85,-.85,1.25,-1.25]){let a=p.yaw+da;if(inR&&Math.cos(a)<.25)continue;const cx=hx+Math.sin(a)*L,cz=hz+Math.cos(a)*L;let clear=9;for(const q of all){if(q===p)continue;const dx=q.pos.x-hx,dz=q.pos.z-hz,t=clamp((dx*Math.sin(a)+dz*Math.cos(a))/L,0,1.25);clear=Math.min(clear,Math.hypot(dx-Math.sin(a)*L*t,dz-Math.cos(a)*L*t))}const sc1=Math.min(clear,1)*3-Math.abs(da)*.5+Math.cos(a)*.35;if(!best||sc1>best[0])best=[sc1,cx,cz]}
    if(!best){wide(cut);return}dir.to(V(best[1],p.pos.y+1.36*h+.14,best[2]),V(lerp(hx,mid.x,.18),p.pos.y+1.07*h,lerp(hz,mid.z,.18)),cut)};
  wide(true);X.setCine({t:0,f:dir.f});snd.setMood({key:o.song||(sc.lv===5?'tender':'inside'),quiet:0});await sleepMs(120);await fade(false,700);if(sc.n)big(sc.n,sc.w?`${first(sc.w)}’s story`:'',2600);await sleepMs(sc.n?1500:400);
  const L=[...sc.l];let pts=0,last=null;
  while(L.length){const l=L.shift(),i=l.indexOf('|'),w=l.slice(0,i),tx=l.slice(i+1);
    if(w==='!'){await direct(tx,people,mid);continue}
    if(w==='?'){const ch=[];while(Array.isArray(L[0]))ch.push(L.shift());wide();const a=await say({name:tx,text:'',opts:ch.map((c,j)=>[c[0],j]),bare:1});const c=ch[a]||ch[0];pts+=c[2];X.P.play('nod',.8);const k=sc.w&&people[sc.w]?sc.w:last,rep=replier(sc,ch,a,last);await line(rep,c[1],people,on);continue}
    last=w;if(tx==='...'){wide();await sleepMs(1700);continue}await line(w,tx,people,on)}
  await fade(true,700);for(const p of props){p.g?X.G.scene.remove(p.g):X.G.scene.remove(p)}for(const k in people){const n=people[k];n.play1=false;n.loop=false;n.act=null;if(n.inst)n.inst.visible=false}X.P.act=null;X.P.loop=false;X.setCine(null);if(sc.w&&sc.lv){S.seen[sc.w+sc.lv]=1;S.scd=absDay(S)}
  if(pts&&sc.w)X.love(sc.w,pts);S.time=o.keepTime?keep.t:Math.max(keep.t,Math.min(keep.t+60,1500));S.weather=keep.w;X.snapLight();if(X.room!==keep.room)X.setRoom(keep.room);X.P.pos.set(keep.px,ground(keep.px,keep.pz),keep.pz);X.setFace(keep.f);X.setFolk();if(X.pet)X.pet.g.visible=true;if(o.hold)return;X.unmood();$('hud').classList.add('on');X.lock(false);X.hotbar();X.hud();X.snap();await fade(false,600);if(sc.w&&sc.lv)X.save()}
// things a scene needs that are not usually there
function stage(sc,spot){const out=[],id=(sc.w||'')+(sc.lv||0),put=(fn,x,z,y=0,r=0)=>{const g=new Geo();fn(g);const m=new T.Mesh(g.build(),M.item);m.castShadow=m.receiveShadow=true;const[a,b]=spot(sc,[x,z]);m.position.set(a,ground(a,b)+y,b);m.rotation.y=r;X.G.scene.add(m);out.push(m);return m},beast=(k,v,x,z,yaw,s=1)=>{const a=new Animal(k,v,X.G.scene),[p,q]=spot(sc,[x,z]);a.pos.set(p,ground(p,q),q);a.yaw=a.g.rotation.y=yaw;a.g.scale.multiplyScalar(s);for(let i=0;i<6;i++)a.update(.05);out.push(a);return a};
  if(id==='juniper1'){beast('cow',0,.15,-2.15,.5);beast('cow',1,1.35,-1.7,-.5,.46)}
  if(id==='juniper5'){beast('cow',0,1.7,-1.3,-.7);beast('sheep',0,-2.4,-1.6,.6);beast('cow',1,3.1,-.4,-1)}
  if(id==='bram5')put(g=>FU.f_nora(g),0,-.7);if(id==='bram3')0;
  if(id==='pip1')put(g=>{for(let i=0;i<14;i++)rock(g,.09+(i%4)*.022,['#8d918c','#6fa87a','#b08a6a','#7f8fb0','#c9bfb2'][i%5],i+3,[(i%7-3)*.27,.07,(i>6?.28:0)])},0,.75);
  if(id==='pip3')put(g=>{for(let i=0;i<5;i++)g.a(rbox(.24,.09,2,.02),i%2?'#b5442c':'#c2533a',[(i-2)*.25,0,0]);for(const z of[-.65,.65])g.a(rbox(1.25,.05,.1,.01),'#5a3c28',[0,.06,z]);g.a(sph(.05,8,6),'#e8b84a',[.45,.09,.1]);g.a(cyl(.03,.03,1.5,6),'#b07f4c',[0,.75,-.2]);g.a(rbox(.75,.55,.02,.01),'#fffaf0',[.38,1.1,-.2])},1.2,2.3,-.0,1.4).position.y=-.66;
  if(id==='pip5')put(g=>{g.a(cyl(.012,.012,.5,4),'#d8c49a',[0,.45,0]);g.a(cyl(.09,.075,.22,6),'#ffe9a8',[0,.12,0],[0,0,.14]);g.a(cone(.12,.1,6),'#8a5a30',[0,.27,0],[0,0,.14])},.1,-.9,2.25);
  if(id==='marigold5')put(g=>{g.a(sph(1,18,12),'#c98a42',[0,0,0],null,[.26,.15,.18],{top:'#e8b060'});for(let i=0;i<3;i++)g.a(rbox(.03,.02,.2,.006),'#f7dca0',[(i-1)*.11,.135,0],[0,.4,0])},-.35,.4,1.08);
  return out}
const replier=(sc,ch,a,last)=>sc.reply?.[a]||(sc.w==='marigold'&&sc.lv===5&&a===1?'odessa':sc.w||last);
async function line(k,tx,people,on){const n=people[k],F=FOLK[k];if(n){on(n);n.act=null;n.play(tx.includes('!')?'laugh':['talk1','talk2','think'][Math.random()*3|0],Math.min(3.4,1+tx.length*.02))}await say({id:k,name:F?F.n:'',text:tx,opts:[['Go on',0]]})}
async function direct(d,people,mid){const[a,k,q]=d.split(' '),who=k==='all'?Object.values(people):k&&people[k]?[people[k]]:[];const P=X.P;
  if(a==='hearts'){for(let i=0;i<3;i++){X.hearts(V(mid.x+(i-1)*.5,mid.y,mid.z),1.3);await sleepMs(160)}snd.play('love');await sleepMs(500)}
  if(a==='spark'){X.spark(mid.x,mid.y+1.2,mid.z);X.spark(mid.x,mid.y+1.5,mid.z);snd.play('lantern');await sleepMs(1100)}
  if(a==='cheer'){for(const n of who)n.play('cheer',1.5);if(k==='all')P.play('cheer',1.5);snd.play('love');await sleepMs(1400)}
  if(a==='dance'){for(const n of who){n.loop=true;n.play('dance',1.6)}await sleepMs(500)}
  if(a==='music'){snd.setMood({key:'fest'});await sleepMs(2600)}
  if(a==='hug'&&who[0]){const n=who[0],dx=P.pos.x-n.pos.x,dz=P.pos.z-n.pos.z,l=Math.hypot(dx,dz)||1,mx=(P.pos.x+n.pos.x)/2,mz=(P.pos.z+n.pos.z)/2,sx=[P.pos.x,P.pos.z,n.pos.x,n.pos.z];n.yaw=Math.atan2(dx,dz);X.setFace(n.yaw+PI);for(let i=1;i<=16;i++){const u=i/16;P.pos.x=lerp(sx[0],mx+dx/l*.2,u);P.pos.z=lerp(sx[1],mz+dz/l*.2,u);n.pos.x=lerp(sx[2],mx-dx/l*.2,u);n.pos.z=lerp(sx[3],mz-dz/l*.2,u);await sleepMs(24)}n.play('hug',2.4);P.play('hug',2.4);n.happy=true;X.hearts(V(mx,mid.y,mz),1.5);snd.play('love');await sleepMs(2300);n.happy=false}
  if(a==='gift'){X.gain(k,+q||1);snd.play('love');await sleepMs(700)}}

// ================= everyday talk =================
export function pickLine(k){const S=X.S,F=FOLK[k],m=MORE[k],f=S.friends[k],lv=X.level(k),pool=[];const A=(L,p,w=1)=>L.forEach((t,i)=>{for(let q=0;q<w;q++)pool.push([p+i,t])});
  if(S.spouse===k)A(WED[k],'w',2);else if(S.sweet===k)A(SWEET[k],'c',2);
  if(X.room){A(m.in,'i',3)}if(S.weather==='rain')A([F.rain],'r',3);A([F.season[S.season],m.s[S.season]],'s'+S.season,3);A(F.talk,'t');A(m.t,'m');if(S.year>1&&m.y2)A(m.y2,'y',2);if(lv>=2)A([F.friend[0]],'f',2);if(lv>=4)A([F.friend[1]],'g',2);
  // nobody repeats themselves until everything else has been said
  const said=S.said[k]||(S.said[k]=[]);let o=pool.filter(p=>!said.includes(p[0]));if(!o.length){S.said[k]=said.slice(-6);o=pool.filter(p=>!S.said[k].includes(p[0]))}const c=o[Math.random()*o.length|0]||pool[0];S.said[k].push(c[0]);return c[1]}

export const festLine=(k,se)=>MORE[k].f[se-1];
// ================= courtship =================
export async function court(k,id){const S=X.S,n=X.npc[k],lv=X.level(k),sayK=(text,opts=[['All right',0]])=>say({id:k,name:FOLK[k].n,lv,text,opts});
  if(id==='posy'){if(S.spouse)return sayK('That is a ribbon posy. You are married. I am going to pretend that you dropped it.'),false;if(S.sweet===k)return sayK('Another one? I still have the first. I have it in a jar.'),true;if(S.sweet)return sayK('I think that you gave one of those to somebody else already. It is a small place, you know.'),false;
    if(lv<4){await sayK('Oh. That is a ribbon posy. That is ... I like you. I do. I think that we ought to know each other a bit better first.');return false}
    X.useSel();S.sweet=k;S.since=absDay(S);X.hearts(n.pos,1.6);snd.play('love');n.happy=true;await sayK({juniper:'I know what this is. Everybody knows what this is. Do you know what this is? ... You do. Oh. All right. Yes.',wren:'Forget-me-not, chicory, and one that I cannot place. You picked these yourself. You walked out there and you picked them. ... Yes, by the way.',cass:'I have been given a lot of flowers. They throw them. Nobody ever handed me one and then just stood there. Yes. Please.',bram:'For me? I am ... I am holding a hammer. Wait. There. Now I am not. ... Aye. I would like that very much.',ines:'I believe that this has a specific local meaning. I looked it up. I had hoped. ... Yes.'}[k]);n.happy=false;return true}
  if(id==='twin'){if(S.sweet!==k)return sayK('That is a twin lantern. You had better be careful who you hand that to.'),false;if(lv<5||absDay(S)-S.since<7)return sayK('Ask me again in a little while. I am not saying no. I would just like to enjoy this part first.'),false;if(!S.build.kitchen)return sayK('I want to say yes. But love, where would we eat? You have a bed and a rug. Ask Bram about a kitchen.'),false;
    X.useSel();X.P.play('kneel',2.2);await sleepMs(500);X.hearts(n.pos,1.7);snd.play('lantern');n.happy=true;n.play('cheer',1.6);await sayK(PROPOSE[k]);n.happy=false;S.wed=absDay(S)+3;toast('The wedding is in three days, in the morning, at the oak.');X.save();return true}
  return false}
export async function date(k){const d=DATES[k];X.S.dated=absDay(X.S);await play({...d,w:k,lv:0,cast:{[k]:[-.6,-.2,.8]},me:[.7,.3,-2.2]},{song:'tender'})}
export async function wedding(){const S=X.S,k=S.sweet;const guests=Object.keys(FOLK).filter(q=>q!==k&&q!=='odessa'&&here(S,q)),cast={[k]:[-.55,-1.1,1.5708],odessa:[0,-2.4,0]};guests.forEach((q,i)=>{const s=i%2?1:-1,r=i>>1;cast[q]=[s*(2+(r%2)*.9),-1.3+r*.95,s>0?-1.75:1.75]});
  X.petals(1);await play({n:'Two lights on one hook',w:k,lv:0,at:['oak',0,.4],h:10.5,cast,me:[.55,-1.1,-1.5708],reply:{},l:['odessa|Friends, neighbours, and Pip. Stop poking the cake, Pip.','odessa|In the hollow, we do not ask people to promise that nothing will change. Everything changes. We are farmers. We only ask: when it is dark, whose lantern will you look for?',k+'|'+VOWS[k],'?|Everyone is looking at you',['Yours. Every night.','... That was very short. That was perfect. I had a handkerchief ready, and now I need another one.',40],['I promise to come home before the lamps go out.','I will hold you to that. I will be standing at the window with my arms folded.',40],'odessa|Then hang it up. Both of you. One hook, two lights.','!|spark','!|hug '+k,'!|cheer all','!|hearts','odessa|That is that, then. Somebody start the music. Marigold, you may stop crying and cut the cake.']},{song:'wed'});X.petals(0);S.spouse=k;S.sweet=null;S.wed=0;S.married=absDay(S);X.setFolk();big('Just married',`${S.name} and ${first(k)}`,4500);X.save()}
export async function childTalk(){const S=X.S,k=S.spouse;const a=await say({id:k,name:FOLK[k].n,lv:X.level(k),text:'I have been thinking. This house is very good at being warm, and there are only the two of us to be warm in it. Would you like to raise a child with me?',opts:[['Yes. I would.','y'],['Not yet','n'],['It is good with just us','no']]});if(a==='y'){S.kid={due:absDay(S)+10,age:-1};snd.play('love');X.hearts(X.npc[k].pos,1.6);await say({id:k,name:FOLK[k].n,lv:X.level(k),text:'Then I will tell Bram that we need a cradle. A straight one. We will have to be firm about that.',opts:[['We will',0]]})}else if(a==='no'){S.nokid=1;await say({id:k,name:FOLK[k].n,lv:X.level(k),text:'It is, is it not? I am glad that you said. More toast for us.',opts:[['More toast',0]]})}else S.kidAsk=absDay(S)+14;X.save()}

// ================= the ending =================
export async function finale(){const S=X.S;if(X.room)X.setRoom(null);const ks=Object.keys(FOLK).filter(k=>here(S,k)),cast={odessa:[0,-1.7,.1]};ks.filter(k=>k!=='odessa').forEach((k,i,a)=>{const u=(i+.5)/a.length,an=lerp(-1.35,1.35,u);cast[k]=[Math.sin(an)*3.4,-1.5+Math.cos(an)*-.4+Math.abs(an)*1.15,-an*.8]});
  X.setOak(S.lit.map(()=>true));X.lampsUp(50);await play({n:'The night the oak came back',at:['oak',0,.6],h:21.6,cast,me:[0,1.7,PI],l:FINALE.filter(l=>ks.includes(l.split('|')[0])||l[0]==='!')},{song:'end',keepTime:1,hold:1});
  // a slow flight over the hollow, with a word about each neighbour
  X.lock(true);$('hud').classList.remove('on');for(const k in X.npc)X.npc[k].g.visible=false;X.P.g.visible=false;if(X.pet)X.pet.g.visible=false;const t0=S.time,w0=S.weather,r0=X.room;if(r0)X.setRoom(null);S.weather='clear';snd.setMood({key:'end',quiet:0});
  const views=[[7.3,'farm'],[8.6,'town'],[10.2,'woods'],[16.8,'lake'],[18.6,'ranch'],[19.4,'quarry'],[21,'oak'],[12.5,'pasture'],[22.2,'orch']],P={farm:[-33,8,[13,5.5,14]],town:[50,-2,[-9,5,15]],woods:[-39.6,37,[5,3.6,10.5]],lake:[14.6,53.2,[8,4,10]],ranch:[60,16,[8,4.5,13]],quarry:[55,-9.4,[-6,4,12]],oak:[OAK[0],OAK[1],[10,5,22]],pasture:[-5,5,[-8,4,13]],orch:[67.4,54.6,[3.5,4,10.5]]},home={bram:'quarry',pip:'lake',juniper:'pasture',wren:'woods',elias:'lake',marigold:'ranch',cass:'town',ines:'orch',odessa:'town'};
  for(const k of ks){const v=P[home[k]],h=views.find(q=>q[1]===home[k])[0];S.time=h*60;X.snapLight();const n=X.npc[k];n.pos.set(v[0]+1,ground(v[0]+1,v[1]+2),v[1]+2);n.g.visible=true;n.yaw=n.g.rotation.y=Math.atan2(v[2][0],v[2][2]);n.setTool(null);n.fish=n.play1=n.sit=false;n.loop=false;n.play('wave',2.4);const b=V(v[0],height(v[0],v[1])+1.6,v[1]);X.setCine({t:0,wide:1,f:t=>{const a=t*.035;return[V(b.x+v[2][0]*Math.cos(a)+v[2][2]*Math.sin(a),b.y+v[2][1],b.z+v[2][2]*Math.cos(a)-v[2][0]*Math.sin(a)),b]}});caption(ui.face(k),FOLK[k].n,EPI[k][X.level(k)>=4?0:1]);await fade(false,700);await wait(5200);await fade(true,500);n.g.visible=false}
  caption();S.time=1290;X.snapLight();X.setCine({t:0,wide:1,f:t=>[V(OAK[0]+Math.sin(.3+t*.03)*24,height(...OAK)+7+t*.35,OAK[1]+Math.cos(.3+t*.03)*24),V(OAK[0],height(...OAK)+7,OAK[1])]});X.lampsUp(70);await fade(false,900);await credits();
  await fade(true,900);X.setCine(null);S.time=t0;S.weather=w0;X.snapLight();if(r0)X.setRoom(r0);X.P.g.visible=true;if(X.pet)X.pet.g.visible=true;X.setFolk();X.unmood();$('hud').classList.add('on');X.lock(false);X.snap();if(!S.end||S.end===1){S.end=2;S.owedKeeper=1}X.save()}
let skip=false;const wait=ms=>new Promise(r=>{const t=performance.now(),i=setInterval(()=>{if(skip||performance.now()-t>ms){skip=false;clearInterval(i);r()}},60)});
export const skipNext=()=>{skip=true};
function caption(pic,n,t){const c=$('cap');c.hidden=!pic;if(pic){c.innerHTML='<img alt=""><div><b></b><p></p></div>';c.children[0].src=pic;c.querySelector('b').textContent=n;c.querySelector('p').textContent=t}}
async function credits(){const S=X.S,s=S.stats,r=(a,b)=>`<p><span>${a}</span><b>${ui.esc(b)}</b></p>`,c=$('cred');const best=Object.entries(S.shipped).sort((a,b)=>b[1]-a[1])[0],pal=Object.keys(S.friends).sort((a,b)=>S.friends[b].p-S.friends[a].p)[0];
  c.innerHTML=`<div><h2>Tansy Hollow</h2><h3>${ui.esc(S.farm)} Farm</h3>${r('Kept by',S.name)}${r('Days in the hollow',ui.fmt(absDay(S)))}${r('Crops sent to market',ui.fmt(s.shipCrop||0))}${best?r('Grown the most',ITEMS[best[0]].n):''}${r('Fish landed',ui.fmt(s.fish||0))}${r('Dishes cooked',ui.fmt(Object.values(S.cooked).reduce((a,b)=>a+b,0)))}${r('Notes answered',ui.fmt(s.quests||0))}${r('Closest friend',FOLK[pal].n)}${S.spouse?r('Came home to',FOLK[S.spouse].n):''}${r('Good company','The '+S.pet)}<h3>The people of the hollow</h3>${Object.keys(FOLK).filter(k=>here(S,k)).map(k=>`<p class="c">${FOLK[k].n}</p>`).join('')}<h3>Made by</h3><p class="c">Produced by Jack Orville Rose Jr</p><p class="c">3D graphics by three.js</p><p class="c">Lettering in Sansita and Cabin</p><h2 class="z">Thank you for staying</h2></div>`;c.hidden=false;const d=c.firstChild,H=d.offsetHeight+innerHeight;const t0=performance.now(),dur=matchMedia('(prefers-reduced-motion:reduce)').matches?9000:Math.max(22000,H*17);await new Promise(res=>{const st=()=>{const u=(performance.now()-t0)/dur;d.style.transform=`translateY(${innerHeight-u*H}px)`;if(u>=1||skip){skip=false;res()}else requestAnimationFrame(st)};st()});c.hidden=true}
