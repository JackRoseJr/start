/* ==========================================================================
   HOUSEKEEPING - fonts before the first frame, and the way back to the START
   library when the game was opened from there.   Produced by Jack Orville Rose Jr
   ========================================================================== */
function dtFonts(go) { let done = false; const f = () => { if (!done) { done = true; go(); } }; try { Promise.all(['400 20px "Barlow Semi Condensed"', '600 20px "Barlow Semi Condensed"', '400 20px "Saira Stencil One"'].map(q => document.fonts.load(q))).then(f, f); } catch (e) { f(); } setTimeout(f, 2500); }
const Lib = { on: /[?&]library\b/.test(location.search) && window.parent !== window, shown: null, post(t, o) { if (!this.on) return; try { window.parent.postMessage(Object.assign({ type: 'library:' + t }, o || {}), location.origin); } catch (e) { /* not there */ } }, exit() { this.post('exit'); }, back(v) { if (this.shown === v) return; this.shown = v; this.post('back', { show: v }); } };
(() => {
  const te = DTTitle.prototype.enter; let told = false; DTTitle.prototype.enter = function () { te.call(this); if (!told && Save.s.dtGfx !== '2d' && !R3.init()) { told = true; Game.toast('3D graphics did not start', 'Close other game tabs, or turn on graphics acceleration.', 'warn'); } if (Lib.on) this.menu.items.push({ label: 'Exit to library', sub: 'Back to all the games.', act: () => Lib.exit() }); };
  const P = PodScene.prototype, pm = P.pauseMenu; P.pauseMenu = function () { pm.call(this); if (!Lib.on) return; const m = Game.ov[Game.ov.length - 1]; if (m && Array.isArray(m.rows)) m.rows.push({ label: 'Exit to library', sub: this.st.year ? 'Your year is saved first.' : 'Short sentences are not saved.', act: () => { if (this.st.year) try { Year.save(this.st); } catch (e) { /* full */ } Lib.exit(); } }); };
  if (Lib.on) setInterval(() => Lib.back(!(Game.scene instanceof PodScene) || Game.ov.length > 0), 300);
})();
