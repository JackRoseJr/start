/* Elk River Bandit 4K: the rules, menus and lettering. The world behind them is drawn by gfx/engine.js.
   The rules, maps, levels and scoring are those of Elk River Bandit. Produced by Jack Orville Rose Jr. */
(()=>{"use strict";
/* progress made in the first Elk River Bandit is copied across the first time this one is opened */
try{if(!localStorage.getItem('rb4k_from')){const m={bb2:'rb4k_hi',erb_trash_count:'rb4k_trash_count',erb_trash_cleared:'rb4k_trash_cleared',erb_clr:'rb4k_clr',erb_clrf:'rb4k_clrf',erb_clrp:'rb4k_clrp',erb_muted:'rb4k_muted'};for(const k in m){const v=localStorage.getItem(k);if(v!==null&&localStorage.getItem(m[k])===null)localStorage.setItem(m[k],v)}localStorage.setItem('rb4k_from','1')}}catch(e){}
const c=document.getElementById('c'),wordInput=document.getElementById('spellingWords'),W=960,H=540,G=420;let x=c.getContext('2d');const dumpsterIcon=new Image();dumpsterIcon.src='img/bin.webp';
/* the lettering fills the whole window; the 960 by 540 page of the rules sits in the middle of it */
let VW=960,VH=540,DPR=1,K=1,OX=0,OY=0;const FF='"ERB Display","Sofia Sans Extra Condensed",Impact,system-ui,sans-serif';
function fit(){VW=innerWidth;VH=innerHeight;DPR=Math.min(3,devicePixelRatio||1);if(VW*DPR>3840)DPR=3840/VW;const a=Math.round(VW*DPR),b=Math.round(VH*DPR);if(c.width!==a||c.height!==b){c.width=a;c.height=b}K=Math.min(VW/W,VH/H);OX=(VW-W*K)/2;OY=(VH-H*K)/2;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.shadowBlur=0;x.clearRect(0,0,a,b);x.setTransform(K*DPR,0,0,K*DPR,OX*DPR,OY*DPR)}
const box=()=>({left:OX,top:OY,width:W*K,height:H*K}),veil=()=>x.fillRect(-OX/K-1,-OY/K-1,VW/K+2,VH/K+2);
const pic=u=>{const i=new Image();i.decoding='async';i.src=u;return i},ok=i=>i&&i.complete&&i.naturalWidth;
let diff=1,_p=0,S='intro',dist=0,v=0,loot=0,best=0,t=0,introT=0,shake=0,objs=[],parts=[],nextX=0,P,hi=0,lvl=0,cp=0,banner=0,flash=0,M,pops=[],rings=[],trail=[],sq=0,shoot=null,dflash=0,hl=0,bump=0,who=0,base=0,gSel=0,gPrev='title',conf=[],fw=[],spk=[],celeb=0,celN=0;
const DF=[{n:'EASY',spd:.88,haz:.6,sp:1.2,col:'#7be07b',d:'Relaxed pace, fewer hazards'},{n:'NORMAL',spd:1,haz:1,sp:1,col:'#ffd23f',d:'The intended heist'},{n:'HARD',spd:1.12,haz:1.25,sp:.92,col:'#ff6b6b',d:'Faster and packed with hazards'}],LEN=7000,NM=60,SPD=l=>(340+Math.min(l,29)*11+Math.max(0,l-29)*2.5)*DF[diff].spd,hs=(h,s,l)=>`hsl(${h%360},${s}%,${l}%)`;
// [name, sky hue, horizon hue, weather(0 none,1 rain,2 snow,3 fog,4 embers,5 fireflies,6 storm), daylight 0-1]
const LV=[['Sunset Pier',260,18,0,0],['Fisherman’s Wharf',215,35,0,.15],['Neon Marina',290,320,0,0],['Cannery Row',30,10,3,.1],['Lighthouse Point',225,200,0,0],['Rainy Docks',210,200,1,0],['Shipyard Rust',15,25,0,.1],['Coral Cove',175,15,0,.4],['Moonlit Lagoon',225,195,5,0],['Carnival Boardwalk',320,45,0,0],['Midday Harbor',205,190,0,1],['Seagull Cliffs',200,30,0,.9],['Foggy Bay',200,210,3,.2],['Smuggler’s Cove',140,50,3,0],['Thunder Bay',250,260,6,0],['Golden Hour',35,20,0,.6],['Winter Wharf',210,200,2,.3],['Frozen Harbor',190,185,2,.5],['Aurora Bay',150,280,2,0],['Crimson Tide',350,10,4,0],['Volcano Dock',10,30,4,.1],['Jade Canal',150,120,5,.1],['Sakura Port',330,350,0,.5],['Desert Pier',35,45,0,.8],['Twilight Bridge',270,320,0,.2],['Ghost Ship Graveyard',170,160,3,0],['Storm Surge',220,230,6,0],['Emerald Docks',135,110,5,.2],['Midnight Heist',265,280,0,0],['Bandit’s Dawn',330,35,0,.7]];
LV.push(['Maple Landing',25,15,7,.6,2],['Pine Ridge Dock',150,140,0,.5,2],['Elk River Falls',195,170,3,.6,1],['Granite Gorge',20,30,0,.5,1],['Copper Canyon',20,12,9,.7,1],['Sandstone Quay',40,35,9,.85,4],['Pyramid Piers',45,25,0,.8,4],['Oasis Night',230,160,5,0,4],['Pagoda Pier',330,20,7,.4,3],['Lantern Festival',350,30,5,0,3],['Koi Canal',190,340,0,.5,3],['Bamboo Wharf',125,100,1,.3,2],['Castle Quay',250,280,0,.25,6],['Dragon’s Keep',0,20,4,0,6],['Knight’s Harbor',215,220,0,.7,6],['Foundry Row',15,20,4,.1,5],['Smokestack Bay',210,30,3,.2,5],['Gearworks Dock',30,45,0,.3,5],['Reactor Pier',110,130,5,0,5],['Kelp Forest',185,160,8,.3,2],['Sunken Galleon',200,215,8,.15,0],['Abyss Terrace',230,245,8,0,0],['Pearl Lagoon',170,320,8,.5,1],['Iceberg Alley',200,195,2,.5,1],['Polar Night',235,260,2,0,1],['Borealis Bay',160,290,2,0,1],['Storm Front',255,240,6,0,0],['Typhoon Tide',200,210,6,.1,0],['Meteor Marina',270,300,10,0,0],['Elk River Sunrise',340,40,7,.7,0]);
// hazards per map: c=patrolling cop (jump), b=rolling barrel (jump), h=hanging hazard (slide), s=jet that pulses on/off (time it or jump)
const HZ=['b','bc','ch','sb','ch','bh','hb','sc','hs','hc','cb','bh','cs','cbh','sc','bhc','hb','hc','hs','sc','sb','hc','bc','sb','chs','chs','sbc','hsb','cbhs','cbhs'];
HZ.push('bch','chs','sbh','bcs','chs','sbc','hbc','chs','cbh','hsb','cbs','bhs','cbh','chs','cbhs','sbh','chs','cbhs','shc','bhs','cbhs','hsb','cbs','chs','cbhs','shb','cbhs','cbhs','cbhs','cbhs');
for(let i=0;i<NM;i++)HZ[i]+='e'.repeat(i<10?1:i<30?2:i<45?2:3);
const LF=[["Pine Trailhead",205,140,0,0.85,0],["Acorn Alley",210,60,0,0.85,4],["Elk River Run",205,185,0,0.8,6],["Town Dump",205,40,0,0.7,8],["Whispering Pines",200,150,3,0.6,0],["Old Oak Crossing",200,50,0,0.7,4],["Willow Bend",150,110,0,0.7,6],["Tire Mountain",30,25,0,0.6,8],["Redwood Cathedral",140,60,0,0.55,1],["Maple Mile",25,20,11,0.65,5],["Cattail Creek",190,80,0,0.75,6],["Fridge Fortress",210,200,3,0.5,8],["Fern Hollow",150,110,0,0.7,1],["Autumn Amble",30,15,11,0.55,5],["Otter Crossing",195,170,0,0.85,6],["Landfill Lane",20,35,3,0.45,8],["Birch Bend",195,80,0,0.8,2],["Golden Grove",40,30,11,0.8,5],["Mudbank Marathon",30,25,3,0.4,6],["Garbage Gully",100,60,0,0.55,8],["Silver Birch Run",215,100,0,0.65,2],["Crimson Canopy",10,350,11,0.4,5],["Reedy Rapids",210,180,1,0.35,6],["Junkyard Jungle",120,90,0,0.6,8],["Misty Spruce Pass",210,170,3,0.4,0],["Hazelnut Hideout",100,70,0,0.6,4],["Stepping Stones",200,150,0,0.9,6],["Compost Canyon",90,50,0,0.5,8],["Snowcap Firs",215,200,2,0.6,9],["Fallen Leaf Lane",20,40,11,0.5,5],["Beaver Dam Dash",25,20,0,0.6,6],["Dumpster Dive",220,30,0,0.35,8],["Frostbitten Trail",200,190,2,0.35,9],["Firefly Woods",240,130,5,0.06,4],["Heron Landing",190,60,3,0.5,6],["Scrap Heap Sunrise",20,30,0,0.8,8],["Moonlit Pines",235,210,5,0.05,0],["Twilight Thicket",270,330,5,0.15,4],["Misty Ford",215,200,3,0.3,6],["Rusty Ridge",15,20,3,0.4,8],["Mossy Glen",130,90,0,0.45,1],["Mushroom Meadow",170,100,0,0.75,4],["Waterfall Walk",180,160,0,0.8,6],["Trash Heap Twilight",270,330,0,0.15,8],["Hooting Hollow",255,280,3,0.08,3],["Stump Town",35,25,3,0.45,4],["Sunset Sandbar",350,25,0,0.5,6],["Rubbish Rapids",200,180,1,0.3,8],["Haunted Hollow",280,300,3,0.04,3],["Woodpecker Walk",205,90,0,0.95,4],["Rainy River Road",220,200,1,0.25,6],["Bottle Cap Bluff",195,50,0,0.9,8],["Thornwood Gloom",330,20,6,0.1,3],["Harvest Moon Woods",25,15,11,0.1,5],["Floodplain Fury",250,260,6,0.1,6],["Seagull Summit",200,30,0,0.85,8],["Giant Sequoia Grove",30,20,0,0.9,1],["Rainy Acorn Road",215,170,1,0.3,4],["Moonlit Mooring",235,190,5,0.05,6],["The Great Garbage Gala",300,350,5,0.1,8]];
const ENPF=[["owl","bat","mole"],["skunk","hedgehog","crow"],["frog","beaver","pelican"],["rat","skunk","slime"],["hedgehog","skunk","bee"],["bee","mole","owl"],["turtle","crab","snake"],["bulldog","robot","bat"],["snake","mole","porcupine"],["goat","crow","beaver"],["fish","pelican","bee"],["crow","slime","pelican"],["bat","bee","goat"],["hedgehog","owl","skunk"],["beaver","snake","frog"],["skunk","bat","rat"],["skunk","porcupine","owl"],["mole","beaver","bee"],["crab","bee","turtle"],["robot","pelican","bulldog"],["mole","goat","hedgehog"],["crow","skunk","goat"],["pelican","frog","fish"],["slime","rat","crow"],["bee","owl","snake"],["owl","bee","hedgehog"],["snake","turtle","beaver"],["bat","bulldog","skunk"],["penguin","porcupine","hedgehog","bat","goat"],["beaver","goat","mole","skunk"],["bee","fish","crab","frog"],["pelican","crow","robot","rat"],["penguin","goat","snake","skunk","owl"],["skunk","hedgehog","crow","bee"],["frog","beaver","pelican","turtle"],["rat","skunk","slime","bulldog"],["owl","bat","mole","hedgehog"],["bee","mole","owl","goat"],["turtle","crab","snake","fish"],["bulldog","robot","bat","crow"],["hedgehog","skunk","bee","snake"],["goat","crow","beaver","hedgehog"],["fish","pelican","bee","beaver"],["crow","slime","pelican","skunk"],["ghost","bat","snake","mole"],["hedgehog","owl","skunk","mole"],["beaver","snake","frog","crab"],["skunk","bat","rat","robot"],["ghost","bat","bee"],["mole","beaver","bee","crow"],["crab","bee","turtle","pelican"],["robot","pelican","bulldog","slime"],["ghost","bat","skunk","porcupine"],["crow","skunk","goat","owl"],["pelican","frog","fish","snake"],["slime","rat","crow","bat"],["mole","goat","hedgehog","bee"],["owl","bee","hedgehog","beaver"],["snake","turtle","beaver","bee"],["bat","bulldog","skunk","pelican"]];
const HZF=HZ.slice(),CUR=()=>forestMode?LF:LV,CURHZ=()=>forestMode?HZF:HZ,CURENP=()=>forestMode?ENPF:ENP;
function hazard(o){const m=CUR()[Math.min(lvl,NM-1)],hz=CURHZ()[Math.min(lvl,NM-1)],k=hz[(Math.random()*hz.length)|0],w=m[3];
 if(k=='c')objs.push({t:'cop',x:o+200,ph:0});
 else if(k=='b')objs.push({t:'barrel',x:o+200,ph:0});
 else if(k=='h')objs.push({t:'hang',x:o,st:forestMode?(w==2?'ice':m[5]==8?'tire':'hive'):w==2?'ice':(lvl==9||lvl==38||lvl==39)?'lantern':'hook'});
 else if(k=='e')objs.push(mkEn(CURENP()[Math.min(lvl,NM-1)],o+200));
 else objs.push({t:'spout',x:o,st:w==4?'fire':(w==3||w==1)?'steam':'geyser',off:rnd(0,3)});
 nextX+=(k=='c'||k=='b'||k=='e')?rnd(520,700):rnd(420,560)}
try{hi=+localStorage.getItem('rb4k_hi')||0}catch(e){}
try{who=0;localStorage.setItem('rb4k_ch','0')}catch(e){who=0}
let trashCount=0,trashCleared=[],trashToast=0;try{trashCount=+localStorage.getItem('rb4k_trash_count')||0;trashCleared=JSON.parse(localStorage.getItem('rb4k_trash_cleared')||'[]')}catch(e){}
function awardTrash(i){if(trashCleared.includes(i))return;trashCleared.push(i);trashCount++;trashToast=2.6;try{localStorage.setItem('rb4k_trash_count',trashCount);localStorage.setItem('rb4k_trash_cleared',JSON.stringify(trashCleared))}catch(e){}}
function setCh(n){who=(n+CH.length)%CH.length;try{localStorage.setItem('rb4k_ch',who)}catch(e){}}
const rnd=(a,b)=>a+Math.random()*(b-a);
const stars=Array.from({length:90},()=>({x:rnd(0,W),y:rnd(0,250),r:rnd(.4,1.4),p:rnd(0,6)}));
const CH=[{n:'Rita Raccoon',d:'Retired trash-can sommelier; considers shiny objects a retirement plan.',kind:'raccoon'},{n:'Pogo Possum',d:'Plays dead whenever the group chat asks who ate the snacks.',kind:'possum'},{n:'Mochi Cat',d:'A parkour expert who only jumps when nobody is watching.',kind:'cat'},{n:'Benny Bandit',d:'A loyal dog with the confidence of a much larger dog.',kind:'dog'},{n:'Cora Crow',d:'A crow who collects bottle caps and extremely specific grudges.',kind:'crow'},{n:'Darla Dillo',d:'An armadillo whose personal space has its own personal space.',kind:'armadillo'},{n:'Pip Squeak',d:'A mouse with a tiny map and enormous unearned confidence.',kind:'mouse'},{n:'Barry Bear',d:'Big-hearted, big paws, deeply suspicious of picnic baskets.',kind:'bear'},{n:'Yap Coyote',d:'A night-shift runner powered by moonlight and questionable choices.',kind:'coyote'},{n:'Quackers Duck',d:'Waddles at full speed, quacks at full volume, and has never once apologized for the pond.',kind:'duck'}];
const funnyLines=(()=>{const a=['I brought a map','My lawyer said','The plan is simple','I packed snacks','The getaway wagon','I have a degree in','Our disguise','My lucky spoon','The raccoon said','Nobody panic'];const b=['is mostly vibes and a wheelbarrow','has four doors and zero brakes','was approved by a sleepy possum','is legally a picnic','will be fine if we ignore the smoke','has one tiny flaw: gravity','is powered by cheese and optimism','was drawn on a receipt','is under new management (me)','ends with us looking extremely fast'];const out=[];for(let i=0;i<50;i++)for(let j=0;j<10;j++)out.push(a[i%10]+' '+['today','apparently','again','somehow','at least'][Math.floor(i/10)]+' '+b[(j+i*3)%10]+(i%3===0?'!':'.'));return [...new Set(out)];})();
const audioFiles={music:'audio/funky-soundtrack.mp3',jump:'audio/jump.mp3',slide:'audio/slide.mp3',spin:'audio/spin.mp3',coin:'audio/coin.mp3',hit:'audio/hit.mp3',womp:'audio/100-womps.mp3',intro:'audio/intro-polka.mp3'};let musicAudio=null,introAudio=null,muted=false;try{muted=localStorage.getItem('rb4k_muted')==='1'}catch(e){}
const songList=['funky-soundtrack', 'boardwalk-bounce', 'campfire-jig', 'cattail-shuffle', 'dumpster-dive', 'fireflies', 'frog-chorus', 'lazy-river', 'midnight-ferry', 'moonlit-trash-run', 'night-heist', 'old-mill-waltz', 'pine-tree-parade', 'raccoon-polka', 'rapids', 'sneaky-possum', 'snowy-banks', 'sunrise-paddle', 'sunset-cruise', 'turbo-trash', 'victory-lap'];let songDeck=[],lastSong='';function newSong(){if(!songDeck.length){songDeck=songList.slice();for(let i=songDeck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[songDeck[i],songDeck[j]]=[songDeck[j],songDeck[i]]}if(songDeck.length>1&&songDeck[songDeck.length-1]===lastSong){const k=Math.floor(Math.random()*(songDeck.length-1));[songDeck[songDeck.length-1],songDeck[k]]=[songDeck[k],songDeck[songDeck.length-1]]}}lastSong=songDeck.pop();if(window.erbSong&&songList.includes(window.erbSong))lastSong=window.erbSong;const src='audio/'+lastSong+'.mp3';audioFiles.music=src;if(musicAudio){musicAudio.pause();musicAudio.src=src;musicAudio.currentTime=0}try{window.erbOnSong&&window.erbOnSong(lastSong,true)}catch(e){}}
function stopIntroSong(){if(introAudio){introAudio.pause();introAudio.currentTime=0}}
function toggleMute(){muted=!muted;try{localStorage.setItem('rb4k_muted',muted?'1':'0')}catch(e){}if(musicAudio)musicAudio.muted=muted;if(introAudio)introAudio.muted=muted}
function sound(k){try{window.erbOnSound&&window.erbOnSound(k)}catch(e){}if(k==='intro'){if(!introAudio){introAudio=new Audio(audioFiles.intro);introAudio.volume=Math.min(1,.28*(window.erbMus==null?1:window.erbMus));introAudio.muted=muted}if(introAudio.paused){introAudio.currentTime=0;introAudio.play().catch(()=>{})}return}if(k==='music'){if(!musicAudio){musicAudio=new Audio(audioFiles.music);musicAudio.loop=true;musicAudio.volume=Math.min(1,.34*(window.erbMus==null?1:window.erbMus));musicAudio.muted=muted}musicAudio.play().catch(()=>{});return}if(muted)return;if(audioFiles[k]){const a=new Audio(audioFiles[k]);a.volume=Math.min(1,.45*(window.erbSfx==null?1:window.erbSfx));a.play().catch(()=>{})}}
const MUTE=[704,12,40,30];
let runMode='continuous',spellingMode=false,spellActive=false,spellWords=[],spellWordIndex=0,spellLetterIndex=0,spellNotice=0,spellCompletedName='',spellError='',runnerPointerX=null,readyFor='play',quip='',readyClock=0,pausedFrom='play',plat=null,funnyLeft=0,funnyNext='play',funnyLevel=1,tutorialTime=0,bioHover=-1;const PLAT_NAMES=['Meadow Mischief','Mushroom Mile','Old Oak Crossing','Moonlit Orchard','Puddle Jump','Pinecone Pass','Abandoned Barn','Riverside Ruins','Bramble Run','Bandit Bonanza'];
// 20 extra enemies. s=speed toward player, y0=fixed top (air), st=per-frame behaviour
const EN={
 crab:{n:"Crab",w:34,h:22,s:90},
 rat:{n:"Rat",w:28,h:16,s:250},
 docker:{n:"Dock Worker",w:28,h:52,s:110},
 bulldog:{n:"Bulldog",w:44,h:28,s:210},
 skater:{n:"Skater",w:30,h:40,s:340},
 beachball:{n:"Beach Ball",w:30,h:30,s:140,st:o=>{o.y=G-30-Math.abs(Math.sin(o.ph*3))*60}},
 slime:{n:"Slime",w:44,h:24,s:70},
 frog:{n:"Frog",w:30,h:24,s:100,st:(o,dt)=>{const c=o.ph%1.6;if(c<.55){o.y=G-24-Math.sin(c/.55*Math.PI)*80;o.x-=160*dt}else o.y=G-24}},
 skeleton:{n:"Skeleton",w:26,h:54,s:120},
 ghost:{n:"Ghost",w:32,h:36,s:130,st:o=>{o.y=G-44-(Math.sin(o.ph*3)*14+14)}},
 pelican:{n:"Pelican",w:54,h:26,s:150,y0:G-64},
 bat:{n:"Bat",w:30,h:18,s:200,y0:G-80,st:o=>{o.y=G-80+Math.sin(o.ph*7)*34}},
 drone:{n:"Drone",w:34,h:20,s:120,y0:G-60,st:o=>{o.y=G-60+Math.sin(o.ph*3)*4}},
 crow:{n:"Crow",w:36,h:20,s:230,y0:G-170,st:(o,dt,sx)=>{o.y=G-60-Math.max(0,Math.min(1,(sx-300)/250))*110}},
 fish:{n:"Flying Fish",w:32,h:16,s:220,y0:G-62,st:o=>{o.y=G-62+Math.sin(o.ph*5)*30}},
 cannon:{n:"Cannonball",w:22,h:22,s:420},
 turtle:{n:"Turtle",w:46,h:26,s:60},
 parrot:{n:"Parrot",w:34,h:24,s:190,y0:G-58,st:o=>{o.y=G-58+Math.sin(o.ph*4)*8}},
 ninja:{n:"Ninja Cat",w:28,h:28,s:120,st:(o,dt,sx)=>{if(sx<520)o.go=1;if(o.go){o.x-=300*dt;o.lp=(o.lp||0)+dt;o.y=G-28-(o.lp<.5?Math.sin(o.lp/.5*Math.PI)*90:0)}}},
 robot:{n:"Security Bot",w:34,h:42,s:170},
 hedgehog:{n:"Hedgehog",w:36,h:28,s:115},
 skunk:{n:"Skunk",w:38,h:28,s:130},
 goat:{n:"Goat",w:42,h:38,s:155},
 owl:{n:"Owl",w:34,h:42,s:100,y0:G-120,st:o=>{o.y=G-120+Math.sin(o.ph*4)*8}},
 beaver:{n:"Beaver",w:42,h:30,s:110},
 snake:{n:"Snake",w:52,h:22,s:180},
 bee:{n:"Bee",w:30,h:22,s:220,y0:G-78,st:o=>{o.y=G-78+Math.sin(o.ph*7)*12}},
 mole:{n:"Mole",w:32,h:28,s:105},
 penguin:{n:"Penguin",w:34,h:42,s:120},
 porcupine:{n:"Porcupine",w:42,h:30,s:125},
 badger:{n:"Badger",w:40,h:24,s:110},
 fox:{n:"Fox",w:42,h:26,s:210},
 wolfpup:{n:"Wolf Pup",w:38,h:26,s:190},
 beetle:{n:"Beetle",w:26,h:16,s:120},
 snail:{n:"Snail",w:30,h:22,s:40},
 scorpion:{n:"Scorpion",w:42,h:22,s:130},
 ant:{n:"Ant Soldier",w:32,h:18,s:150},
 moose:{n:"Moose Calf",w:50,h:46,s:80},
 boar:{n:"Boar",w:46,h:28,s:230},
 lizard:{n:"Lizard",w:42,h:16,s:170},
 toad:{n:"Toad",w:30,h:22,s:90,st:(e,dt)=>{const c=e.ph%1.5;e.y=G-22-(c<.5?Math.sin(c/.5*Math.PI)*70:0)}},
 gnome:{n:"Garden Gnome",w:24,h:40,s:100},
 scarecrow:{n:"Scarecrow",w:28,h:54,s:95},
 hiker:{n:"Hiker",w:28,h:52,s:120},
 lumberjack:{n:"Lumberjack",w:30,h:54,s:125},
 zombie:{n:"Zombie",w:28,h:52,s:70},
 mummy:{n:"Mummy",w:28,h:52,s:75},
 pirate:{n:"Pirate",w:30,h:52,s:135},
 clown:{n:"Clown",w:28,h:50,s:150},
 wasp:{n:"Wasp",w:30,h:18,s:230,y0:G-95,st:o=>{o.y=G-95+Math.sin(o.ph*6)*30}},
 dragonfly:{n:"Dragonfly",w:42,h:14,s:210,y0:G-110,st:o=>{o.y=G-110+Math.sin(o.ph*3)*20}},
 moth:{n:"Moth",w:30,h:22,s:120,y0:G-100,st:o=>{o.y=G-100+Math.sin(o.ph*4)*26}},
 hawk:{n:"Hawk",w:50,h:26,s:260,y0:G-175,st:(o,dt,sx)=>{o.y=G-70-Math.max(0,Math.min(1,(sx-260)/260))*105}},
 balloon:{n:"Balloon",w:26,h:34,s:60,y0:G-100,st:o=>{o.y=G-100+Math.sin(o.ph*2)*18}},
 tumbleweed:{n:"Tumbleweed",w:30,h:30,s:260},
 spikeball:{n:"Spiky Ball",w:26,h:26,s:200},
 bowling:{n:"Bowling Ball",w:24,h:24,s:320},
 snowball:{n:"Snowball",w:30,h:30,s:180},
 centipede:{n:"Centipede",w:60,h:14,s:140},
 worm:{n:"Giant Worm",w:44,h:14,s:55},
};
// which of the 20 appear on each of the 30 maps (themed)
const ENP=[['crab','rat'],['crab','pelican','docker'],['skater','drone'],['rat','docker','bulldog'],['pelican','crow'],['frog','rat','slime'],['robot','docker','cannon'],['crab','fish','turtle'],['frog','bat','ghost'],['beachball','skater','parrot'],['bulldog','pelican','beachball'],['crow','pelican','parrot'],['ghost','bat'],['skeleton','parrot','cannon'],['robot','drone','crow'],['ninja','bulldog','beachball'],['slime','bulldog','crow','rat'],['turtle','ninja','bat'],['ghost','drone','fish'],['skeleton','bat','cannon'],['slime','robot','ninja'],['frog','turtle','fish'],['ninja','skater','parrot'],['turtle','rat','bulldog'],['bat','ghost','drone'],['skeleton','ghost','bat'],['robot','cannon','crow'],['frog','docker','fish'],['ninja','drone','skeleton'],Object.keys(EN)];
ENP.push(['rat','bulldog','crow','frog'],['bulldog','crow','skater'],['frog','turtle','fish'],['bat','rat','ninja'],['crow','cannon','bulldog'],['crab','rat','turtle'],['skeleton','ghost','bat'],['bat','ghost','frog'],['ninja','parrot','docker'],['ghost','beachball','skater','drone'],['fish','frog','ninja'],['ninja','frog','crow'],['skeleton','bat','robot'],['skeleton','bat','cannon','ghost'],['robot','docker','crow'],['robot','docker','slime'],['drone','robot','bat'],['robot','cannon','skater'],['slime','drone','robot','ghost'],['fish','turtle','crab'],['skeleton','crab','ghost'],['fish','ghost','slime'],['crab','fish','turtle','parrot'],['bulldog','crow','rat','ninja'],['bat','ghost','ninja'],['drone','fish','crow'],['robot','cannon','crow','bat'],['fish','cannon','pelican','parrot'],['drone','robot','ninja','skater'],Object.keys(EN));
const bonusEnemyNames=['hedgehog','skunk','goat','owl','beaver','snake','bee','mole','penguin','porcupine'];for(let i=0;i<NM;i++)if(ENP[i])ENP[i].push(bonusEnemyNames[i%10]);
// ---- which creatures turn up later on ----
const NEWC=['fox','beetle','ant','scorpion','lizard','zombie','mummy','pirate','clown','wasp','dragonfly','balloon','tumbleweed','spikeball','bowling','centipede','hawk','moth'],NEWF=['badger','wolfpup','beetle','snail','moose','boar','toad','worm','centipede','gnome','scarecrow','hiker','lumberjack','wasp','dragonfly','moth','hawk','snowball','spikeball'];
for(let i=0;i<ENP.length;i++){for(let j=0;j<(i<20?2:3);j++){const k=NEWC[(i*5+j*7)%NEWC.length];if(!ENP[i].includes(k))ENP[i].push(k)}}
for(let i=0;i<ENPF.length;i++){for(let j=0;j<(i<20?2:3);j++){const k=NEWF[(i*5+j*7)%NEWF.length];if(!ENPF[i].includes(k))ENPF[i].push(k)}}
const OB={
 haybale:{n:"Hay Bale",w:48,h:36,c:"#d9b84a"},
 log:{n:"Log",w:62,h:26,c:"#7a4a24"},
 boulder:{n:"Boulder",w:50,h:42,c:"#8a8f96"},
 tires:{n:"Tire Stack",w:40,h:44,c:"#2a2a30"},
 cone:{n:"Traffic Cone",w:24,h:34,c:"#ff7a1a"},
 sandbags:{n:"Sandbags",w:54,h:28,c:"#c8a868"},
 hydrant:{n:"Fire Hydrant",w:26,h:40,c:"#d92b2b"},
 mailbox:{n:"Mailbox",w:24,h:46,c:"#2a5ac8"},
 bench:{n:"Park Bench",w:64,h:34,c:"#8a5a2a"},
 snowman:{n:"Snowman",w:34,h:58,c:"#f4f8ff"},
 stump:{n:"Tree Stump",w:40,h:30,c:"#7a4a24"},
 cactus:{n:"Cactus",w:30,h:56,c:"#3a9a4a"},
 bush:{n:"Thorn Bush",w:52,h:32,c:"#2e6a34"},
 beartrap:{n:"Bear Trap",w:40,h:14,c:"#777b84"},
 beehive:{n:"Beehive",w:30,h:42,c:"#e8b83a"},
 anvil:{n:"Anvil",w:40,h:30,c:"#4a4e58"},
 picnic:{n:"Picnic Basket",w:38,h:30,c:"#c8883a"},
 trashbags:{n:"Trash Bags",w:50,h:40,c:"#2a2e34"},
 cooler:{n:"Cooler",w:44,h:30,c:"#2a8ac8"},
 wire:{n:"Barbed Wire",w:70,h:20,c:"#8a8e96"},
};
const OBC=['cone','sandbags','hydrant','mailbox','bench','anvil','trashbags','cooler','tires','wire','snowman','haybale'],OBF=['haybale','log','boulder','stump','bush','beartrap','beehive','picnic','cactus','snowman','tires','trashbags'];
function obPick(){const k=(forestMode?OBF:OBC)[(Math.random()*12)|0];return{k,w:OB[k].w,h:OB[k].h}}
/* ================= SPELLING TEST: classroom scene ================= */
let stt=null;
const testInput=document.createElement('input');testInput.type='text';testInput.id='testWord';testInput.autocomplete='off';testInput.spellcheck=false;testInput.setAttribute('aria-label','Type the spelling word');testInput.placeholder='Type the word, press Enter';document.body.appendChild(testInput);
testInput.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();submitTest()}else if(e.key==='Escape'){e.preventDefault();leaveTest()}});testInput.addEventListener('keyup',e=>e.stopPropagation());
function leaveTest(){testInput.style.display='none';testInput.blur();stt=null;S='title';t=0}
function startSpellTest(){if(!prepareSpellWords())return;lastMode='spelltest';spellActive=false;const w=spellWords.slice();for(let i=w.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[w[i],w[j]]=[w[j],w[i]]}stt={words:w,i:0,ph:'walk',p:0,score:0,miss:[],typed:'',ok:false,streak:0,fx:[],bob:0};testInput.value='';newSong();sound('music');S='spelltest';t=0}
function stPhase(ph){stt.ph=ph;stt.p=0;if(ph==='think'){testInput.value='';setTimeout(()=>{if(S==='spelltest'&&stt&&stt.ph==='think')testInput.focus()},40)}else testInput.blur()}
function stShowDur(){const w=stt.words[stt.i]||'',m=diff==0?1.4:diff==2?.75:1;return Math.max(2.2,(1.5+.5*w.length)*m)}
function stSkip(){if(!stt)return;if(stt.ph==='walk'||stt.ph==='sit')stPhase('show')}
function updateSpellTest(dt){if(!stt)return;const s=stt;s.p+=dt;s.bob=Math.max(0,s.bob-dt);
 if(s.ph==='walk'&&s.p>3.4)stPhase('sit');else if(s.ph==='sit'&&s.p>1.3)stPhase('show');else if(s.ph==='show'&&s.p>stShowDur())stPhase('think');
 else if(s.ph==='result'&&s.p>(s.ok?1.5:2.8)){s.i++;if(s.i>=s.words.length){stPhase('end');sound(s.score>=s.words.length*.6?'coin':'womp')}else stPhase('show')}
 for(const f of s.fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=520*dt;f.l-=dt}s.fx=s.fx.filter(f=>f.l>0)}
