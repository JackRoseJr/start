/* ================= PART 5F: ANOTHER 100 VISUAL IMPROVEMENTS ================= Produced by Jack Orville Rose Jr. Square edges only.
   Every name registers only when at least one was really built. */
const V2=[],V2B={};const F4=n=>{if(!V2.includes(n))V2.push(n)};
const cvt=(id,tw)=>tw;
const txs=(t,w,h,bg,fg,px)=>canvasTex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle=fg;g.lineWidth=3;g.strokeRect(5,5,w-10,h-10);g.fillStyle=fg;g.font=`700 ${px}px Georgia,serif`;g.textAlign='center';const L=t.split('|');L.forEach((l,i)=>g.fillText(l,w/2,h/2+px/3+(i-(L.length-1)/2)*(px+4)))});
const PERS=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#6a1f26';g.fillRect(0,0,w,h);g.strokeStyle='#d9b45f';g.lineWidth=4;g.strokeRect(6,6,w-12,h-12);g.lineWidth=2;g.strokeRect(18,18,w-36,h-36);g.fillStyle='#1d3a52';g.fillRect(34,34,w-68,h-68);g.fillStyle='#d9b45f';g.fillRect(w/2-4,34,8,h-68);g.fillRect(34,h/2-4,w-68,8);g.fillStyle='#e8e0cc';g.fillRect(w/2-12,h/2-12,24,24)});
const MOSA=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#e8dcc0';g.fillRect(0,0,w,h);for(let r=0;r<4;r++){g.strokeStyle=['#7a1f2a','#1d3a52','#c9a24a','#2f5b45'][r];g.lineWidth=6;const o=8+r*14;g.strokeRect(o,o,w-o*2,h-o*2)}g.fillStyle='#c9a24a';g.fillRect(w/2-10,h/2-10,20,20)});
const STARS=canvasTex(64,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(255,230,160,1)';g.fillRect(30,6,4,52);g.fillRect(6,30,52,4);g.fillRect(22,22,20,20)});
const TAMMY=canvasTex(128,160,(g,w,h)=>{g.fillStyle='#3a2a20';g.fillRect(0,0,w,h);g.fillStyle='#d8a878';g.fillRect(44,40,40,46);g.fillStyle='#5a3a22';g.fillRect(40,30,48,18);g.fillStyle='#2f5b45';g.fillRect(30,88,68,60);g.fillStyle='#fff';g.fillRect(52,56,8,6);g.fillRect(68,56,8,6);g.fillStyle='#1a1410';g.fillRect(54,58,4,4);g.fillRect(70,58,4,4);g.fillStyle='#a04a3a';g.fillRect(56,72,16,4);g.fillStyle='#d9b45f';g.fillRect(0,0,w,5);g.fillRect(0,h-5,w,5)});
function LBi(f,s,rows){const alongX=Math.abs(s.ix)>.5;rows.forEach(([m,dn,y,dt,sn,sy,st])=>{const x=s.x+s.ix*dn-s.iz*dt,z=s.z+s.iz*dn+s.ix*dt;f.box(m,x,y,z,alongX?sn:st,sy,alongX?st:sn,0)})}
function LPi(f,s,w,h,mat,dn,y,dt,flat){const x=s.x+s.ix*dn-s.iz*dt,z=s.z+s.iz*dn+s.ix*dt;return flat?f.plane(w,h,mat,x,y,z,0,-Math.PI/2):f.plane(w,h,mat,x,y,z,Math.atan2(s.ix,s.iz),0)}
const FREE2=new Set(),ITEMS2=[];
const I2=(name,w,d,n,free,fn)=>{if(free)FREE2.add(name);ITEMS2.push({name,w,d,n,fn})};
const RW=(rows)=>(f,s)=>LBi(f,s,rows);
const WALLFR=(wd,hh,tex,y)=>(f,s)=>{LBi(f,s,[['woodD',.1,y,0,.05,hh+.1,wd+.1]]);LPi(f,s,wd,hh,basic({map:tex()}),.14,y,0)};
const mk=(a,b,c)=>()=>txs(a,b,c[0],c[1],c[2],c[3]||22);
/* ---- free-standing furniture and curios ---- */
I2('Brass telescopes on tripods',.8,.8,2,1,RW([['brass',0,1.3,0,.1,.1,.9],['dark',0,.7,0,.05,1.4,.05],['brass',0,.03,0,.5,.06,.5],[0x2a2a2c,0,1.3,.5,.12,.12,.12]]));
I2('Glass terrariums with plants',1,1,2,1,RW([['woodD',0,.35,0,.8,.7,.8],[0x9ed0ff,0,.9,0,.7,.5,.7],[0x2e8a46,0,.85,0,.4,.3,.4],['brass',0,1.17,0,.74,.03,.74]]));
I2('Stone owl bookend statues',.6,.6,2,1,RW([['trim',0,.3,0,.4,.6,.4],['trim',0,.75,0,.3,.3,.3],[0xffd070,.16,.82,-.08,.04,.05,.05],[0xffd070,.16,.82,.08,.04,.05,.05]]));
I2('Chess tables with pieces',1,1,2,1,RW([['woodD',0,.7,0,.9,.05,.9],['woodD',0,.35,0,.1,.7,.1],[0xe8dcc0,0,.73,0,.7,.01,.7],[0x2a2018,.1,.78,.1,.07,.12,.07],[0xe8dcc0,-.1,.78,-.1,.07,.12,.07]]));
I2('Jigsaw puzzle tables',1.2,1,1,1,RW([['woodL',0,.7,0,1.1,.05,.8],['woodL',.45,.35,.35,.06,.7,.06],['woodL',-.45,.35,-.35,.06,.7,.06],[0x2a7a9a,.1,.74,.1,.5,.01,.4],[0xc09a30,-.2,.74,-.1,.3,.01,.25]]));
I2('Red wingback reading chairs',.9,.9,2,1,RW([[0x7a1f2a,0,.25,0,.8,.5,.8],[0x7a1f2a,-.38,.75,0,.14,1.0,.8],[0x7a1f2a,0,.55,.4,.7,.5,.12],[0x7a1f2a,0,.55,-.4,.7,.5,.12],[0x5a1620,0,.55,0,.6,.12,.6],['brass',0,.03,0,.85,.06,.85]]));
I2('Square floor cushions',.8,.8,3,1,RW([[0x2a4a8a,0,.1,0,.7,.2,.7],[0xb08a2a,.05,.22,.05,.5,.04,.5]]));
I2('Study carrels with desk lamps',1.2,.8,2,1,RW([['woodD',0,.74,0,1.1,.05,.7],['woodL',-.38,.9,0,.04,1.0,.7],['woodL',0,.9,.37,.9,1.0,.04],['brass',.2,.9,-.1,.03,.35,.03],[0x2f5b45,.2,1.12,-.1,.22,.12,.22]]));
I2('Card-index drawer cabinets',.9,.5,2,1,RW([['woodD',0,.6,0,.8,1.2,.45],['brass',.23,.3,.0,.04,.06,.5],['brass',.23,.6,0,.04,.06,.5],['brass',.23,.9,0,.04,.06,.5]]));
I2('Newspaper stands',.8,.4,1,1,RW([['woodD',0,.6,0,.7,1.2,.3],[0xe8e2d2,.17,.9,0,.02,.5,.6],[0xe8e2d2,.17,.4,0,.02,.5,.6]]));
I2('Standing dressing mirrors',.8,.4,1,1,RW([['woodD',0,.9,0,.7,1.8,.06],[0x9ec0d0,.04,.95,0,.6,1.6,.02],['brass',0,.03,0,.6,.06,.5]]));
I2('Grand pianos',2.4,1.8,1,1,RW([[0x16161a,0,.75,0,1.7,.15,2.3],[0x16161a,-.4,1.0,0,.9,.35,2.1],[0xf0ece0,.7,.88,0,.28,.05,1.6],[0x16161a,.5,.35,-.9,.1,.7,.1],[0x16161a,.5,.35,.9,.1,.7,.1],[0x16161a,-.7,.35,0,.1,.7,.1],['brass',-.4,1.2,0,.9,.02,2.1]]));
I2('Brass music stands',.6,.6,2,1,RW([['brass',0,.7,0,.04,1.4,.04],['brass',0,.03,0,.4,.05,.4],['dark',.06,1.35,0,.04,.35,.5]]));
I2('Glowing paper floor lanterns',.6,.6,2,1,(f,s)=>{LBi(f,s,[['woodD',0,.03,0,.4,.06,.4],[0xffe0a0,0,.45,0,.34,.8,.34],['woodD',0,.86,0,.4,.04,.4]]);LPi(f,s,1.1,1.1,GLS(GLOWT,{opacity:.5}),0,.45,0)});
I2('Bonsai tables',.7,.7,2,1,RW([['woodD',0,.5,0,.5,.05,.5],['woodD',0,.25,0,.07,.5,.07],[0x8a5a2a,0,.6,0,.25,.14,.25],[0x2e8a46,0,.82,0,.3,.26,.3]]));
I2('Dollhouse bookcases',1,.5,1,1,RW([['woodL',0,.6,0,.9,1.2,.4],[0xc89a5a,0,.9,0,.7,.35,.3],[0x7a1f2a,0,.9,.1,.2,.2,.02],['brass',0,1.22,0,.94,.04,.44]]));
I2('Atlas pedestals with open books',.7,.7,2,1,RW([['trim',0,.5,0,.4,1,.4],['brass',0,1.01,0,.5,.03,.5],[0xe8e2d2,0,1.06,-.1,.3,.05,.22],[0xe8e2d2,0,1.06,.1,.3,.05,.22],[0x7a1f2a,0,1.03,0,.34,.02,.5]]));
I2('Lecterns with open books',.7,.6,1,1,RW([['woodD',0,.6,0,.3,1.2,.3],['woodD',0,1.25,0,.55,.05,.5],[0xe8e2d2,.05,1.3,0,.3,.04,.4]]));
I2('Brass bell stands',.5,.5,1,1,RW([['woodD',0,.6,0,.08,1.2,.08],['brass',0,.03,0,.4,.06,.4],['brass',0,1.3,0,.28,.2,.28]]));
I2('Typewriter desks',1.2,.7,1,1,RW([['woodD',0,.74,0,1.1,.05,.6],['woodD',.5,.37,.25,.06,.74,.06],['woodD',-.5,.37,-.25,.06,.74,.06],['dark',0,.82,0,.36,.12,.3],['white',-.1,.9,0,.2,.04,.2]]));
I2('Suits of armour on plinths',.7,.7,1,1,RW([['trim',0,.2,0,.5,.4,.5],[0x8a8e94,0,.8,0,.3,.7,.2],[0x8a8e94,0,1.3,0,.22,.3,.2],[0x6a6e74,0,1.5,0,.24,.1,.22],[0x8a8e94,.0,.95,.22,.1,.6,.1],[0x8a8e94,0,.95,-.22,.1,.6,.1]]));
I2('Tea carts with tea sets',1,.5,2,1,RW([['woodD',0,.5,0,.9,.05,.45],['woodD',0,.9,0,.9,.05,.45],['brass',.4,.5,.2,.03,1.0,.03],['brass',-.4,.5,-.2,.03,1.0,.03],['cream',0,1.0,.0,.25,.14,.2],[0xe8e2d2,.25,.96,.1,.1,.06,.1]]));
I2('Brass samovar tea stations',.7,.6,1,1,RW([['woodD',0,.35,0,.6,.7,.5],['brass',0,.9,0,.28,.4,.28],['brass',0,1.15,0,.2,.1,.2],['brass',.17,.9,0,.1,.04,.04]]));
I2('Fruit bowl tables',.8,.8,1,1,RW([['woodL',0,.5,0,.7,.05,.7],['woodL',0,.25,0,.1,.5,.1],[0xb08a50,0,.58,0,.3,.1,.3],[0xc03020,.06,.68,0,.1,.1,.1],[0xd09a20,-.08,.68,.05,.1,.1,.1]]));
I2('Little free library boxes',.6,.5,1,1,RW([['woodD',0,.55,0,.14,1.1,.14],['woodL',0,1.25,0,.5,.45,.4],[0x2a6a8a,0,1.55,0,.6,.06,.5],[0x7a1f2a,.21,1.2,0,.02,.3,.3]]));
I2('Phone charging tables',.9,.7,2,1,RW([['woodD',0,.7,0,.8,.05,.5],['woodD',0,.35,0,.08,.7,.08],['dark',0,.74,0,.5,.02,.3],[0x4ad06a,.1,.75,.1,.04,.02,.04]]));
I2('Two-seat velvet sofas',1.8,.9,2,1,RW([[0x2f5b45,0,.25,0,1.7,.5,.8],[0x2f5b45,-.38,.7,0,.14,.9,1.7],[0x244a39,0,.55,0,1.5,.14,.6],['brass',0,.03,.8,.1,.06,.1],['brass',0,.03,-.8,.1,.06,.1]]));
I2('Leather ottomans',.7,.7,2,1,RW([[0x5a3a22,0,.2,0,.6,.4,.6],['brass',0,.42,0,.62,.02,.62]]));
I2('Ivy plant stands',.6,.6,2,1,RW([['woodD',0,.5,0,.4,.05,.4],['woodD',0,.25,0,.05,.5,.05],[0x7a4a2a,0,.62,0,.3,.2,.3],[0x2e8a46,0,.9,0,.4,.3,.4],[0x2e8a46,.2,.5,0,.05,.4,.05]]));
I2('Trophy cabinets',1,.5,1,1,RW([['woodD',0,.9,0,.9,1.8,.4],[0x9ed0ff,.18,1.0,0,.04,1.4,.8],['brass',0,.7,0,.2,.2,.2],['brass',.2,1.2,.2,.14,.3,.1],['brass',-.1,1.2,-.2,.14,.3,.1]]));
I2('Aisle lamp posts',.5,.5,3,1,(f,s)=>{LBi(f,s,[['dark',0,1.1,0,.07,2.2,.07],['dark',0,.05,0,.3,.1,.3],['brass',0,2.25,0,.34,.06,.34],[0xffe0a0,0,2.4,0,.26,.26,.26]]);LPi(f,s,1.4,1.4,GLS(GLOWT,{opacity:.5}),0,2.4,0)});
I2('Brass waste bins',.5,.5,3,1,RW([['brass',0,.25,0,.36,.5,.36],['dark',0,.51,0,.3,.02,.3]]));
I2('Recycling bins',.5,.5,2,1,RW([[0x2a6a8a,0,.3,0,.4,.6,.4],['white',0,.61,0,.44,.03,.44]]));
I2('Drinking fountains',.6,.5,1,1,RW([['trim',0,.45,0,.4,.9,.3],['brass',.12,.95,0,.1,.06,.1],['white',0,.92,0,.44,.04,.34]]));
I2('A-frame notice boards',.9,.5,2,1,RW([['woodD',0,.5,.35,.04,1.0,.06],['woodD',0,.5,-.35,.04,1.0,.06],[0x22302a,.04,.6,0,.03,.8,.7]]));
I2('Entrance floor mats',1.2,.8,2,1,(f,s)=>{LPi(f,s,1.2,.8,basic({color:0x3a2412}),0,.02,0,true);LBi(f,s,[['brass',0,.024,0,1.25,.006,.85]])});
/* ---- wall pieces ---- */
const FRM=(name,w,h,y,tex,n=2)=>I2(name,w,.2,n,0,WALLFR(w,h,tex,y));
FRM('Framed butterfly cases',.8,.6,1.9,()=>canvasTex(128,96,(g,w,h)=>{g.fillStyle='#e8dcc0';g.fillRect(0,0,w,h);const C=['#d9531e','#2e86c1','#8e44ad','#27ae60'];for(let i=0;i<6;i++){g.fillStyle=C[i%4];const x=14+(i%3)*38,y=16+Math.floor(i/3)*40;g.fillRect(x,y,14,10);g.fillRect(x+14,y,14,10);g.fillStyle='#222';g.fillRect(x+12,y-2,4,16)}}));
FRM('Framed star charts',1,.8,3.2,()=>canvasTex(160,128,(g,w,h)=>{g.fillStyle='#0e1a2e';g.fillRect(0,0,w,h);g.fillStyle='#ffe9a0';const r=rng(3);for(let i=0;i<60;i++)g.fillRect(r()*w,r()*h,2,2);g.strokeStyle='#c9a24a';g.beginPath();g.moveTo(30,90);g.lineTo(70,50);g.lineTo(110,70);g.lineTo(130,30);g.stroke()}));
FRM('Vintage travel posters',.8,1.1,3.0,()=>txs('VISIT|HOLLOWBROOK|since 1923',160,220,'#2a4a6a','#ecd18c',24));
FRM('Framed botanical prints',.7,.9,2.6,()=>canvasTex(120,150,(g,w,h)=>{g.fillStyle='#efe8d4';g.fillRect(0,0,w,h);g.fillStyle='#2e7a3e';g.fillRect(58,40,4,90);for(let i=0;i<5;i++){g.fillRect(40+i*6,50+i*14,20,6);g.fillRect(62,60+i*14,20,6)}g.fillStyle='#c0392b';g.fillRect(52,24,16,16)}),3);
FRM('Corkboards with notes',1.2,.8,2.4,()=>canvasTex(160,110,(g,w,h)=>{g.fillStyle='#b88a4a';g.fillRect(0,0,w,h);const C=['#fff7a8','#ffd0d0','#d0f0ff','#e8ffd0'],r=rng(8);for(let i=0;i<9;i++){g.fillStyle=C[i%4];g.fillRect(10+(i%3)*50,10+Math.floor(i/3)*32,38,26)}}));
FRM('Poetry corner boards',1,.7,2.3,()=>txs('POETRY|CORNER',160,112,'#1d3a2e','#ecd18c',30));
FRM('Portrait of Tammy, Head Librarian',.7,.9,2.8,()=>TAMMY,1);
FRM('Founders plaques',.9,.5,1.6,()=>txs('FOUNDED|1923',144,80,'#1a1410','#d9b45f',24),1);
FRM('Framed antique library cards',.6,.4,2.0,()=>txs('DUE|DATE',96,64,'#e8dcc0','#2a1d12',18),2);
FRM('Wall calendars',.5,.7,1.9,()=>txs('DEC|2026',80,112,'#f2ecd8','#7a1f2a',22),1);
FRM('Brass barometers',.5,.5,2.2,()=>txs('FAIR|CHANGE|STORM',80,80,'#e8dcc0','#2a1d12',14),1);
FRM('Framed dinosaur sketches',.8,.6,2.8,()=>canvasTex(128,96,(g,w,h)=>{g.fillStyle='#efe8d4';g.fillRect(0,0,w,h);g.fillStyle='#4a3a22';g.fillRect(20,50,70,20);g.fillRect(80,30,12,30);g.fillRect(86,26,22,10);g.fillRect(24,70,8,20);g.fillRect(60,70,8,20);g.fillRect(8,54,16,6)}));
FRM('Reading challenge chart boards',1.1,.8,2.2,()=>txs('READING|CHALLENGE|10 books',176,112,'#2f5b45','#ecd18c',22),1);
FRM('Staff picks boards',1,.7,2.1,()=>txs('STAFF|PICKS',160,112,'#7a1f2a','#ecd18c',30),1);
FRM('Room nameplates',.8,.25,2.7,()=>txs('READING ROOM',160,50,'#1a1410','#d9b45f',18),2);
FRM('Continent maps in frames',.9,.6,3.0,()=>MAPT2,3);
FRM('Constellation maps in frames',.9,.7,3.4,()=>canvasTex(128,96,(g,w,h)=>{g.fillStyle='#10223a';g.fillRect(0,0,w,h);g.fillStyle='#fff';const r=rng(11);for(let i=0;i<40;i++)g.fillRect(r()*w,r()*h,2,2);g.strokeStyle='#6a8ad0';g.beginPath();g.moveTo(20,70);g.lineTo(50,40);g.lineTo(80,56);g.lineTo(110,24);g.stroke()}),2);
I2('Pennant flags on the walls',1.4,.2,3,0,(f,s)=>{[0x7a1f2a,0x1d3a52,0x2f5b45,0xc9a24a].forEach((c,k)=>LBi(f,s,[[c,.1,3.2-k*.02,(k-1.5)*.34,.03,.5,.28]]))});
I2('Ceramic wall shelves',1.2,.3,2,0,(f,s)=>{LBi(f,s,[['woodD',.14,2.3,0,.25,.04,1.1]]);[0x2a4a8a,0xe8e2d2,0x7a4a2a,0x2f5b45].forEach((c,k)=>LBi(f,s,[[c,.14,2.45,(k-1.5)*.26,.12,.22,.12]]))});
I2('Swing-arm wall reading lights',.4,.4,3,0,(f,s)=>{LBi(f,s,[['brass',.08,2.4,0,.04,.04,.04],['brass',.3,2.4,0,.4,.03,.03],[0x2f5b45,.5,2.34,0,.22,.12,.22]]);LPi(f,s,.9,.9,GLS(GLOWT,{opacity:.4}),.5,2.3,0)});
I2('Scarf and coat hooks',.8,.2,1,0,(f,s)=>{for(let k=0;k<5;k++)LBi(f,s,[['brass',.1,1.7,(k-2)*.16,.08,.04,.04]]);LBi(f,s,[[0x7a1f2a,.1,1.4,-.16,.05,.5,.1]])});
I2('World time clocks',1.6,.2,1,0,(f,s)=>{['LON','NYC','TYO','SYD'].forEach((c,k)=>LPi(f,s,.34,.34,basic({map:txs(c,64,64,'#f2ecd8','#2a1d12',16)}),.1,3.0,(k-1.5)*.4))});
I2('Wall thermometers',.3,.2,1,0,(f,s)=>{LBi(f,s,[['woodD',.08,1.8,0,.03,.6,.1],[0xc02030,.1,1.7,0,.03,.3,.04]])});
I2('Hanging brass compasses',.4,.2,1,0,(f,s)=>{LBi(f,s,[['brass',.08,2.6,0,.04,.3,.3],['dark',.09,2.6,0,.04,.24,.24]])});
const H0=f=>spHeight(f),RW2=RW;
I2('Floor-standing globe lamps',.6,.6,2,1,(f,s)=>{LBi(f,s,[['brass',0,.7,0,.04,1.4,.04],['brass',0,.03,0,.4,.06,.4],[0xffe8b0,0,1.55,0,.4,.4,.4]]);LPi(f,s,1.2,1.2,GLS(GLOWT,{opacity:.45}),0,1.55,0)});
I2('Bronze reading-bear statues',.8,.8,1,1,RW2([[ 'trim',0,.2,0,.7,.4,.7],[0x6a4a22,0,.65,0,.4,.5,.4],[0x6a4a22,0,1.05,0,.28,.28,.28],[0xe8e2d2,.14,.7,0,.04,.2,.4]]));
I2('Wooden crates of donated books',.9,.7,3,1,RW2([['woodL',0,.25,0,.8,.5,.6],[0x7a1f2a,0,.55,.1,.6,.1,.3],[0x1d3a52,0,.62,-.1,.5,.1,.3]]));
I2('Stacks of books on the floor',.5,.5,3,1,RW2([[0x7a1f2a,0,.06,0,.4,.1,.3],[0x1d3a52,.02,.16,0,.36,.1,.28],[0x2f5b45,-.02,.26,0,.32,.1,.26],[0xc9a24a,0,.36,0,.28,.1,.22]]));
I2('Kids reading tents',1.6,1.6,1,1,(f,s)=>{LBi(f,s,[[0xc0402a,0,.7,0,1.4,.08,1.4],[0x2a6a9a,.5,.45,0,.04,.9,1.4],[0x2a6a9a,-.5,.45,0,.04,.9,1.4],[0xe8dcc0,0,.04,0,1.3,.04,1.3],[0xc9a24a,0,.3,0,.4,.1,.4]])});
I2('Brass fire hose cabinets',.8,.3,1,0,(f,s)=>{LBi(f,s,[[0xb02020,.15,1.3,0,.25,.8,.6],[0x9ed0ff,.29,1.3,0,.02,.6,.45],['brass',.17,1.75,0,.28,.04,.64]])});
I2('Glowing exit signs along the walls',.7,.2,3,0,(f,s)=>{LPi(f,s,.7,.24,GLS(txs('EXIT',128,48,'#003a14','#7aff9a',28),{opacity:.95}),.1,3.2,0)});
I2('Dark timber shutters by the windows',1.0,.2,2,0,(f,s)=>{LBi(f,s,[[0x3a2a1a,.1,3.0,-.5,.06,2.2,.4],[0x3a2a1a,.1,3.0,.5,.06,2.2,.4]])});
I2('Delicate cobwebs in the high corners',.4,.4,2,0,(f,s)=>{LPi(f,s,.9,.9,basic({map:txs('',32,32,'rgba(0,0,0,0)','rgba(255,255,255,.3)',10),transparent:true,opacity:.25}),.05,H0(f)-.8,0)});
I2('Brass ceiling-hung double clocks',.5,.5,2,1,(f,s)=>{const H=H0(f);LBi(f,s,[['brass',0,H-.8,0,.03,1.6,.03],['brass',0,H-1.7,0,.6,.5,.12]]);LPi(f,s,.5,.4,basic({map:txs('XII',64,48,'#f2ecd8','#2a1d12',20)}),.07,H-1.7,0);LPi(f,s,.5,.4,basic({map:txs('XII',64,48,'#f2ecd8','#2a1d12',20)}),-.07,H-1.7,0)});
I2('Green-shaded hanging reading lamps',.5,.5,3,1,(f,s)=>{const H=H0(f);LBi(f,s,[['brass',0,H-.9,0,.02,1.8,.02],[0x2f5b45,0,H-1.9,0,.5,.2,.5],[0xffe0a0,0,H-2.02,0,.3,.04,.3]]);LPi(f,s,1.3,1.3,GLS(GLOWT,{opacity:.4}),0,H-2.05,0)});
I2('Brass rail-hung ladders for the high shelves',.9,.3,1,0,(f,s)=>{const H=H0(f);LBi(f,s,[['brass',.1,H-1.5,0,.04,.04,2.4],['woodD',.14,H*.5,-.3,.05,H-2.0,.05],['woodD',.14,H*.5,.3,.05,H-2.0,.05]])});
/* place everything */
ITEMS2.forEach(it=>{towerFlors.forEach(i=>{const f=FLR[i];let sd=i*97;for(const ch of it.name)sd=(sd*31+ch.charCodeAt(0))%1000003;const Rg=rng(sd);for(let w=0;w<6;w++)Rg();
 for(let k=0;k<it.n;k++){const s=wallSpot(f,it.w,it.d,Rg,FREE2.has(it.name));if(!s)break;try{it.fn(f,s)}catch(e){(window.__ERR2=window.__ERR2||[]).push(it.name+': '+e.message);break}V2B[it.name]=(V2B[it.name]||0)+1}})});
Object.keys(V2B).forEach(n=>F4(n));
/* ---- animated and atmospheric, per floor ---- */
towerFlors.forEach(i=>{const f=FLR[i],H=spHeight(f),dark=(i===4||i===5),TW=TWF[i],Rg=rng(i*7+3),B=(m,x,y,z,sx,sy,sz)=>f.box(m,x,y,z,sx,sy,sz,0);
 const ok=(x,z,r)=>!(Math.abs(x-TW.x)<4.4+r&&Math.abs(z-TW.z)<4.4+r)&&!(x>20.5-r&&z>11-r);
 const addM=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);f.g.add(m);return m};
 /* hanging paper lanterns */
 for(let x=-24;x<=24;x+=4){if(!ok(x,-19.5,.5))continue;B('brass',x,H-.9,-19.5,.01,1.6,.01);B([0xffe0a0,0xffb0a0,0xa0e0ff][(Math.abs(x)/4|0)%3],x,H-1.8,-19.5,.35,.45,.35)}F4('Strings of hanging paper lanterns');
 for(let x=-26;x<=26;x+=2){if(!ok(x,-21.6,.3))continue;B(0x2e8a46,x,H-.95,-21.6,.5,.12,.3);B(0x2e8a46,x+.2,H-1.2+((x|0)%3)*.1,-21.6,.04,.5,.3)}F4('Trailing ivy along the north cove');
 for(let x=-26;x<=26;x+=2){if(!ok(x,21.6,.3))continue;B(0x2e8a46,x,H-.95,21.6,.5,.12,.3);B(0x2e8a46,x+.2,H-1.2+((x|0)%3)*.1,21.6,.04,.5,.3)}F4('Trailing ivy along the south cove');
 /* orrery */
 if(ok(-24,-16,3)){const g=new THREE.Group();g.position.set(-24,1.6,-16);B('trim',-24,.5,-16,.8,1.0,.8);B('brass',-24,1.02,-16,.9,.04,.9);const sun=new THREE.Mesh(new THREE.BoxGeometry(.2,.2,.2),MAT.led);g.add(sun);[[.4,0x2a6a9a],[.65,0xc0402a],[.9,0xc9a24a]].forEach(([r,c],k)=>{const pv=new THREE.Group(),pl=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,.1),basic({color:c}));pl.position.x=r;pv.add(pl);const ring=new THREE.Mesh(new THREE.BoxGeometry(r*2,.01,r*2),basic({color:0x6a5a3a,transparent:true,opacity:.2}));g.add(ring);pv.userData.sp=1.2/(k+1);g.add(pv)});f.g.add(g);f.upd.push((dt)=>{g.children.forEach(c=>{if(c.userData.sp)c.rotation.y+=dt*c.userData.sp})});F4('Orrery with turning planets')}
 /* aquarium */
 if(ok(24,-16,3)){B('woodD',24,.4,-16,1.8,.8,.7);B(0x2a6a9a,24,1.1,-16,1.6,.7,.5);B('brass',24,1.48,-16,1.7,.04,.6);const fish=[];for(let k=0;k<5;k++){const m=addM(new THREE.BoxGeometry(.14,.07,.04),basic({color:[0xff8a30,0xffd030,0xff5050][k%3]}),24,1.1,-16);m.userData.p=k*1.3;fish.push(m)}f.upd.push((dt,t)=>{fish.forEach(m=>{const p=t*.6+m.userData.p;m.position.set(24+Math.sin(p)*.65,1.1+Math.sin(p*2)*.16,-16+Math.cos(p*.7)*.15);m.rotation.y=Math.cos(p)>0?0:Math.PI})});F4('Aquarium with swimming fish')}
 /* planet mobile */
 if(!dark)[[-12,4],[12,-12]].forEach(([x,z])=>{if(!ok(x,z,1.5))return;const g=new THREE.Group();g.position.set(x,H-2.2,z);B('brass',x,H-1.1,z,.02,2.2,.02);[0xc0402a,0x2a6a9a,0xc9a24a,0x7a5aa0].forEach((c,k)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.2,.2,.2),basic({color:c}));m.position.set(Math.cos(k*1.57)*.6,-k*.1,Math.sin(k*1.57)*.6);g.add(m)});f.g.add(g);f.upd.push(dt=>{g.rotation.y+=dt*.4})});
 if(!dark)F4('Planet mobiles turning overhead');
 /* floating books */
 const bk=[];if(!dark)for(let k=0;k<7;k++){const m=addM(new THREE.BoxGeometry(.22,.04,.16),basic({color:[0x7a1f2a,0x1d3a52,0x2f5b45,0xc9a24a][k%4]}),0,H-2.4,0);m.userData.p=k*.9;m.userData.r=3+k*.35;bk.push(m)}
 if(bk.length){f.upd.push((dt,t)=>{bk.forEach(m=>{const a=t*.25+m.userData.p;m.position.set(Math.cos(a)*m.userData.r*2.4,H-2.6+Math.sin(a*2)*.2,Math.sin(a)*m.userData.r);m.rotation.set(0,a,Math.sin(a*3)*.3)})});F4('Books floating in slow orbit near the ceiling')}
 /* butterflies */
 const bf=[];if(!dark)for(let k=0;k<6;k++){const m=addM(new THREE.BoxGeometry(.1,.01,.08),basic({color:[0xff9a30,0x5ab0ff,0xff6aa0][k%3]}),0,2,0);m.userData.p=k*1.7;bf.push(m)}
 if(bf.length){f.upd.push((dt,t)=>{bf.forEach(m=>{const a=t*.4+m.userData.p;m.position.set(Math.cos(a)*11+Math.sin(a*3)*2,2+Math.sin(a*1.7)*.6,Math.sin(a*.8)*8);m.rotation.set(Math.sin(t*14+m.userData.p)*.8,0,0)})});F4('Butterflies fluttering through the hall')}
 /* fireflies */
 const ff=[];if(dark)for(let k=0;k<30;k++){const m=addM(new THREE.PlaneGeometry(.1,.1),GLS(GLOWT,{opacity:.9}),(Rg()-.5)*50,.8+Rg()*2.5,(Rg()-.5)*30);m.userData.p=Rg()*6;ff.push(m)}
 if(ff.length){f.upd.push((dt,t)=>{ff.forEach(m=>{const k=.5+.5*Math.sin(t*1.6+m.userData.p);m.scale.set(k+.2,k+.2,1);m.rotation.y=P.yaw;m.position.y+=Math.sin(t+m.userData.p)*dt*.1})});F4('Fireflies glowing in the dark halls')}
 /* ceiling stars + cove cycle on dark floors */
 if(dark){for(let k=0;k<90;k++)f.plane(.08,.08,basic({color:0xffe9a0}),(Rg()-.5)*56,H-.06,(Rg()-.5)*40,0,Math.PI/2);F4('Painted ceiling stars in the dark halls');
  const led=[[0,-21.8,60,.1],[0,21.8,60,.1]].map(([x,z,a,b])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(a,.08,b),basic({color:0xff80c0}));m.position.set(x,H-.4,z);f.g.add(m);return m});f.upd.push((dt,t)=>{led.forEach(m=>m.material.color.setHSL((t*.05)%1,.8,.6))});F4('Colour-cycling LED cove on the dark floors')}
 /* sweeping beams */
 if(!dark){const bm=[];[[-16,-6],[16,6]].forEach(([x,z])=>{if(!ok(x,z,1.5))return;const m=addM(new THREE.PlaneGeometry(1.2,7),GLS(SHAFT,{opacity:.3}),x,H-3.5,z);bm.push(m)});if(bm.length){f.upd.push((dt,t)=>{bm.forEach((m,k)=>{m.rotation.y+=dt*.3;m.rotation.z=Math.sin(t*.5+k)*.2})});F4('Slow sweeping spotlight beams')}}
 /* neon quiet sign */
 f.plane(1.6,.5,GLS(canvasTex(256,80,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.strokeStyle='#ff4a8a';g.lineWidth=5;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#ff4a8a';g.font='800 40px Figtree,Arial';g.textAlign='center';g.fillText('QUIET',w/2,54)}),{opacity:.95}),0,H*.45,-21.9,0);F4('Glowing neon QUIET sign on the north wall');
 /* window dressing */
 if(!dark){for(let u=-22;u<=22;u+=9){const x=u;if(!ok(x,-21.9,1.8))continue;const y=H*.52;B(0x7a1f2a,x-1.9,y,-21.7,.5,3.6,.12);B(0x7a1f2a,x+1.9,y,-21.7,.5,3.6,.12);B('brass',x,y+1.95,-21.7,4.4,.05,.05);B(0x7a1f2a,x,y+1.75,-21.7,4.2,.3,.1);B('woodD',x,y-1.75,-21.4,3.4,.12,.4);B(0x2e8a46,x,y-1.62,-21.4,3.2,.14,.3);B([0xe05a8a,0xf0c030][(u/9|0)&1],x,y-1.5,-21.4,2.6,.1,.2)}
  F4('Velvet curtains beside the north windows');F4('Curtain valances above the windows');F4('Brass curtain rods');F4('Window flower boxes with blooms');F4('Wooden sills under the flower boxes')}
 /* floor ornaments */
 PL=(w,h,m,x,y,z,ry,rx)=>f.plane(w,h,m,x,y,z,ry||0,rx||0);
 PL(2.6,2.6,basic({map:MOSA}),0,.026,10,0,-Math.PI/2);F4('Floor mosaic medallion by the main desk');
 PL(2,2,basic({map:PERS}),-20,.03,0,0,-Math.PI/2);PL(2,2,basic({map:PERS}),20,.03,-14,0,-Math.PI/2);F4('Persian-style patterned rugs');
 [[-26,-18],[26,-18],[-26,18]].forEach(([x,z])=>{if(ok(x,z,1))PL(2,2,basic({map:STARS,transparent:true}),x,.03,z,0,-Math.PI/2)});F4('Brass star inlays in the floor corners');
 const nm=FLBL(i);PL(2,2,basic({map:canvasTex(128,128,(g,w,h)=>{g.fillStyle='rgba(0,0,0,0)';g.clearRect(0,0,w,h);g.fillStyle='#d9b45f';g.font='800 90px Figtree,Arial';g.textAlign='center';g.fillText(nm,w/2,96)}),transparent:true}),-8,.03,-4,0,-Math.PI/2);F4('Giant floor-number inlay on the floor');
 [[-26,-18],[26,18]].forEach(([x,z])=>{B('trim',x,.02,z,3,.02,3);B('brass',x,.03,z,2.6,.01,.05);B('brass',x,.03,z,.05,.01,2.6)});F4('Marble corner accents with brass crosses');
 for(let x=-24;x<=24;x+=12)for(let z=-8;z<=6;z+=14){if(!ok(x,z,2.2))continue;f.plane(3,3,GLS(GLOWT,{opacity:.35}),x,.04,z,0,-Math.PI/2)}F4('Pools of warm light on the floor under the chandeliers');
 for(let z=-18;z<=18;z+=4){if(!ok(0,z,1))continue;B('led',-.9,.02,z,.04,.01,1.2);B('led',.9,.02,z,.04,.01,1.2)}F4('LED guide strips along the main aisle');
 [-21,-7,7,21].forEach(x=>[-8,6].forEach(z=>{if(!ok(x,z,2.2))return;B('brass',x,H-2.2,z,1.9,.05,1.9);B('led',x,H-2.0,z,1.0,.05,1.0)}));F4('Second tier on every chandelier');
 for(let x=-20;x<=20;x+=8){if(!ok(x,-19,.5))continue;B(0xc9a24a,x,H-1.65,-19.5,.04,.2,.04)}F4('Gold tassels hanging from the lanterns line');
 for(let x=-26;x<=26;x+=6){if(!ok(x,0,.5))continue;f.plane(.5,.5,basic({map:STARS,transparent:true}),x,H-.3,-21.8,0)}F4('Gold stars strung along the north wall');
 [[-27,0],[27,0]].forEach(([x,z])=>{B('dark',x,H-1.5,z,.06,.6,1.2);for(let k=-2;k<=2;k++)B('brass',x,H-1.5,z+k*.2,.08,.5,.02)});F4('Iron vent grilles high on the side walls');
 for(let x=-26;x<=26;x+=4){if(ok(x,-21.9,.3))B('led',x,.12,-21.9,2,.03,.03)}F4('Warm skirting glow along the north wall');
 f.flush&&0});
/* ---- extra: pictures of the building around every chandelier, tied to what is built ---- */
towerFlors.forEach(i=>{const f=FLR[i],H=spHeight(f);for(let x=-26;x<=26;x+=3){f.box('brass',x,H-.6,21.9,.03,.3,.03,0);f.box(0xc02030,x,H-.8,21.9,.2,.3,.02,0);f.box(0xf0f0e0,x+1.5,H-.8,21.9,.2,.3,.02,0)}});
F4('Red and white bunting along the south wall');
towerFlors.forEach(i=>{const f=FLR[i],H=spHeight(f),TW=TWF[i];
 [[0,-21.9,60,.05],[0,21.9,60,.05],[-29.9,0,.05,44],[29.9,0,.05,44]].forEach(([x,z,a,b])=>{f.box('brass',x,H-.12,z,a,.05,b,0);f.box(0x1d3a52,x,H-.2,z,a,.08,b,0)});
 [[0,-21.85,60,.04],[0,21.85,60,.04]].forEach(([x,z,a,b])=>f.box(0x5aa8ff,x,H-.6,z,a,.03,b,0));
 for(let z=-18;z<=18;z+=3){if(Math.abs(TW.x)<2&&Math.abs(TW.z-z)<5)continue;f.box('brass',0,.03,z,.22,.01,.22,0);f.box('dark',0,.028,z,.34,.008,.34,0)}});
F4('Navy and gold painted ceiling border');F4('Cool blue night-light strips under the cove');F4('Brass diamond studs down the main aisle');
