/* Hollow Woods 3: levels, movement, the boy, the story scenes and the side puzzles.
   Produced by Jack Orville Rose Jr */
let W=960;const H=540,G=440,cv=document.getElementById('c'),g=cv.getContext('2d',{alpha:false});
// canvas shadows are slow, so every glow in the game is a small pre-drawn picture instead
Object.defineProperty(g,'shadowBlur',{set(){},get(){return 0}});
//GEN-START
const WD=[
{n:'The Woods',pool:['hill','hill','valley','sp','pit','cr','steep','tn'],sig:'steep',th:{g:['#7c7c7c','#cfcfcf','#9d9d9d'],f1:'#a2a2a2',f2:'#6a6a6a',fog:'205,205,205',ws:1}},
{n:'The Mines',pool:['tn','tn','pc','lg','cg','lift','steep','sp','valley'],sig:'tn',th:{g:['#232838','#566078','#2d3345'],f1:'#3a4256',f2:'#171b27',fog:'90,100,135',ws:2.2}},
{n:'The Marsh',pool:['cr','cr','bridge','ts','spring','pit','valley','hill'],sig:'bridge',th:{g:['#3f4f34','#9aae86','#4d5f3f'],f1:'#6f8460',f2:'#2f3c25',fog:'150,178,128',ws:.5}},
{n:'The Foundry',pool:['saw','saw','ts','lift','lg','cg','pc','sp','steep'],sig:'saw',th:{g:['#35190e','#c07a4c','#44251a'],f1:'#7a4a30',f2:'#2c140b',fog:'205,120,70',ws:1.8}},
{n:'The Citadel',pool:['tn','saw','ts','cr','lift','spring','pc','lg','cg','bridge','valley','steep','sp','pit'],sig:'tn',th:{g:['#d6d6e6','#ffffff','#b4b4ca'],f1:'#c4c4d8',f2:'#8c8ca4',fog:'245,245,255',ws:.7}},
{n:'The Reef',pool:['cr','valley','spring','pit','bridge','ts','hill','lift'],sig:'spring',th:{g:['#0e3a3f','#5fc4b8','#16525a'],f1:'#3f8e8c',f2:'#0f3c42',fog:'120,220,210',ws:.6}},
{n:'The Dunes',pool:['hill','valley','steep','sp','saw','pit','lift','lg','cg'],sig:'saw',th:{g:['#6a3a18','#f0b668','#8a5427'],f1:'#c78a4a',f2:'#7a4a22',fog:'250,200,130',ws:1.2}},
{n:'The Glacier',pool:['steep','sp','ts','pit','tn','lg','cg','pc','hill'],sig:'steep',th:{g:['#16304a','#a8d8f0','#2a4f70'],f1:'#7fb4d4',f2:'#274a68',fog:'210,240,255',ws:1.5}},
{n:'The Cinders',pool:['saw','saw','ts','pit','lift','spring','sp','steep','pc'],sig:'saw',th:{g:['#2a0a0a','#e0502a','#4a1410'],f1:'#8a2a1a',f2:'#2a0806',fog:'255,90,40',ws:1.6}},
{n:'The Void',pool:['tn','saw','ts','cr','lift','spring','pc','lg','cg','bridge','valley','steep','sp','pit'],sig:'bridge',th:{g:['#050510','#6a5aa8','#0a0a22'],f1:'#3a3470',f2:'#0c0c24',fog:'160,150,255',ws:.8}}];
const VR=[
{n:'Dawn',d:'a calm beginning',tn:'255,215,170',ta:.07},
{n:'Gale',d:'a headwind pushes back',tn:'200,212,190',ta:.08,wd:-.55,ov:'leaf'},
{n:'Blackout',d:'the light grows small',tn:'8,12,38',ta:.33,dk:75,ov:'fly'},
{n:'Frost',d:'the ground is ice',tn:'190,225,255',ta:.14,ice:1,wf:2},
{n:'Drift',d:'the air grows light',tn:'215,200,255',ta:.1,gr:.42,jv:10.2,ov:'spore'},
{n:'Downpour',d:'heavy rain, heavy steps',tn:'80,92,115',ta:.18,gr:.62,jv:12.3,wf:1},
{n:'Embers',d:'the traps run hot',tn:'255,110,40',ta:.13,hz:1.3,ov:'ember'},
{n:'Hush',d:'fog, and slower traps',tn:'235,235,235',ta:.12,hz:.75,wf:3,dk:30},
{n:'Gloam',d:'swift legs, a long road',tn:'120,60,170',ta:.16,rs:1.2,ex:3},
{n:'Hollow',d:'the shadow hunts',tn:'110,0,0',ta:.14,wf:4}];
const LF=['hill','cr','tn','sp','spring','pit','saw','ts','valley','steep'];
const WS=[10,10,10,10,10,5,5,5,5,5],WO=[0,10,20,30,40,50,55,60,65,70],NL=75,VX=[0,0,0,0,0,[0,2,4,5,9],[1,6,8,7,9],[3,2,7,5,9],[6,5,1,8,9],[2,7,8,6,9]],
WM=[{},{},{},{},{},{gr:.45,jv:10.4,ov:'bub'},{wd:-.3,ov:'sand'},{ice:1,wf:2},{hz:1.2,ov:'ember'},{dk:45,ov:'fly'}];
const WI=i=>{let w=9;while(WO[w]>i)w--;return w},LI=i=>i-WO[WI(i)],VI=i=>{const w=WI(i);return w<5?LI(i):VX[w][LI(i)]};
function rn(s){return()=>{s=(s+0x6D2B79F5)|0;let a=Math.imul(s^s>>>15,1|s);a=a+Math.imul(a^a>>>7,61|a)^a;return((a^a>>>14)>>>0)/4294967296}}
function chase(i){const w=WI(i),l=LI(i);return w==4&&l>=3?1.45+l*.04:w==3&&l%4==3?1.4:w<5&&l==9?1.3:w==9&&l>=2?1.5+l*.03:w>=5&&l==4?1.35+(w-5)*.05:0}
function plan(i){const wi=WI(i),lv=wi<5?LI(i):LI(i)*2+2,r=rn(i*977+13),d=WD[wi],ch=chase(i),bad=['lg','cg','pc','lift','bridge'];
 const pool=d.pool.filter(c=>!ch||!bad.includes(c)),out=[['F',240]],n=6+lv+(VR[VI(i)].ex||0);
 const par={hill:()=>[170+(r()*90|0),70+(r()*80|0)],valley:()=>[170+(r()*90|0),70+(r()*80|0)],steep:()=>[120+(r()*80|0)],sp:()=>[2+(r()*(1+lv/4)|0)],pit:()=>[70+(r()*14|0)],cr:()=>[3+(r()*2|0)],tn:()=>[340+(r()*100|0)],ts:()=>[3+(r()*2|0)]};
 const add=c=>out.push([c,...(par[c]?par[c]():[])]);
 add(LF[VI(i)]);
 for(let k=0;k<n;k++){add(pool[r()*pool.length|0]);if(k==n>>1&&!(ch&&bad.includes(d.sig)))add(d.sig)}
 out.push(['F',220]);return out}
function build(i){
 const V=Object.assign({},WM[WI(i)],VR[VI(i)]),o={n:WD[WI(i)].n+' · '+(LI(i)+1)+' — '+V.n,v:V,gp:[],pk:[],s:[],rp:[],sp:[],sw:[],bx:[],it:[],tn:[],ch:chase(i),bt:null,dr:null,cnt:0,lm:[]};
 let x=0,y=440,lo=440;
 const A=n=>o.cnt+=n===undefined?1:n,F=w=>{o.s.push([x,y,w,900]);x+=w},
 U=(w,d)=>{o.rp.push([x,y,x+w,y-d]);x+=w;y-=d;A()},
 D=(w,d)=>{o.rp.push([x,y,x+w,y+d]);x+=w;y+=d;lo=Math.max(lo,y);A()},
 N=a=>{o.it.push(a);A();return o.it.length-1},
 gate=a=>N({t:'g',r:[a,y-200,26,200],y0:y-200,v:0,c:1,act:0}),
 lever=(a,k)=>N({t:'v',x:a,y,on:0,tg:[k]});
 const C={F,
 hill:(w,d)=>{U(w,d);F(50);D(w,d)},
 valley:(w,d)=>{D(w,d);F(90);U(w,d)},
 steep:d=>{U(d*.9,d);F(40);D(d*.9,d)},
 sp:n=>{F(40);const s=x;F(n*100+40);for(let k=0;k<n;k++){o.sp.push([s+20+k*100,50,y]);A()}},
 pit:w=>{o.gp.push([x,w,y]);x+=w;A();F(100)},
 cr:n=>{o.gp.push([x,n*90+20,y]);x+=20;for(let k=0;k<n;k++){N({t:'c',r:[x,y,70,16],y0:y,c:1,tm:0});x+=90}F(60)},
 tn:len=>{F(40);o.s.push([x,y-424,len,400]);o.tn.push([x,x+len,y-24]);A();for(const f of[.3,.65])N({t:'h',r:[x+len*f,y-24,26,24],ph:f*300|0});F(len);F(40)},
 lg:()=>{const x0=x;F(560);lever(x0+120,gate(x0+400))},
 cg:()=>{const x0=x;F(560);const k=gate(x0+400);N({t:'rp',x:x0+120,y,tg:[k],len:0,dn:0,sd:1})},
 pc:()=>{const x0=x;F(640);o.bx.push([x0+70,y]);A();const k=gate(x0+520);N({t:'p',r:[x0+300,y-6,50,6],tg:[k],on:0})},
 lift:()=>{const x0=x;F(330);const k=N({t:'f',r:[x0+190,y,140,16],y0:y,y1:y-200,act:0,c:1});lever(x0+80,k);y-=200;F(300);D(320,200)},
 bridge:()=>{const x0=x;F(100);const k=N({t:'b',r:[x0+100,y,260,14],act:0,c:0});lever(x0+40,k);o.gp.push([x0+100,260,y]);x+=260;F(100)},
 spring:()=>{const x0=x;F(230);N({t:'s',r:[x0+130,y-8,60,8],z:0});y-=150;F(300);D(260,150)},
 ts:n=>{F(60);for(let k=0;k<n;k++){N({t:'k',r:[x,y-14,50,14],ph:k*40});F(90)}},
 saw:()=>{const x0=x;F(450);o.sw.push([x0+200,y-22,22,90,.035*(V.hz||1)]);A()}};
 hwSegments(C,{o,F,D,N,A,gate,lever,X:()=>x,Y:()=>y,adv:d=>x+=d,rise:d=>y-=d,V});
 let hz=0;for(const[n,a,b]of plan(i)){const px=x,py=y;if(['sp','saw','ts','tn'].includes(n)&&px>400){hz++;if(hz%2==1)o.pk.push({x:px+18,y:py-34,t:hz%4==3?'st':'sh',got:0})}C[n](a,b)}
 hwSecondHalf(i,o,C,{F,X:()=>x,Y:()=>y});
 o.len=x;o.goal=x-100;o.gy=y;o.lo=lo+320;
 {const r=rn(i*131+7);for(let lx=-100;lx<x*.12+W+200;lx+=150+r()*170)o.lm.push({x:lx,h:130+r()*130,w:12+r()*14,s:r()})}
 return o}
const WX={ty:0,a:0,tl:1500,fl:0,fk:0},PR=[],SM=[];
for(let i=0;i<150;i++)PR.push({x:Math.random()*W,y:Math.random()*H,s:Math.random()});
const WXOK=[[1,3],[3],[1,3],[4,1],[1,2],[3],[3],[2,2,3],[4],[3]]; // weather that suits each world
function wx(){
 if(scr==2&&L&&L.v.wf){WX.ty=L.v.wf;WX.tl=600}
 if(--WX.tl<=0){const a=WXOK[wi];WX.ty=WX.ty?0:a[Math.random()*a.length|0];WX.tl=WX.ty?800+Math.random()*900:500+Math.random()*900}
 WX.a+=((WX.ty?1:0)-WX.a)*.02;
 if(WX.ty==1&&Math.random()<.004)WX.fl=1;WX.fl*=.9;
 if(Math.random()<.0015)WX.fk=1;WX.fk*=.95;
 for(const q of PR){q.y+=WX.ty==1?14+q.s*8:1+q.s*1.8;q.x+=WX.ty==1?-2.5:Math.sin(t*.02+q.s*9)*.7;if(q.y>H){q.y=-10;q.x=Math.random()*W}if(q.x<0)q.x+=W}
 if(WX.ty==4&&Math.random()<.25)SM.push({x:Math.random()*W,y:H+30,r:20,l:0});
 for(let i=SM.length;i--;){const s=SM[i];s.y-=.6;s.x+=Math.sin(t*.01+s.r)*.4;s.r+=.25;if(++s.l>400)SM.splice(i,1)}}
const OV=[];for(let i=0;i<70;i++)OV.push({x:Math.random()*W,y:Math.random()*H,s:Math.random(),p:Math.random()*7});
const OVN={leaf:28,fly:34,spore:50,ember:60,bub:45,sand:60};
function ovUp(){const o=L.v.ov;if(!o)return;for(let i=0;i<OVN[o];i++){const q=OV[i];
 if(o=='bub'){q.y-=.5+q.s*.9;q.x+=Math.sin(t*.03+q.p)*.5}else if(o=='sand'){q.x-=7+q.s*6;q.y+=Math.sin(t*.1+q.p)*.6}else if(o=='leaf'){q.x-=3+q.s*4;q.y+=Math.sin(t*.05+q.p)*1.2+.5}else if(o=='fly'){q.x+=Math.sin(t*.01+q.p*3)*.6;q.y+=Math.cos(t*.013+q.p*2)*.45}
 else if(o=='spore'){q.y-=.25+q.s*.4;q.x+=Math.sin(t*.02+q.p)*.35}else{q.y-=.8+q.s*1.6;q.x+=Math.sin(t*.05+q.p)*.8}
 if(q.x<-10)q.x+=W+20;if(q.x>W+10)q.x-=W+20;if(q.y<-10)q.y+=H+20;if(q.y>H+10)q.y-=H+20}}
