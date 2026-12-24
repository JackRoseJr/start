// Writes AVI, FLV and MP4 files. Pure data in, bytes out (no browser APIs
// except Blob), so the files can be checked with ffmpeg.

const text = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0));
function join(list) {
  const out = new Uint8Array(list.reduce((n, a) => n + a.length, 0));
  let at = 0;
  for (const a of list) { out.set(a, at); at += a.length; }
  return out;
}
const le = (n, v) => Uint8Array.from({ length: n }, (_, i) => Math.floor(v / 2 ** (8 * i)) % 256);
const be = (n, v) => le(n, v).reverse();
const u16 = (v) => le(2, v), u32 = (v) => le(4, v);

// 16-bit little-endian samples that go with picture i (empty once the sound ends)
const slice = (pcm, i, perFrame) => {
  const from = Math.min(pcm.length, Math.round(i * perFrame)), to = Math.min(pcm.length, Math.round((i + 1) * perFrame));
  return new Uint8Array(pcm.buffer, pcm.byteOffset + from * 2, (to - from) * 2);
};

// ---------- AVI (Motion JPEG + PCM) ----------
export function avi({ width, height, fps, frames, pcm, rate }) {
  const chunk = (id, data) => join([text(id), u32(data.length), data, new Uint8Array(data.length & 1)]);
  const list = (type, parts) => { const body = join([text(type), ...parts]); return join([text('LIST'), u32(body.length), body]); };
  const per = rate / fps, biggest = Math.max(...frames.map((f) => f.length));
  const movi = [], index = [];
  let offset = 4;
  const add = (id, data) => {
    const c = chunk(id, data);
    index.push(join([text(id), u32(0x10), u32(offset), u32(data.length)]));
    movi.push(c);
    offset += c.length;
  };
  frames.forEach((jpeg, i) => { add('00dc', jpeg); add('01wb', slice(pcm, i, per)); });
  const avih = join([u32(Math.round(1e6 / fps)), u32((biggest + per * 2) * fps), u32(0), u32(0x110), u32(frames.length), u32(0), u32(2),
    u32(biggest), u32(width), u32(height), u32(0), u32(0), u32(0), u32(0)]);
  const strh = (type, codec, scale, r, length, buffer, size) => chunk('strh', join([text(type), text(codec), u32(0), u32(0), u32(0), u32(scale), u32(r),
    u32(0), u32(length), u32(buffer), u32(0xffffffff), u32(size), u16(0), u16(0), u16(width), u16(height)]));
  const video = list('strl', [strh('vids', 'MJPG', 1, fps, frames.length, biggest, 0),
    chunk('strf', join([u32(40), u32(width), u32(height), u16(1), u16(24), text('MJPG'), u32(width * height * 3), u32(0), u32(0), u32(0), u32(0)]))]);
  const audio = list('strl', [strh('auds', '\0\0\0\0', 1, rate, Math.min(pcm.length, Math.round(frames.length * per)), Math.ceil(per) * 2, 2),
    chunk('strf', join([u16(1), u16(1), u32(rate), u32(rate * 2), u16(2), u16(16)]))]);
  const body = join([text('AVI '), list('hdrl', [chunk('avih', avih), video, audio]), list('movi', movi), chunk('idx1', join(index))]);
  return new Blob([text('RIFF'), u32(body.length), body], { type: 'video/x-msvideo' });
}

// ---------- FLV (H.264 or Screen Video + PCM) ----------
// video: [{ data, key }]  For H.264 pass avcC; otherwise data is a Screen Video packet.
export function flv({ width, height, fps, video, avcC, pcm, rate }) {
  const out = [join([text('FLV'), Uint8Array.of(1, 5), be(4, 9), be(4, 0)])];
  const tag = (type, ms, data) => {
    out.push(join([Uint8Array.of(type), be(3, data.length), be(3, ms % 0x1000000), Uint8Array.of(Math.floor(ms / 0x1000000)), be(3, 0), data, be(4, data.length + 11)]));
  };
  const amfString = (s) => join([be(2, s.length), text(s)]);
  const number = (v) => { const d = new DataView(new ArrayBuffer(8)); d.setFloat64(0, v); return join([Uint8Array.of(0), new Uint8Array(d.buffer)]); };
  const meta = { duration: video.length / fps, width, height, framerate: fps, videocodecid: avcC ? 7 : 3, audiocodecid: 3, audiosamplerate: rate, audiosamplesize: 16 };
  tag(18, 0, join([Uint8Array.of(2), amfString('onMetaData'), Uint8Array.of(8), be(4, Object.keys(meta).length),
    ...Object.entries(meta).flatMap(([k, v]) => [amfString(k), number(v)]), Uint8Array.of(0, 0, 9)]));
  if (avcC) tag(9, 0, join([Uint8Array.of(0x17, 0, 0, 0, 0), avcC]));
  const per = rate / fps;
  video.forEach((f, i) => {
    const ms = Math.round(i * 1000 / fps);
    const sound = slice(pcm, i, per);
    if (sound.length) tag(8, ms, join([Uint8Array.of(0x3e), sound])); // PCM, 44.1 kHz, 16-bit, mono
    tag(9, ms, avcC ? join([Uint8Array.of(f.key ? 0x17 : 0x27, 1, 0, 0, 0), f.data]) : f.data);
  });
  return new Blob(out, { type: 'video/x-flv' });
}

