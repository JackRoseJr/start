// PopStudio03 Storybooks — kiosk app. Pick a book, then tap where the hand points to open the
// cover, turn each page and work every pop-up mechanic. A press-and-hold gear opens the
// grown-ups panel (and, inside the desktop app, the full PopStudio03).
import * as THREE from "three";
import { loadArt, renderCover } from "./art.js";
import { Audio } from "./audio.js";
import { Book3D } from "./book3d.js";
import { Film } from "./film.js";
import { easeOvershoot, smooth, PAGE_W as PW, PAGE_H as PH } from "./mechanics.js";

const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
const DESKTOP = params.has("desktop") || navigator.userAgent.includes("PopStudio03");
window.POPFOLD_DESKTOP = DESKTOP;
const CATS = [["all", "All"], ["rhyme", "Rhymes"], ["tale", "Fairy tales"], ["christmas", "Christmas"],
  ["fun", "Funny"], ["scary", "Spooky"], ["edu", "Learn"]];
const SFX = { slider: "tab_slide", pivot: "tab_slide", volvelle: "wheel_click", flap: "card_snap", slats: "tab_slide",
  thread: "rustle", accordion: "card_snap", pull_up: "tab_slide" };
const PROMPTS = { cover: "Open the book", turn: "Turn the page",
  mech: "Try the moving piece", close: "Close the book" };

// ---------------------------------------------------------------- settings
const DEFAULTS = { narration: true, voice: "", rate: 0.95, music: true, musicVolume: 0.45, sfx: true, hints: true,
  autoplay: false, hold: true, quality: /swiftshader|llvmpipe/i.test((() => { try { const g = document.createElement("canvas").getContext("webgl"), e = g.getExtension("WEBGL_debug_renderer_info"); return g.getParameter(e.UNMASKED_RENDERER_WEBGL); } catch { return ""; } })()) ? "fast" : "high" };
let S = { ...DEFAULTS };
try { S = { ...DEFAULTS, ...JSON.parse(localStorage.getItem("popfold.settings") || "{}") }; } catch { /* private mode */ }
const save = () => { try { localStorage.setItem("popfold.settings", JSON.stringify(S)); } catch { /* ignore */ } };

const audio = new Audio();
audio.apply({ music: S.music, musicVolume: S.musicVolume, sfx: S.sfx, narration: S.narration, voice: S.voice, rate: S.rate });
let BOOKS = [], b3 = null, R = null;   // R = current reading session

// ---------------------------------------------------------------- data
async function loadData() {
  const [books] = await Promise.all([fetch("data/books.json").then((r) => r.json()), loadArt("data/art.json"), document.fonts.load("500 40px Alegreya"), document.fonts.load("400 40px 'Abril Fatface'")]);
  BOOKS = books;
}

// ---------------------------------------------------------------- library
let cat = "all";
function buildLibrary() {
  $("#chips").innerHTML = "";
  for (const [k, label] of CATS) {
    if (k !== "all" && !BOOKS.some((b) => b.category === k)) continue;
    const c = document.createElement("button"); c.className = "chip" + (k === cat ? " on" : ""); c.textContent = label;
    c.onclick = () => { cat = k; buildLibrary(); }; $("#chips").append(c);
  }
  const q = $("#search").value.trim().toLowerCase(), grid = $("#grid");
  grid.innerHTML = "";
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) {
      const el = e.target, book = BOOKS.find((b) => b.id === el.dataset.id);
      el.querySelector(".cover").style.backgroundImage = `url(${renderCover(book, 300).toDataURL("image/jpeg", 0.85)})`;
      io.unobserve(el);
    }
  }, { rootMargin: "300px" });
  for (const b of BOOKS) {
    if (cat !== "all" && b.category !== cat) continue;
    if (q && !(b.title.toLowerCase().includes(q) || b.pages.some((p) => (p.narration || "").toLowerCase().includes(q)))) continue;
    const el = document.createElement("button"); el.className = "book"; el.dataset.id = b.id; el.setAttribute("role", "listitem");
    el.innerHTML = `<div class="cover"></div><span></span>`; el.querySelector("span").textContent = b.title;
    el.onclick = () => openBook(b.id);
    grid.append(el); io.observe(el);
  }
}
$("#search").addEventListener("input", buildLibrary);

// ---------------------------------------------------------------- reader
function show(id) { document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === id)); }

