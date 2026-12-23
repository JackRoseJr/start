// ---------- the rules of the world. Nothing here draws or plays sound: it only pushes events ----------
const HR=.36,HH=1.45,RUN=7.6,JUMP=11.3,SOFT='PQLMKRSJ';
const BREAK='PQLMKSB',COUNT='PQLMKSBRN';           // parcels that open, and those that count towards a prism
const FOE={ // stomp and twirl: 1 frees it, 0 hurts you, 2 bounces you off
 crab:{r:.55,h:.7,st:1,tw:1},puffin:{r:.5,h:.8,st:1,tw:1},mine:{r:.6,h:1.1,st:0,tw:2,fly:1},turtle:{r:.6,h:.75,st:3,tw:1},roller:{r:.55,h:1,st:1,tw:1},snap:{r:.5,h:1.5,st:0,tw:1},guard:{r:.5,h:1.5,st:1,tw:2},hog:{r:.55,h:.8,st:0,tw:1},bat:{r:.5,h:.6,st:1,tw:1,fly:1},drone:{r:.5,h:.8,st:1,tw:1,fly:1},barrel:{r:.62,h:1.2,st:2,tw:2},rat:{r:.4,h:.5,st:1,tw:1},stilt:{r:.45,h:2.3,st:1,tw:1}};
const osc=(t,per,ph=0)=>sin((t/per+ph)*TAU);
const phase=(t,per,ph=0)=>{const p=(t/per+ph)%1;return p<0?p+1:p};

function world(L,from){const c=from||L.start,W={L,t:0,ev:[],ents:L.ents.map(e=>({...e})),figs:L.figs.map(f=>({...f})),sw:{},got:0,figN:0,lifeN:0,boxes:0,broken:new Set(),cp:null,done:0,key:0,b:L.boss?BOSS[L.boss].init(L):null,ch:null,pins:0,
  h:{x:c.x,y:c.y,z:c.z,vx:0,vy:0,vz:0,g:0,on:-1,coy:0,buf:0,tw:0,tcd:0,moth:0,inv:0,sup:0,dead:0,face:L.face||0,jh:0,spr:0,run:0}};
  for(const m of W.ents)if(m.t==='m')moverAt(W,m,0);place(W);return W}
// back to the last checkpoint: opened parcels stay open, everything else is as it was
function respawn(W){const L=W.L,c=W.cp||L.start,h=W.h;W.ents=L.ents.map(e=>({...e}));for(const e of W.ents)if(W.broken.has(e.id)){e.dead=1}Object.assign(h,{x:c.x,y:c.y+.05,z:c.z,vx:0,vy:0,vz:0,g:0,on:-1,tw:0,tcd:0,moth:max(0,W.cp&&W.cpDeaths>2?1:0),inv:1.2,sup:0,dead:0,jh:0,face:L.face||0});
  for(const m of W.ents)if(m.t==='m')moverAt(W,m,W.t);place(W);W.ch=null;if(W.b)W.b=BOSS[L.boss].init(L)}
// stacks: every parcel knows its column, and falls when the one below goes
function place(W){W.cols={};for(const e of W.ents)if(e.t==='c'&&!e.fix)(W.cols[e.col]=W.cols[e.col]||[]).push(e.id)}
const isGhost=(W,e)=>e.gh&&!W.sw[e.gh];

function moverAt(W,m,t){const ox=m.x,oy=m.y,oz=m.z;
  if(m.cir){const a=(t/m.per+(m.ph||0))*TAU;m.z=m.bz+cos(a)*m.cir;m.y=m.by+sin(a)*m.cir}
  else{const o=m.per?osc(t,m.per,m.ph):0;m.x=m.bx+(m.ax||0)*o;m.y=m.by+(m.ay||0)*o;m.z=m.bz+(m.az||0)*o}
  if(m.tm){m.p=phase(t,m.tm,m.ph);m.off=m.p>m.on}             // slides in and out
  if(m.fall){if(m.st>0){m.st+=1/60;if(m.st>m.fall)m.y=m.by-pow(m.st-m.fall,2)*22;m.off=m.st>m.fall+.18;if(m.st>m.fall+3){m.st=0;m.off=0;m.y=m.by}}}
  if(m.sink){m.sk=clamp((m.sk||0)+(m.step?1:-.8)/60,0,9);m.y-=max(0,m.sk-m.sink*.35)*1.15;m.step=0;if(m.y<m.by-1.3)m.off=1;else m.off=0}
  m.dx=m.x-ox;m.dy=m.y-oy;m.dz=m.z-oz}

