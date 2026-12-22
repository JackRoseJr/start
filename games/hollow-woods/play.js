/* Hollow Woods 3: everything drawn in the world, the light, the shadow, lanterns, memories, the flare and the Long Night */
const ZB=1.42,ZK=()=>ZB*OPT.z,SXX=x=>(x-cam-W/2)*ZK()+W/2,SYY=y=>(y-cy-H*.68)*ZK()+H*.68;
const FNT=(px,it)=>(it===0?'':'italic ')+px+'px HWF,Georgia,serif';
const ST_={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let MEM=ST_.get('jorj-mem',{})||{},BEST=ST_.get('jorj-best',{})||{},NIGHT=ST_.get('jorj-night',0)||0,tm=0,dth=0,newBest=0,TIP=null;
const bits=n=>(n&1)+(n>>1&1)+(n>>2&1),memCount=()=>Object.values(MEM).reduce((a,b)=>a+bits(b|0),0),MEMS=NL*3;
const SCARVES=[['Black',0,null],['Crimson',3,'#b3262b'],['Gold',30,'#d9a43a'],['Frost',70,'#9fd3ea'],['Violet',120,'#8d6ad6'],['Dawn',MEMS,'dawn']];
const FLIES=[['Gold',0,[255,226,160]],['Moonlight',15,[190,225,255]],['Rose',50,[255,180,190]],['Marsh green',95,[190,255,170]]];
const SCARF=()=>{const s=SCARVES[OPT.scarf];if(!s||!s[2])return null;return s[2]=='dawn'?'hsl('+((t*1.4)%360|0)+',75%,64%)':s[2]};
const FLYC=()=>(FLIES[OPT.fly]||FLIES[0])[2];
function tip(s,big){TIP={s,l:big?260:170,m:big?260:170,big}}

/* ---------- lanterns (places you come back to) and memories (three hidden lights a level) ---------- */
function placeLights(i){L.cps=[];L.mem=[];if(RUN)return;
 let c=exCells(L,90).filter(q=>q.clear);if(c.length<4)c=c.concat(exCells(L,45));const n=Math.max(2,Math.round(L.goal/1500));
 for(let k=1;k<=n;k++){const x=L.goal*k/(n+1);let b=null;for(const q of c)if(Math.abs(q.x-x)<560&&(!b||Math.abs(q.x-x)<Math.abs(b.x-x)))b=q;if(b&&L.cps.every(o=>Math.abs(o.x-b.x)>420))L.cps.push({x:b.x,y:b.y,lit:0,g:0})}
 L.cps.sort((a,b)=>a.x-b.x);
 const r=rn(i*71+29),free=(x,y)=>x>320&&x<L.goal-160&&!L.s.some(s=>x+22>s[0]&&x-22<s[0]+s[2]&&y+20>s[1]&&y-34<s[1]+s[3])&&!L.tn.some(([a,b])=>x>a-30&&x<b+30)&&!L.sw.some(s=>Math.abs(s[0]-x)<s[3]+60)&&!L.it.some(q=>q.r&&'gf'.includes(q.t)&&Math.abs(q.r[0]-x)<70)&&!L.it.some(q=>(q.t=='vn'||q.t=='cs'||q.t=='ld')&&Math.abs((q.x0??q.r[0])+60-x)<190)&&L.cps.every(o=>Math.abs(o.x-x)>60);
 const cand=[];for(const[x,w,y]of L.gp)if(w<=130)cand.push([x+w/2,y-92,3]);else if(w<420)for(let q=x+60;q<x+w;q+=90)cand.push([q,y-94,2]);
 for(const[x,w,y=G]of L.sp)cand.push([x+w/2,y-98,3]);for(const q of exCells(L,45))if(r()<.3)cand.push([q.x,q.y-104,1]);
 for(let k=0;k<3;k++){const lo=L.goal*k/3,hi=L.goal*(k+1)/3;const a=cand.filter(q=>q[0]>=lo&&q[0]<hi&&free(q[0],q[1])),top=a.filter(q=>q[2]>1),u=top.length?top:a;if(!u.length)continue;const q=u[r()*u.length|0];L.mem.push({x:q[0],y:q[1],k,got:(MEM[i]>>k)&1,v:0})}
 if(CPI>=0&&L.cps[CPI]){for(let k=0;k<=CPI;k++)L.cps[k].lit=1;const c2=L.cps[CPI];p.x=c2.x-7;p.y=c2.y-34;cam=p.x-W/2;cy=Math.min(p.y,L.lo-320)-CYO;cx=p.x-440;for(const q of Q.sc){q.x=q.px=p.x+7;q.y=q.py=p.y+9}Q.ff.x=p.x;Q.ff.y=p.y-20;PT.length=0}}
function lights(){const x=p.x+7,y=p.y+17;
 L.cps.forEach((c,k)=>{c.g+=((c.lit?1:0)-c.g)*.05;if(!c.lit&&Math.abs(c.x-x)<26&&Math.abs(c.y-p.y-p.h)<70){for(let j=0;j<=k;j++)L.cps[j].lit=1;CPI=k;if(OPT.mode=='classic')lives=Math.max(lives,3);gold(c.x,c.y-46,18);snd('lantern');if(li<3)tip('Lanterns remember you')}});
 for(const m of L.mem){if(m.got){if(m.v>0)m.v--;continue}if(Math.hypot(m.x-x,m.y-y)<34){m.got=1;m.v=60;const a=memCount();MEM[li]=(MEM[li]|0)|1<<m.k;ST_.set('jorj-mem',MEM);const b=memCount();gold(m.x,m.y,30);snd('memory');
   const un=SCARVES.concat(FLIES).filter(s=>s[1]>a&&s[1]<=b)[0];tip(un?'A new '+(SCARVES.includes(un)?'scarf: ':'firefly: ')+un[0]:'A memory  '+bits(MEM[li])+' / 3',!!un)}}
 if(glims>GL0){FLC=Math.max(0,FLC-110*(glims-GL0))}GL0=glims}
let GL0=0;
function flare(){if(scr!=2||pz||dead||win||!Q||Q.hit||FLC>0)return false;FLR=140;FLC=480;Q.fr=1;snd('flare');rumble(.4,160);if(L.ch)cx-=150;const f=Q.ff;for(let k=0;k<26;k++){const a=k/26*6.283;PT.push({x:f.x,y:f.y,vx:Math.cos(a)*(2+Math.random()*3),vy:Math.sin(a)*(2+Math.random()*3),l:40,m:40,g:0,r:1.5,c:FLYC().join(),gl:1})}return true}

/* ---------- step: records, steps underfoot, prompts ---------- */
const clampCam=()=>{const e=W/2-W/2/ZK(),a=-26-e,b=L.len+26-W/2-W/2/ZK();cam=Math.max(a,Math.min(b,cam))};
const s1=step;step=function(){const d0=dead,w0=win,h0=hi,lv0=Q.lv,on0=p.on,v0=p.vy,ph0=p.ph,sh0=shd,st0=st;s1();if(scr!=2)return;clampCam();
 if(!dead&&!win&&!done){tm++;lights()}
 if(dead&&!d0){dth++;snd('die');rumble(1,260)}
 if(win&&!w0){snd('win');if(!RUN){const b=BEST[li];newBest=!b||tm<b[0];BEST[li]=[newBest?tm:b[0],Math.min(dth,b?b[1]:1e9)];ST_.set('jorj-best',BEST)}}
 if(!dead){if(!on0&&p.on&&v0>5){snd('land',Math.min(1,v0/14));if(v0>10)rumble(.35,90)}if(p.on&&p.vx&&Math.floor(p.ph/Math.PI)!=Math.floor(ph0/Math.PI))snd('step',Math.abs(p.ax)/3);if(Q.lv>lv0)snd('lever');if(hi>h0){snd('hurt');rumble(.7,150)}if(shd>sh0||st>st0+2)snd('pick')}
 if(Q.fr)Q.fr=Q.fr<60?Q.fr+1:0;if(TIP&&--TIP.l<=0)TIP=null};
function levelDone(){if(RUN){RUN.dist+=L.goal;RUN.n++;RUN.w=(RUN.w+1)%10;load(0);return}
 if(!OPT.ua||li<=prog)prog=Math.max(prog,li+1);sv();CPI=-1;if(li+1>=NL)startCS(10,'done');else if(LI(li)==WS[WI(li)]-1)startCS(WI(li)+1,'map');else startL(li+1)}
function sv(){try{localStorage.setItem('jorj',prog)}catch(e){}}
function startL(i){RUN=null;CPI=-1;lives=5;tm=0;dth=0;scr=2;pz=0;done=0;getBG(WI(i));load(i)}
function toMap(m){RUN=null;done=0;pz=0;scr=1;sel=Math.min(li,PG());if(m)tip('Out of lives');sv()}
/* the Long Night: one endless chase through all ten worlds */
function startNight(){RUN={w:Math.random()*10|0,n:0,dist:0,seed:Math.random()*1e6|0};scr=2;pz=0;done=0;tm=0;dth=0;CPI=-1;lives=1;load(0)}
function buildRun(){const w=RUN.w,i=WO[w]+WS[w]-1,P0=plan,C0=chase,S0=hwSecondHalf;
 plan=()=>{const r=rn(RUN.seed+RUN.n*7717),bad=['lg','cg','pc','lift','bridge'],pool=WD[w].pool.filter(c=>!bad.includes(c)).concat('boulder','ladder','crush','spring','cr'),out=[['F',RUN.n?200:420]],
  par={hill:()=>[170+(r()*90|0),70+(r()*80|0)],valley:()=>[170+(r()*90|0),70+(r()*80|0)],steep:()=>[120+(r()*80|0)],sp:()=>[2+(r()*2|0)],pit:()=>[70+(r()*14|0)],cr:()=>[3+(r()*2|0)],tn:()=>[300],ts:()=>[2+(r()*2|0)]};
  for(let k=0;k<7+Math.min(6,RUN.n);k++){const c=pool[r()*pool.length|0];out.push([c,...(par[c]?par[c]():[])],['F',70])}out.push(['F',200]);return out};
 chase=()=>Math.min(2.62,1.5+RUN.n*.09);hwSecondHalf=()=>{};let o;try{o=build(i)}finally{plan=P0;chase=C0;hwSecondHalf=S0}o.n=WD[w].n;o.v=Object.assign({},o.v,{d:RUN.n?'the night goes on':'do not stop'});return o}
const runM=()=>RUN?Math.max(0,Math.floor((RUN.dist+(p?p.x:0))/22)):0;
function runOver(){const m=runM(),nb=m>NIGHT;if(nb){NIGHT=m;ST_.set('jorj-night',NIGHT)}const n=RUN.n;RUN=null;nightEnd(m,nb,n)}

/* ---------- ground ---------- */
const DARK=w=>rgb(mixC(P3[w].near,[0,0,0],.55)),RIMC=(w,a)=>rgb(mixC(P3[w].low,[255,255,255],.25),a);
const sway=x=>Math.sin(t*.028+x*.021)*1.6+Math.sin(t*.061+x*.05)*.8+(L.v.wd?-4:0);
function blade(x,y,h,w){let b=sway(x)*h*.09;const d=x-p.x-7;if(!dead&&Math.abs(d)<24&&Math.abs(y-p.y-p.h)<14)b+=(d<0?-1:1)*(24-Math.abs(d))*.42;g.moveTo(x-w,y+1);g.quadraticCurveTo(x+b*.2,y-h*.6,x+b,y-h);g.quadraticCurveTo(x+w+b*.2,y-h*.5,x+w,y+1)}
function cover(x0,x1,Y){ // what grows or lies on the ground
 const w=wi,q=w==3||w==4?8:w==9?10:5;g.beginPath();for(let x=Math.ceil(x0/q)*q;x<x1;x+=q){const s=Math.abs(Math.sin(x*12.9898)),s2=Math.abs(Math.sin(x*4.1)),y=Y(x);
  if(w==0){blade(x,y,5+s*9+(s2>.93?14:0),1.1)}
  else if(w==2){blade(x,y,7+s*13+(s2>.9?22:0),1.2);if(s2>.95){g.moveTo(x+4,y-26);g.ellipse(x+sway(x)*2.4,y-30,2,6,.1,0,7)}}
  else if(w==5){blade(x,y,4+s*10+(s2>.94?20:0),1.6)}
  else if(w==1||w==8){if(s>.55){const a=3+s*6;g.moveTo(x-a,y+1);g.lineTo(x-a*.4,y-a*.7);g.lineTo(x+a*.5,y-a*(.5+s2*.5));g.lineTo(x+a,y+1)}}
  else if(w==3){g.rect(x,y-2-(s>.8?3:0),5,3)}
  else if(w==4){if(((x/8|0)%4)<2)g.rect(x,y-5,8,6)}
  else if(w==6){if(s>.94)blade(x,y,16,1.4);else if(s>.7)g.rect(x,y-1.6,6,3)}
  else if(w==7){if(s>.74){const a=2+s*3;g.moveTo(x-a*.6,y+1);g.lineTo(x+(s2-.5)*3,y-a*1.7);g.lineTo(x+a*.6,y+1)}}
  else g.rect(x,y-((x/10|0)%2?1.5:4),8,5)}
 g.fill()}
function ground(X0,X1){const dk=DARK(wi),far=2000;g.fillStyle=dk;g.fillRect(-900,-1400,900,3800);g.fillRect(L.len,-1400,900,3800);
 for(const r of L.s){if(r[0]>X1||r[0]+r[2]<X0||r[3]<=500)continue;g.fillRect(r[0]-.5,r[1],r[2]+1,far)}
 for(const[a,b,c,d]of L.rp){if(c<X0||a>X1)continue;g.beginPath();g.moveTo(a-.5,b);g.lineTo(c+.5,d);g.lineTo(c+.5,d+far);g.lineTo(a-.5,b+far);g.fill()}
 // stones and roots under the surface
 g.strokeStyle=RIMC(wi,.075);g.lineWidth=1.3;g.beginPath();for(let x=Math.floor(X0/46)*46;x<X1;x+=46){const s=Math.abs(Math.sin(x*7.7)),f=L.s.find(r=>r[3]>500&&x>r[0]+24&&x<r[0]+r[2]-24);if(!f)continue;for(let k=0;k<3;k++){const y=f[1]+22+k*34+s*20,xx=x+((k*17+s*30)%30);if(wi==3||wi==4){g.rect(xx-14,y,28,12)}else{const q=7+s*5+k,z=s*2+k;g.moveTo(xx+Math.cos(z)*q,y+Math.sin(z)*q);g.ellipse(xx,y,q,3.4+s*3,z,0,6.284)}}}g.stroke();
 g.fillStyle=dk;
 const edge=(x0,y0,x1,y1)=>{const a=Math.max(x0,X0),b=Math.min(x1,X1);if(b<=a)return;const Y=x=>y0+(y1-y0)*(x-x0)/(x1-x0||1);g.fillStyle=dk;cover(a,b,Y);g.lineCap='butt';g.strokeStyle=RIMC(wi,.16);g.lineWidth=5;g.beginPath();g.moveTo(a,Y(a)+2);g.lineTo(b,Y(b)+2);g.stroke();g.strokeStyle=RIMC(wi,L.v.ice||wi==7?.95:.55);g.lineWidth=L.v.ice||wi==7?2.4:1.3;g.beginPath();g.moveTo(a,Y(a)+.6);g.lineTo(b,Y(b)+.6);g.stroke()};
 for(const r of L.s)if(r[3]>500&&r[0]<X1&&r[0]+r[2]>X0)edge(r[0],r[1],r[0]+r[2],r[1]);for(const r of L.rp)if(r[0]<X1&&r[2]>X0)edge(...r);
 // tunnels: heavy earth overhead, roots, and things that watch
 for(const[a,b,yb]of L.tn){if(b<X0||a>X1)continue;g.fillStyle=dk;g.beginPath();g.moveTo(a-10,yb-420);g.lineTo(a-6,yb-60);g.quadraticCurveTo(a-14,yb-20,a,yb);for(let x=a;x<b;x+=13){const s=Math.abs(Math.sin(x*1.9));g.lineTo(x+6,yb+2+s*6);g.lineTo(x+13,yb)}g.quadraticCurveTo(b+14,yb-20,b+6,yb-60);g.lineTo(b+10,yb-420);g.fill();
  g.strokeStyle=dk;g.lineCap='round';for(let x=a+12;x<b;x+=31){const s=Math.abs(Math.sin(x*3.3));if(s<.45)continue;g.lineWidth=1.6;g.beginPath();g.moveTo(x,yb);g.quadraticCurveTo(x+sway(x),yb+7,x+(s-.7)*9+sway(x)*1.4,yb+8+s*6);g.stroke()}
  g.strokeStyle=RIMC(wi,.3);g.lineWidth=1;g.beginPath();g.moveTo(a-9,yb-300);g.lineTo(a-6,yb-60);g.quadraticCurveTo(a-14,yb-20,a,yb);g.stroke();
  for(let k=0;k<6;k++){const ex=a+((k*7919+13)%97)/97*(b-a),ey=yb-16-(k%3)*13,d=Math.abs(p.x-ex);if(d<260){const bl=Math.sin(t*.05+k*2)>.93?.3:2.6,ox=Math.max(-1.6,Math.min(1.6,(p.x-ex)/40)),al=Math.min(1,(260-d)/90);g.fillStyle='rgba(255,255,255,'+al+')';g.beginPath();g.ellipse(ex-4+ox,ey,1.7,bl,0,0,7);g.ellipse(ex+4+ox,ey,1.7,bl,0,0,7);g.fill();LT.push([ex,ey,26,COLD,.35*al,0])}}}}
/* pits: a drop into pale mist */
function pits(X0,X1){for(const[a,w,y]of L.gp){if(a+w<X0||a>X1)continue;const pl=.5+.5*Math.sin(t*.04+a*.01),q=g.createLinearGradient(0,y-4,0,y+230),S=mixC(P3[wi].low,[255,255,255],.55);q.addColorStop(0,rgb(S,0));q.addColorStop(.3,rgb(S,.2+.1*pl));q.addColorStop(1,rgb(S,.85));g.fillStyle=q;g.fillRect(a,y-4,w,1200);
  g.fillStyle=rgb(S,.8);for(let k=0;k<5+w/60;k++){const mx=a+((k*37+11)%100)/100*w,my=y+210-((t*.7+k*47)%210),f=1-(y+210-my)/210;g.globalAlpha=.7*f;g.beginPath();g.arc(mx+Math.sin(t*.03+k)*4,my,1.4,0,7);g.fill()}g.globalAlpha=1;
  g.fillStyle=DARK(wi);for(let x=a+10;x<a+w-6;x+=26){const h=26+Math.abs(Math.sin(x*3))*42;g.beginPath();g.moveTo(x-7,y+260);g.lineTo(x+Math.sin(x)*4,y+180-h);g.lineTo(x+8,y+260);g.fill()}
  LT.push([a+w/2,y+90,120,COLD,.22,0])}}

/* ---------- things ---------- */
const BRT=[.62,1,.8,.85,.5,.9,.6,.5,.95,1]; // bright worlds need less added light
let LT=[]; // lights gathered while drawing: x, y, radius, colour, brightness, how much darkness they cut
const near=(x,d)=>Math.abs(p.x+7-x)<d;
function say(x,y,s,a=1){g.save();g.globalAlpha*=a;g.font=FNT(12.5);g.textAlign='center';const w=g.measureText(s).width/2+9;g.fillStyle='rgba(8,9,12,.72)';g.beginPath();g.roundRect(x-w,y-13,w*2,19,9);g.fill();g.fillStyle='#fff';g.fillText(s,x,y+.5);g.restore()}
const danger=(ph)=>.72+.28*Math.sin(t*.11+(ph||0));
function spike(x,y,h,w,b){g.moveTo(x-w,y+1);g.quadraticCurveTo(x-w*.2+b*.3,y-h*.45,x+b,y-h);g.quadraticCurveTo(x+w*.3+b*.3,y-h*.4,x+w,y+1)}
function things(X0,X1){const D=DARK(wi),rim=RIMC(wi,.5);
 // thorns
 for(const[x,w,y=G]of L.sp){if(x+w<X0||x>X1)continue;const th=()=>{g.beginPath();for(let k=0;k<w;k+=8){const s=Math.abs(Math.sin((x+k)*2.3));spike(x+k+4,y,13+s*8,4.6,(s-.5)*7)}};th();g.fillStyle='#000';g.fill();g.strokeStyle='rgba(255,255,255,'+danger(x)+')';g.lineWidth=1.3;g.stroke();LT.push([x+w/2,y-10,58,COLD,.42*danger(x),.55])}
 for(const i of L.it){const r=i.r,x=r?r[0]:i.x;if(x===undefined||x>X1+300||x+(r?r[2]:0)<X0-300)continue;const ph=HT+(i.ph||0);g.fillStyle=D;
  if(i.t=='g'){const yb=r[1]+r[3];g.fillRect(r[0]-7,i.y0-14,40,16);g.fillStyle='#000';for(let k=1;k<r[2];k+=8)g.fillRect(r[0]+k,r[1],4,r[3]-6);for(let k=0;k<5;k++)g.fillRect(r[0],r[1]+18+k*40,r[2],5);g.beginPath();for(let k=1;k<r[2];k+=8){g.moveTo(r[0]+k-1,yb-7);g.lineTo(r[0]+k+2,yb);g.lineTo(r[0]+k+5,yb-7)}g.fill();g.strokeStyle=rim;g.lineWidth=1;g.beginPath();for(let k=1;k<r[2];k+=8){g.moveTo(r[0]+k,r[1]);g.lineTo(r[0]+k,yb-7)}g.stroke()}
  else if(i.t=='v'){const n=near(i.x,34)&&Math.abs(p.y+p.h-i.y)<24,hx=i.x+(i.on?14:-14);g.fillStyle='#000';g.beginPath();g.moveTo(i.x-12,i.y+1);g.lineTo(i.x-7,i.y-10);g.lineTo(i.x+7,i.y-10);g.lineTo(i.x+12,i.y+1);g.fill();g.strokeStyle='#000';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(i.x,i.y-9);g.lineTo(hx,i.y-28);g.stroke();g.strokeStyle=rim;g.lineWidth=1;g.stroke();g.fillStyle=i.on?'#fff3cf':'#d9d4c8';g.beginPath();g.arc(hx,i.y-29,3.6,0,7);g.fill();LT.push([hx,i.y-29,i.on?60:34,WARM,i.on?.5:.3+.15*Math.sin(t*.08),.5]);if(n)say(i.x,i.y-48,KEYN('use')+'  pull')}
  else if(i.t=='rp'){const sd=i.sd||1,hx=i.x+sd*i.len*34,hy=i.y-62+i.len*16;g.fillStyle='#000';g.fillRect(i.x-9,i.y-164,18,8);const n=9;for(let k=0;k<=n;k++){const f=k/n;g.strokeStyle='#000';g.lineWidth=2.6;g.beginPath();g.ellipse(i.x+(hx-i.x)*f,i.y-154+(hy-i.y+154)*f,2.4,5,-(hx-i.x)*.006,0,7);g.stroke();g.strokeStyle=rim;g.lineWidth=.7;g.stroke()}g.strokeStyle=i.dn?'#777':'#fff3cf';g.lineWidth=2.6;g.beginPath();g.arc(hx,hy+9,7,0,7);g.stroke();if(!i.dn){LT.push([hx,hy+9,46,WARM,.35,.5]);if(near(i.x,80))say(i.x,i.y-176,'hold '+KEYN('use')+' and walk')}}
  else if(i.t=='p'){g.fillStyle='#000';g.fillRect(r[0]-4,r[1]+3,r[2]+8,5);g.fillStyle=i.on?'#fff3cf':'#8a867c';g.fillRect(r[0],r[1]+(i.on?3:0),r[2],4);LT.push([r[0]+r[2]/2,r[1],i.on?70:44,WARM,i.on?.4:.18,.3])}
  else if(i.t=='f'){g.strokeStyle='#000';g.lineWidth=2.4;g.beginPath();g.moveTo(r[0]+8,r[1]);g.lineTo(r[0]+8,r[1]-460);g.moveTo(r[0]+r[2]-8,r[1]);g.lineTo(r[0]+r[2]-8,r[1]-460);g.stroke();plank(r,rim)}
  else if(i.t=='b'){if(i.act)plank(r,rim);else{g.globalAlpha=.25;g.strokeStyle=rim;g.setLineDash([5,7]);g.lineWidth=1;g.strokeRect(r[0],r[1],r[2],r[3]);g.setLineDash([]);g.globalAlpha=1}}
  else if(i.t=='c'){const s=i.tm&&i.tm<36?Math.sin(t*2)*1.6:0;g.save();g.translate(s,0);g.fillStyle='#000';g.beginPath();g.moveTo(r[0],r[1]);g.lineTo(r[0]+r[2],r[1]);g.lineTo(r[0]+r[2]-6,r[1]+11);g.lineTo(r[0]+r[2]*.6,r[1]+16);g.lineTo(r[0]+r[2]*.35,r[1]+12);g.lineTo(r[0]+7,r[1]+15);g.fill();g.strokeStyle=rim;g.lineWidth=1.2;g.beginPath();g.moveTo(r[0],r[1]+.6);g.lineTo(r[0]+r[2],r[1]+.6);g.moveTo(r[0]+22,r[1]+2);g.lineTo(r[0]+27,r[1]+9);g.moveTo(r[0]+48,r[1]+2);g.lineTo(r[0]+43,r[1]+10);g.stroke();g.restore()}
  else if(i.t=='s'){const z=i.z>10?-7:Math.sin(t*.06+x)*.8;const cx0=r[0]+r[2]/2,y=r[1]+8;g.fillStyle='#000';g.beginPath();g.moveTo(cx0-7,y);g.quadraticCurveTo(cx0-4,y-9,cx0-6,y-13+z*.4);g.lineTo(cx0+6,y-13+z*.4);g.quadraticCurveTo(cx0+4,y-9,cx0+8,y);g.fill();g.beginPath();g.ellipse(cx0,y-8+z*.4,r[2]/2+3,11-z*.4,0,Math.PI,0);g.fill();g.strokeStyle='#fff3cf';g.lineWidth=1.4;g.stroke();LT.push([cx0,y-12,60,WARM,.28,.4])}
  else if(i.t=='k'){const m=ph%120,up=m<55?1:m>100?.45:.12,cx0=r[0]+r[2]/2,y=r[1]+14;g.fillStyle='#000';g.fillRect(cx0-25,y-3,50,4);const jaw=s=>{g.beginPath();g.moveTo(cx0,y);for(let k=0;k<=5;k++){const a=k/5,ax=cx0+s*(4+a*21),h=(7+15*Math.sin(a*2.4))*up;g.lineTo(ax-s*2,y-h*.5);g.lineTo(ax,y-h-2)}g.lineTo(cx0+s*26,y);g.fill();g.stroke()};g.strokeStyle='rgba(255,255,255,'+(m<55?danger(x):.45)+')';g.lineWidth=1.3;jaw(-1);jaw(1);LT.push([cx0,y-6,m<55?62:36,COLD,m<55?.45:.14,.4])}
  else if(i.t=='h'){const m=ph%150,act=m<40,cxh=r[0]+13,ln=act?22:m>118?8+Math.sin(t)*3:3;g.strokeStyle=act?'#fff':'#cfcfcf';g.lineCap='round';g.lineWidth=3.4;g.beginPath();g.moveTo(cxh,r[1]);g.quadraticCurveTo(cxh+Math.sin(t*.3)*5,r[1]+ln*.5,cxh+Math.sin(t*.4)*2,r[1]+ln);g.stroke();g.lineWidth=1.6;g.beginPath();for(const f of[-7,-2.5,2.5,7]){g.moveTo(cxh,r[1]+ln-2);g.quadraticCurveTo(cxh+f,r[1]+ln,cxh+f*1.1,r[1]+ln+5)}g.stroke();LT.push([cxh,r[1]+ln,act?56:30,COLD,act?.5:.2,.4])}
  else if(i.t=='vn'){const[tx,ty]=vineTip(i,160),mx=(i.ax+tx)/2-(tx-i.ax)*.12,my=(i.ay+ty)/2;g.strokeStyle='#000';g.lineCap='round';g.lineWidth=4.4;g.beginPath();g.moveTo(i.ax,i.ay-300);g.lineTo(i.ax,i.ay);g.quadraticCurveTo(mx,my,tx,ty);g.stroke();g.fillStyle='#000';for(let k=1;k<9;k++){const f=k/9,q=(1-f)*(1-f),x1=q*i.ax+2*f*(1-f)*mx+f*f*tx,y1=q*i.ay+2*f*(1-f)*my+f*f*ty;g.beginPath();g.ellipse(x1+(k%2?5:-5),y1,6.5,2.6,k%2?.5:-.5,0,7);g.fill()}g.strokeStyle='rgba(255,243,207,.7)';g.lineWidth=1;g.beginPath();g.moveTo(i.ax,i.ay);g.quadraticCurveTo(mx,my,tx,ty);g.stroke();LT.push([tx,ty,54,WARM,.3,.5]);
   if(VINE===i){const good=vineAng(i)>.25;say(p.x+7,p.y-16,good?'jump!':'wait for the swing',good?1:.6)}else if(p.x<i.x0+20&&p.x>i.x0-130)say(i.x0-34,i.y0-66,'jump to the vine')}
  else if(i.t=='ld'){g.strokeStyle='#000';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(r[0]+3,r[1]-6);g.lineTo(r[0]+3,r[1]+r[3]);g.moveTo(r[0]+r[2]-3,r[1]-6);g.lineTo(r[0]+r[2]-3,r[1]+r[3]);for(let y=r[1]+8;y<r[1]+r[3];y+=15){g.moveTo(r[0]+3,y);g.lineTo(r[0]+r[2]-3,y+1.5)}g.stroke();g.strokeStyle=RIMC(wi,.75);g.lineWidth=1;g.stroke();if(near(r[0]+13,80)&&p.y>r[1])say(r[0]+13,r[1]-16,'hold '+KEYN('jump')+' to climb')}
  else if(i.t=='cs'){const cx0=r[0]+r[2]/2;g.fillStyle='#000';g.fillRect(cx0-3,i.y0-480,6,r[1]-i.y0+480);g.beginPath();g.moveTo(r[0]-3,r[1]);g.lineTo(r[0]+r[2]+3,r[1]);g.lineTo(r[0]+r[2],r[1]+r[3]);for(let k=5;k>=0;k--){g.lineTo(r[0]+k*r[2]/5.0,r[1]+r[3]+(k%2?0:7))}g.fill();g.strokeStyle='rgba(255,255,255,'+danger(x)+')';g.lineWidth=1.3;g.stroke();const w=(HT+i.ph)%150;if(w>62&&w<92){g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.ellipse(cx0,i.y0,30,3,0,0,7);g.fill()}LT.push([cx0,r[1]+r[3],56,COLD,.35,.4])}
  else if(i.t=='bo'&&i.go!=2){g.save();g.translate(r[0]+15,r[1]+15);g.rotate(i.ang);g.fillStyle='#000';g.beginPath();for(let k=0;k<11;k++){const a=k/11*6.283,q=15+Math.sin(k*5)*1.8;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fill();g.strokeStyle='rgba(255,255,255,'+(i.go?danger(1):.4)+')';g.lineWidth=1.4;g.stroke();g.beginPath();g.moveTo(-8,-3);g.lineTo(-1,1);g.lineTo(3,8);g.moveTo(4,-8);g.lineTo(8,-1);g.stroke();g.restore();LT.push([r[0]+15,r[1]+15,50,COLD,i.go?.4:.12,.4])}
  else if(i.t=='wp'){if(!i.got){const y=r[1]+7+Math.sin(t*.07+r[0])*3;g.fillStyle='#eefcff';g.beginPath();g.arc(r[0]+7,y,4.4,0,7);g.fill();LT.push([r[0]+7,y,80,[190,235,255],.75,.8])}}
  else if(i.t=='tw')say(r[0]+30,r[1]+40,(L.it[i.a].on+L.it[i.b].on)+' of 2 levers',.8)}
 // orbs and stars
 for(const k of L.pk){if(k.got||k.x<X0||k.x>X1)continue;const y=k.y+Math.sin(t*.06+k.x)*4;LT.push([k.x,y,86,WARM,.7,.8]);g.save();g.translate(k.x,y);g.strokeStyle=g.fillStyle='#fff3cf';g.lineWidth=1.8;
  if(k.t=='sh'){for(const a of[0,1.05,2.1]){g.save();g.rotate(a+t*.02);g.beginPath();g.ellipse(0,0,11,4.4,0,0,7);g.stroke();g.restore()}g.beginPath();g.arc(0,0,2.6,0,7);g.fill()}else{g.rotate(t*.03);g.beginPath();for(let a=0;a<10;a++){const q=a%2?4.4:11;g.lineTo(Math.sin(a*.628)*q,-Math.cos(a*.628)*q)}g.closePath();g.fill()}g.restore()}
 // saws
 for(const s of L.sw){const sx=s[0]+Math.sin(HC*s[4])*s[3];if(s[0]+s[3]<X0-40||s[0]-s[3]>X1+40)continue;g.fillStyle='#000';g.fillRect(s[0]-s[3]-26,s[1]+17,s[3]*2+52,6);g.save();g.translate(sx,s[1]);g.rotate(HC*.3);g.beginPath();for(let k=0;k<20;k++){const a=k*.31416;g.lineTo(Math.cos(a)*s[2],Math.sin(a)*s[2]);g.lineTo(Math.cos(a+.24)*s[2]*.76,Math.sin(a+.24)*s[2]*.76)}g.closePath();g.fill();g.strokeStyle='rgba(255,255,255,'+danger(s[0])+')';g.lineWidth=1.5;g.stroke();g.beginPath();g.arc(0,0,s[2]*.42,0,7);g.moveTo(5,0);g.arc(0,0,5,0,7);g.stroke();g.restore();LT.push([sx,s[1],74,COLD,.5,.6]);if(FLR<=0&&t%5==0)PT.push({x:sx,y:s[1]+20,vx:(Math.random()-.5)*5,vy:-Math.random()*3,l:16,m:16,g:.2,r:.8,c:'255,210,140',gl:1})}
 // crates
 for(const b of bs){g.fillStyle='#000';g.fillRect(b.x,b.y,b.w,b.h);g.strokeStyle=RIMC(wi,.22);g.lineWidth=1.2;g.beginPath();for(let k=12;k<b.w;k+=13){g.moveTo(b.x+k,b.y+6);g.lineTo(b.x+k,b.y+b.h-6)}g.moveTo(b.x+6,b.y+b.h-7);g.lineTo(b.x+b.w-6,b.y+7);g.stroke();g.strokeStyle=RIMC(wi,.6);g.strokeRect(b.x+.6,b.y+.6,b.w-1.2,b.h-1.2);if(near(b.x+25,62)&&p.on&&(li<25))say(b.x+25,b.y-14,'push, or hold '+KEYN('use')+' to pull',.85)}}
function plank(r,rim){g.fillStyle='#000';g.fillRect(r[0],r[1],r[2],r[3]-4);g.strokeStyle=rim;g.lineWidth=1.2;g.beginPath();g.moveTo(r[0],r[1]+.6);g.lineTo(r[0]+r[2],r[1]+.6);for(let k=20;k<r[2];k+=20){g.moveTo(r[0]+k,r[1]+2);g.lineTo(r[0]+k,r[1]+r[3]-5)}g.stroke()}
function lantern(c){const x=c.x,y=c.y,q=c.g,s=Math.sin(t*.03+x)*.05;g.strokeStyle='#000';g.lineCap='round';g.lineWidth=5;g.beginPath();g.moveTo(x-12,y+2);g.lineTo(x-10,y-78);g.quadraticCurveTo(x-8,y-92,x+8,y-88);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(x-10,y-66);g.lineTo(x+1,y-87);g.stroke();
 g.save();g.translate(x+8,y-88);g.rotate(s);g.lineWidth=1.4;g.beginPath();g.moveTo(0,0);g.lineTo(0,9);g.stroke();g.fillStyle='#000';g.fillRect(-7,9,14,4);g.fillRect(-6,30,12,3);g.fillStyle=q>.1?rgb([255,226,150],.25+.75*q):'rgba(120,118,110,.35)';g.fillRect(-5,13,10,17);g.fillStyle='#000';g.fillRect(-.7,13,1.4,17);g.fillRect(-5.6,13,1.3,17);g.fillRect(4.3,13,1.3,17);g.restore();
 LT.push([x+8,y-67,q>.1?210:46,WARM,.12+.72*q*(.94+.06*Math.sin(t*.3)),.2+.8*q])}
function memory(m){if(m.got)return;const y=m.y+Math.sin(t*.045+m.x)*5,a=.75+.25*Math.sin(t*.07);LT.push([m.x,y,120,[255,214,190],.8*a,.9]);g.save();g.translate(m.x,y);g.strokeStyle='rgba(255,238,224,'+a+')';g.lineWidth=1.4;for(let k=0;k<4;k++){g.save();g.rotate(k*Math.PI/2+Math.sin(t*.02)*.4);g.beginPath();g.moveTo(0,-2);g.quadraticCurveTo(6,-9,0,-15);g.quadraticCurveTo(-6,-9,0,-2);g.stroke();g.restore()}g.fillStyle='#fff';g.beginPath();g.arc(0,0,2.8,0,7);g.fill();g.restore()}
function gateway(){const x=L.goal+34,y=L.gy,w=34,pu=.8+.2*Math.sin(t*.05);g.fillStyle='rgba(255,246,218,'+.8*pu+')';g.beginPath();g.moveTo(x-w,y);g.lineTo(x-w,y-62);g.arc(x,y-62,w,Math.PI,0);g.lineTo(x+w,y);g.fill();g.fillStyle='#000';g.beginPath();g.moveTo(x-w-20,y+4);g.lineTo(x-w-13,y-66);g.arc(x,y-64,w+15,Math.PI,0);g.lineTo(x+w+20,y+4);g.lineTo(x+w,y+4);g.lineTo(x+w,y-62);g.arc(x,y-62,w,0,Math.PI,true);g.lineTo(x-w,y+4);g.closePath();g.fill();
 g.strokeStyle='#000';g.lineWidth=5;g.lineCap='round';for(let k=0;k<7;k++){const a=Math.PI+(k+.5)/7*Math.PI;g.beginPath();g.moveTo(x+Math.cos(a)*(w+10),y-64+Math.sin(a)*(w+10));g.quadraticCurveTo(x+Math.cos(a)*(w+30),y-64+Math.sin(a)*(w+24),x+Math.cos(a+.2)*(w+46),y-66+Math.sin(a+.2)*(w+42));g.stroke()}
 LT.push([x,y-54,300,WARM,.85*pu,1])}

/* ---------- the shadow that hunts ---------- */
function hunter(){if(!L.ch)return;const e=SXX(cx),z=ZK();if(e<-260)return;const T=t,push=FLR>0?.5:1;g.fillStyle='#000';if(e>60)g.fillRect(0,0,e-54,H);
 for(let l=0;l<3;l++){g.globalAlpha=[.35,.7,1][l];g.beginPath();for(let k=0;k<11;k++){const y=k*56-10,q=Math.sin(T*.05+k*1.7+l*2)*20+Math.sin(T*.021+k*.9)*16,R=62+Math.sin(T*.04+k*2.1)*14;const x=e-18-l*17+q;g.moveTo(x+R,y);g.arc(x,y,R,0,7)}g.fill()}g.globalAlpha=1;
 const px=SXX(p.x+7),py=SYY(p.y+16);g.strokeStyle='#000';g.lineCap='round';for(let k=0;k<8;k++){const y0=40+k*66,re=(80+60*Math.sin(T*.05+k*1.3))*push+Math.max(0,150-(px-e)*.25);let x=e-20,y=y0;for(let j=1;j<=7;j++){const f=j/7,nx=e-20+re*f,ny=y0+(py-y0)*f*f*.55+Math.sin(T*.09+k*2+j*.8)*16*f;g.lineWidth=(1-f)*15+1.6;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();x=nx;y=ny}}
 for(let k=0;k<3;k++){const ex=e-34-k*46+Math.sin(T*.03+k)*8,ey=H*.3+k*88+Math.sin(T*.026+k*2)*20,bl=Math.sin(T*.021+k*2.3)>.965?.1:1,sz=[15,10,7][k],a=Math.atan2(py-ey,px-ex);for(const s of[-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(ex+s*sz*1.5,ey,sz*.8,sz*bl*(FLR>0?.35:1),s*.2,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(ex+s*sz*1.5+Math.cos(a)*sz*.34,ey+Math.sin(a)*sz*.3,sz*.26*bl,0,7);g.fill()}glow(ex,ey,sz*7,COLD,.3*bl)}
 const c=Math.max(0,1-(px-e)/430);if(c>0){const q=g.createLinearGradient(0,0,W,0);q.addColorStop(0,'rgba(0,0,0,'+.75*c+')');q.addColorStop(.7,'rgba(0,0,0,'+.12*c+')');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,W,H)}}

/* ---------- light and dark ---------- */
const LM=document.createElement('canvas'),lm=LM.getContext('2d');
function darkness(){const w=Math.ceil(W/3),h=Math.ceil(H/3);if(LM.width!==w){LM.width=w;LM.height=h}const dk=L.v.dk||0,D=Math.min(.94,.2+dk/75*.52+.34*p.tt+[0,.12,.04,.08,-.1,.02,-.06,-.04,.1,.12][wi]-(FLR>0?.25*Math.min(1,FLR/40):0));if(D<=.02){return}
 lm.globalCompositeOperation='source-over';lm.clearRect(0,0,w,h);lm.fillStyle=rgb(mixC(P3[wi].near,[0,0,0],.6),D);lm.fillRect(0,0,w,h);lm.globalCompositeOperation='destination-out';const z=ZK()/3,hole=(x,y,R,a)=>{lm.globalAlpha=Math.min(1,a);lm.drawImage(glowPic([255,255,255]),SXX(x)/3-R*z,SYY(y)/3-R*z,R*2*z,R*2*z)};
 const pr=L.ch?Math.max(0,1-(p.x-cx)/500)*70:0,br=Math.sin(t*.05)*8;for(let k=0;k<2;k++)hole(p.x+7,p.y+10,(dk>60?330:470)-110*p.tt-pr+br,1);hole(Q.ff.x,Q.ff.y,190,.8);if(FLR>0)hole(p.x+7,p.y,900,Math.min(1,FLR/30));
 for(const q of LT)if(q[5])hole(q[0],q[1],q[2]*1.35,q[5]);lm.globalAlpha=1;g.imageSmoothingEnabled=true;g.drawImage(LM,0,0,W,H)}
let VG=null,VGW=0;function vignette(a=.62){if(VGW!==W){VGW=W;VG=g.createRadialGradient(W/2,H*.52,H*.42,W/2,H*.52,W*.66);VG.addColorStop(0,'rgba(0,0,0,0)');VG.addColorStop(1,'rgba(0,0,0,'+a+')')}g.fillStyle=VG;g.fillRect(0,0,W,H)}
function weather(){const a=WX.a;if(a>.01&&WX.ty==1){g.strokeStyle='rgba(225,235,245,'+.34*a+')';g.lineWidth=1.1;g.beginPath();for(const q of PR){const x=q.x/960*W;g.moveTo(x,q.y);g.lineTo(x-4,q.y+13+q.s*13)}g.stroke()}
 if(a>.01&&WX.ty==2){for(let k=0;k<2;k++){g.fillStyle='rgba(255,255,255,'+(k?.85:.45)*a+')';g.beginPath();for(let i=k;i<150;i+=2){const q=PR[i],x=q.x/960*W,r=.8+q.s*(k?2.2:1.2);g.moveTo(x+r,q.y);g.arc(x,q.y,r,0,7)}g.fill()}}
 if(a>.01&&WX.ty==3)for(let k=0;k<5;k++){g.globalAlpha=.5*a;g.drawImage(puffC(wi),(k*330+t*(.35+k*.07))%(W+900)-800,H*.36+Math.sin(t*.01+k)*50+k*34,900,260)}g.globalAlpha=1;
 for(const s of SM){g.globalAlpha=.13*Math.min(1,a*2)*(1-s.l/400);g.drawImage(glowPic([40,40,42]),s.x/960*W-s.r*1.6,s.y-s.r*1.6,s.r*3.2,s.r*3.2)}g.globalAlpha=1;
 if(WX.fl>.02){g.fillStyle='rgba(255,255,255,'+WX.fl*(OPT.shake?.38:.12)+')';g.fillRect(0,0,W,H)}}
function drifting(){const o=L.v.ov;if(!o)return;for(let i=0;i<OVN[o];i++){const q=OV[i];if(o=='bub'){g.strokeStyle='rgba(220,255,250,.4)';g.lineWidth=1;g.beginPath();g.arc(q.x,q.y,2+q.s*4,0,7);g.stroke()}else if(o=='sand'){g.fillStyle='rgba(250,222,165,.4)';g.fillRect(q.x,q.y,10+q.s*16,1)}
  else if(o=='leaf'){g.save();g.translate(q.x,q.y);g.rotate(t*.1*(q.s+.3)+q.p);g.fillStyle='rgba(8,8,8,.8)';g.beginPath();g.ellipse(0,0,5+q.s*4,2,0,0,7);g.fill();g.restore()}
  else{const fl=o=='fly'?Math.max(0,Math.sin(t*.04+q.p*5)):o=='ember'?.6+.4*Math.sin(t*.3+q.p*9):.4;glow(q.x,q.y,(o=='spore'?7:11)+q.s*7,o=='ember'?[255,130,50]:o=='fly'?[214,255,150]:[230,230,255],.75*fl)}}}
function sparks(){for(const q of PT){const a=q.l/q.m;if(q.rg){const r=(q.m-q.l)*1.6+4;g.strokeStyle='rgba(255,255,255,'+.45*a+')';g.lineWidth=1.2;g.beginPath();g.ellipse(q.x,q.y,r,r*.25,0,0,7);g.stroke()}
  else if(q.sh){g.save();g.translate(q.x,q.y);g.rotate(q.a);g.fillStyle='#000';g.globalAlpha=Math.min(1,q.l/40);if(q.sh==2){g.beginPath();g.arc(0,0,q.r,0,7);g.fill()}else g.fillRect(-q.r,-q.rh,q.r*2,q.rh*2);g.restore()}
  else if(q.gl)glow(q.x,q.y,q.r*6,q.c.split(','),.9*a);else{g.globalAlpha=.4*a;const R=q.r*(3.4-a*1.4);g.drawImage(glowPic(q.c.split(',')),q.x-R,q.y-R,R*2,R*2);g.globalAlpha=1}}}
function firefly(){const f=Q.ff,C=FLYC(),b=f.b*(.75+.25*Math.sin(t*.21)*Math.sin(t*.13))*Math.min(1,lt/30)*(dead?Math.max(0,1-dead/40):1);if(b<=0)return;glow(f.x,f.y,120,C,.3*b);glow(f.x,f.y,26,C,.9*b);g.fillStyle='rgba(255,252,238,'+(.5+.5*b)+')';g.beginPath();g.arc(f.x,f.y,1.8,0,7);g.fill();g.strokeStyle='rgba(255,255,255,'+.4*b+')';g.lineWidth=.8;const w=Math.sin(t*1.2)*2.4;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x-3.4,f.y-2.4-w);g.moveTo(f.x,f.y);g.lineTo(f.x+3.4,f.y-2.4-w);g.stroke();
 if(Q.fr){const k=Q.fr/60,R=30+(1-Math.pow(1-k,3))*420;g.strokeStyle=rgb(C,.7*(1-k));g.lineWidth=7*(1-k)+1;g.beginPath();g.arc(f.x,f.y,R,0,7);g.stroke();glow(f.x,f.y,R*1.3,C,.75*(1-k))}else if(FLR>0)glow(p.x+7,p.y+10,260,C,.16)}
function worldTransform(){g.translate(W/2,H*.68);g.scale(ZK(),ZK());g.translate(-cam-W/2,-cy-H*.68)}
function draw(){const z=ZK(),X0=cam+W/2-W/2/z-40,X1=cam+W/2+W/2/z+40;LT.length=0;g.save();const sh=OPT.shake?(L.ch&&!dead?Math.max(0,1-(p.x-cx)/400)*4:0)+(Q.hit?5:0)+(Q.hard>20?2.4:0):0;if(sh)g.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh);
 backdrop(wi,cam,cy,t);
 g.save();worldTransform();pits(X0,X1);gateway();for(const c of L.cps)if(c.x>X0-60&&c.x<X1+60)lantern(c);things(X0,X1);ground(X0,X1);EX.draw(g,X0,X1);
 for(const m of L.mem)if(m.x>X0&&m.x<X1)memory(m);
 for(const f of Q.fp){g.fillStyle='rgba(20,30,45,'+.35*Math.min(1,f.l/120)+')';g.beginPath();g.ellipse(f.x,f.y+1.5,2.6,1,0,0,7);g.fill()}
 const gb=BRT[wi];for(const q of LT)glow(q[0],q[1],q[2],q[3],q[4]*gb);
 if(!dead){glow(p.x+7,p.y+14,64,COLD,.13);if(win<70){g.save();if(win>30)g.globalAlpha=Math.max(0,1-(win-30)/36);boy();g.restore()}eye()}else boy();
 if(!dead&&(shd>0||st>0||hi>0)){g.save();g.translate(p.x+7,p.y+p.h/2);const bl=hi>0&&t%6<3?.35:1;for(let k=0;k<shd;k++){g.save();g.rotate(t*(.04+k*.02)*(k%2?-1:1));g.strokeStyle='rgba(255,236,178,'+.8*bl+')';g.lineWidth=1.5;g.beginPath();g.ellipse(0,0,23+k*5,20+k*5,k,0,5.2);g.stroke();g.restore()}if(st>0)glow(0,0,80,WARM,(st<120&&t%8<4?.3:1)*(.65+.15*Math.sin(t*.2)));g.restore()}
 sparks();g.restore();
 nearLayer(wi,cam,t);hunter();darkness();
 g.save();worldTransform();firefly();for(const q of LT)if(q[5]>.75)glow(q[0],q[1],q[2]*.7,q[3],q[4]*.35*gb);g.restore();
 g.fillStyle='rgba('+L.v.tn+','+L.v.ta*.55+')';g.fillRect(0,0,W,H);
 weather();drifting();vignette();
 if(Q.fl>0){g.fillStyle='rgba(255,255,255,'+Q.fl*.02+')';g.fillRect(0,0,W,H)}g.restore();
 hud()}
function eye(){if(win>50||lt<14)return;glow(p.x+7+p.fa*3,p.y+(p.cr?5:9)-p.sq*2,9,[255,255,255],.5)}

/* ---------- on-screen information ---------- */
function hush(x,y,w,h,a){g.save();g.globalAlpha*=a;g.drawImage(glowPic([0,0,0]),x-w,y-h,w*2,h*2);g.restore()}
function hud(){g.save();g.textAlign='center';
 if(lt<200&&!done){const al=Math.sin(Math.min(1,lt/200)*Math.PI);g.globalAlpha=Math.min(1,al*1.4);hush(W/2,152,360,110,.85);g.fillStyle='#fff';g.font=FNT(44);g.fillText(RUN?L.n:L.n.split(' — ')[0].replace(/ · (\d+)$/,', $1'),W/2,150);g.font=FNT(21);g.globalAlpha*=.85;g.fillText(L.v.d,W/2,182);g.globalAlpha=1}
 // the road: how far, which lanterns are lit
 if(!RUN){const w=Math.min(300,W*.3),x0=W/2-w/2,y=24,f=Math.max(0,Math.min(1,p.x/L.goal));g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=2;g.beginPath();g.moveTo(x0,y);g.lineTo(x0+w,y);g.stroke();g.strokeStyle='rgba(255,255,255,.9)';g.beginPath();g.moveTo(x0,y);g.lineTo(x0+w*f,y);g.stroke();for(const c of L.cps){const x=x0+w*c.x/L.goal;g.fillStyle=c.lit?'#ffe3a0':'#25272a';g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.2;g.beginPath();g.arc(x,y,4,0,7);g.fill();g.stroke();if(c.lit)glow(x,y,16,WARM,.7)}g.fillStyle='#fff';g.beginPath();g.arc(x0+w*f,y,5,0,7);g.fill();if(L.ch){const q=Math.max(0,Math.min(1,cx/L.goal));g.fillStyle='#000';g.strokeStyle='#fff';g.beginPath();g.arc(x0+w*q,y,5,0,7);g.fill();g.stroke()}}
 else{g.fillStyle='#fff';g.font=FNT(34);g.fillText(runM()+' m',W/2,44);if(NIGHT){g.font=FNT(16);g.globalAlpha=.75;g.fillText('best '+NIGHT+' m',W/2,66);g.globalAlpha=1}}
 // memories found here
 if(!RUN)for(let k=0;k<3;k++){const m=L.mem.find(q=>q.k==k),got=(MEM[li]>>k)&1;if(!m&&!got)continue;const x=W-30-(2-k)*24,y=26;g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1.3;g.fillStyle=got?'#ffdcc4':'rgba(0,0,0,.35)';g.beginPath();g.moveTo(x,y-8);g.quadraticCurveTo(x+7,y,x,y+8);g.quadraticCurveTo(x-7,y,x,y-8);g.fill();g.stroke();if(m&&m.v>0)glow(x,y,40,[255,214,190],m.v/60)}
 // flare
 {const x=30,y=28,k=1-FLC/480,rd=FLC<=0;g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=3;g.beginPath();g.arc(x,y,12,0,7);g.stroke();g.strokeStyle=rgb(FLYC(),rd?1:.8);g.beginPath();g.arc(x,y,12,-1.571,-1.571+6.283*k);g.stroke();g.fillStyle=rgb(FLYC(),rd?1:.4);g.beginPath();g.arc(x,y,4.5,0,7);g.fill();if(rd)glow(x,y,30,FLYC(),.55+.2*Math.sin(t*.08));if(rd&&li<4&&!RUN&&lt>220&&INPUT!='touch'){g.textAlign='left';g.font=FNT(15);g.fillStyle='rgba(255,255,255,.85)';g.fillText(KEYN('flare'),x+19,y+5)}
  let x2=62+(rd&&li<4&&!RUN?16:0);if(OPT.mode=='classic'&&!RUN){g.textAlign='left';g.fillStyle='#fff';g.font=FNT(17);g.fillText(lives+(lives==1?' life':' lives'),x2,y+6);x2+=62}if(shd){for(let q=0;q<shd;q++){g.strokeStyle='#ffecb2';g.lineWidth=1.6;g.beginPath();g.ellipse(x2+q*20,y,8,5,.4,0,7);g.stroke()}x2+=shd*20+6}if(st>0){g.fillStyle='#ffecb2';g.fillRect(x2,y-2,st/480*80,3)}}
 // short messages
 if(TIP){const a=Math.min(1,TIP.l/30,(TIP.m-TIP.l)/14);g.globalAlpha=a;g.textAlign='center';hush(W/2,H*.27-8,TIP.big?330:240,64,.85);g.fillStyle='#fff';g.font=FNT(TIP.big?32:24);g.fillText(TIP.s,W/2,H*.27);g.globalAlpha=1}
 if(!RUN&&li==0&&!dead&&!win&&INPUT!='touch'){const T=[[0,420,KEYN('move')+'  walk'],[420,900,KEYN('jump')+'  jump, hold for higher'],[900,1500,KEYN('flare')+'  ask the firefly for light: danger slows down']];const q=T.find(a=>p.x>=a[0]&&p.x<a[1]);if(q&&lt>150){g.font=FNT(20);const w=g.measureText(q[2]).width/2+18;g.fillStyle='rgba(8,9,12,.66)';g.beginPath();g.roundRect(W/2-w,H-64,w*2,34,17);g.fill();g.fillStyle='#fff';g.fillText(q[2],W/2,H-41)}}
 if(win>10&&!RUN){const a=Math.min(1,(win-10)/20);g.globalAlpha=a;g.textAlign='center';g.fillStyle='rgba(6,7,10,.5)';g.fillRect(0,H*.24,W,118);g.fillStyle='#fff';g.font=FNT(38);g.fillText(newBest&&dth==0?'Not a scratch':'Through the gate',W/2,H*.24+48);g.font=FNT(20);g.fillText(clock(tm)+(newBest?', your best':'')+'   ·   '+(dth?dth+(dth==1?' fall':' falls'):'no falls')+'   ·   '+bits(MEM[li]|0)+' of 3 memories',W/2,H*.24+84);g.globalAlpha=1}
 const f=dead?(dead-14)/32:win?(win-(RUN?10:96))/(RUN?30:34):lt<16?1-lt/16:0;if(f>0){g.fillStyle='rgba(0,0,0,'+Math.min(1,f)+')';g.fillRect(0,0,W,H)}
 g.restore()}
const clock=f=>{const s=f/60,m=s/60|0;return m+':'+(s%60<10?'0':'')+(s%60).toFixed(1)};
