// Everything that is content rather than code: items, crops, fish, recipes, people and what they say, goals.
export const SEASONS=['Spring','Summer','Autumn','Winter'],DAYS=14,WEEK=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
// crops: season list, days per stage (4 stages of growth), regrow days, seed price, sale price, how many you pick
export const CROPS={
 radish:{n:'Radish',s:[0],d:4,seed:20,p:42},pea:{n:'Snap peas',s:[0],d:6,re:3,seed:45,p:26,q:2},strawberry:{n:'Strawberry',s:[0],d:8,re:3,seed:90,p:56,q:2},cabbage:{n:'Cabbage',s:[0],d:8,seed:60,p:148},tulip:{n:'Tulip',s:[0],d:6,seed:28,p:66},
 tomato:{n:'Tomato',s:[1],d:7,re:3,seed:55,p:36,q:2},corn:{n:'Corn',s:[1,2],d:9,re:4,seed:90,p:68},melon:{n:'Melon',s:[1],d:11,seed:85,p:290},blueberry:{n:'Blueberry',s:[1],d:9,re:3,seed:80,p:30,q:3},sunflower:{n:'Sunflower',s:[1,2],d:7,seed:40,p:98},
 pumpkin:{n:'Pumpkin',s:[2],d:11,seed:110,p:285},yam:{n:'Yam',s:[2],d:6,seed:50,p:62,q:2},eggplant:{n:'Eggplant',s:[2],d:7,re:4,seed:42,p:70},wheat:{n:'Wheat',s:[1,2],d:4,seed:12,p:28},cranberry:{n:'Cranberry',s:[2],d:7,re:4,seed:95,p:42,q:2},
 kale:{n:'Frost kale',s:[3],d:5,seed:45,p:92},moonbell:{n:'Moonbell',s:[3],d:9,seed:130,p:255},leek:{n:'Leek',s:[3],d:4,seed:26,p:54},frostberry:{n:'Frostberry',s:[3],d:7,re:3,seed:85,p:38,q:2},
 rhubarb:{n:'Rhubarb',s:[0],d:7,re:4,seed:110,p:92,y:2},okra:{n:'Okra',s:[1],d:6,re:2,seed:95,p:58,y:2},saffron:{n:'Saffron',s:[2],d:9,seed:220,p:410,y:2},glasspear:{n:'Glass pear',s:[3],d:10,seed:250,p:480,y:2}};
