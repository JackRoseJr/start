// Everything visible is made here in code: painted leaf atlas, plants, trees, rocks.
const TAU=Math.PI*2;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
function rng(s){s=(s*2654435761)>>>0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

// ---------- leaf atlas, laid out on 2048 by 4096 and painted at K times that ----------
const ATW=2048,ATH=4096;
const CELL={fern:[0,0,512,1024],palm:[512,0,512,1024],vine:[1024,0,512,1024],beard:[1536,0,512,512],bluebell:[1536,512,512,512],
  bush:[0,1024,512,512],broad:[512,1024,512,512],sprig:[1024,1024,512,512],banana:[1536,1024,512,512],
  litter:[0,1536,512,512],tuft:[512,1536,512,512],canopy:[1024,1536,512,512],creeper:[1536,1536,512,512],
  spruce:[0,2048,512,512],snowspruce:[0,2560,512,512],tulip:[512,2048,512,512],sunflower:[512,2560,512,512],twigs:[1024,2048,512,512],snowtwig:[1536,2048,512,512],monstera:[1024,2560,512,512],maple:[1536,2560,512,512],
  lavender:[0,3072,512,512],wheat:[512,3072,512,512],flowers:[1024,3072,512,512],blossom:[1536,3072,512,512],
  reeds:[0,3584,512,512],heather:[512,3584,512,512],rice:[1024,3584,512,512],acacia:[1536,3584,512,512]};
const UV=(n,m=6)=>{const[x,y,w,h]=CELL[n];return[(x+m)/ATW,(y+m)/ATH,(x+w-m)/ATW,(y+h-m)/ATH]};

function paintAtlas(K=1){
  const c=document.createElement('canvas');c.width=ATW*K;c.height=ATH*K;
  const g=c.getContext('2d',{willReadFrequently:true});g.scale(K,K);const R=rng(7),r=(a,b)=>a+(b-a)*R();
  const col=(h,s,l)=>`hsl(${h} ${s}% ${l}%)`;
  function leaf(x,y,L,W,a,h,s,l,rib=1){
    g.save();g.translate(x,y);g.rotate(a);
    g.fillStyle=col(h,s,l);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(L*.22,-W,L*.62,-W*.9,L,0);g.bezierCurveTo(L*.62,W*.9,L*.22,W,0,0);g.fill();
    g.fillStyle=col(h-3,s,l*.74);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(L*.5,W*.10,L,0);g.bezierCurveTo(L*.62,W*.9,L*.22,W,0,0);g.fill();
    if(rib&&W>5){g.strokeStyle=col(h-8,s*.8,Math.min(78,l*1.5));g.lineWidth=Math.max(1,W*.07);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(L*.5,W*.08,L*.95,0);g.stroke();
      if(W>16){g.lineWidth=Math.max(.7,W*.03);g.globalAlpha=.55;for(let i=1;i<7;i++){const u=i/7.5;g.beginPath();g.moveTo(L*u,0);g.lineTo(L*(u+.12),-W*.62*Math.sin(Math.PI*(u*.8+.12)));g.moveTo(L*u,0);g.lineTo(L*(u+.12),W*.62*Math.sin(Math.PI*(u*.8+.12)));g.stroke()}
        g.globalAlpha=.30;g.fillStyle=col(h+20,25,85);g.beginPath();g.ellipse(L*.45,-W*.36,L*.24,W*.12,-.12,0,TAU);g.fill();g.globalAlpha=1}}
    g.restore()}
  const cell=(n,f)=>{const[x,y,w,h]=CELL[n];g.save();g.beginPath();g.rect(x+6,y+6,w-12,h-12);g.clip();g.translate(x,y);if(n=='beard'||n=='spruce'||n=='snowspruce'){g.scale(1,.5);f(w,1024)}else f(w,h);g.restore()};

  cell('fern',(w,h)=>{const n=40;
    for(let i=0;i<n;i++){const u=i/n,y=h-30-u*(h-60),len=232*Math.pow(Math.sin(Math.PI*Math.pow(1-u,.72)*.93+.04),.8)*(1-u*.2);
      for(const s of[-1,1]){const a0=s<0?Math.PI+.30+u*.35:-.30-u*.35,m=Math.max(5,len/11|0);
        for(let k=0;k<m;k++){const v=k/m,px=w/2+Math.cos(a0)*len*v,py=y+Math.sin(a0)*len*v+v*v*16,ll=(1-v*.75)*15*Math.sqrt(len/230)+4;
          const l=30+12*(1-v)+r(-4,4)+u*5;leaf(px,py,ll,4.6,a0-1.15,88+r(-6,6),56,l*.92,0);leaf(px,py,ll,4.6,a0+1.15,92,54,l*.78,0)}
        g.strokeStyle=col(80,50,27);g.lineWidth=2;g.beginPath();g.moveTo(w/2,y);g.lineTo(w/2+Math.cos(a0)*len*.95,y+Math.sin(a0)*len*.95+14);g.stroke()}}
    g.strokeStyle=col(62,42,27);g.lineWidth=6;g.beginPath();g.moveTo(w/2,h);g.lineTo(w/2,40);g.stroke()});

  cell('palm',(w,h)=>{const n=52;
    for(let i=0;i<n;i++){const u=i/n,y=h-20-u*(h-90),len=236*Math.sin(Math.PI*(.18+.74*(1-u)))+24;
      for(const s of[-1,1]){const a=s<0?Math.PI+.62+u*.4:-.62-u*.4;leaf(w/2,y+r(-4,4),len*r(.88,1.04),7.5,a+r(-.05,.05),112+r(-10,8),44,20+r(-5,7)+u*5,0)}}
    g.strokeStyle=col(88,34,30);g.lineWidth=8;g.beginPath();g.moveTo(w/2,h);g.lineTo(w/2,50);g.stroke()});

  cell('vine',(w,h)=>{
    const strands=[];for(let i=0;i<30;i++)strands.push([r(28,w-28),r(.42,1)*(h-30)*(1-.25*Math.abs(R()-.5)),Math.pow(R(),1.3)*h*.30]);
    for(let pass=0;pass<3;pass++)for(const[x,len,top]of strands){let px=x;
      if(!pass){g.strokeStyle=col(75,26,14);g.lineWidth=2.4;g.beginPath();g.moveTo(x,top);for(let y=top;y<len;y+=24)g.lineTo(x+Math.sin(y*.02+x)*9,y);g.stroke()}
      for(let y=top+r(0,20);y<len;y+=r(22,40)){const k=y/h;px=x+Math.sin(y*.02+x)*9;const S=lerp(36,22,k)*r(.65,1.6),l=[13,21,31][pass]+r(-4,6);
        if(R()<(pass==2?.62:.95)*(1-k*.35))leaf(px,y,S,S*.34,Math.PI/2+r(-1.25,1.25),102+r(-14,10),pass==2?56:46,l)}}});

  cell('beard',(w,h)=>{for(let i=0;i<150;i++){const x=r(16,w-16),env=.35+.65*Math.pow(Math.abs(Math.sin(x*.021+1)*Math.cos(x*.047)),.6),len=r(.25,1)*(h-20)*env,W=r(3,9);
      g.fillStyle=col(r(66,92),r(20,36),r(9,24));g.beginPath();g.moveTo(x-W,0);g.bezierCurveTo(x-W+r(-9,9),len*.4,x+r(-14,14),len*.7,x+r(-6,6),len);g.bezierCurveTo(x+r(-8,14),len*.7,x+W+r(-9,9),len*.4,x+W,0);g.fill();
      for(let y=10;y<len*.9;y+=r(14,28))leaf(x+r(-7,7),y,r(9,17),2.2,Math.PI/2+r(-.8,.8),r(68,92),30,r(13,28),0)}});

  const puff=(n,S0,S1,hue,sat,l0,l1,rad)=>(w,h)=>{for(let i=0;i<n;i++){const k=i/n,a=r(0,TAU),d=Math.pow(R(),.66)*rad*(1-k*.15)*(.90+.10*Math.sin(a*5+n)),S=r(S0,S1);
      const x=w/2+Math.cos(a)*d,y=h/2+Math.sin(a)*d;leaf(x,y,S,S*r(.26,.36),Math.atan2(Math.sin(a)+.55,Math.cos(a))+r(-.8,.8),hue+r(-12,12),sat+r(-8,8),lerp(l0,l1,k)+r(-4,5))}};
  cell('bush',puff(300,38,68,98,44,10,33,180));
  cell('canopy',puff(330,30,50,106,42,11,29,205));
  cell('creeper',puff(420,24,42,90,50,12,37,218));

  cell('broad',(w,h)=>{for(let i=0;i<11;i++){const a=-Math.PI/2+lerp(-1.5,1.5,((i*7)%11)/10)+r(-.1,.1),L=r(230,330)*(1-Math.abs(a+Math.PI/2)*.16),bx=w/2,by=h-40;
      const sx=bx+Math.cos(a)*L*.38,sy=by+Math.sin(a)*L*.38;g.strokeStyle=col(85,40,22);g.lineWidth=5;g.beginPath();g.moveTo(bx,by);g.lineTo(sx,sy);g.stroke();
      leaf(sx,sy,L*.62,L*.155,a+r(-.25,.25),r(94,112),54,17+i*2+r(-2,3))}});
  cell('sprig',(w,h)=>{for(let k=0;k<7;k++){const x0=w/2+r(-60,60),a=-Math.PI/2+r(-.75,.75),L=r(200,370);const st=3+(L/85|0);
      g.strokeStyle=col(80,48,28);g.lineWidth=4;g.beginPath();g.moveTo(x0,h-14);g.lineTo(x0+Math.cos(a)*L,h-14+Math.sin(a)*L);g.stroke();
      for(let i=1;i<=st;i++){const u=i/st,x=x0+Math.cos(a)*L*u,y=h-14+Math.sin(a)*L*u,S=lerp(112,74,u)*r(.75,1.15);
        for(const s of[-1,1])leaf(x,y,S,S*.30,a+s*lerp(1.25,.45,u)+r(-.2,.2),84+r(-10,12),58,24+u*13+r(-7,6))}}});
  cell('banana',(w,h)=>{const L=h-60;g.save();g.translate(w/2,h-20);g.rotate(-Math.PI/2);
      leaf(0,0,L,150,0,96,52,33);g.globalCompositeOperation='destination-out';for(let i=0;i<13;i++){const x=r(.15,.9)*L,s=R()<.5?-1:1;g.beginPath();g.moveTo(x,s*r(18,40));g.lineTo(x+r(30,60),s*170);g.lineTo(x+r(38,80),s*170);g.fill()}g.restore()});
  cell('litter',()=>{const H=[[24,62,28],[34,66,36],[18,45,18],[72,60,32]];H.forEach(([h,s,l],i)=>{const x=(i%2)*256,y=(i>>1)*256;leaf(x+22,y+128,212,62,0,h,s,l);
      for(let k=0;k<14;k++){g.globalAlpha=.35;g.fillStyle=col(20,40,10);g.beginPath();g.arc(x+r(60,190),y+r(104,152),r(2,7),0,TAU);g.fill();g.globalAlpha=1}})});
  cell('tuft',(w,h)=>{for(let i=0;i<120;i++){const x=w/2+r(-110,110),a=-Math.PI/2+(x-w/2)/170+r(-.3,.3);leaf(x,h-12,r(150,400),r(5,10),a,r(78,96),58,16+i*.17+r(-4,4),0)}});

  const bough=snow=>(w,h)=>{const n=46;g.strokeStyle=col(28,25,14);g.lineWidth=7;g.beginPath();g.moveTo(w/2,h);g.lineTo(w/2,30);g.stroke();
    for(let i=0;i<n;i++){const u=i/n,y=h-20-u*(h-70),len=228*Math.pow(1-u*.92,.75)*r(.72,1.05);for(const s of[-1,1]){const a=s<0?Math.PI+.55+u*.35:-.55-u*.35,m=len/7|0;
      g.strokeStyle=col(30,25,16);g.lineWidth=2.4;g.beginPath();g.moveTo(w/2,y);g.lineTo(w/2+Math.cos(a)*len,y+Math.sin(a)*len+10);g.stroke();
      for(let k=0;k<m;k++){const v=k/m,px=w/2+Math.cos(a)*len*v,py=y+Math.sin(a)*len*v+v*v*10;for(const e of[-1,1]){g.strokeStyle=col(r(105,140),r(20,34),r(13,27)+u*5);g.lineWidth=2.6;g.beginPath();g.moveTo(px,py);const q=a+e*r(.5,1.1),l=r(13,24)*(1-v*.4);g.lineTo(px+Math.cos(q)*l,py+Math.sin(q)*l);g.stroke()}}
      if(snow){g.lineCap='round';for(let k=1;k<m;k+=1.6){const v=k/m;if(R()<.24)continue;g.strokeStyle=col(212,r(8,20),r(86,97));g.lineWidth=r(6,13)*(1-v*.35);const px=w/2+Math.cos(a)*len*v,py=y+Math.sin(a)*len*v+v*v*10-3;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a)*r(6,14),py+Math.sin(a)*r(6,14));g.stroke()}g.lineCap='butt'}}}};
  cell('spruce',bough(false));cell('snowspruce',bough(true));
  const twig=snow=>(w,h)=>{const lines=[];const go=(x,y,a,L,W,d)=>{const n=4;for(let i=0;i<n;i++){const a2=a+r(-.22,.22),x2=x+Math.cos(a2)*L/n,y2=y+Math.sin(a2)*L/n;lines.push([x,y,x2,y2,W*(1-i/n*.3)]);x=x2;y=y2;a=a2;if(d>0&&R()<.85)go(x,y,a+(R()<.5?-1:1)*r(.35,1.0),L*r(.45,.72),W*.58,d-1)}if(d>0)go(x,y,a+r(-.3,.3),L*.6,W*.65,d-1)};
    for(const o of snow?[-.55,-.18,.2,.58]:[-.42,.05,.46])go(w/2+o*20,h-10,-Math.PI/2+o,snow?185:200,snow?6.5:5.5,snow?3:4);
    g.lineCap='round';for(const[x,y,X,Y,W]of lines){g.strokeStyle=col(r(18,34),r(10,20),snow?r(11,22):r(18,36));g.lineWidth=Math.max(1.3,W);g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
    if(snow)for(const[x,y,X,Y,W]of lines){if(R()<.10)continue;const fl=Math.abs(X-x)/Math.hypot(X-x,Y-y);g.strokeStyle=col(212,r(6,18),r(84,97));g.lineWidth=(W*.55+3.4)*(.45+.75*fl);const k=1.2+W*.45;g.beginPath();g.moveTo(x,y-k);g.lineTo(X,Y-k);g.stroke()}g.lineCap='butt'};
  cell('twigs',twig(false));cell('snowtwig',twig(true));
  cell('monstera',(w,h)=>{g.save();g.translate(w/2,h-14);g.strokeStyle=col(95,40,24);g.lineWidth=9;g.beginPath();g.moveTo(0,0);g.lineTo(0,-90);g.stroke();g.translate(0,-60);
    for(const s of[-1,1]){g.fillStyle=col(112,48,s<0?27:20);g.beginPath();g.moveTo(0,-20);g.bezierCurveTo(s*120,70,s*250,-40,s*225,-170);g.bezierCurveTo(s*205,-300,s*90,-390,0,-418);g.fill();
      for(let i=1;i<9;i++){const y=-30-i*42;g.strokeStyle=col(100,42,38);g.lineWidth=4;g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(s*110,y-14,s*215,y-52+i*3);g.stroke()}
      g.globalAlpha=.22;g.fillStyle=col(140,20,88);g.beginPath();g.ellipse(s*95,-210,48,120,s*.35,0,TAU);g.fill();g.globalAlpha=1}
    g.strokeStyle=col(88,46,44);g.lineWidth=7;g.beginPath();g.moveTo(0,0);g.lineTo(0,-405);g.stroke();
    g.globalCompositeOperation='destination-out';for(const s of[-1,1])for(let i=1;i<8;i++){const y=-14-i*44;g.beginPath();g.moveTo(s*(78+r(0,24)),y-22);g.lineTo(s*262,y-84+i*3);g.lineTo(s*262,y-56+i*3);g.fill()}g.restore()});
  cell('maple',(w,h)=>{const star=(x,y,S,a,l,hu)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=col(hu,45,l);g.beginPath();for(let i=0;i<10;i++){const t=-Math.PI/2+i/10*TAU,q=i%2?S*.42:S*(i==0?1.1:i==2||i==8?.95:.62);g.lineTo(Math.cos(t)*q,Math.sin(t)*q)}g.closePath();g.fill();g.strokeStyle=col(hu,30,l*.7);g.lineWidth=1.4;g.beginPath();g.moveTo(0,S);g.lineTo(0,-S*.8);g.stroke();g.restore()};
    for(let i=0;i<360;i++){const k=i/360,a=r(0,TAU),d=Math.sqrt(R())*212*(1-k*.2)*(.72+.18*Math.sin(a*3+1)+.10*Math.sin(a*7));star(w/2+Math.cos(a)*d,h/2+Math.sin(a)*d,r(14,25),r(0,TAU),lerp(20,52,k)+r(-5,6),r(60,85))}});

  const stems=(n,f)=>(w,h)=>{for(let i=0;i<n;i++){const k=i/n,x=w/2+r(-150,150),a=-Math.PI/2+(x-w/2)/420+r(-.16,.16);f(x,h-8,a,k,w,h)}};
  cell('lavender',stems(64,(x,y,a,k)=>{const L=r(300,455),X=x+Math.cos(a)*L,Y=y+Math.sin(a)*L;g.strokeStyle=col(88,24,r(24,38));g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();for(let q=0;q<17;q++){const u=1-q*.021,hu=r(258,276);for(const s of[-1,1])leaf(x+Math.cos(a)*L*u,y+Math.sin(a)*L*u,r(12,20),5.5,a+s*r(.4,1.1),hu,r(38,56),lerp(28,52,k)+r(-7,8),0)}if(k<.4)leaf(x,y,r(90,170),4,a+r(-.5,.5),92,26,r(24,38),0)}));
  cell('wheat',stems(90,(x,y,a,k)=>{const L=r(280,440),X=x+Math.cos(a)*L,Y=y+Math.sin(a)*L;g.strokeStyle=col(r(40,48),r(48,62),lerp(30,56,k));g.lineWidth=3.2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x,y-L*.6,X,Y);g.stroke();for(let q=0;q<9;q++){for(const s of[-1,1]){const px=X-Math.cos(a)*q*9,py=Y-Math.sin(a)*q*9;leaf(px,py,19,5,a+s*.42,r(38,46),62,lerp(40,64,k)+r(-5,6),0);if(q%2==0){g.strokeStyle=col(44,55,62);g.lineWidth=1.1;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a+s*.28)*48,py+Math.sin(a+s*.28)*48);g.stroke()}}}if(R()<.4)leaf(x+Math.cos(a)*L*.4,y+Math.sin(a)*L*.4,r(90,150),5,a+r(-.9,.9),46,50,44,0)}));
  cell('flowers',(w,h)=>{for(let i=0;i<70;i++){const x=w/2+r(-190,190);leaf(x,h-8,r(120,330),r(4,7),-Math.PI/2+r(-.4,.4),r(78,96),48,r(22,38),0)}const P=[[52,90,60],[0,0,92],[332,62,66],[268,55,60],[18,82,56],[212,68,62]];for(let i=0;i<46;i++){const x=w/2+r(-200,200),L=r(120,410),a=-Math.PI/2+(x-w/2)/500,X=x+Math.cos(a)*L,Y=h-8+Math.sin(a)*L,c=P[R()*P.length|0],S=r(12,22);g.strokeStyle=col(88,40,30);g.lineWidth=2.4;g.beginPath();g.moveTo(x,h-8);g.lineTo(X,Y);g.stroke();for(let q=0;q<7;q++)leaf(X,Y,S,S*.32,q/7*TAU+i,c[0],c[1],c[2]+r(-6,6),0);g.fillStyle=col(48,85,c[1]?48:58);g.beginPath();g.arc(X,Y,S*.24,0,TAU);g.fill()}});
  cell('blossom',(w,h)=>{for(let i=0;i<520;i++){const k=i/520,a=r(0,TAU),d=Math.sqrt(R())*214*(1-k*.2)*(.72+.18*Math.sin(a*3+2)+.10*Math.sin(a*8)),X=w/2+Math.cos(a)*d,Y=h/2+Math.sin(a)*d,S=r(10,16),l=lerp(56,92,k)+r(-6,5);for(let q=0;q<5;q++)leaf(X,Y,S,S*.46,q/5*TAU+i,344,r(30,52),l,0);if(k>.5){g.fillStyle=col(345,50,55);g.beginPath();g.arc(X,Y,2,0,TAU);g.fill()}}});
  const head=(n,f,lv)=>(w,h)=>{for(let i=0;i<n;i++){const k=i/n,x=w/2+r(-185,185),L=lerp(410,250,k)*r(.86,1.06),a=-Math.PI/2+(x-w/2)/900;for(let q=0;q<lv;q++)leaf(x+r(-8,8),h-6,L*r(.5,.85),r(9,16),a+r(-.45,.45),r(92,118),r(28,42),r(22,36),0);const X=x+Math.cos(a)*L,Y=h-6+Math.sin(a)*L;g.strokeStyle=col(96,34,34);g.lineWidth=6;g.beginPath();g.moveTo(x,h-6);g.lineTo(X,Y);g.stroke();f(X,Y,a,k)}};
  cell('tulip',head(15,(X,Y,a)=>{for(let q=0;q<5;q++)leaf(X,Y+18,62,17,a+[-.42,.42,-.20,.20,0][q],8,r(20,30),[44,48,56,60,68][q]+r(-4,4),0)},3));
  cell('sunflower',head(7,(X,Y)=>{for(let q=0;q<26;q++)leaf(X,Y,58,9,q/26*TAU+r(-.08,.08),r(42,49),92,r(46,58),0);for(let q=0;q<130;q++){const e=Math.sqrt(q/130)*25,t=q*2.4;g.fillStyle=col(r(20,32),50,r(10,24));g.beginPath();g.arc(X+Math.cos(t)*e,Y+Math.sin(t)*e,3.4,0,TAU);g.fill()}},4));
  cell('bluebell',(w,h)=>{for(let i=0;i<60;i++)leaf(w/2+r(-190,190),h-8,r(150,300),r(5,8),-Math.PI/2+r(-.55,.55),r(96,120),42,r(20,36),0);for(let i=0;i<30;i++){const x=w/2+r(-190,190),L=r(230,420),b=r(-1,1);let X=x,Y=h-8;g.strokeStyle=col(110,30,32);g.lineWidth=4;g.beginPath();g.moveTo(X,Y);const P=[];for(let q=0;q<=10;q++){const u=q/10;P.push([x+b*u*u*70,h-8-L*Math.sin(u*1.5)])}for(const p of P)g.lineTo(...p);g.stroke();for(let q=4;q<11;q++){const p=P[q];leaf(p[0],p[1],r(20,28),8,Math.PI/2+b*.5+r(-.4,.4),r(238,256),r(48,66),r(48,66),0)}}});
  cell('reeds',stems(80,(x,y,a,k)=>{const L=r(230,480);leaf(x,y,L,r(5,9),a+r(-.12,.12),r(48,82),r(28,46),lerp(20,46,k)+r(-5,5),0);if(R()<.22){const X=x+Math.cos(a)*L,Y=y+Math.sin(a)*L;g.strokeStyle=col(30,45,22);g.lineCap='round';g.lineWidth=13;g.beginPath();g.moveTo(X,Y);g.lineTo(X-Math.cos(a)*62,Y-Math.sin(a)*62);g.stroke();g.lineCap='butt'}}));
  cell('heather',stems(120,(x,y,a,k)=>{const L=r(170,390);g.strokeStyle=col(40,22,r(18,28));g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);g.stroke();for(let q=0;q<16;q++){const u=.38+q*.040;for(const s of[-1,1])leaf(x+Math.cos(a)*L*u,y+Math.sin(a)*L*u,r(9,15),4,a+s*r(.4,1.2),u>.60?r(312,332):r(74,96),u>.6?r(28,48):32,lerp(24,50,k)+r(-6,6),0)}}));
  cell('rice',stems(110,(x,y,a,k)=>{const x2=(x-256)*.42+256;leaf(x2,y,r(220,470),r(5,8),a+(x-256)/330+r(-.10,.10),r(82,102),r(56,72),lerp(24,48,k)+r(-5,6),0)}));
  cell('acacia',(w,h)=>{for(let i=0;i<620;i++){const k=i/620,a=r(0,TAU),d=Math.sqrt(R())*225*(1-k*.15)*(.78+.22*Math.sin(a*4+1)),X=w/2+Math.cos(a)*d,Y=h/2+Math.sin(a)*d;leaf(X,Y,r(16,27),r(3.5,6),r(0,TAU),r(62,86),r(28,42),lerp(13,36,k)+r(-4,5),0)}});

  // unpremultiplied upload, with leaf colour bled into the clear texels so edges stay green
  const d=g.getImageData(0,0,ATW*K,ATH*K).data,out=new Uint8Array(d.buffer.slice(0));
  for(const n in CELL){const[x0,y0,w,h]=CELL[n].map(v=>v*K),TW=ATW*K;let a=0,b=0,e=0,k=0;
    for(let y=y0;y<y0+h;y+=3*K)for(let x=x0;x<x0+w;x+=3*K){const i=(y*TW+x)*4;if(d[i+3]>200){a+=d[i];b+=d[i+1];e+=d[i+2];k++}}
    a=a/k*.8|0;b=b/k*.8|0;e=e/k*.8|0;
    for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++){const i=(y*TW+x)*4;if(d[i+3]<40){out[i]=a;out[i+1]=b;out[i+2]=e}}}
  const t=new THREE.DataTexture(out,ATW*K,ATH*K,THREE.RGBAFormat);t.colorSpace=THREE.SRGBColorSpace;
  t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=16;t.needsUpdate=true;return t}

