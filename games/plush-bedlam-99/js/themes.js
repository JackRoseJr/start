/* Ten crews of ten: one hundred original brawlers. Loads after the Graveyard Shift. */
'use strict';
const CREWS=[],CREWB=[];
(()=>{
O.mask.push(['octo','Octopus'],['diver','Brass diver'],['angler','Deep-sea teeth'],['crab','Crab'],['greyface','Visitor'],['astro','Gold visor'],['gears','Clockwork'],['bandito','Neckerchief'],['snakeskin','Rattlesnake'],['star5','Tin star'],['burger','Burger'],['pizza','Pizza'],['donut','Donut'],['friedegg','Fried egg'],['pixel','Pixel face'],['pixskull','Pixel skull'],['coinop','Coin slot'],['cyclops','One eye'],['jackal','Jackal'],['serpent','Serpent'],['knighthelm','Great helm'],['jester','Jester'],['goblin','Goblin'],['dragon','Dragon'],['hangman','Hangman'],['welder','Welder'],['gasmask','Gas mask'],['wrench','Crossed wrenches'],['gorilla','Gorilla'],['croc','Crocodile'],['badger','Badger'],['panda','Panda'],['toad','Toad'],['lion','Lion'],['boar','Boar'],['cassette','Cassette'],['vinyl','Vinyl'],['halfmask','Half mask'],['glitter','Glitter'],['speaker','Speaker']);
O.hat.push(['chef','Chef hat'],['mane','Mane'],['snakes','Snakes'],['jesterhat','Jester bells'],['antlers','Antlers'],['propeller','Propeller'],['laurel','Laurel'],['tentacles','Tentacles'],['plunger','Plunger'],['eyestalks','Eye stalks'],['knobs','Bolts']);
O.gear.push(['horn','Nose horn'],['tusks','Tusks'],['filter','Air filter'],['phones','Headphones']);
SONGS.push('Forty Fathoms','Ground Control Is Asleep','High Noon Somewhere','Grease Trap','Insert Coin','Older Than You','Moat Monster','Overtime','Feeding Hour','Feedback');
const Q={K:'#17171a',W:'#f2ede2',R:'#c8241c',O:'#e8742a',Y:'#f0c040',G:'#2f7a3a',L:'#7fd03a',B:'#2a5fc9',N:'#1c2f5a',C:'#3fc8d8',P:'#7a3ac0',M:'#e04a9a',T:'#8a5a32',D:'#4a3020',S:'#9aa0a6',E:'#5a5d63',V:'#6a1a2a',J:'#e8d0a0',H:'#d8a048',A:'#a8dcf0'},cl=(s,i=0)=>Q[s[i]||s[0]];
/* how each kind of brawler fights; the same slot offers several, so no two crews line up alike */
const BK={
P:{str:['combo8','combo10','combo12'],pw:['overhand','anvilhead','hammerfist'],f:['slam','overslam','pressslam','hugslam'],b:['chokeToss','hiptoss'],s:['sidewalk','fallaway','overslam'],u:['headbutts','gutbuster'],wf:['runbomb','presssit','chokespin','hugsit'],ws:['rackdrop','pressrun','rackspin'],wb:['anvil','rundriver','waitdriver'],rf:['atomic','german'],rs:['nelslam','nelsit'],run:['axehandleRun','bodyblock','lariat'],runG:['chokeslam','spinebuster'],top:['axetop','splash'],gU:['grounddig','headstomps','bigsplash'],gL:['clawhold','bearhug','crab'],cor:['mudhole','cornerSplash']},
B:{str:['combo1','combo3','combo9'],pw:['boot','headbutt','axekick'],f:['slam','suplex','swingneck'],b:['hiptoss','snapmare'],s:['fallaway','spinslam'],u:['neckbreaker','facebuster','headbutts'],wf:['spinbomb','runbomb','stallsuplex'],ws:['spinsuplex','pressrun','racktoss'],wb:['rundriver','spindriver','gutspin'],rf:['german','nelslam'],rs:['bulldog','rollup'],run:['yakuza','lariat','flyforearm'],runG:['spinebuster','fallaway'],top:['topelbow','corkscrew','axetop'],gU:['legdrop','headstomps','elbowdrop'],gL:['halfcrab','toechin','figurefour'],cor:['mudhole','cornerSplash']},
T:{str:['combo2','combo4','combo6'],pw:['palm','throatchop','rollelbow'],f:['suplex','swingneck'],b:['snapmare','backslide'],s:['cradle','suplex','gutbuster'],u:['jawbreaker','neckbreaker','belly2belly'],wf:['gutback','invback','stallsuplex'],ws:['stallsuplex','brainrattle','spinsuplex'],wb:['invback','spindriver','gutspin'],rf:['nelspin','german'],rs:['rollup','nelsit'],run:['kneeRun','flyforearm','heelRun'],runG:['armdrag','airspin','fallaway'],top:['swanelbow','twistpress'],gU:['fistdrop','jumpstomp','elbowdrop'],gL:['crossface','armbar','bowarrow','figurefour'],cor:['monkeyflip','cornerSplash'],slp:['sleeper']},
F:{str:['combo5','combo7'],pw:['jumpkick','heelkick','highkick'],f:['headscissors','swingneck'],b:['armdrag','snapmare'],s:['cradletoss','spinslam'],u:['facebuster','jawbreaker'],wf:['tornadoDDT','spinsitbomb'],ws:['suplextoss','spinsuplex'],wb:['spindriver','gutspin'],rf:['rollup','bulldog'],rs:['bulldog','rollup'],run:['dropkickRun','heelRun','kneeRun'],runG:['headscissors','airspin'],top:['moonsault','splash450','corkscrew','topspin'],gU:['standmoon','cartsenton','jumpstomp'],gL:['legscissor','armbar','bowarrow'],cor:['monkeyflip']},
G:{str:['combo11','combo12','combo13'],pw:['bigpaw','bigshove','thunderclap'],f:['g_belt','g_hug','g_waiterslam'],b:['g_scruffhurl','g_hurl','g_waiterhurl'],s:['g_squash','g_dribble','g_mill'],u:['g_clap','g_vicesit'],wf:['g_pound','g_topple'],ws:['g_waitersquash','g_post'],wb:['g_vicesit','g_vicepost'],run:['g_wall','g_train'],top:['g_plunge','g_timber'],gU:['g_sit','g_stamp','g_standon'],gL:['g_crush','g_palm'],cor:['g_cornercrush'],rf:['g_nelhurl'],rs:['g_seattopple'],runG:['g_catch'],out:['g_over'],slp:['g_carry']}};
const ST={P:{pow:9,spd:4,tgh:9,tec:4,stance:'giant',ai:'power',h:1.98,mus:1.24,fat:.28,sh:1.10},B:{pow:7,spd:7,tgh:7,tec:6,stance:'brawler',ai:'brawler',h:1.86,mus:1.08,fat:.16},T:{pow:6,spd:6,tgh:7,tec:9,stance:'tech',ai:'tech',h:1.83,mus:1.0,fat:.08},F:{pow:4,spd:10,tgh:5,tec:8,stance:'flyer',ai:'flyer',h:1.72,mus:.96,fat:.03},G:{pow:10,spd:3,tgh:10,tec:3,stance:'titan',ai:'power',giant:1,h:2.24,mus:1.26,fat:.38,sh:1.13,arm:1.1,neck:1.14}};
/* the finishers: every one is a different way of picking somebody up and a different way of putting them down */
const LF=['press','shoulder','rack','invert','vert','choke','hug','gut','nelson','cradle','seat','sit','dip'],DR=['slam','drive','sit','knee','toss','kneel','back','top','possess','bury','skydrive','drill','pinball','meteor'],used=new Set();let fi=0;
const fin=(l,name)=>{const S=l.k;let L,D,n=0;do{const i=fi*7+n*5+(S==='F'?2:0);L=LF[i%LF.length];D=DR[(fi*3+n+(S==='P'||S==='G'?0:1))%DR.length];n++}while(used.has(L+D)||L==='dip'&&!['drive','sit','slam'].includes(D)||D==='possess'&&!['press','choke'].includes(L)||D==='bury'&&!['shoulder','invert','gut','choke'].includes(L));used.add(L+D);fi++;CREWS.fin.push(['fin_'+l.id,name,24+(fi%4)+(S==='P'||S==='G'?3:0),L,D,[{},{wait:.8},{spin:1},{spin:2,fast:.42},{wait:1.0},{run:.9}][fi%6]])};CREWS.fin=[];
let seq=0;
const crew=(key,name,line,song,ways,rows)=>{CREWS.push({key,name,line});rows.forEach((r,i)=>{const[id,nm,nick,from,k,mask,hat,gear,top,low,o,fn]=r,S=ST[k[0]],p=s=>{const a=(s||'').split(' ');return a},m=p(mask),h=p(hat),g=p(gear),t=p(top),w=p(low),J=seq++,mo={};for(const s in BK[k[0]]){const A=BK[k[0]][s];mo[s]=A[(J*5+s.charCodeAt(0)*3+s.length)%A.length]}
 const l=mk({hair:'none',stubble:0,brows:1,mh:0,al:J%3-1,cha:6+J%5,...S,skin:(J*5+2)%8,id,name:nm,nick,from,k:k[0],crew:key,fem:k.includes('f')?1:0,hip:k.includes('f')?1.05:1,mask:m[0],maskC:cl(m[1]),maskC2:cl(m[1],1),hat:h[0]||'none',hatC:h[1]?cl(h[1]):'#17171a',gear:g[0]||'none',gearC:g[1]?cl(g[1]):'#17171a',top:t[0]||'none',topC:cl(t[1]||'K'),topC2:cl(t[1]||'KW',1),topPat:t[2]||'plain',low:w[0],lowC:cl(w[1]),lowC2:cl(w[1],1),lowPat:w[2]||'plain',boots:['tall','work','kick'][J%3],bootC:cl(w[1],1),bootC2:cl(w[1]),glove:J%3===0?'full':'none',gloveC:cl(m[1],1),wrist:J%3===1?'long':'tape',wristC:cl(m[1]),logo:'none',over:['cape','robe','duster','none'][J%4],overC:cl(m[1]),overC2:cl(m[1],1),overPat:t[2]||'plain',pyro:cl(m[1],0)==='#17171a'?cl(m[1],1):cl(m[1]),music:17+song,...o,moves:mv(mo),fin:'fin_'+id});if(k.includes('f')){l.h-=l.giant?.12:.08;l.mus*=.96;l.fat*=.9}if(o&&o.h)l.h=o.h;l.win='arms';l.way=ways[i%ways.length];CREWB.push(l);fin(l,fn)})};
crew('sea','The Deep End','Ten things the ocean gave back',0,['rise','sprint','perch','cannon','haunt'],[
['inkwell','Oswald Inkwell','Eight Arms, No Alibi','Trench Seven, Below the Light','T','octo PM','tentacles P','','longsleeve PM dots','tights PM dots',{boots:'bare',glow:'#ffb02a'},'Tangled Up'],
['brassbell','Barnaby Brassbell','Down Since 1889','The Bottom of Penzance Harbor','P','diver HD','','filter H','longsleeve JH','pants JD',{boots:'work',belt:1,over:'none'},'The Bends'],
['lantana','Lana Lantern','Follow the Light','Nine Miles Straight Down','Bf','angler NC','eyestalks C','','singlet NC scales','tights NC scales',{glow:'#6affd0'},'Come Toward the Light'],
['pincher','Pete Pincher','Sideways Is a Direction','Low Tide, Galveston','B','crab RO','eyestalks R','','harness RO','shorts RO',{glove:'full',gloveC:'#c8241c',boots:'bare'},'Surf and Turf'],
['finley','Finley Fathom','Smells Like Lunch','Reef Break, Durban','B','shark SW','fin S','','tank SN','trunks NS',{boots:'bare'},'Feeding Frenzy'],
['coralie','Coralie Reef','Do Not Touch the Wildlife','Lagoon Six, Tahiti','Ff','waves MO','crest M','','croptop MO swirl','shorts MO swirl',{boots:'bare',wrist:'long'},'Rip Current'],
['barnacle','Old Barnacle','He Came with the Boat','Dry Dock Nine, Hull','P','crackmask SG','rain Y','goggles H','suspenders EG','jeans NS cracks',{beard:1.2,beardC:'#c8ccc8',hairC:'#c8ccc8',mh:1},'Scraped Clean'],
['jellica','Jellica Sting','You Will Feel This Tomorrow','Warm Water, Broome','Ff','drips AM','tentacles A','','mesh AM','tights AM gradient',{under:'bandeau',underC:'#e04a9a',glow:'#c06aff'},'Stung'],
['leviathan','Levi Leviathan','Here Be Him','Edge of the Map','G','serpent GY','spines G','','longsleeve GY scales','tights GY scales',{glow:'#ffb02a',boots:'bare'},'Swallowed Whole'],
['anchorman','Anchor Ames','Going Nowhere','Pier 40, Duluth','P','wave NW','beanie N','','singlet NW stripe','longtrunks NW',{logo:'anchor',logoAt:'chest',logoC:'#f2ede2',tatArm:'rope'},'Dead Weight']]);
crew('space','Orbit','Not from around here',1,['haunt','cannon','perch','zip','fire'],[
['visitor','The Visitor','We Come in Pieces','A Field in Nebraska, Briefly','T','greyface SK','','','longsleeve SE circuit','tights SE',{boots:'bare',hd:.3,mus:.86,h:1.68},'Probable Cause'],
['kiporbit','Commander Kip Orbit','One Small Step on Your Face','Low Earth Orbit','B','astro WY','','','longsleeve WO piping','pants WO piping',{boots:'work',glove:'full',gloveC:'#f2ede2',over:'none'},'Re-Entry Burn'],
['novastar','Nova Kowalski','Brightest Thing in the Room','The Shoulder of Orion Street','Ff','starface YP','rays Y','','croptop PY stars','tights PY stars',{},'Supernova'],
['unit88','Unit Eighty-Eight','Warranty Void','Assembly Line, Moon Base Two','P','robot SR','antennae R','','bib SR digits','longtrunks SR digits',{glow:'#ff2418'},'Factory Reset'],
['darius','Darius Void','Nothing Gets Out','The Middle of Everything','P','thirdeye KP','','','turtleneck KP swirl','pants KP swirl',{glow:'#c06aff'},'Event Horizon'],
['martia','Marta Mars','Red Planet, Red Card','Olympus Mons, Base Camp','Bf','visor RO','eyestalks R','','singlet RO halves','tights RO',{},'Terraformed'],
['cometa','Comet Comstock','See You in Seventy-Six Years','Passing Through','Ff','burst AB','plume A','','tank AB gradient','shorts AB',{},'Tail First'],
['goopus','Goopus Nine','Mostly Liquid','Sample Jar 9, Sublevel Four','T','drips LG','eyestalks L','','longsleeve LG gradient','tights LG gradient',{boots:'bare',glow:'#8aff3a',fat:.4},'Absorbed'],
['saturno','Saturnino Rings','He Put One on Every Finger','Sixth from the Sun','B','steps HV','miner H','','vest HV sequins','pants HV pinstripe',{cha:10},'Ringed Out'],
['colossatron','Colossatron','Some Assembly Regretted','The Hangar, All of It','G','gears EC','knobs C','','bib EC circuit','longtrunks EC circuit',{glow:'#6ac8ff',glove:'full',gloveC:'#5a5d63'},'Planetfall']]);
crew('west','Tumbleweed','This town was never big enough',2,['sprint','bike','smash','fire'],[
['dusty','Dusty Holloway','Last Seen Leaving','Nowhere, Two Miles Past','B','bandito RW','cowboy D','','vest DJ','jeans NT',{boots:'western',belt:1,over:'duster',overC:'#8a5a32',mh:1,hair:'short',hairC:'#6a4a2a'},'Sundowner'],
['clementine','Clementine Cash','Fastest Hands in the Territory','Silver Vein, Nevada','Tf','bandito YK','cowboy K','','vest KY','jeans KY',{boots:'western',mh:1,hair:'long',hairC:'#c8782a',cha:10},'Six of the Best'],
['rattler','Rattlesnake Ruiz','You Heard the Warning','Dry Wash, Chihuahuan Desert','T','snakeskin JT','','','longsleeve JT scales','tights JT scales',{boots:'western',glow:'#ffb02a'},'Shed Skin'],
['marshal','Marshal Law Lawson','It Is Not Optional','The Only Jail in Dry Creek','P','star5 NY','cowboy N','','waistcoat NY','pants NY',{boots:'western',logo:'star',logoAt:'back',logoC:'#f0c040',over:'duster',overC:'#1c2f5a',al:1},'By Order Of'],
['stagecoach','Stagecoach Moe','Always Late, Never Sorry','Somewhere Between Stops','P','plaidmask TR','cowboy T','','suspenders TR','jeans TD',{boots:'western',beard:1,beardC:'#6a4a2a',hairC:'#6a4a2a',mh:1},'Hit the Trail'],
['pricklyjill','Prickly Jill Parsons','Do Not Hug','The Sunny Side of a Rock','Bf','checks GL','spines G','','singlet GL','shorts GL',{boots:'western',scars:1},'Stuck On You'],
['boothill','Boothill Benny','Measured You Already','Row Six, Boot Hill','T','bones KW','cowboy K','','longsleeve KW pinstripe','pants KW',{boots:'western',over:'duster',overC:'#17171a',al:-1},'Pine Overcoat'],
['mustang','Mustang Mae','Never Been Ridden Twice','Open Range, Wyoming','Ff','split TW','','','croptop TW zebra','jeans TW',{boots:'western',mh:1,hair:'pony',hairC:'#3a2010'},'Bucked Off'],
['longhorn','Longhorn Lyle','Eight Seconds Is Plenty','Pen 4, Fort Nowhere','P','boar DW','bullhorns W','tusks W','harness DW','jeans ND',{boots:'western',belt:1},'Clear the Chute'],
['bigsky','Big Sky Buford','He Is the Horizon','Every Acre You Can See','G','sunface OB','cowboy W','','suspenders BO','jeans BO',{boots:'western',over:'flannel',belt:1},'Continental Divide']]);
crew('kitchen','Kitchen Nightmare','Everything is served hot',3,['slab','fire','smash','cannon'],[
['chefbang','Chef Bang','Order Up','Back Door, Rue Mauvaise Bistro','T','plaidmask WR','chef W','','longsleeve WK','pants KW checkside',{boots:'work',stache:1,cha:9},'Compliments of the House'],
['bobdouble','Bob Double','With Everything','Exit 12 Drive-Through','P','burger HR','','','tee RY','shorts YR checkside',{fat:.8},'The Combo Meal'],
['pepperoni','Tony Pepperoni','Thirty Minutes or It Hurts','Oven Four, Back of the Shop','B','pizza YR','cap R','','tank WR','pants WR',{},'Extra Cheese'],
['glazed','Dottie Glaze','A Dozen Ways to Hurt','The 5 a.m. Batch','Ff','donut MJ','','','croptop MJ dots','skirt MJ dots',{},'Hole in One'],
['sunny','Sunny Sidewell','Never Over Easy','Table Nine, The Greasy Lens','B','friedegg WY','','','bib WY','trunks YW',{},'Scrambled'],
['pilar','Pilar Pepper','Sign the Waiver','Row Eleven, Hatch Valley','Ff','tigermask RO','stem G','','croptop RO flames','tights RO flames',{glow:'#ffb02a'},'Five Alarm'],
['ladle','Ladle Lou','No Seconds','The Big Pot, Cafeteria B','P','goalie SR','','','bib WS','pants SK checkside',{fat:.6},'Soup of the Day'],
['wasabi','Wes Wasabi','It Clears the Sinuses','Counter Seat One','T','wave LW','bandana W','','jersey WL','pants KL',{logo:'fish',logoAt:'back',logoC:'#7fd03a'},'Raw Deal'],
['freezer','Freezer Burn Fran','Forgotten Since March','Bottom Shelf, Walk-In Two','Tf','visor AW','beanie A','','hoodie AW','pants AN',{glow:'#6ac8ff'},'Best Before'],
['buffet','The Buffet','All You Can Take','Every Table at Once','G','petals YR','chef W','','bib RY','shorts RY',{fat:.95,mus:1.05},'Going Back for Thirds']]);
crew('arcade','Coin-Op','They still have a quarter left',4,['cabinet','zip','static','cannon'],[
['pixelpat','Pixel Pat','Sixteen Colors of Pain','Cabinet One, Fun Barn','F','pixel CM','','','tank CM checkside','shorts CM checkside',{},'Level Complete'],
['gameover','Game Over Gwen','No Continues','The Last Screen','Tf','pixskull KL','','','longsleeve KL digits','tights KL digits',{glow:'#8aff3a',al:-1},'Insert Regret'],
['coinslot','Quarter Mack','Exact Change Only','Change Machine, Pier Arcade','B','coinop SR','cap R','','vest RS','jeans KR',{logo:'zero',logoAt:'back'},'Tilt'],
['highscore','High Score Hector','AAA','Top of the Board Since 1986','T','checks PY','','headset K','jersey PY number','pants PY',{},'New Record'],
['bossfight','Final Boss Frank','You Are Under-Leveled','The Room After the Long Hallway','G','demon RK','horns K','','harness RK','longtrunks RK flames',{glow:'#ff2418'},'Second Form'],
['turbo','Turbo Tamsin','Hold the Button Down','Player Two Side','Ff','racer CY','helmet C','visor K','jersey CY chevron','tights CY chevron',{},'Frame Perfect'],
['pinball','Silverball Sid','Ricochet','Row Three, Next to the Snack Bar','B','starface SM','','round M','tee SM stars','jeans SM',{},'Extra Ball'],
['glitchy','Glitch Fitzgerald','Um. Is He Supposed to Do That','Address Not Found','F','deadair PL','','','longsleeve PL barcode','tights PL barcode',{glow:'#c06aff'},'Stack Overflow'],
['clawmachine','Claudia Claw','Almost Had It','Prize Bin, Aisle Two','Tf','claws MY','propeller Y','','croptop MY stripe','shorts MY stripe',{glove:'full',gloveC:'#9aa0a6'},'Grab and Drop'],
['tokenring','Big Token','Good for One Beating','The Prize Counter','P','gilded YV','','shades K','singlet YV sequins','trunks YV',{fat:.6,cha:10},'Cash Out']]);
crew('myth','Old Gods','They want their holidays back',5,['gold','rise','perch','storm','fire'],[
['polly','Polyphemus Jones','Keeping an Eye Out','The Cave with the Good View','G','cyclops TW','','','harness DT','kilt DT',{boots:'bare'},'Blind Spot'],
['gorgon','Stheno Stone','Look at Me When I Talk','The Statue Garden','Tf','serpent GY','snakes G','','singlet GY scales','skirt GY scales',{glow:'#8aff3a',boots:'bare'},'Set in Stone'],
['jackalope','Jackal of the Scales','He Has Weighed Your Heart','West Bank, After Sunset','T','jackal KY','batears K','snout K','harness KY','kilt WY pinstripe',{boots:'bare',wrist:'long',wristC:'#f0c040',glow:'#ffb02a'},'Found Wanting'],
['thunderson','Thunder Sorenson','Forecast: Him','The Loud End of the Sky','P','boltface BY','helmet S','','harness EY','pants NY bolt',{beard:1.3,beardC:'#c8782a',hairC:'#c8782a',mh:1},'Thunderhead'],
['icarus','Icky Icarus','Too Close Last Time','Slightly Lower Than Before','F','bird WY','laurel Y','','none K','kilt WY feather',{tatBack:'wings',tatC:'#d8a048',boots:'bare'},'Wax On, Wings Off'],
['valkyrie','Brunhild Storm','She Already Chose You','Hall Nine, Long Table','Bf','split SY','helmet Y','','bib SY','skirt SN',{mh:1,hair:'braids',hairC:'#e8c860'},'Picked for the Team'],
['trickster','Jack Laughing','It Was Him','Every Campfire','B','wolf TJ','ears T','','vest TR feather','pants TR feather',{cha:10,al:-1},'The Oldest Trick'],
['sphinx','Riddle Nefer','Answer Quickly','Third Pillar on the Left','Tf','gilded BY','crown Y','','bandeau YB','skirt YB stripe',{boots:'bare',wrist:'long',wristC:'#f0c040'},'Wrong Answer'],
['phoenix','Phoenix Ashby','Back Again','A Pile of Ashes, Leave It Alone','Ff','burning OY','plume O','','croptop OY flames','tights OY flames',{glow:'#ffb02a'},'Rise and Burn'],
['atlasv','Atlas Ventura','Carrying This Whole Company','Under It','P','crackmask HW','laurel Y','','none K','kilt HW',{tatChest:'sun',mus:1.42,boots:'bare'},'Shrug']]);
crew('dungeon','The Dungeon','Mind the stairs',6,['coffin','smash','rise','perch'],[
['tinpot','Sir Tin Pot','Chivalry Is Fine, Thanks','The Suit in the Hall','P','knighthelm SK','crest R','','bib SR','longtrunks SR',{glove:'full',gloveC:'#9aa0a6',boots:'tall'},'Unhorsed'],
['motley','Motley Quill','The Joke Is You','Foot of the Throne','F','jester PY','jesterhat PY','','longsleeve PY halves','tights YP halves',{cha:10},'The Punchline'],
['gnash','Gnash the Smallest','Under the Bridge, Behind You','Third Bridge on the Left','F','goblin LD','','','vest DL patches','shorts DL patches',{h:1.52,nose:1.5,boots:'bare'},'Toll Collected'],
['emberly','Emberly Scale','Hoards Championships','Mount Unpleasant','Bf','dragon RY','horns Y','','singlet RY scales','tights RY scales',{glow:'#ffb02a'},'Scorched Earth'],
['axeman','The Axeman of Tuesdays','Next, Please','The Block','P','hangman KR','','','harness KS','pants KD',{glow:'#ff2418',al:-1},'Off the Top'],
['wizbert','Wilbert the Adequate','He Read Half the Book','Tower, Ground Floor','T','starface BY','witch B','','longsleeve BY stars','skirt BY stars',{beard:1.4,beardC:'#e8e4da',hairC:'#e8e4da',mh:1,over:'robe'},'Unintended Side Effects'],
['ladyiron','Lady Ironwood','She Won the Tournament','List Field, North Gate','Tf','knighthelm EY','plume Y','','bib EY','skirt EY',{glove:'full',gloveC:'#5a5d63'},'Till You Yield'],
['drawbridge','Drawbridge Dorn','Up or Down, It Hurts','The Moat Side','G','steps TK','','','harness DE','longtrunks DE',{},'Portcullis'],
['ratcatcher','Pip the Ratcatcher','Two Coins a Tail','Below Below','B','mothmask DO','miner O','','tee DE patches','cargo DE patches',{h:1.68},'Down the Hole'],
['bardolph','Bard Bardolph','Forty Verses, No Mercy','The Worst Inn in the Valley','B','petals GR','cap G','','waistcoat GR damask','tights RG halves',{logo:'note',logoAt:'back',cha:9},'And Then He Died']]);
crew('shift','Night Shift','Somebody has to do it',7,['car','smash','sprint','fire'],[
['arcweld','Arc Weldon','Do Not Look Directly at Him','Bay Six, Third Shift','P','welder EO','','','bib DO','pants DE',{glove:'full',gloveC:'#8a5a32',boots:'work',glow:''},'Spot Weld'],
['plungerpaul','Pauly Downspout','He Has Seen Worse','Under Your Sink','B','wrench BR','plunger R','','suspenders BR','jeans BR',{boots:'work',stache:1,mh:1},'Down the Drain'],
['hazmat','Hazel Matt','Please Stand Back. Further.','Decon Tent Four','Tf','gasmask YK','rain Y','filter K','longsleeve YK hazard','pants YK hazard',{boots:'work',glove:'full',gloveC:'#17171a'},'Half-Life'],
['sparky','Sparky Delgado','Was That Wire Live?','Top of the Pole','F','boltface YB','hardhat Y','','tee BY bolt','cargo BY',{boots:'work'},'Tripped the Breaker'],
['nightnurse','Graveyard Greta','It Is 3 a.m. Somewhere','The All-Night Diner','Bf','owl PW','','','polo MW','skirt MW',{mh:1,hair:'bob',hairC:'#c8241c'},'Last Refill'],
['garbo','Bin Day Barry','Out by Six','Route 14, Backwards','P','grille GL','beanie G','','vest OL hazard','cargo GO',{boots:'work',glove:'full',gloveC:'#e8742a'},'Taken Out'],
['cratesy','Forklift Fiona','Certified','Aisle Forty, Top Shelf','Pf','checks OK','hardhat O','','vest OK hazard','jeans NO',{boots:'work',mh:1,hair:'pony',hairC:'#6a3a1a'},'Loading Dock'],
['tollbooth','Tollbooth Terry','Exact Change or Else','Lane 3','T','officialmask NW','cap N','','polo WN','pants NW piping',{logo:'whistle',logoAt:'back'},'No Refunds, No Exits'],
['mopley','Mop Mopley','Wet Floor','Every Hallway','T','drips CW','','','bib EC','jeans EC',{boots:'work',mh:1,hair:'dreads',hairC:'#e8e4da'},'Caution Sign'],
['cement','Concrete Connie','She Sets in an Hour','Pour Number Nine','Gf','crackmask SE','hardhat W','','tank SO','cargo SO',{boots:'work'},'Foundation Work']]);
crew('beast','Feeding Hour','Do not tap the glass',8,['smash','sprint','perch','swarm'],[
['silverback','Silverback Sam','Personal Space Is Two Miles','Ridge Camp, Virunga','P','gorilla KS','','','longsleeve KE feather','tights KE feather',{boots:'bare',mus:1.4,arm:1.16},'King of the Hill'],
['chomps','Crocodile Chomley','That Is Not a Log','Slow Bend, Mary River','P','croc GL','spines G','','longsleeve GL scales','tights GL scales',{boots:'bare',glow:'#ffb02a'},'Death Roll'],
['stripes','Badger Bates','He Does Not Care','Hole 7, Lower Meadow','B','badger KW','','','longsleeve EW feather','shorts KW',{h:1.66,boots:'bare'},'Dug In'],
['bamboo','Bam Boo','Naps, Mostly','The Quiet Grove, Sichuan','P','panda WK','ears K','','tank WK halves','longtrunks KW',{fat:.8,cha:9},'Nap Time'],
['croak','Toadsworth Croake','Sits Like That on Purpose','Lily Pad Nine','F','toad GY','eyestalks G','','singlet GY dots','trunks GY dots',{boots:'bare'},'Hop Off'],
['pridem','Leona Mane','She Does the Hunting','The Tall Grass, Serengeti','Bf','lion HD','mane T','','harness HD','kilt HD feather',{boots:'bare'},'Bottom of the Food Chain'],
['tusker','Boris Tusk','Wrong Side of the Fence','Black Forest, Bad End','P','boar DJ','comb D','tusks W','none K','kilt DT',{chestHair:1,hairC:'#4a3020',boots:'bare'},'Rooted Out'],
['rhona','Rhona Rhino','Terrible Eyesight, Great Aim','Straight at You','Gf','steps SE','','horn J','longsleeve SE cracks','tights SE cracks',{boots:'bare'},'Right of Way'],
['antlerby','Elkin Antlerby','Rutting Season','The Middle of the Road at Night','T','split TJ','antlers J','','vest TJ feather','pants TJ',{glow:'#ffffff'},'Deer in the Headlights'],
['vexen','Vixen Vale','Already in the Henhouse','Gap in the Fence','Ff','jackal OW','ears O','','croptop OW','tights OW',{cha:10},'Clean Getaway']]);
crew('band','Loud Section','Turn it down? No',9,['zip','cannon','fire','static'],[
['mosh','Moshpit Mick','Everybody In','The Barrier, Front Row','P','demon KS','','','tee KS splatter','jeans KE cracks',{mh:1,hair:'long',hairC:'#17171a',tatArm:'flames',logo:'spade',logoAt:'back'},'Wall of Death'],
['safetypin','Penny Safetypin','Three Chords, All Violent','Basement of the Rat and Whistle','Ff','cross PL','','','tank KP plaid','kilt RK plaid',{mh:1,hair:'mohawk',hairC:'#7fd03a',scars:1},'Two Minute Song'],
['discodan','Disco Dan Mirrorball','Still 1977 in There','Light-Up Floor, Club Meridian','T','glitter SM','','shades M','vest SM sequins','pants SM sequins',{mh:1,hair:'afro',hairC:'#2a1a12',cha:10},'Last Dance'],
['sidea','Rewind Rita','Be Kind','Glovebox of a Hatchback','Tf','cassette KO','','phones O','jersey OK stripe','shorts OK',{},'Side B'],
['needle','Vinyl Vince','Thirty-Three and a Third Concussions','Crate Nine, Back Wall','B','vinyl KR','','phones R','tee KR circuit','jeans KR',{},'Needle Drop'],
['phantomo','Operatic Otto','Hits Notes, Also People','Box Five','P','halfmask WK','tophat K','','waistcoat KW','pants KW',{over:'cape',overC:'#17171a',overC2:'#c8241c',fat:.7,cha:10},'The Fat Man Sings'],
['subwoofer','Sub Woofer','You Feel Him in Your Chest','Back Seat, Next Lane Over','G','speaker KC','','','hoodie KC','cargo KC',{glow:'#6ac8ff'},'Drop the Bass'],
['glamrock','Platform Zane','Platform Boots, No Regrets','Dressing Room B, Mirror Side','F','boltface MY','','','mesh MY','tights MY sequins',{under:'bandeau',underC:'#f0c040',mh:1,hair:'mullet',hairC:'#e8742a',boots:'tall'},'Encore'],
['tubaman','Marching Band Marv','Seventy-Six Reasons','The Fifty Yard Line','P','officialmask RY','plume R','','waistcoat RY piping','pants WR piping',{logo:'note',logoAt:'back'},'Halftime'],
['banjo','Banjo Bettina','Duel Me','The Porch, After Supper','Bf','sunface JR','bandana R','','tee RJ plaid','jeans BJ',{mh:1,hair:'braids',hairC:'#8a5a2a'},'Barn Burner']]);
for(const l of CREWB)l.base=true;ROSTER.push(...CREWB);
})();