const I={};
for(const[k,c]of Object.entries(CROPS)){I[k]={n:c.n,t:'crop',p:c.p,e:{tulip:0,sunflower:0,wheat:4,moonbell:30,saffron:4,glasspear:40,melon:32,pumpkin:26}[k]??14};I['seed_'+k]={n:c.n+' seeds',t:'seed',crop:k,p:c.seed>>1,buy:c.seed}}
const add=(t,o)=>{for(const[k,v]of Object.entries(o))I[k]={n:v[0],t,p:v[1],e:v[2]||0,...v[3]}};
add('tool',{hoe:['Hoe',0],can:['Watering can',0],scythe:['Scythe',0],axe:['Axe',0],pick:['Pickaxe',0],rod:['Fishing rod',0]});
add('animal',{egg:['Egg',52,12],milk:['Milk',118,22],wool:['Wool',215],honey:['Honey',135,25]});
add('mat',{wood:['Wood',3],stone:['Stone',3],copper:['Copper ore',18],silver:['Silver ore',46],glimmer:['Glimmerstone',220],ember:['Emberglass',130],star:['Starstone',260],heartwood:['Heartwood',0,0,{d:'A sliver of the oak’s deepest root. It is warm, and it hums.'}],hay:['Hay',4],compost:['Compost',8,0,{d:'Rake it into tilled soil before planting for better crops.'}]});
add('forage',{ramp:['Wild ramps',38,12],morel:['Morel',62,10],fiddlehead:['Fiddlehead',34,8],raspberry:['Raspberries',36,14],chicory:['Chicory',32,4],elderberry:['Elderberries',40,12],hazelnut:['Hazelnuts',44,12],chanterelle:['Chanterelle',70,12],wintergreen:['Wintergreen',42,8],pinecone:['Silver pinecone',48],cherry:['Cherries',58,14],peach:['Peach',82,18],apple:['Apple',66,16],pear:['Pear',72,16]});
add('love',{posy:['Ribbon posy',150,0,{d:'Give it to someone when you want to be more than friends.'}],twin:['Twin lantern',2000,0,{d:'Two lights on one hook. In the hollow, this is how you ask someone to marry you.'}]});
// fish: season list, place, hours, how hard it pulls 1-5, body shape and colours
export const FISH={
 dace:['Creek dace',26,'0123','r',0,24,1,'#9db08a','#e8e2c0',.8],trout:['Speckled trout',58,'023','r',6,20,2,'#8a7a4a','#f0c49a',1.05],bass:['Bronze bass',74,'012','l',6,22,3,'#6f8043','#dfe0b4',1.15],perch:['Sunny perch',44,'12','rl',6,19,1,'#d9a53a','#fff0c0',.85],
 catfish:['Whisker cat',120,'12','l',19,26,4,'#5a5a62','#c9c4bc',1.3],pike:['River pike',138,'23','r',6,26,4,'#587a55','#dfe6c8',1.4],salmon:['Rosefin salmon',152,'2','r',6,26,3,'#d9705e','#f6d3c0',1.3],eel:['Dusk eel',96,'0123','r',18,26,3,'#3c4a52','#9fb2a8',1.5],
 carp:['Lantern carp',210,'1','l',19,26,4,'#e8743a','#ffe2a8',1.25],icefin:['Icefin',165,'3','l',6,26,3,'#8fc4e0','#f2fbff',1.1],bluegill:['Bluegill',36,'012','l',6,20,1,'#4a78a8','#f0b070',.8],elder:['The Old Mayor',900,'0123','l',20,26,5,'#5b6e4e','#e8d38a',1.9]};
for(const[k,f]of Object.entries(FISH))I[k]={n:f[0],t:'fish',p:f[1],e:k==='elder'?0:10,fish:f};
export const RECIPES={
 fritters:['Ramp fritters',130,55,{ramp:2,egg:1}],stew:['Hollow stew',210,75,{radish:2,cabbage:1}],pie:['Berry pie',250,70,{strawberry:2,wheat:1,egg:1}],chowder:['Corn chowder',235,80,{corn:1,milk:1}],grill:['Riverbank grill',190,70,{trout:1,wood:2}],omelette:['Morel omelette',220,65,{egg:2,morel:1}],
 soup:['Pumpkin soup',560,100,{pumpkin:1,milk:1}],jam:['Raspberry jam',160,40,{raspberry:3}],honeycake:['Honey cake',330,85,{honey:1,egg:1,wheat:1}],kaletart:['Kale tart',300,80,{kale:1,egg:1,milk:1}],leeksoup:['Leek soup',190,75,{leek:2,milk:1}],crumble:['Orchard crumble',290,85,{apple:2,wheat:1}],frostjam:['Frostberry jam',210,45,{frostberry:3}],saffronbun:['Saffron bun',760,95,{saffron:1,wheat:1,egg:1}]};