// ---------- mesh builder ----------
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
class Builder{
  constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[]}
  v(x,y,z,nx,ny,nz,u,v,ao,sw,k,h){const l=Math.hypot(nx,ny,nz)||1;this.p.push(x,y,z);this.n.push(nx/l,ny/l,nz/l);this.u.push(u,v);this.c.push(ao,sw,k,h);return this.p.length/3-1}
  // flat card: centre c, half axes along R and U, own normal N
  card(c,R,U,w,h,uv,N,ao,s0,s1,hue,aoB=ao){const[a,b,e,f]=uv,x=w/2,y=h/2;
    const q=(i,j,u,v,o,s)=>this.v(c.x+R.x*i+U.x*j,c.y+R.y*i+U.y*j,c.z+R.z*i+U.z*j,N.x,N.y,N.z,u,v,o,s,0,hue);
    const A=q(-x,-y,a,f,aoB,s0),B=q(x,-y,e,f,aoB,s0),C=q(x,y,e,b,ao,s1),D=q(-x,y,a,b,ao,s1);this.i.push(A,B,C,A,C,D)}
  // arching frond folded along its midrib
  frond(o,yaw,len,up,droop,w,uv,seg,ao,hue,fold=.25){const[a,b,e,f]=uv,m=(a+e)/2,cx=Math.cos(yaw),cz=Math.sin(yaw);let x=0,y=0,an=up,pr=null;
    for(let i=0;i<=seg;i++){const t=i/seg,rx=o.x+cx*x,ry=o.y+y,rz=o.z+cz*x,sx=-cz,sz=cx,nx=-Math.sin(an)*cx,ny=Math.cos(an),nz=-Math.sin(an)*cz,W=w/2,L=lerp(ao*.45,ao,Math.min(1,t*1.8)),s=t*t*1.6,vv=lerp(f,b,t);
      const c=[this.v(rx+sx*W+nx*W*fold,ry+ny*W*fold,rz+sz*W+nz*W*fold,nx-sx*.35,ny,nz-sz*.35,a,vv,L,s,0,hue),this.v(rx,ry,rz,nx,ny,nz,m,vv,L*.85,s,0,hue),this.v(rx-sx*W+nx*W*fold,ry+ny*W*fold,rz-sz*W+nz*W*fold,nx+sx*.35,ny,nz+sz*.35,e,vv,L,s,0,hue)];
      if(pr)for(const k of[0,1])this.i.push(pr[k],pr[k+1],c[k+1],pr[k],c[k+1],c[k]);
      pr=c;const st=len/seg;x+=Math.cos(an)*st;y+=Math.sin(an)*st;an-=droop/seg}}
  tube(pts,rad,sides,ao,moss=0){let pr=null,run=0;
    for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[Math.min(i+1,pts.length-1)],o=pts[Math.max(i-1,0)],T=q.clone().sub(o).normalize(),A=Math.abs(T.y)>.9?V3(1,0,0):V3(0,1,0),X=A.cross(T).normalize(),Y=T.clone().cross(X),R=typeof rad=='function'?rad(i/(pts.length-1),0):rad;if(i)run+=p.distanceTo(o);
      const ring=[];for(let k=0;k<=sides;k++){const a=k/sides*TAU,rr=typeof rad=='function'?rad(i/(pts.length-1),a):R,c=Math.cos(a),s=Math.sin(a),nx=X.x*c+Y.x*s,ny=X.y*c+Y.y*s,nz=X.z*c+Y.z*s;
        ring.push(this.v(p.x+nx*rr,p.y+ny*rr,p.z+nz*rr,nx,ny,nz,k/sides*Math.max(1,Math.round(R*5)),run,typeof ao=='function'?ao(i/(pts.length-1)):ao,0,1,moss))}
      if(pr)for(let k=0;k<sides;k++)this.i.push(pr[k],ring[k+1],pr[k+1],pr[k],ring[k],ring[k+1]);pr=ring}}
  build(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.setAttribute('aC',new THREE.Float32BufferAttribute(this.c,4));g.setIndex(this.i);g.computeBoundingSphere();return g}
}