function rampY(fx){for(const[a,b,c,d]of L.rp)if(fx>=a&&fx<=c)return[b+(d-b)*(fx-a)/(c-a),(d-b)/(c-a)]}
function lev(){for(const i of L.it)if(i.t=='v'&&Math.abs(p.x+7-i.x)<34&&Math.abs(p.y+p.h-i.y)<24){i.on=!i.on;for(const j of i.tg)L.it[j].act=i.on?1:0;dust(i.x,i.y-10,3,0);Q.lv=20;Q.nod=44}}
function itm(){for(const i of L.it){if(i.t=='v'||i.t=='rp')continue;const r=i.r,pf=p.y+p.h,onTop=p.on&&Math.abs(pf-r[1])<1&&p.x+p.w>r[0]&&p.x<r[0]+r[2];
 if(i.t=='g'){i.v+=((i.act?1:0)-i.v)*.08;r[1]=i.y0-i.v*194;i.c=i.v<.85}
 else if(i.t=='b')i.c=!!i.act;
 else if(i.t=='f'){if(!i.act)i.bd=0;else if(onTop)i.bd=1;else if(p.on&&pf>i.y0-2)i.bd=0;const d=Math.max(-2,Math.min(2,(i.bd?i.y1:i.y0)-r[1]));if(d&&onTop)p.y+=d;r[1]+=d}
 else if(i.t=='p'){const q=[r[0],r[1]-8,r[2],14];i.on=ov(p,q)||bs.some(b=>ov(b,q))?1:0;for(const j of i.tg)L.it[j].act=i.on}
 else if(i.t=='c'){if(i.c&&onTop&&!i.tm)i.tm=1;if(i.tm){i.tm++;if(i.tm>35&&i.tm<300){r[1]+=4;i.c=false}if(i.tm>300){r[1]=i.y0;i.c=true;i.tm=0}}}
 else if(i.t=='s'){if(i.z>0)i.z--;if(p.vy>=0&&!p.cr&&!i.z&&ov(p,[r[0],r[1]-4,r[2],12])){p.vy=-15.2;i.z=20;dust(p.x+7,r[1],6,0)}}}}
let wi=0,lives=5,prog=0,scr=0,sel=0,msg=0,TH,L,li=0,p,bs,t=0,open=0,cx=0,dead=0,win=0,deaths=0,cam=0,done=0,lt=0,cy=0,HT=0,Q,shd=0,st=0,hi=0,cs={id:0,t:0,af:'map'},SEEN=0;try{SEEN=+localStorage.getItem('jorj-seen')||0}catch(e){}const K={};
let pz=0,HC=0,JB=0,FLR=0,FLC=0,CPI=-1,RUN=null,glims=0; // hazard clock, jump buffer, flare, flare recharge, lantern reached, Long Night run
const CYO=360;let LKA=0;
function load(i){li=i;wi=RUN?RUN.w:WI(i);TH=WD[wi].th;L=RUN?buildRun():build(i);HC=0;JB=0;FLR=0;FLC=0;p={x:60,y:G-34,vx:0,vy:0,w:14,h:34,on:0,f:1,ph:0,sq:.6,st:0,pu:0,fa:1,wo:1,pv:0,ax:0,lm:0,ev:0,wv:0,pn:0,id:0,tt:0,cr:0,sl:0,eh:0,mv:0};shd=0;st=0;hi=0;PT.length=0;TR.length=0;bs=L.bx.map(b=>({x:b[0],y:b[1]-50,w:50,h:50,vy:0}));cx=-300;dead=0;win=0;lt=0;open=0;cam=p.x-W*.42;cy=p.y-CYO;
 Q={fl:0,sc:[],hr:[0,0,0,0,0],hv:[0,0,0,0,0],hh:1,hhv:0,cw:1,cwv:0,bk:90,bd:0,dbl:0,lk:.3,lky:0,sn:0,wet:WX.ty==1?WX.a*.8:0,hl:0,pax:0,jig:0,jv:0,sk:0,lv:0,nod:0,air:0,land:0,hard:0,turn:0,pf:1,gy:G,lift:0,wob:0,nl:0,fear:0,duck:0,cold:0,sit:0,hb:0,hit:0,fp:[],ff:{x:40,y:G-50,vx:0,vy:0,b:1}};
 for(let k=0;k<8;k++)Q.sc.push({x:p.x+7-k*2.6,y:p.y+9,px:p.x+7-k*2.6,py:p.y+9});
 for(let k=0;k<16;k++)PT.push({x:p.x+7+(Math.random()-.5)*24,y:G-Math.random()*30,vx:(Math.random()-.5)*.3,vy:-.3-Math.random()*.5,l:70,m:70,g:-.004,r:2+Math.random()*3,c:'230,230,240'});
 if(L.v.wf){WX.ty=L.v.wf;WX.a=Math.max(WX.a,.4)}else if(!WXOK[wi].includes(WX.ty)){WX.ty=0;WX.a=Math.min(WX.a,.1)}}
const ov=(a,r)=>a.x<r[0]+r[2]&&a.x+a.w>r[0]&&a.y<r[1]+r[3]&&a.y+a.h>r[1];
const rc=b=>[b.x,b.y,b.w,b.h];
const SO=()=>{const a=L.s.slice();for(const i of L.it)if(i.c)a.push(i.r);return a};
function push(b,d,S){b.x+=d;if(S.some(r=>ov(b,r))){b.x-=d;return false}return true}
function gold(x,y,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=1+Math.random()*3;PT.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:40,m:40,g:.03,r:1.4+Math.random()*1.6,c:'255,233,168',gl:1})}}
function die(f){if(dead||Q.hit)return;if(!f){if(st>0||hi>0)return;if(shd>0){shd--;hi=110;Q.fl=14;p.vy=-7;gold(p.x+7,p.y+17,22);Q.jv-=.12;return}}Q.hit=7}
function kill(){if(dead)return;dead=1;deaths++;lives--;const pit=p.y>L.lo-20,cd=L.ch&&p.x<cx+25;
 if(!pit){const sh=(r,rh,rd,oy)=>PT.push({x:p.x+7+(Math.random()-.5)*6,y:p.y+oy,vx:(Math.random()-.5)*5+(cd?-4:0),vy:-Math.random()*(cd?3:6)-1,l:120,g:.45,r,rh,sh:rd?2:1,a:Math.random()*6,va:Math.random()-.5});
  sh(6.6,0,1,4);sh(4.6,5,0,16);sh(1.6,4,0,20);sh(1.6,4,0,20);sh(2,4.5,0,28);sh(2,4.5,0,28);
  for(let i=0;i<(cd?14:9);i++){const r=1.5+Math.random()*3;sh(r,r*.6,0,8+Math.random()*20)}dust(p.x+7,p.y+16,10,0)}}
function anim(S){const on=p.on,a=(K.r?1:0)-(K.l?1:0),fx=p.x+7,ft=p.y+p.h;
 Q.cold=wi==4||wi==7||!!L.v.ice||(WX.ty==2&&WX.a>.4);const rain=WX.ty==1&&WX.a>.4;
 if(Q.bd>0){if(--Q.bd==0){if(!Q.dbl&&Math.random()<.18){Q.dbl=1;Q.bk=9}else{Q.dbl=0;Q.bk=(p.cr?260:120)+Math.random()*300}}}else if(--Q.bk<=0||(WX.fl>.6&&Q.bk>20))Q.bd=p.cr?11:7;
 let tx=0,ty=0,best=1e9;const ey=p.y+8;
 const see=(x,y,w)=>{const dx=x-fx,d=Math.hypot(dx,y-ey)/w;if(d<best&&Math.abs(dx)<200){best=d;tx=dx;ty=y-ey}};
 for(const i of L.it)if(i.t=='v')see(i.x,i.y-20,1.5);else if(i.t=='h'||i.t=='k')see(i.r[0]+13,i.r[1]+6,1);
 for(const s of L.sw)see(s[0]+Math.sin(HC*s[4])*s[3],s[1],.8);
 for(const[x,w,y=G]of L.sp)see(x+w/2,y-8,1.2);
 let lx=best<1e9?Math.max(-1.6,Math.min(1.6,tx/50))*p.f:.3,ly=best<1e9?Math.max(-1.2,Math.min(1.2,ty/60)):0;
 if(p.tt>.5&&on&&!p.vx)ly=-1.1;
 Q.lk+=(lx-Q.lk)*.08;Q.lky+=(ly-Q.lky)*.08;
 const dax=p.ax-Q.pax;Q.pax=p.ax;
 for(let k=0;k<5;k++){const tg=-p.ax*.35-(k<2?.5:0)-Q.wet*.8;Q.hv[k]+=(tg-Q.hr[k])*(.16+k*.03)-dax*.9;Q.hv[k]*=.78;Q.hr[k]+=Q.hv[k]}
 const ht=(p.cr?.6:1)*(1-.4*Q.wet)*(!on&&p.vy>6?1.35:1);Q.hhv+=(ht-Q.hh)*.2;Q.hhv*=.8;Q.hh+=Q.hhv;
 Q.cwv+=(Q.hh-Q.cw)*.08;Q.cwv*=.88;Q.cw+=Q.cwv;
 Q.hl=Math.max(-.3,Math.min(.3,Q.hl*.86-dax*.07));
 Q.jv+=-Q.jig*.35;Q.jv*=.78;Q.jig+=Q.jv;
 for(const k of['land','hard','lv','nod','turn','sk','fl'])if(Q[k]>0)Q[k]--;
 if(p.f!=Q.pf){Q.pf=p.f;Q.turn=8}
 if(on&&a&&Math.sign(p.ax)==-a&&Math.abs(p.ax)>1.6&&!Q.sk&&!p.cr){Q.sk=14;dust(fx,ft,6,-a*1.5);
  if(wi==3)for(let k=0;k<9;k++)PT.push({x:fx,y:ft-1,vx:-a*(1+Math.random()*3),vy:-Math.random()*2.5,l:26,m:26,g:.15,r:.7,c:'255,170,70',gl:1})}
 Q.air=on?0:Q.air+1;
 let gy=1e9;for(const r of S)if(fx>=r[0]&&fx<=r[0]+r[2]&&r[1]>=ft-2&&r[1]<gy)gy=r[1];const m=rampY(fx);if(m&&m[0]>=ft-2&&m[0]<gy)gy=m[0];Q.gy=gy;
 const top=i=>on&&Math.abs(ft-i.r[1])<2&&p.x+p.w>i.r[0]&&p.x<i.r[0]+i.r[2];
 Q.lift=L.it.some(i=>i.t=='f'&&top(i)&&Math.abs((i.act?i.y1:i.y0)-i.r[1])>1);
 Q.wob=L.it.some(i=>i.t=='c'&&i.tm>0&&i.tm<36&&top(i));
 Q.nl=L.it.some(i=>i.t=='v'&&Math.abs(fx-i.x)<34&&Math.abs(ft-i.y)<24);
 let fr=0;for(const s of L.sw)if(Math.hypot(s[0]+Math.sin(HC*s[4])*s[3]-fx,s[1]-p.y-17)<110)fr=1;Q.fear+=(fr-Q.fear)*.1;
 let dk=0;for(const i of L.it)if(i.t=='h'&&Math.abs(i.r[0]+13-fx)<40&&Math.abs(i.r[1]-p.y)<60)dk=1;Q.duck+=(dk-Q.duck)*.15;
 Q.sit+=((p.id>700&&!p.cr?1:0)-Q.sit)*.08;
 Q.sn=WX.ty==2&&WX.a>.4?Math.min(1,Q.sn+.0015):Math.max(0,Q.sn-.0008);
 Q.wet+=((rain?1:0)-Q.wet)*.006;Q.hb+=.08+.22*p.pn;
 if(Q.cold&&on&&t%110==0)PT.push({x:fx+p.f*6,y:p.y+(p.cr?16:5),vx:p.f*.35,vy:-.15,l:50,m:50,g:-.003,r:1.6,c:'235,240,250'});
 const sc=Q.sc;sc[0].x=fx-p.f*1.5;sc[0].y=ft-25*(p.cr?.62:1)+Q.sit*8+Q.land*.2;
 for(let k=1;k<sc.length;k++){const q=sc[k],vx=(q.x-q.px)*.9,vy=(q.y-q.py)*.9;q.px=q.x;q.py=q.y;
  q.x+=vx+(L.v.wd||0)*.35+Math.sin(t*.35+k)*.12*Math.min(1,Math.abs(p.vx)/2);q.y+=vy+.14+Q.wet*.12+Math.sin(t*.4+k*.8)*.1*Math.min(1,Math.abs(p.vx)/1.5+.2)}
 for(let it=0;it<4;it++)for(let k=1;k<sc.length;k++){const A=sc[k-1],B=sc[k],dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy)||1,df=(d-2.6)/d;
  if(k==1){B.x-=dx*df;B.y-=dy*df}else{A.x+=dx*df*.5;A.y+=dy*df*.5;B.x-=dx*df*.5;B.y-=dy*df*.5}if(B.y>gy-1&&gy<1e8)B.y=gy-1}
 if(Q.wet>.6&&t%45==0){const e=sc[sc.length-1];PT.push({x:e.x,y:e.y,vx:0,vy:.5,l:30,m:30,g:.2,r:.7,c:'200,210,230'})}
 const ff=Q.ff,dn=p.pn>.8||Q.fear>.3||(L.ch&&p.x-cx<300),tx2=fx-p.f*(dn?9:20)+Math.sin(t*.05)*(dn?3:9),ty2=p.y+(dn?6:-8)+Math.sin(t*.07)*(dn?2:6);
 ff.vx=(ff.vx+(tx2-ff.x)*.02)*.9;ff.vy=(ff.vy+(ty2-ff.y)*.02)*.9;ff.x+=ff.vx;ff.y+=ff.vy;ff.b+=((1-.6*p.tt)-ff.b)*.05}
