// Cafe Corner's rules and numbers, carried over unchanged from version 2.1 so old saves and the 24 levels play the same.
export const RULES={
  startMoney:100,
  startRep:2.5,
  startTables:3,
  baseSpawnInterval:9.5,
  dayLengthBase:90,
  dayLengthPerLevel:4.5,
  dayLengthMax:165,
  levelDemand:[0.62,0.72,0.82,0.92,1.02,1.12,1.2,1.3,1.4,1.5,1.55,1.65,1.7,1.74,1.78,1.82,1.86,1.9,1.94,1.98,2.02,2.06,2.1,2.14],
  endlessGrowth:0.01,
  repDemandBase:0.6,
  repDemandPerStar:0.1,
  ambienceDemandDiv:420,
  varietyDemand:0.015,
  varietyCap:16,
  priceDemandSlope:0.35,
  signBonus:0.08,
  rentBase:8,
  rentPerTable:2,
  debtLimit:-100,
  tableCosts:[40,60,90,130,180,240,300,370,450],
  maxTables:12,
  shoeBonus:0.15,
  queueMax:5,
  drain:{queue:0.05555555555555555,order:0.045454545454545456,food:0.03125},
  ambiencePatienceDiv:300,
  chairsBonus:0.1,
  hostQueueDrain:[0.5,0.4,0.3],
  hostSeatBoost:0.15,
  boostSeat:0.15,
  boostOrder:0.3,
  boostDeliver:0.2,
  decideMin:1.2,
  decideMax:2.4,
  eatBase:4,
  eatPerItem:1.5,
  guestSpeed:125,
  satPatience:0.6,
  satPrice:0.22,
  satAmbience:0.18,
  satScale:4.4,
  ambienceFull:80,
  tipRate:0.3,
  tipAmbience:0.3,
  loyaltyBonus:0.15,
  musicianTip:[0.1,0.15,0.2],
  musicianAmb:[10,14,18],
  streakStep:0.05,
  streakMax:10,
  repAlpha:0.08,
  priceMin:0.5,
  priceMax:2,
  priceStep:0.25,
  priceChoiceSlope:1.4,
  playerSpeed:245,
  playerCarry:2,
  queueLen:3,
  act:{order:0.6,station:0.45,deliver:0.35,clean:1.4},
  dishBonus:0.25,
  stationSpeed:[1,0.8,0.65],
  stationReadyMax:3,
  staffSpeedBase:150,
  staffSpeedPerLevel:30,
  baristaPrep:[0.9,0.8,0.7],
  chefPrep:[0.75,0.65,0.55],
  waiterCarry:[2,2,3],
  runnerCarry:[3,3,4],
  busserClean:[1.3,1,0.7],
  wageLevelMult:[1,1.25,1.5],
};
export const MENU=[
  {id:"espresso",name:"Espresso",station:"espresso",cat:"drink",tags:["hot","coffee"],cost:0.5,price:3,prep:3,appeal:1,unlock:1},
  {id:"croissant",name:"Croissant",station:"oven",cat:"food",tags:["sweet","bakery"],cost:0.8,price:3.5,prep:3,appeal:1,unlock:1},
  {id:"latte",name:"Latte",station:"espresso",cat:"drink",tags:["hot","coffee"],cost:0.8,price:4.5,prep:4,appeal:1.25,unlock:2},
  {id:"muffin",name:"Berry Muffin",station:"oven",cat:"food",tags:["sweet","bakery"],cost:0.9,price:4,prep:3.5,appeal:1,unlock:2},
  {id:"greentea",name:"Green Tea",station:"kettle",cat:"drink",tags:["hot","tea"],cost:0.4,price:3.25,prep:3.5,appeal:0.9,unlock:3},
  {id:"cappuccino",name:"Cappuccino",station:"espresso",cat:"drink",tags:["hot","coffee"],cost:0.9,price:5,prep:4.5,appeal:1.2,unlock:4},
  {id:"americano",name:"Americano",station:"espresso",cat:"drink",tags:["hot","coffee"],cost:0.6,price:3.75,prep:3.5,appeal:1,unlock:4},
  {id:"smoothie",name:"Fruit Smoothie",station:"blender",cat:"drink",tags:["cold","sweet","fruit"],cost:1.5,price:6.5,prep:5,appeal:1.1,unlock:5},
  {id:"chai",name:"Spiced Chai",station:"kettle",cat:"drink",tags:["hot","tea"],cost:0.7,price:4.75,prep:4.5,appeal:1,unlock:6},
  {id:"hotchoc",name:"Hot Chocolate",station:"kettle",cat:"drink",tags:["hot","sweet"],cost:0.9,price:5,prep:4,appeal:1.15,unlock:6},
  {id:"cinnamonroll",name:"Cinnamon Roll",station:"oven",cat:"food",tags:["sweet","bakery"],cost:1.2,price:5.5,prep:4.5,appeal:1.2,unlock:7},
  {id:"panini",name:"Pesto Panini",station:"grill",cat:"food",tags:["savory","lunch"],cost:2.2,price:9,prep:7,appeal:1.15,unlock:8},
  {id:"mocha",name:"Mocha",station:"espresso",cat:"drink",tags:["hot","coffee","sweet"],cost:1.2,price:6,prep:5,appeal:1.15,unlock:9},
  {id:"frappe",name:"Iced Frappe",station:"blender",cat:"drink",tags:["cold","coffee","sweet"],cost:1.6,price:7,prep:5.5,appeal:1.15,unlock:9},
  {id:"icedlatte",name:"Iced Latte",station:"coldbrew",cat:"drink",tags:["cold","coffee"],cost:1,price:5.5,prep:3.5,appeal:1.2,unlock:10},
  {id:"coldbrew",name:"Cold Brew",station:"coldbrew",cat:"drink",tags:["cold","coffee"],cost:0.8,price:5,prep:3,appeal:1.05,unlock:11},
  {id:"grilledcheese",name:"Grilled Cheese",station:"grill",cat:"food",tags:["savory","lunch"],cost:1.8,price:7.5,prep:6,appeal:1.1,unlock:11},
  {id:"waffle",name:"Belgian Waffle",station:"waffle",cat:"food",tags:["sweet","brunch"],cost:1.6,price:8,prep:5.5,appeal:1.25,unlock:12},
  {id:"matcha",name:"Matcha Latte",station:"kettle",cat:"drink",tags:["hot","tea"],cost:1.3,price:6,prep:4.5,appeal:1.1,unlock:13},
  {id:"gelato",name:"Gelato Cup",station:"freezer",cat:"food",tags:["cold","sweet","dessert"],cost:1.4,price:6.5,prep:3,appeal:1.2,unlock:14},
  {id:"crepe",name:"Strawberry Crepe",station:"waffle",cat:"food",tags:["sweet","brunch","fruit"],cost:1.8,price:8.5,prep:6,appeal:1.15,unlock:15},
  {id:"tomatosoup",name:"Tomato Soup",station:"soup",cat:"food",tags:["hot","savory","lunch"],cost:1.5,price:7,prep:4,appeal:1.05,unlock:16},
  {id:"affogato",name:"Affogato",station:"freezer",cat:"food",tags:["cold","coffee","dessert"],cost:1.7,price:7.5,prep:4,appeal:1.1,unlock:17},
  {id:"orangejuice",name:"Fresh Orange Juice",station:"juicer",cat:"drink",tags:["cold","fruit"],cost:1.4,price:5.5,prep:3.5,appeal:1.1,unlock:18},
  {id:"pumpkinsoup",name:"Pumpkin Soup",station:"soup",cat:"food",tags:["hot","savory","lunch"],cost:1.7,price:7.5,prep:4.5,appeal:1.1,unlock:19},
  {id:"lemonade",name:"Pink Lemonade",station:"juicer",cat:"drink",tags:["cold","fruit","sweet"],cost:1,price:5,prep:3,appeal:1.15,unlock:20},
];
export const STATIONS=[
  {id:"espresso",name:"Espresso Machine",short:"Espresso",cost:0,unlock:1,up:[90,200],desc:"Pulls espresso, lattes, cappuccinos and more."},
  {id:"oven",name:"Pastry Oven",short:"Oven",cost:0,unlock:1,up:[80,180],desc:"Warms croissants, muffins and rolls."},
  {id:"kettle",name:"Tea Kettle",short:"Kettle",cost:80,unlock:3,up:[70,160],desc:"Tea, chai, matcha and hot chocolate."},
  {id:"blender",name:"Blender Bar",short:"Blender",cost:180,unlock:5,up:[110,240],desc:"Blends smoothies and iced frappes."},
  {id:"grill",name:"Panini Grill",short:"Grill",cost:320,unlock:8,up:[140,300],desc:"Toasts paninis and grilled cheese."},
  {id:"coldbrew",name:"Cold Brew Tap",short:"Cold Brew",cost:360,unlock:10,up:[150,320],desc:"Pours cold brew and iced lattes."},
  {id:"waffle",name:"Waffle Iron",short:"Waffle",cost:420,unlock:12,up:[170,360],desc:"Golden waffles and thin crepes."},
  {id:"freezer",name:"Gelato Freezer",short:"Gelato",cost:480,unlock:14,up:[190,400],desc:"Scoops gelato and affogato."},
  {id:"soup",name:"Soup Kettle",short:"Soup",cost:540,unlock:16,up:[210,440],desc:"Keeps the soup of the day hot."},
  {id:"juicer",name:"Juice Press",short:"Juicer",cost:600,unlock:18,up:[230,480],desc:"Fresh orange juice and lemonade."},
];
export const STAFF=[
  {id:"waiter",name:"Waiter",hire:50,wage:15,max:3,unlock:3,train:[80,160],desc:"Takes orders and carries them to tables."},
  {id:"barista",name:"Barista",hire:60,wage:18,max:2,unlock:5,train:[90,180],desc:"Starts every ordered item at the machines."},
  {id:"busser",name:"Busser",hire:35,wage:10,max:2,unlock:7,train:[60,120],desc:"Clears messy tables for the next guest."},
  {id:"host",name:"Host",hire:70,wage:16,max:1,unlock:10,train:[100,200],passive:true,desc:"Greets the queue: waiting guests stay calm."},
  {id:"chef",name:"Chef",hire:90,wage:24,max:2,unlock:12,train:[120,240],desc:"Starts food items and cooks them faster."},
  {id:"runner",name:"Runner",hire:55,wage:14,max:2,unlock:15,train:[90,180],desc:"Collects finished items and delivers them."},
  {id:"musician",name:"Musician",hire:80,wage:22,max:1,unlock:17,train:[120,240],passive:true,desc:"Live music: more ambience and bigger tips."},
];
export const DECOR=[
  {id:"plants",name:"Potted Plants",amb:4,cost:30,unlock:1,desc:"Leafy friends in the corners."},
  {id:"art",name:"Wall Art",amb:5,cost:45,unlock:1,desc:"Three framed prints."},
  {id:"rug",name:"Cozy Rug",amb:5,cost:60,unlock:2,desc:"A soft rug under the tables."},
  {id:"clock",name:"Wall Clock",amb:3,cost:35,unlock:3,desc:"A round station clock."},
  {id:"lights",name:"String Lights",amb:7,cost:90,unlock:4,desc:"Warm bulbs along the wall."},
  {id:"bookshelf",name:"Bookshelf",amb:8,cost:120,unlock:4,desc:"Take a book, leave a book."},
  {id:"flowers",name:"Table Flowers",amb:6,cost:80,unlock:5,desc:"A little vase on every table."},
  {id:"neon",name:"Neon Sign",amb:8,cost:140,unlock:6,desc:"A glowing cup on the wall."},
  {id:"window",name:"Bay Window",amb:9,cost:150,unlock:6,desc:"Sunlight and a street view."},
  {id:"ivy",name:"Hanging Ivy",amb:6,cost:100,unlock:7,desc:"Trailing green along the ceiling."},
  {id:"coatrack",name:"Coat Rack",amb:4,cost:60,unlock:8,desc:"Hats and scarves by the door."},
  {id:"jukebox",name:"Jukebox",amb:10,cost:180,unlock:8,desc:"Golden oldies in the corner."},
  {id:"bunting",name:"Party Bunting",amb:6,cost:90,unlock:9,desc:"Colourful flags across the wall."},
  {id:"fireplace",name:"Fireplace",amb:14,cost:300,unlock:10,desc:"The heart of a cozy cafe."},
  {id:"pendant",name:"Pendant Lamps",amb:10,cost:220,unlock:11,desc:"Pools of warm light over the tables."},
  {id:"cakestand",name:"Cake Display",amb:9,cost:200,unlock:13,desc:"A glass dome full of treats."},
  {id:"aquarium",name:"Aquarium",amb:14,cost:360,unlock:15,desc:"Little fish, big calm."},
  {id:"cat",name:"Cafe Cat",amb:16,cost:400,unlock:19,desc:"A sleepy cat by the fire. Everyone loves her."},
];
export const THEMES=[
  {id:"cream",kind:"wall",name:"Cream Walls",amb:0,cost:0,unlock:1,colors:["#f7ead2","#e9d3ae"]},
  {id:"sage",kind:"wall",name:"Sage Walls",amb:3,cost:50,unlock:2,colors:["#c9d8bd","#a9bf9a"]},
  {id:"rose",kind:"wall",name:"Rose Walls",amb:3,cost:50,unlock:3,colors:["#f0cfc9","#dfb0a8"]},
  {id:"navy",kind:"wall",name:"Midnight Walls",amb:5,cost:90,unlock:7,colors:["#56678c","#44547a"]},
  {id:"butter",kind:"wall",name:"Butter Walls",amb:4,cost:70,unlock:9,colors:["#f8e3a3","#e8c978"]},
  {id:"brick",kind:"wall",name:"Exposed Brick",amb:6,cost:120,unlock:13,colors:["#b8664a","#8f4a35"]},
  {id:"mint",kind:"wall",name:"Mint Stripes",amb:6,cost:130,unlock:18,colors:["#d8f0e3","#a8d8bf"]},
  {id:"floral",kind:"wall",name:"Floral Wallpaper",amb:8,cost:180,unlock:22,colors:["#f3e6f0","#c98fb5"]},
  {id:"wood",kind:"floor",name:"Oak Floor",amb:0,cost:0,unlock:1,colors:["#d9a871","#c9965f"]},
  {id:"checker",kind:"floor",name:"Checker Tiles",amb:3,cost:60,unlock:3,colors:["#f3ede2","#9fb7b0"]},
  {id:"terracotta",kind:"floor",name:"Terracotta",amb:5,cost:90,unlock:5,colors:["#cf8a63","#bd7850"]},
  {id:"herringbone",kind:"floor",name:"Herringbone",amb:6,cost:130,unlock:11,colors:["#b98352","#9c6a3e"]},
  {id:"marble",kind:"floor",name:"Marble",amb:7,cost:170,unlock:16,colors:["#f2efe9","#c9c3b8"]},
  {id:"bluetile",kind:"floor",name:"Azulejo Tiles",amb:8,cost:200,unlock:20,colors:["#f4f1ea","#3d6fa8"]},
];
export const UPGRADES=[
  {id:"tray",name:"Serving Tray",costs:[70,150],unlock:1,desc:"Carry one more item per level."},
  {id:"shoes",name:"Comfy Sneakers",costs:[60,140],unlock:1,desc:"Walk 15% faster per level."},
  {id:"chairs",name:"Cushioned Chairs",costs:[120,260],unlock:6,desc:"Seated guests are 10% more patient per level."},
  {id:"dish",name:"Dishwasher",costs:[100,220],unlock:9,desc:"Tables are cleaned 25% faster per level."},
  {id:"sign",name:"Street Sign",costs:[150,320],unlock:11,desc:"Attracts 8% more guests per level."},
  {id:"loyalty",name:"Loyalty Cards",costs:[180,380],unlock:14,desc:"Tips are 15% bigger per level."},
];
export const GUESTS=[
  {id:"student",name:"Student",patience:1.2,tip:0.5,two:0.2,weight:3,from:1,like:{coffee:1.3}},
  {id:"office",name:"Office Worker",patience:0.78,tip:1.4,two:0.35,weight:3,from:1,like:{coffee:1.4}},
  {id:"tourist",name:"Tourist",patience:1,tip:1,two:0.6,weight:2,from:1,like:{sweet:1.3,cold:1.2}},
  {id:"regular",name:"Regular",patience:1.1,tip:1.2,two:0.4,weight:3,from:1,like:{}},
  {id:"retiree",name:"Retiree",patience:1.45,tip:0.9,two:0.5,weight:2,from:1,like:{tea:1.6,savory:1.2}},
  {id:"artist",name:"Artist",patience:1.25,tip:1.1,two:0.3,weight:2,from:5,like:{tea:1.3,bakery:1.3}},
  {id:"jogger",name:"Jogger",patience:0.85,tip:1,two:0.25,weight:2,from:8,like:{fruit:1.8,cold:1.3}},
  {id:"family",name:"Family",patience:0.9,tip:1.1,two:0.9,weight:2,from:11,like:{sweet:1.5,dessert:1.6}},
  {id:"remote",name:"Remote Worker",patience:1.35,tip:0.9,two:0.45,weight:2,from:13,like:{coffee:1.5,lunch:1.3}},
  {id:"foodie",name:"Foodie",patience:1,tip:1.5,two:0.8,weight:1.5,from:16,like:{brunch:1.6,savory:1.3}},
  {id:"critic",name:"Food Critic",patience:0.9,tip:1,two:1,weight:0,from:1,like:{},repWeight:4},
  {id:"influencer",name:"Influencer",patience:0.85,tip:1.6,two:1,weight:0,from:1,like:{sweet:1.4,cold:1.3},repWeight:4},
];
export const EVENTS=[
  {id:"sunny",name:"Sunny Day",desc:"A normal, pleasant day on the corner.",demand:1,patience:1,two:1,bias:{},types:{},weight:5,from:1},
  {id:"rainy",name:"Rainy Day",desc:"Fewer guests, but they linger happily. Hot drinks sell.",demand:0.8,patience:1.3,two:1.1,bias:{hot:1.5,cold:0.5},types:{},weight:2,from:1},
  {id:"festival",name:"Street Festival",desc:"The corner is packed! Expect a rush.",demand:1.35,patience:0.95,two:1,bias:{cold:1.3,sweet:1.2},types:{tourist:2},weight:2,from:1},
  {id:"exams",name:"Exam Week",desc:"Students everywhere, all craving coffee.",demand:1.15,patience:1.1,two:0.8,bias:{coffee:1.6},types:{student:3},weight:2,from:1},
  {id:"tourbus",name:"Tour Bus",desc:"Tourists arrive hungry and order big.",demand:1.2,patience:1,two:1.5,bias:{savory:1.3},types:{tourist:3},weight:2,from:1},
  {id:"chilly",name:"Chilly Morning",desc:"Everyone wants something warm.",demand:1.1,patience:1,two:1,bias:{hot:1.6,cold:0.4},types:{retiree:1.5},weight:2,from:1},
  {id:"rushhour",name:"Office Rush",desc:"Busy workers with little time - and big tips.",demand:1.2,patience:0.9,two:1,bias:{coffee:1.3},types:{office:3},weight:2,from:1},
  {id:"critic",name:"Critic in Town",desc:"A food critic will visit today. Impress them!",demand:1,patience:1,two:1,bias:{},types:{},weight:0.6,from:9,special:"critic"},
  {id:"heatwave",name:"Heatwave",desc:"Scorching! Cold drinks and gelato fly off the counter.",demand:1.15,patience:0.9,two:1,bias:{cold:2.2,hot:0.4},types:{jogger:2},weight:1.5,from:6},
  {id:"bookclub",name:"Book Club",desc:"Calm readers who love tea and pastries.",demand:0.9,patience:1.4,two:1.2,bias:{tea:1.7,bakery:1.5},types:{retiree:2,artist:2},weight:1.5,from:8},
  {id:"datenight",name:"Date Night",desc:"Couples sharing desserts and sweet drinks.",demand:1.1,patience:1.15,two:1.6,bias:{sweet:1.5,dessert:1.8},types:{},weight:1.5,from:9},
  {id:"marathon",name:"City Marathon",desc:"Runners want juice and smoothies - fast.",demand:1.3,patience:0.85,two:0.7,bias:{fruit:2.2,cold:1.4},types:{jogger:4},weight:1.5,from:10},
  {id:"schooltrip",name:"School Trip",desc:"Families with kids. Anything sweet goes.",demand:1.2,patience:0.95,two:1.3,bias:{sweet:1.7},types:{family:4},weight:1.5,from:11},
  {id:"brunch",name:"Weekend Brunch",desc:"Big plates and lazy mornings.",demand:1.25,patience:1.1,two:1.6,bias:{brunch:2.2,bakery:1.3},types:{foodie:2,regular:1.5},weight:1.5,from:12},
  {id:"influencer",name:"Influencer Visit",desc:"A famous influencer drops by. One post can make your week!",demand:1.1,patience:1,two:1,bias:{sweet:1.2},types:{},weight:0.6,from:14,special:"influencer"},
  {id:"holiday",name:"Holiday Market",desc:"Lights, crowds and spiced everything.",demand:1.4,patience:1,two:1.3,bias:{hot:1.4,sweet:1.3,tea:1.3},types:{tourist:2,family:2},weight:1.2,from:14},
];
export const LEVELS=[
  {n:1,title:"Opening Day",story:"The keys are yours! Serve your very first guests.",goal:{type:"served",target:5},reward:25},
  {n:2,title:"Word Gets Around",story:"Lattes and muffins join the menu. Make the till ring.",goal:{type:"revenue",target:45},reward:30},
  {n:3,title:"Three-Star Corner",story:"Hire a waiter, add tea, and earn a solid reputation.",goal:{type:"rating",target:3},reward:40},
  {n:4,title:"The Morning Rush",story:"More chairs, more guests. Keep up with the rush.",goal:{type:"served",target:12},reward:50},
  {n:5,title:"Blend It",story:"A barista and a blender open new possibilities.",goal:{type:"revenue",target:110},reward:60},
  {n:6,title:"Nobody Left Behind",story:"Run a flawless day: not a single guest walks out.",goal:{type:"perfect",target:12},reward:70},
  {n:7,title:"Make It Cozy",story:"Decorate until the cafe feels like home.",goal:{type:"ambience",target:25},reward:80},
  {n:8,title:"Lunch Service",story:"Fire up the grill and chase a big day.",goal:{type:"revenue",target:200},reward:100},
  {n:9,title:"Four-Star Favorite",story:"Speed, prices and charm: earn four stars.",goal:{type:"rating",target:4},reward:120},
  {n:10,title:"Full House",story:"Every table turning, all day long.",goal:{type:"served",target:28},reward:140},
  {n:11,title:"The Critic",story:"A famous critic books a table. Send them home delighted.",goal:{type:"critic",target:4},reward:160,event:"critic"},
  {n:12,title:"Talk of the Town",story:"One grand day to become the best cafe on the street.",goal:{type:"grand",target:380,rating:4.3},reward:300},
  {n:13,title:"Smile Streak",story:"Act two! Make guest after guest happy - no slip-ups.",goal:{type:"streak",target:15},reward:180},
  {n:14,title:"Mind the Margins",story:"Big takings are nice. Big profits are better.",goal:{type:"profit",target:380},reward:200},
  {n:15,title:"Something for Everyone",story:"Show off the menu: serve many different recipes in one day.",goal:{type:"variety",target:15},reward:220},
  {n:16,title:"Packed to the Door",story:"Twelve tables, one rush. Serve a crowd.",goal:{type:"served",target:58},reward:240},
  {n:17,title:"Going Viral",story:"An influencer is coming. One great post changes everything.",goal:{type:"influencer",target:4.2},reward:260,event:"influencer"},
  {n:18,title:"Keep It Cool",story:"Cold drinks and gelato: sell a mountain of cool treats.",goal:{type:"sell",tag:"cold",target:34},reward:280},
  {n:19,title:"Picture Perfect",story:"Turn the cafe into the prettiest room in town.",goal:{type:"ambience",target:120},reward:300},
  {n:20,title:"Flawless Service",story:"A long, busy day without a single walkout.",goal:{type:"perfect",target:42},reward:320},
  {n:21,title:"Brunch Kings",story:"Waffles, crepes, croissants: sell a feast of food.",goal:{type:"sell",tag:"food",target:48},reward:340},
  {n:22,title:"Golden Till",story:"A record day at the register.",goal:{type:"revenue",target:1000},reward:360},
  {n:23,title:"Five-Star Dream",story:"Almost perfect isn't perfect. Reach 4.6 stars.",goal:{type:"rating",target:4.7},reward:400},
  {n:24,title:"Cafe of the Year",story:"The awards jury visits all week. One legendary day wins it.",goal:{type:"grand",target:1150,rating:4.6},reward:1000},
];

