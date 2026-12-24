'use strict';
/* Everything that grows, swims, is dug up, cooked, made or bought. */

/* ---------- the calendar ---------- */
const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'], DAYS = 28, WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], WEEKL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/* ---------- items ----------
   IT[id] = { n: name, k: kind, p: what it sells for, d: a line about it, e: energy when eaten, img } */
const IT = {};
const item = (id, n, k, p, d = '', o = {}) => IT[id] = { id, n, k, p, d, ...o };

/* crops: id | name | seasons | days to grow | days to grow again (0 once) | seed price | sells for | how many | shape and colours | a line */
const CROPS = {};
for (const l of `
turnip|Turnip|S|4|0|20|38|1|root:#fdf2f4,#d060a8,#5aa83a|The first thing anybody ever grows. Forgiving.
potato|Potato|S|6|0|50|82|1.3|leafy:#d8a860,#5a9a3a|Digging them up is like opening post.
carrot|Carrot|S|5|0|30|54|1|root:#ff8420,#ffa040,#6ab83a|Goes in orange and comes out orange. You can trust a carrot.
lettuce|Lettuce|S|5|0|26|46|1|head:#c8f07a,#8ad04a|Mostly water and good intentions.
leek|Leek|S|7|0|40|72|1|spike:#fbfff0,#4f9a4a|A very tall onion with ideas.
pea|Sugar pea|S|8|3|60|34|1.4|vine:#8ad84a,#5aa83a|Climbs a string and keeps on giving.
cauli|Cauliflower|S|12|0|80|180|1|head:#fffaf0,#6ab04a|Slow, white and worth it.
straw|Strawberry|S|8|4|100|70|1.4|low:#ee2038,#4a9a3a|Half of these never reach the basket. Nobody says why.
tulip|Tulip|S|6|0|20|36|1|flower:tulip,#ff5a7a|Somebody in the village will like this.
tomato|Tomato|U|10|4|50|56|1.2|stake:#ee3524,#4a9a3a|Likes sun, a stick and being talked to.
corn|Sweetcorn|UA|14|4|150|58|1.3|stalk:#ffd23a,#6ab03a|Grows over your head and then whispers.
melon|Melon|U|12|0|80|245|1|gourd:#5ab84a,#a8e06a|Knock on it. If it knocks back, wait a day.
blue|Blueberry|U|13|4|80|40|3|bush:#3a5ac8,#4a8a3a|Three at a time and gone as fast.
pepper|Red pepper|U|6|3|45|42|1|stake:#e8281c,#4a9a3a|Red means go.
radish|Radish|U|6|0|40|86|1|root:#ee2f5a,#ff6a8a,#6ab83a|Small, round and cross.
sunfl|Sunflower|UA|9|0|60|96|1|tall:#ffc020,#6a3a1a|Turns to look at you if you are the brightest thing about.
wheat|Wheat|UA|4|0|10|26|1.2|grass:#f0c04a,#d8b04a|Bread, but patient.
hop|Hops|U|11|1|60|24|1|vine:#a8d85a,#5a9a3a|One every day, all summer, up a pole.
pine|Pineapple|U|14|7|200|215|1|spiky:#f0a020,#4a9a4a|Looks as though it wants a fight.
poppy|Poppy|U|7|0|50|112|1|flower:poppy,#ee3020|Bees will write home about it.
pumpkin|Pumpkin|A|13|0|100|320|1|gourd:#f08418,#ffb040|Bigger than it needs to be, and proud of it.
auberg|Aubergine|A|5|5|20|60|1|stake:#4a1f6a,#6a8a4a|Very shiny. You can do your hair in it.
grape|Grapes|A|10|3|60|78|1.2|vine:#7a3ab0,#6a9a3a|Come as a family.
yam|Yam|A|10|0|60|150|1|root:#c8602a,#e08a4a,#6a9a3a|Ugly, sweet, and very good at soup.
beet|Beetroot|A|6|0|20|98|1|root:#8a1840,#b82a5a,#8a5a3a|Your hands will be pink until Thursday.
cran|Cranberries|A|8|5|120|66|2|low:#c8143a,#5a8a3a|Float, bounce and make faces pucker.
arti|Artichoke|A|8|0|30|156|1|bush:#8ac05a,#7a9a6a|A flower in armour.
pak|Pak choi|A|4|0|50|82|1|head:#e8f8d0,#4a9a3a|Quick, crisp and gone.
aster|Aster|A|8|0|45|108|1|flower:daisy,#a06ae8|The last good colour before winter.
snowdrop|Snowdrop|W|6|0|30|70|1|flower:bell,#ffffff|Comes up through the snow without knocking.
kale|Frost kale|W|7|0|50|112|1|head:#8ad8d0,#4a9aa0|Sweeter the colder it gets. An example to us all.
icebeet|Ice radish|W|8|0|70|162|1|root:#bfeaff,#6ab8f0,#6ac8b8|Crunches like walking on a pond.
wberry|Winterberries|W|10|4|110|62|2|bush:#e8f4ff,#5a9a8a|White as the ground, which makes picking them a game.
letterl|Letterleaf|SUA|9|5|300|60|1|tall:letter,#5a8a3a|Every leaf is a sealed letter. Open one from your bag.
bellf|Bellflower|SUAW|10|3|350|150|1|flower:bell,#6a8aff|Rings by itself just before it rains.
lampl|Lamp lily|AW|10|0|320|430|1|flower:lily,#ffb84a|Bright enough to read by. Moths come from miles off.
moonsh|Moon mushroom|AW|9|4|380|190|1|shroom:#8ac8ff,#e8f0ff|Only grows while nobody is watching.
starf|Starfall|U|13|0|600|1150|1|star:#ffe04a,#5a9a4a|It came down in the Unsent Field and somebody had the sense to plant it.
`.trim().split('\n')) {
  const [id, n, ss, days, again, seed, p, many, look, d] = l.split('|'), [shape, cs] = look.split(':');
  const fl = /flower/.test(shape), odd = /letterl|bellf|lampl|moonsh|starf/.test(id);
  CROPS[id] = { id, n, ss, days: +days, again: +again, seed: +seed, p: +p, many: +many, shape, cs: cs.split(','), fl, odd };
  item(id, n, fl ? 'flower' : 'crop', +p, d, { e: fl ? 5 : Math.round(12 + p / 6) });
  const when = [...ss].map(c => SEASONS['SUAW'.indexOf(c)]).join(', ').replace(/, ([^,]*)$/, ' or $1').toLowerCase();
  item('s.' + id, n + ' seeds', 'seed', Math.round(seed / 3), `Plant in ${when}. Ready in ${days} days${+again ? `, then every ${+again === 1 ? 'day' : again + ' days'}` : ''}.`, { buy: +seed, crop: id });
}

