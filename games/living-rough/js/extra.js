/** Version 1.0 additions to the simulation: the dog, skills, making things, street moments and small victories. No DOM, no Three.js. */
import {ITEMS,DISTRICTS} from './data.js';
import {clamp} from './core.js';

// ---------------------------------------------------------------- things you can make
Object.assign(ITEMS,{
  cardbed:{n:'Cardboard bed',type:'gear',sleep:9,desc:'Two layers, folded so the seams do not line up. It is the ground that takes your heat, not the air.',val:0},
  leanto:{n:'Lean-to shelter',type:'gear',sleep:11,safe:.06,desc:'A tarp, a ridge of cardboard and good knots. Dry inside, and hard to see into.',val:2},
  stove:{n:'Can stove',type:'gear',desc:'Three cans and a row of holes. It boils a mug of water on scraps of card.',val:1},
  hotmeal:{n:'Hot meal',type:'food',hunger:52,warmth:20,morale:9,spoil:6,desc:'Cooked by you, on your own stove.'},
  goodsign:{n:'Lettered sign',type:'gear',desc:'Clear capitals and your first name. People read it. Some of them stop.',val:0},
  candrum:{n:'Tin-can drum',type:'gear',busk:.8,desc:'Four cans tuned with a bit of water. Better than it has any right to be.',val:1},
  lining:{n:'Paper lining',type:'wear',warm:3,desc:'Folded card and paper under your top layer. The oldest trick there is.',val:0},
  dogcoat:{n:'Dog coat',type:'gear',desc:'Cut from a blanket, with a hole for the tail.',val:1}
});
export const RECIPES=[
  {id:'lining',need:{cardboard:1},lv:0,min:15,why:'Worn under your clothes. A little warmer, all day.'},
  {id:'cardbed',need:{cardboard:2},lv:0,min:20,why:'Warmer, better sleep outdoors.'},
  {id:'goodsign',need:{cardboard:1,notebook:1},keep:['notebook'],lv:0,min:20,why:'Asking for change brings in about a third more.'},
  {id:'candrum',need:{can:4},lv:0,min:30,why:'An instrument that costs nothing. Lets you busk.'},
  {id:'stove',need:{can:3,lighter:1},keep:['lighter'],lv:1,min:40,why:'Cook tins and noodles into a proper hot meal.'},
  {id:'hotmeal',any:['beans','soup','noodles','tuna','ricepot'],need:{stove:1},keep:['stove'],lv:1,min:25,why:'Fills you up, warms you through, lifts your mood.'},
  {id:'dogcoat',need:{blanket:1},lv:1,min:40,dog:1,why:'Your dog stays warm, and so do you when you share.'},
  {id:'leanto',need:{tarp:1,cardboard:2},lv:2,min:60,why:'Sleep dry, warmer and safer anywhere outdoors.'}
];

// ---------------------------------------------------------------- skills
export const SKILLS={
  street:{n:'Street sense',how:'Searching bins, asking for change',perk:l=>'Finds and change +'+l*7+'%'},
  music:{n:'Music',how:'Busking',perk:l=>'Busking pays +'+l*9+'%'},
  people:{n:'People',how:'Talking, helping, sharing',perk:l=>'Friendships grow +'+l*12+'% faster'},
  legs:{n:'Endurance',how:'Walking',perk:l=>'Tires you '+l*5+'% less'},
  hands:{n:'Making',how:'Making things',perk:l=>l<1?'New things to make at 1 and 2':l<2?'New things to make at 2':'Every recipe open, '+l*8+'% quicker'}
};
const STEP=[0,10,30,65,115,180];
export const skillLevel=xp=>{let l=0;while(l<5&&xp>=STEP[l+1])l++;return l;};
export const skillPart=xp=>{const l=skillLevel(xp);return l>=5?1:(xp-STEP[l])/(STEP[l+1]-STEP[l]);};

// ---------------------------------------------------------------- the dog
export const DOG_NAMES=['Biscuit','Maple','Scout','Pepper','Button','Moss','Juno','Captain'];
const DOG_FOOD=['tuna','jerky','cheese','eggs','burger','sandwich','bread','scraps','ricepot','biscuits','peanutbutter','crackers','pizza','pie','cereal','beans','carrots','apple','banana'];

