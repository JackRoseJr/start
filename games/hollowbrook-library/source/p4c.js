/* ================= PART 4C: STAIRS (switchback flights between every Hollowbrook floor) =================
   Produced by Jack Orville Rose Jr. Four straight flights side by side, joined by landings. Square edges only.
   Height is a pure function of position (no hidden state), so it cannot glitch. */
const SP={cool:0,hint:0,last:-1};
const spHeight=f=>(f.o&&f.o.H)||9;
const towerFlors=FLRS.filter(i=>FLR[i]&&FLR[i].box);
const TWH=3.4,LB_W=1.55,RUN0=1.6,RUNF=-2.3,NEAR_B=2.5,SG={};
MAT.led=basic({color:0xffd9a0});MAT.ledR=basic({color:0xff3a2a});MAT.glow=basic({color:0xbfe0ff});MAT.runner=lam(0x7a1f1f);
const OAKT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#8a5a30';g.fillRect(0,0,w,h);const R=rng(4);for(let i=0;i<46;i++){g.fillStyle=`rgba(${60+R()*50|0},${30+R()*30|0},10,${.15+R()*.25})`;g.fillRect(0,R()*h,w,1+R()*2)}g.fillStyle='rgba(30,16,6,.5)';g.fillRect(0,0,w,3);g.fillRect(0,h-3,w,3)});
MAT.oak=new THREE.MeshLambertMaterial({map:OAKT});
const FLRT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#b8b0a0';g.fillRect(0,0,w,h);g.fillStyle='#9a9284';g.fillRect(0,0,64,64);g.fillRect(64,64,64,64);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,63,w,2);g.fillRect(63,0,2,h)});
MAT.tile=new THREE.MeshLambertMaterial({map:FLRT});
function towerLabel(f){const i=FLRS.indexOf(f.id);return i<FLRS.length-1?'Up to Floor '+FLBL(FLRS[i+1]):'Top of the building'}
const sgOf=f=>{const id=f.id;if(SG[id])return SG[id];const H=spHeight(f),h4=H/4,n=Math.max(10,Math.round(h4/.176)),T=TWF[id],A=[Math.round(Math.cos(T.doorA)),Math.round(Math.sin(T.doorA))],Bv=[-A[1],A[0]];
 return SG[id]={H,h4,n,rise:h4/n,run:(RUN0-RUNF)/n,cx:T.x,cz:T.z,A,Bv}};
const toL=(id,x,z)=>{const s=SG[id],dx=x-s.cx,dz=z-s.cz;return[dx*s.A[0]+dz*s.A[1],dx*s.Bv[0]+dz*s.Bv[1]]};
const toW=(id,a,b)=>{const s=SG[id];return[s.cx+a*s.A[0]+b*s.Bv[0],s.cz+a*s.A[1]+b*s.Bv[1]]};
function stairH(id,a,b){const s=SG[id];if(a<-TWH||a>TWH||b<-TWH||b>TWH)return null;
 const lane=Math.max(0,Math.min(3,Math.floor((b+LB_W*2)/LB_W)));
 if(a<RUNF)return b<0?s.h4:s.h4*3;
 if(a>RUN0){if(a>NEAR_B)return 0;return lane===0?0:lane===3?s.H:s.h4*2}
 const k=lane%2===0?Math.floor((RUN0-a)/s.run):Math.floor((a-RUNF)/s.run),kk=Math.max(0,Math.min(s.n-1,k));return lane*s.h4+(kk+1)*s.rise}