function step(){
if(done)return;if(Q.hit){if(--Q.hit==0)kill();return}
t++;lt++;const V=L.v,HS=FLR>0?.12:1;HC+=HS;HT=HC*(V.hz||1)|0;if(FLR>0)FLR--;if(FLC>0)FLC--;if(JB>0)JB--;if(!dead&&!win)itm();const S=SO();
for(let i=PT.length;i--;){const q=PT[i];q.x+=q.vx;q.y+=q.vy;q.vy+=q.g;q.vx*=.97;q.a+=q.va||0;if(--q.l<=0)PT.splice(i,1)}
for(let i=Q.fp.length;i--;)if(--Q.fp[i].l<=0)Q.fp.splice(i,1);
if(!dead&&!win){
 const a=(K.r?1:0)-(K.l?1:0),tv=a*(p.on?((OPT.run?!K.x:K.x)?3.1:p.cr?3:1.5):3)*(V.rs||1)*(p.on&&p.sl?(a*p.sl<0?Math.max(.4,1-.45*Math.abs(p.sl)):1.12):1);
 p.mv=V.ice?p.mv+(tv-p.mv)*(p.on?.09:.2):tv;if(!a&&Math.abs(p.mv)<.05)p.mv=0;
 p.vx=p.mv+(a||!p.on?(V.wd||0):0);if(a)p.f=a;
 let gb=null,rp=null;if(K.g&&p.on&&!p.cr){for(const b of bs)if(p.y+p.h>b.y+8&&p.y<b.y+b.h&&((p.x+p.w>=b.x-4&&p.x+p.w<=b.x+6)||(p.x<=b.x+b.w+4&&p.x>=b.x+b.w-6))){gb=b;break}
  if(!gb)for(const i of L.it)if(i.t=='rp'&&!i.dn&&Math.abs(p.x+7-i.x)<80){rp=i;break}}
 p.gb=!!(gb||rp);p.pl=0;if(gb){p.f=gb.x>p.x?1:-1;p.vx*=.72}else if(rp){p.f=rp.x>p.x+7?1:-1;p.vx*=.72}
 const w2=K.c&&p.on;if(w2&&!p.cr){p.y+=14;p.h=20;p.cr=1}else if(!w2&&p.cr){const q2={x:p.x,y:p.y-14,w:p.w,h:34};if(!SO().some(r=>ov(q2,r))){p.y-=14;p.h=34;p.cr=0}}if(p.cr)p.vx*=.5;
 if(K.e&&!p.eh)lev();p.eh=K.e;
 p.x+=p.vx;
 for(const r of S)if(ov(p,r)&&!(p.y+p.h-r[1]<(r[3]>100?15:6)&&p.vy>=-1)){p.x=p.vx>0?r[0]-p.w:r[0]+r[2];p.mv=0}
 for(const b of bs)if(ov(p,rc(b))){p.pu=8;if(!(t%6))dust(p.x+(p.f>0?p.w:0),G,1,-p.f);
  const d=p.vx>0?p.x+p.w-b.x:p.vx<0?p.x-(b.x+b.w):0;
  if(!push(b,d,S))p.x=p.vx>0?b.x-p.w:b.x+b.w;
 }
 if(gb&&p.vx&&Math.sign(p.vx)!=p.f){p.pl=1;if(!push(gb,p.vx,S))p.x-=p.vx}
 for(const i of L.it)if(i.t=='rp'){if(i===rp){const d=p.x+7-i.x;if(Math.abs(d)>74)p.x=i.x-7+Math.sign(d)*74;const ad=Math.abs(p.x+7-i.x);i.sd=d<0?-1:1;i.len=Math.max(0,Math.min(1,(ad-12)/60));if(p.vx&&Math.sign(p.vx)==Math.sign(d))p.pl=1;if(i.len>=1){i.dn=1;L.it[i.tg[0]].act=1;gold(i.x,i.y-60,12)}}else if(!i.dn)i.len=Math.max(0,i.len-.06)}
 if(p.pl&&!(t%6))dust(p.x+(p.f>0?0:p.w),G,1,p.f);
 p.pv=p.vy;p.vy+=V.gr||.55;p.y+=p.vy;p.on=0;
 for(const r of S.concat(bs.map(rc)))if(ov(p,r)){if(p.vy>0){p.y=r[1]-p.h;p.on=1;p.vy=0}else if(p.y+p.h-r[1]<(r[3]>100?15:6))p.y=r[1]-p.h;else{p.y=r[1]+r[3];p.vy=0}}
 p.sl=0;{const m=rampY(p.x+7),fy=p.y+p.h;if(m&&p.vy>=0&&fy>m[0]-(p.wo?8:1)&&fy<m[0]+48){p.y=m[0]-p.h;p.vy=0;p.on=1;p.sl=m[1]}}
 if(p.y<cy+40){p.y=cy+40;if(p.vy<0)p.vy=0}
 if(p.on&&!p.wo&&p.pv>2){const fx=p.x+7,fy=p.y+p.h;p.sq=Math.min(1,p.pv/9);dust(fx,fy,7,0);Q.jv-=Math.min(.14,p.pv*.014);Q.land=Math.min(14,p.pv*1.6);Q.hhv-=p.pv*.03;for(let k=0;k<5;k++)Q.hv[k]+=p.pv*.05*(k%2?1:-1);
  if(wi==2)for(let k=0;k<8;k++)PT.push({x:fx+(Math.random()-.5)*10,y:fy-1,vx:(Math.random()-.5)*3,vy:-1-Math.random()*2.2,l:30,m:30,g:.22,r:.8,c:'165,195,150',gl:1});
  if(p.pv>9.5){p.lm=120;dust(fx,fy,8,0);Q.hard=26;PT.push({x:fx,y:fy,vx:0,vy:0,g:0,l:22,m:22,rg:1})}}
 if(p.on)p.co=7;else if(p.co>0)p.co--;if(p.jm&&!K.j&&p.vy<-4){p.vy*=.55;p.jm=0}if(p.vy>=0)p.jm=0;
 if(JB>0&&p.co>0&&!p.cr&&!p.gb&&p.vy>=-1){JB=0;p.co=0;p.on=0;p.jm=1;p.vy=-(V.jv||11.5);p.st=1;snd('jump');dust(p.x+7,p.y+p.h,5,0);
  if(Q.sn>.15){for(let k=0;k<10;k++)PT.push({x:p.x+7+(Math.random()-.5)*10,y:p.y+2,vx:(Math.random()-.5)*2.4,vy:-Math.random()*2,l:40,m:40,g:.08,r:1+Math.random(),c:'240,240,250'});Q.sn*=.2}}
 if(p.on&&p.vx){const o=p.ph;p.ph+=.2;if(Math.floor(p.ph/Math.PI)!=Math.floor(o/Math.PI)){dust(p.x+7,p.y+p.h,2,-p.f);if(Q.cold)Q.fp.push({x:p.x+7+(Math.floor(p.ph/Math.PI)%2?3:-3),y:p.y+p.h,l:480})}}
 p.wo=p.on;p.sq*=.88;p.st*=.9;p.pu=Math.max(0,p.pu-1);p.fa+=(p.f-p.fa)*.25;p.ax+=(p.vx-p.ax)*.2;
 p.lm=Math.max(0,p.lm-1);p.id=p.on&&!p.vx&&!p.pu?p.id+1:0;p.pn=Math.max(0,Math.min(1,p.pn+(Math.abs(p.ax)>2.5||p.pu?.006:-.004)));
 {const px=p.x+7+p.f*10,py=p.y+p.h+3;p.ev+=((p.on&&Math.abs(p.vx)<.1&&!p.sl&&!S.some(r=>px>=r[0]&&px<=r[0]+r[2]&&py>=r[1]&&py<=r[1]+r[3])&&!bs.some(b=>px>=b.x&&px<=b.x+b.w&&py>=b.y)?1:0)-p.ev)*.2}
 {let wa=0;for(const[x]of L.sp){const d=(x+25-(p.x+7))*p.f;if(d>0&&d<170)wa=1}for(const s of L.sw){const d=(s[0]-(p.x+7))*p.f;if(d>0&&d<170)wa=1}p.wv+=(wa-p.wv)*.15}
 if(t%2==0){if(Math.abs(p.ax)>2.2||!p.on){TR.push({x:p.x,y:p.y,h:p.h});if(TR.length>4)TR.shift()}else TR.shift()}
 for(const b of bs){b.vy+=.55;b.y+=b.vy;for(const r of S)if(ov(b,r)){if(b.vy>0)b.y=r[1]-b.h;b.vy=0}{const m=rampY(b.x+25),fy=b.y+b.h;if(m&&fy>m[0]-8&&fy<m[0]+48){b.y=m[0]-b.h;b.vy=0}}}
 if(L.bt!=null){const r=[L.bt,G-8,50,8];open=ov(p,r)||bs.some(b=>ov(b,r))?1:0}
 if(st>0)st--;if(hi>0)hi--;
 for(const k of L.pk)if(!k.got&&Math.hypot(k.x-(p.x+7),k.y-(p.y+17))<32){k.got=1;if(k.t=='sh')shd=Math.min(3,shd+1);else st=480;gold(k.x,k.y,18)}
 const q={x:p.x+3,y:p.y+4,w:p.w-6,h:p.h-4};
 for(const [x,w,y=G] of L.sp)if(ov(q,[x,y-16,w,16]))die();
 for(const i of L.it)if((i.t=='k'&&(HT+i.ph)%120<55||i.t=='h'&&(HT+i.ph)%150<40)&&ov(q,i.r))die();
 for(const s of L.sw){const sx=s[0]+Math.sin(HC*s[4])*s[3];
  const nx=Math.max(q.x,Math.min(sx,q.x+q.w)),ny=Math.max(q.y,Math.min(s[1],q.y+q.h));
  if(Math.hypot(nx-sx,ny-s[1])<s[2])die()}
 if(p.y>L.lo)die(1);
 if(L.ch){cx+=L.ch*(FLR>0?.15:1);cx=Math.max(cx,p.x-760);if(p.x<cx+20)die(1)}
 if(p.x>L.goal)win=1;
}else if(dead){if(++dead>46){RUN?runOver():OPT.mode=='story'||lives>0?load(li):toMap(1)}}
else if(win){if(win<60)p.x+=1.6;p.vx=1.6;p.ax=1.6;p.ph+=.1;if(++win>(RUN?40:130))levelDone()}
if(!dead&&scr==2)anim(SO());
{const lk=p.f*54+p.ax*20+(L.ch?70:0);LKA+=(lk-LKA)*.03;cam+=(p.x+LKA-W/2-cam)*.1;cy+=(Math.min(p.y,L.lo-320)-CYO-cy)*.09}p.tt+=((L.tn.some(r=>p.x>r[0]&&p.x<r[1])?1:0)-p.tt)*.05;
}
const PT=[],TR=[];
function dust(x,y,n,d){for(let i=0;i<n;i++)PT.push({x,y,vx:(Math.random()-.5)*1.6+d*.9,vy:-Math.random()*1.1,l:34,m:34,g:.02,r:1.5+Math.random()*2,c:TH?TH.fog:'210,210,210'})}
function limb(x,y,a,b,l1,l2,w,c,hd){const kx=x+Math.sin(a)*l1,ky=y+Math.cos(a)*l1,fx=kx+Math.sin(b)*l2,fy=ky+Math.cos(b)*l2;g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(x,y);g.lineTo(kx,ky);g.lineTo(fx,fy);g.stroke();
 if(hd){g.fillStyle=c;g.beginPath();g.arc(fx,fy,hd,0,7);g.fill()}return[fx,fy]}