/* fruit trees: id | name | seasons | sapling | sells for | leaf | fruit */
const TREES = {};
for (const l of `cherry|Cherry|S|1200|85|#6aa844|#d8142f|Two by two, like everybody at a wedding.
orange|Orange|U|1500|110|#4d8b45|#ff8c1a|Sunshine with a handle.
peach|Peach|U|1800|140|#78ad42|#ffa070|Be gentle. It bruises if you frown.
apple|Apple|A|1500|100|#5c9a3e|#e02a24|Keeps the doctor friendly.
plum|Plum|A|1700|120|#6a9a4a|#6a2f90|Dark, sweet and up to something.
chestnut|Chestnuts|W|2000|150|#8a7a4a|#6a2f14|Mind the coat.`.split('\n')) { const [id, n, ss, buy, p, leaf, c, d] = l.split('|'); TREES[id] = { id, n, ss, leaf, c }; item(id, n, 'fruit', +p, d, { e: 38 }); item('t.' + id, n + ' sapling', 'sapling', Math.round(buy / 4), `Grows up in 28 days, then gives fruit every day in ${ss === 'S' ? 'spring' : ss === 'U' ? 'summer' : ss === 'A' ? 'autumn' : 'winter'}. Needs a little space all round.`, { buy: +buy, tree: id }); }

/* found lying about: id | name | sells | energy | line */
for (const l of `daffodil|Daffodil|30|0|The first yellow of the year.
wildleek|Wild garlic|50|24|You will find it with your nose.
dandelion|Dandelion|36|18|Make a wish, or a salad.
morel|Morel|120|22|Looks like a sponge, costs like a watch.
rasp|Raspberry|40|26|Free, if you do not mind the thorns.
sweetpea|Sweet pea|52|0|Smells like somebody's best summer.
fiddle|Fiddlehead|76|24|A fern that has not made up its mind.
blackb|Blackberry|28|26|Purple hands, happy face.
hazel|Hazelnuts|70|30|Get there before the squirrels.
chanter|Chanterelle|130|26|The colour of a good afternoon.
redcap|Redcap|60|-30|Pretty. Do not eat it. Some people like to be given one.
snowyam|Snow yam|90|28|Under the snow, being patient.
crocus|Crocus|66|0|Purple, and early, and not sorry.
holly|Holly|74|-25|For doors, not for lunch.
frostb|Frost berries|84|32|Cold all the way through.
shell|Shell|32|0|The sea is still in there. Listen.
coral|Coral|80|0|A small tree with no idea it is not one.
seaglass|Sea glass|64|0|A broken bottle that thought about it for eighty years.
seaweed|Seaweed|20|10|Better than it looks. It would have to be.
acorn|Acorn|10|0|An oak, folded very small. Plant it.
cone|Pine cone|8|0|A pine, folded. Plant it.
heartb|Heartberry|0|999|Fills you up, and there is more room afterwards. For good.`.split('\n')) { const [id, n, p, e, d] = l.split('|'); item(id, n, 'forage', +p, d, { e: +e }); }

