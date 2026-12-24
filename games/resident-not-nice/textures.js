// Procedural canvas textures: no image assets needed.
import * as THREE from 'three';

export function mulberry(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTex(w, h, draw, rx = 1, ry = 1) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const g = cv.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function stains(g, w, h, R, n, maxAlpha = 0.35) {
  for (let i = 0; i < n; i++) {
    const x = R() * w, y = R() * h, r = 24 + R() * 90;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(10,6,2,${(R() * maxAlpha).toFixed(3)})`);
    gr.addColorStop(1, 'rgba(10,6,2,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

export function wallTexture(hue, sat, light, seed) {
  return canvasTex(512, 512, (g, w, h) => {
    const R = mulberry(seed);
    g.fillStyle = `hsl(${hue} ${sat}% ${light}%)`; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) { g.fillStyle = `hsla(${hue} ${sat}% ${light + 7}% / .35)`; g.fillRect(x, 0, 14, h); }
    g.strokeStyle = `hsla(${hue} ${sat}% ${light + 16}% / .3)`; g.lineWidth = 2;
    for (let y = 0; y < h * 0.68; y += 64) for (let x = 16; x < w; x += 32) {
      g.beginPath(); g.moveTo(x, y + 8); g.lineTo(x + 10, y + 32); g.lineTo(x, y + 56); g.lineTo(x - 10, y + 32); g.closePath(); g.stroke();
    }
    const wy = h * 0.7;
    g.fillStyle = '#2b1d14'; g.fillRect(0, wy, w, h - wy);
    g.strokeStyle = '#4b3424'; g.lineWidth = 4;
    for (let x = 8; x < w; x += 128) g.strokeRect(x + 8, wy + 22, 112, h - wy - 40);
    g.fillStyle = '#4b3424'; g.fillRect(0, wy - 5, w, 10);
    stains(g, w, h, R, 22);
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, 'rgba(0,0,0,.45)'); gr.addColorStop(.25, 'rgba(0,0,0,0)'); gr.addColorStop(.9, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.4)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}

export function floorTexture(cols, rows) {
  return canvasTex(512, 512, (g, w, h) => {
    const R = mulberry(77);
    const ph = 64;
    for (let y = 0; y < h; y += ph) {
      let x = -R() * 200;
      while (x < w) {
        const len = 140 + R() * 220;
        const l = 18 + R() * 9;
        g.fillStyle = `hsl(${22 + R() * 8} 38% ${l}%)`; g.fillRect(x, y, len, ph);
        g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 2; g.strokeRect(x, y, len, ph);
        for (let k = 0; k < 7; k++) {
          g.strokeStyle = `rgba(0,0,0,${0.05 + R() * 0.07})`; g.lineWidth = 1;
          const yy = y + 6 + R() * (ph - 12);
          g.beginPath(); g.moveTo(x, yy); g.lineTo(x + len, yy + (R() - .5) * 4); g.stroke();
        }
        x += len;
      }
    }
    stains(g, w, h, R, 16, 0.4);
  }, cols, rows);
}

export function ceilingTexture(cols, rows) {
  return canvasTex(256, 256, (g, w, h) => {
    const R = mulberry(5);
    g.fillStyle = '#25231f'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1200; i++) { g.fillStyle = `rgba(255,255,255,${R() * 0.03})`; g.fillRect(R() * w, R() * h, 2, 2); }
    g.strokeStyle = '#17120e'; g.lineWidth = 10; g.strokeRect(0, 0, w, h);
    stains(g, w, h, R, 8, 0.5);
  }, cols, rows);
}

export function doorTexture() {
  return canvasTex(256, 512, (g, w, h) => {
    const R = mulberry(9);
    g.fillStyle = '#3a2517'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(0,0,0,${0.05 + R() * 0.12})`; g.beginPath(); const x = R() * w; g.moveTo(x, 0); g.lineTo(x + (R() - .5) * 12, h); g.stroke(); }
    g.strokeStyle = '#1f130b'; g.lineWidth = 6;
    g.strokeRect(26, 28, w - 52, h * 0.38); g.strokeRect(26, h * 0.5, w - 52, h * 0.42);
    g.strokeStyle = 'rgba(255,200,140,.08)'; g.lineWidth = 2;
    g.strokeRect(30, 32, w - 60, h * 0.38 - 8); g.strokeRect(30, h * 0.5 + 4, w - 60, h * 0.42 - 8);
    stains(g, w, h, R, 6, 0.3);
  });
}

export function crateTexture() {
  return canvasTex(128, 128, (g, w, h) => {
    const R = mulberry(31);
    g.fillStyle = '#5a4128'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) { g.fillStyle = `rgba(0,0,0,${0.08 + R() * 0.12})`; g.fillRect(0, y, w, 3); }
    g.strokeStyle = '#2e1f10'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
    g.beginPath(); g.moveTo(8, 8); g.lineTo(w - 8, h - 8); g.moveTo(w - 8, 8); g.lineTo(8, h - 8); g.stroke();
  });
}