// ---------- plants ----------
function makeFern(seed){const R=rng(seed),b=new Builder(),n=9;for(let i=0;i<n;i++){const a=i/n*TAU+R()*.5;b.frond(V3(Math.cos(a)*.03,0,Math.sin(a)*.03),a,.75+R()*.4,1.15-R()*.45,1.5+R()*.6,.34+R()*.08,UV('fern'),6,1,R())}return b.build()}
function makePalm(seed,trunk){const R=rng(seed),b=new Builder(),n=11,t=trunk;
  if(t>.4){const pts=[];for(let i=0;i<=6;i++)pts.push(V3(Math.sin(i*.35)*.18*t/3,t*i/6-.2,0));b.tube(pts,.085,7,u=>lerp(.35,.8,u),.3)}
  for(let i=0;i<n;i++){const a=i/n*TAU+R()*.4;b.frond(V3(Math.sin(6*.35)*.18*t/3,t-.2,0),a,2.3+R()*1.1,1.2-R()*.7,1.5+R()*.7,.95+R()*.3,UV('palm'),8,.95,R(),.18)}return b.build()}
function makeBanana(seed,cl='banana',n=8,wd=.62){const R=rng(seed),b=new Builder();for(let i=0;i<n;i++){const a=i/n*TAU+R()*.6;b.frond(V3(0,0,0),a,1.5+R()*.9,1.42-R()*.35,.9+R()*.9,wd,UV(cl),6,.95,R(),.22)}return b.build()}
function makeBroad(seed){const R=rng(seed),b=new Builder(),n=6;for(let i=0;i<n;i++){const a=i/n*TAU+R(),t=.35+R()*.5,S=.7+R()*.35,O=V3(Math.cos(a),0,Math.sin(a)),U=V3(O.x*Math.sin(t),Math.cos(t),O.z*Math.sin(t)),X=V3(-O.z,0,O.x),N=O.clone().multiplyScalar(-Math.cos(t)*.4).add(V3(0,1,0)).add(O.clone().multiplyScalar(.5));
    b.card(U.clone().multiplyScalar(S*.46),X,U,S,S,UV('broad'),N,1,0,1,R(),.4)}return b.build()}