function near(W,x,z,y){const L=W.L,o=[],k=floor(z/8);for(let i=k-1;i<=k+1;i++){const g=L.grid[i];if(g)for(const b of g)if(o.indexOf(b)<0)o.push(b)}
  for(const e of W.ents){if(e.dead||abs(e.z-z)>9)continue;
    if(e.t==='c'){if(isGhost(W,e))continue;o.push({x0:e.x-.5,x1:e.x+.5,y0:e.y,y1:e.y+1,z0:e.z-.5,z1:e.z+.5,c:e})}
    else if(e.t==='m'&&!e.off&&!(e.need&&!W.L.own[e.need]))o.push({x0:e.x-e.sx,x1:e.x+e.sx,y0:e.y-(e.th||.4),y1:e.y,z0:e.z-e.sz,z1:e.z+e.sz,m:e,ow:e.ow})}
  return o}
const ev=(W,k,x,y,z,v)=>{if(W.ev)W.ev.push([k,x,y,z,v])};
function figs(W,n){W.figN+=n}
function hurt(W,why){const h=W.h;if(h.dead||h.inv>0||h.sup>0||W.done)return false;if(h.moth>0){h.moth--;h.inv=1.8;h.vy=max(h.vy,5);ev(W,'ouch',h.x,h.y,h.z);return true}h.dead=.001;h.why=why;h.vy=9;ev(W,'die',h.x,h.y,h.z,why);return true}
function brk(W,c,how){if(c.dead||isGhost(W,c))return;const h=W.h;
  if(c.k==='B'&&how!=='boom'&&how!=='fuse'){if(how==='tw'){boom(W,c)}else if(!c.fuse){c.fuse=3;ev(W,'fuse',c.x,c.y,c.z)}return}
  if(c.k==='G'){if(!c.used){c.used=1;ev(W,'switch',c.x,c.y,c.z);for(const e of W.ents)if(e.t==='c'&&e.k==='N'&&!e.dead){e.dead=1;W.broken.add(e.id);W.boxes++;drop(W,e);if(abs(e.z-h.z)<26)ev(W,'boom',e.x,e.y+.5,e.z)}}return}
  if(c.k==='X'){if(!c.used){c.used=1;W.sw[c.grp]=1;ev(W,'switch',c.x,c.y,c.z)}return}
  if(!BREAK.includes(c.k)&&!(c.k==='R'&&how==='slam'))return;
  if(c.k==='B'){boom(W,c);return}
  c.dead=1;W.broken.add(c.id);W.boxes++;ev(W,'brk',c.x,c.y+.5,c.z,c.k);
  if(c.k==='P')figs(W,1+c.id%3);if(c.k==='Q')figs(W,how==='st'?2:6);if(c.k==='L'){W.lifeN++;ev(W,'life',c.x,c.y,c.z)}
  if(c.k==='M'){if(h.moth>=2){h.sup=12;ev(W,'super',h.x,h.y,h.z)}else{h.moth++;ev(W,'moth',c.x,c.y+.5,c.z)}}
  if(c.k==='K'){W.cp={x:c.x*.4,y:c.y+.02,z:c.z+(W.L.cam==='side'?0:0)};W.cpDeaths=0;ev(W,'check',c.x,c.y,c.z)}
  drop(W,c)}
function drop(W,c){if(c.fix)return;for(const id of W.cols[c.col]||[]){const e=W.ents[id];if(e&&!e.dead&&e.y>c.y)e.fy=(e.fy===undefined?e.y:e.fy)-1}}
function boom(W,c){if(c.dead)return;c.dead=1;W.broken.add(c.id);W.boxes++;ev(W,'boom',c.x,c.y+.5,c.z);drop(W,c);const h=W.h;
  for(const e of W.ents){if(e.dead||e===c)continue;const d=hypot(e.x-c.x,(e.y-c.y)*.8,e.z-c.z);if(d>2.5)continue;if(e.t==='c'){if(e.k==='B'){if(!isGhost(W,e)&&!(e.fuse>0&&e.fuse<.2))e.fuse=.12}else if(e.k==='N')boom(W,e);else brk(W,e,'boom')}else if(e.t==='e')free(W,e,'boom')}
  if(hypot(h.x-c.x,h.y+.6-c.y-.5,h.z-c.z)<2.2)hurt(W,'boom')}