const byId=a=>Object.fromEntries(a.map(x=>[x.id,x]));
export const ITEM=byId(MENU),STATION=byId(STATIONS),ROLE=byId(STAFF),DECO=byId(DECOR),THEME=byId(THEMES),UPGRADE=byId(UPGRADES),GUEST=byId(GUESTS),EVENT=byId(EVENTS);
export const LAST=LEVELS.length;
const R=RULES;
export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const cents=v=>Math.round(v*100)/100;
export const money=v=>(v<0?'-$':'$')+Math.abs(v).toFixed(2);
export const dollars=v=>(v<0?'-$':'$')+Math.abs(Math.round(v));

export function newGame(){
  return{v:1,day:1,level:1,money:R.startMoney,reputation:R.startRep,tables:R.startTables,
    up:Object.fromEntries(UPGRADES.map(u=>[u.id,0])),stations:{espresso:1,oven:1},
    menu:Object.fromEntries(MENU.map(m=>[m.id,{on:true,price:m.price}])),
    staff:Object.fromEntries(STAFF.map(s=>[s.id,{count:0,level:1}])),
    decor:[],themes:['cream','wood'],wall:'cream',floor:'wood',event:'sunny',won:false,wonAct1:false,
    totals:{days:0,served:0,walkouts:0,revenue:0,tips:0,bestDay:0,bestServed:0},history:[]};
}
// fill in anything an older save is missing
export function mend(s){
  const n=newGame(),o={...n,...s};
  o.totals={...n.totals,...(s.totals||{})};o.menu={...n.menu,...(s.menu||{})};o.staff={...n.staff,...(s.staff||{})};
  o.stations={...n.stations,...(s.stations||{})};o.up={...n.up,...(s.up||{})};
  if(typeof s.tray==='number')o.up.tray=Math.max(o.up.tray,s.tray);
  if(typeof s.shoes==='number')o.up.shoes=Math.max(o.up.shoes,s.shoes);
  delete o.tray;delete o.shoes;
  if(s.won&&!s.up&&o.level>12){o.level=13;o.won=false;o.wonAct1=true;}
  for(const k of['decor','themes','history'])if(!Array.isArray(o[k]))o[k]=n[k];
  return o;
}
export const level=s=>LEVELS[Math.min(s.level,LAST)-1];
export const endless=s=>s.level>LAST;
export const staffCount=(s,id)=>s.staff[id]?s.staff[id].count:0;
export const staffLevel=(s,id)=>s.staff[id]?s.staff[id].level:1;
export function ambience(s){
  let a=0;for(const d of s.decor)a+=DECO[d]?DECO[d].amb:0;
  a+=(THEME[s.wall]?.amb||0)+(THEME[s.floor]?.amb||0);
  if(staffCount(s,'musician'))a+=R.musicianAmb[staffLevel(s,'musician')-1];
  return a;
}
export const canMake=(s,m)=>m.unlock<=s.level&&!!s.stations[m.station];
export const openMenu=s=>MENU.filter(m=>canMake(s,m)&&s.menu[m.id].on).map(m=>({item:m,price:s.menu[m.id].price,ratio:s.menu[m.id].price/m.price}));
export const priceRange=m=>({min:Math.ceil(m.price*R.priceMin/R.priceStep)*R.priceStep,max:Math.floor(m.price*R.priceMax/R.priceStep)*R.priceStep});
export const priceFeel=r=>clamp(1-(r-.8)/.9);
export const priceWord=r=>r<=.8?'Bargain':r<=1.05?'Fair':r<=1.3?'Pricey':r<=1.6?'Expensive':'Outrageous';
export const wage=(id,l)=>Math.round(ROLE[id].wage*R.wageLevelMult[l-1]);
export function bills(s){let w=0;for(const r of STAFF)w+=s.staff[r.id].count*wage(r.id,s.staff[r.id].level);const rent=R.rentBase+R.rentPerTable*s.tables;return{wages:w,rent,total:w+rent};}
export const dayLength=l=>Math.min(R.dayLengthMax,R.dayLengthBase+R.dayLengthPerLevel*(Math.min(l,LAST)-1));
// everything about today that follows from how the cafe is set up
export function dayPlan(s){
  const ev=EVENT[s.event]||EVENT.sunny,amb=ambience(s),menu=openMenu(s),l=Math.min(s.level,LAST);
  let d=R.levelDemand[l-1];if(endless(s))d*=1+Math.min(.5,(s.totals.days||0)*R.endlessGrowth);
  const ratio=menu.length?menu.reduce((a,m)=>a+m.ratio,0)/menu.length:1;
  const demand=d*(R.repDemandBase+R.repDemandPerStar*s.reputation)*(1+amb/R.ambienceDemandDiv)*(1+R.varietyDemand*Math.min(R.varietyCap,menu.length))*clamp(1.35-R.priceDemandSlope*ratio,.5,1.2)*(1+R.signBonus*s.up.sign)*ev.demand;
  const len=dayLength(l),gap=R.baseSpawnInterval/Math.max(.2,demand),host=staffCount(s,'host')>0,band=staffCount(s,'musician')>0;
  return{event:ev,ambience:amb,ambScore:clamp(amb/R.ambienceFull),demand,spawnInterval:gap,dayLength:len,
    patienceMult:ev.patience/(1-Math.min(.6,amb/R.ambiencePatienceDiv)),seatedPatience:1+R.chairsBonus*s.up.chairs,
    queueDrain:host?R.hostQueueDrain[staffLevel(s,'host')-1]:1,seatBoost:R.boostSeat+(host?R.hostSeatBoost:0),
    tipMult:(1+R.loyaltyBonus*s.up.loyalty)*(1+(band?R.musicianTip[staffLevel(s,'musician')-1]:0)),cleanMult:1-R.dishBonus*s.up.dish,twoMult:ev.two,
    typeWeights:GUESTS.filter(g=>g.from<=s.level).map(g=>({id:g.id,w:g.weight*(ev.types[g.id]||1)})).filter(g=>g.w>0),expectedGuests:Math.round(len/gap)};
}
export function forecast(s,rng=Math.random){
  if(s.day<=2)return'sunny';const L=level(s);if(!endless(s)&&L.event)return L.event;
  const p=EVENTS.filter(e=>e.weight>0&&e.from<=s.level);let r=rng()*p.reduce((a,e)=>a+e.weight,0);
  for(const e of p)if((r-=e.weight)<=0)return e.id;return'sunny';
}
const TAGS={cold:'cold treats',hot:'hot items',food:'food items',drink:'drinks',sweet:'sweet treats',fruit:'fruity items',coffee:'coffees'};
// st is today's running tally, or null while planning
export function goal(s,st,rep=s.reputation){
  const g=level(s).goal,t=g.target,amb=ambience(s),take=st?st.revenue+st.tips:0,served=st?st.served:0,lost=st?st.walkouts:0;
  const G=(text,progress,done,frac)=>({text,progress,done,frac:clamp(frac)});
  switch(g.type){
    case'served':return G(`Serve ${t} guests in one day`,`${served}/${t} served`,served>=t,served/t);
    case'revenue':return G(`Take ${dollars(t)} in one day (sales + tips)`,`${dollars(take)}/${dollars(t)}`,take>=t,take/t);
    case'profit':{const p=st?take-st.costs-bills(s).total:0;return G(`Make ${dollars(t)} profit in one day`,`${dollars(p)}/${dollars(t)} profit`,p>=t,p/t);}
    case'rating':return G(`Close a day with ${t.toFixed(1)} stars or more`,`${rep.toFixed(1)}/${t.toFixed(1)} stars`,rep>=t,rep/t);
    case'perfect':return G(`Serve ${t}+ guests with no walkouts`,`${served}/${t} served, ${lost} lost`,served>=t&&lost===0,lost>0?0:served/t);
    case'ambience':return G(`Reach ${t} ambience and open for a day`,`${amb}/${t} ambience`,amb>=t,amb/t);
    case'streak':{const b=st?st.bestStreak:0;return G(`Reach a happy streak of ${t}`,`Best streak ${b}/${t}`,b>=t,b/t);}
    case'variety':{const n=st?Object.keys(st.items).length:0;return G(`Serve ${t} different recipes in one day`,`${n}/${t} recipes`,n>=t,n/t);}
    case'sell':{const n=(st&&st.tags[g.tag])||0,w=TAGS[g.tag]||g.tag+' items';return G(`Sell ${t} ${w} in one day`,`${n}/${t} ${w}`,n>=t,n/t);}
    case'critic':case'influencer':{const v=st?st.vipSat[g.type]:null;return G(`Send the ${g.type} home with ${t.toFixed(1)}+ stars`,v==null?`The ${g.type} has not been served yet`:`The ${g.type} gave ${v.toFixed(1)} stars`,v!=null&&v>=t,v==null?0:v/t);}
    case'grand':return G(`Take ${dollars(t)} in a day at ${g.rating.toFixed(1)}+ stars`,`${dollars(take)}/${dollars(t)}, ${rep.toFixed(1)} stars`,take>=t&&rep>=g.rating,Math.min(take/t,rep/g.rating));
  }
  return G('','',false,0);
}
export function unlocks(l){
  const o=[],add=(a,k,f=()=>true)=>{for(const x of a)if(x.unlock===l&&f(x))o.push({kind:k,name:x.name,id:x.id});};
  add(MENU,'Menu');add(STATIONS,'Machine',x=>x.cost>0);add(STAFF,'Staff');if(l>1){add(UPGRADES,'Upgrade');add(DECOR,'Decor');add(THEMES,'Theme');
    for(const g of GUESTS)if(g.from===l)o.push({kind:'Guests',name:g.name.endsWith('y')?g.name.slice(0,-1)+'ies':g.name+'s',id:g.id});}
  return o;
}
// add up the day, pay the bills, and see whether the level is cleared
export function closeDay(s,sim,rng=Math.random){
  const st=sim.stats,b=bills(s),take=cents(st.revenue+st.tips),net=cents(take-st.costs-b.total),g=goal(s,st,sim.rep),L=level(s);
  const r={day:s.day,level:s.level,levelTitle:L.title,revenue:cents(st.revenue),tips:cents(st.tips),ingredients:cents(st.costs),wages:b.wages,rent:b.rent,net,served:st.served,walkouts:st.walkouts,
    avgSat:st.satCount?st.satSum/st.satCount:0,repBefore:s.reputation,repAfter:sim.rep,bestStreak:st.bestStreak,items:{...st.items},goalText:g.text,goalProgress:g.progress,goalDone:false,leveledUp:false,reward:0,unlocks:[],bailout:false,won:false,act1:false,event:s.event};
  s.money=cents(s.money+net);s.reputation=clamp(sim.rep,0,5);
  const t=s.totals;t.days++;t.served+=st.served;t.walkouts+=st.walkouts;t.revenue=cents(t.revenue+st.revenue);t.tips=cents(t.tips+st.tips);t.bestDay=Math.max(t.bestDay,take);t.bestServed=Math.max(t.bestServed,st.served);
  s.history.push({day:s.day,net,take,served:st.served});if(s.history.length>10)s.history.shift();
  if(!endless(s)&&g.done){
    r.goalDone=r.leveledUp=true;r.reward=L.reward;s.money=cents(s.money+L.reward);s.level++;r.unlocks=unlocks(s.level);
    if(s.level===13&&!s.wonAct1)s.wonAct1=r.act1=true;if(s.level>LAST&&!s.won)s.won=r.won=true;
  }else if(endless(s)){r.goalDone=take>=t.bestDay;r.goalText='Endless mode: beat your best day';r.goalProgress=`Best day so far: ${dollars(t.bestDay)}`;}
  if(s.money<R.debtLimit){r.bailout=true;s.money=20;s.reputation=clamp(s.reputation-.3,0,5);}
  s.day++;s.event=forecast(s,rng);return r;
}
// ---- shopping. Each returns true when it went through.
const pay=(s,c)=>s.money<c?false:(s.money=cents(s.money-c),true);
export const tableCost=s=>s.tables>=R.maxTables?null:R.tableCosts[s.tables-R.startTables];
export const buyTable=s=>{const c=tableCost(s);if(c==null||!pay(s,c))return false;s.tables++;return true;};
export const upgradeCost=(s,id)=>UPGRADE[id].costs[s.up[id]||0]??null;
export const buyUpgrade=(s,id)=>{const c=upgradeCost(s,id);if(UPGRADE[id].unlock>s.level||c==null||!pay(s,c))return false;s.up[id]=(s.up[id]||0)+1;return true;};
export const stationCost=(s,id)=>{const l=s.stations[id]||0;return l===0?STATION[id].cost:l>=3?null:STATION[id].up[l-1];};
export const buyStation=(s,id)=>{const c=stationCost(s,id);if(STATION[id].unlock>s.level||c==null||!pay(s,c))return false;s.stations[id]=(s.stations[id]||0)+1;return true;};
export const hire=(s,id)=>{const p=s.staff[id],r=ROLE[id];if(r.unlock>s.level||p.count>=r.max||!pay(s,r.hire))return false;p.count++;return true;};
export const letGo=(s,id)=>s.staff[id].count<=0?false:(s.staff[id].count--,true);
export const trainCost=(s,id)=>s.staff[id].level>=3?null:ROLE[id].train[s.staff[id].level-1];
export const train=(s,id)=>{const c=trainCost(s,id);if(c==null||s.staff[id].count<=0||!pay(s,c))return false;s.staff[id].level++;return true;};
export const buyDecor=(s,id)=>{const d=DECO[id];if(!d||s.decor.includes(id)||d.unlock>s.level||!pay(s,d.cost))return false;s.decor.push(id);return true;};
export const useTheme=(s,id)=>{const t=THEME[id];if(!t||t.unlock>s.level)return false;if(!s.themes.includes(id)){if(!pay(s,t.cost))return false;s.themes.push(id);}s[t.kind]=id;return true;};
export const setPrice=(s,id,n)=>{const r=priceRange(ITEM[id]),p=clamp(s.menu[id].price+n*R.priceStep,r.min,r.max);if(p===s.menu[id].price)return false;s.menu[id].price=p;return true;};
export const toggleItem=(s,id)=>{const m=s.menu[id];if(m.on&&openMenu(s).length<=1)return false;m.on=!m.on;return true;};