function buildTower(f){const id=f.id,S=sgOf(f),{H,h4,n,rise,run,cx,cz,A,Bv}=S,wallCol=(f.o&&f.o.wall)||0x4a423a,alongX=Math.abs(A[0])>.5,ii=FLRS.indexOf(id),nf=FLRS[ii+1],pf=FLRS[ii-1];
 const W=(a,b)=>toW(id,a,b);
 const LBx=(m,a,y,b,la,hy,lb)=>{const [x,z]=W(a,b);f.box(m,x,y,z,alongX?la:lb,hy,alongX?lb:la,0)};
 const CB=(a,b,la,lb)=>{const [x,z]=W(a,b);f.colBox(x,z,alongX?la:lb,alongX?lb:la)};
 const LP=(w,h,mat,a,y,b,fa,fb)=>{const [x,z]=W(a,b),fx=fa*A[0]+fb*Bv[0],fz=fa*A[1]+fb*Bv[1];return f.plane(w,h,mat,x,y,z,Math.atan2(fx,fz),0)};
 const LF=(w,h,mat,a,y,b)=>{const [x,z]=W(a,b);return f.plane(w,h,mat,x,y,z,0,-Math.PI/2)};
 const rail=(m,a0,y0,a1,y1,b,t=.05,hh=.06)=>{const [x0,z0]=W(a0,b),[x1,z1]=W(a1,b),dx=x1-x0,dz=z1-z0,dy=y1-y0,hor=Math.hypot(dx,dz),L=Math.hypot(hor,dy);const mesh=new THREE.Mesh(new THREE.BoxGeometry(L,hh,t),m);mesh.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);mesh.rotation.order='YXZ';mesh.rotation.set(0,Math.atan2(-dz,dx),Math.atan2(dy,hor));f.g.add(mesh)};
 /* ----- shell ----- */
 const wl=(a,b,la,lb,y0,y1)=>{LBx(wallCol,a,(y0+y1)/2,b,la,y1-y0,lb)};
 wl(-TWH-.1,0,.2,7.2,0,H);CB(-TWH-.1,0,.2,7.2);
 [-1,1].forEach(sd=>{const b=sd*(TWH+.1);wl(-.55,b,6.1,.2,0,H);CB(-.55,b,6.1,.2);wl(3.5,b,.2,.2,0,H);CB(3.5,b,.2,.2);wl(2.95,b,.9,.2,2.4,H);LBx('brass',2.95,2.4,b,.96,.12,.26)});
 [[-3.6,-1],[1,3.6]].forEach(([b0,b1])=>{wl(TWH+.1,(b0+b1)/2,.2,b1-b0,0,H);CB(TWH+.1,(b0+b1)/2,.2,b1-b0)});
 wl(TWH+.1,0,.2,2,2.6,H);LBx('brass',TWH+.1,2.6,0,.26,.14,2.3);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([p,q])=>LBx('brass',p*TWH,H/2,q*TWH,.3,H,.3));
 LBx(wallCol,0,H-.04,0,7.2,.08,7.2);LBx('trim',0,H-.12,0,6.8,.12,6.8);
 /* ----- wainscot, skirting, crown on the inside ----- */
 [[-TWH+.03,0,.06,6.8],[-.45,-TWH+.03,5.9,.06],[-.45,TWH-.03,5.9,.06]].forEach(([a,b,la,lb])=>{LBx('woodD',a,.55,b,la,1.1,lb);LBx('brass',a,1.12,b,la+(la>.2?0:.02),.04,lb+(lb>.2?0:.02));LBx('woodL',a,.09,b,la+.03,.18,lb+.03);LBx('trim',a,H-.3,b,la+.05,.2,lb+.05)});
 /* ----- floor + landings ----- */
 LBx('tile',0,.01,0,6.8,.02,6.8);
 LBx('tile',(NEAR_B+TWH)/2,.02,0,TWH-NEAR_B,.04,6.8);LBx('brass',NEAR_B+.04,.045,0,.05,.01,6.8);
 const lnd=(a0,a1,b0,b1,h)=>{LBx('woodL',(a0+a1)/2,h/2,(b0+b1)/2,a1-a0,h,b1-b0);LBx('oak',(a0+a1)/2,h+.012,(b0+b1)/2,a1-a0,.024,b1-b0);LBx('brass',(a0+a1)/2,h+.026,(b0+b1)/2,a1-a0-.04,.004,.04)};
 lnd(-TWH,RUNF,-LB_W*2,0,h4);lnd(-TWH,RUNF,0,LB_W*2,h4*3);lnd(RUN0,NEAR_B,-LB_W,LB_W,h4*2);lnd(RUN0,NEAR_B,LB_W,LB_W*2,H);
 /* ----- steps ----- */
 for(let fl=0;fl<4;fl++){const bc=-LB_W*1.5+fl*LB_W;for(let k=0;k<n;k++){const top=fl*h4+(k+1)*rise,a=fl%2===0?RUN0-(k+.5)*run:RUNF+(k+.5)*run,sa=fl%2===0?1:-1;/* sa: +1 means the step's low side is at +a */
   LBx(0xe6e0d0,a,top/2,bc,run,top,LB_W-.02);
   LBx('oak',a-sa*.012,top+.018,bc,run+.03,.036,LB_W-.02);
   LBx(0x2a2a2c,a+sa*(run/2-.02),top+.038,bc,.03,.006,LB_W-.14);
   LBx('brass',a+sa*(run/2+.008),top+.03,bc,.014,.03,LB_W-.1)}}
 /* ----- dividing rails: one per lane side, following its own slope ----- */
 for(let fl=0;fl<4;fl++){const bc=-LB_W*1.5+fl*LB_W,up=fl%2===0,aS=up?RUN0:RUNF,aE=up?RUNF:RUN0;
  [-1,1].forEach(sd=>{const b=bc+sd*(LB_W/2-.05),y0=fl*h4,y1=(fl+1)*h4;rail(MAT.woodL,aS,y0+.95,aE,y1+.95,b,.05,.06);rail(MAT.brass,aS,y0+.88,aE,y1+.88,b,.025,.025);
   for(let k=0;k<n;k+=1){const top=fl*h4+(k+1)*rise,a=up?RUN0-(k+.5)*run:RUNF+(k+.5)*run;LBx('brass',a,top+.45,b,.024,.88,.024)}
   const ea=aE,sea=y1;LBx('woodD',aS,y0+.5,b,.1,1.0,.1);LBx('woodD',aE,y1+.5,b,.1,1.0,.1);LBx('brass',aS,y0+1.03,b,.12,.03,.12);LBx('brass',aE,y1+1.03,b,.12,.03,.12)})}
 /* barriers so nobody can step onto a landing from the wrong level */
 CB(NEAR_B+.04,.775,.1,4.65);CB(.1,-LB_W,4.8,.1);CB(.1,LB_W,4.8,.1);CB(-.9,0,5.0,.1);
 /* ----- markings for each level ----- */
 const num=(t,s,w=512,h=256,bg='#0e3b2a',fg='#fff')=>canvasTex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle='#d9b45f';g.fillRect(0,0,w,8);g.fillRect(0,h-8,w,8);g.fillStyle=fg;g.font='800 118px Figtree,Arial,sans-serif';g.textAlign='center';g.fillText(t,w/2,h*.56);g.fillStyle='#e8d8a8';g.font='700 40px Figtree,Arial,sans-serif';g.fillText(s,w/2,h*.86)});
 const cn=FNAME[id].replace(/^[^·]*· /,''),nn=nf!==undefined?FNAME[nf].replace(/^[^·]*· /,''):'',pn=pf!==undefined?FNAME[pf].replace(/^[^·]*· /,''):'';
 LP(2.3,1.15,basic({map:num('FLOOR '+FLBL(id),cn.slice(0,24))}),TWH-.02,2.55,-2.2,-1,0);
 LP(1.8,.5,basic({map:elTxt('▲ UP TO '+(nf!==undefined?FLBL(nf):'—'),512,128,'#0e5a2a','#fff',48)}),TWH-.02,1.55,-2.2,-1,0);
 if(nf!==undefined){LP(2.3,1.15,basic({map:num('FLOOR '+FLBL(nf),nn.slice(0,24),512,256,'#7a1f2a')}),TWH-.02,H-1.15,2.325,-1,0);LP(2.2,.4,basic({map:elTxt('TOP LANDING · EXIT TO FLOOR '+FLBL(nf),640,100,'#1a1410','#ecd18c',34)}),TWH-.02,H-1.95,2.325,-1,0)}
 else LP(2.3,.9,basic({map:num('TOP FLOOR','Highest level',512,256,'#7a1f2a')}),TWH-.02,H-1.15,2.325,-1,0);
 LP(2.4,.5,basic({map:elTxt('HALFWAY  ·  '+(h4*2).toFixed(1)+' m above Floor '+FLBL(id),640,100,'#1a1410','#ecd18c',32)}),TWH-.02,h4*2+1.7,0,-1,0);
 [[h4,-1.55,'LANDING 1 OF 3'],[h4*3,1.55,'LANDING 3 OF 3']].forEach(([y,b,t])=>LP(2.6,.5,basic({map:elTxt(t+'  ·  '+y.toFixed(1)+' m',640,100,'#1a1410','#ecd18c',32)}),-TWH+.02,y+1.7,b,1,0));
 LP(2.6,.5,basic({map:elTxt('FLOOR '+FLBL(id)+' LEVEL  ·  0.0 m',640,100,'#1a1410','#ecd18c',32)}),-TWH+.02,.9,0,1,0);
 for(let m=1;m<=Math.floor(H);m++){LBx('brass',-TWH+.04,m,-3.3,.03,.03,.5);LBx('brass',-TWH+.04,m,3.3,.03,.03,.5);LP(.5,.2,basic({map:elTxt('+'+m+' m',128,48,'#14110e','#d9b45f',26)}),-TWH+.03,m+.15,-3.3,1,0);LP(.5,.2,basic({map:elTxt('+'+m+' m',128,48,'#14110e','#d9b45f',26)}),-TWH+.03,m+.15,3.3,1,0)}
 /* ----- DOWN pad and vestibule ----- */
 if(pf!==undefined){LF(1.3,1.3,basic({color:0x6a3a10}),2.95,.03,1.9);LF(1.1,1.1,basic({map:elTxt('DOWN',128,128,'#ffb347','#1a1410',34)}),2.95,.035,1.9);LP(1.9,.8,basic({map:num('▼ DOWN','to Floor '+FLBL(pf),512,200,'#6a3a10')}),TWH-.02,2.1,1.9,-1,0)}
 LBx('runner',3.0,.04,-1.0,.9,.02,.01);LF(1.8,1.2,basic({color:0x3a2412}),2.95,.035,0);
 /* ----- windows / lights / extras ----- */
 const [lx,lz]=W(0,0);[.4,.28,.5,.72].forEach(k=>f.light(lx,Math.min(H-.8,k*H+1.5),lz,0xffe2b0,.55,10));
 [[-3.0,-2.6,H-.5],[-3.0,2.6,H-.5],[1.0,-3.0,H-.5],[1.0,3.0,H-.5]].forEach(([a,b,y])=>{LBx('brass',a,y,b,.5,.04,.5);LBx('led',a,y-.03,b,.42,.02,.42)});
 LP(.7,.24,basic({map:elTxt('EXIT ›',256,80,'#0e5a2a','#fff',34)}),TWH-.02,2.9,-3.0,-1,0);
 LBx(0xb02020,TWH-.15,1.35,-3.2,.3,.6,.14);LP(.2,.34,basic({map:elTxt('FIRE',96,160,'#d03030','#fff',28)}),TWH-.04,1.5,-3.2,-1,0);
 LBx('trim',TWH-.04,2.1,1.1,.04,.5,.5);LP(.4,.4,basic({map:elTxt('NO',96,96,'#8a1a1a','#fff',34)}),TWH-.05,2.1,1.1,-1,0);
 f.flush();
 /* ----- outside ----- */
 const sgn=basic({map:signTex('STAIRS',towerLabel(f))});
 const ms=LP(2.2,.55,sgn,TWH+.22,3.2,0,1,0);
 [[0,-TWH-.22,0,-1],[0,TWH+.22,0,1]].forEach(([a,b,fa,fb])=>LP(2.2,.55,sgn,a,3.2,b,fa,fb));LP(2.2,.55,sgn,-TWH-.22,3.2,0,-1,0);
 LP(1.0,1.0,basic({map:num(FLBL(id),'',256,256,'#0e3b2a')}),TWH+.23,1.7,2.4,1,0);
 LBx('woodD',TWH+.15,.5,0,.1,1.0,7.4);LBx('brass',TWH+.15,1.02,0,.12,.04,7.4);LBx('brass',TWH+.12,2.62,0,.14,.04,2.4);
 f.flush();
 /* ----- collision-free walking height ----- */
 const old=f.gy;f.gy=(x,z)=>{const [a,b]=toL(id,x,z),h=stairH(id,a,b);return h===null?(old?old(x,z):0):h};
 f.upd.push(dt=>spUpdate(f,dt));f.inTower=(x,z)=>{const [a,b]=toL(id,x,z);return a>-TWH&&a<TWH&&b>-TWH&&b<TWH}}