function submitTest(){if(!stt||stt.ph!=='think')return;const a=testInput.value.toUpperCase().replace(/[^A-Z]/g,''),w=stt.words[stt.i];if(!a)return;stt.typed=a;stt.ok=a===w;if(stt.ok){stt.score++;stt.streak++;stt.bob=.6;sound('coin');for(let i=0;i<46;i++)stt.fx.push({x:480+rnd(-60,60),y:200,vx:rnd(-260,260),vy:rnd(-420,-80),l:rnd(.8,1.6),c:hs(rnd(0,360),90,62)})}else{stt.miss.push(w);stt.streak=0;sound('womp')}stPhase('result')}
function stClick(cx,cy){if(!stt)return;if(cx>=830&&cx<=932&&cy>=14&&cy<=44){leaveTest();return}
 if(stt.ph==='end'){if(cy>=392&&cy<=432){if(cx>=270&&cx<=470)startSpellTest();else if(cx>=490&&cx<=690)leaveTest()}return}stSkip()}
function syncTestInput(){const vis=S==='spelltest'&&stt&&stt.ph==='think';if(!vis){testInput.style.display='none';return}const r=box();testInput.style.display='block';testInput.style.left=(r.left+r.width*.3)+'px';testInput.style.top=(r.top+r.height*(484/H))+'px';testInput.style.width=(r.width*.4)+'px';testInput.style.height=(r.height*(40/H))+'px';testInput.style.fontSize=Math.max(14,r.height*.04)+'px'}
function drawSpellTest(){const s=stt;if(!s)return;const ph=s.ph;
 x.fillStyle='rgba(12,20,30,.72)';x.beginPath();x.roundRect(20,14,262,30,10);x.fill();x.fillStyle='#fff';x.font='bold 14px system-ui';x.textAlign='left';x.fillText('SPELLING TEST · Word '+Math.min(s.i+1,s.words.length)+'/'+s.words.length+' · ✓ '+s.score,32,34);
 x.fillStyle='rgba(8,6,24,.78)';x.beginPath();x.roundRect(830,14,102,30,9);x.fill();x.strokeStyle='rgba(255,255,255,.35)';x.stroke();x.fillStyle='#fff';x.font='bold 12px system-ui';x.textAlign='center';x.fillText('⌂ MENU',881,34);
 if(s.streak>1&&ph!=='end'){x.fillStyle='#ffd23f';x.font='bold 14px system-ui';x.textAlign='left';x.fillText('🔥 '+s.streak+' in a row',32,62)}
 x.save();x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=6;if(ph==='walk'||ph==='sit')center('tap or press SPACE to skip',520,13,'rgba(255,255,255,.85)');
 if(ph==='think')center('Type from memory, then press ENTER',474,13,'#fff7c0');x.restore();
 if(ph==='end'){x.fillStyle='rgba(12,12,26,.80)';x.beginPath();x.roundRect(230,80,500,370,18);x.fill();x.strokeStyle='#ffd23f';x.lineWidth=2;x.stroke();const n=s.words.length,pc=s.score/n,gr=pc>=.9?'A':pc>=.8?'B':pc>=.7?'C':pc>=.6?'D':'F';
  center('TEST COMPLETE!',130,34,'#ffd23f');center(s.score+' / '+n+' correct',190,40,'#fff');center('Grade '+gr+(pc==1?' · PERFECT!':pc>=.8?' · Great spelling!':pc>=.6?' · Nice work!':' · Keep practicing!'),228,20,'#8ef0a8');
  if(s.miss.length){center('Words to practice:',270,15,'#ffb89d');const ms=s.miss.slice(0,10).join('  ·  ');center(ms,296,16,'#fff')}else center('No misses. Teacher is crying proud tears.',290,16,'#fff');
  for(const [bx,lb,hot] of [[270,'RETAKE',1],[490,'MENU',0]]){x.fillStyle=hot?'#ffd23f':'rgba(255,255,255,.12)';x.beginPath();x.roundRect(bx,392,200,40,10);x.fill();x.fillStyle=hot?'#10102a':'#fff';x.font='bold 17px system-ui';x.textAlign='center';x.fillText(lb,bx+100,418)}}
}
function mkEn(ks,xw){const k=ks[(Math.random()*ks.length)|0],E=EN[k];return{t:'en',k,x:xw,y:E.y0!==undefined?E.y0:G-E.h,ph:rnd(0,6)}}
function isEn(o){return o.t=='cop'||o.t=='barrel'||o.t=='gull'||o.t=='en'}
function ebox(o,sx){if(o.t=='cop')return[sx+4,G-56,24,56];if(o.t=='barrel')return[sx,G-34,34,34];if(o.t=='gull'){const gy=o.y+Math.sin(o.ph*.4)*6;return[sx,gy,36,22]}const E=EN[o.k];return[sx,o.y,E.w,E.h]}
/* pickup zone follows the drawn raccoon (about 150px tall at 2x), not the small hitbox */
function grabHit(cx,cy){const feet=P.y+P.h,top=feet-(P.h<40?100:190);return Math.abs(cx-(P.x+15))<76&&cy>top&&cy<feet+22}
function knock(o,sx,b){o.dead=1;o.fy=0;o.vx=v+rnd(320,520);o.vy=-rnd(300,520);o.rot=0;o.vr=rnd(9,18);o.pvx=b[0]+b[2]/2-sx;o.pvy=b[1]+b[3]/2;loot+=2;sound('coin');shake=Math.max(shake,.12);
 const cx=b[0]+b[2]/2,cy=b[1]+b[3]/2;burst(cx,cy,'#ffd23f',14);burst(cx,cy,'#fff',8);rings.push({x:cx,y:cy,r:6,l:.35});pops.push({x:o.x,y:b[1]-6,t:'+2',l:.8,col:'#ffd23f'})}
