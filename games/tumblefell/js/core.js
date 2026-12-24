/* ---------- Tumblefell: the rules of balance. No graphics in this file. ----------
   Everyone who fights is a stack of stones with a heart on top. A stone that runs out of cracks is
   knocked out and the ones above drop. If a stone lands on one that is lighter by 2 or more, it topples,
   and everything above goes with it. */
const TF = (() => {
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/* w weight, t toughness, sk skill the hero gains by wearing it */
const MATS = {
  granite:{ n:'Granite', w:4, t:4, sk:'slam', c:0x9a9490 }, slate:{ n:'Slate', w:2, t:3, sk:'skim', c:0x59687a }, flint:{ n:'Flint', w:3, t:3, sk:'spark', c:0x3a3532 },
  chalk:{ n:'Chalk', w:1, t:2, sk:'mend', c:0xece9df }, pumice:{ n:'Pumice', w:1, t:2, sk:'leap', c:0xb9a596 }, amber:{ n:'Amber', w:2, t:3, sk:'hold', c:0xe8941a },
  rime:{ n:'Rime', w:3, t:2, sk:'slip', c:0xa9dcf0 }, iron:{ n:'Iron', w:5, t:5, sk:'anvil', c:0x7a4a38 }, geode:{ n:'Geode', w:3, t:3, sk:'shatter', c:0x8f63c9 },
  mud:{ n:'Mudstone', w:2, t:2, c:0x7d6750 }, lime:{ n:'Limestone', w:3, t:3, c:0xc9bfa4 }, basalt:{ n:'Basalt', w:4, t:4, c:0x44484c }, drift:{ n:'Driftwood', w:1, t:2, c:0x9c8468 }, quartz:{ n:'Quartz', w:3, t:3, c:0xe9d8d6 }, moss:{ n:'Mosstone', w:2, t:3, c:0x5d7a3c } };
/* aim: low = bottom stone, top = top stone, any = your choice, all, self. cd = turns the stone rests afterwards */
const SKILLS = {
  nudge:{ n:'Nudge', aim:'any', d:2, cd:0, q:'swing', say:'A plain shove at any one stone.' },
  slam:{ n:'Slam', aim:'low', d:3, cd:1, q:'swing', say:'A heavy blow at the bottom stone.' },
  skim:{ n:'Skim', aim:'top', d:2, cd:1, q:'beat', multi:3, say:'Skips across the top stone of up to three foes.' },
  spark:{ n:'Spark', aim:'any', d:2, cd:2, q:'swing', burn:2, say:'Hits any stone, and it goes on cracking for two turns.' },
  mend:{ n:'Mend', aim:'self', d:0, cd:2, q:'hold', say:'Seals cracks and puts two fallen stones back.' },
  leap:{ n:'Leap', aim:'top', d:3, cd:1, q:'swing', dodge:1, say:'Lands on the top stone. Low blows miss you next round.' },
  hold:{ n:'Hold', aim:'any', d:1, cd:3, q:'hold', stun:1, say:'Sticks a foe fast. It loses its next turn.' },
  slip:{ n:'Slip', aim:'any', d:1, cd:2, q:'beat', slip:2, say:'Ices a stack. For two turns it topples if anything heavier rests on lighter.' },
  anvil:{ n:'Anvil', aim:'low', d:6, cd:3, q:'hold', say:'The heaviest blow there is, at the bottom stone.' },
  shatter:{ n:'Shatter', aim:'all', d:1, cd:2, q:'beat', say:'Cracks every stone in one foe.' } };
const FRIENDS = {
  wrack:{ n:'Wrack', hp:10, sk:['peck','lift'], field:'Glide' }, fenny:{ n:'Fenny', hp:12, sk:['gulp','soak'], field:'Sprout' },
  quern:{ n:'Quern', hp:16, sk:['roll','shell'], field:'Roll' }, dunstan:{ n:'Dunstan', hp:14, sk:['toll','hum'], field:'Ring' } };
const FSK = {
  peck:{ n:'Peck', aim:'any', d:2, q:'swing', say:'A quick jab at any stone.' }, lift:{ n:'Lift', aim:'swap', d:0, cd:1, q:'hold', say:'Swaps a stone with the one above it.' },
  gulp:{ n:'Gulp', aim:'top', d:2, q:'swing', say:'Hits the top stone, and swallows it whole if it weighs 2 or less.' }, soak:{ n:'Soak', aim:'any', d:0, cd:1, w:2, q:'hold', say:'Waterlogs a stone. It weighs 2 more.' },
  roll:{ n:'Roll', aim:'low', d:3, multi:2, q:'swing', say:'Bowls through the bottom stones of two foes.' }, shell:{ n:'Shell', aim:'self', d:0, cd:2, shield:3, q:'hold', say:'Shields you from the next three points of damage.' },
  toll:{ n:'Toll', aim:'every', d:1, q:'beat', say:'Rings through the top stone of every foe.' }, hum:{ n:'Hum', aim:'any', d:'count', cd:2, q:'hold', say:'Shakes one stone. The taller the stack, the harder it hits.' } };
const ITEMS = {
  broth:{ n:'Silt broth', say:'Puts three fallen stones back on.', cost:12, back:3 }, resin:{ n:'Pine resin', say:'Seals every crack you have.', cost:15, seal:99 },
  tea:{ n:'Peat tea', say:'Wakes every resting stone, and your friend feels better too.', cost:14, wake:1, heal:8 }, thunder:{ n:'Thunder egg', say:'Two damage to the top stone of every foe.', cost:18, boom:2 },
  cordial:{ n:'Heart cordial', say:'Gives back your whole heart, and three stones.', cost:30, heart:9, back:3 } };

/* ----- stacks ----- */
const mk = (mat, plus = 0) => ({ mat, w:MATS[mat].w, t:MATS[mat].t + plus, max:MATS[mat].t + plus });
const limit = u => u.slip > 0 ? 1 : 2;
const stable = (st, lim = 2) => { for (let i = 1; i < st.length; i++) if (st[i].w - st[i-1].w >= lim) return i; return 0; };
function settle(u, out) {                              // drop whatever can no longer stay up
  const i = stable(u.st, limit(u)); if (!i) return 0;
  const gone = u.st.splice(i); gone.forEach(s => { s.fell = true; }); if (u.hero) u.down.push(...gone); out.push({ e:'topple', u, i, n:gone.length, gone }); return gone.length;
}
function strike(u, i, d, out) {
  const s = u.st[i];
  if (!s) { if (u.hero && !u.st.length) { u.heart = Math.max(0, u.heart - Math.max(1, d)); out.push({ e:'heart', u, d }); } return 0; }
  if (u.shield > 0) { const a = Math.min(u.shield, d); u.shield -= a; d -= a; out.push({ e:'shield', u, a }); if (!d) return 0; }
  s.t -= d; out.push({ e:'hit', u, i, d, s });
  if (s.t > 0) return 0;
  s.t = 0; u.st.splice(i, 1); if (u.hero) u.down.push(s); out.push({ e:'knock', u, i, s }); return 1 + settle(u, out);
}
const dead = u => u.hero ? u.heart <= 0 : !u.st.length && !(u.def?.ph && u.phase < u.def.ph.length);   // keepers pull themselves together again

class Battle {
  /* hero:{stones:[{mat,plus}],heart,power}, friend:{id,hp,max,power}, foes:[{def,plus,atk}] */
  constructor(o) {
    this.r = rng(o.seed || 1); this.items = o.items || {}; this.turn = 0; this.boss = o.foes.some(f => f.def.boss);
    this.hero = { hero:true, name:'Shingle', st:o.hero.stones.map(s => ({ ...mk(s.mat, (s.plus||0) + (o.hero.tough||0)), cd:0 })), down:[], heart:o.hero.heart, maxHeart:o.hero.maxHeart || 3, power:o.hero.power || 0, shield:0, slip:0, dodge:0 };
    this.friend = o.friend ? { ...o.friend, cds:{}, name:FRIENDS[o.friend.id].n } : null;
    this.foes = o.foes.map(f => ({ def:f.def, name:f.def.n, st:f.def.st.map(m => mk(m, f.plus||0)), atk:f.atk||0, plus:(f.plus||0) + (f.def.boss ? 1 : 0), slip:0, stun:0, shield:0, n:0, phase:0 }));
    this.foes.forEach(f => f.st.forEach(s => { if (f.def.boss) { s.t++; s.max++; } }));
    this.first = o.first || 0;
  }
  rise(out) { for (const f of this.foes) if (!f.st.length && !dead(f)) { f.st = f.def.ph[f.phase++].map(m => mk(m, f.plus)); f.slip = f.stun = 0; out.push({ e:'rise', u:f }); } return out; }
  surge() { return Math.floor(Math.max(0, this.turn - 6) / 3); }        // long fights build momentum
  alive() { return this.foes.filter(f => !dead(f)); }
  over() { return dead(this.hero) ? 'lost' : !this.alive().length ? 'won' : null; }
  skillsOf() { const seen = {}, a = [{ id:'nudge', s:SKILLS.nudge, src:null, ready:true }]; for (const s of this.hero.st) { const id = MATS[s.mat].sk; if (!id) continue; if (seen[id]) { if (!s.cd) { seen[id].ready = true; seen[id].src = s; } continue; } a.push(seen[id] = { id, s:SKILLS[id], src:s, ready:!s.cd, cd:s.cd }); } return a; }
  friendSkills() { return this.friend && this.friend.hp > 0 ? FRIENDS[this.friend.id].sk.map(id => ({ id, s:FSK[id], ready:!this.friend.cds[id], cd:this.friend.cds[id]||0 })) : []; }
  /* what would happen, for the hint beside a target */
  preview(sk, f, i, by) { const g = JSON.parse(JSON.stringify({ st:f.st, slip:f.slip, shield:f.shield })), out = []; this.apply(sk, g, i, by, 1, out, true); const n = f.st.length - g.st.length, t = out.filter(o => o.e === 'topple').reduce((a, b) => a + b.n, 0); return { out:n, topple:t, dead:!g.st.length, left:g.st[i] && g.st.length === f.st.length ? g.st[i].t : null, d:out.filter(o => o.e === 'hit').reduce((a, b) => a + b.d, 0) }; }
  dmg(sk, by, q, f) { const b = sk.d === 'count' ? 1 + Math.ceil(f.st.length / 2) : sk.d; if (!b) return 0; const p = b + (by.power || 0) + this.surge(); return Math.max(1, q >= 2 ? Math.ceil(p * 1.5) : q >= 1 ? p : Math.floor(p * .5)); }
  apply(sk, f, i, by, q, out, dry) {
    const d = this.dmg(sk, by, q, f);
    if (sk.aim === 'low') i = 0; if (sk.aim === 'top') i = f.st.length - 1;
    if (sk.aim === 'swap') { if (f.st[i] && f.st[i+1] && q >= 1) { [f.st[i], f.st[i+1]] = [f.st[i+1], f.st[i]]; out.push({ e:'swap', u:f, i }); settle(f, out); } else out.push({ e:'miss', u:f }); return; }
    if (sk.w) { if (f.st[i]) { f.st[i].w += q >= 1 ? sk.w : 1; f.st[i].wet = true; out.push({ e:'wet', u:f, i }); settle(f, out); } return; }
    if (sk.slip && q >= 1) { f.slip = sk.slip + 1; out.push({ e:'ice', u:f }); }
    if (sk.stun && q >= 1) { if (f.def?.boss && f.held > 0) out.push({ e:'free', u:f }); else { f.stun = 1; f.held = 3; out.push({ e:'stuck', u:f }); } }
    const eat = sk === FSK.gulp && f.st[i] && f.st[i].w <= 2 && q >= 1 && !f.def?.boss;
    if (eat) { f.st[i].t = 1; }
    if (sk.aim === 'all') { for (let k = f.st.length - 1; k >= 0; k--) if (f.st[k]) { const s = f.st[k]; if (d >= s.t) { strike(f, k, d, out); } else { s.t -= d; out.push({ e:'hit', u:f, i:k, d, s }); } } settle(f, out); return; }
    if (sk.burn && f.st[i] && q >= 1) f.st[i].burn = sk.burn;
    strike(f, i, d, out); settle(f, out);
  }
  use(who, id, f, i, q) {                              // q: 0 poor, 1 good, 2 perfect
    const out = [], hero = who === 'hero', by = hero ? this.hero : this.friend, sk = hero ? SKILLS[id] : FSK[id], a = this.alive();
    if (hero) { const src = this.skillsOf().find(s => s.id === id)?.src; if (src) src.cd = sk.cd + 1; } else if (sk.cd) by.cds[id] = sk.cd + 1;
    if (sk.aim === 'self') {
      if (sk.shield) { this.hero.shield = sk.shield + (q >= 2 ? 2 : 0) + (by.power||0); out.push({ e:'ward', u:this.hero }); }
      else { this.restack(1 + (q >= 1) + (q >= 2), out); this.hero.st.forEach(s => { s.t = Math.min(s.max, s.t + 1 + q); }); out.push({ e:'mend', u:this.hero }); }
      return out;
    }
    if (sk.dodge) this.hero.dodge = 1;
    const at = a.indexOf(f), list = sk.aim === 'every' ? a : sk.multi ? a.slice(at, at + sk.multi) : [f];
    list.forEach(t => { if (t.st.length) this.apply(sk, t, t === f ? i : 0, by, q, out); }); return this.rise(out);
  }
  restack(n, out) { const h = this.hero; let k = 0; while (n-- > 0 && h.down.length) { h.down.sort((a, b) => b.w - a.w); const s = h.down.pop(); s.t = Math.max(1, Math.ceil(s.max / 2)); s.cd = Math.max(s.cd||0, 0); h.st.push(s); h.st.sort((a, b) => b.w - a.w); k++; } if (k) out.push({ e:'restack', u:h, n:k }); return k; }
  gather() { const out = []; if (!this.restack(2, out)) { this.hero.st.forEach(s => s.t = Math.min(s.max, s.t + 1)); out.push({ e:'mend', u:this.hero }); } this.hero.braced = 1; return out; }
  item(id) { const t = ITEMS[id], out = []; this.items[id]--; if (t.back) this.restack(t.back, out); if (t.seal) { this.hero.st.forEach(s => s.t = s.max); out.push({ e:'mend', u:this.hero }); } if (t.wake) this.hero.st.forEach(s => s.cd = 0); if (t.heart) { this.hero.heart = this.hero.maxHeart; out.push({ e:'mend', u:this.hero }); } if (t.heal && this.friend) { this.friend.hp = Math.min(this.friend.max, this.friend.hp + t.heal); out.push({ e:'mend', u:this.friend }); } if (t.boom) for (const f of this.alive()) { strike(f, f.st.length - 1, t.boom + (this.hero.power>>1), out); settle(f, out); } return this.rise(out); }
  begin(who) {                                         // cooldowns tick when the hero's turn comes round
    if (who === 'hero') { this.turn++; this.hero.st.concat(this.hero.down).forEach(s => { if (s.cd > 0) s.cd--; }); this.hero.braced = 0; } else if (this.friend) for (const k in this.friend.cds) if (this.friend.cds[k] > 0) this.friend.cds[k]--;
  }
  plan(f) {                                            // what a foe will do next
    if (f.stun > 0) { f.stun--; return { skip:true }; }
    const m = f.def.mv; let k = m[Math.floor(this.r() * m.length)]; if (f.def.boss && f.n % 3 === 2 && f.def.big) k = f.def.big; f.n++;
    const toFriend = this.friend && this.friend.hp > 0 && !k.both && this.r() < .28; return { m:k, toFriend, d:k.d + f.atk + Math.floor(Math.max(0, this.turn - 14) / 4) };
  }
  defend(f, pl, q) {                                   // q: 0 not braced, 1 braced, 2 perfect
    const out = [], h = this.hero, m = pl.m; let d = pl.d;
    if (pl.toFriend || m.both) { const fd = Math.max(0, d - (q ? q : 0)); if (this.friend && this.friend.hp > 0) { this.friend.hp = Math.max(0, this.friend.hp - fd); out.push({ e:'ally', u:this.friend, d:fd }); if (!this.friend.hp) out.push({ e:'faint', u:this.friend }); } if (!m.both) return out; }
    if (h.dodge && m.h === 'low') { h.dodge = 0; out.push({ e:'dodge', u:h }); return out; }
    d = Math.max(0, d - (q >= 2 ? 2 : q) - (h.braced ? 1 : 0));
    if (!d) { out.push({ e:'block', u:h }); } else { strike(h, m.h === 'low' ? 0 : h.st.length - 1, d, out); settle(h, out); }
    if (q >= 2 && !dead(f)) { out.push({ e:'counter', u:f }); strike(f, f.st.length - 1, 1, out); settle(f, out); }
    return this.rise(out);
  }
  after(f) {                                           // burning, thawing, boss tricks
    const out = []; for (let i = f.st.length - 1; i >= 0; i--) { const s = f.st[i]; if (s && s.burn > 0) { s.burn--; strike(f, i, 1, out); } } settle(f, out);
    if (f.slip > 0) f.slip--; if (f.held > 0) f.held--;
    if (!dead(f) && f.def.regrow && (f.grown||0) < 5 && f.n % f.def.regrow.every === 0 && f.st.length < f.def.st.length) { const m = f.def.regrow.mat; const s = mk(m, f.plus); if (s.w - f.st[f.st.length-1].w < 2) { f.st.push(s); f.grown = (f.grown||0) + 1; out.push({ e:'grow', u:f }); } }
    return this.rise(out);
  }
}
/* ----- a bot that fights sensibly: used for Auto and for testing ----- */
function bot(b, who, skill = 1) {
  const list = who === 'hero' ? b.skillsOf() : b.friendSkills(), h = b.hero; let best = null;
  if (who === 'hero') {
    const lost = h.down.length, body = h.st.length + lost;
    if (h.st.length <= Math.max(1, body * .34) && lost) { const m = list.find(l => l.id === 'mend' && l.ready); if (m) return { id:'mend' }; if (b.items.cordial > 0 && h.heart < 2) return { item:'cordial' }; if (b.items.broth > 0) return { item:'broth' }; if (b.lastG !== b.turn - 1) { b.lastG = b.turn; return { gather:true }; } }
  }
  for (const l of list) { if (!l.ready) continue;
    if (l.s.aim === 'self') { if (l.id === 'shell' && h.shield <= 0) { const v = 3.1; if (!best || v > best.v) best = { id:l.id, v, f:b.alive()[0], i:0 }; } continue; }
    for (const f of b.alive()) { const n = f.st.length, from = l.s.aim === 'any' || l.s.aim === 'swap' ? 0 : l.s.aim === 'low' ? 0 : n-1, to = l.s.aim === 'any' ? n-1 : l.s.aim === 'swap' ? n-2 : from;
      for (let i = from; i <= to; i++) { const p = b.preview(l.s, f, i, who === 'hero' ? h : b.friend); let v = p.out * 3 + p.d * .8 + (p.dead ? 5 : 0) + (l.s.stun && !f.held ? 2.5 : 0) - (l.s.cd||0) * .4 - f.st.length * .12; if (l.s.multi) v *= Math.min(l.s.multi, b.alive().length) * .8; if (l.s.aim === 'every') v *= b.alive().length * .8; v += b.r() * .2; if (!best || v > best.v) best = { id:l.id, f, i, v }; } } }
  return best;
}
return { rng, dead, MATS, SKILLS, FRIENDS, FSK, ITEMS, Battle, bot, mk, stable };
})();
if (typeof module !== 'undefined') module.exports = TF;