function shoe(f,c,an){g.save();g.translate(f[0],f[1]);g.rotate(an);g.fillStyle=c;g.beginPath();g.ellipse(1.5,-.5,3.6,2.1,0,0,7);g.fill();g.shadowBlur=0;g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=.6;g.beginPath();g.moveTo(-1.4,1.5);g.lineTo(4.4,1.5);g.stroke();g.restore()}
function boy(){
 const BK=(Q.hit||(Q.fl>0&&t%4<2))?'#fff':'#000',FR=(Q.hit||(Q.fl>0&&t%4<2))?'#e6e6e6':'#1a1a1a',RIM='rgba('+TH.fog+',';
 if(dead){if(dead<60){const k=dead/60,yy=p.y+3-dead*.4,e=dead<12?4:(dead>44&&dead<50)?.4:2.4;g.save();g.globalAlpha=1-k;g.shadowColor='#fff';g.shadowBlur=8;g.fillStyle='#fff';g.fillRect(p.x+8+p.f*2+Math.sin(dead*.15)*2,yy,e*.9,e);g.restore()}return}
 const x0=p.x+7,y0=p.y+p.h,on=p.on,vy=p.vy,run=on&&Math.abs(p.vx)>.1,sf=Math.min(L.ch?1.15:1,Math.abs(p.ax)/3*(L.ch?1.15:1)),ph=p.ph,pu=p.pu>0||!!p.gb,lm=p.lm>0,ed=p.ev>.5,wa=p.wv>.4&&on&&!pu&&!ed,id=p.id;
 const sit=Q.sit>.5,ic=id>80?Math.floor((id-80)/110)%6:-1,idl=on&&!run&&!pu&&!ed&&!p.cr&&!sit,dg=idl&&ic==4;
 const lb=(L.ch&&run&&p.x-cx<420&&t%140<35)||dg||(win>44&&win<66),fid=idl&&ic==2;
 const scrt=idl&&ic==1,tap=idl&&ic==0;
 const hug=idl&&(Q.wet>.5||Q.cold)&&(ic==3||ic==5),crw=p.cr&&run,cov=p.cr&&!run&&p.tt>.5;
 const apex=!on&&Math.abs(vy)<2.5&&Q.air>6,flail=!on&&vy>5&&Q.air>38,sup=!on&&vy<-12.5,sk=on&&Q.sk>0,ld=on?Q.land/14:0,hd=Q.hard/26,vic=win>0&&win<34,lw=(L.v.gr||.55)<.5&&!on;
 const ba=Math.max(0,Math.min(1,(lt-8)/30)),hop=(vic?Math.sin(win/34*Math.PI)*7:0)+(Q.turn&&on?Math.sin(Q.turn/8*Math.PI)*1.2:0);
 const sy=(1-.2*p.sq+(on?0:Math.min(.2,Math.abs(vy)*.02))+.12*p.st)*(p.cr?.62:1)*(1+Q.jig),sx=(p.cr?1.1:1/sy)*(1-.18*Math.sin(Q.turn/8*Math.PI));
 const bob=(run?Math.abs(Math.sin(ph))*1.6*sf:Math.sin(t*.06)*.5)-(lm&&run?Math.abs(Math.sin(ph*.5))*1.8:0),br=run?0:Math.sin(t*(.07+.15*p.pn))*(.4+1.2*p.pn);
 const lean=(p.cr?.35:0)+p.ax*.035+(pu?.22:0)-(p.pl?.5:0)+(L.ch&&run?.08:0)+(lm?.12:0)-(wa?.07:0)+(ed?Math.sin(t*.25)*.12+.1:0)+(wi==4&&!run&&on?Math.sin(t*1.7)*.012:0)
  +(on?-p.sl*p.f*.4:0)+(L.v.wd&&on&&run?-L.v.wd*p.f*.25:0)+Math.sin(t*1.3)*.035*Q.fear+Math.sin(t*.6)*.14*Q.wob+(crw?Math.sin(ph)*.07:0)+(sk?-.32:0)+hd*.4+ld*.12-Q.sit*.15+(lw?Math.sin(t*.05)*.08:0)+(lt>28&&lt<46?Math.sin(lt*1.3)*.09:0)+(hug&&Q.cold?Math.sin(t*1.6)*.02:0);
 const hy=-14+p.sq*3+(lm?2:0)+ld*3+Q.sit*8;
 let a1=.1,b1=.1,a2=-.1,b2=-.1,c1=.08+Math.sin(t*.05)*.05,d1=c1+.12,c2=-.1+Math.sin(t*.05+1)*.05,d2=c2+.12;
 if(!on){const r=vy<0;a1=r?.8:.35;b1=r?-.1:.1;a2=r?-.4:-.25+Math.sin(t*.3)*.1;b2=r?-1.1:-.3;
  if(r){c1=2.6;d1=2.9;c2=2.2;d2=2.6}else{const w=Math.sin(t*.5)*.5;c1=2+w;d1=c1+.4;c2=1.6-w;d2=c2+.5}}
 else if(pu){a1=.55+Math.sin(ph*.5)*.1;b1=.35;a2=-.75;b2=-.8;c1=1.5;d1=1.55;c2=1.35;d2=1.45}
 else if(run){const s=Math.sin(ph),am=L.ch?1.1:.8;a1=s*.9*sf;b1=a1-Math.max(0,Math.sin(ph+1.6))*sf;a2=-s*.9*sf;b2=a2-Math.max(0,-Math.sin(ph+1.6))*sf;
  c1=-s*am*sf-.2*sf;d1=c1+.5+.9*sf;c2=s*am*sf-.2*sf;d2=c2+.5+.9*sf}
 if(crw){const s=Math.sin(ph*1.4);a1=.55+s*.35;b1=-.35+s*.2;a2=.45-s*.35;b2=-.45-s*.2;c1=1.1+s*.2;d1=1.6;c2=.9-s*.2;d2=1.4}
 else if(p.cr&&on){a1=.75;b1=-.45;a2=.55;b2=-.6;c1=.9;d1=1.6;c2=.7;d2=1.4}
 if(cov){c1=2.7;d1=3.9;c2=2.5;d2=3.7}
 if(apex&&!sup){a1=1.15;b1=-.15;a2=.75;b2=-.55}
 if(flail){const w=t*.45%6.283;c1=w;d1=w+.4;c2=w+3.14;d2=c2+.4;a1=Math.sin(t*.4)*.7+.2;b1=a1-.5;a2=-Math.sin(t*.4)*.7;b2=a2-.5}
 if(sup){c1=2.95;d1=3.05;c2=2.85;d2=2.95;a1=-.05;b1=-.1;a2=-.25;b2=-.35}
 if(lw&&!flail&&!sup){c1+=Math.sin(t*.07)*.4;c2+=Math.sin(t*.07+2)*.4}
 if(lm&&run){a1*=.5;b1=a1-.1}
 if(ld>.05&&!run){a1+=.5*ld;b1-=.6*ld;a2+=.45*ld;b2-=.6*ld}
 if(hd>0&&on){c1=.9;d1=.35}
 if(sk){a1=.75;b1=.95;a2=-.35;b2=-.2;c1=-.7;d1=-.3;c2=-.5;d2=-.1}
 if(on&&!run&&!p.cr&&!pu&&Math.abs(p.sl)>.4){c1+=.6;c2+=.5}
 if(Q.lift&&!run){a1=.3;b1=.2;a2=-.3;b2=-.2}
 if(Q.wob){c1=1.5+Math.sin(t*.6)*.4;d1=c1+.2;c2=1.4-Math.sin(t*.6)*.4;d2=c2+.2}
 if(ed){a1=.5;b1=.8;a2=-.2;b2=-.2;c1=2.2+Math.sin(t*.4)*.8;d1=c1+.4;c2=1.9-Math.sin(t*.4)*.8;d2=c2+.4}
 else if(wa){c1=1;d1=1.7;c2=.7;d2=1.4}
 else if(fid){c1=2.5+Math.sin(t*.3)*.3;d1=3.1}
 if(hug){const s=Q.cold?Math.sin(t*1.5)*.06:0;c1=.5+s;d1=1.9;c2=.4-s;d2=1.8}
 if(scrt){c1=2.75;d1=3.7+Math.sin(t*.7)*.35}
 if(tap){a1=.18;b1=.1+Math.abs(Math.sin(t*.32))*.55}
 if(sit){a1=1.5;b1=1.15;a2=1.42;b2=1.05;c1=-.55;d1=-.35;c2=-.45;d2=-.3}
 if(Q.nl&&on&&!run&&!Q.lv){c1=1.25;d1=1.45}
 if(Q.lv>0){const k=Q.lv>11;c1=k?1.55:.7;d1=k?1.6:1.2}
 if(vic){c1=2.9;d1=3.15}
 const sl=on?Math.atan(p.sl*p.f):0,an1=sit?-1:on?sl-(run?b1*.3:0):-.35,an2=sit?-1:on?sl-(run?b2*.3:0):-.35;
 const leg=(a,b,c,an)=>{const f=limb(0,hy,a,b,7,7,4,c);g.strokeStyle=c;g.lineWidth=5.6;g.beginPath();g.moveTo(0,hy);g.lineTo(Math.sin(a)*3.2,hy+Math.cos(a)*3.2);g.stroke();
  g.save();g.shadowBlur=0;g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=.6;g.beginPath();g.moveTo(f[0]-1.8,f[1]-2.6);g.lineTo(f[0]+1.6,f[1]-2.6);g.stroke();g.restore();shoe(f,c,an)};
 // scarf (world space, behind body)
 {const sc=Q.sc,n=sc.length;g.save();g.globalAlpha=ba;g.strokeStyle=SCARF()||BK;g.lineCap=g.lineJoin='round';g.lineWidth=2.6;g.beginPath();g.moveTo(sc[0].x,sc[0].y);for(let k=1;k<n-1;k++)g.lineTo(sc[k].x,sc[k].y);g.stroke();
  const e=sc[n-1],e2=sc[n-2],dx=e.x-e2.x,dy=e.y-e2.y;g.lineWidth=1.5;g.beginPath();g.moveTo(e2.x,e2.y);g.lineTo(e.x-dy*.6,e.y+dx*.6);g.moveTo(e2.x,e2.y);g.lineTo(e.x+dy*.6,e.y-dx*.6);g.stroke();
  g.strokeStyle=RIM+'.25)';g.lineWidth=.7;g.beginPath();g.moveTo(sc[0].x,sc[0].y-1.2);for(let k=1;k<n-1;k++)g.lineTo(sc[k].x,sc[k].y-1.2);g.stroke();g.restore()}
 g.save();g.globalAlpha=ba;g.translate(x0,y0-hop);g.scale(sx*p.fa,sy);g.shadowColor='rgba(210,225,255,.35)';g.shadowBlur=5+Math.max(0,Math.sin(Q.hb))*3*p.pn;
 if(Math.abs(p.ax)>2.8||(L.ch&&run)){g.save();g.shadowBlur=0;g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=.8;g.beginPath();for(let k=0;k<3;k++){const yy=-8-k*8,l=6+((t*3+k*7)%9);g.moveTo(-9-k*2,yy);g.lineTo(-9-k*2-l,yy)}g.stroke();g.restore()}
 leg(a2,b2,FR,an2);
 g.save();g.translate(0,hy-bob);g.rotate(lean+(pu?Math.sin(t*.9)*.03:0));
 limb(0,-9-br,c2,d2,5,5,3,FR,1.7);
 g.fillStyle=BK;g.beginPath();g.moveTo(-3.6,0);g.lineTo(3.6,0);g.quadraticCurveTo(5.3,-5,4.6+br*.15,-9.5-br);g.quadraticCurveTo(0,-11-br,-4.6-br*.15,-9.5-br);g.quadraticCurveTo(-5.3,-5,-3.6,0);g.fill();
 const hr=(on?0:vy<0?-.25:.2)+(pu?.25:0)-(run?sf*.04:0)+(!run&&on?Math.sin(t*.025)*.06:0)+(lm?.2:0)+(lb?-.45:0)+(fid?Math.sin(t*.3)*.12:0)+(wi==0&&!run&&on&&!sit?-Math.max(0,Math.sin(t*.012))*.35:0)-(wa?.1:0)+Q.hl+(Q.nod>0&&Q.nod<30?Math.sin((30-Q.nod)/30*Math.PI*2)*.18:0)+Q.duck*.35+(scrt?.15:0)+(cov?.3:0)+(on?hd*.3:0)+(sit?-.1:0);
 g.save();g.translate(0,-9.5-br);g.rotate(hr*.5);g.fillRect(-1.3,-3.4,2.6,4);g.restore();
 g.fillStyle=SCARF()||BK;g.beginPath();g.ellipse(0,-10-br,3.4,1.7,0,0,7);g.fill();g.fillStyle=BK;
 g.save();g.shadowBlur=0;g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=.8;g.beginPath();g.moveTo(-3.6,-2);g.lineTo(3.6,-2);g.moveTo(-1.6,-9.5-br);g.lineTo(0,-7.5-br);g.lineTo(1.6,-9.5-br);g.stroke();
 g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.arc(1.3,-4.6,.5,0,7);g.arc(1.4,-6.8,.5,0,7);g.fill();g.restore();
 g.save();g.translate(1+(pu?2:0),-12.5-br+Q.duck*2.5);g.rotate(hr);
 g.fillStyle=BK;g.beginPath();g.arc(0,-4.8,6.6,0,7);g.fill();g.beginPath();g.arc(-6.1,-4.4,1.8,0,7);g.fill();
 {const fl=on?0:-vy*.25;g.beginPath();for(let k=0;k<5;k++){const i=-4.6+k*2.3,by=-4.8-Math.sqrt(43.6-i*i)+1.3,len=(4.8-Math.abs(i+.8)*.35)*Q.hh,sw=Q.hr[k]+fl*.15;g.moveTo(i-1.7,by+.6);g.lineTo(i+sw,by-len);g.lineTo(i+1.7,by+.6)}g.fill()}
 g.strokeStyle=BK;g.lineWidth=1.3;g.lineCap='round';g.beginPath();g.moveTo(-4.4,-9.6);g.quadraticCurveTo(-7.5+Q.hr[0]*.6,-11.5,-8.2+Q.hr[0],-13-Q.cw*2.4);g.stroke();
 g.shadowBlur=0;g.strokeStyle=RIM+'.4)';g.lineWidth=.9;g.beginPath();g.arc(0,-4.8,6.6,Math.PI*.6,Math.PI*1.32);g.stroke();
 g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=.6;g.beginPath();g.arc(-5.8,-4.4,.8,0,7);g.stroke();
 if(Q.sn>.04){g.fillStyle='rgba(242,244,252,'+(.45+Q.sn*.45)+')';g.beginPath();g.ellipse(0,-10.9,2.5+3*Q.sn,.8+1.4*Q.sn,0,Math.PI,0);g.fill()}
 if(Q.wet>.2){g.fillStyle='rgba(255,255,255,'+.4*Q.wet+')';g.beginPath();g.arc(2.6,-8.6,.6,0,7);g.arc(-1.2,-9.8,.55,0,7);g.arc(4.4,-6.4,.45,0,7);g.fill()}
 {const wide=(!on&&vy>1)||(L.ch&&p.x-cx<260)||ed||wa||Q.fear>.5||flail,bl=Q.bd>0||(lm&&t%30<12)||Q.hard>14,sq=run&&sf>.8&&!lb,fk=wi==3&&(t%97<4||t%61<2);
  const eh=fk?0:(bl?.5:pu?1.3:wide?4:sq?1.7:sit?1.2:2.6)*Math.min(1,lt/14),ew=wide?3:2.2,ly=(on?(wa||ed?.9:0):vy<0?-.8:.6)+Q.lky*.8,ex=lb?-3.5:2+(run?.8:0)+Q.lk;
  g.globalAlpha=1;g.shadowColor='#fff';g.shadowBlur=7+6*p.tt+Math.max(0,Math.sin(Q.hb))*4*p.pn+WX.fl*8;g.fillStyle='rgba(255,255,255,'+(.88+.12*Math.sin(t*.1))+')';g.fillRect(ex,-5.8-eh/2+ly,ew,eh);
  if(Math.abs(p.ax)>2.8&&!lb&&eh>1){g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.22)';g.fillRect(ex-7,-5.8-eh*.2+ly,7,eh*.4)}g.globalAlpha=ba}
 g.restore();
 g.shadowColor='rgba(210,225,255,.35)';g.shadowBlur=5;limb(0,-9-br,c1,d1,5,5,3,BK,1.9);
 g.restore();
 leg(a1,b1,BK,an1);
 g.restore();
}
const CD=[960,640,640,640,640,640,640,640,640,640,1100];
const sm=(u,a,b,x,y)=>{const k=Math.max(0,Math.min(1,(u-a)/(b-a)));return x+(y-x)*k*k*(3-2*k)};
function csBoy(x,y,s,pose,u,dir){g.save();g.translate(x,y);g.scale(s*dir,s);g.lineCap=g.lineJoin='round';g.shadowColor='rgba(210,225,255,.35)';g.shadowBlur=5;
 const run=pose=='run',wk=pose=='walk',sit=pose=='sit',rc=pose=='reach',lk=pose=='look',ph=u*(run?.3:.16),sw=(run||wk)?Math.sin(ph):0,br=Math.sin(u*.06)*.5;
 g.strokeStyle=g.fillStyle='#000';g.lineWidth=5;g.beginPath();
 if(sit){g.moveTo(0,-8);g.lineTo(14,-8);g.lineTo(14,0)}else{g.moveTo(0,-14);g.lineTo(sw*(run?10:6),0);g.moveTo(0,-14);g.lineTo(-sw*(run?10:6),0)}g.stroke();
 const ty=sit?-8:-14;g.beginPath();g.moveTo(-4,ty);g.lineTo(4,ty);g.lineTo(5,ty-10-br);g.lineTo(-5,ty-10-br);g.fill();
 g.lineWidth=3;g.beginPath();if(rc){g.moveTo(0,ty-8);g.lineTo(12,ty-18-Math.sin(u*.1)*2)}else if(sit){g.moveTo(0,ty-8);g.lineTo(9,ty-2)}else{g.moveTo(0,ty-8);g.lineTo(-sw*(run?9:5),ty+2)}g.stroke();
 const hy=ty-17-br,hx=1+(lk?3:0);g.beginPath();g.arc(hx,hy,6.6,0,7);g.fill();
 for(let k=0;k<5;k++){const i=-4.6+k*2.3;g.beginPath();g.moveTo(hx+i-1.7,hy-5);g.lineTo(hx+i-(run?3:0)+Math.sin(u*.1+k)*.8,hy-10-(k%2)*2);g.lineTo(hx+i+1.7,hy-5);g.fill()}
 g.lineWidth=2.6;g.beginPath();g.moveTo(-1,ty-10);for(let k=1;k<=7;k++)g.lineTo(-1-k*3-(run?k*1.5:0),ty-10+Math.sin(u*.2+k*.8)*(1.4+(run?k*.5:k*.2))+k*.6);g.stroke();
 const bl=u%200<6;g.shadowColor='#fff';g.shadowBlur=7;g.fillStyle='#fff';g.fillRect(hx+2.4,hy-(bl?.2:1.3)-1,2.2,bl?.5:2.6);g.restore()}
function csFly(x,y,b,u){const f=b*(.75+.25*Math.sin(u*.21)*Math.sin(u*.13));g.save();g.globalCompositeOperation='lighter';const rg=g.createRadialGradient(x,y,0,x,y,80);rg.addColorStop(0,'rgba(255,240,190,'+.25*f+')');rg.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=rg;g.fillRect(x-80,y-80,160,160);g.restore();
 g.save();g.shadowColor='#ffe9a8';g.shadowBlur=14;g.fillStyle='rgba(255,246,210,'+(.3+.7*f)+')';g.beginPath();g.arc(x,y,3,0,7);g.fill();g.shadowBlur=0;g.strokeStyle='rgba(255,255,255,'+.4*f+')';g.lineWidth=1;const w=Math.sin(u*1.2)*3;g.beginPath();g.moveTo(x,y);g.lineTo(x-5,y-3-w);g.moveTo(x,y);g.lineTo(x+5,y-3-w);g.stroke();g.restore()}
function csSh(x,y,sz,u){g.save();g.translate(x,y);g.fillStyle=g.strokeStyle='#000';g.lineCap='round';
 g.beginPath();for(let a=0;a<6.3;a+=.2){const r=sz*(1+.12*Math.sin(a*5+u*.07)+.08*Math.sin(a*3-u*.05));g.lineTo(Math.cos(a)*r,Math.sin(a)*r*.9)}g.fill();
 for(let i=0;i<7;i++){const a=i*.9+Math.sin(u*.03+i)*.4;g.lineWidth=Math.max(1.5,sz*.12);g.beginPath();g.moveTo(Math.cos(a)*sz*.7,Math.sin(a)*sz*.7);for(let k=1;k<=6;k++){const aa=a+Math.sin(u*.05+k+i)*.3;g.lineTo(Math.cos(aa)*sz*(.7+k*.22),Math.sin(aa)*sz*(.7+k*.22))}g.stroke()}
 g.shadowColor='#fff';g.shadowBlur=14;g.fillStyle='#fff';const e=sz*.16;g.beginPath();g.ellipse(-sz*.28,-sz*.12,e*.7,e,0,0,7);g.ellipse(sz*.28,-sz*.12,e*.7,e,0,0,7);g.fill();g.restore()}
function csTen(x0,y0,x1,y1,u,w){const n=14,dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
 for(let pass=0;pass<2;pass++){g.save();if(pass){g.strokeStyle='rgba(255,255,255,.55)';g.shadowColor='#fff';g.shadowBlur=8;g.lineWidth=1}else{g.strokeStyle='#000';g.lineWidth=w}g.lineCap='round';g.beginPath();
  for(let k=0;k<=n;k++){const f=k/n,o=Math.sin(f*7+u*.08)*14*f;g.lineTo(x0+dx*f+nx*o,y0+dy*f+ny*o)}g.stroke();g.restore()}}
function csGate(nw,x,u,op,GY){g.save();g.translate(x,GY);
 const gl=g.createRadialGradient(0,-110,10,0,-110,150);gl.addColorStop(0,'rgba(255,245,210,'+(.1+.7*op)+')');gl.addColorStop(1,'rgba(255,245,210,0)');
 g.fillStyle=gl;g.beginPath();g.moveTo(-52,0);g.lineTo(-52,-148);g.arc(0,-148,52,Math.PI,0);g.lineTo(52,0);g.fill();
 g.fillStyle='#000';g.beginPath();g.moveTo(-84,0);g.lineTo(-84,-150);g.arc(0,-150,84,Math.PI,0);g.lineTo(84,0);g.closePath();g.moveTo(-52,0);g.lineTo(-52,-148);g.arc(0,-148,52,Math.PI,0);g.lineTo(52,0);g.closePath();g.fill('evenodd');
 g.strokeStyle=g.fillStyle='#000';g.lineWidth=3;
 if(nw==1){g.beginPath();for(let k=-3;k<=3;k++){g.moveTo(k*13-6,-232);g.lineTo(k*13,-208+(k%2?14:0));g.lineTo(k*13+6,-232)}g.fill()}
 else if(nw==2){g.beginPath();for(let k=0;k<9;k++){const sx=(k<5?-96:60)+(k%5)*8;g.moveTo(sx,0);g.lineTo(sx+Math.sin(u*.03+k)*5,-70-k*9)}g.stroke()}
 else if(nw==3){g.save();g.translate(0,-250);g.rotate(u*.02);g.beginPath();g.arc(0,0,24,0,7);g.stroke();for(let k=0;k<10;k++){g.rotate(.628);g.fillRect(-4,-34,8,12)}g.restore()}
 else if(nw==4){for(let k=-3;k<=3;k+=2)g.fillRect(k*24-10,-250,20,24)}
 else if(nw==5){g.strokeStyle='rgba(200,255,245,.6)';g.lineWidth=1.5;for(let k=0;k<6;k++){g.beginPath();g.arc(-100+((k*53+u*.6)%200),-20-((u*.8+k*60)%230),3+k%3*2,0,7);g.stroke()}}
 else if(nw==6){g.fillStyle='rgba(255,220,150,.8)';g.beginPath();g.arc(0,-262+Math.sin(u*.03)*4,22,0,7);g.fill()}
 else if(nw==7){g.beginPath();for(let k=-2;k<=2;k++){g.moveTo(k*34-14,-236);g.lineTo(k*34,-268-Math.abs(k)*-8-10);g.lineTo(k*34+14,-236)}g.fill()}
 else if(nw==8){g.save();g.shadowColor='#ff6a2a';g.shadowBlur=12;g.strokeStyle='rgba(255,110,40,'+(.6+.3*Math.sin(u*.08))+')';g.lineWidth=2.5;g.beginPath();g.moveTo(-70,-30);g.lineTo(-60,-70);g.lineTo(-72,-110);g.lineTo(-58,-160);g.stroke();g.restore()}
 else{g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.5;for(let k=0;k<4;k++){g.beginPath();g.arc(0,-262,14+k*11+Math.sin(u*.04+k)*3,0,7);g.stroke()}}
 g.restore()}
function S0(u,GY){const fx=330,sn=sm(u,470,520,0,1),fl=(1-sn)*(1+.12*Math.sin(u*.4)-.2*sm(u,300,470,0,1));
 g.fillStyle='rgba(0,0,12,'+(.25+.3*sn)+')';g.fillRect(-500,0,W+1000,GY);
 if(fl>.02){g.save();g.globalCompositeOperation='lighter';const rg=g.createRadialGradient(fx,GY-10,5,fx,GY-10,220*fl);rg.addColorStop(0,'rgba(255,170,80,.5)');rg.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=rg;g.fillRect(-500,0,W+1000,H);g.restore();
  g.save();g.fillStyle='rgba(255,190,90,.95)';g.shadowColor='#ff9a3a';g.shadowBlur=18;const lean=10*sm(u,300,420,0,1);g.beginPath();g.moveTo(fx-16*fl,GY);g.quadraticCurveTo(fx-14*fl+Math.sin(u*.3)*3,GY-38*fl,fx+Math.sin(u*.25)*4+lean,GY-62*fl-Math.sin(u*.5)*4);g.quadraticCurveTo(fx+16*fl,GY-30*fl,fx+16*fl,GY);g.fill();g.restore()}
 g.fillStyle='#000';g.fillRect(fx-26,GY-6,52,8);
 const a0=u*.035,ox=fx+Math.cos(400*.035)*70,oy=GY-150+Math.sin(400*.035)*18;let fxp,fyp;
 if(u<400){fxp=fx+Math.cos(a0)*70;fyp=GY-150+Math.sin(a0)*18}else if(u<520){fxp=sm(u,400,470,ox,560);fyp=sm(u,400,470,oy,GY-170)}else{fxp=sm(u,520,700,560,1060);fyp=sm(u,520,700,GY-170,GY-230)}
 const tp=u<440?sm(u,300,440,0,1):1-sm(u,700,760,0,1),sx=sm(u,300,440,1160,1010);
 if(u>290&&u<780){csSh(sx,GY-190,100,u);const ex=1000+(fxp-1000)*tp,ey=GY-190+(fyp-GY+190)*tp;csTen(1000,GY-190,ex,ey,u,5)}
 csFly(fxp,fyp,u>400&&u<520?.5+.5*Math.sin(u*.9):1,u);
 const bx=u<520?270:sm(u,600,800,270,1080),pose=u<520?'sit':u<540?'stand':u<600?'reach':'run';csBoy(bx,GY,2.4,pose,u,1)}
function ST(id,u,GY){const nw=id,gx=770,op=sm(u,450,560,0,1);csGate(nw,gx,u,op,GY);
 const x=u<520?sm(u,0,200,-240,330):sm(u,520,610,330,gx),pose=u<200?'walk':u<300?'look':u<520?'reach':'run',s=u>560?2.4-.8*sm(u,560,620,0,1):2.4;
 g.globalAlpha=u>580?1-sm(u,590,625,0,1):1;csBoy(x,GY,s,pose,u,1);g.globalAlpha=1;
 const fxp=sm(u,440,540,820,gx),fyp=sm(u,440,540,150,GY-110)+Math.sin(u*.07)*4,sh=sm(u,300,360,0,1)*(1-sm(u,540,580,0,1));
 if(u>220&&u<575){let b=.15;for(let k=0;k<nw;k++)if(u>=260+k*40&&u<275+k*40)b=1;if(u>=440)b=1;csFly(fxp,fyp,b,u)}
 if(sh>0){g.save();g.globalAlpha=sh;csSh(fxp+44,fyp-26,24,u);csTen(fxp+44,fyp-26,fxp,fyp,u,3);g.restore()}
 if(u>590){const a=Math.sin(Math.min(1,(u-590)/50)*Math.PI);g.save();g.globalCompositeOperation='lighter';const rg=g.createRadialGradient(gx,GY-110,10,gx,GY-110,320);rg.addColorStop(0,'rgba(255,245,210,'+.6*a+')');rg.addColorStop(1,'rgba(255,245,210,0)');g.fillStyle=rg;g.fillRect(-500,0,W+1000,H);g.restore()}}
function S10(u,GY,dn){const alive=u<600?1:1-sm(u,600,700,0,1);
 if(alive>.02){g.save();g.globalAlpha=alive;csSh(740+(u>520&&u<600?Math.sin(u*2.2)*3:0),GY-120,150+10*Math.sin(u*.05),u);g.restore()}
 const bx=u<300?sm(u,60,300,-260,330):330,pose=u<300?'run':u<420?'stand':u<720?'reach':u<740?'stand':'sit';csBoy(bx,GY,2.4,pose,u,1);
 let fxp,fyp;if(u<520){fxp=700+Math.sin(u*.2)*2;fyp=GY-150+Math.cos(u*.17)*2}else if(u<620){fxp=sm(u,520,620,700,372);fyp=sm(u,520,620,GY-150,GY-108)}else{const a=u*.03;fxp=372+Math.cos(a)*40*(u>740?.4:1);fyp=sm(u,620,760,GY-108,GY-70)+Math.sin(a*1.3)*14}
 csFly(fxp,fyp,u<520?.45+.5*Math.sin(u*.5):1.2,u);
 if(u>540&&u<700){const k=sm(u,540,700,0,1);g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,250,225,'+(1-k)*.8+')';g.beginPath();g.arc(fxp,fyp,k*900,0,7);g.fill();g.restore()}
 if(u>620){const pp=u-620;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<90;i++){const x=740+Math.cos(i*2.1)*90+Math.sin(i+pp*.02)*pp*.15+(i%7-3)*pp*.08,y=GY-110+Math.sin(i*1.3)*80-pp*(.15+(i%5)*.1),al=Math.max(0,1-pp/420+.3*Math.sin(pp*.05+i));
   if(y<-20||al<=0)continue;g.fillStyle='rgba(255,236,170,'+Math.min(1,al)*.85+')';g.shadowColor='#ffe9a8';g.shadowBlur=8;g.beginPath();g.arc(x,y,1.6+(i%3)*.7,0,7);g.fill()}g.restore()}}
