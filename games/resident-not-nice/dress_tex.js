// Procedural canvas textures for the environment layer (dress.js). No image files.
import * as THREE from 'three';
import { mulberry } from './textures.js';

function cv(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (opts.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const cache = new Map();
const memo = (key, f) => { if (!cache.has(key)) cache.set(key, f()); return cache.get(key); };

// ---- brown tide-ring water stain, or black-green mold, or a wet dark rot patch (all on transparent)
export function stainTexture(kind, seed) {
  return memo(`stain${kind}${seed}`, () => cv(256, 256, (g, w, h) => {
    const R = mulberry(seed * 77 + 5);
    g.translate(w / 2, h / 2);
    if (kind === 'water') {
      for (let k = 0; k < 6; k++) {                               // concentric tide lines, each a wobbly loop
        const r0 = 30 + k * 16 + R() * 6;
        g.beginPath();
        for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2, r = r0 * (1 + 0.16 * Math.sin(a * 3 + k) + 0.1 * Math.sin(a * 5 + seed)) + R() * 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.9); }
        g.closePath(); g.lineWidth = 2 + R() * 3; g.strokeStyle = `rgba(70,46,18,${0.18 + R() * 0.2})`; g.stroke();
      }
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, 120); gr.addColorStop(0, 'rgba(50,32,10,0.34)'); gr.addColorStop(0.7, 'rgba(60,40,14,0.16)'); gr.addColorStop(1, 'rgba(60,40,14,0)');
      g.fillStyle = gr; g.fillRect(-128, -128, 256, 256);
    } else if (kind === 'mold') {
      for (let i = 0; i < 700; i++) {
        const a = R() * Math.PI * 2, d = Math.pow(R(), 0.7) * 110, x = Math.cos(a) * d, y = Math.sin(a) * d * 0.85;
        const r = 0.8 + R() * (3.2 - d / 60);
        g.fillStyle = R() < 0.6 ? `rgba(14,20,10,${0.35 + R() * 0.5})` : `rgba(48,66,30,${0.25 + R() * 0.4})`;
        g.beginPath(); g.arc(x, y, Math.max(0.6, r), 0, 7); g.fill();
      }
    } else {                                                     // rot: wet dark blotch with ragged edge
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, 110); gr.addColorStop(0, 'rgba(8,5,3,0.8)'); gr.addColorStop(0.6, 'rgba(14,9,5,0.5)'); gr.addColorStop(1, 'rgba(14,9,5,0)');
      g.fillStyle = gr; g.beginPath();
      for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, r = 90 * (0.7 + 0.5 * R()); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      g.fill();
    }
  }));
}

// ---- cobweb: a quarter web drawn from the top-left corner (for a wall corner), or a whole orb web
export function webTexture(full, seed) {
  return memo(`web${full}${seed}`, () => cv(256, 256, (g, w, h) => {
    const R = mulberry(seed * 31 + 9);
    g.lineCap = 'round';
    const cxy = full ? [128, 128] : [0, 0], a0 = full ? 0 : 0, a1 = full ? Math.PI * 2 : Math.PI / 2, spokes = full ? 14 : 7;
    const rad = full ? 124 : 250;
    const ang = []; for (let i = 0; i <= spokes; i++) ang.push(a0 + (a1 - a0) * (i / spokes) + (R() - 0.5) * 0.08);
    g.strokeStyle = 'rgba(225,225,215,0.7)'; g.lineWidth = 1.1;
    for (const a of ang) { g.beginPath(); g.moveTo(cxy[0], cxy[1]); g.lineTo(cxy[0] + Math.cos(a) * rad, cxy[1] + Math.sin(a) * rad); g.stroke(); }
    for (let r = 14; r < rad; r += 11 + R() * 6) {            // sagging rungs between spokes
      for (let i = 0; i < ang.length - 1; i++) {
        if (R() < 0.12) continue;
        const ax = cxy[0] + Math.cos(ang[i]) * r, ay = cxy[1] + Math.sin(ang[i]) * r, bx = cxy[0] + Math.cos(ang[i + 1]) * r, by = cxy[1] + Math.sin(ang[i + 1]) * r;
        const mx = (ax + bx) / 2 - (bx - ax) * 0, my = (ay + by) / 2, k = 0.82;          // pulled towards the centre
        g.strokeStyle = `rgba(225,225,215,${0.25 + R() * 0.4})`; g.lineWidth = 0.8;
        g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(cxy[0] + (mx - cxy[0]) * k, cxy[1] + (my - cxy[1]) * k, bx, by); g.stroke();
      }
    }
  }));
}

