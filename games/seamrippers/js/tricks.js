// Trick tables. d = direction key: '' u d l r ul ur dl dr
export const FLIPS={
  '':{n:'Kickflip',p:100,t:.42,roll:1}, l:{n:'Kickflip',p:100,t:.42,roll:1}, r:{n:'Heelflip',p:100,t:.42,roll:-1},
  u:{n:'Impossible',p:180,t:.52,pitch:1}, d:{n:'Pop shove-it',p:100,t:.4,yaw:.5}, dl:{n:'360 flip',p:250,t:.58,roll:1,yaw:1},
  dr:{n:'Laser flip',p:280,t:.6,roll:-1,yaw:-1}, ul:{n:'Hardflip',p:200,t:.52,roll:1,yaw:-.5}, ur:{n:'Inward heelflip',p:200,t:.52,roll:-1,yaw:.5}};
export const FLIP2={'Kickflip':{n:'Double kickflip',p:300,t:.72,roll:2},'Heelflip':{n:'Double heelflip',p:300,t:.72,roll:-2},'Pop shove-it':{n:'360 shove-it',p:280,t:.62,yaw:1},'Impossible':{n:'Double impossible',p:420,t:.82,pitch:2},'Double kickflip':{n:'Triple kickflip',p:600,t:.98,roll:3}};
// left and flip had been the same trick as flip alone
export const VARIAL={n:'Varial kickflip',p:150,t:.46,roll:1,yaw:.5};
FLIP2['Varial kickflip']={n:'Double varial kickflip',p:380,t:.76,roll:2,yaw:.5};
// hand: which paw grabs (f front, b back); at: board point [side, along]; tilt: board/body tweak [pitch, roll, yaw]
export const GRABS={
  '':{n:'Indy',p:200,hand:'b',at:[1,0],tilt:[0,.15,0]}, r:{n:'Indy nosebone',p:260,hand:'b',at:[1,0],tilt:[.35,.2,0]}, l:{n:'Melon',p:220,hand:'f',at:[-1,0],tilt:[0,-.25,.15]},
  u:{n:'Nosegrab',p:220,hand:'f',at:[0,1],tilt:[-.35,0,0]}, d:{n:'Tailgrab',p:220,hand:'b',at:[0,-1],tilt:[.4,0,0]}, ul:{n:'Japan',p:320,hand:'f',at:[1,.3],tilt:[.55,.3,.3]},
  ur:{n:'Stalefish',p:300,hand:'b',at:[-1,-.2],tilt:[.1,-.45,-.2]}, dl:{n:'Mute',p:280,hand:'f',at:[1,.2],tilt:[.1,.4,.35]}, dr:{n:'Method',p:340,hand:'f',at:[-1,0],tilt:[-.75,-.2,.3]}};
export const GRINDS={
  '':{n:'50-50',p:100,yaw:0,pitch:0,h:.0}, u:{n:'Nosegrind',p:150,yaw:0,pitch:.3,h:.1}, d:{n:'5-0',p:150,yaw:0,pitch:-.3,h:.1},
  l:{n:'Boardslide',p:180,yaw:1.57,pitch:0,h:-.1}, r:{n:'Lipslide',p:200,yaw:-1.57,pitch:0,h:-.1}, ul:{n:'Noseslide',p:180,yaw:1.4,pitch:0,h:-.08,off:.32}, ur:{n:'Crooked',p:220,yaw:-.45,pitch:.26,h:.06},
  dl:{n:'Smith',p:240,yaw:.35,pitch:-.28,h:.04}, dr:{n:'Feeble',p:220,yaw:-.35,pitch:-.24,h:.04}};
export const LIPS={'':{n:'Axle stall',p:250},u:{n:'Nose stall',p:300},d:{n:'Rock to fakie',p:300},l:{n:'One-paw plant',p:500,plant:1},r:{n:'Paw plant',p:500,plant:1}};
// special moves: every plush has two; seq is two directions then a button
export const SPECIALS={
  tumble:{n:'Tumble dry',p:2600,kind:'flip',t:1.05,anim:'tumble'}, unravel:{n:'Unravel and rewind',p:3000,kind:'flip',t:1.15,anim:'twirl'}, starfish:{n:'Starfish float',p:2800,kind:'grab',tilt:[.2,0,0],anim:'star'},
  headstand:{n:'Button-nose slide',p:900,kind:'grind',yaw:1.57,pitch:0,h:-.05,anim:'headstand'}, belly:{n:'Belly flop grind',p:850,kind:'grind',yaw:0,pitch:0,h:0,anim:'belly'}, juggle:{n:'Board juggle',p:3200,kind:'flip',t:1.1,anim:'juggle',roll:4,yaw:2},
  spincycle:{n:'Spin cycle',p:3800,kind:'flip',t:1.2,anim:'twirl',cost:1200}, carryon:{n:'Carry-on juggle',p:4200,kind:'flip',t:1.2,anim:'juggle',roll:5,yaw:3,cost:2000}, airmail:{n:'Airmail',p:3600,kind:'grab',tilt:[.5,0,0],anim:'star',cost:1200},
  windowseat:{n:'Window seat',p:1100,kind:'grind',yaw:1.57,pitch:0,h:-.05,anim:'nap',cost:1200}, lostfound:{n:'Lost and found',p:1300,kind:'grind',yaw:0,pitch:0,h:0,anim:'headstand',cost:2000},
  earcopter:{n:'Ear-copter',p:2900,kind:'grab',tilt:[0,0,0],anim:'copter'}, nap:{n:'Power nap',p:800,kind:'grind',yaw:1.57,pitch:0,h:-.05,anim:'nap'}};
