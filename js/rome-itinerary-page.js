(function () {
  'use strict';

  const UI = {
    ko: {
      title: '로마 일정 · 2026 입장료·교통 안내',
      intro: '11월 29일~12월 4일 마스터 일정, OZ562 귀국편 파업 가이드, 입장료·절약 팁과 지하철·교통 가이드를 확인할 수 있습니다.',
      sourceNote: '기존 일정·교통 문서는 제공된 원문을 그대로 옮겼습니다. 고대 로마 가이드는 공식 자료를 바탕으로, 바티칸 탭은 제공된 세 가이드와 사진을 모았습니다. 새 현장 메모는 제공 자료를 번역했으며 가격·운영 정보는 변동될 수 있습니다.',
      back: '플래너로 돌아가기', language: '표시 언어', eyebrow: 'ROME · 2026',
      masterTab: '5박 6일 마스터 일정', strikeTab: '12/4 파업 · OZ562 귀국 가이드',
      pricesTab: '2026 입장료 · 절약 팁', metroTab: '지하철 · 교통 가이드', ancientTab: '콜로세움 · 포로 · 팔라티노', tabsLabel: '문서 선택',
      vaticanTab: '바티칸 · 방문 가이드와 사진', localTab: '판테온 · 현장 메모',
      pageTitle: '로마 일정 · 2026 입장료·교통 안내 | Slow Travel',
      unavailable: '이 문서를 표시할 수 없습니다. 페이지를 새로고침해 주세요.'
    },
    en: {
      title: 'Rome Itinerary · 2026 Admission & Transit Guide',
      intro: 'Open the Nov 29–Dec 4 master schedule, strike-impact guide for the OZ562 return flight, ticket-price and savings guide, or metro and transit guide.',
      sourceNote: 'The existing itinerary and transit documents retain the supplied text. The Ancient Rome guide uses official sources; the Vatican tab compiles the three supplied guides and photos. The new field notes translate supplied materials; prices and operating details may change.',
      back: 'Back to the planner', language: 'Display language', eyebrow: 'ROME · 2026',
      masterTab: '5-night, 6-day master schedule', strikeTab: 'Dec 4 strike · OZ562 return guide',
      pricesTab: '2026 ticket prices · savings tips', metroTab: 'Metro & transit guide', ancientTab: 'Colosseum · Forum · Palatine', tabsLabel: 'Choose a document',
      vaticanTab: 'Vatican · Visit Guide & Photos', localTab: 'Pantheon · Field Notes',
      pageTitle: 'Rome Itinerary · 2026 Admission & Transit Guide | Slow Travel',
      unavailable: 'This document could not be displayed. Please refresh the page.'
    },
    zh: {
      title: '罗马行程 · 2026年门票与交通指南',
      intro: '可查看11月29日至12月4日的总行程、OZ562返程航班罢工影响指南、门票价格与省钱指南，以及地铁和公共交通指南。',
      sourceNote: '原有行程与交通文档保留提供的原文。古罗马指南依据官方资料撰写；梵蒂冈标签汇集了您提供的三份指南与照片。新增现场笔记翻译自您提供的资料；价格和营业信息可能变化。',
      back: '返回行程规划', language: '显示语言', eyebrow: 'ROME · 2026',
      masterTab: '5晚6天总行程', strikeTab: '12月4日罢工 · OZ562返程指南',
      pricesTab: '2026年门票价格 · 省钱技巧', metroTab: '地铁与交通指南', ancientTab: '斗兽场 · 罗马广场 · 帕拉蒂尼山', tabsLabel: '选择文档',
      vaticanTab: '梵蒂冈 · 参观指南与照片', localTab: '万神殿 · 现场笔记',
      pageTitle: '罗马行程 · 2026年门票与交通指南 | Slow Travel',
      unavailable: '无法显示此文档，请刷新页面。'
    },
    ja: {
      title: 'ローマ日程・2026年入場料・交通ガイド',
      intro: '11月29日〜12月4日のマスタースケジュール、OZ562帰国便へのストライキ影響ガイド、入場料・節約ガイド、地下鉄・交通ガイドを確認できます。',
      sourceNote: '既存の日程・交通文書は提供された原文を保持しています。古代ローマガイドは公式資料を基にし、バチカンタブには提供された3件のガイドと写真をまとめています。新しい現地メモは提供資料の翻訳で、価格や営業情報は変わる場合があります。',
      back: 'プランナーに戻る', language: '表示言語', eyebrow: 'ROME · 2026',
      masterTab: '5泊6日マスタースケジュール', strikeTab: '12/4ストライキ・OZ562帰国ガイド',
      pricesTab: '2026年入場料・節約のヒント', metroTab: '地下鉄・交通ガイド', ancientTab: 'コロッセオ・フォロ・パラティーノ', tabsLabel: '文書を選択',
      vaticanTab: 'バチカン・訪問ガイドと写真', localTab: 'パンテオン・現地メモ',
      pageTitle: 'ローマ日程・2026年入場料・交通ガイド | Slow Travel',
      unavailable: 'この文書を表示できません。ページを再読み込みしてください。'
    }
  };
  const query = new URLSearchParams(window.location.search);
  const langSelect = document.getElementById('romeLanguage');
  const content = document.getElementById('romeDocumentContent');
  const tabButtons = Array.from(document.querySelectorAll('[data-document]'));
  const validLang = (value) => Object.prototype.hasOwnProperty.call(UI, value) ? value : 'ko';
  const validDoc = (value) => ['master', 'strike', 'prices', 'metro', 'ancient', 'vatican', 'local'].includes(value) ? value : 'master';

  let currentLang = validLang(query.get('lang') || readStoredLanguage());
  let currentDoc = validDoc(query.get('doc'));

  function readStoredLanguage() {
    try { return localStorage.getItem('travel_user_lang') || 'ko'; }
    catch (error) { return 'ko'; }
  }

  function applyUi() {
    const copy = UI[currentLang];
    document.documentElement.lang = currentLang;
    document.title = copy.pageTitle;
    document.querySelectorAll('[data-ui]').forEach((element) => {
      const key = element.getAttribute('data-ui');
      if (copy[key] === undefined) return;
      if (key === 'tabsLabel') element.setAttribute('aria-label', copy[key]);
      else element.textContent = copy[key];
    });
    if (langSelect) {
      langSelect.value = currentLang;
      langSelect.setAttribute('aria-label', copy.language);
    }
    updateTabs();
  }

  function updateTabs() {
    tabButtons.forEach((button) => {
      const selected = button.dataset.document === currentDoc;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-selected', selected ? 'true' : 'false');
      button.tabIndex = selected ? 0 : -1;
    });
    const selectedTab = tabButtons.find((button) => button.dataset.document === currentDoc);
    if (selectedTab) content.setAttribute('aria-labelledby', selectedTab.id);
  }

  function assignFocusIds() {
    const headings = Array.from(content.querySelectorAll('h1, h2, h3, h4'));
    const dayTwo = headings.find((heading) => /11\s*\/\s*30|11\s*月\s*30|nov(?:ember)?\s*\.?\s*30/i.test(heading.textContent));
    if (dayTwo) dayTwo.id = 'rome-day2';

    const candidates = [...content.querySelectorAll('li'), ...content.querySelectorAll('p')];
    const departure = candidates.find((element) => {
      const text = element.textContent.replace(/\s+/g, ' ');
      return text.includes('OZ562') && /22\s*:\s*50/.test(text);
    });
    if (departure) departure.id = 'rome-oz562-departure';
  }

  function wrapTables() {
    content.querySelectorAll('table').forEach((table) => {
      if (table.parentElement && table.parentElement.classList.contains('rome-table-scroll')) return;
      const wrapper = document.createElement('div');
      wrapper.className = 'rome-table-scroll';
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });
  }

  function renderDocument(scrollToHash) {
    const html = window.ROME_ITINERARY_CONTENT?.[currentLang]?.[currentDoc];
    if (!html) {
      content.textContent = UI[currentLang].unavailable;
      return;
    }
    content.innerHTML = html;
    wrapTables();
    assignFocusIds();
    updateTabs();
    if (scrollToHash) {
      const requested = window.location.hash.slice(1);
      const target = requested && document.getElementById(requested);
      if (target) window.setTimeout(() => target.scrollIntoView({ block: 'start', behavior: 'auto' }), 80);
    }
  }

  function selectDocument(doc, updateHash) {
    currentDoc = validDoc(doc);
    renderDocument(false);
    if (updateHash) {
      const url = new URL(window.location.href);
      url.searchParams.set('doc', currentDoc);
      window.history.replaceState({}, '', url);
    }
  }

  function selectLanguage(lang) {
    currentLang = validLang(lang);
    try { localStorage.setItem('travel_user_lang', currentLang); }
    catch (error) { /* Storage is optional; the page still works without it. */ }
    applyUi();
    renderDocument(false);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', currentLang);
    window.history.replaceState({}, '', url);
  }

  langSelect?.addEventListener('change', (event) => selectLanguage(event.target.value));
  tabButtons.forEach((button) => button.addEventListener('click', () => selectDocument(button.dataset.document, true)));
  document.getElementById('romeDocumentTabs')?.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const currentIndex = tabButtons.findIndex((button) => button.dataset.document === currentDoc);
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const nextButton = tabButtons[(currentIndex + direction + tabButtons.length) % tabButtons.length];
    selectDocument(nextButton.dataset.document, true);
    nextButton.focus();
  });

  applyUi();
  renderDocument(true);
})();
