/* Chess Coach — settings screen (persisted to %APPDATA%\Chess Coach\settings.json). */
(function () {
  'use strict';
  const { ui } = window.CC;
  const { Button, ButtonGroup, COLORS, SERIF, BOARD_THEMES } = ui;

  const ANIM = ['off', 'fast', 'normal', 'slow'];
  const ANIM_LABEL = { off: 'Off', fast: 'Fast', normal: 'Normal', slow: 'Slow' };

  class SettingsScene {
    constructor(app) {
      this.app = app;
      this.buttons = new ButtonGroup(app);
      this.dragVolume = false;
    }

    rows() {
      const s = this.app.settings;
      const themes = Object.keys(BOARD_THEMES);
      const levels = window.ChessAI.LEVELS.map((l) => l.name);
      const colors = ['white', 'random', 'black'];
      const cycle = (arr, cur, dir) => arr[(arr.indexOf(cur) + dir + arr.length) % arr.length];
      return [
        { label: 'Sound effects', type: 'toggle', get: () => s.soundEnabled, set: (v) => { s.soundEnabled = v; } },
        { label: 'Volume', type: 'slider', get: () => s.volume, set: (v) => { s.volume = v; } },
        { label: 'Show legal moves', type: 'toggle', get: () => s.showLegalMoves, set: (v) => { s.showLegalMoves = v; } },
        { label: 'Board coordinates', type: 'toggle', get: () => s.showCoordinates, set: (v) => { s.showCoordinates = v; } },
        { label: 'Board theme', type: 'cycle', get: () => BOARD_THEMES[s.boardTheme] ? BOARD_THEMES[s.boardTheme].name : 'Walnut', step: (d) => { s.boardTheme = cycle(themes, s.boardTheme, d); } },
        { label: 'Animation speed', type: 'cycle', get: () => ANIM_LABEL[s.animationSpeed] || 'Normal', step: (d) => { s.animationSpeed = cycle(ANIM, s.animationSpeed, d); } },
        { label: 'Coach tips after your moves', type: 'toggle', get: () => s.coachTips, set: (v) => { s.coachTips = v; } },
        { label: 'Default difficulty', type: 'cycle', get: () => levels[s.defaultDifficulty], step: (d) => { s.defaultDifficulty = (s.defaultDifficulty + d + levels.length) % levels.length; } },
        { label: 'Default color', type: 'cycle', get: () => s.defaultColor[0].toUpperCase() + s.defaultColor.slice(1), step: (d) => { s.defaultColor = cycle(colors, s.defaultColor, d); } },
        ...(this.app.touch ? [] : [{ label: 'Fullscreen (F11)', type: 'toggle', get: () => s.fullscreen, set: (v) => { s.fullscreen = v; this.app.setFullscreen(v); } }]),
        { label: 'Show FPS counter', type: 'toggle', get: () => s.showFps, set: (v) => { s.showFps = v; } },
      ];
    }

    frame() { return [362, 30, 556, 750]; }
    turned() { this.enter({ returnTo: this.returnTo }); }
    get side() { return this.app.tall ? -86 : 0; }   // upright, the controls sit closer to their names

    enter(params) {
      this.returnTo = (params && params.returnTo) || 'title';
      this.list = this.rows();
      this.buttons.clear();
      const top = 150, rowH = this.app.touch ? 51 : 46, side = this.side;
      this.top = top; this.rowH = rowH;
      this.list.forEach((row, i) => {
        const y = top + i * rowH;
        row.y = y;
        if (row.type === 'toggle') {
          row.btn = this.buttons.add(new Button('', 760 + side, y + 6, 150, rowH - 12, () => { row.set(!row.get()); this.changed(); }, { size: 15 }));
        } else if (row.type === 'cycle') {
          this.buttons.add(new Button('◀', 700 + side, y + 6, 40, rowH - 12, () => { row.step(-1); this.changed(); }, { size: 14 }));
          this.buttons.add(new Button('▶', 930 + side, y + 6, 40, rowH - 12, () => { row.step(1); this.changed(); }, { size: 14 }));
        }
      });
      this.buttons.add(new Button('Back', 550, 690, 180, 54, () => this.back(), { primary: true, key: 'Esc' }));
      this.syncLabels();
    }

    syncLabels() {
      for (const row of this.list) {
        if (row.type === 'toggle') { row.btn.label = row.get() ? 'On' : 'Off'; row.btn.toggled = row.get(); }
      }
    }

    changed() {
      this.syncLabels();
      this.app.saveSettings();
    }

    back() {
      this.app.saveSettings();
      this.app.switchTo(this.returnTo, { resume: true });
    }

    update(dt) { this.buttons.update(dt); }

    sliderRect(row) { return { x: 700 + this.side, y: row.y + 16, w: 270, h: 14 }; }

    draw(ctx) {
      const tall = this.app.tall, side = this.side;
      if (tall) ui.panel(ctx, 370, 40, 540, 730, 22); else ui.panel(ctx, 260, 40, 760, 730, 22);
      ui.text(ctx, 'Settings', 640, 95, { size: 42, weight: 700, font: SERIF, align: 'center', color: COLORS.accent });
      for (let i = 0; i < this.list.length; i++) {
        const row = this.list[i];
        if (i % 2 === 0) { ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fillRect(tall ? 384 : 290, row.y, tall ? 512 : 700, this.rowH); }
        ui.text(ctx, tall ? row.label.replace(' after your moves', '') : row.label, tall ? 396 : 310, row.y + this.rowH / 2, { size: 17 });
        if (row.type === 'cycle') {
          ui.text(ctx, row.get(), 835 + side, row.y + this.rowH / 2, { size: 16, weight: 600, align: 'center', color: COLORS.accent });
        } else if (row.type === 'slider') {
          const r = this.sliderRect(row), v = row.get();
          ui.roundRect(ctx, r.x, r.y, r.w, r.h, 7);
          ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fill();
          ui.roundRect(ctx, r.x, r.y, Math.max(14, r.w * v), r.h, 7);
          ctx.fillStyle = COLORS.accent; ctx.fill();
          ctx.beginPath(); ctx.arc(r.x + r.w * v, r.y + r.h / 2, 11, 0, Math.PI * 2);
          ctx.fillStyle = '#fff2d8'; ctx.fill();
          ui.text(ctx, Math.round(v * 100) + '%', tall ? 602 : 640, row.y + this.rowH / 2, { size: 15, align: 'right', color: COLORS.textDim });
        }
      }
      const where = tall ? 'Saved in this browser' : this.app.dataPath ? `Saved to ${this.app.dataPath}` : 'Saved in this browser (desktop build saves to %APPDATA%\\Chess Coach)';
      ui.text(ctx, where, 640, 668, { size: 12, align: 'center', color: COLORS.textDim });
      this.buttons.draw(ctx);
    }

    setVolumeFromX(x) {
      const row = this.list.find((r) => r.type === 'slider');
      const r = this.sliderRect(row);
      row.set(Math.max(0, Math.min(1, (x - r.x) / r.w)));
      this.app.sound.configure(this.app.settings.soundEnabled, this.app.settings.volume);
    }

    mouseMove(x, y) {
      if (this.dragVolume) { this.setVolumeFromX(x); return true; }
      const row = this.list.find((r) => r.type === 'slider');
      const r = this.sliderRect(row);
      const overSlider = x >= r.x - 12 && x <= r.x + r.w + 12 && y >= r.y - 12 && y <= r.y + r.h + 12;
      return this.buttons.mouseMove(x, y) || overSlider;
    }

    mouseDown(x, y) {
      const row = this.list.find((r) => r.type === 'slider');
      const r = this.sliderRect(row);
      if (x >= r.x - 12 && x <= r.x + r.w + 12 && y >= r.y - 12 && y <= r.y + r.h + 12) {
        this.dragVolume = true; this.setVolumeFromX(x); return;
      }
      this.buttons.mouseDown(x, y);
    }

    mouseUp(x, y) {
      if (this.dragVolume) {
        this.dragVolume = false;
        this.app.saveSettings();
        this.app.sound.play('select');
        return;
      }
      this.buttons.mouseUp(x, y);
    }

    key(e) {
      if (e.key === 'Escape') { this.back(); return true; }
      return false;
    }
  }

  window.CC.SettingsScene = SettingsScene;
})();