export const SEQ={flip:['l','r'],grab:['u','d'],grind:['d','u']};
export const PLUSH=[
 {id:'biscuit',n:'Biscuit',kind:'Teddy bear',sew:'Hand-sewn, 1998',stance:'Regular',st:[5,5,5,6,5],sp:['tumble','belly'],bio:'Owns one scarf and one opinion: naps are for landing on.'},
 {id:'clover',n:'Clover',kind:'Lop rabbit',sew:'Factory second, lot 14',stance:'Goofy',st:[8,5,6,4,4],sp:['earcopter','headstand'],bio:'Left ear was sewn on longer. Uses it as a rudder.'},
 {id:'moss',n:'Moss',kind:'Tree frog',sew:'Made from an old curtain',stance:'Regular',st:[7,4,8,3,5],sp:['starfish','belly'],bio:'Sticks to anything taller than a cereal box.'},
 {id:'juniper',n:'Juniper',kind:'Red fox',sew:'Market stall, Saturday',stance:'Goofy',st:[5,8,5,4,5],sp:['juggle','nap'],bio:'First out of the toy chest and last back in.'},
 {id:'domino',n:'Domino',kind:'Panda',sew:'Won at a fair',stance:'Regular',st:[4,5,4,9,4],sp:['tumble','nap'],bio:'Bottom-heavy on purpose. Does not fall off rails.'},
 {id:'zip',n:'Zip',kind:'Penguin',sew:'Aquarium gift shop',stance:'Regular',st:[4,9,4,5,5],sp:['unravel','belly'],bio:'Learned to slide before learning to walk.'},
 {id:'tuba',n:'Tuba',kind:'Elephant',sew:'Knitted by a neighbour',stance:'Goofy',st:[4,6,7,7,3],sp:['starfish','headstand'],bio:'Heaviest plush in the house, and the loudest landing.'},
 {id:'pickle',n:'Pickle',kind:'Tabby cat',sew:'Lost and found, unclaimed',stance:'Goofy',st:[6,5,5,7,6],sp:['unravel','nap'],bio:'Always lands feet first, and mentions it often.'},
 {id:'waffles',n:'Waffles',kind:'Spaniel',sew:'Birthday, third one',stance:'Regular',st:[6,7,5,4,6],sp:['earcopter','belly'],bio:'Will chase the collectible buttons for free.'},
 {id:'nap',n:'Eucalypta',kind:'Koala',sew:'Airport, gate 22',stance:'Regular',st:[5,3,8,8,4],sp:['starfish','nap'],bio:'Asleep twenty hours a day. Rips for the other four.'},
 {id:'thread',n:'Old Threadbare',kind:'Antique bear',sew:'Nobody remembers',stance:'Goofy',st:[8,7,8,8,7],sp:['unravel','tumble'],bio:'Three owners, two house moves, one glass eye.',lock:'Win gold at all three competitions'},
 {id:'moth',n:'The Moth',kind:'Moth, somehow plush',sew:'Unlicensed',stance:'Regular',st:[9,8,10,5,8],sp:['earcopter','juggle'],bio:'Ate a jumper, became one.',lock:'Earn all 36 patches'}];