function free(W,e,how){if(e.dead||e.k==='barrel')return;e.dead=W.t||.01;ev(W,'free',e.x,e.y,e.z,e.k);figs(W,1)}

// where an enemy is at time t (rollers keep their own place, everything else is a clock)
function foeMove(W,e,dt){const h=W.h,t=W.t,K=FOE[e.k];
  if(e.k==='roller'){if(!e.go){if(h.z>e.bz-(e.see||20)&&h.z<e.bz)e.go=1;return}e.z-=(e.v||6)*dt;e.x=e.bx+(e.ax||0)*sin(e.z*.35);if(e.z<h.z-14||e.z<e.end)e.dead=W.t;return}
  if(e.k==='barrel'){const span=e.span,p=((t*e.v+e.ph*span)%span+span)%span;e.z=e.bz-p;e.x=e.bx;e.y=e.by;return}
  if(e.fly){e.x=e.bx+(e.ax||0)*osc(t,e.per,e.ph);e.y=e.by+(e.ay||0)*osc(t,e.per*.5,e.ph)+.12*sin(t*5+e.id);e.z=e.bz+(e.az||0)*(e.cirz?cos((t/e.per+e.ph)*TAU):osc(t,e.per,e.ph));return}
  if(e.per){const o=osc(t,e.per,e.ph);e.x=e.bx+(e.ax||0)*o;e.z=e.bz+(e.az||0)*o;e.dir=cos((t/e.per+e.ph)*TAU)}
  if(e.k==='snap'){const d=hypot(h.x-e.x,h.z-e.z);e.a=max(0,(e.a||0)-dt);if(d<3.1&&!e.a)e.a=1.5}}
// boxes that hurt: null while they are safe
function hazBox(h,t){const p=phase(t,h.per||2,h.ph);switch(h.k){
  case'flame':return p<h.on?{x:h.x,y:h.y,z:h.z,a:h.sx||.45,b:h.sy||1.7,c:h.sz||.45}:null;
  case'hammer':{const o=osc(t,h.per,h.ph);return{x:h.x+o*h.amp,y:h.y+.15+abs(o)*.7,z:h.z,a:.65,b:1.2,c:.45}}
  case'swing':{const o=osc(t,h.per,h.ph);return{x:h.x,y:h.y+.1+abs(o)*.8,z:h.z+o*h.amp,a:.5,b:1.1,c:.55}}
  case'spike':{const o=abs(osc(t,h.per*2,h.ph));return{x:h.x,y:h.y+o*(h.amp||3.2),z:h.z,a:h.sx||.6,b:1.3,c:.55}}
  case'crush':{const d=p<.5?0:p<.58?(p-.5)/.08:p<.7?1:1-(p-.7)/.3;return{x:h.x,y:h.y+(1-d)*(h.amp||3.4),z:h.z,a:h.sx||1.1,b:1.4,c:h.sz||.9}}
  case'gate':return p<h.on?{x:h.x,y:h.y,z:h.z,a:h.sx||4,b:4,c:.2}:null;
  case'saw':return{x:h.x+(h.ax||0)*osc(t,h.per,h.ph),y:h.y,z:h.z+(h.az||0)*osc(t,h.per,h.ph),a:.55,b:.9,c:.5};
  case'thorn':return{x:h.x,y:h.y,z:h.z,a:h.sx||.5,b:.6,c:h.sz||.5}}
  return null}

