// TabForge smoke test.  Needs: npm i playwright @coderline/alphatab && npx playwright install chromium
// Opens ../index.html, takes every built-in example song, writes it in each export format and checks
// that an independent reader (alphaTab) sees the same notes as in the original file.
import { chromium } from 'playwright'; import * as at from '@coderline/alphatab'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), page = process.env.TABFORGE_HTML || path.resolve(here, '../index.html');
const fp = (u8) => { const s = at.importer.ScoreLoader.loadScoreFromBytes(u8), out = []; s.tracks.forEach((t, ti) => t.staves[0].bars.forEach((b, bi) => b.voices.forEach((v, vi) => { if (v.isEmpty || v.beats.every(x => x.isRest)) return; out.push(`${ti}.${bi}.${vi}:` + v.beats.map(x => x.duration + (x.dots ? '.' : '') + (x.tupletNumerator > 1 ? 't' + x.tupletNumerator : '') + (x.isRest ? 'r' : '') + (t.staves[0].isPercussion ? 'p' + x.notes.length : '[' + x.notes.map(n => n.string + ':' + n.fret).sort().join(' ') + ']')).join(' ')); }))); return out.join('\n'); };
const b = await chromium.launch(), p = await b.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto('file://' + page); await p.waitForTimeout(800);
const names = await p.evaluate(() => (window.EXAMPLES || []).map(e => e.n)); let fail = 0, checks = 0;
for (const name of names) {
  const r = await p.evaluate(async (name) => { const U = (x) => Uint8Array.from(atob(x), c => c.charCodeAt(0)), B = (o) => { if (typeof o === 'string') o = new TextEncoder().encode(o); let t = ''; for (let i = 0; i < o.length; i += 0x8000) t += String.fromCharCode.apply(null, o.subarray(i, i + 0x8000)); return btoa(t); };
    const raw = U(window.EXAMPLES.find(e => e.n === name).d), s = GPCore.parse(raw), sig = (x) => JSON.stringify(x.tracks.map(t => t.measures.map(m => m.beats.map(b => [b.dur, !!b.dot, b.tuplet || 0, b.notes.map(n => [n.string, n.fret, n.type])]))));
    const same3 = B(GPCore.writeGP3(s)) === B(raw), ascii = sig(TFIO.importAscii(TFIO.exportAscii(s))) === sig(s), xml = TFIO.importMusicXml(TFIO.exportMusicXml(s));
    return { orig: B(raw), same3, ascii, xmlBars: xml.headers.length === s.headers.length, out: { gp3: B(GPCore.writeGP3(s)), gp4: B(GPCore.writeGP4(s)), gp5: B(GPCore.writeGP5(s)), gp: B(await GP7.writeGP7(s)), musicxml: B(TFIO.exportMusicXml(s)) } }; }, name);
  const want = fp(new Uint8Array(Buffer.from(r.orig, 'base64'))), res = [];
  const chk = (label, ok) => { checks++; if (!ok) fail++; res.push(label + (ok ? ' ok' : ' FAIL')); };
  chk('gp3-identical', r.same3); chk('ascii-roundtrip', r.ascii); chk('musicxml-reimport', r.xmlBars);
  for (const [fmt, b64] of Object.entries(r.out)) { let ok = false; try { ok = fp(new Uint8Array(Buffer.from(b64, 'base64'))) === want; } catch (e) { } chk(fmt, ok); }
  console.log(name.padEnd(40), res.join(', '));
}
console.log(`${checks - fail}/${checks} checks passed` + (errs.length ? ' — page errors: ' + errs.join(' | ') : '')); await b.close(); process.exit(fail || errs.length ? 1 : 0);
