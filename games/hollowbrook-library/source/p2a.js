/* ================= PART 2A: FLOORS, ELEVATOR, NPCs ================= */
const Mcache={},MC=c=>Mcache[c]||(Mcache[c]=lam(c));
const R2=rng(777),TV=new THREE.Vector3();
const FLRS=[-2,-1,1,2,3,4,5,6,7];
const FNAME={'-2':'Sub-basement · Dinosaur Museum','-1':'Basement · Archives','1':'Ground · Textbook Library','2':'Floor 2 · Quiet Study','3':'Floor 3 · Games & Media','4':'Floor 4 · Cinema','5':'Floor 5 · Planetarium','6':'Floor 6 · Fine Art Gallery','7':'Floor 7 · Computer Lab'};
const FSUB={'-2':'50 dinosaurs with skeletons','-1':'Special collections','1':'Stacks, catalog, circulation','2':'Study carrels and group rooms','3':'16 media and console stations','4':'Five short films','5':'Dome shows and the planets','6':'Original generative art','7':'Terminals and 3D printers'};
const FLBL=id=>id<0?'B'+(-id):String(id);
const ENV={'1':[0x1a120c,32,75,.62,.5],'-2':[0x0b0d10,20,70,.5,0],'-1':[0x0f0d0b,16,60,.4,0],'2':[0x1d1810,30,80,.6,.1],'3':[0x0d0a14,26,70,.5,0],'4':[0x050205,18,50,.2,0],'5':[0x02030a,18,60,.22,0],'6':[0xece6d8,40,90,.85,.2],'7':[0xdfe3e8,40,90,.8,0]};
function setEnv(id){const e=ENV[id]||ENV[1];scene.background.setHex(e[0]);scene.fog.color.setHex(e[0]);scene.fog.near=e[1];scene.fog.far=e[2];hemi.intensity=e[3];sun.intensity=e[4]}

function mkFloor(id,name,o={}){
  const g=o.group||new THREE.Group();if(!o.group){g.visible=false;scene.add(g)}
  const f={id,name,g,o,bat:new Map(),doors:[],col:COLS[id]||(COLS[id]=[]),px:PROXS[id]||(PROXS[id]=[]),upd:[],gy:o.gy||null};
  FLR[id]=f;
  f.add=x=>(g.add(x),x);
  f.box=(m,x,y,z,sx,sy,sz,ry=0)=>{const k=typeof m==='string'?MAT[m]:MC(m);let a=f.bat.get(k);if(!a)f.bat.set(k,a=[]);a.push([x,y,z,sx,sy,sz,ry])};
  f.colBox=(x,z,sx,sz)=>f.col.push([x-sx/2,x+sx/2,z-sz/2,z+sz/2]);
  f.proxy=(type,x,y,z,sx,sy,sz,d)=>{const m=new THREE.Mesh(geo1,proxMat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.userData=Object.assign({type},d||{});g.add(m);f.px.push(m);return m};
  f.plane=(w,h,mat,x,y,z,ry=0,rx=0)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=ry;m.rotation.x=rx;g.add(m);return m};
  f.light=(x,y,z,c=0xffe0b0,i=.6,d=18)=>{const l=new THREE.PointLight(c,i,d,1.6);l.position.set(x,y,z);g.add(l);return l};
  f.sign=(a,b,x,y,z,w,ry=0)=>f.plane(w,w/4,basic({map:signTex(a,b)}),x,y,z,ry);
  f.mesh=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m};
  f.flush=()=>{f.bat.forEach((a,k)=>{const im=new THREE.InstancedMesh(geo1,k,a.length);a.forEach((b,i)=>{V.set(b[0],b[1],b[2]);Q.setFromAxisAngle(UP,b[6]);SV.set(b[3],b[4],b[5]);M4.compose(V,Q,SV);im.setMatrixAt(i,M4)});im.frustumCulled=false;g.add(im)});f.bat.clear()};
  if(o.shell!==false){
    const H=o.H||9,wc=o.wall||0x4a423a,tr=o.trim||0x2a1e15;
    if(!o.noFloor){const fl=f.mesh(new THREE.PlaneGeometry(60,44),new THREE.MeshPhongMaterial({color:o.floor||0x5a4030,shininess:o.shine||25}),0,0,0);fl.rotation.x=-Math.PI/2}
    const ce=f.mesh(new THREE.PlaneGeometry(60,44),MC(o.ceil||0x2b2018),0,H,0);ce.rotation.x=Math.PI/2;
    f.box(wc,0,H/2,-22.1,60.4,H,.2);f.box(wc,0,H/2,22.1,60.4,H,.2);f.box(wc,-30.1,H/2,0,.2,H,44.4);f.box(wc,30.1,H/2,0,.2,H,44.4);
    f.box(tr,0,.5,-21.95,60,1,.1);f.box(tr,0,.5,21.95,60,1,.1);f.box(tr,-29.95,.5,0,.1,1,44);f.box(tr,29.95,.5,0,.1,1,44);
    (o.lights||[]).forEach(a=>f.light(...a));
    buildElevator(f);
  }
  return f}