export function bookshelfTexture() {
  return canvasTex(256, 256, (g, w, h) => {
    const R = mulberry(123);
    g.fillStyle = '#20150d'; g.fillRect(0, 0, w, h);
    const rows = 5, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      let x = 8;
      while (x < w - 12) {
        const bw = 6 + R() * 12, bh = rh * (0.6 + R() * 0.32);
        g.fillStyle = `hsl(${Math.floor(R() * 360)} ${20 + R() * 35}% ${14 + R() * 16}%)`;
        g.fillRect(x, (r + 1) * rh - bh - 4, bw, bh);
        x += bw + 1;
        if (R() < 0.05) x += 14;
      }
      g.fillStyle = '#3b2616'; g.fillRect(0, (r + 1) * rh - 4, w, 6);
    }
    g.strokeStyle = '#3b2616'; g.lineWidth = 10; g.strokeRect(0, 0, w, h);
  });
}

export function noiseDataURL() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); const id = g.createImageData(128, 128);
  for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  g.putImageData(id, 0, 0);
  return c.toDataURL();
}

// ---- moonlit windows ----------------------------------------------------------------------
// kind: 'blinds' | 'ragged' (blinds with missing / bent slats) | 'broken' (smashed glass)
function paintSlats(g, w, h, kind, R, light) {
  const n = 14, bh = h / n;
  for (let i = 0; i < n; i++) {
    const y = i * bh;
    const missing = kind === 'ragged' && (i === 3 || i === 4 || i === 9 || (i === 6 && R() < 2));
    const bent = kind === 'ragged' && (i === 6 || i === 11);
    if (light) {   // white = light passes through the gap between slats
      g.fillStyle = '#fff';
      if (missing) g.fillRect(0, y, w, bh);
      else if (bent) { g.beginPath(); g.moveTo(0, y + bh * 0.2); g.lineTo(w, y + bh * 0.62); g.lineTo(w, y + bh * 0.98); g.lineTo(0, y + bh * 0.56); g.closePath(); g.fill(); }
      else g.fillRect(0, y + bh * 0.52, w, bh * 0.38);
    } else {       // dark slat that you see from inside
      if (missing) continue;
      g.fillStyle = '#12151c';
      if (bent) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + bh * 0.4); g.lineTo(w, y + bh * 0.9); g.lineTo(0, y + bh * 0.5); g.closePath(); g.fill(); }
      else g.fillRect(0, y + bh * 0.05, w, bh * 0.52);
      g.fillStyle = 'rgba(150,170,220,.25)'; g.fillRect(0, y + bh * 0.05, w, 1.5);
    }
  }
}
function paintBroken(g, w, h, R, light) {
  const cx = w * 0.5, cy = h * 0.46;
  if (light) {
    g.fillStyle = '#fff';
    g.beginPath(); g.moveTo(w * 0.1, h * 0.12);
    const pts = 14;
    for (let i = 0; i <= pts; i++) { const a = Math.PI * 2 * i / pts, r = (0.36 + R() * 0.16) * w; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.05); }
    g.closePath(); g.fill();
    g.fillStyle = '#000';                                   // jagged shards hanging in the frame + crack lines
    for (let i = 0; i < 9; i++) { const a = R() * 6.28, r = 0.18 + R() * 0.18; g.beginPath(); g.moveTo(cx + Math.cos(a) * r * w, cy + Math.sin(a) * r * h); g.lineTo(cx + Math.cos(a + 0.35) * (r + 0.12) * w, cy + Math.sin(a + 0.35) * (r + 0.12) * h); g.lineTo(cx + Math.cos(a - 0.2) * (r + 0.1) * w, cy + Math.sin(a - 0.2) * (r + 0.1) * h); g.fill(); }
    g.strokeStyle = '#000'; g.lineWidth = 3;
    for (let i = 0; i < 11; i++) { const a = R() * 6.28; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * w * 0.5, cy + Math.sin(a) * h * 0.5); g.stroke(); }
  } else {
    g.fillStyle = 'rgba(140,165,225,.55)';                  // remaining glass at the edges
    for (let i = 0; i < 12; i++) { const a = R() * 6.28, r = 0.38 + R() * 0.12; g.beginPath(); g.moveTo(cx + Math.cos(a) * r * w, cy + Math.sin(a) * r * h); g.lineTo(cx + Math.cos(a + 0.5) * (r + 0.2) * w, cy + Math.sin(a + 0.5) * (r + 0.2) * h); g.lineTo(cx + Math.cos(a - 0.4) * (r + 0.25) * w, cy + Math.sin(a - 0.4) * (r + 0.25) * h); g.fill(); }
    g.strokeStyle = 'rgba(210,225,255,.7)'; g.lineWidth = 1.5;
    for (let i = 0; i < 11; i++) { const a = R() * 6.28; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * w * 0.5, cy + Math.sin(a) * h * 0.5); g.stroke(); }
  }
}
// What you see on the wall: night sky glow, then slats / glass shards on top.
export function windowViewTexture(kind, seed) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const g = cv.getContext('2d'), R = mulberry(seed);
  const sky = g.createLinearGradient(0, 0, 0, 256); sky.addColorStop(0, '#16213f'); sky.addColorStop(1, '#3a5088');
  g.fillStyle = sky; g.fillRect(0, 0, 256, 256);
  const moon = g.createRadialGradient(176, 64, 0, 176, 64, 90); moon.addColorStop(0, 'rgba(235,242,255,.95)'); moon.addColorStop(0.15, 'rgba(180,200,255,.6)'); moon.addColorStop(1, 'rgba(120,150,230,0)');
  g.fillStyle = moon; g.fillRect(0, 0, 256, 256);
  if (kind === 'broken') paintBroken(g, 256, 256, R, false); else paintSlats(g, 256, 256, kind, R, false);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// What the light projects (gobo): white passes, black blocks.
