// Plays every stage with a search over real moves and reports any that cannot be finished, or any spool out of reach.
//   node check_stages.js        (or add a stage number, 0 to 11)
require('../js/levels.js');const G=globalThis.G;let bad=0;
const only=process.argv[2];
G.STAGES.forEach((st,si)=>{ if(only&&+only!==si)return;
 const L=G.parse(st);L.gates.forEach(g=>g.open=1);
 const A=[{r:1},{r:1,jh:1,J:1},{},{jh:1,J:1},{l:1},{l:1,jh:1,J:1}];
 if(st.boss){console.log(si,st.name,L.W,'arena');return}
 const goal=L.goal.x;const mk=()=>({x:80,y:420,vx:0,vy:0,on:true,pl:-1,coy:0,buf:0,face:1});
 let front=[{p:mk(),t:0}],seen=new Set(),best=0,done=null,N=8;const got=new Set();
 for(let d=0;d<6000&&front.length&&!done;d++){const nx=[];
  for(const s of front)for(const a of A){ if(s.p.on===false&&a.J&&!s.p.rise)continue;
   const p={...s.p};let dead=0;p.wings=0;
   for(let i=0;i<N;i++){G.move(p,{l:a.l,r:a.r,jh:a.jh,j:a.J&&i===0&&s.p.on},L,s.t+i+1);if(p.y>1500||!isFinite(p.y)){dead=1;break}
    for(const q of L.spikes)if(p.x>q.x-6&&p.x<q.x+q.w+6&&p.y>q.y-14&&p.y<q.y+30)dead=1}
   if(dead)continue; const t=s.t+N; 
   const floor=(()=>{for(let k=-60;k<=60;k+=20){}return 900})(); if(p.y>1300)continue;
   L.spools.forEach((q,i)=>{if(Math.abs(p.x-q.x)<34&&Math.abs(p.y-34-q.y)<46)got.add(i)});
   const key=[p.x/20|0,p.y/20|0,p.vx/2.7|0,p.vy/5|0,p.on|0,(t/40|0)%7].join();
   if(seen.has(key))continue;seen.add(key);if(p.x>best)best=p.x;if(p.x>=goal){done=t;break}nx.push({p,t})}
  nx.sort((a,b)=>b.p.x-a.p.x);
  front=nx.slice(0,1500);
  }
 let miss=[];L.spools.forEach((q,qi)=>{let ok=0;for(const back of [760,300,120]){const x0=Math.max(80,q.x-back),g=G.ground(L,x0);if(!isFinite(g))continue;
  let fr=[{p:{...mk(),x:x0,y:g},t:0}],sn=new Set();for(let d=0;d<90&&fr.length&&!ok;d++){const nx=[];for(const s of fr)for(const a of A){const p={...s.p};let dead=0;for(let i=0;i<8;i++){G.move(p,{l:a.l,r:a.r,jh:a.jh,j:a.J&&i===0&&s.p.on},L,s.t+i+1);if(p.y>1300)dead=1;if(Math.abs(p.x-q.x)<34&&Math.abs(p.y-34-q.y)<46)ok=1}
   if(dead||Math.abs(p.x-q.x)>800)continue;const k=[p.x/24|0,p.y/24|0,p.vx/3|0,p.vy/5|0,p.on|0,((s.t+8)/40|0)%7].join();if(sn.has(k))continue;sn.add(k);nx.push({p,t:s.t+8})}fr=nx.slice(0,6000)}if(ok)break}
  if(!ok)miss.push(qi+'@'+q.x+','+q.y)});
 if(!done||miss.length)bad++; if(miss.length)console.log('  spool out of reach',miss.join(' '));
 console.log(si,st.name,'W',L.W,done?'OK '+(done/60).toFixed(0)+'s':'STUCK at '+best.toFixed(0)+' of '+goal,'sparks',L.sparks.length,'foes',L.foes.length,'spools',L.spools.length,'crates',L.crates.length);
});
process.exit(bad)
