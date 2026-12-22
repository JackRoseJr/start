
/* ================= THE LEDGER: every door, a random door, photos and the way out ================= */
const LEDPARTS = /*PARTS*/[];
const LED = { q: '', part: -1 };
function ledgerDraw() {
  const box = $('ledList'); box.innerHTML = ''; const q = LED.q.trim().toLowerCase(), seen = [...visited].filter(v => v && v !== 500).length; $('ledCount').textContent = `${seen} of ${BUILT.size - 1} opened`;
  LEDPARTS.forEach(([name, ns]) => { const L = ns.filter(n => !q || DATA.names[n - 1].toLowerCase().includes(q) || String(n) === q || name.toLowerCase().includes(q)); if (!L.length) return; const h = document.createElement('h3'); h.textContent = name; const c = document.createElement('small'); c.textContent = ` ${ns.filter(n => visited.has(n)).length} of ${ns.length}`; h.append(c); const g = document.createElement('div'); g.className = 'ledg'; for (const n of L) { const b = document.createElement('button'); b.type = 'button'; b.className = visited.has(n) ? 'seen' : ''; b.innerHTML = `<i>${n}</i>`; b.append(DATA.names[n - 1]); b.onclick = () => openDoor(n); g.append(b); } box.append(h, g); });
}
async function openDoor(n) { show('ledger', false); show('pause', false); if (!started) { audioInit(); started = true; show('title', false); document.body.classList.add('playing'); if (save.stage === 'house') save.stage = 'hall'; } paused = false; if (AU.ctx) AU.out.gain.setTargetAtTime(settings.vol, AU.ctx.currentTime, 0.1); if (!IS_TOUCH) lockPointer(); enterSpace(n); }
function openLedger() { LED.q = ''; $('ledQ').value = ''; ledgerDraw(); show('ledger', true); $('ledQ').focus({ preventScroll: true }); }
const anyDoor = () => { const L = [...BUILT].filter(n => n !== 500 && !visited.has(n)), P = L.length ? L : [...BUILT].filter(n => n !== 500); return P[Math.floor(Math.random() * P.length)]; };
$('ledQ').oninput = e => { LED.q = e.target.value; ledgerDraw(); };
$('tLedger').onclick = $('pLedger').onclick = openLedger; $('tAny').onclick = $('pAny').onclick = () => openDoor(anyDoor());
$('tLeave').onclick = $('pLeave').onclick = () => { persist(); Library.leave(); };
$('pPhoto').onclick = () => { composer.render(0.001); const c = renderer.domElement, k = document.createElement('canvas'); k.width = c.width; k.height = c.height; k.getContext('2d').drawImage(c, 0, 0); Library.save(k, 'Steeped'); };
/* the title screen looks into a different room every little while */
let showT = 0, showN = 0; const SHOW = [24, 17, 126, 326, 2, 10, 15, 494, 1, 3];
async function titleRoom() { if (started || transitioning) return; const n = SHOW.filter(k => SCENES['s' + k])[showN++ % SHOW.length] || anyDoor(); await loadScene('s' + n, { fadeIn: 2 }); visited.delete(n); for (const v of save.visited || []) visited.add(v); $('tWhere').textContent = 'Door ' + n + ', ' + DATA.names[n - 1]; }
setInterval(() => { if (!started && !document.hidden && $('title').classList.contains('on') && !document.querySelector('#ledger.on,#settings.on,#help.on') && (showT += 1) >= 16) { showT = 0; titleRoom().catch(() => {}); } }, 1000);
