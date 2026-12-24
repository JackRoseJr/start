/* More backing tracks for the Jam station, all original.
 * "# style" starts a style (names from band.js). Then one track per line: title | tempo | level (B, I, A) | chart, with " / " between the chart's lines. */
(function () {
  const TEXT = `
# pop
Paper Lanterns | 120 | I | Verse: Bm A G A x2 / Chorus: G A D A x2 / Bridge: G A D Bm
Second Coffee | 112 | B | Verse: Am F G Am x2 / Chorus: Dm G C F x2
Window Down | 106 | B | Verse: C G Em D x2 / Chorus: G Em C G x2
Borrowed Jacket | 108 | I | Verse: Bm A Em G x2 / Chorus: D G D A x2 / Bridge: Bm D G A
Tuesday Parade | 114 | I | Verse: C#m F#m B E x2 / Chorus: E A C#m A x2
Rooftop Radio | 112 | B | Verse: G D G C x2 / Chorus: Em D C G x2
Loose Change | 102 | I | Verse: Em Am D G / Verse: C Am B B / Chorus: Em Em C B x2 / Bridge: Em B C G
Postcard Weather | 112 | I | Verse: G Em Bm C / Verse: G Em D D / Chorus: Em C D C x2
Sidewalk Chalk | 84 | I | Verse: F#m B E C#m x2 / Chorus: E B D A / Chorus: E B C D
Green Light Home | 104 | I | Verse: D A Bm F#m x2 / Chorus: G F#m Em A x2 / Bridge: D F#m G G
Polaroid Sky | 92 | I | Verse: C G Am F x2 / Chorus: Am Dm Am E x2
Extra Blanket | 106 | B | Verse: C G F G x2 / Chorus: Dm Am G F x2
Corner Store | 104 | I | Verse: G C Bm C x2 / Chorus: Bm Em C D x2 / Bridge: G D Em Bm
Left on Maple | 96 | I | Verse: D Bm F#m A x2 / Chorus: Bm A D G x2
Good Enough Day | 112 | B | Verse: Dm Am F E x2 / Chorus: C F Dm E x2
Bus Stop Sun | 112 | I | Verse: G G D C x2 / Chorus: Em D Am C x2 / Bridge: C G Bm Em
Hand-Me-Down | 102 | I | Verse: Am F Em G x2 / Chorus: Dm F E Am x2
Lemon Season | 116 | B | Verse: C Dm G C x2 / Chorus: C Am C F x2
Quarter Past Nine | 96 | I | Verse: D A E E x2 / Chorus: D F#m Bm E x2 / Bridge: A E C#m D
Kite String | 96 | I | Verse: E A C#m Abm x2 / Chorus: A Abm F#m E x2
Small Town Satellite | 86 | B | Verse: G C Em D / Verse: G C Am D / Chorus: G D D C x2
Balcony Seats | 106 | B | Verse: G C Am C x2 / Chorus: C D C G x2 / Bridge: C Em D G
Wet Paint | 96 | I | Verse: Bm A D G x2 / Chorus: D Bm Em G x2
Four Leaf | 84 | I | Verse: C F G F / Verse: C F G G / Chorus: Em Am Dm G x2
Spare Key | 98 | I | Verse: Em Am C B x2 / Chorus: Em D G C x2 / Bridge: Em Am D Em
Late Checkout | 90 | I | Verse: F G Em Am / Verse: Dm G C C / Chorus: C Dm G C x2
Neon Umbrella | 112 | I | Verse: Bm G D D x2 / Chorus: D A Em G / Chorus: D A G A
Crosswalk | 110 | I | Verse: D Em D G x2 / Chorus: D A Bm G / Chorus: D A G G / Bridge: Em Bm A G
Sunday Shoes | 88 | I | Verse: Am G C Dm x2 / Chorus: Am Em F G x2
Matinee | 86 | I | Verse: Dm Bb A A x2 / Chorus: Dm Am Bb F / Chorus: Gm Dm Gm A
Passenger Side | 90 | I | Verse: Am Dm F G x2 / Chorus: Am C G F x2 / Bridge: Am C Dm E
Two Sugars | 104 | I | Verse: C Em D Am x2 / Chorus: Em Em C B x2
Confetti Weather | 106 | B | Verse: Am Em F G x2 / Chorus: C G F F x2
Porch Light On | 108 | I | Verse: A C#m B E x2 / Chorus: E A C#m A x2 / Bridge: A B Abm C#m
Runaway Balloon | 102 | B | Verse: Am Dm Am E x2 / Chorus: Am C Dm F x2
Carousel | 104 | I | Verse: Em C Am D x2 / Chorus: C D Bm Em x2
Sticker Album | 104 | I | Verse: Am C G Dm x2 / Chorus: Am Em Am G x2 / Bridge: F Dm Am E
Swim Lesson | 98 | I | Verse: Em B Am B x2 / Chorus: Em Am Em B x2
Headphones | 98 | B | Verse: D Em G D x2 / Chorus: D G Em G x2
Glass Elevator | 120 | I | Verse: D D G A x2 / Chorus: D D7 G Gm / Chorus: D A7 D A7 / Bridge: D Bm Em A
Mailbox Flag | 120 | B | Verse: D A D E x2 / Chorus: A D D E x2
Blue Bicycle | 116 | I | Verse: C#m D E A x2 / Chorus: A A E D x2
# rock
Gasoline Can | 142 | I | Verse: D5 G5 C5 D5 x2 / Chorus: D5 F#5 G5 D5 x2 / Bridge: D5 A5 G5 E5
Static Line | 108 | I | Verse: E B C#m F#m x2 / Chorus: E C A B x2
Red Brick Road | 126 | B | Verse: A5 D5 D5 E5 x2 / Chorus: A5 C5 G5 A5 x2
Last Exit North | 138 | I | Verse: A E F#m C#m x2 / Chorus: A C#m D A x2 / Bridge: A E Bm D
Amplifier Hum | 116 | B | Verse: A5 F5 G5 G5 x2 / Chorus: A5 A5 D5 E5 x2
Concrete Garden | 132 | B | Verse: A E Bm E x2 / Chorus: A D C#m D x2
Dead Battery | 122 | I | Verse: G5 B5 A5 D5 x2 / Chorus: G5 F5 D5 C5 x2 / Bridge: G5 F5 C5 C5
Steel Toe | 136 | I | Verse: D F Bb C x2 / Chorus: D G Em G x2
Overtime | 132 | B | Verse: B5 E5 F#5 B5 x2 / Chorus: B5 D5 A5 E5 x2
Chain Link | 102 | I | Verse: E A C#m Abm x2 / Chorus: E D A B x2 / Bridge: E Abm B A
Fourth Gear | 102 | I | Verse: E5 B5 D5 A5 x2 / Chorus: G5 D5 E5 C5 x2
Rattlecan | 114 | I | Verse: Am C G F x2 / Chorus: Dm F E Am x2
Cinder Block | 130 | I | Verse: Ab5 Eb5 Bb5 C5 x2 / Chorus: C5 A5 G5 F5 x2 / Bridge: C5 G5 D5 G5
Warehouse Lights | 126 | B | Verse: Em G D Am x2 / Chorus: Em Am Em B x2
No Vacancy Sign | 138 | I | Verse: A5 G5 E5 F5 x2 / Chorus: A5 F5 E5 G5 x2
Ten Dollar Tires | 124 | I | Verse: E D G A x2 / Chorus: E A C#m F#m x2 / Bridge: E D E A
Smokestack | 112 | I | Verse: Eb5 F5 G5 G5 x2 / Chorus: G5 Bb5 C5 C5 x2
Spare Parts | 142 | I | Verse: Am Am F E x2 / Chorus: Am C F G x2
Blown Speaker | 134 | I | Verse: G5 B5 C5 D5 x2 / Chorus: G5 D5 A5 D5 x2 / Bridge: G5 Bb5 Eb5 F5
Shift Change | 138 | I | Verse: E C D B x2 / Chorus: E C#m A E x2
Hazard Lights | 136 | I | Verse: Eb5 Bb5 F5 C5 x2 / Chorus: C5 Bb5 C5 Bb5 x2
Hard Shoulder | 128 | B | Verse: G Bb F C x2 / Chorus: C F Em G x2 / Bridge: Bb C F C
Dirt Lot Anthem | 138 | I | Verse: E5 C5 D5 E5 x2 / Chorus: E5 Ab5 A5 E5 x2
Rubber and Rust | 102 | B | Verse: G C D C x2 / Chorus: G Bb C G x2
Load-In | 126 | B | Verse: E5 Ab5 A5 A5 x2 / Chorus: E5 C5 A5 E5 x2 / Bridge: E5 E5 D5 D5
Busted Knuckle | 124 | B | Verse: Am Em F G x2 / Chorus: F G Em Am x2
Fuse Box | 144 | I | Verse: E5 E5 D5 A5 x2 / Chorus: E5 F#5 C#5 A5 x2
Weather Alarm | 126 | B | Verse: Am Am G F x2 / Chorus: Am G Am E x2 / Bridge: Am Am F E
Skeleton Crew | 136 | I | Verse: C5 A5 C5 F5 x2 / Chorus: C5 Bb5 F5 G5 x2
Jackknife | 104 | B | Verse: D G F#m G x2 / Chorus: D C Bb C x2
Kickstand | 118 | I | Verse: A5 E5 C#5 F#5 x2 / Chorus: A5 C#5 F#5 E5 x2 / Bridge: A5 G5 F5 E5
Welder's Mask | 108 | I | Verse: E E C#m B x2 / Chorus: E G D A x2
Quarter Mile | 142 | I | Verse: B5 E5 G5 F#5 x2 / Chorus: E5 B5 F#5 B5 x2
Scrapyard Saints | 120 | I | Verse: Bm D G F# x2 / Chorus: Bm F#m Em A x2 / Bridge: Bm Em D A
Torque | 124 | B | Verse: E5 C#5 B5 B5 x2 / Chorus: E5 A5 B5 C#5 x2
Fire Door | 106 | B | Verse: D F C D x2 / Chorus: D G Bb C x2
Burnt Toast | 104 | I | Verse: G5 D5 C5 F5 x2 / Chorus: G5 F5 E5 C5 x2 / Bridge: G5 F5 Bb5 C5
Railroad Spike | 124 | I | Verse: Am F Dm E x2 / Chorus: Am G C Dm x2
Payphone | 114 | B | Verse: G5 A5 G5 C5 x2 / Chorus: G5 A5 C5 G5 x2
Cracked Windshield | 142 | I | Verse: D F G C x2 / Chorus: D C F G x2 / Bridge: D C D C
Sawdust | 114 | I | Verse: C5 Bb5 F5 C5 x2 / Chorus: C5 F5 Eb5 Bb5 x2
# blues
Empty Icebox | 72 | B | Blues: A7 A7 A7 A7 / Blues: D7 D7 A7 A7 / Blues: E7 D7 A7 A7
Rent Day | 114 | I | Blues: G7 G7 G7 G7 / Blues: C7 C7 G7 G7 / Blues: Eb7 D7 G7 G7
Wrong Side of Monday | 122 | I | Blues: C C7 F7 Fm / Blues: C7 G7 C7 G7
Leaky Faucet | 64 | I | Blues: Cm7 Cm7 Cm7 Cm7 / Blues: Fm7 Fm7 Cm7 Cm7 / Blues: Dm7b5 G7 Cm7 G7
One Good Shoe | 124 | I | Blues: A7 D7 A7 A7 / Blues: D7 D7 A7 F#7 / Blues: Bm7 E7 A7 E7
Creaky Stair | 118 | B | Blues: E7 A7 E7 E7 / Blues: A7 A7 E7 E7 / Blues: B7 A7 E7 B7
Cold Biscuit | 72 | B | Blues: Am Am Am Am / Blues: Dm Dm Am Am / Blues: E Dm Am E
Mosquito Bite | 102 | I | Blues: D7 D7 D7 D7 / Blues: G7 G7 D7 D7 / Blues: Bb7 A7 D7 D7
Long Way to Payday | 88 | B | Blues: E7 E7 E7 E7 / Blues: A7 A7 E7 E7 / Blues: B7 A7 E7 E7
Broken Porch Swing | 64 | I | Blues: C9 C9 C9 C9 / Blues: F9 F9 C9 C9 / Blues: G9 F9 C9 G9
Three-Legged Stool | 90 | I | Blues: Gm7 Gm7 Gm7 Gm7 / Blues: Cm7 Cm7 Gm7 Gm7 / Blues: Am7b5 D7 Gm7 D7
Bad Transmission | 118 | I | Blues: G G7 C7 Cm / Blues: G7 D7 G7 D7
Mud on the Mat | 68 | B | Blues: D7 D7 G7 G7 / Blues: D7 A7 D7 A7
Rusty Skillet | 114 | I | Blues: Dm7 Dm7 Dm7 Dm7 / Blues: Gm7 Gm7 Dm7 Dm7 / Blues: Bb7 A7 Dm7 A7
Half a Sandwich | 120 | B | Blues: A7 A7 A7 A7 / Blues: D7 D7 A7 A7 / Blues: E7 E7 A7 E7
Flat Tire Shuffle | 72 | B | Blues: G7 G7 G7 G7 / Blues: C7 C7 G7 G7 / Blues: D7 D7 G7 D7
Burnt Coffee | 96 | I | Blues: B7 E7 B7 B7 / Blues: E7 E7 B7 B7 / Blues: F#7 E7 B7 F#7
Late Again | 96 | I | Blues: Cm7 Cm7 Cm7 Cm7 / Blues: Fm7 Fm7 Cm7 Cm7 / Blues: Ab7 G7 Cm7 G7
Humid Night | 66 | I | Blues: E7 A7 E7 E7 / Blues: A7 A7 Abm7 C#7 / Blues: F#m7 B7 E7 C#7
Barber Chair | 88 | B | Blues: E7 A7 E7 E7 / Blues: A7 B7 E7 E7
Slow Elevator | 104 | I | Blues: Dm7 Gm7 Dm7 Dm7 / Blues: Gm7 Gm7 Dm7 Dm7 / Blues: Bb7 A7 Dm7 Dm7
Catfish Moon | 76 | I | Blues: C7 C7 C7 C7 / Blues: F7 F7 C7 C7 / Blues: Ab7 G7 C7 C7
Pawn Ticket | 118 | I | Blues: B7 B7 B7 B7 / Blues: E7 Em B7 B7 / Blues: F#7 E7 B7 F#7
Hole in My Bucket Hat | 126 | I | Blues: C7 C7 F7 F7 / Blues: C7 G7 C7 G7
Dog Ate the Letter | 72 | B | Blues: Em7 Am7 Em7 Em7 / Blues: Am7 Am7 Em7 Em7 / Blues: C7 B7 Em7 Em7
Train Whistle Two | 122 | I | Blues: C7 C7 C7 C7 / Blues: F7 F7 C7 C7 / Blues: G7 F7 C7 C7
Low Tide Mama | 120 | I | Blues: B9 B9 B9 B9 / Blues: E9 E9 B9 B9 / Blues: F#9 E9 B9 F#9
Unpaid Parking | 72 | I | Blues: Em Em Em Em / Blues: Am Am Em Em / Blues: B Am Em B
Kitchen Light | 124 | B | Blues: E7 E7 E7 E7 / Blues: A7 A7 E7 E7 / Blues: B7 A7 E7 B7
Thin Walls | 120 | I | Blues: D D7 G7 Gm / Blues: D7 A7 D7 A7
Lost Umbrella | 74 | B | Blues: E7 B7 A7 A7 / Blues: E7 B7 E7 B7
Wet Matches | 110 | I | Blues: Am7 Dm7 Am7 Am7 / Blues: Dm7 Dm7 Am7 Am7 / Blues: F7 E7 Am7 Am7
Ceiling Fan | 126 | I | Blues: C7 F7 C7 C7 / Blues: F7 F7 C7 C7 / Blues: G7 F7 C7 G7
Gravel Driveway | 74 | I | Blues: E E E E7 / Blues: A A E E / Blues: B A E E
Old Refrigerator | 104 | I | Blues: Am7 Am7 Am7 Am7 / Blues: Dm7 Dm7 Am7 Am7 / Blues: Bm7b5 E7 Am7 E7
Bottom Drawer | 120 | B | Blues: G7 C7 G7 G7 / Blues: C7 C7 G7 G7 / Blues: D7 C7 G7 D7
Sidewalk Sale | 70 | I | Blues: B7 B7 E7 E7 / Blues: B7 F#7 B7 F#7
Church Fan | 98 | I | Blues: B B B B7 / Blues: E E B B / Blues: F# E B B
Rubber Check | 86 | I | Blues: Gm7 Cm7 Gm7 Gm7 / Blues: Cm7 Cm7 Gm7 Gm7 / Blues: Eb7 D7 Gm7 Gm7
Three A.M. Eggs | 72 | I | Blues: E7 C#7 F#7 B7 / Blues: E7 A7 E7 B7
Worn-Out Welcome | 100 | B | Blues: G7 G7 G7 G7 / Blues: C7 C7 G7 E7 / Blues: A7 D7 G7 D7
# ballad
Candle End | 74 | I | Verse: Am Dm G C x2 / Chorus: Am G C F / Chorus: Dm Am E E / Bridge: Am Am G F
Snow on the Sill | 68 | B | Verse: C D G D x2 / Chorus: G C C D x2
Last Dance Hall | 74 | I | Verse: G Bm Em C / Verse: G Bm C D / Chorus: G G C C x2
Letters in a Drawer | 60 | I | Verse: Am C F G x2 / Chorus: Am Dm E E x2 / Bridge: Dm Am F E
Quiet House | 62 | I | Verse: F Gm Am Bb x2 / Chorus: F C Am Bb x2
Slow Tide | 68 | B | Verse: C F C G x2 / Chorus: C G F G x2
Morning After Rain | 64 | I | Verse: Bm Bm Em Em x2 / Chorus: Bm A Em Bm x2 / Bridge: Em G A Bm
Half-Asleep | 76 | B | Verse: F G Am G x2 / Chorus: C Em F G x2
Silver Frame | 74 | I | Verse: Bm A G D x2 / Chorus: Bm G A D x2
When the Lamps Go | 72 | I | Verse: D A C#m F#m x2 / Chorus: D E D A x2 / Bridge: A F#m A E
Faraway Porch | 70 | I | Verse: Dm Gm A A x2 / Chorus: Dm C Gm Dm x2
Winter Coat | 62 | B | Verse: Am Dm C G x2 / Chorus: Am G F G x2
Paper Boat | 58 | I | Verse: Em G Bm A x2 / Chorus: D D A G x2 / Bridge: G Bm A D
Long Goodbye Road | 72 | B | Verse: C F Em F x2 / Chorus: Dm F C G x2
Soft Landing | 60 | I | Verse: Em G D Am x2 / Chorus: Em Am Bm C x2
Empty Chairs at Noon | 68 | I | Verse: G Bm Am D x2 / Chorus: C G C D x2 / Bridge: G Am D C
First Frost | 64 | B | Verse: G C Am C x2 / Chorus: G D G C x2
Harbor Lamp | 74 | B | Verse: Am F G Am x2 / Chorus: Am Dm Am E x2
Seventeen Winters | 60 | I | Verse: Am E Am G x2 / Chorus: Dm Am E Am x2 / Bridge: Am F C G
Bedtime Story | 66 | I | Verse: Dm Dm Bb C x2 / Chorus: Dm F Gm A x2
The Other Window | 76 | I | Verse: C G D Em x2 / Chorus: Em B Em D x2
Still Water | 60 | I | Verse: C G Am Em / Verse: F C Dm G / Chorus: C Am Em F x2 / Bridge: Am F G C
Old Photograph | 74 | B | Verse: C Em F G x2 / Chorus: C C F G x2
November Garden | 62 | I | Verse: F Gm C F x2 / Chorus: Dm Gm C F x2
Hush Now | 68 | I | Verse: G A F#m Bm x2 / Chorus: Bm F#m Bm A x2 / Bridge: Bm A Em Bm
Lantern on the Hill | 72 | I | Verse: Bm G D A / Verse: Em G A A / Chorus: D B7 E7 A7 / Chorus: D G D A7
Fading Ink | 70 | I | Verse: Am Em F C x2 / Chorus: F Em Dm G x2
Two Cups | 60 | B | Verse: C Am C G x2 / Chorus: Dm G Em Am x2 / Bridge: C Em Am G
Moon Over the Mill | 62 | I | Verse: F Bb Dm C / Verse: F Bb Gm C / Chorus: F A7 Dm Bb / Chorus: F C Bb C
Keepsake | 68 | B | Verse: C F G Dm x2 / Chorus: Am G F F x2
Slow Train South | 58 | I | Verse: G A G D x2 / Chorus: D D Bm A x2 / Bridge: D D Bm G
Folded Map | 66 | B | Verse: D A G D x2 / Chorus: G D G A x2
Almost Home | 66 | I | Verse: G Bm D A x2 / Chorus: Bm G A G x2
White Linen | 62 | I | Verse: Dm F Am Gm x2 / Chorus: Dm C Gm A x2 / Bridge: Dm F C Gm
Evening Star | 62 | I | Verse: Dm Bb Gm C x2 / Chorus: Gm Dm Bb A x2
Autumn Stairs | 68 | I | Verse: D Bm A A x2 / Chorus: Bm A G A x2
Waiting Room | 64 | I | Verse: Am Dm G Am x2 / Chorus: Am C Em Dm x2 / Bridge: Am G Dm F
The Long Hallway | 62 | I | Verse: Am C Dm E x2 / Chorus: Am Em Am G x2
Feather | 64 | I | Verse: Dm Em F G x2 / Chorus: G Am F C x2
Cedar Chest | 74 | I | Verse: G Am Bm C / Verse: G Am C D / Chorus: Bm Em Am D x2 / Bridge: G G D C
Tall Grass | 60 | B | Verse: F Am G Dm x2 / Chorus: Am Dm Am E / Chorus: Am Dm E Am
Lullaby for a Dog | 72 | I | Verse: G D Bm A x2 / Chorus: Bm G D A / Chorus: Bm G A A
# reggae
Coconut Stand | 86 | B | Verse: Am G Am G x2 / Chorus: C G F G x2 / Bridge: F C G Am
Hammock Weather | 86 | I | Verse: Em Em Bm Bm x2 / Chorus: Em D G Am x2
Sandy Floor | 74 | I | Verse: Bm G A Bm x2 / Chorus: G A Bm D x2
Slow Boat | 78 | I | Verse: F Am G C x2 / Chorus: C Ab C Ab x2 / Bridge: F C G Am
Mango Season | 88 | B | Verse: G Em D C x2 / Chorus: G C Am D x2
Easy Tide | 68 | I | Verse: Em B C Am x2 / Chorus: Em C Am D x2
Sunburn | 88 | B | Verse: Am D Em C x2 / Chorus: G C G C x2 / Bridge: G Am G C
Driftwood | 76 | I | Verse: D D D G x2 / Chorus: D Em F#m G x2
Barefoot Market | 76 | I | Verse: A Bb A Bb x2 / Chorus: D A D E x2
Salt Breeze | 80 | B | Verse: Am Am Dm Dm x2 / Chorus: Dm Am E Am x2 / Bridge: Am G Am E
Tin Can Steel | 76 | I | Verse: C Am Em B x2 / Chorus: Em Am Em Am x2
Fisherman's Lunch | 72 | B | Verse: G D G A x2 / Chorus: D G A G x2
Shade Tree | 88 | B | Verse: C G C F x2 / Chorus: G Am F C x2 / Bridge: C Dm F G
Lazy Pelican | 72 | I | Verse: Bm D G F# x2 / Chorus: G A F#m Bm x2
Yellow Umbrella | 68 | I | Verse: D F#m A Bm x2 / Chorus: A Bm G D x2
Beach Fire | 78 | B | Verse: C F Em F x2 / Chorus: Am Em F G x2 / Bridge: F Em Am G
Warm Rain | 72 | B | Verse: Am G F F x2 / Chorus: F Dm Am E x2
Banana Boat Late | 74 | I | Verse: A A E E x2 / Chorus: D A Bm E x2
Harbor Town | 78 | I | Verse: Em G Am B x2 / Chorus: Em Em Am B x2 / Bridge: Em Am B B
Seashell Phone | 70 | I | Verse: D A A G x2 / Chorus: G A Bm D x2
Turtle Pace | 78 | I | Verse: Em D C B x2 / Chorus: Em C D D x2
Low Clouds | 78 | B | Verse: Am G F F x2 / Chorus: Em F G C x2 / Bridge: Am Em F G
Papaya | 78 | B | Verse: C Em F G x2 / Chorus: C F G Dm x2
Lagoon | 72 | I | Verse: D D A G x2 / Chorus: D G A Bm x2
Ferry Line | 88 | I | Verse: Bm E C#m F#m x2 / Chorus: A D F#m C#m x2 / Bridge: D C#m F#m E
Hibiscus | 78 | B | Verse: G Am Em C x2 / Chorus: C D Em D x2
Rum Cake | 86 | I | Verse: G A Bm D x2 / Chorus: D G Bm G x2
Sun-Dried | 82 | B | Verse: Am Am Am G x2 / Chorus: Am Em Dm E x2 / Bridge: Am Am Dm E
Tide Table | 70 | I | Verse: Dm C F Gm x2 / Chorus: Dm Dm Gm Am x2
Palm Shadow | 86 | I | Verse: C Bm Am D x2 / Chorus: G C Em C x2
Open Shutters | 78 | B | Verse: G Em G D x2 / Chorus: G G F F x2 / Bridge: C D Em G
Flip-Flop | 82 | I | Verse: Em Em Am B x2 / Chorus: Em Am C D x2
Reef | 86 | I | Verse: D Em F#m A x2 / Chorus: A G D D x2
Afternoon Nap | 76 | I | Verse: C G F Dm x2 / Chorus: C C Eb Eb x2 / Bridge: Am G C F
Coral Street | 78 | I | Verse: D G A Bm x2 / Chorus: Em A Bm G x2
Sugarcane | 70 | I | Verse: Em Bm A G x2 / Chorus: D Em A G x2
Two Hammocks | 70 | I | Verse: Em Bm Am D x2 / Chorus: Em Em D C x2 / Bridge: Em Am Bm C
Island Mail | 76 | I | Verse: Em Em A A x2 / Chorus: Em Bm Am D x2
Kingfisher | 82 | I | Verse: F#m Bm G A x2 / Chorus: D Em G D x2
Boat Paint | 76 | I | Verse: D Bm F#m G x2 / Chorus: D F#m G G x2 / Bridge: D G G A
Lime and Salt | 82 | B | Verse: Am Dm F E x2 / Chorus: Dm F E Am x2
Sandbar | 84 | I | Verse: Em B C G x2 / Chorus: Em Em C B x2
# funk
Greasy Spoon | 112 | I | Groove: G G7 C Cm x2 / Bridge: Cmaj7 B7 Em7 G7 x2 / Break: Gmaj7 B7 Em7 G7
Elbow Room | 112 | I | Groove: F#m7 Fmaj7 Em7 A7 x2 / Bridge: Dmaj7 Cmaj7 Dmaj7 Cmaj7 x2
Bell Bottom Breakfast | 94 | I | Groove: Dmaj7 Em7 Dmaj7 Gmaj7 x2 / Bridge: D7 G7 D7 G7 x2
Sock Drawer | 108 | A | Groove: Dmaj7 C#m7 F#m7 E7 x2 / Bridge: Amaj7 E7 F#m7 Dmaj7 x2 / Break: A F#m Bm7 Esus4
Loose Caboose | 112 | I | Groove: Bm7 C#m7 Dmaj7 E7 x2 / Bridge: Amaj7 C#m7 Dmaj7 E7 x2
Rubber Soles | 94 | I | Groove: Bm7 C#m7 Dmaj7 C#m7 x2 / Bridge: Bm Bm6 Bm Bm6 x2
Hot Plate | 98 | I | Groove: D E7 G D x2 / Bridge: Dmaj7 Gmaj7 Dmaj7 Gmaj7 x2 / Break: Em7 F#m7 Gmaj7 A7
Sideways | 94 | I | Groove: Gm7 Gm7 C9 C9 x2 / Bridge: Gm7 C7 Gm7 F x2
Pocket Lint | 114 | I | Groove: Em7 Bm7 Am7 D7 x2 / Bridge: Gmaj7 G7 Cmaj7 Cm x2
Double Parked | 112 | I | Groove: Em7 A7 Em7 A7 x2 / Bridge: D G D7 G x2 / Break: Gmaj7 F#7 Bm7 D7
Jelly Jar | 104 | I | Groove: C C7 C C7 x2 / Bridge: Em7 Ebmaj7 Dm7 G7 x2
Chicken Scratch Fever Dream | 110 | I | Groove: C#m F#m7 B7 E x2 / Bridge: Abm7 Gmaj7 F#m7 B7 x2
Mirror Ball | 104 | I | Groove: Em7 D7 Cmaj7 Bm7 x2 / Bridge: G7 G7 F7 F7 x2 / Break: Cmaj7 Bm7 Am7 Gmaj7
Fat Tuesday Leftovers | 94 | A | Groove: C#m7 Amaj7 F#m7 Ab7 x2 / Bridge: Emaj7 Dmaj7 Emaj7 Dmaj7 x2
Corner Pocket | 94 | I | Groove: Gmaj7 Em7 Am7 D7 x2 / Bridge: Em7 Cmaj7 Am7 B7 x2
Wah Factory | 110 | I | Groove: Gmaj7 F#m7 Em7 A7 x2 / Bridge: Dmaj7 Bm7 Dmaj7 Bm7 x2 / Break: Dmaj7 F#7 Bm7 D7
Platform Shoes | 90 | I | Groove: D7 D7 G7 G7 x2 / Bridge: Gmaj7 A7 F#m7 Bm7 x2
Spin Cycle | 98 | I | Groove: Cmaj7 B7 Em7 G7 x2 / Bridge: Em7 Am7 D7 Gmaj7 x2
Shoelace | 104 | A | Groove: Amaj7 Gmaj7 Amaj7 Gmaj7 x2 / Bridge: Amaj7 E7 F#m7 Dmaj7 x2 / Break: C#m7 F#m7 Bm7 E7
Tight Squeeze | 114 | I | Groove: Am7 Am7 D7 D7 x2 / Bridge: Am7 Bm7 Am7 Bm7 x2
Laundromat | 94 | I | Groove: Dm7 Am7 Dm7 Am7 x2 / Bridge: Dm7 Em7 Fmaj7 Em7 x2
Peppermill | 108 | I | Groove: Dm7 G7 Em7 Am7 x2 / Bridge: C Am Dm7 Gsus4 x2 / Break: Dm7 G7 Cmaj7 Fmaj7
Hop the Turnstile | 102 | I | Groove: Gmaj7 Cmaj7 Am7 D7 x2 / Bridge: Cmaj7 Bm7 Am7 Gmaj7 x2
Shag Carpet | 104 | I | Groove: Amaj7 A7 Dmaj7 Dm x2 / Bridge: Bm7 E7 C#m7 F#m7 x2
Backseat Driver | 110 | I | Groove: Gmaj7 Bm7 Cmaj7 D7 x2 / Bridge: Gmaj7 Em7 Am7 D7 x2 / Break: G B7 C Cm
Hip Pocket | 110 | I | Groove: Bm7 Bm7 C#m7 C#m7 x2 / Bridge: Bm7 E7 Bm7 A x2
Bubble Wrap | 92 | I | Groove: C Am Dm7 Gsus4 x2 / Bridge: Cmaj7 Fmaj7 Em7 Am7 x2
Disco Nap | 100 | I | Groove: Cmaj7 Bbmaj7 Fmaj7 Cmaj7 x2 / Bridge: Dm7 Dm7 G7 G7 x2 / Break: Cmaj7 Fmaj7 Dm7 G7
Extra Hot Sauce | 92 | I | Groove: Amaj7 Amaj7 F#m7 F#m7 x2 / Bridge: A C#7 D Dm x2
Rug Burn | 90 | B | Groove: Cmaj7 Cmaj7 Em7 Em7 x2 / Bridge: Dm7 Em7 Am7 G7 x2
Traffic Cone | 102 | I | Groove: Em7 Em7 Cmaj7 Cmaj7 x2 / Bridge: Em7 F#m7 Gmaj7 F#m7 x2 / Break: Em7 A7 Em7 D
Boogaloo Bus | 96 | I | Groove: E7 E7 D7 D7 x2 / Bridge: Emaj7 Dmaj7 Amaj7 Emaj7 x2
Slick Floor | 104 | B | Groove: Em7 A7 Em7 D x2 / Bridge: Em7 Em7 Cmaj7 Cmaj7 x2
Crosstown Stroll | 110 | I | Groove: C9 C9 F9 F9 x2 / Bridge: Em7 Ebmaj7 Dm7 G7 x2 / Break: Cmaj7 Bbmaj7 Fmaj7 Cmaj7
Bottle Cap | 94 | I | Groove: E Ab7 C#m A x2 / Bridge: Abm7 Gmaj7 F#m7 B7 x2
Toe Tapper | 90 | I | Groove: Amaj7 B7 Emaj7 C#m7 x2 / Bridge: E E7 A Am x2
Squeaky Clean | 90 | I | Groove: Gm Gm6 Gm Gm6 x2 / Bridge: Gm7 C7 Gm7 F x2 / Break: Gm7 Am7 Bbmaj7 Am7
Doorman | 112 | I | Groove: Gm7 Cm7 Gm7 Cm7 x2 / Bridge: Gm7 Am7 Bbmaj7 Am7 x2
Sweet Potato | 94 | I | Groove: Amaj7 F#m7 Dmaj7 E7 x2 / Bridge: Bm7 C#m7 F#m7 E7 x2
Funk in the Trunk | 106 | I | Groove: Dmaj7 Dm C#m7 F#m7 x2 / Bridge: A D A7 D x2 / Break: Dmaj7 C#m7 Bm7 E7
Snack Machine | 106 | I | Groove: Dmaj7 Em7 Dmaj7 Em7 x2 / Bridge: Dmaj7 Gmaj7 Em7 A7 x2
Cufflinks | 90 | I | Groove: F#m7 B7 Emaj7 Amaj7 x2 / Bridge: Abm7 C#m7 F#m7 B7 x2
# country
Fence Line | 136 | I | Verse: G G C G / Verse: D C G G / Chorus: C G D7 G x2 / Bridge: G G7 C D7
Tailgate Supper | 110 | B | Verse: G G D D / Verse: D D G G / Chorus: G C G D7 x2
County Road Nine | 130 | B | Verse: G Em C D7 x2 / Chorus: G G C G / Chorus: G G D G
Feed Store | 128 | B | Verse: C F C G / Verse: C F G C / Chorus: C C G G / Chorus: G G C C
Muddy Pickup | 122 | I | Verse: E E E B / Verse: B B B E / Chorus: A E B E / Chorus: A B E E
Harvest Dance | 122 | B | Verse: C G7 C F x2 / Chorus: G G C C / Chorus: F G C C
Blue Heeler | 130 | B | Verse: G C D7 G x2 / Chorus: G D7 D7 G x2 / Bridge: G E7 A7 D7
Barn Cat | 120 | B | Verse: A E7 E7 A x2 / Chorus: E E A A / Chorus: D E A A
Dry Creek | 116 | I | Verse: F#7 B7 E7 A7 x2 / Chorus: D D A7 A7 x2
Two-Step Tuesday | 100 | I | Verse: D G D D / Verse: D A A D / Chorus: D F#7 B7 E7 / Chorus: A7 A7 D D
Cornbread | 100 | I | Verse: G B7 E7 A7 / Verse: D7 D7 G G / Chorus: G D Em C / Chorus: G D D G
Hayride | 102 | I | Verse: A Bm E7 A x2 / Chorus: A A A E / Chorus: E E E A
Old Red Tractor | 124 | B | Verse: D7 D7 G G x2 / Chorus: C G D7 G x2 / Bridge: G Em C D7
Mason Jar | 124 | I | Verse: G D A D / Verse: G A D D / Chorus: D F#7 G A x2
Church Picnic | 94 | B | Verse: C G D7 G x2 / Chorus: G Em A7 D7 x2
Wildflower Ditch | 96 | B | Verse: D D A A / Verse: E E A A / Chorus: E7 E7 A A x2 / Bridge: A D E7 A
Screen Door Slam | 100 | B | Verse: G G Em Em / Verse: C D G G / Chorus: G C G G / Chorus: G D D G
Rodeo Clown | 112 | I | Verse: E B E B / Verse: E B B E / Chorus: B7 B7 E E x2
Cattle Guard | 120 | B | Verse: D D G G / Verse: C D G G / Chorus: G G7 C D7 x2 / Bridge: G D7 G C
Fishing Hole | 100 | B | Verse: D D A7 D x2 / Chorus: D B7 E7 A7 x2
Horseshoe | 108 | B | Verse: A A D D / Verse: E E A A / Chorus: A D E7 A x2
Windmill | 110 | B | Verse: D G A D / Verse: G D A D / Chorus: D D G D / Chorus: A G D D
Sweet Tea | 116 | B | Verse: E A E B7 x2 / Chorus: E E7 A B7 x2
Back Forty | 98 | I | Verse: C A7 D7 G7 x2 / Chorus: C C7 F G7 x2
Mama's Quilt | 124 | B | Verse: G C A7 D7 x2 / Chorus: G Em C D7 x2 / Bridge: G Em A7 D7
Dusty Boots | 128 | I | Verse: D F#7 G A x2 / Chorus: D B7 E7 A7 x2
Farm Auction | 130 | B | Verse: G G C G / Verse: C G D G / Chorus: G G7 C C / Chorus: G D G G
Pecan Pie | 110 | I | Verse: Am Em Dm E x2 / Chorus: Am Dm F G x2 / Bridge: Am F Dm E
Honeysuckle | 96 | I | Verse: E E B7 B7 x2 / Chorus: E A F#7 B7 x2
Rooster Alarm | 118 | B | Verse: C C C F / Verse: F C G C / Chorus: G7 G7 C C x2
Gravel and Grace | 124 | I | Verse: A A7 D Dm / Verse: A E A A / Chorus: A E F#m D / Chorus: A E E A
Coffee Can | 122 | B | Verse: D D7 G G / Verse: D A D D / Chorus: D D G A7 x2
State Fair | 136 | I | Verse: G D Em C / Verse: G D D G / Chorus: G G D7 G x2
Bluebird Fence | 94 | I | Verse: E E B E / Verse: A E B E / Chorus: B B E E / Chorus: A B E E
Saddle Soap | 108 | B | Verse: Am Am Dm E x2 / Chorus: Am Em Dm G x2
Prairie Wind | 102 | B | Verse: C C F C / Verse: C C G C / Chorus: F C G C / Chorus: F G C C
Fiddle Case | 98 | B | Verse: G G7 C G x2 / Chorus: G D7 D7 G x2 / Bridge: D7 D7 G G
Grandpa's Truck | 94 | B | Verse: C C D7 D7 / Verse: G7 G7 C C / Chorus: C C7 F G7 x2
Longhorn | 136 | I | Verse: Em Bm C Am x2 / Chorus: Em Em C D x2
Clothesline Sunday | 128 | B | Verse: D D G A7 x2 / Chorus: A A D D / Chorus: G A D D / Bridge: D G A7 D
Whittling | 120 | I | Verse: G C Am B x2 / Chorus: Em G C B x2
# swing
Brass Doorknob | 122 | A | A: Abmaj7 G7 Cm7 Cm7 x2 / B: Cm7 Fm7 Dm7b5 G7 x2 / Tag: Dm7b5 G7 Cm7 Cm7
Tuxedo Rental | 132 | I | A: Dm7 G7 Cmaj7 Fmaj7 x2 / B: Bm7b5 E7 Am7 F7 x2
Hat Check | 164 | A | A: Gmaj7 G7 Cmaj7 Cm / A: Bm7 E7 Am7 D7 / B: Gmaj7 Bb7 Am7 Ab7 x2
Midnight Elevator | 124 | A | A: A7 D7 G7 C7 / A: Fmaj7 Fmaj7 Gm7 C7 / B: F6 D7 G7 C7 x2 / Tag: Fmaj7 Bb7 Am7 D7
Olive on a Toothpick | 126 | A | A: Fm7 Bb7 Gm7 C7 / A: Fm7 Bb7 Eb6 Eb6 / B: Ebmaj7 Am7b5 D7 Gm7 x2
Taxi in the Rain | 152 | A | A: Fmaj7 Eb7 Fmaj7 D7 x2 / B: A7 D7 G7 C7 / B: Fmaj7 Fmaj7 Gm7 C7
Bow Tie | 148 | A | A: Gmaj7 Bb7 Eb7 Ab7 x2 / B: B7 E7 A7 D7 / B: Gmaj7 Gmaj7 Am7 D7 / Tag: Gmaj7 E7 Am7 D7
Uptown Ferry | 156 | A | A: Ebmaj7 F#7 Fm7 E7 x2 / B: Ebmaj7 Cm7 F7 Bb7 x2
Velvet Curtain | 138 | A | A: Bbmaj7 Em7b5 A7 Dm7 x2 / B: Cm7 F7 Bbmaj7 G7 x2
Cigarette Girl's Day Off | 146 | A | A: Am7 Ab7 Gmaj7 Gmaj7 x2 / B: Am7 D7 Gmaj7 Em7 x2 / Tag: Bm7 E7 Am7 D7
Checkered Floor | 134 | A | A: Am7b5 D7 Gm6 Gm6 x2 / B: Gm7 Eb7 Am7b5 D7 x2
Penthouse Plumbing | 120 | I | A: Gm7 C7 Am7 D7 x2 / B: Gm7 C9 Fmaj7 D7 x2
Three Martini Lunch | 134 | I | A: Dm7 Gm7 Em7b5 A7 x2 / B: Dm7 C7 Bbmaj7 A7 x2 / Tag: Em7b5 A7 Dm7 Dm7
Doorbell | 108 | I | A: Am7 F7 Bm7b5 E7 x2 / B: Am7 Dm7 G7 Cmaj7 x2
Snap Brim | 160 | A | A: Dm7 Gm7 C7 Fmaj7 / A: Bbmaj7 Em7b5 A7 Dm7 / B: Em7b5 A7 Dm7 Dm7 x2
Revolving Door | 158 | A | A: Am7 D7 G6 G6 x2 / B: Gmaj7 Gmaj7 Am7 D7 / B: Bm7 E7 Am7 D7 / Tag: Gmaj7 C#m7b5 F#7 Bm7
Late Set | 142 | A | A: Ebmaj7 Cm7 F7 Bb7 x2 / B: Ebmaj7 C7 Fm7 Bb7 x2
Bass Player's Birthday | 108 | A | A: Dm7 Gm7 C7 Fmaj7 x2 / B: Gm7 C7 Fmaj7 Bbmaj7 / B: Em7b5 A7 Dm7 Dm7
Swizzle Stick | 148 | A | A: Em7b5 A7 Dm7 Bb7 x2 / B: Bb7 A7 Dm7 Gm7 x2 / Tag: Dm7 Gm7 Em7b5 A7
Bellhop | 110 | I | A: Gm7 C7 Fmaj7 Fmaj7 / A: Gm7 C7 Fmaj7 D7 / B: Am7 D7 Gm7 C7 x2
Second Encore | 150 | A | A: Ebmaj7 Ab7 Gm7 C7 x2 / B: Fm7 Bb7 Gm7 C7 / B: Fm7 Bb7 Eb6 Eb6
Two-Tone Shoes | 146 | A | A: Bm7 E7 Am7 Ab7 x2 / B: Cmaj7 F7 Gmaj7 Gmaj7 x2 / Tag: Gmaj7 F7 Gmaj7 E7
Cocktail Napkin | 108 | B | A: A7 D7 G7 Cmaj7 x2 / B: Cmaj7 A7 Dm7 G7 x2
Coat Room | 162 | A | A: F7 E7 Am7 Dm7 x2 / B: Fmaj7 E7 Am7 Am7 x2
Sidecar | 142 | A | A: Cm7 F7 Bbmaj7 Ebmaj7 / A: Am7b5 D7 Gm7 Gm7 / B: Gm7 Cm7 Am7b5 D7 x2 / Tag: Gm7 Ebmaj7 Am7b5 D7
Piano Movers | 152 | A | A: Fmaj7 Fm Bb7 Cmaj7 x2 / B: Cmaj7 C7 Fmaj7 Fm / B: Em7 A7 Dm7 G7
Vest Pocket | 134 | A | A: Dm7 Bbmaj7 Em7b5 A7 x2 / B: Dm6 Bb7 A7 Dm6 x2
Table for One | 138 | A | A: Fm7 Bb7 Ebmaj7 C7 x2 / B: Fm7 Bb9 Ebmaj7 Ebmaj7 x2 / Tag: Fm7 Bb9 Ebmaj7 C7
Chandelier | 162 | A | A: Am6 F7 E7 Am6 x2 / B: Am7 Dm7 Bm7b5 E7 x2
Matchbook | 140 | I | A: Cmaj7 C7 Bm7 E7 x2 / B: Gmaj7 C7 Bm7 E7 x2
Rainy Marquee | 150 | A | A: Dm7 G7 Cmaj7 Am7 x2 / B: E7 A7 D7 G7 / B: Cmaj7 Cmaj7 Dm7 G7 / Tag: Em7 A7 Dm7 C#7
The Usual | 162 | A | A: Fm7 Bb9 Ebmaj7 Ebmaj7 x2 / B: Fm7 Bb7 Eb6 Eb6 x2
Lobby Music | 130 | I | A: Gmaj7 E7 Am7 D7 x2 / B: Am7 D7 Bm7 E7 x2
Pocket Square | 130 | A | A: Gm7 C9 Fmaj7 D7 x2 / B: Fmaj7 Ab7 C#7 F#7 x2 / Tag: Fmaj7 Ab7 Gm7 F#7
Stage Door | 110 | I | A: Cmaj7 F7 Gmaj7 Gmaj7 x2 / B: Gmaj7 Em7 A7 D7 x2
Ice Bucket | 162 | A | A: C6 Am7 Dm7 G7 x2 / B: Cmaj7 A7 Dm7 G7 / B: Cmaj7 A7 D7 G7
Cab Fare | 144 | A | A: Gm7 C7 Fmaj7 Fmaj7 x2 / B: Bbmaj7 Eb7 Fmaj7 Fmaj7 x2 / Tag: Gm7 C7 Am7 D7
House Band | 146 | A | A: F6 D7 G7 C7 x2 / B: Am7 D7 Gm7 C7 x2
Finger Snaps | 158 | A | A: Bbmaj7 Bbmaj7 Cm7 F7 / A: Dm7 G7 Cm7 F7 / B: Dm7 G7 Cm7 B7 x2
Powder Room | 134 | A | A: Ebmaj7 C7 Fm7 Bb7 / A: Ebmaj7 C7 F7 Bb7 / B: Eb6 C7 F7 Bb7 x2 / Tag: Ebmaj7 Cm7 F7 Bb7
Dance Card | 142 | A | A: Em7b5 A7 Dm7 Dm7 x2 / B: Dm6 Bb7 A7 Dm6 x2
Upright | 146 | A | A: Cm7 Bb7 Abmaj7 G7 x2 / B: Ab7 G7 Cm7 Fm7 x2
# bossa
Terrace at Dusk | 120 | I | A: F#m7b5 B7 Em7 Em7 x2 / B: Em7 A7 F#m7b5 B7 x2 / Tag: C B7 Em Em
Orange Peel | 106 | I | A: C B7 Em Em x2 / B: F#m7b5 B7 Em6 Em6 x2
Slow Ferry | 132 | I | A: Am Dm Am E7 x2 / B: F7 E7 Am7 Dm7 x2
Linen Shirt | 136 | I | A: Gm7 Cm7 Am7b5 D7 x2 / B: Gm Gm D7 D7 x2 / Tag: Ebmaj7 D7 Gm7 Gm7
Shutters | 128 | I | A: Fmaj7 Gm7 Fmaj7 Bbmaj7 x2 / B: Fmaj7 Dm7 Bbmaj7 C7 x2
White Sand Radio | 106 | I | A: Gm7 Eb7 Am7b5 D7 x2 / B: Eb7 D7 Gm7 Cm7 x2
Balcony Fern | 118 | I | A: Gmaj7 Cmaj7 Am7 D7 x2 / B: Am7 D7 Gmaj7 Gmaj7 / B: Am7 D7 Gmaj7 E7 / Tag: G A7 C G
Sea Glass | 116 | I | A: Gm7 Ebmaj7 Am7b5 D7 x2 / B: Gm Gm Cm Cm / B: D7 D7 Gm Gm
Afternoon in Tile | 128 | I | A: Em7 A7 Dmaj7 Bm7 x2 / B: Dmaj7 Gmaj7 Em7 A7 x2
Cafe Table | 130 | A | A: Gm F Eb D7 x2 / B: Gm7 Cm7 F7 Bbmaj7 / B: Ebmaj7 Am7b5 D7 Gm7 / Tag: Gm F7 Bb D7
Tide Pool | 110 | I | A: Fmaj7 G7 Em7 Am7 x2 / B: Cmaj7 Am7 Fmaj7 G7 x2
Straw Hat | 124 | I | A: F#m7 Dmaj7 Bm7 C#7 x2 / B: Amaj7 A7 Dmaj7 Dm x2
Paper Fan | 126 | I | A: Bbmaj7 Am7 Gm7 C7 x2 / B: Fmaj7 Am7 Dm7 C7 x2 / Tag: Bbmaj7 Bbm Eb7 Fmaj7
Saltwater Hair | 106 | I | A: F#m7b5 B7 Em7 C7 x2 / B: Em7 Am7 F#m7b5 B7 x2
Coastline | 122 | B | A: Em C B7 Em x2 / B: Em D C B7 x2
Sleepy Harbor | 134 | A | A: Dmaj7 F7 Bb7 Eb7 x2 / B: D G D7 G x2 / Tag: Dmaj7 Bm7 Gmaj7 A7
Iced Coffee | 132 | I | A: Cmaj7 Bb7 Cmaj7 A7 x2 / B: Cmaj7 A7 Dm7 G7 / B: Cmaj7 A7 D7 G7
Lemon Tree | 122 | I | A: Gm Dm A7 Dm x2 / B: Dm Gm Eb A7 x2
Marble Steps | 118 | I | A: F7 E7 Am7 Dm7 x2 / B: Am7 Dm7 G7 Cmaj7 x2 / Tag: F E7 Am Am
Sun Through Blinds | 104 | I | A: Gm7 C7 F6 F6 x2 / B: F Dm Gm7 Csus4 x2
Quiet Plaza | 126 | I | A: A C#7 D Dm x2 / B: Amaj7 Bm7 Amaj7 Dmaj7 x2
Postcard from the Coast | 108 | I | A: Fmaj7 Dm7 Gm7 C7 x2 / B: Gm7 C7 Fmaj7 Dm7 x2 / Tag: Fmaj7 Gm7 Fmaj7 Bbmaj7
Wicker Chair | 126 | I | A: Am7 Dm7 G7 Cmaj7 x2 / B: Am7 G7 Fmaj7 E7 x2
Evening Swim | 130 | I | A: C D7 F C x2 / B: Cmaj7 Bb7 Cmaj7 A7 x2
Mosaic | 124 | I | A: Gmaj7 B7 Em7 G7 x2 / B: Gmaj7 Bb7 Eb7 Ab7 x2 / Tag: Gmaj7 Em7 A7 D7
Siesta | 114 | I | A: A7 D7 G7 C7 / A: Fmaj7 Fmaj7 Gm7 C7 / B: Gm7 F#7 Fmaj7 Fmaj7 x2
Parasol | 114 | I | A: Cmaj7 Am7 D7 G7 x2 / B: Dm7 Fmaj7 Am7 G7 x2
Long Lunch | 134 | I | A: Gm Gm Cm Cm / A: D7 D7 Gm Gm / B: Gm7 Eb7 Am7b5 D7 x2 / Tag: Am7b5 D7 Gm7 Gm7
Seabird | 136 | A | A: Cm Bb7 Eb G7 x2 / B: Cm7 Fm7 Dm7b5 G7 x2
Courtyard | 114 | I | A: D D7 G Gm x2 / B: Dmaj7 D7 Gmaj7 Gm / B: F#m7 B7 Em7 A7
Silver Tray | 128 | A | A: Amaj7 C7 Bm7 Bb7 x2 / B: Dmaj7 E7 C#m7 F#m7 x2 / Tag: Amaj7 Dmaj7 C#m7 F#m7
Humming | 118 | I | A: Dm7 Gm7 A7 A7 x2 / B: Dm C Bb A7 x2
Warm Stone | 122 | I | A: Em7 A7 Dmaj7 B7 x2 / B: Dmaj7 B7 Em7 A7 x2
Umbrella Drinks | 120 | I | A: Gmaj7 F#7 Bm7 Bm7 x2 / B: Dmaj7 Bm7 E7 A7 x2 / Tag: Em7 A7 Dmaj7 B7
Promenade | 106 | I | A: Dm A7 Dm A7 / A: Gm Dm A7 Dm / B: Dm7 Gm7 C7 Fmaj7 x2
Night Jasmine | 120 | I | A: Gmaj7 D7 Em7 Cmaj7 x2 / B: Am7 Bm7 Cmaj7 D7 x2
Windowsill Cat | 104 | I | A: Gmaj7 Fmaj7 Cmaj7 Gmaj7 x2 / B: Cmaj7 D7 Bm7 Em7 x2 / Tag: Gmaj7 Bb7 Am7 Ab7
Blue Tiles | 112 | I | A: Gm7 F7 Ebmaj7 D7 x2 / B: Gm Gm D7 D7 x2
Soft Shoes | 126 | I | A: Am7b5 D7 Gm6 Gm6 x2 / B: Gm F Eb D7 x2
Distant Drums | 116 | I | A: Bm7 E7 C#m7 F#m7 x2 / B: F#m7 Bm7 E7 Amaj7 x2 / Tag: Amaj7 F#m7 Dmaj7 E7
Fountain | 130 | I | A: Am6 F7 E7 Am6 x2 / B: Bm7b5 E7 Am7 Am7 x2
Moonlit Pier | 122 | A | A: Gm D7 D7 Gm x2 / B: Cm7 F7 Bbmaj7 Ebmaj7 / B: Am7b5 D7 Gm7 Gm7
# soul
Sunday Gravy | 80 | I | Verse: G Bm D C x2 / Chorus: G C Am D x2 / Bridge: G D C C
Slow Dance Card | 104 | I | Verse: Am G Dm E x2 / Chorus: Am C F E x2
Kitchen Floor | 110 | I | Verse: Bm Bm G A x2 / Chorus: Bm G A A x2
Church Shoes | 88 | I | Verse: Bm D A G x2 / Chorus: Bm Em F# Bm x2 / Bridge: Bm G A A
Honey in the Tea | 84 | I | Verse: Bm Em7 A7 D x2 / Chorus: D Em Bm A x2
Front Row | 78 | I | Verse: Am7 Dm7 G7 Cmaj7 x2 / Chorus: Am Dm7 G7 C x2
Long Distance Call | 74 | I | Verse: Am E F C x2 / Chorus: Am Dm F G x2 / Bridge: Am G Em F
Good News | 76 | I | Verse: Bm D Em G x2 / Chorus: Bm Bm G A x2
Sugar Bowl | 100 | A | Verse: Bbmaj7 Gm7 Ebmaj7 F7 x2 / Chorus: Bb Dm F Eb x2
Lean on the Railing | 102 | I | Verse: Dm7 Bbmaj7 Gm7 A7 x2 / Chorus: F F7 Bb Bbm x2 / Bridge: Dm Gm7 C7 F
Satin Pillow | 74 | I | Verse: Dm F E Am x2 / Chorus: F G Em Am x2
Heartbeat Avenue | 102 | I | Verse: Am F G G x2 / Chorus: C F Dm E x2
Warm Hands | 106 | I | Verse: Em Em Am B x2 / Chorus: Em G D C x2 / Bridge: Em C B B
Saturday Collar | 100 | I | Verse: Dm Bb Gm C x2 / Chorus: Gm Bb A Dm x2
Third Date | 86 | I | Verse: Fmaj7 E7 Am7 Am7 x2 / Chorus: C Am Em G x2
Falling In Again | 106 | I | Verse: Am D G C x2 / Chorus: Am Em C B x2 / Bridge: Em D Am B
Record Store | 100 | B | Verse: C F C7 F x2 / Chorus: C Dm Em F x2
Velvet Rope Line | 90 | I | Verse: D A A G x2 / Chorus: D D Bm G x2
Sweet Relief | 94 | I | Verse: Emaj7 F#m7 Emaj7 Amaj7 x2 / Chorus: Abm7 C#m7 F#m7 B7 x2 / Bridge: Emaj7 Amaj7 F#m7 B7
Ring the Bell | 80 | I | Verse: A E F#m Bm x2 / Chorus: Amaj7 Gmaj7 Dmaj7 Amaj7 x2
Golden Hour | 96 | I | Verse: Am7 D7 Bm7 Em7 x2 / Chorus: G Am D G x2
Brass Section | 102 | I | Verse: C Am Dm G x2 / Chorus: C Em F F x2 / Bridge: C Dm C F
My Side of Town | 84 | I | Verse: A E A D x2 / Chorus: A Bm E D x2
Homecooked | 84 | I | Verse: Dm Am Bb Gm x2 / Chorus: Dm F C Gm x2
Easy Company | 76 | I | Verse: Am E Am G x2 / Chorus: C F Dm E x2 / Bridge: Am Em F C
Steady Hand | 108 | I | Verse: Em Am G D x2 / Chorus: Em B Am B x2
Ribbon | 100 | I | Verse: Gmaj7 B7 Em7 G7 x2 / Chorus: Gmaj7 Em7 Am7 D7 x2
Corner Table | 96 | I | Verse: G C C D x2 / Chorus: G Em D C x2 / Bridge: Em7 Cmaj7 Am7 B7
Love Note | 74 | I | Verse: F G Em Am x2 / Chorus: Am Dm E Am x2
Tender Age | 104 | B | Verse: C G Am F x2 / Chorus: Am C G F x2
Sway | 90 | I | Verse: A E D F#m x2 / Chorus: A A E E x2 / Bridge: A A F#m D
Hold the Door | 82 | B | Verse: Am Em F G x2 / Chorus: Am Dm Em F x2
Perfume Counter | 100 | I | Verse: G Bm Am D x2 / Chorus: G D Am D x2
Lipstick on the Cup | 94 | I | Verse: Am7 Bm7 Cmaj7 D7 x2 / Chorus: G Bm D C x2 / Bridge: Bm7 Bbmaj7 Am7 D7
Choir Practice | 78 | B | Verse: A E D D x2 / Chorus: A D D E x2
Shine | 84 | B | Verse: Am C D Em x2 / Chorus: Em G D C x2
Tell Your Mother | 72 | B | Verse: Am G F G x2 / Chorus: Am Am Dm Dm x2 / Bridge: F G Am C
Wedding Band | 86 | I | Verse: Am7 Bm7 Em7 D7 x2 / Chorus: G Em Am D x2
All Dressed Up | 108 | I | Verse: Fmaj7 Bbmaj7 Gm7 C7 x2 / Chorus: Bbmaj7 C7 Fmaj7 Dm7 x2
Patience | 80 | I | Verse: Cmaj7 Am7 Dm7 G7 x2 / Chorus: Am7 Dm7 G7 Cmaj7 x2 / Bridge: C F Em F
Extra Mile | 90 | B | Verse: Am Am F E x2 / Chorus: Am G Dm F x2
Coming Around | 106 | I | Verse: Em D G Am x2 / Chorus: G C Am B x2
# lofi
Rain on Glass | 82 | I | Loop: Cm7 Cm7 F7 F7 x2 / Break: Dm7b5 G7 Cm6 Cm6 x2 / Outro: Cm7 Fm7 G7 Cm7
Desk Lamp | 66 | I | Loop: Em7 Am7 D7 Gmaj7 / Loop: Cmaj7 F#m7b5 B7 Em7 / Break: F#m7b5 B7 Em6 Em6 x2
Homework | 86 | A | Loop: Ebmaj7 Eb7 Abmaj7 Abm x2 / Break: Fm7 Bb9 Ebmaj7 C7 x2
Tape Hiss | 74 | I | Loop: Bm7 A7 Gmaj7 F#m7 x2 / Break: Dmaj7 B7 Em7 A7 / Break: Dmaj7 B7 E7 A7 / Outro: Dmaj7 D7 Gmaj7 Gm
Second Snooze | 78 | I | Loop: Cm7 Bb7 Abmaj7 G7 x2 / Break: Cm7 Fm7 Dm7b5 G7 x2
Cat on Keyboard | 82 | I | Loop: Gmaj7 Am7 Bm7 Cmaj7 x2 / Break: Gmaj7 F7 Gmaj7 E7 x2
Tea Steam | 72 | I | Loop: Fmaj7 Dm7 Gm7 C7 x2 / Break: Am7 D7 Gm7 F#7 x2 / Outro: Fmaj7 D7 Gm7 C7
Library Corner | 82 | I | Loop: Fmaj7 Am7 Dm7 C7 x2 / Break: Fmaj7 Gm7 Am7 Bbmaj7 x2
Night Train Window | 80 | A | Loop: Ebmaj7 Abmaj7 Gm7 Cm7 x2 / Break: Ebmaj7 Eb7 Abmaj7 Abm / Break: Gm7 C7 Fm7 Bb7
Cardigan | 84 | A | Loop: Bbmaj7 F7 Gm7 Ebmaj7 x2 / Break: Bb6 Gm7 Cm7 F7 x2 / Outro: Bbmaj7 Em7b5 A7 Dm7
Half Moon | 68 | A | Loop: Cm7 F7 Bb6 Bb6 x2 / Break: Bbmaj7 Abmaj7 Ebmaj7 Bbmaj7 x2
Notebook | 82 | I | Loop: Abmaj7 G7 Cm7 Cm7 x2 / Break: Dm7b5 G7 Cm7 Cm7 x2
Slow Wi-Fi | 80 | A | Loop: Gm7 C7 Fm7 E7 x2 / Break: Ebmaj7 C#maj7 Abmaj7 Ebmaj7 x2 / Outro: Abmaj7 Abm C#7 Ebmaj7
Laundry Day | 74 | I | Loop: Gm7 C7 Fmaj7 D7 x2 / Break: Bbmaj7 A7 Dm7 Dm7 x2
Sleepy City | 78 | I | Loop: F#m7 Fmaj7 Em7 A7 x2 / Break: D F#7 Bm G x2
Blanket Fort | 78 | I | Loop: Dm7 Bbmaj7 Em7b5 A7 x2 / Break: Bbmaj7 A7 Dm7 Dm7 x2 / Outro: Gm7 C7 Fmaj7 Bbmaj7
Pencil Shavings | 82 | A | Loop: Bb D7 Eb Ebm x2 / Break: Bbmaj7 Cm7 Dm7 Ebmaj7 x2
Bus Window | 84 | I | Loop: Em7 A7 Dmaj7 Dmaj7 / Loop: Em7 A7 Dmaj7 B7 / Break: Dmaj7 Cmaj7 Gmaj7 Dmaj7 x2
Soft Focus | 74 | A | Loop: Bbmaj7 Am7 Gm7 Fmaj7 x2 / Break: Gm7 C9 Fmaj7 D7 x2 / Outro: Bbmaj7 Bbm Eb7 Fmaj7
Vinyl Dust | 74 | I | Loop: Dmaj7 D7 Gmaj7 Gm / Loop: F#m7 B7 Em7 A7 / Break: Dmaj7 Em7 F#m7 Gmaj7 x2
Cloud Study | 78 | I | Loop: Dmaj7 F#m7 Gmaj7 A7 x2 / Break: Bm7 Gmaj7 Em7 F#7 x2
Page Turner | 80 | I | Loop: E7 A7 D7 Gmaj7 x2 / Break: Bm7 Em7 Am7 D7 x2 / Outro: Am7 D7 Bm7 E7
Four A.M. | 84 | A | Loop: Abmaj7 G7 Cm7 Eb7 x2 / Break: Ebmaj7 Ebmaj7 Fm7 Bb7 / Break: Gm7 C7 Fm7 Bb7
Houseplant | 66 | I | Loop: Gm7 C7 Fmaj7 Dm7 x2 / Break: Dm7 Am7 Bbmaj7 C7 x2
Warm Socks | 78 | I | Loop: Am7 Dm7 Gm7 C7 x2 / Break: Fmaj7 Ab7 Gm7 F#7 x2 / Outro: Fmaj7 Am7 Dm7 C7
Puddle | 66 | I | Loop: F6 Dm7 Gm7 C7 x2 / Break: F Dm Gm7 Csus4 x2
Quiet Hours | 82 | A | Loop: Bb Bb7 Eb Ebm x2 / Break: Bbmaj7 Dm7 Ebmaj7 F7 x2
Screensaver | 72 | I | Loop: Dm7 Bb7 Em7b5 A7 x2 / Break: Dm7 Gm7 A7 Dm7 x2 / Outro: Em7b5 A7 Dm7 Dm7
Old Sweater | 86 | I | Loop: Cm7 Abmaj7 Fm7 G7 x2 / Break: Ebmaj7 Abmaj7 Fm7 Bb7 x2
Drizzle | 70 | A | Loop: Bbmaj7 Bb7 Am7 D7 x2 / Break: Fmaj7 Ab7 C#7 F#7 x2
Night Owl | 72 | I | Loop: Gm7 Cm7 D7 Gm7 x2 / Break: Eb7 D7 Gm7 Cm7 x2 / Outro: Gm7 F7 Ebmaj7 D7
Cassette | 86 | I | Loop: Dm7 G7 Cmaj7 Fmaj7 x2 / Break: Dm7 C#7 Cmaj7 Cmaj7 x2
Empty Subway | 84 | I | Loop: Gm7 C9 Fmaj7 D7 x2 / Break: Gm7 C7 Fmaj7 Fmaj7 x2
Bookmark | 84 | A | Loop: Em7b5 Ebm Dm7 C#7 x2 / Break: Cm7 F7 Bb6 Bb6 x2 / Outro: Bbmaj7 F7 Gm7 Ebmaj7
Toast Crumbs | 74 | I | Loop: Am7b5 D7 Gm7 Eb7 x2 / Break: Gm7 Gm7 C7 C7 x2
Dim Sum Sunday | 80 | I | Loop: Dm6 Bb7 A7 Dm6 x2 / Break: Dm7 Dm7 G7 G7 x2
Balcony Rain | 70 | I | Loop: Bm Em7 A7 D x2 / Break: Em7 F#m7 Gmaj7 A7 x2 / Outro: Em7 A7 Dmaj7 Bm7
Fish Tank | 74 | I | Loop: Dmaj7 F7 Em7 Eb7 x2 / Break: Dmaj7 Em7 Dmaj7 Gmaj7 x2
Slow Morning | 78 | I | Loop: Fm7 Bb7 Ebmaj7 Abmaj7 x2 / Break: Cm7 Fm7 G7 Cm7 x2
Doodle | 84 | I | Loop: D6 B7 E7 A7 x2 / Break: Gmaj7 F#7 Bm7 D7 x2 / Outro: D6 Bm7 Em7 A7
Paper Crane | 70 | I | Loop: Fmaj7 Ebmaj7 Bbmaj7 Fmaj7 x2 / Break: Fmaj7 Bm7b5 E7 Am7 x2
Afterglow Lamp | 86 | I | Loop: Em7 Eb7 Dmaj7 Dmaj7 x2 / Break: Gmaj7 A7 F#m7 Bm7 x2
# metal
Iron Harvest | 124 | I | Riff: C5 Ab5 Eb5 G5 x2 / Chorus: C5 Bb5 C#5 C5 x2 / Bridge: C5 F5 Ab5 G5
Ash Cathedral | 168 | A | Riff: C5 Ab5 Bb5 C5 x2 / Chorus: C5 F5 G5 C5 x2
Hollow Crown | 142 | I | Riff: F#5 G5 D5 G5 x2 / Chorus: F#5 B5 A5 E5 x2
Black Anvil | 146 | I | Riff: C5 Ab5 F5 Bb5 x2 / Chorus: C5 G5 Ab5 Eb5 x2 / Bridge: F5 C5 G5 C5
Grave Digger's Lunch | 142 | I | Riff: D5 G5 D5 C5 x2 / Chorus: D5 Eb5 F5 Eb5 x2
Cold Forge | 146 | I | Riff: D5 F5 G5 C5 x2 / Chorus: D5 D5 C5 Bb5 x2
Wolf Hour | 138 | I | Riff: F#5 C#5 B5 C#5 x2 / Chorus: F#5 F#5 D5 C#5 x2 / Bridge: F#5 D5 C#5 E5
Obsidian | 146 | I | Riff: F#5 C#5 D5 A5 x2 / Chorus: F#5 A5 B5 C#5 x2
Siege Engine | 126 | B | Riff: F#5 E5 G5 F#5 x2 / Chorus: F#5 B5 A5 E5 x2
Bone Orchard | 158 | A | Riff: D5 Eb5 G5 Eb5 x2 / Chorus: D5 Bb5 C5 D5 x2 / Bridge: D5 A5 Bb5 F5
Thunder Below | 162 | A | Riff: C5 C#5 C5 Bb5 x2 / Chorus: C5 F5 Ab5 Bb5 x2
Molten | 150 | I | Riff: D5 F5 E5 A5 x2 / Chorus: A5 F5 C5 E5 x2
Rust Prophet | 142 | I | Riff: C5 Bb5 G5 Ab5 x2 / Chorus: C5 F5 G5 C5 x2 / Bridge: C5 Eb5 C#5 C5
Gallows Hill | 138 | I | Riff: B5 F#5 E5 A5 x2 / Chorus: B5 A5 G5 G5 x2
War Drum | 136 | I | Riff: E5 G5 C5 B5 x2 / Chorus: E5 B5 C5 G5 x2
Serpent Road | 124 | I | Riff: F#5 D5 G5 C#5 x2 / Chorus: B5 E5 A5 D5 x2 / Bridge: F#5 D5 A5 C#5
Frostbitten | 154 | I | Riff: E5 E5 C5 D5 x2 / Chorus: E5 C5 B5 D5 x2
Nightfall Army | 146 | I | Riff: G5 D5 A5 B5 x2 / Chorus: E5 G5 F#5 B5 x2
Steel Coffin | 144 | I | Riff: Ab5 Bb5 G5 C5 x2 / Chorus: C5 C5 F5 F5 x2 / Bridge: C5 Ab5 C#5 G5
Shatterpoint | 152 | I | Riff: F#5 E5 B5 D5 x2 / Chorus: D5 E5 F#5 F#5 x2
Dark Quarry | 124 | B | Riff: B5 E5 G5 A5 x2 / Chorus: B5 F#5 A5 E5 x2
Crow Parliament | 148 | I | Riff: G5 C5 F5 Bb5 x2 / Chorus: D5 G5 A5 D5 x2 / Bridge: D5 A5 D5 C5
Blood Moon Choir | 164 | A | Riff: A5 A5 G5 F5 x2 / Chorus: A5 C5 D5 E5 x2
Furnace | 162 | A | Riff: C5 F5 G5 G5 x2 / Chorus: C5 G5 Ab5 Eb5 x2
Tombstone Weather | 168 | A | Riff: D5 A5 D5 C5 x2 / Chorus: G5 D5 Bb5 A5 x2 / Bridge: D5 G5 F5 C5
Dragon Dentist | 144 | I | Riff: E5 A5 B5 C5 x2 / Chorus: E5 E5 C5 B5 x2
Ruined Tower | 148 | I | Riff: B5 E5 F#5 B5 x2 / Chorus: B5 F#5 G5 D5 x2
Plague Mask | 154 | I | Riff: E5 F5 G5 F5 x2 / Chorus: E5 E5 C5 B5 x2 / Bridge: A5 C5 D5 E5
Ember Storm | 132 | B | Riff: F#5 B5 E5 F#5 x2 / Chorus: F#5 G5 A5 G5 x2
Titan's Knee | 128 | I | Riff: D5 Eb5 C5 D5 x2 / Chorus: D5 F5 G5 A5 x2
The Long Dark | 144 | I | Riff: B5 B5 E5 F#5 x2 / Chorus: B5 E5 D5 A5 x2 / Bridge: B5 F#5 B5 A5
Broken Oath | 124 | I | Riff: C5 C#5 Eb5 C#5 x2 / Chorus: C5 G5 F5 G5 x2
Volcano Season | 138 | I | Riff: C5 G5 Ab5 Eb5 x2 / Chorus: C5 Ab5 Bb5 Bb5 x2
Spiked Gate | 126 | B | Riff: A5 G5 D5 A5 x2 / Chorus: A5 E5 G5 D5 x2 / Bridge: A5 G5 D5 F5
Winter Siege | 130 | B | Riff: E5 A5 E5 B5 x2 / Chorus: E5 C5 D5 D5 x2
Catacomb | 158 | A | Riff: C5 F5 G5 C5 x2 / Chorus: C5 C#5 C5 Bb5 x2
Doomsday Clock | 166 | A | Riff: F#5 A5 E5 B5 x2 / Chorus: F#5 E5 G5 F#5 x2 / Bridge: F#5 E5 B5 F#5
Black Banner | 152 | I | Riff: C5 C5 F5 F5 x2 / Chorus: C5 F5 Bb5 Eb5 x2
Undertow King | 116 | B | Riff: A5 D5 G5 C5 x2 / Chorus: A5 G5 A5 E5 x2
Skull Island Ferry | 138 | I | Riff: A5 C5 D5 E5 x2 / Chorus: A5 A5 G5 F5 x2 / Bridge: A5 E5 D5 E5
Last Fortress | 136 | I | Riff: B5 D5 E5 G5 x2 / Chorus: B5 G5 D5 F#5 x2
# disco
Mirror Tiles | 122 | I | Verse: Dm C Gm Dm x2 / Chorus: Dm Gm Am Dm x2 / Bridge: Dm Gm C Dm
Saturday Sequins | 116 | A | Verse: Gmaj7 Gm F#m7 Bm7 x2 / Chorus: D Bm F#m A x2
Roller Rink | 114 | B | Verse: Am Em D C x2 / Chorus: G C Am C x2
White Suit | 120 | I | Verse: Em Em Am B x2 / Chorus: Em C D D x2 / Bridge: Em C D Em
Glitter Shoes | 126 | I | Verse: F Gm Dm Bb x2 / Chorus: Dm C Gm Bb x2
Light-Up Floor | 114 | B | Verse: C Em G Am x2 / Chorus: C F G F x2
Coat Check | 116 | I | Verse: Em D C B x2 / Chorus: Em G C D x2 / Bridge: Em D C D
Last Bus Home | 120 | I | Verse: Em Bm Em D x2 / Chorus: Em C D D x2
Velvet Jumpsuit | 114 | I | Verse: Em Bm F# Bm x2 / Chorus: Bm F# Em F# x2
Midnight Fountain | 118 | I | Verse: Bm D Em F# x2 / Chorus: Bm Bm G A x2 / Bridge: Bm A Em Bm
Champagne Socks | 116 | B | Verse: C Em D Am x2 / Chorus: C D Em G x2
Neon Staircase | 112 | I | Verse: G F#m Em D x2 / Chorus: D Em G A x2
# house
Warehouse Dawn | 128 | I | Loop: Eb Cm Gm D x2 / Lift: Gm Cm Bb F x2 / Break: Gm Dm Eb Cm
Filter Sweep | 118 | I | Loop: Em7 A7 Dmaj7 Gmaj7 x2 / Lift: D G D7 G x2
Sunrise Set | 120 | I | Loop: Dm7 Am7 Dm7 Am7 x2 / Lift: Bb Gm Dm A x2
Basement Fog | 124 | I | Loop: D Em G A x2 / Lift: D G A Em x2 / Break: D G Bm F#m
Strobe | 122 | I | Loop: Em7 Ebmaj7 Dm7 G7 x2 / Lift: C F Em G x2
Piano Loop | 126 | I | Loop: Cm7 Cm7 Abmaj7 Abmaj7 x2 / Lift: Cm Ab Eb G x2
Night Shift Nine | 126 | I | Loop: Eb F Gm Bb x2 / Lift: Gm F Cm Eb x2 / Break: Gm F Cm Gm
Elevator Up | 128 | I | Loop: Em Am B B x2 / Lift: Em C G D x2
Open Air | 118 | I | Loop: Gm F Eb D x2 / Lift: Gm Cm Bb F x2
Second Room | 124 | I | Loop: Cm Bb Eb Ab x2 / Lift: Eb Bb Cm Ab x2 / Break: Cm Fm Ab Bb
Afterparty Toast | 118 | I | Loop: Dm7 Am7 Bbmaj7 C7 x2 / Lift: F F C Bb x2
Glow Stick | 124 | I | Loop: F F C C x2 / Lift: F Gm Dm Bb x2
# hiphop
Corner Bodega | 90 | I | Loop: Em Am D Em x2 / Hook: Em D G Am x2 / Break: Am Em B Em
Dusty Crate | 84 | I | Loop: F#m7b5 B7 Em7 Em7 x2 / Hook: Em Em6 Em Em6 x2
Boombox | 94 | A | Loop: Ab7 G7 Cm7 Fm7 x2 / Hook: Cm Gm Bb Fm x2
Stoop Talk | 88 | B | Loop: Am Dm F E x2 / Hook: Am F G Am x2 / Break: F Dm Am E
Subway Tile | 88 | I | Loop: Em B Em D x2 / Hook: Em Em Am Am x2
Chalk Hopscotch | 84 | I | Loop: Cm Cm Bb Ab x2 / Hook: Cm Cm G G x2
Fresh Laces | 92 | I | Loop: Gm7 C7 Am7 D7 / Loop: Gm7 C7 F6 F6 / Hook: Gm7 C9 Fmaj7 D7 x2 / Break: Gm7 C7 Fmaj7 D7
Rooftop Pigeons | 98 | I | Loop: Gm7 Gm7 C7 C7 x2 / Hook: Gm F Cm Gm x2
Summer Hydrant | 86 | I | Loop: Cm7 Cm7 F7 F7 x2 / Hook: Cm G Cm Bb x2
Block Party | 84 | I | Loop: Cmaj7 G7 Am7 Fmaj7 x2 / Hook: Fmaj7 Bb7 Cmaj7 Cmaj7 x2 / Break: Cmaj7 Bbmaj7 Fmaj7 Cmaj7
Notebook Rhymes | 94 | I | Loop: C D Em G x2 / Hook: Em C G B x2
Late Train | 88 | I | Loop: Am7 Am7 Bm7 Bm7 x2 / Hook: Am Em Am G x2
# punk
Safety Pin | 164 | A | Verse: C5 E5 F5 F5 x2 / Chorus: Eb5 Bb5 F5 C5 x2 / Bridge: C5 C5 F5 G5
Detention | 158 | A | Verse: A5 G5 F5 F5 x2 / Chorus: F5 G5 A5 A5 x2
No Refunds | 164 | A | Verse: C#5 B5 A5 A5 x2 / Chorus: E5 B5 F#5 A5 x2
Skate Lot | 152 | I | Verse: A5 F#5 C#5 E5 x2 / Chorus: A5 C5 F5 G5 x2 / Bridge: A5 C5 E5 D5
Broken String | 154 | I | Verse: D5 D5 G5 G5 x2 / Chorus: E5 B5 G5 A5 x2
Spilled Soda | 164 | A | Verse: C5 E5 G5 A5 x2 / Chorus: C5 G5 D5 F5 x2
Loud Neighbors | 168 | A | Verse: A5 E5 F#5 C#5 x2 / Chorus: A5 A5 D5 D5 x2 / Bridge: B5 E5 F#5 D5
Two Minute Warning | 154 | I | Verse: D5 A5 G5 A5 x2 / Chorus: E5 F#5 G5 A5 x2
Ripped Jeans | 168 | A | Verse: Ab5 Eb5 Bb5 C5 x2 / Chorus: C5 F5 E5 G5 x2
Bad Haircut | 156 | A | Verse: B5 F#5 E5 A5 x2 / Chorus: B5 A5 B5 F#5 x2 / Bridge: B5 A5 E5 B5
Mosh Etiquette | 156 | A | Verse: E5 G5 D5 C5 x2 / Chorus: E5 D5 C5 D5 x2
Garage Sale | 162 | A | Verse: G5 Eb5 F5 D5 x2 / Chorus: G5 C5 G5 D5 x2
# altrock
Flannel Weather | 106 | I | Verse: C5 Eb5 Ab5 Bb5 x2 / Chorus: F5 C5 E5 A5 x2 / Bridge: F5 A5 C5 G5
Grey Couch | 120 | B | Verse: B5 G5 D5 A5 x2 / Chorus: B5 E5 A5 B5 x2
Static Channel | 100 | I | Verse: C5 F5 Ab5 Bb5 x2 / Chorus: Bb5 C5 F5 C5 x2
Thrift Store Coat | 120 | I | Verse: B5 D5 E5 F#5 x2 / Chorus: F#5 F#5 D5 C#5 x2 / Bridge: D5 F#5 E5 B5
Overcast | 122 | B | Verse: E5 D5 C5 C5 x2 / Chorus: C5 D5 G5 G5 x2
Cold Pizza | 94 | I | Verse: C5 D5 E5 G5 x2 / Chorus: G5 F5 Bb5 C5 x2
Parking Structure | 102 | I | Verse: B5 F#5 G5 A5 x2 / Chorus: D5 D5 C5 C5 x2 / Bridge: D5 D5 C5 G5
Slow Leak | 124 | I | Verse: E5 C5 A5 D5 x2 / Chorus: E5 G5 C5 B5 x2
Loose Thread | 104 | I | Verse: G5 Eb5 Bb5 F5 x2 / Chorus: E5 D5 A5 C5 x2
Faded Poster | 100 | B | Verse: B5 F#5 B5 A5 x2 / Chorus: B5 E5 B5 F#5 x2 / Bridge: B5 B5 G5 A5
Quiet Loud Quiet | 88 | I | Verse: D5 F5 G5 G5 x2 / Chorus: G5 D5 F#5 B5 x2
Attic Window | 114 | B | Verse: A5 E5 F5 D5 x2 / Chorus: A5 E5 A5 G5 x2
# surf
Tide Runner | 168 | A | Theme: D F G A x2 / Chorus: D Bb C A x2 / Bridge: D A C G
Board Wax | 146 | I | Theme: Am F Dm E x2 / Chorus: F G Am Am x2
Pier Pressure | 150 | I | Theme: A C D G x2 / Chorus: A D G D x2
Wipeout Proof | 160 | A | Theme: F G Em Am x2 / Chorus: Am G Dm E x2 / Bridge: Am G F E
Sandy Amp | 166 | A | Theme: Am E F Dm x2 / Chorus: Am G F E x2
Longboard Lullaby | 144 | I | Theme: Bm D A Em x2 / Chorus: Bm A Em Bm x2
Shark Report | 142 | I | Theme: G D A Bm x2 / Chorus: Em Bm F# Bm x2 / Bridge: Bm F#m Em F#
Wet Suit and Tie | 164 | A | Theme: Em D C B x2 / Chorus: Em Em C D x2
Reverb Tank | 144 | I | Theme: D C G D x2 / Chorus: Bb C D D x2
Low Tide Chase | 166 | A | Theme: Bm A D Em x2 / Chorus: Bm F#m A Em x2 / Bridge: Bm G A A
Foam and Fury | 154 | I | Theme: Em Bm Am B x2 / Chorus: Em C Bm D x2
Sunset Point | 156 | A | Theme: Em D G C x2 / Chorus: Em C G B x2
# ska
Checkerboard | 150 | I | Verse: Am Dm F E x2 / Chorus: Am F G E x2 / Bridge: Am Em Am G
Pork Pie Hat | 140 | I | Verse: A A D A / Verse: D A E A / Chorus: A Bm D E x2
Trombone Case | 134 | I | Verse: D D A G x2 / Chorus: D G F#m A x2
Two-Tone Tuesday | 156 | A | Verse: Bm G A A x2 / Chorus: D D D A / Chorus: A A A D / Bridge: G D Em A
Upstroke Avenue | 140 | I | Verse: F G F C x2 / Chorus: C F G C / Chorus: F C G C
Platform Nine | 130 | B | Verse: Am Dm G C x2 / Chorus: Am Em Am G x2
Sunny Side Street | 148 | I | Verse: F C G Am x2 / Chorus: Am Em F C x2 / Bridge: Am F G G
Rude Awakening | 140 | I | Verse: C C Am F x2 / Chorus: C G Am Dm x2
Braces | 156 | A | Verse: A F#m A D x2 / Chorus: A A A E / Chorus: E E E A
Pick It Up Off the Floor | 134 | I | Verse: Bm D E A x2 / Chorus: F#m D E A x2 / Bridge: A Bm C#m D
Seaside Special | 134 | I | Verse: C G F C x2 / Chorus: Am F C C x2
Scooter | 152 | I | Verse: G Em C G x2 / Chorus: G D G D / Chorus: G D D G
# salsa
Hot Pavement | 104 | I | Verse: Cm7 Bb7 Abmaj7 G7 x2 / Montuno: Cm G7 Cm G7 / Montuno: Fm Cm G7 Cm / Bridge: Cm G7 G7 Cm
Red Skirt | 100 | I | Verse: F#m7b5 B7 Em7 Em7 x2 / Montuno: Em D7 G B7 x2
Plaza Midnight | 90 | A | Verse: Cm Cm G7 G7 x2 / Montuno: Cm7 Fm7 Bb7 Ebmaj7 / Montuno: Abmaj7 Dm7b5 G7 Cm7
Conga Line | 92 | I | Verse: Dm C7 F A7 x2 / Montuno: Dm7 Bbmaj7 Em7b5 A7 x2 / Bridge: Gm Dm A7 Dm
Sugar Mill | 104 | I | Verse: Fm G7 Cm Ab x2 / Montuno: Fm Eb C# C x2
Dance Shoes | 94 | I | Verse: Am7 Dm7 G7 Cmaj7 x2 / Montuno: Am Dm Am E7 x2
Mango Stand | 102 | I | Verse: Dm Gm A7 Dm x2 / Montuno: Dm7 Gm7 C7 Fmaj7 x2 / Bridge: Dm7 Bb7 Em7b5 A7
Open Windows | 94 | I | Verse: Dm7 Gm7 A7 A7 x2 / Montuno: Dm Dm A7 A7 x2
Brass and Fire | 96 | I | Verse: Am7 Dm7 G7 Cmaj7 / Verse: Fmaj7 Bm7b5 E7 Am7 / Montuno: Bm7b5 E7 Am7 F7 x2
Corner Cafe | 104 | I | Verse: Fmaj7 Fm Bb7 Cmaj7 x2 / Montuno: Dm7 G7 Em7 A7 x2 / Bridge: Fmaj7 F7 Em7 A7
Spin Twice | 100 | I | Verse: Dm Gm C7 F x2 / Montuno: Dm7 Gm7 Em7b5 A7 x2
Late Dinner | 96 | I | Verse: Gm7 C9 Fmaj7 D7 x2 / Montuno: Fmaj7 Fmaj7 Ebmaj7 Ebmaj7 x2
# cumbia
Paper Flowers | 96 | I | Verse: D E D E x2 / Chorus: D D G G x2 / Bridge: D F#m G A
River Dance | 98 | B | Verse: Am C G Dm x2 / Chorus: Am E Am E x2
Dusty Plaza | 100 | I | Verse: Em Bm Am D x2 / Chorus: G D Em C x2
Accordion Dream | 92 | I | Verse: D D Bb Bb x2 / Chorus: D D G A x2 / Bridge: D Em G D
Straw Broom | 94 | I | Verse: Dm Dm Bb A x2 / Chorus: Dm F C Bb x2
Market Day | 90 | B | Verse: Am Am F G x2 / Chorus: Am G Em F x2
Candle Circle | 94 | B | Verse: Am Dm Em Am x2 / Chorus: Dm F G Am x2 / Bridge: Am G F F
Long Table | 88 | B | Verse: Dm F E Am x2 / Chorus: Am C Dm E x2
Festival Lights | 92 | B | Verse: C G Am F x2 / Chorus: Am Dm C G x2
Mountain Road | 84 | I | Verse: Em D C B x2 / Chorus: Em G Am B x2 / Bridge: Em C Bm D
Clay Pots | 94 | I | Verse: Em G Am C x2 / Chorus: Em Bm C D x2
Harvest Moon Steps | 92 | B | Verse: C G Am Dm x2 / Chorus: C F G F x2
# bluegrass
Foggy Hollow | 150 | I | Verse: D D7 G G / Verse: D A D D / Chorus: D D G A7 x2 / Bridge: D Em A7 D
Banjo Strap | 164 | A | Verse: D Bm G A7 x2 / Chorus: D D G G / Chorus: A A D D
Creek Stone | 150 | I | Verse: C E7 A7 D7 / Verse: G7 G7 C C / Chorus: C A7 D7 G7 x2
Coal Car | 148 | I | Verse: D A D A / Verse: D A A D / Chorus: D G D A7 x2 / Bridge: D Bm E7 A7
Rail Fence | 152 | I | Verse: A D B7 E7 x2 / Chorus: A A D A / Chorus: E D A A
Cabin Smoke | 160 | A | Verse: C F C G / Verse: G F C C / Chorus: G7 G7 C C x2
Possum Trot Road | 160 | A | Verse: D7 D7 G G x2 / Chorus: G C D7 G x2 / Bridge: G D7 D7 G
Fiddle Contest | 134 | I | Verse: F C G C / Verse: F G C C / Chorus: C F C C / Chorus: C G G C
Back Roads Home | 146 | I | Verse: G G D D / Verse: D D G G / Chorus: B7 E7 A7 D7 x2
Blue Ridge Rain | 148 | I | Verse: C Am D7 G7 x2 / Chorus: C F G7 C x2 / Bridge: C G7 G7 C
Kindling | 130 | I | Verse: A A D A / Verse: D A E A / Chorus: A E F#m D / Chorus: A E E A
Sawmill | 156 | A | Verse: D D D A / Verse: A A A D / Chorus: G D A D / Chorus: G A D D
# slowblues
Three in the Morning | 52 | B | Blues: D7 B7 E7 A7 / Blues: D7 G7 D7 A7
Wrong Number Again | 56 | B | Blues: G7 D7 C7 C7 / Blues: G7 D7 G7 D7
Cold Side of the Bed | 56 | B | Blues: A7 A7 A7 A7 / Blues: D7 Dm A7 A7 / Blues: E7 D7 A7 E7
Last Dollar | 52 | I | Blues: Gm Gm Gm Gm / Blues: Cm Cm Gm Gm / Blues: D Cm Gm D
Rain on a Tin Cup | 64 | B | Blues: C C C C7 / Blues: F F C C / Blues: G F C C
Nobody's Porch | 72 | B | Blues: E7 E7 E7 E7 / Blues: A7 A7 E7 E7 / Blues: C7 B7 E7 E7
Empty Glass | 60 | I | Blues: Am7 Am7 Am7 Am7 / Blues: Dm7 Dm7 Am7 Am7 / Blues: F7 E7 Am7 E7
Long Night Shift | 66 | I | Blues: B7 B7 B7 B7 / Blues: E7 E7 B7 B7 / Blues: F#7 F#7 B7 F#7
Low Battery | 62 | I | Blues: B7 B7 B7 B7 / Blues: E7 E7 B7 B7 / Blues: G7 F#7 B7 B7
Heavy Coat | 66 | I | Blues: C7 F7 C7 C7 / Blues: F7 F7 C7 C7 / Blues: G7 G7 C7 C7
Stood Up | 70 | I | Blues: Cm7 Cm7 Cm7 Cm7 / Blues: Fm7 Fm7 Cm7 Cm7 / Blues: Gm7 Fm7 Cm7 Cm7
Burnt Supper | 58 | B | Blues: A A7 D7 Dm / Blues: A7 E7 A7 E7
# gospel
Sunday Best | 66 | I | Verse: F Dm Am E x2 / Chorus: Am Dm E Am x2 / Bridge: Am C Em Dm
Raise the Roof | 82 | I | Verse: Em Am B B x2 / Chorus: C G D Em x2
Morning Choir | 62 | I | Verse: G B7 E7 A7 / Verse: D7 D7 G G / Chorus: G G7 C D7 x2
River Bend | 72 | I | Verse: G Am C G x2 / Chorus: G Bm C Cm x2 / Bridge: G C Em C
Hand Fans | 84 | B | Verse: G Em A7 D7 x2 / Chorus: G G A7 A7 / Chorus: D7 D7 G G
Good Tidings | 62 | I | Verse: C Em Am G x2 / Chorus: Cmaj7 G7 Am7 Fmaj7 x2
Lift It Up | 62 | I | Verse: A7 A7 D D x2 / Chorus: G D A7 D x2 / Bridge: D D Bm G
Old Wooden Pew | 70 | B | Verse: C Am Dm F x2 / Chorus: C F Am Dm x2
Potluck | 72 | I | Verse: Em7 D7 Cmaj7 Bm7 x2 / Chorus: Gmaj7 B7 Em7 G7 x2
Every Voice | 66 | I | Verse: Cmaj7 Cm Bm7 Em7 x2 / Chorus: G D Em D x2 / Bridge: G D7 G C
Stained Glass | 68 | I | Verse: G Am D C x2 / Chorus: B7 E7 A7 D7 x2
Tambourine | 84 | B | Verse: A D E A / Verse: D A E A / Chorus: A A A D / Chorus: D A E A
# doowop
Soda Counter | 74 | I | Verse: C Em Dm G x2 / Chorus: C Am Em F x2 / Bridge: C F F G
Streetlight Serenade | 78 | B | Verse: C C G F x2 / Chorus: C Dm G F x2
Class Ring | 74 | B | Verse: C Am G F x2 / Chorus: C C G G x2
Varsity Jacket | 72 | I | Verse: D F#m A G x2 / Chorus: D G F#m A x2 / Bridge: D Bm D A
Slow Dance in Socks | 74 | B | Verse: D G D A x2 / Chorus: D D A A x2
Jukebox Nickel | 80 | I | Verse: A D E E x2 / Chorus: A A F#m D x2
Malt Shop | 78 | I | Verse: G Bm C D x2 / Chorus: G C D D x2 / Bridge: G G Em C
Letterman | 82 | B | Verse: G D Em C / Verse: G D C C / Chorus: G Am C G x2
Prom Corsage | 78 | B | Verse: Am C G Dm x2 / Chorus: Am Am Dm Dm x2
Bobby Pins | 78 | I | Verse: C F Am F x2 / Chorus: C Dm Em F / Chorus: C Dm F G / Bridge: C C Am G
Lamp Post | 76 | B | Verse: C G F C x2 / Chorus: C Am F C x2
Drive-In Moon | 82 | B | Verse: D D G G x2 / Chorus: D G A A x2
# jamwaltz
Music Box | 146 | I | Verse: F C G G x2 / Chorus: F G Em Am x2 / Bridge: F C G Am
Snow Globe | 106 | B | Verse: G D Em C x2 / Chorus: Em Am D G x2
Ballroom Floor | 108 | B | Verse: F G F C x2 / Chorus: C G Em Am x2
Merry-Go-Round | 94 | B | Verse: G G C G / Verse: D C G G / Chorus: Am Em D C x2 / Bridge: G C C D
Old Clock | 124 | I | Verse: D F#m G G x2 / Chorus: G A F#m Bm x2
Teacups | 126 | B | Verse: C Dm Am G x2 / Chorus: F G F C x2
Lace Curtains | 146 | I | Verse: F G Am C x2 / Chorus: C F Dm E x2 / Bridge: Am E F Dm
Gondola | 148 | I | Verse: Em G Bm Am x2 / Chorus: Em Em D C x2
Garden Party | 94 | I | Verse: Dm C Gm Bb x2 / Chorus: Dm Am Bb Gm x2
Wedding Cake | 98 | I | Verse: Dm C F Gm x2 / Chorus: Gm Dm Bb A x2 / Bridge: Dm Gm C Dm
Ice Skates | 90 | I | Verse: Am Am F E x2 / Chorus: Am Em G Dm x2
Grandmother's Locket | 98 | B | Verse: G C Am D x2 / Chorus: G G C D x2`;
  const LV = { B: 'Beginner', I: 'Intermediate', A: 'Advanced' }, out = []; let style = 'pop';
  TEXT.trim().split('\n').forEach((line) => {
    if (line.startsWith('# ')) { style = line.slice(2); return; }
    const [title, bpm, lv, chart] = line.split(' | ');
    out.push({ id: 'j-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-'), title, style, bpm: +bpm, level: LV[lv], chart: chart.split(' / ').join('\n') });
  });
  window.JAM_MORE = out;
})();
