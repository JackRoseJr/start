'use strict';
/* The wider world: eighty-three more kinds of foe and sixty-two more animals.
   Each foe borrows its strength from one of the first nineteen, so every level stays as hard as it was;
   what changes is who you meet, what they do to you and what they have to say about it. */
const KINDSIZE = {}, KINSHADOW = {}, KIN = [], ZOO = {};
{
  /* picture | name | casts a shadow like | as strong as | first and last level | blow | trick, what it does, its colour | thinking | when talked down */
  const B = `
angry-kettle|Angry kettle|urn|mouse|2|13|Lid clang|Scald|burn|#ffffff|about boiling over.|Somebody finally took me off the heat.
candle-imp|Candle imp|notice|wasp|3|15|Wick poke|Hot wax|burn|#ffd98a|that it is not getting any taller.|Blow gently, please. There. Goodnight.
cracked-bell|Cracked bell|urn|tollhog|3|17|Swing|Flat note|doze|#ffd45a|slightly out of tune.|I was cast for weddings, you know.
grim-tome|Grim tome|notice|usher|15|34|Slam shut|Footnote|ink|#6a2f8a|on page 394.|You want the children's section. So do I.
late-clock|Late clock|notice|usher|16|36|Minute hand|Snooze|doze|#fff2b0|that it is already Thursday.|I have never once been thanked for being right.
sulky-toadstool|Sulky toadstool|urn|mouse|5|16|Cap butt|Spores|doze|#ffb0a0|damp thoughts.|It was my patch first, but all right.
moonshroom|Moonshroom|urn|ghosty|12|31|Cap butt|Moon dust|doze|#9affea|of a different, better moon.|You may walk here. Softly.
sour-pumpkin|Sour pumpkin|urn|mouse|3|14|Stalk swing|Pips|weak|#ffb84a|about pie, with horror.|So you are not a cook. Wonderful.
prickle-pete|Prickly brute|urn|sandimp|14|30|Prickle hug|Needles|burn|#8ad05a|that nobody ever hugs back.|Mind the arms. No, the other arms.
crystal-lump|Crystal lump|slag|crab|14|33|Shard bash|Glint|daze|#8ae8ff|clearly.|You are the first to say I sparkle.
snow-bully|Snow bully|urn|tollhog|15|35|Broom sweep|Snowball|weak|#e8f4ff|about spring. It does not like spring.|Not the scarf. Take anything but the scarf.
stray-boot|Stray boot|urn|mouse|1|11|Stamp|Mud flick|ink|#8a5a34|of its other half.|If you see a left one, tell it I waited.
chipped-teacup|Chipped teacup|urn|mouse|1|12|Saucer spin|Cold tea|weak|#a8602a|that you hold the handle wrong.|Two sugars and we say no more about it.
rolling-barrel|Rolling barrel|urn|crab|5|22|Roll over|Bung pop|weak|#c98d57|round and round and round.|I thought this was downhill. Sorry.
spilt-inkpot|Spilt inkpot|blot|blot|5|21|Splosh|Ink spit|ink|#3a4aa8|in cursive.|Dab, do not rub. Thank you.
pinecone-brute|Pinecone brute|urn|snail|4|17|Scale scrape|Seed shot|weak|#a87038|that it will be a tree one day.|Plant me somewhere with a view.
acorn-guard|Acorn guard|urn|tollhog|4|18|Spear poke|Cap throw|daze|#d89a4a|of oaks it has never met.|At ease, then. My arm was tired.
ghost-lantern|Ghost lantern|urn|ghosty|18|34|Cold swing|Pale light|daze|#8affc0|of a road that is not there now.|Follow me out. I know the way out.
war-drum|War drum|urn|tollhog|8|25|Drumstick|Roll|weak|#ffc83a|boom. Boom. Boom.|I would rather do weddings.
jam-jar|Sticky jar|urn|crab|6|20|Lid pop|Jam|weak|#ff5f8a|that it is best before last June.|Just take some toast and go.
biting-chest|Biting chest|slag|crab|11|33|Chomp|Coin spit|weak|#ffc83a|about your fingers.|Nobody ever asks what I would like in me.
hungry-post-box|Hungry post box|slag|usher|17|37|Slot snap|Dead letters|ink|#c8202f|that your letter looked delicious.|Registered post? Oh. Oh, I am so sorry.
cross-broom|Cross broom|notice|mouse|1|10|Swat|Dust up|daze|#e8c060|that you brought that mud in with you.|Wipe your feet, that is all I ever asked.
blown-umbrella|Blown umbrella|ghosty|wasp|7|24|Spin|Drip|weak|#8ab0ff|that it is about to rain.|Take me with you. It will rain.
stale-cake|Stale cake|urn|mouse|6|21|Tier drop|Icing|weak|#ff8fb0|that nobody sang.|Make a wish. Go on. I waited all year.
fizzing-bomb|Fizzing bomb|urn|slag|16|35|Headbutt|Sparks|burn|#ffc83a|quickly.|Have you got any scissors? No? Pity.
thunder-puff|Thunder puff|ghosty|wasp|9|32|Rumble|Bolt|daze|#ffe23a|about picnics, and ruining them.|I only wanted to be a sheep.
mossy-golem|Mossy golem|slag|snail|9|26|Stone fist|Boulder|weak|#b0acc0|one thought. It is nearly finished.|Sit. Rest. I make a good bench.
ice-golem|Ice golem|slag|crab|17|36|Frost fist|Icicle|weak|#a8ecff|slowly, and with clean edges.|You are warm. Stand a little further off.
coal-golem|Coal golem|slag|slag|27|37|Coal fist|Clinker|burn|#ff7a1f|of the fire it came from.|Keep a piece of me. For winter.
marmalade-blob|Marmalade blob|blot|mouse|2|13|Flop|Peel|weak|#ffb03a|about toast.|Bitter? Me? A little.
mint-blob|Mint blob|blot|snail|7|22|Flop|Cool breath|doze|#8affd0|freshly.|After dinner, then.
king-blob|King blob|blot|hedger|24|37|Royal flop|Decree|stamp|#c08aff|that you have not bowed.|We grant you leave to leave.
bad-penny|Bad penny|notice|usher|10|30|Edge roll|Short change|weak|#ffc83a|that it always turns up.|You will see me again. Everybody does.
loaded-die|Loaded die|slag|usher|14|33|Tumble|Snake eyes|daze|#d8202f|six. It is always thinking six.|Double or nothing? No? Wise.
hedge-wolf|Hedge wolf|mouse|sandimp|8|26|Bite|Howl|weak|#c8d0e8|that you smell of sandwiches.|Scratch behind the ear. The other ear. Yes.
frost-wolf|Frost wolf|mouse|hedger|20|36|Cold bite|Frost breath|weak|#a8ecff|of the first snow.|The pack will hear you were polite.
bramble-boar|Bramble boar|mouse|snail|7|23|Tusk charge|Mud kick|ink|#8a6450|straight ahead.|I was not charging. I was arriving.
grumble-bear|Grumble bear|mouse|crab|11|31|Big paw|Roar|weak|#e0b484|that it was asleep.|Shut the door on your way out.
ember-tiger|Ember tiger|mouse|slag|26|37|Claw|Fire breath|burn|#ff8a2a|that you should not stand upwind.|Well met, small brave thing.
battering-ram|Battering ram|mouse|snail|13|30|Ram|Bleat|daze|#fff4e2|of doors.|Is it open? You might have said.
scree-lizard|Scree lizard|mouse|sandimp|14|31|Tail whip|Hot gravel|burn|#d87a3a|about flat warm rocks.|You were standing on my sunbeam.
boulder-back|Boulder back|snail|crab|9|29|Shell shove|Rockfall|weak|#a09cb0|that hurry is for hares.|I shall move. Come back in spring.
night-panther|Night panther|mouse|ghosty|21|36|Shadow pounce|Dark eyes|daze|#8affc0|from behind you.|You looked right at me. Nobody does that.
rat-king|Ragged rat|mouse|usher|6|24|Gnaw|Cheese fumes|weak|#ffe08a|that the crown is real.|Your cheese is accepted as tax.
swamp-toadling|Swamp snapper|mouse|crab|9|27|Snap|Bog water|weak|#5a9a68|very patiently.|I had you down as a log.
cinder-hound|Cinder hound|mouse|slag|25|37|Hot bite|Ember bark|burn|#ff8a2a|about sticks. They never last.|Good dog? Me? GOOD DOG.
dune-scorpion|Dune scorpion|crab|sandwasp|15|32|Pincer|Tail sting|weak|#ffd23a|that you have come to its bit of sand.|Fine. But I am keeping the rock.
ink-scorpion|Ink scorpion|crab|inkgrub|29|37|Pincer|Black sting|ink|#3a3f8a|in the small print.|Struck from the record, then.
armour-beetle|Armour beetle|crab|snail|10|28|Horn toss|Shell flash|daze|#c8d0e0|polished thoughts.|You fought fair. I shall tell the others.
sentry-ant|Sentry ant|crab|mouse|4|20|Bite|Formic mist|burn|#ffb03a|what the other ants are thinking.|I shall have to ask the other ants. They say yes.
plague-fly|Pester fly|wasp|wasp|8|27|Buzz by|Tickle|daze|#8ad0a8|bzz. Bzz? Bzz.|Was I being annoying? I never know.
ember-moth|Lamp-mad beetle|wasp|lampy|26|36|Dive|Tail glow|daze|#ffb02a|LIGHT. LIGHT. LIGHT.|Is that a lamp? Is that a LAMP?
web-spinner|Web spinner|crab|usher|12|34|Fang|Web|stamp|#e8d8ff|that you will not feel a thing.|I mostly knit, to be honest.
hedge-bandit|Hedge bandit|usher|tollhog|3|16|Quick cut|Dirt in the eye|daze|#c8a070|that your bag looks heavy.|My mum would like you.
rope-pirate|Rope-end pirate|usher|crab2|22|33|Cutlass|Salt spray|daze|#a0e8f0|about treasure, and seasickness.|I get sick in the bath, truth be told.
marsh-goblin|Marsh goblin|usher|mouse|6|19|Club|Swamp gas|doze|#a8d060|that it has a very good hiding place.|You can come and see my den. It is damp.
bog-witch|Bog witch|usher|ghosty|12|32|Wand jab|Hex|doze|#8affa0|of a word that rhymes with toad.|I was only ever going to turn you into a duck.
rust-knight|Rust knight|usher|crab|17|34|Long sword|Squeal|weak|#c8d0e0|of oil.|At last. I yield. Mind the knees.
dust-raider|Dust raider|usher|sandwasp|26|33|Curved sword|Sand veil|daze|#e8c890|about water, all day long.|Drink first. Fight after. Or not at all.
parcel-thief|Parcel thief|usher|usher|10|28|Cosh|Sack throw|daze|#c98d57|that this parcel is addressed to him. Probably.|All right. Here is yours back.
tunnel-miner|Sooty miner|usher|sandimp|14|24|Pickaxe|Black powder|burn|#6a6070|about the big one, just a bit deeper.|Canary says you are all right.
turnip-scarecrow|Turnip scarecrow|usher|snapper|10|23|Hook|Crow call|weak|#c8a050|that Low got all the good jobs.|You know Low? Tell him the field is quiet.
storm-wizard|Storm conjurer|usher|hedger|23|37|Staff|Lightning|daze|#ffe23a|in a language made of weather.|Clear skies, courier.
matinee-usher|Matinee usher|usher|usher|18|27|Torch jab|Spotlight|daze|#f4e4ff|that you missed the first half.|Two on the aisle, on the house.
thorn-snail|Thorn snail|snail|snail|10|27|Slow shove|Rose slime|weak|#ff8ab0|the same thought as yesterday, but pink.|I will consider it by Friday.
golden-swan|Gilded swan|snapper|hedger|28|36|Beak|Gold leaf|daze|#ffe88a|that it is worth a great deal.|Do not polish me. I like the green bits.
frostbush|Frostbush|snapper|hedger|21|36|Cold peck|Hoar frost|weak|#c8f0ff|about the big freeze.|Water me. Warm water. Lovely.
embers-lamp|Scorched lamp|lampy|lampy|30|37|Shade slam|Flare|burn|#ff8a2a|too brightly.|Somebody turn me down. Thank you.
golden-ticket|Golden ticket|notice|notice|29|37|Letter opener|Terms apply|stamp|#ffd45a|that you may already have won.|One free wish. No refunds.
rust-crab|Barnacle crab|crab|crab|7|28|Pinch|Brine|weak|#8ae8d0|sideways, but greener.|I shall take that sitting down.
lava-crab|Lava crab|crab|slag|27|37|Hot pinch|Bubble|burn|#ff8a2a|sideways, and on fire.|Nice cool shoes you have.
spice-jar|Spice jar|urn|urn|26|35|Lid bash|Hot pepper|burn|#ff8a5a|that everything needs more of it.|A pinch. No more than a pinch.
royal-stamp|Royal stamp|ministamp|ministamp|33|37|Thump|Royal seal|stamp|#b88af0|thump, but in velvet.|By appointment. Off you go.
moss-mouse|Moss mouse|mouse|mouse|2|15|Nip|Seed spit|weak|#8ac84a|about cheese, and rain.|I am nearly a hedge. Did you notice?
rubric-crawler|Red-ink crawler|mouse|inkgrub|32|37|Scribble|See me|ink|#c83a7a|see me after class.|Nine out of ten. Good effort.
gilt-bailiff|Gilt bailiff|blot|blot|20|36|Splat|Gold ink|ink|#ffc83a|of interest, compounded.|Paid in full. Do not tell the others.
frost-wasp|Frost wasp|wasp|sandwasp|19|36|Cold sting|Ice dive|weak|#a8e4ff|coldly.|I am still angry. Just more slowly.
jade-wasp|Jade wasp|wasp|wasp|6|24|Sting|Pollen puff|doze|#5ae0c8|that green suits it.|Fine. FINE. Bye.
frost-imp|Frost imp|slag|sandimp|19|36|Cold scratch|Hail|weak|#a8e4ff|brr.|Your breath is lovely and warm.
bog-imp|Bog imp|slag|mouse|9|26|Muddy fist|Marsh fire|burn|#c8e84a|bubbles.|I will be in the reeds if you want me.
toll-baron|Toll baron|tollhog|usher|19|35|Sign swing|New charges|weak|#b88af0|that you owe four hundred coins.|I waive the fee. This once.
shouted-thing|Shouted thing|ghosty|ghosty|24|37|Hot hand|Outburst|burn|#ff8a5a|THE THING IT NEVER GOT TO SAY.|...oh. That feels a lot better.`.trim().split('\n');
  const SMALL = { 'dune-scorpion': .5, 'ink-scorpion': .5, 'armour-beetle': .54, 'sentry-ant': .46, 'plague-fly': .42, 'ember-moth': .46, 'web-spinner': .54, 'mossy-golem': .68, 'ice-golem': .68, 'coal-golem': .68, 'thunder-puff': .54, 'marmalade-blob': .52, 'mint-blob': .52, 'king-blob': .66, 'hedge-wolf': .56, 'grumble-bear': .66, 'battering-ram': .6, 'rat-king': .5, 'candle-imp': .56, 'chipped-teacup': .54, 'blown-umbrella': .56, 'royal-stamp': .5, 'spice-jar': .52, 'frost-imp': .52, 'bog-imp': .52, 'golden-swan': .58, frostbush: .62, 'golden-ticket': .55, 'shouted-thing': .54, 'toll-baron': .6 };
  const F0 = typeof CAST_FRAMES !== 'undefined' ? CAST_FRAMES : {}, FLY = /wasp|fly|moth|umbrella|puff|shouted/, SPARK = /golem|chest|knight|crystal|kettle|bell|penny/, NOTE = /lantern|shroom|witch|panther|clock|drum/, DUST = /ink|bailiff|blob|tome|post-box/;
  for (const row of B) {
    const [k, n, sh, base, lo, hi, blow, trick, st, c, mind, talk] = row.split('|'), f = FOES[base], h = F0[k] && F0[k].anims.idle.f[0][3]; KINSHADOW[k] = sh; KINDSIZE[k] = SMALL[k] || .56;
    FOES[k] = { n, m: k, hits: +(f.hits * (.94 + (KIN.length * 7 % 13) / 100)).toFixed(2), dmg: f.dmg, spd: clamp(f.spd + (KIN.length * 5 % 5) - 2, 2, 17), def: f.def, y: FLY.test(k) ? .12 : 0, top: h ? clamp(h * KINDSIZE[k] / 100, .8, 2.1) : 1.5, moves: [{ n: blow, pw: 1 + (KIN.length % 3) * .06, ms: [660, 620, 760][KIN.length % 3] }, { n: trick, k: 'shot', pw: st === 'stamp' || st === 'doze' ? .55 : .78, st, c, sh: 'sio'[KIN.length % 3] }], weak: SPARK.test(k) ? { spark: 1.4 } : NOTE.test(k) ? { note: 1.4 } : DUST.test(k) ? { dust: 1.5 } : KIN.length % 4 === 0 ? { spark: 1.3 } : undefined, talk, mind, kin: 1 };
    KIN.push({ k, lo: +lo, hi: +hi });
  }
  /* who turns up where. A fixed plan of the whole round: every one of the hundred and two kinds has a place of its own
     somewhere on the way, inside the levels it belongs to, and the same call always meets the same faces. */
  let plan = null; const slotKey = (n, r, i) => n + '.' + r + '.' + i;
  Bt.plan = () => {
    if (plan) return plan; plan = {}; const S = [], load = {}, first = {};
    for (let n = 1; n < LEVELS.length; n++) (LEVELS[n] ? LEVELS[n].rooms : []).forEach((rm, r) => { let l = []; try { l = rm.ents ? rm.ents() : []; } catch (e) { } let i = 0; for (const e of l) if (e && e.t === 'foe' && plain(e)) { const ids = e.g.split(' '); plan[slotKey(n, r, i)] = ids; ids.forEach((k, j) => { if (FOES[k] && !FOES[k].boss && k !== 'crew') S.push({ n, k, ids, j, keep: n === 1 && r < 2 && i === 0 }); }); i++; } });
    for (const s of S) if (!first[s.k]) { first[s.k] = 1; s.keep = true; } // one of each of the first nineteen stays put
    const free = S.filter(s => !s.keep), used = {}, take = (s, k) => { s.ids[s.j] = k; s.done = 1; load[s.n] = (load[s.n] || 0) + 1; used[k] = (used[k] || 0) + 1; };
    for (const q of [...KIN].sort((a, b) => a.hi - a.lo - b.hi + b.lo || a.lo - b.lo)) { const l = free.filter(s => !s.done && s.n >= q.lo && s.n <= q.hi).sort((a, b) => (load[a.n] || 0) - (load[b.n] || 0) || a.n - b.n); if (l.length) take(l[0], q.k); else { const s = S.filter(s => s.n >= q.lo && s.n <= q.hi).sort((a, b) => a.ids.length - b.ids.length)[0]; if (s) { s.ids.push(q.k); used[q.k] = 1; } } }
    free.forEach((s, i) => { if (s.done || i % 4 === 0) return; const l = KIN.filter(q => s.n >= q.lo && s.n <= q.hi && !s.ids.includes(q.k)).sort((a, b) => (used[a.k] || 0) - (used[b.k] || 0) || (a.lo * 7 + i) % 11 - (b.lo * 7 + i) % 11); if (l.length) take(s, l[0].k); });
    for (const k in plan) plan[k] = plan[k].join(' '); return plan; };
  const plain = e => !e.done && !e.id && !e.v;
  Bt.cast = (g, lv, ri, i) => Bt.plan()[slotKey(lv, ri, i)] || g;
  { const m0 = KIND.foe.make; KIND.foe.make = function (e) { if (plain(e) && !e.cast) { e.cast = 1; const rm = W.kinN && W.kinN.r === W.room ? W.kinN : W.kinN = { r: W.room, n: 0 }; e.g = Bt.cast(e.g, W.lv.n, W.ri, rm.n++); } return m0.call(this, e); }; }

  /* ---------- animals: picture | shadow | size ---------- */
  for (const q of 'fox|cat|.36,fennec|cat|.3,corgi|cat|.34,sheepdog|cat|.42,spaniel|cat|.37,hedgehog|rabbit|.26,squirrel|rabbit|.26,grey-squirrel|rabbit|.26,raccoon|cat|.35,otter|cat|.37,beaver|cat|.35,fawn|sheep|.44,stag|sheep|.6,boarlet|sheep|.46,piglet|cat|.37,spotted-pig|sheep|.5,cow|sheep|.68,highland-cow|sheep|.7,goat|sheep|.48,mountain-goat|sheep|.5,black-sheep|sheep|.58,donkey|sheep|.6,pony|sheep|.64,llama|sheep|.6,camel|sheep|.68,brown-bear|sheep|.58,polar-bear|sheep|.58,panda|sheep|.56,red-panda|cat|.37,lion|sheep|.48,tiger|sheep|.5,skunk|cat|.33,tortoise|cat|.36,gecko|frog|.28,robin|bird|.23,parrot|bird|.29,pigeon|bird|.27,goldfinch|bird|.22,magpie|bird|.28,kingfisher|bird|.25,chick|hen|.24,rooster|hen|.4,puffin|bird|.31,eagle|bird|.42,flamingo|hen|.48,swan|duck|.42,peacock|hen|.48,penguin|hen|.42,ladybird|frog|.2,stag-beetle|frog|.24,bumblebee|bfly|.2,firefly|bfly|.2,dragonfly|bfly|.24,caterpillar|frog|.22,clownfish|fish|.25,angelfish|fish|.25,pufferfish|fish|.27,octopus|frog|.36,seahorse|fish|.32,sea-turtle|cat|.44,starfish|frog|.26,seal-pup|cat|.46'.split(',')) { const [k, m, s] = q.split('|'); KINSHADOW[k] = m; KINDSIZE[k] = +s; }
  const P = (big, yard, pet, small, wet, sky, wing, swim) => ({ big, yard, pet, small, wet, sky, wing, swim }), w = s => s.split(' ');
  const farm = P(w('sheep cow goat piglet spotted-pig pony donkey llama black-sheep highland-cow sheep'), w('hen rooster chick hen peacock'), w('cat corgi sheepdog spaniel'), w('rabbit hedgehog squirrel skunk fox'), w('frog tortoise otter caterpillar'), w('bird robin pigeon goldfinch magpie'), w('butterfly bumblebee ladybird butterfly dragonfly'), w('duck swan duck')),
    wild = P(w('stag fawn brown-bear boarlet mountain-goat'), w('hen red-panda'), w('fox raccoon red-panda cat'), w('rabbit squirrel grey-squirrel hedgehog skunk raccoon beaver'), w('frog beaver otter stag-beetle tortoise'), w('robin kingfisher magpie eagle goldfinch'), w('butterfly dragonfly firefly'), w('duck otter duck')),
    coast = P(w('seal-pup sea-turtle penguin flamingo'), w('penguin puffin flamingo'), w('cat seal-pup'), w('rabbit starfish tortoise'), w('frog starfish sea-turtle tortoise'), w('gull puffin parrot kingfisher'), w('dragonfly butterfly'), w('duck sea-turtle seal-pup octopus swan')),
    sand = P(w('camel lion goat llama'), w('hen flamingo peacock'), w('fennec cat'), w('fennec tortoise gecko rabbit'), w('gecko tortoise frog'), w('eagle parrot magpie'), w('dragonfly stag-beetle butterfly'), w('duck')),
    odd = P(w('panda tiger llama polar-bear lion'), w('peacock penguin hen'), w('red-panda fennec cat'), w('red-panda rabbit hedgehog skunk'), w('gecko tortoise frog caterpillar'), w('parrot magpie robin'), w('firefly butterfly bumblebee'), w('swan duck'));
  const PLACE = { hedge: farm, village: farm, thistle: farm, topiary: farm, city: farm, dusk: farm, inside: farm, slip: wild, falls: wild, wood: wild, bramble: wild, pass: wild, kiln: wild, mine: wild, keep: wild, hive: wild, drains: wild, isle: coast, cockle: coast, cliff: coast, cave: coast, wreck: coast, dune: sand, hill: sand, temple: sand, volcano: sand }, SORT = { sheep: 'big', hen: 'yard', cat: 'pet', rabbit: 'small', frog: 'wet', bird: 'sky', bfly: 'wing', duck: 'swim' };
  ZOO.at = () => (Mode === 'map' ? null : ZOO.th || (W.room && W.room.th)) || 'hedge'; ZOO.n = 0;
  ZOO.pick = m => { const s = SORT[m]; if (!s) return m; const l = (PLACE[ZOO.at()] || odd)[s]; ZOO.n++; const k = l[(ZOO.n * 7 + (W.lv ? W.lv.n * 5 + (W.ri || 0) * 3 : 0)) % l.length]; return KINSHADOW[k] ? k : m; };
  if (!Bot && typeof CAST_FRAMES !== 'undefined') {
    const g0 = LIVE.graze, k0 = LIVE.flock, t0 = LIVE.flit, d0 = LIVE.duck;
    LIVE.graze = (o = {}) => { const m = o.m || 'sheep', k = ZOO.pick(m); return g0(k === m ? o : { ...o, m: k, v: undefined, hop: /rabbit|squirrel|frog|kanga/.test(k) }); };
    LIVE.flock = (o = {}) => { const m = o.m || 'bird', k = ZOO.pick(m === 'gull' ? 'bird' : m); return k0(k === m ? o : { ...o, m: k, v: undefined }); };
    LIVE.flit = (o = {}) => { const m = o.m || 'bfly', k = ZOO.pick(m); return t0(k === m ? o : { ...o, m: k, v: undefined }); };
    LIVE.duck = (o = {}) => { const k = ZOO.pick('duck'); if (k === 'duck') return d0(o); const r = o.r || 1.1, m = bake(k); return { o: G3(m), f(t) { const a = t * .3; m.position.set(C_(a) * r, -.06 + S_(t * 2) * .03, S_(a) * r); m.rotation.y = -a; } }; };
    /* shoals are a few good fish rather than many small ones */
    LIVE.fishes = ({ n = 9, r = 1.6, y = 1.2, h = .7 } = {}) => { const sort = w('fish clownfish angelfish pufferfish seahorse fish'), c = ZOO.n++, l = [...Array(Math.min(4, Math.ceil(n / 2)))].map((_, i) => model(sort[(c + i) % sort.length])); return { o: G3(...l), f(t) { l.forEach((o, i) => { const a = t * .5 + i * 1.5, q = r * (1 + S_(i * 3) * .2); o.position.set(C_(a) * q, y - .3 + S_(t * .9 + i) * h * .35 + (i % 3) * .2, S_(a) * q * .8); o.rotation.y = -a; }); } }; };
    const arena = Bt.arena; Bt.arena = (th, seed) => { ZOO.th = th; try { arena(th, seed); } finally { ZOO.th = null; } };
  }
}