// ----- one sixtieth of a second -----
function step(W,I,dt=1/60){const h=W.h,L=W.L;W.t+=dt;if(h.dead){h.dead+=dt;if(h.dead<9){h.vy-=26*dt;h.y+=h.vy*dt}return}
  const side=L.cam==='side',ride=L.ride,ice=h.ice,fz=L.fly&&L.fly.find(f=>h.z>f.z0&&h.z<f.z1);
  h.hh=HH;if(h.vy>0||fz)h.slam=0;h.scd=(h.scd||0)-dt;if(h.sj>0)h.sj-=dt;h.cr=0;
  if(L.g2&&!ride&&!fz){if(h.sl>0){h.sl-=dt;h.hh=.8}else if(I.ch&&h.g){h.hh=.8;h.cr=1}
    if(I.cp){if(h.g&&!(h.sl>0)&&h.scd<=0&&hypot(h.vx,h.vz)>3){h.sl=.5;h.scd=.85;h.svx=sin(h.face)*RUN*1.3;h.svz=cos(h.face)*RUN*1.3;ev(W,'slide',h.x,h.y,h.z)}else if(!h.g&&!h.slam&&h.coy<0){h.slam=1;h.vy=-19;h.vx*=.2;h.vz*=.2;ev(W,'dive',h.x,h.y,h.z)}}}
  // moving floors carry you
  for(const e of W.ents)if(e.t==='m'&&!e.dead&&(abs(e.z-h.z)<26||e.fall||e.sink))moverAt(W,e,W.t);
  if(h.on>=0){const m=W.ents[h.on];if(m&&!m.off&&!m.dead){h.x+=m.dx;h.y+=m.dy;h.z+=m.dz;if(m.fall&&!m.st)m.st=.001,ev(W,'crack',m.x,m.y,m.z);if(m.sink)m.step=1}}
  // steering
  let mx=I.mx,mz=I.mz;if(side)mx=clamp(-h.x*3,-1,1);if(ride){mz=W.done?0:1;mx*=W.done?0:.8}if(fz){mz=fz.v/RUN;mx=I.mx*.85}if(h.cr){mx*=.4;mz*=.4}if(h.slam){mx=0;mz=0}
  const sp=ride?ride:RUN*(h.sup>0?1.15:1)*(h.sj>0?1.3:1),ac=(h.g?(ice?9:62):40)*dt,tx=mx*sp,tz=mz*sp,dx=tx-h.vx,dz=tz-h.vz,dl=hypot(dx,dz);if(dl>ac){h.vx+=dx/dl*ac;h.vz+=dz/dl*ac}else{h.vx=tx;h.vz=tz}if(h.sl>0){const k=.62+h.sl*.9;h.vx=h.svx*k;h.vz=h.svz*k}
  if(!side&&hypot(mx,mz)>.2)h.face=atan2(h.vx,h.vz);else if(side&&abs(mz)>.2)h.face=mz>0?0:PI;
  // jump and twirl
  if(I.jp)h.buf=.13;else h.buf-=dt;h.coy-=dt;h.inv-=dt;h.tcd-=dt;if(h.sup>0)h.sup-=dt;if(h.tw>0)h.tw-=dt;
  if(I.tp&&h.tcd<=0&&!ride){h.tw=.42;h.tcd=.6;ev(W,'twirl',h.x,h.y,h.z)}
  if(h.buf>0&&h.coy>0){h.vy=ride?12.6:h.cr?JUMP*1.27:JUMP;if(h.sl>0){h.sl=0;h.sj=.6;h.vx=h.svx;h.vz=h.svz}if(h.cr)ev(W,'spring',h.x,h.y,h.z);h.buf=0;h.coy=0;h.g=0;h.on=-1;h.jh=1;ev(W,'jump',h.x,h.y,h.z)}
  if(!I.jh)h.jh=0;
  const gr=h.vy>0?(h.jh||h.spr>0?25:h.vy>4?52:34):h.tw>0?15:34;h.spr-=dt;h.vy=max(-22,h.vy-gr*dt);if(fz){h.fvy=damp(h.fvy||0,I.mz*6.2,9,dt);h.vy=h.fvy}else h.fvy=0;h.fl=fz?1:0;
  const N=near(W,h.x,h.z,h.y);if(h.low&&h.hh===HH&&!clear(h,N,h.y))h.hh=.8;h.low=h.hh<HH;let vz=h.vz,vx=h.vx;if(h.belt)vz+=h.belt;
  const sup=h.g;
  // coming down over a parcel: ease off so you land on it instead of sailing past
  if(!h.g&&h.vy<0&&!ride&&!fz&&!h.slam&&L.cam!=='out')for(const b of N)if(b.c&&SOFT.includes(b.c.k)&&h.y>=b.y1-.05&&h.y-b.y1<1.35&&h.x>b.x0-.3&&h.x<b.x1+.3&&h.z>b.z0-.3&&h.z<b.z1+.3){h.vx*=.8;h.vz*=.8;vx*=.6;vz*=.6;break}
  // sideways, then forwards, then up and down
  h.x+=vx*dt;for(const b of N)if(!b.ow&&hit(h,b)){if(sup&&b.y1-h.y<=.42&&!b.c&&clear(h,N,b.y1)){h.y=b.y1;continue}if(b.c&&b.c.k==='N'){boom(W,b.c);continue}if(b.c&&(h.tw>0||h.sl>0)&&BREAK.includes(b.c.k)){brk(W,b.c,'tw');if(b.c.dead)continue}if(b.c&&!sup&&h.vy<=0&&!h.slam&&SOFT.includes(b.c.k)&&b.y1-h.y<=.4&&clear(h,N,b.y1)){h.y=b.y1;continue}h.x=vx>0?b.x0-HR-.001:b.x1+HR+.001;h.vx=0}
  h.z+=vz*dt;for(const b of N)if(!b.ow&&hit(h,b)){if(sup&&b.y1-h.y<=.42&&!b.c&&clear(h,N,b.y1)){h.y=b.y1;continue}if(b.c&&b.c.k==='N'){boom(W,b.c);continue}if(b.c&&(h.tw>0||h.sl>0)&&BREAK.includes(b.c.k)){brk(W,b.c,'tw');if(b.c.dead)continue}if(b.c&&!sup&&h.vy<=0&&!h.slam&&SOFT.includes(b.c.k)&&b.y1-h.y<=.4&&clear(h,N,b.y1)){h.y=b.y1;continue}if((ride||fz)&&b.c&&'PQLMK'.includes(b.c.k)){brk(W,b.c,'st');continue}h.z=vz>0?b.z0-HR-.001:b.z1+HR+.001;h.vz=0;if(ride&&!b.floor)hurt(W,'bump')}
  const oy=h.y;h.y+=h.vy*dt;if(fz)h.y=clamp(h.y,fz.y+.25,fz.y+fz.h);h.g=0;h.on=-1;h.ice=0;h.belt=0;let land=null;
  for(const b of N){const fm=HR*.8+(b.c&&SOFT.includes(b.c.k)&&h.vy<=0?.16:0);if(h.x+fm<b.x0||h.x-fm>b.x1||h.z+fm<b.z0||h.z-fm>b.z1)continue;
    if(h.vy<=0&&h.y<=b.y1&&oy>=b.y1-.34-(b.m?abs(b.m.dy):0)){if(!land||b.y1>land.y1+.01||(abs(b.y1-land.y1)<.01&&b.c&&land.c&&hypot(b.c.x-h.x,b.c.z-h.z)<hypot(land.c.x-h.x,land.c.z-h.z)))land=b}
    else if(h.vy>0&&!b.ow&&h.y+h.hh>b.y0&&oy+h.hh<=b.y0+.3){h.y=b.y0-h.hh;h.vy=-1;if(b.c)b.c.k==='N'?boom(W,b.c):brk(W,b.c,'hd')}}
  if(land){h.y=land.y1;const c=land.c;if(c&&SOFT.includes(c.k)){h.x=clamp(h.x,land.x0-.12,land.x1+.12);h.z=clamp(h.z,land.z0-.12,land.z1+.12)}
    if(c&&c.k==='N'){boom(W,c)}else if(h.slam&&c&&'PQLMR'.includes(c.k)){brk(W,c,'slam');h.vy=-15}
    else if(c&&'PQLMK'.includes(c.k)){if(c.k==='Q'&&(c.n=(c.n||0)+1)<5){figs(W,2);ev(W,'fig',c.x,c.y+1,c.z)}else brk(W,c,'st');h.vy=I.jh?JUMP:7.6;h.jh=1;h.spr=.3;h.coy=0;ev(W,'bounce',h.x,h.y,h.z)}
    else if(c&&(c.k==='S'||c.k==='J')){h.vy=16.6;h.jh=1;h.spr=.7;c.sq=1;h.coy=0;ev(W,'spring',h.x,h.y,h.z)}
    else if(c&&c.k==='R'&&h.vy<-3){c.n=(c.n||0)+1;if(c.n>=2)brk(W,c,'slam');else{c.sq=1;ev(W,'band',c.x,c.y+1,c.z)}h.vy=I.jh?JUMP:7.6;h.jh=1;h.spr=.3;h.coy=0;ev(W,'bounce',h.x,h.y,h.z)}
    else if(c&&c.k==='B'){const was=c.fuse;brk(W,c,'st');if(!was){h.vy=I.jh?JUMP:7.6;h.jh=1;h.spr=.3;h.coy=0}else{h.vy=0;h.g=1;h.coy=.1}}
    else{if(c&&(c.k==='X'||c.k==='G'))brk(W,c,'st');if(h.slam){h.slam=0;ev(W,'slam',h.x,h.y,h.z);for(const e of W.ents)if(e.t==='c'&&!e.dead&&abs(e.z-h.z)<1.7&&abs(e.x-h.x)<1.7&&abs(e.y-h.y)<.7)brk(W,e,'tw')}else if(h.vy<-9)ev(W,'land',h.x,h.y,h.z);h.vy=0;h.g=1;h.coy=.1;if(land.m)h.on=land.m.id;if(land.ice)h.ice=1;if(land.belt)h.belt=land.belt;if(land.m&&land.m.spr){h.vy=16;h.jh=1;h.spr=.6;h.g=0;ev(W,'spring',h.x,h.y,h.z)}}}
  h.run+=hypot(h.vx,h.vz)*dt;
  // edges of the path
  for(const c of L.clamps)if(h.z>c.z0&&h.z<c.z1&&!(c.need&&!L.own[c.need])){h.x=clamp(h.x,c.x0+HR,c.x1-HR);break}
  // everything that can be touched
  const tw=h.tw>0||h.sl>0;
  for(const e of W.ents){if(e.dead)continue;const dz=e.z-h.z;if(e.t==='c'){if(e.fy!==undefined&&e.y>e.fy){e.vy=(e.vy||0)+30*dt;e.y=max(e.fy,e.y-e.vy*dt);if(e.y===e.fy)e.vy=0}if(e.fuse>0){e.fuse-=dt;if(e.fuse<=0)brk(W,e,'fuse')}if(e.sq)e.sq=max(0,e.sq-dt*4);
      if(tw&&abs(dz)<1.5&&abs(e.x-h.x)<1.5&&!isGhost(W,e)){const qx=max(0,abs(e.x-h.x)-.5),qz=max(0,abs(dz)-.5);if(hypot(qx,qz)<.85&&h.y<e.y+.95&&h.y+h.hh>e.y)brk(W,e,'tw')}continue}
    if(abs(dz)>30)continue;
    if(e.t==='e'){foeMove(W,e,dt);if(e.dead||abs(e.z-h.z)>2.6)continue;const K=FOE[e.k];if(e.flip){if(h.vy<0&&abs(e.x-h.x)<.9&&abs(e.z-h.z)<.9&&h.y<e.y+.8&&oy>=e.y+.45){h.vy=15.5;h.jh=1;h.spr=.6;ev(W,'spring',h.x,h.y,h.z)}continue}
      const d=hypot(e.x-h.x,e.z-h.z),vert=h.y<e.y+K.h&&h.y+h.hh>e.y;
      if(tw&&vert&&d<K.r+1.15){if(K.tw===1){free(W,e,'tw');continue}if(!(h.kb>W.t)){const k=1/max(.2,d);h.vx=(h.x-e.x)*k*9;h.vz=(h.z-e.z)*k*9;h.kb=W.t+.4;ev(W,'clang',e.x,e.y+.6,e.z)}continue}
      if(e.k==='snap'){if(e.a>.55&&e.a<1.15&&d<2.0&&vert)hurt(W,'snap');else if(d<K.r+HR&&vert)hurt(W,'snap');continue}
      if(d<K.r+HR&&vert){if(h.vy<0&&oy>e.y+K.h*.5&&K.st){if(K.st===1||K.st===3){if(K.st===3){e.flip=W.t;ev(W,'flip',e.x,e.y,e.z)}else free(W,e,'st')}h.vy=I.jh?JUMP:8;h.jh=1;h.spr=.3;ev(W,'bounce',h.x,h.y,h.z)}else hurt(W,e.k)}}
    else if(e.t==='h'){const b=abs(dz)<9?hazBox(e,W.t):null;if(b&&abs(b.x-h.x)<b.a+HR*.7&&abs(b.z-h.z)<b.c+HR*.7&&h.y<b.y+b.b&&h.y+h.hh*.9>b.y)hurt(W,e.k)}
    else if(e.t==='p'){if(hypot(e.x-h.x,e.y-h.y-.6,dz)<1.15){e.dead=1;if(e.k==='pin'){W.pins++;W.broken.add(e.id);ev(W,'pin',e.x,e.y,e.z,W.pins)}if(e.k==='key'){W.key=1;ev(W,'key',e.x,e.y,e.z)}if(e.k==='glow'){W.glow=W.L.glow||16;e.dead=0;if(!(e.cd>W.t)){e.cd=W.t+3;ev(W,'glow',e.x,e.y,e.z)}}}}}
  for(const f of W.figs)if(!f.dead&&abs(f.z-h.z)<1.3&&abs(f.x-h.x)<1.1&&f.y>h.y-.6&&f.y<h.y+h.hh+.5){f.dead=1;if(tw&&!f.keep)ev(W,'figfly',f.x,f.y,f.z);else{figs(W,1);ev(W,'fig',f.x,f.y,f.z)}}
  if(W.glow!==undefined)W.glow=max(0,W.glow-dt);
  chase(W,dt);if(W.b)BOSS[L.boss].step(W,W.b,dt,I);
  // the ends of things
  const kill=L.kill!==undefined?L.kill:h.z>-99?floorBelow(L,h.z)-(L.kd||7):0;if(h.y<kill&&!h.dead){if(L.safe){h.x=L.start.x;h.y=L.start.y+1;h.z=max(L.start.z,W.safeZ||0);h.vy=0;W.fell=1;ev(W,'oops',h.x,h.y,h.z)}else{h.moth=0;h.dead=.001;h.why='fall';h.vy=0;ev(W,'fall',h.x,h.y,h.z)}}
  if(h.g){if(L.safe)W.safeZ=h.z;if(!W.done&&L.end&&abs(h.z-L.end.z)<1.3&&abs(h.y-L.end.y)<.5&&abs(h.x-L.end.x)<1.6){W.done=1;ev(W,'done',h.x,h.y,h.z)}}}
