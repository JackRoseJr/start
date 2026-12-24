/*
 * Chess Coach — AI: negamax with alpha-beta pruning, iterative deepening,
 * quiescence search, check extensions and move ordering (MVV-LVA, killers, history).
 */
(function (root) {
  'use strict';
  const C = root.Chess || (typeof require !== 'undefined' ? require('./chess.js') : null);
  const { WHITE, PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING, typeOf, colorOf, FLAG_PROMO } = C;

  const VALUE = [0, 100, 320, 330, 500, 900, 0];
  const MATE = 100000;
  const INF = 1000000;
  const MAX_PLY = 64;

  // Piece-square tables, written from White's point of view with a8 first (index = (7-rank)*8+file).
  const PST = [];
  PST[PAWN] = [
    0, 0, 0, 0, 0, 0, 0, 0,
    50, 50, 50, 50, 50, 50, 50, 50,
    10, 10, 20, 30, 30, 20, 10, 10,
    5, 5, 10, 25, 25, 10, 5, 5,
    0, 0, 0, 20, 20, 0, 0, 0,
    5, -5, -10, 0, 0, -10, -5, 5,
    5, 10, 10, -20, -20, 10, 10, 5,
    0, 0, 0, 0, 0, 0, 0, 0];
  PST[KNIGHT] = [
    -50, -40, -30, -30, -30, -30, -40, -50,
    -40, -20, 0, 0, 0, 0, -20, -40,
    -30, 0, 10, 15, 15, 10, 0, -30,
    -30, 5, 15, 20, 20, 15, 5, -30,
    -30, 0, 15, 20, 20, 15, 0, -30,
    -30, 5, 10, 15, 15, 10, 5, -30,
    -40, -20, 0, 5, 5, 0, -20, -40,
    -50, -40, -30, -30, -30, -30, -40, -50];
  PST[BISHOP] = [
    -20, -10, -10, -10, -10, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 10, 10, 5, 0, -10,
    -10, 5, 5, 10, 10, 5, 5, -10,
    -10, 0, 10, 10, 10, 10, 0, -10,
    -10, 10, 10, 10, 10, 10, 10, -10,
    -10, 5, 0, 0, 0, 0, 5, -10,
    -20, -10, -10, -10, -10, -10, -10, -20];
  PST[ROOK] = [
    0, 0, 0, 0, 0, 0, 0, 0,
    5, 10, 10, 10, 10, 10, 10, 5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    0, 0, 0, 5, 5, 0, 0, 0];
  PST[QUEEN] = [
    -20, -10, -10, -5, -5, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 5, 5, 5, 0, -10,
    -5, 0, 5, 5, 5, 5, 0, -5,
    0, 0, 5, 5, 5, 5, 0, -5,
    -10, 5, 5, 5, 5, 5, 0, -10,
    -10, 0, 5, 0, 0, 0, 0, -10,
    -20, -10, -10, -5, -5, -10, -10, -20];
  const KING_MG = [
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -20, -30, -30, -40, -40, -30, -30, -20,
    -10, -20, -20, -20, -20, -20, -20, -10,
    20, 20, 0, 0, 0, 0, 20, 20,
    20, 30, 10, 0, 0, 10, 30, 20];
  const KING_EG = [
    -50, -40, -30, -20, -20, -30, -40, -50,
    -30, -20, -10, 0, 0, -10, -20, -30,
    -30, -10, 20, 30, 30, 20, -10, -30,
    -30, -10, 30, 40, 40, 30, -10, -30,
    -30, -10, 30, 40, 40, 30, -10, -30,
    -30, -10, 20, 30, 30, 20, -10, -30,
    -30, -30, 0, 0, 0, 0, -30, -30,
    -50, -30, -30, -30, -30, -30, -30, -50];
  const PASSED_BONUS = [0, 5, 10, 20, 35, 60, 100, 0]; // by relative rank

  const now = (typeof performance !== 'undefined' && performance.now) ? () => performance.now() : () => Date.now();

  function pstIndex(sq, color) {
    const r = sq >> 4, f = sq & 7;
    return color === WHITE ? (7 - r) * 8 + f : r * 8 + f;
  }

  /** Static evaluation in centipawns from the side-to-move's perspective. */
  function evaluate(pos) {
    const b = pos.board;
    let mg = 0, phase = 0;
    const bishops = [0, 0];
    const pawnFiles = [new Int8Array(8), new Int8Array(8)];
    const pawnSqs = [[], []];
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) { sq += 7; continue; }
      const p = b[sq];
      if (!p) continue;
      const t = typeOf(p), c = colorOf(p), ci = c >> 3;
      const sign = c === WHITE ? 1 : -1;
      if (t === KING) continue;
      mg += sign * (VALUE[t] + PST[t][pstIndex(sq, c)]);
      if (t === KNIGHT || t === BISHOP) phase += 1;
      else if (t === ROOK) phase += 2;
      else if (t === QUEEN) phase += 4;
      if (t === BISHOP) bishops[ci]++;
      if (t === PAWN) { pawnFiles[ci][sq & 7]++; pawnSqs[ci].push(sq); }
    }
    // Kings: blend middlegame and endgame tables by remaining material (phase 24 = opening).
    const ph = Math.min(phase, 24) / 24;
    for (let ci = 0; ci < 2; ci++) {
      const c = ci << 3, sq = pos.kings[ci], idx = pstIndex(sq, c);
      const v = KING_MG[idx] * ph + KING_EG[idx] * (1 - ph);
      mg += (c === WHITE ? 1 : -1) * v;
    }
    // Bishop pair
    if (bishops[0] >= 2) mg += 30;
    if (bishops[1] >= 2) mg -= 30;
    // Pawn structure: doubled, isolated, passed
    for (let ci = 0; ci < 2; ci++) {
      const sign = ci === 0 ? 1 : -1;
      const own = pawnFiles[ci];
      for (let f = 0; f < 8; f++) {
        if (own[f] > 1) mg -= sign * 15 * (own[f] - 1);
        if (own[f] && !(f > 0 && own[f - 1]) && !(f < 7 && own[f + 1])) mg -= sign * 12 * own[f];
      }
      for (const sq of pawnSqs[ci]) {
        const f = sq & 7, r = sq >> 4;
        let passed = true;
        for (const osq of pawnSqs[ci ^ 1]) {
          const of = osq & 7, or = osq >> 4;
          if (Math.abs(of - f) <= 1 && (ci === 0 ? or > r : or < r)) { passed = false; break; }
        }
        if (passed) {
          const rel = ci === 0 ? r : 7 - r;
          mg += sign * PASSED_BONUS[rel] * (1.5 - ph * 0.75);
        }
      }
    }
    // Mop-up: in won endgames push the losing king to the edge.
    if (phase <= 6) {
      const material = mg;
      const strong = material > 200 ? 0 : material < -200 ? 1 : -1;
      if (strong >= 0) {
        const wk = pos.kings[strong ^ 1];
        const sk = pos.kings[strong];
        const cr = Math.abs((wk >> 4) * 2 - 7) + Math.abs((wk & 7) * 2 - 7);
        const dist = Math.abs((wk >> 4) - (sk >> 4)) + Math.abs((wk & 7) - (sk & 7));
        mg += (strong === 0 ? 1 : -1) * (cr * 5 + (14 - dist) * 4);
      }
    }
    const score = Math.round(mg);
    return pos.turn === WHITE ? score : -score;
  }

  class Searcher {
    constructor() {
      this.killers = [];
      this.historyTable = new Int32Array(128 * 128);
    }

    orderMoves(moves, ply, pvMove) {
      const k = this.killers[ply] || [];
      for (const m of moves) {
        let s = 0;
        if (pvMove && m.from === pvMove.from && m.to === pvMove.to && m.promo === pvMove.promo) s = 1e7;
        else if (m.captured) s = 1e6 + VALUE[typeOf(m.captured)] * 10 - VALUE[typeOf(m.piece)] / 10;
        else if (m.flags & FLAG_PROMO) s = 9e5 + VALUE[m.promo];
        else if (k[0] && k[0].from === m.from && k[0].to === m.to) s = 8e5;
        else if (k[1] && k[1].from === m.from && k[1].to === m.to) s = 7e5;
        else s = this.historyTable[m.from * 128 + m.to];
        m.s = s;
      }
      moves.sort((a, b) => b.s - a.s);
      return moves;
    }

    timeUp() {
      if ((++this.nodes & 1023) === 0 && now() - this.start > this.timeMs) this.stopped = true;
      return this.stopped;
    }

    quiesce(pos, alpha, beta, ply) {
      if (this.timeUp()) return 0;
      const stand = evaluate(pos);
      if (ply >= MAX_PLY) return stand;
      if (stand >= beta) return stand;
      if (stand > alpha) alpha = stand;
      const moves = this.orderMoves(pos.pseudoMoves(true), ply, null);
      for (const m of moves) {
        // Delta pruning: skip captures that cannot raise alpha even with a margin.
        if (!(m.flags & FLAG_PROMO) && stand + VALUE[typeOf(m.captured)] + 200 < alpha) continue;
        if (!pos.tryMove(m)) continue;
        const score = -this.quiesce(pos, -beta, -alpha, ply + 1);
        pos.undoMove();
        if (this.stopped) return 0;
        if (score >= beta) return score;
        if (score > alpha) alpha = score;
      }
      return alpha;
    }

    negamax(pos, depth, alpha, beta, ply) {
      if (this.timeUp()) return 0;
      if (ply > 0 && pos.half >= 100) return 0;
      if (ply > 0 && this.isRepetition(pos)) return 0;
      const inCheck = pos.inCheck();
      if (inCheck && ply < MAX_PLY / 2) depth++;
      if (depth <= 0) return this.quiesce(pos, alpha, beta, ply);
      if (ply >= MAX_PLY) return evaluate(pos);

      const moves = this.orderMoves(pos.pseudoMoves(false), ply, null);
      let best = -INF, legal = 0;
      for (const m of moves) {
        if (!pos.tryMove(m)) continue;
        legal++;
        this.pathKeys.push(pos.boardFen() + pos.turn);
        const score = -this.negamax(pos, depth - 1, -beta, -alpha, ply + 1);
        this.pathKeys.pop();
        pos.undoMove();
        if (this.stopped) return 0;
        if (score > best) best = score;
        if (score > alpha) {
          alpha = score;
          if (alpha >= beta) {
            if (!m.captured) {
              const k = this.killers[ply] || (this.killers[ply] = []);
              if (!k[0] || k[0].from !== m.from || k[0].to !== m.to) { k[1] = k[0]; k[0] = m; }
              this.historyTable[m.from * 128 + m.to] += depth * depth;
            }
            break;
          }
        }
      }
      if (legal === 0) return inCheck ? -MATE + ply : 0;
      return best;
    }

    /** Cheap repetition check: only when a reversible sequence could repeat. */
    isRepetition(pos) {
      if (pos.half < 4) return false;
      const key = pos.boardFen() + pos.turn;
      const n = this.pathKeys.length;
      // Search path (excluding current) + game history keys supplied by the caller.
      for (let i = n - 3; i >= 0 && i >= n - pos.half; i -= 2) if (this.pathKeys[i] === key) return true;
      return this.gameKeys.has(key);
    }

    /**
     * opts: { maxDepth, timeMs, noise, gameKeys: [boardFen+turn strings already seen] }
     * Returns { move, score, depth, nodes, pv, scored: [{move, score}] }
     */
    search(pos, opts) {
      const maxDepth = opts.maxDepth || 4;
      this.timeMs = opts.timeMs || 2000;
      this.start = now();
      this.nodes = 0;
      this.stopped = false;
      this.killers = [];
      this.historyTable.fill(0);
      this.gameKeys = new Set(opts.gameKeys || []);
      this.pathKeys = [];

      const rootMoves = pos.legalMoves();
      if (rootMoves.length === 0) return { move: null, score: pos.inCheck() ? -MATE : 0, depth: 0, nodes: 0 };
      if (rootMoves.length === 1 && !opts.noise) {
        return { move: rootMoves[0], score: evaluate(pos), depth: 0, nodes: 1 };
      }

      let best = rootMoves[0], bestScore = -INF, doneDepth = 0;
      let scored = rootMoves.map((m) => ({ move: m, score: -INF }));
      for (let depth = 1; depth <= maxDepth; depth++) {
        this.orderMoves(rootMoves, 0, best);
        let alpha = -INF, iterBest = null;
        const iterScored = [];
        for (const m of rootMoves) {
          pos.makeMove(m);
          this.pathKeys.push(pos.boardFen() + pos.turn);
          // With noise enabled we need exact scores for every root move, so use a full window.
          const a = opts.noise ? -INF : alpha;
          let score = -this.negamax(pos, depth - 1, -INF, -a, 1);
          if (this.gameKeys.has(pos.boardFen() + pos.turn) && pos.half >= 4) score = 0;
          this.pathKeys.pop();
          pos.undoMove();
          if (this.stopped) break;
          iterScored.push({ move: m, score });
          if (score > alpha) { alpha = score; iterBest = m; }
        }
        if (this.stopped && depth > 1) break;
        if (iterBest) { best = iterBest; bestScore = alpha; doneDepth = depth; }
        if (iterScored.length === rootMoves.length) scored = iterScored;
        if (this.stopped) break;
        if (Math.abs(bestScore) > MATE - 1000) break;
        if (now() - this.start > this.timeMs * 0.45) break;
      }

      let chosen = best, chosenScore = bestScore;
      if (opts.noise && scored.length > 1) {
        // Pick randomly among moves close to the best one (weaker play for lower levels).
        const top = Math.max(...scored.map((s) => s.score));
        const pool = scored.filter((s) => s.score >= top - opts.noise && s.score > -MATE + 1000);
        if (pool.length) {
          const pick = pool[Math.floor(Math.random() * pool.length)];
          chosen = pick.move; chosenScore = pick.score;
        }
      }
      const pv = [chosen];
      return { move: chosen, score: chosenScore, depth: doneDepth, nodes: this.nodes, pv, timeMs: Math.round(now() - this.start) };
    }
  }

  const LEVELS = [
    { name: 'Beginner', maxDepth: 1, timeMs: 400, noise: 160, base: 400 },
    { name: 'Casual', maxDepth: 2, timeMs: 800, noise: 50, base: 1000 },
    { name: 'Club', maxDepth: 5, timeMs: 1500, noise: 0, base: 2000 },
    { name: 'Master', maxDepth: 7, timeMs: 3500, noise: 0, base: 3500 },
  ];
  const HINT_LEVEL = { maxDepth: 5, timeMs: 1500, noise: 0 };

  function search(pos, opts) { return new Searcher().search(pos, opts); }

  const AI = { evaluate, search, Searcher, LEVELS, HINT_LEVEL, MATE, VALUE };
  if (typeof module !== 'undefined' && module.exports) module.exports = AI;
  root.ChessAI = AI;
})(typeof self !== 'undefined' ? self : (typeof globalThis !== 'undefined' ? globalThis : this));