function makeSprig(seed,cellName='sprig'){const R=rng(seed),b=new Builder(),n=4;for(let i=0;i<n;i++){const a=i/n*Math.PI+R()*.5,t=(R()-.5)*.9,S=.17+R()*.11,O=V3(Math.cos(a),0,Math.sin(a)),U=V3(-O.z*Math.sin(t),Math.cos(t),O.x*Math.sin(t));
    b.card(V3((R()-.5)*.17,S*.44,(R()-.5)*.17),O,U,S*1.05,S,UV(cellName),V3((R()-.5)*.6,1,(R()-.5)*.6),1.05,0,.6,R(),.42)}return b.build()}
function makeBush(seed,rad,ht,n,cellName='bush'){const R=rng(seed),b=new Builder();for(let i=0;i<n;i++){const a=R()*TAU,e=Math.pow(R(),.75),el=e*Math.PI*.5,k=.55+.45*R(),O=V3(Math.cos(a)*Math.cos(el),Math.sin(el),Math.sin(a)*Math.cos(el)),c=V3(O.x*rad*k,.1+O.y*ht*k,O.z*rad*k);
    const N=O.clone().add(V3((R()-.5)*.7,.35,(R()-.5)*.7)).normalize(),F=O.clone().add(V3((R()-.5)*1.3,(R()-.5)*.9,(R()-.5)*1.3)).normalize(),X=V3(0,1,0).cross(F).normalize(),U=F.clone().cross(X),S=lerp(.75,1.15,R())*Math.min(1,rad);
    b.card(c,X,U,S,S,UV(cellName),N,lerp(.30,1,smooth(.5,1,k))*lerp(.45,1.05,O.y),.5,.8,R())}return b.build()}

