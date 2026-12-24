/* Chess Coach — asynchronous engine API. Uses a Web Worker; falls back to the main thread. */
/* global Chess, ChessAI */
(function () {
  'use strict';

  class EngineClient {
    constructor() {
      this.nextId = 1;
      this.pending = null; // { id, resolve, fen, opts }
      this.worker = null;
      this.spawn();
    }

    spawn() {
      try {
        this.worker = new Worker('js/ai-worker.js');
        this.worker.onmessage = (e) => this.onMessage(e.data);
        this.worker.onerror = (e) => {
          console.warn('AI worker failed, using main-thread search:', e && e.message);
          if (e && e.preventDefault) e.preventDefault();
          this.worker = null;
          if (this.pending) this.runInline(this.pending);
        };
      } catch (err) {
        console.warn('Web Workers unavailable, using main-thread search:', err && err.message);
        this.worker = null;
      }
    }

    onMessage(data) {
      if (!this.pending || data.id !== this.pending.id) return; // stale (cancelled) result
      const p = this.pending;
      this.pending = null;
      if (data.ok) p.resolve(data.result);
      else { console.error('Engine error:', data.error); p.resolve(null); }
    }

    runInline(req) {
      // Give the renderer a couple of frames to paint "thinking..." before blocking.
      setTimeout(() => {
        if (!this.pending || this.pending.id !== req.id) return;
        const pos = new Chess.Position(req.fen);
        const r = ChessAI.search(pos, req.opts);
        if (!this.pending || this.pending.id !== req.id) return;
        this.pending = null;
        req.resolve({ move: r.move ? pos.moveToUci(r.move) : null, score: r.score, depth: r.depth, nodes: r.nodes, timeMs: r.timeMs });
      }, 50);
    }

    /** Resolves to {move(uci), score, depth, nodes, timeMs} or null if cancelled. */
    search(fen, opts) {
      this.cancel();
      return new Promise((resolve) => {
        const req = { id: this.nextId++, resolve, fen, opts };
        this.pending = req;
        if (this.worker) this.worker.postMessage({ id: req.id, fen, opts });
        else this.runInline(req);
      });
    }

    get busy() { return !!this.pending; }

    cancel() {
      if (!this.pending) return;
      const p = this.pending;
      this.pending = null;
      if (this.worker) { this.worker.terminate(); this.spawn(); }
      p.resolve(null);
    }
  }

  window.CC = window.CC || {};
  window.CC.EngineClient = EngineClient;
})();