/* fish: id | name | sells | rings to land it | speed | where | seasons | hours | weather | how rare | line */
const FISH = {};
for (const l of `minnow|Minnow|22|2|1|river,pond|SUAW|6-26||1|Small, silver, and gone.
trout|Brook trout|68|3|1.05|river|SUA|6-19||.9|Has seen a fisherman before and was not impressed.
perch|Perch|56|3|1|river,pond|SUAW|6-26||.9|Striped, like a convict, and just as slippery.
pike|Pike|110|4|1.2|river|UW|6-26||.5|All teeth and opinions.
salmon|Salmon|96|4|1.15|river|A|6-20||.8|Going home, and not stopping for you.
bream|Moon bream|90|4|1.1|river,pond|SUAW|19-26||.7|Comes up at night to look at itself.
eel|Rain eel|125|4|1.3|river|SUA|16-26|wet|.7|Ties itself in a bow.
catfish|Storm catfish|210|5|1.35|river|SUA|6-26|wet|.35|Hears thunder as an invitation.
goldf|Goldfish|75|3|1|pond|SUA|6-20||.8|Somebody won it at a fair. It has done well for itself.
sardine|Sardine|44|2|1.1|sea|SAW|6-19||1|Never alone. Ask the others.
mackerel|Mackerel|70|3|1.2|sea|SU|6-26||.9|Fast, striped and slightly smug.
clownf|Clownfish|92|3|1.15|sea|SU|8-20||.7|Not as funny as you have been told.
angelf|Angelfish|108|4|1.1|sea|U|8-20||.6|Flat, but not dull.
puffer|Pufferfish|200|5|1.3|sea|U|10-16|dry|.35|Do not startle it. Do not cook it. Do not ask it about its day.
seahorse|Seahorse|130|4|1.1|sea|UA|8-24||.45|Refuses the saddle.
octo|Octopus|170|5|1.25|sea|SU|6-13||.35|Will open the bucket from the inside.
squid|Lantern squid|115|4|1.2|sea|W|18-26||.8|Brings its own light.
tuna|Bluefin|260|6|1.4|sea|UW|6-19||.25|The size of a sofa and twice as strong.
crab|Crab|85|3|.9|sea|SUAW|6-26||.6|Sideways is a direction too.
char|Ice char|140|4|1.2|river,pond|W|6-26||.6|Lives under the ice and likes it there.
ghostc|Ghost carp|240|5|1.2|cave|SUAW|6-26||.6|You can see right through it. It can see right through you.
lavaeel|Lava eel|620|7|1.5|lava|SUAW|6-26||.45|Cooks itself. Will not hold still while it does.
legend|The Old Postmaster|5000|9|1.6|river|S|6-20|wet|.05|Every angler in the valley has a story about this fish, and in all of them it wins.`.split('\n')) { const [id, n, p, hard, sp, at, ss, hr, wx, rare, d] = l.split('|'); FISH[id] = { id, hard: +hard, sp: +sp, at: at.split(','), ss, hr: hr.split('-').map(Number), wx, rare: +rare }; item(id, n, 'fish', +p, d, { e: 20 }); }

/* dug up, chopped down, melted */
for (const l of `wood|Wood|2|Good for nearly everything.
hardwood|Hardwood|15|From stumps that argued.
stone|Stone|2|There is never enough, and then there is far too much.
clay|Clay|20|Wet earth with ambitions.
fiber|Fibre|1|Tough, stringy and free.
sap|Sap|4|A tree's tears, or possibly its dinner.
hay|Hay|0|For the animals. You are welcome to try it.
coal|Coal|15|Black, dirty and very popular in winter.
copper|Copper ore|6|Orange flecks in dull rock.
iron|Iron ore|12|Heavy for its size, like some people.
gold|Gold ore|28|It really does glitter.
starore|Star ore|110|Fell a long way to be here.
bcopper|Copper bar|65|Warm to look at.
biron|Iron bar|125|Plain, straight and dependable.
bgold|Gold bar|260|Everybody is suddenly your friend.
bstar|Star bar|1000|Hums, if you hold it to your ear.
quartz|Quartz|30|Clear, or nearly.
amethyst|Amethyst|110|The purple of a good evening.
topaz|Topaz|90|Honey that cannot be spread.
aqua|Aquamarine|190|A small piece of the sea, holding still.
ruby|Ruby|270|Red all the way through.
emerald|Emerald|270|The greenest thing underground.
diamond|Diamond|780|Coal that worried.`.split('\n')) { const [id, n, p, d] = l.split('|'); item(id, n, /bar$|ore$|coal|^(wood|hardwood|stone|clay|fiber|sap|hay)/i.test(n) || /^(wood|hardwood|stone|clay|fiber|sap|hay|coal)$/.test(id) ? 'stuff' : 'gem', +p, d); }

