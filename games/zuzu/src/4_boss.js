// ---------- six bosses. Each keeps its whole fight in one plain object ----------
const wallIn=(W,w,z0,z1)=>{const h=W.h;h.x=clamp(h.x,-w+.5,w-.5);h.z=clamp(h.z,z0+.4,z1-.4)};
const far=(h,x,z)=>hypot(h.x-x,h.z-z);
function bossHit(W,b,why){b.hp--;b.fl=.5;ev(W,'bosshit',b.x,(b.y||0)+1.5,b.z,b.hp);if(b.hp<=0){b.out=.001;ev(W,'bossout',b.x,(b.y||0)+1,b.z);W.h.inv=99}}
const push=(W,b,k=9)=>{const h=W.h,d=max(.3,far(h,b.x,b.z));h.vx=(h.x-b.x)/d*k;h.vz=(h.z-b.z)/d*k;h.vy=max(h.vy,5);h.g=0};
function bossEnd(W,b,dt){if(b.fl>0)b.fl-=dt;if(b.out){b.out+=dt;if(b.out>2.6&&!W.done){W.done=1;ev(W,'done',0,0,0)}return true}return false}
const BOSS={
bertram:{hp:4,name:'Drum Major Bertram',how:'Jump the rings. Twirl the key on his back when he stops to puff.',init:()=>({hp:4,x:0,y:0,z:9,s:'walk',t:0,n:0,waves:[],face:PI}),step(W,b,dt){const h=W.h;wallIn(W,9,-1,14);if(bossEnd(W,b,dt))return;b.t+=dt;const rage=4-b.hp;
  for(const w of b.waves){w.r+=(6.2+rage*.7)*dt;const d=far(h,w.x,w.z);if(abs(d-w.r)<.45&&h.y<.5&&w.r>1)hurt(W,'ring')}b.waves=b.waves.filter(w=>w.r<17);
  const dx=h.x-b.x,dz=h.z-b.z,d=max(.01,hypot(dx,dz));
  if(b.s==='walk'){const v=2+rage*.45;if(d>1){b.x+=dx/d*v*dt;b.z+=dz/d*v*dt}b.face=atan2(dx,dz);if(b.t>1.9-rage*.2){b.s='pound';b.t=0;b.n=0}}
  else if(b.s==='pound'){if(b.t>.95-rage*.07){b.t=0;b.n++;b.waves.push({x:b.x,z:b.z,r:.8});ev(W,'pound',b.x,0,b.z);if(b.n>=2+rage){b.s='tired';ev(W,'puff',b.x,2,b.z)}}}
  else if(b.t>3){b.s='walk';b.t=0}
  if(d<2.2&&h.y<2.3){if(b.s==='tired'){if(h.tw>0||h.vy<0&&h.y>1.4){bossHit(W,b);push(W,b,12);b.s='walk';b.t=-.8}}else if(d<1.45)hurt(W,'boss')&&push(W,b)}}},
jolly:{hp:5,name:'Jolly Pop',how:'Jump on a firework box as he hops towards it.',init:()=>({hp:5,x:0,y:0,z:10,s:'sit',t:0,q:[0,2],to:[0,2],bx:[],nb:1.2,sd:7,daze:0}),step(W,b,dt){const h=W.h;if(bossEnd(W,b,dt))return;b.t+=dt;const rr=()=>{b.sd=(b.sd*1103515245+12345)&0x7fffffff;return b.sd/0x7fffffff},rage=5-b.hp,T=q=>[q[0]*4,q[1]*4+2],hq=[clamp(round(h.x/4),-1,1),clamp(round((h.z-2)/4),0,2)];
  if(b.daze>0){b.daze-=dt;b.t=0}
  else if(b.s==='sit'){if(b.t>.85-rage*.07){let q=[...b.q];const dx=sign(hq[0]-q[0]),dz=sign(hq[1]-q[1]);if((rr()<.68)&&(dx||dz)){if(dx&&(rr()<.5||!dz))q[0]+=dx;else q[1]+=dz}else{const o=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,c])=>[q[0]+a,q[1]+c]).filter(p=>abs(p[0])<2&&p[1]>=0&&p[1]<3);q=o[floor(rr()*o.length)]}b.to=q;b.s='hop';b.t=0;ev(W,'boing',b.x,1,b.z)}}
  else{const p=clamp(b.t/.62,0,1),a=T(b.q),c=T(b.to);b.x=lerp(a[0],c[0],p);b.z=lerp(a[1],c[1],p);b.y=sin(p*PI)*3.2;if(p>=1){b.q=b.to;b.s='sit';b.t=0;b.y=0;ev(W,'pound',b.x,0,b.z)}}
  b.nb-=dt;if(b.nb<=0&&b.bx.length<2+(rage>2)){for(let k=0;k<9;k++){const q=[floor(rr()*3)-1,floor(rr()*3)];if((q[0]===b.q[0]&&q[1]===b.q[1])||b.bx.some(c=>c.q[0]===q[0]&&c.q[1]===q[1])||(q[0]===hq[0]&&q[1]===hq[1]))continue;const p=T(q);b.bx.push({q,x:p[0],z:p[1],y:6,f:0});break}b.nb=2.1}
  for(const c of b.bx){c.y=max(0,c.y-9*dt);const d=far(h,c.x,c.z);if(c.f){c.f-=dt;if(c.f<=0){c.gone=1;ev(W,'boom',c.x,.5,c.z);if(far(h,c.x,c.z)<2.3&&h.y<2.4)hurt(W,'boom');if(hypot(b.x-c.x,b.z-c.z)<2.2&&b.y<1.6&&!(b.fl>0)){bossHit(W,b);b.daze=1.3}}}
    else if(d<1.05&&c.y<.1){if(h.tw>0||(h.vy<0&&h.y>.55)){c.f=1.35;ev(W,'fuse',c.x,0,c.z);h.vy=9.4;h.jh=1;h.spr=.3}else if(h.y<.9){const k=1.06/max(.1,d);h.x=c.x+(h.x-c.x)*k;h.z=c.z+(h.z-c.z)*k}}}
  b.bx=b.bx.filter(c=>!c.gone);if(far(h,b.x,b.z)<1.25&&abs(h.y-b.y)<1.9&&!b.daze)hurt(W,'boss')&&push(W,b)}},