function spin(){if(S==='platformer'){platSpin();return}if((S!='play'&&S!='platformer')||P.spin>0||P.scd>0||P.fall||!P.alive)return;P.spin=.45;P.scd=1.3;P.slide=0;sound('spin');rings.push({x:P.x+20,y:P.y+P.h/2,r:20,l:.45});rings.push({x:P.x+20,y:P.y+P.h/2,r:44,l:.35});burst(P.x+20,P.y+P.h/2,'#fff',14)}
function spinBtn(){if(mobileOn||deckOn())return;const bx=W-78,by=H-72,r=38,rd=P.scd>0?1-P.scd/1.3:1,rdy=rd>=1;
 x.save();x.fillStyle='rgba(8,6,24,.6)';x.beginPath();x.arc(bx,by,r,0,7);x.fill();
 if(rdy){x.strokeStyle='rgba(255,210,63,'+(.25+.2*Math.sin(t*6))+')';x.lineWidth=8;x.beginPath();x.arc(bx,by,r+3,0,7);x.stroke()}
 x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=4;x.beginPath();x.arc(bx,by,r-2,0,7);x.stroke();
 x.strokeStyle=rdy?'#ffd23f':'#c4d8f4';x.lineWidth=5;x.beginPath();x.arc(bx,by,r-2,-Math.PI/2,-Math.PI/2+rd*Math.PI*2);x.stroke();
 x.translate(bx,by);x.rotate(P.spin>0?t*20:0);x.strokeStyle=x.fillStyle=rdy?'#fff':'#789';x.lineWidth=4;x.lineCap='round';
 for(let i=0;i<2;i++){const a0=i*Math.PI+.3,a1=a0+2.1;x.beginPath();x.arc(0,0,14,a0,a1);x.stroke();const nx=Math.cos(a1),ny=Math.sin(a1),px=nx*14,py=ny*14;x.beginPath();x.moveTo(px-ny*8,py+nx*8);x.lineTo(px+nx*6,py+ny*6);x.lineTo(px+ny*2,py-nx*2);x.fill()}
 x.restore();x.textAlign='center';x.font='bold 12px system-ui,sans-serif';x.fillStyle=rdy?'#ffd23f':'#c4d8f4';x.fillText('SPIN [X]',bx,by+r+16)}
function reset(){dist=cp*LEN;base=dist;lvl=cp;v=SPD(lvl);loot=0;objs=[];parts=[];pops=[];rings=[];trail=[];sq=0;dflash=0;celeb=0;conf=[];fw=[];spk=[];nextX=_p=dist+900;shake=0;banner=3;flash=0;spellNotice=0;spellCompletedName='';
P={x:170,worldX:dist+170,y:G-56,vy:0,h:56,jumps:0,slide:0,alive:true,fall:false,run:0,spin:0,scd:0};ammo=5;shots=[];throwCd=0;forestMode=runMode==='free'}
let ammo=5,shots=[],throwCd=0,forestMode=false;
function throwTrash(){if(S==='platformer'){platThrow();return}if(S!=='play'||!P||!P.alive||P.fall||throwCd>0)return;if(ammo<=0){pops.push({x:dist+P.x+30,y:P.y-12,t:'OUT OF TRASH!',l:.9,col:'#ff9a8a'});throwCd=.4;return}
 ammo--;throwCd=.26;sound('spin');shots.push({x:dist+P.x+50,y:P.y+P.h-74,vx:980,vy:-120,rot:0,k:(Math.random()*3)|0,l:2.2});burst(P.x+46,P.y+P.h-74,'#cfd',5)}
function bodyHit(vb){const hx=P.x+20,hy=P.y+P.h,hw=22,hh=P.h*1.9,bx0=vb[0]+8,bx1=vb[0]+vb[2]-8,by0=vb[1]+6,by1=vb[1]+vb[3]-4;return hx+hw>bx0&&hx-hw<bx1&&hy>by0&&hy-hh<by1}
function visBox(b,sx){return[sx+2*(b[0]-sx),G-2*(G-b[1]),2*b[2],2*b[3]]}
function shotTargets(o,sx){if(isEn(o)){const b=ebox(o,sx);return{en:1,raw:b,vis:visBox(b,sx)}}if(o.t=='crate')return{vis:[sx,G-2*o.h,2*o.w,2*o.h],col:o.sk?OB[o.sk].c:forestMode?'#8a8f86':'#7a4a24'};if(o.t=='hang')return{vis:[sx,G-165,72,90],col:'#d9a21b'};if(o.t=='spout')return{vis:[sx,G-150,74,150],col:'#8cd0ff'};return null}
function updateShots(dt){throwCd=Math.max(0,throwCd-dt);
 for(const s of shots){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=620*dt;s.rot+=dt*16;s.l-=dt;const ssx=s.x-dist;
  if(s.y>G-4){s.l=0;burst(ssx,G-6,'#9a9',6);continue}if(ssx>W+80){s.l=0;continue}
  for(const o of objs){if(o.dead||o.x<-1e8)continue;const osx=o.x-dist;if(osx<-120||osx>W+60)continue;const tg=shotTargets(o,osx);if(!tg)continue;const v2=tg.vis;
   if(ssx>v2[0]-12&&ssx<v2[0]+v2[2]+12&&s.y>v2[1]-12&&s.y<v2[1]+v2[3]+12){s.l=0;
    if(tg.en){knock(o,osx,tg.raw);sound('hit')}else{const ox=o.x;o.x=-1e9;sound('hit');loot+=1;shake=Math.max(shake,.1);const cx=v2[0]+v2[2]/2,cy=v2[1]+v2[3]/2;burst(cx,cy,tg.col,16);burst(cx,cy,'#fff',6);rings.push({x:cx,y:cy,r:6,l:.35});pops.push({x:ox,y:cy-10,t:'SMASH +1',l:.8,col:'#ffd23f'})}
    break}}}
 shots=shots.filter(s=>s.l>0)}
function throwBtn(){if(mobileOn||deckOn())return;const bx=W-168,by=H-72,r=34,rdy=ammo>0&&throwCd<=0;x.save();x.fillStyle='rgba(8,6,24,.66)';x.beginPath();x.arc(bx,by,r,0,7);x.fill();x.strokeStyle=ammo>0?'#8fe08f':'#9a8a8a';x.lineWidth=rdy?4:2.5;x.stroke();
 x.save();x.translate(bx,by-2);x.fillStyle=ammo>0?'#3f8a50':'#667';x.beginPath();x.ellipse(0,3,12,11,0,0,7);x.fill();x.beginPath();x.moveTo(-4,-7);x.lineTo(0,-15);x.lineTo(4,-7);x.fill();x.fillStyle='rgba(255,255,255,.3)';x.beginPath();x.ellipse(-4,0,3,5,0,0,7);x.fill();x.restore();
 x.fillStyle=ammo>0?'#ffd23f':'#a88';x.beginPath();x.arc(bx+24,by-24,11,0,7);x.fill();x.fillStyle='#1a1020';x.font='bold 13px system-ui';x.textAlign='center';x.fillText(ammo,bx+24,by-19);
 x.font='bold 12px system-ui,sans-serif';x.fillStyle=ammo>0?'#8fe08f':'#a99';x.fillText('THROW [T]',bx,by+r+16);x.restore()}
function inGap(wx){return objs.some(o=>o.t=='gap'&&wx>o.x+8&&wx<o.x+o.w-8)}
function spawn(){
 while(nextX<dist+1600){nextX=_p+(nextX-_p)*Math.max(1,v/440)*(1.3-Math.min(lvl,29)/29*.3)*DF[diff].sp;_p=nextX;
  const r=Math.random(),d=Math.min(lvl,29)/29;let o=nextX;if(Math.random()<.13){objs.push({t:'ammo',x:o,y:G-34});nextX+=rnd(260,380);continue}if(Math.random()<(.3+d*.2+(lvl>29?.04:0))*DF[diff].haz){hazard(o);continue}
  if(r<.28){if(Math.random()<.78){const q=obPick();objs.push({t:'crate',x:o,w:q.w,h:q.h,sk:q.k})}else objs.push({t:'crate',x:o,w:44,h:44+(Math.random()<.3?30:0)});nextX+=rnd(420,620)-d*100}
  else if(r<.5){const w=rnd(130,190)+d*50;objs.push({t:'gap',x:o,w});
   for(let i=0;i<6;i++)objs.push({t:'coin',x:o+w*(i/5)-10,y:G-90-Math.sin(i/5*Math.PI)*90});nextX+=w+rnd(380,520)}
  else if(r<.72){objs.push({t:'gull',x:o,y:G-58,ph:rnd(0,6)});nextX+=rnd(420,560)}
  else if(r<.86){for(let i=0;i<7;i++)objs.push({t:'coin',x:o+i*34,y:G-40-(i%2?10:0)});nextX+=rnd(380,500)}
  else{objs.push({t:'gem',x:o,y:G-150});const q=obPick();objs.push({t:'crate',x:o-10,w:q.w,h:Math.min(q.h,48),sk:q.k});nextX+=rnd(460,600)}
 }}
function burst(px,py,col,n){for(let i=0;i<n;i++)parts.push({x:px,y:py,vx:rnd(-160,160),vy:rnd(-220,60),l:rnd(.3,.7),col,s:rnd(2,4)})}
function jump(){
 if(S==='title'){startFromTitle();return}if(S==='spellwin'){replay();return}if((S==='over'||S==='win')&&t>.6){replay();return}if(S==='ready'){sound('music');S=readyFor;return}if(S==='platformer'){platJump();return}if(S!='play')return;
 if(P.jumps<3&&!P.fall){sound('jump');P.vy=P.jumps==0?-640:P.jumps==1?-560:-500;P.jumps++;P.slide=0;burst(P.x+20,P.y+P.h,'#9ad',8);sq=-.7;rings.push({x:P.x+20,y:P.y+P.h,r:6,l:.4})}}
