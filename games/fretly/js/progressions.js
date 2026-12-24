/* Chord progressions by style, for the Progression Player on the Chords page.
 * One per line, one roman numeral per bar, then an optional name after "|".
 * Capitals are major, small letters minor, b lowers the root a half step. In a minor key everything is counted from the minor tonic. */
(function () {
  const STYLES = [
    ['pop', 'Pop loops', '', `
I V IV V
I V ii IV
I V vi iii
I V vi V
I V IV IV
I V iii IV
I V iii vi
I V ii V
I V vi ii
I V IV I
I V IV vi
I V IV ii
I V V IV
I V I IV
I IV I V
I IV ii V
I IV V IV
I IV V V
I IV vi IV
I IV iii vi
I IV V vi
I IV ii IV
I IV IV V
I IV V ii
I IV vi ii
I IV vi iii
I IV iii V
I IV iii IV
I vi ii V
I vi V IV
I vi iii IV
I vi IV I
I vi V V
I vi ii IV
I vi iii V
I vi I V
I vi I IV
I iii IV V
I iii vi IV
I iii vi V
I iii IV I
I iii ii V
I iii IV IV
I iii V IV
I iii V vi
I ii IV V
I ii iii IV
I ii V I
I ii vi IV
I ii IV I
I ii vi V
I ii V IV
I ii iii V
I ii I IV
I I IV V
I I V V
I I vi IV
I I IV IV
I I V IV
I I vi V`],
    ['away', 'Pop, starting away from home', '', `
IV I V vi
IV V I vi
IV V vi I
IV V iii vi | Royal road
IV I V V
IV I ii V
IV vi V I
IV vi I V
IV V I I
IV V I V
IV I vi V
IV I IV V
IV V IV I
IV iii ii I
IV iii ii V
IV iii vi V
IV ii V I
IV V vi V
IV I iii vi
IV vi ii V
vi V IV V
vi IV V I
vi V I IV
vi I V IV
vi ii V I
vi iii IV I
vi iii IV V
vi IV ii V
vi IV V V
vi V IV IV
vi I IV V
vi IV I I
vi IV V IV
vi ii IV V
vi V ii IV
vi V IV I
ii IV I V
ii V I vi
ii IV V I
ii V vi IV
ii IV vi V
ii vi IV V
ii iii IV V
ii V iii vi
ii vi V IV
V IV I I
V vi IV I
V IV I V
iii vi IV V
iii vi ii V
iii IV V I
iii vi IV I`],
    ['folk', 'Folk and country', '', `
I I IV I I I V I
I I V I IV I V I
I IV I V I IV V I
I I V V V V I I
I I I V V V V I
I IV I I I V V I
I I IV IV V V I I
I IV V I IV I V I
I I IV I V IV I I
IV I V I IV V I I
I V I V I V V I
I I vi vi IV V I I
I I IV I IV I V I
I V vi IV I V V I
I I I IV IV I V I
I I7 IV IV I V I I
I I7 IV iv I V I I
I IV I V V IV I I
V V I I IV V I I
IV IV I I V V I I
I I II7 II7 V7 V7 I I
I VI7 II7 V7 | Ragtime turnaround
III7 VI7 II7 V7 | Ragtime circle
I III7 IV V
I III7 VI7 II7 V7 V7 I I
I I7 IV V7
I I7 IV I
I V7 V7 I
I IV V7 I
I ii V7 I
I vi II7 V7
I I V7 V7
I I V7 I
I IV I V7
IV I V7 I
V7 V7 I I
I I IV V7
I IV II7 V7
I V7 I IV
I vi IV V7`],
    ['rock', 'Rock with the flat seven', '', `
I bVII IV I
I bVII IV IV
I bVII bVI bVII
I bVII I IV
I bVII IV V
I bVII V IV
I bVII I bVII
I bVII bIII IV
I bVII vi IV
I bVII bVI V
I bIII IV I
I bIII bVII IV
I bIII IV IV
I bIII IV bVII
I bIII bVI bVII
I bIII bVII I
I bIII V IV
I bIII IV V
I IV bVII I
I IV bVII IV
I IV bIII bVII
I IV bVI bVII
I IV bIII IV
I V bVII IV
I V bVI bVII
I V bIII IV
I bVI bVII I
I bVI IV I
I bVI bIII bVII
I bVI bVII V
I bVI IV V
IV bVII I I
IV bIII I I
bVII IV I I
bVII I IV I
bVI bVII I I
bVI bIII bVII I
bIII bVII IV I
V bVII IV I
I I bVII IV
I I bVII bVII
I I bIII IV
I V IV bVII
I II IV I
I III IV iv`],
    ['minor', 'Minor keys', 'minor', `
i bVI bIII bVII
i bVI bVII i
i bVI bVII bVII
i bVI iv V
i bVI iv bVII
i bVI bIII V
i bVI V V
i bVI bVII V
i bVI v bVII
i bVII bVI bVII
i bVII bVI V | Andalusian cadence
i bVII bVI bVI
i bVII iv V
i bVII iv bVI
i bVII bIII bVI
i bVII bIII iv
i bVII i V
i bVII v bVI
i bVII iv i
i iv V i
i iv bVII bIII
i iv v i
i iv bVI V
i iv bVII i
i iv bVI bVII
i iv i V
i iv bIII bVII
i iv v bVI
i iv V V
i v bVI bVII
i v iv V
i v bVI iv
i v iv bVII
i v bVII iv
i v i bVII
i v bVI bIII
i bIII bVII bVI
i bIII bVII iv
i bIII iv V
i bIII bVI V
i bIII bVI bVII
i bIII iv bVI
i bIII v iv
i V i bVII
i V bVI bIII
i V bVI iv
i V iv V
i i iv V
i i bVI bVII
i i bVII bVI
i i iv iv
i i bVI V
bVI bVII i i
bVI bVII i bIII
bVI bIII bVII i
bVI iv i V
bVI bVII v i
bVI i bVII iv
iv i V i
iv bVII bIII bVI
iv i bVI V
iv bVI V i
iv bVI bVII i
bIII bVII i bVI
bIII bVI iv V`],
    ['soul', 'Soul and R&B', '', `
Imaj7 vi7 ii7 V7
Imaj7 iii7 IVmaj7 V7
Imaj7 IVmaj7 iii7 vi7
Imaj7 ii7 iii7 IVmaj7
Imaj7 iii7 vi7 V7
Imaj7 vi7 IVmaj7 V7
Imaj7 IVmaj7 ii7 V7
Imaj7 V7 vi7 IVmaj7
Imaj7 I7 IVmaj7 iv
Imaj7 III7 vi7 I7
Imaj7 ii7 Imaj7 IVmaj7
Imaj7 bVIImaj7 IVmaj7 Imaj7
IVmaj7 iii7 ii7 Imaj7
IVmaj7 iii7 vi7 V7
IVmaj7 III7 vi7 I7
IVmaj7 V7 iii7 vi7
IVmaj7 iii7 ii7 V7
IVmaj7 iv iii7 vi7
IVmaj7 III7 vi7 vi7
IVmaj7 V7 Imaj7 vi7
ii7 V7 Imaj7 IVmaj7
ii7 iii7 IVmaj7 V7
ii7 IVmaj7 vi7 V7
ii7 iii7 vi7 V7
ii7 V7 iii7 vi7
vi7 ii7 V7 Imaj7
vi7 V7 IVmaj7 iii7
vi7 iii7 IVmaj7 V7
vi7 iii7 ii7 V7
vi7 IVmaj7 ii7 III7
I I7 IV iv
I III7 vi IV
I vi ii7 Vsus4
I iii IV iv
I II7 IV I
I IV I7 IV
I III7 IV iv
vi ii7 V7 I
iii7 vi7 ii7 V7
iii7 bIIImaj7 ii7 V7`],
    ['jazz', 'Jazz', '', `
ii7 V7 Imaj7 Imaj7
ii7 V7 Imaj7 VI7
ii7 V7 Imaj7 vi7
ii7 V7 iii7 VI7
ii7 bII7 Imaj7 Imaj7 | Tritone substitution
ii7 V7 I6 I6
ii7 V9 Imaj7 VI7
ii7 V9 Imaj7 Imaj7
iii7 VI7 ii7 V7 | Three-six-two-five
iii7 VI7 ii7 bII7
Imaj7 VI7 ii7 V7
Imaj7 vi7 II7 V7
Imaj7 bIII7 bVI7 bII7
Imaj7 bIII7 ii7 bII7
I6 VI7 II7 V7
I6 vi7 ii7 V7
Imaj7 IV7 iii7 VI7
Imaj7 #ivø7 VII7 iii7
Imaj7 bVII7 Imaj7 VI7
IVmaj7 bVII7 Imaj7 Imaj7 | Backdoor
IVmaj7 iv bVII7 Imaj7
IVmaj7 IV7 iii7 VI7
#ivø7 iv iii7 bIII7
VI7 II7 V7 Imaj7
III7 VI7 II7 V7 Imaj7 Imaj7 ii7 V7
Imaj7 Imaj7 ii7 V7 iii7 VI7 ii7 V7
ii7 V7 Imaj7 Imaj7 ii7 V7 Imaj7 VI7
Imaj7 VI7 ii7 V7 Imaj7 VI7 II7 V7
Imaj7 I7 IVmaj7 iv iii7 VI7 ii7 V7
ii7 V7 iii7 VI7 ii7 V7 I6 I6`],
    ['jazzminor', 'Jazz in minor', 'minor', `
iiø7 V7 i7 i7
iiø7 V7 i6 i6
iiø7 V7 i7 bVI7
i7 iv7 iiø7 V7
i7 bVI7 iiø7 V7
i6 bVI7 V7 i6
i7 iv7 bVII7 bIIImaj7
i7 bVImaj7 iiø7 V7
i7 bVII7 bVImaj7 V7
i7 iv7 V7 i7
iv7 bVII7 bIIImaj7 bVImaj7
iv7 bVII7 bIIImaj7 bVImaj7 iiø7 V7 i7 i7 | Minor circle
i7 iv7 bVII7 bIIImaj7 bVImaj7 iiø7 V7 i7 | Minor circle from home
bVImaj7 V7 i7 i7
bVI7 V7 i7 iv7`],
    ['blues', 'Blues forms', '', `
I7 I7 I7 I7 IV7 IV7 I7 I7 V7 IV7 I7 V7 | 12-bar blues
I7 IV7 I7 I7 IV7 IV7 I7 I7 V7 IV7 I7 V7 | 12-bar, quick change
I7 I7 I7 I7 IV7 IV7 I7 I7 V7 IV7 I7 I7 | 12-bar, no turnaround
I7 I7 I7 I7 IV7 IV7 I7 I7 V7 V7 I7 V7 | 12-bar, long five
I7 IV7 I7 I7 IV7 IV7 I7 I7 V7 V7 I7 I7 | 12-bar, quick change and long five
I7 I7 I7 I7 IV7 IV7 I7 VI7 II7 V7 I7 V7 | 12-bar with a ragtime ending
I7 IV7 I7 I7 IV7 IV7 I7 VI7 ii7 V7 I7 V7 | 12-bar jazz blues
I7 IV7 I7 I7 IV7 IV7 iii7 VI7 ii7 V7 I7 VI7 | 12-bar jazz blues, more changes
I7 I7 I7 I7 IV7 iv I7 I7 V7 IV7 I7 V7 | 12-bar with a minor four
I7 I7 I7 I7 IV7 IV7 I7 I7 bVI7 V7 I7 I7 | 12-bar, flat six before five
I9 I9 I9 I9 IV9 IV9 I9 I9 V9 IV9 I9 V9 | 12-bar in ninth chords
I I I I7 IV IV I I V IV I I | 12-bar, plain chords
I7 V7 IV7 IV7 I7 V7 I7 V7 | 8-bar blues
I7 I7 IV7 IV7 I7 V7 I7 V7 | 8-bar blues, plain
I7 IV7 I7 I7 IV7 V7 I7 I7 | 8-bar blues, home early
I I7 IV7 iv I7 V7 I7 V7 | 8-bar with a minor four
I7 VI7 II7 V7 I7 IV7 I7 V7 | Ragtime blues
I7 IV7 I7 V7 | 4-bar blues turnaround
I7 I7 IV7 I7 | 4-bar blues, one and four
V7 IV7 I7 V7 | Last line of the blues
IV7 IV7 I7 I7 | Middle line of the blues
I7 IV7 V7 IV7 | One-four-five loop
I7 bIII7 IV7 I7 | Rock blues loop
I7 bVII7 IV7 I7 | Rolling blues loop`],
    ['minorblues', 'Minor blues', 'minor', `
i7 i7 i7 i7 iv7 iv7 i7 i7 bVI7 V7 i7 V7 | 12-bar minor blues
i7 iv7 i7 i7 iv7 iv7 i7 i7 bVI7 V7 i7 i7 | Minor blues, quick change
i7 i7 i7 i7 iv7 iv7 i7 i7 iiø7 V7 i7 V7 | Minor blues, two-five ending
i i i i iv iv i i V iv i V | Minor blues, plain chords
i7 i7 i7 i7 iv7 iv7 i7 i7 v7 iv7 i7 i7 | Minor blues, soft five
i7 iv7 i7 V7 | Minor blues turnaround`],
    ['vamp', 'Two-chord vamps', '', `
I IV
I V
I vi
I ii
I iii
I bVII
I bIII
I bVI
I iv
I bII
I II
I Isus4
I I7
Imaj7 IVmaj7
Imaj7 ii7
Imaj7 vi7
Imaj7 iii7
Imaj7 bVIImaj7
I7 IV7
I9 IV9
I7 bVII7
ii7 V7
IV V
vi IV
vi V
I I vi vi
I I ii ii
I I I IV`],
    ['minorvamp', 'Minor vamps', 'minor', `
i iv
i bVII
i bVI
i v
i V
i IV
i bII
i bIII
i ii
i7 IV7
i7 IV9
i7 iv7
i7 v7
i7 bVII7
i7 ii7
i7 bVImaj7
i i6
i i iv v
i i i bVII
i7 i7 IV7 IV7`],
    ['modal', 'Dorian and other modes', 'minor', `
i IV i bVII
i IV bVII i
i IV bIII bVII
i ii bIII IV
i bIII IV i
i IV v i
i bVII IV i
i bIII IV bVII
i7 IV7 i7 bVII
i7 ii7 bIIImaj7 ii7
i bII i bVII
i bII bIII bII | Phrygian climb
i bII bVII i
i bIII bII i
i bII bVI bII
i bVII bII i
i bVI bII V
I bII bIII bII | Phrygian dominant
I bII I bvii
I bII iv bII`],
    ['latin', 'Latin and flamenco', 'minor', `
iv bIII bII I | Andalusian cadence, major ending
i bVII bVI V7
i iv V7 i
i i V7 V7
i V7 V7 i
i iv i V7
iv i V7 i
i bVI V7 i
i iv bVII7 bIII
i i iv iv V7 V7 i i
i iv V7 i bVI iv V7 i
i V7 i V7 iv i V7 i
i7 iv7 V7 V7
i bVII7 bIII V7
i7 IV7 iiø7 V7
bVI V7 i i
i iv bII V7
iv V7 i bVI`],
    ['eight', 'Eight-bar phrases', '', `
I V vi iii IV I IV V | Canon
I V vi iii IV I ii V
I V vi IV I V IV IV
I vi IV V I vi ii V
I IV V IV I IV V V
I iii IV V I iii IV iv
I IV I V vi IV V V
I I IV IV vi vi V V
I V IV IV I V vi V
vi IV I V vi IV V V
vi IV I V ii IV V V
IV V iii vi ii V I I
IV V iii vi IV V I V
IV I V vi IV I V V
I iii vi IV I iii IV V
I ii iii IV I ii IV V
I V ii IV I V IV V
I I V V vi vi IV IV
I IV vi V I IV ii V
I bVII IV I I bVII IV V
I bVII IV I bVI bVII I I
I V bVII IV I V bVI bVII
I III7 vi IV I V IV V
I VI7 II7 V7 I IV I V7
I I7 IV iv I V7 I V7
I vi iii IV I vi V V`],
    ['minoreight', 'Eight-bar phrases in minor', 'minor', `
i bVII bVI V i bVII bVI bVII
i bVI bIII bVII i bVI iv V
i iv bVII bIII bVI iv V V
i v bVI bIII iv i iv V
i bVII bIII bVI iv i V V
i i bVI bVI iv iv V V
i bIII bVII IV i bIII bVI V
i V bVII IV bVI bIII iv V
i iv i V i iv V i
bVI bVII i i bVI bVII bIII V
i bVI i bVI bIII bVII iv V`],
  ];
  const DEG = { i: 0, ii: 2, iii: 4, iv: 5, v: 7, vi: 9, vii: 11 };
  /** 'bVII7' -> { off: 10, qid: '7' } ; off = half steps above the key note */
  function numeral(txt) {
    const m = txt.match(/^([b#]?)(VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i)(.*)$/); if (!m) return null;
    const small = m[2] === m[2].toLowerCase(), x = m[3];
    const qid = x === 'ø7' ? 'm7b5' : small ? { '': 'min', 7: 'm7', 6: 'm6' }[x] : { '': 'maj', 7: '7', maj7: 'maj7', 6: '6', 9: '9', sus4: 'sus4' }[x];
    return qid ? { off: (DEG[m[2].toLowerCase()] + (m[1] === 'b' ? 11 : m[1] === '#' ? 1 : 0)) % 12, qid } : null;
  }
  const show = (t) => t.replace(/^b/, '♭').replace(/^#/, '♯');
  const groups = STYLES.map(([id, name, mode, text]) => ({
    id, name, minor: mode === 'minor',
    list: text.trim().split('\n').map((line) => {
      const [a, title] = line.split(' | '), bars = a.trim().split(' '), roman = bars.map(show).join(' – ');
      return { id: id + ':' + bars.join('-'), bars, minor: mode === 'minor', name: title ? `${title}${bars.length > 8 ? '' : ` (${roman})`}` : roman, roman };
    }),
  }));
  window.Progressions = { groups, all: [].concat(...groups.map((g) => g.list)), numeral, show };
})();
