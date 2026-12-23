// ---------- ambient life: small moving things beside, above and below every path ----------
// Nothing here can be touched. It only doubles what moves on screen.
const LIFE_SET=[ // theme pattern, things in the air, things on posts, things on water, palette
 [/beach|pier|cape|surf/,['gull','gull','flut','ball'],['pin','flag','perch'],['fish','buoy'],['#ffffff','#ff6a4a','#ffd23a','#3fb8d8']],
 [/river|pond/,['flut','flut','gull','glow'],['perch','flag'],['fish','fish','buoy'],['#ffe06a','#7fe0ff','#ff8ac0','#ffffff']],
 [/jungle|meadow|chase|bridge/,['flut','flut','gull','ball'],['pin','perch','flag'],[],['#ff7a3a','#ffd23a','#6fc8ff','#ff6aa8','#ffffff']],
 [/market|bonus/,['ball','ball','flut','gull'],['flag','lamp','pin','perch'],[],['#ff5a4a','#ffd23a','#5fc8a0','#6f8aff','#ff8ad0']],
 [/snow|frost/,['gull','glow','glow'],['flake','flag','perch','lamp'],[],['#ffffff','#bfe0ff','#8fd0ff','#ff6a6a']],
 [/sky|station/,['glow','glow','ball','gull'],['cog','perch','lamp'],[],['#fff2a8','#bfd0ff','#ff9ad0','#8ff0e0']],
 [/factory|works|spire|lab|band|mine/,['glow','glow'],['cog','cog','vent','lamp','perch'],['bub'],['#ffb23a','#ffe08a','#ff7a3a','#9fe0ff']],
 [/sludge|sewer/,['glow','glow'],['lamp','cog','vent','perch'],['bub','bub'],['#aaff5a','#7ff0d0','#ffe08a','#c8a0ff']],
 [/./,['glow','glow','flut','gull'],['lamp','perch','flag'],['fish','buoy'],['#fff0a0','#bfa8ff','#8fe8ff','#ffd0a0']]];
