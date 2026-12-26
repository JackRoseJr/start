
(function(){
'use strict';
/* ---------- shared effects: deal + win animations ---------- */
/* ---------- shared effects: deal + win animations ---------- */
var FX=(function(){
  var DEALS=['fly','drop','spin','fan','scatter','rise','slideL','slideR','zoom','pop','flipin','cornerTL','cornerTR','cornerBL','cornerBR','burst','swirl','tumble','zigzag','hurl'],
  WINS=['confetti','fireworks','rain','bounce','stars','balloons','snow','hearts','coins','sparkle','rings','spiral','meteor','lanterns','bubbles','beams','petals','digits','fountain','equalizer','rainbow'];
  var DEAL_LABELS={fly:'Fly',drop:'Drop',spin:'Spin',fan:'Fan',scatter:'Scatter',rise:'Rise',slideL:'Slide left',slideR:'Slide right',zoom:'Zoom in',pop:'Pop',flipin:'Flip in',cornerTL:'Top-left',cornerTR:'Top-right',cornerBL:'Bottom-left',cornerBR:'Bottom-right',burst:'Burst',swirl:'Swirl',tumble:'Tumble',zigzag:'Zig-zag',hurl:'Hurl'};
  var WIN_LABELS={confetti:'Confetti',fireworks:'Fireworks',rain:'Suit rain',bounce:'Cascade',stars:'Stars',balloons:'Balloons',snow:'Snowfall',hearts:'Hearts',coins:'Gold coins',sparkle:'Sparkle',rings:'Ripples',spiral:'Spiral',meteor:'Meteors',lanterns:'Lanterns',bubbles:'Bubbles',beams:'Light beams',petals:'Petals',digits:'Digit rain',fountain:'Fountain',equalizer:'Equalizer',rainbow:'Rainbow'};
  var cur='fly',on=false,cv=null,raf=0,zz=false;
  function pick(a){return a[Math.floor(Math.random()*a.length)]}
  function begin(style){clearTimeout(tm);on=true;cur=(style==='random'||!style)?pick(DEALS):style}
  var tm=0;
  function end(){on=false}
  function finish(els,ms){clearTimeout(tm);tm=setTimeout(function(){clean(els);on=false},ms)}
  // returns [x0,y0] start position for a card that will land at (tx,ty); sets start look, then schedules the landing look
  function start(el,tx,ty,sx,sy,W,H,w){
    if(!on||cur==='off')return [sx,sy];
    var x=sx,y=sy;el.style.opacity='0';
    if(cur==='fly'){el.style.rotate=(Math.random()*40-20)+'deg'}
    else if(cur==='drop'){x=tx;y=-w*2;el.style.rotate=(Math.random()*30-15)+'deg'}
    else if(cur==='spin'){x=tx;y=ty;el.style.scale='0';el.style.rotate='540deg'}
    else if(cur==='fan'){x=W/2-w/2;y=H+w;el.style.rotate=(Math.random()*160-80)+'deg'}
    else if(cur==='rise'){x=tx;y=H+w;el.style.rotate=(Math.random()*20-10)+'deg'}
    else if(cur==='slideL'){x=-2*w;y=ty}
    else if(cur==='slideR'){x=W+w;y=ty}
    else if(cur==='zoom'){x=tx;y=ty;el.style.scale='3'}
    else if(cur==='pop'){x=tx;y=ty;el.style.scale='0'}
    else if(cur==='flipin'){x=tx;y=ty;el.style.rotate='180deg';el.style.scale='.3'}
    else if(cur==='cornerTL'){x=-w;y=-w;el.style.rotate='-90deg'}
    else if(cur==='cornerTR'){x=W;y=-w;el.style.rotate='90deg'}
    else if(cur==='cornerBL'){x=-w;y=H;el.style.rotate='90deg'}
    else if(cur==='cornerBR'){x=W;y=H;el.style.rotate='-90deg'}
    else if(cur==='burst'){x=W/2-w/2;y=H/2-w;el.style.scale='.2';el.style.rotate=(Math.random()*360-180)+'deg'}
    else if(cur==='swirl'){x=W/2-w/2;y=H/2-w;el.style.scale='0';el.style.rotate='1080deg'}
    else if(cur==='tumble'){x=tx+(Math.random()*2-1)*w*3;y=-2*w;el.style.rotate=(Math.random()<.5?-1:1)*720+'deg'}
    else if(cur==='zigzag'){zz=!zz;x=zz?-2*w:W+w;y=ty-w*2;el.style.rotate=(zz?-1:1)*40+'deg'}
    else if(cur==='hurl'){x=sx;y=sy;el.style.scale='.3';el.style.rotate='720deg'}
    else{var side=Math.floor(Math.random()*4);x=side<2?(side?W+w:-2*w):Math.random()*W;y=side>=2?(side===2?-2*w:H+w):Math.random()*H;el.style.rotate=(Math.random()*720-360)+'deg'}
    el.style.transitionDuration=(cur==='fly'||cur==='hurl'?'.45s':'.6s')+',.6s,.6s,.3s';
    setTimeout(function(){el.style.opacity='1';el.style.rotate='0deg';el.style.scale='1'},30);
    return [x,y];
  }
  function clean(els){Object.keys(els).forEach(function(k){var e=els[k];e.style.transitionDuration='';e.style.transitionDelay='';e.style.rotate='';e.style.scale='';e.style.opacity=''})}
  /* ----- win ----- */
  function canvas(){
    if(cv)cv.remove();cv=document.createElement('canvas');cv.id='fxc';var d=window.devicePixelRatio||1;
    cv.width=innerWidth*d;cv.height=innerHeight*d;document.body.appendChild(cv);var g=cv.getContext('2d');g.scale(d,d);return g;
  }

  /* ----- extra win animations: whole-frame drawers; S = persistent state ----- */
  var EX={};
  function rr(a,b){return a+Math.random()*(b-a)}
  function sprites(list,n,vyMin,vyMax,sway,fromBottom,size){return function(g,S,dt,el,W,H){
    if(!S.p){S.p=[];for(var i=0;i<n;i++)S.p.push({x:rr(0,W),y:fromBottom?rr(H,H*1.8):rr(-H,0),vy:fromBottom?-rr(vyMin,vyMax):rr(vyMin,vyMax),s:rr(size[0],size[1]),t:list[Math.floor(Math.random()*list.length)],ph:rr(0,6),r:rr(-.5,.5)})}
    S.p.forEach(function(p){p.y+=p.vy*dt;p.x+=Math.sin(el*1.6+p.ph)*sway*dt;g.save();g.translate(p.x,p.y);g.rotate(Math.sin(el*1.3+p.ph)*.5);g.font=p.s+'px serif';g.textAlign='center';g.fillText(p.t,0,0);g.restore()})}}
  EX.snow=function(g,S,dt,el,W,H){if(!S.p){S.p=[];for(var i=0;i<130;i++)S.p.push({x:rr(0,W),y:rr(-H,0),vy:rr(50,160),r:rr(2,6),ph:rr(0,6)})}
    g.fillStyle='rgba(255,255,255,.92)';S.p.forEach(function(p){p.y+=p.vy*dt;p.x+=Math.sin(el*1.4+p.ph)*28*dt;g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill()})};
  EX.hearts=sprites(['❤️','💖','💗','💕','♥'],36,110,300,40,true,[28,60]);
  EX.lanterns=sprites(['🏮','🏮','✨','🏮'],26,70,160,30,true,[36,66]);
  EX.petals=sprites(['🌸','🌸','🌺','🌼','🌷'],44,60,170,70,false,[24,44]);
  EX.coins=function(g,S,dt,el,W,H){if(!S.p){S.p=[];for(var i=0;i<70;i++)S.p.push({x:rr(0,W),y:rr(-H,0),vy:rr(200,420),r:rr(12,22),ph:rr(0,6),sp:rr(4,9)})}
    S.p.forEach(function(p){p.y+=p.vy*dt;var sx=Math.abs(Math.cos(el*p.sp+p.ph));g.save();g.translate(p.x,p.y);g.scale(Math.max(.15,sx),1);g.fillStyle='#ffc83d';g.beginPath();g.arc(0,0,p.r,0,6.283);g.fill();g.strokeStyle='#b8860b';g.lineWidth=2.5;g.stroke();g.fillStyle='#b8860b';g.font='900 '+p.r+'px sans-serif';g.textAlign='center';g.fillText('$',0,p.r*.35);g.restore()})};
  EX.sparkle=function(g,S,dt,el,W,H){if(!S.p)S.p=[];if(Math.random()<.6)for(var k=0;k<3;k++)S.p.push({x:rr(0,W),y:rr(0,H),life:1,s:rr(14,38),c:['#fff','#ffe58a','#9fe8ff','#ffb3d9'][Math.floor(Math.random()*4)]});
    S.p=S.p.filter(function(p){return p.life>0});S.p.forEach(function(p){p.life-=dt*1.1;var a=Math.sin(Math.max(0,p.life)*Math.PI),s=p.s*a;g.globalAlpha=a;g.fillStyle=p.c;g.beginPath();g.moveTo(p.x,p.y-s);g.quadraticCurveTo(p.x,p.y,p.x+s,p.y);g.quadraticCurveTo(p.x,p.y,p.x,p.y+s);g.quadraticCurveTo(p.x,p.y,p.x-s,p.y);g.quadraticCurveTo(p.x,p.y,p.x,p.y-s);g.fill()});g.globalAlpha=1};
  EX.rings=function(g,S,dt,el,W,H){if(!S.p)S.p=[];S.n=(S.n||0)+dt;if(S.n>.28){S.n=0;S.p.push({x:rr(W*.15,W*.85),y:rr(H*.15,H*.85),r:0,c:['#4fd1ff','#ffc83d','#ff5c7a','#7cff8a','#c48bff'][Math.floor(Math.random()*5)]})}
    S.p=S.p.filter(function(p){return p.r<260});S.p.forEach(function(p){p.r+=dt*230;g.globalAlpha=Math.max(0,1-p.r/260);g.strokeStyle=p.c;g.lineWidth=5;g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.stroke();g.beginPath();g.arc(p.x,p.y,p.r*.6,0,6.283);g.stroke()});g.globalAlpha=1};
  EX.spiral=function(g,S,dt,el,W,H){if(!S.p){S.p=[];for(var i=0;i<140;i++)S.p.push({a:rr(0,6.283),d:rr(0,1),c:['#ffc83d','#ff5c7a','#4fd1ff','#7cff8a','#c48bff','#fff'][i%6]})}
    S.p.forEach(function(p){p.a+=dt*2.2;p.d+=dt*.42;if(p.d>1.3)p.d=0;var r=p.d*Math.max(W,H)*.75;g.globalAlpha=Math.max(0,1.2-p.d);g.fillStyle=p.c;g.beginPath();g.arc(W/2+Math.cos(p.a+p.d*5)*r,H/2+Math.sin(p.a+p.d*5)*r,3+p.d*7,0,6.283);g.fill()});g.globalAlpha=1};
  EX.meteor=function(g,S,dt,el,W,H){if(!S.p)S.p=[];if(Math.random()<.35)S.p.push({x:rr(W*.2,W*1.2),y:rr(-120,H*.3),vx:-rr(380,700),vy:rr(380,700),l:rr(60,150)});
    S.p=S.p.filter(function(p){return p.x>-200&&p.y<H+200});S.p.forEach(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;var n=Math.hypot(p.vx,p.vy),ux=p.vx/n,uy=p.vy/n,gr=g.createLinearGradient(p.x,p.y,p.x-ux*p.l,p.y-uy*p.l);gr.addColorStop(0,'#fff');gr.addColorStop(1,'rgba(255,200,61,0)');g.strokeStyle=gr;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-ux*p.l,p.y-uy*p.l);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,4,0,6.283);g.fill()})};
  EX.bubbles=function(g,S,dt,el,W,H){if(!S.p){S.p=[];for(var i=0;i<55;i++)S.p.push({x:rr(0,W),y:rr(H,H*1.7),vy:-rr(60,200),r:rr(10,44),ph:rr(0,6)})}
    S.p.forEach(function(p){p.y+=p.vy*dt;p.x+=Math.sin(el*1.5+p.ph)*24*dt;g.strokeStyle='rgba(170,235,255,.9)';g.fillStyle='rgba(170,235,255,.16)';g.lineWidth=2.5;g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(p.x-p.r*.35,p.y-p.r*.35,p.r*.18,0,6.283);g.fill()})};
  EX.beams=function(g,S,dt,el,W,H){var cx=W/2,cy=H*.55,L=Math.max(W,H)*1.3,cols=['#ffc83d','#ff5c7a','#4fd1ff','#7cff8a','#c48bff','#ffffff'];g.globalCompositeOperation='lighter';
    for(var i=0;i<8;i++){var a=el*.9*(i%2?-1:1)+i*.785,gr=g.createLinearGradient(cx,cy,cx+Math.cos(a)*L,cy+Math.sin(a)*L);gr.addColorStop(0,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,L,a-.07,a+.07);g.closePath();g.fill()}g.globalCompositeOperation='source-over'};
  EX.digits=function(g,S,dt,el,W,H){if(!S.p){S.p=[];var n=Math.floor(W/26);for(var i=0;i<n;i++)S.p.push({x:i*26+8,y:rr(-H,0),vy:rr(160,380),t:[]})}
    g.font='900 22px monospace';S.p.forEach(function(p){p.y+=p.vy*dt;for(var k=0;k<9;k++){g.globalAlpha=Math.max(0,1-k*.12);g.fillStyle=k?'#3ddc6b':'#d8ffe3';g.fillText(String((Math.floor(el*9+p.x*7+k*3))%9+1),p.x,p.y-k*24)}if(p.y-220>H)p.y=rr(-200,0)});g.globalAlpha=1};
  EX.fountain=function(g,S,dt,el,W,H){if(!S.p)S.p=[];for(var k=0;k<5;k++)S.p.push({x:W/2,y:H,vx:rr(-170,170),vy:-rr(560,900),c:['#ffc83d','#ff5c7a','#4fd1ff','#7cff8a','#c48bff','#fff'][Math.floor(Math.random()*6)],r:rr(3,7)});
    S.p=S.p.filter(function(p){return p.y<H+40});S.p.forEach(function(p){p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill()})};
  EX.equalizer=function(g,S,dt,el,W,H){var n=Math.max(8,Math.floor(W/34)),bw=W/n,cols=['#ff5c7a','#ffc83d','#7cff8a','#4fd1ff','#c48bff'];
    for(var i=0;i<n;i++){var h=(Math.sin(el*5+i*.7)*.5+.5)*(Math.sin(el*2.3+i*1.9)*.3+.7)*H*.55+20;g.fillStyle=cols[i%5];g.fillRect(i*bw+3,H-h,bw-6,h);g.fillStyle='rgba(255,255,255,.7)';g.fillRect(i*bw+3,H-h-8,bw-6,5)}};
  EX.rainbow=function(g,S,dt,el,W,H){var cols=['#ff4d4d','#ff9f40','#ffe14d','#4ddc6b','#4fa8ff','#8b5cf6'],cx=W/2,cy=H*.7,k=Math.min(1,el/1.1);g.lineWidth=22;
    cols.forEach(function(c,i){var r=Math.min(W*.46,260)-i*20;g.strokeStyle=c;g.globalAlpha=.92;g.beginPath();g.arc(cx,cy,r,Math.PI,Math.PI+Math.PI*k);g.stroke()});g.globalAlpha=1;
    g.font='54px serif';g.textAlign='center';g.fillText('☁️',cx-Math.min(W*.46,260),cy+20);g.fillText('☁️',cx+Math.min(W*.46,260),cy+20);
    if(!S.p){S.p=[];for(var i=0;i<40;i++)S.p.push({x:rr(0,W),y:rr(-H*.6,0),vy:rr(100,260),c:cols[i%6]})}S.p.forEach(function(p){p.y+=p.vy*dt;g.fillStyle=p.c;g.fillRect(p.x,p.y,6,12)})};
  function win(style){
    if(style==='off')return;if(!style||style==='random')style=pick(WINS);
    cancelAnimationFrame(raf);var g=canvas(),W=innerWidth,H=innerHeight,P=[],t0=performance.now(),T=3800,cols=['#ffc83d','#ff5c7a','#4fd1ff','#7cff8a','#c48bff','#fff'];
    function R(a,b){return a+Math.random()*(b-a)}
    var fireAt=[0,.35,.75,1.2,1.7,2.2],fired=0,clear=true,EXS=null;
    if(style==='confetti'){for(var i=0;i<170;i++)P.push({x:R(0,W),y:R(-H,0),vx:R(-60,60),vy:R(120,320),r:R(0,6),vr:R(-8,8),w:R(6,12),h:R(10,18),c:pick(cols)})}
    if(style==='rain'){var su=['♠','♥','♦','♣'];for(var i=0;i<60;i++){var k=Math.floor(Math.random()*4);P.push({x:R(0,W),y:R(-H,0),vy:R(140,380),s:R(26,60),t:su[k],c:k===1||k===2?'#ff5c7a':'#ffffff',ph:R(0,6),vx:R(-20,20)})}}
    if(style==='bounce'){clear=false;var rk=['A','K','Q','J','10','9','8','7'],su2=['♠','♥','♦','♣'];for(var i=0;i<14;i++)P.push({x:R(40,W-80),y:R(-300,-40),vx:R(-190,190),vy:R(0,120),w:54,h:76,t:rk[i%8]+su2[i%4],c:i%4===1||i%4===2?'#d02a3a':'#111',born:i*160})}
    if(style==='stars'){for(var i=0;i<90;i++){var a=R(0,6.283),sp=R(120,520);P.push({x:W/2,y:H/2,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,s:R(14,40),r:R(0,6),vr:R(-6,6),c:pick(['#ffc83d','#ffe58a','#fff','#ff9f40'])})}}
    if(style==='balloons'){var bc=['🎈','🎈','⭐','🎉','🎈'];for(var i=0;i<28;i++)P.push({x:R(0,W),y:R(H,H*1.8),vy:R(-260,-120),s:R(34,64),t:pick(bc),ph:R(0,6)})}
    var last=t0;
    function frame(now){
      var el=(now-t0)/1000,dt=Math.min(.05,(now-last)/1000);last=now;
      if(clear)g.clearRect(0,0,W,H);
      if(EX[style]){if(!EXS)EXS={};EX[style](g,EXS,dt,el,W,H)}
      else if(style==='fireworks'){
        g.fillStyle='rgba(0,0,0,.0)';
        while(fired<fireAt.length&&el>=fireAt[fired]){var cx=R(W*.15,W*.85),cy=R(H*.15,H*.5),c=pick(cols),n=70;for(var i=0;i<n;i++){var a=i/n*6.283+R(-.1,.1),sp=R(90,330);P.push({x:cx,y:cy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,c:c})}fired++}
        P.forEach(function(p){p.vy+=240*dt;p.vx*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*.62;if(p.life>0){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,3.2,0,6.283);g.fill()}});g.globalAlpha=1;
      }else P.forEach(function(p){
        if(style==='confetti'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.w/2,-p.h/2,p.w,p.h);g.restore()}
        else if(style==='rain'){p.y+=p.vy*dt;p.x+=Math.sin(el*2+p.ph)*30*dt+p.vx*dt;g.font='900 '+p.s+'px sans-serif';g.fillStyle=p.c;g.globalAlpha=.9;g.fillText(p.t,p.x,p.y);g.globalAlpha=1}
        else if(style==='bounce'){if(el*1000<p.born)return;p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y+p.h>H){p.y=H-p.h;p.vy*=-.78;if(Math.abs(p.vy)<40)p.vy=-40}if(p.x<0||p.x+p.w>W){p.vx*=-1;p.x=Math.max(0,Math.min(W-p.w,p.x))}
          g.fillStyle='#fffdf5';g.strokeStyle='#999';g.lineWidth=1.5;g.beginPath();if(g.roundRect)g.roundRect(p.x,p.y,p.w,p.h,7);else g.rect(p.x,p.y,p.w,p.h);g.fill();g.stroke();g.fillStyle=p.c;g.font='900 24px sans-serif';g.fillText(p.t,p.x+6,p.y+32)}
        else if(style==='stars'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.992;p.vy*=.992;p.r+=p.vr*dt;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.globalAlpha=Math.max(0,1-el/T*1000*.95);g.fillStyle=p.c;g.font='900 '+p.s+'px sans-serif';g.textAlign='center';g.fillText('★',0,p.s/3);g.restore()}
        else if(style==='balloons'){p.y+=p.vy*dt;p.x+=Math.sin(el*2+p.ph)*40*dt;g.font=p.s+'px serif';g.fillText(p.t,p.x,p.y)}
      });
      if(el*1000<T)raf=requestAnimationFrame(frame);else{if(cv){cv.remove();cv=null}}
    }
    raf=requestAnimationFrame(frame);
  }
  return {finish:finish,DEAL_LABELS:DEAL_LABELS,WIN_LABELS:WIN_LABELS,begin:begin,end:end,start:start,clean:clean,win:win,DEALS:DEALS,WINS:WINS,get on(){return on}};
})();



