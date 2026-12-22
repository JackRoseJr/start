/* Real recorded instruments for the apps that play from notes. The recordings are ChalkTab's (../chalktab/samples),
   loaded one instrument at a time. RealBand.load(['steel', 'drums']) then RealBand.pick('steel', 64, .8). */
(() => {
  const here = new URL('../chalktab/samples/', document.currentScript.src).href, bin = window.CHALKTAB_DATA = window.CHALKTAB_DATA || {}, packs = {}, wait = {};
  const script = n => new Promise((ok, no) => { const s = document.createElement('script'); s.src = here + n + '.js'; s.onload = () => { s.remove(); ok(bin['samples/' + n + '.js']); }; s.onerror = () => { s.remove(); no(new Error('The ' + n + ' recording did not load')); }; document.head.append(s); });
  let idx = null;
  async function one(n) {
    idx = idx || script('index'); const I = (await idx)[n]; if (!I) throw new Error('No recording called ' + n);
    const v = await script(n), b64 = atob(v), u = new Uint8Array(b64.length); for (let i = 0; i < u.length; i++) u[i] = b64.charCodeAt(i); delete bin['samples/' + n + '.js'];
    const b = await new OfflineAudioContext(2, 1, 44100).decodeAudioData(u.buffer), ch = [...Array(b.numberOfChannels)].map((_, i) => b.getChannelData(i)), fs = b.sampleRate;
    let on = 0; while (on < ch[0].length && Math.abs(ch[0][on]) < .004) on++; const d0 = on / fs - I.notes[0].t, shift = d0 > 0 && d0 < .09 ? Math.max(0, d0 - .002) : 0;
    const Z = I.notes.map(q => {
      const a = Math.round((q.t + shift) * fs), len = Math.round(q.d * fs), o = new AudioBuffer({ numberOfChannels: ch.length, length: len, sampleRate: fs }); let ls = 0, le = 0; ch.forEach((x, k) => o.copyToChannel(x.slice(a, a + len), k));
      if (I.sus) { ls = Math.round(len * .28); le = Math.round(len * .9); const xf = Math.min(Math.round(.45 * fs), Math.round((le - ls) * .45)); for (let k = 0; k < ch.length; k++) { const y = o.getChannelData(k); for (let i = 0; i < xf; i++) { const t = i / xf; y[le - xf + i] = y[le - xf + i] * Math.cos(t * Math.PI / 2) + y[ls - xf + i] * Math.sin(t * Math.PI / 2); } } }
      return { p: q.p, v: q.v, n: q.n, b: o, ls: ls / fs, le: le / fs };
    });
    return packs[n] = { Z, sus: I.sus, gain: I.gain };
  }
  // General MIDI program -> recording, and how loud it sits in a band
  const G = [[5, 'piano'], [6, 'zither'], [7, 'piano'], [8, 'vibes'], [9, 'glock'], [10, 'bells'], [11, 'vibes'], [13, 'marimba'], [14, 'bells'], [15, 'zither'], [20, 'organ'], [21, 'accordion'], [22, 'harmonica'], [23, 'accordion'], [24, 'nylon'], [25, 'steel'], [31, 'eguitar'], [32, 'upright'], [39, 'ebass'], [41, 'violin'], [43, 'cello'], [45, 'strings'], [46, 'harp'], [55, 'strings'], [56, 'trumpet'], [63, 'brass'], [67, 'sax'], [69, 'oboe'], [71, 'clarinet'], [73, 'flute'], [74, 'recorder'], [79, 'ocarina'], [87, 'clarinet'], [103, 'strings'], [104, 'koto'], [105, 'steel'], [107, 'koto'], [108, 'kalimba'], [109, 'accordion'], [110, 'violin'], [111, 'oboe'], [127, 'bells']];
  const LEVEL = { piano: .95, strings: .46, organ: .4, vibes: .75, nylon: .95, steel: .9, eguitar: .72, ebass: 1, upright: 1.1, violin: .62, cello: .75, drums: 1.1, harp: .85, brass: .5, trumpet: .55, sax: .6, clarinet: .55, flute: .65, accordion: .45, harmonica: .5 };
  const KIT = { 35: 'kick', 36: 'kick', 37: 'stick', 38: 'snare', 39: 'clap', 40: 'snare', 41: 'tom3', 42: 'hat', 43: 'tom3', 44: 'hat', 45: 'tom2', 46: 'hato', 47: 'tom2', 48: 'tom1', 49: 'crash', 50: 'tom1', 51: 'ride', 52: 'crash', 53: 'bell', 54: 'tamb', 55: 'crash', 56: 'cow', 57: 'crash', 59: 'ride', 60: 'quinto', 61: 'conga', 62: 'quinto', 63: 'quinto', 64: 'conga', 69: 'shaker', 70: 'shaker', 75: 'clave', 76: 'wood', 77: 'wood', 80: 'tri', 81: 'tri', 82: 'shaker', 85: 'stick' };
  const TUNE = { 35: .94, 40: 1.06, 41: .86, 44: .92, 47: 1.1, 50: 1.1, 52: .8, 55: 1.5, 57: 1.1, 59: 1.05 }, HITS = { kick: 1.3, hat: .55, hato: .5, ride: .5, crash: .5 }, SIDE = { hat: .3, hato: .3, ride: -.35, bell: -.35, crash: -.4, tom1: .18, tom2: -.08, tom3: -.3 };
  /* One note into any audio graph. bends: [[seconds, semitones], ...] on the same clock as t */
  function voice(c, out, name, p, v, t, dur, bends) {
    const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(); f.type = 'lowpass'; s.connect(f); f.connect(g);
    if (name === 'drums') {
      const P = packs.drums; let nm = KIT[p] || 'wood'; if (nm === 'snare' && v < .4) nm = 'ghost'; const z = P && P.Z.find(q => q.n === nm); if (!z) return null;
      const pn = c.createStereoPanner(); pn.pan.value = SIDE[nm] || 0; g.connect(pn); pn.connect(out); s.buffer = z.b; s.playbackRate.value = (TUNE[p] || 1) * (1 + (Math.sin(t * 977) * .5) * .025); f.frequency.value = 5000 + 13000 * v; g.gain.value = P.gain * LEVEL.drums * (.25 + v * v) * (HITS[nm] || 1); s.start(t); return s;
    }
    const k = window.RealBand.pick(name, p, v); if (!k) return null; const amp = k.gain * (.3 + .9 * v * v), sus = !!k.loop, rel = sus ? .16 : name === 'piano' || name === 'harp' ? .3 : /vibes|bells|glock|zither|koto|kalimba/.test(name) ? .9 : .11, end = t + Math.max(.05, dur);
    g.connect(out); s.buffer = k.b; s.playbackRate.setValueAtTime(k.rate, Math.max(0, t)); for (const [bt, semi] of bends || []) s.playbackRate.setValueAtTime(k.rate * 2 ** (semi / 12), Math.max(t, bt));
    if (sus) { s.loop = true; s.loopStart = k.loop[0]; s.loopEnd = k.loop[1]; } f.frequency.value = Math.min(18000, 2600 + 13000 * v);
    g.gain.setValueAtTime(sus ? 0 : amp, t); if (sus) g.gain.linearRampToValueAtTime(amp, t + .05); g.gain.setValueAtTime(amp, end); g.gain.setTargetAtTime(0, end, rel / 3); s.start(t); s.stop(end + rel * 2.2); return s;
  }
  window.RealBand = {
    of: (prog, drum) => drum ? 'drums' : G.find(g => prog <= g[0])[1], voice, packs,
    load: (names, tick) => { const L = [...new Set(names)]; let k = 0; tick && tick(0, L.length); return Promise.all(L.map(n => (wait[n] = wait[n] || one(n).catch(e => { delete wait[n]; throw e; })).then(() => tick && tick(++k, L.length)))); },
    pick(name, p, v) { // the nearest recording, louder ones for harder notes
      const P = packs[name]; if (!P) return null; let best = null, bd = 1e9; for (const z of P.Z) { const d = Math.abs(z.p - p) + Math.abs((z.v || .6) - v) * 5; if (d < bd) { bd = d; best = z; } }
      return { b: best.b, rate: 2 ** ((p - best.p) / 12), loop: P.sus ? [best.ls, best.le] : null, gain: P.gain * (LEVEL[name] || .65) };
    }
  };
})();