function buildElevator(f){
  f.box('trim',28.4,1.5,16.3,3.5,3,.14);f.box('trim',28.4,1.5,19.2,3.5,3,.14);f.box('trim',29.75,1.5,17.75,.12,3,2.9);
  f.box('dark',28.4,3.05,17.75,3.5,.1,3);f.box('white',28.4,.03,17.75,3.3,.06,2.9);
  f.box('brass',26.72,1.6,16.3,.22,3.2,.22);f.box('brass',26.72,1.6,19.2,.22,3.2,.22);f.box('brass',26.72,3.25,17.75,.26,.2,3.1);
  f.colBox(28.4,16.3,3.5,.2);f.colBox(28.4,19.2,3.5,.2);f.colBox(29.8,17.75,.2,3);
  const dm=new THREE.MeshPhongMaterial({color:0xb9bcc2,shininess:70,specular:0x888888});
  [0,1].forEach(i=>{const d=new THREE.Mesh(geo1,dm);d.scale.set(.07,3.05,1.45);d.position.set(26.75,1.52,17.75+(i?.73:-.73));f.g.add(d);f.doors.push(d)});
  f.plane(1.9,.48,basic({map:signTex('FLOOR '+FLBL(f.id),'')}),26.6,3.62,17.75,-Math.PI/2);
  f.box('dark',26.5,1.3,15.95,.1,.4,.3);f.proxy('elev',26.5,1.3,15.95,.5,.7,.5);
  f.box('dark',29.65,1.3,18.55,.08,.5,.3);f.proxy('elev',29.55,1.3,18.55,.4,.7,.5);
  f.light(28.4,2.7,17.75,0xffe8c8,.45,6);
}

/* ---------- NPCs ---------- */
const NN=['Ava','Ben','Chloe','Dev','Elena','Finn','Grace','Hugo','Iris','Jonah','Kira','Leo','Maya','Noah','Opal','Pablo','Quinn','Rosa','Sam','Tess','Uma','Vic','Wren','Yusuf','Zoe','Arlo','Bea','Cyrus','Dani','Esme'];
const NPCS=[];
function addNPC(f,x,z,o={}){
  const p=makePerson({skin:pick(R2,[0xf0c8a0,0x8d5524,0xc68642,0xe0ac69,0x5c3a21,0xffdbac]),shirt:pick(R2,[0x3f6fa8,0xe0b13d,0x5a8a5a,0xb04a3a,0xdddddd,0x7a5ab0,0x2f8f8f,0xc9739a]),pants:pick(R2,[0x2a2a2a,0x3a3f55,0x2e2e38,0x34495e,0x4a3a2a]),hair:pick(R2,[0x2b1a10,0x111111,0x6b3e1e,0x8a5a2a,0x1a1a1a,0xb8a37a]),bun:R2()<.3,glasses:R2()<.35});
  const y0=o.seat?(o.y||0)-.42:(o.y||0);
  p.g.position.set(x,y0,z);p.g.rotation.y=o.yaw||0;f.g.add(p.g);
  if(o.seat)p.legL.rotation.x=p.legR.rotation.x=-Math.PI/2;
  const n={p,f:f.id,x,z,y0,yaw0:o.yaw||0,seat:!!o.seat,ph:R2()*6,name:pick(R2,NN),book:pick(R2,works),an:null};
  NPCS.push(n);f.proxy('npc',x,(o.y||0)+(o.seat?.75:.95),z,.8,o.seat?1.5:1.9,.8,{n:NPCS.length-1});return n}
