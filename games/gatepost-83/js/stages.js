// The thirty stages: six regions of five. The first three are drawn by hand, the rest are grown from a seed and a character.
/* Segments: [length m, turn in degrees (+ right), options]
   c: crest height   g: gate gap (m)   cot: cottage side */
const rnd=seed=>{let a=(seed*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}};

/* surface: 0 tarmac, 1 gravel, 2 snow.  mu: grip dry and wet.  Colours multiply the painted textures. */
export const REGIONS=[
 {id:'isle',name:'The Isle',surface:0,mu:[1.14,.80],wx:['Overcast','Evening sun','Wet'],trees:{broad:1},line:'Tarmac lanes and stone walls'},
 {id:'coast',name:'Skerry Coast',surface:0,mu:[1.14,.78],wx:['Sea haze','Evening sun','Squall'],trees:{broad:1},sea:1,grass:[1.12,1.02,.80],leaf:[1.05,1,.85],line:'Tarmac on the cliff edge',fog:1.15},
 {id:'forest',name:'Carrick Forest',surface:1,mu:[.84,.70],wx:['Overcast','Evening sun','Wet'],trees:{fir:.86,broad:.14},road:[.225,.193,.155],dust:[.50,.45,.37],grass:[.86,.84,.74],heath:[1.05,.80,.70],wall:[.8,.84,.78],line:'Gravel between the firs',fog:1.25,logs:1},
 {id:'pass',name:'High Passes',surface:0,mu:[1.10,.74],wx:['Clear','Evening sun','Wet'],clear:1,trees:{fir:.8,broad:.2},rock:[1.55,1.52,1.45],grass:[1.05,1.0,.82],wall:[1.5,1.46,1.36],snowY:215,house:[.62,.42,.27],roof:[1.2,1.15,1.1],line:'Alpine tarmac above the drop'},
 {id:'snow',name:'Vinterskog',surface:2,mu:[.64,.57],wx:['Overcast','Low sun','Snowfall'],trees:{fir:.72,bare:.28},snow:1,berm:.42,road:[.42,.47,.545],dust:[.95,.97,1],house:[.62,.10,.065],roof:[6.5,6.6,6.2],line:'Studded tyres on packed snow',fog:1.2},
 {id:'costa',name:'Costa Serra',surface:1,mu:[.80,.64],wx:['Midday sun','Evening sun','Storm'],clear:1,trees:{olive:.62,cypress:.38},road:[.44,.345,.23],dust:[.74,.62,.45],grass:[2.05,1.24,.80],heath:[1.85,1.12,.74],rock:[1.9,1.6,1.2],leaf:[1.02,1,.95],wall:[1.9,1.65,1.25],house:[1.12,1.05,.90],roof:[4.6,2.0,1.05],line:'Dust, olives and white villages'}];

const HAND=[
 {id:'glen',name:'Glen Varrow',blurb:'A walled lane up the side of a green glen. Two field gates.',seed:11,climb:95,hillR:175,hillL:140,side:1,wood:.42,gorse:.6,moor:0,wallL:.82,wallR:.12,
  seg:[[150,0],[70,22],[60,0],[55,-34],[90,0,{c:.9}],[60,30],[45,-28],[110,0,{cot:1}],[50,46],[35,0],[60,-58],[130,0],[70,24],[60,0,{g:2.36}],[90,-16],[60,0,{c:1.3}],[45,48],[30,0],[48,-62],[90,0],[90,34],[70,-30],[170,0,{c:1.1}],[40,-52],[60,12],[45,60],[80,0,{cot:-1}],[80,-36],[150,0],[36,62],[44,-70],[60,0],[110,26],[90,0,{g:2.24}],[70,-24],[120,0,{c:1.5}],[60,36],[60,-44],[80,0],[42,-50],[40,66],[140,0,{cot:1}],[90,-30],[70,28],[50,-46],[60,0,{c:.8}],[70,44],[200,0],[60,-34],[60,20],[150,0]]},
 {id:'moor',name:'Slieve Corran',blurb:'Fast and open over the top. Crests, jumps and a cattle gate at full chat.',seed:23,climb:70,hillR:85,hillL:60,side:1,wood:.06,gorse:.35,moor:1,wallL:.22,wallR:.1,
  seg:[[200,0],[120,28],[120,0,{c:1.6}],[110,-34],[180,0,{c:2.0}],[70,40],[60,-30],[220,0,{c:1.4}],[60,-52],[60,0],[70,58],[160,0,{g:2.5}],[130,-24],[200,0,{c:2.2}],[90,42],[60,-54],[120,0],[50,66],[60,-60],[260,0,{c:1.8}],[110,30],[100,-38],[140,0,{g:2.36}],[80,26],[60,-48],[180,0,{c:2.1}],[70,50],[90,-32],[240,0,{c:1.5}],[60,-40],[60,44],[200,0]]},
 {id:'lanes',name:'Ballavane Lanes',blurb:'Stone on both sides, blind over crests, four gates. The one that makes co-drivers pray.',seed:37,climb:40,hillR:80,hillL:75,side:-1,wood:.6,gorse:.3,moor:0,wallL:.93,wallR:.88,narrow:.25,
  seg:[[130,0],[50,-40],[50,0,{cot:1}],[45,48],[70,0,{g:2.4}],[60,-30],[80,0,{c:1.2}],[35,58],[40,-66],[90,0],[70,30],[60,0,{g:2.3}],[50,-44],[40,0],[44,62],[100,0,{c:1.4}],[40,-60],[70,16],[60,0,{cot:-1}],[60,40],[50,-50],[120,0,{c:1.1}],[36,-54],[36,64],[80,0,{g:2.22}],[70,-26],[90,0],[50,46],[45,-58],[70,0,{cot:1}],[90,28],[110,0,{c:1.5}],[45,-52],[40,54],[70,0,{g:2.16}],[60,-28],[150,0],[45,50],[60,-36],[150,0]]}];

