// All of the game's content: Kith, moves, items, places, people and story.
export const TYPES={wild:['Wild','#b8a88a'],ember:['Ember','#ff7a3c'],tide:['Tide','#3fa7e0'],bloom:['Bloom','#6cc04a'],spark:['Spark','#46d9ee'],stone:['Stone','#a08f7a'],gale:['Gale','#8fd6c8'],frost:['Frost','#a9dcff'],gloom:['Gloom','#8a5fe0'],lumen:['Lumen','#ffd75e']};
const STRONG={ember:['bloom','frost'],tide:['ember','stone'],bloom:['tide','stone'],spark:['tide','gale'],stone:['ember','spark','gale'],gale:['bloom','gloom'],frost:['bloom','gale'],gloom:['lumen','wild'],lumen:['gloom','frost'],wild:[]};
const WEAK={ember:['ember','tide','stone'],tide:['tide','bloom'],bloom:['bloom','ember','gale','frost'],spark:['spark','bloom','stone'],stone:['bloom'],gale:['stone','spark'],frost:['frost','ember','tide'],gloom:['gloom'],lumen:['lumen','ember'],wild:['stone']};
export const effect=(t,types)=>types.reduce((m,d)=>m*(STRONG[t].includes(d)?1.75:WEAK[t].includes(d)?.57:1),1);

// name, type, power, accuracy, breath cost, animation, effects
const M=(n,t,p,a,c,an,fx={})=>({n,t,p,a,c,an,...fx});
export const MOVES={
 bump:M('Bump','wild',40,100,0,'hit'),scruff:M('Scruff','wild',58,100,1,'hit'),bellow:M('Bellow','wild',0,100,0,'buff',{stat:['f','atk',-1],d:"Lowers the foe's attack."}),brace:M('Brace','wild',0,100,0,'buff',{stat:['s','def',1],d:'Raises your defence.'}),
 dash:M('Quick dash','wild',40,100,1,'hit',{pri:1,d:'Always goes first.'}),tumble:M('Tumble','wild',85,95,2,'hit'),stampede:M('Stampede','wild',115,85,3,'hit',{recoil:.2,d:'Hurts you a little too.'}),snooze:M('Snooze','wild',0,100,3,'heal',{heal:.6,d:'Heals more than half your health.'}),
 kindle:M('Kindle','ember',42,100,0,'fire'),scorch:M('Scorch','ember',62,100,1,'fire',{burn:.3,d:'May burn.'}),stoke:M('Stoke','ember',0,100,0,'buff',{stat:['s','atk',2],d:'Sharply raises your attack.'}),kilnblast:M('Kiln blast','ember',90,95,2,'fire',{burn:.2,d:'May burn.'}),sunfall:M('Sunfall','ember',130,85,4,'fire',{burn:.3,d:'May burn.'}),
 splash:M('Splash shot','tide',42,100,0,'water'),undertow:M('Undertow','tide',62,100,1,'water',{stat:['f','spd',-1],d:'Slows the foe.'}),soak:M('Long soak','tide',0,100,2,'heal',{heal:.5,d:'Heals half your health.'}),breaker:M('Breaker','tide',90,100,2,'water'),maelstrom:M('Maelstrom','tide',128,85,4,'water',{stat:['f','spd',-1],d:'Slows the foe.'}),
 thorn:M('Thorn flick','bloom',42,100,0,'leaf'),sapsip:M('Sap sip','bloom',58,100,1,'leaf',{drain:.5,d:'Heals you by half the damage.'}),pollen:M('Sleepy pollen','bloom',0,75,1,'powder',{sleep:1,d:'Puts the foe to sleep.'}),bramble:M('Bramble lash','bloom',88,95,2,'leaf',{crit:1,d:'Often hits critically.'}),overgrow:M('Overgrow','bloom',122,90,4,'leaf',{drain:.35,d:'Heals you a little.'}),
 fizz:M('Fizz','spark',42,100,0,'zap'),jolt:M('Jolt','spark',62,100,1,'zap',{shock:.3,d:'May shock.'}),static:M('Static coat','spark',0,90,1,'zap',{shock:1,d:'Shocks the foe.'}),arc:M('Arc whip','spark',88,100,2,'zap',{shock:.15,d:'May shock.'}),stormcall:M('Storm call','spark',128,80,4,'zap',{shock:.3,d:'May shock.'}),
 pebble:M('Pebble toss','stone',42,95,0,'rock'),shale:M('Shale slide','stone',64,95,1,'rock'),harden:M('Harden','stone',0,100,0,'buff',{stat:['s','def',2],d:'Sharply raises your defence.'}),boulder:M('Boulder drop','stone',92,90,2,'rock'),tectonic:M('Tectonic','stone',125,90,4,'rock',{stat:['f','def',-1],d:"Lowers the foe's defence."}),
 gust:M('Gust','gale',42,100,0,'wind'),wingcut:M('Wing cut','gale',60,100,1,'wind',{crit:1,d:'Often hits critically.'}),tailwind:M('Tailwind','gale',0,100,0,'buff',{stat:['s','spd',2],d:'Sharply raises your speed.'}),cyclone:M('Cyclone','gale',88,95,2,'wind'),skyrend:M('Skyrend','gale',124,88,4,'wind',{crit:1,d:'Often hits critically.'}),
 nip:M('Frost nip','frost',42,100,0,'ice'),sleet:M('Sleet','frost',62,100,1,'ice',{chill:.3,d:'May chill.'}),rime:M('Rime veil','frost',0,100,1,'buff',{stat:['s','def',2],d:'Sharply raises your defence.'}),icefall:M('Icefall','frost',90,95,2,'ice',{chill:.2,d:'May chill.'}),whiteout:M('Whiteout','frost',126,82,4,'ice',{chill:.4,d:'May chill.'}),
 murk:M('Murk','gloom',42,100,0,'dark'),nightnip:M('Night nip','gloom',62,100,1,'dark',{drain:.35,d:'Heals you a little.'}),unsettle:M('Unsettle','gloom',0,100,1,'dark',{stat:['f','def',-2],d:"Sharply lowers the foe's defence."}),hollow:M('Hollow call','gloom',88,100,2,'dark'),eclipse:M('Eclipse','gloom',126,88,4,'dark',{stat:['f','atk',-1],d:"Lowers the foe's attack."}),
 glint:M('Glint','lumen',42,100,0,'light'),beam:M('Bright beam','lumen',64,100,1,'light'),halo:M('Halo','lumen',0,100,2,'heal',{heal:.4,cure:1,d:'Heals and cures you.'}),daybreak:M('Daybreak','lumen',90,100,2,'light'),firstlight:M('First light','lumen',130,90,4,'light'),
 skysong:M('Skysong','lumen',140,100,4,'light',{heal2:.25,d:'The song that woke the world. Heals you a quarter.'}),
};
const L={ember:['kindle','stoke','scorch','kilnblast','sunfall'],tide:['splash','undertow','soak','breaker','maelstrom'],bloom:['thorn','pollen','sapsip','bramble','overgrow'],spark:['fizz','static','jolt','arc','stormcall'],stone:['pebble','harden','shale','boulder','tectonic'],gale:['gust','tailwind','wingcut','cyclone','skyrend'],frost:['nip','rime','sleet','icefall','whiteout'],gloom:['murk','unsettle','nightnip','hollow','eclipse'],lumen:['glint','halo','beam','daybreak','firstlight'],wild:['bump','brace','scruff','tumble','stampede']};
export function learnset(types){const a=[];const [x,y]=types;
  if(x!=='wild')a.push([1,'bump']);[1,9,16,29,46].forEach((l,i)=>a.push([i===1&&x==='tide'?1e9:l,L[x][i]]));if(x==='tide')a.push([9,'undertow'],[20,'soak']);
  if(y)[7,18,24,34,52].forEach((l,i)=>a.push([l,L[y][i]]));else a.push([6,'bellow'],[13,'dash'],[24,'tumble'],[40,'stampede']);
  return a.filter(q=>q[0]<1e8).sort((p,q)=>p[0]-q[0]);}

