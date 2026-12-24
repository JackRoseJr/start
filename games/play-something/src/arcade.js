/* Realistic pictures for the arcade games. Rules, scoring and controls stay in each game;
   this only replaces what is painted on the canvas. If the pictures in real/ cannot be
   loaded, the game keeps its original drawing. */
(function(){
if(window.__realA)return;window.__realA=1;
var ok=false;try{ok=typeof A!=='undefined'&&!!A&&!!A.sfx&&!!A.win&&!!A.g}catch(e){}
if(!ok)return;
var D=document,cur=window.__cur||GKEY,MAP=__ATLAS__,m=MAP[cur];if(!m)return;
var IMG=null,SHD=null,TX={},BG={},LY={},c=null,PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min,flo=Math.floor;
var F='"DM Sans",system-ui,sans-serif';
function img(n,cb){var i=new Image(),t=0;i.decoding='async';i.onload=function(){cb(i)};i.onerror=function(){if(t++<2)setTimeout(function(){i.src='real/'+n+'.webp?r='+t},900*t)};i.src='real/'+n+'.webp'}
function cnv(w,h){var k=D.createElement('canvas');k.width=max(1,Math.ceil(w));k.height=max(1,Math.ceil(h));return k}
/* sprite: name, centre x, centre y, width of the full frame, flip, turn, alpha, squash */
function S(n,x,y,w,f,r,a,sy){var q=m[n];if(!q)return;var k=w/q[6],p=f||r||sy;
 if(a!==undefined&&a<1){if(a<=0)return;c.save();c.globalAlpha*=a}
 if(p){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(f?-1:1,sy||1);c.drawImage(IMG,q[0],q[1],q[2],q[3],(q[4]-q[6]/2)*k,(q[5]-q[7]/2)*k,q[2]*k,q[3]*k);c.restore()}
 else c.drawImage(IMG,q[0],q[1],q[2],q[3],x+(q[4]-q[6]/2)*k,y+(q[5]-q[7]/2)*k,q[2]*k,q[3]*k);
 if(a!==undefined&&a<1)c.restore()}
/* soft shadow of the same sprite */
function Z(n,x,y,w,a,f,r,sy){var q=m[n];if(!q||!SHD)return;var k=w/q[6];c.save();c.globalAlpha*=a===undefined?.45:a;c.translate(x,y);if(r)c.rotate(r);c.scale(f?-1:1,sy||1);c.drawImage(SHD,q[0]/4-1,q[1]/4-1,q[2]/4+2,q[3]/4+2,(q[4]-q[6]/2-4)*k,(q[5]-q[7]/2-4)*k,(q[2]+8)*k,(q[3]+8)*k);c.restore()}
/* stretchable bar: ends keep their shape */
function bar(n,x,y,w,h,cap){var q=m[n];if(!q)return;cap=min(cap||q[3],q[2]/3);var s=h/q[3],cw=min(cap*s,w/2);c.drawImage(IMG,q[0],q[1],cap,q[3],x,y,cw,h);c.drawImage(IMG,q[0]+cap,q[1],q[2]-2*cap,q[3],x+cw-.2,y,w-2*cw+.4,h);c.drawImage(IMG,q[0]+q[2]-cap,q[1],cap,q[3],x+w-cw,y,cw,h)}
var GL={};
function glow(col){if(GL[col])return GL[col];var k=cnv(64,64),x=k.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.18,col);g.addColorStop(.5,col);g.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=1;x.fillStyle=g;x.fillRect(0,0,64,64);x.globalCompositeOperation='destination-in';g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.3,'rgba(0,0,0,.42)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return GL[col]=k}
function lit(x,y,w,h,col,a){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a===undefined?1:max(0,min(1,a));c.drawImage(glow(col),x-w/2,y-h/2,w,h);c.restore()}
function pat(g,n,s,ox,oy){var i=TX[n];if(!i)return '#555';var p=g.createPattern(i,'repeat');try{p.setTransform(new DOMMatrix([s,0,0,s,ox||0,oy||0]))}catch(e){}return p}
/* a still layer painted once at screen resolution */
function layer(n,key,w,h,fn,x,y,k0){var s=A.scale*A.dpr*(k0||1),k=key+'|'+s.toFixed(3),o=LY[n];if(!o||o.k!==k){var v=cnv(w*s,h*s),g=v.getContext('2d');g.scale(s,s);g.imageSmoothingQuality='high';fn(g);o=LY[n]={k:k,v:v}}c.drawImage(o.v,x||0,y||0,w,h)}
function cover(i,w,h,dy,x0){if(!i)return;var k=max(w/i.width,h/i.height),sw=w/k,sh=h/k;c.drawImage(i,(i.width-sw)*(x0===undefined?.5:x0),max(0,min(i.height-sh,(i.height-sh)*(dy===undefined?.5:dy))),sw,sh,0,0,w,h)}
function rrp(g,x,y,w,h,r){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)}
function tx(s,x,y,sz,col,al,wt,sh){c.font=(wt||700)+' '+sz+'px '+F;c.textAlign=al||'center';if(sh!==0){c.fillStyle='rgba(0,0,0,.55)';c.fillText(s,x,y+sz*.07)}c.fillStyle=col||'#fff';c.fillText(s,x,y)}
function shade(g,x,y,w,h,a,b,v){var q=v?g.createLinearGradient(0,y,0,y+h):g.createLinearGradient(x,0,x+w,0);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(x,y,w,h)}
function plate(x,y,w,h,r){c.fillStyle='rgba(12,14,20,.62)';rrp(c,x,y,w,h,r===undefined?6:r);c.fill();c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=.8;c.stroke()}
function boom(x,y,sz,p){var f=max(0,min(15,flo(p*16))),q=m._boom;if(!q)return;var u=q[2]/4;c.drawImage(IMG,q[0]+(f%4)*u,q[1]+flo(f/4)*u,u,u,x-sz/2,y-sz/2,sz,sz)}
function orb(x,y,col,t){Z('orb_'+col,x+1.5,y+3,20,.5);S('orb_'+col,x,y,20);if(t)tx(t,x,y+3.8,10.5,'#fff','center',800)}
var P={};

/* ---------------- Star Invaders ---------------- */
P.invade={bg:['space1','space2','planet'],draw:function(){var z=flo((A.level-1)/10)%2,s=IS.ship,H=H0;
 cover(BG[z?'space2':'space1'],W0,H,.5+.5*sin(A.t*.02),.5);IS.stars.forEach(function(q,i){if(i%3)return;var a=.25+.35*sin(A.t*q[2]+q[0]);if(a>0)lit(q[0],q[1],7,7,'#bcd4ff',a)});
 if(BG.planet)c.drawImage(BG.planet,-10,H-92,W0+20,92);
 var f=flo(A.t*2)%2;
 IS.al.forEach(function(a){if(!a.alive)return;var n='inv'+a.t%3+(f?'b':'a'),y=a.y+7+sin(A.t*3+a.x*.05)*.8;S(n,a.x+12,y,36);if(a.hp>1){c.strokeStyle='rgba(160,215,255,.75)';c.lineWidth=1.4;c.beginPath();c.ellipse(a.x+12,y,17,12,0,0,7);c.stroke();lit(a.x+12,y,44,32,'#4a9cff',.3)}});
 IS.div.forEach(function(d){S('inv'+d.t%3+(flo(A.t*8)%2?'b':'a'),d.x+12,d.y+7,38,0,sin(d.ph*5)*.35);lit(d.x+12,d.y-6,16,30,'#ff8a3a',.7)});
 if(IS.boss){var B=IS.boss,bx=B.x+B.w/2,by=B.y+B.h/2;lit(bx,by+14,150,90,'#b04aff',.28+.12*sin(A.t*4));S('boss',bx,by+4+sin(A.t*2)*2,118);plate(B.x-4,B.y-20,B.w+8,8,4);var g=c.createLinearGradient(B.x,0,B.x+B.w,0);g.addColorStop(0,'#ff3a4a');g.addColorStop(1,'#ffb04a');c.fillStyle=g;rrp(c,B.x-2,B.y-18,(B.w+4)*max(0,B.hp/B.max),4,2);c.fill()}
 if(IS.ufo){lit(IS.ufo.x+15,24,60,34,'#ff5ad0',.35);S('ufo',IS.ufo.x+15,22+sin(A.t*6),42)}
 var q=m.bunker;if(q){var k=q[6]/48.8;IS.shields.forEach(function(h){var bi=flo((h.x-36)/84),ix=h.x-36-bi*84,iy=h.y-380,sx=(ix+.4)*k-q[4],sy=iy*k+(q[7]-32*k)/2-q[5],x=sx,w=8*k,hh=8*k,dx=h.x,dw=8,y=sy,dy=h.y,dh=8.3;if(x<0){dx-=x/k;dw+=x/k;w+=x;x=0}if(y<0){dy-=y/k;dh+=y/k;hh+=y;y=0}w=min(w,q[2]-x);hh=min(hh,q[3]-y);if(w<=0||hh<=0)return;c.drawImage(IMG,q[0]+x,q[1]+y,w,hh,dx,dy,w/k+.3,hh/k+.3);
   if(h.hp<3){c.fillStyle='rgba(10,8,6,'+(h.hp<2?.5:.22)+')';c.fillRect(h.x,h.y,8.2,8.2);c.strokeStyle='rgba(0,0,0,.75)';c.lineWidth=.9;c.beginPath();var e=(h.x*7+h.y*3)%5;c.moveTo(h.x+e,h.y);c.lineTo(h.x+3+e*.4,h.y+3.6);c.lineTo(h.x+e+2,h.y+8);if(h.hp<2){c.moveTo(h.x,h.y+5-e*.5);c.lineTo(h.x+4,h.y+4);c.lineTo(h.x+8,h.y+2+e*.6)}c.stroke()}})}
 IS.bul.forEach(function(b){lit(b.x,b.y+4,12,30,'#4ab8ff',.95);c.fillStyle='#f2fbff';rrp(c,b.x-1,b.y-2,2,12,1);c.fill()});
 IS.ab.forEach(function(b){lit(b.x,b.y+2,19,26,'#ff5a2a',.95);c.fillStyle='#fff1d0';c.beginPath();c.ellipse(b.x,b.y+5,1.7,3.6,0,0,7);c.fill()});
 if(!(s.inv>0&&flo(A.t*14)%2)){var fl=.75+.25*sin(A.t*40);lit(s.x-4.6,H-20,10,22*fl,'#5ac0ff',.9);lit(s.x+4.6,H-20,10,22*fl,'#5ac0ff',.9);S('ship',s.x,H-40,42,0,max(-.22,min(.22,(s.tx-s.x)*.012)))}
 if(IS.buff.shield){c.save();c.globalCompositeOperation='lighter';var g2=c.createRadialGradient(s.x,H-40,14,s.x,H-40,27);g2.addColorStop(0,'rgba(80,255,200,0)');g2.addColorStop(.85,'rgba(110,255,215,.42)');g2.addColorStop(1,'rgba(110,255,215,0)');c.fillStyle=g2;c.beginPath();c.arc(s.x,H-40,27,0,7);c.fill();c.restore()}
 IS.pu.forEach(function(u){orb(u.x,u.y,{rapid:'yellow',spread:'blue',shield:'green',life:'red'}[u.k],PUL[u.k])});
 IS.exp.forEach(function(e){lit(e.x,e.y,80,80,'#ff9a3a',e.t*1.6);boom(e.x,e.y,58,1-e.t/.4)})}};

/* ---------------- Rock Blaster ---------------- */
P.rocks={bg:['space2'],draw:function(){cover(BG.space2,W0,H0,.5+.5*sin(A.t*.015),.5+.5*cos(A.t*.012));
 for(var i=0;i<14;i++){var a=.2+.3*sin(i*1.7+A.t);if(a>0)lit((i*97)%W0,(i*61)%H0,7,7,'#cfe0ff',a)}
 RK.rocks.forEach(function(r){var v=r.vs.length%3,p=((r.a/TAU)%1+1)%1*12,k=flo(p),fr=p-k,w=r.r*3;S('rock'+v+'_'+k%12,r.x,r.y,w);S('rock'+v+'_'+(k+1)%12,r.x,r.y,w,0,0,fr);if(r.hp>1){lit(r.x,r.y,w*1.15,w*1.15,'#ffb52a',.35)}});
 RK.bul.forEach(function(b){lit(b.x,b.y,15,15,'#5af0a0',1);c.fillStyle='#fff';c.beginPath();c.arc(b.x,b.y,1.5,0,7);c.fill()});RK.ub.forEach(function(b){lit(b.x,b.y,20,20,'#ff4a2a',1);c.fillStyle='#fff0d8';c.beginPath();c.arc(b.x,b.y,2,0,7);c.fill()});
 if(RK.ufo){lit(RK.ufo.x,RK.ufo.y+3,50,30,'#ff5ad0',.35);S('ufo',RK.ufo.x,RK.ufo.y,36)}
 RK.pu.forEach(function(q){orb(q.x,q.y,q.k==='R'?'yellow':'blue',q.k)});
 var s=RK.ship;if(!(s.inv>0&&flo(A.t*12)%2)){if(A.inp.b){var fl=14+Math.random()*7;c.save();c.translate(s.x,s.y);c.rotate(s.a);lit(-12,0,fl*1.8,10,'#ff8a2a',1);lit(-10,0,12,6,'#fff0b0',.9);c.restore()}S('rship',s.x,s.y,33,0,s.a+PI/2)}
 if(RK.shield>0){c.save();c.globalCompositeOperation='lighter';var g=c.createRadialGradient(s.x,s.y,8,s.x,s.y,20);g.addColorStop(0,'rgba(60,180,255,0)');g.addColorStop(.85,'rgba(90,200,255,'+(.4+.15*sin(A.t*12))+')');g.addColorStop(1,'rgba(90,200,255,0)');c.fillStyle=g;c.beginPath();c.arc(s.x,s.y,20,0,7);c.fill();c.restore()}
 if(RK.rapid>0){c.fillStyle='#ffd166';c.fillRect(0,H0-3,W0*RK.rapid/9,3)}}};

/* ---------------- Hop Across ---------------- */
P.hop={tex:['grass','asphalt','water','glint','rock'],draw:function(){var p=HS.p||lvp(1),n=p.night,T=A.t,W=W0,sx=[1,3.5,6,8.5,11];
 /* river */
 c.fillStyle=pat(c,'water',.42,T*9,sin(T*.5)*2);c.fillRect(0,0,W,6*C+2);c.save();c.globalAlpha=.55;c.globalCompositeOperation='screen';c.fillStyle=pat(c,'glint',.36,-T*13,cos(T*.4)*3);c.fillRect(0,0,W,6*C);c.restore();
 shade(c,0,0,W,C*1.9,'rgba(2,16,22,.6)','rgba(2,16,22,0)',1);
 layer('land','hop',W,H0+8,function(g){var r=A.rnd(5);
  function turf(y,h){g.fillStyle=pat(g,'grass',.2);g.fillRect(0,y,W,h);for(var i=0;i<46;i++){g.fillStyle=r()<.5?'rgba(30,60,8,.16)':'rgba(190,220,90,.1)';g.beginPath();g.ellipse(r()*W,y+r()*h,6+r()*16,2+r()*4,0,0,7);g.fill()}}
  function edge(y,dn){/* ragged bank where the turf meets the water */for(var x=0;x<W;x+=3){var h=2+r()*3;g.fillStyle='rgba(44,32,18,.95)';g.beginPath();g.ellipse(x,y+(dn?1:-1),3.4,h,0,0,7);g.fill()}for(var x2=0;x2<W;x2+=2.4){g.strokeStyle='hsl('+(76+r()*22)+',52%,'+(20+r()*20)+'%)';g.lineWidth=.9;g.beginPath();g.moveTo(x2,y+(dn?-2:2));g.quadraticCurveTo(x2+r()*2-1,y,x2+r()*4-2,y+(dn?3+r()*2:-3-r()*3));g.stroke()}}
  /* far bank with five inlets */
  g.save();g.beginPath();g.rect(0,0,W,C-1);sx.forEach(function(s){rrpAdd(g,(s-.72)*C,-6,1.44*C,C+4,9)});g.clip('evenodd');turf(0,C);g.restore();
  g.save();g.globalCompositeOperation='destination-over';g.restore();
  var gx=0;sx.concat([13.6]).forEach(function(s){var a=(s-.72)*C;for(var x=gx;x<a;x+=2.4){g.strokeStyle='hsl('+(76+r()*22)+',50%,'+(20+r()*18)+'%)';g.lineWidth=.9;g.beginPath();g.moveTo(x,C-3);g.lineTo(x+r()*3-1.5,C+2+r()*2.5);g.stroke()}gx=(s+.72)*C});
  turf(6*C,C);edge(6*C,0);turf(12*C,2*C+10);
  /* road */
  g.fillStyle=pat(g,'asphalt',.24);g.fillRect(0,7*C,W,5*C);g.fillStyle='rgba(255,255,255,.05)';g.fillRect(0,7*C,W,5*C);
  for(var l=0;l<5;l++){var y=(7+l)*C+C/2;[-6,6].forEach(function(o){shade(g,0,y+o-4,W,4,'rgba(0,0,0,0)','rgba(0,0,0,.16)',1);shade(g,0,y+o,W,4,'rgba(0,0,0,.16)','rgba(0,0,0,0)',1)})}
  for(var q=0;q<9;q++){g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(r()*W,7*C+r()*5*C,3+r()*7,1.5+r()*3,r()*3,0,7);g.fill()}
  for(var rr=8;rr<=11;rr++)for(var x3=0;x3<COLS;x3+=2){g.fillStyle='rgba(238,236,222,.82)';g.fillRect(x3*C+4,rr*C-1.3,C-8,2.6);for(var z=0;z<7;z++){g.fillStyle='rgba(50,50,54,.5)';g.fillRect(x3*C+4+r()*(C-10),rr*C-1.3+r()*2,r()*3,.8)}}
  /* kerbs */
  [[7*C-3,1],[12*C-1,0]].forEach(function(k){g.fillStyle=pat(g,'rock',.1);g.fillRect(0,k[0],W,4.5);g.fillStyle='rgba(215,212,205,.62)';g.fillRect(0,k[0],W,4.5);g.fillStyle='rgba(0,0,0,.42)';g.fillRect(0,k[0]+(k[1]?4.5:-1.6),W,1.8);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(0,k[0],W,.8);for(var x=0;x<W;x+=22){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x,k[0],.7,4.5)}});
  for(var f=0;f<30;f++){var fy=r()<.4?6*C+4+r()*(C-10):12*C+6+r()*(2*C-6),fx=r()*W,fc=['#fff6e0','#ffd84a','#e89ad0'][flo(r()*3)];g.fillStyle='rgba(0,0,0,.3)';g.fillRect(fx-.8,fy+1.4,2.4,.8);for(var k=0;k<5;k++){g.fillStyle=fc;g.beginPath();g.arc(fx+cos(k*1.26)*1.2,fy+sin(k*1.26)*1.2,.95,0,7);g.fill()}g.fillStyle='#e0a010';g.beginPath();g.arc(fx,fy,.7,0,7);g.fill()}});
 for(var s=0;s<5;s++){S('lily',sx[s]*C,C/2-1,25,0,s*1.3+sin(T+s)*.05);if(HS.slots&&HS.slots[s]){Z('frog0',sx[s]*C+1,C/2+2,27,.4,0,PI);S('frog0',sx[s]*C,C/2-1,27,0,PI)}else if(HS.croc===s)S('croc',sx[s]*C,C/2,25)}
 (HS.lanes||[]).forEach(function(l){var y=l.row*C+C/2,L=l.dir<0;for(var i=0;i<l.n;i++){var x=itemX(l,i)*C,w=l.len*C,mx=x+w/2,b=sin(T*1.7+i*2+l.row)*.8;
  if(l.kind==='log'){var nm=l.gator&&i%2===0?'gator'+max(2,min(3,Math.round(l.len))):'log'+max(2,min(4,Math.round(l.len)));Z(nm,mx+1,y+5+b,w+3,.55,L);S(nm,mx,y+b,w,L);if(l.gator&&i%2===0){}else{c.strokeStyle='rgba(215,240,245,.4)';c.lineWidth=1;c.beginPath();c.moveTo(x+4,y+11.5+b);c.quadraticCurveTo(mx,y+13+b,x+w-4,y+11.5+b);c.stroke()}}
  else if(l.kind==='turtle'){var dd=divedown(l,i),ph=dive(l,i),u=max(0,min(1,(1-ph)));for(var k=0;k<Math.round(l.len);k++){var tx0=x+k*C+C/2,a=dd?.24:1-u*.5,q=27*(1-(dd?.2:u*.12));if(!dd)Z('turtle0',tx0+1,y+4+b,q,.45,L);S('turtle'+flo(T*3+k)%2,tx0,y+b,q,L,0,a);if(ph<1){c.strokeStyle='rgba(220,245,250,'+(.55-abs(ph-.4)*.6)+')';c.lineWidth=1;c.beginPath();c.ellipse(tx0,y+b,9+(1-ph)*7,7+(1-ph)*5,0,0,7);c.stroke()}}}
  else{var nc=l.col.slice(1),nn=l.bike?'bike':(l.truck?'truck_':'car_')+nc,ww=l.bike?25:l.truck?66:37;if(!m[nn])nn='car_f8f9fa';Z(nn,mx+2,y+3.5,ww+2,.62,L);S(nn,mx,y,ww,L);if(n){var hx=L?x:x+w,dr=L?-1:1;c.save();c.globalCompositeOperation='lighter';var g=c.createLinearGradient(hx,0,hx+dr*46,0);g.addColorStop(0,'rgba(255,240,190,.5)');g.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=g;c.beginPath();c.moveTo(hx,y-5);c.lineTo(hx+dr*46,y-14);c.lineTo(hx+dr*46,y+14);c.lineTo(hx,y+5);c.fill();c.restore()}}}});
 if(HS.snake){var zx=(HS.snake.x+.7)*C,zf='asp'+flo(T*5)%2;Z(zf,zx+1,6*C+16,46,.5,HS.snake.dir<0);S(zf,zx,6*C+14,46,HS.snake.dir<0)}
 if(HS.alive||HS.dead>0){var fx=HS.hx,fy=HS.hy,t=1;if(HS.hopT>0){t=1-HS.hopT/.12;fx=HS.hx+(HS.fx-HS.hx)*t;fy=HS.hy+(HS.fy-HS.hy)*t}
  var cx=fx*C+C/2,cy=fy*C+C/2,up=HS.hopT>0?sin(t*PI):0,rot={u:0,r:PI/2,d:PI,l:-PI/2}[HS.dir]||0;
  if(!HS.alive){var wet=HS.fy>=1&&HS.fy<=5,e=max(0,1-HS.dead/.8);if(wet){for(var k2=0;k2<3;k2++){var rr=e*26-k2*6;if(rr>0){c.strokeStyle='rgba(230,248,252,'+(.8*(1-e))+')';c.lineWidth=1.6;c.beginPath();c.ellipse(cx,cy,rr,rr*.7,0,0,7);c.stroke()}}S('frog0',cx,cy,31*(1-e*.5),0,rot,.8*(1-e))}else{S('frog1',cx,cy,34,0,rot,1-e*.3,.72)}}
  else{Z(up?'frog1':'frog0',cx+1.5+up*3,cy+2.5+up*8,31,.5-up*.15,0,rot);S(up>.1?'frog1':'frog0',cx,cy-up*6,31+up*5,0,rot)}}
 if(HS.fly!=null){var bx=sx[HS.fly]*C+sin(T*5)*4,by=C/2+sin(T*8)*3;S('fly'+flo(T*22)%2,bx,by,17,0,sin(T*3)*.6)}
 if(n){c.fillStyle='rgba(6,14,44,.5)';c.fillRect(0,0,W,H0+8);if(HS.alive)lit(HS.hx*C+C/2,HS.hy*C+C/2,120,120,'#ffe9b0',.22)}
 c.fillStyle='rgba(8,10,8,.75)';c.fillRect(0,H0,W,8);var tw=A.clamp(HS.time/HS.tmax,0,1)*W,tg=c.createLinearGradient(0,0,W,0);tg.addColorStop(0,HS.time<8?'#ff4a3a':'#ffb02a');tg.addColorStop(1,HS.time<8?'#ff7a5a':'#ffe08a');c.fillStyle=tg;c.fillRect(0,H0+1.5,tw,5);
 if(HS.msgT>0){plate(W/2-70,H0/2-19,140,38,19);tx(HS.msg,W/2,H0/2+6,17,'#fff','center',800)}}};
