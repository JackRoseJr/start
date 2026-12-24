/* Riffs, licks, shuffles and bass runs for the Tabs page, all written for Fretly.
 * One per line: title ; level (0 beginner, 1 intermediate, 2 advanced) ; tempo ; what it is ; short tab (see tab-exercises.js). Eight columns to a bar. */
(function () {
  const { written, set, conv, out } = TAB_TOOLS;

  written('Riffs', 'Low-string riffs', ['Mute the strings you are not playing with both hands.', 'Lock in with a click before you add speed.', 'Try it with all down-strokes, then with alternate picking.'], `
Engine room ; 0 ; 96 ; A chugging low E with a falling line on top. ; E0 E0 A2 E0 E0 A1 A0 E3 | E0 E0 A2 E0 E3 _ E2 _
Loose gravel ; 0 ; 92 ; Long notes and quick answers in E minor. ; E0 _ E3 E0 A0 _ A2 A0 | E0 _ E3 E0 E5 E3 E0 _
Side door ; 0 ; 100 ; The riff starts after the beat, so count the rest. ; - E0 E3 E0 A2 _ A0 _ | - E0 E3 E0 E5 _ E3 _
Diesel ; 1 ; 104 ; Three notes against the beat. ; E0 E3 E5 E0 E3 E5 E0 E3 | E5 E0 E3 E5 A0 E5 E3 E0
Crooked fence ; 1 ; 90 ; A blues note sneaks in at the end. ; E0 _ E0 E3 A0 A1 A2 _ | A2 A1 A0 E3 E0 _ - -
Night bus ; 0 ; 84 ; Slow, heavy and spacious. ; E0 _ _ E0 E3 _ E0 _ | E0 _ _ E0 E1 _ E0 _
Switchback ; 1 ; 108 ; Up one string, back down the other. ; E3 E5 A3 A5 A3 E5 E3 E0 | E3 E5 A3 A5 A7 A5 A3 _
Tin roof ; 0 ; 98 ; An A minor riff that keeps returning to the open string. ; A0 A3 A0 D2 A0 A3 D0 _ | A0 A3 A0 D2 D0 A3 A0 _
Copper wire ; 1 ; 100 ; Open A as a drone under a moving line. ; A0 A0 D2 A0 D3 A0 D2 D0 | A0 A0 D2 A0 A3 A2 A0 _
Back lot ; 0 ; 88 ; Half the bar is silence. Respect it. ; A0 A0 - A3 D0 - - - | A0 A0 - A3 D2 - D0 -
Undertow ; 1 ; 94 ; A riff in D that drags downward. ; D0 _ D3 D0 A3 _ A0 A3 | D0 _ D3 D5 D3 D0 A3 _
Slag heap ; 1 ; 112 ; Dark half steps near the nut. ; E0 E0 E1 E0 E0 E3 E1 E0 | E0 E0 E1 E0 A1 A0 E3 E1
Black ice ; 2 ; 120 ; Fast half steps. Keep your hand loose. ; E0 E1 E0 A2 E0 E1 A3 A2 | E0 E1 E0 A2 A5 A3 A2 A0
Freight yard ; 0 ; 96 ; Two notes, then the open string. ; E3 E3 E0 E0 E5 E5 E0 E0 | E3 E3 E0 E0 E2 E2 E0 E0
Lamp oil ; 1 ; 86 ; Slides from below give it a slouch. ; E3 E5s _ A3 A5 _ E5 E3 | E0 _ E3 E5s _ E3 E0 _
Broken meter ; 2 ; 92 ; Groups of three, three and two. ; E0 E3 E5 E0 E3 A0 E0 A2 | A0 E3 E0 A0 E3 E0 E3 E5
Chain drive ; 1 ; 110 ; Skips from the bottom string to the D string. ; E0 D2 E0 D0 E0 A2 E0 A0 | E0 D2 E0 D4 E0 D2 E0 D0
Salt flats ; 0 ; 90 ; Wide open and simple. ; A0 _ A0 _ D0 _ D2 _ | A3 _ A2 _ A0 _ _ _
Two-door ; 0 ; 100 ; A question, then the same question lower. ; A2 A0 A2 D0 A2 _ A0 _ | E5 E3 E5 A2 E5 _ E3 _
Pressure valve ; 1 ; 104 ; Builds up one fret at a time. ; E0 E0 E3 E3 E4 E4 E5 E5 | A0 A0 A2 A2 A3 A3 A2 A0`);

  written('Riffs', 'Power-chord riffs', ['Only two strings should sound. Mute the rest with your first finger.', 'Keep the shape and slide it. Do not lift and rebuild.', 'The rests matter as much as the chords.'], `
Garage door ; 0 ; 104 ; Two chords and a gap. ; E3* E3* - E3* A3* _ A3* - | E3* E3* - E3* A5* _ A3* -
Fire escape ; 0 ; 100 ; Climbs, then drops home. ; E0* E0* E3* _ E5* _ E3* _ | E0* E0* E3* _ A0* _ E0* _
Parking garage ; 1 ; 112 ; Pushes ahead of the beat. ; E5* _ E5* E8* _ E8* E7* _ | E5* _ E5* E3* _ E3* E5* _
Third rail ; 1 ; 118 ; Open low E between every chord. ; E3* E0 E0 E5* E0 E0 E7* E0 | E8* E0 E0 E7* E0 E0 E5* E3*
Storm drain ; 0 ; 88 ; Slow and heavy. Let them ring. ; E0* _ _ _ E3* _ _ _ | E1* _ _ _ E0* _ _ _
Loading ramp ; 1 ; 108 ; The chords move on the "and". ; A0* A0* A0* A3* _ A3* A5* A5* | A0* A0* A0* A3* _ A5* A3* _
Wrecking ball swing ; 1 ; 96 ; Big jumps between strings. ; E5* E5* A5* A5* E8* E8* A7* A7* | E5* E5* A5* A5* A3* _ - -
Tar and chip ; 0 ; 92 ; Two hits and a hold, four times. ; A2* A2* _ _ E5* E5* _ _ | E3* E3* _ _ E5* E5* _ _
Half-pipe ; 1 ; 124 ; Fast changes on neighboring frets. ; E5* E5* E7* E7* E8* E8* E7* E7* | E5* E5* E3* E3* E5* _ - -
Quarry ; 1 ; 100 ; A chunky gallop with a chord on top. ; E0 E0 E3* E0 E0 E5* E0 E0 | E6* _ E5* _ E3* _ E0* _
Overpass ; 0 ; 106 ; Four chords, steady eighths. ; E3* E3* E3* E3* A5* A5* A5* A5* | A7* A7* A7* A7* A3* A3* A3* A3*
Switch yard ; 2 ; 126 ; Chords and single notes trading places. ; E7* E0 E10 E0 E8* E0 E7 E0 | E5* E0 E8 E0 E7* E0 E5 E3
Loose bolts ; 1 ; 110 ; The hole is on beat one. ; - E5* E5* _ - E8* E7* _ | - E5* E5* _ - E3* E5* _
Cold start ; 0 ; 98 ; One chord, three rhythms. ; A0* - A0* A0* - A0* A0* - | A0* A0* - A0* _ _ A3* A2*
Sheet metal ; 2 ; 132 ; Quick half-step moves. ; E0* E0* E1* E0* E0* E3* E1* E0* | E0* E0* E1* E0* E6* E5* E3* E1*`);

  const LICK = ['Learn the notes slowly, without any rhythm, then add the timing.', 'Bends should reach the pitch two frets higher. Check them.', 'Play it over the matching jam track and leave space after it.'];
  written('Licks', 'Minor pentatonic licks in A', LICK, `
Falling leaf ; 0 ; 72 ; Straight down the box with a rest to breathe. ; e8 e5 B8 B5 G7 G5 D7 _ | D5 D7 _ _ - - - -
Short question ; 0 ; 76 ; Four notes that want an answer. ; G5 G7 B5 _ G7 _ _ _ | - - - - - - - -
Short answer ; 0 ; 76 ; And here is the answer. ; G7 G5 D7 _ D5 D7 _ _ | - - - - - - - -
Slow climb ; 0 ; 70 ; Up through three strings, landing on the root. ; D5 D7 G5 G7 B5 _ e5 _ | _ _ - - - - - -
Bend and fall ; 1 ; 68 ; One bend, then tumble down. ; G7b _ B5 e5 B8 B5 G7 G5 | D7 _ _ _ - - - -
Double back ; 1 ; 74 ; Every phrase turns round on itself. ; e5 B8 B5 B8 G7 B5 G7 G5 | D7 G5 D7 D5 D7 _ _ _
Two and two ; 0 ; 74 ; Pull-offs down each string. ; e8 e5p B8 B5p G7 G5p D7 D5p | A7 A5p D7 _ _ _ - -
Rising heat ; 1 ; 72 ; Hammer-ons up the box, then hang on the top note. ; D5 D7h G5 G7h B5 B8h e5 e8h | e8 _ e5 _ _ _ - -
Cry once ; 1 ; 62 ; Bend, hold it, let it down slowly. ; G7b _ _ G7r G5 _ D7 _ | _ _ - - - - - -
Cry twice ; 1 ; 62 ; The same bend twice, the second time with an answer. ; G7b _ G7r _ G7b _ G7r G5 | D7 G5 D7 _ _ _ - -
High bend ; 1 ; 66 ; The bend on the B string, the sound of a thousand solos. ; B8b _ e5 B8 B5 _ G7 _ | B5 G7 G5 D7 _ _ - -
Repeater ; 2 ; 80 ; A four-note loop. Play it until it blurs. ; G7b e5 B5 G7 G7b e5 B5 G7 | G7b e5 B5 G7 G5 D7 _ _
Machine loop ; 2 ; 84 ; Three-note loop that slides across the beat. ; e8 e5p B8 e8 e5p B8 e8 e5p | B8 e8 e5p B8 B5 G7 _ _
Low talk ; 0 ; 78 ; The whole lick stays on the bottom strings. ; A7 A5 E8 E5 A5 _ A7 _ | D5 A7 A5 E8 E5 _ _ _
Slide in ; 0 ; 70 ; Slide up to the root, then walk away from it. ; D5 D7s _ G5 D7 D5 A7 _ | D7 _ _ _ - - - -
Three strings ; 1 ; 76 ; Skips the string in between. ; e5 G7 e8 G7 B5 D7 B8 D7 | G5 A7 G7 A7 D7 _ _ _
Late entry ; 1 ; 74 ; Nothing on beat one. ; - - e5 e8 e5 B8 B5 G7 | - - G5 G7 G5 D7 _ _
Stair skip ; 1 ; 72 ; Down two, up one, all the way. ; e8 B8 e5 B5 B8 G7 B5 G5 | G7 D7 G5 D5 D7 _ _ _
Shake it off ; 1 ; 78 ; Hammer, pull, move down. ; G5 G7h G5p D7 G5 G7h G5p D7 | D5 D7h D5p A7 D7 _ _ _
Whole box run ; 2 ; 88 ; Top to bottom and starting back up, without a stop. ; e8 e5 B8 B5 G7 G5 D7 D5 | A7 A5 E8 E5 A5 A7 D5 D7`);
  written('Licks', 'Blues licks in E', LICK, `
Front porch ; 0 ; 72 ; Open strings and one blue note. ; G0 G1h e0 B3 e0 B0 G0 _ | G2 G0 D2 _ _ _ - -
Open-string stumble ; 1 ; 76 ; Pull-offs to open strings all the way down. ; e3 e0p B3 B0p G2 G0p D2 D0p | A2 A1 A0 E3 E0 _ _ _
Blue note walk ; 1 ; 74 ; Three half steps in the middle. ; A0 A1 A2 D0 D2 _ G0 _ | D2 D0 A2 A1 A0 E3 E0 _
Turn the key ; 1 ; 70 ; A slow climb that ends on the home chord. ; E0 E3 A0 A1 A2 D0 D2 _ | G0 G1h B0+e0 _ _ _ - -
Shotgun shack ; 0 ; 78 ; Call on the low strings, answer on the high ones. ; E0 E3 A0 _ E0 _ - - | B3 B0 G2 G0 _ _ - -
Back step ; 0 ; 74 ; Two steps down, one step back up. ; B3 B0 G2 B0 G2 G0 D2 _ | G0 D2 D0 A2 D0 _ D2 _
Coal chute ; 1 ; 78 ; Starts high, slides through the blue note and lands low. ; e3 e0 B3 e0 B3 B0 G3 G2 | G0 D2 A2 A1 A0 E3 E0 _
Rain barrel ; 1 ; 68 ; Double notes on the top two strings. ; B0+e0 B3+e3 _ B0+e0 G2 G0 D2 _ | E0 _ _ _ - - - -
Tail light ; 1 ; 72 ; Falling sixths, the sweet side of the blues. ; G7+e7 _ G6+e6 _ G5+e5 _ G4+e4 _ | G1+e0 _ _ _ E0 _ _ _
Slow drip ; 0 ; 60 ; Very few notes. Make each one count. ; B3 _ _ B0 _ _ G2 _ | G0 _ _ D2 _ _ _ _
Muddy boots ; 1 ; 80 ; A low riff with a bend on the third fret. ; E0 E0 E3b _ E3r E0 A2 A0 | E3 E0 _ _ E0 _ - -
Last call ; 2 ; 76 ; Runs the full scale, then stops dead. ; e3 e0 B3 B0 G3 G2 G0 D2 | D0 A2 A1 A0 E3 E0 _ -`);
  written('Licks', 'Major and country licks in G', ['Keep it light and even.', 'Let open strings ring into the next note.', 'Works over any G chord.'], `
G run ; 0 ; 92 ; The classic ending for a bluegrass phrase, in its plainest form. ; E3 A0 A1 A2 D0 D2 G0 _ | E3 _ G0+B0+e3 _ _ _ - -
Sunday best ; 0 ; 80 ; Five sweet notes, up and back. ; G0 G2 B0 B3 e0 _ e3 _ | e0 B3 B0 G2 G0 _ _ _
Screen door ; 0 ; 84 ; Hammers from open strings. ; D0 D2h G0 G2h B0 B3h e0 e3h | e3 e0 B3 B0 G0 _ _ _
Tractor wave ; 1 ; 88 ; The flat third slides up to the major third. ; D5 D7 G3 G4s _ B3 G5 _ | G4 G2 D5 _ _ _ - -
Creek bend ; 1 ; 78 ; A country bend with a note held above it. ; G7b _ B8 _ G7r G5 D8 D5 | G5 _ _ _ - - - -
Hay loft ; 1 ; 90 ; Skips between strings like a banjo roll. ; G0 B0 e3 G0 B0 e3 G0 B0 | G2 B3 e0 G0 B0 _ e3 _
Corn maze ; 2 ; 96 ; Quick turns in the open position. ; e3 e0 B3 e0 B3 B0 G2 B0 | G2 G0 D4 G0 D2 D0 A2 E3
Good neighbor ; 0 ; 76 ; Two strings at a time. ; B3+e3 _ B0+e0 _ G2+B3 _ G0+B0 _ | G0+B0+e3 _ _ _ _ _ - -
Dust road ; 1 ; 82 ; Chromatic notes fill the gaps. ; E3 E3 A1 A2 D0 D0 D2 D4 | G0 _ B0 _ e3 _ _ _
Clothesline ; 1 ; 80 ; Slides up the B string. ; B3 B5s B3 G5 B3 _ G4 _ | G5 G4 G2 D5 G5 _ _ _`);
  written('Licks', 'Soulful licks in A Dorian and A major', LICK, `
Velvet rope ; 1 ; 70 ; The raised sixth gives it a glow. ; G5 G7 B7 _ B5 G7 G5 D7 | G4 G5 D7 _ _ _ - -
Corner booth ; 1 ; 74 ; Little slides on the G string. ; G5 G7s G5s D7 G5 _ B5 _ | B7 B5 G7 _ _ _ - -
Late show ; 2 ; 78 ; A run that touches every note of the mode. ; D5 D7 G4 G5 G7 B5 B7 B8 | e5 e7 e8 e7 e5 B8 B7 B5
Gold tooth ; 1 ; 72 ; Double notes in fourths. ; B5+e5 _ G7+B8 _ G4+B5 _ D7+G7 _ | D5+G5 D7+G7 _ _ _ _ - -
Easy does it ; 0 ; 68 ; Major pentatonic and in no hurry. ; G6 _ B5 _ e5 _ B7 B5 | G6 _ G4 _ D7 _ _ _
Porch swing ; 0 ; 74 ; Sways between two notes. ; B5 B7 B5 G6 B5 B7 B5 G6 | G4 G6 G4 D7 _ _ - -
Honey jar ; 1 ; 70 ; Thirds, up and back. ; B5+e4 _ B7+e5 _ B9+e7 _ B7+e5 _ | B5+e4 _ G6+B5 _ _ _ - -
Afterglow ; 1 ; 64 ; Ends on the sixth and leaves it hanging. ; e5 B7 B5 G6 B5 _ G6 G4 | D7 G4 G6 _ _ _ _ _
Window light ; 0 ; 66 ; Long notes with room around them. ; e5 _ _ B7 B5 _ _ _ | G6 _ _ B5 G6 _ _ _
Slow spin ; 1 ; 72 ; Hammer, pull, and round again. ; G5 G7h G5p D7 G4 G5h D7 _ | B5 B7h B5p G7 G5 G4 D7 _`);

  // shuffles: the same twelve-bar shape with different right-hand and left-hand ideas, in the three easy open keys
  const KEY = { A: ['A0', 'D0', 'E0'], E: ['E0', 'A0', 'A2'], D: ['D0', 'G0', 'A0'], G: ['E3', 'A3', 'A5'], C: ['A3', 'D3', 'E3'] }, S = 'EADGBe';
  const up = (n, s, f) => `${S[S.indexOf(n[0]) + s]}${+n.slice(1) + f}`;
  const FIG = [
    ['steady', 'Boogie, plain', 0, 'Root and fifth, then root and sixth.', (n) => { const a = `${n}+${up(n, 1, 2)}`, b = `${n}+${up(n, 1, 4)}`; return [a, a, b, b, a, a, b, b]; }],
    ['climb', 'Boogie with the flat seven', 1, 'The top note climbs one step further each beat, then comes back.', (n) => { const v = [2, 4, n.endsWith('0') ? 5 : 4, 4].map((f) => `${n}+${up(n, 1, f)}`); return v.flatMap((x) => [x, x]); }],
    ['walk', 'Walking bass line', 1, 'Single notes up the chord and down again.', (n) => [n, n, up(n, 0, 4), up(n, 0, 4), up(n, 1, 2), up(n, 1, 2), up(n, 1, 4), up(n, 1, 2)]],
    ['stop', 'Stop time', 0, 'One hit, then silence. Sing in the gaps.', (n) => { const a = `${n}+${up(n, 1, 2)}`; return [a, a, '-', '-', a, '-', '-', '-']; }],
  ];
  set('Riffs', 'Blues shuffles', Object.keys(KEY).flatMap((k) => FIG.filter(([id]) => !(k === 'A' && id === 'steady') && !(id === 'climb' && 'GC'.includes(k))).map(([id, name, lv, desc, fig]) => {
    const [I, IV, V] = KEY[k];
    return { id: `shuf-${k}-${id}`, title: `${name}, in ${k}`, lv, bpm: 92, tab: conv([I, IV, I, I, V, IV, I, I].flatMap(fig).join(' ')), desc: `${desc} Eight bars of blues in ${k}.`, tips: ['Swing it: long-short, long-short.', 'Keep your first finger anchored and stretch with your ring finger or pinky.', 'Rest your palm by the bridge for a thump.'] };
  })));

  written('Riffs', 'Bass runs between chords', ['Hold the chord until the run starts.', 'The last note of the run is the bass note of the new chord, right on beat one.', 'Play the bass notes louder than the strums.'], `
G to C ; 0 ; 88 ; Walks up from G to C. ; E3 _ G0+B0+e3 _ E3 _ A0 A2 | A3 _ G0+B1+e0 _ A3 _ G0+B1+e0 _
C to G ; 0 ; 88 ; Walks back down from C to G. ; A3 _ G0+B1+e0 _ A3 _ A2 A0 | E3 _ G0+B0+e3 _ E3 _ G0+B0+e3 _
G to D ; 0 ; 88 ; Up through A, B and C to D. ; E3 _ G0+B0+e3 _ A0 A2 A3 _ | D0 _ G2+B3+e2 _ D0 _ G2+B3+e2 _
D to G ; 0 ; 88 ; Down from D to G. ; D0 _ G2+B3+e2 _ A3 A2 A0 _ | E3 _ G0+B0+e3 _ E3 _ G0+B0+e3 _
C to Am ; 0 ; 84 ; One passing note between two close chords. ; A3 _ G0+B1+e0 _ A3 _ A2 _ | A0 _ G2+B1+e0 _ A0 _ G2+B1+e0 _
Am to F ; 1 ; 84 ; Down through G to a low F. ; A0 _ G2+B1+e0 _ A0 _ E3 _ | E1 _ G2+B1+e1 _ E1 _ G2+B1+e1 _
F to C ; 1 ; 84 ; A longer walk up to C. ; E1 _ G2+B1+e1 _ E3 A0 A2 _ | A3 _ G0+B1+e0 _ A3 _ G0+B1+e0 _
Em to G ; 0 ; 88 ; Two steps up the low E string. ; E0 _ G0+B0+e0 _ E0 _ E2 _ | E3 _ G0+B0+e3 _ E3 _ G0+B0+e3 _
G to Em ; 0 ; 88 ; Two steps down the low E string. ; E3 _ G0+B0+e3 _ E3 _ E2 _ | E0 _ G0+B0+e0 _ E0 _ G0+B0+e0 _
A to D ; 0 ; 90 ; Three notes up the A string. ; A0 _ G2+B2+e0 _ A0 A2 A4 _ | D0 _ G2+B3+e2 _ D0 _ G2+B3+e2 _
D to A ; 0 ; 90 ; And back down it. ; D0 _ G2+B3+e2 _ D0 A4 A2 _ | A0 _ G2+B2+e0 _ A0 _ G2+B2+e0 _
A to E ; 0 ; 90 ; Down the low E string to the open note. ; A0 _ G2+B2+e0 _ E4 _ E2 _ | E0 _ G1+B0+e0 _ E0 _ G1+B0+e0 _
E to A ; 0 ; 90 ; Up the low E string to the open A. ; E0 _ G1+B0+e0 _ E0 E2 E4 _ | A0 _ G2+B2+e0 _ A0 _ G2+B2+e0 _
Am to C ; 0 ; 84 ; Up the A string, one step at a time. ; A0 _ G2+B1+e0 _ A0 _ A2 _ | A3 _ G0+B1+e0 _ A3 _ G0+B1+e0 _
Em to C ; 0 ; 86 ; Up from the open low string to C. ; E0 _ G0+B0+e0 _ E0 E3 A2 _ | A3 _ G0+B1+e0 _ A3 _ G0+B1+e0 _
Dm to Am ; 0 ; 84 ; Down through C and B to A. ; D0 _ G2+B3+e1 _ D0 A3 A2 _ | A0 _ G2+B1+e0 _ A0 _ G2+B1+e0 _
G, round trip ; 1 ; 92 ; G to C and home again, two bars, two runs. ; E3 _ G0+B0+e3 _ E3 A0 A2 _ | A3 _ G0+B1+e0 _ A3 A2 A0 _`);

  written('Riffs', 'Turnarounds', ['A turnaround fills the last two bars of a blues and points back to the top.', 'Land the last chord right on time, even if you drop a note before it.'], `
Falling thirds in E ; 1 ; 74 ; Two notes stepping down together to E, then B7. ; G4+B3 e0 G3+B2 e0 G2+B1 e0 G1+B0 _ | E0 _ A0 A1 A2 D1+G2+B0 _ _
Straight down in E ; 0 ; 74 ; One note at a time over the open high E. ; B5 e0 B4 e0 B3 e0 B2 e0 | B0 _ A0 A1 A2 D1+G2+B0 _ _
Climb in E ; 1 ; 76 ; The low string walks up to B7. ; E0 E0 E4 E4 A0 A0 A1 A1 | E0+A2 _ A0 A1 A2 D1+G2+B0 _ _
Falling in A ; 1 ; 74 ; A chord melting down by half steps. ; D5+B5 e5 D4+B4 e5 D3+B3 e5 D2+B2 _ | A0 _ D0 D1 D2 E0+G1+B0 _ _
Walk-up in A ; 0 ; 78 ; Straight up the middle. ; A0 A0 A4 A4 D0 D0 D1 D1 | D2 _ E3 E2 E0 G1+B0+e0 _ _
Thirds in A ; 1 ; 72 ; Pairs of notes on the G and B strings. ; G6+B5 _ G5+B5 _ G4+B4 _ G2+B2 _ | A0 _ E2 E3 E4 E0+D0+G1 _ _
Falling in G ; 1 ; 80 ; The bass steps down while the top stays put. ; A5+G4 B3 A4+G4 B3 A3+G4 B3 A2+G4 _ | E3 _ A3 A4 A5 D4+G5+B3 _ _
Country in C ; 1 ; 84 ; A bouncing bass that ends on G7. ; A3 G0+B1 E3 G0+B1 A3 A2 A0 E3 | A3 _ E3 E3 A2 D0+G0+B0+e1 _ _
Lazy in D ; 0 ; 70 ; A small shape stepping down to A7. ; G7+B7 _ G5+B6 _ G4+B5 _ G2+B3 _ | D0 _ A0 D2 _ A0+D2+G0+B2 _ _
One-string in E ; 0 ; 78 ; Everything on the low strings. ; E0 E0 A2 A2 A1 A1 A0 A0 | E3 E3 E0 _ A2 _ _ _`);

  window.TAB_MORE = out;
})();