async function openBook(id) {
  const book = BOOKS.find((b) => b.id === id);
  audio.ensure(); audio.stopSpeech();
  show("reader"); $("#loading").classList.remove("hidden"); $("#theend").classList.add("hidden");
  $("#title").textContent = book.title;
  await new Promise((r) => setTimeout(r, 30));
  if (!b3 || b3.quality !== S.quality) b3 = new Book3D($("#stage"), { quality: S.quality });
  b3.resize();
  await b3.load(book);
  const N = book.pages.length, steps = [{ type: "cover" }];
  book.pages.forEach((p, i) => {
    steps.push({ type: "turn", i });
    b3.spreads[i].mechs.filter((m) => m.el.control).sort((a, c) => a.el.control[0][0] - c.el.control[0][0])
      .forEach((m) => steps.push({ type: "mech", i, m }));
  });
  steps.push({ type: "close" });
  R = { book, steps, step: 0, busy: false, cover: 0, leaves: new Array(N).fill(0), ctl: new Map(), tweens: [],
    cam: { pos: new THREE.Vector3(0.6, -0.6, 0.55), aim: new THREE.Vector3(0.1, 0, 0.02), lens: 45, fstop: 4 }, idle: 0, film: null };
  $("#progress").innerHTML = steps.map(() => "<i></i>").join("");
  audio.startMusic(book.melody || "twinkle", book.seed || 1);
  $("#loading").classList.add("hidden");
  updatePrompt();
  scheduleAuto();
}

function tween(dur, fn, done, ease = easeOvershoot) {
  R.tweens.push({ t0: performance.now(), dur: dur * 1000, fn, done, ease });
}

function hotspot(s) {
  const T = b3, N = R.book.pages.length;
  if (!s) return null;
  if (s.type === "cover") return new THREE.Vector3(0.215 * 0.8, -0.14, T.Z_TOP + 0.004);
  if (s.type === "turn") return new THREE.Vector3(PW * 0.86, -PH * 0.36, T.zRight(s.i) + 0.002);
  if (s.type === "mech") return T.mechPoint(s.i, s.m, R.leaves, R.ctl.get(s.i + "|" + s.m.id) || 0, performance.now() / 1000);
  if (s.type === "close") return new THREE.Vector3(-PW * 0.82, -PH * 0.3, T.zLeft(N - 1) + 0.004);
  return null;
}

function act() {
  if (!R || R.busy || R.film) return;
  const s = R.steps[R.step]; if (!s) return;
  R.busy = true; audio.ensure();
  const next = () => {
    R.busy = false; R.step++; markProgress(); updatePrompt(); scheduleAuto();
  };
  if (s.type === "cover") {
    audio.sfx("rustle");
    tween(2.2, (k) => { R.cover = 180 * k; }, () => { audio.sfx("thud"); next(); });
  } else if (s.type === "turn") {
    audio.sfx("page_flip");
    const page = R.book.pages[s.i];
    tween(1.9, (k) => { R.leaves[s.i] = 180 * k; }, () => {
      audio.sfx("card_snap"); next();
      R.speaking = audio.speak(page.narration || `${page.spread_text.left} ${page.spread_text.right}`);
    }, (x) => easeOvershoot(x, 0.015));
  } else if (s.type === "mech") {
    audio.sfx(SFX[s.m.el.mechanic] || "card_snap");
    const key = s.i + "|" + s.m.id;
    tween(1.6, (k) => R.ctl.set(key, k), next);
  } else if (s.type === "close") {
    audio.stopSpeech(); const start = R.leaves.slice();
    tween(2.6, (k) => { const c = 180 * k; R.cover = 180 - c; R.leaves = start.map((a) => Math.min(a, 180 - c)); },
      () => { audio.sfx("thud"); R.step++; R.busy = false; markProgress(); updatePrompt(); setTimeout(() => $("#theend").classList.remove("hidden"), 400); },
      smooth);
  }
}

function markProgress() { [...$("#progress").children].forEach((d, i) => d.classList.toggle("done", i < R.step)); }
function updatePrompt() {
  const s = R && R.steps[R.step];
  $("#prompt").textContent = s && !S.autoplay ? PROMPTS[s.type] : "";
}
let autoTimer = null;
function scheduleAuto() {
  clearTimeout(autoTimer);
  if (!S.autoplay || !R || R.step >= R.steps.length) return;
  autoTimer = setTimeout(async () => {
    if (R && R.speaking && R.steps[R.step] && R.steps[R.step].type === "turn") await R.speaking;
    act();
  }, 2200);
}

