/*
 * Chess Coach — gameplay scene: board rendering, drag & drop input, AI turns, hints,
 * undo, coach feedback, pause menu, promotion picker, game-over overlay, autosave and scoring.
 */
(function () {
  'use strict';
  const { ui, pgn } = window.CC;
  const { Button, ButtonGroup, COLORS, SERIF, BOARD_THEMES } = ui;
  const Chess = window.Chess;
  const { WHITE, BLACK, PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING, typeOf, colorOf, sqName,
    FLAG_KCASTLE, FLAG_QCASTLE, FLAG_EP, FLAG_PROMO } = Chess;
  const AI = window.ChessAI;

  const BX = 70, BY = 60, TILE = 85, BSIZE = TILE * 8;
  const PX = 790, PY = 40, PW = 450, PH = 720;
  const LIST_Y = 348, LIST_H = 236, ROW_H = 26;
  const ANIM_DUR = { off: 0, fast: 0.1, normal: 0.2, slow: 0.35 };
  const AI_MIN_DELAY = 0.45;
  const VAL = [0, 1, 3, 3, 5, 9, 0];

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(ss).padStart(2, '0');
  }

  function fmtEval(cp) {
    if (Math.abs(cp) > AI.MATE - 1000) {
      const plies = AI.MATE - Math.abs(cp);
      if (plies === 0) return cp > 0 ? '1-0' : '0-1';
      return (cp > 0 ? '+' : '-') + 'M' + Math.max(1, Math.ceil(plies / 2));
    }
    const v = cp / 100;
    return (v > 0 ? '+' : '') + v.toFixed(1);
  }

  class PlayScene {
    constructor(app) {
      this.app = app;
      this.buttons = new ButtonGroup(app);
      this.pauseButtons = new ButtonGroup(app);
      this.overButtons = new ButtonGroup(app);
      this.pos = null;
      this.aiToken = 0;
      this.particles = [];
      this.anims = [];
      this.fades = [];
    }

    // ------------------------------------------------------------------ lifecycle

    enter(params) {
      const p = params || {};
      if (p.newGame) {
        this.newGame(p.playerColor === 'black' ? BLACK : WHITE, p.level);
      } else if (p.fromSave) {
        const sg = this.app.savegame;
        if (!this.pos || !sg || this.gameId !== sg.gameId || this.result) this.loadSave(sg);
        this.paused = false;
      } else if (!this.pos) {
        this.newGame(WHITE, this.app.settings.defaultDifficulty);
      }
      this.buildButtons();
      this.buildPauseButtons();
      this.app.sound.configure(this.app.settings.soundEnabled, this.app.settings.volume);
      // Resume AI if it is its turn and nothing is pending (e.g. after loading a save).
      if (!this.result && this.pos.turn !== this.playerColor && !this.thinking && !this.aiResult) this.requestAIMove();
    }

    leave() {
      this.drag = null;
    }

    resetState() {
      this.cancelEngine();
      this.pos = new Chess.Position();
      this.startFen = this.pos.fen();
      this.record = [];
      this.keyCounts = new Map();
      this.keyList = [];
      this.searchKeys = [];
      this.pushKeys();
      this.legal = this.pos.legalMoves();
      this.selected = -1;
      this.drag = null;
      this.lastMove = null;
      this.hint = null;
      this.promo = null;
      this.paused = false;
      this.result = null;
      this.showOver = false;
      this.overTimer = -1;
      this.scored = false;
      this.hints = 0;
      this.undos = 0;
      this.elapsed = 0;
      this.evalWhite = 0;
      this.evalShown = 0;
      this.lastAIScore = null;
      this.listScroll = 0;
      this.anims = []; this.fades = []; this.particles = [];
      this.coachMsg = null;
      this.time = 0;
      this.captured = { 0: [], 8: [] };
    }

    newGame(playerColor, level) {
      this.resetState();
      this.playerColor = playerColor;
      this.level = Math.max(0, Math.min(AI.LEVELS.length - 1, level | 0));
      this.flipped = playerColor === BLACK;
      this.gameId = Date.now();
      this.startedAt = new Date().toISOString();
      this.setCoach('Good luck! Press H for a hint at any time and U to take back a move.', 'info');
      this.app.sound.play('start');
      this.autosave();
    }

    loadSave(sg) {
      try {
        this.resetState();
        this.playerColor = sg.playerColor === 'black' ? BLACK : WHITE;
        this.level = Math.max(0, Math.min(AI.LEVELS.length - 1, sg.level | 0));
        this.flipped = this.playerColor === BLACK;
        this.gameId = sg.gameId;
        this.startedAt = sg.startedAt;
        this.hints = sg.hints | 0;
        this.undos = sg.undos | 0;
        this.elapsed = sg.elapsed || 0;
        for (const uci of sg.moves) {
          const m = this.pos.findUci(uci, this.legal);
          if (!m) throw new Error('Bad move in save: ' + uci);
          this.commitMove(m);
        }
        if (this.record.length) {
          const lm = this.record[this.record.length - 1].move;
          this.lastMove = { from: lm.from, to: lm.to };
        }
        this.setCoach('Welcome back! Your game has been restored.', 'info');
        this.app.sound.play('start');
      } catch (err) {
        console.warn('Savegame could not be loaded, starting a new game.', err);
        this.newGame(WHITE, this.app.settings.defaultDifficulty);
      }
    }

    buildButtons() {
      this.buttons.clear();
      const y1 = 600, y2 = 656, h = 46;
      this.btnHint = this.buttons.add(new Button('Hint', PX + 20, y1, 130, h, () => this.requestHint(), { key: 'H', size: 17 }));
      this.btnUndo = this.buttons.add(new Button('Undo', PX + 160, y1, 130, h, () => this.undo(), { key: 'U', size: 17 }));
      this.btnFlip = this.buttons.add(new Button('Flip', PX + 300, y1, 130, h, () => { this.flipped = !this.flipped; }, { key: 'F', size: 17 }));
      this.btnExport = this.buttons.add(new Button('Export PGN', PX + 20, y2, 200, h, () => this.exportPGN(), { key: 'Ctrl+S', size: 17 }));
      this.btnMenu = this.buttons.add(new Button('Menu', PX + 230, y2, 200, h, () => this.setPaused(true), { key: 'Esc', size: 17 }));
    }

    buildPauseButtons() {
      this.pauseButtons.clear();
      const x = 640 - 140, w = 280, h = 50;
      let y = 250;
      const add = (label, fn, opts) => { const b = this.pauseButtons.add(new Button(label, x, y, w, h, fn, opts)); y += h + 12; return b; };
      add('Resume', () => this.setPaused(false), { primary: true, key: 'Esc' });
      add('New Game', () => { this.cancelEngine(); this.app.switchTo('setup', {}); });
      add('Settings', () => this.app.switchTo('settings', { returnTo: 'play' }));
      add('Export PGN', () => this.exportPGN());
      this.btnResign = add('Resign', () => this.resign(), { danger: true });
      add('Main Menu', () => { this.cancelEngine(); this.app.switchTo('title', {}); });
    }

    buildOverButtons() {
      this.overButtons.clear();
      const y = 518, w = 150, h = 46;
      const x0 = BX + BSIZE / 2 - (w * 2 + 12) / 2;
      this.overButtons.add(new Button('Review Board', x0, y, w, h, () => { this.showOver = false; }, { size: 16 }));
      this.overButtons.add(new Button('Export PGN', x0 + w + 12, y, w, h, () => this.exportPGN(), { size: 16 }));
      this.overButtons.add(new Button('New Game', x0, y + h + 12, w, h, () => this.app.switchTo('setup', {}), { primary: true, size: 16 }));
      this.overButtons.add(new Button('Main Menu', x0 + w + 12, y + h + 12, w, h, () => this.app.switchTo('title', {}), { size: 16 }));
    }

    // ------------------------------------------------------------------ game state

    positionKey() { return this.pos.key(); }

    pushKeys() {
      const k = this.positionKey();
      this.keyList.push(k);
      this.keyCounts.set(k, (this.keyCounts.get(k) || 0) + 1);
      this.searchKeys.push(this.pos.boardFen() + this.pos.turn);
    }

    popKeys() {
      const k = this.keyList.pop();
      const n = (this.keyCounts.get(k) || 1) - 1;
      if (n <= 0) this.keyCounts.delete(k); else this.keyCounts.set(k, n);
      this.searchKeys.pop();
    }

    /** Applies a legal move to the position and the game record (no effects). */
    commitMove(m) {
      const san = this.pos.san(m, this.legal);
      const uci = this.pos.moveToUci(m);
      const mover = this.pos.turn;
      this.pos.makeMove(m);
      this.record.push({ move: m, san, uci, mover });
      this.pushKeys();
      this.legal = this.pos.legalMoves();
      if (m.captured) this.captured[mover].push(m.captured);
      return san;
    }

    popMove() {
      const rec = this.record.pop();
      if (!rec) return null;
      this.pos.undoMove();
      this.popKeys();
      if (rec.move.captured) {
        const list = this.captured[rec.mover];
        const i = list.lastIndexOf(rec.move.captured);
        if (i >= 0) list.splice(i, 1);
      }
      this.legal = this.pos.legalMoves();
      return rec;
    }

    get playerTurn() { return this.pos.turn === this.playerColor; }

    hasPlayerMove() { return this.record.some((r) => r.mover === this.playerColor); }

    /** Full move: commit + animation + sounds + end detection + AI scheduling. */
    playMove(m, opts) {
      const o = opts || {};
      const fromXY = this.sqXY(m.from), toXY = this.sqXY(m.to);
      const dur = o.instant ? 0 : ANIM_DUR[this.app.settings.animationSpeed] || 0;
      const san = this.commitMove(m);
      this.lastMove = { from: m.from, to: m.to };
      this.hint = null;
      this.selected = -1;

      // Animations
      const finalPiece = m.promo ? (m.promo | colorOf(m.piece)) : m.piece;
      if (dur > 0) this.anims.push({ piece: m.piece, endPiece: finalPiece, fx: fromXY.x, fy: fromXY.y, tx: toXY.x, ty: toXY.y, t: 0, dur, hideSq: m.to });
      if (m.flags & (FLAG_KCASTLE | FLAG_QCASTLE)) {
        const ks = !!(m.flags & FLAG_KCASTLE);
        const rf = ks ? m.from + 3 : m.from - 4, rt = ks ? m.from + 1 : m.from - 1;
        const a = this.sqXY(rf), b = this.sqXY(rt);
        const rd = Math.max(dur, 0.001) * 1.2;
        if (ANIM_DUR[this.app.settings.animationSpeed] > 0) {
          this.anims.push({ piece: ROOK | colorOf(m.piece), endPiece: ROOK | colorOf(m.piece), fx: a.x, fy: a.y, tx: b.x, ty: b.y, t: 0, dur: rd, hideSq: rt });
        }
      }
      if (m.captured) {
        const capSq = (m.flags & FLAG_EP) ? m.to + (colorOf(m.piece) === WHITE ? -16 : 16) : m.to;
        const c = this.sqXY(capSq);
        this.fades.push({ piece: m.captured, x: c.x, y: c.y, t: 0, dur: 0.35, delay: dur * 0.7 });
        this.burst(c.x + TILE / 2, c.y + TILE / 2, colorOf(m.captured) === WHITE ? '#f4ead8' : '#3a332c', 22);
      }

      // Sounds
      const s = this.app.sound;
      if (this.pos.inCheck()) { s.play(m.captured ? 'capture' : 'move'); setTimeout(() => s.play('check'), 90); }
      else if (m.flags & FLAG_PROMO) s.play('promote');
      else if (m.captured) s.play('capture');
      else if (m.flags & (FLAG_KCASTLE | FLAG_QCASTLE)) s.play('castle');
      else s.play('move');

      this.listScroll = Infinity; // snap move list to newest move
      this.checkGameEnd();
      this.autosave();
      if (!this.result && !this.playerTurn) this.requestAIMove();
      return san;
    }

    checkGameEnd() {
      const pos = this.pos;
      let result = null;
      if (this.legal.length === 0) {
        if (pos.inCheck()) {
          const winner = pos.turn ^ 8;
          result = { score: winner === WHITE ? '1-0' : '0-1', winner, reason: 'checkmate' };
        } else result = { score: '1/2-1/2', winner: -1, reason: 'stalemate' };
      } else if (pos.half >= 100) result = { score: '1/2-1/2', winner: -1, reason: 'the 50-move rule' };
      else if ((this.keyCounts.get(this.keyList[this.keyList.length - 1]) || 0) >= 3) result = { score: '1/2-1/2', winner: -1, reason: 'threefold repetition' };
      else if (pos.insufficientMaterial()) result = { score: '1/2-1/2', winner: -1, reason: 'insufficient material' };
      if (result) this.finish(result);
    }

    finish(result) {
      this.cancelEngine();
      this.result = result;
      this.hint = null;
      this.selected = -1;
      this.overTimer = 0.9;
      const win = result.winner === this.playerColor;
      const draw = result.winner === -1;
      if (result.reason === 'checkmate') this.evalWhite = result.winner === WHITE ? AI.MATE : -AI.MATE;
      else if (draw) this.evalWhite = 0;
      let entry = null, rank = 0, points = 0;
      if ((win || draw) && !this.scored && result.reason !== 'resignation') {
        points = this.computeScore(win);
        entry = {
          score: points,
          result: win ? 'Win' : 'Draw',
          difficulty: AI.LEVELS[this.level].name,
          color: this.playerColor === WHITE ? 'white' : 'black',
          moves: Math.ceil(this.record.length / 2),
          seconds: Math.round(this.elapsed),
          date: new Date().toISOString(),
        };
        const r = window.CC.storage.insertHighScore(this.app.highScores, entry);
        this.app.highScores = r.list;
        rank = r.rank;
        this.app.saveHighScores();
      }
      this.scored = true;
      this.finalInfo = { win, draw, points, rank };
      this.app.writeSavegame(null);
      setTimeout(() => this.app.sound.play(win ? 'win' : draw ? 'draw' : 'lose'), 350);
      if (win) this.confetti();
      if (result.reason === 'checkmate') {
        this.setCoach(win ? 'Checkmate! Brilliant finish — the coach is impressed.' : 'Checkmated. Undo a few moves to see where it went wrong, or export the PGN to study it.', win ? 'good' : 'bad');
      } else if (draw) {
        this.setCoach(`Draw by ${result.reason}.`, 'info');
      }
      this.buildOverButtons();
    }

    computeScore(win) {
      const lvl = AI.LEVELS[this.level];
      const penalty = this.hints * 150 + this.undos * 75;
      if (!win) return Math.max(25, Math.round(lvl.base * 0.4) - penalty);
      const fullMoves = Math.ceil(this.record.length / 2);
      const speed = Math.max(0, Math.min(1000, (60 - fullMoves) * 20));
      return Math.max(50, lvl.base + speed - penalty);
    }

    resign() {
      if (this.result) return;
      const winner = this.playerColor ^ 8;
      this.setPaused(false);
      this.finish({ score: winner === WHITE ? '1-0' : '0-1', winner, reason: 'resignation' });
      this.setCoach('You resigned. Every loss is a lesson — try a hint next time you feel stuck.', 'info');
    }

    autosave() {
      if (this.result) return;
      this.app.writeSavegame({
        version: 1,
        gameId: this.gameId,
        playerColor: this.playerColor === WHITE ? 'white' : 'black',
        level: this.level,
        moves: this.record.map((r) => r.uci),
        hints: this.hints,
        undos: this.undos,
        elapsed: this.elapsed,
        startedAt: this.startedAt,
      });
    }

    // ------------------------------------------------------------------ AI & hints

    cancelEngine() {
      this.aiToken++;
      this.app.engine.cancel();
      this.thinking = false;
      this.hintPending = false;
      this.aiResult = null;
    }

    requestAIMove() {
      if (this.result) return;
      const token = ++this.aiToken;
      this.thinking = true;
      this.thinkStart = this.time;
      const lvl = AI.LEVELS[this.level];
      this.app.engine.search(this.pos.fen(), {
        maxDepth: lvl.maxDepth, timeMs: lvl.timeMs, noise: lvl.noise, gameKeys: this.searchKeys.slice(0, -1),
      }).then((res) => {
        if (token !== this.aiToken || !res) return;
        this.aiResult = res;
      });
    }

    applyAIResult() {
      const res = this.aiResult;
      this.aiResult = null;
      this.thinking = false;
      const m = res.move ? this.pos.findUci(res.move, this.legal) : null;
      if (!m) { console.error('Engine returned no legal move', res); return; }
      const aiColor = this.playerColor ^ 8;
      // Coach feedback on the player's previous move: compare engine evals before/after it.
      const lastPlayer = this.record.length ? this.record[this.record.length - 1] : null;
      let coached = false;
      if (this.app.settings.coachTips && lastPlayer && lastPlayer.mover === this.playerColor && this.lastAIScore !== null &&
          Math.abs(res.score) < AI.MATE - 1000 && Math.abs(this.lastAIScore) < AI.MATE - 1000) {
        const delta = res.score - this.lastAIScore; // positive = player's move helped the AI
        if (delta >= 250) {
          this.setCoach(`Ouch — ${lastPlayer.san} gave away about ${(delta / 100).toFixed(1)} pawns of value. Press U to take it back and look again.`, 'bad');
          coached = true;
        } else if (delta >= 120) {
          this.setCoach(`${lastPlayer.san} was a little inaccurate (about ${(delta / 100).toFixed(1)} pawns). A hint (H) can show a stronger idea.`, 'bad');
          coached = true;
        } else if (delta <= -120) {
          this.setCoach(`Excellent! ${lastPlayer.san} was a strong move — you gained about ${(-delta / 100).toFixed(1)} pawns.`, 'good');
          coached = true;
        }
      }
      if (this.app.settings.coachTips && res.score > AI.MATE - 1000 && !coached) {
        this.setCoach('Careful — the coach has spotted a forced checkmate against you!', 'bad');
        coached = true;
      }
      const san = this.playMove(m);
      this.lastAIScore = res.score;
      this.evalWhite = aiColor === WHITE ? res.score : -res.score;
      if (!coached && !this.result) {
        const youCp = this.playerColor === WHITE ? this.evalWhite : -this.evalWhite;
        let verdict;
        if (Math.abs(youCp) > AI.MATE - 1000) verdict = youCp > 0 ? 'You have a forced mate — find it!' : 'The coach has a forced mate.';
        else if (youCp > 300) verdict = 'You are clearly winning.';
        else if (youCp > 100) verdict = 'You have the better position.';
        else if (youCp > -100) verdict = 'The position is roughly equal.';
        else if (youCp > -300) verdict = 'The coach is a bit better.';
        else verdict = 'The coach is clearly better — look for counterplay.';
        if (this.pos.inCheck()) verdict = 'You are in check! ' + verdict;
        this.setCoach(`Coach played ${san}. ${verdict}`, 'info');
      }
    }

    requestHint() {
      if (this.result || this.paused || !this.playerTurn || this.thinking || this.hintPending) return;
      const token = ++this.aiToken;
      this.hintPending = true;
      this.hints++;
      this.setCoach('Let me look at the position…', 'hint');
      this.app.engine.search(this.pos.fen(), Object.assign({}, AI.HINT_LEVEL, { gameKeys: this.searchKeys.slice(0, -1) })).then((res) => {
        if (token !== this.aiToken || !res) return;
        this.hintPending = false;
        const m = res.move ? this.pos.findUci(res.move, this.legal) : null;
        if (!m) return;
        this.hint = { from: m.from, to: m.to, t: 0 };
        this.evalWhite = this.playerColor === WHITE ? res.score : -res.score;
        this.setCoach(this.describeMove(m, res.score), 'hint');
        this.app.sound.play('hint');
        this.autosave();
      });
    }

    describeMove(m, score) {
      const pos = this.pos;
      const san = pos.san(m, this.legal);
      const t = typeOf(m.piece);
      const name = Chess.PIECE_NAMES[t];
      const reasons = [];
      if (score > AI.MATE - 1000) {
        const n = Math.ceil((AI.MATE - score) / 2);
        reasons.push(n <= 1 ? 'It is checkmate!' : `It starts a forced checkmate in ${n}.`);
      }
      if (m.flags & FLAG_KCASTLE || m.flags & FLAG_QCASTLE) reasons.push('Castling tucks your king away and brings the rook into play.');
      if (m.flags & FLAG_PROMO) reasons.push(`Promote your pawn to a ${Chess.PIECE_NAMES[m.promo]}.`);
      if (m.captured) reasons.push(`It wins the ${Chess.PIECE_NAMES[typeOf(m.captured)]} on ${sqName(m.flags & FLAG_EP ? m.to + (colorOf(m.piece) === WHITE ? -16 : 16) : m.to)}.`);
      // Look at what the move threatens.
      pos.makeMove(m);
      const givesCheck = pos.inCheck();
      pos.turn ^= 8; // peek: what could we capture next if it were our turn again?
      const threats = pos.pseudoMoves(true).filter((x) => x.from === m.to && x.captured && VAL[typeOf(x.captured)] >= VAL[t] && typeOf(x.captured) !== KING);
      pos.turn ^= 8;
      pos.undoMove();
      if (givesCheck && !reasons.length) reasons.push('It gives check and keeps the initiative.');
      else if (givesCheck) reasons.push('It also gives check.');
      if (threats.length && reasons.length < 2) {
        const targets = [...new Set(threats.map((x) => Chess.PIECE_NAMES[typeOf(x.captured)]))];
        reasons.push(`Your ${name} then attacks the ${targets.join(' and ')}.`);
      }
      if (!reasons.length) {
        const backRank = this.playerColor === WHITE ? 0 : 7;
        if ((t === KNIGHT || t === BISHOP) && (m.from >> 4) === backRank) reasons.push(`It develops your ${name} toward the center.`);
        else if (t === PAWN && [3, 4].includes(m.to & 7)) reasons.push('It claims space in the center.');
        else if (t === PAWN) reasons.push('A useful pawn move that improves your structure.');
        else reasons.push(`It improves your ${name}'s position.`);
      }
      return `Hint: ${san}. ${reasons.join(' ')} (eval ${fmtEval(score)})`;
    }

    undo() {
      if (this.paused || !this.hasPlayerMove()) return;
      this.cancelEngine();
      // Take back until the last player move has been removed.
      let rec;
      do { rec = this.popMove(); } while (rec && rec.mover !== this.playerColor);
      this.undos++;
      this.anims = []; this.fades = [];
      this.hint = null; this.selected = -1; this.promo = null; this.drag = null;
      this.lastAIScore = null;
      if (this.result) { this.result = null; this.showOver = false; this.overTimer = -1; }
      const last = this.record[this.record.length - 1];
      this.lastMove = last ? { from: last.move.from, to: last.move.to } : null;
      this.app.sound.play('undo');
      this.setCoach(`Took back ${rec ? rec.san : 'the move'}. Take your time and look for checks, captures and threats.`, 'info');
      this.listScroll = Infinity;
      if (this.scored) this.setCoach('Took back moves after the game ended — this continuation is practice and will not be scored.', 'info');
      this.autosave();
      if (!this.playerTurn) this.requestAIMove();
    }

    async exportPGN() {
      const lvl = AI.LEVELS[this.level].name;
      const youName = 'Player';
      const aiName = `Chess Coach AI (${lvl})`;
      const result = this.result ? this.result.score : '*';
      let termination = 'unterminated';
      if (this.result) termination = this.result.reason === 'checkmate' || this.result.reason === 'resignation' ? 'normal' : 'normal (' + this.result.reason + ')';
      const text = pgn.buildPGN({
        startFen: this.startFen,
        moves: this.record,
        white: this.playerColor === WHITE ? youName : aiName,
        black: this.playerColor === BLACK ? youName : aiName,
        result,
        date: new Date(this.startedAt || Date.now()),
        termination,
        level: lvl,
      });
      const d = new Date();
      const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}_${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}`;
      try {
        const r = await pgn.exportPGN(text, `ChessCoach_${stamp}.pgn`);
        if (r && r.saved) this.app.showToast(`PGN saved${r.path ? ': ' + r.path : ''}`, 3.2);
      } catch (err) {
        console.error(err);
        this.app.showToast('Could not save the PGN file.');
      }
    }

    setPaused(on) {
      if (this.paused === on) return;
      this.paused = on;
      this.drag = null;
      this.pauseButtons.resetHover();
      if (this.btnResign) this.btnResign.enabled = !this.result;
      this.app.sound.play(on ? 'pause' : 'resume');
    }

    setCoach(text, kind) {
      if (this.app.touch) text = text.replace('Press H for a hint at any time and U to take back a move.', 'Tap Hint for help at any time and Undo to take back a move.').replace('Press U to take it back', 'Tap Undo to take it back').replace('A hint (H)', 'A hint');
      this.coachMsg = { text, kind: kind || 'info', t: 0 };
    }

    // ------------------------------------------------------------------ geometry

    sqXY(sq) {
      const f = sq & 7, r = sq >> 4;
      const col = this.flipped ? 7 - f : f;
      const row = this.flipped ? r : 7 - r;
      return { x: BX + col * TILE, y: BY + row * TILE };
    }

    sqAt(x, y) {
      if (x < BX || y < BY || x >= BX + BSIZE || y >= BY + BSIZE) return -1;
      const col = Math.floor((x - BX) / TILE), row = Math.floor((y - BY) / TILE);
      const f = this.flipped ? 7 - col : col;
      const r = this.flipped ? row : 7 - row;
      return (r << 4) | f;
    }

    // ------------------------------------------------------------------ effects

    burst(x, y, color, n) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 220;
        this.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, life: 0, max: 0.4 + Math.random() * 0.4, size: 2 + Math.random() * 4, color, g: 300, rot: 0, vr: 0, square: false });
      }
    }

    confetti() {
      const colors = ['#e0a84f', '#7fc4a4', '#e0675a', '#8fb3e8', '#f4ead8', '#c792ea'];
      for (let i = 0; i < 160; i++) {
        this.particles.push({
          x: BX + Math.random() * BSIZE, y: BY - 20 - Math.random() * 200,
          vx: (Math.random() - 0.5) * 120, vy: 60 + Math.random() * 160,
          life: 0, max: 2.5 + Math.random() * 1.5, size: 5 + Math.random() * 6,
          color: colors[i % colors.length], g: 60, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 10, square: true,
        });
      }
    }

    // ------------------------------------------------------------------ update

    update(dt) {
      this.time += dt;
      this.buttons.update(dt);
      this.pauseButtons.update(dt);
      this.overButtons.update(dt);

      if (!this.paused && !this.result && this.app.sceneName === 'play') this.elapsed += dt;
      if (this.coachMsg) this.coachMsg.t += dt;
      if (this.hint) this.hint.t += dt;

      for (const a of this.anims) a.t += dt;
      this.anims = this.anims.filter((a) => a.t < a.dur);
      for (const f of this.fades) f.t += dt;
      this.fades = this.fades.filter((f) => f.t < f.delay + f.dur);
      for (const p of this.particles) {
        p.life += dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        p.vx *= 1 - dt * 0.8;
      }
      this.particles = this.particles.filter((p) => p.life < p.max);

      // Smooth eval bar
      const target = Math.max(-1500, Math.min(1500, this.evalWhite));
      this.evalShown += (target - this.evalShown) * Math.min(1, dt * 5);

      // Apply AI move once it's ready, not paused, animations done and a short "thinking" beat has passed.
      if (this.aiResult && !this.paused && this.anims.length === 0 && this.time - this.thinkStart >= AI_MIN_DELAY) {
        this.applyAIResult();
      }

      if (this.result && this.overTimer > 0) {
        this.overTimer -= dt;
        if (this.overTimer <= 0) { this.showOver = true; this.overShownAt = this.time; this.overButtons.resetHover(); }
      }

      const turnOk = this.playerTurn && !this.result && !this.paused;
      this.btnHint.enabled = turnOk && !this.thinking && !this.hintPending;
      this.btnUndo.enabled = !this.paused && this.hasPlayerMove();
      this.btnExport.enabled = this.record.length > 0;
    }

    // ------------------------------------------------------------------ drawing

    draw(ctx) {
      this.drawEvalBar(ctx);
      this.drawBoard(ctx);
      this.drawPanel(ctx);
      this.drawParticles(ctx);
      if (this.promo) this.drawPromo(ctx);
      if (this.showOver && this.result) this.drawGameOver(ctx);
      if (this.paused) this.drawPause(ctx);
    }

    /** Upright, the pause and game over cards fill the screen by themselves: where they are drawn, or nothing. */
    card() { return this.paused ? [440, 120, 400, 580] : this.showOver && this.result ? [BX + BSIZE / 2 - 214, 214, 428, 432] : null; }

    /** Draws the game without its card, then hands back what draws the card. */
    uncovered(draw) {
      const p = this.paused, o = this.showOver;
      this.paused = this.showOver = false;
      draw();
      this.paused = p; this.showOver = o;
      return (ctx) => (p ? this.drawPause(ctx) : this.drawGameOver(ctx));
    }

    drawEvalBar(ctx) {
      const x = 28, y = BY, w = 22, h = BSIZE;
      ui.roundRect(ctx, x, y, w, h, 6);
      ctx.fillStyle = '#2b2621'; ctx.fill();
      const frac = 1 / (1 + Math.exp(-this.evalShown / 350)); // white share
      const whiteH = h * frac;
      ctx.save();
      ui.roundRect(ctx, x, y, w, h, 6); ctx.clip();
      ctx.fillStyle = '#efe6d6';
      if (this.flipped) ctx.fillRect(x, y, w, whiteH);
      else ctx.fillRect(x, y + h - whiteH, w, whiteH);
      ctx.fillStyle = 'rgba(224,168,79,0.7)';
      ctx.fillRect(x, y + h / 2 - 1, w, 2);
      ctx.restore();
      const label = fmtEval(this.evalWhite);
      const whiteAhead = this.evalWhite >= 0;
      const atBottom = whiteAhead !== this.flipped;
      ui.text(ctx, label, x + w / 2, atBottom ? y + h - 12 : y + 12, { size: 9, weight: 700, align: 'center', color: whiteAhead ? '#2a2420' : '#efe6d6' });
    }

    drawBoard(ctx) {
      const theme = BOARD_THEMES[this.app.settings.boardTheme] || BOARD_THEMES.walnut;
      // Frame
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
      ui.roundRect(ctx, BX - 12, BY - 12, BSIZE + 24, BSIZE + 24, 10);
      ctx.fillStyle = theme.frame; ctx.fill();
      ctx.restore();

      // Squares
      for (let r = 0; r < 8; r++) {
        for (let f = 0; f < 8; f++) {
          const sq = (r << 4) | f;
          const { x, y } = this.sqXY(sq);
          ctx.fillStyle = ((r + f) & 1) ? theme.light : theme.dark;
          ctx.fillRect(x, y, TILE, TILE);
        }
      }
      // Highlights
      const hl = (sq, color) => { const { x, y } = this.sqXY(sq); ctx.fillStyle = color; ctx.fillRect(x, y, TILE, TILE); };
      if (this.lastMove) { hl(this.lastMove.from, 'rgba(255,210,80,0.32)'); hl(this.lastMove.to, 'rgba(255,210,80,0.42)'); }
      if (this.selected >= 0) hl(this.selected, 'rgba(120,200,160,0.5)');
      if (this.hint) {
        const pulse = 0.25 + 0.15 * Math.sin(this.hint.t * 5);
        hl(this.hint.from, `rgba(80,170,230,${pulse})`); hl(this.hint.to, `rgba(80,170,230,${pulse})`);
      }
      // Check glow
      if (this.pos.inCheck()) {
        const k = this.pos.kings[this.pos.turn >> 3];
        const { x, y } = this.sqXY(k);
        const g = ctx.createRadialGradient(x + TILE / 2, y + TILE / 2, 4, x + TILE / 2, y + TILE / 2, TILE * 0.7);
        const pulse = 0.75 + 0.25 * Math.sin(this.time * 6);
        g.addColorStop(0, `rgba(255,40,30,${0.95 * pulse})`); g.addColorStop(0.6, 'rgba(230,30,20,0.45)'); g.addColorStop(1, 'rgba(230,30,20,0)');
        ctx.fillStyle = g; ctx.fillRect(x, y, TILE, TILE);
      }
      // Coordinates
      if (this.app.settings.showCoordinates) {
        for (let i = 0; i < 8; i++) {
          const fileSq = this.flipped ? 7 - i : i;
          const rankSq = this.flipped ? i : 7 - i;
          const fx = BX + i * TILE, fy = BY + 7 * TILE;
          const bottomRank = this.flipped ? 7 : 0;
          const fileColorLight = ((bottomRank + fileSq) & 1) === 1;
          ui.text(ctx, 'abcdefgh'[fileSq], fx + TILE - 6, fy + TILE - 9, { size: 13, weight: 700, align: 'right', color: fileColorLight ? theme.dark : theme.light });
          const leftFile = this.flipped ? 7 : 0;
          const rankColorLight = ((rankSq + leftFile) & 1) === 1;
          ui.text(ctx, String(rankSq + 1), BX + 5, BY + i * TILE + 11, { size: 13, weight: 700, color: rankColorLight ? theme.dark : theme.light });
        }
      }
      // Legal move markers
      const targets = this.currentTargets();
      if (this.app.settings.showLegalMoves) {
        for (const m of targets) {
          const { x, y } = this.sqXY(m.to);
          ctx.beginPath();
          if (m.captured && !(m.flags & FLAG_EP)) {
            ctx.arc(x + TILE / 2, y + TILE / 2, TILE * 0.44, 0, Math.PI * 2);
            ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(20,60,40,0.35)'; ctx.stroke();
          } else {
            ctx.arc(x + TILE / 2, y + TILE / 2, TILE * 0.15, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(20,60,40,0.35)'; ctx.fill();
          }
        }
      }
      // Drag hover square
      if (this.drag && this.drag.moved) {
        const sq = this.sqAt(this.drag.x, this.drag.y);
        if (sq >= 0 && targets.some((m) => m.to === sq)) {
          const { x, y } = this.sqXY(sq);
          ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.75)';
          ctx.strokeRect(x + 2, y + 2, TILE - 4, TILE - 4);
        }
      }

      // Pieces
      const hidden = new Set(this.anims.map((a) => a.hideSq));
      if (this.drag && this.drag.moved) hidden.add(this.drag.sq);
      if (this.promo) hidden.add(this.promo.from);
      const pad = TILE * 0.04;
      for (let r = 0; r < 8; r++) {
        for (let f = 0; f < 8; f++) {
          const sq = (r << 4) | f;
          const p = this.pos.board[sq];
          if (!p || hidden.has(sq)) continue;
          const { x, y } = this.sqXY(sq);
          ctx.drawImage(this.app.pieces.get(p, TILE - pad * 2), x + pad, y + pad, TILE - pad * 2, TILE - pad * 2);
        }
      }
      // Capture fades
      for (const f of this.fades) {
        const tt = Math.max(0, (f.t - f.delay) / f.dur);
        if (f.t < f.delay) {
          ctx.drawImage(this.app.pieces.get(f.piece, TILE - pad * 2), f.x + pad, f.y + pad, TILE - pad * 2, TILE - pad * 2);
          continue;
        }
        const sc = 1 + tt * 0.4;
        ctx.save();
        ctx.globalAlpha = 1 - tt;
        const s = (TILE - pad * 2) * sc;
        ctx.drawImage(this.app.pieces.get(f.piece, TILE - pad * 2), f.x + TILE / 2 - s / 2, f.y + TILE / 2 - s / 2, s, s);
        ctx.restore();
      }
      // Moving pieces
      for (const a of this.anims) {
        const k = ui.easeInOutCubic(Math.min(1, a.t / a.dur));
        const x = a.fx + (a.tx - a.fx) * k, y = a.fy + (a.ty - a.fy) * k;
        const lift = Math.sin(k * Math.PI) * 6;
        const piece = k > 0.85 ? a.endPiece : a.piece;
        ctx.drawImage(this.app.pieces.get(piece, TILE - pad * 2), x + pad, y + pad - lift, TILE - pad * 2, TILE - pad * 2);
      }
      // Hint arrow
      if (this.hint) this.drawArrow(ctx, this.hint.from, this.hint.to, `rgba(60,150,220,${0.75 + 0.2 * Math.sin(this.hint.t * 5)})`);
      // Dragged piece
      if (this.drag && this.drag.moved) {
        const p = this.pos.board[this.drag.sq];
        if (p) {
          const s = TILE * 1.12;
          ctx.save();
          ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8;
          ctx.drawImage(this.app.pieces.get(p, s), this.drag.x - s / 2, this.drag.y - s / 2 - 6, s, s);
          ctx.restore();
        }
      }
    }

    drawArrow(ctx, from, to, color) {
      const a = this.sqXY(from), b = this.sqXY(to);
      const x1 = a.x + TILE / 2, y1 = a.y + TILE / 2, x2 = b.x + TILE / 2, y2 = b.y + TILE / 2;
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const len = Math.hypot(x2 - x1, y2 - y1) - TILE * 0.25;
      ctx.save();
      ctx.translate(x1, y1); ctx.rotate(ang);
      ctx.fillStyle = color;
      ctx.beginPath();
      const w = TILE * 0.12, hw = TILE * 0.3, hl = TILE * 0.38;
      ctx.moveTo(TILE * 0.15, -w / 2);
      ctx.lineTo(len - hl, -w / 2); ctx.lineTo(len - hl, -hw); ctx.lineTo(len, 0);
      ctx.lineTo(len - hl, hw); ctx.lineTo(len - hl, w / 2); ctx.lineTo(TILE * 0.15, w / 2);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    currentTargets() {
      if (this.selected < 0 || this.result || !this.playerTurn) return [];
      const seen = new Set();
      return this.legal.filter((m) => {
        if (m.from !== this.selected) return false;
        if (seen.has(m.to)) return false; // one marker per square (promotions)
        seen.add(m.to); return true;
      });
    }

    drawPanel(ctx) {
      ui.panel(ctx, PX, PY, PW, PH, 18);
      const lvl = AI.LEVELS[this.level];
      const aiColor = this.playerColor ^ 8;

      // Opponent header
      const chip = (x, y, color) => {
        ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2);
        ctx.fillStyle = color === WHITE ? '#f1e7d8' : '#1d1a17'; ctx.fill();
        ctx.strokeStyle = 'rgba(224,168,79,0.6)'; ctx.lineWidth = 1.5; ctx.stroke();
      };
      chip(PX + 30, PY + 32, aiColor);
      ui.text(ctx, `Coach AI · ${lvl.name}`, PX + 48, PY + 32, { size: 18, weight: 700 });
      if (this.thinking) {
        const cx = PX + PW - 34, cy = PY + 32;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(this.time * 6);
        ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 1.4);
        ctx.strokeStyle = COLORS.accent; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke();
        ctx.restore();
      }
      chip(PX + 30, PY + 62, this.playerColor);
      ui.text(ctx, `You · ${this.playerColor === WHITE ? 'White' : 'Black'}`, PX + 48, PY + 62, { size: 16, color: COLORS.textDim });
      ui.text(ctx, fmtTime(this.elapsed), PX + PW - 22, PY + 62, { size: 16, weight: 600, align: 'right', color: COLORS.textDim });

      // Status
      let status, scolor = COLORS.text;
      if (this.result) {
        const r = this.result;
        status = r.winner === -1 ? 'Draw' : r.winner === this.playerColor ? 'You win!' : 'Coach wins';
        scolor = r.winner === this.playerColor ? COLORS.accent2 : r.winner === -1 ? COLORS.accent : COLORS.danger;
      } else if (this.paused) status = 'Paused';
      else if (this.thinking) status = 'Coach is thinking' + '.'.repeat(1 + Math.floor(this.time * 3) % 3);
      else if (this.hintPending) status = 'Finding a hint' + '.'.repeat(1 + Math.floor(this.time * 3) % 3);
      else if (this.pos.inCheck()) { status = 'Check! Your move'; scolor = COLORS.danger; }
      else status = 'Your move';
      ui.text(ctx, status, PX + 22, PY + 104, { size: 26, weight: 700, font: SERIF, color: scolor });

      // Coach box
      const cy = PY + 126, ch = 84;
      ui.roundRect(ctx, PX + 18, cy, PW - 36, ch, 10);
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill();
      if (this.coachMsg) {
        const kindColor = { info: COLORS.accent, good: COLORS.accent2, bad: COLORS.danger, hint: '#5aa9e6' }[this.coachMsg.kind] || COLORS.accent;
        ctx.fillStyle = kindColor;
        ctx.fillRect(PX + 18, cy + 10, 4, ch - 20);
        const a = Math.min(1, this.coachMsg.t * 4);
        ctx.save(); ctx.globalAlpha = a;
        const lines = ui.wrap(ctx, this.coachMsg.text, PW - 70, 15);
        lines.slice(0, 4).forEach((ln, i) => ui.text(ctx, ln, PX + 34, cy + 18 + i * 20, { size: 15 }));
        ctx.restore();
      }

      // Captured pieces & material
      const capY = PY + 232;
      const mat = (c) => this.captured[c].reduce((s, p) => s + VAL[typeOf(p)], 0);
      const diff = mat(this.playerColor) - mat(aiColor);
      const drawCaps = (list, y, label, adv) => {
        ui.text(ctx, label, PX + 22, y, { size: 13, color: COLORS.textDim });
        const sorted = list.slice().sort((a, b) => VAL[typeOf(b)] - VAL[typeOf(a)] || typeOf(b) - typeOf(a));
        let x = PX + 100;
        if (sorted.length) {
          ui.roundRect(ctx, x - 4, y - 14, sorted.length * 17 + 18, 28, 8);
          ctx.fillStyle = 'rgba(236,214,176,0.16)'; ctx.fill();
        }
        for (const p of sorted) { ctx.drawImage(this.app.pieces.get(p, 26), x, y - 13, 26, 26); x += 17; }
        if (adv > 0) ui.text(ctx, '+' + adv, x + 14, y, { size: 14, weight: 700, color: COLORS.accent2 });
      };
      drawCaps(this.captured[this.playerColor], capY, 'You took', diff);
      drawCaps(this.captured[aiColor], capY + 32, 'Coach took', -diff);

      // Move list
      ui.text(ctx, 'Moves', PX + 22, LIST_Y - 14, { size: 13, weight: 700, color: COLORS.textDim });
      ui.text(ctx, `Hints ${this.hints} · Undos ${this.undos}`, PX + PW - 22, LIST_Y - 14, { size: 13, align: 'right', color: COLORS.textDim });
      ui.roundRect(ctx, PX + 18, LIST_Y, PW - 36, LIST_H, 10);
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill();
      const rows = Math.ceil(this.record.length / 2);
      const maxScroll = Math.max(0, rows * ROW_H - (LIST_H - 12));
      this.listScroll = Math.max(0, Math.min(maxScroll, this.listScroll));
      ctx.save();
      ui.roundRect(ctx, PX + 18, LIST_Y, PW - 36, LIST_H, 10); ctx.clip();
      const first = Math.floor(this.listScroll / ROW_H);
      for (let i = first; i < Math.min(rows, first + Math.ceil(LIST_H / ROW_H) + 1); i++) {
        const y = LIST_Y + 6 + i * ROW_H - this.listScroll + ROW_H / 2;
        if (i % 2 === 0) { ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fillRect(PX + 18, y - ROW_H / 2, PW - 36, ROW_H); }
        ui.text(ctx, `${i + 1}.`, PX + 58, y, { size: 15, align: 'right', color: COLORS.textDim });
        for (let j = 0; j < 2; j++) {
          const idx = i * 2 + j;
          const rec = this.record[idx];
          if (!rec) continue;
          const isLast = idx === this.record.length - 1;
          const cx = PX + 78 + j * 160;
          if (isLast) {
            ui.roundRect(ctx, cx - 8, y - 11, 120, 22, 6);
            ctx.fillStyle = 'rgba(224,168,79,0.25)'; ctx.fill();
          }
          ui.text(ctx, rec.san, cx, y, { size: 15, weight: isLast ? 700 : 500, color: rec.mover === this.playerColor ? COLORS.text : '#d8c7ad' });
        }
      }
      if (!rows) ui.text(ctx, this.playerTurn ? 'Make your first move!' : 'The coach opens the game…', PX + PW / 2, LIST_Y + LIST_H / 2, { size: 15, align: 'center', color: COLORS.textDim });
      ctx.restore();

      this.buttons.draw(ctx);
      ui.text(ctx, this.app.touch ? 'Drag a piece, or tap it and then a square' : 'Drag or click pieces · Right-click cancels · F11 fullscreen', PX + PW / 2, PY + PH - 14, { size: 12, align: 'center', color: 'rgba(168,154,135,0.7)' });
    }

    drawParticles(ctx) {
      for (const p of this.particles) {
        const a = 1 - p.life / p.max;
        ctx.save();
        ctx.globalAlpha = Math.max(0, a);
        ctx.fillStyle = p.color;
        if (p.square) {
          ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size * a + 0.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }

    promoLayout() {
      const pr = this.promo;
      const { x, y } = this.sqXY(pr.to);
      const down = y < BY + BSIZE / 2; // stack toward the board center
      return [QUEEN, KNIGHT, ROOK, BISHOP].map((t, i) => ({ t, x, y: down ? y + i * TILE : y - i * TILE }));
    }

    drawPromo(ctx) {
      ctx.fillStyle = 'rgba(10,8,6,0.55)';
      ctx.fillRect(BX, BY, BSIZE, BSIZE);
      const color = colorOf(this.pos.board[this.promo.from]);
      for (const o of this.promoLayout()) {
        const hover = this.app.mouse.x >= o.x && this.app.mouse.x < o.x + TILE && this.app.mouse.y >= o.y && this.app.mouse.y < o.y + TILE;
        ctx.beginPath();
        ctx.arc(o.x + TILE / 2, o.y + TILE / 2, TILE * 0.46, 0, Math.PI * 2);
        ctx.fillStyle = hover ? '#f0bf6a' : '#e9dfcf'; ctx.fill();
        const s = TILE * (hover ? 0.86 : 0.78);
        ctx.drawImage(this.app.pieces.get(o.t | color, s), o.x + TILE / 2 - s / 2, o.y + TILE / 2 - s / 2, s, s);
      }
    }

    drawGameOver(ctx) {
      const a = Math.min(1, (this.time - this.overShownAt) * 4);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = 'rgba(10,8,6,0.6)';
      if (!this.app.tall) ctx.fillRect(BX - 12, BY - 12, BSIZE + 24, BSIZE + 24);
      const w = 420, h = 400, x = BX + BSIZE / 2 - w / 2, y = 240 - (1 - a) * 20;
      ui.panel(ctx, x, y, w, h, 20);
      const r = this.result, info = this.finalInfo || {};
      const head = r.winner === -1 ? 'Draw' : r.winner === this.playerColor ? 'Victory!' : 'Defeat';
      const col = r.winner === -1 ? COLORS.accent : r.winner === this.playerColor ? COLORS.accent2 : COLORS.danger;
      ui.text(ctx, head, x + w / 2, y + 50, { size: 44, weight: 700, font: SERIF, align: 'center', color: col });
      const reason = r.reason === 'resignation' ? 'You resigned' : `by ${r.reason}`;
      ui.text(ctx, `${r.score}  ·  ${reason}`, x + w / 2, y + 98, { size: 17, align: 'center', color: COLORS.textDim });
      if (info.points) {
        ui.text(ctx, `${info.points.toLocaleString()} points`, x + w / 2, y + 146, { size: 30, weight: 700, align: 'center', color: COLORS.accent });
        if (info.rank) ui.text(ctx, info.rank === 1 ? '★ New best score! ★' : `High score rank #${info.rank}`, x + w / 2, y + 184, { size: 16, weight: 600, align: 'center' });
        else ui.text(ctx, 'Not quite a top-10 score', x + w / 2, y + 184, { size: 15, align: 'center', color: COLORS.textDim });
      } else {
        ui.text(ctx, r.winner === -1 ? 'Practice game: no score' : this.app.touch ? 'Undo to try again from your mistake' : 'Undo (U) to try again from your mistake', x + w / 2, y + 160, { size: 16, align: 'center', color: COLORS.textDim });
      }
      ui.text(ctx, `${Math.ceil(this.record.length / 2)} moves · ${fmtTime(this.elapsed)} · ${this.hints} hints · ${this.undos} undos`, x + w / 2, y + 222, { size: 14, align: 'center', color: COLORS.textDim });
      this.overButtons.draw(ctx);
      ctx.restore();
    }

    drawPause(ctx) {
      ctx.fillStyle = 'rgba(10,8,6,0.72)';
      if (!this.app.tall) ctx.fillRect(0, 0, 1280, 800);
      ui.panel(ctx, 640 - 190, 130, 380, 560, 22);
      ui.text(ctx, 'Paused', 640, 190, { size: 44, weight: 700, font: SERIF, align: 'center', color: COLORS.accent });
      this.pauseButtons.draw(ctx);
    }

    // ------------------------------------------------------------------ input

    tryUserMove(from, to) {
      const options = this.legal.filter((m) => m.from === from && m.to === to);
      if (!options.length) return false;
      if (options.length > 1 && options.every((m) => m.flags & FLAG_PROMO)) {
        this.promo = { from, to, options };
        this.selected = -1;
        return true;
      }
      this.playMove(options[0], { instant: this.drag && this.drag.moved });
      return true;
    }

    mouseMove(x, y) {
      if (this.paused) return this.pauseButtons.mouseMove(x, y);
      if (this.showOver && this.result) return this.overButtons.mouseMove(x, y);
      if (this.promo) return this.promoLayout().some((o) => x >= o.x && x < o.x + TILE && y >= o.y && y < o.y + TILE);
      if (this.drag) {
        this.drag.x = x; this.drag.y = y;
        if (Math.hypot(x - this.drag.sx, y - this.drag.sy) > 5) this.drag.moved = true;
        return 'grab';
      }
      if (this.buttons.mouseMove(x, y)) return true;
      const sq = this.sqAt(x, y);
      if (sq >= 0 && this.canInteract()) {
        const p = this.pos.board[sq];
        if (p && colorOf(p) === this.playerColor) return true;
        if (this.currentTargets().some((m) => m.to === sq)) return true;
      }
      return false;
    }

    canInteract() {
      return this.playerTurn && !this.result && !this.paused && !this.thinking && !this.aiResult;
    }

    mouseDown(x, y) {
      if (this.paused) { this.pauseButtons.mouseDown(x, y); return; }
      if (this.showOver && this.result) { this.overButtons.mouseDown(x, y); return; }
      if (this.promo) {
        const o = this.promoLayout().find((q) => x >= q.x && x < q.x + TILE && y >= q.y && y < q.y + TILE);
        if (o) {
          const m = this.promo.options.find((mm) => mm.promo === o.t);
          this.promo = null;
          if (m) this.playMove(m);
        } else { this.promo = null; this.app.sound.play('select'); }
        return;
      }
      if (this.buttons.mouseDown(x, y)) return;
      const sq = this.sqAt(x, y);
      if (sq < 0) { this.selected = -1; return; }
      if (!this.canInteract()) return;
      const p = this.pos.board[sq];
      if (this.selected >= 0 && sq !== this.selected && this.currentTargets().some((m) => m.to === sq)) {
        this.tryUserMove(this.selected, sq);
        return;
      }
      if (p && colorOf(p) === this.playerColor) {
        const was = this.selected === sq;
        this.selected = sq;
        this.drag = { sq, sx: x, sy: y, x, y, moved: false, wasSelected: was };
        if (!was) this.app.sound.play('select');
      } else {
        if (this.selected >= 0) this.app.sound.play('illegal');
        this.selected = -1;
      }
    }

    mouseUp(x, y) {
      if (this.paused) { this.pauseButtons.mouseUp(x, y); return; }
      if (this.showOver && this.result) { this.overButtons.mouseUp(x, y); return; }
      if (this.buttons.mouseUp(x, y)) { this.drag = null; return; }
      const d = this.drag;
      if (!d) return;
      this.drag = null;
      if (d.moved) {
        const sq = this.sqAt(x, y);
        if (sq >= 0 && sq !== d.sq) {
          this.drag = d; // keep "moved" info for instant placement
          const ok = this.tryUserMove(d.sq, sq);
          this.drag = null;
          if (!ok) this.app.sound.play('illegal');
        }
      } else if (d.wasSelected) {
        this.selected = -1;
      }
    }

    rightClick() {
      if (this.promo) { this.promo = null; return; }
      this.selected = -1; this.drag = null; this.hint = null;
    }

    wheel(x, y, dy) {
      if (x >= PX && x <= PX + PW && y >= LIST_Y && y <= LIST_Y + LIST_H) {
        const rows = Math.ceil(this.record.length / 2);
        const maxScroll = Math.max(0, rows * ROW_H - (LIST_H - 12));
        this.listScroll = Math.max(0, Math.min(maxScroll, this.listScroll + dy * 0.5));
      }
    }

    key(e) {
      const k = e.key.toLowerCase();
      if (e.key === 'Escape') {
        if (this.promo) { this.promo = null; return true; }
        if (this.showOver && this.result) { this.showOver = false; return true; }
        this.setPaused(!this.paused);
        return true;
      }
      if ((e.ctrlKey || e.metaKey) && k === 's') { this.exportPGN(); return true; }
      if (this.paused) return false;
      if ((e.ctrlKey || e.metaKey) && k === 'z') { this.undo(); return true; }
      if (e.ctrlKey || e.metaKey || e.altKey) return false;
      if (k === 'h') { this.requestHint(); return true; }
      if (k === 'u') { this.undo(); return true; }
      if (k === 'f') { this.flipped = !this.flipped; return true; }
      if (k === 'n' && this.result) { this.app.switchTo('setup', {}); return true; }
      return false;
    }

    onBlur() {
      if (this.app.sceneName === 'play' && !this.result && !this.paused) this.setPaused(true);
    }
  }

  window.CC.PlayScene = PlayScene;
})();
