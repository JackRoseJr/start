const fs=require('fs'),vm=require('vm');for(const f of['engine','levels'])vm.runInThisContext(fs.readFileSync(__dirname+'/../js/'+f+'.js','utf8'));
const{Game,S,DIRS,angDiff}=SIM,D4=Object.values(DIRS),hyp=Math.hypot;
const only=process.argv[2]?process.argv[2].split(',').map(Number):CHAPTERS.map((_,i)=>i+1);const verbose=process.argv.includes('-v'),dump=process.argv.includes('-d');
const GOD=!process.argv.includes('--mortal');
function run(n){
 const def=CHAPTERS[n-1];let g=new Game(def,null,{god:GOD}),deaths=0,log=[];const W=g.w.W;
 console.log(`\n== ${n} ${def.name}  ${g.w.W}x${g.w.D} cells=${g.w.open.reduce((a,b)=>a+b,0)} ents=${g.ents.length} warn:${g.w.warn.slice(0,5).join('; ')||'none'}`);
 if(dump){for(let z=0;z<g.w.D;z++){let r='';for(let x=0;x<W;x++){const i=z*W+x;r+=!g.w.open[i]?' ':g.w.haz[i]?g.w.haz[i][0]:g.w.pool[i]?'~':'.'}console.log(r)}}
 const cc=i=>[(i%W+.5)*S,((i/W|0)+.5)*S];
 const solidBoxes=()=>g.boxes.filter(b=>!b.off&&!(b.e.t==='plat'));
 const plats=g.ents.filter(e=>e.t==='plat');
 function node(i){ // standing height or null / swim
  if(!g.isOpen(i))return null;const[x,z]=cc(i),w=g.w;let h=w.fl[i],ok=!w.haz[i];
  for(const b of solidBoxes())if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1){if(b.e.t==='door'){if(b.e.open<1)return null;continue}if(b.e.t==='column')return null;if(b.y1>h){h=b.y1;ok=true}}
  if(w.ce[i]-h<1.75&&!w.pool[i])return null;
  if(w.pool[i]){const l=g.pools[w.pool[i]].y;if(l-h>1.1)return{sw:1,l,lo:h,hi:Math.min(l,w.ce[i])}}
  return ok?{h}:null}
 const doorBetween=(a,b,h)=>{const[ax,az]=cc(a),[bx,bz]=cc(b);for(const d of g.ents)if(d.t==='door'&&d.open<1&&h<d.box.y1){for(let t=0;t<=1;t+=.05){const x=ax+(bx-ax)*t,z=az+(bz-az)*t;if(x>=d.box.x0-.1&&x<=d.box.x1+.1&&z>=d.box.z0-.1&&z<=d.box.z1+.1)return true}}return false};
 const open=(i,h)=>g.isOpen(i)&&g.w.ce[i]>h+1.8&&g.w.fl[i]<h+.6&&!solidBoxes().some(b=>{const[x,z]=cc(i);return b.e.t==='column'&&x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1});
 function graph(start){const N=new Map(),nd=i=>{if(!N.has(i))N.set(i,node(i));return N.get(i)};const dist=new Map([[start,0]]),prev=new Map(),q=[[0,start]];
  const add=(a,b,c,k)=>{const d=dist.get(a)+c;if(!(dist.get(b)<=d)){dist.set(b,d);prev.set(b,[a,k]);q.push([d,b])}};
  const ends=e=>[[e.a[0],e.a[1],e.a[2]],[e.a[0]+e.to[0]*S,e.a[1]+(e.to[2]||0),e.a[2]+e.to[1]*S]];
  while(q.length){let m=0;for(let k=1;k<q.length;k++)if(q[k][0]<q[m][0])m=k;const[d,a]=q.splice(m,1)[0];if(d>dist.get(a))continue;
   if(typeof a==='string'){const[pi,en]=a.slice(1).split(':').map(Number),pe=plats[pi],E=ends(pe);add(a,'P'+pi+':'+(1-en),8,{t:'ride'});const[x,y,z]=E[en];
     for(const[dx,dz]of D4)for(const s of[1,2]){const j=g.ci(x+dx*S*s,z+dz*S*s),b=nd(j);if(b&&!b.sw&&b.h-y<=(s>1?1.5:2.9)&&b.h-y>-4&&(s<2||open(g.ci(x+dx*S,z+dz*S),y)))add(a,j,3,{t:s>1?'jump':'walk',plat:1});}
     plats.forEach((o,oi)=>{if(o!==pe&&g.has(o.needs))ends(o).forEach((F,fe)=>{const dd=hyp(F[0]-x,F[2]-z);if(dd<4.1&&Math.abs(F[1]-y)<1&&(Math.abs(F[0]-x)<.1||Math.abs(F[2]-z)<.1))add(a,'P'+oi+':'+fe,6,{t:'pp'})})});continue}
   const A=nd(a);if(!A)continue;const[x,z]=cc(a);
   for(const[dx,dz]of D4){const b=a+dx+dz*W,B=nd(b);
    if(B&&!doorBetween(a,b,A.sw?A.lo:A.h)){
     if(A.sw&&B.sw){if(Math.min(A.hi,B.hi)-Math.max(A.lo,B.lo)>=1)add(a,b,1.5,{t:'swim'})}
     else if(A.sw){if(B.h-A.l<=1.45&&g.w.ce[a]>A.l+1.2&&B.h>A.lo-.1)add(a,b,3,{t:'out'})}
     else if(B.sw){if(B.l<=A.h+1&&A.h-B.l<4)add(a,b,2,{t:'in'})}
     else{const dh=B.h-A.h;if(dh<=3.01&&dh>=-5&&(dh<=0||g.w.ce[a]>B.h+.25))add(a,b,1+(dh>1?2:0)+(g.ents.some(e=>e.t==='crumble'&&g.ci(e.x,e.z)===b)?.5:0),{t:dh>1.02?'climb':'walk'})}}
    if(!A.sw){for(const s of[2,3]){const j=a+dx*s+dz*W*s,J=nd(j);if(!J||J.sw)continue;let ok=true;for(let k=1;k<s;k++)if(!open(a+dx*k+dz*W*k,A.h))ok=false;const dh=J.h-A.h;if(ok&&!doorBetween(a,j,A.h)&&(s===2?dh<=2:dh<=.05)&&dh>=-4&&!(nd(a+dx+dz*W)&&s===2))add(a,j,s*2,{t:'jump',s})}
     plats.forEach((e,pi)=>{if(g.has(e.needs))ends(e).forEach((E,en)=>{for(const s of[0,1,2])if(Math.abs(E[0]-x-dx*S*s)<.1&&Math.abs(E[2]-z-dz*S*s)<.1&&E[1]-A.h<=2&&E[1]-A.h>-3)add(a,'P'+pi+':'+en,4,{t:s>1?'jump':'walk',plat:1})})})}
   }}
  return{dist,prev,nd}}
 const cell=()=>g.ci(g.p.x,g.p.z);
 const I=o=>Object.assign({mx:0,mz:0,cam:g.p.yaw,pitch:0},o);
 let steps=0,minAir=1;const hurt={};
 const tick=o=>{const inp=I(o);if(g.target(inp))inp.fire=true;g.step(1/60,inp);steps++;minAir=Math.min(minAir,g.p.air);for(const e of g.ev){if(e.k==='dead')hurt[e.why]=(hurt[e.why]||0)+1}g.ev.length=0;if(g.p.st==='dead'){deaths++;log.push('died '+g.p.why+' at '+where());g=g.respawned();return false}return true};
 const where=()=>{const i=cell();return g.w.room[i]+'('+(i%W)+','+(i/W|0)+') y'+g.p.y.toFixed(1)};
 const to=(x,z,m=1)=>{const dx=x-g.p.x,dz=z-g.p.z,l=hyp(dx,dz)||1,k=Math.min(m,l*2.2);return{mx:dx/l*k,mz:dz/l*k,d:l}};
 function center(x,z,tol=.18,lim=240){for(let k=0;k<lim;k++){const q=to(x,z);if(q.d<tol&&g.p.st==='free'&&g.p.ground)return true;if(!tick({mx:q.mx,mz:q.mz}))return false}return hyp(x-g.p.x,z-g.p.z)<.6}
 function leap(tx,tz,ty,climb,moving){ // run toward and jump at the edge
  const sx=g.p.x,sz=g.p.z,dx=Math.sign(Math.round((tx-sx)/1.2)),dz=Math.sign(Math.round((tz-sz)/1.2));let jumped=0;const i0=cell(),on=g.p.box&&g.p.box.e.t==='plat'?g.p.box:null;
  for(let k=0;k<200;k++){const t=moving?moving():[tx,tz],q=to(t[0],t[1]);let l=hyp(t[0]-g.p.x,t[1]-g.p.z)||1,o={mx:(t[0]-g.p.x)/l,mz:(t[1]-g.p.z)/l};
   if(l<.5&&g.p.ground&&g.p.st==='free'&&k>5)return true;if(l<1){o.mx*=l;o.mz*=l}
   if(!jumped){let e;const b=on||{x0:(i0%W)*S,x1:(i0%W+1)*S,z0:(i0/W|0)*S,z1:((i0/W|0)+1)*S};e=dx>0?b.x1-g.p.x:dx<0?g.p.x-b.x0:dz>0?b.z1-g.p.z:g.p.z-b.z0;if(e<(climb?.5:.16)&&g.p.ground){o.jump=true;jumped=1}}
   else if(climb&&g.p.ground&&k%40===39&&g.p.y<ty-.5)o.jump=true;
   if(!tick(o))return false}
  return false}
 function goEdge(a,b,k,G){
  const pos=n=>typeof n==='string'?(()=>{const[pi,en]=n.slice(1).split(':').map(Number),e=plats2()[pi];return{e,en,x:e.a[0]+(en?e.to[0]*S:0),z:e.a[2]+(en?e.to[1]*S:0),y:e.a[1]+(en?(e.to[2]||0):0)}})():(()=>{const[x,z]=cc(n);return{x,z}})();
  const P=pos(b);
  if(typeof b==='string'&&typeof a!=='string'){const[ax,az]=cc(a);if(!center(ax,az))return false;for(let w=0;w<1500;w++){if(hyp(P.e.x-P.x,P.e.z-P.z)<.2&&Math.abs(P.e.y-P.y)<.3&&!(P.e.k>.02&&P.e.k<.98))break;if(!tick({}))return false}
    return k.t==='jump'?leap(P.x,P.z,P.y,0,()=>[P.e.x,P.e.z]):P.y-g.p.y>.5?leap(P.x,P.z,P.y,1,()=>[P.e.x,P.e.z]):(()=>{for(let q=0;q<150;q++){const o=to(P.e.x,P.e.z);if(o.d<.3&&g.p.box&&g.p.box.e===P.e)return true;if(!tick({mx:o.mx,mz:o.mz}))return false}return false})()}
  if(k.t==='ride'){for(let w=0;w<1500;w++){const o=to(P.e.x,P.e.z);if(hyp(P.e.x-P.x,P.e.z-P.z)<.15&&Math.abs(P.e.y-P.y)<.15)return true;if(!tick(o.d>.12?{mx:o.mx,mz:o.mz}:{}))return false;if(!g.p.box||g.p.box.e!==P.e){if(w>20&&g.p.ground)return false}}return false}
  if(k.t==='pp'){const me=pos(a).e;for(let w=0;w<3000;w++){const o=to(me.x,me.z);if(hyp(P.e.x-me.x,P.e.z-me.z)<4.05&&P.e.k*(P.en?1:-1)>=(P.en?.95:-.05))return leap(P.x,P.z,P.y,0,()=>[P.e.x,P.e.z]);if(!tick(o.d>.12?{mx:o.mx,mz:o.mz}:{}))return false}return false}
  if(k.t==='walk'||k.t==='in'){for(let q=0;q<260;q++){const o=to(P.x,P.z);if(o.d<.35&&(g.p.st==='swim'||g.p.st==='free'&&g.p.ground))return true;const l=Math.max(.6,1);if(!tick({mx:o.mx*l,mz:o.mz*l}))return false}return false}
  if(k.t==='climb'||k.t==='jump'){if(typeof a!=='string'){const[ax,az]=cc(a);if(!center(ax,az))return false}const y=G.nd(b).h;return leap(P.x,P.z,y,k.t==='climb')}
  if(k.t==='swim'){const A=G.nd(a),B=G.nd(b),lo=Math.max(A.lo,B.lo),hi=Math.min(A.hi,B.hi),ty=Math.min(hi-1.05,Math.max(lo+.1,B.want!==undefined?B.want:(B.hi<B.l-.1||A.hi<A.l-.1)?(lo+hi)/2-.5:hi-1.25));
    for(let q=0;q<700;q++){const o=to(P.x,P.z),dy=ty-g.p.y,ok=Math.abs(dy)<.25;if(o.d<.4&&ok)return true;const ax=cc(a);let m=(ok||hyp(g.p.x-ax[0],g.p.z-ax[1])<.5&&false)?o:to(ax[0],ax[1]);if(!ok&&cell()===b)m=o;if(!tick({mx:m.mx,mz:m.mz,up:dy>.2,down:dy<-.2}))return false}return false}
  if(k.t==='out'){for(let q=0;q<700;q++){const o=to(P.x,P.z);if(g.p.st==='free'&&g.p.ground&&o.d<.5)return true;const A=G.nd(a),need=g.p.st==='swim'&&g.p.y<A.l-1.35;const l=hyp(P.x-g.p.x,P.z-g.p.z)||1;if(!tick(need?{up:true}:{mx:(P.x-g.p.x)/l*Math.min(1,l*2),mz:(P.z-g.p.z)/l*Math.min(1,l*2)}))return false}return false}
 }
 const plats2=()=>g.ents.filter(e=>e.t==='plat');
 function goals(){const o=[];for(const e of g.ents){if(e.gone)continue;const c=g.ci(e.x,e.z);
   if(e.t==='item')o.push({e,c:[c],p:0,take:1});
   if(e.t==='lever'&&!g.flags[e.id])o.push({e,c:[c],p:1,use:1});
   if(e.t==='lock'&&!g.flags[e.id]&&g.p.items[e.need])o.push({e,c:[c],p:0,use:1});
   if(e.t==='dial'&&!g.flags[e.id])o.push({e,c:[c],p:1,use:e.sol>e.v?e.sol-e.v:4+e.sol-e.v});
   if(e.t==='brazier'&&!e.lit&&!g.flags[e.seq]&&e.seq!=='pyre'&&!g.ents.some(q=>q.t==='brazier'&&q.seq===e.seq&&!q.lit&&q.ord<e.ord))o.push({e,c:[c],p:1,use:1});
   if(e.t==='plate'&&!g.flags[e.id]){const b=g.ents.find(b=>b.t==='block');o.push({e:b,plate:e,c:[],p:1,push:1})}
   if(e.t==='target'&&!g.flags[e.id])o.push({e,p:1,shoot:1});
   if(e.t==='secret'){const s=[c];for(const[dx,dz]of D4)s.push(c);o.push({e,c:[c],p:3,take:1})}
   if(e.t==='lantern'&&g.has(e.needs))o.push({e,c:[c],p:9,use:1})}
  for(const f of g.foes)if(f.grp&&!f.dead&&!f.hidden&&f.k!=='boss')o.push({f,p:2,hunt:1});
  const b=g.foes.find(f=>f.k==='boss');if(b&&!b.dead)o.push({boss:b,p:2});return o}
 let fails=0;const skip=new Map();const key=o=>o.boss?'boss':(o.f?'f'+o.f.e.i:'e'+o.e.i+(o.plate?'p':''));
 while(!g.done&&steps<60*60*25&&fails<40){
  for(let k=0;k<400&&!(g.p.st==='swim'||g.p.st==='free'&&g.p.ground);k++)tick({});
  let st=cell();const onp=g.p.box&&g.p.box.e.t==='plat'?g.p.box.e:null;if(onp){const pi=plats2().indexOf(onp);st='P'+pi+':'+(onp.k>.5?1:0)}
  const G=graph(st),R=i=>G.dist.has(i)&&(typeof i==='string'||G.nd(i));let best=null;
  for(const o of goals()){let c=null,d=1e9;
   if(o.push){const e=o.e,pl=o.plate,dir=[Math.sign(Math.round(pl.x-e.x)),Math.sign(Math.round(pl.z-e.z))],j=g.ci(e.x-dir[0]*S,e.z-dir[1]*S);o.dir=dir;if(R(j)){c=j;d=G.dist.get(j)}}
   else if(o.shoot){for(const[i,dd]of G.dist)if(typeof i!=='string'&&dd<d&&G.nd(i)&&!G.nd(i).sw){const[x,z]=cc(i);if(hyp(x-o.e.x,z-o.e.z)<18&&g.los(x,G.nd(i).h+1.35,z,o.e.x,o.e.y+1.2,o.e.z)){c=i;d=dd}}}
   else if(o.hunt||o.boss){const f=o.f||o.boss;if(o.boss){const br=g.ents.filter(e=>e.t==='brazier'&&e.seq==='pyre'&&!e.lit&&!e.off);for(const e of br){const j=g.ci(e.x,e.z);if(R(j)&&G.dist.get(j)<d){c=j;d=G.dist.get(j);o.br=e}}if(f.bare||!c){c=typeof st==='string'?null:st;d=0}}else for(const[i,dd]of G.dist)if(typeof i!=='string'&&G.nd(i)&&!G.nd(i).sw){const[x,z]=cc(i),q=hyp(x-f.x,z-f.z);if(q<9&&dd<d&&g.los(x,G.nd(i).h+1.3,z,f.x,f.y+f.h*.6,f.z)){c=i;d=dd}}}
   else for(const j of o.c)if(R(j)&&G.dist.get(j)<d){c=j;d=G.dist.get(j)}
   if(c===null)continue;const s=(skip.get(key(o))||0);const sc=o.p*1000+d+s*4000;if(!best||sc<best.sc)best={o,c,sc}}
  if(!best){log.push('STUCK no goal at '+where()+' flags='+Object.keys(g.flags).filter(k=>g.flags[k])+' open goals: '+goals().map(o=>o.e?o.e.t+':'+(o.e.id||''):'foe').join(','));break}
  const o=best.o,path=[];const before=JSON.stringify([g.flags,Object.keys(g.p.items),g.stats.secrets,g.ents.filter(e=>e.lit).length]);for(let n=best.c;n!==st;){const p=G.prev.get(n);path.unshift([p[0],n,p[1]]);n=p[0]}
  if(verbose)console.log((steps/60|0)+'s',where(),'->',key(o),o.e?o.e.t+' '+(o.e.id||''):o.f?o.f.k:'',path.length);
  let ok=true;const fk=Object.keys(g.flags).filter(k=>g.flags[k]).length,g0=g;
  if(o.take&&G.nd(best.c).sw)G.nd(best.c).want=Math.max(G.nd(best.c).lo+.1,o.e.y);
  for(const[a,b,k]of path){if(!goEdge(a,b,k,G)){ok=false;log.push(`fail ${k.t} ${typeof a==='string'?a:(a%W)+','+(a/W|0)}->${typeof b==='string'?b:(b%W)+','+(b/W|0)} at ${where()} st=${g.p.st} goal=${key(o)}`);break}if(g!==g0){ok=false;break}if(g.done)break}
  if(ok&&!g.done){
   if(o.use){const swim=g.p.st==='swim';if(!swim)center(o.e.x,o.e.z,.5);for(let u=0;u<o.use&&!g.done;u++){tick({use:true});for(let k=0;k<40&&!g.done;k++)tick({})}for(let k=0;k<20&&!g.done;k++)tick({})}
   if(o.take){for(let k=0;k<60&&!o.e.gone;k++){const q=to(o.e.x,o.e.z),dy=o.e.y-g.p.y;tick({mx:q.mx,mz:q.mz,down:g.p.st==='swim'&&dy<-.3,up:g.p.st==='swim'&&dy>.3})}}
   if(o.shoot||o.hunt)for(let k=0;k<120;k++){const f=o.f||o.e;tick({cam:Math.atan2(f.x-g.p.x,f.z-g.p.z)});if(o.f&&o.f.dead)break}
   if(o.push){const e=o.e,d=o.dir;for(let k=0;k<30;k++)tick({mx:d[0]*.5,mz:d[1]*.5});tick({use:true});for(let k=0;k<700&&!g.flags[o.plate.id];k++)tick({mx:d[0],mz:d[1]});for(let k=0;k<70;k++)tick({});tick({jump:true});for(let k=0;k<20;k++)tick({})}
   if(o.boss){if(o.br&&!o.boss.bare){center(o.br.x,o.br.z,.6);tick({use:true})}for(let k=0;k<200;k++){tick({cam:Math.atan2(o.boss.x-g.p.x,o.boss.z-g.p.z)});if(o.boss.dead||!o.boss.bare&&k>60)break}}
   for(let k=0;k<110&&!g.done;k++){if(g.ents.some(e=>e.t==='door'&&e.open>0&&e.open<1&&g.has(e.needs)))tick({});else break}
   if(!g.done&&!o.boss&&!o.hunt&&before===JSON.stringify([g.flags,Object.keys(g.p.items),g.stats.secrets,g.ents.filter(e=>e.lit).length])){log.push('no effect: '+key(o)+' '+(o.e?o.e.t:'')+' at '+where());ok=false}}
  if(!ok&&!g.done){fails++;skip.set(key(o),(skip.get(key(o))||0)+1)}
 }
 console.log(g.done?'  COMPLETE':'  ** NOT COMPLETE',`time ${(steps/60/60).toFixed(1)} min, deaths ${deaths} ${JSON.stringify(hurt)}, fails ${fails}, secrets ${g.stats.secrets}/${g.secretsTotal}, foes ${g.stats.foes}/${g.foes.length}, hits ${g.stats.hits}, min breath ${(minAir*38).toFixed(0)}s`);
 for(const l of log.slice(0,verbose?99:9))console.log('   -',l);return g.done}
let ok=0;for(const n of only)ok+=run(n)?1:0;console.log('\n'+ok+'/'+only.length+' chapters completed');