/* ---------- boards: height-map layouts ---------- */
/* ---------- boards: height-map layouts ---------- */
var MJ_CATS=['Classic','Pyramid','Diamond','Moat','Pillars','Stairs','Cross','Hourglass','Shapes','Brick','Blobs'];
var MJ_BOARDS=(function(){
  var out=[];
  function rngm(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function fromH(H,gx,gy){ // H[j][i]=height -> slots
    var sl=[];for(var j=0;j<H.length;j++)for(var i=0;i<H[j].length;i++)for(var z=0;z<H[j][i];z++)sl.push({x:2*i+(gx||0),y:2*j+(gy||0),z:z});
    return sl;
  }
  function grid(GW,GH,f,cap){var H=[];for(var j=0;j<GH;j++){var r=[];for(var i=0;i<GW;i++){var v=Math.floor(f(i,j,(GW-1)/2,(GH-1)/2));r.push(Math.max(0,Math.min(cap||4,v)))}H.push(r)}return H}
  function erode(mask,cap){ // mask rows of 0/1 -> heights by distance to edge
    var GH=mask.length,GW=mask[0].length,H=[];
    for(var j=0;j<GH;j++){H.push([]);for(var i=0;i<GW;i++){
      if(!mask[j][i]){H[j].push(0);continue}
      var d=1;while(d<cap){var ok=true;for(var dy=-d;dy<=d&&ok;dy++)for(var dx=-d;dx<=d;dx++){var jj=j+dy,ii=i+dx;if(jj<0||ii<0||jj>=GH||ii>=GW||!mask[jj][ii]){ok=false;break}}if(!ok)break;d++}
      H[j].push(d)}}
    return H;
  }
  function add(cat,name,slots){
    slots=slots.slice();if(slots.length%2){ // drop the highest, right-most tile
      var bi=0;slots.forEach(function(s,i){var b=slots[bi];if(s.z>b.z||(s.z===b.z&&(s.y>b.y||(s.y===b.y&&s.x>b.x))))bi=i});slots.splice(bi,1)}
    var dup=out.filter(function(o){return o.name===name||o.name.indexOf(name+' ')===0}).length;if(dup)name+=' '+(dup+1);
    out.push({cat:cat,name:name,slots:slots});
  }
  // 1 Pyramid
  [[4,4],[5,4],[6,4],[5,5],[6,5],[7,5],[6,6],[7,6],[8,6],[8,7]].forEach(function(s){
    add('Pyramid','Pyramid '+s[0]+'×'+s[1],fromH(grid(s[0],s[1],function(i,j,cx,cy){return Math.min(i,j,s[0]-1-i,s[1]-1-j)+1},4)))});
  // 2 Diamond
  [[5,5,3.2],[6,5,3],[7,5,3],[5,7,3],[7,7,3.4],[8,6,3.6],[8,7,4],[6,7,3.2],[7,6,3.2],[8,8,4]].forEach(function(s){
    add('Diamond','Diamond '+s[0]+'×'+s[1],fromH(grid(s[0],s[1],function(i,j,cx,cy){return s[2]-(Math.abs(i-cx)+Math.abs(j-cy))+1},3)))});
  // 3 Moat (rings separated by a gap)
  [[6,6],[7,6],[7,7],[8,6],[8,7],[6,8],[8,8],[7,8],[5,7],[6,7]].forEach(function(s){
    add('Moat','Moat '+s[0]+'×'+s[1],fromH(grid(s[0],s[1],function(i,j){var d=Math.min(i,j,s[0]-1-i,s[1]-1-j);return d===1?0:(d%2===0?2:1)+(d>=2?1:0)},3)))});
  // 4 Pillars
  [[5,5,3],[6,5,3],[7,5,3],[5,7,3],[7,7,3],[6,6,4],[8,5,3],[8,6,3],[7,6,4],[8,7,4]].forEach(function(s){
    add('Pillars','Pillars '+s[0]+'×'+s[1],fromH(grid(s[0],s[1],function(i,j){return (i%2===0&&j%2===0)?s[2]:((i%2===1&&j%2===1)?0:1)},4)))});
  // 5 Stairs
  [[5,4,0],[6,4,0],[7,4,0],[8,4,0],[6,5,0],[7,5,0],[8,5,0],[7,5,1],[8,6,1],[8,5,1]].forEach(function(s){
    add('Stairs',(s[2]?'Valley ':'Stairs ')+s[0]+'×'+s[1],fromH(grid(s[0],s[1],function(i,j,cx,cy){return s[2]?Math.abs(i-cx)*.8+1:(i*(3.99)/(s[0]-1))+1},s[2]?3:4)))});
  // 6 Cross
  [[5,5,0],[7,7,0],[6,6,0],[8,8,0],[7,5,0],[5,7,0],[8,6,0],[6,8,0],[7,7,1],[8,8,1]].forEach(function(s){
    add('Cross','Cross '+s[0]+'×'+s[1],fromH(grid(s[0],s[1],function(i,j,cx,cy){var a=Math.abs(i-cx),b=Math.abs(j-cy),w=s[2]?1.7:1.1;if(a>w&&b>w)return 0;return 1+(a<=w&&b<=w?2:0)},3)))});
  // 7 Hourglass
  [[6,5],[7,5],[8,5],[6,7],[7,7],[8,7],[8,6],[7,6],[6,6],[8,8]].forEach(function(s){
    add('Hourglass','Hourglass '+s[0]+'×'+s[1],fromH(grid(s[0],s[1],function(i,j,cx,cy){var w=(Math.abs(j-cy)+.6)/(cy+.6)*(s[0]/2);return Math.abs(i-cx)<=w-.2?1+(Math.abs(j-cy)<1.2?1:0)+(Math.abs(j-cy)<.6&&Math.abs(i-cx)<1.2?1:0):0},3)))});
  // 8 Shapes (bitmaps)
  var SH={
   Heart:['.##..##.','########','########','.######.','..####..','...##...'],
   Star:['...##...','...##...','########','.######.','..####..','.##..##.','##....##'],
   Arrow:['...##...','..####..','.######.','########','..####..','..####..','..####..'],
   Ring:['..####..','.######.','###..###','###..###','.######.','..####..'],
   House:['...##...','..####..','.######.','########','########','###..###','###..###'],
   Tree:['...##...','..####..','.######.','..####..','.######.','########','...##...','...##...'],
   Moon:['..####..','.####...','####....','####....','####....','.####...','..####..'],
   Letter:['########','###..###','###..###','########','###..###','###..###','###..###'],
   Butterfly:['##....##','####..####'.slice(0,8),'########','.######.','########','####..##'.replace('##','##'),'##....##'],
   Fish:['..####..','.######.','########','#.####.#','########','.######.','..####..']
  };
  Object.keys(SH).forEach(function(k){
    var rows=SH[k].map(function(r){return r.slice(0,8).padEnd(8,'.')}),mask=rows.map(function(r){return r.split('').map(function(c){return c==='#'?1:0})});
    add('Shapes',k,fromH(erode(mask,3)))});
  // 9 Brick (half-step staggered pyramid)
  [[4,4],[5,4],[6,4],[5,5],[6,5],[7,5],[6,6],[7,6],[8,5],[8,4]].forEach(function(s){
    var sl=[];for(var z=0;z<4;z++){var c=s[0]-z,r=s[1]-z;if(c<=0||r<=0||(c*r<2&&z>0))break;for(var j=0;j<r;j++)for(var i=0;i<c;i++)sl.push({x:2*i+z,y:2*j+z,z:z})}
    add('Brick','Brick '+s[0]+'×'+s[1],sl)});
  // 10 Blobs (mirrored random shapes)
  for(var sd=1;sd<=10;sd++){
    var r=rngm(sd*7919+11),GW=6+(sd%3)*1+ (sd>6?1:0),GH=6+(sd%2)+(sd>4?1:0),half=Math.ceil(GW/2),mask=[];
    for(var j=0;j<GH;j++){var row=[];for(var i=0;i<half;i++){var cx=(half-.5),d=Math.hypot((i-cx+.5)/(half),(j-(GH-1)/2)/(GH/2));row.push(r()<.95-d*.55?1:0)}
      var full=row.concat(row.slice(0,GW-half).reverse());mask.push(full.slice(0,GW))}
    // ensure connected-ish: fill centre column
    for(var j2=0;j2<GH;j2++)mask[j2][Math.floor(GW/2)]=1;
    add('Blobs','Blob '+sd,fromH(erode(mask,3)))}
  // 150 extra layouts
  function addN(cat,label,H,need){var sl=fromH(H);if(sl.length<40||sl.length>144)return false;add(cat,label,sl);return true}
  function many(cat,label,n,mk){var got=0,sd=1;while(got<n&&sd<400){var H=mk(sd,got+1);if(H&&addN(cat,label+' '+(got+1),H))got++;sd++}}
  function mirror(GW,GH,r,p,cap){var half=Math.ceil(GW/2),mask=[];for(var j=0;j<GH;j++){var row=[];for(var i=0;i<half;i++){var cx=half-.5,d=Math.hypot((i-cx+.5)/half,(j-(GH-1)/2)/(GH/2));row.push(r()<p-d*.4?1:0)}mask.push(row.concat(row.slice(0,GW-half).reverse()).slice(0,GW))}return erode(mask,cap)}
  many('Mirror','Mirror',30,function(sd){var r=rngm(sd*104729+5);return mirror(6+sd%4,6+(sd>>2)%3,r,.97,2+sd%3)});
  many('Rings','Rings',20,function(sd){var GW=7+sd%3,GH=7+(sd>>1)%3;return grid(GW,GH,function(i,j){var d=Math.min(i,j,GW-1-i,GH-1-j);var v=[3,0,2,1][(d+sd)%4];return v},3)});
  many('Stripes','Stripes',20,function(sd){var GW=6+sd%3,GH=6+(sd>>1)%3,m=sd%2,h=1+sd%3;return grid(GW,GH,function(i,j){var q=m?i:j;return q%3===1?0:h+(q%3===2?1:0)},4)});
  many('Towers','Towers',20,function(sd){var r=rngm(sd*7727+3),GW=7,GH=6,t=[];for(var k=0;k<4;k++)t.push([Math.floor(r()*GW),Math.floor(r()*GH)]);return grid(GW,GH,function(i,j){var b=0;t.forEach(function(p){b=Math.max(b,4-(Math.abs(i-p[0])+Math.abs(j-p[1])))});return b},4)});
  many('Spiral','Spiral',20,function(sd){var GW=7+sd%3,GH=7+(sd>>1)%2,mask=[];for(var j=0;j<GH;j++){mask.push([]);for(var i=0;i<GW;i++)mask[j].push(0)}
    var x=0,y=0,dx=1,dy=0,steps=GW*GH,gap=2+sd%2;for(var k=0;k<steps;k++){mask[y][x]=1;var nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=GW||ny>=GH||(mask[ny][nx])){var t=dx;dx=-dy;dy=t;nx=x+dx;ny=y+dy;if(nx<0||ny<0||nx>=GW||ny>=GH||mask[ny][nx])break}
      var ax=nx+dx,ay=ny+dy;x=nx;y=ny}
    for(var j2=0;j2<GH;j2++)for(var i2=0;i2<GW;i2++)if((i2+j2+sd)%gap===0&&mask[j2][i2]&&i2%2===0)mask[j2][i2]=1;return erode(mask,2+sd%2)});
  many('Checker','Checker',20,function(sd){var GW=6+sd%3,GH=5+(sd>>1)%3,a=1+sd%3,b=(sd>>1)%2?0:1;return grid(GW,GH,function(i,j){return (i+j)%2?a:b+1},3)});
  many('Scatter','Scatter',20,function(sd){var r=rngm(sd*15485863+7),GW=8,GH=6,q=[];for(var j=0;j<GH/2;j++){q.push([]);for(var i=0;i<GW/2;i++)q[j].push(r()<.78?1:0)}
    var mask=[];for(var j2=0;j2<GH;j2++){var qr=q[j2<GH/2?j2:GH-1-j2];mask.push(qr.concat(qr.slice().reverse()))}return erode(mask,2+sd%2)});
  /* the classic turtle: 144 tiles, five layers */
  (function(){var sl=[];function row(z,y,a,b){for(var x=a;x<=b;x++)sl.push({x:x*2-2,y:y*2,z:z})}
    [[2,13],[4,11],[3,12],[2,13],[2,13],[3,12],[4,11],[2,13]].forEach(function(r,y){row(0,y,r[0],r[1])});sl.push({x:0,y:7,z:0},{x:26,y:7,z:0},{x:28,y:7,z:0});
    for(var y=1;y<7;y++)row(1,y,5,10);for(y=2;y<6;y++)row(2,y,6,9);for(y=3;y<5;y++)row(3,y,7,8);sl.push({x:13,y:7,z:4});out.push({name:'Turtle',cat:'Classic',slots:sl})})();
  return out;
})();