function rrpAdd(g,x,y,w,h,r){if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)}

/* ---------------- Block Drop ---------------- */
P.blocks={tex:['plank','felt'],draw:function(){var X=window.__X||{};
 layer('b','x',W0,H0,function(g){g.fillStyle=pat(g,'plank',.62);g.fillRect(0,0,W0,H0);g.fillStyle='rgba(20,10,4,.28)';g.fillRect(0,0,W0,H0);shade(g,0,0,W0,H0,'rgba(255,225,170,.16)','rgba(0,0,0,.42)',1);
  function well(x,y,w,h){g.save();g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=9*A.scale;g.fillStyle='#0b0d12';rrp(g,x-4,y-4,w+8,h+8,5);g.fill();g.restore();g.strokeStyle='rgba(255,214,150,.35)';g.lineWidth=1;rrp(g,x-4,y-4,w+8,h+8,5);g.stroke();g.fillStyle=pat(g,'felt',.4);g.fillRect(x,y,w,h);g.fillStyle='rgba(8,16,30,.86)';g.fillRect(x,y,w,h);shade(g,x,y,w,14,'rgba(0,0,0,.7)','rgba(0,0,0,0)',1);shade(g,x,y,8,h,'rgba(0,0,0,.6)','rgba(0,0,0,0)');shade(g,x+w-5,y,5,h,'rgba(0,0,0,0)','rgba(0,0,0,.45)')}
  well(BX,BY,COLS*CS,ROWS*CS);g.strokeStyle='rgba(170,200,255,.055)';g.lineWidth=.7;for(var i=1;i<COLS;i++){g.beginPath();g.moveTo(BX+i*CS,BY);g.lineTo(BX+i*CS,BY+ROWS*CS);g.stroke()}for(var j=1;j<ROWS;j++){g.beginPath();g.moveTo(BX,BY+j*CS);g.lineTo(BX+COLS*CS,BY+j*CS);g.stroke()}
  var px=BX+COLS*CS+14;well(px-4,30,66,128);well(px-4,184,66,48)});
 function cell(k,x,y,s,a){S('blk_'+k,x+s/2,y+s/2,s+.4,0,0,a)}
 var fl=TS.clearing>0?TS.clearing/.28:0;
 for(var r=0;r<ROWS;r++)for(var k=0;k<COLS;k++){var v=TS.grid[r]&&TS.grid[r][k];if(v)Z('blk_'+v,BX+k*CS+CS/2+1.5,BY+r*CS+CS/2+3,CS+1,.5)}
 for(r=0;r<ROWS;r++)for(k=0;k<COLS;k++){v=TS.grid[r]&&TS.grid[r][k];if(v)cell(v,BX+k*CS,BY+r*CS,CS)}
 if(fl)TS.rows.forEach(function(q){var y=BY+q*CS+CS/2;c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,240,200,'+(1-abs(fl-.5)*1.2)+')';c.fillRect(BX,y-CS/2,COLS*CS,CS);c.restore();lit(BX+COLS*CS/2,y,COLS*CS*1.3,CS*4,'#ffd98a',.8)});
 var p=TS.cur;if(p){var gp={k:p.k,x:p.x,y:p.y,r:p.r};while(true){gp.y++;if(!fits(gp)){gp.y--;break}}
  cellsOf(gp).forEach(function(q){if(q[1]<0)return;var x=BX+q[0]*CS,y=BY+q[1]*CS;c.save();c.globalAlpha=.2;cell(p.k,x,y,CS);c.restore();c.strokeStyle=COL[p.k];c.globalAlpha=.75;c.lineWidth=1.1;rrp(c,x+1.4,y+1.4,CS-2.8,CS-2.8,3);c.stroke();c.globalAlpha=1});
  cellsOf(p).forEach(function(q){if(q[1]>=0)Z('blk_'+p.k,BX+q[0]*CS+CS/2+3,BY+q[1]*CS+CS/2+6,CS+3,.55)});cellsOf(p).forEach(function(q){if(q[1]>=0)cell(p.k,BX+q[0]*CS,BY+q[1]*CS,CS)})}
 var px=BX+COLS*CS+14,cxx=px+29;tx('NEXT',cxx,23,10,'#ffe2b0','center',800);
 function mn(k,y,dim){var sh=SH[k],s=13,x0=9,x1=0,y0=9,y1=0;sh.forEach(function(q){x0=min(x0,q[0]);x1=max(x1,q[0]);y0=min(y0,q[1]);y1=max(y1,q[1])});sh.forEach(function(q){cell(k,cxx-(x1-x0+1)*s/2+(q[0]-x0)*s,y-(y1-y0+1)*s/2+(q[1]-y0)*s,s,dim?.4:1)})}
 TS.next.slice(0,3).forEach(function(k,i){mn(k,51+i*43)});tx('HOLD',cxx,177,10,'#ffe2b0','center',800);if(TS.hold)mn(TS.hold,208,TS.held);
 tx('LINES',cxx,258,10,'#ffe2b0','center',800);tx(TS.lines+'/'+TS.goal,cxx,282,20,'#fff','center',800);
 if(X.top<=4&&A.state==='play'){c.strokeStyle='rgba(255,60,50,'+(.4+.35*sin(A.t*10))+')';c.lineWidth=3;c.strokeRect(BX-2,BY-2,COLS*CS+4,ROWS*CS+4)}
 if(X.combo>=2)tx('Combo ×'+X.combo,cxx,H0-14,10.5,'#ffd166','center',800)}};

/* ---------------- Chomper Maze ---------------- */
var MZ=[['hedge','gravel',.16,.17,'rgba(255,236,190,.30)',1],['brickr','paving',.13,.2,'rgba(0,0,0,.18)',0],['rock','sand',.15,.24,'rgba(0,0,0,.10)',0],['snow','ice',.2,.26,'rgba(20,50,90,.34)',1],['rust','plate',.18,.12,'rgba(0,0,0,.40)',0],['bark','leaves',.16,.17,'rgba(20,10,0,.28)',0]];
P.chomp={tex:['hedge','gravel','brickr','paving','rock','sand','snow','ice','rust','plate','bark','leaves'],draw:function(){var X=window.__X||{},z=MZ[(A.level-1)%6],vh=MR*T;c.fillStyle='#0a0c0a';c.fillRect(0,0,W0,H0);if(!CM.m||!CM.m.length)return;
 var Zm=CM.zoomOff?1:1.55;c.save();c.beginPath();c.rect(0,0,W0,vh);c.clip();if(Zm>1&&CM.pl){var q=posOf(CM.pl);c.translate(min(0,max(W0-W0*Zm,W0/2-(q[0]*T+T/2)*Zm)),min(0,max(vh-vh*Zm,vh/2-(q[1]*T+T/2)*Zm)));c.scale(Zm,Zm)}
 layer('m',A.level+'|'+Zm,W0,vh,function(g){var r=A.rnd(A.level*31+7),M=CM.m,x,y;function W(x,y){return y<0||y>=MR||x<0||x>=MC?1:M[y][x]}
  g.fillStyle=pat(g,z[1],z[3]);g.fillRect(0,0,W0,vh);g.fillStyle=z[4];g.fillRect(0,0,W0,vh);
  function path(d,grow){g.beginPath();for(y=0;y<MR;y++)for(x=0;x<MC;x++)if(M[y][x]){var i=1.6-(grow||0),l=W(x-1,y)?0:i,t=W(x,y-1)?0:i,rr=W(x+1,y)?0:i,b=W(x,y+1)?0:i;g.rect(x*T+l,y*T+t+d,T-l-rr+.15,T-t-b+.15)}}
  function bumps(d,s){for(y=0;y<MR;y++)for(x=0;x<MC;x++)if(M[y][x])[[0,-1],[0,1],[-1,0],[1,0]].forEach(function(o){if(W(x+o[0],y+o[1]))return;for(var k=0;k<7;k++){var u=k/6*T,px=o[0]?x*T+(o[0]<0?1.6:T-1.6):x*T+u,py=o[1]?y*T+(o[1]<0?1.6:T-1.6):y*T+u,rad=1.5+r()*1.5*s;g.moveTo(px+rad,py+d);g.arc(px+r()-.5,py+d+r()-.5,rad,0,7)}})}
  g.save();g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6*A.scale*A.dpr*Zm;g.shadowOffsetX=2.2*A.scale*A.dpr*Zm;g.shadowOffsetY=3.4*A.scale*A.dpr*Zm;path(1);g.fillStyle='#111';g.fill();g.restore();
  path(2.2);if(z[5])bumps(2.2,1);g.fillStyle=pat(g,z[0],z[2],0,2);g.fill();g.fillStyle='rgba(0,0,0,.55)';g.fill();
  path(-1.4);if(z[5])bumps(-1.4,1);g.fillStyle=pat(g,z[0],z[2]);g.fill();
  g.save();path(-1.4);g.clip();for(y=0;y<MR;y++)for(x=0;x<MC;x++)if(M[y][x]){if(!W(x,y-1))shade(g,x*T,y*T-1,T+.2,5,'rgba(255,255,235,.42)','rgba(255,255,235,0)',1);if(!W(x-1,y))shade(g,x*T+1,y*T-1.4,4,T,'rgba(255,255,235,.26)','rgba(255,255,235,0)');if(!W(x,y+1))shade(g,x*T,y*T+T-7,T+.2,6,'rgba(0,0,0,0)','rgba(0,0,0,.42)',1);if(!W(x+1,y))shade(g,x*T+T-6,y*T-1.4,5,T,'rgba(0,0,0,0)','rgba(0,0,0,.35)')}g.restore()},0,0,Zm);
 for(var k in (CM.d||{})){var xy=k.split(','),px=+xy[0]*T+T/2,py=+xy[1]*T+T/2;if(CM.d[k]===1){c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(px+.9,py+1.7,2.5,1.5,0,0,7);c.fill();S('pearl',px,py-.4,5.6)}else{var g0=.75+.25*sin(A.t*6);lit(px,py,30*g0,30*g0,'#ffb02a',.75);S('sun',px,py-.5,12.5)}}
 if(CM.fruit){var fn={'🍒':'cherry','🍓':'straw','🍊':'orange','🍎':'apple','🍇':'grapes','🔔':'bell'}[CM.fruit.e]||'apple',fx=9*T+T/2,fy=15*T+T/2;Z(fn,fx+1.5,fy+3,19,.5);S(fn,fx,fy-1+sin(A.t*4),19)}
 (CM.gh||[]).forEach(function(g,i){var q=posOf(g),x=q[0]*T+T/2,y=q[1]*T+T/2+sin(A.t*5+i*2)*.8,fr=CM.pw&&!g.dead,fl=fr&&CM.pw<2&&flo(A.t*6)%2,k={'#ff4d4d':'r','#ff9ad5':'p','#3ddcff':'c','#ffb347':'o'}[g.col]||'r',n='wisp_'+(fr?(fl?'w':'s'):k),dx=g.d===1?1.3:g.d===3?-1.3:0,dy=g.d===0?-1:g.d===2?1:0;
  if(!g.dead){c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x+1,y+9.5,6.5,2.4,0,0,7);c.fill();lit(x,y+2,44,44,{r:'#ff5a2a',p:'#ff6ac0',c:'#3ac8ff',o:'#ffb03a'}[k],fr?.15:.36);S(n,x+sin(A.t*9+i)*.4,y-3,19.5,g.d===3,0,.95)}
  [-2.9,2.9].forEach(function(e){c.fillStyle='#fff';c.beginPath();c.ellipse(x+e,y-1,2.3,2.9,0,0,7);c.fill();c.fillStyle=fr?'#24308a':'#1a0f18';c.beginPath();c.arc(x+e+dx,y-1+dy,1.3,0,7);c.fill()})});
 if(CM.pl){var E=CM.pl,q2=posOf(E),x2=q2[0]*T+T/2,y2=q2[1]*T+T/2,mo=(sin(E.mouth||0)+1)/2,fr2='chomp'+(mo>.66?2:mo>.33?1:0),fc=E.face===undefined?1:E.face,rt=fc===0?-PI/2:fc===2?PI/2:0;c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(x2+1.4,y2+7,8,3.2,0,0,7);c.fill();if(CM.pw>0)lit(x2,y2,54,54,'#ffd23a',.3+.15*sin(A.t*10));S(fr2,x2,y2-.6,24,fc===3,rt)}
 CM.pop.forEach(function(q){tx(q.s,q.x*T+T/2,q.y*T,10,'#ffe08a','center',800)});if(CM.ready>0)tx('READY!',9*T+T/2,11*T+T,15,'#ffd23a','center',800);c.restore();
 c.fillStyle='#14100c';c.fillRect(0,vh,W0,H0-vh);for(var l=0;l<max(0,A.lives-1);l++)S('chomp1',14+l*18,vh+11,17);
 c.fillStyle='rgba(255,255,255,.13)';rrp(c,6,H0-4.5,W0-12,3,1.5);c.fill();c.fillStyle='#ffc83a';rrp(c,6,H0-4.5,max(.1,(W0-12)*(1-CM.dots/(X.tot||1))),3,1.5);c.fill()}};