function slide(){if(S==='platformer'){platDash();return}if(S=='play'&&!P.fall){sound('slide');if(P.y+P.h>=G-1){P.slide=.7;P.h=28;P.y=G-28}else P.vy=Math.max(P.vy,700)}}
function prepareSpellWords(){const list=wordInput.value.split(',').map(w=>w.toUpperCase().replace(/[^A-Z]/g,'')).filter(Boolean);if(!list.length){spellError='Add words separated by commas first.';wordInput.focus();return false}if(list.length>40||list.some(w=>w.length>18)){spellError='Use up to 40 words, 18 letters each.';wordInput.focus();return false}spellWords=list;cp=0;spellWordIndex=0;spellLetterIndex=0;spellError='';spellNotice=0;spellCompletedName='';return true}
function advanceSpell(){if(!spellActive||!spellWords[spellWordIndex])return false;spellLetterIndex++;if(spellLetterIndex>=spellWords[spellWordIndex].length){spellCompletedName=spellWords[spellWordIndex];spellWordIndex++;spellLetterIndex=0;spellNotice=2.2;if(spellWordIndex>=spellWords.length){S='spellwin';t=0;return true}}return false}
function replay(){if(lastMode==='spelltest'){startSpellTest();return}if(lastMode==='platformer'){startPlatformer(0);return}beginRunner(lastMode==='free'?'free':'continuous')}
function beginRunner(style='continuous'){lastMode=style==='free'?'free':'runner';if(spellingMode){startSpelling(style);return}spellActive=false;runMode=style;newSong();sound('music');reset();readyFor='play';quip=funnyLines[Math.floor(Math.random()*funnyLines.length)];readyClock=2.5;S='ready';t=0}
function startFromTitle(){beginRunner('continuous')}
function startSpelling(style='continuous'){if(!prepareSpellWords())return;spellActive=true;runMode=style;newSong();sound('music');reset();runMode=style;readyFor='play';quip='Collect each glowing letter in order!';readyClock=2;S='ready';t=0}
function spawnSpellLetter(){if(!spellActive||spellWordIndex>=spellWords.length||objs.some(o=>o.t==='letter'&&!o.got))return;const word=spellWords[spellWordIndex];objs.push({t:'letter',x:dist+P.x+560,y:G-92,ch:word[spellLetterIndex]})}
function syncSpellInput(){const visible=S==='title'&&spellingMode;if(!visible){wordInput.style.display='none';return}const r=box();wordInput.style.display='block';wordInput.style.left=(r.left+r.width*.25)+'px';wordInput.style.top=(r.top+r.height*(492/H))+'px';wordInput.style.width=(r.width*.5)+'px';wordInput.style.height=(r.height*(26/H))+'px'}
wordInput.addEventListener('input',()=>{spellError=''});wordInput.addEventListener('keydown',e=>{if(e.key==='Enter'&&S==='title'&&spellingMode){e.preventDefault();startSpelling()}});
function pauseGame(){if(S==='play'||S==='platformer'){pausedFrom=S;S='pause'}else if(S==='pause')S=pausedFrom}
function startFunnySequence(next,level){funnyNext=next;funnyLevel=level;funnyLeft=2.4;S='funny';}
const keysDown=new Set();
function setupPlatLevel(){const L=plat.level;plat.x=74;plat.y=G-90;plat.vx=0;plat.vy=0;plat.on=true;plat.camera=0;plat.goal=2730;plat.w=76;plat.h=90;plat.platforms=[];plat.gaps=[];plat.enemies=[];plat.hazards=[];plat.spellLetters=[];plat.coins=[];plat.jumps=0;plat.spin=0;plat.scd=0;plat.dash=0;plat.dcd=0;plat.tcd=0;plat.face=1;plat.shots=[];plat.fx=[];plat.springs=[];plat.saws=[];plat.fires=[];plat.stand=null;plat.crumbT=0;for(let i=0;i<6;i++){const gx=430+i*355+(L%3)*17,gw=94+(L%4)*10;plat.gaps.push({x:gx,w:gw})}for(let i=0;i<8;i++){const px=280+i*300,py=G-(105+((i*61+L*27)%88));plat.platforms.push({x:px,y:py,w:125+(i%3)*20,mv:L>=1&&i%4==2?{a:60,ph:i}:null,cr:L>=1&&i%4==3,fall:0,ox:px,oy:py})}for(let i=0;i<3+Math.floor(L/3);i++){plat.springs.push({x:480+i*620+(L%3)*30,sq:0})}for(let i=0;i<(L>=2?1+Math.floor(L/3):0);i++){plat.saws.push({x:700+i*640+(L%2)*40,y:G-70,ph:i,r:26})}for(let i=0;i<(L>=3?1+Math.floor(L/3):0);i++){plat.fires.push({x:900+i*560+(L%3)*30,ph:i*1.1})}for(let i=0;i<7;i++){const ex=320+i*325;const kinds=['walker','walker','spiky','hopper','flyer','charger','walker'],kd=L<1?'walker':kinds[(i+L)%7],ART={walker:['badger','fox','beetle','ant','lizard','snail','scorpion','gnome','zombie','hiker'],spiky:['spikeball','porcupine','hedgehog'],hopper:['toad','frog'],flyer:['wasp','dragonfly','moth','hawk','balloon','bat'],charger:['boar','wolfpup','bulldog','moose']};plat.enemies.push({x:ex,home:ex,min:ex-55,max:ex+80,vx:(i%2?1:-1)*(80+L*2),dead:false,art:ART[kd][(i*3+L*2)%ART[kd].length],kind:kd,y:kd=='flyer'?G-150-(i%3)*18:G-42,vy:0,ph:i*1.3})}for(let i=0;i<5+Math.floor(L/2);i++){const hx=560+i*370+(L%2)*40;const SKP=['cone','beartrap','sandbags','stump','hydrant','picnic','cooler','wire','mailbox'];plat.hazards.push({x:hx,w:46,h:34,sk:(i+L)%3==0?null:SKP[(i*2+L)%SKP.length]})}if(!spellActive)for(const b of plat.platforms)for(let k=1;k<=3;k++)plat.coins.push({x:b.x+b.w*k/4,y:b.y-30,got:false})}
function startPlatformer(level=0){lastMode='platformer';ammo=5;if(spellingMode){if(!prepareSpellWords())return;spellActive=true}else spellActive=false;runMode='continuous';plat={x:74,y:G-90,vx:0,vy:0,on:true,camera:0,level,loot:0,w:76,h:90};setupPlatLevel();newSong();sound('music');readyFor='platformer';quip=spellActive?'Collect each glowing letter in order!':funnyLines[Math.floor(Math.random()*funnyLines.length)];readyClock=0;S='ready';t=0}
function platJump(){if(!plat||S!=='platformer')return;if(plat.on)plat.jumps=0;else if(!plat.jumps)plat.jumps=1;if(plat.jumps>=3)return;plat.vy=plat.jumps==0?-760:plat.jumps==1?-650:-580;plat.jumps++;plat.on=false;plat.stand=null;sound('jump');plat.fx.push({k:'ring',x:plat.x+plat.w/2,y:plat.y+plat.h,l:.35,m:.35})}
function platSpin(){if(!plat||S!=='platformer'||plat.spin>0||plat.scd>0)return;plat.spin=.45;plat.scd=1.1;sound('spin');plat.fx.push({k:'ring',x:plat.x+plat.w/2,y:plat.y+plat.h/2,l:.45,m:.45,big:1})}
function platDash(){if(!plat||S!=='platformer'||plat.dash>0||plat.dcd>0)return;plat.dash=.22;plat.dcd=.8;plat.face=plat.face||1;sound('slide')}
function platThrow(){if(!plat||S!=='platformer'||plat.tcd>0)return;if(ammo<=0){plat.tcd=.4;plat.fx.push({k:'txt',x:plat.x,y:plat.y-10,t:'OUT OF TRASH!',l:.9,m:.9});return}ammo--;plat.tcd=.28;sound('throw');plat.shots.push({x:plat.x+plat.w/2,y:plat.y+30,vx:(plat.face||1)*620,vy:-120,l:1.6,r:0})}
function platKill(e,w){if(e.dead)return;e.dead=true;ammo=Math.min(9,ammo+1);plat.loot++;loot++;sound('coin');plat.fx.push({k:'txt',x:e.x,y:(e.y||G-40)-10,t:w||'+1',l:.7,m:.7})}
function platformerDie(){if(S!=='platformer')return;sound('womp');S='platdead';t=0}
function updatePlatformer(dt){const speed=300*DF[diff].spd,left=keysDown.has('ArrowLeft')||keysDown.has('KeyA'),right=keysDown.has('ArrowRight')||keysDown.has('KeyD');plat.spin=Math.max(0,plat.spin-dt);plat.scd=Math.max(0,plat.scd-dt);plat.dash=Math.max(0,plat.dash-dt);plat.dcd=Math.max(0,plat.dcd-dt);plat.tcd=Math.max(0,plat.tcd-dt);if(right&&!left)plat.face=1;else if(left&&!right)plat.face=-1;plat.vx=((right?1:0)-(left?1:0))*speed;if(plat.dash>0)plat.vx=plat.face*speed*2.6;plat.x=Math.max(0,plat.x+plat.vx*dt);
for(const b of plat.platforms){if(b.mv){const nx=b.ox+Math.sin(t*1.6+b.mv.ph)*b.mv.a,d=nx-b.x;b.x=nx;if(plat.stand===b)plat.x+=d}if(b.cr&&b.fall>0){b.fall+=dt;if(b.fall>.55){b.y+=(b.fall-.55)*(b.fall-.55)*2600*dt+300*dt;if(b.y>H+80){b.y=b.oy;b.fall=0}}}}
if(plat.dash>0&&Math.random()<.6)plat.fx.push({k:'dot',x:plat.x+plat.w/2,y:plat.y+plat.h/2+(Math.random()-.5)*50,l:.25,m:.25});const oldY=plat.y,oldBottom=oldY+plat.h;plat.vy+=1850*dt;plat.y+=plat.vy*dt;plat.on=false;const overlap=(a,b)=>plat.x+plat.w-8>a&&plat.x+8<a+b;plat.stand=null;for(const b of plat.platforms)if(!(b.cr&&b.fall>.55)&&overlap(b.x,b.w)&&oldBottom<=b.y+8&&plat.y+plat.h>=b.y&&plat.vy>=0){plat.y=b.y-plat.h;plat.vy=0;plat.on=true;plat.stand=b;if(b.cr&&!b.fall)b.fall=.001}const mid=plat.x+plat.w/2,inGap=plat.gaps.some(g=>mid>g.x&&mid<g.x+g.w);if(!inGap&&oldBottom<=G&&plat.y+plat.h>=G&&plat.vy>=0){plat.y=G-plat.h;plat.vy=0;plat.on=true}if(plat.on)plat.jumps=0;for(const sp of plat.springs)if(overlap(sp.x,50)&&plat.vy>0&&plat.y+plat.h>=G-24&&plat.y+plat.h<=G+14&&oldBottom<=G+2){plat.vy=-1050;plat.on=false;plat.jumps=1;sp.sq=.3;sound('jump')}for(const sp of plat.springs)sp.sq=Math.max(0,sp.sq-dt);for(const sw of plat.saws){const sy=G-60-Math.abs(Math.sin(t*1.8+sw.ph))*70;sw.y=sy;if(plat.dash<=0&&Math.hypot(plat.x+plat.w/2-sw.x,plat.y+plat.h/2-sy)<sw.r+30)platformerDie()}for(const f of plat.fires){f.on=Math.sin(t*2.2+f.ph)>-.25;if(f.on&&overlap(f.x,46)&&plat.y+plat.h>G-52&&plat.y+plat.h<G+5)platformerDie()}for(const h of plat.hazards)if(overlap(h.x,h.w)&&plat.y+plat.h>G-h.h+8&&plat.y+plat.h<G+5)platformerDie();for(const e of plat.enemies){if(e.dead)continue;const k=e.kind;if(k=='flyer'){e.x+=e.vx*.8*dt;e.y=e.y0===undefined?(e.y0=e.y):e.y0;e.y=e.y0+Math.sin(t*3+e.ph)*34;if(e.x<e.min-60||e.x>e.max+60)e.vx*=-1}else if(k=='charger'){const dx=plat.x-e.x;if(Math.abs(dx)<380){e.x+=Math.sign(dx)*190*dt;e.warn=1}else{e.warn=0;e.x+=e.vx*dt;if(e.x<e.min||e.x>e.max)e.vx*=-1}}else if(k=='hopper'){e.x+=e.vx*.7*dt;e.vy+=1500*dt;e.y+=e.vy*dt;if(e.y>=G-42){e.y=G-42;e.vy=-560}if(e.x<e.min||e.x>e.max)e.vx*=-1}else{e.x+=e.vx*dt;if(e.x<e.min||e.x>e.max)e.vx*=-1}const ey=k=='walker'||k=='spiky'||k=='charger'?G-42:e.y,ew=44,eh=42;
if(plat.spin>0&&Math.hypot(plat.x+plat.w/2-(e.x+22),plat.y+plat.h/2-(ey+21))<95){platKill(e,'SPIN!');continue}
if(overlap(e.x,ew)&&plat.y+plat.h>ey+8&&plat.y<ey+eh){if(plat.dash>0){platKill(e,'DASH!');continue}if(k!='spiky'&&plat.vy>80&&oldBottom<=ey+20){platKill(e);plat.vy=-430;plat.jumps=Math.min(plat.jumps,1)}else platformerDie()}}
for(const sh of plat.shots){sh.l-=dt;sh.vy+=900*dt;sh.x+=sh.vx*dt;sh.y+=sh.vy*dt;sh.r+=dt*14;if(sh.y>G-8){sh.y=G-8;sh.vy*=-.4;sh.vx*=.8}for(const e of plat.enemies){if(e.dead)continue;const ey=(e.kind=='flyer'||e.kind=='hopper')?e.y:G-42;if(sh.x>e.x-8&&sh.x<e.x+52&&sh.y>ey-8&&sh.y<ey+50){platKill(e,'HIT!');sh.l=0;sound('hit')}}}plat.shots=plat.shots.filter(q=>q.l>0);for(const f of plat.fx)f.l-=dt;plat.fx=plat.fx.filter(f=>f.l>0);
for(const q of plat.coins)if(!q.got&&overlap(q.x-30,60)&&plat.y<q.y+50&&plat.y+plat.h>q.y-24){q.got=true;loot++;plat.loot++;sound('coin');burst(q.x-plat.camera,q.y,'#ffd23f',8)}if(spellActive&&spellWordIndex<spellWords.length){let letter=plat.spellLetters.find(q=>!q.got);const onPlat=()=>plat.platforms.find(b=>b.x+b.w/2>plat.x+240);if(!letter){const word=spellWords[spellWordIndex],pb=onPlat();let lx,ly=G-54;if(pb){lx=pb.x+pb.w/2;ly=pb.y-34}else{lx=Math.min(plat.goal-70,plat.x+300);for(const g of plat.gaps)if(lx>g.x-45&&lx<g.x+g.w+45)lx=g.x+g.w+75;for(const h of plat.hazards)if(Math.abs(lx-h.x)<80)lx=h.x+100}letter={x:lx,y:ly,ch:word[spellLetterIndex],got:false};plat.spellLetters.push(letter)}else if(letter.x<plat.x-120){const pb=onPlat();if(pb){letter.x=pb.x+pb.w/2;letter.y=pb.y-34}else{letter.x=Math.min(plat.goal-70,plat.x+260);letter.y=G-54}}if(overlap(letter.x-18,36)&&plat.y<letter.y+30&&plat.y+plat.h>letter.y-30){letter.got=true;loot++;sound('coin');burst(letter.x-plat.camera,letter.y,'#61e5c1',10);if(advanceSpell())return}}if(plat.y>H+70)platformerDie();plat.camera=Math.max(0,Math.min(plat.goal-W+180,plat.x-245));if(plat.x+plat.w>=plat.goal){mark(plat.level,2);plat.level++;if(plat.level>=10){if(spellActive){plat.level=0;setupPlatLevel();readyFor='platformer';startFunnySequence('ready',0);return}plat.level=9;startFunnySequence('platwin',10);return}setupPlatLevel();quip=spellActive?'Collect each glowing letter in order!':funnyLines[Math.floor(Math.random()*funnyLines.length)];readyFor='platformer';startFunnySequence('ready',plat.level)}}
addEventListener('keydown',e=>{if(e.target===wordInput||document.querySelector('dialog[open]'))return;if(S==='spelltest'){if(e.code==='Escape'){leaveTest();return}if(e.code==='KeyM'){toggleMute();return}if(stt&&stt.ph==='end'&&['Space','Enter'].includes(e.code)){e.preventDefault();startSpellTest();return}if(['Space','Enter'].includes(e.code)){e.preventDefault();stSkip()}return}keysDown.add(e.code);if(e.code==='KeyV'||e.code==='KeyQ'){e.preventDefault();if(!e.repeat)slide();return}if(e.code==='KeyT'||e.code==='KeyF'){e.preventDefault();if(!e.repeat)throwTrash();return}if(S==='spellwin'&&['Space','Enter'].includes(e.code)){replay();return}if(e.code==='Escape'&&S==='tutorial'){S='title';return}if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();pauseGame();return}if(e.code==='KeyM'){toggleMute();return}if(e.code==='KeyB'&&!e.repeat){window.erbView&&window.erbView();return}if(S==='intro'&&['Space','Enter','Escape'].includes(e.code)&&introT>.2){e.preventDefault();stopIntroSong();S='title';t=0;return}if(S==='tutorial'&&['Space','Enter'].includes(e.code)){e.preventDefault();S='title';return}if(S==='funny'&&['Space','Enter'].includes(e.code)&&!e.repeat){e.preventDefault();S=funnyNext;if(S==='win')t=0;if(S==='ready')readyFor='platformer';return}if(S==='platdead'&&['Space','Enter'].includes(e.code)){startPlatformer(plat.level);return}if(S=='gallery'){galKey(e);return}if(S==='animalgallery'){if(e.code==='Escape')S='title';return}if((S==='platformer'||S==='play')&&['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(e.code)){e.preventDefault()}if(e.code=='KeyG'&&S!='play'){e.preventDefault();openGal();return}if(e.code=='KeyC'&&S!='play'){setCh(who+1);return}if(['KeyX','KeyZ','ShiftLeft','ShiftRight'].includes(e.code)){e.preventDefault();if(!e.repeat)spin();return}if(S!='play'&&S!='platformer'&&['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(e.code)){e.preventDefault();diff=Math.max(0,Math.min(2,diff+(e.code=='ArrowLeft'||e.code=='KeyA'?-1:1)));return}
 if(['Space','ArrowUp','KeyW'].includes(e.code)){e.preventDefault();if(!e.repeat){if(S==='title')startFromTitle();else if(S==='platwin')startPlatformer();else jump()}}
 if(['ArrowDown','KeyS'].includes(e.code)){e.preventDefault();slide()}});addEventListener('keyup',e=>keysDown.delete(e.code));
c.addEventListener('pointerdown',e=>{const r=box();{const mx=(e.clientX-r.left)/r.width*W,my=(e.clientY-r.top)/r.height*H;if(inRect(mx,my,MUTE)){toggleMute();return}}if(S==='play')runnerPointerX=e.clientX;
 if(S=='intro'){stopIntroSong();S='title';t=0;return}
 if(S==='funny'){S=funnyNext;if(S==='win')t=0;if(S==='ready')readyFor='platformer';return}if(S==='animalgallery'){const px=(e.clientX-r.left)/r.width*W,py=(e.clientY-r.top)/r.height*H;if(py>500&&px<170){S='title';return}if(py>=91&&py<508&&px>=28&&px<940){const col=Math.floor((px-28)/304),row=Math.floor((py-91)/104),idx=row*3+col;if(idx<CH.length)setCh(idx)}return}if(S=='gallery'){galClick(e,r);return}if(S!='play'&&galHit(e,r)){openGal();return}
 const cx=(e.clientX-r.left)/r.width*W,cy=(e.clientY-r.top)/r.height*H;if(S==='spelltest'){stClick(cx,cy);return}if(S==='pause'){if(cy>280&&cy<370){if(cx<W/2)S=pausedFrom;else S='title'}return}if((S==='play'||S==='platformer')&&cy>70&&cy<115&&cx>825){S='title';return}if((S==='play'||S==='platformer')&&cy>70&&cy<115&&cx>720){pauseGame();return}if(S==='play'&&cx>W-130&&cy>H-220&&cy<H-125){slide();return}if(S==='play'&&cy>H-125&&cx>W-212&&cx<=W-130){throwTrash();return}if(S==='play'&&cy>H-125&&cx>W-130){spin();return}if(S==='ready'){sound('music');S=readyFor;return}if(S==='platformer'){if(cy>H-112){if(cx<140)keysDown.add('ArrowLeft');else if(cx<280)keysDown.add('ArrowRight');else if(cx<639)platJump();else if(cx<741)platSpin();else if(cx<843)platThrow();else platDash()}else if(cx<W*.32)keysDown.add('ArrowLeft');else if(cx<W*.57)keysDown.add('ArrowRight');else platJump();return}if(S==='platdead'){if(cx>W/2&&cy>300)S='title';else startPlatformer(plat.level);return}if(S==='platwin'){startPlatformer();return}
 if(S==='tutorial'){S='title';return}if(S=='title'){if(inRect(cx,cy,TL.how)){tutorialTime=0;S='tutorial';return}if(inRect(cx,cy,TL.ani)){S='animalgallery';return}const ci=tlChar(cx,cy);if(ci>=0){setCh(ci);return}const di=tlDiff(cx,cy);if(di>=0){diff=di;return}const mi=tlMode(cx,cy);if(mi===0){startFromTitle();return}if(mi===1){startPlatformer();return}if(mi===2){beginRunner('free');return}if(mi===3){if(!spellingMode||!wordInput.value.trim()){spellingMode=true;spellError='Paste your words above, then click SPELLING TEST again.';wordInput.focus();return}startSpellTest();return}if(inRect(cx,cy,TL.spl)){spellingMode=!spellingMode;spellError='';if(spellingMode)wordInput.focus();return}}
 if(S==='title')return;if(S==='spellwin'){replay();return}(e.clientX-r.left<r.width*.6||S!='play')?jump():slide()});addEventListener('pointerup',()=>{keysDown.delete('ArrowLeft');keysDown.delete('ArrowRight')});c.addEventListener('pointermove',e=>{if(S==='play'&&e.buttons&&runnerPointerX!==null){const r=box(),dx=(e.clientX-runnerPointerX)*W/r.width;P.x=Math.max(90,Math.min(520,P.x+dx));runnerPointerX=e.clientX}if(S!=='title'){bioHover=-1;modeHover=-1;c.style.cursor='default';return}const r=box(),px=(e.clientX-r.left)/r.width*W,py=(e.clientY-r.top)/r.height*H;bioHover=tlChar(px,py);modeHover=tlMode(px,py);c.style.cursor=(inRect(px,py,TL.how)||inRect(px,py,TL.ani)||bioHover>=0||tlDiff(px,py)>=0||inRect(px,py,TL.spl)||modeHover>=0||galHit({clientX:e.clientX,clientY:e.clientY},r))?'pointer':'default'});