for(const[k,r]of Object.entries(RECIPES))I[k]={n:r[0],t:'dish',p:r[1],e:r[2],need:r[3]};
// furniture: [name, price to sell, 0, {k: where it goes, r: size, buy: price, from: who sells it}]
export const FURN={f_table:['Oak table',160,{k:'floor',r:.62,buy:320}],f_chair:['Kitchen chair',70,{k:'floor',r:.3,buy:140,sit:1}],f_arm:['Armchair',260,{k:'floor',r:.46,buy:520,sit:1}],f_sofa:['Sofa',440,{k:'floor',r:.6,buy:880,sit:1}],f_lamp:['Standing lamp',130,{k:'floor',r:.22,buy:260,lamp:1}],f_plant:['Potted fern',80,{k:'floor',r:.28,buy:160}],f_shelf:['Bookshelf',240,{k:'floor',r:.5,buy:480}],f_clock:['Tall clock',470,{k:'floor',r:.34,buy:950}],f_desk:['Writing desk',210,{k:'floor',r:.55,buy:420}],f_vase:['Vase of tulips',60,{k:'floor',r:.18,buy:120}],f_rug1:['Sunflower rug',150,{k:'rug',r:1,buy:300}],f_rug2:['River rug',150,{k:'rug',r:1,buy:300}],f_pic1:['Painting of the oak',190,{k:'wall',buy:380}],f_pic2:['Painting of the lake',190,{k:'wall',buy:380}],f_quilt:['Wall quilt',220,{k:'wall',buy:450}],
 f_tank:['Fish tank',700,{k:'floor',r:.55,buy:1400,from:'nell'}],f_organ:['Pump organ',1300,{k:'floor',r:.65,buy:2600,from:'nell'}],f_globe:['Brass globe',420,{k:'floor',r:.3,buy:840,from:'nell'}],f_screen:['Painted screen',360,{k:'floor',r:.6,buy:720,from:'nell'}],
 f_star:['Star chart',300,{k:'wall',from:'gift'}],f_moth:['Jar of fireflies',300,{k:'floor',r:.2,from:'gift',lamp:1}],f_snow:['Snow globe',300,{k:'floor',r:.22,from:'gift'}],f_ribbon:['Blue ribbon',300,{k:'wall',from:'gift'}],f_nora:['Nora’s chair',400,{k:'floor',r:.32,from:'gift',sit:1}],f_keeper:['Keeper’s lantern',900,{k:'floor',r:.24,from:'gift',lamp:1}],
 w_cream:['Cream wallpaper',60,{k:'paper',buy:120,c:['#f2e4c4','#e8d5ac']}],w_sage:['Sage wallpaper',60,{k:'paper',buy:120,c:['#b8c9a6','#a8bb96']}],w_rose:['Rose wallpaper',60,{k:'paper',buy:120,c:['#e6b8ae','#dca79c']}],w_night:['Midnight wallpaper',90,{k:'paper',buy:180,c:['#40557a','#384b6d']}],b_oak:['Oak floor',60,{k:'boards',buy:120,c:'#b07f4c'}],b_pale:['Birch floor',60,{k:'boards',buy:120,c:'#d9bd92'}],b_dark:['Walnut floor',90,{k:'boards',buy:180,c:'#6e4a34'}]};
for(const[k,f]of Object.entries(FURN))I[k]={n:f[0],t:'furn',p:f[1],e:0,f:f[2],d:{paper:'Use it at home to paper the walls.',boards:'Use it at home to lay a new floor.',wall:'Hangs on the back wall at home.'}[f[2].k]||'For your home.'};
add('place',{sprinkler:['Sprinkler',90,0,{d:'Waters the eight tiles around it each morning.'}],hive:['Beehive',250,0,{d:'Makes honey every four days, except in winter.'}],scare:['Scarecrow',60,0,{d:'Crows leave your crops alone while one stands in the field.'}]});
export const ITEMS=I;export const QUAL=['','Fine','Superb'],QMUL=[1,1.25,1.6];
export const FORAGE=[['ramp','morel','fiddlehead'],['raspberry','chicory','raspberry'],['elderberry','hazelnut','chanterelle'],['wintergreen','pinecone','wintergreen']];
export const FISHCHANCE=(k,season,hour,place)=>{const f=FISH[k];return f[2].includes(season)&&f[3].includes(place)&&hour>=f[4]&&hour<f[5]};

// upgrades: price, materials
export const TOOLUP=[null,[900,{copper:5}],[3200,{silver:6}],[9000,{star:4,ember:4}]],TIER=['Iron','Copper','Silver','Star'];
export const BUILD={coop:['Chicken coop','Room for six hens beside the pasture.',1500,{wood:50,stone:15}],barn:['Barn','Room for six cows or sheep.',4200,{wood:100,stone:50}],kitchen:['Kitchen wing','A proper stove, so you can cook at home. You also wake with more energy.',2800,{wood:70,stone:40}],pack:['Bigger pack','Ten more pockets.',1200,{}],green:['Greenhouse','Thirty-two squares of soil under glass. Anything grows there in any season, even winter.',9500,{wood:80,stone:80,silver:4}]};
export const ANIMALS={hen:['Hen',650,'coop','egg',1],cow:['Cow',2200,'barn','milk',1],sheep:['Sheep',2800,'barn','wool',3]};

