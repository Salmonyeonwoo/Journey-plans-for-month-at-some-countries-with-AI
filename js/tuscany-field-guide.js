/* Siena & Pisa field-guide supplement with original user photos. */
(function () {
  'use strict';

  var LANGS = ['ko', 'en', 'zh', 'ja'];
  var COPY = {
    ko: {
      jump: '🧭 토스카나·시에나·피사 가이드 보기',
      title: '토스카나 · 시에나 · 피사 현장 가이드',
      intro: '첨부된 두 원문은 내용 그대로 보존하고 한국어·영어·중국어·일본어로 제공합니다. 원문 표에서 확인된 시에나 사진 2장은 해당 장소와 연결하고, 나머지 8장은 토스카나에서 찍은 사진으로 확인되어 세부 장소를 특정하지 않는 토스카나 사진 섹션에 모았습니다.',
      siena: '🐎 시에나', pisa: '🗼 피사', tuscanyPhotos: '🌿 토스카나 사진',
      sienaMatchedTitle: '원문 사진 표와 연결된 시에나 사진',
      sienaMatchedIntro: '시에나 원문 표의 Palazzo Pubblico·Torre del Mangia 행에 적힌 1000345410 · 411과 첨부된 1000345410.jpg · 1000345411.jpg를 연결했습니다.',
      palazzoCaption: '푸블리코 궁전과 만자 탑',
      tuscanyPhotosTitle: '토스카나에서 찍은 사진',
      tuscanyPhotosIntro: '아래 8장은 토스카나에서 찍은 사진입니다. 시에나 원문에서 특정된 2장을 제외한 사진이며, 정확한 도시나 명소는 확인되지 않아 개별 장소와 연결하지 않았습니다.',
      tuscanyCaption: '토스카나에서 촬영 · 세부 장소 미확인',
      fileLabel: '첨부 파일',
      sectionLabel: '토스카나·시에나·피사 현장 안내',
      languageNote: '표시 언어는 플래너의 언어 선택을 따릅니다.'
    },
    en: {
      jump: '🧭 Open the Tuscany · Siena · Pisa guide',
      title: 'Tuscany · Siena · Pisa field guide',
      intro: 'The two supplied source documents are preserved as provided and shown in Korean, English, Chinese, and Japanese. The two Siena photos identified in the source table are paired with that location. The other eight photos are confirmed to have been taken in Tuscany, so they are grouped in a general Tuscany gallery without assigning a specific city or landmark.',
      siena: '🐎 Siena', pisa: '🗼 Pisa', tuscanyPhotos: '🌿 Tuscany photos',
      sienaMatchedTitle: 'Siena photos matched to the source table',
      sienaMatchedIntro: 'The Siena source table lists 1000345410 · 411 for the Palazzo Pubblico and Torre del Mangia row; the matching attachments are 1000345410.jpg and 1000345411.jpg.',
      palazzoCaption: 'Palazzo Pubblico and Torre del Mangia',
      tuscanyPhotosTitle: 'Photos taken in Tuscany',
      tuscanyPhotosIntro: 'These eight photos were taken in Tuscany. They are the photos other than the two identified in the Siena source; because the exact city or landmark is not confirmed, they are not linked to individual places.',
      tuscanyCaption: 'Taken in Tuscany · exact place not confirmed',
      fileLabel: 'Attachment',
      sectionLabel: 'Tuscany, Siena, and Pisa field notes',
      languageNote: 'The guide follows the planner’s language selection.'
    },
    zh: {
      jump: '🧭 查看托斯卡纳·锡耶纳·比萨指南',
      title: '托斯卡纳 · 锡耶纳 · 比萨现场指南',
      intro: '两份原始文档的内容均按原样保留，并提供韩语、英语、中文和日语版本。原文照片表中确认的2张锡耶纳照片放在对应地点旁；另外8张已确认是在托斯卡纳拍摄，因此集中放在托斯卡纳通用照片区，不推测具体城市或景点。',
      siena: '🐎 锡耶纳', pisa: '🗼 比萨', tuscanyPhotos: '🌿 托斯卡纳照片',
      sienaMatchedTitle: '与锡耶纳原文照片表对应的照片',
      sienaMatchedIntro: '锡耶纳原文照片表在公共宫与曼吉亚塔一行列出 1000345410 · 411；本次附件中对应的是 1000345410.jpg 和 1000345411.jpg。',
      palazzoCaption: '公共宫与曼吉亚塔',
      tuscanyPhotosTitle: '在托斯卡纳拍摄的照片',
      tuscanyPhotosIntro: '以下8张照片是在托斯卡纳拍摄的。它们是锡耶纳原文中已确定的2张照片以外的照片；由于具体城市或景点尚未确认，因此未与某个具体地点关联。',
      tuscanyCaption: '托斯卡纳拍摄 · 具体地点未确认',
      fileLabel: '附件',
      sectionLabel: '托斯卡纳、锡耶纳与比萨现场指南',
      languageNote: '指南显示语言与规划器的语言选择一致。'
    },
    ja: {
      jump: '🧭 トスカーナ・シエナ・ピサガイドを見る',
      title: 'トスカーナ · シエナ · ピサ現地ガイド',
      intro: '添付された2つの原文はそのまま保ち、韓国語・英語・中国語・日本語で表示します。原文の写真表で特定できたシエナの写真2枚は該当場所に配置し、残りの8枚はトスカーナで撮影された写真として確認されたため、具体的な都市や名所を推測せず、トスカーナの共通写真セクションにまとめました。',
      siena: '🐎 シエナ', pisa: '🗼 ピサ', tuscanyPhotos: '🌿 トスカーナの写真',
      sienaMatchedTitle: 'シエナ原文の写真表に対応する写真',
      sienaMatchedIntro: 'シエナ原文の写真表では、プッブリコ宮殿・マンジャの塔の行に 1000345410 · 411 とあります。今回の添付では 1000345410.jpg と 1000345411.jpg が該当します。',
      palazzoCaption: 'プッブリコ宮殿とマンジャの塔',
      tuscanyPhotosTitle: 'トスカーナで撮影された写真',
      tuscanyPhotosIntro: '以下の8枚はトスカーナで撮影された写真です。シエナの原文で特定された2枚以外の写真で、具体的な都市や名所は確認できていないため、個別の場所には割り当てていません。',
      tuscanyCaption: 'トスカーナで撮影 · 詳細な場所は未確認',
      fileLabel: '添付ファイル',
      sectionLabel: 'トスカーナ・シエナ・ピサ現地案内',
      languageNote: 'ガイドはプランナーの言語選択に合わせて表示されます。'
    }
  };

  var PHOTO_FILES = {
    tuscanyGeneral: ['1000345399', '1000345400', '1000345436', '1000345443', '1000345465', '1000345523', '1000345524', '1000345564']
  };
  var activeGuide = 'siena';
  var mounted = false;

  function getLanguage() {
    var lang = window.currentLang || document.documentElement.lang || 'ko';
    return LANGS.indexOf(lang) >= 0 ? lang : 'ko';
  }

  function photoFigure(id, caption, alt, lang) {
    var figure = document.createElement('figure');
    figure.className = 'tfg-photo-card';
    var image = document.createElement('img');
    image.src = 'img/tuscany-field-guide/' + id + '.webp';
    image.alt = alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    figure.appendChild(image);
    var figcaption = document.createElement('figcaption');
    var strong = document.createElement('strong');
    strong.textContent = caption;
    figcaption.appendChild(strong);
    var file = document.createElement('span');
    file.className = 'tfg-photo-file';
    file.textContent = COPY[lang].fileLabel + ': ' + id + (id === '1000345410' || id === '1000345411' || id === '1000345443' || id === '1000345465' ? '.jpg' : (id === '1000345399' || id === '1000345400' || id === '1000345436' || id === '1000345523' || id === '1000345524' || id === '1000345564' ? '.heic' : ''));
    figcaption.appendChild(file);
    figure.appendChild(figcaption);
    return figure;
  }

  function photoGroup(lang, title, intro, photos, extraClass) {
    var group = document.createElement('section');
    group.className = 'tfg-photos' + (extraClass ? ' ' + extraClass : '');
    var heading = document.createElement('h4');
    heading.textContent = title;
    group.appendChild(heading);
    var description = document.createElement('p');
    description.className = 'tfg-photos-intro';
    description.textContent = intro;
    group.appendChild(description);
    var grid = document.createElement('div');
    grid.className = 'tfg-photo-grid';
    photos.forEach(function (photo) {
      grid.appendChild(photoFigure(photo.id, photo.caption, photo.alt, lang));
    });
    group.appendChild(grid);
    return group;
  }

  function wrapTables(article) {
    Array.prototype.slice.call(article.querySelectorAll('table')).forEach(function (table) {
      var wrapper = document.createElement('div');
      wrapper.className = 'tfg-table-wrap';
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });
  }

  function renderPhotos(article, lang, doc) {
    var c = COPY[lang];
    if (doc === 'siena') {
      var matched = photoGroup(lang, c.sienaMatchedTitle, c.sienaMatchedIntro, [
        { id: '1000345410', caption: c.palazzoCaption, alt: c.palazzoCaption },
        { id: '1000345411', caption: c.palazzoCaption, alt: c.palazzoCaption }
      ]);
      var table = article.querySelector('table');
      if (table && table.parentNode) table.parentNode.insertAdjacentElement('afterend', matched);
      else article.appendChild(matched);
    } else if (doc === 'tuscany') {
      var generalPhotos = PHOTO_FILES.tuscanyGeneral.map(function (id) {
        return { id: id, caption: c.tuscanyCaption, alt: c.tuscanyCaption + ' ' + id };
      });
      article.appendChild(photoGroup(lang, c.tuscanyPhotosTitle, c.tuscanyPhotosIntro, generalPhotos, 'tfg-extra-photo-group'));
    }
  }

  function render(lang) {
    if (!mounted) return;
    var c = COPY[lang] || COPY.ko;
    var section = document.getElementById('tuscany-field-guides');
    var jumpButton = document.getElementById('tuscany-field-guide-jump-button');
    if (jumpButton) jumpButton.textContent = c.jump;
    section.setAttribute('aria-label', c.sectionLabel);
    section.innerHTML = '';

    var heading = document.createElement('div');
    heading.className = 'tfg-heading';
    var eyebrow = document.createElement('p');
    eyebrow.className = 'tfg-eyebrow';
    eyebrow.textContent = 'TUSCANY · FIELD NOTES';
    heading.appendChild(eyebrow);
    var title = document.createElement('h3');
    title.textContent = c.title;
    heading.appendChild(title);
    var intro = document.createElement('p');
    intro.textContent = c.intro;
    heading.appendChild(intro);
    section.appendChild(heading);

    var tabs = document.createElement('div');
    tabs.className = 'tfg-tabs';
    tabs.setAttribute('role', 'tablist');
    [
      { key: 'siena', label: c.siena },
      { key: 'pisa', label: c.pisa },
      { key: 'tuscany', label: c.tuscanyPhotos }
    ].forEach(function (tab) {
      var button = document.createElement('button');
      button.className = 'tfg-tab';
      button.type = 'button';
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', activeGuide === tab.key ? 'true' : 'false');
      button.textContent = tab.label;
      button.addEventListener('click', function () {
        activeGuide = tab.key;
        render(getLanguage());
      });
      tabs.appendChild(button);
    });
    section.appendChild(tabs);

    var article = document.createElement('div');
    article.className = 'tfg-article';
    article.setAttribute('role', 'tabpanel');
    var content = window.TUSCANY_FIELD_GUIDE_HTML && window.TUSCANY_FIELD_GUIDE_HTML[lang];
    if (!content || (activeGuide !== 'tuscany' && !content[activeGuide])) content = window.TUSCANY_FIELD_GUIDE_HTML && window.TUSCANY_FIELD_GUIDE_HTML.ko;
    article.innerHTML = activeGuide === 'tuscany' ? '' : (content && content[activeGuide] ? content[activeGuide] : '<p>Guide content is unavailable.</p>');
    wrapTables(article);
    renderPhotos(article, lang, activeGuide);
    section.appendChild(article);
    var langNote = document.createElement('p');
    langNote.className = 'tfg-photos-intro';
    langNote.textContent = c.languageNote;
    section.appendChild(langNote);
  }

  function mount() {
    var cityContent = document.getElementById('italyCityContentContainer');
    var subTabs = document.getElementById('italySubTabBar');
    if (!cityContent || !subTabs) return false;

    if (!document.getElementById('tuscany-field-guide-jump')) {
      var jump = document.createElement('div');
      jump.className = 'tuscany-guide-shortcut';
      jump.id = 'tuscany-field-guide-jump';
      var button = document.createElement('button');
      button.type = 'button';
      button.id = 'tuscany-field-guide-jump-button';
      button.addEventListener('click', function () {
        var section = document.getElementById('tuscany-field-guides');
        if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      jump.appendChild(button);
      subTabs.insertAdjacentElement('afterend', jump);
    }
    if (!document.getElementById('tuscany-field-guides')) {
      var section = document.createElement('section');
      section.id = 'tuscany-field-guides';
      section.className = 'tuscany-field-guides';
      section.setAttribute('aria-live', 'polite');
      cityContent.insertAdjacentElement('afterend', section);
    }
    mounted = true;
    render(getLanguage());
    return true;
  }

  function init() {
    if (mount()) {
      var observer = new MutationObserver(function () { render(getLanguage()); });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
  window.renderTuscanyFieldGuides = render;
})();
