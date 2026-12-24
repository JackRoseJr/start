/* Chess Coach — Web Worker that runs the AI search off the render thread. */
/* global importScripts, Chess, ChessAI */
importScripts('chess.js', 'ai.js');

self.onmessage = (e) => {
  const { id, fen, opts } = e.data;
  try {
    const pos = new Chess.Position(fen);
    const r = ChessAI.search(pos, opts);
    self.postMessage({
      id,
      ok: true,
      result: {
        move: r.move ? pos.moveToUci(r.move) : null,
        score: r.score, depth: r.depth, nodes: r.nodes, timeMs: r.timeMs,
      },
    });
  } catch (err) {
    self.postMessage({ id, ok: false, error: String(err && err.message || err) });
  }
};