/* ---------------- Paddle Duel ---------------- */
P.pong={tex:['felt','plank'],draw:function(){var X=window.__X||{},M=H0/2;
 layer('b','x',W0,H0,function(g){g.fillStyle='#0c4f66';g.fillRect(0,0,W0,H0);g.save();g.globalCompositeOperation='overlay';g.fillStyle=pat(g,'felt',.3);g.globalAlpha=.55;g.fillRect(0,0,W0,H0);g.restore();var q=g.createRadialGradient(W0*.42,H0*.36,20,W0/2,H0/2,H0*.7);q.addColorStop(0,'rgba(190,240,255,.34)');q.addColorStop(.5,'rgba(120,200,230,.06)');q.addColorStop(1,'rgba(0,8,18,.6)');g.fillStyle=q;g.fillRect(0,0,W0,H0);
  g.strokeStyle='rgba(248,250,246,.92)';g.lineWidth=3;g.strokeRect(4,4,W0-8,H0-8);g.lineWidth=1.2;g.globalAlpha=.8;g.beginPath();g.moveTo(W0/2,4);g.lineTo(W0/2,H0-4);g.stroke();g.globalAlpha=1;
  /* net */
  shade(g,0,M+2,W0,16,'rgba(0,0,0,.5)','rgba(0,0,0,0)',1);g.save();g.beginPath();g.rect(0,M-6,W0,11);g.clip();g.strokeStyle='rgba(225,235,235,.42)';g.lineWidth=.55;for(var x=-12;x<W0+12;x+=3.4){g.beginPath();g.moveTo(x,M-6);g.lineTo(x+7,M+5);g.stroke();g.beginPath();g.moveTo(x+7,M-6);g.lineTo(x,M+5);g.stroke()}g.restore();shade(g,0,M-8,W0,3.6,'#ffffff','#b9c2c4',1);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,M-4.4,W0,.8);[0,W0-7].forEach(function(x){shade(g,x,M-11,7,19,'#4a525c','#14181e')})});
 c.save();c.globalAlpha=.16;tx(PG.as,W0/4,M-70,70,'#fff','center',800,0);tx(PG.ps,W0/4,M+120,70,'#fff','center',800,0);c.restore();
 function bat(n,x,y,w){c.fillStyle='rgba(0,0,0,.34)';rrp(c,x-w/2+3,y+5,w,11,5);c.fill();bar(n,x-w/2,y,w,13,16)}
 bat('batg',PG.px,H0-31.5,PG.pw);bat('batr',PG.ax,18,PG.aw);if(PG.flash>0)lit(PG.px,H0-28,PG.pw*1.5,34,'#bfffe0',PG.flash*8);
 if(PG.bump)bat('batb',PG.bump.x,PG.bump.y-6,PG.bump.w);
 (X.tr||[]).forEach(function(q){c.globalAlpha=q.t*.55;c.fillStyle='#fff';c.beginPath();c.arc(q.x,q.y,5*q.t*3.4,0,7);c.fill()});c.globalAlpha=1;
 PG.balls.forEach(function(b){var u=max(0,1-abs(b.y-M)/(H0/2)),h=3+u*13;c.fillStyle='rgba(0,0,0,'+(.42-u*.14)+')';c.beginPath();c.ellipse(b.x+h*.5,b.y+h,6.5-u,5-u,0,0,7);c.fill();S('pball',b.x,b.y,13.5+u*3.5)});
 (X.pu||[]).forEach(function(q){orb(q.x,q.y,{W:'green',S:'blue',M:'yellow',F:'orange'}[q.k],q.k)});
 if(PG.hold>0)tx('Get ready…',W0/2,M-28,15,'#fff','center',700);
 if(X.rally>=4)tx('Rally '+X.rally,W0-12,M-14,10.5,'rgba(255,255,255,.85)','right',700);
 if(X.wide>0){c.fillStyle='#5ef3a0';rrp(c,PG.px-PG.pw/2,H0-13,PG.pw*(X.wide/10),2.4,1.2);c.fill()}}};