MJ_BOARDS.forEach(function(b){if(MJ_CATS.indexOf(b.cat)<0)MJ_CATS.push(b.cat)});MJ_CATS=MJ_CATS.filter(function(c){return MJ_BOARDS.some(function(b){return b.cat===c})});
var $=function(id){return document.getElementById(id)};
var LINK_HTML='<a class="xlink" data-go="hub">🏠 Home</a><a class="xlink" data-go="golf">⛳ Golf</a><a class="xlink" data-go="klondike">♠ Klondike</a><a class="xlink" data-go="freecell">♣ FreeCell</a><a class="xlink" data-go="sudoku">▦ Sudoku</a><a class="xlink" data-go="wordsearch">🔎 Word Search</a>';
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function todayStr(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function fmt(t){t=Math.max(0,Math.floor(t));var m=Math.floor(t/60),s=t%60;return m+':'+(s<10?'0':'')+s}
function newSeed(){return Math.floor(Math.random()*1e9)}

/* ---------- tiles ---------- */
var TI={},TYPES=[];
(function(){
  ['c','d','b'].forEach(function(s){for(var n=1;n<=9;n++){TI[s+n]={k:s+n,m:s+n,s:s,n:n};TYPES.push(s+n)}});
  ['E','S','W','N'].forEach(function(w){TI['w'+w]={k:'w'+w,m:'w'+w,s:'w',n:w};TYPES.push('w'+w)});
  ['R','G','W'].forEach(function(d){TI['g'+d]={k:'g'+d,m:'g'+d,s:'g',n:d};TYPES.push('g'+d)});
  for(var f=0;f<8;f++)TI['f'+f]={k:'f'+f,m:'f',s:'f',n:f};
})();
var FACES=['🌸','🌼','🌺','🌷','🌱','☀️','🍂','❄️'];
var CN=['','一','二','三','四','五','六','七','八','九'];
var DOTP={1:[[1,1]],2:[[1,0],[1,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]],7:[[0,0],[2,0],[0,1],[1,1],[2,1],[0,2],[2,2]],8:[[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[1,2],[2,2]],9:[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]]};
var DC=['#1d5fd1','#12853f','#d4202a'];
function dotsSvg(n){
  var h='<svg viewBox="0 0 30 39">';
  if(n===1)return h+'<circle cx="15" cy="19.5" r="13" fill="#d4202a"/><circle cx="15" cy="19.5" r="9.5" fill="#fff"/><circle cx="15" cy="19.5" r="7" fill="#12853f"/><circle cx="15" cy="19.5" r="3.2" fill="#d4202a"/></svg>';
  DOTP[n].forEach(function(p,i){var x=6+p[0]*9,y=7.5+p[1]*12,c=DC[(n===5&&p[0]===1&&p[1]===1)?2:(i%2?1:0)];
    h+='<circle cx="'+x+'" cy="'+y+'" r="4.6" fill="'+c+'"/><circle cx="'+x+'" cy="'+y+'" r="2.4" fill="#fff" opacity=".85"/><circle cx="'+x+'" cy="'+y+'" r="1.1" fill="'+c+'"/>'});
  return h+'</svg>';
}
function bambooSvg(n){
  var h='<svg viewBox="0 0 30 39">';
  function stick(x,y,w,hh,c){return '<rect x="'+(x-w/2)+'" y="'+(y-hh/2)+'" width="'+w+'" height="'+hh+'" rx="1.4" fill="'+c+'" stroke="#0a4d22" stroke-width=".7"/><rect x="'+(x-w/2)+'" y="'+(y-.6)+'" width="'+w+'" height="1.2" fill="#fff" opacity=".7"/>'}
  if(n===1)return h+stick(15,19.5,9,32,'#12853f')+'<circle cx="15" cy="12" r="3.2" fill="#d4202a"/><path d="M15 8 q8 -3 10 3 q-6 0 -10 -3z" fill="#12853f"/></svg>';
  DOTP[n].forEach(function(p,i){var x=6+p[0]*9,y=8+p[1]*11.5,c=(n===5&&p[0]===1&&p[1]===1)||(i%3===2&&n>6)?'#d4202a':(i%2?'#0f6f33':'#17a04a');h+=stick(x,y,4.6,10,c)});
  return h+'</svg>';
}
function tileHtml(k){
  var t=TI[k],easy=cfg.labels!=='trad',h;
  if(t.s==='c')return '<span class="n" style="color:#13213a">'+(easy?t.n:CN[t.n])+'</span><span class="k">萬</span>';
  if(t.s==='d')return (easy?'<span class="cap">'+t.n+'</span>':'')+dotsSvg(t.n);
  if(t.s==='b')return (easy?'<span class="cap">'+t.n+'</span>':'')+bambooSvg(t.n);
  if(t.s==='w'){var kj={E:'東',S:'南',W:'西',N:'北'}[t.n];return easy?'<span class="big" style="color:#13213a">'+t.n+'</span><span class="k" style="color:#13213a">'+kj+'</span>':'<span class="big" style="color:#13213a;font-size:.8em">'+kj+'</span>'}
  if(t.s==='g'){
    if(t.n==='R')return '<span class="big" style="color:#d4202a;font-size:.82em">中</span>'+(easy?'<span class="k" style="font-size:.2em">RED</span>':'');
    if(t.n==='G')return '<span class="big" style="color:#12853f;font-size:.82em">發</span>'+(easy?'<span class="k" style="font-size:.2em;color:#12853f">GREEN</span>':'');
    return '<svg viewBox="0 0 30 39"><rect x="4" y="5" width="22" height="29" rx="2" fill="none" stroke="#1d5fd1" stroke-width="2.6"/><rect x="8" y="9" width="14" height="21" rx="1" fill="none" stroke="#1d5fd1" stroke-width="1.2"/></svg>'+(easy?'<span class="cap" style="left:auto;right:.07em;color:#1d5fd1">W</span>':'');
  }
  return '<span class="em">'+FACES[t.n]+'</span>';
}

/* ---------- settings / state ---------- */
var BKEYS=MJ_BOARDS.map(function(b,i){return i});
var ST={solv:'random',mode:'classic',board:0,hints:99,shuffles:3,labels:'easy',variety:'easy',showfree:true,hc:false,auto:true,dealfx:'random',winfx:'random',marathon:5,g3:true,back:'jade',top:'wood'};
var stats={played:0,wins:0,streak:0,best:{},stars:{},daily:{}};
try{var a=JSON.parse(localStorage.getItem('mj.st')||'null');if(window.__ADV&&window.__ADV.g==='mahjong')a=Object.assign({},a||{},window.__ADV.st);if(a)for(var k in a)if(k in ST)ST[k]=a[k];
    var b=JSON.parse(localStorage.getItem('mj.stats')||'null');if(b)for(var k2 in b)stats[k2]=b[k2];}catch(e){}
if(!MJ_BOARDS[ST.board])ST.board=0;
function save(){if(window.__ADV&&window.__ADV.g==='mahjong')return;try{localStorage.setItem('mj.st',JSON.stringify(ST));localStorage.setItem('mj.stats',JSON.stringify(stats))}catch(e){}}
var cfg=Object.assign({},ST),S=null,G=null,els={},TIME=0,menuOpen=false,modalOpen=false,pickerOpen=false,fresh=true,SES={n:1,total:0},hintT=null,bcat=MJ_BOARDS[ST.board].cat;
var MODES=[['classic','Classic','Clear the board. Shuffles and hints available.',0],
 ['timed','Timed','Beat the clock for the board — shuffles and hints cost time.',0],
 ['daily','Daily Layout','One shared board and deal for today.',0],
 ['zen','Zen','No clock. Unlimited hints, shuffles and undo.',1],
 ['purist','Purist','No hints, no shuffles. A dead end ends the game. Pure planning.',1],
 ['marathon','Marathon','Clear several random boards in a row. Total time counts.',1],
 ['oneshot','One Shuffle','You get exactly one shuffle for the whole board.',1],
 ['nohint','Blind Tiles','No hints at all, but three shuffles to bail you out.',1],
 ['hinty','Hint Heaven','Unlimited hints, but no shuffles. Plan around the helper.',1],
 ['guaranteed','Guaranteed Win','Every board is dealt so that a full clear exists.',1],
 ['sprint','Sprint','A tight clock: 70% of the usual time. Hints and shuffles cost time.',1]];
function rules(){
  var m=cfg.mode,r={hints:+cfg.hints,shuf:+cfg.shuffles,clock:false,timer:true};
  if(m==='zen'){r.hints=99;r.shuf=99;r.timer=false}
  if(m==='purist'){r.hints=0;r.shuf=0}
  if(m==='timed'||m==='sprint')r.clock=true;
  if(m==='oneshot')r.shuf=1;
  if(m==='nohint'){r.hints=0;r.shuf=3}
  if(m==='hinty'){r.hints=99;r.shuf=0}
  return r;
}

/* ---------- geometry ---------- */
function geometry(slots){
  var n=slots.length,g={cover:[],left:[],right:[]};
  for(var i=0;i<n;i++){g.cover.push([]);g.left.push([]);g.right.push([])}
  for(i=0;i<n;i++)for(var j=0;j<n;j++){if(i===j)continue;var a=slots[i],b=slots[j];
    if(b.z===a.z+1&&Math.abs(b.x-a.x)<2&&Math.abs(b.y-a.y)<2)g.cover[i].push(j);
    if(b.z===a.z&&Math.abs(b.y-a.y)<2){if(b.x===a.x-2)g.left[i].push(j);else if(b.x===a.x+2)g.right[i].push(j)}}
  return g;
}
function freeIn(g,i,rem){
  var c=g.cover[i],k;for(k=0;k<c.length;k++)if(rem[c[k]])return false;
  var l=g.left[i],r=g.right[i],lo=true,ro=true;
  for(k=0;k<l.length;k++)if(rem[l[k]]){lo=false;break}
  if(lo)return true;
  for(k=0;k<r.length;k++)if(rem[r[k]]){ro=false;break}
  return ro;
}
// reverse construction: every deal is solvable
function assignRev(g,idxs,tokens,rnd){
  var rem={},res={},order=[],t=0;idxs.forEach(function(i){rem[i]=1});
  while(t<tokens.length){
    var free=idxs.filter(function(i){return rem[i]&&freeIn(g,i,rem)});
    if(free.length<2)return null;
    var a=free[Math.floor(rnd()*free.length)],b;do{b=free[Math.floor(rnd()*free.length)]}while(b===a);
    res[a]=tokens[t][0];res[b]=tokens[t][1];order.push([a,b]);delete rem[a];delete rem[b];t++;
  }
  return {res:res,order:order};
}
function makeTokens(npairs,rnd,variety){
  var types=TYPES.slice(),i,j,t;
  for(i=types.length-1;i>0;i--){j=Math.floor(rnd()*(i+1));t=types[i];types[i]=types[j];types[j]=t}
  var toks=[];
  // 4 of each type = 2 pairs; flowers are one big group of 4 pairs
  var fl=[0,1,2,3,4,5,6,7];for(i=7;i>0;i--){j=Math.floor(rnd()*(i+1));t=fl[i];fl[i]=fl[j];fl[j]=t}
  var all=[];
  types.forEach(function(k){all.push([k,k]);all.push([k,k])});
  for(i=0;i<8;i+=2)all.push(['f'+fl[i],'f'+fl[i+1]]);
  if(variety==='hard'){for(i=all.length-1;i>0;i--){j=Math.floor(rnd()*(i+1));t=all[i];all[i]=all[j];all[j]=t}}
  else{ // easy: complete sets first, flowers mixed in occasionally
    var fp=all.splice(all.length-4,4),out=[];
    for(i=0;i<all.length;i++){out.push(all[i]);if(i%9===8&&fp.length)out.push(fp.shift())}
    all=out.concat(fp)}
  return all.slice(0,npairs);
}

/* ---------- game ---------- */
function pickBoard(){
  var m=cfg.mode;
  if(m==='daily')return hash('mj'+todayStr())%100;
  if(m==='marathon')return Math.floor(Math.random()*100);
  return cfg.board;
}
var V3=false;/* true while the 3D tiles are drawing the board */
function deal(bi,seed){
  if(V3)T3.clear();
  clearTimeout(hintT);Object.keys(els).forEach(function(i){els[i].remove()});els={};
  var board=MJ_BOARDS[bi],slots=board.slots,g=geometry(slots),idxs=slots.map(function(s,i){return i}),res=null,sd=seed;
  if(cfg.solv==='solvable'){for(var tr=0;tr<60&&!res;tr++){var rnd=mulberry(sd+tr*7919);res=assignRev(g,idxs,makeTokens(slots.length/2,rnd,cfg.variety),rnd)}}
  else{var r2=mulberry(sd+31),tk=makeTokens(slots.length/2,r2,cfg.variety),flat=[];tk.forEach(function(p){flat.push(p[0],p[1])});
    for(var q=flat.length-1;q>0;q--){var w=Math.floor(r2()*(q+1)),tt=flat[q];flat[q]=flat[w];flat[w]=tt}
    res={res:{},order:[]};idxs.forEach(function(i,n){res.res[i]=flat[n]})}
  var tiles=slots.map(function(s,i){return{s:s,k:res.res[i],removed:false}});
  S={bi:bi,board:board,seed:seed,slots:slots,g:g,tiles:tiles,left:tiles.length,sel:-1,hist:[],hints:0,shuf:0,undos:0,over:false,won:false,rules:rules(),sol:res.order,counted:false,hint:null,par:Math.round((tiles.length/2*7+30)*(cfg.mode==='sprint'?.7:1)),stuckShown:false};
  TIME=0;layout();render(true);hud();
}
function remMap(){var r={};S.tiles.forEach(function(t,i){if(!t.removed)r[i]=1});return r}
function isFree(i){var t=S.tiles[i];if(t.removed)return false;return freeIn(S.g,i,remMap())}
function freeList(){var r=remMap(),o=[];Object.keys(r).forEach(function(i){i=+i;if(freeIn(S.g,i,r))o.push(i)});return o}
function pairs(){
  var f=freeList(),by={},out=[];
  f.forEach(function(i){var m=TI[S.tiles[i].k].m;(by[m]=by[m]||[]).push(i)});
  Object.keys(by).forEach(function(m){var a=by[m];for(var x=0;x<a.length;x++)for(var y=x+1;y<a.length;y++)out.push([a[x],a[y]])});
  return out;
}
function layout(){
  if(!S)return;var t=$('table'),tw=t.clientWidth,th=t.clientHeight;if(!tw||!th)return;
  var mx=0,my=0,mz=0;S.slots.forEach(function(s){mx=Math.max(mx,s.x+2);my=Math.max(my,s.y+2);mz=Math.max(mz,s.z)});
  if(V3){layout3(t,mx,my,mz);return}
  var pad=10,TH=1.3,zo=.1;
  var wu=mx/2,hu=my/2;
  var w=Math.min((tw-2*pad)/(wu+.2+mz*zo),(th-2*pad)/(hu*TH+.25+mz*zo),74);w=Math.floor(w);
  var fw=wu*w+.15*w,fh=hu*w*TH+.2*w;
  var f=$('field');f.style.width=fw+'px';f.style.height=fh+'px';f.style.left=Math.round((tw-fw)/2+mz*zo*w/2)+'px';f.style.top=Math.round((th-fh)/2+mz*zo*w/2)+'px';
  G={w:w,TH:TH,zo:zo,mz:mz};f.style.fontSize=w+'px';
  Object.keys(els).forEach(function(i){place(els[i],+i)});
}
function layout3(t,mx,my,mz){
  var tw=t.clientWidth,th=t.clientHeight,TH=1.3,up=T3.K*T3.DZ*(mz+1),pad=tw<560?.42:.8;
  var w=Math.min(tw/(mx/2+pad*2),th/(my/2*TH+up+pad*2),118);w=Math.floor(w*4)/4;
  var fw=mx/2*w,fh=my/2*TH*w;G={w:w,TH:TH,zo:0,mz:mz};T3.layout(w,(tw-fw)/2,(th-fh+up*w)/2,fw,fh,mz);
}
function place(e,i){if(!G||!S||V3)return;var s=S.slots[i];e.style.left=(s.x*G.w/2-s.z*G.zo*G.w)+'px';e.style.top=(s.y*G.w*G.TH/2-s.z*G.zo*G.w)+'px';e.style.zIndex=s.z*10000+s.y*100+s.x}
var DFX=['drop','ripple','spin','scatter','rise','slideL','slideR','zoom','pop','flip','cornerTL','cornerBR','tumble','swirl','zigzag','implode','rows','cols','diag','bounce','wave'];
var DLAB={drop:'Drop',ripple:'Ripple',spin:'Spin',scatter:'Scatter',rise:'Rise',slideL:'Slide left',slideR:'Slide right',zoom:'Zoom in',pop:'Pop',flip:'Flip',cornerTL:'Top-left',cornerBR:'Bottom-right',tumble:'Tumble',swirl:'Swirl',zigzag:'Zig-zag',implode:'Implode',rows:'Rows',cols:'Columns',diag:'Diagonal',bounce:'Bounce',wave:'Wave'};
function mk(i,anim,delay,style){
  if(V3){var e3={remove:function(){},classList:{add:function(){},remove:function(){},toggle:function(){}},style:{setProperty:function(){}},querySelector:function(){return{}}};els[i]=e3;T3.add(i,S.slots[i],S.tiles[i].k,anim?{style:style,delay:delay}:S.back3?{back:1,delay:0}:null);return e3}
  var e=document.createElement('div');e.className='t';e.dataset.i=i;e.innerHTML='<div class="f">'+tileHtml(S.tiles[i].k)+'</div>';place(e,i);
  $('field').appendChild(e);els[i]=e;
  if(anim){
    var fx='0',fy='-4em',fr='0deg',fs='1';
    if(style==='ripple'){fx='0';fy='0';fs='0.2'}else if(style==='spin'){fx='0';fy='0';fr='540deg';fs='0.1'}
    else if(style==='scatter'){fx=((Math.random()*14-7))+'em';fy=((Math.random()*14-7))+'em';fr=(Math.random()*360-180)+'deg'}
    else if(style==='rise'){fy='6em'}
    else if(style==='slideL'){fx='-14em';fy='0'}else if(style==='slideR'){fx='14em';fy='0'}
    else if(style==='zoom'){fx='0';fy='0';fs='3'}else if(style==='pop'){fx='0';fy='0';fs='0'}
    else if(style==='flip'){fx='0';fy='0';fr='180deg';fs='.4'}
    else if(style==='cornerTL'){fx='-12em';fy='-12em';fr='-120deg'}else if(style==='cornerBR'){fx='12em';fy='14em';fr='120deg'}
    else if(style==='tumble'){fx=((Math.random()*6-3))+'em';fy='-10em';fr=(Math.random()<.5?-1:1)*720+'deg'}
    else if(style==='swirl'){fx='0';fy='0';fr='1080deg';fs='0'}
    else if(style==='zigzag'){fx=(delay%2?'12em':'-12em');fy='-2em'}
    else if(style==='implode'){fx='0';fy='0';fs='.1'}
    else if(style==='rows'){fx='-8em';fy='0'}else if(style==='cols'){fx='0';fy='-8em'}else if(style==='diag'){fx='-6em';fy='-6em'}
    else if(style==='bounce'){fx='0';fy='-14em'}else if(style==='wave'){fx='0';fy='3em';fs='.6'}
    e.style.setProperty('--fx',fx);e.style.setProperty('--fy',fy);e.style.setProperty('--fr',fr);e.style.setProperty('--fs',fs);
    e.style.animationDelay=delay+'ms';e.classList.add('in');
    setTimeout(function(){e.classList.remove('in');e.style.animationDelay=''},delay+900);
  }
  return e;
}
function render(initial){
  if(!S)return;
  var st=cfg.dealfx;if(st==='random')st=DFX[Math.floor(Math.random()*DFX.length)];
  var order=S.tiles.map(function(t,i){return i}).sort(function(a,b){var A=S.slots[a],B=S.slots[b];return A.z-B.z||A.y-B.y||A.x-B.x});
  var cx=0,cy=0;S.slots.forEach(function(s){cx+=s.x;cy+=s.y});cx/=S.slots.length;cy/=S.slots.length;
  order.forEach(function(i,k){
    var t=S.tiles[i];
    if(t.removed){if(els[i]){var e=els[i];delete els[i];if(V3){if(S.gone&&S.gone.indexOf(i)>=0)T3.pair(S.gone[0],S.gone[1]);else T3.drop(i);return}e.style.setProperty('--rr',(Math.random()*30-15)+'deg');e.classList.add('rm');setTimeout(function(){e.remove()},400)}return}
    if(!els[i]){
      if(initial&&st!=='off'){var sl=S.slots[i],dd=Math.hypot(sl.x-cx,sl.y-cy),d;
        if(st==='ripple')d=dd*55+sl.z*90;else if(st==='implode')d=(14-dd)*55+sl.z*60;else if(st==='rows')d=sl.y*60+sl.z*80;else if(st==='cols')d=sl.x*38+sl.z*80;else if(st==='diag')d=(sl.x+sl.y)*30+sl.z*80;
        else if(st==='swirl')d=(Math.atan2(sl.y-cy,sl.x-cx)+Math.PI)*90+dd*20;else if(st==='wave')d=sl.x*30+Math.sin(sl.y)*80+sl.z*90;
        else if(st==='spin'||st==='scatter'||st==='pop'||st==='zoom'||st==='flip'||st==='tumble')d=Math.random()*480;else d=k*14;
        mk(i,true,Math.round(d),st)}
      else{S.back3=!initial;var e2=mk(i,false);S.back3=false;if(!initial)e2.classList.add('back')}
    }
  });
  refresh();
}
function refresh(){
  if(!S)return;var r=remMap(),fl={};
  Object.keys(els).forEach(function(i){i=+i;var e=els[i],free=freeIn(S.g,i,r);fl[i]=free;
    if(V3){T3.flag(i,{blk:!free&&cfg.showfree,sel:S.sel===i,hint:S.hint&&(S.hint[0]===i||S.hint[1]===i)});return}
    e.classList.toggle('blk',!free&&cfg.showfree);e.classList.toggle('sel',S.sel===i);
    e.classList.toggle('hint',!!S.hint&&(S.hint[0]===i||S.hint[1]===i))});
  var R=S.rules;
  $('bUndo').disabled=!S.hist.length||S.over;
  var hb=$('bHint');hb.innerHTML='<span>💡</span>Hint'+(R.hints<99?'<em>'+Math.max(0,R.hints-S.hints)+'</em>':'');hb.disabled=S.over||(R.hints<99&&S.hints>=R.hints);
  var sb=$('bShuf');sb.innerHTML='<span>🔀</span>Shuffle'+(R.shuf<99?'<em>'+Math.max(0,R.shuf-S.shuf)+'</em>':'');sb.disabled=S.over||(R.shuf<99&&S.shuf>=R.shuf);
  hud();
}
function hud(){
  if(!S)return;var m=cfg.mode,R=S.rules,np=S.over?0:pairs().length;
  var b1=m==='marathon'?['Board',SES.n+'/'+cfg.marathon+' · '+S.board.name]:[m==='daily'?'Daily':'Board',S.board.name];
  var t=R.clock?fmt(Math.max(0,S.par-TIME)):fmt(TIME);
  var c=[b1,['Time',R.timer?t:'–'],['Left',S.left],['Moves',np]];
  $('hud').innerHTML=c.map(function(x,i){return '<div class="cell"><small>'+x[0]+'</small><b'+((i===1&&R.clock&&S.par-TIME<30)||(i===3&&!np&&!S.over)?' class="warn"':'')+(String(x[1]).length>9?' style="font-size:13px;line-height:1.55"':'')+'>'+x[1]+'</b></div>'}).join('');
  var bb=$('boardbar'),show=!(m==='daily'||m==='marathon');bb.style.display=show?'flex':'none';
  if(show)$('bbPick').textContent='⇄ '+S.board.name+' · '+S.slots.length+' tiles · change';
}
function toast(t){var e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},1800)}

