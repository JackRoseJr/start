'use strict';
/* Things drawn for the post office: the date stamp's mark, engraved stamps, and rows where you circle an answer. */
let pmN = 0;
/* A postmark: place name round the ring, number across the middle, bars running off to cancel the stamp. */
function postmark(name, n, bars = true) {
  const id = 'pm' + (++pmN), up = String(name || '').toUpperCase().replace(/[,.].*$/, ''), long = up.length > 15;
  return `<svg viewBox="0 0 200 100" aria-hidden="true"><defs><path id="${id}" d="M14.500 56a36 36 0 1 1 71 0"/></defs><g fill="none" stroke="currentColor"><circle cx="50" cy="50" r="46" stroke-width="3"/><circle cx="50" cy="50" r="28" stroke-width="2"/>${bars ? [0, 1, 2, 3, 4].map(i => `<path stroke-width="3" d="M${98 - Math.abs(i - 2) * 2} ${24 + i * 13}c8-9 16-9 24 0s16 9 24 0 16-9 24 0 16 9 24 0"/>`).join('') : ''}<path stroke-width="2" d="M25 39h50M25 61h50"/></g><g fill="currentColor" font-family="'Hammersmith One',sans-serif" text-anchor="middle"><text font-size="${long ? 11 : 13}"><textPath href="#${id}" startOffset="50%"${long ? ' textLength="104" lengthAdjust="spacingAndGlyphs"' : ''}>${esc(up)}</textPath></text><text x="50" y="57" font-size="21">${n}</text><text x="50" y="89" font-size="10">FARM</text></g></svg>`;
}
/* The mark a timed hit leaves behind: crisp, smudged, or hardly there. */
function strike(x, y, g) { if (Bot) return; const e = el('div', 'strike g' + g, postmark(W.lv ? W.lv.name : 'Fennwick', W.lv && W.lv.stamp || '1')); e.style.left = x + 'px'; e.style.top = y + 'px'; $('#fx').append(e); setTimeout(() => e.remove(), 760); }

/* Every boss has its portrait engraved on a stamp: the model is drawn once, then cut into lines of ink. */
const stampArt = {};
function stampOf(id, v, ink = [194, 31, 46]) {
  const key = id + JSON.stringify(v || 0); if (stampArt[key]) return stampArt[key]; if (!R3 || Bot) return '';
  const w = 138, h = 168, k = 2, s = new T3.Scene(), m = model(id, v), b = new T3.Box3(); m.userData.bl = 0; pose(m, .4); m.rotation.y = .38; m.updateMatrixWorld(true); b.setFromObject(m);
  const sz = b.getSize(new T3.Vector3()), c = b.getCenter(new T3.Vector3()), folk = CASTM[id] && sz.y < 2.6, hh = folk ? .62 : Math.max(sz.y, sz.x * h / w) * .56, cy = folk ? Math.min(b.max.y - .52, 1.2) : c.y, cam = new T3.OrthographicCamera(-hh * w / h, hh * w / h, hh, -hh, .1, 60);
  cam.position.set(c.x, cy + 1.2, 20); cam.lookAt(c.x, cy, c.z); s.add(new T3.HemisphereLight(0xffffff, 0x777777, .5)); const l = new T3.DirectionalLight(0xffffff, 2.2); l.position.set(-3, 4, 4); s.add(l, m); s.environment = Env.of(FACELIT); Lite.use(null); FXU.uFogY.value.set(-9, 5); FXU.uCl.value = 0; FXU.uRim.value.setRGB(.6, .6, .6);
  const rt = new T3.WebGLRenderTarget(w * k, h * k, { encoding: T3.sRGBEncoding }), oc = new T3.Color(), oa = R3.getClearAlpha(); R3.getClearColor(oc); R3.setClearColor(0x000000, 0); R3.setRenderTarget(rt); R3.clear(); R3.render(s, cam); const px = new Uint8Array(w * k * h * k * 4); R3.readRenderTargetPixels(rt, 0, 0, w * k, h * k, px); R3.setRenderTarget(null); R3.setClearColor(oc, oa); rt.dispose();
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'), im = x.createImageData(w, h), D0 = im.data, M = 13;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let L = 0, A = 0; for (let q = 0; q < k * k; q++) { const o = (((h - 1 - j) * k + (q >> 1)) * w * k + i * k + (q & 1)) * 4; if (px[o + 3]) { A++; L += (px[o] * .3 + px[o + 1] * .59 + px[o + 2] * .11) / 255; } } A /= k * k; L = A ? L / (A * k * k) : 1;
    let ink1 = 0; const fr = i >= M && j >= M && i < w - M && j < h - M; if (fr) { const edge = Math.min(i - M, j - M, w - M - 1 - i, h - M - 1 - j); if (edge < 3) ink1 = 1; else if (edge > 5) { const dk = A > .5 ? clamp(1.08 - L * 1.12, .04, 1) : .34, y = (j + 2.4 * Math.sin(i * .07 + j * .02)) / 4.2, t = Math.abs(y - Math.floor(y) - .5) * 2, y2 = (i + j * .9) / 4.6, t2 = Math.abs(y2 - Math.floor(y2) - .5) * 2; ink1 = clamp((dk * 1.15 - t) * 4 + .5, 0, 1); if (dk > .62) ink1 = Math.max(ink1, clamp(((dk - .62) * 2.1 - t2) * 4 + .5, 0, 1)); if (A > .08 && A < .92) ink1 = 1; } }
    const o = (j * w + i) * 4; for (let q = 0; q < 3; q++) D0[o + q] = Math.round(lerp(255, ink[q], ink1)); D0[o + 3] = 255;
  } x.putImageData(im, 0, 0); return stampArt[key] = cv.toDataURL();
}