const OPT={ns:0,ua:0,z:1,run:1,mode:'story',q:1,mus:.8,sfx:.9,grain:0,vhs:0,shake:1,scarf:0,fly:0};try{Object.assign(OPT,JSON.parse(localStorage.getItem('jorj-hw-opt')||'{}'))}catch(e){}
function saveOpt(){try{localStorage.setItem('jorj-hw-opt',JSON.stringify(OPT))}catch(e){}}
const PG=()=>OPT.ua?NL-1:prog;
const UNI=['The Upside Orchard','The Paper Deep','The Static Sea','The Clockwork Sky','The Glass Dream','The Lantern Trench','The Hourglass','The Aurora Loom','The Ink Furnace','The Other Side'];
// ---- new level segments (called from build) ----
function hwSegments(C,k){const{o,F,D,N,A,gate,lever,X,Y,adv,rise,V}=k;
 C.vine=()=>{F(80);const x=X(),y=Y();o.gp.push([x,300,y]);N({t:'vn',r:[x+150,y-190,2,2],ax:x+150,ay:y-190,x0:x,y0:y});adv(300);F(170)};
 C.ladder=()=>{F(140);const x=X(),y=Y();N({t:'ld',r:[x-26,y-196,26,196]});rise(170);F(200);D(280,170)};
 C.crush=()=>{F(80);for(let n=0;n<2;n++){const x=X(),y=Y();N({t:'cs',r:[x+60,y-190,44,40],y0:y,ph:n*75});F(210)}};
 C.boulder=()=>{const x=X(),y=Y();F(760);N({t:'bo',r:[x+640,y-30,30,30],x0:x+640,tr:x+90,go:0,ang:0})};
 C.wisps=()=>{const x=X(),y=Y();F(640);const gi=gate(x+520);[[130,-22],[270,-92],[400,-22]].forEach(([dx,dy])=>N({t:'wp',r:[x+dx,y+dy,14,14],got:0,gi}))};
 C.twin=()=>{const x=X(),y=Y();F(660);const gi=gate(x+540),a=lever(x+110,gi),b=lever(x+400,gi);o.it[a].tg=[];o.it[b].tg=[];N({t:'tw',r:[x+520,y-230,4,4],a,b,gi})};}
