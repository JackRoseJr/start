/* Chess Coach — title screen. */
(function () {
  'use strict';
  const { ui } = window.CC;
  const { Button, ButtonGroup, COLORS, SERIF } = ui;

  class TitleScene {
    constructor(app) {
      this.app = app;
      this.buttons = new ButtonGroup(app);
      this.floaters = [];
      for (let i = 0; i < 18; i++) this.floaters.push(this.makeFloater(true));
      this.t = 0;
    }

    makeFloater(initial) {
      const types = [1, 1, 1, 2, 3, 4, 5, 6];
      const size = 40 + Math.random() * 70;
      return {
        piece: types[Math.floor(Math.random() * types.length)] | (Math.random() < 0.5 ? 0 : 8),
        x: Math.random() * 1280,
        y: initial ? Math.random() * 900 : 860 + Math.random() * 80,
        size,
        vy: -(10 + Math.random() * 18) * (size / 80),
        rot: (Math.random() - 0.5) * 0.6,
        vr: (Math.random() - 0.5) * 0.3,
        alpha: 0.05 + Math.random() * 0.12,
        sway: Math.random() * Math.PI * 2,
      };
    }

    frame() { return [340, 10, 600, 780]; }

    enter() {
      this.t = 0;
      this.buttons.clear();
      const cx = 640, w = 300, h = 54;
      let y = 400;
      const add = (label, fn, opts) => { this.buttons.add(new Button(label, cx - w / 2, y, w, h, fn, Object.assign({ size: 20 }, opts))); y += h + 14; };
      if (this.app.savegame && this.app.savegame.moves) {
        add('Continue Game', () => this.app.switchTo('play', { resume: true, fromSave: true }), { primary: true });
      }
      add('New Game', () => this.app.switchTo('setup', {}), { primary: !(this.app.savegame && this.app.savegame.moves) });
      add('Settings', () => this.app.switchTo('settings', { returnTo: 'title' }));
      add('High Scores', () => this.app.switchTo('scores', {}));
      add('Quit', () => this.app.quit());
    }

    update(dt) {
      this.t += dt;
      this.buttons.update(dt);
      for (let i = 0; i < this.floaters.length; i++) {
        const f = this.floaters[i];
        f.y += f.vy * dt;
        f.rot += f.vr * dt;
        f.sway += dt * 0.6;
        if (f.y < -120) this.floaters[i] = this.makeFloater(false);
      }
    }

    draw(ctx) {
      // Faint checkerboard in the background, slowly drifting.
      ctx.save();
      ctx.globalAlpha = 0.05;
      const s = 80, off = (this.t * 8) % (s * 2);
      for (let y = -s * 2; y < 800 + s; y += s) {
        for (let x = -s * 2; x < 1280 + s; x += s) {
          if (((Math.floor((x + 10000) / s) + Math.floor((y + 10000) / s)) & 1) === 0) {
            ctx.fillStyle = '#e8c48a';
            ctx.fillRect(x + off, y + off, s, s);
          }
        }
      }
      ctx.restore();

      for (const f of this.floaters) {
        const sprite = this.app.pieces.get(f.piece, f.size);
        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.translate(f.x + Math.sin(f.sway) * 20, f.y);
        ctx.rotate(f.rot);
        ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }

      // Title
      const intro = Math.min(1, this.t * 1.5);
      const ty = 200 - (1 - ui.easeOutCubic(intro)) * 40;
      ctx.save();
      ctx.globalAlpha = intro;
      const king = this.app.pieces.get(6, 120);
      const bob = Math.sin(this.t * 1.6) * 4;
      ctx.drawImage(king, 640 - 60, ty - 175 + bob, 120, 120);
      ctx.font = `700 92px ${SERIF}`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const g = ctx.createLinearGradient(0, ty - 50, 0, ty + 40);
      g.addColorStop(0, '#ffe2a8'); g.addColorStop(0.5, '#e0a84f'); g.addColorStop(1, '#9b6a28');
      ctx.shadowColor = 'rgba(224,168,79,0.45)'; ctx.shadowBlur = 30;
      ctx.fillStyle = g;
      ctx.fillText('Chess Coach', 640, ty);
      ctx.shadowBlur = 0;
      ui.text(ctx, 'Play the engine · Ask for hints · Learn from every move', 640, ty + 70, { size: 20, align: 'center', color: COLORS.textDim });
      ctx.restore();

      this.buttons.draw(ctx);

      const best = this.app.highScores[0];
      const footer = best ? `Best score: ${best.score.toLocaleString()}  ·  v1.0.0` : 'v1.0.0';
      ui.text(ctx, footer, 640, 772, { size: 13, align: 'center', color: COLORS.textDim });
      if (!this.app.touch) ui.text(ctx, 'F11 fullscreen', 1260, 772, { size: 12, align: 'right', color: 'rgba(168,154,135,0.6)' });
    }

    mouseMove(x, y) { return this.buttons.mouseMove(x, y); }
    mouseDown(x, y) { this.buttons.mouseDown(x, y); }
    mouseUp(x, y) { this.buttons.mouseUp(x, y); }
    key(e) {
      if (e.key === 'Enter') { this.buttons.buttons[0].onClick(); return true; }
      return false;
    }
  }

  window.CC.TitleScene = TitleScene;
})();
