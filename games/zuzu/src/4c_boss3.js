// ---------- Zuzu 3: the Sticky-Fingers Five ----------
Object.assign(BOSS,{
liz:{hp:4,name:'Dizzy Liz',how:'She bounces off the walls. Twirl her when she wobbles to a stop.',init:()=>({hp:4,x:0,y:0,z:10,s:'wait',t:0,n:0,dx:0,dz:-1}),step(W,b,dt){const h=W.h;wallIn(W,8,-1,14);if(bossEnd(W,b,dt))return;b.t+=dt;const rage=4-b.hp,d=far(h,b.x,b.z);
  if(b.s==='wait'){if(b.t>1.1){const q=max(.1,d);b.dx=(h.x-b.x)/q;b.dz=(h.z-b.z)/q;b.s='spin';b.t=0;b.n=0;ev(W,'throw',b.x,1,b.z)}}
  else if(b.s==='spin'){const v=8+rage*1.3;b.x+=b.dx*v*dt;b.z+=b.dz*v*dt;if(abs(b.x)>7.2){b.x=sign(b.x)*7.2;b.dx*=-1;b.n++;ev(W,'clang',b.x,1,b.z)}if(b.z<-.2||b.z>13.2){b.z=clamp(b.z,-.2,13.2);b.dz*=-1;b.n++;ev(W,'clang',b.x,1,b.z)}if(d<1.5&&h.y<1.8)hurt(W,'boss')&&push(W,b);if(b.n>=3+rage){b.s='dizzy';b.t=0;ev(W,'puff',b.x,2,b.z)}}
  else if(b.t>2.8-rage*.2){b.s='wait';b.t=0}else if(d<1.9&&h.y<2&&(h.tw>0||h.vy<0&&h.y>.9)){bossHit(W,b);push(W,b,11);b.s='wait';b.t=-.4}}},
clang:{hp:4,name:'Captain Clang',how:'Jump the gold rings, slide under the blue ones. Twirl his key when he winds down.',init:()=>({hp:4,x:0,y:0,z:9,s:'walk',t:0,n:0,waves:[],face:PI}),step(W,b,dt){const h=W.h;wallIn(W,9,-1,14);if(bossEnd(W,b,dt))return;b.t+=dt;const rage=4-b.hp;
  for(const w of b.waves){w.r+=(6+rage*.6)*dt;const d=far(h,w.x,w.z);if(abs(d-w.r)<.45&&w.r>1&&(w.hi?h.y+h.hh>1.2&&h.y<2:h.y<.5))hurt(W,'ring')}b.waves=b.waves.filter(w=>w.r<17);
  const dx=h.x-b.x,dz=h.z-b.z,d=max(.01,hypot(dx,dz));
  if(b.s==='walk'){const v=1.8+rage*.4;if(d>1.2){b.x+=dx/d*v*dt;b.z+=dz/d*v*dt}b.face=atan2(dx,dz);if(b.t>1.8-rage*.2){b.s='clash';b.t=0;b.n=0}}
  else if(b.s==='clash'){if(b.t>1-rage*.07){b.t=0;b.waves.push({x:b.x,z:b.z,r:.8,hi:b.n%2});b.n++;ev(W,'clang',b.x,1.5,b.z);if(b.n>=3+rage){b.s='tired';ev(W,'puff',b.x,2,b.z)}}}
  else if(b.t>3){b.s='walk';b.t=0}
  if(d<2.1&&h.y<2.3){if(b.s==='tired'){if(h.tw>0||h.vy<0&&h.y>1.3){bossHit(W,b);push(W,b,12);b.s='walk';b.t=-.8}}else if(d<1.4)hurt(W,'boss')&&push(W,b)}}},
magnus:{hp:4,name:'Magnus',how:'Run from the pull. Jump the keys he throws. Twirl him when he glows red hot.',init:()=>({hp:4,x:0,y:0,z:7,s:'pull',t:-1,k:[]}),step(W,b,dt){const h=W.h;wallIn(W,8,-1,14);if(bossEnd(W,b,dt))return;b.t+=dt;const rage=4-b.hp,d=max(.2,far(h,b.x,b.z));
  for(const k of b.k){k.x+=k.vx*dt;k.z+=k.vz*dt;if(far(h,k.x,k.z)<.9&&h.y<.9)hurt(W,'key');if(abs(k.x)>9||k.z<-2||k.z>15)k.gone=1}b.k=b.k.filter(k=>!k.gone);
  if(b.s==='pull'){if(b.t>0){const f=4.6+rage*.5;h.x+=(b.x-h.x)/d*f*dt;h.z+=(b.z-h.z)/d*f*dt}if(b.t>3.2){b.s='throw';b.t=0;b.n=0}}
  else if(b.s==='throw'){if(b.t>.55){b.t=0;b.n++;const a=atan2(h.x-b.x,h.z-b.z)+(b.n%2?.25:-.25),v=5+rage*.5;b.k.push({x:b.x,y:.6,z:b.z,vx:sin(a)*v,vz:cos(a)*v});ev(W,'throw',b.x,1,b.z);if(b.n>=3+rage){b.s='hot';b.t=0;ev(W,'puff',b.x,2,b.z)}}}
  else if(b.t>2.8){b.s='pull';b.t=-.3}
  if(d<1.9&&h.y<2.2){if(b.s==='hot'&&(h.tw>0||h.vy<0&&h.y>1)){bossHit(W,b);push(W,b,12);b.s='pull';b.t=-1}else if(d<1.5){hurt(W,'boss');push(W,b,10)}}}},
sting:{hp:4,name:'Sergeant Sting',how:'Dodge the darts. Body slam the flower that lights up.',FP:[[-5,2],[5,2],[-5,12],[5,12],[0,7]],init:()=>({hp:4,x:0,y:3.2,z:7,s:'aim',t:0,k:[],lit:0,lt:0,sd:3}),step(W,b,dt){const h=W.h,FP=this.FP;wallIn(W,8,-1,14);if(bossEnd(W,b,dt))return;b.t+=dt;b.lt+=dt;const rage=4-b.hp;b.x=sin(W.t*.7)*4;b.z=7+cos(W.t*.5)*3;
  for(const k of b.k){k.x+=k.vx*dt;k.y+=k.vy*dt;k.z+=k.vz*dt;if(k.y<=.05){k.y=.05;k.vx=k.vy=k.vz=0;k.l=(k.l||0)+dt;if(k.l>1.2)k.gone=1}if(hypot(h.x-k.x,h.y+.7-k.y,h.z-k.z)<.75){hurt(W,'dart');k.gone=1}}b.k=b.k.filter(k=>!k.gone);
  if(b.t>1.5-rage*.18){b.t=0;const dx=h.x+h.vx*.4-b.x,dy=-b.y,dz=h.z+h.vz*.4-b.z,q=hypot(dx,dy,dz),v=9;b.k.push({x:b.x,y:b.y,z:b.z,vx:dx/q*v,vy:dy/q*v,vz:dz/q*v});ev(W,'throw',b.x,b.y,b.z)}
  if(b.lt>6.5){b.lt=0;b.sd=(b.sd*1103515245+12345)&0x7fffffff;b.lit=(b.lit+1+b.sd%3)%5}
  const f=FP[b.lit];if(b.lt>1.4&&h.slam&&far(h,f[0],f[1])<1.6&&h.y<1.8){bossHit(W,b);b.lt=-.6;h.slam=0;b.sd=(b.sd*1103515245+12345)&0x7fffffff;b.lit=(b.lit+1+b.sd%3)%5}}},
vespa:{hp:3,name:'Empress Vespa',how:'Fly after her and dodge what she drops. Twirl her when she tires and drifts back.',init:()=>({hp:3,x:0,y:3,z:12,s:'flee',t:0,k:[],n:0,g:10}),step(W,b,dt){const h=W.h;h.x=clamp(h.x,-3.4,3.4);if(bossEnd(W,b,dt)){b.z=h.z+b.g;return}b.t+=dt;const rage=3-b.hp;b.g=damp(b.g,b.s==='tired'?1.7:9,b.s==='tired'?2.2:1.4,dt);b.z=h.z+b.g;
  if(b.s==='flee'){b.x=sin(W.t*(1+rage*.2))*2.4;b.y=3+sin(W.t*1.3)*1.6;if(b.t>.9-rage*.12){b.t=0;b.n++;b.k.push({x:b.x,y:b.y,z:b.z,vx:0,vz:0});ev(W,'throw',b.x,b.y,b.z);if(b.n>=7+rage*2){b.s='tired';b.n=0;b.t=0;ev(W,'puff',b.x,b.y,b.z)}}}
  else{b.x=damp(b.x,0,2,dt);b.y=damp(b.y,3,2,dt);if(b.t>4.4){b.s='flee';b.t=0}else if(hypot(h.x-b.x,h.y-b.y,h.z-b.z)<1.9&&h.tw>0){bossHit(W,b);b.s='flee';b.t=-.6;b.g=4}}
  for(const k of b.k){if(hypot(h.x-k.x,h.y+.7-k.y,h.z-k.z)<.95){hurt(W,'mine');k.gone=1}if(k.z<h.z-8)k.gone=1}b.k=b.k.filter(k=>!k.gone)}}});