/* from the animals */
for (const l of `egg|Egg|50|22|Warm.
bigegg|Large egg|95|32|She was very pleased with herself.
duckegg|Duck egg|98|28|Pale green and rich.
fluff|Rabbit fluff|210|0|Weighs nothing. Costs plenty.
milk|Milk|125|34|From a cow who likes you.
bigmilk|Large milk|190|44|From a cow who loves you.
goatmilk|Goat milk|225|40|Tastes faintly of mischief.
wool|Wool|340|0|A whole winter's worth of not being cold.
lwool|Llama wool|390|0|Soft. The llama was not.
truffle|Truffle|625|12|Smells like a cellar and sells like jewellery.
pfeather|Peacock feather|420|0|He has others.
honeypot|Honey|110|46|Ask the bees which flowers. They remember.`.split('\n')) { const [id, n, p, e, d] = l.split('|'); item(id, n, 'animal', +p, d, { e: +e }); }

/* made by machines. jam, pickles and juice are made from something, and priced from it */
for (const l of `mayo|Mayonnaise|190|40|An egg that went to college.
cheese|Cheese|235|100|Milk, thinking.
goatcheese|Goat cheese|400|105|Milk, plotting.
cloth|Cloth|470|0|Wool with corners.
toil|Truffle oil|1065|30|One drop. Put the bottle down.
flour|Flour|50|0|Wheat with the noise taken out.
sugar|Sugar|50|0|You know what it does.
rice|Rice|60|0|Small, white and good at being lunch.`.split('\n')) { const [id, n, p, e, d] = l.split('|'); item(id, n, 'goods', +p, d, { e: +e, buy: { flour: 100, sugar: 100, rice: 160 }[id] }); }
const madeOf = (kind, from) => { const id = `${kind}.${from}`; if (IT[id]) return id; const b = IT[from], [n, p, d] = { jam: [`${b.n} jam`, b.p * 2 + 50, 'Summer, in a jar.'], pickle: [`Pickled ${b.n.toLowerCase()}`, b.p * 2 + 50, 'It will keep. It will also bite.'], juice: [`${b.n} juice`, Math.round(b.p * 2.3), 'Pressed this morning, or some morning.'] }[kind]; item(id, n, 'goods', p, d, { e: Math.round((b.e || 10) * 1.6), pic: kind, from }); return id; };

