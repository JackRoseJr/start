// Clay Studio. Produced by Jack Orville Rose Jr.
// GLB (binary glTF 2.0) writer and reader, so models travel to and from Blender.
const pad4 = n => (n + 3) & ~3;

// actors: [{name, parts:[{uid,name,parent,pos,quat,scale,size,off,color,shape}]}]
// geoOf(part) -> {pos, idx, nor} in the part's unit shape space, or null for an empty joint
// opts: { ground:{pos,idx,nor,color}, frames:[{pose}], fps }
export function exportGLB(actors, geoOf, opts = {}) {
  const chunks = []; let bytes = 0;
  const gltf = { asset: { version: '2.0', generator: 'Clay Studio' }, scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [], materials: [], accessors: [], bufferViews: [], buffers: [{}] };
  const view = (arr, target) => {
    const u8 = new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength), v = { buffer: 0, byteOffset: bytes, byteLength: u8.length };
    if (target) v.target = target;
    chunks.push(u8); bytes += u8.length; const p = pad4(bytes) - bytes; if (p) { chunks.push(new Uint8Array(p)); bytes += p; }
    return gltf.bufferViews.push(v) - 1;
  };
  const acc = (arr, type, comp, n, target, minmax) => {
    const a = { bufferView: view(arr, target), componentType: comp, count: arr.length / n, type };
    if (minmax) { a.min = [1e9, 1e9, 1e9]; a.max = [-1e9, -1e9, -1e9]; for (let i = 0; i < arr.length; i++) { a.min[i % 3] = Math.min(a.min[i % 3], arr[i]); a.max[i % 3] = Math.max(a.max[i % 3], arr[i]); } }
    return gltf.accessors.push(a) - 1;
  };
  const mats = new Map();
  const material = c => {
    if (!mats.has(c)) {
      const f = [1, 3, 5].map(i => Math.pow(parseInt(c.slice(i, i + 2), 16) / 255, 2.2));
      mats.set(c, gltf.materials.push({ name: 'clay ' + c, pbrMetallicRoughness: { baseColorFactor: [...f, 1], metallicFactor: 0, roughnessFactor: 0.9 } }) - 1);
    }
    return mats.get(c);
  };
  const meshCache = new Map();
  const mesh = (g, size, off, color, key) => {
    const k = key && key + '|' + size + '|' + off; let prim = k && meshCache.get(k);
    if (!prim) {
      const P = new Float32Array(g.pos.length), N = new Float32Array(g.pos.length);
      for (let i = 0; i < P.length; i += 3) {
        for (let j = 0; j < 3; j++) { P[i + j] = g.pos[i + j] * size[j] + off[j]; N[i + j] = g.nor[i + j] / size[j]; }
        const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= l; N[i + 1] /= l; N[i + 2] /= l;
      }
      prim = { POSITION: acc(P, 'VEC3', 5126, 3, 34962, true), NORMAL: acc(N, 'VEC3', 5126, 3, 34962), indices: acc(new Uint32Array(g.idx), 'SCALAR', 5125, 1, 34963) };
      if (k) meshCache.set(k, prim);
    }
    return gltf.meshes.push({ primitives: [{ attributes: { POSITION: prim.POSITION, NORMAL: prim.NORMAL }, indices: prim.indices, material: material(color) }] }) - 1;
  };
  const nodeOf = {};
  for (const a of actors) {
    const base = gltf.nodes.length;
    a.parts.forEach((p, i) => {
      const n = { name: i ? p.name : a.name, translation: [...p.pos], rotation: [...p.quat], scale: [...p.scale] };
      const g = geoOf(p); if (g) n.mesh = mesh(g, p.size, p.off, p.color, p.geo ? null : p.shape);
      nodeOf[p.uid] = gltf.nodes.push(n) - 1;
      if (p.parent < 0) gltf.scenes[0].nodes.push(base + i); else (gltf.nodes[base + p.parent].children ||= []).push(base + i);
    });
  }
  if (opts.ground) {
    const g = opts.ground; gltf.scenes[0].nodes.push(gltf.nodes.push({ name: 'Ground', mesh: mesh(g, [1, 1, 1], [0, 0, 0], g.color, null) }) - 1);
  }
  if (opts.frames && opts.frames.length > 1) {
    const F = opts.frames, fps = opts.fps || 12, time = acc(new Float32Array(F.map((_, i) => i / fps)), 'SCALAR', 5126, 1);
    gltf.accessors[time].min = [0]; gltf.accessors[time].max = [(F.length - 1) / fps];
    const anim = { name: 'Movie', samplers: [], channels: [] };
    for (const uid in nodeOf) {
      if (!F.every(f => f.pose[uid])) continue;
      const same = F.every(f => f.pose[uid].every((v, i) => Math.abs(v - F[0].pose[uid][i]) < 1e-5)); if (same) continue;
      for (const [path, o, n, type] of [['translation', 0, 3, 'VEC3'], ['rotation', 3, 4, 'VEC4'], ['scale', 7, 3, 'VEC3']]) {
        const out = new Float32Array(F.length * n); F.forEach((f, i) => out.set(f.pose[uid].subarray(o, o + n), i * n));
        anim.channels.push({ sampler: anim.samplers.push({ input: time, output: acc(out, type, 5126, n), interpolation: 'STEP' }) - 1, target: { node: nodeOf[uid], path } });
      }
    }
    if (anim.channels.length) gltf.animations = [anim];
  }
  gltf.buffers[0].byteLength = bytes;
  let json = new TextEncoder().encode(JSON.stringify(gltf));
  const jl = pad4(json.length), out = new Uint8Array(12 + 8 + jl + 8 + bytes), dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, out.length, true);
  dv.setUint32(12, jl, true); dv.setUint32(16, 0x4E4F534A, true); out.fill(0x20, 20, 20 + jl); out.set(json, 20);
  dv.setUint32(20 + jl, bytes, true); dv.setUint32(24 + jl, 0x004E4942, true);
  let o = 28 + jl; for (const c of chunks) { out.set(c, o); o += c.length; }
  return out;
}