// id: name, types, [hp atk def spd], evolves, tame rate, xp yield, height, journal
const K=(n,t,s,evo,rate,y,size,d)=>({n,t,s,evo,rate,y,size,d});
export const KITH={
 thistlet:K('Thistlet',['bloom'],[50,50,54,46],[16,'brambrock'],.5,62,'0.4 m','Naps so long that flowers take root on its back. It is careful never to roll over.'),
 brambrock:K('Brambrock',['bloom'],[66,66,70,58],[34,'thornhold'],.4,130,'0.9 m','Digs a new burrow every evening and gives the old one away.'),
 thornhold:K('Thornhold',['bloom','stone'],[88,90,96,64],null,.25,215,'1.6 m','A whole hedgerow lives on it. Wrens refuse to nest anywhere else.'),
 kindlet:K('Kindlet',['ember'],[46,56,44,58],[16,'cinderpaw'],.5,62,'0.5 m','Its tail glows brighter when it hears its own name.'),
 cinderpaw:K('Cinderpaw',['ember'],[60,74,56,74],[34,'pyrambler'],.4,130,'1.0 m','Leaves warm pawprints that travellers follow on cold nights.'),
 pyrambler:K('Pyrambler',['ember','wild'],[80,104,70,92],null,.25,215,'1.9 m','Fires pottery in its cupped paws, then keeps every bowl.'),
 dabblet:K('Dabblet',['tide'],[52,48,52,50],[16,'rillbill'],.5,62,'0.4 m','Reads streams with its bill and always knows where the rain began.'),
 rillbill:K('Rillbill',['tide'],[68,64,66,64],[34,'maelbeak'],.4,130,'1.1 m','Builds tidy dams, then breaks them on purpose for the noise.'),
 maelbeak:K('Maelbeak',['tide','spark'],[92,90,84,74],null,.25,215,'1.8 m','Senses lightning a day early and goes outside to meet it.'),
 pipkite:K('Pipkite',['gale'],[42,46,40,56],[18,'skykite'],.8,48,'0.3 m','Hops everywhere, having decided that flying is showing off.'),
 skykite:K('Skykite',['gale'],[70,80,62,96],null,.35,150,'1.4 m','Carries letters between hill towns and expects to be thanked.'),
 lullapod:K('Lullapod',['bloom'],[48,34,46,36],[14,'lullamoth'],.8,44,'0.5 m','Hums one note all day. A wood full of them is a chord.'),
 lullamoth:K('Lullamoth',['bloom','lumen'],[68,72,60,82],null,.35,150,'1.1 m','The spots on its wings are moonlight it has saved for later.'),
 cobblet:K('Cobblet',['stone'],[46,52,72,28],[22,'cairnhulk'],.7,58,'0.5 m','Three stones that agreed on something, long ago.'),
 cairnhulk:K('Cairnhulk',['stone','bloom'],[84,88,112,40],null,.3,172,'1.9 m','Stands at crossroads. If it points, it is right.'),
 dimwing:K('Dimwing',['gloom','gale'],[40,46,38,62],[20,'duskmantle'],.75,50,'0.4 m','Afraid of the dark, so it stays up to keep an eye on it.'),
 duskmantle:K('Duskmantle',['gloom','gale'],[72,82,64,98],null,.35,160,'1.5 m','Its wings show the evening sky wherever it was born.'),
 fizzle:K('Fizzle',['spark'],[42,54,38,72],[24,'fulgerret'],.65,58,'0.4 m','Steals spoons to wind around its tail. Copper is best.'),
 fulgerret:K('Fulgerret',['spark'],[66,90,58,110],null,.3,168,'1.3 m','Runs so fast that thunder arrives after it, out of breath.'),
 bobell:K('Bobell',['tide','lumen'],[56,44,50,42],[25,'belladrift'],.65,58,'0.5 m','A lamp for the deep. Lost sailors learned to follow it home.'),
 belladrift:K('Belladrift',['tide','lumen'],[96,78,76,58],null,.3,170,'1.7 m','Rings like a glass bell when the tide turns.'),
 flurrit:K('Flurrit',['frost'],[46,50,46,66],[28,'glacihare'],.65,60,'0.6 m','Snow falls a little earlier wherever it digs.'),
 glacihare:K('Glacihare',['frost'],[74,88,70,98],null,.3,172,'1.6 m','Sheds its antlers each spring. They never melt.'),
 shrowl:K('Shrowl',['gloom'],[44,52,46,54],[26,'hollowmask'],.6,60,'0.7 m','Found its mask in an attic. Will not say whose attic.'),
 hollowmask:K('Hollowmask',['gloom'],[70,92,76,78],null,.3,175,'1.8 m','Bows to everyone it meets, in case they are important.'),
 molten:K('Molten',['stone','ember'],[50,58,60,30],[27,'magmole'],.65,60,'0.4 m','Digs toward warmth. Hot springs are its mistakes.'),
 magmole:K('Magmole',['stone','ember'],[92,98,100,38],null,.3,178,'1.7 m','The plates on its back are cooled lava, polished by worry.'),
 buttonbull:K('Buttonbull',['wild','bloom'],[56,54,52,40],[23,'portobull'],.7,56,'0.6 m','The cap grows a ring for every person it has liked.'),
 portobull:K('Portobull',['wild','bloom'],[98,92,86,46],null,.3,172,'1.9 m','Charges only at things it is certain deserve it.'),
 ribbonette:K('Ribbonette',['gale'],[44,50,42,64],[30,'galewyrm'],.5,64,'0.8 m','Often mistaken for a scarf, which it enjoys.'),
 galewyrm:K('Galewyrm',['gale','ember'],[82,98,74,102],null,.22,196,'3.2 m','Flies loops around weathervanes until they are dizzy.'),
 dawnfawn:K('Dawnfawn',['lumen'],[48,50,48,62],[30,'auroriel'],.45,66,'0.8 m','Born at sunrise, always. No one has ever seen one be early.'),
 auroriel:K('Auroriel',['lumen'],[82,92,80,98],null,.22,198,'2.2 m','Its antlers hold the last warm light of every summer.'),
 pinchle:K('Pinchle',['tide','stone'],[46,60,66,38],[24,'basaltclaw'],.65,58,'0.4 m','Waves at everybody. It is not waving.'),
 basaltclaw:K('Basaltclaw',['tide','stone'],[78,100,110,44],null,.3,176,'1.6 m','Grows a new column of basalt each year, like a birthday candle.'),
 slumbergarth:K('Slumbergarth',['wild','bloom'],[150,96,96,24],null,.25,210,'3.1 m','Slept through three kingdoms. The garden on its back is older than the road.'),
 muteling:K('Muteling',['wild'],[50,56,56,36],[28,'gagoyle'],.4,60,'0.6 m','A Kith whose song was taken. It hums under the gag, very softly.'),
 gagoyle:K('Gagoyle',['stone','gloom'],[84,98,96,56],null,.25,180,'1.8 m','It guards the ones who silenced it, because no one has told it to stop.'),
 noctherion:K('Noctherion',['gloom'],[104,122,92,108],null,.12,240,'2.4 m','The night the Lanterns were first lit, one shadow stayed to watch.'),
 cantara:K('Cantara',['lumen','tide'],[130,114,104,92],null,.12,260,'9 m','The First Voice. It sang the sky into place and has been listening ever since.'),
};
export const DEX=Object.keys(KITH);