/* the kitchen: id | name | energy | sells | made from | what it does for you | who teaches it (or '' known from the start) | line */
const DISHES = {};
for (const l of `friedegg|Fried egg|50|65|egg 1|||Sunny side up. There is no other side.
salad|Garden salad|90|130|lettuce 1,carrot 1|||Crunches loudly enough to end a conversation.
bread|Bread|60|85|flour 1|||The whole house smells like a hug.
roots|Roast roots|120|210|carrot 1,beet 1|||Left in a little too long, which is exactly right.
omelette|Omelette|100|175|egg 1,milk 1||wick:2|Folded once, and never spoken of again.
vsoup|Vegetable soup|130|190|leek 1,potato 1,carrot 1||sorrel:2|Cures most things. Causes naps.
psoup|Pumpkin soup|200|400|pumpkin 1,milk 1|luck|sorrel:5|Orange to the bottom of the bowl.
gruel|Sweetcorn soup|120|200|corn 1,milk 1||wick:4|Sweet, thick and yellow.
pancakes|Pancakes|110|150|flour 1,egg 1,milk 1|grow|tilly:2|Flip once. Catch it. That is the hard part.
toastie|Cheese toastie|100|310|bread 1,cheese 1||junior:2|Cheese on the inside, floor on the outside.
mstew|Mushroom stew|140|330|chanter 1,morel 1|gather|juniper:3|Dark, rich and slightly magical.
fishchips|Fish and chips|140|180|sardine 1,potato 1||sailor:2|Best eaten on a wall.
fpie|Fish pie|170|260|trout 1,flour 1,milk 1|fish|sailor:4|There is a fish in there somewhere, being pie.
chowder|Fish chowder|180|300|mackerel 1,milk 1,potato 1|fish|crane:3|Stands up by itself.
curry|Hot pepper curry|160|280|pepper 2,rice 1|fast|marla:3|You will walk faster, mostly towards water.
pasta|Tomato pasta|150|220|tomato 1,flour 1||brack:2|Arrives with a song about itself.
pizza|Pizza|170|340|tomato 1,cheese 1,flour 1||hand:3|Round, and briefly.
stuffedp|Stuffed peppers|160|290|pepper 1,rice 1,cheese 1|dig|dell:3|Everything is better with a lid.
sushi|Rice rolls|120|260|tuna 1,rice 1,seaweed 1|fish|saltash:5|Small. Do not be fooled.
muffins|Blueberry muffins|110|190|blue 3,flour 1,egg 1||clover:3|One for you, one for the road, one for the crow.
jamtart|Jam tart|100|210|flour 1,jam 1,sugar 1||tarry:3|The jam is hotter than you think.
ppie|Pumpkin pie|220|460|pumpkin 1,flour 1,sugar 1,milk 1|luck|low:3|Low helped. He is not allowed near the oven.
applepie|Apple pie|200|380|apple 2,flour 1,sugar 1|grow|sorrel:7|Leave it on a windowsill and see who comes.
scake|Strawberry cake|210|420|straw 2,flour 1,egg 1,sugar 1||iola:4|Objection overruled.
honeycake|Honey cake|210|430|honeypot 1,flour 1,egg 1|grow|bee:3|The bees asked for the recipe. It is mostly bees.
melonice|Melon ice|140|360|melon 1,milk 1,sugar 1|fast|queen:3|Eat it quickly or drink it slowly.
chestroast|Roast chestnuts|120|280|chestnut 2,coal 1||snips:3|A paper cone and warm fingers.
cocoa|Cocoa|130|210|milk 1,sugar 1|warm|tumble:3|Two hands, please.
lunch|Postman's lunch|160|260|bread 1,cheese 1,apple 1|fast|tarry:6|Good for eleven miles.
roast|Long Table roast|400|900|yam 1,beet 1,pak 1,potato 1,honeypot 1|all|table:10|There is enough for everybody. That is the point of it.`.split('\n')) { const [id, n, e, p, need, buff, from, d] = l.split('|'); DISHES[id] = { id, need: need.split(',').map(q => { const [k, c] = q.split(' '); return [k, +c]; }), buff, from }; item(id, n, 'dish', +p, d, { e: +e, buff }); }
const BUFFS = { luck: ['Lucky', 'You find more, and better.'], grow: ['Green fingers', 'Crops you pick today are better.'], gather: ['Sharp eyes', 'Two for one when you gather.'], fish: ['Steady hands', 'Fish are easier to land.'], dig: ['Strong back', 'Digging and chopping cost half.'], fast: ['Quick feet', 'You walk faster.'], warm: ['Warm through', 'Working outdoors costs less.'], all: ['Well fed', 'A little of everything good.'] };

/* ---------- things to make and put down ----------
   id | name | sells | how it is made | known at (skill level or friend) | line */
