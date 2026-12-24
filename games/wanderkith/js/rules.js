// Battle maths, levels and tactics. No graphics in here, so it can be tested on its own.
import {KITH,MOVES,effect,learnset} from './data.js';
export const xpFor=l=>Math.floor(l*l*l*.8);
export const STN=['atk','def','spd'];
export function statsOf(k){const b=KITH[k.id].s,f=(v,i)=>Math.floor((b[i]*2+(k.iv?.[i]??15))*k.lv/100);return{hp:f(0,0)+k.lv+10,atk:f(0,1)+5,def:f(0,2)+5,spd:f(0,3)+5};}
export function make(id,lv,o={}){const k={id,lv,xp:xpFor(lv),iv:[0,1,2,3].map(()=>o.iv??Math.floor(Math.random()*32)),known:[],moves:[],st:null,uid:Math.random().toString(36).slice(2,9)};for(const [l,m] of learnset(KITH[id].t))if(l<=lv)learn(k,m);k.hp=statsOf(k).hp;return k;}
// a new move takes a free slot, or replaces the weakest attack it outclasses; everything learned stays known
export function learn(k,m){if(k.known.includes(m))return null;k.known.push(m);if(k.moves.length<4){k.moves.push(m);return{m};}
  const N=MOVES[m];let bi=-1,bs=1e9;k.moves.forEach((q,i)=>{const Q=MOVES[q];const same=Q.t===N.t&&Q.p>0;const util=!Q.p;const s=(Q.p||48)+(same?-22:0)+(util?14:0)+(Q.c===0&&k.moves.filter(z=>MOVES[z].c===0&&MOVES[z].p).length===1?200:0);if(s<bs){bs=s;bi=i;}});if(N.p&&N.p>(MOVES[k.moves[bi]].p||48)-6){const old=k.moves[bi];k.moves[bi]=m;return{m,old};}return{m,skipped:1};}
export function gainXP(k,n){const out=[];if(k.lv>=100)return out;k.xp+=n;while(k.lv<100&&k.xp>=xpFor(k.lv+1)){const a=statsOf(k);k.lv++;const b=statsOf(k);if(k.hp>0)k.hp+=b.hp-a.hp;const ms=[];for(const [l,m] of learnset(KITH[k.id].t))if(l===k.lv){const r=learn(k,m);if(r)ms.push(r);}out.push({lv:k.lv,ms});}return out;}
export const canEvolve=k=>{const e=KITH[k.id].evo;return e&&k.lv>=e[0]?e[1]:null;};
export function evolve(k){const to=canEvolve(k),a=statsOf(k);k.id=to;const b=statsOf(k);k.hp=Math.min(b.hp,Math.max(1,k.hp+b.hp-a.hp));const ms=[];for(const [l,m] of learnset(KITH[to].t))if(l<=k.lv){const r=learn(k,m);if(r)ms.push(r);}return ms;}
// experience leans toward whoever is behind, so nobody has to grind
export function xpYield(foe,own,trainer){const base=KITH[foe.id].y*foe.lv/5.2*(trainer?1.55:1),d=foe.lv-own.lv;return Math.max(1,Math.floor(base*(d>0?1+Math.min(d,14)*.2:Math.max(.12,1+d*.14))));}
export const fighter=k=>({k,s:statsOf(k),mod:{atk:0,def:0,spd:0},br:2,sleep:0});
const mm=n=>n>=0?1+n*.4:1/(1-n*.4);
export const speed=f=>f.s.spd*mm(f.mod.spd)*(f.k.st==='chill'?.6:1);
export function damage(a,d,m,{crit=false,r=.85+Math.random()*.15}={}){const M=MOVES[m];if(!M.p)return{n:0,e:1};const A=a.s.atk*mm(crit?Math.max(0,a.mod.atk):a.mod.atk)*(a.k.st==='burn'?.75:1),D=d.s.def*mm(crit?Math.min(0,d.mod.def):d.mod.def),e=effect(M.t,KITH[d.k.id].t),stab=KITH[a.k.id].t.includes(M.t)?1.4:1;return{n:Math.max(1,Math.floor(((2*a.k.lv/5+2)*M.p*A/D/54+2)*stab*e*(crit?1.55:1)*r)),e};}
export function foeMove(a,d,smart=.5){const ok=a.k.moves.filter(m=>MOVES[m].c<=a.br);let best=null,bs=-1;for(const m of ok){const M=MOVES[m];let s;if(M.p)s=damage(a,d,m,{r:.92}).n*M.a/100/Math.max(1,d.k.hp)*100*(1-M.c*.04);else if(M.heal)s=a.k.hp<a.s.hp*.45?70:0;else if(M.stat)s=(M.stat[0]==='s'?a.mod[M.stat[1]]<1:d.mod[M.stat[1]]>-1)?14+Math.random()*16:0;else if(M.sleep||M.shock)s=d.k.st?0:22+Math.random()*16;else s=5;if(M.p&&s>=100)s=140;s*=1-(1-smart)*Math.random();if(s>bs){bs=s;best=m;}}return best||a.k.moves[0];}
export const tameChance=(k,treat,hits)=>{const s=statsOf(k),r=KITH[k.id].rate;if(treat>50)return 1;return Math.min(.97,r*(1.12-.72*k.hp/s.hp)*(k.st?1.3:1)*Math.sqrt(treat)*(.62+.24*hits));};
