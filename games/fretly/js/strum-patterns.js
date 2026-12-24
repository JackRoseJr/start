/* Strumming patterns by style, shared by the Rhythm trainer and the Chords page.
 * One pattern per line: steps, then its name. Spaces only separate the beats.
 * D down | U up | x muted strum | B bass note | b the next string up | . keep the hand moving, miss the strings */
(function () {
  const four = ['1', '+', '2', '+', '3', '+', '4', '+'], quarters = ['1', 'e', '+', 'a'];
  const count = (beats, parts) => Array.from({ length: beats * parts.length }, (_, i) => (i % parts.length ? parts[i % parts.length] : String(i / parts.length + 1)));
  // sub = steps per beat of the tempo knob, bar = steps in a bar, clicks = where the metronome sounds
  const METERS = {
    eighths: { name: '4/4', sub: 2, bar: 8, len: 8, labels: four, clicks: [0, 2, 4, 6] },
    twobars: { name: '4/4, two bars', sub: 2, bar: 8, len: 16, labels: four.concat(four), clicks: [0, 2, 4, 6] },
    sixteenths: { name: '4/4 in sixteenths', sub: 4, bar: 16, len: 16, labels: count(4, quarters), clicks: [0, 4, 8, 12] },
    triplets: { name: '4/4 in triplets', sub: 3, bar: 12, len: 12, labels: count(4, ['1', '+', 'a']), clicks: [0, 3, 6, 9] },
    waltz: { name: '3/4', sub: 2, bar: 6, len: 6, labels: four.slice(0, 6), clicks: [0, 2, 4] },
    waltz16: { name: '3/4 in sixteenths', sub: 4, bar: 12, len: 12, labels: count(3, quarters), clicks: [0, 4, 8] },
    sixeight: { name: '6/8', sub: 3, bar: 6, len: 6, labels: ['1', '2', '3', '4', '5', '6'], clicks: [0, 3] },
    sixeight16: { name: '6/8 in sixteenths', sub: 6, bar: 12, len: 12, labels: count(6, ['1', '+']), clicks: [0, 6] },
    five: { name: '5/4', sub: 2, bar: 10, len: 10, labels: count(5, ['1', '+']), clicks: [0, 2, 4, 6, 8] },
    seven: { name: '7/8', sub: 2, bar: 7, len: 7, labels: ['1', '2', '3', '4', '5', '6', '7'], clicks: [0, 2, 4] },
  };

  const STYLES = [
    ['first', 'First strums', { 8: 'eighths' }, `
D. .. D. .. | One and three
.. D. .. D. | Two and four
D. D. .. .. | Two and wait
D. D. D. .. | Three and breathe
D. .. D. D. | Long, short, short
D. D. .. D. | Leave out three
.. D. D. D. | Wait, then three
D. .. .. D. | One and four
D. D. D. DU | First up-strum
D. D. DU D. | Up after three
D. DU D. D. | Up after two
DU D. D. D. | Up after one
DU D. DU D. | Ups after one and three
D. DU D. DU | Ups after two and four
DU DU D. D. | Busy start, calm finish
D. DU DU D. | Busy in the middle
DU D. D. DU | Busy at both ends
DU DU DU D. | Stop on four
D. DU DU DU | Get going, stay going
DU D. DU DU | Breathe on two
DU DU D. DU | Breathe on three
DU .. DU .. | Down-up, rest
D. .. DU .. | Down, then down-up
D. .. DU D. | Long, then quick
D. .. DU DU | Slow half, quick half
DU DU D. .. | Quick half, slow half
D. DU D. .. | Three and a bit
DU D. D. .. | Quick start, long stop`],

    ['folk', 'Folk and campfire', { 8: 'eighths' }, `
D. .U .U DU | Campfire float
D. DU .U .U | Late ups
DU .U DU .U | Porch swing
D. .U DU DU | Long road
DU DU .U DU | River crossing
DU .U DU DU | Early skip
D. D. .U DU | Kitchen table
DU D. .U DU | Full kettle
D. .U D. .U | Lantern
D. DU .. DU | Mind the gap
D. .. .U DU | Slow wagon
D. .U D. DU | Hillside
D. .U DU D. | Fence post
DU .U D. DU | Tin cup
DU .U DU D. | Back step
DU DU .U D. | Homeward
D. D. .U D. | One skip
DU D. .U D. | Quick hello
D. .U .U D. | Two skips
DU .U .U DU | Double skip
DU .U D. D. | Skip and settle
D. .U D. D. | Skip once, walk home
D. DU .U .. | Let it ring
D. .. DU .U | Late train
D. D. DU .U | Last-minute lift
D. DU DU .U | Rolling hill
DU D. DU .U | Walking stick
DU DU D. .U | End of the trail
DU DU DU .U | Never quite stops
D. .. .U D. | Slow gate`],

    ['pop', 'Pop and ballads', { 8: 'eighths' }, `
D. .U .U .U | Floating ups
D. .. D. DU | Verse ballad
D. .. D. .U | Slow-dance lift
D. .. .U .. | Two long rings
D. .. .U .U | Ring, lift, lift
D. .U .. D. | Three-three-two
D. .U .. DU | Hold, then go
D. .U .. .. | Push and ring
D. .U .. .U | Twice on the off
D. D. .U .U | Chorus lift
D. D. .U .. | Chorus stop
D. DU .. D. | Gap on three
D. DU .. .. | Half-bar phrase
D. DU .. .U | Answer late
DU .. .U DU | Open middle
DU .. DU DU | Radio chorus
DU .. D. DU | Soft landing
DU .. .U D. | Held breath
DU .U .. DU | Quick, then wait
DU .U .U D. | Climbing ups
DU .U .U .U | Stay up high
DU DU .U .U | Big finish
DU D. .U .U | Bright chorus
DU D. .. DU | Stop and start
DU DU .. DU | Hole in the middle
D. .U DU .U | Every other up
.U D. .U D. | Late arrival
.U DU .U DU | In on the off`],

    ['rock', 'Rock down-strokes', { 8: 'eighths' }, `
DD DD DD DD | Eight downs
DD D. DD D. | Driving downs
D. DD D. DD | Answering downs
DD DD DD D. | Downs with a stop
DD DD D. D. | Downs, then quarters
D. DD DD DD | Kick in late
D. D. DD DD | Build to the chorus
D. D. DD D. | Stomp, stomp, quick-quick
DD D. D. D. | Fast first beat
DD .. DD .. | Two-hit riff
DD .D .D D. | Garage push
D. .D .D D. | Power-chord push
D. .D .. D. | Three-three-two, all down
D. .D .D .D | Locked on the off
DD .D DD .D | Hole in every other beat
DD DD .D DD | Miss the three
D. DD .D D. | Arena verse
D. DD .D DD | Arena chorus
DD .D .D DD | Stutter riff
D. .. .D DD | Wait for it
DD D. .D D. | Basement show
DD D. .D DD | Loading dock
D. D. .D D. | Back alley
D. D. .D DD | Encore
.. DD .. DD | Backbeat doubles
D. .. DD DD | Half ring, half drive
D. DD D. D. | Quick two
D. D. D. DD | Quick four`],

    ['mute', 'Muted backbeat', { 8: 'eighths' }, `
D. x. D. x. | Strum, chuck
D. xU D. xU | Strum, chuck-up
D. x. DU x. | Chuck with a pickup
D. xU .U xU | Folk strum with a chuck
DU x. DU x. | Down-up, chuck
DU xU DU xU | Non-stop with a chuck
D. x. .U x. | Chuck and float
D. x. .U xU | Float into four
D. xU .U x. | Float and stop
D. xU D. x. | Up out of two
D. x. D. xU | Up out of four
DU xU D. xU | Full first half
D. xU DU xU | Full second half
DU x. D. x. | Quick one
DU x. .U xU | Coffeehouse
DU xU .U xU | Coffeehouse, busier
DU x. .U x. | Coffeehouse, sparser
D. x. DU xU | Open, then full
DU x. DU xU | One gap
D. xU DU x. | Tidy ending
D. x. .. x. | Chuck in the space
D. x. .. xU | Space, then a lift
.. x. .. x. | Only the chuck
.U xU .U xU | Nothing on one
D. xU .. xU | Ring through three
D. xU .. x. | Hold, then chuck
D. .U x. DU | Half-time chuck
D. DU x. DU | Half-time folk
D. .. x. .. | Half-time, wide open
D. .U xU .U | Half-time float
DU .U x. .U | Half-time, off the beat
D. D. x. D. | Chuck on three`],

    ['country', 'Country boom-chuck', { 8: 'eighths' }, `
B. D. b. D. | Boom-chuck
B. DU b. DU | Boom-chucka
B. D. b. DU | Boom-chuck, boom-chucka
B. DU b. D. | Boom-chucka, boom-chuck
B. D. B. D. | Boom-chuck on one bass note
B. DU B. DU | Boom-chucka on one bass note
B. D. D. D. | One bass, three strums
B. DU D. DU | One bass, then easy ups
B. DU DU DU | One bass, then full
B. D. DU DU | Slow start from the bass
B. DU .U DU | Bass-note folk
B. DU .U D. | Bass-note island
B. .U b. .U | Bass and lift
B. .U b. DU | Bass, lift, fuller
B. DU b. .U | Bass, fuller, lift
B. .U .U DU | Bass and float
B. D. .U DU | Bass and kitchen table
B. D. bb D. | Bass walks on three
Bb D. Bb D. | Quick bass pairs
B. D. Bb DU | Quick pair on three
B. b. D. D. | Two basses, two strums
B. b. D. DU | Two basses, late up
B. b. DU DU | Two basses, full strums
B. x. b. x. | Boom and chuck, muted
B. xU b. xU | Train beat
B. x. b. xU | Train leaving
B. xU b. x. | Train stopping
B. Dx b. Dx | Short choked chucks
B. .. b. D. | Long bass, short answer
B. .. DU D. | Bass and a quick answer
B. DU b. .. | Leave four open
B. DU bb DU | Walking boom-chucka
BU DU bU DU | Rolling bass strum
BU D. bU D. | Rolling bass, plain chuck
B. D. bU DU | Roll the second half`],

    ['reggae', 'Reggae and ska', { 8: 'eighths', 16: 'sixteenths' }, `
.D .D .D .D | Down-stroke skank
.. Dx .. Dx | Two-and-four chop
.D .x .D .x | Skank and ghost
.U .. .U .. | Half skank
.. .U .. .U | Late half skank
.U .U .U .. | Skank with a rest
.U .U .U DU | Skank with a pickup
.D .D .D DD | Down-skank with a pickup
.U .U .. .U | Drop the third skank
xU xU xU xU | Muted down, ringing up
..DU ..DU ..DU ..DU | Double skank
..D. ..DU ..D. ..DU | Single, double
..DU ..D. ..DU ..D. | Double, single
..D. ..D. ..D. ..DU | Double to finish
..DU ..DU ..DU ..D. | Three doubles and a single
..D. ..D. ..DU ..DU | Two singles, two doubles
x.DU x.DU x.DU x.DU | Muted beat, double skank
..Dx ..Dx ..Dx ..Dx | Choked skank
..DU .... ..DU .... | Doubles with space
..DU x.DU ..DU x.DU | Double skank, muted backbeat`],

    ['sixteen', 'Sixteenth-note strums', { 16: 'sixteenths' }, `
D.DU D.DU D.DU D.DU | Steady sixteenths
D.D. D.DU D.D. D.DU | Easy sixteenth start
D.DU D.D. D.DU D.D. | Quick, then steady
DUDU DUDU DUDU DUDU | All sixteen
D... D.DU D... D.DU | Long, then quick-quick
D.D. D.D. D.D. D.DU | Eighths with a flick
D... D.DU .UD. D.DU | Acoustic single
D.D. D.DU .UDU D.DU | Busy acoustic
D.DU .UDU D.DU .UDU | Folk strum, double time
D... D.DU .UDU D.DU | Open first beat
D..U ..DU D..U ..DU | Push and answer
D..U .UD. D..U .UD. | Rolling push
D..U ..D. D..U ..D. | Three-three-two, double time
D... D..U .UD. D... | Slow-motion push
D..U .UDU D.DU D.DU | Push, then run
D.D. D.DU .UD. D.D. | Middle-of-the-bar skip
D.DU D.DU .UDU D.DU | Skip the three
D... D... D.DU D.DU | Quarters, then sixteenths
D... D... D... D.DU | Quarters with a flick
D... ..DU D... ..DU | Ring, flick
D..U D..U D..U D..U | Dotted lilt
D.DU .UD. D.DU .UD. | Island strum, double time
D... D.DU ..DU D.D. | Pause before the turn
D.D. ..DU .UD. D.DU | Dropped second beat
D... .UDU D... .UDU | Lift out of two
D..U .UDU .UDU D.DU | Long float
D.DU .U.U .UDU D.DU | Ups in a row
D... D.DU .U.U D.DU | Ups across three
D.D. D.DU .U.U D.D. | Ups, then eighths
DUD. DUD. DUD. DUD. | Quick-quick-slow
D.DU DUDU D.DU DUDU | Building sixteenths
DUDU D.D. DUDU D.D. | Burst and settle
D... DUDU D... DUDU | Ring and burst
D..U .U.. D.DU D.D. | Hang on two
D... ..DU .UD. ..DU | Wide open spaces
D.D. .UDU D.D. .UDU | Skip two and four
D... D.D. .UDU D.D. | One skip on three
D..U ..DU .UD. D.DU | Late-night drive
D.DU .UD. .UDU D.D. | Two skips, double time
D... D..U ..DU D.DU | Slow build
DUDU D.DU DUDU D.DU | Nearly all of them
D.DU D.D. .UDU D.DU | Skip after eighths`],

    ['funk', 'Funk scratches', { 16: 'sixteenths' }, `
Dxxx Dxxx Dxxx Dxxx | Hit the beat
xxDx xxDx xxDx xxDx | Hit the and
xUxx xUxx xUxx xUxx | Hit the e
xxxU xxxU xxxU xxxU | Hit the a
DUxx DUxx DUxx DUxx | Front pair
xUDx xUDx xUDx xUDx | Middle pair
xxDU xxDU xxDU xxDU | Back pair
DxxU DxxU DxxU DxxU | Bookends
DxDx DxDx DxDx DxDx | Downs ring, ups scratch
xUxU xUxU xUxU xUxU | Ups ring, downs scratch
Dxxx xxDx Dxxx xxDx | Beat, then and
Dxxx xxxU xxDx xxxx | Three moving hits
DxxU xxDx xUxx Dxxx | Threes through the bar
DxxU xxDx DxxU xxDx | Three-three-two scratch
Dxxx xxDU xxxx xxDU | One, then two pairs
xxxx Dxxx xxxx Dxxx | Backbeat hits
xxxx DUxx xxxx DUxx | Backbeat pairs
Dxxx DUxx Dxxx DUxx | Hit, pair
D... xxxx D... xxxx | Ring one, scratch two
D..U xxxx D..U xxxx | Dotted hit, scratch
DU.. xxDU .... xxDU | Call and answer
D.xU .UxU D.xU .UxU | Folk strum turned funky
D.xU D.xU D.xU D.xU | Scratch on every and
D.x. D.xU D.x. D.xU | Lazy scratch
DxDU xUDx DxDU xUDx | Busy fingers
DUxU xUxx DUxU xUxx | Ups through the gaps
D... .... xxDU xxDU | Half a bar of silence
DUDx xxxx DUDx xxxx | Triple hit
DUDx xUxx xxDx xxxx | Triple hit, scattered
Dxxx xUxx xxDx xxxU | Walk through the beat
DxxU xUxx DxxU xUxx | Late pair of ups
xxDU xUxx xxDU xUxx | Across the beat
DxDx xUxU DxDx xUxU | Downs answer ups
.xDU .xDU .xDU .xDU | Air on the beat
D.xx D.xx D.xx D.xx | Ring and double scratch
DU.x DU.x DU.x DU.x | Pair and pop
DUxx xxDU DUxx xxDU | Front pair, back pair
D... x..U ..D. x... | Sparse pocket
D..U x..U ..DU x... | Slinky
D.DU x..U .UD. x..U | Greasy backbeat
D... x.DU .U.. x.DU | Room to breathe
DU.. x... DU.. x.DU | Short words
D.D. x.DU .UDU x.DU | Rooftop
D... x.DU D... x.DU | Chuck and flick
D.DU xUDU D.DU xUDU | Chucked sixteenths
D..U xUD. D..U xUD. | Dotted with a chuck`],

    ['latin', 'Latin and Caribbean', { 8: 'eighths', 16: 'sixteenths' }, `
B. DU D. D. | Bolero feel
B. .U D. D. | Habanera with a bass note
B. .U .. D. | Tresillo with a bass note
B. DU .U .U | Beach bass and ups
B. .. .U D. | Slow sway
BU .U bU .U | Bass, up, miss, up
B. .U D. b. | Habanera, bass at both ends
B. D. D. DU | Tango walk
B.DU b.DU B.DU b.DU | Cumbia-style chucka
B... D.DU b... D.DU | Slow cumbia feel
D..U D.DU D..U D.DU | Fiesta
D.DU .UD. .UD. .U.U | Samba feel
.UD. .UDU .UD. .UDU | Samba ups
.U.U D.DU .U.U D.DU | Carnival answer
DUxU D.xU DUxU D.xU | Rumba strum
D.xU DUxU D.xU DUxU | Rumba strum, turned round
D..U x.DU D..U x.DU | Beach-bar chuck
D..U x.D. D..U x.D. | Beach-bar chuck, simpler
B..U ..D. b..U ..D. | Baiao feel
B..U .... b..U ..D. | Baiao with a gap
B..U D.D. b..U D.D. | Habanera, double time
B..U x.DU b..U x.DU | Habanera with a chuck
D..U D.D. D..U D.D. | Habanera, all chords
D.DU .UD. D... D... | Cinquillo and two beats`],

    ['clave', 'Clave and two-bar Latin', { 16: 'twobars' }, `
D. .U .. D. .. D. D. .. | Son clave, three-two
.. D. D. .. D. .U .. D. | Son clave, two-three
D. .U .. .U .. D. D. .. | Rumba clave, three-two
.. D. D. .. D. .U .. .U | Rumba clave, two-three
D. .U .. D. .. D. .U .. | Bossa clave
.. D. .U .. D. .U .. D. | Bossa clave, turned round
B. DU .U D. B. DU .U DU | Island strum with bass
B. .U D. .U b. DU .U D. | Slow bossa feel
D. DU .U D. D. .. D. .. | Cinquillo and answer
D. .. D. .. D. DU .U D. | Answer and cinquillo
D. DU .U D. .U DU .U D. | Cinquillo over the bar
.U DU .U DU .U .U DU .U | Montuno feel`],

    ['two', 'Two-bar phrases', { 16: 'twobars' }, `
D. DU .U DU D. DU .U D. | Folk, then a stop
D. D. D. D. D. DU .U DU | March, then folk
D. DU .U DU D. D. D. D. | Folk, then march
D. D. D. D. D. D. DU DU | March and fill
D. .. .. .. D. DU .U DU | Ring a bar, strum a bar
D. DU .U DU D. .. .. .. | Strum a bar, ring a bar
D. DU .U .U .U DU .U DU | Over the bar line
D. .U .U .U D. DU .U DU | Float, then folk
D. D. .U DU D. DU .U DU | Kitchen table, then folk
D. DU .U DU DU DU DU DU | Folk with a full fill
D. DU .U D. D. DU DU DU | Island with a fill
D. .. D. .. D. DU D. DU | Halves, then moving
D. .U D. .U D. .U DU DU | Lantern with a fill
D. .U .. D. D. .U .. DU | Three-three-two with a pickup
D. .U .U D. .U .U DU DU | Long climb
D. D. DU D. D. D. DU DU | Small fill, big fill
D. x. D. x. D. xU .U xU | Plain chuck, fancy chuck
D. xU .U xU D. x. DU x. | Fancy chuck, plain chuck
D. xU D. xU D. xU .U x. | Chuck and tidy up
D. x. DU x. D. x. .U xU | Pickup, then float
B. D. b. D. B. DU b. DU | Boom-chuck, then boom-chucka
B. DU b. DU B. D. bb D. | Boom-chucka and a bass run
B. D. b. D. B. b. B. b. | Boom-chuck, then walk the bass
B. D. b. D. B. D. D. DU | Boom-chuck and a turnaround
D. .. .U .. D. .U .. .. | Very slow song
D. .. .. DU D. .. .. .. | One pickup in two bars
D. DU .. DU D. DU .U DU | Mind the gap, then folk
DU DU .U DU .U DU .U DU | River crossing, the long way
D. .U .. D. .U .. D. .U | Every third eighth
D. DU .U .. D. DU DU DU | Let it ring, then fill
DD DD DD DD D. D. D. D. | Eight downs, four downs
DD DD DD DD D. .. .. .. | Riff and stop
D. D. D. D. D. .. .. .. | Four and a long one
.. D. .. D. D. DU .U DU | Backbeat, then folk
D. .. DU .U D. .. DU DU | Late train, on time
DU D. DU D. DU DU DU D. | Skip rope
D. D. .U DU .U DU D. .. | Cross the line and rest
D. DU .U DU .U DU .U D. | Folk without a second one`],

    ['shuffle', 'Shuffle and blues', { 12: 'triplets' }, `
D.U D.U D.U D.U | Straight-ahead shuffle
D.. D.U D.. D.U | Easy shuffle
D.U D.. D.U D.. | Shuffle, plant, shuffle, plant
D.. D.. D.. D.U | Walking with a kick
D.. D.U ..U D.U | Swung folk strum
D.. D.U ..U D.. | Swung island strum
D.U ..U D.U ..U | Swung porch
D.. ..U ..U D.U | Swung campfire
D.. D.. ..U D.U | Swung kitchen table
..U ..U ..U ..U | Swung skank
... D.U ... D.U | Backbeat shuffle
D.x D.x D.x D.x | Choked shuffle
D.. x.U D.. x.U | Shuffle with a chuck
D.U x.U D.U x.U | Full shuffle with a chuck
D.. x.U ..U x.U | Swung coffeehouse
B.. D.U b.. D.U | Swing boom-chucka
B.. D.. b.. D.U | Swing boom-chuck
B.U D.U b.U D.U | Rolling swing bass
Dx. Dx. Dx. Dx. | Four short chops
D.. Dx. D.. Dx. | Long chop, short chop
D.U D.U ..U D.U | Skip the swung three
D.U D.U D.U D.. | Shuffle and stop
D.U D.. ..U D.U | Juke-joint skip
D.. ..U ... ... | Charleston
D.. ..U ... D.. | Charleston and four
D.. ..U D.. ..U | Double Charleston
... ..U ... ..U | Late comping
..U ... ..U ... | Early comping
DUD DUD DUD DUD | Slow-blues triplets
D.. DUD D.. DUD | Beat, triplet
DUD D.. DUD D.. | Triplet, beat
D.. D.. D.. DUD | Triplet turnaround
D.. DUD D.. D.U | Triplet and shuffle
DUD D.U DUD D.U | Triplet, shuffle, all the way
B.. DUD b.. DUD | Bass and triplet
D.. xUD D.. xUD | Muted triplet backbeat
D.. x.. D.. x.U | Slow blues with a chuck
DDD DDD DDD DDD | Doo-wop downs
DDD D.. DDD D.. | Doo-wop, half time
D.. D.. DUD DUD | Two beats, two triplets`],

    ['waltz', 'Waltz time (3/4)', { 6: 'waltz', 12: 'waltz16' }, `
D. D. D. | Plain waltz
D. DU DU | Classic waltz
D. D. DU | Waltz, up at the end
D. DU D. | Waltz, up in the middle
DU D. D. | Waltz, up at the start
DU DU DU | Full waltz
DU DU D. | Full waltz with a stop
DU D. DU | Waltz, breathe on two
D. .U DU | Floating waltz
D. DU .U | Waltz, late lift
D. .U D. | Waltz with one skip
D. .U .U | Waltz on the ups
DU .U DU | Spinning waltz
DU .U D. | Spin and land
D. .. D. | One and three waltz
D. .. DU | Long step, quick step
D. .. .U | Barely there
D. D. .. | Step, step, hold
D. DU .. | Step, quick, hold
D. D. .U | Two steps and a lift
B. D. D. | Oom-pah-pah
B. DU DU | Oom-pah-pah with ups
B. D. DU | Oom-pah-pah, late up
B. DU D. | Oom-pah-pah, early up
B. .U DU | Bass and floating waltz
B. b. D. | Two basses and a strum
B. D. b. | Bass at both ends
B. Dx Dx | Short pahs
B. x. x. | Bass and two chucks
D. x. x. | Strum and two chucks
D. xU xU | Chucked waltz
D. x. xU | Chucked waltz, late up
.. D. D. | Leave out the one
DD DD DD | Marching waltz
D... D.DU D.DU | Sixteenth waltz
D.DU D.DU D.DU | Rippling waltz
D... D.D. D.DU | Slow waltz with a flick
B... D.DU D.DU | Oom-pah-pah in sixteenths`],

    ['six', 'Six-eight', { 6: 'sixeight', 12: 'sixeight16' }, `
D.. D.. | Two big beats
D.. D.U | Rocking chair
D.U D.. | Rocking back
D.U D.U | Long-short, long-short
DUD DUD | Jig strum
DUD UDU | Strict down-up six
D.. DUD | Ring, then roll
DUD D.. | Roll, then ring
DDD DDD | Six downs
D.. DDD | Slow-dance six
D.U DUD | Lilt and roll
DUD D.U | Roll and lilt
D.. ..U | Boat on the water
B.. D.. | Bass and strum in six
B.. DUD | Bass and roll
B.. D.U | Bass and lilt
B.U D.U | Bass lilt, strum lilt
BUD DUD | Bass-note jig
BUD bUD | Two-bass jig
BDD bDD | Bass, strum, strum, twice
BDD DDD | One bass, five strums
D.. x.. | Six-eight backbeat
D.. x.U | Six-eight backbeat, lifted
D.. xUD | Chuck and roll
DUD xUD | Rolling chuck
D.U x.U | Lilting chuck
DU. DU. | Quick-long, quick-long
D.. DU. | Snap on four
D.D.DU D.D.DU | Six with a flick
D...DU D...DU | Ring and flick in six
D.DUDU D.DUDU | Rolling ballad
D...D. D.DUDU | Ballad that builds
D..... D.DUDU | Half ring, half roll
D.DUDU x.DUDU | Power ballad`],

    ['odd', 'Five and seven', { 10: 'five', 7: 'seven' }, `
D. D. D. D. D. | Five even beats
D. D. D. D. DU | Five with a lift
D. DU D. D. DU | Three plus two
D. DU DU D. DU | Waltz plus two
D. DU .U D. DU | Folk strum in five
D. .U .. D. D. | Cool five
D. .U .. D. DU | Cool five with a lift
DU DU DU DU DU | Full five
B. D. D. B. D. | Oom-pah-pah, oom-pah
B. DU DU b. DU | Oom-pah-pah in five, with ups
D. x. D. D. x. | Five with chucks
D. xU D. D. xU | Five with chucks and ups
D. D. D.. | Two, two, three
D. D. D.U | Seven with a lift
D. D. DUD | Seven with a roll
DU DU DUD | Full seven
DU D. D.U | Quick start in seven
D. DU D.U | Quick middle in seven
D. DU DUD | Seven, building
DU DU D.. | Seven with a long tail
D. D. DDD | Seven, all down
B. D. D.U | Bass note in seven
D. x. D.U | Seven with a chuck
D. x. DUD | Seven, chuck and roll
D. .U D.U | Seven, skipping the middle`],
  ];

  // harder: finer grids, odd bars, mutes, and up-strums that follow a missed down
  const HARD = { eighths: 0, twobars: 1, sixteenths: 1.5, triplets: 1, waltz: 0, waltz16: 1.5, sixeight: 0.5, sixeight16: 1.5, five: 1.5, seven: 2 };
  function level(meter, steps) {
    let n = HARD[meter] + (/x/.test(steps) ? 1 : 0) + (/[Bb]/.test(steps) ? 0.5 : 0);
    if (meter !== 'sixeight' && meter !== 'triplets') for (let i = 1; i < steps.length; i++) if (steps[i] === 'U' && steps[i - 1] === '.') n += 0.5;
    return n <= 0.5 ? 'Beginner' : n <= 2 ? 'Intermediate' : 'Advanced';
  }

  const groups = STYLES.map(([id, name, meters, text]) => ({
    id, name,
    list: text.trim().split('\n').map((line) => {
      const [a, title] = line.split(' | '), steps = a.replace(/ /g, ''), meter = meters[steps.length];
      return { id: id + ':' + steps, name: title, steps, meter, level: level(meter, steps) };
    }),
  }));
  const all = [].concat(...groups.map((g) => g.list));
  const meterOf = (p) => METERS[p.meter || 'eighths'];
  const WORD = { D: 'down', U: 'up', x: 'muted', B: 'bass note', b: 'next bass note', A: 'picked note', '.': 'miss' };

  window.StrumPatterns = {
    METERS, groups, all, meterOf,

    /** The strip of numbered boxes with arrows. */
    drawRow(row, p) {
      const M = meterOf(p); row.innerHTML = ''; row.dataset.meter = p.meter || 'eighths';
      row.style.setProperty('--steps', M.bar);
      M.labels.forEach((l, i) => { const b = App.h(`<span class="beat${M.clicks.includes(i % M.bar) ? ' on' : ''}">${l}</span>`), k = p.steps[i]; b.dataset.k = k; b.title = k === '.' ? '' : WORD[k][0].toUpperCase() + WORD[k].slice(1); row.appendChild(b); });
      row.setAttribute('role', 'img'); row.setAttribute('aria-label', M.name + ': ' + M.labels.map((l, i) => l + ' ' + WORD[p.steps[i]]).join(', '));
    },

    /** One line about the meter and any symbol that isn't an arrow. */
    note(p) {
      const M = meterOf(p), out = [M.name + '.'];
      if (M === METERS.sixeight || M === METERS.sixeight16) out.push('The tempo counts two big beats in a bar.');
      if (/x/.test(p.steps)) out.push('× is a muted strum: rest your hand on the strings so they click instead of ring.');
      if (/B/.test(p.steps)) out.push(/b/.test(p.steps) ? 'B is the lowest string of the chord on its own, b is the next string up.' : 'B is the lowest string of the chord on its own.');
      return out.join(' ');
    },

    /** Play one step on a chord (midi notes, low to high). */
    sound(k, midis, when, vel, upSpread) {
      if (k === 'D') Audio2.strum(midis, { when, vel });
      else if (k === 'U') Audio2.strum(midis.slice(-4), { when, dir: 'up', vel, spread: upSpread });
      else if (k === 'B' || k === 'b') Audio2.pluck(midis[k === 'b' ? 1 : 0], when, Math.min(1, vel * 1.15));
      else if (k === 'x') {
        const c = Audio2.ensure(); if (!c) return; const t = when == null ? c.currentTime : when;
        midis.forEach((m, i) => Audio2.pluck(m, t + i * 0.004, vel, { lp: 1500 })(t + 0.022));
      }
    },

    /** Two linked menus: style, then the patterns in it. Returns { get, set(id), refill(groups) }. */
    picker(styleSel, patSel, list, onPick) {
      let cur = null;
      const opt = (value, text) => { const o = document.createElement('option'); o.value = value; o.textContent = text; return o; };
      const group = () => list.find((g) => g.id === styleSel.value) || list[0];
      const fillPats = () => patSel.replaceChildren(...group().list.map((p) => opt(p.id, p.level ? `${p.name} · ${p.level}` : p.name)));
      const fillStyles = () => styleSel.replaceChildren(...list.map((g) => opt(g.id, `${g.name} (${g.list.length})`)));
      const take = () => { cur = group().list.find((p) => p.id === patSel.value) || group().list[0]; };
      styleSel.addEventListener('change', () => { fillPats(); take(); onPick(cur); });
      patSel.addEventListener('change', () => { take(); onPick(cur); });
      const api = {
        get: () => cur,
        set(id) { const g = list.find((x) => x.list.some((p) => p.id === id)) || list[0]; styleSel.value = g.id; fillPats(); if (g.list.some((p) => p.id === id)) patSel.value = id; take(); },
        refill(l, id) { list = l; fillStyles(); api.set(id); },
      };
      fillStyles(); api.set(list[0].list[0].id);
      return api;
    },
  };
})();
