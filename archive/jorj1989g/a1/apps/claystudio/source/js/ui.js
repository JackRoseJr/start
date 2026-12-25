// Tiny UI kit: every control is a big picture + one word.
export const $ = (s) => document.querySelector(s);

export const PALETTE = [
  '#e8413a', '#ff7b54', '#f5a623', '#f5cd3a', '#fff176', '#c5e86c', '#5bb04a', '#2f7a3a',
  '#5fd4c4', '#8cc8f0', '#3a7bd5', '#2c3e8f', '#8a5bc4', '#d18ce8', '#f29bb5', '#ff5fa2',
  '#f2c59b', '#c68a5d', '#8d5a3b', '#5a3a26', '#ffffff', '#c8c8c8', '#6d6d6d', '#222222',
];

export function btn(icon, word, onClick, opts = {}) {
  const b = document.createElement('button');
  b.className = 'btn' + (opts.cls ? ' ' + opts.cls : '') + (opts.on ? ' on' : '') + (/^(Delete|Remove)$/.test(word) ? ' danger' : '');
  b.innerHTML = `<i>${icon}</i><b>${word}</b>` + (opts.key ? `<span class="key">${opts.key}</span>` : '');
  b.setAttribute('aria-label', word); b.title = word + (opts.key ? ` (${opts.key})` : '');
  if (opts.id) b.dataset.id = opts.id;
  b.addEventListener('click', (e) => { e.stopPropagation(); onClick && onClick(b, e); });
  return b;
}