// character: L length, t share of tight corners, f how fast the straights are, h share of near-hairpins, c crests [count, height], g gate gaps, v cottages
const D={isle:{climb:80,hillR:150,hillL:110,wood:.4,gorse:.6,moor:0,wallL:.8,wallR:.3},
 coast:{climb:20,base:20,hillR:95,hillL:0,wood:.10,gorse:.7,moor:0,wallL:.52,wallR:.14},
 forest:{climb:75,hillR:120,hillL:90,wood:.93,gorse:.05,moor:0,wallL:.10,wallR:.06,narrow:-.3,rough:1},
 pass:{climb:190,base:40,hillR:430,hillL:360,valley:230,drop:80,soft:2.1,wood:.32,gorse:0,moor:0,wallL:.58,wallR:.05,narrow:-.15},
 snow:{climb:45,hillR:75,hillL:60,wood:.80,gorse:0,moor:0,wallL:.06,wallR:.04,narrow:-.35,rough:.5},
 costa:{climb:85,hillR:140,hillL:105,wood:.30,gorse:.12,moor:0,wallL:.40,wallR:.22,narrow:-.2,rough:1}};
const N=(r,id,name,blurb,seed,ch,over={})=>({r,id,name,blurb,seed,side:seed%2?1:-1,ch,...D[r],...over});
const GROWN=[
 N('isle','cronk','Cronk Vane','Up through the heather and back down blind. Lift for the gate at the bottom.',41,{L:3300,t:.5,f:.5,h:.06,c:[5,1.6],g:[2.4,2.3],v:1},{gorse:.9,wood:.15}),
 N('isle','ellan','Port Ellan','Village lanes, front doors on the road, three gates.',52,{L:2700,t:.62,f:.15,h:.05,c:[2,1.0],g:[2.4,2.3,2.2],v:5},{wallL:.92,wallR:.75,narrow:.15,climb:35,hillR:70,hillL:60}),
 N('coast','black','Black Head','Round the headland with the sea on your elbow.',61,{L:3300,t:.45,f:.4,h:.05,c:[4,1.2],g:[2.4,2.34],v:1}),
 N('coast','gull','Gull Road','Flat out along the cliff top. Do not look down.',72,{L:3900,t:.18,f:.9,h:0,c:[6,1.7],g:[2.5],v:1},{wallL:.34}),
 N('coast','salt','Saltpan','Low and twisty beside the shingle, with a harbour wall to miss.',83,{L:2800,t:.62,f:.25,h:.04,c:[2,1.0],g:[2.36,2.28],v:3},{base:9,climb:8,hillR:60}),
 N('coast','light','Lighthouse Mile','Short, fast and exposed. One gate, taken blind.',94,{L:2300,t:.3,f:.7,h:0,c:[4,1.9],g:[2.4],v:2},{base:30,wood:.02}),
 N('coast','under','The Undercliff','Walls all the way and the bank falling in behind them.',105,{L:3500,t:.55,f:.3,h:.08,c:[3,1.3],g:[2.4,2.3,2.24],v:1},{wallL:.95,hillR:170,wood:.34}),
 N('forest','larch','Larch Walk','Golden trees and loose stones. An easy way in to gravel.',116,{L:3000,t:.3,f:.5,h:0,c:[3,1.1],g:[2.6],v:1},{leaf:[2.5,1.35,.42]}),
 N('forest','deer','Deer Fell','Climbs out of the trees, jumps twice, dives back in.',127,{L:3700,t:.35,f:.7,h:.03,c:[6,2.0],g:[2.56],v:0},{wood:.62,climb:120}),
 N('forest','timber','Timber Nine','Logging road. Tight, dark, and lined with firs that do not move.',138,{L:3100,t:.6,f:.25,h:.10,c:[2,1.2],g:[2.56,2.5],v:0},{wood:1.1,narrow:-.05}),
 N('forest','loch','Lochan Strand','Long slides on open corners, then a gate at the end of the straight.',149,{L:3500,t:.25,f:.8,h:0,c:[3,1.3],g:[2.56,2.5],v:1},{wood:.7,hillR:70}),
 N('forest','burnt','Burnt Pine','The long one. Everything the forest has, twice.',150,{L:5000,t:.45,f:.5,h:.06,c:[7,1.7],g:[2.6,2.54,2.46],v:1}),
 N('pass','vaire','Col de Vaire','Near-hairpins stacked up the mountain, a valley under every mistake.',161,{L:3600,t:.6,f:.35,h:.30,c:[1,.9],g:[2.4],v:1}),
 N('pass','balcon','Grand Balcon','A ledge road. Fast sweeps, one low wall, a lot of air.',172,{L:4000,t:.25,f:.7,h:.04,c:[3,1.2],g:[2.44,2.36],v:1},{wood:.12}),
 N('pass','ardoise','Les Ardoises','Through the slate villages and out over the top.',183,{L:3300,t:.5,f:.35,h:.14,c:[3,1.2],g:[2.4,2.3],v:4}),
 N('pass','loup','Pas du Loup','Narrow, steep and wooded. Brake earlier than that.',194,{L:3400,t:.62,f:.3,h:.22,c:[2,1.0],g:[2.4,2.3],v:0},{wood:.7,narrow:.05}),
 N('pass','refuge','Refuge Haut','Above the snow line, open corners and thin air.',205,{L:4300,t:.38,f:.6,h:.12,c:[5,1.6],g:[2.4,2.34],v:1},{snowY:120,wood:.05,climb:230,base:90}),
 N('snow','isvall','Isvallen','Wide and forgiving. Learn to steer with the throttle here.',216,{L:3000,t:.2,f:.6,h:0,c:[3,1.1],g:[2.66],v:1},{narrow:-.55}),
 N('snow','kall','Kallmyr','Open bog, long sight lines, very high speeds for something this slippery.',227,{L:3900,t:.15,f:.95,h:0,c:[5,1.5],g:[2.6],v:0},{wood:.3}),
 N('snow','frost','Frostberg','Up and over the hill. The crests come before the corners.',238,{L:3300,t:.42,f:.45,h:.05,c:[6,1.7],g:[2.6,2.56],v:1},{climb:95,hillR:120}),
 N('snow','lang','Langsjo Trail','Tight between the spruces, snowbanks for guard rails.',249,{L:3100,t:.58,f:.25,h:.08,c:[2,1.0],g:[2.6,2.5],v:1},{wood:1.1,narrow:-.15}),
 N('snow','norr','Norrsken','The long one through the frozen woods. Three gates, no margin.',250,{L:4700,t:.4,f:.55,h:.04,c:[5,1.5],g:[2.6,2.54,2.5],v:2}),
 N('costa','secco','Monte Secco','Dusty climb through dry grass, big views, bigger drops.',261,{L:3400,t:.45,f:.45,h:.10,c:[4,1.4],g:[2.56],v:1},{climb:130,hillR:200}),
 N('costa','olivar','Olivar','Slides between the olive terraces, stone on both sides.',272,{L:3000,t:.5,f:.35,h:.05,c:[3,1.1],g:[2.56,2.5],v:2},{wood:.75,wallL:.72,wallR:.55}),
 N('costa','ponte','Ponte Vella','White houses, tight corners, three stone gateways.',283,{L:2700,t:.65,f:.15,h:.08,c:[1,.9],g:[2.56,2.5,2.44],v:5},{wallL:.7,wallR:.6}),
 N('costa','cal','Cal Blanca','Fast ridge road over pale rock. Proper jumps, if you dare.',294,{L:4000,t:.22,f:.85,h:0,c:[6,1.6],g:[2.6],v:1},{wood:.1,climb:60}),
 N('costa','rambla','Rambla Nine','Down the dry river valley, corner after corner, to the last gate.',305,{L:4500,t:.55,f:.35,h:.12,c:[4,1.3],g:[2.56,2.5,2.46],v:2})];

