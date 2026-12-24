/* Chess Coach — new game setup: choose color and AI difficulty. */
(function () {
  'use strict';
  const { ui } = window.CC;
  const { Button, ButtonGroup, COLORS, SERIF } = ui;

  const LEVEL_INFO = [
    'Plays quick, loose moves. Perfect for learning the rules.',
    'Looks two moves ahead and still makes mistakes.',
    'A solid club player that punishes hanging pieces.',
    'Searches deep and plays sharp, accurate chess.',
  ];

  class SetupScene {
    constructor(app) {
      this.app = app;
      this.buttons = new ButtonGroup(app);
      this.t = 0;
    }

    frame() { return [376, 80, 528, 722]; }
    turned() { this.build(); }

    enter() {
      this.t = 0;
      this.color = this.app.settings.defaultColor;
      this.level = this.app.settings.defaultDifficulty;
      this.build();
    }

    build() {
      const tall = this.app.tall;
      this.low = tall ? 62 : 0;   // upright, the four levels take two rows and the rest moves down
      this.buttons.clear();
      this.colorBtns = [];
      [['white', 'White'], ['random', 'Random'], ['black', 'Black']].forEach(([id, label], i) => {
        const b = new Button(label, 400 + i * 165, 250, 150, 52, () => { this.color = id; this.sync(); });
        b.id = id;
        this.colorBtns.push(this.buttons.add(b));
      });
      this.levelBtns = [];
      window.ChessAI.LEVELS.forEach((lvl, i) => {
        const b = new Button(lvl.name, tall ? 420 + (i % 2) * 228 : 340 + i * 155, tall ? 400 + (i >> 1) * 64 : 400, tall ? 212 : 140, 52, () => { this.level = i; this.sync(); });
        this.levelBtns.push(this.buttons.add(b));
      });
      this.buttons.add(new Button('Back', 440, 620 + this.low, 180, 56, () => this.app.switchTo('title', {}), { key: 'Esc' }));
      this.buttons.add(new Button('Start Game', 660, 620 + this.low, 180, 56, () => this.start(), { primary: true, key: 'Enter' }));
      this.sync();
    }

    sync() {
      this.colorBtns.forEach((b) => { b.toggled = b.id === this.color; });
      this.levelBtns.forEach((b, i) => { b.toggled = i === this.level; });
    }

    start() {
      let color = this.color;
      if (color === 'random') color = Math.random() < 0.5 ? 'white' : 'black';
      // Remember choices as new defaults.
      this.app.settings.defaultColor = this.color;
      this.app.settings.defaultDifficulty = this.level;
      this.app.saveSettings();
      this.app.switchTo('play', { newGame: true, playerColor: color, level: this.level });
    }

    update(dt) { this.t += dt; this.buttons.update(dt); }

    draw(ctx) {
      const low = this.low;
      if (this.app.tall) ui.panel(ctx, 384, 90, 512, 702, 22); else ui.panel(ctx, 300, 90, 680, 640, 22);
      ui.text(ctx, 'New Game', 640, 150, { size: 46, weight: 700, font: SERIF, align: 'center', color: COLORS.accent });
      ui.text(ctx, 'Play as', 640, 222, { size: 18, align: 'center', color: COLORS.textDim });
      ui.text(ctx, 'Opponent strength', 640, 372, { size: 18, align: 'center', color: COLORS.textDim });
      ui.text(ctx, LEVEL_INFO[this.level], 640, 488 + low, { size: 17, align: 'center' });
      // difficulty pips
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(610 + i * 20, 520 + low, 6, 0, Math.PI * 2);
        ctx.fillStyle = i <= this.level ? COLORS.accent : 'rgba(255,255,255,0.12)';
        ctx.fill();
      }
      const lvl = window.ChessAI.LEVELS[this.level];
      ui.text(ctx, `Win to score up to ${(lvl.base + 1000).toLocaleString()} points`, 640, 556 + low, { size: 14, align: 'center', color: COLORS.textDim });
      this.buttons.draw(ctx);
    }

    mouseMove(x, y) { return this.buttons.mouseMove(x, y); }
    mouseDown(x, y) { this.buttons.mouseDown(x, y); }
    mouseUp(x, y) { this.buttons.mouseUp(x, y); }
    key(e) {
      if (e.key === 'Escape') { this.app.switchTo('title', {}); return true; }
      if (e.key === 'Enter') { this.start(); return true; }
      if (e.key === 'ArrowLeft') { this.level = Math.max(0, this.level - 1); this.sync(); return true; }
      if (e.key === 'ArrowRight') { this.level = Math.min(3, this.level + 1); this.sync(); return true; }
      return false;
    }
  }

  window.CC.SetupScene = SetupScene;
})();