export function fill(el, items) {
  el.innerHTML = '';
  for (const it of items) if (it) el.appendChild(it);
  if (el.classList.contains('row')) requestAnimationFrame(() => edges(el));
}
/** Fade the toolbar edges when there is more to scroll; let a mouse wheel scroll sideways. */
function edges(el) {
  el.classList.toggle('more-left', el.scrollLeft > 4);
  el.classList.toggle('more-right', el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
}
export function enhanceRow(el) {
  el.addEventListener('scroll', () => edges(el), { passive: true });
  el.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { el.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  new ResizeObserver(() => edges(el)).observe(el);
}
export function optLabel(text) { const d = document.createElement('span'); d.className = 'optlabel'; d.textContent = text; return d; }
export const setTools = (items) => fill($('#tools'), items);
export const setOptions = (items) => fill($('#options'), items || []);

/** Make a set of buttons behave like radio buttons. */
export function radio(buttons, onPick, current) {
  for (const b of buttons) {
    if (b.dataset.id === current) b.classList.add('on');
    b.addEventListener('click', () => { buttons.forEach((x) => x.classList.toggle('on', x === b)); onPick(b.dataset.id); });
  }
  return buttons;
}

export function swatches(onPick, current) {
  return PALETTE.map((c) => {
    const s = document.createElement('button');
    s.className = 'swatch' + (c === current ? ' on' : '');
    s.style.background = c; s.setAttribute('aria-label', 'colour ' + c); s.title = 'Colour';
    s.addEventListener('click', () => { document.querySelectorAll('.swatch').forEach((x) => x.classList.toggle('on', x === s)); onPick(c); });
    return s;
  });
}

export function slider(icon, value, onChange, min = 0.05, max = 1) {
  const w = document.createElement('label'); w.className = 'slider';
  w.innerHTML = `<span>${icon}</span><input type="range" min="${min}" max="${max}" step="0.01" value="${value}"><span>${icon}</span>`;
  w.querySelector('span:last-child').style.fontSize = '40px';
  w.querySelector('span:first-child').style.fontSize = '18px';
  w.querySelector('input').addEventListener('input', (e) => onChange(parseFloat(e.target.value)));
  return w;
}

export function tile(icon, word, onClick, opts = {}) {
  const t = document.createElement('button');
  t.className = 'tile' + (opts.cls ? ' ' + opts.cls : '');
  const pic = opts.img ? `<img src="${opts.img}" alt="">` : `<i>${icon}</i>`;
  t.innerHTML = `${pic}<b>${word}</b>` + (opts.badge ? `<span class="badge">${opts.badge}</span>` : '');
  t.setAttribute('aria-label', word); t.dataset.name = word.toLowerCase();
  if (opts.bg) t.style.background = opts.bg;
  if (opts.bar) t.style.borderBottomColor = opts.bar;
  t.addEventListener('click', () => onClick(t));
  return t;
}

let sheetOnClose = null;
/** Open a sheet. opts.search adds a search box that filters the tiles. */
export function openSheet(title, nodes, onClose, opts = {}) {
  $('#sheetTitle').textContent = title;
  const body = $('#sheetBody');
  fill(body, nodes);
  body.scrollTop = 0;
  const old = document.querySelector('.sheet-tools'); if (old) old.remove();
  if (opts.search) {
    const bar = document.createElement('div'); bar.className = 'sheet-tools';
    const q = document.createElement('input'); q.className = 'search'; q.type = 'search'; q.placeholder = 'Find…'; q.setAttribute('aria-label', 'Find');
    const empty = document.createElement('div'); empty.className = 'empty hidden'; empty.innerHTML = '<i>🤷</i>Nothing with that name. Try another word!';
    body.appendChild(empty);
    q.addEventListener('input', () => {
      const w = q.value.trim().toLowerCase(); let shown = 0;
      body.querySelectorAll('.tile').forEach((t) => { const ok = !w || (t.dataset.name || '').includes(w); t.classList.toggle('hidden', !ok); if (ok) shown++; });
      body.querySelectorAll('.grid').forEach((g) => {
        const any = [...g.children].some((c) => !c.classList.contains('hidden'));
        g.classList.toggle('hidden', !any);
        const lab = g.previousElementSibling; if (lab && lab.classList.contains('sheet-label')) lab.classList.toggle('hidden', !any);
      });
      empty.classList.toggle('hidden', shown > 0);
    });
    bar.appendChild(q);
    body.parentNode.insertBefore(bar, body);
  }
  $('#sheet').classList.remove('hidden');
  sheetOnClose = onClose || null;
}
/** A row of buttons that jump to the matching section label in the sheet. */
export function jumpChips(names) {
  const d = document.createElement('div'); d.className = 'chips';
  for (const [text, labelText] of names) {
    const c = document.createElement('button'); c.className = 'chipbtn'; c.textContent = text;
    c.onclick = () => { const l = [...document.querySelectorAll('#sheetBody .sheet-label')].find((x) => x.textContent === labelText); if (l) l.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    d.appendChild(c);
  }
  return d;
}
export function closeSheet() {
  const old = document.querySelector('.sheet-tools'); if (old) old.remove();
  $('#sheet').classList.add('hidden');
  const f = sheetOnClose; sheetOnClose = null; f && f();
}
export function label(text) { const d = document.createElement('div'); d.className = 'sheet-label'; d.textContent = text; return d; }
export function grid(items) { const d = document.createElement('div'); d.className = 'grid'; fill(d, items); return d; }
export function rowOf(items) { const d = document.createElement('div'); d.className = 'sheet-row'; fill(d, items); return d; }

let toastT = 0;
/** A banner at the top. progress (0..1) shows a bar along the bottom. Tap it to hide it. */
export function toast(msg, ms = 2200, progress) {
  const t = $('#toast');
  if (!t.dataset.bound) { t.dataset.bound = 1; t.addEventListener('click', () => t.classList.add('hidden')); t.setAttribute('role', 'status'); }
  t.textContent = msg;
  if (progress !== undefined) { const b = document.createElement('div'); b.className = 'bar'; b.style.width = Math.round(progress * 100) + '%'; t.appendChild(b); }
  t.classList.remove('hidden');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.add('hidden'), ms);
}
/** Small buzz on phones that can (snap, delete). */
export function buzz(ms = 15) { try { if (navigator.vibrate && localStorage.getItem('clay-buzz') !== '0') navigator.vibrate(ms); } catch (e) { /* fine */ } }
/** Cover the screen with a "working" card while something slow happens. */
export function busy(text) { $('#busyText').textContent = text || 'Working…'; $('#busy').classList.toggle('hidden', text === false); }

/** Save a blob: share sheet on phones when possible, otherwise a download. */
export async function saveBlob(blob, name) {
  try {
    const file = new File([blob], name, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return true; }
  } catch (e) { if (e && e.name === 'AbortError') return false; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  return true;
}

export function pickFile(accept) {
  return new Promise((res) => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = accept;
    i.onchange = () => res(i.files && i.files[0] || null);
    i.click();
  });
}