grindle:{hp:5,name:'Grindle the Mole',how:'Twirl the glowing rocks back at him.',init:()=>({hp:5,x:0,y:1.6,z:12.6,s:'go',t:0,n:0,k:[],v:3}),step(W,b,dt){const h=W.h;wallIn(W,9,-1,10);if(bossEnd(W,b,dt))return;b.t+=dt;const rage=5-b.hp;b.x=6.4*sin(W.t*(.55+rage*.08));if(b.fl>0)return;
  if(b.t>1.5-rage*.16){b.t=0;b.n++;const g=b.n%3===0;b.k.push({x:b.x,y:3,z:12,gx:clamp(h.x+(b.n%2?0:h.vx*.4),-8,8),gz:clamp(h.z,1,8.5),a:0,g,x0:b.x,s:0});ev(W,'throw',b.x,3,12)}
  for(const k of b.k){if(k.s===0){k.a+=dt/1.15;const p=min(1,k.a);k.x=lerp(k.x0,k.gx,p);k.z=lerp(12,k.gz,p);k.y=lerp(3,.6,p)+sin(p*PI)*3.4;if(p>=1){k.s=1;ev(W,'thud',k.x,0,k.z)}}else if(k.s===1){k.z-=(3.2+rage*.4)*dt;k.y=.6;if(k.z<-1)k.gone=1}else{k.a+=dt/.7;const p=min(1,k.a);k.x=lerp(k.x0,b.x,p);k.z=lerp(k.z0,12.6,p);k.y=lerp(.8,2.6,p)+sin(p*PI)*1.6;if(p>=1){k.gone=1;bossHit(W,b);ev(W,'crash',k.x,k.y,k.z)}}
    if(k.s<2){const d=far(h,k.x,k.z);if(h.tw>0&&d<1.9&&k.y<2.4){if(k.g){k.s=2;k.a=0;k.x0=k.x;k.z0=k.z;ev(W,'clang',k.x,k.y,k.z)}else{k.gone=1;ev(W,'crash',k.x,k.y,k.z)}}else if(d<1&&k.y<h.y+1.2&&h.y<k.y+.5)hurt(W,'rock')&&(k.gone=1)}}
  b.k=b.k.filter(k=>!k.gone)}},