// ---------------------------------------------------------------- moments: small things that happen on the street
const O=(label,e)=>({label,e});
/** when(sim) decides whether a moment can happen now. Each happens at most once every couple of weeks. */
export const MOMENTS=[
  {id:'wallet',t:'A man in a good coat steps into a taxi. His wallet is on the kerb where he was standing.',o:[O('Bang on the window and give it back',{st:{morale:9},money:5,xp:['people',4],note:'He looks at the wallet, then at you, properly. He gives you five dollars and says your honesty has embarrassed him. You think he means it kindly.'}),O('Take the cash, leave the rest with a shop',{money:22,st:{morale:-7},note:'Twenty-two dollars. You leave the cards at the counter. It sits in your pocket like a stone.'}),O('Leave it where it is',{st:{morale:-1},note:'You keep walking. Somebody else can carry that one.'})]},
  {id:'coffee',t:'"I bought two by mistake," a woman says, holding out a coffee. She has clearly not bought two by mistake.',o:[O('"Thank you. That is kind."',{st:{warmth:8,morale:7,thirst:8},talk:1,xp:['people',2],note:'You talk about the weather for a minute, like people do.'}),O('"I am all right, thanks."',{st:{morale:2},note:'She nods. "Well. It is here if you change your mind." She leaves it on the wall.'})]},
  {id:'kid',t:'A small boy asks, loudly, why you have so many bags. His father goes red.',o:[O('"Because everything I own is in them."',{st:{morale:4},xp:['people',3],note:'The boy thinks about it. "That is a good idea," he says. His father mouths thank you.'}),O('"I am a secret agent."',{st:{morale:7},xp:['people',2],note:'He walks backwards all the way to the corner so as not to lose sight of you.'}),O('Look away',{st:{morale:-3}})]},
  {id:'phone',t:'Two teenagers are filming you, laughing.',o:[O('Ask them, calmly, to stop',{st:{morale:1},xp:['people',4],note:'One of them does, straight away. She deletes it and shows you. "Sorry." The other one is studying the pavement.'}),O('Walk on',{st:{morale:-5},note:'You walk until you cannot hear them.'})]},
  {id:'trolley',t:'An older woman is trying to get a full shopping trolley up a step.',o:[O('Help her with it',{st:{energy:-4,morale:6},give:'orange',xp:['people',4],note:'It is mostly cat food. She makes you take an orange.'}),O('You need your strength',{st:{morale:-1}})]},
  {id:'rain',w:['rain','heavyrain'],t:'The rain comes down hard. A florist holds her door open. "Stand in here till it passes. Do not touch the lilies."',o:[O('Step inside',{st:{warmth:12,morale:6},wet:15,adv:25,talk:1,note:'Twenty-five minutes of green light and the smell of wet earth. She sends you off with a flower that would not have sold.',give:'pressedflower'}),O('Keep moving',{})]},
  {id:'glove',s:1,t:'A single child\'s glove on the railing, red, with a face on it. Someone will be looking for that.',o:[O('Hang it where it will be seen',{st:{morale:3},note:'You turn it so the face looks at the road.'}),O('Leave it',{})]},
  {id:'oldfriend',t:'You see someone you used to work with. They have not seen you yet.',o:[O('Say hello',{st:{morale:6},money:10,talk:1,xp:['people',5],note:'It is awkward, then it is not. They ask for a way to reach you. They press ten dollars into your hand and pretend it is for a coffee they owed you.'}),O('Cross the road',{st:{morale:-6},note:'You stand behind a van until they are gone. You know every word of the conversation you did not have.'})]},
  {id:'coins',t:'You find a line of coins on a low wall: a dollar seventy-five, neatly stacked. Someone left it for whoever needed it.',o:[O('Take it',{money:1.75,st:{morale:3}}),O('Add a quarter and leave it',{money:-.25,st:{morale:8},xp:['people',2],note:'Two dollars, even. Somebody is going to have a slightly better day.',need$:1})]},
  {id:'newguy',t:'A lad with a sports bag asks if you know anywhere to sleep. He is trying to sound casual. It is his first night; you can tell.',o:[O('Tell him everything you know',{st:{morale:9},xp:['people',7],vic:'guide',talk:1,note:'The queue at six, the library, which benches have armrests. He writes it on his hand. You remember when you did not know any of it.'}),O('Point him to the outreach office',{st:{morale:3},xp:['people',2],note:'"Go in the morning," you say. "They are all right in there."'}),O('"Sorry, mate."',{st:{morale:-5}})]},
  {id:'chess',t:'A man at a stone table taps the board. "White or black? I have nobody to lose to."',o:[O('Sit down and play (45 minutes)',{adv:45,st:{morale:11,energy:4},talk:1,xp:['people',3],note:'He beats you in thirty moves and explains, with great patience, all thirty.'}),O('"Another day."',{note:'"Another day," he agrees, and resets the clock.'})]},
  {id:'security',d:['downtown'],t:'A security guard walks over. "You cannot stand here. It is not me, it is the building."',o:[O('Ask where you can stand',{st:{morale:2},xp:['people',3],note:'He thinks. "The other side of that line. That is the city\'s." He looks at the line as if seeing it for the first time.'}),O('Move on',{st:{morale:-3}})]},
  {id:'busker',t:'A busker packing up offers you her spot. "Good acoustics, and the bakery lets you use the toilet."',o:[O('Thank her and ask for a tip',{st:{morale:4},xp:['music',8],note:'"Start before you feel ready. Look at one person, not the crowd. And never open with a slow one."'}),O('Listen while she plays one more',{adv:10,st:{morale:8},note:'Just for you, and a man eating a sandwich.'})]},
  {id:'bakery',h:[17,22],t:'The bakery is closing. A boy in an apron stands in the doorway with a tray, looking up and down the street. "It all goes in the bin otherwise."',o:[O('Take some',{give:['bread','donut'],st:{morale:5},note:'Still warm in the middle.'}),O('Take extra for the camp',{give:['bread'],camp:7,st:{morale:7},xp:['people',4],note:'You drop a bag by the fire on your way past. It is gone in four minutes.'})]},
  {id:'leaflet',t:'A volunteer in a bright vest is handing out socks from a rucksack. "People always give sandwiches," she says. "Nobody gives socks."',o:[O('Take a pair',{give:'socks',st:{morale:5},talk:1})]},
  {id:'dogwalker',t:'A dog stops, sits, and leans its whole weight against your leg. Its owner tugs the lead. The dog has made up its mind.',o:[O('Scratch its ears',{st:{morale:8},note:'For about a minute, everything is all right.'}),O('Hold still until it goes',{st:{morale:2}})]},
  {id:'busdriver',t:'A bus pulls up beside you, empty. The driver opens the doors. "Out of service. But I am going the right way, if you want to sit in the warm for ten minutes."',o:[O('Get on',{adv:12,st:{warmth:14,energy:5,morale:6},talk:1,note:'He tells you about his allotment. He drops you back where you started, because it is a loop, and you both laugh.'}),O('Wave him on',{})]},
  {id:'argue',t:'Two men outside a bar are shouting at each other, and one of them has just noticed you.',h:[20,24],o:[O('Turn round and take the long way',{adv:15,st:{energy:-3},xp:['street',4],note:'Fifteen extra minutes. Nothing happens to you. That is what fifteen extra minutes buys.'}),O('Keep your head down and pass',{st:{morale:-4},risk:{p:.3,e:{st:{health:-9,morale:-6},note:'A shove, a wall, a laugh. Bruised ribs.',kind:'bad'}}})]},
  {id:'library',t:'A paperback on a bench with a note inside the cover: "Finished it. Yours now. Pass it on."',o:[O('Take it',{give:'paperback',st:{morale:5}}),O('Leave it for the next person',{st:{morale:3}})]},
  {id:'snowfall',w:['snow'],t:'Snow, and nobody about. For a moment the whole street belongs to you, and it is so quiet you can hear it landing.',o:[O('Stand and listen',{adv:5,st:{morale:9,warmth:-4},vic:'quiet'}),O('Keep moving, keep warm',{st:{warmth:2}})]},
  {id:'sunrise',h:[5,7],w:['clear'],t:'The sun comes up between two buildings and lands exactly on you.',o:[O('Stop for it',{adv:6,st:{morale:9,warmth:3},vic:'quiet',note:'Six minutes. Nobody charges you for it.'})]},
  {id:'delivery',h:[6,11],t:'A driver is losing a fight with six crates and a revolving door. "Ten dollars if you grab the other end."',o:[O('Grab the other end (30 minutes)',{adv:30,money:10,st:{energy:-9,morale:4},xp:['legs',4],note:'Ten dollars, and he shakes your hand.'}),O('Not with these shoes',{})]},
  {id:'sweep',d:['park','services','downtown'],h:[7,12],t:'Two council workers are clearing the underpass. A pile of blankets is going into the back of a truck. "Whose is this?" one of them asks the air.',o:[O('"Mine." Claim it for whoever it belongs to',{give:'blanket',camp:6,st:{morale:6},xp:['people',5],note:'He knows it is not yours. He hands it down anyway. You ask around the fire until someone cries.'}),O('Say nothing',{st:{morale:-5}})]},
  {id:'song',h:[18,24],t:'From an open window, a song you used to know all the words to.',o:[O('Stay until it ends',{adv:4,st:{morale:7},note:'You still do.'}),O('Keep walking',{st:{morale:-1}})]}
];