// the people of the hollow
export const FOLK={
 odessa:{n:'Odessa Quill',job:'Runs Quill Seed and Sundry',love:['tulip','jam','sunflower'],like:['strawberry','chicory','honey','egg','moonbell'],bad:['stone','hay'],
  look:{f:1,skin:'#8a5a3c',hair:'#4a4550',style:'bun',shirt:'#c9512f',pants:'#3d4a68',skirt:1,apron:'#f2e6c8',glasses:1,build:1.06},
  talk:['The Sundry opens at nine. Seeds go stale if you keep them, so plant what you buy.','I keep every seed packet I ever sold in a drawer. Yours will go in there too.','Peas and tomatoes keep giving after the first picking. Cabbages give once, and give big.'],
  season:['Tulips sell well at the oak. People like to hang them by the lanterns.','A melon takes eleven days. Plant by the third or save your money.','Pumpkins, pumpkins. Bram ate four slices of pie and blamed the dog.','Moonbells only open in snow. My mother called them rude flowers.'],
  rain:'Rain on the roof and no one in the shop. I have been reading the almanac out loud to the beans.',friend:['You know, I nearly closed the shop last winter. I am glad I was too stubborn.','I wrote your name on the good drawer. That one is for people who stay.'],fest:'Every lantern up there has a story. Go on and look for yours.'},
 bram:{n:'Bram Tolliver',job:'Smith and carpenter',love:['silver','soup','glimmer'],like:['copper','stew','grill','corn','bass'],bad:['tulip','chicory'],
  look:{skin:'#e0a884',hair:'#8c3f22',style:'short',beard:1,shirt:'#55708a',pants:'#5a4632',apron:'#6b4a30',build:1.28,tall:1.09},
  talk:['Bring me ore and coin and I will put a better edge on that hoe.','Measure twice, cut once, then find out the wall is crooked anyway.','The quarry is up the north road. Copper shows green, silver shows bright.'],
  season:['Good building weather. The nails go in like butter.','Forge in summer. It is exactly as nice as it sounds.','Cut your wood before the snow. Ask me how I know.','Cold hands, warm forge. Stand here a minute if you like.'],
  rain:'I fixed this roof myself, so if it leaks, I never said that.',friend:['Pip talks about you at supper. All of supper.','I built the oak stairs when Pip was born. Thought I should leave one thing that lasts.'],fest:'I hung these ropes. If a lantern falls on you, act surprised.'},
 juniper:{n:'Juniper Vale',job:'Keeps the ranch',love:['milk','honeycake','pumpkin'],like:['wool','egg','corn','yam','hazelnut'],bad:['copper','eel'],
  look:{f:1,skin:'#c98d62',hair:'#2d211d',style:'braid',shirt:'#e2a63a',pants:'#47618c',overalls:1,hat:'#a87642',build:1},
  talk:['Say good morning to your hens. They notice.','Hay for the winter comes from grass in the summer. Take your scythe to the pasture.','A cow that is petted every day gives the good milk. That is just manners.'],
  season:['Calving season. I have slept four hours since Tuesday.','The sheep look at me like I invented the heat.','You can smell the hay barn from the bridge. Best smell there is.','I put sweaters on the chickens once. They took it personally.'],
  rain:'Animals stay in when it rains. Smarter than us.',friend:['I turned down a job in the city to stay with these animals. No regrets. Well, one goat.','You have good hands with them. I would trust you with mine.'],fest:'I brought one of the hens. Please do not tell the others.'},
 wren:{n:'Wren Abara',job:'Beekeeper and plant collector',love:['moonbell','honey','morel'],like:['chicory','ramp','sunflower','wintergreen','tulip','fiddlehead'],bad:['wood','dace'],
  look:{f:1,skin:'#5f3d2b',hair:'#1f1a1c',style:'curly',shirt:'#3f8f7c',pants:'#e6d7b2',scarf:'#f0c33c',build:.95},
  talk:['Something new comes up in the woods every morning. Get there before the deer do.','Bees do not hate you. You are just in the way of a flower.','I have drawn two hundred and six plants in this hollow. The next one is hiding from me.'],
  season:['Ramps and morels, this week only. Well, all season. But hurry.','The hives are so loud I hear them in my sleep.','Chanterelles smell like apricots. Do not eat one until I have seen it.','Winter is when I do my lettering. Come and look, my R is finally good.'],
  rain:'Rain is the best day for mushrooms. I will be out in it.',friend:['I named a moss after you. It is a very good moss.','I used to move every year. Then the bees liked it here, and so did I.'],fest:'The moths come for the light, but they stay for the bark. I have notes.'},
 pip:{n:'Pip Tolliver',job:'Nine and three quarters',love:['pie','pinecone','glimmer'],like:['strawberry','raspberry','melon','hazelnut','egg','jam'],bad:['cabbage','kale','eel'],
  look:{skin:'#e8b592',hair:'#a34a26',style:'messy',shirt:'#5aa04a',pants:'#7a4a3a',cap:'#d8452e',build:.88,tall:.74},
  talk:['I found a rock that looks like a different rock.','There is a fish in the lake older than my dad. Everybody calls him the Old Mayor.','If you run across the bridge really fast it goes bom bom bom.'],
  season:['I am allowed to stay up until nine now because it is spring.','I jumped off the dock seven times. Eight if you count the dog.','I am being a pumpkin this year. I was a pumpkin last year too.','I built a snow cow. It is mostly snow.'],
  rain:'I am testing which puddle is the deepest. So far it is that one.',friend:['You can see my rock collection. You are the third person ever.','When I grow up I am going to have a farm next to yours, and a bridge.'],fest:'I can see my lantern! It is the crooked one!'},
 elias:{n:'Elias Marrow',job:'Fishes the lake',love:['salmon','chowder','carp'],like:['trout','pike','catfish','grill','icefin','stew'],bad:['sunflower','wool'],
  look:{skin:'#d99c7a',hair:'#e9e6df',style:'short',beard:2,shirt:'#e8b429',pants:'#40505a',hat:'#e8b429',build:1.1,coat:'#e8b429'},
  talk:['Let the line go slack when he runs. Reel when he rests. That is all fishing is.','The catfish wake when the lamps come on.','I was on a boat for thirty years. Now I live next to a smaller one.'],
  season:['Trout are hungry after the melt.','A lantern carp only shows on summer nights. Prettiest thing you will ever put back.','The salmon are running. Do not stand there talking to me.','Icefin bite in the cold. So does everything else.'],
  rain:'Fish cannot tell it is raining. Think about that.',friend:['I had the Old Mayor on my line in the year of the flood. He looked at me. I let him go.','Quiet company is the best kind. You are good at it.'],fest:'From the water it looks like the hill has its own stars.'},
 marigold:{n:'Marigold Finch',job:'Bakes at the Finch Bakery',love:['wheat','egg','strawberry'],like:['blueberry','milk','honey','pumpkin','raspberry','cranberry','elderberry'],bad:['stone','silver'],
  look:{f:1,skin:'#f0c4a4',hair:'#e0a13c',style:'bob',shirt:'#f2a9a0',pants:'#8a5a6a',skirt:1,apron:'#fffaf0',scarfhead:'#d8452e',build:1.12},
  talk:['First loaves come out at five. If you smell it from your porch, that is me saying good morning.','Good flour, good butter, and do not open the oven to check. Trust it.','Once you have a kitchen, bring me an egg and I will tell you what to do with it.'],
  season:['Strawberries! Do you know what I can do with strawberries?','Too hot to bake, so naturally I am baking.','Soup weather. I have been waiting all year for soup weather.','I left a bun on the oven for you. It is the one with the face.'],
  rain:'Rainy days are for cinnamon. That is a rule.',friend:['This is my grandmother’s rolling pin. She hit a bear with it. Twice.','You always bring something in with you. Mud, mostly. But also good cheer.'],fest:'Take a bun. Take two. I made four hundred.'},
 cass:{n:'Cass Renn',job:'Travelling musician',love:['chanterelle','cranberry','omelette'],like:['elderberry','jam','tomato','eggplant','honey','wintergreen'],bad:['hay','wood'],
  look:{skin:'#b57a55',hair:'#c9ccd6',style:'long',shirt:'#6b4a86',pants:'#2f3440',scarf:'#e2703a',vest:'#3a2c48',build:.98,tall:1.04},
  talk:['I only stopped here to fix a wheel. That was in the spring of last year.','Every town has a tune. This one is in six-eight and will not leave me alone.','Come by the square in the evening. I play for whoever is there, and also for moths.'],
  season:['I wrote a song about mud. It is a slow one.','Crickets keep better time than most drummers I have known.','The leaves come down in a rhythm. Listen. No, you talked over it.','My strings go flat in the cold. So do I.'],
  rain:'Six-eight time. The rain. Go on, count it.',friend:['I fixed the wheel months ago. Do not tell anyone.','I put you in the song. Second verse. It is a good verse.'],fest:'They asked me to play until the last lantern goes up. My favourite kind of job.'},
 ines:{n:'Ines Calloway',job:'Stargazer at the old orchard',late:1,love:['star','glasspear','honeycake'],like:['glimmer','ember','moonbell','apple','pear','frostberry'],bad:['hay','wood'],
  look:{f:1,skin:'#a8714c',hair:'#3a2436',style:'tail',shirt:'#36507e',pants:'#4a3f52',scarf:'#e8d9b0',glasses:1,build:.98},
  talk:['The orchard was empty for eleven years. The trees did not seem to mind.','I came for the dark. You cannot buy dark this good.','Up close, a telescope is mostly a lesson in standing still.'],
  season:['Spring skies are shy. You have to wait for them.','Look south after ten. There is a red one that never twinkles.','The apples keep dropping on the roof of my dome. I have started keeping score.','Cold air is steady air. Best seeing all year, if you can feel your hands.'],
  rain:'Cloud. All night, cloud. I am going to polish something.',friend:['I kept a list of places I had lived. I have stopped adding to it.','You ask better questions than most of my professors did.'],fest:'From my dome, this hill looks like a small galaxy.'}};