/* ---------------- Brick Smash ---------------- */
P.brick={tex:['concrete'],draw:function(){
 layer('b','x',W0,H0,function(g){g.fillStyle=pat(g,'concrete',.5);g.fillRect(0,0,W0,H0);g.fillStyle='rgba(12,22,44,.74)';g.fillRect(0,0,W0,H0);var q=g.createRadialGradient(W0/2,-30,20,W0/2,60,H0*.95);q.addColorStop(0,'rgba(255,226,170,.42)');q.addColorStop(.45,'rgba(150,170,220,.10)');q.addColorStop(1,'rgba(0,0,8,.66)');g.fillStyle=q;g.fillRect(0,0,W0,H0);shade(g,0,0,7,H0,'rgba(0,0,0,.6)','rgba(0,0,0,0)');shade(g,W0-7,0,7,H0,'rgba(0,0,0,0)','rgba(0,0,0,.6)')});
 var f=0;BR.b.forEach(function(k){if(k.hp)Z(k.un?'bk_un':'bk0',k.x+k.w/2+2.2,k.y+k.h/2+3.6,k.w+3,.6)});
 BR.b.forEach(function(k){if(!k.hp)return;var n=k.un?'bk_un':'bk'+max(0,COLS5.indexOf(k.c)),cx=k.x+k.w/2,cy=k.y+k.h/2;S(n,cx,cy,k.w+.9);
  if(k.mh>1&&!k.un){var lost=k.mh-k.hp;if(!lost){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1;rrp(c,k.x+2.6,k.y+2.6,k.w-5.2,k.h-5.2,2);c.stroke()}else{var e=(k.x*3+k.y)%7;c.strokeStyle='rgba(20,8,4,.8)';c.lineWidth=.9;c.beginPath();c.moveTo(cx-2+e,k.y+.6);c.lineTo(cx-4+e*.7,cy-1);c.lineTo(cx+2,cy+2);c.lineTo(cx-1+e*.6,k.y+k.h-.6);c.moveTo(cx-4+e*.7,cy-1);c.lineTo(k.x+3,cy+3);if(lost>1){c.moveTo(cx+2,cy+2);c.lineTo(k.x+k.w-3,cy-2);c.moveTo(k.x+7,k.y+1);c.lineTo(k.x+9,cy)}c.stroke()}}
  if(k.fl>0){c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,'+k.fl*6+')';rrp(c,k.x,k.y,k.w,k.h,2);c.fill();c.restore()}});
 BR.pu.forEach(function(u){orb(u.x,u.y,{W:'green',M:'yellow',S:'blue',H:'red',L:'orange'}[u.k],u.k)});
 (BR.sh||[]).forEach(function(s){lit(s.x,s.y+4,11,28,'#ff8a1f',1);c.fillStyle='#fff3d8';c.fillRect(s.x-.7,s.y,1.4,9)});
 var px=BR.px-BR.pw/2;c.fillStyle='rgba(0,0,0,.42)';rrp(c,px+3,PY+6,BR.pw,10,5);c.fill();bar('paddle',px,PY-1,BR.pw,12.5,40);if(BR.laser>0){lit(px+5,PY+1,16,16,'#ff8a1f',.9);lit(px+BR.pw-5,PY+1,16,16,'#ff8a1f',.9)}if(BR.fl>0)lit(BR.px,PY+4,BR.pw*1.3,30,'#8affd8',.7);
 if(BR.stuck)tx('Tap to launch',W0/2,H0/2+40,13,'rgba(255,255,255,.9)','center',700);
 BR.balls.forEach(function(b){c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(b.x+3.5,b.y+6,5,4.4,0,0,7);c.fill();S('steelball',b.x,b.y,b.r*2.35)});
 if(BR.slow>0){c.fillStyle='#4cc9f0';c.fillRect(0,H0-3,W0*BR.slow/9,3)}}};

/* ---------------- Snake Feast ---------------- */
P.snake={tex:['grass','mud','leaves','sand'],draw:function(){var zn=flo((A.level-1)/8)%3,CC=CS/2;
 layer('b',A.level+'|'+SK.wrapE,W0,H0,function(g){var r=A.rnd(A.level+3);g.fillStyle=pat(g,['grass','leaves','sand'][zn],[.3,.22,.34][zn]);g.fillRect(0,0,W0,H0);g.fillStyle=['rgba(16,40,4,.24)','rgba(20,10,0,.42)','rgba(60,30,0,.14)'][zn];g.fillRect(0,0,W0,H0);
  for(var i=0;i<22;i++){var d=r()<.55,bx0=r()*W0,by0=r()*H0,br=30+r()*52,q=g.createRadialGradient(bx0,by0,0,bx0,by0,br);q.addColorStop(0,d?'rgba(0,10,0,.24)':'rgba(230,240,150,.13)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(bx0-br,by0-br,br*2,br*2)}
  for(var y=0;y<ROWS;y++)for(var x=0;x<COLS;x++)if((x+y)%2===0){g.fillStyle='rgba(0,0,0,.075)';g.fillRect(x*CS,y*CS,CS,CS)}
  if(zn===0)for(i=0;i<420;i++){var bx=r()*W0,by=r()*H0;g.strokeStyle='hsla('+(72+r()*30)+',55%,'+(22+r()*30)+'%,.8)';g.lineWidth=.8;g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo(bx+r()*3-1.5,by-3,bx+r()*6-3,by-4-r()*4);g.stroke()}
  if(!SK.wrapE){g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=6;g.strokeRect(3,4,W0-6,H0-6);g.strokeStyle='#7a5a34';g.lineWidth=4;g.strokeRect(2,2,W0-4,H0-4);g.strokeStyle='rgba(255,230,180,.4)';g.lineWidth=1;g.strokeRect(1,1,W0-2,H0-2)}});
 SK.walls.forEach(function(w){Z('stone',w[0]*CS+CC+2,w[1]*CS+CC+3.5,CS+3,.6)});SK.walls.forEach(function(w){S('stone',w[0]*CS+CC,w[1]*CS+CC,CS+1,0,((w[0]*7+w[1]*3)%4)*PI/2)});
 function it(n,p,s,a){var y=sin(A.t*4+p[0])*1.1;Z(n,p[0]*CS+CC+2,p[1]*CS+CC+5,s,.5*a);S(n,p[0]*CS+CC,p[1]*CS+CC-2+y,s,0,0,a)}
 if(SK.food)it('apple',SK.food,23,1);if(SK.gold){lit(SK.gold[0]*CS+CC,SK.gold[1]*CS+CC,44,44,'#ffc02a',.6);it('gapple',SK.gold,24,SK.gold.t<2?(flo(A.t*8)%2?.4:1):1)}if(SK.pois)it('tstool',SK.pois,24,1);
 if(SK.mover){Z('scorp',SK.mover.x*CS+CC+2,SK.mover.y*CS+CC+4,27,.5,SK.mover.dx<0);S('scorp',SK.mover.x*CS+CC,SK.mover.y*CS+CC,27,SK.mover.dx<0)}
 /* the body glides between squares */
 var B=SK.body,n=B.length,f=A.state==='play'&&A.ready<=0?min(1,SK.t/SK.step):1,pt=[],i;function near(a,b){return abs(a[0]-b[0])+abs(a[1]-b[1])<=1}
 for(i=0;i<n;i++){var a=B[i],b=B[min(n-1,i+1)],k=i===n-1?1:f;if(!near(a,b))k=1;pt.push([(b[0]+(a[0]-b[0])*k)*CS+CC,(b[1]+(a[1]-b[1])*k)*CS+CC])}
 var seg=[],cu=[pt[0]];for(i=1;i<n;i++){if(abs(pt[i][0]-pt[i-1][0])+abs(pt[i][1]-pt[i-1][1])>CS*1.9){seg.push(cu);cu=[]}cu.push(pt[i])}seg.push(cu);
 function run(s,dx,dy){c.beginPath();c.moveTo(s[0][0]+dx,s[0][1]+dy);if(s.length===1){c.lineTo(s[0][0]+dx+.1,s[0][1]+dy)}for(var j=1;j<s.length-1;j++)c.quadraticCurveTo(s[j][0]+dx,s[j][1]+dy,(s[j][0]+s[j+1][0])/2+dx,(s[j][1]+s[j+1][1])/2+dy);if(s.length>1)c.lineTo(s[s.length-1][0]+dx,s[s.length-1][1]+dy)}
 c.lineCap='round';c.lineJoin='round';seg.forEach(function(s,si){var last=si===seg.length-1,body=last&&s.length>2?s.slice(0,-1):s;c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=13;run(body,2.5,4.5);c.stroke();if(last&&s.length>2){c.lineWidth=6;run(s.slice(-2),2.5,4.5);c.stroke()}
  if(last&&s.length>2){c.strokeStyle='#1d4f1c';c.lineWidth=7;run(s.slice(-2),0,0);c.stroke();c.strokeStyle='#3d8f34';c.lineWidth=4;run(s.slice(-2),-.5,-.6);c.stroke()}
  c.strokeStyle='#123c13';c.lineWidth=14.5;run(body,0,0);c.stroke();c.strokeStyle='#2b7a29';c.lineWidth=12;run(body,-.3,-.4);c.stroke();c.strokeStyle='#4aa53c';c.lineWidth=7.5;run(body,-.9,-1.2);c.stroke();
  /* scales */
  c.strokeStyle='rgba(12,46,14,.62)';c.lineWidth=7.5;c.setLineDash([2.4,6.2]);run(body,0,0);c.stroke();c.strokeStyle='rgba(226,214,96,.75)';c.lineWidth=3.4;c.setLineDash([2.2,6.4]);c.lineDashOffset=-4.2;run(body,-.3,-.3);c.stroke();c.setLineDash([]);c.lineDashOffset=0;c.strokeStyle='rgba(236,255,210,.42)';c.lineWidth=1.7;run(body,-2.8,-3);c.stroke()});
 c.lineCap='butt';var ang=Math.atan2(SK.dir[1],SK.dir[0]);Z('snhead',pt[0][0]+cos(ang)*2+2.5,pt[0][1]+sin(ang)*2+4.5,32,.45,0,ang);S('snhead',pt[0][0]+cos(ang)*2,pt[0][1]+sin(ang)*2,32,0,ang)}};

/* ---------------- Sky Guard ---------------- */
P.guard={bg:['guard'],tex:['mud'],draw:function(){cover(BG.guard,W0,H0,1);
 layer('g','x',W0,H0-GY+6,function(g){g.fillStyle=pat(g,'mud',.3);g.beginPath();g.moveTo(0,6);var r=A.rnd(3);for(var x=0;x<=W0;x+=8)g.lineTo(x,5+r()*2.4);g.lineTo(W0,40);g.lineTo(0,40);g.fill();shade(g,0,0,W0,34,'rgba(255,170,90,.12)','rgba(0,0,0,.55)',1)},0,GY-6);
 GD.cities.forEach(function(q,i){if(q.a){lit(q.x,GY-6,70,46,'#ffb45a',.16);S('city'+i%3,q.x,GY-12,40,i>2)}else{S('ruin',q.x,GY-5,40);lit(q.x-4,GY-5,22+4*sin(A.t*9+i),20,'#ff6a1a',.5);for(var k=0;k<3;k++){var u=(A.t*.35+k/3+i*.2)%1;c.globalAlpha=.28*(1-u);c.fillStyle='#2a2524';c.beginPath();c.arc(q.x+sin(u*5+k+i)*5,GY-8-u*34,3+u*8,0,7);c.fill()}c.globalAlpha=1}});
 S('launcher',W0/2,GY-11.5,46);plate(W0/2-13,GY+4,26,13,4);tx(GD.ammo,W0/2,GY+14,10,GD.ammo<4?'#ff7a5a':'#ffd98a','center',800);
 function trail(pts,x,y,col){var n=pts.length;if(!n)return;c.lineCap='round';for(var i=1;i<=n;i++){var a=pts[i-1],b=i<n?pts[i]:[x,y],u=i/n;c.strokeStyle='rgba(206,200,206,'+(.05+.26*u)+')';c.lineWidth=1.2+(1-u)*3.4;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}c.lineCap='butt'}
 GD.miss.forEach(function(q){trail(q.tr.length?q.tr:[[q.sx,q.sy]],q.x,q.y);var r=Math.atan2(q.vy,q.vx);lit(q.x-cos(r)*9,q.y-sin(r)*9,20,20,q.smart?'#ffb02a':'#ff6a2a',.95);S(q.smart?'mis2':'mis',q.x-cos(r)*3,q.y-sin(r)*3,q.smart?11:9,0,r+PI/2)});
 GD.planes.forEach(function(q){S('plane',q.x,q.y,42,(q.vx||q.v||1)>0);lit(q.x,q.y+5,7,7,'#ff3a3a',.6+.4*sin(A.t*12))});
 GD.sh.forEach(function(q){trail([[q.sx,q.sy-24]],q.x,q.y);var r=Math.atan2(q.ty-q.sy,q.tx-q.sx);lit(q.x-cos(r)*9,q.y-sin(r)*9,18,18,'#7ac8ff',1);S('sam',q.x,q.y,9,0,r+PI/2);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1;c.beginPath();c.moveTo(q.tx-4,q.ty);c.lineTo(q.tx+4,q.ty);c.moveTo(q.tx,q.ty-4);c.lineTo(q.tx,q.ty+4);c.stroke()});
 GD.ex.forEach(function(e){lit(e.x,e.y,e.r*3.4,e.r*3.4,'#ff9a3a',.75*(1-e.t*.6));c.save();c.globalAlpha=.32*(1-e.t);var g=c.createRadialGradient(e.x,e.y,0,e.x,e.y,max(1,e.r));g.addColorStop(0,'rgba(255,240,200,.9)');g.addColorStop(.86,'rgba(255,190,100,.5)');g.addColorStop(1,'rgba(255,220,160,.9)');c.fillStyle=g;c.beginPath();c.arc(e.x,e.y,e.r,0,7);c.fill();c.restore();boom(e.x,e.y,e.R*2.5,min(.97,e.t))});
 if(GD.ammo<=0&&GD.miss.length)tx('Out of ammo!',W0/2,H0/2,14,'#ff9a86','center',800)}};

/* ---------------- Bubble Pop ---------------- */
P.bubble={bg:['sea'],draw:function(){cover(BG.sea,W0,H0,.3);
 for(var i=0;i<12;i++){var u=(A.t*(.03+i%4*.012)+i*.37)%1,bx=(i*61)%W0+sin(A.t+i)*6,rr=1.4+i%3;c.strokeStyle='rgba(220,250,255,'+.35*(1-u)+')';c.lineWidth=.8;c.beginPath();c.arc(bx,H0*(1-u),rr,0,7);c.stroke()}
 function bub(x,y,b,a,s){S(b.t==='s'?'bub_s':b.t==='b'?'bub_b':'bub'+b.c,x,y,(s||1)*2*R*1.035,0,0,a)}
 c.strokeStyle='rgba(255,120,100,.55)';c.lineWidth=1.6;c.setLineDash([7,6]);c.beginPath();c.moveTo(0,LIM);c.lineTo(W0,LIM);c.stroke();c.setLineDash([]);
 BB.g.forEach(function(row,r){row.forEach(function(b,k){if(b){var q=pos(r,k);c.fillStyle='rgba(0,20,34,.26)';c.beginPath();c.arc(q.x+2.5,q.y+4.5,R*.92,0,7);c.fill()}})});
 BB.g.forEach(function(row,r){row.forEach(function(b,k){if(b){var q=pos(r,k);bub(q.x,q.y+sin(A.t*1.4+k*.7+r)*.35,b)}})});
 BB.fall.forEach(function(f){bub(f.x,f.y,{t:f.t,c:f.c})});
 BB.pop.forEach(function(q){var u=1-q.t/.25,a=max(0,1-u);lit(q.x,q.y,R*3*(1+u*.4),R*3*(1+u*.4),'#c8f6ff',a*.7);c.strokeStyle='rgba(240,252,255,'+a+')';c.lineWidth=1.6*a+.3;c.beginPath();c.arc(q.x,q.y,R*(1+u*.55),0,7);c.stroke();c.fillStyle='rgba(235,250,255,'+a+')';for(var k=0;k<8;k++){var an=k*.785+q.x,d=R*(.8+u*1.3);c.beginPath();c.arc(q.x+cos(an)*d,q.y+sin(an)*d+u*u*8,1.7*a+.2,0,7);c.fill()}});
 if(!BB.sh){var x=SX,y=SY,vx=cos(BB.ang),vy=sin(BB.ang);for(i=0;i<26;i++){x+=vx*14;y+=vy*14;if(x<R){x=R;vx=abs(vx)}if(x>W0-R){x=W0-R;vx=-abs(vx)}if(y<TOP)break;var hb=false;for(var r=0;r<BB.g.length&&!hb;r++)for(var k=0;k<CW;k++)if(BB.g[r][k]){var q=pos(r,k);if(Math.hypot(q.x-x,q.y-y)<2*R-4){hb=true;break}}if(hb)break;c.fillStyle='rgba(255,255,255,'+(.8-i*.022)+')';c.beginPath();c.arc(x,y,2.3-i*.035,0,7);c.fill()}}
 if(BB.sh)bub(BB.sh.x,BB.sh.y,BB.sh.b);
 S('mount',SX,SY+9,66);c.save();c.translate(SX,SY+2);c.rotate(BB.ang+PI/2);Z('cannon',2,-14,25,.5);S('cannon',0,-17,25);c.restore();
 if(BB.cur)bub(SX,SY,BB.cur);if(BB.nxt){plate(SX-90,SY-8,40,48,10);bub(SX-70,SY+9,BB.nxt,1,.86);tx('NEXT',SX-70,SY+35,8.5,'#e6fbff','center',800)}
 tx('Drop in '+(BB.p?BB.p.drop-BB.miss:0),W0-10,H0-11,10.5,'#e6fbff','right',700)}};

/* ---------------- Capsule Drop ---------------- */
P.capsule={bg:['lab'],draw:function(){var w=COLS*CS,h=ROWS*CS;cover(BG.lab,W0,H0,.5);
 layer('b','x',W0,H0,function(g){g.save();g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=12*A.scale;g.fillStyle='rgba(6,14,24,.8)';rrp(g,BX-5,BY-5,w+10,h+10,14);g.fill();g.restore();shade(g,BX-4,BY,16,h,'rgba(190,225,255,.26)','rgba(190,225,255,0)');shade(g,BX+w-16,BY,20,h,'rgba(190,225,255,0)','rgba(190,225,255,.17)');shade(g,BX,BY+h-20,w,20,'rgba(190,225,255,0)','rgba(190,225,255,.15)',1);g.strokeStyle='rgba(214,236,255,.62)';g.lineWidth=2;rrp(g,BX-5,BY-5,w+10,h+10,14);g.stroke();g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=5;rrp(g,BX-2.5,BY-2.5,w+5,h+5,11);g.stroke();g.strokeStyle='rgba(200,225,255,.05)';g.lineWidth=.7;for(var i=1;i<COLS;i++){g.beginPath();g.moveTo(BX+i*CS,BY);g.lineTo(BX+i*CS,BY+h);g.stroke()}});
 function half(x,y,col,s,a){S('pill'+col+({l:'l',r:'r',u:'d',d:'u'}[s]||'o'),x+CS/2,y+CS/2,CS+.6,0,0,a)}
 var fl={};CP.flash.forEach(function(k){fl[k]=1});
 for(var x=0;x<COLS;x++)for(var y=0;y<ROWS;y++){var q=CP.g[x][y];if(!q)continue;var px=BX+x*CS,py=BY+y*CS,on=fl[x+','+y];if(q.v)S('virus'+q.c+flo(A.t*3+x)%3,px+CS/2,py+CS/2+sin(A.t*2+x+y)*.5,CS+3.5);else half(px,py,q.c,sideOf(x,y));if(on)lit(px+CS/2,py+CS/2,CS*2.4,CS*2.4,'#fff2c0',.6+.4*sin(A.t*40))}
 if(CP.cur){var p=CP.cur,g0={x:p.x,y:p.y,o:p.o,a:p.a,b:p.b};function side(o,i){return o===0?(i?'r':'l'):o===2?(i?'l':'r'):o===1?(i?'d':'u'):(i?'u':'d')}while(true){var q2={x:g0.x,y:g0.y+1,o:g0.o};if(fits(q2))g0.y++;else break}if(g0.y>p.y)cellsP(g0).forEach(function(k,i){half(BX+k[0]*CS,BY+k[1]*CS,i?p.b:p.a,side(p.o,i),.22)});cellsP(p).forEach(function(k,i){if(k[1]>=0)half(BX+k[0]*CS,BY+k[1]*CS,i?p.b:p.a,side(p.o,i))})}
 var DX=BX+w+14;c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=8;c.fillStyle='#dfe9f2';rrp(c,DX+36,8,62,68,8);c.fill();c.restore();c.save();rrp(c,DX+37.5,9.5,59,65,7);c.clip();shade(c,DX+36,8,62,68,'#b9d3e6','#6f93ae',1);S((A.t%3.2)<.14?'doc1':'doc0',DX+67,44,62);c.restore();c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.6;rrp(c,DX+36.8,8.8,60.4,66.4,8);c.stroke();tx('DR. ACE',DX+67,88,9,'#f2f8ff','center',800);
 c.font='500 10px '+F;var ls=wrap(c,CP.say||JOKES[CP.joke],100),bh=ls.length*12+11,by=97;c.save();c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=6;c.fillStyle='#fbf8f0';rrp(c,DX,by,108,bh,7);c.fill();c.restore();c.fillStyle='#fbf8f0';c.beginPath();c.moveTo(DX+54,by+.5);c.lineTo(DX+63,by-7);c.lineTo(DX+72,by+.5);c.fill();c.fillStyle='#1a1d22';c.textAlign='left';c.font='500 10px '+F;ls.forEach(function(l,i){c.fillText(l,DX+6,by+15+i*12)});
 var ny=by+bh+10;plate(DX,ny,108,84,8);tx('NEXT',DX+10,ny+20,10,'#cfe2f4','left',800);if(CP.next){half(DX+48,ny+5,CP.next.a,'l');half(DX+48+CS,ny+5,CP.next.b,'r')}tx('Level '+A.level,DX+10,ny+42,10.5,'#fff','left',700);tx(lvp(A.level).v+' viruses',DX+10,ny+57,10.5,'#cfe2f4','left',500);tx('Tune: '+TUNES[(ST.tune|0)%5].n,DX+10,ny+72,9.5,'#cfe2f4','left',500);
 if(ST.cb){var sym=function(px,py,col){c.fillStyle='#fff';c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=.8;c.beginPath();if(col===0)c.arc(px+CS/2,py+CS/2,3,0,7);else if(col===1)c.rect(px+CS/2-3,py+CS/2-3,6,6);else{c.moveTo(px+CS/2,py+CS/2-4);c.lineTo(px+CS/2+4,py+CS/2+3);c.lineTo(px+CS/2-4,py+CS/2+3);c.closePath()}c.fill();c.stroke()};for(x=0;x<COLS;x++)for(y=0;y<ROWS;y++){var q3=CP.g[x][y];if(q3)sym(BX+x*CS,BY+y*CS,q3.c)}if(CP.cur)cellsP(CP.cur).forEach(function(k,i){if(k[1]>=0)sym(BX+k[0]*CS,BY+k[1]*CS,i?CP.cur.b:CP.cur.a)})}
 if(CP.top<=3){c.strokeStyle='rgba(255,60,50,'+(.4+.35*sin(A.t*10))+')';c.lineWidth=3;rrp(c,BX-3,BY-3,w+6,h+6,12);c.stroke()}}};

/* ---------------- Pipe Hopper 1, 2 and 3 ---------------- */
function hopper(ver){var GT=[['mud','rgba(170,110,60,.30)'],['mud','rgba(200,110,40,.30)'],['rock','rgba(30,40,80,.52)'],['rock','rgba(40,24,30,.56)']];
 return {bg:['hop0','hop1','hop2','hop3'],tex:['mud','rock'],draw:function(){var th=LV.theme||0,cam=Math.round(LV.cam*4)/4,GY=12*T,b=BG['hop'+th];
 c.fillStyle='#20242c';c.fillRect(0,0,W0,H0);if(b){var bw=b.width/b.height*GY*1.02,o=(cam*.22)%(bw*2);for(var i=0;i<3;i++){var x=i*bw-o;if(x>W0||x+bw<0)continue;if(i%2){c.save();c.translate(x+bw,0);c.scale(-1,1);c.drawImage(b,0,0,bw+.5,GY*1.02);c.restore()}else c.drawImage(b,x,0,bw+.5,GY*1.02)}}
 shade(c,0,GY-60,W0,60,'rgba(0,0,0,0)',th>1?'rgba(0,0,10,.35)':'rgba(255,255,255,.10)',1);
 var x0=flo(cam/T),x1=min(LV.len-1,x0+VW+1),N=ver;
 /* ground is one continuous slab of soil */
 if(!LY.soil||LY.soil.k!==th+'|'+A.scale*A.dpr){var s=A.scale*A.dpr,v=cnv(T*8*s,T*3*s),g=v.getContext('2d');g.scale(s,s);var r=A.rnd(9);g.fillStyle=pat(g,GT[th][0],.26);g.fillRect(0,0,T*8,T*3);g.fillStyle=GT[th][1];g.fillRect(0,0,T*8,T*3);for(var k=0;k<34;k++){var sx=r()*T*8,sy=6+r()*T*2.6,sr=.8+r()*2.6;g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(sx+.4,sy+.7,sr*1.25,sr,0,0,7);g.fill();g.fillStyle='hsl(28,'+(8+r()*14)+'%,'+(34+r()*26)+'%)';g.beginPath();g.ellipse(sx,sy,sr*1.2,sr*.9,r(),0,7);g.fill()}shade(g,0,0,T*8,12,'rgba(0,0,0,.55)','rgba(0,0,0,0)',1);shade(g,0,T*1.2,T*8,T*1.8,'rgba(0,0,0,0)','rgba(0,0,0,.6)',1);LY.soil={k:th+'|'+s,v:v,s:s}}
 var so=LY.soil,pc=m['gfr'+th];
 for(var x=x0;x<=x1;x++)for(var y=0;y<VH;y++){var t=LV.tiles[x]&&LV.tiles[x][y];if(!t)continue;var px=x*T-cam,py=y*T,cx=px+T/2,cy=py+T/2;
  if(t===1){c.drawImage(so.v,(x%8)*T*so.s,(y-12)*T*so.s,T*so.s,T*so.s,px,py,T+.25,T+.25);var L=LV.tiles[x-1],Rr=LV.tiles[x+1];if(L&&L[y]!==1)shade(c,px,py,5,T,'rgba(0,0,0,.6)','rgba(0,0,0,0)');if(Rr&&Rr[y]!==1)shade(c,px+T-5,py,5,T,'rgba(0,0,0,0)','rgba(0,0,0,.6)')}
  else if(t===5){var left=!(LV.tiles[x-1]&&LV.tiles[x-1][y]===5);if(left||x===x0){var lx=left?px:px-T;if(!LV.tiles[x][y-1])S('pipecap',lx+T,cy,36.5);else S('pipebody',lx+T,cy,36.5)}}
  else S({2:'t_brick',3:'t_q',4:'t_stone',6:'t_used'}[t]||'t_stone',cx,cy,T+.5)}
 if(pc)for(x=x0-1;x<=x1;x++){if(LV.tiles[x]&&LV.tiles[x][12]===1){var u=pc[2]/8,h=pc[3]/u*T;c.drawImage(IMG,pc[0]+(x%8)*u,pc[1],u,pc[3],x*T-cam,GY-h*.62,T+.2,h)}}
 S('flag',LV.flag*T-cam+7.5+14.2,GY-73,30.2);
 function gs(x,w,y){c.fillStyle='rgba(0,0,0,.32)';c.beginPath();c.ellipse(x,y===undefined?GY+.5:y,w,2,0,0,7);c.fill()}
 if(N!==2)LV.coins.forEach(function(q,i){var x=q[0]*T-cam;if(x<-12||x>W0+12)return;S('coin'+flo(A.t*8+i)%4,x,q[1]*T,12.5)});
 (LV.plants||[]).forEach(function(q){if(q.dead||q.h<1)return;var x=q.cx-cam;c.save();c.beginPath();c.rect(x-20,q.ty-40,40,40);c.clip();S('plant',x,q.ty-q.h+9,20);c.restore()});
 LV.en.forEach(function(e){var x=e.x-cam+6;if(x<-20||x>W0+20)return;var F2=flo(A.t*6+e.x*.05)%2,R0=e.vx>0;if(e.dead){var d=e.dead/.3;S(e.type==='bat'?'bat1':e.type==='spike'?'urchin0':e.kp?'shell':'slug0',x,e.y+10-3*d,20,R0,0,d,.35);return}
  if(e.type==='bat')S('bat'+[0,1,2,1][flo(A.t*14)%4],x,e.y+5,30,R0);else{gs(x,8,e.y+e.h+.5);if(e.type==='spike')S('urchin'+F2,x,e.y+4.5,20.5,!R0);else if(e.kp){if(e.shell)S('shell',x,e.y+e.h-6.5,19,0,e.vx?A.t*18:0);else S('shellw'+F2,x,e.y+4,22.5,!R0)}else S('slug'+F2,x,e.y+4.6,20.5,R0,0,1,e.stun>0?.75:0)}
  if(e.stun>0){for(var k=0;k<3;k++){var a=A.t*6+k*2.1;lit(x+cos(a)*8,e.y-4+sin(a)*2.4,8,8,'#ffe07a',1)}}});
 LV.it.forEach(function(i){var x=i.x-cam+6;gs(x,6,i.y+12.5);S(i.type==='l'?'leafp':i.type==='f'?'flower':'mush',x,i.y+5.4,17)});
 (LV.veg||[]).forEach(function(v){S(['veg1','tomato','veg0','egg'][v.k],v.x-cam+5,v.y+4,17)});(N===2?LV.cher:[]).forEach(function(q){S('cherry',q[0]*T-cam,q[1]*T+sin(A.t*4+q[0]),15)});
 (LV.proj||[]).forEach(function(q){if(q.boss)S('egg',q.x-cam+4,q.y+4,11,0,A.t*9);else{lit(q.x-cam+3,q.y+3,20,20,'#ff8a1f',1);c.fillStyle='#fff3d0';c.beginPath();c.arc(q.x-cam+3,q.y+3,2,0,7);c.fill()}});
 (LV.thr||[]).forEach(function(q){S(q.src?(q.src.type==='spike'?'urchin0':q.src.type==='bat'?'bat1':'slug0'):['veg1','tomato','veg0','egg'][q.k],q.x-cam+5,q.y+5,18,0,A.t*10)});
 (LV.fb||[]).forEach(function(f){lit(f.x-cam+3,f.y+3,24,24,'#ff7a1a',1);lit(f.x-cam+3-f.vx*.03,f.y+3,18,12,'#ffb03a',.7);c.fillStyle='#fff6d8';c.beginPath();c.arc(f.x-cam+3,f.y+3,2.3,0,7);c.fill()});
 var B=LV.boss;if(B&&!B.dead&&!(B.inv>0&&flo(A.t*14)%2)){var bx=B.x-cam+B.w/2;gs(bx,13,B.y+B.h+.5);S(N===2?'boss2':'boss3',bx,B.y+B.h-(N===2?16:15),36);for(i=0;i<B.hp;i++)S('orb_red',bx-8+i*8,B.y-14,8)}
 if(N===3){var gx=LV.flag*T-cam+8,gi=flo(A.t*3)%3;c.fillStyle='rgba(0,0,0,.4)';rrp(c,gx-12,2*T-5,26,26,4);c.fill();c.fillStyle='#f3ead6';rrp(c,gx-13,2*T-7,26,26,4);c.fill();S(['mush','bigcoin','flower'][gi],gx,2*T+6,20)}
 var p=PL;if(!(p.inv>0&&flo(A.t*16)%2)){var hk=N===2?((ST.char|0)&3):N===3&&p.pw===2?4:N===3&&p.pw===3?5:0,ps=!p.ground?'j':abs(p.vx)>10?['a','s','b','s'][flo(A.t*11)%4]:'s',big=p.h>16,H=big?32:22,cx2=p.x-cam+6,fy=p.y+p.h;if(p.ground)gs(cx2,6.5,fy+.4);if(p.star>0)lit(cx2,fy-H/2,60,60,['#ffd23a','#5affc0','#ff7ad0','#7ab8ff'][flo(A.t*12)%4],.65);
  S('h'+hk+ps,cx2,fy-H/2+1.1,H*84/108,p.face<0,p.flyT>0?.25*p.face:0);if(N===3&&p.spin>0){c.strokeStyle='rgba(255,236,200,.8)';c.lineWidth=2.4;c.beginPath();c.arc(cx2,fy-H/2,17,A.t*30,A.t*30+4);c.stroke()}
  if(p.held)S(p.held.e?(p.held.e.type==='spike'?'urchin0':p.held.e.type==='bat'?'bat1':'slug0'):['veg1','tomato','veg0','egg'][p.held.k],cx2,fy-H-5,18)}
 LV.pops.forEach(function(q){tx(q.s,q.x-cam,q.y,9.5,'#fff','center',800)});
 var hg=c.createLinearGradient(0,0,0,15);hg.addColorStop(0,'rgba(10,12,18,.78)');hg.addColorStop(1,'rgba(10,12,18,.55)');c.fillStyle=hg;c.fillRect(0,0,W0,14);S('coin0',9,7,10);tx(PL.coins||0,17,10.4,9.5,'#ffe6a0','left',800,0);tx('Time '+max(0,Math.ceil(LV.time)),W0/2+(N>1?22:0),10.4,9.5,LV.time<30?'#ff9a86':'#fff','center',700,0);tx(Math.round(LV.cam/(LV.len*T-W0+1)*100)+'%',W0-5,10.4,9.5,'#fff','right',700,0);
 if(N===2){S('cherry',50,7,11);tx((p.cher||0)+'/5'+(p.star>0?'  ★ '+Math.ceil(p.star):''),58,10.4,9.5,'#ffd6d6','left',800,0)}
 if(N===3){for(i=0;i<6;i++){c.fillStyle=p.pm*6>i?(p.pm>=1&&flo(A.t*8)%2?'#fff':'#ffc83a'):'rgba(255,255,255,.22)';c.beginPath();c.moveTo(44+i*8,3.4);c.lineTo(51+i*8,7);c.lineTo(44+i*8,10.6);c.fill()}if(p.pw)S(['','mush','leafp','flower'][p.pw],102,7,12)}}}}
P.hopper=hopper(1);P.hopper2=hopper(2);P.hopper3=hopper(3);

/* ---------------- Quack Shot ---------------- */
P.duck={lazy:1,draw:function(){var p=DK.p||lvp(1),k=p.sky,b=BG['duck'+k],night=!!NIGHT[k],t=performance.now()/1000,W=W0,H=H0;
 if(!b){need('duck'+k);var g=c.createLinearGradient(0,0,0,GY);g.addColorStop(0,SKY[k][0]);g.addColorStop(1,SKY[k][1]);c.fillStyle=g;c.fillRect(0,0,W,H)}else{var bh=W*b.height/b.width;c.drawImage(b,0,b.height-34,b.width,34,0,bh-17,W,H-bh+17);c.drawImage(b,0,0,b.width,b.height,0,0,W,bh)}
 shade(c,0,GY-2,W,H-GY+2,'rgba(0,0,0,0)','rgba(0,0,0,.6)',1);
 DK.ducks.forEach(function(q){if(q.st!=='got'&&q.st!=='gone')bird(q.x,q.y,q,54,t)});
 dog(t);
 var fg='reed'+[0,0,2,3,4,1,1,5,3,2][k],q=m[fg];if(q){for(var i=0;i<2;i++){var sw=sin(t*.8+i*2)*1.6;c.save();if(i){c.translate(W,0);c.scale(-1,1)}c.globalAlpha=1;c.drawImage(IMG,q[0],q[1],q[2],q[3],-8+sw,GY+(i?12:-4),W+16,q[3]/q[2]*(W+16));c.restore()}}
 c.fillStyle='rgba(10,10,12,.72)';c.fillRect(0,H-46,W,46);c.fillStyle='rgba(255,255,255,.14)';c.fillRect(0,H-46,W,.8);
 tx('SHOTS',10,H-33,8.5,'#e9e4d6','left',800,0);var n=max(4,DK.shotsMax||4),st=min(14,78/n);for(i=0;i<n;i++)S('round',16+i*st,H-17,12.5,0,0,i<DK.shots&&DK.phase==='fly'?1:.22);
 tx('HITS',96,H-33,8.5,'#e9e4d6','left',800,0);var sp=min(20,150/p.tot);for(i=0;i<p.tot;i++){var rs=DK.res[i],x=104+i*sp,w=min(27,sp*1.55);if(rs===1)S('duck0m',x,H-18,w);else{c.globalAlpha=rs===2?.95:(i===DK.base&&DK.phase==='fly')?.6:.3;if(rs===2)Z('duck0m',x,H-18,w,1);else S('duck0m',x,H-18,w);c.globalAlpha=1;if(rs===2){c.strokeStyle='#e0523f';c.lineWidth=1.3;c.beginPath();c.moveTo(x-3.5,H-21.5);c.lineTo(x+3.5,H-14.5);c.moveTo(x+3.5,H-21.5);c.lineTo(x-3.5,H-14.5);c.stroke()}}}
 tx('Need '+p.q,W-9,H-33,9.5,'#ffd98a','right',800,0);
 if(DK.phase==='fly'&&DK.p){var tr=max(0,DK.wt/DK.p.time);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(0,0,W,5);c.fillStyle=tr<.3?'#ff5a4a':'#ffc83a';c.fillRect(0,0,W*tr,5)}
 if(DK.aim){var a=DK.aim,al=max(0,a.t/.35);lit(a.x,a.y,70*al,70*al,'#ffe0a0',al);c.globalAlpha=al;c.strokeStyle=a.hit?'#ff6a5a':'#fff';c.lineWidth=1.6;c.beginPath();c.arc(a.x,a.y,8+(1-al)*14,0,7);c.moveTo(a.x-14,a.y);c.lineTo(a.x-5,a.y);c.moveTo(a.x+5,a.y);c.lineTo(a.x+14,a.y);c.moveTo(a.x,a.y-14);c.lineTo(a.x,a.y-5);c.moveTo(a.x,a.y+5);c.lineTo(a.x,a.y+14);c.stroke();c.globalAlpha=1}
 if(DK.phase==='fly'&&DK.shots<=0&&DK.ducks.some(function(q){return q.st==='fly'}))tx('Out of shots!',W/2,60,15,'#fff','center',800);
 if(DK.phase==='intro'&&DK.pt>.2&&DK.pt<2){plate(W/2-104,H*.2-4,208,48,12);tx(WN[k],W/2,H*.2+16,13,'#ffd98a','center',800);tx('Round '+A.level+' · hit '+p.q+' of '+p.tot,W/2,H*.2+34,12.5,'#fff','center',600)}
 function bird(x,y,d,w,t){var f=d.vx<0,fr='x',r=0;if(d.st==='fall')r=(sin(d.fr)*.7+d.fr*.3)*(f?-1:1);else if(d.st!=='stun'){fr=['u','m','d','m'][flo(t*14+d.ph)%4];r=(d.vy||0)*.0022*(f?-1:1)}if(d.type===3)lit(x,y,80,64,'#ffc83a',.45);c.save();if(d.ghost)c.globalAlpha=.35+.6*abs(sin(t*5+d.ph));S('duck'+(d.type||0)+fr,x,y-2,w,f,r);c.restore();if(night&&d.type!==3&&!d.ghost)Z('duck'+(d.type||0)+fr,x,y-2,w,.3,f,r)}
 function dog(t){var d=DK.dog;if(d.st==='gone')return;
  if(d.st==='walk'||d.st==='jump'){var x,y,sn=0;if(d.st==='walk'){var u=min(1,DK.pt/2.1);x=-30+u*170;sn=sin(DK.pt*5)>.2&&u<.85;y=GY+4-abs(sin(DK.pt*9))*1.6;S(sn?'dogs'+flo(DK.pt*5)%2:'dogw'+flo(DK.pt*9)%4,x+4,y-23,86);if(sn)tx(DK.sn||'sniff sniff',x+18,y-54,10,'#fff','center',800)}else{var j=(DK.pt-2.1)/.8;x=140+j*40;y=GY+4-sin(min(1,j)*PI)*70+max(0,j-.55)*60;S('dogw0',x,y-23,86,0,-.5+j*.9)}return}
  var base=GY+46-d.r*64,bob=d.st==='dance'?abs(sin(t*9))*9:0,by=base-bob-30,n='dogh';if(d.st==='laugh')n='dogl'+flo(t*9)%2;else if(d.st==='dance')n='dogd'+flo(t*4)%2;S(n,d.x,by,80);
  if(d.st!=='laugh'){var cnt=d.st==='dance'?min(2,max(1,d.n)):min(2,d.n);if(cnt>=1)S('duck0x',d.x-25,by-34,44,0,1.35);if(cnt>=2)S('duck0x',d.x+25,by-34,44,1,-1.35)}
  var say=d.st==='laugh'?(d.say||'HA HA HA!'):d.st==='dance'?(d.say||'YIPPEE!'):(d.r>.6?d.say:'');if(say)tx(say,max(62,min(W-62,d.x)),by-54-(d.st==='laugh'?abs(sin(t*12))*4:0),13,d.st==='laugh'?'#fff1a0':'#b6ffc0','center',800)}}};
function need(n){if(BG[n]===undefined){BG[n]=null;img('b-'+n,function(i){BG[n]=i})}}

/* ---------------- sparks, words and the final grade ---------------- */
window.__fx2=function(k,dt){var o=c;c=k;var W=A.g.W,H=A.g.H;
 A.parts.forEach(function(p){p.t-=dt;if(p.ring)return;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=150*dt});A.parts=A.parts.filter(function(p){return p.t>0});
 var soft=ST.fx!==false;A.parts.forEach(function(p){if(p.ring){if(!soft)return;c.globalAlpha=min(1,p.t*2.2);c.strokeStyle='rgba(255,246,226,.9)';c.lineWidth=1.4;c.beginPath();c.arc(p.x,p.y,max(0,p.r0+(.35-p.t)*110),0,TAU);c.stroke();c.globalAlpha=1;return}
  if(soft)lit(p.x,p.y,p.s*5,p.s*5,p.c.length===4?'#ffffff':p.c.slice(0,7),min(1,p.t*2)*.85);c.globalAlpha=min(1,p.t*2.4);c.fillStyle='#fff';c.beginPath();c.arc(p.x,p.y,p.s*.34,0,7);c.fill();c.globalAlpha=1});
 A.floats.forEach(function(f){f.t-=dt;f.y-=24*dt});A.floats=A.floats.filter(function(f){return f.t>0});A.floats.forEach(function(f){var z=1+max(0,f.t-.65)*2;c.globalAlpha=min(1,f.t*2);tx(f.s,f.x,f.y,Math.round(12*z),f.c,'center',800)});c.globalAlpha=1;
 if(A.bn){A.bn.t-=dt;if(A.bn.t<=0)A.bn=null;else{var al=min(1,A.bn.t*2,max(.01,(1.8-A.bn.t)*5)),y=H*.4;c.globalAlpha=al;c.font='800 16px '+F;var sz=16,w=c.measureText(A.bn.s).width+38;if(w>W-14){sz=16*(W-52)/(w-38);w=W-14}plate(W/2-w/2,y-19,w,37,18);tx(A.bn.s,W/2,y+sz*.35,sz,'#ffe2a0','center',800);c.globalAlpha=1}}
 c=o};
var BL=null,BX2=null;
window.__post2=function(k,dt){var v=A.cv,w=v.width,h=v.height;if(!w)return;k.setTransform(1,0,0,1,0,0);
 if(m._glow!==0){if(!BL){BL=cnv(24,24);BX2=BL.getContext('2d')}var bw=max(24,Math.round(w/8)),bh=max(24,Math.round(h/8));if(BL.width!==bw){BL.width=bw;BL.height=bh}BX2.globalCompositeOperation='copy';BX2.drawImage(v,0,0,bw,bh);k.save();k.globalCompositeOperation='screen';k.globalAlpha=/^(invade|rocks|guard)$/.test(cur)?.24:.1;k.drawImage(BL,0,0,bw,bh,0,0,w,h);k.restore()}
 var g=k.createRadialGradient(w/2,h*.46,min(w,h)*.45,w/2,h/2,max(w,h)*.8);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.36)');k.fillStyle=g;k.fillRect(0,0,w,h)};

/* load, then swap the drawing over */
var me=P[cur];if(!me)return;var todo=0;
function go(){if(--todo)return;var q=cnv(IMG.width/4,IMG.height/4),g=q.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(IMG,0,0,q.width,q.height);g.globalCompositeOperation='source-in';g.fillStyle='#000';g.fillRect(0,0,q.width,q.height);SHD=q;
 var old=A.g.draw,bad=0;A.g.draw=function(k){if(bad)return old.call(A.g,k);c=k;k.save();k.imageSmoothingEnabled=true;k.imageSmoothingQuality='high';try{me.draw();k.restore()}catch(e){k.restore();if(++bad){A.g.draw=old;window.__fx2=window.__post2=null;if(window.console)console.error('real art',cur,e)}}};D.documentElement.classList.add('ps-real')}
todo++;img('a-'+cur,function(i){IMG=i;go()});
(me.tex||[]).forEach(function(n){todo++;img('t-'+n,function(i){TX[n]=i;go()})});
(me.bg||[]).forEach(function(n){todo++;img('b-'+n,function(i){BG[n]=i;go()})});
})();
