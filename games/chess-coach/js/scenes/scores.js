/* Chess Coach — high scores table (persisted to %APPDATA%\Chess Coach\highscores.json). */
(function () {
  'use strict';
  const { ui } = window.CC;
  const { Button, ButtonGroup, COLORS, SERIF } = ui;

  function fmtTime(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  class ScoresScene {
    constructor(app) {
      this.app = app;
      this.buttons = new ButtonGroup(app);
      this.t = 0;
    }

    frame() { return [362, 42, 556, 736]; }

    enter(params) {
      this.t = 0;
      this.highlight = params && params.highlight ? params.highlight : 0;
      this.confirmClear = false;
      this.buttons.clear();
      this.buttons.add(new Button('Back', 450, 690, 180, 54, () => this.app.switchTo('title', {}), { primary: true, key: 'Esc' }));
      this.clearBtn = this.buttons.add(new Button('Clear Scores', 650, 690, 180, 54, () => this.clear(), { danger: true }));
      this.clearBtn.enabled = this.app.highScores.length > 0;
    }

    clear() {
      if (!this.confirmClear) { this.confirmClear = true; this.clearBtn.label = 'Confirm Clear'; return; }
      this.app.highScores = [];
      this.app.saveHighScores();
      this.confirmClear = false;
      this.clearBtn.label = 'Clear Scores';
      this.clearBtn.enabled = false;
      this.app.showToast('High scores cleared');
    }

    update(dt) { this.t += dt; this.buttons.update(dt); }

    draw(ctx) {
      const tall = this.app.tall;
      if (tall) ui.panel(ctx, 370, 50, 540, 720, 22); else ui.panel(ctx, 180, 50, 920, 720, 22);
      ui.text(ctx, 'High Scores', 640, 108, { size: 44, weight: 700, font: SERIF, align: 'center', color: COLORS.accent });
      const cols = tall ? [
        { label: '#', x: 400, align: 'left' },
        { label: 'Score', x: 520, align: 'right' },
        { label: 'Result', x: 550, align: 'left' },
        { label: 'Opponent', x: 640, align: 'left' },
        { label: 'Time', x: 880, align: 'right' },
      ] : [
        { label: '#', x: 230, align: 'left' },
        { label: 'Score', x: 360, align: 'right' },
        { label: 'Result', x: 400, align: 'left' },
        { label: 'Opponent', x: 540, align: 'left' },
        { label: 'Played as', x: 680, align: 'left' },
        { label: 'Moves', x: 820, align: 'right' },
        { label: 'Time', x: 900, align: 'right' },
        { label: 'Date', x: 1050, align: 'right' },
      ];
      const top = 170;
      cols.forEach((c) => ui.text(ctx, c.label, c.x, top, { size: 14, weight: 700, align: c.align, color: COLORS.textDim }));
      ctx.fillStyle = 'rgba(224,168,79,0.3)'; ctx.fillRect(tall ? 390 : 220, top + 16, tall ? 500 : 840, 1);

      const list = this.app.highScores;
      if (!list.length) {
        ui.text(ctx, 'No scores yet. Beat (or draw) the coach to get on the board!', 640, 400, { size: tall ? 16 : 18, align: 'center', color: COLORS.textDim });
      }
      list.forEach((e, i) => {
        const y = top + 46 + i * 46;
        const appear = Math.min(1, Math.max(0, this.t * 6 - i * 0.4));
        ctx.save();
        ctx.globalAlpha = appear;
        ctx.translate((1 - appear) * 30, 0);
        if (this.highlight === i + 1) {
          const pulse = 0.18 + Math.sin(this.t * 4) * 0.08;
          ui.roundRect(ctx, tall ? 385 : 215, y - 20, tall ? 510 : 850, 40, 8);
          ctx.fillStyle = `rgba(224,168,79,${pulse})`; ctx.fill();
        } else if (i % 2 === 0) {
          ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fillRect(tall ? 385 : 215, y - 20, tall ? 510 : 850, 40);
        }
        const medal = ['#f3c94f', '#c9d1d9', '#cd8a4f'][i];
        if (medal) { ctx.beginPath(); ctx.arc(tall ? 406 : 236, y, 12, 0, Math.PI * 2); ctx.fillStyle = medal; ctx.fill(); }
        ui.text(ctx, String(i + 1), tall ? 406 : 236, y + 1, { size: 14, weight: 700, align: 'center', color: medal ? '#2a1d10' : COLORS.text });
        ui.text(ctx, e.score.toLocaleString(), tall ? 520 : 360, y, { size: 18, weight: 700, align: 'right', color: COLORS.accent });
        ui.text(ctx, e.result, tall ? 550 : 400, y, { size: 16, color: e.result === 'Win' ? COLORS.accent2 : COLORS.text });
        ui.text(ctx, e.difficulty, tall ? 640 : 540, y, { size: 16 });
        if (!tall) ui.text(ctx, e.color === 'white' ? 'White' : 'Black', 680, y, { size: 16 });
        if (!tall) ui.text(ctx, String(e.moves), 820, y, { size: 16, align: 'right' });
        ui.text(ctx, fmtTime(e.seconds), tall ? 880 : 900, y, { size: 16, align: 'right' });
        if (!tall) ui.text(ctx, new Date(e.date).toLocaleDateString(), 1050, y, { size: 15, align: 'right', color: COLORS.textDim });
        ctx.restore();
      });
      ui.text(ctx, 'Score = level bonus + speed bonus − 150 per hint − 75 per undo', 640, 664, { size: 13, align: 'center', color: COLORS.textDim });
      this.buttons.draw(ctx);
    }

    mouseMove(x, y) { return this.buttons.mouseMove(x, y); }
    mouseDown(x, y) { this.buttons.mouseDown(x, y); }
    mouseUp(x, y) { this.buttons.mouseUp(x, y); }
    key(e) {
      if (e.key === 'Escape' || e.key === 'Enter') { this.app.switchTo('title', {}); return true; }
      return false;
    }
  }

  window.CC.ScoresScene = ScoresScene;
})();
