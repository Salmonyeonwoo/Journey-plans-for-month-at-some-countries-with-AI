/* Multilingual Europe OTT & Set-Jetting Tourism Guide Data (KO / EN / JA / ZH)
 * Organized into a clean 6-part Table of Contents (01–06).
 * Reference date: 2026-12-16
 */
(function (root) {
  'use strict';

  const DATA = {
    meta: {
      asOf: {
        ko: '기준 시점: 2026년 12월 16일 (《에밀리, 파리에 가다》 시즌 6 · 《이 사랑 통역 되나요?》 · 《눈물의 여왕》 · 《재폭설시분》 · 《오늘은 태양비》 및 2026 FlixPatrol·유럽 방송·출입국·셋제팅 통계 반영)',
        en: 'Reference date: December 16, 2026 (Emily in Paris S6, Can This Love Be Translated?, Queen of Tears, Amidst a Snowstorm of Love, Today\'s Sunshower, plus 2026 FlixPatrol, European broadcast, visa & set-jetting data)',
        ja: '基準時点：2026年12月16日（『エミリー、パリへ行く』S6・『この恋、通訳できますか？』・『涙の女王』・『在暴雪時分』・『今日はお天気雨』および2026年FlixPatrol・欧州放送・出入国・ロケ地観光統計を反映）',
        zh: '基准时间：2026年12月16日（涵盖《艾米丽在巴黎》第6季、《爱情怎么翻译？》、《眼泪女王》、《在暴雪时分》、《今天是太阳雨》及2026年FlixPatrol、欧洲广电、签证与影视旅游统计）'
      }
    },

    ui: {
      ko: {
        kicker: 'EUROPE · OTT & SET-JETTING MASTER DIRECTORY',
        title: '🌍✈️ 유럽 관광·OTT 완전 해부 & 5대 드라마 명소·맛집 총정리',
        intro: '넷플릭스 공개 전후 분위기가 180도 바뀐 5대 드라마 속 유럽 명소·거리·실제 맛집부터, 이탈리아·핀란드·독일 로케이션 심층 분석, 배우 성과·넷플릭스 수익 구조·유럽 관광청 전략, 그리고 유럽 내 중국인 체류·워홀 팩트체크까지 6개 목차로 깔끔하게 정리했습니다.',
        tocTitle: '📑 한눈에 보는 6대 목차 (클릭하여 바로 이동)',
        tocItems: [
          { key: 'beforeAfter', num: '01', badge: '🍽️ 명소·맛집', title: '5대 드라마 전후 변화 · 실제 맛집', sub: '에밀리 · 이사통 · 눈여 · 재폭설 · 태양비 180° 변신' },
          { key: 'italy', num: '02', badge: '🇮🇹 이탈리아', title: '《이사통》 4대 성지순례 & 분산 효과', sub: '시에나 · 페루자 · 몬탈치노 · 시비타 · ENIT' },
          { key: 'finland', num: '03', badge: '🇫🇮 핀란드', title: '《재폭설시분》 역주행 · 순위 & 헬싱키', sub: '5,570만+ 시간 롱테일 · 카페 엥겔 · Visit Finland' },
          { key: 'germany', num: '04', badge: '🇩🇪 독일', title: '《눈여》 vs 《태양비》 독일 1:1 비교', sub: '5개 도시 vs 베를린 집중 · DZT 리브랜딩' },
          { key: 'economics', num: '05', badge: '👑 OTT 경제', title: '조금맥·양초월 · 넷플릭스 · 관광청', sub: '유럽 1위 · 영업이익률 33.3% · DMO 3대 무기' },
          { key: 'visa', num: '06', badge: '🛂 팩트체크', title: '유럽 내 중국인 체류 · 워홀 진실', sub: '본토 워홀 0개국 · 유학생 · 홍콩/대만 워홀' }
        ],
        allFilter: '✨ 5대 드라마 전체 보기',
        summaryTitle: '💡 전체 6대 목차 핵심 요약',
        openFullGuide: '🌍 유럽 OTT·드라마 목차 전체 보기 ➔',
        openBeforeAfter: '🍽️ 5대 드라마 명소·맛집 전후 비교 보기 ➔',
        italyPanelBadge: '🎬 OTT 셋제팅 스페셜 · 이탈리아 4대 성지순례 & 전후 변화',
        countryCardBadge: '🎬 OTT·드라마 로케이션 · 실제 맛집 노트',
        shortcutLabel: '🎬 유럽 OTT·5대 드라마 명소·맛집',
        tocLabel: '유럽 OTT·드라마 성지순례 & 관광 경제 (목차 01~06)'
      },
      en: {
        kicker: 'EUROPE · OTT & SET-JETTING MASTER DIRECTORY',
        title: '🌍✈️ Europe Tourism & OTT Complete Analysis · 5-Drama Spots & Eateries',
        intro: 'Cleanly organized into a 6-section Table of Contents covering 5 dramas that transformed European streets, cafés, and restaurants before vs. after Netflix, deep-dives on Italy, Finland, and Germany, star & Netflix margin economics, European DMO strategies, and the Chinese European residency fact-check.',
        tocTitle: '📑 6-Section Table of Contents (Click to Jump)',
        tocItems: [
          { key: 'beforeAfter', num: '01', badge: '🍽️ Spots & Food', title: '5 Dramas Before & After · Real Eateries', sub: 'Emily · Translated · QoT · Snowstorm · Sunshower' },
          { key: 'italy', num: '02', badge: '🇮🇹 Italy', title: '4 Italian Routes & Dispersal Effect', sub: 'Siena · Perugia · Montalcino · Civita · ENIT' },
          { key: 'finland', num: '03', badge: '🇫🇮 Finland', title: 'Snowstorm Resurgence & Helsinki', sub: '55.7M+ hrs · Cafe Engel · Visit Finland' },
          { key: 'germany', num: '04', badge: '🇩🇪 Germany', title: 'Queen of Tears vs. Sunshower 1:1', sub: '5 Cities vs. Berlin · DZT Rebranding' },
          { key: 'economics', num: '05', badge: '👑 Economics', title: 'Stars, Netflix 33.3% & DMO Strategy', sub: 'Europe #1 · Margin Engine · 3 DMO Weapons' },
          { key: 'visa', num: '06', badge: '🛂 Fact-Check', title: 'Chinese Residency & WHV Fact-Check', sub: '0 Mainland EU WHVs · Students · HK/TW WHV' }
        ],
        allFilter: '✨ View All 5 Dramas',
        summaryTitle: '💡 Key Takeaways Across All 6 Sections',
        openFullGuide: '🌍 Open Full 6-Section OTT & Set-Jetting Guide ➔',
        openBeforeAfter: '🍽️ Open 5-Drama Before & After Spots & Eateries ➔',
        italyPanelBadge: '🎬 OTT Set-Jetting Special · 4 Italian Routes & Before/After',
        countryCardBadge: '🎬 OTT Filming Locations & Real Eateries Note',
        shortcutLabel: '🎬 Europe OTT · 5-Drama Spots & Food',
        tocLabel: 'Europe OTT, 5-Drama Spots & Tourism Economics (01–06)'
      },
      ja: {
        kicker: 'EUROPE · OTT & SET-JETTING MASTER DIRECTORY',
        title: '🌍✈️ 欧州観光・OTT完全解剖＆5大ドラマ名所・実在グルメ総まとめ',
        intro: 'Netflix配信前後で雰囲気が180度変わった5大ドラマの欧州名所・通り・実在グルメから、イタリア・フィンランド・ドイツの深掘り分析、主演効果・Netflix収益構造・欧州観光局戦略、中国人の欧州滞在ファクトチェックまで6つの目次で整理しました。',
        tocTitle: '📑 6大目次一覧（クリックで直接表示）',
        tocItems: [
          { key: 'beforeAfter', num: '01', badge: '🍽️ 名所・グルメ', title: '5大ドラマ配信前後＆実在グルメ', sub: 'エミリー・通訳・涙の女王・在暴雪・太陽雨' },
          { key: 'italy', num: '02', badge: '🇮🇹 イタリア', title: '『この恋、通訳』4大聖地＆分散', sub: 'シエナ・ペルージャ・モンタルチーノ・ENIT' },
          { key: 'finland', num: '03', badge: '🇫🇮 フィンランド', title: '『在暴雪時分』再浮上＆ヘルシンキ', sub: '5,570万+時間・Cafe Engel・Visit Finland' },
          { key: 'germany', num: '04', badge: '🇩🇪 ドイツ', title: '『涙の女王』vs『太陽雨』1対1比較', sub: '5都市 vs ベルリン集中・DZT刷新' },
          { key: 'economics', num: '05', badge: '👑 OTT経済', title: '主演効果・Netflix33.3%・観光局', sub: '欧州首位・収益構造・DMO3大武器' },
          { key: 'visa', num: '06', badge: '🛂 事実検証', title: '中国人の欧州滞在・ワーホリ検証', sub: '本土ワーホリ0国・留学生・香港/台湾' }
        ],
        allFilter: '✨ 5作品すべて表示',
        summaryTitle: '💡 6大目次の要点まとめ',
        openFullGuide: '🌍 欧州OTT・ロケ地ガイド全6目次を見る ➔',
        openBeforeAfter: '🍽️ 5大ドラマ配信前後＆実在グルメを見る ➔',
        italyPanelBadge: '🎬 OTTロケ地特集 · イタリア4大聖地＆配信前後変化',
        countryCardBadge: '🎬 OTTロケ地＆実在グルメノート',
        shortcutLabel: '🎬 欧州OTT・5大ドラマ名所＆グルメ',
        tocLabel: '欧州OTT・5大ドラマ聖地＆観光経済（目次01〜06）'
      },
      zh: {
        kicker: 'EUROPE · OTT & SET-JETTING MASTER DIRECTORY',
        title: '🌍✈️ 欧洲旅游与OTT深度解析 · 五大热剧取景地与真实美食总整理',
        intro: '以清晰的六大目录系统整理：Netflix上线前后氛围180°反转的五大欧洲剧集名胜、街巷与真实餐厅，意大利/芬兰/德国深度取景解析，赵今麦与杨超越出海战绩、Netflix盈利引擎与欧洲旅游局引流策略，以及中国年轻人旅欧签证事实核查。',
        tocTitle: '📑 六大目录总览（点击直达对应章节）',
        tocItems: [
          { key: 'beforeAfter', num: '01', badge: '🍽️ 景点·美食', title: '五大剧集前后对比 · 真实餐厅', sub: '艾米丽 · 爱情翻译 · 眼泪女王 · 暴雪 · 太阳雨' },
          { key: 'italy', num: '02', badge: '🇮🇹 意大利', title: '《爱情怎么翻译？》四大路线与分流', sub: '锡耶纳 · 佩鲁贾 · 蒙塔尔奇诺 · ENIT' },
          { key: 'finland', num: '03', badge: '🇫🇮 芬兰', title: '《在暴雪时分》翻红排名与赫尔辛基', sub: '5,570万+小时 · Cafe Engel · 芬兰旅游局' },
          { key: 'germany', num: '04', badge: '🇩🇪 德国', title: '《眼泪女王》vs《太阳雨》1对1对比', sub: '5城全景 vs 柏林深耕 · DZT形象重塑' },
          { key: 'economics', num: '05', badge: '👑 影视经济', title: '主演战绩 · Netflix 33.3% · 旅游局', sub: '欧洲第一 · 广告盈利 · 旅游局三大法宝' },
          { key: 'visa', num: '06', badge: '🛂 签证核查', title: '旅欧中国年轻人身份与WHV真相', sub: '内地0欧洲WHV · 留学生 · 港澳台WHV' }
        ],
        allFilter: '✨ 查看全部5部剧',
        summaryTitle: '💡 六大目录核心要点速览',
        openFullGuide: '🌍 查看欧洲OTT与影视旅游六大目录 ➔',
        openBeforeAfter: '🍽️ 查看五大剧集景点·美食前后对比 ➔',
        italyPanelBadge: '🎬 OTT影视旅游特辑 · 意大利四大打卡路线与前后变化',
        countryCardBadge: '🎬 OTT取景地与真实餐厅笔记',
        shortcutLabel: '🎬 欧洲OTT · 五大剧集名胜与美食',
        tocLabel: '欧洲OTT影视打卡、美食对比与旅游经济（目录01—06）'
      }
    },

    beforeAfter: {
      ko: {
        heading: '01. 🗺️🍽️ [유럽 셋제팅 현지 팩트체크] 넷플릭스 공개 전후 분위기가 180도 바뀐 5대 드라마 속 유럽 명소 · 거리 · 실제 맛집',
        lead: '대상 작품 5선: ① 《에밀리, 파리에 가다》(프랑스) · ② 《이 사랑 통역 되나요?》(이탈리아) · ③ 《눈물의 여왕》(독일) · ④ 《재폭설시분》(핀란드) · ⑤ 《오늘은 태양비》(독일·체코·남프랑스)',
        tableHeaders: ['장소명 (위치)', '드라마 방영 전 분위기', '넷플릭스 공개 후 폭발적 변화'],
        takeawayTitle: '💡 한 줄 총정리',
        takeaway: '다섯 작품 모두 에펠탑·콜로세움·브란덴부르크 문 같은 뻔한 교과서 명소가 아니라, 에스트라파드 광장의 동네 빵집(《에밀리》) · 페루자의 밤 골목(《이사통》) · 포츠담 궁전 계단(《눈물의 여왕》) · 헬싱키 예술가들의 석조 카페(《재폭설시분》) · 베를린 슈프레 강변 다리(《오늘은 태양비》)처럼 현지인들만 알던 골목과 작은 카페·식당에 \'사랑의 서사\'를 입혀 전 세계 여행자들이 지도를 켜고 찾아가는 기적의 명소로 바꾸어 놓았습니다.',
        dramas: [
          {
            id: 'emily',
            chip: '🥐🇫🇷 에밀리, 파리에 가다',
            title: '1. 🥐🇫🇷 《에밀리, 파리에 가다 (Emily in Paris)》 — \'조용한 주택가 뒷골목\'이 전 세계 인증샷 1번지로!',
            intro: '오는 12월 24일 시즌 6 파이널로 6년 대장정을 마무리하는 이 드라마는, 에펠탑·루브르 같은 뻔한 랜드마크보다 파리 5구·1구의 조용한 동네 광장과 작은 빵집·식당의 운명을 가장 극적으로 바꿔놓았습니다.',
            rows: [
              ['에스트라파드 광장\n(Place de l\'Estrapade · 파리 5구)', '팡테옹 뒤편 라탱 지구의 조용한 현지인 주택가 작은 광장. 관광객 발길이 거의 없던 한적한 동네.', '에밀리의 아파트 외관(1번지)이 등장한 직후 파리에서 가장 붐비는 성지순례 1번지로 변신! 이른 아침부터 인증샷 줄이 늘어서 주민 보호 안내문까지 붙음.'],
              ['불랑제리 모데른\n(Boulangerie Moderne · 파리 5구)', '동네 주민들이 아침마다 바게트와 크루아상을 사 가던 소박한 동네 빵집.', '에밀리가 뺑 오 쇼콜라를 베어 물며 감탄한 뒤 오픈런이 터졌고, 이후 \'2026 파리 바게트 그랑프리\' 수상 명단에도 오르며 명실상부 파리 대표 베이커리로 등극!'],
              ['테라 네라\n(Terra Nera · 파리 5구)', '에스트라파드 광장 바로 옆 골목의 아담한 현지 이탈리안 레스토랑.', '극 중 셰프 가브리엘의 프렌치 레스토랑으로 나오며 전 세계 팬들이 몰려 사전 예약 없이는 입장 불가한 핫플로 변모 (드라마 팬을 위한 특별 메뉴까지 운영).'],
              ['발루아 광장\n(Place de Valois · 파리 1구)', '루브르 박물관 옆에 숨어 있어 현지 직장인들만 지나다니던 고즈넉한 안뜰 광장.', '에밀리의 마케팅 회사(Savoir · Agence Grateau) 외관과 광장 노천 카페가 방영되며 루브르 관람 후 필수 산책 코스로 급부상.']
            ]
          },
          {
            id: 'isatong',
            chip: '🍷🇮🇹 이 사랑 통역 되나요?',
            title: '2. 🍷🇮🇹 《이 사랑 통역 되나요? (이사통)》 — \'패키지 패싱 도시\'에서 토스카나·움브리아 낭만 성지로!',
            intro: '2026년 1월 공개된 《이사통》은 로마·피렌체에만 쏠려 있던 여행객들을 이탈리아 중부의 숨은 중세 도시와 골목, 와이너리로 끌어냈습니다.',
            rows: [
              ['페루자 \'11월 4일 광장\' & 골목 \'Via Appia\'\n(움브리아 주 Perugia)', '초콜릿 축제와 외국인 대학으로 유명한 조용한 중세 대학 도시. 한국·아시아 패키지 여행에서는 거의 들르지 않던 곳.', '혼자 떠난 차무희(고윤정)를 주호진(김선호)이 찾아가 밤새 거닐던 Via Appia 아치형 돌길 골목과 광장 대리석 분수가 방영 직후 이탈리아 최고 야경 인증 명소로 급부상!'],
              ['시에나 \'캄포 광장\' & 노천 카페\n(토스카나 주 Siena)', '피렌체 근교 당일치기로 1~2시간 스쳐 지나가던 중세 도시.', '극 중 \'로맨스 트립\' 촬영팀의 본거지로 10회 하이라이트까지 집중 조명되면서, 광장 주변 노천 카페에서 식사하며 1박 이상 머무는 체류형 관광객이 대폭 증가.'],
              ['몬탈치노 성채 & \'보르고 스토멘나노\'\n(Montalcino · Monteriggioni)', '와인 애호가들만 알음알음 찾아가던 조용한 언덕 마을과 프라이빗 농장.', '쭉 뻗은 사이프러스 나무길(보르고 스토멘나노)과 몬탈치노 성채 전망대가 폭발적 화제를 모으며 토스카나 와이너리 일일 투어 상품에 정식 편성됨.'],
              ['시비타 디 반뇨레쪼\n(Civita di Bagnoregio · 라치오 주)', '\'천공의 성 라퓨타\' 모델로 알음알음 알려진 외딴 절벽 마을.', '1회와 후반부 절벽을 잇는 긴 보행자 다리 장면이 전파를 타며 로마 근교 반나절 성지순례 1순위로 안착.']
            ]
          },
          {
            id: 'qot',
            chip: '🏰🇩🇪 눈물의 여왕',
            title: '3. 🏰🇩🇪 《눈물의 여왕》 — \'금융·출장 도시\'가 2030 로맨스 성지로 재탄생!',
            intro: '2024년 글로벌 신드롬을 일으킨 《눈물의 여왕》은 딱딱한 비즈니스 도시 이미지가 강했던 프랑크푸르트와 베를린 일대를 한류 로맨스 명소로 탈바꿈시켰습니다.',
            rows: [
              ['포츠담 \'상수시 궁전\' & 인근 식당 \'L\'Osteria Potsdam\'\n(독일 포츠담)', '베를린 여행객들이 반나절 코스로 조용히 산책하던 프로이센 왕실 여름 궁전.', '홍해인(김지원)·백현우(김수현)의 눈물의 재회·키스신이 찍힌 궁전 계단 테라스에 전 세계 팬들이 몰려 줄을 서서 사진을 찍는 명소가 되었고, 인근 레스토랑 L\'Osteria Potsdam 등 주변 식당가까지 한류 투어 식사 코스로 호황.'],
              ['프랑크푸르트 \'아이젤너 다리\' & \'Meral Imbiss\'\n(독일 프랑크푸르트 마인강)', '유럽 환승·금융 출장객들이 잠깐 들르던 보행자 철교와 강변 간이식당.', '두 사람이 자물쇠를 찾던 다리 난간과 백현우가 홀로 걷던 강변 산책로·간이식당(Meral Imbiss)이 방영 후 아시아·글로벌 여행객들의 필수 인증 코스로 급부상.'],
              ['베를린 \'오버바움 다리\' · \'베를린 돔(루스트가르텐)\' · \'AMRIT\'\n(독일 베를린)', '분단의 역사를 상징하는 붉은 벽돌 다리와 대성당 잔디밭.', '해인과 현우의 애틋한 데이트·회상 씬이 담긴 오버바움 다리, 베를린 돔 앞 잔디밭, 쇠네베르크 맛집 AMRIT, 호텔 드 롬(Hotel de Rome) 루프탑까지 젊은 커플들의 로맨스 루트로 재발견됨.']
            ]
          },
          {
            id: 'snowstorm',
            chip: '❄️🇫🇮 재폭설시분',
            title: '4. ❄️🇫🇮 《재폭설시분》 — 오로라에만 쏠리던 핀란드에 \'헬싱키 겨울 카페·펍 성지\'를 열다!',
            intro: '2024년 2월 공개 후 올해 9월 조금맥(《무가체대》) 열풍으로 역주행한 《재폭설시분》은, 북부 라플란드(산타 마을)에 가려져 있던 수도 헬싱키 도심의 카페와 당구 펍을 전 세계 팬들의 성지로 만들었습니다.',
            rows: [
              ['카페 엥겔 (Cafe Engel)\n(헬싱키 원로원 광장 앞)', '헬싱키 대성당 맞은편 오래된 석조 건물 1층에서 현지 예술가와 주민들이 조용히 커피를 마시던 고풍스러운 아지트.', '린이양(오뢰)의 생일날 인궈(조금맥)와 마주 앉아 커피를 마신 장면 이후, 폭설 내리는 창가 자리에 앉기 위해 전 세계 중드 팬들이 찾아가는 헬싱키 1순위 카페로 등극!'],
              ['라빈톨라 메세니우스 (Ravintola Messenius)\n(헬싱키 퇴울뢰 지구)', '관광 중심지에서 살짝 벗어난 주거 지역에서 현지인들이 찾던 유서 깊은 정통 레스토랑·바.', '린이양이 인궈에게 술을 건네며 설레는 분위기를 만든 공간으로 알려지면서, 해외 여행객들이 일부러 트램을 타고 찾아가는 숨은 로컬 성지로 변신.'],
              ['바 채플린 (Bar Chaplin)\n(헬싱키 캄피 지구)', '현지 직장인과 학생들이 퇴근 후 맥주를 마시며 당구를 치던 동네 펍.', '두 사람이 함께 당구를 치며 감정을 쌓은 린이양의 단골 아지트로 등장한 뒤, "헬싱키에 가면 꼭 들러 당구 한 게임 쳐야 하는 성지"로 입소문 폭발!']
            ]
          },
          {
            id: 'sunshower',
            chip: '🌧️☀️🇩🇪 오늘은 태양비',
            title: '5. 🌧️☀️🇩🇪 《오늘은 태양비》 — \'역사 박물관 도시 베를린\'을 감성 야경 산책 도시로!',
            intro: '2026년 11월 공개되어 브라질·태국·한국을 휩쓴 《오늘은 태양비》는 후반부 해외 로케이션으로 독일 베를린(및 체코 프라하·남프랑스 일부)의 겨울 밤거리를 담아내며, 기존의 무거운 베를린 이미지를 청춘·어른들의 감성 로맨스 야경 도시로 바꿔놓았습니다.',
            rows: [
              ['베를린 슈프레 강변 다리 & 야경 산책로\n(미테 지구 · 박물관섬 인근 강변)', '낮에는 박물관 관람객들이 지나가고, 밤에는 현지인들이 조용히 조깅하거나 산책하던 차분한 강변길.', '정위(양초월)와 천옌저우(동사성)가 코트 깃을 여미며 마주 서던 강변 다리와 가로등 야경 씬이 폭발적인 화제를 모으면서, 밤 시간대 커플·혼행족들이 드라마 구도대로 사진을 찍는 새로운 야경 스팟으로 급부상!'],
              ['베를린 돔 일대 거리 & 슈프레 강변 카페\n(Berliner Dom 주변)', '《눈물의 여왕》으로 한 차례 주목받았던 베를린 중심부 문화지구.', '《눈물의 여왕》에 이어 《오늘은 태양비》까지 연달아 배경이 되면서, 강변 노천·테라스 카페와 베를린 돔 일대가 한·중 드라마 팬들이 동시에 겹치는 \'베를린 2관왕 성지순례 코스\'로 굳어짐.'],
              ['프라하 구시가지 골목 & 남프랑스 외경\n(체코 프라하 · 프랑스 남부)', '유럽 대표 관광지이지만 한국·중국 최신 현대극 배경으로는 드물던 곳.', '베를린과 함께 촬영된 프라하의 고즈넉한 밤거리와 남프랑스 풍경이 숏폼(릴스·쇼츠)을 타고 퍼지며 겨울·초봄 유럽 감성 여행지로 동반 각광.']
            ]
          }
        ]
      },
      en: {
        heading: '01. 🗺️🍽️ [Europe Set-Jetting On-Site Fact-Check] 5 Dramas That Flipped European Streets, Spots & Real Eateries 180°',
        lead: 'Featured 5 Dramas: ① Emily in Paris (France) · ② Can This Love Be Translated? (Italy) · ③ Queen of Tears (Germany) · ④ Amidst a Snowstorm of Love (Finland) · ⑤ Today\'s Sunshower (Germany · Czechia · Southern France)',
        tableHeaders: ['Place (Location)', 'Vibe Before Broadcast', 'Explosive Shift After Netflix'],
        takeawayTitle: '💡 One-Line Summary',
        takeaway: 'Rather than textbook landmarks like the Eiffel Tower, Colosseum, or Brandenburg Gate, all five dramas wrapped love stories around local corners—a neighborhood bakery on Place de l\'Estrapade (Emily), Perugia\'s night alleys (Can This Love Be Translated?), Potsdam\'s palace steps (Queen of Tears), an artists\' stone café in Helsinki (Snowstorm of Love), and Berlin\'s Spree River bridges (Today\'s Sunshower)—turning quiet local haunts into bucket-list map pins worldwide.',
        dramas: [
          {
            id: 'emily',
            chip: '🥐🇫🇷 Emily in Paris',
            title: '1. 🥐🇫🇷 Emily in Paris — Quiet Residential Backstreets Turned Global Photo Ground Zero!',
            intro: 'Wrapping up its 6-year run with the Season 6 finale on December 24, this series dramatically transformed quiet neighborhood squares, bakeries, and eateries in Paris\'s 5th and 1st arrondissements far more than obvious icons like the Eiffel Tower or Louvre.',
            rows: [
              ['Place de l\'Estrapade\n(Paris 5th Arrondissement)', 'A quiet local residential square behind the Panthéon in the Latin Quarter with minimal tourist foot traffic.', 'Became Paris\'s #1 pilgrimage spot immediately after appearing as Emily\'s apartment (#1)—morning photo lines grew so long that resident-respect notices were posted.'],
              ['Boulangerie Moderne\n(Paris 5th Arrondissement)', 'A modest neighborhood bakery where locals picked up morning baguettes and croissants.', 'Morning queues exploded after Emily raved over its pain au chocolat; later honored in the 2026 Grand Prix de la Baguette de Paris, cementing its status as a signature Parisian bakery.'],
              ['Terra Nera\n(Paris 5th Arrondissement)', 'An intimate local Italian restaurant tucked right off Place de l\'Estrapade.', 'Cast as Chef Gabriel\'s French restaurant, it drew fans worldwide and became impossible to enter without advance booking—even launching a special drama-themed menu.'],
              ['Place de Valois\n(Paris 1st Arrondissement)', 'A serene courtyard tucked beside the Louvre, mostly crossed by local office workers.', 'Featured as Emily\'s agency (Savoir / Agence Grateau) and courtyard café, surging as an essential post-Louvre stroll.']
            ]
          },
          {
            id: 'isatong',
            chip: '🍷🇮🇹 Can This Love Be Translated?',
            title: '2. 🍷🇮🇹 Can This Love Be Translated? — From "Package-Skipped Towns" to Tuscan & Umbrian Romance Hubs!',
            intro: 'Premiering in January 2026, the series drew travelers away from Rome and Florence into central Italy\'s hidden medieval towns, stone alleys, and cypress wineries.',
            rows: [
              ['Perugia Piazza IV Novembre & Via Appia\n(Perugia, Umbria)', 'A tranquil medieval university town known for chocolate festivals and its university for foreigners—rarely on Asian group tours.', 'Via Appia\'s arched stone lane and the marble piazza fountain where Joo Ho-jin walks all night with Cha Mu-hee skyrocketed into Italy\'s top night-view photo spots.'],
              ['Siena Piazza del Campo & Outdoor Cafés\n(Siena, Tuscany)', 'A medieval city most visitors only skimmed on a 1–2 hour day trip from Florence.', 'Spotlit as the Romance Trip crew base through Episode 10\'s climax, driving a surge in overnight travelers dining at the square\'s terrace cafés.'],
              ['Montalcino Fortress & Borgo Stomennano\n(Montalcino · Monteriggioni)', 'A quiet hilltop wine town and private estate known mostly to wine aficionados.', 'Borgo Stomennano\'s sweeping cypress avenue and Montalcino\'s fortress lookout went viral, becoming an official stop on Tuscan winery day tours.'],
              ['Civita di Bagnoregio\n(Lazio)', 'A secluded cliffside village whispered about as an inspiration for Castle in the Sky.', 'After its dramatic cliff pedestrian bridge starred in Episode 1 and late episodes, it cemented its place as the #1 half-day pilgrimage near Rome.']
            ]
          },
          {
            id: 'qot',
            chip: '🏰🇩🇪 Queen of Tears',
            title: '3. 🏰🇩🇪 Queen of Tears — Turning Business & Transit Hubs into 2030 Romance Icons!',
            intro: 'The 2024 global hit reimagined Frankfurt and Berlin—once seen mainly as stiff finance and transit hubs—as dream K-drama romance destinations.',
            rows: [
              ['Potsdam Sanssouci Palace & L\'Osteria Potsdam\n(Potsdam, Germany)', 'A tranquil Prussian royal summer palace enjoyed on half-day strolls from Berlin.', 'The palace terrace steps where Hong Hae-in and Baek Hyun-woo shared their tearful reunion kiss drew global photo queues, boosting nearby eateries like L\'Osteria Potsdam as Hallyu tour dining stops.'],
              ['Frankfurt Eiserner Steg & Meral Imbiss\n(Main River, Frankfurt)', 'A pedestrian iron footbridge and riverside snack stand frequented by layover and business travelers.', 'The love-lock railing and the riverside kebab stand (Meral Imbiss) where Hyun-woo walked alone became mandatory check-in stops for Asian and global fans.'],
              ['Berlin Oberbaum Bridge · Berlin Dom (Lustgarten) · AMRIT\n(Berlin, Germany)', 'A historic red-brick bridge symbolizing Berlin\'s division and the cathedral lawn.', 'Oberbaum Bridge, Lustgarten lawn, Schöneberg restaurant AMRIT, and Hotel de Rome\'s rooftop were rediscovered as a romantic couple itinerary.']
            ]
          },
          {
            id: 'snowstorm',
            chip: '❄️🇫🇮 Snowstorm of Love',
            title: '4. ❄️🇫🇮 Amidst a Snowstorm of Love — Opening Helsinki Winter Café & Billiard Pub Pilgrimages!',
            intro: 'Released in Feb 2024 and resurging in Sep 2026 via Zhao Jinmai\'s Irreplaceable boom, the drama turned downtown Helsinki\'s cafés and pubs—long overshadowed by Lapland\'s aurora—into global fan sanctuaries.',
            rows: [
              ['Cafe Engel\n(Opposite Helsinki Senate Square)', 'A storied stone-building café across from Helsinki Cathedral favored quietly by local artists and residents.', 'After Lin Yiyang\'s birthday coffee scene with Yin Guo, its snowy window tables became Helsinki\'s #1 café pilgrimage for C-drama fans worldwide.'],
              ['Ravintola Messenius\n(Töölö District, Helsinki)', 'A classic neighborhood restaurant-bar slightly outside the main tourist center.', 'Known for the heartwarming drink scene between Lin Yiyang and Yin Guo, overseas fans now deliberately ride the tram here as a hidden local gem.'],
              ['Bar Chaplin\n(Kamppi District, Helsinki)', 'A neighborhood pub where local office workers and students played pool over after-work beers.', 'Featured as Lin Yiyang\'s regular billiard hangout where the leads grew close, triggering huge buzz as a "must-play pool spot in Helsinki."']
            ]
          },
          {
            id: 'sunshower',
            chip: '🌧️☀️🇩🇪 Today\'s Sunshower',
            title: '5. 🌧️☀️🇩🇪 Today\'s Sunshower — Reimagining Museum-Heavy Berlin as a Romantic Night-Walk City!',
            intro: 'Sweeping Brazil, Thailand, and Korea after its Nov 2026 release, Today\'s Sunshower filmed late-arc winter nights in Berlin (plus Prague and Southern France), giving Berlin a fresh youth-romance night aura.',
            rows: [
              ['Spree River Bridges & Night Promenade\n(Mitte · Near Museum Island)', 'A calm riverside path busy with museum-goers by day and quiet local joggers at night.', 'After Zheng Yu (Yang Chaoyue) and Chen Yanzhou (Dong Sicheng) stood facing each other in winter coats beneath bridge lamps, couples and solo travelers flocked at night to recreate the exact shots.'],
              ['Berliner Dom Streets & Spree Terrace Cafés\n(Around Berliner Dom)', 'Central Berlin\'s cultural district previously highlighted by Queen of Tears.', 'Back-to-back appearances in Queen of Tears and Today\'s Sunshower cemented the cathedral area and riverside cafés as Berlin\'s "Double-Crown K-/C-Drama Pilgrimage Route."'],
              ['Prague Old Town Alleys & Southern France Exteriors\n(Prague, Czechia · Southern France)', 'Major European tourist draws, yet rarely cast in recent Korean or Chinese contemporary romances.', 'Quiet Prague night streets and Southern French vistas filmed alongside Berlin spread rapidly via Reels and Shorts, boosting winter and early-spring romantic travel.']
            ]
          }
        ]
      },
      ja: {
        heading: '01. 🗺️🍽️ 【欧州ロケ地現地検証】Netflix配信前後で180度変わった5大ドラマの欧州名所・通り・実在グルメ',
        lead: '対象5作品：①『エミリー、パリへ行く』（仏）・②『この恋、通訳できますか？』（伊）・③『涙の女王』（独）・④『在暴雪時分』（芬）・⑤『今日はお天気雨』（独・チェコ・南仏）',
        tableHeaders: ['スポット名（場所）', 'ドラマ配信前の雰囲気', 'Netflix配信後の爆発的変化'],
        takeawayTitle: '💡 一行総まとめ',
        takeaway: '5作品ともエッフェル塔やコロッセオのような定番名所ではなく、エストラパード広場の町のパン屋（『エミリー』）、ペルージャの夜の路地（『この恋、通訳』）、ポツダム宮殿の階段（『涙の女王』）、ヘルシンキの石造カフェ（『在暴雪時分』）、ベルリンのシュプレー川沿いの橋（『今日はお天気雨』）など地元密着の空間に恋の物語を重ね、世界中の旅人が地図を開いて訪れる名所へと変えました。',
        dramas: [
          {
            id: 'emily',
            chip: '🥐🇫🇷 エミリー、パリへ行く',
            title: '1. 🥐🇫🇷 『エミリー、パリへ行く』— 静かな住宅街の裏路地が世界屈指の撮影地へ！',
            intro: '12月24日のシーズン6フィナーレで6年の歴史を締めくくる本作は、エッフェル塔よりもパリ5区・1区の静かな広場や町のパン屋・レストランの運命を劇的に変えました。',
            rows: [
              ['エストラパード広場\n（Place de l\'Estrapade・パリ5区）', 'パンテオン裏手のラテン地区にある静かな地元住宅街の小広場。観光客はほぼ訪れなかった。', 'エミリーのアパート外観（1番地）登場直後からパリ屈指の聖地へ変貌。早朝から撮影列ができ住民配慮の案内板まで設置。'],
              ['ブーランジェリー・モデルヌ\n（Boulangerie Moderne・パリ5区）', '地元住民が毎朝バゲットやクロワッサンを買う素朴な町のパン屋。', 'エミリーがパン・オ・ショコラを絶賛して開店前から行列が爆発。「2026年パリ・バゲットグランプリ」受賞リスト入りも果たし代表店へ。'],
              ['テラ・ネラ\n（Terra Nera・パリ5区）', 'エストラパード広場すぐ脇のこぢんまりした地元イタリアン。', 'ガブリエルのフレンチレストラン設定で世界からファンが殺到し、事前予約必須の人気店へ（ドラマ特別メニューも展開）。'],
              ['ヴァロワ広場\n（Place de Valois・パリ1区）', 'ルーヴル美術館横に隠れ、地元の会社員だけが通る静かな中庭広場。', 'エミリーの勤務先（Savoir・Agence Grateau）外観とテラスカフェが話題になり、ルーヴル鑑賞後の定番散策コースに急浮上。']
            ]
          },
          {
            id: 'isatong',
            chip: '🍷🇮🇹 この恋、通訳できますか？',
            title: '2. 🍷🇮🇹 『この恋、通訳できますか？』— 「通過都市」からトスカーナ・ウンブリアのロマンス聖地へ！',
            intro: '2026年1月配信の本作は、ローマ・フィレンツェ集中だった旅行者をイタリア中部の隠れた中世都市・路地・ワイナリーへ導きました。',
            rows: [
              ['ペルージャ「11月4日広場」＆路地「Via Appia」\n（ウンブリア州 Perugia）', 'チョコ祭りと外国人大学で知られる静かな中世大学都市。アジア団体ツアーではほぼ不経由。', 'チャ・ムヒを訪ねたチュ・ホジンが夜通し歩いたVia Appiaの石畳アーチ路地と大理石噴水が、配信直後からイタリア屈指の夜景スポットに急浮上。'],
              ['シエナ「カンポ広場」＆テラスカフェ\n（トスカーナ州 Siena）', 'フィレンツェから日帰りで1〜2時間立ち寄るだけだった中世都市。', '劇中ロケ拠点として第10話ハイライトまで映り、広場カフェで食事しながら1泊以上滞在する旅行者が大幅増加。'],
              ['モンタルチーノ城塞＆「Borgo Stomennano」\n（Montalcino・Monteriggioni）', 'ワイン好きだけが知る静かな丘の町とプライベート農園。', '真っすぐな糸杉並木（Borgo Stomennano）と城塞展望台が大きな話題を呼び、トスカーナのワイナリー日帰りツアーに正式組み込み。'],
              ['チヴィタ・ディ・バーニョレージョ\n（Civita di Bagnoregio・ラツィオ州）', '『天空の城ラピュタ』のモデルとして知る人ぞ知る崖の上の村。', '第1話と後半の長い歩行者橋シーンが反響を呼び、ローマ近郊半日聖地巡礼の筆頭として定着。']
            ]
          },
          {
            id: 'qot',
            chip: '🏰🇩🇪 涙の女王',
            title: '3. 🏰🇩🇪 『涙の女王』— 金融・出張都市が20〜30代ロマンス聖地へ再生！',
            intro: '2024年に世界的ブームを巻き起こした本作は、硬いビジネス都市の印象が強かったフランクフルトとベルリン周辺を韓流ロマンス名所へ変貌させました。',
            rows: [
              ['ポツダム「サンスーシ宮殿」＆近隣店「L\'Osteria Potsdam」\n（ドイツ・ポツダム）', 'ベルリン滞在客が半日で静かに散策していたプロイセン王室の夏の離宮。', 'ヘインとヒョヌの涙の再会・キスシーンが撮られた階段テラスに撮影列ができ、近隣のL\'Osteria Potsdamなど周辺飲食店も韓流ツアーで活況。'],
              ['フランクフルト「アイゼルナー橋」＆「Meral Imbiss」\n（フランクフルト・マイン川）', '乗継客や金融出張者が軽く立ち寄る歩行者鉄橋と川辺の軽食スタンド。', '南京錠を探す欄干やヒョヌが一人で歩いた川沿い遊歩道・Meral Imbissがアジア・海外旅行者の必須打卡コースに急浮上。'],
              ['ベルリン「オーバーバウム橋」・ベルリン大聖堂（ルストガルテン）・「AMRIT」\n（ドイツ・ベルリン）', '分断の歴史を象徴する赤レンガ橋と大聖堂前芝生。', '思い出のデート場面のオーバーバウム橋、大聖堂前芝生、シェーネベルクの人気店AMRIT、Hotel de Rome屋上までカップル向けルートとして再発見。']
            ]
          },
          {
            id: 'snowstorm',
            chip: '❄️🇫🇮 在暴雪時分',
            title: '4. ❄️🇫🇮 『在暴雪時分』— オーロラ一極のフィンランドに「ヘルシンキ冬カフェ＆パブ聖地」を開拓！',
            intro: '2024年2月配信後、2026年9月の趙今麦（『無可替代』）ブームで逆走ヒットした本作は、ラップランドに隠れていたヘルシンキ都心のカフェとビリヤードパブを世界の聖地に押し上げました。',
            rows: [
              ['カフェ・エンゲル（Cafe Engel）\n（ヘルシンキ元老院広場前）', 'ヘルシンキ大聖堂向かいの古い石造建物1階で地元芸術家や住民が静かに珈琲を楽しむ老舗。', '林亦揚の誕生日に殷果と向かい合って珈琲を飲んだ場面以降、雪降る窓際席を求めて世界中の華流ファンが訪れるヘルシンキ1位カフェに。'],
              ['ラヴィントラ・メセニウス（Ravintola Messenius）\n（ヘルシンキ・トーロ地区）', '観光中心部から少し離れた住宅街で地元客に愛される老舗レストラン＆バー。', '林亦揚が殷果に酒を差し出すときめきシーンの舞台として知られ、海外客がわざわざトラムで訪れる隠れローカル聖地へ。'],
              ['バー・チャップリン（Bar Chaplin）\n（ヘルシンキ・カンピ地区）', '地元の会社員や学生が仕事帰りにビール片手でビリヤードを楽しむ町パブ。', '2人がビリヤードで距離を縮める常連店として登場し、「ヘルシンキに行ったら必ず1ゲーム打つ聖地」として口コミ爆発。']
            ]
          },
          {
            id: 'sunshower',
            chip: '🌧️☀️🇩🇪 今日はお天気雨',
            title: '5. 🌧️☀️🇩🇪 『今日はお天気雨』— 歴史博物館都市ベルリンを感性夜景散歩の街へ！',
            intro: '2026年11月配信でブラジル・タイ・韓国を席巻した本作は、後半ロケでドイツ・ベルリン（およびプラハ・南仏一部）の冬の夜街を描き、ベルリンの印象をロマンティックな夜景都市へ刷新しました。',
            rows: [
              ['ベルリン・シュプレー川沿いの橋＆夜景歩道\n（ミッテ地区・博物館島付近）', '昼は博物館客が通り、夜は地元住民が静かにジョギング・散歩する落ち着いた川沿い。', '鄭雨（楊超越）と陳硯周（董思成）がコートの襟を立てて向き合う夜景シーンが大反響を呼び、夜に同じ構図で撮る新夜景スポットへ急浮上。'],
              ['ベルリン大聖堂周辺＆シュプレー川沿いカフェ\n（Berliner Dom 周辺）', '『涙の女王』で一度注目を集めたベルリン中心部の文化地区。', '『涙の女王』と『今日はお天気雨』の連続舞台となり、川辺のテラスカフェと大聖堂周辺が韓中ドラマ双方のファンが重なる「ベルリン二冠聖地コース」に定着。'],
              ['プラハ旧市街の路地＆南仏外観\n（チェコ・プラハ／南フランス）', '欧州屈指の観光地ながら近年の韓中現代劇ロケ地としては珍しかったエリア。', 'ベルリンと併せて撮影されたプラハの静かな夜道や南仏風景がショート動画（Reels・Shorts）で拡散し、冬〜初春の感性旅先として同時注目。']
            ]
          }
        ]
      },
      zh: {
        heading: '01. 🗺️🍽️ 【欧洲影视旅游实地核查】Netflix上线前后氛围180°反转的五大热剧欧洲名胜、街巷与真实餐厅',
        lead: '五大代表剧集：①《艾米丽在巴黎》（法国）· ②《爱情怎么翻译？》（意大利）· ③《眼泪女王》（德国）· ④《在暴雪时分》（芬兰）· ⑤《今天是太阳雨》（德国·捷克·南法）',
        tableHeaders: ['地点名称（位置）', '剧集播出前氛围', 'Netflix上线后的爆发性变化'],
        takeawayTitle: '💡 一句话总总结',
        takeaway: '五部作品并非主打埃菲尔铁塔、斗兽场或勃兰登堡门等传统地标，而是把爱情叙事注入埃斯特拉帕德广场社区面包店（《艾米丽》）、佩鲁贾夜巷（《爱情怎么翻译？》）、波茨坦宫殿台阶（《眼泪女王》）、赫尔辛基石砌老咖啡馆（《在暴雪时分》）与柏林施普雷河桥（《今天是太阳雨》）等本地街角与小店，让全球旅人打开地图专程打卡。',
        dramas: [
          {
            id: 'emily',
            chip: '🥐🇫🇷 艾米丽在巴黎',
            title: '1. 🥐🇫🇷 《艾米丽在巴黎（Emily in Paris）》— 安静社区后巷变身全球打卡第一站！',
            intro: '将于12月24日迎来第6季大结局、为六年长跑画下句点的该剧，相比铁塔与卢浮宫，更彻底改写了巴黎第5区与第1区安静小广场、面包店与小馆子的命运。',
            rows: [
              ['埃斯特拉帕德广场\n（Place de l\'Estrapade · 巴黎5区）', '先贤祠后方拉丁区的安静本地住宅小广场，极少有游客涉足。', '作为艾米丽公寓（1号）外观出镜后瞬间成为巴黎最拥挤的打卡第一站，清晨便排起拍照长队，甚至贴出保护居民提示牌。'],
              ['现代面包店\n（Boulangerie Moderne · 巴黎5区）', '当地居民每天清晨买法棍和可颂的朴素社区面包坊。', '艾米丽咬下巧克力面包惊叹后引爆开门排长队，此后更入选“2026巴黎法棍大奖赛”获奖榜单，跻身巴黎代表性名店。'],
              ['Terra Nera 餐厅\n（巴黎5区）', '紧邻埃斯特拉帕德广场小巷的精致本地意大利小馆。', '在剧中化身厨师加百列的法餐厅，吸引全球粉丝涌入，变为不提前预订难入座的热门地（还推出了剧迷限定套餐）。'],
              ['瓦卢瓦广场\n（Place de Valois · 巴黎1区）', '藏身卢浮宫旁、仅本地上班族穿行的静谧内庭广场。', '作为艾米丽营销公司（Savoir / Agence Grateau）外景与露天咖啡座出圈，成为逛完卢浮宫后的必走散步路线。']
            ]
          },
          {
            id: 'isatong',
            chip: '🍷🇮🇹 爱情怎么翻译？',
            title: '2. 🍷🇮🇹 《爱情怎么翻译？》— 从“跟团游跳过的小城”跃升托斯卡纳·翁布里亚浪漫圣地！',
            intro: '2026年1月上线的该剧成功把原本集中于罗马与佛罗伦萨的客流，引向意大利中部宝藏中世纪小城、古巷与酒庄。',
            rows: [
              ['佩鲁贾“11月4日广场”与古巷“Via Appia”\n（翁布里亚大区 Perugia）', '以巧克力节和外国人大学闻名的安静大学城，亚洲常规跟团游几乎不安排。', '周浩镇寻访车茂熙并彻夜漫步的Via Appia拱形石巷与广场大理石喷泉在播后迅速跃升意大利顶级夜景打卡点。'],
              ['锡耶纳“田野广场”与露天咖啡馆\n（托斯卡纳大区 Siena）', '以往多为从佛罗伦萨出发仅停留1—2小时的过境一日游小城。', '作为剧中拍摄据点一路拍到第10集高潮，带动广场露天餐吧消费及住宿1晚以上的深度留宿游客大增。'],
              ['蒙塔尔奇诺古堡与“Borgo Stomennano”\n（Montalcino · Monteriggioni）', '过去多为资深红酒爱好者低调探访的山城与私人庄园。', '笔直柏树大道（Borgo Stomennano）与古堡观景台引爆话题，正式纳入托斯卡纳酒庄一日游常规线路。'],
              ['白露里治奥古城\n（Civita di Bagnoregio · 拉齐奥大区）', '被传为《天空之城》原型、相对偏远的悬崖古城。', '第1集与后半段悬崖长步行桥画面走红后，稳居罗马周边半日游打卡首选。']
            ]
          },
          {
            id: 'qot',
            chip: '🏰🇩🇪 眼泪女王',
            title: '3. 🏰🇩🇪 《眼泪女王》— 金融与商旅之城蜕变为20—30岁浪漫打卡地！',
            intro: '2024年席卷全球的《眼泪女王》将原本偏硬朗商务印象的法兰克福与柏林周边，重塑为韩流纯爱打卡热点。',
            rows: [
              ['波茨坦“无忧宫”与周边餐厅“L\'Osteria Potsdam”\n（德国波茨坦）', '柏林游客半日安静散步的普鲁士王室夏宫。', '洪海仁与白贤宇含泪重逢与吻戏拍摄地宫殿台阶露台大排拍照长队，周边L\'Osteria Potsdam等餐厅亦成韩流游热门用餐点。'],
              ['法兰克福“铁桥（Eiserner Steg）”与“Meral Imbiss”\n（法兰克福美因河）', '欧洲转机及金融商旅人士顺路经过的步行铁桥与河畔简餐店。', '两人寻找爱情锁的桥栏以及白贤宇独行河畔步道与烤肉小店Meral Imbiss播后跃升亚裔与国际游客必去打卡点。'],
              ['柏林“奥伯鲍姆桥” · 柏林大教堂（卢斯特花园） · “AMRIT”\n（德国柏林）', '象征历史分裂的红砖大桥与大教堂草坪。', '承载甜蜜约会与回忆戏份的奥伯鲍姆桥、大教堂草坪、舍讷贝格美食店AMRIT乃至Hotel de Rome屋顶露台均成年轻情侣浪漫路线。']
            ]
          },
          {
            id: 'snowstorm',
            chip: '❄️🇫🇮 在暴雪时分',
            title: '4. ❄️🇫🇮 《在暴雪时分》— 在极光主导的芬兰开辟“赫尔辛基冬日咖啡与台球酒吧路线”！',
            intro: '2024年2月上线、2026年9月借赵今麦《无可替代》热潮翻红的《在暴雪时分》，让曾被拉普兰极光掩盖的首都赫尔辛基老咖啡馆与台球酒吧成为全球剧迷圣地。',
            rows: [
              ['Cafe Engel 咖啡馆\n（赫尔辛基参议院广场对面）', '赫尔辛基大教堂对面古老石屋一楼，本地艺术家与居民安静喝咖啡的复古据点。', '林亦扬生日当天与殷果对坐喝咖啡的名场面后，窗外大雪景致的靠窗位成为全球华语剧迷赴赫尔辛基必排第一咖啡馆。'],
              ['Ravintola Messenius 餐厅酒吧\n（赫尔辛基 Töölö 区）', '略离核心景区、深受本地居民喜爱的历史老牌餐厅酒吧。', '因林亦扬递酒心动名场面走红，海外游客专程乘有轨电车前来探访这处宝藏本地据点。'],
              ['Bar Chaplin 台球酒吧\n（赫尔辛基 Kamppi 区）', '当地上班族与学生下班后边喝啤酒边打台球的社区酒吧。', '作为林亦扬常去、两人打球升温感情的据点亮相后，迅速成为“去赫尔辛基必须打一局台球”的热门圣地。']
            ]
          },
          {
            id: 'sunshower',
            chip: '🌧️☀️🇩🇪 今天是太阳雨',
            title: '5. 🌧️☀️🇩🇪 《今天是太阳雨》— 把“历史博物馆之城柏林”化作治愈夜景漫步之都！',
            intro: '2026年11月上线横扫巴西、泰国与韩国的《今天是太阳雨》，以后半段德国柏林（及捷克布拉格、南法部分外景）冬夜街景彻底刷新了柏林的沉重刻板印象。',
            rows: [
              ['柏林施普雷河桥与夜景步道\n（米特区 · 博物馆岛附近河畔）', '白天博物馆游客往来、夜间以本地居民安静慢跑散步为主的河滨道。', '郑雨（杨超越）与陈砚周（董思成）竖起大衣领在河桥路灯下相望的夜景戏爆火，成为夜间情侣与独行客按剧中构图拍照的新晋圣地。'],
              ['柏林大教堂周边街区与施普雷河畔咖啡馆\n（Berliner Dom 周边）', '此前因《眼泪女王》已收获一波关注的柏林中心文化带。', '接连亮相《眼泪女王》与《今天是太阳雨》，河畔露台咖啡馆与大教堂街区坐实韩中剧迷双重交汇的“柏林双冠打卡路线”。'],
              ['布拉格老城街巷与南法外景\n（捷克布拉格 · 法国南部）', '欧洲知名旅游地，但较少作为近年韩中现代都市剧取景地。', '与柏林同期取景的布拉格静谧夜巷及南法风光借短视频（Reels/Shorts）扩散，同步带火冬春欧洲氛围感旅行。']
            ]
          }
        ]
      }
    },

    italy: {
      ko: {
        heading: '02. 🇮🇹 《이 사랑 통역 되나요?》(이사통) 방영 후 이탈리아 관광지 변화',
        lead: '2026년 1월 16일 공개된 김선호·고윤정 주연의 《이 사랑 통역 되나요?》는 로마·피렌체·베네치아 같은 뻔한 대도시 중심이었던 기존 한국·아시아 여행객들의 이탈리아 동선을 토스카나·움브리아·라치오의 중세 중소도시로 완전히 분산시킨 일등 공신이 되었습니다.',
        routesTitle: '🗺️ 관광객이 몰린 \'이사통 이탈리아 4대 성지순례 루트\'',
        routes: [
          {
            region: '토스카나 · Siena',
            title: '토스카나 시에나 (Siena) — 캄포 광장 & 만자 탑 · 시에나 두오모 · 노천 카페',
            desc: '기존 피렌체 근교 1~2시간 당일치기 도시에서, 극 중 로맨스 트립 촬영팀의 거점이자 10회 하이라이트 무대로 부각되며 광장 노천 카페에서 식사하고 1박 이상 머무는 체류형 관광객과 인증샷 팬이 대폭 증가했습니다.'
          },
          {
            region: '움브리아 · Perugia',
            title: '움브리아 페루자 (Perugia) — 11월 4일 광장 & Via Appia',
            desc: '기존 한국·아시아 패키지에서 거의 들르지 않던 중세 대학 도시였으나, 차무희(고윤정)를 찾아간 주호진(김선호)이 밤새 거닐던 Via Appia 아치형 돌길 골목과 광장 대리석 분수가 이탈리아 최고 야경 성지순례 코스로 급부상했습니다.'
          },
          {
            region: '토스카나 · Montalcino · Monteriggioni',
            title: '몬탈치노 성채 & 사이프러스길 와이너리 (\'보르고 스토멘나노\')',
            desc: '와인 애호가들만 알던 언덕 마을과 프라이빗 농장이 성채 전망 포인트와 쭉 뻗은 사이프러스 나무길로 화제를 모으며, 토스카나 와이너리 일일 투어 상품에 \'이사통 촬영지 투어\'로 정식 편성되었습니다.'
          },
          {
            region: '라치오 · Civita di Bagnoregio',
            title: '라치오 시비타 디 반뇨레쪼 (Civita di Bagnoregio)',
            desc: '\'천공의 성 라퓨타\' 모델로 알음알음 알려졌던 외딴 절벽 마을이 1회와 후반부 긴 보행자 다리 장면 덕분에 로마 근교 반나절 성지순례 1순위로 안착했습니다.'
          }
        ],
        dmoTitle: '🏛️ 이탈리아 관광청(ENIT · Visit Tuscany / Visit Umbria)의 \'황금 분산 효과\'',
        dmoDesc: '이탈리아 관광청의 최대 골칫거리는 로마·피렌체·베네치아에만 관광객이 몰리는 \'오버투어리즘(과잉 관광)\'이었습니다. 《이 사랑 통역 되나요?》가 토스카나 시에나·몬탈치노, 움브리아 페루자, 라치오 언덕 마을의 중세 야경을 전 세계에 각인시키면서, 아시아·글로벌 여행객들이 지방 중소도시에서 숙박·와이너리·식당 소비를 늘리는 황금 분산 효과를 만들어냈습니다.'
      },
      en: {
        heading: '02. 🇮🇹 How Italian Tourism Shifted After Can This Love Be Translated?',
        lead: 'Released on January 16, 2026 and starring Kim Seon-ho and Go Youn-jung, Can This Love Be Translated? became the key catalyst shifting Korean and Asian travelers beyond Rome, Florence, and Venice into medieval towns across Tuscany, Umbria, and Lazio.',
        routesTitle: '🗺️ The 4 Breakout Italian Pilgrimage Routes',
        routes: [
          {
            region: 'Tuscany · Siena',
            title: 'Siena — Piazza del Campo, Torre del Mangia, Siena Duomo & Terrace Cafés',
            desc: 'Once a quick 1–2 hour day trip from Florence, Siena\'s fan-shaped Piazza del Campo and striped marble Duomo starred through Episode 10\'s highlight, driving a major rise in overnight stays and café dining.'
          },
          {
            region: 'Umbria · Perugia',
            title: 'Perugia — Piazza IV Novembre & Via Appia',
            desc: 'Rarely included in Asian tour packages before broadcast, Via Appia\'s arched stone alleys and the marble fountain where Joo Ho-jin walks all night with Cha Mu-hee surged as Italy\'s top night-view spot.'
          },
          {
            region: 'Tuscany · Montalcino · Monteriggioni',
            title: 'Montalcino Fortress & Cypress-Lined Winery (\'Borgo Stomennano\')',
            desc: 'Once visited mostly by wine enthusiasts, Borgo Stomennano\'s sweeping cypress avenue and Montalcino\'s fortress lookout inspired official Tuscan winery filming-location day tours.'
          },
          {
            region: 'Lazio · Civita di Bagnoregio',
            title: 'Civita di Bagnoregio (Lazio)',
            desc: 'Formerly whispered about as a Castle in the Sky inspiration, its long cliffside pedestrian bridge from Episode 1 and the finale arc cemented it as the #1 half-day escape near Rome.'
          }
        ],
        dmoTitle: '🏛️ Italian Tourism Boards (ENIT · Visit Tuscany / Visit Umbria): The "Golden Dispersal Effect"',
        dmoDesc: 'Italy\'s biggest tourism headache has long been overtourism concentrated in Rome, Florence, and Venice. By showcasing Siena, Montalcino, Perugia, and Lazio hill towns in cinematic evening light, the series naturally dispersed international visitors into regional hotels, wineries, and local restaurants.'
      },
      ja: {
        heading: '02. 🇮🇹 『この恋、通訳できますか？』配信後、イタリアの観光動線はどう変わったか',
        lead: '2026年1月16日配信、キム・ソンホ＆コ・ユンジョン主演の『この恋、通訳できますか？』は、ローマ・フィレンツェ・ベネチアなど大都市に偏っていた韓国・アジア人旅行者の動線を、トスカーナ・ウンブリア・ラツィオの中世中小都市へと大きく分散させた立役者となりました。',
        routesTitle: '🗺️ 旅行者が集まる「イタリア4大聖地巡礼ルート」',
        routes: [
          {
            region: 'トスカーナ · Siena',
            title: 'トスカーナ・シエナ（Siena）— カンポ広場＆マンジャの塔・シエナ大聖堂・テラスカフェ',
            desc: 'フィレンツェからの1〜2時間の日帰り通過都市から、第10話ハイライトの舞台として注目され、広場カフェで食事しながら1泊以上滞在する旅行者が急増しました。'
          },
          {
            region: 'ウンブリア · Perugia',
            title: 'ウンブリア・ペルージャ（Perugia）— 11月4日広場＆Via Appia',
            desc: '従来のアジア団体ツアーではほぼ不経由だった大学都市ですが、Via Appiaのアーチ石畳路地と大理石噴水がイタリア屈指の夜景聖地として急浮上しました。'
          },
          {
            region: 'トスカーナ · Montalcino · Monteriggioni',
            title: 'モンタルチーノ城塞＆糸杉並木のワイナリー（Borgo Stomennano）',
            desc: 'ワイン愛好家中心だった丘の町と農園が、糸杉並木と城塞展望台で話題沸騰し、トスカーナのワイナリー日帰りツアーに正式組み込みされました。'
          },
          {
            region: 'ラツィオ · Civita di Bagnoregio',
            title: 'ラツィオ・チヴィタ・ディ・バーニョレージョ（Civita di Bagnoregio）',
            desc: '『天空の城ラピュタ』モデルとして知られていた崖の村が、第1話・後半の歩行者橋シーンでローマ近郊半日聖地巡礼の筆頭として定着しました。'
          }
        ],
        dmoTitle: '🏛️ イタリア政府観光局（ENIT・Visit Tuscany / Visit Umbria）の「黄金分散効果」',
        dmoDesc: 'ローマ・フィレンツェ・ベネチアのオーバーツーリズムに悩んでいたイタリア観光当局にとって、シエナ・モンタルチーノ・ペルージャ・ラツィオの丘の町に海外旅行者が分散し、宿泊・ワイナリー・飲食へ消費が広がる理想的な波及効果となりました。'
      },
      zh: {
        heading: '02. 🇮🇹 《爱情怎么翻译？》上线后，意大利旅游动线发生了怎样的变化？',
        lead: '2026年1月16日上线、由金宣虎与高允贞主演的《爱情怎么翻译？》，成功将原本集中在罗马、佛罗伦萨、威尼斯等大城市的韩亚游客路线，全面分流至托斯卡纳、翁布里亚与拉齐奥的中世纪中小城镇。',
        routesTitle: '🗺️ 游客涌入的“意大利四大影视打卡路线”',
        routes: [
          {
            region: '托斯卡纳 · Siena',
            title: '托斯卡纳锡耶纳（Siena）— 田野广场、曼吉亚塔、大教堂与露天咖啡座',
            desc: '从以往佛罗伦萨周边停留1—2小时的过境小城，升级为剧集第10集高潮舞台，广场餐吧与留宿1晚以上的过夜游客显著增长。'
          },
          {
            region: '翁布里亚 · Perugia',
            title: '翁布里亚佩鲁贾（Perugia）— 11月4日广场与 Via Appia',
            desc: '以往亚洲跟团游几乎不安排的安静大学城，因男女主彻夜漫步的Via Appia拱形石巷与大理石喷泉一跃成为意大利顶级夜景打卡点。'
          },
          {
            region: '托斯卡纳 · Montalcino · Monteriggioni',
            title: '蒙塔尔奇诺古堡与柏树大道酒庄（Borgo Stomennano）',
            desc: '原本仅红酒爱好者探访的山城与庄园凭柏树大道与古堡观景台破圈，已正式编入托斯卡纳酒庄一日游线路。'
          },
          {
            region: '拉齐奥 · Civita di Bagnoregio',
            title: '拉齐奥白露里治奥古城（Civita di Bagnoregio）',
            desc: '曾以“天空之城”原型低调闻名的悬崖古城，凭第1集及后半段长步行桥镜头稳居罗马近郊半日游首选。'
          }
        ],
        dmoTitle: '🏛️ 意大利旅游局（ENIT · Visit Tuscany / Visit Umbria）的“黄金分流效应”',
        dmoDesc: '意大利旅游部门长期饱受罗马、佛罗伦萨、威尼斯过度旅游困扰。剧集将锡耶纳、蒙塔尔奇诺、佩鲁贾与拉齐奥山城的绝美夜景推向全球，让国际游客自然分流到地方中小城镇住宿、品酒与消费。'
      }
    },

    finland: {
      ko: {
        heading: '03. ❄️ 《재폭설시분》 역주행 타이밍 & 2026년 12월 현재 넷플릭스 순위 · 헬싱키 카페·펍 특수',
        timelineTitle: '① 원래 공개 시점 vs 2026년 역주행 타임라인',
        timeline: [
          { label: '원래 공개일', value: '2024년 2월 2일 (중국 텐센트 및 글로벌 넷플릭스 공개 · 총 30부작 · 조금맥·오뢰 주연)' },
          { label: '역주행 기폭제', value: '공개 후 2년 반 넘게 조용히 롱런하던 중, 2026년 9월 조금맥의 《무가체대》(글로벌 7위)가 대박을 터뜨린 직후 넷플릭스 알고리즘이 대표 로맨스 구작을 메인에 띄우며 2년 7개월 만의 글로벌 역주행 발생!' },
          { label: '2026년 12월 최신 반향', value: '2026년 12월 13일 현지·중국 여행 매체에서도 "《재폭설시분》의 폭설 풍경 때문에 올겨울 헬싱키로 날아갔다"는 성지순례 기사가 잇따르며 겨울 북유럽 대표 홍보물로 작동 중.' }
        ],
        statsTitle: '② 2026년 12월 현재 넷플릭스 순위 & 롱테일 지표',
        stats: [
          { kpi: '일간 TOP 10 현황', val: '차트아웃 (구작)', note: '공개 2년 10개월이 지난 구작이라 신작 경쟁 차트인 실시간 일간 글로벌 TOP 10에서는 내려온 상태' },
          { kpi: '누적 시청 시간', val: '5,570만+ 시간', note: 'FlixPatrol 및 넷플릭스 공식 반기 리포트 기준 약 240만+ 완주 뷰 돌파' },
          { kpi: '일평균 스트리밍', val: '30만+ 시간/일', note: '12월 한겨울 \'겨울 설경 · 설레는 로맨스\' 추천 큐레이션 상단 고정 노출 — 겨울 연금형 스테디셀러' }
        ],
        spotsTitle: '🇫🇮 헬싱키 주요 로케이션 · 실제 카페/펍 3선 & Visit Finland 특수',
        spots: [
          '핵심 거리·랜드마크: 헬싱키 중앙역 · 헬싱키 대학교 · 오디(Oodi) 중앙도서관 · 에스플라나디 공원 · 해변 산책로 · 눈 내리는 북유럽 거리',
          '실제 성지 카페·식당·펍 3선: ① 카페 엥겔(Cafe Engel · 원로원 광장 앞 린이양 생일 커피 창가석 1순위) · ② 라빈톨라 메세니우스(Ravintola Messenius · 퇴울뢰 지구 정통 레스토랑·바) · ③ 바 채플린(Bar Chaplin · 캄피 지구 린이양 단골 당구 펍)',
          '핀란드 관광청(Visit Finland) 효과: 라플란드(산타 마을·오로라) 중심이던 아시아 동선을 수도 헬싱키 도심으로 확장, 12~2월 \'헬싱키 로맨틱 스노우 워크\' 및 북유럽 사우나·카페 투어 상품 활성화'
        ]
      },
      en: {
        heading: '03. ❄️ Amidst a Snowstorm of Love: Reverse-Charting Timeline, Dec 2026 Netflix Standing & Helsinki Café/Pub Boom',
        timelineTitle: '① Original Release vs. 2026 Reverse-Charting Timeline',
        timeline: [
          { label: 'Original Release', value: 'February 2, 2024 (Tencent Video & global Netflix · 30 episodes · starring Zhao Jinmai & Wu Lei)' },
          { label: 'Reverse-Run Catalyst', value: 'After quietly running for 2.5+ years, Zhao Jinmai\'s September 2026 hit Irreplaceable (Global #7) prompted Netflix\'s recommendation algorithm to surface her signature romance on home screens—sparking a global resurgence 2 years and 7 months after premiere.' },
          { label: 'Dec 2026 Travel Buzz', value: 'On December 13, 2026, local and Chinese travel media ran waves of stories from fans flying to Helsinki specifically for the drama\'s snowfall scenery.' }
        ],
        statsTitle: '② Netflix Chart Status & Long-Tail Metrics (Mid-Dec 2026)',
        stats: [
          { kpi: 'Real-Time Daily TOP 10', val: 'Off Daily Chart', note: 'Now 2 years and 10 months old, it has stepped off the real-time daily Global TOP 10 dominated by new releases.' },
          { kpi: 'Cumulative Watch Time', val: '55.7M+ Hours', note: 'Over ~2.4M+ completed views based on FlixPatrol & Netflix semi-annual engagement reports.' },
          { kpi: 'Daily Streaming Pace', val: '300K+ hrs/day', note: 'Featured atop December "Winter Snowscapes · Heart-Fluttering Romance" curations as a seasonal steady-seller.' }
        ],
        spotsTitle: '🇫🇮 Helsinki Locations, Top 3 Real Cafés/Pubs & Visit Finland Boost',
        spots: [
          'Core Streets & Landmarks: Helsinki Central Station, University of Helsinki, Oodi Central Library, Esplanadi Park, waterfront promenades & snowy streets',
          'Top 3 Real Fan Spots: ① Cafe Engel (Senate Square — #1 snowy window-table birthday coffee spot) · ② Ravintola Messenius (Töölö neighborhood restaurant-bar) · ③ Bar Chaplin (Kamppi billiard pub hangout)',
          'Visit Finland Impact: Expanded Asian travel beyond Lapland into downtown Helsinki with Dec–Feb "Helsinki Romantic Snow Walk," Nordic sauna & café itineraries'
        ]
      },
      ja: {
        heading: '03. ❄️ 『在暴雪時分』再ヒットの経緯＆2026年12月Netflix順位・ヘルシンキ実在カフェ/パブ特需',
        timelineTitle: '① 初回配信 vs 2026年再浮上タイムライン',
        timeline: [
          { label: '初回配信日', value: '2024年2月2日（テンセント＆グローバルNetflix配信・全30話・趙今麦＆呉磊主演）' },
          { label: '再ヒットの起爆剤', value: '配信後2年半以上ロングランを続けていた中、2026年9月に趙今麦主演『無可替代』（世界7位）が大ヒット。直後にNetflixアルゴリズムが代表ロマンス旧作をトップに推薦し、2年7か月ぶりの世界的な逆走ヒットが発生。' },
          { label: '2026年12月の現地反響', value: '2026年12月13日にも現地・中国旅行メディアで「『在暴雪時分』の雪景色に惹かれて今冬ヘルシンキへ飛んだ」という聖地巡礼記事が相次ぎ、冬の北欧旅行の代表的PR素材となっています。' }
        ],
        statsTitle: '② 2026年12月現在のNetflix順位とロングテール指標',
        stats: [
          { kpi: 'デイリーTOP10状況', val: '圏外（旧作）', note: '配信から2年10か月経過した旧作のため、新作が競うリアルタイム・デイリー世界TOP10からは外れた状態' },
          { kpi: '累計視聴時間', val: '5,570万+時間', note: 'FlixPatrolおよびNetflix公式半期レポート基準で約240万+完走ビューを突破' },
          { kpi: '1日平均視聴', val: '30万+時間/日', note: '12月の真冬シーズンに「冬の雪景色・ときめくロマンス」特集上位へ継続露出し、冬の定番ステディセラー化' }
        ],
        spotsTitle: '🇫🇮 ヘルシンキ主要ロケ地・実在カフェ/パブ3選＆Visit Finland特需',
        spots: [
          '主要名所：ヘルシンキ中央駅・ヘルシンキ大学・Oodi中央図書館・エスプラナーディ公園・海辺の散策路・雪降る街並み',
          '実在聖地3選：① Cafe Engel（元老院広場前・誕生日珈琲の窓際席）② Ravintola Messenius（トーロ地区の老舗レストラン＆バー）③ Bar Chaplin（カンピ地区の常連ビリヤードパブ）',
          'Visit Finland効果：ラップランド一極だったアジア客を首都ヘルシンキへ広げ、12〜2月「ロマンティック・スノーウォーク」＆北欧サウナ・カフェ巡りを主力化'
        ]
      },
      zh: {
        heading: '03. ❄️ 《在暴雪时分》翻红时间线、2026年12月Netflix排名与赫尔辛基咖啡酒吧热潮',
        timelineTitle: '① 首播时间 vs 2026年翻红时间线',
        timeline: [
          { label: '首播日期', value: '2024年2月2日（腾讯视频及Netflix全球上线 · 共30集 · 赵今麦、吴磊主演）' },
          { label: '逆袭导火索', value: '播后低调长尾两年半，2026年9月赵今麦主演《无可替代》（全球第7）爆火后，Netflix推荐算法顺势将其经典爱情旧作推上首页，引爆暌违2年7个月的全球翻红。' },
          { label: '2026年12月最新反响', value: '2026年12月13日当地及中文旅游媒体密集报道“为《在暴雪时分》的暴雪雪景今冬飞赴赫尔辛基”的打卡游记，持续充当北欧冬游最强宣传片。' }
        ],
        statsTitle: '② 2026年12月中旬Netflix榜单现状与长尾数据',
        stats: [
          { kpi: '实时日榜 TOP 10', val: '已退出日榜', note: '上线已满2年10个月，目前未在新剧竞争激烈的全球实时日榜TOP 10内' },
          { kpi: '累计观看时长', val: '5,570万+小时', note: '据FlixPatrol及Netflix官方半年度报告，折合约240万+完整观看量' },
          { kpi: '日均稳定点播', val: '30万+小时/日', note: '12月隆冬稳居“冬日雪景·心动爱情”专题前列，成为每年冬天都会被重温的“冬季养老长尾剧”' }
        ],
        spotsTitle: '🇫🇮 赫尔辛基核心取景地、三大真实咖啡酒吧与芬兰旅游局红利',
        spots: [
          '核心街景地标：赫尔辛基中央火车站、赫尔辛基大学、颂歌中央图书馆（Oodi）、埃斯普拉纳迪公园、海滨步道与冬雪街头',
          '三大必打卡实体店：① Cafe Engel（参议院广场前，生日咖啡靠窗位第一名）② Ravintola Messenius（Töölö区传统餐厅酒吧）③ Bar Chaplin（Kamppi区林亦扬常去台球酒吧）',
          '芬兰旅游局（Visit Finland）红利：将原本集中于拉普兰的亚洲客流拓展至首都，“赫尔辛基浪漫雪景漫步”与桑拿咖啡路线成12—2月热推产品'
        ]
      }
    },

    germany: {
      ko: {
        heading: '04. 🇩🇪 《눈물의 여왕》(2024) vs 《오늘은 태양비》(2026.11): 독일 촬영지 1:1 비교 & 베를린 2관왕 성지화',
        verdict: '핵심 결론: 두 드라마 모두 \'베를린\'을 핵심 무대로 삼았다는 공통점이 있지만, 구체적인 촬영 장소(동선)는 거의 겹치지 않고 각자의 색깔대로 완전히 달랐습니다.',
        tableHeaders: ['비교 항목', '🇰🇷 《눈물의 여왕》 (2024)', '🇨🇳 《오늘은 태양비》 (2026.11)'],
        rows: [
          [
            '독일 내 주요 촬영 도시',
            '베를린 · 포츠담 · 프랑크푸르트 · 라게 · 하이델베르크 (독일 전역 5개 도시 대규모 로케이션)',
            '베를린 (Berlin) 집중 촬영 (+ 체코 프라하 구시가지 · 남프랑스 일부 외경 · 묘적수 감독 + 9인 정예 스태프 실경 촬영)'
          ],
          [
            '구체적 핵심 촬영지 & 실제 맛집',
            '• 포츠담: 상수시 궁전 (계단 테라스 재회·키스신) · 세실리엔호프 궁전 · 인근 식당 L\'Osteria Potsdam\n• 프랑크푸르트: 아이젤너 다리 (자물쇠) · 마인강 케밥집 Meral Imbiss\n• 베를린: 샤리테 병원(Charité) · 오버바움 다리 · 베를린 돔(루스트가르텐) · 브란덴부르크 문 · 넵튠 분수 · 쇠네베르크 맛집 AMRIT · 호텔 드 롬(Hotel de Rome) 루프탑\n• 라게(Lage): 식물 향기 정원 (라벤더 정원)',
            '• 베를린 미테 지구·박물관섬 인근 슈프레 강변(Spree) 다리 & 야경 산책로\n• 베를린 돔 일대 거리 & 슈프레 강변 노천·테라스 카페\n• 베를린 도심 & 대학가·구시가지 거리 · 브란덴부르크 문 야경\n• 체코 프라하 구시가지 밤거리 & 남프랑스 외경'
          ],
          [
            '화면의 분위기와 연출',
            '재벌 부부의 고풍스러운 궁전, 병원 투병, 자물쇠 다리가 어우러진 화려하고 웅장한 정통 멜로 비주얼',
            '인공 조명을 최소화하고 베를린의 흐린 겨울 하늘, 고풍스러운 다리, 강변 가로등 야경을 다큐멘터리처럼 담아낸 청춘 감성 화보 비주얼'
          ]
        ],
        impactTitle: '🔥 독일 현지 후광 효과 & 독일 관광청(DZT · visitBerlin) 베를린 리브랜딩',
        impacts: [
          '한·중드 콤보의 이미지 대전환: 과거 아시아 여행객에게 \'베를린 장벽·홀로코스트·전쟁 박물관\' 등 무거운 역사 도시 이미지가 강했던 베를린·포츠담이, 2024년 《눈물의 여왕》과 2026년 11월 《오늘은 태양비》(양초월·동사성)의 연타석 흥행으로 2030 아시아 여성 여행객들의 \'감성 로맨스 성지\'로 완전히 리브랜딩되었습니다.',
          '베를린 2관왕 성지순례 코스: 베를린 돔·슈프레 강변 카페·오버바움 다리·포츠담 상수시 궁전과 L\'Osteria Potsdam·AMRIT·Meral Imbiss까지 한·중 드라마 팬들이 함께 묶어 도는 트렌드가 굳어졌으며, 2026년 12월 14~15일에도 SNS·블로그에 《오늘은 태양비》 베를린 인증샷(打卡) 코스와 프라하·남프랑스 숏폼이 활발히 공유 중입니다.',
          '현지 매체 및 관광청 대응: 프랑크푸르트 Meral Imbiss와 포츠담 상수시 궁전의 아시아인 방문 급증이 현지 언론에 보도되었으며, 베를린 관광청(visitBerlin)과 포츠담 문화재단은 한국어·중국어 디지털 가이드와 대중교통 연계 성지순례 동선을 강화하고 있습니다.'
        ]
      },
      en: {
        heading: '04. 🇩🇪 Queen of Tears (2024) vs. Today\'s Sunshower (Nov 2026): 1:1 German Filming Comparison & Berlin Rebranding',
        verdict: 'Bottom Line: Both dramas share Berlin as a central stage, yet their actual filming spots and walking routes barely overlap—each delivers a completely distinct visual mood.',
        tableHeaders: ['Category', '🇰🇷 Queen of Tears (2024)', '🇨🇳 Today\'s Sunshower (Nov 2026)'],
        rows: [
          [
            'Primary Cities',
            'Berlin, Potsdam, Frankfurt, Lage & Heidelberg (large-scale 5-city shoot across Germany)',
            'Berlin-focused shoot (+ Prague Old Town alleys & Southern France exteriors; director Mao De Shu + 9-member location crew)'
          ],
          [
            'Signature Spots & Real Eateries',
            '• Potsdam: Sanssouci Palace (reunion/kiss steps), Cecilienhof Palace & L\'Osteria Potsdam\n• Frankfurt: Eiserner Steg (love-lock bridge) & Meral Imbiss kebab stand\n• Berlin: Charité Hospital, Oberbaum Bridge, Berlin Dom (Lustgarten), Brandenburg Gate, Neptune Fountain, AMRIT (Schöneberg) & Hotel de Rome rooftop\n• Lage: Botanical Fragrance Garden (lavender garden)',
            '• Berlin Mitte & Museum Island Spree River bridges & lamplit night promenade\n• Berliner Dom streets & Spree riverside terrace cafés\n• Central Berlin, university quarters, old-town lanes & Brandenburg Gate nightscapes\n• Prague Old Town night alleys & Southern France exteriors'
          ],
          [
            'Visual Mood & Direction',
            'Grand, opulent classic melodrama uniting palaces, hospital storylines, and iconic love-lock bridges',
            'Minimal artificial lighting capturing overcast Berlin winter skies, historic bridges, and riverside walks like a documentary-style youth pictorial'
          ]
        ],
        impactTitle: '🔥 Local Halo Effect & DZT / visitBerlin Destination Rebranding',
        impacts: [
          'Rebranding Berlin\'s Image: Once linked mainly to heavy history (Berlin Wall, Holocaust memorials, war museums) among Asian visitors, Berlin and Potsdam have been rebranded by Queen of Tears (2024) and Today\'s Sunshower (Nov 2026) into a romantic pilgrimage hub for 2030 Asian travelers.',
          'Berlin "Double-Crown" Pilgrimage: Fans combine Berliner Dom, Spree terrace cafés, Oberbaum Bridge, Sanssouci Palace, L\'Osteria Potsdam, AMRIT, and Meral Imbiss—while Prague and Southern France clips spread via Reels and Shorts.',
          'Local Press & DMOs: Visitor surges at Frankfurt\'s Meral Imbiss and Sanssouci Palace drew local media coverage, prompting visitBerlin and Potsdam\'s cultural foundations to strengthen Korean/Chinese digital guides and transit-linked routes.'
        ]
      },
      ja: {
        heading: '04. 🇩🇪 『涙の女王』（2024）vs『今日はお天気雨』（2026.11）：ドイツロケ地1対1比較＆ベルリン二冠聖地化',
        verdict: '結論：両作品とも「ベルリン」を重要な舞台にしていながら、具体的なロケ地・動線はほとんど重ならず、それぞれの世界観で全く異なる魅力を描き出しています。',
        tableHeaders: ['比較項目', '🇰🇷 『涙の女王』（2024）', '🇨🇳 『今日はお天気雨』（2026.11）'],
        rows: [
          [
            '主要ロケ都市',
            'ベルリン・ポツダム・フランクフルト・ラーゲ・ハイデルベルク（全5都市に及ぶ大規模ロケ）',
            'ベルリン集中ロケ（＋チェコ・プラハ旧市街＆南仏一部外観／猫的樹監督＋精鋭9名スタッフ実景撮影）'
          ],
          [
            '主な撮影スポット＆実在グルメ',
            '・ポツダム：サンスーシ宮殿（階段テラス）・ツェツィーリエンホーフ宮殿・近隣店 L\'Osteria Potsdam\n・フランクフルト：アイゼルナー橋・マイン川ケバブ店 Meral Imbiss\n・ベルリン：シャリテ病院・オーバーバウム橋・ベルリン大聖堂（ルストガルテン）・ブランデンブルク門・ネプチューン噴水・AMRIT・Hotel de Rome 屋上\n・ラーゲ（Lage）：ラベンダー園',
            '・ベルリン・ミッテ地区／博物館島付近のシュプレー川橋＆夜景散策路\n・ベルリン大聖堂周辺＆シュプレー川沿いテラスカフェ\n・ベルリン都心＆大学街・旧市街・ブランデンブルク門夜景\n・プラハ旧市街の夜道＆南仏外観'
          ],
          [
            '映像の雰囲気・演出',
            '財閥夫妻の豪華な宮殿・闘病・南京錠の橋が織りなす華麗で壮大な王道メロドラマ映像',
            '人工照明を抑え、ベルリンの曇り空・古風な橋・川辺の夜景をドキュメンタリー風に切り取った青春感性ビジュアル'
          ]
        ],
        impactTitle: '🔥 ドイツ現地での波及効果とドイツ観光局（DZT・visitBerlin）のリブランディング',
        impacts: [
          'ベルリンのイメージ転換：重い歴史都市の印象が強かったベルリン・ポツダムが、『涙の女王』と『今日はお天気雨』の連続ヒットで20〜30代アジア女性に人気のロマンス聖地へ刷新されました。',
          'ベルリン二冠聖地巡礼：ベルリン大聖堂・シュプレー川カフェ・オーバーバウム橋・サンスーシ宮殿・L\'Osteria Potsdam・AMRIT・Meral Imbissをまとめて巡る旅が定着し、プラハ・南仏のショート動画も拡散中です。',
          '現地メディア＆観光局の対応：Meral Imbissやサンスーシ宮殿の来訪急増が現地報道され、visitBerlinやポツダム文化財団も韓国語・中国語デジタルガイドと公共交通ルートを強化しています。'
        ]
      },
      zh: {
        heading: '04. 🇩🇪 《眼泪女王》（2024）vs《今天是太阳雨》（2026.11）：德国取景地1对1对比与柏林双冠打卡潮',
        verdict: '核心结论：两部剧虽然都以“柏林”为核心舞台，但具体拍摄地点与动线几乎没有重叠，各自拍出了截然不同的德国气质。',
        tableHeaders: ['对比项目', '🇰🇷 《眼泪女王》（2024）', '🇨🇳 《今天是太阳雨》（2026.11）'],
        rows: [
          [
            '主要拍摄城市',
            '柏林、波茨坦、法兰克福、拉格、海德堡（横跨德国5座城市的大规模外景）',
            '聚焦柏林（Berlin）实景拍摄（另含捷克布拉格老城与南法外景；猫的树导演+9人精锐团队实景拍摄）'
          ],
          [
            '核心取景地与真实餐厅',
            '• 波茨坦：无忧宫（台阶露台重逢吻戏）、塞琪琳霍夫宫及周边 L\'Osteria Potsdam\n• 法兰克福：铁桥（Eiserner Steg）、美因河烤肉店 Meral Imbiss\n• 柏林：夏里特医院、奥伯鲍姆桥、柏林大教堂（卢斯特花园）、勃兰登堡门、海神喷泉、AMRIT 餐厅、Hotel de Rome 屋顶露台\n• 拉格（Lage）：芳香植物园（薰衣草花园）',
            '• 柏林米特区/博物馆岛附近施普雷河桥与夜景步道\n• 柏林大教堂街区与施普雷河畔露天咖啡馆\n• 柏林市中心、大学区、老城街道及勃兰登堡门夜景\n• 布拉格老城夜巷与南法风光'
          ],
          [
            '画面氛围与风格',
            '豪门夫妇的华美宫殿、医院抗病与爱情锁桥交织，气势恢宏的经典纯爱剧质感',
            '尽量减少人工布光，以纪录片式青春画报镜头捕捉柏林阴郁冬空、古桥与河畔夜景'
          ]
        ],
        impactTitle: '🔥 德国当地口碑与德国国家旅游局（DZT · visitBerlin）城市重塑',
        impacts: [
          '柏林形象焕新：在2024年《眼泪女王》与2026年11月《今天是太阳雨》接连发力下，柏林与波茨坦从厚重历史印象成功重塑为20至30岁亚洲年轻游客心中的浪漫打卡地。',
          '柏林双冠串联路线：大教堂街区、施普雷河畔咖啡馆、奥伯鲍姆桥、无忧宫及L\'Osteria Potsdam、AMRIT、Meral Imbiss形成双剧联动路线，同期布拉格与南法镜头也借短视频广泛出圈。',
          '当地媒体与旅游局跟进：Meral Imbiss及无忧宫客流激增获德媒报道，柏林旅游局（visitBerlin）与波茨坦文化基金会正加强中韩数字指南及公交串联打卡路线。'
        ]
      }
    },

    economics: {
      ko: {
        heading: '05. 👑 조금맥 \'쉬츠\' · 양초월 \'정위\' 글로벌 성과 & 넷플릭스(33.3%)·유럽 관광청 경제학',
        threeDramasTitle: '🗺️ 한·중드 3대 유럽 로케이션 & 관광 파급력 요약 (2026.12)',
        threeDramasHeaders: ['작품명 (공개 · 주연)', '유럽 주요 로케이션', '실제 관광 홍보 파급력 (2026.12 기준)'],
        threeDramasRows: [
          ['🇮🇹 《이 사랑 통역 되나요?》 (2026.01 · 김선호·고윤정)', '토스카나 시에나(캄포 광장) · 움브리아 페루자(11월 4일 광장·Via Appia) · 몬탈치노 · 로마 고대 유적 · 라치오 시비타 디 반뇨레쪼', '로마·피렌체 대도시 중심 동선을 이탈리아 중부 소도시 중세 야경으로 분산시킨 일등 공신'],
          ['🇫🇮 《재폭설시분》 (2024 제작 · 2026 하반기 역주행 · 조금맥·오뢰)', '핀란드 헬싱키 일대 (헬싱키 중앙역 · 헬싱키대 · 오디 중앙도서관 · 카페 엥겔 · 메세니우스 · 바 채플린)', '《무가체대》 \'쉬츠\' 입덕 팬 역주행으로 2026 연말 재폭발, 12월 13일 여행 매체 성지순례 기사 쇄도'],
          ['🇩🇪 《오늘은 태양비》 (2026.11 · 양초월·동사성)', '후반부 해외 로케이션: 독일 베를린 도심·슈프레 강변 (+ 체코 프라하 · 남프랑스 일부 외경)', '2024 《눈물의 여왕》 독일 열풍에 재점화, 12월 14~15일 SNS·블로그 베를린 인증샷(打卡) 코스 활발 공유']
        ],
        starsTitle: '🌟 조금맥 \'쉬츠\' vs 양초월 \'정위\' — 2026 하반기 넷플릭스 중드 황금기 비교',
        starsHeaders: ['비교 항목', '조금맥 (赵今麦) — \'쉬츠 (徐迟)\' (《무가체대》, 2026.09)', '양초월 (杨超越) — \'정위 (郑雨)\' (《오늘은 태양비》, 2026.11)'],
        starsRows: [
          ['넷플릭스 핵심 성적', '• 글로벌 비영어 TV 주간 7위 달성\n• 대만·홍콩·동남아·브라질 1위 석권', '• 태국 1위 · 대만/베트남 2위 · 브라질 3위\n• 중국 더우반 8.0점(3년 최고) · 해외 IMDb 9.1점'],
          ['알고리즘 파급력', '100% 본인 원성 차도녀 컨설턴트 \'쉬츠\' 입덕 → \'조금맥 유니버스\' 5편 연쇄 역주행 견인(《재폭설시분》·《앵도호박》·《도화년》·《교양사아》)', '아이돌 서바이벌 꼬리표·연기력 편견 완벽 청산 & 비영어권 15개국 이상에서 \'인생 힐링 중드\' 입소문 점화'],
          ['배우 커리어 수확', '• 시나연예 "2021~2026 넷플릭스 중드 차트 최다 진입 00년대생 대스타" 선정\n• 차기작 《일념강남》 넷플릭스 선구매 0순위 확정', '• 방영 중 전 플랫폼 팔로워 160만+ 폭증 & 인스타 해외 팬덤 급팽창\n• 텐센트 S+급 SF 원톱 대여주 러브콜 확보']
        ],
        channelsTitle: '🌍 유럽 관광 홍보의 2대 경로 & 넷플릭스 \'영업이익률 33.3%\' 수익 엔진',
        channels: [
          {
            title: '① 유럽 내부 효과 (Intra-European Tourism)',
            desc: '철도·저가항공 단일 관광권인 유럽에서 영국·프랑스·스페인·이탈리아 구독자들이 K·C-드라마를 보며 헬싱키·베를린·페루자·시에나로 주말 여행을 떠나는 역내 관광이 활성화됩니다.'
          },
          {
            title: '② 글로벌 인바운드 분산 (VPN 봉인 해제)',
            desc: '중국 본토 플랫폼(텐센트·유쿠·망고TV)의 VPN 장벽을 넘어 넷플릭스 190개국 동시 송출이 이뤄지며 브라질·태국·베트남·한국·일본·북미 시청자까지 유럽 중소도시 성지순례에 합류, 오버투어리즘을 해소합니다.'
          },
          {
            title: '③ 유럽 내 넷플릭스 1위 위상 (2026년)',
            desc: '2026년 영국 오프콤(Ofcom) 선호도에서 넷플릭스(26%)가 공영방송 BBC를 제치고 1위, 프랑스도 점유율 18%로 1위입니다. 스페인 《엘리트들》·《베를린》, 프랑스 《뤼팽 4》, 노르웨이 《해리 홀》, 영국 《브리저튼 4》의 세계화와 현지어 더빙을 통한 아시아작(《오징어 게임》·《폭싹 속았수다》·《조춘청랑》·《오늘은 태양비》) 일상 소비가 맞물립니다.'
          },
          {
            title: '④ 넷플릭스 영업이익률 31.5% → 33.3% 연결 고리',
            desc: '신규 제작비를 추가 투입하지 않고도 30부작(《재폭설시분》)·24부작(《오늘은 태양비》) 해외 로케이션 판권작으로 높은 완주율·체류 시간을 확보하고, 항공사·호텔·유럽 관광청 광고주를 광고 요금제(Ad-tier)에 고단가 타깃팅하여 수익성을 끌어올립니다.'
          }
        ],
        dmoTitle: '🤝 유럽 관광청(DMO)들이 한·중드 유치에 쓰는 3대 무기 (글로벌 셋제팅 시장 660억 → 1,450억 달러)',
        dmoIntro: 'Expedia·Netflix·EcoFlow 통계상 밀레니얼·Z세대의 40~50%(Z세대 최대 81%)가 영상 속 장소를 보고 여행지를 결정합니다. 유럽 관광청들은 이제 기획 단계부터 한·중 제작사에 직접 러브콜을 보냅니다.',
        dmoHeaders: ['유럽 관광청의 3대 유치 무기', '실제 작동 방식 및 대표 사례'],
        dmoRows: [
          ['① 촬영 세제 환급 (Cash Rebate)', '유럽 현지 지출 제작비(숙박·인건비·장비비)의 20~40% 현금 환급 (이탈리아·독일·프랑스·체코·헝가리 등 적극 가동)'],
          ['② 촬영 인허가 \'패스트트랙\' 지원', '일반 팀은 수개월 걸리는 유네스코 문화유산·시청 광장·기차역·궁전 촬영 허가를 관광청·필름 커미션이 원스톱 신속 승인'],
          ['③ 방영 직후 \'공식 성지순례 맵\' 런칭', '스위스 관광청(《사랑의 불시착》 이젤발트 선착장 전용 유료 포토존·버스 증편), 프랑스 관광청(《에밀리, 파리에 가다》 방문객 38% 유치)처럼 3~5년 장기 관광 자산으로 고정']
        ]
      },
      en: {
        heading: '05. 👑 Zhao Jinmai (\'Xu Chi\') vs. Yang Chaoyue (\'Zheng Yu\') Global Impact, Netflix Economics & European DMOs',
        threeDramasTitle: '🗺️ 3 Headline K-/C-Drama European Locations & Tourism Impact (Dec 2026)',
        threeDramasHeaders: ['Title (Release & Cast)', 'Key European Locations', 'Real Tourism Impact (Dec 2026)'],
        threeDramasRows: [
          ['🇮🇹 Can This Love Be Translated? (Jan 2026 · Kim Seon-ho & Go Youn-jung)', 'Siena (Piazza del Campo), Perugia (Piazza IV Novembre · Via Appia), Montalcino, Rome ancient sites & Civita di Bagnoregio', 'Key driver dispersing travelers from Rome & Florence into central Italy\'s medieval small cities'],
          ['🇫🇮 Amidst a Snowstorm of Love (2024 · 2H 2026 resurgence · Zhao Jinmai & Wu Lei)', 'Helsinki (Central Station, Univ. of Helsinki, Oodi Library, Cafe Engel, Ravintola Messenius & Bar Chaplin)', 'Resurged late 2026 via Irreplaceable fandom; Dec 13 travel media highlighted winter Helsinki pilgrimages'],
          ['🇩🇪 Today\'s Sunshower (Nov 2026 · Yang Chaoyue & Dong Sicheng)', 'Late-arc shoot in Berlin & Spree River (+ Prague Old Town & Southern France exteriors)', 'Reignited the German romance wave built by Queen of Tears; Dec 14–15 SNS flooded with Berlin check-in guides']
        ],
        starsTitle: '🌟 Zhao Jinmai (\'Xu Chi\') vs. Yang Chaoyue (\'Zheng Yu\') — 2H 2026 Netflix C-Drama Breakout',
        starsHeaders: ['Metric', 'Zhao Jinmai — \'Xu Chi\' (Irreplaceable, Sep 2026)', 'Yang Chaoyue — \'Zheng Yu\' (Today\'s Sunshower, Nov 2026)'],
        starsRows: [
          ['Netflix Chart Performance', '• #7 Global Non-English TV Weekly\n• #1 in Taiwan, Hong Kong, SEA & Brazil', '• #1 Thailand, #2 Taiwan/Vietnam, #3 Brazil\n• Douban 8.0 (3-year high) · IMDb 9.1'],
          ['Algorithmic Ripple Effect', '100% original-voice consultant role sparked a 5-title "Zhao Jinmai Universe" domino resurgence (Snowstorm of Love, Cherry Amber, The Princess Royal, Shine on Me)', 'Cleared past idol-survival acting doubts and ignited healing-drama word-of-mouth across 15+ non-English markets'],
          ['Career Dividends', '• Named by Sina Entertainment as the 00s-born star with the most 2021–2026 Netflix C-drama chart entries\n• Next drama Yi Nian Jiang Nan locked as #1 Netflix pre-buy priority', '• +1.6M cross-platform followers during broadcast & rapid international Instagram growth\n• S+ Tencent sci-fi solo female lead offers']
        ],
        channelsTitle: '🌍 2 European Tourism Channels & Netflix\'s 33.3% Operating Margin Engine',
        channels: [
          {
            title: '① Intra-European Tourism',
            desc: 'Within Europe\'s seamless rail and budget-air single travel zone, UK, French, Spanish, and Italian Netflix subscribers rediscover neighboring winter and secondary destinations (Helsinki, Berlin, Perugia, Siena) for weekend trips.'
          },
          {
            title: '② Global Inbound Dispersal (Beyond VPN Barriers)',
            desc: 'Breaking out of Mainland-only platforms onto Netflix\'s 190-country reach brought Brazilian, Thai, Vietnamese, Korean, Japanese, and North American fans into secondary European cities—relieving landmark overtourism.'
          },
          {
            title: '③ Netflix as Europe\'s #1 Everyday Screen (2026)',
            desc: 'In UK Ofcom\'s 2026 survey, Netflix (26%) surpassed BBC for #1 viewer preference, and holds #1 in France (18%). European exports (Elite, Berlin, Lupin 4, Harry Hole, Bridgerton 4) and local-language dubbing for Asian hits (Squid Game, When Life Gives You Tangerines, Zao Chun Qing Lang, Today\'s Sunshower) normalize cross-cultural viewing.'
          },
          {
            title: '④ Linking to Netflix\'s 31.5% → 33.3% Margin Strategy',
            desc: 'Long-form licensed European-location dramas (30-ep Snowstorm of Love, 24-ep Today\'s Sunshower) drive high completion and watch hours without new production capex, while airlines, hotels, and European DMOs pay premium Ad-tier rates to target travel-minded viewers.'
          }
        ],
        dmoTitle: '🤝 3 Weapons European DMOs Use to Court K-/C-Dramas (Set-Jetting Market: $66B → $145B)',
        dmoIntro: 'Expedia, Netflix, and EcoFlow reports show 40–50% of Millennials & Gen Z (up to 81% of Gen Z) choose travel destinations from screen content. European DMOs now proactively court Korean and Chinese studios during pre-production.',
        dmoHeaders: ['DMO Attraction Tool', 'How It Works & Notable Cases'],
        dmoRows: [
          ['① Production Cash Rebates', '20–40% cash rebates on local production spend (lodging, crew, gear) actively offered in Italy, Germany, France, Czechia, Hungary, etc.'],
          ['② Fast-Track Filming Permits', 'One-stop expedited approvals via tourism boards & film commissions for UNESCO sites, city squares, rail stations, and palaces'],
          ['③ Official Pilgrimage Maps at Release', 'Like Switzerland (Crash Landing on You Iseltwald paid photo pier & extra buses) and France (Emily in Paris drawing 38% of visitors), turning buzz into 3–5 year tourism assets']
        ]
      },
      ja: {
        heading: '05. 👑 趙今麦「徐遅」・楊超越「鄭雨」の世界的成果＆Netflix(33.3%)・欧州観光局の経済構造',
        threeDramasTitle: '🗺️ 韓中ドラマ3大欧州ロケ地＆観光波及まとめ（2026年12月）',
        threeDramasHeaders: ['作品名（配信時期・主演）', '欧州主要ロケ地', '観光PR波及力（2026年12月時点）'],
        threeDramasRows: [
          ['🇮🇹 『この恋、通訳できますか？』（2026.01・キム・ソンホ＆コ・ユンジョン）', 'トスカーナ・シエナ（カンポ広場）・ウンブリア・ペルージャ（11月4日広場・Via Appia）・モンタルチーノ・ローマ遺跡・ラツィオ丘の町', 'ローマ・フィレンツェ集中型からイタリア中部中小都市の夜景へ旅行者を分散'],
          ['🇫🇮 『在暴雪時分』（2024制作・2026後半再浮上・趙今麦＆呉磊）', 'フィンランド・ヘルシンキ（中央駅・ヘルシンキ大学・Oodi図書館・Cafe Engel・Messenius・Bar Chaplin）', '『無可替代』ファン流入で年末再沸騰、12月13日にも冬旅聖地記事が続出'],
          ['🇩🇪 『今日はお天気雨』（2026.11・楊超越＆董思成）', '後半海外ロケ：ドイツ・ベルリン都心＆シュプレー川（＋プラハ旧市街・南仏一部外観）', '2024年『涙の女王』のドイツ熱に再点火、12月14〜15日もSNSでベルリン打卡ルート共有']
        ],
        starsTitle: '🌟 趙今麦「徐遅」vs 楊超越「鄭雨」— 2026年後半Netflix中国ドラマ躍進比較',
        starsHeaders: ['比較項目', '趙今麦 — 「徐遅」（『無可替代』2026.09）', '楊超越 — 「鄭雨」（『今日はお天気雨』2026.11）'],
        starsRows: [
          ['Netflix主要実績', '・世界非英語TV週間7位\n・台湾・香港・東南アジア・ブラジル1位', '・タイ1位・台湾/ベトナム2位・ブラジル3位\n・豆瓣8.0点（3年最高）・IMDb 9.1点'],
          ['アルゴリズム波及', '100%本人原声のクールなコンサル役から旧作5本ドミノ再ヒット（『在暴雪時分』『桜桃琥珀』『度華年』『驕陽似我』）', 'アイドル出身・演技力偏見を完全払拭、非英語圏15か国以上で癒やし系名作として口コミ拡大'],
          ['キャリア成果', '・新浪娯楽「2021〜2026年Netflix華流チャート最多入り00年代生まれスター」選出\n・次回作『一念江南』Netflix先行買付最有力', '・配信中に全プラットフォーム合計160万+フォロワー急増＆Instagram海外ファン拡大\n・テンセントS+級SF単独主演オファー獲得']
        ],
        channelsTitle: '🌍 欧州観光PRの2経路＆Netflix「営業利益率33.3%」収益エンジン',
        channels: [
          {
            title: '① 欧州域内効果（Intra-European Tourism）',
            desc: '鉄道・LCCで自由に行き来できる欧州単一観光圏の中で、英仏西伊のNetflix視聴者がヘルシンキ・ベルリン・ペルージャ・シエナなど隣国の中小都市・冬旅先を再発見しています。'
          },
          {
            title: '② グローバル・インバウンド分散（VPN障壁の解消）',
            desc: '中国本土プラットフォーム限定だった作品がNetflix190か国へ同時配信され、ブラジル・タイ・ベトナム・韓国・日本・北米からの来訪が中小都市へ分散し、オーバーツーリズム緩和に貢献しています。'
          },
          {
            title: '③ 欧州におけるNetflix首位定着（2026年）',
            desc: '2026年英Ofcom調査でNetflix（26%）がBBCを上回り1位、フランスもシェア18%で1位。欧州発作品（『エリート』『ベルリン』『ルパン4』『ハリー・ホーレ』『ブリジャートン4』）の世界輸出と現地語吹替によりアジア作品（『イカゲーム』『おつかれさま』『早春晴朗』『今日はお天気雨』）も日常視聴されています。'
          },
          {
            title: '④ 営業利益率31.5%→33.3%との連動',
            desc: '新規制作費を抑えつつ30話（『在暴雪時分』）・24話（『今日はお天気雨』）の欧州ロケ買付作で高い完走率と視聴時間を稼ぎ、航空会社・ホテル・欧州観光局の広告プラン（Ad-tier）出稿単価を押し上げています。'
          }
        ],
        dmoTitle: '🤝 欧州観光局（DMO）の韓中ドラマ誘致3大武器（ロケ地観光市場660億→1,450億ドル）',
        dmoIntro: 'Expedia・Netflix・EcoFlow調査ではミレニアル・Z世代の40〜50%（Z世代最大81%）が映像作品から旅先を決定。欧州各地の観光局は企画段階から韓中制作会社へ積極的に誘致をかけています。',
        dmoHeaders: ['欧州観光局の3大誘致策', '実際の仕組みと代表事例'],
        dmoRows: [
          ['① 撮影税制還付（Cash Rebate）', '欧州現地での制作費（宿泊・人件費・機材費）の20〜40%を現金還付（イタリア・ドイツ・フランス・チェコ・ハンガリー等）'],
          ['② 撮影許認可ファストトラック', '通常数か月かかる世界遺産・広場・駅・宮殿の撮影許可を観光局とフィルムコミッションがワンストップで迅速承認'],
          ['③ 配信直後の公式聖地マップ公開', 'スイス観光局（『愛の不時着』イゼルトヴァルト桟橋フォトゾーン・バス増便）やフランス観光局（『エミリー、パリへ行く』来訪者38%誘致）のように3〜5年の長期資産化']
        ]
      },
      zh: {
        heading: '05. 👑 赵今麦“徐迟”与杨超越“郑雨”全球成绩、Netflix(33.3%)盈利逻辑与欧洲旅游局策略',
        threeDramasTitle: '🗺️ 韩中剧三大欧洲取景地与旅游拉动效应汇总（2026年12月）',
        threeDramasHeaders: ['剧名（上线时间·主演）', '欧洲核心取景地', '旅游宣传带动效应（2026年12月最新）'],
        threeDramasRows: [
          ['🇮🇹 《爱情怎么翻译？》（2026.01 · 金宣虎、高允贞）', '托斯卡纳锡耶纳（田野广场）、翁布里亚佩鲁贾（11月4日广场·Via Appia）、蒙塔尔奇诺、罗马古迹与拉齐奥山城', '成功将游客从罗马、佛罗伦萨大城市分流至意大利中部中小城镇夜景'],
          ['🇫🇮 《在暴雪时分》（2024首播 · 2026下半年翻红 · 赵今麦、吴磊）', '芬兰赫尔辛基（中央火车站、赫尔辛基大学、Oodi图书馆、Cafe Engel、Messenius与Bar Chaplin）', '借《无可替代》“徐迟”入坑潮再度翻红，12月13日旅游媒体密集报道冬季赫尔辛基打卡'],
          ['🇩🇪 《今天是太阳雨》（2026.11 · 杨超越、董思成）', '后半段海外取景：德国柏林市中心与施普雷河畔（含布拉格老城、南法部分外景）', '接棒《眼泪女王》点燃德国浪漫旅游潮，12月14—15日社媒持续热传柏林打卡路线']
        ],
        starsTitle: '🌟 赵今麦“徐迟” vs 杨超越“郑雨” — 2026下半年Netflix华语剧破圈对比',
        starsHeaders: ['对比维度', '赵今麦 — “徐迟”（《无可替代》，2026.09）', '杨超越 — “郑雨”（《今天是太阳雨》，2026.11）'],
        starsRows: [
          ['Netflix核心战绩', '• 全球非英语剧周榜第7名\n• 登顶台湾、香港、东南亚及巴西榜首', '• 泰国第1、台湾/越南第2、巴西第3\n• 豆瓣8.0分（近三年新高）· 海外IMDb 9.1分'],
          ['算法联动效应', '100%原声高冷顾问“徐迟”吸粉，撬动“赵今麦宇宙”5部旧作连环翻红（《在暴雪时分》《樱桃琥珀》《度华年》《骄阳似我》）', '彻底扭转选秀演技刻板印象，在15+非英语市场引爆“人生治愈陆剧”口碑'],
          ['演员个人红利', '• 获评新浪娱乐“2021—2026 Netflix陆剧上榜最多00后大花”\n• 待播剧《一念江南》锁定Netflix优先预购', '• 播期全平台涨粉160万+，Instagram海外粉丝激增\n• 获腾讯S+级科幻大女主一番邀约']
        ],
        channelsTitle: '🌍 欧洲旅游推广双路径与Netflix“33.3%营业利润率”商业闭环',
        channels: [
          {
            title: '① 欧洲内部效应（域内短途游）',
            desc: '欧洲铁路与廉航高度联通，英、法、西、意Netflix订阅者在追韩剧与陆剧时重新发现赫尔辛基、柏林、佩鲁贾、锡耶纳等邻国冬季与中小城目的地，带动周末域内游。'
          },
          {
            title: '② 全球入境分流（打破VPN与平台壁垒）',
            desc: '随着国产剧走出内地平台登陆Netflix 190个国家和地区，巴西、泰国、越南、日韩及北美观众纷纷组团打卡欧洲二三线名城，有效缓解热门地标过度旅游。'
          },
          {
            title: '③ Netflix稳居欧洲日常第一屏（2026年）',
            desc: '2026年英国Ofcom调研显示Netflix（26%）超越BBC位居第一，法国亦以18%份额领跑。欧洲本土剧（《名校风暴》《柏林》《亚森·罗宾4》《哈利·霍勒》《布里奇顿4》）全球出海与多语配音让亚洲剧（《鱿鱼游戏》《苦尽柑来遇见你》《早春晴朗》《今天是太阳雨》）无障碍融入欧洲日常。'
          },
          {
            title: '④ 衔接Netflix 31.5% → 33.3%营业利润率战略',
            desc: '无需新增巨额制作费，30集《在暴雪时分》与24集《今天是太阳雨》等欧洲实景版权剧即可贡献超高完播率与停留时长，吸引航司、酒店与欧洲旅游局在广告套餐（Ad-tier）高价精准投放。'
          }
        ],
        dmoTitle: '🤝 欧洲旅游局（DMO）抢滩韩中剧的三大法宝（全球影视旅游规模660亿→1,450亿美元）',
        dmoIntro: '据Expedia、Netflix与EcoFlow数据，40%—50%千禧与Z世代旅行者（Z世代高达81%）受影视作品驱动选择目的地。欧洲旅游局现已在立项阶段主动向韩中剧组抛出橄榄枝。',
        dmoHeaders: ['欧洲旅游局三大引流武器', '运作方式与典型案例'],
        dmoRows: [
          ['① 拍摄现金退税（Cash Rebate）', '针对当地拍摄支出（住宿、人力、器材）返还20%—40%现金补贴（意、德、法、捷、匈等国广泛实施）'],
          ['② 拍摄审批“绿色通道”', '原本需耗时数月的世界遗产、市政广场、火车站与宫殿拍摄许可，由旅游局与影视委员会一站式快速批复'],
          ['③ 开播即推“官方打卡地图”', '效仿瑞士旅游局（《爱的迫降》伊瑟尔特瓦尔德栈桥付费打卡点与增开巴士）及法国旅游局（《艾米丽在巴黎》带动38%游客），将短期热度沉淀为3—5年长期旅游资产']
        ]
      }
    },

    visa: {
      ko: {
        heading: '06. 🛂 팩트체크: "중국인들도 워킹홀리데이(워홀)로 유럽에 많이 거주하고 있을까?"',
        verdictBadge: '❌ 핵심 반전 팩트: 중국 본토 여권 소지자는 \'유럽 워홀\' 자체가 불가능합니다!',
        verdictDesc: '대한민국이 독일·프랑스·영국·이탈리아·네덜란드·스페인·핀란드 등 유럽 19개국을 포함해 전 세계 29개국과 워홀 협정을 맺은 것과 달리, 중국 본토(중화인민공화국)는 유럽 국가들과 워킹홀리데이 협정을 맺은 나라가 단 한 곳도 없습니다. (중국 본토는 오직 호주·뉴질랜드 단 2개국만 체결)',
        tableTitle: '🔍 그렇다면 유럽 현지에서 자주 보이는 2030 중국인들의 실제 체류 신분 3대 경로',
        headers: ['순위', '실제 신분 및 비자 유형', '설명 및 특징'],
        rows: [
          [
            '1위 (압도적 다수)',
            '🎓 유학생 (학사·석사·박사·어학연수)',
            '독일(공립대 학비 무료 혜택)·영국·프랑스·이탈리아 예술·음악·공학 대학에 재학 중인 중국 본토 유학생 규모가 유럽 내 외국인 유학생 중 최상위권입니다. (《오늘은 태양비》 천옌저우나 《재폭설시분》 린이양도 실제 현실을 반영한 \'유학생\' 설정)'
          ],
          [
            '2위',
            '🇭🇰🇹🇼 홍콩 · 대만 출신 \'진짜 워홀러\'',
            '중국 본토와 달리 홍콩과 대만 여권 소지자는 독일·영국·프랑스·이탈리아·아일랜드·네덜란드·오스트리아 등 유럽 다수 국가와 워홀 협정이 체결되어 있어, 현지에서 일하며 여행하는 2030 워홀러가 실제로 많습니다.'
          ],
          [
            '3위',
            '💼 고숙련 취업자(EU 블루카드) · 주재원 · 단기 관광객',
            '유럽 현지 기업 및 중국계 지사 주재원, 그리고 솅겐 비자로 자유여행을 온 중국 본토 2030 단기 여행객들입니다.'
          ]
        ]
      },
      en: {
        heading: '06. 🛂 Fact-Check: Do Many Young Chinese People Live in Europe on Working Holiday Visas?',
        verdictBadge: '❌ Key Fact-Check: Mainland China passport holders CANNOT obtain European Working Holiday visas!',
        verdictDesc: 'While South Korea holds Working Holiday agreements with 29 countries worldwide—including 19 in Europe (Germany, France, UK, Italy, Netherlands, Spain, Finland, etc.)—Mainland China (PRC) has ZERO Working Holiday agreements with any European country (only 2 worldwide: Australia and New Zealand).',
        tableTitle: '🔍 What Are the Actual Residency Statuses of Young Chinese People Seen Across Europe?',
        headers: ['Rank', 'Actual Status & Visa Type', 'Details & Real-World Context'],
        rows: [
          [
            '#1 (Overwhelming Majority)',
            '🎓 International Students (Bachelor\'s / Master\'s / PhD / Language)',
            'Mainland Chinese students rank among the largest international student groups across Europe—especially in Germany (tuition-free public universities), the UK, France, and Italian art/music/engineering schools. (Drama leads Chen Yanzhou in Today\'s Sunshower and Lin Yiyang in Amidst a Snowstorm of Love mirror this reality.)'
          ],
          [
            '#2',
            '🇭🇰🇹🇼 Hong Kong & Taiwan \'Real WHV Holders\'',
            'Unlike Mainland China, Hong Kong and Taiwan passport holders enjoy Working Holiday agreements with numerous European countries—including Germany, UK, France, Italy, Ireland, the Netherlands, and Austria—so many 2030 Cantonese/Mandarin-speaking WHV travelers live and work across Europe.'
          ],
          [
            '#3',
            '💼 Skilled Workers (EU Blue Card), Expats & Short-Term Tourists',
            'Professionals employed at European firms or Chinese overseas branches, plus Mainland Chinese 2030 independent travelers visiting on short-stay Schengen visas.'
          ]
        ]
      },
      ja: {
        heading: '06. 🛂 ファクトチェック：「中国人もワーキングホリデーで欧州に多く住んでいる？」',
        verdictBadge: '❌ 意外な事実：中国本土のパスポートでは「欧州ワーホリ」自体が利用できません！',
        verdictDesc: '韓国がドイツ・フランス・英国・イタリア・オランダ・スペイン・フィンランドなど欧州19か国を含む世界29か国とワーホリ協定を結んでいるのに対し、中国本土（中華人民共和国）は欧州諸国とワーホリ協定を結んでいる国が1か国もありません（締結先はオーストラリア・ニュージーランドの2か国のみ）。',
        tableTitle: '🔍 では、欧州の街や大学街で見かける20〜30代中国人の実際の滞在資格は？',
        headers: ['順位', '実際の身分・ビザ種別', '背景と特徴'],
        rows: [
          [
            '1位（圧倒的多数）',
            '🎓 留学生（学部・修士・博士・語学留学）',
            'ドイツ（公立大学学費無料）・英国・フランス・イタリアの芸術・音楽・工学系大学に通う中国本土留学生は欧州の外国人留学生で最上位規模。（『今日はお天気雨』陳硯周や『在暴雪時分』林亦揚も現実を反映した「留学生」設定）'
          ],
          [
            '2位',
            '🇭🇰🇹🇼 香港・台湾出身の「本物のワーホリ滞在者」',
            '中国本土とは異なり、香港・台湾パスポート保持者はドイツ・英国・フランス・イタリア・アイルランド・オランダ・オーストリアなど欧州多数国とワーホリ協定があり、働きながら旅する20〜30代が実際に多く滞在しています。'
          ],
          [
            '3位',
            '💼 高度人材就労（EUブルーカード）・駐在員・短期観光客',
            '欧州現地企業や中国系支社の駐在員、およびシェンゲンビザで個人旅行に訪れる中国本土の20〜30代旅行者です。'
          ]
        ]
      },
      zh: {
        heading: '06. 🛂 事实核查：“很多中国年轻人也是持打工度假签（WHV）住在欧洲吗？”',
        verdictBadge: '❌ 关键反转事实：中国内地护照持有人目前无法办理任何欧洲国家打工度假签！',
        verdictDesc: '韩国与全球29个国家（含德、法、英、意、荷、西、芬等19个欧洲国家）签有打工度假协议；而中国内地目前与欧洲国家尚无任何打工度假（Working Holiday）协议（仅与澳大利亚、新西兰2国签署）。',
        tableTitle: '🔍 那么在欧洲街头与大学城常见到的20—30岁中国年轻人实际是什么身份？',
        headers: ['占比顺位', '实际身份与签证类型', '具体特点说明'],
        rows: [
          [
            '第1位（绝对多数）',
            '🎓 留学生（本科、硕士、博士及语言生）',
            '在德国（公立大学免学费优势）、英国、法国以及意大利艺术/音乐/工科院校就读的中国内地留学生人数稳居欧洲国际生前列。（《今天是太阳雨》陈砚周与《在暴雪时分》林亦扬均源自这一现实“留学生”设定）'
          ],
          [
            '第2位',
            '🇭🇰🇹🇼 来自中国香港与台湾地区的“真实WHV群体”',
            '与内地不同，香港与台湾地区护照持有人与德国、英国、法国、意大利、爱尔兰、荷兰、奥地利等多个欧洲国家签有打工度假协议，因此在当地边工作边旅行的年轻人相当常见。'
          ],
          [
            '第3位',
            '💼 高技能就业（欧盟蓝卡）、外派人员与短期游客',
            '就职于欧洲本地企业或中资驻欧分支的职场人士，以及持申根签证自由行的中国内地20—30岁短期游客。'
          ]
        ]
      }
    },

    summary: {
      ko: [
        '01 · 5대 드라마 전후 변화 & 실제 맛집: 《에밀리》 파리 5구 에스트라파드 광장·불랑제리 모데른(2026 바게트 그랑프리)·테라 네라·발루아 광장, 《이사통》 페루자·시에나·몬탈치노·시비타, 《눈물의 여왕》 상수시·L\'Osteria Potsdam·Meral Imbiss·AMRIT·호텔 드 롬, 《재폭설시분》 카페 엥겔·메세니우스·바 채플린, 《오늘은 태양비》 슈프레 강변·프라하·남프랑스까지 동네 골목과 식당이 글로벌 성지로 변모했습니다.',
        '02~04 · 이탈리아·핀란드·독일 심층 비교: 《이사통》은 이탈리아 지방 중소도시 황금 분산을, 《재폭설시분》은 누적 5,570만+ 시간 롱테일로 헬싱키 겨울 여행을, 《눈물의 여왕》+《오늘은 태양비》는 겹치지 않는 동선으로 베를린 2관왕 로맨스 성지화를 이끌었습니다.',
        '05 · 배우 성과·넷플릭스·관광청: 조금맥(《무가체대》 글로벌 7위·구작 5편 역주행)과 양초월(《오늘은 태양비》 더우반 8.0·팔로워 160만+)이 넷플릭스 영업이익률 33.3% 광고·체류 엔진을 견인했고, 유럽 관광청들은 20~40% 세제 환급·패스트트랙·공식 성지순례 맵으로 한·중드 유치전에 나섰습니다.',
        '06 · 유럽 내 넷플릭스 & 중국인 체류 팩트체크: 넷플릭스는 영국 Ofcom(26%)·프랑스(18%) 1위 플랫폼이며, 중국 본토는 유럽 워홀 협정이 없어 유럽의 2030 중국인은 유학생·주재원(및 홍콩·대만 출신 워홀러)이 주류입니다.'
      ],
      en: [
        '01 · 5 Dramas Before & After + Real Eateries: Neighborhood gems—Place de l\'Estrapade, Boulangerie Moderne (2026 Paris Baguette Grand Prix), Terra Nera, Perugia\'s Via Appia, L\'Osteria Potsdam, Meral Imbiss, AMRIT, Cafe Engel, Ravintola Messenius, Bar Chaplin, and Berlin\'s Spree bridges—flipped into global bucket-list spots.',
        '02–04 · Italy, Finland & Germany Deep-Dives: Can This Love Be Translated? dispersed Italian overtourism; Snowstorm of Love sustains 55.7M+ hours driving Helsinki winter walks; Queen of Tears and Today\'s Sunshower created non-overlapping Berlin double-crown synergy.',
        '05 · Stars, Netflix & DMOs: Zhao Jinmai (#7 Global, 5-drama resurgence) and Yang Chaoyue (Douban 8.0, +1.6M followers) fuel Netflix\'s 33.3% margin strategy, while European DMOs court Asian shoots with 20–40% cash rebates, fast-track permits, and official maps.',
        '06 · Netflix Europe & Visa Fact-Check: Netflix leads UK (26%, ahead of BBC) and France (18%). Mainland China holds zero European WHV treaties—young Chinese residents in Europe are predominantly students, expats/Blue Card workers, plus HK & Taiwan WHV holders.'
      ],
      ja: [
        '01 · 5大ドラマ配信前後＆実在グルメ：パリ5区エストラパード広場・Boulangerie Moderne（2026バゲットグランプリ）・Terra Nera、ペルージャVia Appia、L\'Osteria Potsdam・Meral Imbiss・AMRIT、Cafe Engel・Messenius・Bar Chaplin、シュプレー川橋まで地元密着店が世界の聖地へ変身。',
        '02〜04 · 伊・芬・独の深掘り分析：イタリアの地方分散、累計5,570万+時間のヘルシンキ冬旅、『涙の女王』×『今日はお天気雨』によるベルリン二冠聖地化を実現。',
        '05 · 主演効果・Netflix・観光局：趙今麦（世界7位・5作再浮上）と楊超越（豆瓣8.0・160万+増）が営業利益率33.3%戦略と連動し、欧州観光局は20〜40%還付・許可迅速化・公式マップで誘致強化。',
        '06 · 欧州Netflix首位＆滞在ビザ検証：Netflixは英26%・仏18%で首位。中国本土は欧州ワーホリ協定ゼロのため、欧州の中国人若年層は留学生・駐在員（および香港・台湾出身ワーホリ層）が中心です。'
      ],
      zh: [
        '01 · 五大剧集前后变化与真实餐厅：巴黎5区埃斯特拉帕德广场、Boulangerie Moderne（2026巴黎法棍大奖赛）、Terra Nera、佩鲁贾Via Appia、L\'Osteria Potsdam、Meral Imbiss、AMRIT、Cafe Engel、Messenius、Bar Chaplin及柏林施普雷河桥等本地小店全面出圈。',
        '02—04 · 意/芬/德深度对比：《爱情怎么翻译？》带动意大利中小城分流，《在暴雪时分》凭5,570万+小时拉动赫尔辛基冬游，《眼泪女王》与《今天是太阳雨》错位成就柏林双冠打卡线。',
        '05 · 主演战绩、Netflix与旅游局：赵今麦（全球第7·带红5部旧作）与杨超越（豆瓣8.0·涨粉160万+）助推Netflix 33.3%利润率引擎，欧洲旅游局以20%—40%退税、审批绿通与官方地图大力引流。',
        '06 · 欧洲Netflix地位与签证核查：Netflix稳居英（26%）法（18%）第一；中国内地暂无欧洲打工度假协议，旅欧年轻华人以留学生、蓝卡/外派职场人士（及港澳台WHV群体）为主。'
      ]
    },

    // Country-specific cards injected into the 51-country Europe Directory (Chapter 4 Page 2)
    countryCards: {
      france: {
        tabKey: 'beforeAfter',
        dramaFilter: 'emily',
        keywords: '에밀리 파리에 가다 시즌6 에스트라파드 광장 불랑제리 모데른 2026 바게트 그랑프리 테라 네라 발루아 광장 가브리엘 남프랑스 오늘은 태양비 넷플릭스 프랑스 18% 뤼팽4 Emily in Paris Place de l Estrapade Boulangerie Moderne Terra Nera Place de Valois Lupin 4 艾米丽在巴黎 现代面包店 エミリー パリへ行く',
        ko: {
          title: '🇫🇷 《에밀리, 파리에 가다》(12/24 시즌 6) 파리 5구·1구 명소·맛집 4선 & 프랑스 넷플릭스 18% 1위',
          body: '조용한 주택가였던 파리 5구 에스트라파드 광장(에밀리 아파트 1번지), 뺑 오 쇼콜라 오픈런과 \'2026 파리 바게트 그랑프리\' 수상 명단에 오른 불랑제리 모데른(Boulangerie Moderne), 예약 필수 핫플 테라 네라(Terra Nera · 드라마 특별 메뉴), 루브르 옆 발루아 광장(Place de Valois)이 전 세계 성지로 탈바꿈했습니다. 프랑스 넷플릭스 점유율 18% 1위, 《에밀리》 방문객 38% 유치 및 《오늘은 태양비》 남프랑스 외경 숏폼 확산도 동반 작동 중입니다.'
        },
        en: {
          title: '🇫🇷 Emily in Paris (S6 Finale Dec 24) — 4 Transformed Paris Spots & France #1 Netflix Share (18%)',
          body: 'Quiet local corners flipped into global icons: Place de l\'Estrapade (#1 apartment), Boulangerie Moderne (2026 Paris Baguette Grand Prix honoree), Terra Nera (booking-only with drama menu), and Place de Valois beside the Louvre. France holds #1 Netflix share (18%), drew 38% of visitors via Emily in Paris, and also gained winter buzz from Today\'s Sunshower Southern France exteriors.'
        },
        ja: {
          title: '🇫🇷 『エミリー、パリへ行く』（12/24 S6完結）パリ5区・1区4名所＆仏Netflix18%首位',
          body: '静かな住宅街だったエストラパード広場、2026年パリ・バゲットグランプリ入賞のBoulangerie Moderne、要予約人気店Terra Nera、ルーヴル横のヴァロワ広場が世界的聖地へ。仏Netflix18%首位・『エミリー』来訪38%誘致に加え『今日はお天気雨』南仏外観も話題です。'
        },
        zh: {
          title: '🇫🇷 《艾米丽在巴黎》（12/24第6季收官）巴黎5区·1区四大圣地与法国Netflix 18%居首',
          body: '安静社区埃斯特拉帕德广场、入选2026巴黎法棍大奖赛的Boulangerie Moderne、一席难求的Terra Nera及卢浮宫旁瓦卢瓦广场均变身全球打卡名胜；法国Netflix以18%份额稳居第一，且《今天是太阳雨》南法外景亦在短视频持续升温。'
        }
      },
      italy: {
        tabKey: 'italy',
        dramaFilter: 'isatong',
        keywords: '이사랑통역되나요 이사통 시에나 캄포광장 페루자 11월4일광장 Via Appia 몬탈치노 보르고스토멘나노 몬테리조니 시비타디반뇨레쪼 라퓨타 김선호 고윤정 셋제팅 오버투어리즘 Can This Love Be Translated Siena Perugia Montalcino Monteriggioni Civita di Bagnoregio ENIT 爱情怎么翻译 锡耶纳 佩鲁贾 この恋通訳 シエナ ペルージャ',
        ko: {
          title: '🇮🇹 《이 사랑 통역 되나요?》(2026.01) 이탈리아 4대 성지순례 & 전후 변화 · 오버투어리즘 분산',
          body: '패키지 패싱 도시였던 페루자(11월 4일 광장·Via Appia 아치형 돌길 야경), 1~2시간 당일치기에서 1박+ 체류·노천 카페 명소로 바뀐 시에나 캄포 광장, 토스카나 와이너리 일일 투어에 정식 편성된 몬탈치노 성채·보르고 스토멘나노 사이프러스길, 로마 근교 반나절 1순위 시비타 디 반뇨레쪼가 이탈리아 관광청(ENIT · Visit Tuscany / Visit Umbria)의 황금 분산 효과를 이끌었습니다.'
        },
        en: {
          title: '🇮🇹 Can This Love Be Translated? (Jan 2026) — 4 Italian Routes, Before/After Shift & Dispersal',
          body: 'Transformed once-skipped Perugia (Piazza IV Novembre & Via Appia night walks), turned Siena\'s Piazza del Campo from a 1–2 hour stop into an overnight café destination, added Montalcino & Borgo Stomennano cypress wineries to official tours, and made Civita di Bagnoregio Rome\'s #1 half-day escape—delivering a golden dispersal effect for ENIT.'
        },
        ja: {
          title: '🇮🇹 『この恋、通訳できますか？』（2026.01）イタリア4大聖地・配信前後変化＆地方分散',
          body: '団体不経由だったペルージャ（Via Appia夜景）、日帰り通過から1泊滞在・カフェ名所化したシエナ・カンポ広場、ツアー正式組み込みのモンタルチーノ＆Borgo Stomennano、ローマ近郊半日1位チヴィタ・ディ・バーニョレージョがENITの理想的な地方分散を実現しました。'
        },
        zh: {
          title: '🇮🇹 《爱情怎么翻译？》（2026.01）意大利四大取景路线、前后变化与客流分流',
          body: '带动以往跟团跳过的佩鲁贾（Via Appia夜景）、从短暂停留升级过夜咖啡名胜的锡耶纳田野广场、编入酒庄一日游的蒙塔尔奇诺与Borgo Stomennano柏树大道，以及罗马近郊半日游首选白露里治奥古城全面走红。'
        }
      },
      germany: {
        tabKey: 'germany',
        dramaFilter: 'qot',
        keywords: '눈물의여왕 오늘은태양비 양초월 동사성 김수현 김지원 베를린 포츠담 상수시궁전 L Osteria Potsdam 프랑크푸르트 아이젤너다리 Meral Imbiss 샤리테 오버바움다리 루스트가르텐 AMRIT 호텔드롬 슈프레강 라게 워홀 유학생 Queen of Tears Today Sunshower Berlin Potsdam Sanssouci Oberbaum Hotel de Rome Spree visitBerlin 眼泪女王 今天是太阳雨 柏林 无忧宫 涙の女王 今日はお天気雨 ベルリン',
        ko: {
          title: '🇩🇪 《눈물의 여왕》 × 《오늘은 태양비》 독일 실제 맛집·명소 & 베를린 2관왕 성지화 · 유학생 팩트',
          body: '《눈물의 여왕》의 포츠담 상수시 궁전 계단·인근 식당 L\'Osteria Potsdam, 프랑크푸르트 아이젤너 다리·Meral Imbiss, 베를린 오버바움 다리·샤리테 병원·베를린 돔(루스트가르텐)·쇠네베르크 AMRIT·호텔 드 롬 루프탑에 이어, 《오늘은 태양비》가 미테 지구·박물관섬 인근 슈프레 강변 다리·야경 산책로·강변 카페를 더하며 \'베를린 2관왕 성지순례 코스\'로 리브랜딩했습니다(DZT · visitBerlin 한·중 가이드 강화). 참고: 독일 공립대 학비 무료로 중국 본토 유학생이 많으며, 본토 여권은 유럽 워홀 협정이 없습니다(홍콩·대만 체결).'
        },
        en: {
          title: '🇩🇪 Queen of Tears × Today\'s Sunshower — Real Eateries, Berlin Double-Crown & Student Fact-Check',
          body: 'Queen of Tears spotlighted Potsdam\'s Sanssouci steps & L\'Osteria Potsdam, Frankfurt\'s Eiserner Steg & Meral Imbiss, and Berlin\'s Oberbaum Bridge, Charité, Berlin Dom, AMRIT & Hotel de Rome rooftop; Today\'s Sunshower added Mitte/Museum Island Spree River bridges & terrace cafés—cementing Berlin\'s double-crown romance route. Note: Mainland China has 0 European WHV treaties; most young Chinese residents in Germany are tuition-free public university students (HK & Taiwan hold German WHVs).'
        },
        ja: {
          title: '🇩🇪 『涙の女王』×『今日はお天気雨』ドイツ実在グルメ＆ベルリン二冠聖地・留学生補足',
          body: '『涙の女王』のサンスーシ宮殿＆L\'Osteria Potsdam、アイゼルナー橋＆Meral Imbiss、オーバーバウム橋・シャリテ病院・AMRIT・Hotel de Rome屋上に加え、『今日はお天気雨』がシュプレー川夜景橋＆川辺カフェを加え「ベルリン二冠聖地」へ刷新。ドイツ公立大は学費無料で中国本土留学生が多く、本土の欧州ワーホリ協定は0か国です（香港・台湾は締結）。'
        },
        zh: {
          title: '🇩🇪 《眼泪女王》×《今天是太阳雨》德国真实餐厅、柏林双冠路线与留学事实',
          body: '《眼泪女王》带火无忧宫台阶与L\'Osteria Potsdam、法兰克福铁桥与Meral Imbiss、柏林奥伯鲍姆桥、夏里特医院、AMRIT与Hotel de Rome露台；《今天是太阳雨》叠加米特区/博物馆岛施普雷河桥夜景与河畔咖啡馆，成就“柏林双冠打卡线”。另附：德国公立大学免学费吸引大批内地留学生，内地与欧洲暂无WHV协议（港澳台有签）。'
        }
      },
      finland: {
        tabKey: 'finland',
        dramaFilter: 'snowstorm',
        keywords: '재폭설시분 조금맥 오뢰 무가체대 쉬츠 헬싱키 카페 엥겔 Cafe Engel 라빈톨라 메세니우스 Ravintola Messenius 바 채플린 Bar Chaplin 중앙역 헬싱키대 오디도서관 에스플라나디 5570만 Visit Finland Amidst a Snowstorm of Love Zhao Jinmai Wu Lei Helsinki 在暴雪时分 赫尔辛基 ヘルシンキ',
        ko: {
          title: '🇫🇮 《재폭설시분》 5,570만+ 시간 롱테일 & 헬싱키 3대 실제 카페·식당·당구 펍 성지',
          body: '2026년 9월 조금맥 《무가체대》(글로벌 7위) 발 역주행 후 누적 5,570만+ 시간(일평균 30만+ 시간)을 기록 중인 《재폭설시분》은, 오로라(라플란드) 중심이던 핀란드 여행에 수도 헬싱키 도심의 ① 카페 엥겔(Cafe Engel · 원로원 광장 앞 생일 커피 창가석 1순위) · ② 라빈톨라 메세니우스(Ravintola Messenius · 퇴울뢰 지구 정통 레스토랑·바) · ③ 바 채플린(Bar Chaplin · 캄피 지구 당구 펍) 및 오디 도서관·에스플라나디 공원 겨울 산책 코스를 활짝 열었습니다.'
        },
        en: {
          title: '🇫🇮 Amidst a Snowstorm of Love (55.7M+ Hrs) — Top 3 Real Helsinki Café, Bar & Pool Pub Spots',
          body: 'Following its 2026 resurgence (55.7M+ cumulative hours, 300K+ daily hrs), the drama expanded Finland travel beyond Lapland into downtown Helsinki\'s real fan sanctuaries: ① Cafe Engel (Senate Square snowy window seats) · ② Ravintola Messenius (Töölö local restaurant-bar) · ③ Bar Chaplin (Kamppi billiard pub), plus Oodi Library and Visit Finland\'s "Helsinki Romantic Snow Walk."'
        },
        ja: {
          title: '🇫🇮 『在暴雪時分』（累計5,570万+時間）ヘルシンキ3大実在カフェ・酒場・ビリヤード聖地',
          body: '2026年再浮上で累計5,570万+時間（1日30万+時間）の冬の定番となった本作は、ラップランド偏重だった旅をヘルシンキ都心の① Cafe Engel（元老院広場前）② Ravintola Messenius（トーロ地区）③ Bar Chaplin（カンピ地区ビリヤードパブ）やOodi図書館へ広げました。'
        },
        zh: {
          title: '🇫🇮 《在暴雪时分》（5,570万+小时）赫尔辛基三大真实咖啡馆、餐吧与台球酒吧',
          body: '2026年翻红并稳居冬季长尾常青树（累计5,570万+小时、日均30万+小时），把芬兰旅游从拉普兰极光拓展至赫尔辛基市中心的① Cafe Engel（参议院广场前）② Ravintola Messenius（Töölö区老牌餐吧）③ Bar Chaplin（Kamppi区台球酒吧）及Oodi图书馆雪景步道。'
        }
      },
      czechia: {
        tabKey: 'beforeAfter',
        dramaFilter: 'sunshower',
        keywords: '프라하 구시가지 골목 오늘은 태양비 양초월 동사성 체코 세제환급 숏폼 릴스 쇼츠 Prague Old Town Today Sunshower Czechia cash rebate 布拉格 今天是太阳雨 プラハ 今日はお天気雨',
        ko: {
          title: '🇨🇿 《오늘은 태양비》(2026.11) 프라하 구시가지 밤거리 외경 & 체코 촬영 세제 환급',
          body: '유럽 대표 관광지이지만 한·중 최신 현대극 배경으로는 드물던 프라하 구시가지 골목이 《오늘은 태양비》 베를린 촬영과 함께 담기며 릴스·쇼츠 숏폼을 타고 겨울·초봄 유럽 감성 여행지로 동반 각광받고 있습니다. 체코 역시 유럽 관광청·필름 커미션의 20~40% 촬영 세제 환급(Cash Rebate) 적극 가동 국가입니다.'
        },
        en: {
          title: '🇨🇿 Today\'s Sunshower (Nov 2026) — Prague Old Town Night Alleys & Czech Production Rebates',
          body: 'Rarely used in recent K-/C-contemporary romances despite being an iconic European gem, Prague\'s atmospheric Old Town lanes filmed alongside Berlin in Today\'s Sunshower went viral on Reels and Shorts for winter/early-spring travel. Czechia also actively offers 20–40% film cash rebates.'
        },
        ja: {
          title: '🇨🇿 『今日はお天気雨』（2026.11）プラハ旧市街の夜道＆チェコ撮影税制還付',
          body: '近年の韓中現代劇では珍しかったプラハ旧市街の静かな夜道がベルリンと併せて撮影され、Reels・Shorts経由で冬〜初春の感性旅先として注目。チェコは20〜40%撮影還付制度の積極実施国でもあります。'
        },
        zh: {
          title: '🇨🇿 《今天是太阳雨》（2026.11）布拉格老城夜巷与捷克影视退税政策',
          body: '作为近年韩中现代剧较少取景的欧洲名城，布拉格老城静谧夜巷随《今天是太阳雨》柏林拍摄片段通过短视频（Reels/Shorts）出圈，带火冬春欧洲氛围感旅行；捷克亦积极实施20%—40%拍摄现金退税。'
        }
      },
      'united-kingdom': {
        tabKey: 'economics',
        keywords: '넷플릭스 오프콤 Ofcom BBC 26% 브리저튼4 유럽 1위 영국 유학생 워홀 Netflix UK Bridgerton 4 英国 奈飞 イギリス',
        ko: {
          title: '🇬🇧 2026 유럽 내 넷플릭스 1위 위상 — 영국 Ofcom 26%(BBC 추월) & 《브리저튼 4》',
          body: '2026년 영국 방송통신규제기관 오프콤(Ofcom) 조사에서 넷플릭스(26%)가 공영방송 BBC를 제치고 시청자 선호도 1위를 차지했습니다. 《브리저튼 4》 같은 영국·유럽 제작작의 1억 뷰 세계화 엔진과 아시아 드라마 소비가 맞물려 영국·유럽 역내 셋제팅(Set-Jetting)을 이끄는 핵심 플랫폼으로 작동합니다.'
        },
        en: {
          title: '🇬🇧 Netflix #1 in Europe (2026) — UK Ofcom 26% (Surpassing BBC) & Bridgerton 4',
          body: 'In UK Ofcom\'s 2026 survey, Netflix (26%) surpassed BBC as the #1 preferred viewing platform. Global 100M-view British/European originals like Bridgerton 4 alongside Asian hits power intra-European set-jetting travel.'
        },
        ja: {
          title: '🇬🇧 2026年欧州Netflix首位 — 英Ofcom 26%（BBC超え）＆『ブリジャートン4』',
          body: '2026年英Ofcom調査でNetflix（26%）がBBCを抑え視聴者支持1位に。『ブリジャートン4』など欧州発ヒット作の世界輸出とアジア作品の視聴が、欧州域内のロケ地旅行を牽引しています。'
        },
        zh: {
          title: '🇬🇧 2026年Netflix欧洲第一地位 — 英国Ofcom 26%（超越BBC）与《布里奇顿4》',
          body: '2026年英国通讯管理局（Ofcom）调查显示Netflix以26%偏好度超越BBC居首。《布里奇顿4》等欧洲本土剧全球破亿与亚洲剧热播共同推动欧洲影视旅游潮。'
        }
      },
      switzerland: {
        tabKey: 'economics',
        keywords: '사랑의불시착 이젤발트 선착장 포토존 버스 증편 스위스 관광청 성지순례 맵 Crash Landing on You Iseltwald Switzerland 爱的迫降 伊瑟尔特瓦尔德 愛の不時着 イゼルトヴァルト',
        ko: {
          title: '🇨🇭 스위스 관광청 성지순례 자산 모델 — 《사랑의 불시착》 이젤발트 선착장',
          body: '유럽 관광청들이 한·중드 방영 직후 공식 성지순례 맵을 배포해 3~5년 장기 관광 자산으로 고정하는 대표 선례가 스위스 관광청의 《사랑의 불시착》 이젤발트 선착장 전용 유료 포토존 및 버스 증편 운영입니다.'
        },
        en: {
          title: '🇨🇭 Swiss Tourism Set-Jetting Benchmark — Crash Landing on You (Iseltwald Pier)',
          body: 'A textbook example of European DMOs turning drama buzz into 3–5 year tourism assets: Switzerland\'s dedicated paid photo zone and expanded bus service at Iseltwald pier after Crash Landing on You.'
        },
        ja: {
          title: '🇨🇭 スイス観光局の聖地資産化モデル — 『愛の不時着』イゼルトヴァルト桟橋',
          body: '欧州観光局がドラマ配信直後に公式聖地マップを展開し3〜5年の長期資産へ定着させる代表例として、『愛の不時着』イゼルトヴァルト桟橋の有料フォトゾーン整備・バス増便が挙げられます。'
        },
        zh: {
          title: '🇨🇭 瑞士旅游局影视资产化范本 — 《爱的迫降》伊瑟尔特瓦尔德栈桥',
          body: '欧洲旅游局在剧集开播后即推出官方打卡地图、将短期热度沉淀为3—5年旅游资产的代表范例：瑞士旅游局围绕《爱的迫降》伊瑟尔特瓦尔德栈桥设立付费打卡点并增开接驳巴士。'
        }
      }
    }
  };

  root.EUROPE_OTT_TOURISM_DATA = DATA;
})(typeof window !== 'undefined' ? window : globalThis);
