// SoundFont (.sf2) player, ported from EasyMix Studio's soundfont.py: presets, instrument zones with key and
// velocity ranges, root key and tuning, looping samples, the volume envelope (delay, attack, hold, decay, sustain,
// release), attenuation, pan, stereo sample pairs and drum kits (bank 128). Filters, LFOs and modulators are ignored.
const G = { START: 0, END: 1, SLOOP: 2, ELOOP: 3, START_C: 4, END_C: 12, SLOOP_C: 45, ELOOP_C: 50, PAN: 17, DELAY: 33, ATTACK: 34, HOLD: 35, DECAY: 36,
  SUSTAIN: 37, RELEASE: 38, INSTRUMENT: 41, KEYRANGE: 43, VELRANGE: 44, ATTEN: 48, COARSE: 51, FINE: 52, SAMPLEID: 53, MODES: 54, SCALE: 56, ROOT: 58 };
const RANGE = [G.KEYRANGE, G.VELRANGE], UNSIGNED = [G.INSTRUMENT, G.SAMPLEID, G.MODES];
const ADDITIVE = [G.PAN, G.DELAY, G.ATTACK, G.HOLD, G.DECAY, G.SUSTAIN, G.RELEASE, G.ATTEN, G.COARSE, G.FINE, G.SCALE];
const DEF = { [G.DELAY]: -12000, [G.ATTACK]: -12000, [G.HOLD]: -12000, [G.DECAY]: -12000, [G.SUSTAIN]: 0, [G.RELEASE]: -12000, [G.SCALE]: 100, [G.ROOT]: -1 };
const tc = v => 2 ** (Math.max(-12000, Math.min(8000, v)) / 1200);
const str = (u8, a, n) => { let s = ''; for (let i = 0; i < n && u8[a + i]; i++) s += String.fromCharCode(u8[a + i]); return s.trim(); };

