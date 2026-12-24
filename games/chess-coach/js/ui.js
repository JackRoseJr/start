/* Chess Coach — canvas UI toolkit: theme, drawing helpers, buttons. */
(function () {
  'use strict';

  const FONT = '"Segoe UI", "Helvetica Neue", Arial, sans-serif';
  const SERIF = 'Georgia, "Times New Roman", serif';

  const COLORS = {
    bg0: '#14110f',
    bg1: '#221c18',
    panel: 'rgba(32,27,23,0.92)',
    panelEdge: 'rgba(255,220,170,0.12)',
    text: '#f1e7d8',
    textDim: '#a89a87',
    accent: '#e0a84f',
    accent2: '#7fc4a4',
    danger: '#e0675a',
    btn: '#3a2f27',
    btnHover: '#4d3e33',
    btnActive: '#e0a84f',
  };

  const BOARD_THEMES = {
    walnut: { name: 'Walnut', light: '#ecd6b0', dark: '#a8774f', frame: '#3b2a1e' },
    tournament: { name: 'Tournament', light: '#eeeed2', dark: '#769656', frame: '#2f3a28' },
    ocean: { name: 'Ocean', light: '#dee3e6', dark: '#7b97ad', frame: '#2a3440' },
    marble: { name: 'Marble', light: '#e8e4dc', dark: '#9e928a', frame: '#3a3532' },
  };

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function panel(ctx, x, y, w, h, r) {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
    roundRect(ctx, x, y, w, h, r || 14);
    ctx.fillStyle = COLORS.panel; ctx.fill();
    ctx.restore();
    roundRect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r || 14);
    ctx.strokeStyle = COLORS.panelEdge; ctx.lineWidth = 1; ctx.stroke();
  }

  function text(ctx, str, x, y, opts) {
    const o = opts || {};
    ctx.font = `${o.weight || 400} ${o.size || 16}px ${o.font || FONT}`;
    ctx.fillStyle = o.color || COLORS.text;
    ctx.textAlign = o.align || 'left';
    ctx.textBaseline = o.baseline || 'middle';
    if (o.shadow) { ctx.save(); ctx.shadowColor = o.shadow; ctx.shadowBlur = o.shadowBlur || 12; }
    ctx.fillText(str, x, y);
    if (o.shadow) ctx.restore();
  }

  /** Word-wraps text into lines that fit maxWidth. */
  function wrap(ctx, str, maxWidth, size, weight) {
    ctx.font = `${weight || 400} ${size}px ${FONT}`;
    const words = String(str).split(/\s+/);
    const lines = [];
    let line = '';
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; }
      else line = test;
    }
    if (line) lines.push(line);
    return lines;
  }

  const TOUCH = matchMedia('(pointer:coarse)').matches;   // no keyboard, so no key names on the buttons

  class Button {
    constructor(label, x, y, w, h, onClick, opts) {
      this.label = label; this.x = x; this.y = y; this.w = w; this.h = h;
      this.onClick = onClick;
      const o = opts || {};
      this.size = o.size || 18;
      this.primary = !!o.primary;
      this.toggled = false;
      this.enabled = o.enabled !== undefined ? o.enabled : true;
      this.visible = true;
      this.hover = 0;       // animated 0..1
      this.isHover = false;
      this.pressed = false;
      this.key = o.key || '';
      this.danger = !!o.danger;
    }

    contains(px, py) {
      return this.visible && px >= this.x && px <= this.x + this.w && py >= this.y && py <= this.y + this.h;
    }

    update(dt) {
      const target = this.isHover && this.enabled ? 1 : 0;
      this.hover += (target - this.hover) * Math.min(1, dt * 14);
    }

    draw(ctx) {
      if (!this.visible) return;
      const lift = this.hover * 2 - (this.pressed ? 2 : 0);
      const x = this.x, y = this.y - lift, w = this.w, h = this.h;
      ctx.save();
      ctx.globalAlpha = this.enabled ? 1 : 0.4;
      ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 8 + this.hover * 6; ctx.shadowOffsetY = 3 + lift;
      roundRect(ctx, x, y, w, h, Math.min(12, h / 2));
      let fill;
      if (this.primary || this.toggled) {
        fill = ctx.createLinearGradient(0, y, 0, y + h);
        fill.addColorStop(0, '#f0bf6a'); fill.addColorStop(1, '#c98c35');
      } else if (this.danger) {
        fill = this.hover > 0.5 ? '#7a3a33' : '#5a2d28';
      } else {
        fill = this.hover > 0.01 ? blend(COLORS.btn, COLORS.btnHover, this.hover) : COLORS.btn;
      }
      ctx.fillStyle = fill; ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = this.enabled ? 1 : 0.4;
      roundRect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, Math.min(12, h / 2));
      ctx.strokeStyle = (this.primary || this.toggled) ? 'rgba(255,240,200,0.6)' : `rgba(224,168,79,${0.15 + this.hover * 0.5})`;
      ctx.lineWidth = 1; ctx.stroke();
      const dark = this.primary || this.toggled;
      text(ctx, this.label, x + w / 2, y + h / 2 + 1, { size: this.size, weight: 600, align: 'center', color: dark ? '#2a1d10' : COLORS.text });
      if (this.key && w > 90 && !TOUCH) text(ctx, this.key, x + w - 10, y + h / 2 + 1, { size: 11, align: 'right', color: dark ? 'rgba(42,29,16,0.6)' : COLORS.textDim });
      ctx.restore();
    }
  }

  function hexToRgb(h) {
    const n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function blend(a, b, t) {
    const A = hexToRgb(a), B = hexToRgb(b);
    return `rgb(${Math.round(A[0] + (B[0] - A[0]) * t)},${Math.round(A[1] + (B[1] - A[1]) * t)},${Math.round(A[2] + (B[2] - A[2]) * t)})`;
  }

  /** Manages hover/press/click for a set of buttons. */
  class ButtonGroup {
    constructor(app) { this.app = app; this.buttons = []; }
    add(b) { this.buttons.push(b); return b; }
    clear() { this.buttons = []; }
    update(dt) { for (const b of this.buttons) b.update(dt); }
    draw(ctx) { for (const b of this.buttons) b.draw(ctx); }
    mouseMove(x, y) {
      let any = false;
      for (const b of this.buttons) {
        const h = b.contains(x, y) && b.enabled;
        if (h && !b.isHover) this.app.sound.play('hover');
        b.isHover = h; any = any || h;
      }
      return any;
    }
    mouseDown(x, y) {
      for (const b of this.buttons) if (b.contains(x, y) && b.enabled) { b.pressed = true; return true; }
      return false;
    }
    mouseUp(x, y) {
      let handled = false;
      for (const b of this.buttons) {
        if (b.pressed && b.contains(x, y) && b.enabled) {
          b.pressed = false;
          this.app.sound.play('click');
          b.onClick && b.onClick(b);
          handled = true;
        }
        b.pressed = false;
      }
      return handled;
    }
    resetHover() { for (const b of this.buttons) { b.isHover = false; b.pressed = false; } }
  }

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  window.CC = window.CC || {};
  window.CC.ui = { FONT, SERIF, COLORS, BOARD_THEMES, roundRect, panel, text, wrap, Button, ButtonGroup, easeOutCubic, easeInOutCubic };
})();
