/* Offline stand-in for the parts of @tonaljs/tonal this app uses:
   Chord.get, Note.chroma, Note.transpose, Note.freq, Key.majorKey(t).triads. */
(function () {
  var LET = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, ORDER = "CDEFGAB";
  function parse(n) {
    var m = /^([A-Ga-g])([#b]*)(-?\d*)$/.exec(String(n || "").trim());
    if (!m) return null;
    var L = m[1].toUpperCase(), acc = m[2], alt = 0;
    for (var i = 0; i < acc.length; i++) alt += acc[i] === "#" ? 1 : -1;
    return { letter: L, alt: alt, oct: m[3] === "" ? null : +m[3], chroma: ((LET[L] + alt) % 12 + 12) % 12 };
  }
  function name(letter, alt, oct) {
    return letter + (alt > 0 ? "#".repeat(alt) : "b".repeat(-alt)) + (oct == null ? "" : oct);
  }
  // interval -> [letter steps, semitones]
  var IV = { "1P": [0, 0], "2m": [1, 1], "2M": [1, 2], "3m": [2, 3], "3M": [2, 4], "4P": [3, 5], "4A": [3, 6], "5d": [4, 6], "5P": [4, 7], "5A": [4, 8], "6m": [5, 8], "6M": [5, 9], "7d": [6, 9], "7m": [6, 10], "7M": [6, 11], "9m": [1, 13], "9M": [1, 14], "9A": [1, 15], "11P": [3, 17], "11A": [3, 18], "13m": [5, 20], "13M": [5, 21] };
  function transpose(note, iv) {
    var p = parse(note), d = IV[iv]; if (!p || !d) return "";
    var li = (ORDER.indexOf(p.letter) + d[0]) % 7, L = ORDER[li];
    var target = p.chroma + d[1], natural = LET[L], alt = ((target - natural) % 12 + 18) % 12 - 6;
    var oct = p.oct;
    if (oct != null) oct += Math.floor((ORDER.indexOf(p.letter) + d[0]) / 7);
    return name(L, alt, oct);
  }
  var TYPES = [ // [suffixes, intervals, quality]
    [["", "M", "maj", "major"], "1P 3M 5P", "Major"],
    [["m", "min", "-", "minor"], "1P 3m 5P", "Minor"],
    [["dim", "°", "o"], "1P 3m 5d", "Diminished"],
    [["aug", "+"], "1P 3M 5A", "Augmented"],
    [["7", "dom", "dom7"], "1P 3M 5P 7m", "Major"],
    [["maj7", "M7", "Δ", "Δ7", "^7"], "1P 3M 5P 7M", "Major"],
    [["m7", "min7", "-7"], "1P 3m 5P 7m", "Minor"],
    [["mM7", "mMaj7", "m(maj7)"], "1P 3m 5P 7M", "Minor"],
    [["m7b5", "ø", "ø7", "half-diminished"], "1P 3m 5d 7m", "Diminished"],
    [["dim7", "°7", "o7"], "1P 3m 5d 7d", "Diminished"],
    [["aug7", "+7", "7#5"], "1P 3M 5A 7m", "Augmented"],
    [["sus2"], "1P 2M 5P", "Unknown"], [["sus4", "sus"], "1P 4P 5P", "Unknown"],
    [["7sus4", "7sus"], "1P 4P 5P 7m", "Unknown"],
    [["6", "M6", "add6"], "1P 3M 5P 6M", "Major"], [["m6"], "1P 3m 5P 6M", "Minor"],
    [["9", "dom9"], "1P 3M 5P 7m 9M", "Major"], [["maj9", "M9"], "1P 3M 5P 7M 9M", "Major"],
    [["m9"], "1P 3m 5P 7m 9M", "Minor"], [["add9", "add2"], "1P 3M 5P 9M", "Major"],
    [["madd9"], "1P 3m 5P 9M", "Minor"], [["7b9"], "1P 3M 5P 7m 9m", "Major"],
    [["7#9"], "1P 3M 5P 7m 9A", "Major"], [["11"], "1P 5P 7m 9M 11P", "Major"],
    [["m11"], "1P 3m 5P 7m 9M 11P", "Minor"], [["13"], "1P 3M 5P 7m 9M 13M", "Major"],
    [["5"], "1P 5P", "Unknown"], [["6/9", "69"], "1P 3M 5P 6M 9M", "Major"]
  ];
  var BY = {}; TYPES.forEach(function (t) { t[0].forEach(function (s) { BY[s] = t; }); });
  var EMPTY = { empty: true, name: "", symbol: "", tonic: null, notes: [], intervals: [], quality: "Unknown", type: "", aliases: [] };
  function chordGet(sym) {
    var m = /^([A-Ga-g][#b]*)(.*)$/.exec(String(sym || "").trim()); if (!m) return EMPTY;
    var root = m[1][0].toUpperCase() + m[1].slice(1), rest = m[2], bass = null, sl = rest.lastIndexOf("/");
    if (sl > 0 && /^[A-Ga-g][#b]*$/.test(rest.slice(sl + 1))) { bass = rest.slice(sl + 1); rest = rest.slice(0, sl); }
    var t = BY[rest]; if (!t || !parse(root)) return EMPTY;
    var ivs = t[1].split(" "), notes = ivs.map(function (i) { return transpose(root, i); });
    if (bass) { bass = bass[0].toUpperCase() + bass.slice(1); notes = [bass].concat(notes.filter(function (n) { return parse(n).chroma !== parse(bass).chroma; })); }
    return { empty: false, name: root + " " + t[0][0], symbol: root + rest + (bass ? "/" + bass : ""), tonic: root, root: bass ? root : "", bass: bass || "", notes: notes, intervals: ivs, quality: t[2], type: t[0][0], aliases: t[0] };
  }
  function freq(n) { var p = parse(n); if (!p || p.oct == null) return null; var midi = p.chroma + 12 * (p.oct + 1) + (LET[p.letter] + p.alt < 0 ? -12 : LET[p.letter] + p.alt > 11 ? 12 : 0); return 440 * Math.pow(2, (midi - 69) / 12); }
  function chroma(n) { var p = parse(n); return p ? p.chroma : NaN; }
  function majorKey(t) {
    var deg = ["1P", "2M", "3M", "4P", "5P", "6M", "7M"], suf = ["", "m", "m", "", "", "m", "dim"];
    var sc = deg.map(function (d) { return transpose(t, d); });
    return { tonic: t, type: "major", scale: sc, triads: sc.map(function (n, i) { return n + suf[i]; }), chords: sc.map(function (n, i) { return n + ["maj7", "m7", "m7", "maj7", "7", "m7", "m7b5"][i]; }) };
  }
  window.Tonal = { Chord: { get: chordGet }, Note: { chroma: chroma, transpose: transpose, freq: freq }, Key: { majorKey: majorKey } };
})();
