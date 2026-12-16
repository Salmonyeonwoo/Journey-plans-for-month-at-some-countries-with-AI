/* Verified local spot photos, attributions, Google Maps links, and official/reference links
 * for all 17 Europe OTT & Set-Jetting locations across 5 dramas (KO / EN / JA / ZH).
 */
(function (root) {
  'use strict';

  const LABELS = {
    ko: { map: '📍 구글 지도', before: '방영 전', after: '넷플릭스 공개 후', photoSource: '사진 출처', galleryTitle: '📸 주요 명소·실제 맛집 사진 & 바로가기 링크' },
    en: { map: '📍 Google Maps', before: 'Before Broadcast', after: 'After Netflix', photoSource: 'Photo source', galleryTitle: '📸 Featured Spots, Real Eateries & Official Links' },
    ja: { map: '📍 Googleマップ', before: '配信前', after: 'Netflix配信後', photoSource: '写真出典', galleryTitle: '📸 主要スポット・実在グルメ写真＆公式リンク' },
    zh: { map: '📍 谷歌地图', before: '播出前', after: 'Netflix上线后', photoSource: '图片来源', galleryTitle: '📸 核心取景地、真实餐厅实景与官方链接' }
  };

  const SPOTS = {
    // 1. Emily in Paris (France)
    'paris-estrapade': {
      image: 'img/europe-ott-spots/paris-estrapade.jpg',
      alt: {
        ko: '파리 5구 에스트라파드 광장 분수와 주택가 풍경',
        en: 'Place de l\'Estrapade fountain and residential square in Paris 5th arrondissement',
        ja: 'パリ5区エストラパード広場の噴水と住宅街の風景',
        zh: '巴黎5区埃斯特拉帕德广场喷泉与住宅区街景'
      },
      credit: { artist: 'Moonik', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Fontaine_de_l%27Estrapade.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Place+de+l%27Estrapade+75005+Paris',
      links: [
        { url: 'https://en.wikipedia.org/wiki/Place_de_l%27Estrapade', label: { ko: '위키백과 안내', en: 'Wikipedia Info', ja: 'Wikipedia案内', zh: '维基百科介绍' } }
      ]
    },
    'paris-boulangerie': {
      image: 'img/europe-ott-spots/paris-boulangerie.jpg',
      alt: {
        ko: '불랑제리 모데른이 위치한 파리 5구 Rue des Fossés-Saint-Jacques 거리 풍경',
        en: 'Rue des Fossés-Saint-Jacques in Paris 5th arrondissement, home to Boulangerie Moderne',
        ja: 'ブーランジェリー・モデルヌのあるパリ5区Rue des Fossés-Saint-Jacques通り',
        zh: '现代面包店所在的巴黎5区Rue des Fossés-Saint-Jacques街景'
      },
      credit: { artist: 'Mbzt', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:PB010320_Paris_V_Rue_des_Foss%C3%A9s_St_Jacques_reductwk.JPG' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Boulangerie+Moderne+Rabineau+16+Rue+des+Fosses+Saint-Jacques+Paris',
      links: [
        { url: 'https://en.wikipedia.org/wiki/Place_de_l%27Estrapade', label: { ko: '파리 5구 광장 정보', en: 'Paris 5th Square Info', ja: 'パリ5区広場情報', zh: '巴黎5区广场资料' } }
      ]
    },
    'paris-terra-nera': {
      image: 'img/europe-ott-spots/paris-terra-nera.jpg',
      alt: {
        ko: '테라 네라 인근 파리 5구 라탱 지구 거리 풍경 (Rue Mouffetard 일대)',
        en: 'Paris 5th Latin Quarter street scene near Terra Nera (Rue Mouffetard area)',
        ja: 'テラ・ネラ近隣のパリ5区カルチエ・ラタン通り風景（ムフタール通り周辺）',
        zh: 'Terra Nera 附近的巴黎5区拉丁区街景（穆浮达街一带）'
      },
      credit: { artist: 'David Monniaux', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Street_market_rue_Mouffetard_St_Medard_dsc00727.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Terra+Nera+18+Rue+des+Fosses+Saint-Jacques+Paris',
      links: [
        { url: 'https://www.terranera.fr/', label: { ko: '테라 네라 공식 사이트', en: 'Terra Nera Official', ja: 'Terra Nera 公式サイト', zh: 'Terra Nera 官网' } }
      ]
    },
    'paris-valois': {
      image: 'img/europe-ott-spots/paris-valois.jpg',
      alt: {
        ko: '파리 1구 루브르 박물관 인근 발루아 광장 안뜰 풍경',
        en: 'Place de Valois courtyard square beside the Louvre in Paris 1st arrondissement',
        ja: 'パリ1区ルーヴル美術館隣のヴァロワ広場中庭風景',
        zh: '巴黎1区卢浮宫旁的瓦卢瓦广场内庭风景'
      },
      credit: { artist: 'Chabe01', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Place_Valois_-_Paris_I_(FR75)_-_2021-06-14_-_1.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Place+de+Valois+75001+Paris',
      links: [
        { url: 'https://commons.wikimedia.org/wiki/File:Place_Valois_-_Paris_I_(FR75)_-_2021-06-14_-_1.jpg', label: { ko: '광장 아카이브', en: 'Square Archive', ja: '広場アーカイブ', zh: '广场影像档案' } }
      ]
    },

    // 2. Can This Love Be Translated? (Italy)
    'italy-perugia': {
      image: 'img/europe-ott-spots/italy-perugia.jpg',
      alt: {
        ko: '움브리아 페루자 Via Appia 아치형 중세 돌길 골목',
        en: 'Medieval arched stone alley of Via Appia in Perugia, Umbria',
        ja: 'ウンブリア州ペルージャのVia Appia中世アーチ石畳路地',
        zh: '翁布里亚佩鲁贾 Via Appia 中世纪拱形石巷'
      },
      credit: { artist: 'Ciclista', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:PERUGIA_Via_Appia_antico_ACQUEDOTTO.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Piazza+IV+Novembre+Via+Appia+Perugia+Italy',
      links: [
        { url: 'https://www.italia.it/en/umbria/perugia', label: { ko: '이탈리아 관광청 페루자', en: 'Italia.it Perugia', ja: 'イタリア政府観光局 ペルージャ', zh: '意大利旅游局 佩鲁贾' } }
      ]
    },
    'italy-siena': {
      image: 'img/tuscany-field-guide/1000345410.webp',
      alt: {
        ko: '토스카나 시에나 캄포 광장 푸블리코 궁전과 만자 탑 (현장 촬영 사진)',
        en: 'Palazzo Pubblico and Torre del Mangia at Piazza del Campo, Siena (on-site photo)',
        ja: 'トスカーナ・シエナ カンポ広場のプッブリコ宮殿とマンジャの塔（現地写真）',
        zh: '托斯卡纳锡耶纳田野广场公共宫与曼吉亚塔（实地拍摄）'
      },
      credit: { artist: 'SlowTravel Field Photo (1000345410)', license: 'User Archive', url: '' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Piazza+del+Campo+Siena+Italy',
      links: [
        { url: 'https://www.italia.it/en/tuscany/siena', label: { ko: '이탈리아 관광청 시에나', en: 'Italia.it Siena', ja: 'イタリア政府観光局 シエナ', zh: '意大利旅游局 锡耶纳' } },
        { url: 'https://www.visittuscany.com/en/', label: { ko: 'Visit Tuscany 공식', en: 'Visit Tuscany', ja: 'Visit Tuscany 公式', zh: '托斯卡纳旅游局官网' } }
      ]
    },
    'italy-montalcino': {
      image: 'img/europe-ott-spots/italy-montalcino.jpg',
      alt: {
        ko: '토스카나 몬탈치노·발도르차 사이프러스 나무길과 와이너리 언덕 풍경',
        en: 'Tuscan cypress road and hilltop countryside around Montalcino and Val d\'Orcia',
        ja: 'トスカーナ・モンタルチーノ周辺の糸杉並木と丘陵風景',
        zh: '托斯卡纳蒙塔尔奇诺与奥尔恰谷柏树大道及酒庄丘陵风光'
      },
      credit: { artist: 'Fabrizio Lunardi', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Val_D_Orcia_In_Autumn_(179351679).jpeg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Borgo+Stomennano+Monteriggioni+Montalcino+Italy',
      links: [
        { url: 'https://www.visittuscany.com/en/', label: { ko: 'Visit Tuscany 공식', en: 'Visit Tuscany', ja: 'Visit Tuscany 公式', zh: '托斯卡纳旅游局官网' } }
      ]
    },
    'italy-civita': {
      image: 'img/europe-ott-spots/italy-civita.jpg',
      alt: {
        ko: '라치오 시비타 디 반뇨레쪼 절벽 마을과 보행자 다리 전경',
        en: 'Panorama of cliffside village Civita di Bagnoregio and its pedestrian bridge in Lazio',
        ja: 'ラツィオ州チヴィタ・ディ・バーニョレージョの崖の村と歩行者橋全景',
        zh: '拉齐奥白露里治奥悬崖古城与长步行桥全景'
      },
      credit: { artist: 'User:New2022', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Civita_(Bagnoregio)_-_Panorama.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Civita+di+Bagnoregio+Italy',
      links: [
        { url: 'https://www.visitlazio.com/en/', label: { ko: 'Visit Lazio 공식', en: 'Visit Lazio', ja: 'Visit Lazio 公式', zh: '拉齐奥旅游局官网' } }
      ]
    },

    // 3. Queen of Tears (Germany)
    'germany-sanssouci': {
      image: 'img/europe-ott-spots/germany-sanssouci.jpg',
      alt: {
        ko: '독일 포츠담 상수시 궁전과 포도밭 계단 테라스 전경',
        en: 'Sanssouci Palace and vineyard terrace steps in Potsdam, Germany',
        ja: 'ドイツ・ポツダム サンスーシ宮殿とブドウ畑の階段テラス',
        zh: '德国波茨坦无忧宫与葡萄园阶梯露台全景'
      },
      credit: { artist: 'ernstol', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Schloss_Sanssouci_2014.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sanssouci+Palace+Potsdam+Germany',
      links: [
        { url: 'https://www.spsg.de/en/palaces-gardens/object/sanssouci-palace/', label: { ko: '상수시 궁전 공식(SPSG)', en: 'Sanssouci Official (SPSG)', ja: 'サンスーシ宮殿公式', zh: '无忧宫官网（SPSG）' } },
        { url: 'https://losteria.net/en/', label: { ko: 'L\'Osteria 공식', en: 'L\'Osteria Official', ja: 'L\'Osteria 公式', zh: 'L\'Osteria 官网' } }
      ]
    },
    'germany-frankfurt': {
      image: 'img/europe-ott-spots/germany-frankfurt.jpg',
      alt: {
        ko: '독일 프랑크푸르트 마인강 아이젤너 다리(자물쇠 다리) 전경',
        en: 'Eiserner Steg pedestrian iron bridge across the Main River in Frankfurt',
        ja: 'ドイツ・フランクフルト マイン川のアイゼルナー橋全景',
        zh: '德国法兰克福美因河铁桥（Eiserner Steg）全景'
      },
      credit: { artist: 'DXR', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Eiserner_Steg,_Frankfurt,_South_view_20211016_1.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Eiserner+Steg+Meral+Imbiss+Frankfurt+Germany',
      links: [
        { url: 'https://www.visitfrankfurt.travel/en/', label: { ko: '프랑크푸르트 관광청', en: 'Visit Frankfurt', ja: 'フランクフルト観光局', zh: '法兰克福旅游局' } },
        { url: 'https://en.wikipedia.org/wiki/Eiserner_Steg', label: { ko: '아이젤너 다리 안내', en: 'Eiserner Steg Info', ja: 'アイゼルナー橋案内', zh: '法兰克福铁桥资料' } }
      ]
    },
    'germany-berlin-qot': {
      image: 'img/europe-ott-spots/germany-berlin-qot.jpg',
      alt: {
        ko: '독일 베를린 오버바움 다리 붉은 벽돌 아치와 U-Bahn 전경',
        en: 'Oberbaum Bridge red-brick arches and U-Bahn train in Berlin',
        ja: 'ドイツ・ベルリン オーバーバウム橋の赤レンガとUバーン',
        zh: '德国柏林奥伯鲍姆红砖大桥与地铁全景'
      },
      credit: { artist: 'Sarah Jane at Flickr', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Oberbaumbr%C3%BCcke_mit_U-Bahn.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Oberbaum+Bridge+Berlin+Germany',
      links: [
        { url: 'https://www.visitberlin.de/en', label: { ko: 'visitBerlin 공식', en: 'visitBerlin Official', ja: 'visitBerlin 公式', zh: '柏林旅游局官网' } },
        { url: 'https://amrit.de/en/', label: { ko: 'AMRIT 베를린 공식', en: 'AMRIT Berlin', ja: 'AMRIT ベルリン公式', zh: 'AMRIT 餐厅官网' } }
      ]
    },

    // 4. Amidst a Snowstorm of Love (Finland)
    'finland-cafe-engel': {
      image: 'img/europe-ott-spots/finland-cafe-engel.jpg',
      alt: {
        ko: '카페 엥겔이 마주한 핀란드 헬싱키 원로원 광장과 대성당 겨울 설경',
        en: 'Snowy Helsinki Senate Square and Cathedral directly across from Cafe Engel',
        ja: 'カフェ・エンゲル正面のヘルシンキ元老院広場と大聖堂の冬景色',
        zh: 'Cafe Engel 正对面的赫尔辛基参议院广场与大教堂冬雪景致'
      },
      credit: { artist: 'Ranerana', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Senaatintori,Helsinki,18.1.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cafe+Engel+Aleksanterinkatu+26+Helsinki',
      links: [
        { url: 'https://www.cafeengel.fi/', label: { ko: '카페 엥겔 공식', en: 'Cafe Engel Official', ja: 'Cafe Engel 公式', zh: 'Cafe Engel 官网' } },
        { url: 'https://www.visitfinland.com/en/', label: { ko: '핀란드 관광청', en: 'Visit Finland', ja: 'Visit Finland 公式', zh: '芬兰旅游局官网' } }
      ]
    },
    'finland-messenius': {
      image: 'img/europe-ott-spots/finland-messenius.jpg',
      alt: {
        ko: '라빈톨라 메세니우스가 자리한 헬싱키 퇴울뢰(Töölö) 지구 겨울 거리 풍경',
        en: 'Winter street view in Helsinki\'s Töölö district, home to Ravintola Messenius',
        ja: 'ラヴィントラ・メセニウスがあるヘルシンキ・トーロ地区の冬通り',
        zh: 'Ravintola Messenius 所在的赫尔辛基 Töölö 区冬日街景'
      },
      credit: { artist: 'JIP', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Mannerheimintie_in_Taka-T%C3%B6%C3%B6l%C3%B6_in_winter.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ravintola+Messenius+Helsinki+Finland',
      links: [
        { url: 'https://www.messenius.fi/', label: { ko: '메세니우스 공식', en: 'Ravintola Messenius', ja: 'Messenius 公式', zh: 'Messenius 官网' } }
      ]
    },
    'finland-bar-chaplin': {
      image: 'img/europe-ott-spots/finland-bar-chaplin.jpg',
      alt: {
        ko: '바 채플린이 위치한 헬싱키 캄피·도심 권역 대표 로케이션 오디(Oodi) 중앙도서관',
        en: 'Oodi Central Library in central Helsinki near Kamppi\'s Bar Chaplin',
        ja: 'バー・チャップリンのあるヘルシンキ中心部・Oodi中央図書館',
        zh: '靠近 Kamppi 区 Bar Chaplin 的赫尔辛基市中心颂歌中央图书馆（Oodi）'
      },
      credit: { artist: 'Cope Baronet', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Oodi_Library_(Helsinki,_Finland).jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bar+Chaplin+Mannerheimintie+6+Helsinki',
      links: [
        { url: 'https://www.chaplin.fi/', label: { ko: '바 채플린 공식', en: 'Bar Chaplin Official', ja: 'Bar Chaplin 公式', zh: 'Bar Chaplin 官网' } },
        { url: 'https://www.visitfinland.com/en/', label: { ko: 'Visit Finland 공식', en: 'Visit Finland', ja: 'Visit Finland 公式', zh: '芬兰旅游局官网' } }
      ]
    },

    // 5. Today's Sunshower (Germany · Czechia · Southern France)
    'germany-spree': {
      image: 'img/europe-ott-spots/germany-spree.jpg',
      alt: {
        ko: '독일 베를린 미테 지구 박물관섬과 슈프레 강변 다리 야경',
        en: 'Museum Island and Spree River waterfront bridges in Berlin Mitte',
        ja: 'ドイツ・ベルリン ミッテ地区 博物館島とシュプレー川沿いの夜景',
        zh: '德国柏林米特区博物馆岛与施普雷河畔桥梁夜色'
      },
      credit: { artist: 'Michael Fiedler', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Museumsinsel_Berlin.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Museumsinsel+Spree+Berlin+Mitte',
      links: [
        { url: 'https://www.visitberlin.de/en', label: { ko: 'visitBerlin 공식', en: 'visitBerlin Official', ja: 'visitBerlin 公式', zh: '柏林旅游局官网' } }
      ]
    },
    'germany-berlin-dom': {
      image: 'img/europe-ott-spots/germany-berlin-dom.jpg',
      alt: {
        ko: '베를린 2관왕 성지 베를린 돔(Berliner Dom)과 슈프레 강변 야경',
        en: 'Illuminated Berliner Dom at night along the Spree River in Berlin',
        ja: 'ベルリン二冠聖地 ベルリン大聖堂とシュプレー川の夜景',
        zh: '柏林双冠打卡地标——夜色中的柏林大教堂与施普雷河'
      },
      credit: { artist: 'Ansgar Koreng', license: 'CC BY-SA 3.0 de', url: 'https://commons.wikimedia.org/wiki/File:Berliner_Dom,_Nacht,_160316,_ako.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Berliner+Dom+Am+Lustgarten+Berlin',
      links: [
        { url: 'https://www.berlinerdom.de/en/', label: { ko: '베를린 돔 공식', en: 'Berliner Dom Official', ja: 'ベルリン大聖堂公式', zh: '柏林大教堂官网' } },
        { url: 'https://www.visitberlin.de/en', label: { ko: 'visitBerlin 공식', en: 'visitBerlin Official', ja: 'visitBerlin 公式', zh: '柏林旅游局官网' } }
      ]
    },
    'czech-prague': {
      image: 'img/europe-ott-spots/czech-prague.jpg',
      alt: {
        ko: '체코 프라하 구시가지 광장과 고풍스러운 골목 전경',
        en: 'Prague Old Town Square and historic lanes in Czechia',
        ja: 'チェコ・プラハ旧市街広場と古風な街並み',
        zh: '捷克布拉格老城广场与复古街巷全景'
      },
      credit: { artist: 'Diliff', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Prague_Old_Town_Square,_Czech_Republic_-_Oct_2010.jpg' },
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Old+Town+Prague+Czechia',
      links: [
        { url: 'https://prague.eu/en/', label: { ko: '프라하 공식 관광청', en: 'Prague.eu Official', ja: 'プラハ公式観光局', zh: '布拉格旅游局官网' } },
        { url: 'https://en.wikipedia.org/wiki/Old_Town_(Prague)', label: { ko: '구시가지 안내', en: 'Old Town Info', ja: '旧市街案内', zh: '老城介绍' } }
      ]
    }
  };

  // Ordered spot IDs matching each drama's rows & each section's gallery
  const DRAMA_SPOT_IDS = {
    emily: ['paris-estrapade', 'paris-boulangerie', 'paris-terra-nera', 'paris-valois'],
    isatong: ['italy-perugia', 'italy-siena', 'italy-montalcino', 'italy-civita'],
    qot: ['germany-sanssouci', 'germany-frankfurt', 'germany-berlin-qot'],
    snowstorm: ['finland-cafe-engel', 'finland-messenius', 'finland-bar-chaplin'],
    sunshower: ['germany-spree', 'germany-berlin-dom', 'czech-prague']
  };

  const ITALY_ROUTE_SPOT_IDS = ['italy-siena', 'italy-perugia', 'italy-montalcino', 'italy-civita'];

  const COUNTRY_SPOT_IDS = {
    france: ['paris-estrapade', 'paris-boulangerie', 'paris-terra-nera', 'paris-valois'],
    italy: ['italy-siena', 'italy-perugia', 'italy-montalcino', 'italy-civita'],
    germany: ['germany-sanssouci', 'germany-frankfurt', 'germany-berlin-qot', 'germany-spree', 'germany-berlin-dom'],
    finland: ['finland-cafe-engel', 'finland-messenius', 'finland-bar-chaplin'],
    czechia: ['czech-prague']
  };

  root.EUROPE_OTT_SPOT_MEDIA = {
    labels: LABELS,
    spots: SPOTS,
    dramaSpotIds: DRAMA_SPOT_IDS,
    italyRouteSpotIds: ITALY_ROUTE_SPOT_IDS,
    countrySpotIds: COUNTRY_SPOT_IDS
  };
})(typeof window !== 'undefined' ? window : globalThis);