function die(f){if(S!=='play')return;sound('womp');cp=lvl;P.alive=false;S='over';t=0;shake=.4;burst(P.x+20,P.y+30,'#f55',30);dflash=1;celeb=0;conf=[];fw=[];spk=[];
 if(sc()>hi){hi=sc();try{localStorage.setItem('rb4k_hi',hi)}catch(e){}}}
function update(dt){
 t+=dt;if(S==='ready'){readyClock-=dt;if(readyClock<=0){S=readyFor;t=0}return}if(S==='tutorial'){tutorialTime+=dt;return}if(S==='funny')return;if(S==='spelltest'){updateSpellTest(dt);return}if(S==='platformer'){updatePlatformer(dt);return}if(S==='pause'||S==='platwin')return;if(S=='intro'){introT+=dt;if(introT>=15){introT=15;stopIntroSong();S='title';t=0}}shake=Math.max(0,shake-dt);banner=Math.max(0,banner-dt);flash=Math.max(0,flash-dt*1.5);bump=Math.max(0,bump-dt*4);dflash=Math.max(0,dflash-dt*.8);sq+=(0-sq)*Math.min(1,dt*10);
 if(S=='play'){
  v+=(SPD(lvl)-v)*dt;if(runMode==='continuous'){dist+=v*dt;const steer=(keysDown.has('ArrowRight')||keysDown.has('KeyD')?1:0)-(keysDown.has('ArrowLeft')||keysDown.has('KeyA')?1:0);P.x=Math.max(90,Math.min(520,P.x+steer*320*dt));P.worldX=dist+P.x}else{const steer=(keysDown.has('ArrowRight')||keysDown.has('KeyD')?1:0)-(keysDown.has('ArrowLeft')||keysDown.has('KeyA')?1:0);P.worldX=Math.max(lvl*LEN+80,Math.min((lvl+1)*LEN+180,P.worldX+steer*350*dt));dist=Math.max(lvl*LEN,P.worldX-520);P.x=P.worldX-dist}spawn();if(spellActive)spawnSpellLetter();
  const nl=Math.floor((runMode==='continuous'?dist:P.worldX)/LEN);
  if(!spellActive&&nl>lvl){const finalLevel=nl>=NM;if(finalLevel){mark(NM-1);awardTrash(NM-1);cp=0;const scoreNow=sc();if(scoreNow>hi){hi=scoreNow;try{localStorage.setItem('rb4k_hi',hi)}catch(e){}}burst(200,P.y,'#ffd23f',40);celebrate(NM);lvl=NM-1;startFunnySequence('win',NM)}else{mark(nl-1);awardTrash(nl-1);lvl=nl;banner=5;flash=1;loot+=10;celebrate(nl);burst(200,P.y,'#ffd23f',30);startFunnySequence('play',nl)}return}
  P.slide=Math.max(0,P.slide-dt);P.spin=Math.max(0,P.spin-dt);P.scd=Math.max(0,P.scd-dt);if(P.spin>0)P.slide=0;P.h=P.slide>0?28:56;P.run+=dt*v/38;
  P.vy+=1700*dt*(P.spin>0?.4:1);P.y+=P.vy*dt;
  const cx=dist+P.x+30;
  if(!P.fall&&P.vy>=0&&P.y+P.h>=G&&P.y+P.h<G+30&&!inGap(cx)){if(P.vy>260){sq=Math.min(1,P.vy/800);for(let i=0;i<9;i++)parts.push({x:P.x+20+rnd(-12,12),y:G-2,vx:rnd(-200,40),vy:rnd(-80,-10),l:rnd(.3,.5),col:'#cdb48a',s:rnd(2,4)});rings.push({x:P.x+20,y:G,r:8,l:.35})}P.y=G-P.h;P.vy=0;P.jumps=0}
  else if(P.y+P.h>G+10&&inGap(cx)&&!P.fall){P.fall=true;burst(P.x+20,G,'#6cf',20);rings.push({x:P.x+20,y:G+8,r:8,l:.8});rings.push({x:P.x+20,y:G+8,r:2,l:.6})}
  if(P.y+P.h<G-6&&!P.fall)trail.push({x:P.x+20,y:P.y,h:P.h,d:dist,l:.25});if(P.y>H+40)die();
  const px=P.x+5,pw=30,py=P.y+6,ph=P.h-6;
  for(const o of objs){const sx=o.x-dist;if(sx<-300||sx>W+50)continue;
   if(o.dead){o.x+=o.vx*dt;o.fy+=o.vy*dt;o.vy+=900*dt;o.rot+=o.vr*dt;continue}
   if(runMode==='free'&&isEn(o)&&!o.act){if(sx<W-30){o.act=1;pops.push({x:o.x+8,y:G-190,t:'!',l:.8,col:'#ffec6a'})}else continue}
   if(P.spin>0&&isEn(o)){const b=ebox(o,sx),fr=runMode==='free',bb=fr?visBox(b,sx):b,cx0=fr?P.x+20:px+pw/2,cy0=fr?P.y+P.h-65:py+ph/2,nx=Math.max(bb[0],Math.min(cx0,bb[0]+bb[2])),ny=Math.max(bb[1],Math.min(cy0,bb[1]+bb[3]));if((nx-cx0)*(nx-cx0)+(ny-cy0)*(ny-cy0)<(fr?12100:4356)){knock(o,sx,b);continue}}
   if(runMode==='free'&&(isEn(o)||o.t=='crate')){const tg=shotTargets(o,sx);if(tg&&bodyHit(tg.vis))die()}
   if(o.t=='en'){const E=EN[o.k];o.ph+=dt;o.x-=(runMode==='free'?Math.max(E.s,130):E.s)*dt;if(E.st)E.st(o,dt,sx);else if(runMode==='free'&&E.y0!==undefined){const ty=P.y+P.h*.5;o.y=Math.max(E.y0-34,Math.min(E.y0+34,o.y+(ty-o.y)*.9*dt))}if(runMode!=='free'&&px+pw>sx+4&&px<sx+E.w-4&&py<o.y+E.h-3&&py+ph>o.y+3)die()}
   if(o.t=='cop'||o.t=='barrel'){o.x-=(o.t=='cop'?150:260)*dt;o.ph+=dt*(o.t=='cop'?8:9)}
   if(runMode!=='free'&&o.t=='cop'&&px+pw>sx+6&&px<sx+28&&py+ph>G-58)die();
   if(runMode!=='free'&&o.t=='barrel'&&px+pw>sx+4&&px<sx+30&&py+ph>G-32)die();
   if(o.t=='hang'&&px+pw>sx+6&&px<sx+28&&py<G-42)die();
   if(o.t=='spout'){const sp=(t+o.off)%2.4;if(sp>1.7&&px+pw>sx+6&&px<sx+30&&py+ph>G-76)die()}
   if(runMode!=='free'&&o.t=='crate'&&px+pw>sx+4&&px<sx+o.w-4&&py+ph>G-o.h+4){die()}
   if(o.t=='gull'){if(runMode==='free')o.x-=150*dt;o.ph+=dt*8;const gx=sx-dt*0,gy=o.y+Math.sin(o.ph*.4)*6;
    if(runMode!=='free'&&px+pw>gx&&px<gx+36&&py<gy+22&&py+ph>gy)die()}
   if((o.t=='coin'||o.t=='gem'||o.t=='letter')&&!o.got&&(o.t==='letter'?(spellActive&&Math.abs((sx+20)-(px+20))<38&&(2*(o.y+Math.sin(t*5+o.x*.02)*3)-G)>=py-28&&(2*(o.y+Math.sin(t*5+o.x*.02)*3)-G)<=py+ph+28):grabHit(o.t==='gem'?sx:sx+16,2*(o.y+(o.t==='gem'?Math.sin(t*3)*5:0))-G))){
    o.got=1;sound('coin');loot+=o.t=='gem'?5:1;pops.push({x:o.x,y:o.t=='letter'?o.y-14:2*o.y-G-24,t:o.t=='letter'?o.ch:o.t=='gem'?'+5':'+1',l:.8,col:o.t=='letter'?'#61e5c1':o.t=='gem'?'#f8f':'#fd4'});burst(sx+(o.t=='coin'?16:0),o.t=='letter'?o.y:2*o.y-G,o.t=='letter'?'#61e5c1':o.t=='gem'?'#f8f':'#fd4',10);if(o.t=='letter'&&advanceSpell())return;}}
  for(const o of objs)if(o.t=='ammo'&&!o.got){const sx=o.x-dist;if(grabHit(sx+16,2*o.y-G)){o.got=1;ammo=Math.min(9,ammo+2);sound('coin');pops.push({x:o.x,y:2*o.y-G-24,t:'+2 TRASH',l:.9,col:'#8fe08f'});burst(sx+16,2*o.y-G,'#8fe08f',8)}}
  updateShots(dt);
  objs=objs.filter(o=>o.x-dist>-300&&!(o.dead&&(o.x-dist>W+60||o.fy>560)));
  if(P.alive&&Math.random()<.5)parts.push({x:170,y:Math.min(P.y+P.h,G),vx:-v*.3,vy:rnd(-40,0),l:.3,col:'#8a7',s:2})
 }
 for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=500*dt;p.l-=dt}for(const p of pops){p.y-=36*dt;p.l-=dt}for(const r of rings){r.r+=110*dt;r.l-=dt}for(const q of trail)q.l-=dt;
 celeb=Math.max(0,celeb-dt);trashToast=Math.max(0,trashToast-dt);spellNotice=Math.max(0,spellNotice-dt);
 if(S=='win'){if(Math.random()<.05)fw.push({x:rnd(100,W-100),y:H,ty:rnd(80,260),d:0,vy:-520,c:rnd(0,360)});if(Math.random()<.5)conf.push({x:rnd(0,W),y:-10,vx:rnd(-60,60),vy:rnd(120,300),r:rnd(0,6),vr:rnd(-8,8),w:rnd(6,11),h:rnd(4,8),c:hs(rnd(0,360),90,60),l:5})}
 for(const f of fw){if(f.d>0){f.d-=dt;continue}f.y+=f.vy*dt;if(Math.random()<.8)spk.push({x:f.x,y:f.y,vx:rnd(-10,10),vy:rnd(0,30),l:.3,c:f.c,s:2});
  if(f.y<=f.ty){f.done=1;for(let i=0;i<46;i++){const a=i/46*6.283,sp=rnd(90,230);spk.push({x:f.x,y:f.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:rnd(.8,1.4),c:f.c+rnd(-20,20),s:3})}}}
 fw=fw.filter(f=>!f.done);
 for(const s of spk){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=160*dt;s.vx*=.99;s.l-=dt}
 spk=spk.filter(s=>s.l>0);
 for(const c of conf){c.x+=c.vx*dt+Math.sin(t*3+c.r)*20*dt;c.y+=c.vy*dt;c.r+=c.vr*dt;c.l-=dt}
 conf=conf.filter(c=>c.l>0&&c.y<H+20);
 parts=parts.filter(p=>p.l>0);pops=pops.filter(p=>p.l>0);rings=rings.filter(r=>r.l>0);trail=trail.filter(q=>q.l>0);
}
const deckOn=()=>document.documentElement.classList.contains("phone-view");
function pill(a,b,w,h){x.fillStyle='rgba(8,6,24,.55)';x.beginPath();x.roundRect(a,b,w,h,12);x.fill();x.strokeStyle='rgba(255,255,255,.15)';x.lineWidth=1;x.stroke()}
function actionButtons(){x.save();x.fillStyle='rgba(8,6,24,.78)';x.beginPath();x.roundRect(730,78,92,30,9);x.fill();x.roundRect(830,78,102,30,9);x.fill();x.strokeStyle='rgba(255,255,255,.35)';x.stroke();x.stroke();x.fillStyle='#fff';x.textAlign='center';x.font='bold 12px system-ui';x.fillText('Ⅱ PAUSE',776,98);x.fillText('⌂ MENU',881,98);x.restore()}
function slideBtn(){if(mobileOn||deckOn())return;const bx=W-78,by=H-165;x.save();x.fillStyle='rgba(8,6,24,.72)';x.beginPath();x.arc(bx,by,38,0,7);x.fill();x.strokeStyle='#8ce0c0';x.lineWidth=3;x.stroke();x.fillStyle='#fff';x.textAlign='center';x.font='bold 23px system-ui';x.fillText('⇩',bx,by+7);x.font='bold 11px system-ui';x.fillStyle='#8ce0c0';x.fillText('SLIDE',bx,by+54);x.restore()}
function hud(){
 if(loot!=hl){hl=loot;bump=1}
 pill(14,12,330,74);pill(W-214,12,200,58);
 const cw=Math.abs(Math.cos(t*3))*9+2;x.fillStyle='#ffd23f';x.beginPath();x.ellipse(36,36,cw,11,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.fillRect(35,31,2,5);
 x.fillStyle='#fff';x.textAlign='left';x.font='bold '+((22+bump*6)|0)+'px system-ui,sans-serif';x.fillText(loot,56,43);
 x.font='13px system-ui,sans-serif';x.fillStyle='#cde';x.fillText(spellActive?((runMode==='free'?'FREE RUN · ':'')+'SPELLING · WORD '+Math.min(spellWordIndex+1,spellWords.length)+'/'+spellWords.length):'MAP '+(lvl+1)+'/'+NM+' · '+M[0]+' · '+DF[diff].n+' · '+(runMode==='free'?'FREE RUN':'INFINITE RUNNER'),26,62,306);
 const fr=spellActive?(spellWordIndex>=spellWords.length?1:spellLetterIndex/(spellWords[spellWordIndex]?.length||1)):(dist%LEN)/LEN;x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.roundRect(26,70,300,6,3);x.fill();
 let pg=x.createLinearGradient(26,0,326,0);pg.addColorStop(0,'#ff8a3d');pg.addColorStop(1,'#ffd23f');x.fillStyle=pg;x.beginPath();x.roundRect(26,70,Math.max(6,300*fr),6,3);x.fill();
 x.fillStyle='#fff';x.beginPath();x.arc(26+300*fr,73,5,0,7);x.fill();
 if(spellActive){const wi=Math.min(spellWordIndex,Math.max(0,spellWords.length-1)),word=spellWords[wi]||'',tile=30,gap=5,total=word.length*(tile+gap)-gap,left=(W-total)/2;center((runMode==='free'?'FREE RUN · ':'')+'COLLECT THE LETTERS IN ORDER',103,14,'#9fe9d5');for(let i=0;i<word.length;i++){const bx=left+i*(tile+gap);x.fillStyle=i<spellLetterIndex?'#4ad7b2':'rgba(255,255,255,.12)';x.beginPath();x.roundRect(bx,112,tile,32,7);x.fill();x.strokeStyle=i<spellLetterIndex?'#dffff6':'rgba(255,255,255,.35)';x.lineWidth=1.5;x.stroke();x.textAlign='center';x.font='bold 20px system-ui';x.fillStyle=i<spellLetterIndex?'#07382d':'#fff';x.fillText(i<spellLetterIndex?word[i]:'·',bx+tile/2,135)}if(spellNotice>0)center('WORD COMPLETE!  '+spellCompletedName,166,22,'#a7ffe4')}
 for(let i=0;i<NM;i++){x.fillStyle=i<lvl?'#ffd23f':i==lvl?'#fff':'rgba(255,255,255,.25)';x.fillRect(360+i*4,18,3,i==lvl?9+Math.sin(t*6)*1.5:7)}
 x.textAlign='right';x.fillStyle='#fff';x.font='bold 22px system-ui,sans-serif';x.fillText(Math.floor(dist/10)+' m',W-28,40);
 x.font='14px system-ui,sans-serif';x.fillStyle='#ffd23fcc';x.fillText('BEST '+hi,W-28,60);pill(574,490,154,34);if(dumpsterIcon.complete&&dumpsterIcon.naturalWidth)x.drawImage(dumpsterIcon,576,487,34,34);x.textAlign='left';x.font='bold 15px system-ui,sans-serif';x.fillStyle='#ffe8a0';x.fillText('TRASH  '+trashCount,608,512);if(trashToast>0){x.globalAlpha=Math.min(1,trashToast*2);pill(551,450,177,30);x.textAlign='center';x.font='bold 12px system-ui,sans-serif';x.fillStyle='#ffe8a0';x.fillText('LEVEL COIN COLLECTED!',639,470);x.globalAlpha=1}if(S=='play'||S=='platformer'){spinBtn();slideBtn();actionButtons();if(S=='play')throwBtn()}
}
const TL={how:[20,12,140,30],ani:[W-170,12,150,30],gx:W/2-238,gy:158,gw:92,gh:34,gg:4,bio:288,dy:298,dh:26,dw:150,dg:10,mx:W/2-242,my:332,cw:115,cg:8,ch:120,th:83,spl:[W/2-100,458,200,22],panel:[W/2-256,148,512,340]};let modeHover=-1,lastMode='runner';const modeImgs=['img/mode-runner.webp','img/mode-platformer.webp','img/mode-free.webp','img/mode-spelling.webp'].map(u=>{const i=new Image();i.src=u;return i});
function inRect(px,py,r){return px>=r[0]&&px<=r[0]+r[2]&&py>=r[1]&&py<=r[1]+r[3]}
function tlChar(px,py){for(let i=0;i<CH.length;i++){const col=i%5,row=Math.floor(i/5);if(inRect(px,py,[TL.gx+col*(TL.gw+TL.gg),TL.gy+row*(TL.gh+TL.gg),TL.gw,TL.gh]))return i}return -1}
function tlDiff(px,py){for(let i=0;i<3;i++)if(inRect(px,py,[W/2-(3*TL.dw+2*TL.dg)/2+i*(TL.dw+TL.dg),TL.dy,TL.dw,TL.dh]))return i;return -1}
function tlMode(px,py){for(let i=0;i<4;i++)if(inRect(px,py,[TL.mx+i*(TL.cw+TL.cg),TL.my,TL.cw,TL.ch]))return i;return -1}
function drawMute(){const[bx,by,bw,bh]=MUTE;x.save();x.fillStyle='rgba(8,6,24,.72)';x.beginPath();x.roundRect(bx,by,bw,bh,9);x.fill();x.strokeStyle=muted?'rgba(255,120,120,.8)':'rgba(255,210,63,.6)';x.lineWidth=1.5;x.stroke();
 x.translate(bx+bw/2-4,by+bh/2);x.fillStyle=muted?'#ff9a9a':'#ffd23f';x.beginPath();x.moveTo(-9,-4);x.lineTo(-4,-4);x.lineTo(3,-10);x.lineTo(3,10);x.lineTo(-4,4);x.lineTo(-9,4);x.closePath();x.fill();
 x.strokeStyle=muted?'#ff9a9a':'#ffd23f';x.lineWidth=2;x.lineCap='round';
 if(muted){x.beginPath();x.moveTo(8,-5);x.lineTo(16,5);x.moveTo(16,-5);x.lineTo(8,5);x.stroke()}else{x.beginPath();x.arc(4,0,6,-.9,.9);x.stroke();x.beginPath();x.arc(4,0,11,-.9,.9);x.stroke()}
 x.restore()}
function center(a,y,sz,col,mw=900){x.save();x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=sz*.35+3;x.fillStyle=col||'#fff';x.font='bold '+sz+'px system-ui,sans-serif';x.textAlign='center';x.fillText(a,W/2,y,mw);x.restore()}
// ---------------------------------------------------------------- MAP GALLERY
const thumbs=[],WXN=['clear','rain','snow','fog','embers','fireflies','storm','petals','bubbles','sandstorm','meteors'],HZN={c:'cops',b:'barrels',h:'hangers',s:'jets'};
let clr=[];try{clr=JSON.parse(localStorage.getItem('rb4k_clr')||'[]')}catch(e){}
let clrF=[],clrP=[];try{clrF=JSON.parse(localStorage.getItem('rb4k_clrf')||'[]');clrP=JSON.parse(localStorage.getItem('rb4k_clrp')||'[]')}catch(e){}
const CLRS=()=>[clr,clrF,clrP],CLRK=['rb4k_clr','rb4k_clrf','rb4k_clrp'];
function mark(i,m=S==='platformer'?2:runMode==='free'?1:0){const a=CLRS()[m];if(!a[i]){a[i]=1;try{localStorage.setItem(CLRK[m],JSON.stringify(a))}catch(e){}}}
let galMode=0;const thumbsF=[],thumbsP=[],GN=()=>galMode==2?10:NM,GTH=()=>galMode==2?thumbsP:galMode==1?thumbsF:thumbs,GNAME=i=>galMode==2?PLAT_NAMES[i]:galMode==1?LF[i][0]:LV[i][0],GTABS=[['INFINITE RUNNER',236],['FREE RUN',372],['PLATFORMER',476]];
function setGalMode(m){galMode=m;gSel=Math.max(0,Math.min(GN()-1,m==2?0:cp))}
function sc(){return loot*10+Math.floor((dist-base)/10)}
function genThumb(i){GTH()[i]=pic('img/maps/'+'rfp'[galMode]+(i+1)+'.webp')}
const GC=4,GP=12,GX=31,GY=72,GW=214,GH=120,GDX=228,GDY=134;
function cellRect(k){return[GX+(k%GC)*GDX,GY+Math.floor(k/GC)*GDY,GW,GH]}
function openGal(){gPrev=S;S='gallery';setGalMode(lastMode==='platformer'?2:lastMode==='free'?1:0)}
function closeGal(){S=gPrev}
function playMap(i){if(galMode==2){startPlatformer(i);return}if(galMode==1){cp=i;runMode='free';lastMode='free';spellActive=false;ammo=5;reset();S='play';t=0;return}cp=i;runMode='continuous';lastMode='runner';spellActive=false;reset();forestMode=false;S='play';t=0}
function galKey(e){const k=e.code;let h=1;
 if(k=='Tab'||k=='KeyE')setGalMode((galMode+(e.shiftKey?2:1))%3);else if(k=='KeyQ')setGalMode((galMode+2)%3);
 else if(k=='ArrowLeft'||k=='KeyA')gSel=Math.max(0,gSel-1);
 else if(k=='ArrowRight'||k=='KeyD')gSel=Math.min(GN()-1,gSel+1);
 else if(k=='ArrowUp'||k=='KeyW')gSel=Math.max(0,gSel-GC);
 else if(k=='ArrowDown'||k=='KeyS')gSel=Math.min(GN()-1,gSel+GC);
 else if(k=='PageUp')gSel=Math.max(0,gSel-GP);
 else if(k=='PageDown')gSel=Math.min(GN()-1,gSel+GP);
 else if(k=='Home')gSel=0;else if(k=='End')gSel=GN()-1;
 else if(k=='Enter'||k=='Space')playMap(gSel);
 else if(k=='Escape'||k=='KeyG'||k=='Backspace')closeGal();
 else h=0;if(h)e.preventDefault()}
function galClick(e,r){const px=(e.clientX-r.left)/r.width*W,py=(e.clientY-r.top)/r.height*H,pg=Math.floor(gSel/GP);
 if(py>=60&&py<=88){for(let q=0;q<3;q++){const bx=[196,372,476][q]}}if(py>=30&&py<=56){const xs=[[204,366],[372,482],[488,618]];for(let q=0;q<3;q++)if(px>=xs[q][0]&&px<=xs[q][1]){setGalMode(q);return}}
 if(py>=486&&py<=520){if(px>=31&&px<=131)closeGal();else if(px>=725&&px<=769)gSel=Math.max(0,gSel-GP);else if(px>=777&&px<=821)gSel=Math.min(GN()-1,gSel+GP);else if(px>=829&&px<=929)playMap(gSel);return}
 for(let k=0;k<GP;k++){const i=pg*GP+k;if(i>=GN())break;const [a,b,w,h]=cellRect(k);if(px>=a&&px<=a+w&&py>=b&&py<=b+h){if(i==gSel)playMap(i);else gSel=i;return}}}
function gbtn(a,b,w,h,txt,hot){x.fillStyle=hot?'#ffd23f':'rgba(255,255,255,.1)';x.beginPath();x.roundRect(a,b,w,h,9);x.fill();x.strokeStyle=hot?'#fff':'rgba(255,255,255,.3)';x.lineWidth=hot?2:1;x.stroke();x.fillStyle=hot?'#10102a':'#cde';x.font='bold 15px system-ui,sans-serif';x.textAlign='center';x.fillText(txt,a+w/2,b+h/2+5)}
function galBtn(){x.save();x.fillStyle='rgba(8,6,24,.6)';x.beginPath();x.roundRect(24,484,170,34,10);x.fill();x.strokeStyle='rgba(255,210,63,.6)';x.lineWidth=1.5;x.stroke();x.fillStyle='#ffd23f';for(let i=0;i<4;i++)x.fillRect(38+(i%2)*8,492+Math.floor(i/2)*8,6,6);x.font='bold 14px system-ui,sans-serif';x.textAlign='left';x.fillText('MAP GALLERY [G]',62,506);x.restore()}
function galHit(e,r){const px=(e.clientX-r.left)/r.width*W,py=(e.clientY-r.top)/r.height*H;return px>=24&&px<=194&&py>=484&&py<=518}
function drawAnimalGallery(){x.fillStyle='rgba(8,12,24,.55)';veil();x.save();x.shadowColor='#000';x.shadowBlur=8;x.font='800 40px '+FF;x.textAlign='center';x.fillStyle='#ffe08b';x.fillText('ANIMAL GALLERY',W/2,50);x.restore();center('Meet the river bandits',74,13,'#b9d8da');for(let i=0;i<CH.length;i++){const col=i%3,row=Math.floor(i/3),bx=28+col*304,by=91+row*104,selected=i===who,im=heroPic(i);x.save();x.beginPath();x.roundRect(bx,by,286,94,13);x.fillStyle=selected?'rgba(120,92,24,.62)':'rgba(16,24,40,.66)';x.fill();x.clip();if(ok(im))x.drawImage(im,bx-8,by-2,130,97.5);x.restore();x.beginPath();x.roundRect(bx,by,286,94,13);x.strokeStyle=selected?'#ffd23f':'rgba(255,255,255,.24)';x.lineWidth=selected?2:1;x.stroke();x.textAlign='left';x.font='bold 15px system-ui';x.fillStyle='#ffe08b';x.fillText(CH[i].n,bx+136,by+22);wrapCanvasText(CH[i].d,bx+136,by+39,144,14,4);if(selected){x.fillStyle='#ffd23f';x.font='bold 10px system-ui';x.fillText('SELECTED',bx+12,by+16)}}x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.roundRect(28,508,128,25,8);x.fill();x.textAlign='center';x.font='bold 12px system-ui';x.fillStyle='#fff';x.fillText('← BACK',92,525);center('Click an animal to choose',524,12,'#a9c9d1')}
const heroPics=[],facePics=[],heroPic=i=>heroPics[i]||(heroPics[i]=pic('img/hero-'+CH[i].kind+'.webp')),facePic=i=>facePics[i]||(facePics[i]=pic('img/face-'+CH[i].kind+'.webp'));
function wrapCanvasText(txt,x0,y0,maxW,lineH,maxLines){x.font='12px system-ui';x.fillStyle='#d8e4e4';const words=txt.split(' ');let line='',rows=[];for(const word of words){const test=line?line+' '+word:word;if(x.measureText(test).width>maxW&&line){rows.push(line);line=word}else line=test}if(line)rows.push(line);rows=rows.slice(0,maxLines);if(rows.length===maxLines&&words.length>0&&x.measureText(rows[rows.length-1]).width>maxW)rows[rows.length-1]=rows[rows.length-1].slice(0,-1)+'…';rows.forEach((r,i)=>x.fillText(r,x0,y0+i*lineH))}
function drawGallery(){x.fillStyle='rgba(8,8,20,.62)';veil();
 const pg=Math.floor(gSel/GP),pages=Math.ceil(GN()/GP),cl=CLRS()[galMode];let nclr=0;for(let i=0;i<GN();i++)if(cl[i])nclr++;
 x.save();x.textAlign='left';x.font='800 37px '+FF;let tg=x.createLinearGradient(0,20,0,50);tg.addColorStop(0,'#fff3a0');tg.addColorStop(1,'#ff9a3d');x.fillStyle=tg;x.shadowColor='#ff6a3d';x.shadowBlur=14;x.fillText('MAP GALLERY',31,50);x.restore();for(let q=0;q<3;q++){const xs=[[204,366],[372,482],[488,618]][q],on=q==galMode;x.fillStyle=on?'#ffd23f':'rgba(255,255,255,.1)';x.beginPath();x.roundRect(xs[0],30,xs[1]-xs[0],26,8);x.fill();x.strokeStyle=on?'#fff':'rgba(255,255,255,.3)';x.lineWidth=1;x.stroke();x.fillStyle=on?'#10102a':'#cde';x.font='bold 12px system-ui,sans-serif';x.textAlign='center';x.fillText(GTABS[q][0],(xs[0]+xs[1])/2,47)}
 x.textAlign='right';x.font='bold 13px system-ui,sans-serif';x.fillStyle='#ffd23f';x.fillText('CLEARED '+nclr+'/'+GN()+'  ·  PAGE '+(pg+1)+'/'+pages,W-31,34);x.font='11px system-ui,sans-serif';x.fillStyle='#c4d8f4';x.fillText('Arrows select · TAB switch type · ENTER play · ESC back',W-31,60);
 let budget=12;
 for(let k=0;k<GP;k++){const i=pg*GP+k;if(i>=GN())break;if(!GTH()[i]&&budget>0){genThumb(i);budget--}
  const [a,b,w,h]=cellRect(k),sel=i==gSel;
  x.save();x.beginPath();x.roundRect(a,b,w,h,10);x.clip();
  if(ok(GTH()[i]))x.drawImage(GTH()[i],a,b,w,h);else{x.fillStyle='#161230';x.fillRect(a,b,w,h)}
  let lg=x.createLinearGradient(0,b+h-40,0,b+h);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(0,0,0,.75)');x.fillStyle=lg;x.fillRect(a,b+h-40,w,40);
  x.restore();
  x.textAlign='left';x.fillStyle='#fff';x.font='bold 13px system-ui,sans-serif';x.fillText(GNAME(i),a+9,b+h-9);
  x.fillStyle='rgba(8,6,24,.7)';x.beginPath();x.roundRect(a+6,b+6,34,20,6);x.fill();x.fillStyle='#ffd23f';x.font='bold 12px system-ui,sans-serif';x.textAlign='center';x.fillText('#'+(i+1),a+23,b+20);
  if(cl[i]){x.fillStyle='#ffd23f';star(a+w-18,b+18,10,0);x.fill();x.strokeStyle='#7a4a10';x.lineWidth=2;x.stroke()}
  if(sel){x.save();x.shadowColor='#ffd23f';x.shadowBlur=14+4*Math.sin(t*5);x.strokeStyle='#ffd23f';x.lineWidth=3;x.beginPath();x.roundRect(a,b,w,h,10);x.stroke();x.restore()}
  else{x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=1;x.beginPath();x.roundRect(a,b,w,h,10);x.stroke()}}
 void budget;
 let hz,ens,wxl,m=galMode==1?LF[gSel]:LV[gSel];
 if(galMode==2){hz='spikes, pits, springs, saws, fire';ens='walkers, spikies, hoppers, flyers, chargers';wxl='Day '+(gSel+1)}
 else{const T=galMode==1?HZF:HZ,E2=galMode==1?ENPF:ENP;hz=[...new Set(T[gSel])].filter(k=>k!='e').map(k=>HZN[k]).join(', ');const en=E2[gSel].map(n=>EN[n].n);ens=en.length>5?en.slice(0,4).join(', ')+' +'+(en.length-4)+' more':en.join(', ');wxl=WXN[m[3]]+'  ·  '+(m[4]>.55?'Daytime':m[4]>.2?'Dusk':'Night')}
 x.textAlign='center';x.fillStyle='#fff';x.font='bold 17px system-ui,sans-serif';x.fillText(['MAP ','FOREST ','LEVEL '][galMode]+(gSel+1)+' · '+GNAME(gSel)+(cl[gSel]?'  ★':''),432,498);
 x.font='12px system-ui,sans-serif';x.fillStyle='#c4d8f4';x.fillText('Hazards: '+(hz||'none')+'  ·  '+(galMode==2?'':'Weather: ')+wxl,432,515);x.fillText('Enemies: '+ens,432,531);
 gbtn(31,486,100,34,'◀ BACK',false);gbtn(725,486,44,34,'◀',false);gbtn(777,486,44,34,'▶',false);gbtn(829,486,100,34,'PLAY ▶',true)}
function celebrate(n){celeb=2;celN=n;
 for(let i=0;i<110;i++)conf.push({x:rnd(0,W),y:rnd(-200,-10),vx:rnd(-60,60),vy:rnd(120,300),r:rnd(0,6),vr:rnd(-8,8),w:rnd(6,11),h:rnd(4,8),c:hs(rnd(0,360),90,60),l:5});
 for(let i=0;i<5;i++)fw.push({x:rnd(120,W-120),y:H,ty:rnd(80,250),d:i*.28,vy:-520,c:rnd(0,360)})}
function star(cx,cy,r,rot){x.beginPath();for(let i=0;i<10;i++){const a=rot+i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.closePath()}
function celebFX(){
 if(!(conf.length||spk.length||fw.length||celeb>0))return;
 x.save();const p=2-celeb;
 if(celeb>0&&S=='play'){const a=Math.min(1,celeb);
  x.save();x.globalCompositeOperation='lighter';x.translate(W/2,205);x.rotate(t*.6);x.fillStyle='rgba(255,220,100,'+a*.13+')';for(let i=0;i<14;i++){x.rotate(Math.PI/7);x.beginPath();x.moveTo(0,0);x.lineTo(-34,-480);x.lineTo(34,-480);x.fill()}x.restore();
  let gv=x.createRadialGradient(W/2,H/2,H*.4,W/2,H/2,H);gv.addColorStop(0,'rgba(255,210,80,0)');gv.addColorStop(1,'rgba(255,210,80,'+a*.3+')');x.fillStyle=gv;x.fillRect(0,0,W,H)}
 x.globalCompositeOperation='lighter';
 for(const f of fw){if(f.d>0)continue;x.fillStyle='#fff';x.fillRect(f.x-2,f.y,4,10)}
 for(const s of spk){x.globalAlpha=Math.min(1,s.l*1.5);x.fillStyle=hs(s.c,100,62);x.fillRect(s.x-s.s/2,s.y-s.s/2,s.s,s.s)}
 x.globalAlpha=1;x.globalCompositeOperation='source-over';
 for(const c of conf){x.save();x.translate(c.x,c.y);x.rotate(c.r);x.fillStyle=c.c;x.fillRect(-c.w/2,-c.h/2,c.w,c.h*Math.abs(Math.cos(c.r*2))+1);x.restore()}
 if(celeb>0&&S=='play'){
  const al=Math.min(1,celeb*1.6),k=Math.min(1,p/.35),sc=k<1?(1-Math.pow(1-k,3))*1.15:1.15-.15*Math.min(1,(p-.35)*4);
  x.globalAlpha=al;
  for(let i=0;i<3;i++){const ss=Math.max(0,Math.min(1,(p-.12*i-.1)*4)),cx2=W/2+(i-1)*76,cy2=i==1?112:128,r=(i==1?30:22)*ss*(1+Math.sin(t*6+i)*.05);x.fillStyle='#ffd23f';x.strokeStyle='#7a4a10';x.lineWidth=4;star(cx2,cy2,r,t*(i-1)*.8+(1-ss)*3);x.fill();x.stroke()}
  x.save();x.translate(W/2,200);x.scale(sc,sc);x.font='bold 56px system-ui,sans-serif';x.textAlign='center';x.lineJoin='round';x.lineWidth=9;x.strokeStyle='#2a0f1f';let tg=x.createLinearGradient(0,-44,0,8);tg.addColorStop(0,'#fff3a0');tg.addColorStop(1,'#ff9a3d');x.shadowColor='#ff6a3d';x.shadowBlur=22;const tt='MAP '+celN+' CLEARED!';x.strokeText(tt,0,0);x.fillStyle=tg;x.fillText(tt,0,0);x.restore();
  x.font='bold 22px system-ui,sans-serif';x.textAlign='center';x.fillStyle='#fff';x.fillText('+10 LOOT BONUS',W/2,244);
  x.globalAlpha=1;
  const hq=at(dist+P.x+20,P.y+P.h/2);for(let i=0;i<6;i++){const ang=t*5+i*Math.PI/3,sx3=hq[0]+Math.cos(ang)*52,sy3=hq[1]+Math.sin(ang)*46,sr=3+Math.abs(Math.sin(t*8+i))*3;x.fillStyle='#fff6b0';x.fillRect(sx3-sr,sy3-1,sr*2,2);x.fillRect(sx3-1,sy3-sr,2,sr*2)}}
 x.restore()}
function drawIntro(){const q=introT;x.save();const a=Math.min(1,q/1.2)*Math.min(1,Math.max(0,(15-q)/.6));x.globalAlpha=a;logo(W/2,64,58);x.restore();
 x.save();x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=6;center('tap or press SPACE to skip',506,13,'rgba(255,255,255,.8)');x.restore();x.fillStyle='rgba(255,255,255,.22)';x.fillRect(40,522,880,3);x.fillStyle='#ffd23f';x.fillRect(40,522,880*Math.min(1,q/15),3)}
/* the name of the game, in worn gold */
function logo(cx,y,sz){x.save();x.font='800 '+sz+'px '+FF;x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';try{x.letterSpacing=(sz*.035)+'px'}catch(e){}const T='ELK RIVER BANDIT',w=x.measureText(T).width,g=x.createLinearGradient(0,y-sz*.72,0,y);g.addColorStop(0,'#fff6d2');g.addColorStop(.38,'#f3c65a');g.addColorStop(.52,'#b8761f');g.addColorStop(.60,'#e0a23a');g.addColorStop(1,'#ffdf8a');const px=cx-sz*.32;x.shadowColor='rgba(0,0,0,.75)';x.shadowBlur=sz*.28;x.shadowOffsetY=sz*.05;x.lineWidth=sz*.13;x.strokeStyle='#1c0f08';x.strokeText(T,px,y);x.shadowBlur=0;x.shadowOffsetY=0;x.lineWidth=sz*.05;x.strokeStyle='#6a3d12';x.strokeText(T,px,y);x.fillStyle=g;x.fillText(T,px,y);
 const bx=px+w/2+sz*.10,bw=sz*.62,bh=sz*.40,by=y-sz*.68;x.fillStyle='#1c0f08';x.beginPath();x.roundRect(bx-2,by-2,bw+4,bh+4,sz*.1);x.fill();x.fillStyle=g;x.beginPath();x.roundRect(bx,by,bw,bh,sz*.08);x.fill();x.fillStyle='#1c0f08';x.font='800 '+sz*.40+'px '+FF;try{x.letterSpacing='0px'}catch(e){}x.textAlign='center';x.textBaseline='middle';x.fillText('4K',bx+bw/2,by+bh/2+sz*.03);x.restore()}
function drawPauseOverlay(){head('PAUSED',220);x.fillStyle='rgba(20,22,34,.72)';x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=1.25;for(const a of[285,495]){x.beginPath();x.roundRect(a,290,180,62,12);x.fill();x.stroke()}x.fillStyle='#fff';x.font='bold 18px system-ui,sans-serif';x.textAlign='center';x.fillText('RESUME',375,328);x.fillText('BACK TO MENU',585,328);center('P / ESC to resume',380,14,'#c8dcf4')}
function head(s,y,col='#ffd23f',sz=62){x.save();x.shadowColor='rgba(0,0,0,.75)';x.shadowBlur=16;x.font='800 '+sz+'px '+FF;x.textAlign='center';x.fillStyle=col;x.fillText(s,W/2,y);x.restore()}
function drawFunnyOverlay(){head('INTERMISSION',118);const im=heroPic(who);if(ok(im)){const w=344,h=258;x.save();x.translate(W/2,282);x.rotate(-.035+Math.sin(t*1.4)*.006);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=28;x.shadowOffsetY=12;x.fillStyle='#f4f0e4';x.fillRect(-w/2-13,-h/2-13,w+26,h+58);x.shadowColor='transparent';x.drawImage(im,-w/2,-h/2,w,h);x.fillStyle='#3a332a';x.font='italic 600 20px Georgia,"Times New Roman",serif';x.textAlign='center';x.fillText(CH[who].n+(platOn()?', level ':', map ')+funnyLevel,0,h/2+28);x.restore()}center((platOn()?'LEVEL ':'MAP ')+funnyLevel+' CLEARED',484,18,'#fff');center('TAP OR PRESS SPACE TO CONTINUE',510,14,'#c8dcf4')}
function drawTutorial(){const stage=Math.floor(tutorialTime/2.4)%3,labels=['JUMP OVER TROUBLE','SLIDE UNDER LOW STUFF','SPIN TO BONK ENEMIES'],lines=['SPACE / ↑ or tap left: jump, up to three times.','↓ / S or the slide button: glide beneath obstacles.','X / SHIFT: spin into enemies to bonk them.'];x.fillStyle='rgba(12,12,26,.80)';x.beginPath();x.roundRect(430,92,496,356,18);x.fill();x.strokeStyle='rgba(255,210,63,.75)';x.lineWidth=1.5;x.stroke();x.textAlign='left';x.font='800 38px '+FF;x.fillStyle='#ffd23f';x.fillText('HOW TO PLAY',456,142);
 for(let i=0;i<3;i++){const y=166+i*62,on=i===stage;x.fillStyle=on?'rgba(255,210,63,.20)':'rgba(255,255,255,.05)';x.beginPath();x.roundRect(450,y,456,54,10);x.fill();x.fillStyle=on?'#fff':'#b8c4dc';x.font='bold 16px system-ui';x.fillText(labels[i],466,y+23);x.font='13px system-ui';x.fillStyle=on?'#ffe9a8':'#93a2c0';x.fillText(lines[i],466,y+42)}
 x.font='13px system-ui';x.fillStyle='#c8dcf4';['T / F: throw trash at anything in the way','B: switch between the side and chase cameras','C animal  ·  G map gallery  ·  M mute  ·  P pause  ·  , settings'].forEach((s,i)=>x.fillText(s,466,376+i*21));center('CLICK ANYWHERE TO RETURN',500,14,'#ffd23f')}
function drawReadyOverlay(){x.fillStyle='rgba(12,12,26,.76)';x.beginPath();x.roundRect(120,168,720,130,16);x.fill();x.strokeStyle='rgba(255,210,63,.75)';x.lineWidth=1.5;x.stroke();center('PRE-LEVEL PEP TALK',201,16,'#ffd23f');center('“'+quip+'”',244,22,'#fff');center('Starting in '+Math.max(1,Math.ceil(readyClock))+'… tap or press SPACE to start',277,14,'#c4d8f4')}
const platOn=()=>S==='platformer'||S==='platdead'||S==='platwin'||(S==='pause'&&pausedFrom==='platformer')||(S==='ready'&&readyFor==='platformer')||(S==='funny'&&(funnyNext==='platformer'||funnyNext==='ready'||funnyNext==='platwin'));
/* words that belong to a place in the world */
const at=(px,py)=>{const q=window.erb3d.spot(px,py);return[(q[0]*VW-OX)/K,(q[1]*VH-OY)/K]};
function say(s,px,py,col,sz=18,a=1){const e=window.erb3d;if(!e||!e.now)return;const[hx,hy]=at(px,py);x.globalAlpha=a;x.font='bold '+sz+'px system-ui,sans-serif';x.textAlign='center';x.lineJoin='round';x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.65)';x.strokeText(s,hx,hy);x.fillStyle=col;x.fillText(s,hx,hy);x.globalAlpha=1}
function waiting(){const e=window.erb3d,m=e&&e.err;x.fillStyle=S==='intro'||!e||!e.now?'#07080e':'rgba(7,8,14,.5)';veil();if(S==='intro'||!e||!e.now)logo(W/2,240,72);const w=Object.keys(tables).length&&platOn()&&plat?PLAT_NAMES[plat.level]:S==='spelltest'?'the classroom':S==='intro'?'the river':(M||LV[0])[0];x.save();x.translate(W/2-0,310);x.rotate((performance.now()/900)%1*6.283);x.strokeStyle='rgba(255,210,63,.95)';x.lineWidth=4;x.lineCap='round';x.beginPath();x.arc(0,0,15,0,4.4);x.stroke();x.restore();center(m?'That did not load. Trying again…':'Building '+w+'…',360,16,'#ffe9a8')}
function draw(){if(S==='title')forestMode=false;M=CUR()[Math.min(lvl,NM-1)];const e=window.erb3d;if(!e||e.busy||!e.now){if(S!=='funny'&&S!=='gallery'&&S!=='animalgallery'&&S!=='pause'){waiting();return}}
 if(S==='spelltest'){drawSpellTest();return}if(S==='intro'){drawIntro();return}if(S==='animalgallery'){drawAnimalGallery();return}if(S==='gallery'){drawGallery();return}
 if(platOn()){drawPlatformer();if(S==='pause')drawPauseOverlay();if(S==='funny')drawFunnyOverlay();if(S==='ready')drawReadyOverlay();if(S==='platdead'){head('WOMP WOMP WOMP',220);center('The gang has discovered gravity.',270,21);center('CLICK OR SPACE TO RETRY THIS LEVEL',330,17,'#fff');center('Click the right side to return to the start screen.',365,14,'#c8dcf4')}if(S==='platwin'){head('ALL 10 LEVELS CLEARED!',230);center('A wildly unreasonable amount of platforming.',270,18);center('Press SPACE or click to play again.',310,18,'#fff')}return}
 if(S!=='title'&&S!=='tutorial')for(const p of pops)say(p.t,p.x,p.y,p.col,18,Math.min(1,p.l*2));
 if(dflash>0){let rv=x.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*1.05);rv.addColorStop(0,'rgba(255,0,40,0)');rv.addColorStop(1,'rgba(190,10,24,'+dflash*.42+')');x.fillStyle=rv;veil()}
 if(S!='title'&&S!='tutorial'&&S!='funny')hud();
 if(S=='play'&&banner>0&&banner<=3){const k=Math.min(1,(3-banner)*3),a=Math.min(1,banner,k),sl=(1-k)*-120;x.globalAlpha=a;x.save();x.translate(sl,0);
  let bg=x.createLinearGradient(0,0,W,0);bg.addColorStop(0,'rgba(0,0,0,0)');bg.addColorStop(.25,'rgba(0,0,0,.45)');bg.addColorStop(.75,'rgba(0,0,0,.45)');bg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=bg;x.fillRect(0,118,W,136);
  x.fillStyle='#ffd23f';x.fillRect(W/2-170,126,340,2);x.fillRect(W/2-170,246,340,2);
  center('MAP '+(lvl+1)+' OF '+NM,150,24,'#ffd23f');head(M[0].toUpperCase(),204,'#fff',60);center([...new Set(CURHZ()[Math.min(lvl,NM-1)])].map(k=>k=='e'?CURENP()[Math.min(lvl,NM-1)].map(n=>EN[n].n).join('/'):({c:forestMode?'rangers':'cops',b:forestMode?'rolling logs':'rolling barrels',h:forestMode?'hanging hazards: slide':'hangers: slide',s:forestMode?'geysers':'pulsing jets'})[k]).join(' · '),232,18,'#c4d8f4');x.restore();x.globalAlpha=1}
 if(flash>0){x.fillStyle='rgba(255,255,255,'+flash*.5+')';veil()}
 if(S=='spellwin'){head('WORD BANDIT!',200,'#8fffe0');center('You spelled every word!',257,23,'#fff');center(spellWords.length+' words completed',304,18,'#c9f7eb');center('CLICK OR PRESS SPACE TO PLAY AGAIN',364,16,'#ffe08b')}
 if(S=='win'){for(let i=0;i<40;i++){x.fillStyle=hs(i*37,90,60);x.fillRect((i*97+t*60)%W,(i*53+t*140*(1+i%3*.3))%H,6,10)}head('YOU PULLED OFF THE HEIST!',220,'#ffd23f',66);center('All '+NM+' maps cleared  ·  Loot '+loot,276,24);if(Math.sin(t*4)>0)center('PRESS SPACE OR TAP TO PLAY AGAIN',340,20)}
 if(S=='title'){
  const btn=(r,label,o={})=>{const[bx,by,bw,bh]=r;x.save();x.fillStyle=o.fill||'rgba(8,6,24,.72)';x.beginPath();x.roundRect(bx,by,bw,bh,o.rad||10);x.fill();x.strokeStyle=o.stroke||'rgba(255,210,63,.6)';x.lineWidth=o.lw||1.25;x.stroke();x.fillStyle=o.col||'#ffd23f';x.font='bold '+(o.sz||13)+'px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(label,bx+bw/2,by+bh/2+1);x.restore()};
  /* title */
  logo(W/2,112,84);
  {const a1=NM+' MAPS · ONE LONG HEIST ALONG THE RIVER  ·  ',a2='AND SPELLING GAMES!!!';x.save();x.font='bold 15px system-ui,sans-serif';x.textAlign='left';const w1=x.measureText(a1).width,w2=x.measureText(a2).width,x0=W/2-(w1+w2)/2;x.fillStyle='#b9c8ff';x.fillText(a1,x0,140);x.shadowColor='#4af0c8';x.shadowBlur=8;x.fillStyle='#7ff0d0';x.fillText(a2,x0+w1,140);x.restore()}
  x.save();x.font='600 13px system-ui,sans-serif';x.textAlign='center';x.shadowColor='#000';x.shadowBlur=6;x.fillStyle='#e6ecff';x.fillText('Produced by Jack Orville Rose Jr',W/2,H-10);x.restore();
  /* top-left utility buttons */
  btn(TL.how,'? HOW TO PLAY');btn(TL.ani,'ANIMAL GALLERY');
  /* control panel */
  x.fillStyle='rgba(8,6,26,.62)';x.beginPath();x.roundRect(...TL.panel,18);x.fill();x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=1;x.stroke();
  /* animal picker: name only, bio is shown on one line below */
  for(let i=0;i<CH.length;i++){const col=i%5,row=Math.floor(i/5),cx0=TL.gx+col*(TL.gw+TL.gg),cy0=TL.gy+row*(TL.gh+TL.gg),sel=i==who,hov=i==bioHover;
   x.fillStyle=sel?'rgba(255,210,63,.24)':hov?'rgba(255,255,255,.13)':'rgba(255,255,255,.06)';x.beginPath();x.roundRect(cx0,cy0,TL.gw,TL.gh,10);x.fill();x.strokeStyle=sel?'#ffd23f':hov?'rgba(255,255,255,.5)':'rgba(255,255,255,.2)';x.lineWidth=sel?2:1;x.stroke();
   {const im=facePic(i);if(ok(im)){x.save();x.beginPath();x.roundRect(cx0+1,cy0+1,36,TL.gh-2,9);x.clip();x.drawImage(im,cx0+1,cy0-1,36,36);x.restore()}}
   x.textAlign='left';x.textBaseline='middle';x.fillStyle=sel?'#fff':'#cfd9f0';x.font='bold 12px system-ui,sans-serif';x.fillText(CH[i].n.split(' ')[0].toUpperCase(),cx0+39,cy0+TL.gh/2+1,TL.gw-43);x.textBaseline='alphabetic'}
  {const k=bioHover>=0?bioHover:who;let line=CH[k].n+' — '+CH[k].d;x.font='13px system-ui,sans-serif';x.textAlign='center';let fs=13;while(x.measureText(line).width>TL.panel[2]-28&&fs>10){fs--;x.font=fs+'px system-ui,sans-serif'}x.fillStyle='#ffe39a';x.fillText(line,W/2,TL.bio)}
  /* difficulty */
  for(let i=0;i<3;i++){const bx=W/2-(3*TL.dw+2*TL.dg)/2+i*(TL.dw+TL.dg),sel=i==diff,d=DF[i];btn([bx,TL.dy,TL.dw,TL.dh],d.n,{fill:sel?d.col:'rgba(255,255,255,.08)',stroke:sel?'#fff':'rgba(255,255,255,.28)',lw:sel?2.5:1,col:sel?'#10102a':'#cfd9f0',sz:14,rad:9})}
  /* game-mode cards: click one to start */
  {const MODES=[['INFINITE RUNNER','Auto-run · jump'],['PLATFORMER','10 levels'],['FREE RUN','60 maps'],['SPELLING TEST','Watch · hide · spell']];
   for(let i=0;i<4;i++){const bx=TL.mx+i*(TL.cw+TL.cg),by=TL.my,bw=TL.cw,bh=TL.ch,hv=modeHover==i,im=modeImgs[i],iw=bw-8;
    x.save();x.fillStyle=hv?'rgba(255,210,63,.2)':'rgba(255,255,255,.07)';x.beginPath();x.roundRect(bx,by,bw,bh,12);x.fill();
    x.save();x.beginPath();x.roundRect(bx+4,by+4,iw,TL.th,9);x.clip();if(im.complete&&im.naturalWidth)x.drawImage(im,bx+4,by+4,iw,TL.th);else{x.fillStyle='#1a2236';x.fillRect(bx+4,by+4,iw,TL.th)}
    if(hv){x.fillStyle='rgba(0,0,0,.3)';x.fillRect(bx+4,by+4,iw,TL.th);x.fillStyle='#ffd23f';x.beginPath();x.moveTo(bx+bw/2-11,by+4+TL.th/2-15);x.lineTo(bx+bw/2+15,by+4+TL.th/2);x.lineTo(bx+bw/2-11,by+4+TL.th/2+15);x.fill()}
    x.restore();x.strokeStyle=hv?'#ffd23f':'rgba(255,210,63,.5)';x.lineWidth=hv?2.5:1.5;x.beginPath();x.roundRect(bx,by,bw,bh,12);x.stroke();
    x.textAlign='center';x.font='bold 11px system-ui,sans-serif';x.fillStyle=hv?'#fff':'#ffe9a8';x.fillText(MODES[i][0],bx+bw/2,by+4+TL.th+16);x.font='10px system-ui,sans-serif';x.fillStyle='#aab6d6';x.fillText(MODES[i][1],bx+bw/2,by+4+TL.th+29);x.restore()}}
  btn(TL.spl,spellingMode?'SPELLING MODE: ON':'SPELLING MODE: OFF',{sz:12,rad:9,fill:spellingMode?'rgba(70,220,180,.28)':'rgba(255,255,255,.06)',stroke:spellingMode?'#63e7c5':'rgba(255,255,255,.3)',col:spellingMode?'#d8fff3':'#cfd9f0',lw:spellingMode?2:1});
  /* footer */
  if(spellingMode){center(spellError||'Paste words above, then click a game mode',536,13,spellError?'#ffb89d':'#a7e9db')}else center('SPACE: infinite runner  ·  ← → difficulty  ·  C animal  ·  G map gallery  ·  T throw  ·  M mute',506,12,'#aab6d6');
  x.save();x.textAlign='right';x.font='bold 16px system-ui,sans-serif';x.shadowColor='#ffd23f';x.shadowBlur=10;x.fillStyle='#ffe9a8';x.fillText('JORJ26',W-24,H-22);x.restore()}
 if(S=='over'){{const fl=Math.sin(t*5)*.5+.5,sg=x.createRadialGradient(0,0,10,0,0,480),s2=x.createRadialGradient(W,0,10,W,0,480);sg.addColorStop(0,'rgba(255,40,40,'+.30*fl+')');sg.addColorStop(1,'rgba(0,0,0,0)');s2.addColorStop(0,'rgba(40,90,255,'+.30*(1-fl)+')');s2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sg;x.fillRect(0,0,W,H);x.fillStyle=s2;x.fillRect(0,0,W,H)}
  head('BUSTED!',232,'#ff5a4a',96);center('Difficulty: '+DF[diff].n+'   (◀ ▶ to change)  ·  '+CH[who].n+' (C to switch)  ·  G: gallery',384,16,'#c4d8f4');
  center('Loot '+loot+'  ·  '+Math.floor(dist/10)+' m  ·  Score '+sc(),284,24);
  if(t>.6&&Math.sin(t*4)>0)center('RETRY FROM MAP '+(cp+1)+' · SPACE OR TAP',340,20)}
 if(S=='title'||S=='over'||S=='win')galBtn();if(S==='tutorial')drawTutorial();if(S==='funny')drawFunnyOverlay();if(S==='ready')drawReadyOverlay();
 if(S==='pause')drawPauseOverlay()
 celebFX();
}
function drawPlatformer(){const cam=plat.camera;for(const e of plat.enemies)if(!e.dead&&e.kind=='charger'&&e.warn&&e.x-cam>-70&&e.x-cam<W+70)say('!',e.x+22,G-108,'#ffec6a',24);for(const f of plat.fx)if(f.k!='ring'&&f.k!='dot')say(f.t,f.x,f.y-(1-f.l/f.m)*30,'#ffec6a',16,f.l/f.m);x.save();x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=7;head(PLAT_NAMES[plat.level]+' · '+(plat.level+1)+'/10',34,'#fff',28);center(spellActive?'SPELLING · COLLECT THE LETTERS IN ORDER':'← → move · SPACE x3 jump · X spin · T throw · V dash · stomp enemies',56,13,'#f2f6fc');x.restore();if(spellActive){const wi=Math.min(spellWordIndex,Math.max(0,spellWords.length-1)),word=spellWords[wi]||'',tile=26,gap=4,left=(W-word.length*(tile+gap)+gap)/2;for(let i=0;i<word.length;i++){const bx=left+i*(tile+gap);x.fillStyle=i<spellLetterIndex?'#4ad7b2':'rgba(255,255,255,.42)';x.beginPath();x.roundRect(bx,68,tile,27,6);x.fill();x.fillStyle=i<spellLetterIndex?'#07382d':'#fff';x.font='bold 16px system-ui';x.textAlign='center';x.fillText(i<spellLetterIndex?word[i]:'·',bx+tile/2,87)}}if(!spellActive){const tot=plat.coins.length,got=plat.coins.filter(q=>q.got).length;x.fillStyle='rgba(12,24,36,.6)';x.beginPath();x.roundRect(20,14,118,28,10);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.arc(38,28,8,0,7);x.fill();x.fillStyle='#fff';x.font='bold 14px system-ui';x.textAlign='left';x.fillText('COINS '+got+'/'+tot,52,33)}actionButtons();x.fillStyle='rgba(12,24,36,.6)';x.beginPath();x.roundRect(20,48,118,24,10);x.fill();x.fillStyle='#fff';x.font='bold 13px system-ui';x.textAlign='left';x.fillText('TRASH '+ammo,34,65);for(const [bx,label] of (mobileOn||deckOn()?[]:[[68,'◀'],[202,'▶'],[588,'JUMP'],[690,'SPIN'],[792,'THROW'],[894,'DASH']])){x.fillStyle='rgba(12,24,36,.62)';x.beginPath();x.roundRect(bx-47,H-82,94,58,14);x.fill();x.strokeStyle='rgba(255,255,255,.55)';x.stroke();x.fillStyle='#fff';x.font='bold 20px system-ui';x.textAlign='center';x.fillText(label,bx,H-46)}}



/* what the picture needs to know, read fresh every frame */
const PART=L=>{const kinds=['walker','walker','spiky','hopper','flyer','charger','walker'],ART={walker:['badger','fox','beetle','ant','lizard','snail','scorpion','gnome','zombie','hiker'],spiky:['spikeball','porcupine','hedgehog'],hopper:['toad','frog'],flyer:['wasp','dragonfly','moth','hawk','balloon','bat'],charger:['boar','wolfpup','bulldog','moose']};return[...new Set(Array.from({length:7},(_,i)=>{const k=L<1?'walker':kinds[(i+L)%7];return ART[k][(i*3+L*2)%ART[k].length]}))]};
const tables={LV,LF,ENP,ENPF,HZ,HZF,EN,OB,PART,KINDS:CH.map(q=>q.kind)};
window.erbGame={get S(){return S},get dist(){return dist},get lvl(){return lvl},get objs(){return objs},get parts(){return parts},get rings(){return rings},get trail(){return trail},get shots(){return shots},get P(){return P},get plat(){return plat},get platOn(){return platOn()},get forest(){return forestMode},get free(){return runMode==='free'&&S!=='title'},get v(){return v},get t(){return t},get introT(){return introT},get tut(){return tutorialTime},get shake(){return shake},get who(){return who},get kind(){return CH[who].kind},get steer(){return(keysDown.has('ArrowRight')||keysDown.has('KeyD')?1:0)-(keysDown.has('ArrowLeft')||keysDown.has('KeyA')?1:0)},get stt(){return stt},get typed(){return stt?(stt.ph==='think'?testInput.value.toUpperCase().replace(/[^A-Z]/g,''):stt.typed||''):''},get showDur(){return stt?stShowDur():1},get spell(){return spellActive},tables};
reset();P.alive=true;let last=performance.now(),began=false;
function loop(n){const dt=Math.min(.05,Math.max(0,(n-last)/1000));last=n;const e=window.erb3d,hold=!e||e.busy||!e.now;fit();
 if(!hold||S==='gallery'||S==='animalgallery'){if(!began&&!hold){began=true;if(S==='intro')sound('intro')}
  /* the rules were tuned in steps of a thirtieth of a second or less */
  if(S==='title'){dist+=330*dt;if(dist>1e6)dist%=LEN;t+=dt;P.run+=dt*5;parts=[];objs=[]}else{let k=dt;while(k>1e-5){const q=Math.min(.0333,k);update(q);k-=q}}}
 pads();syncSpellInput();syncTestInput();if(e)try{e.frame(hold&&S!=='funny'?0:dt,window.erbGame)}catch(q){console.error(q)}draw();if(!hold||S==='gallery')drawMute();requestAnimationFrame(loop)}
requestAnimationFrame(loop);

/* ===== Controller: the same keys, pressed from a pad ===== */
const padWas={};let padPick=-1;
function pads(){let g=null;try{for(const q of navigator.getGamepads?navigator.getGamepads():[])if(q&&q.connected&&(!g||q.timestamp>g.timestamp))g=q}catch(e){}if(!g)return;const b=i=>!!(g.buttons[i]&&g.buttons[i].pressed),ax=g.axes[0]||0,ay=g.axes[1]||0,now={A:b(0),B:b(1),X:b(2),Y:b(3),LB:b(4),RB:b(5),V:b(8),M:b(9),R3:b(11),U:b(12)||ay<-.6,D:b(13)||ay>.6,L:b(14)||ax<-.4,R:b(15)||ax>.4},hit=k=>now[k]&&!padWas[k],up=k=>!now[k]&&padWas[k],tap=c2=>{mobKey(c2,true);setTimeout(()=>mobKey(c2,false),60)},dlg=document.querySelector('dialog[open]');
 if(dlg){if(hit('B')||hit('M'))dlg.close()}
 else if(S==='play'||S==='platformer'){if(hit('A')||(S==='play'&&hit('U')))tap('Space');if(hit('B')||(S==='play'&&hit('D')))tap('KeyQ');if(hit('X'))tap('KeyX');if(hit('Y'))tap('KeyT');if(hit('M'))tap('KeyP');if(hit('R3')||hit('V'))tap('KeyB');for(const[k,c2]of[['L','ArrowLeft'],['R','ArrowRight']]){if(hit(k))mobKey(c2,true);if(up(k))mobKey(c2,false)}}
 else{if(padWas.L&&keysDown.has('ArrowLeft'))keysDown.delete('ArrowLeft');if(padWas.R&&keysDown.has('ArrowRight'))keysDown.delete('ArrowRight');
  if(S==='title'){if(hit('R')||hit('D'))padPick=(padPick+1)%4;if(hit('L')||hit('U'))padPick=(padPick+3)%4;if(padPick>=0)modeHover=padPick;if(hit('RB'))setCh(who+1);if(hit('LB'))setCh(who-1);if(hit('X'))diff=(diff+1)%3;if(hit('Y'))openGal();if(hit('V'))S='animalgallery';if(hit('M')&&window.ERB)ERB.openSettings();if(hit('A')){const m=Math.max(0,padPick);if(m===0)startFromTitle();else if(m===1)startPlatformer();else if(m===2)beginRunner('free');else if(wordInput.value.trim()){spellingMode=true;startSpellTest()}else{spellingMode=true;spellError='Type your words above first.'}}}
  else if(S==='gallery'){for(const[k,c2]of[['L','ArrowLeft'],['R','ArrowRight'],['U','ArrowUp'],['D','ArrowDown'],['A','Enter'],['B','Escape'],['LB','KeyQ'],['RB','KeyE']])if(hit(k))tap(c2)}
  else if(S==='animalgallery'){if(hit('R')||hit('D'))setCh(who+1);if(hit('L')||hit('U'))setCh(who-1);if(hit('A')||hit('B'))S='title'}
  else if(S==='pause'){if(hit('A')||hit('M'))tap('KeyP');if(hit('B'))S='title'}
  else if(S==='spelltest'){if(hit('B'))leaveTest();else if(hit('A'))stSkip()}
  else if(S==='over'||S==='win'||S==='spellwin'||S==='platdead'||S==='platwin'){if(hit('A'))tap('Space');if(hit('B'))S='title';if(hit('RB'))setCh(who+1);if(hit('Y')&&S!=='platdead')openGal()}
  else if(hit('A')||hit('M')||hit('B')){if(S==='tutorial')S='title';else tap('Space')}}
 Object.assign(padWas,now)}

/* ===== Mobile view (iPhone): on-screen controls + rotate prompt ===== */
let mobileOn=false,mobUI=null,rotUI=null,rotDismissed=false;
function mobCSS(){if(document.getElementById('mobcss'))return;const st=document.createElement('style');st.id='mobcss';st.textContent=`
html.mobile,html.mobile body{position:fixed;inset:0;width:100%;height:100%;overscroll-behavior:none;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
html.mobile #spellingWords,html.mobile #testWord{font-size:16px!important;-webkit-user-select:text;user-select:text}
#mobUI{position:fixed;inset:0;z-index:6;pointer-events:none;display:none;font-family:system-ui,-apple-system,sans-serif}
#mobUI .mb{position:absolute;pointer-events:auto;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;color:#fff;font-weight:900;font-size:11px;letter-spacing:.04em;background:rgba(14,20,40,.52);border:2px solid rgba(255,255,255,.55);border-radius:50%;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);text-shadow:0 1px 2px #0008}
#mobUI .mb b{font-size:24px;line-height:1}
#mobUI .mb.on{background:rgba(255,210,63,.75);color:#1a1a2e;border-color:#fff;transform:scale(.94)}
#mobUI .big{width:92px;height:92px}#mobUI .sm{width:68px;height:68px}#mobUI .mv{width:78px;height:78px;border-radius:22px}
@media (max-height:360px){#mobUI .big{width:78px;height:78px}#mobUI .sm{width:58px;height:58px}#mobUI .mv{width:66px;height:66px}}
#rotUI{position:fixed;inset:0;z-index:9;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#0b0a1af2;color:#fff;font-family:system-ui,-apple-system,sans-serif;text-align:center;padding:24px}
#rotUI .ph{font-size:64px;animation:rotph 2.4s ease-in-out infinite}@keyframes rotph{0%,30%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}
#rotUI p{margin:0;font-size:20px;font-weight:800}#rotUI small{opacity:.75;font-size:14px}
#rotUI button{margin-top:6px;min-height:46px;padding:0 22px;font:800 16px system-ui;color:#1a1a2e;background:#ffd23f;border:0;border-radius:12px}
`;document.head.appendChild(st)}
function mobKey(code,down){window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,key:code,bubbles:true,cancelable:true}))}
function buildMobileUI(){mobCSS();
 mobUI=document.createElement('div');mobUI.id='mobUI';
 const inset=(side)=>`calc(env(safe-area-inset-${side},0px) + 14px)`,bot=`calc(env(safe-area-inset-bottom,0px) + 14px)`;
 const defs=[
  ['L','mv','◀','',{left:inset('left'),bottom:bot},'ArrowLeft',1],
  ['R','mv','▶','',{left:`calc(env(safe-area-inset-left,0px) + 106px)`,bottom:bot},'ArrowRight',1],
  ['J','big','⬆','JUMP',{right:inset('right'),bottom:bot},'Space',0],
  ['S','sm','⬇','SLIDE',{right:`calc(env(safe-area-inset-right,0px) + 118px)`,bottom:bot},'KeyS',0],
  ['X','sm','🌀','SPIN',{right:`calc(env(safe-area-inset-right,0px) + 118px)`,bottom:`calc(env(safe-area-inset-bottom,0px) + 92px)`},'KeyX',0],
  ['T','sm','🗑','THROW',{right:inset('right'),bottom:`calc(env(safe-area-inset-bottom,0px) + 118px)`},'KeyT',0]
 ];
 for(const [id,cls,ico,lab,pos,code,hold] of defs){const b=document.createElement('div');b.className='mb '+cls;b.id='mb'+id;b.setAttribute('role','button');b.setAttribute('aria-label',lab||code);b.innerHTML=`<b>${ico}</b>${lab?`<span>${lab}</span>`:''}`;Object.assign(b.style,pos);
  const down=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.add('on');mobKey(code,true);if(!hold)setTimeout(()=>mobKey(code,false),90)};
  const up=e=>{if(!b.classList.contains('on'))return;b.classList.remove('on');if(hold)mobKey(code,false)};
  b.addEventListener('pointerdown',down);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up);b.addEventListener('contextmenu',e=>e.preventDefault());
  mobUI.appendChild(b)}
 document.body.appendChild(mobUI);
 rotUI=document.createElement('div');rotUI.id='rotUI';rotUI.innerHTML='<div class="ph">📱</div><p>Turn your phone sideways</p><small>Elk River Bandit plays best in landscape.</small><button type="button">Play anyway</button>';
 rotUI.querySelector('button').addEventListener('click',()=>{rotDismissed=true;mobSync()});
 document.body.appendChild(rotUI)}
