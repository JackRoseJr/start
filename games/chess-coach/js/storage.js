/*
 * Chess Coach — persistence. In Electron, data goes to %APPDATA%\Chess Coach via the preload
 * bridge (window.chessCoach). In a plain browser it falls back to localStorage.
 */
(function () {
  'use strict';

  const DEFAULT_SETTINGS = {
    soundEnabled: true,
    volume: 0.7,
    showLegalMoves: true,
    showCoordinates: true,
    boardTheme: 'walnut',
    animationSpeed: 'normal',
    coachTips: true,
    showFps: false,
    fullscreen: false,
    defaultDifficulty: 1,
    defaultColor: 'white',
  };

  const MAX_SCORES = 10;
  const api = window.chessCoach || null;

  async function load(name, fallback) {
    try {
      if (api) {
        const data = await api.readStore(name);
        return data == null ? fallback : data;
      }
      const raw = window.localStorage.getItem('chess-coach:' + name);
      return raw == null ? fallback : JSON.parse(raw);
    } catch (err) {
      console.warn('Could not load', name, err);
      return fallback;
    }
  }

  async function save(name, data) {
    try {
      if (api) return await api.writeStore(name, data);
      if (data == null) window.localStorage.removeItem('chess-coach:' + name);
      else window.localStorage.setItem('chess-coach:' + name, JSON.stringify(data));
      return true;
    } catch (err) {
      console.warn('Could not save', name, err);
      return false;
    }
  }

  async function loadSettings() {
    const s = await load('settings', {});
    return Object.assign({}, DEFAULT_SETTINGS, s && typeof s === 'object' ? s : {});
  }

  async function loadHighScores() {
    const s = await load('highscores', []);
    return Array.isArray(s) ? s : [];
  }

  /** Inserts entry, keeps the top MAX_SCORES; returns {list, rank} (rank is 1-based or 0 if not placed). */
  function insertHighScore(list, entry) {
    const next = list.concat([entry]).sort((a, b) => b.score - a.score).slice(0, MAX_SCORES);
    const rank = next.indexOf(entry) + 1;
    return { list: next, rank };
  }

  window.CC = window.CC || {};
  window.CC.storage = { DEFAULT_SETTINGS, load, save, loadSettings, loadHighScores, insertHighScore, isElectron: !!api, api };
})();