function hwSecondHalf(i,o,C,k){const w=WI(i),r=rn(i*313+5),bad=['lg','cg','pc','lift','bridge'];
 k.F(120);o.rift=k.X()-60;o.riftY=k.Y();k.F(200);
 const pool=WD[w].pool.filter(c=>!o.ch||!bad.includes(c));
 const par={hill:()=>[180+(r()*80|0),70+(r()*60|0)],valley:()=>[180+(r()*80|0),70+(r()*60|0)],steep:()=>[130+(r()*60|0)],sp:()=>[2],pit:()=>[70+(r()*12|0)],cr:()=>[3],tn:()=>[360],ts:()=>[3]};
 const add=c=>{C[c](...(par[c]?par[c]():[]));k.F(60)},pick=()=>add(pool[r()*pool.length|0]);
 const list=o.ch?['boulder',0,'crush',0,'ladder',0]:['vine',0,'wisps',0,'ladder','crush',0,'twin','boulder','vine'];
 for(const c of list)c?add(c):pick();
 k.F(220);
 if(OPT.ns)o.pk=o.pk.filter(q=>q.t!='sh')}
// ---- behaviour ----
const vineAng=v=>.8*Math.sin(t*.032+v.ax*.01);
const vineTip=(v,l=140)=>{const a=vineAng(v);return[v.ax+Math.sin(a)*l,v.ay+Math.cos(a)*l]};
let VINE=null,BOOST=0,JH=0,FLY=null;
const _load=load;load=function(i){_load(i);FLY=null;VINE=null;BOOST=0};
const _step=step;
step=function(){
 if(done||Q.hit||dead||win){_step();return}
 const press=JB>=7;
 if(FLY){const F=FLY,k=++F.k/44,j=K.j,l=K.l,r=K.r;JB=0;K.j=K.l=K.r=0;_step();K.j=j;K.l=l;K.r=r;p.x=F.x+(F.tx-F.x)*k;p.y=F.y+(F.ty-F.y)*k-Math.sin(k*Math.PI)*46;p.vx=p.vy=p.mv=0;p.on=0;p.f=1;if(k>=1){FLY=null;p.y=F.ty}return}
 if(VINE){ // hanging: the vine carries you, jump lets go
  const[tx,ty]=vineTip(VINE);p.x=tx-7;p.y=ty-10;p.vx=p.vy=0;
  if(press){if(vineAng(VINE)>.25){FLY={k:0,x:p.x,y:p.y,tx:VINE.x0+330,ty:VINE.y0-34}}else{p.vy=-7;BOOST=20}JB=0;VINE.cool=40;VINE=null;snd('vine')}
  else{const j=K.j,l=K.l,r=K.r;K.j=K.l=K.r=0;_step();K.j=j;K.l=l;K.r=r;if(VINE&&!dead){const[ux,uy]=vineTip(VINE);p.x=ux-7;p.y=uy-10;p.vy=0}return}}
 _step();
 if(dead||win)return;
 if(BOOST>0){BOOST--;const nx=p.x+2*p.f;if(!SO().some(q=>ov({x:nx,y:p.y,w:p.w,h:p.h},q)))p.x=nx;if(p.on)BOOST=0}
 const box={x:p.x+3,y:p.y+4,w:p.w-6,h:p.h-4};
 for(const i of L.it){
  if(i.t=='vn'){if(i.cool>0)i.cool--;else if(!p.on&&!VINE){for(let l=60;l<=160;l+=10){const[vx,vy]=vineTip(i,l);if(Math.abs(vx-(p.x+7))<20&&Math.abs(vy-(p.y+14))<24){VINE=i;BOOST=0;snd('vine');break}}}}
  else if(i.t=='ld'){if(K.j&&ov(p,i.r)){p.vy=-2.6;p.on=0;BOOST=0}}
  else if(i.t=='cs'){const m=(HT+i.ph)%150,d=m<90?0:m<100?(m-90)/10:m<125?1:1-(m-125)/25;i.r[1]=i.y0-190+d*150;if(d>.25&&ov(box,i.r))die()}
  else if(i.t=='bo'){if(!i.go&&p.x>i.tr&&p.x<i.x0)i.go=1;if(i.go==1){i.r[0]-=2.2*(FLR>0?.15:1);i.ang-=.15*(FLR>0?.15:1);if(i.r[0]<i.tr-260)i.go=2;if(ov(box,[i.r[0]+4,i.r[1]+6,22,22]))die()}}
  else if(i.t=='wp'){if(!i.got&&Math.hypot(i.r[0]+7-(p.x+7),i.r[1]+7-(p.y+17))<34){i.got=1;gold(i.r[0]+7,i.r[1]+7,12)}const all=L.it.filter(q=>q.t=='wp'&&q.gi==i.gi);if(all.every(q=>q.got))L.it[i.gi].act=1}
  else if(i.t=='tw')L.it[i.gi].act=L.it[i.a].on&&L.it[i.b].on?1:0}
};
// Extras: optional side-puzzles, interactive objects, pickups and hazards placed on flat ground.
// Shared by Hollow Woods and Hollow Woods II. Nothing here is needed to finish a level.
(function (G) {
  'use strict';
  // interactive / puzzle objects (20)
  const OBJ = ['bells', 'shroom', 'vent', 'stone', 'lanterns', 'crank', 'drums', 'door', 'runway', 'hourglass', 'timer', 'jar', 'scale', 'toad', 'balloon', 'magnet', 'twins', 'well', 'glass', 'pendulum'];
  // pickups (10) and hazards (10)
  const PICK = ['glim', 'shard', 'star', 'feather', 'boots', 'seed', 'charm', 'clock', 'heart', 'veil'];
  const HAZ = ['thorn', 'flame', 'icicle', 'bog', 'bolt', 'weed', 'bat', 'snap', 'web', 'geyser'];
  const SAFE = ['bog', 'weed', 'bat', 'web', 'geyser'];       // never lethal: allowed in chases and runners
  const EXTRA = ['spring', 'chain', 'hands', 'bigstar'];      // asked for in II (it already has them in I)
  const NAME = { bells: 'ring all three bells', shroom: 'bouncecap', vent: 'updraft', stone: 'stand still', lanterns: 'light all three', crank: 'hold GRAB to wind', drums: 'land on both drums', door: 'twin doors', runway: 'wind road', hourglass: 'slows dangers', timer: 'press, then grab fast', jar: 'stomp the jar', scale: 'wait on the scale', toad: 'greet the toad 3×', balloon: 'balloon', magnet: 'lodestone', twins: 'touch both quickly', well: 'wish: 5 ✦', glass: 'scrying glass', pendulum: 'catch the bell', glim: 'glimmer', shard: 'shield shard', star: 'star', feather: 'feather', boots: 'swift boots', seed: 'spring seed', charm: 'charm', clock: 'clock', heart: 'heart', veil: 'veil', thorn: 'thorns', flame: 'flame jet', icicle: 'icicle', bog: 'bog', bolt: 'storm mark', weed: 'tumbleweed', bat: 'bats', snap: 'snapper', web: 'web', geyser: 'geyser', spring: 'spring pad', chain: 'hold GRAB to pull', hands: 'duck!', bigstar: 'great star' };

  function create(A) {
    let list = [], fx = { glim: 0, shards: 0, fall: 0, boots: 0, seed: 0, magnet: 0, slow: 0, veil: 0, t: 0, ht: 0 }, was = { e: false, g: true }, note = null;
    const say = (s) => { note = { s, t: 2 }; };
    const reward = (o, n, text) => { if (o.done) return; o.done = true; A.learn(o.type); fx.glim += n; say((text || 'Solved!') + '  +' + n + ' ✦'); A.sound(); };

    function init(spots, level, opts) {
      list = []; note = null; fx.fall = fx.boots = fx.seed = fx.magnet = fx.slow = fx.veil = 0;
      const haz = opts.gentle ? SAFE : HAZ, pick = PICK;
      const objs = opts.runner ? ['shroom', 'vent', 'runway', 'hourglass', 'balloon', 'magnet', 'jar', 'drums', 'bells', 'pendulum'] : OBJ;
      let io = level * 5, ip = level * 3, ih = level * 3, ie = level;
      const lethalSet = haz.filter((h) => !SAFE.includes(h));
      let il = level;
      spots.forEach((s, k) => {
        let type;
        if (opts.extra && !opts.runner && k % 5 === 3) { type = EXTRA[ie++ % EXTRA.length]; if ((type === 'hands' || type === 'spring') && s.clear === false) type = type === 'hands' ? 'bigstar' : 'chain'; }
        else if (s.clear && lethalSet.length && il++ % 2 === 0) type = lethalSet[ih++ % lethalSet.length];
        else { const cls = (il + k) % 3; type = cls === 0 ? objs[io++ % objs.length] : cls === 1 ? pick[ip++ % pick.length] : SAFE[ih++ % SAFE.length]; }
        list.push({ type, x: s.x, y: s.y, done: false, n: 0, t: k * 0.73, s: [0, 0, 0], on: false, was: false });
      });
    }

    // Make sure every type is on the level: add the missing ones wherever there is room.
    function fill(cands, types) {
      const NEED = ['thorn', 'flame', 'icicle', 'bolt', 'snap', 'door', 'runway'];   // need wide open ground
      const have = new Set(list.map((o) => o.type));
      const missing = types.filter((t) => !have.has(t)).sort((a, b) => NEED.includes(b) - NEED.includes(a));
      missing.forEach((type, i) => {
        const ok = cands.filter((c) => (c.clear || !NEED.includes(type)) && list.every((o) => Math.abs(o.x - c.x) >= 90 || Math.abs(o.y - c.y) > 60));
        if (!ok.length) return;
        const s = ok[Math.floor(((i * 0.618) % 1) * ok.length)];
        list.push({ type, x: s.x, y: s.y, done: false, n: 0, t: i * 0.73, s: [0, 0, 0], on: false, was: false });
      });
    }
    function add(type, x, y, extra) { list.push(Object.assign({ type, x, y, done: false, n: 0, t: list.length * 0.73, s: [0, 0, 0], on: false, was: false }, extra)); }

    function step(dt) {
      const p = A.player();
      if (!p) return;
      fx.t += dt; fx.ht += dt * (FLR > 0 ? 0.12 : fx.slow > 0 ? 0.4 : 1);
      for (const k of ['fall', 'boots', 'seed', 'magnet', 'slow', 'veil']) if (fx[k] > 0) fx[k] -= dt;
      if (note && (note.t -= dt) <= 0) note = null;
      const press = p.use && !was.e; was.e = p.use;
      const jumped = was.g && !p.grounded && p.vy < -100; was.g = p.grounded;
      if (jumped && fx.seed > 0) A.bounce(p.vy * 1.18);
      if (fx.fall > 0 && p.vy > 90) A.bounce(90);
      if (fx.boots > 0 && p.grounded && Math.abs(p.vx) > 5) A.nudge(Math.sign(p.vx) * 60 * dt);
      for (const o of list) {
        const dx = p.cx - o.x, ad = Math.abs(dx);
        if (ad > 320) continue;
        const up = o.y - p.feet;                       // height of the feet above this spot's ground
        const touch = (ox, oy, rx, ry) => Math.abs(p.cx - (o.x + ox)) < (rx || 16) && p.top - 4 < o.y + oy && p.feet + 4 > o.y + oy - (ry || 0);
        const standing = p.grounded && Math.abs(up) < 6 && ad < 22;
        const entered = (c) => { const r = c && !o.was; o.was = c; return r; };
        const lethal = (c) => { if (c && fx.veil <= 0) A.hit(); };
        const m = (fx.ht + o.t) % 3.2;
        o.t2 = Math.max(0, (o.t2 || 0) - dt);
        switch (o.type) {
          // ---- objects ----
          case 'bells': for (let i = 0; i < 3; i++) if (!o.done && touch(-40 + i * 40, -78, 14, 16) && o.n === i) { o.n++; A.sound(); if (o.n === 3) reward(o, 5); } break;
          case 'shroom': if (ad < 20 && up >= -2 && up < 14 && p.vy > 60) { A.bounce(-640); o.t2 = 0.25; } break;
          case 'spring': if (ad < 20 && up >= -2 && up < 12 && p.vy >= 0 && !p.crouch && o.t2 <= 0) { A.bounce(-700); o.t2 = 0.8; } break;
          case 'vent': if (ad < 24 && up < 130 && up > -4 && !p.grounded) { if (o.n < 0.5 && p.vy > -160) A.bounce(p.vy - 2400 * dt); o.n += dt; } else if (ad > 40 || p.grounded) o.n = 0; break;
          case 'stone': if (standing && Math.abs(p.vx) < 5) { o.n += dt; if (o.n > 1.5 && !o.done) { A.shield(); reward(o, 2, 'The stone shields you'); } } else o.n = 0; break;
          case 'lanterns': for (let i = 0; i < 3; i++) if (touch(-50 + i * 50, -20, 12, 20) && !o.s[i]) { o.s[i] = 1; A.sound(); if (o.s.every(Boolean)) reward(o, 4, 'All lit'); } break;
          case 'crank': if (ad < 26 && p.use) { o.n = Math.min(1, o.n + dt * 0.8); if (o.n >= 1) reward(o, 4, 'Wound'); } break;
          case 'chain': if (ad < 26 && p.use) { o.n = Math.min(1, o.n + dt); if (o.n >= 1 && !o.done) { A.shield(); reward(o, 4, 'Something drops'); } } else if (!o.done) o.n = Math.max(0, o.n - dt * 2); break;
          case 'drums': for (let i = 0; i < 2; i++) if (!o.s[i] && p.grounded && Math.abs(up) < 6 && Math.abs(dx - (i ? 40 : -40)) < 14 && !o.was) { o.s[i] = 1; A.sound(); } if (o.s[0] && o.s[1]) reward(o, 3, 'Drum song'); o.was = false; break;
          case 'door': if (!o.done && ad < 12 && p.grounded && press) { o.done = true; fx.glim += 2; A.nudge(96); say('Through the little door'); A.sound(); } break;
          case 'runway': if (ad < 60 && p.grounded && Math.abs(up) < 6 && p.vx > 5) A.nudge(90 * dt); break;
          case 'hourglass': if (!o.done && touch(0, -18, 16, 16)) { o.done = true; fx.slow = 8; say('Time thickens'); A.sound(); } break;
          case 'timer': if (!o.on && !o.done && ad < 18 && press) { o.on = true; o.n = 2.5; A.sound(); } if (o.on) { o.n -= dt; if (touch(70, -60, 16, 18)) { o.on = false; reward(o, 5, 'In time'); } else if (o.n <= 0) o.on = false; } break;
          case 'jar': if (!o.done && ad < 18 && up > 6 && up < 30 && p.vy > 60) { A.bounce(-420); reward(o, 5, 'Fireflies!'); } break;
          case 'scale': if (standing) { o.n = Math.min(1, o.n + dt / 2); if (o.n >= 1) reward(o, 3, 'Balanced'); } else o.n = Math.max(0, o.n - dt); break;
          case 'toad': if (ad < 28 && press && !o.done) { o.n++; o.t2 = 0.3; A.sound(); if (o.n >= 3) reward(o, 3, 'The toad approves'); } break;
          case 'balloon': if (!o.done && touch(0, -56, 16, 20)) { o.done = true; fx.fall = 6; A.bounce(-420); say('Float'); } break;
          case 'magnet': if (!o.done && touch(0, -14, 16, 14)) { o.done = true; fx.magnet = 10; say('Lodestone: pickups come to you'); A.sound(); } break;
          case 'twins': for (let i = 0; i < 2; i++) if (touch(i ? 70 : -70, -16, 12, 16)) o.s[i] = 2.2; if (o.s[0] > 0 && o.s[1] > 0) reward(o, 4, 'In harmony'); o.s[0] -= dt; o.s[1] -= dt; break;
          case 'well': if (!o.done && ad < 22 && press) { if (fx.glim >= 5) { o.done = true; fx.glim -= 5; A.life(); say('Wish granted'); A.sound(); } else say('The well wants 5 ✦'); } break;
          case 'glass': if (!o.on && ad < 18 && press) { o.on = true; say('Something appears…'); A.sound(); } if (o.on && touch(80, -50, 16, 18)) reward(o, 5, 'Found it'); break;
          case 'pendulum': if (!o.done && touch(Math.sin(fx.t * 2 + o.t) * 50, -70, 15, 16)) reward(o, 3, 'Caught'); break;
          // ---- pickups ----
          case 'glim': case 'shard': case 'star': case 'feather': case 'boots': case 'seed': case 'charm': case 'clock': case 'heart': case 'veil': case 'bigstar': {
            if (o.done) break;
            if (fx.magnet > 0 && ad < 140) { o.x += Math.sign(dx) * 110 * dt; }
            if (!touch(0, -20, 16, 18)) break;
            o.done = true; A.learn(o.type); A.sound(); say(NAME[o.type]);
            if (o.type === 'glim') fx.glim += 1; else if (o.type === 'shard') { if (++fx.shards % 3 === 0) A.shield(); say('shield shard ' + (((fx.shards - 1) % 3) + 1) + '/3'); }
            else if (o.type === 'star') A.star(6); else if (o.type === 'bigstar') A.star(12); else if (o.type === 'feather') fx.fall = 8; else if (o.type === 'boots') fx.boots = 8;
            else if (o.type === 'seed') fx.seed = 10; else if (o.type === 'charm') fx.magnet = 12; else if (o.type === 'clock') fx.slow = 8; else if (o.type === 'heart') A.life(); else fx.veil = 7;
            break;
          }
          // ---- hazards ----
          case 'thorn': lethal(ad < 14 && up < 12 && up > -8); break;
          case 'flame': o.on = m > 2.1; lethal(o.on && ad < 13 && up < 44 && up > -8); break;
          case 'snap': o.on = m > 2.3; lethal(o.on && ad < 15 && up < 30 && up > -8); break;
          case 'bolt': o.on = m > 2.9; lethal(o.on && ad < 14 && up < 140 && up > -8); break;
          case 'icicle': { if (!o.on && !o.done && ad < 70) { o.on = true; o.n = 0; } if (o.on) { o.n += dt * (FLR > 0 ? 0.12 : fx.slow > 0 ? 0.4 : 1); const iy = -150 + Math.max(0, o.n - 0.7) ** 2 * 500; lethal(o.n > 0.7 && ad < 11 && p.top < o.y + iy + 18 && p.feet > o.y + iy); if (iy > -16) { o.on = false; o.done = true; } } break; }
          case 'hands': if (o.low) { o.on = m > 2.2; lethal(o.on && ad < 16 && p.feet > o.y - 30 && p.top < o.y); } else lethal(ad < 18 && p.top < o.y - 24 && p.feet > o.y - 52); break;
          case 'bog': if (ad < 34 && p.grounded && Math.abs(up) < 6 && fx.veil <= 0) A.nudge(-p.vx * 0.5 * dt); break;
          case 'web': if (ad < 16 && up < 40 && up > -8 && fx.veil <= 0) A.nudge(-p.vx * 0.65 * dt); break;
          case 'weed': case 'bat': { const wx = Math.sin(fx.ht * 1.4 + o.t) * 80, wy = o.type === 'bat' ? -46 : -12; if (o.t2 <= 0 && entered(touch(wx, wy, 13, 10)) && fx.veil <= 0) { o.t2 = 2.5; A.nudge(dx > wx ? 22 : -22); say(o.type === 'bat' ? 'bats!' : 'oof'); } break; }
          case 'geyser': o.on = m > 2.4; if (o.on && ad < 16 && up < 20 && up > -8 && p.vy > -100) A.bounce(-560); break;
        }
      }
    }

    function draw(g, left, right) {
      g.save(); g.lineWidth = 2; g.textAlign = 'center'; g.font = 'italic 11px HWF,Georgia';
      const dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); };
      const box = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
      const line = (a, b, c, d, col) => { g.strokeStyle = col || '#000'; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); };
      const tri = (x, y, w, h, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - w, y); g.lineTo(x, y - h); g.lineTo(x + w, y); g.closePath(); g.fill(); };
      const glow = (c) => { g.shadowColor = c; g.shadowBlur = 10; };
      const t = fx.t, p = A.player();
      for (const o of list) {
        const x = o.x, y = o.y; if (x < left - 200 || x > right + 200) continue;
        g.save();
        const lit = o.done ? '#667' : '#fff', m = (fx.ht + o.t) % 3.2;
        switch (o.type) {
          case 'bells': for (let i = 0; i < 3; i++) { const bx = x - 40 + i * 40; line(bx, y - 130, bx, y - 90, '#888'); tri(bx, y - 74, 9, 18, i < o.n ? '#ffe9a8' : '#bbc'); g.fillStyle = '#fff'; g.fillText(i + 1, bx, y - 62); } break;
          case 'shroom': { const z = o.t2 > 0 ? 5 : 0; box(x - 4, y - 10, 8, 10, '#ddd'); g.fillStyle = '#d9d2c4'; g.beginPath(); g.ellipse(x, y - 10 + z, 18, 9 - z / 2, 0, 3.1416, 0); g.fill(); break; }
          case 'spring': { for (let i = 0; i < 4; i++) line(x - 12, y - 2 - i * 3, x + 12, y - 4 - i * 3, '#ccd'); box(x - 15, y - 15, 30, 3, '#fff'); break; }
          case 'vent': box(x - 16, y - 5, 32, 5, '#334'); for (let i = 0; i < 7; i++) dot(x + Math.sin(i * 2 + t * 3) * 12, y - ((t * 60 + i * 19) % 130), 1.5, 'rgba(210,240,255,.7)'); break;
          case 'stone': tri(x, y, 12, 30, lit); if (o.n > 0 && !o.done) box(x - 15, y - 40, 30 * Math.min(1, o.n / 1.5), 3, '#ffe9a8'); break;
          case 'lanterns': for (let i = 0; i < 3; i++) { const lx = x - 50 + i * 50; line(lx, y, lx, y - 22, '#666'); if (o.s[i]) glow('#ffcf6a'); dot(lx, y - 27, 6, o.s[i] ? '#ffe39a' : '#444'); g.shadowBlur = 0; } break;
          case 'crank': g.strokeStyle = lit; g.beginPath(); g.arc(x, y - 22, 11, 0, 6.283); g.stroke(); line(x, y - 22, x + Math.cos(o.n * 12) * 11, y - 22 + Math.sin(o.n * 12) * 11, lit); line(x, y - 11, x, y, '#666'); box(x - 15, y - 42, 30 * o.n, 3, '#ffe9a8'); break;
          case 'chain': { const d = o.n * 14; for (let i = 0; i < 6; i++) { g.strokeStyle = '#ccd'; g.beginPath(); g.arc(x, y - 96 + i * 11 + d, 4, 0, 6.283); g.stroke(); } glow('#fff'); g.strokeStyle = lit; g.beginPath(); g.arc(x, y - 24 + d, 8, 0, 6.283); g.stroke(); break; }
          case 'drums': for (let i = 0; i < 2; i++) { const dx = x + (i ? 40 : -40); box(dx - 12, y - 5, 24, 5, o.s[i] ? '#ffe39a' : '#8d8878'); } break;
          case 'door': for (const q of [x, x + 96]) { g.strokeStyle = lit; g.beginPath(); g.arc(q, y - 24, 11, 3.1416, 0); g.lineTo(q + 11, y); g.moveTo(q - 11, y - 24); g.lineTo(q - 11, y); g.stroke(); } break;
          case 'runway': for (let i = 0; i < 6; i++) { const q = x - 55 + ((i * 20 + t * 50) % 120); line(q, y - 8, q + 5, y - 4, '#bdf'); line(q + 5, y - 4, q, y, '#bdf'); } break;
          case 'hourglass': if (!o.done) { tri(x, y - 8, 8, 12, '#ffd'); tri(x, y - 32, 8, -12, '#ffd'); } break;
          case 'timer': box(x - 9, y - 6, 18, 6, o.on ? '#ffe9a8' : lit); if (o.on) { glow('#ffe'); dot(x + 70, y - 60, 6, '#ffe39a'); g.shadowBlur = 0; box(x - 15, y - 20, 12 * o.n, 3, '#ffe9a8'); } break;
          case 'jar': if (!o.done) { g.strokeStyle = '#cef'; g.strokeRect(x - 9, y - 20, 18, 20); for (let i = 0; i < 3; i++) dot(x + Math.sin(t * 3 + i * 2) * 5, y - 10 + Math.cos(t * 4 + i) * 5, 2, '#ffe9a8'); } break;
          case 'scale': box(x - 18, y - 4, 36, 4, lit); box(x - 15, y - 14, 30 * o.n, 3, '#ffe9a8'); break;
          case 'toad': { const j = o.t2 > 0 ? 5 : 0; dot(x, y - 7 - j, 9, '#2b3328'); dot(x - 5, y - 15 - j, 3, '#fff'); dot(x + 5, y - 15 - j, 3, '#fff'); break; }
          case 'balloon': if (!o.done) { line(x, y - 20, x, y - 48, '#999'); dot(x, y - 58 + Math.sin(t * 2) * 3, 11, '#e9dcc0'); } break;
          case 'magnet': if (!o.done) { g.strokeStyle = '#e9dcc0'; g.lineWidth = 5; g.beginPath(); g.arc(x, y - 18, 8, 0, 3.1416); g.stroke(); } break;
          case 'twins': for (let i = 0; i < 2; i++) { glow('#acf'); dot(x + (i ? 70 : -70), y - 16, 6, o.s[i] > 0 || o.done ? '#fff' : '#668'); } break;
          case 'well': g.strokeStyle = lit; g.strokeRect(x - 14, y - 14, 28, 14); line(x - 14, y - 14, x - 14, y - 32, '#888'); line(x + 14, y - 14, x + 14, y - 32, '#888'); tri(x, y - 30, 18, 10, '#555'); break;
          case 'glass': g.strokeStyle = lit; g.beginPath(); g.arc(x, y - 24, 8, 0, 6.283); g.stroke(); line(x, y - 16, x, y, '#888'); if (o.on && !o.done) { glow('#cff'); dot(x + 80, y - 50, 5, '#dff'); } break;
          case 'pendulum': { const q = x + Math.sin(t * 2 + o.t) * 50; line(x, y - 160, q, y - 70, '#888'); tri(q, y - 62, 8, 15, o.done ? '#667' : '#ffe39a'); break; }
          case 'glim': case 'shard': case 'star': case 'feather': case 'boots': case 'seed': case 'charm': case 'clock': case 'heart': case 'veil': case 'bigstar': {
            if (o.done) break;
            const q = y - 22 + Math.sin(t * 3 + o.t) * 3, col = { glim: '#ffe39a', shard: '#9df', star: '#fff6a0', feather: '#eef', boots: '#ffe0a8', seed: '#e4f2cf', charm: '#f3dfe0', clock: '#e2e0f2', heart: '#ffd9c4', veil: '#bbb', bigstar: '#fff' }[o.type];
            glow(col); g.fillStyle = col; g.strokeStyle = col;
            if (o.type === 'star' || o.type === 'bigstar') { const R = o.type === 'star' ? 8 : 12; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * 0.6283 - 1.5708, r = i % 2 ? R / 2 : R; g.lineTo(x + Math.cos(a) * r, q + Math.sin(a) * r); } g.fill(); }
            else if (o.type === 'heart') { dot(x - 3.5, q - 2, 4.5, col); dot(x + 3.5, q - 2, 4.5, col); tri(x, q, 8, -9, col); }
            else if (o.type === 'feather') { g.beginPath(); g.ellipse(x, q, 3.5, 11, 0.6, 0, 6.283); g.fill(); }
            else if (o.type === 'boots') { box(x - 6, q - 8, 6, 14, col); box(x - 6, q + 2, 13, 5, col); }
            else if (o.type === 'clock') { g.beginPath(); g.arc(x, q, 8, 0, 6.283); g.stroke(); line(x, q, x, q - 6, col); line(x, q, x + 5, q, col); }
            else if (o.type === 'shard') { tri(x, q, 5, 10, col); tri(x, q, 5, -10, col); }
            else if (o.type === 'seed') { g.beginPath(); g.ellipse(x, q + 2, 5, 7, 0, 0, 6.283); g.fill(); line(x, q - 5, x + 5, q - 11, col); }
            else if (o.type === 'charm') { g.beginPath(); g.arc(x, q, 7, 0, 6.283); g.stroke(); dot(x, q + 7, 3, col); }
            else if (o.type === 'veil') { g.beginPath(); g.arc(x, q - 2, 8, 3.1416, 0); g.lineTo(x + 8, q + 8); g.lineTo(x, q + 4); g.lineTo(x - 8, q + 8); g.closePath(); g.fill(); }
            else dot(x, q, 5, col);
            break;
          }
          case 'thorn': for (let i = -1; i <= 1; i++) tri(x + i * 9, y, 5, 13, '#000'); g.strokeStyle = '#fff'; g.beginPath(); for (let i = -14; i <= 14; i += 7) g.lineTo(x + i, y - (i % 2 ? 12 : 3)); g.stroke(); break;
          case 'flame': box(x - 11, y - 5, 22, 5, '#000'); if (m > 2.1) { glow('#f70'); tri(x, y - 4, 10, 40 + Math.sin(t * 30) * 4, '#ff8a2a'); tri(x, y - 4, 5, 24, '#ffe08a'); } else if (m > 1.5) tri(x, y - 4, 4, 9, '#c98a4a'); break;
          case 'snap': { const h = m > 2.3 ? 28 : 8; line(x, y, x, y - h, '#111'); tri(x - 7, y - h, 7, 9, '#f4efe4'); tri(x + 7, y - h, 7, 9, '#f4efe4'); if (m > 1.7 && m <= 2.3) dot(x, y - 18, 2, '#fff'); break; }
          case 'bolt': dot(x, y - 2, 4, m > 2.1 ? '#ff6' : '#556'); if (m > 2.1 && m <= 2.9) line(x, y - 140, x, y, 'rgba(255,255,150,.3)'); if (m > 2.9) { glow('#fff'); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y - 150); g.lineTo(x - 8, y - 90); g.lineTo(x + 7, y - 60); g.lineTo(x, y); g.stroke(); } break;
          case 'icicle': if (!o.done) { const iy = -150 + (o.on ? Math.max(0, o.n - 0.7) ** 2 * 500 : 0), j = o.on && o.n < 0.7 ? Math.sin(t * 60) * 2 : 0; glow('#cff'); tri(x + j, y + iy, 6, -22, '#dff'); } break;
          case 'hands': if (o.low) { const L = m > 2.2 ? 26 : m > 1.6 ? 11 : 5; g.shadowColor = '#fff'; g.shadowBlur = 8; for (let i = -10; i <= 10; i += 10) { line(x + i, y - 32, x + i, y - 32 + L, '#fff'); dot(x + i, y - 32 + L, 3, '#fff'); } break; } box(x - 24, y - 190, 48, 138, '#000'); g.strokeStyle = '#fff'; for (let i = -14; i <= 14; i += 14) { line(x + i, y - 52, x + i + Math.sin(t * 5 + i) * 3, y - 28, '#fff'); dot(x + i + Math.sin(t * 5 + i) * 3, y - 27, 3, '#fff'); } g.fillStyle = '#fff'; g.fillText('duck', x, y - 60); break;
          case 'bog': g.fillStyle = 'rgba(90,150,70,.75)'; g.beginPath(); g.ellipse(x, y, 34, 5, 0, 0, 6.283); g.fill(); dot(x + Math.sin(t) * 20, y - 3 - (t * 8 % 7), 2, '#c9d6b8'); break;
          case 'web': for (let i = 0; i < 6; i++) line(x, y - 20, x + Math.cos(i * 1.047) * 18, y - 20 + Math.sin(i * 1.047) * 20, 'rgba(255,255,255,.55)'); break;
          case 'weed': case 'bat': { const q = x + Math.sin(fx.ht * 1.4 + o.t) * 80; if (o.type === 'weed') { g.strokeStyle = '#777'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(q, y - 11, 10, t * 4 + i * 2, t * 4 + i * 2 + 4); g.stroke(); } } else { const f = Math.sin(t * 18) * 6; line(q, y - 46, q - 13, y - 50 - f, '#000'); line(q, y - 46, q + 13, y - 50 - f, '#000'); dot(q, y - 46, 5, '#000'); dot(q - 2, y - 47, 1.2, '#fff'); dot(q + 2, y - 47, 1.2, '#fff'); } break; }
          case 'geyser': box(x - 14, y - 4, 28, 4, '#456'); if (m > 2.4) for (let i = 0; i < 10; i++) dot(x + Math.sin(i * 5 + t * 9) * 8, y - ((t * 200 + i * 11) % 80), 3, 'rgba(220,245,255,.8)'); else if (m > 1.8) dot(x, y - 7, 3, '#cef'); break;
        }
        if (p && !o.done && Math.abs(p.cx - x) < 55 && A.knows(o.type) < 3) { g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.9)'; g.fillText(NAME[o.type], x, y + 15); }
        g.restore();
      }
      if (p) {
        g.fillStyle = '#ffe39a'; g.font = 'bold 12px HWF,Georgia';
        glims = fx.glim;
        if (note) { g.fillStyle = '#fff'; g.font = 'italic 12px HWF,Georgia'; g.fillText(note.s, p.cx, p.top - 24); }
      }
      g.restore();
    }
    return { init, fill, add, step, draw, get list() { return list; }, fx };
  }
  G.HollowExtras = { create, OBJ, PICK, HAZ, SAFE, EXTRA };
})(typeof globalThis !== 'undefined' ? globalThis : window);
// ---- extras: optional puzzles, objects, pickups and hazards on flat ground ----
let KN={};try{KN=JSON.parse(localStorage.getItem('jorj-known')||'{}')||{}}catch(e){}
const EX=HollowExtras.create({player:()=>dead||win?null:{cx:p.x+7,top:p.y,feet:p.y+p.h,vx:p.vx,vy:p.vy*60,grounded:!!p.on,crouch:!!p.cr,use:!!(K.g||K.e)},
 bounce:v=>{p.vy=v/60;if(v<-100)p.on=0},nudge:d=>{const q={x:p.x+d,y:p.y,w:p.w,h:p.h-1};if(!SO().some(r=>ov(q,r)))p.x+=d},
 hit:()=>die(),shield:()=>{if(!OPT.ns)shd=Math.min(3,shd+1)},star:s=>{st=s*60},life:()=>{lives=Math.min(9,lives+1)},sound:()=>{gold(p.x+7,p.y+6,6);snd('glim')},knows:k=>KN[k]||0,learn:k=>{KN[k]=(KN[k]||0)+1;try{localStorage.setItem('jorj-known',JSON.stringify(KN))}catch(e){}}});
