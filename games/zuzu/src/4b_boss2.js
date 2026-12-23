// ---------- Zuzu 2: three keepers of the long night ----------
Object.assign(BOSS,{
bullfrog:{hp:3,name:'Baron Bullfrog',how:'Pads that glow red will sink. Lead him onto one, then hop off.',init:()=>({hp:3,x:0,y:0,z:10,s:'sit',t:-1,rt:0,red:[],sd:5}),step(W,b,dt){const h=W.h,P=W.ents.filter(e=>e.t==='m');if(bossEnd(W,b,dt))return;b.t+=dt;b.rt+=dt;const rage=3-b.hp,rr=()=>{b.sd=(b.sd*1103515245+12345)&0x7fffffff;return b.sd/0x7fffffff},pad=(x,z)=>P.find(m=>abs(m.bx-x)<2&&abs(m.bz-z)<2);
  for(const m of P){if(m.st>0)m.was=1;else if(m.was){m.fall=0;m.was=0}}
  if(b.rt>5-rage*.5){b.rt=0;b.red=[];b.sunk=0}
  if(!b.red.length&&b.rt>1){const ok=P.filter(m=>!m.st).map(m=>m.id);while(b.red.length<min(ok.length,3+rage)){const i=ok[floor(rr()*ok.length)];if(!b.red.includes(i))b.red.push(i)}ev(W,'fuse',0,0,6)}
  if(b.red.length&&b.rt>3.2&&!b.sunk){b.sunk=1;for(const i of b.red){const m=W.ents[i];m.fall=.01;m.st=.001}ev(W,'crack',0,0,6)}
  if(b.s==='sit'){const m=pad(b.x,b.z);if(!m||m.off){b.s='fall';b.t=0;ev(W,'fall',b.x,-.4,b.z)}else if(b.t>1.25-rage*.2){const g=pad(h.x,h.z)||pad(0,6);b.s='hop';b.t=0;b.sx=b.x;b.sz=b.z;b.tx=g.bx;b.tz=g.bz;ev(W,'boing',b.x,0,b.z)}}
  else if(b.s==='hop'){const p=min(1,b.t/.8);b.x=lerp(b.sx,b.tx,p);b.z=lerp(b.sz,b.tz,p);b.y=sin(p*PI)*3.2;if(p>=1){b.y=0;b.s='sit';b.t=0;ev(W,'pound',b.x,0,b.z);if(far(h,b.x,b.z)<1.5&&h.y<1.2)hurt(W,'boss')&&push(W,b)}}
  else{b.y-=14*dt;if(b.t>.5&&!b.hd){b.hd=1;bossHit(W,b)}if(b.t>2.4&&!b.out){const g=P.filter(m=>!m.st).sort((a,c)=>far(h,c.bx,c.bz)-far(h,a.bx,a.bz))[0]||P[4];b.x=g.bx;b.z=g.bz;b.y=0;b.s='sit';b.t=-.5;b.hd=0;ev(W,'boing',b.x,0,b.z)}}
  if(b.s==='sit'&&far(h,b.x,b.z)<1.3&&h.y<1.6){if(h.vy<0&&h.y>.7)h.vy=9;else hurt(W,'boss')&&push(W,b,7)}}},
periwinkle:{hp:4,name:'Dame Periwinkle',how:'Jump the low beam, slide under the high one. Body slam her lamp when it goes dim.',init:()=>({hp:4,x:0,y:0,z:7,s:'spin',t:0,a:.6,n:0}),step(W,b,dt){const h=W.h;wallIn(W,8,-1,14);if(bossEnd(W,b,dt))return;b.t+=dt;const rage=4-b.hp,d=far(h,b.x,b.z);
  if(b.s==='spin'){b.a+=(1+rage*.2)*(b.n%2?-1:1)*dt;if(b.t>1&&d>1.3&&d<10){const ha=atan2(h.x-b.x,h.z-b.z),at=q=>abs(atan2(sin(ha-q),cos(ha-q)))<min(.5,.4/d);
      if(at(b.a)&&h.y<.5)hurt(W,'beam');if(at(b.a+PI)&&h.y+h.hh>1.15&&h.y<1.9)hurt(W,'beam');if(rage>1&&at(b.a+PI/2)&&h.y<.5)hurt(W,'beam')}
    if(b.t>7.4-rage*.4){b.s='dim';b.t=0;ev(W,'puff',b.x,2,b.z)}}
  else if(b.t>3.6){b.s='spin';b.t=0;b.n++}
  if(d<2.1&&h.y<3.4){if(b.s==='dim'&&h.slam&&h.y>.4){bossHit(W,b);push(W,b,11);h.slam=0;b.s='spin';b.t=-.6;b.n++}else if(d<1.45&&h.y<2.2&&!(b.s==='dim'&&!h.g)){if(b.s!=='dim')hurt(W,'boss');push(W,b,9)}}}},
umbra:{hp:4,name:'Count Umbra',how:'Twirl all four lanterns alight. Then twirl him while he is dazzled.',init:()=>({hp:4,x:0,y:5,z:12,s:'hover',t:0,lit:[0,0,0,0]}),LP:[[-6,1.5],[6,1.5],[-6,11.5],[6,11.5]],step(W,b,dt){const h=W.h,LP=this.LP;wallIn(W,8,-1,14);if(bossEnd(W,b,dt))return;b.t+=dt;const rage=4-b.hp;let n=0;
  b.lit=b.lit.map((v,i)=>{if(h.tw>0&&v<=0&&b.s!=='daze'&&far(h,LP[i][0],LP[i][1])<1.9){ev(W,'moth',LP[i][0],1.5,LP[i][1]);return 12-rage*1.3}return max(0,v-dt)});for(const v of b.lit)if(v>0)n++;W.glow=5+n*2.2;
  if(b.s==='daze'){b.y=max(0,b.y-9*dt);if(b.t>3.8){b.s='hover';b.t=0;b.lit=[0,0,0,0];ev(W,'puff',b.x,1,b.z)}else if(b.y<=0&&far(h,b.x,b.z)<1.9&&h.y<2&&(h.tw>0||h.vy<0&&h.y>.8)){bossHit(W,b);push(W,b,11);b.s='hover';b.t=0;b.lit=[0,0,0,0]}}
  else if(n>=4){b.s='daze';b.t=0;b.x=clamp(b.x,-5,5);b.z=clamp(b.z,2,11);ev(W,'puff',b.x,b.y,b.z)}
  else if(b.s==='hover'){b.y=damp(b.y,4.6,3,dt);b.x=damp(b.x,-h.x*.6,1.2,dt);b.z=damp(b.z,h.z>7?1:13,1.2,dt);if(b.t>2.4-rage*.3){b.s='aim';b.t=0;const q=max(.1,far(h,b.x,b.z));b.dx=(h.x-b.x)/q;b.dz=(h.z-b.z)/q;ev(W,'throw',b.x,b.y,b.z)}}
  else if(b.s==='aim'){b.y=damp(b.y,1,6,dt);if(b.t>.85){b.s='dash';b.t=0}}
  else{const v=12+rage;b.x+=b.dx*v*dt;b.z+=b.dz*v*dt;b.y=1;if(far(h,b.x,b.z)<1.15&&h.y+h.hh>1.05&&h.y<2.1)hurt(W,'boss');LP.forEach((p,i)=>{if(b.lit[i]>0&&hypot(b.x-p[0],b.z-p[1])<1.6)b.lit[i]=0});if(b.t>1.25||abs(b.x)>9||b.z<-2||b.z>15){b.s='hover';b.t=0}}}}});