magpie:{hp:5,name:'Duchess Magpie',how:'Hide behind the furniture. Twirl her while she reloads.',init:()=>({hp:5,x:0,y:0,z:11,s:'move',t:0,n:0,k:[],px:0}),step(W,b,dt){const h=W.h;wallIn(W,8,-1,14);if(bossEnd(W,b,dt))return;b.t+=dt;const rage=5-b.hp,to=[0,-4.6,4.6,0,4.6,-4.6][b.n%6];
  if(b.s==='move'){const z=10.5;b.x=damp(b.x,to,3.2,dt);b.z=damp(b.z,z,3,dt);b.y=abs(sin(b.t*9))*.5*(b.t<1.1?1:0);if(b.t>1.5){b.s='fire';b.t=0;b.c=0;b.y=0}}
  else if(b.s==='fire'){b.c-=dt;if(b.c<=0){b.c=.17;const a=atan2(h.x-b.x,h.z-b.z)+sin(b.t*5)*.13;b.k.push({x:b.x,y:.95,z:b.z-.6,vx:sin(a)*10,vz:cos(a)*10});ev(W,'pop',b.x,1,b.z)}if(b.t>1.7+rage*.2){b.s='load';b.t=0;ev(W,'puff',b.x,2,b.z)}}
  else{b.z=damp(b.z,7.4,2.4,dt);if(b.t>2.7-rage*.12){b.s='move';b.t=0;b.n++}}
  for(const k of b.k){k.x+=k.vx*dt;k.z+=k.vz*dt;if(k.z<-1||abs(k.x)>9)k.gone=1;for(const s of W.L.st)if(s.k==='sofa'&&k.x>s.x0-.1&&k.x<s.x1+.1&&k.z>s.z0-.1&&k.z<s.z1+.1)k.gone=1;if(far(h,k.x,k.z)<.5&&h.y<1.2)hurt(W,'shot')&&(k.gone=1)}b.k=b.k.filter(k=>!k.gone);
  if(far(h,b.x,b.z)<1.9&&h.y<2.1){if(b.s==='load'&&(h.tw>0||h.vy<0&&h.y>1.1)){bossHit(W,b);push(W,b,12);b.s='move';b.t=-.4;b.n++}else if(b.s!=='load'&&far(h,b.x,b.z)<1.1)hurt(W,'boss')&&push(W,b)}}},
mercury:{hp:6,name:'Madam Mercury',how:'Bounce on a slime to reach her.',init:()=>({hp:6,x:0,y:2.6,z:13,s:'up',t:0,n:0,k:[],sl:[],big:0}),step(W,b,dt){const h=W.h;wallIn(W,8,-1,13.6);if(bossEnd(W,b,dt))return;b.t+=dt;const rage=6-b.hp;if(b.hp<=3&&!b.big){b.big=.001;b.s='grow';b.t=0;b.sl=[];ev(W,'grow',b.x,b.y,b.z)}
  if(b.big){if(b.s==='grow'){b.big=min(1,b.big+dt/1.4);b.y=damp(b.y,0,3,dt);b.z=damp(b.z,9,2,dt);if(b.t>1.6){b.s='walk';b.t=0}}else{const dx=h.x-b.x,dz=h.z-b.z,d=max(.1,hypot(dx,dz));if(b.fl<=0||!b.fl){b.x+=dx/d*1.9*dt;b.z+=dz/d*1.9*dt}b.x=clamp(b.x,-6.5,6.5);b.z=clamp(b.z,1.5,11.5)}}else b.x=4.8*0+2*sin(W.t*.9);
  const top=b.big?3.1:b.y+1.7;
  if(b.s!=='grow'&&b.t>(b.big?2.2:1.7)&&b.sl.length+b.k.length<3){b.t=0;b.n++;b.k.push({x0:b.x,z0:b.z,x:b.x,y:top,z:b.z,gx:clamp(h.x+(b.n%3-1)*3,-7,7),gz:clamp(h.z+(b.n%2?1.6:-1),.5,9.5),a:0,y0:top});ev(W,'throw',b.x,top,b.z)}
  for(const k of b.k){k.a+=dt/1.05;const p=min(1,k.a);k.x=lerp(k.x0,k.gx,p);k.z=lerp(k.z0,k.gz,p);k.y=lerp(k.y0,0,p)+sin(p*PI)*2.6;if(p>=1){k.gone=1;ev(W,'splat',k.x,0,k.z);if(far(h,k.x,k.z)<1.1&&h.y<1)hurt(W,'flask');else b.sl.push({x:k.x,z:k.z,y:0,t:-.5,l:9})}}b.k=b.k.filter(k=>!k.gone);
  for(const s of b.sl){s.t+=dt;s.l-=dt;const p=(s.t%1.3)/1.3;if(s.t>0){const dx=h.x-s.x,dz=h.z-s.z,d=max(.1,hypot(dx,dz));s.y=p<.55?sin(p/.55*PI)*1:0;if(p<.55){s.x+=dx/d*2.3*dt;s.z+=dz/d*2.3*dt}}const d=far(h,s.x,s.z);if(d<1.05&&h.y<s.y+1&&h.y+HH>s.y){if(h.vy<0&&h.y>s.y+.3){h.vy=15.2;h.jh=1;h.spr=.6;s.sq=1;s.t=0;ev(W,'spring',h.x,h.y,h.z)}else if(h.tw>0){s.l=0;ev(W,'splat',s.x,.5,s.z)}else if(s.t>0&&d<.8)hurt(W,'slime')}if(s.sq)s.sq=max(0,s.sq-dt*3)}b.sl=b.sl.filter(s=>s.l>0);
  const d=far(h,b.x,b.z),R=b.big?1.7:1.2;if(b.s!=='grow'&&!(b.fl>0)&&d<R+.5){if(h.y>top-1.1&&h.y<top+.7&&(h.vy<0||h.tw>0)){bossHit(W,b);h.vy=11;push(W,b,8);b.t=-.6}else if(h.y<top-1.1&&d<R-.1)hurt(W,'boss')&&push(W,b)}}},
