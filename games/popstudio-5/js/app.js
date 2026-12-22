/* PopFold kiosk app: library, reader flow, grown-ups panel. */
"use strict";
(function () {
  const PF = window.PF, $ = id => document.getElementById(id);
  const TABS = [["all", "All"], ["rhyme", "Rhymes"], ["tale", "Fairy tales"], ["fun", "Fun"], ["scary", "Spooky"], ["learn", "Learn"]];
  let index = null, tab = "all", cur = null, curInfo = null, engine, last = 0, watchTimer = 0, spoken = -1;

  async function boot() {
    try { index = await (await fetch("data/index.json")).json(); }
    catch (e) { $("grid").textContent = "Books are not exported yet. Run: python tools/export_web.py"; return; }
    buildTabs(); buildGrid();
    engine = new PF.Engine($("stage"));
    engine.onChange(onChange);
    $("stage").addEventListener("pointerdown", ev => {
      PF.audio.unlock();
            engine.click(ev.clientX, ev.clientY);
    });
    $("btnHome").onclick = home;
    $("btnNext").onclick = () => { PF.audio.unlock(); const s = engine.get(); if (s.mode === "cover") engine.open(); else if (s.idx < s.n - 1) engine.go(s.idx + 1); else home(); };
    $("btnPrev").onclick = () => { const s = engine.get(); if (s.idx > 0) engine.go(s.idx - 1); };
    $("btnRead").onclick = () => { PF.prefs.read = !PF.prefs.read; PF.savePrefs(); if (!PF.prefs.read) PF.audio.stopSpeech(); else speak(true); sync(); };
    $("btnMusic").onclick = () => { PF.prefs.music = !PF.prefs.music; PF.savePrefs(); PF.audio.unlock(); if (PF.prefs.music) startMusic(); else PF.audio.stopMusic(); sync(); };
    holdGear($("gearLib")); holdGear($("gearReader"));
    $("btnClose").onclick = () => $("panel").classList.add("hidden");
    $("btnFull").onclick = openFull;
    bindPanel(); sync();
    document.addEventListener("keydown", ev => {
      if (ev.key === "ArrowRight") $("btnNext").click(); else if (ev.key === "ArrowLeft") $("btnPrev").click();
      else if (ev.key === " " && cur) { ev.preventDefault(); engine.autoTrigger(); }
    });
    requestAnimationFrame(loop);
    const q = new URLSearchParams(location.search).get("book");
    if (q) { const b = index.books.find(x => String(x.n) === q || x.id === q); if (b) openBook(b); }
  }
  function buildTabs() {
    const t = $("tabs"); t.innerHTML = "";
    TABS.forEach(([k, label]) => {
      const b = document.createElement("button"); b.textContent = label; b.className = "tab" + (k === tab ? " on" : "");
      b.onclick = () => { tab = k; buildTabs(); buildGrid(); }; t.appendChild(b);
    });
  }
  function buildGrid() {
    const g = $("grid"); g.innerHTML = "";
    index.books.filter(b => tab === "all" || b.cat === tab).forEach(b => {
      const d = document.createElement("button"); d.className = "card"; d.style.setProperty("--c", b.color);
      d.innerHTML = `<span class="cv"><img loading="lazy" alt="" src="assets/${b.cover}"></span><span class="t">${b.title.replace(/</g, "&lt;")}</span>`;
      d.onclick = () => { PF.audio.unlock(); openBook(b); };
      g.appendChild(d);
    });
  }
  async function openBook(b) {
    let book; try { [book] = await Promise.all([fetch(`data/books/${b.id}.json`).then(r => r.json()), PF.pack(b.id)]); } catch (e) { alert("This book needs the internet the first time it opens. Check the connection and try again."); return; }
    cur = book; spoken = -1;
    $("library").classList.add("hidden"); $("reader").classList.remove("hidden");
    await engine.load(book);
    startMusic(); sync(); onChange(engine.get());
  }
  function home() {
    PF.audio.stopSpeech(); PF.audio.stopMusic(); cur = null; clearTimeout(watchTimer);
    $("reader").classList.add("hidden"); $("library").classList.remove("hidden");
  }
  function startMusic() { if (cur && index.melodies[cur.melody]) PF.audio.startMusic(index.melodies[cur.melody]); }
  function speak(force) {
    const s = engine.get();
    if (!cur || s.mode !== "open") return;
    if (!force && spoken === s.idx) return;
    spoken = s.idx; PF.audio.stopSpeech(); PF.audio.speak(cur.pages[s.idx].text);
  }
  function onChange(s) {
    curInfo = s;
    const open = s.mode === "open";
    $("caption").classList.toggle("hidden", !open);
    if (open && cur) { $("captionText").textContent = cur.pages[s.idx].text; }
    $("btnPrev").classList.toggle("hidden", !open || s.idx === 0);
    $("btnNext").classList.toggle("pulse", s.mode === "cover" || (open && s.allDone));
    if (open) speak(false);
    if (PF.prefs.watch && cur) scheduleWatch();
  }
  function scheduleWatch() {
    clearTimeout(watchTimer);
    watchTimer = setTimeout(() => {
      if (!cur || !PF.prefs.watch) return;
      const s = engine.get();
      if (s.mode === "cover") engine.open();
      else if (s.mode === "open") { if (!engine.autoTrigger()) { if (s.idx < s.n - 1) engine.go(s.idx + 1); else home(); } }
    }, 2600);
  }
  function loop(t) {
    const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
    if (cur) { engine.update(dt); engine.draw(); }
    requestAnimationFrame(loop);
  }
  function sync() {
    $("btnRead").classList.toggle("off", !PF.prefs.read); $("btnMusic").classList.toggle("off", !PF.prefs.music);
  }
  function holdGear(btn) {
    let timer = null;
    const start = ev => { ev.preventDefault(); btn.classList.add("holding"); timer = setTimeout(() => { btn.classList.remove("holding"); openPanel(); }, 2000); };
    const stop = () => { btn.classList.remove("holding"); clearTimeout(timer); };
    btn.addEventListener("pointerdown", start);
    ["pointerup", "pointerleave", "pointercancel"].forEach(n => btn.addEventListener(n, stop));
  }
  function bindPanel() {
    const bind = (id, key, type) => {
      const el = $(id); if (type === "check") el.checked = !!PF.prefs[key]; else el.value = PF.prefs[key];
      el.onchange = el.oninput = () => {
        PF.prefs[key] = type === "check" ? el.checked : (type === "num" ? parseFloat(el.value) : el.value);
        PF.savePrefs(); PF.audio.setVolume();
        if (key === "music") { if (el.checked) startMusic(); else PF.audio.stopMusic(); }
        if (key === "watch" && el.checked && cur) scheduleWatch();
        sync();
      };
    };
    bind("optRead", "read", "check"); bind("optRate", "rate", "num"); bind("optMusic", "music", "check"); bind("optVol", "vol", "num");
    bind("optSfx", "sfx", "check"); bind("optHints", "hints", "check"); bind("optWatch", "watch", "check");
    const fill = () => {
      if (!("speechSynthesis" in window)) return;
      const sel = $("optVoice"); sel.innerHTML = "<option value=''>Default voice</option>";
      speechSynthesis.getVoices().forEach(v => { const o = document.createElement("option"); o.value = v.name; o.textContent = `${v.name} (${v.lang})`; sel.appendChild(o); });
      sel.value = PF.prefs.voice;
    };
    fill(); if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = fill;
    $("optVoice").onchange = () => { PF.prefs.voice = $("optVoice").value; PF.savePrefs(); };
  }
  function openPanel() { $("panel").classList.remove("hidden"); }
  async function openFull() {
    try {
      const r = await fetch("/api/open-full", {method: "POST"});
      if (r.ok) { $("fullHint").textContent = "Opening the full app on this computer..."; return; }
    } catch (e) { /* not running inside the desktop app */ }
    $("fullHint").textContent = "The full editor is part of the PopStudio05 desktop app for Windows. This web version has the storybooks only.";
  }
  PF.onPad = k => { if (!cur) return; const s = engine.get(); if (k === "act") { if (s.mode === "cover") engine.open(); else if (s.mode === "open" && !engine.autoTrigger()) $("btnNext").click(); } else if (k === "next") $("btnNext").click(); else if (k === "prev") $("btnPrev").click(); else home(); };
  addEventListener("keydown", e => { if (!cur || /INPUT|SELECT/.test(e.target.tagName)) return; const k = { ArrowRight: "next", ArrowLeft: "prev", " ": "act", Enter: "act", Escape: "home" }[e.key]; if (k) { e.preventDefault(); PF.audio.unlock(); PF.onPad(k); } });
  window.__book = () => engine;
  document.readyState === "complete" ? boot() : window.addEventListener("load", boot);
})();
