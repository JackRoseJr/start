// Draws PopStudio03's vector art (exported by tools/export_web.py) onto canvases:
// watercolour washes, pigment-pooled edges, ink outlines, paper grain and a die-cut white border.
// Also draws the printed pages (sky, hills, frame, text panel with drop cap) and the cover.

const FONT = '"Georgia", "Book Antiqua", "Palatino Linotype", serif';
import { BEASTS, drawBeast } from "./beasts.js";
/* people get a larger head, so faces read from across the table */
function people(a) {
  if (a.a !== 1.6) return; const head = a.s.find((s) => s[0] === "ellipse" && Math.abs(s[1][0] - 0.5) < 0.03 && s[1][1] > 0.28 && s[1][1] < 0.42 && s[1][2] > 0.1); if (!head) return;
  const f = 1.24, top = (s) => { const p = s[1], y = s[0] === "ellipse" ? p[1] + p[3] : s[0] === "rect" ? p[3] : s[0] === "text" ? 9 : Math.max(...p.map((v) => v[1])); return y; };
  let min = 1; const move = a.s.filter((s) => top(s) < 0.6 && s[0] !== "text"); for (const s of move) { const p = s[1]; min = Math.min(min, s[0] === "ellipse" ? p[1] - p[3] : s[0] === "rect" ? p[1] : Math.min(...p.map((v) => v[1]))); }
  const g = Math.min(f, 0.485 / (0.5 - min)); const x = (v) => 0.5 + (v - 0.5) * Math.max(1, g), y = (v) => 0.5 + (v - 0.5) * Math.max(1, g); for (const s of move) { const p = s[1]; if (s[0] === "ellipse") s[1] = [x(p[0]), y(p[1]), p[2] * Math.max(1, g), p[3] * Math.max(1, g)]; else if (s[0] === "rect") s[1] = [x(p[0]), y(p[1]), x(p[2]), y(p[3])]; else s[1] = p.map((v) => [x(v[0]), y(v[1])]); }
}
let ART = null;
export async function loadArt(url = "data/art.json") { ART = await (await fetch(url)).json(); for (const k in ART) if (k.startsWith("char:")) { ART[k].n = k.slice(5); people(ART[k]); } return ART; }
export const artInfo = (ref) => ART && ART[ref];