const LIFE_TIGHT=/sludge|lab|dark|sewer|crypt|temple|mossy|factory|works|station|ruins|ruin2|frost|spire|market/,LIFE_K=1.55;
const LIFE_DARK=/ruins|ruin2|temple|mossy|dark|crypt|night|moonj|pond|sewer|sludge|lab/;
const LG={ // shared shapes, built once
 wing:c=>once('lw'+c,()=>{const g=new Geo();g.quad([0,0,-.13],[0,0,.15],[.36,0,.24],[.34,0,-.2],[0,1,0],c);g.quad([.04,.004,-.02],[.04,.004,.1],[.24,.004,.14],[.22,.004,-.08],[0,1,0],mul(C3(c),.72));return g}),
 fbody:()=>once('lfb',()=>{const g=new Geo();g.tube([0,0,-.15],[0,0,.15],.036,.022,'#3a2a30',{n:6});g.ball(0,.01,.17,.045,.045,.045,'#3a2a30',{a:6,b:5});return g}),
 bwing:c=>once('lbw'+c,()=>{const g=new Geo();g.quad([0,0,-.1],[0,0,.14],[.62,0,.06],[.56,0,-.12],[0,1,0],c);g.tri([.56,0,-.12],[.62,0,.06],[.84,0,-.1],[0,1,0],mul(C3(c),.8));return g}),
 bbody:c=>once('lbb'+c,()=>{const g=new Geo();g.ball(0,0,0,.14,.13,.3,c,{a:9,b:7});g.ball(0,.08,.27,.105,.1,.11,c,{a:8,b:6});g.tube([0,.07,.35],[0,.04,.5],.04,0,'#f0a030',{n:6});g.tri([-.1,0,-.26],[.1,0,-.26],[0,.03,-.5],[0,1,0],mul(C3(c),.8));g.ball(.07,.11,.32,.022,.022,.022,'#201820',{a:5,b:4});g.ball(-.07,.11,.32,.022,.022,.022,'#201820',{a:5,b:4});return g}),
 fish:c=>once('lfi'+c,()=>{const g=new Geo();g.ball(0,0,0,.09,.15,.3,c,{a:9,b:7,c2:'#ffffff'});g.tri([0,.02,-.26],[0,.2,-.5],[0,-.2,-.5],[1,0,0],mul(C3(c),.75));g.tri([0,.12,.04],[0,.26,-.08],[0,.12,-.14],[1,0,0],mul(C3(c),.75));g.ball(.07,.04,.2,.025,.025,.025,'#201820',{a:5,b:4});g.ball(-.07,.04,.2,.025,.025,.025,'#201820',{a:5,b:4});return g}),
 ring:()=>once('lrg',()=>{const g=new Geo();g.ring(0,0,0,.34,.035,'#ffffff',{n:14,m:4});return g}),
 buoy:c=>once('lbu'+c,()=>{const g=new Geo();g.ball(0,.1,0,.3,.26,.3,c,{a:10,b:7});g.ring(0,.12,0,.3,.05,'#ffffff',{n:12,m:5});g.tube([0,.3,0],[0,.95,0],.035,.03,'#5a4a3a',{n:6});g.ball(0,1,0,.09,.09,.09,'#ffe06a',{a:7,b:5,e:.9});return g}),
 lily:c=>once('lli'+c,()=>{const g=new Geo();g.tube([0,0,0],[0,.04,0],.5,.5,'#3f9a4a',{n:12,cap:1});for(let i=0;i<6;i++){const a=i/6*TAU;g.ball(cos(a)*.1,.14,sin(a)*.1,.08,.12,.08,c,{a:6,b:5})}g.ball(0,.16,0,.06,.06,.06,'#ffe06a',{a:6,b:5,e:.5});return g}),
 post:(h,c)=>once('lpo'+h+c,()=>{const g=new Geo();g.tube([0,-7,0],[0,h,0],.07,.05,c,{n:7,l:TX.bark});return g}),
 pin:(a,b)=>once('lpi'+a+b,()=>{const g=new Geo();for(let i=0;i<4;i++){const q=i/4*TAU,p=q+1.1;g.tri([0,0,.02],[cos(q)*.5,sin(q)*.5,.02],[cos(p)*.34,sin(p)*.34,.1],[0,0,1],i%2?a:b)}g.ball(0,0,.08,.06,.06,.06,BRASS,{a:7,b:5});return g}),
 flake:()=>once('lfk',()=>{const g=new Geo();for(let i=0;i<6;i++){const q=i/6*TAU,c=cos(q),s=sin(q);g.tube([0,0,0],[c*.42,s*.42,0],.03,.015,'#eaf6ff',{n:5,e:.55});for(const d of[-1,1])g.tube([c*.26,s*.26,0],[c*.26+cos(q+d*.9)*.14,s*.26+sin(q+d*.9)*.14,0],.022,.01,'#cfe8ff',{n:4,e:.55})}return g}),
 cog:R=>once('lcg'+R,()=>{const g=new Geo();D.gear(g,0,0,0,R,R>.5?BRASS2:BRASS,'xy',.14);g.ball(0,0,0,.1,.1,.12,'#6a4a22',{a:7,b:5});return g}),
 flag:c=>once('lfg'+c,()=>{const g=new Geo();g.tri([0,0,0],[0,-.46,0],[.9,-.23,0],[0,0,1],c);g.tri([0,-.08,.003],[0,-.38,.003],[.5,-.23,.003],[0,0,1],mul(C3(c),.78));return g}),
 arm:c=>once('lar'+c,()=>{const g=new Geo();g.tube([0,-7,0],[0,2.5,0],.07,.05,c,{n:7,l:TX.bark});g.tube([0,2.4,0],[.62,2.5,0],.04,.035,c,{n:6});return g}),
 lamp:c=>once('llm'+c,()=>{const g=new Geo();D.lantern(g,0,-.55,0,c);return g}),
 bird:c=>once('ltb'+c,()=>{const g=new Geo();g.tube([-.3,0,0],[.3,0,0],.035,.035,'#5a4a3a',{n:6});g.ball(0,.2,0,.15,.17,.21,c,{a:9,b:7,l:TX.metal});g.ball(0,.4,.11,.11,.11,.12,c,{a:8,b:6,l:TX.metal});g.tube([0,.39,.2],[0,.36,.36],.04,0,'#e05a3a',{n:6});g.ball(.07,.44,.18,.025,.025,.025,'#201820',{a:5,b:4});g.ball(-.07,.44,.18,.025,.025,.025,'#201820',{a:5,b:4});g.tri([-.08,.16,-.16],[.08,.16,-.16],[0,.3,-.42],[0,1,0],mul(C3(c),.75));return g}),
 key:()=>once('lky',()=>{const g=new Geo();g.tube([0,0,0],[0,0,-.2],.022,.022,BRASS,{n:5});g.ring(.07,0,-.26,.065,.022,BRASS,{n:8,m:4,pl:'xy'});g.ring(-.07,0,-.26,.065,.022,BRASS,{n:8,m:4,pl:'xy'});return g}),
 bub:c=>once('lbl'+c,()=>{const g=new Geo();g.ball(0,0,0,.16,.16,.16,c,{a:8,b:6,e:.7});return g}),
 ball:c=>once('lba'+c,()=>{const g=new Geo();g.ball(0,0,0,.34,.42,.34,c,{a:11,b:8});g.tube([0,-.4,0],[0,-.5,0],.05,.08,mul(C3(c),.8),{n:6});g.tube([0,-.5,0],[.05,-1.25,0],.008,.008,'#fff8e0',{n:3});return g}),
 glow:c=>once('lgl'+c,()=>{const g=new Geo();g.ball(0,0,0,.075,.075,.075,c,{a:7,b:5,e:1});return g})};
