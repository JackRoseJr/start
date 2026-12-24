// Who says what, and what to do next.
import {KITH,HALLS,TOWNS} from './data.js';
export const FOLK={
 fern:[['kidA',"Grandmother Osier says every Kith has one song. My brother has one too, and it's about soup."],['hiker','Tall grass hides wild Kith. You can see them if you look, and they can see you back.'],['woman',"Hold a treat out and whistle on the beat. That's all friendship is, really."]],
 mill:[['woman','The big hall with the dark lamp? Nobody has seen its Keeper in years. We dust the steps anyway.'],['kidB',"Hearth houses are open all night. Your Kith can rest and it won't cost you a thing."],['hiker','Whisperwood is north. It hums. You get used to it.'],['mystic','When a move costs Breath, wait a turn and it comes back. Like breath.']],
 crag:[['hiker','Mason Grett once waited nine days for a rock to say hello. It did.'],['kidA','Tide and Bloom beat Stone! I read it on a wall!'],['woman','The gate east opens for anyone who has lit a Lantern. It checks. It is very fussy.']],
 rill:[['sailor','That long bridge north? Five show-offs live on it.'],['woman','Pell, the tinker across the river, has a boat pass he is too seasick to use.'],['kidB','Lanterns light up the whole sky! I can see Cragfoot from my bed now!'],['mystic','The lake is quiet this week. Too quiet. Someone has been bottling it.']],
 gull:[['sailor','Captain Bolt keeps the Hall and the harbour, but right now she is stuck aboard the Merry Heron.'],['kidA',"I'm going to be a boat."],['woman','South of here is open sea, and an island that smokes.']],
 pale:[['mystic','The bells ring for everyone who has ever left. It is meant to be comforting.'],['woman','Something is on the tower stairs. You cannot see it. It can see you.'],['hiker',"North road's blocked. By a hill. The hill snores."]],
 high:[['kidB','The Music Hall has not had music for a month. But there is a light under the floor.'],['woman','Old Fennimore talks to his hedges. They answer with left turns.'],['sailor','I came to sell one fish. I own nine hats now.'],['mystic','The Hush buys songs. It never says what for.']],
 frost:[['hiker','You woke the Sleeper? We had a festival planned for its thousandth year.'],['kidA','Ilse Rime has never fallen over. Not once. We have a chart.'],['woman','Snow here falls upward on Thursdays. Come back Thursday.']],
 wind:[['kidB','My hat lives in Highmarket now.'],['woman','The Hush took the Spire a week ago. The wind has not whistled since.'],['hiker','Corwin Aloft is locked in his own tower. He says the view is still lovely.']],
 cinder:[['kidA','The volcano is called Gerald.'],['hiker','Dame Kiln fires her pots in the crater. She says it saves on coal.'],['mystic','Seven lamps lit. The eighth has always been the hard one.']],
 crown:[['mystic','Four Wardens, then the Champion. There is a bench if you need it.'],['woman','On clear nights you can see all eight beams from this step.']],
 cot:[]};
export const KNOCK=['Nobody is home. Something inside is snoring.','A voice calls: "We gave at the festival!"','The door is locked. A note says BACK WHEN I FEEL LIKE IT.','You knock. A Kith knocks back.','Through the window: a kettle, a cat, no people.','A small voice: "I am not allowed to open the door. I am very brave."'];
export const COUNTER={kindlet:'dabblet',dabblet:'thistlet',thistlet:'kindlet'};
export function stageOf(id,lv){let k=id;while(KITH[k].evo&&lv>=KITH[k].evo[0])k=KITH[k].evo[1];return k;}
export function juno(n,start){const c=COUNTER[start]||'dabblet',P=[[[c,4]],[['skykite',20],['fizzle',20],[c,22]],[['skykite',38],['fulgerret',38],['glacihare',38],[c,40]],[['skykite',49],['fulgerret',50],['glacihare',50],['auroriel',50],[c,52]],[['skykite',57],['fulgerret',58],['galewyrm',58],['glacihare',59],['auroriel',59],[c,61]]][n];return P.map(([i,l])=>i===c?[stageOf(c,l),l]:[i,l]);}
export const VESPER=[[['shrowl',12],['muteling',14]],[['duskmantle',28],['gagoyle',29],['hollowmask',31]]];
export const QUILL=[['hollowmask',40],['duskmantle',40],['gagoyle',41],['hollowmask',42]];
// the next step, with somewhere to point the compass
export function goal(S){const f=S.flags,H=i=>({t:`Challenge ${HALLS[i].keeper} at the ${TOWNS[HALLS[i].town].n} Lantern Hall`,town:HALLS[i].town,room:HALLS[i].room});
  if(!f.starter)return{t:'Visit Grandmother Osier at the house with the glass dome',town:'fern',room:'lab'};
  if(!f.parcel)return{t:"Fetch Osier's lamp oil from the Hearth house in Millbrook",town:'mill',room:'hearth'};
  if(!f.parcelDone)return{t:'Bring the lamp oil back to Grandmother Osier',town:'fern',room:'lab'};
  if(S.lit<1)return H(0);if(!f.echo)return{t:'Cross Echo Cave, east of Cragfoot',mouth:'r3'};if(S.lit<2)return H(1);
  if(!f.ticket)return{t:'Cross the Long Bridge and see Pell the tinker',town:'cot',room:'cottage'};if(!f.ship)return{t:'Board the Merry Heron at Gullwharf and find the Captain',ship:1};if(S.lit<3)return H(2);if(S.lit<4)return{...H(3)};
  if(!f.lens)return{t:'Find out what is under the Music Hall in Highmarket',town:'high',room:'den'};if(!f.flute)return{t:'Climb the Belltower in Palewick',town:'pale',room:'tower1'};if(!f.sleeper)return{t:'Wake whatever is asleep on the road north of Palewick',at:'sleeper'};
  if(S.lit<5)return H(4);if(!f.spire)return{t:'Free the Windspire from the Hush',town:'wind',room:'spire1'};if(S.lit<6)return H(5);if(S.lit<7)return{...H(6),t:'Sail your skiff south to Cinder Key and challenge Dame Kiln'};if(S.lit<8)return{...H(7),t:'Return to the dark Hall in Millbrook'};
  if(!f.stair)return{t:'Take the Crown Road west of Millbrook and climb the Stair',mouth:'r10'};if(!f.champ)return{t:'Enter the Crown Circle',town:'crown',room:'circle'};if(!f.cantara)return{t:'Something is singing above Crownlight',at:'cantara'};if(!f.noct)return{t:'A shadow has settled deep in Echo Cave',mouth:'r3'};
  const n=Object.values(S.seen).filter(v=>v===2).length;return n<40?{t:`Befriend every Kith: ${n} of 40`}:{t:'Every Kith is your friend. Go anywhere you like.'};}
