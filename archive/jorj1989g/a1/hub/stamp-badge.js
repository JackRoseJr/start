// Shows the repo's "Last updated" timestamp at the bottom right of an app page.
// Loaded by every apps/<slug>/*.html (after hub/version.js). Square edges, never blocks clicks.
(function () {
  var raw = window.ANIM_UPDATED, d = raw ? new Date(raw) : null;
  var el = document.createElement('div');
  el.id = 'anim-updated';
  el.textContent = 'Last updated: ' + (d && !isNaN(d) ? d.toLocaleString('en-US', {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit', second: '2-digit',
    timeZone: 'America/New_York', timeZoneName: 'short'
  }) : 'unknown');
  el.style.cssText = 'position:fixed;right:0;bottom:0;z-index:2147483647;padding:4px 10px;' +
    'background:rgba(0,0,0,.65);color:#9aa4ad;font:8pt/1.3 system-ui,Arial,sans-serif;' +
    'letter-spacing:.4px;border:0;border-radius:0;pointer-events:none;';
  function add() { document.body.appendChild(el); }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
