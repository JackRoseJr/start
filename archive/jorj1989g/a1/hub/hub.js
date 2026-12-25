// Animation Library: app list, store-style detail panel, search, and launch.
(function () {
  'use strict';

  var apps = (window.LIBRARY_APPS || []).slice().sort(function (a, b) {
    return a.title.localeCompare(b.title);
  });

  var listEl = document.getElementById('game-list');
  var detailEl = document.getElementById('detail');
  var searchEl = document.getElementById('search');
  var countEl = document.getElementById('count');

  var currentSlug = null;

  // "Last updated" footer: value comes from hub/version.js (written by tools/stamp.sh).
  (function () {
    var el = document.getElementById('updated');
    var raw = window.ANIM_UPDATED;
    var d = raw ? new Date(raw) : null;
    if (!d || isNaN(d)) { el.textContent = 'Last updated: unknown'; return; }
    el.textContent = 'Last updated: ' + d.toLocaleString('en-US', {
      weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
      hour: 'numeric', minute: '2-digit', second: '2-digit',
      timeZone: 'America/New_York', timeZoneName: 'short'
    });
    el.title = raw;
  })();

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function matches(game, q) {
    if (!q) return true;
    var hay = (game.title + ' ' + game.tagline + ' ' + game.tags.join(' ')).toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function renderList(q) {
    var shown = apps.filter(function (g) { return matches(g, q); });
    countEl.textContent = shown.length + ' of ' + apps.length + ' apps';

    if (!shown.length) {
      listEl.innerHTML = '<li class="no-results">No apps match that search.</li>';
      return;
    }

    listEl.innerHTML = shown.map(function (g) {
      var active = g.slug === currentSlug ? ' active' : '';
      return (
        '<li class="game-row' + active + '" data-slug="' + esc(g.slug) + '" tabindex="0" role="button">' +
          '<div class="thumb"><img src="hub/art/' + esc(g.slug) + '-cover.jpg" alt="" ' +
            'onerror="this.onerror=null;this.src=\'apps/' + esc(g.slug) + '/screenshot.png\'"></div>' +
          '<div>' +
            '<div class="row-title">' + esc(g.title) + '</div>' +
            '<div class="row-sub">' + esc(g.tags.slice(0, 2).join(' · ')) + '</div>' +
          '</div>' +
        '</li>'
      );
    }).join('');
  }

  function launchButtons(app) {
    var list = app.launch && app.launch.length ? app.launch : [{ label: 'Open', href: 'apps/' + app.slug + '/index.html' }];
    return list.map(function (l) {
      return '<a class="play" href="' + esc(l.href) + '">' + esc(l.label) + '</a>';
    }).join(' ') + '<span class="launch-note">Opens in this tab. Use your browser\'s back button to return to the library.</span>';
  }

  function renderDetail(game) {
    if (!game) {
      detailEl.innerHTML = '<div class="detail-inner"><p class="launch-note">Choose an app from the list.</p></div>';
      return;
    }

    var facts = game.facts.map(function (f) {
      return '<div class="fact"><div class="k">' + esc(f[0]) + '</div><div class="v">' + esc(f[1]) + '</div></div>';
    }).join('');

    var about = game.about.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    var tags = game.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('');

    var art = 'hub/art/' + esc(game.slug);
    var news = (game.news || []).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');
    detailEl.innerHTML =
      '<div class="hero" style="background-image:url(' + art + '-banner.jpg)">' +
        '<div class="hero-shade"></div>' +
        '<div class="hero-body">' +
          '<img class="hero-cover" src="' + art + '-cover.jpg" alt="" onerror="this.style.display=\'none\'">' +
          '<div>' +
            '<h1 class="d-title">' + esc(game.title) + '</h1>' +
            '<div class="d-meta">' + esc(game.release) + ' · by <b>' + esc(game.developer) + '</b></div>' +
            '<div class="d-tagline">' + esc(game.tagline) + '</div>' +
            '<div class="launch-row">' + launchButtons(game) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="detail-inner">' +
        (news ? '<div class="section-title">New in this version</div><ul class="news">' + news + '</ul>' : '') +

        '<div class="section-title">About this app</div>' +
        '<div class="about">' + about + '</div>' +

        '<div class="section-title">Details</div>' +
        '<div class="facts-grid">' + facts + '</div>' +

        '<div class="section-title">Tags</div>' +
        '<div class="tags">' + tags + '</div>' +

        '<div class="section-title">Pictures</div>' +
        '<div class="gallery">' +
          ['-shot.jpg', '-splash.jpg', '-banner.jpg'].map(function (f) {
            return '<a class="g-item" href="' + art + f + '" target="_blank" rel="noopener"><img src="' + art + f + '" alt="" loading="lazy" onerror="this.parentNode.remove()"></a>';
          }).join('') +
        '</div>' +
        '<div class="section-title">Screenshot</div>' +
        '<figure class="shot" id="shot">' +
          '<img src="apps/' + esc(game.slug) + '/screenshot.png" alt="Screenshot of ' + esc(game.title) + '" ' +
            'onerror="this.parentNode.classList.add(\'missing\')">' +
          '<div class="shot-missing">Screenshot not added yet</div>' +
        '</figure>' +
      '</div>';
  }

  function findGame(slug) {
    for (var i = 0; i < apps.length; i++) if (apps[i].slug === slug) return apps[i];
    return null;
  }

  function select(slug, updateHash) {
    var game = findGame(slug);
    currentSlug = game ? game.slug : null;
    renderList(searchEl.value.trim().toLowerCase());
    renderDetail(game);
    detailEl.scrollTop = 0;
    if (updateHash) {
      if (game) history.replaceState(null, '', '#' + game.slug);
    }
  }

  listEl.addEventListener('click', function (e) {
    var row = e.target.closest('.game-row');
    if (row) select(row.getAttribute('data-slug'), true);
  });

  listEl.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var row = e.target.closest('.game-row');
    if (row) { e.preventDefault(); select(row.getAttribute('data-slug'), true); }
  });

  searchEl.addEventListener('input', function () {
    renderList(searchEl.value.trim().toLowerCase());
  });

  window.addEventListener('hashchange', function () {
    var slug = location.hash.replace('#', '');
    if (findGame(slug)) select(slug, false);
  });

  // Initial state: honour #slug, otherwise open the first game.
  var initial = location.hash.replace('#', '');
  if (findGame(initial)) {
    select(initial, false);
  } else if (apps.length) {
    select(apps[0].slug, false);
  } else {
    renderList('');
    renderDetail(null);
  }
})();