export const ITEMS={
 oat:{n:'Oat cake',d:'A plain treat for making friends with wild Kith.',price:60,treat:1,ic:'cake',c:'#d9b98a'},
 honey:{n:'Honey cake',d:'Sweeter. Wild Kith trust you sooner.',price:180,treat:1.6,ic:'cake',c:'#ffb93c'},
 star:{n:'Star cake',d:'Crumbs that glitter. Works on the wary.',price:420,treat:2.4,ic:'cake',c:'#8fd6ff'},
 moon:{n:'Moon cake',d:'There is only one. No Kith has ever refused it.',price:0,treat:99,ic:'cake',c:'#f4e9ff'},
 salve:{n:'Moss salve',d:'Restores 30 health.',price:80,heal:30,ic:'jar',c:'#8ccf4d'},
 balm:{n:'River balm',d:'Restores 90 health.',price:280,heal:90,ic:'jar',c:'#4aa7d8'},
 nectar:{n:'Sun nectar',d:'Restores all health.',price:700,heal:999,ic:'jar',c:'#ffd75e'},
 tonic:{n:'Clear tonic',d:'Cures burns, chills, shocks and sleep.',price:120,cure:1,ic:'jar',c:'#e6f6ff'},
 smelling:{n:'Pepper bell',d:'Wakes a fainted Kith at half health.',price:450,revive:.5,ic:'bell',c:'#ff6b4a'},
 whistle:{n:'Willow whistle',d:"Grandmother Osier's. Kith come when it is played well.",key:1,ic:'whistle',c:'#c79a63'},
 journal:{n:'Field journal',d:'Fills itself in as you meet Kith.',key:1,ic:'book',c:'#e2543f'},
 parcel:{n:'Lamp oil',d:'For Grandmother Osier. Do not shake.',key:1,ic:'jar',c:'#e0a030'},
 ticket:{n:'Boarding pass',d:'Admits one to the Merry Heron, docked at Gullwharf.',key:1,ic:'book',c:'#5fbfae'},
 lens:{n:'Truth lens',d:'Shows what is really there. Useful in belltowers.',key:1,ic:'lens',c:'#a9dcff'},
 flute:{n:'Waking flute',d:'Loud enough to end a very long nap.',key:1,ic:'whistle',c:'#ffd75e'},
 skiff:{n:'Folding skiff',d:'Walk into deep water to sail.',key:1,ic:'boat',c:'#e2543f'},
};

