// Flight instruments: heading tape marked with the real peaks around you,
// readouts, map, place labels and the message band.
import * as THREE from 'three';
import { heightAt } from './terrain.js';

const $ = (id) => document.getElementById(id);

export class Hud {
  constructor(world, origin) {
    this.world = world; this.o = origin;
    this.tape = $('tape'); this.tctx = this.tape.getContext('2d');
    this.mini = $('mini'); this.mctx = this.mini.getContext('2d');
    this.mapImg = new Image(); this.mapImg.src = 'data/minimap.jpg';
    this.showMap = true; this.showLabels = true;
    // peaks with a name and a height for the tape; towns for labels
    this.peaks = world.peaks.filter(p => p.k === 'peak' && p.n).map(p => ({ ...p, ele: p.ele ? +p.ele : Math.round(p.h) }));
    this.labelEls = [];
    const box = $('labels');
    const add = (n, sub, x, y, z, kind, range) => {
      const el = document.createElement('div'); el.className = 'lbl ' + kind;
      el.textContent = n;
      if (sub) { const em = document.createElement('em'); em.textContent = ' ' + sub; el.appendChild(em); }
      box.appendChild(el);
      this.labelEls.push({ el, p: new THREE.Vector3(x, y, z), range, vis: false, occ: false });
    };
    for (const p of world.places) {
      const big = p.k === 'city' || p.k === 'quarter' || p.k === 'suburb' || p.k === 'hamlet';
      add(p.n, '', p.x, heightAt(p.x, p.z) + (big ? 60 : 25), p.z, p.k === 'city' ? 'town' : '', p.k === 'city' ? 40000 : (big ? 9000 : 2500));
    }
    for (const p of this.peaks) add(p.n, p.ele ? p.ele + ' m' : '', p.x, p.h + 15, p.z, 'peak', 16000);
    for (const p of world.peaks) if (p.k === 'lighthouse') add(p.n ? 'Lighthouse ' + p.n : 'Lighthouse', '', p.x, heightAt(p.x, p.z) + 20, p.z, '', 6000);
    this.frame = 0; this.v = new THREE.Vector3();
    this.bandUntil = 0; this.bandKey = '';
  }
  latlon(x, z) { return { lat: this.o.lat - z / this.o.my, lon: this.o.lon + x / this.o.mx }; }
  nearestPlace(x, z) {
    let best = null, bd = 1e9;
    for (const p of this.world.places) { const d = Math.hypot(p.x - x, p.z - z); if (d < bd) { bd = d; best = p; } }
    if (!best) return 'Nuuk fjord';
    if (bd < 900) return 'Over ' + best.n;
    const brg = (Math.atan2(x - best.x, -(z - best.z)) * 180 / Math.PI + 360) % 360;
    const dir = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'][Math.round(brg / 45) % 8];
    return `${(bd / 1000).toFixed(bd < 9500 ? 1 : 0)} km ${dir} of ${best.n}`;
  }
  band(text, kind = 'info', sub = '', ms = 0, key = text) {
    const b = $('band');
    if (!text) { if (this.bandKey && performance.now() > this.bandUntil) { b.className = ''; b.textContent = ''; this.bandKey = ''; } return; }
    if (this.bandKey === key && b.classList.contains('show')) { if (ms) this.bandUntil = performance.now() + ms; return; }
    b.textContent = text;
    if (sub) { const s = document.createElement('small'); s.textContent = sub; b.appendChild(s); }
    b.className = 'show ' + kind; this.bandKey = key; this.bandUntil = performance.now() + ms;
  }
  update(d, cam, camYawDeg, info) {
    this.frame++;
    // readouts
    $('r-agl').textContent = Math.max(0, d.agl).toFixed(d.agl < 10 ? 1 : 0);
    $('r-msl').textContent = d.pos.y.toFixed(0);
    $('r-vs').textContent = (d.vel.y >= 0 ? '+' : '') + d.vel.y.toFixed(1);
    $('r-spd').textContent = (Math.hypot(d.vel.x, d.vel.z) * 3.6).toFixed(0);
    $('r-wind').textContent = Math.hypot(d.wind.x, d.wind.z).toFixed(0);
    const home = Math.hypot(d.pos.x - d.home.x, d.pos.z - d.home.z);
    $('r-dist').textContent = home < 1000 ? home.toFixed(0) : (home / 1000).toFixed(1) + ' k';
    const b = d.battery;
    $('r-bat').textContent = (b * 100).toFixed(0);
    $('r-volt').textContent = d.voltage.toFixed(1);
    $('r-temp').textContent = d.temp.toFixed(0);
    const f = $('r-batfill'); f.style.width = (b * 100).toFixed(1) + '%';
    f.className = 'bat-fill' + (b < 0.15 ? ' crit' : b < 0.3 ? ' low' : '');
    if (this.frame % 10 === 0) {
      const ll = this.latlon(d.pos.x, d.pos.z);
      $('w-coord').textContent = `${ll.lat.toFixed(4)}° N  ${(-ll.lon).toFixed(4)}° W`;
      $('w-place').textContent = this.nearestPlace(d.pos.x, d.pos.z);
    }
    this.drawTape(d, camYawDeg);
    if (this.showMap && this.frame % 3 === 0) this.drawMap(d);
    if (this.showLabels) this.placeLabels(cam);
  }
  drawTape(d, hdg) {
    const c = this.tape, dpr = Math.min(devicePixelRatio || 1, 3);
    const W = c.clientWidth, H = c.clientHeight;
    if (c.width !== Math.round(W * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    const x = this.tctx; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
    const span = 90, ppd = W / span, cx = W / 2;
    const ink = 'rgba(13,21,26,.85)';
    x.font = '600 13px "Barlow Condensed", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'top';
    x.lineWidth = 1.5;
    const sh = (fn) => { x.save(); x.strokeStyle = ink; x.fillStyle = ink; x.translate(0, 1); fn(true); x.restore(); fn(false); };
    // peak marks: real bearings from the drone, stronger when nearer
    const marks = [];
    for (const p of this.peaks) {
      const dx = p.x - d.pos.x, dz = p.z - d.pos.z, dist = Math.hypot(dx, dz);
      if (dist < 150 || dist > 22000) continue;
      const brg = (Math.atan2(dx, -dz) * 180 / Math.PI + 360) % 360;
      let rel = ((brg - hdg + 540) % 360) - 180;
      if (Math.abs(rel) > span / 2 - 2) continue;
      marks.push({ p, rel, dist, el: (Math.atan2(p.ele - d.pos.y, dist) * 180 / Math.PI) });
    }
    marks.sort((a, b) => a.dist - b.dist);
    const used = [];
    sh((shadow) => {
      x.strokeStyle = shadow ? ink : '#f6f5ef'; x.fillStyle = x.strokeStyle;
      for (let deg = Math.ceil((hdg - span / 2) / 5) * 5; deg <= hdg + span / 2; deg += 5) {
        const px = cx + (deg - hdg) * ppd, n = ((deg % 360) + 360) % 360;
        const major = n % 30 === 0;
        x.beginPath(); x.moveTo(px, 0); x.lineTo(px, major ? 10 : 5); x.stroke();
        if (major) { const lab = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' }[n] ?? String(n / 10).padStart(2, '0'); x.fillText(lab, px, 12); }
      }
      // centre index
      x.beginPath(); x.moveTo(cx - 6, H - 2); x.lineTo(cx, H - 10); x.lineTo(cx + 6, H - 2); x.stroke();
    });
    // peaks (signature): a tick down from the tape, with name and height, dimmer with distance
    x.textBaseline = 'top';
    for (const m of marks) {
      const px = cx + m.rel * ppd;
      if (used.some(u => Math.abs(u - px) < 70)) continue;
      used.push(px);
      const a = Math.max(0.35, 1 - m.dist / 22000);
      const label = m.p.n + ' ' + m.p.ele;
      x.globalAlpha = a;
      x.fillStyle = ink; x.fillRect(px - 0.5, 27, 2.5, 9);
      x.fillStyle = m.el > 0 ? '#e9a23b' : '#f6f5ef';
      x.fillRect(px - 1, 26, 2, 9);
      x.font = '500 12px "Barlow Condensed", sans-serif';
      x.fillStyle = ink; x.fillText(label, px, 39);
      x.fillStyle = m.el > 0 ? '#e9a23b' : '#f6f5ef'; x.fillText(label, px, 38);
      x.globalAlpha = 1;
    }
    // numeric heading
    x.font = '600 15px "Barlow Condensed", sans-serif';
    x.fillStyle = ink; x.fillText(String(Math.round(hdg) % 360).padStart(3, '0') + '°', cx, 25);
    x.fillStyle = '#f6f5ef'; x.fillText(String(Math.round(hdg) % 360).padStart(3, '0') + '°', cx, 24);
  }
  drawMap(d) {
    const c = this.mini, x = this.mctx, S = c.width;
    if (!this.mapImg.complete) return;
    const L = this.world.size, iw = this.mapImg.naturalWidth;
    const view = 6000; // metres across
    const px = (d.pos.x + L / 2) / L * iw, pz = (d.pos.z + L / 2) / L * iw, vw = view / L * iw;
    x.fillStyle = '#183e5c'; x.fillRect(0, 0, S, S);
    x.drawImage(this.mapImg, px - vw / 2, pz - vw / 2, vw, vw, 0, 0, S, S);
    const toS = (wx, wz) => [(wx - d.pos.x) / view * S + S / 2, (wz - d.pos.z) / view * S + S / 2];
    // home
    const [hx, hz] = toS(d.home.x, d.home.z);
    x.strokeStyle = '#17232b'; x.lineWidth = 2; x.fillStyle = '#f6f5ef';
    x.beginPath(); x.arc(hx, hz, 6, 0, 7); x.fill(); x.stroke();
    x.fillStyle = '#17232b'; x.font = '700 9px "Barlow Condensed",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('H', hx, hz + 0.5);
    // drone arrow
    const h = d.heading() * Math.PI / 180;
    x.save(); x.translate(S / 2, S / 2); x.rotate(h);
    x.beginPath(); x.moveTo(0, -11); x.lineTo(7, 8); x.lineTo(0, 4); x.lineTo(-7, 8); x.closePath();
    x.fillStyle = '#d63a23'; x.fill(); x.strokeStyle = '#f6f5ef'; x.lineWidth = 1.5; x.stroke();
    x.restore();
    // scale: 1 km
    x.fillStyle = '#f6f5ef'; x.fillRect(8, S - 12, S / view * 1000, 2);
    x.font = '600 11px "Barlow Condensed",sans-serif'; x.textAlign = 'left'; x.textBaseline = 'bottom'; x.fillText('1 km', 8, S - 15);
  }
  placeLabels(cam) {
    const W = innerWidth, H = innerHeight;
    const recheck = this.frame % 12 === 0;
    for (const L of this.labelEls) {
      const dist = L.p.distanceTo(cam.position);
      let show = dist < L.range && dist > 40;
      if (show) {
        this.v.copy(L.p).project(cam);
        show = this.v.z < 1 && Math.abs(this.v.x) < 1.1 && Math.abs(this.v.y) < 1.1;
      }
      if (show && recheck) L.occ = this.occluded(cam.position, L.p);
      show = show && !L.occ;
      if (show) {
        L.el.style.left = ((this.v.x * 0.5 + 0.5) * W).toFixed(1) + 'px';
        L.el.style.top = ((-this.v.y * 0.5 + 0.5) * H).toFixed(1) + 'px';
        L.el.style.opacity = Math.min(1, (L.range - dist) / (L.range * 0.25)).toFixed(2);
      }
      if (show !== L.vis) { L.el.style.display = show ? 'block' : 'none'; L.vis = show; }
    }
  }
  occluded(a, b) {
    for (let i = 1; i < 24; i++) {
      const t = i / 24, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t, z = a.z + (b.z - a.z) * t;
      if (heightAt(x, z) > y + 2) return true;
    }
    return false;
  }
  setLabels(on) { this.showLabels = on; if (!on) for (const L of this.labelEls) { L.el.style.display = 'none'; L.vis = false; } }
}