// ---------------------------------------------------------------- helpers
function rng(seed) {                      // mulberry32
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function hashStr(s) { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (r, g, b) => "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
export function shade(h, f) {
  const [r, g, b] = hex(h);
  return f >= 1 ? toHex(r + (255 - r) * (f - 1), g + (255 - g) * (f - 1), b + (255 - b) * (f - 1)) : toHex(r * f, g * f, b * f);
}
export function mix(a, b, t) { const x = hex(a), y = hex(b); return toHex(...x.map((v, i) => v + (y[i] - v) * t)); }

function canvas(w, h) { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

let NOISE = null;                          // shared pigment / paper-grain pattern
function noiseCanvas() {
  if (NOISE) return NOISE;
  const n = 256, c = canvas(n, n), ctx = c.getContext("2d"), img = ctx.createImageData(n, n), r = rng(7);
  const coarse = Array.from({ length: 17 * 17 }, () => r());
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const gx = x / 16, gy = y / 16, ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy;
    const s = (i, j) => coarse[((iy + j) % 17) * 17 + ((ix + i) % 17)];
    const sm = (t) => t * t * (3 - 2 * t);
    const v = (s(0, 0) * (1 - sm(fx)) + s(1, 0) * sm(fx)) * (1 - sm(fy)) + (s(0, 1) * (1 - sm(fx)) + s(1, 1) * sm(fx)) * sm(fy);
    const g = v * 0.75 + r() * 0.25, k = (y * n + x) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = 150 + g * 105; img.data[k + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  NOISE = c;
  return c;
}

/* corners are rounded so clothes, ears and roofs look cut by hand rather than plotted */
function rounded(ctx, p, k, r, close) {
  const n = p.length, q = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  if (!close || n < 3) { p.forEach(([x, y], i) => (i ? ctx.lineTo(x * k, y * k) : ctx.moveTo(x * k, y * k))); return; }
  const m = (a, b, t) => [(a[0] + (b[0] - a[0]) * t) * k, (a[1] + (b[1] - a[1]) * t) * k];
  ctx.moveTo(...m(p[n - 1], p[0], 0.5));
  for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], R = Math.min(r, q(a, b) * 0.42, q(b, c) * 0.42) * k; ctx.arcTo(b[0] * k, b[1] * k, ...m(b, c, 0.5), R); ctx.lineTo(...m(b, c, 0.5)); }
  ctx.closePath();
}
function path(ctx, s, k) {
  const [kind, p] = s;
  ctx.beginPath();
  if (kind === "ellipse") ctx.ellipse(p[0] * k, p[1] * k, Math.max(0.1, p[2] * k), Math.max(0.1, p[3] * k), (s[5] || 0) * Math.PI / 180, 0, Math.PI * 2);
  else if (kind === "rect") { const w = p[2] - p[0], h = p[3] - p[1]; ctx.roundRect(p[0] * k, p[1] * k, w * k, h * k, Math.min(w, h) * k * (w < 0.12 ? 0.42 : 0.06)); }
  else rounded(ctx, p, k, 0.022, kind === "poly");
}
const box = (s) => { const [kind, p] = s; if (kind === "ellipse") return [p[0] - p[2], p[1] - p[3], p[0] + p[2], p[1] + p[3]]; if (kind === "rect") return p; const x = p.map((v) => v[0]), y = p.map((v) => v[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
const dark = (c) => { const [r, g, b] = hex(c); return r * 0.3 + g * 0.6 + b * 0.1 < 60; };
/* four-legged characters get a neck between the body and the head, instead of a head that floats beside them */
function withNeck(list) {
  const e = list.map((s, i) => ({ s, i })).filter((o) => o.s[0] === "ellipse" && o.s[2]), body = e.filter((o) => o.s[1][2] > 0.18 && o.s[1][3] > 0.1).sort((a, b) => b.s[1][2] - a.s[1][2])[0];
  if (!body) return list;
  const head = e.find((o) => o.i > body.i && o.s[2] === body.s[2] && o.s[1][2] > 0.06 && o.s[1][2] < body.s[1][2] * 0.75 && Math.abs(o.s[1][0] - body.s[1][0]) > body.s[1][2] * 0.6 && o.s[1][1] < body.s[1][1]);
  if (!head) return list;
  const [bx, by, bw, bh] = body.s[1], [hx, hy, hw, hh] = head.s[1], d = Math.sign(hx - bx), out = list.slice();
  out.splice(body.i + 1, 0, ["neck", [[bx + d * bw * 0.28, by - bh * 0.92], [hx - d * hw * 0.62, hy - hh * 0.35], [hx - d * hw * 0.1, hy + hh * 0.85], [bx + d * bw * 0.86, by + bh * 0.3]], body.s[2], null, 0, 0]);
  return out;
}

function drawText(ctx, s, k) {
  const [, p, , color, , , text, size] = s;
  ctx.fillStyle = color || "#2b2118";
  ctx.font = `italic ${Math.max(6, size * k)}px ${FONT}`;
  ctx.textBaseline = "top";
  text.split("\n").forEach((line, i) => ctx.fillText(line, p[0] * k, p[1] * k + i * size * k * 1.35));
}

/** Render an exported Art record ({a, d, b, s}) to a canvas `width` pixels wide. */
export function renderArt(art, width = 512, opts = {}) {
  if (art.n && BEASTS[art.n] && !opts.noBorder) return drawBeast(art.n, art.a, Math.round(width));
  const W = width, H = Math.round(width * art.a), c = canvas(W, H), ctx = c.getContext("2d"), k = W;
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  const paint = canvas(W, H), pc = paint.getContext("2d");
  pc.lineJoin = "round"; pc.lineCap = "round";
  if (art.b) { pc.fillStyle = art.b; pc.fillRect(0, 0, W, H); }
  const figure = art.d && art.a > 0.5 && art.s.length > 5, list = figure ? withNeck(art.s) : art.s;
  for (const s of list) {
    if (s[0] === "text") continue;
    const [kind, p, fill, stroke, width_] = s;
    if (kind === "neck") { pc.beginPath(); pc.moveTo(p[0][0] * k, p[0][1] * k); pc.quadraticCurveTo((p[0][0] * 0.4 + p[1][0] * 0.6) * k, (p[0][1] * 0.6 + p[1][1] * 0.4) * k, p[1][0] * k, p[1][1] * k); pc.lineTo(p[2][0] * k, p[2][1] * k); pc.quadraticCurveTo((p[2][0] * 0.6 + p[3][0] * 0.4) * k, (p[2][1] * 0.4 + p[3][1] * 0.6) * k, p[3][0] * k, p[3][1] * k); pc.closePath(); pc.fillStyle = fill; pc.fill(); continue; }
    /* eyes: a proper round eye with a catch-light in place of a dot */
    if (figure && kind === "ellipse" && fill && dark(fill) && p[2] < 0.017 && Math.abs(p[2] - p[3]) < 0.004) {
      const r = Math.max(p[2] * 1.75, 0.017) * k, x = p[0] * k, y = p[1] * k; pc.fillStyle = "#1d1512"; pc.beginPath(); pc.ellipse(x, y, r * 0.82, r, 0, 0, 7); pc.fill(); pc.fillStyle = "#fff"; pc.beginPath(); pc.arc(x + r * 0.25, y - r * 0.38, r * 0.32, 0, 7); pc.fill(); pc.globalAlpha = 0.7; pc.beginPath(); pc.arc(x - r * 0.28, y + r * 0.4, r * 0.15, 0, 7); pc.fill(); pc.globalAlpha = 1; continue;
    }
    if (fill && kind !== "line") {
      const [x0, y0, x1, y1] = box(s).map((v) => v * k), w = x1 - x0, h = y1 - y0, blush = figure && kind === "ellipse" && !stroke && p[2] < 0.03 && !dark(fill);
      if (blush) { const g = pc.createRadialGradient(p[0] * k, p[1] * k, 0, p[0] * k, p[1] * k, p[2] * k * 1.7); g.addColorStop(0, fill); g.addColorStop(1, fill + "00"); pc.fillStyle = g; pc.beginPath(); pc.arc(p[0] * k, p[1] * k, p[2] * k * 1.7, 0, 7); pc.fill(); continue; }
      path(pc, s, k); pc.fillStyle = fill; pc.fill();
      if (figure && Math.min(w, h) > W * 0.02) {
        /* light from the upper left, a darker lower edge, and a few brush marks that follow the shape */
        pc.save(); path(pc, s, k); pc.clip(); const g = pc.createLinearGradient(x0, y0, x0 + w * 0.45, y1); g.addColorStop(0, "rgba(255,246,222,.34)"); g.addColorStop(0.45, "rgba(255,246,222,0)"); g.addColorStop(1, "rgba(40,16,44,.30)"); pc.fillStyle = g; pc.fillRect(x0, y0, w, h);
        const R = rng(Math.round(x0 * 7 + y0 * 13 + w)), n = Math.min(26, Math.round(w * h / (W * W) * 260)); pc.lineWidth = Math.max(1, W / 190); for (let i = 0; i < n; i++) { const x = x0 + R() * w, y = y0 + R() * h, l = h * (0.06 + R() * 0.1); pc.globalAlpha = 0.16; pc.strokeStyle = R() < 0.5 ? shade(fill, 1.35) : shade(fill, 0.7); pc.beginPath(); pc.moveTo(x, y); pc.quadraticCurveTo(x + l * 0.3, y + l * 0.5, x + l * 0.1, y + l); pc.stroke(); } pc.globalAlpha = 1;
        /* long skirts and coats get a hem and a small printed pattern */
        if (kind === "poly" && w > W * 0.22 && h > W * 0.4) { const light = shade(fill, 1.5); pc.fillStyle = light; pc.globalAlpha = 0.6; const st = W * 0.052; for (let yy = y0 + st, r = 0; yy < y1 - st; yy += st, r++) for (let xx = x0 + (r % 2 ? st / 2 : 0); xx < x1; xx += st) { pc.beginPath(); pc.arc(xx, yy, W * 0.0062, 0, 7); pc.fill(); } pc.globalAlpha = 0.85; pc.strokeStyle = light; pc.lineWidth = W * 0.012; pc.beginPath(); for (let xx = x0; xx <= x1; xx += W * 0.01) pc.lineTo(xx, y1 - W * 0.035 + Math.sin(xx / W * 90) * W * 0.006); pc.stroke(); pc.globalAlpha = 1; }
        pc.restore();
      }
      pc.globalAlpha = 0.35; pc.lineWidth = Math.max(1, W / 150); pc.strokeStyle = shade(fill, 0.72); path(pc, s, k); pc.stroke(); pc.globalAlpha = 1;
    }
    if (stroke && width_ > 0) {
      path(pc, s, k); pc.lineWidth = Math.max(1, width_ * k * (figure && fill ? 0.85 : 1)); pc.strokeStyle = figure && fill && !dark(fill) ? shade(fill, 0.42) : stroke; pc.stroke();
    }
  }
  // pigment variation, kept inside what was painted
  const grain = canvas(W, H), gc = grain.getContext("2d");
  gc.save(); gc.scale(W / 384, W / 384);
  gc.fillStyle = gc.createPattern(noiseCanvas(), "repeat"); gc.fillRect(0, 0, 384 * 2, 384 * 2 * art.a + 384); gc.restore();
  gc.globalCompositeOperation = "destination-in"; gc.drawImage(paint, 0, 0);
  pc.globalCompositeOperation = "multiply"; pc.globalAlpha = 0.6; pc.drawImage(grain, 0, 0);
  pc.globalAlpha = 1; pc.globalCompositeOperation = "source-over";
  for (const s of art.s) if (s[0] === "text") drawText(pc, s, k);
  if (art.d && !art.b && !opts.noBorder) {
    // die-cut border: a fat white silhouette under the artwork
    const b = Math.max(3, W / 45);
    ctx.fillStyle = ctx.strokeStyle = "#fcf9f0"; ctx.lineWidth = b * 2;
    for (const s of list) { if (s[0] === "text") continue; path(ctx, s, k); if (s[0] !== "line") { if (s[0] === "neck") ctx.closePath(); ctx.fill(); } ctx.stroke(); }
  }
  ctx.drawImage(paint, 0, 0);
  return c;
}

/** The back of a die-cut card: plain card stock in the same silhouette. */
export function renderBack(front, color = "#efe6d2") {
  const c = canvas(front.width, front.height), ctx = c.getContext("2d");
  ctx.drawImage(front, 0, 0);
  ctx.globalCompositeOperation = "source-in"; ctx.fillStyle = color; ctx.fillRect(0, 0, c.width, c.height);
  ctx.globalCompositeOperation = "multiply"; ctx.globalAlpha = 0.25;
  ctx.fillStyle = ctx.createPattern(noiseCanvas(), "repeat"); ctx.fillRect(0, 0, c.width, c.height);
  return c;
}

// ---------------------------------------------------------------- pages
function wrapLines(ctx, text, maxW) {
  const out = [];
  for (const para of text.split("\n")) {
    let cur = "";
    for (const w of para.split(/\s+/).filter(Boolean)) {
      const t = cur ? cur + " " + w : w;
      if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t;
    }
    out.push(cur);
  }
  return out;
}

/** A printed page: watercolour scene, frame and a text panel with a red drop cap (left pages). */
export function renderPage(text, { sky = "#dce8f2", ground = "#a8c98a", night = false, side = "left", width = 1024 } = {}) {
  const W = width, H = Math.round(W * 1.3), c = canvas(W, H), ctx = c.getContext("2d"), r = rng(hashStr(text + side));
  const px = (v) => v * W;
  if (night && sky === "#dce8f2") sky = "#1d2a4a";
  const snowy = ["#eef3f7", "#f2f5f8", "#ffffff"].includes(ground.toLowerCase());
  ctx.fillStyle = "#f7f1e3"; ctx.fillRect(0, 0, W, H);
  const x0 = px(.035), x1 = px(.965), y0 = px(.035), y1 = px(.86);
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, night ? shade(sky, .7) : mix(sky, "#5d9bd6", .55)); g.addColorStop(1, sky);
  ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  const outer = side === "left" ? .78 : .22;
  if (night) {
    ctx.fillStyle = "#f6efc8"; ctx.beginPath(); ctx.arc(px(1 - outer), px(.2), px(.075), 0, 7); ctx.fill();
    ctx.fillStyle = shade(sky, .78); ctx.beginPath(); ctx.arc(px(1 - outer + .03), px(.19), px(.065), 0, 7); ctx.fill();
    ctx.fillStyle = "#fff6c8";
    for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc(px(.06 + r() * .88), px(.06 + r() * .5), px([.003, .004, .006][i % 3]), 0, 7); ctx.fill(); }
  } else {
    const sg = ctx.createRadialGradient(px(outer), px(.17), 0, px(outer), px(.17), px(.16));
    sg.addColorStop(0, "#ffe27a"); sg.addColorStop(.45, "#ffd66b"); sg.addColorStop(.6, "rgba(255,241,184,.9)"); sg.addColorStop(1, "rgba(255,241,184,0)");
    ctx.fillStyle = sg; ctx.fillRect(px(outer - .2), px(-.03), px(.4), px(.4));
    ctx.fillStyle = "#ffffff";
    for (let j = 0; j < 3; j++) {
      const cx = .12 + r() * .76, cy = .12 + r() * .26, kk = .7 + r() * .5;
      for (const [dx, dy, rr] of [[-.07, .01, .05], [0, -.015, .065], [.075, .01, .05], [0, .025, .055]]) {
        ctx.globalAlpha = .92; ctx.beginPath(); ctx.arc(px(cx + dx * kk), px(cy + dy * kk), px(rr * kk), 0, 7); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }
  let far = mix(ground, sky, .55), mid = mix(ground, "#000000", .05), near = ground;
  if (snowy) { far = mix("#dfe7ef", sky, .3); mid = "#e9eff5"; near = "#f6f9fb"; }
  const ph = r() * 6.28 + (side === "right" ? 1.3 : 0);
  [[far, .6, .06, 2.1], [mid, .7, .05, 1.6], [near, .78, .04, 1.2]].forEach(([col, base, amp, freq], li) => {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x0, y1);
    for (let i = 0; i <= 24; i++) ctx.lineTo(x0 + (x1 - x0) * i / 24, px(base - amp * (1 + Math.sin(i / 24 * 6.28 * freq / 2 + ph)) / 2));
    ctx.lineTo(x1, y1); ctx.closePath(); ctx.fill();
    if (li === 0 && !night) {
      ctx.fillStyle = mix(far, "#1e3b24", .45);
      for (let i = 0; i < 5; i++) {
        const tx = .085 + r() * .83, ty = base - amp * (1 + Math.sin((tx - .035) / .93 * 6.28 * freq / 2 + ph)) / 2;
        ctx.beginPath(); ctx.moveTo(px(tx - .018), px(ty + .005)); ctx.lineTo(px(tx), px(ty - .06)); ctx.lineTo(px(tx + .018), px(ty + .005)); ctx.fill();
      }
    }
  });
  ctx.fillStyle = near; ctx.fillRect(x0, px(.78), x1 - x0, px(1.27) - px(.78));
  for (let i = 0; i < 30; i++) {
    const fx = px(.055 + r() * .89), fy = px(.8 + r() * .05);
    if (snowy || night) { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(fx, fy, px(.004), 0, 7); ctx.fill(); }
    else { ctx.strokeStyle = mix(near, "#1e3b24", .4); ctx.lineWidth = px(.003); ctx.beginPath(); ctx.moveTo(fx, fy + px(.012)); ctx.lineTo(fx, fy); ctx.stroke();
      ctx.fillStyle = ["#f7dc6f", "#f1948a", "#ffffff", "#bb8fce"][i % 4]; ctx.beginPath(); ctx.arc(fx, fy, px(.006), 0, 7); ctx.fill(); }
  }
  // watercolour texture over the whole scene
  ctx.globalCompositeOperation = "multiply"; ctx.globalAlpha = .35;
  ctx.fillStyle = ctx.createPattern(noiseCanvas(), "repeat"); ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
  // frame + corner ornaments
  ctx.strokeStyle = "#8a6d3b"; ctx.lineWidth = px(.004); ctx.strokeRect(px(.02), px(.02), px(.96), px(1.26));
  ctx.strokeStyle = "#c9b07a"; ctx.lineWidth = px(.002); ctx.strokeRect(px(.03), px(.03), px(.94), px(1.24));
  ctx.fillStyle = "#c0392b";
  for (const [cx, cy] of [[.02, .02], [.98, .02], [.02, 1.28], [.98, 1.28]]) {
    ctx.beginPath(); ctx.moveTo(px(cx), px(cy - .018)); ctx.lineTo(px(cx + .018), px(cy)); ctx.lineTo(px(cx), px(cy + .018)); ctx.lineTo(px(cx - .018), px(cy)); ctx.fill();
  }
  // text panel
  const body = (text || "").trim(), cap = side === "left" && /^[A-Za-z]/.test(body) ? body[0].toUpperCase() : "";
  const rest = cap ? body.slice(1) : body, indent = cap ? .11 : 0;
  let size = .062, lines = [];
  for (; size >= .016; size -= .002) {
    ctx.font = `500 ${px(size)}px Alegreya,${FONT}`;
    lines = wrapLines(ctx, rest, px(.82 - indent));
    if (lines.length * size * 1.35 + .06 <= 1.24 - .55) break;
  }
  const need = lines.length * size * 1.35 + .06, top = Math.max(.55, Math.min(.98, 1.24 - Math.max(need, .15)));
  ctx.fillStyle = "rgba(251,247,236,.96)"; ctx.fillRect(px(.07), px(top), px(.86), px(1.24 - top));
  ctx.strokeStyle = "#c9b99a"; ctx.lineWidth = px(.002); ctx.strokeRect(px(.07), px(top), px(.86), px(1.24 - top));
  ctx.textBaseline = "top";
  if (cap) { ctx.fillStyle = "#a93226"; ctx.font = `400 ${px(Math.min(.13, size * 1.9))}px 'Abril Fatface',${FONT}`; ctx.fillText(cap, px(.095), px(top + .012)); }
  ctx.fillStyle = "#2b2118"; ctx.font = `500 ${px(size)}px Alegreya,${FONT}`;
  lines.forEach((l, i) => ctx.fillText(l, px(.1 + (cap ? .1 : 0)), px(top + .03 + i * size * 1.35)));
  return c;
}

/** Cover laminate (exported art) with the title printed in gold foil. */
export function renderCover(book, width = 1024) {
  const art = ART["cover:" + book.id];
  const c = renderArt(art, width), ctx = c.getContext("2d"), W = c.width;
  let size = W * 0.1;
  ctx.font = `bold ${size}px ${FONT}`;
  while (ctx.measureText(book.title).width > W * 0.8 && size > 10) { size *= 0.92; ctx.font = `bold ${size}px ${FONT}`; }
  const lines = book.title.length > 18 && size < W * 0.07 ? wrapLines(ctx, book.title, W * 0.8) : [book.title];
  if (lines.length > 1) { size = W * 0.075; ctx.font = `bold ${size}px ${FONT}`; }
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  lines.forEach((l, i) => {
    const y = W * 0.2 + i * size * 1.1;
    const gr = ctx.createLinearGradient(0, y - size / 2, 0, y + size / 2);
    gr.addColorStop(0, "#fff1b0"); gr.addColorStop(.5, "#d8b25a"); gr.addColorStop(1, "#8a6417");
    ctx.lineWidth = size * 0.08; ctx.strokeStyle = "rgba(40,25,10,.6)"; ctx.strokeText(l, W / 2, y);
    ctx.fillStyle = gr; ctx.fillText(l, W / 2, y);
  });
  return c;
}

export function renderNamed(key, width) { return renderArt(ART[key], width); }
