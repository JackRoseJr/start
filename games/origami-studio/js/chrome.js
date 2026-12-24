// Fold away or hide any menu, so the whole animation can be seen.
import { el, button, sheet, closeSheet } from './ui.js';

const BARS = [['top', '🔝', 'Top buttons'], ['strip', '🎞️', 'Pictures'], ['tray', '🧺', 'Choices'], ['tools', '🧰', 'Tools'], ['tabs', '🗂️', 'Tabs'], ['float', '📸', 'Snap and Play'], ['pad', '🎮', 'Arrows']];
const body = () => document.body.classList;

export function setupChrome(app) {
  const buttons = [];
  const label = () => {
    const hidden = body().contains('clean');
    for (const b of buttons) {
      b.querySelector('.ico').textContent = hidden ? '👁️' : '🙈';
      b.querySelector('.word').textContent = hidden ? 'Show' : 'Hide';
    }
  };
  const apply = () => { label(); app.engine.resize(); };

  app.toggleClean = () => { body().toggle('clean'); apply(); };
  app.showAll = () => { body().remove('clean', ...BARS.map(([k]) => 'fold-' + k)); apply(); };

  app.foldPanel = () => {
    const rows = BARS.map(([k, icon, word]) => {
      const b = button(icon, word, () => {
        body().toggle('fold-' + k);
        b.setAttribute('aria-checked', String(!body().contains('fold-' + k)));
        apply();
      }, { id: 'fold-' + k, cls: 'line switch' });
      b.setAttribute('role', 'switch');
      b.setAttribute('aria-checked', String(!body().contains('fold-' + k)));
      b.append(el('span', 'track'));
      return b;
    });
    sheet('Show or hide', [
      { items: [
        button('🙈', 'Hide all', () => { closeSheet(); body().add('clean'); apply(); }, { id: 'fold-all', cls: 'demo' }),
        button('👁️', 'Show all', () => { closeSheet(); app.showAll(); }, { id: 'fold-none', cls: 'demo' }),
      ] },
      { title: 'On the screen', items: rows, list: true },
    ]);
  };

  for (const [stage, where] of [[document.querySelector('#stage'), '3d'], [document.querySelector('.f-stage'), '2d']]) {
    const dock = el('div', 'dock dock-' + where);
    const hide = button('🙈', 'Hide', () => app.toggleClean(), { id: `hide-${where}` });
    buttons.push(hide);
    dock.append(hide, button('▾', 'Fold', () => app.foldPanel(), { id: `folds-${where}` }));
    stage.append(dock);
  }
}