function npcAnim(n,dt,t){const p=n.p,base=n.seat?-1.05:0;
  p.head.rotation.y=Math.sin(t*.4+n.ph)*.15;p.head.rotation.x=(n.seat?.3:0)+Math.sin(t*.7+n.ph)*.04;
  p.armL.rotation.x=base;p.armR.rotation.x=base;p.armL.rotation.z=0;p.armR.rotation.z=0;
  if(n.an){const a=n.an,s=(a.t+=dt);
    if(a.k==='wave'){p.armR.rotation.x=-2.6;p.armR.rotation.z=Math.sin(s*10)*.4}
    else if(a.k==='nod')p.head.rotation.x=.25+Math.sin(s*9)*.2;
    else if(a.k==='shrug'){p.armL.rotation.z=.9;p.armR.rotation.z=-.9;p.armL.rotation.x=p.armR.rotation.x=-.2}
    else if(a.k==='point')p.armR.rotation.x=-1.5;
    else if(a.k==='laugh'){p.g.position.y=n.y0+Math.abs(Math.sin(s*12))*.04;p.head.rotation.x=-.2}
    else if(a.k==='shake'){p.head.rotation.y=Math.sin(s*14)*.5;p.armL.rotation.x=p.armR.rotation.x=-1}
    else if(a.k==='shush'){p.armR.rotation.x=-2.3;p.armR.rotation.z=-.5}
    if(s>1.8){n.an=null;p.g.position.y=n.y0}}}

/* ---------- ELEVATOR RIDE ---------- */
let dOpen=1,dTarget=1;
function goFloor(id){
  if(P.ride||id===P.floor||!FLR[id])return;P.ride=true;if(P.seat)stand();dTarget=0;sfx.beep();
  const steps=Math.abs(FLRS.indexOf(id)-FLRS.indexOf(P.floor)),dur=900+steps*320,fd=$('#fade');
  setTimeout(()=>{fd.style.opacity=1;noiseB(dur/1000+.6,110,.3,.5,'lowpass')},750);
  setTimeout(()=>{FLR[P.floor].g.visible=false;P.floor=id;FLR[id].g.visible=true;setEnv(id);P.x=28.3;P.z=17.75;P.yaw=Math.PI/2;P.pitch=0;dOpen=0;clearGuide()},1250);
  setTimeout(()=>{dTarget=1;fd.style.opacity=0;sfx.chime();toast(FNAME[id],3.5)},1250+dur);
  setTimeout(()=>{P.ride=false},1250+dur+800);
}