const MAKES = {};
for (const l of `chest|Chest|60|wood 40|start|Holds thirty-six kinds of things you will need later.
path|Gravel path|1|stone 1|start|Weeds will not grow through it.
paths|Stone path|2|stone 2|grow 1|Flat, square and a little grand.
fencew|Wooden fence|2|wood 2|start|Keeps things in. Keeps other things out.
fences|Stone wall|4|stone 3|dig 2|Keeps everything everywhere.
scarecrow|Scarecrow|50|wood 40,fiber 15,coal 1|grow 1|Crows and mice stay eight steps away.
fert|Compost|5|sap 3|grow 1|Dig it in before planting. Better crops.
grow|Quick feed|20|sap 2,clay 1|grow 3|Dig it in before planting. A quarter faster.
fert2|Rich compost|30|sap 5,egg 1|grow 8|Dig it in before planting. Much better crops.
sprink1|Copper sprinkler|80|bcopper 1,biron 1|grow 2|Waters the four beside it, every morning.
sprink2|Iron sprinkler|400|biron 1,bgold 1,quartz 1|grow 6|Waters all eight round it.
sprink3|Star sprinkler|1200|bstar 1,bgold 1,aqua 1|grow 9|Waters two steps in every direction.
furnace|Furnace|60|copper 20,stone 25|start|Five ore and one coal make a bar.
kiln|Charcoal kiln|50|wood 25,bcopper 2|gather 2|Ten wood make one coal.
beebox|Bee box|200|wood 40,coal 8,biron 1|grow 3|Honey every four days, except in winter.
jampan|Preserving pan|250|wood 50,stone 40,coal 8|grow 4|Fruit into jam. Vegetables into pickles.
press|Fruit press|350|wood 30,bcopper 1,biron 1,sap 1|grow 7|Anything you can squeeze.
whisk|Mayo maker|150|wood 15,stone 15,quartz 1,bcopper 1|tend 2|Eggs in, sandwiches out.
churn|Cheese press|300|wood 45,stone 45,hardwood 10,bcopper 1|tend 5|Milk in, cheese out.
loom|Loom|300|wood 60,fiber 30,sap 1|tend 6|Wool in, cloth out.
oilp|Oil press|400|sap 50,hardwood 20,bgold 1|tend 8|Truffles in, a small fortune out.
seedm|Seed maker|250|wood 25,coal 10,bgold 1|grow 8|Put in a crop and get its seeds back.
trap|Crab pot|40|wood 30,biron 2|fish 3|Leave it by the water overnight.
lamp|Lamp post|40|wood 8,biron 1,coal 2|dig 3|So that you can find your boots.
bench|Garden bench|40|wood 20|gather 3|For looking at what you have done.
bell|Farm bell|120|bcopper 5,hardwood 5|tend 3|Ring it, and every animal comes home.`.split('\n')) { const [id, n, p, need, at, d] = l.split('|'); MAKES[id] = { id, need: need.split(',').map(q => { const [k, c] = q.split(' '); return [k, +c]; }), at }; item(id, n, /fert|grow/.test(id) ? 'feed' : 'place', +p, d); }
/* what goes in, what comes out, and how long it takes in minutes */
const WORKS = {
  furnace: { fuel: ['coal', 1], in: { copper: [5, 'bcopper', 30], iron: [5, 'biron', 120], gold: [5, 'bgold', 300], starore: [5, 'bstar', 480], quartz: [1, 'quartz', 90] } }, kiln: { in: { wood: [10, 'coal', 30] } },
  whisk: { in: { egg: [1, 'mayo', 180], bigegg: [1, 'mayo', 180, 2], duckegg: [1, 'mayo', 180, 1] } }, churn: { in: { milk: [1, 'cheese', 200], bigmilk: [1, 'cheese', 200, 2], goatmilk: [1, 'goatcheese', 200] } }, loom: { in: { wool: [1, 'cloth', 240], lwool: [1, 'cloth', 240, 1], fluff: [1, 'cloth', 240, 1] } }, oilp: { in: { truffle: [1, 'toil', 360] } },
  jampan: { any: id => { const i = IT[id]; if (!i) return null; const fruit = i.k === 'fruit' || /^(straw|melon|blue|pine|grape|cran|wberry|starf|rasp|blackb|frostb)$/.test(id); return fruit ? [1, madeOf('jam', id), 2400] : i.k === 'crop' ? [1, madeOf('pickle', id), 2400] : null; } },
  press: { any: id => { const i = IT[id]; if (!i || !(i.k === 'fruit' || i.k === 'crop' || /^(rasp|blackb|frostb)$/.test(id)) || id === 'wheat') return id === 'wheat' ? [2, 'flour', 120] : null; return [1, madeOf('juice', id), 3600]; } },
  seedm: { any: id => CROPS[id] ? [1, 's.' + id, 20, 0, 1 + Math.floor(Math.random() * 3)] : null }
};

/* ---------- tools ---------- */
const TOOLS = { hoe: 'Hoe', can: 'Watering can', axe: 'Axe', pick: 'Pickaxe', sickle: 'Sickle', rod: 'Fishing rod' }, METAL = ['Old', 'Copper', 'Iron', 'Gold', 'Star'], BARS = [, 'bcopper', 'biron', 'bgold', 'bstar'], TOOLCOST = [, 1500, 4000, 9000, 22000];
for (const t in TOOLS) item('x.' + t, TOOLS[t], 'tool', 0, { hoe: 'Turns grass into somewhere to plant.', can: 'Fill it at any water. Crops need a drink a day.', axe: 'Trees, stumps and logs.', pick: 'Rocks. Also undoes digging.', sickle: 'Weeds, long grass and ripe wheat, in one sweep.', rod: 'Stand by water, throw the line and wait for the tug.' }[t], { tool: t });
item('bouquet', 'Bouquet', 'gift', 100, 'Says what you mean before you have worked out how.', { buy: 500 }); item('promise', 'Promise ring', 'gift', 1000, 'In this valley a kept promise is a solid thing. This one is small enough to wear.', { buy: 12000 });
item('almanac', 'Almanac', 'key', 0, 'What grows when, and who would like it.');
const CANW = [30, 45, 60, 80, 120];

