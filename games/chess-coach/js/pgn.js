/* Chess Coach — PGN export. */
(function () {
  'use strict';

  function pad(n) { return String(n).padStart(2, '0'); }

  function pgnDate(d) { return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`; }

  function escapeTag(v) { return String(v).replace(/\\/g, '\\\\').replace(/"/g, '\\"'); }

  /**
   * game: { startFen, moves:[{san}], white, black, result ('1-0'|'0-1'|'1/2-1/2'|'*'),
   *         date (Date), termination, level, firstMoveNumber, blackToMoveFirst }
   */
  function buildPGN(game) {
    const tags = [
      ['Event', 'Chess Coach Game'],
      ['Site', 'Chess Coach (desktop)'],
      ['Date', pgnDate(game.date || new Date())],
      ['Round', '-'],
      ['White', game.white],
      ['Black', game.black],
      ['Result', game.result || '*'],
    ];
    if (game.startFen && game.startFen !== window.Chess.START_FEN) {
      tags.push(['SetUp', '1'], ['FEN', game.startFen]);
    }
    if (game.level) tags.push(['AILevel', game.level]);
    if (game.termination) tags.push(['Termination', game.termination]);
    tags.push(['PlyCount', String(game.moves.length)]);

    let out = tags.map(([k, v]) => `[${k} "${escapeTag(v)}"]`).join('\n') + '\n\n';

    // Movetext wrapped at 80 columns.
    const tokens = [];
    let moveNo = game.firstMoveNumber || 1;
    let whiteToMove = !game.blackToMoveFirst;
    game.moves.forEach((m, i) => {
      if (whiteToMove) tokens.push(`${moveNo}.`);
      else if (i === 0) tokens.push(`${moveNo}...`);
      tokens.push(m.san);
      if (!whiteToMove) moveNo++;
      whiteToMove = !whiteToMove;
    });
    tokens.push(game.result || '*');
    let line = '';
    for (const t of tokens) {
      if (line.length + t.length + 1 > 80) { out += line.trimEnd() + '\n'; line = ''; }
      line += t + ' ';
    }
    out += line.trimEnd() + '\n';
    return out;
  }

  /** Saves via native dialog in Electron, or triggers a download in the browser. */
  async function exportPGN(text, defaultName) {
    const api = window.chessCoach;
    if (api && api.savePGN) return api.savePGN(text, defaultName);
    const blob = new Blob([text], { type: 'application/x-chess-pgn' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = defaultName;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    return { saved: true, path: defaultName };
  }

  window.CC = window.CC || {};
  window.CC.pgn = { buildPGN, exportPGN, pgnDate };
})();