/* Settings are rows on a form: circle one. Shared by the title and the bag. */
const SETTINGS = [['music', 'Music', ['Off', 'Soft', 'Full']], ['sfx', 'Sounds', ['Off', 'Soft', 'Full']], ['pace', 'Length of a day', ['Long', 'Normal', 'Short']], ['timing', 'Timed hits', ['Relaxed', 'Normal', 'Strict']], ['text', 'Text speed', ['Slow', 'Normal', 'Instant']], ['zoom', 'Camera', ['Far', 'Normal', 'Close']], ['bright', 'Brightness', ['Darker', 'Normal', 'Brighter']], ['wx', 'Weather', ['Off', 'Gentle', 'Full']], ['pic', 'Picture', ['Fast', 'Automatic', 'Finest']]];
// The View key on a phone steps the camera without a trip to the settings.
addEventListener('phone:view', () => { Opt.zoom = Opt.zoom < 1 ? 1 : Opt.zoom > 1 ? .8 : 1.2; saveOpt(); Cam.fit(); });
function settingRows(into) {
  const g = el('div'), rows = SETTINGS.map(([k, n, v]) => {
    const vals = k === 'zoom' ? [.8, 1, 1.2] : [0, 1, 2], r = el('div', 'opt'), box = el('div'), bs = v.map((t, i) => { const b = el('button', '', t); b.onclick = e => { e.stopPropagation(); set(i); }; box.append(b); return b; }), at = () => Math.max(0, vals.indexOf(Opt[k])), mark = () => bs.forEach((b, i) => { b.classList.toggle('yes', i === at()); b.setAttribute('aria-pressed', i === at()); });
    const set = i => { Opt[k] = vals[i]; mark(); saveOpt(); Snd.levels(); Snd.play('tick'); if (k === 'pic') setPicture([1, isTouch ? 2 : 3, 3][Opt.pic]); if (k === 'zoom') Cam.fit(); if (k === 'wx' || k === 'pic') Wx.refresh(); };
    r.setAttribute('role', 'group'); r.setAttribute('aria-label', n); r.append(el('span', '', n), box); r.onclick = () => set((at() + 1) % 3); mark(); g.append(r); return r; });
  into.append(g); return rows;
}
const KEYS = '<div class="keys"><b>Move</b><span>Arrow keys, WASD, the stick or a controller</span><b>Use what you are holding</b><span>Space, Z, click, or the A button. Hold to keep going</span><b>Talk, pick, open, go in</b><span>E, X, Enter, or the B button</span><b>Choose from your belt</b><span>1 to 0, the mouse wheel, Q and R, or LB and RB</span><b>Eat what you are holding</b><span>F</span><b>Jump</b><span>Shift, J, or a trigger</span><b>Open the bag</b><span>M, Tab, or the Y button</span><b>Pause</b><span>Escape, P, or Start</span></div>';