// curtain of leaves or moss hanging from a point
function hang(b,R,p,w,h,name,N,ao,yaw){const X=V3(Math.cos(yaw),0,Math.sin(yaw));const U=V3((R()-.5)*.12,1,(R()-.5)*.12).normalize();b.card(V3(p.x,p.y-h/2,p.z),X,U,w,h,UV(name),N,ao,1.1,.05,R(),ao*.8)}
function makeTree(seed,o){const R=rng(seed),b=new Builder(),H=o.H,r=o.r,pts=[],lean=(R()-.5)*1.4,lz=(R()-.5)*1.4,ph=R()*9,N=16;
  const at=t=>V3(lean*t*t+Math.sin(t*5+ph)*.16,H*t-.7,lz*t*t+Math.cos(t*4+ph)*.16);
  if(!o.far||1){for(let i=0;i<=N;i++)pts.push(at(Math.pow(i/N,1.5)));
    b.tube(pts,(t,a)=>{const y=Math.pow(t,1.5);return r*(1-y*.6)*(1+Math.exp(-y*H*1.1)*(.9+.55*Math.sin(a*3+ph)+.3*Math.sin(a*5+ph*2)))},o.far?7:12,t=>lerp(.42,.75,t),o.moss??.5)}
  // leafy sleeve
  for(let i=0;i<o.vines;i++){let t=.03+Math.pow(R(),.8)*.93,a=R()*TAU;for(let q=0;q<6&&noise3(Math.cos(a)*1.3+5,t*H*.42,Math.sin(a)*1.3+5,seed)<.47;q++){t=.03+Math.pow(R(),.8)*.93;a=R()*TAU}const c=at(t),h=lerp(1.5,3.4,R())*(o.far?1.6:1),k=r*(1-t*.55)+.10+Math.pow(R(),1.4)*o.puff*(.35+1.5*noise3(Math.cos(a)*1.1+9,t*H*.30,Math.sin(a)*1.1+9,seed+5)),O=V3(Math.cos(a),0,Math.sin(a));
    const y=Math.max(c.y+h*.35,h*.94);hang(b,R,V3(c.x+O.x*k,y,c.z+O.z*k),lerp(.8,1.5,R())*(o.far?1.7:1),h,'vine',V3(O.x,.35,O.z),lerp(.30,.95,Math.min(1,k/(r+o.puff*.8)))*lerp(.55,1,t),a+Math.PI/2+(R()-.5)*1.1)}
  // boughs bearded with moss
  for(const br of o.boughs||[]){const c=at(br.y/H),yaw=br.yaw,q=[],L=br.len,n=9;for(let i=0;i<=n;i++){const u=i/n;q.push(V3(c.x+Math.cos(yaw)*L*u+Math.sin(u*7+ph)*.16,c.y+Math.sin(u*Math.PI*.8)*br.rise+Math.sin(u*11+ph)*.10,c.z+Math.sin(yaw)*L*u+Math.sin(u*6+ph*2)*.28))}
    b.tube(q,t=>lerp(br.r||.11,.025,t),6,.55,.9);
    const m=(L*br.beard)|0;for(let i=0;i<m;i++){const u=.05+R()*.93,j=Math.min(n-1,u*n|0),p=q[j].clone().lerp(q[j+1],u*n-j),h=.35+R()*1.0;hang(b,R,V3(p.x,p.y+.05,p.z),.5+R()*.5,h,'beard',V3(R()-.5,.5,R()-.5),.75,yaw+(R()-.5)*1.5)}
    const v=(L*br.leaf)|0;for(let i=0;i<v;i++){const u=.1+R()*.9,j=Math.min(n-1,u*n|0),p=q[j].clone().lerp(q[j+1],u*n-j),h=lerp(.8,br.drop||1.6,R());hang(b,R,V3(p.x+(R()-.5)*.8,p.y+.25,p.z+(R()-.5)*.8),.8+R()*.6,h,'vine',V3(R()-.5,.6,R()-.5),.85,R()*TAU)}
    const s=(L*(br.spray||0))|0;for(let i=0;i<s;i++){const u=.25+R()*.8,j=Math.min(n-1,u*n|0),p=q[j].clone().lerp(q[Math.min(n,j+1)],Math.min(1,u*n-j)),S=1.0+R()*.9,F=V3(R()-.5,.8+R()*.6,R()-.5).normalize(),X=V3(R()-.5,0,R()-.5).normalize(),U=F.clone().cross(X).normalize();b.card(V3(p.x+(R()-.5)*1.4,p.y+(R()-.3)*.9,p.z+(R()-.5)*1.4),X,U,S,S,UV('canopy'),V3(R()-.5,.8,R()-.5),.75,.5,.5,R())}}
  // crown
  for(let i=0;i<o.crown;i++){const a=R()*TAU,k=Math.sqrt(R())*o.cr,y=H*(.62+.4*R())*(1-k/o.cr*.12),c=at(Math.min(1,y/H)),S=lerp(1.7,2.9,R())*(o.far?1.35:1),F=V3((R()-.5)*1.6,(R()-.2)*1.2,(R()-.5)*1.6).normalize(),X=V3(0,1,0).cross(F).normalize(),U=F.clone().cross(X);
    b.card(V3(c.x+Math.cos(a)*k,y,c.z+Math.sin(a)*k),X,U,S,S,UV('canopy'),V3(Math.cos(a)*.7,.6,Math.sin(a)*.7),lerp(.35,.95,k/o.cr),.4,.5,R())}
  // bare lianas
  for(let i=0;i<(o.liana||0);i++){const a=R()*TAU,k=r+.5+R()*1.8,y0=3.5+R()*6,q=[];const x=Math.cos(a)*k,z=Math.sin(a)*k,sg=R()*2;for(let j=0;j<=10;j++){const u=j/10;q.push(V3(x+Math.sin(u*Math.PI)*sg*.8+Math.sin(u*9+a)*.09,y0*(1-u)-.2,z+Math.sin(u*9+a)*.07))}b.tube(q,.007+R()*.009,4,.5,.3)}
  return b.build()}
