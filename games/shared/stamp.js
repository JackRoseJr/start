/* "Last updated" date and time in the bottom right corner: 8pt, square corners, never blocks clicks.
   <script src="../shared/stamp.js" data-updated="YYYY-MM-DD HH:MM ET"></script>
   Change data-updated when the app changes. A page framed by one that already has the stamp shows none. */
(() => {
  const when = document.currentScript && document.currentScript.dataset.updated;
  if (!when) return;
  const add = () => {
    try { if (window.frameElement && window.parent.document.getElementById('last-updated')) return; } catch (e) { }
    if (document.getElementById('last-updated')) return;
    const s = document.createElement('div');
    s.id = 'last-updated';
    s.textContent = 'last updated ' + when;
    s.style.cssText = 'position:fixed;right:3px;bottom:2px;z-index:2147483000;margin:0;padding:1px 4px;border:0;border-radius:0;font:8pt/1.2 system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.55);white-space:nowrap;pointer-events:none';
    document.body.appendChild(s);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