function cameraTarget() {
  const s = R.steps[R.step], N = R.book.pages.length;
  if (R.cover < 90 && (!s || s.type === "cover" || s.type === "close" && R.step >= R.steps.length))
    return { pos: new THREE.Vector3(0.5, -0.5, 0.52), aim: new THREE.Vector3(0.1, 0, b3.Z_TOP), lens: 45, fstop: 5 };
  if (s && s.type === "mech" && !R.busy || (R.busy && R.steps[R.step] && R.steps[R.step].type === "mech")) {
    const p = hotspot(s) || new THREE.Vector3(), aim = new THREE.Vector3(0, 0, 0.03).lerp(p, 0.55);
    const side = p.x < 0 ? -1 : 1;
    return { pos: aim.clone().add(new THREE.Vector3(0.06 * side, -0.4, 0.34)), aim, lens: 48, fstop: 4, focus: p };
  }
  void N;
  return { pos: new THREE.Vector3(0, -0.5, 0.5), aim: new THREE.Vector3(0, 0.005, 0.02), lens: 40, fstop: 5.6 };
}

let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  if (!R || !$("#reader").classList.contains("active")) return;
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (R.film) return;                                    // recording drives its own frames
  R.tweens = R.tweens.filter((tw) => {
    const x = Math.min(1, (now - tw.t0) / tw.dur); tw.fn(tw.ease(x));
    if (x >= 1) { tw.done && tw.done(); return false; }
    return true;
  });
  const t = now / 1000;
  b3.update({ cover: R.cover, leaves: R.leaves, t, control: (i, m) => R.ctl.get(i + "|" + m.id) || 0 });
  const tg = cameraTarget(), k = 1 - Math.exp(-dt * 2.2), c = R.cam;
  c.pos.lerp(tg.pos, k); c.aim.lerp(tg.aim, k); c.lens += (tg.lens - c.lens) * k; c.fstop += (tg.fstop - c.fstop) * k;
  const sway = new THREE.Vector3(Math.sin(t * 0.4) * 0.006, 0, Math.sin(t * 0.33) * 0.004);
  b3.setCamera(c.pos.clone().add(sway), c.aim, c.lens, c.fstop, tg.focus || c.aim);
  const s = R.steps[R.step], hp = !R.busy && S.hints && !S.autoplay && s ? hotspot(s) : null;
  b3.showHand(hp, !!hp, t);
  b3.render();
}
requestAnimationFrame(loop);

$("#stage").addEventListener("pointerdown", (e) => {
  if (!R || R.busy) return;
  act();
});
addEventListener("keydown", (e) => { if ([" ", "Enter", "ArrowRight"].includes(e.key) && R && $("#reader").classList.contains("active")) { e.preventDefault(); act(); } });
import("../../shared/popstage.js").then((m) => m.pagePad((k) => { if (!R || !$("#reader").classList.contains("active")) return; k === "home" ? $("#home").onclick() : k !== "prev" && act(); }));
addEventListener("resize", () => b3 && b3.resize());
$("#home").onclick = () => { audio.stopSpeech(); audio.stopMusic(); clearTimeout(autoTimer); R = null; show("library"); };
$("#again").onclick = () => R && openBook(R.book.id);
$("#tolib").onclick = () => $("#home").onclick();

