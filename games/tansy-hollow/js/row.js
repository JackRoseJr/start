// The drawn pieces of the page. First among them the Row: a season is fourteen plots of earth, and whatever you planted
// stands on the day it will be ready. Then the lanterns, the sprig that grows with a friendship, the twelve panes, and the line you fish with.
import {CROPS,ITEMS,DAYS,SEASONS,WEEK,FOLK} from './data.js';
import {BIRTH,SMALL} from './extra.js';
import {BIRTH2} from './folk2.js';
// lent by main.js, because these two files already lean on this one
let FEST,esc,icon,face;export const lend=(ui,fest)=>{({esc,icon,face}=ui);FEST=fest};
const low=s=>s.toLowerCase(),range=n=>Array.from({length:n},(_,i)=>i+1),PROG=t=>Math.max(0,Math.min(1,(t-360)/1200));

// ================= the Row =================
// what stands on each day of a season: {crops:{id:how many}, fest:'name', folk:[who], mark}
export function days(S,s=S.season){const o={};for(const d of range(DAYS))o[d]={crops:{},folk:[],mark:!!S.marks?.[s+'-'+d],fest:d===DAYS?FEST[s].n:d===7?SMALL[s][0]:''};
  const B={...BIRTH,...(S.seen?.bay?BIRTH2:{})};for(const k in B)if(B[k][0]===s)o[B[k][1]].folk.push(k);
  if(s===S.season)for(const k in S.tiles){const t=S.tiles[k];if(!t.c)continue;const d=S.day+Math.max(0,CROPS[t.c].d-t.a);if(d<=DAYS)o[d].crops[t.c]=(o[d].crops[t.c]||0)+1}return o}
export const most=c=>Object.entries(c).sort((a,b)=>b[1]-a[1]);
const says=(S,o)=>{const L=range(DAYS).filter(d=>d>=S.day&&Object.keys(o[d].crops).length).map(d=>`${most(o[d].crops).map(([k,n])=>`${n} ${low(CROPS[k].n)}`).join(' and ')} ${d===S.day?'ready now':'on day '+d}`);return`${SEASONS[S.season]}, day ${S.day} of ${DAYS}. ${L.length?'Growing: '+L.join(', ')+'.':'Nothing is growing.'}`};
// the full Row, for the corner of the screen, the morning page and the saved farms
export function row(S,plain){const o=days(S);return`<span class="bed" role="img" aria-label="${esc(says(S,o))}">${range(DAYS).map(d=>{const q=o[d],c=d>=S.day?most(q.crops):[],ready=c.length>0;
  return`<span class="plot${d<S.day?' past':d===S.day?' now':''}${d===8?' half':''}" ${d===S.day?`style="--p:${PROG(S.time||360).toFixed(3)}"`:''}>${q.fest&&d>=S.day?'<i class="flag"></i>':''}${ready&&!plain?`<img alt="" src="${icon(c[0][0])}">${c.length>1?`<img alt="" class="b" src="${icon(c[1][0])}">`:''}`:ready?'<i class="leafy"></i>':''}${!ready&&!plain&&q.folk.some(k=>S.friends[k]?.met)&&d>=S.day?`<img alt="" class="who" src="${face(q.folk.find(k=>S.friends[k]?.met))}">`:''}<b>${d}</b>${q.mark?'<i class="peg"></i>':''}</span>`}).join('')}</span>`}
// a seed bought today, drawn on what is left of the season
export function seedRow(S,id,fits){const c=CROPS[id],pick=new Set;if(!c.s.includes(S.season))return'';for(let d=S.day+c.d;d<=DAYS;d+=c.re||c.d)pick.add(d);const on=c.s.includes((S.season+1)%4)&&fits,late=!fits,last=late||c.re?DAYS:Math.max(S.day,...pick);
  return`<span class="srow${late?' late':''}${on&&S.day+c.d+(c.re||c.d)*pick.size>DAYS?' on':''}" aria-hidden="true">${range(DAYS).map(d=>`<i class="${d<S.day?'past':pick.has(d)?'pick':d===S.day?'now':d<=last?'grow':''}"></i>`).join('')}</span>`}