export function moonGoboTexture(kind, seed) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const g = cv.getContext('2d'), R = mulberry(seed);
  g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256);
  if (kind === 'broken') paintBroken(g, 256, 256, R, true); else paintSlats(g, 256, 256, kind, R, true);
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}
// soft alpha ramp used by the faint light-shaft sheets
export function shaftTexture() {
  const cv = document.createElement('canvas'); cv.width = 32; cv.height = 128;
  const g = cv.getContext('2d'), id = g.createImageData(32, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 32; x++) {
    const v = y / 127, u = x / 31, a = Math.pow(1 - v, 1.5) * Math.pow(Math.sin(Math.PI * u), 0.6);
    const i = (y * 32 + x) * 4; id.data[i] = id.data[i + 1] = id.data[i + 2] = 255; id.data[i + 3] = Math.round(255 * a);
  }
  g.putImageData(id, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---- backlit fog ------------------------------------------------------------------------
// A drifting haze layer. Brightest in the middle (where the light is behind it), thin at the edges.
export function fogLayerTexture(seed) {
  const W = 512, H = 128, R = mulberry(seed);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  g.clearRect(0, 0, W, H);
  for (let i = 0; i < 170; i++) {
    const x = R() * W, y = H * (0.15 + R() * 0.7), rx = 30 + R() * 90, ry = 10 + R() * 26, a = 0.05 + R() * 0.15;
    g.save(); g.translate(x, y); g.scale(rx / ry, 1);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, ry);
    gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, ry, 0, 6.2832); g.fill(); g.restore();
  }
  const id = g.getImageData(0, 0, W, H), d = id.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = x / (W - 1) - 0.5, v = y / (H - 1);
    const edge = Math.min(1, (0.5 - Math.abs(u)) / 0.12), env = (0.05 + 0.95 * Math.exp(-Math.pow(u / 0.26, 2))) * edge * Math.pow(Math.sin(Math.PI * v), 1.6);
    const i = (y * W + x) * 4;
    d[i] = 214; d[i + 1] = 226; d[i + 2] = 242; d[i + 3] = Math.min(255, d[i + 3] * env * 1.6);
  }
  g.putImageData(id, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t;
}
// The bright source itself: a hazy glowing opening in the far wall.
export function glowPanelTexture() {
  const W = 512, H = 128, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'); g.clearRect(0, 0, W, H);
  g.save(); g.translate(W / 2, H * 0.55); g.scale(W / H * 0.5, 1);
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, H * 0.55);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(225,235,250,0.75)'); gr.addColorStop(1, 'rgba(190,210,240,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, H * 0.55, 0, 6.2832); g.fill(); g.restore();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// soft round glow used for flames and lantern glass halos
export function softDotTexture() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 64;
  const g = cv.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,230,170,1)'); gr.addColorStop(0.25, 'rgba(255,170,70,0.55)'); gr.addColorStop(1, 'rgba(255,120,30,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// a battery-powered emergency exit sign face
export function exitSignTexture() {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96;
  const g = cv.getContext('2d');
  g.fillStyle = '#07140a'; g.fillRect(0, 0, 256, 96);
  g.strokeStyle = '#6dff8c'; g.lineWidth = 4; g.strokeRect(6, 6, 244, 84);
  g.fillStyle = '#7dff98'; g.font = 'bold 62px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXIT', 128, 52);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
