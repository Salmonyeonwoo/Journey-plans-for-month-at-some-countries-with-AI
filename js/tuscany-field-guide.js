/* Siena & Pisa field-guide supplement with original user photos. */
(function () {
  'use strict';

  var LANGS = ['ko', 'en', 'zh', 'ja'];
  var COPY = {
    ko: {
      jump: '🧭 시에나·피사 현장 가이드 보기',
      title: '시에나 · 피사 현장 가이드',
      intro: '첨부된 두 원문을 내용 그대로 보존하고 한국어·영어·중국어·일본어로 제공합니다. 원문 사진 표에서 확인되는 파일은 해당 장소에 두고, 연결 근거가 없는 사진은 추정 배치하지 않았습니다.',
      siena: '🐎 시에나', pisa: '🗼 피사',
      sienaMatchedTitle: '원문 사진 표와 연결된 시에나 사진',
      sienaMatchedIntro: '시에나 원문 표의 Palazzo Pubblico·Torre del Mangia 행에 적힌 1000345410 · 411과 첨부된 1000345410.jpg · 1000345411.jpg를 연결했습니다.',
      palazzoCaption: '푸블리코 궁전과 만자 탑',
      unmatchedTitle: '장소 매칭 미지정 사진',
      unmatchedSiena: '아래 다섯 파일은 제공된 시에나 원문 사진 표에 파일명 또는 개별 장소 설명이 없어 특정 건물에 임의로 연결하지 않았습니다.',
      pisaPhotosTitle: '피사 원문과 함께 첨부된 사진',
      unmatchedPisa: '아래 파일명은 피사 원문에 개별 장소와 연결되어 있지 않아, 사탑·대성당 등 특정 설명에 임의로 붙이지 않았습니다.',
      unassignedCaption: '장소 확인 전 첨부 사진',
      fileLabel: '첨부 파일',
      sectionLabel: '시에나·피사 현장 안내',
      languageNote: '표시 언어는 플래너의 언어 선택을 따릅니다.'
    },
    en: {
      jump: '🧭 Open the Siena & Pisa field guide',
      title: 'Siena · Pisa field guide',
      intro: 'The two supplied source documents are preserved and shown in Korean, English, Chinese, and Japanese. Photos named in the source table are placed with that location; photos without a matching reference are not assigned by guesswork.',
      siena: '🐎 Siena', pisa: '🗼 Pisa',
      sienaMatchedTitle: 'Siena photos matched to the source table',
      sienaMatchedIntro: 'The Siena source table lists 1000345410 · 411 for the Palazzo Pubblico and Torre del Mangia row; the matching attachments are 1000345410.jpg and 1000345411.jpg.',
      palazzoCaption: 'Palazzo Pubblico and Torre del Mangia',
      unmatchedTitle: 'Photos not matched to a specific place',
      unmatchedSiena: 'These five filenames do not appear with an individual place in the supplied Siena photo table, so they have not been assigned to a particular building.',
      pisaPhotosTitle: 'Photos supplied with the Pisa source',
      unmatchedPisa: 'The Pisa source does not link these filenames to individual places, so they have not been attached to a specific Tower or Cathedral description.',
      unassignedCaption: 'Supplied photo · place not confirmed',
      fileLabel: 'Attachment',
      sectionLabel: 'Siena and Pisa field notes',
      languageNote: 'The guide follows the planner’s language selection.'
    },
    zh: {
      jump: '🧭 查看锡耶纳与比萨现场指南',
      title: '锡耶纳 · 比萨现场指南',
      intro: '两份原始文档的内容均予以保留，并提供韩语、英语、中文和日语版本。原文照片表中可对应的照片放在相应地点旁；没有对应依据的照片不会凭猜测分配。',
      siena: '🐎 锡耶纳', pisa: '🗼 比萨',
      sienaMatchedTitle: '与锡耶纳原文照片表对应的照片',
      sienaMatchedIntro: '锡耶纳原文照片表在公共宫与曼吉亚塔一行列出 1000345410 · 411；本次附件中对应的是 1000345410.jpg 和 1000345411.jpg。',
      palazzoCaption: '公共宫与曼吉亚塔',
      unmatchedTitle: '尚未匹配地点的照片',
      unmatchedSiena: '以下五个文件名没有出现在锡耶纳原文照片表的具体地点条目中，因此没有擅自分配给某一栋建筑。',
      pisaPhotosTitle: '随比萨原文一并提供的照片',
      unmatchedPisa: '比萨原文没有将这些文件名对应到具体地点，因此没有擅自附在斜塔或大教堂的特定说明旁。',
      unassignedCaption: '已提供照片 · 地点待确认',
      fileLabel: '附件',
      sectionLabel: '锡耶纳与比萨现场指南',
      languageNote: '指南显示语言与规划器的语言选择一致。'
    },
    ja: {
      jump: '🧭 シエナ・ピサ現地ガイドを見る',
      title: 'シエナ · ピサ現地ガイド',
      intro: '添付された2つの原文をそのまま保ち、韓国語・英語・中国語・日本語で表示します。原文の写真表で対応を確認できる写真は該当場所に置き、根拠のない写真は推測で割り当てていません。',
      siena: '🐎 シエナ', pisa: '🗼 ピサ',
      sienaMatchedTitle: 'シエナ原文の写真表に対応する写真',
      sienaMatchedIntro: 'シエナ原文の写真表では、プッブリコ宮殿・マンジャの塔の行に 1000345410 · 411 とあります。今回の添付では 1000345410.jpg と 1000345411.jpg が該当します。',
      palazzoCaption: 'プッブリコ宮殿とマンジャの塔',
      unmatchedTitle: '場所を特定していない写真',
      unmatchedSiena: '次の5つのファイル名は、提供されたシエナ原文の写真表に個別の場所とともに記載されていないため、特定の建物には割り当てていません。',
      pisaPhotosTitle: 'ピサ原文と一緒に添付された写真',
      unmatchedPisa: 'ピサ原文にはこれらのファイル名と個別の場所との対応がないため、斜塔や大聖堂の特定の説明には割り当てていません。',
      unassignedCaption: '添付写真 · 場所未確認',
      fileLabel: '添付ファイル',
      sectionLabel: 'シエナ・ピサ現地案内',
      languageNote: 'ガイドはプランナーの言語選択に合わせて表示されます。'
    }
  };

  var PHOTO_FILES = {
    sienaUnassigned: ['1000345399', '1000345400', '1000345436', '1000345443', '1000345465'],
    pisaUnassigned: ['1000345523', '1000345524', '1000345564']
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

      var sienaUnknown = PHOTO_FILES.sienaUnassigned.map(function (id) {
        return { id: id, caption: c.unassignedCaption, alt: c.unassignedCaption + ' ' + id };
      });
      var unknownGroup = photoGroup(lang, c.unmatchedTitle, c.unmatchedSiena, sienaUnknown, 'tfg-extra-photo-group');
      unknownGroup.classList.add('tfg-review-note-group');
      article.appendChild(unknownGroup);
    } else {
      var pisaUnknown = PHOTO_FILES.pisaUnassigned.map(function (id) {
        return { id: id, caption: c.unassignedCaption, alt: c.unassignedCaption + ' ' + id };
      });
      article.appendChild(photoGroup(lang, c.pisaPhotosTitle, c.unmatchedPisa, pisaUnknown, 'tfg-extra-photo-group'));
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
      { key: 'pisa', label: c.pisa }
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
    if (!content || !content[activeGuide]) content = window.TUSCANY_FIELD_GUIDE_HTML && window.TUSCANY_FIELD_GUIDE_HTML.ko;
    article.innerHTML = content && content[activeGuide] ? content[activeGuide] : '<p>Guide content is unavailable.</p>';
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