// ---- marks on walls: claw gouges, handprints, scrawled writing, a sigil
const PHRASES = ['IT COUNTS', 'DONT LOOK', 'NOT ALONE', 'LEFT LEFT LEFT', 'THE DOOR LIES', 'WE WERE HERE', 'BEHIND YOU', 'STAY STILL', 'IT LEARNS', 'HUSH', '3 4 7 1', 'ONE MORE ROOM'];
export function markTexture(kind, seed) {
  return memo(`mark${kind}${seed}`, () => cv(512, 256, (g, w, h) => {
    const R = mulberry(seed * 131 + 3);
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (kind === 'scratch') {
      const n = 3 + Math.floor(R() * 3), x0 = 120 + R() * 200, ang = -0.35 + R() * 0.7;
      for (let i = 0; i < n; i++) {
        const ox = x0 + i * (16 + R() * 6), len = 150 + R() * 70;
        const pts = []; for (let k = 0; k <= 12; k++) pts.push([ox + Math.sin(ang) * len * k / 12 + Math.sin(k * 0.9 + i) * 2.5, 20 + len * Math.cos(ang) * k / 12 * 0.95]);
        g.beginPath(); pts.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.strokeStyle = 'rgba(8,6,4,0.8)'; g.lineWidth = 5; g.stroke();
        g.beginPath(); pts.forEach(([x, y], k) => k ? g.lineTo(x + 2, y) : g.moveTo(x + 2, y)); g.strokeStyle = 'rgba(190,175,150,0.55)'; g.lineWidth = 1.6; g.stroke();
      }
    } else if (kind === 'hands') {
      const hand = (x, y, s, rot) => {
        g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
        g.fillStyle = 'rgba(70,8,8,0.78)';
        g.beginPath(); g.ellipse(0, 0, 26, 32, 0, 0, 7); g.fill();
        [[-24, -40, -0.35, 26], [-9, -54, -0.1, 30], [7, -56, 0.05, 31], [22, -48, 0.25, 28], [34, -14, 0.9, 22]].forEach(([fx, fy, fr, fl]) => { g.save(); g.translate(fx, fy); g.rotate(fr); g.beginPath(); g.ellipse(0, 0, 6.5, fl / 2, 0, 0, 7); g.fill(); g.restore(); });
        g.fillRect(-12, 20, 22, 60);                              // the smear down the wall below the palm
        const gr = g.createLinearGradient(0, 20, 0, 80); gr.addColorStop(0, 'rgba(70,8,8,0.7)'); gr.addColorStop(1, 'rgba(70,8,8,0)'); g.fillStyle = gr; g.fillRect(-14, 20, 26, 90);
        g.restore();
      };
      hand(150 + R() * 40, 130, 1.0, -0.15 + R() * 0.3); hand(250 + R() * 30, 100, 0.95, -0.3 + R() * 0.5); if (R() < 0.7) hand(340 + R() * 40, 150, 1.05, R() * 0.4);
    } else if (kind === 'writing') {
      const txt = PHRASES[seed % PHRASES.length];
      g.font = 'bold 70px "Courier New", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const dx = 256, dy = 120;
      g.strokeStyle = 'rgba(95,12,10,0.9)'; g.fillStyle = 'rgba(95,12,10,0.88)'; g.lineWidth = 3;
      let x = dx - g.measureText(txt).width / 2;
      for (const chr of txt) {
        const cw = g.measureText(chr).width; g.save(); g.translate(x + cw / 2, dy + (R() - 0.5) * 10); g.rotate((R() - 0.5) * 0.18); g.fillText(chr, 0, 0); g.restore();
        if (chr !== ' ' && R() < 0.4) { const len = 14 + R() * 60; const gr = g.createLinearGradient(0, dy + 24, 0, dy + 24 + len); gr.addColorStop(0, 'rgba(95,12,10,0.85)'); gr.addColorStop(1, 'rgba(95,12,10,0)'); g.fillStyle = gr; g.fillRect(x + cw / 2 - 1.5, dy + 24, 3, len); g.fillStyle = 'rgba(95,12,10,0.88)'; }
        x += cw;
      }
    } else {                                                      // sigil: ringed cross with ticks
      g.strokeStyle = 'rgba(95,12,10,0.9)'; g.lineWidth = 6; g.translate(256, 128);
      g.beginPath(); g.arc(0, 0, 80, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 54, 0.4, 5.9); g.stroke();
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; g.beginPath(); g.moveTo(Math.cos(a) * 54, Math.sin(a) * 54); g.lineTo(Math.cos(a + 2.5) * 54, Math.sin(a + 2.5) * 54); g.stroke(); }
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * 84, Math.sin(a) * 84); g.lineTo(Math.cos(a) * 100, Math.sin(a) * 100); g.stroke(); }
    }
  }));
}

