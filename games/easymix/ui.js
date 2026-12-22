// EasyMix Studio for the browser - the page side of the Qt stand-in.  Produced by Jack Orville Rose Jr.
// Builds HTML for every widget the Python program makes, sends clicks/typing/mouse back to it, plays its sound,
// decodes audio files, and handles opening and saving files.
"use strict";
(function () {
  if (!self.crossOriginIsolated || typeof SharedArrayBuffer === "undefined") {
    // first visit: index.html is about to load the page once more, with the headers that allow shared memory
    document.querySelector("#boot .msg").textContent = "Preparing the page (one-time)…";
    return;
  }
  const root = document.getElementById("qtroot");
  const bootEl = document.getElementById("boot");
  const enc = new TextEncoder();

  // ------------------------------------------------------------------------------------------- shared memory
  const MAIL = 4 << 20, DBUF = 16 << 20, RING = 44100 * 2;
  const ctrlSab = new SharedArrayBuffer(64), mailSab = new SharedArrayBuffer(MAIL);
  const dctlSab = new SharedArrayBuffer(64), dhdrSab = new SharedArrayBuffer(65536), dbufSab = new SharedArrayBuffer(DBUF);
  const ringSab = new SharedArrayBuffer(RING * 2 * 4), rctlSab = new SharedArrayBuffer(64);
  const ctrl = new Int32Array(ctrlSab), mail = new Uint8Array(mailSab);
  const dctl = new Int32Array(dctlSab), dhdr = new Uint8Array(dhdrSab), dbuf = new Uint8Array(dbufSab);
  const rctl = new Int32Array(rctlSab);
  let worker = null;

  // ------------------------------------------------------------------------------------------- events -> Python
  let queue = [];
  let mailBusy = false;
  function send(ev) { queue.push(ev); pumpMail(); }
  function pumpMail() {
    if (!queue.length || mailBusy) return;
    if (Atomics.load(ctrl, 0) !== 0) { waitMail(); return; }
    let batch = queue, json = JSON.stringify(batch), bytes = enc.encode(json);
    if (bytes.length > MAIL) {                     // very rare: send in two goes
      const half = Math.max(1, queue.length >> 1);
      batch = queue.slice(0, half); json = JSON.stringify(batch); bytes = enc.encode(json);
      queue = queue.slice(half);
    } else queue = [];
    mail.set(bytes, 0);
    ctrl[1] = bytes.length;
    Atomics.store(ctrl, 0, 1);
    Atomics.add(ctrl, 2, 1); Atomics.notify(ctrl, 2);
    if (queue.length) waitMail();
  }
  function waitMail() {
    if (mailBusy) return;
    mailBusy = true;
    const done = () => { mailBusy = false; pumpMail(); };
    if (Atomics.waitAsync) {
      const r = Atomics.waitAsync(ctrl, 0, 1);
      if (r.async) r.value.then(done); else done();
    } else setTimeout(done, 4);
  }

  // data channel (big payloads: file bytes, decoded sound) - one chunk at a time
  let dataChain = Promise.resolve();
  function dataFree() {
    return new Promise(res => {
      const loop = () => {
        if (Atomics.load(dctl, 0) === 0) return res();
        if (Atomics.waitAsync) { const r = Atomics.waitAsync(dctl, 0, 1, 2000); if (r.async) r.value.then(loop); else loop(); }
        else setTimeout(loop, 3);
      };
      loop();
    });
  }
  function sendChunk(hdr, bytes) {
    dataChain = dataChain.then(async () => {
      await dataFree();
      const h = enc.encode(JSON.stringify(hdr));
      dhdr.set(h, 0); dctl[1] = h.length;
      dbuf.set(bytes, 0); dctl[2] = bytes.length;
      Atomics.store(dctl, 0, 1);
      Atomics.add(ctrl, 2, 1); Atomics.notify(ctrl, 2);
    });
    return dataChain;
  }
  async function sendFile(path, data) {
    const u8 = data instanceof Uint8Array ? data : new Uint8Array(data);
    if (!u8.length) { await sendChunk({ k: "file", path, off: 0 }, new Uint8Array(0)); return; }
    for (let off = 0; off < u8.length; off += DBUF) await sendChunk({ k: "file", path, off }, u8.subarray(off, Math.min(u8.length, off + DBUF)));
  }
  async function reply(id, meta, data) {
    const u8 = data ? new Uint8Array(data.buffer || data, data.byteOffset || 0, data.byteLength || data.length) : new Uint8Array(0);
    if (!u8.length) { await sendChunk(Object.assign({ k: "reply", id, last: true }, meta), new Uint8Array(0)); return; }
    for (let off = 0; off < u8.length; off += DBUF) {
      const end = Math.min(u8.length, off + DBUF);
      await sendChunk(Object.assign({ k: "reply", id, last: end >= u8.length }, meta), u8.subarray(off, end));
    }
  }

  // ------------------------------------------------------------------------------------------- object tables
  const W = new Map();        // widget id -> {el, kind, ...}
  const LAY = new Map();      // layout id -> {el, kind, items: [], owner}
  const bitmaps = new Map();  // key -> ImageBitmap (icons, pictures)
  let appQss = null;

  const QT_KEYS = {
    Escape: 0x01000000, Tab: 0x01000001, Backspace: 0x01000003, Enter: 0x01000004, Insert: 0x01000006, Delete: 0x01000007,
    Pause: 0x01000008, Home: 0x01000010, End: 0x01000011, ArrowLeft: 0x01000012, ArrowUp: 0x01000013, ArrowRight: 0x01000014,
    ArrowDown: 0x01000015, PageUp: 0x01000016, PageDown: 0x01000017, Shift: 0x01000020, Control: 0x01000021, Meta: 0x01000022,
    Alt: 0x01000023, " ": 0x20, MediaPlayPause: 0x1000085, MediaTrackNext: 0x01000083, MediaTrackPrevious: 0x01000082
  };
  function qtKey(e) {
    if (QT_KEYS[e.key] !== undefined) return QT_KEYS[e.key];
    if (/^F\d{1,2}$/.test(e.key)) return 0x01000030 + parseInt(e.key.slice(1)) - 1;
    if (e.code && e.code.startsWith("Key")) return e.code.charCodeAt(3);
    if (e.code && e.code.startsWith("Digit")) return e.code.charCodeAt(5);
    if (e.key.length === 1) { const c = e.key.toUpperCase().charCodeAt(0); return c; }
    return 0x01ffffff;
  }
  const mods = e => (e.shiftKey ? 0x02000000 : 0) | (e.ctrlKey ? 0x04000000 : 0) | (e.altKey ? 0x08000000 : 0) | (e.metaKey ? 0x10000000 : 0);
  const CURSORS = { 0: "default", 1: "n-resize", 2: "crosshair", 3: "wait", 4: "text", 5: "ns-resize", 6: "ew-resize", 9: "move", 10: "none", 13: "pointer", 14: "not-allowed", 16: "progress", 17: "grab", 18: "grabbing" };

  function mnemonic(t) { return String(t == null ? "" : t).replace(/&&/g, "\u0001").replace(/&(?=\S)/g, "").replace(/\u0001/g, "&"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }

  function drawBitmapTo(canvas, key, w, h) {
    const bm = bitmaps.get(key);
    if (!bm) return;
    canvas.width = bm.width; canvas.height = bm.height;
    if (w) canvas.style.width = w + "px";
    if (h) canvas.style.height = h + "px";
    canvas.getContext("2d").drawImage(bm, 0, 0);
  }
  function iconCanvas(key, size) {
    if (!key || !bitmaps.has(key)) return null;
    const c = document.createElement("canvas");
    c.className = "ic";
    const bm = bitmaps.get(key);
    const s = size || [16, 16];
    const k = Math.min(s[0] / bm.width, s[1] / bm.height, 1) || 1;
    drawBitmapTo(c, key, Math.round(bm.width * k), Math.round(bm.height * k));
    return c;
  }

  // ------------------------------------------------------------------------------------------- QSS -> CSS
  const PSEUDO = {
    hover: ":hover", pressed: ".pressed", checked: ".checked", unchecked: ":not(.checked)", "!checked": ":not(.checked)",
    on: ".checked", off: ":not(.checked)", focus: ":focus-within", default: ".default", selected: ".selected", "!selected": ":not(.selected)",
    enabled: ":not(.disabled)", flat: ".flat", editable: ".editable", "read-only": ".readonly", open: ".open", "!hover": ":not(:hover)",
    horizontal: "[data-or='1']", vertical: "[data-or='2']", first: ":first-child", last: ":last-child", "!focus": ":not(:focus-within)",
    indeterminate: ".partial", active: "", "!active": "", window: "", "only-one": "", middle: "", "next-selected": "", "previous-selected": "",
    alternate: ":nth-child(even)", "!enabled": ".disabled", "!editable": ":not(.editable)"
  };
  function convSelector(sel, scope) {
    sel = sel.trim();
    if (!sel) return null;
    const parts = sel.replace(/\s*>\s*/g, " ").split(/\s+/);
    const out = [];
    for (let part of parts) {
      let m = part.match(/^([A-Za-z_*][\w]*)?(.*)$/);
      let type = m[1] || "", rest = m[2] || "";
      let sub = "";
      const si = rest.indexOf("::");
      if (si >= 0) { sub = rest.slice(si + 2); rest = rest.slice(0, si); }
      let css = "";
      if (type === "*") css = ".qw";
      else if (type) css = "." + type;
      let disabled = false;
      rest = rest.replace(/#([\w-]+)/g, (_, n) => { css += `[data-on="${n}"]`; return ""; });
      rest = rest.replace(/\[([\w-]+)\s*=\s*"?([^"\]]*)"?\]/g, (_, k, v) => { css += `[data-p-${k}="${v}"]`; return ""; });
      rest = rest.replace(/\.(Q\w+)/g, (_, n) => { css += "." + n; return ""; });
      const pseudos = rest.split(":").filter(Boolean);
      let subPseudo = [];
      if (sub) {
        const sp = sub.split(":");
        sub = sp[0];
        subPseudo = sp.slice(1).filter(Boolean);
      }
      for (const p of pseudos) {
        if (p === "disabled") { disabled = true; continue; }
        if (PSEUDO[p] === undefined) continue;
        css += PSEUDO[p];
      }
      if (!css) css = ".qw";
      if (disabled) css = `:is(${css}.disabled, .disabled ${css})`;
      if (sub) {
        const map = {
          item: " .item", tab: " .tab", pane: " > .tabpages", title: " > .gtitle", chunk: " > .chunk", handle: " .handle",
          groove: " > .groove", "sub-page": " .subpage", "add-page": " .addpage", indicator: " .indicator", section: " .hdr > div",
          separator: " .msep", "up-button": " .sb > .up", "down-button": " .sb > .dn", "tab-bar": " > .tabbar",
          menuindicator: " .mi", "menu-indicator": " .mi"
        };
        if (!(sub in map)) return null;
        const own = ["item", "tab", "handle", "section"].includes(sub);
        let parentCss = css, subTail = "", subDis = false;
        for (const p of subPseudo) {
          const onSub = own && ["hover", "!hover", "selected", "!selected", "first", "last", "only-one", "middle"].includes(p);
          if (p === "disabled") { if (onSub) subDis = true; else parentCss = `:is(${parentCss}.disabled, .disabled ${parentCss})`; continue; }
          const v = PSEUDO[p];
          if (v === undefined) continue;
          if (onSub) subTail += v; else parentCss += v;
        }
        let s = map[sub];
        const isMenu = /QMenu/.test(type) && !/QMenuBar/.test(type);
        if (sub === "item" && isMenu) { s = " .mitem"; subTail = subTail.replace(".selected", ".act:not(.dis)"); if (subDis) subTail += ".dis"; subDis = false; }
        if (sub === "item" && /QMenuBar/.test(type)) { s = " .mbitem"; subTail = subTail.replace(".selected", ".open"); }
        if (sub === "separator" && !isMenu) return null;
        if (subDis) subTail += ".dis";
        out.push(parentCss + s + subTail);
        continue;
      }
      out.push(css);
    }
    let r = out.join(" ").replace(/\.QMenu(?![\w])/g, ".qmenu").replace(/\.QToolTip/g, ".qtooltip");
    if (scope) {
      const first = r.split(" ")[0];
      if (first === ".qw") return `${scope}, ${scope} ${r}`;
      return `${scope}${r.startsWith(":is(") ? "" : ""}${r.startsWith(":") ? r : r.startsWith(".") || r.startsWith("[") ? r : " " + r}, ${scope} ${r}`;
    }
    return r;
  }
  function convValue(prop, v) {
    v = v.replace(/rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+%?)\s*\)/g, (_, r, g, b, a) => {
      let al = a.endsWith("%") ? parseFloat(a) / 100 : parseFloat(a);
      if (!a.endsWith("%") && al > 1) al = al / 255;
      return `rgba(${r},${g},${b},${al.toFixed(3)})`;
    });
    v = v.replace(/q(linear|radial|conical)gradient\(([^)]*)\)/g, (_, kind, args) => {
      const p = {}; const stops = [];
      args.split(",").forEach(a => {
        const s = a.trim();
        const m = s.match(/^stop\s*:\s*([\d.]+)\s+(.+)$/);
        if (m) stops.push(`${m[2].trim()} ${(parseFloat(m[1]) * 100).toFixed(1)}%`);
        else { const kv = s.split(":"); if (kv.length === 2) p[kv[0].trim()] = parseFloat(kv[1]); }
      });
      if (kind === "linear") {
        const dx = (p.x2 || 0) - (p.x1 || 0), dy = (p.y2 || 0) - (p.y1 || 0);
        const ang = Math.atan2(dx, -dy) * 180 / Math.PI;
        return `linear-gradient(${ang.toFixed(1)}deg, ${stops.join(", ")})`;
      }
      return `radial-gradient(circle, ${stops.join(", ")})`;
    });
    if (/^\s*\d+\s*$/.test(v) && /^(min-|max-)?(width|height)$|^(padding|margin|border-radius|spacing|border-width)/.test(prop)) v = v.trim() + "px";
    return v;
  }
  const DROP_PROPS = new Set(["spacing", "subcontrol-origin", "subcontrol-position", "image", "selection-background-color",
    "selection-color", "alternate-background-color", "gridline-color", "show-decoration-selected", "titlebar-show-tooltips-on-buttons",
    "icon-size", "button-layout", "messagebox-text-interaction-flags", "dialogbuttonbox-buttons-have-icons", "lineedit-password-character",
    "paint-alternating-row-colors-for-empty-area", "combobox-popup", "qproperty-alignment", "top", "left", "right", "bottom", "position"]);
  function convDecls(text, sel) {
    const out = [];
    for (const d of text.split(";")) {
      const i = d.indexOf(":");
      if (i < 0) continue;
      const prop = d.slice(0, i).trim().toLowerCase(), val = d.slice(i + 1).trim();
      if (!prop || DROP_PROPS.has(prop) || prop.startsWith("qproperty")) continue;
      if (prop === "opacity") { const o = parseFloat(val); out.push(`opacity: ${o > 1 ? (o / 255).toFixed(3) : o}`); continue; }
      if (prop === "text-align" && /\.QPushButton|button/.test(sel || "")) {
        out.push(`justify-content: ${val.includes("left") ? "flex-start" : val.includes("right") ? "flex-end" : "center"}`);
        out.push(`text-align: ${val}`);
        continue;
      }
      out.push(`${prop}: ${convValue(prop, val)}`);
    }
    return out.join("; ");
  }
  function qssToCss(qss, scope) {
    qss = String(qss || "").replace(/\/\*[\s\S]*?\*\//g, "");
    if (qss.indexOf("{") < 0) return { inline: convDecls(qss, "") };
    const rules = [];
    const re = /([^{}]+)\{([^{}]*)\}/g;
    let m;
    while ((m = re.exec(qss))) {
      const sels = m[1].split(",").map(s => convSelector(s, scope)).filter(Boolean);
      if (!sels.length) continue;
      const decl = convDecls(m[2], m[1]);
      if (decl) rules.push(`${sels.join(", ")} { ${decl} }`);
    }
    return { css: rules.join("\n") };
  }
  function setAppQss(qss) {
    if (!appQss) { appQss = document.createElement("style"); appQss.id = "appqss"; document.head.appendChild(appQss); }
    // the theme also hands over its colours, for the parts the page draws itself; remembered so the next loading screen matches
    const pv = /\/\*page ([^*]*) page\*\//.exec(qss || "");
    if (pv) {
      for (const d of pv[1].split(";")) { const i = d.indexOf(":"); if (i > 0) document.documentElement.style.setProperty(d.slice(0, i), d.slice(i + 1)); }
      try { localStorage.setItem("easymix-colours", pv[1]); } catch (_) { }
    }
    appQss.textContent = qssToCss(qss).css || "";
  }
  const widgetStyles = new Map();
  function setWidgetQss(id, qss) {
    const n = W.get(id); if (!n) return;
    let st = widgetStyles.get(id);
    const r = qssToCss(qss, "#w" + id);
    n.el.style.cssText = n.el.style.cssText.replace(/\/\*q\*\/[^]*?\/\*eq\*\//, "");
    if (r.inline !== undefined) {
      if (st) { st.remove(); widgetStyles.delete(id); }
      n.inline = r.inline;
      applyInline(n);
      return;
    }
    n.inline = "";
    applyInline(n);
    if (!st) { st = document.createElement("style"); document.head.appendChild(st); widgetStyles.set(id, st); }
    st.textContent = r.css;
  }
  function applyInline(n) {
    // widget's own style sheet declarations + size limits
    let s = (n.inline || "");
    n.el.setAttribute("data-inline", "1");
    const base = n.sizeCss || "";
    n.el.style.cssText = base + (s ? ";" + s : "") + (n.extraCss || "") + (n.posCss || "") +
      (n.hintW > 0 ? `;--hintw:${n.hintW}px` : "") + (n.hintH > 0 ? `;--hinth:${n.hintH}px` : "") +
      (n.el.dataset.font ? `;--wfont:${n.fontCss}` : "");
    const L = parentLayoutOf(n.el); if (L) needRelayout(L);
  }

  // ------------------------------------------------------------------------------------------- widgets
  const KIND_POL = { widget: [5, 5], frame: [5, 5], label: [5, 5], button: [1, 0], check: [1, 0], radio: [1, 0], line: [7, 0], spin: [1, 0],
    combo: [5, 0], progress: [7, 0], group: [5, 5], scroll: [7, 7], stack: [5, 5], tabs: [7, 7], splitter: [7, 7], textedit: [7, 7],
    list: [7, 7], tree: [7, 7], menubar: [5, 0], status: [5, 0], main: [5, 5], dialog: [5, 5], toolbar: [5, 0] };

  function mkEl(id, kind, classes, pycls, flags, ev) {
    let el;
    const n = { id, kind, classes, ev, flags, pol: null, stretch: 0, align: 0, inline: "", sizeCss: "", extraCss: "" };
    switch (kind) {
      case "button": el = document.createElement("button"); el.type = "button"; el.innerHTML = '<span class="bt"></span>'; break;
      case "check": case "radio":
        el = document.createElement("label");
        el.innerHTML = '<span class="indicator"></span><span class="bt"></span>'; break;
      case "line": el = document.createElement("input"); el.type = "text"; el.spellcheck = false; break;
      case "spin":
        el = document.createElement("div"); el.classList.add("spin");
        el.innerHTML = '<input type="text" spellcheck="false"><div class="sb"><div class="up">▲</div><div class="dn">▼</div></div>'; break;
      case "combo": el = document.createElement("select"); break;
      case "slider": case "scrollbar":
        el = document.createElement("div");
        el.innerHTML = kind === "slider" ? '<div class="groove"><div class="subpage"></div></div><div class="handle"></div>' : '<div class="handle"></div>';
        el.dataset.or = "1"; break;
      case "progress": el = document.createElement("div"); el.innerHTML = '<div class="chunk"></div><span class="ptext"></span>'; break;
      case "group": el = document.createElement("div"); el.innerHTML = '<div class="gtitle"><span class="gt"></span></div>'; break;
      case "tabs": el = document.createElement("div"); el.innerHTML = '<div class="tabbar QTabBar"></div><div class="tabpages"></div>'; break;
      case "textedit": el = document.createElement("div"); el.innerHTML = '<div class="tview"></div>'; break;
      case "list": case "tree": el = document.createElement("div"); el.tabIndex = 0; break;
      case "status": el = document.createElement("div"); el.innerHTML = '<span class="sbmsg"></span>'; break;
      case "main": el = document.createElement("div"); el.innerHTML = '<div class="central"></div>'; break;
      case "label": el = document.createElement("div"); el.innerHTML = '<span class="lt"></span>'; break;
      case "menu": return null;
      default: el = document.createElement("div");
    }
    el.classList.add("qw");
    for (const c of classes) el.classList.add(c);
    if (kind === "list") el.classList.add("QListView", "QAbstractItemView", "QAbstractScrollArea");
    if (kind === "tree") el.classList.add("QTreeView", "QAbstractItemView", "QAbstractScrollArea");
    if (pycls && /^[A-Za-z_]\w*$/.test(pycls)) el.classList.add(pycls);
    el.id = "w" + id;
    el.dataset.wid = id;
    n.el = el;
    if (flags && flags.canvas) {
      el.classList.add("canvas");
      const c = document.createElement("canvas");
      c.className = "paint";
      el.insertBefore(c, el.firstChild);
      n.canvas = c;
    }
    wire(n);
    W.set(id, n);
    observe(n);
    return n;
  }

  // ---- geometry reporting
  const geoPending = new Map();
  let geoRaf = 0;
  const ro = new ResizeObserver(entries => {
    for (const e of entries) {
      const id = +e.target.dataset.wid;
      geoPending.set(id, e.target);
    }
    if (!geoRaf) geoRaf = requestAnimationFrame(flushGeo);
  });
  function observe(n) { ro.observe(n.el); }
  function flushGeo() {
    geoRaf = 0;
    const out = [];
    for (const [id, el] of geoPending) {
      const n = W.get(id); if (!n || !el.isConnected) continue;
      const r = el.getBoundingClientRect();
      const w = Math.round(el.offsetWidth || r.width), h = Math.round(el.offsetHeight || r.height);
      if (n.lw === w && n.lh === h && n.gx === Math.round(r.left) && n.gy === Math.round(r.top)) continue;
      n.lw = w; n.lh = h; n.gx = Math.round(r.left); n.gy = Math.round(r.top);
      out.push([id, w, h, n.gx, n.gy]);
    }
    geoPending.clear();
    if (out.length) send(["geos", out]);
  }
  function refreshPos(n) {
    const r = n.el.getBoundingClientRect();
    return [Math.round(r.left), Math.round(r.top)];
  }

  // ---- size policy -> flex
  function pol(n) { return n.pol || KIND_POL[n.kind] || [5, 5]; }
  const relayoutQ = new Set();
  let relayoutRaf = 0;
  function needRelayout(L) { if (!L) return; relayoutQ.add(L); if (!relayoutRaf) relayoutRaf = requestAnimationFrame(doRelayout); }
  function doRelayout() {
    relayoutRaf = 0;
    for (const L of relayoutQ) layoutFlex(L);
    relayoutQ.clear();
  }
  function itemNode(it) { return it.t === "w" ? W.get(it.id) : null; }
  const SMALL = new Set(["button", "check", "radio", "label", "combo", "spin", "line", "slider"]);
  function isRow(L) {           // a row of nothing but small controls: it may wrap, and its buttons keep their full names
    let some = false;
    for (const it of L.items) {
      if (it.t === "s" || it.t === "px" || it.t === "sp") continue;
      const n = itemNode(it);
      if (!n || !SMALL.has(n.kind) || n.canvas || n.el.classList.contains("wrap") || n.kind === "slider" && n.range && n.range.or === 2) return false;
      if (n.kind !== "label") some = true;
    }
    return some;
  }
  function layoutFlex(L) {
    if (L.kind === "h" || L.kind === "v") {
      const horiz = L.kind === "h";
      const row = horiz && isRow(L);
      L.el.classList.toggle("row", row);
      const ix = horiz ? 0 : 1, cx = horiz ? 1 : 0;
      let hasStretch = false, hasExp = false;
      for (const it of L.items) {
        if (it.stretch > 0) hasStretch = true;
        const n = itemNode(it);
        if (n && !n.el.classList.contains("hidden") && (pol(n)[ix] & 2)) hasExp = true;
        if (it.t === "s") hasExp = true;
        if (it.t === "l" && LAY.get(it.id) && layHasExp(LAY.get(it.id), ix)) hasExp = true;
      }
      for (const it of L.items) {
        const el = it.el; if (!el) continue;
        let grow = 0, shrink = 1, alignSelf = "stretch";
        if (it.t === "w") {
          const n = W.get(it.id); if (!n) continue;
          const p = pol(n);
          if (hasStretch) grow = it.stretch;
          else if (hasExp) grow = (p[ix] & 2) ? 1 : 0;
          else grow = (p[ix] & 1) ? 1 : 0;
          shrink = (p[ix] & 4) || p[ix] === 13 ? 1 : 0;
          if (horiz && (n.kind === "button" || n.kind === "check" || n.kind === "radio" || n.kind === "label")) shrink = row || n.kind === "button" ? 0 : 1;
          if (row && n.kind === "label" && p[0] === 13) shrink = 1;
          if (p[ix] === 0) shrink = 0;
          const cp = p[cx];
          alignSelf = (cp & 1) || cp === 13 ? "stretch" : "center";
          const al = it.align || 0;
          if (al) {
            const hA = al & 0x0f, vA = al & 0xf0;
            if (horiz) {
              if (vA) alignSelf = vA & 0x20 ? "flex-start" : vA & 0x40 ? "flex-end" : "center";
              if (hA) grow = 0;
            } else {
              if (hA) alignSelf = hA & 1 ? "flex-start" : hA & 2 ? "flex-end" : "center";
              if (vA) grow = 0;
            }
          }
          if (n.fixed && n.fixed[ix]) { grow = 0; shrink = 0; }
        } else if (it.t === "l") {
          const sub = LAY.get(it.id);
          grow = hasStretch ? it.stretch : (sub && layHasExp(sub, ix) ? 1 : (hasExp ? 0 : (sub && layCanGrow(sub, ix) ? 1 : 0)));
          shrink = 1;
        } else if (it.t === "s") {
          grow = hasStretch ? it.stretch : 1; shrink = 1;
        } else if (it.t === "px") { grow = 0; shrink = 0; }
        else if (it.t === "sp") {
          const sp = horiz ? it.hp : it.vp;
          grow = (sp & 2) && !hasStretch ? 1 : 0; shrink = 1;
        }
        el.style.flexGrow = grow; el.style.flexShrink = shrink;
        if (it.t === "w" || it.t === "l") el.style.alignSelf = alignSelf;
      }
    } else if (L.kind === "g" || L.kind === "f") {
      let maxc = 0, maxr = 0;
      for (const it of L.items) {
        if (it.r === undefined) continue;
        maxc = Math.max(maxc, it.c + (it.cs || 1)); maxr = Math.max(maxr, it.r + (it.rs || 1));
        const el = it.el; if (!el) continue;
        el.style.gridRow = `${it.r + 1} / span ${it.rs || 1}`;
        el.style.gridColumn = `${it.c + 1} / span ${it.cs || 1}`;
        if (it.t === "w") {
          const n = W.get(it.id);
          if (n) {
            const p = pol(n);
            const al = it.align || 0;
            el.style.justifySelf = al & 0x0f ? (al & 1 ? "start" : al & 2 ? "end" : "center") : ((p[0] & 1) || p[0] === 13 ? "stretch" : "start");
            el.style.alignSelf = al & 0xf0 ? (al & 0x20 ? "start" : al & 0x40 ? "end" : "center") : ((p[1] & 1) || p[1] === 13 ? "stretch" : "center");
          }
        }
      }
      if (L.kind === "g") {
        const cs = L.colStretch || {}, rs = L.rowStretch || {};
        const anyC = Object.values(cs).some(v => v > 0), anyR = Object.values(rs).some(v => v > 0);
        const cols = [];
        for (let c = 0; c < maxc; c++) {
          const mn = (L.colMin || {})[c] ? `${L.colMin[c]}px` : "min-content";
          cols.push(anyC ? (cs[c] > 0 ? `minmax(${mn}, ${cs[c]}fr)` : `minmax(${mn}, auto)`) : `minmax(${mn}, 1fr)`);
        }
        const rows = [];
        for (let r = 0; r < maxr; r++) {
          const mn = (L.rowMin || {})[r] ? `${L.rowMin[r]}px` : "auto";
          rows.push(anyR ? (rs[r] > 0 ? `minmax(${mn === "auto" ? "min-content" : mn}, ${rs[r]}fr)` : (mn === "auto" ? "auto" : `minmax(${mn}, auto)`)) : (mn === "auto" ? "auto" : `minmax(${mn}, auto)`));
        }
        L.el.style.gridTemplateColumns = cols.join(" ");
        L.el.style.gridTemplateRows = rows.join(" ");
        L.el.style.alignContent = anyR ? "stretch" : "start";
      }
    }
  }
  function layHasExp(L, ix) {
    for (const it of L.items) {
      if (it.t === "s") { if ((L.kind === "h") === (ix === 0)) return true; continue; }   // a sideways stretch does not push downwards
      const n = itemNode(it);
      if (n && !n.el.classList.contains("hidden") && (pol(n)[ix] & 2)) return true;
      if (it.t === "l" && LAY.get(it.id) && layHasExp(LAY.get(it.id), ix)) return true;
    }
    return false;
  }
  function layCanGrow(L, ix) {
    for (const it of L.items) {
      const n = itemNode(it);
      if (n && (pol(n)[ix] & 1)) return true;
      if (it.t === "l" && LAY.get(it.id) && layCanGrow(LAY.get(it.id), ix)) return true;
    }
    return false;
  }
  function parentLayoutOf(el) {
    const p = el.parentElement;
    if (p && p.classList.contains("L")) return LAY.get(+p.dataset.lid);
    return null;
  }

  // ---- event wiring per widget
  function local(n, e) {
    const r = n.el.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
  const BTN = b => b === 0 ? 1 : b === 1 ? 4 : b === 2 ? 2 : 0;
  let moveQ = null, moveRaf = 0;
  function wire(n) {
    const el = n.el, kind = n.kind, ev = n.ev || 0;
    const wantsMouse = ev & (1 | 2 | 4 | 8);
    if (wantsMouse || n.canvas) {
      el.addEventListener("pointerdown", e => {
        if (n.el.classList.contains("disabled")) return;
        if (!(ev & 1) && !(ev & 8) && !(ev & 4)) return;
        if (e.target.closest(".qw") !== el && e.target.closest(".qw") && !e.target.closest(".qw").classList.contains("canvas") && e.target.closest("button,input,select,textarea,label")) return;
        const [x, y] = local(n, e);
        try { el.setPointerCapture(e.pointerId); } catch (_) { }
        n.down = true;
        send(["mouse", n.id, "down", x, y, Math.round(e.clientX), Math.round(e.clientY), BTN(e.button), e.buttons, mods(e)]);
        if (e.button === 0 && !["line", "spin", "combo", "textedit"].includes(kind)) e.preventDefault();
      });
      el.addEventListener("pointermove", e => {
        if (!(ev & 4)) return;
        if (!n.down && !n.track) return;
        const [x, y] = local(n, e);
        moveQ = ["mouse", n.id, "move", x, y, Math.round(e.clientX), Math.round(e.clientY), 0, e.buttons, mods(e)];
        if (!moveRaf) moveRaf = requestAnimationFrame(() => { moveRaf = 0; if (moveQ) send(moveQ); moveQ = null; });
      });
      el.addEventListener("pointerup", e => {
        if (!n.down) return;
        n.down = false;
        if (moveQ) { send(moveQ); moveQ = null; }
        const [x, y] = local(n, e);
        send(["mouse", n.id, "up", x, y, Math.round(e.clientX), Math.round(e.clientY), BTN(e.button), e.buttons, mods(e)]);
      });
      el.addEventListener("dblclick", e => {
        if (!(ev & 8)) return;
        const [x, y] = local(n, e);
        send(["mouse", n.id, "dbl", x, y, Math.round(e.clientX), Math.round(e.clientY), BTN(e.button), e.buttons, mods(e)]);
      });
    }
    if (ev & 16) {
      el.addEventListener("wheel", e => {
        const [x, y] = local(n, e);
        const k = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 400 : 1;
        send(["wheel", n.id, x, y, Math.round(e.clientX), Math.round(e.clientY), Math.round(-e.deltaX * k * 1.2), Math.round(-e.deltaY * k * 1.2), e.buttons, mods(e)]);
        e.preventDefault();
      }, { passive: false });
    }
    if (ev & (32 | 64)) {
      el.addEventListener("pointerenter", e => { const [x, y] = local(n, e); send(["hover", n.id, 1, x, y]); });
      el.addEventListener("pointerleave", () => send(["hover", n.id, 0]));
    }
    if (ev & (128 | 256) && !["line", "spin", "textedit", "combo"].includes(kind) && !el.tabIndex >= 0) el.tabIndex = -1;
    switch (kind) {
      case "button":
        el.addEventListener("click", e => {
          e.preventDefault();
          if (n.menu) { openMenuFor(n.menu, el.getBoundingClientRect(), "below"); return; }
          send(["clk", n.id]);
        });
        el.addEventListener("pointerdown", () => el.classList.add("pressed"));
        el.addEventListener("pointerup", () => el.classList.remove("pressed"));
        el.addEventListener("pointerleave", () => el.classList.remove("pressed"));
        break;
      case "check": case "radio":
        el.tabIndex = 0;
        el.addEventListener("click", e => { e.preventDefault(); send(["clk", n.id]); });
        break;
      case "line":
        el.addEventListener("input", () => send(["txt", n.id, el.value]));
        el.addEventListener("keydown", e => { if (e.key === "Enter") { send(["ret", n.id]); } });
        el.addEventListener("blur", () => send(["fin", n.id]));
        el.addEventListener("change", () => { if (el.type === "color") send(["txt", n.id, el.value]); });
        break;
      case "spin": {
        const inp = el.querySelector("input");
        n.inp = inp;
        const commit = () => {
          const s = n.spin; if (!s) return;
          let t = inp.value;
          if (s.special && t.trim() === s.special) { setSpinVal(n, s.min, true); return; }
          if (s.pre && t.startsWith(s.pre)) t = t.slice(s.pre.length);
          if (s.suf && t.endsWith(s.suf)) t = t.slice(0, t.length - s.suf.length);
          const v = parseFloat(t.replace(",", "."));
          if (isNaN(v)) { showSpin(n); return; }
          setSpinVal(n, v, true);
        };
        inp.addEventListener("keydown", e => {
          if (e.key === "Enter") { commit(); send(["fin", n.id]); }
          else if (e.key === "ArrowUp") { e.preventDefault(); stepSpin(n, 1); }
          else if (e.key === "ArrowDown") { e.preventDefault(); stepSpin(n, -1); }
          else if (e.key === "PageUp") { e.preventDefault(); stepSpin(n, 10); }
          else if (e.key === "PageDown") { e.preventDefault(); stepSpin(n, -10); }
        });
        inp.addEventListener("blur", () => { commit(); send(["fin", n.id]); });
        el.addEventListener("wheel", e => { if (document.activeElement !== inp && !e.ctrlKey) return; e.preventDefault(); stepSpin(n, e.deltaY < 0 ? 1 : -1); }, { passive: false });
        let rep = null;
        const hold = d => { stepSpin(n, d); let k = 0; rep = setInterval(() => { if (++k > 4) stepSpin(n, d); }, 80); };
        el.querySelector(".up").addEventListener("pointerdown", e => { e.preventDefault(); hold(1); });
        el.querySelector(".dn").addEventListener("pointerdown", e => { e.preventDefault(); hold(-1); });
        const stop = () => { if (rep) clearInterval(rep); rep = null; };
        el.addEventListener("pointerup", stop); el.addEventListener("pointerleave", stop);
        break;
      }
      case "combo":
        el.addEventListener("change", () => send(["idx", n.id, +el.value]));
        el.addEventListener("mousedown", () => el.classList.add("open"));
        el.addEventListener("blur", () => el.classList.remove("open"));
        el.addEventListener("wheel", e => { if (document.activeElement !== el) e.preventDefault(); }, { passive: false });
        break;
      case "slider": case "scrollbar": wireSlider(n); break;
      case "group":
        el.querySelector(".gtitle").addEventListener("click", e => {
          if (!n.gcheckable) return;
          n.gchecked = !n.gchecked; renderGroupTitle(n); send(["gcheck", n.id, n.gchecked]);
        });
        break;
      case "list": case "tree": wireView(n); break;
      case "textedit":
        el.addEventListener("click", e => {
          const a = e.target.closest("a"); if (!a) return;
          e.preventDefault();
          const href = a.getAttribute("href") || "";
          if (n.extlinks && /^https?:/.test(href)) window.open(href, "_blank", "noopener");
          else send(["link", n.id, href]);
        });
        break;
      case "label":
        el.addEventListener("click", e => {
          const a = e.target.closest("a"); if (!a) return;
          e.preventDefault();
          const href = a.getAttribute("href") || "";
          if (n.extlinks && /^https?:/.test(href)) window.open(href, "_blank", "noopener");
          else send(["link", n.id, href]);
        });
        break;
    }
    el.addEventListener("contextmenu", e => {
      if (!n.ctx && !(ev & 2048)) return;
      e.preventDefault(); e.stopPropagation();
      const [x, y] = local(n, e);
      if (kind === "list") { const it = e.target.closest(".item"); send(["lhit", n.id, it ? +it.dataset.iid : 0]); }
      send(["ctx", n.id, x, y, Math.round(e.clientX), Math.round(e.clientY)]);
    });
  }

  // ---- sliders
  function wireSlider(n) {
    const el = n.el;
    let drag = false;
    const valAt = e => {
      const r = el.getBoundingClientRect(), s = n.range || { min: 0, max: 99, or: 1 };
      const horiz = s.or !== 2;
      let f;
      if (n.kind === "scrollbar") {
        const span = Math.max(1, s.max - s.min + s.page);
        const len = horiz ? r.width : r.height;
        const hl = Math.max(16, len * s.page / span);
        const pos = (horiz ? e.clientX - r.left : e.clientY - r.top) - hl / 2;
        f = Math.max(0, Math.min(1, pos / Math.max(1, len - hl)));
      } else {
        f = horiz ? (e.clientX - r.left) / Math.max(1, r.width) : 1 - (e.clientY - r.top) / Math.max(1, r.height);
        if (s.inv) f = 1 - f;
      }
      f = Math.max(0, Math.min(1, f));
      return Math.round(s.min + f * (s.max - s.min));
    };
    el.addEventListener("pointerdown", e => {
      if (el.classList.contains("disabled") || e.button !== 0) return;
      e.preventDefault();
      drag = true; el.setPointerCapture(e.pointerId);
      el.classList.add("pressed");
      send(["press", n.id, 1]);
      const v = valAt(e); setRangeVal(n, v, true);
    });
    el.addEventListener("pointermove", e => { if (drag) setRangeVal(n, valAt(e), true); });
    const end = () => { if (!drag) return; drag = false; el.classList.remove("pressed"); send(["press", n.id, 0]); };
    el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
    el.addEventListener("wheel", e => {
      if (el.classList.contains("disabled")) return;
      e.preventDefault();
      const s = n.range; if (!s) return;
      const step = n.kind === "scrollbar" ? Math.max(1, s.step * 3) : s.step;
      setRangeVal(n, s.val + (e.deltaY < 0 ? step : -step) * (n.kind === "scrollbar" ? -1 : 1), true);
    }, { passive: false });
    el.tabIndex = n.kind === "slider" ? 0 : -1;
  }
  function setRangeVal(n, v, user) {
    const s = n.range; if (!s) return;
    v = Math.max(s.min, Math.min(s.max, Math.round(v)));
    if (v === s.val) return;
    s.val = v; drawRange(n);
    if (user) send(["val", n.id, v]);
  }
  function drawRange(n) {
    const s = n.range; if (!s) return;
    n.el.dataset.or = s.or === 2 ? "2" : "1";
    const f = s.max > s.min ? (s.val - s.min) / (s.max - s.min) : 0;
    const h = n.el.querySelector(".handle");
    if (n.kind === "scrollbar") {
      const span = Math.max(1, s.max - s.min + s.page);
      const hp = Math.min(100, Math.max(6, 100 * s.page / span));
      const pos = f * (100 - hp);
      if (s.or === 2) { h.style.top = pos + "%"; h.style.height = hp + "%"; h.style.left = h.style.right = ""; }
      else { h.style.left = pos + "%"; h.style.width = hp + "%"; }
      n.el.style.visibility = s.max <= s.min ? "hidden" : "";
      return;
    }
    const ff = s.inv ? 1 - f : f;
    const sub = n.el.querySelector(".subpage");
    if (s.or === 2) { h.style.bottom = (ff * 100) + "%"; h.style.top = ""; h.style.left = "50%"; if (sub) { sub.style.height = (ff * 100) + "%"; sub.style.width = ""; } }
    else { h.style.left = (ff * 100) + "%"; h.style.bottom = ""; if (sub) { sub.style.width = (ff * 100) + "%"; sub.style.height = ""; } }
  }

  // ---- spin boxes
  function fmtNum(v, dec) { return dec ? Number(v).toFixed(dec) : String(Math.round(v)); }
  function showSpin(n) {
    const s = n.spin; if (!s || !n.inp) return;
    if (document.activeElement === n.inp && n.typing) return;
    n.inp.value = (s.special && s.val === s.min) ? s.special : (s.pre || "") + fmtNum(s.val, s.dec) + (s.suf || "");
  }
  function setSpinVal(n, v, user) {
    const s = n.spin; if (!s) return;
    v = Math.max(s.min, Math.min(s.max, v));
    v = s.dec ? Math.round(v * Math.pow(10, s.dec)) / Math.pow(10, s.dec) : Math.round(v);
    const changed = v !== s.val;
    s.val = v; showSpin(n);
    if (user && changed) send(["val", n.id, v]);
  }
  function stepSpin(n, k) { const s = n.spin; if (!s || n.ro) return; setSpinVal(n, s.val + k * s.step, true); }

  // ---- group title
  function renderGroupTitle(n) {
    const t = n.el.querySelector(".gtitle");
    t.innerHTML = (n.gcheckable ? `<span class="ck${n.gchecked ? " on" : ""}"></span>` : "") + `<span class="gt">${esc(n.gtitle || "")}</span>`;
    t.style.display = n.gtitle || n.gcheckable ? "" : "none";
  }

  // ---- item views
  function wireView(n) {
    const el = n.el;
    if (n.kind === "list") { el.addEventListener("scroll", () => seen(n), { passive: true }); new ResizeObserver(() => seen(n)).observe(el); }
    n.sel = new Set();
    el.addEventListener("click", e => {
      const row = e.target.closest(n.kind === "list" ? ".item" : ".row");
      if (e.target.closest(".hdr > div") && n.kind === "tree") {
        const c = +e.target.closest(".hdr > div").dataset.c;
        n.sortc = n.sortc && n.sortc[0] === c ? [c, 1 - n.sortc[1]] : [c, 0];
        send(["litem", n.id, "sort", 0, n.sortc]);
        return;
      }
      if (!row) return;
      const iid = +row.dataset.iid;
      if (e.target.classList.contains("ck")) {
        const on = !e.target.classList.contains("on");
        e.target.classList.toggle("on", on);
        if (n.kind === "list") send(["litem", n.id, "check", iid, on ? 2 : 0]);
        else send(["litem", n.id, "check", iid, [+(e.target.dataset.c || 0), on ? 2 : 0]]);
        return;
      }
      if (e.target.classList.contains("tw")) {
        const x = !row.classList.contains("xp");
        row.classList.toggle("xp", x);
        e.target.textContent = x ? "▾" : "▸";
        toggleKids(n, row, x);
        send(["litem", n.id, "x", iid, x]);
        return;
      }
      if (row.classList.contains("dis")) return;
      selectRow(n, row, e);
      const cell = e.target.closest(".row > div");
      send(["litem", n.id, "click", iid, cell ? +(cell.dataset.c || 0) : 0]);
    });
    el.addEventListener("dblclick", e => {
      const row = e.target.closest(n.kind === "list" ? ".item" : ".row");
      if (!row || e.target.classList.contains("ck") || e.target.classList.contains("tw")) return;
      if (n.kind === "tree" && row.querySelector(".tw") && row.querySelector(".tw").textContent.trim()) {
        const x = !row.classList.contains("xp");
        row.classList.toggle("xp", x); row.querySelector(".tw").textContent = x ? "▾" : "▸";
        toggleKids(n, row, x);
        send(["litem", n.id, "x", +row.dataset.iid, x]);
      }
      const cell = e.target.closest(".row > div");
      send(["litem", n.id, "dbl", +row.dataset.iid, cell ? +(cell.dataset.c || 0) : 0]);
    });
    el.addEventListener("keydown", e => {
      const sel = n.kind === "list" ? ".item" : ".row";
      const rows = [...el.querySelectorAll(sel)].filter(r => r.offsetParent !== null && !r.classList.contains("dis"));
      if (!rows.length) return;
      let i = rows.findIndex(r => +r.dataset.iid === n.cur);
      if (e.key === "ArrowDown") i = Math.min(rows.length - 1, i + 1);
      else if (e.key === "ArrowUp") i = Math.max(0, i - 1);
      else if (e.key === "Home") i = 0;
      else if (e.key === "End") i = rows.length - 1;
      else if (e.key === "Enter") { if (n.cur) send(["litem", n.id, "act", n.cur]); return; }
      else return;
      e.preventDefault(); e.stopPropagation();
      selectRow(n, rows[i], {});
      rows[i].scrollIntoView({ block: "nearest" });
    });
    // drag to reorder (QListWidget InternalMove)
    el.addEventListener("dragstart", e => {
      const row = e.target.closest(".item"); if (!row || !n.dnd) return;
      n.dragging = row; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", "x");
    });
    el.addEventListener("dragover", e => {
      if (!n.dragging) return;
      e.preventDefault();
      const row = e.target.closest(".item");
      if (row && row !== n.dragging) {
        const r = row.getBoundingClientRect();
        row.parentNode.insertBefore(n.dragging, (e.clientY - r.top) > r.height / 2 ? row.nextSibling : row);
      }
    });
    el.addEventListener("dragend", () => {
      if (!n.dragging) return;
      n.dragging = null;
      send(["lmove", n.id, [...el.querySelectorAll(".item")].map(r => +r.dataset.iid)]);
    });
  }
  function toggleKids(n, row, show) {
    const lvl = +row.dataset.lvl;
    let r = row.nextElementSibling;
    const hideStack = [];
    while (r && +r.dataset.lvl > lvl) {
      const l = +r.dataset.lvl;
      if (!show) r.style.display = "none";
      else {
        // show only rows whose ancestors are all expanded
        while (hideStack.length && hideStack[hideStack.length - 1] >= l) hideStack.pop();
        const hidden = hideStack.length > 0;
        r.style.display = hidden || r.dataset.hid ? "none" : "";
        if (!r.classList.contains("xp") && r.querySelector(".tw") && r.querySelector(".tw").textContent.trim()) hideStack.push(l);
      }
      r = r.nextElementSibling;
    }
  }
  function selectRow(n, row, e) {
    const iid = +row.dataset.iid;
    const mode = n.selmode === undefined ? 1 : n.selmode;
    if (mode === 0) return;
    const rowsSel = n.kind === "list" ? ".item" : ".row";
    if ((mode === 3 && (e.ctrlKey || e.metaKey)) || mode === 2) {
      if (n.sel.has(iid)) n.sel.delete(iid); else n.sel.add(iid);
    } else if (mode === 3 && e.shiftKey && n.cur) {
      const rows = [...n.el.querySelectorAll(rowsSel)];
      const a = rows.findIndex(r => +r.dataset.iid === n.cur), b = rows.indexOf(row);
      n.sel = new Set();
      for (let i = Math.min(a, b); i <= Math.max(a, b); i++) n.sel.add(+rows[i].dataset.iid);
    } else { n.sel = new Set([iid]); }
    n.cur = iid;
    n.el.querySelectorAll(rowsSel).forEach(r => r.classList.toggle("selected", n.sel.has(+r.dataset.iid)));
    send(["lsel", n.id, [...n.sel], iid]);
  }
  function renderList(n, items, cur) {
    const el = n.el;
    const top = el.scrollTop;
    el.textContent = "";
    n.sel = new Set();
    const frag = document.createDocumentFragment();
    const icon = n.iconsize || (n.viewmode === 1 ? [64, 64] : [16, 16]);
    for (const it of items) {
      const d = document.createElement("div");
      d.className = "item";
      d.dataset.iid = it.i;
      if (n.dnd) d.draggable = true;
      if (it.sel) { d.classList.add("selected"); n.sel.add(it.i); }
      if (it.dis) d.classList.add("dis");
      if (it.hid) d.style.display = "none";
      if (it.ck !== undefined) { const c = document.createElement("span"); c.className = "ck" + (it.ck === 2 ? " on" : ""); d.appendChild(c); }
      if (it.ic) { const c = iconCanvas(it.ic, icon); if (c) d.appendChild(c); }
      const t = document.createElement("span"); t.className = "it"; t.textContent = it.t; d.appendChild(t);
      if (it.tip) d.dataset.tip = it.tip;
      if (it.fg) d.style.color = it.fg;
      if (it.bg) d.style.background = it.bg;
      if (it.font) d.style.font = it.font;
      if (it.hint && it.hint[1] > 0) d.style.minHeight = it.hint[1] + "px";
      if (n.grid && n.viewmode === 1) { d.style.width = n.grid[0] + "px"; d.style.height = n.grid[1] + "px"; }
      if (it.al !== undefined) d.style.justifyContent = it.al & 4 ? "center" : it.al & 2 ? "flex-end" : "flex-start";
      frag.appendChild(d);
    }
    el.appendChild(frag);
    n.cur = cur;
    el.scrollTop = top;
  }
  function seen(n) {            // tells the program which rows of a picture list are in view, so it only draws those
    if (n.kind !== "list" || n.viewmode !== 1 || n.seenRaf) return;
    n.seenRaf = requestAnimationFrame(() => {
      n.seenRaf = 0;
      const it = n.el.children, top = n.el.scrollTop, bot = top + n.el.clientHeight;
      const at = y => { let a = 0, b = it.length; while (a < b) { const m = (a + b) >> 1; if (it[m].offsetTop + it[m].offsetHeight <= y) a = m + 1; else b = m; } return a; };
      if (it.length && n.el.clientHeight) send(["lseen", n.id, at(top), Math.min(it.length - 1, at(bot))]);
    });
  }
  function renderTreeCols(n) {
    const c = n.cols || { n: 1, h: [], hid: true, w: {}, sl: true };
    const tmpl = [];
    for (let i = 0; i < c.n; i++) {
      const w = c.w[i];
      const last = i === c.n - 1;
      if (w === 0) tmpl.push("0px");
      else if (last && c.sl !== false) tmpl.push(`minmax(${w || 60}px, 1fr)`);
      else if (c.m && (c.m[i] === 1 || c.m[-1] === 1)) tmpl.push("minmax(60px, 1fr)");
      else tmpl.push((w || 120) + "px");
    }
    n.tmpl = tmpl.join(" ");
  }
  function renderTree(n, items, cur) {
    const el = n.el;
    const top = el.scrollTop;
    el.textContent = "";
    renderTreeCols(n);
    const c = n.cols || { n: 1, h: [], hid: true };
    const frag = document.createDocumentFragment();
    if (!c.hid && c.h && c.h.length) {
      const h = document.createElement("div");
      h.className = "hdr"; h.style.gridTemplateColumns = n.tmpl;
      c.h.forEach((t, i) => { const d = document.createElement("div"); d.textContent = t; d.dataset.c = i; h.appendChild(d); });
      for (let i = c.h.length; i < c.n; i++) h.appendChild(document.createElement("div"));
      frag.appendChild(h);
    }
    n.sel = new Set();
    const indent = c.indent || 20, deco = c.deco !== false;
    const walk = (list, lvl, visible) => {
      for (const it of list) {
        const r = document.createElement("div");
        r.className = "row"; r.dataset.iid = it.i; r.dataset.lvl = lvl;
        r.style.gridTemplateColumns = n.tmpl;
        if (it.sel) { r.classList.add("selected"); n.sel.add(it.i); }
        if (it.dis) r.classList.add("dis");
        if (it.x) r.classList.add("xp");
        if (it.hid) r.dataset.hid = 1;
        if (!visible || it.hid) r.style.display = "none";
        for (let col = 0; col < c.n; col++) {
          const cell = document.createElement("div");
          cell.dataset.c = col;
          if (col === 0) {
            cell.style.paddingLeft = (6 + lvl * indent) + "px";
            if (deco || lvl > 0) {
              const tw = document.createElement("span"); tw.className = "tw";
              tw.textContent = (it.c && it.c.length) || it.ind ? (it.x ? "▾" : "▸") : "";
              cell.appendChild(tw);
            }
          }
          if (it.ck && it.ck[col] !== undefined) { const k = document.createElement("span"); k.className = "ck" + (it.ck[col] === 2 ? " on" : ""); k.dataset.c = col; cell.appendChild(k); }
          if (it.ic && it.ic[col]) { const ic = iconCanvas(it.ic[col], n.iconsize || [16, 16]); if (ic) cell.appendChild(ic); }
          const t = document.createElement("span"); t.textContent = (it.t && it.t[col]) || ""; t.style.overflow = "hidden"; t.style.textOverflow = "ellipsis";
          cell.appendChild(t);
          if (it.tip && it.tip[col]) cell.dataset.tip = it.tip[col];
          if (it.fg && it.fg[col]) cell.style.color = it.fg[col];
          if (it.bg && it.bg[col]) cell.style.background = it.bg[col];
          if (it.font && it.font[col]) cell.style.font = it.font[col];
          if (it.al && it.al[col] !== undefined) cell.style.justifyContent = it.al[col] & 4 ? "center" : it.al[col] & 2 ? "flex-end" : "flex-start";
          r.appendChild(cell);
        }
        frag.appendChild(r);
        if (it.c) walk(it.c, lvl + 1, visible && !!it.x && !it.hid);
      }
    };
    walk(items, 0, true);
    el.appendChild(frag);
    n.cur = cur;
    el.scrollTop = top;
  }

  // ------------------------------------------------------------------------------------------- windows
  let zTop = 100;
  const WIN = new Map();   // id -> {frame, modal, spec}
  function frameFor(n, spec) {
    let w = WIN.get(n.id);
    if (w) return w;
    const isMain = spec.kind === "main";
    const frame = document.createElement("div");
    frame.className = isMain ? "qwmain" : "qwin";
    frame.innerHTML = isMain ? "" : '<div class="tbar"><span class="tt"></span><button type="button" class="tb mx">Full size</button><button type="button" class="tb x">Close</button></div><div class="grip"></div>';
    w = { frame, modal: null, spec, isMain };
    WIN.set(n.id, w);
    if (!isMain) {
      const tb = frame.querySelector(".tbar");
      let drag = null;
      tb.addEventListener("pointerdown", e => {
        if (e.target.classList.contains("tb")) return;
        const r = frame.getBoundingClientRect();
        drag = [e.clientX - r.left, e.clientY - r.top];
        tb.setPointerCapture(e.pointerId);
      });
      tb.addEventListener("pointermove", e => {
        if (!drag) return;
        frame.style.left = Math.max(-frame.offsetWidth + 80, Math.min(innerWidth - 80, e.clientX - drag[0])) + "px";
        frame.style.top = Math.max(0, Math.min(innerHeight - 32, e.clientY - drag[1])) + "px";
      });
      tb.addEventListener("pointerup", () => { drag = null; });
      tb.addEventListener("dblclick", () => frame.classList.toggle("max"));
      frame.querySelector(".x").addEventListener("click", () => send(["close", n.id]));
      frame.querySelector(".mx").addEventListener("click", () => { frame.classList.toggle("max"); frame.querySelector(".mx").textContent = frame.classList.contains("max") ? "Smaller" : "Full size"; send(["wstate", n.id, frame.classList.contains("max") ? 2 : 0]); });
      const grip = frame.querySelector(".grip");
      let rs = null;
      grip.addEventListener("pointerdown", e => { const r = frame.getBoundingClientRect(); rs = [e.clientX, e.clientY, r.width, r.height]; grip.setPointerCapture(e.pointerId); e.preventDefault(); });
      grip.addEventListener("pointermove", e => {
        if (!rs) return;
        frame.style.width = Math.max(200, rs[2] + e.clientX - rs[0]) + "px";
        frame.style.height = Math.max(120, rs[3] + e.clientY - rs[1]) + "px";
      });
      grip.addEventListener("pointerup", () => { rs = null; });
      frame.addEventListener("pointerdown", () => raise(n.id), true);
    }
    frame.appendChild(n.el);
    return w;
  }
  function raise(id) {
    const w = WIN.get(id); if (!w || w.isMain) return;
    if (+w.frame.style.zIndex === zTop) return;
    zTop += 2;
    if (w.modal) w.modal.style.zIndex = zTop - 1;
    w.frame.style.zIndex = zTop;
    send(["active", id]);
  }
  function showWin(n, spec) {
    const w = frameFor(n, spec);
    w.spec = Object.assign(w.spec || {}, spec);
    if (w.isMain) {
      root.appendChild(w.frame);
      document.title = spec.title || document.title;
      applyState(n.id, spec.state || 0);
      return;
    }
    const f = w.frame;
    f.querySelector(".tt").textContent = spec.title || "";
    f.classList.toggle("frameless", !!(spec.flags & 0x800));
    f.classList.toggle("small", n.classes.includes("QMessageBox") || n.classes.includes("QInputDialog"));
    if (spec.modal) {
      if (!w.modal) { w.modal = document.createElement("div"); w.modal.className = "qmodal"; }
      root.appendChild(w.modal);
    }
    const first = !f.isConnected && !w.placed;
    root.appendChild(f);
    if (first) {
      if (spec.w && spec.h) { f.style.width = Math.min(innerWidth, spec.w) + "px"; f.style.height = Math.min(innerHeight, spec.h + 33) + "px"; }
      requestAnimationFrame(() => {
        const r = f.getBoundingClientRect();
        let cx = innerWidth / 2, cy = innerHeight / 2;
        const p = spec.parent && WIN.get(spec.parent);
        if (p && !p.isMain && p.frame.isConnected) { const pr = p.frame.getBoundingClientRect(); cx = pr.left + pr.width / 2; cy = pr.top + pr.height / 2; }
        f.style.left = Math.max(0, Math.min(innerWidth - r.width, cx - r.width / 2)) + "px";
        f.style.top = Math.max(0, Math.min(innerHeight - r.height, cy - r.height / 2)) + "px";
        w.placed = true;
      });
    }
    applyState(n.id, spec.state || 0);
    raise(n.id);
  }
  function applyState(id, st) {
    const w = WIN.get(id); if (!w) return;
    const f = w.frame;
    f.classList.toggle("full", !!(st & 4));
    f.classList.toggle("max", !!(st & 2) && !(st & 4));
    if ((st & 4) && !document.fullscreenElement) { document.documentElement.requestFullscreen().catch(() => { }); }
    if (!(st & 4) && document.fullscreenElement && ![...WIN.values()].some(x => x.frame.classList.contains("full") && x.frame !== f)) { document.exitFullscreen().catch(() => { }); }
  }
  function hideWin(id) {
    const w = WIN.get(id); if (!w) return;
    if (w.frame.classList.contains("full") && document.fullscreenElement) document.exitFullscreen().catch(() => { });
    w.frame.remove();
    if (w.modal) w.modal.remove();
    closeMenus(true);
  }
  document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement) return;
    for (const [id, w] of WIN) if (w.frame.classList.contains("full")) { w.frame.classList.remove("full"); send(["wstate", id, 0]); send(["key", id, "down", 0x01000000, "", 0, false, false]); }
  });

  // ------------------------------------------------------------------------------------------- menus
  const MENUS = [];     // open popup chain: {id, el, root}
  let menuAnchor = null, menuRootId = 0, menuBarOpen = null;
  const MENUDATA = new Map();
  function openMenuFor(menuId, rect, where, isRoot = true, fromBar = null) {
    if (isRoot) closeMenus(false);
    menuAnchor = { menuId, rect, where, isRoot, fromBar };
    if (isRoot) menuRootId = menuId;
    send(["menu", menuId]);
  }
  function closeMenus(notify, actId) {
    const had = MENUS.length || menuAnchor;
    for (const m of MENUS) m.el.remove();
    MENUS.length = 0;
    if (menuBarOpen) { menuBarOpen.classList.remove("open"); menuBarOpen = null; }
    const rootId = menuRootId;
    menuAnchor = null;
    if (notify && had && rootId) send(["menuclose", rootId, actId || 0]);
    menuRootId = 0;
  }
  function renderMenu(menuId, items, tips, x, y, level, rectFor) {
    while (MENUS.length > level) MENUS.pop().el.remove();
    const el = document.createElement("div");
    el.className = "qmenu";
    el.style.zIndex = 100000 + level;
    const anyCk = items.some(i => i.ck);
    for (const it of items) {
      if (it.vis === false) continue;
      if (it.sep) {
        if (it.section) { const s = document.createElement("div"); s.className = "msec"; s.textContent = it.section; el.appendChild(s); }
        else { const s = document.createElement("div"); s.className = "msep"; el.appendChild(s); }
        continue;
      }
      const d = document.createElement("div");
      d.className = "mitem" + (it.en === false ? " dis" : "") + (it.ck && it.on ? " checked" : "");
      const [txt, sc0] = String(it.t || "").split("\t");
      const sc = it.sc || sc0 || "";
      d.innerHTML = (anyCk ? `<span class="ckm">${it.ck ? (it.on ? "✓" : "") : ""}</span>` : "") +
        `<span class="mt">${esc(mnemonic(txt))}</span>` + (it.sub ? '<span class="arrow">▸</span>' : (sc ? `<span class="sc">${esc(sc)}</span>` : ""));
      if (it.ic && bitmaps.has(it.ic)) { const c = iconCanvas(it.ic, [16, 16]); if (c) d.insertBefore(c, d.querySelector(".mt")); }
      if (tips && it.tip) d.title = it.tip;
      d.addEventListener("pointerenter", () => {
        el.querySelectorAll(".mitem.act").forEach(x => x.classList.remove("act"));
        d.classList.add("act");
        if (it.sub && it.en !== false) {
          const r = d.getBoundingClientRect();
          menuAnchor = { menuId: it.sub, rect: r, where: "right", isRoot: false, level: level + 1 };
          send(["menu", it.sub]);
        } else while (MENUS.length > level + 1) MENUS.pop().el.remove();
      });
      d.addEventListener("click", e => {
        e.stopPropagation();
        if (it.en === false || it.sub) return;
        closeMenus(true, it.id);
      });
      el.appendChild(d);
    }
    document.body.appendChild(el);
    const r = el.getBoundingClientRect();
    let L = x, T = y;
    if (rectFor) {
      if (rectFor.where === "right") { L = rectFor.rect.right - 2; T = rectFor.rect.top - 5; if (L + r.width > innerWidth) L = rectFor.rect.left - r.width + 2; }
      else { L = rectFor.rect.left; T = rectFor.rect.bottom; if (T + r.height > innerHeight) T = Math.max(0, rectFor.rect.top - r.height); }
    }
    L = Math.max(0, Math.min(innerWidth - r.width, L));
    T = Math.max(0, Math.min(innerHeight - r.height, T));
    el.style.left = L + "px"; el.style.top = T + "px";
    MENUS.push({ id: menuId, el });
  }
  document.addEventListener("pointerdown", e => {
    if (!MENUS.length && !menuAnchor) return;
    if (e.target.closest(".qmenu") || e.target.closest(".mbitem")) return;
    closeMenus(true);
  }, true);

  // ------------------------------------------------------------------------------------------- tooltips
  const tipEl = document.createElement("div");
  tipEl.className = "qtooltip"; tipEl.style.display = "none";
  document.body.appendChild(tipEl);
  let tipTimer = 0, tipFor = null;
  document.addEventListener("pointerover", e => {
    if (e.pointerType === "touch") return;         // a tap is a tap, not a question
    const t = e.target.closest("[data-tip]");
    if (t === tipFor) return;
    tipFor = t;
    clearTimeout(tipTimer);
    tipEl.style.display = "none";
    if (!t) return;
    tipTimer = setTimeout(() => {
      if (tipFor !== t || !t.isConnected) return;
      const txt = t.dataset.tip;
      if (/<[a-z][\s\S]*>/i.test(txt)) tipEl.innerHTML = txt; else tipEl.textContent = txt;
      tipEl.style.display = "block";
      const r = tipEl.getBoundingClientRect();
      let x = lastX + 14, y = lastY + 20;
      if (x + r.width > innerWidth) x = innerWidth - r.width - 4;
      if (y + r.height > innerHeight) y = lastY - r.height - 8;
      tipEl.style.left = x + "px"; tipEl.style.top = y + "px";
    }, 650);
  });
  let lastX = 0, lastY = 0;
  document.addEventListener("pointermove", e => { lastX = e.clientX; lastY = e.clientY; }, { passive: true });
  document.addEventListener("pointerdown", () => { clearTimeout(tipTimer); tipEl.style.display = "none"; }, true);

  // ------------------------------------------------------------------------------------------- keyboard & focus
  function widgetIdOf(el) { const w = el && el.closest && el.closest("[data-wid]"); return w ? +w.dataset.wid : 0; }
  function inText(el) { return el && (el.tagName === "INPUT" && !["checkbox", "radio", "button", "range", "color"].includes(el.type) || el.tagName === "TEXTAREA" || el.isContentEditable); }
  function menuKey(e) {        // arrows and Enter in an open menu
    const lv = MENUS.length - 1, m = MENUS[lv].el;
    const items = [...m.querySelectorAll(".mitem:not(.dis)")];
    const act = m.querySelector(".mitem.act");
    const go = d => { const i = items.indexOf(act), n = items[(i < 0 ? (d > 0 ? 0 : items.length - 1) : i + d + items.length) % items.length]; if (n) { items.forEach(x => x.classList.remove("act")); n.classList.add("act"); n.scrollIntoView({ block: "nearest" }); } };
    if (e.key === "ArrowDown") go(1);
    else if (e.key === "ArrowUp") go(-1);
    else if (e.key === "ArrowRight" && act) act.dispatchEvent(new PointerEvent("pointerenter"));
    else if (e.key === "ArrowLeft") { if (lv > 0) MENUS.pop().el.remove(); }
    else if (e.key === "Enter" || e.key === " ") { if (act) { if (act.querySelector(".arrow")) act.dispatchEvent(new PointerEvent("pointerenter")); else act.click(); } }
    else return false;
    e.preventDefault();
    return true;
  }
  function keyHandler(e, typ) {
    if (e.isComposing) return;
    if (typ === "down" && MENUS.length && e.key === "Escape") { closeMenus(true); e.preventDefault(); return; }
    const t = document.activeElement;
    if (typ === "down" && MENUS.length && menuKey(e)) return;
    if (typ === "down" && t && !e.ctrlKey && !e.metaKey && !e.altKey) {
      // things that are not real buttons answer to Enter; a fader answers to the arrows
      if (e.key === "Enter" && t.matches("label.qw, .tab, .mbitem")) { e.preventDefault(); t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true })); t.click(); return; }
      const sl = t.classList.contains("QSlider") && W.get(+t.dataset.wid);
      if (sl && sl.range && /^(Arrow|Page|Home|End)/.test(e.key) && !t.classList.contains("disabled")) {
        const s = sl.range, d = { ArrowRight: s.step, ArrowUp: s.step, ArrowLeft: -s.step, ArrowDown: -s.step, PageUp: s.page, PageDown: -s.page }[e.key];
        e.preventDefault();
        setRangeVal(sl, e.key === "Home" ? s.min : e.key === "End" ? s.max : s.val + (d || 0), true);
        return;
      }
    }
    const txt = inText(t) || (t && t.tagName === "SELECT");
    const k = qtKey(e);
    const m = mods(e);
    const ctrlish = e.ctrlKey || e.metaKey || e.altKey;
    const fkey = /^F\d{1,2}$/.test(e.key);
    const lister = txt && !ctrlish && t.dataset.pArrows && (e.key === "ArrowUp" || e.key === "ArrowDown");   // a search box that moves the list under it
    if (lister) e.preventDefault();
    if (txt && !lister && !ctrlish && !fkey && e.key !== "Escape" && !(e.key === "Enter" && t.tagName === "INPUT" && typ === "down" && false)) {
      if (!(typ === "down" && e.key === "Tab")) return;
    }
    if (txt && ctrlish && ["c", "v", "x", "a", "z", "y"].includes(e.key.toLowerCase()) && !e.altKey) return;
    if (typ === "down") {
      if (fkey || ctrlish && e.key.length === 1 || (!txt && [" ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown", "Backspace", "Delete"].includes(e.key)) || e.key === "Escape") {
        if (!(t && t.closest && t.closest(".QListWidget,.QTreeWidget") && ["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key))) e.preventDefault();
      }
      if (e.key === " " && t && t.tagName === "BUTTON") e.preventDefault();
    }
    const text = e.key.length === 1 ? e.key : (e.key === "Enter" ? "\r" : e.key === "Escape" ? "\u001b" : "");
    send(["key", widgetIdOf(t), typ, k, text, m, e.repeat, !!txt]);
  }
  window.addEventListener("keydown", e => keyHandler(e, "down"), true);
  window.addEventListener("keyup", e => { if (inText(document.activeElement) && !(e.ctrlKey || e.metaKey || e.altKey)) return; send(["key", widgetIdOf(document.activeElement), "up", qtKey(e), "", mods(e), false, inText(document.activeElement)]); }, true);
  document.addEventListener("focusin", e => send(["focus", widgetIdOf(e.target)]));
  window.addEventListener("resize", () => send(["view", innerWidth, innerHeight]));

  // ------------------------------------------------------------------------------------------- drag & drop files
  document.addEventListener("dragover", e => {
    if (!e.dataTransfer || ![...e.dataTransfer.types].includes("Files")) return;
    e.preventDefault(); e.dataTransfer.dropEffect = "copy";
  });
  document.addEventListener("drop", async e => {
    if (!e.dataTransfer || !e.dataTransfer.files.length) return;
    e.preventDefault();
    const target = widgetIdOf(e.target) || [...WIN.keys()].pop();
    const paths = [];
    const base = "/files/drop" + Date.now();
    for (const f of e.dataTransfer.files) {
      const p = `${base}/${f.name}`;
      await sendFile(p, new Uint8Array(await f.arrayBuffer()));
      paths.push(p);
    }
    await dataChain;
    const n = W.get(target);
    const r = n ? n.el.getBoundingClientRect() : { left: 0, top: 0 };
    send(["drop", target, paths, e.clientX - r.left, e.clientY - r.top, "drop"]);
  });

  // ------------------------------------------------------------------------------------------- files
  function acceptFrom(filter) {
    const exts = new Set();
    String(filter || "").replace(/\*\.([\w]+)/g, (_, x) => { if (x !== "*") exts.add("." + x.toLowerCase()); });
    return [...exts].join(",");
  }
  function filterList(filter) {
    return String(filter || "").split(";;").map(s => s.trim()).filter(Boolean);
  }
  function fileDialog(html, onOk, onCancel) {
    const d = document.createElement("div");
    d.className = "qfiledlg";
    d.innerHTML = `<div>${html}</div>`;
    document.body.appendChild(d);
    const close = () => d.remove();
    d.querySelector(".cancel").onclick = () => { close(); onCancel(); };
    d.querySelector(".go").onclick = () => { const r = onOk(d); if (r !== false) close(); };
    d.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Enter") d.querySelector(".go").click(); if (e.key === "Escape") d.querySelector(".cancel").click(); }, true);
    setTimeout(() => { const i = d.querySelector("input"); if (i) { i.focus(); i.select(); } }, 30);
    return d;
  }
  async function uploadFiles(rid, files, dirName) {
    const paths = [];
    const base = `/files/${rid}` + (dirName ? "/" + dirName : "");
    for (const f of files) {
      const rel = f.webkitRelativePath || f.name;
      const p = dirName ? `/files/${rid}/${rel}` : `${base}/${f.name}`;
      await sendFile(p, new Uint8Array(await f.arrayBuffer()));
      paths.push(p);
    }
    await dataChain;
    return paths;
  }
  function pickFiles(rid, spec) {
    const multi = spec.kind === "openmany";
    const run = () => {
      const inp = document.createElement("input");
      inp.type = "file"; inp.multiple = multi;
      const acc = acceptFrom(spec.filter);
      if (acc) inp.accept = acc;
      let done = false;
      inp.onchange = async () => { done = true; const files = [...inp.files]; if (!files.length) { send(["fileres", rid, null]); return; } busy(true, "Opening " + files.length + " file(s)…"); const p = await uploadFiles(rid, files); busy(false); send(["fileres", rid, p]); };
      inp.addEventListener("cancel", () => { if (!done) send(["fileres", rid, null]); });
      inp.click();
    };
    if (navigator.userActivation && !navigator.userActivation.isActive) {
      fileDialog(`<h3>${esc(spec.caption || "Open")}</h3><div class="hint">Choose ${multi ? "the files" : "the file"} to open${spec.filter ? " (" + esc(filterList(spec.filter)[0]) + ")" : ""}.</div><div class="row"><button class="cancel">Cancel</button><button class="go">Choose…</button></div>`,
        () => { run(); }, () => send(["fileres", rid, null]));
    } else run();
  }
  function saveFile(rid, spec) {
    const filters = filterList(spec.filter);
    let name = spec.name || "";
    if (!name) { const ext = acceptFrom(filters[0] || "").split(",")[0]; name = "Untitled" + (ext || ""); }
    const opts = filters.map((f, i) => `<option value="${i}">${esc(f)}</option>`).join("");
    fileDialog(`<h3>${esc(spec.caption || "Save as")}</h3>
      <label>File name<br><input class="fn" style="width:100%;box-sizing:border-box" value="${esc(name)}"></label>
      ${filters.length > 1 ? `<label>Save as type<br><select class="ft" style="width:100%">${opts}</select></label>` : ""}
      <div class="hint">The file is saved to your browser's Downloads folder.</div>
      <div class="row"><button class="cancel">Cancel</button><button class="go">Save</button></div>`,
      d => {
        let fn = d.querySelector(".fn").value.trim().replace(/[\\/:*?"<>|]/g, "_");
        if (!fn) return false;
        const ft = d.querySelector(".ft");
        const sel = ft ? filters[+ft.value] : (filters[0] || "");
        const ext = acceptFrom(sel).split(",")[0];
        if (ext && !/\.\w{1,5}$/.test(fn)) fn += ext;
        send(["fileres", rid, ["/export/" + fn], sel]);
      }, () => send(["fileres", rid, null]));
  }
  async function pickDir(rid, spec) {
    const MEDIA = /\.(mp3|wav|flac|ogg|oga|m4a|aac|aif|aiff|opus|wma|mid|midi|kar|json|txt|m3u|m3u8|pls|sf2|png|jpg|jpeg|webp|gif|zip|easymix|emx)$/i;
    const VIDEO = /\.(mp4|m4v|mov|mkv|avi|flv|f4v|webm|wmv|mpg|mpeg|3gp|ts|m2ts|ogv|asf)$/i;
    const go = async files => {
      if (!files.length) { send(["fileres", rid, null]); return; }
      const top = (files[0].webkitRelativePath || files[0].name).split("/")[0] || "folder";
      busy(true, "Reading the folder…");
      let total = 0;
      for (const f of files) {
        const rel = f.webkitRelativePath || f.name;
        const p = `/files/${rid}/${rel}`;
        if (MEDIA.test(f.name) && total + f.size < 1.5e9) { await sendFile(p, new Uint8Array(await f.arrayBuffer())); total += f.size; }
        else { await sendFile(p, new Uint8Array(0)); if (VIDEO.test(f.name)) VIDEOFILES.set(p, f); }
      }
      await dataChain;
      busy(false);
      send(["fileres", rid, [`/files/${rid}/${top}`]]);
    };
    const run = () => {
      const inp = document.createElement("input");
      inp.type = "file"; inp.webkitdirectory = true; inp.multiple = true;
      let done = false;
      inp.onchange = () => { done = true; go([...inp.files]); };
      inp.addEventListener("cancel", () => { if (!done) send(["fileres", rid, null]); });
      inp.click();
    };
    if (navigator.userActivation && !navigator.userActivation.isActive) {
      fileDialog(`<h3>${esc(spec.caption || "Choose a folder")}</h3><div class="hint">Pick the folder. The browser will ask you to allow reading it.</div><div class="row"><button class="cancel">Cancel</button><button class="go">Choose folder…</button></div>`,
        () => { run(); }, () => send(["fileres", rid, null]));
    } else run();
  }
  const VIDEOFILES = new Map();
  window.qtwVideoFile = p => VIDEOFILES.get(p);
  const VURLS = new Map();
  function videoUrl(p) {
    const f = VIDEOFILES.get(p); if (!f) return null;
    let u = VURLS.get(p); if (!u) { u = URL.createObjectURL(f); VURLS.set(p, u); }
    return u;
  }
  // lengths and thumbnails (answers the worker's "video" requests)
  function videoReq(id, q) {
    const url = videoUrl(q.path);
    if (!url) { reply(id, {}, null); return; }
    const v = document.createElement("video");
    v.muted = true; v.preload = "metadata"; v.playsInline = true;
    let done = false;
    const finish = (h, b) => { if (done) return; done = true; clearTimeout(to); reply(id, h, b); v.removeAttribute("src"); v.load(); };
    const to = setTimeout(() => finish({}, null), 15000);
    v.onerror = () => finish({ error: "unreadable" }, null);
    v.onloadedmetadata = () => {
      const dur = isFinite(v.duration) ? v.duration : 0;
      if (q.op === "probe") { finish({ dur }, null); return; }
      const t = Math.max(0, Math.min(q.a || 0, dur > 1 ? dur - 0.5 : 0));
      v.onseeked = () => {
        try {
          const W_ = q.b, H_ = q.c, c = document.createElement("canvas"); c.width = W_; c.height = H_;
          const x = c.getContext("2d", { willReadFrequently: true });
          x.fillStyle = "#000"; x.fillRect(0, 0, W_, H_);
          const vw = v.videoWidth || W_, vh = v.videoHeight || H_, k = Math.min(W_ / vw, H_ / vh);
          if (v.videoWidth) x.drawImage(v, (W_ - vw * k) / 2, (H_ - vh * k) / 2, vw * k, vh * k);
          const px = x.getImageData(0, 0, W_, H_).data, out = new Uint8Array(W_ * H_ * 3);
          for (let i = 0, j = 0; i < px.length; i += 4, j += 3) { out[j] = px[i]; out[j + 1] = px[i + 1]; out[j + 2] = px[i + 2]; }
          finish({ w: W_, h: H_ }, out);
        } catch (e) { finish({}, null); }
      };
      v.currentTime = t;
    };
    v.src = url;
  }
  // playing (one video at a time, placed over the picture widget)
  let VPLAY = null;
  function vEl() {
    if (!VPLAY) {
      const v = document.createElement("video");
      v.className = "qtwvideo"; v.playsInline = true;
      v.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:5;pointer-events:none";
      VPLAY = { v, gen: 0 };
      v.addEventListener("ended", () => send(["vend", VPLAY.gen]));
      v.addEventListener("error", () => { if (v.getAttribute("src")) send(["verr", VPLAY.gen, "The browser could not play this file (its format may not be supported - MP4/WebM work best)."]); });
    }
    return VPLAY;
  }

  let busyEl = null;
  function busy(on, text) {
    if (on) {
      if (!busyEl) { busyEl = document.createElement("div"); busyEl.className = "qtooltip"; busyEl.setAttribute("role", "status"); busyEl.style.cssText = "left:50%;top:12px;transform:translateX(-50%);display:block"; }
      busyEl.textContent = text || "Working…"; document.body.appendChild(busyEl);
    } else if (busyEl) busyEl.remove();
  }

  // ------------------------------------------------------------------------------------------- sound decoding
  function sniffRate(b) {
    const u = b instanceof Uint8Array ? b : new Uint8Array(b);
    const s4 = (o) => String.fromCharCode(u[o], u[o + 1], u[o + 2], u[o + 3]);
    if (s4(0) === "fLaC") return (u[18] << 12) | (u[19] << 4) | (u[20] >> 4);
    if (s4(0) === "RIFF" && s4(8) === "WAVE") { let o = 12; while (o + 8 < u.length) { const id = s4(o), sz = u[o + 4] | (u[o + 5] << 8) | (u[o + 6] << 16) | (u[o + 7] << 24); if (id === "fmt ") return u[o + 12] | (u[o + 13] << 8) | (u[o + 14] << 16) | (u[o + 15] << 24); o += 8 + sz + (sz & 1); } }
    if (s4(0) === "OggS") {
      for (let i = 0; i < Math.min(u.length - 20, 400); i++) {
        if (u[i] === 0x01 && String.fromCharCode(...u.subarray(i + 1, i + 7)) === "vorbis") return u[i + 12] | (u[i + 13] << 8) | (u[i + 14] << 16) | (u[i + 15] << 24);
        if (String.fromCharCode(...u.subarray(i, i + 8)) === "OpusHead") return 48000;
      }
    }
    // MP3: skip ID3, find a frame header
    let o = 0;
    if (s4(0).startsWith("ID3")) o = 10 + ((u[6] & 127) << 21 | (u[7] & 127) << 14 | (u[8] & 127) << 7 | (u[9] & 127));
    for (let i = o; i < Math.min(u.length - 4, o + 65536); i++) {
      if (u[i] === 0xff && (u[i + 1] & 0xe0) === 0xe0) {
        const ver = (u[i + 1] >> 3) & 3, layer = (u[i + 1] >> 1) & 3, sri = (u[i + 2] >> 2) & 3, br = u[i + 2] >> 4;
        if (layer === 0 || sri === 3 || br === 15 || br === 0 || ver === 1) continue;
        const base = [44100, 48000, 32000][sri];
        return ver === 3 ? base : ver === 2 ? base / 2 : base / 4;
      }
    }
    // MP4/M4A: the audio track's time scale (mdhd) is its sample rate
    for (let i = 0; i < Math.min(u.length - 32, 4 << 20); i++) {
      if (u[i] === 0x6d && u[i + 1] === 0x70 && u[i + 2] === 0x34 && u[i + 3] === 0x61) {   // 'mp4a' sample entry
        const r = (u[i + 28] << 8) | u[i + 29];
        if (r >= 8000 && r <= 96000) return r;
      }
    }
    return 44100;
  }
  async function decodeAudio(id, bytes) {
    try {
      const sr = Math.max(8000, Math.min(96000, sniffRate(bytes) || 44100));
      const ctx = new OfflineAudioContext(2, 1, sr);
      const ab = await ctx.decodeAudioData(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
      const ch = Math.min(2, ab.numberOfChannels), n = ab.length;
      const out = new Float32Array(n * ch);
      const c0 = ab.getChannelData(0), c1 = ch > 1 ? ab.getChannelData(1) : null;
      if (ch === 1) out.set(c0); else for (let i = 0; i < n; i++) { out[2 * i] = c0[i]; out[2 * i + 1] = c1[i]; }
      await reply(id, { sr: ab.sampleRate, ch, frames: n }, out);
    } catch (err) {
      await reply(id, { error: "The browser could not read this sound file (" + (err && err.message || err) + ")." }, null);
    }
  }

  // ------------------------------------------------------------------------------------------- audio output
  let actx = null, anode = null, audioSR = 0;
  const WORKLET = `class R extends AudioWorkletProcessor{constructor(o){super();this.r=new Float32Array(o.processorOptions.ring);this.c=new Int32Array(o.processorOptions.rctl);this.cap=this.r.length>>1}
process(i,o){const L=o[0][0],Rr=o[0][1]||o[0][0];const c=this.c;let w=Atomics.load(c,0),r=Atomics.load(c,1);const n=L.length;let k=0;
if(Atomics.load(c,3)===1){for(;k<n&&r<w;k++,r++){const p=(r%this.cap)*2;L[k]=this.r[p];Rr[k]=this.r[p+1];}Atomics.store(c,1,r);}
for(;k<n;k++){L[k]=0;Rr[k]=0;}return true}}registerProcessor('ring',R);`;
  async function audioOn(sr) {
    if (actx && audioSR === sr) { if (actx.state !== "running") actx.resume().catch(() => { }); return; }
    if (actx) { try { actx.close(); } catch (e) { } }
    audioSR = sr;
    actx = new AudioContext({ sampleRate: sr, latencyHint: "interactive" });
    const url = URL.createObjectURL(new Blob([WORKLET], { type: "text/javascript" }));
    await actx.audioWorklet.addModule(url);
    anode = new AudioWorkletNode(actx, "ring", { outputChannelCount: [2], processorOptions: { ring: ringSab, rctl: rctlSab } });
    anode.connect(actx.destination);
    rctl[4] = Math.round(((actx.baseLatency || 0) + (actx.outputLatency || 0)) * 1000);
    if (actx.state !== "running") actx.resume().catch(() => { });
  }
  const resumeAudio = () => { if (actx && actx.state !== "running") actx.resume().catch(() => { }); };
  document.addEventListener("pointerdown", resumeAudio, true);
  document.addEventListener("keydown", resumeAudio, true);

  // ------------------------------------------------------------------------------------------- microphone
  // The recorder runs on the sound thread and notes how far the music had played (rctl[1], the reader of the ring buffer), so
  // the program can work out which moment of the song each recorded sample belongs to.
  const MICLET = `class M extends AudioWorkletProcessor{constructor(o){super();this.c=new Int32Array(o.processorOptions.rctl);this.on=false;this.N=2048;this.b=new Float32Array(this.N);this.k=0;this.pk=0;this.n=0;this.s=null;this.r0=-1;
this.port.onmessage=e=>{if(e.data==='rec'){this.on=true;this.k=0;this.n=0;this.s=null;this.r0=Atomics.load(this.c,1);}else if(e.data==='stop'){this.flush();this.on=false;this.port.postMessage({end:1,sync:this.s,n:this.n});}}}
flush(){if(this.k){const a=this.b.slice(0,this.k);this.port.postMessage({pcm:this.on?a:null,pk:this.pk},[a.buffer]);this.k=0;this.pk=0;}}
process(i){const ch=i[0];if(!ch||!ch.length)return true;const n=ch[0].length;
if(this.on&&!this.s&&Atomics.load(this.c,3)===1){const r=Atomics.load(this.c,1);if(r>0&&r!==this.r0)this.s=[this.n,r];}
for(let j=0;j<n;j++){let v=0;for(let c=0;c<ch.length;c++)v+=ch[c][j];v/=ch.length;this.b[this.k++]=v;const a=v<0?-v:v;if(a>this.pk)this.pk=a;if(this.on)this.n++;if(this.k===this.N)this.flush();}
return true}}registerProcessor('mic',M);`;
  const MIC_WHY = {
    NotAllowedError: "The browser did not allow the microphone.  Allow it for this page (the icon beside the address), then press Try again.",
    NotFoundError: "No microphone was found.  Plug one in, then press Try again.",
    NotReadableError: "The microphone is busy.  Close the other program that is using it, then press Try again."
  };
  const MIC_MAX = 30 * 60;                       // seconds; a forgotten recording must not fill the memory
  let MIC = null, micGen = 0;
  function micClose() {
    micGen++;
    const m = MIC; MIC = null;
    if (!m) return;
    m.stream.getTracks().forEach(t => { t.onended = null; t.stop(); });
    m.ctx.close().catch(() => { });
  }
  async function micOpen(sr) {
    micClose();
    const gen = micGen;
    let stream = null, ctx = null;
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("This browser cannot record on this page.");
      // music, not a phone call: none of the clean-up that calls use
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      if (gen !== micGen) { stream.getTracks().forEach(t => t.stop()); return; }
      const url = URL.createObjectURL(new Blob([MICLET], { type: "text/javascript" }));
      const wire = async rate => {
        const c = rate ? new AudioContext({ sampleRate: rate, latencyHint: "interactive" }) : new AudioContext({ latencyHint: "interactive" });
        try {
          await c.audioWorklet.addModule(url);
          const src = c.createMediaStreamSource(stream);
          const node = new AudioWorkletNode(c, "mic", { numberOfOutputs: 0, processorOptions: { rctl: rctlSab } });
          src.connect(node);
          return [c, node, src];
        } catch (e) { c.close().catch(() => { }); throw e; }
      };
      let node, src;
      try { [ctx, node, src] = await wire(sr); } catch (e) { [ctx, node, src] = await wire(0); }      // (some browsers insist on the microphone's own rate)
      URL.revokeObjectURL(url);
      if (gen !== micGen) { stream.getTracks().forEach(t => t.stop()); ctx.close().catch(() => { }); return; }
      if (ctx.state !== "running") ctx.resume().catch(() => { });
      const m = MIC = { stream, ctx, node, src, parts: [], n: 0, rec: false, lv: [], last: 0 };
      node.port.onmessage = async e => {
        const d = e.data;
        if (MIC !== m) return;
        if (d.end) { m.rec = false; await micDone(m, d); return; }
        if (d.pcm && m.rec) { m.parts.push(d.pcm); m.n += d.pcm.length; }
        m.lv.push(+d.pk.toFixed(3));
        const now = performance.now();
        if (now - m.last > 60) { m.last = now; send(["mic", "level", m.lv.splice(0), m.n, ctx.sampleRate]); }
        if (m.rec && m.n > MIC_MAX * ctx.sampleRate) { m.rec = false; node.port.postMessage("stop"); }
      };
      stream.getTracks()[0].onended = () => { if (MIC === m) { micClose(); send(["mic", "error", "The microphone was unplugged or switched off."]); } };
      send(["mic", "ready"]);
    } catch (err) {
      if (stream) stream.getTracks().forEach(t => t.stop());
      if (gen === micGen) send(["mic", "error", MIC_WHY[err && err.name] || "The microphone could not be opened (" + (err && err.message || err) + ")."]);
    }
  }
  async function micDone(m, d) {
    const all = new Float32Array(m.n);
    let o = 0;
    for (const p of m.parts) { all.set(p, o); o += p.length; }
    m.parts = []; m.n = 0;
    const path = "/files/mic/take" + Date.now() + ".f32";
    const set = m.stream.getTracks()[0].getSettings ? m.stream.getTracks()[0].getSettings() : {};
    // from the ring buffer to the ear, and from the mouth to the recorder
    const out = actx ? (actx.baseLatency || 0) + (actx.outputLatency || 0) : 0, inn = (typeof set.latency === "number" ? set.latency : 0.01) + (m.ctx.baseLatency || 0);
    await sendFile(path, new Uint8Array(all.buffer));
    send(["mic", "done", path, m.ctx.sampleRate, d.sync ? d.sync[0] : 0, d.sync ? d.sync[1] : -1, Math.min(0.5, out + inn)]);
  }
  function mic(cmd, sr) {
    if (cmd === "open") micOpen(sr);
    else if (cmd === "rec" && MIC) { MIC.parts = []; MIC.n = 0; MIC.rec = true; MIC.node.port.postMessage("rec"); }
    else if (cmd === "stop" && MIC) MIC.node.port.postMessage("stop");
    else if (cmd === "close") micClose();
  }
  let guarded = false;                           // there is unsaved work the program cannot bring back by itself
  window.addEventListener("beforeunload", e => { if (guarded) { e.preventDefault(); e.returnValue = ""; } });

  // ------------------------------------------------------------------------------------------- persistence (IndexedDB)
  function idb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open("easymix-web", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("files");
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function loadSaved() {
    try {
      const db = await idb();
      return await new Promise(res => {
        const out = [];
        const tx = db.transaction("files").objectStore("files").openCursor();
        tx.onsuccess = () => { const c = tx.result; if (c) { out.push([c.key, c.value]); c.continue(); } else res(out); };
        tx.onerror = () => res(out);
      });
    } catch (e) { return []; }
  }
  async function persist(path, data) {
    try { const db = await idb(); db.transaction("files", "readwrite").objectStore("files").put(data, path); } catch (e) { }
  }
  function download(name, data) {
    const ext = (name.split(".").pop() || "").toLowerCase();
    const types = { mp3: "audio/mpeg", wav: "audio/wav", flac: "audio/flac", mid: "audio/midi", midi: "audio/midi", json: "application/json", txt: "text/plain", png: "image/png", mp4: "video/mp4", webm: "video/webm", zip: "application/zip" };
    const url = URL.createObjectURL(new Blob([data], { type: types[ext] || "application/octet-stream" }));
    const a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    busy(true, "Saved " + name + " to your Downloads folder"); setTimeout(() => busy(false), 2500);
  }

  // ------------------------------------------------------------------------------------------- applying ops
  function nodeOf(id) { return W.get(id); }
  function attachItem(L, it, index) {
    let el;
    if (it.t === "w") { const n = W.get(it.id); if (!n) return; el = n.el; n.inLay = L.id; }
    else if (it.t === "l") { const sub = LAY.get(it.id); if (!sub) return; el = sub.el; sub.parent = L.id; }
    else { el = document.createElement("div"); el.className = "spacer"; if (it.t === "px") { el.style.flex = "0 0 " + it.n + "px"; if (L.kind === "h") el.style.width = it.n + "px"; else el.style.height = it.n + "px"; } if (it.t === "sp") { el.style.minWidth = it.w + "px"; el.style.minHeight = it.h + "px"; } if (it.t === "s") el.style.flexBasis = "0"; }
    it.el = el;
    // remove an older entry of the same widget/layout from this or another layout
    for (const [lid, LL] of LAY) {
      const k = LL.items.findIndex(x => x.el === el && x !== it);
      if (k >= 0) { LL.items.splice(k, 1); if (lid !== L.id) needRelayout(LL); }
    }
    if (index === undefined || index < 0 || index > L.items.length) index = L.items.length;
    L.items.splice(index, 0, it);
    const next = L.items[index + 1];
    if (L.kind === "stack") el.classList.toggle("cur", L.items.indexOf(it) === (L.cur || 0));
    L.el.insertBefore(el, next && next.el && next.el.parentNode === L.el ? next.el : null);
    needRelayout(L);
  }

  const OPS = {
    new(id, kind, classes, pycls, flags, ev) { mkEl(id, kind, classes, pycls, flags, ev); },
    del(id) { const n = W.get(id); if (!n) return; hideWin(id); n.el.remove(); ro.unobserve(n.el); W.delete(id); const st = widgetStyles.get(id); if (st) { st.remove(); widgetStyles.delete(id); } },
    on(id, name) { const n = W.get(id); if (n) n.el.dataset.on = name; },
    attr(id, k, v) { const n = W.get(id); if (n) n.el.setAttribute("data-p-" + k, v); },
    qss(id, s) { setWidgetQss(id, s); },
    appqss(s) { setAppQss(s); },
    appfont(css) { document.body.style.font = css; },
    tip(id, t) { const n = W.get(id); if (!n) return; if (t) n.el.dataset.tip = t; else delete n.el.dataset.tip; },
    aria(id, t) { const n = W.get(id); if (n) n.el.setAttribute("aria-label", t); },
    font(id, css) { const n = W.get(id); if (!n) return; n.fontCss = css; n.el.style.setProperty("--wfont", css); n.el.setAttribute("data-font", "1"); },
    css(id, kv) {
      const n = W.get(id); if (!n) return;
      n.css = Object.assign(n.css || {}, kv);
      const c = n.css; let s = "";
      if (c.minw) s += `min-width:${c.minw}px;`;
      if (c.minh) s += `min-height:${c.minh}px;`;
      if (c.maxw !== undefined && c.maxw < 16777215) s += `max-width:${c.maxw}px;`;
      if (c.maxh !== undefined && c.maxh < 16777215) s += `max-height:${c.maxh}px;`;
      if (c.fixw) s += `width:${c.fixw}px;min-width:${c.fixw}px;max-width:${c.fixw}px;flex-grow:0;flex-shrink:0;`;
      if (c.fixh) s += `height:${c.fixh}px;min-height:${c.fixh}px;max-height:${c.fixh}px;`;
      if (c.pad !== undefined) s += `padding:${c.pad}px;`;
      if (c.minch) s += `min-width:${c.minch}ch;`;
      n.fixed = [!!c.fixw, !!c.fixh];
      n.sizeCss = s;
      applyInline(n);
      const L = parentLayoutOf(n.el); if (L) needRelayout(L);
      const w = WIN.get(id);
      if (w && !w.isMain && (c.fixw || c.fixh)) { if (c.fixw) w.frame.style.width = c.fixw + "px"; if (c.fixh) w.frame.style.height = (c.fixh + 33) + "px"; }
    },
    cmar(id, m) { const n = W.get(id); if (n) { n.extraCss = `;padding:${m[1]}px ${m[2]}px ${m[3]}px ${m[0]}px`; applyInline(n); } },
    pol(id, h, v, hs, vs) { const n = W.get(id); if (!n) return; n.pol = [h, v]; const L = parentLayoutOf(n.el); if (L) needRelayout(L); },
    vis(id, v) {
      const n = W.get(id); if (!n) return;
      n.el.classList.toggle("hidden", !v);
      const L = parentLayoutOf(n.el); if (L) needRelayout(L);
    },
    en(id, v) { const n = W.get(id); if (!n) return; n.el.classList.toggle("disabled", !v); if ("disabled" in n.el) n.el.disabled = !v; if (n.inp) n.inp.disabled = !v; },
    focus(id) { const n = W.get(id); if (!n) return; const t = n.inp || n.el; if (t.tabIndex < 0 && !/INPUT|SELECT|TEXTAREA|BUTTON/.test(t.tagName)) t.tabIndex = -1; try { t.focus({ preventScroll: true }); } catch (e) { } },
    blurw(id) { const n = W.get(id); if (n && n.el.contains(document.activeElement)) document.activeElement.blur(); },
    fpol() { },
    cur(id, c) { const n = W.get(id); if (n) n.el.style.cursor = c < 0 ? "" : (CURSORS[c] || ""); },
    cursor(c) { document.body.style.cursor = c < 0 ? "" : (CURSORS[c] || ""); root.style.cursor = c < 0 ? "" : (CURSORS[c] || ""); },
    track(id, v) { const n = W.get(id); if (n) n.track = !!v; },
    drops(id, v) { const n = W.get(id); if (n) n.drops = !!v; },
    ctxm(id, p) { const n = W.get(id); if (n) n.ctx = p === 3 || p === 2; },
    nomouse(id, v) { const n = W.get(id); if (n) n.el.classList.toggle("nomouse", !!v); },
    opacity(id, o) { const w = WIN.get(id); if (w) w.frame.style.opacity = o; },
    frame(id, s) { const n = W.get(id); if (!n) return; n.el.classList.toggle("hline", s === 4); n.el.classList.toggle("vline", s === 5); },
    adjust() { },
    child(pid, id) {
      const p = W.get(pid), n = W.get(id); if (!p || !n) return;
      if (n.el.parentElement && n.el.parentElement.classList.contains("L")) return;
      n.pos = n.pos || [0, 0];
      n.posCss = `;position:absolute;left:${n.pos[0]}px;top:${n.pos[1]}px` + (n.wanted ? `;width:${n.wanted[0]}px;height:${n.wanted[1]}px` : "");
      applyInline(n);
      (p.kind === "main" ? p.el.querySelector(".central") : p.el).appendChild(n.el);
    },
    detach(id) { const n = W.get(id); if (!n) return; const L = parentLayoutOf(n.el); n.el.remove(); if (L) { L.items = L.items.filter(it => it.el !== n.el); needRelayout(L); } },
    move(id, x, y) {
      const w = WIN.get(id);
      if (w && !w.isMain) { w.frame.style.left = x + "px"; w.frame.style.top = y + "px"; w.placed = true; return; }
      const n = W.get(id); if (n) { n.pos = [x, y]; if (n.posCss) { n.posCss = `;position:absolute;left:${x}px;top:${y}px` + (n.wanted ? `;width:${n.wanted[0]}px;height:${n.wanted[1]}px` : ""); applyInline(n); } }
    },
    resize(id, w, h) {
      const win = WIN.get(id);
      if (win && !win.isMain) { win.frame.style.width = Math.min(innerWidth, w) + "px"; win.frame.style.height = Math.min(innerHeight, h + 33) + "px"; return; }
      const n = W.get(id);
      if (n) { n.wanted = [w, h]; if (n.posCss) { const p = n.pos || [0, 0]; n.posCss = `;position:absolute;left:${p[0]}px;top:${p[1]}px;width:${w}px;height:${h}px`; applyInline(n); } }
    },
    win(id, spec) { const n = W.get(id); if (n) { showWin(n, spec); if (!booted) requestAnimationFrame(bootDone); } },
    unwin(id) { hideWin(id); },
    raise(id) { raise(id); },
    title(id, t) { const w = WIN.get(id); if (w) { if (w.isMain) document.title = t; else w.frame.querySelector(".tt").textContent = t; } },
    wflags(id, f) { const w = WIN.get(id); if (w && !w.isMain) w.frame.classList.toggle("frameless", !!(f & 0x800)); },
    wstate(id, st) { applyState(id, st); },
    // layouts
    lnew(lid, kind) {
      const el = document.createElement("div");
      el.className = "L L" + (kind === "stack" ? "stack" : kind === "flow" ? "flow" : kind);
      el.dataset.lid = lid;
      LAY.set(lid, { id: lid, el, kind, items: [], cur: 0 });
    },
    setlay(wid, lid) {
      const n = W.get(wid), L = LAY.get(lid); if (!n || !L) return;
      L.owner = wid;
      n.el.classList.add("haslay");
      const host = n.kind === "main" ? n.el.querySelector(".central") : n.el;
      host.appendChild(L.el);
    },
    lunset(wid) { const n = W.get(wid); if (!n) return; n.el.querySelectorAll(":scope > .L").forEach(x => x.remove()); },
    lmar(lid, m) { const L = LAY.get(lid); if (L) L.el.style.padding = `${m[1]}px ${m[2]}px ${m[3]}px ${m[0]}px`; },
    lsp(lid, h, v) { const L = LAY.get(lid); if (!L) return; if (h !== null) L.el.style.columnGap = h + "px"; if (v !== null) L.el.style.rowGap = v + "px"; },
    lkind(lid, k) { const L = LAY.get(lid); if (!L) return; L.kind = k; L.el.className = "L L" + k; needRelayout(L); },
    ladd(lid, spec, index) {
      const L = LAY.get(lid); if (!L) return;
      const t = spec[0];
      const it = { t };
      if (t === "w" || t === "l") { it.id = spec[1]; it.stretch = spec[2] || 0; it.align = spec[3] || 0; if (spec.length > 4) { it.r = spec[4]; it.c = spec[5]; it.rs = spec[6]; it.cs = spec[7]; } }
      else if (t === "s") { it.stretch = spec[1] || 0; }
      else if (t === "px") { it.n = spec[1]; }
      else if (t === "sp") { it.w = spec[1]; it.h = spec[2]; it.hp = spec[3]; it.vp = spec[4]; if (spec.length > 5) { it.r = spec[5]; it.c = spec[6]; it.rs = spec[7]; it.cs = spec[8]; } }
      if (t === "w") { const n = W.get(it.id); if (n && n.posCss) { n.posCss = ""; applyInline(n); } }
      attachItem(L, it, index);
    },
    ltake(lid, i) { const L = LAY.get(lid); if (!L) return; const it = L.items.splice(i, 1)[0]; if (it && it.el) { if (it.t !== "w" && it.t !== "l") it.el.remove(); else it.el.remove(); } needRelayout(L); },
    lstr(lid, i, s) { const L = LAY.get(lid); if (L && L.items[i]) { L.items[i].stretch = s; needRelayout(L); } },
    lal(lid, a) {
      const L = LAY.get(lid); if (!L) return;
      if (a & 0x20) L.el.style.justifyContent = L.kind === "v" ? "flex-start" : L.el.style.justifyContent;
      if (a & 0x84) L.el.style.alignItems = "center";
      if (L.kind === "v" && a & 0x20) L.el.style.justifyContent = "flex-start";
      if (L.kind === "h" && a & 1) L.el.style.justifyContent = "flex-start";
      if (L.kind === "h" && a & 4) L.el.style.justifyContent = "center";
    },
    lalw(lid, wid, a) { const L = LAY.get(lid); if (!L) return; const it = L.items.find(x => x.t === "w" && x.id === wid); if (it) { it.align = a; needRelayout(L); } },
    gcs(lid, c, s) { const L = LAY.get(lid); if (!L) return; (L.colStretch = L.colStretch || {})[c] = s; needRelayout(L); },
    grs(lid, r, s) { const L = LAY.get(lid); if (!L) return; (L.rowStretch = L.rowStretch || {})[r] = s; needRelayout(L); },
    gcm(lid, c, w) { const L = LAY.get(lid); if (!L) return; (L.colMin = L.colMin || {})[c] = w; needRelayout(L); },
    grm(lid, r, h) { const L = LAY.get(lid); if (!L) return; (L.rowMin = L.rowMin || {})[r] = h; needRelayout(L); },
    flal() { },
    hint(id, w, h) { const n = W.get(id); if (!n) return; if (w > 0) n.el.style.setProperty("--hintw", w + "px"); if (h > 0) n.el.style.setProperty("--hinth", h + "px"); n.hintW = w; n.hintH = h; },
    lcur(lid, i) { const L = LAY.get(lid); if (!L) return; L.cur = i; L.items.forEach((it, k) => it.el && it.el.classList.toggle("cur", k === i)); },
    // painted widgets
    bmp(id, key) {
      const n = W.get(id); if (!n || !n.canvas) return;
      const bm = bitmaps.get(key); if (!bm) return;
      const c = n.canvas;
      if (c.width !== bm.width || c.height !== bm.height) { c.width = bm.width; c.height = bm.height; }
      if (!n.ctx2) n.ctx2 = c.getContext("bitmaprenderer");
      n.ctx2.transferFromImageBitmap(bm);
      bitmaps.delete(key);
    },
    // per-kind properties
    p(id, key, val) { const n = W.get(id); if (n) setProp(n, key, val); },
    items(id, list, cur) { const n = W.get(id); if (n) { renderList(n, list, cur); seen(n); } },
    iicon(id, iid, key) {
      const n = W.get(id); if (!n) return;
      const d = n.el.querySelector(`.item[data-iid="${iid}"]`); if (!d) return;
      const c = iconCanvas(key, n.iconsize || (n.viewmode === 1 ? [64, 64] : [16, 16])), old = d.querySelector("canvas");
      if (c) { if (old) old.replaceWith(c); else d.insertBefore(c, d.querySelector(".it")); }
    },
    titems(id, list, cur) { const n = W.get(id); if (n) { n.titems = list; renderTree(n, list, cur); } },
    cols(id, spec) { const n = W.get(id); if (n) { n.cols = spec; if (n.titems) renderTree(n, n.titems, n.cur); } },
    stack(id, pages, cur) {
      const n = W.get(id); if (!n) return;
      pages.forEach((pid, i) => { const p = W.get(pid); if (!p) return; if (p.posCss) { p.posCss = ""; applyInline(p); } if (p.el.parentElement !== n.el) n.el.appendChild(p.el); p.el.classList.toggle("cur", i === cur); });
      n.pages = pages;
    },
    tabs(id, tabs, cur) {
      const n = W.get(id); if (!n) return;
      const bar = n.el.querySelector(":scope > .tabbar"), pagesEl = n.el.querySelector(":scope > .tabpages");
      const hadFocus = bar.contains(document.activeElement);
      bar.textContent = "";
      tabs.forEach((t, i) => {
        const [pid, label, ic, tip, en, vis] = t;
        const b = document.createElement("div");
        b.className = "tab" + (i === cur ? " selected" : "") + (en ? "" : " dis");
        b.tabIndex = en ? 0 : -1;
        if (!vis) b.style.display = "none";
        if (ic) { const c = iconCanvas(ic); if (c) b.appendChild(c); }
        b.appendChild(document.createTextNode(mnemonic(label)));
        if (tip) b.dataset.tip = tip;
        b.addEventListener("click", () => send(["tab", id, i]));
        bar.appendChild(b);
        if (i === cur) { if (hadFocus) b.focus(); if (bar.scrollWidth > bar.clientWidth) bar.scrollLeft = b.offsetLeft - 16; }
        const p = W.get(pid);
        if (p) { if (p.posCss) { p.posCss = ""; applyInline(p); } if (p.el.parentElement !== pagesEl) pagesEl.appendChild(p.el); p.el.classList.toggle("cur", i === cur); }
      });
    },
    split(id, or, parts, sizes, stretch, hw) {
      const n = W.get(id); if (!n) return;
      n.el.dataset.or = String(or);
      n.el.querySelectorAll(":scope > .splithandle").forEach(h => h.remove());
      parts.forEach((pid, i) => {
        const p = W.get(pid); if (!p) return;
        if (p.posCss) { p.posCss = ""; applyInline(p); }
        if (i > 0) {
          const h = document.createElement("div");
          h.className = "splithandle";
          h.style[or === 1 ? "width" : "height"] = (hw || 5) + "px";
          wireSplitHandle(n, h, i);
          n.el.appendChild(h);
        }
        n.el.appendChild(p.el);
        let grow = 1;
        if (sizes && sizes.length === parts.length) grow = Math.max(0.0001, sizes[i]);
        else if (stretch && Object.keys(stretch).length) grow = stretch[String(i)] || 0;
        p.el.style.flex = `${grow} 1 0px`;
      });
      n.parts = parts;
    },
    scrollw(id, cid) {
      const n = W.get(id), c = W.get(cid); if (!n || !c) return;
      n.el.textContent = "";
      c.el.classList.add("sacontent");
      if (c.posCss) { c.posCss = ""; applyInline(c); }
      n.el.appendChild(c.el);
    },
    scrollinto(id) { const n = W.get(id); if (n) n.el.scrollIntoView({ block: "nearest" }); },
    // main window
    mwpart(id, part, cid) {
      const n = W.get(id), c = W.get(cid); if (!n || !c) return;
      if (c.posCss) { c.posCss = ""; applyInline(c); }
      const central = n.el.querySelector(":scope > .central");
      if (part === "menubar") n.el.insertBefore(c.el, n.el.firstChild);
      else if (part === "toolbar") n.el.insertBefore(c.el, central);
      else if (part === "status") n.el.appendChild(c.el);
      else if (part === "central") { central.textContent = ""; central.appendChild(c.el); }
    },
    menubar(id, items) {
      const n = W.get(id); if (!n) return;
      const corner = n.el.querySelector(":scope > .mbcorner");
      n.el.querySelectorAll(":scope > .mbitem").forEach(x => x.remove());
      for (const [mid, title, vis, en, aid] of items) {
        if (!vis) continue;
        const d = document.createElement("div");
        d.className = "mbitem" + (en ? "" : " dis"); d.tabIndex = 0;
        d.textContent = mnemonic(title);
        const open = () => {
          if (!mid) { send(["act", aid]); return; }
          closeMenus(true);
          menuBarOpen = d; d.classList.add("open");
          openMenuFor(mid, d.getBoundingClientRect(), "below", true, d);
          menuBarOpen = d; d.classList.add("open");
        };
        d.addEventListener("pointerdown", e => { e.preventDefault(); if (menuBarOpen === d) { closeMenus(true); return; } open(); });
        d.addEventListener("pointerenter", () => { if (menuBarOpen && menuBarOpen !== d) open(); });
        n.el.insertBefore(d, corner || null);
      }
    },
    mbcorner(id, cid) { const n = W.get(id), c = W.get(cid); if (!n || !c) return; let h = n.el.querySelector(":scope > .mbcorner"); if (!h) { h = document.createElement("div"); h.className = "mbcorner"; n.el.appendChild(h); } h.appendChild(c.el); },
    menuc(mid, items, tips) {
      MENUDATA.set(mid, items);
      if (!menuAnchor || menuAnchor.menuId !== mid) return;
      const a = menuAnchor;
      const level = a.isRoot ? 0 : (a.level || MENUS.length);
      if (a.isRoot) menuRootId = mid;
      renderMenu(mid, items, tips, a.rect.left, a.rect.bottom, level, a);
      if (a.fromBar) { menuBarOpen = a.fromBar; a.fromBar.classList.add("open"); }
    },
    popup(mid, x, y, items, tips) {
      closeMenus(true);
      menuRootId = mid;
      menuAnchor = { menuId: mid, rect: { left: x, top: y, right: x, bottom: y }, where: "below", isRoot: true };
      renderMenu(mid, items, tips, x, y, 0, null);
    },
    unpopup(mid) { if (menuRootId === mid) closeMenus(false); },
    qssmenu() { },
    // status bar
    sbmsg(id, t) { const n = W.get(id); if (n) n.el.querySelector(".sbmsg").textContent = t; },
    sbadd(id, cid, perm, stretch) { const n = W.get(id), c = W.get(cid); if (!n || !c) return; if (c.posCss) { c.posCss = ""; applyInline(c); } if (perm) n.el.appendChild(c.el); else n.el.insertBefore(c.el, n.el.querySelector(".sbmsg").nextSibling); },
    // misc
    clip(t) { if (navigator.clipboard) navigator.clipboard.writeText(t).catch(() => { }); },
    openurl(u) { window.open(u, "_blank", "noopener"); },
    beep() { },
    mic(cmd, sr) { mic(cmd, sr); },
    guard(on) { guarded = !!on; },
    tooltip(x, y, t) { if (!t) { tipEl.style.display = "none"; return; } tipEl.textContent = t; tipEl.style.display = "block"; tipEl.style.left = x + "px"; tipEl.style.top = (y + 16) + "px"; clearTimeout(tipTimer); tipTimer = setTimeout(() => tipEl.style.display = "none", 4000); },
    vplay(gen, path, start, vol, video) {
      const P = vEl(), v = P.v, url = videoUrl(path);
      P.gen = gen;
      if (!url) { send(["verr", gen, "This file is not available in the browser any more - add its folder again."]); return; }
      if (v.getAttribute("src") !== url) v.src = url;
      v.volume = Math.max(0, Math.min(1, vol));
      v.style.visibility = video ? "visible" : "hidden";
      const go = () => { try { v.currentTime = start || 0; } catch (_) { } v.play().catch(() => { }); };
      if (v.readyState >= 1) go(); else v.addEventListener("loadedmetadata", go, { once: true });
    },
    vattach(wid) {
      const n = W.get(wid); if (!n) return;
      const P = vEl();
      if (getComputedStyle(n.el).position === "static") n.el.style.position = "relative";
      if (P.v.parentNode !== n.el) n.el.appendChild(P.v);
    },
    vpause(gen) { if (VPLAY && VPLAY.gen === gen) VPLAY.v.pause(); },
    vresume(gen) { if (VPLAY && VPLAY.gen === gen) VPLAY.v.play().catch(() => { }); },
    vseek(gen, t) { if (VPLAY && VPLAY.gen === gen) { try { VPLAY.v.currentTime = t; } catch (_) { } } },
    vvol(x) { if (VPLAY) VPLAY.v.volume = Math.max(0, Math.min(1, x)); },
    vopen(path) { const u = videoUrl(path); if (u) window.open(u, "_blank"); },
    vstop(gen) { if (VPLAY && (VPLAY.gen === gen || !gen)) { VPLAY.v.pause(); VPLAY.v.remove(); } },
    filereq(rid, spec) {
      if (spec.kind === "save") saveFile(rid, spec);
      else if (spec.kind === "dir") pickDir(rid, spec);
      else pickFiles(rid, spec);
    },
    quit() {
      for (const w of WIN.values()) w.frame.remove();
      bootEl.style.display = "flex";
      bootEl.querySelector(".msg").textContent = "EasyMix Studio is closed."; bootHelp("", "Open it again");
      bootEl.querySelector(".bar").style.display = "none";
    }
  };

  function wireSplitHandle(n, h, i) {
    let st = null;
    h.addEventListener("pointerdown", e => {
      e.preventDefault();
      const kids = n.parts.map(pid => W.get(pid)).filter(Boolean);
      const or = +n.el.dataset.or;
      const sizes = kids.map(k => or === 1 ? k.el.offsetWidth : k.el.offsetHeight);
      st = { x: or === 1 ? e.clientX : e.clientY, sizes, kids, or };
      h.setPointerCapture(e.pointerId);
    });
    h.addEventListener("pointermove", e => {
      if (!st) return;
      const d = (st.or === 1 ? e.clientX : e.clientY) - st.x;
      const s = st.sizes.slice();
      const a = s[i - 1] + d, b = s[i] - d;
      if (a < 20 || b < 20) return;
      s[i - 1] = a; s[i] = b;
      st.kids.forEach((k, j) => { k.el.style.flex = `${s[j]} 1 0px`; });
      st.cur = s;
    });
    h.addEventListener("pointerup", () => { if (st && st.cur) send(["split", n.id, st.cur.map(Math.round)]); st = null; });
  }

  function setProp(n, key, val) {
    const el = n.el;
    switch (key) {
      case "text":
        if (n.kind === "label") { el.classList.remove("rich"); el.innerHTML = ""; const s = document.createElement("span"); s.className = "lt"; s.textContent = val; el.appendChild(s); n.pix = null; }
        else if (n.kind === "button" || n.kind === "check" || n.kind === "radio") {
          const bt = el.querySelector(".bt"); bt.textContent = mnemonic(val);
        }
        break;
      case "html":
        if (n.kind === "label") { el.classList.add("rich"); el.innerHTML = `<div class="lt">${val.replace(/<(script|iframe)[^]*?<\/\1>/gi, "")}</div>`; n.pix = null; applyLabelAlign(n); }
        else if (n.kind === "textedit") { teMode(n, "html"); el.querySelector(".tview").innerHTML = val.replace(/<(script|iframe)[^]*?<\/\1>/gi, ""); }
        break;
      case "plain":
        if (n.kind === "textedit") {
          if (n.ro) { teMode(n, "plainv"); el.querySelector(".tview").textContent = val; }
          else { teMode(n, "edit"); n.ta.value = val; }
        }
        break;
      case "wrap": el.classList.toggle("wrap", !!val); if (n.kind === "list") el.classList.toggle("wrap", !!val); break;
      case "align": n.align = val; if (n.kind === "label") applyLabelAlign(n); else if (n.kind === "line") el.style.textAlign = val & 2 ? "right" : val & 4 ? "center" : "left"; else if (n.kind === "spin" && n.inp) n.inp.style.textAlign = val & 2 ? "right" : val & 4 ? "center" : "left"; break;
      case "pixmap": {
        const [k, w, h] = val;
        el.classList.remove("rich");
        el.innerHTML = "";
        if (k && bitmaps.has(k)) {
          const c = document.createElement("canvas"); c.className = "pix";
          const bm = bitmaps.get(k);
          c.width = bm.width; c.height = bm.height;
          c.getContext("2d").drawImage(bm, 0, 0);
          if (n.scaled) { c.style.width = "100%"; c.style.height = "100%"; } else { c.style.width = w + "px"; c.style.height = h + "px"; c.style.maxWidth = "100%"; c.style.maxHeight = "100%"; c.style.objectFit = "contain"; }
          el.appendChild(c);
          n.pix = c;
          bitmaps.delete(k);
        }
        applyLabelAlign(n);
        break;
      }
      case "scaled": n.scaled = !!val; if (n.pix) { n.pix.style.width = val ? "100%" : ""; n.pix.style.height = val ? "100%" : ""; } break;
      case "extlinks": n.extlinks = !!val; break;
      case "selectable": el.style.userSelect = val ? "text" : ""; break;
      case "icon": {
        const old = el.querySelector(":scope > canvas.ic"); if (old) old.remove();
        if (val) { const c = iconCanvas(val, n.iconsize); if (c) el.insertBefore(c, el.querySelector(".bt")); }
        break;
      }
      case "iconsize": n.iconsize = val; break;
      case "checkable": if (n.kind === "group") { n.gcheckable = !!val; renderGroupTitle(n); } else n.checkable = !!val; break;
      case "checked":
        el.classList.toggle("checked", !!val);
        if (n.kind === "group") { n.gchecked = !!val; renderGroupTitle(n); el.querySelectorAll(":scope > .L").forEach(l => l.classList.toggle("disabled", !val)); }
        break;
      case "default": el.classList.toggle("default", !!val); break;
      case "flat": el.classList.toggle("flat", !!val); break;
      case "menu":
        n.menu = val;
        { let mi = el.querySelector(".mi"); if (val && !mi) { mi = document.createElement("span"); mi.className = "mi"; mi.textContent = "▾"; el.appendChild(mi); } else if (!val && mi) mi.remove(); }
        break;
      case "value": if (el.type === "color") { el.value = /^#[0-9a-f]{6}$/i.test(val) ? val : "#ffffff"; } else if (el.value !== val) el.value = val; break;
      case "ph": if (n.kind === "line") el.placeholder = val; else if (n.ta) n.ta.placeholder = val; break;
      case "ro":
        n.ro = !!val;
        if (n.kind === "line") el.readOnly = !!val;
        else if (n.kind === "spin" && n.inp) n.inp.readOnly = !!val;
        else if (n.kind === "textedit") { el.classList.toggle("readonly", !!val); if (!val && !n.ta) teMode(n, "edit"); }
        el.classList.toggle("readonly", !!val);
        break;
      case "maxlen": if (n.kind === "line") el.maxLength = val; break;
      case "password": if (n.kind === "line") el.type = val ? "password" : "text"; break;
      case "clearbtn": if (n.kind === "line") el.type = val && el.type === "text" ? "search" : el.type; break;
      case "selectall": if (n.kind === "line") setTimeout(() => el.select(), 0); break;
      case "colorinput": if (n.kind === "line") el.type = "color"; break;
      case "spin": n.spin = val; showSpin(n); break;
      case "nobtn": el.classList.toggle("nobtn", !!val); break;
      case "range": n.range = val; drawRange(n); break;
      case "ticks": case "tickint": break;
      case "items":
        if (n.kind === "combo") {
          if (n.editable) { renderEditableCombo(n, val); break; }
          el.textContent = "";
          val.forEach((it, i) => {
            const o = document.createElement("option");
            o.value = i;
            if (it[2]) { o.disabled = true; o.textContent = "──────────"; }
            else { o.textContent = mnemonic(it[0]); if (!it[3]) o.disabled = true; if (it[4]) o.title = it[4]; }
            el.appendChild(o);
          });
          n.citems = val;
          if (n.ccur !== undefined) el.value = String(n.ccur);
        }
        break;
      case "cur": if (n.kind === "combo") { n.ccur = val; if (n.editable) { const inp = el.querySelector("input"); if (inp && n.citems && n.citems[val]) inp.value = n.citems[val][0]; } else el.value = String(val); el.selectedIndex = val; } break;
      case "editable": n.editable = !!val; if (val && n.citems) renderEditableCombo(n, n.citems); break;
      case "edittext": { const inp = el.querySelector("input"); if (inp) inp.value = val; break; }
      case "prog": {
        const v = val, chunk = el.querySelector(".chunk"), t = el.querySelector(".ptext");
        const busyP = v.max === v.min;
        el.classList.toggle("busy", busyP);
        const f = busyP ? 0 : Math.max(0, Math.min(1, (v.val - v.min) / (v.max - v.min)));
        chunk.style.width = (v.val < v.min ? 0 : f * 100) + "%";
        t.textContent = v.tv && !busyP && v.val >= v.min ? v.text : "";
        break;
      }
      case "gtitle": n.gtitle = val; renderGroupTitle(n); break;
      case "hsb": el.classList.toggle("nohs", val === 1); break;
      case "vsb": el.classList.toggle("novs", val === 1); break;
      case "resizable": el.classList.toggle("resizable", !!val); break;
      case "doccss": { let st = n.docStyle; if (!st) { st = n.docStyle = document.createElement("style"); document.head.appendChild(st); } st.textContent = String(val).replace(/(^|\})\s*([^{}]+)\{/g, (m, a, sel) => `${a} ${sel.split(",").map(s => `#w${n.id} .tview ${s.trim()}`).join(", ")} {`); break; }
      case "nowrap": el.classList.toggle("nowrap", !!val); break;
      case "scrollend": el.scrollTop = el.scrollHeight; if (n.ta) n.ta.scrollTop = n.ta.scrollHeight; break;
      case "anchor": { const a = el.querySelector(`a[name="${CSS.escape(val)}"], #${CSS.escape(val)}`); if (a) a.scrollIntoView(); break; }
      case "openlinks": n.openlinks = !!val; break;
      case "selmode": n.selmode = val; break;
      case "scrollto": { if (val == null) break; const r = el.querySelector(`[data-iid="${val}"]`); if (r) r.scrollIntoView({ block: "nearest" }); break; }
      case "scrolltop": el.scrollTop = 0; break;
      case "scrollbottom": el.scrollTop = el.scrollHeight; break;
      case "alt": el.classList.toggle("alt", !!val); break;
      case "dnd": n.dnd = val === 4 || val === 3; break;
      case "viewmode": n.viewmode = val; el.classList.toggle("iconmode", val === 1); break;
      case "flow": el.classList.toggle("lr", val === 0); break;
      case "wrapping": break;
      case "grid": n.grid = val; break;
      case "spacing": el.style.gap = val + "px"; break;
      case "tabpos": break;
      case "barhidden": el.classList.toggle("barhidden", !!val); break;
    }
  }
  function renderEditableCombo(n, items) {
    const el = n.el;
    if (el.tagName === "SELECT") {
      const d = document.createElement("div");
      d.className = el.className + " combo-edit";
      d.id = el.id; d.dataset.wid = el.dataset.wid;
      for (const k of Object.keys(el.dataset)) d.dataset[k] = el.dataset[k];
      d.innerHTML = `<input type="text" list="dl${n.id}"><datalist id="dl${n.id}"></datalist>`;
      el.replaceWith(d);
      ro.unobserve(el); n.el = d; ro.observe(d);
      const inp = d.querySelector("input");
      inp.addEventListener("input", () => {
        const i = (n.citems || []).findIndex(it => it[0] === inp.value);
        if (i >= 0) send(["idx", n.id, i]); else send(["txt", n.id, inp.value]);
      });
    }
    n.citems = items;
    const dl = n.el.querySelector("datalist");
    dl.innerHTML = items.filter(it => !it[2]).map(it => `<option value="${esc(it[0])}">`).join("");
  }
  function teMode(n, mode) {
    const el = n.el;
    el.classList.toggle("plainv", mode === "plainv");
    if (mode === "edit") {
      if (!n.ta) {
        n.ta = document.createElement("textarea");
        n.ta.spellcheck = false;
        n.ta.addEventListener("input", () => send(["txt", n.id, n.ta.value]));
        el.appendChild(n.ta);
      }
      n.ta.style.display = ""; el.querySelector(".tview").style.display = "none";
    } else {
      if (n.ta) n.ta.style.display = "none";
      el.querySelector(".tview").style.display = "";
    }
  }
  function applyLabelAlign(n) {
    const a = n.align || 0, el = n.el;
    const h = a & 0x0f, v = a & 0xf0;
    if (el.classList.contains("rich")) {
      el.style.textAlign = h & 2 ? "right" : h & 4 ? "center" : "";
      el.classList.toggle("vc", !v || !!(v & 0x80));
      el.style.justifyContent = v & 0x20 ? "flex-start" : v & 0x40 ? "flex-end" : "";
      return;
    }
    el.style.justifyContent = h & 2 ? "flex-end" : h & 4 ? "center" : "flex-start";
    el.style.alignItems = v & 0x20 ? "flex-start" : v & 0x40 ? "flex-end" : "center";
    el.style.textAlign = h & 2 ? "right" : h & 4 ? "center" : "left";
  }

  function applyOps(list) {
    for (const o of list) {
      const f = OPS[o[0]];
      if (!f) continue;
      try { f.apply(null, o.slice(1)); } catch (e) { console.warn("op failed", o[0], e); }
    }
  }

  let booted = false;
  function bootDone() { if (!booted) { booted = true; bootEl.style.display = "none"; } }
  function bootHelp(text, label) {
    const h = bootEl.querySelector(".help");
    h.innerHTML = (text ? `<p>${esc(text)}</p>` : "") + `<button type="button">${esc(label)}</button>`;
    h.style.display = "block";
    h.querySelector("button").onclick = () => location.reload();
  }
  // ------------------------------------------------------------------------------------------- boot
  function setStatus(t, pct) {
    bootEl.querySelector(".msg").textContent = t;
    if (pct !== undefined) bootEl.querySelector(".bar > i").style.width = pct + "%";
  }
  async function start() {
    if (!self.crossOriginIsolated) {
      setStatus("Preparing the page (one-time)…", 2);
      return;   // the service worker reloads the page with the headers that allow shared memory
    }
    const saved = await loadSaved();
    worker = new Worker("worker.js?v=213");
    worker.onmessage = e => {
      const d = e.data;
      switch (d.type) {
        case "ops": {
          for (const [k, bm] of d.bitmaps || []) { const old = bitmaps.get(k); if (old && old !== bm) { try { old.close(); } catch (_) { } } bitmaps.set(k, bm); }
          applyOps(JSON.parse(d.ops));
          break;
        }
        case "status": setStatus(d.text, d.pct); break;
        case "started": setStatus("Starting…", 100); setTimeout(bootDone, 20000); break;             // (the first window takes the loading screen away)
        case "log": (d.err ? console.warn : console.log)(d.text); break;
        case "fatal": bootEl.style.display = "flex"; setStatus("EasyMix Studio could not start."); bootHelp("Something stopped it while it was loading.  Trying again often works, because most of it is already downloaded.  If it does not, the text below says what went wrong.", "Try again"); { const er = bootEl.querySelector(".err"); er.textContent = d.text; er.style.display = "block"; } break;
        case "ended": OPS.quit(); break;
        case "persist": persist(d.path, d.data); break;
        case "download": download(d.name, d.data); break;
        case "audio": if (d.on) audioOn(d.sr); else if (actx) { } break;
        case "req":
          if (d.kind === "decode") decodeAudio(d.id, new Uint8Array(d.payload.buf || d.transfer || []));
          break;
      }
    };
    // the worker transfers the file bytes with the request message
    const origOn = worker.onmessage;
    worker.onmessage = e => {
      const d = e.data;
      if (d.type === "req" && d.kind === "decode") {
        if (d.payload && d.payload.path) {
          const f = VIDEOFILES.get(d.payload.path);
          if (f) f.arrayBuffer().then(b => decodeAudio(d.id, new Uint8Array(b)));
          else reply(d.id, { error: "This file is not available in the browser any more - add its folder again." }, null);
        } else decodeAudio(d.id, d.bytes);
        return;
      }
      if (d.type === "req" && d.kind === "ogg") { window.qtwOggOpus(d.bytes, d.payload.ch, d.payload.sr).then(b => reply(d.id, {}, b), e => reply(d.id, { error: "The browser could not make the OGG file (" + (e && e.message || e) + ")." }, null)); return; }
      if (d.type === "req" && d.kind === "video") { videoReq(d.id, d.payload); return; }
      if (d.type === "req" && d.kind === "venc") { window.qtwVenc(JSON.parse(d.payload.q), d.bytes, h => reply(d.id, h, null)); return; }
      if (d.type === "vframe") { window.qtwVframe(d.data, d.key); return; }
      if (d.type === "vblob") { VIDEOFILES.set(d.path, new Blob([d.data])); return; }
      origOn(e);
    };
    worker.postMessage({ type: "init", ctrl: ctrlSab, mail: mailSab, dctl: dctlSab, dhdr: dhdrSab, dbuf: dbufSab, ring: ringSab, rctl: rctlSab, saved });
    send(["hello", devicePixelRatio || 1, innerWidth, innerHeight]);
    matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change", () => location.reload());
  }
  window.qtw = { send, W, LAY, applyOps };
  start();
})();