export const COURT=['juniper','wren','cass','bram','ines'];      // grown-ups who might fall for you
export const LEVEL=[0,60,150,270,420,600];   // friendship points needed for each leaf
// rewards when someone reaches 2 and 4 leaves
export const GIFTS={odessa:[['compost',10],['sprinkler',2]],bram:[['copper',5],['silver',5]],juniper:[['hay',20],['milk',3]],wren:[['morel',4],['hive',1]],pip:[['glimmer',1],['pinecone',5]],elias:[['trout',2],['salmon',2]],marigold:[['pie',2],['honeycake',2]],cass:[['elderberry',5],['glimmer',2]],ines:[['apple',6],['f_star',1]]};

// the twelve lanterns of the Lantern Oak. test(S) decides when one lights
const T=(S,k)=>S.stats[k]||0;
export const LANTERNS=[
 ['First basket','Ship something you grew',S=>T(S,'shipCrop')>=1,1],['Green thumb','Ship 150 crops',S=>T(S,'shipCrop')>=150,150,S=>T(S,'shipCrop')],['A bit of everything','Ship 10 different crops',S=>Object.keys(S.shipped).filter(k=>CROPS[k]).length>=10,10,S=>Object.keys(S.shipped).filter(k=>CROPS[k]).length],
 ['Company','Raise three animals',S=>S.animals.length>=3,3,S=>S.animals.length],['Warm and fed','Collect 40 eggs, milk or wool',S=>T(S,'produce')>=40,40,S=>T(S,'produce')],['Patient hands','Catch 6 kinds of fish',S=>Object.keys(S.caught).length>=6,6,S=>Object.keys(S.caught).length],
 ['Good neighbour','Reach 2 leaves with five people',S=>Object.values(S.friends).filter(f=>f.p>=LEVEL[2]).length>=5,5,S=>Object.values(S.friends).filter(f=>f.p>=LEVEL[2]).length],['True friend','Reach 5 leaves with someone',S=>Object.values(S.friends).some(f=>f.p>=LEVEL[5]),5,S=>Math.max(0,...Object.values(S.friends).map(f=>LEVEL.filter(l=>f.p>=l).length-1))],['Always there','Finish 10 board requests',S=>T(S,'quests')>=10,10,S=>T(S,'quests')],
 ['Honest tools','Upgrade any tool to silver',S=>Object.values(S.tools).some(t=>t>=2),1],['From the stove','Cook 6 different dishes',S=>Object.keys(S.cooked).length>=6,6,S=>Object.keys(S.cooked).length],['A living','Earn 60,000 coins',S=>T(S,'earned')>=60000,60000,S=>T(S,'earned')]];
