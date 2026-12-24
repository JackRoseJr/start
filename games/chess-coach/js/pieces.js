/*
 * Chess Coach — vector chess pieces drawn with canvas paths (no fonts or image files),
 * cached as sprites per size for fast 60 FPS rendering.
 */
(function () {
  'use strict';
  const { PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING, WHITE } = window.Chess;

  // All shapes are authored in a 100x100 box.
  function base(ctx) {
    ctx.beginPath();
    ctx.moveTo(22, 90);
    ctx.lineTo(78, 90);
    ctx.quadraticCurveTo(80, 82, 74, 80);
    ctx.lineTo(26, 80);
    ctx.quadraticCurveTo(20, 82, 22, 90);
    ctx.closePath();
  }

  function collar(ctx, y, w) {
    ctx.beginPath();
    ctx.ellipse(50, y, w, 4.5, 0, 0, Math.PI * 2);
  }

  const SHAPES = {};

  SHAPES[PAWN] = (ctx, fill) => {
    base(ctx); fill();
    ctx.beginPath();
    ctx.moveTo(34, 80);
    ctx.quadraticCurveTo(38, 62, 44, 50);
    ctx.lineTo(56, 50);
    ctx.quadraticCurveTo(62, 62, 66, 80);
    ctx.closePath(); fill();
    collar(ctx, 49, 12); fill();
    ctx.beginPath(); ctx.arc(50, 34, 13, 0, Math.PI * 2); fill();
  };

  SHAPES[ROOK] = (ctx, fill) => {
    base(ctx); fill();
    ctx.beginPath();
    ctx.moveTo(30, 80); ctx.lineTo(34, 40); ctx.lineTo(66, 40); ctx.lineTo(70, 80); ctx.closePath(); fill();
    collar(ctx, 40, 20); fill();
    ctx.beginPath();
    ctx.moveTo(28, 38); ctx.lineTo(28, 18); ctx.lineTo(37, 18); ctx.lineTo(37, 25); ctx.lineTo(45, 25);
    ctx.lineTo(45, 18); ctx.lineTo(55, 18); ctx.lineTo(55, 25); ctx.lineTo(63, 25); ctx.lineTo(63, 18);
    ctx.lineTo(72, 18); ctx.lineTo(72, 38); ctx.closePath(); fill();
  };

  SHAPES[KNIGHT] = (ctx, fill, detail) => {
    base(ctx); fill();
    ctx.beginPath();
    ctx.moveTo(30, 80);
    ctx.quadraticCurveTo(30, 64, 42, 54);
    ctx.quadraticCurveTo(46, 50, 40, 47);
    ctx.lineTo(28, 52);
    ctx.quadraticCurveTo(20, 50, 22, 42);
    ctx.lineTo(38, 24);
    ctx.lineTo(40, 13);
    ctx.lineTo(47, 20);
    ctx.quadraticCurveTo(68, 18, 74, 44);
    ctx.quadraticCurveTo(78, 64, 72, 80);
    ctx.closePath(); fill();
    detail(() => {
      ctx.beginPath(); ctx.arc(42, 32, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(27, 45); ctx.lineTo(31, 44); ctx.stroke();
      // mane
      ctx.beginPath(); ctx.moveTo(56, 24); ctx.quadraticCurveTo(68, 40, 66, 74); ctx.stroke();
    });
  };

  SHAPES[BISHOP] = (ctx, fill, detail) => {
    base(ctx); fill();
    ctx.beginPath();
    ctx.moveTo(34, 80); ctx.quadraticCurveTo(40, 66, 43, 56); ctx.lineTo(57, 56); ctx.quadraticCurveTo(60, 66, 66, 80);
    ctx.closePath(); fill();
    collar(ctx, 56, 14); fill();
    ctx.beginPath();
    ctx.moveTo(50, 17);
    ctx.bezierCurveTo(64, 28, 68, 40, 60, 50);
    ctx.lineTo(40, 50);
    ctx.bezierCurveTo(32, 40, 36, 28, 50, 17);
    ctx.closePath(); fill();
    ctx.beginPath(); ctx.arc(50, 13, 5, 0, Math.PI * 2); fill();
    detail(() => {
      ctx.beginPath(); ctx.moveTo(55, 28); ctx.lineTo(47, 40); ctx.stroke();
    });
  };

  SHAPES[QUEEN] = (ctx, fill) => {
    base(ctx); fill();
    ctx.beginPath();
    ctx.moveTo(30, 80); ctx.quadraticCurveTo(38, 64, 40, 54); ctx.lineTo(60, 54); ctx.quadraticCurveTo(62, 64, 70, 80);
    ctx.closePath(); fill();
    collar(ctx, 54, 18); fill();
    ctx.beginPath();
    ctx.moveTo(32, 50); ctx.lineTo(22, 22); ctx.lineTo(38, 38); ctx.lineTo(42, 16); ctx.lineTo(50, 36);
    ctx.lineTo(58, 16); ctx.lineTo(62, 38); ctx.lineTo(78, 22); ctx.lineTo(68, 50); ctx.closePath(); fill();
    for (const [x, y] of [[22, 20], [42, 14], [58, 14], [78, 20]]) { ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); fill(); }
    ctx.beginPath(); ctx.arc(50, 33, 3.5, 0, Math.PI * 2); fill();
  };

  SHAPES[KING] = (ctx, fill) => {
    base(ctx); fill();
    ctx.beginPath();
    ctx.moveTo(30, 80); ctx.quadraticCurveTo(38, 64, 40, 54); ctx.lineTo(60, 54); ctx.quadraticCurveTo(62, 64, 70, 80);
    ctx.closePath(); fill();
    collar(ctx, 54, 18); fill();
    ctx.beginPath();
    ctx.moveTo(32, 50);
    ctx.bezierCurveTo(18, 40, 26, 22, 42, 30);
    ctx.quadraticCurveTo(50, 24, 58, 30);
    ctx.bezierCurveTo(74, 22, 82, 40, 68, 50);
    ctx.closePath(); fill();
    ctx.beginPath();
    ctx.moveTo(47, 28); ctx.lineTo(47, 17); ctx.lineTo(41, 17); ctx.lineTo(41, 11); ctx.lineTo(47, 11);
    ctx.lineTo(47, 5); ctx.lineTo(53, 5); ctx.lineTo(53, 11); ctx.lineTo(59, 11); ctx.lineTo(59, 17);
    ctx.lineTo(53, 17); ctx.lineTo(53, 28); ctx.closePath(); fill();
  };

  class PieceSprites {
    constructor() { this.cache = new Map(); }

    get(piece, size) {
      const px = Math.max(8, Math.round(size));
      const key = piece + ':' + px;
      let c = this.cache.get(key);
      if (!c) {
        c = this.render(piece, px);
        this.cache.set(key, c);
        if (this.cache.size > 96) this.cache.delete(this.cache.keys().next().value);
      }
      return c;
    }

    render(piece, px) {
      const canvas = document.createElement('canvas');
      canvas.width = px; canvas.height = px;
      const ctx = canvas.getContext('2d');
      const type = piece & 7, white = (piece & 8) === WHITE;
      const s = px / 100;
      ctx.scale(s, s);
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';

      const bodyFill = (() => {
        const g = ctx.createLinearGradient(20, 0, 80, 100);
        if (white) { g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#d9cfbd'); }
        else { g.addColorStop(0, '#4a4540'); g.addColorStop(1, '#151311'); }
        return g;
      })();
      const outline = white ? '#2a2420' : '#0a0908';
      const detailColor = white ? '#2a2420' : '#c9bfae';

      // Pass 1: soft drop shadow silhouette.
      ctx.save();
      ctx.translate(2, 3);
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      SHAPES[type](ctx, () => ctx.fill(), () => {});
      ctx.restore();

      // Pass 2: outline (thick stroke under the fill) then the body fill.
      ctx.strokeStyle = outline;
      ctx.lineWidth = 5;
      SHAPES[type](ctx, () => ctx.stroke(), () => {});
      ctx.fillStyle = bodyFill;
      SHAPES[type](ctx, () => ctx.fill(), () => {});

      // Pass 3: inner details & a highlight rim.
      ctx.fillStyle = detailColor; ctx.strokeStyle = detailColor; ctx.lineWidth = 2.2;
      SHAPES[type](ctx, () => {}, (fn) => fn());
      ctx.globalCompositeOperation = 'source-atop';
      const hl = ctx.createLinearGradient(0, 0, 100, 0);
      hl.addColorStop(0, white ? 'rgba(255,255,255,0.0)' : 'rgba(255,255,255,0.10)');
      hl.addColorStop(0.35, 'rgba(255,255,255,0)');
      hl.addColorStop(1, 'rgba(0,0,0,0.12)');
      ctx.fillStyle = hl; ctx.fillRect(0, 0, 100, 100);
      return canvas;
    }
  }

  window.CC = window.CC || {};
  window.CC.PieceSprites = PieceSprites;
})();