/* ---- the land. Points are [x, z, height]. ---- */
export const HALF=420;
export const TOWNS={
 fern:{n:'Fernhollow',p:[-210,330,2.5],r:27,sub:'Where every road is a road home',biome:'meadow',roof:'#c8563c',wall:'#f4e6c8',b:['lab','home','house']},
 mill:{n:'Millbrook',p:[-210,200,4.5],r:33,sub:'The quietest town, except for the wheel',biome:'meadow',roof:'#3f7f86',wall:'#fbf0d8',b:['hearth','hall','house','house','mill']},
 crag:{n:'Cragfoot',p:[-200,20,16],r:32,sub:'Built out of the mountain, then onto it',biome:'crag',roof:'#6b6f7c',wall:'#d8cdb8',b:['hall','hearth','house','house']},
 rill:{n:'Rillhaven',p:[30,-60,3.2],r:36,sub:'Every street ends at the water',biome:'lake',roof:'#2f86b8',wall:'#f2f6f4',b:['hall','hearth','house','house','house']},
 gull:{n:'Gullwharf',p:[60,110,2.2],r:34,sub:'Salt, rope and good news',biome:'coast',roof:'#e07a3a',wall:'#fff6e4',b:['hall','hearth','house','house']},
 pale:{n:'Palewick',p:[300,-60,12],r:31,sub:'The bells here remember everyone',biome:'moor',roof:'#5a4a7a',wall:'#d9d2e0',b:['tower','hearth','house','house']},
 high:{n:'Highmarket',p:[170,15,5.5],r:43,sub:'If it exists, it is for sale here',biome:'gold',roof:'#c23b5e',wall:'#fbe9d2',b:['hall','hearth','den','house','house','house','house']},
 frost:{n:'Frostmere',p:[320,-230,26],r:32,sub:'Warm windows, cold doorknobs',biome:'snow',roof:'#7a3f3a',wall:'#e9e2d6',b:['hall','hearth','house','house']},
 wind:{n:'Windspire',p:[310,130,22],r:35,sub:'Hold on to your hat',biome:'autumn',roof:'#d9942f',wall:'#f6ecd8',b:['spire','hall','hearth','house','house']},
 cinder:{n:'Cinder Key',p:[30,322,3.5],r:33,sub:'Small island, large volcano',biome:'ash',roof:'#8a3b2c',wall:'#e2cbb0',b:['hall','hearth','house']},
 crown:{n:'Crownlight',p:[-340,-150,60],r:35,sub:'The top of the world, and one more stair',biome:'alpine',roof:'#e0b24a',wall:'#f4f2ee',b:['circle','hearth']},
 cot:{n:"Tinker's Rest",p:[60,-218,6],r:14,sub:'Please knock loudly',biome:'lake',roof:'#8a6fc0',wall:'#fbf0d8',b:['cottage']},
};
export const ROUTES=[
 {id:'r1',n:'Dewpath',b:'meadow',w:10,p:[[-210,330,2.5],[-224,292,3],[-196,250,4],[-210,200,4.5]]},
 {id:'r2',n:'Whisperwood',b:'forest',w:11,p:[[-210,200,4.5],[-200,162,5],[-234,126,7],[-188,90,9],[-207,55,13],[-200,20,16]]},
 {id:'r3',n:'Goat Stairs',b:'crag',w:9,p:[[-200,20,16],[-160,6,18],[-132,-22,20],[-110,-38,20]]},
 {id:'r4',n:'Echo Down',b:'lake',w:9,p:[[-60,-80,14],[-30,-94,9],[0,-82,5],[30,-60,3.2]]},
 {id:'rb',n:'The Long Bridge',b:'lake',w:8,p:[[30,-60,3.2],[46,-96,4],[52,-126,4.4],[57,-176,4.4],[60,-218,6]]},
 {id:'r5',n:'Heron Road',b:'coast',w:10,p:[[30,-60,3.2],[54,-18,4],[30,22,4.5],[62,62,3.4],[60,110,2.2]]},
 {id:'r6',n:'Tallgrass Mile',b:'gold',w:10,p:[[30,-60,3.2],[82,-74,6],[130,-98,10],[182,-80,12],[238,-98,13],[300,-60,12]]},
 {id:'r7',n:'Market Descent',b:'gold',w:10,p:[[300,-60,12],[264,-20,9],[222,0,7],[170,15,5.5]]},
 {id:'r7b',n:'Porter Lane',b:'coast',w:8,p:[[170,15,5.5],[122,54,4.5],[60,110,2.2]]},
 {id:'r8',n:"Sleeper's Pass",b:'snow',w:9,p:[[300,-60,12],[320,-102,14],[298,-142,17],[332,-188,22],[320,-230,26]]},
 {id:'r9',n:'Kite Ridge',b:'autumn',w:10,p:[[170,15,5.5],[216,52,8],[256,78,13],[286,112,18],[310,130,22]]},
 {id:'r10',n:'Crown Road',b:'alpine',w:9,p:[[-210,200,4.5],[-256,190,8],[-302,168,14],[-336,120,22],[-346,72,30],[-340,42,34]]},
 {id:'r11',n:'Last Ledge',b:'alpine',w:9,p:[[-345,-66,56],[-352,-104,58],[-340,-150,60]]},
];
// sky-high ground colours and what grows there
export const BIOMES={
 meadow:{g:'#58662f',g2:'#7a7a40',tree:['oak','oak','birch'],dens:.55,rise:[3,16],rock:'#9a9384',fl:['#fff6d8','#ffb3c8','#ffd75e'],fog:'#cfe6ee'},
 forest:{g:'#454f29',g2:'#5b5a33',tree:['oak','pine','oak'],dens:1.35,rise:[2.5,14],rock:'#7c7f72',fl:['#b9a6ff','#fff6d8','#7fe0ea'],fog:'#b9dcc8'},
 crag:{g:'#66643f',g2:'#847a55',tree:['pine','birch'],dens:.32,rise:[8,42],rock:'#8e8a86',fl:['#e8b7ff','#fff6d8'],fog:'#d4dde6'},
 lake:{g:'#526535',g2:'#6f7b44',tree:['birch','oak','willow'],dens:.5,rise:[3,20],rock:'#8f9a9c',fl:['#8fc8ff','#fff','#ffb3c8'],fog:'#c8e6f2'},
 coast:{g:'#76744a',g2:'#a3966a',tree:['palm','oak'],dens:.38,rise:[3,14],rock:'#b8a584',fl:['#ff8f6b','#fff','#ffd75e'],fog:'#d8ecf2'},
 moor:{g:'#544d3a',g2:'#6a565c',tree:['dead','pine'],dens:.4,rise:[4,24],rock:'#6e6a78',fl:['#b98ae0','#d9b8ff'],fog:'#b8b2cc'},
 gold:{g:'#8a7843',g2:'#a88f58',tree:['birch','oak'],dens:.42,rise:[3,18],rock:'#a8957a',fl:['#ff6b5a','#fff2b0','#5f8ee8'],fog:'#efe3c4'},
 snow:{g:'#e2e8ee',g2:'#d2dce6',tree:['snowpine'],dens:.7,rise:[6,46],rock:'#7d8796',fl:['#a9dcff','#fff'],fog:'#dfeaf4'},
 autumn:{g:'#765d33',g2:'#8d6d3c',tree:['maple','maple','birch'],dens:.65,rise:[5,30],rock:'#8f7d70',fl:['#ffd75e','#ff8f4a'],fog:'#f0dcc0'},
 ash:{g:'#453e3a',g2:'#565046',tree:['palm','dead'],dens:.28,rise:[4,12],rock:'#4a4044',fl:['#ff7a3c','#ffd75e'],fog:'#e2c8b8'},
 alpine:{g:'#5f6a42',g2:'#82815c',tree:['pine','snowpine'],dens:.42,rise:[9,60],rock:'#8c94a2',fl:['#fff','#8fc8ff','#ffd75e'],fog:'#d8e4f2'},
};
// who lives where: species, low level, high level, weight
export const WILD={
 r1:[['pipkite',2,4,5],['fizzle',3,4,2],['lullapod',2,3,3]],
 r2:[['lullapod',4,6,4],['buttonbull',4,6,3],['pipkite',4,6,2],['shrowl',5,6,1]],
 r3:[['fizzle',8,10,3],['cobblet',8,10,3],['pipkite',8,10,3],['molten',9,10,1]],
 r4:[['dabblet',11,13,1],['ribbonette',11,13,2],['buttonbull',11,13,3],['bobell',11,13,2]],
 rb:[['bobell',13,15,4],['pinchle',13,15,3],['ribbonette',13,15,2]],
 r5:[['pinchle',15,17,3],['fizzle',15,17,3],['pipkite',16,17,2],['dawnfawn',16,18,1]],
 r6:[['buttonbull',19,22,3],['lullamoth',19,22,2],['ribbonette',19,22,3],['dawnfawn',20,22,2],['kindlet',19,20,1]],
 r7:[['shrowl',22,24,3],['skykite',22,24,2],['dawnfawn',22,24,2],['portobull',23,24,1],['thistlet',20,22,1]],
 r7b:[['pinchle',20,23,3],['belladrift',25,26,1],['fizzle',20,23,3]],
 r8:[['flurrit',29,32,5],['skykite',29,32,2],['dawnfawn',29,32,1],['cairnhulk',30,32,1]],
 r9:[['ribbonette',32,35,3],['fulgerret',32,35,2],['duskmantle',32,35,2],['skykite',32,35,3]],
 r10:[['auroriel',46,48,1],['cairnhulk',46,48,3],['glacihare',46,48,2],['skykite',46,48,3]],
 r11:[['auroriel',50,52,2],['galewyrm',50,52,2],['glacihare',50,52,3]],
 sea:[['belladrift',36,40,4],['basaltclaw',36,40,3],['rillbill',30,32,1]],
 cinder:[['magmole',40,43,3],['cinderpaw',32,33,1],['basaltclaw',40,43,2]],
 echo:[['dimwing',9,11,4],['cobblet',9,11,3],['molten',9,11,2]],
 tower:[['shrowl',24,27,5],['dimwing',18,19,2],['hollowmask',27,28,1]],
 stair:[['gagoyle',46,49,1],['cairnhulk',46,49,3],['duskmantle',46,49,3],['magmole',46,49,3]],
};