export const LETTERS={
 1:['Odessa Quill','Welcome to the hollow','You answered the notice, so the old Tansy place is yours. No rent. The only condition is the one we printed: help us light the oak.\n\nThere are twelve lanterns up on the hill. They burned every night when I was small. One comes back each time someone here does something worth remembering.\n\nThere are radish seeds in your pack. Start there.'],
 2:['Elias Marrow','Spare rod','I left a rod in your pack before you came. Stand by the river or the lake and cast. Reel when he rests, let go when he runs.'],
 3:['Juniper Vale','Hens','If you want hens, talk to Bram about a coop, then to me about the hens. Cut the tall grass by the pasture for hay first.'],
 5:['Marigold Finch','The board','People pin small requests to the board in the square. They pay better than the shipping box, and they remember.'],
 7:['Pip Tolliver','SECRET','there are shiny rocks in the quarry. go up the north road from my dads shop. dont tell him i told you. he knows'],
 12:['The Hollow','Lantern Night','On the 14th, everyone climbs to the oak after six. Bring the best thing you have grown and lay it at the roots. We send lanterns up at dark.'],
 21:['Pip Tolliver','FIREFLY NIGHT','it is on the 14th at the meadow by the lake from six. whoever catches the most fireflies wins. we let them go after. i have been practising on moths'],
 22:['Marigold Finch','The Long Table','On the 14th we carry every table in the hollow into the square. Bring three good things from your farm to put on it. It starts at ten in the morning and nobody goes home hungry.'],
 23:['Juniper Vale','Snowfolk','Bram is building forts in the square for the 14th. After four, everybody throws snowballs at the snowfolk until they fall over. There is a bonfire. Wear two scarves.'],
 24:['Bram Tolliver','The old workings','I have shored up the old mine behind the quarry. It goes down a long way, further than my grandfather would say. Take your pickaxe and something to eat. When the ground shakes, move.'],
 25:['Odessa Quill','Someone at the orchard','A light has been on in the old orchard for three nights. I went to see. Her name is Ines and she has brought a telescope the size of a cow. Be kind. The gate past the ranch is open now, and I have some new seeds in.'],
 26:['Nell Harrow','I will be passing','Trader, honest, mostly on time. I set up at the stall in the square on Fridays. Odd seeds, old furniture, things that fell off better carts.'],
 27:['Bram Tolliver','Glass','I have a line on forty panes of good glass. If you want a greenhouse, ask me about building. You could have tomatoes in the snow.']};
export const TIPS=['Rain waters the whole field for you.','Hold the button with a copper or silver tool to work more tiles at once.','Crops picked from composted soil are more often superb.','Friends remember a gift. One a day is plenty.','Fish near dusk. That is when the good ones wake up.','Crops die when their season ends, except the ones that grow in both.','Eat something if your energy runs low.','The oak shows how far the hollow has come. Visit it at night.'];
export const POSY=300,TWIN=[4000,{silver:3,glimmer:1}];