function makeRoots(seed){const R=rng(seed),b=new Builder();for(let i=0;i<6;i++){const q=[],L=.7+R()*.9,z0=(R()-.5)*1.4;for(let j=0;j<=12;j++){const u=j/12;q.push(V3(u*L-.6,.10+(1-u)*.42*(.5+R()*.1)-u*.10+Math.sin(u*8+i)*.05,z0+Math.sin(u*4+i*2)*.35+u*(R()-.5)*.1+(i-2.5)*u*.35))}b.tube(q,t=>lerp(.050,.010,t)*(1+.2*Math.sin(t*20+i)),6,.65,.25)}return b.build()}
function makeLitter(){const b=new Builder(),[a,e,c,d]=UV('litter',0),m=(a+c)/2,n=(e+d)/2;[[a,e,m,n]].forEach(u=>{const w=.13,h=.13,cu=.018;const N=[0,1,0];const A=b.v(-w/2,cu,-h/2,...N,u[0],u[1],1,0,0,0),B=b.v(0,.0,-h/2,...N,(u[0]+u[2])/2,u[1],1,0,0,0),C=b.v(w/2,cu*1.6,-h/2,...N,u[2],u[1],1,0,0,0),D=b.v(-w/2,cu,h/2,...N,u[0],u[3],1,0,0,0),E=b.v(0,0,h/2,...N,(u[0]+u[2])/2,u[3],1,0,0,0),F=b.v(w/2,cu*1.6,h/2,...N,u[2],u[3],1,0,0,0);b.i.push(A,E,B,A,D,E,B,F,C,B,E,F)});return b.build()}
function makeBamboo(seed){const R=rng(seed),b=new Builder();for(let i=0;i<16;i++){const a=R()*TAU,k=R()*.7,H=5.5+R()*4,le=1+R()*2.6,q=[];for(let j=0;j<=10;j++){const u=j/10;q.push(V3(Math.cos(a)*(k+le*u*u*u),H*(u-.12*u*u*u)-.2,Math.sin(a)*(k+le*u*u*u)))}b.tube(q,t=>lerp(.045,.012,t),5,.8,.9);
    for(let j=0;j<13;j++){const u=.22+R()*.78,e=Math.min(9,u*10|0),p=q[e].clone().lerp(q[e+1],u*10-e),S=.9+R()*.9,F=V3(R()-.5,R()*.7,R()-.5).normalize(),X=V3(0,1,0).cross(F).normalize(),U=F.clone().cross(X);b.card(V3(p.x+(R()-.5)*.9,p.y-S*.15,p.z+(R()-.5)*.9),X,U,S,S,UV(R()<.6?'canopy':'vine'),V3(Math.cos(a)*.5+R()-.5,.7,Math.sin(a)*.5+R()-.5),lerp(.45,1,u),.7,.9,.6+R()*.4)}}return b.build()}
function litterVariant(k){const g=makeLitter(),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)+(k%2)*256/2048,u.getY(i)+(k>>1)*256/ATH);return g}

// ---------- rocks: a ball cut by random planes, edges worn round ----------
function hash3(x,y,z,s){let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,2147483647)^Math.imul(s,1274126177);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function noise3(x,y,z,s){const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);x-=i;y-=j;z-=k;const u=x*x*(3-2*x),v=y*y*(3-2*y),w=z*z*(3-2*z),h=(a,b,c)=>hash3(i+a,j+b,k+c,s);
  return lerp(lerp(lerp(h(0,0,0),h(1,0,0),u),lerp(h(0,1,0),h(1,1,0),u),v),lerp(lerp(h(0,0,1),h(1,0,1),u),lerp(h(0,1,1),h(1,1,1),u),v),w)}
function makeRock(seed,detail,cuts=11,log=false){const R=rng(seed),pl=[];for(let i=0;i<cuts;i++){const z=R()*2-1,a=R()*TAU,q=Math.sqrt(1-z*z);pl.push([q*Math.cos(a),z,q*Math.sin(a),.62+R()*.34])}
  const rad=(x,y,z)=>{let s=0;for(const p of pl){const d=x*p[0]+y*p[1]+z*p[2];if(d>.05){const t=p[3]/d;s+=Math.exp(-13*t)}}s+=Math.exp(-13);let r=-Math.log(s)/13;return r*(1+(noise3(x*2+9,y*2+9,z*2+9,seed)-.5)*.30+(noise3(x*6+9,y*6+9,z*6+9,seed)-.5)*.09)};
  const g=new THREE.IcosahedronGeometry(1,detail),P=g.attributes.position,N=g.attributes.normal,a=V3(),t=V3(),u=V3();
  const f=(x,y,z)=>{const l=Math.hypot(x,y,z);x/=l;y/=l;z/=l;const r=rad(x,y,z);return V3(x*r,y*r,z*r)};
  for(let i=0;i<P.count;i++){a.fromBufferAttribute(P,i).normalize();(Math.abs(a.y)>.9?t.set(1,0,0).cross(a):t.set(-a.z,0,a.x)).normalize();u.crossVectors(a,t);const e=.035,p=f(a.x,a.y,a.z),q=f(a.x+t.x*e,a.y+t.y*e,a.z+t.z*e).sub(p),s=f(a.x+u.x*e,a.y+u.y*e,a.z+u.z*e).sub(p),n=q.cross(s).normalize();if(n.dot(a)<0)n.negate();P.setXYZ(i,p.x,p.y,p.z);N.setXYZ(i,n.x,n.y,n.z)}
  g.computeBoundingSphere();return g}

