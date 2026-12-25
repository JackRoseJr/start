// Model files travel as JSON (base64 inside), because the host only hands .glb and .bin files to the owner.
export async function bytes(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(url); const s = (await r.json()).b64;
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s).buffer;
  const t = atob(s), a = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return a.buffer;
}