/* ---------- animals you can keep ----------
   lives, price, grows up in, gives [thing, better thing], every n days, tool, food per day */
const STOCK = {
  hen: { n: 'Hen', pic: 'hen', young: 'chick', home: 'coop', buy: 800, grow: 3, gives: ['egg', 'bigegg'], every: 1, s: 1 },
  duck: { n: 'Duck', pic: 'duck', home: 'coop', buy: 1600, grow: 4, gives: ['duckegg'], every: 2, need: 2, s: 1.15 },
  rabbit: { n: 'Rabbit', pic: 'rabbit', home: 'coop', buy: 6000, grow: 5, gives: ['fluff'], every: 4, need: 3, s: 1.2 },
  peacock: { n: 'Peacock', pic: 'peacock', home: 'coop', buy: 9000, grow: 6, gives: ['pfeather'], every: 3, need: 3, s: 1 },
  cow: { n: 'Cow', pic: 'cow', home: 'barn', buy: 1500, grow: 5, gives: ['milk', 'bigmilk'], every: 1, tool: 'pail', s: 1 },
  shaggy: { n: 'Shaggy cow', pic: 'highland-cow', home: 'barn', buy: 4200, grow: 6, gives: ['bigmilk'], every: 1, tool: 'pail', need: 2, s: 1 },
  goat: { n: 'Goat', pic: 'goat', home: 'barn', buy: 4000, grow: 5, gives: ['goatmilk'], every: 2, tool: 'pail', need: 2, s: 1.1 },
  sheep: { n: 'Sheep', pic: 'sheep', young: 'sheep', home: 'barn', buy: 6500, grow: 4, gives: ['wool'], every: 3, tool: 'shears', need: 2, s: 1 },
  llama: { n: 'Llama', pic: 'llama', home: 'barn', buy: 8500, grow: 6, gives: ['lwool'], every: 3, tool: 'shears', need: 3, s: 1 },
  pig: { n: 'Pig', pic: 'spotted-pig', young: 'piglet', home: 'barn', buy: 12000, grow: 8, gives: ['truffle'], every: 1, digs: 1, need: 3, s: 1 }
};
const PETS = { cat: ['Cat', 'cat'], corgi: ['Corgi', 'corgi'], sheepdog: ['Sheepdog', 'sheepdog'], spaniel: ['Spaniel', 'spaniel'], fox: ['Fox', 'fox'], redpanda: ['Red panda', 'red-panda'] };

/* ---------- buildings, put up by the carpenter ---------- */
const BUILDS = {
  coop1: ['Coop', 4000, { wood: 200, stone: 80 }, 'Room for four small animals.', 2], coop2: ['Bigger coop', 9000, { wood: 300, stone: 120 }, 'Room for eight, and ducks.', 2], coop3: ['Grand coop', 18000, { wood: 400, stone: 200, hardwood: 20 }, 'Room for twelve, rabbits and one peacock too many. Feeds them by itself.', 2],
  barn1: ['Barn', 6000, { wood: 280, stone: 120 }, 'Room for four large animals.', 2], barn2: ['Bigger barn', 12000, { wood: 360, stone: 180 }, 'Room for eight, goats and sheep.', 2], barn3: ['Grand barn', 24000, { wood: 450, stone: 260, hardwood: 30 }, 'Room for twelve, llamas and pigs. Feeds them by itself.', 2],
  silo: ['Silo', 800, { stone: 100, clay: 10, bcopper: 5 }, 'Cut grass becomes hay, and is kept here.', 1], stable: ['Stable', 9000, { hardwood: 60, biron: 5 }, 'With a pony in it. The pony is included.', 2], well: ['Well', 900, { stone: 60 }, 'Water, closer.', 1],
  house1: ['A proper kitchen', 6000, { wood: 250 }, 'A stove, a table and somewhere to put the pans.', 2], house2: ['A second room', 20000, { hardwood: 80 }, 'Space for two.', 3]
};

/* ---------- getting better at things ---------- */
const SKILLS = { grow: ['Growing', 'Every crop you pick'], tend: ['Tending', 'Animals fed, petted and milked'], gather: ['Gathering', 'Wild food and wood'], fish: ['Fishing', 'Everything you land'], dig: ['Digging', 'Rock, ore and gems'] };
const skNeed = l => 45 * (l + 1) * (l + 2); // points to reach level l + 1