// ---------- trees for the colder and drier places ----------
function makeConifer(seed,o){const R=rng(seed),b=new Builder(),H=o.H,r=o.r,ph=R()*9,q=[];for(let i=0;i<=12;i++){const u=Math.pow(i/12,1.3);q.push(V3(Math.sin(u*4+ph)*.10*H/20,H*u-.4,Math.cos(u*3+ph)*.10*H/20))}
  b.tube(q,(t,a)=>{const y=Math.pow(t,1.3);return r*(1-y*.92)*(1+Math.exp(-y*H*1.3)*(.55+.25*Math.sin(a*4+ph)))},o.sides||9,t=>lerp(.55,.9,t),o.moss??.25);
  const cl=o.snow?'snowspruce':'spruce';
  for(let i=0;i<o.n;i++){const u=lerp(o.from,.985,Math.pow(i/o.n,.9)),y=H*u,a=i*2.399+R()*.5,k=(1-u)/(1-o.from),L=lerp(.35,o.L,Math.pow(k,.8))*(.7+.45*R());b.frond(V3(0,y,0),a,L,.35-k*.45+R()*.2,.55+R()*.5,L*(o.w||.62),UV(cl),4,lerp(.95,.55,k*.6)*(.75+.3*R()),R(),-.12)}
  // dead limbs under the crown
  for(let i=0;i<(o.dead||0);i++){const y=H*(.10+R()*(o.from-.02)),a=R()*TAU,L=.6+R()*2.4,p=[];for(let j=0;j<=4;j++){const t=j/4;p.push(V3(Math.cos(a)*L*t,y+Math.sin(t*3+i)*.10-t*t*L*.16,Math.sin(a)*L*t+Math.sin(t*5+i)*.08))}b.tube(p,t=>lerp(.035,.006,t),4,.7,.3);
    if(R()<.7)b.card(V3(Math.cos(a)*L*.75,y-.1,Math.sin(a)*L*.75),V3(-Math.sin(a),0,Math.cos(a)),V3(Math.cos(a),-.12,Math.sin(a)),1.1,1.2,UV(o.snow?'snowtwig':'twigs'),V3(0,1,0),.8,.3,.8,R())}
  return b.build()}
function makeBare(seed,o){const R=rng(seed),b=new Builder(),cl=o.snow?'snowtwig':o.leaf||'twigs';
  const go=(p,d,L,rad,dep)=>{const n=dep==o.dep?7:4,q=[p.clone()];let c=p.clone(),v=d.clone();for(let i=0;i<n;i++){v.add(V3((R()-.5)*o.bend,(R()-.35)*o.bend*.7,(R()-.5)*o.bend)).normalize();c=c.clone().addScaledVector(v,L/n);q.push(c)}
    b.tube(q,(t,a)=>lerp(rad,rad*.52,t)*(dep==o.dep?1+Math.exp(-t*9)*(.6+.35*Math.sin(a*4+seed)):1),dep==o.dep?9:dep>1?6:4,.8,o.moss??.3);
    if(dep==0){for(let k=0;k<(o.cards??2);k++){const S=(o.tw||1.5)*(.7+R()*.6),U=v.clone().add(V3((R()-.5)*.9,(R()-.3)*.6,(R()-.5)*.9)).normalize(),X=V3(R()-.5,R()-.5,R()-.5).cross(U).normalize(),N=X.clone().cross(U);if(N.y<0)N.negate();b.card(c.clone().addScaledVector(U,o.leaf?S*.2:S*.42),X,U,S*1.1,S,UV(cl),N.add(V3(0,.6,0)),.95,.15,.8,R())}return}
    const m=dep==o.dep?o.fork:2+(R()<.45);for(let i=0;i<m;i++){const at=q[Math.max(2,Math.round(lerp(o.split||.45,1,(i+R()*.6)/m)*n))]||c,a=R()*TAU,sp=.45+R()*.55;const w=v.clone().multiplyScalar(1-sp*.45).add(V3(Math.cos(a)*sp,.12+R()*.25,Math.sin(a)*sp)).add(o.pull||V3(0,0,0)).normalize();go(at.clone(),w,L*(.52+R()*.22),rad*(.42+R()*.14),dep-1)}
    go(c.clone(),v,L*.55,rad*.5,dep-1)};
  go(V3(0,-.3,0),(o.dir||V3((R()-.5)*.25,1,(R()-.5)*.25)).clone().normalize(),o.H*.55,o.r,o.dep||3);return b.build()}
// slim woodland tree that leans over the path (+x) and carries its leaves high
function makeWood(seed,o){const R=rng(seed),b=new Builder(),q=[],H=o.H,ph=R()*9;for(let i=0;i<=10;i++){const u=i/10;q.push(V3(o.lean*u*u+Math.sin(u*6+ph)*.12,H*u-.3,Math.sin(u*4+ph)*.35*u))}
  b.tube(q,t=>o.r*(1-t*.7)*(1+Math.exp(-t*14)*.5),7,t=>lerp(.5,.85,t),.35);const cl=o.cell||'canopy';
  for(let i=0;i<o.br;i++){const u=.38+.6*i/o.br,j=Math.min(9,u*10|0),p=q[j].clone().lerp(q[j+1],u*10-j),a=R()*TAU,L=(1.1+R()*1.9)*(1.25-u*.6),e=V3(p.x+Math.cos(a)*L+o.lean*.12,p.y+L*.45,p.z+Math.sin(a)*L);b.tube([p,p.clone().lerp(e,.5).add(V3(0,.14,0)),e],t=>lerp(o.r*.30,.008,t),4,.7,.3);
    for(let k=0;k<o.lv;k++){const S=.55+R()*.75,F=V3((R()-.5)*2,(R()-.25)*1.5,(R()-.5)*2).normalize(),X=V3(0,1,0).cross(F).normalize(),U=F.clone().cross(X).normalize();b.card(e.clone().add(V3((R()-.5)*1.5,(R()-.4)*1.0,(R()-.5)*1.5)),X,U,S*1.15,S,UV(cl),F.multiplyScalar(.5).add(V3(0,.7,0)),.70+R()*.30,.5,.6,R())}}
  return b.build()}
// an old willow bowed right across the trail
function makeArch(seed){const R=rng(seed),b=new Builder(),q=[V3(-2.0,-.5,0),V3(-1.95,.5,.1),V3(-1.75,1.35,.15),V3(-1.2,2.05,.1),V3(-.35,2.42,0),V3(.6,2.50,-.1),V3(1.5,2.62,-.25),V3(2.5,3.1,-.5),V3(3.3,4.2,-.8)];
  b.tube(q,(t,a)=>lerp(.42,.15,t)*(1+.16*Math.sin(a*5+t*9)+.10*Math.sin(a*9-t*14)),12,.8,.45);
  for(let i=0;i<13;i++){const u=.12+i/14*.86,j=Math.min(7,u*8|0),p=q[j].clone().lerp(q[j+1],u*8-j),a=R()*TAU,L=1+R()*2.2,e=V3(p.x+Math.cos(a)*L*.7,p.y+.35+L*.8,p.z+Math.sin(a)*L*.9);b.tube([p,p.clone().lerp(e,.5).add(V3((R()-.5)*.4,.1,(R()-.5)*.4)),e],t=>lerp(.075,.014,t),5,.75,.3);for(let k=0;k<3;k++){const S=1.1+R()*.9,U=e.clone().sub(p).normalize().add(V3((R()-.5)*.8,(R()-.5)*.6,(R()-.5)*.8)).normalize(),X=V3(R()-.5,R()-.5,R()-.5).cross(U).normalize();b.card(e.clone().addScaledVector(U,S*.35),X,U,S*1.1,S,UV('twigs'),V3(0,1,0),.9,.2,.8,R())}}
  return b.build()}

