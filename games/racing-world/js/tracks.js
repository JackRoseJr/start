// Fifty more circuits. Every name, place and event is invented. Shapes are lists of left-hand corners and straights;
// trackmath.js bends the straight lengths slightly so each lap closes exactly.
const C = (a, r, b, ramp) => ({ a, r, b, ramp });
export const oval = (r, st, b) => ({ corners: [C(180, r, b), C(180, r, b)], straights: [st, st] });
export const tri = (r, st, b, dog = 28, dr = 600, db = 14, s0 = 24) => ({ corners: [C(dog / 2, dr, db), C(180 - dog / 2, r, b), C(180 - dog / 2, r, b), C(dog / 2, dr, db)], straights: [s0, st, st * 2.2, st] }); // tri-oval when s0 is short, quad-oval when long
export const egg = (r1, r2, e, st, b1, b2) => ({ corners: [C(180 + e, r1, b1), C(180 - e, r2, b2)], straights: [st, st] });
export const poly = (cs, st) => ({ corners: cs.map(c => C(...c)), straights: st });
const SP = ['RED COMET COLA', 'VOLTARA', 'BIG OTIS', 'BLUE HERON', 'IRONCLAD', 'POLAR PETE', 'HEXAWARE', 'BAYOU GOLD', 'GATOR GRIT', 'SUNDOWN SOLAR', 'STARLITE DINERS', 'PINE RIDGE', 'NORTHGATE FREIGHT', 'ROUTE 9', 'LUCKY FERN', 'KETTLE CREEK', 'ZAPWIRE', 'HAMMERFALL', 'OLD MESA', 'QUICKPATCH', 'CRANKSHAFT', 'AURORA', 'BAD PENNY', 'MILLER ROAD'];
const AC = ['#c8202b', '#1b4fae', '#0d8a52', '#e85d1a', '#5b2b8a', '#19808a', '#b8860b', '#15171b'];
const CLS = { // racing character by class
  super: { type: 'Superspeedway', width: 14.8, apron: 9, inner: 46, field: 24, mu: 1.15, P: 330, cd: 5.3e-4, pace: 58, straightBank: 4, ramp: 105 },
  inter: { type: 'Mile and a half', width: 14.5, apron: 8, inner: 42, field: 22, mu: 1.17, P: 372, cd: 5.3e-4, pace: 48, whim: 1.1, aiMu: .74, straightBank: 5, ramp: 78 },
  mile: { type: 'One mile', width: 13.6, apron: 7, inner: 40, field: 22, mu: 1.2, P: 365, cd: 5.7e-4, pace: 38, whim: .9, hit: 1.5, aiMu: .72, straightBank: 4, ramp: 52 },
  short: { type: 'Short track', width: 12.5, apron: 5, inner: 20, field: 20, mu: 1.22, P: 350, cd: 6.2e-4, pace: 28, whim: .8, hit: 2, aiMu: .7, straightBank: 5, ramp: 32 },
  odd: { type: 'One of a kind', width: 14.2, apron: 8, inner: 42, field: 22, mu: 1.18, P: 368, cd: 5.4e-4, pace: 46, whim: 1, aiMu: .73, straightBank: 3, ramp: 60 },
};
// id, class, name, event, time, land, surface, stands, landmark, shape, blurb, extra
const LIST = [
  ['blackwater', 'super', 'Blackwater Superspeedway', 'Blackwater 500', 'night', 'swamp', 'worn', 2, 'lake', tri(300, 330, 28), 'A swamp on three sides and a lake in the middle. The draft is everything and the fog is free.'],
  ['tallgrass', 'super', 'Tallgrass Superspeedway', 'Tallgrass 400', 'day', 'plains', 'new', 1, 'windfarm', tri(340, 380, 30, 24, 760, 12), 'Fresh pavement and a crosswind off the prairie. The pack never breaks up here.'],
  ['capefury', 'super', 'Cape Fury Superspeedway', 'Cape Fury 450', 'dusk', 'coast', 'worn', 2, 'lighthouse', tri(285, 420, 31, 34, 520, 18), 'Salt air, low sun and a lighthouse over turn two. The tri-oval is steeper than most turns.'],
  ['titan', 'super', 'Titan Basin Superspeedway', 'Titan 500', 'day', 'desert', 'worn', 2, 'mesas', tri(355, 420, 35, 26, 800, 14), 'Thirty-five degrees of banking in the desert. Nothing on the schedule is steeper or louder.'],
  ['northshore', 'super', 'North Shore Superspeedway', 'North Shore 400', 'day', 'forest', 'new', 1, 'lake', oval(300, 760, 26), 'No tri-oval, no tricks. Two long straights and two long arguments about who gets the bottom.'],
  ['magnolia', 'super', 'Magnolia Superspeedway', 'Magnolia 500', 'dusk', 'forest', 'worn', 2, 'ferris', tri(292, 340, 29, 40, 430, 20), 'Sweet tea in the stands, sheet metal on the track.'],
  ['thunderhead', 'super', 'Thunderhead Superspeedway', 'Thunderhead 350', 'night', 'plains', 'new', 1, 'silos', tri(312, 300, 32, 30, 560, 16), 'Built where the storms come through. The lights are bright because the sky often is not.'],
  ['redrock', 'super', 'Red Rock Superspeedway', 'Red Rock 400', 'dusk', 'desert', 'worn', 1, 'mesas', oval(330, 640, 30), 'Sun straight into the eyes off turn four, every lap, for the whole last stage.'],
  ['colossus', 'super', 'The Colossus', 'Colossus 600', 'night', 'city', 'new', 2, 'skyline', tri(400, 480, 33, 22, 900, 14), 'Over three miles around. A lap is most of a minute and one mistake is most of the field.'],

  ['cottonwood', 'inter', 'Cottonwood Speedway', 'Cottonwood 300', 'day', 'plains', 'worn', 1, 'silos', tri(200, 170, 22, 46, 300, 9, 110), 'Wide, worn and friendly to anyone brave enough to run the top.'],
  ['steelriver', 'inter', 'Steel River Speedway', 'Steel River 400', 'night', 'city', 'worn', 2, 'refinery', tri(190, 190, 24, 40, 320, 10, 120), 'Mill smoke behind the backstretch and sparks in front of it.'],
  ['canyongate', 'inter', 'Canyon Gate Speedway', 'Canyon Gate 300', 'dusk', 'desert', 'worn', 1, 'mesas', tri(205, 160, 20, 36, 340, 8, 90), 'Slick, hot and sandy. Tires last about as long as patience.'],
  ['harvest', 'inter', 'Harvest Moon Speedway', 'Harvest Moon 350', 'night', 'plains', 'new', 1, 'silos', oval(215, 380, 20), 'Corn to the horizon and one bright oval in the middle of it.'],
  ['bluehollow', 'inter', 'Blue Hollow Speedway', 'Blue Hollow 300', 'day', 'mountain', 'worn', 1, 'peaks', tri(188, 200, 25, 30, 420, 9, 60), 'Tucked in a valley so tight the engines echo for a week.'],
  ['granite', 'inter', 'Granite Falls Speedway', 'Granite 400', 'day', 'mountain', 'new', 2, 'peaks', tri(210, 190, 18, 44, 320, 8, 130), 'New asphalt with grip to spare. Everyone is fast, so nobody can pass.'],
  ['palmharbor', 'inter', 'Palm Harbor Speedway', 'Palm Harbor 300', 'dusk', 'coast', 'worn', 1, 'lighthouse', oval(205, 330, 20), 'Bumps in turn two, pelicans in turn three. Save something for the last ten laps.'],
  ['prairiefire', 'inter', 'Prairie Fire Speedway', 'Prairie Fire 350', 'night', 'plains', 'worn', 1, 'windfarm', tri(198, 210, 24, 52, 280, 11, 100), 'Three grooves and all of them work. The fight goes three wide for a hundred miles.'],
  ['goldrush', 'inter', 'Gold Rush Speedway', 'Gold Rush 300', 'day', 'desert', 'worn', 1, 'mesas', tri(225, 230, 14, 32, 420, 7, 80), 'Two flat miles that eat rear tires. Whoever slides least, wins.'],
  ['neonmile', 'inter', 'Neon Strip Speedway', 'Neon Strip 400', 'night', 'city', 'new', 2, 'skyline', tri(196, 180, 21, 48, 300, 9, 120), 'Bright lights, big purses, bad bets on the last restart.'],
  ['ironwood', 'inter', 'Ironwood Speedway', 'Ironwood 300', 'day', 'forest', 'worn', 1, 'none', oval(182, 300, 23), 'Old school. No doglegs, no runoff, no sympathy.'],
  ['sawtooth', 'inter', 'Sawtooth Speedway', 'Sawtooth 350', 'dusk', 'mountain', 'worn', 1, 'peaks', tri(178, 220, 26, 56, 240, 12, 90), 'The dogleg is a real corner here. Lift for it once and you will be passed by four.'],
  ['crescent', 'inter', 'Crescent Bay Speedway', 'Crescent Bay 300', 'night', 'coast', 'worn', 2, 'ferris', tri(192, 170, 23, 60, 230, 12, 24), 'The front stretch is one long bend beside the boardwalk. You are never really going straight.'],
  ['juniper', 'inter', 'Juniper Flats Speedway', 'Juniper 300', 'day', 'desert', 'new', 1, 'windfarm', tri(240, 240, 10, 28, 500, 6, 100), 'Ten degrees of banking and no help from it. Brakes matter at a mile and a half.'],
  ['maplegrove', 'inter', 'Maple Grove Speedway', 'Maple Grove 300', 'dusk', 'forest', 'worn', 1, 'none', tri(186, 180, 24, 34, 340, 9, 70), 'Pretty in October. Ugly in turn three.'],

  ['coalton', 'mile', 'Coalton Mile', 'Coalton 200', 'night', 'mountain', 'concrete', 2, 'refinery', oval(132, 340, 24), 'A concrete mile called the Hammer. It shakes the car and then it shakes the driver.'],
  ['quarry', 'mile', 'Quarry Mile', 'Quarry 250', 'day', 'mountain', 'worn', 1, 'peaks', oval(118, 400, 12), 'Cut into the side of a stone pit. Turn one is a long way down and comes up fast.'],
  ['pinewood', 'mile', 'Pinewood Mile', 'Pinewood 200', 'dusk', 'forest', 'worn', 1, 'none', oval(112, 380, 8), 'Flat as a kitchen table. Roll the middle and be first back to the throttle.'],
  ['harbor', 'mile', 'Harbor Mile', 'Harbor 225', 'night', 'coast', 'new', 1, 'lighthouse', tri(120, 150, 14, 50, 180, 9, 24), 'A kinked front stretch by the docks, where three-wide becomes two-wide without warning.'],
  ['fairgrounds', 'mile', 'Fairgrounds Mile', 'State Fair 200', 'night', 'plains', 'worn', 2, 'ferris', oval(126, 330, 18), 'The midway is louder than the pits. Watch for the smell of funnel cake in turn four.'],
  ['drylake', 'mile', 'Dry Lake Raceway', 'Dry Lake 250', 'day', 'desert', 'worn', 1, 'mesas', tri(116, 180, 10, 44, 200, 7, 40), 'Desert mile with a dogleg you can cut if you are brave and wash the car afterward.'],
  ['orchard', 'mile', 'Orchard Park Raceway', 'Orchard 200', 'day', 'forest', 'new', 1, 'silos', oval(122, 420, 11), 'Long straights, short brakes. The outside line comes in late or not at all.'],
  ['foundry', 'mile', 'The Foundry', 'Foundry 300', 'night', 'city', 'concrete', 2, 'refinery', oval(140, 260, 26), 'Nearly round, all concrete, always turning. Your neck will tell you about it.'],
  ['summit', 'mile', 'Summit Raceway', 'Summit 200', 'dusk', 'mountain', 'worn', 1, 'peaks', tri(128, 130, 20, 40, 220, 10, 30), 'The highest track in the series. Engines gasp, and so does everyone else.'],

  ['hornet', 'short', 'Hornet Nest Speedway', 'Hornet 200', 'night', 'forest', 'concrete', 3, 'none', oval(70, 170, 28), 'A concrete bowl with a sting. Twenty cars, half a mile, zero room.'],
  ['tincup', 'short', 'Tin Cup Speedway', 'Tin Cup 150', 'day', 'plains', 'worn', 1, 'silos', oval(62, 180, 12), 'County-fair racing with big-league bumpers.'],
  ['paperclip', 'short', 'The Paperclip', 'Paperclip 250', 'day', 'forest', 'worn', 2, 'none', oval(55, 300, 11), 'Two drag strips joined by two parking lots. Brakes glow, tempers glow brighter.'],
  ['coffeecan', 'short', 'Coffee Can Speedway', 'Coffee Can 125', 'night', 'city', 'worn', 3, 'skyline', oval(64, 105, 19), 'So small you can hear the crowd complain about your last move.'],
  ['buckhorn', 'short', 'Buckhorn Raceway', 'Buckhorn 200', 'dusk', 'mountain', 'worn', 1, 'peaks', tri(74, 90, 16, 40, 130, 8, 24), 'Three-quarters of a mile with a bent front stretch and a long memory.'],
  ['rattler', 'short', 'Rattlesnake Raceway', 'Rattler 175', 'day', 'desert', 'worn', 1, 'mesas', oval(68, 210, 9), 'Flat, dusty and mean. Move someone or be moved.'],
  ['firefly', 'short', 'Firefly Speedway', 'Firefly 150', 'night', 'swamp', 'new', 2, 'ferris', oval(66, 150, 22), 'The bugs come for the lights and the people come for the last ten laps.'],
  ['slab', 'short', 'The Slab', 'Slab 200', 'day', 'plains', 'concrete', 2, 'silos', oval(76, 190, 24), 'One long pour of concrete in 1961 and nobody has dared touch it since.'],
  ['moonshine', 'short', 'Moonshine Hollow', 'Moonshine 200', 'night', 'mountain', 'worn', 2, 'peaks', oval(60, 220, 14), 'Fast cars have been coming down this hollow at night for a hundred years.'],
  ['kettle', 'short', 'Kettle Bottom Raceway', 'Kettle 150', 'dusk', 'forest', 'worn', 3, 'none', oval(72, 130, 30), 'Thirty degrees of banking on a track you could throw a ball across.'],
  ['boardwalk', 'short', 'Boardwalk Speedway', 'Boardwalk 175', 'night', 'coast', 'new', 2, 'ferris', oval(65, 200, 15), 'Salt spray in turn one, cotton candy in turn three.'],

  ['threecorner', 'odd', 'Three Corner Raceway', 'Three Corner 400', 'day', 'forest', 'worn', 1, 'peaks', poly([[140, 190, 14], [95, 240, 8], [125, 210, 6]], [820, 620, 560]), 'A triangle with three different corners. No setup works for more than two of them.'],
  ['bigegg', 'odd', 'The Big Egg', 'Big Egg 350', 'dusk', 'plains', 'worn', 1, 'silos', egg(215, 150, 11, 360, 23, 25), 'One end is wide, the other is not. Turns three and four have collected more paint than an art school.'],
  ['brickyard5', 'odd', 'Four Square Speedway', 'Four Square 500', 'day', 'city', 'new', 2, 'skyline', poly([[90, 215, 9], [90, 215, 9], [90, 215, 9], [90, 215, 9]], [700, 180, 700, 180]), 'Four separate corners, two endless straights. Win it once and they paint your name on a wall.'],
  ['bigdee', 'odd', 'The Big D', 'Big D 400', 'night', 'desert', 'new', 1, 'skyline', poly([[70, 420, 14], [145, 170, 20], [145, 170, 20]], [60, 200, 640]), 'The front stretch is a corner that forgot to end.'],
  ['fivepoints', 'odd', 'Five Points Speedway', 'Five Points 350', 'day', 'mountain', 'worn', 1, 'peaks', poly([[60, 230, 10], [80, 190, 16], [75, 200, 12], [70, 190, 16], [75, 230, 10]], [330, 240, 330, 330, 240]), 'Five corners, none of them alike. The lap never lets you rest and neither does the car behind.'],
  ['arrowhead', 'odd', 'Arrowhead Raceway', 'Arrowhead 300', 'dusk', 'desert', 'worn', 1, 'mesas', poly([[148, 120, 18], [106, 200, 8], [106, 200, 6]], [560, 560, 120]), 'One hairpin of a turn at the tip and two fast sweepers to get back to it.'],
];
export const NEW_TRACKS = {}; const cl = n => n.replace(/^The /, '').replace(/ (Superspeedway|Speedway|Raceway)$/, '');
LIST.forEach(([id, cls, name, event, time, land, surf, stands, mark, shape, blurb], i) => { const K = CLS[cls], w = K.width, n = w > 13 ? 4 : 3, lanes = Array.from({ length: n }, (_, k) => +(1.9 + k * ((w - 3.4 - 1.9) / (n - 1))).toFixed(2)); const s = cl(name); NEW_TRACKS[id] = { ...K, id, cls, name, short: s, event: 'The ' + event, time, land, surf, stands, mark, ...shape, blurb, lanes, wallText: [s.toUpperCase(), SP[(i * 5 + 1) % 24], SP[(i * 5 + 8) % 24], SP[(i * 5 + 15) % 24], 'THE BIG ONE'], wall: ['#eceef0', '#f2f2ef', '#efe9df', '#e6ebee'][i % 4], accent: AC[i % 8], place: '' }; });
export const NEW_ORDER = LIST.map(l => l[0]);