function grow({seed,ch,k=0}){const r=rnd(seed*31+k*977+5),seg=[[140,0]],ft=[];let H=0,at=140;
  ch.g.forEach((g,i)=>ft.push([ch.L*(i+.72)/(ch.g.length+.35),{g}]));for(let i=0;i<ch.c[0];i++)ft.push([ch.L*(i+.35+r()*.4)/ch.c[0],{c:+(ch.c[1]*(.72+r()*.45)).toFixed(2)}]);for(let i=0;i<ch.v;i++)ft.push([ch.L*(i+.3+r()*.3)/ch.v,{cot:r()<.5?1:-1}]);ft.sort((a,b)=>a[0]-b[0]);
  const push=(l,a,o)=>{seg.push(o?[l,a,o]:[l,a]);at+=l};
  while(at<ch.L){const q=r();let l,a;if(q<ch.h){a=84+r()*22;l=34+r()*6}else if(q<ch.h+ch.t){a=44+r()*24;l=38+r()*14}else{a=14+r()*24;l=54+r()*50}
    let s=r()<.5-H/120?1:-1;if(Math.abs(H+s*a)>80)s=-s;if(Math.abs(H+s*a)>80)a*=.5;H+=s*a;push(Math.round(l),Math.round(s*a));
    if(ft.length&&at>=ft[0][0]){const o=ft.shift()[1];if(o.g){push(30,0);push(60,0,o)}else if(o.c)push(Math.round(70+ch.f*70+o.c*22),0,o);else push(Math.round(66+r()*24),0,o)}
    else if(r()<.62)push(Math.round(16+r()*r()*(50+ch.f*210)),0)}
  while(ft.length){const o=ft.shift()[1];if(o.g){push(50,r()<.5?18:-18);push(30,0);push(60,0,o)}}
  push(60,H>0?-24:24);push(150,0);return seg}