const hit=(h,b)=>h.x+HR>b.x0&&h.x-HR<b.x1&&h.z+HR>b.z0&&h.z-HR<b.z1&&h.y+.02<b.y1&&h.y+(h.hh||HH)>b.y0;
const clear=(h,N,y)=>!N.some(b=>!b.ow&&h.x+HR>b.x0&&h.x-HR<b.x1&&h.z+HR>b.z0&&h.z-HR<b.z1&&y+.02<b.y1&&y+(h.hh||HH)>b.y0);
function floorBelow(L,z){const i=clamp(floor(z/8),0,L.low.length-1);return L.low[i]}
// the thing rolling behind you
function chase(W,dt){const L=W.L,h=W.h;if(!L.chase)return;const c=L.chase.find(c=>h.z>c.z0-2&&h.z<c.z1+8);if(!c)return;if(!W.ch||W.ch.c!==c){if(h.z<c.z0+3)return;W.ch={c,z:max(c.z0-9,h.z-13),v:0,y:h.y};ev(W,'drum',0,0,W.ch.z)}
  const r=W.ch;if(r.out)return;const gap=h.z-r.z;r.v=damp(r.v,clamp(c.v+(gap-8)*.28,c.v*.86,c.v*1.35),3,dt);r.z+=r.v*dt;if(r.z>c.z1){r.out=1;ev(W,'drumend',0,0,r.z);return}if(gap<2.3&&h.y<r.y+5)hurt(W,'drum')&&(h.inv=0)}