// Returns [{name, parts:[...]}], one actor per root node of the file.
export function importGLB(buf) {
  const dv = new DataView(buf);
  if (dv.getUint32(0, true) !== 0x46546C67) throw new Error('not a GLB file');
  let o = 12, json = null, bin = null;
  while (o < dv.byteLength) {
    const len = dv.getUint32(o, true), type = dv.getUint32(o + 4, true);
    if (type === 0x4E4F534A) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, o + 8, len)));
    else if (type === 0x004E4942) bin = o + 8;
    o += 8 + len;
  }
  const NC = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }, SZ = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 };
  const GET = { 5120: 'getInt8', 5121: 'getUint8', 5122: 'getInt16', 5123: 'getUint16', 5125: 'getUint32', 5126: 'getFloat32' };
  const read = (i, Out) => {
    const a = json.accessors[i], bv = json.bufferViews[a.bufferView], n = NC[a.type], sz = SZ[a.componentType];
    const stride = bv.byteStride || n * sz, base = bin + (bv.byteOffset || 0) + (a.byteOffset || 0), out = new Out(a.count * n);
    for (let k = 0; k < a.count; k++) for (let j = 0; j < n; j++) out[k * n + j] = dv[GET[a.componentType]](base + k * stride + j * sz, true);
    return out;
  };
  const toHex = f => '#' + [0, 1, 2].map(i => Math.round(Math.pow(Math.max(0, Math.min(1, f[i])), 1 / 2.2) * 255).toString(16).padStart(2, '0')).join('');
  const geoCache = {};
  const prims = mi => (json.meshes[mi].primitives || []).filter(p => p.mode == null || p.mode === 4).map((p, k) => {
    const key = mi + '_' + k;
    if (!geoCache[key]) {
      const pos = read(p.attributes.POSITION, Float32Array);
      geoCache[key] = { pos, idx: p.indices != null ? read(p.indices, Uint32Array) : Uint32Array.from({ length: pos.length / 3 }, (_, i) => i) };
    }
    const m = p.material != null && json.materials[p.material], f = m && m.pbrMetallicRoughness && m.pbrMetallicRoughness.baseColorFactor;
    return { geo: geoCache[key], color: f ? toHex(f) : '#c9ced6' };
  });
  const actors = [];
  const walk = (ni, parent, parts) => {
    const n = json.nodes[ni], ps = n.mesh != null ? prims(n.mesh) : [];
    const me = parts.length;
    parts.push({ name: n.name || 'piece', parent, pos: n.translation || [0, 0, 0], quat: n.rotation || [0, 0, 0, 1], scale: n.scale || [1, 1, 1],
      size: [1, 1, 1], off: [0, 0, 0], shape: ps[0] ? 'mesh' : 'none', color: ps[0] ? ps[0].color : '#c9ced6', geo: ps[0] ? ps[0].geo : undefined });
    ps.slice(1).forEach(p => parts.push({ name: (n.name || 'piece') + '+', parent: me, pos: [0, 0, 0], quat: [0, 0, 0, 1], scale: [1, 1, 1], size: [1, 1, 1], off: [0, 0, 0], shape: 'mesh', color: p.color, geo: p.geo }));
    (n.children || []).forEach(c => walk(c, me, parts));
  };
  for (const r of json.scenes[json.scene || 0].nodes) {
    const parts = []; walk(r, -1, parts);
    if (parts.some(p => p.geo)) actors.push({ name: json.nodes[r].name || 'Model', parts });
  }
  return actors;
}
