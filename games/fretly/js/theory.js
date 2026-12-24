/* Music theory helpers: notes, tuning, frequencies */
(function () {
  const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

  // Standard tuning, low string (6th) to high string (1st): E2 A2 D3 G3 B3 E4
  const TUNINGS = {
    standard: { name: 'Standard (E A D G B E)', midi: [40, 45, 50, 55, 59, 64] },
    dropd: { name: 'Drop D (D A D G B E)', midi: [38, 45, 50, 55, 59, 64] },
    dadgad: { name: 'DADGAD', midi: [38, 45, 50, 55, 57, 62] },
    halfdown: { name: 'Half step down (Eb)', midi: [39, 44, 49, 54, 58, 63] },
    openg: { name: 'Open G (D G D G B D)', midi: [38, 43, 50, 55, 59, 62] },
    opend: { name: 'Open D (D A D F# A D)', midi: [38, 45, 50, 54, 57, 62] },
    opene: { name: 'Open E (E B E G# B E)', midi: [40, 47, 52, 56, 59, 64] },
    dropc: { name: 'Drop C (C G C F A D)', midi: [36, 43, 48, 53, 57, 62] },
    fulldown: { name: 'Whole step down (D G C F A D)', midi: [38, 43, 48, 53, 57, 62] },
    // g = menu group, up = some strings go tighter than normal, flats = spell with flats
    doubledropd: { g: 'Dropped tunings', name: 'Double drop D (D A D G B D)', midi: [38, 45, 50, 55, 59, 62] },
    dropcs: { g: 'Dropped tunings', name: 'Drop C# (C# G# C# F# A# D#)', midi: [37, 44, 49, 54, 58, 63] },
    dropb: { g: 'Dropped tunings', name: 'Drop B (B F# B E G# C#)', midi: [35, 42, 47, 52, 56, 61] },
    dropa: { g: 'Dropped tunings', name: 'Drop A (A E A D F# B)', midi: [33, 40, 45, 50, 54, 59] },
    cstandard: { g: 'Standard, lower', name: 'C standard (C F Bb Eb G C)', midi: [36, 41, 46, 51, 55, 60], flats: true },
    csstandard: { g: 'Standard, lower', name: 'C# standard (C# F# B E G# C#)', midi: [37, 42, 47, 52, 56, 61] },
    bstandard: { g: 'Standard, lower', name: 'B standard, baritone (B E A D F# B)', midi: [35, 40, 45, 50, 54, 59] },
    opena: { g: 'Open chords', name: 'Open A (E A E A C# E)', midi: [40, 45, 52, 57, 61, 64], up: true },
    openc: { g: 'Open chords', name: 'Open C (C G C G C E)', midi: [36, 43, 48, 55, 60, 64], up: true },
    openc6: { g: 'Open chords', name: 'Open C6 (C A C G C E)', midi: [36, 45, 48, 55, 60, 64], up: true },
    opendmaj7: { g: 'Open chords', name: 'Open D major 7 (D A D F# A C#)', midi: [38, 45, 50, 54, 57, 61] },
    opendm: { g: 'Open minor chords', name: 'Open D minor (D A D F A D)', midi: [38, 45, 50, 53, 57, 62] },
    opengm: { g: 'Open minor chords', name: 'Open G minor (D G D G Bb D)', midi: [38, 43, 50, 55, 58, 62], flats: true },
    openem: { g: 'Open minor chords', name: 'Open E minor (E B E G B E)', midi: [40, 47, 52, 55, 59, 64], up: true },
    openam: { g: 'Open minor chords', name: 'Open A minor (E A E A C E)', midi: [40, 45, 52, 57, 60, 64], up: true },
    opencm: { g: 'Open minor chords', name: 'Open C minor (C G C G C Eb)', midi: [36, 43, 48, 55, 60, 63], up: true, flats: true },
    cgdgad: { g: 'Folk and fingerstyle', name: 'CGDGAD', midi: [36, 43, 50, 55, 57, 62] },
    cgcgcd: { g: 'Folk and fingerstyle', name: 'CGCGCD', midi: [36, 43, 48, 55, 60, 62], up: true },
    orkney: { g: 'Folk and fingerstyle', name: 'Orkney (C G D G C D)', midi: [36, 43, 50, 55, 60, 62], up: true },
    daddad: { g: 'Folk and fingerstyle', name: 'DADDAD', midi: [38, 45, 50, 50, 57, 62] },
    gwahine: { g: 'Folk and fingerstyle', name: 'G wahine, slack key (D G D F# B D)', midi: [38, 43, 50, 54, 59, 62] },
    cwahine: { g: 'Folk and fingerstyle', name: 'C wahine, slack key (C G D G B D)', midi: [36, 43, 50, 55, 59, 62] },
    lute: { g: 'Folk and fingerstyle', name: 'Renaissance lute (E A D F# B E)', midi: [40, 45, 50, 54, 59, 64] },
    fourths: { g: 'Even spacing', name: 'All fourths (E A D G C F)', midi: [40, 45, 50, 55, 60, 65], up: true },
    fifths: { g: 'Even spacing', name: 'New standard, mostly fifths (C G D A E G)', midi: [36, 43, 50, 57, 64, 67], up: true },
  };
  TUNINGS.opene.up = true; TUNINGS.halfdown.flats = true;

  const Theory = {
    NOTE_NAMES,
    FLAT_NAMES,
    TUNINGS,
    tuning: TUNINGS.standard.midi.slice(),
    stringLabels: ['6', '5', '4', '3', '2', '1'],

    /** fill a <select> with every tuning, grouped */
    tuningMenu(sel, skip) {
      const groups = new Map();
      Object.keys(TUNINGS).filter((k) => k !== skip).forEach((k) => {
        const g = k === 'custom' ? 'Yours' : TUNINGS[k].g || 'Most used';
        if (!groups.has(g)) { const og = document.createElement('optgroup'); og.label = g; groups.set(g, og); sel.appendChild(og); }
        const o = document.createElement('option'); o.value = k; o.textContent = TUNINGS[k].name; groups.get(g).appendChild(o);
      });
    },
    setTuning(key) {
      Theory.tuning = (TUNINGS[key] || TUNINGS.standard).midi.slice();
    },
    pitchClass(midi) { return ((midi % 12) + 12) % 12; },
    noteName(midi, flats) {
      return (flats ? FLAT_NAMES : NOTE_NAMES)[Theory.pitchClass(midi)];
    },
    noteWithOctave(midi, flats) {
      return Theory.noteName(midi, flats) + (Math.floor(midi / 12) - 1);
    },
    freq(midi) { return 440 * Math.pow(2, (midi - 69) / 12); },
    // string index 0 = low E (6th string)
    midiAt(stringIdx, fret) { return Theory.tuning[stringIdx] + fret; },
    pcFromName(name) {
      let i = NOTE_NAMES.indexOf(name);
      if (i < 0) i = FLAT_NAMES.indexOf(name);
      return i;
    },
    intervalNames: ['R', 'b2', '2', 'b3', '3', '4', 'b5', '5', 'b6', '6', 'b7', '7'],
  };

  window.Theory = Theory;
})();
