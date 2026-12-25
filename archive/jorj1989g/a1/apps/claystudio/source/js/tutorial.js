// 5-step first-run guide with a pointing hand. Ends with a finished 3-second movie.
import { THREE } from './three-loader.js';
import { $, closeSheet } from './ui.js';
import animate from './animate.js';

let active = null;

let stepNo = 0;
function bubble(html, onSkip) {
  const b = $('#bubble');
  b.innerHTML = (onSkip ? `<span class="step">Step ${stepNo + 1} of 5</span>` : '') + `<div>${html}</div>`;
  if (onSkip) {
    const s = document.createElement('button'); s.className = 'btn small skip'; s.innerHTML = '<i>⏭️</i><b>Skip</b>';
    s.onclick = onSkip; b.appendChild(s);
  }
  b.classList.remove('hidden');
}
function handAt(x, y, dragging) {
  const h = $('#hand');
  const down = y > window.innerHeight * 0.55;
  h.textContent = down ? '👇' : '👆';
  h.style.left = (x - 22) + 'px';
  h.style.top = (down ? y - 70 : y + 6) + 'px';
  h.classList.toggle('drag', !!dragging);
  h.classList.remove('hidden');
}
function handOn(el) {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  if (!r.width) return false;
  handAt(r.left + r.width / 2, r.top + r.height / 2);
  return true;
}

export function startTutorial(app) {
  if (active) active.stop();
  const t = { step: 0, timer: 0, offs: [] };
  active = t;
  const on = (ev, f) => { app.on(ev, f); t.offs.push(() => app.off(ev, f)); };
  const end = (done) => {
    clearInterval(t.timer); t.offs.forEach((f) => f());
    $('#hand').classList.add('hidden'); $('#bubble').classList.add('hidden');
    localStorage.setItem('clay-tutorial-done', '1');
    active = null;
  };
  t.stop = () => end(false);
  const skip = () => end(false);

  const steps = [
    () => { // 1. add a friend
      bubble('Let\'s make a movie! 🎬<br>Tap <b>➕ Add</b> and pick a friend.', skip);
      t.track = () => {
        if (!$('#sheet').classList.contains('hidden')) {
          const dog = [...document.querySelectorAll('#sheetBody .tile')].find((x) => x.textContent.includes('Dog'));
          if (dog) { dog.scrollIntoView({ block: 'center' }); handOn(dog); }
        } else handOn(document.querySelector('#tools [data-id="add"]'));
      };
      on('added', () => next());
    },
    () => { // 2. snap
      bubble('Great! Now tap the big red <b>📷 Snap</b> button.', skip);
      t.track = () => handOn($('#snap'));
      on('snap', (f) => { t.firstFrame = f.id; next(); });
    },
    () => { // 3. drag
      const g = [...app.actors.values()].pop();
      const start = g ? g.position.clone() : new THREE.Vector3();
      bubble('Drag your friend to a new spot. ✋', skip);
      document.querySelector('#tools [data-id="move"]')?.click();
      t.track = () => {
        if (!g) return;
        const p = g.position.clone(); p.y += 0.4; p.project(app.stage.camera);
        const r = app.stage.canvas.getBoundingClientRect();
        handAt(r.left + (p.x + 1) / 2 * r.width, r.top + (1 - p.y) / 2 * r.height, true);
        $('#hand').textContent = '👆'; $('#hand').style.top = (r.top + (1 - p.y) / 2 * r.height) + 'px';
      };
      let far = false;
      on('moved', (a) => { if (a.position.distanceTo(start) > 1.2) far = true; });
      on('change', () => { if (far) next(); });
    },
    () => { // 4. snap again
      bubble('Snap again! 📷', skip);
      t.track = () => handOn($('#snap'));
      on('snap', () => next());
    },
    () => { // 5. magic
      const i = app.project.frames.findIndex((f) => f.id === t.firstFrame);
      if (i >= 0) animate.selectFrame(i);
      bubble('Now tap <b>✨ Magic</b> to fill in the moves!', skip);
      app.magicCount = Math.max(3, 36 - app.project.frames.length);
      const btn = document.querySelector('#tools [data-id="magic"]');
      t.track = () => { if (btn) { btn.scrollIntoView({ inline: 'center', block: 'nearest' }); handOn(btn); } };
      on('magic', async () => {
        clearInterval(t.timer); t.offs.forEach((f) => f()); t.offs = [];
        $('#hand').classList.add('hidden');
        bubble('Watch your movie! 🍿');
        await animate.previewPlay();
        bubble('🎉 You made a movie! 🎉<br>Try <b>🖐️ Make</b>, <b>🏞️ Set</b> and <b>🎁 Share</b> too.');
        const ok = document.createElement('button'); ok.className = 'btn big'; ok.innerHTML = '<i>👍</i><b>Yay!</b>';
        ok.onclick = () => end(true); $('#bubble').appendChild(ok);
      });
    },
  ];
  function next() {
    t.offs.forEach((f) => f()); t.offs = [];
    t.step++; stepNo = t.step;
    if (t.step >= steps.length) return end(true);
    steps[t.step]();
  }
  closeSheet(); stepNo = 0;
  app.setMode('animate').then(() => {
    steps[0]();
    t.timer = setInterval(() => t.track && t.track(), 250);
  });
}