/* ---------- the Long Table: ten places to lay ---------- */
const TABLE = [
  { id: 'spring', n: 'The Spring Place', who: 'sorrel', want: [['turnip', 5], ['potato', 3], ['pea', 5], ['cauli', 1]], gives: 'The path to Hum Hollow is mown.', opens: 'hum', get: ['grow', 20] },
  { id: 'summer', n: 'The Summer Place', who: 'wick', want: [['tomato', 5], ['corn', 3], ['blue', 6], ['melon', 1]], gives: 'The old greenhouse on your farm gets its glass back.', opens: 'green', get: ['s.pine', 5] },
  { id: 'autumn', n: 'The Autumn Place', who: 'brack', want: [['pumpkin', 2], ['yam', 3], ['grape', 5], ['beet', 3]], gives: 'The road to Thistlewick is mended.', opens: 'thistle', get: ['t.apple', 1] },
  { id: 'winter', n: 'The Winter Place', who: 'thrum', want: [['kale', 3], ['snowdrop', 3], ['snowyam', 2], ['icebeet', 2]], gives: 'The stair to the Lamp Court is lit again.', opens: 'lamp', get: ['s.lampl', 8] },
  { id: 'yard', n: 'The Farmyard Place', who: 'haggle', want: [['egg', 6], ['milk', 4], ['duckegg', 1], ['wool', 1]], gives: 'The coach runs again. It costs nothing and saves an hour.', opens: 'coach', get: ['hay', 60] },
  { id: 'water', n: 'The Water Place', who: 'crane', want: [['trout', 1], ['bream', 1], ['mackerel', 1], ['crab', 2]], gives: 'The ferry to Cockle Bay sails again.', opens: 'cockle', get: ['trap', 4] },
  { id: 'wood', n: 'The Woodland Place', who: 'juniper', want: [['morel', 1], ['blackb', 5], ['hazel', 2], ['acorn', 10]], gives: 'The gates of Topiary Vale are cut open.', opens: 'topiary', get: ['s.bellf', 6] },
  { id: 'stone', n: 'The Mountain Place', who: 'marla', want: [['bcopper', 3], ['biron', 3], ['bgold', 1], ['amethyst', 1]], gives: 'The old tunnel to the Farthing Sands is dug out.', opens: 'sands', get: ['sprink1', 4] },
  { id: 'kitchen', n: 'The Kitchen Place', who: 'queen', want: [['bread', 2], ['vsoup', 1], ['cheese', 2], ['jam', 3]], gives: 'Oddment hears there is food, and lets you find it.', opens: 'oddment', get: ['roast', 1] },
  { id: 'strange', n: 'The Empty Place', who: 'ghost', want: [['letterl', 3], ['moonsh', 2], ['starore', 3], ['lampl', 1]], gives: 'Somebody opens the gate of the Unsent Field from the other side.', opens: 'field', get: ['s.starf', 6] }
];

/* what the wild things know about seasons: place -> season letter -> what may be lying about */
const FORAGE = {
  farm: { S: 'daffodil dandelion', U: 'rasp sweetpea', A: 'blackb hazel', W: 'crocus' }, village: { S: 'daffodil dandelion', U: 'sweetpea', A: 'blackb', W: 'crocus holly' }, wood: { S: 'wildleek morel daffodil fiddle', U: 'rasp fiddle redcap', A: 'chanter hazel blackb redcap', W: 'snowyam holly frostb' }, falls: { S: 'wildleek dandelion', U: 'rasp sweetpea fiddle', A: 'blackb chanter', W: 'snowyam crocus' }, isle: { S: 'shell seaglass seaweed', U: 'shell coral seaglass', A: 'shell seaweed coral', W: 'shell seaglass coral' },
  hum: { S: 'daffodil dandelion wildleek', U: 'sweetpea rasp', A: 'blackb hazel', W: 'crocus frostb' }, pass: { S: 'dandelion wildleek morel', U: 'fiddle rasp', A: 'hazel chanter', W: 'snowyam frostb crocus' }, thistle: { S: 'daffodil', U: 'rasp sweetpea', A: 'hazel blackb chanter', W: 'holly snowyam' }, cockle: { S: 'shell seaweed coral', U: 'coral seaglass shell', A: 'shell coral', W: 'coral seaglass' }, sands: { S: 'coral seaglass', U: 'coral seaglass', A: 'coral seaglass', W: 'coral seaglass' }, topiary: { S: 'daffodil sweetpea', U: 'sweetpea rasp', A: 'hazel', W: 'holly crocus' }, field: { S: 'frostb', U: 'frostb', A: 'frostb', W: 'frostb crocus' }, oddment: { S: 'redcap morel', U: 'redcap fiddle', A: 'redcap chanter', W: 'frostb holly' }, lamp: { S: 'seaglass', U: 'seaglass', A: 'seaglass', W: 'frostb' }
};
