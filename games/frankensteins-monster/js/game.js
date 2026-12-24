/* Frankenstein's Monster. Produced by Jack Orville Rose Jr */
// The game: rules, foes, bosses, camera, menus and the loop. Positions are stage px, y down.
{
const T=THREE,U=G.U,$=id=>document.getElementById(id),clamp=G.clamp,lerp=G.lerp,A=G.audio,rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let save={open:0,best:{},set:{detail:'auto',ease:'classic',m:1,s:1}};try{const s=JSON.parse(localStorage.getItem('loose-stitches')||'null');if(s)save={...save,...s,set:{...save.set,...s.set}}}catch(e){}
const keep=()=>{try{localStorage.setItem('loose-stitches',JSON.stringify(save))}catch(e){}};
let mode='title',L,W,S,p,hero,limbs,fly,rib,shots,boss,t=0,si=0,cam={x:0,y:0,d:20},shake=0,hit=0,st,plats=[],foes=[],bolts=[],time=0,friend=null,extra={},safe,check,lowY=0,sayT=0,goalT=0,deadT=0;
const X=x=>x/U,Y=y=>-y/U,put=(o,x,y,z=0)=>o.position.set(x/U,-y/U,z);
const puff=(x,y,n,o)=>{for(let i=0;i<n;i++){const a=rnd(6.28),s=rnd(o.v||3);W.puffs.add(x,y,{...o,vx:Math.cos(a)*s+(o.vx||0),vy:Math.sin(a)*s+(o.vy||0),l:(o.l||26)*rnd(.6,1.2),s:(o.s||.2)*rnd(.6,1.4)})}};
const boom=(x,y,c)=>{puff(x,y,14,{c,b:2.2,add:1,v:7,s:.34,l:24});puff(x,y,8,{c:0xd8c8e0,v:3,s:.7,gs:.02,l:34,a:.35});puff(x,y,1,{c:0xffffff,b:2,add:1,v:0,s:2.6,l:8})};
// short-lived lightning
const zap=(x0,y0,x1,y1,l=10,w=.06,amp=.6)=>{let b=bolts.find(b=>b.l<=0);if(!b){b={r:new G.Ribbon(22,G.boltMat)};S.add(b.r.m);bolts.push(b)}Object.assign(b,{l,x0:X(x0),y0:Y(y0),x1:X(x1),y1:Y(y1),w,amp})};
const quake=(k)=>{if(!calm)shake=Math.max(shake,k)};

/* ---------- building a stage ---------- */
const metal=()=>G.mat('felt',{roughness:.35,metalness:.7}),{Bake,cyl,box,rbox,sph,tor,cone,tube,ico,grp,at,lathe}=G;
const platMesh=q=>{const B=new Bake(),w=q.w/U,k=L.w;let m;
 if(q.k==='y'){for(let i=0,n=Math.round(w/.36);i<n;i++)B.add(rbox(w/n-.04,.13,1.5,.03,2),i%2?0xd8b08a:0xb98a68,{p:[(i+.5)*w/n,-.07+(i%3-1)*.015,0],r:[0,(i%3-1)*.05,0]});B.add(cyl(.05,.05,w,8),0x6a4a3a,{p:[w/2,-.17,.5],r:[0,0,1.57]});B.add(cyl(.05,.05,w,8),0x6a4a3a,{p:[w/2,-.17,-.5],r:[0,0,1.57]});m=G.mat('wood')}
 else if(k===2){B.add(rbox(w,.42,1.7,.12,4),0xffffff,{p:[w/2,-.2,0]});for(let i=0;i<w*3;i++)B.add(cone(.09,.35+(i*7%5)*.09,6),0xffffff,{p:[(i+.5)/3,-.5,(i%3-1)*.5],r:[3.14,0,0]});m=G.mat('ice',{emissive:0x124c74,emissiveIntensity:.3})}
 else if(k===3){B.add(rbox(w,.26,1.7,.05,3),0xffffff,{p:[w/2,-.13,0],uv:1});for(const s of[.12,w-.12])B.add(tor(.13,.05),0xffb870,{p:[s,-.18,.86]});m=G.mat('iron',{metalness:.55})}
 else{B.add(rbox(w,.24,1.6,.06,3),0xffffff,{p:[w/2,-.12,0],uv:1});for(const s of[.18,w-.18])B.add(box(.12,.32,1.66),k?0x6a7a4a:0x8a93a8,{p:[s,-.14,0]});m=G.mat('wood')}
 const g=grp(B.mesh(m));
 if(k===2&&q.k==='p'||q.k==='p'){if(k!==2){const C=new Bake();for(const s of[.25,w-.25])C.add(tube([[s,-.2,-.6],[s,-.7,-1],[s,-1.1,-2.6]],.07,8),k===3?0x7a8492:0x5a3a34);const o=C.mesh();g.add(o)}}
 if(q.k==='w'){const l=q.len/U;const C=new Bake();for(const s of[.12,w-.12])for(const z of[-.6,.6])C.add(cyl(.035,.035,l,6),k===3?0x9aa4b0:0xc9a878,{p:[s,l/2,z],ao:0});const o=C.mesh();g.add(o);g.rope=o}
 if(q.k==='m'){const C=new Bake();C.add(sph(.16),0xd9a15e,{p:[w/2,-.36,0]});C.add(cone(.2,.3),0x5dd8ff,{p:[w/2,-.55,0],r:[3.14,0,0],ao:0});const o=C.mesh(metal());g.add(o);g.jet=at(G.halo(0x5fd8ff,1.3,.7),w/2,-.62,0);g.add(g.jet)}
 return g};
const coilMesh=()=>{const B=new Bake();B.add(cyl(.34,.42,.2,20),0x59606e,{p:[0,.1,0]});B.add(cyl(.09,.12,1.7),0x59606e,{p:[0,1,0]});for(let i=0;i<8;i++)B.add(tor(.13+i*.004,.03),0xd9803a,{p:[0,.5+i*.09,0],r:[1.57,0,0],ao:0});B.add(tor(.3,.05),0xd9a15e,{p:[0,1.95,0],r:[1.57,0,0]});const g=grp(B.mesh(metal()));g.ball=new T.Mesh(sph(.2),new T.MeshStandardMaterial({color:0xcfd6de,metalness:.7,roughness:.25}));g.ball.position.y=2.05;g.h=at(G.halo(0x5fe6ff,2.6,0),0,2.05,.1);g.add(g.ball,g.h);return g};
const goalMesh=()=>{const B=new Bake();B.add(cyl(.6,.75,.3,24),0x59606e,{p:[0,.15,0]});B.add(cyl(.07,.13,5.2),0xc98a4a,{p:[0,2.7,0]});for(let i=0;i<5;i++)B.add(tor(.5-i*.07,.055),i%2?0xdfe6ee:0xd9a15e,{p:[0,1.2+i*.75,0],r:[1.57,0,0]});B.add(cone(.09,.8),0xf2d08a,{p:[0,5.6,0]});for(let i=0;i<3;i++)B.add(tube([[Math.cos(i*2.1)*.6,.2,Math.sin(i*2.1)*.6],[Math.cos(i*2.1)*.3,1,Math.sin(i*2.1)*.3],[0,2,0]],.05,10),0x59606e);const g=grp(B.mesh(metal()));g.h=at(G.halo(0x7fd8ff,3,.35),0,5.8,0);g.add(g.h);return g};
const partIcon={wings(B){for(let i=0;i<4;i++)B.add(sph(.1,10,8),0x4b3f78,{p:[-.12+i*.1,.02+i*.05,0],s:[.6,1.9-i*.2,.6],r:[0,0,-.5]})},cannon(B){B.add(cyl(.09,.12,.4),0x5a6072,{r:[0,0,-1]});B.add(sph(.11),0xd9a15e,{p:[-.18,-.12,0]})},magnet(B){B.add(new T.TorusGeometry(.14,.05,8,16,3.14),0xd23b3b);for(const s of[-1,1])B.add(cyl(.05,.05,.1),0xffffff,{p:[s*.14,-.04,0]})}};
const load=i=>{
 if(S)G.dispose(S);bolts=[];st=typeof i==='number'?G.STAGES[i]:i;L=G.parse(st);W=G.buildWorld(L);S=G.scene;t=0;time=0;goalT=deadT=0;shots=[];boss=null;friend=null;extra={};G.fade=1;
 const y0=G.ground(L,120);p={x:120,y:y0,vx:0,vy:0,on:true,pl:-1,coy:0,buf:0,face:1,legs:2,hp:0,inv:0,charge:0,zapT:0,part:null,partT:0,anim:0,land:0,got:0,spools:0,falls:0,cool:0,ry:1.1,idle:0};p.max=save.set.ease==='gentle'?10:6;p.hp=p.max;safe={x:p.x,y:p.y};check={x:p.x,y:p.y};
 hero=G.makeHero();G.lift(hero.root);S.add(hero.root);hero.sh=G.blob(1.25,.85);S.add(hero.sh);limbs=hero.limbs.map(()=>({st:0,x:0,y:0,vx:0,vy:0,t:0,hits:new Set()}));fly=hero.limbs.map((m,i)=>{const q=hero.spare(i),c=grp(at(q,0,i===4?-.24:i<2?.36:.42,0));if(q.joint)q.joint.rotation.x=i<2?-.35:.3;G.lift(c);c.scale.setScalar(i===4?1.2:1.15);c.visible=false;S.add(c);return c});rib=limbs.map(()=>{const r=new G.Ribbon(18,G.threadMat);S.add(r.m);return r});
 plats=L.plats.map(q=>{const m=platMesh(q);S.add(m);return m});
 foes=L.foes.map(f=>{const m=G.lift(G.FOE[f.k]());m.scale.setScalar(1.12);put(m,f.x,f.y);f.sh=G.blob(1.3,.9);S.add(f.sh);if(m.inner)m.inner.visible=false;S.add(m);return Object.assign(f,{m,vx:0,vy:0,t:rnd(200)|0,hp:{pot:2,mole:2,wisp:2,urchin:2,jar:2,coil:3}[f.k]||1,d:-1,fl:0})});
 // sparks
 const B=new Bake();B.add(new T.OctahedronGeometry(.13),0xffffff,{s:[.8,1.35,.8],ao:0});extra.sp=new T.InstancedMesh(B.geo(),G.glow(0xffd34d,1.75),Math.max(1,L.sparks.length));extra.sp.frustumCulled=false;S.add(extra.sp);
 L.coils.forEach(c=>{c.m=coilMesh();put(c.m,c.x,c.y,-.7);S.add(c.m)});
 L.spikes.forEach(q=>{const B=new Bake(),n=Math.round(q.w/U/.26),k=L.w;for(let i=0;i<n;i++)for(const z of[-.45,.1,.6])B.add(cone(.1,.62+(i*5%3)*.12,k===1?5:8),k===2?0xdff6ff:k===1?0x7a4a5a:0xb9c2d0,{p:[(i+.5)*.26+(z>0?.08:0),.26,z],r:[0,0,(i%3-1)*.12],ao:.6});if(k===1)for(let i=0;i<n/2;i++)B.add(tor(.3,.05,4),0x5a3a44,{p:[i*.52+.2,.05,.2],r:[.3,i,0]});const m=B.mesh(k===1?undefined:metal());put(m,q.x,q.y,0);S.add(m)});
 L.springs.forEach(q=>{const g=new T.Group(),B=new Bake();for(let i=0;i<4;i++)B.add(tor(.42,.09),i%2?0xc2543f:0x7a2f3a,{p:[0,.12+i*.13,0],r:[1.57,0,0]});B.add(cyl(.5,.5,.1,22),0xd9a15e,{p:[0,.64,0]});B.add(cyl(.55,.6,.1,22),0x5a3a34,{p:[0,.03,0]});g.add(B.mesh());put(g,q.x,q.y,0);S.add(g);q.m=g});
 L.gates.forEach(q=>{const B=new Bake();for(let i=0;i<6;i++){B.add(cyl(.07,.07,8.4,8),0x6a7482,{p:[0,4.2,-1.25+i*.5]});B.add(cone(.1,.3,8),0xd9a15e,{p:[0,-.02,-1.25+i*.5],r:[3.14,0,0]})}for(let i=0;i<7;i++)B.add(rbox(.16,.14,2.8,.04,2),0x6a7482,{p:[0,.6+i*1.2,0]});q.m=B.mesh(metal());put(q.m,q.x,q.y,0);S.add(q.m);const C=new Bake();for(const z of[-1.7,1.42])C.add(rbox(.42,8.8,.36,.06,3),0x7d7484,{p:[0,4.4,z]});C.add(rbox(.6,.4,3.6,.08,3),0x7d7484,{p:[0,8.8,-.14]});const f=C.mesh();put(f,q.x,q.y,0);S.add(f);
  const D=new Bake();D.add(tor(.36,.1),0xd9803a,{});D.add(cyl(.3,.3,.14,22),0x2a2430,{p:[0,0,-.06],r:[1.57,0,0]});for(let i=0;i<3;i++)D.add(sph(.05),0xf2d08a,{p:[Math.cos(i*2.1)*.16,Math.sin(i*2.1)*.16,.04],ao:0});D.add(tube([[0,-.3,-.1],[0,-1.2,-.5],[0,-6,-.9]],.07,14),0x59606e);const s=grp(D.mesh(metal()));s.h=G.halo(0xffa24a,1.8,.5);s.add(s.h);put(s,q.tx,q.ty,0);S.add(s);q.s=s});
 L.crates.forEach(q=>{const B=new Bake();B.add(rbox(.86,.86,.86,.05,2),0xffffff,{uv:1});const g=grp(B.mesh(G.mat('wood')));const C=new Bake();for(const s of[-1,1]){C.add(box(.95,.12,.95),0x7a5a4a,{p:[0,s*.4,0]})}g.add(C.mesh());const D=new Bake();partIcon[q.part](D);const ic=D.mesh();ic.position.z=.52;ic.scale.setScalar(1.35);g.add(ic,at(G.halo(0xffe08a,2.2,.35),0,0,.3));put(g,q.x,q.y,0);S.add(g);q.m=g});
 L.spools.forEach(q=>{const B=new Bake();B.add(cyl(.17,.17,.42,20),0xe23c36,{});for(let i=0;i<7;i++)B.add(tor(.175,.022),0xff6a5a,{p:[0,-.18+i*.06,0],r:[1.57,0,0],ao:0});for(const s of[-1,1])B.add(cyl(.27,.27,.08,22),0xf0c878,{p:[0,s*.25,0]});const g=grp(B.mesh(),G.halo(0xff6a5a,1.9,.45));put(g,q.x,q.y,0);S.add(g);q.m=g});
 L.icicles.forEach(q=>{const m=G.mat('ice',{emissive:0x1c6f9f,emissiveIntensity:.35}),B=new Bake();B.add(cone(.24,1.5,9),0xf4fdff,{p:[0,-.55,0],r:[3.14,0,0],ao:0});q.m=grp(B.mesh(m));S.add(q.m);const C=new Bake();for(let i=0;i<5;i++)C.add(ico(.7,1),0xffffff,{p:[(i-2)*.55,.72+(i%2)*.14,-.4],r:[i,i*2,0],s:[1,.62,1.5]});const r=C.mesh(m);put(r,q.x,q.y0,0);S.add(r)});
 L.arcs.forEach(q=>{const h=q.h/U,B=new Bake();B.add(cyl(.3,.38,.24,18),0x59606e,{p:[0,.1,0]});B.add(sph(.16),0xd9a15e,{p:[0,.28,0]});B.add(tube([[0,.05,-1],[0,h*.8,-1],[0,h+.3,-.7],[0,h+.25,0]],.09,16),0x59606e);B.add(sph(.18),0xd9a15e,{p:[0,h+.05,0]});for(let i=0;i<4;i++)B.add(tor(.14,.04),0xd9803a,{p:[0,.8+i*.5,-1],r:[1.57,0,0]});q.m=grp(B.mesh(metal()));put(q.m,q.x,q.y,0);S.add(q.m);q.r=[0,1].map(()=>{const r=new G.Ribbon(18,G.boltMat);S.add(r.m);return r});q.hl=at(G.halo(0x7fd0ff,3,.4),0,h/2,.2);q.m.add(q.hl)});
 L.signs.forEach(q=>{const B=new Bake();B.add(cyl(.07,.08,1.2),0x8a5a44,{p:[0,.55,0]});B.add(rbox(1.15,.72,.12,.05,2),0xd8b08a,{p:[0,1.25,.06],r:[0,0,.05]});for(let i=0;i<3;i++)B.add(box(.75-i*.14,.06,.02),0x4a2a30,{p:[-.04-i*.07,1.42-i*.17,.14],r:[0,0,.05],ao:0});const m=B.mesh();put(m,q.x,q.y,-1);S.add(m)});
 if(L.goal){L.goal.m=goalMesh();put(L.goal.m,L.goal.x,L.goal.y,-.4);S.add(L.goal.m)}
 S.traverse(o=>{const m=o.material;if(o.isMesh&&m&&m.isMeshStandardMaterial&&!m._l&&!m._w&&!m.transparent&&!(m.alphaTest>0)&&m!==G._ice&&!o.isSkinnedMesh)G.weathered(m,.9)});
 if(st.boss)mkBoss(st.boss);
 lowY=y0;cam.x=p.x;cam.y=p.y;hud()};

/* ---------- input ---------- */
const K={},inp={l:0,r:0,u:0,j:0,jh:0,th:0,zp:0},edge={};const MAP={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',Space:'j',KeyZ:'j',KeyK:'j',KeyX:'t',KeyJ:'t',KeyC:'c',KeyL:'c',ShiftLeft:'c',KeyV:'h',KeyH:'h'};
addEventListener('keydown',e=>{if(mode==='play'){if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();if(!e.repeat)pause();return}const k=MAP[e.code];if(k){e.preventDefault();if(!e.repeat)edge[k]=1;K[k]=1}if(e.code==='KeyM'&&!e.repeat){save.set.m=save.set.m?0:1;A.on.m=save.set.m;A.vol();keep()}}else if(e.code==='Escape'&&mode==='pause'){resume()}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)K[k]=0});addEventListener('blur',()=>{for(const k in K)K[k]=0;if(mode==='play'&&!G.test)pause()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play'&&!G.test)pause()});
const TK={};document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;const dn=e=>{e.preventDefault();if(!TK[k])edge[k]=1;TK[k]=1;b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(_){}},up=()=>{TK[k]=0;b.classList.remove('on')};b.addEventListener('pointerdown',dn);['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,up));b.addEventListener('contextmenu',e=>e.preventDefault())});
let gpOld=[];const pads=()=>{let g=null;try{g=[...navigator.getGamepads()].find(Boolean)}catch(e){}const o={};if(g){const b=i=>g.buttons[i]&&g.buttons[i].pressed;o.l=g.axes[0]<-.35||b(14);o.r=g.axes[0]>.35||b(15);o.u=g.axes[1]<-.5||b(12);const n=[b(0),b(2)||b(1),b(3),b(4)||b(5),b(9)];['j','t','c','h'].forEach((k,i)=>{o[k]=n[i];if(n[i]&&!gpOld[i])edge[k]=1});if(n[4]&&!gpOld[4]){if(mode==='play')pause();else if(mode==='pause')resume()}gpOld=n}return o};
const read=()=>{const g=pads(),h=k=>K[k]||TK[k]||g[k]?1:0;inp.l=h('l');inp.r=h('r');inp.u=h('u');inp.jh=h('j');inp.j=edge.j||0;inp.th=edge.t||0;inp.zp=edge.c||0;inp.hd=edge.h||0;for(const k in edge)edge[k]=0;if(G.bot)G.bot(inp)};

/* ---------- the hero ---------- */
const hurt=(n,x)=>{if(p.inv>0||p.zapT>0||goalT||deadT||mode!=='play')return;p.hp-=n;p.inv=95;p.vx=x===undefined?0:Math.sign(p.x-x||1)*5.5;p.vy=-6.5;p.on=false;p.pl=-1;p.rise=0;p.stun=14;p.falls++;hit=5;quake(.25);A.fx('hurt');puff(p.x,p.y-40,14,{c:0xff5a4a,b:1.6,add:1,v:6,s:.25});hud();if(p.hp<=0)die()};
const die=()=>{deadT=1;A.fx('dead');for(let i=0;i<5;i++){const l=limbs[i];if(l.st===0){l.st=4;l.x=p.x;l.y=p.y-40;l.vx=rnd(-7,7);l.vy=rnd(-13,-7);l.t=0}}};
const revive=()=>{deadT=0;p.hp=p.max;limbs.forEach(l=>l.st=0);if(st.boss){load(si);return}p.x=check.x;p.y=G.ground(L,check.x);p.vx=p.vy=0;p.inv=120;p.on=true;p.pl=-1;safe={x:p.x,y:p.y};lowY=p.y;cam.x=p.x;cam.y=p.y;G.fade=1;hud()};
const sock=i=>i<2?46:i<4?16:62;
const doThrow=hd=>{if(p.cool>0||p.stun>0)return;let dx=inp.u?((inp.r?1:0)-(inp.l?1:0)):p.face,dy=inp.u?-1:0;if(!dx&&!dy)dx=p.face;const q=Math.hypot(dx,dy);dx/=q;dy/=q;
 if(p.part==='cannon'&&!hd){shots.push(mkShot(p.x+dx*34,p.y-44+dy*30,dx*14,dy*14,'ball',1));p.cool=12;p.vx-=dx*1.4;A.fx('shoot');puff(p.x+dx*44,p.y-44+dy*40,7,{c:0xffb060,b:2,add:1,v:3,s:.4,vx:dx*4,vy:dy*4});return}
 const i=hd?(limbs[4].st===0?4:-1):limbs.findIndex(l=>l.st===0);if(i<0)return;const l=limbs[i];Object.assign(l,{st:1,x:p.x+dx*20,y:p.y-sock(i)-3,vx:dx*16+p.vx*.35,vy:dy*16,t:0});l.hits.clear();p.cool=8;p.toss=10;A.fx('throw')};
// lays a contact shadow on the ground or platform below a point, fainter the higher it is
const shade=(m,x,y,on)=>{let g=G.ground(L,x);for(const q of L.plats){if(q.gone)continue;const a=G.platPos(q,t);if(x>a[0]-6&&x<a[0]+q.w+6&&a[1]>=y-6&&a[1]<g)g=a[1]}const h=(g-y)/50,k=clamp(1-h/4.2,0,1);m.visible=on&&isFinite(g)&&h>-.4&&k>0;if(!m.visible)return;const a=G.ground(L,x-14),b=G.ground(L,x+14),[w,d]=m.userData.s;m.position.set(X(x),Y(g)+.02,.03);m.rotation.z=isFinite(a)&&isFinite(b)&&Math.abs(b-a)<40&&g===G.ground(L,x)?-Math.atan2(b-a,28):0;m.scale.set(w*(1+h*.18),1,d*(1+h*.18));m.material.opacity=.62*k};
const mkShot=(x,y,vx,vy,k,mine)=>{let m;if(k==='ball'){const B=new Bake();B.add(sph(.18),0x3a3f4c,{});m=B.mesh(metal())}else if(k==='soot'){const B=new Bake();for(let i=0;i<5;i++)B.add(ico(.15,1),0x2a2030,{p:[rnd(-.12,.12),rnd(-.12,.12),rnd(-.12,.12)]});m=grp(B.mesh(),G.halo(0xff8a3a,1,.6))}else if(k==='spark'){m=grp(new T.Mesh(sph(.13),G.glow(0xc79bff,2.6)),G.halo(0xa06bff,1.5,.7))}else if(k==='feather'){const B=new Bake();B.add(sph(.2),0x9fe3c8,{s:[.5,2.4,.2]});B.add(cone(.07,.4,8),0xffc97a,{p:[0,-.6,0],r:[3.14,0,0]});m=B.mesh(metal())}else if(k==='acorn'){const B=new Bake();B.add(sph(.26),0xc98a4a,{s:[1,1.2,1]});B.add(sph(.29,16,10),0x6a4436,{p:[0,.13,0],s:[1,.6,1]});m=B.mesh()}else if(k==='snowball'){const B=new Bake();B.add(ico(.62,2),0xffffff,{ao:.2});m=B.mesh(G.mat('snow'))}else if(k==='wave'){const B=new Bake();for(let i=0;i<5;i++)B.add(cone(.2,1+(i%2)*.5,6),0xdff6ff,{p:[(i-2)*.24,.4,(i%3-1)*.3],r:[0,0,(i-2)*-.12]});m=B.mesh(G.mat('ice',{emissive:0x2a8fc0,emissiveIntensity:.5}))}
 S.add(m);return{x,y,vx,vy,k,mine,m,t:0,r:{ball:12,soot:13,spark:12,feather:13,acorn:15,snowball:30,wave:20}[k],g:{acorn:.32,soot:.16,snowball:.5}[k]||0,l:k==='feather'?200:k==='wave'?95:260}};
const collect=(x,y,r)=>{for(const s of L.sparks)if(!s.got&&Math.abs(s.x-x)<r&&Math.abs(s.y-y)<r+10){s.got=1;p.got++;p.charge=Math.min(30,p.charge+1);A.fx('spark',p.charge===30?1.2:1);puff(s.x,s.y,4,{c:0xffd34d,b:2.4,add:1,v:3,s:.2,l:16});if(p.charge===30&&!p.told){p.told=1;say(touch?'The heart is full. Press the bolt.':'The heart is full. Press C.')}hud()}
 for(const q of L.spools)if(!q.got&&Math.abs(q.x-x)<r+8&&Math.abs(q.y-y)<r+14){q.got=1;p.spools++;q.m.visible=false;A.fx('spool');boom(q.x,q.y,0xff6a5a);p.hp=Math.min(p.max,p.hp+2);say('A spool of thread. Two stitches mended.');hud()}
 for(const q of L.crates)if(!q.got&&Math.abs(q.x-x)<r+22&&Math.abs(q.y-y)<r+26){q.got=1;q.m.visible=false;p.part=q.part;p.partT=780;A.fx('break');A.fx('part');boom(q.x,q.y,0xffc070);say({wings:'Raven wings! Keep pressing jump to fly.',cannon:'Cannon arm! Throw to fire.',magnet:'Magnet! Sparks come to you.'}[q.part]);hud()}};
const strike=(f,d,x)=>{f.hp-=d;f.fl=8;A.fx(f.hp>0?'hit':'pop');hit=Math.max(hit,f.hp>0?2:3);if(f.hp<=0){f.dead=1;f.m.visible=false;boom(f.x,f.y-(f.air?0:24),0xffd08a);for(let i=0;i<2;i++)p.charge=Math.min(30,p.charge+1);hud()}else puff(f.x,f.y-25,6,{c:0xffffff,b:2,add:1,v:5,s:.2,l:12})};

/* ---------- foes ---------- */
const edgeAt=(f,d)=>{const g=G.ground(L,f.x+d*24);return !isFinite(g)||Math.abs(g-f.y)>26||L.spikes.some(q=>f.x+d*24>q.x&&f.x+d*24<q.x+q.w)};
const foeStep=f=>{f.t++;if(f.fl>0)f.fl--;const dx=p.x-f.x,m=f.m;let air=0,ry=clamp(dx/200,-1,1)*.9;
 switch(f.k){
 case'candle':case'jar':{const sp=f.k==='jar'?1.3:1.1;if(edgeAt(f,f.d))f.d*=-1;f.x+=f.d*sp;f.y=G.ground(L,f.x);ry=f.d*.9;const a=Math.sin(f.t*.25);m.feet[0].position.z=.05+a*.12;m.feet[1].position.z=.05-a*.12;m.feet[0].position.y=.08+Math.max(0,a)*.1;m.feet[1].position.y=.08+Math.max(0,-a)*.1;m.rotation.z=a*.07;if(m.flame){m.flame.scale.set(1+Math.sin(f.t*.7)*.12,1+Math.sin(f.t*.9+1)*.2,1)}if(m.brain)m.brain.position.y=Math.sin(f.t*.1)*.04;break}
 case'bat':case'wisp':{air=1;f.x=f.x0+Math.sin(f.t*.02)*90;f.y=f.y0+Math.sin(f.t*.045)*34;if(f.k==='wisp'){f.ox=(f.ox||0)+clamp(dx*.004,-.6,.6)*(Math.abs(dx)<360?1:-.2*Math.sign(f.ox||1));f.ox=clamp(f.ox,-150,150);f.x+=f.ox;m.tail.forEach((q,i)=>q.position.set(-Math.cos(f.t*.02-i*.2)*(.24+i*.16),Math.sin(f.t*.12-i*.7)*.1,-.05))}else{m.wings[0].rotation.z=Math.sin(f.t*.4)*.75;m.wings[1].rotation.z=-Math.sin(f.t*.4)*.75}break}
 case'pot':{m.rotation.z=Math.sin(f.t*.08)*.03;const c=f.t%130;m.scale.y=1.12*(c>100?1-.012*(c-100)*(c<118?1:0):1);if(c===118&&Math.abs(dx)<560){const v=clamp(dx/52,-6,6);shots.push(mkShot(f.x,f.y-58,v,-7.2,'soot'));A.fx('shoot',.6);puff(f.x,f.y-60,6,{c:0x6a5a78,v:2,s:.5,gs:.02,a:.5})}break}
 case'mush':case'puff':{const g=G.ground(L,f.x);if(f.vy===0&&f.y>=g){f.w=(f.w||0)+1;m.scale.set(1.12+.05*Math.sin(f.t*.2),1.12-.05*Math.sin(f.t*.2),1.12);if(f.w>44){f.w=0;f.vy=-9.5;f.d=Math.sign(dx)||1;if(edgeAt({x:f.x+f.d*50,y:f.y},f.d))f.d*=-1}}else{f.vy+=.5;f.y+=f.vy;const nx=f.x+f.d*2.4,gn=G.ground(L,nx);if(isFinite(gn)&&gn>f.y-30)f.x=nx;m.scale.set(1.05,1.22,1.05);const g2=G.ground(L,f.x);if(f.vy>0&&f.y>=g2){f.y=g2;f.vy=0;puff(f.x,f.y,4,{c:0xd8c8b8,v:2,s:.35,a:.4})}}break}
 case'mole':{const c=f.t%210,u=c<110?0:c<122?(c-110)/12:c<190?1:Math.max(0,1-(c-190)/14);f.up=u;m.inner.position.y=-1.15+u*1.15;m.inner.visible=u>.02;m.rotation.z=c>92&&c<110?Math.sin(c)*.05:0;if(c===112&&Math.abs(dx)<500){puff(f.x,f.y-8,10,{c:0x8a5a44,v:4,vy:-3,g:.3,s:.35,a:.9});A.fx('hit',.4)}break}
 case'raven':{air=1;if(!f.dive){f.x=f.x0+Math.sin(f.t*.016)*120;f.y=f.y0+Math.sin(f.t*.05)*12;ry=Math.cos(f.t*.016)*1.4;if(Math.abs(dx)<230&&f.t>f.rest&&p.y>f.y){f.dive=1;f.tx=p.x+p.vx*20;f.ty=p.y-30;f.sx=f.x;f.sy=f.y;A.fx('warn',.5)}if(!f.rest)f.rest=60}else{f.dive++;const k=(f.dive-22)/64;if(k>0){f.x=f.sx+(f.tx-f.sx)*2*k;f.y=f.sy+(f.ty-f.sy)*4*k*(1-k);if(k>=1){f.dive=0;f.rest=f.t+110;f.x0=f.x;f.t=f.t;f.y0=f.sy}}else f.y-=.5;ry=Math.sign(f.tx-f.sx)*1.4}const q=f.dive>22?.25:Math.sin(f.t*.3)*.7;m.wings[0].rotation.z=q;m.wings[1].rotation.z=-q;break}
 case'urchin':{if(edgeAt(f,f.d))f.d*=-1;f.x+=f.d*2.1;f.y=G.ground(L,f.x);m.ball.rotation.z-=f.d*.09;ry=0;break}
 case'coil':{if(edgeAt(f,f.d)||Math.abs(f.x-f.x0)>90&&Math.sign(f.x-f.x0)===f.d)f.d*=-1;const c=f.t%150;if(c<90){f.x+=f.d*.8;f.y=G.ground(L,f.x)}m.spark.material.opacity=c>90?.4+.6*Math.random():.3;if(c===120&&Math.abs(dx)<560){for(const a of[-.45,0,.45]){const s=Math.sign(dx)||1;shots.push(mkShot(f.x,f.y-62,Math.cos(a)*5*s,Math.sin(a)*5,'spark'))}A.fx('arc',2)}break}}
 f.air=air;put(m,f.x,f.y,air?0:0);m.rotation.y=lerp(m.rotation.y,ry,.15);if(f.fl)m.position.x+=(f.fl%2?.07:-.07)};
const foeHit=f=>f.k==='mole'?(f.up>.6?[f.x,f.y-28,26]:null):f.air?[f.x,f.y,24]:[f.x,f.y-28,f.k==='coil'?28:25];

/* ---------- bosses ---------- */
const mkBoss=k=>{const m=G.lift(G.BOSS[k]());S.add(m);const bsh=G.blob(k==='oak'?6:4.2,k==='oak'?4:2.6);S.add(bsh);boss={k,m,sh:bsh,x:930,y:420,t:0,s:'in',c:0,inv:0,fl:0,d:-1,vx:0,vy:0,h:{cock:28,oak:32,snow:34,draft:40}[k],ph:0,roots:[],arcs:[]};boss.max=boss.h;if(k==='cock'){boss.y=120;m.scale.setScalar(.95)}if(k==='snow')m.scale.setScalar(.95);if(k==='draft'){boss.y=130;boss.x=640;boss.hd=[{x:420,y:200,s:0},{x:860,y:200,s:0}]}$('bname').textContent=st.name};
const go=(b,s)=>{b.s=s;b.c=0};
const bossHits=b=>b.k==='cock'?[[b.x,b.y-20,50],[b.x+b.d*52,b.y-92,30]]:b.k==='oak'?(b.up<.6?[]:[[b.x,b.y-70,52],[b.x,b.y-140,48]]):b.k==='snow'?[[b.x,b.y-75*b.sc,72*b.sc],[b.x,b.y-150*b.sc,46*b.sc]]:[[b.x,b.y,62]];
const bossStep=b=>{b.t++;b.c++;if(b.fl>0)b.fl--;if(b.inv>0)b.inv--;const m=b.m,rage=b.h/b.max<.5,dx=p.x-b.x;
 if(b.s==='dead'){m.position.y-=b.k==='oak'?.03:.0;m.rotation.z+=b.k==='cock'?.03:.004;if(b.k!=='oak'&&b.k!=='snow')m.position.y-=.03;if(b.k==='snow')m.scale.multiplyScalar(.985);if(b.c%7===0){boom(b.x+rnd(-70,70),b.y-rnd(150),0xffd08a);A.fx('pop',.7);quake(.2)}if(b.c>130&&!goalT){m.visible=false;win()}return}
 if(b.k==='cock'){
  if(b.s==='in'){b.y=lerp(-200,110,Math.min(1,b.c/90));if(b.c>110)go(b,'hover')}
  else if(b.s==='hover'){b.x=lerp(b.x,620+Math.sin(b.t*.018)*400,.05);b.y=lerp(b.y,110+Math.sin(b.t*.05)*26,.08);b.d=Math.sign(dx)||1;if(rage&&b.c%34===20)shots.push(mkShot(b.x,b.y+20,0,5.4,'feather'));if(b.c>(rage?130:170)){b.n=(b.n||0)+1;go(b,b.n%3===0?'land':'aim')}}
  else if(b.s==='aim'){if(b.c===1){A.fx('warn');b.d=Math.sign(dx)||1}b.x-=b.d*1.6;b.y-=.5;if(b.c>38){b.sx=b.x;b.sy=b.y;b.tx=clamp(p.x,180,1060);go(b,'swoop')}}
  else if(b.s==='swoop'){const k=b.c/(rage?62:76);b.x=b.sx+(b.tx-b.sx)*2*k;b.x=clamp(b.x,60,1180);b.y=b.sy+(368-b.sy)*4*k*(1-k);if(k>=1)go(b,'hover')}
  else if(b.s==='land'){if(b.y<336){b.y=Math.min(336,b.y+7);if(b.y===336){quake(.3);A.fx('slam');puff(b.x,415,16,{c:0xc8b8d8,v:6,s:.6,a:.5})}b.c=0}else{b.d=Math.sign(dx)||1;b.x+=b.d*(rage?2.3:1.7);if(b.c%50===25)for(const q of[-1,0,1])shots.push(mkShot(b.x+b.d*60,b.y-90,b.d*(5+Math.abs(q)),-2-q*2.2,'feather'));if(b.c>200)go(b,'hover')}}
  const w=b.s==='land'&&b.y===336?-.5+Math.sin(b.t*.3)*.08:b.s==='swoop'?.5:Math.sin(b.t*.22)*.6;m.wings[0].rotation.z=w;m.wings[1].rotation.z=-w;m.legs.forEach((l,i)=>l.rotation.x=b.s==='land'?Math.sin(b.t*.25+i*3.14)*.5:.7);m.rotation.x=b.s==='swoop'?.35:0;m.head.rotation.y=Math.sin(b.t*.07)*.2;m.rotation.y=lerp(m.rotation.y,b.d*1.15,.12);put(m,b.x,b.y,0)}
 else if(b.k==='oak'){b.up=b.up??0;
  if(b.s==='in'||b.s==='rise'){b.up=Math.min(1,b.c/46);if(b.c===2){A.fx('slam');quake(.35)}if(b.c<44&&b.c%4===0)puff(b.x+rnd(-70,70),418,5,{c:0x8a5a44,v:4,vy:-4,g:.3,s:.4,a:.9});if(b.c>70)go(b,(b.n=(b.n||0)+1)%2?'roots':'acorn')}
  else if(b.s==='roots'){const gap=rage?40:56;if(b.c%gap===10&&b.c<gap*(rage?5:4))b.roots.push({x:clamp(p.x+(rage?p.vx*14:0),60,1180),t:0});if(b.c>gap*(rage?5:4)+60)go(b,'acorn')}
  else if(b.s==='acorn'){if(b.c%(rage?13:19)===5&&b.c<130){const v=clamp((p.x-b.x)/70+rnd(-1.6,1.6),-8,8);shots.push(mkShot(b.x+rnd(-60,60),b.y-210,v,-6.5-rnd(3),'acorn'));A.fx('throw',.7)}if(b.c>175)go(b,'sink')}
  else if(b.s==='sink'){b.up=Math.max(0,1-b.c/40);if(b.c>75){b.x=clamp(p.x+(Math.random()<.5?-1:1)*rnd(260,420),160,1080);if(Math.abs(b.x-p.x)<200)b.x=p.x>620?p.x-320:p.x+320;go(b,'rise')}}
  put(m,b.x,420+(1-b.up)*300,-.35);m.rotation.y=lerp(m.rotation.y,clamp(dx/300,-1,1)*.7,.06);m.rotation.z=Math.sin(b.t*.05)*.025;m.eyes.forEach(e=>e.scale.setScalar(b.t%170<6?.15:1))
  for(const r of b.roots){r.t++;if(!r.m){const B=new Bake();for(let i=0;i<3;i++)B.add(tube([[(i-1)*.22,-.4,0],[(i-1)*.3,.9,.1],[(i-1)*.12+.1,1.9,0],[(i-1)*-.1,2.7-i*.3,.05]],.2,14,t=>1-.88*t),0xe8d2c0,{uv:2});r.m=B.mesh(G.mat('wood'));S.add(r.m)}const u=r.t<36?0:r.t<42?(r.t-36)/6:r.t<72?1:Math.max(0,1-(r.t-72)/14);r.u=u;put(r.m,r.x,420+(1-u)*150,.1);if(r.t<36&&r.t%4===0)puff(r.x+rnd(-20,20),418,3,{c:0xc98a5a,v:2,vy:-3,g:.25,s:.3,a:.9});if(r.t===37){A.fx('hit');quake(.12)}if(u>.7&&Math.abs(p.x-r.x)<26&&p.y>300)hurt(1,r.x);if(r.t>88){S.remove(r.m);r.dead=1}}b.roots=b.roots.filter(r=>!r.dead)}
 else if(b.k==='snow'){b.sc=.7+.3*b.h/b.max;
  if(b.s==='in'){b.y=Math.min(420,-200+b.c*b.c*.16);if(b.c>1&&b.y===420){quake(.5);A.fx('slam');go(b,'wait')}}
  else if(b.s==='wait'){b.d=Math.sign(dx)||1;if(b.c>(rage?34:56)){b.n=(b.n||0)+1;go(b,b.n%3===0?'roll':'crouch')}}
  else if(b.s==='crouch'){if(b.c>22){b.tx=clamp(p.x,140,1100);b.sx=b.x;go(b,'leap');A.fx('spring',.7)}}
  else if(b.s==='leap'){const k=b.c/(rage?46:56);b.x=lerp(b.sx,b.tx,k);b.y=420-4*k*(1-k)*250;if(k>=1){b.y=420;go(b,'wait');quake(.45);A.fx('slam');puff(b.x,416,22,{c:0xffffff,v:8,s:.7,a:.7});for(const s of[-1,1])shots.push(mkShot(b.x+s*50,420,s*(rage?6.4:5.4),0,'wave'));if(rage)for(let i=0;i<3;i++)shots.push(Object.assign(mkShot(clamp(p.x+(i-1)*150,60,1180),-40-i*50,0,4,'feather'),{ice:1}))}}
  else if(b.s==='roll'){if(b.c===12||b.c===46||(rage&&b.c===80)){shots.push(mkShot(b.x+b.d*80,330,b.d*(rage?6.6:5.4),-3,'snowball'));A.fx('throw')}if(b.c>100)go(b,'wait')}
  const sq=b.s==='crouch'?1-.15*Math.sin(b.c/22*1.57):b.s==='leap'?1.08:1+Math.sin(b.t*.08)*.02;m.scale.set(.95*b.sc*(2-sq),.95*b.sc*sq,.95*b.sc);const a=b.s==='leap'?-2.2:b.s==='roll'?-1.2+Math.sin(b.c*.2)*.9:Math.sin(b.t*.08)*.15;m.arms[0].rotation.x=a;m.arms[1].rotation.x=a;put(m,b.x,b.y,-.3);m.rotation.y=lerp(m.rotation.y,clamp(dx/200,-1,1)*.85,.1)}
 else{// draft: a head and two hands
  if(b.s==='in'){b.y=lerp(-260,150,Math.min(1,b.c/100));if(b.c>120)go(b,'float')}
  else if(b.s==='float'){if(b.c>(rage?46:76)){b.n=(b.n||0)+1;go(b,['slam','sweep','slam','volts'][b.n%4])}}
  else if(b.s==='slam'){const n=rage?4:3,sp=rage?46:60,i=Math.floor(b.c/sp);if(i>=n+1)go(b,'float');else{const h=b.hd[i%2],k=b.c%sp;if(i<n){if(k<sp*.55){h.x=lerp(h.x,clamp(p.x,90,1150),.13);h.y=lerp(h.y,140,.18);h.s=0;if(k===2)A.fx('warn',.5)}else if(h.y<352){h.y=Math.min(352,h.y+27);h.s=1;if(h.y===352){quake(.4);A.fx('slam');puff(h.x,415,16,{c:0xc8d8e8,v:7,s:.6,a:.6});if(rage)for(const s of[-1,1])shots.push(mkShot(h.x+s*40,420,s*5.2,0,'wave'))}}}}}
  else if(b.s==='sweep'){const h=b.hd[b.n%2],d=b.n%4<2?1:-1;if(b.c<44){h.x=lerp(h.x,d>0?70:1170,.12);h.y=lerp(h.y,362,.12);h.s=0;if(b.c===4)A.fx('warn')}else{h.s=1;h.x+=d*(rage?12:9.4);if(b.c%3===0)puff(h.x,415,2,{c:0xc8d8e8,v:3,s:.4,a:.5});if(h.x<40||h.x>1200)go(b,'float')}}
  else if(b.s==='volts'){if(b.c===1){b.arcs=[];const o=rnd(150);for(let x=60+o;x<1200;x+=(rage?165:210))b.arcs.push(x);A.fx('warn')}if(b.c>=52&&b.c<92){if(b.c===52){A.fx('zap');G.flash=.5}for(const x of b.arcs){if(b.c%4===0)zap(x,-120,x+rnd(-8,8),420,5,.07,.7);if(Math.abs(p.x-x)<26)hurt(1,x)}}else if(b.c<52&&b.c%3===0)for(const x of b.arcs)puff(x,416,1,{c:0x8fd4ff,b:2.5,add:1,v:1.5,vy:-3,s:.3,l:20});if(b.c>120)go(b,'float')}
  if(b.s!=='in'){b.x=lerp(b.x,620+Math.sin(b.t*.013)*330,.03);b.y=150+Math.sin(b.t*.04)*24+(b.s==='slam'||b.s==='sweep'?22:0)}
  b.hd.forEach((h,i)=>{const busy=(b.s==='slam'&&b.hd[Math.floor(b.c/(rage?46:60))%2]===h)||(b.s==='sweep'&&b.n%2===i);if(!busy&&!(b.s==='slam'&&h.y===352&&h.s&&b.c%(rage?46:60)<26)){h.s=0;h.x=lerp(h.x,b.x+(i?190:-190),.05);h.y=lerp(h.y,b.y+70+Math.sin(b.t*.05+i*2)*20,.06)}const q=m.hands[1-i];q.position.set(X(h.x),Y(h.y),.2);q.rotation.z=b.s==='sweep'&&busy?(b.n%4<2?1.2:-1.2):Math.sin(b.t*.05+i)*.12;if(h.s&&Math.abs(p.x-h.x)<46&&Math.abs(p.y-34-h.y)<62)hurt(1,h.x)});
  m.head.position.set(X(b.x),Y(b.y),-.4);m.head.rotation.y=clamp(dx/400,-1,1)*.6;m.head.rotation.x=.22;m.head.rotation.z=Math.sin(b.t*.03)*.06;m.lh.material.opacity=.4+.2*Math.sin(b.t*.2)}
 if(b.fl&&b.k!=='draft')m.position.x+=(b.fl%2?.06:-.06);
 for(const h of bossHits(b))if(Math.hypot(p.x-h[0],p.y-34-h[1])<h[2]*.86+16){if(p.zapT>0)bossHurt(b,2);else hurt(1,h[0])}};
const bossHurt=(b,d)=>{if(b.inv>0||b.s==='dead'||b.s==='in')return;b.h-=d;b.fl=10;b.inv=p.zapT>0?22:11;hit=3;A.fx('hit');puff(b.x,b.y-60,8,{c:0xffffff,b:2,add:1,v:6,s:.25,l:14});if(b.h<=0){b.h=0;go(b,'dead');shots.forEach(s=>S.remove(s.m));shots=[];b.roots.forEach(r=>r.m&&S.remove(r.m));b.roots=[];hit=16;A.fx('slam');G.flash=.7}hud()};

/* ---------- one step of play ---------- */
const step=()=>{t++;if(!goalT&&!deadT)time++;read();if(hit>0){hit--;return}
 const none={l:0,r:0,u:0,j:0,jh:0};p.legs=(limbs[2].st===0)+(limbs[3].st===0);p.zap=p.zapT>0;p.wings=p.part==='wings';
 if(deadT){deadT++;p.vx*=.9;p.vy+=.5;if(!st.boss||p.y<420)p.y=Math.min(p.y+p.vy*.3,isFinite(G.ground(L,p.x))?G.ground(L,p.x):p.y+4);if(deadT>70)G.fade=Math.min(1,(deadT-70)/25);if(deadT>98){revive();return}}
 else{const was=p.on,vy=p.vy;p.jumped=p.sprung=p.flap=0;G.move(p,goalT?none:inp,L,t);if(p.jumped)A.fx('jump');if(p.flap){A.fx('flap');puff(p.x,p.y-20,4,{c:0x6a5a98,v:3,vy:2,s:.4,a:.5})}if(p.sprung){A.fx('spring');puff(p.x,p.y,10,{c:0xffe0b0,v:4,s:.4,a:.6})}
  if(p.on&&!was){p.land=8;if(vy>6)puff(p.x,p.y,6,{c:L.w===2?0xffffff:0xc8b0b8,v:2.6,s:.4,gs:.01,a:.45,vy:-1})}
  if(p.on&&Math.abs(p.vx)>4.5&&t%9===0)puff(p.x-p.face*10,p.y-2,1,{c:L.w===2?0xffffff:0xb8a0a8,v:1,s:.4,gs:.015,a:.35});
  if(p.on&&p.pl<0&&isFinite(G.ground(L,p.x-40))&&isFinite(G.ground(L,p.x+40))&&!L.spikes.some(q=>p.x>q.x-60&&p.x<q.x+q.w+60))safe={x:p.x,y:p.y};
  const under=G.ground(L,p.x);if(isFinite(under))lowY=under;if(p.y>Math.max(lowY,safe.y)+620){p.inv=0;p.zapT=0;hurt(1);if(p.hp>0){p.x=safe.x;p.y=safe.y;p.vx=p.vy=0;p.on=true;p.stun=0;G.fade=1;cam.x=p.x;cam.y=p.y}return}
  if(p.pl>=0){const q=L.plats[p.pl];if(q.k==='y'&&!q.fall){q.t++;if(q.t===1)A.fx('hit',.3);if(q.t>38){q.fall=1;q.gone=1;q.vy=0;q.dy=0;A.fx('break',.6);p.on=false;p.pl=-1}}}
  if(p.cool>0)p.cool--;if(p.toss>0)p.toss--;if(p.inv>0)p.inv--;if(p.land>0)p.land--;if(inp.th&&!goalT)doThrow();if(inp.hd&&!goalT)doThrow(1);
  if(inp.zp&&p.charge>=30&&!p.zapT){p.charge=0;p.zapT=480;A.fx('zap');G.flash=.6;quake(.3);say('Galvanised!');hud()}
  if(p.zapT>0){p.zapT--;if(t%5===0)zap(p.x+rnd(-26,26),p.y-rnd(80),p.x+rnd(-40,40),p.y-rnd(90),4,.035,.35);if(p.zapT===0)A.fx('catch')}
  if(p.partT>0){p.partT--;if(!p.partT){p.part=null;A.fx('break',.5);puff(p.x,p.y-40,8,{c:0xd8b08a,v:4,s:.3,g:.2});hud()}}
  if(p.part==='magnet')for(const s of L.sparks)if(!s.got){const d=Math.hypot(p.x-s.x,p.y-34-s.y);if(d<330){s.x+=(p.x-s.x)/d*8;s.y+=(p.y-34-s.y)/d*8}}
  collect(p.x,p.y-34,30)}
 // limbs
 limbs.forEach((l,i)=>{if(!l.st)return;l.t++;const sx=p.x,sy=p.y-sock(i);
  if(l.st===4){l.vy+=.5;l.x+=l.vx;l.y+=l.vy;const g=G.ground(L,l.x);if(l.y>g-6&&l.vy>0){l.y=g-6;l.vy*=-.45;l.vx*=.8}return}
  if(l.st===3){const q=l.gate;l.x=q.tx;l.y=q.ty;if(l.t>400){l.st=2;q.open=0;A.fx('gate',.6)}else if(l.t%6===0)zap(q.tx+rnd(-16,16),q.ty+rnd(-16,16),q.tx+rnd(-30,30),q.ty+rnd(-30,30),4,.03,.3);return}
  if(l.st===1){l.x+=l.vx;l.y+=l.vy;l.vx*=.955;l.vy*=.955;if(l.t>19){l.st=2;l.hits.clear()}}
  else{const dx=sx-l.x,dy=sy-l.y,d=Math.hypot(dx,dy)||1,v=Math.min(19,5+(l.t-18)*.8);l.vx=lerp(l.vx,dx/d*v,.4);l.vy=lerp(l.vy,dy/d*v,.4);l.x+=l.vx;l.y+=l.vy;if(d<24+v*.5){l.st=0;A.fx('catch',.5);return}}
  collect(l.x,l.y,22);
  for(const q of L.gates)if(!q.open&&l.st===1&&Math.hypot(l.x-q.tx,l.y-q.ty)<38){l.st=3;l.t=0;l.gate=q;q.open=1;A.fx('coil');A.fx('gate');zap(q.tx,q.ty,q.x,q.y-200,16,.07,.9)}
  const d=(p.zapT>0?3:1)+(i===4?1:0),hr=i===4?10:0;for(const f of foes)if(!f.dead&&!l.hits.has(f)){const h=foeHit(f);if(h&&Math.hypot(l.x-h[0],l.y-h[1])<h[2]+18+hr){l.hits.add(f);strike(f,d,l.x);if(p.zapT<=0&&l.st===1){l.st=2;l.t=Math.max(l.t,20)}}}
  if(boss&&!l.hits.has(boss))for(const h of bossHits(boss))if(Math.hypot(l.x-h[0],l.y-h[1])<h[2]+16+hr){l.hits.add(boss);bossHurt(boss,d);break}
  if(boss&&boss.k==='draft'&&!l.hits.has(1))for(const h of boss.hd)if(h.s&&h.y===352&&Math.hypot(l.x-h.x,l.y-h.y)<48){l.hits.add(1);bossHurt(boss,1)}
 });
 for(const f of foes){if(f.dead||Math.abs(f.x-p.x)>1000)continue;foeStep(f);const h=foeHit(f);if(h&&Math.abs(p.x-h[0])<h[2]+9&&Math.abs(p.y-34-h[1])<h[2]+24){if(p.zapT>0)strike(f,3);else hurt(1,f.x)}}
 for(const s of shots){s.t++;s.vy+=s.g;s.x+=s.vx;s.y+=s.vy;const g=G.ground(L,s.x);if(s.k==='wave'){s.y=isFinite(g)?g:9e3}else if(s.y>g-s.r){if(s.k==='snowball'&&s.t<150){s.y=g-s.r;s.vy=0;s.g=.5}else{s.l=0;puff(s.x,s.y,6,{c:s.k==='snowball'?0xffffff:s.k==='spark'?0xc79bff:0x9a8a98,v:3,s:.35,a:.7})}}
  put(s.m,s.x,s.y,0);if(s.k!=='wave'&&s.k!=='feather')s.m.rotation.z-=s.vx*.05;else if(s.k==='feather')s.m.rotation.z=Math.atan2(-s.vy,s.vx)+1.57;else s.m.scale.y=Math.min(1,s.t/8);
  if(s.mine){for(const f of foes)if(!f.dead){const h=foeHit(f);if(h&&Math.hypot(s.x-h[0],s.y-h[1])<h[2]+14){strike(f,2);s.l=0;break}}if(boss)for(const h of bossHits(boss))if(Math.hypot(s.x-h[0],s.y-h[1])<h[2]+12){bossHurt(boss,2);s.l=0;break}}
  else if(s.k==='wave'?Math.abs(p.x-s.x)<28&&p.y>s.y-40:Math.abs(p.x-s.x)<s.r+11&&Math.abs(p.y-34-s.y)<s.r+30){if(p.zapT<=0)hurt(1,s.x);if(s.k!=='wave'&&s.k!=='snowball')s.l=0}
  if(--s.l<=0||s.y>3000||s.x<-200||s.x>L.W+200){s.l=0;S.remove(s.m)}}
 shots=shots.filter(s=>s.l>0);
 for(const q of L.spikes)if(p.x>q.x-6&&p.x<q.x+q.w+6&&p.y>q.y-14&&p.y<q.y+30){const z=p.zapT;p.zapT=0;hurt(1,p.x-p.face*-1);p.zapT=z;if(z)p.vy=-9}
 for(const q of L.coils)if(!q.on&&Math.abs(p.x-q.x)<46&&Math.abs(p.y-q.y)<150){q.on=1;check={x:q.x,y:q.y};p.hp=Math.min(p.max,p.hp+2);A.fx('coil');G.flash=.35;zap(q.x+60,q.y-700,q.x,q.y-100,16,.1,1.4);boom(q.x,q.y-100,0x7fe6ff);q.m.ball.material=G.glow(0x7fe6ff,2.4);say('Checkpoint');hud()}
 for(const q of L.icicles){if(q.s===0&&Math.abs(p.x-q.x)<120&&p.y>q.y)q.s=1;else if(q.s>0&&q.s<26)q.s++;else if(q.s>=26&&q.s<900){q.v=(q.v||0)+.6;q.y+=q.v;if(Math.abs(p.x-q.x)<24&&p.y-70<q.y+50&&p.y>q.y)hurt(1,q.x);const g=G.ground(L,q.x);if(q.y+50>g){q.s=900;q.m.visible=false;A.fx('break');puff(q.x,g-10,12,{c:0xd8f6ff,b:1.2,v:5,g:.2,s:.3})}}}
 for(const q of L.arcs){const c=(t+q.ph)%q.T;q.on=c<q.T*.46;q.warn=c>q.T*.82;if(q.on){if(c===0&&Math.abs(p.x-q.x)<500)A.fx('arc');if(Math.abs(p.x-q.x)<22&&p.y>q.y-q.h&&p.y<q.y+40)hurt(1,q.x)}}
 for(const s of L.signs)if(Math.abs(s.x-p.x)<110&&Math.abs(s.y-p.y)<160){let x=G.SIGNS[s.i];if(document.documentElement.classList.contains('phone-view'))x=x.replace('Arrow keys to run. Space to jump, and hold it to jump higher.','Push the stick to run. Hold A to jump higher.').replace('Press C','Press Y').replace('V throws','LB throws');else if(touch)x=x.replace('Arrow keys to run. Space to jump, and hold it to jump higher.','Slide on the arrows to run. Hold jump to go higher.').replace('X throws','The fist throws').replace('Press C','Press the bolt').replace('V throws','The face button throws');say(x,20,1)}
 if(boss)bossStep(boss);
 if(L.goal&&!goalT&&!deadT&&p.x>L.goal.x-6&&p.on)win();
 if(goalT){goalT++;p.vx*=.8;if(goalT===26&&L.goal){zap(L.goal.x+40,L.goal.y-900,L.goal.x,L.goal.y-290,26,.16,2);zap(L.goal.x-90,L.goal.y-800,L.goal.x,L.goal.y-290,22,.1,2);G.flash=1.1;quake(.6);A.fx('win');boom(L.goal.x,L.goal.y-290,0x9fe0ff)}if(goalT===110)cleared()}
 if(sayT>0&&--sayT===0)$('say').classList.remove('on')};
const win=()=>{goalT=1;if(boss)A.fx('win')};

/* ---------- drawing a frame ---------- */
const M4=new T.Matrix4(),QQ=new T.Quaternion(),VV=new T.Vector3(),SS=new T.Vector3(1,1,1),EE=new T.Euler();
const poseHero=(h,q,n)=>{const run=Math.min(1,Math.abs(q.vx)/5);q.anim+=Math.abs(q.vx)*.052;const s=Math.sin(q.anim),c=Math.cos(q.anim),[ra,la,rl,ll]=h.limbs;const legs=n;
 const want=q.look??(q.face>0?.98:-.98);q.ry=lerp(q.ry,want,.22);h.root.rotation.y=q.ry;
 let by=legs>0?.915:.1;if(legs===0&&q.on)by+=Math.abs(Math.sin(t*.16))*.12*(run?1.6:.6);if(legs===2&&q.on)by+=-.075*run+Math.abs(c)*.075*run+Math.sin(t*.05)*.005;if(legs===1&&run>0)by+=Math.abs(s)*.12;const sq=q.land>0?1-.011*q.land:q.on?1:clamp(1+q.vy*-.004,.97,1.045);h.body.position.y=by-(q.land>0?.012*q.land:0);h.body.scale.set(2-sq,sq,2-sq);h.body.rotation.x=run*.2*(q.on?1:.6);h.body.rotation.z=0;h.body.rotation.y=q.on?s*.13*run:0;
 const J=h.joints,mv=(o,v,k=.25)=>o.rotation.x=lerp(o.rotation.x,v,k),L2=q.land>0?q.land*.05:0;
 if(q.on){rl.rotation.x=-s*.82*run-L2;ll.rotation.x=s*.82*run-L2;J[2].rotation.x=.1+L2*2+run*(.25+1.15*Math.max(0,c));J[3].rotation.x=.1+L2*2+run*(.25+1.15*Math.max(0,-c));ra.rotation.x=s*.8*run+Math.sin(t*.05)*.02;la.rotation.x=-s*.8*run-Math.sin(t*.05)*.02;mv(J[0],-.28-run*(.75+.3*Math.max(0,-s)));mv(J[1],-.28-run*(.75+.3*Math.max(0,s)));ra.rotation.z=.1;la.rotation.z=-.1}
 else{const up=q.vy<0;mv(rl,up?-1.15:-.55);mv(ll,up?.15:.1);mv(J[2],up?1.35:.75);mv(J[3],up?.7:.45);mv(ra,up?-1.9:-1.1);mv(la,up?-.9:-1);mv(J[0],up?-.5:-.7);mv(J[1],up?-1:-.6);ra.rotation.z=lerp(ra.rotation.z,up?.25:.75,.2);la.rotation.z=lerp(la.rotation.z,up?-.25:-.75,.2)}
 if(q.on&&legs>0){let lo=0;[[rl,J[2],2],[ll,J[3],3]].forEach(([l,k,i])=>{if(!l.visible)return;const a=l.rotation.x+h.body.rotation.x,b=a+k.rotation.x;for(const z of[.25,-.115])lo=Math.min(lo,-.407*Math.cos(a)-.508*Math.cos(b)-z*Math.sin(b))});h.body.position.y=-lo*sq}
 if(q.toss>0){la.rotation.x=-2.1+q.toss*.12;J[1].rotation.x=-.15-q.toss*.1}h.head.rotation.x=(q.on?Math.sin(q.anim*2)*.04*run:q.vy*-.012)-h.body.rotation.x*.7;h.head.rotation.y=(q.ry>0?-.38:.38)*(q.look===undefined?1:0);h.head.rotation.z=Math.sin(t*.03)*.03;h.hair.rotation.x=clamp(run*.13+(q.on?0:-q.vy*.012),-.16,.2)+Math.sin(t*.09)*.015;const b=1+.12*Math.max(0,Math.sin(t*.1));h.heart.scale.set(b,b,.5);h.hh.material.opacity=(.22+.02*(q.charge||0))*b;h.hh.scale.setScalar(.55+(q.zapT?1.8:0)+(q.charge>=30?.5:0))};
const render=(real)=>{const now=t/60;
 if(mode!=='end'){
  put(hero.root,p.x,p.y,0);poseHero(hero,p,p.legs);hero.root.visible=!(p.inv>0&&!deadT&&t%8<3&&mode==='play');
  limbs.forEach((l,i)=>{const home=l.st===0;hero.limbs[i].visible=home;hero.socks[i].visible=!home;fly[i].visible=!home;if(!home){put(fly[i],l.x,l.y,.25);if(l.st===3)fly[i].rotation.set(0,0,3.14);else fly[i].rotation.z-=.42*(l.vx<0?-1:1);if(l.st!==4){const ax=X(p.x),ay=Y(p.y-(i<2?73:i<4?46:82)+(p.legs===0?41:0)),bx=X(l.x),by=Y(l.y),sg=l.st===3?.5:.18;rib[i].set(q=>[lerp(ax,bx,q),lerp(ay,by,q)+Math.sin(q*3.14)*-sg+Math.sin(q*14+t*.4)*.05*(1-q),.15],.024)}else rib[i].m.visible=false}else rib[i].m.visible=false});
  hero.wings.forEach((w,i)=>{w.visible=p.part==='wings'&&(p.partT>120||t%10<6);w.rotation.z=(i?-1:1)*(p.on?-.7:Math.sin(t*(p.vy<0?.7:.25))*.6)});hero.cannon.visible=p.part==='cannon'&&(p.partT>120||t%10<6);hero.limbs[0].children[0].visible=p.part!=='cannon';hero.mag.visible=p.part==='magnet';hero.mag.rotation.y=t*.08}
 L.plats.forEach((q,i)=>{const a=G.platPos(q,t),m=plats[i];if(q.k==='y'){if(q.fall){q.vy+=.5;q.dy+=q.vy;q.back=(q.back||0)+1;if(q.back>200){q.fall=q.gone=0;q.t=0;q.back=0;q.dy=0}}put(m,a[0]+(q.t&&!q.fall?Math.sin(t*1.9)*2:0),a[1]+(q.fall?q.dy:0));m.rotation.z=q.fall?q.dy*.0006:0;m.visible=!q.fall||q.dy<900}else put(m,a[0],a[1]);if(m.rope){const an=Math.sin(t/q.T*6.2832)*.62;m.rope.rotation.z=an}if(m.jet)m.jet.scale.setScalar(1.1+Math.random()*.4)});
 L.sparks.forEach((s,i)=>{const v=s.got||Math.abs(s.x-cam.x)>900?0:1;QQ.setFromEuler(EE.set(0,t*.05+i,0));M4.compose(VV.set(X(s.x),Y(s.y)+Math.sin(t*.06+i*.7)*.06,0),QQ,SS.set(v,v,v));extra.sp.setMatrixAt(i,M4)});extra.sp.instanceMatrix.needsUpdate=true;
 L.gates.forEach(q=>{q.o=lerp(q.o||0,q.open?1:0,.12);q.m.position.y=Y(q.y)+q.o*6.6;q.s.h.material.opacity=q.open?1:.35+.25*Math.sin(t*.12);q.s.h.material.color.set(q.open?0x6fe6ff:0xffa24a)});
 L.springs.forEach(q=>{if(q.t>0)q.t--;const k=q.t>7?.4:q.t>0?1.45:1;q.m.scale.y=lerp(q.m.scale.y,k,.4)});L.crates.forEach((q,i)=>{q.m.rotation.y=Math.sin(t*.03+i)*.4;q.m.position.y=Y(q.y)+Math.sin(t*.05+i)*.09});L.spools.forEach((q,i)=>{q.m.rotation.set(.3,t*.04,.35);q.m.position.y=Y(q.y)+Math.sin(t*.05+i)*.1});
 L.coils.forEach(q=>{q.m.h.material.opacity=q.on?.65+.2*Math.sin(t*.2):0;if(q.on&&t%23===0&&Math.abs(q.x-cam.x)<700)zap(q.x-15,q.y-102,q.x+rnd(-50,50),q.y-rnd(60,160),6,.03,.4)});
 L.icicles.forEach(q=>{put(q.m,q.x+(q.s>0&&q.s<26?Math.sin(t*2)*2.5:0),q.y,0)});
 L.arcs.forEach(q=>{const near=Math.abs(q.x-cam.x)<800;q.hl.material.opacity=q.on?.5+Math.random()*.3:q.warn?.25:0;q.r.forEach((r,i)=>{if(q.on&&near){if(t%2===0||!r.m.visible)G.jag(r,X(q.x),Y(q.y-14),X(q.x),Y(q.y-q.h),.55,.05-.02*i)}else r.m.visible=false})});
 if(L.goal)L.goal.m.h.material.opacity=.3+.2*Math.sin(t*.1);
 for(const b of bolts){if(b.l>0){b.l--;G.jag(b.r,b.x0,b.y0,b.x1,b.y1,b.amp,b.w*Math.min(1,b.l/4+.3))}else b.r.m.visible=false}
 if(mode!=='end')for(const f of foes){f.m.visible=!f.dead&&Math.abs(f.x-cam.x)<1100;shade(f.sh,f.x,f.y,f.m.visible&&f.k!=='mole')}
 if(boss)shade(boss.sh,boss.x,Math.min(boss.y,420),boss.s!=='dead'&&(boss.k!=='oak'||boss.up>.7));shade(hero.sh,p.x,p.y,true);if(friend)shade(friend.sh,friend.q.x,420,true);
 // moving lamps: his heart and whatever crackles nearest
 const Ls=W.lights;if(hero&&mode!=='end'){Ls[0].position.set(X(p.x)+.3*p.face,Y(p.y)+.95,.9);Ls[0].intensity=p.zapT?1.4:.35+.015*p.charge;Ls[0].distance=p.zapT?10:4.5}
 let bl=null,bd=700;for(const q of[...L.arcs.filter(q=>q.on),...L.coils.filter(q=>q.on),...L.gates.map(q=>({x:q.tx,y:q.ty,g:1}))]){const d=Math.abs(q.x-cam.x);if(d<bd){bd=d;bl=q}}if(bl){Ls[1].position.set(X(bl.x),Y(bl.y)+(bl.g?0:1.6),1);Ls[1].intensity=.7;Ls[1].color.set(bl.g?0xffa24a:0x7fd0ff)}else Ls[1].intensity=0;
 const cf=foes.find(f=>!f.dead&&f.k==='candle'&&Math.abs(f.x-cam.x)<420);if(cf){Ls[2].position.set(X(cf.x),Y(cf.y)+1.4,.6);Ls[2].intensity=.75+Math.random()*.15;Ls[2].color.set(0xff9a3d);Ls[2].distance=6}else if(boss&&boss.k==='draft'){Ls[2].position.set(X(boss.x),Y(boss.y),2);Ls[2].intensity=.8;Ls[2].color.set(0xff5030);Ls[2].distance=9}else Ls[2].intensity=0;
 // camera
 const c=G.cam,asp=G.view,th=Math.tan(15*Math.PI/180);let tx,ty,D,lx=0,ly=0,oy=1.3;
 if(mode==='title'){const wide=asp>1.15;D=wide?9.2:11.5;tx=p.x+(wide?-D*th*asp*.44*U:0);ty=p.y-(wide?58:-40);cam.x=tx;cam.y=ty;cam.d=D;oy=.35;lx=calm?0:Math.sin(now*.22)*.7}
 else if(mode==='end'){D=lerp(cam.d,asp<1?15:10.5,.012);tx=620;ty=360;cam.x=tx;cam.y=lerp(cam.y,ty,.02);cam.d=D;oy=.5;lx=calm?0:Math.sin(now*.2)*.8}
 else{D=Math.max(17.6,Math.min(13,9.6+asp*3.4)/(2*th*asp));if(boss){D=Math.max(D,Math.min(27,24.5/(2*th*asp)));const hw=D*th*asp*U;tx=hw>560?620:clamp(p.x,hw+20,1220-hw);ty=290;cam.x=lerp(cam.x,tx,.08);cam.y=lerp(cam.y,ty,.1)}
  else{tx=p.x+p.face*70+p.vx*16;const g=Math.max(-9e9,p.on||p.y>cam.y+60||p.y<cam.y-150?p.y:cam.ty??p.y);cam.ty=g;ty=g-178;cam.x=lerp(cam.x,tx,.075);cam.y=lerp(cam.y,ty,p.y>cam.y+190?.2:.07);const hw=D*th*asp*U;cam.x=clamp(cam.x,Math.min(hw-60,L.W/2),Math.max(L.W-hw+60,L.W/2))}cam.d=lerp(cam.d,D,.1)}
 if(shake>0)shake=Math.max(0,shake*.88-.004);const jx=(Math.random()-.5)*shake,jy=(Math.random()-.5)*shake;
 c.position.set(X(cam.x)+lx+jx,Y(cam.y)+oy+jy,cam.d);c.lookAt(X(cam.x)+jx,Y(cam.y)+(oy>1?.12:0)+jy,0);
 W.low=lerp(W.low??Y(lowY),Y(lowY),.04);G.tickWorld(W,now,X(cam.x),Y(cam.y));
 // distant lightning on storm nights
 if(W.th.wx==='rain'&&!calm&&t%430===0&&mode!=='pause'){G.flash=Math.max(G.flash,.28)}
 G.flash*=.88;if(!deadT&&goalT<90)G.fade=Math.max(0,G.fade-.05);
 if(calm)G.flash=Math.min(G.flash,.12);G.draw(now)};

/* ---------- screens ---------- */
const touch=matchMedia('(pointer:coarse)').matches;document.body.classList.toggle('touch',touch);
let sayTxt='';const say=(x,l=130,soft)=>{if(soft&&sayT>24&&sayTxt!==x)return;if(sayTxt!==x||!sayT)$('say').textContent=x;sayTxt=x;sayT=l;$('say').classList.add('on')};
const hud=()=>{if(!p)return;$('hp').innerHTML=Array.from({length:p.max},(_,i)=>`<i class="${i<p.hp?'':'gone'}"></i>`).join('');$('hp').setAttribute('aria-label',p.hp+' of '+p.max+' stitches left');$('ch').style.width=p.charge/30*100+'%';$('zapb').classList.toggle('full',p.charge>=30);$('spk').textContent=p.got;$('spl').innerHTML=L.spools.map((_,i)=>`<i class="${i<p.spools?'on':''}"></i>`).join('');$('boss').hidden=!boss;if(boss)$('bh').style.width=boss.h/boss.max*100+'%'};
const fmt=f=>{const s=f/60;return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')};
// inside the game library: hide its floating Back button during play, and offer a way back in the menus
const inLib=new URLSearchParams(location.search).has('library')&&parent!==window,tell=m=>{if(inLib)try{parent.postMessage(m,location.origin)}catch(e){}};if(inLib)['libb','plib'].forEach(i=>{$(i).hidden=false;$(i).onclick=()=>tell({type:'library:exit'})});
const show=id=>{tell({type:'library:back',show:!!id});document.querySelectorAll('.scr').forEach(s=>s.hidden=s.id!==id);$('hud').hidden=!(mode==='play');document.body.classList.toggle('playing',mode==='play');size();if(id){const b=$(id).querySelector('[data-first]')||$(id).querySelector('button');b&&b.focus({preventScroll:true})}};
const music=()=>A.play(mode==='title'||mode==='end'?'title':st.boss?'boss':'w'+st.w);
const start=i=>{A.init();busy(()=>{si=i;load(i);mode='play';show(null);$('c').focus({preventScroll:true});music();$('card').innerHTML='';const b=document.createElement('b'),s=document.createElement('span');b.textContent=st.name;s.textContent=G.WORLDS[st.w].name;$('card').append(s,b);$('card').classList.remove('go');void $('card').offsetWidth;$('card').classList.add('go')})};
const busy=f=>{$('wait').hidden=false;requestAnimationFrame(()=>setTimeout(()=>{f();$('wait').hidden=true;last=0},30))};
const pause=()=>{mode='pause';A.pause(1);show('pause')},resume=()=>{A.pause(0);mode='play';show(null);$('c').focus({preventScroll:true})};
const STORY=['Her voice was caught in the weathercock, singing the hours to nobody. Now he has it in his pocket. Next, the woods, where something has been knitting without wool.','Old Grudge had her hands. They wave at him from the satchel, which is a good sign. The trail goes up, into the ice.','Her eyes were frozen in the Avalanche, still open, still curious. Only the heart is left, and he can hear it ticking from the north.'];
const cleared=()=>{const n=si,b=save.best[n]||{},sp=p.spools,all=L.sparks.length;save.best[n]={t:b.t?Math.min(b.t,time):time,s:Math.max(b.s||0,p.got),o:Math.max(b.o||0,sp)};save.open=Math.max(save.open,Math.min(11,n+1));keep();
 if(n===11){ending();return}mode='clear';$('ctitle').textContent=boss?'You have '+G.WORLDS[st.w].piece:st.name;$('cbody').textContent=boss?STORY[st.w]:p.falls===0?'Not a stitch dropped.':'Struck by lightning, and better for it.';
 $('cstat').innerHTML=boss?`<div><dt>Time</dt><dd>${fmt(time)}</dd></div><div><dt>Stitches lost</dt><dd>${p.falls}</dd></div>`:`<div><dt>Time</dt><dd>${fmt(time)}</dd></div><div><dt>Sparks</dt><dd>${p.got} of ${all}</dd></div><div><dt>Spools</dt><dd>${sp} of 3</dd></div><div><dt>Stitches lost</dt><dd>${p.falls}</dd></div>`;show('clear')};
const toTitle=()=>{busy(()=>{A.pause(0);load({w:0,v:0,name:'',d:'f460 s50 f300 s-50 f500'});p.x=600;p.y=G.ground(L,600);p.look=.12;p.ry=.12;foes=[];mode='title';$('play').textContent=save.open?'Carry on':'Play';show('title');music()})};
const ending=()=>{busy(()=>{load({w:2,v:1,name:'',d:'f1240'});mode='end';p.x=584;p.look=.5;p.ry=.5;p.face=1;friend=G.makeFriend();G.lift(friend.root);friend.sh=G.blob(1.7,1.1);S.add(friend.sh);friend.q={x:654,vx:0,vy:0,on:true,anim:0,ry:-.5,look:-.5,face:-1,charge:0};S.add(friend.root);cam.d=20;cam.y=250;show('end');music()})};
const endStep=()=>{t++;const q=friend.q;put(hero.root,584,420,0);put(friend.root,654,420,0);poseHero(hero,p,2);poseHero(friend,q,2);const k=t%420;hero.limbs[1].rotation.z=-2.5+Math.sin(t*.13)*.35;friend.limbs[0].rotation.z=2.5+Math.sin(t*.14+1)*.3;
 // they hold hands; now and then one comes off
 hero.limbs[0].rotation.z=.75;hero.limbs[0].rotation.x=-.3;friend.limbs[1].rotation.z=-.75;friend.limbs[1].rotation.x=-.3;const off=k>250&&k<360;hero.limbs[1].visible=!off;hero.socks[1].visible=off;fly[1].visible=off;if(off){const f=(k-250)/110;put(fly[1],548-Math.sin(f*3.14)*50,350-Math.sin(f*3.14)*60,.3);fly[1].rotation.z=f*18;rib[1].set(s=>[lerp(X(571),X(548-Math.sin(f*3.14)*50),s),lerp(Y(347),Y(350-Math.sin(f*3.14)*60),s)-.15*Math.sin(s*3.14),.2],.02)}else rib[1].m.visible=false;if(k===250)A.fx('throw');if(k===360)A.fx('catch');W.puffs.step()};
const drawMap=()=>{$('route').innerHTML=G.WORLDS.map((w,k)=>`<li class="w${k}"><h3>${w.name}</h3><div>${[0,1,2].map(j=>{const n=k*3+j,s=G.STAGES[n],b=save.best[n],o=n<=save.open;return `<button data-n="${n}" ${o?'':'disabled'} ${n===save.open?'data-first':''} class="${s.boss?'bossb':''}"><b>${s.name}</b><small>${!o?'Locked':b?fmt(b.t)+(s.boss?'':` · ${b.o}/3 spools`):s.boss?'Boss':'New'}</small></button>`}).join('')}</div></li>`).join('');$('route').querySelectorAll('button').forEach(b=>b.onclick=()=>{A.fx('ui');start(+b.dataset.n)})};
const openMap=()=>{A.init();A.pause(0);mode='map';drawMap();show('map')};
let back='title';const openSet=f=>{back=f;show('set')};
$('play').onclick=()=>{A.init();save.open?openMap():(mode='story',show('story'))};$('storygo').onclick=()=>start(0);$('mapb').onclick=openMap;$('setb').onclick=()=>{A.init();openSet('title')};$('pset').onclick=()=>openSet('pause');
$('resume').onclick=resume;$('again').onclick=()=>{A.pause(0);start(si)};$('pmap').onclick=openMap;$('cnext').onclick=()=>start(Math.min(11,si+1));$('cagain').onclick=()=>start(si);$('cmap').onclick=openMap;$('mback').onclick=toTitle;$('endb').onclick=toTitle;$('pbtn').onclick=()=>mode==='play'&&pause();$('sback').onclick=()=>{if(back==='pause'){show('pause')}else show('title')};
$('full').onclick=()=>{const d=document;if(d.fullscreenElement)d.exitFullscreen();else{const e=d.documentElement,f=e.requestFullscreen||e.webkitRequestFullscreen;f&&Promise.resolve(f.call(e)).catch(()=>{$('full').textContent='Full screen is blocked here'})}};
const seg=()=>document.querySelectorAll('[data-set]').forEach(b=>{const[k,v]=b.dataset.set.split(':');b.setAttribute('aria-pressed',String(save.set[k])===v);b.onclick=()=>{save.set[k]=isNaN(v)?v:+v;keep();seg();A.on.m=save.set.m;A.on.s=save.set.s;A.vol();if(k==='detail'){quality(1);size()}if(k==='ease'&&p){p.max=v==='gentle'?10:6;p.hp=Math.min(p.max,Math.max(p.hp,v==='gentle'?p.hp+4:p.hp));hud()}A.fx('ui')}});

/* ---------- detail and size ---------- */
let auto=1;G.q.sh=touch?1024:2048;const quality=r=>{const d=save.set.detail,dpr=devicePixelRatio||1;if(r)auto=1;G.q.bloom=true;G.q.ms=4;G.q.lens=true;if(d==='ultra')G.q.ratio=Math.max(2,dpr);else if(d==='light'){G.q.ratio=.8;G.q.ms=0;G.q.bloom=false;G.q.lens=false}else{G.q.ratio=Math.min(touch?1.5:2,Math.max(1.25,dpr))*auto;if(auto<.7)G.q.ms=0;if(auto<.55)G.q.lens=false}};
const size=()=>{const c=$('c').getBoundingClientRect();const cap=3840*2160;if(c.width*c.height*G.q.ratio*G.q.ratio>cap)G.q.ratio=Math.sqrt(cap/(c.width*c.height));G.resize()};
new ResizeObserver(()=>{quality();size()}).observe($('stage'));

/* ---------- loop ---------- */
let last=0,acc=0,slow=0,cnt=0;const frame=n=>{requestAnimationFrame(frame);if(G.test||!S)return;if(!last){last=n;return}const dt=Math.min(100,n-last);last=n;
 if(mode==='play'||mode==='title'||mode==='end'){cnt++;slow=lerp(slow,dt,.04);if(save.set.detail==='auto'&&cnt>90&&slow>23&&auto>.4){auto*=.82;cnt=30;slow=16;quality();size()}}
 acc+=dt;let k=0;while(acc>=16.667&&k<4){acc-=16.667;k++;tick()}if(acc>50)acc=0;if(mode!=='pause'&&mode!=='clear'||k)render()};
const tick=()=>{if(mode==='play'){step();W&&W.puffs.step()}else if(mode==='title'){t++;pads();put(hero.root,p.x,p.y,0);W.puffs.step()}else if(mode==='end')endStep();else if(mode==='clear'||mode==='map'||mode==='story'){t+=1}};
Object.assign(G,{_shots:()=>shots,_hero:()=>hero,api:{start,load,step:()=>tick(),render,get p(){return p},get L(){return L},get boss(){return boss},get mode(){return mode},set mode(v){mode=v},get foes(){return foes},cam,save,cleared,ending,toTitle,openMap,show,get si(){return si},set si(v){si=v},get limbs(){return limbs},hud,size,quality}});
A.on.m=save.set.m;A.on.s=save.set.s;seg();quality(1);size();if(!G.test)toTitle();requestAnimationFrame(frame);
}