export const STATS=['Pop','Speed','Air','Balance','Spin'];
export const DECKS=[{n:'Ice lolly stick',a:'#e9c48f',b:'#c44a3a',g:'stick',need:0},{n:'School ruler',a:'#f0c94a',b:'#2a2a2a',g:'ruler',need:0},{n:'Gingham',a:'#f6f6f6',b:'#d0344a',g:'gingham',need:3},{n:'Biscuit tin',a:'#254b8f',b:'#f2d38a',g:'tin',need:6},
 {n:'Night sky',a:'#1b2350',b:'#f5ecb0',g:'stars',need:10},{n:'Zigzag knit',a:'#2f7d6b',b:'#f3efe2',g:'zigzag',need:14},{n:'Watermelon',a:'#e4485a',b:'#2f8f46',g:'melon',need:19},{n:'Patchwork',a:'#d98a3d',b:'#5b78b8',g:'patch',need:24},{n:'Gold leaf',a:'#e3ac3a',b:'#fff1bd',g:'gold',need:32},
 {n:'Luggage tag',a:'#e8d2a6',b:'#c8402c',g:'tag',need:0,g2:1},{n:'Tartan blanket',a:'#7a2434',b:'#24544a',g:'tartan',need:0,g2:1},{n:'Departure board',a:'#15181c',b:'#ffcd2e',g:'board',need:0,g2:1},{n:'Railway map',a:'#f4f4ee',b:'#d8233e',g:'map',need:0,g2:1},
 {n:'Counting sheep',a:'#8fc4ee',b:'#ffffff',g:'sheep',need:0,g3:'cloud'},{n:'Clockwork',a:'#3a2a1c',b:'#e0a84a',g:'cogs',need:0,g3:'clock'},{n:'Honeycomb',a:'#f2a81e',b:'#8a4a10',g:'hex',need:0,g3:'honey'},{n:'Paper cut-outs',a:'#f4eedc',b:'#d8432e',g:'paper',need:0,g3:'popup'},
 {n:'Dark side',a:'#1c1f2a',b:'#c8ccd8',g:'moon',need:0,g3:'moon'},{n:'Bubbles',a:'#1a6f8a',b:'#bff0f4',g:'bubble',need:0,g3:'deep'},{n:'Wrong way up',a:'#e8486f',b:'#f8f4ea',g:'arrow',need:0,g3:'upside'},{n:'Good morning',a:'#ffb13a',b:'#fff2c8',g:'sun',need:0,g3:'morning'},
 {n:'Clothes pegs',a:'#6fb7e6',b:'#e8c48c',g:'peg',need:0,g4:'line'},{n:'Hazard tape',a:'#15171a',b:'#ffcb1f',g:'hazard',need:0,g4:'site'},{n:'Drain cover',a:'#3c4246',b:'#8f999f',g:'drain',need:0,rank:4,g4:1},{n:'Zebra crossing',a:'#1d1f22',b:'#f4f4ee',g:'zebra',need:0,g4:'high'},
 {n:'Crazy golf',a:'#2f8a4a',b:'#e8402c',g:'flag',need:0,g4:'golf'},{n:'Forked lightning',a:'#232a55',b:'#ffe14a',g:'bolt',need:0,rank:10,g4:1},{n:'Candy stripe',a:'#f8f2e6',b:'#e0405a',g:'candy',need:0,g4:'fair'},{n:'Bath towel',a:'#58a8a0',b:'#f4f1e6',g:'towel',need:0,rank:18,g4:1}];
