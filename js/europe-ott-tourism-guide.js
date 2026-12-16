/* Europe OTT & Set-Jetting Tourism Guide Renderer & List Integrator (KO / EN / JA / ZH)
 * 6-Section Interactive Table of Contents (01–06) with verified local spot photos & official/map links:
 * 1) Chapter 3 Page 3 (Surrounding Europe Highlights) - full 6-section master guide
 * 2) Chapter 3 Page 0 (Italy City & Tuscany Field Guide) - Italy 4 routes with photos & links
 * 3) Chapter 4 Page 2 (51-Country Europe Directory) - country-matched OTT notes, thumbnails & links
 * 4) Chapter 1 Page 0 (Home Quick Access) - direct shortcut chip
 * 5) Built-in AI Travel Mate Chatbot - localized Q&A responses across all 5 dramas + visa + economics
 */
(function (root) {
  'use strict';

  var LANGS = ['ko', 'en', 'ja', 'zh'];
  var TAB_KEYS = ['beforeAfter', 'italy', 'finland', 'germany', 'economics', 'visa'];
  var activeTab = 'beforeAfter';
  var activeDramaFilter = 'all';

  function getLang(value) {
    var code = String(value || root.currentLang || document.documentElement.lang || 'ko').toLowerCase().split(/[-_]/)[0];
    return LANGS.indexOf(code) >= 0 ? code : 'ko';
  }

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function mediaLabels(lang) {
    var M = root.EUROPE_OTT_SPOT_MEDIA;
    return (M && M.labels && (M.labels[lang] || M.labels.ko)) || {
      map: '📍 Google Maps', official: '🔗 Official Site', before: 'Before', after: 'After', photoSource: 'Photo', galleryTitle: '📸 Spots & Links', nearbyTitle: '🔥 Trending Nearby Eateries', nearbyNote: ''
    };
  }

  function nearbyEateriesHtml(dramaKeys, lang) {
    var M = root.EUROPE_OTT_SPOT_MEDIA;
    if (!M || !M.nearbyEateries) return '';
    var keys = Array.isArray(dramaKeys) ? dramaKeys : [dramaKeys];
    var list = [];
    keys.forEach(function (k) {
      var items = M.nearbyEateries[k];
      if (Array.isArray(items)) list = list.concat(items);
    });
    if (!list.length) return '';
    var lbl = mediaLabels(lang);
    return '<div class="eott-nearby-box">' +
      '<div class="eott-nearby-head">' + esc(lbl.nearbyTitle) + '</div>' +
      (lbl.nearbyNote ? '<p class="eott-nearby-note">' + esc(lbl.nearbyNote) + '</p>' : '') +
      '<div class="eott-nearby-grid">' +
      list.map(function (e) {
        var area = (e.area && (e.area[lang] || e.area.ko)) || '';
        var tag = (e.tag && (e.tag[lang] || e.tag.ko)) || '';
        var desc = (e.desc && (e.desc[lang] || e.desc.ko)) || '';
        var links = [];
        if (e.mapUrl) links.push('<a class="eott-link-pill map" href="' + esc(e.mapUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(lbl.map) + ' ↗</a>');
        if (e.officialUrl) links.push('<a class="eott-link-pill" href="' + esc(e.officialUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(lbl.official) + ' ↗</a>');
        return '<article class="eott-eatery-card">' +
          '<div class="eott-eatery-top">' +
            '<h6 class="eott-eatery-name">' + esc(e.name) + '</h6>' +
            (tag ? '<span class="eott-eatery-tag">' + esc(tag) + '</span>' : '') +
          '</div>' +
          (area ? '<p class="eott-eatery-area">' + esc(area) + '</p>' : '') +
          '<p class="eott-eatery-desc">' + esc(desc) + '</p>' +
          (links.length ? '<div class="eott-links-row">' + links.join('') + '</div>' : '') +
        '</article>';
      }).join('') +
      '</div></div>';
  }

  function countryNearbyStripHtml(countryId, lang) {
    var M = root.EUROPE_OTT_SPOT_MEDIA;
    var groups = (M && M.countryEateryGroups && M.countryEateryGroups[countryId]) || [];
    if (!groups.length || !M.nearbyEateries) return '';
    var lbl = mediaLabels(lang);
    var items = [];
    groups.forEach(function (g) {
      var list = M.nearbyEateries[g] || [];
      if (countryId === 'germany' && g === 'sunshower') items = items.concat(list.slice(0, 2));
      else if (countryId === 'czechia' && g === 'sunshower') items = items.concat(list.slice(2));
      else items = items.concat(list);
    });
    if (!items.length) return '';
    return '<div class="eott-country-eatery-strip">' +
      '<strong>' + esc(lbl.nearbyTitle) + '</strong>' +
      '<div class="eott-country-eatery-pills">' +
      items.map(function (e) {
        var href = e.officialUrl || e.mapUrl || '#';
        return '<a class="eott-link-pill" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">🍽️ ' + esc(e.name) + ' ↗</a>';
      }).join('') +
      '</div></div>';
  }

  function spotMedia(spotId) {
    var M = root.EUROPE_OTT_SPOT_MEDIA;
    return (M && M.spots && M.spots[spotId]) || null;
  }

  function figureHtml(spot, lang) {
    if (!spot || !spot.image) return '';
    var lbl = mediaLabels(lang);
    var altText = (spot.alt && (spot.alt[lang] || spot.alt.ko)) || '';
    var credit = spot.credit;
    var creditLine = '';
    if (credit) {
      var info = esc(credit.artist) + ' · ' + esc(credit.license);
      creditLine = '<figcaption class="eott-spot-credit">' + esc(lbl.photoSource) + ': ' +
        (credit.url ? '<a href="' + esc(credit.url) + '" target="_blank" rel="noopener noreferrer">' + info + ' ↗</a>' : info) +
        '</figcaption>';
    }
    return '<figure class="eott-spot-figure">' +
      '<img src="' + esc(spot.image) + '" alt="' + esc(altText) + '" loading="lazy" decoding="async">' +
      creditLine +
      '</figure>';
  }

  function linksHtml(spot, lang) {
    if (!spot) return '';
    var lbl = mediaLabels(lang);
    var pills = [];
    if (spot.mapUrl) {
      pills.push('<a class="eott-link-pill map" href="' + esc(spot.mapUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(lbl.map) + ' ↗</a>');
    }
    (spot.links || []).forEach(function (lk) {
      var label = (lk.label && (lk.label[lang] || lk.label.ko)) || 'Link';
      pills.push('<a class="eott-link-pill" href="' + esc(lk.url) + '" target="_blank" rel="noopener noreferrer">🔗 ' + esc(label) + ' ↗</a>');
    });
    return pills.length ? '<div class="eott-links-row">' + pills.join('') + '</div>' : '';
  }

  function spotGalleryHtml(spotIds, lang, compact) {
    var M = root.EUROPE_OTT_SPOT_MEDIA;
    if (!M || !Array.isArray(spotIds) || !spotIds.length) return '';
    var cards = spotIds.map(function (id) {
      var spot = spotMedia(id);
      if (!spot) return '';
      var title = (spot.alt && (spot.alt[lang] || spot.alt.ko)) || id;
      return '<article class="eott-spot-card">' +
        figureHtml(spot, lang) +
        '<div class="eott-spot-body">' +
          '<h6 class="eott-spot-title">' + esc(title) + '</h6>' +
          linksHtml(spot, lang) +
        '</div>' +
      '</article>';
    }).filter(Boolean).join('');
    return cards ? '<div class="eott-spot-grid' + (compact ? ' compact-3' : '') + '">' + cards + '</div>' : '';
  }

  function tableHtml(headers, rows) {
    return '<div class="eott-table-wrap"><table class="eott-table"><thead><tr>' +
      headers.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
      '</tr></thead><tbody>' +
      rows.map(function (row) {
        return '<tr>' + row.map(function (cell, idx) {
          return '<td>' + (idx === 0 ? '<strong>' + esc(cell) + '</strong>' : esc(cell)) + '</td>';
        }).join('') + '</tr>';
      }).join('') +
      '</tbody></table></div>';
  }

  function renderDramaCards(drama, lang) {
    var M = root.EUROPE_OTT_SPOT_MEDIA;
    var lbl = mediaLabels(lang);
    var ids = (M && M.dramaSpotIds && M.dramaSpotIds[drama.id]) || [];
    return '<div class="eott-spot-grid">' +
      drama.rows.map(function (row, idx) {
        var spot = spotMedia(ids[idx]);
        return '<article class="eott-spot-card">' +
          figureHtml(spot, lang) +
          '<div class="eott-spot-body">' +
            '<h6 class="eott-spot-title">' + esc(row[0]) + '</h6>' +
            '<div class="eott-ba-stack">' +
              '<div class="eott-ba-row before"><span class="eott-ba-tag">' + esc(lbl.before) + '</span>' + esc(row[1]) + '</div>' +
              '<div class="eott-ba-row after"><span class="eott-ba-tag">' + esc(lbl.after) + '</span>' + esc(row[2]) + '</div>' +
            '</div>' +
            linksHtml(spot, lang) +
          '</div>' +
        '</article>';
      }).join('') +
      '</div>';
  }

  function renderItalyRouteCards(routes, lang) {
    var M = root.EUROPE_OTT_SPOT_MEDIA;
    var ids = (M && M.italyRouteSpotIds) || [];
    return '<div class="eott-card-grid">' +
      routes.map(function (r, idx) {
        var spot = spotMedia(ids[idx]);
        if (spot) {
          return '<article class="eott-card has-photo">' +
            figureHtml(spot, lang) +
            '<div class="eott-card-inner">' +
              '<span class="eott-card-badge">' + esc(r.region) + '</span>' +
              '<h6 class="eott-card-title">' + esc(r.title) + '</h6>' +
              '<p>' + esc(r.desc) + '</p>' +
              linksHtml(spot, lang) +
            '</div>' +
          '</article>';
        }
        return '<article class="eott-card">' +
          '<span class="eott-card-badge">' + esc(r.region) + '</span>' +
          '<h6 class="eott-card-title">' + esc(r.title) + '</h6>' +
          '<p>' + esc(r.desc) + '</p></article>';
      }).join('') +
      '</div>';
  }

  function renderTabPanel(tabKey, lang) {
    var D = root.EUROPE_OTT_TOURISM_DATA;
    if (!D) return '';
    var ui = D.ui[lang] || D.ui.ko;
    var lbl = mediaLabels(lang);

    if (tabKey === 'beforeAfter') {
      var ba = D.beforeAfter[lang] || D.beforeAfter.ko;
      var dramas = ba.dramas.filter(function (d) {
        return activeDramaFilter === 'all' || d.id === activeDramaFilter;
      });
      var filterBar = '<div class="eott-subfilters" role="group" aria-label="Drama filter">' +
        '<button type="button" class="eott-subchip" data-eott-drama="all" aria-pressed="' + (activeDramaFilter === 'all' ? 'true' : 'false') + '">' + esc(ui.allFilter) + '</button>' +
        ba.dramas.map(function (d) {
          return '<button type="button" class="eott-subchip" data-eott-drama="' + esc(d.id) + '" aria-pressed="' + (activeDramaFilter === d.id ? 'true' : 'false') + '">' + esc(d.chip) + '</button>';
        }).join('') +
        '</div>';

      return '<h4>' + esc(ba.heading) + '</h4>' +
        '<p class="eott-lead">' + esc(ba.lead) + '</p>' +
        filterBar +
        dramas.map(function (d) {
          return '<section class="eott-drama-block" data-drama-id="' + esc(d.id) + '">' +
            '<h5>' + esc(d.title) + '</h5>' +
            '<p class="eott-drama-intro">' + esc(d.intro) + '</p>' +
            renderDramaCards(d, lang) +
            nearbyEateriesHtml(d.id, lang) +
            '</section>';
        }).join('') +
        '<div class="eott-callout"><strong>' + esc(ba.takeawayTitle) + '</strong>' + esc(ba.takeaway) + '</div>';
    }

    if (tabKey === 'italy') {
      var it = D.italy[lang] || D.italy.ko;
      return '<h4>' + esc(it.heading) + '</h4>' +
        '<p class="eott-lead">' + esc(it.lead) + '</p>' +
        '<h5>' + esc(it.routesTitle) + '</h5>' +
        renderItalyRouteCards(it.routes, lang) +
        nearbyEateriesHtml('isatong', lang) +
        '<div class="eott-callout"><strong>' + esc(it.dmoTitle) + '</strong>' + esc(it.dmoDesc) + '</div>';
    }

    if (tabKey === 'finland') {
      var fi = D.finland[lang] || D.finland.ko;
      return '<h4>' + esc(fi.heading) + '</h4>' +
        '<h5>' + esc(fi.timelineTitle) + '</h5>' +
        '<ul class="eott-list">' +
        fi.timeline.map(function (t) {
          return '<li><strong>' + esc(t.label) + ':</strong> ' + esc(t.value) + '</li>';
        }).join('') +
        '</ul>' +
        '<h5>' + esc(fi.statsTitle) + '</h5>' +
        '<div class="eott-kpi-grid">' +
        fi.stats.map(function (s) {
          return '<div class="eott-kpi"><div class="eott-kpi-label">' + esc(s.kpi) + '</div>' +
            '<div class="eott-kpi-val">' + esc(s.val) + '</div>' +
            '<p class="eott-kpi-note">' + esc(s.note) + '</p></div>';
        }).join('') +
        '</div>' +
        '<h5>' + esc(fi.spotsTitle) + '</h5>' +
        '<ul class="eott-list">' +
        fi.spots.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') +
        '</ul>' +
        '<h5>' + esc(lbl.galleryTitle) + '</h5>' +
        spotGalleryHtml(['finland-cafe-engel', 'finland-messenius', 'finland-bar-chaplin'], lang, true) +
        nearbyEateriesHtml('snowstorm', lang);
    }

    if (tabKey === 'germany') {
      var de = D.germany[lang] || D.germany.ko;
      return '<h4>' + esc(de.heading) + '</h4>' +
        '<div class="eott-verdict">' + esc(de.verdict) + '</div>' +
        tableHtml(de.tableHeaders, de.rows) +
        '<h5>' + esc(lbl.galleryTitle) + '</h5>' +
        spotGalleryHtml(['germany-sanssouci', 'germany-frankfurt', 'germany-berlin-qot', 'germany-spree', 'germany-berlin-dom', 'czech-prague'], lang, true) +
        nearbyEateriesHtml(['qot', 'sunshower'], lang) +
        '<h5>' + esc(de.impactTitle) + '</h5>' +
        '<ul class="eott-list">' +
        de.impacts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') +
        '</ul>';
    }

    if (tabKey === 'economics') {
      var ec = D.economics[lang] || D.economics.ko;
      return '<h4>' + esc(ec.heading) + '</h4>' +
        '<h5>' + esc(ec.threeDramasTitle) + '</h5>' +
        tableHtml(ec.threeDramasHeaders, ec.threeDramasRows) +
        '<h5>' + esc(ec.starsTitle) + '</h5>' +
        tableHtml(ec.starsHeaders, ec.starsRows) +
        '<h5>' + esc(ec.channelsTitle) + '</h5>' +
        '<div class="eott-card-grid">' +
        ec.channels.map(function (c) {
          return '<article class="eott-card"><h6 class="eott-card-title">' + esc(c.title) + '</h6><p>' + esc(c.desc) + '</p></article>';
        }).join('') +
        '</div>' +
        '<h5>' + esc(ec.dmoTitle) + '</h5>' +
        '<p class="eott-lead">' + esc(ec.dmoIntro) + '</p>' +
        tableHtml(ec.dmoHeaders, ec.dmoRows);
    }

    var vi = D.visa[lang] || D.visa.ko;
    return '<h4>' + esc(vi.heading) + '</h4>' +
      '<div class="eott-verdict"><strong>' + esc(vi.verdictBadge) + '</strong>' + esc(vi.verdictDesc) + '</div>' +
      '<h5>' + esc(vi.tableTitle) + '</h5>' +
      tableHtml(vi.headers, vi.rows);
  }

  function renderPanelNav(lang) {
    var D = root.EUROPE_OTT_TOURISM_DATA;
    var ui = D.ui[lang] || D.ui.ko;
    var idx = TAB_KEYS.indexOf(activeTab);
    var prev = idx > 0 ? ui.tocItems[idx - 1] : null;
    var next = idx >= 0 && idx < ui.tocItems.length - 1 ? ui.tocItems[idx + 1] : null;
    return '<div class="eott-panel-nav">' +
      (prev ? '<button type="button" class="eott-nav-btn" data-eott-tab="' + esc(prev.key) + '">◀ ' + esc(prev.num + '. ' + prev.title) + '</button>' : '<span></span>') +
      (next ? '<button type="button" class="eott-nav-btn" data-eott-tab="' + esc(next.key) + '">' + esc(next.num + '. ' + next.title) + ' ▶</button>' : '<span></span>') +
      '</div>';
  }

  function renderMainGuide(langValue) {
    var D = root.EUROPE_OTT_TOURISM_DATA;
    if (!D) return false;
    var lang = getLang(langValue);
    var ui = D.ui[lang] || D.ui.ko;
    var summary = D.summary[lang] || D.summary.ko;
    var asOf = D.meta.asOf[lang] || D.meta.asOf.ko;

    var mount = document.getElementById('europe-ott-tourism-guide');
    if (!mount) {
      var cathedral = document.getElementById('europe-cathedral-history-guide');
      if (!cathedral || !cathedral.parentNode) return false;
      mount = document.createElement('section');
      mount.id = 'europe-ott-tourism-guide';
      mount.className = 'eott-shell';
      mount.setAttribute('aria-live', 'polite');
      cathedral.insertAdjacentElement('afterend', mount);
    }

    mount.setAttribute('lang', lang);
    mount.innerHTML =
      '<div class="eott-header">' +
        '<p class="eott-kicker">' + esc(ui.kicker) + '</p>' +
        '<h3>' + esc(ui.title) + '</h3>' +
        '<p class="eott-intro">' + esc(ui.intro) + '</p>' +
        '<span class="eott-asof">' + esc(asOf) + '</span>' +
      '</div>' +
      '<nav class="eott-toc-box" aria-label="' + esc(ui.tocTitle) + '">' +
        '<div class="eott-toc-title">' + esc(ui.tocTitle) + '</div>' +
        '<div class="eott-toc-grid" role="tablist">' +
        ui.tocItems.map(function (item) {
          var selected = activeTab === item.key;
          return '<button type="button" class="eott-toc-item" role="tab" data-eott-tab="' + esc(item.key) + '" aria-selected="' + (selected ? 'true' : 'false') + '">' +
            '<span class="eott-toc-num">' + esc(item.num) + '</span>' +
            '<span class="eott-toc-text">' +
              '<span class="eott-toc-badge">' + esc(item.badge) + '</span>' +
              '<span class="eott-toc-name">' + esc(item.title) + '</span>' +
              '<span class="eott-toc-sub">' + esc(item.sub) + '</span>' +
            '</span>' +
          '</button>';
        }).join('') +
        '</div>' +
      '</nav>' +
      '<div class="eott-panel" id="eottActivePanel" role="tabpanel">' +
        renderTabPanel(activeTab, lang) +
        renderPanelNav(lang) +
      '</div>' +
      '<div class="eott-summary-box"><h5>' + esc(ui.summaryTitle) + '</h5><ul>' +
      summary.map(function (line) { return '<li>' + esc(line) + '</li>'; }).join('') +
      '</ul></div>';

    Array.prototype.slice.call(mount.querySelectorAll('[data-eott-tab]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextTab = btn.getAttribute('data-eott-tab') || 'beforeAfter';
        activeTab = nextTab;
        if (nextTab === 'beforeAfter') activeDramaFilter = 'all';
        renderMainGuide(getLang());
        var panel = document.getElementById('eottActivePanel');
        if (panel && btn.classList.contains('eott-nav-btn')) {
          panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    Array.prototype.slice.call(mount.querySelectorAll('[data-eott-drama]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeDramaFilter = btn.getAttribute('data-eott-drama') || 'all';
        renderMainGuide(getLang());
      });
    });
    return true;
  }

  function renderItalyPanel(langValue) {
    var D = root.EUROPE_OTT_TOURISM_DATA;
    if (!D) return false;
    var lang = getLang(langValue);
    var ui = D.ui[lang] || D.ui.ko;
    var it = D.italy[lang] || D.italy.ko;
    var asOf = D.meta.asOf[lang] || D.meta.asOf.ko;

    var panel = document.getElementById('italy-ott-setjetting-panel');
    if (!panel) {
      var anchor = document.getElementById('tuscany-field-guides') || document.getElementById('italyCityContentContainer');
      if (!anchor || !anchor.parentNode) return false;
      panel = document.createElement('section');
      panel.id = 'italy-ott-setjetting-panel';
      panel.className = 'eott-italy-panel';
      anchor.insertAdjacentElement('afterend', panel);
    }

    panel.setAttribute('lang', lang);
    panel.innerHTML =
      '<span class="eott-italy-panel-badge">' + esc(ui.italyPanelBadge) + '</span>' +
      '<h3>' + esc(it.heading) + '</h3>' +
      '<p class="eott-lead">' + esc(it.lead) + '</p>' +
      renderItalyRouteCards(it.routes, lang) +
      nearbyEateriesHtml('isatong', lang) +
      '<div class="eott-callout"><strong>' + esc(it.dmoTitle) + '</strong>' + esc(it.dmoDesc) + '</div>' +
      '<p style="margin:10px 0 0;font-size:0.78rem;color:#665e53;">' + esc(asOf) + '</p>' +
      '<div class="eott-btn-row">' +
        '<button type="button" class="eott-jump-btn" data-eott-open="beforeAfter" data-eott-drama-open="isatong">' + esc(ui.openBeforeAfter) + '</button>' +
        '<button type="button" class="eott-jump-btn secondary" data-eott-open="italy">' + esc(ui.openFullGuide) + '</button>' +
      '</div>';

    Array.prototype.slice.call(panel.querySelectorAll('[data-eott-open]')).forEach(function (jumpBtn) {
      jumpBtn.addEventListener('click', function () {
        openEuropeOttTourismGuide(jumpBtn.getAttribute('data-eott-open'), jumpBtn.getAttribute('data-eott-drama-open') || 'all');
      });
    });
    return true;
  }

  function countryThumbStripHtml(countryId, lang) {
    var M = root.EUROPE_OTT_SPOT_MEDIA;
    var ids = (M && M.countrySpotIds && M.countrySpotIds[countryId]) || [];
    if (!ids.length) return '';
    return '<div class="eott-thumb-strip">' +
      ids.map(function (id) {
        var spot = spotMedia(id);
        if (!spot) return '';
        var alt = (spot.alt && (spot.alt[lang] || spot.alt.ko)) || id;
        var href = spot.mapUrl || (spot.links && spot.links[0] && spot.links[0].url) || '#';
        return '<a class="eott-thumb-item" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' +
          '<img src="' + esc(spot.image) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">' +
          '<span class="eott-thumb-cap">📍 ' + esc(alt) + ' ↗</span>' +
        '</a>';
      }).filter(Boolean).join('') +
      '</div>';
  }

  function injectCountryCards(langValue) {
    var D = root.EUROPE_OTT_TOURISM_DATA;
    if (!D || !D.countryCards) return;
    var lang = getLang(langValue);
    var ui = D.ui[lang] || D.ui.ko;
    var results = document.getElementById('ecgResults');
    if (!results) return;

    Object.keys(D.countryCards).forEach(function (countryId) {
      var details = results.querySelector('[data-country="' + countryId + '"]');
      if (!details) return;
      var body = details.querySelector('.ecg-country-body');
      if (!body) return;
      var existing = body.querySelector('.eott-country-card');
      if (existing) existing.remove();
      var spec = D.countryCards[countryId];
      var copy = spec[lang] || spec.ko;
      var card = document.createElement('article');
      card.className = 'eott-country-card';
      card.innerHTML =
        '<span class="eott-country-badge">' + esc(ui.countryCardBadge) + '</span>' +
        '<h4>' + esc(copy.title) + '</h4>' +
        '<p>' + esc(copy.body) + '</p>' +
        countryThumbStripHtml(countryId, lang) +
        countryNearbyStripHtml(countryId, lang) +
        '<button type="button" class="eott-jump-btn" data-eott-open="' + esc(spec.tabKey) + '" data-eott-drama-open="' + esc(spec.dramaFilter || 'all') + '">' + esc(ui.openFullGuide) + '</button>';
      card.querySelector('[data-eott-open]').addEventListener('click', function () {
        openEuropeOttTourismGuide(spec.tabKey, spec.dramaFilter || 'all');
      });
      body.appendChild(card);
    });
  }

  function injectHomeShortcut(langValue) {
    var D = root.EUROPE_OTT_TOURISM_DATA;
    if (!D) return;
    var lang = getLang(langValue);
    var ui = D.ui[lang] || D.ui.ko;
    var row = document.querySelector('#homeEuropeGuideShortcutsMount .egh-group:nth-of-type(2) .egh-chip-row');
    if (!row) return;
    var btn = row.querySelector('[data-eott-home-shortcut]');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'egh-chip egh-chip-region';
      btn.setAttribute('data-eott-home-shortcut', 'true');
      btn.addEventListener('click', function () {
        openEuropeOttTourismGuide('beforeAfter', 'all');
      });
      row.appendChild(btn);
    }
    btn.textContent = ui.shortcutLabel;
  }

  function openEuropeOttTourismGuide(tabKey, dramaFilter) {
    if (TAB_KEYS.indexOf(tabKey) >= 0) activeTab = tabKey;
    activeDramaFilter = dramaFilter || 'all';
    renderMainGuide(getLang());
    if (typeof root.switchGuidebookChapter === 'function') root.switchGuidebookChapter('chapter-guide', false);
    if (typeof root.goToBookPage === 'function') root.goToBookPage('chapter-guide', 3, false);
    window.setTimeout(function () {
      var target = document.getElementById('europe-ott-tourism-guide');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 160);
  }

  function renderAll(langValue) {
    var lang = getLang(langValue);
    renderMainGuide(lang);
    renderItalyPanel(lang);
    injectCountryCards(lang);
    injectHomeShortcut(lang);
    return true;
  }

  function buildChatResponse(query, langValue) {
    var D = root.EUROPE_OTT_TOURISM_DATA;
    if (!D) return null;
    var q = String(query || '').toLowerCase();
    var isOttQuery = /(에밀리.*파리|에스트라파드|불랑제리\s*모데른|테라\s*네라|발루아\s*광장|bistrot l'?estrapade|merci j[eé]r[oô]me|le bel ordinaire|bistrot valois|papei|osteria a priori|grappolo blu|alma civita|drachenhaus|apfelwein wagner|burgermeister|markthalle neun|savotta|cafe regatta|caf[eé] regatta|levain|st\.? george bakery|house of small wonder|chipps|420 restaurant|onesip|pauseteria|emily in paris|estrapade|boulangerie moderne|terra nera|place de valois|艾米丽在巴黎|エミリー、?パリ|이사통|이 사랑 통역|재폭설시분|카페\s*엥겔|cafe engel|메세니우스|messenius|바\s*채플린|bar chaplin|무가체대|쉬츠|오늘은 태양비|오늘은 여우비|태양비|정위|눈물의 여왕|오버바움|oberbaum|l'?osteria potsdam|amrit|hotel de dome|hotel de rome|meral imbiss|조금맥|양초월|셋제팅|set[- ]?jetting|can this love be translated|snowstorm of love|queen of tears|today'?s sunshower|zhao jinmai|yang chaoyue|이젤발트|보르고 스토멘나노|시비타 디 반뇨레쪼|페루자|몬탈치노|워홀.*중국|중국.*워홀|유럽.*넷플릭스|넷플릭스.*유럽|오프콤|ofcom|33\.3%|爱情怎么翻译|在暴雪时分|无可替代|今天是太阳雨|眼泪女王|赵今麦|杨超越|打工度假.*欧洲|欧洲.*打工度假|この恋、?通訳|涙の女王|今日はお天気雨|ワーホリ.*中国|中国.*ワーホリ)/i.test(q);
    if (!isOttQuery) return null;

    var lang = getLang(langValue);
    var ui = D.ui[lang] || D.ui.ko;
    var tabKey = 'beforeAfter';
    var dramaFilter = 'all';
    var bodyHtml = '';

    if (/(워홀|working holiday|whv|체류|유학생|블루카드|blue card|打工度假|留学生|ワーホリ)/i.test(q)) {
      tabKey = 'visa';
      var vi = D.visa[lang] || D.visa.ko;
      bodyHtml = '<strong>' + esc(vi.verdictBadge) + '</strong><p>' + esc(vi.verdictDesc) + '</p><ul>' +
        vi.rows.map(function (r) { return '<li><b>' + esc(r[0]) + ' · ' + esc(r[1]) + '</b>: ' + esc(r[2]) + '</li>'; }).join('') + '</ul>';
    } else if (/(에밀리|에스트라파드|불랑제리|테라 네라|발루아|emily|estrapade|boulangerie moderne|terra nera|valois|艾米丽|エミリー)/i.test(q)) {
      tabKey = 'beforeAfter';
      dramaFilter = 'emily';
      var emily = (D.beforeAfter[lang] || D.beforeAfter.ko).dramas[0];
      bodyHtml = '<p><strong>' + esc(emily.title) + '</strong></p><p>' + esc(emily.intro) + '</p><ul>' +
        emily.rows.map(function (r) { return '<li><b>' + esc(r[0].replace(/\n/g, ' ')) + '</b>: ' + esc(r[2]) + '</li>'; }).join('') + '</ul>';
    } else if (/(카페\s*엥겔|cafe engel|메세니우스|messenius|바\s*채플린|bar chaplin)/i.test(q)) {
      tabKey = 'beforeAfter';
      dramaFilter = 'snowstorm';
      var snow = (D.beforeAfter[lang] || D.beforeAfter.ko).dramas[3];
      bodyHtml = '<p><strong>' + esc(snow.title) + '</strong></p><ul>' +
        snow.rows.map(function (r) { return '<li><b>' + esc(r[0].replace(/\n/g, ' ')) + '</b>: ' + esc(r[2]) + '</li>'; }).join('') + '</ul>';
    } else if (/(눈물의 여왕|오늘은 태양비|태양비|양초월|베를린|포츠담|상수시|샤리테|슈프레|오버바움|amrit|osteria|meral|hotel de rome|프라하|queen of tears|sunshower|yang chaoyue|眼泪女王|今天是太阳雨|杨超越|涙の女王|今日はお天気雨)/i.test(q)) {
      tabKey = 'germany';
      var de = D.germany[lang] || D.germany.ko;
      bodyHtml = '<p><strong>' + esc(de.verdict) + '</strong></p><ul>' +
        de.impacts.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
    } else if (/(재폭설시분|헬싱키|핀란드|오디|snowstorm of love|helsinki|finland|在暴雪时分|赫尔辛基|ヘルシンキ)/i.test(q)) {
      tabKey = 'finland';
      var fi = D.finland[lang] || D.finland.ko;
      bodyHtml = '<ul>' + fi.timeline.map(function (t) { return '<li><b>' + esc(t.label) + '</b>: ' + esc(t.value) + '</li>'; }).join('') + '</ul>' +
        '<p>' + fi.stats.map(function (s) { return '<b>' + esc(s.kpi) + '</b>: ' + esc(s.val); }).join(' · ') + '</p>';
    } else if (/(이사통|이 사랑 통역|시에나|페루자|몬탈치노|시비타|can this love|siena|perugia|montalcino|civita|爱情怎么翻译|锡耶纳|佩鲁贾|この恋、?通訳)/i.test(q)) {
      tabKey = 'italy';
      var it = D.italy[lang] || D.italy.ko;
      bodyHtml = '<p>' + esc(it.lead) + '</p><ul>' +
        it.routes.map(function (r) { return '<li><b>' + esc(r.title) + '</b>: ' + esc(r.desc) + '</li>'; }).join('') + '</ul>';
    } else {
      tabKey = 'economics';
      var sum = D.summary[lang] || D.summary.ko;
      bodyHtml = '<ul>' + sum.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>';
    }

    return '<div class="eott-chat-answer" style="background:#f5fbf8;border:1px solid #c9dfd4;border-radius:14px;padding:12px 14px;line-height:1.62;">' +
      '<strong style="color:#1b4332;">' + esc(ui.title) + '</strong>' +
      bodyHtml +
      '<button type="button" onclick="window.openEuropeOttTourismGuide(\'' + tabKey + '\',\'' + dramaFilter + '\')" style="margin-top:8px;padding:7px 12px;border-radius:8px;border:none;background:#1b4332;color:#fff;font-weight:700;cursor:pointer;">' + esc(ui.openFullGuide) + '</button>' +
      '</div>';
  }

  function hookCountryDirectory() {
    if (typeof root.renderEuropeCountryNightlifeGuide === 'function' && !root.renderEuropeCountryNightlifeGuide.__eottWrapped) {
      var origRender = root.renderEuropeCountryNightlifeGuide;
      var wrapped = function (langValue) {
        var res = origRender.apply(this, arguments);
        injectCountryCards(langValue);
        injectHomeShortcut(langValue);
        return res;
      };
      wrapped.__eottWrapped = true;
      root.renderEuropeCountryNightlifeGuide = wrapped;
    }

    var results = document.getElementById('ecgResults');
    if (results && !results.__eottObserved) {
      results.__eottObserved = true;
      var obs = new MutationObserver(function () {
        var D = root.EUROPE_OTT_TOURISM_DATA;
        if (!D || !D.countryCards) return;
        var needsInject = Object.keys(D.countryCards).some(function (id) {
          var el = results.querySelector('[data-country="' + id + '"] .ecg-country-body');
          return el && !el.querySelector('.eott-country-card');
        });
        if (needsInject) {
          injectCountryCards(getLang());
        }
      });
      obs.observe(results, { childList: true });
    }
  }

  function init() {
    hookCountryDirectory();
    renderAll(getLang());
    var langObs = new MutationObserver(function () {
      renderAll(getLang());
    });
    langObs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  root.renderEuropeOttTourismGuide = renderAll;
  root.openEuropeOttTourismGuide = openEuropeOttTourismGuide;
  root.buildEuropeOttTourismChatResponse = buildChatResponse;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