/* ---------- NPC DIALOGUE DATA: 50 interaction types x 5 scripts ---------- */
const NPCT=[
['Friendly hello','warm',["Oh, hi! Lovely day to be indoors with a book.","Hello there! I'm only pretending to study.","Hey! Nice to see another human in the stacks.","Hi! Careful, the top shelves hold surprises.","Good to see you. Hollowbrook makes the hours disappear."]],
['Shush','shush',["Shhh! Some of us are reading.","Shhh... voices down, please.","Psst. Quiet! I'm at a good part.","Shh! This is a library, friend.","Shhh! The walls have ears, and they're studying."]],
['Your book','book',["Ooh, “{b}”? The early chapters are the hardest.","“{b}”? I borrowed that last term. The worked examples saved me.","You've got “{b}”. Skim the chapter summaries first.","“{b}”. Solid pick. The margin notes are oddly funny.","Is that “{b}”? The best bits hide in the middle chapters."]],
['Favorite subject','ask',["What kind of books do you enjoy?","Which subject do you read when nobody's watching?","If you could read one subject for a month, which?","Settle a bet: what's the best subject in the building?","Tell me your favorite subject and I'll suggest a title."]],
['Angry: noise','angry',["Could you PLEASE keep it down? I've read this sentence nine times!","Do you mind?! Some of us have exams!","Ugh. Footsteps. Every. Single. Time.","I picked this quiet spot for a reason!","Seriously? Go be loud somewhere else!"]],
['Recommendation','rec',["If you like that, try “{r}”.","Have you seen “{r}”? A hidden gem.","Everyone's borrowing “{r}” this week.","Try “{r}”. It cleared things up for me.","I'd grab “{r}” if I were you."]],
['Gift a book','gift',["I'm done with this one. Take it!","Found an extra copy. It's yours.","I grabbed two by accident. Want one?","This one's been haunting my bag. Here.","Free book, no strings. Don't tell the librarian."]],
['Bad pun','say',["I tried to catch fog yesterday. Mist.","Why did the student bring a ladder? For higher learning.","I'm reading a book about anti-gravity. Impossible to put down.","Books never get cold. They have jackets.","Why did the book join the police? It wanted to go undercover."]],
['Time check','time',["It's about {t}. The wall clock is never wrong.","Almost {t}, I think. Where does the day go?","{t} already? I just sat down.","My watch says {t}. We close at 9 PM.","{t}. Plenty of time for one more chapter."]],
['Study tips','say',["Try 25 minutes of focus, then a 5-minute break. The tables have a timer.","Explain it out loud to an imaginary friend. Quietly.","Do the hardest problem first, while you're fresh.","Rewrite your notes instead of rereading them.","Sleep beats another all-nighter."]],
['Building tour','say',["There are nine levels here, if you count the basements.","Floor 3 has consoles from the 1970s to the 2000s.","The planetarium is on Floor 5. Try the reclining seats.","There's a dinosaur museum below the basement.","Floor 7's lab has a terminal you can type commands into."]],
['Jazz talk','jazz',["This jazz is wonderful. Now playing: “{song}”.","Hear that? “{song}”. Pure study fuel.","I keep track of the songs. This is “{song}”.","Whoever picks the music has taste. “{song}”, nice.","If the music stops, I stop reading. “{song}”."]],
['Share a mint','warm',["Want a mint? Unwrap it quietly.","I'd offer a cookie, but food near books is banned.","Tea is tolerated, I'm told.","I've got an apple. Emergency study fuel.","Here, a cough drop. Library air is dry."]],
['Due date warning','say',["Return books by the due date. Ms. Calloway keeps ledgers.","Loans are 14 days. I learned the hard way.","Check your card now and then. Due dates sneak up.","The return slot by the desk takes anything.","Overdue stacks pile up fast."]],
['Directions','say',["Circulation is front-left; the catalog terminals sit by the reading room.","The stacks run along the back. Aisle signs list call numbers.","The elevator is on the east wall near the entrance.","The return slot is next to the circulation desk.","The notice board by the front doors lists study groups."]],
['Printer rant','angry',["The printer ate my notes again. Typical.","Nothing works when you have a deadline.","I swear the copier has a vendetta.","Out of toner. Always out of toner.","Don't even mention the printer."]],
['Borrow a pen','say',["Got a spare pen? Mine just gave up.","Can I borrow a pencil? I'll return it. Probably.","Do you have a highlighter? Mine's dry.","I forgot my notebook. Of course I did.","Pens vanish in this library. Spooky."]],
['Whispered secret','say',["Psst... the basement archive has an almanac from the 1840s.","Don't tell anyone, but Floor 3 has an Atari 2600.","Between us, the librarian secretly loves jazz.","The gallery paintings are all generated by code, you know.","I heard the museum has fifty skeletons and not one complaint."]],
['Sleepy','say',["Zzz... oh! Sorry, resting my eyes.","Five more minutes of reading. I swear.","This chair is far too comfortable.","I read the same page three times. Send help.","Does coffee count as a study method?"]],
['Fun fact','say',["Fun fact: honey never spoils.","Fun fact: octopuses have three hearts.","Fun fact: a day on Venus is longer than its year.","Fun fact: bananas are berries, strawberries aren't.","Fun fact: the Eiffel Tower grows a little taller in summer."]],
['Your major','say',["What are you studying? I can't decide on mine.","Are you a math person or a words person?","I switched majors twice. Third time's the charm.","Did you pick your subject or did it pick you?","Everyone here studies something fascinating."]],
['Study group','say',["Join our study group? Calculus, Tuesdays at 4.","We need a fourth for Thursday's chemistry session.","Study groups meet at the green-lamp tables.","Want to quiz each other later?","Teaching someone else is the best way to learn."]],
['Compliment','warm',["Nice bag. Very scholarly.","You have the look of someone who finishes chapters.","Love your focus. I'm taking notes on you.","You're a good neighbour. Quiet footsteps.","That's a great choice of aisle."]],
['Rude remark','angry',["Do you always hover like that?","Move along, please. You're casting a shadow on my page.","Some people have no sense of personal space.","Hmph. Tourists.","You again? Honestly."]],
['Ask you to move','angry',["Excuse me, you're blocking my light.","Could you stand somewhere else? I'm trying to read.","Move, please. That's my aisle.","You're in front of the shelf I need.","Out of the way, please. I have a deadline."]],
['Ghost story','say',["They say a night archivist still walks the basement stacks.","Down in the archives, a drawer opens by itself at midnight. Allegedly.","I heard footsteps below the basement once. Probably the dinosaurs.","The lights flicker on Floor 4 when the projector warms up. Probably.","The elevator sometimes dings on empty floors. Spooky."]],
['Dinosaur trivia','say',["T. rex lived closer in time to us than to Stegosaurus.","Triceratops lived near the very end of the age of dinosaurs.","Birds are living dinosaurs, you know.","Spinosaurus may have hunted fish in rivers.","Some hadrosaurs had hollow crests that may have worked like horns."]],
['Movie tip','say',["The cinema on Floor 4 shows five original short films.","Try the rain one on Floor 4. Cozy.","I fell asleep during the neon drive film. In a good way.","The seats on Floor 4 slope down toward the screen.","Popcorn at the cinema counter is free. I checked."]],
['Planetarium','say',["Lie back in the planetarium and watch the sky turn.","The Floor 5 dome shows constellations if you toggle the lines.","I counted the lobby planets. Eight, plus the Sun and the Moon.","Planetarium seats recline. Naps are... tolerated.","Look for Orion in the dome. Three stars in a row."]],
['Retro games','say',["Floor 3 has an NES. I haven't left since.","I beat a level on the SNES station without dying. Once.","Dreamcast fans are the loyal kind.","The Game Boy station has a tiny screen and a big heart.","Whoever stocked the cassettes had great taste."]],
['Tea talk','say',["The café upstairs makes tea. The coffee is a myth.","I run on tea and optimism.","Don't tell Ms. Calloway, but I smuggled a thermos.","Tea tastes better beside a stack of old textbooks.","Study fuel: tea, jazz, and a good lamp."]],
['Ask about your day','say',["How's your day going?","Finding everything you need?","Having a good visit so far?","Any luck with the stacks?","You look like you're on a quest. Am I right?"]],
['Library news','say',["Exam week is coming. Loans get extended to 21 days.","They're adding more terminals to the lab.","The notice board has new study times.","The planetarium schedule changes weekly, supposedly.","Whispers say a new wing of books is on its way."]],
['About the librarian','say',["Ms. Calloway knows every call number by heart.","She's strict but fair. Mostly strict.","I once saw her smile at a returned book.","She can hear a whisper from across the hall.","Ms. Calloway runs this place like a clock."]],
['Reading speed','say',["I read about a chapter an hour. Slow and steady.","Speed reading is overrated. Understanding is the point.","I reread paragraphs a lot. No shame.","Good readers skim first, then dive.","Highlighting too much defeats the purpose."]],
['Footsteps hush','shush',["Shh... your shoes squeak a little.","Shhh. Tiptoe, friend.","Psst. Quiet steps, please.","Shh! The floor is old and loud.","Shhh... walk like a cat."]],
['Philosophy','say',["Do we read books, or do books read us?","A library is a time machine you can walk through.","Every shelf is a conversation across centuries.","Silence is just a very loud idea.","Knowledge is the only thing that grows when shared."]],
['Little poem','say',["Lamp-light pools on pages, still; a quiet tide of words I fill.","Shelves like cliffs and books like gulls; hush, the afternoon grows full.","Paper moths and ink-black seas; I sail the aisles in ones and threes.","Brass and wood and amber hum; somewhere, quietly, jazz has come.","A page, a pause, a turn, a sigh; the whole wide world goes drifting by."]],
['Trivia','say',["Quick trivia: how many hearts does an octopus have? Three!","Trivia: Mars has the largest volcano in the solar system.","Trivia: honey bees dance to give directions.","Trivia: the human brain runs on about 20 watts.","Trivia: Mercury is the smallest planet in the solar system."]],
['Watch my seat','say',["Can you watch my seat? I need a stretch.","Saving this chair. Guard it with your life.","I'll be back in a minute. Don't let anyone take my lamp.","That's my chair, but you can admire it.","Hold my place? I'm grabbing another book."]],
['Wi-Fi rant','angry',["The Wi-Fi dropped again. Perfect timing.","I can't submit my essay because the network hates me.","Wi-Fi: 0 bars. Patience: also 0 bars.","The router must be haunted.","Of course it disconnected right at the deadline."]],
['Floor warning','say',["Careful, the floor near the entrance can be slippery.","Mind the rug by the reading room.","Watch your step near the... oh wait, no stairs. Elevator only.","Someone spilled tea near the tables. Ms. Calloway is not pleased.","Walk, don't run. The floor is polished."]],
['Exam stress','say',["Midterms. I've forgotten how to forget.","I haven't slept since Tuesday. Is it Thursday?","Flashcards. Flashcards everywhere.","Three exams in two days. Wish me luck.","Deep breaths. We've got this."]],
['Compare notes','say',["Want to compare notes on chapter four?","I found a shortcut for the proofs. Want to see?","I made flashcards. They're a mess, but they work.","Mine says one thing, yours says another. Fascinating.","Study buddies make everything easier."]],
['Warm goodbye','warm',["Well, I should get back to reading. Take care!","See you around the stacks!","Happy studying. Don't forget your card.","Nice chat. Come find me again!","Until the next chapter, friend."]],
['Mystery','say',["Have you noticed the third shelf from the left hums at noon?","There's a bookmark in every copy of one title. Find it.","Someone keeps leaving origami cranes in the stacks.","I found a note tucked into a physics book. It said: keep going.","One book in this library has no call number. Allegedly."]],
['Gallery chat','say',["The gallery on Floor 6 is all original, generated on the spot.","I like the paintings with the big color fields. Calming.","Sculpture garden? More like sculpture corner. Still nice.","Art's easier to understand when you stand still.","I can't draw, but I can stare at paintings for hours."]],
['Computer lab','say',["The lab terminal answers to “help”. Try it.","There's a typing test in the lab. My best is embarrassing.","The 3D printers on Floor 7 make tiny bookends.","Servers hum louder than Ms. Calloway shushes.","Type “jazz” in the lab terminal and see."]],
['Weather chat','say',["It's probably raining. It always is when I leave.","Perfect library weather: gray and gentle.","The windows make it look sunny, but I don't trust them.","I like the sound of rain on tall windows.","Weather's irrelevant inside a good book."]],
['Bookmark advice','say',["Don't dog-ear the pages. Ms. Calloway can tell.","A receipt makes a fine bookmark. A banana peel, less so.","I keep sticky notes for bookmarks.","Always bookmark the page where you stop thinking.","My bookmark is a library card. Don't judge."]]
];
let lastNpc=-1,streak=0,pendingQuiet=false,lastCat=[];
function songTitle(){return MUS&&MUS.meta?MUS.meta.title:'something soft in the background'}
function openNpc(i){const n=NPCS[i];n.p.g.rotation.y=Math.atan2(P.x-n.x,P.z-n.z);
  if(lastNpc!==i){streak++;lastNpc=i}if(streak>=4)pendingQuiet=true;
  openPanel('npc',n.name,`<div class="chat" id="chat"></div><div id="xo"></div><div class="opts" id="nopts"><button class="btn" data-o="more">Say something</button><button class="btn" data-o="read">What are you reading?</button><button class="btn" data-o="bye">Goodbye</button></div>`);
  const bub=(side,txt)=>{const d=document.createElement('div');d.className='bub '+side;d.textContent=txt;$('#chat').appendChild(d);$('#pbody').scrollTop=1e6};
  const xo=h=>{$('#xo').innerHTML=h};
  bub('sys',`${n.name} is ${n.seat?'reading':'browsing'} “${n.book.title}”.`);
  const reply=()=>{
    let c;do{c=Math.floor(Math.random()*NPCT.length)}while(lastCat.includes(c));lastCat=[c].concat(lastCat).slice(0,5);
    const [,act,lines]=NPCT[c],si=Math.floor(Math.random()*5);
    const held=P.inv.length?works[B.work[P.inv[P.inv.length-1]]].title:'that book';
    let rw=null,rid=-1;if(act==='rec'){for(let k=0;k<30&&rid<0;k++){rw=pick(Math.random,works);rid=bestCopy(rw)}}
    const txt=lines[si].replace('{b}',held).replace('{t}',fmt(G.min)).replace('{song}',songTitle()).replace('{r}',rw?rw.title:'a good one');
    bub('them',(act==='book'&&!P.inv.length?"You aren't holding a book. What are you reading?":txt));
    n.an={k:act==='angry'?'shake':act==='shush'?'shush':['wave','nod','shrug','point','laugh'][si],t:0};xo('');
    if(act==='shush'){S.shush++;sfx.shush()}
    else if(act==='angry'){S.mad=(S.mad||0)+1;flashAlarm();sfx.beep()}
    else if(act==='warm')S.nice=(S.nice||0)+1;
    else if(act==='gift'){const w=pick(Math.random,works),id=bestCopy(w);if(P.inv.length>=8)bub('sys','Your bag is full, so you politely decline.');else if(id>=0){take(id);bub('sys',`Added to your bag: “${w.title}”`)}}
    else if(act==='rec'&&rid>=0)xo(`<button class="btn pri" id="xg">Guide me to “${esc(rw.title)}”</button>`),$('#xg').onclick=()=>{setGuide(rid);closePanel(true);if(P.floor!==1)toast('Take the elevator to the Ground floor, then follow the green line.',5)};
    else if(act==='jazz')xo('<button class="btn" id="xs">Skip this song</button>'),$('#xs').onclick=()=>{nextSong();xo('')};
    else if(act==='ask'){xo(SUBJ.map((s,k)=>`<button class="chip" data-k="${k}">${esc(s.n)}</button>`).join(''));$('#xo').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=+b.dataset.k,w=pick(Math.random,subjWorks[k]);bub('me',SUBJ[k].n+'!');bub('them',`Great taste. Try “${w.title}”, call number ${w.call}, in ${aisleName(units[B.u[w.copies[0]]])}.`);const id=bestCopy(w);xo(id>=0?`<button class="btn pri" id="xg">Guide me there</button>`:'');if(id>=0)$('#xg').onclick=()=>{setGuide(id);closePanel(true)}}}
  };
  reply();
  $('#nopts').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;const o=b.dataset.o;
    if(o==='more'){bub('me','Say something…');reply()}
    else if(o==='read'){bub('me','What are you reading?');const w=n.book;bub('them',`“${w.title}”, ${ord(w.ed)} edition, by ${w.author}. Call number ${w.call}.`);const id=bestCopy(w);$('#xo').innerHTML=id>=0?'<button class="btn pri" id="xg">Guide me to a copy</button>':'';if(id>=0)$('#xg').onclick=()=>{setGuide(id);closePanel(true)}}
    else{n.p.g.rotation.y=n.yaw0;closePanel(true)}}}