const LIFE={ // each returns a thing to add and a function that moves it
 flut(o,p){const c=p.c,G=new T3.Group(),a=mesh(LG.wing(c)),b=mesh(LG.wing(c));b.scale.x=-1;G.add(mesh(LG.fbody()),a,b);G.scale.setScalar(1.5+p.r*.8);const w=.5+p.r*.5,rx=1.2+p.q*1.6,rz=1.6+p.r*2;return[G,t=>{const u=t*w+p.ph,x=sin(u)*rx,z=sin(u*.63+1)*rz;G.position.set(o.x+x,o.y+sin(u*1.7)*.5+sin(t*5+p.ph)*.07,-(o.z+z));G.rotation.y=atan2(cos(u)*rx*w,-cos(u*.63+1)*.63*rz*w);const f=.25+abs(sin(t*13+p.ph))*1.05;a.rotation.z=f;b.rotation.z=-f}]},
 gull(o,p){const c=p.dark?'#3a3550':p.c,G=new T3.Group(),a=mesh(LG.bwing(c)),b=mesh(LG.bwing(c));b.scale.x=-1;G.add(mesh(LG.bbody(c)),a,b);G.scale.setScalar(1.4+p.r*.8);const w=(.22+p.r*.2)*(p.q<.5?1:-1),R=5+p.q*6;o.y+=1.6+p.r*2.5;return[G,t=>{const u=t*w+p.ph;G.position.set(o.x+cos(u)*R,o.y+sin(u*2)*.7,-(o.z+sin(u)*R*.6));G.rotation.y=atan2(-sin(u)*R*w,-cos(u)*R*.6*w);G.rotation.z=sin(u*2)*.25;const f=sin(t*7+p.ph)*.75;a.rotation.z=f;b.rotation.z=-f}]},
 glow(o,p){const m=mesh(LG.glow(p.c));m.userData.ns=1;const w=.4+p.r*.6;return[m,t=>{const u=t*w+p.ph;m.position.set(o.x+sin(u)*1.3,o.y+sin(u*1.3+2)*.7,-(o.z+cos(u*.8)*1.5));m.scale.setScalar(.9+.6*abs(sin(t*1.6+p.ph)))}]},
 ball(o,p){const m=mesh(LG.ball(p.c));m.scale.setScalar(1.1+p.r*.5);o.y+=1+p.r*2;return[m,t=>{const u=t*.5+p.ph;m.position.set(o.x+sin(u)*.5,o.y+sin(u*1.4)*.4,-(o.z+cos(u*.7)*.4));m.rotation.z=sin(u*1.4)*.16;m.rotation.x=cos(u)*.1}]},
 fish(o,p){const G=new T3.Group(),m=mesh(LG.fish(p.c)),s=mesh(LG.ring());s.userData.ns=1;s.rotation.x=0;G.add(m,s);m.scale.setScalar(1.2+p.r*.7);const per=2.6+p.r*3,len=1.6+p.q*1.6,hi=1.1+p.q*1.1,d=p.q<.5?1:-1;return[G,t=>{const k=((t/per+p.ph)%1+1)%1,j=k/.34;G.position.set(o.x,o.y,-o.z);if(j<1){m.visible=true;m.position.set(0,sin(j*PI)*hi-.1,-d*(j-.5)*len);m.rotation.y=d>0?0:PI;m.rotation.x=-(cos(j*PI))*1.1}else m.visible=false;const e=j<1?j:(j-1)*.6;s.position.set(0,.03,-d*(j<1?-.5:.5)*len);s.scale.setScalar(.4+e*2.2);s.visible=e<1}]},
 buoy(o,p){const m=mesh(p.lily?LG.lily(p.c):LG.buoy(p.c));m.rotation.y=p.ph;return[m,t=>{const u=t*1.3+p.ph;m.position.set(o.x,o.y+sin(u)*.07-.05,-o.z);m.rotation.z=sin(u*.8)*(p.lily?.04:.16);m.rotation.x=cos(u*.7)*(p.lily?.04:.12)}]},
 bub(o,p){const G=new T3.Group(),B=[0,1,2,3].map(i=>{const m=mesh(LG.bub(p.c));m.userData.ns=1;G.add(m);return m});G.position.set(o.x,o.y,-o.z);return[G,t=>{for(let i=0;i<4;i++){const k=((t*(.3+p.r*.2)+i*.25+p.ph)%1+1)%1,m=B[i];m.position.set(sin(i*2.4+p.ph)*.5+sin(t+i)*.08,k*1.9,cos(i*2.4+p.ph)*.5);m.scale.setScalar((.4+i*.18)*sin(min(1,k*1.25)*PI*.8)*(k>.92?(1-k)*12:1))}}]},
 pin(o,p,s){const G=new T3.Group(),r=mesh(LG.pin(p.c,p.c2));G.add(mesh(LG.post(2.3,'#8a6a48')),r);r.position.set(0,2.2,.08);r.scale.setScalar(1.3+p.r*.5);G.position.set(o.x,o.y,-o.z);G.rotation.y=s;const v=(3+p.r*4)*(p.q<.5?1:-1);return[G,t=>{r.rotation.z=t*v}]},
 flake(o,p,s){const G=new T3.Group(),r=mesh(LG.flake());G.add(mesh(LG.post(2.2,'#7f8ab0')),r);r.position.set(0,2.5,0);r.scale.setScalar(1.2+p.r*.5);G.position.set(o.x,o.y,-o.z);G.rotation.y=s;const v=.8+p.r;return[G,t=>{r.rotation.z=t*v;r.rotation.y=sin(t*1.1+p.ph)*.5}]},
 cog(o,p,s){const G=new T3.Group(),a=mesh(LG.cog(.6)),b=mesh(LG.cog(.4));G.add(mesh(LG.post(1.9,'#6a5a4a')),a,b);a.position.set(0,2.2,0);b.position.set(.86,2.72,0);G.position.set(o.x,o.y,-o.z);G.rotation.y=s;const v=(.7+p.r)*(p.q<.5?1:-1);return[G,t=>{a.rotation.z=t*v;b.rotation.z=-t*v*1.5+.3}]},
 flag(o,p,s){const G=new T3.Group(),f=mesh(LG.flag(p.c));G.add(mesh(LG.post(2.9,'#8a6a48')),f);f.position.set(0,2.85,0);G.position.set(o.x,o.y,-o.z);G.rotation.y=s;return[G,t=>{f.rotation.y=sin(t*2.3+p.ph)*.55+sin(t*5.1+p.ph)*.12;f.scale.x=1+sin(t*7+p.ph)*.07;f.rotation.z=sin(t*1.7+p.ph)*.08}]},
 lamp(o,p,s){const G=new T3.Group(),l=new T3.Group();l.add(mesh(LG.lamp(p.c)));G.add(mesh(LG.arm('#6a5a4a')),l);l.position.set(.6,2.5,0);G.position.set(o.x,o.y,-o.z);G.rotation.y=s+(p.q<.5?0:PI);return[G,t=>{l.rotation.z=sin(t*1.9+p.ph)*.34;l.rotation.x=cos(t*1.3+p.ph)*.12}]},
 vent(o,p){o.y+=.2;return LIFE.bub(o,{...p,c:'#f4f0e8'})},
 perch(o,p,s){const G=new T3.Group(),b=new T3.Group(),k=mesh(LG.key());b.add(mesh(LG.bird(p.c)),k);k.position.set(0,.26,-.2);G.add(mesh(LG.post(1.7,'#8a6a48')),b);b.position.set(0,1.72,0);G.position.set(o.x,o.y,-o.z);G.rotation.y=s+(p.q-.5)*1.2;return[G,t=>{const u=t*1.2+p.ph,n=max(0,sin(u*2))**6;b.rotation.x=n*.75;b.rotation.y=sin(u*.5)*.5;b.position.y=1.72+abs(sin(u*4))*.03;k.rotation.z=t*(2+p.r*3)}]}};
