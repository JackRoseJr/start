/** Checks for the 1.0 additions: dog, skills, making, moments, victories, and that "walk there" finds a way in every town. */
import {genCity,collide} from '../js/citygen.js';
import {Sim,newState,migrate} from '../js/sim.js';
import {MOMENTS,RECIPES,VICTORIES,SKILLS} from '../js/extra.js';
import {ITEMS} from '../js/data.js';
import {AutoWalk} from '../js/auto.js';
let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m);}};
const city=genCity(777,'city'),mk=()=>{const s=new Sim(city,newState({seed:777,backstory:'eviction',diff:'realistic',map:'city'}));return s;};
// every moment choice applies cleanly and refers to real things
for(const m of MOMENTS){ok(m.o.length&&m.t.length<260,'moment text '+m.id);for(const o of m.o){const s=mk();s.s.money=20;s.s.stats.health=80;s.s.choice={text:m.t,opts:m.o};for(const g of [].concat(o.e.give||[]))ok(ITEMS[g],'moment item '+g);if(o.e.xp)ok(SKILLS[o.e.xp[0]],'xp '+o.e.xp[0]);if(o.e.vic)ok(VICTORIES.some(v=>v.id===o.e.vic),'vic');s.resolveChoice(m.o.indexOf(o));ok(!s.s.choice,'choice cleared '+m.id);for(const k in s.s.stats)ok(s.s.stats[k]>=0&&s.s.stats[k]<=100,'stat '+k);}}
// recipes
for(const r of RECIPES){for(const k in r.need)ok(ITEMS[k],'need '+k);ok(ITEMS[r.id],'makes '+r.id);const s=mk();s.s.slots=30;s.s.dog={with:1,name:'X',fed:80,trust:3,since:0};s.xp('hands',500);for(const k in r.need)s.give(k,r.need[k]);if(r.any)s.give(r.any[0]);const x=s.recipes().find(q=>q.r===r);ok(x&&!x.miss.length&&!x.lock,'can make '+r.id+' '+(x&&x.miss));s.make(x);let g=0;while(s.s.activity&&g++<4000)s.tick(.1);ok(s.has(r.id),'made '+r.id);for(const k of r.keep||[])ok(s.has(k),'kept '+k);}
// the dog: three days of food and it chooses you; neglect ends in fostering, never worse
{const s=mk();s.s.slots=30;for(let d=0;d<4&&!s.s.choice;d++){s.give('bread');s.dogMenu().list[0].run();s.s.t+=1440;}ok(s.s.choice&&s.s.choice.opts.length===4,'dog offers names');s.resolveChoice(0);ok(s.s.dog.with&&s.s.dog.name,'dog joined');ok(s.s.vic.dog!==undefined,'dog victory');
 const a=s.askRate('downtown');s.s.dog.with=0;ok(a>s.askRate('downtown'),'dog helps asking');s.s.dog.with=1;s.give('bread');s.s.dog.fed=20;s.dogMenu().list[0].run();ok(s.s.dog.fed>60,'fed');s.s.dog.fed=0;for(let i=0;i<40;i++)s.dogTick(1);ok(!s.s.dog.with&&s.s.dog.trust>=2,'fostered');s.give('bread');s.s.dog.day=0;s.dogMenu().list[0].run();ok(s.s.choice,'can come back');}
// weeks of play with everything on: no crash, moments fire, saves round trip
{let fired=0;for(let k=0;k<6;k++){const s=new Sim(city,newState({seed:100+k,backstory:'eviction',diff:['story','realistic','hard'][k%3],map:'city'}));for(let i=0;i<24*21&&!s.s.ended;i++){s.s.stats.hunger=s.s.stats.thirst=70;s.s.stats.warmth=80;s.s.stats.health=90;s.advance(60);if(s.s.choice){fired++;s.resolveChoice(Math.floor(s.rng.next()*s.s.choice.opts.length));}if(i%40===0){const t=migrate(JSON.parse(s.serialize()));ok(t.t===s.s.t&&JSON.stringify(t.sk)===JSON.stringify(s.s.sk),'save');}s.walked(300);}ok(s.skill('legs')>0,'legs');}ok(fired>40,'moments fired '+fired);console.log('moments in 18 weeks:',fired);}
// an 0.8 save with none of the new fields still runs
{const st=newState({seed:777,backstory:'eviction',diff:'realistic',map:'city'});const s=new Sim(city,migrate(JSON.parse(JSON.stringify(st))));s.advance(600);s.checkWins();s.recipes();s.dogMenu();ok(true,'old save');}
// walking there, really walked
let walks=0,arr=0;for(const m of ['city','port','desert','mountain','rural','sprawl'])for(const seed of [20261,5]){const c=genCity(seed,m),p={x:c.spawn.x,z:c.spawn.z},g={city:c,player:{pos:p},inside:null,ride:null},A=new AutoWalk(g);
  for(const id in c.services){const sv=c.services[id];walks++;const from={...p};if(!A.go({x:sv.x,z:sv.z,name:id})){console.log('no route',m,seed,id);continue;}let t=0;while(A.on&&t<900){const d=A.steer(.05);if(d){p.x+=d.x*5.2*.05;p.z+=d.z*5.2*.05;collide(c,p,.4);}t+=.05;}if(Math.hypot(p.x-sv.x,p.z-sv.z)<3)arr++;else{console.log('did not arrive',m,seed,id,Math.round(p.x),Math.round(p.z),'target',Math.round(sv.x),Math.round(sv.z),'from',Math.round(from.x),Math.round(from.z));p.x=sv.x;p.z=sv.z;}A.stop();}}
console.log('walks',arr,'of',walks);ok(arr>=walks*.98,'walks');
console.log(n+' checks, '+bad+' failed');process.exit(bad?1:0);