// ---------------------------------------------------------------- gear (press and hold) + panel
function bindGear(btn) {
  let timer = null;
  const start = (e) => { e.preventDefault(); if (!S.hold) return openPanel(); btn.classList.add("holding"); timer = setTimeout(() => { btn.classList.remove("holding"); openPanel(); }, 1100); };
  const stop = () => { clearTimeout(timer); btn.classList.remove("holding"); };
  btn.addEventListener("pointerdown", start); btn.addEventListener("pointerup", stop); btn.addEventListener("pointerleave", stop);
}
bindGear($("#gear")); bindGear($("#gear2"));
function fillVoices() {
  const sel = $("#s-voice"), vs = audio.voices();
  sel.innerHTML = `<option value="">Default voice</option>` + vs.map((v) => `<option>${v.name}</option>`).join("");
  sel.value = S.voice;
}
if (window.speechSynthesis) speechSynthesis.onvoiceschanged = fillVoices;
function openPanel() {
  fillVoices();
  for (const k of ["narration", "music", "sfx", "hints", "autoplay", "hold"]) $("#s-" + k).checked = S[k];
  $("#s-rate").value = S.rate; $("#s-volume").value = S.musicVolume; $("#s-quality").value = S.quality;
  $("#desktop-only").classList.toggle("hidden", !DESKTOP);
  $("#record").disabled = !R;
  $("#about").textContent = `PopStudio03, ${BOOKS.length} books.`;
  $("#panel").showModal();
}
$("#panel").addEventListener("close", () => {
  for (const k of ["narration", "music", "sfx", "hints", "autoplay", "hold"]) S[k] = $("#s-" + k).checked;
  S.rate = +$("#s-rate").value; S.musicVolume = +$("#s-volume").value; S.voice = $("#s-voice").value;
  const q = $("#s-quality").value, qChanged = q !== S.quality; S.quality = q; save();
  audio.apply({ music: S.music, musicVolume: S.musicVolume, sfx: S.sfx, narration: S.narration, voice: S.voice, rate: S.rate });
  if (S.music && R && !audio.timer) audio.startMusic(R.book.melody, R.book.seed);
  if (!S.narration) audio.stopSpeech();
  updatePrompt(); scheduleAuto();
  if (qChanged && R) openBook(R.book.id);
});
$("#fullapp").onclick = () => { location.href = "popfold://full-app"; };
$("#record").onclick = () => { $("#panel").close(); recordFilm(); };

// ---------------------------------------------------------------- record a film (WebM)
async function recordFilm() {
  if (!R) return;
  const book = R.book, film = new Film(b3, book);
  R.film = film; audio.stopSpeech(); audio.ensure();
  const stream = new MediaStream([...$("#stage").captureStream(30).getVideoTracks(), ...(audio.stream ? audio.stream.stream.getAudioTracks() : [])]);
  const type = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"].find((t) => MediaRecorder.isTypeSupported(t));
  const rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 8e6 }), chunks = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const cues = [];
  for (const s of book.schedule) {
    if (s.kind === "cover") cues.push([s.start, "rustle"], [s.end - 0.4, "thud"]);
    if (s.kind === "page") { cues.push([s.start, "page_flip"], [s.turn_end - 0.2, "card_snap"]); for (const [t, k] of s.mech_cues || []) cues.push([t, k]); }
    if (s.kind === "close") cues.push([s.start + 1.5, "thud"]);
  }
  $("#prompt").textContent = "⏺ Recording…";
  rec.start(); const t0 = performance.now();
  await new Promise((resolve) => {
    const step = () => {
      const t = (performance.now() - t0) / 1000;
      while (cues.length && cues[0][0] <= t) audio.sfx(cues.shift()[1]);
      film.frame(Math.min(t, film.duration), S.hints);
      if (t < film.duration + 0.5) requestAnimationFrame(step); else resolve();
    };
    cues.sort((a, c) => a[0] - c[0]); step();
  });
  rec.stop(); await new Promise((r) => (rec.onstop = r));
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(chunks, { type: "video/webm" }));
  a.download = `${book.title.replace(/[^\w]+/g, "_")}.webm`; a.click();
  R.film = null; $("#prompt").textContent = "Saved your video!"; setTimeout(updatePrompt, 2500);
}

// ---------------------------------------------------------------- headless render mode (?render=<book id>)
async function renderMode(id) {
  const w = +(params.get("w") || 1280), h = +(params.get("h") || 720);
  document.body.innerHTML = `<canvas id="rc" width="${w}" height="${h}" style="width:${w}px;height:${h}px"></canvas>`;
  const c = document.getElementById("rc"), book = BOOKS.find((b) => b.id === id);
  const r3 = new Book3D(c, { quality: params.get("q") || "high", preserve: true });
  r3.renderer.setPixelRatio(1); r3.resize(w, h);
  await r3.load(book);
  const film = new Film(r3, book);
  window.pf = { b3: r3, duration: film.duration, frame: (t, fmt = "image/jpeg") => { film.frame(t, true); return c.toDataURL(fmt, 0.93); } };
  window.pfReady = true;
}

// ---------------------------------------------------------------- start
(async () => {
  await loadData();
  if (params.get("render")) return renderMode(params.get("render"));
  buildLibrary();
  if (params.get("book")) openBook(params.get("book"));
})();

window.__p3 = () => ({ R, b3, act });
