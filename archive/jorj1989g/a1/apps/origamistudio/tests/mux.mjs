// Checks the file writers with ffmpeg, including the paths a browser may not take.
//   node tests/mux.mjs [an exported .mp4]
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { tmpdir } from 'node:os';
import { flv, mp4, screenPacket } from '../js/mux.js';

const dir = mkdtempSync(tmpdir() + '/mux-');
const check = async (name, blob, codecs) => {
  const path = `${dir}/${name}`;
  writeFileSync(path, new Uint8Array(await blob.arrayBuffer()));
  const run = spawnSync('ffmpeg', ['-v', 'error', '-i', path, '-f', 'null', '-'], { encoding: 'utf8' });
  assert.equal(run.stderr.trim(), '', name);
  const info = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-of', 'json', path]));
  assert.deepEqual(info.streams.map((s) => s.codec_name).sort(), codecs, name);
  console.log('ok', name, codecs.join(' + '));
  return path;
};

// lossless FLV: the picture must come back exactly
const width = 80, height = 144;
const rgba = new Uint8Array(width * height * 4);
for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) rgba.set([x * 3, y, (x + y) % 256, 255], (y * width + x) * 4);
const packet = await screenPacket(rgba, width, height, async (raw) => new Uint8Array(deflateSync(raw)));
const pcm = Int16Array.from({ length: 44100 }, (_, i) => Math.sin(i / 20) * 8000);
const path = await check('screen.flv', flv({ width, height, fps: 12, video: Array.from({ length: 12 }, () => ({ data: packet, key: true })), pcm, rate: 44100 }), ['flashsv', 'pcm_s16le']);
execFileSync('ffmpeg', ['-v', 'error', '-i', path, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', `${dir}/back.raw`]);
assert.ok(Buffer.from(rgba).equals(readFileSync(`${dir}/back.raw`)), 'same pixels');
console.log('ok screen video pixels are exact');

// MP4 with AAC sound (Safari and desktop Chrome)
const gen = (args) => { const r = spawnSync('ffmpeg', ['-v', 'error', ...args], { maxBuffer: 1e8 }); return r.status === 0 ? r.stdout : null; };
// pictures: the exact H.264 samples from an MP4 the browser test exported
const sample = process.argv[2];
const adts = gen(['-f', 'lavfi', '-i', 'sine=r=48000:d=1', '-ac', '1', '-c:a', 'aac', '-f', 'adts', '-']);
if (!sample || !adts) console.log('skipped AAC MP4: give an exported .mp4 as the argument');
else {
  const file = readFileSync(sample);
  const find = (name) => file.indexOf(Buffer.from(name, 'latin1')) + 4; // first box of that name = video track
  const words = (at, n) => Array.from({ length: n }, (_, i) => file.readUInt32BE(at + i * 4));
  const avcCat = find('avcC');
  const avcC = new Uint8Array(file.subarray(avcCat, avcCat - 8 + file.readUInt32BE(avcCat - 8)));
  const stsz = find('stsz'), count = file.readUInt32BE(stsz + 8);
  const sizes = words(stsz + 12, count);
  const stss = find('stss'), keys = new Set(words(stss + 8, file.readUInt32BE(stss + 4)));
  let at = file.readUInt32BE(find('stco') + 8);
  const video = sizes.map((size, i) => {
    const data = new Uint8Array(file.subarray(at, at + size));
    at += size;
    return { data, key: keys.has(i + 1) };
  });
  const chunks = [];
  for (let i = 0; i < adts.length;) {
    const len = ((adts[i + 3] & 3) << 11) | (adts[i + 4] << 3) | (adts[i + 5] >> 5);
    chunks.push(new Uint8Array(adts.subarray(i + 7, i + len)));
    i += len;
  }
  await check('aac.mp4', mp4({ width: 480, height: 640, fps: 12, video, avcC, audio: { codec: 'aac', rate: 48000, samples: 1024, chunks, config: Uint8Array.of(0x11, 0x88) } }), ['aac', 'h264']);
  await check('h264.flv', flv({ width: 480, height: 640, fps: 12, video, avcC, pcm, rate: 44100 }), ['h264', 'pcm_s16le']);
}
