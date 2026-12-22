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
  };

  const Theory = {
    NOTE_NAMES,
    FLAT_NAMES,
    TUNINGS,
    tuning: TUNINGS.standard.midi.slice(),
    stringLabels: ['6', '5', '4', '3', '2', '1'],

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