// One lossless "Screen Video" picture. rgba is top row first; zip() makes zlib data.
export async function screenPacket(rgba, width, height, zip) {
  const out = [Uint8Array.of(0x13), be(2, (3 << 12) | width), be(2, (3 << 12) | height)];
  for (let by = 0; by < height; by += 64) { // blocks start at the bottom
    for (let bx = 0; bx < width; bx += 64) {
      const w = Math.min(64, width - bx), h = Math.min(64, height - by);
      const raw = new Uint8Array(w * h * 3);
      for (let y = 0; y < h; y++) {
        const row = (height - 1 - by - y) * width;
        for (let x = 0; x < w; x++) {
          const s = (row + bx + x) * 4, d = (y * w + x) * 3;
          raw[d] = rgba[s + 2]; raw[d + 1] = rgba[s + 1]; raw[d + 2] = rgba[s];
        }
      }
      const packed = await zip(raw);
      out.push(be(2, packed.length), packed);
    }
  }
  return join(out);
}

// ---------- MP4 (H.264 + AAC or Opus) ----------
const box = (name, ...parts) => { const body = join(parts); return join([be(4, body.length + 8), text(name), body]); };
const full = (name, flags, ...parts) => box(name, be(4, flags), ...parts);
const zero = (n) => new Uint8Array(n);
const matrix = join([be(4, 0x10000), zero(12), be(4, 0x10000), zero(12), be(4, 0x40000000)]);
const descriptor = (tag, ...parts) => { const body = join(parts); return join([Uint8Array.of(tag, body.length), body]); };

// video: [{ data, key }], audio: { codec:'aac'|'opus', rate, config, chunks:[bytes], samples (per chunk) } or null
export function mp4({ width, height, fps, video, avcC, audio }) {
  const seconds = video.length / fps;
  const tracks = [{
    handler: 'vide', scale: fps * 1000, delta: 1000, sizes: video.map((f) => f.data.length), data: video.map((f) => f.data),
    keys: video.flatMap((f, i) => (f.key ? [i + 1] : [])),
    header: full('vmhd', 1, zero(8)),
    entry: box('avc1', zero(6), be(2, 1), zero(16), be(2, width), be(2, height), be(4, 0x480000), be(4, 0x480000), zero(4), be(2, 1), zero(32), be(2, 24), be(2, 0xffff), box('avcC', avcC)),
  }];
  if (audio?.chunks.length) {
    const aac = audio.codec === 'aac';
    const extra = aac
      ? full('esds', 0, descriptor(3, be(2, 0), Uint8Array.of(0), descriptor(4, Uint8Array.of(0x40, 0x15), zero(3), be(4, 128000), be(4, 96000), descriptor(5, audio.config)), descriptor(6, Uint8Array.of(2))))
      : box('dOps', Uint8Array.of(0, 1), be(2, 312), be(4, audio.rate), be(2, 0), Uint8Array.of(0));
    tracks.push({
      handler: 'soun', scale: audio.rate, delta: audio.samples, sizes: audio.chunks.map((c) => c.length), data: audio.chunks, keys: null,
      header: full('smhd', 0, zero(4)),
      entry: box(aac ? 'mp4a' : 'Opus', zero(6), be(2, 1), zero(8), be(2, 1), be(2, 16), zero(4), be(2, audio.rate), be(2, 0), extra),
    });
  }
  const ftyp = box('ftyp', text('isom'), be(4, 512), text('isomiso2avc1mp41'));
  const moov = (offsets) => box('moov',
    full('mvhd', 0, zero(8), be(4, 1000), be(4, Math.round(seconds * 1000)), be(4, 0x10000), be(2, 0x100), zero(10), matrix, zero(24), be(4, tracks.length + 1)),
    ...tracks.map((t, i) => {
      const n = t.sizes.length, length = n * t.delta, isVideo = t.handler === 'vide';
      return box('trak',
        full('tkhd', 3, zero(8), be(4, i + 1), zero(4), be(4, Math.round(length / t.scale * 1000)), zero(8), be(2, 0), be(2, 0), be(2, isVideo ? 0 : 0x100), zero(2), matrix,
          be(4, isVideo ? width * 65536 : 0), be(4, isVideo ? height * 65536 : 0)),
        box('mdia',
          full('mdhd', 0, zero(8), be(4, t.scale), be(4, length), be(2, 0x55c4), zero(2)),
          full('hdlr', 0, zero(4), text(t.handler), zero(12), text('Origami\0')),
          box('minf', t.header, box('dinf', full('dref', 0, be(4, 1), full('url ', 1))),
            box('stbl',
              full('stsd', 0, be(4, 1), t.entry),
              full('stts', 0, be(4, 1), be(4, n), be(4, t.delta)),
              ...(t.keys ? [full('stss', 0, be(4, t.keys.length), ...t.keys.map((k) => be(4, k)))] : []),
              full('stsc', 0, be(4, 1), be(4, 1), be(4, n), be(4, 1)),
              full('stsz', 0, be(4, 0), be(4, n), ...t.sizes.map((s) => be(4, s))),
              full('stco', 0, be(4, 1), be(4, offsets[i]))))));
    }));
  const lengths = tracks.map((t) => t.sizes.reduce((a, b) => a + b, 0));
  const start = ftyp.length + moov(tracks.map(() => 0)).length + 8;
  const offsets = lengths.map((_, i) => start + lengths.slice(0, i).reduce((a, b) => a + b, 0));
  const total = lengths.reduce((a, b) => a + b, 0);
  return new Blob([ftyp, moov(offsets), be(4, total + 8), text('mdat'), ...tracks.flatMap((t) => t.data)], { type: 'video/mp4' });
}
