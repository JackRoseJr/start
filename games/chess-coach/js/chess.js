/*
 * Chess Coach — rules engine.
 * 0x88 board representation. Works in the browser, in Web Workers and in Node.
 */
(function (root) {
  'use strict';

  const WHITE = 0, BLACK = 8;
  const PAWN = 1, KNIGHT = 2, BISHOP = 3, ROOK = 4, QUEEN = 5, KING = 6;

  const FLAG_CAPTURE = 1, FLAG_DOUBLE = 2, FLAG_EP = 4, FLAG_KCASTLE = 8, FLAG_QCASTLE = 16, FLAG_PROMO = 32;

  const KNIGHT_OFFSETS = [33, 31, 18, 14, -33, -31, -18, -14];
  const BISHOP_OFFSETS = [17, 15, -17, -15];
  const ROOK_OFFSETS = [16, -16, 1, -1];
  const KING_OFFSETS = [17, 15, -17, -15, 16, -16, 1, -1];

  const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  const PIECE_CHARS = ' pnbrqk';
  const CASTLE_MASK = new Int8Array(128).fill(15);
  CASTLE_MASK[0] = 15 & ~2;   // a1 -> white queenside
  CASTLE_MASK[4] = 15 & ~3;   // e1 -> both white
  CASTLE_MASK[7] = 15 & ~1;   // h1 -> white kingside
  CASTLE_MASK[112] = 15 & ~8; // a8 -> black queenside
  CASTLE_MASK[116] = 15 & ~12;// e8 -> both black
  CASTLE_MASK[119] = 15 & ~4; // h8 -> black kingside

  const typeOf = (p) => p & 7;
  const colorOf = (p) => p & 8;
  const fileOf = (sq) => sq & 7;
  const rankOf = (sq) => sq >> 4;
  const sqName = (sq) => 'abcdefgh'[sq & 7] + ((sq >> 4) + 1);
  const sqFromName = (n) => ((parseInt(n[1], 10) - 1) << 4) | (n.charCodeAt(0) - 97);
  const onBoard = (sq) => (sq & 0x88) === 0;

  class Position {
    constructor(fen) {
      this.board = new Int8Array(128);
      this.kings = [4, 116];
      this.hist = [];
      this.load(fen || START_FEN);
    }

    clone() {
      const p = new Position(this.fen());
      return p;
    }

    load(fen) {
      const parts = fen.trim().split(/\s+/);
      if (parts.length < 4) throw new Error('Invalid FEN: ' + fen);
      this.board.fill(0);
      const rows = parts[0].split('/');
      if (rows.length !== 8) throw new Error('Invalid FEN board: ' + fen);
      for (let r = 0; r < 8; r++) {
        let f = 0;
        for (const ch of rows[r]) {
          if (ch >= '1' && ch <= '8') { f += parseInt(ch, 10); continue; }
          const lower = ch.toLowerCase();
          const t = PIECE_CHARS.indexOf(lower);
          if (t <= 0) throw new Error('Invalid FEN piece: ' + ch);
          const color = ch === lower ? BLACK : WHITE;
          const sq = ((7 - r) << 4) | f;
          this.board[sq] = t | color;
          if (t === KING) this.kings[color >> 3] = sq;
          f++;
        }
      }
      this.turn = parts[1] === 'b' ? BLACK : WHITE;
      this.castle = 0;
      if (parts[2] !== '-') {
        if (parts[2].includes('K')) this.castle |= 1;
        if (parts[2].includes('Q')) this.castle |= 2;
        if (parts[2].includes('k')) this.castle |= 4;
        if (parts[2].includes('q')) this.castle |= 8;
      }
      this.ep = parts[3] === '-' ? -1 : sqFromName(parts[3]);
      this.half = parts[4] ? parseInt(parts[4], 10) : 0;
      this.fullmove = parts[5] ? parseInt(parts[5], 10) : 1;
      this.hist = [];
    }

    boardFen() {
      let s = '';
      for (let r = 7; r >= 0; r--) {
        let empty = 0;
        for (let f = 0; f < 8; f++) {
          const p = this.board[(r << 4) | f];
          if (!p) { empty++; continue; }
          if (empty) { s += empty; empty = 0; }
          const c = PIECE_CHARS[typeOf(p)];
          s += colorOf(p) === WHITE ? c.toUpperCase() : c;
        }
        if (empty) s += empty;
        if (r > 0) s += '/';
      }
      return s;
    }

    castleString() {
      let c = '';
      if (this.castle & 1) c += 'K';
      if (this.castle & 2) c += 'Q';
      if (this.castle & 4) c += 'k';
      if (this.castle & 8) c += 'q';
      return c || '-';
    }

    fen() {
      return [this.boardFen(), this.turn === WHITE ? 'w' : 'b', this.castleString(),
        this.ep >= 0 ? sqName(this.ep) : '-', this.half, this.fullmove].join(' ');
    }

    /** Position identity for repetition detection (ep only counted when a capture is really possible). */
    key() {
      let ep = '-';
      if (this.ep >= 0) {
        const legal = this.legalMoves();
        if (legal.some((m) => m.flags & FLAG_EP)) ep = sqName(this.ep);
      }
      return this.boardFen() + ' ' + (this.turn === WHITE ? 'w' : 'b') + ' ' + this.castleString() + ' ' + ep;
    }

    attacked(sq, by) {
      const b = this.board;
      // pawns
      if (by === WHITE) {
        let s = sq - 15; if (onBoard(s) && b[s] === (PAWN | WHITE)) return true;
        s = sq - 17; if (onBoard(s) && b[s] === (PAWN | WHITE)) return true;
      } else {
        let s = sq + 15; if (onBoard(s) && b[s] === (PAWN | BLACK)) return true;
        s = sq + 17; if (onBoard(s) && b[s] === (PAWN | BLACK)) return true;
      }
      for (let i = 0; i < 8; i++) {
        const s = sq + KNIGHT_OFFSETS[i];
        if (onBoard(s) && b[s] === (KNIGHT | by)) return true;
      }
      for (let i = 0; i < 8; i++) {
        const s = sq + KING_OFFSETS[i];
        if (onBoard(s) && b[s] === (KING | by)) return true;
      }
      for (let i = 0; i < 4; i++) {
        const d = BISHOP_OFFSETS[i];
        let s = sq + d;
        while (onBoard(s)) {
          const p = b[s];
          if (p) {
            if (colorOf(p) === by && (typeOf(p) === BISHOP || typeOf(p) === QUEEN)) return true;
            break;
          }
          s += d;
        }
      }
      for (let i = 0; i < 4; i++) {
        const d = ROOK_OFFSETS[i];
        let s = sq + d;
        while (onBoard(s)) {
          const p = b[s];
          if (p) {
            if (colorOf(p) === by && (typeOf(p) === ROOK || typeOf(p) === QUEEN)) return true;
            break;
          }
          s += d;
        }
      }
      return false;
    }

    inCheck(color) {
      const c = color === undefined ? this.turn : color;
      return this.attacked(this.kings[c >> 3], c ^ 8);
    }

    _addPawnMove(list, from, to, piece, captured, flags) {
      const r = rankOf(to);
      if (r === 7 || r === 0) {
        for (const pr of [QUEEN, ROOK, BISHOP, KNIGHT]) {
          list.push({ from, to, piece, captured, promo: pr, flags: flags | FLAG_PROMO });
        }
      } else {
        list.push({ from, to, piece, captured, promo: 0, flags });
      }
    }

    /** Pseudo-legal moves. capturesOnly: captures + queen promotions (for quiescence search). */
    pseudoMoves(capturesOnly) {
      const list = [];
      const b = this.board, us = this.turn, them = us ^ 8;
      for (let sq = 0; sq < 128; sq++) {
        if (sq & 0x88) { sq += 7; continue; }
        const p = b[sq];
        if (!p || colorOf(p) !== us) continue;
        const t = typeOf(p);
        if (t === PAWN) {
          const dir = us === WHITE ? 16 : -16;
          const startRank = us === WHITE ? 1 : 6;
          const promoRank = us === WHITE ? 7 : 0;
          const one = sq + dir;
          if (onBoard(one) && !b[one]) {
            if (rankOf(one) === promoRank) {
              if (capturesOnly) list.push({ from: sq, to: one, piece: p, captured: 0, promo: QUEEN, flags: FLAG_PROMO });
              else this._addPawnMove(list, sq, one, p, 0, 0);
            } else if (!capturesOnly) {
              list.push({ from: sq, to: one, piece: p, captured: 0, promo: 0, flags: 0 });
              const two = one + dir;
              if (rankOf(sq) === startRank && !b[two]) {
                list.push({ from: sq, to: two, piece: p, captured: 0, promo: 0, flags: FLAG_DOUBLE });
              }
            }
          }
          for (const d of [dir - 1, dir + 1]) {
            const to = sq + d;
            if (!onBoard(to)) continue;
            const c = b[to];
            if (c && colorOf(c) === them) {
              if (capturesOnly && (rankOf(to) === 7 || rankOf(to) === 0)) {
                list.push({ from: sq, to, piece: p, captured: c, promo: QUEEN, flags: FLAG_CAPTURE | FLAG_PROMO });
              } else {
                this._addPawnMove(list, sq, to, p, c, FLAG_CAPTURE);
              }
            } else if (to === this.ep) {
              list.push({ from: sq, to, piece: p, captured: PAWN | them, promo: 0, flags: FLAG_CAPTURE | FLAG_EP });
            }
          }
        } else if (t === KNIGHT || t === KING) {
          const offs = t === KNIGHT ? KNIGHT_OFFSETS : KING_OFFSETS;
          for (let i = 0; i < 8; i++) {
            const to = sq + offs[i];
            if (!onBoard(to)) continue;
            const c = b[to];
            if (!c) { if (!capturesOnly) list.push({ from: sq, to, piece: p, captured: 0, promo: 0, flags: 0 }); }
            else if (colorOf(c) === them) list.push({ from: sq, to, piece: p, captured: c, promo: 0, flags: FLAG_CAPTURE });
          }
          if (t === KING && !capturesOnly) {
            const home = us === WHITE ? 4 : 116;
            if (sq === home && !this.attacked(sq, them)) {
              const kBit = us === WHITE ? 1 : 4, qBit = us === WHITE ? 2 : 8;
              if ((this.castle & kBit) && !b[sq + 1] && !b[sq + 2] && b[sq + 3] === (ROOK | us) &&
                  !this.attacked(sq + 1, them) && !this.attacked(sq + 2, them)) {
                list.push({ from: sq, to: sq + 2, piece: p, captured: 0, promo: 0, flags: FLAG_KCASTLE });
              }
              if ((this.castle & qBit) && !b[sq - 1] && !b[sq - 2] && !b[sq - 3] && b[sq - 4] === (ROOK | us) &&
                  !this.attacked(sq - 1, them) && !this.attacked(sq - 2, them)) {
                list.push({ from: sq, to: sq - 2, piece: p, captured: 0, promo: 0, flags: FLAG_QCASTLE });
              }
            }
          }
        } else {
          const offs = t === BISHOP ? BISHOP_OFFSETS : t === ROOK ? ROOK_OFFSETS : KING_OFFSETS;
          for (let i = 0; i < offs.length; i++) {
            const d = offs[i];
            let to = sq + d;
            while (onBoard(to)) {
              const c = b[to];
              if (!c) {
                if (!capturesOnly) list.push({ from: sq, to, piece: p, captured: 0, promo: 0, flags: 0 });
              } else {
                if (colorOf(c) === them) list.push({ from: sq, to, piece: p, captured: c, promo: 0, flags: FLAG_CAPTURE });
                break;
              }
              to += d;
            }
          }
        }
      }
      return list;
    }

    makeMove(m) {
      const b = this.board, us = this.turn;
      this.hist.push({ m, castle: this.castle, ep: this.ep, half: this.half });
      b[m.from] = 0;
      if (m.flags & FLAG_EP) b[m.to + (us === WHITE ? -16 : 16)] = 0;
      b[m.to] = m.promo ? (m.promo | us) : m.piece;
      if (m.flags & FLAG_KCASTLE) { b[m.from + 3] = 0; b[m.from + 1] = ROOK | us; }
      else if (m.flags & FLAG_QCASTLE) { b[m.from - 4] = 0; b[m.from - 1] = ROOK | us; }
      if (typeOf(m.piece) === KING) this.kings[us >> 3] = m.to;
      this.castle &= CASTLE_MASK[m.from] & CASTLE_MASK[m.to];
      this.ep = (m.flags & FLAG_DOUBLE) ? (m.from + m.to) >> 1 : -1;
      this.half = (typeOf(m.piece) === PAWN || m.captured) ? 0 : this.half + 1;
      if (us === BLACK) this.fullmove++;
      this.turn = us ^ 8;
    }

    undoMove() {
      const h = this.hist.pop();
      if (!h) return null;
      const m = h.m, b = this.board;
      this.turn ^= 8;
      const us = this.turn;
      if (us === BLACK) this.fullmove--;
      b[m.from] = m.piece;
      if (m.flags & FLAG_EP) {
        b[m.to] = 0;
        b[m.to + (us === WHITE ? -16 : 16)] = PAWN | (us ^ 8);
      } else {
        b[m.to] = m.captured;
      }
      if (m.flags & FLAG_KCASTLE) { b[m.from + 1] = 0; b[m.from + 3] = ROOK | us; }
      else if (m.flags & FLAG_QCASTLE) { b[m.from - 1] = 0; b[m.from - 4] = ROOK | us; }
      if (typeOf(m.piece) === KING) this.kings[us >> 3] = m.from;
      this.castle = h.castle; this.ep = h.ep; this.half = h.half;
      return m;
    }

    /** Make a move if it leaves own king safe; returns true when legal (move stays made). */
    tryMove(m) {
      const us = this.turn;
      this.makeMove(m);
      if (this.attacked(this.kings[us >> 3], us ^ 8)) { this.undoMove(); return false; }
      return true;
    }

    legalMoves() {
      const out = [];
      for (const m of this.pseudoMoves(false)) {
        if (this.tryMove(m)) { this.undoMove(); out.push(m); }
      }
      return out;
    }

    insufficientMaterial() {
      const minors = [];
      for (let sq = 0; sq < 128; sq++) {
        if (sq & 0x88) { sq += 7; continue; }
        const p = this.board[sq];
        if (!p) continue;
        const t = typeOf(p);
        if (t === KING) continue;
        if (t === PAWN || t === ROOK || t === QUEEN) return false;
        minors.push({ t, c: colorOf(p), sq });
      }
      if (minors.length <= 1) return true;
      // Only bishops, all on the same square color
      if (minors.every((x) => x.t === BISHOP)) {
        const shade = (sq) => (fileOf(sq) + rankOf(sq)) & 1;
        const s0 = shade(minors[0].sq);
        return minors.every((x) => shade(x.sq) === s0);
      }
      return false;
    }

    moveToUci(m) {
      return sqName(m.from) + sqName(m.to) + (m.promo ? PIECE_CHARS[m.promo] : '');
    }

    findUci(uci, legal) {
      const moves = legal || this.legalMoves();
      return moves.find((m) => this.moveToUci(m) === uci) || null;
    }

    /** Standard Algebraic Notation for a legal move in the current position. */
    san(m, legalList) {
      const legal = legalList || this.legalMoves();
      let s;
      if (m.flags & FLAG_KCASTLE) s = 'O-O';
      else if (m.flags & FLAG_QCASTLE) s = 'O-O-O';
      else {
        const t = typeOf(m.piece);
        if (t === PAWN) {
          s = m.captured ? 'abcdefgh'[fileOf(m.from)] + 'x' : '';
          s += sqName(m.to);
          if (m.promo) s += '=' + PIECE_CHARS[m.promo].toUpperCase();
        } else {
          s = PIECE_CHARS[t].toUpperCase();
          const others = legal.filter((o) => o.piece === m.piece && o.to === m.to && o.from !== m.from);
          if (others.length) {
            const sameFile = others.some((o) => fileOf(o.from) === fileOf(m.from));
            const sameRank = others.some((o) => rankOf(o.from) === rankOf(m.from));
            if (!sameFile) s += 'abcdefgh'[fileOf(m.from)];
            else if (!sameRank) s += String(rankOf(m.from) + 1);
            else s += sqName(m.from);
          }
          if (m.captured) s += 'x';
          s += sqName(m.to);
        }
      }
      this.makeMove(m);
      if (this.inCheck()) s += this.legalMoves().length === 0 ? '#' : '+';
      this.undoMove();
      return s;
    }

    perft(depth) {
      if (depth === 0) return 1;
      let n = 0;
      for (const m of this.pseudoMoves(false)) {
        if (this.tryMove(m)) {
          n += depth === 1 ? 1 : this.perft(depth - 1);
          this.undoMove();
        }
      }
      return n;
    }
  }

  const Chess = {
    WHITE, BLACK, PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING,
    FLAG_CAPTURE, FLAG_DOUBLE, FLAG_EP, FLAG_KCASTLE, FLAG_QCASTLE, FLAG_PROMO,
    START_FEN, PIECE_CHARS,
    typeOf, colorOf, fileOf, rankOf, sqName, sqFromName, onBoard,
    Position,
    PIECE_NAMES: ['', 'pawn', 'knight', 'bishop', 'rook', 'queen', 'king'],
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Chess;
  root.Chess = Chess;
})(typeof self !== 'undefined' ? self : (typeof globalThis !== 'undefined' ? globalThis : this));