/* ---------- play ---------- */
function shake(i){if(V3){T3.shake(i);return}var e=els[i];if(!e)return;e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');setTimeout(function(){e.classList.remove('shake')},350)}
function tap(i){
  if(!S||S.over||menuOpen||modalOpen||pickerOpen)return;var t=S.tiles[i];if(!t||t.removed)return;
  S.hint=null;clearTimeout(hintT);
  if(!isFree(i)){shake(i);return}
  if(S.sel<0){S.sel=i;refresh();return}
  if(S.sel===i){S.sel=-1;refresh();return}
  if(TI[S.tiles[S.sel].k].m===TI[t.k].m){removePair(S.sel,i);return}
  S.sel=i;refresh();
}
function removePair(a,b){
  S.hist.push([a,b]);S.tiles[a].removed=S.tiles[b].removed=true;S.left-=2;S.sel=-1;S.gone=[a,b];render();S.gone=null;
  checkEnd();
}
function undo(){
  if(!S||S.over||!S.hist.length)return;var p=S.hist.pop();S.tiles[p[0]].removed=S.tiles[p[1]].removed=false;S.left+=2;S.undos++;S.sel=-1;S.hint=null;S.stuckShown=false;render();$('bShuf').classList.remove('pulse');
}
function hint(){
  if(!S||S.over)return;var R=S.rules;
  if(R.hints<99&&S.hints>=R.hints){toast('No hints left');return}
  var ps=pairs();if(!ps.length){toast('No matching pair — try Shuffle');return}
  S.hints++;if(cfg.mode==='timed'||cfg.mode==='sprint')TIME+=15;
  // prefer a pair that is part of the stored solution; otherwise first
  var pick=ps[Math.floor(Math.random()*ps.length)];S.hint=pick;S.sel=-1;refresh();
  clearTimeout(hintT);hintT=setTimeout(function(){if(S){S.hint=null;refresh()}},3200);
}
function shuffle(){
  if(!S||S.over)return;var R=S.rules;
  if(R.shuf<99&&S.shuf>=R.shuf){toast('No shuffles left');return}
  var idxs=[],keys=[];S.tiles.forEach(function(t,i){if(!t.removed){idxs.push(i);keys.push(t.k)}});
  if(idxs.length<4){toast('Nothing to shuffle');return}
  var by={},fl=[];keys.forEach(function(k){if(TI[k].m==='f')fl.push(k);else(by[k]=by[k]||[]).push(k)});
  var res=null;
  for(var tr=0;tr<80&&!res;tr++){
    var rnd=mulberry(newSeed()+tr),toks=[];
    Object.keys(by).forEach(function(k){for(var i=0;i+1<by[k].length;i+=2)toks.push([by[k][i],by[k][i+1]])});
    var f2=fl.slice();for(var i2=f2.length-1;i2>0;i2--){var j=Math.floor(rnd()*(i2+1)),t=f2[i2];f2[i2]=f2[j];f2[j]=t}
    for(i2=0;i2+1<f2.length;i2+=2)toks.push([f2[i2],f2[i2+1]]);
    for(i2=toks.length-1;i2>0;i2--){var j2=Math.floor(rnd()*(i2+1)),t2=toks[i2];toks[i2]=toks[j2];toks[j2]=t2}
    res=assignRev(S.g,idxs,toks,rnd);
  }
  if(!res){toast('Could not shuffle');return}
  S.shuf++;if(cfg.mode==='timed'||cfg.mode==='sprint')TIME+=20;
  idxs.forEach(function(i){S.tiles[i].k=res.res[i]});S.sol=res.order;S.sel=-1;S.hint=null;S.stuckShown=false;S.hist=[];
  if(V3){var k3={};idxs.forEach(function(i){k3[i]=S.tiles[i].k});T3.shuffle(k3)}
  else Object.keys(els).forEach(function(i){var e=els[i];e.querySelector('.f').innerHTML=tileHtml(S.tiles[i].k);e.classList.remove('back');void e.offsetWidth;e.classList.add('back')});
  $('bShuf').classList.remove('pulse');refresh();toast('🔀 Shuffled');
}
function checkEnd(){
  if(!S||S.over)return;
  if(S.left===0){win();return}
  if(pairs().length)return;
  var R=S.rules,canShuf=!(R.shuf<99&&S.shuf>=R.shuf);
  if(canShuf&&cfg.auto){toast('No moves left — shuffling…');setTimeout(function(){if(S&&!S.over&&!pairs().length)shuffle()},700)}
  else if(canShuf){toast('No moves left — tap Shuffle');$('bShuf').classList.add('pulse')}
  else lose('stuck');
}
function stars(){
  var as=S.hints+S.shuf+S.undos;
  return as===0&&(cfg.mode==='zen'||TIME<=S.par)?3:(as<=3&&TIME<=S.par*1.6?2:1);
}
function win(){
  S.over=true;S.won=true;S.sel=-1;S.hint=null;refresh();
  var t=Math.round(TIME),st=stars(),bk=String(S.bi);
  if(cfg.mode!=='zen'&&!S.counted){S.counted=true;stats.played++;stats.wins++;stats.streak++;
    if(!stats.best[bk]||t<stats.best[bk])stats.best[bk]=t;if(!stats.stars[bk]||st>stats.stars[bk])stats.stars[bk]=st;
    if(cfg.mode==='daily'){var d=todayStr();if(!stats.daily[d]||t<stats.daily[d])stats.daily[d]=t}save()}
  var n=0;Object.keys(els).forEach(function(i){var e=els[i],s=S.slots[i];e.style.animationDelay=(s.z*120+s.x*18+s.y*10)+'ms';e.classList.add('wave')});
  setTimeout(function(){window.__fxw(FX,cfg.winfx)},450);
  setTimeout(showResult,1600);
}
function lose(why){
  S.over=true;S.sel=-1;refresh();
  if(cfg.mode!=='zen'&&!S.counted){S.counted=true;stats.played++;stats.streak=0;save()}
  setTimeout(function(){showResult(why)},500);
}
function modal(t,sub,big,btns){
  var m=$('modal');m.innerHTML='<div class="box"><h2>'+t+'</h2><div class="sub">'+(sub||'')+'</div>'+(big?'<div class="big">'+big+'</div>':'')+'<div class="mbtns"></div></div>';
  var box=m.querySelector('.mbtns');btns.forEach(function(b){var e=document.createElement('button');e.textContent=b.l;if(b.p)e.className='pri';e.onclick=b.f;box.appendChild(e)});
  m.classList.add('on');modalOpen=true;
}
function closeModal(){$('modal').classList.remove('on');modalOpen=false}
function showResult(why){
  var btns=[],m=cfg.mode,t=Math.round(TIME);
  function bp(l,f){btns.push({l:l,p:true,f:f})}function bn(l,f){btns.push({l:l,f:f})}
  if(S.won){
    var st=stars(),sub=S.board.name+' · '+S.slots.length+' tiles'+(m==='zen'?'':'<br>Time '+fmt(t)+' (par '+fmt(S.par)+')')+'<br>'+S.hints+' hint'+(S.hints===1?'':'s')+' · '+S.shuf+' shuffle'+(S.shuf===1?'':'s');
    if(m==='marathon'){SES.total+=t;
      if(SES.n<cfg.marathon)bp('Next board →',function(){closeModal();SES.n++;startDeal()});
      else{sub+='<br>Marathon done in '+fmt(SES.total)+'!';bp('New marathon',function(){closeModal();SES={n:1,total:0};startDeal()})}
    }else if(m==='daily'){bp('📋 Copy result',function(){var tx='🀄 Mahjong Daily '+todayStr()+'\n'+'★'.repeat(st)+' '+fmt(t);try{navigator.clipboard.writeText(tx).then(function(){toast('Copied!')},function(){toast(tx)})}catch(e){toast(tx)}})}
    else{bp('New deal',function(){closeModal();startDeal()});bn('Replay this deal',function(){closeModal();deal(S.bi,S.seed)});bn('⇄ Change board',function(){closeModal();openPicker()})}
    bn('Menu',function(){closeModal();openMenu()});
    modal('Board cleared! 🀄',sub,'★'.repeat(st)+'☆'.repeat(3-st),btns);
  }else{
    var title=why==='time'?'Time\'s up ⏱️':'No moves left 🀫';
    if(why==='time')bp('Keep playing (untimed)',function(){closeModal();S.over=false;S.rules.clock=false;S.counted=true;refresh()});
    else bp('Undo last move',function(){closeModal();S.over=false;S.counted=true;undo();checkEnd()});
    bn('Retry this deal',function(){closeModal();deal(S.bi,S.seed)});bn('New deal',function(){closeModal();startDeal()});bn('Menu',function(){closeModal();openMenu()});
    modal(title,why==='time'?'The par time was '+fmt(S.par)+'.':'Tiles remain but nothing matches and no shuffles are left.','',btns);
  }
}
function startDeal(){deal(pickBoard(),cfg.mode==='daily'?hash('mjs'+todayStr()):newSeed())}
function startGame(){
  fresh=false;closeMenu();closeModal();closePicker();cfg=Object.assign({},ST);if(cfg.mode==='guaranteed')cfg.solv='solvable';SES={n:1,total:0};
  document.body.classList.toggle('hc',!!cfg.hc);
  if(V3)opt3();
  startDeal();save();
}

/* ---------- timer ---------- */
var last=performance.now();
setInterval(function(){
  var n=performance.now(),dt=(n-last)/1000;last=n;
  if(!S||S.over||menuOpen||modalOpen||pickerOpen||document.hidden)return;
  TIME+=dt;
  if(S.rules.clock&&TIME>=S.par){TIME=S.par;lose('time');return}
  hud();
},250);

/* ---------- input ---------- */
$('field').addEventListener('click',function(e){var t=e.target.closest('.t');if(t)tap(+t.dataset.i)});
function under(e){var r=$('table').getBoundingClientRect();return T3.pick(e.clientX-r.left,e.clientY-r.top)}
$('table').addEventListener('click',function(e){if(!V3)return;var i=under(e);if(i>=0)tap(i);else if(S&&S.sel>=0){S.sel=-1;refresh()}});
$('table').addEventListener('pointermove',function(e){if(!V3||e.pointerType!=='mouse'||!S||S.over)return;var i=under(e);if(i>=0&&!isFree(i))i=-1;$('table').style.cursor=i>=0?'pointer':'';T3.hover(i)});
$('table').addEventListener('pointerleave',function(){if(V3)T3.hover(-1)});
/* 3D tiles on or off */
function opt3(){T3.set({back:ST.back,table:ST.top,labels:cfg.labels!=='trad',dim:!!cfg.showfree,hc:!!cfg.hc})}
function set3(v){var on=!!(v&&window.T3&&T3.start($('table')));if(!on&&window.T3)T3.clear();V3=on;document.body.classList.toggle('t3d',on);var c=document.getElementById('tcv');if(c)c.style.display=on?'':'none';if(on)opt3();rebuild()}
function rebuild(){if(!S)return;$('field').innerHTML='';els={};if(V3)T3.clear();layout();render(false);}
if(window.T3)T3.onfail=function(){V3=false;document.body.classList.remove('t3d');rebuild()};
$('bUndo').onclick=undo;$('bHint').onclick=hint;$('bShuf').onclick=shuffle;$('bMenu').onclick=openMenu;
window.addEventListener('resize',function(){layout()});
if(window.ResizeObserver)new ResizeObserver(function(){layout()}).observe($('table'));

/* ---------- board picker (menu + in-game) ---------- */
function preview(i){
  var b=MJ_BOARDS[i],mx=0,my=0,rs='',zc=['#cfc4a6','#e6dcc2','#f3ead4','#fffaf0'];
  b.slots.forEach(function(s){mx=Math.max(mx,s.x+2);my=Math.max(my,s.y+2)});
  b.slots.slice().sort(function(a,c){return a.z-c.z||a.y-c.y||a.x-c.x}).forEach(function(s){var X=s.x*5.5,Y=s.y*7-s.z*2.4;rs+='<rect x="'+X+'" y="'+(Y+1.8)+'" width="10.4" height="13.6" rx="1.4" fill="#0d5a36" stroke="#062a1a" stroke-width=".8"/><rect x="'+X+'" y="'+Y+'" width="10.4" height="13.4" rx="1.4" fill="'+zc[Math.min(3,s.z)]+'" stroke="#6b5a36" stroke-width=".5"/>'});
  return '<svg viewBox="-2 -2 '+(mx*5.5+6)+' '+(my*7+8)+'" preserveAspectRatio="xMidYMid meet">'+rs+'</svg>';
}
function chipsHtml(){return MJ_CATS.map(function(c){var n=MJ_BOARDS.filter(function(b){return b.cat===c}).length;return '<button data-cat="'+c+'" class="'+(bcat===c?'sel':'')+'">'+c+' <small>'+n+'</small></button>'}).join('')}
function gridHtml(){var h='';MJ_BOARDS.forEach(function(b,i){if(b.cat!==bcat)return;var st=stats.stars[i];h+='<button class="bd2 '+(ST.board===i?'sel':'')+'" data-board="'+i+'">'+preview(i)+'<b>'+b.name+'</b><small>'+b.slots.length+' tiles'+(st?' · '+'★'.repeat(st):'')+'</small></button>'});return h}
function randomBoard(){var i;do{i=Math.floor(Math.random()*MJ_BOARDS.length)}while(i===ST.board);return i}
function openPicker(){
  if(!S||cfg.mode==='daily'||cfg.mode==='marathon')return;pickerOpen=true;bcat=S.board.cat;ST.board=S.bi;
  var p=$('picker');
  p.innerHTML='<div class="mscroll"><div class="mwrap"><h1>⇄ Switch board</h1><p class="tag">Pick a layout for a fresh deal, or roll the dice.</p><div class="chips" id="pchips">'+chipsHtml()+'</div><div class="bscroll" style="max-height:none"><div class="bgrid" id="pgrid">'+gridHtml()+'</div></div></div></div><div class="startbar"><button class="pri" id="pRand">🎲 Random board</button><button id="pClose">Cancel</button></div>';
  p.classList.add('on');var cur=p.querySelector('.bd2.sel');if(cur)setTimeout(function(){p.querySelector('.mscroll').scrollTop=Math.max(0,cur.offsetTop-120)},0);
}
function closePicker(){$('picker').classList.remove('on');pickerOpen=false}
function switchBoard(i){closePicker();closeModal();ST.board=i;cfg.board=i;bcat=MJ_BOARDS[i].cat;save();deal(i,newSeed());toast('Board: '+MJ_BOARDS[i].name)}
$('picker').addEventListener('click',function(e){
  var t=e.target.closest('button');if(!t)return;
  if(t.id==='pClose'){closePicker();return}
  if(t.id==='pRand'){switchBoard(randomBoard());return}
  if(t.dataset.cat){bcat=t.dataset.cat;$('pchips').innerHTML=chipsHtml();$('pgrid').innerHTML=gridHtml();return}
  if(t.dataset.board!=null)switchBoard(+t.dataset.board);
});
$('bbPick').onclick=openPicker;
$('bbRand').onclick=function(){if(S&&!menuOpen&&!modalOpen&&cfg.mode!=='daily'&&cfg.mode!=='marathon')switchBoard(randomBoard())};

/* ---------- menu ---------- */

/* ---- condensed settings kit ---- */
var ACCS={};
function FXSEL(k,label,keys,labels,pv){
  var o=[['random','🎲 Random']].concat(keys.map(function(x){return [x,labels[x]]})).concat([['off','Off']]);
  return '<div class="row"><div class="lab"><b>'+label+'</b></div><select data-k="'+k+'">'+o.map(function(x){return '<option value="'+x[0]+'"'+(ST[k]===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select>'+(pv?'<button class="mini" id="pvWin">▶</button>':'')+'</div>';
}
document.addEventListener('change',function(e){var t=e.target;if(t&&t.tagName==='SELECT'&&t.dataset.k){ST[t.dataset.k]=t.value;save()}});
function ACC(m){
  var w=m.querySelector('.mwrap');if(!w)return;
  var h1=w.querySelector('h1'),anc=w.querySelector('.tag')||h1;if(anc){var ln=w.querySelector('.links'),dt=w.querySelector('details');if(dt)anc.after(dt);if(ln)anc.after(ln)}
  var kids=[].slice.call(w.children),cur=null,secs=[];
  kids.forEach(function(k){
    if(k.tagName==='H2'){cur={h:k,items:[]};secs.push(cur)}
    else if(cur&&(k.tagName==='DETAILS'||k.classList.contains('links')||(k.tagName==='DIV'&&!k.className&&k.style.height)))cur=null;
    else if(cur)cur.items.push(k);
  });
  secs.forEach(function(s){
    var title=s.h.textContent.split('·')[0].trim(),open=ACCS[title];
    if(/^Current/i.test(title)){s.h.remove();s.items.forEach(function(it){if(it.classList&&it.classList.contains('row'))it.classList.add('cur')});return}
    if(open===undefined)open=/^(Current|Game mode)/i.test(title);
    var box=document.createElement('div');box.className='acc'+(open?' open':'');
    var hd=document.createElement('button');hd.className='acc-h';hd.innerHTML='<span>'+s.h.innerHTML+'</span><i>▶</i>';
    var bd=document.createElement('div');bd.className='acc-b';
    s.items.forEach(function(it){bd.appendChild(it)});
    if(s.items.length&&s.items.every(function(i){return i.classList&&i.classList.contains('opt')}))bd.classList.add('modes');
    box.appendChild(hd);box.appendChild(bd);w.insertBefore(box,s.h);s.h.remove();
    hd.addEventListener('click',function(ev){ev.stopPropagation();var o=!box.classList.contains('open');box.classList.toggle('open',o);ACCS[title]=o});
  });
}
function seg(k,label,hint,opts){
  return '<div class="row"><div class="lab"><b>'+label+'</b><small>'+hint+'</small></div><div class="seg" data-k="'+k+'">'+
    opts.map(function(o){return '<button data-v="'+o[0]+'" class="'+(String(ST[k])===String(o[0])?'sel':'')+'">'+o[1]+'</button>'}).join('')+'</div></div>';
}
function openMenu(){
  menuOpen=true;var m=$('menu'),inGame=S&&!S.over;
  var h='<div class="mscroll"><div class="mwrap"><h1>🀄 Mahjong Solitaire</h1>'+(fresh?'<div class="prompt">⚙ Review your settings below — pick a mode, a board and options — then tap <b>Play</b>.</div>':'')+'<p class="tag">Match pairs of identical free tiles. A tile is free when nothing lies on top and its left or right side is open.</p>';
  if(S){h+='<h2>Current game</h2><div class="row"><div class="seg" style="width:100%">'+(inGame?'<button id="mResume" class="sel" style="flex:1">▶ Resume</button>':'')+'<button id="mRestart" style="flex:1">↺ Restart</button></div></div>'}
  h+='<h2>Game mode</h2>'+MODES.map(function(x){return '<button class="opt '+(ST.mode===x[0]?'sel':'')+'" data-mode="'+x[0]+'"><b>'+x[1]+(x[3]?'<em class="new">NEW</em>':'')+'</b><small>'+x[2]+'</small></button>'}).join('');
  var lk=(ST.mode==='daily'||ST.mode==='marathon')?'locked':'';
  if(!MJ_BOARDS[ST.board])ST.board=0;
  h+='<h2>Board · <span id="bName" style="text-transform:none;letter-spacing:0">'+MJ_BOARDS[ST.board].name+'</span></h2><div class="'+lk+'"><div class="chips" id="chips">'+chipsHtml()+'</div><div class="bscroll"><div class="bgrid" id="bgrid">'+gridHtml()+'</div></div><button class="rand" data-rand="1">🎲 Random board</button></div>';
  h+='<h2>Rules &amp; helpers</h2>'+
    seg('hints','Hints','Highlights a matching pair',[[99,'∞'],[5,'5'],[3,'3'],[0,'0']])+
    seg('shuffles','Shuffles','Rearranges the tiles left',[[99,'∞'],[5,'5'],[3,'3'],[1,'1'],[0,'0']])+
    seg('auto','Auto-shuffle','Shuffle automatically when no moves are left',[[true,'On'],[false,'Off']])+
    seg('solv','Deal','Random deals may be unwinnable. Solvable guarantees a win',[['random','Random'],['solvable','Solvable']])+
    seg('variety','Tile variety','Easy: full sets of four. Hard: pairs from many kinds',[['easy','Easy'],['hard','Hard']])+
    seg('marathon','Marathon length','Boards in a Marathon',[[3,'3'],[5,'5'],[8,'8']]);
  h+='<h2>Display</h2>'+
    (window.T3&&!T3.why?seg('g3','3D tiles','Real bone and jade tiles, sharp on any screen',[[true,'On'],[false,'Off']])+seg('back','Tile backs','The colored half of every tile',[['jade','Jade'],['bamboo','Bamboo'],['night','Midnight'],['coral','Coral']])+seg('top','Table','What the tiles stand on',[['wood','Walnut'],['cloth','Green cloth']]):'')+
    seg('labels','Tile labels','Easy adds numbers and letters to every tile',[['easy','Easy'],['trad','Traditional']])+
    seg('showfree','Dim blocked tiles','Free tiles stay bright',[[true,'On'],[false,'Off']])+
    seg('hc','High contrast','Pure white tiles and heavier ink',[[false,'Off'],[true,'On']])+
    FXSEL('dealfx','Deal animation',DFX,DLAB)+
    FXSEL('winfx','Win animation',FX.WINS,FX.WIN_LABELS,1)+
    '';
  h+='<h2>Stats</h2><div class="stats"><div class="stat"><small>Played / cleared</small><b>'+stats.played+' / '+stats.wins+'</b></div><div class="stat"><small>Win streak</small><b>'+stats.streak+'</b></div><div class="stat"><small>Boards cleared</small><b>'+Object.keys(stats.stars).length+' / '+MJ_BOARDS.length+'</b></div><div class="stat"><small>Daily today</small><b>'+(stats.daily[todayStr()]!=null?fmt(stats.daily[todayStr()]):'–')+'</b></div></div>';
  h+='<details><summary>How to play</summary><p><b>Tap</b> a free tile, then tap another free tile with the same face to remove both. Flowers and seasons match each other. Clear every tile to win.</p><p>Blocked tiles are in the shade. <b>Hint</b> shows a pair; <b>Shuffle</b> rearranges what is left (and keeps the board winnable). Every deal is built backwards from a solution, so a perfect clear always exists.</p></details>';
  h+='<div class="links">'+LINK_HTML+'</div>';
  h+='<div style="height:12px"></div></div></div><div class="startbar"><button class="pri" id="mStart">'+(S?'New game':'Play 🀄')+'</button></div>';
  m.innerHTML=h;ACC(m);m.classList.add('on');
}
function closeMenu(){$('menu').classList.remove('on');menuOpen=false}
$('menu').addEventListener('click',function(e){
  var t=e.target.closest('button');if(!t)return;
  if(t.id==='mStart'){startGame();return}
  if(t.id==='pvWin'){window.__fxw(FX,ST.winfx);return}
  if(t.id==='mResume'){closeMenu();return}
  if(t.id==='mRestart'){closeMenu();closeModal();deal(S.bi,S.seed);return}
  if(t.dataset.mode){ST.mode=t.dataset.mode;save();var s=$('menu').querySelector('.mscroll').scrollTop;openMenu();$('menu').querySelector('.mscroll').scrollTop=s;return}
  if(t.dataset.cat){bcat=t.dataset.cat;$('chips').innerHTML=chipsHtml();$('bgrid').innerHTML=gridHtml();$('bgrid').parentNode.scrollTop=0;return}
  if(t.dataset.board!=null&&t.classList.contains('bd2')){ST.board=+t.dataset.board;save();[].forEach.call($('bgrid').children,function(b){b.classList.toggle('sel',b===t)});$('bName').textContent=MJ_BOARDS[ST.board].name;return}
  if(t.dataset.rand){ST.board=randomBoard();bcat=MJ_BOARDS[ST.board].cat;save();$('chips').innerHTML=chipsHtml();$('bgrid').innerHTML=gridHtml();$('bName').textContent=MJ_BOARDS[ST.board].name;var se=$('bgrid').querySelector('.sel');if(se)$('bgrid').parentNode.scrollTop=Math.max(0,se.offsetTop-100);return}
  var sg=t.closest('.seg');
  if(sg&&sg.dataset.k){var v=t.dataset.v;var kk=sg.dataset.k;ST[kk]=(v==='true'?true:v==='false'?false:(isNaN(+v)?v:+v));save();[].forEach.call(sg.children,function(b){b.classList.toggle('sel',b===t)});if(kk==='g3')set3(ST.g3);else if(/^(back|top|labels|showfree|hc)$/.test(kk)){cfg[kk]=ST[kk];document.body.classList.toggle('hc',!!cfg.hc);if(V3){opt3();refresh()}else rebuild()}}
});

/* ---------- init ---------- */
window.__scoreInfo=function(){if(!S||!S.won||cfg.mode==='zen'||cfg.mode==='marathon')return null;return {ref:S,bucket:S.board.name,metric:'time',low:1,value:Math.round(TIME),par:Math.round(S.par*.55)}};
if(location.hash==='#test')window.__T={get S(){return S},get cfg(){return cfg},MJ_BOARDS:MJ_BOARDS,deal:deal,tap:tap,pairs:pairs,freeList:freeList,isFree:isFree,hint:hint,shuffle:shuffle,undo:undo,setCfg:function(o){cfg=Object.assign({},ST,o)},geometry:geometry,assignRev:assignRev,makeTokens:makeTokens,mulberry:mulberry,removePair:removePair,TI:TI,refresh:refresh,T3:window.T3};
cfg=Object.assign({},ST);
set3(ST.g3!==false);/* refused a surface? ask again */(function f(n){if(V3||n>7||ST.g3===false||!window.T3||!window.WebGL2RenderingContext)return;setTimeout(function(){if(!V3&&ST.g3!==false){T3.retry();set3(true);f(n+1)}},700*n)})(1);
deal(ST.board,newSeed());
if(window.__AUTOPLAY){window.__AUTOPLAY=false;window.__rnd&&window.__rnd();startGame()}else openMenu();
})();