const sphud=document.createElement('div');sphud.id='sphud';sphud.innerHTML='<b id="sph1"></b><span id="sph2"></span><div id="sphb"><i id="sphf"></i></div>';document.body.appendChild(sphud);
(function(){const st=document.createElement('style');st.textContent='#sphud{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);z-index:50;display:none;background:rgba(0,0,0,.74);color:#fff;border:1px solid #3a3a3e;padding:8px 16px;font:600 14px Figtree,Arial,sans-serif;text-align:center;min-width:240px;pointer-events:none}#sphud.on{display:block}#sphud b{display:block;font-size:16px}#sphud span{color:#8e8e93;font-size:12px}#sphb{height:4px;background:#2c2c2e;margin-top:6px}#sphb i{display:block;height:100%;background:#ffb347;width:0}';document.head.appendChild(st)})();
function spUpdate(f,dt){const id=f.id;if(P.ride||P.seat||!SG[id]){sphud.classList.remove('on');return}SP.cool=Math.max(0,SP.cool-dt);
 if(!f.inTower(P.x,P.z)){sphud.classList.remove('on');SP.last=-1;return}
 const S=SG[id],[a,b]=toL(id,P.x,P.z),h=f.gy(P.x,P.z),i=FLRS.indexOf(id),on=h>.05&&!panelKind;
 sphud.classList.toggle('on',on);
 if(on){const st=Math.min(S.n*4,Math.max(1,Math.round(h/S.rise)));$('#sph1').textContent=`Floor ${FLBL(id)} → ${i<FLRS.length-1?'Floor '+FLBL(FLRS[i+1]):'top'}  ·  step ${st} of ${S.n*4}`;$('#sph2').textContent=`${h.toFixed(1)} m above Floor ${FLBL(id)} · ${Math.round(h/S.H*100)}%`;$('#sphf').style.width=(h/S.H*100)+'%';
  const k=Math.round(h/S.rise);if(k!==SP.last){if(SP.last>=0){tone(150+(k%2)*35,.06,'triangle',.07);noiseB(.05,700,.09,1,'bandpass');if(k%S.n===0)tone(988,.14,'sine',.08)}SP.last=k}}
 if(!SP.hint&&b<-.5){SP.hint=1;toast('Stairs: climb four flights. Step on the DOWN pad by the door to go down.',5)}
 if(SP.cool<=0){if(h>=S.H-.7&&i<FLRS.length-1)spGo(FLRS[i+1],1);else if(i>0&&a>2.55&&b>1.3&&b<2.55&&h<.05)spGo(FLRS[i-1],-1)}}
function spGo(id,dir){SP.cool=1.2;const f=FLR[id],S=SG[id],fd=$('#fade');fd.style.opacity=.9;
 FLR[P.floor].g.visible=false;P.floor=id;f.g.visible=true;setEnv(id);clearGuide();
 const [x,z]=dir>0?toW(id,2.1,-2.325):toW(id,S.run*0+(-2.3+(S.n-5.5)*S.run),2.325);P.x=x;P.z=z;P.yaw=Math.atan2(S.A[0],S.A[1]);P.pitch=0;P.gyS=dir>0?0:S.H-5*S.rise;SP.last=-1;
 sfx.click();noiseB(.25,500,.15);setTimeout(()=>{fd.style.opacity=0},160);toast(FNAME[id],2.5)}
towerFlors.forEach(i=>buildTower(FLR[i]));
const SPIRAL_STEPS=towerFlors.reduce((s,i)=>s+SG[i].n*4,0);
