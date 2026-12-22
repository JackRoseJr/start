// The built-in library: 500 demo songs, 1,500 progressions (blues, bluegrass, jazz) and 1,500 lessons
// (scales, intervals, chords). Items are generated on demand; buildItem turns one into a song for the board.
import { DEMOS, buildSong, noteName } from './demos.js';
import { BLUES_PROGS, GRASS_PROGS, JAZZ_PROGS } from './progressions.js';
import { SCALE_LESSONS, INTERVAL_LESSONS, CHORD_LESSONS, lessonPlan, LEVELS } from './lessons.js';
import { midiToSong } from './importer.js';
import { STD6 } from './theory.js';

export const LIBS = {
  demos: { name: 'Demo songs', items: DEMOS, group: x => x.genreName },
  blues: { name: 'Blues progressions', items: BLUES_PROGS, group: x => x.form },
  bluegrass: { name: 'Bluegrass progressions', items: GRASS_PROGS, group: x => x.form },
  jazz: { name: 'Jazz progressions', items: JAZZ_PROGS, group: x => x.form },
  scales: { name: 'Scale lessons', items: SCALE_LESSONS, group: x => LEVELS[Math.min(3, x.level)] },
  intervals: { name: 'Interval lessons', items: INTERVAL_LESSONS, group: x => x.ivName },
  chords: { name: 'Chord lessons', items: CHORD_LESSONS, group: x => x.qName }
};

export function buildItem(lib, idx, Midi) {
  const it = LIBS[lib].items[idx], parts = it.title.split(' · ');
  const short = parts.slice(0, 2).join(' · '), sub = parts.slice(2).join(' · ').replace(/( · )?\d+ BPM$/, '');
  const isLesson = ['scales', 'intervals', 'chords'].includes(lib);
  let out, plan = null;
  if (isLesson) { plan = lessonPlan(it); out = buildSong(plan.spec, Midi, { title: short, lesson: plan.lesson, lessonProgram: lib === 'chords' ? 25 : 27 }); }
  else out = buildSong(it, Midi, { title: short });
  const song = midiToSong(out.midi, short, { barChords: out.barChords, key: out.key, title: short });
  song.tempo = it.bpm; song.subtitle = sub; song.forcePreset = 'classic'; song.libItem = { lib, idx };
  if (isLesson) {
    const ti = song.tracks.findIndex(t => t.name === 'Lesson line');
    if (ti >= 0) { song.tracks[ti].notes = out.lessonNotes.map(n => ({ ...n })); song.tracks[ti].tuning = STD6; song.tracks[ti].kind = 'fret'; song.melodyTrack = ti; }
    song.melodyLine = out.lessonNotes; song.melodyTuning = STD6; song.shapes = plan.shapes;
    const info = plan.getInfo();
    song.lesson = { title: it.title, steps: plan.steps, level: LEVELS[Math.min(3, it.level)] };
    if (info) song.lesson.scale = { key: 'lesson', name: `${noteName(it.key, it.key, !!it.minor)} ${info.scaleName}`, root: it.key, pcs: info.pcs }, song.lesson.fretStart = Math.max(0, info.f0 - 1);
  }
  return song;
}
