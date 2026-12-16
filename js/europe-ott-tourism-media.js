/* Verified local spot photos, attributions, Google Maps links, and official/reference links
 * for all 17 Europe OTT & Set-Jetting locations across 5 dramas (KO / EN / JA / ZH).
 */
(function (root) {
  'use strict';

  const LABELS = {
    ko: { map: '📍 구글 지도', official: '🔗 공식 사이트', before: '방영 전', after: '넷플릭스 공개 후', photoSource: '사진 출처', galleryTitle: '📸 주요 명소·실제 맛집 사진 & 바로가기 링크', nearbyTitle: '🔥 주변에 뜨고 있는 로컬 맛집 & 카페', nearbyNote: '촬영지 도보권 및 인근에서 현지인·여행객 모두에게 각광받는 대표 맛집·베이커리·카페입니다. 영업시간·예약 여부는 방문 전 공식 채널에서 확인하세요.' },
    en: { map: '📍 Google Maps', official: '🔗 Official Site', before: 'Before Broadcast', after: 'After Netflix', photoSource: 'Photo source', galleryTitle: '📸 Featured Spots, Real Eateries & Official Links', nearbyTitle: '🔥 Trending Nearby Local Eateries & Cafés', nearbyNote: 'Popular local restaurants, bakeries, and cafés within walking distance of the filming spots. Check official channels for current hours and reservations.' },
    ja: { map: '📍 Googleマップ', official: '🔗 公式サイト', before: '配信前', after: 'Netflix配信後', photoSource: '写真出典', galleryTitle: '📸 主要スポット・実在グルメ写真＆公式リンク', nearbyTitle: '🔥 周辺で話題のローカルグルメ＆カフェ', nearbyNote: 'ロケ地から徒歩圏・近隣で地元客と旅行者に人気の注目レストラン・ベーカリー・カフェです。営業時間・予約は訪問前に公式情報をご確認ください。' },
    zh: { map: '📍 谷歌地图', official: '🔗 官方网站', before: '播出前', after: 'Netflix上线后', photoSource: '图片来源', galleryTitle: '📸 核心取景地、真实餐厅实景与官方链接', nearbyTitle: '🔥 取景地周边人气美食与咖啡馆', nearbyNote: '精选拍摄地步行圈及周边备受本地人与游客好评的人气餐厅、面包坊与咖啡馆。营业时间与预约请以官方渠道为准。' }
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

  // Verified trending nearby eateries around each drama's filming locations (4 per drama = 20 total)
  const NEARBY_EATERIES = {
    emily: [
      {
        name: 'Bistrot L\'Estrapade',
        area: { ko: '파리 5구 · 에스트라파드 광장 바로 앞', en: 'Paris 5th · Right on Place de l\'Estrapade', ja: 'パリ5区・エストラパード広場すぐ', zh: '巴黎5区 · 埃斯特拉帕德广场旁' },
        tag: { ko: '1914 클래식 비스트로', en: '1914 Classic Bistro', ja: '1914年創業ビストロ', zh: '1914百年法式小酒馆' },
        desc: {
          ko: '붉은 가죽 소파와 빈티지 거울이 돋보이는 파리 5구 정통 비스트로. 에밀리 아파트 바로 옆에서 제철 프랑스 가정식을 여유롭게 즐길 수 있습니다.',
          en: 'A timeless 1914 neighborhood bistro right on the square with red leather banquettes and seasonal traditional French comfort dishes.',
          ja: '赤いレザーソファが印象的な1914年創業の老舗ビストロ。エミリーのアパートすぐ横で季節の伝統フレンチを味わえます。',
          zh: '始于1914年的经典巴黎社区小酒馆，红皮卡座与复古镜面相映，紧邻艾米丽公寓即可享用当季传统法餐。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bistrot+L%27Estrapade+15+Rue+de+l%27Estrapade+Paris',
        officialUrl: ''
      },
      {
        name: 'Merci Jérôme',
        area: { ko: '파리 5구 · 무프타르 거리 입구 (도보 3분)', en: 'Paris 5th · 2 Rue Mouffetard (3-min walk)', ja: 'パリ5区・ムフタール通り入口（徒歩3分）', zh: '巴黎5区 · 穆浮达街入口（步行3分钟）' },
        tag: { ko: '사워도우 · 비에누아즈리', en: 'Artisan Bakery', ja: '人気ベーカリー', zh: '人气手工烘焙坊' },
        desc: {
          ko: '불랑제리 모데른 대기줄이 길 때 들르기 좋은 라탱 지구 핫 베이커리. 천연발효 사워도우와 버터 풍미 가득한 크루아상·샌드위치가 인기입니다.',
          en: 'A buzzing Latin Quarter artisan bakery by Place de la Contrescarpe famed for sourdough loaves, crisp viennoiseries, and fresh lunch counters.',
          ja: 'コントルスカルプ広場そばの人気ベーカリー。自家製サワードウやサクサクのクロワッサン、ランチサンドが評判です。',
          zh: '靠近孔特尔斯卡普广场的人气烘焙坊，手工酸种面包、黄油可颂与轻食三明治深受本地人与游客喜爱。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Merci+Jerome+2+Rue+Mouffetard+Paris',
        officialUrl: ''
      },
      {
        name: 'Le Bel Ordinaire Rive Gauche',
        area: { ko: '파리 5구 · 무프타르 거리 남단', en: 'Paris 5th · Lower Rue Mouffetard', ja: 'パリ5区・ムフタール通り南側', zh: '巴黎5区 · 穆浮达街南段' },
        tag: { ko: '네오 비스트로 · 내추럴 와인', en: 'Neo-Bistro & Wine Bar', ja: 'ネオビストロ＆自然派ワイン', zh: '新派小酒馆与自然酒' },
        desc: {
          ko: '파리 좌안에서 뜨고 있는 현대식 네오 비스트로 겸 내추럴 와인바. 시장 제철 재료로 만든 스몰 플레이트와 150종+ 오가닉 와인을 곁들입니다.',
          en: 'A trending Left Bank contemporary bistro and wine cellar pairing market-driven plates with 150+ organic and biodynamic bottles.',
          ja: '左岸で注目の現代派ネオビストロ＆ワインセラー。市場直送の旬小皿と150種超の自然派ワインが楽しめます。',
          zh: '巴黎左岸备受追捧的新派小酒馆兼酒窖，主打市集时令创意小盘搭配150余款有机及生物动力葡萄酒。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Le+Bel+Ordinaire+Rive+Gauche+Paris',
        officialUrl: 'https://www.lebelordinaire.com/'
      },
      {
        name: 'Le Bistrot Valois',
        area: { ko: '파리 1구 · 발루아 광장 1번지', en: 'Paris 1st · 1 Place de Valois', ja: 'パリ1区・ヴァロワ広場1番地', zh: '巴黎1区 · 瓦卢瓦广场1号' },
        tag: { ko: '광장 테라스 비스트로', en: 'Square Terrace Bistro', ja: '広場テラスビストロ', zh: '广场露台法餐' },
        desc: {
          ko: '에밀리 마케팅 회사(Savoir) 바로 앞 발루아 광장의 간판 테라스 비스트로. 장 뤽 푸조랑의 장인 빵과 샤퀴테리·스테이크·와인 아페리티프로 유명합니다.',
          en: 'The anchor terrace bistro right on Place de Valois serving artisanal Jean-Luc Poujauran bread, fine charcuterie, and classic French comfort plates.',
          ja: 'ヴァロワ広場の主役テラスビストロ。名匠プジョランのパンや上質なシャルキュトリー、ワインのアペリティフが定番です。',
          zh: '坐镇瓦卢瓦广场的标志性露天小酒馆，供应名匠手工面包、精选冷切与经典法式家常菜，逛完卢浮宫小酌绝佳。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Le+Bistrot+Valois+1+Place+de+Valois+Paris',
        officialUrl: ''
      }
    ],

    isatong: [
      {
        name: 'Antica Trattoria Papei',
        area: { ko: '시에나 · 캄포 광장 뒤편 (Piazza del Mercato 6)', en: 'Siena · Behind Piazza del Campo (Piazza del Mercato 6)', ja: 'シエナ・カンポ広場裏手', zh: '锡耶纳 · 田野广场后方集市广场' },
        tag: { ko: '시에나 피치 파스타 성지', en: 'Sienese Pici Classic', ja: 'シエナ郷土ピチ名店', zh: '锡耶纳手工粗面名店' },
        desc: {
          ko: '캄포 광장에서 도보 2분, 시에나 현지인들이 사랑하는 노포 트라토리아. 마늘 토마토 소스의 수제 피치(Pici all\'aglione)와 멧돼지 라구가 대표 메뉴입니다.',
          en: 'A bustling local institution two minutes behind the Campo famous for hand-rolled pici all\'aglione and Tuscan wild boar ragù.',
          ja: 'カンポ広場から徒歩2分の人気トラットリア。手打ちピチ（ニンニクトマトソース）とイノシシのラグーが看板料理です。',
          zh: '距田野广场仅步行2分钟的本地老牌餐厅，手搓蒜香番茄粗面（Pici all\'aglione）与托斯卡纳野猪酱堪称必点。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Antica+Trattoria+Papei+Piazza+del+Mercato+6+Siena',
        officialUrl: ''
      },
      {
        name: 'Osteria a Priori',
        area: { ko: '페루자 · 11월 4일 광장 도보 3분 (Via dei Priori 39)', en: 'Perugia · 3-min walk from Piazza IV Novembre', ja: 'ペルージャ・11月4日広場徒歩3分', zh: '佩鲁贾 · 11月4日广场步行3分钟' },
        tag: { ko: '슬로우푸드 · 트러플 와인바', en: 'Slow Food & Umbrian Wine', ja: 'スローフード＆ウンブリア郷土料理', zh: '慢食运动 · 黑松露餐酒馆' },
        desc: {
          ko: '페루자 미식가 1순위 오스테리아. 움브리아 노르차 흑트러플·카스텔루초 렌틸콩 요리와 내추럴·바이오다이내믹 지역 와인 리스트가 뛰어납니다.',
          en: 'Perugia\'s Slow Food culinary favorite celebrating Norcia truffles, Castelluccio lentils, and an acclaimed Umbrian natural wine list.',
          ja: 'スローフード哲学を掲げるペルージャ屈指の名店。ノルチャ産トリュフや郷土豆料理、厳選ウンブリアワインが絶品です。',
          zh: '佩鲁贾慢食派代表酒馆，精选诺尔恰黑松露、卡斯泰卢乔扁豆等翁布里亚风土食材与本地精品葡萄酒。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Osteria+a+Priori+Via+dei+Priori+39+Perugia',
        officialUrl: 'https://osteriaapriori.it/'
      },
      {
        name: 'Taverna del Grappolo Blu',
        area: { ko: '몬탈치노 · 성채 도보권 (Scale di Via Moglio 1)', en: 'Montalcino · Historic Center near Fortress', ja: 'モンタルチーノ旧市街・城塞近く', zh: '蒙塔尔奇诺 · 古堡附近老城中心' },
        tag: { ko: '브루넬로 와인 · 수제 파스타', en: 'Brunello & Handmade Pasta', ja: 'ブルネッロ＆手打ちパスタ', zh: '布鲁奈罗名酒与手工面' },
        desc: {
          ko: '몬탈치노 성채 투어 후 꼭 들르는 가족 경영 트라토리아. 빈티지별 브루넬로 디 몬탈치노 와인과 야생버섯 탈리아텔레·수제 피치의 조화가 일품입니다.',
          en: 'A warm, family-run Montalcino favorite pairing vintage-curated Brunello di Montalcino wines with handmade pici and wild mushroom tagliatelle.',
          ja: '家族経営の温かなトラットリア。ヴィンテージ別に揃うブルネッロと手打ちパスタ、キノコのタリアテッレが人気です。',
          zh: '深受食客喜爱的家族式小馆，按年份精选布鲁奈罗红酒，搭配手工粗面与野生菌宽面风味绝佳。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Taverna+del+Grappolo+Blu+Montalcino+Italy',
        officialUrl: 'https://www.grappoloblu.it/'
      },
      {
        name: 'Alma Civita',
        area: { ko: '시비타 디 반뇨레쪼 · 절벽 마을 중심 (Via Civita)', en: 'Civita di Bagnoregio · Inside the Cliff Village', ja: 'チヴィタ・ディ・バーニョレージョ村内', zh: '白露里治奥古城内核心街道' },
        tag: { ko: '절벽 마을 수제 트러플 파스타', en: 'Handmade Truffle Pasta', ja: '崖の村の自家製トリュフパスタ', zh: '悬崖古城手工松露意面' },
        desc: {
          ko: '관광객 식당이 많은 절벽 마을 안에서 가장 높은 평가를 받는 다이닝. 매일 직접 뽑는 생면 트러플 파스타와 라치오·움브리아 와인을 차분하게 즐길 수 있습니다.',
          en: 'Widely regarded as the standout sit-down restaurant inside Civita, specializing in daily handmade truffle pasta and Lazio-Umbria wines.',
          ja: '村内で最も評価の高いレストラン。毎日手打ちするトリュフ生パスタと地元ワインを落ち着いた雰囲気で味わえます。',
          zh: '古城内公认口碑极佳的精致餐厅，每日现制手工松露意面配拉齐奥与翁布里亚产区佳酿。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Alma+Civita+Civita+di+Bagnoregio+Italy',
        officialUrl: 'https://www.almacivita.it/'
      }
    ],

    qot: [
      {
        name: 'Drachenhaus (Dragon House)',
        area: { ko: '포츠담 · 상수시 공원 내부', en: 'Potsdam · Inside Sanssouci Park', ja: 'ポツダム・サンスーシ公園内', zh: '波茨坦 · 无忧宫公园内' },
        tag: { ko: '공원 파고다 카페·레스토랑', en: 'Historic Park Pagoda Café', ja: '公園内の歴史的パゴダカフェ', zh: '公园古塔风情餐厅' },
        desc: {
          ko: '상수시 궁전 계단 산책 도중 쉬어가기 완벽한 18세기 파고다 양식 역사 카페·레스토랑. 야외 정원 테라스에서 커피·케이크와 독일 지역 요리를 맛볼 수 있습니다.',
          en: 'A charming 18th-century pagoda-style café-restaurant inside Sanssouci Park—ideal for garden-terrace cake, coffee, or regional Prussian fare mid-walk.',
          ja: 'サンスーシ公園散策の休憩に最適な18世紀パゴダ様式のカフェ＆レストラン。庭園テラスで珈琲や郷土料理を楽しめます。',
          zh: '位于无忧宫园林内的18世纪宝塔风格历史餐厅，漫步皇家花园途中在露天庭院品尝咖啡蛋糕与德式简餐的绝佳去处。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Drachenhaus+Sanssouci+Potsdam+Germany',
        officialUrl: 'https://www.drachenhaus.de/'
      },
      {
        name: 'Gasthaus Zum Eisernen Steg',
        area: { ko: '프랑크푸르트 · 아이젤너 다리 남단 바로 앞', en: 'Frankfurt · Foot of Eiserner Steg (Sachsenhausen)', ja: 'フランクフルト・アイゼルナー橋南詰すぐ', zh: '法兰克福 · 铁桥南端桥头' },
        tag: { ko: '헤센 전통 요리 · 슈니첼', en: 'Hessian & Austrian Classics', ja: 'ヘッセン郷土料理＆シュニッツェル', zh: '黑森传统风味与炸猪排' },
        desc: {
          ko: '아이젤너 다리를 건너자마자 만나는 깔끔한 전통 가스투하우스. 프랑크푸르트식 갈비(Rippchen), 바삭한 비너 슈니첼과 수제 레모네이드가 인기입니다.',
          en: 'Right at the Sachsenhausen foot of the lock bridge, blending cozy heritage with Hessian ribs, crisp Wiener Schnitzel, and house-made lemonades.',
          ja: '橋を渡ってすぐの清潔感ある伝統居酒屋。フランクフルト名物のリブ料理やサクサクのシュニッツェル、自家製レモネードが好評です。',
          zh: '走过爱情锁铁桥即达的口碑德式餐馆，以法兰克福排骨、香脆维也纳炸肉排与自制柠檬水闻名。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gasthaus+Zum+Eisernen+Steg+Frankfurt',
        officialUrl: ''
      },
      {
        name: 'Apfelwein Wagner',
        area: { ko: '프랑크푸르트 · 작센하우젠 (다리 도보 8분)', en: 'Frankfurt · Sachsenhausen (8-min walk)', ja: 'フランクフルト・ザクセンハウゼン（徒歩8分）', zh: '法兰克福 · 萨克森豪森（步行8分钟）' },
        tag: { ko: '전통 사과와인 · 그린소스', en: 'Iconic Apple-Wine Tavern', ja: '名物アップルワイン酒場', zh: '经典苹果酒老字号' },
        desc: {
          ko: '프랑크푸르트를 대표하는 활기찬 정통 사과와인(Äppelwoi) 선술집. 허브 7종이 들어간 프랑크푸르트 명물 그린소스(Grüne Soße)와 슈니첼 조합이 필수 코스입니다.',
          en: 'Frankfurt\'s most iconic bustling Äppelwoi tavern—the go-to local spot for traditional apple wine, schnitzel, and Frankfurt\'s signature Grüne Soße.',
          ja: 'フランクフルトを代表する活気ある老舗アップルワイン酒場。名物グリーンソースとシュニッツェルは必食です。',
          zh: '法兰克福最具人气的传统苹果酒酒馆，必尝当地特色的七种香草绿酱（Grüne Soße）配炸肉排。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Apfelwein+Wagner+Schweizer+Strasse+71+Frankfurt',
        officialUrl: ''
      },
      {
        name: 'Burgermeister & Markthalle Neun',
        area: { ko: '베를린 · 오버바움 다리 인근 (크로이츠베르크)', en: 'Berlin · Kreuzberg near Oberbaum Bridge', ja: 'ベルリン・オーバーバウム橋そば', zh: '柏林 · 奥伯鲍姆桥附近克罗伊茨贝格' },
        tag: { ko: '베를린 컬트 버거 · 스트리트푸드 마켓', en: 'Cult Burgers & Historic Food Hall', ja: '名物バーガー＆歴史的フード市場', zh: '网红汉堡与历史美食市集' },
        desc: {
          ko: '오버바움 다리 바로 건너편 고가철도 아래 자리한 베를린 전설의 수제버거 \'버거마이스터\'와, 스트리트 푸드·수제 치즈·타코가 모이는 \'마르크트할레 노인\'이 2030 성지로 꼽힙니다.',
          en: 'Under the U-Bahn tracks steps from Oberbaum Bridge sits Berlin\'s cult Burgermeister, paired nearby with historic food hall Markthalle Neun for artisan street food.',
          ja: '橋のすぐ先、高架下の伝説的ハンバーガー店Burgermeisterと、多彩な屋台・食材が集うMarkthalle Neunが若者に大人気です。',
          zh: '奥伯鲍姆桥高架地铁下的传奇汉堡店 Burgermeister，以及汇聚全球街头美食的历史室内市集 Markthalle Neun 均步行即达。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Burgermeister+Schlesisches+Tor+Berlin',
        officialUrl: 'https://burgermeister.com/'
      }
    ],

    snowstorm: [
      {
        name: 'Restaurant Savotta',
        area: { ko: '헬싱키 · 원로원 광장 (카페 엥겔 바로 옆)', en: 'Helsinki · Senate Square (Next to Cafe Engel)', ja: 'ヘルシンキ・元老院広場（Cafe Engel隣）', zh: '赫尔辛基 · 参议院广场（Cafe Engel旁）' },
        tag: { ko: '핀란드 정통 연어수프·순록요리', en: 'Traditional Finnish Cuisine', ja: 'フィンランド伝統料理', zh: '芬兰传统木屋料理' },
        desc: {
          ko: '헬싱키 대성당과 카페 엥겔 바로 옆에서 만나는 소박한 통나무집 감성의 핀란드 정통 식당. 뜨끈한 연어 수프(로히케이토)와 순록 소테가 겨울 여행객에게 최고 인기입니다.',
          en: 'Rustic lumberjack-cabin Finnish dining right on Senate Square—beloved by winter visitors for creamy salmon soup (lohikeitto) and sautéed reindeer.',
          ja: '大聖堂とCafe Engelのすぐ隣にある丸太小屋風の伝統店。寒い冬にぴったりのサーモンスープやトナカイのソテーが名物です。',
          zh: '紧邻大教堂与Cafe Engel的复古伐木木屋风餐厅，冬季必尝热腾腾的芬兰奶油三文鱼汤与传统炖驯鹿肉。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant+Savotta+Aleksanterinkatu+22+Helsinki',
        officialUrl: 'https://ravintolasavotta.fi/'
      },
      {
        name: 'Café Regatta',
        area: { ko: '헬싱키 · 퇴울뢰 해변 (메세니우스 인근)', en: 'Helsinki · Taka-Töölö Seaside', ja: 'ヘルシンキ・トーロ海辺', zh: '赫尔辛基 · Töölö 海滨小红屋' },
        tag: { ko: '바닷가 빨간 오두막 · 시나몬번', en: 'Seaside Red Cottage & Firepit', ja: '海辺の赤い小屋＆シナモンロール', zh: '海边红木屋 · 热可可肉桂卷' },
        desc: {
          ko: '《재폭설시분》 퇴울뢰 산책 코스와 찰떡궁합인 헬싱키 최고 감성 스팟. 얼어붙은 겨울 바다 앞 야외 모닥불에서 소시지를 굽고 핫초코·시나몬번을 즐깁니다.',
          en: 'Helsinki\'s beloved seaside red wooden cottage in Töölö—toast sausages over the outdoor snow-side firepit with hot cocoa and warm cinnamon buns.',
          ja: 'トーロ散策と相性抜群の海辺の赤い木造カフェ。冬の海を眺めながら焚き火でソーセージを焼き、ホットココアとシナモンロールを味わえます。',
          zh: '与Töölö雪景散步绝配的网红海滨红木屋，可在冰封海景旁的露天篝火烤香肠，手捧热可可配肉桂卷。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cafe+Regatta+Merikannontie+8+Helsinki',
        officialUrl: 'https://www.caferegatta.fi/'
      },
      {
        name: 'Levain Töölö',
        area: { ko: '헬싱키 · 퇴울뢰 지구 (메세니우스 도보권)', en: 'Helsinki · Töölö District', ja: 'ヘルシンキ・トーロ地区', zh: '赫尔辛基 · Töölö 社区' },
        tag: { ko: '돌오븐 사워도우 · 올데이 브런치', en: 'Stone-Oven Bakery & Brunch', ja: '石窯サワードウ＆ブランチ', zh: '石窑酸种面包与全日早午餐' },
        desc: {
          ko: '요즘 헬싱키 로컬들이 가장 열광하는 퇴울뢰 감성 베이커리 이터리. 돌오븐에서 구운 사워도우 빵, 카다멈 번과 세련된 제철 브런치 메뉴가 돋보입니다.',
          en: 'A trending Töölö neighborhood bakery-eatery celebrated for stone-oven sourdough breads, cardamom buns, and vibrant all-day seasonal brunch.',
          ja: '今のヘルシンキで地元客に大人気のベーカリー＆イータリー。石窯サワードウやカルダモンロール、洗練されたブランチが評判です。',
          zh: '当下赫尔辛基本地人极爱的社区人气烘焙早午餐店，石窑酸种面包、豆蔻卷与创意全日早午餐口碑极高。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Levain+Toolo+Runeberginkatu+29+Helsinki',
        officialUrl: 'https://www.levain.fi/'
      },
      {
        name: 'St. George Bakery',
        area: { ko: '헬싱키 · 캄피 / 디자인 지구 (바 채플린 도보 5분)', en: 'Helsinki · Kamppi / Design District Edge', ja: 'ヘルシンキ・カンピ／デザイン地区', zh: '赫尔辛基 · Kamppi 与设计区交界' },
        tag: { ko: '부티크 베이커리 · 스페셜티 커피', en: 'Boutique Sourdough & Coffee', ja: 'ブティックベーカリー＆珈琲', zh: '精品酒店烘焙坊与手冲咖啡' },
        desc: {
          ko: '바 채플린·캄피 일대에서 도보 5분 거리의 세련된 북유럽 미니멀 베이커리. 호텔 세인트 조지 1층에서 바삭한 페이스트리와 스페셜티 커피를 즐길 수 있습니다.',
          en: 'A sleek, minimalist Nordic bakery inside Hotel St. George near Kamppi known for flaky croissants, artisanal sourdough, and specialty coffee.',
          ja: 'Bar Chaplinから徒歩圏の洗練された北欧ミニマルベーカリー。香ばしいクロワッサンとスペシャルティコーヒーが人気です。',
          zh: '距离Bar Chaplin仅步行约5分钟的极简北欧风精品烘焙坊，酥脆牛角包与精品咖啡质感拉满。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=St.+George+Bakery+Yrjonkatu+13+Helsinki',
        officialUrl: 'https://www.stgeorgehelsinki.com/'
      }
    ],

    sunshower: [
      {
        name: 'House of Small Wonder',
        area: { ko: '베를린 · 미테 지구 (박물관섬·슈프레 강 도보 8분)', en: 'Berlin · Mitte near Museum Island & Friedrichstraße', ja: 'ベルリン・ミッテ地区（博物館島徒歩8分）', zh: '柏林 · 米特区（博物馆岛步行8分钟）' },
        tag: { ko: '플랜테리어 · 일식 퓨전 브런치', en: 'Plant-Filled Fusion Brunch', ja: '緑あふれる人気ブランチ', zh: '森系网红日美融合早午餐' },
        desc: {
          ko: '베를린 미테에서 줄 서서 먹는 브루클린 감성 식물 카페. 나선형 계단을 올라가면 만나는 온실 분위기에서 오키나와 타코라이스·말차 크루아상 브런치가 대인기입니다.',
          en: 'A buzzing, greenhouse-like Brooklyn-meets-Tokyo brunch hotspot in Mitte famous for its spiral staircase, Okinawan taco rice, and matcha pastries.',
          ja: 'ミッテ地区で連日賑わう植物に囲まれた人気ブランチ店。沖縄タコライスや抹茶ペイストリーがSNSでも大好評です。',
          zh: '柏林米特区人气爆棚的绿植温室风早午餐店，标志性旋转楼梯出片极佳，冲绳塔可饭与抹茶甜点备受追捧。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=House+of+Small+Wonder+Auguststrasse+11+Berlin',
        officialUrl: 'https://www.houseofsmallwonder.de/'
      },
      {
        name: 'CHIPPS',
        area: { ko: '베를린 · 미테 지구 (베를린 돔 도보 10분)', en: 'Berlin · Mitte (Jägerstraße, near Berliner Dom)', ja: 'ベルリン・ミッテ地区（大聖堂徒歩10分）', zh: '柏林 · 米特区（大教堂步行10分钟）' },
        tag: { ko: '팜투테이블 · 모던 브런치', en: 'Modern Farm-to-Table Brunch', ja: 'ファームトゥテーブル・ブランチ', zh: '农场直供摩登早午餐' },
        desc: {
          ko: '베를린 돔·젠다르멘마르크트 산책 코스와 이어지는 밝고 세련된 팜투테이블 레스토랑. 유기농 지역 식재료로 만든 에그 베네딕트·팬케이크·비건 메뉴가 훌륭합니다.',
          en: 'A bright, modern Mitte favorite near Jägerstraße celebrated for creative farm-to-table brunch plates and locally sourced seasonal ingredients.',
          ja: '地元産の新鮮食材を使った明るいモダンレストラン。クリエイティブなブランチやヘルシーメニューがベルリンっ子に人気です。',
          zh: '靠近柏林大教堂的明亮摩登餐厅，主打本地农场直供食材打造的创意早午餐与健康轻食。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=CHIPPS+Jagerstrasse+35+Berlin',
        officialUrl: 'https://chipps.eu/en-gb'
      },
      {
        name: '420 Restaurant',
        area: { ko: '프라하 · 구시가지 광장 24번지', en: 'Prague · Old Town Square (Staroměstské náměstí 24)', ja: 'プラハ・旧市街広場24番地', zh: '布拉格 · 老城广场24号' },
        tag: { ko: '미쉐린 팀 · 모던 체코 다이닝', en: 'Elevated Modern Czech Dining', ja: 'ミシュランチーム監修モダンチェコ料理', zh: '米其林团队主理新派捷克菜' },
        desc: {
          ko: '프라하 미쉐린 스타 레스토랑 \'Field\' 팀이 오픈해 현지에서 가장 뜨거운 화제작! 구시가지 광장 한복판에서 세련되게 재해석한 슈니첼·프라하 햄 등 모던 체코 요리를 선보입니다.',
          en: 'Opened by the team behind Michelin-starred Field, overturning the "avoid Old Town Square" rule with refined modern Czech classics and an open kitchen.',
          ja: 'ミシュラン星付きFieldのチームが手掛け、旧市街広場の常識を覆した話題店。洗練された現代チェコ料理をオープンキッチンで楽しめます。',
          zh: '由布拉格米其林餐厅 Field 团队倾力打造，彻底打破老城广场“游客陷阱”刻板印象，以开放厨房呈现精致现代捷克料理。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=420+Restaurant+Staromestske+namesti+24+Prague',
        officialUrl: 'https://www.420restaurant.cz/en/'
      },
      {
        name: 'onesip coffee & Pauseteria',
        area: { ko: '프라하 · 구시가지 골목 (Haštalská 15 / U Radnice)', en: 'Prague · Old Town Alleys (Haštalská & U Radnice)', ja: 'プラハ旧市街の路地（Haštalskáほか）', zh: '布拉格 · 老城街巷（Haštalská与市政厅旁）' },
        tag: { ko: '스페셜티 에스프레소 · 감성 카페', en: 'Third-Wave Coffee & Brunch', ja: 'サードウェーブ珈琲＆人気カフェ', zh: '精品意式浓缩与高颜值咖啡馆' },
        desc: {
          ko: '프라하 바리스타들이 성지로 꼽는 스탠딩 에스프레소 바 \'onesip coffee\'와 구시가지 광장 코앞 감성 브런치 카페 \'Pauseteria\'는 겨울 프라하 산책의 완벽한 휴식처입니다.',
          en: 'Local baristas\' minimalist espresso temple (onesip coffee) plus bright specialty-coffee & pastry hotspot Pauseteria—just steps from Old Town Square.',
          ja: '地元バリスタ絶賛の極小エスプレッソバーonesip coffeeと、旧市街広場すぐの洗練カフェPauseteriaは冬散策の定番休憩スポットです。',
          zh: '本地咖啡师力荐的极简浓缩咖啡神店 onesip coffee，以及老城广场旁高颜值早午餐甜点馆 Pauseteria，冬日漫步休憩必打卡。'
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=onesip+coffee+Hastalska+15+Prague',
        officialUrl: 'https://onesip.coffee/'
      }
    ]
  };

  const COUNTRY_EATERY_GROUPS = {
    france: ['emily'],
    italy: ['isatong'],
    germany: ['qot', 'sunshower'],
    finland: ['snowstorm'],
    czechia: ['sunshower']
  };

  root.EUROPE_OTT_SPOT_MEDIA = {
    labels: LABELS,
    spots: SPOTS,
    dramaSpotIds: DRAMA_SPOT_IDS,
    italyRouteSpotIds: ITALY_ROUTE_SPOT_IDS,
    countrySpotIds: COUNTRY_SPOT_IDS,
    nearbyEateries: NEARBY_EATERIES,
    countryEateryGroups: COUNTRY_EATERY_GROUPS
  };
})(typeof window !== 'undefined' ? window : globalThis);