export class SoundFont {
  constructor(buf, name) {
    this.name = name; const dv = new DataView(buf), u8 = new Uint8Array(buf);
    if (str(u8, 0, 4) !== 'RIFF' || str(u8, 8, 4) !== 'sfbk') throw new Error('This is not a SoundFont (.sf2) file.');
    const chunks = {}; let smplOff = 0, smplLen = 0, pos = 12; const total = Math.min(dv.getUint32(4, true) + 8, buf.byteLength);
    while (pos + 8 <= total) {
      const tag = str(u8, pos, 4), size = dv.getUint32(pos + 4, true), body = pos + 8;
      if (tag === 'LIST') {
        const kind = str(u8, body, 4); let sub = body + 4; const end = body + size;
        while (sub + 8 <= end) {
          const t2 = str(u8, sub, 4), s2 = dv.getUint32(sub + 4, true);
          if (kind === 'sdta' && t2 === 'smpl') { smplOff = sub + 8; smplLen = s2; } else if (kind === 'pdta') chunks[t2] = [sub + 8, s2];
          sub += 8 + s2 + (s2 & 1);
        }
      }
      pos = body + size + (size & 1);
    }
    for (const need of ['phdr', 'pbag', 'pgen', 'inst', 'ibag', 'igen', 'shdr']) if (!chunks[need]) throw new Error(smplLen ? `The SoundFont is damaged (missing ${need}).` : 'This SoundFont has no sound data (.sf3 is not supported).');
    if (!smplLen) throw new Error('This SoundFont has no sound data (.sf3 is not supported).');
    this.pcm = new Int16Array(buf.slice(smplOff, smplOff + (smplLen & ~1)));
    const recs = (t, sz) => { const [o, n] = chunks[t], out = []; for (let i = 0; i + sz <= n; i += sz) out.push(o + i); return out; };
    const gens = t => recs(t, 4).map(o => { const op = dv.getUint16(o, true); return [op, RANGE.includes(op) ? [u8[o + 2], u8[o + 3]] : UNSIGNED.includes(op) ? dv.getUint16(o + 2, true) : dv.getInt16(o + 2, true)]; });
    const phdr = recs('phdr', 38), pbag = recs('pbag', 4).map(o => dv.getUint16(o, true)), pgen = gens('pgen');
    const inst = recs('inst', 22), ibag = recs('ibag', 4).map(o => dv.getUint16(o, true)), igen = gens('igen');
    const samples = recs('shdr', 46).map(o => ({ start: dv.getUint32(o + 20, true), end: dv.getUint32(o + 24, true), sloop: dv.getUint32(o + 28, true), eloop: dv.getUint32(o + 32, true), rate: dv.getUint32(o + 36, true), root: u8[o + 40], corr: dv.getInt8(o + 41), kind: dv.getUint16(o + 44, true) }));
    const zonesOf = (bag, gen, a, b) => { const zs = []; for (let i = a; i < b; i++) { const lo = bag[i], hi = i + 1 < bag.length ? bag[i + 1] : gen.length; zs.push(Object.fromEntries(gen.slice(lo, hi))); } return zs; };
    const instZones = [];
    for (let i = 0; i + 1 < inst.length; i++) {
      const zs = zonesOf(ibag, igen, dv.getUint16(inst[i] + 20, true), dv.getUint16(inst[i + 1] + 20, true)); let glob = {}; const out = [];
      zs.forEach((g, k) => { if (!(G.SAMPLEID in g)) { if (k === 0) glob = g; return; } const m = { ...glob, ...g }; if (m[G.SAMPLEID] < samples.length - 1) out.push({ g: m, s: samples[m[G.SAMPLEID]] }); });
      instZones.push(out);
    }
    this.presets = [];
    for (let p = 0; p + 1 < phdr.length; p++) {
      const o = phdr[p], program = dv.getUint16(o + 20, true), bank = dv.getUint16(o + 22, true);
      const zs = zonesOf(pbag, pgen, dv.getUint16(o + 24, true), dv.getUint16(phdr[p + 1] + 24, true)); let glob = {}; const preset = { name: str(u8, o, 20), program, bank, zones: [] };
      zs.forEach((g, k) => {
        if (!(G.INSTRUMENT in g)) { if (k === 0) glob = g; return; }
        const m = { ...glob, ...g }; const iz = instZones[m[G.INSTRUMENT]]; if (!iz) return;
        for (const z of iz) {
          const c = { ...z.g };
          for (const k2 of ADDITIVE) if (k2 in m) c[k2] = (c[k2] ?? DEF[k2] ?? 0) + m[k2];
          for (const k2 of RANGE) if (k2 in m) { const a = c[k2] || [0, 127], b = m[k2]; c[k2] = [Math.max(a[0], b[0]), Math.min(a[1], b[1])]; }
          preset.zones.push({ g: c, s: z.s });
        }
      });
      if (preset.zones.length) this.presets.push(preset);
    }
    if (!this.presets.length) throw new Error('The SoundFont has no playable presets.');
    this.bufs = new Map();
  }
  find(program, bank) {
    const P = this.presets;
    return P.find(p => p.bank === bank && p.program === program) || (bank !== 128 && P.find(p => p.program === program && p.bank !== 128)) || P.find(p => p.bank === bank) || P[0];
  }
  buffer(z) {
    const g = z.g, s = z.s, off = (f, c) => (g[f] || 0) + 32768 * (g[c] || 0);
    const a = Math.max(0, Math.min(this.pcm.length, s.start + off(G.START, G.START_C))), b = Math.max(a, Math.min(this.pcm.length, s.end + off(G.END, G.END_C)));
    const key = a + ':' + b + ':' + s.rate; let ab = this.bufs.get(key);
    if (!ab) { const n = Math.max(2, b - a); ab = new AudioBuffer({ length: n, sampleRate: Math.max(3000, Math.min(384000, s.rate || 44100)), numberOfChannels: 1 }); const d = ab.getChannelData(0); for (let i = 0; i < n && a + i < b; i++) d[i] = this.pcm[a + i] / 32768; this.bufs.set(key, ab); }
    return { ab, ls: s.sloop + off(G.SLOOP, G.SLOOP_C) - a, le: s.eloop + off(G.ELOOP, G.ELOOP_C) - a };
  }
  // schedule one note into an (offline) audio context
  play(ctx, dest, preset, pitch, vel127, when, dur, drums, cut = 0) {
    vel127 = Math.max(1, Math.min(127, Math.round(vel127)));
    for (const z of preset.zones) {
      const g = z.g, kr = g[G.KEYRANGE] || [0, 127], vr = g[G.VELRANGE] || [0, 127];
      if (pitch < kr[0] || pitch > kr[1] || vel127 < vr[0] || vel127 > vr[1]) continue;
      const { ab, ls, le } = this.buffer(z); if (ab.length < 4) continue;
      let root = g[G.ROOT] ?? -1; root = root < 0 ? z.s.root : root; if (root > 127) root = 60;
      const semis = (pitch - root) * (g[G.SCALE] ?? 100) / 100 + (g[G.COARSE] || 0) + (g[G.FINE] || 0) / 100 + z.s.corr / 100;
      const src = ctx.createBufferSource(); src.buffer = ab; src.playbackRate.value = 2 ** (semis / 12);
      const looping = [1, 3].includes((g[G.MODES] || 0) & 3) && le - ls > 8 && le <= ab.length;
      if (looping) { src.loop = true; src.loopStart = ls / ab.sampleRate; src.loopEnd = le / ab.sampleRate; }
      const delay = tc(g[G.DELAY] ?? -12000), attack = tc(g[G.ATTACK] ?? -12000), hold = tc(g[G.HOLD] ?? -12000), decay = tc(g[G.DECAY] ?? -12000);
      let release = Math.min(tc(g[G.RELEASE] ?? -12000), 6); const sus = 10 ** (-Math.max(0, Math.min(1440, g[G.SUSTAIN] || 0)) / 200);
      const natural = ab.length / ab.sampleRate / src.playbackRate.value;
      if (drums) { dur = Math.max(dur, natural); release = .02; }
      const amp = (vel127 / 127) ** 2 * 10 ** (-Math.max(0, Math.min(1440, g[G.ATTEN] || 0)) / 200) * .5;
      const gn = ctx.createGain(), e = gn.gain, t0 = when;
      e.setValueAtTime(0, t0); e.setValueAtTime(0, t0 + delay); e.linearRampToValueAtTime(amp, t0 + delay + Math.max(attack, .001));
      e.setValueAtTime(amp, t0 + delay + attack + hold); e.setTargetAtTime(amp * sus, t0 + delay + attack + hold, Math.max(decay, .001) / 4.6);
      const off = t0 + Math.max(.01, dur); e.cancelScheduledValues(off); e.setTargetAtTime(0, off, Math.max(release, .005) / 6.9);
      let pan = (g[G.PAN] || 0) / 500; if (z.s.kind === 4 && !pan) pan = -1; else if (z.s.kind === 2 && !pan) pan = 1;
      src.connect(gn);
      if (pan) { const p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); gn.connect(p); p.connect(dest); } else gn.connect(dest);
      const stopAt = looping ? off + release + .05 : Math.min(off + release + .05, t0 + natural + .01);
      if (cut > 0 && !looping && cut >= natural) continue;
      src.start(t0, looping ? 0 : Math.min(cut * src.playbackRate.value, ab.duration - .001)); src.stop(Math.max(t0 + .01, stopAt));
    }
  }
}