function exSpots(L){const hz=[...L.sp.map(a=>[a[0],a[0]+a[1]]),...L.gp.map(a=>[a[0],a[0]+a[1]]),...L.sw.map(a=>[a[0]-a[3]-30,a[0]+a[3]+30]),...L.bx.map(a=>[a[0]-40,a[0]+160]),...L.tn,
  ...L.it.map(i=>i.t=='bo'?[i.tr-200,i.x0+60]:i.t=='vn'?[i.x0-110,i.x0+440]:i.r?[i.r[0]-20,i.r[0]+i.r[2]+20]:[i.x-50,i.x+50])];
 const fl=[];for(const[x,y,w]of L.s){if(y<=20||y>L.lo)continue;const q=fl[fl.length-1];if(q&&q[1]===y&&Math.abs(q[0]+q[2]-x)<1)q[2]+=w;else fl.push([x,y,w])}
 const out=[];let last=-1e9;
 for(const[x,y,w]of fl)for(let c=x+30;c<=x+w-30;c+=15){if(c<300||c>L.goal-150||c-last<330||Math.abs(c-(L.rift||-999))<100)continue;
   if(hz.some(([a,b])=>c+40>a&&c-40<b))continue;if(L.tn.some(([a,b])=>c>a-60&&c<b+60))continue;
   out.push({x:c,y,clear:c-x>60&&x+w-c>60&&!hz.some(([a,b])=>c+100>a&&c-100<b)});last=c}
 return out}