function makeGrove(seed){const R=rng(seed),b=new Builder();for(let i=0;i<5;i++){const x=(R()-.5)*1.7,z=(R()-.5)*1.7,H=11+R()*5,le=.6+R()*1.6,a=R()*TAU,q=[];for(let j=0;j<=10;j++){const u=j/10;q.push(V3(x+Math.cos(a)*le*u*u*u,H*u-.2,z+Math.sin(a)*le*u*u*u))}b.tube(q,t=>lerp(.062,.018,t),7,t=>lerp(.55,1,t),1);
    for(let j=0;j<16;j++){const u=.48+R()*.52,e=Math.min(9,u*10|0),p=q[e].clone().lerp(q[e+1],u*10-e),S=1.0+R()*1.0,F=V3(R()-.5,R()*.6,R()-.5).normalize(),X=V3(0,1,0).cross(F).normalize(),U=F.clone().cross(X);b.card(V3(p.x+(R()-.5)*1.6,p.y-S*.1,p.z+(R()-.5)*1.6),X,U,S*1.1,S,UV(R()<.6?'canopy':'vine'),V3(R()-.5,.8,R()-.5),lerp(.6,1,u),.8,.9,.4+R()*.5)}}return b.build()}
function makeAcacia(seed,o){const R=rng(seed),b=new Builder(),H=o.H;const tips=[];const go=(p,d,L,rad,k)=>{const q=[p.clone()];let c=p.clone(),v=d.clone();for(let i=0;i<5;i++){v.add(V3((R()-.5)*.35,(R()-.4)*.2,(R()-.5)*.35)).normalize();c=c.clone().addScaledVector(v,L/5);q.push(c)}b.tube(q,t=>lerp(rad,rad*.55,t),k>1?8:5,.8,0);if(!k){tips.push(c);return}for(let i=0;i<3+(R()<.5);i++){const a=i/3.5*TAU+R();go(c.clone(),V3(Math.cos(a)*.9,.55+R()*.3,Math.sin(a)*.9).normalize(),L*(.55+R()*.2),rad*.5,k-1)}};go(V3(0,-.3,0),V3((R()-.5)*.4,1,(R()-.5)*.4).normalize(),H*.42,o.r,2);
  const top=Math.max(...tips.map(t=>t.y));for(const t of tips)for(let i=0;i<o.lv;i++){const S=1.3+R()*1.3;const F=V3((R()-.5)*.8,1,(R()-.5)*.8).normalize(),X=V3(R()-.5,0,R()-.5).normalize(),U=F.clone().cross(X).normalize();b.card(V3(t.x+(R()-.5)*2.4,lerp(t.y,top,.6)+(R()-.3)*.8,t.z+(R()-.5)*2.4),X,U,S*1.3,S,UV('acacia'),V3(R()-.5,1,R()-.5),.7+R()*.3,.3,.3,R())}return b.build()}
function makeCypress(seed,o){const R=rng(seed),b=new Builder(),H=o.H,q=[],ph=R()*9;for(let i=0;i<=14;i++){const u=Math.pow(i/14,1.6);q.push(V3(Math.sin(u*3+ph)*.35,H*u-1.2,Math.cos(u*4+ph)*.3))}b.tube(q,(t,a)=>{const y=Math.pow(t,1.6)*H;return o.r*(1-t*.6)*(1+1.7*Math.exp(-y*.55)*(1+.35*Math.sin(a*7+ph)))},16,t=>lerp(.5,.8,t),.35);
  for(let i=0;i<o.n;i++){const u=.40+.58*i/o.n,y=H*u-1.2,a=i*2.4+R(),L=(1.2-u*.75)*4.2*(.6+R()*.6),p=[];for(let j=0;j<=5;j++){const t=j/5;p.push(V3(Math.cos(a)*L*t,y+Math.sin(t*2.6)*.5,Math.sin(a)*L*t+Math.sin(t*6+i)*.12))}b.tube(p,t=>lerp(.09,.015,t),5,.7,.5);
    for(let k=0;k<5;k++){const t=.2+R()*.8,e=p[Math.min(5,Math.round(t*5))];hang(b,R,V3(e.x+(R()-.5)*.4,e.y+.05,e.z+(R()-.5)*.4),.7+R()*.6,.9+R()*1.9,'beard',V3(R()-.5,.5,R()-.5),.85,R()*TAU)}
    for(let k=0;k<3;k++){const e=p[2+(R()*4|0)],S=1.1+R()*1.0,F=V3((R()-.5)*1.4,.6+R()*.5,(R()-.5)*1.4).normalize(),X=V3(0,1,0).cross(F).normalize(),U=F.clone().cross(X);b.card(V3(e.x+(R()-.5),e.y+.35+R()*.4,e.z+(R()-.5)),X,U,S*1.2,S,UV('canopy'),V3(R()-.5,.9,R()-.5),.85,.4,.5,R())}}return b.build()}
function makeSaguaro(seed){const R=rng(seed),b=new Builder(),H=4.2+R()*2.2,rib=r=>(t,a)=>r*(t>.86?Math.sqrt(Math.max(.02,1-((t-.86)/.14)**2)):1)*(1+.09*Math.cos(a*12)),up=(x,z,y0,y1)=>{const q=[];for(let i=0;i<=16;i++)q.push(V3(x,lerp(y0,y1,1-Math.pow(1-i/16,2.2)),z));return q};b.tube(up(0,0,-.3,H),rib(.25),24,t=>lerp(.6,1,t),0);const n=1+(R()*3|0);for(let i=0;i<n;i++){const a=i*2.4+R(),y=H*(.38+R()*.22),d=.55+R()*.2,h=1+R()*1.4,q=[];for(let k=0;k<=14;k++){const u=k/14;q.push(u<.35?V3(Math.cos(a)*d*(u/.35),y+Math.sin(u/.35*1.57-1.57)*.18+.18,Math.sin(a)*d*(u/.35)):V3(Math.cos(a)*d,y+.18+h*(u-.35)/.65,Math.sin(a)*d))}b.tube(q,rib(.16),18,.95,0)}return b.build()}
function makeRedwood(seed){const R=rng(seed),b=new Builder(),q=[],H=34;for(let i=0;i<=14;i++)q.push(V3(Math.sin(i*.3+seed)*.12,H*Math.pow(i/14,1.5)-.8,0));b.tube(q,(t,a)=>{const y=Math.pow(t,1.5)*H;return 1.25*(1-t*.62)*(1+.75*Math.exp(-y*.8))*(1+.055*Math.sin(a*13+y*.3)+.05*Math.sin(a*7-y*.2))},26,t=>lerp(.5,.9,t),.12);for(let i=0;i<54;i++){const y=H*(.36+.6*i/54),a=i*2.4+R(),L=(2+R()*3.2)*(1.3-i/54*.7);b.frond(V3(Math.cos(a)*.8,y,Math.sin(a)*.8),a,L,.15+R()*.3,.7+R()*.5,L*.6,UV('spruce'),4,.6+R()*.3,R(),-.1)}return b.build()}
// Italian cypress: a tall dark flame
function makeSpire(seed){const R=rng(seed),b=new Builder(),H=9;b.tube([V3(0,-.3,0),V3(0,1.2,0)],.13,7,.6,.2);for(let i=0;i<150;i++){const u=Math.pow(R(),.85),y=-.25+u*(H+.25),rr=.80*Math.pow(Math.sin(Math.PI*Math.min(1,.16+u*.84)),.8)*(.75+.25*R()),a=R()*TAU,O=V3(Math.cos(a),.35,Math.sin(a)).normalize(),X=V3(-Math.sin(a),0,Math.cos(a)),U=V3(-Math.cos(a)*.18,1,-Math.sin(a)*.18).normalize();b.card(V3(Math.cos(a)*rr,y,Math.sin(a)*rr),X,U,.62,1.05,UV('canopy'),O,.55+.45*R(),.12,.2,R())}return b.build()}