/* ---- rooms. Each cell is two metres.
 # wall  . floor  D way out  U next room  N previous room  x solid prop  ~ water or lava  = plank
 T foe  K keeper  P person  H healer  S shop  * item  i ice  ^v<> wind  o lever  g/G gate shut/open  A-C paired pads  B boss spot */
export const ROOMS={
 hearth:{n:'Hearth house',th:'wood',m:['###########','#x..xHx..S#','#...xxx..x#','#.........#','#.P.....P.#','#.........#','#....D....#','###########']},
 lab:{n:"Grandmother Osier's",th:'wood',m:['###########','#xx.xxx.xx#','#....P....#','#...qrs...#','#.........#','#x.......x#','#x...D...x#','###########']},
 home:{n:'Home',th:'wood',m:['#########','#xx...xx#','#...P...#','#.......#','#x.....x#','#...D...#','#########']},
 cottage:{n:"Pell's workshop",th:'wood',m:['#########','#xxPxx.x#','#.......#','#x.....x#','#...D...#','#########']},
 hall1:{n:'Hall of Stone',th:'stone',m:['###############','#......K......#','#..xx.....xx..#','#..xx.....xx..#','#......T......#','#.xxx.....xxx.#','#.............#','#...xx.T.xx...#','#..............','#......D......#','###############']},
 hall2:{n:'Hall of Tides',th:'tide',m:['#################','#~~~~~..K..~~~~~#','#~~~~~.....~~~~~#','#~~~~~~~.~~~~~~~#','#~......T......~#','#~.~~~~~~~~~~~.~#','#~.~..>>>>..~~.~#','#~.~.~~~~~~.~~.~#','#~...~~T.......~#','#~~~~~~.~~~~~~~~#','#~~~~.......~~~~#','#~~~~...D...~~~~#','#################']},
 hall3:{n:'Hall of Sparks',th:'spark',m:['#################','#x.....#K#.....x#','#......#.#......#','#.o....#g#....o.#','#......G.g......#','####g#####G######','#.......T.......#','#....xx...xx....#','#....xx.o.xx....#','####G#######g####','#......xTx......#','#...............#','#x......D......x#','#################']},
 hall4:{n:'Hall of Blooms',th:'bloom',m:['#################','#.......K.......#','#.xxxxxxxxxxx.x.#','#.x.....T...x.x.#','#.x.xxxxxxx.x.x.#','#...x.....x...x.#','#xxxx.xxx.xxxxx.#','#.....x.x.......#','#.xxxxx.xxxxxxx.#','#.x.....x...T.x.#','#.x.xxx.x.xxx...#','#...x...D...xxxx#','#################']},
 hall5:{n:'Hall of Frost',th:'frost',m:['###############','#......K......#','#.............#','#xxxx..T..xxxx#','#iiiiiiiiiiixx#','#iixiiiiiiiiii#','#iiiiiiixiiiii#','#xiiiiiiiiiixi#','#iiiiixiiiiiii#','#iiiiiiiiixiii#','#xxi.......ixx#','#....T........#','#......D......#','###############']},
 hall6:{n:'Hall of Gales',th:'gale',m:['#################','#.......K.......#','#...............#','#xxxxxx.T.xxxxxx#','#.......<<<<<...#','#xvxxxxxxxxxx^..#','#.v..........^..#','#..>>>>>>>>>.^xx#','#..xxxxxxxx..^..#','#..T.......<<...#','#xxxxxxx.xxxxxxx#','#...............#','#.......D.......#','#################']},
 hall7:{n:'Hall of Kilns',th:'ember',m:['#################','#~~~~...K...~~~~#','#~~~~.......~~~~#','#~~~~~~~g~~~~~~~#','#..A~~~...~~~..C#','#...~~~.T.~~~.o.#','#~~.~~~.B.~~~.~~#','#...~~~~~~~~~...#','#.o.~~~...~~~...#','#..B~~..T..~~..A#','#~~~~~.....~~~~~#','#~~~~.C.D...~~~~#','#################']},
 hall8:{n:'Hall of Hush',th:'gloom',m:['#################','#x......K......x#','#...............#','#xxxxxxx.xxxxxxx#','#A.x...T...x...B#','#..x.xxxxx.x....#','#..x.x.C.x.xx.xx#','#....x...x......#','#xxxxxxGxxxxxxx.#','#C..x.......x...#','#...x.xx.xx.x.o.#','#.B.x...T...x..A#','#xxxx.xx.xx.xxxx#','#.......D.......#','#################']},
 echo:{n:'Echo Cave',th:'cave',wild:'echo',m:['####################','#xx....*xx.........U','#x..xx...x..x......#','#..xxxx.....xxx..xx#','#..xxx..T..xxxxx..x#','#x......xx..xxx...x#','#xxx.xxxxxx..T..xxx#','#x...xx*...xx......#','#..T..xx.x..xxxx...#','#.......x.......B..#','#xx..xx....xx..xx.x#','D....xxxx.xxxx..*xx#','####################']},
 ship:{n:'The Merry Heron',th:'ship',m:['###################','#..xx..*x....xx..x#','#..xx...x..T.xx...#','#.......x.........#','###.#######.####.##','#..................','#.T.....P.....T...#','#.................#','###.#######.####.##','#.......x.........#','#..*....x....B....#','#.......xxx..P..xx#','#...D...###########','###################']},
 den:{n:'Under the Music Hall',th:'den',m:['###################','#x....xx.....#..B.#','#..T..xx..o..#....#','#.....xx.....#..*.#','####g#####.######g#','#......#.....#....#','#..*...#..T..G..T.#','#......#.....#....#','#.xx.g.G.....#.xx.#','#.xx.#.#..xxx#.xxo#','#....#.#.....#....#','##.###.######G#####','#..........T......#','#.o......D.....x..#','###################']},
 tower1:{n:'The Belltower',th:'tower',wild:'tower',m:['###############','#x...xxx...xxU#','#..x.......x..#','#.xxx.xxx.xxx.#','#...x..T..x...#','#.x...xxx...x.#','#.xx..xxx..xx.#','#.....B.......#','#xx.x.....x.xx#','#......D......#','###############']},
 tower2:{n:'The Belltower, bell loft',th:'tower',wild:'tower',m:['###############','#x.....P.....x#','#......B......#','#..x.......x..#','#xxxx..T..xxxx#','#....*xxx.....#','#.xx..xxx..xx.#','#.x....T....x.#','#...x.....x...#','#N..x.....x..x#','###############']},
 spire1:{n:'The Windspire',th:'den',m:['#################','#A...#..T..#...U#','#....#.....#....#','#..x.g..o..G.x..#','#....#.....#....#','###G####g####g###','#....x.....x....#','#..T....P....T..#','#....x.....x....#','#o...........*..#','#.......D.......#','#################']},
 spire2:{n:'The Windspire, top floor',th:'den',m:['###############','#x....BP.....x#','#.............#','#..xx.....xx..#','#..xx..T..xx..#','#.............#','###G###g###G###','#......R......#','#.o.........o.#','#.............#','#N...........x#','###############']},
 stair:{n:'The Stair',th:'cave',wild:'stair',m:['####################','#U..xx....T...xxx*.#','#..xxxx.....x..xxx.#','#...xx...xxxxx.....#','#x......xxxxxxx.xx.#','#xxx.gxxxxx.....xx.#','#......xxx..xx..T..#','#..o...x...xxxx....#','#xxxx......xxxxx.xx#','#*.xx..T...xxx.....#','#..xxxxxxx.....xx..#','#.......xxxGxxxxx..#','#..xx.........xx...#','#xxxx....D......xxx#','####################']},
 circle:{n:'The Crown Circle',th:'crown',m:['###############','#......B......#','#x...........x#','#......P......#','#x...........x#','#.............#','#x...........x#','#.............#','#x.....D.....x#','###############']},
};
export const HALLS=[
 {t:'stone',town:'crag',room:'hall1',keeper:'Mason Grett',look:'mason',lamp:'Hearthstone Lantern',hi:"Stone doesn't hurry, and it doesn't lose. Show me something worth moving for.",bye:'Well now. The mountain shifted. The Hearthstone Lantern is yours to light.',p:[['molten',9],['cobblet',11],['cobblet',12]],aco:[['Acolyte Fen',[['cobblet',7],['molten',7]]],['Acolyte Ilga',[['cobblet',10]]]]},
 {t:'tide',town:'rill',room:'hall2',keeper:'Nerys Vale',look:'nerys',lamp:'Tidewater Lantern',hi:'You walked across my hall without splashing once. Let us see if you fight as neatly.',bye:'Swept away! Light the Tidewater Lantern. The lake will want to see its face.',p:[['bobell',18],['rillbill',19],['belladrift',21]],aco:[['Swimmer Tobb',[['bobell',17],['pinchle',17]]],['Swimmer Wren',[['rillbill',18]]]]},
 {t:'spark',town:'gull',room:'hall3',keeper:'Captain Tamsin Bolt',look:'tamsin',lamp:'Stormglass Lantern',hi:'I wired those gates myself. Took me nine years and both eyebrows. Ready?',bye:'Ha! Knocked my own hat off. The Stormglass Lantern, sailor. Mind the switch.',p:[['fizzle',22],['fizzle',23],['fulgerret',25]],aco:[['Rigger Odo',[['fizzle',21],['fizzle',21]]],['Rigger Pim',[['bobell',21],['fizzle',22]]]]},
 {t:'bloom',town:'high',room:'hall4',keeper:'Old Fennimore',look:'fenn',lamp:'Greenwick Lantern',hi:'Forgive the maze. It was a window box in the spring.',bye:'Pruned, and neatly too. Light the Greenwick Lantern, dear.',p:[['lullamoth',28],['portobull',29],['brambrock',30],['lullamoth',31]],aco:[['Gardener Hob',[['buttonbull',25],['lullamoth',26]]],['Gardener Isolde',[['brambrock',27]]]]},
 {t:'frost',town:'frost',room:'hall5',keeper:'Ilse Rime',look:'ilse',lamp:'Coldfire Lantern',hi:'...You did not fall over. Everyone falls over. Very well.',bye:'I feel oddly warm. Take the Coldfire Lantern before it passes.',p:[['flurrit',35],['belladrift',36],['glacihare',37],['glacihare',39]],aco:[['Skater Lund',[['flurrit',33],['flurrit',34]]],['Skater Maren',[['glacihare',35]]]]},
 {t:'gale',town:'wind',room:'hall6',keeper:'Corwin Aloft',look:'corwin',lamp:'Highwind Lantern',hi:'The Hush locked me out of my own hall, and you let me back in. I still intend to win.',bye:'Grounded! And grateful. The Highwind Lantern is yours.',p:[['skykite',40],['duskmantle',41],['skykite',42],['galewyrm',44]],aco:[['Kiter Bes',[['skykite',39],['ribbonette',29]]],['Kiter Rook',[['duskmantle',40]]]]},
 {t:'ember',town:'cinder',room:'hall7',keeper:'Dame Kiln',look:'kiln',lamp:'Cinderheart Lantern',hi:'I throw pots, I throw parties, and I throw challengers in the sea. Which are you?',bye:'Fired and unbroken! Good clay, you. Light the Cinderheart Lantern.',p:[['magmole',44],['cinderpaw',44],['galewyrm',46],['pyrambler',48]],aco:[['Potter Jun',[['magmole',43],['cinderpaw',43]]],['Potter Asha',[['pyrambler',45]]]]},
 {t:'gloom',town:'mill',room:'hall8',keeper:'Sorrel Quill',look:'quill',lamp:'Evensong Lantern',hi:"So you know. Yes, I am the eighth Keeper, and I am the Hush. My sister lit lanterns so everyone could sing. I only ever wanted one quiet night. Come, then. Make some noise.",bye:"...It was never the noise. It was that no one asked me to sing. Take the Evensong Lantern. Tell Osier... no. I'll tell her.",p:[['hollowmask',49],['duskmantle',50],['gagoyle',50],['shrowl',25],['hollowmask',52]],aco:[['Hush Warden Ash',[['gagoyle',47],['hollowmask',47]]],['Hush Warden Lisk',[['duskmantle',48],['gagoyle',48]]]]},
];
export const CIRCLE=[
 {n:'Warden Halden',look:'mason',t:'stone',p:[['cairnhulk',53],['magmole',53],['basaltclaw',54],['thornhold',55]],hi:'Four of us stand between you and the summit. I am the wall.',bye:'Walls have doors. Go on through.'},
 {n:'Warden Mireille',look:'mireille',t:'gloom',p:[['duskmantle',54],['hollowmask',55],['gagoyle',55],['hollowmask',56]],hi:'I am the dark part of the stairwell. Most people run.',bye:"You didn't run. How interesting."},
 {n:'Warden Teo',look:'teo',t:'spark',p:[['fulgerret',55],['maelbeak',56],['pyrambler',56],['fulgerret',57]],hi:"I'm the fun one! Statistically I'm also the one people lose to!",bye:"Statistics are a lie! That was brilliant!"},
 {n:'Warden Ysolde',look:'ysolde',t:'lumen',p:[['lullamoth',56],['belladrift',57],['glacihare',57],['auroriel',58]],hi:'I have watched your lanterns from up here, one by one. Eight small sunrises.',bye:'Then the sky is ready. One more, dear. You know who.'},
];