// ---- a dragged smear (blood trail): long, tapered, with drips and spatter. Drawn along the texture's long axis (v).
export function smearTexture(seed) {
  return memo(`smear${seed}`, () => cv(128, 512, (g, w, h) => {
    const R = mulberry(seed * 53 + 1);
    const width = t => (14 + 20 * Math.sin(t * Math.PI)) * (0.7 + 0.5 * Math.sin(t * 9 + seed));
    for (let pass = 0; pass < 3; pass++) {
      g.beginPath();
      for (let i = 0; i <= 40; i++) { const t = i / 40; g.lineTo(64 + Math.sin(t * 5 + seed) * 8 - width(t) * (0.6 + pass * 0.15) + R() * 2, t * h); }
      for (let i = 40; i >= 0; i--) { const t = i / 40; g.lineTo(64 + Math.sin(t * 5 + seed) * 8 + width(t) * (0.6 + pass * 0.15) + R() * 2, t * h); }
      g.closePath(); g.fillStyle = `rgba(${60 - pass * 12},6,6,${0.34 + pass * 0.18})`; g.fill();
    }
    for (let i = 0; i < 26; i++) { const x = 64 + (R() - 0.5) * 100, y = R() * h, r = 0.8 + R() * 3.4; g.fillStyle = 'rgba(52,5,5,0.75)'; g.beginPath(); g.ellipse(x, y, r, r * (1 + R()), 0, 0, 7); g.fill(); }
    for (let i = 0; i < 6; i++) { const x = 64 + (R() - 0.5) * 36, y = R() * h; g.strokeStyle = 'rgba(52,5,5,0.5)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - 0.5) * 8, y + 20 + R() * 40); g.stroke(); }
  }));
}
// a single drip splat (used for the drop trail)
export function splatTexture(seed) {
  return memo(`splat${seed}`, () => cv(128, 128, (g, w, h) => {
    const R = mulberry(seed * 17 + 2); g.translate(64, 64);
    g.fillStyle = 'rgba(58,5,5,0.85)'; g.beginPath(); g.ellipse(0, 0, 14 + R() * 6, 10 + R() * 6, R(), 0, 7); g.fill();
    for (let i = 0; i < 9; i++) { const a = R() * 6.28, d = 18 + R() * 34, r = 1 + R() * 3.5; g.beginPath(); g.ellipse(Math.cos(a) * d, Math.sin(a) * d, r * 1.6, r, a, 0, 7); g.fill(); g.strokeStyle = 'rgba(58,5,5,0.7)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(Math.cos(a) * 12, Math.sin(a) * 12); g.lineTo(Math.cos(a) * d, Math.sin(a) * d); g.stroke(); }
  }));
}

export function leafTexture() {
  return memo('leaf', () => cv(64, 64, (g) => {
    g.translate(32, 60); g.fillStyle = '#1c2a14';
    g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-26, -14, -22, -46, 0, -58); g.bezierCurveTo(22, -46, 26, -14, 0, 0); g.fill();
    g.strokeStyle = 'rgba(70,95,40,0.8)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -52); g.stroke();
    for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(0, -i * 10); g.lineTo(-10, -i * 10 - 8); g.moveTo(0, -i * 10); g.lineTo(10, -i * 10 - 8); g.stroke(); }
  }));
}