function onPanelClose(k){if(k==='npc'&&pendingQuiet){pendingQuiet=false;streak=0;lastNpc=-1;setTimeout(()=>libVisit('quiet'),1200)}}
function flashAlarm(){const a=$('#alarm');a.style.boxShadow='inset 0 0 120px 30px rgba(232,96,76,.6)';a.style.opacity=.9;setTimeout(()=>a.style.opacity=0,500)}

/* ---------- LIBRARIAN WARNING SCRIPTS: 10 x 5 = 50 each ---------- */
const ADDR=["Excuse me, dear,","Pardon me,","Hello there,","Good day,","Ah, there you are,","If I may,","Forgive the interruption,","Just a gentle word,","Pardon the intrusion,","Hello, friend,"];
const RUNM=["this is a library, not a racetrack","we walk between the stacks, you see","running echoes terribly in here","the floors are polished, and so are our nerves","the books aren't going anywhere, I promise","no sprinting past the shelves, please","a brisk stroll is wonderful, but a sprint isn't","there's no hurry, the books will wait","I could hear you coming from the other end of the hall","our readers prefer a calm pace"];
const RUNC=["Thank you so much for walking.","I do appreciate your cooperation.","Do enjoy your visit, dear.","Slow and steady wins the chapter.","Walking is simply lovely, isn't it?"];
const QM=["you've been chatting with quite a few readers","it seems you've met everyone in the building","conversations carry in here","the reading tables have noticed the chatter","I do love a friendly reader, but others are studying","the whole floor is listening","please keep conversations to a whisper","a hush helps everyone concentrate","the quiet is precious here","our readers are rather focused today"];
const QC=["Could you kindly keep it down?","Some quiet would be lovely.","A hush, if you please.","Whispers only, thank you.","Thank you for understanding."];
function libScript(kind){const a=pick(Math.random,ADDR);const m=kind==='run'?pick(Math.random,RUNM):pick(Math.random,QM),c=kind==='run'?pick(Math.random,RUNC):pick(Math.random,QC);return `${a} ${m}. ${c}`}
function notify(title,text){const el=$('#notif');$('#nt1').textContent=title;$('#nt2').textContent=text;el.classList.add('on');clearTimeout(notify.t);notify.t=setTimeout(()=>el.classList.remove('on'),6500);sfx.chime()}