function exCells(L,m){const hz=[...L.sp.map(a=>[a[0],a[0]+a[1]]),...L.gp.map(a=>[a[0],a[0]+a[1]]),...L.sw.map(a=>[a[0]-a[3]-30,a[0]+a[3]+30]),...L.bx.map(a=>[a[0]-40,a[0]+160]),...L.tn,
  ...L.it.map(i=>i.t=='bo'?[i.tr-200,i.x0+60]:i.t=='vn'?[i.x0-110,i.x0+440]:i.r?[i.r[0]-20,i.r[0]+i.r[2]+20]:[i.x-50,i.x+50])];
 const out=[];for(const[x,y,w]of L.s){if(y<=20||y>L.lo)continue;for(let c=x+20;c<=x+w-20;c+=20){if(c<300||c>L.goal-150||Math.abs(c-(L.rift||-999))<80||hz.some(([a,b])=>c+m>a&&c-m<b))continue;out.push({x:c,y,clear:m>=90&&c-x>=50&&x+w-c>=50})}}return out}
const _load2=load;load=function(i){_load2(i);placeLights(i);EX.init(exSpots(L).filter(q=>L.cps.every(c=>Math.abs(c.x-q.x)>70)&&L.mem.every(c=>Math.abs(c.x-q.x)>60)),i,{gentle:!!L.ch,runner:!!RUN});};
const _step2=step;step=function(){_step2();if(!done&&!Q.hit&&!dead&&!win)EX.step(1/60)};