/* ---- foes along the roads: route, how far along 0-1, side, name, look, party, line, defeat line ---- */
const F=(r,t,s,n,look,p,a,b)=>({r,t,s,n,look,p,a,b});
export const FOES=[
 F('r2',.3,3,'Bug-catcher Nim','kidA',[['lullapod',5],['lullapod',5]],'Shh! The whole wood is humming in F.','You were flat, but you won.'),
 F('r2',.55,-4,'Scout Perrin','kidB',[['pipkite',6],['buttonbull',6]],'I earned a badge for tracking you!','I should give the badge back.'),
 F('r2',.8,3,'Camper Lou','kidA',[['buttonbull',8]],"I've been lost for two days. Battle?",'At least point me at the road.'),
 F('r3',.55,-3,'Hiker Dunstan','hiker',[['cobblet',10],['cobblet',10]],'These stairs were built for goats, and I am one!','Baa.'),
 F('r3',.8,3,'Shepherd Una','woman',[['pipkite',10],['fizzle',11]],'Have you seen forty sheep? One of them has my lunch.','Forty-one, if you count me.'),
 F('r4',.5,3,'Angler Bosk','hiker',[['pinchle',13],['bobell',13]],'Fresh out of the cave? You smell like bats.','Bats and victory, then.'),
 F('rb',.42,2,'Bridge Challenger 1, Kit','kidB',[['fizzle',14],['pipkite',14]],'Five of us on this bridge! I am the easy one!','Told you!'),
 F('rb',.5,-2,'Bridge Challenger 2, Ro','woman',[['ribbonette',15]],'I am the second easiest!','Not by much, it seems.'),
 F('rb',.58,2,'Bridge Challenger 3, Vance','hiker',[['cobblet',15],['molten',15]],'Bridges were my idea.','Falling off them was yours.'),
 F('rb',.66,-2,'Bridge Challenger 4, Sil','woman',[['dimwing',15],['lullamoth',16]],'Almost across. Almost.','All right. Across.'),
 F('rb',.75,2,'Bridge Challenger 5, Dorn','hush',[['muteling',16],['muteling',16]],"Beat all five and the prize is a job with the Hush. We're quieting the Lanterns. Interested? ...No?",'The Hush will hear about this. Quietly.'),
 F('r5',.4,-4,'Birder Alwen','woman',[['pipkite',17],['skykite',18]],'Please battle in a whisper. There are nests.','Nicely whispered.'),
 F('r5',.55,4,'Picnicker Joss','kidA',[['buttonbull',17],['dabblet',15]],'Winner gets the last sandwich!','It was egg anyway.'),
 F('r5',.78,-3,'Sailor Brandt','sailor',[['pinchle',18],['pinchle',18]],"The Merry Heron sails tomorrow! It always sails tomorrow!",'Tomorrow, then.'),
 F('r6',.25,4,'Runner Tace','kidB',[['fizzle',21],['fulgerret',24]],'I was running past you, but sure!','Out... of... breath.'),
 F('r6',.42,-4,'Kite-flier Oona','woman',[['ribbonette',22],['ribbonette',22]],'Not all of these kites are kites.','None of them, actually.'),
 F('r6',.6,4,'Hiker Gorm','hiker',[['cobblet',21],['cairnhulk',22]],'The grass out here is taller than my cousin.','He says well fought.'),
 F('r6',.8,-3,'Fortune-teller Zib','mystic',[['shrowl',23],['shrowl',24]],'I foresaw this battle! The ending was foggy.','Ah. That was the fog.'),
 F('r7',.35,3,'Peddler Marsh','hiker',[['buttonbull',24],['pinchle',24],['portobull',25]],'Everything must go! Including you!','I have been undersold.'),
 F('r7',.65,-4,'Dancer Lior','woman',[['lullamoth',26],['duskmantle',26]],'Mind the beat. One, two, and...','You kept time beautifully.'),
 F('r8',.25,3,'Trapper Hale','hiker',[['flurrit',31],['portobull',32]],"It's not cold. Your nose is simply weak.",'Fine. It is cold.'),
 F('r8',.72,-3,'Skier Nell','woman',[['flurrit',32],['glacihare',34]],'Race you! No? Battle, then!','You would have won the race too.'),
 F('r9',.38,4,'Glider Ansel','kidB',[['skykite',34],['skykite',35]],'I jumped off that ridge four times today!','Five, now, emotionally.'),
 F('r9',.52,-4,'Hush Lookout Mott','hush',[['gagoyle',34],['muteling',27]],"Road's closed. The Spire is ours, and it is going to be so peaceful.",'Go on up. See if I care. Loudly.'),
 F('r9',.7,4,'Leafraker Juno-Bee','kidA',[['cairnhulk',35],['lullamoth',35]],'I just raked here!','And I will rake it again.'),
 F('r10',.4,-3,'Veteran Ambrose','hiker',[['cairnhulk',49],['magmole',49]],'I climbed this road when it was only an idea.','You climb well.'),
 F('r10',.62,3,'Veteran Isaura','mystic',[['auroriel',49],['hollowmask',50]],'Eight lanterns. I counted them from my window.','I shall watch for the ninth.'),
];
export const ROOMFOES={
 echo:[['Hush Recruit Pell','hush',[['muteling',11],['dimwing',11]],'Keep it down! That is literally our whole thing!','You were very loud about it.'],['Miner Garrick','hiker',[['cobblet',11],['molten',12]],'Echo says hello. Hello!','Goodbye! ...bye... bye...'],['Hush Recruit Tarn','hush',[['shrowl',12],['muteling',12]],"We're bottling the echoes. All of them.",'Fine. Leave one for me.']],
 ship:[['Passenger Celeste','woman',[['belladrift',25]],'I was promised entertainment.','Encore!'],['Deckhand Ruddy','sailor',[['pinchle',20],['pinchle',20]],'Swab first, battle second. ...Swabbed!','Now there is a puddle.'],['Gentleman Percival','mystic',[['skykite',22],['buttonbull',21]],'My card. My other card. My Kith.','Splendid. Splendid.']],
 den:[['Hush Clerk Imra','hush',[['muteling',26],['shrowl',26]],'This is a music hall. Ignore the lack of music.','Ignore me, too.'],['Hush Tuner Vex','hush',[['muteling',27],['gagoyle',28]],'I un-tune pianos. It is an art.','I have been un-tuned.'],['Hush Archivist Orr','hush',[['hollowmask',28],['dimwing',19]],'Every song we have taken is filed. Alphabetically.','Misfiled!'],['Hush Sentry Bram','hush',[['gagoyle',29]],'Nobody passes. Nobody even hums.','Hum all you like.']],
 tower1:[['Bellringer Agnes','mystic',[['shrowl',25],['hollowmask',27]],'The bells ring on their own now. It is putting me out of work.','Perhaps I will take up the triangle.']],
 tower2:[['Hush Medium Carrow','hush',[['hollowmask',29],['shrowl',25]],'The old ringer knows the oldest tune. He will tell us, eventually.','He was never going to tell us.'],['Hush Medium Thane','hush',[['gagoyle',30],['duskmantle',29]],'One bell left to silence.','It is still ringing. In my ears.']],
 spire1:[['Hush Engineer Quist','hush',[['gagoyle',37],['fulgerret',37]],'When the Great Mute is finished, not even wind will whistle.','Back to the drawing board. Quietly.'],['Hush Guard Maud','hush',[['hollowmask',37],['gagoyle',37]],'Visiting hours are never.','You may visit.'],['Hush Guard Pike','hush',[['duskmantle',37],['magmole',37]],'I left a good job in cheese for this.','They would take me back, I think.']],
 spire2:[['Hush Captain Rell','hush',[['gagoyle',38],['hollowmask',39],['belladrift',38]],'You are the noise she warned us about.','What a racket. What a beautiful racket.']],
 stair:[['Climber Sable','woman',[['glacihare',50],['fulgerret',50]],'Breathe. Then battle. Then breathe again.','Forgot to breathe.'],['Climber Ovid','hiker',[['basaltclaw',50],['portobull',51]],'My knees said no. I said yes.','My knees say I told you so.'],['Climber Ines','mystic',[['duskmantle',51],['auroriel',51]],'The summit takes only those the lanterns know.','It knows you.']],
};
// things lying about: route or room, position, item, count
export const LOOT=[['r1',.35,4,'oat',3],['r1',.7,-5,'salve',1],['r2',.2,-6,'salve',2],['r2',.45,6,'oat',4],['r2',.68,-6,'tonic',1],['r3',.67,4,'honey',2],['r4',.3,-4,'balm',1],['rb',.9,3,'honey',3],['r5',.18,5,'balm',2],['r5',.66,-6,'smelling',1],['r6',.33,-6,'star',1],['r6',.7,6,'balm',2],['r7',.5,-6,'honey',4],['r7b',.5,3,'nectar',1],['r8',.45,-4,'smelling',1],['r8',.86,4,'nectar',1],['r9',.45,6,'star',3],['r9',.85,-5,'nectar',2],['r10',.3,5,'smelling',2],['r10',.8,-4,'nectar',2],['r11',.4,4,'star',4]];
export const ROOMLOOT={echo:[['balm',1],['oat',5],['honey',2]],ship:[['smelling',1],['star',1]],den:[['star',2],['lens',1]],tower2:[['balm',3]],spire1:[['nectar',2]],stair:[['star',4],['nectar',4]]};
export const GATES=[
 {r:'r3',t:.35,need:1,msg:'A Lantern Gate. It opens for anyone who has lit one Lantern.'},
 {r:'r5',t:.27,need:2,msg:'A Lantern Gate. Two lit Lanterns will open it.'},
 {r:'r6',t:.17,need:3,msg:'A Lantern Gate. Three lit Lanterns will open it.'},
 {r:'r7b',t:.37,need:4,msg:'A Lantern Gate. Four lit Lanterns will open it.'},
 {r:'r9',t:.29,need:5,msg:'A Lantern Gate. Five lit Lanterns will open it.'},
 {r:'r10',t:.17,need:8,msg:'The Crown Gate. Eight dark lamps wait along the arch.'},
];
export const SHOPS=[['oat','salve','tonic'],['oat','salve','tonic','honey'],['oat','honey','salve','balm','tonic','smelling'],['honey','star','balm','tonic','smelling'],['honey','star','balm','nectar','tonic','smelling']];
