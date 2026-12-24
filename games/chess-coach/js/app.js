/* Chess Coach — application shell: 60 FPS game loop, DPI-aware scaling, input routing, scenes. */
(function () {
  'use strict';
  const { ui, storage } = window.CC;

  const W = 1280, H = 800;

  class App {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.W = W; this.H = H;
      this.scale = 1; this.offX = 0; this.offY = 0; this.dpr = 1;
      this.scene = null;
      this.sceneName = '';
      this.transition = null;
      this.time = 0;
      this.fps = 60; this.fpsAcc = 0; this.fpsFrames = 0;
      this.mouse = { x: -1, y: -1 };
      this.toast = null;
      this.touch = matchMedia('(pointer:coarse)').matches;
      this.tall = false;   // an upright screen: menus fill the width, and the board sits above the coach's notes
    }

    async init() {
      this.settings = await storage.loadSettings();
      this.highScores = await storage.loadHighScores();
      this.savegame = await storage.load('savegame', null);
      this.sound = new window.CC.SoundFX();
      this.sound.configure(this.settings.soundEnabled, this.settings.volume);
      this.pieces = new window.CC.PieceSprites();
      this.engine = new window.CC.EngineClient();
      this.dataPath = storage.api && storage.api.dataPath ? await storage.api.dataPath() : null;

      this.scenes = {
        title: new window.CC.TitleScene(this),
        setup: new window.CC.SetupScene(this),
        play: new window.CC.PlayScene(this),
        settings: new window.CC.SettingsScene(this),
        scores: new window.CC.ScoresScene(this),
      };

      window.addEventListener('resize', () => this.resize());
      this.resize();
      this.bindInput();
      if (this.settings.fullscreen) this.setFullscreen(true);

      this.scene = this.scenes.title;
      this.sceneName = 'title';
      this.scene.enter({});
      this.last = performance.now();
      requestAnimationFrame((t) => this.frame(t));
    }

    resize() {
      const cw = window.innerWidth, ch = window.innerHeight;
      this.dpr = window.devicePixelRatio || 1;
      this.canvas.width = Math.round(cw * this.dpr);
      this.canvas.height = Math.round(ch * this.dpr);
      this.canvas.style.width = cw + 'px';
      this.canvas.style.height = ch + 'px';
      this.scale = Math.min(cw / W, ch / H);
      this.offX = (cw - W * this.scale) / 2;
      this.offY = (ch - H * this.scale) / 2;
      this.cw = cw; this.ch = ch;
      const tall = cw < ch * 0.85, turned = tall !== this.tall;
      this.tall = tall;
      if (turned && this.scene && this.scene.turned) this.scene.turned();
    }

    /** The slices of the 1280 x 800 drawing that an upright screen shows, each with its own size and place. */
    slices() {
      const css = getComputedStyle(document.documentElement), inset = (k) => parseFloat(css.getPropertyValue('--phone-' + k)) || 0;
      const top = inset('top'), bottom = inset('bottom'), cw = this.cw, ch = this.ch;
      const one = (x, y, w, h, most) => {
        const s = Math.min(cw / w, (ch - top - bottom) / h, most || 9);
        return { x, y, w, h, s, px: (cw - w * s) / 2, py: top + (ch - top - bottom - h * s) / 2 };
      };
      if (this.sceneName !== 'play') return [one(...this.scene.frame())];
      const card = this.scene.card();
      if (card) return [Object.assign(one(...card, Math.min(1, (cw - 24) / card[2])), { card: true })];
      const board = { x: 20, y: 40, w: 738, h: 720 };
      board.s = Math.min(cw / board.w, (ch - top - bottom) * 0.62 / board.h); board.px = (cw - board.w * board.s) / 2; board.py = top + 4;
      const room = ch - top - bottom - board.h * board.s - 14, keys = { x: 780, y: 594, w: 470, h: 116 };
      let notes, s;
      for (const [y, h] of [[40, 282], [40, 218], [122, 136]]) { notes = { x: 780, y, w: 470, h }; s = Math.min(cw / 470, room / (h + keys.h)); if (s > 0.68) break; }
      const gap = Math.max(0, room - (notes.h + keys.h) * s) / 3;
      notes.s = keys.s = s; notes.px = keys.px = (cw - 470 * s) / 2;
      notes.py = board.py + board.h * board.s + 4 + gap; keys.py = notes.py + notes.h * s + gap;
      return [board, notes, keys];
    }

    toLogical(ev) {
      const r = this.canvas.getBoundingClientRect();
      if (this.tall) {
        const x = ev.clientX - r.left, y = ev.clientY - r.top, all = this.slices();
        const v = (this.held && all.find((q) => q.x === this.held.x && q.y === this.held.y)) ||
          all.find((q) => y >= q.py && y < q.py + q.h * q.s) || all[0];
        this.over = v;
        return { x: (x - v.px) / v.s + v.x, y: (y - v.py) / v.s + v.y };
      }
      return { x: (ev.clientX - r.left - this.offX) / this.scale, y: (ev.clientY - r.top - this.offY) / this.scale };
    }

    bindInput() {
      const c = this.canvas;
      c.addEventListener('mousemove', (e) => {
        const p = this.toLogical(e);
        this.mouse = p;
        if (this.transition) return;
        const hand = this.scene.mouseMove ? this.scene.mouseMove(p.x, p.y) : false;
        c.style.cursor = hand === 'grab' ? 'grabbing' : hand ? 'pointer' : 'default';
      });
      c.addEventListener('mousedown', (e) => {
        this.sound.ensure();
        if (e.button !== 0 || this.transition) return;
        const p = this.toLogical(e);
        this.scene.mouseDown && this.scene.mouseDown(p.x, p.y);
      });
      window.addEventListener('mouseup', (e) => {
        if (e.button !== 0 || this.transition) return;
        const p = this.toLogical(e);
        this.scene.mouseUp && this.scene.mouseUp(p.x, p.y);
      });
      // Fingers: a touch is a press, a slide drags a piece or scrolls the move list, and lifting lets go.
      let finger = null, lastY = 0;
      const own = (e) => [...e.changedTouches].find((t) => t.identifier === finger);
      c.addEventListener('touchstart', (e) => {
        e.preventDefault();
        this.sound.ensure();
        if (finger !== null || this.transition) return;
        const t = e.changedTouches[0], p = this.toLogical(t);
        finger = t.identifier; lastY = p.y; this.held = this.tall ? this.over : null; this.mouse = p;
        if (this.scene.mouseMove) this.scene.mouseMove(p.x, p.y);
        if (this.scene.mouseDown) this.scene.mouseDown(p.x, p.y);
      }, { passive: false });
      c.addEventListener('touchmove', (e) => {
        e.preventDefault();
        const t = own(e);
        if (!t || this.transition) return;
        const p = this.toLogical(t);
        this.mouse = p;
        if (this.scene.mouseMove) this.scene.mouseMove(p.x, p.y);
        if (this.scene.wheel && !this.scene.drag) this.scene.wheel(p.x, p.y, (lastY - p.y) * 2);
        lastY = p.y;
      }, { passive: false });
      const lift = (e) => {
        const t = own(e);
        if (!t) return;
        e.preventDefault();
        this.sound.ensure();
        const p = this.toLogical(t);
        finger = null; this.held = null;
        if (!this.transition && this.scene.mouseUp) this.scene.mouseUp(p.x, p.y);
        this.mouse = { x: -1, y: -1 };
        if (this.scene.mouseMove) this.scene.mouseMove(-1, -1);
      };
      c.addEventListener('touchend', lift, { passive: false });
      c.addEventListener('touchcancel', lift, { passive: false });
      c.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        if (this.transition) return;
        this.scene.rightClick && this.scene.rightClick();
      });
      c.addEventListener('wheel', (e) => {
        if (this.transition) return;
        const p = this.toLogical(e);
        this.scene.wheel && this.scene.wheel(p.x, p.y, e.deltaY);
        e.preventDefault();
      }, { passive: false });
      window.addEventListener('keydown', (e) => {
        this.sound.ensure();
        if (e.key === 'F11') { e.preventDefault(); this.toggleFullscreen(); return; }
        if (this.transition) return;
        if (this.scene.key && this.scene.key(e)) e.preventDefault();
      });
      window.addEventListener('blur', () => {
        if (this.scene && this.scene.onBlur) this.scene.onBlur();
      });
    }

    frame(t) {
      const dt = Math.min(0.05, Math.max(0, (t - this.last) / 1000));
      this.last = t;
      this.time += dt;
      this.fpsAcc += dt; this.fpsFrames++;
      if (this.fpsAcc >= 0.5) { this.fps = this.fpsFrames / this.fpsAcc; this.fpsAcc = 0; this.fpsFrames = 0; }

      this.update(dt);
      this.draw();
      requestAnimationFrame((tt) => this.frame(tt));
    }

    update(dt) {
      if (this.transition) {
        const tr = this.transition;
        tr.t += dt / tr.dur;
        if (tr.phase === 'out' && tr.t >= 1) {
          if (this.scene.leave) this.scene.leave();
          this.scene = this.scenes[tr.target];
          this.sceneName = tr.target;
          this.scene.enter(tr.params || {});
          if (this.scene.mouseMove) this.scene.mouseMove(this.mouse.x, this.mouse.y);
          tr.phase = 'in'; tr.t = 0;
        } else if (tr.phase === 'in' && tr.t >= 1) {
          this.transition = null;
        }
      }
      this.scene.update(dt);
      if (this.toast) {
        this.toast.t += dt;
        if (this.toast.t > this.toast.dur) this.toast = null;
      }
    }

    draw() {
      const ctx = this.ctx;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = ui.COLORS.bg0;
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      if (this.tall) { this.drawTall(ctx); return; }
      ctx.setTransform(this.scale * this.dpr, 0, 0, this.scale * this.dpr, this.offX * this.dpr, this.offY * this.dpr);
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
      this.drawBackground(ctx);
      this.scene.draw(ctx);
      this.drawToast(ctx);
      if (this.transition) {
        const tr = this.transition;
        const a = tr.phase === 'out' ? Math.min(1, tr.t) : 1 - Math.min(1, tr.t);
        ctx.fillStyle = `rgba(10,8,6,${a})`;
        ctx.fillRect(0, 0, W, H);
      }
      if (this.settings.showFps) {
        ui.text(ctx, `${Math.round(this.fps)} FPS`, W - 10, 14, { size: 12, align: 'right', color: '#7fc4a4' });
      }
      ctx.restore();
    }

    drawTall(ctx) {
      const d = this.dpr, cw = this.cw, ch = this.ch, all = this.slices(), scene = this.scene;
      const at = (s, x, y) => ctx.setTransform(s * d, 0, 0, s * d, x * d, y * d);
      const show = (v, draw, clip) => {
        ctx.save();
        at(v.s, v.px - v.x * v.s, v.py - v.y * v.s);
        if (clip) { ctx.beginPath(); ctx.rect(v.x, v.y, v.w, v.h); ctx.clip(); }
        draw(ctx);
        ctx.restore();
      };
      const cover = Math.max(cw / W, ch / H);
      at(cover, (cw - W * cover) / 2, (ch - H * cover) / 2);
      this.drawBackground(ctx);
      if (all[0].card) {
        const back = scene.uncovered(() => { for (const v of this.slices()) show(v, (c) => scene.draw(c), true); });
        at(1, 0, 0); ctx.fillStyle = 'rgba(10,8,6,0.72)'; ctx.fillRect(0, 0, cw, ch);
        show(all[0], back, true);
      } else for (const v of all) show(v, (c) => scene.draw(c), this.sceneName === 'play');
      if (this.toast) { const s = Math.min(1, cw / 460); at(s, cw / 2 - W / 2 * s, ch - H * s); this.drawToast(ctx); }
      if (this.transition) {
        const tr = this.transition, a = tr.phase === 'out' ? Math.min(1, tr.t) : 1 - Math.min(1, tr.t);
        at(1, 0, 0); ctx.fillStyle = `rgba(10,8,6,${a})`; ctx.fillRect(0, 0, cw, ch);
      }
      if (this.settings.showFps) { at(1, 0, 0); ui.text(ctx, `${Math.round(this.fps)} FPS`, cw - 10, 14, { size: 12, align: 'right', color: '#7fc4a4' }); }
    }

    drawBackground(ctx) {
      const g = ctx.createRadialGradient(W * 0.35, H * 0.3, 50, W * 0.5, H * 0.5, W * 0.8);
      g.addColorStop(0, '#2d241d');
      g.addColorStop(1, '#110e0c');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    showToast(msg, dur) { this.toast = { msg, t: 0, dur: dur || 2.4 }; }

    drawToast(ctx) {
      if (!this.toast) return;
      const t = this.toast.t, d = this.toast.dur;
      const a = Math.min(1, t * 6, (d - t) * 4);
      ctx.save();
      ctx.globalAlpha = Math.max(0, a);
      ctx.font = `600 16px ${ui.FONT}`;
      const w = Math.min(900, ctx.measureText(this.toast.msg).width + 48);
      const y = H - 70 + (1 - Math.min(1, t * 6)) * 20;
      ui.roundRect(ctx, W / 2 - w / 2, y, w, 42, 21);
      ctx.fillStyle = 'rgba(20,16,12,0.94)'; ctx.fill();
      ctx.strokeStyle = 'rgba(224,168,79,0.6)'; ctx.stroke();
      ui.text(ctx, this.toast.msg, W / 2, y + 22, { size: 16, weight: 600, align: 'center' });
      ctx.restore();
    }

    switchTo(name, params) {
      if (this.transition) return;
      if (this.scene && this.scene.buttons) this.scene.buttons.resetHover();
      this.transition = { phase: 'out', t: 0, dur: 0.18, target: name, params };
    }

    async saveSettings() {
      this.sound.configure(this.settings.soundEnabled, this.settings.volume);
      await storage.save('settings', this.settings);
    }

    async saveHighScores() { await storage.save('highscores', this.highScores); }

    async writeSavegame(data) {
      this.savegame = data;
      await storage.save('savegame', data);
    }

    async setFullscreen(on) {
      const api = storage.api;
      try {
        if (api && api.setFullscreen) await api.setFullscreen(on);
        else if (on && !document.fullscreenElement) await document.documentElement.requestFullscreen();
        else if (!on && document.fullscreenElement) await document.exitFullscreen();
      } catch (err) { console.warn('Fullscreen failed', err); }
    }

    async toggleFullscreen() {
      this.settings.fullscreen = !this.settings.fullscreen;
      await this.setFullscreen(this.settings.fullscreen);
      this.saveSettings();
    }

    quit() {
      const api = storage.api;
      if (api && api.quit) api.quit();
      else if (window.parent !== window) window.parent.postMessage({ type: 'library:exit' }, '*');
      else { window.close(); this.showToast('Close this browser tab to quit.'); }
    }
  }

  window.CC.App = App;
  window.addEventListener('DOMContentLoaded', () => {
    const app = new App(document.getElementById('game'));
    window.__app = app;
    app.init().catch((err) => {
      console.error(err);
      document.body.innerHTML = '<pre style="color:#f88;padding:20px">Chess Coach failed to start:\n' + (err && err.stack || err) + '</pre>';
    });
  });
})();