// ---- a gaunt oil portrait. Eyes are left blank (white, no pupil); pupils are separate meshes that follow you.
export const PORTRAIT_EYES = [[0.38, 0.40], [0.62, 0.40]];          // (u, v from top) of the eye centres
export function portraitTexture(seed) {
  return memo(`portrait${seed}`, () => cv(256, 320, (g, w, h) => {
    const R = mulberry(seed * 211 + 7);
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#171109'); bg.addColorStop(1, '#0a0705'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = '#0c0a09'; g.beginPath(); g.ellipse(128, 300, 100, 80, 0, 0, 7); g.fill();            // shoulders / coat
    g.fillStyle = '#d9d2c4'; g.beginPath(); g.moveTo(98, 255); g.lineTo(128, 290); g.lineTo(158, 255); g.fill();    // collar
    const hair = ['#050403', '#2a2118', '#6d6a64'][seed % 3];
    g.fillStyle = hair; g.beginPath(); g.ellipse(128, 118, 68, 84, 0, 0, 7); g.fill();
    const sk = g.createRadialGradient(118, 125, 10, 128, 135, 90); sk.addColorStop(0, '#b9ab94'); sk.addColorStop(1, '#5e5446');
    g.fillStyle = sk; g.beginPath(); g.ellipse(128, 138, 50 + R() * 4, 70 + R() * 5, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(20,12,8,0.5)'; g.beginPath(); g.ellipse(128, 118, 52, 14, 0, 0, 7); g.fill();       // brow shadow
    for (const [u, v] of PORTRAIT_EYES) {                                                                 // sockets + blank whites
      const x = u * w, y = v * h;
      g.fillStyle = 'rgba(12,8,6,0.85)'; g.beginPath(); g.ellipse(x, y, 19, 13, 0, 0, 7); g.fill();
      g.fillStyle = '#d8d3c4'; g.beginPath(); g.ellipse(x, y, 13, 7, 0, 0, 7); g.fill();
    }
    g.strokeStyle = 'rgba(30,20,14,0.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(128, 124); g.lineTo(122, 160); g.lineTo(134, 164); g.stroke();   // nose
    g.strokeStyle = 'rgba(40,14,12,0.85)'; g.lineWidth = 3; g.beginPath(); g.moveTo(106, 196); g.quadraticCurveTo(128, 198 + (seed % 2 ? 6 : -4), 150, 196); g.stroke();   // mouth
    g.fillStyle = 'rgba(0,0,0,0.3)'; for (let i = 0; i < 40; i++) g.fillRect(R() * w, R() * h, 1 + R() * 30, 0.6);                                // craquelure
    const vg = g.createRadialGradient(128, 160, 60, 128, 160, 190); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.7)'); g.fillStyle = vg; g.fillRect(0, 0, w, h);
  }));
}

export function rainStreakTexture() {
  return memo('rain', () => cv(16, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(200,215,235,0)'); gr.addColorStop(0.6, 'rgba(200,215,235,0.8)'); gr.addColorStop(1, 'rgba(200,215,235,0)');
    g.fillStyle = gr; g.fillRect(6, 0, 4, h);
  }));
}
export function ringTexture() {
  return memo('ring', () => cv(128, 128, (g) => {
    g.strokeStyle = 'rgba(190,205,225,0.85)'; g.lineWidth = 4; g.beginPath(); g.arc(64, 64, 52, 0, 7); g.stroke();
    g.strokeStyle = 'rgba(190,205,225,0.35)'; g.lineWidth = 3; g.beginPath(); g.arc(64, 64, 38, 0, 7); g.stroke();
  }));
}
export function mistTexture(seed) {
  return memo(`mist${seed}`, () => cv(256, 256, (g, w, h) => {
    const R = mulberry(seed * 7 + 1);
    for (let i = 0; i < 46; i++) {
      const x = R() * w, y = R() * h, r = 30 + R() * 70, gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(210,215,225,${0.06 + R() * 0.1})`); gr.addColorStop(1, 'rgba(210,215,225,0)');
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    const e = g.createRadialGradient(128, 128, 60, 128, 128, 128); e.addColorStop(0, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,1)');   // fade the border to nothing
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = e; g.fillRect(0, 0, w, h);
  }));
}