// ---------------------------------------------------------------- small victories
const st=(s,k)=>s.stats[k];
export const VICTORIES=[
  {id:'night1',n:'First night',d:'Get through your first night.',t:(S,s)=>S.day()>=2},{id:'week',n:'Seven days',d:'Get through a week.',t:(S)=>S.day()>=8},{id:'month',n:'All four seasons',d:'See every season through.',t:(S)=>S.day()>=29},
  {id:'fed',n:'Three meals',d:'Eat three times in one day.',t:(S,s)=>s.day.meals>=3},{id:'clean',n:'Clean and pressed',d:'Reach full hygiene.',t:(S,s)=>st(s,'hygiene')>=97},{id:'steady',n:'Steady',d:'Have every need above 60 at once.',t:(S,s)=>Object.values(s.stats).every(v=>v>60)},
  {id:'fifty',n:'Fifty dollars',d:'Hold $50.',t:(S)=>S.total()>=50},{id:'two',n:'Two hundred',d:'Hold $200, in pocket or bank.',t:(S)=>S.total()>=200},{id:'bank',n:'An account',d:'Open a bank account.',t:(S,s)=>!!s.flags.bank},
  {id:'papers',n:'On paper again',d:'Get your State ID.',t:(S)=>S.has('id')},{id:'job',n:'Clocked in',d:'Get steady work.',t:(S,s)=>!!s.flags.job},{id:'benefit',n:'Granted',d:'Have a benefits claim approved.',t:(S,s)=>!!s.flags.ben},
  {id:'friend',n:'Somebody knows your name',d:'Earn someone\'s trust.',t:(S,s)=>Object.values(s.rel).some(v=>v>=30)},{id:'close',n:'People',d:'Be close to two people.',t:(S,s)=>Object.values(s.rel).filter(v=>v>=60).length>=2},{id:'camp',n:'One of us',d:'Reach 60 standing at the encampment.',t:(S,s)=>s.camp>=60},
  {id:'song',n:'Encore',d:'Play a near-perfect busking set.'},{id:'music3',n:'Headliner',d:'Reach Music 3.',t:(S,s)=>S.skill('music')>=3},{id:'maker',n:'Good hands',d:'Make three different things.',t:(S,s)=>Object.keys(s.made||{}).length>=3},{id:'cook',n:'Home cooking',d:'Cook a hot meal.',t:(S,s)=>!!(s.made&&s.made.hotmeal)},
  {id:'dog',n:'Chosen',d:'Be adopted by a dog.',t:(S,s)=>!!(s.dog&&s.dog.with)},{id:'dogweek',n:'Good dog',d:'Keep your dog fed and with you for a week.',t:(S,s)=>!!(s.dog&&s.dog.with&&s.t-s.dog.since>10080)},
  {id:'guide',n:'Pass it on',d:'Show someone new how to get by.'},{id:'quiet',n:'A quiet minute',d:'Stop for something beautiful.'},{id:'walk',n:'Shoe leather',d:'Walk 10 km.',t:(S,s)=>(s.walked||0)>=10000},{id:'walk2',n:'The whole city',d:'Walk 42 km.',t:(S,s)=>(s.walked||0)>=42000},
  {id:'places',n:'Knows the map',d:'Find 20 places.',t:(S,s)=>Object.keys(s.known).filter(k=>k.startsWith('svc_')).length>=20},{id:'collect',n:'Magpie',d:'Find five collectibles.',t:(S,s)=>(s.col||[]).length>=5},{id:'photo',n:'Seen',d:'Take a photograph.'},
  {id:'room',n:'A door that locks',d:'Move into the transitional room.',t:(S,s)=>s.way.step>=7},{id:'home',n:'Home',d:'Reach any of the good endings.',t:(S,s)=>!!(s.ended&&['housed','community','left'].includes(s.ended.id))}
];

