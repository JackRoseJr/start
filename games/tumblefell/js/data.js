/* ---------- Tumblefell: people, places and foes ----------
   s = meters up the river from the region's start, o = meters to the side of the riverbed. */
const DATA = (() => {
const mv = (n, h, d, t = 1, x = {}) => ({ n, h, d, t, ...x });
/* st lists stones from the bottom up */
const FOES = {
  scuttler:{ n:'Scuttler', st:['mud','lime','granite'], trim:'claw', xp:12, mv:[mv('Pinch','low',1), mv('Shove','high',1,.9)] },
  gullet:{ n:'Gullet', st:['drift','mud','lime'], trim:'beak', xp:11, mv:[mv('Peck','high',1), mv('Peck','high',1,.7)] },
  barnack:{ n:'Barnack', st:['lime','lime','mud','drift'], trim:'shell', xp:14, mv:[mv('Roll','low',1,1.1), mv('Drop','high',2,1.3)] },
  bogle:{ n:'Bogle', st:['moss','lime','basalt'], trim:'reed', xp:15, mv:[mv('Clutch','low',1,1.1), mv('Slap','high',2)] },
  midgling:{ n:'Midgling', st:['drift','moss'], trim:'wing', xp:10, mv:[mv('Dive','high',1,.7), mv('Skitter','low',1,.7)] },
  sinker:{ n:'Sinker', st:['basalt','moss','lime','mud'], trim:'reed', xp:18, mv:[mv('Drag','low',2,1.2)] },
  thresh:{ n:'Thresh', st:['mud','lime','granite','lime'], trim:'straw', xp:20, mv:[mv('Scythe','low',2,.9), mv('Flail','high',2,1.1)] },
  crowstone:{ n:'Crowstone', st:['drift','mud','quartz'], trim:'beak', xp:17, mv:[mv('Stoop','high',2,.75)] },
  grinder:{ n:'Grinder', st:['granite','granite','lime','mud','drift'], trim:'plate', xp:24, mv:[mv('Grind','low',3,1.3), mv('Clap','high',2)] },
  burr:{ n:'Burr', st:['moss','quartz','granite'], trim:'spike', xp:22, mv:[mv('Bristle','low',2,.8), mv('Bounce','high',2,.8)] },
  antler:{ n:'Antler', st:['basalt','lime','mud','lime','moss'], trim:'antler', xp:28, mv:[mv('Butt','high',3,1.1), mv('Hook','low',3,1)] },
  puffcap:{ n:'Puffcap', st:['drift','mud','drift'], trim:'cap', xp:18, mv:[mv('Spores','high',2,1,{ both:1 })] },
  chime:{ n:'Drowned Chime', st:['slate','quartz','basalt'], trim:'bell', xp:26, mv:[mv('Peal','high',3,.9), mv('Undertow','low',3,1.2)] },
  salter:{ n:'Salter', st:['chalk','slate','quartz','slate'], trim:'crystal', xp:28, mv:[mv('Shard','high',3,.8), mv('Scour','low',2,.7)] },
  anchorite:{ n:'Anchorite', st:['iron','basalt','lime','slate'], trim:'plate', xp:34, mv:[mv('Haul','low',4,1.35), mv('Swing','high',3,1.1)] },
  hoar:{ n:'Hoar', st:['slate','rime','granite','rime'], trim:'ice', xp:32, mv:[mv('Icicle','high',3,.75), mv('Skid','low',4,1)] },
  drifter:{ n:'Drifter', st:['pumice','slate','rime'], trim:'ice', xp:28, mv:[mv('Flurry','high',3,.7), mv('Flurry','low',3,.7)] },
  cornlet:{ n:'Overhang', st:['basalt','rime','slate','rime','granite'], trim:'antler', xp:40, mv:[mv('Slump','high',5,1.4), mv('Heave','low',4,1.1)] },
  ember:{ n:'Emberling', st:['pumice','amber','flint'], trim:'fire', xp:36, mv:[mv('Spit','high',4,.75), mv('Creep','low',4,.8)] },
  vein:{ n:'Vein', st:['slate','geode','basalt','flint'], trim:'crystal', xp:44, mv:[mv('Pierce','low',4,.8), mv('Lance','high',5,1)] },
  sleeper:{ n:'Sleeper', st:['iron','basalt','geode','slate','geode','basalt'], trim:'spike', xp:54, mv:[mv('Turn over','low',5,1.3), mv('Yawn','high',5,1.2,{ both:1 })] },
  /* keepers of the weirs */
  groyne:{ n:'Old Groyne', boss:1, xp:60, size:1.5, trim:'groyne', st:['lime','mud','lime','granite','lime','mud'], ph:[['granite','lime','mud','lime','granite']], mv:[mv('Haul line','low',1,1), mv('Mast swing','high',2,1.1)], big:mv('Spring tide','high',2,1.6,{ both:1 }) },
  mire:{ n:'Mother Mire', boss:1, xp:80, size:1.6, trim:'mire', st:['basalt','moss','lime','basalt','moss','mud','moss'], ph:[['basalt','lime','moss','moss','lime','basalt']], regrow:{ every:3, mat:'moss' }, mv:[mv('Suck under','low',2,1.2), mv('Willow whip','high',2,.8)], big:mv('Swallow','low',3,1.6,{ both:1 }) },
  grist:{ n:'Grist', boss:1, xp:110, size:1.6, trim:'wheel', st:['iron','granite','lime','granite','mud','lime','granite'], ph:[['granite','lime','mud','lime','granite']], mv:[mv('Turn of the wheel','low',3,1.2), mv('Sack drop','high',3,.9)], big:mv('Full grind','low',4,1.6,{ both:1 }) },
  sexton:{ n:'The Sexton Oak', boss:1, xp:140, size:1.7, trim:'oak', st:['basalt','moss','quartz','basalt','lime','moss','quartz','moss'], ph:[['basalt','quartz','moss','quartz','basalt']], regrow:{ every:4, mat:'moss' }, mv:[mv('Root','low',3,.9), mv('Bough','high',4,1.2)], big:mv('Leaf fall','high',4,1.5,{ both:1 }) },
  choir:{ n:'The Still Choir', boss:1, xp:170, size:1.6, trim:'choir', st:['iron','slate','quartz','granite','slate','quartz','slate','chalk'], ph:[['slate','quartz','basalt','iron'],['chalk','slate','quartz','basalt']], mv:[mv('Low note','low',4,1.2), mv('High note','high',4,.75)], big:mv('Hush','high',5,1.5,{ both:1 }) },
  cornice:{ n:'Cornice', boss:1, xp:210, size:1.8, trim:'cornice', st:['granite','rime','granite','rime','slate','rime','granite','rime','slate'], ph:[['granite','rime','slate','rime','granite']], regrow:{ every:3, mat:'rime' }, mv:[mv('Ice foot','low',5,.9), mv('Icefall','high',4,1.1)], big:mv('Whiteout','high',6,1.6,{ both:1 }) },
  fell:{ n:'Old Fell', boss:1, xp:0, size:2.3, trim:'fell', st:['iron','basalt','geode','slate','geode','basalt','iron','granite','quartz'], ph:[['basalt','iron','basalt','geode','slate','geode','granite'],['iron','basalt','quartz','slate','quartz','granite']], mv:[mv('Shrug','high',5,1.2), mv('Settle','low',5,1), mv('Tremor','low',4,.75)], big:mv('Landslide','high',7,1.8,{ both:1 }) } };

/* gate kinds: lock (stacking puzzle), gap (glide), vine (sprout), rocks (roll), stones (ring) */
const lock = (s, title, stones, rule, hint) => ({ k:'gate', g:'lock', s, title, stones, rule, hint });
const gate = (g, s) => ({ k:'gate', g, s });
const npc = (id, n, s, o, st, hat, talk, after, x = {}) => ({ k:'npc', id, n, s, o, st, hat, talk, after, ...x });
const cache = (s, o, l) => ({ k:'cache', s, o, l });
const foe = (s, o, ...f) => ({ k:'foe', s, o, f });
const keep = (s, o, n, say) => ({ k:'keep', s, o, n, say });
const house = (s, o, t = 'round', r = 2.6) => ({ k:'house', s, o, t, r });
const camp = (s, o) => ({ k:'camp', s, o });

const REGIONS = [
{ id:'saltmouth', n:'Saltmouth', sub:'Where the river used to meet the sea', len:200, plus:0, atk:0,
  pockets:[[36,-1,17,20],[36,1,8,18],[106,1,9,12],[158,-1,9,12]],
  ents:[
    house(22,-15,'boat',3), house(34,-20,'round',3), house(47,-16,'boat',2.8), house(53,13,'round',2.4), { k:'light', s:30, o:22 },
    npc('gran','Grandmother Cobble',27,-6,['basalt','granite','lime','mud'],'shawl',[
      'Nine days, Shingle. Nine days since the river stopped coming down to us.',
      'We are river stones. We need it to stay smooth. Look at my edges. I snagged my own shawl this morning.',
      'Anyone big enough to argue with a river is too heavy to walk its bed. We sink. You are three stones and a good heart. You won’t.',
      'Follow it up. All the way, if you have to. Find out what is holding it, and ask it to stop.',
      'And mind how you stand. **Heavy at the bottom, light at the top.** That is all the wisdom I have, and it works for most things.'],
      ['It came past my door in the night. I put my feet in it. All of them.','Go on up, child. If it stopped here, it stopped higher too.'],{ main:1 }),
    npc('ballast','Ballast, harbormaster',46,8,['iron','basalt','lime'],'cap',[
      'Harbor report. Boats: eleven. Water: none. Boats sulking: eleven.',
      'If you meet something in the riverbed, look at how it is stacked. A foe is only as steady as its middle.',
      'Knock out a light stone from under a heavy one and the rest comes down by itself. I have seen it happen to piers.'],
      ['Harbor report. Boats: eleven. Water: some! Boats sulking: one. It is always that one.']),
    npc('limpet','Limpet',40,3,['mud','chalk'],'bow',[
      'I had a kite. It was red, and it was the best one, and the wind took it up past the lock.',
      'If you find it I will give you my second best stone. Not my best one. I am using that.'],
      ['It flies better now there is a river to run beside!'],{ quest:{ item:'Red kite', s:112, o:14, done:['My kite! It is only a bit chewed.','Here. My second best stone. It makes sparks if you are rude to it.'], reward:{ stone:'flint' } } }),
    { k:'shop', s:50, o:-9, n:'Tuppence', st:['lime','mud','slate'], hat:'basket', sell:['broth','resin','thunder'], stones:[['lime',16],['pumice',26]] },
    { k:'smith', s:40, o:-12, n:'Whet, polisher', st:['basalt','flint','slate'], hat:'apron' },
    camp(62,-5), camp(172,4),
    { k:'sign', s:66, o:4, say:['**Riverbed. Mind the river.**','Someone has crossed out "river" and written "scuttlers".'] },
    foe(74,1,'scuttler'), lock(86,'The harbor stop-log',['lime','chalk','granite','mud'],{},'Four stones, one stack. Nothing may rest on a stone that is lighter by 2 or more.'),
    { k:'join', s:99, o:-3, who:'wrack' },
    foe(114,-4,'gullet','gullet'), foe(124,4,'scuttler','gullet'), cache(110,16,{ stone:'pumice' }), cache(160,-15,{ item:'broth', grit:12 }),
    gate('gap',134), foe(147,-3,'barnack'), foe(157,5,'barnack','gullet'), foe(166,-4,'scuttler','scuttler'),
    keep(58,16,'Brass button','From a coat with nobody in it. Still holding on.'), keep(119,10,'Blue bottle','There is a letter inside. It says "Too late now, never mind."'), keep(163,-16,'Left boot','Its other half is somewhere drier.'),
    { k:'boss', s:188, f:'groyne', pre:['*Old Groyne*|Far enough, pebble.','*Old Groyne*|I have held back the sea for a hundred winters. Holding back a river is no trouble. It is a kindness, in fact.','Shingle|. . .?','*Old Groyne*|Who to? I had a letter. It said please. Nobody has ever said please to a sea wall.'], post:['*Old Groyne*|Oof. Well stacked, for a small one.','*Old Groyne*|Here is the letter. Birch bark. It came down on the last of the water.','_"Hold the water. Please. It is taking me away."_','*Old Groyne*|I never asked what it meant. I ought to have. Stand back, now. I am letting go.'], reward:{ stone:'granite' } } ] },

{ id:'reedholm', n:'Reedholm', sub:'A marsh with nothing to be a marsh about', len:200, plus:1, atk:0,
  pockets:[[30,1,16,20],[88,-1,12,14],[136,1,10,14],[170,-1,8,12]],
  ents:[
    house(22,14,'stilt',2.6), house(34,17,'stilt',3), house(42,12,'stilt',2.4),
    npc('sedge','Sedge',26,5,['moss','mud','drift'],'straw',[
      'Welcome to Reedholm. Please excuse the marsh. It is not usually this . . . *crunchy*.',
      'Mother Mire took all the water that was left and sat down on it. She says it is for the frogs.',
      'The frogs would like it known that they were not consulted.'],['Squelch! Did you hear that? Oh, I could cry. I could, now! There is enough water!'],{ main:1 }),
    npc('tam','Old Tam',38,8,['basalt','lime','moss','drift'],'pipe',[
      'You want to win a fight, look for the thin stone in the middle. Take it out and let the rest think about its choices.',
      'Friend of mine could soak a stone till it weighed double. Never lost at skittles again.'],['River is back. Knees are bad. Can’t have everything.']),
    npc('pippa','Pondkeeper Rill',33,15,['lime','mud','chalk'],'bow',[
      'I count the frogs at night. There ought to be a hundred and one. There are a hundred.',
      'It is Humphrey. He is the bass. Without him the choir is all top and no bottom, and you know what happens to things like that.'],
      ['Listen. All hundred and one.'],{ quest:{ item:'Humphrey the frog', s:142, o:15, done:['Humphrey! You great damp trombone!','Take this, please. It fell in the pond a long time ago and it still smells of summer.'], reward:{ stone:'amber' } } }),
    { k:'shop', s:44, o:4, n:'Dabble', st:['mud','moss','chalk'], hat:'basket', sell:['broth','resin','tea','thunder'], stones:[['chalk',22],['slate',28]] },
    { k:'smith', s:24, o:12, n:'Hone, polisher', st:['basalt','slate','mud'], hat:'apron' },
    camp(50,-4), camp(174,3),
    foe(54,3,'midgling','midgling'), gate('gap',64), foe(74,-3,'bogle'), { k:'join', s:88, o:-13, who:'fenny' }, cache(94,-16,{ item:'resin', grit:14 }), foe(98,2,'bogle','midgling'), foe(106,-4,'midgling','midgling','midgling'),
    gate('vine',116), foe(126,2,'sinker'), foe(138,8,'sinker','midgling'), cache(134,16,{ stone:'chalk' }), foe(146,-3,'bogle','bogle'), gate('gap',154), foe(164,0,'sinker','bogle'),
    keep(47,17,'Tin whistle','Plays one note. It is a good one.'), keep(104,8,'Wedding spoon','Carved with two names and a duck.'), keep(172,-14,'Glass eye','It looks pleased to see you.'),
    { k:'boss', s:188, f:'mire', pre:['*Mother Mire*|Hush, small dry thing. You will wake them.','*Mother Mire*|Every spring the river runs off with my eggs and my reeds and my best mud. This year I was asked to keep it. So I am keeping it.','Wrack|Madam, I am a heron. I have eaten a great many of your frogs. Even I think this has gone too far.'], post:['*Mother Mire*|Oh, my old knees. Sit me down. No. I am down.','*Mother Mire*|I had one of these letters. Same as the wall had, I expect.','_"Only for a season. Then I will be ready."_','*Mother Mire*|Ready for what, I wondered. You do not get ready for a river. You just get in.'], reward:{ stone:'moss' } } ] },

{ id:'millrace', n:'Millrace', sub:'Gold terraces, and a wheel that will not turn', len:200, plus:2, atk:1,
  pockets:[[30,-1,16,20],[92,1,12,14],[134,-1,11,14],[172,1,8,12]],
  ents:[
    house(20,-13,'round',3), house(33,-19,'round',2.6), house(44,-13,'round',2.8), { k:'mill', s:26, o:12 },
    npc('oat','Bailiff Oat',28,-5,['granite','lime','mud','chalk'],'straw',[
      'You will be the inspector. No? You look like an inspector. You have a very level head.',
      'Grist has stopped the wheel. Says he is owed. The river has turned him for free, he says, or he has turned for it, and either way there is a bill.',
      'No wheel, no flour. No flour, no buns. I want you to understand how serious this is.'],['BUNS! I mean, thank you, on behalf of the parish. *Buns!*'],{ main:1 }),
    npc('stook','Stook the scarecrow',40,-20,['drift','mud','drift'],'straw',[
      'I have not scared one crow. They come and tell me their problems.',
      'I had a hat with a bell on it. Very stern. It blew off up the terraces. I think I could do the job if I had the hat.'],
      ['One of them *flinched* today. I have never felt so alive.'],{ quest:{ item:'Stern hat', s:138, o:-15, done:['How do I look? No, do not say it. I can see it in your eye.','The crows found this. They want you to have it. They are really very thoughtful.'], reward:{ stone:'flint' } } }),
    npc('dusty','Miller’s daughter, Bran',22,8,['lime','slate','chalk'],'cap',[
      'Grist used to sing while he turned. All one note, but you got fond of it.',
      'He is bottom-heavy. You won’t knock him over from below. Look for his soft stones, up in the middle.'],['He is singing again! It is still all one note!']),
    { k:'shop', s:36, o:3, n:'Farthing', st:['lime','mud','chalk'], hat:'basket', sell:['broth','resin','tea','thunder'], stones:[['flint',38],['amber',42]] },
    { k:'smith', s:46, o:-6, n:'Burnish, polisher', st:['basalt','iron','slate'], hat:'apron' },
    camp(52,4), camp(174,-4),
    foe(57,-2,'crowstone','crowstone'), gate('vine',68), foe(78,3,'thresh'), { k:'join', s:92, o:12, who:'quern' }, foe(104,-3,'thresh','crowstone'), cache(98,18,{ stone:'granite' }), foe(112,4,'crowstone','crowstone','crowstone'),
    gate('rocks',122), foe(133,-9,'grinder'), foe(142,2,'grinder','crowstone'), cache(134,-18,{ item:'tea', grit:20 }), lock(154,'The mill sluice',['granite','lime','mud','drift','lime'],{ 0:'lime' },'The bottom stone is set in the sluice and cannot move.'), foe(163,-3,'thresh','thresh'), foe(169,4,'grinder','thresh'),
    keep(50,-17,'Bent sickle','Curved like a question.'), keep(108,9,'Seed packet','"Sow in spring." It does not say which one.'), keep(176,13,'Prize ribbon','Second place, marrows. There was only one other marrow.'),
    { k:'boss', s:188, f:'grist', pre:['*Grist*|TICKETS.','Shingle|. . .','*Grist*|No ticket, no river. Four hundred years I have turned for that water, and has it ever once turned for me?','Quern|I knew him when he was a pebble, you know. He was a *lovely* pebble.'], post:['*Grist*|All right. ALL RIGHT. Put it on the account.','*Grist*|I never got paid, you know. I got a letter that promised.','_"I can pay in silence. I have so much of it."_','*Grist*|Turns out I do not even like silence. Stand clear of the wheel.'], reward:{ stone:'iron' } } ] },

{ id:'underfern', n:'Underfern', sub:'The gorge where the trees are older than the names for them', len:200, plus:2, atk:1,
  pockets:[[28,1,14,18],[78,-1,10,12],[110,1,10,12],[140,-1,10,14],[170,1,8,12]],
  ents:[
    house(20,14,'stump',2.8), house(34,17,'stump',3.2), house(40,10,'stump',2.4),
    npc('frond','Warden Frond',26,5,['moss','lime','moss','drift'],'leaf',[
      'Soft steps, please. The Sexton Oak is digging again.',
      'He has laid the river to rest. That is how he puts it. There was a service. It was rather moving, until we realized what it meant.',
      'He will not hear that it is only asleep. He has buried so many things, and he has been right about all the others.'],['The ferns uncurled this morning. All of them, all at once. It sounded like applause.'],{ main:1 }),
    npc('spore','Uncle Spore',36,6,['basalt','mud','moss'],'capm',[
      'Do not eat the blue ones. Do not eat the red ones. The brown ones are my cousins.',
      'If a foe keeps growing back, do not nibble. Take a big bite out of the middle.'],['I ate a blue one. To celebrate. I can hear *maps*.']),
    npc('hollis','Hollis, beekeeper',30,16,['granite','lime','amber'],'veil',[
      'My bees have moved. They left a note. Well. They left an *arrangement*.',
      'Their queen’s little gold bell is out there somewhere. If you bring it back they might come home.'],
      ['Back in the hive and complaining already. Bliss.'],{ quest:{ item:'Queen’s bell', s:144, o:-16, done:['Listen to them! That is a happy hum. The other hum is different. You run from the other hum.','Honey turns to this if you wait long enough. I have been waiting quite a while.'], reward:{ stone:'amber' } } }),
    { k:'shop', s:42, o:3, n:'Groat', st:['lime','moss','chalk'], hat:'basket', sell:['broth','resin','tea','thunder','cordial'], stones:[['flint',44],['iron',70]] },
    { k:'smith', s:22, o:10, n:'Buff, polisher', st:['basalt','slate','moss'], hat:'apron' },
    camp(50,-4), camp(174,3),
    foe(53,2,'burr'), gate('gap',62), foe(72,-4,'burr','puffcap'), cache(80,-14,{ stone:'slate' }), foe(86,3,'puffcap','puffcap','burr'), gate('rocks',98), foe(108,8,'antler'), cache(112,16,{ item:'cordial', grit:20 }), foe(118,-3,'antler','puffcap'),
    lock(128,'The root door',['basalt','moss','quartz','lime','mud','drift'],{ 5:'quartz' },'The door wants the quartz on top, where the light can find it.'), foe(136,2,'burr','burr'), foe(146,-9,'antler','burr'), gate('vine',156), foe(166,1,'antler','antler'),
    keep(46,17,'Acorn cup','Fits a thumb perfectly. Whose, though?'), keep(114,4,'Owl feather','Barred gray and brown. It makes no sound at all.'), keep(172,14,'Lost mitten','Grown over with moss. It looks warmer that way.'),
    { k:'boss', s:188, f:'sexton', pre:['*The Sexton Oak*|Dearly beloved. Mind the roots.','*The Sexton Oak*|We lay to rest the river, which was quick, and is now quiet. If anyone knows a reason it should not be so . . .','Fenny|Me! I do! It is still WET at the bottom!','*The Sexton Oak*|. . . let them speak to me about it *afterward*.'], post:['*The Sexton Oak*|Not dead, then. Only held. I have never been so glad to be wrong.','*The Sexton Oak*|The letter should have told me. The dead do not write.','_"Do not tell the small ones. They would worry."_','*The Sexton Oak*|Somebody up there is frightened, little stone. Go gently.'], reward:{ stone:'quartz' } } ] },

{ id:'glasswater', n:'Glasswater', sub:'A drained lake, and the town that was under it', len:200, plus:3, atk:2,
  pockets:[[30,-1,14,20],[30,1,10,18],[86,1,12,14],[132,-1,12,14],[166,1,10,14]],
  ents:[
    house(18,-14,'sunk',3), house(30,-18,'sunk',3.2), house(42,-13,'sunk',2.6), house(24,14,'sunk',2.8), { k:'steeple', s:38, o:16 }, house(84,17,'sunk',3), house(130,-17,'sunk',3), house(140,-13,'sunk',2.6),
    npc('mere','Mayor Mere',26,-4,['quartz','slate','slate','chalk'],'chain',[
      'Good evening. It is always evening here. It used to be a good deal *wetter*.',
      'We are the town at the bottom of the lake. We were quite happy. Nobody visits, and one gets used to the weight.',
      'Then the Choir drank the lake so that it could hear itself think. Now I can see the *stars*, and I do not care for them. There are so many, and not one has introduced itself.'],['Ah. That is better. A proper ceiling.'],{ main:1 }),
    npc('dredge','Dredge',36,5,['basalt','lime','mud','drift'],'cap',[
      'I found a whole street this morning. It was where we left it.',
      'The Choir is all one stack, but it stands on glass. Three voices. Shake the middle one.'],['Back to work. I dig things up, the lake puts them back. It is a living.']),
    npc('lull','Lull',22,8,['slate','chalk'],'bow',[
      'I cannot sleep. The lake used to rock me.',
      'My music box is out on the flats. It only plays the first half of the song. The lake always did the rest.'],['. . . zzz . . . *(She is humming the second half.)*'],{ quest:{ item:'Music box', s:138, o:-17, done:['That is the one. *(It plays four small notes, and waits.)*','You can have my night light. I think I will be all right without it now.'], reward:{ stone:'geode' } } }),
    { k:'shop', s:44, o:-5, n:'Obol', st:['quartz','slate','chalk'], hat:'basket', sell:['broth','resin','tea','thunder','cordial'], stones:[['amber',55],['iron',78]] },
    { k:'smith', s:20, o:3, n:'Lap, polisher', st:['basalt','quartz','slate'], hat:'apron' },
    camp(50,5), camp(174,-4),
    foe(55,-2,'chime'), gate('rocks',64), foe(74,3,'salter'), { k:'join', s:86, o:11, who:'dunstan' }, cache(92,17,{ stone:'flint' }), foe(98,-4,'salter','chime'), foe(108,3,'chime','chime'),
    gate('stones',118), foe(128,2,'anchorite'), foe(136,-8,'anchorite','salter'), cache(128,-19,{ item:'cordial', grit:26 }), lock(152,'The bell-ringer’s door',['iron','slate','quartz','granite','slate','chalk'],{ 1:'slate' },'A slate step is built into the door, second from the bottom.'), foe(160,4,'salter','salter','chime'), foe(168,-3,'anchorite','chime'),
    keep(48,16,'Barnacled teapot','Still full. You decide not to look.'), keep(106,-10,'Key to nothing','It is labeled "The other one".'), keep(170,16,'Toy boat','It has been waiting for this all its life.'),
    { k:'boss', s:188, f:'choir', pre:['*The Still Choir*|Ssh.','*The Still Choir*|For a thousand years we sang under the water, and all we ever heard was water. Now there is quiet. We were promised it would last.','Dunstan|Bells of quality, madam, are *meant* to be interrupted.'], post:['*The Still Choir*|. . . it was too quiet. We did not like to say.','*The Still Choir*|We sang and it went nowhere. A song wants something to go through.','_"I was taller once. I counted."_','*The Still Choir*|That was in ours. We do not know who counts themselves. It is very sad. Sing something on your way up.'], reward:{ stone:'geode' } } ] },

{ id:'snowline', n:'The Snowline', sub:'Above the last tree and below the last reason', len:200, plus:4, atk:2,
  pockets:[[28,1,14,18],[74,-1,10,12],[106,1,11,12],[140,-1,11,12],[170,1,9,12]],
  ents:[
    house(20,13,'snow',2.8), house(32,17,'snow',3.2), house(41,11,'snow',2.6),
    npc('firn','Captain Firn',26,4,['granite','rime','slate','chalk'],'fur',[
      'Halt! Who goes up? Nobody goes up. I have a sign about it.',
      'Cornice has the pass. It is one big shelf of ice and it has not moved in a month. Neither has the river. Those facts are related.',
      'If you must go, go fast. Ice is patient. It is the only thing it has.'],['The sign now says "Mind the river". I painted it myself. I may frame it.'],{ main:1 }),
    npc('serac','Serac',36,6,['rime','slate','rime'],'fur',[
      'When you slip somebody up here, a heavy stone will slide off *anything* lighter. Even a bit lighter.',
      'That goes for you too, I am afraid.'],['I am melting a little. It is a nice feeling. Do not tell the captain.']),
    npc('cairnie','Postmistress Rook',30,15,['basalt','lime','slate'],'cap',[
      'I am the one who delivered them. The letters on bark. I never read the mail. I did notice it was *damp*.',
      'I dropped my satchel by the ice shelf. There is one letter left in it, and it has no name on the front.'],['I found the address, by the way. It just says "Down".'],{ quest:{ item:'Mail satchel', s:146, o:-14, done:['All here. And the last one . . . oh. It is for *you*. Well. It says "For whoever comes".','_"If you have walked this far, then you are lighter than I am. What is that like?"_','Take this. It is regulation issue, and I do not much like regulations.'], reward:{ stone:'rime' } } }),
    { k:'shop', s:44, o:3, n:'Shilling', st:['lime','rime','chalk'], hat:'basket', sell:['broth','resin','tea','thunder','cordial'], stones:[['iron',84],['geode',90]] },
    { k:'smith', s:21, o:7, n:'Gloss, polisher', st:['basalt','rime','slate'], hat:'apron' },
    camp(48,-4), camp(174,3),
    foe(51,2,'drifter','drifter'), gate('stones',60), foe(70,2,'hoar'), cache(76,-14,{ stone:'rime' }), foe(82,-3,'hoar','drifter'), gate('gap',94), foe(103,7,'cornlet'), cache(108,16,{ item:'cordial', grit:30 }), foe(114,-2,'hoar','hoar'),
    gate('vine',126), foe(135,0,'cornlet','drifter'), foe(144,-8,'hoar','drifter','drifter'), gate('rocks',156), foe(165,1,'cornlet','hoar'),
    keep(47,16,'Frozen rose','Red all the way through.'), keep(110,8,'Cracked compass','It points at you.'), keep(172,14,'Snow globe','There is a small beach inside it.'),
    { k:'boss', s:188, f:'cornice', pre:['*Cornice*|nnnnnnnno further','*Cornice*|if you let go you fall. if you fall you melt. if you melt you are GONE','Dunstan|I was thrown in a lake, dear. One gets over it.','*Cornice*|HOLD STILL'], post:['*Cornice*|oh. oh, it is *warm*','*Cornice*|i am running. look. i am running and i am still me','_"If you let go, I will be a beach."_','*Cornice*|he lives inside. the old one. he is so tired from holding on'], reward:{ stone:'rime' } } ] },

{ id:'fellheart', n:'Fellheart', sub:'Inside the mountain, where the river is born', len:176, plus:4, atk:3,
  pockets:[[24,-1,10,14],[68,1,9,12],[100,-1,9,12],[132,1,9,12]],
  ents:[
    npc('echo','An echo',18,-3,['geode','slate'],'none',[
      'You came up. Nobody comes up. Everything goes *down* from here.',
      'He writes at night and drops them in the spring. He thinks nobody can hear him being afraid.'],['Quiet now. The good sort.'],{ main:1 }),
    { k:'shop', s:26, o:-11, n:'Penny, lost', st:['geode','slate','chalk'], hat:'basket', sell:['broth','resin','tea','thunder','cordial'], stones:[['geode',95],['iron',90]] },
    { k:'smith', s:22, o:6, n:'Luster, polisher', st:['iron','geode','slate'], hat:'apron' },
    camp(30,5), camp(150,-4),
    foe(38,0,'ember','ember'), lock(48,'The first door',['iron','granite','geode','amber','slate','flint','chalk'],{ 2:'amber' },'Seven stones. The amber is fused third from the bottom.'), foe(58,3,'vein'), cache(70,12,{ stone:'geode' }), foe(72,-2,'ember','vein'),
    gate('gap',82), foe(92,2,'vein','vein'), cache(102,-13,{ item:'cordial', grit:40 }), foe(100,-3,'sleeper'), gate('stones',112), foe(122,2,'sleeper','ember'), cache(125,13,{ stone:'iron' }), gate('vine',136), foe(145,0,'sleeper','vein'),
    keep(34,-9,'Birch-bark pencil','Worn down to almost nothing.'), keep(104,-6,'A very old footprint','You could sit in it.'), keep(146,8,'Grain of sand','You know this one. You grew up on this one.'),
    { k:'boss', s:162, f:'fell', pre:['*Old Fell*|Oh. A little one.','*Old Fell*|I had hoped it would be somebody I could be angry with.','*Old Fell*|I was so tall, once. I had a second peak. The river took it, a crumb at a time, and it never said where it was going. I only wanted to stop being *less*.','Shingle|. . . !','*Old Fell*|I know. I know it hurts them. I cannot let go. I do not remember how. You will have to help me.'], post:[], reward:{} } ] } ];

const ENDING = ['*Old Fell*|. . . there. I have dropped everything.','*Old Fell*|Look at me. I am hardly a hill.','Wrack|Shingle. Show him. The thing you picked up on the way in.','_You hold out a single grain of sand._','*Old Fell*|That is . . . that is *mine*. That is from my second peak. Where did you get it?','Quern|From home, dear. There is a whole beach of it. Miles.','Fenny|Children make castles out of you!','Dunstan|There is a kite.','*Old Fell*|You mean that I . . . all this time, I was not getting smaller.','*Old Fell*|I was getting *there*.','Shingle|. . . ♥','*Old Fell*|Yes. I see it now. You have my chin.','_The mountain lets out a breath it has been holding for twelve days, and the river goes home._'];
const CREDITS = ['The river reached Saltmouth a little after noon.','Ballast reported eleven boats, afloat. Even that one.','Mother Mire now leads the frogs in an evening class.','Grist sent the river a bill. The river has not replied.','The Sexton Oak has taken up planting.','The Still Choir sings on Thursdays. You can hear it from the road.','Cornice is a waterfall and says it is the best thing it has ever done.','Old Fell gets a letter every week, by the slow post, from a very small stone.','He is told that he is a wonderful beach.'];
const JOIN = {
  wrack:['_There is a heron under the upturned boat. It is made of driftwood, and it is pretending that it meant to be there._','Wrack|Ah. An audience. You will have noticed that I am trapped. I had not planned to mention it.','_You put your shoulder to the boat and roll it over._','Wrack|Hm! Three stones and no manners. I approve. You are going up the river. I used to *stand* in that river. It was my whole career.','Wrack|I shall come. I can carry you a little way through the air, if you hold on and do not talk.','_**Wrack joined you.** Hold Jump in the air to glide._'],
  fenny:['_A toad made of peat is sitting in the last puddle in Reedholm. The puddle is smaller than the toad._','Fenny|This is MY puddle and I am very HAPPY in it.','Fenny|. . . are you going to where the water is?','Fenny|I am coming. I can carry a whole bucket in my cheeks. I can grow things with it! Watch out though. I grow them quite FAST.','_**Fenny joined you.** Use your friend beside a seed mound to grow a way up._'],
  quern:['_What you took for a lost millstone puts out four feet and a head._','Quern|Hello, dear. Do not mind me. I came to have a word with Grist, and I stopped for a rest. That was in the spring.','Quern|I was his grandmother’s millstone, you know. I have flattened a good many things in my time. It does wonders for the temper.','Quern|You will want somebody sensible along. Climb behind me when things get nasty.','_**Quern joined you.** Use your friend beside a rockfall to roll through it._'],
  dunstan:['_A bronze bell is lying in the salt. Two eyes on stalks look out from under it, then two claws, then a good deal of leg._','Dunstan|Do *not* ring me. I will ring when I am ready.','Dunstan|I fell from that steeple in the great wind. The crab was already down here. We came to an arrangement.','Dunstan|There are standing stones on the road up that will only step aside for a bell of quality. I happen to be one. Shall we?','_**Dunstan joined you.** Use your friend beside standing stones to ring them awake._'] };
return { FOES, REGIONS, ENDING, CREDITS, JOIN };
})();
if (typeof module !== 'undefined') module.exports = DATA;