export const PRICE=[0,0,400,700,1100,1600,2200,3000,6000,300,900,1800,3600];
export const TRUCKS=[{n:'Loose',turn:1.2,bal:-.8},{n:'Medium',turn:1,bal:0},{n:'Tight',turn:.8,bal:.9}];
export const WHEELS=['#f4f1ea','#e0374a','#2f8fd6','#ffcf33','#37b38a','#f08a2c','#8c5bd0','#22252b'];
// ---- the snow games
export const CARROT={id:'carrot',n:'Carrot',kind:'Snowman',sew:'Rolled on Tuesday',stance:'Goofy',st:[8,8,8,6,8],sp:[],bio:'Melts at the first sign of small talk.',snow:1};
// speed, turning, hold
export const BOARDS=[{n:'Lolly stick',type:'Freestyle',deck:0,st:[4,7,5],need:0},{n:'School ruler',type:'All-round',deck:1,st:[5,5,6],need:0},{n:'Gingham',type:'Racer',deck:2,st:[7,3,6],need:0},{n:'Night sky',type:'Freestyle',deck:4,st:[5,8,6],need:4},{n:'Zigzag knit',type:'All-round',deck:5,st:[6,7,7],need:8},{n:'Watermelon',type:'Racer',deck:6,st:[9,4,7],need:12},{n:'Clockwork',type:'Freestyle',deck:14,st:[6,9,7],need:16},{n:'Forked lightning',type:'Racer',deck:26,st:[10,5,8],need:20},{n:'Gold leaf',type:'All-round',deck:8,st:[9,9,9],need:24}];
// ---- signature moves. Every rider has two that nobody else can do: one in the air (flip and grab together)
// and one on a rail (grab and grind together).
// body: whole turns of the figure [end over end, round, sideways]; roll, yaw, pitch: what the board does; lift: board carried up
// arms: [raise, forward, bend] for each side; legs 1: spread wide. snow: how it goes with the paws strapped in
const sg=(n,rail,air,rl)=>({air:{n,t:.78,p:800,sig:1,body:[0,0,0],...air},rail:{n:rail,p:380,sig:1,yaw:0,pitch:0,h:0,...rl}});
export const SIG={
  biscuit:sg('Honey roll','Picnic',{p:820,body:[-1,0,0],roll:1,hip:.12,lean:.9,arms:[[-.3,1.2,1.3],[-.3,1.2,1.3]],s:-1,cork:0,tw:0},{hip:.10,lean:-.55,arms:[[-.55,-.5,.1],[-.55,-.5,.1]]}),
  clover:sg('Burrow hop','Ear to the rail',{p:840,body:[1,0,0],yaw:1,hip:.12,lean:1.1,arms:[[-.5,.9,.6],[-.5,.9,.6]],s:1,cork:0,tw:1},{yaw:1.57,hip:.13,lean:1.05,arms:[[.2,1.2,.2],[1.2,-.2,0]]}),
  moss:sg('Lily pad','Tongue tied',{p:860,body:[0,0,0],yaw:2,legs:1,hip:.3,lean:-.25,arms:[[.5,0,0],[.5,0,0]],s:-1,cork:.4,tw:0},{yaw:0,pitch:.18,hip:.12,lean:1.2,arms:[[.1,1.3,0],[.1,1.3,0]]}),
  juniper:sg('Fox trot','Tail light',{p:850,body:[0,2,0],roll:-1,hip:.17,lean:.4,arms:[[1.0,.6,.5],[-.5,.6,.9]],s:1,cork:-.9,tw:2},{yaw:-1.57,hip:.12,lean:.75,arms:[[1.25,-.3,.1],[-.35,1.1,.4]]}),
  domino:sg('Bamboo split','Sit-in',{p:830,body:[0,0,0],pitch:1,legs:1,hip:.28,lean:.5,arms:[[-.7,.3,0],[-.7,.3,0]],s:1,cork:0,tw:0},{hip:.08,lean:.1,arms:[[-.2,1.2,1.4],[-.2,1.2,1.4]]}),
  zip:sg('Belly launch','Ice breaker',{p:870,body:[.0,0,1],roll:2,hip:.22,lean:1.35,arms:[[1.35,.3,0],[1.35,.3,0]],s:1,cork:-1.35,tw:0},{pitch:.24,hip:.1,lean:1.3,arms:[[1.3,.4,0],[1.3,.4,0]]}),
  tuba:sg('Trunk call','Grand piano',{p:880,body:[0,.5,0],pitch:1,lift:.85,hip:.26,lean:-.2,arms:[[1.3,.4,.2],[1.3,.4,.2]],s:-1,cork:.2,tw:0},{pitch:-.2,hip:.09,lean:.7,arms:[[.0,1.3,.7],[.0,1.3,.7]]}),
  pickle:sg('Nine lives','Tightrope',{p:890,body:[0,0,-1],yaw:-1,hip:.24,lean:.1,arms:[[1.1,0,0],[1.1,0,0]],s:-1,cork:1.5,tw:0},{hip:.27,lean:-.05,arms:[[.15,0,0],[.15,0,0]]}),
  waffles:sg('Good boy','Paws up',{p:850,body:[1,1,0],roll:1,hip:.14,lean:.9,arms:[[.9,.9,.9],[.9,.9,.9]],s:1,cork:.55,tw:1},{yaw:1.57,hip:.2,lean:-.2,arms:[[1.42,.3,.2],[1.42,.3,.2]]}),
  nap:sg('Snooze button','Hammock',{p:880,body:[-1,0,0],hip:.12,lean:-1.15,arms:[[.5,-.4,2],[.5,-.4,2]],s:-1,cork:0,tw:0},{yaw:1.57,hip:.09,lean:-1.25,arms:[[.6,.5,2],[-.3,.6,.4]]}),
  thread:sg('Loose thread','Rocking chair',{p:920,body:[0,3,0],yaw:1,hip:.22,lean:0,arms:[[1.3,0,0],[-.7,0,0]],s:-1,cork:1.1,tw:3},{pitch:-.26,hip:.1,lean:-.5,arms:[[-.3,1.0,.9],[-.3,1.0,.9]]}),
  moth:sg('Moth to a flame','Dust off',{p:930,body:[0,1,1],roll:-1,hip:.27,lean:-.1,flap:1,arms:[[.9,.1,.1],[.9,.1,.1]],s:1,cork:1.3,tw:2},{yaw:.4,pitch:.2,hip:.22,lean:.2,flap:1,arms:[[.8,.1,.1],[.8,.1,.1]]}),
  carrot:sg('Head over heels','Meltdown',{p:900,body:[1,0,0],hip:.2,lean:.2,arms:[[1.2,0,0],[-1,0,0]],s:1,cork:0,tw:1},{hip:.04,lean:.6,arms:[[-.7,.2,0],[-.7,.2,0]]})};