thimble:{hp:8,name:'Professor Thimble',how:'Bat the gold keys back with a twirl. Dodge the grey ones.',init:()=>({hp:8,x:0,y:1.4,z:13.4,s:'fly',t:0,n:0,k:[],zap:[],zt:0}),step(W,b,dt){const h=W.h;wallIn(W,8,-1,11);if(bossEnd(W,b,dt))return;b.t+=dt;const rage=8-b.hp,ph=b.hp>5?0:b.hp>2?1:2;b.x=5.6*sin(W.t*(.7+ph*.16));b.y=1.5+.5*sin(W.t*1.7);
  if(b.t>1.05-ph*.12&&!(b.fl>0)){b.t=0;b.n++;const g=b.n%(ph?4:3)===0,a=atan2(h.x-b.x,h.z-b.z),sh=(o,g,v)=>b.k.push({x:b.x,y:b.y+.6,z:b.z-.8,vx:sin(a+o)*v,vz:cos(a+o)*v,g,d:abs((b.z-1-h.z)/max(1,cos(a+o)*-v))||1});if(g)sh(0,1,6.6);else{sh(0,0,9.5);if(ph&&b.n%2){sh(.3,0,9);sh(-.3,0,9)}}ev(W,'throw',b.x,b.y+1,b.z)}
  if(ph===2){b.zt+=dt;if(b.zt>2.6){b.zt=0;const r=floor((W.t*7.3)%3);b.zap.push({x:(r-1)*5.2,t:0})}}
  for(const z of b.zap){z.t+=dt;if(z.t>1.1&&z.t<1.75&&abs(h.x-z.x)<2.5&&h.y<1.6)hurt(W,'zap')}b.zap=b.zap.filter(z=>z.t<1.8);
  for(const k of b.k){if(k.back){k.a+=dt/.6;const p=min(1,k.a);k.x=lerp(k.x0,b.x,p);k.y=lerp(k.y0,b.y+.6,p);k.z=lerp(k.z0,b.z,p);if(p>=1){k.gone=1;bossHit(W,b)}continue}
    k.x+=k.vx*dt;k.z+=k.vz*dt;k.y=damp(k.y,.8,3.2,dt);if(k.z<-2||abs(k.x)>11)k.gone=1;const d=far(h,k.x,k.z);if(h.tw>0&&d<1.9&&k.y<h.y+2.2&&k.g){k.back=1;k.a=0;k.x0=k.x;k.y0=k.y;k.z0=k.z;ev(W,'clang',k.x,k.y,k.z)}else if(d<.75&&h.y<k.y+.35&&h.y+HH>k.y-.3)hurt(W,'key')&&(k.gone=1)}
  b.k=b.k.filter(k=>!k.gone)}}};