/** Mix the new systems into the simulation class. */
export function extend(Sim){
  const P=Sim.prototype,wrap=(k,fn)=>{const o=P[k];P[k]=function(...a){return fn.call(this,o.bind(this),...a);};};
  // ---- skills
  P.skill=function(k){return skillLevel((this.s.sk||{})[k]||0);};
  P.xp=function(k,n){const s=this.s,S=s.sk=s.sk||{},a=skillLevel(S[k]||0);S[k]=(S[k]||0)+n;const b=skillLevel(S[k]);if(b>a){this.note(SKILLS[k].n+' '+b+'. '+SKILLS[k].perk(b)+'.','good');this.out.push({type:'fanfare'});}};
  P.win=function(id){const s=this.s,V=s.vic=s.vic||{};if(V[id])return;const v=VICTORIES.find(x=>x.id===id);if(!v)return;V[id]=s.t;this.out.push({type:'victory',n:v.n,d:v.d});const j=s.journal;j.push('Day '+this.day()+': '+v.n+'. '+v.d);};
  P.checkWins=function(){const V=this.s.vic||{};for(const v of VICTORIES)if(v.t&&!V[v.id]&&v.t(this,this.s))this.win(v.id);};
  P.walked=function(m){const s=this.s,a=s.walked||0;s.walked=a+m;if(Math.floor(s.walked/220)>Math.floor(a/220))this.xp('legs',1);};
  // ---- effects shared by moments
  wrap('eff',function(o,e){if(!e)return;const s=this.s,g=e.give;if(e.adv)this.advance(e.adv);o(e);if(e.xp)this.xp(e.xp[0],e.xp[1]);if(e.vic)this.win(e.vic);
    if(e.risk&&this.rng.chance(e.risk.p*(1-.12*this.skill('street')))){this.eff(Object.assign({},e.risk.e,{note:undefined}));this.note(e.risk.e.note,e.risk.e.kind);}
    if(e.dogname){s.dog.name=e.dogname;s.dog.with=1;s.dog.since=s.t;s.dog.fed=70;this.card(e.dogname,'You did not pick this dog. It picked you, over about a week, and it does not seem to be reviewing the decision.','You are not on your own');this.checkWins();}
    void g;});
  wrap('askRate',function(o,d){const s=this.s;return o(d)*(1+.07*this.skill('street'))*(this.dogHere()?1.22:1)*(this.has('goodsign')?(this.has('cardboard')?1.12:1.34):1);});
  wrap('askDone',function(o,a){o(a);this.xp('street',3);});
  wrap('busk',function(o,sc){const r=this.rng,b=this.skill('music');this._bk=1+.09*b;o(sc);const a=this.s.activity;if(a&&a.eff&&a.eff.money){a.eff.money=Math.round(a.eff.money*this._bk*4)/4;a.eff.note=a.eff.note.replace(/\$[\d.]+/,'$'+a.eff.money.toFixed(2));}this.xp('music',3+Math.round(sc*5));if(sc>=.92)this.win('song');void r;});
  wrap('loot',function(o,c){const s=this.s,n=s.looted[c.id];o(c);if(s.looted[c.id]!==n){this.xp('street',1);if(this.rng.chance(.07*this.skill('street'))){this.give('can',2);this.note('You check where most people would not. Two more cans.','good');}}});
  wrap('addRel',function(o,n,d){o(n,d>0?d*(1+.12*this.skill('people')):d);});
  wrap('talk',function(o,n){const day=this.s.flags['talk_'+n];const v=o(n);if(day!==this.s.flags['talk_'+n])this.xp('people',2);return v;});
  // ---- the dog
  P.dogHere=function(){const d=this.s.dog;return !!(d&&d.with&&!this.env.inside);};
  P.dogFood=function(){return this.s.inv.findIndex(e=>DOG_FOOD.includes(e.id));};
  P.dogMenu=function(){
    const s=this.s,d=s.dog=s.dog||{trust:0},i=this.dogFood(),f=i>=0?ITEMS[s.inv[i].id].n.toLowerCase():'',today=d.day===this.day(),L=[];
    if(!d.with){
      L.push({label:i>=0?'Put down some food ('+f+')':'Put down some food',ok:i>=0&&!today,why:i<0?'You have nothing a dog should eat':today?'It has eaten. Come back tomorrow':'',run:()=>{this.dropAt(i);d.trust+=1;d.day=this.day();s.stats.morale=clamp(s.stats.morale+4,0,100);this.dogStep();}});
      L.push({label:'Sit quietly near it (15 minutes)',ok:d.sit!==this.day(),why:'Enough for today',run:()=>{d.sit=this.day();d.trust+=.6;s.stats.morale=clamp(s.stats.morale+3,0,100);this.advance(15);this.dogStep();}});
      return {title:'A stray dog',text:d.trust<1?'Brown, wiry, one ear that does not agree with the other. It watches you from exactly the distance you could throw something.':d.trust<2?'It knows you now. It lets you get within an arm\'s length, then remembers itself.':'The tail starts before you have said anything.',list:L};
    }
    L.push({label:i>=0?'Feed '+d.name+' ('+f+')':'Feed '+d.name,ok:i>=0&&d.fed<92,why:i<0?'You have nothing a dog should eat':'Not hungry',run:()=>{this.dropAt(i);d.fed=clamp(d.fed+55,0,100);s.stats.morale=clamp(s.stats.morale+3,0,100);this.note(d.name+' eats it in four seconds and looks at you as though nothing has happened.','good');}});
    L.push({label:'Make a fuss of '+d.name,run:()=>{if(d.pet===Math.floor(s.t/180)){this.note(d.name+' leans on you.');return;}d.pet=Math.floor(s.t/180);s.stats.morale=clamp(s.stats.morale+5,0,100);s.flags.lastTalk=s.t;this.note(this.rng.pick([d.name+' rolls over in the middle of the pavement. People step round you both.',d.name+' puts a paw on your knee and leaves it there.','You tell '+d.name+' about your day. It is a good listener.']));}});
    return {title:d.name,text:(d.fed>60?'Fed and content.':d.fed>30?'Could eat.':d.fed>10?'Hungry, and too polite to say so.':'Very hungry.')+(this.has('dogcoat')?' Wearing the coat you made.':'')+' With you '+Math.max(1,Math.ceil((s.t-d.since)/1440))+(s.t-d.since>1440?' days.':' day.'),list:L};
  };
  P.dropAt=function(i){this.s.inv.splice(i,1);};
  P.dogStep=function(){const s=this.s,d=s.dog;if(d.trust>=3){const r=this.rng,n=DOG_NAMES.slice().sort(()=>r.next()-.5).slice(0,4);s.choice={text:'It follows you for a block. Then another. When you stop, it sits down beside you and looks at the road, as if you were both waiting for the same thing. It will need a name.',opts:n.map(k=>({label:k,e:{dogname:k,st:{morale:14}}}))};}
    else this.note(d.trust<1?'It does not come closer. It does not leave, either.':d.trust<2?'It eats with one eye on you. When you go, it watches you all the way to the corner.':'It lets you touch the bad ear. Only for a second.','good');};
  P.dogTick=function(h){const s=this.s,d=s.dog;if(!d||!d.with)return;const was=d.fed;d.fed=clamp(d.fed-h*2.6,0,100);if(was>=22&&d.fed<22)this.note(d.name+' has started looking at every bin you pass.','warn');
    if(d.fed<=0){d.empty=(d.empty||0)+h;if(d.empty>30){d.with=0;d.empty=0;d.trust=2.2;d.day=0;s.stats.morale=clamp(s.stats.morale-12,0,100);this.card(d.name+' is safe','You could not keep up with the feeding, so you did the hard, decent thing and asked at the outreach office. Someone there is fostering '+d.name+' until you are steadier. You will still see each other about.','Being honest about what you can carry');}}else d.empty=0;
    if(!this.env.inside)s.stats.morale=clamp(s.stats.morale+.35*h,0,100);};
  wrap('sleepAt',function(o,sp){const s=this.s,before=s.activity,q=Object.assign({},sp),d=s.dog;let extra=0;
    if(this.dogHere()&&!sp.indoors){q.safe=clamp((sp.safe===undefined?.5:sp.safe)+.16,0,.97);q.warm=(sp.warm||0)+(this.has('dogcoat')?5:3);extra=1;}
    if(this.has('leanto'))q.cover=true;o(q);if(s.activity&&s.activity!==before){if(extra)this.note(d.name+' turns round three times and lies down against your back.');else if(d&&d.with&&sp.type==='bed')this.note('No pets. '+d.name+' settles down by the door outside to wait for you.');}});
  // ---- making things
  P.recipes=function(){return RECIPES.filter(r=>!r.dog||(this.s.dog&&this.s.dog.with)).map(r=>{const lv=this.skill('hands'),miss=[];for(const k in r.need)if(this.count(k)<r.need[k]&&!this.s.worn.includes(k))miss.push((r.need[k]>1?r.need[k]+' × ':'')+ITEMS[k].n.toLowerCase());const src=r.any?r.any.find(k=>this.count(k)):null;if(r.any&&!src)miss.push('a tin or noodles');
    return {r,src,lock:r.lv>lv,miss,have:r.id!=='hotmeal'&&this.has(r.id)};});};
  P.make=function(x){const s=this.s,r=x.r;if(s.activity)return;const min=Math.round(r.min*(1-.08*this.skill('hands')));for(const k in r.need)if(!(r.keep||[]).includes(k))this.take(k,r.need[k]);if(x.src)this.take(x.src,1);
    this.act('do',min,'Making: '+ITEMS[r.id].n.toLowerCase(),{rest:true,locked:true,indoors:!!(this.env.inside&&this.env.inside.heated),eff:{give:r.id,made:r.id,st:{morale:4},note:'Done. '+ITEMS[r.id].desc}});};
  wrap('finish',function(o,a){o(a);if(a.eff&&a.eff.made){const m=this.s.made=this.s.made||{};m[a.eff.made]=(m[a.eff.made]||0)+1;this.xp('hands',8);this.checkWins();}});
  // ---- time
  wrap('advance',function(o,m){const s=this.s,e=s.stats.energy,sl=s.activity&&s.activity.kind==='sleep';o(m);const d=e-s.stats.energy;if(!sl&&d>0)s.stats.energy=clamp(s.stats.energy+d*.05*this.skill('legs'),0,100);this.dogTick(m/60);});
  wrap('hourly',function(o){o();const s=this.s,a=s.activity;this.checkWins();if(a||s.choice||s.ended||this.env.inside||this.quiet)return;const M=s.mom=s.mom||{t:s.t-200,seen:{}};
    if(s.t-M.t<170||!this.rng.chance(.34))return;const hr=this.hour(),L=MOMENTS.filter(m=>(!M.seen[m.id]||s.t-M.seen[m.id]>14*1440)&&(!m.w||m.w.includes(s.weather.type))&&(!m.d||m.d.includes(this.env.district))&&(!m.h||(hr>=m.h[0]&&hr<m.h[1]))&&(m.h||(hr>=7&&hr<22)));if(!L.length)return;
    // the rare ones, tied to weather or hour, go first
    const sp=L.filter(m=>m.w||m.h||m.d),m=this.rng.pick(sp.length&&this.rng.chance(.55)?sp:L);M.t=s.t;M.seen[m.id]=s.t;s.choice={text:m.t,opts:m.o.filter(q=>!q.e.need$||s.money>=q.e.need$)};});
  wrap('end',function(o,id){o(id);this.checkWins();});
}