function mobSync(){if(!mobUI)return;const portrait=innerHeight>innerWidth;if(!portrait)rotDismissed=false;
 rotUI.style.display=mobileOn&&portrait&&!rotDismissed?'flex':'none';
 const playing=S==='play'||S==='platformer';mobUI.style.display=mobileOn&&playing&&rotUI.style.display==='none'?'block':'none';
 const sl=document.querySelector('#mbS span');if(sl)sl.textContent=S==='platformer'?'DASH':'SLIDE';
 const tl=document.querySelector('#mbT span');if(tl)tl.textContent='THROW '+ammo}
function setMobile(on){mobileOn=!!on;document.documentElement.classList.toggle('mobile',mobileOn);if(mobileOn&&!mobUI)buildMobileUI();if(mobileOn)mobCSS();mobSync()}
window.setMobile=setMobile;setInterval(mobSync,150);addEventListener('resize',mobSync);addEventListener('orientationchange',mobSync);
try{if(window.parent===window&&/iPhone|iPod/.test(navigator.userAgent))setMobile(true)}catch(e){}

window.erbApi={songs:songList.slice(),
mute(m){muted=!!m;try{localStorage.setItem('rb4k_muted',muted?'1':'0')}catch(e){}if(musicAudio)musicAudio.muted=muted;if(introAudio)introAudio.muted=muted},
isMuted(){return muted},
volumes(m,s2){window.erbMus=m;window.erbSfx=s2;if(musicAudio)musicAudio.volume=Math.min(1,.34*m);if(introAudio)introAudio.volume=Math.min(1,.28*m)},
playSong(id){if(!songList.includes(id))return;lastSong=id;audioFiles.music='audio/'+id+'.mp3';if(!musicAudio){sound('music')}else{musicAudio.src=audioFiles.music;musicAudio.currentTime=0;musicAudio.play().catch(()=>{})}try{window.erbOnSong&&window.erbOnSong(id,false)}catch(e){}},
pauseMusic(){const p=!!(musicAudio&&!musicAudio.paused);if(p)musicAudio.pause();return p},
resume(){if(musicAudio)musicAudio.play().catch(()=>{})},
pauseGame(){if(S==='play'||S==='platformer')pauseGame()},
box,state(){return S},score(){try{return sc()}catch(e){return 0}},hi(){return hi},nowPlaying(){return lastSong}};
})();