export const PICK={"ellan":1,"salt":2,"secco":2,"cal":3,"timber":1,"burnt":1,"frost":3,"norr":1,"ponte":2};                  // which roll of the dice each seed uses
// target times, set by the autopilot: [dry, wet, reverse dry, reverse wet]
export const WORKS={"glen":[136.3,165,136.6,167],
 "moor":[118.6,138.5,118.9,139],
 "lanes":[103.6,125,103.8,125.4],
 "cronk":[134.6,165.3,135.4,161.2],
 "ellan":[110.7,132.8,111.9,134.8],
 "black":[135.8,168.2,134.4,161.7],
 "gull":[119,144.7,123.6,147.8],
 "salt":[128.2,156,127,153.9],
 "light":[75.9,89.3,75.6,86.5],
 "under":[139.4,168.7,138.1,166.7],
 "vaire":[170.3,212.4,170.3,211.5],
 "balcon":[143,179.2,143.8,178.8],
 "ardoise":[145.9,183.9,142.6,179],
 "loup":[168.3,208.5,169.7,209.2],
 "refuge":[162.5,205,166,202.2],
 "secco":[173,195.7,166.9,189.8],
 "cal":[165.3,188,166,188],
 "larch":[125.4,140.9,133.5,148.6],
 "deer":[166.9,180.3,157.1,175.8],
 "timber":[154.5,178.8,161.1,179.8],
 "loch":[144.7,161.3,139.3,153.7],
 "burnt":[227.6,242.4,224.6,250.4],
 "isvall":[131.1,140.6,135.5,143.6],
 "kall":[157,169.8,157.2,167.2],
 "frost":[165.8,176.6,163,174.2],
 "lang":[172.3,182.6,171.6,182.2],
 "norr":[214.3,227,209.3,227.2],
 "olivar":[157.9,176.2,156.9,179],
 "ponte":[154.3,168.1,148.4,165.9],
 "rambla":[243.7,272.3,239.4,266.6]};
export const STAGES=[...HAND.map(s=>({r:'isle',...s})),...GROWN].map(s=>{const R=REGIONS.find(q=>q.id===s.r),o={...s,region:R,surface:R.surface};let g=s.seg||null;Object.defineProperty(o,'seg',{get(){return g||(g=grow({...s,k:PICK[s.id]||0}))},set(v){g=v},enumerable:true});return o});
export const stageLength=s=>s.seg.reduce((a,q)=>a+q[0],0);
// grip for a stage in a given weather (2 = the wet one)
export function setSurface(car,def,w){const R=def.region;car.mu=R.mu[w===2?1:0];car.loose=def.surface;car.wetGrass=w===2&&def.surface!==2}