function addLife(L,S){const T=S.theme,th=L.theme,set=LIFE_SET.find(q=>q[0].test(th)),r=rng(L.id*77+5),side=L.cam==='side',dark=LIFE_DARK.test(th)||!!T.stars,liq=T.liq||(th==='surf'?{y:-.03,surf:1}:null);
 const tight=LIFE_TIGHT.test(th),moving=(L.figs||[]).length+L.ents.filter(e=>'emhp'.includes(e.t)).length,n=L.boss?18:clamp(round(moving*LIFE_K),34,290),len=L.boss?16:L.len,objs=[];
 const stopAt=z=>{let b=null,d=1e9;for(const s of L.stops){if(s.m!==undefined)continue;const q=z<s.z0?s.z0-z:z>s.z1?z-s.z1:0;if(q<d){d=q;b=s}}return b||{x:0,y:0,hw:L.hw||3}};
 for(let i=0;i<n;i++){const z=L.boss?-2+r()*len:(i+r())/n*len,st=stopAt(z),hw=L.boss?L.arena[0]+.6:(st.hw||L.hw||3),sd=side?-1:r()<.5?-1:1,B=L.boss?0:bendOf(L,z),u=r(),cls=u<.5?0:(liq&&set[3].length&&u>.78)?2:1;
  const kinds=set[cls+1],k=kinds[floor(r()*kinds.length)],pal=set[4],p={c:pal[floor(r()*pal.length)],c2:pal[floor(r()*pal.length)],r:r(),q:r(),ph:r()*TAU,dark,lily:th==='pond'};let o;
  if(cls===0)o={x:(st.x||0)+B+sd*(tight?r()*(hw+.6):hw*.4+.5+r()*(hw*.6+2.6)),y:st.y+(k==='gull'?(tight?3.4:4.2):k==='ball'?3.3:2.8)+r()*(tight?1.3:2.2),z};
  else if(cls===1)o={x:(st.x||0)+B+sd*(tight?hw+.4+r()*.7:hw+.8+r()*2.6),y:st.y-.05+(r()-.5)*.2,z};
  else o={x:(st.x||0)+B+sd*(tight?hw+.45+r()*.8:hw+1.1+r()*4),y:liq.surf?st.y-.03:(th==='pier'?liq.y:floorBelow(L,z)+liq.y),z};
  const[m,f]=LIFE[k](o,p,side?-PI/2:0);S.grp.add(m);f(0);objs.push([m,f,z])}
 S.life=objs;S.anim.push(t=>{const cz=-Gfx.cam.position.z;for(const[m,f,z]of objs){const v=abs(z-cz)<80;if(m.visible!==v)m.visible=v;if(v)f(t)}})}
{const B0=buildScenery;buildScenery=function(L){const S=B0(L);try{addLife(L,S)}catch(e){console.warn('life',e)}return S}}