// which of the four seasons something belongs to
export const seasons=L=>`<span class="four" aria-hidden="true">${SEASONS.map((n,i)=>`<i class="s${i}${L.includes(i)?' y':''}">${n.slice(0,2)}</i>`).join('')}</span>`;

// ================= a lantern that fills with light =================
export function lamp(v,lit){const y=62-38*v;return`<svg class="lamp${lit?' lit':''}" viewBox="0 0 56 76" aria-hidden="true"><path d="M20 13a8 8 0 0 1 16 0" class="w"/><path d="M12 22 20 13h16l8 9z" class="m"/><path d="M13 24h30l-3 38H16z" class="g"/>${lit||v>0?`<path d="M${(13+(y-24)/38*3).toFixed(1)} ${y.toFixed(1)}H${(43-(y-24)/38*3).toFixed(1)}L40 62H16z" class="f"/>`:''}${lit?'<path d="M28 33c5 7 7 10 7 15a7 7 0 0 1-14 0c0-5 2-8 7-15Z" class="h"/>':''}<path d="M23 24v38M33 24v38" class="b"/><path d="M14 62h28v7H14z" class="m"/></svg>`}

// ================= a sprig: one leaf for each step of a friendship =================
const LEAF=[[16,15,-34],[26,13,30],[38,11,-34],[49,10,30],[61,8,-8]];
export const sprig=n=>`<svg class="sprig" viewBox="0 0 78 24" role="img" aria-label="${n} of 5 leaves"><path d="M2 18C22 17 42 12 62 8" class="st"/>${LEAF.map(([x,y,a],i)=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0C4-7 11-7 15 0 11 6 4 6 0 0Z" class="${i<n?'y':''}"/>`).join('')}</svg>`;

// ================= the round window of the Long Light =================
export const lens=P=>`<svg class="lens" viewBox="-104 -104 208 208" role="img" aria-label="${P.filter(Boolean).length} of 12 panes whole">${range(12).map(i=>{const a=(i-1)*Math.PI/6-Math.PI/2,b=a+Math.PI/6,p=(r,t)=>`${(Math.cos(t)*r).toFixed(1)} ${(Math.sin(t)*r).toFixed(1)}`,on=P[i-1];return`<path class="${on?'y':''}" d="M${p(30,a)}L${p(94,a)}A94 94 0 0 1 ${p(94,b)}L${p(30,b)}A30 30 0 0 0 ${p(30,a)}Z"/>${on?'':`<path class="k" d="M${p(44,a+.12)}L${p(62,a+.3)}L${p(58,a+.36)}L${p(86,b-.1)}"/>`}`}).join('')}<circle r="30" class="${P.every(Boolean)?'y':''}"/></svg>`;

// ================= the line, while something is on it =================
// d: how far out the fish still is, 0 to 1. t: how tight the line is, 0 to 1. run: it is pulling away
export function line(svg,d,t,run,time){const fx=62+d*226,fy=74+(run?Math.sin(time*18)*3:Math.sin(time*3)*1.5),bend=8+t*26,tx=48+bend*.5,ty=16+bend,sag=(1-t)*34;svg.children[1].setAttribute('d',`M14 62Q${24+bend*.2} ${22+bend*.3} ${tx} ${ty}`);
  const L=svg.children[2];L.setAttribute('d',`M${tx} ${ty}Q${(tx+fx)/2} ${(ty+fy)/2+sag} ${fx} ${fy}`);L.setAttribute('class','ln'+(t>.75?' hot':t>.5?' warm':''));svg.children[3].setAttribute('transform',`translate(${fx} ${fy}) scale(${run?1:-1} 1)`)}
export const lineSvg='<svg id="fline" viewBox="0 0 320 104" aria-hidden="true"><path class="sea" d="M40 62q10-5 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0v42H40z"/><path class="rod"/><path class="ln"/><path class="fi" d="M0 0c6-9 20-10 28-1l9-7c-2 5-2 11 0 16l-9-7C20 10 6 9 0 0Z"/><path class="bank" d="M0 60h34c6 4 8 10 7 18l5 26H0z"/></svg>';
